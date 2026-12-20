import * as T from 'three';
import {scan} from './thermal.js';
import {random,common,U,v3} from './core.js';
import {GLSL,gapLight,bank} from './habitat.js';
const vertex=`varying vec2 V;void main(){V=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const shared=common+`
    varying vec2 V;uniform sampler2D tex,zMap,shadowForest;uniform mat4 viewProj,worldToSun;uniform vec3 eye;
    uniform vec2 pixel,fogPx,aimPoint;uniform float focus,density,volumeSteps,optic,factor,printQuality,archivePlane;
    uniform vec4 crop;
    uniform highp sampler3D density3;
    vec3 point(vec2 uv){
      vec4 p=viewProj*vec4(uv*2.-1.,texture2D(zMap,uv).x*2.-1.,1.);
      return p.xyz/p.w;
    }
    float focused(){
       float f=length(point(aimPoint)-eye);
       // Measure a small area at the selected focus point, never an object identity.
       vec2 dp=vec2(.0115,.018);
       float a=length(point(aimPoint+vec2(dp.x,0.))-eye);
       float b=length(point(aimPoint-vec2(dp.x,0.))-eye);
       float c=length(point(aimPoint+vec2(0.,dp.y))-eye);
       float d=length(point(aimPoint-vec2(0.,dp.y))-eye);
       float nearPair=min(min(max(a,b),max(c,d)),max(min(a,b),min(c,d)));
       if(nearPair>0.&&nearPair<f*.917)f=nearPair;
       // When revised geometry no longer covers the old focus point,
       // preserve its previous depth without overriding foreground occlusion.
       if(archivePlane>0. && f>archivePlane+.17)f=archivePlane;
       return max(.09,f);
    }
