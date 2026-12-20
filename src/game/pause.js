import {tr} from '../../static/strings.js';
// Freezing leaves the rigid body, motors, wildlife and simulation time
// untouched. Only transient inputs are dropped when the pilot lets go.
export class Pause {
 constructor(ctx){
   Object.assign(this,ctx);
   this.active=this.review=false;
   this.plate=document.getElementById('standby');
   this.status=document.getElementById('holdTitle');
   this.button=document.getElementById('takeStill');
   this.lens.storageWarning=(id,failed)=>{
      const text=failed?tr('本次未能保存，请重试'):tr('仅本次有效，请在相册导出');
      if(this.active&&this.lens.photo?.id===id)this.status.textContent=text;
      else this.lens.flash(text,5100);
      this.update()
   };
   document.getElementById('pause').onclick=()=>this.toggle();
   document.getElementById('resume').onclick=()=>this.resume();
   document.getElementById('flightHold').onclick=()=>this.toggle();
   document.getElementById('flightShot').onclick=this.button.onclick=()=>this.shoot();
 }
 update(){
   const l=this.lens;
   if(window.health)Object.assign(window.health,{paused:this.active,review:this.review,
      busy:l.busy,time:this.time(),lock:this.lock(),shots:l.stills,found:l.got.size,photo:l.photo?.file,error:l.error});
 }
 freeze(){
    if(this.active||this.lens.busy||!this.ready())return;
    this.captured=this.lock();
    this.active=true;
    this.notePause?.(true);
    this.review=false;
    this.sound.pause(true);this.tiles(true);this.stop();this.release();
    this.status.textContent=this.flying()?tr('飞行已暂停'):tr('已暂停');
    this.button.hidden=!this.flying();
    document.body.classList.add('paused');
    this.plate.hidden=false;
    this.update()
 }
 resume(exit=false){
   if(!this.active||this.lens.busy)return;
   this.active=this.review=false;
   this.notePause?.(false);
   this.release();this.plate.hidden=true;
   document.body.classList.remove('paused');
   this.sound.pause(false);this.tiles(false);this.reset();
   if(!exit&&this.captured&&matchMedia('(pointer:fine)').matches)this.capture();
   this.update()
 }
 toggle(){if(this.active)this.resume();else this.freeze()}
 shoot(){
   const lens=this.lens;
   if(!this.flying()||!this.ready()||lens.busy)return;
   const ok=lens.fire(true);
   if(this.active)this.status.textContent=ok?tr('已拍摄 · 飞行暂停'):tr('本次未保存 · 飞行暂停');
   this.update()
 }
 key(e){
   if(['KeyP','Pause'].includes(e.code)){
     e.preventDefault();if(!e.repeat)this.toggle();return true
   }
   if(!this.active)return false;
   if(e.code==='Tab'||(e.code==='Enter'&&this.plate.contains(e.target)))return true;
   e.preventDefault();
   if(e.repeat)return true;
   if(e.code==='Space'&&this.flying())this.shoot();
   if(['Escape','Enter','NumpadEnter'].includes(e.code))this.resume();
   return true
 }
}
