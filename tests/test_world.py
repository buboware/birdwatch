"""Run two independent clients against one reserve, without touching real accounts."""
import time
import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect
from birding.app import create_app
from birding.world import parse, Walker, Reserve

ORIGIN = {'origin':'http://testserver'}
POSITION = [-.653, .752, 1., .4, -.19, 0, 1, 1, 0, .117, 2.1, .51, 0]


def signup(c, name):
    r = c.post('/api/register', headers={'x-bird-request':'1'}, json={'name':name})
    assert r.status_code==201, r.text
    return '/ws/field?account='+r.json()['user']['id']


def step(ws, args=POSITION):
    ws.send_json(args)
    return ws.receive_json()


def test_live(tmp_path):
    app = create_app(tmp_path)
    with TestClient(app) as a:
        b = TestClient(app)
        p,q = signup(a,'木落'), signup(b,'晨露')
        assert b.get('/api/world').json()=={'online':0,'cell':3,'tiles':[]}
        with a.websocket_connect(p,headers=ORIGIN) as w:
            assert w.receive_json()['self'][1]=='木落'
            assert step(w)==[1,[]]
            with b.websocket_connect(q,headers=ORIGIN) as other:
                assert other.receive_json()['self'][1]=='晨露'
                remote=POSITION.copy()
                remote[0]=2
                result=step(other,remote)
                assert result[0]==2 and result[1][0][1]=='木落' and result[1][0][-1]==POSITION
                assert step(w)[1][0][-1]==remote
                info=a.get('/api/world').json()
                assert info['online']==2 and len(info['tiles'])==2
                assert b.get('/api/world?heat=0').json()=={'online':2}
                assert a.get('/api/world?x=-555&z=900').json()['tiles']==[]
                assert a.get('/api/world?x=NaN').status_code==422
                remote[0]=763
                assert step(other,remote)==[2,[]]
                assert step(w)==[2,[]]
                drone = remote[:6]+[3,1,1]+remote[9:]+[3,6,5]
                assert step(other,drone)[1][0][1]=='木落'
            assert step(w)==[1,[]]
        assert a.get('/api/world').json()['online']==0
    with TestClient(create_app(tmp_path)) as c:
        signup(c,'新观众')
        density = c.get('/api/world').json()
        assert density['online']==0 and all(dot[-1]==0 for dot in density['tiles'])
        assert len(density['tiles'])==2 and '木落' not in str(density)


def test_ws_permissions(tmp_path):
    app=create_app(tmp_path)
    with TestClient(app) as a:
        assert a.get('/api/world').status_code==401
        p=signup(a,'林间')
        for c,url,headers in [(TestClient(app),p,ORIGIN),(a,p,{'origin':'http://untrusted.example'}),
                              (a,p+'1',ORIGIN),(a,p,{})]:
            with pytest.raises(WebSocketDisconnect):
                with c.websocket_connect(url,headers=headers):
                    pass
        with a.websocket_connect(p,headers=ORIGIN) as w:
            w.receive_json()
            step(w)
            with a.websocket_connect(p,headers=ORIGIN) as newer:
                newer.receive_json()
                assert step(newer)==[1,[]]
                with pytest.raises(WebSocketDisconnect) as closed:
                    step(w)
                assert closed.value.code==4001
                with pytest.raises(WebSocketDisconnect):
                    step(newer,{'name':'虚构作者'})
    for body in ['null','[]','[NaN]','x'*1024,'['*165+'1'+']'*165]:
        assert parse(body) is None


def test_density_tracks_walking(tmp_path):
    reserve=Reserve(None)
    player = Walker(1,'test',3)
    for i,x in enumerate([-6,-1,4,545,545]):
        reserve.observe(player,[x,1,3],time.monotonic()+i*1.1)
    assert len(reserve.pending)==5
    assert max(reserve.pending.values()) < 1.5
    assert not any(10<=i<=180 for i,j in reserve.pending)



def test_stationary_updates(tmp_path):
    with TestClient(create_app(tmp_path)) as a:
        p=signup(a,'站在树下')
        with a.websocket_connect(p,headers=ORIGIN) as w:
            w.receive_json()
            assert step(w)==[1,[]]
            w.send_text('=')
            assert w.receive_text()=='='
            assert a.get('/api/world').json()['online']==1
        with a.websocket_connect(p,headers=ORIGIN) as w:
            w.receive_json()
            w.send_text('=')
            with pytest.raises(WebSocketDisconnect):
                w.receive_text()


def test_lobby_and_field_count_accounts_once(tmp_path):
    app = create_app(tmp_path)
    h = {'x-bird-request':'1'}
    one,two='ab'*8,'dc'*8
    with TestClient(app,headers=h) as a:
        b = TestClient(app,headers=h)
        field = signup(a,'林下见')
        signup(b,'浅水边')
        first = a.get('/api/world?lobby='+one).json()
        assert first['online']==1 and first['tiles']==[]
        assert a.get('/api/world?lobby='+two+'&heat=0').json()=={'online':1}
        assert b.get('/api/world?lobby='+one).json()['online']==2
        with a.websocket_connect(field,headers=ORIGIN) as w:
            w.receive_json()
            assert step(w)==[2,[]]
            density = b.get('/api/world?lobby='+one).json()
            assert sum(tile[3] for tile in density['tiles'])==1
            for ticket in (one,two):
                assert a.post('/api/lobby/leave?tab='+ticket).status_code==200
            w.send_text('=')
            assert w.receive_text()=='='
        assert b.get('/api/world').json()['online']==1
        assert b.post('/api/lobby/leave?tab='+one).status_code==200
        assert a.get('/api/world').json()['online']==0
        assert a.get('/api/world?lobby=spoof').status_code==422
        assert a.post('/api/lobby/leave?tab='+one,headers={'origin':'https://other.invalid'}).status_code==403

def test_expire_lobby():
    r=Reserve(None)
    r.visit(4,'c'*16)
    assert r.population([])==1
    r.visits[4]['c'*16]-=46
    r.checked=0
    assert r.population([])==0 and not r.pending
