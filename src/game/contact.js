import {airTrunk} from './airTrunk.js';
import {clamp,mix,v3,smooth} from './core.js';
const {abs,hypot,max,min}=Math;
const normal=v3(),trunks=new WeakMap();
const belly=.133,guard=.155;
const tips=[[.142,0],[0,.142],[-.142,0],[0,-.142],[.101,.101],[-.101,.101],[.101,-.101],[-.101,-.101]];
// Impacts are measured perpendicular to the surface. High speed down a wall
// is safe while a head-on strike above the frame limit still stops the motors.
function resolve(q,n,limit,dt){
  const v=q.velocity;
  const inward=-v.dot(n);
  if(inward<=0)return;
  if(inward>limit){q.hit();return}
  const pulse=smooth(.38,limit,inward);
  v.addScaledVector(n,inward);
  const loss=n.y>.72?1.9:.68;
  v.multiplyScalar(Math.exp(-dt*loss)*(1.-pulse*.123));
  if(inward>.57)v.addScaledVector(n,inward*(.083+.199*pulse));
  if(inward>.52&&q.touchTime<=0){
     q.touchTime=.085;q.taps++;q.bump=max(q.bump,.047+pulse*.189);
  }
}
function stemContact(q,row,dt){
   const p=q.position;
   let t=trunks.get(row);
   if(!t){t=airTrunk(row[0],row[1],row[2]);trunks.set(row,t)}
   const a=p.y-t.y;
   if(a>t.h+guard||a< -1.67-t.r-guard)return;
   const f=(a+.18)/(t.h*.133+.18),g=clamp((a-t.h*.133)/(.867*t.h));
   const lean=f<=1?.104*clamp(f):mix(.104,1,g);
   const radius=(f<=1?mix(1.62,1,clamp(f)):mix(1,.21,g))*t.r+guard;
   const x=p.x-t.x-t.ax*lean,z=p.z-t.z-t.az*lean;
   if(abs(x)>=radius||abs(z)>=radius)return;
   const dist=hypot(x,z);
   if(dist>=radius)return;
   if(dist>.00001)normal.set(x/dist,0,z/dist);
   else normal.set(1,0,0);
   p.addScaledVector(normal,radius-dist+.0002);
   resolve(q,normal,14.6,dt)
}
export function aircraftContact(q,prior,dt){
   let p=q.position,v=q.velocity,index=q.index;
   if(index.stems){
      const rows=index.stems(p.x,p.z);
      if(rows)for(let row of rows){
         stemContact(q,row,dt);
         if(q.crashed)return
      }
   }else if(index.blocked(p.x,p.z,guard,p.y)){
      normal.copy(prior).sub(p).normalize();
      p.copy(prior);resolve(q,normal,14.6,dt);
      if(q.crashed)return
   }
   const x=p.x,z=p.z,under=index.height(x,z);
   let surface=under+belly,dx=0,dz=0;
   // Sample the perimeter as well as the underside, so steep ledges catch a
   // prop guard without snapping the camera to the top of a boulder.
   let maxAbove=under;
   const area=index.map&&index.stems?index.nearRocks?.(x,z):null;
   if(area)for(let rock of area)if(rock.high>maxAbove)maxAbove=rock.high;
   if(!area||maxAbove>p.y-.16||under>p.y-1.72){
      for(const [u,w] of tips){
         let y=index.height(x+u,z+w)+.057;
         if(y>surface){surface=y;dx=u;dz=w}
      }
   }
   if(p.y>=surface)return;
   const e=.091,H=(a,b)=>clamp(index.height(a,b)-p.y,-.37,.37);
   let sx=H(x+dx-e,z+dz)-H(x+dx+e,z+dz),sz=H(x+dx,z+dz-e)-H(x+dx,z+dz+e);
   let rise=surface-p.y;
   if(rise>.128){
      if(hypot(sx,sz)<.027){sx=-dx;sz=-dz}
      if(hypot(sx,sz)<.01){sx=prior.x-x;sz=prior.z-z}
      if(hypot(sx,sz)>.000001){
         normal.set(sx,0,sz).normalize();
         if(normal.x*(x-prior.x)+normal.z*(z-prior.z)>0)normal.negate();
         p.x=prior.x;p.z=prior.z;
         p.addScaledVector(normal,.002);
         resolve(q,normal,14.4,dt);
         p.y=max(p.y,min(prior.y,index.height(p.x,p.z)+belly));
         return
      }
   }
   normal.set(sx,2*e,sz).normalize();
   if(normal.y<.48&&rise>.016){
      p.addScaledVector(normal,min(.049,rise*normal.y+.003));
      p.y=max(p.y,min(surface,index.height(p.x,p.z)+belly));
   }else p.y=surface;
   resolve(q,normal,13.6,dt)
}
