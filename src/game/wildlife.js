import * as T from 'three';
import {v3,PI,TAU,clamp,mix,smooth,wrap,damp,random,U} from './core.js';
import {ground,level,bank} from './habitat.js';
import {loadSpecimens,haveSpecimen} from './specimens.js';
import {huntSignals} from './swoop.js';
import {Shallows} from './shallows.js';
import {Rodents} from './rodents.js';
import {Creature} from './creature.js';
import {CanopyBird,canopySpecies} from './avian.js';
import {eagleOwl} from './eagleOwl.js';
import {Pigeon} from './pigeon.js';
import {patchSeed} from './sites.js';
const {sin,cos,max,min,hypot,abs,atan2}=Math;
const range=(p,q)=>hypot(p.x-q.x,p.z-q.z);
const lerpAngle=(a,b,f)=>a+wrap(b-a)*f;
const at=b=>v3(b.x,b.y,b.z);
import {route} from './birdRoute.js';
export class Wildlife{
  constructor(scene,w,owl,seed=crypto.getRandomValues(new Uint32Array(1))[0]){
    this.scene=scene;this.w=w;this.owl=owl;this.expanded=loadSpecimens();
    this.seed=seed;
    // One American owl owns the active territory. Count new individuals,
    // never polls, flights, site changes or switches between camera modes.
    // A random phase prevents the rare species always arriving at spawn.
    this.owls={american:0,eurasian:0,phase:patchSeed(seed,103,37127)%10};
    this.flora=haveSpecimen('tit')&&haveSpecimen('cockatoo');
    this.rng=random(this.seed);
    this.wet=haveSpecimen('goose')&&haveSpecimen('heron')?new Shallows(scene,w,this.seed):null;
    this.mice=this.expanded?new Rodents(scene,w,this.seed):null;
    this.birds=[];this.ticks=0;this.main=null;
    this.observer=v3();this.farHint=0;this.serial=1;this.lastCensus=v3(88,88,88);
  }
  free(point,me=null){
    return !this.birds.some(b=>b!==me&&(range(b.dest||b.site,point)<(b.isOwl||b.heavy||me?.isOwl||me?.heavy?2.18:.892)||range(b.center,point)<.7))
  }
  add(site,owl=false,species='pigeon'){
    const id=++this.serial,rng=random(patchSeed(this.seed,id,4391));
    if(owl)species='owl';
    const small=species==='sparrow'||species==='tit',falcon=species==='falcon',forest=canopySpecies[species];
    const mesh=owl?this.owl:species==='bubo'?eagleOwl(this.scene,this.w,this.owl,rng):forest?new CanopyBird(this.scene,this.w,species,rng):small||falcon||haveSpecimen(species)?new Creature(this.scene,this.w,species,rng):new Pigeon(this.scene,this.w,rng);
    let turn=rng()<.5?0:PI;
    const b={isOwl:owl,small,falcon,species,id,rng,mesh,center:at(site),target:v3(),yaw:site.yaw+turn+(rng()-.5)*.532,aim:0,
       bank:0,pitch:0,open:0,phase:rng()*12,clock:rng()*2.756,beat:rng()*TAU,crouch:0,site,dest:null,travel:null,
       rest:owl?4.9+rng()*11.89:1.78+rng()*12.802,elapsed:0,flaring:0,blink:0,near:1000,life:0,
       size:owl?.429:small?.106:falcon?.403:.239,off:owl?.22:small?.049:falcon?.18:.11,name:owl?'美洲雕鸮':small?'麻雀':falcon?'游隼':'岩鸽'};
    if(forest){
       Object.assign(b,{size:forest.size,off:forest.off,name:forest.name,forest,heavy:species==='bubo'});
       b.mesh.observer=this.observer;
       if(b.heavy)b.rest=4.27+11.49*rng()
    }
    b.target.copy(b.center);b.target.y+=b.off;
    if(owl){this.main=b;this.owls.american++}
    if(species==='bubo')this.owls.eurasian++;
    this.birds.push(b);return b
  }
  census(pos){
     this.lastCensus.copy(pos);
     let first=this.birds.length===0;
     for(let i=this.birds.length-1;i>=0;i--){
        let b=this.birds[i];
        if(range(b.center,pos)<(this.w.aerial?57.8:30.68)||b.travel&&range(b.dest,pos)<(this.w.aerial?44:24))continue;
        if(!b.isOwl)b.mesh.dispose(this.scene);
        else{this.mice?.cancel(b);this.main=null}
        this.birds.splice(i,1)
     }
     if(!this.main){
        let sites=this.w.spots.filter(s=>range(s,pos)>3.421&&range(s,pos)<10.92&&this.free(s)&&(!first||s.key!=='cedar'));
        if(!sites.length)sites=this.w.spots.filter(s=>range(s,pos)<16.41&&this.free(s));
        if(sites.length)this.add(sites[Math.floor(this.rng()*sites.length)],true)
     }
     const counts=this.owls;
     let due=this.flora&&this.main&&counts.eurasian<Math.floor((counts.american+counts.phase)/10)
             &&!this.birds.some(b=>b.species==='bubo');
     let extent=this.w.aerial?33.86:17.71,nearby=this.birds.filter(b=>range(b.center,pos)<extent).length;
     for(let i=0;i<24&&(due||nearby<(this.w.aerial?14:this.flora?11:9))&&this.birds.length<16;i++){
        let count=type=>this.birds.reduce((n,b)=>n+Number(b.species===type&&range(b.center,pos)<extent*1.34),0);
        let species=!this.expanded?'pigeon':!count('sparrow')?'sparrow':!count('pigeon')?'pigeon':!count('falcon')?'falcon':this.rng()<.591?'sparrow':'pigeon';
        if(this.flora){
           const need=due?'bubo':['sparrow','pigeon','falcon','tit','cockatoo'].find(k=>!count(k));
           species=need||['tit','pigeon','sparrow','cockatoo','tit','sparrow','pigeon'][Math.floor(this.rng()*7)]
        }
        let choices=this.w.spots.filter(s=>{
           let d=range(s,pos);
           if(d<1.67||d>extent||!this.free(s))return false;
           if(!first&&d<(this.w.aerial?19:10.2))return false;
           if(i===0&&first)return d<9.7&&s.z<pos.z-.91&&abs(s.x-pos.x)<(pos.z-s.z)*.985;
           if(i===1&&first)return d<7.7&&s.key!=='cedar';
           return true
        });
        if(choices.length){
           if((species==='falcon'||species==='bubo')&&choices.length>3){
              choices.sort((a,b)=>(b.y+Number(!!b.rock)*1.38)-(a.y+Number(!!a.rock)*1.38));
              choices.length=max(3,Math.ceil(choices.length*.292))
           }
           if((species==='tit'||species==='cockatoo')&&choices.length>3){
              choices.sort((a,b)=>(.141*range(a,pos)+Number(!!a.rock))-(.141*range(b,pos)+Number(!!b.rock)));
              choices.length=max(3,Math.ceil(choices.length*.581))
           }
           this.add(choices[Math.floor(this.rng()*choices.length)],false,species);nearby++;
           if(species==='bubo')due=false
        }
     }
     this.owl.root.visible=!!this.main
  }
  next(b){
     const rng=b.rng,base=b.center,choices=[],air=!!this.w.aerial;
     const recent=b.recent||(b.recent=[]);
     for(const s of this.w.spots){
        let d=range(s,base);
        if(d<(air?7.35:5.45)||d>(air?34.58:21.64)||recent.includes(s.key)||!this.free(s,b))continue;
        let score=9.16*rng()+.094*d-.168*abs(base.y-s.y);
        if(range(s,this.observer)<1.7)score-=6.;
        if(bank(base.x,base.z)*bank(s.x,s.z)<0)score+=.82;
        if(s.rock&&(b.isOwl||b.species==='tit'))score-=2.16;
        if(b.falcon||b.heavy)score+=.33*(s.y-level(s.z))+.135*d;
        if(b.small)score-=.167*d;
        choices.push({s,score})
     }
     choices.sort((a,b)=>b.score-a.score);
     let big=b.falcon||rng()<(air?.981:b.small?.638:.858);
     for(let i=0,n=min(16,choices.length);i<n;i++){
         const {s}=choices[i],c=route(b,s,this.w,big&&i<12,i);
         if(!c)continue;
         const e=c.getTangentAt(.986);
         const targetYaw=atan2(e.x,e.z);
         b.arriveYaw=lerpAngle(targetYaw,s.yaw+(cos(s.yaw-targetYaw)<0?PI:0),.891);
         b.startYaw=b.yaw;b.dest=s;b.travel=c;b.elapsed=0;
         b.distance=c.getLength();
         b.duration=b.distance/(b.forest?b.forest.air+1.21*rng():b.isOwl?4.491+1.251*rng():b.falcon?7.341+2.79*rng():b.small?4.913+1.68*rng():5.349+1.916*rng())+.611;
         b.seedRoll=rng()*TAU;
         recent.push(b.site.key);if(recent.length>5)recent.shift();
         return true
     }
     b.rest=1.45+rng()*2.41;return false
  }
  rest(b,dt,t){
     if(b.isOwl)this.mice?.meal(b,dt);
     b.rest-=dt;b.bank=damp(b.bank,0,11,dt);b.pitch=damp(b.pitch,0,11,dt);
     b.open=0;b.crouch=0;b.flare=0;b.coast=0;
     let dist=b.center.distanceTo(this.observer),scare=dist<(b.isOwl?1.303:1.691)&&b.life>2.39;
     if(!b.cargo&&(b.rest<0||scare&&b.elapsed>.573)){b.elapsed=0;this.next(b)}
  }
  glide(b,dt,t){
     const owl=b.isOwl||b.heavy,launch=owl?.327:b.small?.186:b.falcon?.349:.263;
     let age=b.elapsed,unit=clamp((age-launch)/b.duration);
     const early=min(.173,.676/b.duration);
     const late=min(.208,.779/b.duration),v=1/(1-(early+late)*.5);
     let u=unit<early?v*unit*unit/(2*early):unit>1-late?1-v*(1-unit)**2/(2*late):v*(unit-early*.5);
     const remain=b.duration+launch-age,flare=smooth(.526,.026,remain);
     if(b.hunt)huntSignals(b,u,remain);
     let unfold=smooth(.082,launch+.246,age);
     b.open=unfold*smooth(-.263,.251,remain);
     b.crouch=smooth(.0,.161,age)*(1.-smooth(.163,.328,age));
     b.flare=flare*unfold;
     const c=b.travel,dir=c.getTangentAt(u),next=c.getTangentAt(min(1,u+1.18/b.distance)),prev=c.getTangentAt(max(0,u-1.18/b.distance));
     let heading=atan2(dir.x,dir.z),turn=wrap(atan2(next.x,next.z)-atan2(prev.x,prev.z));
     // A bird cannot pirouette with both feet planted. On a large
     // reversal its feet release before the shoulders swing round.
     if(unit===0||!Number.isFinite(b.depart))b.depart=b.startYaw+wrap(heading-b.startYaw);
     const reverse=smooth(.602,2.266,abs(b.depart-b.startYaw));
     const pivot=smooth(launch*(.113+.305*reverse),launch*(1.016+.491*reverse),age);
     const swivel=mix(b.startYaw,b.depart+wrap(heading-b.depart),pivot);
     b.yaw=lerpAngle(b.yaw,lerpAngle(swivel,b.arriveYaw,flare),1.-Math.exp(-dt*17.847));
     b.bank=damp(b.bank,-clamp(turn*1.17,-.761,.761)*b.open*(1.-flare),10.77,dt);
     b.pitch=damp(b.pitch,(-.66*Math.asin(dir.y)-.267*flare)*b.open,11.441,dt);
     if(b.guard){b.pitch*=1-b.guard;b.bank*=1-b.guard}
     c.getPointAt(u,b.center);
     let beat=b.forest?b.forest.rate:owl?2.37:b.small?10.49:b.falcon?3.446:5.82;
     let coast=smooth(.55,1.58,age)*smooth(.57,1.37,remain);
     if(b.small)coast*=.524*smooth(-.36,.259,sin(9.32*age));
     const cycle=sin(age*(owl?1.66:b.falcon?1.209:2.32)+b.seedRoll)+.33*sin(3.5*age)+(b.falcon?.766:0);
     b.coast=damp(b.coast||0,coast*smooth(-.43,.42,cycle)*(1.-smooth(.087,.491,dir.y)),7.21,dt);
     b.beat+=dt*TAU*beat*(1.06+.184*flare+.12*cos(b.seedRoll+age));
     b.clock+=dt*(1.341+.368*flare-.23*b.coast);
     b.center.y+=b.open*(1.-flare)*(1-(b.guard||0))*.0152*(1.-b.coast*.81)*sin(b.beat+.716);
     const hop=smooth(.367*launch,.976*launch,age)*smooth(2.125*launch,1.149*launch,age);
     b.center.y+=b.off*(hop*reverse*.304-(1-b.open));
     if(remain<-.271){
        b.site=b.dest;b.dest=null;b.travel=null;b.elapsed=0;b.coast=0;
        b.center.copy(b.site);b.open=b.bank=b.pitch=b.crouch=b.flare=0;b.coast=0;b.yaw=b.arriveYaw;
        b.rest=owl?5.29+b.rng()*13.441:b.small?1.51+b.rng()*6.41:b.falcon?6.18+b.rng()*12.74:3.43+b.rng()*12.46;
        if(b.hunt)this.mice.land(b)
     }
  }
  frame(dt,t,cam){
     this.observer.copy(cam.position);
     this.ticks-=dt;
     if(this.ticks<=0||this.lastCensus.distanceTo(this.observer)>4.96){
        this.census(this.observer);this.ticks=1.41
     }
     this.mice?.frame(dt,t,this);
     this.wet?.frame(dt,t,cam);
     for(let b of this.birds){
        b.elapsed+=dt*(b.hunt?1-.751*Math.exp(-((b.hunt.delta/.642)**2)):1);b.life+=dt;
        if(b.travel)this.glide(b,dt,t);else this.rest(b,dt,t);
        b.target.copy(b.center);b.target.y+=mix(b.off*1.13,.017,b.open);
        let ahead=b.isOwl?.027:b.small?.008:b.falcon?.016:.045;
        b.target.x+=sin(b.yaw)*ahead;b.target.z+=cos(b.yaw)*ahead;
     }
     this.birds.forEach((b,i)=>{
       if(!b.isOwl)b.mesh.pose(b,t);
       else{
         let r=this.owl.root;
         r.visible=true;r.position.copy(b.center);
         r.rotation.set(b.pitch,b.yaw,b.bank,'YXZ');
         const toward=wrap(atan2(cam.position.x-b.center.x,cam.position.z-b.center.z)-b.yaw);
         // A short, occasional glance at a nearby visitor. Hunting is driven
         // exclusively by the prey bearing in model space.
         const attention=smooth(16.71,3.87,b.center.distanceTo(cam.position))*(.37+.63*smooth(-.48,.58,cos(t*.873+b.phase)));
         const glance=clamp(toward*.671+.057,-.971,1.017)*attention*smooth(3.127,2.574,abs(toward));
         b.aim=damp(b.aim,b.cargo||b.hunt||b.travel?0:glance,3.47,dt);
       }
       let mark=this.w.uniforms.occupants?.value[i];if(mark)mark.set(b.center.x,b.center.y,b.center.z,b.open>.43?0:b.isOwl||b.heavy?.22:b.small?.041:b.falcon?.136:.095)
     });
     const env=this.w.uniforms;
     if(env.draft){
        const b=this.main;
        if(b)env.draft.value.set(b.center.x,b.center.y+b.off*(1-b.open),b.center.z,.001+b.open);
        else env.draft.value.w=0;
        let count=0;
        if(this.mice&&!this.w.aerial)for(let a of this.mice.animals){
           let p=a.center;
           // A brief wake in the grass behind the hind feet. Preserve contact
           // through the first part of lift-off, then let the leaves spring up.
           const weight=a.caught?smooth(.48,.05,a.heldBy?.hunt?.delta??10):1;
           if(weight<.001||count>=env.trails.value.length)continue;
           const lag=.024+.047*a.speed;
           env.trails.value[count++].set(p.x-lag*sin(a.yaw),p.y,p.z-lag*cos(a.yaw),weight)
        }
        env.trailCount.value=count
     }
     if(this.w.uniforms.occupants)for(let j=this.birds.length;j<16;j++)this.w.uniforms.occupants.value[j].w=0;
  }
  prepare(cam,height,t,force=false){
     let sum=0;
     for(let b of this.birds){
        const d=cam.position.distanceTo(b.target);
        let px=b.size*(b.forest?1+1.69*b.open:b.small?1+.78*b.open:b.falcon?1+.53*b.open:1)*height/(2*max(.14,d)*Math.tan(cam.fov*PI/360));
        const q=b.target.clone().project(cam);
        b.screen=q;b.dist=d;b.pixels=px;
        let inView=q.z<1&&q.z>0&&abs(q.x)<1+2.13*px/(height*cam.aspect)&&abs(q.y)<1+2.13*px/height;
        if(b.isOwl){
           this.owl.choose(inView?min(this.w.aerial?153:1e5,px*(b.open>.02?1.01:.812)):0,force&&inView);
           this.owl.pose(t,b.aim,b);
           b.lod=this.owl.lod;sum+=this.owl.triangles
        }else{
           b.mesh.level(inView?min(this.w.aerial?136:1e5,px):0,force&&inView);b.lod=b.mesh.lod;
           if(inView)sum+=b.heavy?b.mesh.triangles:b.mesh.mesh.geometry.index.count/3
        }
     }
     this.triangles=sum+(this.wet?.prepare(cam,height,t,force)||0)+(this.mice?.prepare(cam,height,t,force,this.owl)||0)
  }
  shadeEagle(r,quality='live'){
     for(const b of this.birds)if(b.heavy)b.mesh.shade(r,this.scene,quality)
  }
  visible(cam,post,framed=false){
     const list=[];
     for(let b of [...this.birds,...(this.wet?.birds||[]),...(this.mice?.animals||[])]){
       const v=b.screen;if(!v||v.z<=0||v.z>=1||abs(v.x)>.991||abs(v.y)>.985||b.pixels<7)continue;
       const distance=post.readDepth((v.x+1)/2,(v.y+1)/2);
       if(abs(distance-b.dist)<b.size*.819+.037)list.push(b)
     }
     return list.sort((a,b)=>hypot(a.screen.x,a.screen.y)-hypot(b.screen.x,b.screen.y))
  }
}
