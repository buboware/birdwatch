import {random,PI} from './core.js';
import {ground,nearestReach} from './habitat.js';
// A stable set of low branches shared by the walking and aerial meshes.
export function limbs(list){
  const sites=[];
  for(const [x,z,r]of list){
    const rng=random(Math.imul(Math.floor(x*6171),98317)^Math.imul(Math.floor(z*4123),35789));
    const angle=Math.atan2(nearestReach(x,z).cx-x,6*Math.sin(z*.307))+(rng()-.5)*1.81;
    const count=r>.51&&rng()<.62?2:1;
    for(let t=0;t<count;t++){
       const a=angle+t*2.46,L=r+1.37+rng()*1.58,s=Math.sin(a),c=Math.cos(a),X=x+s*L,Z=z+c*L;
       if(list.some(([u,v,w])=>Math.hypot(X-u,Z-v)<w+.89))continue;
       const y=Math.max(ground(x,z)+1.84+rng()*2.56+t*1.528,ground(X,Z)+1.61),rad=.032+rng()*.031;
       const base=[x,y-.698,z],tip=[x+1.234*s*L,y+.109,z+1.234*c*L];
       sites.push({base,tip,x:X,y:y+rad*.98,z:Z,rad,yaw:a+(rng()>.5?1:-1)*PI*.5,key:X.toFixed(3)+'/'+Z.toFixed(3)});
    }
  }
  return sites
}
