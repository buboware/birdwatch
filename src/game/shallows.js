import * as T from 'three';
import {RiverBeads} from './beads.js';
import {minnow} from './minnow.js';
import {level,bank,channel,bedW,ground,nearestReach,followReach} from './habitat.js';
import {litter} from './litter.js';
import {random,v3,mix,TAU,PI,damp,wrap,smooth,clamp} from './core.js';
import {haveSpecimen} from './specimens.js';
import {Waterbird} from './waterbird.js';
import {Passage} from './passage.js';
import {pulse} from './avian.js';
const {abs,atan2,sin,cos,tan,max,min,hypot,floor}=Math;
const flat=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const angle=(a,b,t)=>a+wrap(b-a)*t;
const turn=(a,b,s,dt)=>angle(a,b,1-Math.exp(-s*dt));
const right=v3(1,0,0);
const qDelta=v3(),qTarget=v3();
const shoe=(x,z)=>({x,z,y:0});
const point=v3();

export class Shallows{
 constructor(scene,w,seed){
    this.w=w;this.scene=scene;this.random=random(seed^0x29935);
    this.flock=new Passage(seed);
    this.list=[];this.sequence=0;this.check=-100;this.last=v3(0,0,-100);
    this.spawn=(species,role)=>{
       const id='river-'+(++this.sequence),rng=random(this.random()*4294967296|0);
       const mesh=new Waterbird(scene,w,species,rng);
       const swan=species==='swan',g=species!=='heron';
       let b={species,id,rng,mesh,role,active:false,name:swan?'疣鼻天鹅':g?'鸿雁':'夜鹭',size:swan?1.172:g?.731:.461,off:swan?.592:g?.252:.229,
          center:v3(),target:v3(),tip:v3(),mouth:v3(),bank:0,pitch:0,yaw:0,open:0,
          crouch:0,beat:rng()*TAU,phase:rng()*TAU,coast:0,dip:0,carry:0,flaring:0,
          age:0,stride:null,call:0,near:0,clock:0,rest:0,splashAt:0};
       this.list.push(b);mesh.mesh.visible=false;
       if(!g){b.fish=minnow(w);scene.add(b.fish)}
       return b
    };
    this.herons=[this.spawn('heron','bank'),this.spawn('heron','bank')];
    this.pair=[this.spawn('goose','rest'),this.spawn('goose','rest')];
    if(haveSpecimen('swan'))this.swan=this.spawn('swan','lagoon');
 }
 get birds(){return this.list.filter(b=>b.active)}
 find(z,side,reach,safe=.241){
    const w=this.w;
    for(let j=0;j<19;j++){
      const f=z+Math.ceil(j*.5)*((j%2?.287:-.287));
      const arm=followReach(reach,f),x0=arm.cx+side*arm.bw;
      const surface=level(f);
      if(abs(surface-level(f+.627))>.019||abs(surface-level(f-.627))>.019)continue;
      for(let n=0;n<10;n++){
         const x=x0+side*(.164-n*.037);
         const y=litter(x,f,!!w.aerial),d=surface-y;
         if(d<.021||d>.068||w.index?.blocked(x,f,.385))continue;
         let safeFeet=true;
         for(let [dx,dz] of [[0,0],[-.076,0],[.076,0],[0,-.074],[0,.074],[-side*safe,0]]){
            if((w.index?.height(x+dx,f+dz)??surface)>level(f+dz)+.006||
               abs(litter(x+dx,f+dz,!!w.aerial)-y)>(dx===-side*safe?.253:.041)){
               safeFeet=false;break
            }
         }
         if(!safeFeet)continue;
         const h=followReach(arm,f+.299),l=followReach(arm,f-.299);
         const tangent=(h.cx+side*h.bw-l.cx-side*l.bw)/.598;
         return {x,y,z:f,side,reach:arm,yaw:atan2(-side,side*tangent)+this.random()*.72-.36}
      }
    }
    return null
 }
 settle(b,p){
    b.center.set(p.x,p.y,p.z);b.site=p;b.yaw=p.yaw;b.active=true;b.open=b.flare=b.pitch=b.bank=b.coast=0;
    b.age=0;b.clock=b.rng()*1.61;b.delay=2.31+b.rng()*2.51;b.stride=null;b.rest=14.19+b.rng()*19.32;
    b.carry=b.dip=0;b.dive=-1;b.hasFish=false;b.ignore=0;b.walk=null;b.strideMood=0;
    b.travel=null;b.nextStep=6.24+b.rng()*3.814
 }
 census(p,t){
    this.check=t;this.last.copy(p);
    const g=this.random,water=nearestReach(p.x,p.z);
    const home=!water.i&&!water.type;
    const valley=nearestReach(p.x,p.z,true).i;
    for(let i=0;i<2;i++){
       const b=this.herons[i];
       if(b.active&&flat(b.center,p)<56)continue;
       if(b.active){b.active=false;b.mesh.mesh.visible=false;b.fish.visible=false}
       const near=home&&p.z>-7&&p.z<20;
       const z=near?(i===0?23.813+g()*2.841:26.214+g()*4.219):p.z+(i?1:-1)*(5.474+g()*10.647);
       const side=i?1:-1;
       const hit=this.find(z,side,water)||this.find(z+4.187,side,water);
       if(hit&&flat(hit,p)<42&&flat(hit,p)>2.29){
          this.settle(b,hit);
          if(i===0)b.delay=1.96+g()*1.611;
       }
    }
    for(let i=0;i<2;i++){
       const b=this.pair[i];
       if(b.active&&flat(b.center,p)<68)continue;
       b.active=false;b.mesh.mesh.visible=false;
       const z=(home?max(17.978,p.z+5.347):p.z+5.347)+g()*2.247+i*2.841;
       if(bedW(z,valley)<4||flat({x:channel(z,valley),z},p)>48||level(z-1)-level(z+7)>.24)continue;
       b.valley=valley;b.swimSign=1;
       b.line=(i===0?.185:-.263)+.081*g();
       const x=channel(z,valley)+bedW(z,valley)*b.line;
       this.settle(b,{x,z,y:level(z)-2.882*b.mesh.scale,yaw:.273});
       b.paddle=.187+.064*g();b.heading=g()*TAU;
    }
    const a=this.swan;
    if(a&&(!a.active||flat(a.center,p)>76)){
       a.active=false;a.mesh.mesh.visible=false;
       const z=(home?max(23.645,p.z+8.29):p.z+8.29)+a.rng()*2.97;
       const gap=bedW(z,valley);
       if(gap>4.961&&flat(p,{x:channel(z,valley),z})<47&&level(z-1)-level(z+8)<.25){
          a.valley=valley;a.swimSign=1;
          a.line=.403+a.rng()*.163;
          this.settle(a,{x:channel(z,valley)+a.line*gap,z,y:level(z)-2.813*a.mesh.scale,yaw:-1.831});
          a.launch=null;a.heading=a.rng()*TAU;a.paddle=.297+.081*a.rng();
          a.rest=25.67+22.46*a.rng();a.delay=4.37+a.rng()*5.371;
       }
    }
 }
 itinerary(b,cam){
    const p=b.center,z0=p.z,dir=cam.z>z0?-1:1,w=this.w;
    const stop=this.find(z0+dir*(12.83+b.rng()*12.181),b.rng()<.57?-b.site.side:b.site.side,b.site.reach||nearestReach(p.x,p.z));
    if(!stop){b.rest=3.47;return}
    const n=13,pts=[];
    for(let i=0;i<=n;i++){
       const f=i/n,z=mix(z0,stop.z,f);
       const a=smooth(0,.33,f)*smooth(1,.674,f);
       const arm=followReach(stop.reach,z);
       const x=mix(mix(p.x,stop.x,f),arm.cx+.147*arm.bw*sin(f*TAU),a);
       let water=level(z);
       const lift=smooth(0,.287,f)*smooth(1.,.731,f);
       let y=mix(p.y+b.off,stop.y+b.off,f);
       if(i>0&&i<n){
          const base=max(water,ground(x,z),w.index?.height(x,z)??water);
          y=max(y+.323,base+.571)+lift*(1.543+.826*sin(f*PI));
          if(w.index?.blocked(x,z,.52,y)){b.rest=2.57;return}
       }
       pts.push(v3(x,y,z))
    }
    const path=new T.CatmullRomCurve3(pts,false,'centripetal');
    for(let i=1;i<48;i++){
       const p=path.getPointAt(i/48,point);
       if(w.index?.blocked(p.x,p.z,.412,p.y)||(w.index?.height(p.x,p.z)??level(p.z))>p.y-.15){
          b.rest=3.726;return
       }
    }
    b.travel={stop,path,elapsed:0,duration:.769+path.getLength()/(5.147+b.rng())};
    b.walk=null;b.stride=null;b.strideMood=0;
    this.stream?.splash(p.x,p.z,this.time,.784)
 }
 fly(b,dt){
    let m=b.travel;
    m.elapsed+=dt;
    const t=m.elapsed,remain=m.duration-t,f=clamp((t-.212)/(m.duration-.412));
    const u=f*f*(3-2*f);
    m.path.getPointAt(u,b.center);
    const dir=m.path.getTangentAt(u,qTarget),late=m.path.getTangentAt(min(1,u+.043),qDelta);
    b.open=smooth(.018,.474,t)*smooth(-.047,.493,remain);
    b.flare=smooth(.724,.116,remain)*b.open;
    b.coast=.86*pulse(f,.262,.383,.669,.747);
    const yaw=atan2(dir.x,dir.z);
    b.yaw=turn(b.yaw,angle(yaw,m.stop.yaw,b.flare),10.83,dt);
    b.bank=damp(b.bank,clamp(wrap(yaw-atan2(late.x,late.z)),-.618,.618)*b.open,8.523,dt);
    b.pitch=damp(b.pitch,(-.61*asinSafe(dir.y)-.211*b.flare)*b.open,10.331,dt);
    b.center.y+=.164*pulse(t,.129,.491,.569,1.164)+.106*pulse(remain,.128,.481,.559,.939)-b.off*(1-b.open);
    b.beat+=dt*TAU*(2.73+.45*b.flare);
    if(remain<=0){
      this.settle(b,m.stop);this.stream?.splash(b.center.x,b.center.z,this.time,.743)
    }
 }
 walkStart(b){
    b.nextStep=b.age+5.38+3.49*b.rng();
    const p=b.center,bankSign=b.site.side;
    let best=null,bestDiff=Infinity;
    for(let i=0;i<15;i++){
       const t=b.site.yaw+((i%2?-1:1)*(.718+floor(i/2)*.152));
       let dx=sin(t),dz=cos(t),d=.379+b.rng()*.183;
       let diff=0;
       for(let k=1;k<=8;k++){
          let x=p.x+dx*d*k/8,z=p.z+dz*d*k/8;
          let y=litter(x,z,!!this.w.aerial),depth=level(z)-y;
          if(depth<.013||depth>.084||(this.w.index?.height(x,z)??level(z))>level(z)+.008){diff=1;break}
          diff+=abs(.042-depth)
       }
       if(diff<.362&&diff<bestDiff){
          bestDiff=diff;best={start:p.clone(),yaw:t,dist:d,dx,dz,elapsed:0,steps:6,period:.467+b.rng()*.144,last:-1}
       }
    }
    if(best)b.walk=best
 }
 walk(b,t,dt){
    let w=b.walk;
    w.elapsed+=dt;
    const n=clamp((w.elapsed-.612)/w.period,0,w.steps),k=floor(n),phase=n-k;
    const stride=w.dist/w.steps;
    const lead=clamp(n+.063*sin(TAU*n),0,w.steps);
    b.yaw=angle(b.site.yaw,w.yaw,smooth(0,.611,w.elapsed)*smooth(w.steps+.961,w.steps,(w.elapsed-.612)/w.period));
    let u=lead*stride;
    b.center.x=w.start.x+w.dx*u;b.center.z=w.start.z+w.dz*u;
    const h=litter(b.center.x,b.center.z,!!this.w.aerial);
    b.center.y=h;
    b.strideMood=.039*sin(TAU*n);
    b.stride=b.stride||[shoe(0,0),shoe(0,0)];
    for(let j=0;j<2;j++){
       const swing=(k%2===j&&k<w.steps);
       const from=swing?max(0,k-1):k,to=swing?min(w.steps,k+1):k;
       const reach=swing?mix(from,to,smooth(.031,.947,phase)):(k===w.steps-1?k+smooth(.701,.99,phase):k);
       const d=reach*stride,shoe=b.stride[j];
       const px=w.start.x+w.dx*d,pz=w.start.z+w.dz*d;
       const planted=litter(px,pz,!!this.w.aerial);
       shoe.z=d-u;shoe.y=clamp(planted-h,-.018,.019)+(swing?.036*sin(PI*phase)**1.72:0);
       if(swing&&phase>.928&&k!==w.last){this.stream?.splash(px,pz,t,.176);w.last=k}
    }
    if(w.elapsed>.612+w.period*(w.steps+1.)){
       b.walk=null;b.stride=null;b.strideMood=0;
       b.site={...b.site,x:b.center.x,y:h,z:b.center.z};b.nextStep=b.age+6.7+b.rng()*5.741
    }
 }

