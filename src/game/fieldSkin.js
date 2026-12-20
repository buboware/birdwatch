import {cornea} from './cornea.js';
import {localShade} from './localShade.js';
import {common} from './core.js';
import {surface,GLSL} from './habitat.js';

export const fieldVS=`
attribute vec3 extended, flightN;
attribute float hemi;
attribute vec4 pigment,joint;
uniform vec4 bindPair[112];
vec3 swing(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
uniform vec4 loft,slip;
uniform float deployment,clutch,heronPull,tTime,rodent,raptor,rockDove,crestRoot;
varying vec3 P,N,L;
varying vec4 albedo;
varying vec3 barb;
varying float skyView,crest;
void main(){
  float o=deployment,id=joint.w/255.,k=pigment.w;
  bool collar=heronPull>.5 && joint.x>=12. && joint.x<19.;
  float action=collar?heronPull-1.:o;
  skyView=mix(mod(hemi,16.),floor(hemi/16.),action)/15.;
  vec3 a=extended/2047.;
  float gather=(k==11.||k==14.||k==10.)&&position.y<.79?clutch:action;
  vec3 p=mix(position,a,gather);
  if((raptor+rockDove)>.5&&(k<3.||k==7.)&&o>0.){
     // Breast feathers lie down in a fast glide, shortening the keel's
     // ventral profile. The effect goes to zero at the throat.
     vec3 up=normalize(vec3(0.,.792,-.611));
     float bulge=-dot(p-vec3(0.,4.91,-.089),up);
     float settle=smoothstep(1.06-.222*raptor,2.87-.477*raptor,bulge)*(1.-smoothstep(5.73,7.1,p.y));
     p+=up*settle*o*(.731*raptor+.269*rockDove);
  }
  vec3 m=normal,d=flightN;
  if(k>=3.&&k<=4.&&d.y<0.)d=-d;
  vec3 n=normalize(mix(m,d,gather)+vec3(.0001));
  float t=uv.y,u=uv.x*2.-1.;
  L=position;
  crest=(joint.x>=crestRoot&&joint.x<crestRoot+6.)?1.:0.;
  if((k>0.&&k<8.)||k==12.){
     float root=t*t*(1.13-.13*t);
     float along=dot(position,vec3(.89,.55,1.13));
     float wave=sin(5.1*tTime+along+.73*id-.3*t);
     float tremble=sin((10.1+2.54*id)*tTime+id*5.519-t);
     float lift=.59*loft.x+.053*wave+.031*tremble+.054*slip.w+.187*slip.z*wave;
     float lean=.082*loft.y+.0097*wave+.013*tremble;
     if(crest>.5){
        // Rachis, vane and frayed edge share the same bend, measured
        // from the root of the crest bone, independent of grid UVs.
        float j=joint.x-crestRoot;
        float depth=(1.744-.207*j-position.z)/(3.33-.174*j);
        float tip=smoothstep(.018,1.04,depth);
        float bend=sin(4.47*tTime-.281*j-1.071*depth+.25*position.x);
        float rock=.041*slip.z+.033*loft.z+.033*bend;
        p.x+=tip*(.049*loft.y+.018*sin(6.11*tTime+.341*j-depth));
        p.y+=tip*rock;p.z+=tip*(.013*bend+.021*loft.w);
        n.z+=tip*rock*.42;
     }else if(k==4.||k==5.){
        p.y+=root*(.042*wave+.104*loft.z+o*(loft.z*(.083+.058*u)+.12*(id-.5)));
        p.x+=root*lean*.372;
        p.z+=root*(.06*loft.w+.023*wave);
        n.y+=.017*wave*root;n.z+=.018*loft.z*root;
     }else if(k==12.){
        p.y+=rodent*root*(.073*sin(28.4*tTime+id*.51)+.034*tremble);
     }else{
        float len=k==3.?.243:k==1.?.106:k==2.?.067:k==7.?.03:.053;
        vec3 axis=cross(n,vec3(.04,-.619,-.81));
        p+=root*len*(n*lift+axis*(lean+loft.y*.159));
        n+=axis*(.033*tremble+.046*wave)*t;
     }
  }
  int i=2*int(joint.x);
  vec4 rot=bindPair[i],shift=bindPair[i+1];
  if(joint.z>.1){
     int j=2*int(joint.y);
     float t=joint.z/255.;
     vec4 b=bindPair[j];
     float h=dot(rot,b)<0.?-1.:1.;
     rot=mix(rot,h*b,t);
     shift=mix(shift,h*bindPair[j+1],t);
     float sc=inversesqrt(max(dot(rot,rot),.000001));
     rot*=sc;shift*=sc;
  }
  vec3 tr=2.*(rot.w*shift.xyz-shift.w*rot.xyz+cross(rot.xyz,shift.xyz));
  vec4 w=modelMatrix*vec4(swing(rot,p)+tr,1.);
  N=normalize(mat3(modelMatrix)*swing(rot,n));P=w.xyz;
  albedo=vec4(pigment.xyz/255.,k);barb=vec3(u,t,id);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
import {furHeat} from './thermal.js';
export const fieldFS=common+GLSL+surface+localShade+cornea+furHeat+`
varying vec3 P,N,L;
varying vec4 albedo;
varying vec3 barb;
varying float skyView,crest;
uniform vec3 tint;
uniform float deployment,rodent,raptor,rockDove,wetBill,heronPull,portraitType;
float strand(float phase){
  float filt=1.-smoothstep(.19,.675,fwidth(phase));
  return (sin(phase*6.2831853)+.43*sin(phase*3.313+1.))*filt;
}
void main(){
  if(mirrorCut>.5&&P.y<level(P.z)-.027)discard;
  vec3 n=normalize(N),V=normalize(cameraPosition-P);
  if(dot(V,n)<0.)n=-n;
  float k=floor(albedo.w+.5),u=barb.x,a=abs(u),v=barb.y,id=barb.z;
  vec3 color=albedo.rgb;
  float f=texture(density3,L*.158).x;
  float detail=1.-smoothstep(.046,.212,length(fwidth(L)));
  float grainy=(valueN(L.xz*48.+L.y*vec2(5.78,-8.79))-.5)*detail;
  float spec=.037,occ=1.,fluff=0.,fibreLight=0.;
  bool eye=k==8.||k==9.||k==16.;
  if(infrared>.5){
      float plumage=k>=3.&&k<=5.?.432:k==2.?.711:k==7.?.612:.655;
      float temp=eye||k==15.?.994:k==10.?.898:k==11.?.59:k==14.?.76:plumage;
      float spread=.132*(f-.5)+.044*grainy+.093*(id-.5)-.084*smoothstep(.54,.977,v);
      gl_FragColor=warmBody(n,V,min(.992,temp+.113*rodent),eye?.006:spread);
      return;
  }
  if(k<8.||k==13.){
    float grey=dot(color,vec3(.26,.57,.17));
    color=mix(color,vec3(grey),.126+.13*raptor);
    color+=vec3(.013,.009,.004)*raptor;
  }
  if(k==0.||k==13.){
     // Short directional fibres between the contour tracts.
     vec2 fiber=vec2((L.x+.08*L.z)*48.,(L.y-.16*L.z)*6.4);
     float wave=valueN(fiber*.198+vec2(f*3.23,L.y*.391));
     float m=valueN(fiber+vec2(wave*2.3,f*3.))+valueN(fiber*1.835+wave)-1.;
     color*=tint*(.963+.071*f+.108*m*detail+.105*grainy);
     fluff=.41;
  }else if(k<8.){
     float feather=step(k,5.),flight=step(3.,k)*feather;
     float rake=mix(.217+.226*id,.146,flight);
     float w=v-a*(rake+.096*sin(id*21.+a*3.4)+.143*smoothstep(.48,1.,v))-.043*u;
     float ribs=mix(32.,mix(56.,127.,step(4.,k)),flight)*(.909+.197*id);
     float phase=(w+.0125*sin(v*14.+a*2.+id)+.003*sin(a*8.+v*33.))*ribs+id*182.01;
     phase+=.572*valueN(vec2(phase*.471,a*2.988+id*11.67));
     float stripes=strand(phase);
     float small=1.-smoothstep(.227,.899,fwidth(phase));
     float streak=valueN(vec2(phase*.883,3.661*a+id*33.1));
     float opening=1.-smoothstep(.44,1.17,fwidth(u));
     float spine=exp(-a*mix(67.,118.,flight))*opening;
     float end=smoothstep(.67,1.,a);
     float shaft=spine*mix(.167,.367,flight)*(1.-smoothstep(.14,.917,v));
     float rosette=(valueN(vec2(w*8.727+id*81.31,a*.918+id*27.358))-.5)*(1.-smoothstep(.04,.156,fwidth(w)));
     // Barbs split into smaller fans along the web. Fade both octaves
     // analytically as their projected widths approach a pixel.
     float branches=strand(phase*2.391+.743*streak+id*11.782);
     float tipNoise=valueN(vec2((u+.243*v)*14.61+id*23.46,4.*v+id));
     float wisps=valueN(vec2((u-.21*v+.04*tipNoise)*32.7+id*96.5,v*5.36+id*41.796));
     float tuftDetail=(1.-smoothstep(.012,.083,fwidth(u)))*(1.-flight);
     float blade=1.+small*(.217*(streak-.5)+.041*stripes+.021*branches)+.097*grainy+.74*shaft+.141*rosette;
     blade+=tuftDetail*(wisps-.5)*.236;
     blade*=1.+.096*opening*smoothstep(.37,.97,v)*(tipNoise-.487);
     vec3 dx=dFdx(P),dy=dFdy(P);
     vec3 axis=dy*dFdx(u)-dx*dFdy(u);
     float mag=dot(axis,axis);
     axis*=inversesqrt(max(mag,1.e-21));
     vec3 h=normalize(V+sun+vec3(.00002));
     float ht=dot(axis,h);
     fibreLight=pow(max(0.,1.-ht*ht),12.)*sat(dot(n,h))*step(1.e-21,mag)*mix(.014,.027,flight);
     // Subpixel barb lines go to their average before they shimmer.
     color*=tint*blade*(.964+.082*id)*(.985+.052*(f-.5));
     // Split the tips along the direction of individual barbs. Fade
     // the notches below sampling resolution so distant feathers stay whole.
     float nap=1.-smoothstep(.009,.056,fwidth(u));
     float tuft=valueN(vec2((u+.473*v)*26.+id*100.,v*3.871+id*79.));
     float lip=(1.-flight)*smoothstep(.641,.962,v);
     if(k<6.&&a>1.-(.196+.154*lip)*(1.-streak)*small*end)discard;
     if(k<3.&&v>1.-.235*nap*lip*tuft*tuft)discard;
     occ=mix(.803,1.,smoothstep(.068,.779,v));
     float fan=length(axis)>.2?1.:0.;
     vec3 lateral=normalize(cross(axis,n)+vec3(.000001));
     n=normalize(n+lateral*(.081*(stripes+.42*branches)*small+.096*(streak-.5)*small+.122*rosette)*fan);
     if(k==7.)occ=.987;
     n=normalize(n+vec3(.029,-.027,.038)*stripes*small);
     fluff=mix(.92,.573,flight);spec=k==7.?.012:.031+.026*flight;
     if(k==4.&&raptor>.5){
         // Paler barred underside of the long remiges.
         // Base the side on the feather, including its bank and upstroke.
         float under=(1.-smoothstep(-.13,.055,dot(N,V)))*deployment;
         float transverse=v+.047*a*a+.016*u+.029*valueN(vec2(v*8.,id*12.));
         float band=.52+.45*strand(transverse*6.32+.318*id);
         vec3 barred=mix(vec3(.316,.312,.303),vec3(.752,.684,.574),smoothstep(.296,.917,band));
         color=mix(color,barred*blade,under*.817*(1.-smoothstep(.658,.966,v)));
     }
  }else if(eye){
     spec=.893;
     if(k==8.){
        float theta=(u+1.)*3.14159265;
        float rad=v;
        float upper=sin(theta)*rad;
        float ciliary=1.-smoothstep(.003,.049,fwidth(u));
        float lacuna=valueN(vec2(65.4*u+rad*.75,rad*11.14+3.71*u));
        float spoke=valueN(vec2(121.3*u+sin(v*6.1)*.379,v*1.71));
        float fleck=valueN(vec2(44.7*u+.223*spoke,rad*8.45));
        float stria=.48*(spoke-.5)+.31*(fleck-.5)+.093*strand(u*107.6+rad*.258+.27*spoke);
        color*=.953+ciliary*(stria+.201*(lacuna-.5))-.196*smoothstep(.824,.994,rad)-.195*smoothstep(.19,.988,upper);
        color=mix(color,vec3(dot(color,vec3(.299,.587,.114))),.056);
        color*=mix(vec3(1.046,.977,.893),vec3(.784,.831,.968),smoothstep(.824,.966,rad));
     }
  }else if(k==10.||k==14.||k==15.){
     float relief=strand(v*18.4+grainy*.63);
     color*=.947+(k==14.?.061:.016)*relief+.129*grainy+.146*(f-.5);spec=.067;
     if(k==15.&&raptor>.5){
         // Wet, faintly blue-grey membrane with a warmer leading edge.
         color*=.978+.022*strand(v*53.+grainy*.019);
         spec=.136;
     }
     if(k==10.&&portraitType==3.&&L.y>6.){
        color=mix(color,vec3(dot(color,vec3(.21,.689,.101))+.034),.57);
        spec=.038;
     }
     if(k==10.&&raptor>.5){
         // Skin around the cere and orbit is pebbled and paler at the
         // folds. Both noise octaves are locked to the head in bind space.
         float fine=1.-smoothstep(.003,.027,length(fwidth(L)));
         float pebble=valueN((L.zy+L.x*vec2(.39,-.14))*83.+f)-.5;
         float ridge=strand(26.1*u+1.24*v+grainy*.22);
         color=mix(color,vec3(dot(color,vec3(.26,.58,.16))),.147);
         color*=1.+fine*(pebble*.187+ridge*.021);
         n=normalize(n+fine*(grainy*vec3(.054,-.041,.023)+pebble*vec3(.086,.095,-.088)));
     }
  }else if(k==11.){
     float striation=strand(u*40.6+v*.86+f*1.7+.28*grainy);
     color*=.948+.114*f+.104*grainy+.022*striation;spec=.113;
     if(portraitType==1.&&L.y>4.){
         // A soft satin finish on the culmen, with fine wear running all
         // the way down the bill. Fade out the relief at grazing angles.
         float fine=1.-smoothstep(.003,.031,length(fwidth(L)));
         float horn=valueN(vec2(3.71*L.z+L.x,39.*L.y+11.2*L.x)+grainy*.27)-.5;
         color*=1.+fine*(.14*horn+.027*striation);
         n=normalize(n+vec3(.034,-.039,.016)*horn*fine);
         spec=.074;
     }
     if(portraitType==3.||portraitType==4.){
         // Wear follows the keratin growth direction. Keep a matte graphite
         // midtone on the large maxilla, even on the unlit side.
         float fine=1.-smoothstep(.002,.034,length(fwidth(L)));
         float ridges=valueN(vec2(97.*u+3.21*v+grainy,9.21*v-.83*u));
         float ripple=strand(u*113.3+v*3.116+ridges+.124*grainy);
         float wearField=valueN(vec2(L.x+L.y*.51,L.z-L.y*.774)*8.3);
         color*=1.+fine*(.179*(ridges-.5)+.047*ripple)+.32*(wearField-.5);
         color+=vec3(.099,.102,.106)*(portraitType==3.?1.161:.433)*(.68+.32*wearField);
         if(portraitType==3. && L.y>6.1){
            float bloom=valueN(L.zy*22.7+vec2(1.17*L.x,-2.7*L.x)+grainy*.24);
            color+=vec3(.069,.061,.051)*smoothstep(.42,.872,bloom+.027*ripple)*fine;
         }
         spec=.16; n=normalize(n+vec3(.039,.058,-.039)*(ridges-.5)*fine);
     }
     if(raptor>.5){
         color=mix(color,vec3(dot(color,vec3(.26,.58,.16))),.151);
         if(L.y>7.&&L.z>2.6){
             float tip=smoothstep(4.064,4.51,L.z);
             float surface=1.-smoothstep(.003,.024,length(fwidth(L)));
             float grain=valueN(vec2(99.3*u+1.28*v+grainy,8.262*v+L.y-.13*u))-.5;
             float polish=strand(134.*u+v*2.26+grain+L.y);
             color*=.958+surface*tip*(.141*grain+.026*polish)+.041*f;
             n=normalize(n+surface*tip*vec3(-.036,.048,.018)*(grain+.287*polish));
             spec+=.128*tip;
         }
     }
     n=normalize(n+vec3(.016,.011,-.013)*striation);
  }
  if(rockDove>.5&&k<=2.){
     // Angle-dependent structural colour within the short lateral
     // hackles. Grey, shaded and grazing tracts remain visible.
     float spread=L.y+.324*(f-.5)+.219*(id-.5);
     float neck=smoothstep(4.561,6.671,spread)*(1.-smoothstep(7.12,8.714,spread))*smoothstep(-.421,1.771,L.z);
     vec3 m=normalize(V+sun*.573);
     float incidence=sat(dot(m,n));
     float phase=2.577*incidence+.32*(f-.5)+.183*(id-.5)+.963*(L.y-6.986);
     float hue=smoothstep(-.63,.57,sin(phase*2.07-2.47));
     vec3 mineral=mix(vec3(.349,.247,.321),vec3(.173,.339,.311),hue);
     color=mix(color,mineral,neck*(.181+.524*incidence)*(.54+.46*v));
     color+=mineral*(.342*neck*pow(incidence,3.2)*(.55+.45*id));
     fibreLight+=neck*.039*pow(incidence,3.);
  }
  float forwardGlow=smoothstep(.267,.698,dot(-V,sun))*(1.-night);
  vec3 key=normalize(mix(sun,vec3(-.63,.616,.412),.27));
  float visibility=featherShade(P,n,key);
  float mask=sunMask(P,1.)*(.14+.86*visibility);
  vec3 R=reflect(-V,n);
  float nv=clamp(dot(V,n),0.,1.),sil=pow(1.-nv,2.241);
  float diffuse=sat(dot(n,key)*.814+.186);
  float accessible=mix(.309,1.,pow(sat(skyView),.626));
  if(k==7.)accessible=mix(accessible,1.,.13);
  if(eye)accessible=mix(accessible,1.,.31);
  if(k==15.&&raptor>.5)accessible=mix(accessible,1.,.69);
  vec3 direct=sunlight*sunLux;
  vec3 bounce=skylight*(.641+.413*n.y)+fill*(.706-.43*n.y);
  vec3 illum=bounce*accessible*(.703+.297*visibility);
  illum+=forwardGlow*(.23*skylight+.36*fill)*accessible*sat(dot(V,n)+.284);
  illum+=direct*(.034*accessible+(.071+1.118*visibility)*diffuse*mix(.257,1.,accessible)+mask*sat(dot(n,sun))*1.17*mix(.08,1.,accessible));
  vec3 outC=pow(max(color,vec3(.011)),vec3(2.174))*illum*occ;
  if(eye){
     outC+=forestLight(R,V,key,p5(1.-nv),visibility*accessible);
     outC+=forwardGlow*color*color*fill*accessible*.41;
     if(portraitType>.5){
       // Broad daylight reflected by a convex cornea. A smaller glint
       // stays inside the reflected sky aperture as the head turns.
       vec3 pane=normalize(V+.622*vec3(-.354,.926,-.122)+key*.126);
       float agreement=sat(dot(R,pane));
       float ease=1.-smoothstep(.08,.41,length(fwidth(R)));
       float skyGap=pow(agreement,23.)*.121+pow(agreement,237.)*1.62;
       vec3 skyOpening=mix(zenith,skylight,.781)+vec3(.224,.22,.204);
       outC+=skyOpening*skyGap*mix(.469,1.,ease)*(.679+.391*visibility)*(1.-.7*night);
       if(k==8.){
          float ring=smoothstep(.529,.627,v)*(1.-smoothstep(.765,.967,v));
          outC+=vec3(.133,.087,.047)*ring*color*accessible;
       }
     }
  }else{
     float over=sat(.28+.72*dot(n,key));
     float rim=sil*(.009+.041*fluff)*(.23+1.88*mask+.83*visibility*over)*accessible;
     float soot=1.;
     if(portraitType>.5&&fluff>.0)soot=mix(portraitType==1.?.214:.361,1.,smoothstep(.146,.682,dot(color,vec3(.24,.62,.14))));
     outC+=direct*(soot*(rim+fibreLight*(.23+mask*.77)*accessible)+.742*visibility*accessible*pow(sat(dot(R,key)),mix(14.,62.,sat(spec*5.)))*spec);
     outC+=skylight*spec*(.093+.523*p5(1.-nv))*accessible;
     if(portraitType==1.&&k<8.){
        float ink=1.-smoothstep(.138,.304,dot(color,vec3(.23,.641,.129)));
        float teal=sat(n.y*.508+.492);
        vec3 lustre=mix(vec3(.021,.067,.112),vec3(.016,.092,.115),teal);
        outC+=skylight*ink*lustre*accessible*fluff*(.074+.286*teal*sil+.098*f);
     }
     float back=sat(dot(-V,sun));
     outC+=direct*soot*fluff*sil*pow(back,1.61)*(.126+.352*visibility+.198*mask)*accessible;
     // A translucent lemon crest transmits more than opaque white
     // body down. The shaft and overlapping bases still cast shadows.
     if(crest>.5){
        float litWeb=.131+.467*accessible+.402*visibility;
        float base=litWeb*(.128+.572*forwardGlow);
        float scatter=.218+.349*smoothstep(.266,.874,v)+.318*sat(-dot(n,sun));
        outC+=direct*base*scatter*color*vec3(.913,1.106,.568);
        outC+=skylight*color*vec3(.119,.093,.054)*accessible;
     }
     // Thin vanes transmit a fraction of the key in backlight.
     // Translucency builds along the free end of the feathers. Shield
     // the sockets and the beak from the halo on the surrounding down.
     float openTip=smoothstep(.316,.981,v)*smoothstep(.081,.817,skyView);
     float fibrils=k==7.?1.:k==2.?.468:k==1.?.374:.181;
     float grazing=sil*(.141+.221*visibility)+.169*sat(-dot(n,sun));
     outC+=direct*soot*forwardGlow*fluff*openTip*fibrils*grazing*(.673+.327*color)*1.783;
     float thin=(k==4.||k==5.)?.236:k==7.?.292:.078;
     outC+=direct*fluff*thin*pow(color+vec3(.009),vec3(1.57))*sat(-dot(n,sun))*accessible*(.41+.59*visibility);
  }
  if(wetBill>.001&&(L.y>6.||heronPull>.5)&&L.z>.959&&k==11.){
     float thin=wetBill*smoothstep(.977,2.432,L.z);
     float outerBill=heronPull>.5?smoothstep(.385,.667,abs(u)):1.;
     float glint=pow(sat(dot(R,key)),119.)*outerBill;
     outC*=1.-thin*.151;
     outC+=thin*(direct*glint*(heronPull>.5?.467:2.29)*visibility+mix(skylight,fill,smoothstep(-.4,.36,-R.y))*(.061+.274*p5(1.-nv)));
  }
  outC*=mix(.743,1.,sat(smoothstep(-.26,mix(5.61,1.69,rodent),L.y)+deployment));
  if(k<8.||k==13.){
     float snow=smoothstep(.564,.972,dot(albedo.rgb,vec3(.273,.602,.125)));
     float lum=dot(outC,vec3(.225,.691,.084));
     outC/=1.+snow*(.084+.301*max(.0,lum-.37));
  }
  gl_FragColor=vec4(film(outC)+grain(),1.);
}`;
