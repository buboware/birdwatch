"""Hourly metrics are private and independent of game movement and time of day."""
from contextlib import closing
import csv
from io import StringIO
import json
import time

from fastapi.testclient import TestClient
import pytest

from birding import usage
from birding.app import create_app
from birding.storage import Store
from tools.stats import as_csv, read

H=usage.HOUR
T0=(time.time_ns()//1_000_000//H-1)*H
A='a'*24
B='b'*24
IP='192.0.2.11'
HEAD={'x-bird-request':'1'}


@pytest.fixture
def meter(tmp_path,monkeypatch):
    store=Store(tmp_path)
    store.setup()
    t=[T0]
    monkeypatch.setattr(usage,'now',lambda:t[0])
    with closing(store.connect()) as db:
        usage.setup(db)
        def pulse(delta,action='pulse',seq=1,player='one',tab=A,host=IP):
            t[0]=T0+delta
            usage.pulse(db,host,player,tab,seq,action)
        yield db,t,pulse


def test_same_ip_refresh_and_rotation(meter):
    db,t,_=meter
    for host in (IP,IP,'::ffff:192.0.2.11','2001:db8::2','2001:0db8:0:0:0:0:0:2'):
        usage.visit(db,host,view=True)
    assert tuple(db.execute('SELECT unique_ips,page_views,players FROM usage_hourly').fetchone())==(2,5,0)
    hashes={r[0] for r in db.execute('SELECT address FROM usage_seen')}
    assert len(hashes)==2 and all(len(h)==16 for h in hashes)
    t[0]+=H
    usage.visit(db,IP)
    assert db.execute('SELECT count(*) FROM usage_seen').fetchone()[0]==1
    assert db.execute('SELECT address FROM usage_seen').fetchone()[0] not in hashes
    assert [r[0] for r in db.execute('SELECT unique_ips FROM usage_hours ORDER BY hour')]==[2,1]
    assert IP not in ''.join(db.iterdump())


def test_per_player_average_overlap_and_restart(meter,tmp_path):
    db,t,pulse=meter
    pulse(0,'start')
    pulse(3_000,'start',tab=B)
    pulse(4_000,'start',player='two')
    pulse(5_000,'stop',2,tab=B)
    usage.setup(db)  # A service restart must preserve short, active intervals.
    pulse(10_000,'stop',2,player='two')
    pulse(15_000,'pulse',2)
    pulse(16_000,'pulse',2) # retried message
    pulse(20_000,'stop',3)
    pulse(21_000,'pulse',1) # stale heartbeat after stop
    pulse(30_000,'start',4)
    pulse(32_000,'stop',5)
    assert tuple(db.execute('SELECT players,play_ms,avg_seconds FROM usage_hourly').fetchone())==(2,28000,14)
    report=read(tmp_path,3)
    assert report['periods']['3']['avg_seconds']==14
    assert 'one' not in json.dumps(report)
    assert IP not in json.dumps(report)
    assert db.execute('SELECT max(play_ms) FROM usage_players').fetchone()[0]==22000


def test_cross_hour_splits_sessions_and_missing_intervals(meter):
    db,t,pulse=meter
    pulse(H-7000,'start')
    pulse(H+8000,'pulse',2)
    pulse(H+11000,'stop',3)
    pulse(H+12000,'start',4)
    pulse(H+120000,'pulse',5) # dropped connection
    pulse(H+122100,'stop',6)
    t[0]=T0+H*3+1000
    usage.visit(db,IP)
    from tools.stats import summarize
    report=summarize(db,24,8,t[0])
    rows=report['rows']
    assert len(rows)==4
    assert [z['play_ms'] for z in rows]==[7000,13100,0,0]
    assert [z['unique_ips'] for z in rows]==[1,1,0,1]
    assert rows[0]['hour'].endswith('+08:00') and rows[-1]['partial']
    assert report['periods']['24']['avg_seconds']==20.1
    assert report['periods']['24']['players']==1
    assert len(list(csv.reader(StringIO(as_csv(report)))))==5


def test_guest_visits_and_authenticated_clock(tmp_path,monkeypatch):
    t=[T0]
    monkeypatch.setattr(usage,'now',lambda:t[0])
    app=create_app(tmp_path)
    with TestClient(app,headers=HEAD,client=(IP,1333)) as c:
        assert c.head('/').status_code==200
        assert c.get('/healthz').is_success
        assert c.get('/',headers={'sec-fetch-dest':'empty'}).is_success
        assert c.get('/',headers={'purpose':'prefetch'}).is_success
        assert c.get('/').is_success
        assert c.get('/',headers={'X-Forwarded-For':'198.51.100.1'}).is_success
        url='/api/playtime'
        body=dict(action='start',tab=A,seq=1)
        assert c.post(url,json=body).status_code==401
        assert c.post('/api/register',json={'name':'小雨'}).is_success
        assert c.get('/api/world?lobby=abcdef0123456789').is_success
        assert c.post(url,json=dict(body,seconds=999999)).status_code==422
        assert c.post(url,json=body,headers={'X-Bird-User':'different'}).status_code==401
        assert c.post(url,json=body,headers={'origin':'https://another.invalid'}).status_code==403
        assert c.post(url,json=body).status_code==204
        t[0]+=5200
        assert c.post(url,json=dict(body,action='stop',seq=2)).status_code==204
        with closing(app.state.store.connect()) as db:
            row=db.execute('SELECT * FROM usage_hourly').fetchone()
            assert (row['unique_ips'],row['page_views'],row['players'],row['play_ms'])==(1,2,1,5200)
        assert c.get('/api/stats').status_code==404
        assert c.get('/tools/stats.html').status_code==404
