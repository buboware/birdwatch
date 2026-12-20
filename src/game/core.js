import {tr} from '../../static/strings.js';
import * as T from 'three';
import { unzlibSync } from 'fflate';
export * from './math.js';
import {mix} from './math.js';
export function binary(id,compressed=true){
    const b=window.fieldAssets[id];
    if(!b)throw Error(`${tr('缺少资源')} `+id);
    delete window.fieldAssets[id];
    return compressed?unzlibSync(b):b;
}
export function readBundle(bytes){
   const d=new DataView(bytes.buffer,bytes.byteOffset),n=d.getUint32(0,true);
   let head=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+n)));
   return [head,([offset,count],Type=Float32Array)=>new Type(bytes.buffer,bytes.byteOffset+4+n+offset,count)];
}
export const v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), U=value=>({value}),rgb=(c)=>new T.Color(c);
export const VUP=v3(0,1,0),VRIGHT=v3(1,0,0),VFWD=v3(0,0,1);
export const move=(dest,p,rate,dt)=>dest.lerp(p,1-Math.exp(-rate*dt));
export const niceTime=s=>Math.floor(s/60).toString().padStart(2,'0')+':'+Math.floor(s%60).toString().padStart(2,'0')+'.'+Math.floor(s*10%10);
export function saveBlob(blob,name){
    if(!blob)return false;
    let url=URL.createObjectURL(blob),a=document.createElement('a');
    a.download=name;a.href=url;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);return true;
}
export const common=/* glsl */ `
uniform float tTime;
uniform vec3 sun, sunlight, skylight, horizon, zenith, haze, fill;
uniform float night, amber, sunLux, exposure;
float sat(float a){return clamp(a,0.,1.);}
float cube(float x){return x*x*x;}
float p5(float a){return (a*a)*(a*a)*a;}
float hash12(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float hash13(vec3 p3){p3=fract(p3*.1031);p3+=dot(p3,p3.zyx+31.32);return fract((p3.x+p3.y)*p3.z);}
float valueN(vec2 x){
    vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+1.),f.x),f.y);
}
// The source is a scan of moss on planks. Sample only the growth
// between the plank joints, alternating orientation to obscure repeats.
vec3 mossPatch(sampler2D source,vec2 st){
    vec2 a=mat2(.83,.556,-.556,.83)*st;
    vec2 b=mat2(-.354,.935,-.935,-.354)*st;
    a.x+=.057*sin(a.y*8.41+a.x*3.64);
    b.x+=.039*cos(b.y*9.31+b.x*4.13);
    a.x=.352+.235*abs(fract(2.16*a.x+.242)*2.-1.);
    b.x=.151+.151*abs(fract(3.34*b.x)*2.-1.);
    vec3 m=texture2D(source,a).rgb,g=texture2D(source,b).rgb;
    return mix(m,g,.426+.215*sin(st.x*7.15+st.y*4.9));
}
vec3 film(vec3 x){
    x=max(vec3(0.),x*exposure);
    vec3 lo=x*(1.66*x+.12)/(x*(1.48*x+.46)+.172);
    float l=dot(lo,vec3(.215,.714,.071));
    lo=mix(vec3(l),lo,1.032);
    return max(vec3(0.),1.055*pow(max(vec3(.0001),lo),vec3(.454545))-.055);
}
float grain(){return (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.006;}
vec3 air(float h, float d,vec3 v) {
    float low=exp(-max(0.,h)*.00232);
    float tau=d*(.00031+low*.000276);
    float forward=pow(sat(dot(v,sun)),6.);
    return mix(haze,horizon,sat(.47*low+.39*forward))*(1.+forward*(.32+1.62*amber)*sunLux);
}
`;
export function lighting(){
 let u={tTime:U(0),sun:U(v3()),sunlight:U(v3()),skylight:U(v3()),horizon:U(v3()),zenith:U(v3()),haze:U(v3()),fill:U(v3()),amber:U(1),night:U(0),sunLux:U(1),exposure:U(1)};
 let presets=[
   [[-.095,.104,-1],[1.,.708,.421],[.297,.439,.605],[1.257,.892,.584],[.057,.235,.391],[.273,.437,.493],[.217,.185,.133],.96,0,1.117,1.029],
   [[-.372,.56,-1],[1.,.902,.745],[.424,.592,.799],[.922,1.24,1.38],[.025,.184,.526],[.364,.634,.865],[.223,.202,.171],.04,0,1.21,.984],
   [[-.065,.055,-1],[1.,.548,.223],[.226,.314,.447],[1.41,.673,.317],[.081,.146,.298],[.294,.271,.259],[.221,.149,.096],1.12,0,1.347,1.02],
   [[-.174,.217,-1],[.535,.775,1.],[.115,.19,.362],[.217,.307,.55],[.008,.023,.084],[.11,.203,.35],[.06,.073,.131],.01,1,.52,.88]
 ];
 let state=presets[0].flat(),keys=['sun','sunlight','skylight','horizon','zenith','haze','fill'], prev=-1,step=0,goal=state;
 return {u,set(n,dt=1,snap=false){
    if(n!==prev){prev=n;goal=presets[n].flat();step=0;}
    if(step>3.3&&!snap)return;
    let x=snap?1:1-Math.exp(-dt*4.9);step+=dt;
    for(let i=0;i<state.length;i++)state[i]=mix(state[i],goal[i],x);
    for(let i=0;i<keys.length;i++)u[keys[i]].value.fromArray(state,i*3);
    u.sun.value.normalize();u.amber.value=state[21];u.night.value=state[22];u.sunLux.value=state[23];u.exposure.value=state[24];
 }};
}
