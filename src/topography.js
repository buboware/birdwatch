// This entry point is shared by the 3D scene, the atlas and the map baker.
import {ground,level,slope,bank,bedW,channel,nearestReach,followReach,reaches} from './game/terrain.js';
import {opening} from './game/meadow.js';
export {ground,level,slope,bank,bedW,channel,opening,nearestReach,followReach,reaches};
// Keep old bookmarks working. The live map has no bounding rectangle.
export const places=[
 {id:'falls',name:'双瀑溪谷',x:-.652,z:2.21,yaw:-.074,pitch:-.049,zoom:62,icon:'falls'},
 {id:'river',name:'碧水浅湾',x:4.42,z:14.5,yaw:-2.85,pitch:-.049,zoom:65,icon:'waves'},
 {id:'meadow',name:'林间草甸',x:21,z:30,yaw:-1.31,pitch:-.12,zoom:62,icon:'leaf'},
 {id:'ridge',name:'北岸石脊',x:-25,z:-37,yaw:1.43,pitch:-.12,zoom:67,icon:'mountain'},
 {id:'bend',name:'下游河曲',x:-18,z:47,yaw:2.08,pitch:-.05,zoom:65,icon:'stream'},
 {id:'wood',name:'雾林高地',x:22.25,z:-32.98,yaw:-.52,pitch:-.054,zoom:62,icon:'forest'}
];
const inside=(x,z)=>Number.isFinite(x)&&Number.isFinite(z);
export function walkable(x,z) {
 if(!inside(x,z)||bank(x,z)<.32||ground(x,z)<level(z)+.04||slope(x,z,.36)>.86)return false;
 return slope(x,z,.17)<1.1;
}
export function nearest(x,z,valid=walkable,maxRadius=17){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 if(valid(x,z))return {x,z};
 for(let i=1;i<=Math.round(maxRadius/.25);i++){
    const dist=.25*i,n=6*i;
    for(let j=0;j<n;j++){
       const angle=2*Math.PI*(j/n+.0703*i),xx=x+Math.sin(angle)*dist,zz=z+Math.cos(angle)*dist;
       if(valid(xx,zz))return {x:xx,z:zz};
    }
 }
 return null;
}
export function choose(x,z) {
 const pt=nearest(x,z);
 if(!pt)return null;
 const reach=nearestReach(pt.x,pt.z);
 const yaw=Math.atan2(followReach(reach,pt.z-6).cx-pt.x,6);
 return {...pt,yaw,pitch:-.112,zoom:65,id:'custom'};
}
export function parseSpawn(query){
 const params = new URLSearchParams(query);
 const selected=places.find(p=>p.id===params.get('place'));
 if(selected)return selected;
 if(params.has('x')&&params.has('z')){
    const x=Number(params.get('x')),z=Number(params.get('z'));
    if(inside(x,z))return choose(x,z)||places[0];
 }
 return places[0];
}
