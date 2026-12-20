import * as T from 'three';
import {waterMesh} from './waterMesh.js';
import {Cascades} from './cascade.js';
import {common,U,v3,clamp,random,smooth} from './core.js';
import {channel,bedW,level,ground,GLSL,surface} from './habitat.js';
const vs=GLSL+`
uniform float tTime;
uniform mat4 reflectVP;
attribute vec4 flow;
attribute vec3 course;
varying vec3 riverInfo;
varying vec3 P;
varying vec4 flowData,mirror;
void main(){
  flowData=flow;P=position;riverInfo=course;
  float w=.005*sin(P.z*13.4-tTime*4.2+P.x*5.86)+.004*sin(P.x*11.3+P.z*8.17-tTime*3.1);
  P.y+=w*(.37+.55*flow.z+.29*flow.x);
  float river=course.y*smoothstep(.024,.46,flow.x);
  float pulse=.014*sin(P.z*2.75-P.x*1.09-2.52*tTime+.64*sin(P.x*2.06+P.z*.51));
  pulse+=.008*sin(P.z*4.18+P.x*1.83-3.39*tTime);
  P.y+=river*pulse;
  float jet=smoothstep(.107,1.142,flow.y);
  float curl=sin(5.36*P.x+.7*sin(P.x*2.13)+tTime*.314)+.539*sin(P.x*12.46-.77*tTime);
  P.y+=jet*(w*3.41-.053+.044*curl);
  P.z+=jet*(-.071+.067*curl);
  mirror=reflectVP*vec4(P.x,P.y,P.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
const fs=common+GLSL+surface+`
uniform sampler2D reflected;
uniform vec4 rings[6],swimmers[3];
uniform float flying;
uniform vec3 bird;
varying vec4 mirror,flowData;
varying vec3 riverInfo;
varying vec3 P;
void main(){
   float dep=clamp(flowData.x*2.28,0.,1.),disturbed=flowData.z;
   vec3 I=P-cameraPosition;
   float d=length(I);I/=d;
   float localX=channel(P.z);
   float parent=1.-smoothstep(9.,25.,abs(P.x-localX));
   vec2 q=vec2(P.x-localX*parent,P.z);
   float river=riverInfo.y;
   float edge=1.-smoothstep(.27,1.941,-riverInfo.x);
   float t=tTime;
   float broadNoise=texture(density3,vec3(q.x*.22,q.y*.103-.044*t,t*.026)).x;
   vec3 detail=vec3(q.x*1.14+.038*broadNoise,q.y*1.7-.58*t,t*.145);
   // Blend two advected noise fields out of phase so the current follows
   // the bank tangent without stretching indefinitely at a river bend.
   float tick=t*.324;
   float a0=fract(tick),a1=fract(tick+.5);
   float push=(1.-parent)*riverInfo.z*.879;
   float w1=mix(texture(density3,detail-vec3((a0-.5)*push,0.,0.)).r,
                texture(density3,detail-vec3((a1-.5)*push,0.,0.)).r,abs(a0*2.-1.));
   float w2=texture(density3,vec3(q.x*.43+1.931,q.y*.913-.29*t,t*.035)).r;
   float w3=texture(density3,vec3(q.x*1.59,q.y*2.55-t*.86,t*.038)).r;
   float fallZ=P.z< -9.?-11.027:P.z<0.?-6.625:8.014;
   float stage=P.z< -9.?1.:P.z<0.?.662:1.227;
   float rimX=abs(q.x);
   vec2 impact=vec2(q.x,P.z-fallZ);
   float ring=abs(fract((q.x+.124*sin(q.x*3.44))/(.733*stage)+.41)-.5)*.733*stage;
   vec2 ringPoint=vec2(ring,impact.y*.714+.22*(broadNoise-.5));
   float range=length(ringPoint);
   float plume=parent*(1.-smoothstep(.084,.842*stage,range))*(1.-smoothstep(.894*stage,1.719*stage,rimX));
   float wavefront=sin(31.41*range-7.81*t+3.51*broadNoise)*plume;
   float a=(.063+disturbed*.113+.163*flowData.w)*mix(1.,.51,smoothstep(6.,16.,d));
   a*=1.-river*(.36-.17*edge);
   vec2 slope=(vec2(w1+.61*w3-1.61*w2,w3+w1*.43-1.43*broadNoise))*a;
   slope+=vec2(sin(10.*q.x+2.*q.y+t*1.36),sin(22.*q.y-6.*t+q.x*4.9))*.006;
   float longWave=cos(P.z*2.75-P.x*1.09-2.52*t+.64*sin(P.x*2.06+P.z*.51));
   float counter=cos(P.z*4.18+P.x*1.83-3.39*t);
   slope+=river*vec2(.018*longWave-.013*counter,-.034*longWave-.025*counter)*(.48+.62*broadNoise);
   slope+=vec2(.114*(w1-.46),.041*wavefront+.151*(w3-.5))*plume;
   float splash=0.;
   for(int i=0;i<6;i++){
     vec2 delta=P.xz-rings[i].xy;
     float age=t-rings[i].z;
     float r=length(delta);
     float front=r-age*.84;
     float amp=(1.-smoothstep(.0,1.56,age))*smoothstep(.0,.052,age)*exp(-abs(front)*10.)*rings[i].w;
     slope+=delta/max(.015,r)*sin(front*62.)*amp*.173;
     splash+=amp*.63;
   }
   float contact=0.;
   for(int i=0;i<3;i++){
      vec2 z=swimmers[i].zw,x=vec2(z.y,-z.x),diff=P.xz-swimmers[i].xy;
      if(i==2)diff*=.641;
      if(dot(diff,diff)>3.85)continue;
      float along=dot(diff,z),across=dot(diff,x);
      float tail=-along+.163;
      float crest=abs(across)-.137-.329*tail;
      float influence=exp(-9.811*abs(crest))*smoothstep(.01,.255,tail)*(1.-smoothstep(.48,1.89,tail));
      slope+=x*(.082*sign(across)*influence*sin(56.7*crest-.141*sin(t*3.08)))+z*(.034*influence);
      splash+=.317*influence;
      contact+=exp(-1.53*(across*across*35.713+along*along*8.779));
   }
   vec3 N=normalize(vec3(slope.x,1.,slope.y+flowData.y*.65));
   vec3 R=reflect(I,N);
   float facing=max(.0,-dot(I,N));
   float fres=.029+.971*p5(1.-facing);
   float light=sunMask(P,1.);
   vec2 uv=mirror.xy/mirror.w*.5+.5;
   uv+=slope*.52+vec2(w1-w3,w1-w2)*.0018;
   float obs=clamp(1.-smoothstep(.47,.54,max(abs(uv.x-.5),abs(uv.y-.5))),0.,1.)*step(0.,mirror.w);
   vec3 env=texture2D(reflected,clamp(uv,.003,.997)).rgb;
   env=mix(film(mix(haze,skylight,.33)*.41),env,obs);
   float pearl=smoothstep(.52,.72,w1*.47+.26*w2+.27*w3);
   vec3 tint=mix(vec3(.155,.354,.323),vec3(.049,.263,.262),dep)*(.91-.41*night);
   tint=mix(tint,mix(vec3(.14,.353,.291),vec3(.025,.176,.179),smoothstep(.205,1.08,flowData.x)),river*(1.-.644*night));
   tint+=skylight*.079*light;
   tint+=vec3(.087,.117,.059)*pearl*max(0.,1.-dep)*(.7+light);
   float spec=pow(sat(dot(R,sun)),132.);
   if(spec>.002){
      vec2 capillaries=vec2(texture(density3,vec3(q.x*6.38,q.y*9.63-t*3.02,t*.131)).x,
        texture(density3,vec3(q.x*7.62,q.y*4.51-t*1.51,t*.078)).x)-.5;
      vec3 halfWave=normalize(N+vec3(capillaries.x,.0,capillaries.y)*.239);
      vec3 trial=(worldToSun*vec4(P,1.)).xyz*.5+.5;
      float filtered=0.;
      vec2 kernel=vec2(.00073,.000112);
      for(int j=0;j<15;j++){
        kernel=mat2(-.73737,.67549,-.67549,-.73737)*kernel;
        vec2 st=trial.xy+kernel*sqrt(float(j)+.5)+capillaries*.002;
        filtered+=smoothstep(-.0013,.0013,texture2D(shadowForest,st).r-trial.z+.00048);
      }
      filtered=filtered/15.;
      light=mix(light,.157+.745*filtered,smoothstep(.002,.065,spec));
      float fine=pow(sat(dot(reflect(I,halfWave),sun)),439.);
      spec=.133*spec+.647*fine*smoothstep(.003,.22,spec);
   }
   float glint=pow(sat(dot(R,normalize(vec3(-.24,.339,-.891)))),21.);
   float sparkle=smoothstep(.62,.871,.48*w1+.23*w2+.29*w3);
   float pool=smoothstep(.11,.52,light);
   float glitter=(.041+1.15*sparkle)*(.42+.96*glint)*(.18+.82*pool);
   float glass=smoothstep(.394,.768,texture(density3,vec3(R.xz*1.171+vec2(.17,1.),R.y*.69+.067)).r);
   env+=mix(skylight*.297,sunlight*.363*sunLux,pool)*glass*max(.0,R.y+.25);
   float bias=pow(max(.0,dot(R,normalize(vec3(-.33,.32,-.83)))),20.);
   float reflection=clamp(.19+.114*river+fres*.91+light*.066,.0,1.);
   vec3 water=mix(tint,env,reflection);
   water+=sunlight*sunLux*(spec*1.91*light+.173*bias*(.31+light)+glitter);
   float riffle=flowData.w;
   float lace=texture(density3,vec3(q.x*1.86+broadNoise*.11,q.y*1.21-.86*t,t*.096)).r;
   float micro=texture(density3,vec3(q.x*4.6,q.y*3.64-1.74*t,t*.04)).r;
   float jet=smoothstep(.47,2.11,flowData.y);
   float pond=plume;

   float fan=parent*smoothstep(-.132,.136,impact.y)*(1.-smoothstep(.433,2.9*stage,impact.y))*(1.-smoothstep(1.24,1.98,rimX/stage));
   float roll=length(vec2(q.x*.599,impact.y-.239));
   float eddy=texture(density3,vec3(q.x*.971+.138*sin(roll*6.22-2.04*t)+.172*broadNoise,impact.y*.734-.427*t,1.43+roll*.156)).r;
   float crest=smoothstep(.39,.85,eddy*.63+micro*.37+.178*wavefront);
   float spray=disturbed*.683+.46*riffle+.18*pearl+splash+.562*pond;
   spray+=river*.226*edge*pearl;
   float cell=valueN(vec2(P.x*33.14+t*.91+2.4*lace,P.z*26.5-t*12.81+micro));
   float laceEdges=abs(eddy-.57+.216*(cell-.5));
   float spikes=(1.-smoothstep(.041,.102,laceEdges))*min(1.,fan+pond);
   float foam=smoothstep(.557,.979,lace*.458+micro*.234+spray*.437+cell*.089)*smoothstep(.04,.47,spray);
   float wake=smoothstep(.62,.91,texture(density3,vec3(q.x*3.29,q.y*.41-.246*t,3.11+t*.02)).r);
   foam+=wake*(.056+.22*disturbed);
   foam+=pond*(.17+.39*smoothstep(.32,.759,.36*lace+.37*micro+.27*cell))+.319*fan*crest+.211*spikes;
   foam+=smoothstep(.641,.849,eddy*.628+.264*micro+.291*lace)*.233*fan;
   water=mix(water,vec3(.854,.918,.933)*(.694+.231*light-.427*night+.069*(cell-.5)),sat(foam));
   float streak=texture(density3,vec3(q.x*1.813+.131*flowData.y,.36*P.z+.269*P.y+.754*t,t*.046)).r;
   vec3 aerated=mix(vec3(.087,.172,.176),vec3(.479,.603,.602),smoothstep(.227,.836,streak*.516+lace*.276+micro*.181))*(.819+.239*light-.433*night);
   water=mix(water,aerated,jet*(.811-.316*pond));
   float shade=exp(-dot(bird.xz-P.xz,bird.xz-P.xz)*3.2)*max(0.,1.-(bird.y-P.y)*.29);
   water*=1.-shade*flying*.48-.56*min(1.,contact);
   float alpha=clamp(.28+.28*dep+fres*.59+foam*.73+.31*spec+.5*jet,.3,1.);
   water=mix(water,film(haze*.48),river*smoothstep(24.,129.,d)*.72);
   gl_FragColor=vec4(water+grain(),alpha);
}`;
export class Stream{
 geometry(w,center=0,axis=0){
    const {points,flow,bed,indices}=waterMesh(w,center,axis);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geo.setAttribute('flow',new T.Float32BufferAttribute(flow,4));
    geo.setAttribute('course',new T.Float32BufferAttribute(bed,3));
    geo.setIndex(indices);
    return geo
 }
 local(x,z,w,rev,complete){
    const shifted=Math.abs(this.axis-x)>(w.aerial?31:16)||Math.abs(z-this.center)>(w.aerial?21:10);
    if(!!w.aerial!==!!this.air||shifted||!w.aerial&&complete&&(Math.abs(z)>16||Math.abs(x)>16)&&this.rev!==rev){
      this.air=!!w.aerial;
      this.center=Math.round(z/12)*12;this.axis=Math.round(x/18)*18;this.rev=rev;
      this.water.geometry.dispose();
      this.water.geometry=this.geometry(w,this.center,this.axis);
      this.falls.build(this.center,this.axis);
      this.prev.y=1e4
    }
    this.active=this.water.geometry.index.count>0;
    this.water.visible=this.active;
    this.spray.visible=this.active&&Math.abs(x)<49&&Math.abs(z)<38;
    this.falls.visible(this.active)
 }
 constructor(scene,w,origin=0,axis=0){
    let geo=this.geometry(w,origin,axis);this.center=origin;this.axis=axis;this.rev=0;this.active=geo.index.count>0;
    let target=this.target=new T.WebGLRenderTarget(640,360,{depthBuffer:true});
    let cam=this.camera=new T.PerspectiveCamera();
    const rings=this.rings=Array.from({length:6},()=>new T.Vector4(0,0,-100,0));
    let uni=this.u={...w.uniforms,swimmers:U(Array.from({length:3},()=>new T.Vector4(1e6,1e6,0,0))),reflectVP:U(new T.Matrix4()),reflected:U(target.texture),rings:U(rings),bird:U(v3()),flying:U(0)};
    this.water=new T.Mesh(geo,new T.ShaderMaterial({uniforms:uni,vertexShader:vs,fragmentShader:fs,side:T.FrontSide,transparent:true,depthWrite:true}));
    this.water.renderOrder=1;scene.add(this.water);this.ii=0;this.parity=0;this.prev=v3(.7,112,.88);this.q0=new T.Quaternion();
    this.debris(scene);this.falls=new Cascades(scene,uni,origin,axis)
 }
 splash(x,z,t,power=1){this.rings[this.ii++%6].set(x,z,t,power)}
 debris(scene){
   const rand=random(77514),p=[],sizes=[];
   for(let i=0;i<1000;i++){
      let z=i%2?-11.289+rand()*.876:-6.945+rand()*1.14;
      p.push(channel(z)+(rand()*2.-1)*bedW(z)*.81,level(z),z);sizes.push(rand())
   }
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(sizes,1));
   let mat=new T.ShaderMaterial({uniforms:this.u,depthWrite:false,transparent:true,
     vertexShader:`uniform float tTime;attribute float seed;varying float fade;
     void main(){vec3 p=position;float t=fract(tTime*(1.14+seed*1.5)+seed*291.);
      p.y+=4.*t*(1.-t)*seed*.131-.02;p.z+=t*seed*.4;fade=sin(t*3.14159)*seed;
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;gl_PointSize=clamp(16.*seed/-v.z,1.,4.);
     }`,fragmentShader:`varying float fade;void main(){gl_FragColor=vec4(.85,.93,.87,fade*.67*(1.-smoothstep(.09,.5,length(gl_PointCoord-.5))));}`});
   this.spray=new T.Points(g,mat);this.spray.renderOrder=2;scene.add(this.spray);
 }
 resize(w,h){this.target.setSize(Math.min(880,Math.round(w*.5)),Math.min(570,Math.round(h*.5)));this.prev.y=100}
 reflect(r,scene,cam,bird,flight,low=false){
    if(!this.active)return;
    this.u.bird.value.copy(bird);this.u.flying.value=flight?1:0;
    const moved=this.prev.distanceTo(cam.position)>.047||this.q0.angleTo(cam.quaternion)>.022;
    if(this.air&&this.prev.y!==100&&this.prev.y!==1e4&&++this.parity%4)return;
    if(!this.air&&!moved&&++this.parity%(low?5:flight?2:3))return;
    this.prev.copy(cam.position);this.q0.copy(cam.quaternion);
    let c=this.camera,dir=v3();cam.updateMatrixWorld();cam.getWorldDirection(dir);
    c.position.copy(cam.position);c.position.y=level(cam.position.z)*2.-c.position.y;
    dir.y=-dir.y;dir.add(c.position);
    c.up.set(0,1,0).applyQuaternion(cam.quaternion);c.up.y*=-1;c.lookAt(dir);
    c.fov=cam.fov+8;c.near=.045;c.far=this.air?46:cam.far;c.aspect=cam.aspect;
    c.updateProjectionMatrix();c.updateMatrixWorld();
    this.u.reflectVP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
    const visible=this.spray.visible;this.water.visible=this.spray.visible=false;
    this.u.mirrorCut.value=1;this.falls.visible(false);
    r.setRenderTarget(this.target);r.render(scene,c);r.setRenderTarget(null);
    this.water.visible=true;this.spray.visible=visible;this.falls.visible(true);this.u.mirrorCut.value=0;
 }
}
