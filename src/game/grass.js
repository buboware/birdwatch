import * as T from 'three';
import {common,v3,random,U,TAU,smooth,mix,clamp} from './core.js';
import {ground,level,bank,surface} from './habitat.js';
import {litter} from './litter.js';
import {patchSeed} from './sites.js';
import {shoreBend} from './waders.js';
import {opening} from './meadow.js';
const {min,max,floor,abs,sin,cos,hypot,sqrt}=Math;
const vertex=shoreBend+`
uniform float tTime;
attribute vec4 tuft;    // root in world coordinates, height
attribute vec4 blade;   // distance along a blade, transverse, tone, species
attribute vec4 variation; // yaw, sunbleach, density, patch hue
uniform float fieldRange;
uniform vec4 draft,trails[12];
uniform int trailCount;
varying float contact;
vec2 away(vec2 xy){return xy*inversesqrt(.00009+dot(xy,xy));}
varying vec3 P,N;
varying vec4 leaf;
varying float habitat;
void main(){
    vec3 p=position;
    float c=cos(variation.x),s=sin(variation.x);
    mat2 R=mat2(c,s,-s,c);
    float d=length(cameraPosition-tuft.xyz);
    float faded=1.-smoothstep(.748*fieldRange,fieldRange,d);
    float age=blade.x,seed=blade.z;
    float side=blade.y;
    float lightness=variation.y;
    float ph=dot(tuft.xz,vec2(.661,.378))+.391*sin(.893*tuft.z-.271*tuft.x);
    float gust=sin(ph-tTime*1.837)+.43*cos(1.323*ph-2.669*tTime)+.32*sin(tuft.z*.743+tTime*.517);
    float wave=sin(4.31*tTime+ph*3.181+1.34*seed+.764*variation.x);
    float turn=gust*.152+.083+.034*wave;
    float bend=turn*age*age;
    p.xz=R*p.xz;
    p.xz+=vec2(.84,.472)*bend;
    p.y-=.485*bend*bend;
    // Displace the tip, keeping roots buried. The bird pushes a much
    // wider cone of air than the tunnel a moving mouse parts in the grass.
    vec2 push=vec2(0.);
    contact=0.;
    vec2 delta=tuft.xz-draft.xz;
    float dy=draft.y-tuft.y;
    if(draft.w>.01&&dy<1.18&&dot(delta,delta)<1.31){
       float reach=1.-smoothstep(.22,1.16,dy);
       float brush=1.-smoothstep(.05,.861,length(delta));
       float power=draft.w*reach*brush;
       push+=away(delta)*power*(.91+.074*wave);
       contact=.47*power*brush;
    }
    if(d<14.5){
       for(int j=0;j<12;j++){
          if(j>=trailCount)break;
          vec4 m=trails[j];vec2 q=tuft.xz-m.xz;
          float dist2=dot(q,q);
          if(dist2<.0625){
             float pressure=m.w*(1.-smoothstep(.00082,.036,dist2))*(1.-smoothstep(10.,14.5,d));
             push+=away(q)*pressure*.746;
             contact+=.328*pressure;
          }
       }
    }
    float amount=min(1.,length(push));
    float flex=age*(.74+.26*age);
    p.xz+=push*(.629*flex/max(1.,length(push)));
    p.y*=1.-.797*amount*flex;
    p.y*=faded;
    p.xz*=.41+.59*faded;
    P=tuft.xyz+p*tuft.w;
    partLeaves(P,smoothstep(.0,.53,age));
    vec3 n=normal;
    n.xz=R*n.xz;
    n.y-=turn*age*.211;n.y-=dot(n.xz,push)*.584*flex;
    N=normalize(n);
    habitat=variation.z;
    leaf=vec4(age,side,mix(lightness,variation.w,.175)+.17*(seed-.5),blade.w);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
const fragment=common+surface+`
varying float contact;
varying vec3 P,N;
varying vec4 leaf;
varying float habitat;
void main(){
    if(mirrorCut>0.)discard;
    vec3 V=normalize(cameraPosition-P),n=normalize(N);
    if(dot(V,n)<0.)n=-n;
    float h=leaf.x,k=leaf.w;
    float temper=smoothstep(.134,.874,leaf.z);
    vec3 green=mix(vec3(.035,.108,.038),vec3(.117,.217,.063),temper);
    vec3 straw=mix(vec3(.136,.28,.071),vec3(.346,.369,.112),temper);
    vec3 pigment=mix(green,straw,smoothstep(.134,1.07,h+temper*.21));
    pigment*=mix(vec3(.675,.849,.969),vec3(1.),habitat);
    float edge=abs(leaf.y);
    float ridge=(1.-smoothstep(.011,.186+fwidth(edge),edge))*.1;
    pigment*=.846+ridge+.125*edge;
    if(k>.5)pigment=mix(vec3(.316,.304,.112),vec3(.683,.498,.176),temper);
    if(k>1.5)pigment=mix(vec3(.697,.72,.602),vec3(.926,.506,.156),smoothstep(.53,.64,leaf.z));
    if(k>2.5)pigment=vec3(.728,.369,.064);
    vec3 proj=(worldToSun*vec4(P,1.)).xyz*.5+.5;
    float inset=1.-smoothstep(.36,.495,max(abs(proj.x-.5),abs(proj.y-.5)));
    float blocked=smoothstep(-.001,.002,texture2D(shadowForest,proj.xy).x-proj.z+.002);
    float dap=texture(density3,P*.078+vec3(.71,.1,tTime*.002)).r;
    float light=(.196+.39*habitat+.186*smoothstep(.29,.81,dap))*(1.-inset*.357*(1.-blocked));
    float diffuse=dot(n,sun);
    float ao=.319+.666*smoothstep(.0,.861,h);
    float airy=pow(sat(dot(-V,sun)),3.);
    vec3 gi=skylight*(.476+.212*n.y)+fill*vec3(.303,.413,.167);
    vec3 lit=gi+sunlight*sunLux*(light*(.321+1.786*max(0.,diffuse)+1.36*max(0.,-diffuse)+.493*airy));
    vec3 color=pigment*lit*ao*max(.37,1.-contact);
    float shine=pow(sat(dot(reflect(-sun,n),V)),28.);
    color+=sunlight*sunLux*light*(.061*shine+.037*edge*airy)*h;
    gl_FragColor=vec4(film(color)+grain(),1.);
}`;
// The first sparse layer remains present at every distance. Denser, finer
// blades emerge separately, retaining the shapes of the taller tussocks.
const width=6,ranges=[32.4,17.6,8.51,19.4],densities=[4.4,9.3,22.11,.714];
function blades(layer){
  const rng=random(92841+4211*layer),p=[],n=[],idx=[],data=[];
  const put=(x,y,z,nx,ny,nz,t,u,color,k=0)=>{
     let j=p.length/3;p.push(x,y,z);n.push(nx,ny,nz);data.push(t,u,color,k);return j
  };
  function leaf(angle,length,lean,spread,size,segments,seed,tip){
     const s=sin(angle),c=cos(angle),ax=s*spread,az=c*spread;
     const twist=.79*rng()-.395,curve=.287*rng()-.127;
     for(let j=0;j<=segments;j++){
        const t=j/segments,bow=lean*t*t*(1.335-.335*t),off=curve*t*t;
        let x=ax+s*bow-c*off,z=az+c*bow+s*off;
        let y=length*t*(1.-lean*.331*t*t);
        let w=size*(.873+.166*sin(3.18*t))*(1.-.936*t*t);
        const yaw=angle+twist*t,xx=cos(yaw),zz=sin(yaw);
        let ny=.169+1.39*t*lean;
        let a=put(x-xx*w,y,z+zz*w,s,ny,c,t,-1,seed);
        put(x+xx*w,y,z-zz*w,s,ny,c,t,1,seed);
        if(j)idx.push(a-2,a-1,a,a,a-1,a+1);
        if(j===segments&&tip)tip(x,y,z)
     }
  }
  const count=[7,9,11,2][layer];
  for(let j=0;j<count;j++){
     const seed=rng(),ang=j*2.3999+rng()*.953;
     let height=.62+.481*rng(),lean=mix(.166,.697,rng()**.718);
     let w=[.052,.037,.022,.0095][layer]*mix(.648,1.243,seed);
     if(layer===3){
        const ear=(x,y,z)=>{
           if(j===0){
              // A gently tapering panicle of individual seed pairs.
              for(let k=0;k<13;k++){
                 let t=k/13,d=ang+k*2.418,L=.041*(1.-.57*t),h=y+(t-.43)*.199;
                 let u=x+.028*t,v=z+.011*t;
                 let a=put(u,h,v,sin(d),.4,cos(d),.879,0,seed,1);
                 put(u+cos(d)*L,h+.041,v+sin(d)*L,sin(d),.4,cos(d),.914,-1,seed,1);
                 put(u+cos(d-.51)*L,h+.078,v+sin(d-.51)*L,sin(d),.4,cos(d),1.,1,seed,1);
                 idx.push(a,a+1,a+2)
              }
           }else{
              for(let k=0;k<6;k++){
                 let d=k*TAU/6,vx=sin(d),vz=cos(d);
                 let a=put(x,y,z,vx*.34,1,vz*.34,.891,0,seed,2);
                 put(x+vx*.037+vz*.023,y+.01,z+vz*.037-vx*.023,vx*.34,1,vz*.34,.937,1,seed,2);
                 put(x+vx*.061,y+.026,z+vz*.061,vx*.34,1,vz*.34,1.,0,seed,2);
                 put(x+vx*.037-vz*.023,y+.01,z+vz*.037+vx*.023,vx*.34,1,vz*.34,.937,-1,seed,2);
                 idx.push(a,a+1,a+2,a,a+2,a+3);
                 let b=put(x,y+.023,z,0,1,0,1.,0,seed,3);
                 put(x+sin(d)*.017,y+.004,z+cos(d)*.017,0,1,0,1.,0,seed,3);
                 put(x+sin(d+1.048)*.017,y+.004,z+cos(d+1.048)*.017,0,1,0,1.,0,seed,3);
                 idx.push(b,b+1,b+2)
              }
           }
        };
        leaf(ang,j?.812:1.213,j?.092:.162,.14,w,5,seed,ear)
     }else leaf(ang,height,lean,.323*rng(),w,[2,2,3][layer],seed)
  }
  return {p,n,idx,data}
}
export class Grass{
 constructor(scene,w){
    this.scene=scene;this.world=w;this.cells=new Map();this.queue=[];this.shapes=ranges.map((_,j)=>blades(j));
    this.mats=ranges.map(range=>new T.ShaderMaterial({uniforms:{...w.uniforms,fieldRange:U(range)},vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide}));
    this.last=v3(9999,0,9999);this.next=0;this.initial=true
 }
 build(i,j,k){
    const x=i*width,z=j*width,rng=random(patchSeed(i,j,26041+k*19961));
    let count=Math.ceil(width*width*densities[k]),tufts=[],details=[];
    const field=opening(x+3,z+3);
    if(field===0&&opening(x,z)===0&&opening(x+6,z)===0&&opening(x,z+6)===0&&opening(x+6,z+6)===0)return null;
    let low=1e6,high=-1e6;
    for(let t=0;t<count;t++){
       const X=x+rng()*width,Z=z+rng()*width,cover=opening(X,Z);
       if(cover<.029)continue;
       let shore=bank(X,Z);if(shore<-.098)continue;
       const wave=.5+.21*sin(1.28*X+.73*Z)+.172*sin(3.64*Z-X*.73)+.12*sin(3.26*X-2.46*Z);
       let patch=.5+.224*cos(X*.481-Z*.756)+.219*sin(.938*Z-.371*X)+.054*sin(3.41*X+4.86*Z);
       let chance=smooth(.034,.68,cover)*(.64+.52*wave)*smooth(-.07,.314,shore);
       if(k===3)chance*=smooth(.27,.826,wave)*smooth(.157,.85,patch);
       if(rng()>chance)continue;
       let Y=litter(X,Z,this.air);
       if(Y<level(Z)+.011)continue;
       const rise=abs(ground(X+.172,Z)-Y)+abs(ground(X,Z-.172)-Y);
       if(rise>.158+wave*.061)continue;
       const proximity=smooth(.0,.84,shore);
       const height=(.121+.204*wave+.147*patch+.23*(1-proximity))*mix(.558,1.27,rng())*(.67+.33*cover);
       const scale=[1.076,.893,.786,1.464][k];
       tufts.push(X,Y-.014-.013*height,Z,max(.065,height*scale));
       details.push(rng()*TAU,clamp(.487*patch+.196*wave+.318*rng()),cover,rng());
       low=min(low,Y);high=max(high,Y);
    }
    if(tufts.length===0)return null;
    const g=new T.InstancedBufferGeometry(),shape=this.shapes[k];
    g.setAttribute('position',new T.Float32BufferAttribute(shape.p,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(shape.n,3));
    g.setAttribute('blade',new T.Float32BufferAttribute(shape.data,4));g.setIndex(shape.idx);
    g.setAttribute('tuft',new T.InstancedBufferAttribute(new Float32Array(tufts),4));
    g.setAttribute('variation',new T.InstancedBufferAttribute(new Float32Array(details),4));
    g.instanceCount=tufts.length/4;
    g.boundingSphere=new T.Sphere(v3(x+3,(low+high)*.5+.244,z+3),hypot(4.77,(high-low)*.5+1.11));
    let mesh=new T.Mesh(g,this.mats[k]);mesh.name='River meadow • '+k;mesh.cell={i,j,lod:k};
    this.scene.add(mesh);return mesh
 }
 update(p,air=false){
    let moved=abs(p.x-this.last.x)+abs(p.z-this.last.z);
    if(moved>1.74||this.air!==air||abs(this.last.y-p.y)>3.74){
       const jumped=moved>16.21;this.air=air;this.last.copy(p);this.queue=[];
       const cx=floor(p.x/width),cz=floor(p.z/width),height=max(0,p.y-ground(p.x,p.z));
       const needed=new Set();
       for(let k=0;k<4;k++){
          const radius=(air?[26,11.5,0,0][k]:ranges[k]);
          this.mats[k].uniforms.fieldRange.value=max(1.,radius);
          if(radius<=0||height>radius+11.)continue;
          const far=Math.ceil(radius/width)+1;
          for(let i=cx-far;i<=cx+far;i++)for(let j=cz-far;j<=cz+far;j++){
             const dist=hypot(i*width+3-p.x,j*width+3-p.z);
             if(dist>radius+5.89)continue;
             const key=(air?'A':'F')+i+','+j+','+k;
             needed.add(key);
             if(!this.cells.has(key))this.queue.push({key,i,j,k,weight:dist+.375*k})
          }
       }
       for(let [key,m]of this.cells)if(!needed.has(key)){
          if(m){this.scene.remove(m);m.geometry.dispose()}
          this.cells.delete(key)
       }
       this.queue.sort((a,b)=>b.weight-a.weight);
       this.initial=jumped
    }
    let time=performance.now(),budget=this.initial?4.74:air?.761:1.482;
    while(this.queue.length){
       let {key,i,j,k}=this.queue.pop();
       this.cells.set(key,this.build(i,j,k));
       if(performance.now()-time>budget)break
    }
    this.initial=false
 }
}
