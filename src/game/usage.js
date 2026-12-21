import {trackPlay as trackGuest} from './itch-session.js';
// The server measures time between pulses. No position, wildlife or camera
// data is sent. A new visit starts on the first rendered frame, never on load.
export const trackPlay=import.meta.itch?trackGuest:trackSite;
function trackSite(win=window){
 const doc=win.document;
 if(!win.fieldAccount||win.parent?.fieldDisconnected)return ()=>{};
 const bytes=win.crypto.getRandomValues(new Uint8Array(12));
 const tab=Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
 const headers={'Content-Type':'application/json','X-Bird-Request':'1','X-Bird-User':win.fieldAccount};
 let paused=false,away=false,closed=false,playing=false,seq=0,timer;
 function send(action){
    if(!win.navigator.onLine)return;
    const body=JSON.stringify({tab,seq:++seq,action});
    win.fetch('/api/playtime',{method:'POST',credentials:'same-origin',headers,body,
       keepalive:action==='stop'}).catch(()=>{});
 }
 function sync(){
    const active=!closed&&!away&&!paused&&!doc.hidden&&win.navigator.onLine;
    if(active===playing)return;
    playing=active;
    win.clearInterval(timer);
    if(active){
       send('start');
       timer=win.setInterval(()=>send('pulse'),15000)
    }else send('stop')
 }
 doc.addEventListener('visibilitychange',sync);
 win.addEventListener('online',sync);
 win.addEventListener('offline',sync);
 win.addEventListener('pagehide',()=>{away=true;sync()});
 win.addEventListener('pageshow',()=>{away=false;sync()});
 // Removing a same-origin iframe on return to the lobby can skip pagehide.
 const leave=win.leaveWorld;
 win.leaveWorld=()=>{closed=true;sync();leave?.()};
 sync();
 return value=>{paused=value;sync()}
}
