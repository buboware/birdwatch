"""HTTP interface for 观鸟模拟器. Run server.py or use birding.app:app with Uvicorn."""
import base64
from contextlib import asynccontextmanager, closing
import os
import re
import secrets
import sqlite3
from typing import Annotated, Literal
from urllib.parse import urlsplit

from fastapi import Depends, FastAPI, HTTPException, Path, Query, Request, Response, WebSocket
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from starlette.middleware.gzip import GZipMiddleware
from starlette.concurrency import run_in_threadpool
from pydantic import Field
from starlette.exceptions import HTTPException as StarletteHTTPException

from . import board, itch, usage, status
from .world import Reserve
from .storage import ROOT, STATIC, Store, allow, digest, now, token, write
from .uploads import (Access, Body, Comment, Feedback, Name, Publication, Receipt, Vote, clean_name,
                      encode_proof, plain)

MAX_ID = 2**62
ObjectID = Annotated[int, Path(gt=0,lt=MAX_ID)]
MAX_BODY = 3_100_000
LIFETIME = 180 * 86400
FEEDBACK_PER_IP_DAY = 30
COOKIE = 'bird_session'


class PlayPulse(Body):
    tab: str = Field(pattern=r'^[a-f0-9]{24}$')
    seq: int = Field(ge=1, le=2**31-1)
    action: Literal['start','pulse','stop']


def problem(detail, code):
    return JSONResponse({'detail':detail},status_code=code,headers={'Cache-Control':'no-store'})


class CompressText:
    """Only compress UI text. Binary meshes, JPEGs and WebP are already compressed."""
    def __init__(self, app):
        self.app = app
        self.gzip = GZipMiddleware(app, minimum_size=1000, compresslevel=4)

    async def __call__(self, scope, receive, send):
        url = scope.get('path','')
        if (scope.get('method')=='GET' and (url in ('/','/play','/status','/itch') or
                (url.startswith('/static/') and url.endswith(('.js','.css','.json','.svg'))))
                and not Request(scope).headers.get('range')):
            return await self.gzip(scope,receive,send)
        await self.app(scope,receive,send)


class LimitedRequests:
    """Reject cross-site mutation and bound even requests sent without a content length."""
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope['type']!='http':
            return await self.app(scope,receive,send)
        url = scope['path']
        if scope['method'] not in {'GET','HEAD','OPTIONS'}:
            hdr = Request(scope).headers
            try:
                origin = urlsplit(hdr.get('origin',''))
                wrong_site = bool(hdr.get('origin')) and (origin.scheme not in ('http','https')
                               or origin.netloc.lower()!=hdr.get('host','').lower())
            except ValueError:
                wrong_site = True
            if wrong_site or hdr.get('sec-fetch-site')=='cross-site' or hdr.get('x-bird-request')!='1':
                return await problem('请在当前网站中重新操作。',403)(scope,receive,send)
            limit = MAX_BODY if url=='/api/photos' else 8192
            try:
                expected = int(hdr.get('content-length','0'))
            except ValueError:
                expected = limit+1
            if expected > limit or expected < 0:
                return await problem('提交的内容过大。',413)(scope,receive,send)
            raw = bytearray()
            while True:
                msg = await receive()
                if msg['type']=='http.disconnect':
                    return
                raw.extend(msg.get('body',b''))
                if len(raw)>limit:
                    return await problem('提交的内容过大。',413)(scope,receive,send)
                if not msg.get('more_body'):
                    break
            if raw and hdr.get('content-type','').split(';')[0].strip()!='application/json':
                return await problem('请发送 JSON 请求。',415)(scope,receive,send)
            first = True
            original_receive = receive

            async def replay():
                nonlocal first
                if first:
                    first = False
                    return {'type':'http.request','body':bytes(raw),'more_body':False}
                return await original_receive()
            receive = replay

        async def secure_send(msg):
            if msg['type']=='http.response.start':
                headers = msg['headers']
                headers += [(b'x-content-type-options',b'nosniff'),(b'referrer-policy',b'same-origin'),
                            (b'x-frame-options',b'SAMEORIGIN'),(b'cross-origin-resource-policy',b'same-origin'),
                            (b'permissions-policy',b'camera=(), microphone=(), geolocation=()')]
                if url.startswith('/static/'):
                    immutable = re.search(r'\.[0-9a-f]{14}\.bin$',url)
                    cache = b'public,max-age=31536000,immutable' if immutable else (
                        b'public,max-age=86400' if url.endswith(('.webp','.svg')) else b'no-cache')
                    headers.append((b'cache-control',cache))
                elif not any(k==b'cache-control' for k,v in headers):
                    headers.append((b'cache-control',b'no-store'))
                if url in ('/','/play','/status','/itch'):
                    mirror = (b' https://raw.githubusercontent.com/buboware/birdwatch-assets/'
                              if url == '/play' else b'')
                    headers.append((b'content-security-policy', b"default-src 'self'; script-src 'self'; "
                                    b"style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; "
                                    b"worker-src 'self' blob:; connect-src 'self' blob:" + mirror + b"; object-src 'none'; "
                                    b"frame-ancestors 'self'; base-uri 'none'; form-action 'self'"))
            await send(msg)
        await self.app(scope,receive,secure_send)


