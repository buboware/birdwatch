"""Public list, authenticated writes and the shared feedback window."""
from fastapi.testclient import TestClient

from birding import app as source
from birding import storage

HEAD={'x-bird-request':'1'}


def account(app,name,ip='192.0.2.4'):
    c=TestClient(app,headers=HEAD,client=(ip,20480))
    assert c.post('/api/register',json={'name':name}).status_code==201
    return c


def test_wall_and_permissions(tmp_path):
    app=source.create_app(tmp_path)
    with TestClient(app,headers=HEAD) as visitor:
        assert visitor.get('/api/feedback').json()=={'items':[],'next':None}
        assert visitor.post('/api/feedback',json={'body':'guest'}).status_code==401
        a,b=account(app,'河曲'),account(app,'蛙鸣')
        for body in [' ', 'x'*501, 'a\u202eb', '\x00']:
            assert a.post('/api/feedback',json={'body':body}).status_code==422
        text='第一行\n第二行 <strong>夜鹭</strong>'
        entry=a.post('/api/feedback',json={'body':text})
        assert entry.status_code==201
        path='/api/feedback/'+str(entry.json()['id'])
        assert a.get('/api/feedback').json()['items'][0]['mine']
        row=visitor.get('/api/feedback').json()['items'][0]
        assert row['name']=='河曲' and row['body']==text and not row['mine']
        assert set(row)=={'name','created','body','id','mine'}
        assert b.delete(path).status_code==404
        assert a.delete(path).status_code==200
        assert not b.get('/api/feedback').json()['items']


def test_limit_survives_switching_accounts_and_resets_at_midnight(tmp_path,monkeypatch):
    app=source.create_app(tmp_path)
    with TestClient(app):
        a=account(app,'红松')
        b=account(app,'青山')
        other=account(app,'柳树','192.0.2.16')
        now=storage.now()
        monkeypatch.setattr(source,'FEEDBACK_PER_IP_DAY',2)
        monkeypatch.setattr(storage,'now',lambda:now)
        url='/api/feedback'
        first=a.post(url,json={'body':'这条会撤回'})
        assert first.status_code==201
        assert a.delete(url+'/'+str(first.json()['id'])).status_code==200
        assert b.post(url,json={'body':'好'}).status_code==201
        blocked=a.post(url,json={'body':'再试'},headers={'x-forwarded-for':'203.0.113.99'})
        assert blocked.status_code==429
        assert 'limit' not in blocked.json()
        assert other.post(url,json={'body':'另一条'}).status_code==201
        assert len(a.get(url).json()['items'])==2
        monkeypatch.setattr(storage,'now',lambda:(now//86400000+1)*86400000)
        assert b.post(url,json={'body':'明天'}).status_code==201
        assert len(b.get(url).json()['items'])==3


def test_paging_and_persistence(tmp_path,monkeypatch):
    monkeypatch.setattr(source,'FEEDBACK_PER_IP_DAY',100)
    with TestClient(source.create_app(tmp_path),headers=HEAD) as member:
        member.post('/api/register',json={'name':'纸鸢'}).raise_for_status()
        for n in range(65):
            member.post('/api/feedback',json={'body':'记录 '+str(n)}).raise_for_status()
    with TestClient(source.create_app(tmp_path),headers=HEAD) as visitor:
        args={}
        seen=[]
        for _ in range(3):
            rows=visitor.get('/api/feedback',params=args).json()
            seen.extend(item['body'] for item in rows['items'])
            args['before']=rows['next']
        assert args['before'] is None
        assert seen==['记录 '+str(n) for n in reversed(range(65))]
