"""Derive the playable first LOD from the shipped rig grids. No runtime dependencies.
Run only when the field models change. The full arrays are loaded progressively.
"""
from pathlib import Path
import hashlib,json,math,struct,zlib,io,os
import numpy as np
from PIL import Image
from functools import lru_cache
os.chdir(Path(__file__).resolve().parents[1])
assets=json.loads(Path('src/assets.json').read_text(encoding='utf-8'))['parts']
out=Path('static/first')
out.mkdir(exist_ok=True)
manifest={}
sha=lambda data:hashlib.sha256(data).hexdigest()
def decode(d):
    d=zlib.decompress(d)
    count=struct.unpack_from('<I',d)[0]
    return json.loads(d[4:4+count]),memoryview(d)[4+count:]
class Writer:
    def __init__(self):
        self.data=bytearray()
    def put(self,data):
        self.data+=bytes(-len(self.data)%4)
        pos=len(self.data)
        self.data+=data.tobytes()
        return [pos,data.size]
    def encode(self,doc):
        header=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode()
        header+=b' '*(-len(header)%4)
        return zlib.compress(struct.pack('<I',len(header))+header+self.data,7)

@lru_cache(maxsize=None)
def take(r,c,h,w,wrap):
    row=np.rint(np.linspace(0,r-1,h)).astype(np.int64)
    col=np.rint(np.linspace(0,c-1+wrap,w+wrap)[:w]).astype(np.int64)
    return (row[:,None]*c+col).reshape((1,-1))

def select(grids,owl,exact=False):
    ids=[]
    new=[]
    origin=count=0
    for g in grids:
        if owl:n,r,c,wrap,flip,k=g
        else:r,c,wrap,flip,k,n=g
        if exact:
            h,w,step=r,c,1
        elif owl:
            rate=.22 if k in (4,5,6) else .286
            h=min(r,max(3,round(r*rate)))
            w=min(c,max(7 if wrap else 3,round(c*rate)))
            step=0 if k in (2,9,10,12) else 4 if n>180 else 1
        else:
            rate=.25 if k in (0,4) else .408
            h=min(r,max(4 if k in (0,4) else 2,round(r*rate)))
            w=min(c,max(6 if wrap else 3 if k in (0,4) else 2,round(c*rate)))
            step=(1,4,8,0,1,7)[k]
        if step:
            chosen=np.arange(0,n,step)
            data=take(r,c,h,w,wrap)+origin+(chosen*r*c)[:,None]
            ids.append(data.ravel())
            count+=len(chosen)*(h-1)*(w+wrap-1)*2
            if owl:new.append([len(chosen),h,w,wrap,flip,k])
            else:new.append([h,w,wrap,flip,k,len(chosen)])
        origin+=n*r*c
    return (np.concatenate(ids) if ids else np.array([],dtype='int64')),new,count,origin

def optimize(key,raw):
    doc,buffer=decode(raw)
    writer=Writer()
    def source(field,kind):
        p,n=field
        return np.frombuffer(buffer,kind,count=n,offset=p)
    if key=='owl':
        for clip in doc['clips'].values():
            for k in ['poses','morph']:
                clip[k]=writer.put(source(clip[k],'<f4'))
        for name,m in doc['surfaces'].items():
            idx,m['grids'],m['t'],old=select(m['grids'],True)
            m['n']=len(idx)
            for k,t in [('pos','<i2'),('norm','i1'),('rgb','u1'),('aux','u1'),('down','u1'),('shape','<i2')]:
                if k not in m:continue
                v=source(m[k],t)
                part=v.reshape((-1,old,3))[:,idx,:] if k=='shape' else v.reshape((old,-1))[idx]
                m[k]=writer.put(part)
    else:
        for species,m in doc.items():
            total=tris=0
            used=[]
            for no,g in enumerate(m['patches']):
                precise=species=='goose' and no==6
                idx,g['g'],n,old=select(g['g'],False,precise)
                used.append(idx+total)
                total+=old;tris+=n
                for k,t in [('p','<i2'),('q','<i2'),('n','i1'),('m','i1'),('v','u1')]:
                    if k not in g:continue
                    arr=source(g[k],t).reshape((old,-1))[idx]
                    g[k]=writer.put(arr)
            assert total==m['vertices']
            selection=np.concatenate(used)
            m['vertices']=len(selection)
            m['triangles']=tris
            m['preview']=True
            if 'sky' in m:m['sky']=writer.put(source(m['sky'],'u1')[selection])
    return writer.encode(doc)

boxes=[[],[]]
for key,(filename,n) in assets.items():
    raw=Path('static/field',filename).read_bytes()
    manifest[key]=sha(raw)
    assert len(raw)==n and manifest[key][:14] in filename
    if key in ('owl','specimens','canopy','passage','swan'):
        entry=optimize(key,raw)
        print(key,len(raw),len(entry),flush=True)
    elif raw[:2]==b'\xff\xd8':
        with Image.open(io.BytesIO(raw)) as tile:
            dims=(384,384) if key in ('bark','normalBark','rock','soil','litter','fronds','frondsA') else (256,256)
            tile.thumbnail(dims,Image.Resampling.LANCZOS)
            dest=io.BytesIO()
            tile.save(dest,format='JPEG',quality=83,optimize=True)
            entry=dest.getvalue()
    else:entry=raw
    boxes[0 if key in ('owl','canopy','passage','specimens','swan') else 1].append((key,entry,len(entry)!=n))

first=[]
for i,box in enumerate(boxes):
    table={}
    content=bytearray()
    for k,entry,reduced in box:
        content+=bytes((-len(content))%4)
        table[k]=[len(content),len(entry),int(reduced)]
        content+=entry
    data=zlib.compress(content,5)
    digest=sha(data)
    name=('birds' if not i else 'forest')+'.'+digest[:14]+'.bin'
    (out/name).write_bytes(data)
    print(name,len(data))
    first.append(dict(file=name,size=len(data),hash=digest,entries=table))
Path('src/depot.json').write_text(json.dumps({'hashes':manifest,'first':first},separators=(',',':'))+'\n')
