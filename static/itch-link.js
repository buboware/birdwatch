// This page runs on the account server, never on the shared game host.
'use strict';
const originOfGame='https://html-classic.itch.zone';
const params=new URLSearchParams(location.search);
const zh=params.get('lang')==='zh', share=params.get('action')==='share';
const say=(en,cn)=>zh?cn:en, el=id=>document.getElementById(id);
const channel=location.hash.slice(1);
const openerWindow=window.opener;
const canReply=!!openerWindow&&/^[0-9a-f]{24}$/.test(channel);
let player=null, draft=null, returning=false, finished=false, issued=false;
const text=(id,value)=>{el(id).textContent=value};
const fail=e=>text('error',e.message||say('Connection failed. Try again.','连接中断，请重试。'));
function heading(a,b=''){text('headline',a);text('message',b)}
function send(type,extra={}){
 if(canReply&&!openerWindow.closed)openerWindow.postMessage({type,channel,...extra},originOfGame)
}
async function api(path,body){
 const headers={'X-Bird-Request':'1'};
 if(player)headers['X-Bird-User']=player.id;
 const opt={credentials:'same-origin',cache:'no-store',headers};
 if(body){headers['Content-Type']='application/json';opt.method='POST';opt.body=JSON.stringify(body)}
 let response;
 try{response=await fetch('/api/'+path,opt)}catch{throw Error(say('Could not reach the forest. Try again.','暂时连不上服务器，请稍后再试。'))}
 const data=await response.json().catch(()=>({}));
 if(!response.ok){
   const message={401:'Your login code or session has expired. Try again.',403:'Open this page from the game.',409:'That name is taken, or your account has changed.',422:'Check your entry and try again.',429:'Please wait a moment before trying again.'};
   throw Error(zh&&typeof data.detail==='string'?data.detail:(message[response.status]||say('Please refresh and try again.','请刷新页面重试。')))
 }
 return data
}
function mode(login){
 returning=login;
 for(const [id,on] of [['new',!login],['returning',login]])el(id).setAttribute('aria-pressed',String(on));
 text('label',login?say('Website login code','官网登录码'):say('Player name','玩家名'));
 el('value').type=login?'password':'text';
 el('value').maxLength=login?100:16;el('value').value='';
 el('value').placeholder=login?say('From your profile on the website','在官网头像菜单中获取'):say('1–16 letters or numbers','1–16 个汉字、字母或数字');
 el('value').autocomplete=login?'current-password':'username';
 text('submit',login?say('Sign in','登录'):say('Create account','创建账号'));
 text('error','')
}
async function display(){
 if(finished)return;
 el('signin').hidden=true;el('identity').hidden=true;
 if(!player){
    heading(say('One name in both forests','两端共用一个名字'),say('Create a player here or sign in with your website login code.','创建的账号在官网和 itch.io 通用。已有账号可以使用官网登录码。'));
    mode(false);el('signin').hidden=false;return
 }
 if(share){
    if(!canReply){
       heading(say('The game window is unavailable','无法连接游戏窗口'),say('Allow pop-ups and open this page again from the album.','请允许弹出窗口，然后从相册重新打开。'));
       return
    }
    if(!draft){heading(say('Waiting for your photo…','正在读取照片…'));return}
    if(draft.account&&draft.account!==player.id){
       heading(say('The signed-in name changed','登录账号已变更'),say('Return to the game menu and reconnect your account.','请返回游戏主菜单，重新连接账号。'));return
    }
    const previous=await api('by-shot/'+draft.shot);
    if(previous.id){posted(previous.id,true);return}
    el('preview').src=draft.jpeg; el('photo').hidden=false;
    el('caption').placeholder=Array.from(draft.subject).slice(0,40).join('');
    heading(say('Share this photo?','发布这张照片？'));
    text('explain',say('Your name and photo will be public on the community board.','照片和玩家名将在官网作品排行榜上公开展示。'));
    text('confirm',say('Publish photo','确认发布'))
 }else{
    heading(say('Use this name on itch.io?','在 itch.io 使用这个名字？'));
    text('explain',say('Use your website name for this play session, for up to six hours. Other players in the forest can see your name. Photos stay in this browser until you share them.','在本次游戏中使用官网身份，最长六小时。联机时附近玩家能看到你的名字，照片由你决定是否发布。'));
    text('confirm',say('Connect to the game','连接游戏'))
 }
 text('name',player.name);text('avatar',Array.from(player.name)[0].toUpperCase());
 el('identity').hidden=false
}
function posted(id,exists){
 finished=true;el('identity').hidden=true;
 heading(exists?say('Already on the photo board','这张照片已发布'):say('Photo published','照片已发布'),say('You can return to your album now.','可以返回相册继续游戏。'));
 el('site').href='/?view=mine&work='+id+'&lang='+(zh?'zh':'en');
 text('site',say('See photo and comments ↗','查看作品和评论 ↗'));
 send('bird:published',{id})
}
el('confirm').onclick=async()=>{
 if(!player||finished||issued)return;
 text('error','');el('confirm').disabled=true;
 try{
    if(share){
       const {shot,jpeg,subject,lens,mm,sun}=draft;
       const r=await api('photos',{account:player.id,shot,jpeg,subject,lens,mm,sun,title:el('caption').value.trim(),note:''});
       posted(r.photo.id,r.exists);return
    }
    const {code}=await api('itch/link',{});
    issued=true;
    el('identity').hidden=true;el('result').hidden=false;
    heading(say('Return to the game','返回游戏'),say('If the game asks for a pairing code, enter this one within two minutes. Use it only in Birdwatching Simulator.','如果游戏提示输入配对码，请在两分钟内输入下方一次性配对码。仅在《观鸟模拟器》的游戏窗口中使用。'));
    text('code',code.slice(0,5)+' '+code.slice(5));
    text('copy',say('Copy pairing code','复制配对码'));
    send('bird:code',{code});
    el('copy').onclick=async()=>{
       try{await navigator.clipboard.writeText(code);text('copy',say('Copied','已复制'))}
       catch{const range=document.createRange();range.selectNodeContents(el('code'));getSelection().removeAllRanges();getSelection().addRange(range)}
    };
    setTimeout(()=>{
       if(finished)return;
       el('result').hidden=true;issued=false;
       heading(say('Pairing code expired','配对码已过期'),say('Refresh this page to request a new one.','刷新此页面即可重新申请。'))
    },120000)
 }catch(e){fail(e)}
 finally{el('confirm').disabled=false}
};
el('signin').onsubmit=async e=>{
 e.preventDefault();text('error','');el('submit').disabled=true;
 try{
    const s=el('value').value.trim();
    const r=returning?await api('login',{code:s}):await api('register',{name:s});
    el('value').value='';player=r.user;
    await display()
 }catch(e){fail(e)}
 finally{el('submit').disabled=false}
};
el('new').onclick=()=>mode(false);el('returning').onclick=()=>mode(true);
el('close').onclick=()=>window.close();
document.documentElement.lang=zh?'zh-CN':'en';
document.title=say('Birdwatching Simulator','观鸟模拟器')+' · itch.io';
text('brand',say('Birdwatching Simulator','观鸟模拟器'));
text('headline',say('Connecting…','正在连接…'));
text('new',say('New player','新玩家'));text('returning',say('Use login code','用登录码'));
text('description',say('Title (optional)','标题（可选）'));
text('site',say('Visit the website ↗','前往官网 ↗'));el('site').href='/?lang='+(zh?'zh':'en');
text('close',say('Close','关闭'));
let ready=false;
window.addEventListener('message',event=>{
 const data=event.data;
 if(!canReply||event.origin!==originOfGame||event.source!==openerWindow||data?.channel!==channel||finished)return;
 if(share&&data.type==='bird:draft'&&!draft){
    const d=data.draft;
    if(!d||typeof d.jpeg!=='string'||!d.jpeg.startsWith('data:image/jpeg;base64,')||d.jpeg.length>3000000||
       typeof d.subject!=='string'||!/^\d{13}-[a-z0-9]{2,36}$/.test(d.shot))return;
    draft=d;if(ready)display().catch(fail)
 }else if(!share&&issued&&data.type==='bird:linked'){
    finished=true;el('result').hidden=true;
    heading(say('Connected','连接成功'),say('Switch back to the game to start playing.','返回游戏即可开始。'));
    setTimeout(()=>window.close(),650)
 }
});
if(share)send('bird:ready');
api('me').then(r=>{player=r.user;ready=true;return display()}).catch(fail);
