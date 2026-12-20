import {tr} from './strings.js';
import {places,choose} from './terrain.js';
import {$,api,segment,state} from './ui.js';

const clamp=(a,x,y)=>Math.max(x,Math.min(a,y));
const norm=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const point=(a,b)=>b?{x:(a.x+b.x)*.5,y:(a.y+b.y)*.5}:a;
const N=144, key=(i,j,s)=>s+':'+i+','+j;
const createCanvas=()=>{
  const c=document.createElement('canvas');c.width=c.height=N;return c
};
function terrainRenderer(canvas){
 const g=canvas.getContext('2d',{alpha:false}),cache=new Map();
 let job,worker,schedule=[],fallback=null,serial=null,latest;
 function fail(){
   worker?.terminate();worker=null;
   job=null;fallback=import('./cartographer.js');paint()
 }
 function work(){
   if(job||!schedule.length||state.frame)return;
   const t=job=schedule.shift();
   if(worker)worker.postMessage(t);
   else setTimeout(async()=>receive({data:{key:t.key,pixels:(await fallback).tile(t.i,t.j,t.s,N)}}),1)
 }
 function receive({data}){
   const img=createCanvas();
   img.getContext('2d',{alpha:false}).putImageData(new ImageData(data.pixels,N,N),0,0);
   cache.set(data.key,img);
   if(cache.size>108)cache.delete(cache.keys().next().value);
   job=null;work();paint()
 }
 try{
    worker=new Worker('/static/cartographer.js',{type:'module',name:tr('雨林等高线')});
    worker.onmessage=receive;worker.onerror=fail
 }catch{fail()}
 function show(t,i,j,s,scale){
    const src=cache.get(key(i,j,s));
    if(!src)return false;
    const {x,y,w,h}=t;
    const side=N/scale;
    g.drawImage(src,(t.i-i*scale)*side,(t.j-j*scale)*side,side,side,x,y,w,h);
    return true
 }
 function paint(){
   if(serial||!latest||state.frame)return;
   serial=requestAnimationFrame(()=>{
     serial=null;
     const [cx,cz,scale]=latest;
     const w=canvas.width,h=canvas.height;
     const px=w*.5-cx*scale,py=h*.5-cz*scale;
     const s=2**Math.round(Math.log2(scale)),size=N*scale/s;
     const x0=Math.floor(-px/size),z0=Math.floor(-py/size);
     const tiles=[];
     for(let j=z0;j*size+py<h;j++)for(let i=x0;i*size+px<w;i++){
        const x=Math.round(i*size+px),y=Math.round(j*size+py);
        tiles.push({key:key(i,j,s),i,j,s,n:N,x,y,w:Math.round((i+1)*size+px)-x,h:Math.round((j+1)*size+py)-y,
                    priority:Math.hypot(x+size*.5-w*.5,y+size*.5-h*.5)})
     }
     tiles.sort((a,b)=>a.priority-b.priority);
     schedule=[];
     let ready=0;
     for(const t of tiles){
        const id=t.key,data=cache.get(id);
        if(data){
          cache.delete(id);cache.set(id,data);ready++;g.drawImage(data,t.x,t.y,t.w,t.h);
          continue
        }
        if(job?.key!==id)schedule.push(t);
        // Keep adjacent levels visible while zooming. Request a low-detail
        // parent for the first view before refining the signed child tiles.
        let covered=false;
        for(const k of [2,4,8]){
           const i=Math.floor(t.i/k),j=Math.floor(t.j/k);
           if(show(t,i,j,s/k,k)){covered=true;break}
        }
        if(covered)continue;
        const overview=4,I=Math.floor(t.i/overview),J=Math.floor(t.j/overview);
        const id0=key(I,J,s/overview);
        if(job?.key!==id0&&!schedule.some(v=>v.key===id0))schedule.unshift({key:id0,i:I,j:J,s:s/overview,n:N});
        g.fillStyle='#cfddc2';g.fillRect(t.x,t.y,t.w,t.h);
        for(let y=0;y<2;y++)for(let x=0;x<2;x++){
           const child=cache.get(key(t.i*2+x,t.j*2+y,s*2));
           if(child)g.drawImage(child,t.x+x*t.w/2,t.y+y*t.h/2,t.w/2,t.h/2)
        }
     }
     $('mapWait').hidden=ready>0||cache.size>2;
     canvas.dataset.ready=String(ready===tiles.length);
     work()
   })
 }
 return (cx,cz,scale)=>{latest=[cx,cz,scale];paint()}
}

