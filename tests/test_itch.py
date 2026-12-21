"""The packaged game shares the reserve, never the website user's identity."""
from contextlib import closing
import re

from fastapi.testclient import TestClient
import pytest
from starlette.websockets import WebSocketDisconnect

from birding import itch, usage
from birding.app import create_app

HEAD = {'origin': itch.ORIGIN, 'host': itch.HOST}
PATH = '/ws/itch'
KEY = '3b' * 12
POSE = [-.65, .752, 1., .4, -.19, 0, 1, 1, 0, .117, 2.1, .51, 0]


def enter(ws, mode='live', playing=True, key=KEY):
    ws.send_text(f'v1/{mode}/{int(playing)}/{key}')
    if mode == 'live':
        return ws.receive_json()['self']


def step(ws, x=0):
    ws.send_json([x] + POSE[1:])
    return ws.receive_json()


def test_shared_reserve_and_separate_identities(tmp_path):
    app = create_app(tmp_path)
    with TestClient(app) as client:
        r = client.post('/api/register', headers={'x-bird-request': '1'}, json={'name': 'Viewer'})
        assert r.status_code == 201
        account = r.json()['user']['id']
        route = '/ws/field?account=' + account
        with client.websocket_connect(route, headers={'origin': 'http://testserver'}) as player:
            website = player.receive_json()['self']
            assert website[1] == 'Viewer'
            assert step(player) == [1, []]
            with client.websocket_connect(PATH, headers=HEAD) as guest:
                identity = enter(guest)
                assert identity[0] < 0 and re.fullmatch(r'[A-Za-z]+ #[0-9A-F]{4}', identity[1])
                assert 0 <= identity[2] < 12
                count, rows = step(guest, 2)
                assert count == 2 and rows[0][:3] == website
                count, rows = step(player)
                assert count == 2 and rows[0][:3] == identity and rows[0][3][0] == 2
                assert client.get('/api/world?heat=0').json() == {'online': 2}
                with client.websocket_connect(PATH, headers=HEAD) as second:
                    other = enter(second)
                    assert identity[0] != other[0] and identity[1] != other[1]
                    assert step(second, 300) == [3, []]
                assert step(guest, 735) == [2, []]
            assert step(player) == [1, []]
        assert client.get('/api/me').json()['user']['id'] == account
        with closing(app.state.store.connect()) as db:
            assert db.execute('SELECT count(*) FROM users').fetchone()[0] == 1


def test_guest_boundary(tmp_path):
    app = create_app(tmp_path)
    with TestClient(app) as client:
        for path, headers in [
            (PATH, {}),
            (PATH, {**HEAD, 'host': 'other.example'}),
            (PATH, {**HEAD, 'origin': 'https://itch.io'}),
            (PATH, {**HEAD, 'origin': 'null'}),
            (PATH + '?account=123', HEAD),
            ('/ws/field?account=123', HEAD),
        ]:
            with pytest.raises(WebSocketDisconnect) as closed:
                with client.websocket_connect(path, headers=headers):
                    pytest.fail('The client should not have been admitted')
            assert closed.value.code == 1008
        for bad in ['v1/live/1/name', 'v1/solo/2/' + KEY, 'v2/live/1/' + KEY,
                    'v1/live/1/' + KEY + '/Viewer', '[]', '']:
            with client.websocket_connect(PATH, headers=HEAD) as guest:
                guest.send_text(bad)
                assert guest.receive()['code'] == 1008
        with client.websocket_connect(PATH, headers=HEAD) as guest:
            enter(guest)
            guest.send_json({'id': 7, 'name': 'Other', 'pose': POSE})
            assert guest.receive()['code'] == 1008
        with closing(app.state.store.connect()) as db:
            assert not db.execute('SELECT 1 FROM users').fetchone()


def test_solo_has_no_pose_and_playtime_counts_only_foreground(tmp_path, monkeypatch):
    app = create_app(tmp_path)
    t = [100 * usage.HOUR - 2000]
    monkeypatch.setattr(usage, 'now', lambda: t[0])
    with TestClient(app) as client, closing(app.state.store.connect()) as db:
        # Wait for the server's acknowledged start before advancing its clock.
        with client.websocket_connect(PATH, headers=HEAD) as guest:
            enter(guest)
            assert step(guest) == [1, []]
            t[0] += 4500
            guest.send_text('-')
            guest.send_text('=')
            assert guest.receive_text() == '='
            t[0] += 7000
            guest.send_text('+')
            guest.send_text('=')
            assert guest.receive_text() == '='
            t[0] += 1200
            guest.send_text('-')
            guest.send_text('=')
            assert guest.receive_text() == '='
        rows = db.execute('SELECT players, multiplayer, play_ms FROM usage_itch_hourly ORDER BY hour')
        assert list(map(tuple, rows)) == [(1, 1, 2000), (1, 1, 3700)]
        with client.websocket_connect(PATH, headers=HEAD) as solo:
            enter(solo, 'solo', False)
            solo.send_text('=')
            solo.send_json(POSE)
            assert solo.receive()['code'] == 1008
        assert db.execute('SELECT sum(play_ms) FROM usage_hourly').fetchone()[0] == 5700


