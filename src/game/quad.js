import * as T from 'three';
import {aircraftContact} from './contact.js';
import {v3,clamp,damp,rad,smooth} from './core.js';
const {abs,min,max,sqrt,atan2}=Math;
const vec=(k,a,b)=>+(!!k[a]||!!k[b]);
const dead=x=>Math.sign(x)*clamp((abs(x)-.047)/.953);
const curve=x=>x*(.57+.43*x*x);
const gravity=9.81,thrust=46.7;
const trim=(-.32+sqrt(.32*.32+4*.68*gravity/thrust))/(2*.68);
const up=v3(0,1,0),xAxis=v3(1,0,0),vertical=v3();
const vec1=v3(),prior=v3(),axis=v3(),dq=new T.Quaternion(),tilt=new T.Quaternion();
// Mode 2. All angular commands are body rates. Neutral sticks request zero
// angular velocity and leave the achieved attitude unchanged.
export class Quad {
 constructor(){
    this.position=v3();this.launch=v3();this.velocity=v3();this.omega=v3();
    this.rot=new T.Quaternion();this.inputs=[0,0,0,0];
    this.rates=v3();this.angle=11;this.motors=trim;this.touch=[null,null];
    this.press=false;this.stickConnected=false;
    this.throttle=trim;this.time=0;this.crashed=false;this.strength=1;
    this.clearMouse();this.bump=this.taps=this.touchTime=0;
 }
 begin(cam,world){
    const p=cam.position,dir=cam.getWorldDirection(vec1);
    this.index=world.index;this.az=atan2(-dir.x,-dir.z);
    this.launch.copy(p);
    // Keep clear of the operator and any branches immediately overhead.
    for(let distance of [.76,.47,.22,0]){
       let x=p.x+dir.x*distance,z=p.z+dir.z*distance;
       if(this.index.blocked(x,z,.31,p.y))continue;
       const y=this.index.height(x,z);
       if(y>p.y+.18&&distance>0)continue;
       this.launch.set(x,max(p.y+.27,y+.773),z);break
    }
    this.reset()
 }
 reset(){
    this.position.copy(this.launch);this.rot.setFromAxisAngle(up,this.az);
    this.velocity.set(0,0,0);this.omega.set(0,0,0);this.inputs.fill(0);
    this.crashed=false;this.time=0;this.throttle=this.motors=trim;
    this.throttleLinked=false;this.throttleAxis=null;this.touch=[null,null];this.strength=1;
    this.impact=0;this.speed=0;this.distance=0;
    this.clearMouse();this.bump=this.taps=this.touchTime=0
 }
 clearMouse(){
    this.pitchMove=this.rollMove=this.mouseRoll=this.mousePitch=0
 }
 moveMouse(dx,dy){
    if(this.crashed||!Number.isFinite(dx+dy))return;
    // Mouse displacement integrates to a commanded rotation. Stick forward
    // pitches the nose down, right rolls clockwise. No reference to the horizon.
    this.rollMove=clamp(this.rollMove+dx*.00261,-1.12,1.12);
    this.pitchMove=clamp(this.pitchMove+dy*.00261,-1.12,1.12)
 }
 read(keys,dt,pad=null){
    if(!pad&&typeof navigator!=='undefined'){
       try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p&&p.connected&&p.axes.length>=4)}catch(e){}
    }
    let axes=pad?.axes;
    let yaw=+!!keys.KeyD-+!!keys.KeyA;
    let pitch=vec(keys,'ArrowDown','KeyK')-vec(keys,'ArrowUp','KeyI');
    let roll=vec(keys,'ArrowRight','KeyL')-vec(keys,'ArrowLeft','KeyJ');
    let gas=+!!keys.KeyW-+!!keys.KeyS;
    const a=this.touch[0],b=this.touch[1];
    let real=!!(a||b);
    if(axes){
       let left=dead(axes[0]),right=dead(axes[2]),fore=dead(axes[3]);
       let throttle=clamp(.5-.5*axes[1]);
       if(this.throttleAxis==null)this.throttleAxis=throttle;
       if(abs(throttle-this.throttleAxis)>.04)this.throttleLinked=true;
       if(!yaw)yaw=left;
       if(!pitch)pitch=fore;
       if(!roll)roll=right;
       if(abs(left)+abs(right)+abs(fore)>.01)real=true;
       if(this.throttleLinked&&!gas)this.throttle=pad.mapping==='standard'?(throttle<.5?throttle*trim*2:trim+(throttle-.5)*(1-trim)*2):throttle;
       const reset=!!pad.buttons[3]?.pressed;
       if(reset&&!this.press)this.reset();this.press=reset
    }else this.throttleLinked=false;
    if(a){yaw=a.x;this.throttle=clamp((1.-a.y)*.5)}
    if(b){pitch=b.y;roll=b.x}
    this.stickConnected=!!axes;
    this.throttle=clamp(this.throttle+gas*dt*((keys.ShiftLeft||keys.ShiftRight)?.993:.479));
    const sticks=this.inputs;
    const freq=real?38.:11.7;
    sticks[0]=damp(sticks[0],yaw,freq,dt);sticks[1]=this.throttle;
    sticks[2]=damp(sticks[2],roll,freq,dt);sticks[3]=damp(sticks[3],pitch,freq,dt);
    const rapid=keys.ShiftLeft||keys.ShiftRight;
    const rate=(real?587.:rapid?529.:178.)*rad;
    this.rates.set(curve(sticks[3])*rate,-curve(sticks[0])*(real?356.:rapid?287.:122.)*rad,-curve(sticks[2])*rate);
 }
 step(dt,keys,cam,pad){
    this.read(keys,dt,pad);
    this.touchTime=max(0,this.touchTime-dt);this.bump*=Math.exp(-dt*13.5);
    const v=this.velocity,p=this.position,w=this.omega;
    if(!this.crashed){
       const n=max(1,Math.ceil(dt*200)),h=dt/n;
       const part=1.-Math.exp(-h*54.);
       for(let i=0;i<n&&!this.crashed;i++){
          this.time+=h;
          // First order motor response, thrust along local +Y, quadratic drag.
          this.motors=damp(this.motors,this.throttle,31.7,h);
          const mp=clamp(this.pitchMove*part,-h*8.9,h*8.9),mr=clamp(this.rollMove*part,-h*8.9,h*8.9);
          this.pitchMove-=mp;this.rollMove-=mr;
          this.mousePitch=damp(this.mousePitch,mp/(h*5.1),28,h);
          this.mouseRoll=damp(this.mouseRoll,mr/(h*5.1),28,h);
          w.x=damp(w.x,this.rates.x+mp/h,38.7,h);
          w.y=damp(w.y,this.rates.y,29.2,h);
          w.z=damp(w.z,this.rates.z-mr/h,40.4,h);
          let spin=w.length();
          if(spin>.000001){
             axis.copy(w).multiplyScalar(1/spin);
             this.rot.multiply(dq.setFromAxisAngle(axis,h*spin)).normalize()
          }
          vertical.copy(up).applyQuaternion(this.rot);
          const drive=thrust*this.motors*(.32+.68*this.motors);
          v.addScaledVector(vertical,h*drive);v.y-=h*gravity;
          v.multiplyScalar(1./(1.+h*(.135+.0211*v.length())));
          v.addScaledVector(vertical,-h*.096*v.dot(vertical));
          prior.copy(p);p.addScaledVector(v,h);
          aircraftContact(this,prior,h)
       }
    }else this.impact+=dt;
    this.speed=v.length();this.distance=p.distanceTo(this.launch);
    this.height=max(0,p.y-this.index.height(p.x,p.z)-.133);
    const line=vec1.copy(p).sub(this.launch);
    let occluded=0;
    if(this.distance>3.1){
       for(let j=1;j<12;j++){
          let k=j/12;
          let a=this.launch.x+k*line.x,b=this.launch.z+k*line.z,y=this.launch.y+k*line.y;
          if(this.index.height(a,b)>y||this.index.blocked(a,b,.091,y))occluded+=.105
       }
    }
    this.strength=damp(this.strength,clamp(.988-.54*smooth(3.,229.,this.distance)-min(.48,occluded),.14,1.),6.4,dt);
    cam.position.copy(p);
    cam.quaternion.copy(this.rot).multiply(tilt.setFromAxisAngle(xAxis,this.angle*rad));
    cam.near=.056;cam.far=252;
    cam.fov=cam.aspect<.9?108.:88.;
 }
 hit(){
    this.impact=0;this.crashed=true;this.motors=0;
    this.velocity.set(0,0,0);this.omega.set(0,0,0)
 }
}
