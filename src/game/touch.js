import {tr,english} from '../../static/strings.js';
// A dedicated coarse-pointer surface. Commands share the same camera,
// audio, physics, pause and album objects as the keyboard bindings.
import {clamp,smooth} from './math.js';
import {icon} from '../../static/icons.js';
const el=id=>document.getElementById(id);
export function hasTouchDeck(){
  return navigator.maxTouchPoints>0&&
     (matchMedia('(pointer: coarse)').matches||
        matchMedia('(hover: none)').matches&&Math.min(innerHeight,innerWidth)<950)
}
const pen=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const glyph={
 jump:pen('M5 11l7-7 7 7M12 4v13M4 21h16'),
 duck:pen('M15 6a2.3 2.3 0 1 1 4.6 0 2.3 2.3 0 1 1-4.6 0M12 9l-5 5 7 1 3 5M12 9l3 3h5M7 14l-3 4h7'),
 menu:pen('M3 8h4m4 0h10M3 16h10m4 0h4M7 5v6m10 2v6'),
 album:pen('M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM6 3h12M4 17l5-5 4 4 3-3 5 5M15 10h.1'),
 pause:pen('M8 5v14M16 5v14'),
 exit:pen('M10 4H5v16h5M9 12h12m-5-5 5 5-5 5'),
 back:pen('M20 12H4m7-7-7 7 7 7'),
 expand:pen('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'),
 wave:pen('M2 8q2.5-3 5 0t5 0t5 0t5 0M2 14q2.5-3 5 0t5 0t5 0t5 0M2 20q2.5-3 5 0t5 0t5 0t5 0'),
 mist:pen('M5 7h13m-16 5h13m-9 5h16')
};
const svg=k=>glyph[k]||icon(k);
const toolNames=['望远镜','长焦相机','穿越机','热成像仪'];
const devices=['bin','lens','radio','ir'];
const button=(id,sym,title,style='')=>'<button type="button" class="'+style+'" id="touch-'+id+'" aria-label="'+title+'" title="'+title+'">'+sym+'</button>';
const stick=(id,label)=>'<div id="touch-'+id+'" class="joy" role="group" aria-label="'+label+'">'+
    '<div class="joyTrack"><i></i><i></i><i></i><i></i><b class="nub"></b></div><span>'+label+'</span></div>';
const menuItems=()=>[['home','target',tr('归位')],['river','wave',tr('河畔')],['light','sun',tr('光照')],['mist','mist',tr('雾气')],
  ['audio','volume',tr('环境声')],['full','expand',tr('全屏')],['hide','eye',tr('净屏')],['exit','exit',tr('返回大厅')]];
