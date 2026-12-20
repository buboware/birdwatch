import * as T from 'three';
import {clamp,U} from './core.js';
// Single low-resolution feed. Displacement is per scanline, never in the camera transform.
const frag=`
varying vec2 st;
uniform sampler2D feed;
uniform vec2 pixel;
uniform float signalLevel,clock,hit;
float noise(vec2 p){
   vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
void main(){
   vec2 q=(st-.5)*2.;
   float radius=dot(q,q),sq=max(abs(q.x),abs(q.y));
   vec2 p=.5+.5*q*(.883+.072*radius);
   float loss=1.-signalLevel;
   float t=floor(clock*59.94);
   float row=floor(p.y/pixel.y);
   float band=fract(p.y-.23*clock+.079*sin(3.912*clock));
   float sync=1.-smoothstep(.001,.019,abs(band-.613));
   float tear=step(.988-.168*loss,noise(vec2(floor(row*.33),t)));
   float dmg=max(hit,loss*loss);
   float jitter=(noise(vec2(row,t))-.5)*(.245+2.19*dmg+sync*dmg*8.);
   p.x+=pixel.x*(jitter+tear*dmg*8.+.38*loss*sin(23.*p.y+clock*19.));
   vec2 d=vec2(pixel.x*(.37+radius*.598+loss+.19*jitter),0.);
   vec3 c=texture2D(feed,p).rgb;
   vec3 next=texture2D(feed,p+d).rgb;
   vec3 prev=texture2D(feed,p-d).rgb;
   c.r=mix(c.r,next.r,.54);c.b=mix(c.b,prev.b,.74);
   vec3 lum=vec3(.299,.587,.114);
   c=mix(vec3(dot(c,lum)),c,1.056-.281*loss);
   float white=noise(floor(gl_FragCoord.xy)+t*17.);
   c+=vec3((white-.5)*(.046+.206*dmg+tear*dmg*.21));
   c+=vec3(.06,.067,.044)*sync*(.053+loss);
   c*=.978+.021*sin(row*3.14159+1.57+.2*sin(clock*36.));
   c+=vec3(.004,.013,.006);
   c=mix(c,vec3(white),min(.87,hit*.67+dmg*tear*.48));
   c*=1.04-.14*radius-.072*radius*radius;
   c*=1.-smoothstep(.953,1.055,sq+.096*max(0.,radius-1.03));
   gl_FragColor=vec4(c,1.);
}`;
const el=k=>document.getElementById(k);
const put=(k,v)=>{let e=el(k);if(e.textContent!==v)e.textContent=v};
export class VideoLink{
 constructor(quad){
    this.quad=quad;
    this.target=new T.WebGLRenderTarget(2,2,{depthBuffer:false});
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
    this.u={feed:U(this.target.texture),pixel:U(new T.Vector2()),signalLevel:U(1),clock:U(0),hit:U(0)};
    let mat=new T.ShaderMaterial({uniforms:this.u,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:frag,depthTest:false,depthWrite:false});
    this.pass=new T.Mesh(new T.PlaneGeometry(2,2),mat);this.pass.frustumCulled=false;
    for(let i=0;i<2;i++){
       let pad=el('stick'+i);
       const update=e=>{
          const b=pad.getBoundingClientRect();
          quad.touch[i]={x:clamp(((e.clientX-b.x)/b.width-.5)*2.38,-1,1),y:clamp(((e.clientY-b.y)/b.height-.5)*2.38,-1,1)}
       };
       pad.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();pad.setPointerCapture(e.pointerId);update(e)};
       pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))update(e)};
       pad.onlostpointercapture=()=>{quad.touch[i]=null}
    }
 }
 size(w,h){
    this.target.setSize(w,h);this.u.pixel.value.set(1/w,1/h)
 }
 draw(r,t){
    let q=this.quad;
    this.u.clock.value=t;this.u.signalLevel.value=q.strength;
    this.u.hit.value=q.crashed?Math.exp(-q.impact*5.):q.bump;
    r.setRenderTarget(null);r.render(this.pass,this.cam);
    for(let i=0;i<2;i++){
       const x=clamp(q.inputs[2*i]+(i?q.mouseRoll:0),-1,1)*40,y=clamp(i===0?1-2*q.throttle:q.inputs[3]+q.mousePitch,-1,1)*40;
       el('dot'+i).style.transform='translate('+x+'%,'+y+'%)'
    }
    if(!this.next||t>this.next||q.crashed!==this.crashed){
       this.next=t+.081;this.crashed=q.crashed;
       const sec=n=>('0'+Math.floor(n)%60).slice(-2);
       put('flightTime',sec(q.time/60)+':'+sec(q.time));
       put('rssi',Math.round(q.strength*100)+'%');
       put('airSpeed',Math.round(q.speed*3.6)+' km/h');
       put('above',q.height.toFixed(1)+' m');
       put('range',Math.round(q.distance)+' m');
       put('gas',Math.round(q.throttle*100)+'%');
       el('linkBars').style.clipPath='inset(0 '+((1-q.strength)*88)+'% 0 0)';
       el('impact').hidden=!q.crashed
    }
 }
}
