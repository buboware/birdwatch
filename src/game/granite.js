import * as T from 'three';
import {clamp,random,mix,PI,U,v3} from './core.js';
import {transect,ground,level,bank,channel,bedW,slope,reaches,followReach} from './habitat.js';
import {opening} from './meadow.js';
import {rockVS,rockFS} from './stoneLight.js';
const {max,min,hypot,cos,sin,abs,floor}=Math;

// Bake the upper skin from the actual triangles. Walking, landing and flight clearance
// query this shared field, including the uneven edges of each scanned boulder.
function footprint(p,faces,size){
   const raster=new Float32Array(size*size);raster.fill(-1);
   const last=size-1;
   for(let i=0;i<faces.length;i+=3){
      const a=3*faces[i],b=3*faces[i+1],c=3*faces[i+2];
      let x=(p[a]+.5)*last,z=(p[a+2]+.5)*last;
      let ux=last*(p[b]-p[a]),uz=last*(p[b+2]-p[a+2]),vx=last*(p[c]-p[a]),vz=last*(p[c+2]-p[a+2]);
      let det=ux*vz-uz*vx;if(abs(det)<1e-7)continue;
      let x1=Math.ceil(x+min(ux,vx,0)),x2=floor(x+max(ux,vx,0));
      let z1=Math.ceil(z+min(uz,vz,0)),z2=floor(z+max(uz,vz,0));
      for(let j=z1;j<=z2;j++)for(let k=x1;k<=x2;k++){
         let dx=k-x,dz=j-z,u=(dx*vz-dz*vx)/det,v=(dz*ux-dx*uz)/det;
         if(min(u,v,1.-u-v)<-.00007)continue;
         let m=k+j*size;raster[m]=max(raster[m],p[a+1]*(1-u-v)+u*p[b+1]+v*p[c+1])
      }
   }
   return (u,v)=>{
      let x=(u+.5)*last,z=(v+.5)*last;
      if(x<0||x>=last||z<0||z>=last)return -1;
      let i=floor(x)+floor(z)*size,s=x%1,t=z%1;
      let a=raster[i],b=raster[i+1],c=raster[i+size],d=raster[i+size+1];
      if(min(a,b,c,d)<0)return raster[Math.round(x)+Math.round(z)*size];
      return mix(mix(a,b,s),mix(c,d,s),t)
   }
}
function buildSource(asset,wall,mat,scene){
   const pos=new T.BufferAttribute(asset.p,3),box=new T.Box3().setFromBufferAttribute(pos);
   const span=box.getSize(v3()),center=box.getCenter(v3());center.y=box.min.y;
   let point=v3(),norm=new T.BufferAttribute(asset.n,3);
   for(let j=0;j<pos.count;j++){
      point.fromBufferAttribute(pos,j).sub(center).divide(span);pos.setXYZ(j,point.x,point.y,point.z);
      point.fromBufferAttribute(norm,j).multiply(span).normalize();norm.setXYZ(j,point.x,point.y,point.z)
   }
   const sample=footprint(asset.p,asset.idx,wall?100:57);
   const uv=new T.BufferAttribute(asset.uv,2);
   const layers=[asset.idx,...asset.lods].map(idx=>{
     let g=new T.BufferGeometry();g.setAttribute('position',pos);g.setAttribute('normal',norm);g.setAttribute('uv',uv);g.setIndex(new T.BufferAttribute(idx,1));
     let m=new T.InstancedMesh(g,mat,wall?184:144);m.layers.enable(3);m.instanceMatrix.setUsage(T.DynamicDrawUsage);
     m.setColorAt(0,new T.Color(1,1,1));m.name=wall?'Granite faces':'Stream boulders';m.visible=false;m.count=0;scene.add(m);
     return m
   });
   return {layers,sample}
}

