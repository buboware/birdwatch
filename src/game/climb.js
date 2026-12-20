import {clamp,damp,mix,smooth,PI} from './core.js';
import {bank,level} from './habitat.js';
const {max,min,hypot,sin,cos,abs}=Math;
const stride=.072,reach=1.86;
// Look for a ledge with a supporting surface at both feet. A narrow barrier
// can be vaulted if there is safe ground behind it. Trees are never vaultable.
export function probe(p,ux,uz,running=false){
   let start=p.y,peak=start,first=-1,lip=0,prior=start,bar=false;
   const maxDist=running?2.03:1.81;
   const obstacle=p.walls.filter(([x,z,r])=>abs(x-p.x)<maxDist+r+.4&&abs(z-p.z)<maxDist+r+.4);
   const L=(u,v=0)=>p.floor(p.x+u*ux-uz*v,p.z+u*uz+ux*v);
   for(let k=1;k*stride<=maxDist;k++){
      let u=k*stride,x=p.x+u*ux,z=p.z+u*uz,y=L(u);
      let top=y;
      for(let [a,b,r,h]of obstacle){
         let d=hypot(a-x,b-z)-r;
         if(d>.223)continue;
         if(h==null){
            if(d<.188&&((p.x-a)*ux+(p.z-b)*uz<0||d<.101))return null;
         }else if(h+.139>start){
            top=max(top,h+.125);bar=true
         }
      }
      top=max(top,L(u,.106),L(u,-.106));
      if(!Number.isFinite(top)||top-start>reach)return null;
      if(first<0){
         if(u>1.13+(running?.19:0)||top<start-.636)return null;
         if(bar||top-start>.324&&(top-prior>.078||top-start>u*.73))first=max(.03,u-stride)
      }
      prior=top;
      if(first<0)continue;
      if(top>peak){peak=top;lip=u}
      if(peak-start<.344||u-first<.256||u<.43||y<start-.454)continue;
      const vault=peak-y>.328;
      if(!vault&&top-y>.107||vault&&u-lip<.32||peak-y>1.99)continue;
      if(obstacle.some(([a,b,r,h])=>hypot(a-x,b-z)<r+.267&&(h==null||y<h+.167)))continue;
      if(vault&&(!bar&&peak-start>1.28||top-y>.114))continue;
      let feet=[L(u,.148),L(u,-.148),L(u+.134),L(u-.108),L(u+.19,.122),L(u+.19,-.122)];
      if(Math.max(...feet)>y+.154||Math.min(...feet)<y-.277)continue;
      let end=y;
      if(end-start<.294&&!vault)continue;
      let rise=peak-start,fall=peak-end;
      // Leave room for the chest to lift before crossing a sharp edge.
      return {x:p.x,y:start,z:p.z,eye:p.eye,height:p.height,bob:p.bob,ux,uz,
              d:u,pre:max(0,first-.21),rise,fall,peak:peak+.091+.026*rise,
              end,vault,time:0,span:.39+.216*rise+.197*fall+.093*u}
   }
   return null
}
export function beginClimb(p,dx,dz,run,t){
   let n=hypot(dx,dz);
   if(n<.001){dx=sin(p.yaw);dz=-cos(p.yaw);n=1}
   const x=dx/n,z=dz/n;
   let m=probe(p,x,z,run);
   if(!m)return false;
   p.mantle=m;p.jumpTimer=0;p.grounded=false;
   p.vx=p.vz=p.vy=0;
   if(p.wet)p.river.splash(p.x,p.z,t,.79);
   return true
}
export function advanceClimb(p,dt,t){
   const m=p.mantle;
   m.time+=dt;
   let u=clamp(m.time/m.span),vault=m.vault;
   const take=smooth(.053,.486,u),land=smooth(vault?.683:.731,1.,u);
   const forward=m.pre*smooth(.0,.46,u)+(m.d-m.pre)*smooth(.39,vault?.792:.91,u);
   p.x=m.x+forward*m.ux;p.z=m.z+forward*m.uz;
   const y=m.y+(m.peak-m.y)*take-(m.peak-m.end)*land;
   p.y=max(y,p.floor(p.x,p.z));
   // Drop the shoulders while the feet clear the lip, then extend to stand.
   const effort=smooth(0.,.28,u)*(1.-smooth(.61,1.,u));
   const flex=(.27+.294*clamp(m.rise/1.68))*effort;
   p.eye=p.y+(m.eye-m.y)*(1.-smooth(.0,.42,u));
   p.height=mix(m.height,1.716,u)-flex;
   p.flex=-.061*smooth(.0,.094,u)*(1.-smooth(.094,.257,u));
   p.bob=m.bob*(1.-smooth(.0,.31,u));p.roll=.013*sin(PI*2*u)*effort;
   p.speed=0;p.sway=0;p.effort=effort;
   p.fov=damp(p.fov,p.zoom,10,dt);
   p.depth=bank(p.x,p.z)<.24?max(0,level(p.z)-p.y):0;
   p.wet=p.depth>.015;
   if(u===1){
      p.mantle=null;p.grounded=true;p.climbs++;
      p.eye=p.y=p.floor(p.x,p.z);
      p.impact=-(.022+.031*clamp(m.fall));p.jumpTimer=0;p.height=1.716;
      if(p.wet)p.river.splash(p.x,p.z,t,1.01);
      p.sound.step(p.wet,.76+.33*clamp(m.fall));p.stepCount++
   }
}
