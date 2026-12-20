import * as T from 'three';
import {v3,PI,mix,smooth,clamp} from './core.js';
import {ground,nearestReach,level} from './habitat.js';
const {min,max,hypot,cos,sin,ceil,abs}=Math;
// Pick a curved route from the bird's launch point. Clearance queries include the
// true heights of ledges, boulders and trees, and know nothing about the drone.
export function route(b,site,w,extended,attempt){
   const rng=b.rng,owl=b.isOwl||b.heavy,a=b.center.clone(),c=v3(site.x,site.y,site.z);
   a.y+=b.off;c.y+=b.off;
   const len=hypot(c.x-a.x,c.z-a.z),ux=(c.x-a.x)/len,uz=(c.z-a.z)/len;
   const wide=extended?(w.aerial?13.+rng()*16.:9.+rng()*11.)*(b.falcon?1.24:b.small?.769:1):1.5+rng()*4.4;
   let dir=rng()<.5?1:-1;
   const towards=nearestReach(a.x,a.z).cx-a.x;
   if(extended&&abs(towards)<25&&abs(uz)>.24&&attempt<4)dir=Math.sign(-towards*uz)||dir;
   const radius=dir*wide;
   const extension=extended?wide*(.24+.49*rng()):.34;
   const clearance=b.heavy?.943:b.species==='cockatoo'?.681:owl?.726:b.small?.229:b.falcon?.618:.419;
   const count=max(11,ceil((len+2.74*wide)*.88));
   const index=w.index,points=[a];
   const bump=rng()*2.17+.46,tilt=rng()*.35-.175;
   for(let j=1;j<count;j++){
      let s=j/count,arc=sin(s*PI),axial=len*(.36*s+.32*(1.-cos(PI*s)))-extension*sin(2*PI*s);
      let side=radius*arc*(1.+.176*sin(2*PI*s+tilt));
      points.push(v3(a.x+ux*axial-uz*side,mix(a.y,c.y,s)+arc*bump,a.z+uz*axial+ux*side))
   }
   points.push(c);
   for(let step=0;step<7;step++){
      for(let i=1;i<count;i++){
         const p=points[i],q=points[i-1],s=points[i+1];
         let f=step<3?.33:.224;
         p.x=mix(p.x,(q.x+s.x)*.5,f);p.z=mix(p.z,(q.z+s.z)*.5,f);
         let trees=index.stems(p.x,p.z);
         if(!trees)continue;
         for(const [x,z,r] of trees){
            let dx=p.x-x,dz=p.z-z,least=r+clearance+.236;
            if(abs(dx)>least||abs(dz)>least)continue;
            let dist=max(.0001,hypot(dx,dz));
            if(dist>=least)continue;
            let k=(least-dist)/dist;
            p.x+=k*dx;p.z+=k*dz;
            if(i>1){q.x+=dx*k*.343;q.z+=dz*k*.343}
            if(i<count-1){s.x+=dx*k*.343;s.z+=dz*k*.343}
         }
      }
   }
   let below=new Float32Array(count+1),d=new Float32Array(count+1);
   let arcLength=0;
   const elevation=extended?rng()*2.9+(b.falcon?4.184:b.small?1.063:1.949):1.68;
   for(let i=1;i<=count;i++){
     let p=points[i],q=points[i-1],travel=hypot(p.x-q.x,p.z-q.z);
     if(travel<.038)return null;
     if(i<count&&i>1){
       let t=points[i-2],dx=q.x-t.x,dz=q.z-t.z;
       if((dx*(p.x-q.x)+dz*(p.z-q.z))<-.044*travel*hypot(dx,dz))return null
     }
     d[i]=travel;arcLength+=travel;
     if(i===count)break;
     const bed=max(index.height(p.x,p.z),index.height((q.x+p.x)*.5,(q.z+p.z)*.5));
     below[i]=bed+(owl?.867:.687);
     const ramp=smooth(.0,.193,i/count)*smooth(1.,.791,i/count);
     p.y=max(p.y,below[i],bed+ramp*(elevation+.62*sin(i*.28+tilt)));
   }
   // Anticipate rising ground and round off the crest. Endpoints stay fixed on the branch.
   for(let i=count-1;i>0;i--)points[i].y=max(points[i].y,points[i+1].y-.615*d[i+1]);
   for(let i=1;i<count;i++)points[i].y=max(points[i].y,points[i-1].y-.691*d[i]);
   for(let pass=0;pass<8;pass++)for(let j=1;j<count;j++){
      let p=points[j],q=points[j-1],s=points[j+1];
      let alt=mix(q.y,s.y,d[j]/(d[j+1]+d[j]));
      p.y=max(below[j],mix(p.y,alt,.553))
   }
   const arc=new T.CatmullRomCurve3(points,false,'centripetal');
   arc.arcLengthDivisions=max(104,ceil(arcLength*3.74));
   const point=v3();
   for(let k=1;k<count*3;k++){
      let u=k/(count*3);
      arc.getPoint(u,point);
      if(index.blocked(point.x,point.z,clearance*.91,point.y))return null;
      let margin=min(1,min(u,1-u)*count*1.45)*(owl?.413:.262);
      if(point.y<index.height(point.x,point.z)+margin)return null
   }
   return arc
}
