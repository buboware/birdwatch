/* PRISM 37 Fast. Immutable baked optical transport + current backdrop.
 * One shared GPU sampler, no ray tracing, optical integration, per-control
 * canvas, CPU pixel raster, readback or per-frame layout discovery.
 * Draws are demand-driven; only active finite native motion keeps a clock.
 */
(() => {
  'use strict';
  if(window.PrismFastOptics)return;
  const SELECTOR='.lg-surface,.lg-veil,.lg-button,.lg-badge,.lg-chip,.lg-avatar,.lg-input,.lg-select,.lg-textarea,.prism-select-trigger,.lg-list-row,.switch-knob,.range-thumb,.segment-lens,.flow-lens';
  const SKIP='.lg-no-optics,.lg-veil,.lg-spinner,.lg-progress,.lg-switch,.lg-range-wrap,.lg-segmented,.lg-toolbar,.lg-dock,.lg-stepper,.lg-split,.lg-dock-frost,input[type="checkbox"],input[type="radio"],input[type="range"],input[type="hidden"],input[type="file"]';
  const LIMIT=96,MAX_PIXELS=1800000,MAX_DPR=1.5;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const ignored=el=>!!el?.closest?.('[data-prism-virtual-managed],[data-prism-optical-ignore],[data-prism-live-canvas]');
  const neutral={x:0,y:0,sx:1,sy:1,rotate:0,skew:0,running:false,held:false};
  const finite=(n,f=0)=>Number.isFinite(Number(n))?Number(n):f;
  function profileOf(el){
    if(!(el instanceof Element)||ignored(el)||el.matches(SKIP))return null;
    if(['flat','track'].includes(el.dataset.lgLayer)||el.matches('.lg-button.ghost'))return null;
    if(el.matches('.switch-knob,.range-thumb'))return 'thumb';
    if(el.matches('.segment-lens,.flow-lens'))return 'segment';
    if(el.matches('.lg-input,.lg-textarea,.lg-select,.prism-select-trigger,input,textarea,select'))return 'field';
    if(el.matches('.lg-button.icon-only,.lg-avatar'))return 'round';
    if(el.matches('.lg-badge,.lg-chip,.lg-data-sort'))return 'badge';
    if(el.matches('.lg-list-row'))return 'row';
    if(el.matches('.lg-button'))return el.parentElement?.matches('.lg-toolbar,.lg-stepper,.lg-split,.lg-chip,.lg-segmented,.lg-flow-group')?null:'button';
    return el.matches('.lg-card,.hero-card,.hero-lens,.overlay-pane,.lg-floating-surface,.prism-select-listbox,.lg-surface')?'card':null;
  }
  const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3]];
  const affine=(a,b)=>[...mul(a,b),a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  function inverse(m){const d=m[0]*m[3]-m[1]*m[2];if(Math.abs(d)<1e-9)return null;const a=m[3]/d,b=-m[1]/d,c=-m[2]/d,e=m[0]/d;return[a,b,c,e,-a*m[4]-c*m[5],-b*m[4]-e*m[5]];}
  const point=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
  function linear(text){
    const values=String(text||'').match(/matrix(3d)?\(([^)]+)\)/);if(!values)return [1,0,0,1];
    const v=values[2].split(',').map(Number);return values[1]?[v[0],v[1],v[4],v[5]]:v.slice(0,4);
  }
  // CSS additive transform order: native × translate × rotate × skew × scale.
  function compose(model,size,pose=neutral){
    const a=model.slice(0,4),r=finite(pose.rotate)*Math.PI/180,k=Math.tan(finite(pose.skew)*Math.PI/180),c=Math.cos(r),s=Math.sin(r);
    const p=mul([c,s,-s,c],mul([1,0,k,1],[finite(pose.sx,1),0,0,finite(pose.sy,1)]));
    const b=mul(a,p),x=size[0]/2,y=size[1]/2;
    const cx=model[4]+a[0]*(x+finite(pose.x))+a[2]*(y+finite(pose.y));
    const cy=model[5]+a[1]*(x+finite(pose.x))+a[3]*(y+finite(pose.y));
    return [b[0],b[1],b[2],b[3],cx-b[0]*x-b[2]*y,cy-b[1]*x-b[3]*y];
  }
  function uncompose(model,size,pose=neutral){
    const r=finite(pose.rotate)*Math.PI/180,k=Math.tan(finite(pose.skew)*Math.PI/180),c=Math.cos(r),s=Math.sin(r);
    const p=mul([c,s,-s,c],mul([1,0,k,1],[finite(pose.sx,1),0,0,finite(pose.sy,1)])),det=p[0]*p[3]-p[1]*p[2];
    if(Math.abs(det)<1e-8)return model.slice();
    const a=mul(model.slice(0,4),[p[3]/det,-p[1]/det,-p[2]/det,p[0]/det]),x=size[0]/2,y=size[1]/2;
    const cx=model[4]+model[0]*x+model[2]*y,cy=model[5]+model[1]*x+model[3]*y;
    return [...a,cx-a[0]*(x+finite(pose.x))-a[2]*(y+finite(pose.y)),cy-a[1]*(x+finite(pose.x))-a[3]*(y+finite(pose.y))];
  }
  function corners(model,size,pad=0){
    const points=[[-pad,-pad],[size[0]+pad,-pad],[-pad,size[1]+pad],[size[0]+pad,size[1]+pad]].map(([x,y])=>[model[0]*x+model[2]*y+model[4],model[1]*x+model[3]*y+model[5]]);
    const left=Math.min(...points.map(p=>p[0])),top=Math.min(...points.map(p=>p[1])),right=Math.max(...points.map(p=>p[0])),bottom=Math.max(...points.map(p=>p[1]));
    return {left,top,right,bottom,width:right-left,height:bottom-top};
  }
  const intersect=(a,b)=>({left:Math.max(a.left,b.left),top:Math.max(a.top,b.top),right:Math.min(a.right,b.right),bottom:Math.min(a.bottom,b.bottom)});
  const urlValue=value=>{const m=String(value||'').trim().match(/^url\(["']?([\s\S]*?)["']?\)$/);return m?m[1]:'';};
  function easingTable(value){
    const presets={ease:[.25,.1,.25,1],'ease-in':[.42,0,1,1],'ease-out':[0,0,.58,1],'ease-in-out':[.42,0,.58,1]};
    let p=presets[value];if(!p){const m=String(value||'').match(/^cubic-bezier\(([^)]+)\)$/);if(m)p=m[1].split(',').map(Number);}if(!p||p.length!==4||p.some(v=>!Number.isFinite(v)))return null;
    const at=(t,a,b)=>3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*b+t*t*t,table=[];
    for(let i=0;i<=64;i++){const x=i/64;let lo=0,hi=1;for(let n=0;n<14;n++){const mid=(lo+hi)/2;if(at(mid,p[0],p[2])<x)lo=mid;else hi=mid;}table.push(i===0?0:i===64?1:at((lo+hi)/2,p[1],p[3]));}return table;
  }
  const eased=(table,t)=>{t=clamp(t,0,1);if(!table)return t;const x=t*64,i=Math.min(63,Math.floor(x));return table[i]+(table[i+1]-table[i])*(x-i);};
  class LiveOptics {
    constructor(){
      this.records=new Map();this.visible=new Set();this.pending=new Set();this.roots=new Set();this.ready=new Set();this.listeners=[];this.scanning=null;
      this.hints=new WeakMap();this.styles=new WeakMap();this.scrollPositions=new WeakMap();this.scrollDependents=new WeakMap();this.windowDependents=new Set();this.opacityAnimations=new WeakMap();this.windowScroll={x:window.scrollX||0,y:window.scrollY||0};this.epoch=0;this.serial=0;this.frame=0;this.idleFrame=0;this.resizeTimer=0;this.cleanup=false;
      this.destroyed=false;this.failed=false;this.lost=false;this.scrollActive=false;this.needScope=true;this.scope=document.body;this.scopePending=false;this.waitingAnimations=new WeakSet();
      this.viewport={width:Math.max(1,window.innerWidth||1024),height:Math.max(1,window.innerHeight||768)};
      this.modelUniform=new Float32Array(9);this.modelUniform[8]=1;
      this.scene=document.body.dataset.scene||'paper';this.customSource='';this.sceneTextures=new Map();this.textureRequests=new Map();this.background=null;this.backgroundToken=0;this.atlasReady=false;
      this.stats={frames:0,drawCalls:0,lastDrawn:0,peakDrawn:0,geometryReads:0,styleReads:0,atlasUploads:0,backgroundUploads:0,scopeChanges:0,failures:0,bindingBatches:0,maxDrawMs:0,scrollEvents:0,unrelatedScrollEvents:0,ignoredMutationBatches:0};
      this.transparency=matchMedia('(prefers-reduced-transparency: reduce)');this.contrast=matchMedia('(forced-colors: active)');this.moreContrast=matchMedia('(prefers-contrast: more)');
      this.canvas=document.createElement('canvas');this.canvas.dataset.prismLiveCanvas='true';this.canvas.dataset.prismOpticalIgnore='true';this.canvas.setAttribute('aria-hidden','true');this.canvas.setAttribute('inert','');this.canvas.hidden=true;
      document.body.prepend(this.canvas);document.body.dataset.prismLiveScope='true';
      this.initGL();
      this.io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
        for(const entry of entries){const r=this.records.get(entry.target);if(!r)continue;r.near=entry.isIntersecting;
          if(r.near){this.visible.add(r);this.pending.add(r);this.ro?.observe(r.el);}else{this.visible.delete(r);this.pending.delete(r);this.ro?.unobserve(r.el);this.unready(r);}}
        this.scheduleWork();this.scheduleDraw();
      },{rootMargin:'180px 80px',threshold:0}):null;
      this.ro=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
        let reflow=false;for(const entry of entries){const r=this.records.get(entry.target);if(!r)continue;const box=entry.borderBoxSize?.[0]||entry.borderBoxSize;
          if(box&&r.size&&Math.abs(box.inlineSize-r.size[0])<.25&&Math.abs(box.blockSize-r.size[1])<.25)continue;
          r.dirty=true;if(!this.moving(r.el)){this.pending.add(r);reflow=true;}}
        if(reflow)this.invalidateLayout();this.scheduleWork();
      }):null;
      this.mo=typeof MutationObserver==='function'?new MutationObserver(changes=>{
        let layout=false,changed=false;
        for(const change of changes){if(ignored(change.target))continue;
          changed=true;
          if(change.type==='childList'){
            for(const node of change.addedNodes||[])if(node instanceof Element&&!ignored(node)){this.roots.add(node);layout=true;}
            if([...change.removedNodes||[]].some(node=>node instanceof Element&&!ignored(node))){this.cleanup=true;layout=true;}
          }else if(change.target===document.body&&['data-scene','data-custom-dark'].includes(change.attributeName)){this.setScene(document.body.dataset.scene);}
          else if(change.target instanceof Element){
            const r=this.records.get(change.target);if(r){r.reclassify=true;r.dirty=true;if(r.near)this.pending.add(r);}
            else if(change.target.matches(SELECTOR))this.roots.add(change.target);
            if(['hidden','inert','data-lg-dismissing'].includes(change.attributeName))layout=true;
          }
        }
        // Virtualized native rows do not own optical layers. An ignored
        // subtree must not wake the shared GPU merely because its rows recycle.
        if(!changed){this.stats.ignoredMutationBatches++;return;}
        if(layout){this.needScope=true;this.invalidateLayout();}this.scheduleWork();this.scheduleDraw();
      }):null;
      this.mo?.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','inert','data-lg-layer','data-prism-quality','data-scene','data-custom-dark','data-lg-dismissing']});
      this.on(window,'scroll',event=>this.scrolled(event),{passive:true,capture:true});
      this.on(document,'prism:scrollstate',event=>{this.scrollActive=!!event.detail?.active;if(this.scrollActive)this.cancelWork();else this.scheduleWork();});
      this.on(window,'resize',()=>{this.clearReady();this.cancelDraw();this.canvas.hidden=true;clearTimeout(this.resizeTimer);this.resizeTimer=setTimeout(()=>{
        this.resizeTimer=0;this.viewport={width:Math.max(1,window.innerWidth||1024),height:Math.max(1,window.innerHeight||768)};this.resizeCanvas();this.invalidateLayout();this.scheduleWork();this.scheduleDraw();
      },100);},{passive:true});
      this.on(document,'visibilitychange',()=>{if(document.hidden){this.cancelWork();this.cancelDraw();}else{this.invalidateLayout();this.scheduleWork();this.scheduleDraw();}});
      this.on(document,'pointerup',()=>{for(const r of this.visible)if(r.dirty)this.pending.add(r);this.scheduleWork();this.scheduleDraw();},{passive:true});
      this.on(document,'pointercancel',()=>this.scheduleDraw(),{passive:true});
      this.on(document,'prism:before-overlay',()=>queueMicrotask(()=>{this.needScope=true;this.invalidateLayout();this.scheduleWork();this.scheduleDraw();}));
      this.on(window,'prism:ready',()=>this.refresh());
      this.on(window,'prism:motionchange',()=>this.scheduleDraw());
      this.on(window,'pagehide',event=>{if(event.persisted){this.cancelWork();this.cancelDraw();}else this.destroy();});this.on(window,'pageshow',()=>{this.refresh();this.scheduleDraw();});
      for(const media of [this.transparency,this.contrast,this.moreContrast])if(media?.addEventListener)this.on(media,'change',()=>{if(this.disabled()){this.clearReady();this.canvas.hidden=true;this.cancelDraw();}else{this.invalidateLayout();this.scheduleWork();this.scheduleDraw();}});
      this.on(this.canvas,'webglcontextlost',event=>{event.preventDefault();this.lost=true;this.clearReady();this.canvas.hidden=true;this.cancelDraw();});
      this.on(this.canvas,'webglcontextrestored',()=>{this.lost=false;this.failed=false;this.sceneTextures.clear();this.textureRequests.clear();this.atlasReady=false;this.background=null;this.initGL();this.scheduleDraw();});
      this.refresh();
    }
    on(target,type,fn,options){target.addEventListener(type,fn,options);this.listeners.push([target,type,fn,options]);}
    disabled(){return !!(this.transparency.matches||this.contrast.matches||this.moreContrast.matches);}
    moving(el){const pose=window.PrismJelly?.sampleMotion?.(el);return !!(pose?.running||pose?.held);}
    initGL(){
      const T=window.PrismFastTransport;if(!T){this.failed=true;return;}
      try{
        const gl=this.canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw new Error('WebGL unavailable');this.gl=gl;
        const shader=(kind,source)=>{const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const error=gl.getShaderInfoLog(s);gl.deleteShader(s);throw new Error(error);}return s;};
        const vs=shader(gl.VERTEX_SHADER,T.vertex),fs=shader(gl.FRAGMENT_SHADER,T.fragment),program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
        if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));this.program=program;gl.useProgram(program);
        this.locations={};for(const name of ['uViewport','uSize','uPadding','uModel','uOptics','uBackdrop','uAtlasSize','uField','uSource','uSourceScreen','uSceneUV','uRadius','uOpacity','uDisplacementScale'])this.locations[name]=gl.getUniformLocation(program,name);
        this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),gl.STATIC_DRAW);
        const at=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
        gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
        gl.uniform1i(this.locations.uOptics,0);gl.uniform1i(this.locations.uBackdrop,1);gl.uniform2f(this.locations.uAtlasSize,T.atlas.width,T.atlas.height);
        this.resizeCanvas();
        const paper=this.newTexture();gl.bindTexture(gl.TEXTURE_2D,paper);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));this.sceneTextures.set('paper',{texture:paper,width:1,height:1,cover:false});
        this.atlasTexture=this.newTexture();this.atlasImage=new Image();const image=this.atlasImage;
        image.onload=()=>{if(this.destroyed||this.lost||this.atlasImage!==image)return;try{this.upload(this.atlasTexture,image);this.atlasReady=true;this.stats.atlasUploads++;this.scheduleDraw();}catch(_){this.fail();}};
        image.onerror=()=>this.fail();image.src=T.atlas.src;
        this.selectBackground();
      }catch(_){this.fail();}
    }
    newTexture(){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const [p,v]of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v);return t;}
    upload(texture,image){const gl=this.gl;gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL!==undefined)gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);}
    fail(){this.failed=true;this.stats.failures++;this.clearReady();this.canvas.hidden=true;this.cancelDraw();}
    resizeCanvas(){const {width,height}=this.viewport;this.dpr=Math.min(MAX_DPR,window.devicePixelRatio||1,Math.sqrt(MAX_PIXELS/(width*height)));this.canvas.width=Math.max(1,Math.round(width*this.dpr));this.canvas.height=Math.max(1,Math.round(height*this.dpr));this.gl?.viewport(0,0,this.canvas.width,this.canvas.height);}
    selectBackground(){
      if(!this.gl||this.failed||this.destroyed)return;const name=this.scene;this.backgroundToken++;const token=this.backgroundToken;
      this.clearReady();this.canvas.hidden=true;this.background=null;
      const cached=this.sceneTextures.get(name);if(cached&&(name!=='custom'||cached.src===this.customSource)){this.background=cached;this.scheduleDraw();return;}
      const source=name==='custom'?(this.customSource||urlValue(document.getElementById('lg-background')?.style.getPropertyValue('--prism-fast-scene-image'))):urlValue(getComputedStyle(document.body).getPropertyValue('--prism-bake-background-'+name));
      if(!source.startsWith('data:image/')){if(name==='paper')this.background=this.sceneTextures.get('paper');this.scheduleDraw();return;}
      const previous=this.textureRequests.get(name);if(previous?.src===source){previous.token=token;return;}
      const image=new Image(),request={src:source,image,token};this.textureRequests.set(name,request);
      image.onload=()=>{
        if(this.destroyed||this.lost||this.textureRequests.get(name)!==request)return;
        this.textureRequests.delete(name);
        try{const texture=this.newTexture();this.upload(texture,image);this.stats.backgroundUploads++;const old=this.sceneTextures.get(name);if(old)this.gl.deleteTexture(old.texture);
          const next={texture,width:image.naturalWidth||image.width,height:image.naturalHeight||image.height,cover:name==='custom',src:source};this.sceneTextures.set(name,next);
          if(this.scene===name&&request.token===this.backgroundToken){this.background=next;this.scheduleDraw();}
        }catch(_){this.stats.failures++;}
      };
      image.onerror=()=>{if(this.textureRequests.get(name)===request){this.textureRequests.delete(name);this.stats.failures++;}};image.src=source;
    }
    setScene(name){name=['paper','aurora','garden','grid','dusk','custom'].includes(name)?name:'paper';if(document.body.dataset.scene!==name)document.body.dataset.scene=name;
      const dark=name==='dusk'||name==='garden'||(name==='custom'&&document.body.dataset.customDark==='true');
      if(name===this.scene&&dark===this.dark&&this.background)return this;this.scene=name;this.dark=dark;this.selectBackground();this.scheduleDraw();return this;}
    setSource(url){if(this.destroyed)return this;url=String(url||'');if(!url.startsWith('data:image/'))return this;if(url===this.customSource)return this;this.customSource=url;document.getElementById('lg-background')?.style.setProperty('--prism-fast-scene-image','url("'+url.replaceAll('"','%22')+'")');if(this.scene==='custom')this.selectBackground();return this;}
    refresh(root=document){if(!this.destroyed&&!ignored(root)){this.roots.add(root);this.needScope=true;this.scheduleWork();}return this;}
    style(el){let item=this.styles.get(el);if(!item||item.epoch!==this.epoch){item={epoch:this.epoch,value:getComputedStyle(el)};this.styles.set(el,item);this.stats.styleReads++;}return item.value;}
    rect(el){this.stats.geometryReads++;const r=el.getBoundingClientRect();return {left:r.left,top:r.top,right:r.left+r.width,bottom:r.top+r.height,width:r.width,height:r.height};}
    updateScrollDependencies(r,seen=new Set()){
      if(seen.has(r))return;seen.add(r);
      for(const el of r.scrollSources||[])this.scrollDependents.get(el)?.delete(r);
      this.windowDependents.delete(r);
      const parents=new Set(),sources=new Set();let page=false;
      const includeTrack=track=>{if(!track)return;if(!track.fixed)page=true;for(const s of track.scrolls)sources.add(s.el);};
      const includeBinding=binding=>{const parent=binding?.parent;if(parent&&parent!==r)parents.add(parent);};
      if(r.model){
        includeTrack(r.track);includeBinding(r.binding);
        if(r.anchor){includeTrack(r.anchor.track);includeBinding(r.anchor.binding);}
        for(const clip of r.clips){includeTrack(clip.track);includeBinding(clip.binding);}
      }
      for(const parent of r.scrollBindings||[])if(!parents.has(parent))parent.scrollChildren?.delete(r);
      for(const parent of parents){
        (parent.scrollChildren||(parent.scrollChildren=new Set())).add(r);
        for(const el of parent.scrollSources||[])sources.add(el);
        if(parent.pageScrollDependent)page=true;
      }
      r.scrollBindings=parents;r.scrollSources=sources;r.pageScrollDependent=page;
      for(const el of sources){let records=this.scrollDependents.get(el);if(!records){records=new Set();this.scrollDependents.set(el,records);}records.add(r);}
      if(page)this.windowDependents.add(r);
      // Native anchors can live outside a child's DOM ancestors. Propagate a
      // changed parent dependency through the already-cached binding graph.
      for(const child of r.scrollChildren||[])this.updateScrollDependencies(child,seen);
    }
    scrolled(event){
      const el=event.target,page=!(el instanceof Element)||el===document.documentElement||el===document.body||el===document.scrollingElement;
      this.stats.scrollEvents++;
      const next=page?{x:window.scrollX||0,y:window.scrollY||0}:{x:el.scrollLeft||0,y:el.scrollTop||0};
      const previous=page?this.windowScroll:this.scrollPositions.get(el);
      if(page)this.windowScroll=next;else this.scrollPositions.set(el,next);
      if(previous&&previous.x===next.x&&previous.y===next.y){this.stats.unrelatedScrollEvents++;return;}
      const records=page?this.windowDependents:this.scrollDependents.get(el);
      if(records)for(const r of records)if(r.near&&r.scope===this.scope&&r.model&&r.el.isConnected){this.scheduleDraw();return;}
      this.stats.unrelatedScrollEvents++;
    }
    track(el,rect,ownStyle=this.style(el)){
      const scrolls=[],parents=[];let fixed=ownStyle.position==='fixed',sticky=null,matrix=linear(ownStyle.transform),layer=finite(parseFloat(ownStyle.zIndex));
      const windowX=window.scrollX||0,windowY=window.scrollY||0;this.windowScroll={x:windowX,y:windowY};
      for(let p=el.parentElement;p&&p!==document.documentElement;p=p.parentElement){const style=this.style(p);parents.push({el:p,style});matrix=mul(linear(style.transform),matrix);layer+=finite(parseFloat(style.zIndex));
        if(!fixed&&p!==document.body){const pos={x:p.scrollLeft||0,y:p.scrollTop||0};this.scrollPositions.set(p,pos);scrolls.push({el:p,...pos,index:parents.length-1});}if(style.position==='fixed'){fixed=true;break;}
        if(!sticky&&style.position==='sticky'){sticky={node:p,baseTop:this.rect(p).top};}}
      // A CSS scroll delta is in its container's coordinates. Cache the
      // container-to-viewport linear map so scaled/rotated ancestors stay aligned.
      let parentMatrix=[1,0,0,1];const scrollMatrices=[];for(let i=parents.length-1;i>=0;i--){parentMatrix=mul(parentMatrix,linear(parents[i].style.transform));scrollMatrices[i]=parentMatrix;}
      for(const s of scrolls)s.matrix=scrollMatrices[s.index];
      if(ownStyle.position==='sticky'){sticky={node:el,baseTop:rect.top};}
      return {rect,scrolls,fixed,sticky,windowX,windowY,parents,matrix,layer:layer+(fixed||sticky?10000:0)};
    }
    shift(track){const current=this.windowScroll;let x=track.fixed?0:track.windowX-current.x,y=track.fixed?0:track.windowY-current.y;
      for(const s of track.scrolls){const p=this.scrollPositions.get(s.el)||s,dx=p.x-s.x,dy=p.y-s.y,m=s.matrix;x-=m[0]*dx+m[2]*dy;y-=m[1]*dx+m[3]*dy;}
      if(track.sticky&&!track.fixed){
        // offsetTop can already include the sticky displacement if a tab
        // was remeasured while scrolled. Track the painted ancestor itself
        // so the lens also stops at its container's bottom.
        const s=track.sticky;
        let top=this.stickyTops?.get(s.node);
        if(top===undefined){
          top=s.node.getBoundingClientRect().top;
          this.stickyTops?.set(s.node,top);
        }
        y+=top-s.baseTop-track.windowY+current.y;
      }
      return {x,y};
    }
    shifted(track){const d=this.shift(track),b=track.rect;return {left:b.left+d.x,top:b.top+d.y,right:b.right+d.x,bottom:b.bottom+d.y,width:b.width,height:b.height};}
    measuredModel(track,size){const m=track.matrix,b=track.rect,projected=corners([...m,0,0],size);return [...m,b.left-projected.left,b.top-projected.top];}
    bindAncestor(el,track,includeSelf=false){
      // All ancestry discovery and reference capture happen outside drawing.
      // A reference may be captured during a held pose: the delta is measured
      // from that exact pose, not from a presumed neutral parent rectangle.
      const nodes=includeSelf?[el,...track.parents.map(p=>p.el)]:track.parents.map(p=>p.el);
      for(const node of nodes){
        let parent=this.records.get(node);if(!parent&&profileOf(node)){this.register(node);parent=this.records.get(node);}
        if(!parent||parent.el===el&&!includeSelf)continue;
        if(!parent.model&&!parent.measuring)this.measure(parent);
        if(parent.model&&!parent.measuring){const g=this.geometry(parent);if(g)return {parent,model:g.model.slice(),track:parent.track,shift:this.shift(parent.track)};}
        if(node===this.scope)break;
      }
      return null;
    }
    inherited(binding,memo){
      if(!binding||!binding.parent.el.isConnected)return null;
      const current=this.geometry(binding.parent,memo);if(!current)return null;
      const reference=binding.model.slice(),shift=this.shift(binding.track);reference[4]+=shift.x-binding.shift.x;reference[5]+=shift.y-binding.shift.y;
      const inv=inverse(reference);return inv?{delta:affine(current.model,inv),running:current.running,held:current.held}:null;
    }
    worldModel(model,track,binding,memo){const next=model.slice(),shift=this.shift(track);next[4]+=shift.x;next[5]+=shift.y;const inherited=this.inherited(binding,memo);return {model:inherited?affine(inherited.delta,next):next,inherited};}
    scopeOf(el){return el.closest?.('#prism-float-root')||el.closest?.('.overlay')||document.body;}
    chooseScope(){
      this.needScope=false;const float=document.getElementById('prism-float-root'),overlay=document.getElementById('overlay-root');
      const floating=float&&[...float.children].some(el=>el!==this.canvas&&!el.hidden&&!el.hasAttribute('data-lg-dismissing')&&(el.matches('.lg-floating-surface,.prism-select-listbox')||el.querySelector('.lg-surface')));
      const scope=floating?float:overlay&&!overlay.hidden&&overlay.children.length?overlay:document.body;
      if(scope===this.scope)return;
      this.clearReady();this.canvas.hidden=true;delete this.scope.dataset.prismLiveScope;this.scope=scope;scope.dataset.prismLiveScope='true';scope.prepend(this.canvas);this.stats.scopeChanges++;this.invalidateLayout();
    }
    register(el){const profile=profileOf(el);if(!profile){const old=this.records.get(el);if(old)this.remove(old);return;}
      let r=this.records.get(el);if(r){if(r.profile!==profile){r.profile=profile;r.dirty=true;}if(r.near)this.pending.add(r);return;}
      r={el,profile,serial:this.serial++,near:!this.io,dirty:true,reclassify:false,scope:this.scopeOf(el),size:null,model:null,track:null,binding:null,anchor:null,native:this.hints.get(el)||null,clips:[],scrollSources:new Set(),scrollBindings:new Set(),scrollChildren:new Set(),pageScrollDependent:false};this.records.set(el,r);
      if(el.dataset.prismOpticalProfile!==profile)el.dataset.prismOpticalProfile=profile;el.dataset.prismOpticalFast='transport';delete el.dataset.prismBakeCell;
      this.io?.observe(el);if(r.near){this.visible.add(r);this.pending.add(r);this.ro?.observe(el);}}
    unready(r){if(r.el.dataset.prismLiveReady==='true')delete r.el.dataset.prismLiveReady;this.ready.delete(r);}
    clearReady(){for(const r of this.ready)if(r.el.dataset.prismLiveReady==='true')delete r.el.dataset.prismLiveReady;this.ready.clear();}
    remove(r){this.unready(r);r.model=null;this.updateScrollDependencies(r);this.records.delete(r.el);this.visible.delete(r);this.pending.delete(r);this.io?.unobserve(r.el);this.ro?.unobserve(r.el);}
    invalidateLayout(){this.epoch++;for(const r of this.visible){r.dirty=true;this.pending.add(r);}this.scheduleWork();}
    opacityLayer(animation){
      let layer=this.opacityAnimations.get(animation);if(layer)return layer;
      const frames=animation.effect?.getKeyframes?.();if(!frames?.length||frames.some(f=>Object.keys(f).some(key=>!['opacity','offset','computedOffset','easing','composite'].includes(key))))return null;
      if(!frames.every(f=>Number.isFinite(Number(f.opacity))))return null;
      const timing=animation.effect?.getTiming?.()||{},duration=finite(timing.duration,180);if(duration<=0||!Number.isFinite(Number(timing.iterations??1)))return null;
      layer={animation,duration,delay:finite(timing.delay),iterations:Math.max(1,finite(timing.iterations,1)),direction:timing.direction||'normal',ease:easingTable(timing.easing||'linear'),captured:performance.now(),initialTime:finite(animation.currentTime),frames:frames.map((f,i)=>({offset:finite(f.computedOffset??f.offset,i/Math.max(1,frames.length-1)),opacity:clamp(Number(f.opacity),0,1),ease:easingTable(f.easing||'linear')}))};
      this.opacityAnimations.set(animation,layer);return layer;
    }
    externalMotion(r){
      const nodes=[{el:r.el,style:this.style(r.el)},...r.track.parents];let running=false;r.opacityLayers=[];r.opacity=1;
      for(const {el,style}of nodes){let fading=false;
        for(const animation of el.getAnimations?.()||[]){if(animation.playState!=='running'&&animation.playState!=='paused')continue;
          const layer=this.opacityLayer(animation);if(layer){r.opacityLayers.push(layer);fading=true;}else if(!this.moving(el))running=true;
          if(!this.waitingAnimations.has(animation)){this.waitingAnimations.add(animation);animation.finished?.catch(()=>{}).then(()=>{if(!this.destroyed){this.invalidateLayout();this.scheduleWork();this.scheduleDraw();}});}
        }
        if(!fading)r.opacity*=finite(style.opacity,1);if(el===r.scope)break;
      }
      return running;
    }
    opacityAt(r,memo){
      let opacity=r.opacity,running=false;const values=memo.opacityValues||(memo.opacityValues=new Map());
      for(const layer of r.opacityLayers||[]){let value=values.get(layer);if(!value){
        const a=layer.animation,state=a.playState,currentTime=a.currentTime,total=layer.duration*layer.iterations;
        const time=currentTime!==null&&Number.isFinite(Number(currentTime))?Number(currentTime):state==='running'?layer.initialTime+performance.now()-layer.captured:total+layer.delay;
        const elapsed=clamp(time-layer.delay,0,total),last=elapsed>=total,iteration=last?Math.max(0,Math.ceil(layer.iterations)-1):Math.floor(elapsed/layer.duration);let t=last?1:(elapsed%layer.duration)/layer.duration;
        if(layer.direction==='reverse'||layer.direction==='alternate'&&iteration%2||layer.direction==='alternate-reverse'&&iteration%2===0)t=1-t;t=eased(layer.ease,t);
        const f=layer.frames;let index=0;while(index<f.length-2&&t>f[index+1].offset)index++;const from=f[index],to=f[Math.min(index+1,f.length-1)],span=to.offset-from.offset,u=eased(from.ease,span>0?(t-from.offset)/span:1);
        value={opacity:state==='idle'?1:from.opacity+(to.opacity-from.opacity)*u,running:state==='running'&&time-layer.delay<total};values.set(layer,value);
      }opacity*=value.opacity;running ||=value.running;}return {opacity,running};
    }
    captureAnchor(r,hint,resetOrigin=false){
      const el=hint?.anchor;if(!(el instanceof Element))return;
      const previous=r.anchor;
      const current=!resetOrigin&&r.model?this.geometry(r):null;
      const nativeModel=current?uncompose(current.model,current.size,current.pose):r.model;
      const b=hint.rect?{left:hint.rect.left,top:hint.rect.top,width:hint.rect.width,height:hint.rect.height,right:hint.rect.left+hint.rect.width,bottom:hint.rect.top+hint.rect.height}:this.rect(el);
      const width=el.clientWidth||el.offsetWidth||b.width,height=el.clientHeight||el.offsetHeight||b.height;
      const size=[el.offsetWidth||b.width,el.offsetHeight||b.height],track=this.track(el,b),model=this.measuredModel(track,size);
      r.anchor={el,track,model,binding:this.bindAncestor(el,track,true),width,height,borderX:hint.borderX??el.clientLeft??0,borderY:hint.borderY??el.clientTop??0};
      if(!resetOrigin&&previous?.el===el&&previous.width===width&&previous.height===height&&Number.isFinite(previous.originX)&&Number.isFinite(previous.originY)){
        // The model is the last measured native rectangle. Repeated presses
        // can follow a different native value without another layout pass;
        // the intrinsic inset must not be re-derived from that old rectangle.
        r.anchor.originX=previous.originX;r.anchor.originY=previous.originY;r.anchor.controlLinear=previous.controlLinear;
      }else if(nativeModel&&r.size){const a=r.anchor,inv=inverse(model),center=point(nativeModel,r.size[0]/2,r.size[1]/2),local=inv?point(inv,...center):center;
        const f=finite(r.native?.fraction),x=finite(r.native?.x);
        a.originX=local[0]-(hint.kind==='range'?f*Math.max(0,width-r.size[0]):hint.kind==='switch'?x:0);a.originY=local[1];a.controlLinear=inv?mul(inv,nativeModel):nativeModel.slice(0,4);}
      this.updateScrollDependencies(r);
    }
    measure(r){
      const el=r.el;if(!el.isConnected){this.remove(r);return;}
      if(r.reclassify){r.reclassify=false;const profile=profileOf(el);if(!profile){this.remove(r);return;}r.profile=profile;el.dataset.prismOpticalProfile=profile;}
      if(r.measuring||r.model&&this.moving(el))return;
      const style=this.style(el),b=this.rect(el);r.scope=this.scopeOf(el);r.track=this.track(el,b,style);
      if(b.width<2||b.height<2||style.display==='none'||style.visibility==='hidden'||el.closest('[hidden],[inert],[data-lg-dismissing]')){this.unready(r);r.model=null;this.updateScrollDependencies(r);r.dirty=false;return;}
      r.measuring=true;const w=el.offsetWidth||b.width,h=el.offsetHeight||b.height;r.size=[w,h];r.model=this.measuredModel(r.track,r.size);
      const measuredPose=window.PrismJelly?.sampleMotion?.(el)||neutral;if(measuredPose.running||measuredPose.held)r.model=uncompose(r.model,r.size,measuredPose);
      const raw=style.borderTopLeftRadius||'14px',parsed=parseFloat(raw);r.radius=clamp(raw.includes('%')?Math.min(w,h)*parsed/100:finite(parsed,14),.5,Math.min(w,h)/2);
      el.style.setProperty('--prism-optical-radius',r.radius.toFixed(2)+'px');
      for(const side of ['top','right','bottom','left'])el.style.setProperty('--prism-optical-border-'+side,(parseFloat(style['border'+side[0].toUpperCase()+side.slice(1)+'Width'])||0)+'px');
      if(style.position==='static'&&!el.matches('input,textarea,select,tr,tbody,thead,table'))el.dataset.prismOpticalPosition='relative';
      r.binding=this.bindAncestor(el,r.track);
      r.clips=[];for(const parent of r.track.parents){if(/hidden|clip|auto|scroll/.test((parent.style.overflow||'')+' '+(parent.style.overflowX||'')+' '+(parent.style.overflowY||''))){const rect=this.rect(parent.el),track=this.track(parent.el,rect,parent.style),size=[parent.el.offsetWidth||rect.width,parent.el.offsetHeight||rect.height];r.clips.push({track,size,model:this.measuredModel(track,size),binding:this.bindAncestor(parent.el,track,true)});}if(parent.el===this.scope)break;}
      r.native=this.hints.get(el)||r.native;r.transformBase=r.native?.kind==='transform'?uncompose(r.model,r.size,r.native):null;if(r.native?.anchor)this.captureAnchor(r,r.native,true);
      r.external=this.externalMotion(r);r.dirty=false;r.measuring=false;this.updateScrollDependencies(r);
    }
    beginControl(el,hint={}){if(this.destroyed||!(el instanceof Element))return;let r=this.records.get(el);if(!r){this.register(el);r=this.records.get(el);}if(!r)return;
      if(!r.model||r.dirty){this.epoch++;this.measure(r);}if(hint.anchor)this.captureAnchor(r,{...r.native,...hint});this.scheduleDraw();}
    nativePose(el,hint){if(!(el instanceof Element)||this.destroyed)return;this.hints.set(el,hint);const r=this.records.get(el);if(r){if(hint.kind==='transform'&&r.model&&!r.transformBase)r.transformBase=uncompose(r.model,r.size,r.native?.kind==='transform'?r.native:neutral);r.native=hint;if(r.anchor?.el!==hint.anchor){r.dirty=true;this.pending.add(r);this.scheduleWork();}}this.scheduleDraw();}
    motionChanged(el){if(this.destroyed)return;const r=this.records.get(el);let work=false;if(r&&!this.moving(el)&&r.dirty){this.pending.add(r);work=true;}if(!this.moving(el))for(const child of this.visible)if(child.dirty&&child.track?.parents.some(p=>p.el===el)&&!this.moving(child.el)){this.pending.add(child);work=true;}if(work){this.epoch++;this.scheduleWork();}this.scheduleDraw();}
    geometry(r,memo=new Map()){
      if(memo.has(r))return memo.get(r);if(!r.model||!r.size||!r.track)return null;memo.set(r,null);
      let model=r.model.slice(),size=r.size.slice(),inherited=null;const n=r.native,a=r.anchor;
      if(n&&a&&n.anchor===a.el&&['lens','range','switch'].includes(n.kind)){
        const current=this.worldModel(a.model,a.track,a.binding,memo);inherited=current.inherited;
        if(n.kind==='lens'&&n.baseWidth>0&&n.baseHeight>0){size=[n.baseWidth,n.baseHeight];const sx=n.width/n.baseWidth,sy=n.height/n.baseHeight,cx=a.borderX+n.cx,cy=a.borderY+n.cy;model=affine(current.model,[sx,0,0,sy,cx-sx*size[0]/2,cy-sy*size[1]/2]);}
        else {const dx=n.kind==='range'?clamp(finite(n.fraction),0,1)*Math.max(0,a.width-size[0]):finite(n.x),cx=a.originX+dx,cy=a.originY,l=a.controlLinear||[1,0,0,1];model=affine(current.model,[...l,cx-l[0]*size[0]/2-l[2]*size[1]/2,cy-l[1]*size[0]/2-l[3]*size[1]/2]);}
      }else{const base=n?.kind==='transform'&&r.transformBase?compose(r.transformBase,size,n):r.model,current=this.worldModel(base,r.track,r.binding,memo);model=current.model;inherited=current.inherited;}
      const pose=window.PrismJelly?.sampleMotion?.(r.el)||neutral;model=compose(model,size,pose);
      const bounds=corners(model,size,12);let clip={left:0,top:0,right:this.viewport.width,bottom:this.viewport.height};for(const c of r.clips){const current=this.worldModel(c.model,c.track,c.binding,memo);clip=intersect(clip,corners(current.model,c.size));}clip=intersect(clip,bounds);
      const fade=this.opacityAt(r,memo),result={model,size,pose,bounds,clip,radius:r.radius,opacity:fade.opacity,profile:r.profile,running:!!(pose.running||inherited?.running||fade.running),held:!!(pose.held||inherited?.held)};memo.set(r,result);return result;
    }
    getControlModel(el){const r=this.records.get(el);return r?this.geometry(r):null;}
    cancelWork(){if(this.idleFrame){if(this.idle)window.cancelIdleCallback(this.idleFrame);else clearTimeout(this.idleFrame);}this.idleFrame=0;}
    scheduleWork(){if(this.destroyed||document.hidden||this.scrollActive||this.idleFrame||!(this.roots.size||this.scanning||this.pending.size||this.cleanup||this.needScope))return;this.idle=typeof window.requestIdleCallback==='function';this.idleFrame=this.idle?window.requestIdleCallback(()=>this.work(),{timeout:120}):setTimeout(()=>this.work(),18);}
    work(){this.idleFrame=0;if(this.destroyed||document.hidden||this.scrollActive)return;this.stats.bindingBatches++;
      if(this.needScope)this.chooseScope();
      if(this.cleanup){this.cleanup=false;for(const r of this.records.values())if(!r.el.isConnected)this.remove(r);}
      if(!this.scanning&&this.roots.size){const root=this.roots.values().next().value;this.roots.delete(root);if(!ignored(root)&&(root===document||root.isConnected))this.scanning={nodes:root instanceof Element&&root.matches(SELECTOR)?[root,...root.querySelectorAll(SELECTOR)]:[...root.querySelectorAll(SELECTOR)],index:0};}
      if(this.scanning){const s=this.scanning;for(let i=0;i<24&&s.index<s.nodes.length;i++)this.register(s.nodes[s.index++]);if(s.index>=s.nodes.length)this.scanning=null;}
      for(let i=0;i<6&&this.pending.size;i++){const r=this.pending.values().next().value;this.pending.delete(r);if(r.near&&(r.dirty||!r.model||r.reclassify))this.measure(r);}
      this.scheduleWork();this.scheduleDraw();
    }
    cancelDraw(){if(this.frame)cancelAnimationFrame(this.frame);this.frame=0;}
    scheduleDraw(){if(this.destroyed||this.failed||this.lost||document.hidden||this.disabled()||this.frame)return;this.frame=requestAnimationFrame(()=>this.draw());}
    draw(){
      this.frame=0;if(this.destroyed||this.failed||this.lost||document.hidden||this.disabled())return;
      if(!this.atlasReady||!this.background){this.clearReady();this.canvas.hidden=true;return;}
      this.stickyTops=new Map();
      const gl=this.gl,T=window.PrismFastTransport,started=performance.now(),selected=[],memo=new Map();let area=0,running=false;
      for(const r of this.visible){if(r.scope!==this.scope||r.external||!r.el.isConnected||!r.model)continue;const g=this.geometry(r,memo);if(!g||g.clip.right<=g.clip.left||g.clip.bottom<=g.clip.top)continue;
        if(g.running)running=true;selected.push({r,g,priority:g.running||g.held?0:r.profile==='card'?2:1});}
      this.stickyTops=null;
      selected.sort((a,b)=>a.priority-b.priority||a.r.serial-b.r.serial);const budget=[];
      for(const item of selected){const pixels=Math.max(0,item.g.clip.right-item.g.clip.left)*Math.max(0,item.g.clip.bottom-item.g.clip.top);if(budget.length>=LIMIT)break;if(area+pixels>this.viewport.width*this.viewport.height*2&&item.priority!==0)continue;area+=pixels;budget.push(item);}
      budget.sort((a,b)=>(a.r.track.layer-b.r.track.layer)||a.r.serial-b.r.serial);const drawn=new Set();
      gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.program);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.atlasTexture);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.background.texture);
      gl.uniform2f(this.locations.uViewport,this.viewport.width,this.viewport.height);
      let sx=1,sy=1;if(this.background.cover){const imageRatio=this.background.width/this.background.height,viewRatio=this.viewport.width/this.viewport.height;if(imageRatio>viewRatio)sx=viewRatio/imageRatio;else sy=imageRatio/viewRatio;}
      gl.uniform4f(this.locations.uSceneUV,sx,sy,(1-sx)/2,(1-sy)/2);gl.enable(gl.SCISSOR_TEST);
      const dark=this.scene==='dusk'||this.scene==='garden'||(this.scene==='custom'&&document.body.dataset.customDark==='true');let lastProfile=null;
      for(const {r,g}of budget){const f=T.profiles[r.profile]?.[dark?'dark':'light'];if(!f)continue;const m=g.model,c=g.clip;
        const left=Math.max(0,Math.floor(c.left*this.dpr)),bottom=Math.max(0,Math.floor((this.viewport.height-c.bottom)*this.dpr));
        gl.scissor(left,bottom,Math.max(0,Math.ceil(c.right*this.dpr)-left),Math.max(0,Math.ceil((this.viewport.height-c.top)*this.dpr)-bottom));
        // WebGL consumes this view during the call. Reusing its storage keeps
        // the same Float32 values without allocating two arrays per control.
        const model=this.modelUniform;model[0]=m[0];model[1]=m[1];model[3]=m[2];model[4]=m[3];model[6]=m[4];model[7]=m[5];
        gl.uniformMatrix3fv(this.locations.uModel,false,model);gl.uniform2f(this.locations.uSize,g.size[0],g.size[1]);
        if(f!==lastProfile){gl.uniform1f(this.locations.uPadding,f.source[3]);gl.uniform4f(this.locations.uField,...f.rect);gl.uniform4f(this.locations.uSource,...f.source);gl.uniform4f(this.locations.uSourceScreen,...f.sourceScreen);lastProfile=f;}
        gl.uniform1f(this.locations.uRadius,g.radius);gl.uniform1f(this.locations.uOpacity,g.opacity);gl.uniform1f(this.locations.uDisplacementScale,Math.min(g.size[0]/f.source[0],g.size[1]/f.source[1]));gl.drawArrays(gl.TRIANGLES,0,6);drawn.add(r);this.stats.drawCalls++;
      }
      gl.disable(gl.SCISSOR_TEST);for(const r of this.ready)if(!drawn.has(r))this.unready(r);
      for(const r of drawn){if(r.el.dataset.prismLiveReady!=='true')r.el.dataset.prismLiveReady='true';this.ready.add(r);}
      this.canvas.hidden=!drawn.size;this.stats.frames++;this.stats.lastDrawn=drawn.size;this.stats.peakDrawn=Math.max(this.stats.peakDrawn,drawn.size);this.stats.maxDrawMs=Math.max(this.stats.maxDrawMs,performance.now()-started);
      if(running)this.scheduleDraw();
    }
    getStats(){return {...this.stats,mode:'baked-transport-live-backdrop',registered:this.records.size,visible:this.visible.size,drawLimit:LIMIT,maxCanvasPixels:MAX_PIXELS,webglContexts:this.gl?1:0,perControlCanvases:0,generatedMaterialImages:0,opticalIntegrations:0,pixelReadbacks:0,frameScheduled:!!this.frame,scope:this.scope===document.body?'body':this.scope.id||'overlay',scene:this.scene,atlasReady:this.atlasReady,backgroundReady:!!this.background,failed:this.failed,lost:this.lost};}
    destroy(){if(this.destroyed)return;this.destroyed=true;this.cancelWork();this.cancelDraw();clearTimeout(this.resizeTimer);this.clearReady();this.io?.disconnect();this.ro?.disconnect();this.mo?.disconnect();
      for(const [target,type,fn,options]of this.listeners)target.removeEventListener(type,fn,options);this.listeners.length=0;
      if(this.atlasImage){this.atlasImage.onload=this.atlasImage.onerror=null;}for(const r of this.textureRequests.values())r.image.onload=r.image.onerror=null;
      if(this.gl){for(const t of this.sceneTextures.values())this.gl.deleteTexture(t.texture);if(this.atlasTexture)this.gl.deleteTexture(this.atlasTexture);if(this.buffer)this.gl.deleteBuffer(this.buffer);if(this.program)this.gl.deleteProgram(this.program);}
      this.sceneTextures.clear();this.textureRequests.clear();this.records.clear();this.visible.clear();this.pending.clear();this.roots.clear();this.windowDependents.clear();this.scrollDependents=new WeakMap();this.scanning=null;delete this.scope.dataset.prismLiveScope;this.canvas.remove();this.canvas.width=this.canvas.height=1;this.gl=null;this.background=null;
    }
  }
  const api={profileOf,math:{compose,corners,linear,mul,affine,inverse},refresh(root){return api.instance?.refresh(root);},setScene(name){return api.instance?.setScene(name);},setSource(url){return api.instance?.setSource(url);},beginControl(el,hint){api.instance?.beginControl(el,hint);},nativePose(el,hint){api.instance?.nativePose(el,hint);},motionChanged(el){api.instance?.motionChanged(el);},getControlModel(el){return api.instance?.getControlModel(el)||null;},getStats(){return api.instance?.getStats()||null;},destroy(){api.instance?.destroy();api.instance=null;},instance:null};
  window.PrismFastOptics=api;
  // A fixed WebGL layer can get out of step with Safari's visual viewport
  // while the URL bar collapses. The compact UI uses only in-flow surfaces.
  const compact=window.PrismJelly?.compact||matchMedia('(max-width: 880px), (pointer: coarse), (hover: none)');
  function matchViewport(){
    if(compact.matches){api.destroy();return;}
    if(!api.instance)api.instance=new LiveOptics();
  }
  function start(){
    compact.addEventListener?.('change',matchViewport);
    matchViewport();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
