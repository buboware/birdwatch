import {connectGuest} from './itch-session.js';
import {tr} from '../../static/strings.js';
import * as T from 'three';
import {v3,U,clamp,wrap,damp,rad} from './core.js';
import {Photographer} from './observer.js';
const {sin,cos,min,max,hypot}=Math;
const rect=new T.PlaneGeometry(1,1);
function namePlate(name,own,depth){
 const c=document.createElement('canvas'),ctx=c.getContext('2d');
 const font='600 29px system-ui,"PingFang SC",sans-serif';
 ctx.font=font;c.width=62+Math.ceil(ctx.measureText(name).width);c.height=60;
 ctx.font=font;
 ctx.fillStyle='#0a1b19bc';ctx.strokeStyle='#ffffff6f';ctx.lineWidth=1.8;
 ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(1,1,c.width-2,58,28);else ctx.rect(1,1,c.width-2,58);
 ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.arc(22,30,6.8,0,Math.PI*2);ctx.fillStyle=own?'#ffd389':'#79ebbf';ctx.fill();
 ctx.textBaseline='middle';ctx.fillStyle='#ffffff';ctx.fillText(name,40,31);
 const texture=new T.CanvasTexture(c);
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;
 const u={card:U(texture),depthMap:U(depth),anchor:U(new T.Vector2()),probe:U(v3()),probe2:U(v3()),size:U(new T.Vector2()),alpha:U(1)};
 // Sample the resolved scene depth on the GPU. No device readback and
 // no screen-space tag drawn through an intervening wall or rock.
 const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,transparent:true,
   vertexShader:`uniform vec2 anchor,size;
     varying vec2 vUv;
     void main(){vUv=uv;gl_Position=vec4(anchor+(position.xy+vec2(0.,.5))*size,0.,1.);}`,
   fragmentShader:`uniform vec3 probe,probe2;
     uniform sampler2D card,depthMap;
     varying vec2 vUv;
     uniform float alpha;
     void main(){
       float d=texture2D(depthMap,probe.xy).x;
       float e=texture2D(depthMap,probe2.xy).x;
       if(d<probe.z&&e<probe2.z)discard;
       vec4 c=texture2D(card,vUv);gl_FragColor=vec4(c.rgb,c.a*alpha);
     }`});
 const tag=new T.Mesh(rect,m);tag.frustumCulled=false;
 tag.userData.width=c.width*.5;
 return tag
}
const sample=(head,camera,output,dy)=>{
 const p=output.copy(head);p.y+=dy;
 const near=p.clone().sub(camera.position);
 p.addScaledVector(near,-min(.65,.313/max(.02,near.length())));
 p.project(camera).multiplyScalar(.5).addScalar(.5)
};
function project(visitor,tag,camera,fpv){
 const u=tag.material.uniforms,h=visitor.head,p=h.clone();
 p.y+=.204;
 const d=camera.position.distanceTo(h);
 p.project(camera);tag.visible=false;
 if(d>95||p.z>=1||p.z< -1||Math.abs(p.x)>1.04||p.y< -1.1||p.y>1.05)return;
 const k=clamp(1.12-.009*d,.66,1)*clamp(innerHeight/555,.67,1);
 sample(h,camera,u.probe.value,0);sample(h,camera,u.probe2.value,-.265);
 const screen=u.anchor.value;
 screen.set(p.x,p.y);
 if(fpv){
    // Invert the radial distortion of the live analogue feed.
    const x=p.x,y=p.y;
    for(let i=0;i<3;i++)screen.set(x,y).multiplyScalar(1/(.883+.072*screen.lengthSq()))
 }
 u.alpha.value=clamp((95-d)/23)*clamp((d-.32)*3);
 u.size.value.set(2*k*tag.userData.width/innerWidth,2*k*30/innerHeight);
 screen.y+=.011;
 tag.visible=true
}
function close(actor){
 actor.visitor.dispose();actor.tag.removeFromParent();
 actor.tag.material.uniforms.card.value.dispose();actor.tag.material.dispose()
}
const round=x=>Math.round(x*1000)/1000;
function values(w,slot,aim,fly,quad){
 const a=[w.x,w.y,w.z,wrap(w.yaw),w.pitch,clamp((1.716-w.height)/.699),
            slot,+aim,+fly,fly?0:w.vx,fly?0:w.vz,w.cycle%(Math.PI*2),w.mantle?2:w.grounded?0:1];
 if(fly)a.push(...quad.position.toArray());
 return a.map(round)
}
function interpolate(actor,stamp){
    const list=actor.samples;
    const target=stamp-115;
    while(list.length>=2&&list[1].stamp<=target)list.shift();
    const first=list[0],last=list[1];
    if(!last)return first.v.slice();
    const d=clamp((target-first.stamp)/max(1,last.stamp-first.stamp)),a=first.v,b=last.v;
    const s=d<.5?a.slice():b.slice();
    for(const j of [0,1,2,3,4,5,7,9,10,11]){
       s[j]=a[j]+(j===3||j===11?wrap(b[j]-a[j]):b[j]-a[j])*d
    }
    return s
}
const nearby=(a,b)=>hypot(a[0]-b[0],a[2]-b[2]);
export class Company{
 constructor(scene,w,post,walker,untangle,single=false){
   this.scene=scene;this.world=w;this.post=post;this.walker=walker;this.untangle=untangle;
   this.floor=(x,z)=>walker.floor(x,z);
   this.tags=new T.Scene();this.actors=new Map();this.people=new Map();
   this.total=0;this.online=false;this.active=true;this.last=0;this.spawn=true;
   this.look=null;this.identity=[0,window.fieldName||tr('我'),parseInt(window.fieldAccount?.slice(0,4),16)%12||0];this.attempt=0;
   this.single=single;
   this.status=document.getElementById('fieldMode');
   window.leaveWorld=()=>this.stop();
   if(single){this.describe(tr('离线'));return}
   this.connect();
   // A pause freezes the camera, it does not create a second player.
   this.ping=setInterval(()=>{
     const now=performance.now();
     if(this.look&&now-this.last>1600&&this.online)this.transmit(now);
     if(this.online&&now-this.heard>10500)this.socket?.close(4000)
   },1800);
   addEventListener('pagehide',()=>this.stop());
   addEventListener('pageshow',e=>{if(e.persisted&&!this.active)location.reload()});
   document.addEventListener('visibilitychange',()=>{
      if(this.active&&!document.hidden&&!this.socket&&!this.superseded)this.connect()
   })
 }
 describe(text,live=false){
    if(!this.status)return;
    if(this.status.textContent!==text)this.status.textContent=text;
    this.status.classList.toggle('live',live)
 }
 connect(){
    clearTimeout(this.retry);
    if(this.single||!this.active||this.socket||this.superseded)return;
    this.describe(this.attempt?tr('重新连接中'):tr('正在联机'));this.sent=null;
    let ws;
    try{
       if(import.meta.itch)ws=connectGuest();
       else{
          const url=new URL('/ws/field',location.href);
          url.protocol=location.protocol==='https:'?'wss:':'ws:';
          url.searchParams.set('account',window.fieldAccount);
          ws=new WebSocket(url)
       }
       this.socket=ws
    }catch{this.reconnect();return}
    ws.onmessage=e=>{
       if(!this.active||ws!==this.socket)return;
       this.heard=performance.now();
       if(e.data==='=')return;
       const data=JSON.parse(e.data);
       if(data.self){
          this.identity=data.self;this.online=true;
          if(import.meta.itch)window.fieldName=this.identity[1];
          this.attempt=0;
          if(this.look)this.transmit(this.heard);
          return
       }
       const [count,rows]=data;
       this.total=count;
       const status=(count||1)+' '+tr('人在线');
       this.describe(import.meta.itch?this.identity[1]+' · '+status:status,true);
       this.people.clear();
       for(const [id,name,suit,v] of rows)this.people.set(id,{id,name,suit,v,stamp:this.heard});
       if(this.spawn&&this.look&&!this.look[8]){
          this.spawn=false;
          const group=rows.map(row=>row[3]);
          if(group.some(a=>nearby(a,this.look)<.74))this.untangle(group)
       }
    };
    ws.onclose=e=>{
       if(this.socket!==ws)return;
       this.online=false;this.total=0;this.people.clear();this.socket=null;
       if(e.code===4001||e.code===4003||e.code===1008)this.superseded=true;
       if(this.active&&!this.superseded){this.describe(tr('重新连接中'));this.reconnect()}
       else if(this.active)this.describe(tr('已离线'))
    }
 }
 reconnect(){this.retry=setTimeout(()=>this.connect(),min(13000,850*Math.pow(1.7,this.attempt++)))}
 transmit(now){
    const ws=this.socket;
    if(ws?.readyState!==1||ws.bufferedAmount>800||!this.look)return;
    const message=JSON.stringify(this.look),still=message===this.sent;
    if(still&&now-this.last<(this.total>1?126:660))return;
    ws.send(still?'=':message);this.sent=message;this.last=now
 }
 stop(){
    clearInterval(this.ping);clearTimeout(this.retry);this.active=false;this.online=false;
    this.socket?.close(1000);this.socket=null
 }
 step(camera,H,t,dt,slot,aim,fpv,quad){
    const now=performance.now();
    this.look=values(this.walker,slot,aim,fpv,quad);
    if(this.online&&now-this.last>91)this.transmit(now);
    const [own,name,outfit]=this.identity;
    if(fpv)this.people.set(own,{id:own,name,suit:outfit,v:this.look.slice(0,13),stamp:now});
    else this.people.delete(own);
    for(const [id,actor] of this.actors){
       if(this.people.has(id))continue;
       close(actor);this.actors.delete(id)
    }
    this.visible=0;
    for(const [id,row] of this.people){
       let a=this.actors.get(id);
       if(!a){
          const visitor=new Photographer(this.scene,this.world,row.suit);
          const tag=namePlate(row.name,id===own,this.post.target.depthTexture);
          a={visitor,tag,samples:[],lift:row.v[7]};this.actors.set(id,a);this.tags.add(tag)
       }
       if(a.stamp!==row.stamp){
          if(a.samples.length&&nearby(row.v,a.samples.at(-1).v)>3.5)a.samples.length=0;
          a.samples.push(row);a.stamp=row.stamp;
          if(a.samples.length>6)a.samples.shift()
       }
       const p=interpolate(a,now);
       a.lift=damp(a.lift,p[7],15,dt);p[7]=a.lift;
       const d=Math.hypot(camera.position.x-p[0],camera.position.z-p[2],max(0,Math.abs(camera.position.y-p[1]-.9)-.84));
       if(d<.315||d>camera.far+1){
          a.visitor.root.visible=a.tag.visible=false;
          if(a.visitor.shade)a.visitor.shade.visible=false;
          continue
       }
       a.visitor.root.visible=true;a.visitor.pose(p,t,camera,H,this.floor);
       project(a.visitor,a.tag,camera,fpv);
       if(a.tag.visible)this.visible++
    }
 }
 draw(renderer,camera){
    if(!this.visible||document.body.classList.contains('clear'))return;
    const before=renderer.autoClear;
    renderer.autoClear=false;
    try{renderer.setRenderTarget(null);renderer.render(this.tags,camera)}
    finally{renderer.autoClear=before}
 }
 snapshot(frame){
   const list=[];
   const clip=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(frame.projectionMatrix,frame.matrixWorldInverse));
   const sphere=new T.Sphere();
   for(const {visitor:v} of this.actors.values()){
      if(!v.root.visible||!v.a)continue;
      sphere.center.copy(v.root.position);sphere.center.y+=.96;sphere.radius=1.36;
      if(clip.intersectsSphere(sphere))list.push(v.record())
   }
   return list
 }
 stats(){
    return {mode:this.single?"offline":"online",online:this.online,count:this.total,peers:this.people.size-Number(this.people.has(this.identity[0])),
       tags:this.visible,pilot:this.actors.has(this.identity[0]),tiers:[...this.actors.values()].map(r=>r.visitor.tier)}
 }
}
