import {tr} from '../static/strings.js';
// The mirror only ever receives public immutable file names. No sessions,
// identity, pictures or game state are sent along with a model request.
import {unzlibSync} from 'fflate';
import plan from './depot.json';
const repo=import.meta.itch?'':'https://raw.githubusercontent.com/buboware/birdwatch-assets/';
const rev={field:'7dfc3785adf92ecffd02cd37bdbf9045cc2f51bf',first:'7dfc3785adf92ecffd02cd37bdbf9045cc2f51bf'};
const cacheName=import.meta.itch?'bird-itch-1':'bird-mesh-1';
const asset=name=>import.meta.itch?new URL('static/'+name,document.baseURI).pathname:'/static/'+name;
const M=1024*1024;
const delay=ms=>new Promise(ok=>setTimeout(ok,ms));
async function valid(data,size,expected){
 if(data.byteLength!==size)return false;
 if(!globalThis.crypto?.subtle)return location.protocol==='http:';
 const code=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
 return Array.from(code,v=>v.toString(16).padStart(2,'0')).join('')===expected
}
async function parallel(items,count,load){
 let cursor=0;
 await Promise.all(Array.from({length:Math.min(count,items.length)},async()=>{
    while(cursor<items.length)await load(items[cursor++])
 }))
}
function raw(k,record){
 const [file,size]=record;
 return {k,file,size,hash:plan.hashes[k],dir:'field',url:asset('field/'+file)}
}
function compressed(d){return {...d,dir:'first',url:asset('first/'+d.file)}}
class Depot{
 constructor(parts,signal){
   this.entries=Object.entries(parts).map(([k,v])=>raw(k,v));
   this.pack=plan.first.map(compressed);
   this.signal=signal;
   this.preferMirror=!import.meta.itch&&location.hostname==='bird.fuse.science'&&!!globalThis.crypto?.subtle;
   this.allowExternal=this.preferMirror;
   this.mirrorMisses=0;this.retryMirror=0;
   this.located=new Set();
   this.writes=new Set();
   this.pending=new Map();
   this.downloads=0;this.reuses=0;this.resumed=0;
   this.small=new Set();
   this.quality={done:0,total:0,left:0,active:false,complete:false,error:false};
 }
 async open(){
    try{
       this.cache=await caches.open(cacheName);
       for(const r of await this.cache.keys()){
          const p=new URL(r.url);
          this.located.add(p.pathname+p.search)
       }
    }catch{}
 }
 async cached(url){
   if(!this.cache||!this.located.has(url))return null;
   try{
     const r=await this.cache.match(url);
     return r?new Uint8Array(await r.arrayBuffer()):null
   }catch{return null}
 }
 store(url,bytes){
    if(!this.cache)return Promise.resolve(false);
    const job=(async()=>{
      try{
        await this.cache.put(url,new Response(bytes,{headers:{'Content-Type':'application/octet-stream'}}));
        this.located.add(url);
        return true
      }catch{return false}
    })();
    this.writes.add(job);job.finally(()=>this.writes.delete(job));return job
 }
 async clearParts(file){
    for(let i=0;i<Math.floor(file.size/M);i++){
       const path=file.url+'?piece='+i;
       if(this.located.delete(path))await this.cache.delete(path).catch(()=>{})
    }
 }
 async bytes(file,progress=()=>{}){
    const {url,size,hash,dir}=file;
    const local=await this.cached(url);
    if(local&&await valid(local,size,hash)){this.reuses++;progress(size);return local}
    const signal=this.signal;
    const whole=new Uint8Array(size);
    let read=0,parts=0,attempt=0;
    const partial=i=>url+'?piece='+i;
    while(read+M<size){
      const block=await this.cached(partial(parts));
      if(block?.length!==M)break;
      whole.set(block,read);read+=block.length;parts++
    }
    if(read){this.resumed+=read;progress(read)}
    // Back off only for a string of mirror failures. A single slow file
    // must not pin the rest of a seventy-megabyte download to the origin.
    let target=this.preferMirror&&performance.now()>=this.retryMirror?'mirror':'home';
    while(!signal.aborted&&attempt++<4){
      const external=!import.meta.itch&&target==='mirror'&&this.allowExternal;
      const path=external?repo+rev[dir]+'/'+dir+'/'+file.file:url;
      const ctl=new AbortController(),stop=()=>ctl.abort();
      const got=[];
      signal.addEventListener('abort',stop,{once:true});
      let deadline;
      const timeout=ms=>{clearTimeout(deadline);deadline=setTimeout(stop,ms)};
      try{
        timeout(external&&attempt===1?(dir==='first'?6000:11500):14000);
        const headers=read?{Range:'bytes='+read+'-'}:{};
        const res=await fetch(path,{signal:ctl.signal,headers,mode:external?'cors':'same-origin',
                      cache:attempt===1?'default':'no-cache',credentials:'omit',referrerPolicy:'no-referrer'});
        // Source-only checkouts have no local bundles. Use the same pinned,
        // checksum-verified mirror when the server reports one missing.
        if(!import.meta.itch&&!external&&res.status===404&&globalThis.crypto?.subtle)this.allowExternal=true;
        if(!res.ok||res.redirected)throw Error('resource request');
        if(read&&res.status!==206){read=parts=0;progress(0)}
        const receive=block=>{
            if(read+block.length>size)throw Error('bad resource size');
            whole.set(block,read);read+=block.length;progress(read);
            while((parts+1)*M<=read&&(parts+1)*M<size){
               const p=parts++;
               got.push(this.store(partial(p),whole.slice(p*M,p*M+M)))
            }
        };
        timeout(14000);
        if(res.body?.getReader){
           const reader=res.body.getReader();
           while(true){
              const {done,value}=await reader.read();if(done)break;
              receive(value);timeout(14000)
           }
        }else receive(new Uint8Array(await res.arrayBuffer()));
        clearTimeout(deadline);
        if(read<size)throw Error('interrupted');
        if(!await valid(whole,size,hash)){
           await Promise.all(got);await this.clearParts(file);
           read=parts=0;progress(0);throw Error('invalid content')
        }
        this.downloads++;
        const ok=await this.store(url,whole);
        await Promise.all(got);
        if(ok)await this.clearParts(file);
        if(external){this.mirrorMisses=0;this.retryMirror=0}
        return whole
      }catch(error){
        ctl.abort();
        if(signal.aborted)throw error;
        await Promise.all(got);
        if(!navigator.onLine)throw error;
        if(read>=size){read=parts=0;progress(0)}
        if(external&&++this.mirrorMisses>=3){
           this.retryMirror=performance.now()+18000;this.mirrorMisses=0
        }
        target=external?'home':this.allowExternal?'mirror':'home';
        if(!this.allowExternal||attempt>1)await delay(260*attempt)
      }finally{
        clearTimeout(deadline);signal.removeEventListener('abort',stop)
      }
    }
    throw Error(tr('场景资源未能加载，已下载的部分会保留。'))
 }
 async start(assets,progress){
    await this.open();
    const all=this.entries.every(e=>this.located.has(e.url));
    const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
    let test=false;
    if(local)try{test=sessionStorage.getItem('bird.progressive')==='1'}catch{}
    const first=!all&&(import.meta.itch||!local||test||location.search.includes('progressive=1'));
    let loaded=0;
    const group=async(files,apply)=>{
       loaded=0;
       const total=files.reduce((n,f)=>n+f.size,0);
       await parallel(files,3,async f=>{
          let current=0;
          const value=await this.bytes(f,n=>{
            loaded+=n-current;current=n;progress(loaded,total,first)
          });
          await apply(f,value)
       })
    };
    if(first){
      try{
        await group(this.pack,async(f,value)=>{
           const unpacked=unzlibSync(value);
           for(const [name,[offset,size,lite]] of Object.entries(f.entries)){
              assets[name]=unpacked.slice(offset,offset+size);
              if(lite)this.small.add(name);
              else{
                 const spec=this.entries.find(a=>a.k===name);
                 if(!this.located.has(spec.url))this.store(spec.url,assets[name])
              }
           }
        });
        if(Object.keys(assets).length===this.entries.length)return
      }catch(e){
        if(this.signal.aborted)throw e;
        if(!this.entries.every(e=>this.located.has(e.url))&&!navigator.onLine)throw e
      }
    }
    this.small.clear();
    await group(this.entries,async(f,a)=>assets[f.k]=a)
 }
 async promote(apply,announce){
   if(this.active)return this.active;
   const run=async()=>{
      const q=this.quality;
      const important=['bark','soil','rock','owl','normalBark','litter','granite','specimens','normalSoil','passage','moss','canopy','swan'];
      const rank=e=>{const k=important.indexOf(e.k);return k<0?30:k};
      const queue=this.entries.filter(e=>this.small.has(e.k)).sort((a,b)=>rank(a)-rank(b));
      q.done=0;q.total=queue.reduce((n,f)=>n+f.size,0);q.left=queue.length;
      q.active=!!queue.length;q.error=false;
      announce(q);
      const tasks=[];
      let gate=Promise.resolve();
      await parallel(queue,3,async f=>{
         if(this.signal.aborted)return;
         let current=0;
         try{
            const data=await this.bytes(f,n=>{q.done+=n-current;current=n;announce(q)});
            // Retire one mesh library per heartbeat. Never change mesh buffers
            // halfway through a still, a tiled export or a shadow pass.
            const next=gate.then(async()=>{
              if(this.signal.aborted)return;
              await apply(f.k,data);
              this.small.delete(f.k);q.left=this.small.size;announce(q);
              await delay(25)
            });
            gate=next.catch(()=>{});
            await next;
         }catch(e){if(!this.signal.aborted)tasks.push(e)}
      });
      await Promise.all(this.writes);
      q.active=false;q.error=!!tasks.length;q.complete=!q.error&&!this.small.size;
      q.saved=this.entries.every(e=>this.located.has(e.url));announce(q);
      return q.complete
   };
   this.active=run().finally(()=>{this.active=null});
   return this.active
 }
}
export function depot(parts,signal){return new Depot(parts,signal)}