`;
const volume=shared+GLSL+gapLight+`
 uniform sampler2D streamFog;
 uniform vec2 fogOrigin;
 void main(){
   vec3 dir=point(V)-eye;float dist=length(dir);
   dir/=dist;
   float far=min(29.,dist);
   float frontal=sat(dot(dir,sun)),phase=.299+pow(frontal,6.)*1.29+pow(frontal,38.)*1.91;
   vec3 q=(worldToSun*vec4(eye,1.)).xyz*.5+.5,s=(worldToSun*vec4(dir,0.)).xyz*.5;
   vec3 mist=mix(vec3(.106,.182,.188),vec3(.171,.26,.32),1.-sat(amber));
   mist=mix(mist,vec3(.027,.055,.106),night);
   vec3 skyTint=mix(vec3(.457,.592,.588),vec3(.092,.153,.24),night);
   vec3 glow=sunlight*sunLux;
   float extinction=1.,scatter=0.,gold=0.,veil=0.;
   float j=fract(52.982*fract(dot((crop.xy+V*crop.zw)*(1./(fogPx*crop.zw)),vec2(.06711056,.00583715))));
   vec3 gust=vec3(tTime*.031,tTime*.0038,-tTime*.0162);
   vec2 beamBase=eye.xz-eye.y*sun.xz/max(.18,sun.y),beamDelta=dir.xz-dir.y*sun.xz/max(.18,sun.y);
   // Two axes in the plane normal to the sun. Along a sun ray the
   // projected canopy is stationary, including across sensor tiles.
   vec3 ac=normalize(vec3(sun.z,0.,-sun.x)),upLight=cross(sun,ac);
   vec2 baseST=vec2(dot(eye,ac),dot(eye,upLight));
   vec2 stepST=vec2(dot(dir,ac),dot(dir,upLight));
   float oblique=smoothstep(.267,.698,frontal)*(1.-night);
   float shafts=0.;
   float headroom=smoothstep(1.,3.9,density*7.);
   float dt=far/volumeSteps;
   for(int i=0;i<72;i++){
      if(float(i)>=volumeSteps)break;
      float tt=(float(i)+fract(j+.61803399*float(i)))*dt;
      vec3 p=eye+dir*tt;
      vec3 st=p*vec3(.091,.187,.081)+gust*.25;
      float variation=texture(density3,st).x;
      float low=texture(density3,st*vec3(.46,.85,.42)-gust*.057).r;
      float detail=texture(density3,st*vec3(1.85,2.42,2.11)+gust*.28).r;
      float h=max(0.,p.y-level(p.z));
      float land=exp(-abs(h-.57-.47*low)*1.52);
      float f=variation*.55+detail*.17+low*.38;
      float pockets=smoothstep(.37,.85,f);
      float basin=broad(p.z);
      float creek=1.-smoothstep(1.33+basin*4.23,5.+basin*6.3,abs(p.x-channel(p.z)));
      creek=max(creek,texture2D(streamFog,(p.xz-fogOrigin)/80.+.5).r);
      float thick=land*(.048+.219*creek)*pockets*(1.-.58*basin);
      vec3 plunge=p-vec3(-2.27,1.143,-10.819);
      thick+=.323*pockets*exp(-.32*dot(plunge,plunge)-.617*plunge.y*plunge.y);
      vec3 spray=p-vec3(-4.629,-1.416,8.236);
      float streamMist=exp(-.209*dot(spray,spray)-.911*spray.y*spray.y);
      thick+=.413*streamMist*(.13+.87*pockets);
      float haze2=(.023+low*.039+(.023+.079*low)*smoothstep(6.,21.,tt))*mix(1.,.31,smoothstep(4.,12.,h));
      float fog=density*(thick+haze2)*(1.-basin*.327)*smoothstep(.31,2.57,tt);
      vec3 sh=q+s*tt;
      float reach=1.-smoothstep(.404,.49,max(abs(sh.x-.5),abs(sh.y-.5)));
      float lit=mix(.24,step(sh.z-.0007,texture2D(shadowForest,sh.xy).x),reach);
      vec2 g=beamBase+tt*beamDelta;
      vec2 l0=g-vec2(-.84,-3.3),l1=g-vec2(-1.22,-6.73);
      float canopy=exp(-dot(l0,l0)*.39)+exp(-dot(l1,l1)*.38)*.8;
      float spread=texture(density3,vec3(g*.126,.562+tTime*.00132)*.73).r;
      float sunbreak=smoothstep(.398,.77,.79*spread+.26*canopy);
      float beam=(.31+.69*sunbreak)*canopy*(.61+.42*lit);
      beam+=.622*basin*sunbreak*smoothstep(.524,.84,spread)*lit;
      float mass=1.-exp(-fog*dt);
      float w=mass*extinction;
      if(oblique>.001 && lit>.001){
         // Natural breaks between clusters of leaves. Shadow texture is
         // tested in the same world space at every point of the volume.
         vec2 uv=baseST+stepST*tt;
         float sway=.00147*tTime;
         float leaves=textureLod(density3,vec3(uv*.258+.13,.078+sway),0.).x;
         float gap=textureLod(density3,vec3(uv*.749-.043,.55+sway),0.).r;
         float slot=smoothstep(.501,.737,.496*leaves+.307*gap+.197*spread);
         float glint=smoothstep(.476,.746,gap);
         float aer=.529+.591*smoothstep(.31,.767,variation);
         float trans=lit*(.417+.583*reach);
         shafts+=w*slot*(.472+1.173*glint)*trans*aer;
      }
      scatter+=w;
      gold+=w*(lit*(.66+.61*variation)+beam*(1.42+.46*variation))*mix(1.,.194,oblique);
      veil+=w*(pockets*land*.65+smoothstep(7.,20.,tt)*.38);
      extinction*=1.-mass;
   }
   vec3 a=mist*scatter+skyTint*veil*.695+gold*glow*phase*1.39;
   vec3 dust=mix(glow,glow*vec3(1.22,1.13,.922),sat(amber));
   a+=dust*shafts*oblique*(2.9+3.716*headroom)*(.742+.752*frontal);
   gl_FragColor=vec4(a,extinction);
 }
`;
const filter=shared+`
  uniform sampler2D fogIn;
  void main(){
    vec4 center=texture2D(fogIn,V);
    vec4 sum=vec4(0.);float total=0.;
    float d=length(point(V)-eye);
    for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
       vec2 offset=vec2(float(i),float(j));
       vec2 at=V+offset*fogPx;
       vec4 q=texture2D(fogIn,at);
       float diff=abs(length(point(at)-eye)-d);
       float w=exp(-dot(offset,offset)*.276)/(1.+diff*diff*3.4+39.*abs(center.a-q.a));
       sum+=q*w;total+=w;
    }
    gl_FragColor=sum/total;
  }
