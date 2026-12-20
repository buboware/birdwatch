import * as T from 'three';
import {clamp,U,v3,common,smooth,PI,mix} from './core.js';
import {surface} from './habitat.js';
import {FeatherMotion,plumeGL} from './plumes.js';
import {localLight,localShade} from './localShade.js';
import {plumage} from './doveMesh.js';
const vertex=`
 attribute vec4 bio;
 uniform vec4 posture,flapping;
 uniform float tTime,soar;
 ${plumeGL}
 varying vec4 tag;
 varying vec3 P,N,L;
 mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   vec3 p=position,n=normal;
   float k=bio.z,o=flapping.x,b=flapping.y,s=sign(bio.w);
   bool spread=k>=14.&&k<=16.;
   bool folded=k>=3.&&k<=5.;
   L=p;tag=bio;
   if((spread&&o<.021)||(folded&&o>.691)){gl_Position=vec4(2.,2.,2.,1.);return;}
   if(k==1.||k==2.||k==4.||k==5.||k==15.||k==16.||k==17.){
     vec3 a=vec3(p.x,-p.z,p.y)*.01,d=vec3(n.x,-n.z,n.y);
     float h=smoothstep(8.,19.,p.y);
     vec3 outAxis=normalize(vec3(p.x,-p.z+mix(-.76,6.87,h),.63*(p.y-mix(10.,21.,h)))+vec3(.0001));
     if(k==1.||k==2.){
       if(dot(outAxis,d)<0.)d=-d;
       d=normalize(mix(d,outAxis,.41));
     }
     if(k==4.){
       if(d.x*s<0.)d=-d;
       d=normalize(mix(d,normalize(vec3(s,.08*(1.-p.z),.186*(p.y-9.8))),.28));
     }
     vec3 rest=a;
     bendFeather(a,d,bio.xy,smoothstep(13.,20.,p.y),float(k==2.),float(k>=15.),0.);
     float flex=(k==5.?.26:k==4.?.314:k==1.?.616:k==2.?.561:k==17.?.42:.85);
     a=mix(rest,a,flex);
     p=vec3(a.x,a.z,-a.y)*100.;n=vec3(d.x,d.z,-d.y);
   }
   if(spread){
     float wrist=smoothstep(8.,34.,abs(p.x));
     float beta=.108+.84*cos(b-.767*wrist)+.128*sin(b*2.-.51*wrist)+.256*flapping.z;
     beta=mix(beta,.096+.198*wrist+.038*sin(b*.29+wrist),soar);
     float trail=1.-smoothstep(-9.,5.46,p.z);
     p.y+=trail*(.47+1.89*wrist)*loft.z*o;
     p.z-=1.531*o*wrist*wrist*(.41+.55*sin(b-.67)+.28*loft.w*s);
     p.yz=spin(wrist*o*(.224*sin(b-.32)*(1.-soar)+.163*flapping.z))*(p.yz-vec2(12.,.56))+vec2(12.,.56);
     n.yz=spin(wrist*o*(.224*sin(b-.32)*(1.-soar)+.163*flapping.z))*n.yz;
     p-=vec3(2.32*s,11.91,2.13);
     p.xy=spin(s*beta)*p.xy;n.xy=spin(s*beta)*n.xy;
     p.z-=wrist*wrist*(1.-o)*13.56;
     p.x*=.154+.846*o;p.y*=.25+.75*o;
     p.xz=spin(-s*(1.-o)*.972)*p.xz;
     p+=vec3(2.32*s,11.91,2.13);
   }else{
     if(folded){
       vec3 hub=vec3(s*2.46,11.7,.16);float sh=smoothstep(.114,.71,o);
       p=mix(p,hub,sh*.867);
     }
     if(k==17.){float tip=smoothstep(5.,22.,-p.z);p.x*=1.+tip*o*(.774+.51*flapping.z);p.x+=tip*(o*flapping.w*2.3+loft.w*.887);p.y+=tip*(o*2.21*flapping.z+.28*loft.z+.121*slip.z);}
     if(k==12.||k==13.){p.y+=o*4.05;p.z-=o*4.51;p.x*=1.-.22*o;}
     float head=smoothstep(12.98,20.37,p.y),neck=smoothstep(9.47,19.93,p.y);
     head=mix(head,smoothstep(16.34,20.437,p.y),.351);
     float ruff=smoothstep(12.11,16.74,p.y)*(1.-smoothstep(17.91,21.19,p.y));
     if(k<3.)p+=n*ruff*(.068*abs(posture.x)+.056*loft.x);
     if(k>=7.&&k<=9.)p.y=21.95+(p.y-21.95)*(.999-.967*posture.w);
     float ex=head*posture.x,ey=head*posture.y;
     vec3 pivot=vec3(.0,18.98,6.36);
     p-=pivot;
     p.xz=spin(ex)*p.xz;n.xz=spin(ex)*n.xz;
     p.yz=spin(ey)*p.yz;n.yz=spin(ey)*n.yz;
     p+=pivot;
     p.z+=posture.z*neck;
     p.y-=posture.z*.53*neck;
     p.y+=.113*sin(posture.x+tTime*3.92)*smoothstep(4.,10.,p.y)*(1.-o);
     if(k<3.){float plume=loft.x*.261+.093*slip.y;
        p.xz*=1.+vec2(.69,1.)*plume*.114*smoothstep(3.82,9.46,p.y)*(1.-smoothstep(13.61,20.71,p.y));
        if(k>.5)p+=n*bio.y*(.047*slip.z+.053*slip.w+.019*sin(tTime*4.02+.81*p.y+p.x));
     }
     if(folded){
        float tip=smoothstep(1.,16.,-p.z);
        p.x+=s*(loft.x*.473+slip.z*.264)*(1.-o);
        p.y+=tip*(loft.x*.491-.063*slip.y+.39*s*loft.w);
     }
     p.yz=spin(o*.526)*(p.yz-vec2(11.,0.))+vec2(11.,0.);n.yz=spin(o*.526)*n.yz;
   }
   vec4 w=modelMatrix*vec4(p*.01,1.);
   P=w.xyz;N=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;
 }`;