def limit(db,key,amount,seconds=60):
    if not allow(db,key,amount,seconds):
        raise HTTPException(429,'操作有点频繁，稍后再试。')


def ip(request):
    return request.client.host if request.client else '-'


def profile(db, user):
    return {'id':user['public_id'],'name':user['name'],'hasCode':bool(user['recovery_hash']),
            **board.stats(db,user['id'])}


def account(db, request, required=True):
    raw = request.cookies.get(COOKIE,'')
    row = db.execute("""SELECT u.* FROM users u JOIN sessions s ON u.id=s.user_id
                     WHERE s.token=? AND s.expires>?""",(digest(raw),now())).fetchone() if raw else None
    if required and not row:
        raise HTTPException(401,'登录状态已过期，请重新登录。')
    expected = request.headers.get('x-bird-user')
    if row and expected and expected!=row['public_id']:
        raise HTTPException(401,'账号已切换，请刷新后继续。')
    return row


def create_app(directory=None,secure=None):
    store = Store(directory)
    pages = board.PageOrder()
    reserve = Reserve(store)
    use_https = os.environ.get('BIRD_SECURE_COOKIE')=='1' if secure is None else secure

    @asynccontextmanager
    async def lifespan(app):
        store.setup()
        with closing(store.connect()) as db:
            usage.setup(db)
            itch.setup(db)
        reserve.open()
        try:
            yield
        finally:
            await reserve.close()

    app = FastAPI(title='观鸟模拟器',docs_url=None,redoc_url=None,openapi_url=None,lifespan=lifespan)
    app.state.store = store
    itch.install(app, store, reserve)
    app.add_middleware(CompressText)
    app.add_middleware(LimitedRequests)
    db_dep = Depends(store.connection)

    def auth(request: Request, db=db_dep):
        return account(db,request)
    user_dep = Depends(auth)

    def session(db,response,uid,request):
        raw = token()
        db.execute('DELETE FROM sessions WHERE expires<=? OR token=?',(now(),digest(request.cookies.get(COOKIE,''))))
        db.execute('INSERT INTO sessions VALUES (?,?,?)',(digest(raw),uid,now()+LIFETIME*1000))
        response.set_cookie(COOKIE,raw,httponly=True,secure=use_https,samesite='lax',max_age=LIFETIME,path='/')
        return profile(db,db.execute('SELECT * FROM users WHERE id=?',(uid,)).fetchone())

    @app.exception_handler(RequestValidationError)
    async def invalid(request, exc):
        return problem('请检查内容、字数和照片格式。',422)

    @app.exception_handler(sqlite3.OperationalError)
    async def unavailable(request, exc):
        return problem('暂时无法读写数据，请稍后重试。',503)

    @app.exception_handler(StarletteHTTPException)
    async def errors(request, exc):
        return problem(exc.detail if exc.status_code!=404 else '内容不存在或已移除。',exc.status_code)

    @app.head('/healthz')
    @app.get('/healthz')
    def health(db=db_dep):
        db.execute('SELECT id FROM users LIMIT 1')
        return {'ok':True,'service':'birdwatch'}

    @app.get('/itch')
    def itch_access():
        return FileResponse(ROOT/'templates/itch.html', headers={'Cache-Control': 'no-store'})

    @app.post('/api/itch/link')
    def itch_link(request: Request, user=user_dep, db=db_dep):
        if request.headers.get('x-bird-user') != user['public_id']:
            raise HTTPException(409, '账号已切换，请刷新后继续。')
        limit(db, 'itch-link:'+str(user['id']), 8)
        return itch.issue(db, request.cookies[COOKIE])

    @app.head('/status')
    @app.get('/status')
    def registrations(request: Request, period: Literal['24h','7d','30d']='24h',
                      lang: Literal['zh','en'] | None=None, page: int=Query(1,ge=1), db=db_dep):
        language = lang or ('en' if request.headers.get('accept-language','').lower().startswith('en') else 'zh')
        return HTMLResponse(status.render(db,period,page,language),
                            headers={'X-Robots-Tag':'noindex, nofollow', 'Cache-Control':'no-store'})

    @app.head('/')
    @app.get('/')
    def start(request: Request,db=db_dep):
        if usage.navigation(request):
            usage.visit(db,ip(request),view=True)
        return FileResponse(ROOT/'templates'/'index.html')

    @app.get('/field-worker.js')
    def offline_worker():
        return FileResponse(ROOT/'static'/'field-worker.js',media_type='text/javascript',
                            headers={'Cache-Control':'no-cache'})

    @app.get('/play')
    def play(request: Request,db=db_dep):
        if account(db,request,False) is None:
            return RedirectResponse('/')
        if usage.navigation(request):
            usage.visit(db,ip(request))
        return FileResponse(ROOT/'templates'/'play.html')

    @app.post('/api/playtime',status_code=204)
    def playtime(body: PlayPulse,request: Request,user=user_dep,db=db_dep):
        limit(db,'time:'+str(user['id']),120)
        usage.pulse(db,ip(request),user['public_id'],body.tab,body.seq,body.action)
        return Response(status_code=204)

    @app.websocket('/ws/field')
    async def shared(ws: WebSocket):
        def identify():
            with closing(store.connect()) as db:
                user = account(db,ws,False)
                if user and ws.query_params.get('account')==user['public_id']:
                    return user
        await reserve.exchange(ws,identify)

    @app.get('/api/world')
    async def activity_map(request: Request, x: float=Query(0, ge=-1e9, le=1e9), z: float=Query(0, ge=-1e9, le=1e9),
                           radius: float=Query(70,ge=1,le=1024),heat: bool=True,
                           lobby: str|None=Query(None,pattern=r'^[a-f0-9]{16}$'),user=user_dep,db=db_dep):
        if lobby and request.headers.get('x-bird-request')=='1':
            reserve.visit(user['id'],lobby)
            await run_in_threadpool(usage.visit,db,ip(request))
        return await reserve.density(x,z,radius,heat)

    @app.post('/api/lobby/leave')
    async def leave_lobby(tab:str=Query(pattern=r'^[a-f0-9]{16}$'),user=user_dep):
        reserve.leave(user['id'],tab)
        return {'ok':True}

    @app.get('/api/me')
    def me(request: Request,db=db_dep):
        user = account(db,request,False)
        return {'user':profile(db,user) if user else None}

    @app.post('/api/available')
    def available(body: Name,request: Request,db=db_dep):
        limit(db,'check:'+ip(request),180)
        name,folded = clean_name(body.name)
        return dict(name=name,available=not db.execute('SELECT 1 FROM users WHERE folded=?',(folded,)).fetchone())

    @app.post('/api/register',status_code=201)
    def register(body: Name,request: Request,response: Response,db=db_dep):
        limit(db,'signup:'+ip(request),25)
        name,folded = clean_name(body.name)
        with write(db):
            if account(db,request,False):
                raise HTTPException(409,'当前浏览器已登录，请刷新页面。')
            try:
                uid = db.execute('INSERT INTO users(public_id,name,folded,created) VALUES(?,?,?,?)',
                                 (secrets.token_hex(12),name,folded,now())).lastrowid
            except sqlite3.IntegrityError as exc:
                raise HTTPException(409,'这个名字已被使用，换一个试试。') from exc
            return dict(user=session(db,response,uid,request))

    @app.post('/api/access-code')
    def get_code(user=user_dep,db=db_dep):
        limit(db,'code:'+str(user['id']),8)
        raw = base64.b32encode(secrets.token_bytes(15)).decode('ascii')
        db.execute('UPDATE users SET recovery_hash=? WHERE id=?',(digest(raw),user['id']))
        return {'code':'-'.join(raw[k:k+4] for k in range(0,24,4))}

    @app.post('/api/login')
    def login(body: Access,request: Request,response: Response,db=db_dep):
        limit(db,'login:'+ip(request),20,300)
        raw = re.sub(r'[-\s]','',body.code.upper())
        with write(db):
            row = db.execute('SELECT id FROM users WHERE recovery_hash=?',(digest(raw),)).fetchone()
            if row is None:
                raise HTTPException(401,'登录码无效或已更换，请检查后重试。')
            return dict(user=session(db,response,row['id'],request))

    @app.post('/api/logout')
    def logout(request: Request,response: Response,db=db_dep):
        account(db,request,False)
        db.execute('DELETE FROM sessions WHERE token=?',(digest(request.cookies.get(COOKIE,'')),))
        response.delete_cookie(COOKIE,path='/',httponly=True,samesite='lax',secure=use_https)
        return {'ok':True,'service':'birdwatch'}

    @app.get('/api/feedback')
    def feedback_list(request:Request, before:int=Query(MAX_ID,gt=0,le=MAX_ID), db=db_dep):
        viewer = account(db,request,False)
        rows = db.execute("""SELECT f.id, f.body, f.created, u.name, f.author
            FROM feedback f JOIN users u ON u.id=f.author
            WHERE f.id<? ORDER BY f.id DESC LIMIT 31""",(before,)).fetchall()
        return {'items':[{'id':r['id'],'body':r['body'],'created':r['created'],'name':r['name'],
                          'mine':bool(viewer and r['author']==viewer['id'])} for r in rows[:30]],
                'next':rows[29]['id'] if len(rows)>30 else None}

    @app.post('/api/feedback',status_code=201)
    def submit_feedback(request:Request, body:Feedback, user=user_dep, db=db_dep):
        text = plain(body.body)
        if not text:
            raise HTTPException(422,'请先写下你的意见。')
        # Shared by all accounts at one address. Use the server's resolved
        # client, never a caller-supplied forwarding header. UTC day boundary.
        if not allow(db,'feedback:'+ip(request),FEEDBACK_PER_IP_DAY,86400):
            raise HTTPException(429,'今天提交的反馈较多，请明天再试。')
        with write(db):
            key = db.execute('INSERT INTO feedback(author,body,created) VALUES(?,?,?)',
                             (user['id'],text,now())).lastrowid
        return {'id':key}

    @app.delete('/api/feedback/{fid}')
    def withdraw_feedback(fid:ObjectID,user=user_dep,db=db_dep):
        removed = db.execute('DELETE FROM feedback WHERE id=? AND author=?',(fid,user['id'])).rowcount
        if not removed:
            raise HTTPException(404,'这条反馈已不可用。')
        return {'ok':True}

    @app.get('/api/photographers')
    def artists(mode: Literal['likes','views']='likes', offset: int=Query(0,ge=0,lt=MAX_ID),
                size: int=Query(3,ge=1,le=48), user=user_dep,db=db_dep):
        return board.photographers(db,user['id'],mode,offset,size)

    @app.get('/api/photos')
    def listing(mode: Literal['latest','hot','recommend','mine','author']='recommend',
                author: str=Query('',max_length=64),
                offset: int=Query(0,ge=0,lt=MAX_ID), size: int=Query(12,ge=1,le=48),
                stamp: int=Query(0,ge=0,lt=MAX_ID), user=user_dep,db=db_dep):
        author_key = clean_name(author)[1] if mode=='author' else None
        return board.browse(db,user['id'],mode,offset,size,min(stamp,now()),pages,author_key)

    @app.get('/api/photos/{pid}')
    def detail(pid:ObjectID,user=user_dep,db=db_dep):
        row = board.one(db,pid,user['id'])
        if not row:
            raise HTTPException(404)
        return dict(photo=row,comments=board.comments(db,pid,user['id'],MAX_ID))

    @app.get('/api/by-shot/{shot}')
    def find(shot:str,user=user_dep,db=db_dep):
        r = db.execute('SELECT id FROM photos WHERE owner=? AND shot=?',(user['id'],shot)).fetchone()
        return {'id': r['id'] if r else None}

    @app.post('/api/photos',status_code=201)
    def publish(body: Publication, response:Response, user=user_dep,db=db_dep):
        uid = user['id']
        if body.account!=user['public_id']:
            raise HTTPException(409,'账号已经切换，请重新进入游戏。')
        limit(db,'publish:'+str(uid),20)
        title,note,subject = map(plain,(body.title,body.note,body.subject))
        if '\n' in title+subject or not subject:
            raise HTTPException(422,'标题和拍摄主题请使用单行文字。')
        title = title or subject[:40]
        portrait,full,tile = encode_proof(body.jpeg)
        with write(db):
            old = db.execute('SELECT id FROM photos WHERE owner=? AND shot=?',(uid,body.shot)).fetchone()
            if old:
                response.status_code = 200
                return dict(photo=board.one(db,old['id'],uid),exists=True)
            version = secrets.token_hex(9)
            pid = db.execute("""INSERT INTO photos(owner,shot,created,title,note,subject,lens,mm,sun,portrait,version)
                            VALUES(?,?,?,?,?,?,?,?,?,?,?)""",
                            (uid,body.shot,now(),title,note,subject,body.lens,body.mm,body.sun,portrait,version)).lastrowid
            db.execute('INSERT INTO images(photo,tile,full) VALUES(?,?,?)',(pid,tile,full))
            return dict(photo=board.one(db,pid,uid),exists=False)

    @app.get('/media/{pid}/{version}/{size}.webp')
    def image(pid:ObjectID, version:str, size:Literal['tile','full'], request:Request, user=user_dep,db=db_dep):
        # The field name is restricted to a two-value Literal.
        row = db.execute(f"""SELECT i.{size} AS image FROM images i JOIN photos p ON i.photo=p.id
                          WHERE i.photo=? AND p.version=?""",(pid,version)).fetchone()
        if not row:
            raise HTTPException(404)
        headers = {'Cache-Control':'private,no-cache','ETag':f'"{version}-{size}"'}
        if request.headers.get('if-none-match') == headers['ETag']:
            return Response(status_code=304,headers=headers)
        return Response(content=row['image'],media_type='image/webp',headers=headers)

    @app.delete('/api/photos/{pid}')
    def remove(pid:ObjectID,user=user_dep,db=db_dep):
        if not db.execute('DELETE FROM photos WHERE id=? AND owner=?',(pid,user['id'])).rowcount:
            raise HTTPException(404)
        return dict(ok=True)

    @app.put('/api/photos/{pid}/view')
    def see(pid:ObjectID,user=user_dep,db=db_dep):
        # One viewer per published photo. Reloads, feeds and author previews
        # are free of writes. This table contains no time, cookie or address.
        uid = user['id']
        row = db.execute("""SELECT owner, EXISTS(
              SELECT 1 FROM views WHERE viewer=? AND photo=?) seen
              FROM photos WHERE id=?""",(uid,pid,pid)).fetchone()
        if not row:
            raise HTTPException(404)
        fresh = False
        if row['owner'] is not None and row['owner']!=uid and not row['seen']:
            fresh = db.execute("""INSERT OR IGNORE INTO views(photo,viewer)
                   SELECT id,? FROM photos WHERE id=? AND owner!=?""",(uid,pid,uid)).rowcount>0
        total = db.execute("SELECT COUNT(*) FROM views WHERE photo=?",(pid,)).fetchone()[0]
        return {'views': total, 'added': fresh}

    @app.put('/api/photos/{pid}/like')
    def like(pid:ObjectID,body:Vote,user=user_dep,db=db_dep):
        uid = user['id']
        limit(db,'vote:'+str(uid),90)
        with write(db):
            p = db.execute('SELECT owner FROM photos WHERE id=?',(pid,)).fetchone()
            if not p:
                raise HTTPException(404)
            if p['owner']==uid:
                raise HTTPException(409,'不能为自己的作品点赞。')
            if body.liked:
                db.execute('INSERT OR IGNORE INTO votes VALUES(?,?,?)',(uid,pid,now()))
            else:
                db.execute('DELETE FROM votes WHERE user_id=? AND photo=?',(uid,pid))
            return board.one(db,pid,uid)

    @app.get('/api/photos/{pid}/comments')
    def discussion(pid:ObjectID,before:int=Query(MAX_ID,gt=0,le=MAX_ID),user=user_dep,db=db_dep):
        return board.comments(db,pid,user['id'],before)

    @app.post('/api/photos/{pid}/comments',status_code=201)
    def comment(pid:ObjectID,body:Comment,user=user_dep,db=db_dep):
        uid = user['id']
        limit(db,'comment:'+str(uid),30)
        text = plain(body.body)
        if not text:
            raise HTTPException(422,'先写点内容吧。')
        with write(db):
            photo = db.execute('SELECT owner FROM photos WHERE id=?',(pid,)).fetchone()
            if not photo:
                raise HTTPException(404)
            listeners = {photo['owner']}
            if body.reply:
                parent = db.execute('SELECT author FROM comments WHERE photo=? AND id=?',(pid,body.reply)).fetchone()
                if not parent:
                    raise HTTPException(409,'原评论已不存在，请重新选择。')
                listeners.add(parent['author'])
            cid = db.execute('INSERT INTO comments(photo,author,body,reply,created) VALUES(?,?,?,?,?)',
                             (pid,uid,text,body.reply,now())).lastrowid
            for who in listeners-{None,uid}:
                db.execute('INSERT INTO activity(recipient,comment) VALUES(?,?)',(who,cid))
        return dict(id=cid)

    @app.delete('/api/comments/{cid}')
    def clear_comment(cid:ObjectID,user=user_dep,db=db_dep):
        n = db.execute("""DELETE FROM comments WHERE id=? AND
                       (author=? OR photo IN (SELECT id FROM photos WHERE owner=?))""",
                       (cid,user['id'],user['id'])).rowcount
        if not n:
            raise HTTPException(404)
        return dict(ok=True)

    @app.get('/api/inbox')
    def activity(before:int=Query(MAX_ID,gt=0,le=MAX_ID),user=user_dep,db=db_dep):
        return board.inbox(db,user['id'],before)

    @app.post('/api/inbox/read')
    def read(body:Receipt,user=user_dep,db=db_dep):
        uid = user['id']
        if body.photo is not None:
            db.execute("""UPDATE activity SET seen=1 WHERE recipient=? AND seen=0 AND comment IN
                       (SELECT id FROM comments WHERE photo=? AND id<=?)""",(uid,body.photo,body.through))
        else:
            db.execute('UPDATE activity SET seen=1 WHERE recipient=? AND seen=0 AND id<=?',(uid,body.through))
        return board.stats(db,uid)

    app.mount('/static',StaticFiles(directory=STATIC),name='static')
    return app


app = create_app()