`;
const grade=shared+`
   uniform sampler2D fogTex;
   void main(){
     vec3 delta=point(V)-eye;
     float d=length(delta);vec3 ray=delta/d;
     vec2 p=V/fogPx-.5,j=floor(p),ratio=fract(p);
     vec4 cloud=vec4(0.);
     float wsum=0.;
     for(int i=0;i<2;i++)for(int k=0;k<2;k++){
       vec2 off=vec2(float(i),float(k)),tc=(j+off+.5)*fogPx;
       float diff=abs(length(point(tc)-eye)-d);
       vec2 falloff=1.-abs(off-ratio);
       float w=(falloff.x*falloff.y+.014)/(1.+24.*diff*diff);
       cloud+=texture2D(fogTex,tc)*w;wsum+=w;
     }
     cloud/=max(.0000001,wsum);
     if(d<.86)cloud=mix(vec4(.0,.0,.0,1.),cloud,smoothstep(.42,.86,d));
     vec3 col=texture2D(tex,V).rgb;
     vec3 north=texture2D(tex,V+vec2(0.,pixel.y)).rgb,south=texture2D(tex,V-vec2(0.,pixel.y)).rgb;
     vec3 east=texture2D(tex,V+vec2(pixel.x,0.)).rgb,west=texture2D(tex,V-vec2(pixel.x,0.)).rgb;
     vec3 lum=vec3(.268,.604,.128);
     float here=dot(col,lum),h=dot((north+south)*.5,lum),v=dot((east+west)*.5,lum);
     float edge=max(abs(h-here),abs(v-here));float isolate=abs(here-.5*(h+v));
     vec3 adjacent=(north+south+east+west)*.25;
     col=mix(col,adjacent,.286*smoothstep(.036,.16,edge)+.21*smoothstep(.147,.415,isolate));
     float ref=focus>0.?focus:focused();
     float diffPlane=abs(1./max(d,.04)-1./ref);
     float blur=min(3.3,diffPlane*1.69);
     vec3 bloom=vec3(0.),soft=vec3(0.);
     vec2 dir=vec2(0,1);
     for(int i=0;i<8;i++){
        dir=mat2(.707,-.707,.707,.707)*dir;
        vec2 offset=pixel*dir;
        if(optic==0.)soft+=texture2D(tex,V+offset*blur).xyz;
        vec3 l=texture2D(tex,V+offset*(4.+float(i)*2.02)).xyz;
        bloom+=l*smoothstep(.645,.984,dot(l,vec3(.28,.61,.11)));
     }
     if(optic>0.){
        // Thin lens projection in millimetres. Use the full sensor coordinates even for an off-axis tile.
        vec2 sensor=1./(crop.zw*pixel);
        float aperture=mix(3.92,6.32,smoothstep(95.,570.,optic));
        float circle=optic*optic*max(sensor.x,sensor.y)/(72000.*aperture);
        float delta=max(0.,diffPlane-.00026-.035/(ref*ref));
        // A blur radius in sensor units keeps the same out-of-focus
        // silhouette between the 1440 proof and the tiled 8K exposure.
        float cap=min(factor>1.?128.:14.,max(sensor.x,sensor.y)/120.);
        blur=min(cap,delta*circle);
        if(blur>.132){
           vec2 coord=(crop.xy+V*crop.zw)*sensor;
           float phase=6.283*fract(52.982*fract(dot(coord,vec2(.06711056,.00583715))));
           vec2 unit=vec2(cos(phase),sin(phase));
           float sum=1.;
           vec3 disc=col;
           // The handheld finder stays light. Only reconstructed photographs
           // pay for a more even aperture and cleaner backlit foliage.
           int cnt=factor>1.?(blur>36.?61:35):(printQuality>.5?37:15);
           for(int i=0;i<61;i++){
              if(i>=cnt)break;
              unit=mat2(-.73737,.67549,-.67549,-.73737)*unit;
              float radius=sqrt((float(i)+.426)/float(cnt));
              vec2 tap=V+pixel*unit*blur*radius;
              vec3 light=texture2D(tex,tap).rgb;
              float t=max(.04,length(point(tap)-eye));
              float rad=abs(1./t-1./ref);
              float weight=smoothstep(.0,.41,rad/max(.0001,delta))*(.624+.657*dot(lum,light)+.46*smoothstep(.584,.977,dot(lum,light)));
              disc+=light*weight;sum+=weight;
           }
           col=mix(col,disc/sum,smoothstep(.14,1.42,blur));
        }
     }else col=mix(col,soft*.125,.67*smoothstep(.09,1.08,blur));
     // Preserve the contrast of white down under a sun shaft. Glare
     // should spread into the surrounding shadows, with gentle rolloff
     // inside the already bright part of the frame.
     float gain=.0122*(1.-.811*smoothstep(.47,.896,here));
     col+=bloom*gain;
     float frontal=sat(dot(ray,sun));
     float polar=smoothstep(46.,269.,optic)*(.699-.28*smoothstep(.8,1.5,density));
     polar*=1.-smoothstep(16.,31.,d);
     vec3 radiant=col*col*mix(cloud.a,1.,polar)+cloud.rgb*(1.-polar);
     radiant+=sunlight*pow(frontal,27.)*sunLux*.089*(1.-exp(-d*.44))*(1.-polar);
     col=sqrt(max(vec3(.0),radiant));
     col=max(vec3(0.),(col-.055)*1.071);
     col=(col-.5)*1.041+.5;
     vec3 br=max(col-.851,vec3(.0));
     col=min(vec3(.851),col)+br/(1.+4.391*br);
     vec2 uv=crop.xy+crop.zw*V-.5;col*=1.-.47*dot(uv,uv);
     gl_FragColor=vec4(pow(max(vec3(.0),col),vec3(1.035,1.019,1.028))+grain(),1.);
   }`;
export class Atmosphere{
 constructor(r,scene,w){
   const u=w.uniforms;
   let sphere=new T.Mesh(new T.SphereGeometry(47,26,16),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 V;void main(){V=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
   fragmentShader:common+`
    varying vec3 V;uniform highp sampler3D density3;
    void main(){vec3 v=normalize(V);float f=sat(dot(v,sun));
      vec3 p=v*1.46+vec3(.0,.1,tTime*.004);
      float cloud=smoothstep(.31,.69,texture(density3,p*.68).x*.67+texture(density3,p*2.7).x*.33);
      vec3 c=mix(horizon*.65,zenith,smoothstep(.0,.82,v.y));
      c=mix(c,mix(vec3(.86,.847,.788),vec3(.069,.093,.158),night),cloud*.77);
      c+=sunlight*sunLux*(pow(f,8.)*.64+pow(f,115.)*2.5+pow(f,550.)*18.);
      gl_FragColor=vec4(film(c),1.);}`}));
   sphere.frustumCulled=false;sphere.renderOrder=-4;scene.add(sphere);
   const t=new T.WebGLRenderTarget(2,2,{depthBuffer:true,samples:4});t.depthTexture=new T.DepthTexture(2,2,T.UnsignedIntType);this.target=t;
   const fog=new T.WebGLRenderTarget(2,2,{depthBuffer:false,type:r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType});
   const clean=fog.clone(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
   let uniforms=this.u={...u,tex:U(t.texture),zMap:U(t.depthTexture),viewProj:U(new T.Matrix4()),eye:U(v3()),pixel:U(new T.Vector2()),focus:U(1),archivePlane:U(0),aimPoint:U(new T.Vector2(.5,.5)),optic:U(0),printQuality:U(0),factor:U(1),crop:U(new T.Vector4(0,0,1,1)),probe:U(new T.Vector2()),useFocus:U(0),fogIn:U(fog.texture),fogTex:U(clean.texture),fogPx:U(new T.Vector2()),density:U(1.),volumeSteps:U(30)};
   // Sampling a signed, world-aligned bank mask in the volume pass is
   // cheaper than evaluating multiple meanders at every ray-march step.
   const pixels=new Uint8Array(160*160);
   const mistMask=new T.DataTexture(pixels,160,160,T.RedFormat);
   mistMask.minFilter=mistMask.magFilter=T.LinearFilter;
   uniforms.streamFog=U(mistMask);
   const origin=new T.Vector2(1e25,1e25);
   uniforms.fogOrigin=U(origin);
   function mistNear(p){
      const x=12*Math.round(p.x/12),z=12*Math.round(p.z/12);
      if(origin.x===x&&origin.y===z)return;
      origin.set(x,z);
      for(let j=0,u=0;j<160;j++)for(let i=0;i<160;i++){
         const d=bank(x+(i-79.5)*.5,z+(j-79.5)*.5);
         const f=Math.min(1,Math.max(0,(4.36-d)*.196));
         pixels[u++]=Math.round(226*f*f*(3-2*f))
      }
      mistMask.needsUpdate=true
   }
   function screen(shader){
     const z=new T.Scene();z.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,vertexShader:vertex,fragmentShader:shader})));return z;
   }
   const ir=screen(shared+GLSL+scan);
   const pass=screen(volume),fx=screen(grade),filtered=screen(filter);
   const spot=screen(shared+`
     uniform vec2 probe;uniform float useFocus;
     void main(){
       float d=floor(clamp((useFocus>.5?focused():length(point(probe)-eye))*800.,0.,65535.)+.5);
       gl_FragColor=vec4(floor(d/256.)/255.,mod(d,256.)/255.,.0,1.);
     }`);
   const sample=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),rgba=new Uint8Array(4);
   this.readDepth=(x,y,af=false)=>{
      const prior=r.getRenderTarget();
      uniforms.probe.value.set(x,y);uniforms.useFocus.value=+af;
      r.setRenderTarget(sample);r.render(spot,cam);
      r.readRenderTargetPixels(sample,0,0,1,1,rgba);
      r.setRenderTarget(prior);return (rgba[0]*256+rgba[1])/800.
   };
   this.size=(x,y,quality=1)=>{
     let a=quality>1?.5:quality<0?.43:quality<.82?.335:.485;
     let samples=quality<0?0:4;
     if(t.samples!==samples){t.dispose();t.samples=samples}
     u.rasterHeight.value=y;t.setSize(x,y);uniforms.pixel.value.set(1/x,1/y);
     fog.setSize(Math.ceil(x*a),Math.ceil(y*a));clean.setSize(fog.width,fog.height);uniforms.fogPx.value.set(1/fog.width,1/fog.height);
     uniforms.volumeSteps.value=quality>1?72:quality<0?15:quality<.8?20:uniforms.printQuality.value>.5?54:30
   };
   this.scene=scene;
   this.draw=(c,dist,out=null)=>{
     c.updateMatrixWorld();uniforms.viewProj.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse);
     mistNear(c.position);
     uniforms.eye.value.copy(c.position);uniforms.focus.value=dist;
     r.setRenderTarget(t);r.render(this.scene,c);
     if(u.infrared.value>.5){r.setRenderTarget(out);r.render(ir,cam);return}
     r.setRenderTarget(fog);r.render(pass,cam);
     r.setRenderTarget(clean);r.render(filtered,cam);
     r.setRenderTarget(out);r.render(fx,cam)
   }

   const rng=random(91),a=new Float32Array(1300*3);for(let i=0;i<a.length;i+=3){a[i]=rng()*12-6;a[i+1]=rng()*5;a[i+2]=rng()*12-6}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));
   let motes=new T.Points(g,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:u,vertexShader:`uniform float tTime;varying float b;void main(){
    vec3 p=position+12.*floor((cameraPosition-position)/12.+.5);p.x+=sin(p.z+tTime*.47)*.28;p.y+=sin(tTime*.71+p.x*6.)*.11;p.z+=.24*cos(tTime*.37+p.y);
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    b=(.46+.37*sin(p.x*7.+tTime))*smoothstep(.38,1.1,-v.z);
    gl_PointSize=clamp(7./max(.1,-v.z),1.4,8.);
   }`,fragmentShader:`varying float b;void main(){gl_FragColor=vec4(1.,.85,.38,b*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));}`}));motes.frustumCulled=false;scene.add(motes);
 }
}
