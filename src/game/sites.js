import {random,mix} from './core.js';
import {bank,slope} from './habitat.js';
import {treeAllowed} from './meadow.js';
export function patchSeed(x,z,a=81723){
 let m=Math.imul(x+147,12582917)^Math.imul(z-317,4256249)^a;
 m=Math.imul(m^(m>>>16),0x45d9f3b);m=Math.imul(m^(m>>>16),0x45d9f3b);return (m^(m>>>16))>>>0
}
// Both render distances use identical tree positions, independent of the order of loading.
export function forestSites(a,d,seed){
   const rng=random(seed),R=(lo,hi)=>mix(lo,hi,rng());
   const trees=[],count=13+Math.floor(R(0,7));
   for(let k=0;k<count;k++){
      let x=a+R(.52,11.48),z=d+R(.46,11.54),r=R(.148,.66);
      if(!treeAllowed(x,z)||bank(x,z)<r+.849||slope(x,z,.416)>1.26||trees.some(([u,v,w])=>Math.hypot(x-u,z-v)<w*1.23+r+1.2))continue;
      trees.push([x,z,r])
   }
   return trees
}
