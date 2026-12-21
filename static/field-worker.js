// Only public application files. The player database, session replies, user
// photographs, uploads and WebSocket traffic never pass through this cache.
const shell="bird-shell-0e2c46cf61d32889eba1";
const files=[
  "/",
  "/play?mode=offline",
  "/static/air.js",
  "/static/app.css",
  "/static/app.js",
  "/static/boot.js",
  "/static/cartographer.js",
  "/static/community.css",
  "/static/community.js",
  "/static/expedition.json",
  "/static/feedback.js",
  "/static/field-loader.js",
  "/static/gestures.css",
  "/static/gestures.js",
  "/static/home.css",
  "/static/icons.js",
  "/static/itch-link.js",
  "/static/language.css",
  "/static/leaders.js",
  "/static/library.js",
  "/static/local.js",
  "/static/locale.js",
  "/static/map.js",
  "/static/mark.svg",
  "/static/offline.js",
  "/static/photos/14-full.webp",
  "/static/prism/fast.css",
  "/static/prism/jelly.js",
  "/static/prism/optical.js",
  "/static/prism/transport.js",
  "/static/prism/transport.png",
  "/static/prism.css",
  "/static/scene.js",
  "/static/strings.js",
  "/static/strips.js",
  "/static/terrain.js",
  "/static/traces.svg",
  "/static/ui.js"
];
const allowed=new Set(files);
const optics='/static/prism/transport.png';
// The texture is optional. Cache it for offline use only on devices that
// create the desktop glass layer. Keep it out of the phone's install queue.
self.addEventListener('message',event=>{
  if(event.data!=='desktop-optics'||event.origin!==self.location.origin)return;
  event.waitUntil((async()=>{
    const cache=await caches.open(shell);
    if(!await cache.match(optics))await cache.add(new Request(optics,{redirect:'error'}));
  })().catch(()=>{}))
});
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const store=await caches.open(shell);
  // A failed update leaves the previous worker and its complete cache in place.
  await store.addAll(files.filter(path=>path!==optics).map(path=>new Request(path,{
    cache:'no-cache',credentials:'same-origin',redirect:'error'
  })));
  await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
    if(key.startsWith('bird-shell-')&&key!==shell)await caches.delete(key)
  }
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('Range'))return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  let key=url.pathname;
  if(key==='/play'){
    if(url.searchParams.get('mode')!=='offline'||req.mode!=='navigate')return;
    key='/play?mode=offline'
  }else if(key==='/'&&req.mode!=='navigate')return;
  if(!allowed.has(key))return;
  event.respondWith((async()=>{
    if(self.navigator.onLine!==false){
      try{return await fetch(req)}catch{}
    }
    const copy=await caches.match(key,{cacheName:shell});
    return copy||fetch(req)
  })())
});