const view=key=>el('touch-'+key);
function markup(){
  const tools=devices.map((k,i)=>button('tool'+(i+1),el(k).querySelector('svg').outerHTML+
       '<span>'+tr(toolNames[i])+'</span>',tr(toolNames[i]),'item')).join('');
  return '<div class="touchBar">'+
    `<div class="touchGroup pocket" role="group" aria-label="${tr('选择装备')}">`+tools+'</div>'+
    '<div class="touchGroup switches">'+button('album',svg('album')+'<i></i>',tr('相册'))+
      button('pause',svg('pause'),tr('暂停'))+button('menu',svg('menu'),tr('更多操作'))+'</div></div>'+
    '<div id="touch-panel" hidden>'+menuItems().map(([key,s,t])=>button('menu-'+key,svg(s)+'<span>'+t+'</span>',t)).join('')+'</div>'+
    '<div id="touch-note"><span id="touch-status"></span><button id="touch-quality" hidden></button></div>'+
    stick('move',tr('移动'))+stick('attitude',tr('俯仰 · 横滚'))+
    '<div class="onFoot">'+button('jump',svg('jump')+`<span>${tr('跳 / 攀')}</span>`,tr('跳跃或攀爬'),'key')+
      button('duck',svg('duck')+`<span>${tr('蹲下')}</span>`,tr('蹲下'),'key')+button('use','',tr('使用装备'),'mainKey')+'</div>'+
    '<div id="touch-optic">'+button('out',svg('minus'),tr('缩小'))+
      `<div><output id="touch-focal" for="touch-zoom"></output><input type="range" id="touch-zoom" min="0" max="1000" step="1" aria-label="${tr('变焦')}"></div>`+
       button('in',svg('plus'),tr('放大'))+'</div>'+
    '<div class="inUse">'+button('stow',svg('back')+`<span>${tr('收起')}</span>`,tr('收起装备'),'key')+
       button('shutter','<i></i>',tr('拍照并收入相册'),'expose')+
       button('reset',svg('reset')+`<span>${tr('重置')}</span>`,tr('重置穿越机'),'key')+'</div>'+
    button('restore',svg('menu'),tr('恢复界面'))
}
// Preserve each finger's identity through simultaneous moves, a cancelled
// OS gesture, a resize or a pause. Secondary touch points do not generate
// click events consistently across browsers.
function bindButton(b,action){
  let held=-1;
  function reset(){held=-1;b.classList.remove('pressed')}
  b.addEventListener('pointerdown',e=>{
    if(e.button||b.disabled||held!==-1)return;
    e.preventDefault();held=e.pointerId;b.setPointerCapture(held);b.classList.add('pressed')
  });
  b.addEventListener('pointerup',e=>{
    if(held!==e.pointerId)return;
    e.preventDefault();reset();
    const r=b.getBoundingClientRect(),tol=12;
    if(e.clientX>=r.left-tol&&e.clientX<=r.right+tol&&e.clientY>=r.top-tol&&e.clientY<=r.bottom+tol)action(e)
  });
  b.addEventListener('lostpointercapture',e=>{if(e.pointerId===held)reset()});
  b.addEventListener('pointercancel',e=>{if(e.pointerId===held)reset()});
  b.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType&&!b.disabled)action(e)})
}
const roundAxis=(x,y)=>{
   const d=Math.hypot(x,y);
   if(d<.072)return [0,0];
   const a=clamp((d-.072)/.928)/d;
   return [x*a,y*a]
};
function stickControl(id,index,ctx){
 const hit=view(id),nub=hit.querySelector('.nub');
 let owner=-1,originX=0,originY=0,radius=46,thrust=0;
 const set=(x,y)=>{
    nub.style.transform='translate3d('+(x*radius).toFixed(2)+'px,'+(y*radius).toFixed(2)+'px,0)'
 };
 function write(x,y,active){
    const {fpv}=ctx.read();
    if(fpv){
        // The yaw axis springs to center. Throttle retains its last position.
        const keep=index===0;
        const [a,b]=keep?[Math.sign(x)*clamp((Math.abs(x)-.072)/.928),clamp(y,-1,1)]:roundAxis(x,y);
        ctx.quad.touch[index]=active?{x:a,y:b}:null;
        if(keep&&active)ctx.quad.throttle=clamp((1-b)*.5);
        set(a,keep?1-2*ctx.quad.throttle:b)
    }else if(!index){
        const [a,b]=roundAxis(x,y);
        ctx.axes.x=a;ctx.axes.y=b;
        hit.classList.toggle('running',b<-.53&&Math.hypot(a,b)>.84);
        set(a,b)
    }else set(0,0)
 }
 function finish(e){
    if(e&&e.pointerId!==owner)return;
    owner=-1;hit.classList.remove('active','running');write(0,0,false)
 }
 function move(e){
    if(e.pointerId!==owner)return;
    e.preventDefault();
    write((e.clientX-originX)/radius,(e.clientY-originY)/radius+thrust,true)
 }
 hit.onpointerdown=e=>{
   if(e.button||owner!==-1||!ctx.enabled())return;
   e.preventDefault();
   const r=hit.querySelector('.joyTrack').getBoundingClientRect();
   radius=r.width*.351;
   const flight=ctx.read().fpv;
   owner=e.pointerId;
   // Take the resting position as the first sample so a new touch never
   // jumps to an unintended throttle or an extreme body rate.
   thrust=flight&&!index?1-2*ctx.quad.throttle:0;
   originX=e.clientX;originY=e.clientY;
   if(!flight){
      const ox=r.left+r.width*.5,oy=r.top+r.height*.5;
      originX=ox+clamp(e.clientX-ox,-10,10);originY=oy+clamp(e.clientY-oy,-10,10)
   }
   hit.setPointerCapture(owner);hit.classList.add('active');move(e)
 };
 hit.onpointermove=move;
 hit.onlostpointercapture=hit.onpointercancel=hit.onpointerup=finish;
 return finish
}

