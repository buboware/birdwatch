import {ground} from './habitat.js';
// Match the actual pair of triangles used by the near-field forest renderer.
// A few centimetres of height error can put an entire small mouse underground.
export function litter(x,z,fpv=false){
  // The FPV ring uses 36 cells per 12 m instead of the walking mesh's 96.
  const res=fpv?3:8,step=1/res;
  const i=Math.floor(x*res)*step,j=Math.floor(z*res)*step;
  const u=(x-i)*res,v=(z-j)*res;
  const a=ground(i+step,j),b=ground(i,j+step);
  return u+v<1?ground(i,j)*(1.-u-v)+a*u+b*v:
      ground(i+step,j+step)*(u+v-1)+a*(1.-v)+b*(1.-u)
}
