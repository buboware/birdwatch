import {tr,exportName} from '../../static/strings.js';
import * as T from 'three';
import {expose} from './exposure.js';
import {Archive,labelShot} from './archive.js';
import {Darkroom} from './darkroom.js';
import {Sensor} from './sensor.js';
import {clamp,rad,damp} from './core.js';
const el=s=>document.getElementById(s);
const repaint=()=>new Promise(resolve=>requestAnimationFrame(resolve));
class Strips{
 constructor(){
    this.src='static/strips.js';
    this.worker=new Worker(this.src);
    this.blocks=[];this.pending=null;
    this.worker.onmessage=e=>{
       let v=e.data;
       if(v.kind==='chunk')this.blocks.push(v.raw);
       if(v.kind==='done'){this.recycled=new Uint8Array(v.raw);this.resolve?.();this.pending=null}
       if(v.kind==='error')this.fail(new Error(v.text))
    };
    this.worker.onerror=e=>this.fail(new Error(e.message||'JPEG encoding failed'))
 }
 fail(err){this.error=err;this.resolve?.();this.pending=null}
 async ready(){if(this.pending)await this.pending;if(this.error)throw this.error}
 send(raw,width,height,fullHeight,index,first,last){
    this.pending=new Promise(ok=>this.resolve=ok);
    this.worker.postMessage({raw:raw.buffer,width,height,fullHeight,index,first,last},[raw.buffer])
 }
 drop(){this.worker.terminate();this.blocks=[]}
}
export class Telephoto {
 constructor(ctx){
    Object.assign(this,ctx);
    this.open=false;this.busy=false;this.abort=false;this.mm=135;this.goal=135;
    this.aim=new T.Vector2(.5,.5);this.afTime=0;this.meters=0;this.photo=null;
    this.frameW=7680;this.frameH=4320;this.rotated=false;
    this.archive=new Archive();this.room=new Darkroom(this);
    this.got=new Set();this.stills=0;this.frozen=null;
    el('mm').oninput=e=>this.set(+e.target.value);
    el('plus').onclick=()=>this.set(this.goal+(this.goal<70?10:35));
    el('minus').onclick=()=>this.set(this.goal-(this.goal<70?10:35));
    el('cancel').onclick=()=>this.cancel();
    el('snap').onclick=()=>this.fire();
 }
 toggle(next=!this.open){
    if(this.busy||this.open===next)return;
    this.stop();this.clear();
    this.open=next;this.afTime=0;
    document.body.classList.remove('clear');document.body.classList.toggle('camera',next);
    this.focus(.5,.5);
    this.resize();this.notify();el('toast').replaceChildren();
    if(next)this.mm=this.goal;
    this.stream.prev.y=1e3;
 }
 set(f){this.goal=clamp(f<50?Math.round(f):Math.round(f/5)*5,17,800);el('mm').value=this.goal}
 wheel(d){this.set(this.goal*Math.exp(-clamp(d,-154,154)*.00131)+Math.sign(-d)*1.997)}
 focus(x,y){
    this.aim.set(clamp(x,.015,.985),clamp(1-y,.015,.985));this.afTime=0;
    this.post.u.aimPoint.value.copy(this.aim);
    const c=el('cross');c.style.left=(this.aim.x*100)+'%';c.style.top=(100-100*this.aim.y)+'%';
    c.classList.remove('sharp')
 }
 aspect(){
    this.rotated=innerWidth<=590&&innerHeight>innerWidth;
    this.frameW=this.rotated?4320:7680;this.frameH=this.rotated?7680:4320;
    el('sensor').textContent=this.rotated?'8K · 4320 × 7680':'8K · 7680 × 4320';
    return this.open?this.frameW/this.frameH:innerWidth/innerHeight
 }
 apply(cam,dt){
    const u=this.post.u;
    if(!this.open){u.optic.value=0;return}
    this.mm=damp(this.mm,this.goal,17.1,dt);
    const label=Math.round(this.mm)+' mm';
    if(el('focal').textContent!==label)el('focal').textContent=label;
    u.optic.value=this.mm;
    cam.fov=2*Math.atan((this.rotated?36:20.25)/2/this.mm)/rad;
    cam.near=.038;
    this.afTime-=dt
 }
 measure(){
    if(!this.open||this.afTime>0)return;
    this.afTime=.34;
    this.meters=this.post.readDepth(this.aim.x,this.aim.y,true);
    el('focusMeters').textContent=this.meters>51?'∞':this.meters.toFixed(2)+' m';
    el('cross').classList.toggle('sharp',this.meters<49)
 }
 enter(e){
    if(this.busy){if(e.code==='Escape')this.cancel();return true}
    if(!this.open)return false;
    if(e.code==='Escape'){this.toggle(false);return true}
    if(['Space','Enter','NumpadEnter'].includes(e.code)){e.preventDefault();if(!e.repeat)this.fire();return true}
    if(['Equal','NumpadAdd','BracketRight'].includes(e.code)){this.set(this.goal+15);return true}
    if(['Minus','NumpadSubtract','BracketLeft'].includes(e.code)){this.set(this.goal-15);return true}
    if(e.code==='KeyX'){this.focus(.5,.5);return true}
    return false
 }
 cancel(){this.abort=true;this.encoder?.fail(new Error('cancel'))}
 status(f,label=tr('渲染 8K 原片')){
   el('bar').value=clamp(f);
   el('status').textContent=label+'　'+Math.floor(100*f)+'%';
   this.progress=f
 }
 async tiles(cam,focus,encoder,W,H){
    const {renderer:r,post}=this;
    // Bands must be whole 8-row JPEG blocks in both orientations.
    // Reserve the full 128-texel aperture plus the footprint of
    // antialiasing and the atmosphere filter on either side of a tile.
    const pad=144,tw=W<H||innerWidth<650?480:960,th=480;
    const A=tw*2+pad*2,B=th*2+pad*2,rows=H/th,cols=W/tw;
    const capture=new Sensor(tw,th,pad);
    const tile=new Uint8Array(tw*th*4);
    let band=new Uint8Array(W*th*4);
    try{
      post.size(A,B,2);post.u.factor.value=2.73;
      let lastUI=0;
      for(let j=0;j<rows;j++){
         for(let i=0;i<cols;i++){
            if(this.abort)throw new Error('cancel');
            const x=i*tw,y=j*th;
            cam.setViewOffset(W*2,H*2,x*2-pad,y*2-pad,A,B);
            post.u.crop.value.set((x*2-pad)/(2*W),1.-(2*(y+th)+pad)/(H*2),A/(W*2),B/(H*2));
            post.draw(cam,focus,capture.sensor);
            capture.read(r,tile);
            for(let row=0;row<th;row++){
               const offset=(th-1-row)*tw*4;
               band.set(tile.subarray(offset,offset+tw*4),(row*W+x)*4)
            }
            if(performance.now()-lastUI>60||i===cols-1){
               this.status(.014+.932*((j*cols+i+1)/(rows*cols)));
               await repaint();lastUI=performance.now()
            }
         }
         await encoder.ready();
         if(this.abort)throw new Error('cancel');
         let next=encoder.recycled;encoder.recycled=null;
         encoder.send(band,W,th,H,j,j===0,j===rows-1);
         if(j<rows-1)band=next||new Uint8Array(W*th*4);
      }
      this.status(.96,tr('写入 JPEG'));await encoder.ready();
      const shot=new Blob(encoder.blocks,{type:'image/jpeg'});
      if(shot.size<10000)throw new Error(tr('空照片'));
      return shot
    }finally{r.setRenderTarget(null);cam.clearViewOffset();capture.dispose()}
 }
 flash(text,ms=1150){
    const msg=el('shotFlag');msg.textContent=text;
    clearTimeout(this.flagTimer);msg.classList.add('lit');
    this.flagTimer=setTimeout(()=>msg.classList.remove('lit'),ms)
 }
 fire(flight=false,thermal=false){
   if(this.busy||this.rendering||this.gallery?.active||!window.ready||(!flight&&!thermal&&(!this.open||!Number.isFinite(this.cam.fov)||this.cam.fov>94||Math.abs(this.cam.fov-2*Math.atan((this.rotated?36:20.25)/2/this.mm)/rad)>.1)))return false;
   if(flight&&!this.world.aerial||thermal&&this.world.uniforms.infrared.value<.5)return false;
   const start=performance.now();
   this.error=null;
   try{
      // This event only snapshots CPU numbers. Do not touch WebGL, read
      // depth/pixels, stop input, resize targets, or wait for persistence.
      let frame=this.cam;
      if(flight||thermal){
         frame=frame.clone();
         const ratio=this.frameW/this.frameH,tangent=Math.tan(frame.fov*rad*.5)*Math.max(1,frame.aspect/ratio);
         frame.aspect=ratio;frame.fov=2*Math.atan(tangent)/rad
      }
      const snapshot=expose(this,frame,flight?6.5:thermal?3.28:-1,flight);
      snapshot.thermal=thermal;
      if(thermal){snapshot.mag=this.heatMag();snapshot.mm=0}
      const raw=labelShot(snapshot);
      this.frozen=raw.tick/1e6;
      const photo=this.photo={id:raw.id,file:raw.file,width:raw.width,height:raw.height,tick:raw.tick,
          flight,thermal,mm:raw.mm,storage:'pending'};
      this.stills++;
      this.pending=this.archive.enqueue(raw).then(({shot,backend})=>{
         photo.bytes=shot.bytes;photo.storage=backend;
         if(this.photo===photo)this.lastShot=shot;
         this.gallery?.update();
         if(backend==='memory')this.storageWarning?.(raw.id,false);
         return shot
      }).catch(err=>{
         this.error=String(err);photo.storage='failed';this.storageWarning?.(raw.id,true);return null
      });
      photo.elapsed=(performance.now()-start)/1000;
      const saved=document.body.classList.contains('handheld')?tr('已存入相册'):import.meta.itch?tr('已拍摄　·　B 查看相册'):tr('已拍摄　·　B 查看或发布');
      if(flight||thermal){
         this.flash(saved)
      }else{
         this.sound.burst(2011,.21,.092,0,376);this.sound.burst(867,.164,.081,.083,266);
         this.show(saved,1800);
         el('snap').animate?.([{opacity:.24,transform:'scale(.87)'},{opacity:1,transform:'scale(1)'}],{duration:210})
      }
      return true
   }catch(err){
      this.error=String(err);console.error(err);
      this.flash(tr('本次拍摄未保存，请重试'),3400);
      return false
   }
 }
 async exportShot(shot=this.lastShot,preview=''){
   if(this.busy||this.rendering||!shot)return false;
   this.busy=true;this.pauseTiles?.(true);this.abort=false;this.error=null;this.clear();this.stop();
   const start=performance.now();
   let ok=false;
   try{
      this.status(0,tr('重建快门现场'));
      el('proof').hidden=!preview;if(preview)el('proof').src=preview;
      document.body.classList.add('busy');el('shutterProgress').classList.add('active');
      await repaint();await repaint();
      await window.requireFull?.(()=>this.abort,p=>this.status(p,tr('载入高清模型')));
      const blob=await this.room.render(shot,'sensor',()=>this.abort,(frame,focus)=>{
         this.encoder=new Strips();
         return this.tiles(frame,focus,this.encoder,shot.width,shot.height)
      });
      if(this.abort)throw Error('cancel');
      const href=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=href;link.download=exportName(shot.file);
      document.body.appendChild(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(href),30000);
      this.exported={file:shot.file,id:shot.id,bytes:blob.size,elapsed:(performance.now()-start)/1000};
      this.status(1,tr('原片就绪'));ok=true
   }catch(err){
      if(!this.abort){console.error(err);this.error=String(err)}
   }finally{
      this.encoder?.drop();this.encoder=null;
      document.body.classList.remove('busy');el('shutterProgress').classList.remove('active');
      el('proof').removeAttribute('src');
      if(!this.gallery?.active)this.room.clear();
      this.busy=false;this.pauseTiles?.(false);this.resetTime();this.resize();this.afTime=0
   }
   return ok
 }
}
