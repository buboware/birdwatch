import * as T from 'three';
import {PI,TAU,clamp,v3,random,U,mix,smooth} from './core.js';
import {bank,ground,channel,level,bedW,slope,nearestReach} from './habitat.js';
import {Granite} from './granite.js';
import {groundFS} from './stoneLight.js';
import {limbs} from './limbs.js';
import {opening,treeAllowed,shrubAllowed} from './meadow.js';
import {forestSites} from './sites.js';
import {canopy} from './canopy.js';
import {vs,fs,depthFS} from './forestLight.js';
const {abs,cos,sin,hypot,max,min}=Math;
export function jungle(scene,renderer,u,maps){
 const buds=[],hangers=[],boughs=new WeakMap();let outside=false,flora=0;
 const seed=172463;
 let rng=random(seed),R=(a,b)=>mix(a,b,rng()),scale=(a,k)=>a.map(x=>x*k);
 let p=[],c=[],b=[],n=[],indices=[],trunks=[],rocks=[],blockers=[];
 const uniforms={...u,...maps.u,rasterHeight:U(820),
    infrared:U(0),waders:U([new T.Vector4(),new T.Vector4()]),
    draft:U(new T.Vector4()),trails:U(Array.from({length:12},()=>new T.Vector4())),trailCount:U(0),
    occupants:U(Array.from({length:16},()=>new T.Vector4(0,0,0,0))),leafWet:U(1),mirrorCut:U(0),worldToSun:U(new T.Matrix4()),shadowForest:U(null)};
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms,vertexShader:vs,fragmentShader:fs});
 const geology=new Granite(scene,maps,uniforms);
 const earth=new T.ShaderMaterial({side:T.DoubleSide,uniforms,vertexShader:vs,fragmentShader:groundFS});
 let meshes=[];
 function flush(loaded=false,terrain=false){
    if(!p.length)return;
    let g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('bio',new T.Float32BufferAttribute(b,4));g.setAttribute('base',new T.Float32BufferAttribute(c,3));
    g.setIndex(indices);
    if(loaded)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));else g.computeVertexNormals();
    g.computeBoundingSphere();let m=new T.Mesh(g,terrain?earth:mat);m.layers.enable(3);m.name='Selva '+meshes.length;scene.add(m);meshes.push(m);p=[];c=[];b=[];indices=[];n=[];
 }
 function vertex(pt,x,y,k,s,rgb){p.push(pt.x,pt.y,pt.z);b.push(x,y,k,s);c.push(...rgb)}
 function quad(a,b,c,d){indices.push(a,b,d,b,c,d)}
 function tube(points,rv,color,seg=8,type=2){
   let seed=rng()*26,L=0;
   let dir0=v3(1,0,0);
   for(let j=0;j<points.length;j++){
      let a=points[j];if(j)L+=a.distanceTo(points[j-1]);
      let dir=points[min(j+1,points.length-1)].clone().sub(points[max(0,j-1)]).normalize();
      if(!j)dir0=abs(dir.x)<.9?v3(.97,.13,.03):v3(.03,.98,.01);
      let Z=dir.clone().cross(dir0).normalize(),X=Z.clone().cross(dir);dir0=X;
      for(let i=0;i<=seg;i++){
        let an=TAU*i/seg,r=rv[j]*(1+.093*sin(an*4+seed)+.12*cos(7*an+seed+j*.129)+.058*sin(an*15+j*.31));
        let id=p.length/3;
        vertex(a.clone().addScaledVector(X,cos(an)*r).addScaledVector(Z,sin(an)*r),i/seg*max(1,Math.round(rv[0]*4.6))+seed,L*.732+seed,type,seed,color);
        if(j&&i)quad(id-seg-2,id-seg-1,id,id-1);
      }
   }
 }
 function leaf(a,ang,len,width,tilt,bend,color,detail=6,k=1){
   let x=sin(ang),z=cos(ang),seed=rng()*333,sw=R(-.33,.33),i=p.length/3,fold=R(.16,.36),cw=R(-.26,.26);
   const dry=k===3;
   let riseX=0,riseZ=0;
   if(dry){
      // Lay the petiole on the local tangent and leave only the curling
      // margins proud of the ground. No extra random draws in this pass.
      detail=9;width=min(width,len*(.257+.062*sin(seed*.315)));
      const y=ground(a.x,a.z);
      riseX=(ground(a.x+.063,a.z)-y)/.063;riseZ=(ground(a.x,a.z+.063)-y)/.063;
      a.y=y+.0027;
   }
   for(let j=0;j<=detail;j++){
      let t=j/detail,wide=width*(.003+Math.pow(Math.max(sin(t*PI),0),.74)*(1.+.22*sin(t*3.11+seed))),f=len*t*(.8+.2*cos(tilt)),y=len*t*(tilt-bend*t);
      for(let l=-1;l<=1;l++){
         let side=wide*l,dr=side+cw*t*t*len;
         let pt=v3(a.x+x*f-z*dr,a.y+y+side*(sw+sin(t*7+seed)*.14)-abs(side)*fold,a.z+z*f+x*dr);
         if(dry){
            const skew=side*(.137*sin(t*11+seed)+sw*.333);
            const curl=abs(side)*(.026+.135*cos(9*t+seed*.578));
            pt.y=a.y+riseX*(pt.x-a.x)+riseZ*(pt.z-a.z)+y*.418+curl+skew+len*.012*sin(t*12.7+seed*.323);
         }
         vertex(pt,l,t,k,seed,color);if(j&&l>-1)quad(i-4,i-3,i,i-1);i++;
      }
   }
 }
 const fernQueue=[];
 function fern(x,y,z,size){if(!shrubAllowed(x,z))return;fernQueue.push([x,y,z,size,rng()])}
 function fernLayer(){
   for(let [x,y,z,size,id]of fernQueue){
      let f=maps.ferns[Math.floor(rng()*4)],j0=p.length/3,pan=rng()*TAU,l=R(.6,1.08),cs=cos(pan),sn=sin(pan),color=scale([.78,1.05,.56],l);
      for(let i=0;i<f.p.length;i+=3){
         p.push(x+(cs*f.p[i]+sn*f.p[i+2])*size,y+f.p[i+1]*size,z+(-sn*f.p[i]+cs*f.p[i+2])*size);
         n.push(cs*f.n[i]+sn*f.n[i+2],f.n[i+1],-sn*f.n[i]+cs*f.n[i+2]);
         b.push(f.uv[i*2/3],f.uv[i*2/3+1],5,clamp(f.p[i+1]*3.9+.22));
         c.push(...color)
      }
      for(let h of f.idx)indices.push(j0+h);
      if(p.length>238000)flush(true);
   }flush(true);
 }
 function bush(x,y,z,size,detail=6,count=10){
   if(y<ground(x,z)+1.9&&size>.3&&!shrubAllowed(x,z))return;
   if(!outside&&size>1.22&&y>ground(x,z)+1.05){
      buds.push([x,y,z,size]);
      for(let i=0;i<4+count*9;i++)rng();
      return
   }
   let pt=v3(x,y,z),cc=[R(.039,.082),R(.109,.224),R(.013,.07)],a=rng()*TAU;
   for(let l=0;l<count;l++){
       let len=size*R(.65,1.2);
       leaf(pt,a+l*2.4,len,len*R(.078,.197),.16+l/count*1.07+R(-.04,.29),R(.28,.77),scale(cc,R(.69,1.33)),detail);
   }
 }
 function palm(x,y,z,len){
   if(!shrubAllowed(x,z))return;
   let a=R(0,6.28);
   for(let j=0;j<7;j++){
     let angle=a+j*2.41,s=sin(angle),c=cos(angle),h=R(.53,1.42),L=len*R(.52,1.13),col=[R(.043,.099),R(.129,.251),R(.014,.044)];
     const point=t=>v3(x+L*t*s,y+L*t*(h-.69*t),z+L*t*c);
     tube([0,.23,.47,.72,1].map(point),[.007,.006,.005,.003,.0005].map(v=>v*len),[.8,1.14,.48],4);
     for(let i=0;i<15;i++){
        let t=.125+i*.055,H=(.22+.22*sin(PI*t))*L*(1.-.66*t);
        for(let side of [-1,1]){
          let dir=angle+side*(1.25-.69*t+R(-.1,.1));
          leaf(point(t),dir,H,H*.12,h*.44-t*.37+R(-.09,.11),.51,scale(col,R(.67,1.31)),5);
        }
     }
   }
 }
 function vine(x,y,z,length){
    if(z< -1.96&&z> -10.6&&x<.2&&x> -4.22){length=min(length,max(.389,y-4.11));}
    let pts=[],r=[],phase=R(0,6),radius=R(.011,.026);
    for(let i=0;i<=13;i++){
      let t=i/13,P=v3(x+.113*sin(phase+t*4.),y-t*length,z+.16*sin(t*6.4+phase));
      if(!i)hangers.push(P);pts.push(P);r.push(radius*(1.-t*.58));
      if(i%2&&rng()<.85)leaf(P,phase+i*2.4,R(.086,.17),R(.035,.078),-.38,.65,[.046,.16,.046]);
    }
    tube(pts,r,[.49,.69,.32],5);
 }
 function tree(x,z,r,special=false){
    let y=ground(x,z),near=outside?special:hypot(x,z)<11.6,h=R(11,23),a=rng()*6,w=R(.5,2.71),N=near?24:10;
    let path=t=>v3(x+w*t*cos(a)+sin(t*4.52+a)*t*.57,t*h+y-.116,z+w*t*sin(a)+sin(t*7.35+a)*t*.31);
    let pts=[],rr=[];
    for(let j=0;j<=N;j++){let t=(j/N)**1.56;pts.push(path(t));rr.push(r*(1.-.64*t+.72*Math.exp(-t*16.)))}
    let bark=scale([.81,1.02,.82],R(.7,1.13));tube(pts,rr,bark,near?24:11);
    if(outside||slope(x,z)>.26){
      // Close the downhill edge of the root flare on steep hillsides.
      let p0=path(0),p1=p0.clone();p1.y-=r*2.42+.436;
      tube([p1,p0],[r*1.12,r*1.55],bark,near?16:10)
    }
    let trunk=[x,z,r*1.23];
    trunks.push(trunk);
    boughs.set(trunk,Y=>path(clamp((Y-y+.116)/h)));
    for(let j=0;j<(near?5:3);j++){
      let yaw=a+j*1.61,l=R(1.64,4.26),f=R(.36,.69),P=path(f),dx=sin(yaw)*l,dz=cos(yaw)*l;
      tube([P,P.clone().add(v3(dx*.36,.87,dz*.36)),P.clone().add(v3(dx,1.64,dz))],[r*.43,r*.24,r*.064],bark,8);
      let bx=P.x+dx*.51,bz=P.z+dz*.51;
      if(near&&j<2&&bank(bx,bz)>.48)vine(bx,P.y+1,bz,(P.y-y)*R(.47,1.));
      bush(P.x+dx,P.y+1.67,P.z+dz,R(1.91,4.91),4,7);
    }
    if(!near)return;
    for(let j=0;j<6;j++){
      let b=j*1.064+a,root=(t,h)=>{let X=x+sin(b)*t*r,Y=z+cos(b)*t*r;return v3(X,ground(X,Y)+h,Y)};
      tube([root(.24,r*3.52),root(1,r*1.86),root(1.5,r*.73),root(2.25,.13),root(3.18,-.134)],[.48*r,.52*r,.391*r,.29*r,.16*r],bark,10);
    }
    if(near&&r>.29)for(let j=0;j<7;j++){
       let t=rng()*.38+.067,b=R(0,TAU),P=path(t),X=P.x+sin(b)*r*.91,Z=P.z+cos(b)*r*.91;
       if(special&&P.y<2.2)continue;
       if(j%4===1)fern(X,P.y,Z,R(.36,.67));else bush(X,P.y,Z,R(.162,.44),4,8);
       if(j%3===1&&P.y>3.2)vine(X,P.y,Z,R(.7,1.49));
    }
 }
 const ico=[0,2,4].map(k=>{
   const p=new T.IcosahedronGeometry(1,k).attributes.position.array;
   let dict=new Map(),arr=[],tri=[];
   for(let i=0;i<p.length;i+=3){
      const tag=[p[i],p[i+1],p[i+2]].map(s=>Math.round(s*1e5)).join('/');
      if(!dict.has(tag)){dict.set(tag,arr.length/3);arr.push(p[i],p[i+1],p[i+2])}
      tri.push(dict.get(tag));
   }
   return {arr,tri};
 });
 function stone(x,z,r,h,baseY,bankrock=false){
   if(!bankrock&&r>.29&&opening(x,z)>.487)return;
   if(Math.abs(x+2.12)<.46&&z>.35&&z<1.91&&r>.16)return;
   if(bank(x,z)<.74&&(Math.abs(z+11.94)<.864||Math.abs(z+7.38)<.413||level(z-.3)-level(z+.3)>.522))return;
   const mesh=ico[r>.39?2:r>.13?1:0],arr=mesh.arr,seed=R(.1,32.),yaw=R(-3,3),ry=R(.68,1.29),c0=cos(yaw),s0=sin(yaw);
   let i0=p.length/3,clr=scale([.67,.73,.74],R(.61,1.17));
   if(Math.abs(x+.21)<r*1.25+.53&&Math.abs(z)<r+.508)baseY=min(baseY,.071-h*1.11);
   let high=baseY-h;
   for(let i=0;i<arr.length;i+=3){
      let a=arr[i],b=arr[i+1],d=arr[i+2],f=1.+.111*sin(a*3.71+b*4.31+seed)*cos(d*4.38-seed)+.046*sin(a*13.-d*5.);
      let u=a*r*f,w=d*r*ry*f,alt=baseY+(Math.sign(b)*Math.pow(abs(b),.76)*f+.119*a-.071*d)*h;
      high=max(high,alt);
      vertex(v3(x+c0*u-s0*w,alt,z+s0*u+c0*w),a,b*.42+.51,4,seed,clr);
   }
   for(let i of mesh.tri)indices.push(i0+i);
   if(r>.071||bankrock)rocks.push({x,z,r:r*max(1,ry),h,high,y:baseY});
 }
 function ginger(x,z,sz){
   if(!shrubAllowed(x,z))return;
   let y=ground(x,z),top=sz*R(.8,1.03);
   bush(x,y,z,sz*.81,7,9);
   tube([v3(x,y,z),v3(x+.064,y+top,z)],[.007,.005],[.84,1.11,.24],5);
   for(let i=0;i<10;i++){
      let t=i/10,ang=.58+i*3.29;
      leaf(v3(x+.061,y+top+sz*t*.21,z),ang,sz*(.103-.068*t),sz*.034,.56+t,.13,[.79,.038+t*.133,.009],6,6)
   }
 }
 const N=385,coord=i=>i*.125-24;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    let x=coord(j),z=coord(i),q=p.length/3;
    vertex(v3(x,ground(x,z),z),bank(x,z),z,0,opening(x,z),[1,1,1]);
    if(i&&j)quad(q-N-1,q-N,q,q-1)
 }flush(false,true);
 for(let [x,z,r]of [[1.16,-.043,.387],[-5.1,-2.44,.716],[-.92,3.24,.22],[3.34,-3.71,.547],[-7.94,-7.65,.463],[1.836,-8.621,.428],[-6.95,1.99,.456],[2.6,5.33,.448],[-7.52,6.68,.476]])tree(x,z,r,true);
 for(let j=0;j<235;j++){
    let x=R(-26,26),z=R(-27,23),r=R(.099,.638);
    if(hypot(x,z)<4.7||!treeAllowed(x,z)||bank(x,z)<1.24+r||slope(x,z,.46)>1.324||trunks.some(([a,b,w])=>hypot(x-a,z-b)<w+r+.37))continue;
    tree(x,z,r);if(p.length>220000)flush();
 }
 flush();
 const forkStart=meshes.length;
 // Continuous trunk and fork underneath the original cedar piece.
 tube([v3(.368,1.429,.098),v3(.56,1.466,.161),v3(.65,1.473,.194),v3(.845,1.47,.146),v3(1.13,1.365,.0)],[.031,.052,.063,.109,.198],[.66,.59,.43],22,2.451);
 tube([v3(-.509,1.365,-.145),v3(-.614,1.348,-.185),v3(-.79,1.302,-.226),v3(-1.0,1.304,-.243),v3(-1.26,1.35,-.34)],[.032,.046,.039,.022,.001],[.61,.48,.29],14,2.451);
 tube([v3(-.82,1.31,-.238),v3(-.91,1.38,-.266),v3(-.965,1.485,-.26)],[.018,.013,.002],[.68,.56,.39],8,2.451);
 for(let j=0;j<18;j++){
   let x=R(-1.14,-.49),pt=v3(x,1.342+R(-.019,.039),.31*x+.009);
   leaf(pt,R(-2.84,.17),R(.064,.195),R(.023,.049),R(.19,.89),R(.24,.79),[.069,.19,.028],8);
 }
 for(let i=0;i<27;i++){
   let x=R(-.497,.636),pt=v3(x,1.426+.136*max(0.,x-.279)-.143*max(0.,-x-.28),.22*x+R(-.03,.04));if(abs(x)<.166)continue;
   for(let j=0;j<6;j++)leaf(pt,R(0,6.28),R(.022,.069),R(.006,.015),R(.08,.78),.54,[.046,.155,.017],4)
 }
 for(let k=0;k<6;k++)bush(.55+.065*k,1.46+.05*rng(),.185+R(-.11,.07),R(.098,.188),6,8);
 for(let i=0;i<6;i++)blockers.push([-.7+.282*i,-.171+i*.075,.119,1.38]);
 flush();
 // Cut banks, broken slabs and pools along the channel.
 for(let i=0;i<148;i++){
    let z=R(-22,18),s=rng()>.5?1:-1,x=channel(z)+s*(bedW(z)+R(-.36,.72)),r=R(.109,.422);
    stone(x,z,r,r*R(.51,.99),ground(x,z)-r*.166,true);
 }
 for(let j=0;j<109;j++){
    let z=R(-18,15),x=channel(z)+R(-1.53,1.53),r=R(.099,.337);
    if((j%3==1&&abs(x-channel(z))<.98)||z>8.4)continue;
    stone(x,z,r,r*R(.55,.94),level(z)-r*R(.24,1.16));
 }
 for(let i=0;i<1300;i++){
    let z=R(-13,12),s=rng()>.5?1:-1,x=channel(z)+s*(bedW(z)+R(-.78,.49)),r=R(.023,.116);
    stone(x,z,r,r*R(.43,.91),ground(x,z)+r*.13);
 }
 for(let i=0;i<92;i++){
    let x=R(-18.,18.),z=R(-18.,18.),r=R(.29,.86);
    if(bank(x,z)<1.84||hypot(x,z)<4.1||slope(x,z)>.9)continue;
    stone(x,z,r,r*.91,ground(x,z)-r*.23);
 }
 for(let j=-4;j<=4;j++){
    let z=-9.95+R(-.22,.23),x=channel(z)+j*.49;
    if(j!==0&&j!==2&&j!==-3)stone(x,z,.46,.53,level(z)-.144);
 }
 flush();
 for(let k=0;k<15;k++){
    let z=R(-12,-3),s=k%2?1:-1,x=channel(z)+s*(bedW(z)+.646);
    vine(x,ground(x,z)+4.17+R(0.,2.3),z,R(1.74,3.98));
 }
 for(let j=0;j<650;j++){
    let x=R(-19,19),z=R(-21,19),r=hypot(x,z);
    if(bank(x,z)<.62||r<1.76||slope(x,z,.35)>1.16)continue;
    if(r<7.&&rng()<.62)continue;
    bush(x,ground(x,z)-.06,z,R(.35,min(r*.23,1.69)),r<8.?7:4,8);
 }
 for(let i=0;i<37;i++){
   let z=R(-14.,11.),s=rng()>.5?1:-1,x=channel(z)+s*(bedW(z)+R(.8,3.3));if(hypot(x,z)<2.15)continue;
   palm(x,ground(x,z),z,R(.67,1.59));
 }
 flush();
 for(let i=0;i<83;i++){
   let z=R(-16,14),s=i%2==0?1:-1,x=channel(z)+s*(bedW(z)+R(.39,1.73));
   if(hypot(x,z)<1.24)continue;
   fern(x,ground(x,z)-.043,z,R(.66,1.69));
 }
 for(let i=0;i<41;i++){
    let x=R(-10,10),z=R(-13,10);
    if(bank(x,z)<.31||hypot(x,z)<1.4)continue;
    fern(x,ground(x,z),z,R(.63,1.48));
 }
 for(let i=0;i<1530;i++){
    let x=R(-10,11),z=R(-12,12);if(bank(x,z)<-.21)continue;
    leaf(v3(x,ground(x,z)+.008,z),R(0,TAU),R(.05,.184),R(.013,.05),.32,.34,scale([.199,.108,.044],R(.43,1.55)),4,3);
 }
 // Reeds, detritus and small bank plants.
 for(let i=0;i<382;i++){
   let z=R(-16,15),s=rng()>.5?1:-1,x=channel(z)+s*(bedW(z)+R(-.18,.92));
   let y=ground(x,z),clr=scale([.093,.164,.019],R(.62,1.31)),a=rng()*6.28;
   for(let j=0;j<10;j++){
      let X=x+R(-.077,.077),Z=z+R(-.077,.077);
      leaf(v3(X,ground(X,Z)-.02,Z),a+j*2.127,R(.046,.182),R(.005,.019),R(1.,2.6),R(.46,1.24),clr,4)
   }
 }
 for(let x of [-6.1,4.7])for(let z of [-7,4.8,-12.3])for(let i=0;i<4;i++)ginger(x+R(-.87,.87),z+R(-.55,.55),R(.64,1.45));
 for(let i=0;i<5;i++)ginger(1.9+R(.1,.63),-1.76+R(-.39,.41),R(.78,1.21));
 for(let i=0;i<5;i++)ginger(-3.5+R(-.1,.35),-4.89+R(-.34,.34),R(.72,1.61));
 for(let i=0;i<232;i++){
   let a=rng()*TAU,r=R(12.7,25.),x=sin(a)*r,z=cos(a)*r;
   if(bank(x,z)<.83||!treeAllowed(x,z))continue;
   bush(x,ground(x,z)+R(-.01,6.6),z,R(1.39,3.22),3,7);
 }
 // Fronds that hang over the banks, held back from the bird's flight lane.
 for(let j=0;j<44;j++){
    let x=R(-9.7,8.8),z=R(-10,8);
    if(hypot(x,z)<3.3||bank(x,z)<.51||!treeAllowed(x,z))continue;
    bush(x,ground(x,z)+R(4.1,7.12),z,R(1.28,3.3),5,9)
 }
 fern(.73,.042,-.46,1.14);fern(-.76,ground(-.76,-.22),-.22,.94);
 for(let i=0;i<6;i++)vine(-4.23+R(-.73,.1),6.2,R(-3.49,-1.39),R(2.1,5.17));
 flush();fernLayer();
 if(maps.plants){canopy(scene,maps,uniforms,buds,hangers,trunks,tube,rocks);flush()}
 const target=new T.WebGLRenderTarget(2304,2304);
 target.depthTexture=new T.DepthTexture(2304,2304,T.UnsignedIntType);
 const cam=new T.OrthographicCamera(-16,16,16,-16,.01,72);
 uniforms.shadowForest.value=target.depthTexture;
 const depth=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:depthFS,colorWrite:false,side:T.DoubleSide});
 cam.layers.set(3);
 const center=v3(-1,1,-1.7);
 function shadow(x=center.x,z=center.z,stage=scene){
   center.set(x,ground(x,z)+1.68,z);
   cam.position.copy(u.sun.value).multiplyScalar(39).add(center);cam.lookAt(center);cam.updateMatrixWorld();
   uniforms.worldToSun.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   stage.overrideMaterial=depth;renderer.setRenderTarget(target);
   try{renderer.render(stage,cam)}finally{renderer.setRenderTarget(null);stage.overrideMaterial=null}
 }
 for(let i=-2;i<2;i++)for(let j=-2;j<2;j++)geology.region(rocks,i,j);
 geology.sync(rocks,0,1,0);
 // Branch tips are measured from the same curve as the wood mesh.
 function branches(list){
   let sites=[];
   for(let trunk of list){
      let [x,z,r]=trunk;
      const d=hypot(x,z);if(!outside&&(d<1.6||max(abs(x),abs(z))>24.4))continue;
      const heading=Math.atan2(channel(z)-x,z*.181)+R(-.741,.741);
      const count=r>.51&&rng()<.56?2:1;
      for(let t=0;t<count;t++){
         let a=heading+t*2.59,L=r+R(1.12,2.55),s=sin(a),f=cos(a),y=ground(x,z)+R(1.79,3.41)+t*1.3;
         let X=x+s*L,Z=z+f*L;y=max(y,ground(X,Z)+1.62);
         if(list.some(([p,q,w])=>hypot(p-X,q-Z)<w+1.07)||hypot(X,Z)<1.85)continue;
         let rad=R(.032,.055),bend=R(-.296,.296),color=[.657,.661,.476];
         const at=(v,h)=>v3(x+s*v*L+f*bend*(1-v)*v,y+h,z+f*v*L-s*bend*(1-v)*v);
         const path=[at(0,-.693),at(.35,-.239),at(.6,-.098),at(.829,-.039),at(1.,0),at(1.174,-.014),at(1.285,.096)];
         const anchor=boughs.get(trunk);
         if(anchor)path[0].copy(anchor(path[0].y));
         const profile=[3.75,2.22,1.74,1.31,1.,.619,.079];
         let widths=[],curve=new T.CatmullRomCurve3(path),points=[];
         for(let k=0;k<=24;k++){
           let u=k/4,j=min(5,Math.floor(u));let q=curve.getPoint(k/24);
           q.y+=rad*.13*sin(k*1.67+x)*sin(k*.25*PI);
           points.push(q);widths.push(rad*mix(profile[j],profile[j+1],u-j))
         }
         tube(points,widths,color,16,2.451);
         if((Math.round((x+z)*721)&3)!==1){
            let at=points[18],rad2=widths[18],u=at.x.toFixed(4)+'/'+at.z.toFixed(4);
            sites.push({x:at.x,y:at.y+rad2*.976,z:at.z,yaw:a+PI*.5,key:u,auxiliary:true});
         }
         let P=path[2].clone().add(v3(-f*.42,.29,s*.42));
         tube([path[2],P],[rad*.61,.007],color,6,2.451);
         bush(P.x,P.y,P.z,R(.109,.283),4,7);
         let tip=path[path.length-1];bush(tip.x,tip.y,tip.z,R(.119,.25),4,6);
         sites.push({x:X,y:y+rad*.976,z:Z,base:[path[0].x,path[0].y,path[0].z],tip:[tip.x,tip.y,tip.z],rad,yaw:a+(rng()>.5?1:-1)*PI*.5,key:X.toFixed(3)+'/'+Z.toFixed(3)});
      }
   }
   return sites
 }
 rng=random(82621);
 const spots=branches(trunks);
 spots.push({x:0,y:1.42,z:0,yaw:.07,key:'cedar'});
 flush();fernQueue.length=0;hangers.length=0;buds.length=0;shadow();
 const mainMeshes=meshes,mainTrunks=trunks,mainRocks=rocks;
 function patch(i,j,seed){
   let a=i*12,d=j*12;outside=true;
   rng=random(seed);meshes=[];trunks=[];rocks=[];
   const h=97;
   for(let iz=0;iz<h;iz++)for(let ix=0;ix<h;ix++){
      let x=a+ix*.125,z=d+iz*.125,id=p.length/3;
      vertex(v3(x,ground(x,z),z),bank(x,z),z,0,opening(x,z),[1,1,1]);
      if(ix&&iz)quad(id-h-1,id-h,id,id-1)
   }
   // Analytic normals agree on adjacent cell boundaries.
   for(let iz=0;iz<h;iz++)for(let ix=0;ix<h;ix++){
      let x=a+ix*.125,z=d+iz*.125;
      const k=(ix+iz*h)*3+1;
      const dx=ix&&ix<h-1?p[k-3]-p[k+3]:ground(x-.125,z)-ground(x+.125,z);
      const dz=iz&&iz<h-1?p[k-h*3]-p[k+h*3]:ground(x,z-.125)-ground(x,z+.125);
      let il=1./Math.sqrt(dx*dx+dz*dz+.0625);
      n.push(dx*il,.25*il,dz*il)
   }
   flush(true,true);
   const wet=bank(a+6,d+6)<10.1;
   for(let [x,z,r]of forestSites(a,d,seed))tree(x,z,r,trunks.length<3);
   let s=limbs(trunks);
   for(const branch of s){
      let start=v3(...branch.base),end=v3(...branch.tip),at=v3(branch.x,branch.y-.98*branch.rad,branch.z);
      let mid=start.clone().lerp(at,.53);mid.y+=.202;
      const trunk=trunks.find(a=>a[0]===start.x&&a[1]===start.z);
      if(trunk)start.copy(boughs.get(trunk)(start.y));
      tube([start,mid,at,end],[3.1,1.69,1,.14].map(k=>k*branch.rad),[.65,.65,.48],11,2.451);
      bush(end.x,end.y,end.z,R(.119,.29),4,6)
   }
   for(let j=0;j<76;j++){
      let x=a+R(.0,12),z=d+R(.0,12);
      if(!shrubAllowed(x,z)||bank(x,z)<.13||slope(x,z,.33)>1.287)continue;
      let l=R(.245,1.484);
      if(j<6)fern(x,ground(x,z)-.024,z,R(.976,1.585));
      else bush(x,ground(x,z)-.031,z,l,5,7);
      if(j<4)ginger(x,z,R(.721,1.33))
   }
   for(let k=0;k<19;k++){
      let x=a+R(.34,11.66),z=d+R(.32,11.68),r=R(.156,.837);
      if(bank(x,z)>.32&&slope(x,z,.39)<.831)stone(x,z,r,r*R(.44,.91),ground(x,z)-.211*r)
   }
   if(wet)for(let k=0;k<121;k++){
      let z=d+rng()*12,arm=nearestReach(a+6,z),X=arm.cx,s=k%2?1:-1,x=X+s*(arm.bw+R(-.584,.78));
      if(k%9===0&&z<6.)x=X+R(-1.45,1.446);
      if(x<a||x>=a+12)continue;let r=k%4===0?R(.1,.479):R(.034,.179);
      stone(x,z,r,r*R(.46,.97),ground(x,z)-r*.096);
      if(k%8===0)fern(x+.29*s,ground(x+.29*s,z)-.06,z,R(.918,1.49))
   }
   for(let k=0;k<145;k++){
      let x=a+rng()*12,z=d+rng()*12;
      leaf(v3(x,ground(x,z)+.012,z),R(.0,6.28),R(.059,.19),R(.03,.063),.19,.18,[.129,.107,.032],4,3)
   }
   flush();fernLayer();fernQueue.length=0;hangers.length=0;
   geology.region(rocks,i,j);
   const chunk={trunks,rocks,meshes,spots:s,i,j};outside=false;
   meshes=mainMeshes;trunks=mainTrunks;rocks=mainRocks;
   return chunk
 }
 return {seed,fork:meshes[forkStart],meshes,uniforms,shadow,geology,trunks,rocks,blockers,ground,spots,patch,center};
}
