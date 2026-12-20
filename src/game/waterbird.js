import * as T from 'three';
import {Creature} from './creature.js';
import {side,flight,blink,pulse,eyelid} from './avian.js';
import {v3,PI,TAU,rad,mix,clamp,smooth} from './core.js';
import collars from './nycticorax.js';
import {level} from './habitat.js';
const {min,max,abs,atan2,sin,cos,hypot,asin,acos}=Math;
// Inner edge of the night heron's upper bill, in skull space. Keep the
// fishing target, contact with the lower jaw and splash on the same profile.
const heronEdge=t=>.202-.219+.109*t+.027*sin(4.827*t)-.069*smooth(.68,1,t);
const billZ=4.961,billY=heronEdge(1);
const cervicalTurn=[.143,.097,.04];
const axisX=v3(1,0,0),q=new T.Quaternion(),tilt=new T.Quaternion(),e=new T.Euler();
const shapes={
 swan:{
   calm:[56,42,20,-1,-18,-28,-26,-6,24,49,66],
   feed:[58,38,29,24,39,63,85,114,139,154,162],
   fly:[68,77,83,88,86,87,91,89,86,83,80],
   survey:[46,28,8,-9,-18,-19,-14,1,21,42,61]
 },
 goose:{
   calm:[44,23,0,-13,-14,10,41],
   feed:[51,53,74,99,116,121,128],
   fly:[73,78,83,84,86,84,83],
   survey:[32,19,-7,-11,-8,8,36]
 }
};
const nlist=Array.from({length:11},(_,i)=>'Cervical.'+String(i).padStart(2,'0'));

