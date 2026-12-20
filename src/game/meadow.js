import {smooth} from './math.js';
const {min,max,cos,sin,abs}=Math;
// A warped ecotone. Every pass samples the same field in world coordinates,
// from the river terrace and canopy gaps down to the last tussock.
export function opening(x,z){
  if(x*x+z*z<92)return 0;
  const u=x+1.72*sin(.236*z+.078*x)+.73*sin(.566*z-.361*x)+.22*cos(.889*x+z);
  const v=z+1.24*cos(.277*x-.181*z)+.72*cos(.594*x+.327*z)+.32*sin(.94*z+.27*x);
  const a=(u-18.6+.18*(v-28))*.0554,b=(v-28.)*.0499;
  const c=(u+20.9+.21*(v+38.3))*.061,d=(v+38.3)*.058;
  const f=min(a*a+b*b,c*c+d*d);
  const clearing=1.-smooth(.19,1.27,f);
  let out=clearing*smooth(9.,16.,Math.hypot(x,z));
  const reach=max(abs(x),abs(z));
  if(reach>32){
     const pattern=.44*sin(.079*u+.067*v+1.85)+.39*cos(.105*v-.059*u)+.17*cos(.163*u+.091*v);
     out=max(out,smooth(.368,.837,pattern)*smooth(32,61,reach))
  }
  return out
}
export function treeAllowed(x,z){
   const f=opening(x,z);
   const rank=sin(x*257.441+z*993.78)*35311.357;
   return f<.081||rank-Math.floor(rank)>=smooth(.08,.768,f)
}
export function shrubAllowed(x,z){
   const f=opening(x,z);
   return f<.32||(.53*sin(18.87*x+4.111*z)+.47*cos(13.16*z-2.33*x))*.5+.5>smooth(.328,.976,f)
}
