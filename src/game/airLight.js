import {common} from './core.js';
import {surface,GLSL} from './habitat.js';
export const vertex=`
   attribute vec4 bio;
   varying vec3 P,N;
   varying vec4 id;
   uniform float tTime;
   void main(){
      P=position;N=normal;id=bio;
      if(bio.z==1.)P.xz+=vec2(.024,.013)*bio.y*sin(tTime*1.36+P.x*.56+P.z*1.4);
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`;
export const fragment=common+GLSL+surface+`
varying vec3 P,N;
varying vec4 id;
uniform sampler2D tgranite,tsoil,tlitter,tmoss,tbark,tstones,tnormalBark,tfronds,tfrondsN,tfrondsA;
void main(){
  if(mirrorCut>0.&&P.y<level(P.z)-.058)discard;
  vec3 V=P-cameraPosition;float d=length(V);V/=d;
  vec3 n=normalize(N);if(dot(n,V)>0.)n=-n;
  float leaf=0.,shine=.041,ao=1.;
  float h=P.y-level(P.z);
  float v=texture(density3,P*.124).r;
  float t=texture(density3,P*.337).r;
  float wet=1.-smoothstep(-.28,.616,h);
  vec3 a;
  if(id.z<.5){
    float steep=smoothstep(.14,.527,1.-n.y+.45*(t-.5));
    vec2 st=P.xz*.49+.048*v;
    vec3 soil=texture2D(tsoil,st).rgb;
    vec3 leafbed=texture2D(tlitter,st*1.31).rgb;
    vec3 grit=texture2D(tstones,P.xz*.66).rgb;
    vec3 rock=texture2D(tgranite,vec2(P.x+P.z,P.y+.26*P.x)*.327).rgb;
    a=mix(mix(soil,leafbed,.68*v+.18),grit,1.-smoothstep(.0,.66,h))*vec3(.79,.87,.69);
    a=mix(a,rock*vec3(.72,.85,.83),steep);a*=a;
    float grass=smoothstep(.172,.794,id.w+.246*(t-.5))*smoothstep(.058,.634,h)*(1.-steep);
    a=mix(a,mix(vec3(.037,.087,.02),vec3(.128,.172,.044),smoothstep(.25,.83,v*.71+t*.29)),grass);
    a*=.74+.56*t;ao=.54+.48*v+.11*grass;shine+=.345*wet;
  }else if(id.z<1.5){
    float alpha=texture2D(tfrondsA,id.xy).r;
    if(alpha<mix(.467,.293,smoothstep(2.,22.,d)))discard;
    vec3 albedo=texture2D(tfronds,id.xy).rgb;
    vec3 normalMap=texture2D(tfrondsN,id.xy).rgb-.5;
    n=normalize(n+vec3(normalMap.xy,normalMap.z-.398)*.621);
    a=albedo*albedo*vec3(.729,1.182,.643)*id.w;
    leaf=1.;shine=.172;ao=.75;
  }else if(id.z<2.5){
    vec3 bark=texture2D(tbark,id.xy).rgb;
    vec3 moss=mossPatch(tmoss,id.xy*.43);
    a=mix(bark,moss*vec3(.53,.84,.57),smoothstep(.457,.753,.58*v+.42*t))*id.w;
    a*=a;ao=.69+.23*t;
    if(d<12.)n=normalize(n+(texture2D(tnormalBark,id.xy).xzy-.5)*.73);
  }else{
    vec3 r=P*vec3(.386,.493,.371);
    float filigree=texture(density3,r+vec3(.0,tTime*.003,.0)).r;
    float pocket=smoothstep(.28,.68,.36*v+.64*filigree);
    float tuft=texture(density3,P*1.052).r;
    float breakup=.29*filigree+.22*pocket+.49*tuft;
    float rim=p5(1.-sat(abs(dot(V,n))));
    float detail=texture(density3,P*2.487).r;
    float volume=mix(.633,.327,smoothstep(3.,40.,d))+.213*rim;
    if(breakup*.83+detail*.17<volume*(1.-.25*smoothstep(66.,191.,d)))discard;
    vec3 fine=mossPatch(tmoss,(P.xz*.64+.23*P.y));
    a=mix(vec3(.015,.051,.021),vec3(.072,.151,.029),clamp(.93*pocket+.22*t,0.,1.))*id.w*(.49+fine);
    a*=.68+.64*detail;leaf=.82;ao=.44+.5*pocket;n=normalize(n*.6+vec3(tuft-.41,t-.37,filigree-.5)*1.42);
  }
  float cover=smoothstep(7.,20.,h);
  float l=d<25.?sunMask(P,1.):(.138+.266*v);
  l=mix(l,.34+.61*v,cover);
  if(id.z<.5)l=max(l,.66*id.w*(.57+.54*v));
  float scatter=leaf*pow(sat(dot(V,sun)),2.);
  float ndl=dot(n,sun);
  vec3 gi=(.58+.46*n.y)*skylight*vec3(.53,.65,.5)+fill*vec3(.27,.42,.28);
  vec3 light=a*(1.-.31*wet)*(gi*ao+sunlight*sunLux*(3.03*l*(max(0.,ndl)+.75*leaf*max(0.,-ndl)+.094)+.65*scatter*l+leaf*.058));
  light+=shine*sunlight*sunLux*l*pow(sat(dot(reflect(V,n),sun)),37.);
  light+=skylight*shine*(.67+.54*v)*(p5(1.-sat(dot(-V,n)))+.06);
  float depth=1.-exp(-max(0.,d-13.)*(.0091+.0058*(1.-cover)));
  float fall=smoothstep(129.,204.,d);
  vec3 sky=mix(haze*.57,horizon*.773,fall);
  light=mix(light,sky,max(depth*.882,fall));
  gl_FragColor=vec4(film(light)+grain(),1.);
}`