export class Waterbird extends Creature{
 constructor(scene,w,k,rng){
   super(scene,w,k,rng);
   const g=k!=='heron',bone=a=>this.lib.pivots[this.rig.idx[a]].p;
   this.C=bone('Girdle');this.start=bone(nlist[0]);
   this.link=bone(nlist[1]).distanceTo(this.start);
   this.tip=bone('Skull').clone().add(k==='swan'?v3(0,-.336,3.31):g?v3(0,-.312,3.169):v3(0,billY,billZ));
   this.mouth=bone('Skull').clone().add(g?v3(0,-.219,2.646):v3(0,.058,4.715));
   this.leg=[];
   this.holdQ=new T.Quaternion();this.gape=0;this.fishSize=1;this.latch=0;
   for(let s of [-1,1]){
     const k=bone('Tibia'+side(s)),h=bone('Tarsus'+side(s)),p=bone('Pad'+side(s));
     this.leg.push({s,k,h,p,a:k.distanceTo(h),b:p.distanceTo(h),phi:atan2(h.z-k.z,k.y-h.y),psi:atan2(p.z-h.z,h.y-p.y)})
   }
 }
 point(p,out){
    out.copy(p).applyMatrix4(this.rig.arm[this.rig.idx.Skull]);
    out.multiplyScalar(this.scale).applyQuaternion(this.mesh.quaternion).add(this.mesh.position);
    return out
 }
 legs(b,body,sway,air,flare,tt){
   const r=this.rig,g=this.kind!=='heron',swim=g?(1-air):0;
   const tuck=air*(1.-flare),C=this.C;
   for(let {s,k,h,p,a,b:length,phi,psi} of this.leg){
      const suf=side(s),k0=tt*4.62+s*PI*.5;
      let groundY=p.y,groundZ=p.z;
      if(g){
          groundZ+=swim*(-.727+1.078*sin(k0));
          groundY+=swim*(.152+.431*(.5+.5*cos(k0)));
      }else if(b.stride){
          // Fixed plant points during the stance portion of a step.
          const leg=b.stride[s===1?1:0];
          groundZ+=leg.z/this.scale;groundY+=leg.y/this.scale
      }
      const goalY=mix(groundY,k.y-.367,tuck)-sway;
      const goalZ=mix(groundZ,g?-2.862:-4.126,tuck);
      const y=C.y+(goalY-C.y)*cos(body)+(goalZ-C.z)*sin(body);
      const z=C.z+(goalZ-C.z)*cos(body)-(goalY-C.y)*sin(body);
      let dy=k.y-y,dz=z-k.z;
      const len=clamp(hypot(dy,dz),abs(a-length)+.0001,a+length-.0001);
      const beta=atan2(dz,dy);
      const angle=beta-acos(clamp((len*len+a*a-length*length)/(2.*len*a),-1,1));
      const hockY=k.y-a*cos(angle),hockZ=k.z+a*sin(angle);
      const upper=phi-angle;
      const lower=psi-atan2(z-hockZ,hockY-y);
      r.set('Tibia'+suf,upper);r.set('Tarsus'+suf,lower-upper);
      r.set('Pad'+suf,tuck*2.967+swim*(.451+.311*cos(k0))-body-lower);
      r.set('Toes'+suf,tuck*.15+swim*.187*sin(k0+.083))
   }
 }
 pose(b,t){
   const r=this.rig,g=this.kind!=='heron',swan=this.kind==='swan',tt=t+this.phase;
   const shape=shapes[this.kind],air=b.open,rest=1-air,flare=b.flare||0;
   const wing=smooth(.006,.927,air),dip=(b.dip||0)*rest,carry=(b.carry||0)*rest;
   const breath=sin(tt*(g?2.987:3.59)+.213*sin(tt*1.649));
   const stride=b.strideMood||0;
   const looking=(swan?tt*.691:tt)%(g?9.331:6.821);
   const look=pulse(looking,.36,.737,1.824,2.163)-.873*pulse(looking,3.512,3.857,4.467,5.069);
   const alert=smooth(-.19,.647,sin(tt*.817)+look*.841)*rest*(1-dip);
   let yaw=(.421*sin(tt*.979)+.447*look)*(rest+.106*air)*(1-dip)*(1-carry*.899)-b.bank*.17;
   const roll=rest*(.134*look+.037*cos(tt*1.776))*(1.-dip)-.518*b.bank;
   if(!g)yaw*=.644;
   r.reset();
   const stroke=flight(r,b,this.kind,tt,breath,wing);
   this.motion.step(t,yaw,stroke,b);
   const C=this.C;
   let body=(.013*breath-.057*air+.092*dip-.07*flare+.024*stroke);
   const sway=breath*.033*rest-.183*dip+stride;
   r.set('Girdle',body,0,0,0,sway,0);
   r.set('Breast',.011*breath,0,0,0,.045*breath*rest,.034*breath);
   if(swan){
      const sail=(.047+.078*alert+.034*breath)*rest;
      for(let s of [-1,1]){
         const k='Shoulder'+side(s),a=r.arm[r.idx[k]];
         // Flex the scapular mantle with each stroke of the feet.
         const p=this.lib.pivots[r.idx[k]].p;
         const rise=tilt.setFromEuler(e.set(sail*.43,0,s*sail,'YXZ'));
         const temp=this.pressure||(this.pressure=new T.Matrix4()),off=this.offset||(this.offset=v3());
         temp.makeRotationFromQuaternion(rise);
         off.copy(p).applyMatrix4(temp).sub(p).negate();
         temp.setPosition(off);a.multiply(temp)
      }
   }
   let neckPitch=0;
   if(!g){
     // The tucked vertebrae in a night heron slide through the contour
     // feathers. Placing the centres of seven transverse sections keeps
     // the crop convex instead of folding the surface back on itself.
     const by0=this.start.y,bz0=this.start.z;
     let y=by0,z=bz0,last=0;
     this.u.heronPull.value=1+dip;
     for(let j=0;j<7;j++){
       const a=collars.calm[j],s=collars.survey[j],d=collars.feed[j],f=collars.fly[j];
       const stretch=(j/6)*(j/6);
       const h=mix(mix(mix(a[0],s[0],alert),d[0],dip),f[0],air)
         +stretch*(rest*.044*breath+stroke*.052-.128*carry);
       const l=mix(mix(mix(a[1],s[1],alert),d[1],dip),f[1],air)
         +stretch*(.182*sin(PI*dip)+.076*carry+.023*breath);
       const x=rad*mix(mix(mix(a[2],s[2],alert),d[2],dip),f[2],air);
       const dy=h-y,dz=l-z;
       r.set(nlist[j],x-last,0,0,0,cos(last)*dy+sin(last)*dz,cos(last)*dz-sin(last)*dy-(j?this.link:0));
       y=h;z=l;last=x
     }
     neckPitch=(.144-.108*alert+.067*sin(tt*1.874))*rest-.274*b.pitch*air-.484*carry;
     if(dip>.001){
       const hh=C.y+sway+(y-C.y)*cos(body)-(z-C.z)*sin(body);
       const shore=(level(b.center.z)-b.center.y-.017)/this.scale;
       const target=asin(clamp((hh-shore)/hypot(billZ,billY),-.92,.996))+atan2(billY,billZ);
       neckPitch=mix(neckPitch,target,smooth(.108,.956,dip))
     }
     q.setFromAxisAngle(axisX,-body-last);
     tilt.setFromEuler(e.set(neckPitch,yaw,roll*.598,'YXZ'));
     r.apply(r.idx.Skull,q.multiply(tilt),0,0,-this.link)
   }else{
     const cervical=this.cervical||(this.cervical=new T.Quaternion());
     cervical.setFromAxisAngle(axisX,body);
     let last=0,eyeHeight=C.y+sway+(this.start.y-C.y)*cos(body)-(this.start.z-C.z)*sin(body);
     for(let j=0;j<shape.calm.length;j++){
        const theta=mix(mix(mix(shape.calm[j],shape.survey[j],alert),shape.feed[j],dip),shape.fly[j],air);
        const flutter=.021*sin(tt*3.229-j*.261)*(1.-dip)+.027*stroke*(.5+.5*cos(j*.87));
        const x=theta*rad+flutter;
        // Sweep the last cervical links with a glance. The final head
        // orientation still resolves to the same absolute gaze.
        const n=shape.calm.length-1-j;
        const left=(swan?.046*look*Math.sin(j*.473)*(1.-dip)*rest:0)
          +(n<3?cervicalTurn[n]:0)*yaw*rest*(1.-dip);
        r.set(nlist[j],x-last,left);
        cervical.multiply(q.setFromEuler(e.set(x-last,left,0,'YXZ')));
        eyeHeight+=this.link*cos(x+body);last=x
     }
     let pitch=.099*sin(tt*1.874)*(rest+.22*air)+(swan?.337-.181*alert:g?.043:.112)*rest-.277*b.pitch*air-.436*carry;
     if(dip>.001){
       // Solve for actual water level at the tip, accounting for body pitch
       // and each segment in the curved neck. The final centimetres enter water.
       const y=(level(b.center.z)-b.center.y-(swan?.036:g?.009:.017))/this.scale;
       const target=asin(clamp((eyeHeight-y)/(swan?3.327:g?3.182:4.749),-.92,.996))+(g?-.098:.041);
       pitch=mix(pitch,target,smooth(.0,.925,dip))
     }
     q.copy(cervical).invert();
     tilt.setFromEuler(e.set(pitch,yaw,roll,'YXZ'));
     r.apply(r.idx.Skull,q.multiply(tilt));
   }
   let gape=.129*smooth(.432,.895,dip)*(1.-smooth(.932,1.,dip))+.079*carry+.093*(b.call||0);
   if(!g&&b.hasFish&&b.dive>.691&&b.dive<2.179){
      // Work in skull space. The inner faces of the two jaws are generated
      // by the same culmen profile in nycticorax.py. The catch moves toward
      // the hinge as the bird swallows, with contact maintained on both sides.
      const latch=this.latch=smooth(1.776,2.088,b.dive);
      this.fishSize=1.-smooth(1.941,2.091,b.dive);
      const dz=4.715-2.572*latch,at=(dz-.387-.638)/(4.574-.638);
      const roof=heronEdge(at)-.014*(1-at);
      const radius=.00931*this.fishSize/this.scale;
      const aim=asin(clamp((2*radius-.021-.009*(1-at))/(dz-.799),0,.49));
      this.mouth.copy(this.lib.pivots[r.idx.Skull].p);
      this.mouth.y+=roof-radius;this.mouth.z+=dz;
      gape=mix(gape,aim,smooth(.691,.847,b.dive)*smooth(2.179,2.082,b.dive))
   }
   this.gape=gape;r.set('Mandible',gape);
   // The two long nape sections stay above the dorsum as the atlas
   // drops. The distal section follows the inner shafts with less lift.
   const sweep=g?0:smooth(.072,.997,dip);
   r.set('Crest',g?.067*alert-.143*dip-.352*air:-.714*neckPitch-.113*air+.878*sweep,.041*sin(tt*4.18));
   r.set('Streamers',(g?.109:.078)*sin(tt*5.964)+.233*air-.322*neckPitch-.162*carry+.086*sweep,-.287*yaw+.129*cos(tt*3.396),roll*-.174);
   r.set('Rudder',-.119*air+.231*flare+.043*breath+.129*dip,b.bank*.27-.094*look,-b.bank*.552);
   const close=max(blink(tt,this.cycle),smooth(.857,.997,dip)*.952);
   for(const s of [-1,1])eyelid(r,s,close,g?.87:.876,g?.49:.468);
   this.legs(b,body,sway,air,flare,tt);
   r.resolve();
   this.u.deployment.value=wing;
   this.u.wetBill.value=b.dive>0?pulse(b.dive,g?.99:.739,g?1.197:.832,g?2.422:1.369,g?3.367:2.062):0;
   this.mesh.position.copy(b.center);this.mesh.position.y-=C.y*this.scale*air;
   this.mesh.rotation.set(b.pitch,b.yaw,b.bank,'YXZ')
 }
}
