import {common} from './core.js';
import {GLSL,surface} from './habitat.js';

export const depthVS=`
   varying vec4 id;
   void main(){
     id=vec4(0.);
     gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);
   }
`;
export const rockVS=`
   varying vec2 texcoord;varying vec3 P,N,tint;
   void main(){
     texcoord=uv;tint=instanceColor;
     mat3 m=mat3(instanceMatrix);
     vec3 k=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
     N=normalize(m*(normal/k));P=(instanceMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }
`;
const stone=common+GLSL+surface+`
 varying vec3 P,N;
 uniform sampler2D tgranite,tgraniteN,tmoss;
 uniform vec4 draft;
 vec3 slopeNormal(vec3 n,vec2 st, vec3 raw, float str){
    vec3 u=dFdx(P),v=dFdy(P);
    vec2 a=dFdx(st),b=dFdy(st);
    vec3 ax=cross(v,n),ay=cross(n,u);
    vec3 U=ax*a.x+ay*b.x,V=ax*a.y+ay*b.y;
    float f=inversesqrt(max(1.e-21,max(dot(U,U),dot(V,V))));
    vec3 m=raw*2.-1.;
    return normalize(n*max(m.z,.42)+str*f*(m.x*U+m.y*V));
 }
 vec3 stoneDetail(inout vec3 n,vec3 Q,float strength){
    vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
    vec2 a=Q.zy+vec2(.714,.156),b=Q.xz,c=Q.xy+vec2(.312,.051);
    vec3 diffuse=w.x*texture2D(tgranite,a).rgb+w.y*texture2D(tgranite,b).rgb+w.z*texture2D(tgranite,c).rgb;
    vec3 dx=texture2D(tgraniteN,a).rgb*2.-1.,dy=texture2D(tgraniteN,b).rgb*2.-1.,dz=texture2D(tgraniteN,c).rgb*2.-1.;
    vec3 perturb=w.x*vec3(0.,dx.y,dx.x)+w.y*vec3(dy.x,0.,dy.y)+w.z*vec3(dz.x,dz.y,0.);
    n=normalize(n+strength*perturb);
    float quartz=dot(diffuse,vec3(.29,.57,.14));
    return mix(vec3(quartz)*vec3(.951,.99,1.056),diffuse,.127);
 }
 vec3 lightSurface(vec3 n,vec3 view,vec3 a,float occlusion,float dampness,float rough,float opening){
    float light=sunMask(P,1.);
    if(opening>.01){
       // A broad skylight and widening penumbra under the tall canopy.
       vec3 q=(worldToSun*vec4(P,1.)).xyz*.5+.5;
       float visible=1.-smoothstep(.37,.493,max(abs(q.x-.5),abs(q.y-.5)));
       float shade=0.;
       for(int k=0;k<9;k++){
          float a=float(k)*2.39996;
          float r=.0017+.00069*float(k);
          vec2 offset=vec2(cos(a),sin(a))*r;
          float dz=texture2D(shadowForest,q.xy+offset).r-q.z+.00145+.21*r;
          shade+=smoothstep(-.0018,.0017,dz);
       }
       float stray=texture(density3,P*.101+vec3(.711,tTime*.002,.21)).x;
       float diffuse=(.406+.257*smoothstep(.194,.851,stray))*(1.-visible*.47*(1.-shade/9.));
       light=mix(light,diffuse,.886*opening);
    }
    float up=.5+.5*n.y;
    float dapple=texture(density3,P*.224+vec3(.0,tTime*.004,.0)).x;
    vec3 ambient=skylight*(.118+.543*up)*(.74+.41*dapple)+fill*vec3(.342,.426,.216);
    vec3 ray=sunlight*sunLux*light;
    float cosine=sat(.093+dot(n,sun));
    float bounce=sat(dot(n,normalize(vec3(.24,.66,.57))));
    vec3 lit=a*(ambient+sunlight*sunLux*(.012+.042*bounce)+ray*2.62*cosine);
    float nv=sat(dot(view,n)),rim=p5(1.-nv);
    float smoothness=mix(.61+.39*(1.-rough),1.,dampness);
    float highlight=pow(sat(dot(reflect(-sun,n),view)),mix(23.,113.,dampness));
    lit+=ray*highlight*smoothness*(.132+.53*dampness);
    lit+=skylight*(.013+.106*rim)*(.42+1.44*dampness)*up;
    // Near-field ambient occlusion under the owl contracts at impact.
    if(draft.w>0.){
       vec3 delta=draft.xyz-P;
       float height=max(0.,delta.y-.13);
       float scale=.147+.359*height;
       float d2=dot(delta.xz,delta.xz);
       float shade=exp(-d2/(scale*scale))*(1.-smoothstep(-.008,.819,height))*smoothstep(.0,.1,delta.y);
       occlusion*=1.-.614*shade;
    }
    lit*=occlusion;
    float low=sat((level(P.z)-P.y)*5.7);
    float flame=sin(23.*P.x+8.*P.z+2.39*tTime+4.*dapple)*cos(P.z*11.-5.8*tTime+P.x*7.);
    lit=mix(lit,lit*vec3(.27,.46,.43)+vec3(.006,.029,.032)+vec3(.064,.12,.076)*pow(abs(flame),6.)*(.29+light),low);
    if(mirrorCut>.0)lit=mix(lit,mix(vec3(.27,.395,.353),vec3(.025,.058,.114),night),1.-exp(-length(cameraPosition-P)*.056));
    return film(lit)+grain();
 }
`;
export const rockFS=stone+`
 varying vec2 texcoord;varying vec3 tint;
 uniform sampler2D scanned,scannedNormal,orm;
 uniform float wall;
 void main(){
    if(mirrorCut>.0&&P.y<level(P.z)-.057)discard;
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(dot(view,n)<0.)n=-n;
    float y=P.y-level(P.z),d=length(P-cameraPosition);
    vec3 raw=texture2D(scanned,texcoord).rgb,pack=texture2D(orm,texcoord).rgb;
    float detail=1.-smoothstep(6.,20.,d);
    n=slopeNormal(n,texcoord,texture2D(scannedNormal,texcoord).rgb,.58+.44*detail);
    vec3 mineral=stoneDetail(n,P*.713+vec3(.17,.44,.91),(.31+.39*wall)*detail);
    float luma=dot(raw,vec3(.298,.562,.14));
    vec3 ash=mix(vec3(luma)*vec3(.985,1.023,1.072),raw,mix(.66,.21,wall));
    float mottling=texture(density3,P*.193+vec3(.86,.25,.77)).x;
    float flecks=texture(density3,P*.732).x;
    vec3 granite=mix(ash*1.107,ash*(.19+mineral*2.04),.254+.184*wall);
    granite*=tint*(.841+.273*mottling);
    float wet=1.-smoothstep(.006,.438,y-.152*flecks);
    wet=max(wet,.33*smoothstep(.39,.72,texture(density3,P*vec3(.514,.053,.364)).r));
    float coat=smoothstep(.463,.766,.427*mottling+.193*flecks+.284*max(.0,n.y)+.147*(1.-pack.r));
    coat*=smoothstep(.04,.27,y);
    vec3 moss=mossPatch(tmoss,P.xz*.74+P.y*vec2(.44,.19));
    vec3 bark=mix(granite,moss*vec3(.551,.784,.54),coat*.864);
    vec3 a=bark*bark*(1.-.512*wet);
    float ao=.44+.556*pack.r;
    gl_FragColor=vec4(lightSurface(n,view,a,ao,wet,pack.g,0.),1.);
 }
`;
export const groundFS=stone+`
 varying vec4 id;
 uniform sampler2D tsoil,tnormalSoil,tstones,tnormalStones,tlitter;
 void main(){
    if(mirrorCut>.0&&P.y<level(P.z)-.057)discard;
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(n.y<0.)n=-n;
    vec2 uv=P.xz;float soil=id.x;
    float tNoise=texture(density3,P*.127).x;
    float mask=texture(density3,P*.053+vec3(.23,.32,.17)).x;
    float fine=texture(density3,P*.853).x;
    float close=1.-smoothstep(6.,18.,length(P-cameraPosition));
    float shelf=1.-smoothstep(.478,.85,n.y+(mask-.5)*.296+(fine-.5)*.134);
    float b=1.-smoothstep(-.26,.593,soil+.42*(tNoise-.5));
    float wetbank=1.-smoothstep(-.106,.291,P.y-level(P.z)+.118*(fine-.51));
    vec3 dirt=texture2D(tsoil,uv*.416+mask*.032).rgb;
    vec3 forest=texture2D(tlitter,mat2(.86,-.52,.52,.86)*uv*.54+vec2(.21,.3)).rgb;
    vec3 gravel=texture2D(tstones,uv*.72).rgb;
    vec3 moss=mossPatch(tmoss,P.xz*.43+P.y*vec2(.55,.364));
    float litter=smoothstep(.323,.748,tNoise*.51+.62*mask);
    vec3 a=mix(dirt*vec3(.84,.973,.922),forest*vec3(.849,.943,.93),litter);
    float damp=smoothstep(.482,.73,.56*tNoise+.31*mask+.21*fine);
    a=mix(a,moss*vec3(.489,.682,.46),damp*.81);
    a=mix(a,gravel*vec3(.788,.847,.888),b);
    vec3 bump=mix(texture2D(tnormalSoil,uv*.416).rgb,texture2D(tnormalStones,uv*.72).rgb,b);
    vec3 soilN=slopeNormal(n,uv,bump,close*.856);
    if(shelf>.005){
       vec3 rock=stoneDetail(n,P*.38+vec3(.12,.79,.5),.47+.38*close);
       rock*=.922+.226*tNoise;
       rock=mix(rock,moss*vec3(.52,.736,.43),.71*damp*smoothstep(.14,.81,n.y));
       a=mix(a,rock,shelf);
    }
    float meadow=smoothstep(.19,.836,id.w+.174*(fine-.5)+.232*(mask-.5))*(1.-b)*(1.-shelf);
    float straw=smoothstep(.29,.81,tNoise*.67+mask*.32+.13*(fine-.57));
    vec3 lawn=mix(vec3(.134,.217,.132),vec3(.278,.347,.191),straw);
    lawn*=vec3(.48)+.951*moss+.224*forest+.269*fine;
    a=mix(a,lawn,meadow);
    float macro=(1.-smoothstep(.0016,.0078,length(fwidth(uv))))*(1.-shelf);
    if(macro>.002){
       // At ground level individual soil grains and short moss clumps
       // resolve before the larger terrain textures have to magnify.
       vec2 patchUV=mat2(.788,-.616,.616,.788)*uv*5.071;
       vec3 grit=texture2D(tsoil,patchUV).rgb;
       float pore=valueN(uv*417.+vec2(.72,.916))-.5;
       float shade=dot(grit,vec3(.32,.47,.21));
       float cluster=texture(density3,P*5.69).r;
       vec3 mossy=mossPatch(tmoss,patchUV);
       float motes=dot(mossy,vec3(.186,.694,.12));
       float scatter=(.541*(shade-.394)+.171*pore+.214*(cluster-.5)+.573*meadow*(motes-.382));
       a*=max(.426,1.+macro*scatter);
       a=mix(a,a*vec3(1.139,.851,.749),macro*meadow*smoothstep(.553,.769,cluster));
       vec3 relief=texture2D(tnormalSoil,patchUV).rgb;
       soilN=slopeNormal(soilN,patchUV,relief,macro*.628);
    }
    n=normalize(mix(soilN,n,shelf));
    a=a*a*(.652+.51*tNoise)*(1.-.274*wetbank);
    gl_FragColor=vec4(lightSurface(n,view,a*(1.+meadow*.22),.667+.288*mask,wetbank,.74,smoothstep(.018,.669,id.w)),1.);
 }
`;
