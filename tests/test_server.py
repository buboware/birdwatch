"""Run with python -m pytest. Uses a temporary database, never a user's gallery."""
from concurrent.futures import ThreadPoolExecutor
import base64
import hashlib
from io import BytesIO
import json
import secrets

import pytest
from PIL import Image
from fastapi.testclient import TestClient

from birding.app import create_app, COOKIE, MAX_BODY
from birding.storage import STATIC,ROOT
from birding.board import sequence

HEAD = {'x-bird-request':'1'}
ART_COUNT = len(json.loads((ROOT/'curation.json').read_text(encoding='utf-8')))


@pytest.fixture
def site(tmp_path):
    app = create_app(tmp_path/'data')
    with TestClient(app,headers=HEAD) as client:
        assert client.get('/healthz').json()['ok']
        yield app


def register(app,name):
    client = TestClient(app,headers=HEAD)
    r = client.post('/api/register',json={'name':name})
    assert r.status_code==201, r.text
    assert 'HttpOnly' in r.headers['set-cookie']
    return client


def exposure(c,portrait=False):
    with Image.open(STATIC/'photos'/'01-full.webp') as src:
        img=src.resize((1440,810))
    if portrait: img=img.transpose(Image.Transpose.ROTATE_90)
    buf=BytesIO()
    img.save(buf,'JPEG',quality=83)
    return dict(account=c.get('/api/me').json()['user']['id'],shot='1741234567891-'+secrets.token_hex(6),
                title='薄雾与翅膀',note='河畔\n暮色',subject='夜鹭',sun=2,lens='camera',mm=155,
                jpeg='data:image/jpeg;base64,'+base64.b64encode(buf.getvalue()).decode())


def test_guest_and_shell(site):
    c=TestClient(site)
    assert c.get('/api/me').json()=={'user':None}
    assert c.get('/api/photos').status_code==401
    assert c.get('/api/inbox').status_code==401
    assert c.get('/play',follow_redirects=False).is_redirect
    assert c.post('/api/register',json={'name':'林鸟'}).status_code==403
    assert c.post('/api/register',json={'name':'林鸟'},headers={**HEAD,'origin':'https://other.invalid'}).status_code==403
    assert c.get('/data/observatory.db').status_code==404
    home=c.get('/')
    assert '观鸟模拟器' in home.text and 'unsafe-eval' not in home.headers['content-security-policy']
    assert 'scene.js' not in home.text
    assert c.get('/static/photos/14-tile.webp').headers['content-type']=='image/webp'
    assert c.post('/api/photos',content=b'x'*(MAX_BODY+1),headers=HEAD).status_code==413


def test_name_normalization_and_race(site):
    c=TestClient(site,headers=HEAD)
    for name in ['', '   ', '<b>', 'x\u200d', 'a'*17, '_--']:
        assert c.post('/api/available',json={'name':name}).status_code==422
    assert c.post('/api/register',json={'name':'官方精选'}).status_code==409
    with ThreadPoolExecutor(max_workers=4) as pool:
        def attempt(value):
            guest=TestClient(site,headers=HEAD)
            return guest.post('/api/register',json={'name':value}).status_code
        results=list(pool.map(attempt,['Raven','RAVEN','Ｒａｖｅｎ','  rAven ']))
    assert sorted(results)==[201,409,409,409]
    assert not c.post('/api/available',json={'name':'raven'}).json()['available']
    assert c.post('/api/register',json={'name':'雨'}).status_code==201
    assert c.post('/api/register',json={'name':'林'}).status_code==409


def test_access_and_restart(site):
    a=register(site,'苔石')
    first=a.get('/api/me').json()['user']
    old=a.post('/api/access-code').json()['code']
    code=a.post('/api/access-code').json()['code']
    before=a.cookies.get(COOKIE)
    a.post('/api/logout')
    assert not a.get('/api/me').json()['user']
    with TestClient(create_app(site.state.store.directory),headers=HEAD) as fresh:
        assert fresh.post('/api/login',json={'code':old}).status_code==401
        assert fresh.post('/api/login',json={'code':code.lower()}).json()['user']['id']==first['id']
        assert fresh.cookies.get(COOKIE)!=before
        assert fresh.get('/api/me').json()['user']['hasCode']
        assert len(fresh.get('/api/photos?size=36').json()['items'])==ART_COUNT
    a.cookies.set(COOKIE,before)
    assert a.get('/api/photos').status_code==401


