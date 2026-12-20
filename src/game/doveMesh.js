import * as T from 'three';
import {featherAttribute} from './plumes.js';
import {v3,TAU,PI,clamp,mix,random} from './core.js';
const {sin,cos,sqrt,max,min,pow}=Math;
// Centimetres. +Z follows the bill, +Y points up. Each station holds
// elevation, longitudinal offset, half-width and fore-aft radius.
const stations=[
 [4.45,-1.16,.05,.13],[4.69,-1.36,2.19,4.23],[5.74,-1.51,3.76,7.44],[7.1,-1.37,4.52,9.41],
 [9.18,-.46,4.939,10.08],[11.25,.59,4.89,9.66],[13.11,1.81,4.42,8.46],
 [14.7,3.83,3.953,6.12],[16.25,5.29,3.56,4.329],[17.88,5.939,3.124,3.483],
 [19.37,6.46,2.66,2.989],[20.36,6.87,2.51,2.971],[21.46,7.14,2.59,3.158],
 [22.44,7.28,2.546,3.02],[23.29,7.25,2.18,2.619],[23.939,7.09,1.477,1.86],
 [24.303,7.01,.71,.86],[24.39,6.97,.026,.03]
];
function get(u,j){
   const k=Math.floor(u),t=u-k,a=stations[max(0,k-1)][j],b=stations[k][j],c=stations[min(k+1,17)][j],d=stations[min(k+2,17)][j];
   return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}
