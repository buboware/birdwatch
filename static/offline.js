import {tr} from './strings.js';
import {$,state,icon} from './ui.js';

// Only remember the local album namespace after this device has completed
// a solo download. No login cookie, login code or server profile is copied.
const key='bird.offline.v1';
let generation=0;
export function remembered(){
  try{
    const last=JSON.parse(localStorage.getItem(key));
    if(last&&/^[0-9a-f]{24}$/.test(last.id)&&typeof last.name==='string')return last
  }catch{}
}
export function forget(){
  ++generation;
  try{localStorage.removeItem(key)}catch{}
}
export async function saveSolo(){
  if(!navigator.serviceWorker||!state.me||state.disconnected||!navigator.onLine)return;
  const {id,name}=state.me;
  const version=++generation;
  try{
    await navigator.serviceWorker.register('/field-worker.js',{scope:'/',updateViaCache:'none'});
    const worker=await navigator.serviceWorker.ready;
    if(version!==generation||!worker.active||state.me?.id!==id)return;
    if(window.PrismFastOptics?.instance)worker.active.postMessage('desktop-optics');
    localStorage.setItem(key,JSON.stringify({id,name}))
  }catch{} // A storage quota limit must never interrupt walking or shooting.
}
export function disconnected(){
  window.fieldDisconnected=state.disconnected=true;
  document.body.classList.add('soloOnly');
  for(const id of ['photographers','showMine','inboxButton','density','profileButton'])$(id).hidden=true;
  $('online').textContent=tr('离线');
  $('population').classList.add('lost');
  $('population').title=tr('当前未连接服务器');
  document.querySelector('.smallLive').textContent=tr('离线');
  document.querySelector('#modeTabs [data-tab=online]').disabled=true;
  $('ranking').innerHTML=
    `<div class="boardTop"><div class="headrow"><h1 id="boardTitle">${tr('离线观鸟')}</h1></div>`+
    '<button class="lg-button" id="reconnect">'+icon('reset')+`${tr('重新连接')}</button></div>`+
    `<figure class="offlineCard"><img src="/static/photos/14-full.webp" alt="${tr('晨光下的鸿雁')}">`+
    `<figcaption><b>${tr('雁过斜阳')}</b><span>${tr('鸿雁')}</span></figcaption></figure>`+
    `<p class="fine">${tr('可以独自探索和拍照。相册保存在这台设备上，重新联网后就能发布作品。')}</p>`;
  $('reconnect').onclick=()=>location.reload()
}
