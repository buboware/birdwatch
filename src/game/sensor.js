import * as T from 'three';

// Retain a subpixel sample grid through the lens and atmosphere passes.
// Resolve the 2 x 2 sensor area in linear light, excluding tile guard bands.
export class Sensor{
 constructor(width,height,guard){
   const options={depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false};
   this.sensor=new T.WebGLRenderTarget(2*width+guard*2,2*height+guard*2,options);
   this.out=new T.WebGLRenderTarget(width,height,options);
   this.eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
   this.quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
     depthTest:false,depthWrite:false,uniforms:{inputSensor:{value:this.sensor.texture},guard:{value:guard}},
     vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
     fragmentShader:`
       uniform sampler2D inputSensor;
       uniform int guard;
       vec3 linearSample(ivec2 p){
         vec3 a=texelFetch(inputSensor,p,0).rgb;
         return mix(a/12.92,pow((a+.055)/1.055,vec3(2.4)),step(vec3(.04045),a));
       }
       void main(){
         ivec2 p=ivec2(gl_FragCoord.xy)*2+ivec2(guard);
         vec3 c=.25*(linearSample(p)+linearSample(p+ivec2(1,0))
                    +linearSample(p+ivec2(0,1))+linearSample(p+ivec2(1,1)));
         vec3 rgb=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));
         gl_FragColor=vec4(rgb,1.);
       }`
   }));
   this.quad.frustumCulled=false
 }
 read(r,tile){
   r.setRenderTarget(this.out);r.render(this.quad,this.eye);
   r.readRenderTargetPixels(this.out,0,0,this.out.width,this.out.height,tile)
 }
 dispose(){
   this.quad.geometry.dispose();this.quad.material.dispose();
   this.sensor.dispose();this.out.dispose()
 }
}