@pytest.mark.parametrize('portrait',[False,True])
def test_camera_and_publication(site,portrait):
    a=register(site,'白露')
    b=register(site,'天青')
    snap=exposure(a,portrait)
    assert b.post('/api/photos',json=snap).status_code==409
    for patch in [{'jpeg':'data:image/jpeg;base64,bm8='},{'sun':7},{'title':'两行\n标题'},{'title':'鸟'*41},{'lens':'wrong'}]:
        assert a.post('/api/photos',json={**snap,**patch}).status_code==422
    photo=a.post('/api/photos',json=snap).json()['photo']
    assert photo['mine'] and photo['portrait']==portrait
    assert a.post('/api/photos',json=snap).json()['exists']
    assert len(a.get('/api/photos?mode=mine').json()['items'])==1
    pid=photo['id']
    assert b.get('/api/photos?mode=latest').json()['items'][0]['id']==pid
    assert b.get('/api/by-shot/'+snap['shot']).json()['id'] is None
    assert a.get('/api/by-shot/'+snap['shot']).json()['id']==pid
    for kind,width in [('tile',720),('full',1440)]:
        r=b.get(photo[kind]);assert r.status_code==200
        assert r.headers['content-type']=='image/webp'
        with Image.open(BytesIO(r.content)) as src:
            assert max(src.size)==width and not src.getexif()
        assert b.get(photo[kind],headers={'if-none-match':r.headers['etag']}).status_code==304
        assert TestClient(site).get(photo[kind]).status_code==401
    assert b.delete(f'/api/photos/{pid}').status_code==404
    assert a.put(f'/api/photos/{pid}/like',json={'liked':True}).status_code==409
    for _ in range(2):
        reply=b.put(f'/api/photos/{pid}/like',json={'liked':True})
        assert reply.json()['likes']==1
    assert a.get('/api/me').json()['user']['likes']==1
    assert b.get('/api/photos?mode=hot').json()['items'][0]['id']==pid
    assert b.put(f'/api/photos/{pid}/like',json={'liked':False}).json()['likes']==0
    assert a.delete(f'/api/photos/{pid}').status_code==200
    assert b.get(photo['full']).status_code==404


def test_comments_activity_and_cascade(site):
    a=register(site,'晨光');b=register(site,'晚霞');c=register(site,'夜色')
    post=a.post('/api/photos',json=exposure(a)).json()['photo']
    base='/api/photos/'+str(post['id'])
    cid=b.post(base+'/comments',json={'body':'好看！'}).json()['id']
    info=a.get('/api/inbox').json()['items']
    assert len(info)==1 and info[0]['comment']==cid and not info[0]['seen']
    assert b.get('/api/inbox').json()['items']==[]
    assert c.delete('/api/comments/'+str(cid)).status_code==404
    assert c.post('/api/photos/1/comments',json={'body':'另一张','reply':cid}).status_code==409
    assert c.post(base+'/comments',json={'body':'赞','reply':cid}).status_code==201
    assert a.post('/api/inbox/read',json={'through':info[0]['id']}).json()['unread']==1
    assert b.get('/api/me').json()['user']['unread']==1
    assert a.post(base+'/comments',json={'body':'谢谢','reply':cid}).status_code==201
    replies=b.get('/api/inbox').json()['items']
    assert len(replies)==2 and not replies[0]['mine']
    thread=c.get(base).json()['comments']['items']
    assert len(thread)==3 and thread[0]['replyTo']=='晚霞' and thread[0]['owner']
    assert b.post('/api/inbox/read',json={'through':thread[0]['id'],'photo':post['id']}).json()['unread']==0
    assert a.delete('/api/comments/'+str(cid)).status_code==200
    assert b.get(base).json()['comments']['items'][0]['quote'] is None
    assert a.delete(base).status_code==200
    assert not b.get('/api/inbox').json()['items']
    assert a.get('/api/me').json()['user']['unread']==0


