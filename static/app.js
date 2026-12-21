import {tr,countLabel} from './strings.js';
import './gestures.js';
import {$,state,escape,icon,api,setupGlass,segment,refreshMe,syncMe,color,avatar,confirmAction,modal,panelHeader,toast,alertError} from './ui.js';
import {remembered,forget,saveSolo,disconnected} from './offline.js';
setupGlass();
const showcase=[
  ['14','雁过斜阳','鸿雁'],['15','穿林而来','欧亚雕鸮'],['03','枝头私语','银喉长尾山雀']
];
let banner=0,bannerSerial=0,codeMode=false,debounce,serial=0,waiting=false,field=null,accountTimer;
let boardPromise;
const community=()=>boardPromise||=import('./community.js');
function slide(value){
 banner=(value+showcase.length)%showcase.length;
 const img=new Image(),[key,title,species]=showcase[banner],subject=tr(species),id=++bannerSerial;
 img.alt=subject+' · '+title;
 img.onload=()=>{
   if(id!==bannerSerial)return;
   const host=$('heroBackdrop'),old=host.lastElementChild;
   host.append(img);if(old)setTimeout(()=>old.remove(),710);
   $('heroTitle').textContent=title;$('heroName').textContent=subject;
   $('heroIndex').textContent=String(banner+1).padStart(2,'0');
 };
 if(key==='14')img.style.objectPosition='24% 52%';
 img.fetchPriority='high';img.src='/static/photos/'+key+'-full.webp'+(key==='14'?'?flight=2':'')
}
$('previousHero').onclick=()=>slide(banner-1);$('nextHero').onclick=()=>slide(banner+1);
const fieldName=$('name'),feedback=$('feedback');
function message(text='',mode=''){
 feedback.textContent=text;feedback.className=mode;
 $('nameStatus').innerHTML=mode==='valid'?icon('check'):mode==='checking'?'<span class="spin"></span>':'';
 fieldName.parentElement.classList.toggle('invalid',mode==='invalid');
 fieldName.setAttribute('aria-invalid',String(mode==='invalid'))
}
function setLogin(mode){
 codeMode=mode;serial++;clearTimeout(debounce);
 fieldName.value='';fieldName.type=mode?'password':'text';fieldName.maxLength=mode?64:32;
 fieldName.placeholder=mode?tr('输入已保存的登录码'):tr('输入用户名');
 fieldName.autocomplete=mode?'current-password':'username';
 $('nameLabel').textContent=mode?tr('登录码'):tr('用户名');
 $('identityIcon').innerHTML=icon(mode?'code':'user');
 $('otherTip').textContent=mode?tr('第一次来？'):tr('已有账号？');
 $('otherMode').textContent=mode?tr('创建新账号'):tr('用登录码登录');
 $('joinButton').querySelector('span').textContent=mode?tr('登录'):tr('进入大厅');
 $('greeting').textContent=mode?tr('欢迎回来，继续你的观鸟之旅。'):tr('先取个用户名进入大厅，再点「进入游戏」。');
 message(mode?tr('登录码可以在已登录设备的「我的账号」里生成。'):'');
}
$('otherMode').onclick=()=>{setLogin(!codeMode);fieldName.focus()};
// Updating the lobby never replaces an active iframe or its simulation.
window.addEventListener('birdlanguage',async()=>{
  if(!state.me){
    const input=fieldName.value;
    setLogin(codeMode);fieldName.value=input;
    if(input&&!codeMode)checkInput({});
    if(!$('gate').hidden)slide(banner);
    return
  }
  if(state.disconnected){disconnected();field?.resize();return}
  refreshMe(state.me);
  const labels=document.querySelectorAll('#online,.smallLive');
  for(const el of labels){
    const count=parseInt(el.textContent,10);
    el.textContent=Number.isFinite(count)?count+' '+tr('人在线'):tr('连接中')
  }
  if(state.frame){state.dirty=true;return}
  field?.resize();
  try{const c=await community();await Promise.all([c.reload(),c.refreshLeaders()])}catch(e){alertError(e)}
});
function checkInput(e){
 const name=fieldName.value.trim(),id=++serial;
 clearTimeout(debounce);message();
 if(codeMode||!name||e.isComposing)return;
 debounce=setTimeout(async()=>{
   message(tr('正在检查名字…'),'checking');
   try{
     const data=await api('/available','POST',{name});
     if(id===serial){
        if(data.available)message(tr('这个名字可以使用'),'valid');
        else message(tr('这个名字已被使用，换一个试试。'),'invalid');
     }
   }catch(err){if(id===serial)message(err.message,'invalid')}
 },320)
}
fieldName.addEventListener('input',checkInput);
fieldName.addEventListener('compositionend',()=>checkInput({}));
$('join').onsubmit=async e=>{
 e.preventDefault();if(waiting)return;
 const value=fieldName.value.trim();clearTimeout(debounce);serial++;
 if(!value){message(codeMode?tr('请输入登录码。'):tr('请输入用户名。'),'invalid');return}
 waiting=true;$('joinButton').disabled=$('otherMode').disabled=fieldName.disabled=true;message('','checking');
 try{
    const res=codeMode?await api('/login','POST',{code:value}):await api('/register','POST',{name:value});
    fieldName.value='';await enter(res.user)
 }catch(err){
    message(err.message,'invalid');
    requestAnimationFrame(()=>fieldName.focus())
 }finally{waiting=false;$('joinButton').disabled=$('otherMode').disabled=fieldName.disabled=false}
};
function showGate(){
 $('pending').hidden=true;$('lobby').hidden=true;$('gate').hidden=false;
 if(!$('heroBackdrop').childElementCount)slide(0)
}
function guide(){
 modal('panel',panelHeader(tr('操作指南'))+`
   <div class="manual">
     <section><h3>${tr('01　选择起点')}</h3><p>${tr('拖动小地图，点按选择起点，滚轮或双指缩放。也可以随机选点。遇到深水或陡坡会自动移到附近可站立的位置。')}</p></section><section><h3>${tr('同场观鸟')}</h3><p>${tr('联机时，你能看到其他玩家和名字。离线时独自探索，不共享位置，照片仍可在大厅的相册里发布。热力图显示近 7 天的活动，暖色越深，人走过的次数越多。亮点代表正在游戏的玩家。照片会保留人物，不显示名字。')}</p></section>
     <section><h3>${tr('02　进入雨林')}</h3>
       <dl><dt><kbd>W A S D</kbd></dt><dd>${tr('行走，按住 Shift 快跑')}</dd>
       <dt><kbd>${tr('鼠标')}</kbd></dt><dd>${tr('单击环顾，Esc 释放鼠标')}</dd>
       <dt><kbd>${tr('空格')}</kbd><kbd>C</kbd></dt><dd>${tr('跳跃或攀爬，按住 C 蹲下')}</dd>
       <dt><kbd>1–4</kbd><kbd>${tr('右键')}</kbd></dt><dd>${tr('切换装备，右键使用或收起')}</dd>
       <dt><kbd>R</kbd><kbd>L</kbd><kbd>P</kbd></dt><dd>${tr('归位、换光线、暂停或返回大厅')}</dd></dl>
     </section>
     <section><h3>${tr('手机操作')}</h3><p>${tr('左侧摇杆控制行走，推到底快跑。划动场景环顾，轻点右侧按钮跳跃、攀爬或蹲下。点选装备，再按右下角的「使用」，双指捏合或滑动焦距条变焦。穿越机采用双摇杆，左手控制油门和偏航，右手控制俯仰和横滚。')}</p></section>
     <section><h3>${tr('03　拍摄与分享')}</h3>
      <p>${tr('按 2 选长焦相机，右键举起，滚轮在 17–800 mm 之间变焦，空格拍照。热成像仪和穿越机也可以拍。首页的「我的相册」可以直接查看本机照片。按 B 打开个人相册，点「发布作品」确认分享。标题可以留空。你的照片可以导出 8K。')}</p>
     </section>
     <section><h3>${tr('穿越机')}</h3><p>${tr('W / S 控制油门，A / D 控制偏航，鼠标前后控制俯仰，左右控制横滚。按空格拍照不会暂停飞行。右键退出。')}</p></section>
   </div>
  `,tr('操作指南'),'guidePanel');
}
for(const node of document.querySelectorAll('.guide'))node.onclick=guide;
for(const node of document.querySelectorAll('.feedbackLink'))node.onclick=async()=>{
 if(state.disconnected)return;
 try{const {openFeedback}=await import('./feedback.js');openFeedback()}
 catch(e){alertError(e)}
};
function codePanel(code){
 const body=panelHeader(tr('保存登录码'))+
   `<p class="copyText">${tr('下次换设备或清除浏览器数据后，可以用它登录。只显示这一次，请妥善保存，不要转发。')}</p>`+
   '<div class="codeBox" id="accessCode">'+escape(code)+'</div>'+
   '<div class="buttons pair"><button class="lg-button" id="copyCode">'+icon('copy')+`${tr('复制登录码')}</button><button class="lg-button primary" data-close>${tr('已保存')}</button></div>`;
 modal('panel',body,tr('保存登录码'));
 $('copyCode').onclick=async()=>{
   try{await navigator.clipboard.writeText(code);$('copyCode').innerHTML=icon('check')+tr('已复制')}
   catch{
      const range=document.createRange();range.selectNodeContents($('accessCode'));getSelection().removeAllRanges();getSelection().addRange(range);
      toast(tr('已选中登录码，请手动复制'))
   }
 };
}
async function profile(){
 const u=state.me;
 const actions=[['homeLibrary','photos',tr('我的相册')],['showPersonal','award',tr('我的作品')],['showMessages','comment',tr('收到的评论')],['getCode','code',u.hasCode?tr('更换登录码'):tr('生成登录码')],['helpMe','book',tr('操作指南')],['signOut','exit',tr('退出登录')]];
 modal('panel',panelHeader(tr('我的账号'))+
   '<div class="identity">'+avatar(u.name)+'<div><h3>'+escape(u.name)+'</h3><p>'+[countLabel(u.works,'件作品'),countLabel(u.likes,'获赞','like'),countLabel(u.views,'浏览','view')].join('　·　')+'</p></div></div>'+
   '<div class="listLinks">'+actions.map(([id,img,label])=>'<button id="'+id+'">'+icon(img)+label+
   (id==='showMessages'&&u.unread?'<b class="unreadText">'+u.unread+` ${tr('条未读')}</b>`:'')+icon('right')+'</button>').join('')+
   `</div><p class="fine">${tr('个人相册仅保存在拍摄时的浏览器。已发布的作品跟随账号。')}`+(u.hasCode?'':tr('建议先生成登录码，便于换设备登录。'))+'</p>',tr('我的账号'),'profile');
 $('homeLibrary').onclick=()=>{$('panel').close();openAlbum()};
 $('showPersonal').onclick=()=>{$('panel').close();showFeed('mine').then(()=>$('ranking').scrollIntoView({block:'start'}))};
 $('showMessages').onclick=inbox;
 $('helpMe').onclick=guide;
 $('getCode').onclick=async()=>{
   if(u.hasCode&&!await confirmAction(tr('更换登录码？'),tr('更换后，旧登录码立即失效。已登录设备仍可使用。'),tr('生成新码')))return;
   const b=$('getCode');if(!b)return;b.disabled=true;
   try{
      const r=await api('/access-code','POST');u.hasCode=true;codePanel(r.code)
   }catch(e){alertError(e)}finally{b.disabled=false}
 };
 $('signOut').onclick=async()=>{
    if(!u.hasCode){
      const win=modal('ask',`<h2>${tr('还没有登录码')}</h2><p>${tr('没有登录码，退出后可能无法找回账号。建议先生成并保存登录码。')}</p>`+
          `<div class="buttons"><button class="lg-button danger" id="exitAnyway">${tr('仍要退出')}</button><button class="lg-button" data-close>${tr('取消')}</button><button class="lg-button primary" id="backUp">${tr('生成登录码')}</button></div>`,tr('还没有登录码'));
      win.returnValue='';
      $('backUp').onclick=()=>win.close('code');$('exitAnyway').onclick=()=>win.close('exit');
      await new Promise(ok=>win.addEventListener('close',ok,{once:true}));
      if(win.returnValue==='code')$('getCode')?.click();
      if(win.returnValue!=='exit')return;
    }else if(!await confirmAction(tr('退出当前账号？'),tr('下次使用登录码重新登录。浏览器里的个人相册会保留。'),tr('退出登录')))return;
    field?.depart();
    try{await api('/logout','POST');forget();location.replace('/')}catch(e){alertError(e)}
 };
}
async function inbox(){
 try{const c=await community();await c.inbox()}catch(e){alertError(e)}
}
$('profileButton').onclick=profile;$('inboxButton').onclick=inbox;$('brand').onclick=()=>{window.scrollTo({top:0,behavior:'smooth'});if($('showMine').getAttribute('aria-pressed')==='true')$('backBoard').click()};
async function showFeed(mode){
 if(!state.me||state.frame||state.disconnected)return;
 try{const c=await community();await Promise.all([c.loadBoard(mode),c.refreshLeaders()])}
 catch(e){alertError(e)}
}
const guideKey='bird.launchTip.v1';
let guided=false;
function dismissLaunchTip(){
 const tip=$('launchTip');
 if(!tip||tip.hidden)return;
 tip.hidden=true;
 $('launch').removeAttribute('aria-describedby');
 $('launch').classList.remove('firstLaunch');
 try{localStorage.setItem(guideKey,'1')}catch{}
}
function welcomePlayer(){
 const tip=$('launchTip'),button=$('launch');
 if(!tip||guided||state.frame||!state.me)return;
 try{if(localStorage.getItem(guideKey))return}catch{}
 guided=true;
 tip.hidden=false;
 button.setAttribute('aria-describedby','launchSteps');
 button.classList.add('firstLaunch');
 $('dismissTip').onclick=()=>{dismissLaunchTip();button.focus({preventScroll:true})};
 requestAnimationFrame(()=>{
   if(tip.hidden||$('lobby').hidden)return;
   if(tip.getBoundingClientRect().bottom>innerHeight)tip.scrollIntoView({block:'nearest'});
   try{localStorage.setItem(guideKey,'1')}catch{}
 })
}
async function prepareMap(){
 try{const {fieldMap}=await import('./map.js');if(!field)field=fieldMap((spot,sun,mode)=>launch(spot,sun,false,mode));field.resize();welcomePlayer()}
 catch(e){alertError(e)}
}
$('openAlbum').onclick=()=>openAlbum();
async function openAlbum(){
 if(state.frame||!state.me)return;
 const account=state.me.id;
 try{
   const {previewLibrary}=await import('./library.js');
   if(state.me?.id===account)await previewLibrary(()=>launch(null,0,true,state.disconnected?'offline':'online'))
 }catch(e){alertError(e)}
}
async function enter(user,local=false){
 if(!local&&remembered()?.id!==user.id)forget();
 state.me=user;window.fieldAccount=user.id;window.fieldName=user.name;
 $('pending').hidden=true;$('gate').hidden=true;$('lobby').hidden=false;
 $('myName').textContent=user.name;
 $('avatar').style.setProperty('--tint',color(user.name));$('avatar').textContent=[...user.name][0].toUpperCase();
 if(local)disconnected();else refreshMe(user);
 clearInterval(accountTimer);
 if(!local)accountTimer=setInterval(()=>{if(!document.hidden&&state.me&&!state.frame&&!state.disconnected)syncMe().catch(()=>{})},25000);
 // A link from the packaged player opens the existing account's board.
 const url=new URL(location.href);
 const mine=!local&&url.searchParams.get('view')==='mine';
 const work=url.searchParams.get('work');
 if(mine)guided=true;
 await Promise.all([prepareMap(),showFeed(mine?'mine':'recommend')]);
 window.PrismFastOptics?.refresh($('lobby'));
 if(mine&&state.me?.id===user.id){
    $('ranking').scrollIntoView({block:'start'});
    if(/^[1-9][0-9]{0,14}$/.test(work||'')){
       try{await (await community()).showWork(Number(work))}catch(e){alertError(e)}
    }
 }
}
function launch(spot,sun,library=false,mode="online"){
 if(state.frame)return;
 if(!library)dismissLaunchTip();
 const frame=document.createElement('iframe');
 field?.depart();
 state.frame=frame;state.library=library;state.y=window.scrollY;
 frame.title=tr('观鸟模拟器 · 雨林河谷');frame.allow='fullscreen; gamepad; autoplay';frame.allowFullscreen=true;
 state.solo=mode==='offline'&&!library;
 const params=new URLSearchParams(library?{album:1,mode}:{place:spot.id,sun,mode});
 if(spot?.id==='custom'){params.set('x',spot.x);params.set('z',spot.z)}
 frame.src='/play?'+params;
 document.body.classList.add('playing');$('gameHost').hidden=false;
 $('gameHost').replaceChildren(frame);frame.focus();history.pushState({inField:true},'',location.href)
}
function leave(back=true){
 if(!state.frame)return;
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 state.frame.contentWindow?.leaveWorld?.();state.frame.remove();state.frame=null;
 $('gameHost').hidden=true;document.body.classList.remove('playing');
 if(back&&history.state?.inField)history.back();
 requestAnimationFrame(()=>{field?.resize();field?.refresh();window.scrollTo(0,state.y);$(state.library?'openAlbum':'launch').focus({preventScroll:true});window.PrismFastOptics?.refresh($('lobby'))});
 if(state.disconnected)return;
 syncMe().catch(()=>{});community().then(c=>c.refreshLeaders());
 if(state.dirty){state.dirty=false;community().then(c=>c.reload())}
}
window.addEventListener('popstate',()=>{if(state.frame)leave(false)});
window.addEventListener('message',async e=>{
 if(!state.frame||e.origin!==location.origin||e.source!==state.frame.contentWindow)return;
 const msg=e.data;
 if(msg?.type==='field:exit'){leave();return}
 if(msg?.type==='field:ready'){state.frame.focus();return}
 if(state.disconnected)return;
 if(msg?.type==='field:cached'&&msg.saved&&state.solo){saveSolo();return}
 if(msg?.type!=='field:publish'||msg.account!==state.me.id)return;
 try{
    const c=await community();if(state.frame?.contentWindow!==e.source)return;
    await c.publish(msg)
 }catch(err){alertError(err)}
});
let reloading=false;
document.addEventListener('sessionlost',()=>{
 if(reloading)return;
 forget();reloading=true;modal('ask',`<h2>${tr('登录状态已变化')}</h2><p>${tr('请刷新页面以继续使用当前账号。已保存的照片仍留在原账号相册里。')}</p><button id="reloadSession" class="lg-button primary wide">${tr('刷新页面')}</button>`,tr('登录状态已变化'));
 $('ask').addEventListener('close',()=>location.replace('/'),{once:true});
 $('reloadSession').onclick=()=>location.replace('/')
});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&state.me&&!state.frame&&!state.disconnected)syncMe().catch(()=>{})
});
async function boot(){
 const last=remembered();
 if(last&&!navigator.onLine)return enter(last,true);
 try{
   const {user}=await api('/me');
   if(user)await enter(user);else{forget();showGate()}
 }catch(e){
   if(!e.status&&last&&!state.me)return enter(last,true);
   $('pending').innerHTML=icon('info')+`${tr('暂时无法连接服务器')}<button id="retry" class="lg-button">${tr('重试')}</button>`;
   $('retry').onclick=()=>location.reload()
 }
}
boot();
