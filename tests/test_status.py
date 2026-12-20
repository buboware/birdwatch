from contextlib import closing

from fastapi.testclient import TestClient

from birding.app import create_app
from birding.storage import Store
from birding import status


def test_public_registration_counts(tmp_path, monkeypatch):
    # Just after midnight in UTC+8, with a signup on either side.
    stamp = 48*status.HOUR - 8*status.HOUR + 1000
    monkeypatch.setattr(status, 'now', lambda: stamp)
    with TestClient(create_app(tmp_path)) as client:
        assert 'id="registered">0<' in client.get('/status').text
        with closing(Store(tmp_path).connect()) as db:
            for i, name in enumerate(('opening', 'guest1', 'guest2')):
                db.execute('INSERT INTO users(public_id,name,folded,created) VALUES(?,?,?,?)',
                           ('private-id-'+str(i),name,name,stamp-(2-i)*2000))
            db.execute("""INSERT INTO photos(owner,shot,created,title,note,subject,lens,mm,sun,portrait,version)
                SELECT id,'first-contact-01-01',?,'t','','','camera',70,0,0,'v'
                FROM users WHERE name='opening'""", (stamp,))
        for period, size in [('24h',24),('7d',7),('30d',30)]:
            r=client.get('/status',params={'period':period,'lang':'zh'})
            assert r.status_code==200 and 'noindex' in r.headers['x-robots-tag']
            assert 'id="registered">2<' in r.text and 'id="today">+1<' in r.text
            assert r.text.count('class="point"')==size
            assert r.text.index('guest2')<r.text.index('guest1')
            assert 'opening' not in r.text and 'private-id-' not in r.text
        assert 'Registered players' in client.get('/status?lang=en').text
        assert client.head('/status').status_code==200
        assert client.get('/status?period=bad').status_code==422