def test_sort_and_pagination(site):
    a=register(site,'观鸟员')
    def get(path):
        return a.get('/api/photos?'+path).json()
    top=get('mode=recommend&size=5')
    rest=get('mode=recommend&offset=5&size=48&stamp='+str(top['stamp']))
    assert len({r['id'] for r in top['items']+rest['items']})==ART_COUNT
    assert top['more'] and not rest['more']
    assert not any(r['likes'] or r['comments'] for r in top['items']+rest['items'])
    assert a.get('/api/photos?mode=other').status_code==422
    assert a.get('/api/photos?offset=-3').status_code==422
    assert a.delete('/api/photos/1').status_code==404
    a.put('/api/photos/9/like',json={'liked':True})
    assert get('mode=recommend')['items'][0]['subject']=='游隼'
    assert get('mode=hot')['items'][0]['id']==9


def test_rank_recency_and_diversity():
    stamp=1770000000000
    def work(k,age,n,subject,owner,liked=False):
        return dict(id=k,likes=n,created=stamp-3600000*age,liked=liked,voices=0,owner=owner,
                    joined=False,lens='camera',subject=subject,edition=None)
    rows=[work(1,2,4,'鸽',4),work(2,720,10,'鸽',6),work(3,2,4,'鸽',4),work(4,2,3,'雁',5)]
    assert [p['id'] for p in sequence(rows,7,'hot',stamp)]==[3,1,4,2]
    assert [p['id'] for p in sequence(rows,7,'recommend',stamp)][:2]==[3,4]


def test_package_integrity():
    manifest=json.loads((STATIC/'expedition.json').read_text(encoding='utf-8'))
    assert len(manifest['parts'])==41
    plan=json.loads((ROOT/'src/depot.json').read_text(encoding='utf-8'))
    assert set(plan['hashes'])==set(manifest['parts'])
    loader=(STATIC/'field-loader.js').read_text(encoding='utf-8')
    bundled=any((STATIC/d).is_dir() for d in ('field','first'))
    # The source distribution pins the same files as the complete local build.
    # If either bundle directory ships, the entire set must be present.
    def check_bundle(folder, file, size, checksum):
        assert len(checksum)==64 and checksum in loader
        assert bytes.fromhex(checksum) and file.endswith('.'+checksum[:14]+'.bin')
        assert size>0 and '/' not in file and '\\' not in file
        if bundled:
            blob=STATIC/folder/file
            assert blob.stat().st_size==size
            assert hashlib.sha256(blob.read_bytes()).hexdigest()==checksum
    for name,(file,n) in manifest['parts'].items():
        check_bundle('field',file,n,plan['hashes'][name])
    assets=set()
    for pack in plan['first']:
        check_bundle('first',pack['file'],pack['size'],pack['hash'])
        assert not assets.intersection(pack['entries'])
        assets.update(pack['entries'])
    assert assets==set(manifest['parts'])
    plates=json.loads((ROOT/'curation.json').read_text(encoding='utf-8'))
    assert len(plates)==len(json.loads((ROOT/'src/bake/ready/featured.json').read_text(encoding='utf-8')))
    for plate in plates:
        for suffix in ('tile','full'):
            img=STATIC/'photos'/f"{plate['key']}-{suffix}.webp"
            with Image.open(img) as photo:
                assert photo.format=='WEBP' and photo.width>=720
    assert 'function owl(' not in (ROOT/'src/game/loadArt.js').read_text(encoding='utf-8')
    assert '观鸟模拟器' in (ROOT/'templates/play.html').read_text(encoding='utf-8')


def test_load_more_preserves_exposure_order_after_like(site):
    a=register(site,'天光')
    first=a.get('/api/photos?mode=hot&size=8').json()
    first_ids={r['id'] for r in first['items']}
    assert 1 not in first_ids
    a.put('/api/photos/1/like',json={'liked':True})
    rest,tail=first,{}
    while rest['more']:
        rest=a.get(f"/api/photos?mode=hot&stamp={first['stamp']}&size=8&offset={rest['next']}").json()
        assert not tail.keys() & {r['id'] for r in rest['items']}
        tail.update({r['id']:r for r in rest['items']})
    assert not first_ids.intersection(tail)
    assert len(tail)==ART_COUNT-len(first_ids) and tail[1]['likes']==1 and tail[1]['liked']
    assert a.get('/api/photos?mode=hot').json()['items'][0]['id']==1