import {furHeat} from './thermal.js';
const fragment=common+surface+localShade+furHeat+`
 varying vec4 tag;
 varying vec3 P,N,L;
 uniform vec3 variation;
 uniform vec4 flapping;
 uniform float featherScale;
 float band(float v,float r,float aa){return 1.-smoothstep(r,r+aa,abs(v));}
 void main(){
    float kind=tag.z,v=tag.y,u=tag.x,tone=abs(tag.w);
    if(infrared>.5){
       float heat=kind>=7.&&kind<=9.?.976:kind==10.?.558:kind>=12.&&kind<15.?.812:
           kind==3.||kind==4.||kind==5.||kind>=16.?.489:.682;
       float variation=.064*sin(.784*L.y+.474*L.z)+.041*(tone-.5)-.048*v;
       gl_FragColor=warmBody(normalize(N),normalize(cameraPosition-P),heat,variation);
       return;
    }
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(dot(n,view)<.0)n=-n;
    vec3 R=reflect(-view,n);
    float nv=sat(dot(view,n)),rim=p5(1.-nv),light=sunMask(P,1.);
    vec3 c=vec3(.421,.461,.5);
    float occl=1.,spec=.037;
    float noise=mix(.5,texture(density3,L*.161).r,.373),fn=texture(density3,L*.479).r;
    float flicker=1.-smoothstep(.011,.061,fwidth(L.y)+fwidth(L.z));
    bool feather=kind==1.||kind==2.||kind>=4.&&kind<6.||kind>=15.;
    if(kind<3.){
       vec3 neck=vec3(.216,.25,.286),crown=vec3(.302,.34,.393);
       c=mix(vec3(.481,.506,.525),neck,smoothstep(10.76,16.,L.y));
       c=mix(c,crown,smoothstep(18.6,21.,L.y));
       float collar=smoothstep(11.65,15.41,L.y)*(1.-smoothstep(18.6,21.02,L.y));
       float hologram=.5+.5*cos(6.31*nv+L.y*.53+noise*.618+variation.y*.55);
       vec3 sheen=mix(vec3(.283,.127,.241),vec3(.087,.362,.299),hologram);
       c=mix(c,sheen,collar*(.485+.387*noise));
       spec+=collar*.22;
       c*=.87+.183*noise+.071*fn;
       if(kind==1.){c*=.931+.13*tone;occl=.802+.216*smoothstep(.081,.78,v);}
       if(kind==2.)c*=.907+.114*tone;
       float patchEye=length((L.yz-vec2(21.95,8.11))*vec2(1.,.96));
       c*=.65+.35*smoothstep(.51,.863,patchEye);
    }else if(kind<=5.||kind>=14.){
       float f=L.z+L.y*.496-1.71;
       // Individual greater coverts carry the pigmentation. Offset each feather's boundary
       // and break the straight line into scalloped bars, even on the coarser wing mesh.
       float tuft=kind==4.?.32*(tone-1.)+.48*(1.-pow(abs(2.*u-1.),1.54))-.225:.0;
       float skew=.413*sin(.763*L.y+.103*L.z)+.193*sin(3.38*L.y+.51*L.z);
       f+=tuft+skew+(fn-.5)*.526;
       float aa=max(.231,fwidth(f)*.76);
       float bars=max(band(f+2.518,.858+.214*noise,aa),band(f+6.633,.636+.229*noise,aa));
       float check=smoothstep(.43,.795,noise)*variation.z;
       c=mix(vec3(.478,.526,.558),vec3(.626,.675,.734),sat(L.y*.07));
       if(kind==4.)c*=.814+.16*tone+.052*noise;
       if(kind>=14.){
          float w=abs(L.x)+.416*sin(.581*L.z)+.126*sin(2.42*L.z)+.295*(fn-.51);
          bars=max(band(w-11.,.865,aa),band(w-15.01,.843,aa));c*=.892;
       }
       if(kind==15.||kind==5.){c=mix(vec3(.152,.189,.235),vec3(.317,.354,.407),tone);bars=0.;}
       if(kind==17.){
          c=vec3(.322,.365,.415);bars=band(L.z+20.12,1.557,aa);
       }
       if(kind==3.||kind==4.)c*=1.-.617*smoothstep(8.11,14.62,-L.z);
       c=mix(c,vec3(.107,.127,.167)*(.721+.44*fn),sat((.862+.057*noise)*bars+.53*check));
       c*=.935+.085*tone;
       if(kind==4.)occl=.629+.374*smoothstep(.12,.814,v);
    }else if(kind==6.){c=vec3(.542,.371,.231)*(.72+.381*fn);spec=.046;}
    else if(kind==7.||kind==8.||kind==9.){
       vec2 iris=L.yz-vec2(21.94,8.18);
       float r=length(iris),stripes=sin(atan(iris.x,iris.y)*96.+fn*9.+r*11.3)*flicker;
       c=mix(vec3(.98,.651,.223),vec3(.77,.255,.097),smoothstep(.16,.48,r))*(.914+.088*stripes+.081*noise);
       c=mix(c,vec3(.101,.063,.049),smoothstep(.395,.509,r));
       if(kind==8.)c=vec3(.024,.029,.039);
       float catchLight=pow(sat(dot(R,normalize(vec3(-.44,.541,.743)))),91.)+.64*pow(sat(dot(R,normalize(vec3(.57,.63,.57)))),64.);
       vec3 glint=vec3(1.)*catchLight+skylight*(.068+.43*rim)*smoothstep(.14,.73,R.y);
       if(kind==9.)glint+=vec3(.95,.969,.90);
       gl_FragColor=vec4(film(c*c*(1.-night*.68)+glint),1.);return;
    }else if(kind==10.){c=vec3(.209,.196,.215)*(.784+.28*fn);if(tag.w==0.)c*=.61;spec=.113;}
    else if(kind==11.)c=vec3(.776,.774,.739)*(.739+.34*fn);
    else if(kind==12.){c=vec3(.558,.344,.323)*(.644+.57*fn)*tone*(.91+.091*sin(L.y*22.));spec=.069;}
    else c=vec3(.149,.129,.118);
    if(feather){
       float h=abs(u-.5)*2.;
       float rib=(v-.128*h)*mix(166.,581.,step(3.,kind));
       float detail=1.-smoothstep(.42,2.682,fwidth(rib));
       float fuz=.093*sin(rib)*detail+.06*sin(rib*2.11+.671*noise)*detail;
       float edge=smoothstep(.83,1.,h);
       float shaft=exp(-h*53.);
       if(kind!=2.){
          float tuft=(v-h*.121)*mix(71.,173.,step(3.,kind));
          float s=valueN(vec2(tuft,h*.69+tone*7.431));
          float barb=(.55*s+.45*noise-.5)*detail;
          float fading=1.-smoothstep(.46,1.36,fwidth(rib));
          c*=1.+.492*fuz+.149*barb+.115*shaft*fading+.045*edge-.061*smoothstep(.843,1.,v);
          if(kind>=4.&&h>.81&&s>.943&&detail>.66)discard;
          n=normalize(n+vec3(.075,.088,.053)*(fuz+barb));
       }
       c*=.968+.066*fn;
    }
    if(kind<6.||kind>=14.)c*=variation.x*vec3(1.+variation.y*.061,1.,1.-.055*variation.y);
    vec3 key=normalize(mix(sun,vec3(-.67,.747,.465),.48));
    float visibility=featherShade(P,n,key);
    float diffuse=sat(dot(n,key)*.72+.28)*(.327+.673*visibility);
    float sil=pow(1.-nv,2.71);
    vec3 illum=skylight*(.81+.421*n.y)+fill*(.585-.36*n.y)+sunlight*sunLux*(.114+diffuse*.947+light*(.146+.854*visibility)*sat(dot(n,sun))*1.136);
    vec3 outC=pow(max(c,vec3(.0)),vec3(2.16))*illum*occl;
    outC+=sunlight*sunLux*(sil*.053*(.58+1.11*light)+pow(sat(dot(R,key)),24.)*spec*.47);
    outC+=skylight*spec*(.117+.374*rim);
    outC*=mix(.48,1.,smoothstep(-.87,10.31,L.y)+flapping.x*.41);
    gl_FragColor=vec4(film(outC)+grain(),1.);
 }`;
