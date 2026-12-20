import {cornea} from './cornea.js';
import {common} from './core.js';
import {plumeGL} from './plumes.js';
import {twig} from './twig.js';
import {surface} from './habitat.js';
export const vertexShader=`
attribute vec4 plum,param;
attribute vec3 under;
uniform mat4 joints[51],shadowMatrix;
uniform float tTime,wind;
uniform vec2 huntGrip;
${plumeGL}
varying vec3 N,P,L,frontC,backC;
varying vec4 tex,sh,plumageAxis;
void main(){
 int i=int(plum.w+.1);
 mat4 M=joints[i];
 if(param.z>.1)M+=(joints[min(50,i+1)]-M)*(param.z/255.);
 float k=param.w;
 // The film rig stores head and body vertices in separate local spaces.
 // Swing each tract about its own bind origin, borrowing rotation from
 // the adjacent joint at the nape. Never mix unrelated translations.
 if((i==2||i==3||i==4)&&k<2.5){
    float h=position.z+.051*sin(position.x*5.2+.72*position.y);
    float u=i==3?.735*(1.-smoothstep(-.958,-.376,h)):
        i==2?.503*smoothstep(1.812,2.967,h):
        .39*abs(smoothstep(-.406,.368,h)-.5)*2.;
    if(i==3)u*=smoothstep(-1.224,-.435,position.y);
    if(u>.0001){
       mat4 B=joints[i==4?(h<0.?2:3):4];
       vec3 x=normalize(mix(M[0].xyz,B[0].xyz,u));
       vec3 y=mix(M[1].xyz,B[1].xyz,u);
       y=normalize(y-x*dot(x,y));
       M[0].xyz=x*length(M[0].xyz);
       M[1].xyz=y*length(M[1].xyz);
       M[2].xyz=cross(x,y)*length(M[2].xyz);
    }
 }
 vec2 uv=param.xy/255.;
 vec3 p=position,bent=normal;
 L=p;
 if((k>.5&&k<2.5)||(k>7.5&&k<10.5)){
   vec3 a=.1*p;
   float face=(i==3||i==4)?1.:0.,crest=(i==5||i==6)?1.:0.;
   float fuzz=k==2.||k==9.?1.:.0;
   float wing=i>=15&&k>7.5?1.:0.;
   bendFeather(a,bent,uv,face,fuzz,wing,crest);
   if(i==2||i==11||i==12){
      float bell=.0046*slip.y+.0087*loft.x+.0034*slip.z*sin(tTime*16.7-p.z*2.);
      a+=normal*bell*uv.y;
   }
   if(crest>.5)a.x+=sign(float(i)-5.5)*uv.y*(.0032*slip.w+.0051*loft.y);
   p=a*10.;
 }
 if(i>=27&&k<=10.5){
   // Flight feathers and their separate fine fringes share the same large-scale trailing-edge flex.
   float span=smoothstep(1.42,5.8,abs(p.x)),trail=smoothstep(-.74,1.72,p.y);
   p.z+=trail*(.14*loft.z+.048*loft.w*sign(p.x))*(.38+.62*span);
   bent.y-=.074*loft.z*trail;
 }
 if((i==9||i==10)&&(k==3.||k==7.)){
   // Four opposing digits. Unfurl the hooks before contact and curl
   // back around the prey once, leaving the feathered tarsus unchanged.
   float end=smoothstep(.085,.33,abs(p.y));
   float tip=smoothstep(.09,.37,-p.z);
   p.y*=1.+end*(.48*huntGrip.x-(.323+.376*tip)*huntGrip.y);
   p.x*=1.+end*(.184*huntGrip.x-.183*huntGrip.y);
   p.z+=end*(.089*huntGrip.x-.051*huntGrip.y);
 }
 tex=vec4(uv,k,float(i));
 plumageAxis=vec4(mat3(modelMatrix)*mat3(M)*quill.xyz,quill.w);
 vec4 w=modelMatrix*M*vec4(p,1.);
 P=w.xyz;N=normalize(mat3(modelMatrix)*mat3(M)*bent);
 frontC=plum.xyz/255.;backC=under/255.;
 sh=shadowMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
import {furHeat} from './thermal.js';
export const fragmentShader=common+surface+cornea+furHeat+`
uniform sampler2D tbark,tmoss,tnormalBark;
${twig}
uniform sampler2D shadowTex;
uniform vec3 key;
uniform float glass,texel;
#ifdef EURASIAN
uniform vec3 tint;
#endif
varying vec3 N,P,L,frontC,backC;
varying vec4 tex,sh,plumageAxis;
float visibility(vec3 n){
 vec3 p=sh.xyz*.5+.5;
 if(max(abs(p.x-.5),abs(p.y-.5))>.496)return 1.;
 float bias=texel*(.29+.69*(1.-max(0.,dot(n,key))));
 float v=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
   v+=smoothstep(-bias,bias,texture2D(shadowTex,p.xy+vec2(float(i),float(j))*texel*1.07).r-p.z+bias*1.7);
 return v*.11111;
}
void main(){
 vec3 v=normalize(cameraPosition-P),n=normalize(N);
 float k=tex.z;
 bool fur=(k>1.5&&k<2.5)||(k>8.5&&k<9.5);
 bool vane=(k>.5&&k<1.5)||(k>7.5&&k<8.5);
 if(dot(n,v)<0.&&!fur)n=-n;
 vec3 albedo=(k>=7.5&&!gl_FrontFacing)?backC:frontC;
 #ifdef EURASIAN
 // Preserve the original mottling, pale facial disc and fine throat bars.
 // Ochre is strongest on the middling coverts, weaker on the forehead.
 if(k<2.5||(k>7.5&&k<10.5)||k==6.){
    float luma=dot(albedo,vec3(.27,.63,.1));
    float mid=smoothstep(.068,.43,luma)*(1.-smoothstep(.63,1.,luma));
    float face=tex.w==3.||tex.w==4.?1.:0.;
    float land=mid*(1.-face*.22);
    albedo*=mix(vec3(1.),vec3(1.125,.978,.797),land);
    albedo*=vec3(.981,.965,.941)*mix(vec3(1.),tint,.73);
    if((tex.w==5.||tex.w==6.)&&k<2.5)albedo*=vec3(.881,.858,.822);
 }
 #endif
 float nv=sat(dot(n,v));
 vec3 refl=reflect(-v,n);
 if(infrared>.5&&k<10.5){
    if(glass>.5)discard;
    float heat=k==4.||k==5.?.989:k>7.5?.478:tex.w==3.?.737:k==3.?.578:.671;
    float variation=.083*sin(6.8*L.z+3.75*L.y)*cos(3.9*L.x)+.063*(tex.y-.5);
    gl_FragColor=warmBody(n,v,heat,variation);return;
 }
 if(glass>.5){
   float f=p5(1.-nv);
   vec3 env=forestLight(refl,v,key,f,.791);
   float energy=max(env.x,max(env.y,env.z));
   float alpha=clamp(.047+energy*1.626+.36*f,.044,.918);
   vec3 reflection=film(env/max(.016,alpha));
   gl_FragColor=vec4(reflection,alpha);return;
 }
 float ao=1.,shine=.0,satin=.0;
 if(vane||fur){
   float u=abs(tex.x-.5)*2.;
   if(vane){
     float fid=plumageAxis.w;
     float lengthM=.5*length(plumageAxis.xyz);
     vec3 rachis=normalize(plumageAxis.xyz+vec3(.00001));
     vec3 lateral=normalize(cross(n,rachis)+vec3(.00001));
     float s=tex.y-(.153+.034*fid)*u+.035*u*u+.011*sin(tex.y*6.4+fid*3.2);
     float hz=clamp(lengthM*1024.,23.,174.);
     float cycles=s*hz+fid*58.017;
     float aa=1.-smoothstep(.14,.647,fwidth(cycles));
     float hi=1.-smoothstep(.09,.354,fwidth(cycles));
     float variation=valueN(vec2(cycles*.723+.063*u,fid*19.+.854*u));
     float vaneNoise=valueN(vec2(16.87*s+fid*129.4,4.16*u+fid));
     float visible=1.-smoothstep(.228,1.2,fwidth(s)*17.);
     float cut=6.2831853*cycles;
     float rib=(.048*sin(cut+.924*variation)+.118*(variation-.5))*aa+.026*sin(cut*2.017)*hi;
     float split=smoothstep(.782,1.,u)*smoothstep(.768,.956,variation)*aa;
     if(split>.513&&fwidth(u)<.091)discard;
     float spine=(1.-smoothstep(.003,.038+fwidth(u),u))*(1.-smoothstep(.26,.84,fwidth(u)));
     float warmth=(vaneNoise-.5)*visible;
     albedo*=1.+rib+.197*spine*visible-.074*smoothstep(.731,1.,tex.y)+.033*u+.151*warmth;
     if(k>7.5){
       // Use a lower-frequency barb pattern when the flight feathers
       // occupy only a few dozen pixels. Keep the rachis attached to the vane.
       float small=1.-smoothstep(.12,.676,24.*fwidth(s));
       float scatter=valueN(vec2(24.*s+fid*47.,1.271*u+fid*16.))-.5;
       albedo*=1.+small*.177*scatter;
       albedo=mix(albedo,vec3(dot(albedo,vec3(.29,.56,.15)))*vec3(1.05,1.,.886),.168);
     }
     n=normalize(n+lateral*(.089*sin(cut)*aa+.041*sign(tex.x-.5)*spine+.092*warmth));
     vec3 fiber=normalize(.89*rachis+.427*lateral*sign(tex.x-.5));
     float angle=dot(fiber,normalize(v+key));
     satin=.051*exp(-angle*angle*19.71)*(.261+.739*max(0.,dot(n,key)));
   }
   ao=(fur?.879:.761)+(fur?.121:.239)*smoothstep(.04,.873,tex.y);
   if(fur)albedo*=.981+.042*tex.y;
 }
 if(k<.5)ao=.85;
 if(k>2.5&&k<3.5)shine=.86;
 if(k>10.5){
   gl_FragColor=vec4(woodFinish(P,n,v,visibility(n),max(0.,k-11.))+grain(),1.);return;
 }
 if(k==6.)albedo*=.76;
 if(k==4.){
    float r=length(L.xz);
    float streak=sin(atan(L.z,L.x)*195.+sin(r*153.));
    albedo*=1.+.068*streak*(1.-smoothstep(.001,.013,fwidth(r)));
    float stripe=valueN(vec2(atan(L.z,L.x)*12.15,r*54.));
    vec3 eye=albedo*vec3(1.081,.941,.682)*(.942-.169*n.y+.133*(stripe-.5));
    #ifdef EURASIAN
    // Rust at the pupil and a warmer amber band towards the limbus.
    // Irradiance fades under the brow. Keep a dark grey pupil with
    // the same independent corneal highlights on both eyes.
    float band=smoothstep(.271,.73,tex.y);
    float iris=smoothstep(.231,.331,tex.y)*(1.-smoothstep(.761,.906,tex.y));
    float top=smoothstep(.008,.148,L.z);
    float gold=mix(.549,.763,band)+.079*(stripe-.5);
    eye*=mix(vec3(.917,.899,1.11),vec3(.98,gold,.487),iris);
    eye*=1.-iris*(.226*top+.046+.054*smoothstep(.49,.81,tex.y));
    #endif
    vec3 light=vec3(.44,.404,.361)+sunlight*(.521+.187*sat(dot(n,key)))*sunLux+skylight*.231;
    gl_FragColor=vec4(film(eye*eye*light*(.96-.464*night))+.009,1.);return;
 }
 float lit=visibility(n);
 if(fur||vane)lit=mix(lit,sqrt(max(.0,lit)),.573);
 float ndl=dot(n,key);
 vec3 a=pow(max(vec3(0.),albedo),vec3(2.16));
 float sky=clamp(sunMask(P,1.),0.,1.);
 vec3 light=skylight*(.84+.30*n.y)+fill*(.55-.39*n.y)+vec3(.135,.119,.103)*(1.-.61*night);
 light+=sunlight*sunLux*((.93+.32*sky)*lit*max(0.,.21+.79*ndl)+.12);
 float edge=pow(1.-nv,2.8);
 float rim=.35*edge+1.36*edge*sat(dot(n,sun)+.41)*(.35+lit);
 float silky=pow(sat(dot(v,reflect(-key,n))),26.)*.099+pow(sat(dot(v,reflect(-key,n))),118.)*.359;
 float dapple=smoothstep(.33,.67,valueN(P.xy*6.4+P.z*2.6+sin(tTime*.65)*.06));
 vec3 c=a*light*ao*(.743+.257*lit)*(.681+.128*dapple);
 c+=satin*sunlight*sunLux*(.23+.77*lit)*(.114+.64*a);
 c+=sunlight*sunLux*(rim*(.036+.283*a)+silky*lit*(shine+.034));
 c+=skylight*(shine*.24*(.21+edge)+.064*edge);
 if(fur||vane){
    vec3 h=normalize(v+key);
    float soft=pow(1.-sat(abs(dot(n,h))),3.2)*(.21+.79*lit);
    c+=a*sunlight*sunLux*(max(0.,-ndl)*.132+.134*soft);
    c+=skylight*edge*a*.142;
 }
 float sunBack=sat(dot(n,sun))+.27*edge;
 c+=sunlight*sunLux*sky*(a*sunBack*1.12+edge*(fur?.057:.013));
 gl_FragColor=vec4(film(c)+grain(),1.);
}`;
