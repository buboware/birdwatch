import * as T from 'three';
import {TAU,common,clamp,mix,v3,random} from './core.js';
import {level,channel,bank,bedW,ground,surface} from './habitat.js';
const {hypot,abs,cos,sin,max,min}=Math;
const leafVS=`
 uniform float tTime;
 varying vec2 xy;
 varying vec3 P,N,tint;
 void main(){
    xy=uv;P=position;N=normal;
    #ifdef USE_INSTANCING
    P=(instanceMatrix*vec4(P,1.)).xyz;
    N=normalize(mat3(instanceMatrix)*normal);
    tint=instanceColor;
    #else
    tint=color;
    #endif
    float w=sin(P.x*1.066+P.z*.532+1.42*tTime)+.29*sin(tTime*2.695+P.z*4.56+P.y*2.97);
    P.xz+=vec2(.017,.023)*w*clamp(P.y*.25,0.,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;
const leafFS=common+surface+`
 uniform sampler2D diffuseLeaf,normalLeaf,cutout;
 varying vec2 xy;
 varying vec3 P,N,tint;
 void main(){
   float d=distance(cameraPosition,P);
   float cut=texture2D(cutout,xy).r;
   if(cut<mix(.45,.255,smoothstep(3.,14.,d)))discard;
   vec3 leaf=texture2D(diffuseLeaf,xy).rgb;
   vec3 n=normalize(N),eye=normalize(cameraPosition-P);
   if(dot(n,eye)<0.)n=-n;
   vec3 b=texture2D(normalLeaf,xy).rgb-.5;
   n=normalize(n+vec3(b.x,b.y,b.z-.41)*.49);
   float f=pow(sat(dot(-eye,sun)),3.);
   float light=sunMask(P,1.);
   float floor=smoothstep(-.08,3.27,P.y);
   float trans=sat(-dot(n,sun));
   float lum=sat(dot(n,sun));
   float top=smoothstep(3.,11.,P.y);
   vec3 albedo=leaf*leaf*tint;
   vec3 indirect=skylight*(.73+.41*n.y)*vec3(.65,.78,.499)+fill*.56;
   vec3 direct=sunlight*sunLux*(.29+2.62*max(light,top*.36))*(lum+trans*(.77+1.09*f)+.19);
   float fres=p5(1.-sat(dot(n,eye)));
   float wax=pow(sat(dot(reflect(-sun,n),eye)),21.);
   vec3 c=albedo*(indirect+direct)*(.59+.41*floor);
   c+=skylight*.041*fres+sunlight*sunLux*light*wax*.183;
   gl_FragColor=vec4(film(c)+grain(),1.);
 }`;
export function canopy(scene,maps,u,buds,hangers,trunks,tube,rocks){
 const rnd=random(71098),R=(a,b)=>mix(a,b,rnd()),branch=[.62,.66,.43];
 const material=(name,vc=false)=>new T.ShaderMaterial({uniforms:{...u,diffuseLeaf:u['t'+name],cutout:u['t'+name+'A'],normalLeaf:u['t'+name+'N']},side:T.DoubleSide,vertexShader:leafVS,fragmentShader:leafFS,vertexColors:vc});
 const formats=[[.012,.005,.152,.415],[.158,.009,.347,.403],[.356,.004,.49,.371],[.508,.026,.655,.377],[.679,.01,.824,.426],[.009,.618,.193,.997],[.204,.562,.372,.998],[.408,.596,.581,.997]];
 let pt=[],uv=[],tint=[],ind=[],shrub=material('fronds',true);
 function project(){
   if(!pt.length)return;
   let g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pt,3));
   g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(ind);g.computeVertexNormals();let m=new T.Mesh(g,shrub);m.name='Broadleaf canopy';scene.add(m);
   pt=[];tint=[];uv=[];ind=[]
 }
 function frond(a,angle,sz,tilt,brightness){
    const f=formats[Math.floor(rnd()*formats.length)],l=sz*R(.72,1.355),w=l*(f[2]-f[0])/(f[3]-f[1]),xz=cos(tilt)*l,dy=sin(tilt)*l;
    let c=cos(angle),s=sin(angle),roll=R(-.83,.83),i=pt.length/3,weight=R(.151,.552);
    let r=R(.44,.897)*brightness,g=R(.811,1.399)*brightness,b=R(.48,.993)*brightness;
    for(let y=0;y<=2;y++)for(let x=0;x<2;x++){
       let t=y/2,v=w*(x-.5);
       pt.push(a.x+c*xz*t+s*v,a.y+t*dy-weight*l*t*t+v*roll,a.z+s*xz*t-c*v);
       uv.push(mix(f[0],f[2],x),mix(f[3],f[1],t));
       tint.push(r*(.62+.38*t),g*(.62+.38*t),b*(.62+.38*t));
       if(y&&x)ind.push(i-3,i-2,i,i-3,i,i-1);i++
    }
 }
 function attach(P,r=.06){
   let minD=1e6,target;
   for(let [x,z,w]of trunks){
      let d=hypot(P.x-x,P.z-z)-w;
      if(d<minD){minD=d;target=v3(x,P.y-.32-d*.23,z)}
   }
   if(!target||minD<.033)return;
   const mid=target.clone().lerp(P,.51);mid.y+=.19;mid.z+=.126;
   tube([target,mid,P],[r*1.63,r,.31*r],branch,6);
 }
 for(let [x,y,z,s]of buds){
    let d=hypot(x,z),o=v3(x,y,z),local=d<11.5&&y<10.;
    if(d>27||y>15.2)continue;
    if(y<9.17||local)attach(o,min(.131,s*.046));
    let base=R(.19,6.27),total=local?9:5;
    for(let j=0;j<total;j++){
       let a=base+j*2.413,l=s*R(.52,.943),rise=R(-.15,1.71);
       const f=t=>v3(x+l*t*cos(a+.13*t),y+t*rise+.21*sin(t*3.41),z+l*t*sin(a+.13*t));
       tube([o,f(.52),f(1)],[.027*s,.013*s,.002],branch,local?6:4);
       let count=local?12:7;
       for(let h=0;h<count;h++){
          let t=.087+.903*h/(count-1),b=a+(h%2?-1:1)*R(.24,1.19);
          let pos=f(t);
          if(local&&h%3===0){
             let k=s*R(.193,.39),mid=pos.clone().add(v3(cos(b)*k,.19,sin(b)*k));
             tube([pos,mid],[.013,.002],branch,4);
             for(let i=1;i<6;i++)frond(pos.clone().lerp(mid,i*.195),b+(i%2?-1:1)*.86,s*R(.083,.181),R(-.17,1.14),.86+t*.24)
          }
          frond(pos,b,s*(local?R(.115,.231):R(.221,.391)),R(-.381,1.1),.69+.62*t)
       }
    }
    if(pt.length>159000)project()
 }
 for(let h of hangers){
    if(h.y<8.4&&hypot(h.x,h.z)<11.49)attach(h,.041);
    for(let j=0;j<7;j++)frond(h,j*2.471,.27,R(-1.14,.89),1.)
 }
 project();
 function instanced(name,set,where){
    let mat=material(name);
    const temp=new T.Object3D(),col=new T.Color();
    for(let i=0;i<set.length;i++){
       let f=set[i],g=new T.BufferGeometry(),list=where.filter((p,j)=>j%set.length===i);if(!list.length)continue;
       g.setAttribute('position',new T.BufferAttribute(f.p,3));g.setAttribute('normal',new T.BufferAttribute(f.n,3));g.setAttribute('uv',new T.BufferAttribute(f.uv,2));g.setIndex(new T.BufferAttribute(f.idx,1));
       let m=new T.InstancedMesh(g,mat,list.length);
       for(let j=0;j<list.length;j++){
          let [x,y,z,w]=list[j];
          temp.position.set(x,y,z);temp.scale.setScalar(w);temp.rotation.set(R(-.22,.22),rnd()*TAU,R(-.29,.29),'YXZ');temp.updateMatrix();
          m.setMatrixAt(j,temp.matrix);col.setRGB(R(.49,.778),R(.853,1.26),R(.45,.83));m.setColorAt(j,col)
       }
       m.name='Streamside '+name;scene.add(m)
    }
 }
 let brook=[],buds2=[];
 for(let i=0;i<54;i++){
    let z=R(-12.79,9.31),x=channel(z)+(i%2?1:-1)*(bedW(z)+R(.26,1.63));
    if(hypot(x,z)<1.42)continue;
    for(let k=0;k<3;k++){
       let a=x+R(-.185,.185),b=z+R(-.185,.185);
       brook.push([a,ground(a,b)-.026,b,R(.489,1.52)])
    }
 }
 for(let b of rocks){
    if(hypot(b.x,b.z)>10.31||b.r<.201||b.high<level(b.z)+.084)continue;
    let count=Math.floor(183*b.r*b.r);
    for(let j=0;j<count;j++){
       let angle=R(0,TAU),amp=R(.04,.61),x=b.x+b.r*amp*cos(angle),z=b.z+b.r*amp*sin(angle);
       let y=b.y+b.h*Math.pow(1-amp*amp,.54)-.024;
       buds2.push([x,y,z,R(1.16,2.92)])
    }
 }
 for(let j=0;j<231;j++){
    let x=R(-.509,.542),y=1.425+.135*max(0,x-.284)-.124*max(0,-x-.212),z=.27*x;
    if(abs(x)<.17)continue;
    buds2.push([x,y-.012+R(-.008,.003),z+R(-.024,.033),R(.53,1.08)])
 }
 instanced('plants',maps.plants,brook);instanced('cushion',maps.cushion,buds2)
}
