import {opening} from './meadow.js';
import {mix,clamp,smooth} from './math.js';
const {sin,cos,abs,hypot,min,max}=Math;
// Keep the narrow upper falls. Below them the water spreads into a meandering
// channel with alternating alluvial shelves and steep outer bends.
export const broad=z=>smooth(3.8,17.9,z);
function channel0(z){
 const creek=-2.46-1.79*sin(z*.315)+.34*sin(z*.707)+smooth(-7.,-13.,z)*smooth(-23.,-16.,z)*1.44+smooth(13.,35.,abs(z))*(4.84*sin(z*.074)+1.267*cos(z*.199));
 if(z<=3.8)return creek;
 const river=-1.43-4.77*cos(.071*(z-8.3))+3.64*sin(.108*(z-10.5))+.96*sin(.163*z+4.3)+1.17*sin(.041*z)
   +smooth(24,55,z)*(-11.96*cos((z-49)*.076)-4.91*sin((z-41)*.042));
 return mix(creek,river,smooth(3.8,16.9,z))
}
function bed0(z){
 const narrow=1.778+.143*sin(z*.639-.9)+.213*cos(z*.39-.4)+.549*smooth(3.06,.31,abs(z+9.54))+.223*sin(z*.182);
 if(z<=3.8)return narrow+smooth(23.,57.,-z)*(.976+.62*cos(.153*z));
 return mix(narrow,7.41+1.814*sin(z*.085-.36)+.889*cos(z*.159+.61)+.376*sin(.411*z),broad(z))
}
function ledge(y){
 const s=y/36.4+.056,n=Math.floor(s);return 1.42*(n+smooth(.844,.888,s-n));
}
// A gently graded water line with pools, riffles and bedrock steps. Positive Z is downstream.
export const level=z=>-.169-.0076*z-.022*sin(z*.21)+.242*smooth(-4.3,-5.71,z)+.633*smooth(-6.96,-7.83,z)
 +2.738*smooth(-11.372,-12.495,z)+.717*smooth(-16.2,-18.13,z)-.374*smooth(4.9,8.46,z)+ledge(-min(z,9.45))+ledge(10.32-min(z,9.45));