def test_solo_counters_and_same_tab_reconnect(tmp_path, monkeypatch):
    app = create_app(tmp_path)
    t = [100 * usage.HOUR]
    monkeypatch.setattr(usage, 'now', lambda: t[0])
    with TestClient(app), closing(app.state.store.connect()) as db:
        usage.pulse(db, '192.0.2.21', KEY, 'ab'*12, 1, 'start', itch='solo')
        t[0] += 1000
        usage.pulse(db, '192.0.2.21', KEY, 'cd'*12, 1, 'start', itch='live')
        t[0] += 5000
        usage.pulse(db, '192.0.2.21', KEY, 'ab'*12, 2, 'stop', itch='solo')
        assert tuple(db.execute('SELECT players,multiplayer,play_ms FROM usage_itch_hourly').fetchone()) == (1, 0, 6000)
        t[0] += 3000
        usage.pulse(db, '192.0.2.21', KEY, 'cd'*12, 2, 'stop', itch='live')
        assert tuple(db.execute('SELECT players,multiplayer,play_ms FROM usage_itch_hourly').fetchone()) == (1, 1, 9000)
        assert db.execute('SELECT unique_ips FROM usage_hourly').fetchone()[0] == 1



def test_website_login_pairing_expiry_and_logout(tmp_path, monkeypatch):
    app = create_app(tmp_path)
    with TestClient(app) as site, TestClient(app) as embed:
        headers = {'x-bird-request': '1'}
        assert site.post('/api/itch/link', headers=headers).status_code == 401
        response = site.post('/api/register', headers=headers, json={'name': 'Alpine'})
        me = response.json()['user']
        assert site.post('/api/itch/link', headers=headers).status_code == 409
        headers['x-bird-user'] = me['id']
        crossed = {**headers, 'Origin': itch.ORIGIN}
        assert site.post('/api/itch/link', headers=crossed).status_code == 403
        page = site.get('/itch?lang=en')
        assert 'itch-link.js' in page.text and page.headers['cache-control'] == 'no-store'
        assert "frame-ancestors 'self'" in page.headers['content-security-policy']

        def request_code():
            return site.post('/api/itch/link', headers=headers).json()['code']

        def command(text):
            with embed.websocket_connect(PATH, headers=HEAD) as ws:
                ws.send_text('v1/' + text)
                return ws.receive_json()

        first, second = request_code(), request_code()
        assert command('link/' + first) == {'link': None}
        profile = command('link/' + second)['link']
        assert profile['name'] == me['name'] and profile['id'] == me['id']
        ticket = profile['ticket']
        assert command('link/' + second) == {'link': None}
        assert command('check/' + ticket) == {'linked': me['id']}
        assert embed.get('/api/me').json()['user'] is None
        assert embed.post('/api/login', headers=headers, json={'code': ticket}).status_code == 401
        with embed.websocket_connect(PATH, headers=HEAD) as ws:
            ws.send_text('v1/live/1/' + KEY + '/' + ticket)
            identity = ws.receive_json()['self']
            assert identity[0] > 0 and identity[1] == me['name']
            assert step(ws) == [1, []]
            assert site.get('/api/world?heat=0&lobby=' + 'a' * 16).json()['online'] == 1
        assert command('unlink/' + ticket) == {'ok': True}
        assert command('check/' + ticket) == {'linked': None}
        with embed.websocket_connect(PATH, headers=HEAD) as ws:
            ws.send_text('v1/live/1/' + KEY + '/' + ticket)
            assert ws.receive()['code'] == 4003
        assert site.get('/api/me').json()['user']['name'] == 'Alpine'
        expired = request_code()
        with monkeypatch.context() as m:
            future = itch.now() + 121_000
            m.setattr(itch, 'now', lambda: future)
            assert command('link/' + expired) == {'link': None}
        ticket = command('link/' + request_code())['link']['ticket']
        assert site.post('/api/logout', headers=headers).status_code == 200
        assert command('check/' + ticket) == {'linked': None}
        with closing(app.state.store.connect()) as db:
            assert db.execute('SELECT count(*) FROM users').fetchone()[0] == 1
            assert db.execute('SELECT count(*) FROM itch_links').fetchone()[0] == 0


def test_linked_time_on_two_devices_does_not_double_count(tmp_path, monkeypatch):
    app = create_app(tmp_path)
    t = [120 * usage.HOUR]
    monkeypatch.setattr(usage, 'now', lambda: t[0])
    with TestClient(app), closing(app.state.store.connect()) as db:
        def report(tab, seq, action, **kw):
            usage.pulse(db, '192.0.2.19', KEY, tab * 12, seq, action, **kw)
        report('ab', 1, 'start')
        t[0] += 3000
        report('cd', 1, 'start', itch='live', linked=True)
        t[0] += 5000
        report('ab', 2, 'stop')
        t[0] += 2000
        report('cd', 2, 'stop', itch='live', linked=True)
        assert tuple(db.execute('SELECT players,play_ms FROM usage_hourly').fetchone()) == (1, 10000)
        assert tuple(db.execute('SELECT players,play_ms FROM usage_itch_hourly').fetchone()) == (1, 7000)
