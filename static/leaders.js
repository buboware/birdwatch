import {tr,countLabel,locale} from './strings.js';
import {$,state,escape as esc,icon,api,segment,modal,panelHeader,alertError} from './ui.js';

const list=$('artistList');
const format=n=>n.toLocaleString(locale());
const label=key=>key==='likes'?tr('获赞'):tr('总浏览');
let by='likes',revision=0,select,visit,detail=0,previous='';
function empty(){
  return `<li class="noAuthors"><span>${tr('还没有摄影师上榜')}</span><button class="textButton" id="firstPhoto">${tr('从相册发布')}`+icon('right')+'</button></li>'
}
function row(a,large=false){
  const name=esc(a.name),likes=format(a.likes),views=format(a.views),works=format(a.works);
  const score=by==='likes'?likes:views;
  const count=large?'<span class="artistMetrics"><b>'+likes+'</b><b>'+views+'</b></span>'
        :'<span class="artistScore">'+icon(by==='likes'?'heart':'eye')+score+'</span>';
  const title=[name,countLabel(a.works,'件作品'),countLabel(a.likes,'获赞','like'),countLabel(a.views,'次浏览','view')].join(' · ');
  return '<li><button class="artistRow" data-artist="'+name+`" aria-label="${tr('查看')} `+title+'" title="'+title+'">'+
   '<b class="placeNo">'+String(a.rank).padStart(2,'0')+'</b>'+
   '<img alt="" src="'+esc(a.tile)+'" loading="'+(a.rank<4?'eager':'lazy')+'">'+
   '<span class="artistName"><b>'+name+(a.mine?tr('（我）'):'')+'</b><small>'+countLabel(a.works,'件作品')+'</small></span>'+count+'</button></li>'
}
export function startLeaders(onPick){
   visit=onPick;
   try{if(localStorage.getItem('bird.artists')==='views')by='views'}catch{}
   select=segment($('artistTabs'),change);select(by);
   $('allArtists').onclick=show;
   list.onclick=e=>{
     if(e.target.closest('#firstPhoto'))$('openAlbum').click();
     const person=e.target.closest('[data-artist]');
     if(person)visit(person.dataset.artist)
   };
   setInterval(()=>{if(!state.frame&&state.me&&!document.hidden)refreshLeaders()},30000);
   document.addEventListener('visibilitychange',()=>{if(state.me&&!state.frame&&!document.hidden)refreshLeaders()})
}
function change(mode){
   if(by===mode)return;
   by=mode;
   try{localStorage.setItem('bird.artists',by)}catch{}
   select(by);refreshLeaders()
}
export async function refreshLeaders(){
  if(state.frame||!state.me)return;
  const id=++revision;
  try{
    const r=await api('/photographers?mode='+by);
    if(id!==revision||state.frame)return;
    const html=r.items.length?r.items.map(a=>row(a)).join(''):empty();
    if(previous!==html){
       previous=html;list.innerHTML=html;
       list.dataset.count=String(r.items.length);list.parentNode.classList.toggle('unranked',!r.items.length)
    }
  }catch{
    if(id!==revision||previous)return;
    list.innerHTML=`<li class="noAuthors">${tr('暂时无法读取排名')}</li>`
  }
}
function show(){
 const head=panelHeader(tr('摄影师榜'));
 const win=modal('panel',head+
   `<div class="indexRow"><span>${tr('名次与摄影师')}</span><button data-sort="likes">${tr('获赞')}`+icon('down')+`</button><button data-sort="views">${tr('总浏览')}`+icon('down')+'</button></div>'+
   `<ol id="directory"></ol><button id="nextArtists" class="textButton" hidden>${tr('加载更多')}</button>`+
   `<p class="fine">${tr('仅统计玩家已发布的作品。每位观众打开同一件作品只计一次，作者自己查看不计入。同分时按另一项指标、首次发布时间排序。')}</p>`,tr('摄影师榜'),'directory');
 const target=$('directory'),next=$('nextArtists');
 const sorts=win.querySelectorAll('[data-sort]');
 let offset=0;
 async function fill(more=false){
   const id=++detail;
   next.disabled=true;
   for(const b of sorts)b.setAttribute('aria-pressed',String(b.dataset.sort===by));
   if(!more){offset=0;target.innerHTML='<li class="loading"><span class="spin"></span></li>'}
   try{
      const r=await api('/photographers?mode='+by+'&size=24&offset='+offset);
      if(id!==detail||!target.isConnected)return;
      if(!more)target.replaceChildren();
      if(!r.items.length&&!more)target.innerHTML=`<li class="noAuthors">${tr('还没有摄影师上榜')}</li>`;
      else target.insertAdjacentHTML('beforeend',r.items.map(a=>row(a,true)).join(''));
      offset=r.next;next.hidden=!r.more
   }catch(error){if(id===detail){alertError(error);next.hidden=false}}
   finally{if(id===detail)next.disabled=false}
 }
 for(const b of sorts)b.onclick=()=>{change(b.dataset.sort);fill()};
 next.onclick=()=>fill(true);
 target.onclick=e=>{
    const a=e.target.closest('[data-artist]');if(!a)return;
    win.close();visit(a.dataset.artist)
 };
 fill()
}