// A signed drainage lattice supplies an unlimited set of catchments.
// Channels are world-space splines, independent of camera, tiles and RNG
// state. A shared downstream datum makes both mouths of a fork watertight.
const pitch=142;
const {floor,round}=Math;
const noise1=n=>{const f=sin(n*47.197+1.362)*13187.814;return f-floor(f)};
const groups=new Array(512);
function profile(i){
 const key=i&511,old=groups[key];if(old&&old.i===i)return old;
 const a=noise1(i*13+5),b=noise1(i*13+8),c=noise1(i*13+3),d=noise1(i*13+11);
 const period=223+78*b,span=455+136*c;
 return groups[key]={i,a,b,c,d,period,span,p:i*17.23,
    mean:i*pitch+(a-.5)*17,
    size:2.22+4.6*a,weight:.78+.48*b,
    begin:!i?43:period*c,
    gate:!i?69:i===-1?-287:span*(d-.5),
    duration:186+53*a}
}
function course(z,i,q=profile(i)){
 if(!i)return channel0(z);
 return q.mean+15.83*sin(z*(.0204+.0096*q.c)+q.p+2.8*sin(z*.0057+q.a))
     +10.314*cos(.0491*z+q.p*.71+.973*sin(.024*z+q.p))
     +4.22*sin((.103+.032*q.b)*z-q.p*1.018)+1.48*cos(z*.197+q.p*.271)+.633*sin(.312*z-q.p*.813)
}
function radius(z,i,q=profile(i)){
 if(!i)return bed0(z);
 return max(1.39,q.size+1.542*cos(.057*z+q.p*1.26)+1.103*sin(z*.124+q.p)
        +.316*sin(z*.361+q.p*.594)+.158*cos(z*.52+q.p)+2.326*smooth(.447,.973,sin(.023*z+q.c*19)))
}
export const channel=(z,i=0)=>course(z,i);
export const bedW=(z,i=0)=>radius(z,i);
const beds=new Array(8192);
const ridge=(a,b,k)=>{const d=max(0,k-abs(a-b));return min(a,b)-d*d/(4*k)};
function reach(z,i){
 const key=(round(z*57.48)+Math.imul(i,2654435761))&8191;
 const old=beds[key];if(old&&old.z===z&&old.i===i)return old;
 const q=profile(i),cx=course(z,i,q),bw=radius(z,i,q);
 const main={cx,bw,i,type:0};
 const streams=[main];
 const group=beds[key]={z,i,streams,main,spill:null};
 // Alternate spring-fed tributaries and island-forming side channels.
 // Retreat the width into the hillside at a source instead of clipping it.
 const block=floor((z-q.begin)/q.period),seed=i*721+block*13;
 const phase=(z-q.begin-block*q.period)/q.period;
 const len=!i&&block===-1?1-88/q.period:.591+.228*noise1(seed+7);
 if(phase<len){
    const t=phase/len;
    const fork=i===0&&block===0||noise1(seed+3)<.454;
    const side=noise1(seed+2)<.5?1:-1;
    const swell=fork?sin(Math.PI*t)**1.52:1-smooth(.057,.938,t);
    const gap=(20.74+27.6*noise1(seed+4)+4.96*sin(.134*z+q.p)+1.18*sin(.29*z+q.p))*swell;
    const x=cx+side*gap;
    const w=(1.15+1.14*noise1(seed+9)+.38*cos(z*.133+q.p)+.189*sin(.247*z))*(fork?1.19:.96);
    const active=smooth(.0,fork?.074:.213,t)*smooth(1.,.932,t);
    streams.push({cx:x,bw:w-37*(1-active),i,type:fork?1:2})
 }
 // A tributary across a saddle joins two different valleys. Reversing
 // the lateral direction still preserves the positive-Z downstream axis.
 const n=floor((z-q.gate)/q.span),u=(z-q.gate-n*q.span)/q.duration;
 if(u>=0&&u<1){
    const s=noise1(i*503+n+91),rev=s>.54;
    const t=rev?1-u:u;
    const f=smooth(.012,.988,t),amp=sin(Math.PI*u)**2;
    const x=mix(cx,course(z,i+1),f)+amp*(8.34*sin(z*.083+q.p)+3.51*cos(z*.15+q.p)+1.31*sin(.283*z));
    const w=1.96+1.83*s+.79*sin(z*.097+q.p)+.33*cos(.286*z)+.527*amp;
    const fade=smooth(0,.044,u)*smooth(1,.956,u);
    group.spill={cx:x,bw:w-37*(1-fade),i,type:3}
 }
 return group
}
function systemAt(x,z){
 const a=transect(z),i=round(x/pitch);
 if(a.system?.i===i)return a.system;
 const list=[];
 for(let j=i-1;j<=i+1;j++){
   const g=reach(z,j);
   for(const r of g.streams)list.push(r);
   if(j<=i&&g.spill)list.push(g.spill)
 }
 return a.system={i,list}
}
export function reaches(z,left,right,margin=0){
 const spans=[];
 for(let j=floor((left-margin-102)/pitch);j<=Math.ceil((right+margin+102)/pitch);j++){
    const g=reach(z,j);
    for(const r of g.streams)
       if(r.bw+margin>0&&r.cx+r.bw+margin>=left&&r.cx-r.bw-margin<=right)spans.push(r);
    const r=g.spill;
    if(r&&r.bw+margin>0&&r.cx+r.bw+margin>=left&&r.cx-r.bw-margin<=right)spans.push(r)
 }
 return spans
}
export function nearestReach(x,z,primary=false){
 let best=Infinity,closest;
 const streams=systemAt(x,z).list;
 for(const r of streams){
    if(r.bw<.01||primary&&r.type)continue;
    const b=abs(x-r.cx)-r.bw;
    if(b<best){best=b;closest=r}
 }
 return closest
}
export function followReach(r,z){
 const g=reach(z,r.i);
 const result=r.type===3?g.spill:g.streams[r.type?1:0];
 if(result&&result.bw>.02)return result;
 return nearestReach(r.cx,z,true)
}
function sideDistance(x,z){
 const streams=systemAt(x,z).list;
 let b=1e6;
 for(let j=0;j<streams.length;j++){
    const r=streams[j];
    if(r.i===0&&!r.type)continue;
    const d=abs(x-r.cx)-r.bw;
    if(d<b+.56)b=ridge(b,d,.56)
 }
 return b
}
export function bank(x,z){
 const a=transect(z),main=abs(x-a.cx)-a.bw;
 return ridge(main,sideDistance(x,z),.56)
}
export const slope=(x,z,dx=.26)=>hypot(ground(x+dx,z)-ground(x-dx,z),ground(x,z+dx)-ground(x,z-dx))/(dx*2);
const table=new Array(8192);
export function transect(z){
 const key=(Math.round(z*57.48)&8191),old=table[key];
 if(old&&old.z===z)return old;
 const cx=channel(z),bw=bedW(z),h=level(z);
 const wide=broad(z),elbow=sin(z*.093+.38);
 const ravine=.35+.65*smooth(-.94,.87,sin(-.092*z+.429)+.446*cos(.203*z-.173));
 const bend=sin(z*.317+.75*sin(.134*z));
 const shelf=.93+.66*sin(.244*z+.7)+.425*sin(.876*z+1.15);
 const flood=smooth(7.2,2.19,abs(z));
 const left=1.287+shelf+1.07*(1.-ravine)+.43*bend+flood*1.98+wide*(1.49+1.18*elbow);
 const right=1.683+.727*cos(.246*z-.18)+.382*cos(.953*z)+.69*(1.-ravine)-.54*bend+flood*1.67+wide*(1.93-1.49*elbow);
 const leftGrade=1.-.87*smooth(.59,.98,sin(.121*z-2.84)+.22*sin(.3*z-.54));
 const rightGrade=1.-.91*smooth(.63,.98,cos(.183*z-2.774)+.166*sin(.323*z));
 const riseA=(2.79+2.309*ravine+.942*sin(z*.364-1.13))*leftGrade;
 const riseB=(1.812+2.18*ravine+1.63*cos(z*.282-.35))*rightGrade;
 const upper=2.628+2.848*ravine+1.01*sin(.357*z+.5)+.772*cos(.78*z);
 const oblique=.747*sin(.379*z)+.318*sin(1.149*z);
 return table[key]={cx,bw,h,z,left,right,wide,upper:upper+wide*(1.61+1.09*cos(z*.19)),
     oblique,riseA:riseA*(1.-wide*elbow*.61),riseB:riseB*(1.+wide*elbow*.62),ravine};
}
export function ground(x,z){
 const a=transect(z),dx=x-a.cx,b=abs(dx)-a.bw,water=a.h;
 const db=sideDistance(x,z);
 if(db>=25)return valley(x,z,a,dx,b);
 // Incise a second profile into the existing hills. The smooth lower
 // envelope handles all confluences, without changing the parent datum.
 const n=sin(.542*x+.421*z)+.549*cos(.874*x-.68*z)+.242*sin(1.79*x+1.11*z);
 const micro=.022*sin(1.482*x-1.421*z)*sin(2.14*z)+.017*cos(x*3.32+z*.932)+.012*sin(5.27*z+4.78*x);
 const shore=water-.051+.197*db+.031*sin(3.03*z+1.2*x)+micro;
 let side=shore;
 if(db<0){
    const depth=.391+.442*smooth(.61,4.1,-db)+.057*n+.035*sin(1.711*x+z*1.926);
    side=mix(shore,water-depth+micro,smooth(-.012,-1.048,db))
 }else{
    const elbow=sin(.141*x+.0761*z+1.27*cos(x*.083-z*.044));
    const steep=smooth(-.684,.873,sin(x*.0833-z*.112+.61*cos(.217*z)));
    const edge=db+.212*n-(2.79+1.28*elbow+.57*sin(.334*x+.214*z));
    const lower=water+.247+.124*db+.108*n+micro
       +(1.33+2.461*steep)*smooth(.0,3.82-1.96*steep,edge)
       +(1.21+3.827*steep)*smooth(2.34,9.73-2.63*steep,edge+.374*n);
    side=mix(shore,lower,smooth(.029,1.517,db))
 }
 if(db<.3&&b>3.4)return side;
 const h=valley(x,z,a,dx,b);
 const y=ridge(h,side,.058+.391*smooth(1.4,8,db));
 return mix(y,h,smooth(8.7,25,db))
}
function valley(x,z,a,dx,b){
 const water=a.h;
 const micro=.024*sin(1.482*x-1.421*z)*sin(2.14*z)+.018*cos(x*3.32+z*.932)+.013*sin(5.27*z+4.78*x);
 const gravel=.038*sin(2.71*z+2.47*x)+.037*cos(4.31*x-z*2.119)+micro;
 const shore=water-.052+.193*b+.036*sin(3.03*z+1.2*x)+micro*.9;
 if(b<-.93){
    if(!a.wide)return water-.432+gravel;
    const thalweg=dx/a.bw+.31*sin(.101*z-.59);
    const trough=smooth(.93,4.,-b)*(1.-.54*smooth(.1,.78,abs(thalweg)));
    const bar=smooth(1.,2.74,-b)*smooth(.453,.938,sin(z*.221+x*.109))*smooth(.435,.827,abs(thalweg));
    return water-.432+gravel+a.wide*(-.631*trough+.309*bar)
 }
 let y=shore;
 if(b<.03)y=mix(shore,water-.432+gravel,smooth(-.012,-.93,b));
 if(b>.018){
    const noise=.54*sin(x*.772+z*.273)+.246*sin(x*1.03-z*1.56)+.154*cos(.64*x+z*2.92)+.074*sin(x*3.91-z*1.39);
    const swell=sin(.722*x+.439*z)*cos(.482*z-.217*x)+.228*sin(x*1.578+z*.843);
    const right=dx>0,lip=right?a.right:a.left,step=right?a.riseB:a.riseA;
    const crest=b-lip+.388*noise;
    let lower=water+.303+.112*b+.162*noise+.084*swell+micro;
    lower+=step*smooth(.0,2.39-a.ravine*.963+.36*sin(.47*z+x*.149),crest);
    lower+=a.upper*smooth(2.71+a.oblique,7.453+a.oblique-1.544*a.ravine,crest+noise*.637);
    const outer=smooth(8.53,24.53,b);
    // Shelves above the stream become connected side valleys and ridges.
    const hill=6.39+3.54*sin(.078*x+.054*z+sin(.131*z)*.546)+2.72*cos(.121*x-.096*z)+1.73*cos(.243*z+.15*x)+.847*sin(.423*x-.24*z);
    const ridge=sin(.0621*x-.1236*z+.351*sin(x*.215)+.226*cos(z*.237));
    const spine=sin(x*.046+z*.033+sin(z*.083)*.647)+.46*cos(.073*x-.059*z)+.218*sin(.108*z+.142*x);
    const shoulder=(8.61+3.297*sin(.031*z-.035*x))*smooth(-.632,1.236,spine);
    const summit=water+max(1.1,hill+5.21*smooth(.187,.893,ridge)+1.772*smooth(.01,.88,-ridge))
      +shoulder+smooth(20.,47.,b)*(5.07+4.776*cos(.051*x-.068*z))+.347*swell+.221*noise+micro;
    y=mix(shore,mix(lower,summit,outer),smooth(.018,1.481,b));
    const field=opening(x,z);
    if(field>.001){
       const arc=sin(.269*x+.141*z+.33)+.38*cos(.455*z-.228*x)+.152*sin(.633*x+.31*z);
       const foothill=.506+.41*sin(.145*z+.06*x);
       // Erode one side of the ridge into rolling sunlit terraces.
       let shelf=water+.176+.115*b+smooth(.76,5.24,b)*(.491+.531*arc)+.054*noise+.69*micro;
       shelf+=smooth(4.4,20.3,b)*(1.99+1.84*foothill);
       shelf=mix(shelf,summit-2.59-1.89*foothill+.447*arc,smooth(15.2,35.,b));
       const blend=field*(1.64-.64*field);
       y=mix(y,shelf,blend*smooth(.091,1.33,b))
    }
 }
 let R2=x*x+z*z;
 if(R2<4.84)y=mix(-.012+.011*sin(x*3.13+z*1.66),y,smooth(.724,2.2,Math.sqrt(R2)));
 return y
}
