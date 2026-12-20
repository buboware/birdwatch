import {TileBatch} from './tileBatch.js';
import {forestSites} from './sites.js';
import {patchSeed} from './sites.js';
import {limbs} from './limbs.js';
const {abs,floor,hypot,max,min}=Math;
const id=(i,j)=>i+'/'+j;
export class Airspace extends TileBatch{
 constructor(scene,w,land,stream){
   super(scene,w.uniforms,land.base);this.colliders=new Map();
   Object.assign(this,{w,scene,land,stream});
 }
 enter(x,z){
    this.open=true;this.w.aerial=true;
    const land=this.land;
    this.saved=new Map();
    for(let m of [...land.centralObjects,land.far.mesh,...[...land.chunks.values()].flatMap(ch=>ch.meshes)]){
       this.saved.set(m,m.visible);m.visible=m===this.w.fork||m.name.startsWith('Streamside ')
    }
    this.restore={};
    for(let k of ['trunks','rocks','spots'])this.restore[k]=this.w[k].slice();
    this.trees.visible=true;this.shadowDirty=true;this.update(x,z)
 }
 exit(){
   if(this.open){
      this.open=false;this.w.aerial=false;
      for(let [m,v]of this.saved)m.visible=v;
      this.saved.clear();this.trees.visible=false;
      let w=this.w;
      for(let k of ['trunks','rocks','spots']){
          w[k].length=0;w[k].push(...this.restore[k])
      }
      w.index.build(w);this.restore=null;
      let {x,z}=this.land.player;
      this.land.update(x,z);w.shadow(x,z);
   }
   this.dispose()
 }
 refresh(x,z){
    let i=floor(x/12),j=floor(z/12),w=this.w;
    if(i===this.ci&&j===this.cj)return;
    this.ci=i;this.cj=j;
    let base=this.land.base,home=abs(x)<83&&abs(z)<83;
    for(let k of ['trunks','rocks','spots']){
       w[k].length=0;
       if(home)w[k].push(...base[k])
    }
    const next=new Map();
    for(let a=i-4;a<=i+4;a++)for(let b=j-4;b<=j+4;b++){
       if(a>=-2&&a<2&&b>=-2&&b<2)continue;
       let key=id(a,b),ch=this.colliders.get(key);
       if(!ch){
          let trunks=forestSites(a*12,b*12,patchSeed(a,b)).map(([x,z,r])=>[x,z,r*1.23]);
          ch={trunks,spots:limbs(trunks),rocks:[]};
          w.geology.region(ch.rocks,a,b)
       }
       next.set(key,ch);
       for(let k of ['trunks','rocks','spots'])w[k].push(...ch[k])
    }
    this.colliders=next;w.index.build(w);this.rev++
 }
 update(x,z){
    this.plan(x,z);this.refresh(x,z);
    const w=this.w;
    w.geology.sync(w.rocks,x,z,-this.rev,false,true);
    if(this.shadowDirty||hypot(x-w.center.x,z-w.center.z)>7.27){
       w.shadow(x,z);this.shadowDirty=false
    }
    this.stream.local(x,z,w,-this.rev,true)
 }
}
