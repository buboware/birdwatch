import * as T from 'three';
import {v3,U,common,clamp,mix,rad,wrap} from './core.js';
import {GLSL,surface,ground} from './habitat.js';
import {furHeat} from './thermal.js';
import {bodyShape,kitShape} from './wardrobe.js';
const {sin,cos,sqrt,min,max,abs,hypot}=Math;
const palettes=[0x78815c,0x9b542e,0x39635e,0x51687c,0xaf854b,0x805148,0x737251,0x547372,0x847357,0x585f48,0x5a6b6c,0x946d36];
const skinTones=[0xffffff,0xd9bcb1,0xf5ece9,0xe4ccc5,0xb8896d,0xf0cdb2];
const vs=`
 attribute vec3 tint;
 attribute float sheen,bone;
 uniform mat4 joints[16];
 varying vec3 P,N,L,A;
 varying float finish;
 void main(){
    mat4 joint=joints[int(bone+.5)];
    mat4 basis=modelMatrix*joint;
    vec4 p=basis*vec4(position,1.);
    P=p.xyz;N=normalize(mat3(basis)*normal);L=position;
    A=tint;finish=sheen;
    gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const fs=common+GLSL+surface+furHeat+`
 varying vec3 P,N,L,A;
 varying float finish;
 uniform vec3 shell,skin;
 uniform vec3 hat;
 void main(){
    if(mirrorCut>.5&&P.y<level(P.z)-.03)discard;
    vec3 n=normalize(N),v=normalize(cameraPosition-P);
    float k=floor(finish+.5);
    bool metal=k==2.,lens=k==3.,skinPart=k==6.,matte=k==4.||k==9.||k==5.;
    if(infrared>.5){
       float temp=skinPart?.926:matte?.556:lens?.071:metal?.185:k==1.?.227:.411;
       gl_FragColor=warmBody(n,v,temp,.03*dot(n,sun));return;
    }
    vec3 albedo=A;
    if(k==5.)albedo*=shell*1.77;
    if(skinPart)albedo*=skin;
    float under=length(P.xz-hat.xz),h=hat.y-P.y;
    float hatShadow=(1.-smoothstep(.068,.214,under))*(1.-smoothstep(.05,.31,h))*smoothstep(-.032,.009,h);
    vec3 r=reflect(-v,n);
    float nv=sat(dot(v,n)),fres=pow(1.-nv,3.6);
    float light=sunMask(P+n*.016,1.)*(1.-hatShadow*.9);
    float incidence=max(0.,dot(n,sun)*.862+.138);
    float rough=matte?.71:skinPart?.49:metal?.28:lens?.11:.51;
    float glitter=pow(sat(dot(n,normalize(v+sun))),mix(168.,8.,rough));
    float whorl=texture(density3,L*.97).r;
    if(matte){
       float lod=1.-smoothstep(.001,.005,length(fwidth(L)));
       float fibres=texture(density3,L*11.76).r;
       float warp=sin(1540.*(L.x-L.z)+94.*L.y)*sin(1305.*L.y+85.*L.z);
       albedo*=.881+.236*whorl+(.205*(fibres-.5)+.059*warp)*lod;
    }
    vec3 amb=skylight*(.616+.384*n.y)+fill*(.751-.309*n.y)+vec3(.014,.013,.011);
    vec3 sunBeam=sunlight*sunLux;
    vec3 c=albedo*(amb*(1.-.28*hatShadow)+sunBeam*light*incidence*1.83);
    c+=sunBeam*light*(glitter*(1.-rough)*.295+.121*fres);
    c+=skylight*fres*(matte?.162:.071)*(.49+max(0.,n.y));
    if(metal||lens){
       vec3 env=mix(fill*.28,skylight*(.56+whorl),smoothstep(-.49,.52,r.y));
       float hit=pow(sat(dot(r,sun)),62.);
       if(lens){
          vec3 gain=mix(vec3(.059,.36,.38),vec3(.22,.15,.277),fres);
          c=albedo*.7+(env*.81+vec3(.067,.062,.066))*gain*(.39+fres*2.3);
          c+=sunBeam*hit*light*.94;
       }else c+=env*(.16+.28*fres)+sunBeam*hit*.23*light;
    }
    if(skinPart)c+=albedo*vec3(.085,.025,.012)*max(.0,-dot(n,sun))*fres;
    gl_FragColor=vec4(film(c)+grain(),1.);
 }