 wade(b,dt,t,p){
    b.age+=dt;
    if(b.travel){this.fly(b,dt);return}
    const danger=flat(b.center,p)<1.761&&abs(b.center.y-p.y)<2.276;
    if((danger&&b.age>1.147||b.age>b.rest)&&b.dive<0){
       this.itinerary(b,p);
       if(b.travel)return
    }
    if(b.walk){this.walk(b,t,dt);return}
    b.clock+=dt;
    if(b.dive<0&&b.clock>b.delay){
       b.dive=0;b.hasFish=b.rng()<.447;b.hit=false
    }
    if(b.dive>=0){
       const f=b.dive+=dt;
       // Initial lean, rapid thrust, brief immersion and a much slower
       // return to the tucked hunting posture.
       b.dip=.222*pulse(f,.0,.463,.813,1.33)+.778*pulse(f,.572,.758,.856,1.352);
       b.carry=b.hasFish?pulse(f,1.142,1.616,1.943,2.233):0;
       if(f>2.439){b.clock=0;b.dive=-1;b.dip=0;b.carry=0;b.delay=3.761+6.613*b.rng()}
    }else if(b.age>b.nextStep)this.walkStart(b)
 }
 liftSwan(b,t,dt){
    const a=b.launch;a.t+=dt;
    const f=clamp(a.t/a.duration);
    // Accelerate across the surface first. Lift-off occurs after several
    // running steps, and the feet meet the water ahead of the body on landing.
    const p=f-Math.sin(TAU*f)/TAU,z=a.z+p*a.span;
    const goal=channel(z,b.valley)+bedW(z,b.valley)*(.137+.099*Math.sin(p*4.77+a.phase));
    const x=mix(a.x,goal,smooth(.0,.322,f));
    const tangent=atan2(x-b.center.x,z-b.center.z);
    const height=smooth(.138,.41,f)*smooth(.889,.673,f);
    const open=smooth(.057,.229,f)*smooth(.984,.857,f);
    const flare=pulse(f,.694,.83,.887,.972);
    const surface=level(z);
    const y=surface-2.813*b.mesh.scale+b.mesh.scale*3.66*open+height*(2.12+.481*sin(f*PI))+.036*open*sin(b.beat);
    const lift=atan2(y-b.center.y,Math.max(.011,hypot(x-b.center.x,z-b.center.z)));
    b.yaw=turn(b.yaw,tangent,5.67,dt);
    b.pitch=damp(b.pitch,-clamp(.47*lift,-.171,.298)-.267*flare,8.13,dt);
    b.bank=damp(b.bank,.249*open*clamp(wrap(tangent-b.yaw),-.677,.677),6.81,dt);
    b.center.set(x,y,z);b.open=open;b.flare=flare;
    b.coast=.718*pulse(f,.379,.505,.587,.694);b.beat+=dt*TAU*(2.28+.37*flare);
    if(t>b.splashAt&&height<.08){
       this.stream?.splash(x,z,t,.423+.414*open);b.splashAt=t+.182
    }
    if(height<.14)this.stream?.u.swimmers.value[2]?.set(x,z,sin(b.yaw),cos(b.yaw));
    if(f===1){
       b.launch=null;b.clock=0;b.delay=5.273;b.bank=b.pitch=0;
       b.rest=21.99+b.rng()*21.384;b.age=0;b.line=.19+b.rng()*.29;
       b.open=b.coast=b.flare=0
    }
 }
 swanFrame(b,dt,t,pos){
    if(b.launch){this.liftSwan(b,t,dt);return}
    if(b.dive<0&&b.age>2.54&&(b.age>b.rest||flat(pos,b.center)<2.491&&abs(pos.y-b.center.y)<3.21)){
       const start=b.center,span=27.61+12.36*b.rng(),phase=b.rng()*TAU;
       let clear=true;
       for(let i=1;i<=24;i++){
          const f=i/24,z=start.z+f*span;
          const x=mix(start.x,channel(z,b.valley)+bedW(z,b.valley)*(.137+.099*sin(f*4.77+phase)),smooth(.0,.322,f));
          if(bedW(z,b.valley)<3.4||abs(level(z-1)-level(z+1))>.32||bank(x,z)>-1.67||(this.w.index?.height(x,z)??level(z))>level(z)+.14){clear=false;break}
       }
       if(clear){
          b.launch={x:start.x,z:start.z,span,phase,t:0,duration:5.33+span*.047};
          this.stream?.splash(start.x,start.z,t,.519);
          this.liftSwan(b,t,dt);return
       }
       b.age=.083;b.rest=8.716
    }
    this.swim(b,dt,t,pos)
 }
 swim(b,dt,t,p){
    const pos=b.center,sw=b.species==='swan';
    b.age+=dt;b.clock+=dt;
    const near=flat(pos,p)<2.412;
    let z=pos.z;
    // Stay in the pool. Turn before the lip of the next cascade.
    const sign=b.swimSign||1;
    if(abs(level(z+2.13*sign)-level(z))>.24||bedW(z+1.94*sign,b.valley)<1.66)b.swimSign=-sign;
    let delta=1.21*(b.swimSign||1),x0=channel(z+delta,b.valley)+bedW(z+delta,b.valley)*b.line+.461*sin(t*.171+b.heading);
    if(sw){
       x0+=.981*sin(.126*t+b.heading);
       for(const other of this.pair)if(other.active&&flat(other.center,pos)<2.38)
           x0+=Math.sign(pos.x-other.center.x)*.968*(2.38-flat(other.center,pos))
    }
    const dir=atan2(x0-pos.x,delta);
    const goal=near?angle(dir,atan2(pos.x-p.x,pos.z-p.z),.416):dir;
    b.yaw=turn(b.yaw,goal,sw?.918:1.731,dt);
    const v=(near?.831:b.paddle)*(.94+.107*cos(3.741*t+b.phase))*(1.-b.dip*.78);
    pos.x+=dt*v*sin(b.yaw);pos.z+=dt*v*cos(b.yaw);
    // Stay in the deep channel even through the tight bends.
    const width=max(.27,bedW(pos.z,b.valley)-1.071),mid=channel(pos.z,b.valley);
    pos.x=clamp(pos.x,mid-width,mid+width);
    pos.y=level(pos.z)-(sw?2.813:2.882)*b.mesh.scale+.005*sin(2.472*t+b.phase)+.0041*cos(3.636*t);
    b.pitch=.018*sin(t*3.819+b.phase);b.bank=.023*cos(t*3.398+b.phase)-.083*wrap(dir-b.yaw);
    if(b.clock>b.delay&&b.dive<0&&!near)b.dive=0;
    if(b.dive>=0){
       b.dive+=dt;
       b.dip=pulse(b.dive,.047,1.23,2.212,3.056);
       if(b.dive>=3.402){b.dive=-1;b.dip=0;b.clock=0;b.delay=4.851+b.rng()*6.841}
    }
    if(t>b.splashAt&&flat(p,pos)<21){
       b.splashAt=t+.729+.138*b.rng();
       this.stream?.splash(pos.x-.13*sin(b.yaw),pos.z-.13*cos(b.yaw),t,.219)
    }
    const slot=this.stream?.u?.swimmers?.value?.[sw?2:this.pair.indexOf(b)];
    if(slot)slot.set(pos.x,pos.z,sin(b.yaw),cos(b.yaw))
 }
 feeding(b,t){
    if(b.dive>=0){
       const tip=b.mesh.point(b.mesh.tip,b.tip);
       if(tip.y<level(tip.z)+.008&&!b.hit){
           this.stream?.splash(tip.x,tip.z,t,b.fish?.526:.24);b.hit=true
       }
    }
    if(!b.fish)return;
    b.showFish=b.dive>.849&&b.dive<2.091&&b.hasFish&&b.hit;
    if(b.showFish){
       const fish=b.fish,m=b.mesh,latch=m.latch;
       m.point(m.mouth,fish.position);
       m.holdQ.setFromRotationMatrix(m.rig.arm[m.rig.idx.Skull]);
       fish.rotation.set(.072*sin(41.*t),.119*sin(t*19)-latch*1.493,.084*sin(31.31*t),'YXZ');
       fish.quaternion.premultiply(m.holdQ).premultiply(m.mesh.quaternion);
       fish.userData.fin.rotation.y=.595*sin(37.772*t);
       fish.scale.setScalar(m.fishSize)
    }
 }
 markWaders(){
    const u=this.w.uniforms?.waders?.value;
    if(!u)return;
    for(let i=0;i<this.herons.length;i++){
       const a=this.herons[i],p=a.center;
       let side=a.site?.side||1;
       if(a.travel&&a.travel.elapsed>.5*a.travel.duration)side=a.travel.stop.side;
       u[i].set(p.x,p.y,p.z,a.active?side*smooth(.82,.13,a.open):0)
    }
 }
 frame(dt,t,cam){
    this.time=t;
    const pos=cam.position;
    if(t-this.check>2.185||flat(this.last,pos)>7.391)this.census(pos,t);
    if(this.stream?.u.swimmers)for(const a of this.stream.u.swimmers.value)a.set(1e6,1e6,0,0);
    for(const b of this.pair)if(b.active)this.swim(b,dt,t,pos);
    if(this.swan?.active)this.swanFrame(this.swan,dt,t,pos);
    for(const b of this.herons)if(b.active)this.wade(b,dt,t,pos);
    this.markWaders();
    this.flock.update(t,dt,pos,this.spawn,this.w);
    for(const b of this.list){
      if(!b.active){b.mesh.mesh.visible=false;if(b.fish)b.fish.visible=false;continue}
      b.mesh.pose(b,t);
      if(b.role!=='migration')this.feeding(b,t);
      b.target.copy(b.center);
      const ahead=(b.species==='swan'?.073:b.species==='goose'?.028:.037)*(1-b.open);
      b.target.x+=sin(b.yaw)*ahead;b.target.z+=cos(b.yaw)*ahead;
      b.target.y+=mix(b.off,.01,b.open)
    }
 }
 prepare(cam,height,t,force){
    const scale=height/(2*tan(cam.fov*PI/360));
    let tris=0;
    if(this.beads)this.beads.mesh.count=0;
    for(const b of this.list){
      if(!b.active)continue;
      const d=cam.position.distanceTo(b.target);
      const diameter=b.size*(1.+1.556*b.open),px=diameter*scale/max(.123,d);
      const q=b.screen||(b.screen=v3());
      q.copy(b.target).project(cam);
      b.dist=d;b.pixels=px;
      const w=px*1.43/height;
      const seen=q.z<1&&q.z>0&&abs(q.x)<1.+w/cam.aspect&&abs(q.y)<1.+w;
      const live=seen?min(this.w.aerial?132:1e5,px):0;
      b.mesh.level(live,force&&seen&&px>63);
      b.lod=b.mesh.lod;
      if(b.fish)b.fish.visible=seen&&b.showFish&&px>105;
      if(seen&&px>124&&b.dive>0&&b.open<.08&&!this.w.aerial&&!(this.w.uniforms.infrared?.value>.5)){
         const age=b.dive-(b.species==='heron'?.881:2.289);
         if(age>=0&&age<.972)(this.beads||(this.beads=new RiverBeads(this.scene,this.w))).emit(b)
      }
      if(b.mesh.mesh.visible)tris+=b.mesh.mesh.geometry.index.count/3
    }
    this.beads?.finish();
    return tris
 }
}
function asinSafe(x){return Math.asin(clamp(x,-1,1))}
