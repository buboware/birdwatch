import * as T from 'three';
import {U,v3} from './core.js';

// A private depth atlas for the shutter. It is allocated only while
// exposing an image. The bird's own animated vertex shader casts its
// silhouette, including the unfurled wing and all of the fine down.
export function localLight(){
  return {detailDepth:U(null),detailMatrix:U(new T.Matrix4()),detailCell:U(new T.Vector4())}
}
export const localShade=`
uniform sampler2D detailDepth;
uniform mat4 detailMatrix;
uniform vec4 detailCell;
float featherShade(vec3 pos,vec3 normal,vec3 key){
  if(detailCell.z<.001)return 1.;
  vec3 p=(detailMatrix*vec4(pos,1.)).xyz*.5+.5;
  if(any(lessThan(p,vec3(.008)))||any(greaterThan(p,vec3(.992))))return 1.;
  vec2 uv=p.xy*detailCell.z+detailCell.xy;
  float pixel=detailCell.w;
  float r=pixel/detailCell.z;
  float grad=1.-abs(dot(normal,key));
  float bias=r*(.417+.689*grad);
  float sum=0.;
  vec2 d=vec2(.932,.357);
  for(int i=0;i<12;i++){
      float offset=sqrt(float(i)+.25)*.988;
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
      float sampleZ=texture2D(detailDepth,uv+pixel*d*offset).r;
      float dz=sampleZ-p.z+bias;
      sum+=smoothstep(-bias,bias,dz);
  }
  return sum/12.;
}`;
export class FeatherLight{
 constructor(){
    this.receivers=[];this.materials=[]
 }
 expose(r,wild,height,full=true){
    const visible=[];
    for(let b of [...wild.birds,...(wild.wet?.birds||[]),...(wild.mice?.animals||[])]){
       const mesh=b.mesh?.mesh;
       if(!mesh?.visible||!b.mesh.u?.detailDepth||!b.screen||b.pixels<height*.062||b.screen.z<=0||b.screen.z>=1)continue;
       if(Math.abs(b.screen.x)>1+b.pixels/height||Math.abs(b.screen.y)>1+b.pixels/height)continue;
       visible.push(b)
    }
    if(!visible.length)return;
    const n=Math.ceil(Math.sqrt(visible.length));
    const cap=Math.min(r.capabilities.maxTextureSize,full?(n===1?2560:3072):1536);
    const patch=Math.floor(cap/n),side=patch*n;
    const atlas=this.atlas=new T.WebGLRenderTarget(side,side,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,stencilBuffer:false});
    atlas.depthTexture=new T.DepthTexture(side,side,T.UnsignedIntType);
    atlas.depthTexture.minFilter=atlas.depthTexture.magFilter=T.NearestFilter;
    const old=r.getRenderTarget(),auto=r.autoClear;
    try{
       r.autoClear=false;r.setRenderTarget(atlas);r.clear();
       visible.forEach((b,i)=>{
          const u=b.mesh.u,live=b.mesh.mesh;
          const diameter=b.size*(1.84+1.85*(b.open||0));
          const a=diameter*.5;
          const eye=new T.OrthographicCamera(-a,a,a,-a,.01*diameter,diameter*3.01);
          const key=v3().copy(u.sun.value).lerp(v3(-.63,.616,.412),.27).normalize();
          const base=b.target.clone();
          eye.position.copy(base).addScaledVector(key,diameter*1.51);
          eye.lookAt(base);eye.updateMatrixWorld();
          const depth=new T.ShaderMaterial({
             uniforms:live.material.uniforms,vertexShader:live.material.vertexShader,
             fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:T.DoubleSide,colorWrite:false
          });
          this.materials.push(depth);
          const shadow=new T.Mesh(live.geometry,depth);
          live.updateWorldMatrix(true,false);
          shadow.matrix.copy(live.matrixWorld);shadow.matrixWorld.copy(live.matrixWorld);
          shadow.matrixAutoUpdate=false;shadow.matrixWorldAutoUpdate=false;shadow.frustumCulled=false;
          const x=(i%n)*patch,y=Math.floor(i/n)*patch;
          atlas.viewport.set(x,y,patch,patch);r.setRenderTarget(atlas);r.render(shadow,eye);
          u.detailMatrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
          u.detailDepth.value=atlas.depthTexture;u.detailCell.value.set(x/side,y/side,1/n,1/side);
          this.receivers.push(u)
       });
    }finally{r.setRenderTarget(old);r.autoClear=auto}
 }
 dispose(){
   for(let u of this.receivers){u.detailCell.value.set(0,0,0,0);u.detailDepth.value=null}
   for(let material of this.materials)material.dispose();
   this.atlas?.dispose()
 }
}
