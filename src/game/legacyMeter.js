// In the original wetland rig the atlas was at the end of seven equal
// links. Reconstruct only its head volume for the saved autofocus ray.
// Runs in the darkroom on older standing poses. No scene, input or photo
// data are changed. A nearer foreground surface wins the depth test.
import * as T from 'three';
import {v3,rad,mix,smooth,clamp} from './core.js';
import {level} from './habitat.js';

const {sin,cos,asin,min,sqrt}=Math;
const calm=[56,58,27,-68,-70,0,78],survey=[46,47,16,-47,-58,2,66],feed=[63,66,93,114,128,136,146];
const localY=v3(0,1,0),normalX=v3(1,0,0);
const turn=[.143,.097,.04];
const pose=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
export function originalHead(b,seconds){
    const t=seconds+b.mesh.phase,dip=b.dip,scale=b.mesh.scale;
    const breath=sin(t*3.59+.213*sin(t*1.649));
    const a=t%6.821;
    const pulse=(p,q,r,s)=>smooth(p,q,a)*smooth(s,r,a);
    const look=pulse(.36,.737,1.824,2.163)-.873*pulse(3.512,3.857,4.467,5.069);
    const alert=smooth(-.19,.647,sin(t*.817)+look*.841)*(1-dip);
    const yaw=(.421*sin(t*.979)+.447*look)*(1-dip)*(1-b.carry*.899)-b.bank*.17;
    const roll=(.134*look+.037*cos(t*1.776))*(1-dip)-.518*b.bank;
    const body=.013*breath+.092*dip-.07*b.flare;
    const base=v3(0,5.469,-.53),rot=new T.Quaternion().setFromAxisAngle(normalX,body);
    const center=v3(0,5.018,1.235).sub(base).applyQuaternion(rot).add(base);
    center.y+=.033*breath-.183*dip+b.strideMood;
    let height=center.y,prev=0;
    for(let j=0;j<7;j++){
       const theta=mix(mix(calm[j],survey[j],alert),feed[j],dip);
       const x=theta*rad+.021*sin(t*3.229-j*.261)*(1.-dip);
       rot.multiply(pose(x-prev,(turn[6-j]||0)*yaw*(1-dip),0));
       center.addScaledVector(localY.clone().applyQuaternion(rot),.816);
       height+=.816*cos(x+body);prev=x;
    }
    let pitch=.099*sin(t*1.874)+.112-.436*b.carry;
    if(dip>.001){
       const y=(level(b.center.z)-b.center.y-.017)/scale;
       pitch=mix(pitch,asin(clamp((height-y)/4.749,-.92,.996))+.041,smooth(0,.925,dip));
    }
    const head=pose(pitch,yaw,roll),basis=pose(b.pitch,b.yaw,b.bank);
    center.add(v3(0,.23,.406).applyQuaternion(head)).multiplyScalar(scale).applyQuaternion(basis).add(b.center);
    return {center,orientation:basis.multiply(head),scale}
}

export function pastDepth(shot,state,actors){
   if(shot.featured||shot.optics>=2||state.focus>0||shot.thermal||shot.flight)return 0;
   const {aim,frame}=state;
   let distance=Infinity;
   for(const b of actors){
      if(!b.active||b.species!=='heron'||b.open!==0)continue;
      const {center,orientation,scale}=originalHead(b,state.t);
      const ray=v3(2*aim.x-1,2*aim.y-1,.5).unproject(frame).sub(frame.position).normalize();
      const r=v3(1.096,.959,1.81).multiplyScalar(scale);
      const inv=orientation.invert();
      const p=frame.position.clone().sub(center).applyQuaternion(inv).divide(r);
      const d=ray.applyQuaternion(inv).divide(r);
      const A=d.lengthSq(),B=p.dot(d),C=p.lengthSq()-1;
      const det=B*B-A*C;
      if(B>=0||det<0)continue;
      const depth=(-B-sqrt(det))/A;
      if(depth>frame.near&&depth<frame.far)distance=min(distance,depth);
   }
   return Number.isFinite(distance)?distance:0
}
