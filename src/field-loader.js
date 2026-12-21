import {account as linkedAccount} from './game/itch-account.js';
import {tr} from '../static/strings.js';
// The persistent lobby never imports WebGL. Download binary bundles on entry only.
import {depot} from './depot.js';
const $=id=>document.getElementById(id), boot=window.groveBoot;
let stopped=false, ready=false;
const cancel=new AbortController();
const signal=cancel.signal;
const where=new URLSearchParams(location.search);
const albumOnly=!import.meta.itch&&where.get('album')==='1';
const card=(title,note,choice=false,retry=false)=>{
   $('qualityTitle').textContent=title;
   $('qualityExplain').textContent=note;
   $('loadPulse').hidden=choice;
   $('joinEarly').hidden=!choice;
   $('retryDetail').hidden=!retry
};
const greeting=albumOnly?tr('准备打开相册'):tr('正在准备雨林');
card(greeting,tr('读取地形与鸟类素材'));
window.singlePlayer=import.meta.itch?where.get('mode')!=='live':where.get('mode')==='offline';
if(albumOnly)document.body.classList.add('homeLibrary');
function exit(){
   if(stopped)return;
   stopped=true;cancel.abort();window.leaveWorld?.();
   if(document.pointerLockElement)document.exitPointerLock?.();
   if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
   if(import.meta.itch)location.replace('index.html'+location.search);
   else if(parent!==window)parent.postMessage({type:'field:exit'},location.origin);
   else location.replace('/');
}
for(const key of ['bootExit','holdExit','exitPlay'])$(key).onclick=exit;
function fail(message){
   if(stopped||ready)return;
   boot?.fail(message);
   stopped=true;cancel.abort();stopped=false;
   $('load').classList.add('error');
   const retry=document.createElement('button');
   retry.textContent=tr('重试');retry.onclick=()=>location.reload();$('load').append(retry);
}
window.fieldFailure=fail;
window.fieldExit=exit;
addEventListener('pagehide',e=>{if(!e.persisted)cancel.abort()});
window.fieldReady=()=>{
   ready=true;$('bootExit').hidden=true;
   if(import.meta.itch)window.focus();
   else if(parent!==window)parent.postMessage({type:'field:ready'},location.origin);
};
window.addEventListener('error',e=>{if(e.message&&!ready&&!stopped)fail(tr('无法启动场景，请更新浏览器并启用硬件加速。'))});
async function json(path){
 const res=await fetch(path,{signal});
 if(!res.ok)throw Error(tr('无法读取场景信息'));
 return res.json()
}
async function launch(){
  // Keep separate local albums for guest sessions and each linked player.
  const sessionInfo=import.meta.itch?{user:linkedAccount()||{id:'6917bb0d',name:tr('我')}}:window.singlePlayer
    ? {user:{id:parent.fieldAccount,name:parent.fieldName}}
    : json('/api/me');
  const [session,manifest]=await Promise.all([sessionInfo,json('static/expedition.json')]);
  if(!session.user)return exit();
  const profile=session.user;
  if(!import.meta.itch&&parent!==window&&parent.fieldAccount!==profile.id)return exit();
  window.fieldAccount=profile.id;window.fieldName=profile.name;
  window.fieldMaterials=manifest.materials;
  const assets=window.fieldAssets=Object.create(null);
  const store=depot(manifest.parts,signal);
  const quality=window.fieldQuality=store.quality;
  let stamp=0,first=null;
  await store.start(assets,(n,total,preview)=>{
     const now=performance.now();
     if(now-stamp<70&&n<total)return;
     stamp=now;
     if(first!==preview){
       first=preview;
       card(greeting,preview?tr('基础素材就绪后，可以选择提前进入。'):tr('正在读取完整的场景素材。'))
     }
     const label=preview?`${tr('基础素材')}　`:`${tr('场景素材')}　`;
     boot.step(3+(preview?9:68)*n/total,label+(n/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' MB')
  });
  if(stopped)return;
  const meter=$('detailMeter');
  const ratio=q=>q.total?Math.min(.995,q.done/q.total):1;
  const enter=$('joinEarly'),retry=$('retryDetail');
  const progressive=store.small.size>0;
  const phaseStart=progressive?12:71,phaseEnd=progressive?24:97;
  window.fieldPhase=(n,label)=>boot.step(n>=96?99:phaseStart+(phaseEnd-phaseStart)*n/92,label);
  let finished=false,load,release,waiting=false;
  function admit(early){
     if(!waiting)return;
     waiting=false;
     card(early?tr('基础素材已就绪'):tr('高清素材已就绪'),early?tr('高清素材将在后台继续下载。'):tr('正在绘制第一帧。'));
     enter.disabled=true;
     quality.early=!!early;
     boot.step(99,albumOnly?tr('打开相册'):tr('准备进入雨林'));
     release(!signal.aborted)
  }
  function announce(q){
     if(signal.aborted)return;
     const now=performance.now();
     if(q.active&&now-stamp<186&&retry.hidden)return;
     stamp=now;
     if(waiting){
        card(q.error?tr('高清素材下载中断'):tr('高清素材仍在下载'),
          q.error?tr('进度已保留，可重试或先用基础画质。'):albumOnly?tr('完成后自动打开，也可以先看预览。'):tr('完成后自动进入，也可以先用基础画质。'),true,q.error);
        boot.step(phaseEnd+(98-phaseEnd)*ratio(q),`${tr('高清素材')}　`+(q.done/1e6).toFixed(1)+' / '+(q.total/1e6).toFixed(1)+' MB');
        if(q.complete)admit(false)
     }
     meter.hidden=q.complete;
     meter.disabled=!q.error;
     meter.textContent=q.error?tr('重试高清'):`${tr('高清下载')} `+Math.floor(100*ratio(q))+'%';
     if(q.complete&&!finished){
        finished=true;
        q.cached=store.reuses;q.resumed=store.resumed;
        window.dispatchEvent(new Event('field:detail'));
        if(!import.meta.itch)parent.postMessage({type:'field:cached',saved:q.saved},location.origin)
     }else if(q.error)window.dispatchEvent(new Event('field:limited'))
  }
  window.promoteField=async apply=>{
     if(signal.aborted)return false;
     load=()=>store.promote(apply,announce);
     meter.onclick=retry.onclick=load;
     addEventListener('online',()=>{if(quality.error&&!stopped)load()});
     if(!store.small.size){await load();return !signal.aborted}
     const result=new Promise(resolve=>{release=resolve});
     waiting=true;stamp=-1e5;
     $('load').classList.add('choosing');
     if(albumOnly)enter.firstChild.nodeValue=tr('先看预览');
     enter.onclick=()=>admit(true);
     signal.addEventListener('abort',()=>admit(false),{once:true});
     load();
     return result
  };
  window.requireFull=async(cancelled,progress)=>{
     if(quality.complete)return;
     if(quality.error)load();
     while(!quality.complete){
        if(cancelled()||signal.aborted)throw Error('cancel');
        if(quality.error)throw Error(tr('请联网重试高清资源'));
        progress(ratio(quality));
        await new Promise(ok=>setTimeout(ok,100))
     }
  };
  window.fieldPhase(0,tr('准备光照'));
  const module=document.createElement('script');
  module.src='static/scene.js';
  module.onerror=()=>fail(tr('场景程序未能加载，请重试。'));
  document.body.append(module);
}
if(!import.meta.itch&&parent===window)location.replace('/');
else launch().catch(e=>{if(!signal.aborted)fail(e.message||tr('暂时无法进入雨林。'))})
