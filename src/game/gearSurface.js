import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {v3,U,common} from './core.js';
export const trim=0x202727,carbon=0x131a1c,rubber=0x151a18,metal=0x687475,brass=0xbd9663,bronze=0x897558,inky=0x070e10;
export const leather=0x423f31,fabric=0x544e3c,stitch=0x8b7656;
const surface=common+`
 varying vec3 N,p,c,localPt;
 varying float finish;
 uniform vec3 keyLight;
 uniform sampler2D viewTex;
 void main(){
   vec3 v=normalize(-p),n=normalize(N);
   if(dot(n,v)<0.)n=-n;
   vec3 r=reflect(-v,n);
   vec3 h=normalize(keyLight+v);
   float fres=pow(1.-sat(dot(n,v)),4.);
   float lam=sat(dot(n,keyLight));
   float ao=.79+.21*smoothstep(-.116,.08,localPt.y);
   vec3 light=(.27+.47*(n.y*.5+.5))*skylight+fill*.46;
   vec3 direct=sunlight*sunLux;
   light+=direct*(.12+.89*lam);
   float rough=.32;float spec=.056;
   vec3 paint=c;
   float grain=hash13(floor(localPt*2800.));
   if(finish>3.5){
     float weave=sin(localPt.x*1150.+localPt.z*830.)*cos(localPt.y*980.);
     paint*=.87+.18*weave+.23*grain;rough=.72;spec=.021;
   }else if(finish>2.5){rough=.053;spec=.63;}
   else if(finish>1.5){rough=.2;spec=.29;}
   else if(finish>.5){rough=.58;spec=.028;paint*=.81+.36*grain;}
   float strip=exp(-abs(r.y-.37)*14.)*.28+exp(-abs(r.x+.61)*22.)*.16;
   vec2 st=vec2(.53,.48)+r.xy*.408;
   vec3 env=texture2D(viewTex,st).rgb;
   env*=env;
   vec3 sheen=skylight*(.23+.64*sat(r.y))+.13*fill+direct*strip;
   vec3 lig=paint*light*ao;
   float edge=pow(1.-abs(dot(v,n)),2.85);
   lig+=(.019+.16*edge)*sunlight*sunLux*(.18+.71*lam)*smoothstep(-.135,.042,localPt.y);
   lig+=(.54*sheen+.48*env)*(spec+.24*fres);
   float highlight=pow(sat(dot(n,h)),2./(rough*rough));
   lig+=direct*highlight*spec*.84;
   lig+=skylight*fres*.11;
   if(finish>2.5&&finish<3.5){
       vec3 coat=mix(vec3(.23,.76,.87),vec3(.56,.287,.94),smoothstep(.22,.86,sat(n.y+.37*n.x+.3)));
       lig=paint*(.19+sat(dot(n,keyLight)))+coat*(env*.54+.17*sheen)*(.47+fres);
       lig+=vec3(.41,.97,1.)*pow(sat(dot(r,normalize(vec3(-.4,.53,.62)))),49.)*.67;
       lig+=vec3(.057,.166,.178)*pow(sat(.58+r.y*.49),3.);
       lig+=vec3(.11,.63,.56)*pow(1.-sat(dot(n,v)),3.);
   }
   gl_FragColor=vec4(film(lig),1.);
 }`;
