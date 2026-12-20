// RTT alpha is unused by the colour grade. Opaque animals write their
// simulated long-wave contrast here, following the real pose, depth
// and coverage. An opaque object in front writes unity and hides them.
export const furHeat=`
uniform float infrared;
vec4 warmBody(vec3 n,vec3 eye,float base,float variation){
   float core=abs(dot(n,eye));
   float flank=.78+.22*sqrt(max(0.,core));
   float heat=clamp((base+variation)*flank,.0,.984);
   return vec4(.204,.191,.194,1.-heat);
}
`;
// Relative iron palette. The near field retains its local texture and edge
// contrast, while shaded foliage, the sky, mist and water read as cool.
// All taps use the resolved screen buffer, including partial vegetation cover.
export const scan=`
 vec3 iron(float w){
    vec3 a=mix(vec3(.019,.025,.065),vec3(.105,.115,.253),smoothstep(.0,.141,w));
    a=mix(a,vec3(.286,.181,.446),smoothstep(.108,.286,w));
    a=mix(a,vec3(.615,.157,.412),smoothstep(.217,.441,w));
    a=mix(a,vec3(.904,.209,.193),smoothstep(.382,.599,w));
    a=mix(a,vec3(1.,.593,.112),smoothstep(.54,.762,w));
    a=mix(a,vec3(1.,.894,.363),smoothstep(.671,.883,w));
    return mix(a,vec3(1.,.996,.957),smoothstep(.826,1.,w));
 }
 float grayIR(vec3 c){return dot(c,vec3(.301,.529,.17));}
 void main(){
   vec4 rgb=texture2D(tex,V);
   float z=texture2D(zMap,V).r;
   vec3 p=point(V),ray=p-eye;
   float dist=max(.1,length(ray));
   float sky=step(.9999998,z);
   vec4 ortho=(texture2D(tex,V+pixel*vec2(1.,0.))+texture2D(tex,V-pixel*vec2(1.,0.))
     +texture2D(tex,V+pixel*vec2(0.,1.))+texture2D(tex,V-pixel*vec2(0.,1.)))*.25;
   float nearZ=texture2D(zMap,V+pixel*vec2(1.,1.)).r;
   float edge=min(1.,abs(z-nearZ)*dist*1148.);
   float l=grayIR(rgb.rgb);
   float veins=texture(density3,p*.233).x-.5;
   float leaf=clamp((rgb.g-.639*rgb.r-.361*rgb.b)*3.61,-.4,.902);
   float cut=level(p.z)-p.y;
   float stream=1.-smoothstep(.046,.234,abs(cut));
   float hot=.116+.167*sqrt(max(0.,l))-.049*leaf+.096*veins+.018*edge;
   hot+=clamp(l-grayIR(ortho.rgb),-.175,.175)*.337;
   hot=mix(hot,.105+.081*l,.753*stream);
   hot=mix(hot,.037+.081*l+.043*max(0.,-ray.y/dist),sky);
   hot=clamp(hot,.039,.404);
   float organism=clamp(1.-rgb.a,0.,1.);
   float halo=1.-ortho.a;
   float mixHeat=max(0.,organism*.879+.121*halo);
   float air=exp(-.0048*dist*(.71+density*.542));
   float temp=mix(.125,hot,air);
   temp=mix(temp,.243+.755*mixHeat*max(.61,air),smoothstep(.0,.254,mixHeat));
   // Noise and falloff always use full-film coordinates, including 8K tiles.
   vec2 uv=crop.xy+V*crop.zw;
   vec2 xy=uv/(pixel*crop.zw);
   float fixedNoise=fract(52.982*fract(dot(xy,vec2(.06711056,.00583715))));
   float sensor=fract(53.61*fract(dot(xy+floor(17.*tTime),vec2(.0093,.0427))));
   temp+=.014*(fixedNoise-.5)+.006*(sensor-.5);
   vec2 off=uv*2.-1.;
   vec3 color=iron(temp);
   color*=1.-.081*dot(off,off);
   gl_FragColor=vec4(color,1.);
 }
`;
