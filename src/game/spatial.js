import {ground,level,bank} from './habitat.js';
import {clamp,PI,random} from './core.js';
const {floor,hypot,abs,min,max}=Math;
const none=[];
const cell=(x,z)=>floor(x/4)*1048576+floor(z/4);
export class Spatial {
 constructor(){this.map=new Map()}
 build(w){
    this.map.clear();
    const put=(x,z,r,b)=>{
       for(let i=floor((x-r)/4);i<=floor((x+r)/4);i++)for(let j=floor((z-r)/4);j<=floor((z+r)/4);j++){
          const key=1048576*i+j;
          if(!this.map.has(key))this.map.set(key,{stems:[],rocks:[]});
          const obj=this.map.get(key);
          if(Array.isArray(b))obj.stems.push(b);else obj.rocks.push(b)
       }
    };
    for(const a of w.trunks)put(a[0],a[1],a[2]+2.17,a);
    for(const b of w.rocks)if(b.r>.118)put(b.x,b.z,b.r+.53,b);
    const keep=w.spots.filter(s=>!s.rock&&(s.key==='cedar'||(this.height(s.x,s.z)<s.y-.135&&!this.blocked(s.x,s.z,.68))));
    const rng=random(31784);
    // Exposed stone crests supplement limb tips. Avoid placing the feet on a sloping edge.
    for(let b of w.rocks){
       if(!b.scan||b.h<.51||b.h>2.34||rng()<.28)continue;
       let best=null;
       for(let i=0;i<7;i++){
          let x=b.x+(rng()-.5)*b.W*.55,z=b.z+(rng()-.5)*b.D*.55,y=b.surface(x,z);
          if(!isFinite(y)||y<level(z)+.159||y<ground(x,z)+.166||this.blocked(x,z,.83)||best&&best.y>y)continue;
          if(max(abs(b.surface(x+.086,z)-y),abs(b.surface(x-.086,z)-y),abs(b.surface(x,z+.086)-y),abs(b.surface(x,z-.086)-y))>.044||this.height(x,z)>y+.036)continue;
          best={x,y:y+.006,z,yaw:rng()*PI*2,key:'rock/'+x.toFixed(3)+'/'+z.toFixed(3),rock:true}
       }
       if(best)keep.push(best);
    }
    w.spots.length=0;w.spots.push(...keep);
    this.rev=(this.rev||0)+1;
 }
 height(x,z){
    let y=max(ground(x,z),level(z)),a=this.map.get(cell(x,z));
    if(!a)return y;
    for(let b of a.rocks){
       let u=x-b.x,v=z-b.z;if(b.high<=y||abs(u)>b.r||abs(v)>b.r)continue;
       if(b.surface)y=max(y,b.surface(x,z));else{
          let t=(u*u+v*v)/(b.r*b.r);
          if(t<1)y=max(y,b.y+(b.high-b.y)*Math.sqrt(1.-t))
       }
    }
    return y
 }
 nearRocks(x,z){return this.map.get(cell(x,z))?.rocks||none}
 stems(x,z){return this.map.get(cell(x,z))?.stems}
 blocked(x,z,r,y=-999){
    const l=this.stems(x,z);if(!l)return false;
    for(let i=0;i<l.length;i++){
       let a=l[i],dx=a[0]-x,dz=a[1]-z,d=a[2]+r;
       if(dx*dx+dz*dz<d*d&&y<(a[3]??(ground(a[0],a[1])+17)))return true
    }return false
 }
}
