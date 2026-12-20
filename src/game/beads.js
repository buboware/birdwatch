// Droplets detached from wet bills are drawn only at telephoto scales.
// Sample release times from the feeding cycle. No particle queue or history
// is needed in the player save, including on a photographed feeding strike.
import * as T from 'three';
import {common,random,v3,clamp,smooth} from './core.js';
import {level} from './habitat.js';

const rng=random(6438423);
const drops=Array.from({length:34},(_,i)=>({
   delay:.009+.522*rng()**1.61,azimuth:6.283185*rng(),
   lateral:.014+.353*rng()**2.41,radius:.000677+.001456*rng()**1.57,
   descent:.042+rng()*.31,offset:2.*rng()-1.,fish:i%3!==0
})).sort((a,b)=>a.delay-b.delay);
const matrix=new T.Matrix4(),rot=new T.Quaternion(),scale=v3(),up=v3(0,1,0);
const end=v3(),forward=v3(),reach=v3(),origin=v3(),across=v3(),velocity=v3(),place=v3();
export class RiverBeads{
 constructor(scene,w){
   const mat=new T.ShaderMaterial({
     // A wet bead must be in the depth buffer. Otherwise the thin lens
     // gives each drop the much larger defocus of the river behind it.
     uniforms:w.uniforms,transparent:true,depthWrite:true,
     vertexShader:`varying vec3 p,n;
     void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 m=mat3(instanceMatrix);
        vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        n=normalize(m*(normal/s));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
     }`,
     fragmentShader:common+`varying vec3 p,n;
     void main(){
        vec3 V=normalize(cameraPosition-p),N=normalize(n);
        float nv=sat(dot(N,V)),f=.025+.975*p5(1.-nv);
        vec3 R=reflect(-V,N);
        float sunspot=pow(sat(dot(R,sun)),98.)+pow(sat(dot(R,normalize(V+vec3(-.53,.81,.27)))),39.)*.48;
        float caustic=pow(sat(dot(N,normalize(V+vec3(.31,-.79,-.07)))),24.);
        float bright=pow(sat(dot(N,normalize(V+vec3(-.41,.37,-.14)))),57.);
        vec3 c=mix(fill*.4,skylight,smoothstep(-.31,.496,R.y))*(.132+f);
        c+=(sunlight*sunLux*(sunspot*3.74+caustic*.81)+skylight*(1.-nv)*.453);
        c+=bright*(skylight+.917*sunlight*sunLux)*1.793;
        gl_FragColor=vec4(film(c),sat(.279+.583*f+sunspot+caustic*.653+bright));
     }`
   });
   this.mesh=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),mat,128);
   this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
   this.mesh.count=0;this.mesh.frustumCulled=false;this.mesh.visible=false;this.mesh.renderOrder=2;
   scene.add(this.mesh)
 }
 emit(b){
   const a=this.mesh,m=b.mesh,heron=b.species==='heron',swan=b.species==='swan';
   const cycle=b.dive-(heron?.881:2.289);
   if(cycle<0||cycle>.972)return;
   m.point(m.tip,end);
   m.point(m.lib.pivots[m.rig.idx.Skull].p,origin);
   forward.copy(end).sub(origin).normalize();
   across.crossVectors(up,forward).normalize();
   const show=heron&&b.showFish;
   for(const d of drops){
      if(a.count>=128)break;
      const t=cycle-d.delay;
      if(t<-.017)break;
      if(t>.392)continue;
      const fall=Math.max(0,t);
      if(d.fish&&show)reach.copy(b.fish.position).addScaledVector(across,d.offset*.044);
      else reach.copy(end).addScaledVector(forward,-.012-.011*d.offset);
      const r=d.radius*(swan?1.56:1.)*smooth(-.017,.006,t);
      if(r<.00019)continue;
      const spd=d.lateral*(heron?1.:.36);
      velocity.set(Math.sin(d.azimuth)*spd,-d.descent,Math.cos(d.azimuth)*spd);
      if(!heron)velocity.addScaledVector(forward,-.128);
      place.copy(reach).addScaledVector(velocity,fall);
      place.y-=(d.fish&&show?.0076:swan?.009:.0047)+4.905*fall*fall;
      if(place.y<level(place.z)+r)continue;
      velocity.y-=9.81*fall;
      const stretch=1.+clamp(velocity.length()*.419,0.,.821);
      rot.setFromUnitVectors(up,velocity.normalize());
      scale.set(r,r*stretch,r);
      a.setMatrixAt(a.count++,matrix.compose(place,rot,scale))
   }
 }
 finish(){
   const m=this.mesh;m.visible=m.count>0;
   if(m.visible)m.instanceMatrix.needsUpdate=true
 }
 dispose(){
   this.mesh.removeFromParent();this.mesh.geometry.dispose();this.mesh.material.dispose();this.mesh.dispose()
 }
}
