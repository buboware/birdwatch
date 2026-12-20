// A versioned exposure contains numbers only. No mesh, pixel, texture,
// per-particle state, encoder buffer or per-frame history is retained.
import * as T from 'three';
import {unzlibSync} from 'fflate';
import {v3} from './core.js';
const kinds=['owl','pigeon','sparrow','falcon','tit','bubo','cockatoo','goose','heron','swan','mouse'];
const bird=['open','beat','coast','flare','crouch'];
const owl=['aim','clock','guard','wingFrame','strike','clench','carry','eat'];
const wet=['dip','call','carry','strideMood'];
const mouse=['alarm','caught','curve','step','speed'];
const look=['pitch','yaw','bank'];
// A tiny phase error becomes visible at the fastest part of a blink. Split
// unbounded phases and divisors into high/low words, keep bounded poses at
// shader precision. The decoder retains support for the first layout.
const precise=new Set(['beat','step','clock','speed']);
const counts={occupants:16,waders:2,trails:12};
const xyz=v=>[v.x,v.y,v.z];
class Pack{
 constructor(){this.values=[]}
 push(...nums){for(let n of nums){n=Number(n??0);if(!Number.isFinite(n))throw Error('Invalid exposure');this.values.push(n)}}
 keys(o,fields){for(let name of fields)precise.has(name)?this.exact(o[name]??0):this.push(o[name])}
 exact(...nums){for(let a of nums){const h=Math.fround(a);this.push(h,a-h)}}
 vec(v){this.push(...v.toArray())}
 build(){
   return new Float32Array(this.values).buffer
 }
}
class Unpack{
 constructor(body,version){
   this.modern=version>=2;
   const raw=unzlibSync(new Uint8Array(body));
   if(raw.length>256*1024||raw.length%4!==0)throw Error('Invalid length');
   this.f=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4);this.i=0
 }
 pop(){const a=this.f[this.i++];if(!Number.isFinite(a))throw Error('Invalid number');return a}
 exact(){return this.pop()+this.pop()}
 count(limit){const n=this.pop();if(n<0||n>limit||Math.trunc(n)!==n)throw Error('Invalid count');return n}
 keys(o,fields){for(let name of fields)o[name]=this.modern&&precise.has(name)?this.exact():this.pop()}
 vec(v){const n=v.isVector3?3:v.isVector2?2:4;v.fromArray(this.f,this.i);this.i+=n;return v}
}
function writeActor(out,b){
 const m=b.mesh,kind=b.species,mo=b.isOwl?m.plumes:m.motion;
 out.push(kinds.indexOf(kind));
 // Keep position precise even several kilometres from the origin.
 out.exact(...xyz(b.center));out.push(b.target.x-b.center.x,b.target.y-b.center.y,b.target.z-b.center.z);
 out.keys(b,look);
 if(!b.isOwl){
    out.push(m.scale);out.exact(m.phase,m.cycle??m.blink);
    out.vec((m.u.tint||m.u.variation).value)
 }
 // Only the output of the feather springs is needed for a still exposure.
 out.vec(mo.u.loft.value);out.vec(mo.u.slip.value);
 if(kind==='mouse'){out.keys(b,mouse);out.push(...b.tail);return}
 out.keys(b,bird);
 if(b.isOwl){
   out.keys(b,owl);
   out.push(+!!b.hunt);
   if(b.hunt){out.push(b.elapsed,b.startYaw);out.keys(b.hunt,['inspect','bearing','tilt','delta'])}
 }else if(kind==='goose'||kind==='heron'||kind==='swan'){
   out.keys(b,wet);out.push(+!!b.stride);
   if(b.stride)for(const leg of b.stride)out.push(leg.y,leg.z);
   out.push(+!!b.showFish+2*(+!!b.hasFish),b.dive)
 }else out.push(+(b.site?.key==='cedar'))
}
function readActor(input,wild,t){
 const k=input.count(kinds.length-1),kind=kinds[k];
 const pos=v3(input.exact(),input.exact(),input.exact()),water=k>=7&&k<=9;
 let b;
 if(kind==='mouse')b=wild.mice.add(pos.x,pos.z);
 else if(water){
    b=wild.wet.list.find(a=>!a.active&&a.species===kind)||wild.wet.spawn(kind,'migration');b.active=true
 }else b=wild.add({x:pos.x,y:pos.y,z:pos.z,yaw:0,key:''},kind==='owl',kind);
 b.center.copy(pos);input.vec(b.target).add(pos);input.keys(b,look);
 const m=b.mesh,mo=b.isOwl?m.plumes:m.motion;
 if(!b.isOwl){
    m.scale=input.pop();m.mesh.scale.setScalar(m.scale);
    m.phase=input.exact();m[kind==='pigeon'&&!m.rig?'blink':'cycle']=input.modern?input.exact():input.pop();
    input.vec((m.u.tint||m.u.variation).value);
    // A legacy dove was authored in metres. Convert its saved object scale
    // and three flock colour controls on read, leaving the record intact.
    if(kind==='pigeon'&&m.rig&&m.scale>.4){
       m.scale*=m.lib.d.scale;m.mesh.scale.setScalar(m.scale);
       const hue=m.u.tint.value,warmth=hue.y*.5,grey=.914+.151*(hue.x-.876)/.259;
       hue.set(1.+.112*warmth,1.-.021*warmth,1.-.143*warmth).multiplyScalar(grey)
    }
 }
 mo.t=t;input.vec(mo.u.loft.value);input.vec(mo.u.slip.value);
 if(kind==='mouse'){
    input.keys(b,mouse);
    for(let i=0;i<b.tail.length;i++)b.tail[i]=input.pop();
    return
 }
 input.keys(b,bird);
 if(b.isOwl){
    input.keys(b,owl);
    if(input.pop()){b.elapsed=input.pop();b.startYaw=input.pop();input.keys(b.hunt={},['inspect','bearing','tilt','delta'])}
    m.root.visible=true;m.root.position.copy(pos);m.root.rotation.set(b.pitch,b.yaw,b.bank,'YXZ')
 }else{
    if(water){
       input.keys(b,wet);
       if(input.pop())b.stride=[{y:input.pop(),z:input.pop()},{y:input.pop(),z:input.pop()}];
       const catchState=input.pop();b.showFish=!!(catchState&1);b.hasFish=!!catchState;b.dive=input.pop()
    }else if(input.pop())b.site.key='cedar';
    m.pose(b,t);
    if(b.showFish&&b.fish){
       b.hit=b.hasFish=true;wild.wet.feeding(b,t)
    }
 }
}
// Preserve the precise set of streamed cells without sorting or parsing
// keys at the shutter. Six four-bit layer masks fit exactly in one Float32.
function grid(out,cells){
 if(!cells.length){out.push(0);return}
 let x=cells[0].i,z=cells[0].j,endX=x,endZ=z;
 for(const c of cells){
   if(c.i<x)x=c.i;if(c.i>endX)endX=c.i;
   if(c.j<z)z=c.j;if(c.j>endZ)endZ=c.j
 }
 const stride=Math.ceil((endX+1-x)/6),h=endZ+1-z;
 if(stride*h>4096)throw Error('Cell window too large');
 const packed=new Uint32Array(stride*h);
 for(const c of cells){
    const d=c.i-x;
    packed[(c.j-z)*stride+Math.floor(d/6)]|=1<<((d%6)*4+(c.lod||0))
 }
 out.push(stride,h,x,z);for(let i=0;i<packed.length;i++)out.values.push(packed[i])
}
function ungrid(input){
 const stride=input.count(256),result=[];if(!stride)return result;
 const h=input.count(512),x=input.pop(),z=input.pop();
 if(stride*h>4096)throw Error('Invalid grid');
 for(let i=0;i<stride*h;i++){
    const cell=input.count(0xffffff);
    for(let bits=cell;bits;bits&=bits-1){
       const bit=31-Math.clz32(bits&-bits);
       result.push([x+(i%stride)*6+(bit>>2),z+Math.floor(i/stride),bit&3])
    }
    if(result.length>4096)throw Error('Cell overflow')
 }
 return result
}
export function expose(l,frame,focus,flight){
 const {world:w,wild,land,air,grass,stream,post}=l,u=w.uniforms;
 const out=new Pack();
 out.exact(...xyz(frame.position),...frame.quaternion.toArray(),frame.fov,frame.near,frame.far);
 out.push(focus,post.u.density.value,flight?0:post.u.optic.value);
 out.vec(post.u.aimPoint.value);out.vec(wild.observer);
 out.push(+!!land.centralObjects[0]?.visible,stream.center,+stream.active,+stream.spray.visible);
 const blocks=flight?air:land.far,tiles=[],grassCells=[];
 grid(out,flight?[]:Array.from(land.chunks.values()));
 for(const b of blocks.blocks.values())if(b.object.visible)tiles.push(b);
 grid(out,tiles);
 for(const m of grass.cells.values())if(m)grassCells.push(m.cell);
 grid(out,grassCells);
 for(let material of grass.mats)out.push(material.uniforms.fieldRange.value);
 // Deterministic flow, foam, spray, dust, wind and atmospheric scattering
 // need only the clock. Preserve the finite impulses made by animals/feet.
 for(let v of [...stream.rings,...stream.u.swimmers.value])out.vec(v);
 out.vec(u.draft.value);out.push(u.trailCount.value);
 for(const key in counts)for(const v of u[key].value)out.vec(v);
 const cast=[...wild.birds,...wild.wet.birds,...wild.mice.animals];
 out.push(cast.length);
 for(const a of cast)writeActor(out,a);
 const body=out.build();
 const people=l.company?.snapshot(frame);
 return {...(people?.length?{people}:{}),v:2,optics:2,riverX:stream.axis,world:w.seed,seed:wild.seed,tick:l.tick(),sun:l.day(),flight,
     width:l.frameW,height:l.frameH,mm:flight?0:Math.round(l.mm),actors:cast.length,body}
}
export function readExposure(l,shot){
 if(![1,2].includes(shot.v)||shot.world!==l.world.seed||!Number.isSafeInteger(shot.tick))throw Error('Unknown world');
 const input=new Unpack(shot.body,shot.v);
 const t=shot.tick/1e6;
 const frame=new T.PerspectiveCamera();
 frame.position.set(input.exact(),input.exact(),input.exact());
 frame.quaternion.set(input.exact(),input.exact(),input.exact(),input.exact()).normalize();
 frame.fov=input.exact();frame.near=input.exact();frame.far=input.exact();frame.aspect=shot.width/shot.height;
 frame.updateProjectionMatrix();frame.updateMatrixWorld();
 const focus=input.pop(),density=input.pop(),optic=input.pop(),aim=input.vec(new T.Vector2()),observer=input.vec(v3());
 const home=input.pop(),river=input.pop(),water=input.pop(),spray=input.pop();
 const chunks=ungrid(input),tiles=ungrid(input),grass=ungrid(input),ranges=Array.from({length:4},()=>input.pop());
 const vectors=n=>Array.from({length:n},()=>input.vec(new T.Vector4()));
 const rings=vectors(6),swimmers=vectors(3),draft=vectors(1)[0],trailCount=input.pop(),env={};
 for(let key in counts)env[key]=vectors(counts[key]);
 function populate(wild){
    wild.observer.copy(observer);wild.owl.root.visible=false;
    const n=input.count(128);
    for(let i=0;i<n;i++)readActor(input,wild,t);
    if(input.i!==input.f.length)throw Error('Unrecognised exposure')
 }
 return {frame,focus,density,optic,aim,home,river,water,spray,t,chunks,tiles,grass,ranges,rings,swimmers,draft,trailCount,env,populate}
}
