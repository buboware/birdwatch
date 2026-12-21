// Only a tab-scoped multiplayer seat lives here. The site keeps the login
// cookie and asks for a separate confirmation before publishing each photo.
const key='buboware.5688087.seat';
export const endpoint='wss://bird.fuse.science/ws/itch';
const website='https://bird.fuse.science';
export function forget(){
 try{sessionStorage.removeItem(key)}catch{}
}
export function account(){
 try{
    const info=JSON.parse(sessionStorage.getItem(key));
    if(info&&info.expires>Date.now()&&/^[a-f0-9]{48}$/.test(info.ticket)
       &&/^[a-f0-9]{24}$/.test(info.id)&&typeof info.name==='string')return info
 }catch{}
 forget();return null
}
function contact(data){
 return new Promise((resolve,reject)=>{
    const ws=new WebSocket(endpoint);
    const timer=setTimeout(()=>{ws.close();reject(Error('timeout'))},11000);
    ws.onopen=()=>ws.send('v1/'+data);
    ws.onmessage=e=>{
       try{resolve(JSON.parse(e.data))}catch{reject(Error('reply'))}
       ws.close(1000)
    };
    ws.onclose=()=>{clearTimeout(timer);reject(Error('closed'))}
 })
}
export async function pair(code){
 const r=await contact('link/'+code);
 if(!r.link)return null;
 sessionStorage.setItem(key,JSON.stringify(r.link));
 return account()
}
export async function check(){
 const saved=account();
 if(!saved)return null;
 const result=await contact('check/'+saved.ticket);
 if(account()?.ticket!==saved.ticket)return account();
 if(result.linked===saved.id)return saved;
 forget();return null
}
export function disconnect(){
 const info=account();forget();
 if(info)contact('unlink/'+info.ticket).catch(()=>{})
}
let detach;
export function popup(action,lang,handle){
 detach?.();
 const nonce=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
 const path=website+'/itch?action='+action+'&lang='+lang+'#'+nonce;
 const target=window.open(path,'_blank','popup,width=535,height=715,scrollbars=yes,resizable=yes');
 if(!target)return false;
 const reply=(type,extra={})=>target.postMessage({type,channel:nonce,...extra},website);
 const receive=event=>{
    if(event.origin!==website||event.source!==target||event.data?.channel!==nonce)return;
    handle(event.data,reply)
 };
 addEventListener('message',receive);
 const timer=setInterval(()=>{if(target.closed)close()},1000);
 const close=()=>{clearInterval(timer);removeEventListener('message',receive)};
 detach=close;
 return true
}
export function postPhoto(draft,lang,posted){
 const info=account();
 return popup('share',lang,(msg,reply)=>{
    if(msg.type==='bird:ready')reply('bird:draft',{draft:{...draft,account:info?.id||null}});
    if(msg.type==='bird:published'&&Number.isSafeInteger(msg.id))posted(msg.id)
 })
}