function skin(y,phase,out=0){
   y=clamp(y,0,17);let h=get(y,0),zc=get(y,1),rx=get(y,2)+out,ry=get(y,3)+out;
   return [rx*sin(phase),h,zc+ry*cos(phase)]
}
function wing(s,v,w,offset=0){
  let lip=.69+.31*v,z=4.03-20.12*v,root=pow(max(.00005,sin(PI*v)),.537);
  let y=11.32-5.72*v+(w-.5)*11.33*root*(1.061-.59*v);
  let x=(3.969+root*(3.324-1.427*v)-2.164*v)-pow(2*w-1,2)*root*2.153+offset;
  return [s*x,y,z+(.391-w)*1.86*root]
}
const cache=[];
export function plumage(lod){
 if(cache[lod])return cache[lod];
 let points=[],meta=[],index=[],grids=[],detail=[1,.67,.38,.21][lod],rng=random(1854);
 const count=(v,low=2)=>max(low,Math.round(v*detail));
 const grid=(x,y,k,style,vertex)=>{
    let id=points.length/3;
    let group=grids[grids.length-1];
    if(group&&group[1]===y+1&&group[2]===x+1&&group[5]===k)group[0]++;
    else grids.push([1,y+1,x+1,0,0,k]);
    for(let j=0;j<=y;j++)for(let i=0;i<=x;i++){
       const u=i/x,v=j/y,p=vertex(u,v);
       points.push(...p);meta.push(u,v,k,style);
       let q=id++;
       if(i&&j)index.push(q-x-2,q-x-1,q,q-x-2,q,q-1)
    }
 };
 const sphere=(x,y,z,a,b,c,kind,style=0,seg=18,slant=0)=>grid(count(seg,6),count(seg*.64,4),kind,style,(u,v)=>{
     let la=(v-.5)*PI,lo=u*TAU;return [x+a*sin(lo)*cos(la),y+b*sin(la)+slant*cos(lo)*cos(la),z+c*cos(lo)*cos(la)]
 });
 const tube=(path,kind,style=0,n=10)=>{
   let line=path.map(a=>v3(...a)),dirs=[];
   for(let i=0;i<line.length;i++){
      let d=line[min(line.length-1,i+1)].clone().sub(line[max(0,i-1)]).normalize(),axis=Math.abs(d.x)<.831?v3(1,0,0):v3(0,1,0);
      let A=d.clone().cross(axis).normalize(),B=A.clone().cross(d);dirs.push([A,B])
   }
   grid(count(n,5),path.length-1,kind,style,(u,v)=>{
     let j=Math.round(v*(line.length-1)),r=path[j][3],a=u*TAU;
     return line[j].clone().addScaledVector(dirs[j][0],r*cos(a)).addScaledVector(dirs[j][1],r*sin(a)).toArray()
   });
 };
 const vane=(start,end,across,width,kind,style,curve=0,cells=15)=>{
    const base=v3(...start),tip=v3(...end),widthVec=v3(...across);
    grid(count(6,2),count(cells,4),kind,style,(u,v)=>{
       let w=(2*u-1)*width*(.025+pow(max(.0,sin(v*PI)),.51)*(.65+.58*v));
       const p=base.clone().lerp(tip,v).addScaledVector(widthVec,w);
       p.y+=sin(v*PI)*curve-0.115*w*w;
       return p.toArray()
    })
 };
 // Bill, skull, neck and chest use one continuous surface.
 grid(count(106,21),count(98,28),0,0,(u,v)=>skin(v*17,u*TAU));
 if(lod<3){
    let rows=[67,44,18][lod];
    for(let j=0;j<rows;j++){
      let y=.89+15.68*(j+.28)/rows;
      let cells=Math.round((get(y,2)+get(y,3))*[5.08,3.24,1.87][lod]);
      for(let i=0;i<cells;i++){
         let phase=TAU*(i+((j%2)*.5)+rng()*.29)/cells;
         let L=(.64+rng()*.384)*(y>11?.71:.958)*[1,1.396,1.88][lod];
         let base=y+L*(.29+.291*rng())+.181*sin(phase*3.27+1.37*y)+.129*sin(9.6*phase+.96*y);
         let sweep=(rng()-.5)*.089;
         const value=.72+rng()*.52;
         grid([6,4,2][lod],[6,4,3][lod],1,value,(u,v)=>{
            let q=2*u-1,w=(.13+.87*pow(max(0,sin(v*PI)),.41))*(.928+.163*v);
            let h=base-v*L;
            let f=skin(h,phase+sweep*v+TAU/cells*(q*w*.927+.095*v-.036*q*v),.021+.092*v*(1.-.36*q*q)+.009*sin(7.*q+phase)*v);
            f[1]-=.043*v+.012*sin(13.*(q+phase))*v*v;
            return f
         });
      }
    }
    // Tapered filoplumes around cheek, throat, nape, belly and the feathered upper leg.
    if(lod<2){
       const fine=random(82476);
       const n=lod===0?38:19,ct=lod===0?46:31;
       // Long emerald throat feathers overlap at different heights.
       // The tips sweep toward the rear of the neck as the bird turns.
       for(let j=0;j<n;j++)for(let i=0;i<ct;i++){
          const a=TAU*(i+.489*j+fine()*.373)/ct,base=6.731+4.603*j/n+.163*fine();
          const l=.612+.499*fine(),w=.117+.029*fine(),dev=.099*sin(a)+.031*(fine()-.5);
          const dye=.813+fine()*.329;
          grid(lod===0?5:3,lod===0?7:5,1,dye,(u,v)=>{
             let x=(2*u-1)*w*Math.pow(.019+sin(PI*(.08+.917*v)),.563);
             return skin(base-l*v,a+x+dev*v,.013+.136*sin(v*2.346)-x*x*2.789)
          });
          for(let k=0;k<(lod===0?4:1);k++){
             const x=w*(fine()*1.61-.81),curve=.096*fine();
             grid(1,3,2,dye,(u,v)=>{
                let t=.634+v*(.421+curve);
                return skin(base-l*t,a+x+dev*t+(u-.5)*.0047*(1.-.94*v),.142+.061*v)
             })
          }
       }
       let down=random(45241);
       for(let i=0;i<(lod===0?16460:4200);i++){
          let u=down()*TAU,y=1.21+down()*15.17,len=(.086+down()*.487)*(y>11?.62:.957);
          let skew=(down()-.5)*.043,w=(.0034+.0061*down())*(lod===1?1.36:1.);
          let h=.055+down()*.114;
          grid(1,3,2,.818+down()*.382,(a,b)=>{
            let f=skin(y-len*b,u+(a-.5)*w*(1.-b*.943)+skew*b,.031+.8*h*b);
            f[1]-=b*b*len*.139;
            return f
          })
       }
    }
 }
 for(const side of [-1,1]){
    const s=side;
    // Mantle, greater coverts and primaries with two matching bars.
    grid(count(59,14),count(26,7),3,s,(u,v)=>wing(s,u,v));
    const rows=[11,8,5,3][lod];
    for(let j=0;j<rows;j++){
      let cells=lod===3?7:13-j*.37;
      cells=Math.floor(cells);
      for(let k=0;k<cells;k++){
         let x=k/(cells-.1),y=(j+.5)/rows;
         let vmin=x*.878+.009+(rng()-.5)*.052*x+.032*sin(6.*y+1.73*x)*x,span=min(1-vmin,(.183+.168*x+.065*rng())*(lod===3?1.29:1));
         grid(count(6,2),count(9,3),4,s*(.78+rng()*.44),(a,b)=>{
           let width=(.015+.986*pow(max(.0,sin(b*PI)),.456))*(.68+.51*b);
           let v=vmin+span*b,w=clamp(y+((2*a-1)*width*1.071-.428*b+.027*sin(23.*a+k)*b*b)/rows);
           return wing(s,v,w,.011+.218*(1.03-.49*x)*b+.044*sin(a*PI))
         });
      }
    }
    for(let j=0;j<8;j++){
      let h=j/7;
      vane([s*(5.23+.17*h),7.291+4.2*h,-6.96],[s*(2.11+1.36*h),3.791+3.18*h,-19.3+5.38*h],[.121*s,.964,.405],.789,5,s*(.49+.44*h),.149,13);
    }
    // Eyes, orbital skin and eyelid rim.
    sphere(s*2.395,21.914,8.146,.307,.667,.687,6,s,31);
    sphere(s*2.514,21.931,8.162,.319,.511,.514,7,s,37);
    sphere(s*2.716,21.942,8.199,.154,.283,.292,8,s,33);
    sphere(s*2.805,22.049,8.316,.061,.081,.087,9,s,18);
    sphere(s*2.815,22.121,8.179,.025,.038,.034,9,s,14);
    if(lod<=1)for(let j=0;j<42;j++){
       const a=j/42*TAU;
       sphere(s*2.586,21.914+.555*sin(a),8.129+.551*cos(a),.067,.065,.069,6,s,8)
    }
    // Tarsus and three forward toes plus a hind toe clinging to a limb.
    tube([[s*1.89,6.8,-.48,.572],[s*1.97,4.39,-1.,.431],[s*2.17,3.8,-1.292,.331],[s*2.17,3.21,-1.23,.311],[s*2.223,1.17,-.059,.258],[s*2.17,.423,.17,.356]],12,s,13);
    if(lod<=1)for(let j=0;j<11;j++)sphere(s*2.195,.78+j*.239,.177-j*.116,.246,.129,.068,12,s*.784,9);
    for(let i=-1;i<=2;i++){
       const back=i===2,H=back?-1.99:i===0?2.79:2.144,L=back?.14:i*1.271;
       let x=2.17*s;
       let line=[0,.26,.49,.715,.906,1.].map(q=>[x+L*q,.313-.511*q*q+.092*sin(q*3.14),H*q+.083,.246-.108*q]);
       tube(line,12,s,12);
       tube([[x+L,-.163,.055+H,.149],[x+L*1.081,-.422,.114+H*1.086,.086],[x+L*1.1,-.719,.094+H*1.103,.013]],13,s,9);
    }
    // Wing skeleton in flight. The shader bends the shoulder, elbow and wrist.
    const wingEdge=(t,front)=>[s*(1.7+30.96*t),11.93+2.58*sin(PI*t),mix(-8.6-1.3*sin(t*3.71)+5.39*pow(t,4),6.69-3.1*t-6.74*pow(t,5),front)];
    grid(count(49,10),count(16,4),14,s,(u,v)=>{let p=wingEdge(u,v);p[1]+=sin(PI*v)*1.66;p[0]*=.98;return p});
    for(let j=0;j<23;j++){
       let f=j/22,tip=wingEdge(f,0),base=wingEdge(.69*f,.82);
       if(j>12){tip[0]+=s*(j-12)*.247;tip[2]+=(j-12)*.227}
       tip[2]-=1.21;
       vane(base,tip,[s*(1.-f*.52),.056,.658*f],1.657,15,s*(.16+.83*f),1.372)
    }
    for(let k=0;k<3;k++)for(let j=0;j<19;j++){
       let x=.037+j*.0493,base=wingEdge(x*.817,.992-.2*k),tip=wingEdge(x,.6-.19*k);
       base[1]+=.37+k*.39;tip[1]+=1.86;
       vane(base,tip,[s,0,.45*x],1.37,16,s*(.71+.12*k),.38,9)
    }
    sphere(s*.293,21.476,10.183,.343,.313,.757,11,s,24,-.249);
    sphere(s*.428,21.443,10.48,.109,.084,.228,10,s,16,-.165)
 }
 // Cere and tapered upper and lower mandibles.
 for(let i=0;i<2;i++)grid(count(31,12),count(14,5),10,i,(u,v)=>{
    let base=1.-v,ang=u*TAU;
    return [.646*(.04+base**.62)*sin(ang),21.106-.765*v-.192*v*v*v+(i?.204:-.207)*base+cos(ang)*(.06+(i?.292:.167)*base),9.367+v*(i?3.543:3.421)]
 });
 // Broad terminal band on the rectrices.
 for(let i=0;i<12;i++){
    let t=(i-5.5)/5.5;
    vane([t*2.33,8.74,-5.94],[t*3.67,2.83+.431*t*t,-22.19+.76*t*t],[1,.082*t,0],.902,17,t,.512)
 }
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('bio',new T.Float32BufferAttribute(meta,4));g.setIndex(index);g.computeVertexNormals();
 featherAttribute(g,grids,.01,true);
 cache[lod]=g;return g
}
