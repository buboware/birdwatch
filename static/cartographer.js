// Unbounded, deterministic hillshade tiles generated from the same functions as
// the collision mesh. Neighbours share the same halo and contour derivatives.
import {ground,bank,opening,level} from './terrain.js';
const {round,min,max,floor,hypot,abs,sin,cos,sqrt}=Math;
const sat=n=>min(1,max(0,n));
const mix=(a,b,f)=>a+(b-a)*f;
export function tile(i,j,s,n=144) {
 const side=n+6, e=new Float32Array(side*side),m=new Float32Array(side*side);
 const d=new Uint8ClampedArray(n*n*4),edge=side-1;
 for(let v=0,p=0;v<side;v++){
   const z=(j*n+v-2.5)/s;
   for(let u=0;u<side;u++)e[p++]=ground((i*n+u-2.5)/s,z);
 }
 // Separable Gaussian with consistent two pixel halo, including signed tiles.
 for(let a=2;a<e.length-2;a++)m[a]=(e[a-2]+4*e[a-1]+6*e[a]+4*e[a+1]+e[a+2])*.0625;
 for(let a=side*2;a<e.length-2*side;a++)
    e[a]=(m[a-2*side]+4*m[a-side]+6*m[a]+4*m[a+side]+m[a+2*side])*.0625;
 const interval=s>=3?1:s>=1.5?2:5;
 for(let v=0,k=0;v<n;v++){
   const z=(j*n+v+.5)/s,river=level(z);
   for(let u=0;u<n;u++){
     const x=(i*n+u+.5)/s,p=(v+3)*side+u+3,shore=bank(x,z);
     const h=e[p],dx=.5*(e[p+1]-e[p-1]),dz=.5*(e[p+side]-e[p-side]),grade=hypot(dx,dz);
     const light=(.63/s+.56*dx+.49*dz)/sqrt(grade*grade+1/(s*s));
     const noise=sin(x*.37+z*.69)+.55*cos(z*1.2-.43*x);
     const elev=h-river;
     const green=sat((elev+2.5)*.064+.066*noise),summit=sat((elev-12)*.09+.047*noise);
     const field=sat(opening(x,z)*1.11+.035*noise),sand=sat((2-shore)*.54+.06*noise);
     const rgb=(a,b,c,f,r)=>mix(mix(mix(mix(a,b,green),c,summit),f,field),r,sand);
     const random=sin((i*n+u)*78.531+(j*n+v)*19.247)*43758.5453;
     const grain=(random-floor(random)-.5)*6;
     const exposure=max(-46,min(35,(light-.53)*51))+grain;
     const contour=(h,u,w)=>sat(w+.5-abs(h/u-round(h/u))*u/(grade+.00009));
     const ink=max(contour(h,interval,.47)*.38,contour(h,5*interval,.88)*.61)*(1-.43*sat(grade/interval-.43));
     const water=sat(.5-shore*s),line=sat(1.2-abs(shore)*s)*.7;
     const depth=sat(-shore*.24+noise*.061),foam=sat(.63*(shore+.86));
     const r=rgb(194,121,230,231,236),g=rgb(217,162,220,237,225),b=rgb(183,141,185,183,190);
     d[k++]=mix(mix(mix(r+exposure,40,ink),47,line),mix(mix(102,32,depth),205,foam)+grain,water);
     d[k++]=mix(mix(mix(g+exposure*.91,77,ink),107,line),mix(mix(181,126,depth),242,foam)+grain,water);
     d[k++]=mix(mix(mix(b+exposure*.81,56,ink),104,line),mix(mix(186,144,depth),226,foam)+grain,water);
     d[k++]=255
   }
 }
 return d;
}
if(typeof document==='undefined')self.onmessage=e=>{
 const {i,j,s,n,key}=e.data;
 const pixels=tile(i,j,s,n);
 self.postMessage({key,pixels},[pixels.buffer])
};
