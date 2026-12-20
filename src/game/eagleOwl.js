import {Owl} from './owl.js';
import {TAU,smooth} from './core.js';

// Keep the same five random draws and the same numeric scale unit as the
// first Bubo bubo records. A saved territory therefore keeps its occupants.
const base=.0577,ratio=1.353;
const pool=new WeakMap();
export function eagleOwl(scene,w,source,rng){
   let available=pool.get(source);
   if(!available)pool.set(source,available=[]);
   const bird=available.pop()||new EagleOwl(w.uniforms,source,available);
   bird.scale=base*(.942+.113*rng());
   bird.phase=231*rng();bird.cycle=2.23+3.27*rng();
   bird.motion.seed=bird.phase;bird.motion.t=-1;
   const warmth=rng()-.5,value=.966+rng()*.082;
   bird.u.tint.value.set(1+.112*warmth,1-.021*warmth,1-.143*warmth).multiplyScalar(value);
   bird.exact=!!source.exact;bird.lod=-1;bird.mesh.visible=true;
   scene.add(bird.root);return bird
}

class EagleOwl extends Owl{
 constructor(light,source,available){
   super(light,source);
   this.kind='bubo';this.available=available;this.motion=this.plumes;
   this.mesh=this.root;this.root.name='Bubo bubo';
   this.baseScale=base;
   this.flightState={};
 }
 pose(b,t){
    this.root.position.copy(b.center);this.root.rotation.set(b.pitch,b.yaw,b.bank,'YXZ');
    this.root.scale.setScalar(ratio*(this.scale/base));
    this.actor=b;this.at=t;
    // Use the saved beat to advance the original 48 fps wing action.
    // This is independent of the film owl's time and does not require
    // writing an extra animation cursor into each personal photograph.
    const age=t+this.phase;
    const state=this.flightState;
    state.center=b.center;state.yaw=b.yaw;state.bank=b.bank;state.open=b.open;
    state.coast=b.coast;state.crouch=b.crouch;state.flare=b.flare;
    state.clock=(b.beat/TAU)*(27.8/48);
    const cycle=age%12.98;
    const scan=smooth(.611,1.07,cycle)*smooth(3.28,2.871,cycle)
        -.819*smooth(4.3,4.731,cycle)*smooth(6.419,6.03,cycle);
    const aim=(.406*scan+.039*Math.sin(2.11*age))*(1.-b.open);
    if(this.lod<0)this.lod=4;
    super.pose(age,aim,state,t)
 }
 level(px,force=false){
    this.root.visible=px>.41||force;
    const before=this.lod;
    if(!force&&px<(before===4?18.7:15.8))this.lod=4;
    else this.choose(px,force);
    if(this.lod!==before&&this.actor)this.selectParts(this.actor.open)
 }
 shade(r,scene,quality){
    if(!this.root.visible)return;
    const side=quality==='sensor'?3072:quality==='cover'?1536:
        this.lod<=1?1024:this.lod===2?512:256;
    this.shadow.setSize(side,side);this.u.texel.value=1/side;
    this.shadowPass(r,scene)
 }
 dispose(scene){
    if(this.root.parent!==scene)return;
    scene.remove(this.root);
    this.actor=null;this.observer=null;this.flightState.center=null;
    this.shadow.dispose();
    if(this.available.length<2)this.available.push(this)
    else{
       this.master.related.delete(this);
       this.depth.dispose();this.mat.dispose();this.glass.dispose();
       // All non-morph attributes and grid indices belong to the master.
       for(let {g,shape} of this.parts){
         g.setIndex(null);
         for(const k in g.attributes)if(!shape||k!=='position')g.deleteAttribute(k);
         g.dispose()
       }
    }
 }
}