export class Pigeon {
  constructor(scene,w,rng){
    let d=rng();
    this.motion=new FeatherMotion(d*19.84);
    this.u={...w.uniforms,...this.motion.u,...localLight(),soar:U(0),posture:U(new T.Vector4()),flapping:U(new T.Vector4()),variation:U(v3(.876+.259*d,2.*rng()-1.,rng()<.45?.7:.05))};
    this.mesh=new T.Mesh(plumage(3),new T.ShaderMaterial({uniforms:this.u,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide}));
    this.mesh.frustumCulled=false;this.mesh.name='Columba livia';scene.add(this.mesh);
    this.kind='pigeon';this.lod=3;this.scale=.909+.141*rng();this.mesh.scale.setScalar(this.scale);
    this.phase=rng()*128;this.blink=2.97+rng()*2.24
  }
  pose(a,t){
    const tau=this.phase+t,air=a.open||0;
    let scan=.482*Math.sin(tau*.861)+.348*Math.sin(tau*1.446);
    let incline=.059*Math.sin(tau*1.673)+.138*Math.cos(tau*.817);
    const end=tau%this.blink,b=smooth(0.,.047,end)*(1.-smooth(.051,.126,end));
    const pick=smooth(.12,.44,tau%8.89)*(1-smooth(.55,.919,tau%8.89));
    this.u.posture.value.set(scan*(1.-.84*air),incline+pick*.284-air*.37,(.103*Math.sin(tau*5.06)+pick*.537+a.crouch*.65)*(1.-air),b);
    this.u.flapping.value.set(air,a.beat,a.flare||0,a.bank);
    this.u.soar.value=a.coast||0;
    this.motion.step(t,this.u.posture.value.x,Math.cos(a.beat-.5)*air*(1.-this.u.soar.value),a);
    this.mesh.position.copy(a.center);this.mesh.position.y-=air*.109*this.scale;
    this.mesh.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')
  }
  level(pixels,force=false){
    let next=force?0:pixels>298?0:pixels>108?1:pixels>39?2:3;
    if(!force&&Math.abs(next-this.lod)===1&&Math.abs(pixels/[298,108,39][Math.min(this.lod,next)]-1)<.123)return;
    if(this.lod!==next){this.lod=next;this.mesh.geometry=plumage(next)}
  }
  dispose(scene){scene.remove(this.mesh);this.mesh.material.dispose()}
}
