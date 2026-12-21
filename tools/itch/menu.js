import {account,check,disconnect,pair,popup} from '../../src/game/itch-account.js';

const el=id=>document.getElementById(id);
const panel=el('accountPanel'),entry=el('code'),login=el('connect'),out=el('disconnect');
const en=()=>document.documentElement.lang==='en';
const say=(a,b)=>en()?a:b;
const note=(a,b)=>{el('status').textContent=say(a,b)};
let busy=false;
function show(){
 const me=account();
 el('handle').textContent=me?.name||say('Sign in','登录');
 login.hidden=!!me;out.hidden=!me;
 el('accountName').textContent=me?.name||say('Your website account','你的观鸟账号');
 el('accountIntro').textContent=me?
    say('This tab is connected. Your name and posts are shared with the website. Each browser keeps its own album.','此标签页已连接官网。两端共用名字和已发布的作品，未发布的照片保留在当前浏览器。'):
    say('Use the same name in both games. Sign in or create a player on bird.fuse.science, then return here.','在官网注册或登录，确认连接后返回。网页和 itch.io 使用同一个玩家名。')
}
async function redeem(raw,reply){
 if(busy||!panel.open||account())return;
 const code=raw.toUpperCase().replace(/[\s-]/g,'');
 if(!/^[A-HJ-NP-Z2-9]{10}$/.test(code)){note('Enter the 10-character pairing code.','请输入 10 位配对码。');return}
 busy=true;el('pair').disabled=true;
 note('Connecting…','正在连接…');
 try{
    const me=await pair(code);
    if(!me){note('Code expired or already used. Request another on the website.','配对码已失效，请在官网重新获取。');return}
    show();entry.value='';reply?.('bird:linked');panel.close()
 }catch{
    note('Could not connect. Allow browser storage and check your connection.','连接失败，请检查网络并允许浏览器存储。')
 }finally{busy=false;el('pair').disabled=false}
}
el('account').onclick=()=>{
 if(busy)return;
 show();entry.value='';el('status').textContent='';
 panel.showModal()
};
el('closeAccount').onclick=()=>panel.close();
el('website').onclick=()=>{
 if(!popup('connect',en()?'en':'zh',(msg,reply)=>{
    if(msg.type==='bird:code'&&typeof msg.code==='string')redeem(msg.code,reply)
 })){
    note('Open bird.fuse.science/itch and enter the pairing code below.','打开 bird.fuse.science/itch 获取配对码。')
 }else note('Confirm in the other tab. If the connection is blocked, enter the pairing code here.','请在官网确认。如未自动连接，在这里输入配对码。')
};
el('pairForm').onsubmit=e=>{e.preventDefault();redeem(entry.value)};
out.onclick=()=>{disconnect();show();panel.close()};
new MutationObserver(show).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
show();
if(account())check().then(show).catch(()=>{});
