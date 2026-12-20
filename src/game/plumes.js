import * as T from 'three';
import {U,PI,smooth,wrap,clamp,damp} from './core.js';
const {sin,cos,hypot,exp,abs,max,min}=Math;

// Normalized signed shorts. The first three components are twice the quill vector
// in metres, so the same material model works for both source-unit conventions.
export function featherAttribute(g,grids,unit,pigeon=false) {
   const pos=g.attributes.position.array,data=new Int16Array(pos.length/3*4);
   const encode=x=>Math.round(clamp(x,-1,1)*32767);
   let off=0;
   for(const [num,rows,cols,,,kind]of grids){
      const span=rows*cols;
      const soft=pigeon?[1,2,4,5,15,16,17,18].includes(kind):[1,2,8,9,10].includes(kind);
      if(!soft){off+=num*span;continue}
      for(let k=0;k<num;k++,off+=span){
         let root=off*3,end=root+(rows-1)*cols*3,last=(cols-1)*3;
         let x=(pos[end]+pos[end+last]-pos[root]-pos[root+last])*unit;
         let y=(pos[end+1]+pos[end+last+1]-pos[root+1]-pos[root+last+1])*unit;
         let z=(pos[end+2]+pos[end+last+2]-pos[root+2]-pos[root+last+2])*unit;
         let a=encode(x),b=encode(pigeon?-z:y),c=encode(pigeon?y:z);
         // Derived from the root rather than gl_VertexID, stable as LOD indices change.
         let hash=Math.imul(Math.round(pos[root]*unit*7901),73856093)^Math.imul(Math.round(pos[root+1]*unit*7901),19349663)^Math.imul(Math.round(pos[root+2]*unit*7901),83492791);
         hash=Math.imul(hash^(hash>>>16),0x45d9f3b);
         const tag=((hash^(hash>>>15))&65535)-32768;
         for(let i=off*4,h=i+4*span;i<h;i+=4){data[i]=a;data[i+1]=b;data[i+2]=c;data[i+3]=tag}
      }
   }
   if(off*3!==pos.length)throw new Error('Invalid vane layout');
   g.setAttribute('quill',new T.BufferAttribute(data,4,true))
}

