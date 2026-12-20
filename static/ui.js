import {tr,english,locale} from './strings.js';
import {icon,hydrate} from './icons.js';
export {icon,hydrate};
export const $=id=>document.getElementById(id);
export const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// The numbered public prints retain their original photo IDs. Version
// both sizes when a scene is re-exposed, without touching visitor uploads.
export function printURL(path){
 const match=/^\/static\/photos\/(\d+)-(?:full|tile)\.webp$/.exec(path);
 if(!match)return path;
 const id=match[1];
 if(['04','06','23','26'].includes(id))return path+'?model=c2623b72';
 return ['14','27'].includes(id)?path+'?flight=2':path
}
export const phases=['晨光','晴昼','暮色','月夜'];
export const symbols=['morning','sun','sunset','moon'];
export const state={me:null,frame:null,dirty:false};
export const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function api(path,method='GET',body){
 const opts={method,headers:{'X-Bird-Request':'1'},credentials:'same-origin'};
 if(state.me)opts.headers['X-Bird-User']=state.me.id;
 if(body!==undefined){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body)}
 let result;
 try{result=await fetch('/api'+path,opts)}
 catch{throw new Error(tr('暂时连不上服务器，请检查连接后重试。'))}
 const json=await result.json().catch(()=>null);
 if(!result.ok||!json){
    const error=new Error(tr(json?.detail)||tr('服务器暂时无法响应，请稍后重试。'));error.status=result.status;
    if(error.status===401&&state.me)document.dispatchEvent(new Event('sessionlost'));
    throw error;
 }
 return json;
}
let timer;
export function toast(text){
 const host=Array.from(document.querySelectorAll('dialog[open]')).at(-1)||document.body;
 const t=$('toaster');if(!t)return;
 if(host!==t.parentNode)host.append(t);
 t.textContent=text;t.classList.remove('show');void t.offsetHeight;t.classList.add('show');
 clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),3100);
}
export function alertError(e){toast(e.message||tr('操作失败，请稍后再试。'))}
export function color(name){return [...name].reduce((n,x)=>(n*17+x.codePointAt(0))%360,183)}
export function avatar(name){return '<span class="avatar" style="--tint:'+color(name)+'">'+escape([...name][0]?.toUpperCase())+'</span>'}
export function age(value){
 if(!value)return tr('官方精选');
 const d=new Date(value),secs=Math.floor((Date.now()-value)/1000);
 if(secs<60)return tr('刚刚');
 if(english()){
    const [amount,unit]=secs<3600?[secs/60,'minute']:secs<86400?[secs/3600,'hour']:[secs/86400,'day'];
    if(secs<604800)return new Intl.RelativeTimeFormat(locale(),{style:'short'}).format(-Math.floor(amount),unit);
    return d.toLocaleDateString(locale(),{month:'short',day:'numeric',year:'numeric'})
 }
 if(secs<3600)return Math.floor(secs/60)+` ${tr('分钟前')}`;
 if(secs<86400)return Math.floor(secs/3600)+` ${tr('小时前')}`;
 if(secs<604800)return Math.floor(secs/86400)+` ${tr('天前')}`;
 return d.toLocaleDateString('zh-CN');
}
// Selection is native. Prism37 Fast owns the optical transform, moving
// aperture and spring. The same buttons still work with WebGL disabled.
export function segment(root,apply) {
 const buttons=Array.from(root.querySelectorAll(':scope > [data-tab]'));
 const lens=document.createElement('span');
 lens.className='segment-lens lg-surface';lens.setAttribute('aria-hidden','true');root.prepend(lens);
 root.dataset.lgLayer='track';
 let dragging=false,at;
 const selected=()=>buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0];
 function position(next,animate=false){
    const prev=at;at=next;
    const {cx,cy,width,height}=next;
    Object.assign(lens.style,{width:width+'px',height:height+'px',transform:'translate3d('+(cx-width/2)+'px,'+(cy-height/2)+'px,0)'});
    const jelly=window.PrismJelly;
    jelly?.lensPose(root,lens,{...next,baseWidth:width,baseHeight:height});
    if(animate&&prev)jelly?.spring({key:lens,values:next,dragging},prev);
 }
 function measure(animate=false){
    const b=selected(),width=b.offsetWidth,height=b.offsetHeight;
    if(!width||!height||dragging)return;
    position({cx:b.offsetLeft+width/2,cy:b.offsetTop+height/2,width,height},animate);
 }
 function choose(value,fire=false){
    const active=buttons.find(b=>b.dataset.tab===String(value));
    if(!active||active.disabled)return;
    for(const b of buttons)b.setAttribute('aria-pressed',String(b===active));
    measure(true);
    if(fire)apply(String(value))
 }
 buttons.forEach((b,i)=>{
    b.onclick=()=>choose(b.dataset.tab,true);
    b.addEventListener('keydown',ev=>{
       const index=({Home:0,End:buttons.length-1,ArrowLeft:(i+buttons.length-1)%buttons.length,ArrowRight:(i+1)%buttons.length})[ev.key];
       if(index===undefined)return;
       ev.preventDefault();buttons[index].focus();buttons[index].click()
    })
 });
 window.PrismJelly?.bindLens(root,lens,{
    buttons:()=>buttons,selected,read:()=>at&&({...at,baseWidth:at.width,baseHeight:at.height}),
    begin:()=>{dragging=true},move:pose=>position(pose),
    commit:b=>{dragging=false;choose(b.dataset.tab,true)},
    cancel:()=>{dragging=false;measure(true)}
 });
 let frame=0;
 const watch=new ResizeObserver(()=>{
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;measure()})
 });
 watch.observe(root);for(const b of buttons)watch.observe(b);
 measure();window.PrismFastOptics?.refresh(root);
 return choose
}
export function modal(id,body,caption,cls=''){
 const dialog=$(id);
 if(dialog.contains($('toaster')))document.body.append($('toaster'));
 dialog.className=(id==='magnified'?'':'glassDialog ')+cls;
 dialog.innerHTML=body;
 dialog.setAttribute('aria-label',caption);
 for(const btn of dialog.querySelectorAll('[data-close]'))btn.onclick=()=>dialog.close();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 return dialog;
}
export function closeButton(title=tr('关闭')){
 return '<button type="button" class="lg-button round quiet close" data-close aria-label="'+title+'" title="'+title+'">'+icon('close')+'</button>'
}
export function panelHeader(title,small=''){
 return '<div class="dialogHead"><h2>'+escape(title)+'</h2>'+small+closeButton()+'</div>'
}
export function confirmAction(title,detail,action,danger=false){
 return new Promise(resolve=>{
    const win=modal('ask','<h2>'+escape(title)+'</h2><p>'+escape(detail)+`</p><div class="buttons"><button class="lg-button" data-close>${tr('取消')}</button><button class="lg-button `+(danger?'danger':'primary')+'" id="confirm">'+escape(action)+'</button></div>',title);
    win.returnValue='';
    win.addEventListener('close',()=>resolve(win.returnValue==='ok'),{once:true});
    $('confirm').onclick=()=>win.close('ok')
 })
}
export function empty(title,body,kind='photos'){
 return '<div class="empty">'+icon(kind)+'<h3>'+escape(title)+'</h3><p>'+escape(body)+'</p></div>'
}
export function refreshMe(u){
 if(!state.me)return;
 Object.assign(state.me,u);
 if($('noticeCount')){
    $('noticeCount').hidden=!state.me.unread;$('noticeCount').textContent=state.me.unread>99?'99+':state.me.unread;
    $('inboxButton').setAttribute('aria-label',state.me.unread?tr('收到的评论，')+(english()?' ':'')+state.me.unread+` ${tr('条未读')}`:tr('收到的评论'))
 }
}
export async function syncMe(){
 if(!state.me)return;
 const me=(await api('/me')).user;
 if(!me||me.id!==state.me?.id){document.dispatchEvent(new Event('sessionlost'));return}
 refreshMe(me)
}
export function setupGlass(){
 hydrate();
 for(const d of document.querySelectorAll('dialog')){
   let backdrop=false;
   d.onpointerdown=e=>{backdrop=e.target===d};
   d.onclick=e=>{
      if(e.target!==d||!backdrop||d.dataset.busy)return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
   };
   d.addEventListener('close',()=>{
     if(!d.open&&d.contains($('toaster'))){$('toaster').classList.remove('show');document.body.append($('toaster'))}
     if(!d.open)d.replaceChildren()
   });
 }
 document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const b=e.target.closest('.lg-button');if(!b)return;
    const r=b.getBoundingClientRect();
    b.style.setProperty('--shine',e.clientX-r.left+'px');b.style.setProperty('--lift',e.clientY-r.top+'px');
 },{passive:true});
}
