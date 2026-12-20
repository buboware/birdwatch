import * as T from 'three';
import {clamp,damp,U,PI,TAU,mix,smooth,v3} from './core.js';
import {FeatherMotion} from './plumes.js';
import {fieldVS,fieldFS} from './fieldSkin.js';
import {localLight} from './localShade.js';
import {specimen} from './specimens.js';
const {sin,cos,max,min,exp,abs}=Math;
const euler=new T.Euler(),q=new T.Quaternion(),vec=v3(),zero=v3(),axis=v3();
const side=s=>s<0?'.R':'.L',pad=i=>i<10?'0'+i:String(i);
const blink=(t,cycle)=>smooth(.0,.036,t%cycle)*smooth(.159,.061,t%cycle);

class Rig{
 constructor(lib){
    this.parts=lib.pivots;
    this.arm=Array.from({length:this.parts.length},()=>new T.Matrix4());
    this.dual=new Float32Array(8*56);
    this.idx={};
    this.parts.forEach(({name},k)=>this.idx[name]=k);
 }
 reset(){for(let j=0;j<this.parts.length;j++)this.arm[j].identity()}
 apply(i,r,dx=0,dy=0,dz=0){
    const a=this.arm[i],p=this.parts[i].p;
    a.makeRotationFromQuaternion(r);
    vec.copy(p).applyMatrix4(a);a.setPosition(p.x-vec.x+dx,p.y-vec.y+dy,p.z-vec.z+dz)
 }
 set(name,x,y=0,z=0,dx=0,dy=0,dz=0){
    q.setFromEuler(euler.set(x,y,z,'YXZ'));
    this.apply(this.idx[name],q,dx,dy,dz)
 }
 lid(s,angle,dove=false,falcon=false){
    // Match the oblique hinge on the peregrine's third eyelid in Blender.
    if(falcon)axis.set(0.1882619,s*0.8763190,s*-0.4434213);
    else axis.set(dove?.314:.548,0,-s*(dove?.952:.838));
    q.setFromAxisAngle(axis.normalize(),angle);
    this.apply(this.idx['Lid'+side(s)],q)
 }
 resolve(){
    for(let j=1;j<this.parts.length;j++)this.arm[j].premultiply(this.arm[this.parts[j].parent]);
    // Encode the rigid transforms as dual quaternions. A neck turning
    // through a large arc retains its radius and the feather roots travel
    // on the same curve as the underlying skin.
    const dst=this.dual;
    for(let j=0;j<this.parts.length;j++){
       const m=this.arm[j],e=m.elements,k=j*8;
       q.setFromRotationMatrix(m).normalize();
       const {x,y,z,w}=q,a=e[12]*.5,b=e[13]*.5,c=e[14]*.5;
       dst[k]=x;dst[k+1]=y;dst[k+2]=z;dst[k+3]=w;
       dst[k+4]=a*w+b*z-c*y;dst[k+5]=b*w+c*x-a*z;
       dst[k+6]=c*w+a*y-b*x;dst[k+7]=-a*x-b*y-c*z
    }
 }
}
export class Creature{
 constructor(scene,w,key,rng){
    const lib=this.lib=specimen(key),d=lib.d;
    this.kind=key;
    const rock=key==='pigeon';
    // Keep the six original random draws of a pigeon in their original
    // order so a seed produces the same population and the same routes.
    const dye=rock?[rng(),rng(),rng()]:null;
    this.scale=d.scale*(rock?.909+.141*rng():.942+.113*rng());
    this.rig=new Rig(lib);
    this.phase=rng()*(rock?128:231);this.cycle=rock?2.97+rng()*2.24:2.23+rng()*3.27;
    this.motion=new FeatherMotion(rock?dye[0]*19.84:this.phase);
    this.lod=4;
    const warmth=rock?dye[1]-.5:rng()-.5;
    const value=rock?.914+.151*dye[0]:.966+rng()*.082;
    this.u={...w.uniforms,...this.motion.u,...localLight(),bindPair:U(this.rig.dual),deployment:U(0),clutch:U(0),wetBill:U(0),heronPull:U(0),
       portraitType:U(({heron:1,tit:2,cockatoo:3,bubo:4})[key]||0),
       crestRoot:U(this.rig.idx['Crest.00']??128),
       rodent:U(key==='mouse'?1:0),raptor:U(key==='falcon'?1:0),rockDove:U(rock?1:0),
       tint:U(v3(1.+.112*warmth,1.-.021*warmth,1.-.143*warmth).multiplyScalar(value))};
    this.mesh=new T.Mesh(lib.geometry(4),new T.ShaderMaterial({vertexShader:fieldVS,fragmentShader:fieldFS,side:T.DoubleSide,uniforms:this.u}));
    this.mesh.name=d.name;this.mesh.scale.setScalar(this.scale);
    this.mesh.frustumCulled=true;scene.add(this.mesh);
 }
 level(px,force=false){
    this.mesh.visible=px>.41||force;
    const breakpoints=[287,105,43,17];
    let next=force?0:px>287?0:px>105?1:px>43?2:px>17?3:4;
    if(!force&&abs(next-this.lod)===1&&abs(px/breakpoints[min(this.lod,next)]-1)<.14)next=this.lod;
    const geometry=this.lib.geometry(next);
    if(this.mesh.geometry!==geometry)this.mesh.geometry=geometry;
    this.lod=next
 }
 pose(b,t){
    const f=this.kind==='falcon',dove=this.kind==='pigeon',tt=this.phase+t,air=b.open,coast=b.coast||0;
    const wing=smooth(.024,.926,air),phase=b.beat,flare=b.flare||0;
    const turn=b.bank,beat=cos(phase-.277),rest=1-air;
    const rig=this.rig;
    const shift=tt*(f?1:1.421),scan=shift%6.61;
    const look=dove?.482*sin(tt*.861)+.348*sin(tt*1.446):.71*sin(tt*.727)+.283*cos(tt*1.117);
    const incline=dove?.059*sin(tt*1.673)+.138*cos(tt*.817):.121*sin(shift*1.842);
    const flick=smooth(.168,.319,scan)*smooth(1.321,1.143,scan)-.67*smooth(3.88,4.06,scan)*smooth(4.77,4.54,scan);
    const breathing=sin(tt*(f?3.524:6.259)),nip=tt%(f?12.71:7.48);
    const pick=dove?smooth(.12,.44,tt%8.89)*smooth(.919,.55,tt%8.89):smooth(.42,.621,nip)*smooth(.925,.643,nip);
    let aim=(look+(dove?0:.489)*flick)*(1-air*.907)+turn*.132;
    this.motion.step(t,aim,beat*air*(1-coast),b);
    rig.reset();
    const lean=air*(f?.791:dove?.624:.557)-.172*flare+.153*b.crouch;
    const C=this.lib.pivots[this.rig.idx.Girdle].p;
    const dy=C.y*(1-cos(lean))+C.z*sin(lean)-b.crouch*.594;
    const dz=C.z*(1-cos(lean))-C.y*sin(lean);
    rig.set('Root',lean,0,0,0,dy,dz);
    rig.set('Girdle',-lean*.974);
    rig.set('Breast',.0127*breathing,0,0,0,.059*breathing*rest,.043*breathing);
    const reach=air*(1.-flare),forward=reach*(f?.684:dove?.684:.366);
    const bob=dove?(.12*sin(tt*5.06)+.286*pick)*rest:0;
    const flex=-.423*lean+incline*.285+.141*pick*rest;
    const lift=-.16*pick*rest-bob*.74-(f?.364:dove?.51:.21)*reach;
    const push=.092*pick*rest+forward+bob;
    const nod=-.607*lean+(incline+.276*pick)*rest-b.pitch*.473;
    const roll=-turn*.418+.099*flick*rest;
    rig.set('Nape',flex,.311*aim,-turn*.246,0,lift,push);
    rig.set('Skull',nod,.689*aim,roll);
    if(f && rig.idx['Scapula.Base']!==undefined){
       // Keep the folded mantle on the shoulder as the head turns.
       // At full extension its weights match the dorsal skin exactly.
       const c=.055+.945*smooth(.06,.883,air);
       rig.set('Scapula.Base',flex*c,.311*aim*c,-turn*.246*c,0,lift*c,push*c);
       rig.set('Scapula.Tip',nod*c,.689*aim*c,roll*c)
    }
    rig.set('Mandible',(.162+.047*sin(tt*27.))*pick*rest);
    const eye=blink(tt,this.cycle)*(f?2.301:1.687);
    const sweep=f?smooth(.104,.563,b.pitch)*reach*(.28+.72*coast):0;
    rig.set('Rudder',-(f?.308:.224)*air+.17*flare+rest*(.046*breathing+.097*flick),turn*.196+.041*flick,-turn*.49);
    // The falcon only opens a broad steering fan while loading a turn or flaring.
    // In cruise the inner rectrices overlap, retaining the long taper.
    const fan=f?.021+.008*(1.-coast)+.033*smooth(.165,.83,Math.abs(turn))+.088*flare:.069+.061*flare;
    for(let j=0;j<12;j++)rig.set('Rectrix.'+pad(j),.013*air*sin(tt*6.71+j*.371),-(j-5.5)*air*fan,0);
    for(const s of [-1,1]){
       const suf=side(s),access=air*(.89+.11*wing);
       let stroke=beat+.114*sin(phase*2-.36);
       let dihedral=mix(.064+stroke*(f?.687:.879),.121+.042*sin(tt*2.14),coast)+.239*flare;
       let fold=smooth(.116,.92,sin(phase-.35))*(1.-coast);
       rig.set('Shoulder'+suf,-.037*access,-s*fold*.112*access,s*(dihedral+.084*s*turn)*access+rest*s*.013*breathing);
       rig.set('Elbow'+suf,-.089*sin(phase-.364)*access*(1-coast),s*access*(.088+.291*fold-.177*sweep),
           s*access*(.037+.241*(cos(phase-.614)-beat)*(1-coast)));
       rig.set('Wrist'+suf,-.129*sin(phase-.91)*access*(1-coast),s*access*(.061+.231*fold+.513*sweep),
           s*access*(.073+.42*(cos(phase-.808)-beat)*(1-coast)-.127*fold));
       rig.set('Alula'+suf,.271*flare);
       rig.lid(s,eye,dove,f);
       // The hock folds under the vent before the toes close. A hunting
       // falcon keeps the feet close together beneath its tail coverts.
       const tuck=air*(1.-flare),lock=smooth(.163,.934,tuck);
       const hock=f?.579:dove?.718:.773;
       rig.set('Thigh'+suf,hock*tuck-.382*flare-.146*b.crouch,0,-s*(f?.129:.084)*lock,0,
          (f?.652:dove?.36:.429)*tuck,.107*flare+(f?.265:.184)*tuck);
       rig.set('Tarsus'+suf,(f?1.237:dove?1.09:.976)*tuck-.09*flare);
       rig.set('Digits'+suf,(f?.083:dove?.198:.323)*lock+.134*flare,-s*.062*lock);
    }
    rig.resolve();
    this.u.deployment.value=wing;
    this.u.clutch.value=smooth(.294,.956,air*(1.-flare));
    this.mesh.position.copy(b.center);
    this.mesh.position.y-=air*C.y*this.scale;
    // The moss on the fallen cedar is deeper than the toes of a passerine.
    if(b.small&&b.site?.key==='cedar')this.mesh.position.y+=.0024*rest;
    this.mesh.rotation.set(b.pitch,b.yaw,b.bank,'YXZ')
 }
 mouse(a,t){
    let r=this.rig,phase=a.step||0,run=a.speed||0,T=t+this.phase,alarmed=a.alarm||0;
    const caught=a.caught||0,stir=(1-caught),breath=sin(10.12*T);
    const check=.714*smooth(.22,.431,T%3.71)*smooth(1.38,1.08,T%3.71);
    const inspect=(1-run)*stir;
    r.reset();
    let scan=(.245*sin(4.761*T)+.224*cos(8.13*T))*inspect;
    this.motion.step(t,scan,0,null);
    r.set('Root',-.032*run*cos(phase),0,.036*run*sin(phase),0,run*.094*(1.-cos(phase*2)),0);
    r.set('Lumbar',run*.055*sin(phase*2),.045*sin(phase)*run);
    r.set('Thorax',.028*breath-.083*(check+alarmed)*inspect,-.064*sin(phase)*run);
    r.set('Skull',.137*sin(T*7.882)*inspect+.149*breath*.291-.113*alarmed+.261*caught,scan,-scan*.241);
    r.set('Muzzle',stir*(.046*sin(43.37*T)+.037*breath),.045*sin(37*T)*stir,0,0,.041*sin(31.15*T)*stir,.043*cos(31.15*T)*stir);
    for(let i=0;i<12;i++){
       let counter=i===0?run*(.064*cos(phase)-.11*sin(phase*2)+.053):0;
       let wag=sin(T*(3.21+2.892*run)-i*.511)*(.048+.041*run)+.018*sin(T*7.68-i*.611);
       r.set('Caudal.'+pad(i),((a.tail?.[i]||0)+counter)*stir+(.027*sin(T*4.13-i*.61)-(i<5?.228:.024))*caught,
          wag+stir*(a.curve||0)*(.173-.009*i),0);
    }
    for(const s of [-1,1]){
       let suf=side(s);r.lid(s,1.687*max(blink(T,this.cycle),caught*.86));
       let wiggle=smooth(.41,.55,(T+s*3.49)%2.26)*smooth(.86,.629,(T+s*3.49)%2.26);
       r.set('Pinna'+suf,.16*sin(6.4*T+s)+.27*wiggle-.24*alarmed,s*(.079*cos(11.8*T)+wiggle*.138));
       for(const fore of [true,false]){
          const name=(fore?'Front':'Hind')+suf;
          const k=phase+((s===1)===fore?PI:0),lift=max(0,cos(k))*run;
          r.set(name,.216*sin(k)*run+.196*caught,0,s*.102*caught,0,.084*lift,0);
          r.set('Paw.'+name,.244*run*cos(k)+.176*caught,0,0,0,.194*lift,0);
       }
    }
    r.resolve();
    this.mesh.position.copy(a.center);
    this.mesh.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')
 }
 dispose(scene){scene.remove(this.mesh);this.mesh.material.dispose()}
}