`;
const up=v3(0,1,0),one=v3(1,1,1),rot=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
const mat=(joint,p,q,s=one)=>joint.compose(p,q,s);
function limb(joint,p,b,len){
 const d=v3().subVectors(b,p),s=d.length()/len;
 joint.compose(p,new T.Quaternion().setFromUnitVectors(up,d.normalize()),v3(1,s,1))
}
// Two-bone solver. Constrain the plane with a knee/elbow hint so the hinge
// keeps its anatomical direction as the body turns or the view is raised.
function hinge(start,end,pole,a,b){
 const delta=v3().subVectors(end,start),range=delta.length();
 const dir=delta.normalize(),along=clamp((a*a+range*range-b*b)/max(.0001,2*range),0,range);
 const across=sqrt(max(.00002,a*a-along*along));
 const normal=pole.addScaledVector(dir,-pole.dot(dir)).normalize();
 return start.clone().addScaledVector(dir,along).addScaledVector(normal,across)
}
const shadowVS=`
 varying vec3 pt;
 void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    pt=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const shadowFS=common+GLSL+surface+`
 varying vec3 pt;
 uniform vec3 soleL,soleR,waist,crown;
 uniform float infrared;
 float distanceTo(vec2 p,vec2 a,vec2 b){
    vec2 ab=b-a;
    return length(p-a-ab*clamp(dot(p-a,ab)/max(.00001,dot(ab,ab)),0.,1.));
 }
 float contact(vec3 p){
    vec3 d=p-pt;return exp(-64.*dot(d.xz,d.xz)-28.*d.y*d.y);
 }
 vec2 shadow(vec3 p){return p.xz-sun.xz*max(.0,p.y-pt.y)/max(.23,sun.y);}
 void main(){
    if(mirrorCut>.5||infrared>.5||pt.y<level(pt.z)-.056)discard;
    float core=contact(soleL)+contact(soleR);
    vec2 a=shadow(soleL),b=shadow(soleR),c=shadow(waist),d=shadow(crown);
    float leg=min(distanceTo(pt.xz,a,c),distanceTo(pt.xz,b,c));
    float soft=max(1.-smoothstep(.04,.169,leg),1.-smoothstep(.133,.341,distanceTo(pt.xz,c,d)));
    float reach=max(.0,1.-length(waist.xz-pt.xz)*.249);
    float alpha=sat(.59*core+reach*.112+reach*.71*soft*sunMask(pt+vec3(0.,.1,0.),1.));
    if(alpha<.002)discard;
    gl_FragColor=vec4(.024,.034,.031,alpha*.77);
 }`;
