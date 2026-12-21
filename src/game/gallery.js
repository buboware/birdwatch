import {postPhoto} from './itch-account.js';
import {tr,english,countLabel,subjectLabel,locale} from '../../static/strings.js';
const el=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const nextPaint=()=>new Promise(ok=>requestAnimationFrame(ok));
const pageSize=4;
const tip=()=>import.meta.itch?tr('已保存在此浏览器中。请导出想长期保留的照片。'):tr('仅保存在本机浏览器。选择「发布作品」后，其他人才能在排行榜看到这张照片。');
function label(shot){
 const d=new Date(shot.when||0),m=pad(d.getMonth()+1),day=pad(d.getDate());
 return {format:shot.flight?tr('FPV 穿越机'):shot.thermal?`${tr('热成像')} `+shot.mag.toFixed(1)+'×':(shot.mm<35?`${tr('广角')} `:shot.mm<70?`${tr('标准')} `:`${tr('长焦')} `)+shot.mm+' mm',date:english()?d.toLocaleDateString(locale(),{year:'numeric',month:'short',day:'numeric'}):d.getFullYear()+'.'+m+'.'+day,
   time:pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())}
}
class Cache extends Map{
 set(k,v){while(this.size>=8)this.delete(this.keys().next().value);return super.set(k,v)}
}
export class Gallery{
 constructor(lens,freeze){
   this.l=lens;this.freeze=freeze;lens.gallery=this;
   this.active=this.closing=this.exporting=false;this.serial=0;
   this.job=Promise.resolve();this.panel=el('gallery');
   this.home=document.body.classList.contains('homeLibrary');
   if(this.home){
      el('returnLive').title=el('returnLive').ariaLabel=tr('返回首页');
      el('returnLive').innerHTML=`<svg viewBox="0 0 24 24"><path d="m10 5-7 7 7 7M3 12h17"/></svg>${tr('返回首页')}`
   }
   this.proofs=new Cache();this.thumbs=new Cache();this.names=new Map();
   for(const button of ['openAlbum','holdAlbum','resave','heatAlbum'])el(button).onclick=()=>this.open();
   el('returnLive').onclick=()=>this.close();
   el('newer').onclick=()=>this.select(this.pos-1);
   el('older').onclick=()=>this.select(this.pos+1);
   el('prevSheet').onclick=()=>this.select(this.offset-pageSize);
   el('nextSheet').onclick=()=>this.select(this.offset+pageSize);
   el('export8').onclick=()=>this.save();
   el('publish').onclick=()=>this.publish();
   addEventListener('message',e=>{
      if(e.source!==window.parent||e.origin!==location.origin||!this.current||e.data?.shot!==this.current.id)return;
      if(e.data.type==='field:posted'){
         this.published=e.data.id;
         el('publish').textContent=this.published?tr('查看作品'):tr('发布作品')
      }
   });
   const refreshed=()=>{
      this.proofs.clear();this.thumbs.clear();
      if(this.active&&!this.closing&&!this.exporting&&this.pos>=0){
         const pos=this.pos;this.pos=-1;this.select(pos)
      }
   };
   addEventListener('field:detail',refreshed);
   addEventListener('field:limited',()=>{
      if(this.active&&!this.exporting){
         el('albumTip').textContent=tr('高清素材暂时无法载入，快门记录已保留。联网后可重试。');
         this.availability()
      }
   });
   addEventListener('online',()=>this.availability());
   addEventListener('offline',()=>this.availability());
   window.preparePublication=async (id,cancelled)=>{
      const dropped=()=>!this.active||this.closing||cancelled();
      await window.requireFull?.(dropped,()=>{});
      // The high-detail event re-selects the same negative before resolving.
      await this.job;
      if(dropped()||this.current?.id!==id||this.loading||el('print').hidden)throw Error(tr('照片状态已改变'));
      return {jpeg:el('print').src,subject:this.current.title.slice(0,100)}
   };
   lens.archive.ready.then(()=>this.update());
 }
 update(){
   const total=this.l.archive.total;
   el('shotCount').textContent=countLabel(total,'张');
   el('total').textContent=el('scopeCount').textContent=countLabel(total,'张');
   el('openAlbum').title=`${tr('B · 查看我的相册，已收录')} `+countLabel(total,'张');
   el('resave').querySelector('span').textContent=tr('相册')+(total?'  '+total:'')
 }
 key(e){
   if(e.code==='KeyB'){
      e.preventDefault();if(!e.repeat)(this.active?this.close():this.open());return true
   }
   if(!this.active)return false;
   if(e.code==='Tab'){
      const buttons=[...this.panel.querySelectorAll('button:not(:disabled)')].filter(b=>b.offsetWidth);
      const i=buttons.indexOf(document.activeElement);
      e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus();return true
   }
   if((e.code==='Space'||e.code==='Enter')&&e.target.closest?.('button')&&this.panel.contains(e.target))return true;
   e.preventDefault();
   if(e.code==='Escape'){this.close();return true}
   if(!e.repeat&&this.ids?.length){
      if(e.code==='ArrowLeft'||e.code==='ArrowUp')this.select(this.pos-1);
      if(e.code==='ArrowRight'||e.code==='ArrowDown')this.select(this.pos+1)
   }
   return true
 }
 async open(){
   if(this.active||this.l.busy||this.closing||!this.freeze.ready())return;
   this.alreadyPaused=this.freeze.active;
   if(!this.alreadyPaused)this.freeze.freeze();
   if(!this.freeze.active)return;
   this.active=true;this.ids=[];this.current=null;this.fill=null;this.pos=-1;this.loading=false;
   const token=++this.serial;
   this.panel.hidden=false;document.body.classList.add('viewing');
   el('blankPage').hidden=el('albumGrid').hidden=true;
   el('albumTip').textContent=tr('正在打开相册…');el('returnLive').focus({preventScroll:true});
   try{
      const ids=await this.l.archive.ids();if(token!==this.serial)return;
      // Only this account's local shutter records belong in My album.
      this.ids=ids;this.update();
      el('blankPage').hidden=!!ids.length;el('albumGrid').hidden=!ids.length;
      el('albumTip').textContent=ids.length?tip():'';
      if(ids.length)this.select(0)
   }catch{
      if(token===this.serial)el('albumTip').textContent=tr('未能读取相册，请检查浏览器是否允许本地存储。')
   }
 }
 async close(){
   if(!this.active||this.closing||this.l.busy||this.exporting)return;
   if(this.home){window.fieldExit();return}
   this.closing=true;++this.serial;
   await this.job;
   this.l.room.clear();this.fill=null;this.thumbs.clear();this.proofs.clear();this.names.clear();this.current=null;this.ids=[];
   this.panel.hidden=true;this.active=false;this.closing=false;this.update();
   document.body.classList.remove('viewing');
   el('negatives').replaceChildren();el('print').removeAttribute('src');
   if(!this.alreadyPaused)this.freeze.resume();
   this.l.resize();this.l.resetTime()
 }
 select(pos){
   if(!this.active||this.closing||this.l.busy||this.exporting||pos<0||pos>=this.ids.length||pos===this.pos)return;
   this.pos=pos;this.offset=Math.floor(pos/pageSize)*pageSize;this.current=null;
   const token=++this.serial;
   this.loading=true;
   const stale=()=>token!==this.serial;
   const offset=this.offset,ids=this.ids.slice(offset,offset+pageSize);
   el('newer').disabled=pos===0;el('older').disabled=pos+1>=this.ids.length;
   el('prevSheet').disabled=!offset;el('nextSheet').disabled=offset+pageSize>=this.ids.length;
   el('pageNo').textContent=pad(1+offset/pageSize)+'   /   '+pad(Math.ceil(this.ids.length/pageSize));
   this.published=null;
   el('publish').hidden=false;el('publish').disabled=true;el('publish').textContent=tr('发布作品');
   el('export8').disabled=true;el('print').hidden=true;
   el('develop').hidden=false;el('develop').lastElementChild.textContent=tr('正在显影');
   el('exif').textContent=el('imageName').textContent='';
   el('negatives').replaceChildren();
   const buttons=ids.map((id,i)=>{
      const b=document.createElement('button');
      b.className='negative';b.setAttribute('aria-pressed',String(pos===offset+i));
      b.innerHTML='<div class="negativeFrame"><img alt="" hidden></div><span><b></b><small></small></span>';
      b.onclick=()=>this.select(offset+i);el('negatives').appendChild(b);
      const url=this.thumbs.get(id)||this.proofs.get(id);
      if(url){const img=b.querySelector('img');img.src=url;img.hidden=false}
      return b
   });
   this.job=this.job.then(async()=>{
      if(stale())return;
      const records=await Promise.all(ids.map(id=>this.l.archive.get(id).catch(()=>null)));
      if(stale())return;
      records.forEach((a,i)=>{
         const b=buttons[i];
         if(!a){b.querySelector('b').textContent=tr('记录不可用');return}
         const {date,time,format}=label(a);
         a.title=this.names.get(a.id)||a.title;
         const name=subjectLabel(a.title),comma=english()?', ':'，';
         b.querySelector('b').textContent=name;
         b.querySelector('small').textContent=format+'\n'+time;
         b.setAttribute('aria-label',[name,format,time].join(comma));
         b.title=date+' '+time+' · '+name
      });
      const shot=records[pos-offset];
      if(!shot)throw Error('missing');
      this.current=shot;
      const {format,date,time}=label(shot);
      el('imageName').textContent=subjectLabel(shot.title);
      el('exif').textContent=[date+' '+time,format.replaceAll(' ',' ')].join('  ·  ');
      el('albumTip').textContent=this.l.archive.volatile.has(shot.id)?tr('浏览器无法写入。本张照片仅保留到关闭网页，请及时导出。'):tip();
      await nextPaint();if(stale())return;
      let url=this.proofs.get(shot.id);
      if(!url)url=await this.l.room.render(shot,'cover',stale);
      if(stale())return;
      this.names.set(shot.id,shot.title);
      el('imageName').textContent=subjectLabel(shot.title);
      this.proofs.set(shot.id,url);
      el('print').alt=subjectLabel(shot.title);el('print').src=url;el('print').hidden=false;el('develop').hidden=true;
      this.loading=false;el('export8').disabled=false;
      if(!import.meta.itch&&window.singlePlayer)el('albumTip').textContent=this.l.archive.volatile.has(shot.id)?tr('浏览器无法写入，请及时导出。'):tr('已存入本机相册。可以单独发布照片，探索仍保持离线。');
      const partial=!!window.fieldQuality&&!window.fieldQuality.complete;
      if(partial&&!this.l.archive.volatile.has(shot.id)){
         el('albumTip').textContent=window.fieldQuality.error?tr('快门记录已保留，联网后可重试高清素材。'):tr('预览中，高清羽毛和林地材质载入后将自动更新。')
      }
      this.availability();
      if(!import.meta.itch&&!parent.fieldDisconnected&&navigator.onLine){
         fetch('/api/by-shot/'+encodeURIComponent(shot.id)).then(r=>r.ok?r.json():null).then(info=>{
            if(info?.id&&!stale()){
               this.published=info.id;this.availability()
            }
         }).catch(()=>{})
      }
      this.fill=async cancelled=>{
      for(let i=0;i<ids.length;i++){
         if(cancelled())return;
         if(!records[i])continue;
         let image=buttons[i].querySelector('img'),id=ids[i];
         let small=this.thumbs.get(id)||this.proofs.get(id);
         if(!small){
             await nextPaint();if(cancelled())return;
             try{small=await this.l.room.render(records[i],'thumb',cancelled)}catch{continue}
             if(cancelled())return;
             this.thumbs.set(id,small)
         }
         this.names.set(id,records[i].title);
         const record=records[i],name=subjectLabel(record.title),{format,time}=label(record);
         buttons[i].querySelector('b').textContent=name;
         buttons[i].title=[name,format,time].join(english()?', ':'，');
         buttons[i].setAttribute('aria-label',buttons[i].title);
         image.src=small;image.hidden=false
      }};
      await this.fill(stale)
   }).catch(e=>{
       if(stale())return;
       this.loading=false;console.error(e);
       el('develop').lastElementChild.textContent=tr('暂时无法还原这张照片');
       el('albumTip').textContent=tr('请使用拍摄时的游戏版本重新打开。原记录仍保留在相册中。')
   })
 }
 availability(){
    if(!this.active||!this.current||this.loading||this.exporting)return;
    if(import.meta.itch){
       const button=el('publish');
       button.disabled=!navigator.onLine||!!window.fieldQuality&&!window.fieldQuality.complete;
       button.textContent=this.published?tr('查看作品'):navigator.onLine?tr('发布作品'):tr('联网后发布');
       return
    }
    const offline=!!parent.fieldDisconnected||!navigator.onLine;
    const button=el('publish');
    button.disabled=offline;
    button.textContent=offline?tr('联网后发布'):this.published?tr('查看作品'):tr('发布作品');
    if(offline)el('albumTip').textContent=tr('已保存快门记录。重新联网后，可从「我的相册」发布。')
 }
 async publish(){
    const s=this.current;
    if(import.meta.itch){
       if(!navigator.onLine||!s||this.loading||this.closing||this.exporting||!window.fieldQuality?.complete)return;
       if(this.published){
          const lang=english()?'en':'zh';
          window.open('https://bird.fuse.science/?view=mine&work='+this.published+'&lang='+lang,'_blank','noopener,noreferrer');
          return
       }
       const draft={shot:s.id,jpeg:el('print').src,subject:s.title.slice(0,100),mm:s.mm||0,sun:s.sun,
          lens:s.flight?'drone':s.thermal?'thermal':'camera'};
       const opened=postPhoto(draft,english()?'en':'zh',id=>{
          if(this.current===s){this.published=id;this.availability();el('albumTip').textContent=tr('已发布')}
       });
       el('albumTip').textContent=opened?tr('在官网窗口中确认发布。'):tr('请允许弹出窗口，再试一次。');
       return
    }
    if(!navigator.onLine||parent.fieldDisconnected||!s||s.featured||this.loading||this.closing||this.exporting)return;
    if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}
    if(this.current!==s||!this.active)return;
    const payload={type:'field:publish',account:window.fieldAccount,shot:s.id,id:this.published};
    if(!this.published)Object.assign(payload,{
         pending:!!window.fieldQuality&&!window.fieldQuality.complete,jpeg:el('print').src,subject:s.title.slice(0,100),mm:s.mm||0,sun:s.sun,
         lens:s.flight?'drone':s.thermal?'thermal':'camera'
    });
    window.parent.postMessage(payload,location.origin)
 }
 async save(){
    if(this.closing||this.l.busy||this.exporting||!this.current||this.loading)return;
    this.exporting=true;this.serial++;
    el('export8').disabled=el('publish').disabled=true;
    await this.job;
    const ok=await this.l.exportShot(this.current,el('print').src);
    this.exporting=false;el('export8').disabled=false;this.availability();
    if(window.fieldQuality?.complete&&!this.proofs.has(this.current.id)){
       const pos=this.pos;this.pos=-1;this.select(pos);return
    }
    const id=this.serial;
    if(this.fill)this.job=this.fill(()=>id!==this.serial);
    el('albumTip').textContent=ok?tr('已导出原图。'):this.l.abort?tr('已取消导出，照片仍在相册中。'):tr('导出失败，请重试。照片仍在相册中。')
 }
}
