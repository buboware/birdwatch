/* PRISM 34 — native jelly, live optical pose publication and cached-label magnification.
 * Gesture code supplies impulses; the browser samples additive transforms.
 * No JavaScript animation loop, ray tracing, material invalidation or layout
 * measurements occur during animation. Drag geometry and label styles are
 * sampled once at pointerdown. Native input/state/position ownership survives.
 */
(() => {
  'use strict';
  if(window.PrismJelly)return;
  const LIMIT=12,NEUTRAL={x:0,y:0,sx:1,sy:1,skew:0,rotate:0};
  const records=new Map(),pointers=new Map(),keys=new Map(),recent=new WeakMap();
  const lensBindings=new Map(),lensOwners=new WeakMap(),rangeViews=new Map();
  // Keep hit testing and dragging on the actual buttons. Small touch
  // screens don't need the separate animated magnifier or a second label.
  const compact=matchMedia('(max-width: 880px), (pointer: coarse), (hover: none)');
  const listeners=[],media=matchMedia('(prefers-reduced-motion: reduce)');
  const counters={started:0,completed:0,cancelled:0,dragUpdates:0,travelImpulses:0,peak:0,fallbacks:0,lensSnapshots:0,lensMoves:0,lensCommits:0,lensCancels:0};
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const now=()=>performance.now();
  const clone=pose=>({...NEUTRAL,...pose});
  let destroyed=false,scrolling=document.documentElement.classList.contains('lg-scrolling'),flip=0;
  const prefs=()=>window.Prism?.state||window.PrismUI?.state||{};
  function blocked(){const p=prefs();return destroyed||scrolling||document.hidden||compact.matches||media.matches||p.reduced===true||p.elasticity===0||p.options?.motion===false;}
  function fast(el){return el instanceof Element&&(window.PrismTiers?.isFast(el)??el.dataset.prismQuality!=='optical');}
  function allowed(el){return fast(el)&&el.isConnected&&!blocked()&&!el.matches(':disabled,[aria-disabled="true"]')&&!el.closest('[inert],[hidden],button:disabled,[aria-disabled="true"]');}
  function kindOf(el){return el.matches('.switch-knob')?'switch':el.matches('.range-thumb')?'range':el.matches('.segment-lens,.flow-lens')?'lens':el.matches('.lg-choice input,.prism-vlist-check')?'choice':el.matches('.lg-card,.hero-card,.hero-floating')?'surface':'button';}
  function resolve(target){
    if(!(target instanceof Element))return null;
    const owner=target.closest('button,input,summary,[role="button"],[role="switch"]');
    if(owner?.matches(':disabled,[aria-disabled="true"]'))return null;
    const range=target.closest('.lg-range-wrap');
    if(range&&target.matches('input[type="range"],.range-thumb'))return range.querySelector('.range-thumb');
    const control=target.closest('.lg-switch');if(control)return control.querySelector('.switch-knob');
    const group=target.closest('.lg-segmented,.lg-flow-group');
    if(group&&target.closest('button,.segment-lens,.flow-lens'))return group.querySelector('.segment-lens,.flow-lens');
    const choice=target.closest('.lg-choice');if(choice)return choice.querySelector('input:not(:disabled)');
    if(target.matches('.prism-vlist-check'))return target;
    if(target.closest('input,textarea,select,[contenteditable="true"]'))return null;
    const button=target.closest('.lg-button,.prism-vlist-action,.prism-select-trigger,.scenario-trigger,.scene-choice,.component-filters button,.lg-pagination button,.specimen-copy,.lg-menu button,.fullscreen-nav button,.lg-stepper button,.calendar-head button,.calendar-grid button,.lg-accordion>summary,.lg-chip>button,.lg-data-sort,.docs-copy');
    if(button)return button;
    if(target.closest('a,label,summary,button'))return null;
    return target.closest('.lg-card.lg-surface,.hero-floating.lg-surface,[data-prism-jelly-surface]');
  }
  function on(target,type,handler,options){target.addEventListener(type,handler,options);listeners.push([target,type,handler,options]);}
  function strength(kind){
    const elasticity=clamp(Number(prefs().elasticity??1.05),0,1.5);
    return elasticity*(kind==='surface'?.32:kind==='lens'?.84:kind==='choice'?1.12:1);
  }
  function duration(ms){return Math.round(ms/clamp(Number(prefs().motionScale)||1,.35,1.5));}
  function poseAt(record,time=now()){
    if(!record?.frames?.length)return clone();
    const animationTime=record.animation?.currentTime;
    const elapsed=typeof animationTime==='number'&&Number.isFinite(animationTime)?animationTime:time-record.start;
    const t=clamp(elapsed/Math.max(1,record.duration),0,1),frames=record.frames;
    let right=frames.findIndex(f=>f.offset>=t);if(right<0)right=frames.length-1;
    if(!right)return clone(frames[0]);
    const a=frames[right-1],b=frames[right],f=(t-a.offset)/Math.max(.000001,b.offset-a.offset),out={};
    for(const key of Object.keys(NEUTRAL))out[key]=a[key]+(b[key]-a[key])*f;
    return out;
  }

  // The shared optical compositor can follow the same additive transform
  // without querying layout or creating another per-control spring clock.
  function sampleMotion(el,time=now()){
    const record=records.get(el);
    if(!record)return {...clone(),held:false,running:false,remainingMs:0,mode:'rest'};
    const animationTime=record.animation?.currentTime;
    const elapsed=typeof animationTime==='number'&&Number.isFinite(animationTime)?animationTime:time-record.start;
    const remainingMs=Math.max(0,record.duration-elapsed);
    const running=!blocked()&&remainingMs>0&&(!record.animation||record.animation.playState==='running');
    return {...poseAt(record,time),held:record.held,running,remainingMs,mode:record.mode};
  }
  function beginOpticalControl(el,kind){
    const anchor=kind==='range'?el.closest('.lg-range-wrap'):kind==='switch'?el.closest('.lg-switch'):kind==='lens'?el.parentElement:null;
    window.PrismFastOptics?.beginControl?.(el,{kind,anchor});
  }

  const transform=p=>`translate3d(${p.x.toFixed(3)}px,${p.y.toFixed(3)}px,0) rotate(${p.rotate.toFixed(3)}deg) skewX(${p.skew.toFixed(3)}deg) scale(${p.sx.toFixed(5)},${p.sy.toFixed(5)})`;
  function stopAnimation(record){
    clearTimeout(record.timer);record.timer=0;
    if(record.animation){record.animation.onfinish=null;record.animation.oncancel=null;record.animation.cancel();record.animation=null;}
  }
  function discard(record,cancelled=false){
    if(!record)return;stopAnimation(record);records.delete(record.el);intersection?.unobserve(record.el);
    closeRangeView(record.el);
    for(const [id,p]of pointers)if(p.el===record.el)pointers.delete(id);
    for(const [key,el]of keys)if(el===record.el)keys.delete(key);
    for(const key of ['prismJellyOwned','prismJellyDrag','prismJellyFallback'])delete record.el.dataset[key];
    if(cancelled)counters.cancelled++;else counters.completed++;
    window.PrismFastOptics?.motionChanged?.(record.el);
  }
  function recordFor(el){
    let record=records.get(el);if(record)return record;
    if(records.size>=LIMIT){const oldest=[...records.values()].find(r=>!r.held)||records.values().next().value;discard(oldest,true);}
    record={el,kind:kindOf(el),held:false,cancelled:false,frames:[],start:0,duration:0,animation:null,timer:0,lastUpdate:-Infinity,mode:''};
    records.set(el,record);intersection?.observe(el);counters.peak=Math.max(counters.peak,records.size);return record;
  }
  function play(record,frames,ms,hold=false,phase='release'){
    if(!allowed(record.el)){discard(record,true);return false;}
    stopAnimation(record);
    record.frames=frames.map(f=>({...clone(f),offset:f.offset}));record.start=now();record.duration=duration(ms);record.mode=phase;record.lastUpdate=record.start;
    record.el.dataset.prismJellyOwned='true';
    if(hold&&['range','switch','lens'].includes(record.kind))record.el.dataset.prismJellyDrag='true';else delete record.el.dataset.prismJellyDrag;
    let animation=null;
    try{
      if(typeof record.el.animate==='function'){
        animation=record.el.animate(record.frames.map(f=>({offset:f.offset,transform:transform(f),easing:'linear',composite:'add'})),{duration:record.duration,easing:'linear',iterations:1,fill:'both',composite:'add'});
        // A replace-only implementation must not overwrite a knob's native
        // translate. The CSS fallback deforms only its cached visual layer.
        if(animation.effect&&animation.effect.composite!=='add'){animation.cancel();animation=null;}
      }
    }catch(_){animation?.cancel();animation=null;}
    const completed=()=>{
      if(records.get(record.el)!==record)return;
      clearTimeout(record.timer);record.timer=0;
      if(hold&&record.held){
        // A completed fill is stationary, not a running animation loop.
        // A finite abandonment guard also bounds detached held gestures.
        record.timer=setTimeout(()=>discard(record,true),30000);window.PrismFastOptics?.motionChanged?.(record.el);return;
      }
      discard(record,false);
    };
    if(animation){
      record.animation=animation;animation.onfinish=completed;animation.finished?.catch(()=>{});
      delete record.el.dataset.prismJellyFallback;
    }else{
      counters.fallbacks++;record.el.dataset.prismJellyFallback=hold?'press':('release-'+((++flip%2)?'a':'b'));
    }
    record.timer=setTimeout(completed,record.duration+80);counters.started++;window.PrismFastOptics?.motionChanged?.(record.el);return true;
  }
  function squash(kind,amount=1,velocity=0){
    const m=strength(kind),gain=(kind==='range'||kind==='switch'?.092:.074)*m*amount;
    const lifted=kind==='lens'||kind==='range'||kind==='switch';
    const sx=1+gain,sy=lifted?1+(kind==='range'?.14:.055)*m:1/(1+gain*.96);
    const lift=kind==='range'?-3.8:kind==='lens'?-2.4:kind==='switch'?-1.5:kind==='button'?-1.15:0;
    return {x:0,y:lift*m,sx,sy,skew:clamp(velocity,-1,1)*1.5*m,rotate:kind==='button'?clamp(velocity,-1,1)*.35*m:0};
  }
  function press(el,options={}){
    if(!allowed(el))return false;
    const record=recordFor(el);if(record.held)return true;
    beginOpticalControl(el,record.kind);
    const from=poseAt(record),to=squash(record.kind);record.held=true;record.cancelled=false;recent.set(el,now());
    if(record.kind==='range')openRangeView(el);
    return play(record,[{...from,offset:0},{...squash(record.kind,1.13),offset:.65},{...to,offset:1}],165,true,'press');
  }
  function settleFrames(record,from,energy=1){
    const m=strength(record.kind),stretch=(record.kind==='surface'?.04:.053)*m*energy;
    const ratios=[1,-.16,.055,-.017,.004,0],offsets=[0,.22,.42,.62,.81,1],squeezes=[0,-stretch,stretch*.54,-stretch*.24,stretch*.07,0];
    return offsets.map((offset,i)=>{
      if(!i)return {...from,offset};
      const sx=1+squeezes[i],sy=1/(1+squeezes[i]*.96),ratio=ratios[i];
      return {offset,x:from.x*ratio,y:from.y*ratio,sx,sy,skew:from.skew*ratio,rotate:from.rotate*ratio};
    });
  }
  function release(el,{cancelled=false}={}){
    const record=records.get(el);if(!record)return false;
    const from=poseAt(record);record.held=false;record.cancelled=cancelled;recent.set(el,now());
    closeRangeView(el);
    if(blocked()||!el.isConnected){discard(record,true);return false;}
    return play(record,cancelled?[{...from,offset:0},{...clone(),offset:1}]:settleFrames(record,from),cancelled?115:650,false,cancelled?'cancel':'release');
  }
  function pulse(target){
    const el=resolve(target)||target;if(!allowed(el))return false;
    const record=records.get(el);
    if(record?.held||now()-(recent.get(el)??-Infinity)<150)return true;
    const next=recordFor(el);beginOpticalControl(el,next.kind);
    const from=poseAt(next),compressed=squash(next.kind);next.held=false;next.cancelled=false;recent.set(el,now());
    const tail=settleFrames(next,compressed);
    const frames=[{...from,offset:0},{...compressed,offset:.15},...tail.slice(1).map(f=>({...f,offset:.15+f.offset*.85}))];
    return play(next,frames,740,false,'pulse');
  }
  function drag(el,velocity){
    const record=records.get(el);if(!record?.held||blocked()||now()-record.lastUpdate<55)return;
    const from=poseAt(record),speed=clamp(Math.abs(velocity),0,2.4),to=squash(record.kind,1+speed*.48,velocity);
    counters.dragUpdates++;play(record,[{...from,offset:0},{...to,offset:1}],95,true,'drag');
  }
  function spring(s,before={}){
    const el=s?.key;if(!(el instanceof Element)||!el.matches('.switch-knob,.segment-lens,.flow-lens')||!allowed(el))return false;
    // Direct manipulation follows native positions with no easing lag. Only
    // its visual pressure uses the delegated, throttled deformation effect.
    if((s.held||s.dragging)&&!s.keyHeld)return true;
    const current=records.get(el);if(current?.cancelled)return false;
    const value=s.values||s.target||{},lens=el.matches('.segment-lens,.flow-lens');
    const dx=Number(lens?before.cx:before.x)-Number(lens?value.cx:value.x),dy=lens?Number(before.cy)-Number(value.cy):0;
    const widthScale=lens&&value.width>0&&before.width>0?before.width/value.width:1;
    const heightScale=lens&&value.height>0&&before.height>0?before.height/value.height:1;
    if(!Number.isFinite(dx)||!Number.isFinite(dy))return false;
    if(Math.abs(dx)+Math.abs(dy)<.15&&Math.abs(widthScale-1)+Math.abs(heightScale-1)<.005)return false;
    const record=recordFor(el),pose=poseAt(record);
    const from={...pose,x:clamp(pose.x+dx,-900,900),y:clamp(pose.y+dy,-600,600),sx:clamp(pose.sx*widthScale,.2,4),sy:clamp(pose.sy*heightScale,.2,4)};
    record.held=!!(s.keyHeld&&s.held);record.cancelled=false;counters.travelImpulses++;recent.set(el,now());
    const frames=settleFrames(record,from,clamp((Math.abs(dx)+Math.abs(dy))/65,.8,1.35));
    // Intermediate width/height converge as visual scale, never layout size.
    for(let i=1;i<frames.length;i++){
      const t=frames[i].offset,decay=(1-t)*(1-t);
      frames[i].sx+=(from.sx-1)*decay;frames[i].sy+=(from.sy-1)*decay;
    }
    if(record.held){const held=squash(record.kind);for(let i=1;i<frames.length;i++){frames[i].sx+=held.sx-1;frames[i].sy+=held.sy-1;}}
    return play(record,frames,record.kind==='switch'?540:620,record.held,'travel');
  }
  function range(input,{delta=0}={}){
    const el=input?.closest?.('.lg-range-wrap')?.querySelector('.range-thumb');if(!allowed(el)||Math.abs(delta)<.0001)return false;
    updateRangeView(el,input);
    const record=records.get(el);
    if(record?.held){drag(el,clamp(delta*36,-2.4,2.4));return true;}
    if(record&&now()-record.lastUpdate<70)return true;
    const next=recordFor(el),from=poseAt(next),squeezed=squash('range',1.15,Math.sign(delta));
    next.held=false;next.cancelled=false;
    const frames=[{...from,offset:0},{...squeezed,offset:.13},...settleFrames(next,squeezed,.92).slice(1).map(f=>({...f,offset:.13+f.offset*.87}))];
    return play(next,frames,580,false,'range');
  }
  // Real label/icon pixels are copied only for the active control. The
  // original buttons remain the controls, with their state, focus and events.
  function visualLayer(el,kind){
    const layer=document.createElement('span');layer.className='prism-fast-lens-window';
    layer.dataset.prismFastLensLayer=kind;layer.dataset.prismOpticalIgnore='true';
    layer.setAttribute('aria-hidden','true');layer.setAttribute('inert','');
    el.append(layer);return layer;
  }
  function copyLabel(button,box){
    const source=getComputedStyle(button),copy=document.createElement('span');
    copy.className='prism-fast-lens-copy';
    const style=copy.style;style.left=box.left+'px';style.top=box.top+'px';style.width=box.width+'px';style.height=box.height+'px';
    for(const prop of ['font','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','textAlign','whiteSpace','paddingTop','paddingRight','paddingBottom','paddingLeft','gap','flexDirection','alignItems','justifyContent'])if(source[prop])style[prop]=source[prop];
    style.display=source.display==='flex'||source.display==='inline-flex'?'flex':'grid';
    if(style.display==='grid')style.placeItems='center';
    if(button.childNodes?.length){
      for(const node of button.childNodes){
        if(node.nodeType===3){copy.append(node.cloneNode(true));continue;}
        if(!(node instanceof Element)||!node.matches('svg,i,span,strong,small,b,em'))continue;
        const child=node.cloneNode(true),computed=getComputedStyle(node);
        for(const n of [child,...child.querySelectorAll('*')]){
          for(const attr of [...n.attributes])if(attr.name==='id'||attr.name==='name'||attr.name==='for'||attr.name==='tabindex'||attr.name==='role'||attr.name.startsWith('on')||attr.name.startsWith('data-prism'))n.removeAttribute(attr.name);
          n.removeAttribute('class');
        }
        if(node.matches('svg,i'))for(const prop of ['width','height','minWidth','minHeight','background','backgroundImage','backgroundColor','border','borderRadius','boxShadow','opacity','display','flexShrink'])if(computed[prop])child.style[prop]=computed[prop];
        copy.append(child);
      }
    }else copy.textContent=button.textContent||'';
    return copy;
  }
  function openLensView(entry,snapshot){
    closeLensView(entry);if(blocked())return;
    // This small aperture follows the native box, not the rim's additive
    // lift. Its source cutout uses that exact same box. The raised rim can
    // expand around it without revealing duplicate normal-sized letters.
    const pose=entry.callbacks.read?.()||{},bw=pose.baseWidth||pose.width,bh=pose.baseHeight||pose.height;
    if(!(bw>0&&bh>0))return;
    const layer=visualLayer(entry.group,'labels'),aperture=document.createElement('span'),plane=document.createElement('span');
    const radius=parseFloat(getComputedStyle(entry.lens).borderTopLeftRadius)||10;
    layer.style.width=bw+'px';layer.style.height=bh+'px';layer.style.setProperty('--prism-lens-aperture-radius',Math.max(1,radius-3)+'px');
    aperture.className='prism-fast-lens-aperture';plane.className='prism-fast-lens-plane';aperture.append(plane);layer.append(aperture);
    for(const box of snapshot.boxes){
      plane.append(copyLabel(box.button,box));
      box.button.dataset.prismLensSource='true';
      box.button.style.setProperty('--prism-lens-source-x',box.left+'px');box.button.style.setProperty('--prism-lens-source-y',box.top+'px');
    }
    entry.view={layer,plane,boxes:snapshot.boxes,zoom:1.18,inset:3};entry.group.dataset.prismLensActive='true';entry.lens.dataset.prismLensLift='true';
    lensPose(entry.group,entry.lens,pose);
  }
  function closeLensView(entry){
    if(!entry?.view)return;
    for(const box of entry.view.boxes){delete box.button.dataset.prismLensSource;box.button.style.removeProperty('--prism-lens-source-x');box.button.style.removeProperty('--prism-lens-source-y');}
    entry.view.layer.remove();entry.view=null;delete entry.group.dataset.prismLensActive;delete entry.lens.dataset.prismLensLift;
    for(const prop of ['x','y','width','height'])entry.group.style.removeProperty('--prism-lens-'+prop);
  }
  function lensPose(group,lens,pose){
    window.PrismFastOptics?.nativePose?.(lens,{kind:'lens',anchor:group,...pose});
    const entry=lensOwners.get(lens),view=entry?.view;if(!view||entry.group!==group)return;
    const {cx,cy,width,height}=pose,bw=pose.baseWidth||width,bh=pose.baseHeight||height;
    if(![cx,cy,width,height,bw,bh].every(Number.isFinite)||width<=0||height<=0)return;
    const sx=width/bw,sy=height/bh,z=view.zoom,pad=view.inset;
    view.layer.style.transform=`translate3d(${(cx-bw/2).toFixed(3)}px,${(cy-bh/2).toFixed(3)}px,0) scale(${sx.toFixed(6)},${sy.toFixed(6)})`;
    view.plane.style.transform=`matrix(${(z/sx).toFixed(6)},0,0,${(z/sy).toFixed(6)},${(bw/2-pad-z*cx/sx).toFixed(3)},${(bh/2-pad-z*cy/sy).toFixed(3)})`;
    group.style.setProperty('--prism-lens-x',(cx-width/2+pad*sx)+'px');group.style.setProperty('--prism-lens-y',(cy-height/2+pad*sy)+'px');
    group.style.setProperty('--prism-lens-width',Math.max(0,width-2*pad*sx)+'px');group.style.setProperty('--prism-lens-height',Math.max(0,height-2*pad*sy)+'px');
  }
  function openRangeView(el){
    closeRangeView(el);if(blocked())return;
    const wrap=el.closest('.lg-range-wrap'),input=wrap?.querySelector('input[type="range"]'),rail=wrap?.querySelector('.range-rail');
    if(!input||!rail)return;
    const width=wrap.clientWidth||wrap.offsetWidth,thumbWidth=el.offsetWidth,thumbHeight=el.offsetHeight;
    if(!(width>0&&thumbWidth>0&&thumbHeight>0))return;
    const layer=visualLayer(el,'rail'),track=document.createElement('span');track.className='prism-fast-range-track';layer.append(track);
    track.style.width=width+'px';track.style.height='6px';track.style.top=(thumbHeight/2-3)+'px';
    rangeViews.set(el,{layer,track,width,thumbWidth,zoom:1.32});el.dataset.prismLensLift='true';updateRangeView(el,input);
  }
  function updateRangeView(el,input){
    const view=rangeViews.get(el);if(!view)return;
    const min=Number(input.min)||0,max=Number(input.max)||100,f=clamp((Number(input.value)-min)/(max-min||1),0,1),center=view.thumbWidth/2+(view.width-view.thumbWidth)*f;
    view.track.style.setProperty('--prism-range-magnified-fill',center+'px');
    view.track.style.transform=`translate3d(${(view.thumbWidth/2-view.zoom*center).toFixed(3)}px,0,0) scale(${view.zoom},${view.zoom})`;
  }
  function closeRangeView(el){const view=rangeViews.get(el);if(!view)return;view.layer.remove();rangeViews.delete(el);delete el.dataset.prismLensLift;}

  // Immediate capture prevents a quick jump off the initial button from
  // losing the gesture before the old movement threshold can claim it.
  // Final selection also samples pointerup coordinates, not a stale move.
  function bindLens(group,lens,callbacks){
    if(!(group instanceof Element)||!(lens instanceof Element)||!fast(lens))return false;
    let entry=lensBindings.get(group);if(entry){entry.callbacks=callbacks;return true;}
    for(const old of [...lensBindings.values()])if(!old.group.isConnected)unbindLens(old);
    entry={group,lens,callbacks,gesture:null,view:null,suppressUntil:0,handlers:[]};lensBindings.set(group,entry);lensOwners.set(lens,entry);
    group.dataset.prismFastDrag='ready';
    const listen=(type,fn,options)=>{group.addEventListener(type,fn,options);entry.handlers.push([type,fn,options]);};
    const snapshot=()=>{
      const buttons=callbacks.buttons().filter(b=>b.isConnected&&!b.matches(':disabled,[aria-disabled="true"]'));
      if(!buttons.length)return null;
      const rect=group.getBoundingClientRect(),gw=group.offsetWidth||rect.width,gh=group.offsetHeight||rect.height;
      const boxes=buttons.map(button=>{const left=button.offsetLeft||0,top=button.offsetTop||0,width=button.offsetWidth,height=button.offsetHeight;return {button,left,top,width,height,cx:left+width/2,cy:top+height/2};}).filter(b=>b.width>0&&b.height>0);
      if(!boxes.length)return null;
      const vertical=boxes.length>1&&Math.abs(boxes[1].cy-boxes[0].cy)>Math.abs(boxes[1].cx-boxes[0].cx);
      const scaleX=rect.width/gw||1,scaleY=rect.height/gh||1;
      counters.lensSnapshots++;return {boxes,vertical,rect,scaleX,scaleY,borderX:group.clientLeft||0,borderY:group.clientTop||0,minX:Math.min(...boxes.map(b=>b.cx)),maxX:Math.max(...boxes.map(b=>b.cx)),minY:Math.min(...boxes.map(b=>b.cy)),maxY:Math.max(...boxes.map(b=>b.cy))};
    };
    const point=(event,s)=>({x:(event.clientX-s.rect.left)/s.scaleX-s.borderX,y:(event.clientY-s.rect.top)/s.scaleY-s.borderY});
    const validBox=box=>box.button.isConnected&&!box.button.matches(':disabled,[aria-disabled="true"]');
    const nearest=(s,x,y)=>s.boxes.filter(validBox).reduce((best,box)=>!best||Math.hypot(box.cx-x,box.cy-y)<Math.hypot(best.cx-x,best.cy-y)?box:best,null);
    const update=(event,final=false)=>{
      const d=entry.gesture;if(!d)return null;const p=point(event,d.snapshot),dx=p.x-d.start.x,dy=p.y-d.start.y;
      const along=d.snapshot.vertical?dy:dx,across=d.snapshot.vertical?dx:dy;
      if(!d.moved&&Math.abs(across)>Math.abs(along)&&Math.abs(across)>8){entry.end(event,true);return null;}
      if(!d.moved&&Math.abs(along)>5)d.moved=true;
      if(!d.moved&&!final)return d.initial;
      const x=clamp(p.x-d.grabX,d.snapshot.minX,d.snapshot.maxX),y=clamp(p.y-d.grabY,d.snapshot.minY,d.snapshot.maxY),near=nearest(d.snapshot,x,y);
      if(!near){entry.end(event,true);return null;}
      d.nearest=d.moved?near:d.initial;
      if(d.moved){const pose={cx:d.snapshot.vertical?near.cx:x,cy:d.snapshot.vertical?y:near.cy,width:near.width,height:near.height};entry.callbacks.move(pose);counters.lensMoves++;}
      return d.nearest;
    };
    entry.end=(event,cancelled=false)=>{
      const d=entry.gesture;if(!d||(Number.isFinite(event?.pointerId)&&event.pointerId!==d.id))return;
      const releaseEvent=event?.type==='pointerup'&&!cancelled;
      if(releaseEvent&&Number.isFinite(event.clientX)&&Number.isFinite(event.clientY))update(event,true);
      if(entry.gesture!==d)return;
      entry.gesture=null;entry.suppressUntil=now()+500;
      try{if(group.hasPointerCapture(d.id))group.releasePointerCapture(d.id);}catch(_){}
      closeLensView(entry);
      const target=d.nearest?.button;
      if(releaseEvent&&target?.isConnected&&!target.matches(':disabled,[aria-disabled="true"]')){entry.callbacks.commit(target);counters.lensCommits++;}
      else{entry.callbacks.cancel();counters.lensCancels++;}
      release(lens,{cancelled:!releaseEvent});
    };
    listen('pointerdown',event=>{
      if(event.button!==0||entry.gesture||destroyed||scrolling||document.hidden||!fast(lens)||group.closest('[inert],[hidden],[aria-disabled="true"]'))return;
      const owner=event.target.closest?.('button');if(owner?.matches(':disabled,[aria-disabled="true"]'))return;
      const snap=snapshot();if(!snap)return;
      // Previous/next pager actions are native buttons outside the movable
      // choices. Do not capture or turn their click into a selected-page tap.
      if(owner&&!snap.boxes.some(box=>box.button===owner))return;
      const p=point(event,snap),initial=snap.boxes.find(b=>b.button===owner)||snap.boxes.find(b=>b.button===entry.callbacks.selected?.())||nearest(snap,p.x,p.y);
      if(!initial)return;
      entry.suppressUntil=0;entry.gesture={id:event.pointerId,snapshot:snap,start:p,initial,nearest:initial,moved:false,grabX:p.x-initial.cx,grabY:p.y-initial.cy};
      window.PrismFastOptics?.beginControl?.(lens,{kind:'lens',anchor:group,rect:snap.rect,scaleX:snap.scaleX,scaleY:snap.scaleY,borderX:snap.borderX,borderY:snap.borderY});
      group.dataset.prismDragAxis=snap.vertical?'y':'x';entry.callbacks.begin();
      try{group.setPointerCapture(event.pointerId);}catch(_){}
      openLensView(entry,snap);entry.callbacks.move({cx:initial.cx,cy:initial.cy,width:initial.width,height:initial.height});press(lens);
    });
    listen('pointermove',event=>{if(entry.gesture?.id===event.pointerId)update(event);},{passive:true});
    listen('pointerup',event=>entry.end(event));
    listen('pointercancel',event=>entry.end(event,true));
    listen('lostpointercapture',event=>entry.end(event,true));
    listen('click',event=>{
      if(entry.suppressUntil>now()&&event.isTrusted&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation?.();event.stopPropagation();}
    },true);
    return true;
  }
  function unbindLens(entry){
    entry.end?.(null,true);closeLensView(entry);for(const [type,fn,options]of entry.handlers)entry.group.removeEventListener(type,fn,options);
    lensBindings.delete(entry.group);lensOwners.delete(entry.lens);delete entry.group.dataset.prismFastDrag;delete entry.group.dataset.prismDragAxis;
  }
  function cancelAll(){for(const entry of lensBindings.values())entry.end?.(null,true);for(const record of [...records.values()]){recent.set(record.el,now());discard(record,true);}for(const el of [...rangeViews.keys()])closeRangeView(el);pointers.clear();keys.clear();}
  const intersection=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries)if(!entry.isIntersecting){const record=records.get(entry.target);if(record)discard(record,true);}
  },{threshold:0}):null;

  on(document,'pointerdown',event=>{
    if(event.button!==0||blocked())return;const el=resolve(event.target);if(!allowed(el))return;
    pointers.set(event.pointerId,{el,x:event.clientX,y:event.clientY,time:now(),pointerType:event.pointerType||'mouse'});press(el);
  },{capture:true,passive:true});
  on(document,'pointermove',event=>{
    const held=pointers.get(event.pointerId);if(!held||blocked())return;
    const time=now(),dt=Math.max(8,time-held.time),velocity=clamp((event.clientX-held.x)/dt,-2.4,2.4);
    held.x=event.clientX;held.y=event.clientY;held.time=time;drag(held.el,velocity);
  },{capture:true,passive:true});
  const endPointer=event=>{
    const held=pointers.get(event.pointerId);if(!held)return;pointers.delete(event.pointerId);release(held.el,{cancelled:event.type!=='pointerup'});
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture'])on(document,type,endPointer,{capture:true,passive:true});
  on(document,'pointerout',event=>{
    const held=pointers.get(event.pointerId);if(!held||held.pointerType!=='mouse')return;
    const record=records.get(held.el);if(!record||!['button','choice','surface'].includes(record.kind))return;
    if(event.relatedTarget instanceof Element&&held.el.contains(event.relatedTarget))return;
    pointers.delete(event.pointerId);release(held.el,{cancelled:true});
  },{capture:true,passive:true});
  on(document,'keydown',event=>{
    if(event.repeat||![' ','Enter'].includes(event.key)||blocked())return;
    const el=resolve(event.target);if(!allowed(el)||kindOf(el)==='range')return;
    keys.set(event.key,el);press(el);
  },true);
  on(document,'keyup',event=>{const el=keys.get(event.key);if(el){keys.delete(event.key);release(el);}},true);
  on(document,'focusout',event=>{
    for(const [key,el]of keys)if(el===event.target||el.contains(event.target)||resolve(event.target)===el){keys.delete(key);release(el,{cancelled:true});}
  },true);
  on(document,'click',event=>{
    const el=resolve(event.target);if(!allowed(el)||kindOf(el)==='range')return;
    if(now()-(recent.get(el)??-Infinity)<160)return;
    // Click-only activation covers assistive technology, label forwarding,
    // programmatic clicks and virtual rows without a per-control listener.
    pulse(el);
  },true);
  on(document,'prism:scrollstate',event=>{scrolling=!!event.detail?.active;if(scrolling)cancelAll();});
  on(document,'visibilitychange',()=>{if(document.hidden)cancelAll();});
  on(window,'blur',cancelAll);
  on(window,'prism:motionchange',()=>{if(blocked())cancelAll();});
  if(compact.addEventListener)on(compact,'change',cancelAll);
  if(media.addEventListener)on(media,'change',()=>{if(media.matches)cancelAll();});
  on(window,'pagehide',event=>{if(event.persisted)cancelAll();else destroy();});
  function destroy(){
    if(destroyed)return;destroyed=true;cancelAll();intersection?.disconnect();
    for(const entry of [...lensBindings.values()])unbindLens(entry);
    for(const [target,type,handler,options]of listeners)target.removeEventListener(type,handler,options);listeners.length=0;
    delete document.documentElement.dataset.prismJelly;
  }
  document.documentElement.dataset.prismJelly='ready';
  window.PrismJelly={compact,press,release,pulse,spring,range,bindLens,lensPose,sampleMotion,cancel:cancelAll,destroy,
    getStats:()=>({...counters,active:records.size,held:[...records.values()].filter(r=>r.held).length,running:[...records.values()].filter(r=>r.animation?.playState==='running').length,limit:LIMIT,scrolling,destroyed,jsAnimationFrames:0}),
  };
})();
