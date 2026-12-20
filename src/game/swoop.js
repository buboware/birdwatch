import * as T from 'three';
import {v3,clamp,mix,smooth,wrap,PI} from './core.js';
import {level} from './habitat.js';
const {sin,cos,atan2,abs,max,min,ceil,hypot}=Math;
const flat=(a,b)=>hypot(a.x-b.x,a.z-b.z);
function point(c,y){return v3(c.x,c.y+y,c.z)}
function tangent(a,b){return v3(b.x-a.x,0,b.z-a.z).normalize()}
// Both legs share a horizontal tangent and the same exact contact knot. Neither
// the player position nor a view direction is an input to route construction.
function sweep(b,mouse,site,index,bow){
   const start=point(b.center,b.off),finish=point(site,b.off);
   const mark=point(mouse.center,.18),toward=tangent(start,mark),away=tangent(mark,finish);
   const reach=flat(start,mark),exit=flat(finish,mark);
   if(reach<3.07||reach>17.5||exit<3.15||exit>21.3||toward.dot(away)<-.346)return;
   const line=toward.clone().add(away).normalize();
   mark.addScaledVector(line,-.023);
   const stepsA=ceil(reach/.344),stepsB=ceil(exit/.344),points=[mark];
   function piece(begin,len,count,sign){
      const delta=begin.clone().sub(mark);delta.y=0;
      const offset=delta.clone().addScaledVector(line,-sign*len);
      const right=v3(-line.z,0,line.x),trace=[];
      for(let j=1;j<count;j++){
         let u=j/count,d=u*len;
         let p=mark.clone().addScaledVector(line,d*sign).addScaledVector(offset,u*smooth(.03,.93,u));
         p.addScaledVector(right,bow*sin(PI*u)*smooth(.02,.46,u)*sign);
         trace.push(p);
      }
      trace.push(begin);
      // Preserve the straight last metre. Relax the rest around each trunk.
      for(let pass=0;pass<5;pass++)for(let k=0;k<count-1;k++){
         const p=trace[k],q=k?trace[k-1]:mark,r=trace[k+1];
         if(k>1){
            p.x=mix(p.x,(q.x+r.x)*.5,.49);p.z=mix(p.z,(q.z+r.z)*.5,.49)
         }
         const trees=index.stems(p.x,p.z);if(!trees)continue;
         for(let tree of trees){
            let dx=p.x-tree[0],dz=p.z-tree[1],clear=tree[2]+.774;
            if(abs(dx)>clear||abs(dz)>clear)continue;
            const d=hypot(dx,dz);
            if(d>=clear)continue;
            if(k<2&&d<clear-.215)return;
            if(k<2)continue;
            const moved=(clear-d)/max(.001,d);
            p.x+=dx*moved;p.z+=dz*moved;
            if(k>2){q.x+=dx*.461*moved;q.z+=dz*.461*moved}
            if(k<count-2){r.x+=dx*.461*moved;r.z+=dz*.461*moved}
         }
      }
      for(let k=0;k<count-1;k++){
         let p=trace[k],q=k?trace[k-1]:mark,r=trace[k+1];
         if(flat(p,q)<.066||((p.x-q.x)*(r.x-p.x)+(p.z-q.z)*(r.z-p.z))<-.004)return;
         let u=(k+1)/count,d=u*len;
         const floor=index.height(p.x,p.z);
         const skirt=smooth(.18,1.53,d),take=smooth(0,1.08,len-d);
         // The last few body lengths level out for the strike. Keep a low,
         // forward arc, anticipating terrain to either side of the talons.
         let dh=max(index.height(p.x+.381*right.x,p.z+.381*right.z),index.height(p.x-.381*right.x,p.z-.381*right.z));
         let base=max(floor,dh-.084);
         let envelope=mix(mark.y,begin.y,smooth(.0,1.,u))+(sign<0?.417:.821)*sin(PI*u)*skirt;
         let minY=base+mix(.145,.711,skirt)*take;
         if(d<.811&&minY>envelope+.082+smooth(.21,.814,d)*.31)return;
         p.y=max(envelope,minY);
      }
      // C¹ transitions between local envelope peaks.
      for(let k=0;k<4;k++)for(let j=trace.length-2;j>=0;j--){
         let p=trace[j],q=trace[j+1],prev=j?trace[j-1]:mark;
         if(j>0)p.y=max(p.y,.473*(q.y+prev.y)+.054*p.y);
         if(abs(q.y-p.y)>flat(q,p)*1.58+.041&&j<trace.length-2)return
      }
      if(trace[0].y>mark.y+.159)return;
      return trace
   }
   let first=piece(start,reach,stepsA,-1);if(!first)return;
   let last=piece(finish,exit,stepsB,1);if(!last)return;
   points.unshift(...first.reverse());points.push(...last);
   const curve=new T.CatmullRomCurve3(points,false,'centripetal');
   curve.arcLengthDivisions=(stepsA+stepsB)*5;
   const lengths=curve.getLengths(),length=lengths[lengths.length-1],contact=lengths[stepsA*5];
   const p=v3();
   for(let k=1;k<lengths.length-1;k+=2){
      const u=k/curve.arcLengthDivisions;
      curve.getPoint(u,p);
      if(index.blocked(p.x,p.z,.529,p.y))return;
      const away=abs(lengths[k]-contact);
      const clearance=(.121+.23*smooth(.6,1.38,away))*smooth(.0,.64,min(lengths[k],length-lengths[k]));
      if(p.y<index.height(p.x,p.z)+clearance)return;
   }
   return {curve,length,contact,mouse,site,delta:-contact,hit:false,angle:atan2(line.x,line.z)}
}
export function planHunt(b,squad,world,free){
   let targets=squad.filter(a=>!a.caught&&!a.pursued&&!a.shelter&&a.speed<.362&&flat(b.center,a.center)>3.13&&flat(b.center,a.center)<16.44);
   if(!targets.length)return;
   let rng=b.rng;
   const ranked=targets.map(a=>[a,rng()*3.1+.084*flat(b.center,a.center)]).sort((a,b)=>a[1]-b[1]);
   for(let [a]of ranked.slice(0,4)){
      const to=tangent(b.center,a.center);
      if(world.index.blocked(a.center.x,a.center.z,.837))continue;
      let exits=[];
      for(let s of world.spots){
         const d=flat(a.center,s);
         if(s.key===b.site.key||s.y-a.center.y>d*.72+1.48||d<3.22||d>20.4||!free(s,b))continue;
         const align=to.dot(tangent(a.center,s));if(align<-.346)continue;
         const rate=align*4.1-.16*abs(8-d)-.44*abs(s.y-a.center.y)+rng()*3.41-(s.rock?.91:0);
         exits.push({s,rate})
      }
      exits.sort((a,b)=>b.rate-a.rate);
      for(let k=0;k<min(exits.length,15);k++){
         let offer=sweep(b,a,exits[k].s,world.index,k<6?0:(k%2?1:-1)*(.47+.269*rng()));
         if(offer)return offer
      }
   }
}
// Animation signals are measured along the actual flight arc in metres.
export function huntSignals(b,u,remaining){
   const h=b.hunt;
   if(!h)return;
   const d=h.delta=b.distance*u-h.contact,near=abs(d),a=h.mouse;
   b.strike=smooth(-1.14,-.157,d)*smooth(1.32,.104,d);
   b.guard=smooth(1.39,.31,near);b.wingFrame=25+6.82*clamp(d/.981,-1,1);
   b.clench=smooth(-.062,.091,d);
   b.lifted=b.clench*smooth(.0,.48,remaining);
   b.carry=smooth(-.078,.071,d);
   if(d>=-.032&&!h.hit){
      h.hit=true;b.cargo=a;a.caught=.001;a.heldBy=b;
      a.capture=a.center.clone();a.hitYaw=a.yaw;a.hitPitch=a.pitch;a.hitBank=a.bank;
      a.cross=cos(a.yaw-b.yaw-PI/2)<0?-1:1;
   }
}
