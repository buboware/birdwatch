import {tr,english} from '../../static/strings.js';
import '../../static/gestures.js';
// The splash is independent of WebGL. Only this small, original voxel
// diorama runs on the loading worker, which is discarded at first light.
function makeGrove(canvas,reduced){
 const g=canvas.getContext('2d'),{cos,sin,abs,round,floor,min,max,PI}=Math;
 const W=canvas.width,H=canvas.height;
 g.imageSmoothingEnabled=false;
 let rndSeed=81763;
 function r(){rndSeed=Math.imul(rndSeed,1664525)+1013904223|0;return (rndSeed>>>0)/4294967296}
 const clamp=x=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const rgb=(c,k)=>'rgb('+min(255,round((c>>16)*k))+','+min(255,round((c>>8&255)*k))+','+min(255,round((c&255)*k))+')';
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))};
 const dot=(x,y,c,n=2)=>box(x,y,n,n,c);
 // Orthographic projection. Scan each face at integer pixels to keep
 // the silhouettes crisp even on small displays.
 function cube(x,y,w,h,color,speckle=0,cap=false){
   x=round(x);y=round(y);w=round(w);h=round(h);
   const a=rgb(color,1.04),b=rgb(color,.812),d=rgb(color,.519);
   for(let i=0;i<w;i+=2){
      let dy=(w-i)>>1;
      box(x+i,y+dy,2,h,d);box(x-i-2,y+dy,2,h,b);
      box(x-i-2,y-dy,2,dy*2+1,a);box(x+i,y-dy,2,dy*2+1,a)
   }
   for(let i=0;i<speckle;i++){
      let dx=floor(r()*(w-2))*(r()>.5?-1:1),yy=y+.5*(w-abs(dx))+1+r()*max(1,h-3);
      box(x+dx,yy,2,1+r()*2,r()>.52?'#061a2245':'#d1d48823')
   }
   if(cap)for(let i=0;i<5;i++)box(x+round((r()-.5)*w),y+round((r()-.5)*.49*w),1+r()*3,1,r()>.48?'#e8fad442':'#0c4d4638')
 }
 const sx=(x,z)=>W*.5+(x-z)*12,sy=(x,z,y)=>155+6*(x+z)-12*y;
 const blocks=[],falls=[],foam=[],flowers=[],vines=[],stars=[];
 function block(x,z,y,base,w,h,c,noise,cap=false,tag=0){
    blocks.push({x:sx(x,z),y:sy(x,z,y),order:x+z,base,w,h,c,noise,cap,tag,delay:r()*.146+(x+z+13)*.012+base})
 }
 const pick=a=>a[floor(r()*a.length)],stones=[0x496578,0x546575,0x536b70,0x4d646b,0x385363];
 const greens=[0x8bac40,0x98bc57,0x81b053,0x75ab54,0x93bb61];
 const height=(x,z)=>z<=-4?3:z<=-2?1:0;
 for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){
    const edge=max(abs(x),abs(z))+.341*min(abs(x),abs(z));
    if(edge>7.93+r()*.93||abs(x+z)>12)continue;
    const path=-.691+.811*sin(.52*z);
    const channel=abs(x-path)<=1.619,bank=abs(x-path)<2.59;
    const sand=bank&&r()<.54;
    let top=height(x,z)+(channel?0:bank?.373:.711+.49*floor(r()*(edge>6.?3:2))+(x>2&&z<1?.797:0));
    const bottom=-2.38-r()*1.789-min(1.,(.7-.087*edge))*1.317;
    let y=top;
    while(y>bottom){
       let a=y===top,water=a&&channel,drop=water?.481:a?.57:1.;
       let col=water?pick([0x24adb1,0x35b9af,0x22b7b8,0x39c4bc,0x24a6aa]):
         a?sand?0xe1c28c:pick(greens):y>top-1.61&&!channel?pick([0x824d3a,0x935e3e,0x785038]):pick(stones);
       block(x,z,y,(y+5.)*.028,12,round(drop*12)+1,col,water?0:a?4:8,a);
       y-=drop;
    }
    if(channel){
       foam.push([sx(x,z),sy(x,z,top),r()]);
       if(z===7||z===-4||z===-2){
          const end=z===7?4.637:z===-4?2:1;
          falls.push([sx(x,z),sy(x,z,top),end*12,r(),x+z]);
       }
    }else if(x!==5&&x!==4&&r()<.56){
       flowers.push([sx(x,z),sy(x,z,top),r(),x+z])
    }
    if(!channel&&edge>7.12&&x+z>0&&r()<.47)vines.push([sx(x,z),sy(x,z,top),15+r()*29]);
 }
 function trunk(x,z,h,radius){
    const base=height(x,z)+.5;
    block(x,z,h,.361,6,12*(h-base),0x76402b,12);
    const clump=(a,b,y,L,col)=>block(a,b,y,.381+.021*y,L,L*.877,col,6,true);
    for(let k=0;k<5;k++){
       const a=PI*2*k/5+.19,v=x+cos(a)*.663,u=z+sin(a)*.663;
       clump(v,u,base+.495,5,0x6c5433)
    }
    for(let k=0;k<10;k++){
       const a=PI*2*k/10+.37,u=radius*(.761+.26*r());
       const xx=x+cos(a)*u,zz=z+sin(a)*u,y=h-.61+.57*r();
       clump(xx,zz,y,11+2*floor(r()*2),pick([0x11664b,0x107959,0x338b4d,0x2a8f5e]));
       if(k%3===1)vines.push([sx(xx,zz),sy(xx,zz,y),12+28*r()])
    }
    for(let k=0;k<7;k++){
       const a=PI*2*k/7+.1;
       clump(x+.661*radius*cos(a),z+.661*radius*sin(a),h+.06+r()*.511,13,pick([0x398e47,0x409e53,0x5baa4d,0x69ad43]));
    }
    clump(x,z,h+.931,17,0x9dc648);
    clump(x-.301,z+.391,h+1.491,8,0xc2d456);
 }
 trunk(-5,-1.311,7.01,1.46);trunk(-3.386,-4.43,7.79,1.11);
 trunk(.626,-6.337,7.851,1.22);trunk(4.9,-4.617,7.841,1.713);
 trunk(-5.394,3.663,5.161,1.213);trunk(6.387,-1.08,5.912,1.18);
 blocks.sort((a,b)=>a.order-b.order||b.y-a.y);
 for(let j=0;j<43;j++)stars.push([21+407*r(),29+205*r(),r()*7,r()]);
 function moss(x,y,h,t){
    for(let k=0;k<h;k+=4)box(x+floor(sin(k*.431+t*.676)*1.72),y+k,3,5,k%3? '#387f40':'#75a441')
 }
 let end=false,cache=null;
 function drawWorld(t){
    rndSeed=419059;
    for(const b of blocks){
       const d=1-smooth((t-b.delay)*2.931);if(d>.965)continue;
       if(d>.012)g.globalAlpha=min(1,1.861*(1-d));
       cube(b.x,b.y-round(d*36),b.w,b.h,b.c,b.noise,b.cap);g.globalAlpha=1
    }
    if(t>1.)for(let [x,y,s,depth] of flowers){
       if(depth<-1.6)continue;
       if(s<.17){
          box(x-1,y-5,3,6,'#e8d89b');box(x-4,y-7,8,4,'#e75035');box(x-2,y-9,5,3,'#fa6842');dot(x+1,y-7,'#ffdb92')
       }else{
          for(let i=0;i<4;i++)box(x+i*2-4,y-3-floor(3*r()),2,5,r()>.36?'#387f3a':'#7ca933');
          if(s>.679)dot(x-1,y-6,s>.854?'#ff7033':'#fadd66',3)
       }
    }
 }
 function animate(t){
    if(reduced)t=2.399;
    g.clearRect(0,0,W,H);
    if(cache)g.drawImage(cache,0,0);else{
       drawWorld(t);
       if(t>1.42){
          cache=typeof OffscreenCanvas==='function'?new OffscreenCanvas(W,H):document.createElement('canvas');
          cache.width=W;cache.height=H;cache.getContext('2d').drawImage(canvas,0,0)
       }
    }
    if(t>.62){
       g.globalAlpha=smooth((t-.62)*2.42);
       for(const [x,y,h] of vines)if(y>77)moss(x,y,h,t);
       for(const [x,y,k]of foam){
          const s=(t*.619+k)%1;
          box(x-5*s,y+3*s-1,2+4*k,1,'#b8f1cb');
       }
       for(let [x,y,h,l,depth]of falls){
          if(depth<0&&x>W*.5+46)continue;
          const m=smooth((t-.75)*2.99);
          for(let j=0;j<6;j++){
             let f=((t*2.437+l)*1.23+sin(j*4.85+l*13))%1;
             let u=x-j*2-2,v=y+5-j,span=round(m*(h+2));
             box(u,v,2,span,j%2?'#32aebe':'#5bd4d0');
             box(u,v+round(f*max(0,span-5)),2,min(span,3+3*l),'#b2f6de');
             box(u,v+span-1,3,3,j%2?'#cfffe9':'#f6ffe4');
             if(f<.53)dot(u-3,v+span-f*11,'#f6fff4',1+j%2)
          }
       }

    }
    for(let [x,y,phi,s]of stars){
      let a=sin(t*(.788+s)+phi);
      if(a<-.482)continue;
      x+=sin(t*.612+phi)*9;y+=cos(t*s+phi)*5;
      let glow=.711*a+.342;
      g.globalAlpha=max(0,glow*.18);dot(x-2,y-2,'#ffb334',6);
      g.globalAlpha=max(0,min(1,glow));dot(x,y,'#fff197',s>.211?2:3);g.globalAlpha=1
    }
 }
 let start=performance.now();
 function update(){
    if(end)return;
    animate((performance.now()-start)/1000);
    if(!reduced)setTimeout(update,62)
 }
 update();
 return ()=>end=true
}
function vista(canvas){
 const g=canvas.getContext('2d');
 const w=canvas.width,h=canvas.height,{sin,cos,round,floor}=Math;
 let seed=817346;const r=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296};
 const rect=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(floor(x),floor(y),Math.ceil(W),Math.ceil(H))};
 let sky=g.createLinearGradient(0,0,0,h);
 for(let [y,c]of [[0,'#0a1823'],[.39,'#18434d'],[.63,'#428980'],[.73,'#518a72'],[1,'#092e31']])sky.addColorStop(y,c);
 rect(0,0,w,h,sky);
 for(let i=0;i<w*.41;i++){
    let x=r()*w,y=Math.pow(r(),1.43)*h*.528;
    rect(x,y,1,1,r()<.45?'#ffefb2a5':'#b0eee671')
 }
 const mx=w*(w<h?.814:.764),my=h*(w<h?.122:.226),rad=h*.048;
 let moon=g.createRadialGradient(mx,my,1,mx,my,rad*4.47);
 moon.addColorStop(0,'#fff4ab61');moon.addColorStop(1,'#8bf2ab00');rect(0,0,w,h,moon);
 for(let i=-rad;i<rad;i++){
    let d=round(Math.sqrt(Math.max(0,rad*rad-i*i)));
    rect(mx-d,my+i,2*d,1,'#ffe9ac');if(i>0)rect(mx-d,my+i,2*d,1,'#ffd58d')
 }
 for(let j=0;j<16;j++){
    let x=r()*w,y=r()*h*.332+h*.127;
    for(let i=0;i<8;i++)rect(x+5*i,y-r()*6,12+r()*26,1+2*(i%2),'#fffaec17')
 }
 const layers=['#2b6763','#215553','#143f41','#0b3032','#082427','#04171c'];
 for(let k=0;k<6;k++){
    const c=layers[k];
    for(let x=0;x<w;x+=4){
       let d=Math.abs(x/w-.5)*2;
       let base=(.491+.073*k+.179*(1-d*d))*h;
       let y=base+(sin(.026*x+k*1.903)*18+sin(.061*x+k*5.31)*6+sin(.142*x+k*.713)*5+6*r())*(.4+.58*d);
       rect(x,y,4,h-y,c);
       if(r()<.21){
          const a=(7+r()*21+3*k)*(.33+.81*d),b=a*.361;
          rect(x,y-a,2,a+8,c);
          rect(x-b,y-a,2*b,.22*a,c);rect(x-b*.58,y-a-.146*a,1.26*b,.211*a,c);
          rect(x-b*.867,y-a+.079*a,1.68*b,.21*a,c)
       }
    }
 }
 for(let k of [-1,1]){
   let m=k===1?w:0;
   for(let i=0;i<6;i++){
      const x=m-k*(r()*.079*w),l=(.183+r()*.434)*h;
      rect(x,0,2,l,'#061c21');
      for(let j=0;j<l;j+=5+r()*14)rect(x+(r()>.5?-4:2),j,4,4+r()*4,'#082428')
   }
   for(let i=0;i<w*.184;i+=5){
      let x=m-k*i,y=(r()*.06+.161*(1-i/(w*.19)))*h;
      rect(x,0,8,y,'#061c21');if(r()>.76)rect(x,0,2,y+r()*h*.117,'#061c21')
   }
 }
 for(let i=0;i<61;i++)rect(r()*w,h*(.586+.411*r()),1+r()*1.39,1+r(),'#ffc86383')
}
function title(canvas){
 if(english())canvas.width=364;
 const g=canvas.getContext('2d');
 const txt=tr('观鸟模拟器');
 const count=5,unit=36;
 // Quantise the glyphs on a low-resolution grid, then extrude the edges.
 g.fillStyle='#fff';g.font='750 31px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
 g.textAlign='center';g.textBaseline='middle';
 if(english()){
   g.font='900 28px Arial, sans-serif';
   g.fillText(txt.toUpperCase(),canvas.width/2,19,canvas.width-8)
 }else for(let i=0;i<count;i++)g.fillText(txt[i],19+i*unit,18);
 const px=g.getImageData(0,0,canvas.width,canvas.height).data;
 g.clearRect(0,0,canvas.width,canvas.height);
 for(let z=3;z>=0;z--)for(let y=0;y<36;y++)for(let x=0;x<canvas.width;x++){
    let index=4*(y*canvas.width+x);
    if(px[index+3]<122)continue;
    g.fillStyle=z===3?'#071a24':z>1?'#523b2d':z===1?'#a06a3b':y>27?'#ffcf78':y>16?'#ffe9b4':'#fff9d9';
    g.fillRect(x,y+z,1,1)
 }
}
const $=k=>document.getElementById(k);
const node=$('load'),hero=$('grove'),back=$('vista');
let worker=null,drop=null,uri=null,exited=false;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){
   back.height=364;back.width=Math.max(178,Math.min(1176,Math.round(364*innerWidth/Math.max(1,innerHeight))));
   vista(back)
}
function stop(){
   worker?.terminate();worker=null;if(drop){drop();drop=null}
   if(uri)URL.revokeObjectURL(uri);uri=null
}
function local(){
   stop();
   let c=hero.cloneNode(false);hero.replaceWith(c);drop=makeGrove(c,still)
}
try{
   size();addEventListener('resize',size);
   title($('groveTitle'));
   if(!hero.transferControlToOffscreen||!window.Worker)throw 0;
   const code='onmessage=e=>('+makeGrove.toString()+')(e.data.image,e.data.reduced)';
   uri=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
   worker=new Worker(uri);
   worker.onerror=e=>{e.preventDefault();if(!exited)local()};
   let view=hero.transferControlToOffscreen();
   worker.postMessage({image:view,reduced:still},[view])
}catch{try{local()}catch{}}
let value=0;
function step(n,text){
   if(exited)return;
   // Keep a single progress bar even if a range request needs a retry.
   value=Math.min(100,Math.max(value,Math.round(n)));
   $('blocksIn').style.transform='scaleX('+value*.01+')';
   $('blocks').setAttribute('aria-valuenow',value);
   $('loadAction').textContent=text;
   $('loadCount').textContent=value+'%'
}
function finish(){
   if(exited)return;
   step(100,tr('雨林已就绪'));exited=true;
   removeEventListener('resize',size);
   node.classList.add('ready');
   setTimeout(()=>{stop();node.remove();delete window.groveBoot},still?20:453)
}
function fail(text){
   if(exited)return;stop();exited=true;removeEventListener('resize',size);
   node.textContent=text
}
window.groveBoot={step,finish,fail};
step(2,tr('读取世界种子'))
