import {tr} from '../../static/strings.js';
import * as T from 'three';
import {lighting,rad,clamp,damp,smooth} from './core.js';
import {Owl} from './owl.js';
import {jungle} from './rainforest.js';
import {materials,nearestReach,decodeTile} from './habitat.js';
import {Grass} from './grass.js';
import {Stream} from './stream.js';
import {Atmosphere} from './atmo.js';
import {Walker} from './walk.js';
import {Company} from './presence.js';
import {Quad} from './quad.js';
import {Airspace} from './airspace.js';
import {VideoLink} from './videoLink.js';
import {Gear} from './gear.js';
import {RiverSound} from './riverSound.js';
import {Wildlife} from './wildlife.js';
import {Rainland} from './ranges.js';
import {Telephoto} from './camera.js';
import {Gallery} from './gallery.js';
import {trackPlay} from './usage.js';
import {segment} from '../../static/ui.js';
const libraryOnly=document.body.classList.contains('homeLibrary');
import {Pause} from './pause.js';
import {hasTouchDeck,touchDeck} from './touch.js';
import {registerSpecimens} from './specimens.js';
import {binary} from './core.js';
import {parseSpawn,walkable,nearest} from '../topography.js';
const startPlace=parseSpawn(location.search);
const initialSun=Number(new URLSearchParams(location.search).get('sun'));
const startLight=[0,1,2,3].includes(initialSun)?initialSun:0;
const phase=async(n,label)=>{
  window.fieldPhase?.(n,label);
  await new Promise(ok=>requestAnimationFrame(ok))
};
const el=k=>document.getElementById(k),canvas=el('display'),body=document.body;
async function main(){
 await phase(8,tr('准备光照'));
 const r=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:true});
 const light=lighting(),u=light.u;light.set(startLight,0,true);
 await phase(12,tr('读取岩石与枝叶'));
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.021,116),tex=await materials();
 await phase(28,tr('生成峡谷与溪流'));
 const suns=[[-.71,.86,-.78],[.71,1.15,-.34],[-1,.49,.27],[-.52,.94,-.93]];
 u.sun.value.set(...suns[startLight]).normalize();
 const w=jungle(scene,r,u,tex);
 await phase(39,tr('林间渐醒'));
 const owl=new Owl(w.uniforms);
 for(const [name,p,label] of [['specimens',53,tr('铺开飞羽')],['passage',61,tr('雁群飞越河谷')],['canopy',68,tr('唤醒树冠里的鸟')],['swan',76,tr('天鹅游入浅湾')]]){
    await phase(p,label);
    registerSpecimens(binary(name))
 }
 await phase(82,tr('准备林间水雾'));
 scene.add(owl.root,owl.perch);
 let day=startLight,mist=0,quality=1,radioQuality=1,width,height,held={},p=null,time=0,tick=0,last=0;
 let slot=1,bin=false,thermal=false,fpv=false,wearing=false,elapsed=0,black=0,mag=8,wantMag=8,focused=true;
 let heatMag=2.5,heatGoal=2.5,freeze,deck=null;
 const handheld=!libraryOnly&&hasTouchDeck();
 let pendingSize=false;
 let fps=30,ms=0,count=0,frames=0,adapt=0;
 let hintState='',timer,soft=false,lockTry=false,tap=-1,sideTip=-20;
 function setSun(n=day){
    light.set(n,0,true);
    u.sun.value.set(...suns[n]).normalize();
    owl.u.key.value.set(...[[-.87,.51,.28],[.65,.72,.34],[-.91,.22,-.38],[-.37,.76,.61]][n]).normalize();
 }
 setSun();
 const post=new Atmosphere(r,scene,w),fixed=scene.children.slice();
 const stream=new Stream(scene,w),grass=new Grass(scene,w);
 const sound=new RiverSound(),player=new Walker(w,stream,sound),quad=new Quad();
 await phase(88,tr('装配骨骼与羽毛'));
 const land=new Rainland(scene,w,player,stream),wild=new Wildlife(scene,w,owl,w.seed);
 let company;
 // Bind real collision volumes after the chosen tile has been generated.
 function arrive(mode=0){
    if(company)company.spawn=true;
    const spot=mode===2?{id:'river',x:3.74,z:14,yaw:-2.928,pitch:-.049,zoom:65}:startPlace;
    land.update(spot.x,spot.z);
    if(spot.id==='falls'&&mode!==2){player.reset(0);return}
    const clear=(x,z)=>{
       if(!walkable(x,z))return false;
       const floor=player.floor(x,z);
       if(player.walls.some(([tx,tz,r,h])=>(!h||Math.abs(floor-h)<2)&&Math.hypot(x-tx,z-tz)<r+.52))return false;
       for(let n=0;n<8;n++){
          const a=n*Math.PI/4,b=player.floor(x+.42*Math.cos(a),z+.42*Math.sin(a));
          if(Math.abs(b-floor)>.46)return false;
       }
       return true
    };
    const actual=nearest(spot.x,spot.z,clear,18);
    if(!actual){land.update(0,1.22);player.reset(0);return}
    player.reset(0,{...spot,...actual});
    if(spot.id==='custom')player.openView()
 }
 arrive();
 function makeRoom(others){
    if(fpv||wearing||player.started)return;
    const a=player.yaw,base=player.y;
    const safe=(x,z)=>{
       if(!walkable(x,z)||Math.abs(player.floor(x,z)-base)>.8)return false;
       if(others.some(p=>Math.hypot(x-p[0],z-p[2])<1.28))return false;
       if(player.walls.some(([u,v,r])=>Math.hypot(u-x,v-z)<r+.41))return false;
       return true
    };
    const nearby=nearest(player.x+1.66*Math.cos(a)-2.49*Math.sin(a),player.z+1.66*Math.sin(a)+2.49*Math.cos(a),safe,6);
    if(!nearby)return;
    const front=others[0],yaw=front?Math.atan2(front[0]-nearby.x,nearby.z-front[2]):a;
    const gap=front?Math.hypot(front[0]-nearby.x,front[2]-nearby.z):3;
    const pitch=front?clamp(Math.atan2(front[1]+1.01-player.floor(nearby.x,nearby.z)-1.716,gap),-.42,.12):-.15;
    player.reset(0,{...nearby,yaw,pitch,zoom:65})
 }
 if(wild.wet){wild.wet.stream=stream;wild.wet.flock.sound=sound}
 await phase(92,tr('校准镜头'));
 const air=new Airspace(scene,w,land,stream),gear=new Gear(post.target.texture,u),video=new VideoLink(quad);
 const lens=new Telephoto({renderer:r,scene,world:w,owl,wild,stream,post,sound,cam:camera,stop:stopPointer,notify:ui,resize,show,
   clear:release,timing:()=>time,resetTime,pauseTiles:syncTiles,land,air,grass,fixed,setSun,day:()=>day,tick:()=>tick,heatMag:()=>heatMag});
 function syncTiles(value){
    const hold=value||!!freeze?.active;
    air.freeze(hold);land.far?.freeze?.(hold)
 }
 freeze=new Pause({lens,sound,stop:stopPointer,release,tiles:syncTiles,capture:capturePointer,reset:resetTime,
     lock:locked,ready:()=>!!window.ready&&!wearing&&black<.01,flying:()=>fpv,time:()=>time,
     redraw:()=>{if(fpv)drawFrame(0)} });
 const gallery=new Gallery(lens,freeze);
 post.u.density.value=.706;
 function release(){held={};clearMovement();quad.touch=[null,null];deck?.reset()}
 function resetTime(){last=0;ms=0;count=0;adapt=performance.now()}
 function resize(){
   if(lens.busy||lens.rendering||lens.gallery?.active)return;
   const ratio=lens.aspect(),vw=Math.min(innerWidth,innerHeight*ratio),vh=vw/ratio;
   const scale=fpv?Math.min(1,768/Math.max(vw,vh),Math.sqrt(349920/(vw*vh)))*radioQuality:
    Math.min(handheld?1.65:2,Math.max(1,devicePixelRatio),Math.sqrt((handheld?1080000:3072000)/(vw*vh)))*quality;
   width=Math.max(2,Math.round(vw*scale));height=Math.max(2,Math.round(vh*scale));
   camera.aspect=ratio;camera.near=fpv?.056:lens.open?.038:.021;camera.far=fpv?252:116;
   r.setSize(width,height,false);post.size(width,height,fpv?-1:quality);stream.resize(width,height);
   if(fpv)video.size(width,height);
   if(freeze?.active&&!lens.busy){camera.updateProjectionMatrix();drawFrame(0)}
 }
 resize();addEventListener('resize',resize);
 function show(s,lifetime=2100){
   clearTimeout(timer);const m=document.createElement('span');m.textContent=s;el('toast').replaceChildren(m);
   timer=setTimeout(()=>{m.style.opacity='0'},lifetime)
 }
 function ui(){
   const lock=locked(),id=[lock,slot,bin,thermal,lens.open,wearing,fpv].join('/');
   if(id===hintState)return;hintState=id;
   body.classList.toggle('locked',lock);body.classList.toggle('wearing',wearing);
   body.classList.toggle('fpv',fpv);body.classList.toggle('binocular',bin);
   body.classList.toggle('thermal',thermal);
   w.uniforms.infrared.value=thermal?1:0;
   for(const button of document.querySelectorAll('[data-slot]')){
      const on=Number(button.dataset.slot)===slot;
      button.classList.toggle('active',on);button.setAttribute('aria-pressed',String(on))
   }
   moveTool(slot);
   deck?.sync();
   el('use').textContent=bin||thermal||lens.open?tr('收起'):tr('使用');
   const tips=[['W A S D',tr('行走')],['Shift',tr('跑')],[tr('空格'),tr('跳 / 攀爬')],['C',tr('蹲下')],['1–4',tr('装备')],lock?['Esc',tr('释放鼠标')]:[tr('单击'),tr('环顾')],[tr('右键'),['',tr('举镜'),tr('取景'),tr('戴眼镜'),tr('热成像')][slot]]];
   el('hint').innerHTML=tips.map(([k,label])=>'<span>'+(k?'<kbd>'+k+'</kbd> ':'')+label+'</span>').join('')
 }
 function locked(){return soft||document.pointerLockElement===canvas}
 let hadCapture=false,wantCapture=false,moveX=0,moveY=0;
 function clearMovement(){moveX=moveY=0;quad.clearMouse();p=null}
 function useFallback(){
   if(!lockTry||locked()||!wantCapture)return;
   lockTry=false;soft=true;ui();
   if(!fpv&&!wearing)show(tr('移动鼠标环顾　·　Esc 释放鼠标'),1660)
 }
 function capturePointer(){
   wantCapture=true;
   if(locked()||lockTry)return;
   lockTry=true;
   try{
      if(canvas.requestPointerLock)canvas.requestPointerLock()?.catch(useFallback);
      else useFallback()
   }catch{useFallback()}
 }
 function stopPointer(){
    soft=lockTry=wantCapture=hadCapture=false;
    if(document.pointerLockElement===canvas)document.exitPointerLock?.();
    clearMovement();ui()
 }
 function stow(){
    if(lens.busy)return;
    if(freeze.active)freeze.resume(true);
    const was=fpv||wearing;
    stopPointer();release();
    if(lens.open)lens.toggle(false);
    bin=thermal=false;fpv=false;wearing=false;
    if(was){
       air.exit();black=.99;gear.raised=0;player.update(.0001,{},time,camera);stream.prev.y=1e4;
       post.u.density.value=[.563,1.33,.194][mist];resetTime()
    }
    body.classList.remove('clear');el('toast').replaceChildren();resize();ui()
 }
 function choose(k){
    if(lens.busy||freeze.active||fpv||wearing||k===slot)return;
    if(bin||thermal||lens.open)stow();
    if(air.active&&k!==3)air.exit();
    slot=k;
    if(slot===3)air.start(player.x,player.z);
    ui()
 }
 function use(event){
    if(lens.busy)return;
    sound.start();
    if(fpv||wearing||bin||thermal||lens.open){stow();return}
    if(slot!==3)stopPointer();
    release();body.classList.remove('clear');el('toast').replaceChildren();
    if(slot===1){bin=true;post.u.aimPoint.value.set(.5,.5);mag=wantMag}
    if(slot===2)lens.toggle(true);
    if(slot===4){thermal=true;heatMag=heatGoal;post.u.aimPoint.value.set(.5,.5)}
    if(slot===3){
       wearing=true;elapsed=0;black=0;
       if(event?.pointerType==='mouse'||event?.isTrusted&&matchMedia('(pointer:fine)').matches)capturePointer();
       air.start(player.x,player.z)
    }
    ui()
 }
 function engage(){
    wearing=false;fpv=true;release();quad.begin(camera,w);air.enter(quad.position.x,quad.position.z);
    black=1;post.u.optic.value=0;post.u.density.value=[.317,.712,.119][mist];ui();resize();resetTime()
 }
 function home(mode=0){
    if(lens.busy||fpv||wearing)return;
    stow();arrive(mode);
    if(air.active)air.start(player.x,player.z)
 }
 const tools=el('toolMode');
 for(const b of tools.querySelectorAll('[data-slot]'))b.dataset.tab=b.dataset.slot;
 tools.classList.add('lg-segmented');
 const moveTool=segment(tools,n=>{choose(+n);moveTool(slot)});
 el('use').onclick=use;el('quit').onclick=stow;
 el('impact').onclick=()=>{if(fpv){release();quad.reset()}};
 el('binMinus').onclick=()=>wantMag=clamp(wantMag-1,5,16);
 el('binPlus').onclick=()=>wantMag=clamp(wantMag+1,5,16);
 el('thermalClose').onclick=stow;
 el('heatShot').onclick=()=>lens.fire(false,true);
 el('heatUp').onclick=()=>heatGoal=clamp(heatGoal+.5,1,10);
 el('heatDown').onclick=()=>heatGoal=clamp(heatGoal-.5,1,10);
 const labels=['☀　晨光','☼　晴昼','◒　暮色','☾　月夜'];
 el('light').textContent=tr(labels[day]);
 el('light').onclick=()=>{day=(day+1)%4;el('light').textContent=tr(labels[day]);setSun();w.shadow()};
 const mistLabel=()=>{el('mist').textContent=[tr('薄雾'),tr('浓雾'),tr('晴空')][mist]};
 el('mist').onclick=()=>{mist=(mist+1)%3;mistLabel()};
 addEventListener('birdlanguage',()=>{
    hintState='';ui();mistLabel();
    el('light').textContent=tr(labels[day]);
    if(freeze?.active)el('holdTitle').textContent=fpv?tr('飞行已暂停'):tr('已暂停');
    lens.gallery?.update();
    if(company)company.describe(company.single?tr('离线'):company.online?
        (company.total||1)+' '+tr('人在线'):company.active?tr('重新连接中'):tr('已离线'),!!company.online)
 });
 el('audio').onclick=()=>{sound.toggle();el('audio').classList.toggle('off',sound.muted);show(sound.muted?tr('已静音'):tr('环境声已打开'),1100)};
 el('home').onclick=()=>home();el('river').onclick=()=>home(2);
 el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{show(tr('当前浏览器未允许全屏'))}};
 function toggle(){body.classList.toggle('clear')}
 el('hide').onclick=toggle;
 const map={KeyH:'hide',KeyR:'home',KeyT:'river',KeyL:'light',KeyM:'audio',KeyV:'mist'};
 function press(k){
    held[k]=true;
    if(!fpv&&!wearing&&!lens.open&&k==='Space')player.jump()
 }
 onkeydown=e=>{
    if(e.metaKey||e.altKey||e.ctrlKey)return;
    if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();
    if(lens.busy){lens.enter(e);return}
    if(gallery.key(e)||freeze.key(e))return;
    if(fpv&&e.code==='Space'){if(!e.repeat)freeze.shoot();return}
    if(thermal&&e.code==='Space'){if(!e.repeat)lens.fire(false,true);return}
    if(e.code==='Escape'){
       if(!e.repeat){
          if(fpv||wearing||bin||thermal||lens.open)stow();
          else{body.classList.remove('clear');stopPointer()}
       }
       return
    }
    if(wearing)return;
    if(!fpv){
       if(['Digit1','Digit2','Digit3','Digit4','Numpad1','Numpad2','Numpad3','Numpad4'].includes(e.code)){if(!e.repeat)choose(+e.code.slice(-1));return}
       if(e.code==='KeyQ'){if(!e.repeat){choose(2);use()}return}
       if(lens.enter(e))return;
    }
    if(e.repeat)return;
    if(e.code!=='KeyM')sound.start();
    press(e.code);
    if(fpv){
       if(e.code==='KeyR'){release();quad.reset()}
       if(e.code==='KeyH')toggle();
       if(e.code==='KeyM')el('audio').click();
       return
    }
    if(map[e.code])el(map[e.code]).click()
 };
 onkeyup=e=>held[e.code]=false;
 onblur=()=>{focused=false;release();if(soft)stopPointer()};
 onfocus=()=>{focused=true;last=0};
 document.addEventListener('visibilitychange',()=>{
    last=0;release();if(document.hidden){if(sound.ctx)sound.ctx.suspend().catch(()=>{})}
    else if(sound.ctx&&!freeze.active)sound.start()
 });
 document.addEventListener('pointerdown',e=>{
    if(gallery.active){
       if(!e.target.closest('#gallery,#shutterProgress')||e.button===2){e.preventDefault();e.stopPropagation()}
       return
    }
    if(freeze.active&&e.button!==2&&!e.ctrlKey){
      if(!e.target.closest('#standby,#shutterProgress')){e.preventDefault();e.stopPropagation()}
      return
    }
    if(!e.target.closest('#audio'))sound.start();
    if((e.button===2||e.button===0&&e.ctrlKey)&&!e.target.closest('#shutterProgress')){
       e.preventDefault();e.stopPropagation();
       if(freeze.active&&!fpv){freeze.resume();return}
       use(e)
    }
 },true);
 document.addEventListener('contextmenu',e=>e.preventDefault());
 for(let b of document.querySelectorAll('[data-key]')){
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(b.dataset.key)};
   b.onlostpointercapture=()=>held[b.dataset.key]=false;
 }
 document.addEventListener('pointerlockchange',()=>{
    const was=hadCapture,active=document.pointerLockElement===canvas;
    hadCapture=active;lockTry=false;soft=false;clearMovement();
    if(active&&(!wantCapture||lens.open||freeze.active)){stopPointer();return}
    if(active&&!fpv&&!wearing)show(tr('移动鼠标环顾　·　Esc 释放鼠标'),1500);
    if(!active){
       wantCapture=false;
       if(was&&(fpv||wearing)&&!freeze.active&&!lens.busy&&focused&&!document.hidden){stow();return}
    }
    ui()
 });
 document.addEventListener('pointerlockerror',useFallback);
 function look(dx,dy,touch=false){
    if(wearing||freeze.active||lens.busy||!focused||!Number.isFinite(dx+dy))return;
    if(fpv){if(!touch)quad.moveMouse(dx,dy);return}
    const zoom=clamp(Math.tan((lens.open||thermal||bin?camera.fov:player.zoom)*rad*.5)/.60086,.019,1.26);
    const scale=(touch?-.00392:.00208)*zoom;
    moveX+=dx*scale;moveY+=dy*scale
 }
 function applyLook(dt){
    // Same angular displacement for dragging and captured motion, with a
    // short time-based filter for small trackpad steps.
    let ease=1.-Math.exp(-dt*93);
    player.yaw+=moveX*ease;
    player.pitch=clamp(player.pitch-moveY*ease,-1.477,1.472);
    moveX*=1.-ease;moveY*=1.-ease;
    if(Math.abs(moveX)<1.e-7)moveX=0;
    if(Math.abs(moveY)<1.e-7)moveY=0
 }
 document.addEventListener('mousemove',e=>{
    if(e.sourceCapabilities?.firesTouchEvents||!(locked()||fpv))return;
    if(fpv&&!locked()&&e.target!==canvas)return;
    const x=e.movementX||0,y=e.movementY||0;
    if(Math.abs(x)>Math.max(innerWidth*.67,810)||Math.abs(y)>Math.max(innerHeight*.72,591))return;
    look(x,y)
 });
 canvas.onpointerdown=e=>{
    if(wearing||freeze.active||lens.busy||e.button!==0||p)return;
    if(fpv){
       if(quad.crashed){release();quad.reset()}
       if(e.pointerType==='mouse'&&!locked())capturePointer();
       return
    }
    if(locked())return;
    canvas.setPointerCapture(e.pointerId);p={x:e.clientX,y:e.clientY,id:e.pointerId,motion:0}
 };
 canvas.onpointermove=e=>{
    if(!p||locked()||p.id!==e.pointerId)return;
    let x=e.clientX-p.x,y=e.clientY-p.y;p.motion+=Math.hypot(x,y);
    look(x,y,e.pointerType==='touch');p.x=e.clientX;p.y=e.clientY
 };
 canvas.onpointerup=e=>{
   if(!p||p.id!==e.pointerId)return;
   if(e.pointerType==='touch'&&p.motion<7&&body.classList.contains('clear')){
      if(time-tap<.46){toggle();tap=-1}else tap=time;
   }
   if(lens.open&&p.motion<5){const rect=canvas.getBoundingClientRect();lens.focus((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);p=null;return}
   let capture=p.motion<4&&e.pointerType==='mouse'&&!fpv&&!wearing&&!locked();
   p=null;if(capture)capturePointer()
 };
 canvas.onlostpointercapture=()=>p=null;
 canvas.onwheel=e=>{
    e.preventDefault();if(lens.busy||freeze.active||fpv||wearing)return;
    if(lens.open){lens.wheel(e.deltaY);return}
    if(thermal){heatGoal=clamp(heatGoal*Math.exp(-clamp(e.deltaY,-170,170)*.00184),1,10);return}
    if(bin){wantMag=clamp(wantMag*Math.exp(-clamp(e.deltaY,-170,170)*.00168),5,16);return}
    player.zoom=clamp(player.zoom*Math.exp(e.deltaY*.0015),18,87)
 };
 if(handheld)deck=touchDeck({
   player,quad,freeze,lens,gallery,use,stow,choose,
   enabled:()=>!!window.ready&&!lens.busy&&!freeze.active&&!wearing,
   read:()=>({slot,bin,thermal,fpv,wearing,camera:lens.open,goal:lens.goal,mag:wantMag,heat:heatGoal,fov:player.zoom}),
   zoom:value=>{
      if(lens.open)lens.set(value);
      else if(thermal)heatGoal=value;
      else if(bin)wantMag=value;
      else player.zoom=value
   },
   look:(dx,dy)=>look(1.86*dx,1.86*dy),
   resetDrone:()=>{if(fpv){release();quad.reset();deck?.reset()}}
 });
 ui();
 function drawFrame(dt){
    if(fpv){post.draw(camera,6.5,video.target);video.draw(r,time);company?.draw(r,camera);return}
    post.draw(camera,lens.open||bin?-1:3.28);
    lens.measure();company?.draw(r,camera);
    if(!lens.open&&!bin&&!thermal&&(!body.classList.contains('clear')||wearing))
       gear.draw(r,camera,player,slot,wearing?smooth(.031,.681,elapsed):0,dt,time)
 }
 function animate(now){
  if(lens.busy||freeze.active||document.hidden||fpv&&!focused){last=now;requestAnimationFrame(animate);return}
  if(pendingSize){pendingSize=false;resize()}
  let raw=last?(now-last)/1000:.016,dt=clamp(raw,.0001,.079);last=now;
  // Simulation clock counts microseconds. Freeze and tab suspension consume no ticks.
  tick+=Math.round(dt*1e6);time=tick/1e6;
  if(wearing){
     elapsed+=dt;
     black=smooth(.49,.74,elapsed);
     if(elapsed>=.75&&air.ready)engage()
  }else if(black>0)black=Math.max(0,black-dt*3.28);
  el('curtain').style.opacity=black;
  if(deck){deck.tick(now);held.touchAxes=deck.axes}
  if(fpv){
     quad.step(dt,held,camera);
     air.update(camera.position.x,camera.position.z)
  }else{
     if(!wearing)applyLook(dt);
     player.update(dt,wearing?{}:held,time,camera);
     land.update(camera.position.x,camera.position.z);
     if(air.active)air.plan(player.x,player.z);
     if(!wearing&&!player.mantle&&player.speed<.26&&player.height>1.51&&Math.abs(player.x)<.97&&Math.abs(player.z)<.57&&
       (held.KeyW||held.ArrowUp||deck?.axes.y<-.35)&&time-sideTip>9.2){
         show(matchMedia('(pointer:coarse)').matches?tr('轻点跳 / 攀翻过横枝，或按住蹲下穿过'):tr('空格翻越横枝　·　按住 C 蹲下穿过'),1820);sideTip=time
     }
     lens.apply(camera,dt);
     if(thermal){
        heatMag=damp(heatMag,heatGoal,15.4,dt);
        camera.fov=2*Math.atan(Math.tan(player.fov*rad*.5)/heatMag)/rad;
        const label=heatMag.toFixed(1)+'×';
        if(el('thermalZoom').textContent!==label)el('thermalZoom').textContent=label
     }
     if(bin){
        mag=damp(mag,wantMag,14,dt);
        camera.fov=2*Math.atan(Math.tan(player.fov*rad*.5)/mag)/rad;
        let text=mag.toFixed(1)+' ×';
        if(el('magnify').textContent!==text)el('magnify').textContent=text
     }
  }
  camera.updateProjectionMatrix();camera.updateMatrixWorld();
  grass.update(camera.position,fpv);
  company.step(camera,height,time,dt,slot,bin||thermal||lens.open,fpv,quad);
  u.tTime.value=time;wild.frame(dt,time,camera);wild.prepare(camera,height,time);
  if(wild.main&&(!fpv||wild.main.dist<12&&wild.main.pixels>14))owl.shadowPass(r,scene);
  wild.shadeEagle(r);
  stream.reflect(r,scene,camera,wild.main?.center||owl.root.position,!!wild.main?.open,fpv||quality<.81);
  post.u.density.value=damp(post.u.density.value,(fpv?[.317,.712,.119]:[.563,1.33,.194])[mist],3.6,dt);
  drawFrame(dt);
  sound.update(camera,fpv?quad:null);
  if(frames++===0){window.groveBoot?.finish();window.ready=1;window.fieldReady?.();
    freeze.notePause=trackPlay();
    const adjustment=Math.hypot(player.x-startPlace.x,player.z-startPlace.z);
    if(adjustment>1.1&&startPlace.id==='custom'){
       show(adjustment>12.1?tr('所选位置无法落脚，已回到双瀑溪谷'):`${tr('已避开树木和岩石，距选点')} `+adjustment.toFixed(1)+' m',3200);
    }
    resetTime()}
  ms+=Math.min(raw,.23);count++;
  if(ms>.78||frames===2){
    fps=Math.round(count/ms);ms=0;count=0;
    let a=Math.round(wild.triangles/1000);
    el('stats').textContent='AUTO LOD    '+a+'K TRI\n'+width+' × '+height+'   '+fps+' FPS';
    if(frames>23&&now-adapt>1460&&!wearing){
       let old=fpv?radioQuality:quality;
       if(fpv){
          if(fps<35)radioQuality=Math.max(.75,radioQuality-.125);
          if(fps>54&&radioQuality<1)radioQuality=Math.min(1,radioQuality+.0625)
       }else{
          if(fps<27)quality=Math.max(.64,quality-.095);
          if(fps>51&&quality<1)quality=Math.min(1,quality+.053)
       }
       if((fpv?radioQuality:quality)!==old){pendingSize=true;adapt=now}
    }
  }
  window.health={company:company.stats(),handheld:!!deck,eyeHeight:player.height,fps,lod:owl.lod,tris:owl.triangles,width,height,frames,time,quality:fpv?radioQuality:quality,x:player.x,y:player.y,z:player.z,wet:player.wet,steps:player.stepCount,speed:player.speed,
    yaw:player.yaw,pitch:player.pitch,cam:camera.position.toArray(),fov:camera.fov,far:camera.far,mist,day,lock:locked(),lens:lens.open,mm:lens.mm,shots:lens.stills,found:lens.got.size,tiles:fpv?air.blocks.size:land.chunks.size,birds:wild.birds.length+(wild.wet?.birds.length||0),aloft:wild.birds.filter(b=>b.open>.1).length+(wild.wet?.birds.filter(b=>b.open>.1).length||0),photo:lens.photo?.file,error:lens.error,
    item:slot,bin,mag,fpv,thermal,heatMag,paused:false,busy:false,review:false,wearing,black,dronePos:quad.position.toArray(),velocity:quad.velocity.toArray(),attitude:quad.rot.toArray(),airSpeed:quad.speed,altitude:quad.height,throttle:quad.throttle,signal:quad.strength,crashed:quad.crashed,gamepad:quad.stickConnected,contacts:quad.taps,climbing:!!player.mantle,climbs:player.climbs,grounded:player.grounded,riverWidth:2*nearestReach(camera.position.x,camera.position.z).bw,catchment:nearestReach(camera.position.x,camera.position.z).i};
  requestAnimationFrame(animate)
 }
 const admit=await window.promoteField?.(async(key,data)=>{
   let apply;
   if(['owl','specimens','passage','canopy','swan'].includes(key)){
     let decoded;
     if(typeof DecompressionStream!=='undefined'){
       const inflating=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'));
       decoded=new Uint8Array(await new Response(inflating).arrayBuffer())
     }else{
       window.fieldAssets[key]=data;decoded=binary(key)
     }
     apply=()=>key==='owl'?owl.upgrade(decoded):registerSpecimens(decoded)
   }else apply=await decodeTile(tex,key,data);
   while(lens.rendering)await new Promise(ok=>setTimeout(ok,26));
   apply()
 });
 if(admit===false)return;
 if(libraryOnly){
    window.ready=1;window.health={libraryOnly:true};
    window.groveBoot?.finish();window.fieldReady?.();
    await gallery.open();return
 }
 company=lens.company=new Company(scene,w,post,player,makeRoom,window.singlePlayer);
 await phase(96,tr('绘制第一帧'));
 requestAnimationFrame(animate)
}
requestAnimationFrame(()=>main().catch(err=>{console.error(err);window.fieldFailure(tr('场景载入失败，请检查 WebGL 2 和硬件加速设置。'))}))