def test_stale_tab_does_not_act_for_new_user(site):
    a=register(site,'旧标签')
    b=register(site,'新标签')
    stale_id=a.get('/api/me').json()['user']['id']
    response=b.post('/api/photos/1/comments',headers={'X-Bird-User':stale_id},json={'body':'你好'})
    assert response.status_code==401
    assert not a.get('/api/photos/1/comments').json()['items']
    assert b.get('/api/me').json()['user']['name']=='新标签'



def test_photographer_counts_and_order(site):
    a,b,c=register(site,'栖木'),register(site,'枝头'),register(site,'水面')
    assert a.get('/api/photographers').json()['items']==[]
    assert a.get('/api/photographers?mode=bad').status_code==422
    assert a.get('/api/photos?mode=author').status_code==422
    assert b.put('/api/photos/1/view').json()=={'added':False,'views':0}
    def submit(client):
        r=client.post('/api/photos',json=exposure(client))
        assert r.status_code==201
        return '/api/photos/'+str(r.json()['photo']['id'])
    p,q,r=submit(a),submit(a),submit(b)
    assert b.get('/api/photos?mode=author&author=栖木').json()['items'][0]['author']=='栖木'
    assert c.get(p).json()['photo']['views']==0
    assert a.put(p+'/view').json()=={'views':0,'added':False}
    assert c.put(p+'/view').json()=={'views':1,'added':True}
    assert c.put(p+'/view').json()=={'views':1,'added':False}
    assert c.put(q+'/view').json()['added']
    assert b.put(q+'/view').json()['added']
    assert a.put(r+'/like',json={'liked':True}).status_code==200
    assert a.put(r+'/view').json()['views']==1
    assert c.put(r+'/like',json={'liked':True}).status_code==200
    assert c.put(p+'/like',json={'liked':True}).status_code==200
    by_likes=b.get('/api/photographers?mode=likes&size=1').json()
    assert by_likes['more'] and by_likes['items'][0]['name']=='枝头' and by_likes['items'][0]['mine']
    assert b.get('/api/photographers?offset=1').json()['items'][0]['rank']==2
    first,second=c.get('/api/photographers?mode=views').json()['items']
    assert (first['name'],first['views'],first['likes'],first['works'])==('栖木',3,1,2)
    assert second['views']==1 and second['likes']==2 and not first['mine']
    assert a.get('/api/me').json()['user']['views']==3
    assert a.delete(q).status_code==200
    assert c.put(q+'/view').status_code==404
    assert a.get('/api/me').json()['user']['views']==1
    assert c.put(r+'/like',json={'liked':False}).status_code==200
    assert b.delete(r).status_code==200
    assert len(c.get('/api/photographers').json()['items'])==1
    assert TestClient(site).get('/api/photographers').status_code==401


def test_opening_is_idempotent(site):
    from birding.opening import import_prints
    original=register(site,'阿祈')
    assert import_prints(site.state.store)==12
    assert import_prints(site.state.store)==0
    assert not original.get('/api/photos?mode=mine').json()['items']
    people=original.get('/api/photographers?size=12').json()['items']
    assert len(people)==4 and sum(r['works'] for r in people)==12
    assert all(not (r['mine'] or r['name']=='阿祈' or r['views'] or r['likes']) for r in people)
    assert original.get('/api/world').json()['online']==0
    assert all(original.get(r['tile']).status_code==200 for r in people)
    top=original.get('/api/photos?size=12').json()['items']
    assert {r['title'] for r in top[:2]}=={'雁过斜阳','穿林而来'}
    assert any(not r['official'] for r in top[2:])

@pytest.mark.parametrize('name',[None,'','   ','林间夜鹭'])
def test_publication_title_is_optional(site,name):
    a=register(site,'雨前')
    snap=exposure(a)
    if name is None:
        del snap['title']
    else:
        snap['title']=name
    r=a.post('/api/photos',json=snap)
    assert r.status_code==201
    assert r.json()['photo']['title']==((name or '').strip() or snap['subject'])
    assert a.post('/api/photos',json=snap).json()['exists']