const kits=[null,[.148,-.123,.087],[.166,-.124,.096],[.175,-.127,.106],[.122,-.122,.113]];
function absolute(root,v){
 return v.clone().applyQuaternion(root.quaternion).add(root.position)
}
export class Photographer{
 constructor(stage,world,costume){
    this.root=new T.Group();this.root.name='Photographer';this.stage=stage;
    this.bones=Array.from({length:16},()=>new T.Matrix4());
    this.tone=costume;this.tier=-1;
    const u=this.u={...world.uniforms,
      joints:U(this.bones),shell:U(new T.Color(palettes[costume%12])),skin:U(new T.Color(skinTones[costume%6])),
      hat:U(v3()),soleL:U(v3()),soleR:U(v3()),waist:U(v3()),crown:U(v3())};
    this.bodyMaterial=new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs});
    this.head=v3();
    stage.add(this.root)
 }
 dress(tier,tool){
    if(tier===this.tier&&tool===this.tool)return;
    this.tier=tier;this.tool=tool;
    const body=bodyShape(tier),kit=kitShape(tool,tier);
    if(!this.body){
       this.body=new T.Mesh(body,this.bodyMaterial);
       this.toolMesh=new T.Mesh(kit,this.bodyMaterial);
       this.root.add(this.body,this.toolMesh)
    }else{this.body.geometry=body;this.toolMesh.geometry=kit}
 }
 shadow(x,z,y,floor){
    if(!this.shade){
       this.shade=new T.Mesh(new T.PlaneGeometry(5.6,5.6,15,15),new T.ShaderMaterial({
           uniforms:this.u,vertexShader:shadowVS,fragmentShader:shadowFS,
           depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
       }));
       this.shade.frustumCulled=false;this.stage.add(this.shade);
    }
    const s=this.shade;
    if(this.tier===2){s.visible=false;return}
    s.visible=true;
    if(this.shadedAt&&Math.hypot(this.shadedAt.x-x,this.shadedAt.z-z)<.123)return;
    this.shadedAt=v3(x,y,z);
    const at=s.geometry.attributes.position;
    const a=this.u.sun.value;
    for(let j=0,k=0;j<16;j++)for(let i=0;i<16;i++){
       const xx=x+(i-7.5)*.368-a.x*.71,zz=z+(j-7.5)*.368-a.z*.71;
       at.setXYZ(k++,xx,floor(xx,zz)+.013,zz)
    }
    at.needsUpdate=true
 }
 pose(a,time,camera,H,floor=ground,exact=false){
    const [x,y,z,yaw,tilt,low,slot,aim,fly,vx,vz,cycle,off]=a;
    const root=this.root,J=this.bones;
    root.position.set(x,y,z);root.rotation.y=-yaw;
    const distance=camera.position.distanceTo(root.position);
    const span=H/(Math.tan(camera.fov*rad*.5)*max(1,distance));
    const tier=span>=(exact?86:172)?0:span>=(exact?18:40)?1:2;
    this.dress(tier,slot);
    const speed=hypot(vx,vz),walk=clamp(speed/1.9),sprint=clamp((speed-2.4)/2.7);
    const moving=off===0?walk:0,under=off===2;
    const swing=sin(cycle)*moving,shake=cos(2*cycle)*moving;
    const breathe=sin(time*2.7+this.tone)*.004;
    const duck=clamp(low);
    const sway=.024*swing;
    const hipHeight=mix(.955,.49,duck)-.037*walk-.023*shake-.019*sprint;
    const hip=v3(sway,hipHeight,.047+duck*.16);
    const lean=mix(-.057,-.606,duck)-.019*speed+(under?-.325:0);
    const yawSpine=swing*.064+aim*.052;
    mat(J[0],hip,rot(.06*duck,-.093*swing,.044*shake));
    mat(J[1],hip,rot(lean+breathe,yawSpine,-.03*swing));
    const local=(x,y,z)=>v3(x,y,z).applyMatrix4(J[1]);
    const eye=local(0,.749+breathe,-.039);
    const pitch=clamp(tilt*(.63+.25*aim)-(fly?.19:0),-.81,.903);
    const headQ=rot(pitch,0,.02*swing);
    mat(J[2],eye,headQ);
    const face=(x,y,z)=>v3(x,y,z).applyQuaternion(headQ).add(eye);
    this.head.copy(absolute(root,eye));
    this.u.hat.value.copy(absolute(root,face(0,.038,-.033)));
    this.u.waist.value.copy(absolute(root,hip));
    this.u.crown.value.copy(this.head);
    const vxLocal=(vx*cos(yaw)+vz*sin(yaw))/max(.1,speed);
    const vzLocal=(vz*cos(yaw)-vx*sin(yaw))/max(.1,speed);
    this.soles=[];
    for(const side of [-1,1]){
       const id=side<0?3:6;
       const socket=v3(side*.102,0,.015).applyMatrix4(J[0]);
       const ankle=v3(side*(.132+.075*duck),.092,side*.063-.01);
       const stride=moving*(.291+.167*sprint-.136*duck)*side*cos(cycle);
       ankle.x+=stride*vxLocal;
       ankle.z+=stride*vzLocal+duck*(side*.137+.047);
       const loc=absolute(root,ankle);
       const height=a.length>14?a[side<0?13:14]:clamp(floor(loc.x,loc.z)-y,-.163,.196);
       this.soles.push(height);
       const bend=max(0,sin(cycle)*side)*moving;
       if(off){
          ankle.z+=side*.151+(under?.1:.18);ankle.y+=.13+side*.09;
       }else ankle.y+=height+bend*(.119+.19*sprint);
       const knee=hinge(socket,ankle,v3(side*(.23+.44*duck),0,-1),.458,.435);
       limb(J[id],socket,knee,.454);limb(J[id+1],knee,ankle,.432);
       mat(J[id+2],ankle,rot(-.086*bend-.32*(off?1:0),-side*.095+vxLocal*.124,0));
       this.u[side<0?'soleL':'soleR'].value.copy(absolute(root,v3(0,-.09,-.04).applyMatrix4(J[id+2])))
    }
    const up=slot===3?0:aim;
    const gadget=local(.019,.244+.018*shake+.047*duck,-.372+.084*duck);
    gadget.lerp(face(slot===2?.033:slot===4?.036:0,slot===2?-.056:0,-[0,.189,.168,.156,.231][slot]),up);
    const toolQ=rot(mix(slot===3?-1.09:-.287,pitch,up)+.047*swing,0,swing*.031);
    mat(J[13],gadget,toolQ);
    mat(J[14],face(0,0,-.121),headQ);
    if(!fly)J[14].scale(v3(.00001,.00001,.00001));
    for(const side of [-1,1]){
       const id=side<0?9:11;
       const shoulder=local(side*.218,.488,.001);
       let [wx,wy,wz]=kits[slot];
       if(slot===2&&side<0){wx=.118;wy=-.138;wz=-.036}
       const wrist=v3(side*wx,wy,wz).applyMatrix4(J[13]);
       if(side<0&&slot===4){
          wrist.copy(shoulder).add(v3(-.101,-.511+.129*duck,.251*swing-.082+duck*.062));
          mat(J[15],wrist.clone().add(v3(0,-.047,-.016)),rot(.19,0,0))
       }
       const elbow=hinge(shoulder,wrist,v3(side*.586,-1,.251),.31,.285);
       limb(J[id],shoulder,elbow,.312);limb(J[id+1],elbow,wrist,.291);
    }
    if(this.tier!==2)this.shadow(x,z,y,floor);
    else if(this.shade)this.shade.visible=false;
    this.a=a
 }
 record(){return [this.tone,...this.a.slice(0,13),...this.soles].map(k=>Math.round(k*10000)*.0001)}
 dispose(){
    this.root.removeFromParent();this.bodyMaterial.dispose();
    if(this.shade){this.shade.removeFromParent();this.shade.material.dispose();this.shade.geometry.dispose()}
 }
}
export function printVisitors(stage,w,shot,frame,height,t){
 const cast=[];
 for(const record of shot.people||[]){
    const [outfit,...a]=record;
    if(a.length!==15||!record.every(Number.isFinite)||![1,2,3,4].includes(a[6]))continue;
    const visitor=new Photographer(stage,w,outfit);
    visitor.pose(a,t,frame,height,ground,true);
    cast.push(visitor)
 }
 return ()=>{for(const visitor of cast)visitor.dispose()}
}
