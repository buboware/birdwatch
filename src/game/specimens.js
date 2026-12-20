// Reader for the Blender mesh grids. Each tract has a shared vertex buffer;
// LOD changes select a nested set of whole feathers and rows along each rachis.
import * as T from 'three';
import {stretchGularFeathers} from './goose.js';
import {binary,readBundle,v3} from './core.js';
const {max,min,round,ceil}=Math;
let table;
export function registerSpecimens(bytes){
  const [assets,reader]=readBundle(bytes);
  table=table||{};
  for(const [k,d] of Object.entries(assets)){
    if(d.bones.length>56)throw new Error('Oversized rig: '+k);
    const lib=table[k]?.lib;
    const descriptor={...d,reader};
    if(lib){
       // Keep live actors, per-bird dual quaternions, timing and random streams.
       const old=lib.geometries;
       Object.assign(lib,new Library(descriptor));
       descriptor.lib=lib;
       old.forEach(g=>g.dispose())
    }
    table[k]=descriptor
  }
}
export function loadSpecimens(bytes){
  if(bytes){table={};registerSpecimens(bytes)}
  if(!table&&typeof document!=='undefined'){
    for(let key of ['specimens','passage','canopy','swan'])if(window.fieldAssets?.[key])registerSpecimens(binary(key))
  }
  return !!table
}
export const haveSpecimen=k=>!!table?.[k];
export function specimen(key){
  const d=table[key];
  return d.lib||(d.lib=new Library(d));
}
function gridIndex(runs,lod){
  const chunks=[];
  let count=0,offset=0;
  for(let [r,c,wrap,flip,quality,n] of runs){
    // 0 continuous skin, 1 breast, 2 face, 3 down, 4 primaries, 5 tactile hairs.
    const essential=quality===0||quality===4;
    let rate=essential?[1,.647,.365,.213,.12][lod]:[1,.726,.57,.42,.23][lod];
    const thin=([ [1,1,1,1,1],[1,1,2,5,99999],[1,1,4,99999,99999],[1,3,16,99999,99999],
       [1,1,1,1,1],[1,1,2,4,99999] ][quality])[lod];
    let rows=min(r,max(quality===4?4:essential?4:2,round(r*rate)));
    let cols=min(c,max(wrap?(lod===4?4:6):(essential?3:2),round(c*rate)));
    if(quality===3||quality===5){cols=2;rows=lod===0?r:lod>1?2:min(3,r)}
    if(thin<99999){
      let row=Array.from({length:rows},(_,i)=>round((r-1)*i/(rows-1))*c);
      let col=Array.from({length:cols+wrap},(_,i)=>round((c-1+wrap)*i/(cols-1+wrap))%c);
      chunks.push({row,col,offset,flip,n,step:thin,len:r*c});
      count+=ceil(n/thin)*(rows-1)*(cols-1+wrap)*6
    }
    offset+=n*r*c
  }
  const out=new Uint32Array(count);let k=0;
  for(let {row,col,offset,flip,n,step,len} of chunks)for(let i=0;i<n;i+=step){
     const s=offset+i*len;
     for(let j=0;j<row.length-1;j++){
        const lo=s+row[j+flip],hi=s+row[j+1-flip];
        for(let v=0;v<col.length-1;v++){
           const a=lo+col[v],b=lo+col[v+1],c=hi+col[v+1],d=hi+col[v];
           out[k++]=a;out[k++]=b;out[k++]=c;out[k++]=a;out[k++]=c;out[k++]=d
        }
     }
  }
  return new T.BufferAttribute(out,1)
}
class Library{
 constructor(asset){
   this.d=asset;this.geometries=[];this.runs=[];const read=asset.reader;
   const n=asset.vertices,vertices=new Float32Array(n*3),normal=new Int8Array(n*3);
   const wing=new Int16Array(n*3),up=new Int8Array(n*3),attrib=new Uint8Array(n*8),uv=new Uint8Array(n*2);
   let offset=0;
   for(const block of asset.patches){
      const p=read(block.p,Int16Array),q=block.q?read(block.q,Int16Array):p;
      const v=read(block.v,Uint8Array),norm=read(block.n,Int8Array);
      normal.set(norm,offset*3);up.set(block.m?read(block.m,Int8Array):norm,offset*3);
      wing.set(q,offset*3);attrib.set(v,offset*8);
      for(let i=0,j=offset*3;i<p.length;i++)vertices[j++]=p[i]/2047;
      for(const patch of block.g){
         this.runs.push(patch);
         const [r,c,wrap,flip,quality,num]=patch;
         for(let a=0;a<num;a++)for(let i=0;i<r;i++)for(let j=0;j<c;j++,offset++){
            uv[2*offset]=round(255*j/(c+wrap-1));uv[2*offset+1]=round(i*255/(r-1));
         }
      }
   }
   const sky=asset.sky?read(asset.sky,Uint8Array).slice():new Uint8Array(n).fill(255);
   stretchGularFeathers(asset,wing,up,attrib,sky);
   const props=new T.InterleavedBuffer(attrib,8);
   this.buffers={hemi:new T.BufferAttribute(sky,1),position:new T.BufferAttribute(vertices,3),normal:new T.BufferAttribute(normal,3,true),
      extended:new T.BufferAttribute(wing,3),flightN:new T.BufferAttribute(up,3,true),
      pigment:new T.InterleavedBufferAttribute(props,4,0,false),joint:new T.InterleavedBufferAttribute(props,4,4,false),
      uv:new T.BufferAttribute(uv,2,true)};
   // The render buffers own their data. Drop the uncompressed source
   // once the last species using its reader has been uploaded.
   delete asset.reader;
   this.pivots=asset.bones.map(([name,parent,x,y,z])=>({name,parent,p:v3(x,y,z)}))
 }
 geometry(lod){
    if(this.d.preview)lod=0;
    if(!this.geometries[lod]){
       const g=new T.BufferGeometry();
       for(let k in this.buffers)g.setAttribute(k,this.buffers[k]);
       g.setIndex(gridIndex(this.runs,lod));
       g.boundingSphere=new T.Sphere(v3(0,4,0),16.8);
       this.geometries[lod]=g;
    }
    return this.geometries[lod]
 }
}
