import * as T from 'three';
import {PI,TAU,clamp,v3,random,common,U,mix,smooth} from './core.js';
const vs=`
attribute vec4 bio;
attribute vec3 base;
varying vec4 id;
varying vec3 P,N,C;
uniform float tTime;
void main(){
 id=bio;C=base;P=position;N=normal;
 if(bio.z<1.5&&bio.z>.5){
    float sw=sin(.95*tTime+position.x*1.41+position.z*1.7)+.34*sin(tTime*1.89+position.y*2.);
    P.xz+=vec2(.016,.012)*sw*bio.y*min(1.,position.y*.6);
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
const fs=common+`
varying vec3 P,N,C;
varying vec4 id;
uniform sampler2D shadowForest;
uniform mat4 worldToSun;
uniform float leafWet;
float noise2(vec2 p){return valueN(p)*.5+.29*valueN(p*2.071)+valueN(p*4.73)*.151+.059*valueN(p*8.17);}
float shadow(vec3 p){
 vec3 q=(worldToSun*vec4(p,1.)).xyz*.5+.5;
 float b=smoothstep(.39,.5,max(abs(q.x-.5),abs(q.y-.5)));
 float s=0.;
 for(int i=0;i<4;i++){
    vec2 offset=vec2(float(i/2)-.5,float(i%2)-.5);
    s+=smoothstep(-.0004,.0003,texture2D(shadowForest,q.xy+offset*.00061).r-q.z+.00052);
 }
 return mix(s*.25,.33,b);
}
void main(){
 vec3 view=P-cameraPosition;float d=length(view);view/=d;vec3 n=normalize(N);if(dot(view,n)>0.)n=-n;
 vec3 a=C;float k=id.z;float spec=0.,gloss=.0,leaf=.0,ao=1.;
 float proj=dot(view,sun);
 if(k>0.5&&k<1.5){
    vec2 uv=id.xy;float u=abs(uv.x),v=uv.y;
    float edge=smoothstep(.2,.98,u);
    float bend=uv.x*(1.3-.8*v);
    float rib=(v-.13*u+.036*u*u+.031*v*u)*findiv;
    float fine=(1.-smoothstep(.17,.76,fwidth(rib)));
    float tear=valueN(vec2(floor(rib*1.21)+id.w,93.1));
    if(u>.56+tear*.92&&abs(fract(rib*1.21)-.5)<.032&&fine>.5)discard;
    float vein=exp(-abs(fract(rib)-.5)*34.)*fine,mid=exp(-u*94.);
    float freckles=valueN(id.xy*vec2(49.,167.)+id.w);
    float mask=noise2(id.xy*vec2(4.,9.)+id.w);
    a*=.64+.61*mask+.22*freckles+.14*sin(rib*TAUVAL)*fine;
    a+=a*vec3(.86,.53,.22)*(vein+.92*mid+.34*edge);
    a*=.66+.43*smoothstep(.0,.64,v);
    n=normalize(n+vec3(.071,.038,.041)*(cos(rib*TAUVAL)*fine+.44*freckles)+vec3(.0,.1,.06)*bend);
    leaf=1.;spec=.15;gloss=.29+.35*freckles;
    float drop=length(fract(id.xy*vec2(21.,51.))-.5);
    spec+=(1.-smoothstep(.035,.108,drop))*step(.73,freckles)*1.24*leafWet;
    ao=.48+.52*smoothstep(.0,.44,P.y);
 }else if(k>1.5&&k<2.5){
    vec2 p=id.xy;float w=noise2(p*vec2(3.,2.));p.x+=w*.4;
    float r=noise2(p*vec2(19.,3.));float moss= smoothstep(.43,.72,noise2(P.xz*3.+P.y*.57)+.13*n.y);
    float groove=valueN(p*vec2(108.,11.)+r);
    a*=.29+.64*w+.93*r*r+.56*groove;
    a=mix(a,vec3(.068,.118,.025)*(.42+1.5*groove),moss);
    n=normalize(n+vec3(r-.4,groove-.6,w-.3)*.55);spec=.041;
    ao*=.43+.57*smoothstep(.0,.86,P.y);
 }else if(k<.5){
    float dirt=noise2(P.xz*3.);
    float loam=noise2(P.xz*38.);
    vec3 h=vec3(loam-.5,.0,dirt-.5);
    n=normalize(n+h*.61);float path=smoothstep(.67,1.59,abs(P.x-.88*sin(P.z*.655)));
    a=mix(vec3(.128,.069,.036),vec3(.041,.066,.018),path)*(.49+.79*dirt+loam*.71);
    a*=smoothstep(.18,.74,loam)*.57+.48;
    spec=.16*smoothstep(.38,.63,dirt);ao=.73;
 } else if(k<3.5){a*=.37+1.08*noise2(P.xz*16.+P.y*6.);spec=.056;}
 float lum=shadow(P);float nd=dot(n,sun);
 float trans=leaf*pow(sat(proj),2.)*.71;
 float beam=lum*(max(0.,nd)+leaf*.92*abs(min(nd,0.))+.07);
 vec3 gi=(.55+.45*n.y)*skylight*vec3(.51,.65,.43)+fill*vec3(.24,.32,.165);
 vec3 light=a*(gi*ao+sunlight*sunLux*(beam*3.6+trans*lum+leaf*.071));
 light+=spec*sunlight*pow(sat(dot(reflect(view,n),sun)),48.+gloss*56.)*(1.+leafWet)*lum*sunLux;
 light+=vec3(.26,.48,.53)*spec*p5(1.-sat(dot(n,-view)))*(.39+.56*leafWet);
 float h=exp(-max(0.,P.y)*.128);float fog=1.-exp(-d*(.037+.023*h));
 vec3 airCol=mix(vec3(.032,.097,.106),vec3(.185,.37,.312),sat(.39+.65*view.y+proj*.35));
 airCol=mix(airCol,vec3(.176,.342,.279),smoothstep(8.,32.,d)*.56);
 airCol=mix(airCol,vec3(.032,.084,.123),night)*(.91+.1*sunLux);
 vec3 sky=airCol*(.54+1.75*pow(sat(proj),4.));
 light=mix(light,sky,fog);
 light+=sunlight*sunLux*(.039+1.28*pow(sat(proj),12.))*fog;
 gl_FragColor=vec4(film(light)+grain(),1.);
}`.replace('findiv','(14.+mod(id.w,12.))').replaceAll('TAUVAL','6.28318');
export function jungle(scene,renderer,u){
 const rnd=random(754763),R=(a,b)=>mix(a,b,rnd()),sin=Math.sin,cos=Math.cos;
 const pos=[],bio=[],co=[],indices=[];
 function vertex(p,x,y,k,s,c){pos.push(p.x,p.y,p.z);bio.push(x,y,k,s);co.push(...c)}
 function join(a,b,c,d){indices.push(a,b,d,b,c,d)}
 const scale=(c,l)=>c.map(x=>x*l);
 function tube(points,rv,color,seg=8){
    let offset=pos.length/3,seed=rnd()*300;let L=0;
    for(let j=0;j<points.length;j++){
      let p=points[j];if(j)L+=p.distanceTo(points[j-1]);
      let dir=points[Math.min(j+1,points.length-1)].clone().sub(points[Math.max(0,j-1)]).normalize();
      let X=dir.clone().cross(v3(.57,.002,.912)).normalize(),Z=X.clone().cross(dir);
      for(let i=0;i<=seg;i++){
        let a=TAU*i/seg,r=rv[j]*(1+.102*sin(a*4+seed)+.089*cos(7*a+seed+j*.139)+.044*sin(a*15+j*.31));
        vertex(p.clone().addScaledVector(X,cos(a)*r).addScaledVector(Z,sin(a)*r),a*rv[0],L,2,seed,color);
        let id=offset+j*(seg+1)+i;if(j&&i)join(id-seg-2,id-seg-1,id,id-1);
      }
    }
 }
 function leaf(p,ang,len,width,tilt,bend,color,detail=5,k=1){
    let x=sin(ang),z=cos(ang),seed=rnd()*333,sw=R(-.44,.44),i=pos.length/3;
    for(let j=0;j<=detail;j++){
       let t=j/detail,wide=width*(.005+Math.pow(sin(t*PI),.72)*(.77+t*.44)),f=len*t*(.76+.24*cos(tilt)),y=len*t*(tilt-bend*t);
       for(let l=-1;l<=1;l++){
          let side=wide*l;
          let pt=v3(p.x+x*f-z*side,p.y+y+side*(sw+sin(t*6+seed)*.1)-Math.abs(side)*.26,p.z+z*f+x*side);
          vertex(pt,l,t,k,seed,color);if(j&&l>-1)join(i-4,i-3,i,i-1);i++;
       }
    }
 }
 function bush(x,y,z,size,detail=6,n=10){
   let p=v3(x,y,z),cc=[R(.027,.084),R(.095,.227),R(.019,.061)],a=rnd()*TAU;
   for(let l=0;l<n;l++){
     let len=size*R(.65,1.24);
     leaf(p,a+l*2.4,len,len*R(.086,.204),.28+l/n*1.04+R(-.12,.23),R(.28,.82),scale(cc,R(.6,1.34)),detail);
   }
 }
 function fern(x,y,z,size){
   for(let l=0;l<6;l++){
     let a=rnd()*TAU,tilt=R(.4,1.49),L=R(.79,1.24)*size,p=v3(x,y,z);
     const point=t=>v3(x+L*t*sin(a),y+L*t*(tilt-.8*t),z+L*t*cos(a));
     leaf(p,a,L,.005,tilt,.8,[.12,.16,.04],8);
     for(let j=0;j<14;j++){
        let t=.1+.062*j,h=L*.24*(.12+Math.pow(1-t,.56));
        for(let s of [-1,1])leaf(point(t),a+s*(1.31-.51*t),h,h*.163,.35+.3*sin(j*.52),.44,[.07,.18+R(-.058,.044),.02],3);
     }
   }
 }
 function vine(x,y,z,length){
    let pts=[],r=[],phase=R(0,6),radius=R(.006,.042);
    for(let i=0;i<=14;i++){
      let t=i/14,p=v3(x+.17*sin(phase+t*4.),y-t*length,z+.15*sin(t*6.4+phase));
      pts.push(p);r.push(radius*(1.-t*.84));
      if(i%2&&rnd()<.62)leaf(p,phase+i*2.4,R(.105,.29),R(.045,.092),-.55,.51,[.045,.147,.036]);
    }
    tube(pts,r,[.084,.088,.032],5);
 }
 function tree(x,z,r,near){
   let h=R(10,20),a=rnd()*6,w=R(.38,1.88),N=near?23:11;
   let path=t=>v3(x+w*t*cos(a)+sin(t*4.52+a)*t*.57,t*h-.09,z+w*t*sin(a)+sin(t*7.35+a)*t*.31);
   let pts=[],rr=[];
   for(let j=0;j<=N;j++){let t=(j/N)**1.56;pts.push(path(t));rr.push(r*(1-.64*t+.74*Math.exp(-t*16)))}
   let bark=scale([.077,.058,.038],R(.59,1.16));tube(pts,rr,bark,near?24:10);
   for(let j=0;j<4;j++){
      let yaw=a+j*1.61,l=R(1.71,4.76),f=R(.37,.77),p=path(f),dx=sin(yaw)*l,dz=cos(yaw)*l;
      tube([p,p.clone().add(v3(dx*.36,.85,dz*.36)),p.clone().add(v3(dx,1.74,dz))],[r*.43,r*.24,r*.064],bark,7);
      if(near&&j<2)vine(p.x+dx*.51,p.y+1,p.z+dz*.51,p.y*R(.44,1.02));
      bush(p.x+dx,p.y+1.77,p.z+dz,R(1.72,3.7),3,6);
   }
   if(!near)return;
   for(let j=0;j<7;j++){
      let b=j*.9+a,root=(t,y)=>v3(x+sin(b)*t*r,y,z+cos(b)*t*r);
      tube([root(.2,r*3.92),root(1,r*1.67),root(1.5,r*.69),root(2.41,.12),root(3.84,-.167)],[.46*r,.5*r,.45*r,.33*r,.17*r],bark,9);
   }
   for(let j=0;j<8;j++){let t=rnd()*.45+.03,b=R(0,TAU),p=path(t);bush(p.x+sin(b)*r,p.y,p.z+cos(b)*r,R(.25,.79),5,8)}
 }
 function ground(x,z){return .024*sin(x*4.1-z)*cos(z*1.7)+.12*sin(z*.81)*sin(x*.83)+.037*sin(x*2.+z*1.5)}
 for(let i=0;i<143;i++)for(let j=0;j<143;j++){
   let x=(j-71)*.43,z=(i-71)*.43,q=pos.length/3;
   vertex(v3(x,ground(x,z)-.05+smooth(12,26,Math.hypot(x,z))*(4+1.66*sin(x*.84+z*.73)+1.1*sin(x*1.62-z*.773)),z),x,z,0,0,[.16,.12,.05]);if(i&&j)join(q-144,q-143,q,q-1);
 }
 const trunks=[];
 function plant(x,z,r){let near=Math.hypot(x,z)<8.9;tree(x,z,r,near);if(near)trunks.push([x,z,r])}
 for(let [x,z,r]of [[1.15,-.07,.413],[-2.48,-2.77,.49],[-1.19,2.6,.21],[2.8,-3.71,.61],[-4.48,-6.53,.71],[-1.84,-5.85,.23],[.612,-5.8,.27]])plant(x,z,r);
 for(let j=0;j<188;j++){
    let x=R(-21,21),z=R(-23,18);
    if(Math.hypot(x,z)<4||Math.abs(x+.5)<.13*Math.abs(z)+.34)continue;
    plant(x,z,R(.105,.58));
 }
 tube([v3(.382,1.429,.098),v3(.56,1.462,.163),v3(.65,1.473,.194),v3(.845,1.47,.146),v3(1.13,1.365,.0)],[.035,.048,.062,.104,.204],[.102,.064,.03],21);
 tube([v3(-.49,1.365,-.134),v3(-.613,1.348,-.187),v3(-.79,1.302,-.226),v3(-1.0,1.304,-.243),v3(-1.26,1.35,-.34)],[.032,.044,.039,.022,.001],[.115,.073,.027],14);
 tube([v3(-.82,1.31,-.238),v3(-.91,1.38,-.266),v3(-.965,1.485,-.26)],[.018,.013,.002],[.128,.1,.04],8);
 for(let k=0;k<9;k++)bush(.46+.04*k,1.47+k*.005,.163+R(-.08,.07),R(.12,.203),5,7);
 for(let j=0;j<36;j++)vine(R(-6,6),R(4,7),R(-7,-1.6),R(2.6,6));
 for(let i=0;i<630;i++){
   let x=R(-14,14),z=R(-16,13),r=Math.hypot(x,z),y=ground(x,z);
   if(r<1.11)continue;
   let path=Math.abs(x-.88*sin(z*.655))<.74;
   if(path&&rnd()<.65)continue;
   bush(x,y,z,path?R(.15,.43):R(.39,Math.min(r*.34,1.88)),r<5?6:3,8);
 }
 for(let i=0;i<36;i++){
    let a=R(0,TAU),r=R(1.28,6);fern(sin(a)*r,0.,cos(a)*r,R(.47,1.07));
 }
 fern(-.75,.018,-.185,1.02);bush(.72,.12,.75,.85,9);
 for(let i=0;i<1700;i++){let x=R(-6,6),z=R(-6,6);leaf(v3(x,ground(x,z)-.034,z),R(0,TAU),R(.05,.265),R(.012,.052),.28,.29,scale([.152,.082,.021],R(.42,1.6)),3,3)}
 for(let i=0;i<49;i++){let x=R(-7,7),z=R(-6,6);if(Math.hypot(x+3.5,z+3.3)<1.69)continue;bush(x,R(4.1,8.),z,R(.94,2.59),4,8)}
 for(let i=0;i<9;i++){
    let v=R(-1.18,-.54),p=v3(v,1.348+R(-.014,.032),-.184+R(-.08,.02));
    leaf(p,R(-2.84,0),R(.098,.25),R(.024,.054),R(.09,.69),R(.28,.56),[.051,.172,.024],7);
 }
 for(let i=0;i<15;i++){
   let p=v3(R(-.44,.46),R(1.397,1.425),R(-.065,.025));if(Math.abs(p.x)<.225)continue;
   for(let j=0;j<8;j++)leaf(p,R(0,6.28),R(.025,.074),R(.006,.015),R(.19,.83),.5,[.074,.203,.019],4);
 }
 for(let j=0;j<440;j++){
   let a=rnd()*TAU,r=R(7.5,19.5);
   bush(r*sin(a),R(.4,9),r*cos(a),R(.91,3.2),3,6);
 }
 for(let j=0;j<34;j++){
    let x=R(-4.4,4.4),z=R(-5.45,-1.3),y=R(2.35,4.7);
    if(x>-.62&&x<.27&&y<2.7)continue;
    bush(x,y,z,R(.32,1.32),4,7);
 }
 for(let j=0;j<11;j++)vine(R(-1.33,-.76),3.24,R(-2.54,-.67),R(1.24,2.88));
 bush(-.63,1.87,-.228,.29,8,7);
 for(let j=0;j<13;j++){
   let x=R(-.72,-.57);leaf(v3(x,1.36,-.158),R(-2.3,.21),R(.04,.15),R(.013,.033),R(-.28,.69),.48,[.086,.18,.025],6);
 }
 for(let j=0;j<9;j++)leaf(v3(.63,1.5,.19),R(-2,2.2),R(.048,.145),R(.012,.032),R(.05,.65),.32,[.065,.189,.029],6);bush(.83,1.716,-.235,.346,6,6);
 const geo=new T.BufferGeometry();
 for(let [k,data,n]of [['position',pos,3],['base',co,3],['bio',bio,4]])geo.setAttribute(k,new T.Float32BufferAttribute(data,n));
 geo.setIndex(indices);geo.computeVertexNormals();
 const target=new T.WebGLRenderTarget(2048,2048);target.depthTexture=new T.DepthTexture(2048,2048,T.UnsignedIntType);
 const cam=new T.OrthographicCamera(-10,10,10,-10,.1,43);
 const uniforms={...u,shadowForest:U(target.depthTexture),worldToSun:U(new T.Matrix4()),leafWet:U(1.)};
 let mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms,vertexShader:vs,fragmentShader:fs});
 let world=new T.Mesh(geo,mat);
 world.layers.enable(3);scene.add(world);
 const depth=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
 cam.layers.set(3);
 function shadow(){
    cam.position.copy(u.sun.value).multiplyScalar(25);cam.lookAt(0,1,0);cam.updateMatrixWorld();
    uniforms.worldToSun.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    scene.overrideMaterial=depth;renderer.setRenderTarget(target);renderer.render(scene,cam);
    renderer.setRenderTarget(null);scene.overrideMaterial=null;
 }
 shadow();
 return {world,uniforms,shadow,trunks,ground};
}
