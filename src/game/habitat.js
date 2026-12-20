export * from './terrain.js';
import * as T from 'three';
import {v3,clamp,smooth,mix,rad,binary,U} from './core.js';
export async function materials(){
 const u={};
 let tiles=['bark','normalBark','soil','normalSoil','stones','normalStones','rock','normalRock','fern','fernAlpha','fernNormal','litter','moss','granite','graniteN','cliff','cliffN','cliffARM','talus','talusN','talusARM'];
 for(const name of ['plants','fronds','cushion'])tiles.push(name,name+'N',name+'A');
 let loader=new T.TextureLoader();
 await Promise.all(tiles.map(async id=>{
   const src=URL.createObjectURL(new Blob([binary(id,false)],{type:'image/jpeg'}));
   let map=await loader.loadAsync(src);URL.revokeObjectURL(src);
   map.flipY=!['fern','plants','fronds','cushion','cliff','talus'].some(stem=>id.startsWith(stem));map.wrapS=map.wrapT=T.RepeatWrapping;
   map.anisotropy=id.startsWith('normal')?2:4;u['t'+id]=U(map);
 }));
 let volume=new T.Data3DTexture(binary('volume',false),72,72,72);
 volume.format=T.RedFormat;volume.type=T.UnsignedByteType;volume.magFilter=volume.minFilter=T.LinearFilter;volume.unpackAlignment=1;
 volume.wrapS=volume.wrapT=volume.wrapR=T.RepeatWrapping;volume.needsUpdate=true;u.density3=U(volume);
 const read=(name)=>{
 const meta=window.fieldMaterials[name],bin=binary(name+'File',false);
 const access=i=>{
   let a=meta.accessors[i],v=meta.bufferViews[a.bufferView],n=a.count*({VEC3:3,VEC2:2,SCALAR:1}[a.type]);
   return new (a.componentType===5126?Float32Array:Uint16Array)(bin.buffer,bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),n);
 };
 return meta.meshes.map((m,i)=>{
    let p=m.primitives[0],a=p.attributes;
    return {p:access(a.POSITION),n:access(a.NORMAL),uv:access(a.TEXCOORD_0),idx:access(p.indices),lods:meta.lods?.[i].map(([offset,n])=>new Uint16Array(bin.buffer,bin.byteOffset+meta.detailByte+2*offset,n))};
 });
 };return {u,cliff:read('cliff'),talus:read('talus'),ferns:read('fern'),plants:read('plants'),cushion:read('cushion')};
}
export const GLSL=`
float hermite(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float broad(float z){return hermite(3.8,17.9,z);}
float channel(float z){
 float creek=-2.46-1.79*sin(z*.315)+.34*sin(z*.707)+hermite(-7.,-13.,z)*hermite(-23.,-16.,z)*1.44+hermite(13.,35.,abs(z))*(4.84*sin(z*.074)+1.267*cos(z*.199));
 float river=-1.43-4.77*cos(.071*(z-8.3))+3.64*sin(.108*(z-10.5))+.96*sin(.163*z+4.3)+1.17*sin(.041*z)
   +hermite(24.,55.,z)*(-11.96*cos((z-49.)*.076)-4.91*sin((z-41.)*.042));
 return mix(creek,river,hermite(3.8,16.9,z));
}
float widthAt(float z){
 float r=1.778+.143*sin(z*.639-.9)+.213*cos(z*.39-.4)+.549*hermite(3.06,.31,abs(z+9.54))+.223*sin(z*.182);
 return mix(r+hermite(23.,57.,-z)*(.976+.62*cos(.153*z)),7.41+1.814*sin(z*.085-.36)+.889*cos(z*.159+.61)+.376*sin(.411*z),broad(z));
}
float ledge(float y){float s=y/36.4+.056;return 1.42*(floor(s)+hermite(.844,.888,fract(s)));}
float level(float z){return -.169-.0076*z-.022*sin(z*.21)+.242*hermite(-4.3,-5.71,z)+.633*hermite(-6.96,-7.83,z)
 +2.738*hermite(-11.372,-12.495,z)+.717*hermite(-16.2,-18.13,z)-.374*hermite(4.9,8.46,z)+ledge(-min(z,9.45))+ledge(10.32-min(z,9.45));}
float bank(vec3 p){return abs(p.x-channel(p.z))-widthAt(p.z);}
`;
export function noiseUV(x,z){return Math.sin(x*.87+.73*z)*Math.sin(x*.36-z*.91)}
export const gapLight=`
float canopyLight(vec3 pt){
 vec2 q=pt.xz-pt.y*sun.xz/max(.18,sun.y);
 vec3 st=vec3(q*.126, .562+tTime*.00132);
 float canopyMask=texture(density3,st*.73).x;
 float fret=texture(density3,st*2.44+vec3(.74,tTime*.0018,.3)).r;
 float fine=texture(density3,st*5.6).r;
 float signet=smoothstep(.32,.793,.52*canopyMask+.316*fret+.165*fine);
 vec2 d=q-vec2(-.84,-3.3),v=q-vec2(-1.22,-6.73);
 float pool=exp(-dot(d,d)*.386)+.81*exp(-dot(v,v)*.38);
 vec2 a=q-vec2(-3.65,-.307);
 pool+=.448*exp(-dot(a,a)*.5);
 pool+=smoothstep(9.,22.,length(q))*.89*smoothstep(.35,.78,canopyMask*.59+.41*fret);
 float gap=smoothstep(.44,.713,.55*canopyMask+.27*fret+.18*fine+.227*pool);
 return (.4+.6*signet)*(.158+.785*pool)*(.16+.84*gap);
}
`;
export const surface=`
uniform mat4 worldToSun;
uniform sampler2D shadowForest;
uniform highp sampler3D density3;
uniform float mirrorCut;
${gapLight}
float sunMask(vec3 p, float near){
 vec3 q=(worldToSun*vec4(p,1.)).xyz*.5+.5;
 float b=smoothstep(.413,.50,max(abs(q.x-.5),abs(q.y-.5)));
 float s=0.;
 for(int i=0;i<4;i++){
    vec2 offset=vec2(float(i/2)-.5,float(i%2)-.5);
    s+=smoothstep(-.00021,.00038,texture2D(shadowForest,q.xy+offset*.000577).r-q.z+.00048);
 }
 float dapple=texture(density3,p*.123+vec3(tTime*.002,0.,0.)).x;
 float dap=canopyLight(p);
 float ambience=dap*(.31+.32*smoothstep(.34,.76,dapple));
 return max(ambience,mix(s*.25,.15+.24*dapple,b)*(.66+.34*dapple));
}
`;

// Replace only the image. The existing uniform is shared across chunks,
// instanced props and the photo renderer, including its colour/UV settings.
export async function decodeTile(tex,key,data){
 const url=URL.createObjectURL(new Blob([data],{type:'image/jpeg'}));
 try{
    const next=await new T.ImageLoader().loadAsync(url);
    const map=tex.u['t'+key].value;
    return ()=>{map.image=next;map.needsUpdate=true}
 }finally{URL.revokeObjectURL(url)}
}
