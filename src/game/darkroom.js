import * as T from 'three';
import {Wildlife} from './wildlife.js';
import {readExposure} from './exposure.js';
import {pastDepth} from './legacyMeter.js';
import {Stream} from './stream.js';
import {Grass} from './grass.js';
import {patchSeed} from './sites.js';
import {tile} from './airMesh.js';
import {TileBatch} from './tileBatch.js';
import {FeatherLight} from './localShade.js';
const {abs,floor}=Math;
const pause=()=>new Promise(done=>requestAnimationFrame(done));
function copyVectors(target,source){for(let i=0;i<target.length;i++)target[i].copy(source[i])}
function removeObject(node){
 node.traverse(a=>{a.geometry?.dispose();a.material?.dispose()});node.removeFromParent()
}
function restoreAfter(l){
 const {world:w,scene,owl,post,wild,renderer:r}=l;
 const original=scene.children.slice(),visible=l.land.centralObjects.map(o=>o.visible);
 const center=w.center.clone(),rock=w.geology,{x,z,rev,hq}=rock;
 const saved=[],u=post.u;
 for(const k of ['tTime','infrared','optic','printQuality','density','focus','archivePlane','aimPoint','eye','viewProj','factor','crop','draft','rasterHeight',
    'mirrorCut','occupants','trails','trailCount','waders']){
    const ref=u[k],v=ref.value;
    if(Array.isArray(v)){
       const a=v.map(x=>x.clone());saved.push(()=>copyVectors(v,a))
    }else if(typeof v==='number')saved.push(()=>{ref.value=v});
    else{const a=v.clone();saved.push(()=>v.copy(a))}
 }
 const mo=owl.plumes,loft=mo.u.loft.value.clone(),slip=mo.u.slip.value.clone(),clock=mo.t;
 const root=owl.root,p=root.position.clone(),q=root.quaternion.clone(),show=root.visible,lod=owl.lod;
 const shade=owl.shadow.width;
 return ()=>{
    r.setRenderTarget(null);post.scene=scene;l.setSun();
    for(let set of saved)set();
    for(const m of l.fixed)if(m.parent!==scene)scene.add(m);
    // Terrain workers are held throughout exposure. Preserve the live order
    // for alpha-tested and equal-depth surfaces once the camera returns.
    scene.children.splice(0,scene.children.length,...original);
    l.land.centralObjects.forEach((o,i)=>o.visible=visible[i]);
    rock.rev=null;rock.sync(w.rocks,x,z,rev,hq,!!w.aerial);
    mo.u.loft.value.copy(loft);mo.u.slip.value.copy(slip);mo.t=clock;
    root.visible=show;root.position.copy(p);root.quaternion.copy(q);
    owl.shadow.setSize(shade,shade);owl.u.texel.value=1/shade;owl.lod=lod;
    if(wild.main)owl.pose(clock,wild.main.aim,wild.main);
    owl.exact=false;w.shadow(center.x,center.z);
    if(wild.main)owl.shadowPass(r,scene)
 }
}
// Temporary cache belongs only to an open album. Never own a live mesh's
// geometry. Regenerate a missing tile from its seed, not from the live map.
import {printVisitors} from './observer.js';
export class Darkroom{
 constructor(l){this.l=l;this.stock=new Map()}
 clear(keep){
   for(let [key,item] of this.stock)if(!keep?.has(key)){
      for(const mesh of item.meshes){mesh.removeFromParent();mesh.geometry.dispose()}
      this.stock.delete(key)
   }
 }
 async build(stage,w,state,flight,stop){
    const {land,air,grass}=this.l,src=flight?air:land.far;
    const {x,z}=state.frame.position;
    let since=performance.now();
    const yieldIfNeeded=async()=>{
       if(performance.now()-since>18){await pause();since=performance.now()}
       if(stop())throw Error('cancel')
    };
    const retain=new Set();
    for(const [i,j] of state.chunks)retain.add('C'+i+'/'+j);
    for(const [i,j,lod] of state.tiles)retain.add((flight?'A':'F')+i+'/'+j+'/'+lod);
    for(const [i,j,k] of state.grass)retain.add('G'+(flight?'A':'F')+i+','+j+','+k);
    this.clear(retain);
    for(let o of land.centralObjects)o.visible=flight?(o===w.fork||o.name.startsWith('Streamside ')):!!state.home;
    const radius=flight?83:56;
    if(abs(x)<radius&&abs(z)<radius)w.rocks.push(...land.base.rocks);
    if(flight){
       const ci=floor(x/12),cj=floor(z/12);
       for(let i=ci-4;i<=ci+4;i++)for(let j=cj-4;j<=cj+4;j++){
          if(i>=-2&&i<2&&j>=-2&&j<2)continue;
          w.geology.region(w.rocks,i,j)
       }
    }
    for(const [i,j] of state.chunks.sort((a,b)=>a[0]-b[0]||a[1]-b[1])){
       const key=i+'/'+j,tag='C'+key,here=land.chunks.get(key);
       let ch=here||this.stock.get(tag);
       if(!ch){ch=w.patch(i,j,patchSeed(i,j));this.stock.set(tag,ch)}
       for(let m of ch.meshes){
          const o=here?m.clone(false):m;o.visible=true;stage.add(o)
       }
       w.rocks.push(...ch.rocks);
       await yieldIfNeeded()
    }
    // Do not start a worker for a photograph. Its cell mask is final.
    const tb=this.tb=new TileBatch(stage,w.uniforms,land.base,!flight);
    tb.trees.visible=true;tb.active=true;tb.covered=()=>false;
    for(const [i,j,lod] of state.tiles){
       const key=i+'/'+j,tag=(flight?'A':'F')+key+'/'+lod;
       const live=src.blocks.get(key);
       let m=live?.lod===lod?live.object.clone(false):this.stock.get(tag)?.meshes[0];
       if(!m){
          tb.wanted.set(key,lod);
          tb.accept(tile(i,j,lod,tb.base,!flight));
          m=tb.blocks.get(key).object;tb.blocks.delete(key);this.stock.set(tag,{meshes:[m]})
       }
       m.material=tb.mat;m.visible=true;tb.trees.add(m);
       await yieldIfNeeded()
    }
    const field=this.field=new Grass(stage,w);field.air=flight;
    field.mats.forEach((m,i)=>m.uniforms.fieldRange.value=state.ranges[i]);
    for(const [i,j,k] of state.grass){
       const key=(flight?'A':'F')+i+','+j+','+k,tag='G'+key;
       let m=grass.cells.get(key)?.clone(false)||this.stock.get(tag)?.meshes[0];
       if(!m){
          m=field.build(i,j,k);
          if(m)this.stock.set(tag,{meshes:[m]})
       }
       if(m){m.material=field.mats[k];stage.add(m)}
       await yieldIfNeeded()
    }
 }
 release(stage){
    const {fauna,river,tb,field}=this;
    if(fauna){
       for(const b of [...fauna.birds,...fauna.wet.list]){
          if(!b.isOwl)b.mesh.dispose(stage);
          if(b.fish)removeObject(b.fish)
       }
       fauna.wet.beads?.dispose();
       while(fauna.mice.animals.length)fauna.mice.discard(fauna.mice.animals.at(-1))
    }
    if(river){
       river.target.dispose();
       for(const m of [river.water,river.spray,river.falls.drops,river.falls.ribbons])removeObject(m)
    }
    for(const item of this.stock.values())for(const m of item.meshes)m.removeFromParent();
    for(const m of field?.mats||[])m.dispose();
    tb?.dispose();tb?.mat.dispose();
    this.fauna=this.river=this.tb=this.field=null;
    stage.clear()
 }
 async render(shot,quality='cover',stop=()=>false,finish=null){
    const l=this.l,{renderer:r,world,post,owl}=l,full=quality==='sensor',tiny=quality==='thumb';
    const state=readExposure(l,shot),{frame,focus,t}=state;
    const w={...world,rocks:[],aerial:!!shot.flight};
    const stage=new T.Scene(),u=post.u,portrait=shot.width<shot.height;
    const side=tiny?320:1440,W=portrait?side*9/16:side,H=portrait?side:side*9/16;
    const plumage=new FeatherLight(),restore=restoreAfter(l);
    let removeVisitors;
    l.rendering=true;
    try{
       for(const m of l.fixed)stage.add(m);
       post.scene=stage;l.setSun(shot.sun);u.infrared.value=shot.thermal?1:0;
       u.tTime.value=t;u.aimPoint.value.copy(state.aim);u.optic.value=state.optic;u.density.value=state.density;
       u.factor.value=1;u.printQuality.value=tiny?0:1;u.crop.value.set(0,0,1,1);
       u.draft.value.copy(state.draft);u.trailCount.value=state.trailCount;
       for(const k in state.env)copyVectors(u[k].value,state.env[k]);
       await this.build(stage,w,state,shot.flight,stop);
       if(stop())throw Error('cancel');
       const river=this.river=new Stream(stage,w,state.river,shot.riverX??Math.round(frame.position.x/18)*18);
       river.active=river.water.visible=!!state.water;river.spray.visible=!!state.spray;
       river.air=shot.flight;river.falls.visible(!!state.water);
       copyVectors(river.rings,state.rings);copyVectors(river.u.swimmers.value,state.swimmers);
       const wild=this.fauna=new Wildlife(stage,w,owl,shot.seed);
       owl.exact=true;state.populate(wild);
       u.archivePlane.value=pastDepth(shot,state,wild.wet.list);
       const height=full?shot.height*2:H;
       const x=frame.position.x,z=frame.position.z;
       w.geology.sync(w.rocks,x,z,Symbol(),!tiny);
       wild.prepare(frame,height,t,!tiny);
       if(shot.people?.length)removeVisitors=printVisitors(stage,w,shot,frame,height,t);
       w.shadow(x,z,stage);
       const shade=full?3072:owl.shadow.width;
       owl.shadow.setSize(shade,shade);owl.u.texel.value=1/shade;
       if(wild.main)owl.shadowPass(r,stage);
       wild.shadeEagle(r,quality);
       if(!tiny&&!shot.thermal)plumage.expose(r,wild,height,full);
       if(stop())throw Error('cancel');
       const v=full?(portrait?2560:1692):Math.min(H,720);
       river.target.setSize(Math.round(v*frame.aspect),v);river.prev.y=1e4;
       u.rasterHeight.value=v;
       river.reflect(r,stage,frame,wild.main?.center||owl.root.position,!!wild.main?.open,false);
       // Full-frame focus and depth are resolved here, never in the input handler.
       r.setSize(W,H,false);post.size(W,H,1);post.draw(frame,focus);
       const names=wild.visible(frame,post).filter(b=>b.pixels>=.017*H).map(b=>b.name);
       const title=[...new Set(names)].join('与')||'雨林';
       if(!shot.featured)shot.title=title;
       shot.file=shot.file.replace(/^观鸟模拟器_.*?_(?=\d{8}_)/,'观鸟模拟器_'+title+'_');
       if(full){
          const distance=focus>0?focus:Math.min(72,Math.max(.09,post.readDepth(state.aim.x,state.aim.y,true)));
          return await finish(frame,distance)
       }
       return r.domElement.toDataURL('image/jpeg',tiny?.8:.938)
    }finally{
       try{removeVisitors?.();plumage.dispose();restore()}finally{this.release(stage);l.rendering=false}
    }
 }
}
