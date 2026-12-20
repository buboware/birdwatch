import {Spatial} from './spatial.js';
import {DistantForest} from './distance.js';
const {floor,abs,min,max,hypot}=Math;
import {patchSeed} from './sites.js';
export {patchSeed};
export class Rainland{
 constructor(scene,w,player,water){
    this.scene=scene;this.w=w;this.player=player;this.water=water;
    this.base={trunks:w.trunks.slice(),rocks:w.rocks.slice(),spots:w.spots.slice()};
    this.index=w.index=new Spatial();this.index.build(w);
    this.chunks=new Map();this.i=9999;this.j=9999;this.queue=[];this.rev=0;this.dirty=false;
    this.far=new DistantForest(scene,w.uniforms,this.base,this.chunks);
    this.centralObjects=scene.children.filter(m=>m.name.startsWith('Selva ')||m.name.startsWith('Streamside ')||m.name==='Broadleaf canopy');
 }
 update(x,z){
    const i=floor(x/12),j=floor(z/12);
    const jump=abs(this.i-i)>1||abs(this.j-j)>1;
    if(i!==this.i||j!==this.j){
       this.i=i;this.j=j;

       const nearHome=abs(x)<55&&abs(z)<55;
       for(let m of this.centralObjects)m.visible=nearHome;
       for(const [key,ch]of this.chunks){
          if(abs(ch.i-i)<=2&&abs(ch.j-j)<=2)continue;
          for(let m of ch.meshes){this.scene.remove(m);m.geometry.dispose()}
          this.chunks.delete(key);this.dirty=true
       }
       this.queue=[];
       for(let p=i-2;p<=i+2;p++)for(let q=j-2;q<=j+2;q++){
          if(p>=-2&&p<2&&q>=-2&&q<2)continue;
          let k=p+'/'+q;
          if(!this.chunks.has(k))this.queue.push({p,q,k,d:hypot(p*12+6-x,q*12+6-z)})
       }
       this.queue.sort((a,b)=>a.d-b.d);this.far.build(i,j)
    }
    let budget=1;
    while(this.queue.length&&(budget>0||jump&&this.queue[0].d<15)){
       let {p,q,k}=this.queue.shift();
       let ch=this.w.patch(p,q,patchSeed(p,q));
       this.chunks.set(k,ch);this.far.cover(k);this.dirty=true;budget--;
    }
    if(this.dirty&&(this.queue.length%3===0||jump||budget<0)){
       for(let key of ['trunks','rocks','spots']){
         let items=this.w[key];items.length=0;
         if(abs(x)<56&&abs(z)<56)items.push(...this.base[key]);
         for(let ch of [...this.chunks.values()].sort((a,b)=>a.i-b.i||a.j-b.j))items.push(...ch[key])
       }
       this.index.build(this.w);this.player.bind(this.w);this.rev++;this.dirty=false
    }
    this.w.geology.sync(this.w.rocks,x,z,this.rev);
    let c=this.w.center;
    if(hypot(x-c.x,z-c.z)>5.51||this.rev!==this.lastShadow&&!this.queue.length){
       this.w.shadow(x,z);this.lastShadow=this.rev
    }
    this.water.local(x,z,this.w,this.rev,!this.queue.length)
 }
}
