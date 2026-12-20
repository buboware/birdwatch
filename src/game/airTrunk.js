import {ground} from './habitat.js';
import {random} from './core.js';
import {patchSeed} from './sites.js';
// Trunk dimensions and lean must match both near-field drawing and propeller contact.
export function airTrunk(x,z,R){
   const rng=random(patchSeed(Math.floor(x*943),Math.floor(z*2341)));
   const y=ground(x,z),h=10.1+rng()*12.8,r=R/1.23,ax=(rng()-.5)*2.38,az=(rng()-.5)*2.38;
   return {x,y,z,r,h,ax,az,rng}
}
