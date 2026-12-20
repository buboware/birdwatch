import {beginClimb,advanceClimb} from './climb.js';
import {clamp,damp,mix,PI,smooth} from './core.js';
import {ground,level,bank,channel} from './habitat.js';
const {hypot,cos,sin,min,max,floor}=Math;
const key=(x,z)=>floor(x)+','+floor(z);
export class Walker {
 constructor(world,stream,sound){
   this.river=stream;this.sound=sound;
   this.bind(world);this.reset(0)
 }
 bind(world){
   this.walls=[...world.trunks,...world.blockers,[-.985,-.261,.088,1.33],[0,0,.172,1.62]];
   this.map=new Map();
   for(const b of world.rocks){
      if(b.r<.084)continue;
      let w=b.r+.29;
      for(let i=floor(b.x-w);i<=b.x+w;i++)for(let j=floor(b.z-w);j<=b.z+w;j++){
         let k=key(i,j);if(!this.map.has(k))this.map.set(k,[]);
         this.map.get(k).push(b)
      }
   }
 }
 floor(x,z){
   let y=ground(x,z);
   for(let b of this.map.get(key(x,z))||[]){
      if(b.surface){y=max(y,b.surface(x,z));continue}
      let dx=x-b.x,dz=z-b.z,u=(dx*dx+dz*dz)/(b.r*b.r);
      if(u<1)y=max(y,b.y+(b.high-b.y)*Math.pow(1.-u,.53));
   }
   return y
 }
 reset(mode,spot=null){
   let near=mode===1,at=mode===2,mobile=innerWidth/innerHeight<.92;
   this.x=at?3.74:near?-.064:mobile?-.571:-.652;
   this.z=at?14.:near?(mobile?.65:.55):mobile?2.27:2.21;
   this.yaw=at?-2.928:near?.028:mobile?-.126:-.074;
   this.pitch=at?-.049:near?.012:mobile?-.023:-.049;
   this.zoom=at?65:near?(mobile?41:32):mobile?71:62;
   if(spot){this.x=spot.x;this.z=spot.z;this.yaw=spot.yaw;this.pitch=spot.pitch;this.zoom=spot.zoom}
   this.fov=this.zoom;
   this.vx=this.vz=this.vy=this.speed=this.sway=this.roll=this.bob=this.cycle=this.flex=this.impact=0;
   this.eye=this.y=this.floor(this.x,this.z);
   this.height=1.716;this.grounded=true;this.wet=false;this.jumpTimer=0;
   this.focusMode=mode;this.started=false;this.edges=0;this.stepCount=0;
   this.mantle=null;this.climbs=this.effort=this.coyote=0
 }
 // A point can be safe underfoot and still face bark. Score the visible
 // fan using the loaded trees, boulders and hillside, favouring the river.
 openView(){
    const eye=this.y+this.height;
    const close=this.walls.filter(([x,z,r,h])=>(!h||h>eye-.5)&&hypot(this.x-x,this.z-z)<16+r);
    const count=48,range=[];
    for(let i=0;i<count;i++){
       const a=this.yaw+2*PI*i/count,dx=sin(a),dz=-cos(a);
       let far=15;
       for(const [x,z,r] of close){
          const rx=x-this.x,rz=z-this.z,d=rx*dx+rz*dz;
          if(d>0&&d<far&&Math.abs(rx*dz-rz*dx)<r+.19)far=d
       }
       for(let d=.45;d<far;d+=.42){
          if(this.floor(this.x+dx*d,this.z+dz*d)>eye-.39-d*.043){far=d;break}
       }
       range.push(far)
    }
    let best=-Infinity,dir=0;
    for(let i=0;i<count;i++){
       let score=0;
       for(let k=-5;k<=5;k++){
          const clear=range[(i+k+count)%count];
          score+=(6-Math.abs(k))*Math.log(.23+clear)
       }
       score+=9*cos(2*PI*i/count);
       if(score>best){dir=i;best=score}
    }
    this.yaw+=2*PI*dir/count
 }
 jump(){if(!this.mantle)this.jumpTimer=.16}
 physics(dt,k,t){
   if(this.mantle){advanceClimb(this,dt,t);return}
   let dx=+(k.KeyD||k.ArrowRight||0)-(k.KeyA||k.ArrowLeft||0),dz=+(k.KeyW||k.ArrowUp||0)-(k.KeyS||k.ArrowDown||0);
   const stick=k.touchAxes;
   if(stick){dx+=stick.x;dz-=stick.y}
   const surge=stick&&dz>.53?smooth(.74,1,hypot(stick.x,stick.y)):0;
   let axis=hypot(dx,dz),a=cos(this.yaw),b=sin(this.yaw),duck=k.KeyC||stick?.duck,run=(k.ShiftLeft||k.ShiftRight||surge>.5)&&!duck;
   if(!this.started&&(axis>0||this.jumpTimer>0||duck))this.started=true;
   if(!duck&&this.height<1.4&&this.walls.some(([x,z,r,h])=>h&&hypot(this.x-x,this.z-z)<r+.181&&this.y<h))duck=true;
   this.height=damp(this.height,duck?1.017:1.716,11.9,dt);
   this.depth=bank(this.x,this.z)<.22?max(0,level(this.z)-this.y):0;this.wet=this.depth>.015;
   let drag=smooth(.02,.39,this.depth);
   let desired=(duck?.954:run?(dz>0?4.95:3.38):dz<0?1.96:2.41)*mix(1,run?.45:.667,drag);
   if(surge&&!duck&&!k.ShiftLeft&&!k.ShiftRight)desired=mix(2.41,4.95,surge)*mix(1,mix(.667,.45,surge),drag);
   let ax=(dx*a+dz*b)*desired/max(1,axis),az=(dx*b-dz*a)*desired/max(1,axis);
   let dvx=ax-this.vx,dvz=az-this.vz,amount=min(1,(this.grounded?(axis?run?14:12.1:17.5):3.52)*dt/max(.001,hypot(dvx,dvz)));
   this.vx+=dvx*amount;this.vz+=dvz*amount;
   this.coyote=this.grounded?.084:max(0,this.coyote-dt);
   if(this.jumpTimer>0&&this.coyote>0&&!duck){
      this.coyote=0;
      if(this.grounded&&beginClimb(this,ax,az,run,t)){advanceClimb(this,dt,t);return}
      this.vy=4.23*(1-.19*drag);this.grounded=false;this.jumpTimer=0;this.impact=-.034;
      if(this.wet)this.river.splash(this.x,this.z,t,1.3);
   }
   this.jumpTimer=max(0,this.jumpTimer-dt);
   let x=this.x+this.vx*dt,z=this.z+this.vz*dt;
   const slide=(bx,bz,r)=>{
      let i=x-bx,j=z-bz,d=hypot(i,j);
      if(d>=r||d<.0001)return;
      i/=d;j/=d;x+=i*(r-d);z+=j*(r-d);
      let dot=min(0,i*this.vx+j*this.vz);this.vx-=dot*i;this.vz-=dot*j;
   };
   for(let j=0;j<2;j++){
     for(let [u,v,r,h] of this.walls){
        if(h&&(this.y+this.height+.078<h-.08||this.y>h+.149))continue;
        if(Math.abs(x-u)<r+.238&&Math.abs(z-v)<r+.238)slide(u,v,r+(h?.22:.202));
     }
     for(let rock of this.map.get(key(x,z))||[]){
        let rise=rock.high-this.y,step=.292;
        if(rise<=step||rock.r<.23)continue;
        if(rock.surface){
            if(rock.surface(x,z)<this.y+step)continue;
            let e=.121,H=(X,Z)=>clamp(rock.surface(X,Z)-this.y,-.14,.661);
            let gx=H(x+e,z)-H(x-e,z),gz=H(x,z+e)-H(x,z-e);
            if(hypot(gx,gz)<.01){gx=this.vx;gz=this.vz}
            let scale=hypot(gx,gz);
            if(scale>.0001)slide(x+.36*gx/scale,z+.36*gz/scale,.36+Math.max(.0014,dt*hypot(this.vx,this.vz)));
            continue
        }
        let level=clamp((this.y+step-rock.y)/(rock.high-rock.y)),bound=rock.r*Math.sqrt(1-level*level);
        if(bound>.072)slide(rock.x,rock.z,bound+.109*smooth(0,.22,rise-step));
     }

   }
   let groundY=this.floor(x,z),old=this.y;
   const dxStep=x-this.x,dzStep=z-this.z,delta=hypot(dxStep,dzStep);
   if(groundY-old>.334||this.grounded&&delta>.00015&&ground(x,z)-ground(this.x,this.z)>delta*1.163+.0015){
      // Transfer velocity along the contour instead of climbing a vertical face.
      const e=.066;
      let gx=this.floor(x+e,z)-this.floor(x-e,z),gz=this.floor(x,z+e)-this.floor(x,z-e);
      let inv=1./max(.0001,hypot(gx,gz));gx*=inv;gz*=inv;
      const into=max(0,gx*this.vx+gz*this.vz);
      this.vx-=into*gx;this.vz-=into*gz;
      x=this.x+dt*this.vx;z=this.z+dt*this.vz;groundY=this.floor(x,z);
      if(groundY-old>.307||ground(x,z)-ground(this.x,this.z)>1.174*hypot(dt*this.vx,dt*this.vz)+.001){
        x=this.x;z=this.z;groundY=this.floor(x,z);this.vx=this.vz=0
      }
   }
   let step=hypot(this.x-x,this.z-z);
   this.x=x;this.z=z;this.speed=step/dt;
   this.vy-=13.42*dt;this.y+=this.vy*dt;
   let hit=this.y<groundY||this.grounded&&this.y<groundY+.075;
   if(hit){
      if(!this.grounded&&this.vy<-1.1){
        this.impact=-min(.084,-this.vy*.016);
        let wet=groundY<level(z);
        if(wet)this.river.splash(x,z,t,1.62);
        this.sound.step(wet,1.23)
      }
      this.y=groundY;this.vy=0;
   }
   this.grounded=hit;
   this.eye=damp(this.eye,this.y,this.grounded?15:28,dt);
   this.impact=damp(this.impact,0,10,dt);
   this.flex=damp(this.flex,this.impact,22,dt);
   let amp=this.grounded?min(1,this.speed/2.17)*(duck?.59:1):0;
   this.bob=damp(this.bob,amp,10,dt);
   let len=mix(.528,1.22,clamp(this.speed/5.15));
   let phase=this.cycle;
   if(hit)this.cycle+=PI*step/len;
   if(floor(this.cycle/PI)!==floor(phase/PI)){
      let foot=(floor(this.cycle/PI)%2?-.11:.11);
      if(this.wet)this.river.splash(x+a*foot,z+b*foot,t,.64+this.speed*.22);
      this.sound.step(this.wet,duck?.37:run?1:.68);this.stepCount++
   }
   this.sway=damp(this.sway,this.vx*a+this.vz*b,11,dt);
   this.roll=damp(this.roll,-this.sway*.0038+.0022*this.bob*sin(this.cycle),12,dt);
   this.fov=damp(this.fov,this.zoom+smooth(2.58,4.97,this.speed)*3.9,7.57,dt)
 }
 update(dt,k,t,cam){
    let n=Math.ceil(dt*100);
    for(let i=0;i<n;i++)this.physics(dt/n,k,t-(n-1-i)*dt/n);
    let off=sin(this.cycle)*this.bob*.0132;
    let lift=-cos(2*this.cycle)*(.0099+this.speed*.0011)*this.bob+.0012*sin(t*2.22);
    const eye=this.eye+this.height+lift+this.flex;
    cam.position.set(this.x+cos(this.yaw)*off,this.wet?max(level(this.z)+.21,eye):eye,this.z+sin(this.yaw)*off);
    cam.rotation.set(this.pitch+lift*.074,-this.yaw,this.roll,'YXZ');cam.fov=this.fov
 }
}
