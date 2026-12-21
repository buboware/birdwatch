// Guest sockets are independent of website accounts. The random tab key is
// used only to merge overlapping intervals when reconnecting to the reserve.
import {account,endpoint,forget} from './itch-account.js';
const linked=account();
let token, socket=null, started=false, paused=false, gone=false, retry, timer;
function id(){
 if(token)return token;
 const key='buboware.5688087.visit';
 try{token=sessionStorage.getItem(key)}catch{}
 if(!/^[a-f0-9]{24}$/.test(token)){
    token=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');
    try{sessionStorage.setItem(key,token)}catch{}
 }
 return token
}
function playing(){return started&&!gone&&!paused&&!document.hidden}
let last=false;
function sync(){
 if(!socket||socket.readyState!==1)return;
 const live=playing();
 if(live!==last){last=live;socket.send(live?'+':'-')}
}
export function connectGuest(solo=false){
 const ws=new WebSocket(endpoint);
 socket=ws;
 ws.addEventListener('open',()=>{
    if(gone||ws!==socket){ws.close(1000);return}
    last=playing();
    const hello=['v1',solo?'solo':'live',last?1:0,id()];
    if(linked)hello.push(linked.ticket);
    ws.send(hello.join('/'))
 });
 ws.addEventListener('close',e=>{
    if(e.code===4003&&linked&&account()?.ticket===linked.ticket)forget();
    if(ws===socket)socket=null
 });
 return ws
}
function connectSolo(){
 clearTimeout(retry);
 if(socket||gone||document.hidden||!navigator.onLine)return;
 try{
    const s=connectGuest(true);
    s.addEventListener('close',e=>{
       if(!gone&&e.code!==1008&&e.code!==4003)retry=setTimeout(connectSolo,30000)
    })
 }catch{}
}
export function trackPlay(){
 started=true;
 const solo=window.singlePlayer;
 if(solo){
    connectSolo();
    addEventListener('online',connectSolo);
    timer=setInterval(()=>{
       if(socket?.readyState===1)socket.send('=')
    },13000)
 }
 sync();
 document.addEventListener('visibilitychange',()=>{
    if(solo&&!document.hidden)connectSolo();
    sync()
 });
 function stop(){
    gone=true;clearInterval(timer);clearTimeout(retry);
    sync();socket?.close(1000);socket=null
 }
 addEventListener('pagehide',stop);
 if(solo)addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 const leave=window.leaveWorld;
 window.leaveWorld=()=>{stop();leave?.()};
 return value=>{paused=value;sync()}
}
