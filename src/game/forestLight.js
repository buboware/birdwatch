import {common} from './core.js';
import {shoreBend} from './waders.js';
import {twig} from './twig.js';
import {GLSL,surface} from './habitat.js';
export const vs=shoreBend+`
attribute vec4 bio;
attribute vec3 base;
varying vec4 id;
varying vec3 P,N,C;
uniform float tTime;
void main(){
 #ifdef USE_INSTANCING
 id=vec4(0.);P=(instanceMatrix*vec4(position,1.)).xyz;C=vec3(1.);N=normal;
 #else
 id=bio;C=base;P=position;N=normal;
 if((bio.z<1.5&&bio.z>.5)||bio.z==5.||bio.z==6.){
    partLeaves(P,bio.z==5.?bio.w:smoothstep(.0,.42,bio.y));
    float sw=sin(.92*tTime+position.x*.79+position.z*1.7)+.37*sin(tTime*1.71+position.y*2.);
    P.xz+=vec2(.017,.014)*sw*(bio.z==5.?.32:bio.y)*min(1.,max(0.,position.y*.60+.13));
 }
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
export const depthFS=`varying vec4 id;uniform sampler2D tfernAlpha;void main(){if(id.z==5.&&texture2D(tfernAlpha,id.xy).r<.48)discard;gl_FragColor=vec4(1.);}`;
export const fs=common+GLSL+surface+`
varying vec3 P,N,C;
varying vec4 id;
uniform sampler2D tbark,tnormalBark,tsoil,tnormalSoil,tstones,tnormalStones,trock,tnormalRock,tfern,tfernAlpha,tfernNormal,tlitter,tmoss;
uniform float leafWet;
${twig}
vec3 lin(vec3 c){return c*c;}
vec3 bump(vec3 normal,vec2 uv,vec3 raw,float amount){
 vec3 n=raw*2.-1.;
 n.xy*=amount;
 vec3 a=dFdx(P),b=dFdy(P);vec2 dx=dFdx(uv),dy=dFdy(uv);
 vec3 e=cross(b,normal),f=cross(normal,a);
 vec3 t=e*dx.x+f*dy.x, w=e*dx.y+f*dy.y;
 float k=inversesqrt(max(max(dot(t,t),dot(w,w)),1.e-15));
 return normalize(normal*max(.4,n.z)+k*(t*n.x+w*n.y));
}
void main(){
 if(mirrorCut>0.&&P.y<level(P.z)-.058)discard;
 vec3 view=P-cameraPosition;float d=length(view);view/=d;
 vec3 n=normalize(N);if(dot(view,n)>0.)n=-n;
 vec3 a=C;float k=id.z;float spec=.0,leaf=.0,ao=1.,gloss=16.,wet=0.;
 float proj=dot(view,sun);
 float fineFade=1.-smoothstep(4.,15.,d);
 float tNoise=texture(density3,P*.127).x;
 float mask=texture(density3,P*.043+vec3(0.,.32,.17)).x;
 if(k==5.){
   float cov=texture2D(tfernAlpha,id.xy).r;
   if(cov<.41)discard;
   vec3 fern=texture2D(tfern,id.xy).rgb;
   a=lin(fern)*C;leaf=1.;spec=.19;gloss=53.;
   n=bump(n,id.xy,texture2D(tfernNormal,id.xy).rgb,.52*fineFade);
   ao=.46+.52*clamp(id.w,0.,1.);
 }else if(k==1.||k==6.){
    vec2 uv=id.xy;float u=abs(uv.x),v=uv.y;
    float edge=smoothstep(.31,.97,u);
    float rib=(v-.182*u+.064*u*u+.044*v*u)*(11.+mod(id.w,14.));
    float fine=1.-smoothstep(.13,.68,fwidth(rib));
    float tear=hash12(vec2(floor(rib*.72)+id.w,93.1));
    if(k==1.&&u>.5+tear*.95&&abs(fract(rib*.72)-.5)<.042&&fine>.43)discard;
    float vein=exp(-abs(fract(rib)-.5)*31.)*fine,mid=exp(-u*82.);
    vec3 pat=mossPatch(tmoss,uv*vec2(.11,.16)+vec2(id.w*.017,.32));
    float freckles=valueN(id.xy*vec2(44.,134.)+id.w);
    a*=vec3(.54)+1.42*pat+.19*tNoise+.14*freckles+.156*sin(rib*6.283)*fine;
    a+=a*vec3(.84,.55,.24)*(vein+.91*mid+.39*edge);
    a*=.52+.52*smoothstep(.0,.64,v);
    n=normalize(n+vec3(.053,.041,.039)*(cos(rib*6.283)*fine+.53*freckles)+vec3(.0,.13,.09)*uv.x);
    leaf=1.;spec=.31;gloss=64.;
    float drop=length(fract(id.xy*vec2(29.,69.))-.5);
    spec+=(1.-smoothstep(.04,.14,drop))*step(.63,freckles)*1.4*leafWet;
    ao=.51+.47*smoothstep(.0,.52,P.y);
 }else if(k>2.3&&k<2.6){
    gl_FragColor=vec4(woodFinish(P,n,-view,1.,0.)+grain(),1.);return;
 }else if(k==2.){
    vec2 p=id.xy;
    float moss=smoothstep(.56,.78,tNoise*.65+.39*mask+.19*n.y+.13*(1.-smoothstep(.0,1.45,P.y)));
    vec3 bark=lin(texture2D(tbark,p).rgb)*C;
    vec3 herb=lin(mossPatch(tmoss,p*.631+P.xz*.12));
    vec3 ink=lin(texture2D(tbark,p*2.46+vec2(.32,.1)).rgb);
    a=mix(bark,ink*.65,.23);
    a=mix(a,herb*vec3(.61,1.04,.46),moss);
    n=bump(n,p,texture2D(tnormalBark,p).rgb,.86*fineFade);
    spec=.082;gloss=28.;
    ao*=.37+.63*smoothstep(-.04,1.3,P.y);
 }else if(k==0.){
    vec2 uv=P.xz;
    float soil=bank(P);
    float b=1.-smoothstep(-.07,.66,soil+.17*(tNoise-.5));
    float wetbank=1.-smoothstep(-.12,.21,P.y-level(P.z));
    vec3 dirt=texture2D(tsoil,uv*.428+mask*.023).rgb;
    vec3 forest=texture2D(tlitter,mat2(.86,-.52,.52,.86)*uv*.54+vec2(.19,.3)).rgb;
    vec3 gravel=texture2D(tstones,uv*.77).rgb;
    vec3 floorColor=mix(lin(dirt)*vec3(.63,.89,.76),lin(forest)*vec3(.85,.9,.69),smoothstep(.27,.73,tNoise*.56+.63*mask));
    a=mix(floorColor,lin(gravel)*vec3(.93,.89,.73),b);
    a*=.68+.58*tNoise;
    vec2 scale=mix(vec2(.428),vec2(.77),b);
    vec3 norm=mix(texture2D(tnormalSoil,uv*.428).rgb,texture2D(tnormalStones,uv*.77).rgb,b);
    n=bump(n,uv*scale,norm,1.04*fineFade);
    spec=.056+.127*wetbank;gloss=33.;ao=.69+.24*mask;
    wet=wetbank;
 }else if(k==4.){
    vec3 t=P*.84+id.w;
    vec3 ax=pow(abs(n),vec3(3.5));ax/=dot(ax,vec3(1.));
    vec3 stone=texture2D(trock,t.xz).rgb*ax.y+texture2D(trock,t.zy).rgb*ax.x+texture2D(trock,t.xy).rgb*ax.z;
    vec2 rockUV=ax.y>max(ax.x,ax.z)?t.xz:(ax.x>ax.z?t.zy:t.xy);
    n=bump(n,rockUV,texture2D(tnormalRock,rockUV).rgb,.75*fineFade);
    wet=1.-smoothstep(-.07,.196,P.y-level(P.z)+.12*(mask-.54));
    a=lin(stone)*C;
    float moss=smoothstep(.533,.796,tNoise*.61+.236*n.y+.206*mask)*(1.-wet);
    a=mix(mix(a,vec3(dot(a,vec3(.261,.64,.099)))*vec3(.86,.95,1.04),.57),lin(mossPatch(tmoss,t.xz*.54))*vec3(.31,.47,.255),moss*.683);
    spec=.067+.58*wet;gloss=47.;
    ao=.47+.52*id.y;
 }else{
   float t=id.y,x=id.x,r=abs(x);
   float warm=.5+.5*cos(id.w*2.751);
   vec2 st=vec2(x,t*3.)+vec2(fract(id.w*.721),fract(id.w*.451))*12.;
   float veins=(t-.149*r-.07*x*t+.036*r*r+.005*sin(31.*t+id.w))*10.5;
   float ridge=abs(fract(veins)-.5);
   float band=fwidth(veins);
   float detail=1.-smoothstep(.06,.481,band);
   float minor=(1.-smoothstep(.004,.051+.52*band,ridge))*detail*(1.-r*r);
   float mainRib=1.-smoothstep(.009,.049+fwidth(x),r);
   float fineDot=valueN(st*16.53);
   float stain=.418*valueN(st*3.81)+.419*valueN(st*8.6)+.163*fineDot;
   float end=smoothstep(.65,1.,r+.147*(stain-.51));
   vec3 dry=mix(vec3(.063,.029,.011),vec3(.181,.104,.043),.179*warm+.693*stain);
   a=mix(dry,C*vec3(.785,.582,.347),.193);
   a*=.79+.29*stain+.162*fineDot-.286*end;
   a+=vec3(.078,.045,.012)*(minor*.83+mainRib*(1.-.71*t));
   a*=1.-.48*smoothstep(.688,.872,stain+.147*r);
   spec=.012+.019*stain;ao=.83;
   float notch=valueN(vec2(t*36.8+id.w,sign(x)));
   if(r>.841+.159*notch+.159*(1.-detail))discard;
 }
 float l=sunMask(P,1.);float nd=dot(n,sun);
 float trans=leaf*pow(sat(proj),2.)*.74;
 float beam=l*(max(0.,nd)+leaf*.91*abs(min(nd,0.))+.058);
 vec3 gi=(.67+.39*n.y)*skylight*vec3(.53,.65,.5)+fill*vec3(.31,.39,.194);
 vec3 light=a*(1.-.37*wet)*(gi*ao+sunlight*sunLux*(beam*3.18+trans*l+leaf*.074));
 float fres=p5(1.-sat(dot(n,-view)));
 light+=spec*sunlight*pow(sat(dot(reflect(view,n),sun)),gloss)*1.75*l*sunLux;
 light+=skylight*(.48+.44*tNoise)*spec*(fres+.069)*(1.+.5*leafWet);
 float low=sat((level(P.z)-P.y)*6.);
 float flame=sin(P.x*22.+P.z*8.+tTime*2.13+5.*tNoise)*cos(P.z*12.-tTime*2.3+mask*19.);
 light+=vec3(.078,.137,.08)*low*pow(abs(flame),5.)*(.28+l);
 light=mix(light,light*vec3(.23,.45,.41)+vec3(.006,.033,.029),low);
 if(mirrorCut>.0){
   vec3 mist=mix(vec3(.27,.395,.353),vec3(.025,.058,.114),night);
   light=mix(light,mist,1.-exp(-d*.056));
 }
 gl_FragColor=vec4(film(light)+grain(),1.);
}`;
