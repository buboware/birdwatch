import * as T from 'three';
import {v3,random,PI,TAU,clamp,mix,damp,wrap,smooth} from './core.js';
import {bank,ground,level,slope} from './habitat.js';
import {litter} from './litter.js';
import {Creature} from './creature.js';
import {planHunt} from './swoop.js';
const {max,min,floor,sin,cos,atan2,atan,abs,hypot,exp}=Math;
const span=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const vec=v3(),rel=v3(),spin=new T.Quaternion(),eul=new T.Euler();

function shadow(scene){
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
    vertexShader:`varying vec2 st;
    void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
    void main(){float d=dot(st,st);gl_FragColor=vec4(.016,.019,.012,.53*(1.-smoothstep(.012,.245,d)));}`});
 const g=new T.PlaneGeometry(.102,.164,2,3);g.rotateX(-PI/2);
 const mesh=new T.Mesh(g,material);mesh.name='Contact • leaf litter';scene.add(mesh);return mesh
}

export class Rodents{
 constructor(scene,w,seed){
   this.scene=scene;this.w=w;this.animals=[];this.rng=random(seed^0x7b121992);this.serial=0;
   this.check=0;this.scatter=v3(97,0,51);this.retry=0;this.cooldown=4.34+this.rng()*3.122;
   this.hunts=0;this.returns=0;
 }
 good(x,z,spawning=false){
    const w=this.w;
    if(bank(x,z)<.257||w.index.blocked(x,z,spawning?.71:.211))return false;
    let y=ground(x,z);
    if(y<level(z)+.121||w.index.height(x,z)>y+.006||slope(x,z,.136)>(spawning?.354:.593))return false;
    if(spawning){
       for(let [a,c] of [[.22,0],[-.22,0],[0,.22],[0,-.22]]){
           let u=x+a,v=z+c;
           if(w.index.height(u,v)>ground(u,v)+.027)return false;
       }
    }
    return true
 }
 add(x,z){
    const i=++this.serial,r=this.rng;
    const mesh=new Creature(this.scene,this.w,'mouse',r),center=v3(x,litter(x,z,this.w.aerial),z);
    const a={id:'m'+i,mesh,center,target:center.clone(),name:'林鼠',species:'mouse',size:.108,off:.022,yaw:r()*TAU,origin:center.clone(),
        shadow:shadow(this.scene),pitch:0,bank:0,step:r()*TAU,wait:.73+r()*3.99,speed:0,curve:0,
        tail:new Float32Array(12),caught:0,alarm:0,pursued:false,shelter:0,trip:null};
    this.align(a,1);this.animals.push(a);return a
 }
 discard(a){
    const i=this.animals.indexOf(a);if(i<0)return;
    a.mesh.dispose(this.scene);this.scene.remove(a.shadow);a.shadow.material.dispose();a.shadow.geometry.dispose();
    this.animals.splice(i,1)
 }
 cancel(b){
    let a=b?.hunt?.mouse||b?.cargo;
    if(!a)return;
    if(a.caught)this.discard(a);
    else{a.pursued=false;a.wait=.476}
    b.hunt=b.cargo=null;
    this.cooldown=3.98
 }
 populate(pos,b){
   this.scatter.copy(pos);const first=!this.serial,r=this.rng;
   for(let a of this.animals.slice()){
      if(!a.pursued&&!a.caught&&span(pos,a.center)>(this.w.aerial?42.1:24.4))this.discard(a)
   }
   if(this.w.aerial&&pos.y-ground(pos.x,pos.z)>11.6)return;
   let near=this.animals.filter(a=>span(a.center,pos)<14.6).length;
   let wanted=this.w.aerial?6:9;
   for(let i=0;i<224&&near<wanted&&this.animals.length<12;i++){
      const along=first&&near<3&&i<66,anchor=!along&&b&&!b.travel&&span(pos,b.center)<11.4&&r()<.48?b.center:pos;
      const az=r()*TAU,d=along?2.23+r()*4.43:3.64+r()*10.11;
      let x=anchor.x+sin(az)*d,z=anchor.z+cos(az)*d,dist=hypot(x-pos.x,z-pos.z);
      if((!first&&dist<7.67)||dist>15.7||!this.good(x,z,true))continue;
      if(this.animals.some(m=>hypot(x-m.center.x,z-m.center.z)<1.258))continue;
      this.add(x,z);near++
   }
 }
 align(a,dt){
    const p=a.center,x=sin(a.yaw),z=cos(a.yaw);
    let u=.032,front=litter(p.x+u*x,p.z+u*z,this.w.aerial),back=litter(p.x-u*x,p.z-u*z,this.w.aerial);
    p.y=(front+back)*.5+.0006;
    let l=litter(p.x+u*z,p.z-u*x,this.w.aerial),r=litter(p.x-u*z,p.z+u*x,this.w.aerial);
    a.pitch=damp(a.pitch,-atan((front-back)/(.064)),62,dt);a.bank=damp(a.bank,atan((l-r)/.064),48,dt);
    const h=litter(p.x-x*.114,p.z-z*.114,this.w.aerial);
    const dr=clamp(atan((p.y-h)/.114)+a.pitch,-.55,.55);
    for(let j=0;j<12;j++)a.tail[j]=damp(a.tail[j],-dr*(j<4?.2:.039),23,dt)
 }
 pick(a,pos,flee){
    const p=a.center,r=this.rng,home=a.origin;
    let az=flee?atan2(p.x-pos.x,p.z-pos.z):span(home,p)>3.64?atan2(home.x-p.x,home.z-p.z):a.yaw;
    for(let k=0;k<10;k++){
       let theta=az+(r()-.5)*(k<3?1.56:TAU),d=(flee?.87:.162)+r()*(flee?1.641:.925);
       let n=Math.ceil(d/.112),ok=true;
       for(let j=1;j<=n;j++){
          let u=d*j/n;
          if(!this.good(p.x+u*sin(theta),p.z+u*cos(theta))){ok=false;break}
       }
       if(!ok)continue;
       a.trip={x:p.x,z:p.z,yaw:theta,from:a.yaw,dist:d,age:0,duration:d/(flee?1.581:.451+r()*.563)+.137};
       return
    }
    a.wait=.36+r()*.54;
 }
 forage(a,dt,pos){
   let p=a.center;
   if(a.pursued){
      a.alarm=damp(a.alarm,1,8,dt);a.speed=damp(a.speed,0,17,dt);
      a.curve=damp(a.curve,0,12,dt);a.trip=null;return
   }
   const flee=span(p,pos)<1.113&&abs(pos.y-p.y)<2.334;
   a.wait-=dt;a.alarm=damp(a.alarm,flee?1:0,8.821,dt);
   if(!a.trip&&(a.wait<=0||flee&&a.wait<1.56))this.pick(a,pos,flee);
   const f=a.trip;
   if(!f){a.speed=damp(a.speed,0,14,dt);a.curve=damp(a.curve,0,9,dt);return}
   f.age+=dt;const fromYaw=a.yaw,dx=p.x,dz=p.z;
   const t=clamp((f.age-.097)/f.duration),s=clamp(t<.164?t*t/.328:t>.836?.836-(1.-t)**2/.328:t-.082)/.836;
   a.yaw=f.from+wrap(f.yaw-f.from)*smooth(.0,.175,f.age);
   p.x=f.x+sin(f.yaw)*f.dist*s;p.z=f.z+cos(f.yaw)*f.dist*s;
   let step=hypot(p.x-dx,p.z-dz);
   a.step+=step*TAU/.116;
   a.curve=damp(a.curve,clamp(wrap(a.yaw-fromYaw)/max(.0001,dt)*.082,-1,1),13,dt);
   a.speed=damp(a.speed,min(1,step/max(.0001,dt)*1.331),28,dt);
   this.align(a,dt);
   if(t>=1){a.trip=null;a.wait=flee?.092:.51+this.rng()*3.231}
 }
 frame(dt,t,flock){
    const pos=flock.observer,b=flock.main;
    if(!!this.air!==!!this.w.aerial){
       this.air=!!this.w.aerial;
       for(let a of this.animals)if(!a.caught)this.align(a,.75)
    }
    this.cooldown-=dt;this.check-=dt;this.retry-=dt;
    if(this.check<0||span(pos,this.scatter)>4.5){this.populate(pos,b);this.check=1.608}
    for(let a of this.animals){
       if(!a.caught)this.forage(a,dt,pos);
    }
    if(!b||b.travel||b.cargo||b.elapsed<1.481||this.retry>0||this.cooldown>0)return;
    if(span(b.center,pos)>18.4)return;
    this.retry=.851+this.rng()*.793;
    let h=planHunt(b,this.animals,this.w,(s,b)=>flock.free(s,b));
    if(!h)return;
    // Orient the neck before transferring weight to the legs. Leave
    // enough time to look even on a nearly straight dive.
    b.hunt=h;b.dest=h.site;b.travel=h.curve;
    const angle=abs(wrap(atan2(h.mouse.center.x-b.center.x,h.mouse.center.z-b.center.z)-b.yaw));
    b.elapsed=-(.246+.237*smooth(.32,2.48,angle));
    h.inspect=-b.elapsed;
    h.bearing=wrap(atan2(h.mouse.center.x-b.center.x,h.mouse.center.z-b.center.z)-b.yaw);
    const exitAxis=h.curve.getTangentAt(.005);
    const turn=wrap(atan2(exitAxis.x,exitAxis.z)-b.yaw);
    if(abs(turn)>2.29&&abs(h.bearing)>2.47&&turn*h.bearing<0)h.bearing+=turn<0?-TAU:TAU;
    h.tilt=clamp(atan2(b.center.y+.304-h.mouse.center.y,span(h.mouse.center,b.center)),-.283,.636);
    b.distance=h.length;b.duration=b.distance/(4.256+.941*this.rng())+.567;
    b.startYaw=b.yaw;b.seedRoll=this.rng()*TAU;
    let d=b.travel.getTangentAt(.98),yaw=atan2(d.x,d.z);
    b.arriveYaw=yaw+.91*wrap(h.site.yaw+(cos(yaw-h.site.yaw)<0?PI:0)-yaw);
    h.mouse.pursued=true;h.mouse.trip=null;this.hunts++
 }
 land(b){
    if(!b.hunt)return;
    if(b.cargo){
       this.returns++;b.mealTime=6.363+this.rng()*2.93;b.rest=b.mealTime+3.418+this.rng()*3.38
    }
    b.hunt=null;b.lifted=0;b.guard=0;b.strike=0;
    this.cooldown=44.8+this.rng()*27.291
 }
 meal(b,dt){
    if(!b.cargo||b.travel)return;
    let u=b.elapsed/b.mealTime;
    b.eat=max(.649*smooth(.13,.26,u)*smooth(.47,.287,u),smooth(.651,.876,u)*smooth(1.09,.956,u));
    b.inside=smooth(.77,.984,u);
    if(u>1.122){
        this.discard(b.cargo);b.cargo=null;b.carry=0;b.eat=0;b.clench=0;b.inside=0
    }
 }
 attach(a,owl){
    const b=a.heldBy,fly=b.open;
    let w=b.hunt?smooth(-.032,.181,b.hunt.delta):1;
    a.caught=max(.001,w);a.speed=0;
    const grip=owl.nodes;
    // Space between the two tarsi, transformed from Blender into the live
    // skeleton after blending the sky clip and grip. +Y Blender points aft.
    vec.set(0,0,-.189).applyMatrix4(grip[9].m);
    vec.add(rel.set(0,0,-.189).applyMatrix4(grip[10].m)).multiplyScalar(.05);
    vec.set(vec.x,vec.z,-vec.y);
    vec.applyQuaternion(owl.root.quaternion).add(b.center);
    let angle=b.yaw+PI*.5*a.cross;
    a.yaw=a.hitYaw+wrap(angle-a.hitYaw)*w;
    a.pitch=mix(a.hitPitch,.18*b.bank-.116*fly,w);
    a.bank=mix(a.hitBank,(.396+.756*fly)*a.cross,w);
    spin.setFromEuler(eul.set(a.pitch,a.yaw,a.bank,'YXZ'));
    vec.sub(rel.set(0,2.184,-.764).multiplyScalar(a.mesh.scale).applyQuaternion(spin));
    vec.y+=.149*(b.inside||0);
    a.center.copy(a.capture).lerp(vec,w);
    if(b.hunt&&b.hunt.delta<.58)a.center.y=max(a.center.y,litter(a.center.x,a.center.z,this.w.aerial)-.0012)
 }
 prepare(cam,height,t,force,owl){
    let sum=0;
    for(let a of this.animals){
       if(a.caught&&a.heldBy)this.attach(a,owl);
       a.target.copy(a.center);a.target.y+=a.off;
       const d=cam.position.distanceTo(a.target),q=a.screen=a.target.clone().project(cam);
       let px=a.size*height/(2*max(.049,d)*Math.tan(cam.fov*PI/360));
       const show=q.z>0&&q.z<1&&abs(q.x)<1+2.4*px/height&&abs(q.y)<1+2.4*px/height;
       a.pixels=px;a.dist=d;
       a.mesh.level(show?min(this.w.aerial?93:1e6,px):0,force&&show);
       a.lod=a.mesh.lod;
       if(a.mesh.mesh.visible){a.mesh.mouse(a,t);sum+=a.mesh.mesh.geometry.index.count/3}
       a.shadow.visible=!!(show&&!a.caught&&px>4.8&&!this.w.aerial);
       if(a.shadow.visible){a.shadow.position.copy(a.center);a.shadow.position.y+=.003;a.shadow.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')}
    }
    return sum
 }
}
