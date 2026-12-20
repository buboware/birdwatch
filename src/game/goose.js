// Flight shape for the Anser mantle. The original rest patch bends round
// the keel. When the neck straightens, those grid rows must follow a
// continuous taper from cervical 03 back under the shoulder coverts.
const {cos,sin,atan2,PI,floor,hypot,round,min,max}=Math;
const tau=2*PI;
function profile(a,t){
 const q=min(9.99999,max(0,t*10)),i=floor(q),f=q-i;
 const b=a[i],c=a[i+1],d=a[min(i+2,10)],p=a[max(0,i-1)];
 return b+.5*f*(c-p+f*(2*p-5*b+4*c-d+f*(3*(b-c)+d-p)))
}
// Posed axial sections in the girdle frame. Both ends sit inside the
// adjacent plumage, with no exposed ring or flat cap at any detail tier.
const breadth=[.434,.568,.685,.778,.928,1.114,1.306,1.46,1.538,1.526,1.458];
const centre=[4.37,4.338,4.302,4.251,4.196,4.127,4.065,4.012,3.94,3.887,3.825];
const joints=[0,73,78,83].map(a=>a*PI/180);
const hinge=[[3.745,1.804]];
for(let i=1;i<4;i++)hinge.push([hinge[i-1][0]+.9*cos(joints[i]),hinge[i-1][1]+.9*sin(joints[i])]);
export function stretchGularFeathers(data,wing,up,attributes,sky){
 if(data.name!=='Anser cygnoides')return;
 const patches=data.patches,bridge=patches[6];
 if(bridge?.g[1]?.[5]!==420)return;
 const begin=j=>patches.slice(0,j).reduce((a,b)=>a+b.p[1]/3,0);
 const grid=begin(6),feathers=grid+26*57;
 const hairs=begin(2)+6*(911*15+616*3);
 function vertex(index,t,az,rise,slope,tilt){
   const x=sin(az),y=-cos(az),width=profile(breadth,t);
   const px=x*(width+rise),py=profile(centre,t)+y*(width*.988+rise),pz=4.84-3.65*t;
   const dr=(profile(breadth,t+.005)-profile(breadth,t-.005))/.0365;
   const dy=(profile(centre,t+.005)-profile(centre,t-.005))/.0365;
   const nx=x-y*tilt,ny=y+x*tilt,nz=dr+dy*y+slope;
   // The dual-quaternion blend of adjacent cylindrical hinges is itself
   // a rotation about their common pivot. Invert it to author the flight
   // target in bind space, keeping breathing and neck motion on the rig.
   const j=attributes[index*8+5]-12;
   if(j<0||j>2)return;
   const f=attributes[index*8+6]/255;
   const lo=joints[j]*.5,hi=joints[j+1]*.5;
   const angle=2*atan2((1-f)*sin(lo)+f*sin(hi),(1-f)*cos(lo)+f*cos(hi));
   const c=cos(angle),s=sin(angle),a=py-hinge[j][0],b=pz-hinge[j][1];
   const q=3*index;
   wing[q]=round(px*2047);
   wing[q+1]=round((3.745+.9*j+c*a+s*b)*2047);
   wing[q+2]=round((1.804+c*b-s*a)*2047);
   const scale=127/hypot(nx,ny,nz);
   up[q]=round(nx*scale);up[q+1]=round((c*ny+s*nz)*scale);up[q+2]=round((c*nz-s*ny)*scale);
   // Match ventral hackles to the pale breast. Preserve the dark stripe
   // along the nape and the separate, fine pigmentation of each vane.
   const fade=max(0,min(1,(t-.17)*2.21)),vent=max(0,min(1,.9-1.52*y));
   const strength=fade*fade*(3-2*fade)*vent;
   const variation=.959+.093*attributes[index*8+7]/255;
   for(let i=0;i<3;i++){
      const n=index*8+i;
      const back=[190,163,135][i]+max(0,-y)*[25,28,26][i];
      const throat=[219,195,165][i]+max(0,-y)*10;
      const match=variation*(throat+(back-throat)*max(0,min(1,5*(t-.692))));
      attributes[n]=round(attributes[n]+(match-attributes[n])*strength*.94)
   }
   const old=sky[index]>>4;
   const exposed=max(0,1-Math.abs(t-.49)*1.66);
   sky[index]=(sky[index]&15)|(round(old*(1-exposed*.89)+exposed*(12.2+1.05*y))<<4)
 }
 for(let r=0;r<26;r++)for(let c=0;c<57;c++)vertex(grid+r*57+c,r/25,tau*c/57,-.083,0,0);
 for(let k=0;k<420;k++){
    const tract=floor(k/42),base=feathers+48*k;
    const phase=attributes[base*8+7]/255*tau;
    const root=.038+.077*tract+.022*sin(phase);
    const start=tau*(k%42+.433*tract+.134*cos(phase))/42;
    const len=.246+.054*sin(phase*1.6)+.027*cos(start*2),skew=.075*sin(phase+.98)+.081*sin(start);
    const w=.205+.022*cos(phase*.93);
    for(let i=0;i<8;i++){
       const v=i/7,t=root+len*v,radius=profile(breadth,t);
       const width=w*Math.pow(sin(PI*(.115+.88*v)),.49);
       for(let j=0;j<6;j++){
          const u=(j-2.5)/2.5;
          const a=start+v*skew+u*width/radius;
          const crown=-.049+.133*v+.081*sin(PI*v)-.042*u*u+.026*v*cos(phase);
          vertex(base+i*6+j,t,a,crown,.028+.142*cos(PI*v),.192*u)
       }
    }
    if(!data.preview)for(let l=0;l<5;l++){
       const side=.56*sin(phase+2.4*l),delta=.017*sin(1.71*l+phase);
       for(let i=0;i<3;i++)for(let j=0;j<2;j++){
          const v=.558+i*(.252+delta),t=root+v*len;
          const a=start+v*skew+(w*side*(1-.4*v)+.0055*(j-.5))/profile(breadth,t);
          vertex(hairs+k*30+l*6+i*2+j,t,a,.073+.014*sin(PI*i*.5)+delta,0,.052*side)
       }
    }
 }
}
