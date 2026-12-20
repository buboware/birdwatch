// The only persistent stores are a small searchable catalogue and deflated
// exposure numbers. Display JPEGs belong to the current tab alone.
import {zlibSync} from 'fflate';
async function compress(raw){
    // Browser streams perform deflation off the input path. Old WebKit
    // falls back to fflate only once the current input event has returned.
    if(typeof CompressionStream==='function')try{
       return await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()
    }catch{}
    const b=zlibSync(new Uint8Array(raw),{level:4});
    return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)
}
const fallbackId=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),v=>v.toString(36)).join('');
const pad=n=>String(n).padStart(2,'0');
export function labelShot(shot){
 const when=Date.now(),date=new Date(when);
 const stamp=[date.getFullYear(),pad(date.getMonth()+1),pad(date.getDate()),'_',pad(date.getHours()),pad(date.getMinutes()),pad(date.getSeconds()),'_',String(when%1000).padStart(3,'0')].join('');
 const title='雨林';
 const format=shot.flight?'FPV':shot.thermal?'热成像_'+shot.mag.toFixed(1)+'x':shot.mm+'mm';
 const file='观鸟模拟器_'+title+'_'+stamp+'_'+format+'_'+shot.width+'x'+shot.height+'.jpg';
 const id=String(when)+'-'+fallbackId();
 Object.assign(shot,{when,id,title,file});
 return shot
}
function pack(raw,body){
 const shot={...raw,body},meta={...shot};delete meta.body;
 shot.bytes=new TextEncoder().encode(JSON.stringify(meta)).length+body.byteLength;
 return shot
}
function localCopy(prefix,shot){
 const values=new Uint8Array(shot.body);
 let s='';for(let i=0;i<values.length;i+=8192)s+=String.fromCharCode(...values.subarray(i,i+8192));
 localStorage.setItem(prefix+shot.id,JSON.stringify({...shot,body:btoa(s)}))
}
function transaction(db,stores,mode,start){
 return new Promise((ok,bad)=>{
   const tx=db.transaction(stores,mode),lookup=k=>tx.objectStore(k);
   let result;
   tx.oncomplete=()=>ok(result?.());
   tx.onerror=tx.onabort=()=>bad(tx.error||Error('storage error'));
   result=start(lookup)
 })
}
function openDatabase(dbName){
 return new Promise((done,reject)=>{
    const request=indexedDB.open(dbName,1);
    let closed=false;
    const fail=()=>{closed=true;clearTimeout(id);reject(Error('unavailable'))};
    const id=setTimeout(fail,4000);
    request.onupgradeneeded=()=>{
       const db=request.result;
       if(!db.objectStoreNames.contains('catalogue'))db.createObjectStore('catalogue',{keyPath:'id'});
       if(!db.objectStoreNames.contains('exposures'))db.createObjectStore('exposures')
    };
    request.onsuccess=()=>{
       clearTimeout(id);if(closed){request.result.close();return}done(request.result)
    };
    request.onblocked=request.onerror=fail
 })
}
export class Archive{
 constructor(readOnly=false){
    // The lobby can change profiles while this module stays loaded. Each
    // archive keeps its own key through pending writes and pagehide.
    this.dbName='buboware.birds.'+window.fieldAccount;
    this.prefix=this.dbName+'.v1.';
    this.pending=new Map();this.inflight=new Map();this.volatile=new Map();this.total=0;this.local=[];this.backend='';this.ready=this.init();
    // An immediate reload can pre-empt a queued transaction. Only when
    // leaving the page, journal any uncommitted numerical records locally.
    if(!readOnly)addEventListener('pagehide',()=>{
       for(const raw of this.inflight.values())try{
          const b=zlibSync(new Uint8Array(raw.body),{level:3});
          localCopy(this.prefix,pack(raw,b.buffer.slice(b.byteOffset,b.byteOffset+b.length)))
       }catch{}
    })
 }
 async init(){
    try{
       this.db=await openDatabase(this.dbName);
       this.db.onversionchange=()=>{this.db.close();this.db=null};
       this.total=await transaction(this.db,['catalogue'],'readonly',get=>{
          const r=get('catalogue').count();return ()=>r.result
       });
    }catch{this.db=null}
    try{
       const storage=window.localStorage,prefix=this.prefix;
       this.local=Object.keys(storage).filter(v=>v.startsWith(prefix)).map(s=>s.slice(prefix.length));
       this.hasLocal=true;
       if(this.db&&this.local.length){
          const committed=await transaction(this.db,['catalogue'],'readonly',get=>{
             const reqs=this.local.map(id=>get('catalogue').getKey(id));
             return ()=>new Set(reqs.map(r=>r.result).filter(Boolean))
          }).catch(()=>new Set());
          this.local=this.local.filter(id=>!committed.has(id));
          for(const id of committed)try{storage.removeItem(prefix+id)}catch{}
       }
       this.total+=this.local.length
    }catch{this.hasLocal=false}
 }
 enqueue(raw){
    this.inflight.set(raw.id,raw);
    const work=new Promise(resolve=>setTimeout(resolve,0)).then(async()=>{
       const body=await compress(raw.body);
       const shot=pack(raw,body);
       const backend=await this.put(shot);return {shot,backend}
    }).finally(()=>{this.pending.delete(raw.id);this.inflight.delete(raw.id)});
    this.pending.set(raw.id,work);return work
 }
 async flush(){await Promise.allSettled([...this.pending.values()])}
 async put(shot){
    await this.ready;
    const {body,...meta}=shot;
    if(this.db)try{
       await transaction(this.db,['catalogue','exposures'],'readwrite',get=>{
           get('exposures').add(body,meta.id);get('catalogue').add(meta)
       });
       this.total++;return this.backend='indexedDB'
    }catch{}
    if(this.hasLocal)try{
       localCopy(this.prefix,shot);
       this.local.push(shot.id);this.total++;return this.backend='localStorage'
    }catch{}
    this.volatile.set(shot.id,shot);this.total++;return this.backend='memory'
 }
 async ids(){
    await this.ready;await this.flush();
    let keys=[];
    if(this.db)keys=await transaction(this.db,['catalogue'],'readonly',get=>{
       const req=get('catalogue').getAllKeys();return ()=>req.result
    });
    const all=[...new Set([...keys,...this.local,...this.volatile.keys()])].sort().reverse();
    this.total=all.length;return all
 }
 async get(id){
    if(this.volatile.has(id))return this.volatile.get(id);
    if(this.local.includes(id)){
       const shot=JSON.parse(localStorage.getItem(this.prefix+id));
       shot.body=Uint8Array.from(atob(shot.body),c=>c.charCodeAt(0)).buffer;
       return shot
    }
    if(!this.db)throw Error('unavailable');
    const result=await transaction(this.db,['catalogue','exposures'],'readonly',get=>{
       const a=get('catalogue').get(id),b=get('exposures').get(id);
       return ()=>({...a.result,body:b.result})
    });
    if(!(result.body instanceof ArrayBuffer))throw Error('missing');
    return result
 }
}
