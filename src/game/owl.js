import * as T from 'three';
import {binary,readBundle,U,v3,rad,PI,TAU,smooth,clamp,mix} from './core.js';
import {featherAttribute, FeatherMotion} from './plumes.js';
import {vertexShader,fragmentShader} from './skin.js';
function grid(desc,lod){
 let total=0,off=0,spans=[];
 for(let [num,r,c,loop,rev,k] of desc.grids){
   let hair=k==2||k==9||k==12,eye=k==4||k==5||k==6;
   let f=(hair?[1,.93,.64,.45,.19]:eye?[1,.58,.31,.16,.079]:[1,.73,.44,.255,.135])[lod];
   let R=Math.min(r,Math.max(3,Math.round(r*f))),C=Math.min(c,Math.max(loop?9:3,Math.round(c*f)));
   let each=hair?[1,2,7,26][lod]:1;
   if(lod>=3&&(k==2||k==9||k==12||k==10)){off+=num*r*c;continue}
   if(lod>=2&&num>180&&!hair)each=lod===4?9:lod===3?4:2;
   let rows=Array.from({length:R},(_,a)=>Math.round((r-1)*a/(R-1))*c);
   let cols=Array.from({length:C+loop},(_,a)=>Math.round((c-1+loop)*a/(C-1+loop))%c);
   spans.push({rows,cols,off,rev,num,each,area:r*c});off+=num*r*c;total+=Math.ceil(num/each)*(R-1)*(C-1+loop)*6;
 }
 let idx=new (off>65535?Uint32Array:Uint16Array)(total),i=0;
 for(let {rows,cols,off,rev,num,each,area} of spans)for(let e=0;e<num;e+=each){
   let st=off+area*e;
   for(let u=0;u<rows.length-1;u++){
     let l=st+rows[u+rev],h=st+rows[u+1-rev];
     for(let v=0;v<cols.length-1;v++){
       let a=l+cols[v],b=l+cols[v+1],c=h+cols[v+1],d=h+cols[v];
       idx[i++]=a;idx[i++]=b;idx[i++]=c;idx[i++]=a;idx[i++]=c;idx[i++]=d;
     }
   }
 }
 return new T.BufferAttribute(idx,1);
}
// Every owl draws its own index level and morphs its own lids/irises.
// The dense, immutable feather buffers and LOD tables live only once.
function create(d,name,get,src=null){
 const g=new T.BufferGeometry(),att=(tag,b,n,norm=false)=>g.setAttribute(tag,new T.BufferAttribute(b,n,norm));
 const shape=d.shape?(src?src.shape:get(d.shape,Int16Array)):null;
 let p,base=null;
 if(src){
    for(const [attr,b] of Object.entries(src.g.attributes))g.setAttribute(attr,b);
    if(shape){base=src.base;p=base.slice();att('position',p,3)}
 }else{
    p=Float32Array.from(get(d.pos,Int16Array),v=>v/4095);
    att('position',p,3);att('normal',get(d.norm,Int8Array),3,true);
    let c=get(d.rgb,Uint8Array);
    att('plum',c,4);att('under',d.down?get(d.down,Uint8Array):c,d.down?3:4);
    att('param',get(d.aux,Uint8Array),4);featherAttribute(g,d.grids,.1);
    if(shape)base=p.slice();
 }
 let lods=src?src.lods:[],level=-1,prior=-120;
 return {g,name,base,shape,lods,select(l){
    if(l===level)return;level=l;
    if(!lods[l])lods[l]=grid(d,l);
    g.setIndex(lods[l]);
 },morph(x,exact=false){
    if(!shape||(!exact&&Math.abs(prior-x)<.002))return;prior=x;
    let iris=name.startsWith('iris'),t=iris?x:clamp(x)*5,lo=iris?0:Math.floor(t),hi=iris?1:Math.min(lo+1,5),w=t-lo;
    let a0=(lo-1)*p.length,a1=(hi-1)*p.length;
    for(let i=0;i<p.length;i++)p[i]=base[i]+((lo?shape[a0+i]*(1-w):0)+shape[a1+i]*w)/32767;
    g.attributes.position.needsUpdate=true;
 }};
}
const mat=()=>new T.Matrix4(),qu=()=>new T.Quaternion(),tmpV=v3(),tmpQ=qu(),Z=v3(0,0,1),Y=v3(0,1,0),X=v3(1,0,0);
export class Owl{
 constructor(light,source=null){
   let [data,get]=source?[source.data,null]:readBundle(binary('owl'));
   this.data=data;this.clips=data.clips;
   this.bubo=!!source;
   this.related=new Set();this.master=source;
   if(source)source.related.add(this);
   this.shadowLayer=source?4:2;
   if(!source)for(let a of Object.values(this.clips)){a.pose=get(a.poses);a.eye=get(a.morph)}
   this.root=new T.Group();this.model=new T.Group();this.root.add(this.model);
   this.model.rotation.x=-PI/2;this.model.scale.setScalar(.1);
   this.shadow=new T.WebGLRenderTarget(1536,1536,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
   this.shadow.depthTexture=new T.DepthTexture(1536,1536,T.UnsignedIntType);
   this.camera=new T.OrthographicCamera(-.45,.45,.45,-.45,.01,3.1);
   this.nodes=data.nodes.map(d=>({...d,m:mat(),inv:d.basis?mat().fromArray(d.basis.flat()).transpose().invert():null,p:v3(),q:qu(),s:v3()}));
   this.plumes=new FeatherMotion(4.965);
   let u=this.u={...light,...this.plumes.u,joints:U(this.nodes.map(mat)),shadowMatrix:U(mat()),key:U(v3(-.91,.61,.22).normalize()),shadowTex:U(this.shadow.depthTexture),texel:U(1/1536),wind:U(.14),huntGrip:U(new T.Vector2()),glass:U(0)};
   const defines=source?{EURASIAN:1}:{};
   if(source){u.key=source.u.key;u.tint=U(v3(1,1,1))}
   this.mat=new T.ShaderMaterial({uniforms:u,defines,vertexShader,fragmentShader,side:T.DoubleSide});
   this.glass=new T.ShaderMaterial({uniforms:{...u,glass:U(1)},vertexShader,fragmentShader,transparent:true,depthWrite:false});
   this.depth=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:T.DoubleSide,colorWrite:false});
   this.parts=[];
   for(let [name,d] of Object.entries(data.surfaces)){
      if(source&&name==='cedar')continue;
      let part=create(d,name,get,source?.parts.find(s=>s.name===name)),m=new T.Mesh(part.g,name==='glass'?this.glass:this.mat);
      m.name=name;m.frustumCulled=false;m.layers.enable(this.shadowLayer);
      if(name==='glass'){m.layers.disable(this.shadowLayer);m.renderOrder=4}
      if(name==='cedar'){
        this.perch=new T.Group();this.perch.position.set(0,1.42,0);this.perch.add(m);m.layers.disable(2);
        m.rotation.x=-PI/2;m.scale.setScalar(.1);
        let rest=this.nodes.map(mat);rest[0].makeRotationZ(-.39);
        m.material=new T.ShaderMaterial({uniforms:{...u,joints:U(rest)},vertexShader,fragmentShader,side:T.DoubleSide});
      }else this.model.add(m);
      part.mesh=m;this.parts.push(part);
   }
   this.lod=-1;this.triangles=0;this.blink=new Float32Array(6);
 }
 upgrade(bytes){
    const [data,get]=readBundle(bytes);
    for(const a of Object.values(data.clips)){a.pose=get(a.poses);a.eye=get(a.morph)}
    const swap=(bird,master)=>{
       bird.data=data;bird.clips=data.clips;
       bird.parts=bird.parts.map(old=>{
          const p=create(data.surfaces[old.name],old.name,get,master?.parts.find(s=>s.name===old.name));
          p.mesh=old.mesh;p.select(Math.max(0,bird.lod));
          p.mesh.geometry=p.g;old.g.dispose();return p
       })
    };
    swap(this,null);
    for(const bird of this.related)swap(bird,this)
 }
 choose(pixels,force=false){
    let a=[269,111,45],l=pixels>a[0]?0:pixels>a[1]?1:pixels>a[2]?2:3;
    if(this.lod>=0&&Math.abs(this.lod-l)===1&&Math.abs(pixels/a[Math.min(this.lod,l)]-1)<.115)l=this.lod;
    this.lod=force?0:l;
 }
 pose(t,aim=0,state=null,simulationTime=t){
   const open=state?.open||0,fly=open>.001,air=this.clips.sky;
   this.u.wind.value=.14+open*1.26;
   const strike=state?.strike||0,grip=state?.clench||0,carry=state?.carry||0,meal=state?.eat||0;
   this.u.huntGrip.value.set(strike*(1-grip),grip);
   const N=this.nodes,seq=t%19;
   // Long holds, with complete, unretimed source movement on each turn.
   let hold=36+3.4*Math.sin(.99*t)+2*Math.sin(t*1.31);
   let f=seq<5?hold:seq<6.1?mix(hold,5,smooth(5,6.1,seq)):seq<7.3?5:seq<8.1?5+48*(seq-7.3):mix(43.4,hold,smooth(8.1,8.7,seq));
   let a=this.clips.roost,g=this.clips.gaze;
   let v=smooth(10,10.7,seq)*(1-smooth(14.8,16.3,seq));
   let gf=clamp((seq-10.63)*48,0,83),gi=Math.floor(gf),gj=Math.min(83,gi+1),gw=gf-gi;
   let from=Math.floor(f),to=Math.min(from+1,a.frames-1),u=f-from;
   let k0=from*510,k1=to*510;
   const af=((state?.clock||0)*48+10)%176,ai=Math.floor(af),aj=ai+1,aw=af-ai;
   const ss=smooth(0.,15.,af);
   const fold=smooth(.0,.71,open);
   const w=air.pose;
   const read=(i,p,q,s,offset)=>{
     let a=(ai+offset)*510+i*10,h=a+510;
     p.fromArray(w,a).lerp(tmpV.fromArray(w,h),aw);
     q.fromArray(w,a+3).slerp(tmpQ.fromArray(w,h+3),aw);
     s.fromArray(w,a+7).lerp(tmpV.fromArray(w,h+7),aw);
   };
   let pos=v3(),rot=qu(),scale=v3();
   for(let i=0;i<6;i++)this.blink[i]=mix(mix(a.eye[from*6+i],a.eye[to*6+i],u),mix(g.eye[gi*6+i],g.eye[gj*6+i],gw),v);
   if(fly)for(let i=0;i<6;i++)this.blink[i]=mix(this.blink[i],mix(air.eye[ai*6+i],air.eye[aj*6+i],aw),open);
   let t0=t%5.73;
   let b=smooth(3.52,3.59,t0)*(1.-smooth(3.606,3.77,t0));
   for(let i of [0,1,3,4])this.blink[i]=mix(this.blink[i],1,b*(1.-open));
   for(let i of [2,5])this.blink[i]=clamp(this.blink[i]+.25*this.u.night.value+.04*Math.sin(t*1.5));
   for(let i=0;i<N.length;i++){
     let {p,q,s,m,parent,inv}=N[i],j=k0+i*10,b=k1+i*10;
     p.fromArray(a.pose,j).lerp(tmpV.fromArray(a.pose,b),u);
     s.fromArray(a.pose,j+7).lerp(tmpV.fromArray(a.pose,b+7),u);
     q.fromArray(a.pose,j+3).slerp(tmpQ.fromArray(a.pose,b+3),u);
     if(v>0&&i<13){
       let j=gi*510+i*10,b=gj*510+i*10;
       p.lerp(tmpV.fromArray(g.pose,j).lerp(v3().fromArray(g.pose,b),gw),v);
       s.lerp(tmpV.fromArray(g.pose,j+7).lerp(v3().fromArray(g.pose,b+7),gw),v);
       q.slerp(tmpQ.fromArray(g.pose,j+3).slerp(qu().fromArray(g.pose,b+3),gw),v);
     }
     if(i<13){
       if(i===0)q.setFromAxisAngle(Z,-.39);
       if(i===3||i===4){
          let a0=.049*Math.sin(t*.62)+aim;
          q.premultiply(tmpQ.setFromAxisAngle(Z,a0*(i==3?1.:.48)));
          q.multiply(tmpQ.setFromAxisAngle(Y,(i==3?1.:.42)*(.071*Math.sin(.96*t)-.05+.085*aim)));
          p.z+=.012*Math.sin(t*2.51);
       }
       if(i===2)s.y*=1+.012*Math.sin(t*2.51);
       if(i===5||i===6)q.multiply(tmpQ.setFromAxisAngle(X,.045*Math.sin(t*3.1+i*.54)));
     }
     if(state?.hunt&&(i===3||i===4)&&!carry){
        const h=state.hunt;
        const blend=smooth(-h.inspect,-.021,state.elapsed)*smooth(.517,.227,state.elapsed);
        if(blend>0){
           // Compensate for the actual source clip and parent turn. In
           // Blender the bill points along -Y and the yaw axis is +Z.
           tmpV.set(0,-1,0).applyQuaternion(q);
           const portion=i===3?1:.454;
           const bearing=clamp(h.bearing-(state.yaw-state.startYaw),-2.178,2.178);
           const yaw=Math.atan2(tmpV.x,-tmpV.y)-.39;
           const pitch=Math.asin(clamp(tmpV.z,-1,1));
           q.premultiply(tmpQ.setFromAxisAngle(Z,blend*(portion*bearing-yaw)));
           q.multiply(tmpQ.setFromAxisAngle(X,blend*(portion*h.tilt+pitch)));
        }
     }
     if(state?.crouch&&(i===1||i===3||i===4)){
        p.z-=state.crouch*(i===3?.346:.236);
        if(i===1)q.premultiply(tmpQ.setFromAxisAngle(X,.14*state.crouch));
     }
     if(fly){
        read(i,pos,rot,scale,0);
        if(ss<1){
          const z=v3(),r=qu(),h=v3();read(i,z,r,h,176);
          pos.lerp(z,1-ss);rot.slerp(r,1-ss);scale.lerp(h,1-ss)
        }
        if(i>=27&&state.coast>.001){
           // Horizontal gliding pose, while the roots of the wings keep banking with the torso.
           let k=134*510+i*10;
           rot.slerp(tmpQ.fromArray(w,k+3),state.coast*.974);
           pos.lerp(tmpV.fromArray(w,k),state.coast*.963)
        }
        if(i>=27&&state.guard>.001){
           let frame=state.wingFrame,index=Math.floor(frame),sub=frame-index,k=index*510+i*10;
           let wq=tmpQ.fromArray(w,k+3).slerp(qu().fromArray(w,k+513),sub);
           rot.slerp(wq,state.guard);
           pos.lerp(tmpV.fromArray(w,k).lerp(v3().fromArray(w,k+510),sub),state.guard);
        }
        if(i===0){
           rot.identity();pos.x=pos.y=0;pos.z*=1.21*(1.-(state.guard||0))
        }
        if(i===3||i===4){
          rot.premultiply(tmpQ.setFromAxisAngle(Y,-state.bank*(i===3?.61:.24)));
          rot.premultiply(tmpQ.setFromAxisAngle(Z,state.bank*(i===3?.32:.18)));
        }
        if((i===3||i===4)&&state.hunt){
           rot.premultiply(tmpQ.setFromAxisAngle(X,(i===3?.318:.121)*(1.-grip)*smooth(-4.,-.861,state.hunt.delta)));
        }
        if(i===14)rot.multiply(tmpQ.setFromAxisAngle(Z,-state.bank*.54));
        let msk=i>=13?1:open;
        p.lerp(pos,msk);s.lerp(scale,msk);q.slerp(rot,msk);
        if(i===13||i===14){
           p.z+=1.94*(1.-open);
           p.y-=.165*(1.-open);
           s.x*=mix(.124,1,smooth(.015,.94,open));
           s.y*=mix(.29,1,smooth(.0,.88,open));
           s.z*=mix(.33,1,open);
           q.premultiply(tmpQ.setFromAxisAngle(X,1.08*(1.-open)));
        }
        if(i===11||i===12){
           s.multiplyScalar(1.-.96*fold);p.x*=1.-.62*fold;
        }
     }
     if((i===9||i===10)&&(strike+carry>.001)){
        // Blend the actual talon joints out of their tucked sky pose. The
        // same matrices drive the independent body that they are holding.
        const reach=Math.max(strike,carry),side=i===9?-1:1,tuck=open*(1-strike);
        let x=side*(.239+.097*(1.-open)+.04*strike*(1.-grip));
        let y=.574*tuck-.231*strike-.109*(1.-open);
        let z=-1.457*strike-1.035*tuck+.267*(1.-open);
        p.lerp(tmpV.set(x,y,z),reach);
        q.slerp(tmpQ.setFromEuler(new T.Euler(.338*tuck-.023*strike,0,side*.139,'ZXY')),reach);
        s.lerp(tmpV.set(.806,.821,.814),reach);
     }
     if(meal&&(i===3||i===4)){
        q.premultiply(tmpQ.setFromAxisAngle(X,(i===3?.684:.267)*meal));
        p.z-=meal*(i===3?.674:.275);p.y-=meal*(i===3?.468:.238);
     }
     if(this.bubo){
        // Local edits are made in the bind frame. Keep the eyes, lids,
        // tuft roots and bill on the original skull throughout each turn.
        if(i===3)s.x*=1.034;
        if(i===2)s.x*=1.027;
        if(i===5||i===6){
           const side=i===5?-1:1;
           q.premultiply(tmpQ.setFromAxisAngle(Y,side*(.174+.042*open)));
           s.x*=1.073;s.z*=1.084;
        }
     }
     m.compose(p,q,s);if(parent>=0)m.premultiply(N[parent].m);
     let bm=this.u.joints.value[i].copy(m);if(inv)bm.multiply(inv);
   }
   const head=N[3].m.elements,outer=N[38].m.elements;
   this.plumes.step(simulationTime,Math.atan2(head[1],head[0]),outer[14]*.52*open,state);
   this.fly=fly;this.selectParts(open)
 }
 selectParts(open){
   this.triangles=0;
   for(let o of this.parts){
     let n=o.name,wing=n==='wing'||n==='filigree';
     let l=wing?Math.max(0,this.lod-(this.lod===4?0:1)):n==='cedar'?1:this.lod;
     o.mesh.visible=wing?open>.018:n==='fold'?open<.61:true;
     if(!o.mesh.visible)continue;
     o.select(l);this.triangles+=o.g.index.count/3;
     if(n.startsWith('iris'))o.morph(this.blink[n.endsWith('R')?2:5],this.exact);
     if(n.startsWith('lid'))o.morph(this.blink[(n.endsWith('R')?0:3)+(n[3]==='U'?0:1)],this.exact);
   }
 }
 shadowPass(r,scene){
   const size=this.bubo?this.root.scale.x:1;
   let c=this.camera,focus=this.root.position.clone();focus.y+=(this.fly?.045:.194)*size;
   c.position.copy(focus).addScaledVector(this.u.key.value,1.6*size);
   let span=(this.fly?.85:.393)*size;
   if(this.bubo)c.far=3.1*size;
   c.left=-span;c.right=span;c.top=span;c.bottom=-span;
   c.lookAt(focus);c.updateProjectionMatrix();c.updateMatrixWorld();
   this.u.shadowMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
   c.layers.set(this.shadowLayer);scene.overrideMaterial=this.depth;
   r.setRenderTarget(this.shadow);r.render(scene,c);r.setRenderTarget(null);scene.overrideMaterial=null;
 }
}