export class Granite {
 constructor(scene,maps,u){
    this.sources=[];this.x=999;this.z=999;
    const set=(stem,wall)=>{
       if(!maps[stem])return;
       let uniforms={...u,scanned:u['t'+stem],scannedNormal:u['t'+stem+'N'],orm:u['t'+stem+'ARM'],wall:U(+wall)};
       const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:rockVS,fragmentShader:rockFS});
       for(let f of maps[stem])this.sources.push(buildSource(f,wall,mat,scene))
    };
    set('cliff',true);set('talus',false);
    this.transform=new T.Object3D();this.tint=new T.Color();
 }
 region(list,i,j){
    const x0=12*i,z0=12*j;
    const inside=(x,z)=>x>=x0&&x<x0+12&&z>=z0&&z<z0+12;
    const place=(id,x,y,z,W,H,D,yaw,dye)=>{
       if(!inside(x,z))return;
       const field=opening(x,z);
       if(!id&&(field>.186||bank(x,z)<.21&&hypot(x,z)>32))return;
       if(id&&field>.359&&bank(x,z)>1.337&&H>.56)return;
       if(id&&field>.27&&bank(x,z)>.836){
          let s=1.-field*.43;W*=s;D*=s;H*=s;
          y=ground(x,z)-H*.397
       }
       const sample=this.sources[id]?.sample,c=cos(yaw),s=sin(yaw);
       let r=hypot(W,D)*.5;
       const surface=(X,Z)=>{
          let dx=X-x,dz=Z-z;
          let u=(dx*c-dz*s)/W,v=(dx*s+dz*c)/D;
          let t=sample?sample(u,v):1.-3.84*(u*u+v*v);
          return t<0?-Infinity:y+t*H
       };
       list.push({x,y,z,W,H,D,yaw,dye,r,high:y+H,h:H,scan:id,surface})
    };
    // The stream side of each cliff is chosen deterministically in world coordinates.
    if(abs(x0+6)<43){
       for(let k=j*3;k<j*3+3;k++)for(let side of [-1,1]){
          let rand=random(Math.imul(k+681,12238691)^Math.imul(side,1146134));
          const R=(lo,hi)=>mix(lo,hi,rand());
          let z=4*k+R(.86,3.16),a=transect(z),lip=side<0?a.left:a.right,rise=side<0?a.riseA:a.riseB;
          let x=a.cx+side*(a.bw+lip+1.1);
          let tilt=(channel(z+1)-channel(z-1))*.5;
          let yaw=-side*PI*.5+R(-.23,.23)-.39*tilt;
          const ledge=a.h+lip*.089;
          if(rise>1.38&&hypot(x,z)>4.4){
             place(0,x,ledge-.371,z,R(4.13,6.81),rise*R(.93,1.22)+1.013,R(2.49,3.65),yaw,R(.77,1.024));
          }
          if(rand()<.847){
             let px=x+side*(3.36+a.oblique);
             place(0,px,ledge+rise-.894,z,R(4.66,8.34),a.upper*R(.91,1.19)+2.41,R(3.33,5.61),yaw+R(-.22,.22),R(.74,1.054))
          }
          for(let t=0;t<3;t++){
             let pz=k*4+R(.26,3.73);
             let reach=t===0?R(-.49,.19):t===1?R(.29,.98):R(1.,1.88);
             let px=channel(pz)+side*(bedW(pz)+reach);
             if(hypot(px,pz)<2.11||rand()>.81)continue;
             const m=floor(R(1,7.999)),r=t===0?R(.34,1.06):R(.47,1.517);
             let base=ground(px,pz);
             place(m,px,min(base,level(pz)+.44)-r*.51,pz,r*2.,r*R(.871,1.74),r*R(1.13,2.04),R(-3.14,3.14),R(.734,1.127))
          }
       }
    }
    // Use global river abscissas, then assign each stone to its owner's
    // cell. No duplicates when a branch crosses the boundary of two cells.
    for(let k=j*4;k<(j+1)*4;k++){
       const z=k*3+.38+2.19*random(Math.imul(k+551,12238771))();
       for(const arm of reaches(z,x0-10,x0+22)){
          if(!arm.i&&!arm.type||arm.bw<.61)continue;
          const low=followReach(arm,z-.47),high=followReach(arm,z+.47);
          const tilt=Math.atan2(high.cx-low.cx,.94);
          const seed=Math.imul(k+401,37445147)^Math.imul(arm.i+731,149933)^Math.imul(arm.type+13,7303237);
          for(const side of [-1,1]){
             const r=random(seed^Math.imul(side,1897783));
             const offset=side*(arm.bw+.241),edge=arm.cx+offset;
             for(let m=0;m<3;m++){
                const px=edge+side*(m*.693+r()*.816-.87),pz=z+(r()-.5)*1.46;
                if(r()<.34||bank(px,pz)<-.74)continue;
                const width=(.162+.733*r()**2)*(m===0?1.08:m===1?.88:1.27);
                const h=width*(.773+.76*r());
                const base=min(ground(px,pz),level(pz)+.71);
                place(1+floor(7*r()),px,base-h*(.342+.322*r()),pz,1.87*width,h,(1.09+1.15*r())*width,tilt+4*r(),.77+.34*r())
             }
             const extra=2.32+3.61*r(),px=edge+side*extra;
             if(!inside(px,z)||bank(px,z)<1.23)continue;
             const H=ground(px,z),rise=H-ground(px-1.24*side,z);
             if(rise<.49||H<level(z)+.52||r()<.29)continue;
             const width=2.17+2.26*r(),height=min(4.92,.82+rise*(1.34+.84*r()));
             place(0,px,H-.62*height,z,width,height,width*(.47+.19*r()),
                -side*PI*.5+tilt+(r()-.5)*.73,.72+.311*r())
          }
       }
    }
    const rng=random(Math.imul(i-27,466173)^Math.imul(j-1073,8406713));
    for(let k=0;k<8;k++){
       let x=x0+rng()*12,z=z0+rng()*12;
       if(bank(x,z)<5.44||hypot(x,z)<6.14)continue;
       const size=.47+rng()**2*2.41,y=ground(x,z),d=slope(x,z,.62);
       if(d>1.24&&k<4){
         const yaw=Math.atan2(ground(x-.6,z)-ground(x+.6,z),ground(x,z-.6)-ground(x,z+.6));
         place(0,x,y-size*1.16,z,size*3.1,size*2.32,size*1.84,yaw,.741+.244*rng())
       }else if(d<1.17){
         place(1+floor(rng()*7),x,y-.411*size,z,size*1.97,size*(.927+rng()*.61),size*1.52,2*PI*rng(),.75+.24*rng())
       }
    }
    if(i>=-1&&i<1&&j>=-2&&j<=0){
       // Broken blocks split the falling water into channels at the lip.
       for(const [id,x,y,z,w,h,d,a] of [
        [5,-4.325,.45,-11.54,2.46,3.37,2.19,.27],[7,-.714,.35,-11.52,2.03,3.731,2.71,-.24],
        [6,-3.232,2.67,-12.29,1.017,1.28,.869,.82],[2,-.993,.13,-11.916,1.436,2.294,1.256,.29],
        [1,-3.11,.58,-11.182,1.726,.852,1.216,-.47],[6,-1.3,.457,-10.836,1.817,1.199,1.18,.842],
        [3,-1.964,-.472,-7.472,1.538,1.274,1.31,.64],[4,.51,-.14,-6.745,1.52,.91,1.348,-.372],
        [3,-3.435,-.616,-3.167,2.77,1.723,1.97,.52],[1,1.224,-.346,-3.423,1.45,.953,1.5,-.44],
        [7,-2.143,3.066,-12.484,.657,.653,.84,-.581],[4,-2.939,.53,-10.716,.677,.436,.641,.34],
        [4,-7.114,-2.374,6.844,2.562,2.789,2.756,-.482],[2,-6.772,-2.418,8.322,1.546,1.056,1.982,.584],
        [5,-2.343,-2.503,6.824,2.12,2.639,2.571,.631],[7,-2.494,-2.73,8.12,1.689,1.669,1.739,-.213],
        [6,-5.262,-1.031,6.024,.972,.874,1.046,.534],[3,-3.657,-1.263,6.246,1.136,1.179,.876,-.854],
        [6,-5.342,-2.489,7.724,1.194,.922,1.324,.652],[1,-3.172,-2.428,8.241,1.136,.813,1.137,.28],
        [4,-.917,-.431,-4.583,1.057,.613,.966,.705],[5,-3.691,-.603,1.48,2.23,1.538,1.763,.52]
       ])place(id,x,y,z,w,h,d,a,.933)
    }
 }
 sync(rocks,x,z,revision,photo=false,air=false){
    if(this.rev===revision&&this.hq===photo&&hypot(x-this.x,z-this.z)<1.38)return;
    this.x=x;this.z=z;this.rev=revision;this.hq=photo;
    if(!this.sources.length)return;
    for(const src of this.sources)for(const mesh of src.layers)mesh.count=0;
    let obj=this.transform,col=this.tint,tri=0;
    for(let rock of rocks){
       if(rock.scan==null)continue;
       const {x:px,y,z:pz,W,H,D,yaw,dye,scan}=rock;
       let dist=hypot(x-px,z-pz)-rock.r;
       if(dist>(air?37.:39.))continue;
       let layer=air?(dist<5.1?1:2):photo?dist<22.?0:1:dist<(scan===0?7.7:5.614)?0:dist<16.?1:2;
       const m=this.sources[scan].layers[layer];
       if(m.count>=m.instanceMatrix.count)continue;
       obj.position.set(px,y,pz);obj.rotation.set(0,yaw,0);obj.scale.set(W,H,D);obj.updateMatrix();
       m.setMatrixAt(m.count,obj.matrix);m.setColorAt(m.count,col.setRGB(dye,dye*(.953+.087*sin(px)),dye*(.996+.084*cos(pz))));
       tri+=m.geometry.index.count/3;m.count++;
    }
    this.tri=tri;
    for(const src of this.sources)for(const m of src.layers){
       m.visible=m.count>0;
       if(m.visible){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.computeBoundingSphere()}
    }
 }
}
