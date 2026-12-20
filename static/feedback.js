import {tr,locale} from './strings.js';
import {$,state,icon,api,escape,age,avatar,modal,panelHeader,confirmAction,alertError,toast} from './ui.js';

let draft='',owner=null;
function entry(item){
 const article=document.createElement('article');
 article.className='ideaRow';article.dataset.id=item.id;
 const date=new Date(item.created);
 article.innerHTML=avatar(item.name)+'<div><header><strong>'+escape(item.name)+'</strong>'+
    '<time datetime="'+date.toISOString()+'" title="'+escape(date.toLocaleString(locale()))+'">'+escape(age(item.created))+'</time>'+
    (item.mine?`<button class="textButton withdrawIdea" type="button">${tr('撤回')}</button>`:'')+
    '</header><p></p></div>';
 article.querySelector('p').textContent=item.body;
 return article
}
export function openFeedback(){
 const user=state.me?.id;
 if(user!==owner){owner=user;draft=''}
 const form=user?
   `<form id="ideaForm"><label for="ideaBody" class="ideaLabel">${tr('写下你的建议')}</label>`+
   `<textarea id="ideaBody" maxlength="500" rows="3" placeholder="${tr('哪里不太顺手？还想在雨林里看到什么？')}" required></textarea>`+
   `<div class="ideaActions"><small>${tr('反馈和用户名将公开显示。请勿填写个人信息或登录码。')}</small>`+
   '<button id="ideaSend" type="submit" class="lg-button primary" disabled>'+icon('send')+`${tr('提交反馈')}</button></div></form>`:
   `<div class="ideaIntro"><p>${tr('这里收录了大家对观鸟模拟器的反馈。')}</p><button id="ideaLogin" type="button" class="lg-button">${tr('登录后留言')}</button></div>`;
 const win=modal('panel',panelHeader(tr('反馈意见'))+form+
    `<div class="ideaBar"><h3>${tr('全部反馈')}</h3><button type="button" id="ideaRefresh" class="textButton" title="${tr('刷新反馈')}">`+icon('reset')+`${tr('刷新')}</button></div>`+
    '<div id="ideaList" aria-live="polite"></div><div id="ideaState" role="status"></div>'+
    `<button type="button" id="ideaMore" class="lg-button" hidden>${tr('查看更多')}`+icon('down')+'</button>',
    tr('反馈意见'),'ideaPanel');
 const rows=$('ideaList'),status=$('ideaState'),more=$('ideaMore'),refresh=$('ideaRefresh');
 const alive=()=>win.open&&rows.isConnected;
 let cursor=null,busy=false,serial=0,posting=false;
 const watcher='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)&&alive()&&cursor&&!busy)load(false)
 },{root:win,rootMargin:'0px 0px 140px'}):null;
 win.addEventListener('close',()=>{watcher?.disconnect();serial++},{once:true});
 const blank=()=>{
   status.innerHTML='<div class="ideaBlank">'+icon('feather')+`<b>${tr('还没有人留言')}</b><span>${tr('可以聊聊你遇到的问题，或是想增加的鸟种。')}</span></div>`
 };
 async function load(replace){
   const job=++serial;
   busy=true;more.hidden=true;refresh.disabled=true;watcher?.disconnect();
   if(!rows.childElementCount)status.innerHTML='<span class="spin"></span>';
   try{
     const data=await api('/feedback'+(!replace&&cursor?'?before='+cursor:''));
     if(!alive()||serial!==job)return;
     const added=data.items.map(entry);
     if(replace)rows.replaceChildren(...added);else rows.append(...added);
     cursor=data.next;status.replaceChildren();
     if(!rows.childElementCount)blank();
     if(cursor){
       more.hidden=false;more.onclick=()=>load(false);
       watcher?.observe(more)
     }
   }catch(err){
     if(!alive()||serial!==job)return;
     status.textContent=err.message;
     more.hidden=false;more.textContent=tr('重新加载');more.onclick=()=>load(replace)
   }finally{
     if(job===serial){refresh.disabled=false;busy=false}
   }
 }
 refresh.onclick=()=>load(true);
 rows.onclick=async e=>{
   const button=e.target.closest('.withdrawIdea');
   if(!button)return;
   const row=button.closest('.ideaRow');
   if(!await confirmAction(tr('撤回这条反馈？'),tr('撤回后，大家将无法再看到这条留言。'),tr('撤回'),true)||!alive())return;
   button.disabled=true;
   try{
     await api('/feedback/'+row.dataset.id,'DELETE');
     if(!alive())return;
     const shown=Array.from(rows.children).find(n=>n.dataset.id===row.dataset.id);
     shown?.remove();
     if(!rows.childElementCount||busy)await load(true)
   }catch(err){if(alive()){button.disabled=false;alertError(err)}}
 };
 if(user){
   const text=$('ideaBody'),send=$('ideaSend');
   text.value=draft;
   function input(){draft=text.value;send.disabled=posting||!draft.trim()}
   text.oninput=input;input();
   $('ideaForm').onsubmit=async e=>{
     e.preventDefault();
     const body=text.value.trim();
     if(!body||posting||state.me?.id!==user)return;
     posting=true;text.readOnly=true;send.disabled=true;
     try{
       await api('/feedback','POST',{body});
       if(owner===user&&text.value===draft)draft='';
       if(!alive())return;
       text.value='';text.blur();
       await load(true);
       if(alive()){win.scrollTop=0;toast(tr('已提交反馈'))}
     }catch(err){if(alive())alertError(err)}
     finally{posting=false;text.readOnly=false;if(alive())input()}
   }
 }else $('ideaLogin').onclick=()=>{win.close();$('name').focus()};
 load(true)
}