// The flight and roost animation drive a set of damped modes. They advance once per
// simulation step. A shadow pass, reflection and all the tiles of a still read the same pose.
export class FeatherMotion {
 constructor(seed){
    this.u={loft:U(new T.Vector4()),slip:U(new T.Vector4())};
    this.seed=seed;this.t=-1;this.x=[0,0,0,0];this.v=[0,0,0,0];this.prevYaw=0;
 }
 step(t,head,wing,b){
    if(this.t===t)return;
    const init=this.t<0||this.t>t||t-this.t>.32;
    const dt=init?1/60:clamp(t-this.t,.0001,.085);this.t=t;
    let tau=t+this.seed,air=b?.open||0,yaw=b?.yaw||0,bank=b?.bank||0;
    let speed=init?0:clamp(wrap(head-this.prevHead)/dt,-6,6);
    let turn=init?0:clamp(wrap(yaw-this.prevYaw)/dt,-5,5);
    let stroke=init?0:clamp((wing-this.prevWing)/dt,-35.,35.);
    let transient=init?0:clamp((air-this.prevAir)/dt,-4.,4.);
    this.prevYaw=yaw;this.prevHead=head;this.prevWing=wing;this.prevAir=air;
    const p=b?.center,site=(p?.x||0)*.62+(p?.z||0)*.35;
    const breath=.52+.48*sin(t*2.79+this.seed+.31*sin(.92*tau));
    const gust=smooth(-.8,1.22,sin(t*1.09+site)+.416*sin(t*2.71+site*.4));
    let s=(tau%8.71),ruff=smooth(.06,.4,s)*(1.-smooth(.52,1.54,s));
    let flutter=ruff*(.77+.23*cos(17.16*s));
    const reactions=[
      clamp((.054+.082*breath+.113*gust+.641*flutter)*(1.-.71*air)+abs(transient)*.081+.246*(b?.crouch||0)+.225*(b?.flare||0),0,1),
      clamp(.1*gust*cos(site+t*2.38)-speed*.31-turn*.142-bank*.218,-1.,1.),
      clamp(-stroke*.044*air+transient*.034,-1,1),
      clamp(.13*turn-bank*.51+.31*transient,-1,1)
    ];
    const frequencies=[15.4,22.,47.1,18.8],zeta=[.441,.517,.451,.518];
    const n=Math.ceil(dt*155),h=dt/n;
    for(let i=0;i<4;i++){
       if(init){this.x[i]=reactions[i];this.v[i]=0;continue}
       let f=frequencies[i];
       for(let j=0;j<n;j++){
          this.v[i]+=h*(f*f*(reactions[i]-this.x[i])-2*zeta[i]*f*this.v[i]);
          this.x[i]+=this.v[i]*h
       }
    }
    this.u.loft.value.set(this.x[0],this.x[1],this.x[2],this.x[3]);
    this.u.slip.value.set(air,breath,flutter*(1-air),gust)
 }
}
export const plumeGL=`
 attribute vec4 quill;
 uniform vec4 loft,slip;
 // Shared anatomical frame in metres (+Y tailwards, +Z up).
 void bendFeather(inout vec3 p,inout vec3 n,vec2 uv,float face,float hair,float wing,float crest){
    vec3 axis=quill.xyz*.5;
    float L=max(.00009,length(axis));
    vec3 tangent=axis/L;
    float v=uv.y,u=uv.x*2.-1.,signum=quill.w;
    vec3 root=p-axis*v;
    float air=slip.x;
    float longVane=smoothstep(.044,.129,L);
    float phase=dot(root,vec3(22.,41.,52.))+.552*signum;
    float wave=sin(phase+4.06*tTime-.719*v);
    float tremor=sin(3.31*signum+phase*.677+tTime*(7.43+1.36*signum)-v);
    float scuff=sin(phase*.83+13.95*tTime)*slip.z;
    float ruffle=loft.x*(.87+.18*wave+.18*signum)+.157*scuff;
    float lift=.38*ruffle+.026*wave+(.011+.017*slip.w)*tremor;
    lift+=.058*hair+.023*crest+.019;
    lift*=mix(1.,.287,longVane)*mix(1.,.54,air)*(1.+.26*hair);
    float lag=loft.y*(.08+.217*face+.243*crest)+.021*wave+.05*slip.w;
    float torsion=(.033*wave+.044*tremor+.18*ruffle)*u;
    float drag=(.041+.156*air)*(.33+.67*abs(n.y))+.12*scuff;
    vec3 normalAxis=n-tangent*dot(n,tangent);
    vec3 sideways=cross(tangent,n);
    vec3 delta=normalAxis*lift+sideways*(lag+.41*torsion)+vec3(lag*.41,drag,-.019);
    delta*=mix(1.,.29,longVane);
    delta-=tangent*dot(tangent,delta);
    float span=mix(1.,.49,longVane);
    float at=v*v*(1.18-.18*v);
    float bend=dot(delta,delta);
    p+=L*span*at*(delta-.55*at*bend*tangent);
    n=normalize(n-tangent*(dot(n,delta)*span*v*(2.36-.54*v))+.16*torsion*sideways);
    if(wing>.0){
       float w=clamp(abs(p.x)*1.76,.0,1.);
       float torsion=(.049*loft.z+.0036*tremor+.022*loft.w*sign(p.x));
       float twist=at*(.009*wave+.026*signum+.126*loft.z)*longVane;
       p.z+=L*(twist+torsion*at*u)*wing;
       n=normalize(n-2.*tangent*twist*n.z-sideways*(torsion*v));
    }
 }
`;
