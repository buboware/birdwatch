import * as T from 'three';
import {common,mix,smooth} from './core.js';
// A small river fish. The geometry and paint share the same local coordinates,
// so gill plates, eyes, scale rows and the moving tail stay registered.
export function minnow(w){
 const fish=new T.Group();
 const g=new T.SphereGeometry(1,68,42);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const w=mix(1.,.428,smooth(.18,.883,x));
    p.setXYZ(i,x*.048,(y*.0102*w-.00055*x*x),z*.00745*w)
 }
 g.computeVertexNormals();
 const optics={...w.uniforms,orbital:{value:0.}};
 const surface=new T.ShaderMaterial({uniforms:optics,
 vertexShader:`varying vec3 P,N,S;
 void main(){
   N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));S=position*1000.;
   P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
 fragmentShader:common+`
 varying vec3 P,N,S;
 uniform float orbital;
 void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-P);
   float f=sat(dot(n,v)),rim=pow(1.-f,2.);
   if(orbital>.5){
      float r=length(S.xy),phi=atan(S.y,S.x);
      float fibres=.81+.081*sin(29.*phi+r*1.241)+.055*cos(phi*12.73-r*.18);
      vec3 iris=mix(vec3(.71,.591,.25),vec3(.218,.184,.124),smoothstep(-.5,.64,S.y))*fibres;
      vec3 albedo=mix(vec3(.007,.009,.012),iris,smoothstep(.548,.621,r));
      albedo=mix(albedo,vec3(.018,.023,.031),smoothstep(.763,.885,r));
      vec3 R=reflect(-v,n);
      vec3 env=mix(fill,skylight,smoothstep(-.217,.621,R.y));
      float spec=pow(sat(dot(R,normalize(v+vec3(-.429,.49,.13)))),46.);
      vec3 c=albedo*(skylight+sunlight*sunLux*(.187+sat(dot(n,sun))))+env*(.074+.311*rim)+vec3(.962,.995,1.)*spec*.813;
      gl_FragColor=vec4(film(c),1.);
      return;
   }
   float y=S.y/(1.-.51*smoothstep(8.,39.,S.x));
   vec2 st=vec2(.485*S.x,.653*y+.049*S.x);
   float level=1.-smoothstep(.36,1.32,max(fwidth(st.x),fwidth(st.y)));
   st.x+=.5*mod(floor(st.y),2.);
   vec2 cell=fract(st)-.5;
   float scale=1.-smoothstep(.014,.116,abs(.32-cell.x-.7*cell.y*cell.y));
   float foil=hash12(floor(st));
   vec3 c=mix(vec3(.78,.777,.654),vec3(.053,.13,.128),smoothstep(-6.,7.,y));
   c=mix(c,vec3(.041,.077,.062),smoothstep(4.,8.,y));
   c*=1.-.51*exp(-.56*pow(abs(y-.69),2.))*smoothstep(-35.,-24.,S.x);
   c+=vec3(.15,.199,.198)*exp(-.99*(y+1.3)*(y+1.3));
   float silver=level*smoothstep(-29.,-24.,S.x);
   c*=1.+silver*(.189*(foil-.44)-.183*scale);
   vec2 uv=vec2(cell.x+.42*cell.y*cell.y,cell.y);
   float chip=pow(sat(1.-dot(uv,uv)*2.583),2.);
   vec3 glintN=normalize(n+vec3(.091*uv.x,.199*uv.y,.116*(foil-.5))*silver);
   float canopy=smoothstep(-.027,.494,reflect(-v,glintN).y);
   c+=mix(vec3(.128,.182,.193),vec3(.254,.267,.223),foil)*silver*chip*(.089+.739*canopy)*(.244+.756*foil);
   float gill=abs(S.x+29.27+.044*S.y*S.y);
   c*=1.-.68*exp(-2.1*gill*gill);
   c*=1.-.76*(1.-smoothstep(.06,.47,abs(y+.84+.083*(S.x+43.))))*(1.-smoothstep(-42.,-38.,S.x));
   float cheek=length((S.xy-vec2(-36.83,1.79))*vec2(1.034,1.));
   c*=.521+.479*smoothstep(1.84,2.63,cheek);
   c*=1.-.372*exp(-.053*(gill-1.47)*(gill-1.47));
   vec3 H=normalize(v+sun);
   float direct=max(.0,dot(n,sun));
   vec3 lit=skylight*(.47+.31*n.y)+fill*.651+sunlight*sunLux*(.166+.864*direct);
   float gleam=pow(sat(dot(glintN,H)),73.)*(.38+.741*silver*foil);
   gleam+=pow(sat(dot(reflect(-v,glintN),normalize(v+vec3(.223,.604,.04)))),36.)*.083;
   float ao=1.-.48*exp(-.019*S.x*S.x)*smoothstep(2.5,8.4,abs(y));
   vec3 color=c*lit*ao+gleam*sunlight+.179*rim*skylight;
   gl_FragColor=vec4(film(color),1.);
 }`});
 fish.add(new T.Mesh(g,surface));
 // Low convex eyes sit on the tapered gill plates. Normal variation
 // produces separate sky glints as the catch rolls in the bill.
 const lens=new T.ShaderMaterial({uniforms:{...optics,orbital:{value:1.}},
    vertexShader:surface.vertexShader,fragmentShader:surface.fragmentShader});
 for(let side of [-1,1]){
    const eye=new T.Mesh(new T.SphereGeometry(.001,24,17),lens);
    eye.position.set(-.03683,.00179,side*.00444);
    eye.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-.188,.213,side).normalize());
    eye.scale.set(2.28,2.22,1.177);fish.add(eye)
 }
 function fin(top,bottom,origin){
    const verts=[],tri=[],colors=[];
    for(let i=0;i<=18;i++){
       const t=i/18,a=top(t),b=bottom(t),mul=(i%2?.71:1);
       for(let [x,y,z] of [a,b])verts.push(x*.001,y*.001,z*.001);
       colors.push(.48*mul,.395*mul,.273*mul,.292*mul,.247*mul,.139*mul);
       if(i){const j=2*i;tri.push(j-2,j-1,j,j,j-1,j+1)}
    }
    const surface=new T.BufferGeometry();
    surface.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    surface.setAttribute('color',new T.Float32BufferAttribute(colors,3));surface.setIndex(tri);
    const m=new T.Mesh(surface,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
    m.position.set(...origin);fish.add(m);return m
 }
 fish.userData.fin=fin(t=>[9.1+9.1*Math.pow(Math.abs(2*t-1),1.43),21*t-10.3,.9*Math.sin(5*t)],t=>[0,4*t-2,0],[.041,-.00049,0]);
 fin(t=>[14*t,4.8*Math.sin(Math.PI*t)+1.1,0],t=>[-6+16*t,-3*t,0],[.009,.008,0]);
 for(const s of [-1,1])fin(t=>[14*t,-7*t+.91,s*(2.56*t+1.73)],t=>[8.84*t,-6.37*t,s*1.3],[-.025,-.0012,s*.0047]);
 fish.visible=false;return fish
}
