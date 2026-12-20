import * as T from 'three';
import {common,random,mix,clamp,smooth} from './core.js';
import {channel,level,surface,reaches,followReach,bank} from './habitat.js';
// Water parcels travel at roughly constant horizontal speed. Height and
// thickness follow their time of flight. Noise is sampled in emission time.
const streamVS=`
 attribute vec4 lot;
 attribute vec3 kinetic;
 uniform float tTime;
 varying vec4 v;
 varying vec3 P,flow;
 void main(){
    v=lot;
    float t=lot.y,s=lot.x-.5,launch=t*kinetic.x-tTime;
    float a=lot.z+launch*9.81;
    float curl=sin(a*.827+position.x*5.62)+.51*sin(2.18*a+7.42*s);
    float shiver=sin(a*3.14+lot.x*2.23)+.46*sin(5.153*a+6.717*s);
    float spread=kinetic.y*(.003+.035*t*t);
    P=position;
    P.x+=spread*(curl+.23*shiver)+.007*t*sin(a*4.47);
    P.z+=spread*(.76*shiver+.25*curl)+.014*sin(.57*a+5.3*s)*t;
    P.y+=.007*cos(.813*a+3.24*s)+.008*t*curl;
    flow=vec3(launch,kinetic.z,kinetic.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;
const streamFS=common+surface+`
 varying vec4 v;
 varying vec3 P,flow;
 void main(){
    if(mirrorCut>.5)discard;
    float u=v.x,t=v.y,seed=v.z,f=flow.x;
    float edge=abs(2.*u-1.);
    float line=P.x*.74+u*.074+.028*sin(6.33*f+seed)+.014*cos(11.46*f+P.x*3.51);
    float pocket=valueN(vec2(line*16.17+seed,f*5.11));
    line+=.027*(pocket-.5);
    float rip=texture(density3,vec3(line*.652,f*.526,seed*.61+tTime*.036)).r;
    float braid=texture(density3,vec3(line*2.42,f*.951,1.68+seed*.784)).r;
    float fine=texture(density3,vec3(line*5.46,f*1.677,seed*.43)).r;
    float bubble=texture(density3,vec3(line*8.11,f*4.53,seed*1.726)).r;
    float fleck=valueN(vec2(line*49.62+seed*5.61,f*12.74));
    float grain0=valueN(vec2(line*123.15+seed+2.18*fleck,f*31.13));
    float streak=.309*rip+.258*braid+.182*fine+.143*pocket+.108*fleck;
    float rim=1.-smoothstep(.249+.175*braid,.87+.13*fleck,edge+(grain0-.5)*.132);
    float tip=smoothstep(.54,.99,t);
    float weight=mix(.52,.263,tip);
    float strand=clamp((streak-.325)*2.514+.61*(bubble-.43)*tip+weight-.127,0.,1.);
    float alpha=rim*strand*v.w*smoothstep(.0,.088,t)*(1.-smoothstep(.897,1.012,t));
    alpha*=smoothstep(.183,.501,streak+.091*(1.-t))*(.712+.276*grain0+.159*fleck);
    alpha*=1.-.72*tip*smoothstep(.568,.791,.57*pocket+.43*bubble);
    if(alpha<.012)discard;
    vec3 view=normalize(cameraPosition-P);
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    if(dot(n,view)<0.)n=-n;
    n=normalize(n+vec3((fine-.5)*.716,(braid-.5)*.364,(bubble-.5)*.17));
    float spec=pow(sat(dot(view,reflect(-sun,n))),22.);
    float sheen=p5(1.-sat(dot(n,view)));
    float scatter=.327+.28*max(0.,dot(sun,n))+.242*pow(max(0.,dot(-view,sun)),2.);
    float whiten=sat(.078+.456*t+.673*smoothstep(.336,.774,streak)+.237*(bubble-.5)+.285*(grain0-.5)+.272*(pocket-.5)+.062*tip);
    vec3 dye=mix(vec3(.127,.271,.26),vec3(.773,.846,.856),whiten);
    vec3 c=dye*dye*(skylight*(.781+.36*max(.0,n.y))+fill*.39+sunlight*sunLux*scatter*(.661+.484*flow.y));
    c+=sunlight*sunLux*(.536*spec+.128*sheen+.227*smoothstep(.677,.868,.514*fine+.486*bubble));
    c+=skylight*.04*tip;
    gl_FragColor=vec4(film(c),min(.898,alpha));
 }`;
const splashVS=`
 attribute vec4 drift;attribute vec3 birth,origin;
 varying vec2 tile;
 uniform float tTime,rasterHeight;
 varying vec4 v;
 void main(){
   float k=drift.w;
   float phase=tTime*birth.x+birth.y;
   float t=fract(phase),seconds=t/birth.x;
   float shift=sin(floor(phase)*15.04+birth.y*2.49);
   vec3 p=origin+vec3(.128*shift,0.,.124*cos(shift*5.19+birth.y*3.84));
   vec3 velocity=drift.xyz;
   velocity.xz+=vec2(shift,cos(shift+birth.y))*.31;
   p+=velocity*seconds;
   if(k<.5||k>1.5){
      p.y-=4.905*seconds*seconds;
      velocity.y-=9.81*seconds;
   }else{
      p.x+=sin(3.51*t+birth.y)*.176*t;
      p.y+=.243*sin(3.1415926*t);
   }
   vec4 q=viewMatrix*vec4(p,1.);
   float size=birth.z*((k>.5&&k<1.5)?.53+1.19*t:.713+.392*t);
   float pixel=2.*max(.046,-q.z)/(rasterHeight*projectionMatrix[1][1]);
   tile=position.xy;
   float coverage=clamp(size/pixel,.163,1.);
   if(k<.5||k>1.5){
      vec2 dir=(mat3(viewMatrix)*velocity).xy;
      float speed=max(.0001,length(dir));dir/=speed;
      q.xy+=vec2(dir.y,-dir.x)*tile.x*max(size,pixel*1.21)+dir*tile.y*max(pixel*1.26,size+.0042*speed);
   }else q.xy+=tile*size;
   gl_Position=projectionMatrix*q;
   float fog=smoothstep(.168,.786,-q.z)*(1.-smoothstep(19.,44.,-q.z));
   v=vec4(t,k,birth.y,coverage*fog);
 }`;
const splashFS=common+`
 uniform highp sampler3D density3;uniform float mirrorCut;
 varying vec2 tile;varying vec4 v;
 void main(){
   if(mirrorCut>.5)discard;
   float r=dot(tile,tile);
   if(r>.25)discard;
   float opacity=sin(v.x*3.14159265)*v.w;
   vec3 c=vec3(.773,.849,.918)*(.342+.792*skylight)+sunlight*sunLux*.305;
   if(v.y>.5&&v.y<1.5){
      float p=texture(density3,vec3(tile*.114+v.z,.212*v.z+v.x*.098)).r;
      float q=texture(density3,vec3(tile*.349+v.z,.29*v.z+v.x*.187)).r;
      opacity*=.061*smoothstep(.243,.8,p*.683+q*.317)*(1.-smoothstep(.007,.244,r));
   }else {
      opacity*=(v.y>1.5?.622:.824)*(1.-smoothstep(.031,.244,r));
      c+=.651*sunlight*sunLux*smoothstep(.63,.877,sin(v.z*67.1+v.x*7.641));
   }
   gl_FragColor=vec4(film(c),opacity);
 }`;
export class Cascades{
 constructor(scene,uniforms,center=0,axis=0){
   this.ribbons=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms,vertexShader:streamVS,fragmentShader:streamFS,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,transparent:true}));
   this.drops=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms,vertexShader:splashVS,fragmentShader:splashFS,transparent:true,depthWrite:false}));
   this.ribbons.name='Cascades • curtains';this.drops.name='Cascades • spray';
   this.ribbons.renderOrder=2;this.drops.renderOrder=3;this.drops.frustumCulled=false;
   scene.add(this.ribbons,this.drops);this.build(center,axis)
 }
 build(center,axis=0){
   const pos=[],lot=[],metric=[],ix=[],spray=[],drift=[],birth=[];
   const {sin,cos,sqrt,min,max}=Math;
   function fall(crest,toe,lanes,seed,arm=null){
     if(crest>9.45||toe<center-36||crest>center+36)return;
     const rng=random(seed),R=(x,y)=>mix(x,y,rng());
     const x=arm?arm.cx:channel(crest),down=(arm?followReach(arm,toe).cx:channel(toe))-x;
     if(Math.abs(x-axis)>48||Math.abs(down)>5.7)return;
     const top=level(crest),height=top-level(toe),life=sqrt(2.*height/9.81);
     const spread=clamp(height*.653,.49,1.31);
     for(let [offset,width,force,reach=1.]of lanes){
        let speed=(toe-crest)*reach;
        const pieces=Math.round(7+width*10.4);
        for(let k=0;k<pieces;k++){
           const thin=k>3;
           const band=width*(k===0?1.07:thin?R(.04,.224):R(.273,.673));
           const ox=offset+(k?R(-.49,.514):0)*width;
           const zStart=crest+R(-.174,.042),arc=speed*R(1.088,1.392);
           const scatter=R(-.194,.196)*(thin?1.51:.814);
           const phase=R(.109,14.16),airy=(k===0?.58:thin?R(.547,.936):R(.526,.788))*force;
           const rows=thin?24:34,cols=thin?4:k===0?12:8;
           for(let i=0;i<=rows;i++){
              const t=i/rows,pinch=1.-.36*sin(2.731*t)+.276*t*t;
              for(let j=0;j<=cols;j++){
                  const u=j/cols,s=u-.5;
                  const shape=sin(u*5.213+phase)+.439*cos(u*11.17+phase);
                  const swell=pinch+.063*sin(9.*t+phase);
                  const X=x+ox+down*t+t*scatter+s*band*swell+.034*sin(t*4.61+phase);
                  const Y=top+.009+.019*shape-.034*t-height*t*t*1.069;
                  const Z=zStart+t*arc+.117*shape*(.116+.72*t)+band*(.054-.19*s*s);
                  const id=pos.length/3;
                  pos.push(X,Y,Z);lot.push(u,t,phase,airy);metric.push(life,spread,force);
                  if(i&&j)ix.push(id-cols-2,id-1,id,id-cols-2,id,id-cols-1)
              }
           }
        }
        function particle(x1,y1,z1,vx,vy,vz,k,duration,r){
           spray.push(x1,y1,z1);drift.push(vx,vy,vz,k);birth.push(1/duration,R(0,66.),r)
        }
        const n=Math.round((374+width*368.)*min(1.,height)*force);
        for(let i=0;i<n;i++){
            const mist=i%11===0,ang=R(0,6.283);
            const z=crest+speed*R(1.087,1.573),x1=x+down+offset+width*R(-.712,.711);
            const vy=R(.36,3.31)*Math.sqrt(min(1.,height)),speed0=R(.044,1.61);
            const y1=level(z)+.012;
            if(mist)particle(x1,y1,z,R(-.369,.369),R(.024,.59)*spread,R(.086,.714),1,R(.771,2.36),R(.416,1.28)*spread);
            else particle(x1,y1,z,cos(ang)*speed0,vy,.435+.788*sin(ang)*speed0,0,vy/4.905,R(.0037,.0153));
        }
        for(let i=0;i<n*.341;i++){
           let u=R(.317,.926),f=R(-.64,.64),z=crest+speed*u*R(1.156,1.568);
           const y=top-height*u*u+.019;
           let vy=-9.81*life*u*R(.56,1.046);
           const life2=(vy+sqrt(vy*vy+19.62*max(.13,y-level(toe))))/9.81;
           particle(x+down*u+offset+f*width,y,z,f*.647,vy,speed/life*R(.762,1.292),2,life2,R(.0046,.0187))
        }
     }
   }
   fall(-12.495,-11.372,[[-1.217,.408,.747,1.04],[-.679,.491,.921,.936],[-.221,.598,1.06,1.169],[.271,.287,.703,1.048],[.693,.496,.94,1.09],[1.057,.327,.663,.974]],518731);
   fall(-7.83,-6.96,[[-1.169,.417,.576],[-.503,.654,.847],[.083,.677,1.036,1.197],[.829,.543,.83]],2974);
   for(let k=Math.floor(-center/36.4)-2;k<Math.floor(-center/36.4)+3;k++)for(let offset of [0,10.32]){
      let z=offset-(k+.832)*36.4;
      const lanes=z>5.9?[[-1.839,.449,.562],[ -1.166,.621,.927,1.17],[-.53,.358,.678,.938],[.132,.673,1.018,1.085],[.772,.673,.881,.947],[1.621,.637,.732,1.146]]:
        [[-.922,.738,.813],[-.119,.81,.973],[.84,.667,.823]];
      fall(z,z+1.6016,lanes,368741+k*1313+Math.round(offset*98))
   }
   // Each bedrock step can also feed curtains on a tributary. Keep the
   // sheets inside both the upstream and downstream wet cross-sections.
   function extra(crest,toe,n){
       for(const r of reaches(crest,axis-40,axis+40)){
          if(!r.type&&!r.i||r.bw<.75||Math.abs(r.cx-axis)>40)continue;
          const after=followReach(r,toe);
          const span=min(r.bw,after.bw)*.84;
          if(span<.59||Math.abs(after.cx-r.cx)>3.9)continue;
          const seed=Math.imul(31097,r.i+11)^Math.imul(n,29683)^Math.imul(r.type,9073);
          const rng=random(seed),lanes=[];
          const count=min(7,Math.ceil(span*1.83));
          for(let j=0;j<count;j++){
             const off=span*(2*(j+.5)/count-1);
             if(bank(r.cx+off,crest)>-.11||bank(after.cx+off,toe)>-.11)continue;
             if(rng()<.24&&lanes.length)continue;
             lanes.push([off,min(1.16,(1.17+.93*rng())*span/count),.58+.471*rng(),.92+.183*rng()])
          }
          if(lanes.length)fall(crest,toe,lanes,seed,r)
       }
   }
   if(center>-56&&center<37){extra(-12.495,-11.372,671);extra(-7.83,-6.96,809)}
   for(let k=Math.floor(-center/36.4)-2;k<Math.floor(-center/36.4)+3;k++)for(const offset of [0,10.32]){
      const z=offset-(k+.832)*36.4;
      if(z<9.45&&Math.abs(z-center)<37)extra(z,z+1.6016,k*2+(offset?1:0))
   }
   const a=new T.BufferGeometry(),b=new T.InstancedBufferGeometry();
   a.setAttribute('position',new T.Float32BufferAttribute(pos,3));a.setAttribute('lot',new T.Float32BufferAttribute(lot,4));a.setAttribute('kinetic',new T.Float32BufferAttribute(metric,3));a.setIndex(ix);
   b.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));b.setIndex([0,1,2,2,3,0]);b.instanceCount=spray.length/3;
   b.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(spray),3));b.setAttribute('drift',new T.InstancedBufferAttribute(new Float32Array(drift),4));b.setAttribute('birth',new T.InstancedBufferAttribute(new Float32Array(birth),3));
   this.ribbons.geometry.dispose();this.drops.geometry.dispose();this.ribbons.geometry=a;this.drops.geometry=b
 }
 visible(on){this.ribbons.visible=this.drops.visible=on}
}
