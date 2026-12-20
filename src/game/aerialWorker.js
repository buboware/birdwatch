import {tile} from './airMesh.js';
let base;
self.onmessage=e=>{
    let {init,jobs,walk}=e.data;
    if(init)base=init;
    if(jobs)for(let [i,j,lod] of jobs){
       let result=tile(i,j,lod,base,walk);
       self.postMessage(result,[result.verts.buffer,result.indices.buffer])
    }
}
