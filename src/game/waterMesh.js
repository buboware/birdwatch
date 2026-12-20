import {clamp,smooth} from './math.js';
import {level,ground,reaches,followReach,broad,bank} from './terrain.js';
const {min,max,floor,ceil,abs,exp,hypot}=Math;

// Sweep adjacent cross-sections on a world-aligned lattice. Merging wet
// intervals before indexing leaves exactly one surface at every confluence.
// A two-row working set also keeps the cost proportional to wet area.
export function waterMesh(w,center,axis){
 const air=!!w.aerial,steps=air?528:844,near=air?53:24,far=air?202:77;
 const dx=air?.5625:.1875,extent=air?218:83;
 const points=[],flow=[],bed=[],indices=[];
 const lo=floor((axis-extent)/dx),hi=ceil((axis+extent)/dx);
 const rocks=w.rocks.filter(b=>b.scan!==0&&abs(b.z-center)<46&&abs(b.x-axis)<46&&bank(b.x,b.z)<2.4)
     .map(b=>({...b,near:level(b.z),r:b.scan!=null?b.r*.644:b.r})).filter(b=>b.high>b.near-.077);
 const rows=[new Int32Array(hi-lo+1),new Int32Array(hi-lo+1)];
 function section(j){
    const u=2*j/steps-1,z=center+u*(near+(far-near)*u*u);
    const y=level(z),grad=(level(z-.097)-level(z+.097))/.194;
    const active=rocks.filter(r=>z>r.z-r.r*2-.23&&z<r.z+r.r*3+.79);
    const beds=reaches(z,axis-extent,axis+extent,air?2.66:1.23);
    const spans=[];
    for(const r of beds){
       const margin=air?1.77:1.06;
       if(r.bw< -margin)continue;
       spans.push([max(lo,floor((r.cx-r.bw-margin)/dx)),min(hi,ceil((r.cx+r.bw+margin)/dx))])
    }
    // Tangent and cross-flow use the same world-space curves as the banks.
    const rivers=beds.map(r=>{
       const drift=(followReach(r,z+.26).cx-followReach(r,z-.26).cx)/.52;
       return {cx:r.cx,bw:r.bw,speed:clamp(drift,-2.3,2.3),
          wide:!r.i&&!r.type?broad(z):smooth(1.81,6.65,r.bw)}
    });
    const mapped=rows[j%2];mapped.fill(-1);
    const vertex=i=>{
       if(mapped[i-lo]!==-1)return mapped[i-lo];
       const x=i*dx;
       let b=50,course=0,wide=0;
       for(const reach of rivers){
          const edge=abs(x-reach.cx)-reach.bw;
          if(edge>b+1.8)continue;
          const f=smooth(1.8,-1.8,edge-b);
          course+=(reach.speed-course)*f;wide+=(reach.wide-wide)*f;
          b=min(edge,b)
       }
       let depth=abs(x-axis)<36&&abs(z-center)<36?y-ground(x,z):.054-.193*b;
       let foam=0;
       for(const rock of active){
          const off=z-rock.z,delta=x-rock.x-.58*course*off;
          const r=max(.044,rock.r),contact=hypot(delta,off)-r*.81;
          const churn=exp(-abs(contact)*9.4);
          const wake=off<0?0:max(0,1-abs(delta)/(r+off*.34))*max(0,1-off/(r*2.86+.36));
          foam=max(foam,(wake*.66+churn*.79)*clamp((rock.high-rock.near+.052)*7))
       }
       mapped[i-lo]=points.length/3;
       points.push(x,y,z);flow.push(max(0,depth),grad,min(foam,1),clamp(grad*2.36));
       bed.push(b,wide,course);
       return mapped[i-lo]
    };
    return {spans,vertex}
 }
 let prev=section(0);
 for(let j=1;j<=steps;j++){
    const next=section(j);
    const intervals=prev.spans.concat(next.spans).sort((a,b)=>a[0]-b[0]);
    let end=lo;
    for(const [left,right] of intervals){
       const start=max(end,left);
       if(start>=right)continue;
       let a=prev.vertex(start),b=next.vertex(start);
       for(let k=start+1;k<=right;k++){
          const c=next.vertex(k),d=prev.vertex(k);
          indices.push(a,b,c,a,c,d);a=d;b=c
       }
       end=right
    }
    prev=next
 }
 return {points,flow,bed,indices}
}
