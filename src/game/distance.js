import {TileBatch} from './tileBatch.js';
export {forestSites} from './sites.js';
export class DistantForest extends TileBatch{
 constructor(scene,uniforms,base,chunks){
   super(scene,uniforms,base,true);
   this.mesh=this.trees;this.chunks=chunks
 }
 covered(i,j){
   return (i>=-2&&i<2&&j>=-2&&j<2&&Math.abs(this.x)<55&&Math.abs(this.z)<55)||this.chunks.has(i+'/'+j)
 }
 cover(key){let block=this.blocks.get(key);if(block)block.object.visible=false}
 build(i,j){
   if(typeof document==='undefined')return;
   this.start(i*12+6,j*12+6);
   for(let [key,b] of this.blocks){
      let [a,d]=key.split('/').map(Number);
      b.object.visible=!this.covered(a,d)
   }
 }
}