export function finishMaterial(u,tex){
   return new T.ShaderMaterial({uniforms:{...u,viewTex:U(tex),keyLight:U(v3())},side:T.DoubleSide,
    vertexShader:`attribute vec3 tint;attribute float sheen;varying vec3 N,p,c,localPt;varying float finish;
    void main(){
      localPt=position;c=tint;finish=sheen;
      vec4 pt=modelViewMatrix*vec4(position,1.);
      N=normalMatrix*normal;p=pt.xyz;
      gl_Position=projectionMatrix*pt;
    }`,fragmentShader:surface});
}
const axis=v3(0,1,0),q=new T.Quaternion(),euler=new T.Euler(),vector=v3();
export class Model{
 constructor(mat,third=false){
    this.third=third;
    this.object=new T.Group();this.parts=[];this.mat=mat
 }
 part(g,position,color,finish,rot){
    if(g.index)g=g.toNonIndexed();
    g.deleteAttribute('uv');
    if(rot)g.applyQuaternion(rot.isQuaternion?rot:q.setFromEuler(euler.set(...rot)));
    g.translate(...position);
    let n=g.attributes.position.count,col=new T.Color(color),c=new Float32Array(n*3);
    for(let i=0;i<n;i++)col.toArray(c,i*3);
    g.setAttribute('tint',new T.BufferAttribute(c,3));
    g.setAttribute('sheen',new T.BufferAttribute(new Float32Array(n).fill(finish||0),1));
    this.parts.push(g)
 }
 box(p,s,r,color,finish=0,rot){
    this.part(new RoundedBoxGeometry(...s,r>.006?3:1,r),p,color,finish,rot)
 }
 ball(p,size,color,finish=0,rot,n=16){
    this.part(new T.SphereGeometry(1,n,Math.max(6,n*.615|0)).scale(...size),p,color,finish,rot)
 }
 tube(a,b,r1,r2,color,finish=0,sides=20){
    let u=v3(...a),v=v3(...b),l=u.distanceTo(v);
    q.setFromUnitVectors(axis,vector.subVectors(v,u).normalize());
    this.part(new T.CylinderGeometry(r2,r1,l,sides),u.lerp(v,.5).toArray(),color,finish,q)
 }
 disc(x,y,z,r,d,col,finish=0,n=32,r2=r){
    this.tube([x,y,z-d*.5],[x,y,z+d*.5],r,r2,col,finish,n)
 }
 ring(x,y,z,r,wire,col,finish=0){
    this.part(new T.TorusGeometry(r,wire,7,40),[x,y,z],col,finish)
 }
 rib(x,y,z,r,d,col,count=40,finish=1){
    for(let i=0;i<count;i++){
       let a=i*2*Math.PI/count,u=Math.cos(a),v=Math.sin(a);
       this.part(new T.BoxGeometry(.00173,.00234,d),[x+u*r,y+v*r,z],col,finish,[0,0,a])
    }
 }
 screen(p,w,h,draw,rot=[0,0,0],frame=null){
    if(this.third)return;
    let c=document.createElement('canvas');c.width=768;c.height=Math.round(c.width*h/w);draw(c.getContext('2d'),c.width,c.height);
    let t=new T.CanvasTexture(c);t.anisotropy=4;
    const m=new T.ShaderMaterial({uniforms:{label:U(t),frame:U(frame)},vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     varying vec2 st;uniform sampler2D label,frame;
     void main(){vec4 a=texture2D(label,st);
       vec3 view=${frame?'texture2D(frame,.5+(st-.5)*.498).rgb*.73':'vec3(.0)'};
       gl_FragColor=vec4(mix(view,a.rgb,a.a)+.047*st.y,1.);
     }`});
    let mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);mesh.position.set(...p);mesh.rotation.set(...rot);this.object.add(mesh)
 }
 build(){
    let geo=mergeGeometries(this.parts);this.parts.length=0;
    this.object.add(new T.Mesh(geo,this.mat));return this.object
 }
}
export function glove(m,side,x,y,z,pose){
  // Tapered jacket, knitted cuff and overlapping leather panels at the wrist.
  let s=side,wrist=[x+s*.027,y-.064,z+.039];
  const cuff=[x+s*.061,y-.104,z+.099],far=[x+s*.203,y-.204,z+.239];
  if(!m.third)m.tube(cuff,far,.049,.087,0x323d34,4,18);
  m.tube(wrist,cuff,.038,.041,0x282f29,4,22);
  function at(t){return wrist.map((a,i)=>a+(cuff[i]-a)*t)}
  for(let t of [.19,.23,.31,.81,1.,1.13])m.tube(at(t),at(t+.046),t<.8?.04:.05,t<.8?.04:.052,t===.31?bronze:0x3b4236,4);
  m.ball([x+s*.007,y-.013,z+.009],[.039,.071,.036],leather,4,[-.48,.0,s*.29]);
  m.ball([x+s*.024,y-.007,z+.013],[.022,.048,.032],fabric,4,[-.43,.0,s*.29]);
  const under=pose==='barrel',pad=pose==='radio';
  for(let i=0;i<4;i++){
     let Y=y+.041-i*.0215,x0=x-s*.001,z0=z-.018;
     let start=[x+s*.014,Y-.008,z0+.011],mid=[x0+s*.008,Y+.003,z0-.018],end=[x0-s*(i===3?.024:.036),Y+.006,z0-.034];
     if(under){
        const Z=z-.050+i*.023;
        start=[x-.013,y-.018,Z];mid=[x+.004,y+.018,Z];end=[x+.024,y+.031,Z];
     }
     m.tube(start,mid,.012,.0118,leather,4,11);m.tube(mid,end,.0117,.0106,fabric,4,11);
     m.ball(mid,[.0121,.0125,.0121],fabric,4);m.ball(end,[.0116,.0108,.011],leather,4);
     let k=start.map((v,j)=>v*.32+mid[j]*.68);
     m.tube(k,k.map((v,j)=>v+(mid[j]-k[j])*.15),.0121,.0122,stitch,4,11)
  }
  let a=[x+s*.006,y-.014,z+.033],b=[x-s*.014,y+.009,z+.044],c=[x-s*.035,y+.029,z+.032];
  if(pad){b=[x-s*.024,y+.019,z+.054];c=[x-s*.056,y+.027,z+.055]}
  if(under){a=[x+.048,y-.016,z+.018];b=[x+.076,y+.014,z+.022];c=[x+.082,y+.045,z+.017]}
  m.tube(a,b,.019,.017,fabric,4,15);m.tube(b,c,.0167,.0135,fabric,4,15);
  m.ball(a,[.022,.023,.018],leather,4);m.ball(b,[.0175,.017,.0173],fabric,4);
  m.ball(c,[.013,.015,.014],leather,4,[-.39,0,s*.413]);
  let band=b.map((v,j)=>v*.68+c[j]*.32);
  m.tube(band,band.map((v,j)=>v+(c[j]-v)*.117),.0166,.0169,stitch,4,15)
}
