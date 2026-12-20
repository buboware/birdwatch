import {random,TAU} from './core.js';
import {opening,shrubAllowed} from './meadow.js';
import {forestSites} from './sites.js';
import {patchSeed} from './sites.js';
import {ground,bank,level} from './habitat.js';
import {airTrunk} from './airTrunk.js';
import {limbs} from './limbs.js';
const {abs,hypot,max,min,sin,cos,floor,sqrt}=Math;

// Generate one 24 m square. The near and mid rings share root positions,
// landing points and a continuous terrain function with the walking scene.
export function tile(i,j,lod,base,walk=false){
   const strideTiles=walk?1:2,span=strideTiles*12;
   const x0=i*span,z0=j*span,center=x0>=-24&&x0<24&&z0>=-24&&z0<24;
   const inTile=(x,z)=>floor(x/span)===i&&floor(z/span)===j;
   const trunks=[],spots=[];
   const seed=patchSeed(i,j)^174008;
   let rng=random(seed);
   if(center){
      trunks.push(...base.trunks.filter(([x,z])=>inTile(x,z)));
      spots.push(...base.spots.filter(s=>inTile(s.x,s.z)));
   }else{
      for(let a=i*strideTiles;a<(i+1)*strideTiles;a++)for(let b=j*strideTiles;b<(j+1)*strideTiles;b++){
        const forest=forestSites(a*12,b*12,patchSeed(a,b)).map(([x,z,r])=>[x,z,r*1.23]);
        trunks.push(...forest);
        if(lod<2)spots.push(...limbs(forest))
      }
   }
   let v=[],ix=[];
   // Interleaved layout. UV, material, tint and normal are interpolated by the GPU.
   function point(x,y,z,nx,ny,nz,s,t,material,dye){
       v.push(x,y,z,nx,ny,nz,s,t,material,dye)
   }
   function quad(a,b,c,d){ix.push(a,b,c,c,b,d)}
   const N=[36,14,6][lod]*strideTiles,stride=N+1,step=span/N;
   let grid=new Float32Array((N+3)*(N+3));
   const g=N+3;
   for(let b=-1;b<=N+1;b++)for(let a=-1;a<=N+1;a++){
     const x=x0+a*step,z=z0+b*step;
     grid[a+1+(b+1)*g]=ground(x,z)
   }
   for(let b=0;b<=N;b++)for(let a=0;a<=N;a++){
      let x=x0+a*step,z=z0+b*step,k=a+1+(b+1)*g;
      let dx=grid[k-1]-grid[k+1],dz=grid[k-g]-grid[k+g],s=1./sqrt(dx*dx+dz*dz+4*step*step);
      let y=grid[k],n=v.length/10;
      point(x,y,z,dx*s,2*step*s,dz*s,x,z,0,opening(x,z));
      if(a&&b)quad(n-stride-1,n-1,n-stride,n)
   }
   // Skirts seal neighboring resolutions without forcing a dense distant grid.
   for(let edge=0;edge<4;edge++){
      let first=v.length/10;
      function index(k){return edge<2?k+edge*N*stride:k*stride+(edge-2)*N}
      for(let k=0;k<=N;k++){
        let n=index(k)*10;
        point(v[n],v[n+1]-3.3,v[n+2],v[n+3],v[n+4],v[n+5],v[n],v[n+2],0,1);
        if(k)quad(index(k-1),index(k),first+k-1,first+k)
      }
   }
   function pole(a,b,r,R,detail,shade){
      let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],h=hypot(x,y,z);
      if(h<.003)return;
      let l=hypot(x,z),u=l<1e-5?1:-z/l,w=l<1e-5?0:x/l;
      let m=w*y/h,t=(z*u-x*w)/h,o=-u*y/h;
      for(let k=0;k<=detail;k++){
        let f=k/detail,ca=cos(f*TAU),sa=sin(f*TAU),dx=ca*u+sa*m,dy=sa*t,dz=ca*w+sa*o;
        let q=v.length/10;
        point(a[0]+r*dx,a[1]+r*dy,a[2]+r*dz,dx,dy,dz,f,a[1]*.48,2,shade);
        point(b[0]+R*dx,b[1]+R*dy,b[2]+R*dz,dx,dy,dz,f,b[1]*.48,2,shade);
        if(k)quad(q-2,q-1,q,q+1)
      }
   }
   function crown(x,y,z,r,h,dye,n){
      let a=v.length/10,phase=rng()*TAU;
      const sx=.78+.44*rng(),sz=.77+.51*rng(),tx=(rng()-.5)*.46*r,ty=(rng()-.5)*.51*r;
      point(x-tx*.39,y-h*.76,z-ty*.39,0,-1,0,.5,0,3,dye*.49);
      point(x+tx,y+h,z+ty,0,1,0,.5,1,3,dye*1.14);
      for(let k=0;k<n;k++){
         let t=TAU*k/n+phase,dx=cos(t),dz=sin(t),w=r*(.77+rng()*.417),W=w*(.49+rng()*.452);
         let rib=h*(rng()*.409-.337),s=.715+rng()*.427;
         point(x+sx*dx*w,y+rib,z+sz*dz*w,dx,-.211,dz,.5+.5*dx,.5+.5*dz,3,dye*s*.75);
         point(x+sx*dx*W+tx,y+h*(.452+.415*rng()),z+sz*dz*W+ty,dx,.82,dz,.5+.5*dx,.5+.5*dz,3,dye*s);
         let id=a+2+k*2,k2=a+2+(k+1)%n*2;
         ix.push(id,k2,a,k2+1,id+1,a+1);
         quad(id,id+1,k2,k2+1)
      }
   }
   const formats=[[.012,.005,.152,.415],[.158,.009,.347,.403],[.356,.004,.49,.371],[.508,.026,.655,.377],[.679,.01,.824,.426],[.009,.618,.193,.997],[.204,.562,.372,.998],[.408,.596,.581,.997]];
   function frond(x,y,z,t,l,lift,shade,scale){
      const dx=cos(t),dz=sin(t),r=floor(rng()*formats.length),f=formats[r],w=l*(f[2]-f[0])/(f[3]-f[1])*scale;
      let roll=rng()*1.39-.63,droop=.218+rng()*.329;
      for(let j=0;j<3;j++){
         let u=j*.5,cy=lift*u-l*droop*u*u,lean=2.*u*droop-lift/l,id=v.length/10;
         for(let k=0;k<2;k++){
           let s=(k-.5)*w;
           point(x+dx*u*l+dz*s,y+cy+roll*s,z+dz*u*l-dx*s,dx*lean-dz*roll,1.,dz*lean+dx*roll,f[2*k],f[3]+(f[1]-f[3])*u,1,shade*(.63+.37*u))
         }
         if(j)quad(id-2,id-1,id,id+1)
      }
   }
   function spray(x,y,z,l,n,spread=1){
      let angle=rng()*TAU;
      for(let k=0;k<n;k++){
         let a=angle+2.39996*k,reach=l*(.47+rng()*.63);
         frond(x,y,z,a,reach,l*(.35+.76*rng()),.75+rng()*.7,spread)
      }
   }
   function bough(x,y,z,r){
      let angle=rng()*TAU;
      for(let k=0;k<4;k++){
          let t=angle+k*2.4,dx=cos(t),dz=sin(t),l=r*(.66+rng()*.47),dy=(rng()-.31)*.77*l;
          pole([x,y,z],[x+dx*l,y+dy,z+dz*l],.029,.009,3,.67);
          for(let k=0;k<7;k++){
            let u=.24+k*.123;
            frond(x+dx*l*u,y+dy*u,z+dz*l*u,t+(k%2?-1:1)*(.54+rng()*.873),l*(.273+rng()*.277),l*(rng()*.56-.07),.61+.51*rng(),1.16)
          }
      }
   }
   for(let [x,z,R]of trunks){
      const trunk=airTrunk(x,z,R),{y,h,r,ax,az}=trunk;
      rng=trunk.rng;
      let shade=.61+.48*rng();
      let w=2.+rng()*2.09,dye=.72+.48*rng(),a=[x,y-.18,z],tip=[x+ax,y+h,z+az];
      if(!lod){
         pole([x,y-1.67-r,z],a,r,r*1.62,9,shade);
         let bend=[x+ax*.104,y+h*.133,z+az*.104];
         pole(a,bend,r*1.62,r,9,shade);
         pole(bend,tip,r,.21*r,8,shade);
         if(r>.18)for(let k=0;k<4;k++){
            let t=k*1.56+x,px=x+sin(t)*r*3.3,pz=z+cos(t)*r*3.3;
            pole([x,y+3.13*r,z],[px,ground(px,pz)-.049,pz],r*.5,r*.15,5,shade)
         }
      }else if(lod<2||r>.29)pole([x,y-1.4,z],tip,r*1.23,.241*r,lod===1?5:3,shade);
      if(lod<2){
         for(let k=0;k<(lod===1?3:4);k++){
            let t=k*2.42+z,l=1.71+rng()*2.31;
            let v=.392+k*.109+rng()*.14,root=[x+ax*v,y+h*v,z+az*v],end=[root[0]+sin(t)*l,root[1]+l*.46,root[2]+cos(t)*l];
            pole(root,end,r*.433,.025,lod===1?3:5,shade);
            if(!lod){
              bough(...end,l*.734);
              if(r>.289&&k===0&&bank(end[0],end[2])>.5){
                  let p=[end[0]+.25,end[1]-min(h*v-.72,l*1.78),end[2]-.16];
                  pole(end,p,.025,.008,3,.74);
                  spray(...p,.51,7)
              }
            }
            if(lod===1){
               for(let u=0;u<5;u++){
                  let b=t+u*1.27,s=w*(.256+rng()*.291);
                  frond(...end,b,s,.37*s,dye*.753,1.42)
               }
            }
            crown(...end,w*.541,.436+w*.27,dye*.71,lod?5:7)
         }
      }
      crown(...tip,w*(lod===2?1.21:1.01),w*.712,dye,lod===2?5:8);
      if(lod===2){
         for(let u=0;u<(r>.371?2:1);u++){
            let theta=rng()*TAU;
            crown(tip[0]+w*.745*sin(theta),tip[1]-1.411-rng()*2.9,tip[2]+w*.745*cos(theta),w*.831,w*.61,dye*(.62+.32*rng()),4)
         }
      }
      if(!lod)bough(...tip,w*1.29);
      if(lod<2)for(let k=0;k<3;k++)crown(tip[0]+w*.72*sin(k*2.06+z),tip[1]-.88+rng()*1.37,tip[2]+w*.72*cos(k*2.06+z),w*.699,w*.508,dye,6);
   }
   if(lod<2){
     for(let s of spots){
       if(!s.base)continue;
       let a=s.base,b=[s.x,s.y-s.rad*.98,s.z],c=[.47*a[0]+.53*b[0],.47*a[1]+.53*b[1]+.202,.47*a[2]+.53*b[2]];
       pole(a,c,3.13*s.rad,1.67*s.rad,6,.76);pole(c,b,1.67*s.rad,s.rad,6,.74);pole(b,s.tip,s.rad,s.rad*.136,5,.78);
       if(!lod)spray(...s.tip,.29,6)
     }
     rng=random(seed^347);
     for(let k=0;k<(lod===1?(walk?21:79):309);k++){
        let x=x0+rng()*span,z=z0+rng()*span,b=bank(x,z);
        if(b<.163||x*x+z*z<3.24||!shrubAllowed(x,z))continue;
        let y=ground(x,z)-.061,r=.361+rng()**1.25*1.63;
        if(!lod)spray(x,y,z,r,6);
        else crown(x,y+r*.44,z,r*.946,r*.659,.56,5)
     }
   }
   const verts=new Float32Array(v),indices=v.length/10>65535?new Uint32Array(ix):new Uint16Array(ix);
   return {i,j,lod,verts,indices}
}
