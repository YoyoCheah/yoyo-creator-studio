from uuid import uuid4
import pytest
from fastapi.testclient import TestClient
from . import main

headers={'X-Studio':'1'}

def test_rates():
    out=main.metrics([dict(views=5000,saves=100,shares=None,likes=0)])[0]
    assert (out['savesRate'],out['sharesRate'],out['likesRate'])==(2,None,0)

def test_flow(monkeypatch):
    monkeypatch.delenv('OPENAI_API_KEY',raising=False)
    ids=[str(uuid4()) for _ in range(3)]
    with TestClient(main.app) as c:
        try:
            for i,id in enumerate(ids):
                data=dict(title='测试 '+str(i),platform='抖音',hours=24 if i==2 else 72,id=id,views=5000,saves=100)
                assert c.post('/api/posts',json=data).status_code==403
                assert c.post('/api/posts',headers=headers,json=data).is_success
            assert c.post('/api/posts',headers=headers,json=dict(data,views=0)).status_code==422
            records=[p for p in c.get('/api/posts').json() if p['id'] in ids]
            assert len(records)==3 and records[0]['savesRate']==2
            assert c.post('/api/ideas',headers=headers,json={'ids':ids}).status_code==422
            assert c.post('/api/ideas',headers=headers,json={'ids':ids[:2]}).status_code==503
            def fake(prompt,data,schema):
                if schema is main.Ideas:
                    return schema(observation='test',limitations='small',ideas=['a','b','c'])
                return schema(overview='test',rights='test',rows=[main.Shot(**{k:'test' for k in main.Shot.model_fields})])
            monkeypatch.setattr(main,'generate',fake)
            assert len(c.post('/api/ideas',headers=headers,json={'ids':ids[:2]}).json()['ideas'])==3
            assert c.post('/api/plan',headers=headers,json={'id':ids[0],'title':'test','body':'test'}).is_success
            assert any(x['id']==ids[0] for x in c.get('/api/scripts').json())
        finally:
            for id in ids:
                c.delete('/api/posts/'+id,headers=headers)
            with main.connect() as db:
                db.execute('DELETE FROM scripts WHERE id=%s',(ids[0],))