export function touchDeck(ctx){
 const body=document.body,root=document.createElement('div');
 body.classList.add('handheld');root.id='touchDeck';root.innerHTML=markup();body.append(root);
 const axes=ctx.axes={x:0,y:0,duck:false};
 const act=(id,fn)=>bindButton(view(id),fn);
 const panel=view('panel'),menu=view('menu');
 const move=stickControl('move',0,ctx),attitude=stickControl('attitude',1,ctx);
 const fingers=new Map();
 let zoomAt=0,span=0,mode='',stamp=-1e4,duckTime=0,wasLow=false,duckOwner=-1;
 const down=view('duck');
 function duck(on){
    axes.duck=on;down.setAttribute('aria-pressed',String(on));
    down.lastElementChild.textContent=on?tr('站起'):tr('蹲下')
 }
 function showMenu(open){
    panel.hidden=!open;menu.setAttribute('aria-expanded',String(open));
    if(!open)return;
    move();attitude();
    view('menu-light').lastElementChild.textContent=el('light').textContent.slice(1).trim();
    view('menu-mist').lastElementChild.textContent=el('mist').textContent;
    view('menu-audio').lastElementChild.textContent=el('audio').classList.contains('off')?tr('开声音'):tr('关声音');
    view('menu-full').lastElementChild.textContent=document.fullscreenElement?tr('退出全屏'):tr('全屏');
    view('menu-full').hidden=!document.fullscreenEnabled
 }
 function reset(){
    axes.x=axes.y=0;duckOwner=-1;duck(false);
    fingers.clear();span=0;move();attitude();showMenu(false)
 }
 const readZoom=()=>{
    const s=ctx.read();
    return s.camera?[17,800,s.goal]:s.thermal?[1,10,s.heat]:s.bin?[5,16,s.mag]:[18,87,s.fov]
 };
 const zoomTo=value=>{
    const [lo,hi]=readZoom();
    ctx.zoom(clamp(value,lo,hi));updateZoom()
 };
 const slider=view('zoom');
 function updateZoom(){
    const [lo,hi,n]=readZoom();
    slider.value=Math.round(1000*Math.log(n/lo)/Math.log(hi/lo));
    const label=ctx.read().camera?Math.round(n)+' mm':n.toFixed(1)+'×';
    view('focal').textContent=label;slider.setAttribute('aria-valuetext',label);
    view('in').disabled=n>=hi;view('out').disabled=n<=lo
 }
 slider.oninput=()=>{
    const [lo,hi]=readZoom();zoomTo(lo*(hi/lo)**(+slider.value*.001))
 };
 function bump(sign){
    const s=ctx.read(),n=readZoom()[2];
    zoomTo(s.camera?n+sign*Math.max(5,n*.158):n+sign*(s.thermal?.5:1))
 }
 act('in',()=>bump(1));act('out',()=>bump(-1));
 for(let i=1;i<=4;i++)act('tool'+i,()=>{
    if(!ctx.enabled())return;
    showMenu(false);
    if(i===ctx.read().slot)ctx.use();else ctx.choose(i)
 });
 act('use',()=>ctx.use());act('stow',()=>ctx.stow());
 act('reset',()=>ctx.resetDrone());
 act('shutter',()=>{
    const s=ctx.read();
    if(s.fpv)ctx.freeze.shoot();
    else if(s.thermal||s.camera)ctx.lens.fire(false,s.thermal);
 });
 act('pause',()=>ctx.freeze.toggle());
 act('album',()=>ctx.gallery.open());
 act('menu',()=>showMenu(panel.hidden));
 act('quality',()=>el('detailMeter').click());
 act('restore',()=>{body.classList.remove('clear');reset()});
 for(const [name] of menuItems())act('menu-'+name,()=>{
    if(name==='exit'){window.fieldExit?.();return}
    if(name==='hide')reset();
    el(name).click();showMenu(!['home','river','hide','full'].includes(name))
 });
 document.addEventListener('pointerdown',e=>{
    if(!panel.hidden&&!panel.contains(e.target)&&!menu.contains(e.target))showMenu(false)
 },true);
 // A tap toggles crouch. Holding it works like the desktop crouch key.
 down.onpointerdown=e=>{
    if(e.button||duckOwner!==-1||!ctx.enabled())return;
    duckOwner=e.pointerId;e.preventDefault();down.setPointerCapture(duckOwner);
    duckTime=performance.now();wasLow=axes.duck;duck(true)
 };
 down.onpointerup=e=>{
    if(e.pointerId!==duckOwner)return;
    duckOwner=-1;duck(performance.now()-duckTime<335&&!wasLow)
 };
 down.onpointercancel=down.onlostpointercapture=e=>{
    if(e.pointerId===duckOwner){duckOwner=-1;duck(false)}
 };
 down.onclick=e=>{if(!e.detail&&!e.pointerType)duck(!axes.duck)};
 const jump=()=>{if(ctx.enabled()){duck(false);ctx.player.jump()}};
 view('jump').onpointerdown=e=>{if(!e.button){e.preventDefault();jump()}};
 view('jump').onclick=e=>{if(!e.detail&&!e.pointerType)jump()};
 // Capture only fingers touching the world. A thumb on the walk stick
 // never becomes the second half of a pinch or a tap-to-focus gesture.
 const screen=el('display');
 function capture(type,fn){
    screen.addEventListener(type,e=>{
       if(e.pointerType!=='touch'||ctx.read().fpv)return;
       e.preventDefault();e.stopImmediatePropagation();fn(e)
    },{capture:true,passive:false})
 }
 const distance=()=>{
    const [a,b]=fingers.values();return Math.max(16,Math.hypot(a.x-b.x,a.y-b.y))
 };
 capture('pointerdown',e=>{
    if(!ctx.enabled()||fingers.size>=2)return;
    screen.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,d:0,t:performance.now()});
    if(fingers.size===2){
       for(const a of fingers.values())a.d=1e3;
       span=distance();zoomAt=readZoom()[2]
    }
 });
 capture('pointermove',e=>{
    const p=fingers.get(e.pointerId);if(!p||!ctx.enabled())return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;p.d+=Math.hypot(dx,dy);
    if(fingers.size===2){
       const ratio=distance()/span,s=ctx.read();
       zoomTo(zoomAt*(s.bin||s.thermal||s.camera?ratio:1/ratio))
    }else if(p.d>3){
       const gain=clamp(492/Math.min(innerWidth,innerHeight),.63,1.47);
       ctx.look(dx*gain,dy*gain)
    }
 });
 capture('pointerup',e=>{
    const p=fingers.get(e.pointerId);
    fingers.delete(e.pointerId);
    if(!p||p.d>=7||performance.now()-p.t>450)return;
    if(body.classList.contains('clear')){body.classList.remove('clear');return}
    if(ctx.lens.open){
       const r=screen.getBoundingClientRect();
       ctx.lens.focus((p.x-r.left)/r.width,(p.y-r.top)/r.height)
    }
 });
 for(const event of ['pointercancel','lostpointercapture'])capture(event,e=>fingers.delete(e.pointerId));
 // Change only the labels. Replacing the active controls would discard
 // pointer capture, touch identities and the stored stick positions.
 addEventListener('birdlanguage',()=>{
    const fresh=document.createElement('div');fresh.innerHTML=markup();
    for(const template of fresh.querySelectorAll('[id]')){
       const target=el(template.id);if(!target)continue;
       for(const attr of ['aria-label','title']){
          if(template.hasAttribute(attr))target.setAttribute(attr,template.getAttribute(attr))
       }
       const a=template.querySelector(':scope > span'),b=target.querySelector(':scope > span');
       if(a&&b)b.textContent=a.textContent
    }
    mode='';sync()
 });
 function sync(){
   const s=ctx.read(),active=s.bin||s.thermal||s.camera;
   const key=[s.slot,s.fpv,active,s.wearing,english()].join('/');
   if(key===mode)return;
   mode=key;reset();
   root.dataset.mode=s.fpv?'flight':s.camera?'camera':s.thermal?'heat':s.bin?'glass':'walk';
   view('move').lastElementChild.textContent=s.fpv?tr('油门 · 偏航'):tr('移动');
   for(let i=1;i<=4;i++)view('tool'+i).setAttribute('aria-pressed',String(i===s.slot));
   const main=view('use');
   main.innerHTML=el(devices[s.slot-1]).querySelector('svg').outerHTML+`<span>${tr('使用')}</span>`;
   main.title=tr('使用')+(english()?' ':'')+tr(toolNames[s.slot-1]);
   main.setAttribute('aria-label',main.title);
   view('stow').lastElementChild.textContent=s.fpv?tr('退出'):tr('收起');
   view('stow').setAttribute('aria-label',s.fpv?tr('退出穿越机'):tr('收起装备'));
   if(active)updateZoom();
   stamp=-1e4
 }
 function tick(now){
    if(now-stamp<230)return;stamp=now;
    const status=el('fieldMode');
    if(view('status').textContent!==status.textContent)view('status').textContent=status.textContent;
    view('status').classList.toggle('live',status.classList.contains('live'));
    const detail=el('detailMeter'),hint=view('quality');
    if(hint.hidden!==detail.hidden)hint.hidden=detail.hidden;
    if(!hint.hidden){
       if(hint.textContent!==detail.textContent)hint.textContent=detail.textContent;
       if(hint.disabled!==detail.disabled)hint.disabled=detail.disabled
    }
    view('album').classList.toggle('filled',ctx.lens.stills>0)
 }
 addEventListener('orientationchange',reset);
 addEventListener('resize',reset);
 sync();tick(performance.now());
 return {axes,sync,reset,tick}
}
