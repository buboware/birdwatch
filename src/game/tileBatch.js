import * as T from 'three';
import {tile} from './airMesh.js';
import {vertex,fragment} from './airLight.js';
const {floor,hypot}=Math;
const id=(i,j)=>i+'/'+j;
export class TileBatch{
 constructor(scene,uniforms,base,backdrop=false){
   this.backdrop=backdrop;
   this.mat=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide});
   this.base={trunks:base.trunks,spots:base.spots};
   this.blocks=new Map();this.jobs=[];this.pending=new Set();this.wanted=new Map();
   this.ready=false;this.open=false;this.rev=0;this.busy=false;
   this.trees=new T.Group();this.trees.visible=backdrop;scene.add(this.trees)
 }
 start(x,z){
    if(!this.active){
      this.active=true;
      try{
         this.url='/static/air.js';
         let worker=this.worker=new Worker(this.url);
         worker.onmessage=e=>this.accept(e.data);
         worker.onerror=e=>{e.preventDefault();this.closeWorker();this.pending.clear();this.plan(this.x,this.z,true)};
         worker.postMessage({init:this.base})
      }catch(e){this.closeWorker()}
    }
    this.plan(x,z)
 }
 closeWorker(){
    this.worker?.terminate();this.worker=null;
    if(this.url){this.url=null}
 }
 plan(x,z,force=false){
    const step=this.backdrop?12:9,a=floor(x/step),b=floor(z/step);
    if(!force&&a===this.a&&b===this.b)return;
    this.x=x;this.z=z;this.a=a;this.b=b;
    let size=this.backdrop?12:24,ci=floor(x/size),cj=floor(z/size);
    let jobs=[];this.wanted.clear();
    for(let i=ci-10;i<=ci+10;i++)for(let j=cj-10;j<=cj+10;j++){
       let d=hypot((i+.5)*size-x,(j+.5)*size-z);
       if(d>(this.backdrop?124:230))continue;
       let key=id(i,j),old=this.blocks.get(key)?.lod;
       if(this.backdrop&&d<21.)continue;
       let level=this.backdrop?(d<59?1:2):d<(old===0?45:36)?0:d<(old===1?86:73)?1:2;
       this.wanted.set(key,level);
       if(level!==old&&!this.pending.has(key))jobs.push([i,j,level,d])
    }
    this.jobs=jobs.sort((a,b)=>a[3]-b[3]);
    for(let [key,b]of this.blocks)if(!this.wanted.has(key)){this.trees.remove(b.object);b.object.geometry.dispose();this.blocks.delete(key)}
    this.pump()
 }
 pump(){
    if(!this.active||this.hold)return;
    while(this.jobs.length&&this.pending.size<(this.worker?6:1)){
      const [i,j,l]=this.jobs.shift();
      this.pending.add(id(i,j));
      if(this.worker)this.worker.postMessage({jobs:[[i,j,l]],walk:this.backdrop});
      else{
        let marker=this.run;
        setTimeout(()=>{if(this.active&&marker===this.run)this.accept(tile(i,j,l,this.base,this.backdrop))},1)
      }
    }
 }
 // A shutter can span many animation frames. Terrain arriving from a
 // worker may only replace geometry between exposures.
 freeze(value){
    this.hold=value;
    if(!value){
       const saved=this.deferred||[];this.deferred=null;
       if(this.active){for(const data of saved)this.accept(data);this.pump()}
    }
 }
 accept({i,j,lod,verts,indices}){
    if(!this.active)return;
    if(this.hold){(this.deferred||=[]).push({i,j,lod,verts,indices});return}
    let key=id(i,j);
    this.pending.delete(key);
    if(this.wanted.get(key)===lod){
       let old=this.blocks.get(key);
       if(old){this.trees.remove(old.object);old.object.geometry.dispose()}
       const g=new T.BufferGeometry(),data=new T.InterleavedBuffer(verts,10);
       for(let [name,n,k]of [['position',3,0],['normal',3,3],['bio',4,6]])g.setAttribute(name,new T.InterleavedBufferAttribute(data,n,k));
       g.setIndex(new T.BufferAttribute(indices,1));g.computeBoundingSphere();
       let object=new T.Mesh(g,this.mat);
       if(lod===0){object.layers.enable(3);this.shadowDirty=true}
       object.name=(this.backdrop?'Ridge ':'Air ')+key;if(this.backdrop)object.visible=!this.covered(i,j);object.renderOrder=lod;this.trees.add(object);this.blocks.set(key,{object,lod,i,j});
    }else if(this.wanted.has(key))this.jobs.unshift([i,j,this.wanted.get(key),0]);
    this.pump();
    if(!this.ready)this.ready=this.blocks.size>=24&&!this.jobs.some(a=>a[2]===0)
 }
 dispose(){
   this.deferred=null;this.hold=false;
   this.active=false;this.ready=false;this.run=(this.run||0)+1;
   this.closeWorker();
   for(let b of this.blocks.values())b.object.geometry.dispose();
   this.trees.clear();this.blocks.clear();this.pending.clear();this.wanted.clear();this.jobs.length=0;
   this.a=this.b=this.ci=this.cj=null;this.colliders?.clear()
 }
}