export function fieldMap(start){
 const chart=$('chart'),atlas=$('atlas'),heat=$('heat'),marker=$('point'),render=terrainRenderer(atlas);
 const ctx=heat.getContext('2d'),key='bird.chosen.'+state.me.id,history='bird.paths.'+state.me.id;
 const pointers=new Map();
 const lobby=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
 let visiting=false;
 function depart(){
    if(!visiting)return;
    visiting=false;++version;clearTimeout(throttle);
    fetch('/api/lobby/leave?tab='+lobby,{method:'POST',keepalive:true,credentials:'same-origin',
       headers:{'X-Bird-Request':'1','X-Bird-User':state.me.id}}).catch(()=>{})
 }
 addEventListener('pagehide',depart);
 addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 let mode='online',sun=0,spot=places[0],scale=1.04,cx,cz,w=0,h=0,dpr=1,notice,drag,throttle,version=0,live=null,enabled=true;
 try{
   const saved=JSON.parse(localStorage.getItem(key));
   if(saved&&[0,1,2,3].includes(saved.sun)){
      sun=saved.sun;
      if(saved.mode==='offline')mode='offline';
      const old=places.find(v=>v.id===saved.id);
      spot=old||choose(+saved.x,+saved.z)||spot;
      if(Number.isFinite(saved.scale))scale=clamp(saved.scale,.5,21);
   }
   enabled=localStorage.getItem(history)!=='off'
 }catch{}
 if(state.disconnected){mode='offline';enabled=false}
 cx=spot.x;cz=spot.z;
 function remember(){
    try{
      localStorage.setItem(key,JSON.stringify({id:spot.id,x:spot.x,z:spot.z,sun,scale,mode}));
      if(!state.disconnected)localStorage.setItem(history,enabled?'on':'off')
    }catch{}
 }
 function announce(text){
    clearTimeout(notice);$('mapStatus').textContent=text;$('mapStatus').hidden=false;
    notice=setTimeout(()=>$('mapStatus').hidden=true,2300)
 }
 const xp=x=>w*.5+(x-cx)*scale,yp=z=>h*.5+(z-cz)*scale;
 function plot(){
    ctx.clearRect(0,0,w,h);
    if(!enabled||!live?.tiles?.length)return;
    const radius=clamp(live.cell*scale*1.88,14,80);
    const marks=[];
    for(const [a,b,visits,now] of live.tiles){
       const x=xp(a),y=yp(b);
       if(x<-radius||y<-radius||x>w+radius||y>h+radius)continue;
       const depth=clamp(Math.log1p(visits)/(3.12+.18*Math.log(live.cell)),0,1);
       const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
       glow.addColorStop(0,'rgba(233,'+Math.round(135-108*depth)+',42,'+(.31+depth*.51)+')');
       glow.addColorStop(.46,'rgba(250,139,35,'+(.29+depth*.26)+')');
       glow.addColorStop(1,'rgba(255,212,42,0)');
       ctx.fillStyle=glow;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
       if(now)marks.push([x,y,now])
    }
    const px=xp(spot.x),py=yp(spot.z),occupied=[];
    for(const [a,b,n] of marks){
       if(a<0||a>w||b<0||b>h)continue;
       let x=a,y=b;
       const block=(x,y)=>Math.abs(x-px)<23&&y>py-39&&y<py+10||
                         occupied.some(([p,q])=>Math.hypot(x-p,y-q)<16);
       if(block(x,y)){
          const dir=px<w-70?1:-1;
          for(const [dx,dy] of [[27,-16],[-27,-16],[25,8],[0,17],[0,-46],[-25,8],[36,-36]]){
             x=clamp(px+dx*dir,10,w-10);y=clamp(py+dy,10,h-10);
             if(!block(x,y))break
          }
          if(Math.hypot(x-a,y-b)>61){x=a;y=b}
          ctx.strokeStyle='#174d6fbf';ctx.lineWidth=1.45;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke()
       }
       occupied.push([x,y]);
       ctx.beginPath();ctx.arc(x,y,n>1?9:4.4,0,2*Math.PI);
       ctx.fillStyle='#17598b';ctx.strokeStyle='#fff';ctx.lineWidth=1.55;ctx.fill();ctx.stroke();
       if(n>1){
          ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='600 10px system-ui';ctx.fillText(n>99?'99':n,x,y+3.5)
       }
    }
 }
 async function refresh(note=false){
   clearTimeout(throttle);
   if(document.hidden||state.frame||state.disconnected||!w)return;
   visiting=true;
   const epoch=++version;
   const radius=clamp(Math.ceil(Math.max(w,h)*.68/scale+12),1,1024);
   try{
      const data=await api('/world?'+new URLSearchParams({x:cx.toFixed(1),z:cz.toFixed(1),radius,heat:+enabled,lobby}));
      if(epoch!==version)return;
      live=data;$('online').textContent=data.online+` ${tr('人在线')}`;document.querySelector('.smallLive').textContent=$('online').textContent;$('population').classList.remove('lost');
      plot();
      if(note&&enabled)announce(data.tiles?.length?tr('暖色为足迹，蓝点为在线玩家'):tr('此处近 7 天暂无活动'))
   }catch{
      if(epoch!==version)return;
      $('online').textContent=tr('暂时离线');document.querySelector('.smallLive').textContent=tr('暂时离线');$('population').classList.add('lost')
   }
 }
 function paint(request=true){
    if(!w||!h)return;
    render(cx,cz,scale*dpr);plot();
    const x=xp(spot.x),y=yp(spot.z);
    marker.hidden=x<0||y<0||x>w||y>h;
    if(!marker.hidden)marker.style.transform='translate3d('+x+'px,'+y+'px,0)';
    $('locate').classList.toggle('offMap',marker.hidden);
    const meters=[1,2,5,10,20,50,100].filter(m=>m*scale<=58).pop()||1;
    $('scaleBar').style.width=meters*scale+'px';
    $('scaleSize').textContent=meters+' m';
    $('xy').value=spot.x.toFixed(1)+' , '+spot.z.toFixed(1)+' m';
    $('zoomIn').disabled=scale>=21;$('zoomOut').disabled=scale<=.5;
    $('density').setAttribute('aria-pressed',String(enabled));
    if(request){clearTimeout(throttle);throttle=setTimeout(()=>refresh(),264)}
 }
 function resize(){
    if(!chart.clientWidth||!chart.clientHeight)return;
    w=chart.clientWidth;h=chart.clientHeight;dpr=Math.max(1.5,Math.min(devicePixelRatio,2));
    for(const c of [atlas,heat]){
       if(c.width!==Math.round(w*dpr))c.width=Math.round(w*dpr);
       if(c.height!==Math.round(h*dpr))c.height=Math.round(h*dpr)
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);paint()
 }
 function select(x,z,recenter=false){
    const next=choose(x,z);
    if(!next){announce(tr('这里地势陡峭，请换个位置'));return false}
    spot=next;
    if(recenter||xp(spot.x)<20||xp(spot.x)>w-25||yp(spot.z)<28||yp(spot.z)>h-17){cx=spot.x;cz=spot.z}
    if(Math.hypot(spot.x-x,spot.z-z)>.82)announce(tr('已移至附近可落脚的位置'));
    remember();paint();return true
 }
 function zoom(k,x=w*.5,y=h*.5){
    const before=scale;scale=clamp(k,.5,21);
    cx+=(x-w/2)*(1/before-1/scale);cz+=(y-h/2)*(1/before-1/scale);
    paint();remember()
 }
 function local(e){
    const b=chart.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}
 }
 function snapshot(shifted){
    const [a,b]=pointers.values();
    drag=a?{shifted,at:point(a,b),dist:b?Math.max(1,norm(a,b)):0,cx,cz,scale}:null
 }
 chart.onpointerdown=e=>{
    if(e.button!==0||pointers.size>=2)return;
    chart.setPointerCapture(e.pointerId);pointers.set(e.pointerId,local(e));
    snapshot(pointers.size>1);chart.classList.add('down')
 };
 chart.onpointermove=e=>{
    if(!pointers.has(e.pointerId)||!drag)return;
    pointers.set(e.pointerId,local(e));const [a,b]=pointers.values(),p=point(a,b);
    if(!b&&!drag.shifted&&norm(drag.at,p)<4)return;
    drag.shifted=true;
    if(b)scale=clamp(drag.scale*norm(a,b)/drag.dist,.5,21);
    cx=drag.cx+(drag.at.x-w*.5)/drag.scale-(p.x-w*.5)/scale;
    cz=drag.cz+(drag.at.y-h*.5)/drag.scale-(p.y-h*.5)/scale;
    paint()
 };
 function release(e){
    if(!pointers.delete(e.pointerId))return;
    if(!drag?.shifted&&e.type==='pointerup'){
       const a=local(e);select(cx+(a.x-w*.5)/scale,cz+(a.y-h*.5)/scale)
    }
    snapshot(true);if(!pointers.size){chart.classList.remove('down');remember()}
 }
 chart.onpointerup=chart.onpointercancel=chart.onlostpointercapture=release;
 chart.addEventListener('wheel',e=>{
   e.preventDefault();const p=local(e);
   zoom(scale*Math.exp(-clamp(e.deltaY*(e.deltaMode===1?14:1),-180,180)*.0037),p.x,p.y)
 },{passive:false});
 chart.onkeydown=e=>{
   const arrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
   if(arrow){
     const d=e.shiftKey?82:22;cx+=d*arrow[0]/scale;cz+=d*arrow[1]/scale;paint()
   }else if(e.key==='Enter'||e.key===' ')select(cx,cz);
   else if(e.key==='+'||e.key==='=')zoom(scale*1.4);
   else if(e.key==='-')zoom(scale/1.4);
   else if(e.key==='Home')$('locate').click();else return;
   e.preventDefault()
 };
 $('locate').onclick=$('readout').onclick=()=>{cx=spot.x;cz=spot.z;paint()};
 $('origin').onclick=()=>{spot=places[0];scale=1.04;$('locate').click();remember()};
 $('randomPoint').onclick=()=>{
   for(let i=0;i<8;i++){
     const x=cx+(Math.random()-.5)*w*.73/scale,z=cz+(Math.random()-.5)*h*.64/scale;
     if(select(x,z))break
   }
 };
 $('zoomIn').onclick=()=>zoom(scale*1.55);$('zoomOut').onclick=()=>zoom(scale/1.55);
 $('density').onclick=()=>{
   enabled=!enabled;remember();paint(false);
   if(!enabled)announce(tr('已隐藏活动热力'));refresh(true)
 };
 const chooseTime=segment($('sunTabs'),v=>{sun=Number(v);remember()});chooseTime(sun);
 const chooseMode=segment($('modeTabs'),v=>{
    if(v===mode)return;
    mode=v;remember();
    announce(v==='online'?tr('可见其他玩家，行走计入热力'):tr('单人游玩，不记录位置'))
 });
 chooseMode(mode);
 $('launch').onclick=()=>{remember();start(spot,sun,mode)};
 // Separate canvas buffer writes from Safari's resize notification pass.
 let sizeFrame=0;
 new ResizeObserver(()=>{
    if(!sizeFrame)sizeFrame=requestAnimationFrame(()=>{sizeFrame=0;resize()})
 }).observe(chart);
 resize();refresh();
 setInterval(()=>{if(!document.hidden&&!state.frame)refresh()},12000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!state.frame)refresh()});
 return {resize,refresh,depart}
}
