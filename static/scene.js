(()=>{var En=()=>globalThis.BirdLang?.current==="en",ot=n=>globalThis.BirdLang?.tr(n)??n,cr=n=>globalThis.BirdLang?.subject(n)??n;var Vl=()=>En()?"en-US":"zh-CN";function Gl(n,t,e="photo",i=e+"s"){return Number(n).toLocaleString(Vl())+" "+(En()?Number(n)===1?e:i:t)}function Qp(n){return En()?n.replace(/^观鸟模拟器_(.*?)_(?=\d{8}_)/,(t,e)=>"Birdwatching_"+cr(e)+"_").replace("_热成像_","_Thermal_"):n}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gc="173";var wm=0,Wf=1,Mm=2;var qf=1,Sm=2,Wn=3,In=0,bi=1,be=2,ps=0,gr=1,Ya=2,Xf=3,Yf=4,Tm=5,Ns=100,Am=101,Em=102,Cm=103,Rm=104,Pm=200,Im=201,Lm=202,km=203,fc=204,dc=205,zm=206,Dm=207,Um=208,Fm=209,Nm=210,Bm=211,Om=212,Vm=213,Gm=214,Hc=0,Wc=1,qc=2,vr=3,Xc=4,Yc=5,jc=6,Zc=7,jf=0,Hm=1,Wm=2,ms=0,qm=1,Xm=2,Ym=3,jm=4,Zm=5,$m=6,Jm=7;var Zf=300,Cr=301,Rr=302,$c=303,Jc=304,ja=306,xr=1e3,Us=1001,pc=1002,Ke=1003,Km=1004;var Za=1005;var Vi=1006,Kc=1007;var qn=1008;var Yi=1009,$f=1010,Jf=1011,Co=1012,Qc=1013,Ri=1014,Ln=1015,Hs=1016,th=1017,eh=1018,Pr=1020,Kf=35902,Qf=1021,td=1022,bn=1023,ed=1024,id=1025,mr=1026,yr=1027,Ws=1028,ih=1029,nd=1030,nh=1031;var sh=1033,$a=33776,Ja=33777,Ka=33778,Qa=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,vh=37813,xh=37814,yh=37815,_h=37816,bh=37817,wh=37818,Mh=37819,Sh=37820,Th=37821,tl=36492,Ah=36494,Eh=36495,sd=36283,Ch=36284,Rh=36285,Ph=36286;var Ra=2300,mc=2301,uc=2302,Ff=2400,Nf=2401,Bf=2402;var Qm=3200,t0=3201;var e0=0,i0=1,gs="",rn="srgb",_r="srgb-linear",Pa="linear",Ne="srgb";var pr=7680;var Of=519,n0=512,s0=513,r0=514,rd=515,o0=516,a0=517,l0=518,c0=519,gc=35044,el=35048;var od="300 es",Hn=2e3,Ia=2001;var us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,vc=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Zv(n,t){return(n%t+t)%t}function df(n,t,e){return(1-e)*n+e*t}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],_=s[1],y=s[4],x=s[7],w=s[2],A=s[5],T=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*g+a*y+l*A,r[6]=o*m+a*x+l*T,r[1]=c*v+h*_+u*w,r[4]=c*g+h*y+u*A,r[7]=c*m+h*x+u*T,r[2]=f*v+d*_+p*w,r[5]=f*g+d*y+p*A,r[8]=f*m+d*x+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pf.makeScale(t,e)),this}rotate(t){return this.premultiply(pf.makeRotation(-t)),this}translate(t,e){return this.premultiply(pf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pf=new ve;function ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=wo("canvas");return n.style.display="block",n}var tm={};function Ir(n){n in tm||(tm[n]=!0,console.warn(n))}function u0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function f0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function d0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var em=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $v(){let n={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Pa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_r]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:em,fromXYZ:im,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:em,fromXYZ:im,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Re=$v();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ao===void 0&&(ao=wo("canvas")),ao.width=t.width,ao.height=t.height;let i=ao.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ao}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jv=0,La=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mf(s[o].image)):r.push(mf(s[o]))}else r=mf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kv=0,Ei=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Us,s=Us,r=Vi,o=qn,a=bn,l=Yi,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Fs(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Us:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Us:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=Zf;Ei.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,w=(m+1)/2,A=(h+f)/4,T=(u+v)/4,S=(p+g)/4;return y>x&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=T/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ei(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let e=Object.assign({},t.texture.image);return this.texture.source=new La(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends Ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*v,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),A=Math.atan2(w,m*_);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}let x=a*_;if(l=l*g+f*x,c=c*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gf.copy(this).projectOnVector(t),this.sub(gf)}reflect(t){return this.sub(gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new K,nm=new _e,gn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(t.matrixWorld),this.union(Hl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),Wl.subVectors(this.max,ba),lo.subVectors(t.a,ba),co.subVectors(t.b,ba),ho.subVectors(t.c,ba),Rs.subVectors(co,lo),Ps.subVectors(ho,co),hr.subVectors(lo,ho);let e=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-hr.z,hr.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,hr.z,0,-hr.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-hr.y,hr.x,0];return!vf(e,lo,co,ho,Wl)||(e=[1,0,0,0,1,0,0,0,1],!vf(e,lo,co,ho,Wl))?!1:(ql.crossVectors(Rs,Ps),e=[ql.x,ql.y,ql.z],vf(e,lo,co,ho,Wl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},rs=[new K,new K,new K,new K,new K,new K,new K,new K],Cn=new K,Hl=new gn,lo=new K,co=new K,ho=new K,Rs=new K,Ps=new K,hr=new K,ba=new K,Wl=new K,ql=new K,ur=new K;function vf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ur.fromArray(n,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qv=new gn,wa=new K,xf=new K,xi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(xf)),this.expandByPoint(wa.copy(t.center).sub(xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},os=new K,yf=new K,Xl=new K,Is=new K,_f=new K,Yl=new K,bf=new K,za=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yf.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),Is.copy(this.origin).sub(yf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),a=Is.dot(this.direction),l=-Is.dot(Xl),c=Is.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yf).addScaledVector(Xl,f),d}intersectSphere(t,e){os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){_f.subVectors(e,t),Yl.subVectors(i,t),bf.crossVectors(_f,Yl);let o=this.direction.dot(bf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Is.subVectors(this.origin,t);let l=a*this.direction.dot(Yl.crossVectors(Is,Yl));if(l<0)return null;let c=a*this.direction.dot(_f.cross(Is));if(c<0||l+c>o)return null;let h=-a*Is.dot(bf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),o=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tx,t,ex)}lookAt(t,e,i){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Ls.crossVectors(i,nn),Ls.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Ls.crossVectors(i,nn)),Ls.normalize(),jl.crossVectors(nn,Ls),s[0]=Ls.x,s[4]=jl.x,s[8]=nn.x,s[1]=Ls.y,s[5]=jl.y,s[9]=nn.y,s[2]=Ls.z,s[6]=jl.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],y=i[7],x=i[11],w=i[15],A=s[0],T=s[4],S=s[8],b=s[12],M=s[1],P=s[5],U=s[9],k=s[13],z=s[2],B=s[6],C=s[10],I=s[14],L=s[3],N=s[7],W=s[11],$=s[15];return r[0]=o*A+a*M+l*z+c*L,r[4]=o*T+a*P+l*B+c*N,r[8]=o*S+a*U+l*C+c*W,r[12]=o*b+a*k+l*I+c*$,r[1]=h*A+u*M+f*z+d*L,r[5]=h*T+u*P+f*B+d*N,r[9]=h*S+u*U+f*C+d*W,r[13]=h*b+u*k+f*I+d*$,r[2]=p*A+v*M+g*z+m*L,r[6]=p*T+v*P+g*B+m*N,r[10]=p*S+v*U+g*C+m*W,r[14]=p*b+v*k+g*I+m*$,r[3]=_*A+y*M+x*z+w*L,r[7]=_*T+y*P+x*B+w*N,r[11]=_*S+y*U+x*C+w*W,r[15]=_*b+y*k+x*I+w*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=u*g*c-v*f*c+v*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,x=h*v*c-p*u*c+p*a*d-o*v*d-h*a*m+o*u*m,w=p*u*l-h*v*l-p*a*f+o*v*f+h*a*g-o*u*g,A=e*_+i*y+s*x+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=_*T,t[1]=(v*f*r-u*g*r-v*s*d+i*g*d+u*s*m-i*f*m)*T,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*m+i*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=y*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(p*u*r-h*v*r-p*i*d+e*v*d+h*i*m-e*u*m)*T,t[10]=(o*v*r-p*a*r+p*i*c-e*v*c-o*i*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=w*T,t[13]=(h*v*s-p*u*s+p*i*f-e*v*f-h*i*g+e*u*g)*T,t[14]=(p*a*s-o*v*s-p*i*l+e*v*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,_=l*c,y=l*h,x=l*u,w=i.x,A=i.y,T=i.z;return s[0]=(1-(v+m))*w,s[1]=(d+x)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+m))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(p+y)*T,s[9]=(g-_)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=uo.set(s[0],s[1],s[2]).length(),o=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Hn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Hn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ia)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,p,v;if(a===Hn)p=(o+r)*u,v=-2*u;else if(a===Ia)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},uo=new K,Rn=new fe,tx=new K(0,0,0),ex=new K(1,1,1),Ls=new K,jl=new K,nn=new K,sm=new fe,rm=new _e,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,om=new K,fo=new _e,as=new fe,Zl=new K,Ma=new K,nx=new K,sx=new _e,am=new K(1,0,0),lm=new K(0,1,0),cm=new K(0,0,1),hm={type:"added"},rx={type:"removed"},po={type:"childadded",child:null},wf={type:"childremoved",child:null},_i=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Qe,i=new _e,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ve}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(am,t)}rotateY(t){return this.rotateOnAxis(lm,t)}rotateZ(t){return this.rotateOnAxis(cm,t)}translateOnAxis(t,e){return om.copy(t).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(am,t)}translateY(t){return this.translateOnAxis(lm,t)}translateZ(t){return this.translateOnAxis(cm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zl.copy(t):Zl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ma,Zl,this.up):as.lookAt(Zl,Ma,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(as),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),po.child=t,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rx),wf.child=t,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_i.DEFAULT_UP=new K(0,1,0);_i.DEFAULT_MATRIX_AUTO_UPDATE=!0;_i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new K,ls=new K,Mf=new K,cs=new K,mo=new K,go=new K,um=new K,Sf=new K,Tf=new K,Af=new K,Ef=new me,Cf=new me,Rf=new me,Ds=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),ls.subVectors(i,e),Mf.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(ls),l=Pn.dot(Mf),c=ls.dot(ls),h=ls.dot(Mf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ef.setScalar(0),Cf.setScalar(0),Rf.setScalar(0),Ef.fromBufferAttribute(t,e),Cf.fromBufferAttribute(t,i),Rf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Cf,r.y),o.addScaledVector(Rf,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),ls.subVectors(t,e),Pn.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Pn.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),Sf.subVectors(t,i);let l=mo.dot(Sf),c=go.dot(Sf);if(l<=0&&c<=0)return e.copy(i);Tf.subVectors(t,s);let h=mo.dot(Tf),u=go.dot(Tf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(mo,o);Af.subVectors(t,r);let d=mo.dot(Af),p=go.dot(Af);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(go,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return um.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(um,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Pf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Zv(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pf(o,r,t+1/3),this.g=Pf(o,r,t),this.b=Pf(o,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=p0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Re.fromWorkingColorSpace(Ai.copy(this),t),Math.round(Se(Ai.r*255,0,255))*65536+Math.round(Se(Ai.g*255,0,255))*256+Math.round(Se(Ai.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Ai.copy(this),e);let i=Ai.r,s=Ai.g,r=Ai.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Ai.copy(this),e),t.r=Ai.r,t.g=Ai.g,t.b=Ai.b,t}getStyle(t=rn){Re.fromWorkingColorSpace(Ai.copy(this),t);let e=Ai.r,i=Ai.g,s=Ai.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ks),this.setHSL(ks.h+t,ks.s+e,ks.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ks),t.getHSL($l);let i=df(ks.h,$l.h,e),s=df(ks.s,$l.s,e),r=df(ks.l,$l.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new ge;ge.NAMES=p0;var ox=0,Bs=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=gr,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==In&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},br=class extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var li=new K,Jl=new Yt,ax=0,ce=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}};var Ua=class extends ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends ce{constructor(t,e,i){super(new Float32Array(t),e,i)}},lx=0,mn=new fe,If=new _i,vo=new K,sn=new gn,Sa=new gn,vi=new K,de=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return If.lookAt(t),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(sn.min,Sa.min),sn.expandByPoint(vi),vi.addVectors(sn.max,Sa.max),sn.expandByPoint(vi)):(sn.expandByPoint(Sa.min),sn.expandByPoint(Sa.max))}sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(vo.fromBufferAttribute(t,c),vi.add(vo)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new K,l[S]=new K;let c=new K,h=new K,u=new K,f=new Yt,d=new Yt,p=new Yt,v=new K,g=new K;function m(S,b,M){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[S].add(v),a[b].add(v),a[M].add(v),l[S].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,b=_.length;S<b;++S){let M=_[S],P=M.start,U=M.count;for(let k=P,z=P+U;k<z;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new K,x=new K,w=new K,A=new K;function T(S){w.fromBufferAttribute(s,S),A.copy(w);let b=a[S];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(A,b);let P=x.dot(l[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,P)}for(let S=0,b=_.length;S<b;++S){let M=_[S],P=M.start,U=M.count;for(let k=P,z=P+U;k<z;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,h=new K,u=new K;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ce(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fm=new fe,fr=new za,Kl=new xi,dm=new K,Ql=new K,tc=new K,ec=new K,Lf=new K,ic=new K,pm=new K,nc=new K,ie=class extends _i{constructor(t=new de,e=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ic.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lf.fromBufferAttribute(u,t),o?ic.addScaledVector(Lf,h):ic.addScaledVector(Lf.sub(e),h))}e.add(ic)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Kl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Kl,dm)===null||fr.origin.distanceToSquared(dm)>(t.far-t.near)**2))&&(fm.copy(r).invert(),fr.copy(t.ray).applyMatrix4(fm),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let A=a.getX(x),T=a.getX(x+1),S=a.getX(x+2);s=sc(this,m,t,i,c,h,u,A,T,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=sc(this,o,t,i,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let A=x,T=x+1,S=x+2;s=sc(this,m,t,i,c,h,u,A,T,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,y=g+1,x=g+2;s=sc(this,o,t,i,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cx(n,t,e,i,s,r,o,a){let l;if(t.side===bi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===In,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:n}}function sc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ql),n.getVertexPosition(l,tc),n.getVertexPosition(c,ec);let h=cx(n,t,e,i,Ql,tc,ec,pm);if(h){let u=new K;Ds.getBarycoord(pm,Ql,tc,ec,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,u,new Yt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,u,new Yt)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,u,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new K,materialIndex:0};Ds.getNormal(Ql,tc,ec,f.normal),h.face=f,h.barycoord=u}return h}var vn=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(v,g,m,_,y,x,w,A,T,S,b){let M=x/T,P=w/S,U=x/2,k=w/2,z=A/2,B=T+1,C=S+1,I=0,L=0,N=new K;for(let W=0;W<C;W++){let $=W*P-k;for(let st=0;st<B;st++){let et=st*M-U;N[v]=et*_,N[g]=$*y,N[m]=z,c.push(N.x,N.y,N.z),N[v]=0,N[g]=0,N[m]=A>0?1:-1,h.push(N.x,N.y,N.z),u.push(st/T),u.push(1-W/S),I+=1}}for(let W=0;W<S;W++)for(let $=0;$<T;$++){let st=f+$+B*W,et=f+$+B*(W+1),q=f+($+1)+B*(W+1),Z=f+($+1)+B*W;l.push(st,et,Z),l.push(et,q,Z),L+=6}a.addGroup(d,L,b),d+=L,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pi(n){let t={};for(let e=0;e<n.length;e++){let i=Lr(n[e]);for(let s in i)t[s]=i[s]}return t}function hx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var m0={clone:Lr,merge:Pi},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Na=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new K,mm=new Yt,gm=new Yt,ii=class extends Na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,mm,gm),e.subVectors(gm,mm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ff*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xo=-90,yo=1,_c=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(xo,yo,t,e);s.layers=this.layers,this.add(s);let r=new ii(xo,yo,t,e);r.layers=this.layers,this.add(r);let o=new ii(xo,yo,t,e);o.layers=this.layers,this.add(o);let a=new ii(xo,yo,t,e);a.layers=this.layers,this.add(a);let l=new ii(xo,yo,t,e);l.layers=this.layers,this.add(l);let c=new ii(xo,yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ba=class extends Ei{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new vn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:ps});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=Vi),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},fi=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var on=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Oi=new K,fs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix4(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.applyNormalMatrix(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.transformDirection(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var To=class extends Ei{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends ce{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_o=new fe,vm=new fe,rc=[],xm=new gn,px=new fe,Ta=new ie,Aa=new xi,ds=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_o),xm.copy(t.boundingBox).applyMatrix4(_o),this.boundingBox.union(xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_o),Aa.copy(t.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_o),vm.multiplyMatrices(i,_o),Ta.matrixWorld=vm,Ta.raycast(t,rc);for(let o=0,a=rc.length;o<a;o++){let l=rc[o];l.instanceId=r,l.object=this,e.push(l)}rc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,Ws,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},kf=new K,mx=new K,gx=new ve,Vn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kf.subVectors(i,e).cross(mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gx.getNormalMatrix(t),s=this.coplanarPoint(kf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new xi,oc=new K,wr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,g-d,x-m).normalize(),i[1].setComponents(l+r,f+c,g+d,x+m).normalize(),i[2].setComponents(l+o,f+h,g+p,x+_).normalize(),i[3].setComponents(l-o,f-h,g-p,x-_).normalize(),i[4].setComponents(l-a,f-u,g-v,x-y).normalize(),e===Hn)i[5].setComponents(l+a,f+u,g+v,x+y).normalize();else if(e===Ia)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(oc.x=s.normal.x>0?t.max.x:t.min.x,oc.y=s.normal.y>0?t.max.y:t.min.y,oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wc=class extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ym=new fe,Vf=new za,ac=new xi,lc=new K,Mr=class extends _i{constructor(t=new de,e=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,t.ray.intersectsSphere(ac)===!1)return;ym.copy(s).invert(),Vf.copy(t.ray).applyMatrix4(ym);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let g=c.getX(p);lc.fromBufferAttribute(u,g),_m(lc,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)lc.fromBufferAttribute(u,p),_m(lc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _m(n,t,e,i,s,r,o){let a=Vf.distanceSqToPoint(n);if(a<e){let l=new K;Vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends Ei{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class extends Ei{constructor(t,e,i,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===mr&&(i=Ri),i===void 0&&h===yr&&(i=Pr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Yt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new K,s=[],r=[],o=[],a=new K,l=new fe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new K)}r[0]=new K,o[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Oa=class extends xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends Oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var cc=new K,zf=new cd,Df=new cd,Uf=new cd,Xi=class extends xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new K){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cc.subVectors(s[0],s[1]).add(s[0]),c=cc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),zf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),Df.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),Uf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Df.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Uf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(zf.calc(l),Df.calc(l),Uf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function vx(n,t){let e=1-n;return e*e*t}function xx(n,t){return 2*(1-n)*n*t}function yx(n,t){return n*n*t}function Ea(n,t,e,i){return vx(n,t)+xx(n,e)+yx(n,i)}function _x(n,t){let e=1-n;return e*e*e*t}function bx(n,t){let e=1-n;return 3*e*e*n*t}function wx(n,t){return 3*(1-n)*n*n*t}function Mx(n,t){return n*n*n*t}function Ca(n,t,e,i,s){return _x(n,t)+bx(n,e)+wx(n,i)+Mx(n,s)}var Sc=class extends xn{constructor(t=new Yt,e=new Yt,i=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ca(t,s.x,r.x,o.x,a.x),Ca(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends xn{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ca(t,s.x,r.x,o.x,a.x),Ca(t,s.y,r.y,o.y,a.y),Ca(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends xn{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends xn{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends xn{constructor(t=new Yt,e=new Yt,i=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends xn{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y),Ea(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(bm(a,l.x,c.x,h.x,u.x),bm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},Sx=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Xi,CubicBezierCurve:Sc,CubicBezierCurve3:Tc,EllipseCurve:Oa,LineCurve:Ac,LineCurve3:Ec,QuadraticBezierCurve:Cc,QuadraticBezierCurve3:Va,SplineCurve:Rc});var Ga=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],g=i/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function _(){let x=new K,w=new K,A=0,T=(e-t)/i;for(let S=0;S<=r;S++){let b=[],M=S/r,P=M*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,z=k*l+a,B=Math.sin(z),C=Math.cos(z);w.x=P*B,w.y=-M*i+g,w.z=P*C,u.push(w.x,w.y,w.z),x.set(B,T,C).normalize(),f.push(x.x,x.y,x.z),d.push(k,1-M),b.push(p++)}v.push(b)}for(let S=0;S<s;S++)for(let b=0;b<r;b++){let M=v[b][S],P=v[b+1][S],U=v[b+1][S+1],k=v[b][S+1];(t>0||b!==0)&&(h.push(M,P,k),A+=3),(e>0||b!==r-1)&&(h.push(P,U,k),A+=3)}c.addGroup(m,A,0),m+=A}function y(x){let w=p,A=new Yt,T=new K,S=0,b=x===!0?t:e,M=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let z=U/s*l+a,B=Math.cos(z),C=Math.sin(z);T.x=b*C,T.y=g*M,T.z=b*B,u.push(T.x,T.y,T.z),f.push(0,M,0),A.x=B*.5+.5,A.y=C*.5*M+.5,d.push(A.x,A.y),p++}for(let U=0;U<s;U++){let k=w+U,z=P+U;x===!0?h.push(z,z+1,k):h.push(z+1,z,k),S+=3}c.addGroup(m,S,x===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pc=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new K,x=new K,w=new K;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],x),d(e[A+2],w),l(y,x,w,_)}function l(_,y,x,w){let A=w+1,T=[];for(let S=0;S<=A;S++){T[S]=[];let b=_.clone().lerp(x,S/A),M=y.clone().lerp(x,S/A),P=A-S;for(let U=0;U<=P;U++)U===0&&S===A?T[S][U]=b:T[S][U]=b.clone().lerp(M,U/P)}for(let S=0;S<A;S++)for(let b=0;b<2*(A-S)-1;b++){let M=Math.floor(b/2);b%2===0?(f(T[S][M+1]),f(T[S+1][M]),f(T[S][M])):(f(T[S][M+1]),f(T[S+1][M+1]),f(T[S+1][M]))}}function c(_){let y=new K;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let _=new K;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(x,1-w)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],w=o[_+4],A=Math.max(y,x,w),T=Math.min(y,x,w);A>.9&&T<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function p(){let _=new K,y=new K,x=new K,w=new K,A=new Yt,T=new Yt,S=new Yt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),w.copy(_).add(y).add(x).divideScalar(3);let P=g(w);v(A,M+0,_,P),v(T,M+2,y,P),v(S,M+4,x,P)}}function v(_,y,x,w){w<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Tr=class n extends Pc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var di=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let x=y*u-r;p.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,x=_+c*(m+1),w=_+1+c*(m+1),A=_+1+c*m;d.push(y,x,A),d.push(x,w,A)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yn=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new K,f=new K,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(A+x,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=h[m][_+1],x=h[m][_],w=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(y,x,A),(m!==i-1||l<Math.PI)&&d.push(x,w,A)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ha=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new K,u=new K,f=new K;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let v=p/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wa=class n extends de{constructor(t=new Va(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new K,l=new K,c=new Yt,h=new K,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){h=t.getPointAt(y/e,h);let x=o.normals[y],w=o.binormals[y];for(let A=0;A<=s;A++){let T=A/s*Math.PI*2,S=Math.sin(T),b=-Math.cos(T);l.x=b*x.x+S*w.x,l.y=b*x.y+S*w.y,l.z=b*x.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let w=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),T=(s+1)*y+x,S=(s+1)*(y-1)+x;p.push(w,A,S),p.push(A,T,S)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Sx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ic=class extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nf:r=t,a=2*e-i;break;case Bf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nf:o=t,l=2*i-e;break;case Bf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+_*o[c+w]+y*o[l+w]+x*o[u+w];return r}},zc=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Dc=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hc(e,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hc(t.times,Array),values:hc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case uc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=mc;var Vs=class extends _n{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ra;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends _n{};Uc.prototype.ValueTypeName="color";var Fc=class extends _n{};Fc.prototype.ValueTypeName="number";var Nc=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(r,0,o,c-a,o,c,l);return r}},qa=class extends _n{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends _n{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ra;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends _n{};Bc.prototype.ValueTypeName="vector";var Gf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Oc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},g0=new Oc,Ao=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends Ao{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Gf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=wo("img");function l(){h(),Gf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Xa=class extends Ao{constructor(t){super(t)}load(t,e,i,s){let r=new Ei,o=new Eo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Ci=class extends Na{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Er=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vc=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var hd="\\[\\]\\.:\\/",Ax=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",Ex="[^"+hd.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",ud),Rx=/(WCOD+)?/.source.replace("WCOD",Ex),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),Lx=new RegExp("^"+Cx+Rx+Px+Ix+"$"),kx=["material","materials","bones","map"],Hf=class{constructor(t,e,i){let s=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(t){let e=Lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Hf;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J4=new Float32Array(1);function fd(n,t,e,i){let s=zx(i);switch(e){case Qf:return n*t;case ed:return n*t;case id:return n*t*2;case Ws:return n*t/s.components*s.byteLength;case ih:return n*t/s.components*s.byteLength;case nd:return n*t*2/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case td:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case $a:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(n,16)*Math.max(t,8)/4;case rh:case ah:return Math.max(n,8)*Math.max(t,8)/2;case ch:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tl:case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sd:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rh:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zx(n){switch(n){case Yi:case $f:return{byteLength:1,components:1};case Co:case Jf:case Hs:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Ri:case Qc:case Ln:return{byteLength:4,components:1};case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function O0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nx(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,l2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,c2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,h2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,u2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m2="gl_FragColor = linearToOutputTexel( gl_FragColor );",g2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,w2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,L2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,F2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,N2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,B2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,j2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,My=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ey=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ky=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,c3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,d3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,g3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:Bx,alphahash_pars_fragment:Ox,alphamap_fragment:Vx,alphamap_pars_fragment:Gx,alphatest_fragment:Hx,alphatest_pars_fragment:Wx,aomap_fragment:qx,aomap_pars_fragment:Xx,batching_pars_vertex:Yx,batching_vertex:jx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Jx,iridescence_fragment:Kx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:t2,clipping_planes_pars_fragment:e2,clipping_planes_pars_vertex:i2,clipping_planes_vertex:n2,color_fragment:s2,color_pars_fragment:r2,color_pars_vertex:o2,color_vertex:a2,common:l2,cube_uv_reflection_fragment:c2,defaultnormal_vertex:h2,displacementmap_pars_vertex:u2,displacementmap_vertex:f2,emissivemap_fragment:d2,emissivemap_pars_fragment:p2,colorspace_fragment:m2,colorspace_pars_fragment:g2,envmap_fragment:v2,envmap_common_pars_fragment:x2,envmap_pars_fragment:y2,envmap_pars_vertex:_2,envmap_physical_pars_fragment:I2,envmap_vertex:b2,fog_vertex:w2,fog_pars_vertex:M2,fog_fragment:S2,fog_pars_fragment:T2,gradientmap_pars_fragment:A2,lightmap_pars_fragment:E2,lights_lambert_fragment:C2,lights_lambert_pars_fragment:R2,lights_pars_begin:P2,lights_toon_fragment:L2,lights_toon_pars_fragment:k2,lights_phong_fragment:z2,lights_phong_pars_fragment:D2,lights_physical_fragment:U2,lights_physical_pars_fragment:F2,lights_fragment_begin:N2,lights_fragment_maps:B2,lights_fragment_end:O2,logdepthbuf_fragment:V2,logdepthbuf_pars_fragment:G2,logdepthbuf_pars_vertex:H2,logdepthbuf_vertex:W2,map_fragment:q2,map_pars_fragment:X2,map_particle_fragment:Y2,map_particle_pars_fragment:j2,metalnessmap_fragment:Z2,metalnessmap_pars_fragment:$2,morphinstance_vertex:J2,morphcolor_vertex:K2,morphnormal_vertex:Q2,morphtarget_pars_vertex:ty,morphtarget_vertex:ey,normal_fragment_begin:iy,normal_fragment_maps:ny,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:vy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:by,shadowmap_vertex:wy,shadowmask_pars_fragment:My,skinbase_vertex:Sy,skinning_pars_vertex:Ty,skinning_vertex:Ay,skinnormal_vertex:Ey,specularmap_fragment:Cy,specularmap_pars_fragment:Ry,tonemapping_fragment:Py,tonemapping_pars_fragment:Iy,transmission_fragment:Ly,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Dy,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:Ny,background_frag:By,backgroundCube_vert:Oy,backgroundCube_frag:Vy,cube_vert:Gy,cube_frag:Hy,depth_vert:Wy,depth_frag:qy,distanceRGBA_vert:Xy,distanceRGBA_frag:Yy,equirect_vert:jy,equirect_frag:Zy,linedashed_vert:$y,linedashed_frag:Jy,meshbasic_vert:Ky,meshbasic_frag:Qy,meshlambert_vert:t3,meshlambert_frag:e3,meshmatcap_vert:i3,meshmatcap_frag:n3,meshnormal_vert:s3,meshnormal_frag:r3,meshphong_vert:o3,meshphong_frag:a3,meshphysical_vert:l3,meshphysical_frag:c3,meshtoon_vert:h3,meshtoon_frag:u3,points_vert:f3,points_frag:d3,shadow_vert:p3,shadow_frag:m3,sprite_vert:g3,sprite_frag:v3},Ot={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Xn={basic:{uniforms:Pi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Pi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Pi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Pi([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Pi([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Pi([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Pi([Ot.points,Ot.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Pi([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Pi([Ot.common,Ot.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Pi([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Pi([Ot.sprite,Ot.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Pi([Ot.common,Ot.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Pi([Ot.lights,Ot.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Xn.physical={uniforms:Pi([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Ih={r:0,b:0,g:0},kr=new Qe,x3=new fe;function y3(n,t,e,i,s,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1,w=p(y);w===null?m(a,l):w&&w.isColor&&(m(w,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){let w=p(x);w&&(w.isCubeTexture||w.mapping===ja)?(h===void 0&&(h=new ie(new vn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Lr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),kr.copy(x.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x3.makeRotationFromEuler(kr)),h.material.toneMapped=Re.getTransfer(w.colorSpace)!==Ne,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ie(new di(2,2),new Jt({name:"BackgroundMaterial",uniforms:Lr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Re.getTransfer(w.colorSpace)!==Ne,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Ih,ld(n)),i.buffers.color.setClear(Ih.r,Ih.g,Ih.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:g,dispose:_}}function _3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,P,U,k,z){let B=!1,C=u(k,U,P);r!==C&&(r=C,c(r.object)),B=d(M,k,U,z),B&&p(M,k,U,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(M,P,U,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,U){let k=U.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let B=z[P.id];B===void 0&&(B={},z[P.id]=B);let C=B[k];return C===void 0&&(C=f(l()),B[k]=C),C}function f(M){let P=[],U=[],k=[];for(let z=0;z<e;z++)P[z]=0,U[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,P,U,k){let z=r.attributes,B=P.attributes,C=0,I=U.getAttributes();for(let L in I)if(I[L].location>=0){let W=z[L],$=B[L];if($===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function p(M,P,U,k){let z={},B=P.attributes,C=0,I=U.getAttributes();for(let L in I)if(I[L].location>=0){let W=B[L];W===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),z[L]=$,C++}r.attributes=z,r.attributesNum=C,r.index=k}function v(){let M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){let U=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;U[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),z[M]!==P&&(n.vertexAttribDivisor(M,P),z[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let U=0,k=P.length;U<k;U++)P[U]!==M[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function y(M,P,U,k,z,B,C){C===!0?n.vertexAttribIPointer(M,P,U,z,B):n.vertexAttribPointer(M,P,U,k,z,B)}function x(M,P,U,k){v();let z=k.attributes,B=U.getAttributes(),C=P.defaultAttributeValues;for(let I in B){let L=B[I];if(L.location>=0){let N=z[I];if(N===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let W=N.normalized,$=N.itemSize,st=t.get(N);if(st===void 0)continue;let et=st.buffer,q=st.type,Z=st.bytesPerElement,at=q===n.INT||q===n.UNSIGNED_INT||N.gpuType===Qc;if(N.isInterleavedBufferAttribute){let V=N.data,vt=V.stride,yt=N.offset;if(V.isInstancedInterleavedBuffer){for(let Mt=0;Mt<L.locationSize;Mt++)m(L.location+Mt,V.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Mt=0;Mt<L.locationSize;Mt++)g(L.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Mt=0;Mt<L.locationSize;Mt++)y(L.location+Mt,$/L.locationSize,q,W,vt*Z,(yt+$/L.locationSize*Mt)*Z,at)}else{if(N.isInstancedBufferAttribute){for(let V=0;V<L.locationSize;V++)m(L.location+V,N.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let V=0;V<L.locationSize;V++)g(L.location+V);n.bindBuffer(n.ARRAY_BUFFER,et);for(let V=0;V<L.locationSize;V++)y(L.location+V,$/L.locationSize,q,W,$*Z,$/L.locationSize*V*Z,at)}}else if(C!==void 0){let W=C[I];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(L.location,W);break;case 3:n.vertexAttrib3fv(L.location,W);break;case 4:n.vertexAttrib4fv(L.location,W);break;default:n.vertexAttrib1fv(L.location,W)}}}}_()}function w(){S();for(let M in i){let P=i[M];for(let U in P){let k=P[U];for(let z in k)h(k[z].object),delete k[z];delete P[U]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let U in P){let k=P[U];for(let z in k)h(k[z].object),delete k[z];delete P[U]}delete i[M.id]}function T(M){for(let P in i){let U=i[P];if(U[M.id]===void 0)continue;let k=U[M.id];for(let z in k)h(k[z].object),delete k[z];delete U[M.id]}}function S(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function b3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==bn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!S)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function M3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,x=m.clippingState||null;l.value=x,x=h(p,f,y,d);for(let w=0;w!==y;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function S3(n){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Cr:a===Jc&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Po=4,v0=[.125,.215,.35,.446,.526,.582],Ur=20,dd=new Ci,x0=new ge,pd=null,md=0,gd=0,vd=!1,Dr=(1+Math.sqrt(5))/2,Ro=1/Dr,y0=[new K(-Dr,Ro,0),new K(Dr,Ro,0),new K(-Ro,0,Dr),new K(Ro,0,Dr),new K(0,Dr,-Ro),new K(0,Dr,Ro),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],zh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=vd,t.scissorTest=!1,Lh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Hs,format:bn,colorSpace:_r,depthBuffer:!1},s=_0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T3(r)),this._blurMaterial=A3(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,dd)}_sceneToCubeUV(t,e,i,s){let a=new ii(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(x0),h.toneMapping=ms,h.autoClear=!1;let d=new br({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),p=new ie(new vn,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(x0),v=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Lh(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cr||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Lh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,dd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=y0[(s-r-1)%y0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ur-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Ur;g>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ur}`);let m=[],_=0;for(let T=0;T<Ur;++T){let S=T/v,b=Math.exp(-S*S/2);m.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let x=this._sizeLods[s],w=3*x*(s>y-Po?s-y+Po:0),A=4*(this._cubeSize-x);Lh(e,w,A,3*x,2*x),l.setRenderTarget(e),l.render(u,dd)}};function T3(n){let t=[],e=[],i=[],s=n,r=n-Po+1+v0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Po?l=v0[o-n+Po-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),y=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,S=A>2?0:-1,b=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];_.set(b,v*p*A),y.set(f,g*p*A);let M=[A,A,A,A,A,A];x.set(M,m*p*A)}let w=new de;w.setAttribute("position",new ce(_,v)),w.setAttribute("uv",new ce(y,g)),w.setAttribute("faceIndex",new ce(x,m)),t.push(w),s>Po&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _0(n,t,e){let i=new He(n,t,e);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A3(n,t,e){let i=new Float32Array(Ur),s=new K(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function b0(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function w0(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Ed(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function E3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===$c||l===Jc,h=l===Cr||l===Rr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zh(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new zh(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function C3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function R3(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){let w=_[y+0],A=_[y+1],T=_[y+2];f.push(w,A,A,T,T,w)}}else if(p!==void 0){let _=p.array;v=p.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let w=y+0,A=y+1,T=y+2;f.push(w,A,A,T,T,w)}}else return;let g=new(ad(f)?Fa:Ua)(f,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function P3(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function L3(n,t,e){let i=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*w*4*u),T=new ka(A,x,w,u);T.type=Ln,T.needsUpdate=!0;let S=y*4;for(let M=0;M<u;M++){let P=g[M],U=m[M],k=_[M],z=x*w*4*M;for(let B=0;B<P.count;B++){let C=B*S;d===!0&&(s.fromBufferAttribute(P,B),A[z+C+0]=s.x,A[z+C+1]=s.y,A[z+C+2]=s.z,A[z+C+3]=0),p===!0&&(s.fromBufferAttribute(U,B),A[z+C+4]=s.x,A[z+C+5]=s.y,A[z+C+6]=s.z,A[z+C+7]=0),v===!0&&(s.fromBufferAttribute(k,B),A[z+C+8]=s.x,A[z+C+9]=s.y,A[z+C+10]=s.z,A[z+C+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Yt(x,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function k3(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var V0=new Ei,M0=new ln(1,1),G0=new ka,H0=new Mo,W0=new Ba,S0=[],T0=[],A0=new Float32Array(16),E0=new Float32Array(9),C0=new Float32Array(4);function Lo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uh(n,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function D3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2fv(this.addr,t),mi(e,t)}}function U3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;n.uniform3fv(this.addr,t),mi(e,t)}}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4fv(this.addr,t),mi(e,t)}}function N3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;C0.set(i),n.uniformMatrix2fv(this.addr,!1,C0),mi(e,i)}}function B3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;E0.set(i),n.uniformMatrix3fv(this.addr,!1,E0),mi(e,i)}}function O3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;A0.set(i),n.uniformMatrix4fv(this.addr,!1,A0),mi(e,i)}}function V3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2iv(this.addr,t),mi(e,t)}}function H3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3iv(this.addr,t),mi(e,t)}}function W3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4iv(this.addr,t),mi(e,t)}}function q3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function X3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2uiv(this.addr,t),mi(e,t)}}function Y3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3uiv(this.addr,t),mi(e,t)}}function j3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4uiv(this.addr,t),mi(e,t)}}function Z3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(M0.compareFunction=rd,r=M0):r=V0,e.setTexture2D(t||r,s)}function $3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||H0,s)}function J3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||W0,s)}function K3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||G0,s)}function Q3(n){switch(n){case 5126:return z3;case 35664:return D3;case 35665:return U3;case 35666:return F3;case 35674:return N3;case 35675:return B3;case 35676:return O3;case 5124:case 35670:return V3;case 35667:case 35671:return G3;case 35668:case 35672:return H3;case 35669:case 35673:return W3;case 5125:return q3;case 36294:return X3;case 36295:return Y3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return J3;case 36289:case 36303:case 36311:case 36292:return K3}}function t_(n,t){n.uniform1fv(this.addr,t)}function e_(n,t){let e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function i_(n,t){let e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function s_(n,t){let e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function r_(n,t){let e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o_(n,t){let e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a_(n,t){n.uniform1iv(this.addr,t)}function l_(n,t){n.uniform2iv(this.addr,t)}function c_(n,t){n.uniform3iv(this.addr,t)}function h_(n,t){n.uniform4iv(this.addr,t)}function u_(n,t){n.uniform1uiv(this.addr,t)}function f_(n,t){n.uniform2uiv(this.addr,t)}function d_(n,t){n.uniform3uiv(this.addr,t)}function p_(n,t){n.uniform4uiv(this.addr,t)}function m_(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||V0,r[o])}function g_(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||H0,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||W0,r[o])}function x_(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||G0,r[o])}function y_(n){switch(n){case 5126:return t_;case 35664:return e_;case 35665:return i_;case 35666:return n_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return x_}}var yd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Q3(e.type)}},_d=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function R0(n,t){n.seq.push(t),n.map[t.id]=t}function __(n,t,e){let i=n.name,s=i.length;for(xd.lastIndex=0;;){let r=xd.exec(i),o=xd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){R0(e,c===void 0?new yd(a,n,t):new _d(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new bd(a),R0(e,u)),e=u}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);__(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function P0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var b_=37297,w_=0;function M_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var I0=new ve;function S_(n){Re._getMatrix(I0,Re.workingColorSpace,n);let t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function L0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+M_(n.getShaderSource(t),o)}else return s}function T_(n,t){let e=S_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A_(n,t){let e;switch(t){case qm:e="Linear";break;case Xm:e="Reinhard";break;case Ym:e="Cineon";break;case jm:e="ACESFilmic";break;case $m:e="AgX";break;case Jm:e="Neutral";break;case Zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kh=new K;function E_(){Re.getLuminanceCoefficients(kh);let n=kh.x.toFixed(4),t=kh.y.toFixed(4),e=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function R_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function il(n){return n!==""}function k0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function z0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(n){return n.replace(I_,k_)}var L_=new Map;function k_(n,t){let e=ye[t];if(e===void 0){let i=L_.get(t);if(i!==void 0)e=ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wd(e)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(n){return n.replace(z_,D_)}function D_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function F_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function B_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jf:t="ENVMAP_BLENDING_MULTIPLY";break;case Hm:t="ENVMAP_BLENDING_MIX";break;case Wm:t="ENVMAP_BLENDING_ADD";break}return t}function O_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function V_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=U_(e),c=F_(e),h=N_(e),u=B_(e),f=O_(e),d=C_(e),p=R_(r),v=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(il).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(il).join(`
`),m.length>0&&(m+=`
`)):(g=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),m=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?ye.tonemapping_pars_fragment:"",e.toneMapping!==ms?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(il).join(`
`)),o=wd(o),o=k0(o,e),o=z0(o,e),a=wd(a),a=k0(a,e),a=z0(a,e),o=D0(o),a=D0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,x=_+m+a,w=P0(s,s.VERTEX_SHADER,y),A=P0(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(A).trim(),B=!0,C=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,A);else{let I=L0(s,w,"vertex"),L=L0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+I+`
`+L)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||z==="")&&(C=!1);C&&(P.diagnostics={runnable:B,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(A),S=new Io(s,v),b=P_(s,v)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,b_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var G_=0,Md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sd(t),e.set(t,i)),i}},Sd=class{constructor(t){this.id=G_++,this.code=t,this.usedTimes=0}};function H_(n,t,e,i,s,r,o){let a=new Da,l=new Md,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,U,k){let z=U.fog,B=k.geometry,C=b.isMeshStandardMaterial?U.environment:null,I=(b.isMeshStandardMaterial?e:t).get(b.envMap||C),L=I&&I.mapping===ja?I.image.height:null,N=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=W!==void 0?W.length:0,st=0;B.morphAttributes.position!==void 0&&(st=1),B.morphAttributes.normal!==void 0&&(st=2),B.morphAttributes.color!==void 0&&(st=3);let et,q,Z,at;if(N){let ne=Xn[N];et=ne.vertexShader,q=ne.fragmentShader}else et=b.vertexShader,q=b.fragmentShader,l.update(b),Z=l.getVertexShaderID(b),at=l.getFragmentShaderID(b);let V=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),yt=k.isInstancedMesh===!0,Mt=k.isBatchedMesh===!0,Dt=!!b.map,kt=!!b.matcap,Ct=!!I,O=!!b.aoMap,Qt=!!b.lightMap,Rt=!!b.bumpMap,gt=!!b.normalMap,xt=!!b.displacementMap,G=!!b.emissiveMap,F=!!b.metalnessMap,R=!!b.roughnessMap,E=b.anisotropy>0,Y=b.clearcoat>0,J=b.dispersion>0,pt=b.iridescence>0,nt=b.sheen>0,rt=b.transmission>0,lt=E&&!!b.anisotropyMap,ut=Y&&!!b.clearcoatMap,Et=Y&&!!b.clearcoatNormalMap,ht=Y&&!!b.clearcoatRoughnessMap,wt=pt&&!!b.iridescenceMap,Lt=pt&&!!b.iridescenceThicknessMap,St=nt&&!!b.sheenColorMap,Tt=nt&&!!b.sheenRoughnessMap,qt=!!b.specularMap,Gt=!!b.specularColorMap,Xt=!!b.specularIntensityMap,X=rt&&!!b.transmissionMap,Pt=rt&&!!b.thicknessMap,mt=!!b.gradientMap,bt=!!b.alphaMap,Ut=b.alphaTest>0,Ft=!!b.alphaHash,se=!!b.extensions,Me=ms;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Ve={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:q,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&k._colorsTexture!==null,instancing:yt,instancingColor:yt&&k.instanceColor!==null,instancingMorph:yt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:_r,alphaToCoverage:!!b.alphaToCoverage,map:Dt,matcap:kt,envMap:Ct,envMapMode:Ct&&I.mapping,envMapCubeUVHeight:L,aoMap:O,lightMap:Qt,bumpMap:Rt,normalMap:gt,displacementMap:f&&xt,emissiveMap:G,normalMapObjectSpace:gt&&b.normalMapType===i0,normalMapTangentSpace:gt&&b.normalMapType===e0,metalnessMap:F,roughnessMap:R,anisotropy:E,anisotropyMap:lt,clearcoat:Y,clearcoatMap:ut,clearcoatNormalMap:Et,clearcoatRoughnessMap:ht,dispersion:J,iridescence:pt,iridescenceMap:wt,iridescenceThicknessMap:Lt,sheen:nt,sheenColorMap:St,sheenRoughnessMap:Tt,specularMap:qt,specularColorMap:Gt,specularIntensityMap:Xt,transmission:rt,transmissionMap:X,thicknessMap:Pt,gradientMap:mt,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ut,alphaHash:Ft,combine:b.combine,mapUv:Dt&&v(b.map.channel),aoMapUv:O&&v(b.aoMap.channel),lightMapUv:Qt&&v(b.lightMap.channel),bumpMapUv:Rt&&v(b.bumpMap.channel),normalMapUv:gt&&v(b.normalMap.channel),displacementMapUv:xt&&v(b.displacementMap.channel),emissiveMapUv:G&&v(b.emissiveMap.channel),metalnessMapUv:F&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:lt&&v(b.anisotropyMap.channel),clearcoatMapUv:ut&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(b.sheenRoughnessMap.channel),specularMapUv:qt&&v(b.specularMap.channel),specularColorMapUv:Gt&&v(b.specularColorMap.channel),specularIntensityMapUv:Xt&&v(b.specularIntensityMap.channel),transmissionMapUv:X&&v(b.transmissionMap.channel),thicknessMapUv:Pt&&v(b.thicknessMap.channel),alphaMapUv:bt&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Dt||bt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:Dt&&b.map.isVideoTexture===!0&&Re.getTransfer(b.map.colorSpace)===Ne,decodeVideoTextureEmissive:G&&b.emissiveMap.isVideoTexture===!0&&Re.getTransfer(b.emissiveMap.colorSpace)===Ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===be,flipSided:b.side===bi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:se&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=p[b.type],P;if(M){let U=Xn[M];P=m0.clone(U.uniforms)}else P=b.uniforms;return P}function w(b,M){let P;for(let U=0,k=h.length;U<k;U++){let z=h[U];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new V_(n,M,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:S}}function W_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function N0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,v,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||q_),i.length>1&&i.sort(f||F0),s.length>1&&s.sort(f||F0)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function X_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new N0,n.set(i,[o])):s>=r.length?(o=new N0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new ge};break;case"SpotLight":e={position:new K,direction:new K,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z_=0;function $_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J_(n){let t=new Y_,e=j_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let s=new K,r=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,y=0,x=0,w=0,A=0,T=0;c.sort($_);for(let b=0,M=c.length;b<M;b++){let P=c[b],U=P.color,k=P.intensity,z=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(P.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(P.sh.coefficients[C],k);T++}else if(P.isDirectionalLight){let C=t.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let I=P.shadow,L=e.get(P);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=C,d++}else if(P.isSpotLight){let C=t.get(P);C.position.setFromMatrixPosition(P.matrixWorld),C.color.copy(U).multiplyScalar(k),C.distance=z,C.coneCos=Math.cos(P.angle),C.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),C.decay=P.decay,i.spot[v]=C;let I=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,I.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=I.matrix,P.castShadow){let L=e.get(P);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=B,x++}v++}else if(P.isRectAreaLight){let C=t.get(P);C.color.copy(U).multiplyScalar(k),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=C,g++}else if(P.isPointLight){let C=t.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),C.distance=P.distance,C.decay=P.decay,P.castShadow){let I=P.shadow,L=e.get(P);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,L.shadowCameraNear=I.camera.near,L.shadowCameraFar=I.camera.far,i.pointShadow[p]=L,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=P.shadow.matrix,y++}i.point[p]=C,p++}else if(P.isHemisphereLight){let C=t.get(P);C.skyColor.copy(P.color).multiplyScalar(k),C.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[m]=C,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let S=i.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==x||S.numSpotMaps!==w||S.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,S.directionalLength=d,S.pointLength=p,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=x,S.numSpotMaps=w,S.numLightProbes=T,i.version=Z_++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function B0(n){let t=new J_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function K_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new B0(n),t.set(s,[a])):r>=o.length?(a=new B0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eb(n,t,e){let i=new wr,s=new Yt,r=new Yt,o=new me,a=new Ic({depthPacking:t0}),l=new Lc,c={},h=e.maxTextureSize,u={[In]:bi,[bi]:In,[be]:be},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Q_,fragmentShader:tb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new de;p.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let m=this.type;this.render=function(A,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ps),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=m!==Wn&&this.type===Wn,z=m===Wn&&this.type!==Wn;for(let B=0,C=A.length;B<C;B++){let I=A[B],L=I.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let N=L.getFrameExtents();if(s.multiply(N),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,L.mapSize.y=r.y)),L.map===null||k===!0||z===!0){let $=this.type!==Wn?{minFilter:Ke,magFilter:Ke}:{};L.map!==null&&L.map.dispose(),L.map=new He(s.x,s.y,$),L.map.texture.name=I.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let W=L.getViewportCount();for(let $=0;$<W;$++){let st=L.getViewport($);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),U.viewport(o),L.updateMatrices(I,$),i=L.getFrustum(),x(T,S,L.camera,I,this.type)}L.isPointLightShadow!==!0&&this.type===Wn&&_(L,S),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,P)};function _(A,T){let S=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new He(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,S,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,S,d,v,null)}function y(A,T,S,b){let M=null,P=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let U=M.uuid,k=T.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let B=z[k];B===void 0&&(B=M.clone(),z[k]=B,T.addEventListener("dispose",w)),M=B}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Wn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=n.properties.get(M);U.light=S}return M}function x(A,T,S,b,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Wn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let k=t.update(A),z=A.material;if(Array.isArray(z)){let B=k.groups;for(let C=0,I=B.length;C<I;C++){let L=B[C],N=z[L.materialIndex];if(N&&N.visible){let W=y(A,N,b,M);A.onBeforeShadow(n,A,T,S,k,W,L),n.renderBufferDirect(S,null,k,W,A,L),A.onAfterShadow(n,A,T,S,k,W,L)}}}else if(z.visible){let B=y(A,z,b,M);A.onBeforeShadow(n,A,T,S,k,B,null),n.renderBufferDirect(S,null,k,B,A,null),A.onAfterShadow(n,A,T,S,k,B,null)}}let U=A.children;for(let k=0,z=U.length;k<z;k++)x(U[k],T,S,b,M)}function w(A){A.target.removeEventListener("dispose",w);for(let S in c){let b=c[S],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var ib={[Hc]:Wc,[qc]:jc,[Xc]:Zc,[vr]:Yc,[Wc]:Hc,[jc]:qc,[Zc]:Xc,[Yc]:vr};function nb(n,t){function e(){let X=!1,Pt=new me,mt=null,bt=new me(0,0,0,0);return{setMask:function(Ut){mt!==Ut&&!X&&(n.colorMask(Ut,Ut,Ut,Ut),mt=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,Ft,se,Me,Ve){Ve===!0&&(Ut*=Me,Ft*=Me,se*=Me),Pt.set(Ut,Ft,se,Me),bt.equals(Pt)===!1&&(n.clearColor(Ut,Ft,se,Me),bt.copy(Pt))},reset:function(){X=!1,mt=null,bt.set(-1,0,0,0)}}}function i(){let X=!1,Pt=!1,mt=null,bt=null,Ut=null;return{setReversed:function(Ft){if(Pt!==Ft){let se=t.get("EXT_clip_control");Pt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let Me=Ut;Ut=null,this.setClear(Me)}Pt=Ft},getReversed:function(){return Pt},setTest:function(Ft){Ft?V(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(Ft){mt!==Ft&&!X&&(n.depthMask(Ft),mt=Ft)},setFunc:function(Ft){if(Pt&&(Ft=ib[Ft]),bt!==Ft){switch(Ft){case Hc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Ft}},setLocked:function(Ft){X=Ft},setClear:function(Ft){Ut!==Ft&&(Pt&&(Ft=1-Ft),n.clearDepth(Ft),Ut=Ft)},reset:function(){X=!1,mt=null,bt=null,Ut=null,Pt=!1}}}function s(){let X=!1,Pt=null,mt=null,bt=null,Ut=null,Ft=null,se=null,Me=null,Ve=null;return{setTest:function(ne){X||(ne?V(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(ne){Pt!==ne&&!X&&(n.stencilMask(ne),Pt=ne)},setFunc:function(ne,$e,oi){(mt!==ne||bt!==$e||Ut!==oi)&&(n.stencilFunc(ne,$e,oi),mt=ne,bt=$e,Ut=oi)},setOp:function(ne,$e,oi){(Ft!==ne||se!==$e||Me!==oi)&&(n.stencilOp(ne,$e,oi),Ft=ne,se=$e,Me=oi)},setLocked:function(ne){X=ne},setClear:function(ne){Ve!==ne&&(n.clearStencil(ne),Ve=ne)},reset:function(){X=!1,Pt=null,mt=null,bt=null,Ut=null,Ft=null,se=null,Me=null,Ve=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,y=null,x=null,w=null,A=null,T=new ge(0,0,0),S=0,b=!1,M=null,P=null,U=null,k=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,I=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(L)[1]),C=I>=1):L.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),C=I>=2);let N=null,W={},$=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),et=new me().fromArray($),q=new me().fromArray(st);function Z(X,Pt,mt,bt){let Ut=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(X,Ft),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<mt;se++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Pt+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return Ft}let at={};at[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(vr),Rt(!1),gt(Wf),V(n.CULL_FACE),O(ps);function V(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function vt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function yt(X,Pt){return u[X]!==Pt?(n.bindFramebuffer(X,Pt),u[X]=Pt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Pt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Mt(X,Pt){let mt=d,bt=!1;if(X){mt=f.get(Pt),mt===void 0&&(mt=[],f.set(Pt,mt));let Ut=X.textures;if(mt.length!==Ut.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,se=Ut.length;Ft<se;Ft++)mt[Ft]=n.COLOR_ATTACHMENT0+Ft;mt.length=Ut.length,bt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(mt)}function Dt(X){return p!==X?(n.useProgram(X),p=X,!0):!1}let kt={[Ns]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Em]:n.FUNC_REVERSE_SUBTRACT};kt[Cm]=n.MIN,kt[Rm]=n.MAX;let Ct={[Pm]:n.ZERO,[Im]:n.ONE,[Lm]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[Nm]:n.SRC_ALPHA_SATURATE,[Um]:n.DST_COLOR,[zm]:n.DST_ALPHA,[km]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[Fm]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[Om]:n.ONE_MINUS_CONSTANT_COLOR,[Vm]:n.CONSTANT_ALPHA,[Gm]:n.ONE_MINUS_CONSTANT_ALPHA};function O(X,Pt,mt,bt,Ut,Ft,se,Me,Ve,ne){if(X===ps){v===!0&&(vt(n.BLEND),v=!1);return}if(v===!1&&(V(n.BLEND),v=!0),X!==Tm){if(X!==g||ne!==b){if((m!==Ns||x!==Ns)&&(n.blendEquation(n.FUNC_ADD),m=Ns,x=Ns),ne)switch(X){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,y=null,w=null,A=null,T.set(0,0,0),S=0,g=X,b=ne}return}Ut=Ut||Pt,Ft=Ft||mt,se=se||bt,(Pt!==m||Ut!==x)&&(n.blendEquationSeparate(kt[Pt],kt[Ut]),m=Pt,x=Ut),(mt!==_||bt!==y||Ft!==w||se!==A)&&(n.blendFuncSeparate(Ct[mt],Ct[bt],Ct[Ft],Ct[se]),_=mt,y=bt,w=Ft,A=se),(Me.equals(T)===!1||Ve!==S)&&(n.blendColor(Me.r,Me.g,Me.b,Ve),T.copy(Me),S=Ve),g=X,b=!1}function Qt(X,Pt){X.side===be?vt(n.CULL_FACE):V(n.CULL_FACE);let mt=X.side===bi;Pt&&(mt=!mt),Rt(mt),X.blending===gr&&X.transparent===!1?O(ps):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let bt=X.stencilWrite;a.setTest(bt),bt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),G(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(X){M!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),M=X)}function gt(X){X!==wm?(V(n.CULL_FACE),X!==P&&(X===Wf?n.cullFace(n.BACK):X===Mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),P=X}function xt(X){X!==U&&(C&&n.lineWidth(X),U=X)}function G(X,Pt,mt){X?(V(n.POLYGON_OFFSET_FILL),(k!==Pt||z!==mt)&&(n.polygonOffset(Pt,mt),k=Pt,z=mt)):vt(n.POLYGON_OFFSET_FILL)}function F(X){X?V(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function R(X){X===void 0&&(X=n.TEXTURE0+B-1),N!==X&&(n.activeTexture(X),N=X)}function E(X,Pt,mt){mt===void 0&&(N===null?mt=n.TEXTURE0+B-1:mt=N);let bt=W[mt];bt===void 0&&(bt={type:void 0,texture:void 0},W[mt]=bt),(bt.type!==X||bt.texture!==Pt)&&(N!==mt&&(n.activeTexture(mt),N=mt),n.bindTexture(X,Pt||at[X]),bt.type=X,bt.texture=Pt)}function Y(){let X=W[N];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(X){et.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),et.copy(X))}function Tt(X){q.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function qt(X,Pt){let mt=c.get(Pt);mt===void 0&&(mt=new WeakMap,c.set(Pt,mt));let bt=mt.get(X);bt===void 0&&(bt=n.getUniformBlockIndex(Pt,X.name),mt.set(X,bt))}function Gt(X,Pt){let bt=c.get(Pt).get(X);l.get(Pt)!==bt&&(n.uniformBlockBinding(Pt,bt,X.__bindingPointIndex),l.set(Pt,bt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},N=null,W={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,y=null,x=null,w=null,A=null,T=new ge(0,0,0),S=0,b=!1,M=null,P=null,U=null,k=null,z=null,et.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:vt,bindFramebuffer:yt,drawBuffers:Mt,useProgram:Dt,setBlending:O,setMaterial:Qt,setFlipSided:Rt,setCullFace:gt,setLineWidth:xt,setPolygonOffset:G,setScissorTest:F,activeTexture:R,bindTexture:E,unbindTexture:Y,compressedTexImage2D:J,compressedTexImage3D:pt,texImage2D:wt,texImage3D:Lt,updateUBOMapping:qt,uniformBlockBinding:Gt,texStorage2D:Et,texStorage3D:ht,texSubImage2D:nt,texSubImage3D:rt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ut,scissor:St,viewport:Tt,reset:Xt}}function sb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return d?new OffscreenCanvas(R,E):wo("canvas")}function v(R,E,Y){let J=1,pt=F(R);if((pt.width>Y||pt.height>Y)&&(J=Y/Math.max(pt.width,pt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let nt=Math.floor(J*pt.width),rt=Math.floor(J*pt.height);u===void 0&&(u=p(nt,rt));let lt=E?p(nt,rt):u;return lt.width=nt,lt.height=rt,lt.getContext("2d").drawImage(R,0,0,nt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+nt+"x"+rt+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,E,Y,J,pt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt=E;if(E===n.RED&&(Y===n.FLOAT&&(nt=n.R32F),Y===n.HALF_FLOAT&&(nt=n.R16F),Y===n.UNSIGNED_BYTE&&(nt=n.R8)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.R8UI),Y===n.UNSIGNED_SHORT&&(nt=n.R16UI),Y===n.UNSIGNED_INT&&(nt=n.R32UI),Y===n.BYTE&&(nt=n.R8I),Y===n.SHORT&&(nt=n.R16I),Y===n.INT&&(nt=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(nt=n.RG32F),Y===n.HALF_FLOAT&&(nt=n.RG16F),Y===n.UNSIGNED_BYTE&&(nt=n.RG8)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Y===n.UNSIGNED_INT&&(nt=n.RG32UI),Y===n.BYTE&&(nt=n.RG8I),Y===n.SHORT&&(nt=n.RG16I),Y===n.INT&&(nt=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Y===n.UNSIGNED_INT&&(nt=n.RGB32UI),Y===n.BYTE&&(nt=n.RGB8I),Y===n.SHORT&&(nt=n.RGB16I),Y===n.INT&&(nt=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Y===n.BYTE&&(nt=n.RGBA8I),Y===n.SHORT&&(nt=n.RGBA16I),Y===n.INT&&(nt=n.RGBA32I)),E===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),E===n.RGBA){let rt=pt?Pa:Re.getTransfer(J);Y===n.FLOAT&&(nt=n.RGBA32F),Y===n.HALF_FLOAT&&(nt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(nt=rt===Ne?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(R,E){let Y;return R?E===null||E===Ri||E===Pr?Y=n.DEPTH24_STENCIL8:E===Ln?Y=n.DEPTH32F_STENCIL8:E===Co&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Pr?Y=n.DEPTH_COMPONENT24:E===Ln?Y=n.DEPTH_COMPONENT32F:E===Co&&(Y=n.DEPTH_COMPONENT16),Y}function w(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==Vi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){let E=R.target;E.removeEventListener("dispose",A),S(E),E.isVideoTexture&&h.delete(E)}function T(R){let E=R.target;E.removeEventListener("dispose",T),M(E)}function S(R){let E=i.get(R);if(E.__webglInit===void 0)return;let Y=R.source,J=f.get(Y);if(J){let pt=J[E.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&b(R),Object.keys(J).length===0&&f.delete(Y)}i.remove(R)}function b(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let Y=R.source,J=f.get(Y);delete J[E.__cacheKey],o.memory.textures--}function M(R){let E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let pt=0;pt<E.__webglFramebuffer[J].length;pt++)n.deleteFramebuffer(E.__webglFramebuffer[J][pt]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=R.textures;for(let J=0,pt=Y.length;J<pt;J++){let nt=i.get(Y[J]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(Y[J])}i.remove(R)}let P=0;function U(){P=0}function k(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function B(R,E){let Y=i.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Y,R,E);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function C(R,E){let Y=i.get(R);if(R.version>0&&Y.__version!==R.version){q(Y,R,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function I(R,E){let Y=i.get(R);if(R.version>0&&Y.__version!==R.version){q(Y,R,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function L(R,E){let Y=i.get(R);if(R.version>0&&Y.__version!==R.version){Z(Y,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let N={[xr]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},W={[Ke]:n.NEAREST,[Km]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},$={[n0]:n.NEVER,[c0]:n.ALWAYS,[s0]:n.LESS,[rd]:n.LEQUAL,[r0]:n.EQUAL,[l0]:n.GEQUAL,[o0]:n.GREATER,[a0]:n.NOTEQUAL};function st(R,E){if(E.type===Ln&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Vi||E.magFilter===Kc||E.magFilter===Za||E.magFilter===qn||E.minFilter===Vi||E.minFilter===Kc||E.minFilter===Za||E.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,N[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,N[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,N[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,W[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,W[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==Za&&E.minFilter!==qn||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function et(R,E){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",A));let J=E.source,pt=f.get(J);pt===void 0&&(pt={},f.set(J,pt));let nt=z(E);if(nt!==R.__cacheKey){pt[nt]===void 0&&(pt[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),pt[nt].usedTimes++;let rt=pt[R.__cacheKey];rt!==void 0&&(pt[R.__cacheKey].usedTimes--,rt.usedTimes===0&&b(E)),R.__cacheKey=nt,R.__webglTexture=pt[nt].texture}return Y}function q(R,E,Y){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);let pt=et(R,E),nt=E.source;e.bindTexture(J,R.__webglTexture,n.TEXTURE0+Y);let rt=i.get(nt);if(nt.version!==rt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Y);let lt=Re.getPrimaries(Re.workingColorSpace),ut=E.colorSpace===gs?null:Re.getPrimaries(E.colorSpace),Et=E.colorSpace===gs||lt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ht=v(E.image,!1,s.maxTextureSize);ht=G(E,ht);let wt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),St=y(E.internalFormat,wt,Lt,E.colorSpace,E.isVideoTexture);st(J,E);let Tt,qt=E.mipmaps,Gt=E.isVideoTexture!==!0,Xt=rt.__version===void 0||pt===!0,X=nt.dataReady,Pt=w(E,ht);if(E.isDepthTexture)St=x(E.format===yr,E.type),Xt&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,St,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,St,ht.width,ht.height,0,wt,Lt,null));else if(E.isDataTexture)if(qt.length>0){Gt&&Xt&&e.texStorage2D(n.TEXTURE_2D,Pt,St,qt[0].width,qt[0].height);for(let mt=0,bt=qt.length;mt<bt;mt++)Tt=qt[mt],Gt?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,wt,Lt,Tt.data):e.texImage2D(n.TEXTURE_2D,mt,St,Tt.width,Tt.height,0,wt,Lt,Tt.data);E.generateMipmaps=!1}else Gt?(Xt&&e.texStorage2D(n.TEXTURE_2D,Pt,St,ht.width,ht.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,wt,Lt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,St,ht.width,ht.height,0,wt,Lt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,St,qt[0].width,qt[0].height,ht.depth);for(let mt=0,bt=qt.length;mt<bt;mt++)if(Tt=qt[mt],E.format!==bn)if(wt!==null)if(Gt){if(X)if(E.layerUpdates.size>0){let Ut=fd(Tt.width,Tt.height,E.format,E.type);for(let Ft of E.layerUpdates){let se=Tt.data.subarray(Ft*Ut/Tt.data.BYTES_PER_ELEMENT,(Ft+1)*Ut/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Ft,Tt.width,Tt.height,1,wt,se)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Tt.width,Tt.height,ht.depth,wt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,St,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Tt.width,Tt.height,ht.depth,wt,Lt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,St,Tt.width,Tt.height,ht.depth,0,wt,Lt,Tt.data)}else{Gt&&Xt&&e.texStorage2D(n.TEXTURE_2D,Pt,St,qt[0].width,qt[0].height);for(let mt=0,bt=qt.length;mt<bt;mt++)Tt=qt[mt],E.format!==bn?wt!==null?Gt?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,wt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,St,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Tt.width,Tt.height,wt,Lt,Tt.data):e.texImage2D(n.TEXTURE_2D,mt,St,Tt.width,Tt.height,0,wt,Lt,Tt.data)}else if(E.isDataArrayTexture)if(Gt){if(Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,St,ht.width,ht.height,ht.depth),X)if(E.layerUpdates.size>0){let mt=fd(ht.width,ht.height,E.format,E.type);for(let bt of E.layerUpdates){let Ut=ht.data.subarray(bt*mt/ht.data.BYTES_PER_ELEMENT,(bt+1)*mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,ht.width,ht.height,1,wt,Lt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Lt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,ht.width,ht.height,ht.depth,0,wt,Lt,ht.data);else if(E.isData3DTexture)Gt?(Xt&&e.texStorage3D(n.TEXTURE_3D,Pt,St,ht.width,ht.height,ht.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Lt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,St,ht.width,ht.height,ht.depth,0,wt,Lt,ht.data);else if(E.isFramebufferTexture){if(Xt)if(Gt)e.texStorage2D(n.TEXTURE_2D,Pt,St,ht.width,ht.height);else{let mt=ht.width,bt=ht.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,St,mt,bt,0,wt,Lt,null),mt>>=1,bt>>=1}}else if(qt.length>0){if(Gt&&Xt){let mt=F(qt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,St,mt.width,mt.height)}for(let mt=0,bt=qt.length;mt<bt;mt++)Tt=qt[mt],Gt?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,wt,Lt,Tt):e.texImage2D(n.TEXTURE_2D,mt,St,wt,Lt,Tt);E.generateMipmaps=!1}else if(Gt){if(Xt){let mt=F(ht);e.texStorage2D(n.TEXTURE_2D,Pt,St,mt.width,mt.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Lt,ht)}else e.texImage2D(n.TEXTURE_2D,0,St,wt,Lt,ht);g(E)&&m(J),rt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Z(R,E,Y){if(E.image.length!==6)return;let J=et(R,E),pt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Y);let nt=i.get(pt);if(pt.version!==nt.__version||J===!0){e.activeTexture(n.TEXTURE0+Y);let rt=Re.getPrimaries(Re.workingColorSpace),lt=E.colorSpace===gs?null:Re.getPrimaries(E.colorSpace),ut=E.colorSpace===gs||rt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Et=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let bt=0;bt<6;bt++)!Et&&!ht?wt[bt]=v(E.image[bt],!0,s.maxCubemapSize):wt[bt]=ht?E.image[bt].image:E.image[bt],wt[bt]=G(E,wt[bt]);let Lt=wt[0],St=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),qt=y(E.internalFormat,St,Tt,E.colorSpace),Gt=E.isVideoTexture!==!0,Xt=nt.__version===void 0||J===!0,X=pt.dataReady,Pt=w(E,Lt);st(n.TEXTURE_CUBE_MAP,E);let mt;if(Et){Gt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,qt,Lt.width,Lt.height);for(let bt=0;bt<6;bt++){mt=wt[bt].mipmaps;for(let Ut=0;Ut<mt.length;Ut++){let Ft=mt[Ut];E.format!==bn?St!==null?Gt?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Ft.width,Ft.height,St,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Ft.width,Ft.height,St,Tt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,qt,Ft.width,Ft.height,0,St,Tt,Ft.data)}}}else{if(mt=E.mipmaps,Gt&&Xt){mt.length>0&&Pt++;let bt=F(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,qt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(ht){Gt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,wt[bt].width,wt[bt].height,St,Tt,wt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,qt,wt[bt].width,wt[bt].height,0,St,Tt,wt[bt].data);for(let Ut=0;Ut<mt.length;Ut++){let se=mt[Ut].image[bt].image;Gt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,se.width,se.height,St,Tt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,qt,se.width,se.height,0,St,Tt,se.data)}}else{Gt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,St,Tt,wt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,qt,St,Tt,wt[bt]);for(let Ut=0;Ut<mt.length;Ut++){let Ft=mt[Ut];Gt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,St,Tt,Ft.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,qt,St,Tt,Ft.image[bt])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),nt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function at(R,E,Y,J,pt,nt){let rt=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),ut=y(Y.internalFormat,rt,lt,Y.colorSpace),Et=i.get(E),ht=i.get(Y);if(ht.__renderTarget=E,!Et.__hasExternalTextures){let wt=Math.max(1,E.width>>nt),Lt=Math.max(1,E.height>>nt);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,nt,ut,wt,Lt,E.depth,0,rt,lt,null):e.texImage2D(pt,nt,ut,wt,Lt,0,rt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,pt,ht.__webglTexture,0,Rt(E)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,pt,ht.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function V(R,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let J=E.depthTexture,pt=J&&J.isDepthTexture?J.type:null,nt=x(E.stencilBuffer,pt),rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Rt(E);gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,nt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,nt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,nt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,R)}else{let J=E.textures;for(let pt=0;pt<J.length;pt++){let nt=J[pt],rt=r.convert(nt.format,nt.colorSpace),lt=r.convert(nt.type),ut=y(nt.internalFormat,rt,lt,nt.colorSpace),Et=Rt(E);Y&&gt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ut,E.width,E.height):gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let pt=J.__webglTexture,nt=Rt(E);if(E.depthTexture.format===mr)gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0);else if(E.depthTexture.format===yr)gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function yt(R){let E=i.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let pt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",pt)};J.addEventListener("dispose",pt),E.__depthDisposeCallback=pt}E.__boundDepthTexture=J}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");vt(E.__webglFramebuffer,R)}else if(Y){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),V(E.__webglDepthbuffer[J],R,!1);else{let pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),V(E.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(R,E,Y){let J=i.get(R);E!==void 0&&at(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&yt(R)}function Dt(R){let E=R.texture,Y=i.get(R),J=i.get(E);R.addEventListener("dispose",T);let pt=R.textures,nt=R.isWebGLCubeRenderTarget===!0,rt=pt.length>1;if(rt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,o.memory.textures++),nt){Y.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[lt]=[];for(let ut=0;ut<E.mipmaps.length;ut++)Y.__webglFramebuffer[lt][ut]=n.createFramebuffer()}else Y.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)Y.__webglFramebuffer[lt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(rt)for(let lt=0,ut=pt.length;lt<ut;lt++){let Et=i.get(pt[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&gt(R)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let ut=pt[lt];Y.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let Et=r.convert(ut.format,ut.colorSpace),ht=r.convert(ut.type),wt=y(ut.internalFormat,Et,ht,ut.colorSpace,R.isXRRenderTarget===!0),Lt=Rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,wt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),V(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),st(n.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)at(Y.__webglFramebuffer[lt][ut],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut);else at(Y.__webglFramebuffer[lt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let lt=0,ut=pt.length;lt<ut;lt++){let Et=pt[lt],ht=i.get(Et);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),st(n.TEXTURE_2D,Et),at(Y.__webglFramebuffer,R,Et,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),g(Et)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),st(lt,E),E.mipmaps&&E.mipmaps.length>0)for(let ut=0;ut<E.mipmaps.length;ut++)at(Y.__webglFramebuffer[ut],R,E,n.COLOR_ATTACHMENT0,lt,ut);else at(Y.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,lt,0);g(E)&&m(lt),e.unbindTexture()}R.depthBuffer&&yt(R)}function kt(R){let E=R.textures;for(let Y=0,J=E.length;Y<J;Y++){let pt=E[Y];if(g(pt)){let nt=_(R),rt=i.get(pt).__webglTexture;e.bindTexture(nt,rt),m(nt),e.unbindTexture()}}}let Ct=[],O=[];function Qt(R){if(R.samples>0){if(gt(R)===!1){let E=R.textures,Y=R.width,J=R.height,pt=n.COLOR_BUFFER_BIT,nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(R),lt=E.length>1;if(lt)for(let ut=0;ut<E.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ut=0;ut<E.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ut]);let Et=i.get(E[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,Y,J,0,0,Y,J,pt,n.NEAREST),l===!0&&(Ct.length=0,O.length=0,Ct.push(n.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push(nt),O.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let ut=0;ut<E.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ut]);let Et=i.get(E[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Rt(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(R){let E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function G(R,E){let Y=R.colorSpace,J=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==_r&&Y!==gs&&(Re.getTransfer(Y)===Ne?(J!==bn||pt!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function F(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=C,this.setTexture3D=I,this.setTextureCube=L,this.rebindTextures=Mt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=gt}function rb(n,t){function e(i,s=gs){let r,o=Re.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$f)return n.BYTE;if(i===Jf)return n.SHORT;if(i===Co)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Hs)return n.HALF_FLOAT;if(i===Qf)return n.ALPHA;if(i===td)return n.RGB;if(i===bn)return n.RGBA;if(i===ed)return n.LUMINANCE;if(i===id)return n.LUMINANCE_ALPHA;if(i===mr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===Ws)return n.RED;if(i===ih)return n.RED_INTEGER;if(i===nd)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===$a||i===Ja||i===Ka||i===Qa)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===oh||i===ah||i===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===hh)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===vh||i===xh||i===yh||i===_h||i===bh||i===wh||i===Mh||i===Sh||i===Th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===Ah||i===Eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sd||i===Ch||i===Rh||i===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ei,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jt({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=new Td,g=e.getContextAttributes(),m=null,_=null,y=[],x=[],w=new Yt,A=null,T=new ii;T.viewport=new me;let S=new ii;S.viewport=new me;let b=[T,S],M=new Vc,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=y[q];return Z===void 0&&(Z=new So,y[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=y[q];return Z===void 0&&(Z=new So,y[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=y[q];return Z===void 0&&(Z=new So,y[q]=Z),Z.getHandSpace()};function k(q){let Z=x.indexOf(q.inputSource);if(Z===-1)return;let at=y[Z];at!==void 0&&(at.update(q.inputSource,q.frame,c||o),at.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){let Z=x[q];Z!==null&&(x[q]=null,y[q].disconnect(Z))}P=null,U=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,_=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,V=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?yr:mr,V=g.stencil?Pr:Ri);let yt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new He(f.textureWidth,f.textureHeight,{format:bn,type:Yi,depthTexture:new ln(f.textureWidth,f.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new He(d.framebufferWidth,d.framebufferHeight,{format:bn,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let Z=0;Z<q.removed.length;Z++){let at=q.removed[Z],V=x.indexOf(at);V>=0&&(x[V]=null,y[V].disconnect(at))}for(let Z=0;Z<q.added.length;Z++){let at=q.added[Z],V=x.indexOf(at);if(V===-1){for(let yt=0;yt<y.length;yt++)if(yt>=x.length){x.push(at),V=yt;break}else if(x[yt]===null){x[yt]=at,V=yt;break}if(V===-1)break}let vt=y[V];vt&&vt.connect(at)}}let C=new K,I=new K;function L(q,Z,at){C.setFromMatrixPosition(Z.matrixWorld),I.setFromMatrixPosition(at.matrixWorld);let V=C.distanceTo(I),vt=Z.projectionMatrix.elements,yt=at.projectionMatrix.elements,Mt=vt[14]/(vt[10]-1),Dt=vt[14]/(vt[10]+1),kt=(vt[9]+1)/vt[5],Ct=(vt[9]-1)/vt[5],O=(vt[8]-1)/vt[0],Qt=(yt[8]+1)/yt[0],Rt=Mt*O,gt=Mt*Qt,xt=V/(-O+Qt),G=xt*-O;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(G),q.translateZ(xt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),vt[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let F=Mt+xt,R=Dt+xt,E=Rt-G,Y=gt+(V-G),J=kt*Dt/R*F,pt=Ct*Dt/R*F;q.projectionMatrix.makePerspective(E,Y,J,pt,F,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function N(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,at=q.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(at=v.depthFar)),M.near=S.near=T.near=Z,M.far=S.far=T.far=at,(P!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,U=M.far),T.layers.mask=q.layers.mask|2,S.layers.mask=q.layers.mask|4,M.layers.mask=T.layers.mask|S.layers.mask;let V=q.parent,vt=M.cameras;N(M,V);for(let yt=0;yt<vt.length;yt++)N(vt[yt],V);vt.length===2?L(M,T,S):M.projectionMatrix.copy(T.projectionMatrix),W(q,M,V)};function W(q,Z,at){at===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=vc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let $=null;function st(q,Z){if(h=Z.getViewerPose(c||o),p=Z,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let V=!1;at.length!==M.cameras.length&&(M.cameras.length=0,V=!0);for(let Mt=0;Mt<at.length;Mt++){let Dt=at[Mt],kt=null;if(d!==null)kt=d.getViewport(Dt);else{let O=u.getViewSubImage(f,Dt);kt=O.viewport,Mt===0&&(t.setRenderTargetTextures(_,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(_))}let Ct=b[Mt];Ct===void 0&&(Ct=new ii,Ct.layers.enable(Mt),Ct.viewport=new me,b[Mt]=Ct),Ct.matrix.fromArray(Dt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(Dt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(kt.x,kt.y,kt.width,kt.height),Mt===0&&(M.matrix.copy(Ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),V===!0&&M.cameras.push(Ct)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Mt=u.getDepthInformation(at[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,s.renderState)}}for(let at=0;at<y.length;at++){let V=x[at],vt=y[at];V!==null&&vt!==void 0&&vt.update(V,Z,c||o)}$&&$(q,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let et=new O0;et.setAnimationLoop(st),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},zr=new Qe,lb=new fe;function cb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ld(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,zr.copy(x),zr.x*=-1,zr.y*=-1,zr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),g.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(zr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(p(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(_,w);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let x=n.createBuffer(),w=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],x=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,T=x.length;A<T;A++){let S=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=S.length;b<M;b++){let P=S[b];if(d(P,A,b,w)===!0){let U=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],z=0;for(let B=0;B<k.length;B++){let C=k[B],I=v(C);typeof C=="number"||typeof C=="boolean"?(P.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,U+z,P.__data)):C.isMatrix3?(P.__data[0]=C.elements[0],P.__data[1]=C.elements[1],P.__data[2]=C.elements[2],P.__data[3]=0,P.__data[4]=C.elements[3],P.__data[5]=C.elements[4],P.__data[6]=C.elements[5],P.__data[7]=0,P.__data[8]=C.elements[6],P.__data[9]=C.elements[7],P.__data[10]=C.elements[8],P.__data[11]=0):(C.toArray(P.__data,z),z+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,x,w){let A=_.value,T=y+"_"+x;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{let S=w[T];if(typeof A=="number"||typeof A=="boolean"){if(S!==A)return w[T]=A,!0}else if(S.equals(A)===!1)return S.copy(A),!0}return!1}function p(_){let y=_.uniforms,x=0,w=16;for(let T=0,S=y.length;T<S;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,P=b.length;M<P;M++){let U=b[M],k=Array.isArray(U.value)?U.value:[U.value];for(let z=0,B=k.length;z<B;z++){let C=k[z],I=v(C),L=x%w,N=L%I.boundary,W=L+N;x+=N,W!==0&&w-W<I.storage&&(x+=w-W),U.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=I.storage}}}let A=x%w;return A>0&&(x+=w-A),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Dh=class{constructor(t={}){let{canvas:e=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=ms,this.toneMappingExposure=1;let x=this,w=!1,A=0,T=0,S=null,b=-1,M=null,P=new me,U=new me,k=null,z=new ge(0),B=0,C=e.width,I=e.height,L=1,N=null,W=null,$=new me(0,0,C,I),st=new me(0,0,C,I),et=!1,q=new wr,Z=!1,at=!1;this.transmissionResolutionScale=1;let V=new fe,vt=new fe,yt=new K,Mt=new me,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ct(){return S===null?L:1}let O=i;function Qt(D,Q){return e.getContext(D,Q)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),O===null){let Q="webgl2";if(O=Qt(Q,D),O===null)throw Qt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Rt,gt,xt,G,F,R,E,Y,J,pt,nt,rt,lt,ut,Et,ht,wt,Lt,St,Tt,qt,Gt,Xt,X;function Pt(){Rt=new C3(O),Rt.init(),Gt=new rb(O,Rt),gt=new w3(O,Rt,t,Gt),xt=new nb(O,Rt),gt.reverseDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),G=new I3(O),F=new W_,R=new sb(O,Rt,xt,F,gt,Gt,G),E=new S3(x),Y=new E3(x),J=new Nx(O),Xt=new _3(O,J),pt=new R3(O,J,G,Xt),nt=new k3(O,pt,J,G),St=new L3(O,gt,R),ht=new M3(F),rt=new H_(x,E,Y,Rt,gt,Xt,ht),lt=new cb(x,F),ut=new X_,Et=new K_(Rt),Lt=new y3(x,E,Y,xt,nt,d,l),wt=new eb(x,nt,gt),X=new hb(O,G,gt,xt),Tt=new b3(O,Rt,G),qt=new P3(O,Rt,G),G.programs=rt.programs,x.capabilities=gt,x.extensions=Rt,x.properties=F,x.renderLists=ut,x.shadowMap=wt,x.state=xt,x.info=G}Pt();let mt=new Ad(x,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Rt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Rt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(D){D!==void 0&&(L=D,this.setSize(C,I,!1))},this.getSize=function(D){return D.set(C,I)},this.setSize=function(D,Q,ct=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=D,I=Q,e.width=Math.floor(D*L),e.height=Math.floor(Q*L),ct===!0&&(e.style.width=D+"px",e.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(C*L,I*L).floor()},this.setDrawingBufferSize=function(D,Q,ct){C=D,I=Q,L=ct,e.width=Math.floor(D*ct),e.height=Math.floor(Q*ct),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy($)},this.setViewport=function(D,Q,ct,ft){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,Q,ct,ft),xt.viewport(P.copy($).multiplyScalar(L).round())},this.getScissor=function(D){return D.copy(st)},this.setScissor=function(D,Q,ct,ft){D.isVector4?st.set(D.x,D.y,D.z,D.w):st.set(D,Q,ct,ft),xt.scissor(U.copy(st).multiplyScalar(L).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(D){xt.setScissorTest(et=D)},this.setOpaqueSort=function(D){N=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(D=!0,Q=!0,ct=!0){let ft=0;if(D){let tt=!1;if(S!==null){let zt=S.texture.format;tt=zt===sh||zt===nh||zt===ih}if(tt){let zt=S.texture.type,Vt=zt===Yi||zt===Ri||zt===Co||zt===Pr||zt===th||zt===eh,jt=Lt.getClearColor(),$t=Lt.getClearAlpha(),ue=jt.r,pe=jt.g,re=jt.b;Vt?(p[0]=ue,p[1]=pe,p[2]=re,p[3]=$t,O.clearBufferuiv(O.COLOR,0,p)):(v[0]=ue,v[1]=pe,v[2]=re,v[3]=$t,O.clearBufferiv(O.COLOR,0,v))}else ft|=O.COLOR_BUFFER_BIT}Q&&(ft|=O.DEPTH_BUFFER_BIT),ct&&(ft|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Lt.dispose(),ut.dispose(),Et.dispose(),F.dispose(),E.dispose(),Y.dispose(),nt.dispose(),Xt.dispose(),X.dispose(),rt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ss),mt.removeEventListener("sessionend",xa),Tn.stop()};function bt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=G.autoReset,Q=wt.enabled,ct=wt.autoUpdate,ft=wt.needsUpdate,tt=wt.type;Pt(),G.autoReset=D,wt.enabled=Q,wt.autoUpdate=ct,wt.needsUpdate=ft,wt.type=tt}function Ft(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function se(D){let Q=D.target;Q.removeEventListener("dispose",se),Me(Q)}function Me(D){Ve(D),F.remove(D)}function Ve(D){let Q=F.get(D).programs;Q!==void 0&&(Q.forEach(function(ct){rt.releaseProgram(ct)}),D.isShaderMaterial&&rt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ct,ft,tt,zt){Q===null&&(Q=Dt);let Vt=tt.isMesh&&tt.matrixWorld.determinant()<0,jt=Zt(D,Q,ct,ft,tt);xt.setMaterial(ft,Vt);let $t=ct.index,ue=1;if(ft.wireframe===!0){if($t=pt.getWireframeAttribute(ct),$t===void 0)return;ue=2}let pe=ct.drawRange,re=ct.attributes.position,Ce=pe.start*ue,Ue=(pe.start+pe.count)*ue;zt!==null&&(Ce=Math.max(Ce,zt.start*ue),Ue=Math.min(Ue,(zt.start+zt.count)*ue)),$t!==null?(Ce=Math.max(Ce,0),Ue=Math.min(Ue,$t.count)):re!=null&&(Ce=Math.max(Ce,0),Ue=Math.min(Ue,re.count));let ai=Ue-Ce;if(ai<0||ai===1/0)return;Xt.setup(tt,ft,jt,ct,$t);let ei,Le=Tt;if($t!==null&&(ei=J.get($t),Le=qt,Le.setIndex(ei)),tt.isMesh)ft.wireframe===!0?(xt.setLineWidth(ft.wireframeLinewidth*Ct()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(tt.isLine){let oe=ft.linewidth;oe===void 0&&(oe=1),xt.setLineWidth(oe*Ct()),tt.isLineSegments?Le.setMode(O.LINES):tt.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else tt.isPoints?Le.setMode(O.POINTS):tt.isSprite&&Le.setMode(O.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Le.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Le.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let oe=tt._multiDrawStarts,yi=tt._multiDrawCounts,Fe=tt._multiDrawCount,An=$t?J.get($t).bytesPerElement:1,oo=F.get(ft).currentProgram.getUniforms();for(let en=0;en<Fe;en++)oo.setValue(O,"_gl_DrawID",en),Le.render(oe[en]/An,yi[en])}else if(tt.isInstancedMesh)Le.renderInstances(Ce,ai,tt.count);else if(ct.isInstancedBufferGeometry){let oe=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,yi=Math.min(ct.instanceCount,oe);Le.renderInstances(Ce,ai,yi)}else Le.render(Ce,ai)};function ne(D,Q,ct){D.transparent===!0&&D.side===be&&D.forceSinglePass===!1?(D.side=bi,D.needsUpdate=!0,Cs(D,Q,ct),D.side=In,D.needsUpdate=!0,Cs(D,Q,ct),D.side=be):Cs(D,Q,ct)}this.compile=function(D,Q,ct=null){ct===null&&(ct=D),m=Et.get(ct),m.init(Q),y.push(m),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights();let ft=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let zt=tt.material;if(zt)if(Array.isArray(zt))for(let Vt=0;Vt<zt.length;Vt++){let jt=zt[Vt];ne(jt,ct,tt),ft.add(jt)}else ne(zt,ct,tt),ft.add(zt)}),y.pop(),m=null,ft},this.compileAsync=function(D,Q,ct=null){let ft=this.compile(D,Q,ct);return new Promise(tt=>{function zt(){if(ft.forEach(function(Vt){F.get(Vt).currentProgram.isReady()&&ft.delete(Vt)}),ft.size===0){tt(D);return}setTimeout(zt,10)}Rt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let $e=null;function oi(D){$e&&$e(D)}function ss(){Tn.stop()}function xa(){Tn.start()}let Tn=new O0;Tn.setAnimationLoop(oi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(D){$e=D,mt.setAnimationLoop(D),D===null?Tn.stop():Tn.start()},mt.addEventListener("sessionstart",ss),mt.addEventListener("sessionend",xa),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(Q),Q=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,Q,S),m=Et.get(D,y.length),m.init(Q),y.push(m),vt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q.setFromProjectionMatrix(vt),at=this.localClippingEnabled,Z=ht.init(this.clippingPlanes,at),g=ut.get(D,_.length),g.init(),_.push(g),mt.enabled===!0&&mt.isPresenting===!0){let zt=x.xr.getDepthSensingMesh();zt!==null&&eo(zt,Q,-1/0,x.sortObjects)}eo(D,Q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(N,W),kt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,kt&&Lt.addToRenderList(g,D),this.info.render.frame++,Z===!0&&ht.beginShadows();let ct=m.state.shadowsArray;wt.render(ct,D,Q),Z===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let ft=g.opaque,tt=g.transmissive;if(m.setupLights(),Q.isArrayCamera){let zt=Q.cameras;if(tt.length>0)for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let $t=zt[Vt];io(ft,tt,D,$t)}kt&&Lt.render(D);for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let $t=zt[Vt];ya(g,D,$t,$t.viewport)}}else tt.length>0&&io(ft,tt,D,Q),kt&&Lt.render(D),ya(g,D,Q);S!==null&&T===0&&(R.updateMultisampleRenderTarget(S),R.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(x,D,Q),Xt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Z===!0&&ht.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function eo(D,Q,ct,ft){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||q.intersectsSprite(D)){ft&&Mt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(vt);let Vt=nt.update(D),jt=D.material;jt.visible&&g.push(D,Vt,jt,ct,Mt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||q.intersectsObject(D))){let Vt=nt.update(D),jt=D.material;if(ft&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Mt.copy(D.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Mt.copy(Vt.boundingSphere.center)),Mt.applyMatrix4(D.matrixWorld).applyMatrix4(vt)),Array.isArray(jt)){let $t=Vt.groups;for(let ue=0,pe=$t.length;ue<pe;ue++){let re=$t[ue],Ce=jt[re.materialIndex];Ce&&Ce.visible&&g.push(D,Vt,Ce,ct,Mt.z,re)}}else jt.visible&&g.push(D,Vt,jt,ct,Mt.z,null)}}let zt=D.children;for(let Vt=0,jt=zt.length;Vt<jt;Vt++)eo(zt[Vt],Q,ct,ft)}function ya(D,Q,ct,ft){let tt=D.opaque,zt=D.transmissive,Vt=D.transparent;m.setupLightsView(ct),Z===!0&&ht.setGlobalState(x.clippingPlanes,ct),ft&&xt.viewport(P.copy(ft)),tt.length>0&&no(tt,Q,ct),zt.length>0&&no(zt,Q,ct),Vt.length>0&&no(Vt,Q,ct),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function io(D,Q,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ft.id]===void 0&&(m.state.transmissionRenderTarget[ft.id]=new He(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?Hs:Yi,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let zt=m.state.transmissionRenderTarget[ft.id],Vt=ft.viewport||P;zt.setSize(Vt.z*x.transmissionResolutionScale,Vt.w*x.transmissionResolutionScale);let jt=x.getRenderTarget();x.setRenderTarget(zt),x.getClearColor(z),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),kt&&Lt.render(ct);let $t=x.toneMapping;x.toneMapping=ms;let ue=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),m.setupLightsView(ft),Z===!0&&ht.setGlobalState(x.clippingPlanes,ft),no(D,ct,ft),R.updateMultisampleRenderTarget(zt),R.updateRenderTargetMipmap(zt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let re=0,Ce=Q.length;re<Ce;re++){let Ue=Q[re],ai=Ue.object,ei=Ue.geometry,Le=Ue.material,oe=Ue.group;if(Le.side===be&&ai.layers.test(ft.layers)){let yi=Le.side;Le.side=bi,Le.needsUpdate=!0,so(ai,ct,ft,ei,Le,oe),Le.side=yi,Le.needsUpdate=!0,pe=!0}}pe===!0&&(R.updateMultisampleRenderTarget(zt),R.updateRenderTargetMipmap(zt))}x.setRenderTarget(jt),x.setClearColor(z,B),ue!==void 0&&(ft.viewport=ue),x.toneMapping=$t}function no(D,Q,ct){let ft=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,zt=D.length;tt<zt;tt++){let Vt=D[tt],jt=Vt.object,$t=Vt.geometry,ue=ft===null?Vt.material:ft,pe=Vt.group;jt.layers.test(ct.layers)&&so(jt,Q,ct,$t,ue,pe)}}function so(D,Q,ct,ft,tt,zt){D.onBeforeRender(x,Q,ct,ft,tt,zt),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(x,Q,ct,ft,D,zt),tt.transparent===!0&&tt.side===be&&tt.forceSinglePass===!1?(tt.side=bi,tt.needsUpdate=!0,x.renderBufferDirect(ct,Q,ft,tt,D,zt),tt.side=In,tt.needsUpdate=!0,x.renderBufferDirect(ct,Q,ft,tt,D,zt),tt.side=be):x.renderBufferDirect(ct,Q,ft,tt,D,zt),D.onAfterRender(x,Q,ct,ft,tt,zt)}function Cs(D,Q,ct){Q.isScene!==!0&&(Q=Dt);let ft=F.get(D),tt=m.state.lights,zt=m.state.shadowsArray,Vt=tt.state.version,jt=rt.getParameters(D,tt.state,zt,Q,ct),$t=rt.getProgramCacheKey(jt),ue=ft.programs;ft.environment=D.isMeshStandardMaterial?Q.environment:null,ft.fog=Q.fog,ft.envMap=(D.isMeshStandardMaterial?Y:E).get(D.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,ue===void 0&&(D.addEventListener("dispose",se),ue=new Map,ft.programs=ue);let pe=ue.get($t);if(pe!==void 0){if(ft.currentProgram===pe&&ft.lightsStateVersion===Vt)return it(D,jt),pe}else jt.uniforms=rt.getUniforms(D),D.onBeforeCompile(jt,x),pe=rt.acquireProgram(jt,$t),ue.set($t,pe),ft.uniforms=jt.uniforms;let re=ft.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=ht.uniform),it(D,jt),ft.needsLights=xe(D),ft.lightsStateVersion=Vt,ft.needsLights&&(re.ambientLightColor.value=tt.state.ambient,re.lightProbe.value=tt.state.probe,re.directionalLights.value=tt.state.directional,re.directionalLightShadows.value=tt.state.directionalShadow,re.spotLights.value=tt.state.spot,re.spotLightShadows.value=tt.state.spotShadow,re.rectAreaLights.value=tt.state.rectArea,re.ltc_1.value=tt.state.rectAreaLTC1,re.ltc_2.value=tt.state.rectAreaLTC2,re.pointLights.value=tt.state.point,re.pointLightShadows.value=tt.state.pointShadow,re.hemisphereLights.value=tt.state.hemi,re.directionalShadowMap.value=tt.state.directionalShadowMap,re.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,re.spotShadowMap.value=tt.state.spotShadowMap,re.spotLightMatrix.value=tt.state.spotLightMatrix,re.spotLightMap.value=tt.state.spotLightMap,re.pointShadowMap.value=tt.state.pointShadowMap,re.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=pe,ft.uniformsList=null,pe}function hf(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=Io.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function it(D,Q){let ct=F.get(D);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function Zt(D,Q,ct,ft,tt){Q.isScene!==!0&&(Q=Dt),R.resetTextureUnits();let zt=Q.fog,Vt=ft.isMeshStandardMaterial?Q.environment:null,jt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:_r,$t=(ft.isMeshStandardMaterial?Y:E).get(ft.envMap||Vt),ue=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pe=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),re=!!ct.morphAttributes.position,Ce=!!ct.morphAttributes.normal,Ue=!!ct.morphAttributes.color,ai=ms;ft.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ai=x.toneMapping);let ei=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Le=ei!==void 0?ei.length:0,oe=F.get(ft),yi=m.state.lights;if(Z===!0&&(at===!0||D!==M)){let Bi=D===M&&ft.id===b;ht.setState(ft,D,Bi)}let Fe=!1;ft.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==yi.state.version||oe.outputColorSpace!==jt||tt.isBatchedMesh&&oe.batching===!1||!tt.isBatchedMesh&&oe.batching===!0||tt.isBatchedMesh&&oe.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&oe.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&oe.instancing===!1||!tt.isInstancedMesh&&oe.instancing===!0||tt.isSkinnedMesh&&oe.skinning===!1||!tt.isSkinnedMesh&&oe.skinning===!0||tt.isInstancedMesh&&oe.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&oe.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&oe.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&oe.instancingMorph===!1&&tt.morphTexture!==null||oe.envMap!==$t||ft.fog===!0&&oe.fog!==zt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==ht.numPlanes||oe.numIntersection!==ht.numIntersection)||oe.vertexAlphas!==ue||oe.vertexTangents!==pe||oe.morphTargets!==re||oe.morphNormals!==Ce||oe.morphColors!==Ue||oe.toneMapping!==ai||oe.morphTargetsCount!==Le)&&(Fe=!0):(Fe=!0,oe.__version=ft.version);let An=oe.currentProgram;Fe===!0&&(An=Cs(ft,Q,tt));let oo=!1,en=!1,_a=!1,Je=An.getUniforms(),dn=oe.uniforms;if(xt.useProgram(An.program)&&(oo=!0,en=!0,_a=!0),ft.id!==b&&(b=ft.id,en=!0),oo||M!==D){xt.buffers.depth.getReversed()?(V.copy(D.projectionMatrix),f0(V),d0(V),Je.setValue(O,"projectionMatrix",V)):Je.setValue(O,"projectionMatrix",D.projectionMatrix),Je.setValue(O,"viewMatrix",D.matrixWorldInverse);let qi=Je.map.cameraPosition;qi!==void 0&&qi.setValue(O,yt.setFromMatrixPosition(D.matrixWorld)),gt.logarithmicDepthBuffer&&Je.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Je.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,en=!0,_a=!0)}if(tt.isSkinnedMesh){Je.setOptional(O,tt,"bindMatrix"),Je.setOptional(O,tt,"bindMatrixInverse");let Bi=tt.skeleton;Bi&&(Bi.boneTexture===null&&Bi.computeBoneTexture(),Je.setValue(O,"boneTexture",Bi.boneTexture,R))}tt.isBatchedMesh&&(Je.setOptional(O,tt,"batchingTexture"),Je.setValue(O,"batchingTexture",tt._matricesTexture,R),Je.setOptional(O,tt,"batchingIdTexture"),Je.setValue(O,"batchingIdTexture",tt._indirectTexture,R),Je.setOptional(O,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Je.setValue(O,"batchingColorTexture",tt._colorsTexture,R));let pn=ct.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&St.update(tt,ct,An),(en||oe.receiveShadow!==tt.receiveShadow)&&(oe.receiveShadow=tt.receiveShadow,Je.setValue(O,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(dn.envMap.value=$t,dn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&Q.environment!==null&&(dn.envMapIntensity.value=Q.environmentIntensity),en&&(Je.setValue(O,"toneMappingExposure",x.toneMappingExposure),oe.needsLights&&ae(dn,_a),zt&&ft.fog===!0&&lt.refreshFogUniforms(dn,zt),lt.refreshMaterialUniforms(dn,ft,L,I,m.state.transmissionRenderTarget[D.id]),Io.upload(O,hf(oe),dn,R)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Io.upload(O,hf(oe),dn,R),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Je.setValue(O,"center",tt.center),Je.setValue(O,"modelViewMatrix",tt.modelViewMatrix),Je.setValue(O,"normalMatrix",tt.normalMatrix),Je.setValue(O,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){let Bi=ft.uniformsGroups;for(let qi=0,uf=Bi.length;qi<uf;qi++){let lr=Bi[qi];X.update(lr,An),X.bind(lr,An)}}return An}function ae(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function xe(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,Q,ct){F.get(D.texture).__webglTexture=Q,F.get(D.depthTexture).__webglTexture=ct;let ft=F.get(D);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ct===void 0,ft.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){let ct=F.get(D);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0};let Ge=O.createFramebuffer();this.setRenderTarget=function(D,Q=0,ct=0){S=D,A=Q,T=ct;let ft=!0,tt=null,zt=!1,Vt=!1;if(D){let $t=F.get(D);if($t.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(O.FRAMEBUFFER,null),ft=!1;else if($t.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if($t.__hasExternalTextures)R.rebindTextures(D,F.get(D.texture).__webglTexture,F.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let re=D.depthTexture;if($t.__boundDepthTexture!==re){if(re!==null&&F.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let ue=D.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Vt=!0);let pe=F.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(pe[Q])?tt=pe[Q][ct]:tt=pe[Q],zt=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?tt=F.get(D).__webglMultisampledFramebuffer:Array.isArray(pe)?tt=pe[ct]:tt=pe,P.copy(D.viewport),U.copy(D.scissor),k=D.scissorTest}else P.copy($).multiplyScalar(L).floor(),U.copy(st).multiplyScalar(L).floor(),k=et;if(ct!==0&&(tt=Ge),xt.bindFramebuffer(O.FRAMEBUFFER,tt)&&ft&&xt.drawBuffers(D,tt),xt.viewport(P),xt.scissor(U),xt.setScissorTest(k),zt){let $t=F.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$t.__webglTexture,ct)}else if(Vt){let $t=F.get(D.texture),ue=Q;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,ct,ue)}else if(D!==null&&ct!==0){let $t=F.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$t.__webglTexture,ct)}b=-1},this.readRenderTargetPixels=function(D,Q,ct,ft,tt,zt,Vt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){xt.bindFramebuffer(O.FRAMEBUFFER,jt);try{let $t=D.texture,ue=$t.format,pe=$t.type;if(!gt.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ft&&ct>=0&&ct<=D.height-tt&&O.readPixels(Q,ct,ft,tt,Gt.convert(ue),Gt.convert(pe),zt)}finally{let $t=S!==null?F.get(S).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ct,ft,tt,zt,Vt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){let $t=D.texture,ue=$t.format,pe=$t.type;if(!gt.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-ft&&ct>=0&&ct<=D.height-tt){xt.bindFramebuffer(O.FRAMEBUFFER,jt);let re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,zt.byteLength,O.STREAM_READ),O.readPixels(Q,ct,ft,tt,Gt.convert(ue),Gt.convert(pe),0);let Ce=S!==null?F.get(S).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Ce);let Ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await u0(O,Ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,zt),O.deleteBuffer(re),O.deleteSync(Ue),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ct=0){D.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);let ft=Math.pow(2,-ct),tt=Math.floor(D.image.width*ft),zt=Math.floor(D.image.height*ft),Vt=Q!==null?Q.x:0,jt=Q!==null?Q.y:0;R.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,ct,0,0,Vt,jt,tt,zt),xt.unbindTexture()};let Ni=O.createFramebuffer(),ro=O.createFramebuffer();this.copyTextureToTexture=function(D,Q,ct=null,ft=null,tt=0,zt=null){D.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,D=arguments[1],Q=arguments[2],zt=arguments[3]||0,ct=null),zt===null&&(tt!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),zt=tt,tt=0):zt=0);let Vt,jt,$t,ue,pe,re,Ce,Ue,ai,ei=D.isCompressedTexture?D.mipmaps[zt]:D.image;if(ct!==null)Vt=ct.max.x-ct.min.x,jt=ct.max.y-ct.min.y,$t=ct.isBox3?ct.max.z-ct.min.z:1,ue=ct.min.x,pe=ct.min.y,re=ct.isBox3?ct.min.z:0;else{let pn=Math.pow(2,-tt);Vt=Math.floor(ei.width*pn),jt=Math.floor(ei.height*pn),D.isDataArrayTexture?$t=ei.depth:D.isData3DTexture?$t=Math.floor(ei.depth*pn):$t=1,ue=0,pe=0,re=0}ft!==null?(Ce=ft.x,Ue=ft.y,ai=ft.z):(Ce=0,Ue=0,ai=0);let Le=Gt.convert(Q.format),oe=Gt.convert(Q.type),yi;Q.isData3DTexture?(R.setTexture3D(Q,0),yi=O.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(R.setTexture2DArray(Q,0),yi=O.TEXTURE_2D_ARRAY):(R.setTexture2D(Q,0),yi=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);let Fe=O.getParameter(O.UNPACK_ROW_LENGTH),An=O.getParameter(O.UNPACK_IMAGE_HEIGHT),oo=O.getParameter(O.UNPACK_SKIP_PIXELS),en=O.getParameter(O.UNPACK_SKIP_ROWS),_a=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ei.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ei.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ue),O.pixelStorei(O.UNPACK_SKIP_ROWS,pe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let Je=D.isDataArrayTexture||D.isData3DTexture,dn=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){let pn=F.get(D),Bi=F.get(Q),qi=F.get(pn.__renderTarget),uf=F.get(Bi.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,qi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,uf.__webglFramebuffer);for(let lr=0;lr<$t;lr++)Je&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(D).__webglTexture,tt,re+lr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(Q).__webglTexture,zt,ai+lr)),O.blitFramebuffer(ue,pe,Vt,jt,Ce,Ue,Vt,jt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||F.has(D)){let pn=F.get(D),Bi=F.get(Q);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ni),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ro);for(let qi=0;qi<$t;qi++)Je?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,tt,re+qi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,tt),dn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bi.__webglTexture,zt,ai+qi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Bi.__webglTexture,zt),tt!==0?O.blitFramebuffer(ue,pe,Vt,jt,Ce,Ue,Vt,jt,O.COLOR_BUFFER_BIT,O.NEAREST):dn?O.copyTexSubImage3D(yi,zt,Ce,Ue,ai+qi,ue,pe,Vt,jt):O.copyTexSubImage2D(yi,zt,Ce,Ue,ue,pe,Vt,jt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else dn?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(yi,zt,Ce,Ue,ai,Vt,jt,$t,Le,oe,ei.data):Q.isCompressedArrayTexture?O.compressedTexSubImage3D(yi,zt,Ce,Ue,ai,Vt,jt,$t,Le,ei.data):O.texSubImage3D(yi,zt,Ce,Ue,ai,Vt,jt,$t,Le,oe,ei):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,zt,Ce,Ue,Vt,jt,Le,oe,ei.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,zt,Ce,Ue,ei.width,ei.height,Le,ei.data):O.texSubImage2D(O.TEXTURE_2D,zt,Ce,Ue,Vt,jt,Le,oe,ei);O.pixelStorei(O.UNPACK_ROW_LENGTH,Fe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,An),O.pixelStorei(O.UNPACK_SKIP_PIXELS,oo),O.pixelStorei(O.UNPACK_SKIP_ROWS,en),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_a),zt===0&&Q.generateMipmaps&&O.generateMipmap(yi),xt.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ct=null,ft=null,tt=0){return D.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ft=arguments[1]||null,D=arguments[2],Q=arguments[3],tt=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Q,ct,ft,tt)},this.initRenderTarget=function(D){F.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){A=0,T=0,S=null,xt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Ii=Uint8Array,cn=Uint16Array,Dd=Int32Array,Fh=new Ii([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nh=new Ii([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Id=new Ii([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),j0=function(n,t){for(var e=new cn(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Dd(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Z0=j0(Fh,2),$0=Z0.b,Ld=Z0.r;$0[28]=258,Ld[258]=28;var J0=j0(Nh,0),ub=J0.b,q0=J0.r,kd=new cn(32768);for(De=0;De<32768;++De)vs=(De&43690)>>1|(De&21845)<<1,vs=(vs&52428)>>2|(vs&13107)<<2,vs=(vs&61680)>>4|(vs&3855)<<4,kd[De]=((vs&65280)>>8|(vs&255)<<8)>>1;var vs,De,Yn=function(n,t,e){for(var i=n.length,s=0,r=new cn(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new cn(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new cn(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[kd[u]>>l]=c}else for(a=new cn(i),s=0;s<i;++s)n[s]&&(a[s]=kd[o[n[s]-1]++]>>15-n[s]);return a},qs=new Ii(288);for(De=0;De<144;++De)qs[De]=8;var De;for(De=144;De<256;++De)qs[De]=9;var De;for(De=256;De<280;++De)qs[De]=7;var De;for(De=280;De<288;++De)qs[De]=8;var De,rl=new Ii(32);for(De=0;De<32;++De)rl[De]=5;var De,fb=Yn(qs,9,0),db=Yn(qs,9,1),pb=Yn(rl,5,0),mb=Yn(rl,5,1),Cd=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},kn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Rd=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Ud=function(n){return(n+7)/8|0},K0=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Ii(n.subarray(t,e))};var gb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],zn=function(n,t,e){var i=new Error(t||gb[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,zn),!e)throw i;return i},vb=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new Ii(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Ii(s*3));var c=function(Dt){var kt=e.length;if(Dt>kt){var Ct=new Ii(Math.max(kt*2,Dt));Ct.set(e),e=Ct}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,v=t.m,g=t.n,m=s*8;do{if(!d){h=kn(n,u,1);var _=kn(n,u+1,3);if(u+=3,_)if(_==1)d=db,p=mb,v=9,g=5;else if(_==2){var A=kn(n,u,31)+257,T=kn(n,u+10,15)+4,S=A+kn(n,u+5,31)+1;u+=14;for(var b=new Ii(S),M=new Ii(19),P=0;P<T;++P)M[Id[P]]=kn(n,u+P*3,7);u+=T*3;for(var U=Cd(M),k=(1<<U)-1,z=Yn(M,U,1),P=0;P<S;){var B=z[kn(n,u,k)];u+=B&15;var y=B>>4;if(y<16)b[P++]=y;else{var C=0,I=0;for(y==16?(I=3+kn(n,u,3),u+=2,C=b[P-1]):y==17?(I=3+kn(n,u,7),u+=3):y==18&&(I=11+kn(n,u,127),u+=7);I--;)b[P++]=C}}var L=b.subarray(0,A),N=b.subarray(A);v=Cd(L),g=Cd(N),d=Yn(L,v,1),p=Yn(N,g,1)}else zn(1);else{var y=Ud(u)+4,x=n[y-4]|n[y-3]<<8,w=y+x;if(w>s){l&&zn(0);break}a&&c(f+x),e.set(n.subarray(y,w),f),t.b=f+=x,t.p=u=w*8,t.f=h;continue}if(u>m){l&&zn(0);break}}a&&c(f+131072);for(var W=(1<<v)-1,$=(1<<g)-1,st=u;;st=u){var C=d[Rd(n,u)&W],et=C>>4;if(u+=C&15,u>m){l&&zn(0);break}if(C||zn(2),et<256)e[f++]=et;else if(et==256){st=u,d=null;break}else{var q=et-254;if(et>264){var P=et-257,Z=Fh[P];q=kn(n,u,(1<<Z)-1)+$0[P],u+=Z}var at=p[Rd(n,u)&$],V=at>>4;at||zn(3),u+=at&15;var N=ub[V];if(V>3){var Z=Nh[V];N+=Rd(n,u)&(1<<Z)-1,u+=Z}if(u>m){l&&zn(0);break}a&&c(f+131072);var vt=f+q;if(f<N){var yt=r-N,Mt=Math.min(N,vt);for(yt+f<0&&zn(3);f<Mt;++f)e[f]=i[yt+f]}for(;f<vt;++f)e[f]=e[f-N]}}t.l=d,t.p=st,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=p,t.n=g)}while(!h);return f!=e.length&&o?K0(e,0,f):e.subarray(0,f)},xs=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},nl=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},Pd=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var s=e.length,r=e.slice();if(!s)return{t:t1,l:0};if(s==1){var o=new Ii(e[0].s+1);return o[e[0].s]=1,{t:o,l:1}}e.sort(function(w,A){return w.f-A.f}),e.push({s:-1,f:25001});var a=e[0],l=e[1],c=0,h=1,u=2;for(e[0]={s:-1,f:a.f+l.f,l:a,r:l};h!=s-1;)a=e[e[c].f<e[u].f?c++:u++],l=e[c!=h&&e[c].f<e[u].f?c++:u++],e[h++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new cn(f+1),p=zd(e[h-1],d,0);if(p>t){var i=0,v=0,g=p-t,m=1<<g;for(r.sort(function(A,T){return d[T.s]-d[A.s]||A.f-T.f});i<s;++i){var _=r[i].s;if(d[_]>t)v+=m-(1<<p-d[_]),d[_]=t;else break}for(v>>=g;v>0;){var y=r[i].s;d[y]<t?v-=1<<t-d[y]++-1:++i}for(;i>=0&&v;--i){var x=r[i].s;d[x]==t&&(--d[x],++v)}p=t}return{t:new Ii(d),l:p}},zd=function(n,t,e){return n.s==-1?Math.max(zd(n.l,t,e+1),zd(n.r,t,e+1)):t[n.s]=e},X0=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new cn(++t),i=0,s=n[0],r=1,o=function(l){e[i++]=l},a=1;a<=t;++a)if(n[a]==s&&a!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:e.subarray(0,i),n:t}},sl=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},Q0=function(n,t,e){var i=e.length,s=Ud(t+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=e[r];return(s+4+i)*8},Y0=function(n,t,e,i,s,r,o,a,l,c,h){xs(t,h++,e),++s[256];for(var u=Pd(s,15),f=u.t,d=u.l,p=Pd(r,15),v=p.t,g=p.l,m=X0(f),_=m.c,y=m.n,x=X0(v),w=x.c,A=x.n,T=new cn(19),S=0;S<_.length;++S)++T[_[S]&31];for(var S=0;S<w.length;++S)++T[w[S]&31];for(var b=Pd(T,7),M=b.t,P=b.l,U=19;U>4&&!M[Id[U-1]];--U);var k=c+5<<3,z=sl(s,qs)+sl(r,rl)+o,B=sl(s,f)+sl(r,v)+o+14+3*U+sl(T,M)+2*T[16]+3*T[17]+7*T[18];if(l>=0&&k<=z&&k<=B)return Q0(t,h,n.subarray(l,l+c));var C,I,L,N;if(xs(t,h,1+(B<z)),h+=2,B<z){C=Yn(f,d,0),I=f,L=Yn(v,g,0),N=v;var W=Yn(M,P,0);xs(t,h,y-257),xs(t,h+5,A-1),xs(t,h+10,U-4),h+=14;for(var S=0;S<U;++S)xs(t,h+3*S,M[Id[S]]);h+=3*U;for(var $=[_,w],st=0;st<2;++st)for(var et=$[st],S=0;S<et.length;++S){var q=et[S]&31;xs(t,h,W[q]),h+=M[q],q>15&&(xs(t,h,et[S]>>5&127),h+=et[S]>>12)}}else C=fb,I=qs,L=pb,N=rl;for(var S=0;S<a;++S){var Z=i[S];if(Z>255){var q=Z>>18&31;nl(t,h,C[q+257]),h+=I[q+257],q>7&&(xs(t,h,Z>>23&31),h+=Fh[q]);var at=Z&31;nl(t,h,L[at]),h+=N[at],at>3&&(nl(t,h,Z>>5&8191),h+=Nh[at])}else nl(t,h,C[Z]),h+=I[Z]}return nl(t,h,C[256]),h+I[256]},xb=new Dd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),t1=new Ii(0),yb=function(n,t,e,i,s,r){var o=r.z||n.length,a=new Ii(i+o+5*(1+Math.ceil(o/7e3))+s),l=a.subarray(i,a.length-s),c=r.l,h=(r.r||0)&7;if(t){h&&(l[0]=r.r>>3);for(var u=xb[t-1],f=u>>13,d=u&8191,p=(1<<e)-1,v=r.p||new cn(32768),g=r.h||new cn(p+1),m=Math.ceil(e/3),_=2*m,y=function(O){return(n[O]^n[O+1]<<m^n[O+2]<<_)&p},x=new Dd(25e3),w=new cn(288),A=new cn(32),T=0,S=0,b=r.i||0,M=0,P=r.w||0,U=0;b+2<o;++b){var k=y(b),z=b&32767,B=g[k];if(v[z]=B,g[k]=z,P<=b){var C=o-b;if((T>7e3||M>24576)&&(C>423||!c)){h=Y0(n,l,0,x,w,A,S,M,U,b-U,h),M=T=S=0,U=b;for(var I=0;I<286;++I)w[I]=0;for(var I=0;I<30;++I)A[I]=0}var L=2,N=0,W=d,$=z-B&32767;if(C>2&&k==y(b-$))for(var st=Math.min(f,C)-1,et=Math.min(32767,b),q=Math.min(258,C);$<=et&&--W&&z!=B;){if(n[b+L]==n[b+L-$]){for(var Z=0;Z<q&&n[b+Z]==n[b+Z-$];++Z);if(Z>L){if(L=Z,N=$,Z>st)break;for(var at=Math.min($,Z-2),V=0,I=0;I<at;++I){var vt=b-$+I&32767,yt=v[vt],Mt=vt-yt&32767;Mt>V&&(V=Mt,B=vt)}}}z=B,B=v[z],$+=z-B&32767}if(N){x[M++]=268435456|Ld[L]<<18|q0[N];var Dt=Ld[L]&31,kt=q0[N]&31;S+=Fh[Dt]+Nh[kt],++w[257+Dt],++A[kt],P=b+L,++T}else x[M++]=n[b],++w[n[b]]}}for(b=Math.max(b,P);b<o;++b)x[M++]=n[b],++w[n[b]];h=Y0(n,l,c,x,w,A,S,M,U,b-U,h),c||(r.r=h&7|l[h/8|0]<<3,h-=7,r.h=g,r.p=v,r.i=b,r.w=P)}else{for(var b=r.w||0;b<o+c;b+=65535){var Ct=b+65535;Ct>=o&&(l[h/8|0]=c,Ct=o),h=Q0(l,h+1,n.subarray(b,Ct))}r.i=o}return K0(a,0,i+Ud(h)+s)};var e1=function(){var n=1,t=0;return{p:function(e){for(var i=n,s=t,r=e.length|0,o=0;o!=r;){for(var a=Math.min(o+2655,r);o<a;++o)s+=i+=e[o];i=(i&65535)+15*(i>>16),s=(s&65535)+15*(s>>16)}n=i,t=s},d:function(){return n%=65521,t%=65521,(n&255)<<24|(n&65280)<<8|(t&255)<<8|t>>8}}},_b=function(n,t,e,i,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new Ii(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return yb(n,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,s)};var i1=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8};var bb=function(n,t){var e=t.level,i=e==0?0:e<6?1:e==9?3:2;if(n[0]=120,n[1]=i<<6|(t.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,t.dictionary){var s=e1();s.p(t.dictionary),i1(n,2,s.d())}},wb=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&zn(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&zn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Fd(n,t){t||(t={});var e=e1();e.p(n);var i=_b(n,t,t.dictionary?6:2,4);return bb(i,t),i1(i,i.length-4,e.d()),i}function Bh(n,t){return vb(n.subarray(wb(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Mb=typeof TextDecoder<"u"&&new TextDecoder,Sb=0;try{Mb.decode(t1,{stream:!0}),Sb=1}catch{}var Ht=Math.PI,Kt=2*Ht,ni=Ht/180,dt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),At=(n,t,e)=>n+(t-n)*e,ee=(n,t,e,i)=>At(n,t,1-Math.exp(-e*i));function H(n,t,e){let i=dt((e-n)/(t-n));return i*i*(3-2*i)}function We(n){return Math.atan2(Math.sin(n),Math.cos(n))}function le(n){return()=>(n=Math.imul(1664525,n)+1013904223|0,(n>>>0)/4294967296)}function Dn(n,t=!0){let e=window.fieldAssets[n];if(!e)throw Error(`${ot("缺少资源")} `+n);return delete window.fieldAssets[n],t?Bh(e):e}function ol(n){let t=new DataView(n.buffer,n.byteOffset),e=t.getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+e))),([s,r],o=Float32Array)=>new o(n.buffer,n.byteOffset+4+e+s,r)]}var j=(n=0,t=0,e=0)=>new K(n,t,e),_t=n=>({value:n});var iT=j(0,1,0),nT=j(1,0,0),sT=j(0,0,1);var Pe=`
uniform float tTime;
uniform vec3 sun, sunlight, skylight, horizon, zenith, haze, fill;
uniform float night, amber, sunLux, exposure;
float sat(float a){return clamp(a,0.,1.);}
float cube(float x){return x*x*x;}
float p5(float a){return (a*a)*(a*a)*a;}
float hash12(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float hash13(vec3 p3){p3=fract(p3*.1031);p3+=dot(p3,p3.zyx+31.32);return fract((p3.x+p3.y)*p3.z);}
float valueN(vec2 x){
    vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+1.),f.x),f.y);
}
// The source is a scan of moss on planks. Sample only the growth
// between the plank joints, alternating orientation to obscure repeats.
vec3 mossPatch(sampler2D source,vec2 st){
    vec2 a=mat2(.83,.556,-.556,.83)*st;
    vec2 b=mat2(-.354,.935,-.935,-.354)*st;
    a.x+=.057*sin(a.y*8.41+a.x*3.64);
    b.x+=.039*cos(b.y*9.31+b.x*4.13);
    a.x=.352+.235*abs(fract(2.16*a.x+.242)*2.-1.);
    b.x=.151+.151*abs(fract(3.34*b.x)*2.-1.);
    vec3 m=texture2D(source,a).rgb,g=texture2D(source,b).rgb;
    return mix(m,g,.426+.215*sin(st.x*7.15+st.y*4.9));
}
vec3 film(vec3 x){
    x=max(vec3(0.),x*exposure);
    vec3 lo=x*(1.66*x+.12)/(x*(1.48*x+.46)+.172);
    float l=dot(lo,vec3(.215,.714,.071));
    lo=mix(vec3(l),lo,1.032);
    return max(vec3(0.),1.055*pow(max(vec3(.0001),lo),vec3(.454545))-.055);
}
float grain(){return (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.006;}
vec3 air(float h, float d,vec3 v) {
    float low=exp(-max(0.,h)*.00232);
    float tau=d*(.00031+low*.000276);
    float forward=pow(sat(dot(v,sun)),6.);
    return mix(haze,horizon,sat(.47*low+.39*forward))*(1.+forward*(.32+1.62*amber)*sunLux);
}
`;function n1(){let n={tTime:_t(0),sun:_t(j()),sunlight:_t(j()),skylight:_t(j()),horizon:_t(j()),zenith:_t(j()),haze:_t(j()),fill:_t(j()),amber:_t(1),night:_t(0),sunLux:_t(1),exposure:_t(1)},t=[[[-.095,.104,-1],[1,.708,.421],[.297,.439,.605],[1.257,.892,.584],[.057,.235,.391],[.273,.437,.493],[.217,.185,.133],.96,0,1.117,1.029],[[-.372,.56,-1],[1,.902,.745],[.424,.592,.799],[.922,1.24,1.38],[.025,.184,.526],[.364,.634,.865],[.223,.202,.171],.04,0,1.21,.984],[[-.065,.055,-1],[1,.548,.223],[.226,.314,.447],[1.41,.673,.317],[.081,.146,.298],[.294,.271,.259],[.221,.149,.096],1.12,0,1.347,1.02],[[-.174,.217,-1],[.535,.775,1],[.115,.19,.362],[.217,.307,.55],[.008,.023,.084],[.11,.203,.35],[.06,.073,.131],.01,1,.52,.88]],e=t[0].flat(),i=["sun","sunlight","skylight","horizon","zenith","haze","fill"],s=-1,r=0,o=e;return{u:n,set(a,l=1,c=!1){if(a!==s&&(s=a,o=t[a].flat(),r=0),r>3.3&&!c)return;let h=c?1:1-Math.exp(-l*4.9);r+=l;for(let u=0;u<e.length;u++)e[u]=At(e[u],o[u],h);for(let u=0;u<i.length;u++)n[i[u]].value.fromArray(e,u*3);n.sun.value.normalize(),n.amber.value=e[21],n.night.value=e[22],n.sunLux.value=e[23],n.exposure.value=e[24]}}}var{sin:Oh,cos:s1,hypot:hT,exp:uT,abs:Tb,max:fT,min:dT}=Math;function Vh(n,t,e,i=!1){let s=n.attributes.position.array,r=new Int16Array(s.length/3*4),o=l=>Math.round(dt(l,-1,1)*32767),a=0;for(let[l,c,h,,,u]of t){let f=c*h;if(!(i?[1,2,4,5,15,16,17,18].includes(u):[1,2,8,9,10].includes(u))){a+=l*f;continue}for(let p=0;p<l;p++,a+=f){let v=a*3,g=v+(c-1)*h*3,m=(h-1)*3,_=(s[g]+s[g+m]-s[v]-s[v+m])*e,y=(s[g+1]+s[g+m+1]-s[v+1]-s[v+m+1])*e,x=(s[g+2]+s[g+m+2]-s[v+2]-s[v+m+2])*e,w=o(_),A=o(i?-x:y),T=o(i?y:x),S=Math.imul(Math.round(s[v]*e*7901),73856093)^Math.imul(Math.round(s[v+1]*e*7901),19349663)^Math.imul(Math.round(s[v+2]*e*7901),83492791);S=Math.imul(S^S>>>16,73244475);let b=((S^S>>>15)&65535)-32768;for(let M=a*4,P=M+4*f;M<P;M+=4)r[M]=w,r[M+1]=A,r[M+2]=T,r[M+3]=b}}if(a*3!==s.length)throw new Error("Invalid vane layout");n.setAttribute("quill",new ce(r,4,!0))}var Xs=class{constructor(t){this.u={loft:_t(new me),slip:_t(new me)},this.seed=t,this.t=-1,this.x=[0,0,0,0],this.v=[0,0,0,0],this.prevYaw=0}step(t,e,i,s){if(this.t===t)return;let r=this.t<0||this.t>t||t-this.t>.32,o=r?1/60:dt(t-this.t,1e-4,.085);this.t=t;let a=t+this.seed,l=s?.open||0,c=s?.yaw||0,h=s?.bank||0,u=r?0:dt(We(e-this.prevHead)/o,-6,6),f=r?0:dt(We(c-this.prevYaw)/o,-5,5),d=r?0:dt((i-this.prevWing)/o,-35,35),p=r?0:dt((l-this.prevAir)/o,-4,4);this.prevYaw=c,this.prevHead=e,this.prevWing=i,this.prevAir=l;let v=s?.center,g=(v?.x||0)*.62+(v?.z||0)*.35,m=.52+.48*Oh(t*2.79+this.seed+.31*Oh(.92*a)),_=H(-.8,1.22,Oh(t*1.09+g)+.416*Oh(t*2.71+g*.4)),y=a%8.71,w=H(.06,.4,y)*(1-H(.52,1.54,y))*(.77+.23*s1(17.16*y)),A=[dt((.054+.082*m+.113*_+.641*w)*(1-.71*l)+Tb(p)*.081+.246*(s?.crouch||0)+.225*(s?.flare||0),0,1),dt(.1*_*s1(g+t*2.38)-u*.31-f*.142-h*.218,-1,1),dt(-d*.044*l+p*.034,-1,1),dt(.13*f-h*.51+.31*p,-1,1)],T=[15.4,22,47.1,18.8],S=[.441,.517,.451,.518],b=Math.ceil(o*155),M=o/b;for(let P=0;P<4;P++){if(r){this.x[P]=A[P],this.v[P]=0;continue}let U=T[P];for(let k=0;k<b;k++)this.v[P]+=M*(U*U*(A[P]-this.x[P])-2*S[P]*U*this.v[P]),this.x[P]+=this.v[P]*M}this.u.loft.value.set(this.x[0],this.x[1],this.x[2],this.x[3]),this.u.slip.value.set(l,m,w*(1-l),_)}},Gh=`
 attribute vec4 quill;
 uniform vec4 loft,slip;
 // Shared anatomical frame in metres (+Y tailwards, +Z up).
 void bendFeather(inout vec3 p,inout vec3 n,vec2 uv,float face,float hair,float wing,float crest){
    vec3 axis=quill.xyz*.5;
    float L=max(.00009,length(axis));
    vec3 tangent=axis/L;
    float v=uv.y,u=uv.x*2.-1.,signum=quill.w;
    vec3 root=p-axis*v;
    float air=slip.x;
    float longVane=smoothstep(.044,.129,L);
    float phase=dot(root,vec3(22.,41.,52.))+.552*signum;
    float wave=sin(phase+4.06*tTime-.719*v);
    float tremor=sin(3.31*signum+phase*.677+tTime*(7.43+1.36*signum)-v);
    float scuff=sin(phase*.83+13.95*tTime)*slip.z;
    float ruffle=loft.x*(.87+.18*wave+.18*signum)+.157*scuff;
    float lift=.38*ruffle+.026*wave+(.011+.017*slip.w)*tremor;
    lift+=.058*hair+.023*crest+.019;
    lift*=mix(1.,.287,longVane)*mix(1.,.54,air)*(1.+.26*hair);
    float lag=loft.y*(.08+.217*face+.243*crest)+.021*wave+.05*slip.w;
    float torsion=(.033*wave+.044*tremor+.18*ruffle)*u;
    float drag=(.041+.156*air)*(.33+.67*abs(n.y))+.12*scuff;
    vec3 normalAxis=n-tangent*dot(n,tangent);
    vec3 sideways=cross(tangent,n);
    vec3 delta=normalAxis*lift+sideways*(lag+.41*torsion)+vec3(lag*.41,drag,-.019);
    delta*=mix(1.,.29,longVane);
    delta-=tangent*dot(tangent,delta);
    float span=mix(1.,.49,longVane);
    float at=v*v*(1.18-.18*v);
    float bend=dot(delta,delta);
    p+=L*span*at*(delta-.55*at*bend*tangent);
    n=normalize(n-tangent*(dot(n,delta)*span*v*(2.36-.54*v))+.16*torsion*sideways);
    if(wing>.0){
       float w=clamp(abs(p.x)*1.76,.0,1.);
       float torsion=(.049*loft.z+.0036*tremor+.022*loft.w*sign(p.x));
       float twist=at*(.009*wave+.026*signum+.126*loft.z)*longVane;
       p.z+=L*(twist+torsion*at*u)*wing;
       n=normalize(n-2.*tangent*twist*n.z-sideways*(torsion*v));
    }
 }
`;var Hh=`
vec3 forestLight(vec3 R,vec3 V,vec3 key,float fresnel,float openSky){
  float altitude=R.y+(valueN(R.xz*6.2+R.y*1.74)-.55)*.38;
  float cloud=smoothstep(-.093,.71,altitude);
  float fine=1.-smoothstep(.018,.136,length(fwidth(R)));
  float tree=valueN(R.zx*9.71+R.y*5.37)+.31*valueN(R.xy*24.7+R.z*16.);
  float opening=mix(.63,smoothstep(.38,.86,tree),fine);
  vec3 sky=mix(horizon,mix(skylight,zenith,.24),smoothstep(-.093,.989,R.y));
  vec3 leaves=mix(vec3(.019,.022,.016),fill*.498,smoothstep(-.46,.28,altitude));
  vec3 reflected=mix(leaves,sky,cloud*(.287+.713*opening));
  // A broad break in the canopy and its brighter core. Foreshortening
  // follows the normal of the curved eye, with a softened pixel footprint.
  vec3 top=normalize(V*.951+key*.424+vec3(-.267,.541,.187));
  vec3 across=normalize(cross(top,vec3(.01,1.,.11)));
  vec3 up=cross(across,top);
  vec2 glint=vec2(dot(across,R),dot(up,R));
  vec2 ellipse=glint*vec2(6.71,9.652);
  float radius=dot(ellipse,ellipse);
  float high=step(.747,dot(top,R));
  float broad=exp(-radius*.65)*high;
  float point=pow(sat(dot(R,sun)),473.);
  float strength=(.523+.477*openSky)*sunLux;
  return reflected*(.051+.161*fresnel)
       +sunlight*strength*(point*1.33+.043*pow(sat(dot(R,key)),82.))
       +vec3(1.,.982,.921)*strength*high*(.244*broad+exp(-radius*2.11)*1.646)*(.62+.38*opening);
}
`;var Wh=`
 uniform vec4 occupants[16];
 vec3 woodFinish(vec3 p,vec3 N0,vec3 look,float shade,float fuzz){
   vec2 uv=vec2(p.z*1.38-p.x*.31+p.y*1.21,p.x*.78+p.y*.078);
   vec3 bark=texture2D(tbark,uv).rgb;
   vec3 lichens=mossPatch(tmoss,uv*1.58);
   vec3 detail=texture2D(tnormalBark,uv).rgb*2.-1.;
   float breakUp=texture(density3,p*.451).r;
   float freckle=texture(density3,p*2.57).r;
   vec3 n=normalize(N0+vec3(detail.y,detail.x*.73,detail.x*.6)*.536);
   float patchiness=breakUp*.71+freckle*.29+n.y*.242;
   float velour=smoothstep(.58,.88,patchiness)+fuzz*.196;
   vec3 knots=texture2D(tbark,uv*2.435+vec2(.391,.0451)).rgb;
   bark=mix(bark,knots,.29)*(.595+.388*breakUp);
   vec3 c=mix(bark*vec3(.779,.709,.654),lichens*vec3(.533,.616,.433),sat(velour));
   float sunlit=sunMask(p,1.);
   float bounce=max(.0,dot(n,normalize(vec3(-.66,.49,.54))));
   float silver=pow(sat(dot(reflect(-sun,n),look)),31.);
   vec3 indirect=skylight*(.57+.24*n.y)+fill*vec3(.62,.54,.32);
   vec3 direct=sunlight*sunLux*(sunlit*(.13+sat(dot(n,sun)))*1.19+.638*bounce+.068);
   vec3 color=c*c*(indirect+direct)*(.81+.52*freckle);
   color*=mix(.39,1.,shade);
   color+=vec3(.253,.286,.184)*.016;
   color+=sunlight*sunlit*sunLux*silver*.106;
   float cover=0.;
   for(int i=0;i<16;i++){
     vec4 b=occupants[i];if(b.w<.001)continue;
     vec3 o=p-b.xyz;
     cover=max(cover,1.-smoothstep(.081,1.,dot(o,o)/(b.w*b.w)));
   }
   return film(color*(1.-.582*cover));
 }
`;var{min:Ab,max:r1,cos:ko,sin:zo,abs:o1}=Math;function ci(n,t){if(n*n+t*t<92)return 0;let e=n+1.72*zo(.236*t+.078*n)+.73*zo(.566*t-.361*n)+.22*ko(.889*n+t),i=t+1.24*ko(.277*n-.181*t)+.72*ko(.594*n+.327*t)+.32*zo(.94*t+.27*n),s=(e-18.6+.18*(i-28))*.0554,r=(i-28)*.0499,o=(e+20.9+.21*(i+38.3))*.061,a=(i+38.3)*.058,l=Ab(s*s+r*r,o*o+a*a),h=(1-H(.19,1.27,l))*H(9,16,Math.hypot(n,t)),u=r1(o1(n),o1(t));if(u>32){let f=.44*zo(.079*e+.067*i+1.85)+.39*ko(.105*i-.059*e)+.17*ko(.163*e+.091*i);h=r1(h,H(.368,.837,f)*H(32,61,u))}return h}function Do(n,t){let e=ci(n,t),i=zo(n*257.441+t*993.78)*35311.357;return e<.081||i-Math.floor(i)>=H(.08,.768,e)}function Ys(n,t){let e=ci(n,t);return e<.32||(.53*zo(18.87*n+4.111*t)+.47*ko(13.16*t-2.33*n))*.5+.5>H(.328,.976,e)}var{sin:Bt,cos:Ee,abs:Zn,hypot:Eb,min:Nd,max:Od}=Math,Uo=n=>H(3.8,17.9,n);function Cb(n){let t=-2.46-1.79*Bt(n*.315)+.34*Bt(n*.707)+H(-7,-13,n)*H(-23,-16,n)*1.44+H(13,35,Zn(n))*(4.84*Bt(n*.074)+1.267*Ee(n*.199));if(n<=3.8)return t;let e=-1.43-4.77*Ee(.071*(n-8.3))+3.64*Bt(.108*(n-10.5))+.96*Bt(.163*n+4.3)+1.17*Bt(.041*n)+H(24,55,n)*(-11.96*Ee((n-49)*.076)-4.91*Bt((n-41)*.042));return At(t,e,H(3.8,16.9,n))}function Rb(n){let t=1.778+.143*Bt(n*.639-.9)+.213*Ee(n*.39-.4)+.549*H(3.06,.31,Zn(n+9.54))+.223*Bt(n*.182);return n<=3.8?t+H(23,57,-n)*(.976+.62*Ee(.153*n)):At(t,7.41+1.814*Bt(n*.085-.36)+.889*Ee(n*.159+.61)+.376*Bt(.411*n),Uo(n))}function a1(n){let t=n/36.4+.056,e=Math.floor(t);return 1.42*(e+H(.844,.888,t-e))}var Nt=n=>-.169-.0076*n-.022*Bt(n*.21)+.242*H(-4.3,-5.71,n)+.633*H(-6.96,-7.83,n)+2.738*H(-11.372,-12.495,n)+.717*H(-16.2,-18.13,n)-.374*H(4.9,8.46,n)+a1(-Nd(n,9.45))+a1(10.32-Nd(n,9.45)),qh=142,{floor:Xh,round:f1}=Math,jn=n=>{let t=Bt(n*47.197+1.362)*13187.814;return t-Xh(t)},l1=new Array(512);function Vd(n){let t=n&511,e=l1[t];if(e&&e.i===n)return e;let i=jn(n*13+5),s=jn(n*13+8),r=jn(n*13+3),o=jn(n*13+11),a=223+78*s,l=455+136*r;return l1[t]={i:n,a:i,b:s,c:r,d:o,period:a,span:l,p:n*17.23,mean:n*qh+(i-.5)*17,size:2.22+4.6*i,weight:.78+.48*s,begin:n?a*r:43,gate:n?n===-1?-287:l*(o-.5):69,duration:186+53*i}}function Bd(n,t,e=Vd(t)){return t?e.mean+15.83*Bt(n*(.0204+.0096*e.c)+e.p+2.8*Bt(n*.0057+e.a))+10.314*Ee(.0491*n+e.p*.71+.973*Bt(.024*n+e.p))+4.22*Bt((.103+.032*e.b)*n-e.p*1.018)+1.48*Ee(n*.197+e.p*.271)+.633*Bt(.312*n-e.p*.813):Cb(n)}function d1(n,t,e=Vd(t)){return t?Od(1.39,e.size+1.542*Ee(.057*n+e.p*1.26)+1.103*Bt(n*.124+e.p)+.316*Bt(n*.361+e.p*.594)+.158*Ee(n*.52+e.p)+2.326*H(.447,.973,Bt(.023*n+e.c*19))):Rb(n)}var Ie=(n,t=0)=>Bd(n,t),je=(n,t=0)=>d1(n,t),c1=new Array(8192),Gd=(n,t,e)=>{let i=Od(0,e-Zn(n-t));return Nd(n,t)-i*i/(4*e)};function Hd(n,t){let e=f1(n*57.48)+Math.imul(t,2654435761)&8191,i=c1[e];if(i&&i.z===n&&i.i===t)return i;let s=Vd(t),r=Bd(n,t,s),o=d1(n,t,s),a={cx:r,bw:o,i:t,type:0},l=[a],c=c1[e]={z:n,i:t,streams:l,main:a,spill:null},h=Xh((n-s.begin)/s.period),u=t*721+h*13,f=(n-s.begin-h*s.period)/s.period,d=!t&&h===-1?1-88/s.period:.591+.228*jn(u+7);if(f<d){let g=f/d,m=t===0&&h===0||jn(u+3)<.454,_=jn(u+2)<.5?1:-1,y=m?Bt(Math.PI*g)**1.52:1-H(.057,.938,g),x=(20.74+27.6*jn(u+4)+4.96*Bt(.134*n+s.p)+1.18*Bt(.29*n+s.p))*y,w=r+_*x,A=(1.15+1.14*jn(u+9)+.38*Ee(n*.133+s.p)+.189*Bt(.247*n))*(m?1.19:.96),T=H(0,m?.074:.213,g)*H(1,.932,g);l.push({cx:w,bw:A-37*(1-T),i:t,type:m?1:2})}let p=Xh((n-s.gate)/s.span),v=(n-s.gate-p*s.span)/s.duration;if(v>=0&&v<1){let g=jn(t*503+p+91),_=g>.54?1-v:v,y=H(.012,.988,_),x=Bt(Math.PI*v)**2,w=At(r,Bd(n,t+1),y)+x*(8.34*Bt(n*.083+s.p)+3.51*Ee(n*.15+s.p)+1.31*Bt(.283*n)),A=1.96+1.83*g+.79*Bt(n*.097+s.p)+.33*Ee(.286*n)+.527*x,T=H(0,.044,v)*H(1,.956,v);c.spill={cx:w,bw:A-37*(1-T),i:t,type:3}}return c}function p1(n,t){let e=al(t),i=f1(n/qh);if(e.system?.i===i)return e.system;let s=[];for(let r=i-1;r<=i+1;r++){let o=Hd(t,r);for(let a of o.streams)s.push(a);r<=i&&o.spill&&s.push(o.spill)}return e.system={i,list:s}}function Fr(n,t,e,i=0){let s=[];for(let r=Xh((t-i-102)/qh);r<=Math.ceil((e+i+102)/qh);r++){let o=Hd(n,r);for(let l of o.streams)l.bw+i>0&&l.cx+l.bw+i>=t&&l.cx-l.bw-i<=e&&s.push(l);let a=o.spill;a&&a.bw+i>0&&a.cx+a.bw+i>=t&&a.cx-a.bw-i<=e&&s.push(a)}return s}function hi(n,t,e=!1){let i=1/0,s,r=p1(n,t).list;for(let o of r){if(o.bw<.01||e&&o.type)continue;let a=Zn(n-o.cx)-o.bw;a<i&&(i=a,s=o)}return s}function Li(n,t){let e=Hd(t,n.i),i=n.type===3?e.spill:e.streams[n.type?1:0];return i&&i.bw>.02?i:hi(n.cx,t,!0)}function m1(n,t){let e=p1(n,t).list,i=1e6;for(let s=0;s<e.length;s++){let r=e[s];if(r.i===0&&!r.type)continue;let o=Zn(n-r.cx)-r.bw;o<i+.56&&(i=Gd(i,o,.56))}return i}function he(n,t){let e=al(t),i=Zn(n-e.cx)-e.bw;return Gd(i,m1(n,t),.56)}var ki=(n,t,e=.26)=>Eb(It(n+e,t)-It(n-e,t),It(n,t+e)-It(n,t-e))/(e*2),h1=new Array(8192);function al(n){let t=Math.round(n*57.48)&8191,e=h1[t];if(e&&e.z===n)return e;let i=Ie(n),s=je(n),r=Nt(n),o=Uo(n),a=Bt(n*.093+.38),l=.35+.65*H(-.94,.87,Bt(-.092*n+.429)+.446*Ee(.203*n-.173)),c=Bt(n*.317+.75*Bt(.134*n)),h=.93+.66*Bt(.244*n+.7)+.425*Bt(.876*n+1.15),u=H(7.2,2.19,Zn(n)),f=1.287+h+1.07*(1-l)+.43*c+u*1.98+o*(1.49+1.18*a),d=1.683+.727*Ee(.246*n-.18)+.382*Ee(.953*n)+.69*(1-l)-.54*c+u*1.67+o*(1.93-1.49*a),p=1-.87*H(.59,.98,Bt(.121*n-2.84)+.22*Bt(.3*n-.54)),v=1-.91*H(.63,.98,Ee(.183*n-2.774)+.166*Bt(.323*n)),g=(2.79+2.309*l+.942*Bt(n*.364-1.13))*p,m=(1.812+2.18*l+1.63*Ee(n*.282-.35))*v,_=2.628+2.848*l+1.01*Bt(.357*n+.5)+.772*Ee(.78*n),y=.747*Bt(.379*n)+.318*Bt(1.149*n);return h1[t]={cx:i,bw:s,h:r,z:n,left:f,right:d,wide:o,upper:_+o*(1.61+1.09*Ee(n*.19)),oblique:y,riseA:g*(1-o*a*.61),riseB:m*(1+o*a*.62),ravine:l}}function It(n,t){let e=al(t),i=n-e.cx,s=Zn(i)-e.bw,r=e.h,o=m1(n,t);if(o>=25)return u1(n,t,e,i,s);let a=Bt(.542*n+.421*t)+.549*Ee(.874*n-.68*t)+.242*Bt(1.79*n+1.11*t),l=.022*Bt(1.482*n-1.421*t)*Bt(2.14*t)+.017*Ee(n*3.32+t*.932)+.012*Bt(5.27*t+4.78*n),c=r-.051+.197*o+.031*Bt(3.03*t+1.2*n)+l,h=c;if(o<0){let d=.391+.442*H(.61,4.1,-o)+.057*a+.035*Bt(1.711*n+t*1.926);h=At(c,r-d+l,H(-.012,-1.048,o))}else{let d=Bt(.141*n+.0761*t+1.27*Ee(n*.083-t*.044)),p=H(-.684,.873,Bt(n*.0833-t*.112+.61*Ee(.217*t))),v=o+.212*a-(2.79+1.28*d+.57*Bt(.334*n+.214*t)),g=r+.247+.124*o+.108*a+l+(1.33+2.461*p)*H(0,3.82-1.96*p,v)+(1.21+3.827*p)*H(2.34,9.73-2.63*p,v+.374*a);h=At(c,g,H(.029,1.517,o))}if(o<.3&&s>3.4)return h;let u=u1(n,t,e,i,s),f=Gd(u,h,.058+.391*H(1.4,8,o));return At(f,u,H(8.7,25,o))}function u1(n,t,e,i,s){let r=e.h,o=.024*Bt(1.482*n-1.421*t)*Bt(2.14*t)+.018*Ee(n*3.32+t*.932)+.013*Bt(5.27*t+4.78*n),a=.038*Bt(2.71*t+2.47*n)+.037*Ee(4.31*n-t*2.119)+o,l=r-.052+.193*s+.036*Bt(3.03*t+1.2*n)+o*.9;if(s<-.93){if(!e.wide)return r-.432+a;let u=i/e.bw+.31*Bt(.101*t-.59),f=H(.93,4,-s)*(1-.54*H(.1,.78,Zn(u))),d=H(1,2.74,-s)*H(.453,.938,Bt(t*.221+n*.109))*H(.435,.827,Zn(u));return r-.432+a+e.wide*(-.631*f+.309*d)}let c=l;if(s<.03&&(c=At(l,r-.432+a,H(-.012,-.93,s))),s>.018){let u=.54*Bt(n*.772+t*.273)+.246*Bt(n*1.03-t*1.56)+.154*Ee(.64*n+t*2.92)+.074*Bt(n*3.91-t*1.39),f=Bt(.722*n+.439*t)*Ee(.482*t-.217*n)+.228*Bt(n*1.578+t*.843),d=i>0,p=d?e.right:e.left,v=d?e.riseB:e.riseA,g=s-p+.388*u,m=r+.303+.112*s+.162*u+.084*f+o;m+=v*H(0,2.39-e.ravine*.963+.36*Bt(.47*t+n*.149),g),m+=e.upper*H(2.71+e.oblique,7.453+e.oblique-1.544*e.ravine,g+u*.637);let _=H(8.53,24.53,s),y=6.39+3.54*Bt(.078*n+.054*t+Bt(.131*t)*.546)+2.72*Ee(.121*n-.096*t)+1.73*Ee(.243*t+.15*n)+.847*Bt(.423*n-.24*t),x=Bt(.0621*n-.1236*t+.351*Bt(n*.215)+.226*Ee(t*.237)),w=Bt(n*.046+t*.033+Bt(t*.083)*.647)+.46*Ee(.073*n-.059*t)+.218*Bt(.108*t+.142*n),A=(8.61+3.297*Bt(.031*t-.035*n))*H(-.632,1.236,w),T=r+Od(1.1,y+5.21*H(.187,.893,x)+1.772*H(.01,.88,-x))+A+H(20,47,s)*(5.07+4.776*Ee(.051*n-.068*t))+.347*f+.221*u+o;c=At(l,At(m,T,_),H(.018,1.481,s));let S=ci(n,t);if(S>.001){let b=Bt(.269*n+.141*t+.33)+.38*Ee(.455*t-.228*n)+.152*Bt(.633*n+.31*t),M=.506+.41*Bt(.145*t+.06*n),P=r+.176+.115*s+H(.76,5.24,s)*(.491+.531*b)+.054*u+.69*o;P+=H(4.4,20.3,s)*(1.99+1.84*M),P=At(P,T-2.59-1.89*M+.447*b,H(15.2,35,s));let U=S*(1.64-.64*S);c=At(c,P,U*H(.091,1.33,s))}}let h=n*n+t*t;return h<4.84&&(c=At(-.012+.011*Bt(n*3.13+t*1.66),c,H(.724,2.2,Math.sqrt(h)))),c}async function g1(){let n={},t=["bark","normalBark","soil","normalSoil","stones","normalStones","rock","normalRock","fern","fernAlpha","fernNormal","litter","moss","granite","graniteN","cliff","cliffN","cliffARM","talus","talusN","talusARM"];for(let r of["plants","fronds","cushion"])t.push(r,r+"N",r+"A");let e=new Xa;await Promise.all(t.map(async r=>{let o=URL.createObjectURL(new Blob([Dn(r,!1)],{type:"image/jpeg"})),a=await e.loadAsync(o);URL.revokeObjectURL(o),a.flipY=!["fern","plants","fronds","cushion","cliff","talus"].some(l=>r.startsWith(l)),a.wrapS=a.wrapT=xr,a.anisotropy=r.startsWith("normal")?2:4,n["t"+r]=_t(a)}));let i=new Mo(Dn("volume",!1),72,72,72);i.format=Ws,i.type=Yi,i.magFilter=i.minFilter=Vi,i.unpackAlignment=1,i.wrapS=i.wrapT=i.wrapR=xr,i.needsUpdate=!0,n.density3=_t(i);let s=r=>{let o=window.fieldMaterials[r],a=Dn(r+"File",!1),l=c=>{let h=o.accessors[c],u=o.bufferViews[h.bufferView],f=h.count*{VEC3:3,VEC2:2,SCALAR:1}[h.type];return new(h.componentType===5126?Float32Array:Uint16Array)(a.buffer,a.byteOffset+(u.byteOffset||0)+(h.byteOffset||0),f)};return o.meshes.map((c,h)=>{let u=c.primitives[0],f=u.attributes;return{p:l(f.POSITION),n:l(f.NORMAL),uv:l(f.TEXCOORD_0),idx:l(u.indices),lods:o.lods?.[h].map(([d,p])=>new Uint16Array(a.buffer,a.byteOffset+o.detailByte+2*d,p))}})};return{u:n,cliff:s("cliff"),talus:s("talus"),ferns:s("fern"),plants:s("plants"),cushion:s("cushion")}}var wi=`
float hermite(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float broad(float z){return hermite(3.8,17.9,z);}
float channel(float z){
 float creek=-2.46-1.79*sin(z*.315)+.34*sin(z*.707)+hermite(-7.,-13.,z)*hermite(-23.,-16.,z)*1.44+hermite(13.,35.,abs(z))*(4.84*sin(z*.074)+1.267*cos(z*.199));
 float river=-1.43-4.77*cos(.071*(z-8.3))+3.64*sin(.108*(z-10.5))+.96*sin(.163*z+4.3)+1.17*sin(.041*z)
   +hermite(24.,55.,z)*(-11.96*cos((z-49.)*.076)-4.91*sin((z-41.)*.042));
 return mix(creek,river,hermite(3.8,16.9,z));
}
float widthAt(float z){
 float r=1.778+.143*sin(z*.639-.9)+.213*cos(z*.39-.4)+.549*hermite(3.06,.31,abs(z+9.54))+.223*sin(z*.182);
 return mix(r+hermite(23.,57.,-z)*(.976+.62*cos(.153*z)),7.41+1.814*sin(z*.085-.36)+.889*cos(z*.159+.61)+.376*sin(.411*z),broad(z));
}
float ledge(float y){float s=y/36.4+.056;return 1.42*(floor(s)+hermite(.844,.888,fract(s)));}
float level(float z){return -.169-.0076*z-.022*sin(z*.21)+.242*hermite(-4.3,-5.71,z)+.633*hermite(-6.96,-7.83,z)
 +2.738*hermite(-11.372,-12.495,z)+.717*hermite(-16.2,-18.13,z)-.374*hermite(4.9,8.46,z)+ledge(-min(z,9.45))+ledge(10.32-min(z,9.45));}
float bank(vec3 p){return abs(p.x-channel(p.z))-widthAt(p.z);}
`;var Wd=`
float canopyLight(vec3 pt){
 vec2 q=pt.xz-pt.y*sun.xz/max(.18,sun.y);
 vec3 st=vec3(q*.126, .562+tTime*.00132);
 float canopyMask=texture(density3,st*.73).x;
 float fret=texture(density3,st*2.44+vec3(.74,tTime*.0018,.3)).r;
 float fine=texture(density3,st*5.6).r;
 float signet=smoothstep(.32,.793,.52*canopyMask+.316*fret+.165*fine);
 vec2 d=q-vec2(-.84,-3.3),v=q-vec2(-1.22,-6.73);
 float pool=exp(-dot(d,d)*.386)+.81*exp(-dot(v,v)*.38);
 vec2 a=q-vec2(-3.65,-.307);
 pool+=.448*exp(-dot(a,a)*.5);
 pool+=smoothstep(9.,22.,length(q))*.89*smoothstep(.35,.78,canopyMask*.59+.41*fret);
 float gap=smoothstep(.44,.713,.55*canopyMask+.27*fret+.18*fine+.227*pool);
 return (.4+.6*signet)*(.158+.785*pool)*(.16+.84*gap);
}
`,ti=`
uniform mat4 worldToSun;
uniform sampler2D shadowForest;
uniform highp sampler3D density3;
uniform float mirrorCut;
${Wd}
float sunMask(vec3 p, float near){
 vec3 q=(worldToSun*vec4(p,1.)).xyz*.5+.5;
 float b=smoothstep(.413,.50,max(abs(q.x-.5),abs(q.y-.5)));
 float s=0.;
 for(int i=0;i<4;i++){
    vec2 offset=vec2(float(i/2)-.5,float(i%2)-.5);
    s+=smoothstep(-.00021,.00038,texture2D(shadowForest,q.xy+offset*.000577).r-q.z+.00048);
 }
 float dapple=texture(density3,p*.123+vec3(tTime*.002,0.,0.)).x;
 float dap=canopyLight(p);
 float ambience=dap*(.31+.32*smoothstep(.34,.76,dapple));
 return max(ambience,mix(s*.25,.15+.24*dapple,b)*(.66+.34*dapple));
}
`;async function v1(n,t,e){let i=URL.createObjectURL(new Blob([e],{type:"image/jpeg"}));try{let s=await new Eo().loadAsync(i),r=n.u["t"+t].value;return()=>{r.image=s,r.needsUpdate=!0}}finally{URL.revokeObjectURL(i)}}var js=`
uniform float infrared;
vec4 warmBody(vec3 n,vec3 eye,float base,float variation){
   float core=abs(dot(n,eye));
   float flank=.78+.22*sqrt(max(0.,core));
   float heat=clamp((base+variation)*flank,.0,.984);
   return vec4(.204,.191,.194,1.-heat);
}
`,x1=`
 vec3 iron(float w){
    vec3 a=mix(vec3(.019,.025,.065),vec3(.105,.115,.253),smoothstep(.0,.141,w));
    a=mix(a,vec3(.286,.181,.446),smoothstep(.108,.286,w));
    a=mix(a,vec3(.615,.157,.412),smoothstep(.217,.441,w));
    a=mix(a,vec3(.904,.209,.193),smoothstep(.382,.599,w));
    a=mix(a,vec3(1.,.593,.112),smoothstep(.54,.762,w));
    a=mix(a,vec3(1.,.894,.363),smoothstep(.671,.883,w));
    return mix(a,vec3(1.,.996,.957),smoothstep(.826,1.,w));
 }
 float grayIR(vec3 c){return dot(c,vec3(.301,.529,.17));}
 void main(){
   vec4 rgb=texture2D(tex,V);
   float z=texture2D(zMap,V).r;
   vec3 p=point(V),ray=p-eye;
   float dist=max(.1,length(ray));
   float sky=step(.9999998,z);
   vec4 ortho=(texture2D(tex,V+pixel*vec2(1.,0.))+texture2D(tex,V-pixel*vec2(1.,0.))
     +texture2D(tex,V+pixel*vec2(0.,1.))+texture2D(tex,V-pixel*vec2(0.,1.)))*.25;
   float nearZ=texture2D(zMap,V+pixel*vec2(1.,1.)).r;
   float edge=min(1.,abs(z-nearZ)*dist*1148.);
   float l=grayIR(rgb.rgb);
   float veins=texture(density3,p*.233).x-.5;
   float leaf=clamp((rgb.g-.639*rgb.r-.361*rgb.b)*3.61,-.4,.902);
   float cut=level(p.z)-p.y;
   float stream=1.-smoothstep(.046,.234,abs(cut));
   float hot=.116+.167*sqrt(max(0.,l))-.049*leaf+.096*veins+.018*edge;
   hot+=clamp(l-grayIR(ortho.rgb),-.175,.175)*.337;
   hot=mix(hot,.105+.081*l,.753*stream);
   hot=mix(hot,.037+.081*l+.043*max(0.,-ray.y/dist),sky);
   hot=clamp(hot,.039,.404);
   float organism=clamp(1.-rgb.a,0.,1.);
   float halo=1.-ortho.a;
   float mixHeat=max(0.,organism*.879+.121*halo);
   float air=exp(-.0048*dist*(.71+density*.542));
   float temp=mix(.125,hot,air);
   temp=mix(temp,.243+.755*mixHeat*max(.61,air),smoothstep(.0,.254,mixHeat));
   // Noise and falloff always use full-film coordinates, including 8K tiles.
   vec2 uv=crop.xy+V*crop.zw;
   vec2 xy=uv/(pixel*crop.zw);
   float fixedNoise=fract(52.982*fract(dot(xy,vec2(.06711056,.00583715))));
   float sensor=fract(53.61*fract(dot(xy+floor(17.*tTime),vec2(.0093,.0427))));
   temp+=.014*(fixedNoise-.5)+.006*(sensor-.5);
   vec2 off=uv*2.-1.;
   vec3 color=iron(temp);
   color*=1.-.081*dot(off,off);
   gl_FragColor=vec4(color,1.);
 }
`;var ll=`
attribute vec4 plum,param;
attribute vec3 under;
uniform mat4 joints[51],shadowMatrix;
uniform float tTime,wind;
uniform vec2 huntGrip;
${Gh}
varying vec3 N,P,L,frontC,backC;
varying vec4 tex,sh,plumageAxis;
void main(){
 int i=int(plum.w+.1);
 mat4 M=joints[i];
 if(param.z>.1)M+=(joints[min(50,i+1)]-M)*(param.z/255.);
 float k=param.w;
 // The film rig stores head and body vertices in separate local spaces.
 // Swing each tract about its own bind origin, borrowing rotation from
 // the adjacent joint at the nape. Never mix unrelated translations.
 if((i==2||i==3||i==4)&&k<2.5){
    float h=position.z+.051*sin(position.x*5.2+.72*position.y);
    float u=i==3?.735*(1.-smoothstep(-.958,-.376,h)):
        i==2?.503*smoothstep(1.812,2.967,h):
        .39*abs(smoothstep(-.406,.368,h)-.5)*2.;
    if(i==3)u*=smoothstep(-1.224,-.435,position.y);
    if(u>.0001){
       mat4 B=joints[i==4?(h<0.?2:3):4];
       vec3 x=normalize(mix(M[0].xyz,B[0].xyz,u));
       vec3 y=mix(M[1].xyz,B[1].xyz,u);
       y=normalize(y-x*dot(x,y));
       M[0].xyz=x*length(M[0].xyz);
       M[1].xyz=y*length(M[1].xyz);
       M[2].xyz=cross(x,y)*length(M[2].xyz);
    }
 }
 vec2 uv=param.xy/255.;
 vec3 p=position,bent=normal;
 L=p;
 if((k>.5&&k<2.5)||(k>7.5&&k<10.5)){
   vec3 a=.1*p;
   float face=(i==3||i==4)?1.:0.,crest=(i==5||i==6)?1.:0.;
   float fuzz=k==2.||k==9.?1.:.0;
   float wing=i>=15&&k>7.5?1.:0.;
   bendFeather(a,bent,uv,face,fuzz,wing,crest);
   if(i==2||i==11||i==12){
      float bell=.0046*slip.y+.0087*loft.x+.0034*slip.z*sin(tTime*16.7-p.z*2.);
      a+=normal*bell*uv.y;
   }
   if(crest>.5)a.x+=sign(float(i)-5.5)*uv.y*(.0032*slip.w+.0051*loft.y);
   p=a*10.;
 }
 if(i>=27&&k<=10.5){
   // Flight feathers and their separate fine fringes share the same large-scale trailing-edge flex.
   float span=smoothstep(1.42,5.8,abs(p.x)),trail=smoothstep(-.74,1.72,p.y);
   p.z+=trail*(.14*loft.z+.048*loft.w*sign(p.x))*(.38+.62*span);
   bent.y-=.074*loft.z*trail;
 }
 if((i==9||i==10)&&(k==3.||k==7.)){
   // Four opposing digits. Unfurl the hooks before contact and curl
   // back around the prey once, leaving the feathered tarsus unchanged.
   float end=smoothstep(.085,.33,abs(p.y));
   float tip=smoothstep(.09,.37,-p.z);
   p.y*=1.+end*(.48*huntGrip.x-(.323+.376*tip)*huntGrip.y);
   p.x*=1.+end*(.184*huntGrip.x-.183*huntGrip.y);
   p.z+=end*(.089*huntGrip.x-.051*huntGrip.y);
 }
 tex=vec4(uv,k,float(i));
 plumageAxis=vec4(mat3(modelMatrix)*mat3(M)*quill.xyz,quill.w);
 vec4 w=modelMatrix*M*vec4(p,1.);
 P=w.xyz;N=normalize(mat3(modelMatrix)*mat3(M)*bent);
 frontC=plum.xyz/255.;backC=under/255.;
 sh=shadowMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
}`,Yh=Pe+ti+Hh+js+`
uniform sampler2D tbark,tmoss,tnormalBark;
${Wh}
uniform sampler2D shadowTex;
uniform vec3 key;
uniform float glass,texel;
#ifdef EURASIAN
uniform vec3 tint;
#endif
varying vec3 N,P,L,frontC,backC;
varying vec4 tex,sh,plumageAxis;
float visibility(vec3 n){
 vec3 p=sh.xyz*.5+.5;
 if(max(abs(p.x-.5),abs(p.y-.5))>.496)return 1.;
 float bias=texel*(.29+.69*(1.-max(0.,dot(n,key))));
 float v=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
   v+=smoothstep(-bias,bias,texture2D(shadowTex,p.xy+vec2(float(i),float(j))*texel*1.07).r-p.z+bias*1.7);
 return v*.11111;
}
void main(){
 vec3 v=normalize(cameraPosition-P),n=normalize(N);
 float k=tex.z;
 bool fur=(k>1.5&&k<2.5)||(k>8.5&&k<9.5);
 bool vane=(k>.5&&k<1.5)||(k>7.5&&k<8.5);
 if(dot(n,v)<0.&&!fur)n=-n;
 vec3 albedo=(k>=7.5&&!gl_FrontFacing)?backC:frontC;
 #ifdef EURASIAN
 // Preserve the original mottling, pale facial disc and fine throat bars.
 // Ochre is strongest on the middling coverts, weaker on the forehead.
 if(k<2.5||(k>7.5&&k<10.5)||k==6.){
    float luma=dot(albedo,vec3(.27,.63,.1));
    float mid=smoothstep(.068,.43,luma)*(1.-smoothstep(.63,1.,luma));
    float face=tex.w==3.||tex.w==4.?1.:0.;
    float land=mid*(1.-face*.22);
    albedo*=mix(vec3(1.),vec3(1.125,.978,.797),land);
    albedo*=vec3(.981,.965,.941)*mix(vec3(1.),tint,.73);
    if((tex.w==5.||tex.w==6.)&&k<2.5)albedo*=vec3(.881,.858,.822);
 }
 #endif
 float nv=sat(dot(n,v));
 vec3 refl=reflect(-v,n);
 if(infrared>.5&&k<10.5){
    if(glass>.5)discard;
    float heat=k==4.||k==5.?.989:k>7.5?.478:tex.w==3.?.737:k==3.?.578:.671;
    float variation=.083*sin(6.8*L.z+3.75*L.y)*cos(3.9*L.x)+.063*(tex.y-.5);
    gl_FragColor=warmBody(n,v,heat,variation);return;
 }
 if(glass>.5){
   float f=p5(1.-nv);
   vec3 env=forestLight(refl,v,key,f,.791);
   float energy=max(env.x,max(env.y,env.z));
   float alpha=clamp(.047+energy*1.626+.36*f,.044,.918);
   vec3 reflection=film(env/max(.016,alpha));
   gl_FragColor=vec4(reflection,alpha);return;
 }
 float ao=1.,shine=.0,satin=.0;
 if(vane||fur){
   float u=abs(tex.x-.5)*2.;
   if(vane){
     float fid=plumageAxis.w;
     float lengthM=.5*length(plumageAxis.xyz);
     vec3 rachis=normalize(plumageAxis.xyz+vec3(.00001));
     vec3 lateral=normalize(cross(n,rachis)+vec3(.00001));
     float s=tex.y-(.153+.034*fid)*u+.035*u*u+.011*sin(tex.y*6.4+fid*3.2);
     float hz=clamp(lengthM*1024.,23.,174.);
     float cycles=s*hz+fid*58.017;
     float aa=1.-smoothstep(.14,.647,fwidth(cycles));
     float hi=1.-smoothstep(.09,.354,fwidth(cycles));
     float variation=valueN(vec2(cycles*.723+.063*u,fid*19.+.854*u));
     float vaneNoise=valueN(vec2(16.87*s+fid*129.4,4.16*u+fid));
     float visible=1.-smoothstep(.228,1.2,fwidth(s)*17.);
     float cut=6.2831853*cycles;
     float rib=(.048*sin(cut+.924*variation)+.118*(variation-.5))*aa+.026*sin(cut*2.017)*hi;
     float split=smoothstep(.782,1.,u)*smoothstep(.768,.956,variation)*aa;
     if(split>.513&&fwidth(u)<.091)discard;
     float spine=(1.-smoothstep(.003,.038+fwidth(u),u))*(1.-smoothstep(.26,.84,fwidth(u)));
     float warmth=(vaneNoise-.5)*visible;
     albedo*=1.+rib+.197*spine*visible-.074*smoothstep(.731,1.,tex.y)+.033*u+.151*warmth;
     if(k>7.5){
       // Use a lower-frequency barb pattern when the flight feathers
       // occupy only a few dozen pixels. Keep the rachis attached to the vane.
       float small=1.-smoothstep(.12,.676,24.*fwidth(s));
       float scatter=valueN(vec2(24.*s+fid*47.,1.271*u+fid*16.))-.5;
       albedo*=1.+small*.177*scatter;
       albedo=mix(albedo,vec3(dot(albedo,vec3(.29,.56,.15)))*vec3(1.05,1.,.886),.168);
     }
     n=normalize(n+lateral*(.089*sin(cut)*aa+.041*sign(tex.x-.5)*spine+.092*warmth));
     vec3 fiber=normalize(.89*rachis+.427*lateral*sign(tex.x-.5));
     float angle=dot(fiber,normalize(v+key));
     satin=.051*exp(-angle*angle*19.71)*(.261+.739*max(0.,dot(n,key)));
   }
   ao=(fur?.879:.761)+(fur?.121:.239)*smoothstep(.04,.873,tex.y);
   if(fur)albedo*=.981+.042*tex.y;
 }
 if(k<.5)ao=.85;
 if(k>2.5&&k<3.5)shine=.86;
 if(k>10.5){
   gl_FragColor=vec4(woodFinish(P,n,v,visibility(n),max(0.,k-11.))+grain(),1.);return;
 }
 if(k==6.)albedo*=.76;
 if(k==4.){
    float r=length(L.xz);
    float streak=sin(atan(L.z,L.x)*195.+sin(r*153.));
    albedo*=1.+.068*streak*(1.-smoothstep(.001,.013,fwidth(r)));
    float stripe=valueN(vec2(atan(L.z,L.x)*12.15,r*54.));
    vec3 eye=albedo*vec3(1.081,.941,.682)*(.942-.169*n.y+.133*(stripe-.5));
    #ifdef EURASIAN
    // Rust at the pupil and a warmer amber band towards the limbus.
    // Irradiance fades under the brow. Keep a dark grey pupil with
    // the same independent corneal highlights on both eyes.
    float band=smoothstep(.271,.73,tex.y);
    float iris=smoothstep(.231,.331,tex.y)*(1.-smoothstep(.761,.906,tex.y));
    float top=smoothstep(.008,.148,L.z);
    float gold=mix(.549,.763,band)+.079*(stripe-.5);
    eye*=mix(vec3(.917,.899,1.11),vec3(.98,gold,.487),iris);
    eye*=1.-iris*(.226*top+.046+.054*smoothstep(.49,.81,tex.y));
    #endif
    vec3 light=vec3(.44,.404,.361)+sunlight*(.521+.187*sat(dot(n,key)))*sunLux+skylight*.231;
    gl_FragColor=vec4(film(eye*eye*light*(.96-.464*night))+.009,1.);return;
 }
 float lit=visibility(n);
 if(fur||vane)lit=mix(lit,sqrt(max(.0,lit)),.573);
 float ndl=dot(n,key);
 vec3 a=pow(max(vec3(0.),albedo),vec3(2.16));
 float sky=clamp(sunMask(P,1.),0.,1.);
 vec3 light=skylight*(.84+.30*n.y)+fill*(.55-.39*n.y)+vec3(.135,.119,.103)*(1.-.61*night);
 light+=sunlight*sunLux*((.93+.32*sky)*lit*max(0.,.21+.79*ndl)+.12);
 float edge=pow(1.-nv,2.8);
 float rim=.35*edge+1.36*edge*sat(dot(n,sun)+.41)*(.35+lit);
 float silky=pow(sat(dot(v,reflect(-key,n))),26.)*.099+pow(sat(dot(v,reflect(-key,n))),118.)*.359;
 float dapple=smoothstep(.33,.67,valueN(P.xy*6.4+P.z*2.6+sin(tTime*.65)*.06));
 vec3 c=a*light*ao*(.743+.257*lit)*(.681+.128*dapple);
 c+=satin*sunlight*sunLux*(.23+.77*lit)*(.114+.64*a);
 c+=sunlight*sunLux*(rim*(.036+.283*a)+silky*lit*(shine+.034));
 c+=skylight*(shine*.24*(.21+edge)+.064*edge);
 if(fur||vane){
    vec3 h=normalize(v+key);
    float soft=pow(1.-sat(abs(dot(n,h))),3.2)*(.21+.79*lit);
    c+=a*sunlight*sunLux*(max(0.,-ndl)*.132+.134*soft);
    c+=skylight*edge*a*.142;
 }
 float sunBack=sat(dot(n,sun))+.27*edge;
 c+=sunlight*sunLux*sky*(a*sunBack*1.12+edge*(fur?.057:.013));
 gl_FragColor=vec4(film(c)+grain(),1.);
}`;function Pb(n,t){let e=0,i=0,s=[];for(let[a,l,c,h,u,f]of n.grids){let d=f==2||f==9||f==12,p=f==4||f==5||f==6,v=(d?[1,.93,.64,.45,.19]:p?[1,.58,.31,.16,.079]:[1,.73,.44,.255,.135])[t],g=Math.min(l,Math.max(3,Math.round(l*v))),m=Math.min(c,Math.max(h?9:3,Math.round(c*v))),_=d?[1,2,7,26][t]:1;if(t>=3&&(f==2||f==9||f==12||f==10)){i+=a*l*c;continue}t>=2&&a>180&&!d&&(_=t===4?9:t===3?4:2);let y=Array.from({length:g},(w,A)=>Math.round((l-1)*A/(g-1))*c),x=Array.from({length:m+h},(w,A)=>Math.round((c-1+h)*A/(m-1+h))%c);s.push({rows:y,cols:x,off:i,rev:u,num:a,each:_,area:l*c}),i+=a*l*c,e+=Math.ceil(a/_)*(g-1)*(m-1+h)*6}let r=new(i>65535?Uint32Array:Uint16Array)(e),o=0;for(let{rows:a,cols:l,off:c,rev:h,num:u,each:f,area:d}of s)for(let p=0;p<u;p+=f){let v=c+d*p;for(let g=0;g<a.length-1;g++){let m=v+a[g+h],_=v+a[g+1-h];for(let y=0;y<l.length-1;y++){let x=m+l[y],w=m+l[y+1],A=_+l[y+1],T=_+l[y];r[o++]=x,r[o++]=w,r[o++]=A,r[o++]=x,r[o++]=A,r[o++]=T}}}return new ce(r,1)}function y1(n,t,e,i=null){let s=new de,r=(f,d,p,v=!1)=>s.setAttribute(f,new ce(d,p,v)),o=n.shape?i?i.shape:e(n.shape,Int16Array):null,a,l=null;if(i){for(let[f,d]of Object.entries(i.g.attributes))s.setAttribute(f,d);o&&(l=i.base,a=l.slice(),r("position",a,3))}else{a=Float32Array.from(e(n.pos,Int16Array),d=>d/4095),r("position",a,3),r("normal",e(n.norm,Int8Array),3,!0);let f=e(n.rgb,Uint8Array);r("plum",f,4),r("under",n.down?e(n.down,Uint8Array):f,n.down?3:4),r("param",e(n.aux,Uint8Array),4),Vh(s,n.grids,.1),o&&(l=a.slice())}let c=i?i.lods:[],h=-1,u=-120;return{g:s,name:t,base:l,shape:o,lods:c,select(f){f!==h&&(h=f,c[f]||(c[f]=Pb(n,f)),s.setIndex(c[f]))},morph(f,d=!1){if(!o||!d&&Math.abs(u-f)<.002)return;u=f;let p=t.startsWith("iris"),v=p?f:dt(f)*5,g=p?0:Math.floor(v),m=p?1:Math.min(g+1,5),_=v-g,y=(g-1)*a.length,x=(m-1)*a.length;for(let w=0;w<a.length;w++)a[w]=l[w]+((g?o[y+w]*(1-_):0)+o[x+w]*_)/32767;s.attributes.position.needsUpdate=!0}}}var cl=()=>new fe,No=()=>new _e,ji=j(),gi=No(),hl=j(0,0,1),qd=j(0,1,0),Fo=j(1,0,0),Bo=class{constructor(t,e=null){let[i,s]=e?[e.data,null]:ol(Dn("owl"));if(this.data=i,this.clips=i.clips,this.bubo=!!e,this.related=new Set,this.master=e,e&&e.related.add(this),this.shadowLayer=e?4:2,!e)for(let a of Object.values(this.clips))a.pose=s(a.poses),a.eye=s(a.morph);this.root=new fi,this.model=new fi,this.root.add(this.model),this.model.rotation.x=-Ht/2,this.model.scale.setScalar(.1),this.shadow=new He(1536,1536,{minFilter:Ke,magFilter:Ke}),this.shadow.depthTexture=new ln(1536,1536,Ri),this.camera=new Ci(-.45,.45,.45,-.45,.01,3.1),this.nodes=i.nodes.map(a=>({...a,m:cl(),inv:a.basis?cl().fromArray(a.basis.flat()).transpose().invert():null,p:j(),q:No(),s:j()})),this.plumes=new Xs(4.965);let r=this.u={...t,...this.plumes.u,joints:_t(this.nodes.map(cl)),shadowMatrix:_t(cl()),key:_t(j(-.91,.61,.22).normalize()),shadowTex:_t(this.shadow.depthTexture),texel:_t(1/1536),wind:_t(.14),huntGrip:_t(new Yt),glass:_t(0)},o=e?{EURASIAN:1}:{};e&&(r.key=e.u.key,r.tint=_t(j(1,1,1))),this.mat=new Jt({uniforms:r,defines:o,vertexShader:ll,fragmentShader:Yh,side:be}),this.glass=new Jt({uniforms:{...r,glass:_t(1)},vertexShader:ll,fragmentShader:Yh,transparent:!0,depthWrite:!1}),this.depth=new Jt({uniforms:r,vertexShader:ll,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:be,colorWrite:!1}),this.parts=[];for(let[a,l]of Object.entries(i.surfaces)){if(e&&a==="cedar")continue;let c=y1(l,a,s,e?.parts.find(u=>u.name===a)),h=new ie(c.g,a==="glass"?this.glass:this.mat);if(h.name=a,h.frustumCulled=!1,h.layers.enable(this.shadowLayer),a==="glass"&&(h.layers.disable(this.shadowLayer),h.renderOrder=4),a==="cedar"){this.perch=new fi,this.perch.position.set(0,1.42,0),this.perch.add(h),h.layers.disable(2),h.rotation.x=-Ht/2,h.scale.setScalar(.1);let u=this.nodes.map(cl);u[0].makeRotationZ(-.39),h.material=new Jt({uniforms:{...r,joints:_t(u)},vertexShader:ll,fragmentShader:Yh,side:be})}else this.model.add(h);c.mesh=h,this.parts.push(c)}this.lod=-1,this.triangles=0,this.blink=new Float32Array(6)}upgrade(t){let[e,i]=ol(t);for(let r of Object.values(e.clips))r.pose=i(r.poses),r.eye=i(r.morph);let s=(r,o)=>{r.data=e,r.clips=e.clips,r.parts=r.parts.map(a=>{let l=y1(e.surfaces[a.name],a.name,i,o?.parts.find(c=>c.name===a.name));return l.mesh=a.mesh,l.select(Math.max(0,r.lod)),l.mesh.geometry=l.g,a.g.dispose(),l})};s(this,null);for(let r of this.related)s(r,this)}choose(t,e=!1){let i=[269,111,45],s=t>i[0]?0:t>i[1]?1:t>i[2]?2:3;this.lod>=0&&Math.abs(this.lod-s)===1&&Math.abs(t/i[Math.min(this.lod,s)]-1)<.115&&(s=this.lod),this.lod=e?0:s}pose(t,e=0,i=null,s=t){let r=i?.open||0,o=r>.001,a=this.clips.sky;this.u.wind.value=.14+r*1.26;let l=i?.strike||0,c=i?.clench||0,h=i?.carry||0,u=i?.eat||0;this.u.huntGrip.value.set(l*(1-c),c);let f=this.nodes,d=t%19,p=36+3.4*Math.sin(.99*t)+2*Math.sin(t*1.31),v=d<5?p:d<6.1?At(p,5,H(5,6.1,d)):d<7.3?5:d<8.1?5+48*(d-7.3):At(43.4,p,H(8.1,8.7,d)),g=this.clips.roost,m=this.clips.gaze,_=H(10,10.7,d)*(1-H(14.8,16.3,d)),y=dt((d-10.63)*48,0,83),x=Math.floor(y),w=Math.min(83,x+1),A=y-x,T=Math.floor(v),S=Math.min(T+1,g.frames-1),b=v-T,M=T*510,P=S*510,U=((i?.clock||0)*48+10)%176,k=Math.floor(U),z=k+1,B=U-k,C=H(0,15,U),I=H(0,.71,r),L=a.pose,N=(V,vt,yt,Mt,Dt)=>{let kt=(k+Dt)*510+V*10,Ct=kt+510;vt.fromArray(L,kt).lerp(ji.fromArray(L,Ct),B),yt.fromArray(L,kt+3).slerp(gi.fromArray(L,Ct+3),B),Mt.fromArray(L,kt+7).lerp(ji.fromArray(L,Ct+7),B)},W=j(),$=No(),st=j();for(let V=0;V<6;V++)this.blink[V]=At(At(g.eye[T*6+V],g.eye[S*6+V],b),At(m.eye[x*6+V],m.eye[w*6+V],A),_);if(o)for(let V=0;V<6;V++)this.blink[V]=At(this.blink[V],At(a.eye[k*6+V],a.eye[z*6+V],B),r);let et=t%5.73,q=H(3.52,3.59,et)*(1-H(3.606,3.77,et));for(let V of[0,1,3,4])this.blink[V]=At(this.blink[V],1,q*(1-r));for(let V of[2,5])this.blink[V]=dt(this.blink[V]+.25*this.u.night.value+.04*Math.sin(t*1.5));for(let V=0;V<f.length;V++){let{p:vt,q:yt,s:Mt,m:Dt,parent:kt,inv:Ct}=f[V],O=M+V*10,Qt=P+V*10;if(vt.fromArray(g.pose,O).lerp(ji.fromArray(g.pose,Qt),b),Mt.fromArray(g.pose,O+7).lerp(ji.fromArray(g.pose,Qt+7),b),yt.fromArray(g.pose,O+3).slerp(gi.fromArray(g.pose,Qt+3),b),_>0&&V<13){let gt=x*510+V*10,xt=w*510+V*10;vt.lerp(ji.fromArray(m.pose,gt).lerp(j().fromArray(m.pose,xt),A),_),Mt.lerp(ji.fromArray(m.pose,gt+7).lerp(j().fromArray(m.pose,xt+7),A),_),yt.slerp(gi.fromArray(m.pose,gt+3).slerp(No().fromArray(m.pose,xt+3),A),_)}if(V<13){if(V===0&&yt.setFromAxisAngle(hl,-.39),V===3||V===4){let gt=.049*Math.sin(t*.62)+e;yt.premultiply(gi.setFromAxisAngle(hl,gt*(V==3?1:.48))),yt.multiply(gi.setFromAxisAngle(qd,(V==3?1:.42)*(.071*Math.sin(.96*t)-.05+.085*e))),vt.z+=.012*Math.sin(t*2.51)}V===2&&(Mt.y*=1+.012*Math.sin(t*2.51)),(V===5||V===6)&&yt.multiply(gi.setFromAxisAngle(Fo,.045*Math.sin(t*3.1+V*.54)))}if(i?.hunt&&(V===3||V===4)&&!h){let gt=i.hunt,xt=H(-gt.inspect,-.021,i.elapsed)*H(.517,.227,i.elapsed);if(xt>0){ji.set(0,-1,0).applyQuaternion(yt);let G=V===3?1:.454,F=dt(gt.bearing-(i.yaw-i.startYaw),-2.178,2.178),R=Math.atan2(ji.x,-ji.y)-.39,E=Math.asin(dt(ji.z,-1,1));yt.premultiply(gi.setFromAxisAngle(hl,xt*(G*F-R))),yt.multiply(gi.setFromAxisAngle(Fo,xt*(G*gt.tilt+E)))}}if(i?.crouch&&(V===1||V===3||V===4)&&(vt.z-=i.crouch*(V===3?.346:.236),V===1&&yt.premultiply(gi.setFromAxisAngle(Fo,.14*i.crouch))),o){if(N(V,W,$,st,0),C<1){let xt=j(),G=No(),F=j();N(V,xt,G,F,176),W.lerp(xt,1-C),$.slerp(G,1-C),st.lerp(F,1-C)}if(V>=27&&i.coast>.001){let xt=68340+V*10;$.slerp(gi.fromArray(L,xt+3),i.coast*.974),W.lerp(ji.fromArray(L,xt),i.coast*.963)}if(V>=27&&i.guard>.001){let xt=i.wingFrame,G=Math.floor(xt),F=xt-G,R=G*510+V*10,E=gi.fromArray(L,R+3).slerp(No().fromArray(L,R+513),F);$.slerp(E,i.guard),W.lerp(ji.fromArray(L,R).lerp(j().fromArray(L,R+510),F),i.guard)}V===0&&($.identity(),W.x=W.y=0,W.z*=1.21*(1-(i.guard||0))),(V===3||V===4)&&($.premultiply(gi.setFromAxisAngle(qd,-i.bank*(V===3?.61:.24))),$.premultiply(gi.setFromAxisAngle(hl,i.bank*(V===3?.32:.18)))),(V===3||V===4)&&i.hunt&&$.premultiply(gi.setFromAxisAngle(Fo,(V===3?.318:.121)*(1-c)*H(-4,-.861,i.hunt.delta))),V===14&&$.multiply(gi.setFromAxisAngle(hl,-i.bank*.54));let gt=V>=13?1:r;vt.lerp(W,gt),Mt.lerp(st,gt),yt.slerp($,gt),(V===13||V===14)&&(vt.z+=1.94*(1-r),vt.y-=.165*(1-r),Mt.x*=At(.124,1,H(.015,.94,r)),Mt.y*=At(.29,1,H(0,.88,r)),Mt.z*=At(.33,1,r),yt.premultiply(gi.setFromAxisAngle(Fo,1.08*(1-r)))),(V===11||V===12)&&(Mt.multiplyScalar(1-.96*I),vt.x*=1-.62*I)}if((V===9||V===10)&&l+h>.001){let gt=Math.max(l,h),xt=V===9?-1:1,G=r*(1-l),F=xt*(.239+.097*(1-r)+.04*l*(1-c)),R=.574*G-.231*l-.109*(1-r),E=-1.457*l-1.035*G+.267*(1-r);vt.lerp(ji.set(F,R,E),gt),yt.slerp(gi.setFromEuler(new Qe(.338*G-.023*l,0,xt*.139,"ZXY")),gt),Mt.lerp(ji.set(.806,.821,.814),gt)}if(u&&(V===3||V===4)&&(yt.premultiply(gi.setFromAxisAngle(Fo,(V===3?.684:.267)*u)),vt.z-=u*(V===3?.674:.275),vt.y-=u*(V===3?.468:.238)),this.bubo&&(V===3&&(Mt.x*=1.034),V===2&&(Mt.x*=1.027),V===5||V===6)){let gt=V===5?-1:1;yt.premultiply(gi.setFromAxisAngle(qd,gt*(.174+.042*r))),Mt.x*=1.073,Mt.z*=1.084}Dt.compose(vt,yt,Mt),kt>=0&&Dt.premultiply(f[kt].m);let Rt=this.u.joints.value[V].copy(Dt);Ct&&Rt.multiply(Ct)}let Z=f[3].m.elements,at=f[38].m.elements;this.plumes.step(s,Math.atan2(Z[1],Z[0]),at[14]*.52*r,i),this.fly=o,this.selectParts(r)}selectParts(t){this.triangles=0;for(let e of this.parts){let i=e.name,s=i==="wing"||i==="filigree",r=s?Math.max(0,this.lod-(this.lod===4?0:1)):i==="cedar"?1:this.lod;e.mesh.visible=s?t>.018:i==="fold"?t<.61:!0,e.mesh.visible&&(e.select(r),this.triangles+=e.g.index.count/3,i.startsWith("iris")&&e.morph(this.blink[i.endsWith("R")?2:5],this.exact),i.startsWith("lid")&&e.morph(this.blink[(i.endsWith("R")?0:3)+(i[3]==="U"?0:1)],this.exact))}}shadowPass(t,e){let i=this.bubo?this.root.scale.x:1,s=this.camera,r=this.root.position.clone();r.y+=(this.fly?.045:.194)*i,s.position.copy(r).addScaledVector(this.u.key.value,1.6*i);let o=(this.fly?.85:.393)*i;this.bubo&&(s.far=3.1*i),s.left=-o,s.right=o,s.top=o,s.bottom=-o,s.lookAt(r),s.updateProjectionMatrix(),s.updateMatrixWorld(),this.u.shadowMatrix.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),s.layers.set(this.shadowLayer),e.overrideMaterial=this.depth,t.setRenderTarget(this.shadow),t.render(e,s),t.setRenderTarget(null),e.overrideMaterial=null}};var _1=`
   varying vec2 texcoord;varying vec3 P,N,tint;
   void main(){
     texcoord=uv;tint=instanceColor;
     mat3 m=mat3(instanceMatrix);
     vec3 k=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
     N=normalize(m*(normal/k));P=(instanceMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }
`,b1=Pe+wi+ti+`
 varying vec3 P,N;
 uniform sampler2D tgranite,tgraniteN,tmoss;
 uniform vec4 draft;
 vec3 slopeNormal(vec3 n,vec2 st, vec3 raw, float str){
    vec3 u=dFdx(P),v=dFdy(P);
    vec2 a=dFdx(st),b=dFdy(st);
    vec3 ax=cross(v,n),ay=cross(n,u);
    vec3 U=ax*a.x+ay*b.x,V=ax*a.y+ay*b.y;
    float f=inversesqrt(max(1.e-21,max(dot(U,U),dot(V,V))));
    vec3 m=raw*2.-1.;
    return normalize(n*max(m.z,.42)+str*f*(m.x*U+m.y*V));
 }
 vec3 stoneDetail(inout vec3 n,vec3 Q,float strength){
    vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
    vec2 a=Q.zy+vec2(.714,.156),b=Q.xz,c=Q.xy+vec2(.312,.051);
    vec3 diffuse=w.x*texture2D(tgranite,a).rgb+w.y*texture2D(tgranite,b).rgb+w.z*texture2D(tgranite,c).rgb;
    vec3 dx=texture2D(tgraniteN,a).rgb*2.-1.,dy=texture2D(tgraniteN,b).rgb*2.-1.,dz=texture2D(tgraniteN,c).rgb*2.-1.;
    vec3 perturb=w.x*vec3(0.,dx.y,dx.x)+w.y*vec3(dy.x,0.,dy.y)+w.z*vec3(dz.x,dz.y,0.);
    n=normalize(n+strength*perturb);
    float quartz=dot(diffuse,vec3(.29,.57,.14));
    return mix(vec3(quartz)*vec3(.951,.99,1.056),diffuse,.127);
 }
 vec3 lightSurface(vec3 n,vec3 view,vec3 a,float occlusion,float dampness,float rough,float opening){
    float light=sunMask(P,1.);
    if(opening>.01){
       // A broad skylight and widening penumbra under the tall canopy.
       vec3 q=(worldToSun*vec4(P,1.)).xyz*.5+.5;
       float visible=1.-smoothstep(.37,.493,max(abs(q.x-.5),abs(q.y-.5)));
       float shade=0.;
       for(int k=0;k<9;k++){
          float a=float(k)*2.39996;
          float r=.0017+.00069*float(k);
          vec2 offset=vec2(cos(a),sin(a))*r;
          float dz=texture2D(shadowForest,q.xy+offset).r-q.z+.00145+.21*r;
          shade+=smoothstep(-.0018,.0017,dz);
       }
       float stray=texture(density3,P*.101+vec3(.711,tTime*.002,.21)).x;
       float diffuse=(.406+.257*smoothstep(.194,.851,stray))*(1.-visible*.47*(1.-shade/9.));
       light=mix(light,diffuse,.886*opening);
    }
    float up=.5+.5*n.y;
    float dapple=texture(density3,P*.224+vec3(.0,tTime*.004,.0)).x;
    vec3 ambient=skylight*(.118+.543*up)*(.74+.41*dapple)+fill*vec3(.342,.426,.216);
    vec3 ray=sunlight*sunLux*light;
    float cosine=sat(.093+dot(n,sun));
    float bounce=sat(dot(n,normalize(vec3(.24,.66,.57))));
    vec3 lit=a*(ambient+sunlight*sunLux*(.012+.042*bounce)+ray*2.62*cosine);
    float nv=sat(dot(view,n)),rim=p5(1.-nv);
    float smoothness=mix(.61+.39*(1.-rough),1.,dampness);
    float highlight=pow(sat(dot(reflect(-sun,n),view)),mix(23.,113.,dampness));
    lit+=ray*highlight*smoothness*(.132+.53*dampness);
    lit+=skylight*(.013+.106*rim)*(.42+1.44*dampness)*up;
    // Near-field ambient occlusion under the owl contracts at impact.
    if(draft.w>0.){
       vec3 delta=draft.xyz-P;
       float height=max(0.,delta.y-.13);
       float scale=.147+.359*height;
       float d2=dot(delta.xz,delta.xz);
       float shade=exp(-d2/(scale*scale))*(1.-smoothstep(-.008,.819,height))*smoothstep(.0,.1,delta.y);
       occlusion*=1.-.614*shade;
    }
    lit*=occlusion;
    float low=sat((level(P.z)-P.y)*5.7);
    float flame=sin(23.*P.x+8.*P.z+2.39*tTime+4.*dapple)*cos(P.z*11.-5.8*tTime+P.x*7.);
    lit=mix(lit,lit*vec3(.27,.46,.43)+vec3(.006,.029,.032)+vec3(.064,.12,.076)*pow(abs(flame),6.)*(.29+light),low);
    if(mirrorCut>.0)lit=mix(lit,mix(vec3(.27,.395,.353),vec3(.025,.058,.114),night),1.-exp(-length(cameraPosition-P)*.056));
    return film(lit)+grain();
 }
`,w1=b1+`
 varying vec2 texcoord;varying vec3 tint;
 uniform sampler2D scanned,scannedNormal,orm;
 uniform float wall;
 void main(){
    if(mirrorCut>.0&&P.y<level(P.z)-.057)discard;
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(dot(view,n)<0.)n=-n;
    float y=P.y-level(P.z),d=length(P-cameraPosition);
    vec3 raw=texture2D(scanned,texcoord).rgb,pack=texture2D(orm,texcoord).rgb;
    float detail=1.-smoothstep(6.,20.,d);
    n=slopeNormal(n,texcoord,texture2D(scannedNormal,texcoord).rgb,.58+.44*detail);
    vec3 mineral=stoneDetail(n,P*.713+vec3(.17,.44,.91),(.31+.39*wall)*detail);
    float luma=dot(raw,vec3(.298,.562,.14));
    vec3 ash=mix(vec3(luma)*vec3(.985,1.023,1.072),raw,mix(.66,.21,wall));
    float mottling=texture(density3,P*.193+vec3(.86,.25,.77)).x;
    float flecks=texture(density3,P*.732).x;
    vec3 granite=mix(ash*1.107,ash*(.19+mineral*2.04),.254+.184*wall);
    granite*=tint*(.841+.273*mottling);
    float wet=1.-smoothstep(.006,.438,y-.152*flecks);
    wet=max(wet,.33*smoothstep(.39,.72,texture(density3,P*vec3(.514,.053,.364)).r));
    float coat=smoothstep(.463,.766,.427*mottling+.193*flecks+.284*max(.0,n.y)+.147*(1.-pack.r));
    coat*=smoothstep(.04,.27,y);
    vec3 moss=mossPatch(tmoss,P.xz*.74+P.y*vec2(.44,.19));
    vec3 bark=mix(granite,moss*vec3(.551,.784,.54),coat*.864);
    vec3 a=bark*bark*(1.-.512*wet);
    float ao=.44+.556*pack.r;
    gl_FragColor=vec4(lightSurface(n,view,a,ao,wet,pack.g,0.),1.);
 }
`,M1=b1+`
 varying vec4 id;
 uniform sampler2D tsoil,tnormalSoil,tstones,tnormalStones,tlitter;
 void main(){
    if(mirrorCut>.0&&P.y<level(P.z)-.057)discard;
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(n.y<0.)n=-n;
    vec2 uv=P.xz;float soil=id.x;
    float tNoise=texture(density3,P*.127).x;
    float mask=texture(density3,P*.053+vec3(.23,.32,.17)).x;
    float fine=texture(density3,P*.853).x;
    float close=1.-smoothstep(6.,18.,length(P-cameraPosition));
    float shelf=1.-smoothstep(.478,.85,n.y+(mask-.5)*.296+(fine-.5)*.134);
    float b=1.-smoothstep(-.26,.593,soil+.42*(tNoise-.5));
    float wetbank=1.-smoothstep(-.106,.291,P.y-level(P.z)+.118*(fine-.51));
    vec3 dirt=texture2D(tsoil,uv*.416+mask*.032).rgb;
    vec3 forest=texture2D(tlitter,mat2(.86,-.52,.52,.86)*uv*.54+vec2(.21,.3)).rgb;
    vec3 gravel=texture2D(tstones,uv*.72).rgb;
    vec3 moss=mossPatch(tmoss,P.xz*.43+P.y*vec2(.55,.364));
    float litter=smoothstep(.323,.748,tNoise*.51+.62*mask);
    vec3 a=mix(dirt*vec3(.84,.973,.922),forest*vec3(.849,.943,.93),litter);
    float damp=smoothstep(.482,.73,.56*tNoise+.31*mask+.21*fine);
    a=mix(a,moss*vec3(.489,.682,.46),damp*.81);
    a=mix(a,gravel*vec3(.788,.847,.888),b);
    vec3 bump=mix(texture2D(tnormalSoil,uv*.416).rgb,texture2D(tnormalStones,uv*.72).rgb,b);
    vec3 soilN=slopeNormal(n,uv,bump,close*.856);
    if(shelf>.005){
       vec3 rock=stoneDetail(n,P*.38+vec3(.12,.79,.5),.47+.38*close);
       rock*=.922+.226*tNoise;
       rock=mix(rock,moss*vec3(.52,.736,.43),.71*damp*smoothstep(.14,.81,n.y));
       a=mix(a,rock,shelf);
    }
    float meadow=smoothstep(.19,.836,id.w+.174*(fine-.5)+.232*(mask-.5))*(1.-b)*(1.-shelf);
    float straw=smoothstep(.29,.81,tNoise*.67+mask*.32+.13*(fine-.57));
    vec3 lawn=mix(vec3(.134,.217,.132),vec3(.278,.347,.191),straw);
    lawn*=vec3(.48)+.951*moss+.224*forest+.269*fine;
    a=mix(a,lawn,meadow);
    float macro=(1.-smoothstep(.0016,.0078,length(fwidth(uv))))*(1.-shelf);
    if(macro>.002){
       // At ground level individual soil grains and short moss clumps
       // resolve before the larger terrain textures have to magnify.
       vec2 patchUV=mat2(.788,-.616,.616,.788)*uv*5.071;
       vec3 grit=texture2D(tsoil,patchUV).rgb;
       float pore=valueN(uv*417.+vec2(.72,.916))-.5;
       float shade=dot(grit,vec3(.32,.47,.21));
       float cluster=texture(density3,P*5.69).r;
       vec3 mossy=mossPatch(tmoss,patchUV);
       float motes=dot(mossy,vec3(.186,.694,.12));
       float scatter=(.541*(shade-.394)+.171*pore+.214*(cluster-.5)+.573*meadow*(motes-.382));
       a*=max(.426,1.+macro*scatter);
       a=mix(a,a*vec3(1.139,.851,.749),macro*meadow*smoothstep(.553,.769,cluster));
       vec3 relief=texture2D(tnormalSoil,patchUV).rgb;
       soilN=slopeNormal(soilN,patchUV,relief,macro*.628);
    }
    n=normalize(mix(soilN,n,shelf));
    a=a*a*(.652+.51*tNoise)*(1.-.274*wetbank);
    gl_FragColor=vec4(lightSurface(n,view,a*(1.+meadow*.22),.667+.288*mask,wetbank,.74,smoothstep(.018,.669,id.w)),1.);
 }
`;var{max:Xd,min:Br,hypot:Nr,cos:S1,sin:T1,abs:A1,floor:Or}=Math;function Ib(n,t,e){let i=new Float32Array(e*e);i.fill(-1);let s=e-1;for(let r=0;r<t.length;r+=3){let o=3*t[r],a=3*t[r+1],l=3*t[r+2],c=(n[o]+.5)*s,h=(n[o+2]+.5)*s,u=s*(n[a]-n[o]),f=s*(n[a+2]-n[o+2]),d=s*(n[l]-n[o]),p=s*(n[l+2]-n[o+2]),v=u*p-f*d;if(A1(v)<1e-7)continue;let g=Math.ceil(c+Br(u,d,0)),m=Or(c+Xd(u,d,0)),_=Math.ceil(h+Br(f,p,0)),y=Or(h+Xd(f,p,0));for(let x=_;x<=y;x++)for(let w=g;w<=m;w++){let A=w-c,T=x-h,S=(A*p-T*d)/v,b=(T*u-A*f)/v;if(Br(S,b,1-S-b)<-7e-5)continue;let M=w+x*e;i[M]=Xd(i[M],n[o+1]*(1-S-b)+S*n[a+1]+b*n[l+1])}}return(r,o)=>{let a=(r+.5)*s,l=(o+.5)*s;if(a<0||a>=s||l<0||l>=s)return-1;let c=Or(a)+Or(l)*e,h=a%1,u=l%1,f=i[c],d=i[c+1],p=i[c+e],v=i[c+e+1];return Br(f,d,p,v)<0?i[Math.round(a)+Math.round(l)*e]:At(At(f,d,h),At(p,v,h),u)}}function Lb(n,t,e,i){let s=new ce(n.p,3),r=new gn().setFromBufferAttribute(s),o=r.getSize(j()),a=r.getCenter(j());a.y=r.min.y;let l=j(),c=new ce(n.n,3);for(let d=0;d<s.count;d++)l.fromBufferAttribute(s,d).sub(a).divide(o),s.setXYZ(d,l.x,l.y,l.z),l.fromBufferAttribute(c,d).multiply(o).normalize(),c.setXYZ(d,l.x,l.y,l.z);let h=Ib(n.p,n.idx,t?100:57),u=new ce(n.uv,2);return{layers:[n.idx,...n.lods].map(d=>{let p=new de;p.setAttribute("position",s),p.setAttribute("normal",c),p.setAttribute("uv",u),p.setIndex(new ce(d,1));let v=new ds(p,e,t?184:144);return v.layers.enable(3),v.instanceMatrix.setUsage(el),v.setColorAt(0,new ge(1,1,1)),v.name=t?"Granite faces":"Stream boulders",v.visible=!1,v.count=0,i.add(v),v}),sample:h}}var jh=class{constructor(t,e,i){this.sources=[],this.x=999,this.z=999;let s=(r,o)=>{if(!e[r])return;let a={...i,scanned:i["t"+r],scannedNormal:i["t"+r+"N"],orm:i["t"+r+"ARM"],wall:_t(+o)},l=new Jt({uniforms:a,side:be,vertexShader:_1,fragmentShader:w1});for(let c of e[r])this.sources.push(Lb(c,o,l,t))};s("cliff",!0),s("talus",!1),this.transform=new _i,this.tint=new ge}region(t,e,i){let s=12*e,r=12*i,o=(c,h)=>c>=s&&c<s+12&&h>=r&&h<r+12,a=(c,h,u,f,d,p,v,g,m)=>{if(!o(h,f))return;let _=ci(h,f);if(!c&&(_>.186||he(h,f)<.21&&Nr(h,f)>32)||c&&_>.359&&he(h,f)>1.337&&p>.56)return;if(c&&_>.27&&he(h,f)>.836){let S=1-_*.43;d*=S,v*=S,p*=S,u=It(h,f)-p*.397}let y=this.sources[c]?.sample,x=S1(g),w=T1(g),A=Nr(d,v)*.5,T=(S,b)=>{let M=S-h,P=b-f,U=(M*x-P*w)/d,k=(M*w+P*x)/v,z=y?y(U,k):1-3.84*(U*U+k*k);return z<0?-1/0:u+z*p};t.push({x:h,y:u,z:f,W:d,H:p,D:v,yaw:g,dye:m,r:A,high:u+p,h:p,scan:c,surface:T})};if(A1(s+6)<43)for(let c=i*3;c<i*3+3;c++)for(let h of[-1,1]){let u=le(Math.imul(c+681,12238691)^Math.imul(h,1146134)),f=(w,A)=>At(w,A,u()),d=4*c+f(.86,3.16),p=al(d),v=h<0?p.left:p.right,g=h<0?p.riseA:p.riseB,m=p.cx+h*(p.bw+v+1.1),_=(Ie(d+1)-Ie(d-1))*.5,y=-h*Ht*.5+f(-.23,.23)-.39*_,x=p.h+v*.089;if(g>1.38&&Nr(m,d)>4.4&&a(0,m,x-.371,d,f(4.13,6.81),g*f(.93,1.22)+1.013,f(2.49,3.65),y,f(.77,1.024)),u()<.847){let w=m+h*(3.36+p.oblique);a(0,w,x+g-.894,d,f(4.66,8.34),p.upper*f(.91,1.19)+2.41,f(3.33,5.61),y+f(-.22,.22),f(.74,1.054))}for(let w=0;w<3;w++){let A=c*4+f(.26,3.73),T=w===0?f(-.49,.19):w===1?f(.29,.98):f(1,1.88),S=Ie(A)+h*(je(A)+T);if(Nr(S,A)<2.11||u()>.81)continue;let b=Or(f(1,7.999)),M=w===0?f(.34,1.06):f(.47,1.517),P=It(S,A);a(b,S,Br(P,Nt(A)+.44)-M*.51,A,M*2,M*f(.871,1.74),M*f(1.13,2.04),f(-3.14,3.14),f(.734,1.127))}}for(let c=i*4;c<(i+1)*4;c++){let h=c*3+.38+2.19*le(Math.imul(c+551,12238771))();for(let u of Fr(h,s-10,s+22)){if(!u.i&&!u.type||u.bw<.61)continue;let f=Li(u,h-.47),d=Li(u,h+.47),p=Math.atan2(d.cx-f.cx,.94),v=Math.imul(c+401,37445147)^Math.imul(u.i+731,149933)^Math.imul(u.type+13,7303237);for(let g of[-1,1]){let m=le(v^Math.imul(g,1897783)),_=g*(u.bw+.241),y=u.cx+_;for(let M=0;M<3;M++){let P=y+g*(M*.693+m()*.816-.87),U=h+(m()-.5)*1.46;if(m()<.34||he(P,U)<-.74)continue;let k=(.162+.733*m()**2)*(M===0?1.08:M===1?.88:1.27),z=k*(.773+.76*m()),B=Br(It(P,U),Nt(U)+.71);a(1+Or(7*m()),P,B-z*(.342+.322*m()),U,1.87*k,z,(1.09+1.15*m())*k,p+4*m(),.77+.34*m())}let x=2.32+3.61*m(),w=y+g*x;if(!o(w,h)||he(w,h)<1.23)continue;let A=It(w,h),T=A-It(w-1.24*g,h);if(T<.49||A<Nt(h)+.52||m()<.29)continue;let S=2.17+2.26*m(),b=Br(4.92,.82+T*(1.34+.84*m()));a(0,w,A-.62*b,h,S,b,S*(.47+.19*m()),-g*Ht*.5+p+(m()-.5)*.73,.72+.311*m())}}}let l=le(Math.imul(e-27,466173)^Math.imul(i-1073,8406713));for(let c=0;c<8;c++){let h=s+l()*12,u=r+l()*12;if(he(h,u)<5.44||Nr(h,u)<6.14)continue;let f=.47+l()**2*2.41,d=It(h,u),p=ki(h,u,.62);if(p>1.24&&c<4){let v=Math.atan2(It(h-.6,u)-It(h+.6,u),It(h,u-.6)-It(h,u+.6));a(0,h,d-f*1.16,u,f*3.1,f*2.32,f*1.84,v,.741+.244*l())}else p<1.17&&a(1+Or(l()*7),h,d-.411*f,u,f*1.97,f*(.927+l()*.61),f*1.52,2*Ht*l(),.75+.24*l())}if(e>=-1&&e<1&&i>=-2&&i<=0)for(let[c,h,u,f,d,p,v,g]of[[5,-4.325,.45,-11.54,2.46,3.37,2.19,.27],[7,-.714,.35,-11.52,2.03,3.731,2.71,-.24],[6,-3.232,2.67,-12.29,1.017,1.28,.869,.82],[2,-.993,.13,-11.916,1.436,2.294,1.256,.29],[1,-3.11,.58,-11.182,1.726,.852,1.216,-.47],[6,-1.3,.457,-10.836,1.817,1.199,1.18,.842],[3,-1.964,-.472,-7.472,1.538,1.274,1.31,.64],[4,.51,-.14,-6.745,1.52,.91,1.348,-.372],[3,-3.435,-.616,-3.167,2.77,1.723,1.97,.52],[1,1.224,-.346,-3.423,1.45,.953,1.5,-.44],[7,-2.143,3.066,-12.484,.657,.653,.84,-.581],[4,-2.939,.53,-10.716,.677,.436,.641,.34],[4,-7.114,-2.374,6.844,2.562,2.789,2.756,-.482],[2,-6.772,-2.418,8.322,1.546,1.056,1.982,.584],[5,-2.343,-2.503,6.824,2.12,2.639,2.571,.631],[7,-2.494,-2.73,8.12,1.689,1.669,1.739,-.213],[6,-5.262,-1.031,6.024,.972,.874,1.046,.534],[3,-3.657,-1.263,6.246,1.136,1.179,.876,-.854],[6,-5.342,-2.489,7.724,1.194,.922,1.324,.652],[1,-3.172,-2.428,8.241,1.136,.813,1.137,.28],[4,-.917,-.431,-4.583,1.057,.613,.966,.705],[5,-3.691,-.603,1.48,2.23,1.538,1.763,.52]])a(c,h,u,f,d,p,v,g,.933)}sync(t,e,i,s,r=!1,o=!1){if(this.rev===s&&this.hq===r&&Nr(e-this.x,i-this.z)<1.38||(this.x=e,this.z=i,this.rev=s,this.hq=r,!this.sources.length))return;for(let h of this.sources)for(let u of h.layers)u.count=0;let a=this.transform,l=this.tint,c=0;for(let h of t){if(h.scan==null)continue;let{x:u,y:f,z:d,W:p,H:v,D:g,yaw:m,dye:_,scan:y}=h,x=Nr(e-u,i-d)-h.r;if(x>(o?37:39))continue;let w=o?x<5.1?1:2:r?x<22?0:1:x<(y===0?7.7:5.614)?0:x<16?1:2,A=this.sources[y].layers[w];A.count>=A.instanceMatrix.count||(a.position.set(u,f,d),a.rotation.set(0,m,0),a.scale.set(p,v,g),a.updateMatrix(),A.setMatrixAt(A.count,a.matrix),A.setColorAt(A.count,l.setRGB(_,_*(.953+.087*T1(u)),_*(.996+.084*S1(d)))),c+=A.geometry.index.count/3,A.count++)}this.tri=c;for(let h of this.sources)for(let u of h.layers)u.visible=u.count>0,u.visible&&(u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0,u.computeBoundingSphere())}};function Oo(n){let t=[];for(let[e,i,s]of n){let r=le(Math.imul(Math.floor(e*6171),98317)^Math.imul(Math.floor(i*4123),35789)),o=Math.atan2(hi(e,i).cx-e,6*Math.sin(i*.307))+(r()-.5)*1.81,a=s>.51&&r()<.62?2:1;for(let l=0;l<a;l++){let c=o+l*2.46,h=s+1.37+r()*1.58,u=Math.sin(c),f=Math.cos(c),d=e+u*h,p=i+f*h;if(n.some(([y,x,w])=>Math.hypot(d-y,p-x)<w+.89))continue;let v=Math.max(It(e,i)+1.84+r()*2.56+l*1.528,It(d,p)+1.61),g=.032+r()*.031,m=[e,v-.698,i],_=[e+1.234*u*h,v+.109,i+1.234*f*h];t.push({base:m,tip:_,x:d,y:v+g*.98,z:p,rad:g,yaw:c+(r()>.5?1:-1)*Ht*.5,key:d.toFixed(3)+"/"+p.toFixed(3)})}}return t}function zi(n,t,e=81723){let i=Math.imul(n+147,12582917)^Math.imul(t-317,4256249)^e;return i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0}function Vr(n,t,e){let i=le(e),s=(a,l)=>At(a,l,i()),r=[],o=13+Math.floor(s(0,7));for(let a=0;a<o;a++){let l=n+s(.52,11.48),c=t+s(.46,11.54),h=s(.148,.66);!Do(l,c)||he(l,c)<h+.849||ki(l,c,.416)>1.26||r.some(([u,f,d])=>Math.hypot(l-u,c-f)<d*1.23+h+1.2)||r.push([l,c,h])}return r}var{hypot:ul,abs:kb,cos:fl,sin:Vo,max:E1,min:zb}=Math,Db=`
 uniform float tTime;
 varying vec2 xy;
 varying vec3 P,N,tint;
 void main(){
    xy=uv;P=position;N=normal;
    #ifdef USE_INSTANCING
    P=(instanceMatrix*vec4(P,1.)).xyz;
    N=normalize(mat3(instanceMatrix)*normal);
    tint=instanceColor;
    #else
    tint=color;
    #endif
    float w=sin(P.x*1.066+P.z*.532+1.42*tTime)+.29*sin(tTime*2.695+P.z*4.56+P.y*2.97);
    P.xz+=vec2(.017,.023)*w*clamp(P.y*.25,0.,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,Ub=Pe+ti+`
 uniform sampler2D diffuseLeaf,normalLeaf,cutout;
 varying vec2 xy;
 varying vec3 P,N,tint;
 void main(){
   float d=distance(cameraPosition,P);
   float cut=texture2D(cutout,xy).r;
   if(cut<mix(.45,.255,smoothstep(3.,14.,d)))discard;
   vec3 leaf=texture2D(diffuseLeaf,xy).rgb;
   vec3 n=normalize(N),eye=normalize(cameraPosition-P);
   if(dot(n,eye)<0.)n=-n;
   vec3 b=texture2D(normalLeaf,xy).rgb-.5;
   n=normalize(n+vec3(b.x,b.y,b.z-.41)*.49);
   float f=pow(sat(dot(-eye,sun)),3.);
   float light=sunMask(P,1.);
   float floor=smoothstep(-.08,3.27,P.y);
   float trans=sat(-dot(n,sun));
   float lum=sat(dot(n,sun));
   float top=smoothstep(3.,11.,P.y);
   vec3 albedo=leaf*leaf*tint;
   vec3 indirect=skylight*(.73+.41*n.y)*vec3(.65,.78,.499)+fill*.56;
   vec3 direct=sunlight*sunLux*(.29+2.62*max(light,top*.36))*(lum+trans*(.77+1.09*f)+.19);
   float fres=p5(1.-sat(dot(n,eye)));
   float wax=pow(sat(dot(reflect(-sun,n),eye)),21.);
   vec3 c=albedo*(indirect+direct)*(.59+.41*floor);
   c+=skylight*.041*fres+sunlight*sunLux*light*wax*.183;
   gl_FragColor=vec4(film(c)+grain(),1.);
 }`;function C1(n,t,e,i,s,r,o,a){let l=le(71098),c=(S,b)=>At(S,b,l()),h=[.62,.66,.43],u=(S,b=!1)=>new Jt({uniforms:{...e,diffuseLeaf:e["t"+S],cutout:e["t"+S+"A"],normalLeaf:e["t"+S+"N"]},side:be,vertexShader:Db,fragmentShader:Ub,vertexColors:b}),f=[[.012,.005,.152,.415],[.158,.009,.347,.403],[.356,.004,.49,.371],[.508,.026,.655,.377],[.679,.01,.824,.426],[.009,.618,.193,.997],[.204,.562,.372,.998],[.408,.596,.581,.997]],d=[],p=[],v=[],g=[],m=u("fronds",!0);function _(){if(!d.length)return;let S=new de;S.setAttribute("position",new te(d,3)),S.setAttribute("color",new te(v,3)),S.setAttribute("uv",new te(p,2)),S.setIndex(g),S.computeVertexNormals();let b=new ie(S,m);b.name="Broadleaf canopy",n.add(b),d=[],v=[],p=[],g=[]}function y(S,b,M,P,U){let k=f[Math.floor(l()*f.length)],z=M*c(.72,1.355),B=z*(k[2]-k[0])/(k[3]-k[1]),C=fl(P)*z,I=Vo(P)*z,L=fl(b),N=Vo(b),W=c(-.83,.83),$=d.length/3,st=c(.151,.552),et=c(.44,.897)*U,q=c(.811,1.399)*U,Z=c(.48,.993)*U;for(let at=0;at<=2;at++)for(let V=0;V<2;V++){let vt=at/2,yt=B*(V-.5);d.push(S.x+L*C*vt+N*yt,S.y+vt*I-st*z*vt*vt+yt*W,S.z+N*C*vt-L*yt),p.push(At(k[0],k[2],V),At(k[3],k[1],vt)),v.push(et*(.62+.38*vt),q*(.62+.38*vt),Z*(.62+.38*vt)),at&&V&&g.push($-3,$-2,$,$-3,$,$-1),$++}}function x(S,b=.06){let M=1e6,P;for(let[k,z,B]of r){let C=ul(S.x-k,S.z-z)-B;C<M&&(M=C,P=j(k,S.y-.32-C*.23,z))}if(!P||M<.033)return;let U=P.clone().lerp(S,.51);U.y+=.19,U.z+=.126,o([P,U,S],[b*1.63,b,.31*b],h,6)}for(let[S,b,M,P]of i){let U=ul(S,M),k=j(S,b,M),z=U<11.5&&b<10;if(U>27||b>15.2)continue;(b<9.17||z)&&x(k,zb(.131,P*.046));let B=c(.19,6.27),C=z?9:5;for(let I=0;I<C;I++){let L=B+I*2.413,N=P*c(.52,.943),W=c(-.15,1.71),$=et=>j(S+N*et*fl(L+.13*et),b+et*W+.21*Vo(et*3.41),M+N*et*Vo(L+.13*et));o([k,$(.52),$(1)],[.027*P,.013*P,.002],h,z?6:4);let st=z?12:7;for(let et=0;et<st;et++){let q=.087+.903*et/(st-1),Z=L+(et%2?-1:1)*c(.24,1.19),at=$(q);if(z&&et%3===0){let V=P*c(.193,.39),vt=at.clone().add(j(fl(Z)*V,.19,Vo(Z)*V));o([at,vt],[.013,.002],h,4);for(let yt=1;yt<6;yt++)y(at.clone().lerp(vt,yt*.195),Z+(yt%2?-1:1)*.86,P*c(.083,.181),c(-.17,1.14),.86+q*.24)}y(at,Z,P*(z?c(.115,.231):c(.221,.391)),c(-.381,1.1),.69+.62*q)}}d.length>159e3&&_()}for(let S of s){S.y<8.4&&ul(S.x,S.z)<11.49&&x(S,.041);for(let b=0;b<7;b++)y(S,b*2.471,.27,c(-1.14,.89),1)}_();function w(S,b,M){let P=u(S),U=new _i,k=new ge;for(let z=0;z<b.length;z++){let B=b[z],C=new de,I=M.filter((N,W)=>W%b.length===z);if(!I.length)continue;C.setAttribute("position",new ce(B.p,3)),C.setAttribute("normal",new ce(B.n,3)),C.setAttribute("uv",new ce(B.uv,2)),C.setIndex(new ce(B.idx,1));let L=new ds(C,P,I.length);for(let N=0;N<I.length;N++){let[W,$,st,et]=I[N];U.position.set(W,$,st),U.scale.setScalar(et),U.rotation.set(c(-.22,.22),l()*Kt,c(-.29,.29),"YXZ"),U.updateMatrix(),L.setMatrixAt(N,U.matrix),k.setRGB(c(.49,.778),c(.853,1.26),c(.45,.83)),L.setColorAt(N,k)}L.name="Streamside "+S,n.add(L)}}let A=[],T=[];for(let S=0;S<54;S++){let b=c(-12.79,9.31),M=Ie(b)+(S%2?1:-1)*(je(b)+c(.26,1.63));if(!(ul(M,b)<1.42))for(let P=0;P<3;P++){let U=M+c(-.185,.185),k=b+c(-.185,.185);A.push([U,It(U,k)-.026,k,c(.489,1.52)])}}for(let S of a){if(ul(S.x,S.z)>10.31||S.r<.201||S.high<Nt(S.z)+.084)continue;let b=Math.floor(183*S.r*S.r);for(let M=0;M<b;M++){let P=c(0,Kt),U=c(.04,.61),k=S.x+S.r*U*fl(P),z=S.z+S.r*U*Vo(P),B=S.y+S.h*Math.pow(1-U*U,.54)-.024;T.push([k,B,z,c(1.16,2.92)])}}for(let S=0;S<231;S++){let b=c(-.509,.542),M=1.425+.135*E1(0,b-.284)-.124*E1(0,-b-.212),P=.27*b;kb(b)<.17||T.push([b,M-.012+c(-.008,.003),P+c(-.024,.033),c(.53,1.08)])}w("plants",t.plants,A),w("cushion",t.cushion,T)}var Zh=`
uniform vec4 waders[2];
void partLeaves(inout vec3 p,float flex){
   if(flex<=.0)return;
   for(int i=0;i<2;i++){
      vec4 w=waders[i];
      vec3 a=p-w.xyz;
      if(abs(w.w)<.001||a.y<.018||a.y>.586||abs(a.x)>.49||abs(a.z)>.49)continue;
      float side=sign(w.w);
      float lift=smoothstep(.019,.14,a.y)*(1.-smoothstep(.367,.582,a.y));
      float load=abs(w.w)*lift*flex;
      float edge=dot(a.xz,a.xz);
      float part=(1.-smoothstep(.004,.187,edge))*load;
      p.x+=side*.224*part;
      p.z+=a.z*.55*part;
      p.y-=min(.114,.744*a.y)*part;
   }
}
`;var $h=Zh+`
attribute vec4 bio;
attribute vec3 base;
varying vec4 id;
varying vec3 P,N,C;
uniform float tTime;
void main(){
 #ifdef USE_INSTANCING
 id=vec4(0.);P=(instanceMatrix*vec4(position,1.)).xyz;C=vec3(1.);N=normal;
 #else
 id=bio;C=base;P=position;N=normal;
 if((bio.z<1.5&&bio.z>.5)||bio.z==5.||bio.z==6.){
    partLeaves(P,bio.z==5.?bio.w:smoothstep(.0,.42,bio.y));
    float sw=sin(.92*tTime+position.x*.79+position.z*1.7)+.37*sin(tTime*1.71+position.y*2.);
    P.xz+=vec2(.017,.014)*sw*(bio.z==5.?.32:bio.y)*min(1.,max(0.,position.y*.60+.13));
 }
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,R1="varying vec4 id;uniform sampler2D tfernAlpha;void main(){if(id.z==5.&&texture2D(tfernAlpha,id.xy).r<.48)discard;gl_FragColor=vec4(1.);}",P1=Pe+wi+ti+`
varying vec3 P,N,C;
varying vec4 id;
uniform sampler2D tbark,tnormalBark,tsoil,tnormalSoil,tstones,tnormalStones,trock,tnormalRock,tfern,tfernAlpha,tfernNormal,tlitter,tmoss;
uniform float leafWet;
${Wh}
vec3 lin(vec3 c){return c*c;}
vec3 bump(vec3 normal,vec2 uv,vec3 raw,float amount){
 vec3 n=raw*2.-1.;
 n.xy*=amount;
 vec3 a=dFdx(P),b=dFdy(P);vec2 dx=dFdx(uv),dy=dFdy(uv);
 vec3 e=cross(b,normal),f=cross(normal,a);
 vec3 t=e*dx.x+f*dy.x, w=e*dx.y+f*dy.y;
 float k=inversesqrt(max(max(dot(t,t),dot(w,w)),1.e-15));
 return normalize(normal*max(.4,n.z)+k*(t*n.x+w*n.y));
}
void main(){
 if(mirrorCut>0.&&P.y<level(P.z)-.058)discard;
 vec3 view=P-cameraPosition;float d=length(view);view/=d;
 vec3 n=normalize(N);if(dot(view,n)>0.)n=-n;
 vec3 a=C;float k=id.z;float spec=.0,leaf=.0,ao=1.,gloss=16.,wet=0.;
 float proj=dot(view,sun);
 float fineFade=1.-smoothstep(4.,15.,d);
 float tNoise=texture(density3,P*.127).x;
 float mask=texture(density3,P*.043+vec3(0.,.32,.17)).x;
 if(k==5.){
   float cov=texture2D(tfernAlpha,id.xy).r;
   if(cov<.41)discard;
   vec3 fern=texture2D(tfern,id.xy).rgb;
   a=lin(fern)*C;leaf=1.;spec=.19;gloss=53.;
   n=bump(n,id.xy,texture2D(tfernNormal,id.xy).rgb,.52*fineFade);
   ao=.46+.52*clamp(id.w,0.,1.);
 }else if(k==1.||k==6.){
    vec2 uv=id.xy;float u=abs(uv.x),v=uv.y;
    float edge=smoothstep(.31,.97,u);
    float rib=(v-.182*u+.064*u*u+.044*v*u)*(11.+mod(id.w,14.));
    float fine=1.-smoothstep(.13,.68,fwidth(rib));
    float tear=hash12(vec2(floor(rib*.72)+id.w,93.1));
    if(k==1.&&u>.5+tear*.95&&abs(fract(rib*.72)-.5)<.042&&fine>.43)discard;
    float vein=exp(-abs(fract(rib)-.5)*31.)*fine,mid=exp(-u*82.);
    vec3 pat=mossPatch(tmoss,uv*vec2(.11,.16)+vec2(id.w*.017,.32));
    float freckles=valueN(id.xy*vec2(44.,134.)+id.w);
    a*=vec3(.54)+1.42*pat+.19*tNoise+.14*freckles+.156*sin(rib*6.283)*fine;
    a+=a*vec3(.84,.55,.24)*(vein+.91*mid+.39*edge);
    a*=.52+.52*smoothstep(.0,.64,v);
    n=normalize(n+vec3(.053,.041,.039)*(cos(rib*6.283)*fine+.53*freckles)+vec3(.0,.13,.09)*uv.x);
    leaf=1.;spec=.31;gloss=64.;
    float drop=length(fract(id.xy*vec2(29.,69.))-.5);
    spec+=(1.-smoothstep(.04,.14,drop))*step(.63,freckles)*1.4*leafWet;
    ao=.51+.47*smoothstep(.0,.52,P.y);
 }else if(k>2.3&&k<2.6){
    gl_FragColor=vec4(woodFinish(P,n,-view,1.,0.)+grain(),1.);return;
 }else if(k==2.){
    vec2 p=id.xy;
    float moss=smoothstep(.56,.78,tNoise*.65+.39*mask+.19*n.y+.13*(1.-smoothstep(.0,1.45,P.y)));
    vec3 bark=lin(texture2D(tbark,p).rgb)*C;
    vec3 herb=lin(mossPatch(tmoss,p*.631+P.xz*.12));
    vec3 ink=lin(texture2D(tbark,p*2.46+vec2(.32,.1)).rgb);
    a=mix(bark,ink*.65,.23);
    a=mix(a,herb*vec3(.61,1.04,.46),moss);
    n=bump(n,p,texture2D(tnormalBark,p).rgb,.86*fineFade);
    spec=.082;gloss=28.;
    ao*=.37+.63*smoothstep(-.04,1.3,P.y);
 }else if(k==0.){
    vec2 uv=P.xz;
    float soil=bank(P);
    float b=1.-smoothstep(-.07,.66,soil+.17*(tNoise-.5));
    float wetbank=1.-smoothstep(-.12,.21,P.y-level(P.z));
    vec3 dirt=texture2D(tsoil,uv*.428+mask*.023).rgb;
    vec3 forest=texture2D(tlitter,mat2(.86,-.52,.52,.86)*uv*.54+vec2(.19,.3)).rgb;
    vec3 gravel=texture2D(tstones,uv*.77).rgb;
    vec3 floorColor=mix(lin(dirt)*vec3(.63,.89,.76),lin(forest)*vec3(.85,.9,.69),smoothstep(.27,.73,tNoise*.56+.63*mask));
    a=mix(floorColor,lin(gravel)*vec3(.93,.89,.73),b);
    a*=.68+.58*tNoise;
    vec2 scale=mix(vec2(.428),vec2(.77),b);
    vec3 norm=mix(texture2D(tnormalSoil,uv*.428).rgb,texture2D(tnormalStones,uv*.77).rgb,b);
    n=bump(n,uv*scale,norm,1.04*fineFade);
    spec=.056+.127*wetbank;gloss=33.;ao=.69+.24*mask;
    wet=wetbank;
 }else if(k==4.){
    vec3 t=P*.84+id.w;
    vec3 ax=pow(abs(n),vec3(3.5));ax/=dot(ax,vec3(1.));
    vec3 stone=texture2D(trock,t.xz).rgb*ax.y+texture2D(trock,t.zy).rgb*ax.x+texture2D(trock,t.xy).rgb*ax.z;
    vec2 rockUV=ax.y>max(ax.x,ax.z)?t.xz:(ax.x>ax.z?t.zy:t.xy);
    n=bump(n,rockUV,texture2D(tnormalRock,rockUV).rgb,.75*fineFade);
    wet=1.-smoothstep(-.07,.196,P.y-level(P.z)+.12*(mask-.54));
    a=lin(stone)*C;
    float moss=smoothstep(.533,.796,tNoise*.61+.236*n.y+.206*mask)*(1.-wet);
    a=mix(mix(a,vec3(dot(a,vec3(.261,.64,.099)))*vec3(.86,.95,1.04),.57),lin(mossPatch(tmoss,t.xz*.54))*vec3(.31,.47,.255),moss*.683);
    spec=.067+.58*wet;gloss=47.;
    ao=.47+.52*id.y;
 }else{
   float t=id.y,x=id.x,r=abs(x);
   float warm=.5+.5*cos(id.w*2.751);
   vec2 st=vec2(x,t*3.)+vec2(fract(id.w*.721),fract(id.w*.451))*12.;
   float veins=(t-.149*r-.07*x*t+.036*r*r+.005*sin(31.*t+id.w))*10.5;
   float ridge=abs(fract(veins)-.5);
   float band=fwidth(veins);
   float detail=1.-smoothstep(.06,.481,band);
   float minor=(1.-smoothstep(.004,.051+.52*band,ridge))*detail*(1.-r*r);
   float mainRib=1.-smoothstep(.009,.049+fwidth(x),r);
   float fineDot=valueN(st*16.53);
   float stain=.418*valueN(st*3.81)+.419*valueN(st*8.6)+.163*fineDot;
   float end=smoothstep(.65,1.,r+.147*(stain-.51));
   vec3 dry=mix(vec3(.063,.029,.011),vec3(.181,.104,.043),.179*warm+.693*stain);
   a=mix(dry,C*vec3(.785,.582,.347),.193);
   a*=.79+.29*stain+.162*fineDot-.286*end;
   a+=vec3(.078,.045,.012)*(minor*.83+mainRib*(1.-.71*t));
   a*=1.-.48*smoothstep(.688,.872,stain+.147*r);
   spec=.012+.019*stain;ao=.83;
   float notch=valueN(vec2(t*36.8+id.w,sign(x)));
   if(r>.841+.159*notch+.159*(1.-detail))discard;
 }
 float l=sunMask(P,1.);float nd=dot(n,sun);
 float trans=leaf*pow(sat(proj),2.)*.74;
 float beam=l*(max(0.,nd)+leaf*.91*abs(min(nd,0.))+.058);
 vec3 gi=(.67+.39*n.y)*skylight*vec3(.53,.65,.5)+fill*vec3(.31,.39,.194);
 vec3 light=a*(1.-.37*wet)*(gi*ao+sunlight*sunLux*(beam*3.18+trans*l+leaf*.074));
 float fres=p5(1.-sat(dot(n,-view)));
 light+=spec*sunlight*pow(sat(dot(reflect(view,n),sun)),gloss)*1.75*l*sunLux;
 light+=skylight*(.48+.44*tNoise)*spec*(fres+.069)*(1.+.5*leafWet);
 float low=sat((level(P.z)-P.y)*6.);
 float flame=sin(P.x*22.+P.z*8.+tTime*2.13+5.*tNoise)*cos(P.z*12.-tTime*2.3+mask*19.);
 light+=vec3(.078,.137,.08)*low*pow(abs(flame),5.)*(.28+l);
 light=mix(light,light*vec3(.23,.45,.41)+vec3(.006,.033,.029),low);
 if(mirrorCut>.0){
   vec3 mist=mix(vec3(.27,.395,.353),vec3(.025,.058,.114),night);
   light=mix(light,mist,1.-exp(-d*.056));
 }
 gl_FragColor=vec4(film(light)+grain(),1.);
}`;var{abs:Zs,cos:Gi,sin:Oe,hypot:wn,max:ys,min:Go}=Math;function I1(n,t,e,i){let s=[],r=[],o=new WeakMap,a=!1,l=0,c=172463,h=le(c),u=(G,F)=>At(G,F,h()),f=(G,F)=>G.map(R=>R*F),d=[],p=[],v=[],g=[],m=[],_=[],y=[],x=[],w={...e,...i.u,rasterHeight:_t(820),infrared:_t(0),waders:_t([new me,new me]),draft:_t(new me),trails:_t(Array.from({length:12},()=>new me)),trailCount:_t(0),occupants:_t(Array.from({length:16},()=>new me(0,0,0,0))),leafWet:_t(1),mirrorCut:_t(0),worldToSun:_t(new fe),shadowForest:_t(null)},A=new Jt({side:be,uniforms:w,vertexShader:$h,fragmentShader:P1}),T=new jh(n,i,w),S=new Jt({side:be,uniforms:w,vertexShader:$h,fragmentShader:M1}),b=[];function M(G=!1,F=!1){if(!d.length)return;let R=new de;R.setAttribute("position",new te(d,3)),R.setAttribute("bio",new te(v,4)),R.setAttribute("base",new te(p,3)),R.setIndex(m),G?R.setAttribute("normal",new te(g,3)):R.computeVertexNormals(),R.computeBoundingSphere();let E=new ie(R,F?S:A);E.layers.enable(3),E.name="Selva "+b.length,n.add(E),b.push(E),d=[],p=[],v=[],m=[],g=[]}function P(G,F,R,E,Y,J){d.push(G.x,G.y,G.z),v.push(F,R,E,Y),p.push(...J)}function U(G,F,R,E){m.push(G,F,E,F,R,E)}function k(G,F,R,E=8,Y=2){let J=h()*26,pt=0,nt=j(1,0,0);for(let rt=0;rt<G.length;rt++){let lt=G[rt];rt&&(pt+=lt.distanceTo(G[rt-1]));let ut=G[Go(rt+1,G.length-1)].clone().sub(G[ys(0,rt-1)]).normalize();rt||(nt=Zs(ut.x)<.9?j(.97,.13,.03):j(.03,.98,.01));let Et=ut.clone().cross(nt).normalize(),ht=Et.clone().cross(ut);nt=ht;for(let wt=0;wt<=E;wt++){let Lt=Kt*wt/E,St=F[rt]*(1+.093*Oe(Lt*4+J)+.12*Gi(7*Lt+J+rt*.129)+.058*Oe(Lt*15+rt*.31)),Tt=d.length/3;P(lt.clone().addScaledVector(ht,Gi(Lt)*St).addScaledVector(Et,Oe(Lt)*St),wt/E*ys(1,Math.round(F[0]*4.6))+J,pt*.732+J,Y,J,R),rt&&wt&&U(Tt-E-2,Tt-E-1,Tt,Tt-1)}}}function z(G,F,R,E,Y,J,pt,nt=6,rt=1){let lt=Oe(F),ut=Gi(F),Et=h()*333,ht=u(-.33,.33),wt=d.length/3,Lt=u(.16,.36),St=u(-.26,.26),Tt=rt===3,qt=0,Gt=0;if(Tt){nt=9,E=Go(E,R*(.257+.062*Oe(Et*.315)));let Xt=It(G.x,G.z);qt=(It(G.x+.063,G.z)-Xt)/.063,Gt=(It(G.x,G.z+.063)-Xt)/.063,G.y=Xt+.0027}for(let Xt=0;Xt<=nt;Xt++){let X=Xt/nt,Pt=E*(.003+Math.pow(Math.max(Oe(X*Ht),0),.74)*(1+.22*Oe(X*3.11+Et))),mt=R*X*(.8+.2*Gi(Y)),bt=R*X*(Y-J*X);for(let Ut=-1;Ut<=1;Ut++){let Ft=Pt*Ut,se=Ft+St*X*X*R,Me=j(G.x+lt*mt-ut*se,G.y+bt+Ft*(ht+Oe(X*7+Et)*.14)-Zs(Ft)*Lt,G.z+ut*mt+lt*se);if(Tt){let Ve=Ft*(.137*Oe(X*11+Et)+ht*.333),ne=Zs(Ft)*(.026+.135*Gi(9*X+Et*.578));Me.y=G.y+qt*(Me.x-G.x)+Gt*(Me.z-G.z)+bt*.418+ne+Ve+R*.012*Oe(X*12.7+Et*.323)}P(Me,Ut,X,rt,Et,pt),Xt&&Ut>-1&&U(wt-4,wt-3,wt,wt-1),wt++}}}let B=[];function C(G,F,R,E){Ys(G,R)&&B.push([G,F,R,E,h()])}function I(){for(let[G,F,R,E,Y]of B){let J=i.ferns[Math.floor(h()*4)],pt=d.length/3,nt=h()*Kt,rt=u(.6,1.08),lt=Gi(nt),ut=Oe(nt),Et=f([.78,1.05,.56],rt);for(let ht=0;ht<J.p.length;ht+=3)d.push(G+(lt*J.p[ht]+ut*J.p[ht+2])*E,F+J.p[ht+1]*E,R+(-ut*J.p[ht]+lt*J.p[ht+2])*E),g.push(lt*J.n[ht]+ut*J.n[ht+2],J.n[ht+1],-ut*J.n[ht]+lt*J.n[ht+2]),v.push(J.uv[ht*2/3],J.uv[ht*2/3+1],5,dt(J.p[ht+1]*3.9+.22)),p.push(...Et);for(let ht of J.idx)m.push(pt+ht);d.length>238e3&&M(!0)}M(!0)}function L(G,F,R,E,Y=6,J=10){if(F<It(G,R)+1.9&&E>.3&&!Ys(G,R))return;if(!a&&E>1.22&&F>It(G,R)+1.05){s.push([G,F,R,E]);for(let lt=0;lt<4+J*9;lt++)h();return}let pt=j(G,F,R),nt=[u(.039,.082),u(.109,.224),u(.013,.07)],rt=h()*Kt;for(let lt=0;lt<J;lt++){let ut=E*u(.65,1.2);z(pt,rt+lt*2.4,ut,ut*u(.078,.197),.16+lt/J*1.07+u(-.04,.29),u(.28,.77),f(nt,u(.69,1.33)),Y)}}function N(G,F,R,E){if(!Ys(G,R))return;let Y=u(0,6.28);for(let J=0;J<7;J++){let pt=Y+J*2.41,nt=Oe(pt),rt=Gi(pt),lt=u(.53,1.42),ut=E*u(.52,1.13),Et=[u(.043,.099),u(.129,.251),u(.014,.044)],ht=wt=>j(G+ut*wt*nt,F+ut*wt*(lt-.69*wt),R+ut*wt*rt);k([0,.23,.47,.72,1].map(ht),[.007,.006,.005,.003,5e-4].map(wt=>wt*E),[.8,1.14,.48],4);for(let wt=0;wt<15;wt++){let Lt=.125+wt*.055,St=(.22+.22*Oe(Ht*Lt))*ut*(1-.66*Lt);for(let Tt of[-1,1]){let qt=pt+Tt*(1.25-.69*Lt+u(-.1,.1));z(ht(Lt),qt,St,St*.12,lt*.44-Lt*.37+u(-.09,.11),.51,f(Et,u(.67,1.31)),5)}}}}function W(G,F,R,E){R<-1.96&&R>-10.6&&G<.2&&G>-4.22&&(E=Go(E,ys(.389,F-4.11)));let Y=[],J=[],pt=u(0,6),nt=u(.011,.026);for(let rt=0;rt<=13;rt++){let lt=rt/13,ut=j(G+.113*Oe(pt+lt*4),F-lt*E,R+.16*Oe(lt*6.4+pt));rt||r.push(ut),Y.push(ut),J.push(nt*(1-lt*.58)),rt%2&&h()<.85&&z(ut,pt+rt*2.4,u(.086,.17),u(.035,.078),-.38,.65,[.046,.16,.046])}k(Y,J,[.49,.69,.32],5)}function $(G,F,R,E=!1){let Y=It(G,F),J=a?E:wn(G,F)<11.6,pt=u(11,23),nt=h()*6,rt=u(.5,2.71),lt=J?24:10,ut=St=>j(G+rt*St*Gi(nt)+Oe(St*4.52+nt)*St*.57,St*pt+Y-.116,F+rt*St*Oe(nt)+Oe(St*7.35+nt)*St*.31),Et=[],ht=[];for(let St=0;St<=lt;St++){let Tt=(St/lt)**1.56;Et.push(ut(Tt)),ht.push(R*(1-.64*Tt+.72*Math.exp(-Tt*16)))}let wt=f([.81,1.02,.82],u(.7,1.13));if(k(Et,ht,wt,J?24:11),a||ki(G,F)>.26){let St=ut(0),Tt=St.clone();Tt.y-=R*2.42+.436,k([Tt,St],[R*1.12,R*1.55],wt,J?16:10)}let Lt=[G,F,R*1.23];_.push(Lt),o.set(Lt,St=>ut(dt((St-Y+.116)/pt)));for(let St=0;St<(J?5:3);St++){let Tt=nt+St*1.61,qt=u(1.64,4.26),Gt=u(.36,.69),Xt=ut(Gt),X=Oe(Tt)*qt,Pt=Gi(Tt)*qt;k([Xt,Xt.clone().add(j(X*.36,.87,Pt*.36)),Xt.clone().add(j(X,1.64,Pt))],[R*.43,R*.24,R*.064],wt,8);let mt=Xt.x+X*.51,bt=Xt.z+Pt*.51;J&&St<2&&he(mt,bt)>.48&&W(mt,Xt.y+1,bt,(Xt.y-Y)*u(.47,1)),L(Xt.x+X,Xt.y+1.67,Xt.z+Pt,u(1.91,4.91),4,7)}if(J){for(let St=0;St<6;St++){let Tt=St*1.064+nt,qt=(Gt,Xt)=>{let X=G+Oe(Tt)*Gt*R,Pt=F+Gi(Tt)*Gt*R;return j(X,It(X,Pt)+Xt,Pt)};k([qt(.24,R*3.52),qt(1,R*1.86),qt(1.5,R*.73),qt(2.25,.13),qt(3.18,-.134)],[.48*R,.52*R,.391*R,.29*R,.16*R],wt,10)}if(J&&R>.29)for(let St=0;St<7;St++){let Tt=h()*.38+.067,qt=u(0,Kt),Gt=ut(Tt),Xt=Gt.x+Oe(qt)*R*.91,X=Gt.z+Gi(qt)*R*.91;E&&Gt.y<2.2||(St%4===1?C(Xt,Gt.y,X,u(.36,.67)):L(Xt,Gt.y,X,u(.162,.44),4,8),St%3===1&&Gt.y>3.2&&W(Xt,Gt.y,X,u(.7,1.49)))}}}let st=[0,2,4].map(G=>{let F=new Tr(1,G).attributes.position.array,R=new Map,E=[],Y=[];for(let J=0;J<F.length;J+=3){let pt=[F[J],F[J+1],F[J+2]].map(nt=>Math.round(nt*1e5)).join("/");R.has(pt)||(R.set(pt,E.length/3),E.push(F[J],F[J+1],F[J+2])),Y.push(R.get(pt))}return{arr:E,tri:Y}});function et(G,F,R,E,Y,J=!1){if(!J&&R>.29&&ci(G,F)>.487||Math.abs(G+2.12)<.46&&F>.35&&F<1.91&&R>.16||he(G,F)<.74&&(Math.abs(F+11.94)<.864||Math.abs(F+7.38)<.413||Nt(F-.3)-Nt(F+.3)>.522))return;let pt=st[R>.39?2:R>.13?1:0],nt=pt.arr,rt=u(.1,32),lt=u(-3,3),ut=u(.68,1.29),Et=Gi(lt),ht=Oe(lt),wt=d.length/3,Lt=f([.67,.73,.74],u(.61,1.17));Math.abs(G+.21)<R*1.25+.53&&Math.abs(F)<R+.508&&(Y=Go(Y,.071-E*1.11));let St=Y-E;for(let Tt=0;Tt<nt.length;Tt+=3){let qt=nt[Tt],Gt=nt[Tt+1],Xt=nt[Tt+2],X=1+.111*Oe(qt*3.71+Gt*4.31+rt)*Gi(Xt*4.38-rt)+.046*Oe(qt*13-Xt*5),Pt=qt*R*X,mt=Xt*R*ut*X,bt=Y+(Math.sign(Gt)*Math.pow(Zs(Gt),.76)*X+.119*qt-.071*Xt)*E;St=ys(St,bt),P(j(G+Et*Pt-ht*mt,bt,F+ht*Pt+Et*mt),qt,Gt*.42+.51,4,rt,Lt)}for(let Tt of pt.tri)m.push(wt+Tt);(R>.071||J)&&y.push({x:G,z:F,r:R*ys(1,ut),h:E,high:St,y:Y})}function q(G,F,R){if(!Ys(G,F))return;let E=It(G,F),Y=R*u(.8,1.03);L(G,E,F,R*.81,7,9),k([j(G,E,F),j(G+.064,E+Y,F)],[.007,.005],[.84,1.11,.24],5);for(let J=0;J<10;J++){let pt=J/10,nt=.58+J*3.29;z(j(G+.061,E+Y+R*pt*.21,F),nt,R*(.103-.068*pt),R*.034,.56+pt,.13,[.79,.038+pt*.133,.009],6,6)}}let Z=385,at=G=>G*.125-24;for(let G=0;G<Z;G++)for(let F=0;F<Z;F++){let R=at(F),E=at(G),Y=d.length/3;P(j(R,It(R,E),E),he(R,E),E,0,ci(R,E),[1,1,1]),G&&F&&U(Y-Z-1,Y-Z,Y,Y-1)}M(!1,!0);for(let[G,F,R]of[[1.16,-.043,.387],[-5.1,-2.44,.716],[-.92,3.24,.22],[3.34,-3.71,.547],[-7.94,-7.65,.463],[1.836,-8.621,.428],[-6.95,1.99,.456],[2.6,5.33,.448],[-7.52,6.68,.476]])$(G,F,R,!0);for(let G=0;G<235;G++){let F=u(-26,26),R=u(-27,23),E=u(.099,.638);wn(F,R)<4.7||!Do(F,R)||he(F,R)<1.24+E||ki(F,R,.46)>1.324||_.some(([Y,J,pt])=>wn(F-Y,R-J)<pt+E+.37)||($(F,R,E),d.length>22e4&&M())}M();let V=b.length;k([j(.368,1.429,.098),j(.56,1.466,.161),j(.65,1.473,.194),j(.845,1.47,.146),j(1.13,1.365,0)],[.031,.052,.063,.109,.198],[.66,.59,.43],22,2.451),k([j(-.509,1.365,-.145),j(-.614,1.348,-.185),j(-.79,1.302,-.226),j(-1,1.304,-.243),j(-1.26,1.35,-.34)],[.032,.046,.039,.022,.001],[.61,.48,.29],14,2.451),k([j(-.82,1.31,-.238),j(-.91,1.38,-.266),j(-.965,1.485,-.26)],[.018,.013,.002],[.68,.56,.39],8,2.451);for(let G=0;G<18;G++){let F=u(-1.14,-.49),R=j(F,1.342+u(-.019,.039),.31*F+.009);z(R,u(-2.84,.17),u(.064,.195),u(.023,.049),u(.19,.89),u(.24,.79),[.069,.19,.028],8)}for(let G=0;G<27;G++){let F=u(-.497,.636),R=j(F,1.426+.136*ys(0,F-.279)-.143*ys(0,-F-.28),.22*F+u(-.03,.04));if(!(Zs(F)<.166))for(let E=0;E<6;E++)z(R,u(0,6.28),u(.022,.069),u(.006,.015),u(.08,.78),.54,[.046,.155,.017],4)}for(let G=0;G<6;G++)L(.55+.065*G,1.46+.05*h(),.185+u(-.11,.07),u(.098,.188),6,8);for(let G=0;G<6;G++)x.push([-.7+.282*G,-.171+G*.075,.119,1.38]);M();for(let G=0;G<148;G++){let F=u(-22,18),R=h()>.5?1:-1,E=Ie(F)+R*(je(F)+u(-.36,.72)),Y=u(.109,.422);et(E,F,Y,Y*u(.51,.99),It(E,F)-Y*.166,!0)}for(let G=0;G<109;G++){let F=u(-18,15),R=Ie(F)+u(-1.53,1.53),E=u(.099,.337);G%3==1&&Zs(R-Ie(F))<.98||F>8.4||et(R,F,E,E*u(.55,.94),Nt(F)-E*u(.24,1.16))}for(let G=0;G<1300;G++){let F=u(-13,12),R=h()>.5?1:-1,E=Ie(F)+R*(je(F)+u(-.78,.49)),Y=u(.023,.116);et(E,F,Y,Y*u(.43,.91),It(E,F)+Y*.13)}for(let G=0;G<92;G++){let F=u(-18,18),R=u(-18,18),E=u(.29,.86);he(F,R)<1.84||wn(F,R)<4.1||ki(F,R)>.9||et(F,R,E,E*.91,It(F,R)-E*.23)}for(let G=-4;G<=4;G++){let F=-9.95+u(-.22,.23),R=Ie(F)+G*.49;G!==0&&G!==2&&G!==-3&&et(R,F,.46,.53,Nt(F)-.144)}M();for(let G=0;G<15;G++){let F=u(-12,-3),R=G%2?1:-1,E=Ie(F)+R*(je(F)+.646);W(E,It(E,F)+4.17+u(0,2.3),F,u(1.74,3.98))}for(let G=0;G<650;G++){let F=u(-19,19),R=u(-21,19),E=wn(F,R);he(F,R)<.62||E<1.76||ki(F,R,.35)>1.16||E<7&&h()<.62||L(F,It(F,R)-.06,R,u(.35,Go(E*.23,1.69)),E<8?7:4,8)}for(let G=0;G<37;G++){let F=u(-14,11),R=h()>.5?1:-1,E=Ie(F)+R*(je(F)+u(.8,3.3));wn(E,F)<2.15||N(E,It(E,F),F,u(.67,1.59))}M();for(let G=0;G<83;G++){let F=u(-16,14),R=G%2==0?1:-1,E=Ie(F)+R*(je(F)+u(.39,1.73));wn(E,F)<1.24||C(E,It(E,F)-.043,F,u(.66,1.69))}for(let G=0;G<41;G++){let F=u(-10,10),R=u(-13,10);he(F,R)<.31||wn(F,R)<1.4||C(F,It(F,R),R,u(.63,1.48))}for(let G=0;G<1530;G++){let F=u(-10,11),R=u(-12,12);he(F,R)<-.21||z(j(F,It(F,R)+.008,R),u(0,Kt),u(.05,.184),u(.013,.05),.32,.34,f([.199,.108,.044],u(.43,1.55)),4,3)}for(let G=0;G<382;G++){let F=u(-16,15),R=h()>.5?1:-1,E=Ie(F)+R*(je(F)+u(-.18,.92)),Y=It(E,F),J=f([.093,.164,.019],u(.62,1.31)),pt=h()*6.28;for(let nt=0;nt<10;nt++){let rt=E+u(-.077,.077),lt=F+u(-.077,.077);z(j(rt,It(rt,lt)-.02,lt),pt+nt*2.127,u(.046,.182),u(.005,.019),u(1,2.6),u(.46,1.24),J,4)}}for(let G of[-6.1,4.7])for(let F of[-7,4.8,-12.3])for(let R=0;R<4;R++)q(G+u(-.87,.87),F+u(-.55,.55),u(.64,1.45));for(let G=0;G<5;G++)q(1.9+u(.1,.63),-1.76+u(-.39,.41),u(.78,1.21));for(let G=0;G<5;G++)q(-3.5+u(-.1,.35),-4.89+u(-.34,.34),u(.72,1.61));for(let G=0;G<232;G++){let F=h()*Kt,R=u(12.7,25),E=Oe(F)*R,Y=Gi(F)*R;he(E,Y)<.83||!Do(E,Y)||L(E,It(E,Y)+u(-.01,6.6),Y,u(1.39,3.22),3,7)}for(let G=0;G<44;G++){let F=u(-9.7,8.8),R=u(-10,8);wn(F,R)<3.3||he(F,R)<.51||!Do(F,R)||L(F,It(F,R)+u(4.1,7.12),R,u(1.28,3.3),5,9)}C(.73,.042,-.46,1.14),C(-.76,It(-.76,-.22),-.22,.94);for(let G=0;G<6;G++)W(-4.23+u(-.73,.1),6.2,u(-3.49,-1.39),u(2.1,5.17));M(),I(),i.plants&&(C1(n,i,w,s,r,_,k,y),M());let vt=new He(2304,2304);vt.depthTexture=new ln(2304,2304,Ri);let yt=new Ci(-16,16,16,-16,.01,72);w.shadowForest.value=vt.depthTexture;let Mt=new Jt({uniforms:w,vertexShader:$h,fragmentShader:R1,colorWrite:!1,side:be});yt.layers.set(3);let Dt=j(-1,1,-1.7);function kt(G=Dt.x,F=Dt.z,R=n){Dt.set(G,It(G,F)+1.68,F),yt.position.copy(e.sun.value).multiplyScalar(39).add(Dt),yt.lookAt(Dt),yt.updateMatrixWorld(),w.worldToSun.value.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),R.overrideMaterial=Mt,t.setRenderTarget(vt);try{t.render(R,yt)}finally{t.setRenderTarget(null),R.overrideMaterial=null}}for(let G=-2;G<2;G++)for(let F=-2;F<2;F++)T.region(y,G,F);T.sync(y,0,1,0);function Ct(G){let F=[];for(let R of G){let[E,Y,J]=R,pt=wn(E,Y);if(!a&&(pt<1.6||ys(Zs(E),Zs(Y))>24.4))continue;let nt=Math.atan2(Ie(Y)-E,Y*.181)+u(-.741,.741),rt=J>.51&&h()<.56?2:1;for(let lt=0;lt<rt;lt++){let ut=nt+lt*2.59,Et=J+u(1.12,2.55),ht=Oe(ut),wt=Gi(ut),Lt=It(E,Y)+u(1.79,3.41)+lt*1.3,St=E+ht*Et,Tt=Y+wt*Et;if(Lt=ys(Lt,It(St,Tt)+1.62),G.some(([ne,$e,oi])=>wn(ne-St,$e-Tt)<oi+1.07)||wn(St,Tt)<1.85)continue;let qt=u(.032,.055),Gt=u(-.296,.296),Xt=[.657,.661,.476],X=(ne,$e)=>j(E+ht*ne*Et+wt*Gt*(1-ne)*ne,Lt+$e,Y+wt*ne*Et-ht*Gt*(1-ne)*ne),Pt=[X(0,-.693),X(.35,-.239),X(.6,-.098),X(.829,-.039),X(1,0),X(1.174,-.014),X(1.285,.096)],mt=o.get(R);mt&&Pt[0].copy(mt(Pt[0].y));let bt=[3.75,2.22,1.74,1.31,1,.619,.079],Ut=[],Ft=new Xi(Pt),se=[];for(let ne=0;ne<=24;ne++){let $e=ne/4,oi=Go(5,Math.floor($e)),ss=Ft.getPoint(ne/24);ss.y+=qt*.13*Oe(ne*1.67+E)*Oe(ne*.25*Ht),se.push(ss),Ut.push(qt*At(bt[oi],bt[oi+1],$e-oi))}if(k(se,Ut,Xt,16,2.451),(Math.round((E+Y)*721)&3)!==1){let ne=se[18],$e=Ut[18],oi=ne.x.toFixed(4)+"/"+ne.z.toFixed(4);F.push({x:ne.x,y:ne.y+$e*.976,z:ne.z,yaw:ut+Ht*.5,key:oi,auxiliary:!0})}let Me=Pt[2].clone().add(j(-wt*.42,.29,ht*.42));k([Pt[2],Me],[qt*.61,.007],Xt,6,2.451),L(Me.x,Me.y,Me.z,u(.109,.283),4,7);let Ve=Pt[Pt.length-1];L(Ve.x,Ve.y,Ve.z,u(.119,.25),4,6),F.push({x:St,y:Lt+qt*.976,z:Tt,base:[Pt[0].x,Pt[0].y,Pt[0].z],tip:[Ve.x,Ve.y,Ve.z],rad:qt,yaw:ut+(h()>.5?1:-1)*Ht*.5,key:St.toFixed(3)+"/"+Tt.toFixed(3)})}}return F}h=le(82621);let O=Ct(_);O.push({x:0,y:1.42,z:0,yaw:.07,key:"cedar"}),M(),B.length=0,r.length=0,s.length=0,kt();let Qt=b,Rt=_,gt=y;function xt(G,F,R){let E=G*12,Y=F*12;a=!0,h=le(R),b=[],_=[],y=[];let J=97;for(let lt=0;lt<J;lt++)for(let ut=0;ut<J;ut++){let Et=E+ut*.125,ht=Y+lt*.125,wt=d.length/3;P(j(Et,It(Et,ht),ht),he(Et,ht),ht,0,ci(Et,ht),[1,1,1]),ut&&lt&&U(wt-J-1,wt-J,wt,wt-1)}for(let lt=0;lt<J;lt++)for(let ut=0;ut<J;ut++){let Et=E+ut*.125,ht=Y+lt*.125,wt=(ut+lt*J)*3+1,Lt=ut&&ut<J-1?d[wt-3]-d[wt+3]:It(Et-.125,ht)-It(Et+.125,ht),St=lt&&lt<J-1?d[wt-J*3]-d[wt+J*3]:It(Et,ht-.125)-It(Et,ht+.125),Tt=1/Math.sqrt(Lt*Lt+St*St+.0625);g.push(Lt*Tt,.25*Tt,St*Tt)}M(!0,!0);let pt=he(E+6,Y+6)<10.1;for(let[lt,ut,Et]of Vr(E,Y,R))$(lt,ut,Et,_.length<3);let nt=Oo(_);for(let lt of nt){let ut=j(...lt.base),Et=j(...lt.tip),ht=j(lt.x,lt.y-.98*lt.rad,lt.z),wt=ut.clone().lerp(ht,.53);wt.y+=.202;let Lt=_.find(St=>St[0]===ut.x&&St[1]===ut.z);Lt&&ut.copy(o.get(Lt)(ut.y)),k([ut,wt,ht,Et],[3.1,1.69,1,.14].map(St=>St*lt.rad),[.65,.65,.48],11,2.451),L(Et.x,Et.y,Et.z,u(.119,.29),4,6)}for(let lt=0;lt<76;lt++){let ut=E+u(0,12),Et=Y+u(0,12);if(!Ys(ut,Et)||he(ut,Et)<.13||ki(ut,Et,.33)>1.287)continue;let ht=u(.245,1.484);lt<6?C(ut,It(ut,Et)-.024,Et,u(.976,1.585)):L(ut,It(ut,Et)-.031,Et,ht,5,7),lt<4&&q(ut,Et,u(.721,1.33))}for(let lt=0;lt<19;lt++){let ut=E+u(.34,11.66),Et=Y+u(.32,11.68),ht=u(.156,.837);he(ut,Et)>.32&&ki(ut,Et,.39)<.831&&et(ut,Et,ht,ht*u(.44,.91),It(ut,Et)-.211*ht)}if(pt)for(let lt=0;lt<121;lt++){let ut=Y+h()*12,Et=hi(E+6,ut),ht=Et.cx,wt=lt%2?1:-1,Lt=ht+wt*(Et.bw+u(-.584,.78));if(lt%9===0&&ut<6&&(Lt=ht+u(-1.45,1.446)),Lt<E||Lt>=E+12)continue;let St=lt%4===0?u(.1,.479):u(.034,.179);et(Lt,ut,St,St*u(.46,.97),It(Lt,ut)-St*.096),lt%8===0&&C(Lt+.29*wt,It(Lt+.29*wt,ut)-.06,ut,u(.918,1.49))}for(let lt=0;lt<145;lt++){let ut=E+h()*12,Et=Y+h()*12;z(j(ut,It(ut,Et)+.012,Et),u(0,6.28),u(.059,.19),u(.03,.063),.19,.18,[.129,.107,.032],4,3)}M(),I(),B.length=0,r.length=0,T.region(y,G,F);let rt={trunks:_,rocks:y,meshes:b,spots:nt,i:G,j:F};return a=!1,b=Qt,_=Rt,y=gt,rt}return{seed:c,fork:b[V],meshes:b,uniforms:w,shadow:kt,geology:T,trunks:_,rocks:y,blockers:x,ground:It,spots:O,patch:xt,center:Dt}}function Di(n,t,e=!1){let i=e?3:8,s=1/i,r=Math.floor(n*i)*s,o=Math.floor(t*i)*s,a=(n-r)*i,l=(t-o)*i,c=It(r+s,o),h=It(r,o+s);return a+l<1?It(r,o)*(1-a-l)+c*a+h*l:It(r+s,o+s)*(a+l-1)+c*(1-l)+h*(1-a)}var{min:Fb,max:Jh,floor:L1,abs:dl,sin:Ui,cos:Fn,hypot:k1,sqrt:F6}=Math,Nb=Zh+`
uniform float tTime;
attribute vec4 tuft;    // root in world coordinates, height
attribute vec4 blade;   // distance along a blade, transverse, tone, species
attribute vec4 variation; // yaw, sunbleach, density, patch hue
uniform float fieldRange;
uniform vec4 draft,trails[12];
uniform int trailCount;
varying float contact;
vec2 away(vec2 xy){return xy*inversesqrt(.00009+dot(xy,xy));}
varying vec3 P,N;
varying vec4 leaf;
varying float habitat;
void main(){
    vec3 p=position;
    float c=cos(variation.x),s=sin(variation.x);
    mat2 R=mat2(c,s,-s,c);
    float d=length(cameraPosition-tuft.xyz);
    float faded=1.-smoothstep(.748*fieldRange,fieldRange,d);
    float age=blade.x,seed=blade.z;
    float side=blade.y;
    float lightness=variation.y;
    float ph=dot(tuft.xz,vec2(.661,.378))+.391*sin(.893*tuft.z-.271*tuft.x);
    float gust=sin(ph-tTime*1.837)+.43*cos(1.323*ph-2.669*tTime)+.32*sin(tuft.z*.743+tTime*.517);
    float wave=sin(4.31*tTime+ph*3.181+1.34*seed+.764*variation.x);
    float turn=gust*.152+.083+.034*wave;
    float bend=turn*age*age;
    p.xz=R*p.xz;
    p.xz+=vec2(.84,.472)*bend;
    p.y-=.485*bend*bend;
    // Displace the tip, keeping roots buried. The bird pushes a much
    // wider cone of air than the tunnel a moving mouse parts in the grass.
    vec2 push=vec2(0.);
    contact=0.;
    vec2 delta=tuft.xz-draft.xz;
    float dy=draft.y-tuft.y;
    if(draft.w>.01&&dy<1.18&&dot(delta,delta)<1.31){
       float reach=1.-smoothstep(.22,1.16,dy);
       float brush=1.-smoothstep(.05,.861,length(delta));
       float power=draft.w*reach*brush;
       push+=away(delta)*power*(.91+.074*wave);
       contact=.47*power*brush;
    }
    if(d<14.5){
       for(int j=0;j<12;j++){
          if(j>=trailCount)break;
          vec4 m=trails[j];vec2 q=tuft.xz-m.xz;
          float dist2=dot(q,q);
          if(dist2<.0625){
             float pressure=m.w*(1.-smoothstep(.00082,.036,dist2))*(1.-smoothstep(10.,14.5,d));
             push+=away(q)*pressure*.746;
             contact+=.328*pressure;
          }
       }
    }
    float amount=min(1.,length(push));
    float flex=age*(.74+.26*age);
    p.xz+=push*(.629*flex/max(1.,length(push)));
    p.y*=1.-.797*amount*flex;
    p.y*=faded;
    p.xz*=.41+.59*faded;
    P=tuft.xyz+p*tuft.w;
    partLeaves(P,smoothstep(.0,.53,age));
    vec3 n=normal;
    n.xz=R*n.xz;
    n.y-=turn*age*.211;n.y-=dot(n.xz,push)*.584*flex;
    N=normalize(n);
    habitat=variation.z;
    leaf=vec4(age,side,mix(lightness,variation.w,.175)+.17*(seed-.5),blade.w);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Bb=Pe+ti+`
varying float contact;
varying vec3 P,N;
varying vec4 leaf;
varying float habitat;
void main(){
    if(mirrorCut>0.)discard;
    vec3 V=normalize(cameraPosition-P),n=normalize(N);
    if(dot(V,n)<0.)n=-n;
    float h=leaf.x,k=leaf.w;
    float temper=smoothstep(.134,.874,leaf.z);
    vec3 green=mix(vec3(.035,.108,.038),vec3(.117,.217,.063),temper);
    vec3 straw=mix(vec3(.136,.28,.071),vec3(.346,.369,.112),temper);
    vec3 pigment=mix(green,straw,smoothstep(.134,1.07,h+temper*.21));
    pigment*=mix(vec3(.675,.849,.969),vec3(1.),habitat);
    float edge=abs(leaf.y);
    float ridge=(1.-smoothstep(.011,.186+fwidth(edge),edge))*.1;
    pigment*=.846+ridge+.125*edge;
    if(k>.5)pigment=mix(vec3(.316,.304,.112),vec3(.683,.498,.176),temper);
    if(k>1.5)pigment=mix(vec3(.697,.72,.602),vec3(.926,.506,.156),smoothstep(.53,.64,leaf.z));
    if(k>2.5)pigment=vec3(.728,.369,.064);
    vec3 proj=(worldToSun*vec4(P,1.)).xyz*.5+.5;
    float inset=1.-smoothstep(.36,.495,max(abs(proj.x-.5),abs(proj.y-.5)));
    float blocked=smoothstep(-.001,.002,texture2D(shadowForest,proj.xy).x-proj.z+.002);
    float dap=texture(density3,P*.078+vec3(.71,.1,tTime*.002)).r;
    float light=(.196+.39*habitat+.186*smoothstep(.29,.81,dap))*(1.-inset*.357*(1.-blocked));
    float diffuse=dot(n,sun);
    float ao=.319+.666*smoothstep(.0,.861,h);
    float airy=pow(sat(dot(-V,sun)),3.);
    vec3 gi=skylight*(.476+.212*n.y)+fill*vec3(.303,.413,.167);
    vec3 lit=gi+sunlight*sunLux*(light*(.321+1.786*max(0.,diffuse)+1.36*max(0.,-diffuse)+.493*airy));
    vec3 color=pigment*lit*ao*max(.37,1.-contact);
    float shine=pow(sat(dot(reflect(-sun,n),V)),28.);
    color+=sunlight*sunLux*light*(.061*shine+.037*edge*airy)*h;
    gl_FragColor=vec4(film(color)+grain(),1.);
}`,Un=6,Yd=[32.4,17.6,8.51,19.4],Ob=[4.4,9.3,22.11,.714];function Vb(n){let t=le(92841+4211*n),e=[],i=[],s=[],r=[],o=(c,h,u,f,d,p,v,g,m,_=0)=>{let y=e.length/3;return e.push(c,h,u),i.push(f,d,p),r.push(v,g,m,_),y};function a(c,h,u,f,d,p,v,g){let m=Ui(c),_=Fn(c),y=m*f,x=_*f,w=.79*t()-.395,A=.287*t()-.127;for(let T=0;T<=p;T++){let S=T/p,b=u*S*S*(1.335-.335*S),M=A*S*S,P=y+m*b-_*M,U=x+_*b+m*M,k=h*S*(1-u*.331*S*S),z=d*(.873+.166*Ui(3.18*S))*(1-.936*S*S),B=c+w*S,C=Fn(B),I=Ui(B),L=.169+1.39*S*u,N=o(P-C*z,k,U+I*z,m,L,_,S,-1,v);o(P+C*z,k,U-I*z,m,L,_,S,1,v),T&&s.push(N-2,N-1,N,N,N-1,N+1),T===p&&g&&g(P,k,U)}}let l=[7,9,11,2][n];for(let c=0;c<l;c++){let h=t(),u=c*2.3999+t()*.953,f=.62+.481*t(),d=At(.166,.697,t()**.718),p=[.052,.037,.022,.0095][n]*At(.648,1.243,h);n===3?a(u,c?.812:1.213,c?.092:.162,.14,p,5,h,(g,m,_)=>{if(c===0)for(let y=0;y<13;y++){let x=y/13,w=u+y*2.418,A=.041*(1-.57*x),T=m+(x-.43)*.199,S=g+.028*x,b=_+.011*x,M=o(S,T,b,Ui(w),.4,Fn(w),.879,0,h,1);o(S+Fn(w)*A,T+.041,b+Ui(w)*A,Ui(w),.4,Fn(w),.914,-1,h,1),o(S+Fn(w-.51)*A,T+.078,b+Ui(w-.51)*A,Ui(w),.4,Fn(w),1,1,h,1),s.push(M,M+1,M+2)}else for(let y=0;y<6;y++){let x=y*Kt/6,w=Ui(x),A=Fn(x),T=o(g,m,_,w*.34,1,A*.34,.891,0,h,2);o(g+w*.037+A*.023,m+.01,_+A*.037-w*.023,w*.34,1,A*.34,.937,1,h,2),o(g+w*.061,m+.026,_+A*.061,w*.34,1,A*.34,1,0,h,2),o(g+w*.037-A*.023,m+.01,_+A*.037+w*.023,w*.34,1,A*.34,.937,-1,h,2),s.push(T,T+1,T+2,T,T+2,T+3);let S=o(g,m+.023,_,0,1,0,1,0,h,3);o(g+Ui(x)*.017,m+.004,_+Fn(x)*.017,0,1,0,1,0,h,3),o(g+Ui(x+1.048)*.017,m+.004,_+Fn(x+1.048)*.017,0,1,0,1,0,h,3),s.push(S,S+1,S+2)}}):a(u,f,d,.323*t(),p,[2,2,3][n],h)}return{p:e,n:i,idx:s,data:r}}var Ho=class{constructor(t,e){this.scene=t,this.world=e,this.cells=new Map,this.queue=[],this.shapes=Yd.map((i,s)=>Vb(s)),this.mats=Yd.map(i=>new Jt({uniforms:{...e.uniforms,fieldRange:_t(i)},vertexShader:Nb,fragmentShader:Bb,side:be})),this.last=j(9999,0,9999),this.next=0,this.initial=!0}build(t,e,i){let s=t*Un,r=e*Un,o=le(zi(t,e,26041+i*19961)),a=Math.ceil(Un*Un*Ob[i]),l=[],c=[];if(ci(s+3,r+3)===0&&ci(s,r)===0&&ci(s+6,r)===0&&ci(s,r+6)===0&&ci(s+6,r+6)===0)return null;let u=1e6,f=-1e6;for(let g=0;g<a;g++){let m=s+o()*Un,_=r+o()*Un,y=ci(m,_);if(y<.029)continue;let x=he(m,_);if(x<-.098)continue;let w=.5+.21*Ui(1.28*m+.73*_)+.172*Ui(3.64*_-m*.73)+.12*Ui(3.26*m-2.46*_),A=.5+.224*Fn(m*.481-_*.756)+.219*Ui(.938*_-.371*m)+.054*Ui(3.41*m+4.86*_),T=H(.034,.68,y)*(.64+.52*w)*H(-.07,.314,x);if(i===3&&(T*=H(.27,.826,w)*H(.157,.85,A)),o()>T)continue;let S=Di(m,_,this.air);if(S<Nt(_)+.011||dl(It(m+.172,_)-S)+dl(It(m,_-.172)-S)>.158+w*.061)continue;let M=H(0,.84,x),P=(.121+.204*w+.147*A+.23*(1-M))*At(.558,1.27,o())*(.67+.33*y),U=[1.076,.893,.786,1.464][i];l.push(m,S-.014-.013*P,_,Jh(.065,P*U)),c.push(o()*Kt,dt(.487*A+.196*w+.318*o()),y,o()),u=Fb(u,S),f=Jh(f,S)}if(l.length===0)return null;let d=new Er,p=this.shapes[i];d.setAttribute("position",new te(p.p,3)),d.setAttribute("normal",new te(p.n,3)),d.setAttribute("blade",new te(p.data,4)),d.setIndex(p.idx),d.setAttribute("tuft",new an(new Float32Array(l),4)),d.setAttribute("variation",new an(new Float32Array(c),4)),d.instanceCount=l.length/4,d.boundingSphere=new xi(j(s+3,(u+f)*.5+.244,r+3),k1(4.77,(f-u)*.5+1.11));let v=new ie(d,this.mats[i]);return v.name="River meadow • "+i,v.cell={i:t,j:e,lod:i},this.scene.add(v),v}update(t,e=!1){let i=dl(t.x-this.last.x)+dl(t.z-this.last.z);if(i>1.74||this.air!==e||dl(this.last.y-t.y)>3.74){let o=i>16.21;this.air=e,this.last.copy(t),this.queue=[];let a=L1(t.x/Un),l=L1(t.z/Un),c=Jh(0,t.y-It(t.x,t.z)),h=new Set;for(let u=0;u<4;u++){let f=e?[26,11.5,0,0][u]:Yd[u];if(this.mats[u].uniforms.fieldRange.value=Jh(1,f),f<=0||c>f+11)continue;let d=Math.ceil(f/Un)+1;for(let p=a-d;p<=a+d;p++)for(let v=l-d;v<=l+d;v++){let g=k1(p*Un+3-t.x,v*Un+3-t.z);if(g>f+5.89)continue;let m=(e?"A":"F")+p+","+v+","+u;h.add(m),this.cells.has(m)||this.queue.push({key:m,i:p,j:v,k:u,weight:g+.375*u})}}for(let[u,f]of this.cells)h.has(u)||(f&&(this.scene.remove(f),f.geometry.dispose()),this.cells.delete(u));this.queue.sort((u,f)=>f.weight-u.weight),this.initial=o}let s=performance.now(),r=this.initial?4.74:e?.761:1.482;for(;this.queue.length;){let{key:o,i:a,j:l,k:c}=this.queue.pop();if(this.cells.set(o,this.build(a,l,c)),performance.now()-s>r)break}this.initial=!1}};var{min:jd,max:Gr,floor:z1,ceil:D1,abs:Hr,exp:Gb,hypot:Hb}=Math;function U1(n,t,e){let i=!!n.aerial,s=i?528:844,r=i?53:24,o=i?202:77,a=i?.5625:.1875,l=i?218:83,c=[],h=[],u=[],f=[],d=z1((e-l)/a),p=D1((e+l)/a),v=n.rocks.filter(y=>y.scan!==0&&Hr(y.z-t)<46&&Hr(y.x-e)<46&&he(y.x,y.z)<2.4).map(y=>({...y,near:Nt(y.z),r:y.scan!=null?y.r*.644:y.r})).filter(y=>y.high>y.near-.077),g=[new Int32Array(p-d+1),new Int32Array(p-d+1)];function m(y){let x=2*y/s-1,w=t+x*(r+(o-r)*x*x),A=Nt(w),T=(Nt(w-.097)-Nt(w+.097))/.194,S=v.filter(z=>w>z.z-z.r*2-.23&&w<z.z+z.r*3+.79),b=Fr(w,e-l,e+l,i?2.66:1.23),M=[];for(let z of b){let B=i?1.77:1.06;z.bw<-B||M.push([Gr(d,z1((z.cx-z.bw-B)/a)),jd(p,D1((z.cx+z.bw+B)/a))])}let P=b.map(z=>{let B=(Li(z,w+.26).cx-Li(z,w-.26).cx)/.52;return{cx:z.cx,bw:z.bw,speed:dt(B,-2.3,2.3),wide:!z.i&&!z.type?Uo(w):H(1.81,6.65,z.bw)}}),U=g[y%2];return U.fill(-1),{spans:M,vertex:z=>{if(U[z-d]!==-1)return U[z-d];let B=z*a,C=50,I=0,L=0;for(let $ of P){let st=Hr(B-$.cx)-$.bw;if(st>C+1.8)continue;let et=H(1.8,-1.8,st-C);I+=($.speed-I)*et,L+=($.wide-L)*et,C=jd(st,C)}let N=Hr(B-e)<36&&Hr(w-t)<36?A-It(B,w):.054-.193*C,W=0;for(let $ of S){let st=w-$.z,et=B-$.x-.58*I*st,q=Gr(.044,$.r),Z=Hb(et,st)-q*.81,at=Gb(-Hr(Z)*9.4),V=st<0?0:Gr(0,1-Hr(et)/(q+st*.34))*Gr(0,1-st/(q*2.86+.36));W=Gr(W,(V*.66+at*.79)*dt(($.high-$.near+.052)*7))}return U[z-d]=c.length/3,c.push(B,A,w),h.push(Gr(0,N),T,jd(W,1),dt(T*2.36)),u.push(C,L,I),U[z-d]}}}let _=m(0);for(let y=1;y<=s;y++){let x=m(y),w=_.spans.concat(x.spans).sort((T,S)=>T[0]-S[0]),A=d;for(let[T,S]of w){let b=Gr(A,T);if(b>=S)continue;let M=_.vertex(b),P=x.vertex(b);for(let U=b+1;U<=S;U++){let k=x.vertex(U),z=_.vertex(U);f.push(M,P,k,M,k,z),M=z,P=k}A=S}_=x}return{points:c,flow:h,bed:u,indices:f}}var Wb=`
 attribute vec4 lot;
 attribute vec3 kinetic;
 uniform float tTime;
 varying vec4 v;
 varying vec3 P,flow;
 void main(){
    v=lot;
    float t=lot.y,s=lot.x-.5,launch=t*kinetic.x-tTime;
    float a=lot.z+launch*9.81;
    float curl=sin(a*.827+position.x*5.62)+.51*sin(2.18*a+7.42*s);
    float shiver=sin(a*3.14+lot.x*2.23)+.46*sin(5.153*a+6.717*s);
    float spread=kinetic.y*(.003+.035*t*t);
    P=position;
    P.x+=spread*(curl+.23*shiver)+.007*t*sin(a*4.47);
    P.z+=spread*(.76*shiver+.25*curl)+.014*sin(.57*a+5.3*s)*t;
    P.y+=.007*cos(.813*a+3.24*s)+.008*t*curl;
    flow=vec3(launch,kinetic.z,kinetic.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,qb=Pe+ti+`
 varying vec4 v;
 varying vec3 P,flow;
 void main(){
    if(mirrorCut>.5)discard;
    float u=v.x,t=v.y,seed=v.z,f=flow.x;
    float edge=abs(2.*u-1.);
    float line=P.x*.74+u*.074+.028*sin(6.33*f+seed)+.014*cos(11.46*f+P.x*3.51);
    float pocket=valueN(vec2(line*16.17+seed,f*5.11));
    line+=.027*(pocket-.5);
    float rip=texture(density3,vec3(line*.652,f*.526,seed*.61+tTime*.036)).r;
    float braid=texture(density3,vec3(line*2.42,f*.951,1.68+seed*.784)).r;
    float fine=texture(density3,vec3(line*5.46,f*1.677,seed*.43)).r;
    float bubble=texture(density3,vec3(line*8.11,f*4.53,seed*1.726)).r;
    float fleck=valueN(vec2(line*49.62+seed*5.61,f*12.74));
    float grain0=valueN(vec2(line*123.15+seed+2.18*fleck,f*31.13));
    float streak=.309*rip+.258*braid+.182*fine+.143*pocket+.108*fleck;
    float rim=1.-smoothstep(.249+.175*braid,.87+.13*fleck,edge+(grain0-.5)*.132);
    float tip=smoothstep(.54,.99,t);
    float weight=mix(.52,.263,tip);
    float strand=clamp((streak-.325)*2.514+.61*(bubble-.43)*tip+weight-.127,0.,1.);
    float alpha=rim*strand*v.w*smoothstep(.0,.088,t)*(1.-smoothstep(.897,1.012,t));
    alpha*=smoothstep(.183,.501,streak+.091*(1.-t))*(.712+.276*grain0+.159*fleck);
    alpha*=1.-.72*tip*smoothstep(.568,.791,.57*pocket+.43*bubble);
    if(alpha<.012)discard;
    vec3 view=normalize(cameraPosition-P);
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    if(dot(n,view)<0.)n=-n;
    n=normalize(n+vec3((fine-.5)*.716,(braid-.5)*.364,(bubble-.5)*.17));
    float spec=pow(sat(dot(view,reflect(-sun,n))),22.);
    float sheen=p5(1.-sat(dot(n,view)));
    float scatter=.327+.28*max(0.,dot(sun,n))+.242*pow(max(0.,dot(-view,sun)),2.);
    float whiten=sat(.078+.456*t+.673*smoothstep(.336,.774,streak)+.237*(bubble-.5)+.285*(grain0-.5)+.272*(pocket-.5)+.062*tip);
    vec3 dye=mix(vec3(.127,.271,.26),vec3(.773,.846,.856),whiten);
    vec3 c=dye*dye*(skylight*(.781+.36*max(.0,n.y))+fill*.39+sunlight*sunLux*scatter*(.661+.484*flow.y));
    c+=sunlight*sunLux*(.536*spec+.128*sheen+.227*smoothstep(.677,.868,.514*fine+.486*bubble));
    c+=skylight*.04*tip;
    gl_FragColor=vec4(film(c),min(.898,alpha));
 }`,Xb=`
 attribute vec4 drift;attribute vec3 birth,origin;
 varying vec2 tile;
 uniform float tTime,rasterHeight;
 varying vec4 v;
 void main(){
   float k=drift.w;
   float phase=tTime*birth.x+birth.y;
   float t=fract(phase),seconds=t/birth.x;
   float shift=sin(floor(phase)*15.04+birth.y*2.49);
   vec3 p=origin+vec3(.128*shift,0.,.124*cos(shift*5.19+birth.y*3.84));
   vec3 velocity=drift.xyz;
   velocity.xz+=vec2(shift,cos(shift+birth.y))*.31;
   p+=velocity*seconds;
   if(k<.5||k>1.5){
      p.y-=4.905*seconds*seconds;
      velocity.y-=9.81*seconds;
   }else{
      p.x+=sin(3.51*t+birth.y)*.176*t;
      p.y+=.243*sin(3.1415926*t);
   }
   vec4 q=viewMatrix*vec4(p,1.);
   float size=birth.z*((k>.5&&k<1.5)?.53+1.19*t:.713+.392*t);
   float pixel=2.*max(.046,-q.z)/(rasterHeight*projectionMatrix[1][1]);
   tile=position.xy;
   float coverage=clamp(size/pixel,.163,1.);
   if(k<.5||k>1.5){
      vec2 dir=(mat3(viewMatrix)*velocity).xy;
      float speed=max(.0001,length(dir));dir/=speed;
      q.xy+=vec2(dir.y,-dir.x)*tile.x*max(size,pixel*1.21)+dir*tile.y*max(pixel*1.26,size+.0042*speed);
   }else q.xy+=tile*size;
   gl_Position=projectionMatrix*q;
   float fog=smoothstep(.168,.786,-q.z)*(1.-smoothstep(19.,44.,-q.z));
   v=vec4(t,k,birth.y,coverage*fog);
 }`,Yb=Pe+`
 uniform highp sampler3D density3;uniform float mirrorCut;
 varying vec2 tile;varying vec4 v;
 void main(){
   if(mirrorCut>.5)discard;
   float r=dot(tile,tile);
   if(r>.25)discard;
   float opacity=sin(v.x*3.14159265)*v.w;
   vec3 c=vec3(.773,.849,.918)*(.342+.792*skylight)+sunlight*sunLux*.305;
   if(v.y>.5&&v.y<1.5){
      float p=texture(density3,vec3(tile*.114+v.z,.212*v.z+v.x*.098)).r;
      float q=texture(density3,vec3(tile*.349+v.z,.29*v.z+v.x*.187)).r;
      opacity*=.061*smoothstep(.243,.8,p*.683+q*.317)*(1.-smoothstep(.007,.244,r));
   }else {
      opacity*=(v.y>1.5?.622:.824)*(1.-smoothstep(.031,.244,r));
      c+=.651*sunlight*sunLux*smoothstep(.63,.877,sin(v.z*67.1+v.x*7.641));
   }
   gl_FragColor=vec4(film(c),opacity);
 }`,Kh=class{constructor(t,e,i=0,s=0){this.ribbons=new ie(new de,new Jt({uniforms:e,vertexShader:Wb,fragmentShader:qb,side:be,forceSinglePass:!0,depthWrite:!1,transparent:!0})),this.drops=new ie(new de,new Jt({uniforms:e,vertexShader:Xb,fragmentShader:Yb,transparent:!0,depthWrite:!1})),this.ribbons.name="Cascades • curtains",this.drops.name="Cascades • spray",this.ribbons.renderOrder=2,this.drops.renderOrder=3,this.drops.frustumCulled=!1,t.add(this.ribbons,this.drops),this.build(i,s)}build(t,e=0){let i=[],s=[],r=[],o=[],a=[],l=[],c=[],{sin:h,cos:u,sqrt:f,min:d,max:p}=Math;function v(y,x,w,A,T=null){if(y>9.45||x<t-36||y>t+36)return;let S=le(A),b=(C,I)=>At(C,I,S()),M=T?T.cx:Ie(y),P=(T?Li(T,x).cx:Ie(x))-M;if(Math.abs(M-e)>48||Math.abs(P)>5.7)return;let U=Nt(y),k=U-Nt(x),z=f(2*k/9.81),B=dt(k*.653,.49,1.31);for(let[C,I,L,N=1]of w){let st=function(q,Z,at,V,vt,yt,Mt,Dt,kt){a.push(q,Z,at),l.push(V,vt,yt,Mt),c.push(1/Dt,b(0,66),kt)},W=(x-y)*N,$=Math.round(7+I*10.4);for(let q=0;q<$;q++){let Z=q>3,at=I*(q===0?1.07:Z?b(.04,.224):b(.273,.673)),V=C+(q?b(-.49,.514):0)*I,vt=y+b(-.174,.042),yt=W*b(1.088,1.392),Mt=b(-.194,.196)*(Z?1.51:.814),Dt=b(.109,14.16),kt=(q===0?.58:Z?b(.547,.936):b(.526,.788))*L,Ct=Z?24:34,O=Z?4:q===0?12:8;for(let Qt=0;Qt<=Ct;Qt++){let Rt=Qt/Ct,gt=1-.36*h(2.731*Rt)+.276*Rt*Rt;for(let xt=0;xt<=O;xt++){let G=xt/O,F=G-.5,R=h(G*5.213+Dt)+.439*u(G*11.17+Dt),E=gt+.063*h(9*Rt+Dt),Y=M+V+P*Rt+Rt*Mt+F*at*E+.034*h(Rt*4.61+Dt),J=U+.009+.019*R-.034*Rt-k*Rt*Rt*1.069,pt=vt+Rt*yt+.117*R*(.116+.72*Rt)+at*(.054-.19*F*F),nt=i.length/3;i.push(Y,J,pt),s.push(G,Rt,Dt,kt),r.push(z,B,L),Qt&&xt&&o.push(nt-O-2,nt-1,nt,nt-O-2,nt,nt-O-1)}}}let et=Math.round((374+I*368)*d(1,k)*L);for(let q=0;q<et;q++){let Z=q%11===0,at=b(0,6.283),V=y+W*b(1.087,1.573),vt=M+P+C+I*b(-.712,.711),yt=b(.36,3.31)*Math.sqrt(d(1,k)),Mt=b(.044,1.61),Dt=Nt(V)+.012;Z?st(vt,Dt,V,b(-.369,.369),b(.024,.59)*B,b(.086,.714),1,b(.771,2.36),b(.416,1.28)*B):st(vt,Dt,V,u(at)*Mt,yt,.435+.788*h(at)*Mt,0,yt/4.905,b(.0037,.0153))}for(let q=0;q<et*.341;q++){let Z=b(.317,.926),at=b(-.64,.64),V=y+W*Z*b(1.156,1.568),vt=U-k*Z*Z+.019,yt=-9.81*z*Z*b(.56,1.046),Mt=(yt+f(yt*yt+19.62*p(.13,vt-Nt(x))))/9.81;st(M+P*Z+C+at*I,vt,V,at*.647,yt,W/z*b(.762,1.292),2,Mt,b(.0046,.0187))}}}v(-12.495,-11.372,[[-1.217,.408,.747,1.04],[-.679,.491,.921,.936],[-.221,.598,1.06,1.169],[.271,.287,.703,1.048],[.693,.496,.94,1.09],[1.057,.327,.663,.974]],518731),v(-7.83,-6.96,[[-1.169,.417,.576],[-.503,.654,.847],[.083,.677,1.036,1.197],[.829,.543,.83]],2974);for(let y=Math.floor(-t/36.4)-2;y<Math.floor(-t/36.4)+3;y++)for(let x of[0,10.32]){let w=x-(y+.832)*36.4,A=w>5.9?[[-1.839,.449,.562],[-1.166,.621,.927,1.17],[-.53,.358,.678,.938],[.132,.673,1.018,1.085],[.772,.673,.881,.947],[1.621,.637,.732,1.146]]:[[-.922,.738,.813],[-.119,.81,.973],[.84,.667,.823]];v(w,w+1.6016,A,368741+y*1313+Math.round(x*98))}function g(y,x,w){for(let A of Fr(y,e-40,e+40)){if(!A.type&&!A.i||A.bw<.75||Math.abs(A.cx-e)>40)continue;let T=Li(A,x),S=d(A.bw,T.bw)*.84;if(S<.59||Math.abs(T.cx-A.cx)>3.9)continue;let b=Math.imul(31097,A.i+11)^Math.imul(w,29683)^Math.imul(A.type,9073),M=le(b),P=[],U=d(7,Math.ceil(S*1.83));for(let k=0;k<U;k++){let z=S*(2*(k+.5)/U-1);he(A.cx+z,y)>-.11||he(T.cx+z,x)>-.11||M()<.24&&P.length||P.push([z,d(1.16,(1.17+.93*M())*S/U),.58+.471*M(),.92+.183*M()])}P.length&&v(y,x,P,b,A)}}t>-56&&t<37&&(g(-12.495,-11.372,671),g(-7.83,-6.96,809));for(let y=Math.floor(-t/36.4)-2;y<Math.floor(-t/36.4)+3;y++)for(let x of[0,10.32]){let w=x-(y+.832)*36.4;w<9.45&&Math.abs(w-t)<37&&g(w,w+1.6016,y*2+(x?1:0))}let m=new de,_=new Er;m.setAttribute("position",new te(i,3)),m.setAttribute("lot",new te(s,4)),m.setAttribute("kinetic",new te(r,3)),m.setIndex(o),_.setAttribute("position",new te([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),_.setIndex([0,1,2,2,3,0]),_.instanceCount=a.length/3,_.setAttribute("origin",new an(new Float32Array(a),3)),_.setAttribute("drift",new an(new Float32Array(l),4)),_.setAttribute("birth",new an(new Float32Array(c),3)),this.ribbons.geometry.dispose(),this.drops.geometry.dispose(),this.ribbons.geometry=m,this.drops.geometry=_}visible(t){this.ribbons.visible=this.drops.visible=t}};var jb=wi+`
uniform float tTime;
uniform mat4 reflectVP;
attribute vec4 flow;
attribute vec3 course;
varying vec3 riverInfo;
varying vec3 P;
varying vec4 flowData,mirror;
void main(){
  flowData=flow;P=position;riverInfo=course;
  float w=.005*sin(P.z*13.4-tTime*4.2+P.x*5.86)+.004*sin(P.x*11.3+P.z*8.17-tTime*3.1);
  P.y+=w*(.37+.55*flow.z+.29*flow.x);
  float river=course.y*smoothstep(.024,.46,flow.x);
  float pulse=.014*sin(P.z*2.75-P.x*1.09-2.52*tTime+.64*sin(P.x*2.06+P.z*.51));
  pulse+=.008*sin(P.z*4.18+P.x*1.83-3.39*tTime);
  P.y+=river*pulse;
  float jet=smoothstep(.107,1.142,flow.y);
  float curl=sin(5.36*P.x+.7*sin(P.x*2.13)+tTime*.314)+.539*sin(P.x*12.46-.77*tTime);
  P.y+=jet*(w*3.41-.053+.044*curl);
  P.z+=jet*(-.071+.067*curl);
  mirror=reflectVP*vec4(P.x,P.y,P.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Zb=Pe+wi+ti+`
uniform sampler2D reflected;
uniform vec4 rings[6],swimmers[3];
uniform float flying;
uniform vec3 bird;
varying vec4 mirror,flowData;
varying vec3 riverInfo;
varying vec3 P;
void main(){
   float dep=clamp(flowData.x*2.28,0.,1.),disturbed=flowData.z;
   vec3 I=P-cameraPosition;
   float d=length(I);I/=d;
   float localX=channel(P.z);
   float parent=1.-smoothstep(9.,25.,abs(P.x-localX));
   vec2 q=vec2(P.x-localX*parent,P.z);
   float river=riverInfo.y;
   float edge=1.-smoothstep(.27,1.941,-riverInfo.x);
   float t=tTime;
   float broadNoise=texture(density3,vec3(q.x*.22,q.y*.103-.044*t,t*.026)).x;
   vec3 detail=vec3(q.x*1.14+.038*broadNoise,q.y*1.7-.58*t,t*.145);
   // Blend two advected noise fields out of phase so the current follows
   // the bank tangent without stretching indefinitely at a river bend.
   float tick=t*.324;
   float a0=fract(tick),a1=fract(tick+.5);
   float push=(1.-parent)*riverInfo.z*.879;
   float w1=mix(texture(density3,detail-vec3((a0-.5)*push,0.,0.)).r,
                texture(density3,detail-vec3((a1-.5)*push,0.,0.)).r,abs(a0*2.-1.));
   float w2=texture(density3,vec3(q.x*.43+1.931,q.y*.913-.29*t,t*.035)).r;
   float w3=texture(density3,vec3(q.x*1.59,q.y*2.55-t*.86,t*.038)).r;
   float fallZ=P.z< -9.?-11.027:P.z<0.?-6.625:8.014;
   float stage=P.z< -9.?1.:P.z<0.?.662:1.227;
   float rimX=abs(q.x);
   vec2 impact=vec2(q.x,P.z-fallZ);
   float ring=abs(fract((q.x+.124*sin(q.x*3.44))/(.733*stage)+.41)-.5)*.733*stage;
   vec2 ringPoint=vec2(ring,impact.y*.714+.22*(broadNoise-.5));
   float range=length(ringPoint);
   float plume=parent*(1.-smoothstep(.084,.842*stage,range))*(1.-smoothstep(.894*stage,1.719*stage,rimX));
   float wavefront=sin(31.41*range-7.81*t+3.51*broadNoise)*plume;
   float a=(.063+disturbed*.113+.163*flowData.w)*mix(1.,.51,smoothstep(6.,16.,d));
   a*=1.-river*(.36-.17*edge);
   vec2 slope=(vec2(w1+.61*w3-1.61*w2,w3+w1*.43-1.43*broadNoise))*a;
   slope+=vec2(sin(10.*q.x+2.*q.y+t*1.36),sin(22.*q.y-6.*t+q.x*4.9))*.006;
   float longWave=cos(P.z*2.75-P.x*1.09-2.52*t+.64*sin(P.x*2.06+P.z*.51));
   float counter=cos(P.z*4.18+P.x*1.83-3.39*t);
   slope+=river*vec2(.018*longWave-.013*counter,-.034*longWave-.025*counter)*(.48+.62*broadNoise);
   slope+=vec2(.114*(w1-.46),.041*wavefront+.151*(w3-.5))*plume;
   float splash=0.;
   for(int i=0;i<6;i++){
     vec2 delta=P.xz-rings[i].xy;
     float age=t-rings[i].z;
     float r=length(delta);
     float front=r-age*.84;
     float amp=(1.-smoothstep(.0,1.56,age))*smoothstep(.0,.052,age)*exp(-abs(front)*10.)*rings[i].w;
     slope+=delta/max(.015,r)*sin(front*62.)*amp*.173;
     splash+=amp*.63;
   }
   float contact=0.;
   for(int i=0;i<3;i++){
      vec2 z=swimmers[i].zw,x=vec2(z.y,-z.x),diff=P.xz-swimmers[i].xy;
      if(i==2)diff*=.641;
      if(dot(diff,diff)>3.85)continue;
      float along=dot(diff,z),across=dot(diff,x);
      float tail=-along+.163;
      float crest=abs(across)-.137-.329*tail;
      float influence=exp(-9.811*abs(crest))*smoothstep(.01,.255,tail)*(1.-smoothstep(.48,1.89,tail));
      slope+=x*(.082*sign(across)*influence*sin(56.7*crest-.141*sin(t*3.08)))+z*(.034*influence);
      splash+=.317*influence;
      contact+=exp(-1.53*(across*across*35.713+along*along*8.779));
   }
   vec3 N=normalize(vec3(slope.x,1.,slope.y+flowData.y*.65));
   vec3 R=reflect(I,N);
   float facing=max(.0,-dot(I,N));
   float fres=.029+.971*p5(1.-facing);
   float light=sunMask(P,1.);
   vec2 uv=mirror.xy/mirror.w*.5+.5;
   uv+=slope*.52+vec2(w1-w3,w1-w2)*.0018;
   float obs=clamp(1.-smoothstep(.47,.54,max(abs(uv.x-.5),abs(uv.y-.5))),0.,1.)*step(0.,mirror.w);
   vec3 env=texture2D(reflected,clamp(uv,.003,.997)).rgb;
   env=mix(film(mix(haze,skylight,.33)*.41),env,obs);
   float pearl=smoothstep(.52,.72,w1*.47+.26*w2+.27*w3);
   vec3 tint=mix(vec3(.155,.354,.323),vec3(.049,.263,.262),dep)*(.91-.41*night);
   tint=mix(tint,mix(vec3(.14,.353,.291),vec3(.025,.176,.179),smoothstep(.205,1.08,flowData.x)),river*(1.-.644*night));
   tint+=skylight*.079*light;
   tint+=vec3(.087,.117,.059)*pearl*max(0.,1.-dep)*(.7+light);
   float spec=pow(sat(dot(R,sun)),132.);
   if(spec>.002){
      vec2 capillaries=vec2(texture(density3,vec3(q.x*6.38,q.y*9.63-t*3.02,t*.131)).x,
        texture(density3,vec3(q.x*7.62,q.y*4.51-t*1.51,t*.078)).x)-.5;
      vec3 halfWave=normalize(N+vec3(capillaries.x,.0,capillaries.y)*.239);
      vec3 trial=(worldToSun*vec4(P,1.)).xyz*.5+.5;
      float filtered=0.;
      vec2 kernel=vec2(.00073,.000112);
      for(int j=0;j<15;j++){
        kernel=mat2(-.73737,.67549,-.67549,-.73737)*kernel;
        vec2 st=trial.xy+kernel*sqrt(float(j)+.5)+capillaries*.002;
        filtered+=smoothstep(-.0013,.0013,texture2D(shadowForest,st).r-trial.z+.00048);
      }
      filtered=filtered/15.;
      light=mix(light,.157+.745*filtered,smoothstep(.002,.065,spec));
      float fine=pow(sat(dot(reflect(I,halfWave),sun)),439.);
      spec=.133*spec+.647*fine*smoothstep(.003,.22,spec);
   }
   float glint=pow(sat(dot(R,normalize(vec3(-.24,.339,-.891)))),21.);
   float sparkle=smoothstep(.62,.871,.48*w1+.23*w2+.29*w3);
   float pool=smoothstep(.11,.52,light);
   float glitter=(.041+1.15*sparkle)*(.42+.96*glint)*(.18+.82*pool);
   float glass=smoothstep(.394,.768,texture(density3,vec3(R.xz*1.171+vec2(.17,1.),R.y*.69+.067)).r);
   env+=mix(skylight*.297,sunlight*.363*sunLux,pool)*glass*max(.0,R.y+.25);
   float bias=pow(max(.0,dot(R,normalize(vec3(-.33,.32,-.83)))),20.);
   float reflection=clamp(.19+.114*river+fres*.91+light*.066,.0,1.);
   vec3 water=mix(tint,env,reflection);
   water+=sunlight*sunLux*(spec*1.91*light+.173*bias*(.31+light)+glitter);
   float riffle=flowData.w;
   float lace=texture(density3,vec3(q.x*1.86+broadNoise*.11,q.y*1.21-.86*t,t*.096)).r;
   float micro=texture(density3,vec3(q.x*4.6,q.y*3.64-1.74*t,t*.04)).r;
   float jet=smoothstep(.47,2.11,flowData.y);
   float pond=plume;

   float fan=parent*smoothstep(-.132,.136,impact.y)*(1.-smoothstep(.433,2.9*stage,impact.y))*(1.-smoothstep(1.24,1.98,rimX/stage));
   float roll=length(vec2(q.x*.599,impact.y-.239));
   float eddy=texture(density3,vec3(q.x*.971+.138*sin(roll*6.22-2.04*t)+.172*broadNoise,impact.y*.734-.427*t,1.43+roll*.156)).r;
   float crest=smoothstep(.39,.85,eddy*.63+micro*.37+.178*wavefront);
   float spray=disturbed*.683+.46*riffle+.18*pearl+splash+.562*pond;
   spray+=river*.226*edge*pearl;
   float cell=valueN(vec2(P.x*33.14+t*.91+2.4*lace,P.z*26.5-t*12.81+micro));
   float laceEdges=abs(eddy-.57+.216*(cell-.5));
   float spikes=(1.-smoothstep(.041,.102,laceEdges))*min(1.,fan+pond);
   float foam=smoothstep(.557,.979,lace*.458+micro*.234+spray*.437+cell*.089)*smoothstep(.04,.47,spray);
   float wake=smoothstep(.62,.91,texture(density3,vec3(q.x*3.29,q.y*.41-.246*t,3.11+t*.02)).r);
   foam+=wake*(.056+.22*disturbed);
   foam+=pond*(.17+.39*smoothstep(.32,.759,.36*lace+.37*micro+.27*cell))+.319*fan*crest+.211*spikes;
   foam+=smoothstep(.641,.849,eddy*.628+.264*micro+.291*lace)*.233*fan;
   water=mix(water,vec3(.854,.918,.933)*(.694+.231*light-.427*night+.069*(cell-.5)),sat(foam));
   float streak=texture(density3,vec3(q.x*1.813+.131*flowData.y,.36*P.z+.269*P.y+.754*t,t*.046)).r;
   vec3 aerated=mix(vec3(.087,.172,.176),vec3(.479,.603,.602),smoothstep(.227,.836,streak*.516+lace*.276+micro*.181))*(.819+.239*light-.433*night);
   water=mix(water,aerated,jet*(.811-.316*pond));
   float shade=exp(-dot(bird.xz-P.xz,bird.xz-P.xz)*3.2)*max(0.,1.-(bird.y-P.y)*.29);
   water*=1.-shade*flying*.48-.56*min(1.,contact);
   float alpha=clamp(.28+.28*dep+fres*.59+foam*.73+.31*spec+.5*jet,.3,1.);
   water=mix(water,film(haze*.48),river*smoothstep(24.,129.,d)*.72);
   gl_FragColor=vec4(water+grain(),alpha);
}`,Wo=class{geometry(t,e=0,i=0){let{points:s,flow:r,bed:o,indices:a}=U1(t,e,i),l=new de;return l.setAttribute("position",new te(s,3)),l.setAttribute("flow",new te(r,4)),l.setAttribute("course",new te(o,3)),l.setIndex(a),l}local(t,e,i,s,r){let o=Math.abs(this.axis-t)>(i.aerial?31:16)||Math.abs(e-this.center)>(i.aerial?21:10);(!!i.aerial!=!!this.air||o||!i.aerial&&r&&(Math.abs(e)>16||Math.abs(t)>16)&&this.rev!==s)&&(this.air=!!i.aerial,this.center=Math.round(e/12)*12,this.axis=Math.round(t/18)*18,this.rev=s,this.water.geometry.dispose(),this.water.geometry=this.geometry(i,this.center,this.axis),this.falls.build(this.center,this.axis),this.prev.y=1e4),this.active=this.water.geometry.index.count>0,this.water.visible=this.active,this.spray.visible=this.active&&Math.abs(t)<49&&Math.abs(e)<38,this.falls.visible(this.active)}constructor(t,e,i=0,s=0){let r=this.geometry(e,i,s);this.center=i,this.axis=s,this.rev=0,this.active=r.index.count>0;let o=this.target=new He(640,360,{depthBuffer:!0}),a=this.camera=new ii,l=this.rings=Array.from({length:6},()=>new me(0,0,-100,0)),c=this.u={...e.uniforms,swimmers:_t(Array.from({length:3},()=>new me(1e6,1e6,0,0))),reflectVP:_t(new fe),reflected:_t(o.texture),rings:_t(l),bird:_t(j()),flying:_t(0)};this.water=new ie(r,new Jt({uniforms:c,vertexShader:jb,fragmentShader:Zb,side:In,transparent:!0,depthWrite:!0})),this.water.renderOrder=1,t.add(this.water),this.ii=0,this.parity=0,this.prev=j(.7,112,.88),this.q0=new _e,this.debris(t),this.falls=new Kh(t,c,i,s)}splash(t,e,i,s=1){this.rings[this.ii++%6].set(t,e,i,s)}debris(t){let e=le(77514),i=[],s=[];for(let a=0;a<1e3;a++){let l=a%2?-11.289+e()*.876:-6.945+e()*1.14;i.push(Ie(l)+(e()*2-1)*je(l)*.81,Nt(l),l),s.push(e())}let r=new de;r.setAttribute("position",new te(i,3)),r.setAttribute("seed",new te(s,1));let o=new Jt({uniforms:this.u,depthWrite:!1,transparent:!0,vertexShader:`uniform float tTime;attribute float seed;varying float fade;
     void main(){vec3 p=position;float t=fract(tTime*(1.14+seed*1.5)+seed*291.);
      p.y+=4.*t*(1.-t)*seed*.131-.02;p.z+=t*seed*.4;fade=sin(t*3.14159)*seed;
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;gl_PointSize=clamp(16.*seed/-v.z,1.,4.);
     }`,fragmentShader:"varying float fade;void main(){gl_FragColor=vec4(.85,.93,.87,fade*.67*(1.-smoothstep(.09,.5,length(gl_PointCoord-.5))));}"});this.spray=new Mr(r,o),this.spray.renderOrder=2,t.add(this.spray)}resize(t,e){this.target.setSize(Math.min(880,Math.round(t*.5)),Math.min(570,Math.round(e*.5))),this.prev.y=100}reflect(t,e,i,s,r,o=!1){if(!this.active)return;this.u.bird.value.copy(s),this.u.flying.value=r?1:0;let a=this.prev.distanceTo(i.position)>.047||this.q0.angleTo(i.quaternion)>.022;if(this.air&&this.prev.y!==100&&this.prev.y!==1e4&&++this.parity%4||!this.air&&!a&&++this.parity%(o?5:r?2:3))return;this.prev.copy(i.position),this.q0.copy(i.quaternion);let l=this.camera,c=j();i.updateMatrixWorld(),i.getWorldDirection(c),l.position.copy(i.position),l.position.y=Nt(i.position.z)*2-l.position.y,c.y=-c.y,c.add(l.position),l.up.set(0,1,0).applyQuaternion(i.quaternion),l.up.y*=-1,l.lookAt(c),l.fov=i.fov+8,l.near=.045,l.far=this.air?46:i.far,l.aspect=i.aspect,l.updateProjectionMatrix(),l.updateMatrixWorld(),this.u.reflectVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let h=this.spray.visible;this.water.visible=this.spray.visible=!1,this.u.mirrorCut.value=1,this.falls.visible(!1),t.setRenderTarget(this.target),t.render(e,l),t.setRenderTarget(null),this.water.visible=!0,this.spray.visible=h,this.falls.visible(!0),this.u.mirrorCut.value=0}};var $b="varying vec2 V;void main(){V=uv;gl_Position=vec4(position.xy,0.,1.);}",pl=Pe+`
    varying vec2 V;uniform sampler2D tex,zMap,shadowForest;uniform mat4 viewProj,worldToSun;uniform vec3 eye;
    uniform vec2 pixel,fogPx,aimPoint;uniform float focus,density,volumeSteps,optic,factor,printQuality,archivePlane;
    uniform vec4 crop;
    uniform highp sampler3D density3;
    vec3 point(vec2 uv){
      vec4 p=viewProj*vec4(uv*2.-1.,texture2D(zMap,uv).x*2.-1.,1.);
      return p.xyz/p.w;
    }
    float focused(){
       float f=length(point(aimPoint)-eye);
       // Measure a small area at the selected focus point, never an object identity.
       vec2 dp=vec2(.0115,.018);
       float a=length(point(aimPoint+vec2(dp.x,0.))-eye);
       float b=length(point(aimPoint-vec2(dp.x,0.))-eye);
       float c=length(point(aimPoint+vec2(0.,dp.y))-eye);
       float d=length(point(aimPoint-vec2(0.,dp.y))-eye);
       float nearPair=min(min(max(a,b),max(c,d)),max(min(a,b),min(c,d)));
       if(nearPair>0.&&nearPair<f*.917)f=nearPair;
       // When revised geometry no longer covers the old focus point,
       // preserve its previous depth without overriding foreground occlusion.
       if(archivePlane>0. && f>archivePlane+.17)f=archivePlane;
       return max(.09,f);
    }
`,Jb=pl+wi+Wd+`
 uniform sampler2D streamFog;
 uniform vec2 fogOrigin;
 void main(){
   vec3 dir=point(V)-eye;float dist=length(dir);
   dir/=dist;
   float far=min(29.,dist);
   float frontal=sat(dot(dir,sun)),phase=.299+pow(frontal,6.)*1.29+pow(frontal,38.)*1.91;
   vec3 q=(worldToSun*vec4(eye,1.)).xyz*.5+.5,s=(worldToSun*vec4(dir,0.)).xyz*.5;
   vec3 mist=mix(vec3(.106,.182,.188),vec3(.171,.26,.32),1.-sat(amber));
   mist=mix(mist,vec3(.027,.055,.106),night);
   vec3 skyTint=mix(vec3(.457,.592,.588),vec3(.092,.153,.24),night);
   vec3 glow=sunlight*sunLux;
   float extinction=1.,scatter=0.,gold=0.,veil=0.;
   float j=fract(52.982*fract(dot((crop.xy+V*crop.zw)*(1./(fogPx*crop.zw)),vec2(.06711056,.00583715))));
   vec3 gust=vec3(tTime*.031,tTime*.0038,-tTime*.0162);
   vec2 beamBase=eye.xz-eye.y*sun.xz/max(.18,sun.y),beamDelta=dir.xz-dir.y*sun.xz/max(.18,sun.y);
   // Two axes in the plane normal to the sun. Along a sun ray the
   // projected canopy is stationary, including across sensor tiles.
   vec3 ac=normalize(vec3(sun.z,0.,-sun.x)),upLight=cross(sun,ac);
   vec2 baseST=vec2(dot(eye,ac),dot(eye,upLight));
   vec2 stepST=vec2(dot(dir,ac),dot(dir,upLight));
   float oblique=smoothstep(.267,.698,frontal)*(1.-night);
   float shafts=0.;
   float headroom=smoothstep(1.,3.9,density*7.);
   float dt=far/volumeSteps;
   for(int i=0;i<72;i++){
      if(float(i)>=volumeSteps)break;
      float tt=(float(i)+fract(j+.61803399*float(i)))*dt;
      vec3 p=eye+dir*tt;
      vec3 st=p*vec3(.091,.187,.081)+gust*.25;
      float variation=texture(density3,st).x;
      float low=texture(density3,st*vec3(.46,.85,.42)-gust*.057).r;
      float detail=texture(density3,st*vec3(1.85,2.42,2.11)+gust*.28).r;
      float h=max(0.,p.y-level(p.z));
      float land=exp(-abs(h-.57-.47*low)*1.52);
      float f=variation*.55+detail*.17+low*.38;
      float pockets=smoothstep(.37,.85,f);
      float basin=broad(p.z);
      float creek=1.-smoothstep(1.33+basin*4.23,5.+basin*6.3,abs(p.x-channel(p.z)));
      creek=max(creek,texture2D(streamFog,(p.xz-fogOrigin)/80.+.5).r);
      float thick=land*(.048+.219*creek)*pockets*(1.-.58*basin);
      vec3 plunge=p-vec3(-2.27,1.143,-10.819);
      thick+=.323*pockets*exp(-.32*dot(plunge,plunge)-.617*plunge.y*plunge.y);
      vec3 spray=p-vec3(-4.629,-1.416,8.236);
      float streamMist=exp(-.209*dot(spray,spray)-.911*spray.y*spray.y);
      thick+=.413*streamMist*(.13+.87*pockets);
      float haze2=(.023+low*.039+(.023+.079*low)*smoothstep(6.,21.,tt))*mix(1.,.31,smoothstep(4.,12.,h));
      float fog=density*(thick+haze2)*(1.-basin*.327)*smoothstep(.31,2.57,tt);
      vec3 sh=q+s*tt;
      float reach=1.-smoothstep(.404,.49,max(abs(sh.x-.5),abs(sh.y-.5)));
      float lit=mix(.24,step(sh.z-.0007,texture2D(shadowForest,sh.xy).x),reach);
      vec2 g=beamBase+tt*beamDelta;
      vec2 l0=g-vec2(-.84,-3.3),l1=g-vec2(-1.22,-6.73);
      float canopy=exp(-dot(l0,l0)*.39)+exp(-dot(l1,l1)*.38)*.8;
      float spread=texture(density3,vec3(g*.126,.562+tTime*.00132)*.73).r;
      float sunbreak=smoothstep(.398,.77,.79*spread+.26*canopy);
      float beam=(.31+.69*sunbreak)*canopy*(.61+.42*lit);
      beam+=.622*basin*sunbreak*smoothstep(.524,.84,spread)*lit;
      float mass=1.-exp(-fog*dt);
      float w=mass*extinction;
      if(oblique>.001 && lit>.001){
         // Natural breaks between clusters of leaves. Shadow texture is
         // tested in the same world space at every point of the volume.
         vec2 uv=baseST+stepST*tt;
         float sway=.00147*tTime;
         float leaves=textureLod(density3,vec3(uv*.258+.13,.078+sway),0.).x;
         float gap=textureLod(density3,vec3(uv*.749-.043,.55+sway),0.).r;
         float slot=smoothstep(.501,.737,.496*leaves+.307*gap+.197*spread);
         float glint=smoothstep(.476,.746,gap);
         float aer=.529+.591*smoothstep(.31,.767,variation);
         float trans=lit*(.417+.583*reach);
         shafts+=w*slot*(.472+1.173*glint)*trans*aer;
      }
      scatter+=w;
      gold+=w*(lit*(.66+.61*variation)+beam*(1.42+.46*variation))*mix(1.,.194,oblique);
      veil+=w*(pockets*land*.65+smoothstep(7.,20.,tt)*.38);
      extinction*=1.-mass;
   }
   vec3 a=mist*scatter+skyTint*veil*.695+gold*glow*phase*1.39;
   vec3 dust=mix(glow,glow*vec3(1.22,1.13,.922),sat(amber));
   a+=dust*shafts*oblique*(2.9+3.716*headroom)*(.742+.752*frontal);
   gl_FragColor=vec4(a,extinction);
 }
`,Kb=pl+`
  uniform sampler2D fogIn;
  void main(){
    vec4 center=texture2D(fogIn,V);
    vec4 sum=vec4(0.);float total=0.;
    float d=length(point(V)-eye);
    for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
       vec2 offset=vec2(float(i),float(j));
       vec2 at=V+offset*fogPx;
       vec4 q=texture2D(fogIn,at);
       float diff=abs(length(point(at)-eye)-d);
       float w=exp(-dot(offset,offset)*.276)/(1.+diff*diff*3.4+39.*abs(center.a-q.a));
       sum+=q*w;total+=w;
    }
    gl_FragColor=sum/total;
  }
`,Qb=pl+`
   uniform sampler2D fogTex;
   void main(){
     vec3 delta=point(V)-eye;
     float d=length(delta);vec3 ray=delta/d;
     vec2 p=V/fogPx-.5,j=floor(p),ratio=fract(p);
     vec4 cloud=vec4(0.);
     float wsum=0.;
     for(int i=0;i<2;i++)for(int k=0;k<2;k++){
       vec2 off=vec2(float(i),float(k)),tc=(j+off+.5)*fogPx;
       float diff=abs(length(point(tc)-eye)-d);
       vec2 falloff=1.-abs(off-ratio);
       float w=(falloff.x*falloff.y+.014)/(1.+24.*diff*diff);
       cloud+=texture2D(fogTex,tc)*w;wsum+=w;
     }
     cloud/=max(.0000001,wsum);
     if(d<.86)cloud=mix(vec4(.0,.0,.0,1.),cloud,smoothstep(.42,.86,d));
     vec3 col=texture2D(tex,V).rgb;
     vec3 north=texture2D(tex,V+vec2(0.,pixel.y)).rgb,south=texture2D(tex,V-vec2(0.,pixel.y)).rgb;
     vec3 east=texture2D(tex,V+vec2(pixel.x,0.)).rgb,west=texture2D(tex,V-vec2(pixel.x,0.)).rgb;
     vec3 lum=vec3(.268,.604,.128);
     float here=dot(col,lum),h=dot((north+south)*.5,lum),v=dot((east+west)*.5,lum);
     float edge=max(abs(h-here),abs(v-here));float isolate=abs(here-.5*(h+v));
     vec3 adjacent=(north+south+east+west)*.25;
     col=mix(col,adjacent,.286*smoothstep(.036,.16,edge)+.21*smoothstep(.147,.415,isolate));
     float ref=focus>0.?focus:focused();
     float diffPlane=abs(1./max(d,.04)-1./ref);
     float blur=min(3.3,diffPlane*1.69);
     vec3 bloom=vec3(0.),soft=vec3(0.);
     vec2 dir=vec2(0,1);
     for(int i=0;i<8;i++){
        dir=mat2(.707,-.707,.707,.707)*dir;
        vec2 offset=pixel*dir;
        if(optic==0.)soft+=texture2D(tex,V+offset*blur).xyz;
        vec3 l=texture2D(tex,V+offset*(4.+float(i)*2.02)).xyz;
        bloom+=l*smoothstep(.645,.984,dot(l,vec3(.28,.61,.11)));
     }
     if(optic>0.){
        // Thin lens projection in millimetres. Use the full sensor coordinates even for an off-axis tile.
        vec2 sensor=1./(crop.zw*pixel);
        float aperture=mix(3.92,6.32,smoothstep(95.,570.,optic));
        float circle=optic*optic*max(sensor.x,sensor.y)/(72000.*aperture);
        float delta=max(0.,diffPlane-.00026-.035/(ref*ref));
        // A blur radius in sensor units keeps the same out-of-focus
        // silhouette between the 1440 proof and the tiled 8K exposure.
        float cap=min(factor>1.?128.:14.,max(sensor.x,sensor.y)/120.);
        blur=min(cap,delta*circle);
        if(blur>.132){
           vec2 coord=(crop.xy+V*crop.zw)*sensor;
           float phase=6.283*fract(52.982*fract(dot(coord,vec2(.06711056,.00583715))));
           vec2 unit=vec2(cos(phase),sin(phase));
           float sum=1.;
           vec3 disc=col;
           // The handheld finder stays light. Only reconstructed photographs
           // pay for a more even aperture and cleaner backlit foliage.
           int cnt=factor>1.?(blur>36.?61:35):(printQuality>.5?37:15);
           for(int i=0;i<61;i++){
              if(i>=cnt)break;
              unit=mat2(-.73737,.67549,-.67549,-.73737)*unit;
              float radius=sqrt((float(i)+.426)/float(cnt));
              vec2 tap=V+pixel*unit*blur*radius;
              vec3 light=texture2D(tex,tap).rgb;
              float t=max(.04,length(point(tap)-eye));
              float rad=abs(1./t-1./ref);
              float weight=smoothstep(.0,.41,rad/max(.0001,delta))*(.624+.657*dot(lum,light)+.46*smoothstep(.584,.977,dot(lum,light)));
              disc+=light*weight;sum+=weight;
           }
           col=mix(col,disc/sum,smoothstep(.14,1.42,blur));
        }
     }else col=mix(col,soft*.125,.67*smoothstep(.09,1.08,blur));
     // Preserve the contrast of white down under a sun shaft. Glare
     // should spread into the surrounding shadows, with gentle rolloff
     // inside the already bright part of the frame.
     float gain=.0122*(1.-.811*smoothstep(.47,.896,here));
     col+=bloom*gain;
     float frontal=sat(dot(ray,sun));
     float polar=smoothstep(46.,269.,optic)*(.699-.28*smoothstep(.8,1.5,density));
     polar*=1.-smoothstep(16.,31.,d);
     vec3 radiant=col*col*mix(cloud.a,1.,polar)+cloud.rgb*(1.-polar);
     radiant+=sunlight*pow(frontal,27.)*sunLux*.089*(1.-exp(-d*.44))*(1.-polar);
     col=sqrt(max(vec3(.0),radiant));
     col=max(vec3(0.),(col-.055)*1.071);
     col=(col-.5)*1.041+.5;
     vec3 br=max(col-.851,vec3(.0));
     col=min(vec3(.851),col)+br/(1.+4.391*br);
     vec2 uv=crop.xy+crop.zw*V-.5;col*=1.-.47*dot(uv,uv);
     gl_FragColor=vec4(pow(max(vec3(.0),col),vec3(1.035,1.019,1.028))+grain(),1.);
   }`,Qh=class{constructor(t,e,i){let s=i.uniforms,r=new ie(new yn(47,26,16),new Jt({uniforms:s,side:bi,depthWrite:!1,vertexShader:"varying vec3 V;void main(){V=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Pe+`
    varying vec3 V;uniform highp sampler3D density3;
    void main(){vec3 v=normalize(V);float f=sat(dot(v,sun));
      vec3 p=v*1.46+vec3(.0,.1,tTime*.004);
      float cloud=smoothstep(.31,.69,texture(density3,p*.68).x*.67+texture(density3,p*2.7).x*.33);
      vec3 c=mix(horizon*.65,zenith,smoothstep(.0,.82,v.y));
      c=mix(c,mix(vec3(.86,.847,.788),vec3(.069,.093,.158),night),cloud*.77);
      c+=sunlight*sunLux*(pow(f,8.)*.64+pow(f,115.)*2.5+pow(f,550.)*18.);
      gl_FragColor=vec4(film(c),1.);}`}));r.frustumCulled=!1,r.renderOrder=-4,e.add(r);let o=new He(2,2,{depthBuffer:!0,samples:4});o.depthTexture=new ln(2,2,Ri),this.target=o;let a=new He(2,2,{depthBuffer:!1,type:t.extensions.has("EXT_color_buffer_float")?Hs:Yi}),l=a.clone(),c=new Ci(-1,1,1,-1,0,1),h=this.u={...s,tex:_t(o.texture),zMap:_t(o.depthTexture),viewProj:_t(new fe),eye:_t(j()),pixel:_t(new Yt),focus:_t(1),archivePlane:_t(0),aimPoint:_t(new Yt(.5,.5)),optic:_t(0),printQuality:_t(0),factor:_t(1),crop:_t(new me(0,0,1,1)),probe:_t(new Yt),useFocus:_t(0),fogIn:_t(a.texture),fogTex:_t(l.texture),fogPx:_t(new Yt),density:_t(1),volumeSteps:_t(30)},u=new Uint8Array(160*160),f=new To(u,160,160,Ws);f.minFilter=f.magFilter=Vi,h.streamFog=_t(f);let d=new Yt(1e25,1e25);h.fogOrigin=_t(d);function p(P){let U=12*Math.round(P.x/12),k=12*Math.round(P.z/12);if(!(d.x===U&&d.y===k)){d.set(U,k);for(let z=0,B=0;z<160;z++)for(let C=0;C<160;C++){let I=he(U+(C-79.5)*.5,k+(z-79.5)*.5),L=Math.min(1,Math.max(0,(4.36-I)*.196));u[B++]=Math.round(226*L*L*(3-2*L))}f.needsUpdate=!0}}function v(P){let U=new on;return U.add(new ie(new di(2,2),new Jt({uniforms:h,depthWrite:!1,depthTest:!1,vertexShader:$b,fragmentShader:P}))),U}let g=v(pl+wi+x1),m=v(Jb),_=v(Qb),y=v(Kb),x=v(pl+`
     uniform vec2 probe;uniform float useFocus;
     void main(){
       float d=floor(clamp((useFocus>.5?focused():length(point(probe)-eye))*800.,0.,65535.)+.5);
       gl_FragColor=vec4(floor(d/256.)/255.,mod(d,256.)/255.,.0,1.);
     }`),w=new He(1,1,{depthBuffer:!1}),A=new Uint8Array(4);this.readDepth=(P,U,k=!1)=>{let z=t.getRenderTarget();return h.probe.value.set(P,U),h.useFocus.value=+k,t.setRenderTarget(w),t.render(x,c),t.readRenderTargetPixels(w,0,0,1,1,A),t.setRenderTarget(z),(A[0]*256+A[1])/800},this.size=(P,U,k=1)=>{let z=k>1?.5:k<0?.43:k<.82?.335:.485,B=k<0?0:4;o.samples!==B&&(o.dispose(),o.samples=B),s.rasterHeight.value=U,o.setSize(P,U),h.pixel.value.set(1/P,1/U),a.setSize(Math.ceil(P*z),Math.ceil(U*z)),l.setSize(a.width,a.height),h.fogPx.value.set(1/a.width,1/a.height),h.volumeSteps.value=k>1?72:k<0?15:k<.8?20:h.printQuality.value>.5?54:30},this.scene=e,this.draw=(P,U,k=null)=>{if(P.updateMatrixWorld(),h.viewProj.value.multiplyMatrices(P.matrixWorld,P.projectionMatrixInverse),p(P.position),h.eye.value.copy(P.position),h.focus.value=U,t.setRenderTarget(o),t.render(this.scene,P),s.infrared.value>.5){t.setRenderTarget(k),t.render(g,c);return}t.setRenderTarget(a),t.render(m,c),t.setRenderTarget(l),t.render(y,c),t.setRenderTarget(k),t.render(_,c)};let T=le(91),S=new Float32Array(1300*3);for(let P=0;P<S.length;P+=3)S[P]=T()*12-6,S[P+1]=T()*5,S[P+2]=T()*12-6;let b=new de;b.setAttribute("position",new ce(S,3));let M=new Mr(b,new Jt({transparent:!0,blending:Ya,depthWrite:!1,uniforms:s,vertexShader:`uniform float tTime;varying float b;void main(){
    vec3 p=position+12.*floor((cameraPosition-position)/12.+.5);p.x+=sin(p.z+tTime*.47)*.28;p.y+=sin(tTime*.71+p.x*6.)*.11;p.z+=.24*cos(tTime*.37+p.y);
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    b=(.46+.37*sin(p.x*7.+tTime))*smoothstep(.38,1.1,-v.z);
    gl_PointSize=clamp(7./max(.1,-v.z),1.4,8.);
   }`,fragmentShader:"varying float b;void main(){gl_FragColor=vec4(1.,.85,.38,b*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));}"}));M.frustumCulled=!1,e.add(M)}};var{max:qo,min:oA,hypot:$d,sin:N1,cos:tw,abs:F1}=Math,Zd=.072,ew=1.86;function iw(n,t,e,i=!1){let s=n.y,r=s,o=-1,a=0,l=s,c=!1,h=i?2.03:1.81,u=n.walls.filter(([d,p,v])=>F1(d-n.x)<h+v+.4&&F1(p-n.z)<h+v+.4),f=(d,p=0)=>n.floor(n.x+d*t-e*p,n.z+d*e+t*p);for(let d=1;d*Zd<=h;d++){let p=d*Zd,v=n.x+p*t,g=n.z+p*e,m=f(p),_=m;for(let[S,b,M,P]of u){let U=$d(S-v,b-g)-M;if(!(U>.223))if(P==null){if(U<.188&&((n.x-S)*t+(n.z-b)*e<0||U<.101))return null}else P+.139>s&&(_=qo(_,P+.125),c=!0)}if(_=qo(_,f(p,.106),f(p,-.106)),!Number.isFinite(_)||_-s>ew)return null;if(o<0){if(p>1.13+(i?.19:0)||_<s-.636)return null;(c||_-s>.324&&(_-l>.078||_-s>p*.73))&&(o=qo(.03,p-Zd))}if(l=_,o<0||(_>r&&(r=_,a=p),r-s<.344||p-o<.256||p<.43||m<s-.454))continue;let y=r-m>.328;if(!y&&_-m>.107||y&&p-a<.32||r-m>1.99||u.some(([S,b,M,P])=>$d(S-v,b-g)<M+.267&&(P==null||m<P+.167))||y&&(!c&&r-s>1.28||_-m>.114))continue;let x=[f(p,.148),f(p,-.148),f(p+.134),f(p-.108),f(p+.19,.122),f(p+.19,-.122)];if(Math.max(...x)>m+.154||Math.min(...x)<m-.277)continue;let w=m;if(w-s<.294&&!y)continue;let A=r-s,T=r-w;return{x:n.x,y:s,z:n.z,eye:n.eye,height:n.height,bob:n.bob,ux:t,uz:e,d:p,pre:qo(0,o-.21),rise:A,fall:T,peak:r+.091+.026*A,end:w,vault:y,time:0,span:.39+.216*A+.197*T+.093*p}}return null}function B1(n,t,e,i,s){let r=$d(t,e);r<.001&&(t=N1(n.yaw),e=-tw(n.yaw),r=1);let o=t/r,a=e/r,l=iw(n,o,a,i);return l?(n.mantle=l,n.jumpTimer=0,n.grounded=!1,n.vx=n.vz=n.vy=0,n.wet&&n.river.splash(n.x,n.z,s,.79),!0):!1}function Jd(n,t,e){let i=n.mantle;i.time+=t;let s=dt(i.time/i.span),r=i.vault,o=H(.053,.486,s),a=H(r?.683:.731,1,s),l=i.pre*H(0,.46,s)+(i.d-i.pre)*H(.39,r?.792:.91,s);n.x=i.x+l*i.ux,n.z=i.z+l*i.uz;let c=i.y+(i.peak-i.y)*o-(i.peak-i.end)*a;n.y=qo(c,n.floor(n.x,n.z));let h=H(0,.28,s)*(1-H(.61,1,s)),u=(.27+.294*dt(i.rise/1.68))*h;n.eye=n.y+(i.eye-i.y)*(1-H(0,.42,s)),n.height=At(i.height,1.716,s)-u,n.flex=-.061*H(0,.094,s)*(1-H(.094,.257,s)),n.bob=i.bob*(1-H(0,.31,s)),n.roll=.013*N1(Ht*2*s)*h,n.speed=0,n.sway=0,n.effort=h,n.fov=ee(n.fov,n.zoom,10,t),n.depth=he(n.x,n.z)<.24?qo(0,Nt(n.z)-n.y):0,n.wet=n.depth>.015,s===1&&(n.mantle=null,n.grounded=!0,n.climbs++,n.eye=n.y=n.floor(n.x,n.z),n.impact=-(.022+.031*dt(i.fall)),n.jumpTimer=0,n.height=1.716,n.wet&&n.river.splash(n.x,n.z,e,1.01),n.sound.step(n.wet,.76+.33*dt(i.fall)),n.stepCount++)}var{hypot:hn,cos:ml,sin:Xo,min:tu,max:Nn,floor:Wr}=Math,Kd=(n,t)=>Wr(n)+","+Wr(t),eu=class{constructor(t,e,i){this.river=e,this.sound=i,this.bind(t),this.reset(0)}bind(t){this.walls=[...t.trunks,...t.blockers,[-.985,-.261,.088,1.33],[0,0,.172,1.62]],this.map=new Map;for(let e of t.rocks){if(e.r<.084)continue;let i=e.r+.29;for(let s=Wr(e.x-i);s<=e.x+i;s++)for(let r=Wr(e.z-i);r<=e.z+i;r++){let o=Kd(s,r);this.map.has(o)||this.map.set(o,[]),this.map.get(o).push(e)}}}floor(t,e){let i=It(t,e);for(let s of this.map.get(Kd(t,e))||[]){if(s.surface){i=Nn(i,s.surface(t,e));continue}let r=t-s.x,o=e-s.z,a=(r*r+o*o)/(s.r*s.r);a<1&&(i=Nn(i,s.y+(s.high-s.y)*Math.pow(1-a,.53)))}return i}reset(t,e=null){let i=t===1,s=t===2,r=innerWidth/innerHeight<.92;this.x=s?3.74:i?-.064:r?-.571:-.652,this.z=s?14:i?r?.65:.55:r?2.27:2.21,this.yaw=s?-2.928:i?.028:r?-.126:-.074,this.pitch=s?-.049:i?.012:r?-.023:-.049,this.zoom=s?65:i?r?41:32:r?71:62,e&&(this.x=e.x,this.z=e.z,this.yaw=e.yaw,this.pitch=e.pitch,this.zoom=e.zoom),this.fov=this.zoom,this.vx=this.vz=this.vy=this.speed=this.sway=this.roll=this.bob=this.cycle=this.flex=this.impact=0,this.eye=this.y=this.floor(this.x,this.z),this.height=1.716,this.grounded=!0,this.wet=!1,this.jumpTimer=0,this.focusMode=t,this.started=!1,this.edges=0,this.stepCount=0,this.mantle=null,this.climbs=this.effort=this.coyote=0}openView(){let t=this.y+this.height,e=this.walls.filter(([a,l,c,h])=>(!h||h>t-.5)&&hn(this.x-a,this.z-l)<16+c),i=48,s=[];for(let a=0;a<i;a++){let l=this.yaw+2*Ht*a/i,c=Xo(l),h=-ml(l),u=15;for(let[f,d,p]of e){let v=f-this.x,g=d-this.z,m=v*c+g*h;m>0&&m<u&&Math.abs(v*h-g*c)<p+.19&&(u=m)}for(let f=.45;f<u;f+=.42)if(this.floor(this.x+c*f,this.z+h*f)>t-.39-f*.043){u=f;break}s.push(u)}let r=-1/0,o=0;for(let a=0;a<i;a++){let l=0;for(let c=-5;c<=5;c++){let h=s[(a+c+i)%i];l+=(6-Math.abs(c))*Math.log(.23+h)}l+=9*ml(2*Ht*a/i),l>r&&(o=a,r=l)}this.yaw+=2*Ht*o/i}jump(){this.mantle||(this.jumpTimer=.16)}physics(t,e,i){if(this.mantle){Jd(this,t,i);return}let s=+(e.KeyD||e.ArrowRight||0)-(e.KeyA||e.ArrowLeft||0),r=+(e.KeyW||e.ArrowUp||0)-(e.KeyS||e.ArrowDown||0),o=e.touchAxes;o&&(s+=o.x,r-=o.y);let a=o&&r>.53?H(.74,1,hn(o.x,o.y)):0,l=hn(s,r),c=ml(this.yaw),h=Xo(this.yaw),u=e.KeyC||o?.duck,f=(e.ShiftLeft||e.ShiftRight||a>.5)&&!u;!this.started&&(l>0||this.jumpTimer>0||u)&&(this.started=!0),!u&&this.height<1.4&&this.walls.some(([I,L,N,W])=>W&&hn(this.x-I,this.z-L)<N+.181&&this.y<W)&&(u=!0),this.height=ee(this.height,u?1.017:1.716,11.9,t),this.depth=he(this.x,this.z)<.22?Nn(0,Nt(this.z)-this.y):0,this.wet=this.depth>.015;let d=H(.02,.39,this.depth),p=(u?.954:f?r>0?4.95:3.38:r<0?1.96:2.41)*At(1,f?.45:.667,d);a&&!u&&!e.ShiftLeft&&!e.ShiftRight&&(p=At(2.41,4.95,a)*At(1,At(.667,.45,a),d));let v=(s*c+r*h)*p/Nn(1,l),g=(s*h-r*c)*p/Nn(1,l),m=v-this.vx,_=g-this.vz,y=tu(1,(this.grounded?l?f?14:12.1:17.5:3.52)*t/Nn(.001,hn(m,_)));if(this.vx+=m*y,this.vz+=_*y,this.coyote=this.grounded?.084:Nn(0,this.coyote-t),this.jumpTimer>0&&this.coyote>0&&!u){if(this.coyote=0,this.grounded&&B1(this,v,g,f,i)){Jd(this,t,i);return}this.vy=4.23*(1-.19*d),this.grounded=!1,this.jumpTimer=0,this.impact=-.034,this.wet&&this.river.splash(this.x,this.z,i,1.3)}this.jumpTimer=Nn(0,this.jumpTimer-t);let x=this.x+this.vx*t,w=this.z+this.vz*t,A=(I,L,N)=>{let W=x-I,$=w-L,st=hn(W,$);if(st>=N||st<1e-4)return;W/=st,$/=st,x+=W*(N-st),w+=$*(N-st);let et=tu(0,W*this.vx+$*this.vz);this.vx-=et*W,this.vz-=et*$};for(let I=0;I<2;I++){for(let[L,N,W,$]of this.walls)$&&(this.y+this.height+.078<$-.08||this.y>$+.149)||Math.abs(x-L)<W+.238&&Math.abs(w-N)<W+.238&&A(L,N,W+($?.22:.202));for(let L of this.map.get(Kd(x,w))||[]){let N=L.high-this.y,W=.292;if(N<=W||L.r<.23)continue;if(L.surface){if(L.surface(x,w)<this.y+W)continue;let et=.121,q=(vt,yt)=>dt(L.surface(vt,yt)-this.y,-.14,.661),Z=q(x+et,w)-q(x-et,w),at=q(x,w+et)-q(x,w-et);hn(Z,at)<.01&&(Z=this.vx,at=this.vz);let V=hn(Z,at);V>1e-4&&A(x+.36*Z/V,w+.36*at/V,.36+Math.max(.0014,t*hn(this.vx,this.vz)));continue}let $=dt((this.y+W-L.y)/(L.high-L.y)),st=L.r*Math.sqrt(1-$*$);st>.072&&A(L.x,L.z,st+.109*H(0,.22,N-W))}}let T=this.floor(x,w),S=this.y,b=x-this.x,M=w-this.z,P=hn(b,M);if(T-S>.334||this.grounded&&P>15e-5&&It(x,w)-It(this.x,this.z)>P*1.163+.0015){let L=this.floor(x+.066,w)-this.floor(x-.066,w),N=this.floor(x,w+.066)-this.floor(x,w-.066),W=1/Nn(1e-4,hn(L,N));L*=W,N*=W;let $=Nn(0,L*this.vx+N*this.vz);this.vx-=$*L,this.vz-=$*N,x=this.x+t*this.vx,w=this.z+t*this.vz,T=this.floor(x,w),(T-S>.307||It(x,w)-It(this.x,this.z)>1.174*hn(t*this.vx,t*this.vz)+.001)&&(x=this.x,w=this.z,T=this.floor(x,w),this.vx=this.vz=0)}let U=hn(this.x-x,this.z-w);this.x=x,this.z=w,this.speed=U/t,this.vy-=13.42*t,this.y+=this.vy*t;let k=this.y<T||this.grounded&&this.y<T+.075;if(k){if(!this.grounded&&this.vy<-1.1){this.impact=-tu(.084,-this.vy*.016);let I=T<Nt(w);I&&this.river.splash(x,w,i,1.62),this.sound.step(I,1.23)}this.y=T,this.vy=0}this.grounded=k,this.eye=ee(this.eye,this.y,this.grounded?15:28,t),this.impact=ee(this.impact,0,10,t),this.flex=ee(this.flex,this.impact,22,t);let z=this.grounded?tu(1,this.speed/2.17)*(u?.59:1):0;this.bob=ee(this.bob,z,10,t);let B=At(.528,1.22,dt(this.speed/5.15)),C=this.cycle;if(k&&(this.cycle+=Ht*U/B),Wr(this.cycle/Ht)!==Wr(C/Ht)){let I=Wr(this.cycle/Ht)%2?-.11:.11;this.wet&&this.river.splash(x+c*I,w+h*I,i,.64+this.speed*.22),this.sound.step(this.wet,u?.37:f?1:.68),this.stepCount++}this.sway=ee(this.sway,this.vx*c+this.vz*h,11,t),this.roll=ee(this.roll,-this.sway*.0038+.0022*this.bob*Xo(this.cycle),12,t),this.fov=ee(this.fov,this.zoom+H(2.58,4.97,this.speed)*3.9,7.57,t)}update(t,e,i,s){let r=Math.ceil(t*100);for(let c=0;c<r;c++)this.physics(t/r,e,i-(r-1-c)*t/r);let o=Xo(this.cycle)*this.bob*.0132,a=-ml(2*this.cycle)*(.0099+this.speed*.0011)*this.bob+.0012*Xo(i*2.22),l=this.eye+this.height+a+this.flex;s.position.set(this.x+ml(this.yaw)*o,this.wet?Nn(Nt(this.z)+.21,l):l,this.z+Xo(this.yaw)*o),s.rotation.set(this.pitch+a*.074,-this.yaw,this.roll,"YXZ"),s.fov=this.fov}};var O1="buboware.5688087.seat";function V1(){try{sessionStorage.removeItem(O1)}catch{}}function G1(){try{let n=JSON.parse(sessionStorage.getItem(O1));if(n&&n.expires>Date.now()&&/^[a-f0-9]{48}$/.test(n.ticket)&&/^[a-f0-9]{24}$/.test(n.id)&&typeof n.name=="string")return n}catch{}return V1(),null}var gA=G1();var gl=new K;function Mn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;gl.copy(t),gl[i]=0,gl.normalize();let c=.5*o/(o+a),h=1-gl.angleTo(n)/l;return Math.sign(gl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Yo=class extends vn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new K,l=new K,c=new K(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new K,v=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=Mn(p,l,"z","y",r,i),f[m+1]=1-Mn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-Mn(p,l,"z","y",r,i),f[m+1]=1-Mn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-Mn(p,l,"x","z",r,t),f[m+1]=Mn(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),f[m+0]=1-Mn(p,l,"x","z",r,t),f[m+1]=1-Mn(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),f[m+0]=1-Mn(p,l,"x","y",r,t),f[m+1]=1-Mn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=Mn(p,l,"x","y",r,t),f[m+1]=1-Mn(p,l,"y","x",r,e);break}}};function vl(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=H1(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=H1(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function H1(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ce(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ke=2107175,Te=1251868,Mi=1382936,Zi=6845557,Zo=12424803,$o=9008472,Jn=462352,_s=4341553,jo=5525052,W1=9139798,nw=Pe+`
 varying vec3 N,p,c,localPt;
 varying float finish;
 uniform vec3 keyLight;
 uniform sampler2D viewTex;
 void main(){
   vec3 v=normalize(-p),n=normalize(N);
   if(dot(n,v)<0.)n=-n;
   vec3 r=reflect(-v,n);
   vec3 h=normalize(keyLight+v);
   float fres=pow(1.-sat(dot(n,v)),4.);
   float lam=sat(dot(n,keyLight));
   float ao=.79+.21*smoothstep(-.116,.08,localPt.y);
   vec3 light=(.27+.47*(n.y*.5+.5))*skylight+fill*.46;
   vec3 direct=sunlight*sunLux;
   light+=direct*(.12+.89*lam);
   float rough=.32;float spec=.056;
   vec3 paint=c;
   float grain=hash13(floor(localPt*2800.));
   if(finish>3.5){
     float weave=sin(localPt.x*1150.+localPt.z*830.)*cos(localPt.y*980.);
     paint*=.87+.18*weave+.23*grain;rough=.72;spec=.021;
   }else if(finish>2.5){rough=.053;spec=.63;}
   else if(finish>1.5){rough=.2;spec=.29;}
   else if(finish>.5){rough=.58;spec=.028;paint*=.81+.36*grain;}
   float strip=exp(-abs(r.y-.37)*14.)*.28+exp(-abs(r.x+.61)*22.)*.16;
   vec2 st=vec2(.53,.48)+r.xy*.408;
   vec3 env=texture2D(viewTex,st).rgb;
   env*=env;
   vec3 sheen=skylight*(.23+.64*sat(r.y))+.13*fill+direct*strip;
   vec3 lig=paint*light*ao;
   float edge=pow(1.-abs(dot(v,n)),2.85);
   lig+=(.019+.16*edge)*sunlight*sunLux*(.18+.71*lam)*smoothstep(-.135,.042,localPt.y);
   lig+=(.54*sheen+.48*env)*(spec+.24*fres);
   float highlight=pow(sat(dot(n,h)),2./(rough*rough));
   lig+=direct*highlight*spec*.84;
   lig+=skylight*fres*.11;
   if(finish>2.5&&finish<3.5){
       vec3 coat=mix(vec3(.23,.76,.87),vec3(.56,.287,.94),smoothstep(.22,.86,sat(n.y+.37*n.x+.3)));
       lig=paint*(.19+sat(dot(n,keyLight)))+coat*(env*.54+.17*sheen)*(.47+fres);
       lig+=vec3(.41,.97,1.)*pow(sat(dot(r,normalize(vec3(-.4,.53,.62)))),49.)*.67;
       lig+=vec3(.057,.166,.178)*pow(sat(.58+r.y*.49),3.);
       lig+=vec3(.11,.63,.56)*pow(1.-sat(dot(n,v)),3.);
   }
   gl_FragColor=vec4(film(lig),1.);
 }`;function q1(n,t){return new Jt({uniforms:{...n,viewTex:_t(t),keyLight:_t(j())},side:be,vertexShader:`attribute vec3 tint;attribute float sheen;varying vec3 N,p,c,localPt;varying float finish;
    void main(){
      localPt=position;c=tint;finish=sheen;
      vec4 pt=modelViewMatrix*vec4(position,1.);
      N=normalMatrix*normal;p=pt.xyz;
      gl_Position=projectionMatrix*pt;
    }`,fragmentShader:nw})}var sw=j(0,1,0),Qd=new _e,rw=new Qe,ow=j(),$n=class{constructor(t,e=!1){this.third=e,this.object=new fi,this.parts=[],this.mat=t}part(t,e,i,s,r){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),r&&t.applyQuaternion(r.isQuaternion?r:Qd.setFromEuler(rw.set(...r))),t.translate(...e);let o=t.attributes.position.count,a=new ge(i),l=new Float32Array(o*3);for(let c=0;c<o;c++)a.toArray(l,c*3);t.setAttribute("tint",new ce(l,3)),t.setAttribute("sheen",new ce(new Float32Array(o).fill(s||0),1)),this.parts.push(t)}box(t,e,i,s,r=0,o){this.part(new Yo(...e,i>.006?3:1,i),t,s,r,o)}ball(t,e,i,s=0,r,o=16){this.part(new yn(1,o,Math.max(6,o*.615|0)).scale(...e),t,i,s,r)}tube(t,e,i,s,r,o=0,a=20){let l=j(...t),c=j(...e),h=l.distanceTo(c);Qd.setFromUnitVectors(sw,ow.subVectors(c,l).normalize()),this.part(new Ga(s,i,h,a),l.lerp(c,.5).toArray(),r,o,Qd)}disc(t,e,i,s,r,o,a=0,l=32,c=s){this.tube([t,e,i-r*.5],[t,e,i+r*.5],s,c,o,a,l)}ring(t,e,i,s,r,o,a=0){this.part(new Ha(s,r,7,40),[t,e,i],o,a)}rib(t,e,i,s,r,o,a=40,l=1){for(let c=0;c<a;c++){let h=c*2*Math.PI/a,u=Math.cos(h),f=Math.sin(h);this.part(new vn(.00173,.00234,r),[t+u*s,e+f*s,i],o,l,[0,0,h])}}screen(t,e,i,s,r=[0,0,0],o=null){if(this.third)return;let a=document.createElement("canvas");a.width=768,a.height=Math.round(a.width*i/e),s(a.getContext("2d"),a.width,a.height);let l=new Sr(a);l.anisotropy=4;let c=new Jt({uniforms:{label:_t(l),frame:_t(o)},vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     varying vec2 st;uniform sampler2D label,frame;
     void main(){vec4 a=texture2D(label,st);
       vec3 view=${o?"texture2D(frame,.5+(st-.5)*.498).rgb*.73":"vec3(.0)"};
       gl_FragColor=vec4(mix(view,a.rgb,a.a)+.047*st.y,1.);
     }`}),h=new ie(new di(e,i),c);h.position.set(...t),h.rotation.set(...r),this.object.add(h)}build(){let t=vl(this.parts);return this.parts.length=0,this.object.add(new ie(t,this.mat)),this.object}};function qr(n,t,e,i,s,r){let o=t,a=[e+o*.027,i-.064,s+.039],l=[e+o*.061,i-.104,s+.099],c=[e+o*.203,i-.204,s+.239];n.third||n.tube(l,c,.049,.087,3292468,4,18),n.tube(a,l,.038,.041,2633513,4,22);function h(m){return a.map((_,y)=>_+(l[y]-_)*m)}for(let m of[.19,.23,.31,.81,1,1.13])n.tube(h(m),h(m+.046),m<.8?.04:.05,m<.8?.04:.052,m===.31?$o:3883574,4);n.ball([e+o*.007,i-.013,s+.009],[.039,.071,.036],_s,4,[-.48,0,o*.29]),n.ball([e+o*.024,i-.007,s+.013],[.022,.048,.032],jo,4,[-.43,0,o*.29]);let u=r==="barrel",f=r==="radio";for(let m=0;m<4;m++){let _=i+.041-m*.0215,y=e-o*.001,x=s-.018,w=[e+o*.014,_-.008,x+.011],A=[y+o*.008,_+.003,x-.018],T=[y-o*(m===3?.024:.036),_+.006,x-.034];if(u){let b=s-.05+m*.023;w=[e-.013,i-.018,b],A=[e+.004,i+.018,b],T=[e+.024,i+.031,b]}n.tube(w,A,.012,.0118,_s,4,11),n.tube(A,T,.0117,.0106,jo,4,11),n.ball(A,[.0121,.0125,.0121],jo,4),n.ball(T,[.0116,.0108,.011],_s,4);let S=w.map((b,M)=>b*.32+A[M]*.68);n.tube(S,S.map((b,M)=>b+(A[M]-S[M])*.15),.0121,.0122,W1,4,11)}let d=[e+o*.006,i-.014,s+.033],p=[e-o*.014,i+.009,s+.044],v=[e-o*.035,i+.029,s+.032];f&&(p=[e-o*.024,i+.019,s+.054],v=[e-o*.056,i+.027,s+.055]),u&&(d=[e+.048,i-.016,s+.018],p=[e+.076,i+.014,s+.022],v=[e+.082,i+.045,s+.017]),n.tube(d,p,.019,.017,jo,4,15),n.tube(p,v,.0167,.0135,jo,4,15),n.ball(d,[.022,.023,.018],_s,4),n.ball(p,[.0175,.017,.0173],jo,4),n.ball(v,[.013,.015,.014],_s,4,[-.39,0,o*.413]);let g=p.map((m,_)=>m*.68+v[_]*.32);n.tube(g,g.map((m,_)=>m+(v[_]-m)*.117),.0166,.0169,W1,4,15)}var{sin:xl,cos:tp,PI:aw,min:iu,max:PA}=Math;function X1(n,t,e,i,s){n.disc(t,e,i,s,.013,Te,1),n.disc(t,e,i+.007,s*.87,.005,Jn),n.disc(t,e,i+.01,s*.77,.002,534317,3),n.ball([t,e,i+.011],[s*.767,s*.767,s*.168],924457,3,null,32);for(let r=0;r<3;r++)n.ring(t,e,i+.009+r*.0018,s*(.782+r*.054),.00125,r===1?ke:Mi,1);n.ring(t,e,i+.0145,s*.965,s*.112,Mi,1)}function Y1(n){let t=new $n(n,n===null);for(let e of[-1,1]){let i=.048*e,s=.037*e;t.disc(i,0,-.054,.0365,.101,4016448,1,44,.0349),t.disc(i,0,-.102,.0376,.015,Te,1),t.rib(i,0,-.102,.0372,.012,ke,56),t.ring(i,0,-.087,.0368,.0014,Zo,2),t.disc(i,0,-.027,.0357,.016,2372654,1,44),t.box([i,-.001,-.013],[.075,.064,.085],.021,3423796,1),t.box([i,-.001,.017],[.075,.0655,.012],.004,2765870,1),t.disc(s,0,.031,.031,.023,Te,1,40,.026),t.disc(s,0,.047,.025,.013,Mi,1),t.rib(s,0,.047,.0249,.011,ke,36),t.ring(s,0,.055,.0246,.00112,e>0?Zo:Zi,2),t.disc(s,0,.059,.026,.009,ke),X1(t,s,0,.066,.0259),t.box([e*.083,-.002,-.001],[.013,.021,.012],.003,$o,2),t.box([e*.085,-.019,.007],[.014,.055,.007],.002,Te,4,[.43,0,-e*.084]),t.third&&(t.disc(i,0,-.1106,.032,.0023,Jn),t.ball([i,0,-.111],[.0287,.0287,.005],1127226,3)),qr(t,e,.087*e,-.018,-.012,"bino")}return t.box([0,.004,-.041],[.079,.03,.056],.009,4608067,1),t.box([0,0,.012],[.067,.025,.017],.005,Te),t.disc(0,.012,-.003,.017,.067,Te),t.disc(0,.02,.018,.0178,.031,Mi,1),t.rib(0,.02,.018,.0182,.024,3226162,29),t.ring(0,.02,.031,.0179,84e-5,$o,2),t.disc(0,.02,.035,.014,.002,3422261,1),t.screen([0,.019,.0365],.022,.012,(e,i,s)=>{e.fillStyle="#26302d",e.fillRect(0,0,i,s),e.fillStyle="#e0cb94",e.font="600 203px monospace",e.textAlign="center",e.fillText("8×42",i*.5,s*.69)}),t.build()}function j1(n,t){let e=new $n(n,n===null);e.box([.013,0,0],[.18,.116,.071],.014,Te,1),e.box([.083,-.007,-.022],[.052,.111,.094],.021,Mi,1),e.box([.08,.034,.001],[.048,.019,.073],.008,ke,1),e.box([-.001,.06,0],[.067,.039,.071],.012,ke,1),e.box([0,.06,.036],[.058,.037,.033],.009,Mi,1),e.box([0,.06,.053],[.043,.026,.006],.003,Jn),e.box([0,.06,.0563],[.033,.017,.003],.001,730408,3),e.box([-.015,-.006,.038],[.112,.078,.011],.006,724752),e.screen([-.015,-.006,.04362],.099,.064,(s,r,o)=>{s.fillStyle="#0b1a19c6",s.fillRect(0,0,r,o*.13),s.fillRect(0,o*.84,r,o*.16),s.fillStyle="#dce2d3",s.font="bold 37px monospace",s.fillText("M   AF-C       JPG     8K",21,46),s.fillText("1/2000    F5.6   ISO 400",17,o-25),s.strokeStyle="#8bdcb9",s.lineWidth=5,s.strokeRect(r*.422,o*.39,r*.156,o*.186)},void 0,t);for(let s of[-1,1]){let r=s*.051;e.tube([r,.052,.003],[r,.067,.003],.019,.019,Te,1,29),e.tube([r,.066,.003],[r,.068,.003],.0195,.0195,Zi,2);for(let o=0;o<24;o++){let a=o*aw/12;e.box([r+.019*tp(a),.061,.003+.019*xl(a)],[.001,.011,.002],1e-4,ke,1,[0,-a,0]),o%2===0&&e.box([r+.016*tp(a),.0687,.003+.016*xl(a)],[.003,4e-4,.001],0,o===0?13256244:11184538,0,[0,-a,0])}e.tube([r,.068,.003],[r,.069,.003],.013,.013,ke)}e.tube([.087,.046,-.031],[.087,.058,-.031],.0117,.0112,Zi,2);for(let s=0;s<5;s++)e.disc(.053,.029-.0178*s,.038,.0051,.006,s===0?8269603:ke);e.disc(.077,-.012,.038,.017,.006,2633519),e.ring(.077,-.012,.041,.015,.0013,Zi,2),e.disc(.077,-.012,.042,.008,.004,Te);let i=13224373;for(let[s,r,o,a,l]of[[.052,.035,.048,Zi,2],[.086,.041,.051,i,0],[.123,.033,.052,ke,1],[.163,.047,.053,i,0],[.209,.046,.056,Te,1],[.247,.035,.057,i,0],[.286,.057,.062,ke,1],[.325,.027,.065,Te,1]])e.disc(0,0,-s,o,r,a,l,49);for(let[s,r,o]of[[.123,.052,.029],[.21,.056,.041],[.306,.062,.015]])e.rib(0,0,-s,r,o,3224633,62);e.ring(0,0,-.252,.057,.0029,10955033),e.ring(0,0,-.177,.053,.001,Zi,2),e.box([0,.052,-.161],[.045,.0034,.018],.0016,Te);for(let s=-2;s<3;s++)e.box([s*.006,.0541,-.162],[9e-4,4e-4,.007],0,s===0?15382355:14408137);return e.third&&(e.disc(0,0,-.34,.062,.004,Jn),e.ball([0,0,-.341],[.055,.055,.007],1128514,3),e.ring(0,0,-.345,.06,.003,ke),e.ring(0,0,-.344,.056,.0012,Zo,2),e.ring(0,0,-.352,.064,.004,Mi,1)),qr(e,1,.105,-.018,-.003,"grip"),qr(e,-1,-.057,-.034,-.135,"barrel"),e.build()}function Z1(n){let t=new $n(n,n===null);t.box([0,0,0],[.218,.145,.054],.019,2567728,1),t.box([0,.023,.021],[.21,.09,.022],.008,ke),t.box([0,-.046,.027],[.102,.048,.013],.006,Jn),t.screen([0,-.046,.0342],.09,.037,(e,i,s)=>{e.fillStyle="#203231",e.fillRect(0,0,i,s),e.fillStyle="#e4c785",e.font="bold 76px monospace",e.fillText("ACRO",37,86),e.fillStyle="#f5eace",e.fillText("00:00",i-269,86),e.fillStyle="#8fbfb3";for(let r=0;r<16;r++)e.fillRect(40+r*43,131,31,37);e.fillStyle="#e5eddd",e.font="bold 58px monospace",e.fillText("2.4 GHz     8.2 V",40,260)});for(let e of[-1,1]){let i=.062*e;t.box([e*.09,-.036,-.013],[.055,.124,.066],.02,Te,1,[-.04,.04*e,-e*.19]),t.disc(i,.021,.034,.0416,.012,Te,1,36),t.ring(i,.021,.04,.039,.0023,Zi,2),t.disc(i,.021,.041,.033,.004,Jn,1,43),t.ring(i,.021,.043,.031,.0028,ke),t.ball([i,.021,.042],[.021,.021,.013],Te),t.disc(i,.021,.061,.004,.036,Zi,2,19),t.disc(i,.021,.078,.008,.018,9650475,2),t.rib(i,.021,.078,.0078,.017,13263414,19,2),t.ring(i,.021,.087,.008,85e-5,Zo,2);for(let s=0;s<2;s++){let r=e*(.051+.028*s);t.tube([r,.07,-.006],[r,.079,-.006],.007,.007,Zi,2,7),t.tube([r,.076,-.006],[r,.1+.005*s,.001-s*.016],.003,.0027,Zi,2,12),t.ball([r,.1+.005*s,.001-s*.016],[.004,.008,.004],s===0?10306860:ke)}t.box([e*.024,.074,-.01],[.028,.013,.022],.0025,Mi,1);for(let s=0;s<4;s++)t.disc(e*(.057+.011*s),-.039,.029,.0042,.006,ke,1);qr(t,e,e*.114,-.022,.007,"radio")}return t.box([0,.089,-.027],[.018,.06,.021],.006,Te),t.box([0,.12,-.027],[.151,.014,.017],.006,2369829,1),t.disc(0,.037,.034,.009,.005,Mi,1),t.ring(0,.037,.037,.0057,87e-5,Zo,2),t.ring(0,-.008,.037,.009,.002,Zi,2),t.build()}function $1(n){let t=new $n(n,n===null);for(let e of[-1,1]){let i=.047*e;t.box([i,0,-.035],[.108,.108,.089],.032,3422519,1),t.box([i,0,0],[.099,.102,.047],.022,Te,1),t.box([i,0,.022],[.095,.096,.027],.012,Jn,4),X1(t,i,.002,.039,.039),t.box([e*.104,0,.003],[.012,.056,.138],.004,2239013,4,[0,e*.26,0]),t.tube([e*.072,.044,-.036],[e*.091,.092,-.031],.004,.003,Te,1),t.box([e*.091,.098,-.03],[.026,.022,.027],.008,ke),t.third||qr(t,e,.114,-.018,-.02,"grip")}return t.box([0,.035,-.032],[.094,.037,.058],.008,Te),t.build()}function J1(n){let t=new $n(n,n===null),e=3622980,i=5398615,s=14783811;t.box([0,.001,-.022],[.097,.101,.176],.031,e,1),t.box([0,.003,.026],[.103,.106,.087],.028,Te,1),t.box([0,.003,.055],[.093,.099,.036],.019,ke,1),t.box([0,.001,-.062],[.108,.109,.028],.013,Mi),t.disc(0,.003,-.111,.052,.071,Te,1,48,.047),t.rib(0,.003,-.123,.0528,.032,ke,52);for(let r of[-.148,-.101,-.094])t.ring(0,.003,r,.0513,r===-.101?.00175:.00141,r===-.101?s:Zi,2);t.disc(0,.003,-.15,.042,.003,2626601,3,48),t.disc(0,.005,.079,.0365,.026,Jn,0,42),t.disc(0,.005,.081,.041,.017,Mi,1),t.rib(0,.005,.08,.0418,.016,ke,46),t.ring(0,.005,.091,.037,.0021,s,2),t.disc(0,.005,.098,.032,.013,Te),t.disc(0,.005,.109,.034,.017,Mi,1,48,.042),t.ring(0,.005,.118,.039,.0041,Mi,1),t.disc(0,.005,.118,.034,.0016,Jn),t.ring(0,.005,.118,.026,.002,ke),t.ball([0,.005,.119],[.023,.023,.0033],1648703,3,null,42),t.ring(0,.005,.118,.023,.0014,$o,2);for(let r of[-1,1]){t.box([.049*r,-.003,-.018],[.009,.054,.112],.004,Te,4);for(let o=0;o<10;o++)t.box([.054*r,-.004,-.055+.01*o],[.004,.046,.003],.001,i,1,[.27,0,0]);t.box([r*.032,.044,.031],[.019,.012,.057],.005,e,1),t.disc(r*.034,-.03,.074,.0036,.0027,$o,2),t.box([r*.034,-.03,.0755],[.0047,9e-4,.001],24e-5,Te)}t.box([0,.053,-.013],[.043,.015,.135],.007,Te);for(let r=0;r<4;r++){let o=-.057+.029*r;t.box([0,.062,o],[.032,.009,.021],.004,r===3?s:e,1),r<3?(t.box([0,.0668,o],[.011,85e-5,.0019],28e-5,13884079),r||t.box([0,.0668,o],[.0019,85e-5,.011],28e-5,13884079)):t.ball([0,.0668,o],[.0032,91e-5,.0032],Te)}return t.screen([-.024,.036,.0736],.032,.01,(r,o,a)=>{r.fillStyle="#172326",r.fillRect(0,0,o,a),r.fillStyle="#ffce82",r.textAlign="center",r.font="bold 177px monospace",r.fillText("LWIR",o*.5,a*.77)}),t.box([.004,-.052,-.012],[.064,.035,.092],.011,ke,1),t.disc(0,-.055,.033,.015,.014,Te,1),t.ring(0,-.055,.04,.013,.0014,Zi,2),qr(t,1,.061,-.017,.014,"bino"),t.build()}function ep(n){return[null,Y1,j1,Z1,J1,$1][n](null).children.at(-1).geometry}var nu=class{constructor(t,e){this.scene=new on,this.cam=new ii(49,1,.009,3),this.mat=q1(e,t),this.light=e,this.slots=[null,Y1(this.mat),j1(this.mat,t),Z1(this.mat),J1(this.mat),$1(this.mat)],this.scene.add(...this.slots.slice(1)),this.slot=1,this.raised=1,this.swing=0,this.pitch=0}draw(t,e,i,s,r,o,a){let l=this.cam;s!==this.slot&&(this.slot=s,this.raised=0),this.raised=ee(this.raised,1,11.7,o);let c=e.aspect,h=iu(1,c/.99),u=dt(i.speed/4.68);l.aspect=c,l.updateProjectionMatrix();let f=e.quaternion.clone().invert();this.mat.uniforms.keyLight.value.copy(this.light.sun.value).applyQuaternion(f);let d=i.cycle;this.swing=ee(this.swing,dt(We((this.yaw0??i.yaw)-i.yaw)*.46,-.036,.036),14,o),this.pitch=ee(this.pitch,dt((this.p0??i.pitch)-i.pitch,-.03,.03),14,o),this.yaw0=i.yaw,this.p0=i.pitch;let p=this.swing+.009*xl(d*.5)*u,v=this.pitch*.49+.005*tp(d)*u+.00186*xl(a*1.53)+iu(.014,i.flex*.5);for(let x=1;x<=5;x++)this.slots[x].visible=x===s||x===5&&r>0;let g=this.slots[s],m=[0,.176,.213,.184,.163][s],_=[0,-.127,-.159,-.176,-.132][s],y=[0,-.514,-.604,-.612,-.501][s];if(g.scale.setScalar(h),g.position.set(m*iu(1,c*.663)+p,_-.113*(1-h)-.142*(1-this.raised)-r*.34+v-i.effort*.154,y+.008*xl(d*.5)*u),g.rotation.set([0,.298,.177,-.467,.213][s]+v-.337*i.effort,[0,.346,.464,.153,.218][s]-p*1.41,-.064+p*.34-.04*r,"YXZ"),r>0){let x=this.slots[5];x.scale.setScalar(iu(1,.6+h*.4)),x.position.set(.043*(1-r),-.333*Math.pow(1-r,1.68),-.517+r*.415),x.rotation.set(-.266*(1-r),.194*(1-r),-.108*(1-r))}t.autoClear=!1,t.clearDepth(),t.render(this.scene,l),t.autoClear=!0}};var{sin:Jo,cos:Xr,PI:lw,abs:BA}=Math,su=13157564,eg=9079170,ig=9672586,ng=5132355,K1=5587764,cw=2170393,Hi=3750962,Q1=6250573,hw=8415561,Ko=5329730,tg=14195830,np=12880229,uw=9459779,ip=3155230,Qo=new Map;function sp(n,t){let e=n.getAttribute("position").count;return n.setAttribute("bone",new ce(new Uint8Array(e).fill(t),1)),n}var ru=class extends $n{constructor(t){super(null,!0),this.tier=t,this.fine=t===0,this.mid=t<2,this.j=0}part(t,...e){super.part(t,...e),sp(this.parts.at(-1),this.j)}box(t,e,i,s,r=0,o){this.part(this.fine&&i>1e-4?new Yo(...e,1,i):new vn(...e),t,s,r,o)}ball(t,e,i,s=0,r=null,o=14){let a=this.fine?o:this.mid?9:6;this.part(new yn(1,a,Math.max(4,Math.floor(a*.63))).scale(...e),t,i,s,r)}panel(t,e,i=0,s=0,r=null,o=24){let a=this.fine?o:this.mid?12:7,l=[],c=[],h=t;!this.fine&&t.length>6&&(h=t.filter((d,p)=>p===0||p===t.length-1||p%(this.mid?2:3)===1));for(let d=0;d<h.length;d++){let[p,v,g,m=0,_=0,y=0]=h[d];for(let x=0;x<a;x++){let w=2*lw*x/a,A=s*(.49*Jo(5*w+p*13)+.32*Xr(8*w-p*15)+.19*Jo(3*w-p*22)),T=[_+Jo(w)*(v+A),p+y*Xr(w+.71)+s*Jo(4*w+2*p)*.53,m-Xr(w)*(g+A)];if(r&&(T=r(T,w,p)),l.push(...T),!d)continue;let S=(d-1)*a+x,b=(d-1)*a+(x+1)%a;c.push(S,S+a,b,b,S+a,b+a)}}let u=(h.length-1)*a;for(let d=1;d<a-1;d++)c.push(0,d,d+1,u,u+d+1,u+d);let f=new de;f.setAttribute("position",new te(l,3)),f.setIndex(c),f.computeVertexNormals(),this.part(f,[0,0,0],e,i)}welts(t,e,i,s=4){if(!this.fine)return;let r=new Xi(t.map(o=>new K(...o)));this.part(new Wa(r,Math.max(5,t.length*2),e,5,!1),[0,0,0],i,s)}};function fw(n){n.j=0,n.panel([[-.104,.147,.127,.016],[-.093,.193,.151,.011],[-.055,.211,.15,.01],[.004,.207,.156,.014],[.114,.167,.125,.012]],ng,9,.005),n.j=1,n.panel([[-.051,.19,.145],[-.033,.223,.168],[.005,.213,.153],[.022,.219,.157],[.063,.214,.145,.001,0,.009],[.096,.201,.154,-.007],[.145,.183,.135],[.184,.186,.132,.004,0,.014],[.22,.193,.138],[.253,.192,.134],[.325,.199,.151,-.005],[.406,.211,.154,-.008],[.464,.226,.147,.003],[.496,.237,.139],[.53,.219,.122,.005],[.56,.194,.101],[.586,.123,.096]],su,5,.006),n.panel([[.038,.218,.164],[.055,.215,.162],[.084,.219,.164],[.096,.218,.163]],Hi,4,.001),n.box([0,.072,-.168],[.091,.044,.018],.006,ke,1),n.box([0,.071,-.181],[.046,.028,.009],.003,6513755,2),n.panel([[.493,.173,.134,.031],[.531,.183,.164,.041],[.58,.156,.136,.056],[.599,.142,.106,.034],[.609,.111,.096,.035],[.615,.09,.068,.04]],ig,5,.011),n.panel([[.524,.094,.083],[.587,.085,.082],[.643,.063,.066],[.715,.058,.054]],np,6),n.panel([[.51,.115,.111,-.01],[.545,.121,.124,-.019,0,.006],[.57,.113,.119,-.016,0,-.004],[.607,.108,.107,-.01],[.63,.097,.099,.002,0,.005],[.647,.091,.09]],4541242,4,.004),n.welts([[0,.063,-.17],[0,.113,-.157],[0,.181,-.137],[0,.248,-.141],[0,.318,-.161],[0,.407,-.168],[0,.482,-.153],[0,.522,-.126]],.006,Hi),n.welts([[-.007,.105,-.161],[-.006,.182,-.138],[-.007,.296,-.155],[-.007,.398,-.167],[-.007,.499,-.137]],.002,11447436),n.box([0,.301,.208],[.36,.531,.213],.075,Ko,4),n.box([0,.299,.272],[.336,.443,.152],.055,hw,9),n.box([0,.491,.265],[.355,.141,.196],.041,7037769,4,[-.065,0,0]),n.box([0,.263,.34],[.255,.24,.058],.029,7823428,4),n.box([0,.321,.372],[.078,.044,.007],.003,10716251,4),n.mid&&(n.box([0,.298,.379],[.051,.006,.005],.001,6309428),n.welts([[-.083,.526,.206],[-.057,.598,.188],[.048,.598,.188],[.085,.526,.209]],.014,Hi),n.welts([[-.138,.18,.35],[-.142,.311,.348],[-.105,.361,.364],[.11,.365,.363],[.142,.29,.35]],.0047,Hi));for(let t of[-1,1]){let e=.109*t;if(n.box([e,.406,.361],[.032,.154,.012],.003,Hi,4,[.018,0,.08*t]),n.box([e,.38,.37],[.044,.057,.017],.004,ke),n.box([.175*t,.195,.216],[.065,.217,.156],.02,Q1,4),n.box([.13*t,.519,-.068],[.055,.079,.139],.025,Hi,4,[.52,0,-t*.15]),n.box([.144*t,.401,-.11],[.058,.243,.046],.022,Ko,4,[.12,0,t*.021]),n.box([.153*t,.266,-.104],[.043,.16,.029],.01,Hi,4,[-.11,0,t*.14]),n.box([.12*t,.55,.038],[.054,.058,.211],.022,Ko,4,[.126,0,.1*t]),!!n.mid){n.box([e,.398,.377],[.033,.013,.005],.001,7762532,2),n.box([.147*t,.368,-.14],[.058,.035,.012],.005,ke),n.box([.146*t,.383,-.15],[.038,.011,.011],.002,8943192,2),n.box([.085*t,.302,-.139],[.083,.109,.02],.009,eg,5,[.054,-t*.39,0]),n.box([.085*t,.337,-.146],[.086,.036,.018],.006,su,5,[.087,-t*.39,0]),n.ball([.083*t,.337,-.161],[.006,.006,.004],5326643,2),n.welts([[.138*t,.186,-.103],[.149*t,.397,-.134],[.123*t,.531,-.108],[.125*t,.586,-.036],[.12*t,.571,.086]],.006,Q1),n.welts([[.057*t,.106,-.155],[.118*t,.151,-.129],[.166*t,.208,-.084]],.004,Ko);for(let i of[.136,.446])n.box([.17*t,i,.297],[.027,.027,.123],.003,Hi,4);t===1&&(n.tube([.192,.244,.239],[.192,.38,.239],.045,.041,5467496,2,12),n.tube([.192,.375,.239],[.192,.405,.239],.035,.035,ke,1,12))}}n.box([0,.425,-.168],[.254,.021,.014],.004,Hi,4),n.box([.035,.422,-.18],[.052,.03,.015],.004,ke,1),n.box([.059,.425,-.191],[.011,.022,.004],.001,13142341)}function dw(n){n.j=2,n.panel([[-.127,.029,.035,-.046],[-.119,.048,.056,-.036],[-.104,.061,.076,-.021],[-.079,.072,.086,-.011],[-.054,.078,.093,-.005],[-.032,.081,.094,-.004],[-.016,.083,.095,-.004],[.003,.083,.094,-.002],[.018,.083,.099,-.001],[.055,.084,.099,.004],[.081,.078,.085,.012],[.1,.05,.058,.019],[.113,.019,.031,.017]],tg,6,0,([e,i,s],r)=>[e,i,s-.008*Jo(r*2)**2*Math.max(0,Xr(r))],38),n.panel([[-.09,.067,.068,.036],[-.06,.083,.084,.024],[.014,.092,.104,.011],[.052,.086,.099,.016],[.102,.046,.058,.008]],ip,7,.002,([e,i,s],r,o)=>[e,i+Math.max(0,Xr(r))**2*Math.max(.06-o,0)*.98,s+.035*Math.max(0,Xr(r))],30);for(let e of[-1,1]){let i=e*.083;n.ball([i,-.025,-.002],[.016,.032,.019],np,6,[.17,0,-.103*e]),n.mid&&(n.ball([e*.092,-.021,-.009],[.006,.018,.012],10313292,6),n.ball([i*.91,-.003,-.038],[.008,.027,.012],ip,7),n.ball([e*.034,.018,-.096],[.026,.004,.004],ip,7,[0,.24*e,.19*e]),n.ball([e*.033,0,-.096],[.016,.0075,.006],13944231),n.ball([e*.033,0,-.1],[.006,.006,.0032],3220771,8),n.ball([e*.012,-.042,-.101],[.008,.006,.008],np,6),n.ball([e*.038,2e-4,-.098],[.0362,.026,.011],ke,1,[.075,.308*e,.071*e],20),n.ball([e*.0395,0,-.101],[.033,.023,.01],2699567,3,[.083,.31*e,.08*e],20),n.tube([e*.066,.007,-.088],[e*.088,.009,-.004],.0045,.0027,Te,1,8),n.welts([[e*.038,.024,-.105],[e*.071,.019,-.088],[e*.086,.016,-.039],[e*.091,.007,-.001]],.0035,ke,2))}n.mid&&(n.box([0,.009,-.107],[.026,.007,.009],.002,Te),n.panel([[-.051,.012,.009,-.102],[-.045,.017,.017,-.105],[-.038,.013,.018,-.106],[-.029,.012,.016,-.105],[.006,.009,.011,-.094],[.018,.013,.007,-.093]],tg,6,0,null,14),n.ball([0,-.071,-.098],[.026,.004,.008],uw,6),n.ball([0,-.078,-.098],[.022,.005,.008],12875357,6),n.welts([[-.025,-.072,-.098],[-.011,-.073,-.106],[0,-.072,-.105],[.012,-.073,-.106],[.025,-.072,-.098]],.00125,7353129),n.welts([[-.081,-.024,0],[-.076,-.09,-.033],[-.036,-.138,-.072],[0,-.164,-.092],[.052,-.131,-.071],[.082,-.012,-.012]],.0021,Hi));let t=([e,i,s],r)=>[e,i-.012*Xr(2*r)+.003*Jo(5*r),s];if(n.panel([[.042,.101,.122],[.035,.154,.171,.011],[.033,.17,.19,.009],[.04,.172,.19,.009],[.05,.13,.157,.01],[.053,.093,.115]],10192994,4,0,t,38),n.panel([[.049,.098,.115],[.056,.104,.119],[.087,.1,.118],[.114,.088,.101,.007],[.126,.069,.082,.012],[.123,.039,.059,.011],[.12,.005,.01,.009]],10521445,4,.002,null,30),n.panel([[.05,.105,.121],[.074,.104,.12],[.08,.103,.12]],5261369,4,8e-4),n.mid){for(let e of[-1,1])n.ball([.1*e,.093,.007],[.003,.005,.005],3617835,2),n.ball([.1*e,.091,.029],[.003,.005,.005],3617835,2),n.box([.066*e,.071,-.095],[.018,.021,.006],.001,7889729,4,[0,e*.64,0]);n.box([.003,.081,-.12],[.04,.023,.004],.001,6445115,4),n.box([.005,.082,-.124],[.022,.007,.003],.001,13284484)}}function pw(n,t){if(n.j=t<0?3:6,n.panel([[-.06,.082,.094],[.007,.103,.112],[.083,.105,.115],[.18,.101,.103],[.208,.092,.104,0,0,.01],[.274,.092,.093],[.351,.079,.082],[.38,.087,.089],[.413,.077,.079],[.458,.08,.074],[.477,.069,.063]],ng,9,.005),n.mid&&(n.box([t*.089,.23,.005],[.038,.16,.137],.016,6052936,9),n.box([t*.109,.173,.004],[.017,.055,.137],.005,6776662,9,[0,0,.069*t]),n.welts([[t*.082,.072,0],[t*.098,.125,0],[t*.108,.245,.003],[t*.086,.351,0],[t*.077,.431,.003]],.003,Hi)),n.j++,n.panel([[-.046,.054,.062],[.004,.077,.076],[.039,.076,.074],[.088,.07,.076],[.123,.072,.077],[.174,.075,.071],[.231,.064,.065],[.32,.057,.057],[.349,.06,.059],[.377,.058,.052],[.43,.047,.049]],4737856,9,.005),n.j++,n.box([0,-.054,-.05],[.131,.052,.29],.025,cw,1),n.box([0,-.025,-.053],[.132,.045,.281],.021,4274994,4),n.ball([0,-.007,-.064],[.065,.059,.129],K1,4),n.panel([[-.045,.058,.085],[0,.067,.083],[.033,.065,.071],[.081,.062,.061],[.102,.058,.059]],K1,4,.002),!!n.mid){n.panel([[.068,.063,.065],[.074,.064,.068],[.096,.063,.064]],2631204,4),n.ball([0,-.027,-.146],[.063,.044,.047],3618353,1);for(let e=0;e<5;e++){let i=-.126+e*.015,s=.032+e*.009;n.tube([-.036,s,i],[.036,s+.004,i+.009],.0036,.0031,9729866,4,6),n.box([0,-.079,-.161+e*.057],[.123,.014,.026],.006,Mi,1)}}}function mw(n,t){n.j=t<0?9:11,n.panel([[-.071,.044,.053],[-.057,.073,.076],[-.026,.087,.084],[.03,.089,.085],[.087,.076,.076],[.17,.071,.072],[.197,.068,.073,0,0,.016],[.212,.074,.071],[.261,.063,.064],[.298,.066,.064],[.316,.059,.061],[.344,.05,.054]],su,5,.004),n.mid&&(n.welts([[.074*t,.011,.027],[t*.077,.087,.025],[t*.069,.175,.013],[t*.066,.239,.014],[t*.051,.304,.026]],.0025,Ko),n.box([t*.081,.086,0],[.012,.084,.087],.003,eg,5),n.box([t*.088,.081,0],[.005,.044,.059],.002,Ko,4),n.box([t*.091,.08,0],[.005,.017,.035],.001,11901026,4)),n.j++,n.panel([[-.031,.056,.057],[0,.067,.068],[.022,.065,.064],[.052,.071,.069],[.072,.064,.062],[.106,.061,.06],[.179,.056,.057,0,0,.012],[.223,.052,.049],[.258,.054,.051],[.291,.047,.048]],su,5,.004),n.panel([[.242,.057,.056],[.258,.057,.056],[.284,.052,.053],[.292,.053,.051]],ig,5,.001),n.panel([[.286,.051,.049],[.302,.048,.048],[.319,.042,.044]],Hi,4,.001),n.mid&&n.tube([0,.253,0],[0,.269,0],.058,.058,4408632,4,12)}function sg(n){let t="actor"+n;if(Qo.has(t))return Qo.get(t);let e=new ru(n);fw(e),dw(e);for(let s of[-1,1])pw(e,s),mw(e,s);let i=vl(e.parts);return i.boundingSphere=new xi(new K(0,.97,0),1.43),Qo.set(t,i),i}function rg(n,t){let e="kit"+n+"_"+t;if(Qo.has(e))return Qo.get(e);let i=new ru(t);i.j=13;let s=t===0;if(s)i.parts.push(sp(ep(n),13));else{if(n===1){for(let o of[-1,1])i.disc(.043*o,0,-.019,.041,.181,Hi,1,10);i.box([0,.003,0],[.127,.038,.07],.005,Hi,1)}if(n===2){i.box([0,0,0],[.193,.143,.079],.015,Te,1),i.disc(0,0,-.174,.061,.294,13025708,0,14);for(let o of[-.134,-.264,-.32])i.disc(0,0,o,.063,.052,ke,1,14);i.disc(0,0,-.35,.053,.01,1131331,3,10)}n===3&&i.box([0,0,0],[.216,.143,.065],.006,Te,1),n===4&&i.disc(0,0,-.02,.054,.257,Hi,1,12);for(let o of[-1,1]){if(n===4&&o<0)continue;let a=o===-1&&n===2;i.ball([o*(a?.054:n===4?.061:.093),a?-.045:-.025,a?-.139:0],[.042,.066,.045],_s,4)}}if(n===3){i.j=14,s?i.parts.push(sp(ep(5),14)):i.box([0,0,-.021],[.226,.109,.113],.02,Te,1),i.box([0,.004,.146],[.185,.035,.064],.016,Te,1);for(let o of[-1,1])i.box([o*.096,0,.088],[.018,.043,.17],.006,Mi,4),i.box([o*.053,0,-.082],[.082,.079,.012],.005,2239531,1),i.box([o*.074,.009,-.091],[.024,.005,.009],.002,o>0?7649704:15106894,2)}if(n===4&&(i.j=15,i.ball([0,0,0],[.039,.08,.055],_s,4),i.mid))for(let o=0;o<4;o++)i.ball([.008,-.06,-.038+o*.024],[.021,.048,.014],_s,4);let r=vl(i.parts);return r.boundingSphere=new xi(new K(0,1.38,0),1.18),Qo.set(e,r),r}var{sin:yl,cos:ou,sqrt:gw,min:XA,max:ea,abs:YA,hypot:vw}=Math,xw=[7897436,10179630,3760990,5335164,11502923,8409416,7565905,5534578,8680279,5791560,5925740,9727286],yw=[16777215,14269617,16116969,14994629,12093805,15781298],_w=`
 attribute vec3 tint;
 attribute float sheen,bone;
 uniform mat4 joints[16];
 varying vec3 P,N,L,A;
 varying float finish;
 void main(){
    mat4 joint=joints[int(bone+.5)];
    mat4 basis=modelMatrix*joint;
    vec4 p=basis*vec4(position,1.);
    P=p.xyz;N=normalize(mat3(basis)*normal);L=position;
    A=tint;finish=sheen;
    gl_Position=projectionMatrix*viewMatrix*p;
 }`,bw=Pe+wi+ti+js+`
 varying vec3 P,N,L,A;
 varying float finish;
 uniform vec3 shell,skin;
 uniform vec3 hat;
 void main(){
    if(mirrorCut>.5&&P.y<level(P.z)-.03)discard;
    vec3 n=normalize(N),v=normalize(cameraPosition-P);
    float k=floor(finish+.5);
    bool metal=k==2.,lens=k==3.,skinPart=k==6.,matte=k==4.||k==9.||k==5.;
    if(infrared>.5){
       float temp=skinPart?.926:matte?.556:lens?.071:metal?.185:k==1.?.227:.411;
       gl_FragColor=warmBody(n,v,temp,.03*dot(n,sun));return;
    }
    vec3 albedo=A;
    if(k==5.)albedo*=shell*1.77;
    if(skinPart)albedo*=skin;
    float under=length(P.xz-hat.xz),h=hat.y-P.y;
    float hatShadow=(1.-smoothstep(.068,.214,under))*(1.-smoothstep(.05,.31,h))*smoothstep(-.032,.009,h);
    vec3 r=reflect(-v,n);
    float nv=sat(dot(v,n)),fres=pow(1.-nv,3.6);
    float light=sunMask(P+n*.016,1.)*(1.-hatShadow*.9);
    float incidence=max(0.,dot(n,sun)*.862+.138);
    float rough=matte?.71:skinPart?.49:metal?.28:lens?.11:.51;
    float glitter=pow(sat(dot(n,normalize(v+sun))),mix(168.,8.,rough));
    float whorl=texture(density3,L*.97).r;
    if(matte){
       float lod=1.-smoothstep(.001,.005,length(fwidth(L)));
       float fibres=texture(density3,L*11.76).r;
       float warp=sin(1540.*(L.x-L.z)+94.*L.y)*sin(1305.*L.y+85.*L.z);
       albedo*=.881+.236*whorl+(.205*(fibres-.5)+.059*warp)*lod;
    }
    vec3 amb=skylight*(.616+.384*n.y)+fill*(.751-.309*n.y)+vec3(.014,.013,.011);
    vec3 sunBeam=sunlight*sunLux;
    vec3 c=albedo*(amb*(1.-.28*hatShadow)+sunBeam*light*incidence*1.83);
    c+=sunBeam*light*(glitter*(1.-rough)*.295+.121*fres);
    c+=skylight*fres*(matte?.162:.071)*(.49+max(0.,n.y));
    if(metal||lens){
       vec3 env=mix(fill*.28,skylight*(.56+whorl),smoothstep(-.49,.52,r.y));
       float hit=pow(sat(dot(r,sun)),62.);
       if(lens){
          vec3 gain=mix(vec3(.059,.36,.38),vec3(.22,.15,.277),fres);
          c=albedo*.7+(env*.81+vec3(.067,.062,.066))*gain*(.39+fres*2.3);
          c+=sunBeam*hit*light*.94;
       }else c+=env*(.16+.28*fres)+sunBeam*hit*.23*light;
    }
    if(skinPart)c+=albedo*vec3(.085,.025,.012)*max(.0,-dot(n,sun))*fres;
    gl_FragColor=vec4(film(c)+grain(),1.);
 }
`,ww=j(0,1,0),Mw=j(1,1,1),ta=(n=0,t=0,e=0)=>new _e().setFromEuler(new Qe(n,t,e,"YXZ")),Yr=(n,t,e,i=Mw)=>n.compose(t,e,i);function au(n,t,e,i){let s=j().subVectors(e,t),r=s.length()/i;n.compose(t,new _e().setFromUnitVectors(ww,s.normalize()),j(1,r,1))}function og(n,t,e,i,s){let r=j().subVectors(t,n),o=r.length(),a=r.normalize(),l=dt((i*i+o*o-s*s)/ea(1e-4,2*o),0,o),c=gw(ea(2e-5,i*i-l*l)),h=e.addScaledVector(a,-e.dot(a)).normalize();return n.clone().addScaledVector(a,l).addScaledVector(h,c)}var Sw=`
 varying vec3 pt;
 void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    pt=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
 }`,Tw=Pe+wi+ti+`
 varying vec3 pt;
 uniform vec3 soleL,soleR,waist,crown;
 uniform float infrared;
 float distanceTo(vec2 p,vec2 a,vec2 b){
    vec2 ab=b-a;
    return length(p-a-ab*clamp(dot(p-a,ab)/max(.00001,dot(ab,ab)),0.,1.));
 }
 float contact(vec3 p){
    vec3 d=p-pt;return exp(-64.*dot(d.xz,d.xz)-28.*d.y*d.y);
 }
 vec2 shadow(vec3 p){return p.xz-sun.xz*max(.0,p.y-pt.y)/max(.23,sun.y);}
 void main(){
    if(mirrorCut>.5||infrared>.5||pt.y<level(pt.z)-.056)discard;
    float core=contact(soleL)+contact(soleR);
    vec2 a=shadow(soleL),b=shadow(soleR),c=shadow(waist),d=shadow(crown);
    float leg=min(distanceTo(pt.xz,a,c),distanceTo(pt.xz,b,c));
    float soft=max(1.-smoothstep(.04,.169,leg),1.-smoothstep(.133,.341,distanceTo(pt.xz,c,d)));
    float reach=max(.0,1.-length(waist.xz-pt.xz)*.249);
    float alpha=sat(.59*core+reach*.112+reach*.71*soft*sunMask(pt+vec3(0.,.1,0.),1.));
    if(alpha<.002)discard;
    gl_FragColor=vec4(.024,.034,.031,alpha*.77);
 }`,Aw=[null,[.148,-.123,.087],[.166,-.124,.096],[.175,-.127,.106],[.122,-.122,.113]];function _l(n,t){return t.clone().applyQuaternion(n.quaternion).add(n.position)}var bl=class{constructor(t,e,i){this.root=new fi,this.root.name="Photographer",this.stage=t,this.bones=Array.from({length:16},()=>new fe),this.tone=i,this.tier=-1;let s=this.u={...e.uniforms,joints:_t(this.bones),shell:_t(new ge(xw[i%12])),skin:_t(new ge(yw[i%6])),hat:_t(j()),soleL:_t(j()),soleR:_t(j()),waist:_t(j()),crown:_t(j())};this.bodyMaterial=new Jt({uniforms:s,vertexShader:_w,fragmentShader:bw}),this.head=j(),t.add(this.root)}dress(t,e){if(t===this.tier&&e===this.tool)return;this.tier=t,this.tool=e;let i=sg(t),s=rg(e,t);this.body?(this.body.geometry=i,this.toolMesh.geometry=s):(this.body=new ie(i,this.bodyMaterial),this.toolMesh=new ie(s,this.bodyMaterial),this.root.add(this.body,this.toolMesh))}shadow(t,e,i,s){this.shade||(this.shade=new ie(new di(5.6,5.6,15,15),new Jt({uniforms:this.u,vertexShader:Sw,fragmentShader:Tw,depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.shade.frustumCulled=!1,this.stage.add(this.shade));let r=this.shade;if(this.tier===2){r.visible=!1;return}if(r.visible=!0,this.shadedAt&&Math.hypot(this.shadedAt.x-t,this.shadedAt.z-e)<.123)return;this.shadedAt=j(t,i,e);let o=r.geometry.attributes.position,a=this.u.sun.value;for(let l=0,c=0;l<16;l++)for(let h=0;h<16;h++){let u=t+(h-7.5)*.368-a.x*.71,f=e+(l-7.5)*.368-a.z*.71;o.setXYZ(c++,u,s(u,f)+.013,f)}o.needsUpdate=!0}pose(t,e,i,s,r=It,o=!1){let[a,l,c,h,u,f,d,p,v,g,m,_,y]=t,x=this.root,w=this.bones;x.position.set(a,l,c),x.rotation.y=-h;let A=i.position.distanceTo(x.position),T=s/(Math.tan(i.fov*ni*.5)*ea(1,A)),S=T>=(o?86:172)?0:T>=(o?18:40)?1:2;this.dress(S,d);let b=vw(g,m),M=dt(b/1.9),P=dt((b-2.4)/2.7),U=y===0?M:0,k=y===2,z=yl(_)*U,B=ou(2*_)*U,C=yl(e*2.7+this.tone)*.004,I=dt(f),L=.024*z,N=At(.955,.49,I)-.037*M-.023*B-.019*P,W=j(L,N,.047+I*.16),$=At(-.057,-.606,I)-.019*b+(k?-.325:0),st=z*.064+p*.052;Yr(w[0],W,ta(.06*I,-.093*z,.044*B)),Yr(w[1],W,ta($+C,st,-.03*z));let et=(Ct,O,Qt)=>j(Ct,O,Qt).applyMatrix4(w[1]),q=et(0,.749+C,-.039),Z=dt(u*(.63+.25*p)-(v?.19:0),-.81,.903),at=ta(Z,0,.02*z);Yr(w[2],q,at);let V=(Ct,O,Qt)=>j(Ct,O,Qt).applyQuaternion(at).add(q);this.head.copy(_l(x,q)),this.u.hat.value.copy(_l(x,V(0,.038,-.033))),this.u.waist.value.copy(_l(x,W)),this.u.crown.value.copy(this.head);let vt=(g*ou(h)+m*yl(h))/ea(.1,b),yt=(m*ou(h)-g*yl(h))/ea(.1,b);this.soles=[];for(let Ct of[-1,1]){let O=Ct<0?3:6,Qt=j(Ct*.102,0,.015).applyMatrix4(w[0]),Rt=j(Ct*(.132+.075*I),.092,Ct*.063-.01),gt=U*(.291+.167*P-.136*I)*Ct*ou(_);Rt.x+=gt*vt,Rt.z+=gt*yt+I*(Ct*.137+.047);let xt=_l(x,Rt),G=t.length>14?t[Ct<0?13:14]:dt(r(xt.x,xt.z)-l,-.163,.196);this.soles.push(G);let F=ea(0,yl(_)*Ct)*U;y?(Rt.z+=Ct*.151+(k?.1:.18),Rt.y+=.13+Ct*.09):Rt.y+=G+F*(.119+.19*P);let R=og(Qt,Rt,j(Ct*(.23+.44*I),0,-1),.458,.435);au(w[O],Qt,R,.454),au(w[O+1],R,Rt,.432),Yr(w[O+2],Rt,ta(-.086*F-.32*(y?1:0),-Ct*.095+vt*.124,0)),this.u[Ct<0?"soleL":"soleR"].value.copy(_l(x,j(0,-.09,-.04).applyMatrix4(w[O+2])))}let Mt=d===3?0:p,Dt=et(.019,.244+.018*B+.047*I,-.372+.084*I);Dt.lerp(V(d===2?.033:d===4?.036:0,d===2?-.056:0,-[0,.189,.168,.156,.231][d]),Mt);let kt=ta(At(d===3?-1.09:-.287,Z,Mt)+.047*z,0,z*.031);Yr(w[13],Dt,kt),Yr(w[14],V(0,0,-.121),at),v||w[14].scale(j(1e-5,1e-5,1e-5));for(let Ct of[-1,1]){let O=Ct<0?9:11,Qt=et(Ct*.218,.488,.001),[Rt,gt,xt]=Aw[d];d===2&&Ct<0&&(Rt=.118,gt=-.138,xt=-.036);let G=j(Ct*Rt,gt,xt).applyMatrix4(w[13]);Ct<0&&d===4&&(G.copy(Qt).add(j(-.101,-.511+.129*I,.251*z-.082+I*.062)),Yr(w[15],G.clone().add(j(0,-.047,-.016)),ta(.19,0,0)));let F=og(Qt,G,j(Ct*.586,-1,.251),.31,.285);au(w[O],Qt,F,.312),au(w[O+1],F,G,.291)}this.tier!==2?this.shadow(a,c,l,r):this.shade&&(this.shade.visible=!1),this.a=t}record(){return[this.tone,...this.a.slice(0,13),...this.soles].map(t=>Math.round(t*1e4)*1e-4)}dispose(){this.root.removeFromParent(),this.bodyMaterial.dispose(),this.shade&&(this.shade.removeFromParent(),this.shade.material.dispose(),this.shade.geometry.dispose())}};function ag(n,t,e,i,s,r){let o=[];for(let a of e.people||[]){let[l,...c]=a;if(c.length!==15||!a.every(Number.isFinite)||![1,2,3,4].includes(c[6]))continue;let h=new bl(n,t,l);h.pose(c,r,i,s,It,!0),o.push(h)}return()=>{for(let a of o)a.dispose()}}var{sin:eE,cos:iE,min:hg,max:rp,hypot:Ew}=Math,Cw=new di(1,1);function Rw(n,t,e){let i=document.createElement("canvas"),s=i.getContext("2d"),r='600 29px system-ui,"PingFang SC",sans-serif';s.font=r,i.width=62+Math.ceil(s.measureText(n).width),i.height=60,s.font=r,s.fillStyle="#0a1b19bc",s.strokeStyle="#ffffff6f",s.lineWidth=1.8,s.beginPath(),s.roundRect?s.roundRect(1,1,i.width-2,58,28):s.rect(1,1,i.width-2,58),s.fill(),s.stroke(),s.beginPath(),s.arc(22,30,6.8,0,Math.PI*2),s.fillStyle=t?"#ffd389":"#79ebbf",s.fill(),s.textBaseline="middle",s.fillStyle="#ffffff",s.fillText(n,40,31);let o=new Sr(i);o.generateMipmaps=!0,o.minFilter=qn;let a={card:_t(o),depthMap:_t(e),anchor:_t(new Yt),probe:_t(j()),probe2:_t(j()),size:_t(new Yt),alpha:_t(1)},l=new Jt({uniforms:a,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`uniform vec2 anchor,size;
     varying vec2 vUv;
     void main(){vUv=uv;gl_Position=vec4(anchor+(position.xy+vec2(0.,.5))*size,0.,1.);}`,fragmentShader:`uniform vec3 probe,probe2;
     uniform sampler2D card,depthMap;
     varying vec2 vUv;
     uniform float alpha;
     void main(){
       float d=texture2D(depthMap,probe.xy).x;
       float e=texture2D(depthMap,probe2.xy).x;
       if(d<probe.z&&e<probe2.z)discard;
       vec4 c=texture2D(card,vUv);gl_FragColor=vec4(c.rgb,c.a*alpha);
     }`}),c=new ie(Cw,l);return c.frustumCulled=!1,c.userData.width=i.width*.5,c}var lg=(n,t,e,i)=>{let s=e.copy(n);s.y+=i;let r=s.clone().sub(t.position);s.addScaledVector(r,-hg(.65,.313/rp(.02,r.length()))),s.project(t).multiplyScalar(.5).addScalar(.5)};function Pw(n,t,e,i){let s=t.material.uniforms,r=n.head,o=r.clone();o.y+=.204;let a=e.position.distanceTo(r);if(o.project(e),t.visible=!1,a>95||o.z>=1||o.z<-1||Math.abs(o.x)>1.04||o.y<-1.1||o.y>1.05)return;let l=dt(1.12-.009*a,.66,1)*dt(innerHeight/555,.67,1);lg(r,e,s.probe.value,0),lg(r,e,s.probe2.value,-.265);let c=s.anchor.value;if(c.set(o.x,o.y),i){let h=o.x,u=o.y;for(let f=0;f<3;f++)c.set(h,u).multiplyScalar(1/(.883+.072*c.lengthSq()))}s.alpha.value=dt((95-a)/23)*dt((a-.32)*3),s.size.value.set(2*l*t.userData.width/innerWidth,2*l*30/innerHeight),c.y+=.011,t.visible=!0}function Iw(n){n.visitor.dispose(),n.tag.removeFromParent(),n.tag.material.uniforms.card.value.dispose(),n.tag.material.dispose()}var Lw=n=>Math.round(n*1e3)/1e3;function kw(n,t,e,i,s){let r=[n.x,n.y,n.z,We(n.yaw),n.pitch,dt((1.716-n.height)/.699),t,+e,+i,i?0:n.vx,i?0:n.vz,n.cycle%(Math.PI*2),n.mantle?2:n.grounded?0:1];return i&&r.push(...s.position.toArray()),r.map(Lw)}function zw(n,t){let e=n.samples,i=t-115;for(;e.length>=2&&e[1].stamp<=i;)e.shift();let s=e[0],r=e[1];if(!r)return s.v.slice();let o=dt((i-s.stamp)/rp(1,r.stamp-s.stamp)),a=s.v,l=r.v,c=o<.5?a.slice():l.slice();for(let h of[0,1,2,3,4,5,7,9,10,11])c[h]=a[h]+(h===3||h===11?We(l[h]-a[h]):l[h]-a[h])*o;return c}var cg=(n,t)=>Ew(n[0]-t[0],n[2]-t[2]),lu=class{constructor(t,e,i,s,r,o=!1){if(this.scene=t,this.world=e,this.post=i,this.walker=s,this.untangle=r,this.floor=(a,l)=>s.floor(a,l),this.tags=new on,this.actors=new Map,this.people=new Map,this.total=0,this.online=!1,this.active=!0,this.last=0,this.spawn=!0,this.look=null,this.identity=[0,window.fieldName||ot("我"),parseInt(window.fieldAccount?.slice(0,4),16)%12||0],this.attempt=0,this.single=o,this.status=document.getElementById("fieldMode"),window.leaveWorld=()=>this.stop(),o){this.describe(ot("离线"));return}this.connect(),this.ping=setInterval(()=>{let a=performance.now();this.look&&a-this.last>1600&&this.online&&this.transmit(a),this.online&&a-this.heard>10500&&this.socket?.close(4e3)},1800),addEventListener("pagehide",()=>this.stop()),addEventListener("pageshow",a=>{a.persisted&&!this.active&&location.reload()}),document.addEventListener("visibilitychange",()=>{this.active&&!document.hidden&&!this.socket&&!this.superseded&&this.connect()})}describe(t,e=!1){this.status&&(this.status.textContent!==t&&(this.status.textContent=t),this.status.classList.toggle("live",e))}connect(){if(clearTimeout(this.retry),this.single||!this.active||this.socket||this.superseded)return;this.describe(this.attempt?ot("重新连接中"):ot("正在联机")),this.sent=null;let t;try{{let e=new URL("/ws/field",location.href);e.protocol=location.protocol==="https:"?"wss:":"ws:",e.searchParams.set("account",window.fieldAccount),t=new WebSocket(e)}this.socket=t}catch{this.reconnect();return}t.onmessage=e=>{if(!this.active||t!==this.socket||(this.heard=performance.now(),e.data==="="))return;let i=JSON.parse(e.data);if(i.self){this.identity=i.self,this.online=!0,this.attempt=0,this.look&&this.transmit(this.heard);return}let[s,r]=i;this.total=s;let o=(s||1)+" "+ot("人在线");this.describe(o,!0),this.people.clear();for(let[a,l,c,h]of r)this.people.set(a,{id:a,name:l,suit:c,v:h,stamp:this.heard});if(this.spawn&&this.look&&!this.look[8]){this.spawn=!1;let a=r.map(l=>l[3]);a.some(l=>cg(l,this.look)<.74)&&this.untangle(a)}},t.onclose=e=>{this.socket===t&&(this.online=!1,this.total=0,this.people.clear(),this.socket=null,(e.code===4001||e.code===4003||e.code===1008)&&(this.superseded=!0),this.active&&!this.superseded?(this.describe(ot("重新连接中")),this.reconnect()):this.active&&this.describe(ot("已离线")))}}reconnect(){this.retry=setTimeout(()=>this.connect(),hg(13e3,850*Math.pow(1.7,this.attempt++)))}transmit(t){let e=this.socket;if(e?.readyState!==1||e.bufferedAmount>800||!this.look)return;let i=JSON.stringify(this.look),s=i===this.sent;s&&t-this.last<(this.total>1?126:660)||(e.send(s?"=":i),this.sent=i,this.last=t)}stop(){clearInterval(this.ping),clearTimeout(this.retry),this.active=!1,this.online=!1,this.socket?.close(1e3),this.socket=null}step(t,e,i,s,r,o,a,l){let c=performance.now();this.look=kw(this.walker,r,o,a,l),this.online&&c-this.last>91&&this.transmit(c);let[h,u,f]=this.identity;a?this.people.set(h,{id:h,name:u,suit:f,v:this.look.slice(0,13),stamp:c}):this.people.delete(h);for(let[d,p]of this.actors)this.people.has(d)||(Iw(p),this.actors.delete(d));this.visible=0;for(let[d,p]of this.people){let v=this.actors.get(d);if(!v){let _=new bl(this.scene,this.world,p.suit),y=Rw(p.name,d===h,this.post.target.depthTexture);v={visitor:_,tag:y,samples:[],lift:p.v[7]},this.actors.set(d,v),this.tags.add(y)}v.stamp!==p.stamp&&(v.samples.length&&cg(p.v,v.samples.at(-1).v)>3.5&&(v.samples.length=0),v.samples.push(p),v.stamp=p.stamp,v.samples.length>6&&v.samples.shift());let g=zw(v,c);v.lift=ee(v.lift,g[7],15,s),g[7]=v.lift;let m=Math.hypot(t.position.x-g[0],t.position.z-g[2],rp(0,Math.abs(t.position.y-g[1]-.9)-.84));if(m<.315||m>t.far+1){v.visitor.root.visible=v.tag.visible=!1,v.visitor.shade&&(v.visitor.shade.visible=!1);continue}v.visitor.root.visible=!0,v.visitor.pose(g,i,t,e,this.floor),Pw(v.visitor,v.tag,t,a),v.tag.visible&&this.visible++}}draw(t,e){if(!this.visible||document.body.classList.contains("clear"))return;let i=t.autoClear;t.autoClear=!1;try{t.setRenderTarget(null),t.render(this.tags,e)}finally{t.autoClear=i}}snapshot(t){let e=[],i=new wr().setFromProjectionMatrix(new fe().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),s=new xi;for(let{visitor:r}of this.actors.values())!r.root.visible||!r.a||(s.center.copy(r.root.position),s.center.y+=.96,s.radius=1.36,i.intersectsSphere(s)&&e.push(r.record()));return e}stats(){return{mode:this.single?"offline":"online",online:this.online,count:this.total,peers:this.people.size-Number(this.people.has(this.identity[0])),tags:this.visible,pilot:this.actors.has(this.identity[0]),tiers:[...this.actors.values()].map(t=>t.visitor.tier)}}};function cu(n,t,e){let i=le(zi(Math.floor(n*943),Math.floor(t*2341))),s=It(n,t),r=10.1+i()*12.8,o=e/1.23,a=(i()-.5)*2.38,l=(i()-.5)*2.38;return{x:n,y:s,z:t,r:o,h:r,ax:a,az:l,rng:i}}var{abs:ug,hypot:hu,max:lp,min:op}=Math,Si=j(),fg=new WeakMap,ap=.133,uu=.155,Dw=[[.142,0],[0,.142],[-.142,0],[0,-.142],[.101,.101],[-.101,.101],[.101,-.101],[-.101,-.101]];function fu(n,t,e,i){let s=n.velocity,r=-s.dot(t);if(r<=0)return;if(r>e){n.hit();return}let o=H(.38,e,r);s.addScaledVector(t,r);let a=t.y>.72?1.9:.68;s.multiplyScalar(Math.exp(-i*a)*(1-o*.123)),r>.57&&s.addScaledVector(t,r*(.083+.199*o)),r>.52&&n.touchTime<=0&&(n.touchTime=.085,n.taps++,n.bump=lp(n.bump,.047+o*.189))}function Uw(n,t,e){let i=n.position,s=fg.get(t);s||(s=cu(t[0],t[1],t[2]),fg.set(t,s));let r=i.y-s.y;if(r>s.h+uu||r<-1.67-s.r-uu)return;let o=(r+.18)/(s.h*.133+.18),a=dt((r-s.h*.133)/(.867*s.h)),l=o<=1?.104*dt(o):At(.104,1,a),c=(o<=1?At(1.62,1,dt(o)):At(1,.21,a))*s.r+uu,h=i.x-s.x-s.ax*l,u=i.z-s.z-s.az*l;if(ug(h)>=c||ug(u)>=c)return;let f=hu(h,u);f>=c||(f>1e-5?Si.set(h/f,0,u/f):Si.set(1,0,0),i.addScaledVector(Si,c-f+2e-4),fu(n,Si,14.6,e))}function dg(n,t,e){let i=n.position,s=n.velocity,r=n.index;if(r.stems){let y=r.stems(i.x,i.z);if(y){for(let x of y)if(Uw(n,x,e),n.crashed)return}}else if(r.blocked(i.x,i.z,uu,i.y)&&(Si.copy(t).sub(i).normalize(),i.copy(t),fu(n,Si,14.6,e),n.crashed))return;let o=i.x,a=i.z,l=r.height(o,a),c=l+ap,h=0,u=0,f=l,d=r.map&&r.stems?r.nearRocks?.(o,a):null;if(d)for(let y of d)y.high>f&&(f=y.high);if(!d||f>i.y-.16||l>i.y-1.72)for(let[y,x]of Dw){let w=r.height(o+y,a+x)+.057;w>c&&(c=w,h=y,u=x)}if(i.y>=c)return;let p=.091,v=(y,x)=>dt(r.height(y,x)-i.y,-.37,.37),g=v(o+h-p,a+u)-v(o+h+p,a+u),m=v(o+h,a+u-p)-v(o+h,a+u+p),_=c-i.y;if(_>.128&&(hu(g,m)<.027&&(g=-h,m=-u),hu(g,m)<.01&&(g=t.x-o,m=t.z-a),hu(g,m)>1e-6)){Si.set(g,0,m).normalize(),Si.x*(o-t.x)+Si.z*(a-t.z)>0&&Si.negate(),i.x=t.x,i.z=t.z,i.addScaledVector(Si,.002),fu(n,Si,14.4,e),i.y=lp(i.y,op(t.y,r.height(i.x,i.z)+ap));return}Si.set(g,2*p,m).normalize(),Si.y<.48&&_>.016?(i.addScaledVector(Si,op(.049,_*Si.y+.003)),i.y=lp(i.y,op(c,r.height(i.x,i.z)+ap))):i.y=c,fu(n,Si,13.6,e)}var{abs:wl,min:Fw,max:du,sqrt:Nw,atan2:Bw}=Math,pu=(n,t,e)=>+(!!n[t]||!!n[e]),cp=n=>Math.sign(n)*dt((wl(n)-.047)/.953),hp=n=>n*(.57+.43*n*n),xg=9.81,yg=46.7,ia=(-.32+Nw(.32*.32+4*.68*xg/yg))/(2*.68),pg=j(0,1,0),Ow=j(1,0,0),mu=j(),mg=j(),gg=j(),vg=j(),Vw=new _e,Gw=new _e,gu=class{constructor(){this.position=j(),this.launch=j(),this.velocity=j(),this.omega=j(),this.rot=new _e,this.inputs=[0,0,0,0],this.rates=j(),this.angle=11,this.motors=ia,this.touch=[null,null],this.press=!1,this.stickConnected=!1,this.throttle=ia,this.time=0,this.crashed=!1,this.strength=1,this.clearMouse(),this.bump=this.taps=this.touchTime=0}begin(t,e){let i=t.position,s=t.getWorldDirection(mg);this.index=e.index,this.az=Bw(-s.x,-s.z),this.launch.copy(i);for(let r of[.76,.47,.22,0]){let o=i.x+s.x*r,a=i.z+s.z*r;if(this.index.blocked(o,a,.31,i.y))continue;let l=this.index.height(o,a);if(!(l>i.y+.18&&r>0)){this.launch.set(o,du(i.y+.27,l+.773),a);break}}this.reset()}reset(){this.position.copy(this.launch),this.rot.setFromAxisAngle(pg,this.az),this.velocity.set(0,0,0),this.omega.set(0,0,0),this.inputs.fill(0),this.crashed=!1,this.time=0,this.throttle=this.motors=ia,this.throttleLinked=!1,this.throttleAxis=null,this.touch=[null,null],this.strength=1,this.impact=0,this.speed=0,this.distance=0,this.clearMouse(),this.bump=this.taps=this.touchTime=0}clearMouse(){this.pitchMove=this.rollMove=this.mouseRoll=this.mousePitch=0}moveMouse(t,e){this.crashed||!Number.isFinite(t+e)||(this.rollMove=dt(this.rollMove+t*.00261,-1.12,1.12),this.pitchMove=dt(this.pitchMove+e*.00261,-1.12,1.12))}read(t,e,i=null){if(!i&&typeof navigator<"u")try{i=Array.from(navigator.getGamepads?.()||[]).find(g=>g&&g.connected&&g.axes.length>=4)}catch{}let s=i?.axes,r=+!!t.KeyD-+!!t.KeyA,o=pu(t,"ArrowDown","KeyK")-pu(t,"ArrowUp","KeyI"),a=pu(t,"ArrowRight","KeyL")-pu(t,"ArrowLeft","KeyJ"),l=+!!t.KeyW-+!!t.KeyS,c=this.touch[0],h=this.touch[1],u=!!(c||h);if(s){let g=cp(s[0]),m=cp(s[2]),_=cp(s[3]),y=dt(.5-.5*s[1]);this.throttleAxis==null&&(this.throttleAxis=y),wl(y-this.throttleAxis)>.04&&(this.throttleLinked=!0),r||(r=g),o||(o=_),a||(a=m),wl(g)+wl(m)+wl(_)>.01&&(u=!0),this.throttleLinked&&!l&&(this.throttle=i.mapping==="standard"?y<.5?y*ia*2:ia+(y-.5)*(1-ia)*2:y);let x=!!i.buttons[3]?.pressed;x&&!this.press&&this.reset(),this.press=x}else this.throttleLinked=!1;c&&(r=c.x,this.throttle=dt((1-c.y)*.5)),h&&(o=h.y,a=h.x),this.stickConnected=!!s,this.throttle=dt(this.throttle+l*e*(t.ShiftLeft||t.ShiftRight?.993:.479));let f=this.inputs,d=u?38:11.7;f[0]=ee(f[0],r,d,e),f[1]=this.throttle,f[2]=ee(f[2],a,d,e),f[3]=ee(f[3],o,d,e);let p=t.ShiftLeft||t.ShiftRight,v=(u?587:p?529:178)*ni;this.rates.set(hp(f[3])*v,-hp(f[0])*(u?356:p?287:122)*ni,-hp(f[2])*v)}step(t,e,i,s){this.read(e,t,s),this.touchTime=du(0,this.touchTime-t),this.bump*=Math.exp(-t*13.5);let r=this.velocity,o=this.position,a=this.omega;if(this.crashed)this.impact+=t;else{let h=du(1,Math.ceil(t*200)),u=t/h,f=1-Math.exp(-u*54);for(let d=0;d<h&&!this.crashed;d++){this.time+=u,this.motors=ee(this.motors,this.throttle,31.7,u);let p=dt(this.pitchMove*f,-u*8.9,u*8.9),v=dt(this.rollMove*f,-u*8.9,u*8.9);this.pitchMove-=p,this.rollMove-=v,this.mousePitch=ee(this.mousePitch,p/(u*5.1),28,u),this.mouseRoll=ee(this.mouseRoll,v/(u*5.1),28,u),a.x=ee(a.x,this.rates.x+p/u,38.7,u),a.y=ee(a.y,this.rates.y,29.2,u),a.z=ee(a.z,this.rates.z-v/u,40.4,u);let g=a.length();g>1e-6&&(vg.copy(a).multiplyScalar(1/g),this.rot.multiply(Vw.setFromAxisAngle(vg,u*g)).normalize()),mu.copy(pg).applyQuaternion(this.rot);let m=yg*this.motors*(.32+.68*this.motors);r.addScaledVector(mu,u*m),r.y-=u*xg,r.multiplyScalar(1/(1+u*(.135+.0211*r.length()))),r.addScaledVector(mu,-u*.096*r.dot(mu)),gg.copy(o),o.addScaledVector(r,u),dg(this,gg,u)}}this.speed=r.length(),this.distance=o.distanceTo(this.launch),this.height=du(0,o.y-this.index.height(o.x,o.z)-.133);let l=mg.copy(o).sub(this.launch),c=0;if(this.distance>3.1)for(let h=1;h<12;h++){let u=h/12,f=this.launch.x+u*l.x,d=this.launch.z+u*l.z,p=this.launch.y+u*l.y;(this.index.height(f,d)>p||this.index.blocked(f,d,.091,p))&&(c+=.105)}this.strength=ee(this.strength,dt(.988-.54*H(3,229,this.distance)-Fw(.48,c),.14,1),6.4,t),i.position.copy(o),i.quaternion.copy(this.rot).multiply(Gw.setFromAxisAngle(Ow,this.angle*ni)),i.near=.056,i.far=252,i.fov=i.aspect<.9?108:88}hit(){this.impact=0,this.crashed=!0,this.motors=0,this.velocity.set(0,0,0),this.omega.set(0,0,0)}};var{abs:wE,hypot:_g,max:ME,min:Hw,sin:$s,cos:Js,floor:up,sqrt:Ww}=Math;function vu(n,t,e,i,s=!1){let r=s?1:2,o=r*12,a=n*o,l=t*o,c=a>=-24&&a<24&&l>=-24&&l<24,h=(C,I)=>up(C/o)===n&&up(I/o)===t,u=[],f=[],d=zi(n,t)^174008,p=le(d);if(c)u.push(...i.trunks.filter(([C,I])=>h(C,I))),f.push(...i.spots.filter(C=>h(C.x,C.z)));else for(let C=n*r;C<(n+1)*r;C++)for(let I=t*r;I<(t+1)*r;I++){let L=Vr(C*12,I*12,zi(C,I)).map(([N,W,$])=>[N,W,$*1.23]);u.push(...L),e<2&&f.push(...Oo(L))}let v=[],g=[];function m(C,I,L,N,W,$,st,et,q,Z){v.push(C,I,L,N,W,$,st,et,q,Z)}function _(C,I,L,N){g.push(C,I,L,L,I,N)}let y=[36,14,6][e]*r,x=y+1,w=o/y,A=new Float32Array((y+3)*(y+3)),T=y+3;for(let C=-1;C<=y+1;C++)for(let I=-1;I<=y+1;I++){let L=a+I*w,N=l+C*w;A[I+1+(C+1)*T]=It(L,N)}for(let C=0;C<=y;C++)for(let I=0;I<=y;I++){let L=a+I*w,N=l+C*w,W=I+1+(C+1)*T,$=A[W-1]-A[W+1],st=A[W-T]-A[W+T],et=1/Ww($*$+st*st+4*w*w),q=A[W],Z=v.length/10;m(L,q,N,$*et,2*w*et,st*et,L,N,0,ci(L,N)),I&&C&&_(Z-x-1,Z-1,Z-x,Z)}for(let C=0;C<4;C++){let L=function(N){return C<2?N+C*y*x:N*x+(C-2)*y},I=v.length/10;for(let N=0;N<=y;N++){let W=L(N)*10;m(v[W],v[W+1]-3.3,v[W+2],v[W+3],v[W+4],v[W+5],v[W],v[W+2],0,1),N&&_(L(N-1),L(N),I+N-1,I+N)}}function S(C,I,L,N,W,$){let st=I[0]-C[0],et=I[1]-C[1],q=I[2]-C[2],Z=_g(st,et,q);if(Z<.003)return;let at=_g(st,q),V=at<1e-5?1:-q/at,vt=at<1e-5?0:st/at,yt=vt*et/Z,Mt=(q*V-st*vt)/Z,Dt=-V*et/Z;for(let kt=0;kt<=W;kt++){let Ct=kt/W,O=Js(Ct*Kt),Qt=$s(Ct*Kt),Rt=O*V+Qt*yt,gt=Qt*Mt,xt=O*vt+Qt*Dt,G=v.length/10;m(C[0]+L*Rt,C[1]+L*gt,C[2]+L*xt,Rt,gt,xt,Ct,C[1]*.48,2,$),m(I[0]+N*Rt,I[1]+N*gt,I[2]+N*xt,Rt,gt,xt,Ct,I[1]*.48,2,$),kt&&_(G-2,G-1,G,G+1)}}function b(C,I,L,N,W,$,st){let et=v.length/10,q=p()*Kt,Z=.78+.44*p(),at=.77+.51*p(),V=(p()-.5)*.46*N,vt=(p()-.5)*.51*N;m(C-V*.39,I-W*.76,L-vt*.39,0,-1,0,.5,0,3,$*.49),m(C+V,I+W,L+vt,0,1,0,.5,1,3,$*1.14);for(let yt=0;yt<st;yt++){let Mt=Kt*yt/st+q,Dt=Js(Mt),kt=$s(Mt),Ct=N*(.77+p()*.417),O=Ct*(.49+p()*.452),Qt=W*(p()*.409-.337),Rt=.715+p()*.427;m(C+Z*Dt*Ct,I+Qt,L+at*kt*Ct,Dt,-.211,kt,.5+.5*Dt,.5+.5*kt,3,$*Rt*.75),m(C+Z*Dt*O+V,I+W*(.452+.415*p()),L+at*kt*O+vt,Dt,.82,kt,.5+.5*Dt,.5+.5*kt,3,$*Rt);let gt=et+2+yt*2,xt=et+2+(yt+1)%st*2;g.push(gt,xt,et,xt+1,gt+1,et+1),_(gt,gt+1,xt,xt+1)}}let M=[[.012,.005,.152,.415],[.158,.009,.347,.403],[.356,.004,.49,.371],[.508,.026,.655,.377],[.679,.01,.824,.426],[.009,.618,.193,.997],[.204,.562,.372,.998],[.408,.596,.581,.997]];function P(C,I,L,N,W,$,st,et){let q=Js(N),Z=$s(N),at=up(p()*M.length),V=M[at],vt=W*(V[2]-V[0])/(V[3]-V[1])*et,yt=p()*1.39-.63,Mt=.218+p()*.329;for(let Dt=0;Dt<3;Dt++){let kt=Dt*.5,Ct=$*kt-W*Mt*kt*kt,O=2*kt*Mt-$/W,Qt=v.length/10;for(let Rt=0;Rt<2;Rt++){let gt=(Rt-.5)*vt;m(C+q*kt*W+Z*gt,I+Ct+yt*gt,L+Z*kt*W-q*gt,q*O-Z*yt,1,Z*O+q*yt,V[2*Rt],V[3]+(V[1]-V[3])*kt,1,st*(.63+.37*kt))}Dt&&_(Qt-2,Qt-1,Qt,Qt+1)}}function U(C,I,L,N,W,$=1){let st=p()*Kt;for(let et=0;et<W;et++){let q=st+2.39996*et,Z=N*(.47+p()*.63);P(C,I,L,q,Z,N*(.35+.76*p()),.75+p()*.7,$)}}function k(C,I,L,N){let W=p()*Kt;for(let $=0;$<4;$++){let st=W+$*2.4,et=Js(st),q=$s(st),Z=N*(.66+p()*.47),at=(p()-.31)*.77*Z;S([C,I,L],[C+et*Z,I+at,L+q*Z],.029,.009,3,.67);for(let V=0;V<7;V++){let vt=.24+V*.123;P(C+et*Z*vt,I+at*vt,L+q*Z*vt,st+(V%2?-1:1)*(.54+p()*.873),Z*(.273+p()*.277),Z*(p()*.56-.07),.61+.51*p(),1.16)}}}for(let[C,I,L]of u){let N=cu(C,I,L),{y:W,h:$,r:st,ax:et,az:q}=N;p=N.rng;let Z=.61+.48*p(),at=2+p()*2.09,V=.72+.48*p(),vt=[C,W-.18,I],yt=[C+et,W+$,I+q];if(e)(e<2||st>.29)&&S([C,W-1.4,I],yt,st*1.23,.241*st,e===1?5:3,Z);else{S([C,W-1.67-st,I],vt,st,st*1.62,9,Z);let Mt=[C+et*.104,W+$*.133,I+q*.104];if(S(vt,Mt,st*1.62,st,9,Z),S(Mt,yt,st,.21*st,8,Z),st>.18)for(let Dt=0;Dt<4;Dt++){let kt=Dt*1.56+C,Ct=C+$s(kt)*st*3.3,O=I+Js(kt)*st*3.3;S([C,W+3.13*st,I],[Ct,It(Ct,O)-.049,O],st*.5,st*.15,5,Z)}}if(e<2)for(let Mt=0;Mt<(e===1?3:4);Mt++){let Dt=Mt*2.42+I,kt=1.71+p()*2.31,Ct=.392+Mt*.109+p()*.14,O=[C+et*Ct,W+$*Ct,I+q*Ct],Qt=[O[0]+$s(Dt)*kt,O[1]+kt*.46,O[2]+Js(Dt)*kt];if(S(O,Qt,st*.433,.025,e===1?3:5,Z),!e&&(k(...Qt,kt*.734),st>.289&&Mt===0&&he(Qt[0],Qt[2])>.5)){let Rt=[Qt[0]+.25,Qt[1]-Hw($*Ct-.72,kt*1.78),Qt[2]-.16];S(Qt,Rt,.025,.008,3,.74),U(...Rt,.51,7)}if(e===1)for(let Rt=0;Rt<5;Rt++){let gt=Dt+Rt*1.27,xt=at*(.256+p()*.291);P(...Qt,gt,xt,.37*xt,V*.753,1.42)}b(...Qt,at*.541,.436+at*.27,V*.71,e?5:7)}if(b(...yt,at*(e===2?1.21:1.01),at*.712,V,e===2?5:8),e===2)for(let Mt=0;Mt<(st>.371?2:1);Mt++){let Dt=p()*Kt;b(yt[0]+at*.745*$s(Dt),yt[1]-1.411-p()*2.9,yt[2]+at*.745*Js(Dt),at*.831,at*.61,V*(.62+.32*p()),4)}if(e||k(...yt,at*1.29),e<2)for(let Mt=0;Mt<3;Mt++)b(yt[0]+at*.72*$s(Mt*2.06+I),yt[1]-.88+p()*1.37,yt[2]+at*.72*Js(Mt*2.06+I),at*.699,at*.508,V,6)}if(e<2){for(let C of f){if(!C.base)continue;let I=C.base,L=[C.x,C.y-C.rad*.98,C.z],N=[.47*I[0]+.53*L[0],.47*I[1]+.53*L[1]+.202,.47*I[2]+.53*L[2]];S(I,N,3.13*C.rad,1.67*C.rad,6,.76),S(N,L,1.67*C.rad,C.rad,6,.74),S(L,C.tip,C.rad,C.rad*.136,5,.78),e||U(...C.tip,.29,6)}p=le(d^347);for(let C=0;C<(e===1?s?21:79:309);C++){let I=a+p()*o,L=l+p()*o;if(he(I,L)<.163||I*I+L*L<3.24||!Ys(I,L))continue;let W=It(I,L)-.061,$=.361+p()**1.25*1.63;e?b(I,W+$*.44,L,$*.946,$*.659,.56,5):U(I,W,L,$,6)}}let z=new Float32Array(v),B=v.length/10>65535?new Uint32Array(g):new Uint16Array(g);return{i:n,j:t,lod:e,verts:z,indices:B}}var bg=`
   attribute vec4 bio;
   varying vec3 P,N;
   varying vec4 id;
   uniform float tTime;
   void main(){
      P=position;N=normal;id=bio;
      if(bio.z==1.)P.xz+=vec2(.024,.013)*bio.y*sin(tTime*1.36+P.x*.56+P.z*1.4);
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,wg=Pe+wi+ti+`
varying vec3 P,N;
varying vec4 id;
uniform sampler2D tgranite,tsoil,tlitter,tmoss,tbark,tstones,tnormalBark,tfronds,tfrondsN,tfrondsA;
void main(){
  if(mirrorCut>0.&&P.y<level(P.z)-.058)discard;
  vec3 V=P-cameraPosition;float d=length(V);V/=d;
  vec3 n=normalize(N);if(dot(n,V)>0.)n=-n;
  float leaf=0.,shine=.041,ao=1.;
  float h=P.y-level(P.z);
  float v=texture(density3,P*.124).r;
  float t=texture(density3,P*.337).r;
  float wet=1.-smoothstep(-.28,.616,h);
  vec3 a;
  if(id.z<.5){
    float steep=smoothstep(.14,.527,1.-n.y+.45*(t-.5));
    vec2 st=P.xz*.49+.048*v;
    vec3 soil=texture2D(tsoil,st).rgb;
    vec3 leafbed=texture2D(tlitter,st*1.31).rgb;
    vec3 grit=texture2D(tstones,P.xz*.66).rgb;
    vec3 rock=texture2D(tgranite,vec2(P.x+P.z,P.y+.26*P.x)*.327).rgb;
    a=mix(mix(soil,leafbed,.68*v+.18),grit,1.-smoothstep(.0,.66,h))*vec3(.79,.87,.69);
    a=mix(a,rock*vec3(.72,.85,.83),steep);a*=a;
    float grass=smoothstep(.172,.794,id.w+.246*(t-.5))*smoothstep(.058,.634,h)*(1.-steep);
    a=mix(a,mix(vec3(.037,.087,.02),vec3(.128,.172,.044),smoothstep(.25,.83,v*.71+t*.29)),grass);
    a*=.74+.56*t;ao=.54+.48*v+.11*grass;shine+=.345*wet;
  }else if(id.z<1.5){
    float alpha=texture2D(tfrondsA,id.xy).r;
    if(alpha<mix(.467,.293,smoothstep(2.,22.,d)))discard;
    vec3 albedo=texture2D(tfronds,id.xy).rgb;
    vec3 normalMap=texture2D(tfrondsN,id.xy).rgb-.5;
    n=normalize(n+vec3(normalMap.xy,normalMap.z-.398)*.621);
    a=albedo*albedo*vec3(.729,1.182,.643)*id.w;
    leaf=1.;shine=.172;ao=.75;
  }else if(id.z<2.5){
    vec3 bark=texture2D(tbark,id.xy).rgb;
    vec3 moss=mossPatch(tmoss,id.xy*.43);
    a=mix(bark,moss*vec3(.53,.84,.57),smoothstep(.457,.753,.58*v+.42*t))*id.w;
    a*=a;ao=.69+.23*t;
    if(d<12.)n=normalize(n+(texture2D(tnormalBark,id.xy).xzy-.5)*.73);
  }else{
    vec3 r=P*vec3(.386,.493,.371);
    float filigree=texture(density3,r+vec3(.0,tTime*.003,.0)).r;
    float pocket=smoothstep(.28,.68,.36*v+.64*filigree);
    float tuft=texture(density3,P*1.052).r;
    float breakup=.29*filigree+.22*pocket+.49*tuft;
    float rim=p5(1.-sat(abs(dot(V,n))));
    float detail=texture(density3,P*2.487).r;
    float volume=mix(.633,.327,smoothstep(3.,40.,d))+.213*rim;
    if(breakup*.83+detail*.17<volume*(1.-.25*smoothstep(66.,191.,d)))discard;
    vec3 fine=mossPatch(tmoss,(P.xz*.64+.23*P.y));
    a=mix(vec3(.015,.051,.021),vec3(.072,.151,.029),clamp(.93*pocket+.22*t,0.,1.))*id.w*(.49+fine);
    a*=.68+.64*detail;leaf=.82;ao=.44+.5*pocket;n=normalize(n*.6+vec3(tuft-.41,t-.37,filigree-.5)*1.42);
  }
  float cover=smoothstep(7.,20.,h);
  float l=d<25.?sunMask(P,1.):(.138+.266*v);
  l=mix(l,.34+.61*v,cover);
  if(id.z<.5)l=max(l,.66*id.w*(.57+.54*v));
  float scatter=leaf*pow(sat(dot(V,sun)),2.);
  float ndl=dot(n,sun);
  vec3 gi=(.58+.46*n.y)*skylight*vec3(.53,.65,.5)+fill*vec3(.27,.42,.28);
  vec3 light=a*(1.-.31*wet)*(gi*ao+sunlight*sunLux*(3.03*l*(max(0.,ndl)+.75*leaf*max(0.,-ndl)+.094)+.65*scatter*l+leaf*.058));
  light+=shine*sunlight*sunLux*l*pow(sat(dot(reflect(V,n),sun)),37.);
  light+=skylight*shine*(.67+.54*v)*(p5(1.-sat(dot(-V,n)))+.06);
  float depth=1.-exp(-max(0.,d-13.)*(.0091+.0058*(1.-cover)));
  float fall=smoothstep(129.,204.,d);
  vec3 sky=mix(haze*.57,horizon*.773,fall);
  light=mix(light,sky,max(depth*.882,fall));
  gl_FragColor=vec4(film(light)+grain(),1.);
}`;var{floor:xu,hypot:qw}=Math,fp=(n,t)=>n+"/"+t,Ks=class{constructor(t,e,i,s=!1){this.backdrop=s,this.mat=new Jt({uniforms:e,vertexShader:bg,fragmentShader:wg,side:be}),this.base={trunks:i.trunks,spots:i.spots},this.blocks=new Map,this.jobs=[],this.pending=new Set,this.wanted=new Map,this.ready=!1,this.open=!1,this.rev=0,this.busy=!1,this.trees=new fi,this.trees.visible=s,t.add(this.trees)}start(t,e){if(!this.active){this.active=!0;try{this.url="static/air.js";let i=this.worker=new Worker(this.url);i.onmessage=s=>this.accept(s.data),i.onerror=s=>{s.preventDefault(),this.closeWorker(),this.pending.clear(),this.plan(this.x,this.z,!0)},i.postMessage({init:this.base})}catch{this.closeWorker()}}this.plan(t,e)}closeWorker(){this.worker?.terminate(),this.worker=null,this.url&&(this.url=null)}plan(t,e,i=!1){let s=this.backdrop?12:9,r=xu(t/s),o=xu(e/s);if(!i&&r===this.a&&o===this.b)return;this.x=t,this.z=e,this.a=r,this.b=o;let a=this.backdrop?12:24,l=xu(t/a),c=xu(e/a),h=[];this.wanted.clear();for(let u=l-10;u<=l+10;u++)for(let f=c-10;f<=c+10;f++){let d=qw((u+.5)*a-t,(f+.5)*a-e);if(d>(this.backdrop?124:230))continue;let p=fp(u,f),v=this.blocks.get(p)?.lod;if(this.backdrop&&d<21)continue;let g=this.backdrop?d<59?1:2:d<(v===0?45:36)?0:d<(v===1?86:73)?1:2;this.wanted.set(p,g),g!==v&&!this.pending.has(p)&&h.push([u,f,g,d])}this.jobs=h.sort((u,f)=>u[3]-f[3]);for(let[u,f]of this.blocks)this.wanted.has(u)||(this.trees.remove(f.object),f.object.geometry.dispose(),this.blocks.delete(u));this.pump()}pump(){if(!(!this.active||this.hold))for(;this.jobs.length&&this.pending.size<(this.worker?6:1);){let[t,e,i]=this.jobs.shift();if(this.pending.add(fp(t,e)),this.worker)this.worker.postMessage({jobs:[[t,e,i]],walk:this.backdrop});else{let s=this.run;setTimeout(()=>{this.active&&s===this.run&&this.accept(vu(t,e,i,this.base,this.backdrop))},1)}}}freeze(t){if(this.hold=t,!t){let e=this.deferred||[];if(this.deferred=null,this.active){for(let i of e)this.accept(i);this.pump()}}}accept({i:t,j:e,lod:i,verts:s,indices:r}){if(!this.active)return;if(this.hold){(this.deferred||=[]).push({i:t,j:e,lod:i,verts:s,indices:r});return}let o=fp(t,e);if(this.pending.delete(o),this.wanted.get(o)===i){let a=this.blocks.get(o);a&&(this.trees.remove(a.object),a.object.geometry.dispose());let l=new de,c=new Os(s,10);for(let[u,f,d]of[["position",3,0],["normal",3,3],["bio",4,6]])l.setAttribute(u,new fs(c,f,d));l.setIndex(new ce(r,1)),l.computeBoundingSphere();let h=new ie(l,this.mat);i===0&&(h.layers.enable(3),this.shadowDirty=!0),h.name=(this.backdrop?"Ridge ":"Air ")+o,this.backdrop&&(h.visible=!this.covered(t,e)),h.renderOrder=i,this.trees.add(h),this.blocks.set(o,{object:h,lod:i,i:t,j:e})}else this.wanted.has(o)&&this.jobs.unshift([t,e,this.wanted.get(o),0]);this.pump(),this.ready||(this.ready=this.blocks.size>=24&&!this.jobs.some(a=>a[2]===0))}dispose(){this.deferred=null,this.hold=!1,this.active=!1,this.ready=!1,this.run=(this.run||0)+1,this.closeWorker();for(let t of this.blocks.values())t.object.geometry.dispose();this.trees.clear(),this.blocks.clear(),this.pending.clear(),this.wanted.clear(),this.jobs.length=0,this.a=this.b=this.ci=this.cj=null,this.colliders?.clear()}};var{abs:Mg,floor:Sg,hypot:Xw,max:DE,min:UE}=Math,Yw=(n,t)=>n+"/"+t,yu=class extends Ks{constructor(t,e,i,s){super(t,e.uniforms,i.base),this.colliders=new Map,Object.assign(this,{w:e,scene:t,land:i,stream:s})}enter(t,e){this.open=!0,this.w.aerial=!0;let i=this.land;this.saved=new Map;for(let s of[...i.centralObjects,i.far.mesh,...[...i.chunks.values()].flatMap(r=>r.meshes)])this.saved.set(s,s.visible),s.visible=s===this.w.fork||s.name.startsWith("Streamside ");this.restore={};for(let s of["trunks","rocks","spots"])this.restore[s]=this.w[s].slice();this.trees.visible=!0,this.shadowDirty=!0,this.update(t,e)}exit(){if(this.open){this.open=!1,this.w.aerial=!1;for(let[s,r]of this.saved)s.visible=r;this.saved.clear(),this.trees.visible=!1;let t=this.w;for(let s of["trunks","rocks","spots"])t[s].length=0,t[s].push(...this.restore[s]);t.index.build(t),this.restore=null;let{x:e,z:i}=this.land.player;this.land.update(e,i),t.shadow(e,i)}this.dispose()}refresh(t,e){let i=Sg(t/12),s=Sg(e/12),r=this.w;if(i===this.ci&&s===this.cj)return;this.ci=i,this.cj=s;let o=this.land.base,a=Mg(t)<83&&Mg(e)<83;for(let c of["trunks","rocks","spots"])r[c].length=0,a&&r[c].push(...o[c]);let l=new Map;for(let c=i-4;c<=i+4;c++)for(let h=s-4;h<=s+4;h++){if(c>=-2&&c<2&&h>=-2&&h<2)continue;let u=Yw(c,h),f=this.colliders.get(u);if(!f){let d=Vr(c*12,h*12,zi(c,h)).map(([p,v,g])=>[p,v,g*1.23]);f={trunks:d,spots:Oo(d),rocks:[]},r.geology.region(f.rocks,c,h)}l.set(u,f);for(let d of["trunks","rocks","spots"])r[d].push(...f[d])}this.colliders=l,r.index.build(r),this.rev++}update(t,e){this.plan(t,e),this.refresh(t,e);let i=this.w;i.geology.sync(i.rocks,t,e,-this.rev,!1,!0),(this.shadowDirty||Xw(t-i.center.x,e-i.center.z)>7.27)&&(i.shadow(t,e),this.shadowDirty=!1),this.stream.local(t,e,i,-this.rev,!0)}};var jw=`
varying vec2 st;
uniform sampler2D feed;
uniform vec2 pixel;
uniform float signalLevel,clock,hit;
float noise(vec2 p){
   vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
void main(){
   vec2 q=(st-.5)*2.;
   float radius=dot(q,q),sq=max(abs(q.x),abs(q.y));
   vec2 p=.5+.5*q*(.883+.072*radius);
   float loss=1.-signalLevel;
   float t=floor(clock*59.94);
   float row=floor(p.y/pixel.y);
   float band=fract(p.y-.23*clock+.079*sin(3.912*clock));
   float sync=1.-smoothstep(.001,.019,abs(band-.613));
   float tear=step(.988-.168*loss,noise(vec2(floor(row*.33),t)));
   float dmg=max(hit,loss*loss);
   float jitter=(noise(vec2(row,t))-.5)*(.245+2.19*dmg+sync*dmg*8.);
   p.x+=pixel.x*(jitter+tear*dmg*8.+.38*loss*sin(23.*p.y+clock*19.));
   vec2 d=vec2(pixel.x*(.37+radius*.598+loss+.19*jitter),0.);
   vec3 c=texture2D(feed,p).rgb;
   vec3 next=texture2D(feed,p+d).rgb;
   vec3 prev=texture2D(feed,p-d).rgb;
   c.r=mix(c.r,next.r,.54);c.b=mix(c.b,prev.b,.74);
   vec3 lum=vec3(.299,.587,.114);
   c=mix(vec3(dot(c,lum)),c,1.056-.281*loss);
   float white=noise(floor(gl_FragCoord.xy)+t*17.);
   c+=vec3((white-.5)*(.046+.206*dmg+tear*dmg*.21));
   c+=vec3(.06,.067,.044)*sync*(.053+loss);
   c*=.978+.021*sin(row*3.14159+1.57+.2*sin(clock*36.));
   c+=vec3(.004,.013,.006);
   c=mix(c,vec3(white),min(.87,hit*.67+dmg*tear*.48));
   c*=1.04-.14*radius-.072*radius*radius;
   c*=1.-smoothstep(.953,1.055,sq+.096*max(0.,radius-1.03));
   gl_FragColor=vec4(c,1.);
}`,Ml=n=>document.getElementById(n),na=(n,t)=>{let e=Ml(n);e.textContent!==t&&(e.textContent=t)},_u=class{constructor(t){this.quad=t,this.target=new He(2,2,{depthBuffer:!1}),this.cam=new Ci(-1,1,1,-1,0,1),this.u={feed:_t(this.target.texture),pixel:_t(new Yt),signalLevel:_t(1),clock:_t(0),hit:_t(0)};let e=new Jt({uniforms:this.u,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:jw,depthTest:!1,depthWrite:!1});this.pass=new ie(new di(2,2),e),this.pass.frustumCulled=!1;for(let i=0;i<2;i++){let s=Ml("stick"+i),r=o=>{let a=s.getBoundingClientRect();t.touch[i]={x:dt(((o.clientX-a.x)/a.width-.5)*2.38,-1,1),y:dt(((o.clientY-a.y)/a.height-.5)*2.38,-1,1)}};s.onpointerdown=o=>{o.button===0&&(o.preventDefault(),s.setPointerCapture(o.pointerId),r(o))},s.onpointermove=o=>{s.hasPointerCapture(o.pointerId)&&r(o)},s.onlostpointercapture=()=>{t.touch[i]=null}}}size(t,e){this.target.setSize(t,e),this.u.pixel.value.set(1/t,1/e)}draw(t,e){let i=this.quad;this.u.clock.value=e,this.u.signalLevel.value=i.strength,this.u.hit.value=i.crashed?Math.exp(-i.impact*5):i.bump,t.setRenderTarget(null),t.render(this.pass,this.cam);for(let s=0;s<2;s++){let r=dt(i.inputs[2*s]+(s?i.mouseRoll:0),-1,1)*40,o=dt(s===0?1-2*i.throttle:i.inputs[3]+i.mousePitch,-1,1)*40;Ml("dot"+s).style.transform="translate("+r+"%,"+o+"%)"}if(!this.next||e>this.next||i.crashed!==this.crashed){this.next=e+.081,this.crashed=i.crashed;let s=r=>("0"+Math.floor(r)%60).slice(-2);na("flightTime",s(i.time/60)+":"+s(i.time)),na("rssi",Math.round(i.strength*100)+"%"),na("airSpeed",Math.round(i.speed*3.6)+" km/h"),na("above",i.height.toFixed(1)+" m"),na("range",Math.round(i.distance)+" m"),na("gas",Math.round(i.throttle*100)+"%"),Ml("linkBars").style.clipPath="inset(0 "+(1-i.strength)*88+"% 0 0)",Ml("impact").hidden=!i.crashed}}};var bu=class{constructor(){this.muted=!1,this.next=0}pause(t){this.paused=t,t?this.ctx&&this.ctx.suspend().catch(()=>{}):this.ctx&&!document.hidden&&this.start()}start(){if(this.muted||this.paused)return;if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ctx=new t,i=le(57451);this.master=e.createGain(),this.master.gain.value=.001,this.master.connect(e.destination),this.master.gain.setTargetAtTime(.58,e.currentTime,.37);let s=this.buf=e.createBuffer(2,5*e.sampleRate,e.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<o.length;a++)o[a]=2*i()-1}this.pan=e.createStereoPanner(),this.pan.connect(this.master),this.river=this.continuous(736,1.2,.11,.074,this.pan),this.bubbles=this.continuous(4251,.82,.052,.317,this.pan),this.leaves=this.continuous(264,.48,.103,.087,this.master),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.master),this.rotors=[0,1,2].map(r=>{let o=e.createOscillator();return o.type=r?"sine":"triangle",o.connect(this.motor),o.start(),o}),this.continuous(7690,2.9,.016,.46,this.master)}catch{this.ctx=null}}continuous(t,e,i,s,r){let o=this.ctx,a=o.createBufferSource();a.buffer=this.buf,a.loop=!0;let l=o.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=e;let c=o.createGain();c.gain.value=i,a.connect(l),l.connect(c),c.connect(r);let h=o.createOscillator(),u=o.createGain();return h.frequency.value=s,u.gain.value=i*.21,h.connect(u).connect(c.gain),h.start(),a.start(0,4.7*Math.random()),c.gain}toggle(){this.muted=!this.muted,this.muted||this.start(),this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.58,this.ctx.currentTime,.071)}burst(t,e,i,s=0,r=t*.45,o=.91){let a=this.ctx;if(!a||this.muted)return;let l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain(),u=a.currentTime+s;c.type="bandpass",c.frequency.setValueAtTime(t,u),c.frequency.exponentialRampToValueAtTime(r,u+i),c.Q.value=o,h.gain.setValueAtTime(.001,u),h.gain.exponentialRampToValueAtTime(e,u+i*.114),h.gain.exponentialRampToValueAtTime(12e-5,u+i),l.buffer=this.buf,l.connect(c).connect(h).connect(this.master),l.start(u,Math.random()*3.6,i+.011)}anser(t,e,i){let s=this.ctx;if(!s||this.muted||t<.054)return;let r=s.createStereoPanner(),o=s.createGain(),a=s.currentTime;r.pan.value=e,r.connect(this.master),o.connect(r);let l=t*.034;o.gain.setValueAtTime(1e-5,a),o.gain.exponentialRampToValueAtTime(l,a+.049),o.gain.exponentialRampToValueAtTime(l*.633,a+.159),o.gain.exponentialRampToValueAtTime(1e-5,a+.379);for(let c=1;c<=6;c++){let h=s.createOscillator(),u=s.createGain(),f=i*(c+.004*c*c);h.frequency.setValueAtTime(346*f,a),h.frequency.exponentialRampToValueAtTime(551*f,a+.083),h.frequency.exponentialRampToValueAtTime(501*f,a+.173),h.frequency.exponentialRampToValueAtTime(311*f,a+.347),u.gain.value=[.327,.943,.522,.166,.072,.043][c-1],h.connect(u).connect(o),h.start(a),h.stop(a+.388)}}step(t,e){let i=.95+Math.random()*.15;this.burst(147*i,e*.92,.184,0,61*i),t?(this.burst(1540,.363*e,.36,.021,415),this.burst(4732,.09*e,.22,.079,1856),this.burst(475,.37*e,.27,.072,1642,3.6)):(this.burst(1214*i,e*.115,.213,.027,392),this.burst(5462*i,e*.062,.169,.012,1209))}update(t,e){let i=this.ctx;if(!i||this.muted)return;let{x:s,y:r,z:o}=t.position,a=hi(s,o),l=a.cx-s,c=Math.max(0,Math.abs(l)-a.bw*.92)*.95+Math.abs(r-Nt(o))*.63,h=1/(1+.127*c*c),u=i.currentTime;this.river.setTargetAtTime(.034+.19*h+.112*h*Math.exp(-.068*(o+11.36)**2),u,.26),this.bubbles.setTargetAtTime(.023+.067*h,u,.19),this.pan.pan.setTargetAtTime(dt(l*t.matrixWorld.elements[0]*(.241-.169*Uo(o)),-.73,.73),u,.21);let f=e&&!e.crashed?e.motors:0;this.motor.gain.setTargetAtTime(f>0?.019+f*.056:0,u,.059);for(let d=0;d<this.rotors.length;d++)this.rotors[d].frequency.setTargetAtTime((84+f*359)*(d===2?2.031:1+.019*d)+Math.sin(u*21+d)*f*4,u,.038)}};var{cos:Kn,sin:$i,atan2:Zw,PI:sa,floor:Tg,hypot:$w,round:Qs,min:Tl,max:er}=Math,dp=2*sa;function tr(n,t){let e=Tl(9.99999,er(0,t*10)),i=Tg(e),s=e-i,r=n[i],o=n[i+1],a=n[Tl(i+2,10)],l=n[er(0,i-1)];return r+.5*s*(o-l+s*(2*l-5*r+4*o-a+s*(3*(r-o)+a-l)))}var Sl=[.434,.568,.685,.778,.928,1.114,1.306,1.46,1.538,1.526,1.458],pp=[4.37,4.338,4.302,4.251,4.196,4.127,4.065,4.012,3.94,3.887,3.825],wu=[0,73,78,83].map(n=>n*sa/180),Al=[[3.745,1.804]];for(let n=1;n<4;n++)Al.push([Al[n-1][0]+.9*Kn(wu[n]),Al[n-1][1]+.9*$i(wu[n])]);function Ag(n,t,e,i,s){if(n.name!=="Anser cygnoides")return;let r=n.patches;if(r[6]?.g[1]?.[5]!==420)return;let a=f=>r.slice(0,f).reduce((d,p)=>d+p.p[1]/3,0),l=a(6),c=l+26*57,h=a(2)+6*(911*15+616*3);function u(f,d,p,v,g,m){let _=$i(p),y=-Kn(p),x=tr(Sl,d),w=_*(x+v),A=tr(pp,d)+y*(x*.988+v),T=4.84-3.65*d,S=(tr(Sl,d+.005)-tr(Sl,d-.005))/.0365,b=(tr(pp,d+.005)-tr(pp,d-.005))/.0365,M=_-y*m,P=y+_*m,U=S+b*y+g,k=i[f*8+5]-12;if(k<0||k>2)return;let z=i[f*8+6]/255,B=wu[k]*.5,C=wu[k+1]*.5,I=2*Zw((1-z)*$i(B)+z*$i(C),(1-z)*Kn(B)+z*Kn(C)),L=Kn(I),N=$i(I),W=A-Al[k][0],$=T-Al[k][1],st=3*f;t[st]=Qs(w*2047),t[st+1]=Qs((3.745+.9*k+L*W+N*$)*2047),t[st+2]=Qs((1.804+L*$-N*W)*2047);let et=127/$w(M,P,U);e[st]=Qs(M*et),e[st+1]=Qs((L*P+N*U)*et),e[st+2]=Qs((L*U-N*P)*et);let q=er(0,Tl(1,(d-.17)*2.21)),Z=er(0,Tl(1,.9-1.52*y)),at=q*q*(3-2*q)*Z,V=.959+.093*i[f*8+7]/255;for(let Mt=0;Mt<3;Mt++){let Dt=f*8+Mt,kt=[190,163,135][Mt]+er(0,-y)*[25,28,26][Mt],Ct=[219,195,165][Mt]+er(0,-y)*10,O=V*(Ct+(kt-Ct)*er(0,Tl(1,5*(d-.692))));i[Dt]=Qs(i[Dt]+(O-i[Dt])*at*.94)}let vt=s[f]>>4,yt=er(0,1-Math.abs(d-.49)*1.66);s[f]=s[f]&15|Qs(vt*(1-yt*.89)+yt*(12.2+1.05*y))<<4}for(let f=0;f<26;f++)for(let d=0;d<57;d++)u(l+f*57+d,f/25,dp*d/57,-.083,0,0);for(let f=0;f<420;f++){let d=Tg(f/42),p=c+48*f,v=i[p*8+7]/255*dp,g=.038+.077*d+.022*$i(v),m=dp*(f%42+.433*d+.134*Kn(v))/42,_=.246+.054*$i(v*1.6)+.027*Kn(m*2),y=.075*$i(v+.98)+.081*$i(m),x=.205+.022*Kn(v*.93);for(let w=0;w<8;w++){let A=w/7,T=g+_*A,S=tr(Sl,T),b=x*Math.pow($i(sa*(.115+.88*A)),.49);for(let M=0;M<6;M++){let P=(M-2.5)/2.5,U=m+A*y+P*b/S,k=-.049+.133*A+.081*$i(sa*A)-.042*P*P+.026*A*Kn(v);u(p+w*6+M,T,U,k,.028+.142*Kn(sa*A),.192*P)}}if(!n.preview)for(let w=0;w<5;w++){let A=.56*$i(v+2.4*w),T=.017*$i(1.71*w+v);for(let S=0;S<3;S++)for(let b=0;b<2;b++){let M=.558+S*(.252+T),P=g+M*_,U=m+M*y+(x*A*(1-.4*M)+.0055*(b-.5))/tr(Sl,P);u(h+f*30+w*6+S*2+b,P,U,.073+.014*$i(sa*S*.5)+T,0,.052*A)}}}}var{max:Eg,min:mp,round:ra,ceil:Jw}=Math,bs;function El(n){let[t,e]=ol(n);bs=bs||{};for(let[i,s]of Object.entries(t)){if(s.bones.length>56)throw new Error("Oversized rig: "+i);let r=bs[i]?.lib,o={...s,reader:e};if(r){let a=r.geometries;Object.assign(r,new Mu(o)),o.lib=r,a.forEach(l=>l.dispose())}bs[i]=o}}function Cg(n){if(n&&(bs={},El(n)),!bs&&typeof document<"u")for(let t of["specimens","passage","canopy","swan"])window.fieldAssets?.[t]&&El(Dn(t));return!!bs}var ir=n=>!!bs?.[n];function Rg(n){let t=bs[n];return t.lib||(t.lib=new Mu(t))}function Kw(n,t){let e=[],i=0,s=0;for(let[a,l,c,h,u,f]of n){let d=u===0||u===4,p=d?[1,.647,.365,.213,.12][t]:[1,.726,.57,.42,.23][t],v=[[1,1,1,1,1],[1,1,2,5,99999],[1,1,4,99999,99999],[1,3,16,99999,99999],[1,1,1,1,1],[1,1,2,4,99999]][u][t],g=mp(a,Eg(u===4||d?4:2,ra(a*p))),m=mp(l,Eg(c?t===4?4:6:d?3:2,ra(l*p)));if((u===3||u===5)&&(m=2,g=t===0?a:t>1?2:mp(3,a)),v<99999){let _=Array.from({length:g},(x,w)=>ra((a-1)*w/(g-1))*l),y=Array.from({length:m+c},(x,w)=>ra((l-1+c)*w/(m-1+c))%l);e.push({row:_,col:y,offset:s,flip:h,n:f,step:v,len:a*l}),i+=Jw(f/v)*(g-1)*(m-1+c)*6}s+=f*a*l}let r=new Uint32Array(i),o=0;for(let{row:a,col:l,offset:c,flip:h,n:u,step:f,len:d}of e)for(let p=0;p<u;p+=f){let v=c+p*d;for(let g=0;g<a.length-1;g++){let m=v+a[g+h],_=v+a[g+1-h];for(let y=0;y<l.length-1;y++){let x=m+l[y],w=m+l[y+1],A=_+l[y+1],T=_+l[y];r[o++]=x,r[o++]=w,r[o++]=A,r[o++]=x,r[o++]=A,r[o++]=T}}}return new ce(r,1)}var Mu=class{constructor(t){this.d=t,this.geometries=[],this.runs=[];let e=t.reader,i=t.vertices,s=new Float32Array(i*3),r=new Int8Array(i*3),o=new Int16Array(i*3),a=new Int8Array(i*3),l=new Uint8Array(i*8),c=new Uint8Array(i*2),h=0;for(let d of t.patches){let p=e(d.p,Int16Array),v=d.q?e(d.q,Int16Array):p,g=e(d.v,Uint8Array),m=e(d.n,Int8Array);r.set(m,h*3),a.set(d.m?e(d.m,Int8Array):m,h*3),o.set(v,h*3),l.set(g,h*8);for(let _=0,y=h*3;_<p.length;_++)s[y++]=p[_]/2047;for(let _ of d.g){this.runs.push(_);let[y,x,w,A,T,S]=_;for(let b=0;b<S;b++)for(let M=0;M<y;M++)for(let P=0;P<x;P++,h++)c[2*h]=ra(255*P/(x+w-1)),c[2*h+1]=ra(M*255/(y-1))}}let u=t.sky?e(t.sky,Uint8Array).slice():new Uint8Array(i).fill(255);Ag(t,o,a,l,u);let f=new Os(l,8);this.buffers={hemi:new ce(u,1),position:new ce(s,3),normal:new ce(r,3,!0),extended:new ce(o,3),flightN:new ce(a,3,!0),pigment:new fs(f,4,0,!1),joint:new fs(f,4,4,!1),uv:new ce(c,2,!0)},delete t.reader,this.pivots=t.bones.map(([d,p,v,g,m])=>({name:d,parent:p,p:j(v,g,m)}))}geometry(t){if(this.d.preview&&(t=0),!this.geometries[t]){let e=new de;for(let i in this.buffers)e.setAttribute(i,this.buffers[i]);e.setIndex(Kw(this.runs,t)),e.boundingSphere=new xi(j(0,4,0),16.8),this.geometries[t]=e}return this.geometries[t]}};var{sin:Pg,cos:Qw,atan2:t4,abs:jr,max:Cl,min:Lg,ceil:Ig,hypot:kg}=Math,nr=(n,t)=>kg(n.x-t.x,n.z-t.z);function gp(n,t){return j(n.x,n.y+t,n.z)}function Su(n,t){return j(t.x-n.x,0,t.z-n.z).normalize()}function e4(n,t,e,i,s){let r=gp(n.center,n.off),o=gp(e,n.off),a=gp(t.center,.18),l=Su(r,a),c=Su(a,o),h=nr(r,a),u=nr(o,a);if(h<3.07||h>17.5||u<3.15||u>21.3||l.dot(c)<-.346)return;let f=l.clone().add(c).normalize();a.addScaledVector(f,-.023);let d=Ig(h/.344),p=Ig(u/.344),v=[a];function g(S,b,M,P){let U=S.clone().sub(a);U.y=0;let k=U.clone().addScaledVector(f,-P*b),z=j(-f.z,0,f.x),B=[];for(let C=1;C<M;C++){let I=C/M,L=I*b,N=a.clone().addScaledVector(f,L*P).addScaledVector(k,I*H(.03,.93,I));N.addScaledVector(z,s*Pg(Ht*I)*H(.02,.46,I)*P),B.push(N)}B.push(S);for(let C=0;C<5;C++)for(let I=0;I<M-1;I++){let L=B[I],N=I?B[I-1]:a,W=B[I+1];I>1&&(L.x=At(L.x,(N.x+W.x)*.5,.49),L.z=At(L.z,(N.z+W.z)*.5,.49));let $=i.stems(L.x,L.z);if($)for(let st of $){let et=L.x-st[0],q=L.z-st[1],Z=st[2]+.774;if(jr(et)>Z||jr(q)>Z)continue;let at=kg(et,q);if(at>=Z)continue;if(I<2&&at<Z-.215)return;if(I<2)continue;let V=(Z-at)/Cl(.001,at);L.x+=et*V,L.z+=q*V,I>2&&(N.x+=et*.461*V,N.z+=q*.461*V),I<M-2&&(W.x+=et*.461*V,W.z+=q*.461*V)}}for(let C=0;C<M-1;C++){let I=B[C],L=C?B[C-1]:a,N=B[C+1];if(nr(I,L)<.066||(I.x-L.x)*(N.x-I.x)+(I.z-L.z)*(N.z-I.z)<-.004)return;let W=(C+1)/M,$=W*b,st=i.height(I.x,I.z),et=H(.18,1.53,$),q=H(0,1.08,b-$),Z=Cl(i.height(I.x+.381*z.x,I.z+.381*z.z),i.height(I.x-.381*z.x,I.z-.381*z.z)),at=Cl(st,Z-.084),V=At(a.y,S.y,H(0,1,W))+(P<0?.417:.821)*Pg(Ht*W)*et,vt=at+At(.145,.711,et)*q;if($<.811&&vt>V+.082+H(.21,.814,$)*.31)return;I.y=Cl(V,vt)}for(let C=0;C<4;C++)for(let I=B.length-2;I>=0;I--){let L=B[I],N=B[I+1],W=I?B[I-1]:a;if(I>0&&(L.y=Cl(L.y,.473*(N.y+W.y)+.054*L.y)),jr(N.y-L.y)>nr(N,L)*1.58+.041&&I<B.length-2)return}if(!(B[0].y>a.y+.159))return B}let m=g(r,h,d,-1);if(!m)return;let _=g(o,u,p,1);if(!_)return;v.unshift(...m.reverse()),v.push(..._);let y=new Xi(v,!1,"centripetal");y.arcLengthDivisions=(d+p)*5;let x=y.getLengths(),w=x[x.length-1],A=x[d*5],T=j();for(let S=1;S<x.length-1;S+=2){let b=S/y.arcLengthDivisions;if(y.getPoint(b,T),i.blocked(T.x,T.z,.529,T.y))return;let M=jr(x[S]-A),P=(.121+.23*H(.6,1.38,M))*H(0,.64,Lg(x[S],w-x[S]));if(T.y<i.height(T.x,T.z)+P)return}return{curve:y,length:w,contact:A,mouse:t,site:e,delta:-A,hit:!1,angle:t4(f.x,f.z)}}function zg(n,t,e,i){let s=t.filter(a=>!a.caught&&!a.pursued&&!a.shelter&&a.speed<.362&&nr(n.center,a.center)>3.13&&nr(n.center,a.center)<16.44);if(!s.length)return;let r=n.rng,o=s.map(a=>[a,r()*3.1+.084*nr(n.center,a.center)]).sort((a,l)=>a[1]-l[1]);for(let[a]of o.slice(0,4)){let l=Su(n.center,a.center);if(e.index.blocked(a.center.x,a.center.z,.837))continue;let c=[];for(let h of e.spots){let u=nr(a.center,h);if(h.key===n.site.key||h.y-a.center.y>u*.72+1.48||u<3.22||u>20.4||!i(h,n))continue;let f=l.dot(Su(a.center,h));if(f<-.346)continue;let d=f*4.1-.16*jr(8-u)-.44*jr(h.y-a.center.y)+r()*3.41-(h.rock?.91:0);c.push({s:h,rate:d})}c.sort((h,u)=>u.rate-h.rate);for(let h=0;h<Lg(c.length,15);h++){let u=e4(n,a,c[h].s,e.index,h<6?0:(h%2?1:-1)*(.47+.269*r()));if(u)return u}}}function Dg(n,t,e){let i=n.hunt;if(!i)return;let s=i.delta=n.distance*t-i.contact,r=jr(s),o=i.mouse;n.strike=H(-1.14,-.157,s)*H(1.32,.104,s),n.guard=H(1.39,.31,r),n.wingFrame=25+6.82*dt(s/.981,-1,1),n.clench=H(-.062,.091,s),n.lifted=n.clench*H(0,.48,e),n.carry=H(-.078,.071,s),s>=-.032&&!i.hit&&(i.hit=!0,n.cargo=o,o.caught=.001,o.heldBy=n,o.capture=o.center.clone(),o.hitYaw=o.yaw,o.hitPitch=o.pitch,o.hitBank=o.bank,o.cross=Qw(o.yaw-n.yaw-Ht/2)<0?-1:1)}var oa=le(6438423),i4=Array.from({length:34},(n,t)=>({delay:.009+.522*oa()**1.61,azimuth:6.283185*oa(),lateral:.014+.353*oa()**2.41,radius:677e-6+.001456*oa()**1.57,descent:.042+oa()*.31,offset:2*oa()-1,fish:t%3!==0})).sort((n,t)=>n.delay-t.delay),n4=new fe,Ug=new _e,Fg=j(),Ng=j(0,1,0),vp=j(),Tu=j(),xp=j(),Bg=j(),Og=j(),aa=j(),Rl=j(),Au=class{constructor(t,e){let i=new Jt({uniforms:e.uniforms,transparent:!0,depthWrite:!0,vertexShader:`varying vec3 p,n;
     void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 m=mat3(instanceMatrix);
        vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        n=normalize(m*(normal/s));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
     }`,fragmentShader:Pe+`varying vec3 p,n;
     void main(){
        vec3 V=normalize(cameraPosition-p),N=normalize(n);
        float nv=sat(dot(N,V)),f=.025+.975*p5(1.-nv);
        vec3 R=reflect(-V,N);
        float sunspot=pow(sat(dot(R,sun)),98.)+pow(sat(dot(R,normalize(V+vec3(-.53,.81,.27)))),39.)*.48;
        float caustic=pow(sat(dot(N,normalize(V+vec3(.31,-.79,-.07)))),24.);
        float bright=pow(sat(dot(N,normalize(V+vec3(-.41,.37,-.14)))),57.);
        vec3 c=mix(fill*.4,skylight,smoothstep(-.31,.496,R.y))*(.132+f);
        c+=(sunlight*sunLux*(sunspot*3.74+caustic*.81)+skylight*(1.-nv)*.453);
        c+=bright*(skylight+.917*sunlight*sunLux)*1.793;
        gl_FragColor=vec4(film(c),sat(.279+.583*f+sunspot+caustic*.653+bright));
     }`});this.mesh=new ds(new Tr(1,2),i,128),this.mesh.instanceMatrix.setUsage(el),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2,t.add(this.mesh)}emit(t){let e=this.mesh,i=t.mesh,s=t.species==="heron",r=t.species==="swan",o=t.dive-(s?.881:2.289);if(o<0||o>.972)return;i.point(i.tip,vp),i.point(i.lib.pivots[i.rig.idx.Skull].p,Bg),Tu.copy(vp).sub(Bg).normalize(),Og.crossVectors(Ng,Tu).normalize();let a=s&&t.showFish;for(let l of i4){if(e.count>=128)break;let c=o-l.delay;if(c<-.017)break;if(c>.392)continue;let h=Math.max(0,c);l.fish&&a?xp.copy(t.fish.position).addScaledVector(Og,l.offset*.044):xp.copy(vp).addScaledVector(Tu,-.012-.011*l.offset);let u=l.radius*(r?1.56:1)*H(-.017,.006,c);if(u<19e-5)continue;let f=l.lateral*(s?1:.36);if(aa.set(Math.sin(l.azimuth)*f,-l.descent,Math.cos(l.azimuth)*f),s||aa.addScaledVector(Tu,-.128),Rl.copy(xp).addScaledVector(aa,h),Rl.y-=(l.fish&&a?.0076:r?.009:.0047)+4.905*h*h,Rl.y<Nt(Rl.z)+u)continue;aa.y-=9.81*h;let d=1+dt(aa.length()*.419,0,.821);Ug.setFromUnitVectors(Ng,aa.normalize()),Fg.set(u,u*d,u),e.setMatrixAt(e.count++,n4.compose(Rl,Ug,Fg))}}finish(){let t=this.mesh;t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function Vg(n){let t=new fi,e=new yn(1,68,42),i=e.attributes.position;for(let l=0;l<i.count;l++){let c=i.getX(l),h=i.getY(l),u=i.getZ(l),f=At(1,.428,H(.18,.883,c));i.setXYZ(l,c*.048,h*.0102*f-55e-5*c*c,u*.00745*f)}e.computeVertexNormals();let s={...n.uniforms,orbital:{value:0}},r=new Jt({uniforms:s,vertexShader:`varying vec3 P,N,S;
 void main(){
   N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));S=position*1000.;
   P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:Pe+`
 varying vec3 P,N,S;
 uniform float orbital;
 void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-P);
   float f=sat(dot(n,v)),rim=pow(1.-f,2.);
   if(orbital>.5){
      float r=length(S.xy),phi=atan(S.y,S.x);
      float fibres=.81+.081*sin(29.*phi+r*1.241)+.055*cos(phi*12.73-r*.18);
      vec3 iris=mix(vec3(.71,.591,.25),vec3(.218,.184,.124),smoothstep(-.5,.64,S.y))*fibres;
      vec3 albedo=mix(vec3(.007,.009,.012),iris,smoothstep(.548,.621,r));
      albedo=mix(albedo,vec3(.018,.023,.031),smoothstep(.763,.885,r));
      vec3 R=reflect(-v,n);
      vec3 env=mix(fill,skylight,smoothstep(-.217,.621,R.y));
      float spec=pow(sat(dot(R,normalize(v+vec3(-.429,.49,.13)))),46.);
      vec3 c=albedo*(skylight+sunlight*sunLux*(.187+sat(dot(n,sun))))+env*(.074+.311*rim)+vec3(.962,.995,1.)*spec*.813;
      gl_FragColor=vec4(film(c),1.);
      return;
   }
   float y=S.y/(1.-.51*smoothstep(8.,39.,S.x));
   vec2 st=vec2(.485*S.x,.653*y+.049*S.x);
   float level=1.-smoothstep(.36,1.32,max(fwidth(st.x),fwidth(st.y)));
   st.x+=.5*mod(floor(st.y),2.);
   vec2 cell=fract(st)-.5;
   float scale=1.-smoothstep(.014,.116,abs(.32-cell.x-.7*cell.y*cell.y));
   float foil=hash12(floor(st));
   vec3 c=mix(vec3(.78,.777,.654),vec3(.053,.13,.128),smoothstep(-6.,7.,y));
   c=mix(c,vec3(.041,.077,.062),smoothstep(4.,8.,y));
   c*=1.-.51*exp(-.56*pow(abs(y-.69),2.))*smoothstep(-35.,-24.,S.x);
   c+=vec3(.15,.199,.198)*exp(-.99*(y+1.3)*(y+1.3));
   float silver=level*smoothstep(-29.,-24.,S.x);
   c*=1.+silver*(.189*(foil-.44)-.183*scale);
   vec2 uv=vec2(cell.x+.42*cell.y*cell.y,cell.y);
   float chip=pow(sat(1.-dot(uv,uv)*2.583),2.);
   vec3 glintN=normalize(n+vec3(.091*uv.x,.199*uv.y,.116*(foil-.5))*silver);
   float canopy=smoothstep(-.027,.494,reflect(-v,glintN).y);
   c+=mix(vec3(.128,.182,.193),vec3(.254,.267,.223),foil)*silver*chip*(.089+.739*canopy)*(.244+.756*foil);
   float gill=abs(S.x+29.27+.044*S.y*S.y);
   c*=1.-.68*exp(-2.1*gill*gill);
   c*=1.-.76*(1.-smoothstep(.06,.47,abs(y+.84+.083*(S.x+43.))))*(1.-smoothstep(-42.,-38.,S.x));
   float cheek=length((S.xy-vec2(-36.83,1.79))*vec2(1.034,1.));
   c*=.521+.479*smoothstep(1.84,2.63,cheek);
   c*=1.-.372*exp(-.053*(gill-1.47)*(gill-1.47));
   vec3 H=normalize(v+sun);
   float direct=max(.0,dot(n,sun));
   vec3 lit=skylight*(.47+.31*n.y)+fill*.651+sunlight*sunLux*(.166+.864*direct);
   float gleam=pow(sat(dot(glintN,H)),73.)*(.38+.741*silver*foil);
   gleam+=pow(sat(dot(reflect(-v,glintN),normalize(v+vec3(.223,.604,.04)))),36.)*.083;
   float ao=1.-.48*exp(-.019*S.x*S.x)*smoothstep(2.5,8.4,abs(y));
   vec3 color=c*lit*ao+gleam*sunlight+.179*rim*skylight;
   gl_FragColor=vec4(film(color),1.);
 }`});t.add(new ie(e,r));let o=new Jt({uniforms:{...s,orbital:{value:1}},vertexShader:r.vertexShader,fragmentShader:r.fragmentShader});for(let l of[-1,1]){let c=new ie(new yn(.001,24,17),o);c.position.set(-.03683,.00179,l*.00444),c.quaternion.setFromUnitVectors(new K(0,0,1),new K(-.188,.213,l).normalize()),c.scale.set(2.28,2.22,1.177),t.add(c)}function a(l,c,h){let u=[],f=[],d=[];for(let g=0;g<=18;g++){let m=g/18,_=l(m),y=c(m),x=g%2?.71:1;for(let[w,A,T]of[_,y])u.push(w*.001,A*.001,T*.001);if(d.push(.48*x,.395*x,.273*x,.292*x,.247*x,.139*x),g){let w=2*g;f.push(w-2,w-1,w,w,w-1,w+1)}}let p=new de;p.setAttribute("position",new te(u,3)),p.setAttribute("color",new te(d,3)),p.setIndex(f);let v=new ie(p,new br({vertexColors:!0,side:be}));return v.position.set(...h),t.add(v),v}t.userData.fin=a(l=>[9.1+9.1*Math.pow(Math.abs(2*l-1),1.43),21*l-10.3,.9*Math.sin(5*l)],l=>[0,4*l-2,0],[.041,-49e-5,0]),a(l=>[14*l,4.8*Math.sin(Math.PI*l)+1.1,0],l=>[-6+16*l,-3*l,0],[.009,.008,0]);for(let l of[-1,1])a(c=>[14*c,-7*c+.91,l*(2.56*c+1.73)],c=>[8.84*c,-6.37*c,l*1.3],[-.025,-.0012,l*.0047]);return t.visible=!1,t}function Cu(){return{detailDepth:_t(null),detailMatrix:_t(new fe),detailCell:_t(new me)}}var Ru=`
uniform sampler2D detailDepth;
uniform mat4 detailMatrix;
uniform vec4 detailCell;
float featherShade(vec3 pos,vec3 normal,vec3 key){
  if(detailCell.z<.001)return 1.;
  vec3 p=(detailMatrix*vec4(pos,1.)).xyz*.5+.5;
  if(any(lessThan(p,vec3(.008)))||any(greaterThan(p,vec3(.992))))return 1.;
  vec2 uv=p.xy*detailCell.z+detailCell.xy;
  float pixel=detailCell.w;
  float r=pixel/detailCell.z;
  float grad=1.-abs(dot(normal,key));
  float bias=r*(.417+.689*grad);
  float sum=0.;
  vec2 d=vec2(.932,.357);
  for(int i=0;i<12;i++){
      float offset=sqrt(float(i)+.25)*.988;
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
      float sampleZ=texture2D(detailDepth,uv+pixel*d*offset).r;
      float dz=sampleZ-p.z+bias;
      sum+=smoothstep(-bias,bias,dz);
  }
  return sum/12.;
}`,Eu=class{constructor(){this.receivers=[],this.materials=[]}expose(t,e,i,s=!0){let r=[];for(let d of[...e.birds,...e.wet?.birds||[],...e.mice?.animals||[]])!d.mesh?.mesh?.visible||!d.mesh.u?.detailDepth||!d.screen||d.pixels<i*.062||d.screen.z<=0||d.screen.z>=1||Math.abs(d.screen.x)>1+d.pixels/i||Math.abs(d.screen.y)>1+d.pixels/i||r.push(d);if(!r.length)return;let o=Math.ceil(Math.sqrt(r.length)),a=Math.min(t.capabilities.maxTextureSize,s?o===1?2560:3072:1536),l=Math.floor(a/o),c=l*o,h=this.atlas=new He(c,c,{minFilter:Ke,magFilter:Ke,depthBuffer:!0,stencilBuffer:!1});h.depthTexture=new ln(c,c,Ri),h.depthTexture.minFilter=h.depthTexture.magFilter=Ke;let u=t.getRenderTarget(),f=t.autoClear;try{t.autoClear=!1,t.setRenderTarget(h),t.clear(),r.forEach((d,p)=>{let v=d.mesh.u,g=d.mesh.mesh,m=d.size*(1.84+1.85*(d.open||0)),_=m*.5,y=new Ci(-_,_,_,-_,.01*m,m*3.01),x=j().copy(v.sun.value).lerp(j(-.63,.616,.412),.27).normalize(),w=d.target.clone();y.position.copy(w).addScaledVector(x,m*1.51),y.lookAt(w),y.updateMatrixWorld();let A=new Jt({uniforms:g.material.uniforms,vertexShader:g.material.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:be,colorWrite:!1});this.materials.push(A);let T=new ie(g.geometry,A);g.updateWorldMatrix(!0,!1),T.matrix.copy(g.matrixWorld),T.matrixWorld.copy(g.matrixWorld),T.matrixAutoUpdate=!1,T.matrixWorldAutoUpdate=!1,T.frustumCulled=!1;let S=p%o*l,b=Math.floor(p/o)*l;h.viewport.set(S,b,l,l),t.setRenderTarget(h),t.render(T,y),v.detailMatrix.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),v.detailDepth.value=h.depthTexture,v.detailCell.value.set(S/c,b/c,1/o,1/c),this.receivers.push(v)})}finally{t.setRenderTarget(u),t.autoClear=f}}dispose(){for(let t of this.receivers)t.detailCell.value.set(0,0,0,0),t.detailDepth.value=null;for(let t of this.materials)t.dispose();this.atlas?.dispose()}};var Gg=`
attribute vec3 extended, flightN;
attribute float hemi;
attribute vec4 pigment,joint;
uniform vec4 bindPair[112];
vec3 swing(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
uniform vec4 loft,slip;
uniform float deployment,clutch,heronPull,tTime,rodent,raptor,rockDove,crestRoot;
varying vec3 P,N,L;
varying vec4 albedo;
varying vec3 barb;
varying float skyView,crest;
void main(){
  float o=deployment,id=joint.w/255.,k=pigment.w;
  bool collar=heronPull>.5 && joint.x>=12. && joint.x<19.;
  float action=collar?heronPull-1.:o;
  skyView=mix(mod(hemi,16.),floor(hemi/16.),action)/15.;
  vec3 a=extended/2047.;
  float gather=(k==11.||k==14.||k==10.)&&position.y<.79?clutch:action;
  vec3 p=mix(position,a,gather);
  if((raptor+rockDove)>.5&&(k<3.||k==7.)&&o>0.){
     // Breast feathers lie down in a fast glide, shortening the keel's
     // ventral profile. The effect goes to zero at the throat.
     vec3 up=normalize(vec3(0.,.792,-.611));
     float bulge=-dot(p-vec3(0.,4.91,-.089),up);
     float settle=smoothstep(1.06-.222*raptor,2.87-.477*raptor,bulge)*(1.-smoothstep(5.73,7.1,p.y));
     p+=up*settle*o*(.731*raptor+.269*rockDove);
  }
  vec3 m=normal,d=flightN;
  if(k>=3.&&k<=4.&&d.y<0.)d=-d;
  vec3 n=normalize(mix(m,d,gather)+vec3(.0001));
  float t=uv.y,u=uv.x*2.-1.;
  L=position;
  crest=(joint.x>=crestRoot&&joint.x<crestRoot+6.)?1.:0.;
  if((k>0.&&k<8.)||k==12.){
     float root=t*t*(1.13-.13*t);
     float along=dot(position,vec3(.89,.55,1.13));
     float wave=sin(5.1*tTime+along+.73*id-.3*t);
     float tremble=sin((10.1+2.54*id)*tTime+id*5.519-t);
     float lift=.59*loft.x+.053*wave+.031*tremble+.054*slip.w+.187*slip.z*wave;
     float lean=.082*loft.y+.0097*wave+.013*tremble;
     if(crest>.5){
        // Rachis, vane and frayed edge share the same bend, measured
        // from the root of the crest bone, independent of grid UVs.
        float j=joint.x-crestRoot;
        float depth=(1.744-.207*j-position.z)/(3.33-.174*j);
        float tip=smoothstep(.018,1.04,depth);
        float bend=sin(4.47*tTime-.281*j-1.071*depth+.25*position.x);
        float rock=.041*slip.z+.033*loft.z+.033*bend;
        p.x+=tip*(.049*loft.y+.018*sin(6.11*tTime+.341*j-depth));
        p.y+=tip*rock;p.z+=tip*(.013*bend+.021*loft.w);
        n.z+=tip*rock*.42;
     }else if(k==4.||k==5.){
        p.y+=root*(.042*wave+.104*loft.z+o*(loft.z*(.083+.058*u)+.12*(id-.5)));
        p.x+=root*lean*.372;
        p.z+=root*(.06*loft.w+.023*wave);
        n.y+=.017*wave*root;n.z+=.018*loft.z*root;
     }else if(k==12.){
        p.y+=rodent*root*(.073*sin(28.4*tTime+id*.51)+.034*tremble);
     }else{
        float len=k==3.?.243:k==1.?.106:k==2.?.067:k==7.?.03:.053;
        vec3 axis=cross(n,vec3(.04,-.619,-.81));
        p+=root*len*(n*lift+axis*(lean+loft.y*.159));
        n+=axis*(.033*tremble+.046*wave)*t;
     }
  }
  int i=2*int(joint.x);
  vec4 rot=bindPair[i],shift=bindPair[i+1];
  if(joint.z>.1){
     int j=2*int(joint.y);
     float t=joint.z/255.;
     vec4 b=bindPair[j];
     float h=dot(rot,b)<0.?-1.:1.;
     rot=mix(rot,h*b,t);
     shift=mix(shift,h*bindPair[j+1],t);
     float sc=inversesqrt(max(dot(rot,rot),.000001));
     rot*=sc;shift*=sc;
  }
  vec3 tr=2.*(rot.w*shift.xyz-shift.w*rot.xyz+cross(rot.xyz,shift.xyz));
  vec4 w=modelMatrix*vec4(swing(rot,p)+tr,1.);
  N=normalize(mat3(modelMatrix)*swing(rot,n));P=w.xyz;
  albedo=vec4(pigment.xyz/255.,k);barb=vec3(u,t,id);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Hg=Pe+wi+ti+Ru+Hh+js+`
varying vec3 P,N,L;
varying vec4 albedo;
varying vec3 barb;
varying float skyView,crest;
uniform vec3 tint;
uniform float deployment,rodent,raptor,rockDove,wetBill,heronPull,portraitType;
float strand(float phase){
  float filt=1.-smoothstep(.19,.675,fwidth(phase));
  return (sin(phase*6.2831853)+.43*sin(phase*3.313+1.))*filt;
}
void main(){
  if(mirrorCut>.5&&P.y<level(P.z)-.027)discard;
  vec3 n=normalize(N),V=normalize(cameraPosition-P);
  if(dot(V,n)<0.)n=-n;
  float k=floor(albedo.w+.5),u=barb.x,a=abs(u),v=barb.y,id=barb.z;
  vec3 color=albedo.rgb;
  float f=texture(density3,L*.158).x;
  float detail=1.-smoothstep(.046,.212,length(fwidth(L)));
  float grainy=(valueN(L.xz*48.+L.y*vec2(5.78,-8.79))-.5)*detail;
  float spec=.037,occ=1.,fluff=0.,fibreLight=0.;
  bool eye=k==8.||k==9.||k==16.;
  if(infrared>.5){
      float plumage=k>=3.&&k<=5.?.432:k==2.?.711:k==7.?.612:.655;
      float temp=eye||k==15.?.994:k==10.?.898:k==11.?.59:k==14.?.76:plumage;
      float spread=.132*(f-.5)+.044*grainy+.093*(id-.5)-.084*smoothstep(.54,.977,v);
      gl_FragColor=warmBody(n,V,min(.992,temp+.113*rodent),eye?.006:spread);
      return;
  }
  if(k<8.||k==13.){
    float grey=dot(color,vec3(.26,.57,.17));
    color=mix(color,vec3(grey),.126+.13*raptor);
    color+=vec3(.013,.009,.004)*raptor;
  }
  if(k==0.||k==13.){
     // Short directional fibres between the contour tracts.
     vec2 fiber=vec2((L.x+.08*L.z)*48.,(L.y-.16*L.z)*6.4);
     float wave=valueN(fiber*.198+vec2(f*3.23,L.y*.391));
     float m=valueN(fiber+vec2(wave*2.3,f*3.))+valueN(fiber*1.835+wave)-1.;
     color*=tint*(.963+.071*f+.108*m*detail+.105*grainy);
     fluff=.41;
  }else if(k<8.){
     float feather=step(k,5.),flight=step(3.,k)*feather;
     float rake=mix(.217+.226*id,.146,flight);
     float w=v-a*(rake+.096*sin(id*21.+a*3.4)+.143*smoothstep(.48,1.,v))-.043*u;
     float ribs=mix(32.,mix(56.,127.,step(4.,k)),flight)*(.909+.197*id);
     float phase=(w+.0125*sin(v*14.+a*2.+id)+.003*sin(a*8.+v*33.))*ribs+id*182.01;
     phase+=.572*valueN(vec2(phase*.471,a*2.988+id*11.67));
     float stripes=strand(phase);
     float small=1.-smoothstep(.227,.899,fwidth(phase));
     float streak=valueN(vec2(phase*.883,3.661*a+id*33.1));
     float opening=1.-smoothstep(.44,1.17,fwidth(u));
     float spine=exp(-a*mix(67.,118.,flight))*opening;
     float end=smoothstep(.67,1.,a);
     float shaft=spine*mix(.167,.367,flight)*(1.-smoothstep(.14,.917,v));
     float rosette=(valueN(vec2(w*8.727+id*81.31,a*.918+id*27.358))-.5)*(1.-smoothstep(.04,.156,fwidth(w)));
     // Barbs split into smaller fans along the web. Fade both octaves
     // analytically as their projected widths approach a pixel.
     float branches=strand(phase*2.391+.743*streak+id*11.782);
     float tipNoise=valueN(vec2((u+.243*v)*14.61+id*23.46,4.*v+id));
     float wisps=valueN(vec2((u-.21*v+.04*tipNoise)*32.7+id*96.5,v*5.36+id*41.796));
     float tuftDetail=(1.-smoothstep(.012,.083,fwidth(u)))*(1.-flight);
     float blade=1.+small*(.217*(streak-.5)+.041*stripes+.021*branches)+.097*grainy+.74*shaft+.141*rosette;
     blade+=tuftDetail*(wisps-.5)*.236;
     blade*=1.+.096*opening*smoothstep(.37,.97,v)*(tipNoise-.487);
     vec3 dx=dFdx(P),dy=dFdy(P);
     vec3 axis=dy*dFdx(u)-dx*dFdy(u);
     float mag=dot(axis,axis);
     axis*=inversesqrt(max(mag,1.e-21));
     vec3 h=normalize(V+sun+vec3(.00002));
     float ht=dot(axis,h);
     fibreLight=pow(max(0.,1.-ht*ht),12.)*sat(dot(n,h))*step(1.e-21,mag)*mix(.014,.027,flight);
     // Subpixel barb lines go to their average before they shimmer.
     color*=tint*blade*(.964+.082*id)*(.985+.052*(f-.5));
     // Split the tips along the direction of individual barbs. Fade
     // the notches below sampling resolution so distant feathers stay whole.
     float nap=1.-smoothstep(.009,.056,fwidth(u));
     float tuft=valueN(vec2((u+.473*v)*26.+id*100.,v*3.871+id*79.));
     float lip=(1.-flight)*smoothstep(.641,.962,v);
     if(k<6.&&a>1.-(.196+.154*lip)*(1.-streak)*small*end)discard;
     if(k<3.&&v>1.-.235*nap*lip*tuft*tuft)discard;
     occ=mix(.803,1.,smoothstep(.068,.779,v));
     float fan=length(axis)>.2?1.:0.;
     vec3 lateral=normalize(cross(axis,n)+vec3(.000001));
     n=normalize(n+lateral*(.081*(stripes+.42*branches)*small+.096*(streak-.5)*small+.122*rosette)*fan);
     if(k==7.)occ=.987;
     n=normalize(n+vec3(.029,-.027,.038)*stripes*small);
     fluff=mix(.92,.573,flight);spec=k==7.?.012:.031+.026*flight;
     if(k==4.&&raptor>.5){
         // Paler barred underside of the long remiges.
         // Base the side on the feather, including its bank and upstroke.
         float under=(1.-smoothstep(-.13,.055,dot(N,V)))*deployment;
         float transverse=v+.047*a*a+.016*u+.029*valueN(vec2(v*8.,id*12.));
         float band=.52+.45*strand(transverse*6.32+.318*id);
         vec3 barred=mix(vec3(.316,.312,.303),vec3(.752,.684,.574),smoothstep(.296,.917,band));
         color=mix(color,barred*blade,under*.817*(1.-smoothstep(.658,.966,v)));
     }
  }else if(eye){
     spec=.893;
     if(k==8.){
        float theta=(u+1.)*3.14159265;
        float rad=v;
        float upper=sin(theta)*rad;
        float ciliary=1.-smoothstep(.003,.049,fwidth(u));
        float lacuna=valueN(vec2(65.4*u+rad*.75,rad*11.14+3.71*u));
        float spoke=valueN(vec2(121.3*u+sin(v*6.1)*.379,v*1.71));
        float fleck=valueN(vec2(44.7*u+.223*spoke,rad*8.45));
        float stria=.48*(spoke-.5)+.31*(fleck-.5)+.093*strand(u*107.6+rad*.258+.27*spoke);
        color*=.953+ciliary*(stria+.201*(lacuna-.5))-.196*smoothstep(.824,.994,rad)-.195*smoothstep(.19,.988,upper);
        color=mix(color,vec3(dot(color,vec3(.299,.587,.114))),.056);
        color*=mix(vec3(1.046,.977,.893),vec3(.784,.831,.968),smoothstep(.824,.966,rad));
     }
  }else if(k==10.||k==14.||k==15.){
     float relief=strand(v*18.4+grainy*.63);
     color*=.947+(k==14.?.061:.016)*relief+.129*grainy+.146*(f-.5);spec=.067;
     if(k==15.&&raptor>.5){
         // Wet, faintly blue-grey membrane with a warmer leading edge.
         color*=.978+.022*strand(v*53.+grainy*.019);
         spec=.136;
     }
     if(k==10.&&portraitType==3.&&L.y>6.){
        color=mix(color,vec3(dot(color,vec3(.21,.689,.101))+.034),.57);
        spec=.038;
     }
     if(k==10.&&raptor>.5){
         // Skin around the cere and orbit is pebbled and paler at the
         // folds. Both noise octaves are locked to the head in bind space.
         float fine=1.-smoothstep(.003,.027,length(fwidth(L)));
         float pebble=valueN((L.zy+L.x*vec2(.39,-.14))*83.+f)-.5;
         float ridge=strand(26.1*u+1.24*v+grainy*.22);
         color=mix(color,vec3(dot(color,vec3(.26,.58,.16))),.147);
         color*=1.+fine*(pebble*.187+ridge*.021);
         n=normalize(n+fine*(grainy*vec3(.054,-.041,.023)+pebble*vec3(.086,.095,-.088)));
     }
  }else if(k==11.){
     float striation=strand(u*40.6+v*.86+f*1.7+.28*grainy);
     color*=.948+.114*f+.104*grainy+.022*striation;spec=.113;
     if(portraitType==1.&&L.y>4.){
         // A soft satin finish on the culmen, with fine wear running all
         // the way down the bill. Fade out the relief at grazing angles.
         float fine=1.-smoothstep(.003,.031,length(fwidth(L)));
         float horn=valueN(vec2(3.71*L.z+L.x,39.*L.y+11.2*L.x)+grainy*.27)-.5;
         color*=1.+fine*(.14*horn+.027*striation);
         n=normalize(n+vec3(.034,-.039,.016)*horn*fine);
         spec=.074;
     }
     if(portraitType==3.||portraitType==4.){
         // Wear follows the keratin growth direction. Keep a matte graphite
         // midtone on the large maxilla, even on the unlit side.
         float fine=1.-smoothstep(.002,.034,length(fwidth(L)));
         float ridges=valueN(vec2(97.*u+3.21*v+grainy,9.21*v-.83*u));
         float ripple=strand(u*113.3+v*3.116+ridges+.124*grainy);
         float wearField=valueN(vec2(L.x+L.y*.51,L.z-L.y*.774)*8.3);
         color*=1.+fine*(.179*(ridges-.5)+.047*ripple)+.32*(wearField-.5);
         color+=vec3(.099,.102,.106)*(portraitType==3.?1.161:.433)*(.68+.32*wearField);
         if(portraitType==3. && L.y>6.1){
            float bloom=valueN(L.zy*22.7+vec2(1.17*L.x,-2.7*L.x)+grainy*.24);
            color+=vec3(.069,.061,.051)*smoothstep(.42,.872,bloom+.027*ripple)*fine;
         }
         spec=.16; n=normalize(n+vec3(.039,.058,-.039)*(ridges-.5)*fine);
     }
     if(raptor>.5){
         color=mix(color,vec3(dot(color,vec3(.26,.58,.16))),.151);
         if(L.y>7.&&L.z>2.6){
             float tip=smoothstep(4.064,4.51,L.z);
             float surface=1.-smoothstep(.003,.024,length(fwidth(L)));
             float grain=valueN(vec2(99.3*u+1.28*v+grainy,8.262*v+L.y-.13*u))-.5;
             float polish=strand(134.*u+v*2.26+grain+L.y);
             color*=.958+surface*tip*(.141*grain+.026*polish)+.041*f;
             n=normalize(n+surface*tip*vec3(-.036,.048,.018)*(grain+.287*polish));
             spec+=.128*tip;
         }
     }
     n=normalize(n+vec3(.016,.011,-.013)*striation);
  }
  if(rockDove>.5&&k<=2.){
     // Angle-dependent structural colour within the short lateral
     // hackles. Grey, shaded and grazing tracts remain visible.
     float spread=L.y+.324*(f-.5)+.219*(id-.5);
     float neck=smoothstep(4.561,6.671,spread)*(1.-smoothstep(7.12,8.714,spread))*smoothstep(-.421,1.771,L.z);
     vec3 m=normalize(V+sun*.573);
     float incidence=sat(dot(m,n));
     float phase=2.577*incidence+.32*(f-.5)+.183*(id-.5)+.963*(L.y-6.986);
     float hue=smoothstep(-.63,.57,sin(phase*2.07-2.47));
     vec3 mineral=mix(vec3(.349,.247,.321),vec3(.173,.339,.311),hue);
     color=mix(color,mineral,neck*(.181+.524*incidence)*(.54+.46*v));
     color+=mineral*(.342*neck*pow(incidence,3.2)*(.55+.45*id));
     fibreLight+=neck*.039*pow(incidence,3.);
  }
  float forwardGlow=smoothstep(.267,.698,dot(-V,sun))*(1.-night);
  vec3 key=normalize(mix(sun,vec3(-.63,.616,.412),.27));
  float visibility=featherShade(P,n,key);
  float mask=sunMask(P,1.)*(.14+.86*visibility);
  vec3 R=reflect(-V,n);
  float nv=clamp(dot(V,n),0.,1.),sil=pow(1.-nv,2.241);
  float diffuse=sat(dot(n,key)*.814+.186);
  float accessible=mix(.309,1.,pow(sat(skyView),.626));
  if(k==7.)accessible=mix(accessible,1.,.13);
  if(eye)accessible=mix(accessible,1.,.31);
  if(k==15.&&raptor>.5)accessible=mix(accessible,1.,.69);
  vec3 direct=sunlight*sunLux;
  vec3 bounce=skylight*(.641+.413*n.y)+fill*(.706-.43*n.y);
  vec3 illum=bounce*accessible*(.703+.297*visibility);
  illum+=forwardGlow*(.23*skylight+.36*fill)*accessible*sat(dot(V,n)+.284);
  illum+=direct*(.034*accessible+(.071+1.118*visibility)*diffuse*mix(.257,1.,accessible)+mask*sat(dot(n,sun))*1.17*mix(.08,1.,accessible));
  vec3 outC=pow(max(color,vec3(.011)),vec3(2.174))*illum*occ;
  if(eye){
     outC+=forestLight(R,V,key,p5(1.-nv),visibility*accessible);
     outC+=forwardGlow*color*color*fill*accessible*.41;
     if(portraitType>.5){
       // Broad daylight reflected by a convex cornea. A smaller glint
       // stays inside the reflected sky aperture as the head turns.
       vec3 pane=normalize(V+.622*vec3(-.354,.926,-.122)+key*.126);
       float agreement=sat(dot(R,pane));
       float ease=1.-smoothstep(.08,.41,length(fwidth(R)));
       float skyGap=pow(agreement,23.)*.121+pow(agreement,237.)*1.62;
       vec3 skyOpening=mix(zenith,skylight,.781)+vec3(.224,.22,.204);
       outC+=skyOpening*skyGap*mix(.469,1.,ease)*(.679+.391*visibility)*(1.-.7*night);
       if(k==8.){
          float ring=smoothstep(.529,.627,v)*(1.-smoothstep(.765,.967,v));
          outC+=vec3(.133,.087,.047)*ring*color*accessible;
       }
     }
  }else{
     float over=sat(.28+.72*dot(n,key));
     float rim=sil*(.009+.041*fluff)*(.23+1.88*mask+.83*visibility*over)*accessible;
     float soot=1.;
     if(portraitType>.5&&fluff>.0)soot=mix(portraitType==1.?.214:.361,1.,smoothstep(.146,.682,dot(color,vec3(.24,.62,.14))));
     outC+=direct*(soot*(rim+fibreLight*(.23+mask*.77)*accessible)+.742*visibility*accessible*pow(sat(dot(R,key)),mix(14.,62.,sat(spec*5.)))*spec);
     outC+=skylight*spec*(.093+.523*p5(1.-nv))*accessible;
     if(portraitType==1.&&k<8.){
        float ink=1.-smoothstep(.138,.304,dot(color,vec3(.23,.641,.129)));
        float teal=sat(n.y*.508+.492);
        vec3 lustre=mix(vec3(.021,.067,.112),vec3(.016,.092,.115),teal);
        outC+=skylight*ink*lustre*accessible*fluff*(.074+.286*teal*sil+.098*f);
     }
     float back=sat(dot(-V,sun));
     outC+=direct*soot*fluff*sil*pow(back,1.61)*(.126+.352*visibility+.198*mask)*accessible;
     // A translucent lemon crest transmits more than opaque white
     // body down. The shaft and overlapping bases still cast shadows.
     if(crest>.5){
        float litWeb=.131+.467*accessible+.402*visibility;
        float base=litWeb*(.128+.572*forwardGlow);
        float scatter=.218+.349*smoothstep(.266,.874,v)+.318*sat(-dot(n,sun));
        outC+=direct*base*scatter*color*vec3(.913,1.106,.568);
        outC+=skylight*color*vec3(.119,.093,.054)*accessible;
     }
     // Thin vanes transmit a fraction of the key in backlight.
     // Translucency builds along the free end of the feathers. Shield
     // the sockets and the beak from the halo on the surrounding down.
     float openTip=smoothstep(.316,.981,v)*smoothstep(.081,.817,skyView);
     float fibrils=k==7.?1.:k==2.?.468:k==1.?.374:.181;
     float grazing=sil*(.141+.221*visibility)+.169*sat(-dot(n,sun));
     outC+=direct*soot*forwardGlow*fluff*openTip*fibrils*grazing*(.673+.327*color)*1.783;
     float thin=(k==4.||k==5.)?.236:k==7.?.292:.078;
     outC+=direct*fluff*thin*pow(color+vec3(.009),vec3(1.57))*sat(-dot(n,sun))*accessible*(.41+.59*visibility);
  }
  if(wetBill>.001&&(L.y>6.||heronPull>.5)&&L.z>.959&&k==11.){
     float thin=wetBill*smoothstep(.977,2.432,L.z);
     float outerBill=heronPull>.5?smoothstep(.385,.667,abs(u)):1.;
     float glint=pow(sat(dot(R,key)),119.)*outerBill;
     outC*=1.-thin*.151;
     outC+=thin*(direct*glint*(heronPull>.5?.467:2.29)*visibility+mix(skylight,fill,smoothstep(-.4,.36,-R.y))*(.061+.274*p5(1.-nv)));
  }
  outC*=mix(.743,1.,sat(smoothstep(-.26,mix(5.61,1.69,rodent),L.y)+deployment));
  if(k<8.||k==13.){
     float snow=smoothstep(.564,.972,dot(albedo.rgb,vec3(.273,.602,.125)));
     float lum=dot(outC,vec3(.225,.691,.084));
     outC/=1.+snow*(.084+.301*max(.0,lum-.37));
  }
  gl_FragColor=vec4(film(outC)+grain(),1.);
}`;var{sin:ze,cos:Wi,max:Wg,min:s4,exp:y8,abs:qg}=Math,r4=new Qe,la=new _e,Pu=j(),_8=j(),yp=j(),_p=n=>n<0?".R":".L",Xg=n=>n<10?"0"+n:String(n),Yg=(n,t)=>H(0,.036,n%t)*H(.159,.061,n%t),bp=class{constructor(t){this.parts=t.pivots,this.arm=Array.from({length:this.parts.length},()=>new fe),this.dual=new Float32Array(8*56),this.idx={},this.parts.forEach(({name:e},i)=>this.idx[e]=i)}reset(){for(let t=0;t<this.parts.length;t++)this.arm[t].identity()}apply(t,e,i=0,s=0,r=0){let o=this.arm[t],a=this.parts[t].p;o.makeRotationFromQuaternion(e),Pu.copy(a).applyMatrix4(o),o.setPosition(a.x-Pu.x+i,a.y-Pu.y+s,a.z-Pu.z+r)}set(t,e,i=0,s=0,r=0,o=0,a=0){la.setFromEuler(r4.set(e,i,s,"YXZ")),this.apply(this.idx[t],la,r,o,a)}lid(t,e,i=!1,s=!1){s?yp.set(.1882619,t*.876319,t*-.4434213):yp.set(i?.314:.548,0,-t*(i?.952:.838)),la.setFromAxisAngle(yp.normalize(),e),this.apply(this.idx["Lid"+_p(t)],la)}resolve(){for(let e=1;e<this.parts.length;e++)this.arm[e].premultiply(this.arm[this.parts[e].parent]);let t=this.dual;for(let e=0;e<this.parts.length;e++){let i=this.arm[e],s=i.elements,r=e*8;la.setFromRotationMatrix(i).normalize();let{x:o,y:a,z:l,w:c}=la,h=s[12]*.5,u=s[13]*.5,f=s[14]*.5;t[r]=o,t[r+1]=a,t[r+2]=l,t[r+3]=c,t[r+4]=h*c+u*l-f*a,t[r+5]=u*c+f*o-h*l,t[r+6]=f*c+h*a-u*o,t[r+7]=-h*o-u*a-f*l}}},Qn=class{constructor(t,e,i,s){let r=this.lib=Rg(i),o=r.d;this.kind=i;let a=i==="pigeon",l=a?[s(),s(),s()]:null;this.scale=o.scale*(a?.909+.141*s():.942+.113*s()),this.rig=new bp(r),this.phase=s()*(a?128:231),this.cycle=a?2.97+s()*2.24:2.23+s()*3.27,this.motion=new Xs(a?l[0]*19.84:this.phase),this.lod=4;let c=a?l[1]-.5:s()-.5,h=a?.914+.151*l[0]:.966+s()*.082;this.u={...e.uniforms,...this.motion.u,...Cu(),bindPair:_t(this.rig.dual),deployment:_t(0),clutch:_t(0),wetBill:_t(0),heronPull:_t(0),portraitType:_t({heron:1,tit:2,cockatoo:3,bubo:4}[i]||0),crestRoot:_t(this.rig.idx["Crest.00"]??128),rodent:_t(i==="mouse"?1:0),raptor:_t(i==="falcon"?1:0),rockDove:_t(a?1:0),tint:_t(j(1+.112*c,1-.021*c,1-.143*c).multiplyScalar(h))},this.mesh=new ie(r.geometry(4),new Jt({vertexShader:Gg,fragmentShader:Hg,side:be,uniforms:this.u})),this.mesh.name=o.name,this.mesh.scale.setScalar(this.scale),this.mesh.frustumCulled=!0,t.add(this.mesh)}level(t,e=!1){this.mesh.visible=t>.41||e;let i=[287,105,43,17],s=e||t>287?0:t>105?1:t>43?2:t>17?3:4;!e&&qg(s-this.lod)===1&&qg(t/i[s4(this.lod,s)]-1)<.14&&(s=this.lod);let r=this.lib.geometry(s);this.mesh.geometry!==r&&(this.mesh.geometry=r),this.lod=s}pose(t,e){let i=this.kind==="falcon",s=this.kind==="pigeon",r=this.phase+e,o=t.open,a=t.coast||0,l=H(.024,.926,o),c=t.beat,h=t.flare||0,u=t.bank,f=Wi(c-.277),d=1-o,p=this.rig,v=r*(i?1:1.421),g=v%6.61,m=s?.482*ze(r*.861)+.348*ze(r*1.446):.71*ze(r*.727)+.283*Wi(r*1.117),_=s?.059*ze(r*1.673)+.138*Wi(r*.817):.121*ze(v*1.842),y=H(.168,.319,g)*H(1.321,1.143,g)-.67*H(3.88,4.06,g)*H(4.77,4.54,g),x=ze(r*(i?3.524:6.259)),w=r%(i?12.71:7.48),A=s?H(.12,.44,r%8.89)*H(.919,.55,r%8.89):H(.42,.621,w)*H(.925,.643,w),T=(m+(s?0:.489)*y)*(1-o*.907)+u*.132;this.motion.step(e,T,f*o*(1-a),t),p.reset();let S=o*(i?.791:s?.624:.557)-.172*h+.153*t.crouch,b=this.lib.pivots[this.rig.idx.Girdle].p,M=b.y*(1-Wi(S))+b.z*ze(S)-t.crouch*.594,P=b.z*(1-Wi(S))-b.y*ze(S);p.set("Root",S,0,0,0,M,P),p.set("Girdle",-S*.974),p.set("Breast",.0127*x,0,0,0,.059*x*d,.043*x);let U=o*(1-h),k=U*(i||s?.684:.366),z=s?(.12*ze(r*5.06)+.286*A)*d:0,B=-.423*S+_*.285+.141*A*d,C=-.16*A*d-z*.74-(i?.364:s?.51:.21)*U,I=.092*A*d+k+z,L=-.607*S+(_+.276*A)*d-t.pitch*.473,N=-u*.418+.099*y*d;if(p.set("Nape",B,.311*T,-u*.246,0,C,I),p.set("Skull",L,.689*T,N),i&&p.idx["Scapula.Base"]!==void 0){let et=.055+.945*H(.06,.883,o);p.set("Scapula.Base",B*et,.311*T*et,-u*.246*et,0,C*et,I*et),p.set("Scapula.Tip",L*et,.689*T*et,N*et)}p.set("Mandible",(.162+.047*ze(r*27))*A*d);let W=Yg(r,this.cycle)*(i?2.301:1.687),$=i?H(.104,.563,t.pitch)*U*(.28+.72*a):0;p.set("Rudder",-(i?.308:.224)*o+.17*h+d*(.046*x+.097*y),u*.196+.041*y,-u*.49);let st=i?.021+.008*(1-a)+.033*H(.165,.83,Math.abs(u))+.088*h:.069+.061*h;for(let et=0;et<12;et++)p.set("Rectrix."+Xg(et),.013*o*ze(r*6.71+et*.371),-(et-5.5)*o*st,0);for(let et of[-1,1]){let q=_p(et),Z=o*(.89+.11*l),at=f+.114*ze(c*2-.36),V=At(.064+at*(i?.687:.879),.121+.042*ze(r*2.14),a)+.239*h,vt=H(.116,.92,ze(c-.35))*(1-a);p.set("Shoulder"+q,-.037*Z,-et*vt*.112*Z,et*(V+.084*et*u)*Z+d*et*.013*x),p.set("Elbow"+q,-.089*ze(c-.364)*Z*(1-a),et*Z*(.088+.291*vt-.177*$),et*Z*(.037+.241*(Wi(c-.614)-f)*(1-a))),p.set("Wrist"+q,-.129*ze(c-.91)*Z*(1-a),et*Z*(.061+.231*vt+.513*$),et*Z*(.073+.42*(Wi(c-.808)-f)*(1-a)-.127*vt)),p.set("Alula"+q,.271*h),p.lid(et,W,s,i);let yt=o*(1-h),Mt=H(.163,.934,yt),Dt=i?.579:s?.718:.773;p.set("Thigh"+q,Dt*yt-.382*h-.146*t.crouch,0,-et*(i?.129:.084)*Mt,0,(i?.652:s?.36:.429)*yt,.107*h+(i?.265:.184)*yt),p.set("Tarsus"+q,(i?1.237:s?1.09:.976)*yt-.09*h),p.set("Digits"+q,(i?.083:s?.198:.323)*Mt+.134*h,-et*.062*Mt)}p.resolve(),this.u.deployment.value=l,this.u.clutch.value=H(.294,.956,o*(1-h)),this.mesh.position.copy(t.center),this.mesh.position.y-=o*b.y*this.scale,t.small&&t.site?.key==="cedar"&&(this.mesh.position.y+=.0024*d),this.mesh.rotation.set(t.pitch,t.yaw,t.bank,"YXZ")}mouse(t,e){let i=this.rig,s=t.step||0,r=t.speed||0,o=e+this.phase,a=t.alarm||0,l=t.caught||0,c=1-l,h=ze(10.12*o),u=.714*H(.22,.431,o%3.71)*H(1.38,1.08,o%3.71),f=(1-r)*c;i.reset();let d=(.245*ze(4.761*o)+.224*Wi(8.13*o))*f;this.motion.step(e,d,0,null),i.set("Root",-.032*r*Wi(s),0,.036*r*ze(s),0,r*.094*(1-Wi(s*2)),0),i.set("Lumbar",r*.055*ze(s*2),.045*ze(s)*r),i.set("Thorax",.028*h-.083*(u+a)*f,-.064*ze(s)*r),i.set("Skull",.137*ze(o*7.882)*f+.149*h*.291-.113*a+.261*l,d,-d*.241),i.set("Muzzle",c*(.046*ze(43.37*o)+.037*h),.045*ze(37*o)*c,0,0,.041*ze(31.15*o)*c,.043*Wi(31.15*o)*c);for(let p=0;p<12;p++){let v=p===0?r*(.064*Wi(s)-.11*ze(s*2)+.053):0,g=ze(o*(3.21+2.892*r)-p*.511)*(.048+.041*r)+.018*ze(o*7.68-p*.611);i.set("Caudal."+Xg(p),((t.tail?.[p]||0)+v)*c+(.027*ze(o*4.13-p*.61)-(p<5?.228:.024))*l,g+c*(t.curve||0)*(.173-.009*p),0)}for(let p of[-1,1]){let v=_p(p);i.lid(p,1.687*Wg(Yg(o,this.cycle),l*.86));let g=H(.41,.55,(o+p*3.49)%2.26)*H(.86,.629,(o+p*3.49)%2.26);i.set("Pinna"+v,.16*ze(6.4*o+p)+.27*g-.24*a,p*(.079*Wi(11.8*o)+g*.138));for(let m of[!0,!1]){let _=(m?"Front":"Hind")+v,y=s+(p===1===m?Ht:0),x=Wg(0,Wi(y))*r;i.set(_,.216*ze(y)*r+.196*l,0,p*.102*l,0,.084*x,0),i.set("Paw."+_,.244*r*Wi(y)+.176*l,0,0,0,.194*x,0)}}i.resolve(),this.mesh.position.copy(t.center),this.mesh.rotation.set(t.pitch,t.yaw,t.bank,"YXZ")}dispose(t){t.remove(this.mesh),this.mesh.material.dispose()}};var{sin:Fi,cos:ts,abs:C8,min:R8,max:jg}=Math,ws=n=>n<0?".R":".L",Zg=new _e,o4=j(),qe=(n,t,e,i,s)=>H(t,e,n)*H(s,i,n),wp=(n,t)=>qe(n%t,0,.047,.065,.158)+.774*qe(n%(t*3),.221,.252,.267,.346);function Mp(n,t,e,i,s){Zg.setFromAxisAngle(o4.set(s,0,-t*i).normalize(),1.768*e),n.apply(n.idx["Lid"+ws(t)],Zg)}var $g={tit:{size:.087,off:.038,name:"银喉长尾山雀",rate:12.09,air:4.71},cockatoo:{size:.494,off:.194,name:"葵花凤头鹦鹉",rate:3.79,air:6.851},bubo:{size:.679,off:.297,name:"欧亚雕鸮",rate:2.21,air:5.373}},a4={tit:1.008,cockatoo:.876,bubo:.711,goose:.692,swan:.573,heron:.813};function Sp(n,t,e,i,s,r){let o=t.beat,a=t.coast||0,l=t.bank,c=1-r,h=t.flare||0,u=r,f=u*(1-a),d=ts(o)+.097*Fi(o*2-.392),p=H(.047,.972,-Fi(o-.237))*f,v=h*u,g=e==="goose"||e==="swan"||e==="heron",m=g?.177:e==="tit"?.341:.233,_=e==="bubo"?.049:.091,y=a4[e]*f*d+u*(.096+.042*Fi(i*2.27)*a)+.249*v;for(let x of[-1,1]){let w=ws(x),A=x*l*u,T=y+.136*A+.015*c*s;n.set("Shoulder"+w,-.04*u+.112*v,-x*.069*p,x*T),n.set("Elbow"+w,-.076*f*Fi(o-.259),x*(.058*u+m*.747*p),x*(.021*u+f*.196*(ts(o-.53)-d)-.101*p)),n.set("Wrist"+w,-.118*f*Fi(o-.89),x*(.048*u+m*p-.094*v),x*(.042*u+f*.376*(ts(o-.963)-d)-.126*p+.064*v)),n.set("Hand"+w,.042*u-.156*p,x*.071*p,x*f*.096*(ts(o-1.07)-d)),n.set("Alula"+w,.281*v+.162*p,x*.061*p);for(let S=0;S<4;S++){let b=f*(ts(o-1.109-.082*S)-d);n.set("Finger."+S+w,.016*u+_*b,-x*(S-1.5)*(.019*u+.032*v+.017*p),x*(.044*b+u*.013*Fi(i*10.746+S*.837+x*.021)))}}for(let x=0;x<8;x++){let w=x-3.5;n.set("Tail.0"+x,.014*u*Fi(5.283*i+x*.451)+.021*w*l,-w*((e==="tit"?.042:e==="cockatoo"?.064:e==="bubo"?.081:.091)*u+.063*v),.017*w*u)}return d*f}var Iu=class extends Qn{pose(t,e){let i=this.rig,s=this.kind,r=s==="bubo",o=s==="tit",a=t.open,l=1-a,c=t.flare||0,h=e+this.phase,u=h*(r?.747:o?1.83:1.061),f=u%7.337,d=Fi(h*(r?2.27:o?6.03:3.217)+.162*Fi(h*1.926)),p=qe(f,.57,.793,1.876,2.251)-.943*qe(f,3.102,3.497,5.194,5.603),v=qe(f,1.17,1.38,1.886,2.189)+.629*qe(f,4.013,4.321,4.569,4.813),g=qe(f,5.848,6.086,6.169,6.457)*l,m=(p*(r?1.053:.801)+.391*Fi(u*1.397)+.197*ts(h*2.311))*(1-a*.921)+t.bank*.162,_=a*(1-c),y=H(.016,.944,a);i.reset();let x=Sp(i,t,s,h,d,y);this.motion.step(e,m,x,t);let w=a*(r?1.082:o?.752:.842)+t.crouch*.103-.211*c,A=this.lib.pivots[i.idx.Girdle].p,T=A.y*(1-ts(w))+A.z*Fi(w)-t.crouch*.461,S=A.z*(1-ts(w))-A.y*Fi(w);i.set("Root",w,0,0,0,T,S),i.set("Girdle",-w*.956),i.set("Breast",.0125*d,0,0,0,.059*d*l,.029*d);let b=(.118*Fi(u*2.24)-.117*v)*l+.476*g-.431*t.pitch*a,M=l*v*(r?.257:.164)*ts(1.68*u)-t.bank*.614;i.set("Nape",-.295*w+.354*b,.412*m,.31*M,0,-.147*g+.029*d*l-(r?.288*_:0),.118*g+(r?.316*_:0)),i.set("Skull",-.683*w+.646*b,.588*m,.69*M),i.set("Mandible",(.107+.063*ts(h*23.1))*g+(r?0:.064*v*l));let P=o?.192+.041*d+.067*p+.053*qe(f,5.711,6.03,6.144,6.597):.077*d+.061*p;i.set("Rudder",-(r?.541:o?.564:.357)*a+.263*c+l*P,t.bank*.271+l*.077*v,-t.bank*.476);let U=wp(h,this.cycle);for(let k of[-1,1]){let z=ws(k);Mp(i,k,r?jg(U,.411-.113*v+.031*Fi(h*1.587+k*.296)-.096*a):U,r?.149:o?.707:.811,r?.987:o?.705:.583),i.set("Thigh"+z,.476*_-.23*c-.171*t.crouch,0,0,0,.414*_,.088*c+.286*_),i.set("Tarsus"+z,.497*_-.095*c),i.set("Digits"+z,.884*_+.197*c),r&&i.set("Tuft"+z,-.561*a+l*(.206*v+.12*Fi(h*2.644+k*.621)-.134),k*m*.041,k*(.147*v-.106*a-.073))}if(s==="cockatoo"){let k=H(4.775,1.846,t.center.distanceTo(this.observer||t.center));for(let z=0;z<6;z++){let B=(u-.019*z+7.337)%7.337,C=jg(.391*k,qe(B,.836,1.397,2.523,3.533),.67*qe(B,4.01,4.341,4.542,4.887));i.set("Crest.0"+z,l*(C*(1.363-.064*z)+.017*Fi(6.274*(u-.043*z))+.041*d*C)-.137*a,m*.058)}}i.resolve(),this.u.deployment.value=y,this.mesh.position.copy(t.center),this.mesh.position.y-=A.y*a*this.scale,this.mesh.rotation.set(t.pitch,t.yaw,t.bank,"YXZ")}};var Pl={calm:[[5.66,0,0],[5.82,.811,-6],[6.14,1.592,-11],[6.42,2.197,-16],[6.81,2.722,-23],[7.148,3.212,-24],[7.475,3.556,-24]],survey:[[5.66,0,0],[5.851,.838,-10],[6.201,1.514,-17],[6.571,2.007,-23],[7.047,2.411,-30],[7.64,2.736,-32],[8.19,3.178,-27]],feed:[[5.66,0,0],[5.762,1.177,7.5],[5.751,2.433,16.3],[5.526,3.536,26],[5.094,4.49,30],[4.462,5.24,36],[3.79,5.864,44]],fly:[[5.66,0,0],[5.766,.839,-1],[5.947,1.623,-3],[6.063,2.343,-4],[6.252,2.985,-6],[6.431,3.451,-9],[6.563,3.922,-16]]};var{min:N8,max:l4,abs:c4,atan2:Il,sin:ui,cos:un,hypot:Jg,asin:Tp,acos:h4}=Math,Qg=n=>.202-.219+.109*n+.027*ui(4.827*n)-.069*H(.68,1,n),Ap=4.961,Ep=Qg(1),u4=[.143,.097,.04],Kg=j(1,0,0),Ll=new _e,kl=new _e,Lu=new Qe,f4={swan:{calm:[56,42,20,-1,-18,-28,-26,-6,24,49,66],feed:[58,38,29,24,39,63,85,114,139,154,162],fly:[68,77,83,88,86,87,91,89,86,83,80],survey:[46,28,8,-9,-18,-19,-14,1,21,42,61]},goose:{calm:[44,23,0,-13,-14,10,41],feed:[51,53,74,99,116,121,128],fly:[73,78,83,84,86,84,83],survey:[32,19,-7,-11,-8,8,36]}},ku=Array.from({length:11},(n,t)=>"Cervical."+String(t).padStart(2,"0")),zu=class extends Qn{constructor(t,e,i,s){super(t,e,i,s);let r=i!=="heron",o=a=>this.lib.pivots[this.rig.idx[a]].p;this.C=o("Girdle"),this.start=o(ku[0]),this.link=o(ku[1]).distanceTo(this.start),this.tip=o("Skull").clone().add(i==="swan"?j(0,-.336,3.31):r?j(0,-.312,3.169):j(0,Ep,Ap)),this.mouth=o("Skull").clone().add(r?j(0,-.219,2.646):j(0,.058,4.715)),this.leg=[],this.holdQ=new _e,this.gape=0,this.fishSize=1,this.latch=0;for(let a of[-1,1]){let l=o("Tibia"+ws(a)),c=o("Tarsus"+ws(a)),h=o("Pad"+ws(a));this.leg.push({s:a,k:l,h:c,p:h,a:l.distanceTo(c),b:h.distanceTo(c),phi:Il(c.z-l.z,l.y-c.y),psi:Il(h.z-c.z,c.y-h.y)})}}point(t,e){return e.copy(t).applyMatrix4(this.rig.arm[this.rig.idx.Skull]),e.multiplyScalar(this.scale).applyQuaternion(this.mesh.quaternion).add(this.mesh.position),e}legs(t,e,i,s,r,o){let a=this.rig,l=this.kind!=="heron",c=l?1-s:0,h=s*(1-r),u=this.C;for(let{s:f,k:d,h:p,p:v,a:g,b:m,phi:_,psi:y}of this.leg){let x=ws(f),w=o*4.62+f*Ht*.5,A=v.y,T=v.z;if(l)T+=c*(-.727+1.078*ui(w)),A+=c*(.152+.431*(.5+.5*un(w)));else if(t.stride){let $=t.stride[f===1?1:0];T+=$.z/this.scale,A+=$.y/this.scale}let S=At(A,d.y-.367,h)-i,b=At(T,l?-2.862:-4.126,h),M=u.y+(S-u.y)*un(e)+(b-u.z)*ui(e),P=u.z+(b-u.z)*un(e)-(S-u.y)*ui(e),U=d.y-M,k=P-d.z,z=dt(Jg(U,k),c4(g-m)+1e-4,g+m-1e-4),C=Il(k,U)-h4(dt((z*z+g*g-m*m)/(2*z*g),-1,1)),I=d.y-g*un(C),L=d.z+g*ui(C),N=_-C,W=y-Il(P-L,I-M);a.set("Tibia"+x,N),a.set("Tarsus"+x,W-N),a.set("Pad"+x,h*2.967+c*(.451+.311*un(w))-e-W),a.set("Toes"+x,h*.15+c*.187*ui(w+.083))}}pose(t,e){let i=this.rig,s=this.kind!=="heron",r=this.kind==="swan",o=e+this.phase,a=f4[this.kind],l=t.open,c=1-l,h=t.flare||0,u=H(.006,.927,l),f=(t.dip||0)*c,d=(t.carry||0)*c,p=ui(o*(s?2.987:3.59)+.213*ui(o*1.649)),v=t.strideMood||0,g=(r?o*.691:o)%(s?9.331:6.821),m=qe(g,.36,.737,1.824,2.163)-.873*qe(g,3.512,3.857,4.467,5.069),_=H(-.19,.647,ui(o*.817)+m*.841)*c*(1-f),y=(.421*ui(o*.979)+.447*m)*(c+.106*l)*(1-f)*(1-d*.899)-t.bank*.17,x=c*(.134*m+.037*un(o*1.776))*(1-f)-.518*t.bank;s||(y*=.644),i.reset();let w=Sp(i,t,this.kind,o,p,u);this.motion.step(e,y,w,t);let A=this.C,T=.013*p-.057*l+.092*f-.07*h+.024*w,S=p*.033*c-.183*f+v;if(i.set("Girdle",T,0,0,0,S,0),i.set("Breast",.011*p,0,0,0,.045*p*c,.034*p),r){let k=(.047+.078*_+.034*p)*c;for(let z of[-1,1]){let B="Shoulder"+ws(z),C=i.arm[i.idx[B]],I=this.lib.pivots[i.idx[B]].p,L=kl.setFromEuler(Lu.set(k*.43,0,z*k,"YXZ")),N=this.pressure||(this.pressure=new fe),W=this.offset||(this.offset=j());N.makeRotationFromQuaternion(L),W.copy(I).applyMatrix4(N).sub(I).negate(),N.setPosition(W),C.multiply(N)}}let b=0;if(s){let k=this.cervical||(this.cervical=new _e);k.setFromAxisAngle(Kg,T);let z=0,B=A.y+S+(this.start.y-A.y)*un(T)-(this.start.z-A.z)*ui(T);for(let I=0;I<a.calm.length;I++){let L=At(At(At(a.calm[I],a.survey[I],_),a.feed[I],f),a.fly[I],l),N=.021*ui(o*3.229-I*.261)*(1-f)+.027*w*(.5+.5*un(I*.87)),W=L*ni+N,$=a.calm.length-1-I,st=(r?.046*m*Math.sin(I*.473)*(1-f)*c:0)+($<3?u4[$]:0)*y*c*(1-f);i.set(ku[I],W-z,st),k.multiply(Ll.setFromEuler(Lu.set(W-z,st,0,"YXZ"))),B+=this.link*un(W+T),z=W}let C=.099*ui(o*1.874)*(c+.22*l)+(r?.337-.181*_:s?.043:.112)*c-.277*t.pitch*l-.436*d;if(f>.001){let I=(Nt(t.center.z)-t.center.y-(r?.036:s?.009:.017))/this.scale,L=Tp(dt((B-I)/(r?3.327:s?3.182:4.749),-.92,.996))+(s?-.098:.041);C=At(C,L,H(0,.925,f))}Ll.copy(k).invert(),kl.setFromEuler(Lu.set(C,y,x,"YXZ")),i.apply(i.idx.Skull,Ll.multiply(kl))}else{let k=this.start.y,z=this.start.z,B=k,C=z,I=0;this.u.heronPull.value=1+f;for(let L=0;L<7;L++){let N=Pl.calm[L],W=Pl.survey[L],$=Pl.feed[L],st=Pl.fly[L],et=L/6*(L/6),q=At(At(At(N[0],W[0],_),$[0],f),st[0],l)+et*(c*.044*p+w*.052-.128*d),Z=At(At(At(N[1],W[1],_),$[1],f),st[1],l)+et*(.182*ui(Ht*f)+.076*d+.023*p),at=ni*At(At(At(N[2],W[2],_),$[2],f),st[2],l),V=q-B,vt=Z-C;i.set(ku[L],at-I,0,0,0,un(I)*V+ui(I)*vt,un(I)*vt-ui(I)*V-(L?this.link:0)),B=q,C=Z,I=at}if(b=(.144-.108*_+.067*ui(o*1.874))*c-.274*t.pitch*l-.484*d,f>.001){let L=A.y+S+(B-A.y)*un(T)-(C-A.z)*ui(T),N=(Nt(t.center.z)-t.center.y-.017)/this.scale,W=Tp(dt((L-N)/Jg(Ap,Ep),-.92,.996))+Il(Ep,Ap);b=At(b,W,H(.108,.956,f))}Ll.setFromAxisAngle(Kg,-T-I),kl.setFromEuler(Lu.set(b,y,x*.598,"YXZ")),i.apply(i.idx.Skull,Ll.multiply(kl),0,0,-this.link)}let M=.129*H(.432,.895,f)*(1-H(.932,1,f))+.079*d+.093*(t.call||0);if(!s&&t.hasFish&&t.dive>.691&&t.dive<2.179){let k=this.latch=H(1.776,2.088,t.dive);this.fishSize=1-H(1.941,2.091,t.dive);let z=4.715-2.572*k,B=(z-.387-.638)/(4.574-.638),C=Qg(B)-.014*(1-B),I=.00931*this.fishSize/this.scale,L=Tp(dt((2*I-.021-.009*(1-B))/(z-.799),0,.49));this.mouth.copy(this.lib.pivots[i.idx.Skull].p),this.mouth.y+=C-I,this.mouth.z+=z,M=At(M,L,H(.691,.847,t.dive)*H(2.179,2.082,t.dive))}this.gape=M,i.set("Mandible",M);let P=s?0:H(.072,.997,f);i.set("Crest",s?.067*_-.143*f-.352*l:-.714*b-.113*l+.878*P,.041*ui(o*4.18)),i.set("Streamers",(s?.109:.078)*ui(o*5.964)+.233*l-.322*b-.162*d+.086*P,-.287*y+.129*un(o*3.396),x*-.174),i.set("Rudder",-.119*l+.231*h+.043*p+.129*f,t.bank*.27-.094*m,-t.bank*.552);let U=l4(wp(o,this.cycle),H(.857,.997,f)*.952);for(let k of[-1,1])Mp(i,k,U,s?.87:.876,s?.49:.468);this.legs(t,T,S,l,h,o),i.resolve(),this.u.deployment.value=u,this.u.wetBill.value=t.dive>0?qe(t.dive,s?.99:.739,s?1.197:.832,s?2.422:1.369,s?3.367:2.062):0,this.mesh.position.copy(t.center),this.mesh.position.y-=A.y*this.scale*l,this.mesh.rotation.set(t.pitch,t.yaw,t.bank,"YXZ")}};var{sin:fn,cos:Cp,hypot:W8,min:zl,max:Ms,abs:d4,ceil:tv,atan2:p4}=Math,Du=class{constructor(t){this.random=le(t^136102729),this.flight=[],this.number=0,this.until=-1,this.active=!1,this.anchor=j(),this.point=j(),this.delta=j()}start(t,e,i){let s=this.random;this.started=t,this.active=!0,this.anchor.copy(e);let r=e.z,o=this.number===0;this.number++,this.speed=8.917+s()*2.97;let l=((o||s()<.752?1:-1)>0?0:Math.PI)+(s()-.5)*.737;this.dx=-fn(l),this.dz=-Cp(l),this.cx=hi(e.x,r).cx+(s()-.5)*6.428,d4(this.cx-e.x)>48&&(this.cx=e.x+(s()-.5)*27),this.cz=r+(o?17:0),this.initial=o?89:163+s()*24,this.level=Nt(r)+22.392+s()*6.77,this.waver=s()*Kt,this.formation=.873+s()*.312,this.firstChange=o?6.38:12.21,this.throat=this.firstChange-2.751;let c=o?9:7+2*(s()*3|0);for(;this.flight.length<c;)this.flight.push(i("goose","migration"));this.count=c,this.plan(-224,456),this.flight.forEach((h,u)=>{h.active=u<c,h.open=1,h.flare=0,h.age=0,h.freq=2.559+s()*.354,h.variation=s()*Kt,h.active&&this.number>1&&(h.id="anser-"+this.number+"-"+u)})}plan(t,e){let i=[],s=j(),r=2.018*tv(this.count/2)*this.formation;for(let o=t;o<=e;o+=4){this.track(o,s);let a=Nt(s.z)+26.938;for(let l=-r-3;l<=r+3;l+=1.97){let c=s.x+l*this.dz,h=s.z-l*this.dx,u=It(c,h);a=Ms(a,u+27.193)}i.push(Ms(a,this.level))}for(let o=1;o<i.length;o++)i[o]=Ms(i[o],i[o-1]-.671);for(let o=i.length-2;o>=0;o--)i[o]=Ms(i[o],i[o+1]-.671);this.ceiling=i.map((o,a)=>.38*o+.199*(i[Ms(0,a-1)]+i[zl(a+1,i.length-1)])+.111*(i[Ms(0,a-2)]+i[zl(a+2,i.length-1)])),this.origin=t,this.end=e}track(t,e){let i=4.671*fn(t*.0263+this.waver)+1.452*Cp(t*.0441);e.x=this.cx+this.dx*t+this.dz*i,e.z=this.cz+this.dz*t-this.dx*i}station(t,e){t>this.end-10&&this.plan(this.end-320,this.end+496),this.track(t,e);let i=this.ceiling,s=Ms(0,(t-this.origin)*.25),r=zl(s|0,i.length-2),o=dt(s-r),a=i[Ms(0,r-1)],l=i[r],c=i[r+1],h=i[zl(r+2,i.length-1)];return e.y=l+.5*o*(c-a+o*(2*a-5*l+4*c-h+o*(3*l-a-3*c+h)))+.873*fn(t*.0341+.382)+.356*Cp(t*.0521),e}update(t,e,i,s,r){if(!this.active){if(t<this.until)return;this.start(t,i,s)}let o=t-this.started,a=this.speed*o-this.initial,l=this.station(a,this.point),c=l.distanceTo(i);if(a>128&&c>Ms(157,r.aerial?288:161)||c>450){this.active=!1,this.until=t+1.4+this.random()*5.751;for(let f of this.flight)f.active=!1;return}if(o>=this.throat&&c<98){let f=this.random()*zl(3,this.count)|0;this.flight[f].honk=t;let d=l.x-i.x;this.sound?.anser?.(dt(1-c/109),dt(d/37,-.83,.83),.896+.23*this.random()),this.throat=o+(f===0?.436:2.691)+this.random()*2.816}let h=dt((o-this.firstChange)/5.873),u=H(0,1,h);for(let f=0;f<this.count;f++){let d=this.flight[f],p=d.variation,v=f===0?u:f===1?1-u:tv(f/2),g=f===0||f%2?1:-1,m=f<2?(1-2*f)*fn(h*Math.PI)**2:0,_=a-v*2.474*this.formation+.234*fn(.871*o+p),y=g*v*2.018*this.formation+.129*fn(o*.746+p)+.376*m,x=this.station(_,d.center),w=this.station(_+.32,this.delta).sub(x).normalize();x.x+=y*w.z,x.z-=y*w.x,x.y+=.163*fn(o*1.161+p)+.093*v+m*1.284,d.open=1,d.yaw=p4(w.x,w.z)-m*.092+.023*fn(o*1.814+p),d.pitch=-.733*w.y+.018*fn(2.476*o+p),d.bank=-.109*fn(_*.0263+this.waver)+.046*fn(p+t*1.221)+.097*m,d.coast=.732*qe((o+p)%7.789,3.886,4.291,5.24,5.673),d.beat+=e*Kt*d.freq*(.967+.047*fn(o*.831+p)),d.call=qe(t-(d.honk??-100),0,.043,.156,.29),x.y+=.029*(1-d.coast)*fn(d.beat+.837)}}};var{abs:es,atan2:Zr,sin:si,cos:Ss,tan:m4,max:$r,min:Rp,hypot:nv,floor:ev}=Math,Ji=(n,t)=>nv(n.x-t.x,n.z-t.z),Uu=(n,t,e)=>n+We(t-n)*e,Pp=(n,t,e,i)=>Uu(n,t,1-Math.exp(-e*i)),e7=j(1,0,0),g4=j(),v4=j(),iv=(n,t)=>({x:n,z:t,y:0}),x4=j(),Fu=class{constructor(t,e,i){this.w=e,this.scene=t,this.random=le(i^170293),this.flock=new Du(i),this.list=[],this.sequence=0,this.check=-100,this.last=j(0,0,-100),this.spawn=(s,r)=>{let o="river-"+ ++this.sequence,a=le(this.random()*4294967296|0),l=new zu(t,e,s,a),c=s==="swan",h=s!=="heron",u={species:s,id:o,rng:a,mesh:l,role:r,active:!1,name:c?"疣鼻天鹅":h?"鸿雁":"夜鹭",size:c?1.172:h?.731:.461,off:c?.592:h?.252:.229,center:j(),target:j(),tip:j(),mouth:j(),bank:0,pitch:0,yaw:0,open:0,crouch:0,beat:a()*Kt,phase:a()*Kt,coast:0,dip:0,carry:0,flaring:0,age:0,stride:null,call:0,near:0,clock:0,rest:0,splashAt:0};return this.list.push(u),l.mesh.visible=!1,h||(u.fish=Vg(e),t.add(u.fish)),u},this.herons=[this.spawn("heron","bank"),this.spawn("heron","bank")],this.pair=[this.spawn("goose","rest"),this.spawn("goose","rest")],ir("swan")&&(this.swan=this.spawn("swan","lagoon"))}get birds(){return this.list.filter(t=>t.active)}find(t,e,i,s=.241){let r=this.w;for(let o=0;o<19;o++){let a=t+Math.ceil(o*.5)*(o%2?.287:-.287),l=Li(i,a),c=l.cx+e*l.bw,h=Nt(a);if(!(es(h-Nt(a+.627))>.019||es(h-Nt(a-.627))>.019))for(let u=0;u<10;u++){let f=c+e*(.164-u*.037),d=Di(f,a,!!r.aerial),p=h-d;if(p<.021||p>.068||r.index?.blocked(f,a,.385))continue;let v=!0;for(let[y,x]of[[0,0],[-.076,0],[.076,0],[0,-.074],[0,.074],[-e*s,0]])if((r.index?.height(f+y,a+x)??h)>Nt(a+x)+.006||es(Di(f+y,a+x,!!r.aerial)-d)>(y===-e*s?.253:.041)){v=!1;break}if(!v)continue;let g=Li(l,a+.299),m=Li(l,a-.299),_=(g.cx+e*g.bw-m.cx-e*m.bw)/.598;return{x:f,y:d,z:a,side:e,reach:l,yaw:Zr(-e,e*_)+this.random()*.72-.36}}}return null}settle(t,e){t.center.set(e.x,e.y,e.z),t.site=e,t.yaw=e.yaw,t.active=!0,t.open=t.flare=t.pitch=t.bank=t.coast=0,t.age=0,t.clock=t.rng()*1.61,t.delay=2.31+t.rng()*2.51,t.stride=null,t.rest=14.19+t.rng()*19.32,t.carry=t.dip=0,t.dive=-1,t.hasFish=!1,t.ignore=0,t.walk=null,t.strideMood=0,t.travel=null,t.nextStep=6.24+t.rng()*3.814}census(t,e){this.check=e,this.last.copy(t);let i=this.random,s=hi(t.x,t.z),r=!s.i&&!s.type,o=hi(t.x,t.z,!0).i;for(let l=0;l<2;l++){let c=this.herons[l];if(c.active&&Ji(c.center,t)<56)continue;c.active&&(c.active=!1,c.mesh.mesh.visible=!1,c.fish.visible=!1);let u=r&&t.z>-7&&t.z<20?l===0?23.813+i()*2.841:26.214+i()*4.219:t.z+(l?1:-1)*(5.474+i()*10.647),f=l?1:-1,d=this.find(u,f,s)||this.find(u+4.187,f,s);d&&Ji(d,t)<42&&Ji(d,t)>2.29&&(this.settle(c,d),l===0&&(c.delay=1.96+i()*1.611))}for(let l=0;l<2;l++){let c=this.pair[l];if(c.active&&Ji(c.center,t)<68)continue;c.active=!1,c.mesh.mesh.visible=!1;let h=(r?$r(17.978,t.z+5.347):t.z+5.347)+i()*2.247+l*2.841;if(je(h,o)<4||Ji({x:Ie(h,o),z:h},t)>48||Nt(h-1)-Nt(h+7)>.24)continue;c.valley=o,c.swimSign=1,c.line=(l===0?.185:-.263)+.081*i();let u=Ie(h,o)+je(h,o)*c.line;this.settle(c,{x:u,z:h,y:Nt(h)-2.882*c.mesh.scale,yaw:.273}),c.paddle=.187+.064*i(),c.heading=i()*Kt}let a=this.swan;if(a&&(!a.active||Ji(a.center,t)>76)){a.active=!1,a.mesh.mesh.visible=!1;let l=(r?$r(23.645,t.z+8.29):t.z+8.29)+a.rng()*2.97,c=je(l,o);c>4.961&&Ji(t,{x:Ie(l,o),z:l})<47&&Nt(l-1)-Nt(l+8)<.25&&(a.valley=o,a.swimSign=1,a.line=.403+a.rng()*.163,this.settle(a,{x:Ie(l,o)+a.line*c,z:l,y:Nt(l)-2.813*a.mesh.scale,yaw:-1.831}),a.launch=null,a.heading=a.rng()*Kt,a.paddle=.297+.081*a.rng(),a.rest=25.67+22.46*a.rng(),a.delay=4.37+a.rng()*5.371)}}itinerary(t,e){let i=t.center,s=i.z,r=e.z>s?-1:1,o=this.w,a=this.find(s+r*(12.83+t.rng()*12.181),t.rng()<.57?-t.site.side:t.site.side,t.site.reach||hi(i.x,i.z));if(!a){t.rest=3.47;return}let l=13,c=[];for(let u=0;u<=l;u++){let f=u/l,d=At(s,a.z,f),p=H(0,.33,f)*H(1,.674,f),v=Li(a.reach,d),g=At(At(i.x,a.x,f),v.cx+.147*v.bw*si(f*Kt),p),m=Nt(d),_=H(0,.287,f)*H(1,.731,f),y=At(i.y+t.off,a.y+t.off,f);if(u>0&&u<l){let x=$r(m,It(g,d),o.index?.height(g,d)??m);if(y=$r(y+.323,x+.571)+_*(1.543+.826*si(f*Ht)),o.index?.blocked(g,d,.52,y)){t.rest=2.57;return}}c.push(j(g,y,d))}let h=new Xi(c,!1,"centripetal");for(let u=1;u<48;u++){let f=h.getPointAt(u/48,x4);if(o.index?.blocked(f.x,f.z,.412,f.y)||(o.index?.height(f.x,f.z)??Nt(f.z))>f.y-.15){t.rest=3.726;return}}t.travel={stop:a,path:h,elapsed:0,duration:.769+h.getLength()/(5.147+t.rng())},t.walk=null,t.stride=null,t.strideMood=0,this.stream?.splash(i.x,i.z,this.time,.784)}fly(t,e){let i=t.travel;i.elapsed+=e;let s=i.elapsed,r=i.duration-s,o=dt((s-.212)/(i.duration-.412)),a=o*o*(3-2*o);i.path.getPointAt(a,t.center);let l=i.path.getTangentAt(a,v4),c=i.path.getTangentAt(Rp(1,a+.043),g4);t.open=H(.018,.474,s)*H(-.047,.493,r),t.flare=H(.724,.116,r)*t.open,t.coast=.86*qe(o,.262,.383,.669,.747);let h=Zr(l.x,l.z);t.yaw=Pp(t.yaw,Uu(h,i.stop.yaw,t.flare),10.83,e),t.bank=ee(t.bank,dt(We(h-Zr(c.x,c.z)),-.618,.618)*t.open,8.523,e),t.pitch=ee(t.pitch,(-.61*y4(l.y)-.211*t.flare)*t.open,10.331,e),t.center.y+=.164*qe(s,.129,.491,.569,1.164)+.106*qe(r,.128,.481,.559,.939)-t.off*(1-t.open),t.beat+=e*Kt*(2.73+.45*t.flare),r<=0&&(this.settle(t,i.stop),this.stream?.splash(t.center.x,t.center.z,this.time,.743))}walkStart(t){t.nextStep=t.age+5.38+3.49*t.rng();let e=t.center,i=t.site.side,s=null,r=1/0;for(let o=0;o<15;o++){let a=t.site.yaw+(o%2?-1:1)*(.718+ev(o/2)*.152),l=si(a),c=Ss(a),h=.379+t.rng()*.183,u=0;for(let f=1;f<=8;f++){let d=e.x+l*h*f/8,p=e.z+c*h*f/8,v=Di(d,p,!!this.w.aerial),g=Nt(p)-v;if(g<.013||g>.084||(this.w.index?.height(d,p)??Nt(p))>Nt(p)+.008){u=1;break}u+=es(.042-g)}u<.362&&u<r&&(r=u,s={start:e.clone(),yaw:a,dist:h,dx:l,dz:c,elapsed:0,steps:6,period:.467+t.rng()*.144,last:-1})}s&&(t.walk=s)}walk(t,e,i){let s=t.walk;s.elapsed+=i;let r=dt((s.elapsed-.612)/s.period,0,s.steps),o=ev(r),a=r-o,l=s.dist/s.steps,c=dt(r+.063*si(Kt*r),0,s.steps);t.yaw=Uu(t.site.yaw,s.yaw,H(0,.611,s.elapsed)*H(s.steps+.961,s.steps,(s.elapsed-.612)/s.period));let h=c*l;t.center.x=s.start.x+s.dx*h,t.center.z=s.start.z+s.dz*h;let u=Di(t.center.x,t.center.z,!!this.w.aerial);t.center.y=u,t.strideMood=.039*si(Kt*r),t.stride=t.stride||[iv(0,0),iv(0,0)];for(let f=0;f<2;f++){let d=o%2===f&&o<s.steps,p=d?$r(0,o-1):o,v=d?Rp(s.steps,o+1):o,m=(d?At(p,v,H(.031,.947,a)):o===s.steps-1?o+H(.701,.99,a):o)*l,_=t.stride[f],y=s.start.x+s.dx*m,x=s.start.z+s.dz*m,w=Di(y,x,!!this.w.aerial);_.z=m-h,_.y=dt(w-u,-.018,.019)+(d?.036*si(Ht*a)**1.72:0),d&&a>.928&&o!==s.last&&(this.stream?.splash(y,x,e,.176),s.last=o)}s.elapsed>.612+s.period*(s.steps+1)&&(t.walk=null,t.stride=null,t.strideMood=0,t.site={...t.site,x:t.center.x,y:u,z:t.center.z},t.nextStep=t.age+6.7+t.rng()*5.741)}wade(t,e,i,s){if(t.age+=e,t.travel){this.fly(t,e);return}if(!((Ji(t.center,s)<1.761&&es(t.center.y-s.y)<2.276&&t.age>1.147||t.age>t.rest)&&t.dive<0&&(this.itinerary(t,s),t.travel))){if(t.walk){this.walk(t,i,e);return}if(t.clock+=e,t.dive<0&&t.clock>t.delay&&(t.dive=0,t.hasFish=t.rng()<.447,t.hit=!1),t.dive>=0){let o=t.dive+=e;t.dip=.222*qe(o,0,.463,.813,1.33)+.778*qe(o,.572,.758,.856,1.352),t.carry=t.hasFish?qe(o,1.142,1.616,1.943,2.233):0,o>2.439&&(t.clock=0,t.dive=-1,t.dip=0,t.carry=0,t.delay=3.761+6.613*t.rng())}else t.age>t.nextStep&&this.walkStart(t)}}liftSwan(t,e,i){let s=t.launch;s.t+=i;let r=dt(s.t/s.duration),o=r-Math.sin(Kt*r)/Kt,a=s.z+o*s.span,l=Ie(a,t.valley)+je(a,t.valley)*(.137+.099*Math.sin(o*4.77+s.phase)),c=At(s.x,l,H(0,.322,r)),h=Zr(c-t.center.x,a-t.center.z),u=H(.138,.41,r)*H(.889,.673,r),f=H(.057,.229,r)*H(.984,.857,r),d=qe(r,.694,.83,.887,.972),v=Nt(a)-2.813*t.mesh.scale+t.mesh.scale*3.66*f+u*(2.12+.481*si(r*Ht))+.036*f*si(t.beat),g=Zr(v-t.center.y,Math.max(.011,nv(c-t.center.x,a-t.center.z)));t.yaw=Pp(t.yaw,h,5.67,i),t.pitch=ee(t.pitch,-dt(.47*g,-.171,.298)-.267*d,8.13,i),t.bank=ee(t.bank,.249*f*dt(We(h-t.yaw),-.677,.677),6.81,i),t.center.set(c,v,a),t.open=f,t.flare=d,t.coast=.718*qe(r,.379,.505,.587,.694),t.beat+=i*Kt*(2.28+.37*d),e>t.splashAt&&u<.08&&(this.stream?.splash(c,a,e,.423+.414*f),t.splashAt=e+.182),u<.14&&this.stream?.u.swimmers.value[2]?.set(c,a,si(t.yaw),Ss(t.yaw)),r===1&&(t.launch=null,t.clock=0,t.delay=5.273,t.bank=t.pitch=0,t.rest=21.99+t.rng()*21.384,t.age=0,t.line=.19+t.rng()*.29,t.open=t.coast=t.flare=0)}swanFrame(t,e,i,s){if(t.launch){this.liftSwan(t,i,e);return}if(t.dive<0&&t.age>2.54&&(t.age>t.rest||Ji(s,t.center)<2.491&&es(s.y-t.center.y)<3.21)){let r=t.center,o=27.61+12.36*t.rng(),a=t.rng()*Kt,l=!0;for(let c=1;c<=24;c++){let h=c/24,u=r.z+h*o,f=At(r.x,Ie(u,t.valley)+je(u,t.valley)*(.137+.099*si(h*4.77+a)),H(0,.322,h));if(je(u,t.valley)<3.4||es(Nt(u-1)-Nt(u+1))>.32||he(f,u)>-1.67||(this.w.index?.height(f,u)??Nt(u))>Nt(u)+.14){l=!1;break}}if(l){t.launch={x:r.x,z:r.z,span:o,phase:a,t:0,duration:5.33+o*.047},this.stream?.splash(r.x,r.z,i,.519),this.liftSwan(t,i,e);return}t.age=.083,t.rest=8.716}this.swim(t,e,i,s)}swim(t,e,i,s){let r=t.center,o=t.species==="swan";t.age+=e,t.clock+=e;let a=Ji(r,s)<2.412,l=r.z,c=t.swimSign||1;(es(Nt(l+2.13*c)-Nt(l))>.24||je(l+1.94*c,t.valley)<1.66)&&(t.swimSign=-c);let h=1.21*(t.swimSign||1),u=Ie(l+h,t.valley)+je(l+h,t.valley)*t.line+.461*si(i*.171+t.heading);if(o){u+=.981*si(.126*i+t.heading);for(let _ of this.pair)_.active&&Ji(_.center,r)<2.38&&(u+=Math.sign(r.x-_.center.x)*.968*(2.38-Ji(_.center,r)))}let f=Zr(u-r.x,h),d=a?Uu(f,Zr(r.x-s.x,r.z-s.z),.416):f;t.yaw=Pp(t.yaw,d,o?.918:1.731,e);let p=(a?.831:t.paddle)*(.94+.107*Ss(3.741*i+t.phase))*(1-t.dip*.78);r.x+=e*p*si(t.yaw),r.z+=e*p*Ss(t.yaw);let v=$r(.27,je(r.z,t.valley)-1.071),g=Ie(r.z,t.valley);r.x=dt(r.x,g-v,g+v),r.y=Nt(r.z)-(o?2.813:2.882)*t.mesh.scale+.005*si(2.472*i+t.phase)+.0041*Ss(3.636*i),t.pitch=.018*si(i*3.819+t.phase),t.bank=.023*Ss(i*3.398+t.phase)-.083*We(f-t.yaw),t.clock>t.delay&&t.dive<0&&!a&&(t.dive=0),t.dive>=0&&(t.dive+=e,t.dip=qe(t.dive,.047,1.23,2.212,3.056),t.dive>=3.402&&(t.dive=-1,t.dip=0,t.clock=0,t.delay=4.851+t.rng()*6.841)),i>t.splashAt&&Ji(s,r)<21&&(t.splashAt=i+.729+.138*t.rng(),this.stream?.splash(r.x-.13*si(t.yaw),r.z-.13*Ss(t.yaw),i,.219));let m=this.stream?.u?.swimmers?.value?.[o?2:this.pair.indexOf(t)];m&&m.set(r.x,r.z,si(t.yaw),Ss(t.yaw))}feeding(t,e){if(t.dive>=0){let i=t.mesh.point(t.mesh.tip,t.tip);i.y<Nt(i.z)+.008&&!t.hit&&(this.stream?.splash(i.x,i.z,e,t.fish?.526:.24),t.hit=!0)}if(t.fish&&(t.showFish=t.dive>.849&&t.dive<2.091&&t.hasFish&&t.hit,t.showFish)){let i=t.fish,s=t.mesh,r=s.latch;s.point(s.mouth,i.position),s.holdQ.setFromRotationMatrix(s.rig.arm[s.rig.idx.Skull]),i.rotation.set(.072*si(41*e),.119*si(e*19)-r*1.493,.084*si(31.31*e),"YXZ"),i.quaternion.premultiply(s.holdQ).premultiply(s.mesh.quaternion),i.userData.fin.rotation.y=.595*si(37.772*e),i.scale.setScalar(s.fishSize)}}markWaders(){let t=this.w.uniforms?.waders?.value;if(t)for(let e=0;e<this.herons.length;e++){let i=this.herons[e],s=i.center,r=i.site?.side||1;i.travel&&i.travel.elapsed>.5*i.travel.duration&&(r=i.travel.stop.side),t[e].set(s.x,s.y,s.z,i.active?r*H(.82,.13,i.open):0)}}frame(t,e,i){this.time=e;let s=i.position;if((e-this.check>2.185||Ji(this.last,s)>7.391)&&this.census(s,e),this.stream?.u.swimmers)for(let r of this.stream.u.swimmers.value)r.set(1e6,1e6,0,0);for(let r of this.pair)r.active&&this.swim(r,t,e,s);this.swan?.active&&this.swanFrame(this.swan,t,e,s);for(let r of this.herons)r.active&&this.wade(r,t,e,s);this.markWaders(),this.flock.update(e,t,s,this.spawn,this.w);for(let r of this.list){if(!r.active){r.mesh.mesh.visible=!1,r.fish&&(r.fish.visible=!1);continue}r.mesh.pose(r,e),r.role!=="migration"&&this.feeding(r,e),r.target.copy(r.center);let o=(r.species==="swan"?.073:r.species==="goose"?.028:.037)*(1-r.open);r.target.x+=si(r.yaw)*o,r.target.z+=Ss(r.yaw)*o,r.target.y+=At(r.off,.01,r.open)}}prepare(t,e,i,s){let r=e/(2*m4(t.fov*Ht/360)),o=0;this.beads&&(this.beads.mesh.count=0);for(let a of this.list){if(!a.active)continue;let l=t.position.distanceTo(a.target),c=a.size*(1+1.556*a.open),h=c*r/$r(.123,l),u=a.screen||(a.screen=j());u.copy(a.target).project(t),a.dist=l,a.pixels=h;let f=h*1.43/e,d=u.z<1&&u.z>0&&es(u.x)<1+f/t.aspect&&es(u.y)<1+f,p=d?Rp(this.w.aerial?132:1e5,h):0;if(a.mesh.level(p,s&&d&&h>63),a.lod=a.mesh.lod,a.fish&&(a.fish.visible=d&&a.showFish&&h>105),d&&h>124&&a.dive>0&&a.open<.08&&!this.w.aerial&&!(this.w.uniforms.infrared?.value>.5)){let v=a.dive-(a.species==="heron"?.881:2.289);v>=0&&v<.972&&(this.beads||(this.beads=new Au(this.scene,this.w))).emit(a)}a.mesh.mesh.visible&&(o+=a.mesh.mesh.geometry.index.count/3)}return this.beads?.finish(),o}};function y4(n){return Math.asin(dt(n,-1,1))}var{max:ca,min:sv,floor:l7,sin:Nu,cos:Dl,atan2:Jr,atan:Ip,abs:ha,hypot:Bu,exp:c7}=Math,sr=(n,t)=>Bu(n.x-t.x,n.z-t.z),is=j(),rv=j(),ov=new _e,_4=new Qe;function b4(n){let t=new Jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`varying vec2 st;
    void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
    void main(){float d=dot(st,st);gl_FragColor=vec4(.016,.019,.012,.53*(1.-smoothstep(.012,.245,d)));}`}),e=new di(.102,.164,2,3);e.rotateX(-Ht/2);let i=new ie(e,t);return i.name="Contact • leaf litter",n.add(i),i}var Ou=class{constructor(t,e,i){this.scene=t,this.w=e,this.animals=[],this.rng=le(i^2064783762),this.serial=0,this.check=0,this.scatter=j(97,0,51),this.retry=0,this.cooldown=4.34+this.rng()*3.122,this.hunts=0,this.returns=0}good(t,e,i=!1){let s=this.w;if(he(t,e)<.257||s.index.blocked(t,e,i?.71:.211))return!1;let r=It(t,e);if(r<Nt(e)+.121||s.index.height(t,e)>r+.006||ki(t,e,.136)>(i?.354:.593))return!1;if(i)for(let[o,a]of[[.22,0],[-.22,0],[0,.22],[0,-.22]]){let l=t+o,c=e+a;if(s.index.height(l,c)>It(l,c)+.027)return!1}return!0}add(t,e){let i=++this.serial,s=this.rng,r=new Qn(this.scene,this.w,"mouse",s),o=j(t,Di(t,e,this.w.aerial),e),a={id:"m"+i,mesh:r,center:o,target:o.clone(),name:"林鼠",species:"mouse",size:.108,off:.022,yaw:s()*Kt,origin:o.clone(),shadow:b4(this.scene),pitch:0,bank:0,step:s()*Kt,wait:.73+s()*3.99,speed:0,curve:0,tail:new Float32Array(12),caught:0,alarm:0,pursued:!1,shelter:0,trip:null};return this.align(a,1),this.animals.push(a),a}discard(t){let e=this.animals.indexOf(t);e<0||(t.mesh.dispose(this.scene),this.scene.remove(t.shadow),t.shadow.material.dispose(),t.shadow.geometry.dispose(),this.animals.splice(e,1))}cancel(t){let e=t?.hunt?.mouse||t?.cargo;e&&(e.caught?this.discard(e):(e.pursued=!1,e.wait=.476),t.hunt=t.cargo=null,this.cooldown=3.98)}populate(t,e){this.scatter.copy(t);let i=!this.serial,s=this.rng;for(let a of this.animals.slice())!a.pursued&&!a.caught&&sr(t,a.center)>(this.w.aerial?42.1:24.4)&&this.discard(a);if(this.w.aerial&&t.y-It(t.x,t.z)>11.6)return;let r=this.animals.filter(a=>sr(a.center,t)<14.6).length,o=this.w.aerial?6:9;for(let a=0;a<224&&r<o&&this.animals.length<12;a++){let l=i&&r<3&&a<66,c=!l&&e&&!e.travel&&sr(t,e.center)<11.4&&s()<.48?e.center:t,h=s()*Kt,u=l?2.23+s()*4.43:3.64+s()*10.11,f=c.x+Nu(h)*u,d=c.z+Dl(h)*u,p=Bu(f-t.x,d-t.z);!i&&p<7.67||p>15.7||!this.good(f,d,!0)||this.animals.some(v=>Bu(f-v.center.x,d-v.center.z)<1.258)||(this.add(f,d),r++)}}align(t,e){let i=t.center,s=Nu(t.yaw),r=Dl(t.yaw),o=.032,a=Di(i.x+o*s,i.z+o*r,this.w.aerial),l=Di(i.x-o*s,i.z-o*r,this.w.aerial);i.y=(a+l)*.5+6e-4;let c=Di(i.x+o*r,i.z-o*s,this.w.aerial),h=Di(i.x-o*r,i.z+o*s,this.w.aerial);t.pitch=ee(t.pitch,-Ip((a-l)/.064),62,e),t.bank=ee(t.bank,Ip((c-h)/.064),48,e);let u=Di(i.x-s*.114,i.z-r*.114,this.w.aerial),f=dt(Ip((i.y-u)/.114)+t.pitch,-.55,.55);for(let d=0;d<12;d++)t.tail[d]=ee(t.tail[d],-f*(d<4?.2:.039),23,e)}pick(t,e,i){let s=t.center,r=this.rng,o=t.origin,a=i?Jr(s.x-e.x,s.z-e.z):sr(o,s)>3.64?Jr(o.x-s.x,o.z-s.z):t.yaw;for(let l=0;l<10;l++){let c=a+(r()-.5)*(l<3?1.56:Kt),h=(i?.87:.162)+r()*(i?1.641:.925),u=Math.ceil(h/.112),f=!0;for(let d=1;d<=u;d++){let p=h*d/u;if(!this.good(s.x+p*Nu(c),s.z+p*Dl(c))){f=!1;break}}if(f){t.trip={x:s.x,z:s.z,yaw:c,from:t.yaw,dist:h,age:0,duration:h/(i?1.581:.451+r()*.563)+.137};return}}t.wait=.36+r()*.54}forage(t,e,i){let s=t.center;if(t.pursued){t.alarm=ee(t.alarm,1,8,e),t.speed=ee(t.speed,0,17,e),t.curve=ee(t.curve,0,12,e),t.trip=null;return}let r=sr(s,i)<1.113&&ha(i.y-s.y)<2.334;t.wait-=e,t.alarm=ee(t.alarm,r?1:0,8.821,e),!t.trip&&(t.wait<=0||r&&t.wait<1.56)&&this.pick(t,i,r);let o=t.trip;if(!o){t.speed=ee(t.speed,0,14,e),t.curve=ee(t.curve,0,9,e);return}o.age+=e;let a=t.yaw,l=s.x,c=s.z,h=dt((o.age-.097)/o.duration),u=dt(h<.164?h*h/.328:h>.836?.836-(1-h)**2/.328:h-.082)/.836;t.yaw=o.from+We(o.yaw-o.from)*H(0,.175,o.age),s.x=o.x+Nu(o.yaw)*o.dist*u,s.z=o.z+Dl(o.yaw)*o.dist*u;let f=Bu(s.x-l,s.z-c);t.step+=f*Kt/.116,t.curve=ee(t.curve,dt(We(t.yaw-a)/ca(1e-4,e)*.082,-1,1),13,e),t.speed=ee(t.speed,sv(1,f/ca(1e-4,e)*1.331),28,e),this.align(t,e),h>=1&&(t.trip=null,t.wait=r?.092:.51+this.rng()*3.231)}frame(t,e,i){let s=i.observer,r=i.main;if(!!this.air!=!!this.w.aerial){this.air=!!this.w.aerial;for(let f of this.animals)f.caught||this.align(f,.75)}this.cooldown-=t,this.check-=t,this.retry-=t,(this.check<0||sr(s,this.scatter)>4.5)&&(this.populate(s,r),this.check=1.608);for(let f of this.animals)f.caught||this.forage(f,t,s);if(!r||r.travel||r.cargo||r.elapsed<1.481||this.retry>0||this.cooldown>0||sr(r.center,s)>18.4)return;this.retry=.851+this.rng()*.793;let o=zg(r,this.animals,this.w,(f,d)=>i.free(f,d));if(!o)return;r.hunt=o,r.dest=o.site,r.travel=o.curve;let a=ha(We(Jr(o.mouse.center.x-r.center.x,o.mouse.center.z-r.center.z)-r.yaw));r.elapsed=-(.246+.237*H(.32,2.48,a)),o.inspect=-r.elapsed,o.bearing=We(Jr(o.mouse.center.x-r.center.x,o.mouse.center.z-r.center.z)-r.yaw);let l=o.curve.getTangentAt(.005),c=We(Jr(l.x,l.z)-r.yaw);ha(c)>2.29&&ha(o.bearing)>2.47&&c*o.bearing<0&&(o.bearing+=c<0?-Kt:Kt),o.tilt=dt(Jr(r.center.y+.304-o.mouse.center.y,sr(o.mouse.center,r.center)),-.283,.636),r.distance=o.length,r.duration=r.distance/(4.256+.941*this.rng())+.567,r.startYaw=r.yaw,r.seedRoll=this.rng()*Kt;let h=r.travel.getTangentAt(.98),u=Jr(h.x,h.z);r.arriveYaw=u+.91*We(o.site.yaw+(Dl(u-o.site.yaw)<0?Ht:0)-u),o.mouse.pursued=!0,o.mouse.trip=null,this.hunts++}land(t){t.hunt&&(t.cargo&&(this.returns++,t.mealTime=6.363+this.rng()*2.93,t.rest=t.mealTime+3.418+this.rng()*3.38),t.hunt=null,t.lifted=0,t.guard=0,t.strike=0,this.cooldown=44.8+this.rng()*27.291)}meal(t,e){if(!t.cargo||t.travel)return;let i=t.elapsed/t.mealTime;t.eat=ca(.649*H(.13,.26,i)*H(.47,.287,i),H(.651,.876,i)*H(1.09,.956,i)),t.inside=H(.77,.984,i),i>1.122&&(this.discard(t.cargo),t.cargo=null,t.carry=0,t.eat=0,t.clench=0,t.inside=0)}attach(t,e){let i=t.heldBy,s=i.open,r=i.hunt?H(-.032,.181,i.hunt.delta):1;t.caught=ca(.001,r),t.speed=0;let o=e.nodes;is.set(0,0,-.189).applyMatrix4(o[9].m),is.add(rv.set(0,0,-.189).applyMatrix4(o[10].m)).multiplyScalar(.05),is.set(is.x,is.z,-is.y),is.applyQuaternion(e.root.quaternion).add(i.center);let a=i.yaw+Ht*.5*t.cross;t.yaw=t.hitYaw+We(a-t.hitYaw)*r,t.pitch=At(t.hitPitch,.18*i.bank-.116*s,r),t.bank=At(t.hitBank,(.396+.756*s)*t.cross,r),ov.setFromEuler(_4.set(t.pitch,t.yaw,t.bank,"YXZ")),is.sub(rv.set(0,2.184,-.764).multiplyScalar(t.mesh.scale).applyQuaternion(ov)),is.y+=.149*(i.inside||0),t.center.copy(t.capture).lerp(is,r),i.hunt&&i.hunt.delta<.58&&(t.center.y=ca(t.center.y,Di(t.center.x,t.center.z,this.w.aerial)-.0012))}prepare(t,e,i,s,r){let o=0;for(let a of this.animals){a.caught&&a.heldBy&&this.attach(a,r),a.target.copy(a.center),a.target.y+=a.off;let l=t.position.distanceTo(a.target),c=a.screen=a.target.clone().project(t),h=a.size*e/(2*ca(.049,l)*Math.tan(t.fov*Ht/360)),u=c.z>0&&c.z<1&&ha(c.x)<1+2.4*h/e&&ha(c.y)<1+2.4*h/e;a.pixels=h,a.dist=l,a.mesh.level(u?sv(this.w.aerial?93:1e6,h):0,s&&u),a.lod=a.mesh.lod,a.mesh.mesh.visible&&(a.mesh.mouse(a,i),o+=a.mesh.mesh.geometry.index.count/3),a.shadow.visible=!!(u&&!a.caught&&h>4.8&&!this.w.aerial),a.shadow.visible&&(a.shadow.position.copy(a.center),a.shadow.position.y+=.003,a.shadow.rotation.set(a.pitch,a.yaw,a.bank,"YXZ"))}return o}};var Lp=.0577,w4=1.353,av=new WeakMap;function lv(n,t,e,i){let s=av.get(e);s||av.set(e,s=[]);let r=s.pop()||new kp(t.uniforms,e,s);r.scale=Lp*(.942+.113*i()),r.phase=231*i(),r.cycle=2.23+3.27*i(),r.motion.seed=r.phase,r.motion.t=-1;let o=i()-.5,a=.966+i()*.082;return r.u.tint.value.set(1+.112*o,1-.021*o,1-.143*o).multiplyScalar(a),r.exact=!!e.exact,r.lod=-1,r.mesh.visible=!0,n.add(r.root),r}var kp=class extends Bo{constructor(t,e,i){super(t,e),this.kind="bubo",this.available=i,this.motion=this.plumes,this.mesh=this.root,this.root.name="Bubo bubo",this.baseScale=Lp,this.flightState={}}pose(t,e){this.root.position.copy(t.center),this.root.rotation.set(t.pitch,t.yaw,t.bank,"YXZ"),this.root.scale.setScalar(w4*(this.scale/Lp)),this.actor=t,this.at=e;let i=e+this.phase,s=this.flightState;s.center=t.center,s.yaw=t.yaw,s.bank=t.bank,s.open=t.open,s.coast=t.coast,s.crouch=t.crouch,s.flare=t.flare,s.clock=t.beat/Kt*(27.8/48);let r=i%12.98,a=(.406*(H(.611,1.07,r)*H(3.28,2.871,r)-.819*H(4.3,4.731,r)*H(6.419,6.03,r))+.039*Math.sin(2.11*i))*(1-t.open);this.lod<0&&(this.lod=4),super.pose(i,a,s,e)}level(t,e=!1){this.root.visible=t>.41||e;let i=this.lod;!e&&t<(i===4?18.7:15.8)?this.lod=4:this.choose(t,e),this.lod!==i&&this.actor&&this.selectParts(this.actor.open)}shade(t,e,i){if(!this.root.visible)return;let s=i==="sensor"?3072:i==="cover"?1536:this.lod<=1?1024:this.lod===2?512:256;this.shadow.setSize(s,s),this.u.texel.value=1/s,this.shadowPass(t,e)}dispose(t){if(this.root.parent===t)if(t.remove(this.root),this.actor=null,this.observer=null,this.flightState.center=null,this.shadow.dispose(),this.available.length<2)this.available.push(this);else{this.master.related.delete(this),this.depth.dispose(),this.mat.dispose(),this.glass.dispose();for(let{g:e,shape:i}of this.parts){e.setIndex(null);for(let s in e.attributes)(!i||s!=="position")&&e.deleteAttribute(s);e.dispose()}}}};var{sin:Ze,cos:Ts,sqrt:g7,max:Kr,min:Gu,pow:Qr}=Math,Vu=[[4.45,-1.16,.05,.13],[4.69,-1.36,2.19,4.23],[5.74,-1.51,3.76,7.44],[7.1,-1.37,4.52,9.41],[9.18,-.46,4.939,10.08],[11.25,.59,4.89,9.66],[13.11,1.81,4.42,8.46],[14.7,3.83,3.953,6.12],[16.25,5.29,3.56,4.329],[17.88,5.939,3.124,3.483],[19.37,6.46,2.66,2.989],[20.36,6.87,2.51,2.971],[21.46,7.14,2.59,3.158],[22.44,7.28,2.546,3.02],[23.29,7.25,2.18,2.619],[23.939,7.09,1.477,1.86],[24.303,7.01,.71,.86],[24.39,6.97,.026,.03]];function ua(n,t){let e=Math.floor(n),i=n-e,s=Vu[Kr(0,e-1)][t],r=Vu[e][t],o=Vu[Gu(e+1,17)][t],a=Vu[Gu(e+2,17)][t];return r+.5*i*(o-s+i*(2*s-5*r+4*o-a+i*(3*(r-o)+a-s)))}function Ul(n,t,e=0){n=dt(n,0,17);let i=ua(n,0),s=ua(n,1),r=ua(n,2)+e,o=ua(n,3)+e;return[r*Ze(t),i,s+o*Ts(t)]}function cv(n,t,e,i=0){let s=.69+.31*t,r=4.03-20.12*t,o=Qr(Kr(5e-5,Ze(Ht*t)),.537),a=11.32-5.72*t+(e-.5)*11.33*o*(1.061-.59*t),l=3.969+o*(3.324-1.427*t)-2.164*t-Qr(2*e-1,2)*o*2.153+i;return[n*l,a,r+(.391-e)*1.86*o]}var zp=[];function Dp(n){if(zp[n])return zp[n];let t=[],e=[],i=[],s=[],r=[1,.67,.38,.21][n],o=le(1854),a=(d,p=2)=>Kr(p,Math.round(d*r)),l=(d,p,v,g,m)=>{let _=t.length/3,y=s[s.length-1];y&&y[1]===p+1&&y[2]===d+1&&y[5]===v?y[0]++:s.push([1,p+1,d+1,0,0,v]);for(let x=0;x<=p;x++)for(let w=0;w<=d;w++){let A=w/d,T=x/p,S=m(A,T);t.push(...S),e.push(A,T,v,g);let b=_++;w&&x&&i.push(b-d-2,b-d-1,b,b-d-2,b,b-1)}},c=(d,p,v,g,m,_,y,x=0,w=18,A=0)=>l(a(w,6),a(w*.64,4),y,x,(T,S)=>{let b=(S-.5)*Ht,M=T*Kt;return[d+g*Ze(M)*Ts(b),p+m*Ze(b)+A*Ts(M)*Ts(b),v+_*Ts(M)*Ts(b)]}),h=(d,p,v=0,g=10)=>{let m=d.map(y=>j(...y)),_=[];for(let y=0;y<m.length;y++){let x=m[Gu(m.length-1,y+1)].clone().sub(m[Kr(0,y-1)]).normalize(),w=Math.abs(x.x)<.831?j(1,0,0):j(0,1,0),A=x.clone().cross(w).normalize(),T=A.clone().cross(x);_.push([A,T])}l(a(g,5),d.length-1,p,v,(y,x)=>{let w=Math.round(x*(m.length-1)),A=d[w][3],T=y*Kt;return m[w].clone().addScaledVector(_[w][0],A*Ts(T)).addScaledVector(_[w][1],A*Ze(T)).toArray()})},u=(d,p,v,g,m,_,y=0,x=15)=>{let w=j(...d),A=j(...p),T=j(...v);l(a(6,2),a(x,4),m,_,(S,b)=>{let M=(2*S-1)*g*(.025+Qr(Kr(0,Ze(b*Ht)),.51)*(.65+.58*b)),P=w.clone().lerp(A,b).addScaledVector(T,M);return P.y+=Ze(b*Ht)*y-.115*M*M,P.toArray()})};if(l(a(106,21),a(98,28),0,0,(d,p)=>Ul(p*17,d*Kt)),n<3){let d=[67,44,18][n];for(let p=0;p<d;p++){let v=.89+15.68*(p+.28)/d,g=Math.round((ua(v,2)+ua(v,3))*[5.08,3.24,1.87][n]);for(let m=0;m<g;m++){let _=Kt*(m+p%2*.5+o()*.29)/g,y=(.64+o()*.384)*(v>11?.71:.958)*[1,1.396,1.88][n],x=v+y*(.29+.291*o())+.181*Ze(_*3.27+1.37*v)+.129*Ze(9.6*_+.96*v),w=(o()-.5)*.089,A=.72+o()*.52;l([6,4,2][n],[6,4,3][n],1,A,(T,S)=>{let b=2*T-1,M=(.13+.87*Qr(Kr(0,Ze(S*Ht)),.41))*(.928+.163*S),P=x-S*y,U=Ul(P,_+w*S+Kt/g*(b*M*.927+.095*S-.036*b*S),.021+.092*S*(1-.36*b*b)+.009*Ze(7*b+_)*S);return U[1]-=.043*S+.012*Ze(13*(b+_))*S*S,U})}}if(n<2){let p=le(82476),v=n===0?38:19,g=n===0?46:31;for(let _=0;_<v;_++)for(let y=0;y<g;y++){let x=Kt*(y+.489*_+p()*.373)/g,w=6.731+4.603*_/v+.163*p(),A=.612+.499*p(),T=.117+.029*p(),S=.099*Ze(x)+.031*(p()-.5),b=.813+p()*.329;l(n===0?5:3,n===0?7:5,1,b,(M,P)=>{let U=(2*M-1)*T*Math.pow(.019+Ze(Ht*(.08+.917*P)),.563);return Ul(w-A*P,x+U+S*P,.013+.136*Ze(P*2.346)-U*U*2.789)});for(let M=0;M<(n===0?4:1);M++){let P=T*(p()*1.61-.81),U=.096*p();l(1,3,2,b,(k,z)=>{let B=.634+z*(.421+U);return Ul(w-A*B,x+P+S*B+(k-.5)*.0047*(1-.94*z),.142+.061*z)})}}let m=le(45241);for(let _=0;_<(n===0?16460:4200);_++){let y=m()*Kt,x=1.21+m()*15.17,w=(.086+m()*.487)*(x>11?.62:.957),A=(m()-.5)*.043,T=(.0034+.0061*m())*(n===1?1.36:1),S=.055+m()*.114;l(1,3,2,.818+m()*.382,(b,M)=>{let P=Ul(x-w*M,y+(b-.5)*T*(1-M*.943)+A*M,.031+.8*S*M);return P[1]-=M*M*w*.139,P})}}}for(let d of[-1,1]){let p=d;l(a(59,14),a(26,7),3,p,(m,_)=>cv(p,m,_));let v=[11,8,5,3][n];for(let m=0;m<v;m++){let _=n===3?7:13-m*.37;_=Math.floor(_);for(let y=0;y<_;y++){let x=y/(_-.1),w=(m+.5)/v,A=x*.878+.009+(o()-.5)*.052*x+.032*Ze(6*w+1.73*x)*x,T=Gu(1-A,(.183+.168*x+.065*o())*(n===3?1.29:1));l(a(6,2),a(9,3),4,p*(.78+o()*.44),(S,b)=>{let M=(.015+.986*Qr(Kr(0,Ze(b*Ht)),.456))*(.68+.51*b),P=A+T*b,U=dt(w+((2*S-1)*M*1.071-.428*b+.027*Ze(23*S+y)*b*b)/v);return cv(p,P,U,.011+.218*(1.03-.49*x)*b+.044*Ze(S*Ht))})}}for(let m=0;m<8;m++){let _=m/7;u([p*(5.23+.17*_),7.291+4.2*_,-6.96],[p*(2.11+1.36*_),3.791+3.18*_,-19.3+5.38*_],[.121*p,.964,.405],.789,5,p*(.49+.44*_),.149,13)}if(c(p*2.395,21.914,8.146,.307,.667,.687,6,p,31),c(p*2.514,21.931,8.162,.319,.511,.514,7,p,37),c(p*2.716,21.942,8.199,.154,.283,.292,8,p,33),c(p*2.805,22.049,8.316,.061,.081,.087,9,p,18),c(p*2.815,22.121,8.179,.025,.038,.034,9,p,14),n<=1)for(let m=0;m<42;m++){let _=m/42*Kt;c(p*2.586,21.914+.555*Ze(_),8.129+.551*Ts(_),.067,.065,.069,6,p,8)}if(h([[p*1.89,6.8,-.48,.572],[p*1.97,4.39,-1,.431],[p*2.17,3.8,-1.292,.331],[p*2.17,3.21,-1.23,.311],[p*2.223,1.17,-.059,.258],[p*2.17,.423,.17,.356]],12,p,13),n<=1)for(let m=0;m<11;m++)c(p*2.195,.78+m*.239,.177-m*.116,.246,.129,.068,12,p*.784,9);for(let m=-1;m<=2;m++){let _=m===2,y=_?-1.99:m===0?2.79:2.144,x=_?.14:m*1.271,w=2.17*p,A=[0,.26,.49,.715,.906,1].map(T=>[w+x*T,.313-.511*T*T+.092*Ze(T*3.14),y*T+.083,.246-.108*T]);h(A,12,p,12),h([[w+x,-.163,.055+y,.149],[w+x*1.081,-.422,.114+y*1.086,.086],[w+x*1.1,-.719,.094+y*1.103,.013]],13,p,9)}let g=(m,_)=>[p*(1.7+30.96*m),11.93+2.58*Ze(Ht*m),At(-8.6-1.3*Ze(m*3.71)+5.39*Qr(m,4),6.69-3.1*m-6.74*Qr(m,5),_)];l(a(49,10),a(16,4),14,p,(m,_)=>{let y=g(m,_);return y[1]+=Ze(Ht*_)*1.66,y[0]*=.98,y});for(let m=0;m<23;m++){let _=m/22,y=g(_,0),x=g(.69*_,.82);m>12&&(y[0]+=p*(m-12)*.247,y[2]+=(m-12)*.227),y[2]-=1.21,u(x,y,[p*(1-_*.52),.056,.658*_],1.657,15,p*(.16+.83*_),1.372)}for(let m=0;m<3;m++)for(let _=0;_<19;_++){let y=.037+_*.0493,x=g(y*.817,.992-.2*m),w=g(y,.6-.19*m);x[1]+=.37+m*.39,w[1]+=1.86,u(x,w,[p,0,.45*y],1.37,16,p*(.71+.12*m),.38,9)}c(p*.293,21.476,10.183,.343,.313,.757,11,p,24,-.249),c(p*.428,21.443,10.48,.109,.084,.228,10,p,16,-.165)}for(let d=0;d<2;d++)l(a(31,12),a(14,5),10,d,(p,v)=>{let g=1-v,m=p*Kt;return[.646*(.04+g**.62)*Ze(m),21.106-.765*v-.192*v*v*v+(d?.204:-.207)*g+Ts(m)*(.06+(d?.292:.167)*g),9.367+v*(d?3.543:3.421)]});for(let d=0;d<12;d++){let p=(d-5.5)/5.5;u([p*2.33,8.74,-5.94],[p*3.67,2.83+.431*p*p,-22.19+.76*p*p],[1,.082*p,0],.902,17,p,.512)}let f=new de;return f.setAttribute("position",new te(t,3)),f.setAttribute("bio",new te(e,4)),f.setIndex(i),f.computeVertexNormals(),Vh(f,s,.01,!0),zp[n]=f,f}var M4=`
 attribute vec4 bio;
 uniform vec4 posture,flapping;
 uniform float tTime,soar;
 ${Gh}
 varying vec4 tag;
 varying vec3 P,N,L;
 mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   vec3 p=position,n=normal;
   float k=bio.z,o=flapping.x,b=flapping.y,s=sign(bio.w);
   bool spread=k>=14.&&k<=16.;
   bool folded=k>=3.&&k<=5.;
   L=p;tag=bio;
   if((spread&&o<.021)||(folded&&o>.691)){gl_Position=vec4(2.,2.,2.,1.);return;}
   if(k==1.||k==2.||k==4.||k==5.||k==15.||k==16.||k==17.){
     vec3 a=vec3(p.x,-p.z,p.y)*.01,d=vec3(n.x,-n.z,n.y);
     float h=smoothstep(8.,19.,p.y);
     vec3 outAxis=normalize(vec3(p.x,-p.z+mix(-.76,6.87,h),.63*(p.y-mix(10.,21.,h)))+vec3(.0001));
     if(k==1.||k==2.){
       if(dot(outAxis,d)<0.)d=-d;
       d=normalize(mix(d,outAxis,.41));
     }
     if(k==4.){
       if(d.x*s<0.)d=-d;
       d=normalize(mix(d,normalize(vec3(s,.08*(1.-p.z),.186*(p.y-9.8))),.28));
     }
     vec3 rest=a;
     bendFeather(a,d,bio.xy,smoothstep(13.,20.,p.y),float(k==2.),float(k>=15.),0.);
     float flex=(k==5.?.26:k==4.?.314:k==1.?.616:k==2.?.561:k==17.?.42:.85);
     a=mix(rest,a,flex);
     p=vec3(a.x,a.z,-a.y)*100.;n=vec3(d.x,d.z,-d.y);
   }
   if(spread){
     float wrist=smoothstep(8.,34.,abs(p.x));
     float beta=.108+.84*cos(b-.767*wrist)+.128*sin(b*2.-.51*wrist)+.256*flapping.z;
     beta=mix(beta,.096+.198*wrist+.038*sin(b*.29+wrist),soar);
     float trail=1.-smoothstep(-9.,5.46,p.z);
     p.y+=trail*(.47+1.89*wrist)*loft.z*o;
     p.z-=1.531*o*wrist*wrist*(.41+.55*sin(b-.67)+.28*loft.w*s);
     p.yz=spin(wrist*o*(.224*sin(b-.32)*(1.-soar)+.163*flapping.z))*(p.yz-vec2(12.,.56))+vec2(12.,.56);
     n.yz=spin(wrist*o*(.224*sin(b-.32)*(1.-soar)+.163*flapping.z))*n.yz;
     p-=vec3(2.32*s,11.91,2.13);
     p.xy=spin(s*beta)*p.xy;n.xy=spin(s*beta)*n.xy;
     p.z-=wrist*wrist*(1.-o)*13.56;
     p.x*=.154+.846*o;p.y*=.25+.75*o;
     p.xz=spin(-s*(1.-o)*.972)*p.xz;
     p+=vec3(2.32*s,11.91,2.13);
   }else{
     if(folded){
       vec3 hub=vec3(s*2.46,11.7,.16);float sh=smoothstep(.114,.71,o);
       p=mix(p,hub,sh*.867);
     }
     if(k==17.){float tip=smoothstep(5.,22.,-p.z);p.x*=1.+tip*o*(.774+.51*flapping.z);p.x+=tip*(o*flapping.w*2.3+loft.w*.887);p.y+=tip*(o*2.21*flapping.z+.28*loft.z+.121*slip.z);}
     if(k==12.||k==13.){p.y+=o*4.05;p.z-=o*4.51;p.x*=1.-.22*o;}
     float head=smoothstep(12.98,20.37,p.y),neck=smoothstep(9.47,19.93,p.y);
     head=mix(head,smoothstep(16.34,20.437,p.y),.351);
     float ruff=smoothstep(12.11,16.74,p.y)*(1.-smoothstep(17.91,21.19,p.y));
     if(k<3.)p+=n*ruff*(.068*abs(posture.x)+.056*loft.x);
     if(k>=7.&&k<=9.)p.y=21.95+(p.y-21.95)*(.999-.967*posture.w);
     float ex=head*posture.x,ey=head*posture.y;
     vec3 pivot=vec3(.0,18.98,6.36);
     p-=pivot;
     p.xz=spin(ex)*p.xz;n.xz=spin(ex)*n.xz;
     p.yz=spin(ey)*p.yz;n.yz=spin(ey)*n.yz;
     p+=pivot;
     p.z+=posture.z*neck;
     p.y-=posture.z*.53*neck;
     p.y+=.113*sin(posture.x+tTime*3.92)*smoothstep(4.,10.,p.y)*(1.-o);
     if(k<3.){float plume=loft.x*.261+.093*slip.y;
        p.xz*=1.+vec2(.69,1.)*plume*.114*smoothstep(3.82,9.46,p.y)*(1.-smoothstep(13.61,20.71,p.y));
        if(k>.5)p+=n*bio.y*(.047*slip.z+.053*slip.w+.019*sin(tTime*4.02+.81*p.y+p.x));
     }
     if(folded){
        float tip=smoothstep(1.,16.,-p.z);
        p.x+=s*(loft.x*.473+slip.z*.264)*(1.-o);
        p.y+=tip*(loft.x*.491-.063*slip.y+.39*s*loft.w);
     }
     p.yz=spin(o*.526)*(p.yz-vec2(11.,0.))+vec2(11.,0.);n.yz=spin(o*.526)*n.yz;
   }
   vec4 w=modelMatrix*vec4(p*.01,1.);
   P=w.xyz;N=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;
 }`,S4=Pe+ti+Ru+js+`
 varying vec4 tag;
 varying vec3 P,N,L;
 uniform vec3 variation;
 uniform vec4 flapping;
 uniform float featherScale;
 float band(float v,float r,float aa){return 1.-smoothstep(r,r+aa,abs(v));}
 void main(){
    float kind=tag.z,v=tag.y,u=tag.x,tone=abs(tag.w);
    if(infrared>.5){
       float heat=kind>=7.&&kind<=9.?.976:kind==10.?.558:kind>=12.&&kind<15.?.812:
           kind==3.||kind==4.||kind==5.||kind>=16.?.489:.682;
       float variation=.064*sin(.784*L.y+.474*L.z)+.041*(tone-.5)-.048*v;
       gl_FragColor=warmBody(normalize(N),normalize(cameraPosition-P),heat,variation);
       return;
    }
    vec3 view=normalize(cameraPosition-P),n=normalize(N);
    if(dot(n,view)<.0)n=-n;
    vec3 R=reflect(-view,n);
    float nv=sat(dot(view,n)),rim=p5(1.-nv),light=sunMask(P,1.);
    vec3 c=vec3(.421,.461,.5);
    float occl=1.,spec=.037;
    float noise=mix(.5,texture(density3,L*.161).r,.373),fn=texture(density3,L*.479).r;
    float flicker=1.-smoothstep(.011,.061,fwidth(L.y)+fwidth(L.z));
    bool feather=kind==1.||kind==2.||kind>=4.&&kind<6.||kind>=15.;
    if(kind<3.){
       vec3 neck=vec3(.216,.25,.286),crown=vec3(.302,.34,.393);
       c=mix(vec3(.481,.506,.525),neck,smoothstep(10.76,16.,L.y));
       c=mix(c,crown,smoothstep(18.6,21.,L.y));
       float collar=smoothstep(11.65,15.41,L.y)*(1.-smoothstep(18.6,21.02,L.y));
       float hologram=.5+.5*cos(6.31*nv+L.y*.53+noise*.618+variation.y*.55);
       vec3 sheen=mix(vec3(.283,.127,.241),vec3(.087,.362,.299),hologram);
       c=mix(c,sheen,collar*(.485+.387*noise));
       spec+=collar*.22;
       c*=.87+.183*noise+.071*fn;
       if(kind==1.){c*=.931+.13*tone;occl=.802+.216*smoothstep(.081,.78,v);}
       if(kind==2.)c*=.907+.114*tone;
       float patchEye=length((L.yz-vec2(21.95,8.11))*vec2(1.,.96));
       c*=.65+.35*smoothstep(.51,.863,patchEye);
    }else if(kind<=5.||kind>=14.){
       float f=L.z+L.y*.496-1.71;
       // Individual greater coverts carry the pigmentation. Offset each feather's boundary
       // and break the straight line into scalloped bars, even on the coarser wing mesh.
       float tuft=kind==4.?.32*(tone-1.)+.48*(1.-pow(abs(2.*u-1.),1.54))-.225:.0;
       float skew=.413*sin(.763*L.y+.103*L.z)+.193*sin(3.38*L.y+.51*L.z);
       f+=tuft+skew+(fn-.5)*.526;
       float aa=max(.231,fwidth(f)*.76);
       float bars=max(band(f+2.518,.858+.214*noise,aa),band(f+6.633,.636+.229*noise,aa));
       float check=smoothstep(.43,.795,noise)*variation.z;
       c=mix(vec3(.478,.526,.558),vec3(.626,.675,.734),sat(L.y*.07));
       if(kind==4.)c*=.814+.16*tone+.052*noise;
       if(kind>=14.){
          float w=abs(L.x)+.416*sin(.581*L.z)+.126*sin(2.42*L.z)+.295*(fn-.51);
          bars=max(band(w-11.,.865,aa),band(w-15.01,.843,aa));c*=.892;
       }
       if(kind==15.||kind==5.){c=mix(vec3(.152,.189,.235),vec3(.317,.354,.407),tone);bars=0.;}
       if(kind==17.){
          c=vec3(.322,.365,.415);bars=band(L.z+20.12,1.557,aa);
       }
       if(kind==3.||kind==4.)c*=1.-.617*smoothstep(8.11,14.62,-L.z);
       c=mix(c,vec3(.107,.127,.167)*(.721+.44*fn),sat((.862+.057*noise)*bars+.53*check));
       c*=.935+.085*tone;
       if(kind==4.)occl=.629+.374*smoothstep(.12,.814,v);
    }else if(kind==6.){c=vec3(.542,.371,.231)*(.72+.381*fn);spec=.046;}
    else if(kind==7.||kind==8.||kind==9.){
       vec2 iris=L.yz-vec2(21.94,8.18);
       float r=length(iris),stripes=sin(atan(iris.x,iris.y)*96.+fn*9.+r*11.3)*flicker;
       c=mix(vec3(.98,.651,.223),vec3(.77,.255,.097),smoothstep(.16,.48,r))*(.914+.088*stripes+.081*noise);
       c=mix(c,vec3(.101,.063,.049),smoothstep(.395,.509,r));
       if(kind==8.)c=vec3(.024,.029,.039);
       float catchLight=pow(sat(dot(R,normalize(vec3(-.44,.541,.743)))),91.)+.64*pow(sat(dot(R,normalize(vec3(.57,.63,.57)))),64.);
       vec3 glint=vec3(1.)*catchLight+skylight*(.068+.43*rim)*smoothstep(.14,.73,R.y);
       if(kind==9.)glint+=vec3(.95,.969,.90);
       gl_FragColor=vec4(film(c*c*(1.-night*.68)+glint),1.);return;
    }else if(kind==10.){c=vec3(.209,.196,.215)*(.784+.28*fn);if(tag.w==0.)c*=.61;spec=.113;}
    else if(kind==11.)c=vec3(.776,.774,.739)*(.739+.34*fn);
    else if(kind==12.){c=vec3(.558,.344,.323)*(.644+.57*fn)*tone*(.91+.091*sin(L.y*22.));spec=.069;}
    else c=vec3(.149,.129,.118);
    if(feather){
       float h=abs(u-.5)*2.;
       float rib=(v-.128*h)*mix(166.,581.,step(3.,kind));
       float detail=1.-smoothstep(.42,2.682,fwidth(rib));
       float fuz=.093*sin(rib)*detail+.06*sin(rib*2.11+.671*noise)*detail;
       float edge=smoothstep(.83,1.,h);
       float shaft=exp(-h*53.);
       if(kind!=2.){
          float tuft=(v-h*.121)*mix(71.,173.,step(3.,kind));
          float s=valueN(vec2(tuft,h*.69+tone*7.431));
          float barb=(.55*s+.45*noise-.5)*detail;
          float fading=1.-smoothstep(.46,1.36,fwidth(rib));
          c*=1.+.492*fuz+.149*barb+.115*shaft*fading+.045*edge-.061*smoothstep(.843,1.,v);
          if(kind>=4.&&h>.81&&s>.943&&detail>.66)discard;
          n=normalize(n+vec3(.075,.088,.053)*(fuz+barb));
       }
       c*=.968+.066*fn;
    }
    if(kind<6.||kind>=14.)c*=variation.x*vec3(1.+variation.y*.061,1.,1.-.055*variation.y);
    vec3 key=normalize(mix(sun,vec3(-.67,.747,.465),.48));
    float visibility=featherShade(P,n,key);
    float diffuse=sat(dot(n,key)*.72+.28)*(.327+.673*visibility);
    float sil=pow(1.-nv,2.71);
    vec3 illum=skylight*(.81+.421*n.y)+fill*(.585-.36*n.y)+sunlight*sunLux*(.114+diffuse*.947+light*(.146+.854*visibility)*sat(dot(n,sun))*1.136);
    vec3 outC=pow(max(c,vec3(.0)),vec3(2.16))*illum*occl;
    outC+=sunlight*sunLux*(sil*.053*(.58+1.11*light)+pow(sat(dot(R,key)),24.)*spec*.47);
    outC+=skylight*spec*(.117+.374*rim);
    outC*=mix(.48,1.,smoothstep(-.87,10.31,L.y)+flapping.x*.41);
    gl_FragColor=vec4(film(outC)+grain(),1.);
 }`,Hu=class{constructor(t,e,i){let s=i();this.motion=new Xs(s*19.84),this.u={...e.uniforms,...this.motion.u,...Cu(),soar:_t(0),posture:_t(new me),flapping:_t(new me),variation:_t(j(.876+.259*s,2*i()-1,i()<.45?.7:.05))},this.mesh=new ie(Dp(3),new Jt({uniforms:this.u,vertexShader:M4,fragmentShader:S4,side:be})),this.mesh.frustumCulled=!1,this.mesh.name="Columba livia",t.add(this.mesh),this.kind="pigeon",this.lod=3,this.scale=.909+.141*i(),this.mesh.scale.setScalar(this.scale),this.phase=i()*128,this.blink=2.97+i()*2.24}pose(t,e){let i=this.phase+e,s=t.open||0,r=.482*Math.sin(i*.861)+.348*Math.sin(i*1.446),o=.059*Math.sin(i*1.673)+.138*Math.cos(i*.817),a=i%this.blink,l=H(0,.047,a)*(1-H(.051,.126,a)),c=H(.12,.44,i%8.89)*(1-H(.55,.919,i%8.89));this.u.posture.value.set(r*(1-.84*s),o+c*.284-s*.37,(.103*Math.sin(i*5.06)+c*.537+t.crouch*.65)*(1-s),l),this.u.flapping.value.set(s,t.beat,t.flare||0,t.bank),this.u.soar.value=t.coast||0,this.motion.step(e,this.u.posture.value.x,Math.cos(t.beat-.5)*s*(1-this.u.soar.value),t),this.mesh.position.copy(t.center),this.mesh.position.y-=s*.109*this.scale,this.mesh.rotation.set(t.pitch,t.yaw,t.bank,"YXZ")}level(t,e=!1){let i=e||t>298?0:t>108?1:t>39?2:3;!e&&Math.abs(i-this.lod)===1&&Math.abs(t/[298,108,39][Math.min(this.lod,i)]-1)<.123||this.lod!==i&&(this.lod=i,this.mesh.geometry=Dp(i))}dispose(t){t.remove(this.mesh),this.mesh.material.dispose()}};var{min:hv,max:rr,hypot:Wu,cos:T4,sin:qu,ceil:uv,abs:Xu}=Math;function fv(n,t,e,i,s){let r=n.rng,o=n.isOwl||n.heavy,a=n.center.clone(),l=j(t.x,t.y,t.z);a.y+=n.off,l.y+=n.off;let c=Wu(l.x-a.x,l.z-a.z),h=(l.x-a.x)/c,u=(l.z-a.z)/c,f=i?(e.aerial?13+r()*16:9+r()*11)*(n.falcon?1.24:n.small?.769:1):1.5+r()*4.4,d=r()<.5?1:-1,p=hi(a.x,a.z).cx-a.x;i&&Xu(p)<25&&Xu(u)>.24&&s<4&&(d=Math.sign(-p*u)||d);let v=d*f,g=i?f*(.24+.49*r()):.34,m=n.heavy?.943:n.species==="cockatoo"?.681:o?.726:n.small?.229:n.falcon?.618:.419,_=rr(11,uv((c+2.74*f)*.88)),y=e.index,x=[a],w=r()*2.17+.46,A=r()*.35-.175;for(let k=1;k<_;k++){let z=k/_,B=qu(z*Ht),C=c*(.36*z+.32*(1-T4(Ht*z)))-g*qu(2*Ht*z),I=v*B*(1+.176*qu(2*Ht*z+A));x.push(j(a.x+h*C-u*I,At(a.y,l.y,z)+B*w,a.z+u*C+h*I))}x.push(l);for(let k=0;k<7;k++)for(let z=1;z<_;z++){let B=x[z],C=x[z-1],I=x[z+1],L=k<3?.33:.224;B.x=At(B.x,(C.x+I.x)*.5,L),B.z=At(B.z,(C.z+I.z)*.5,L);let N=y.stems(B.x,B.z);if(N)for(let[W,$,st]of N){let et=B.x-W,q=B.z-$,Z=st+m+.236;if(Xu(et)>Z||Xu(q)>Z)continue;let at=rr(1e-4,Wu(et,q));if(at>=Z)continue;let V=(Z-at)/at;B.x+=V*et,B.z+=V*q,z>1&&(C.x+=et*V*.343,C.z+=q*V*.343),z<_-1&&(I.x+=et*V*.343,I.z+=q*V*.343)}}let T=new Float32Array(_+1),S=new Float32Array(_+1),b=0,M=i?r()*2.9+(n.falcon?4.184:n.small?1.063:1.949):1.68;for(let k=1;k<=_;k++){let z=x[k],B=x[k-1],C=Wu(z.x-B.x,z.z-B.z);if(C<.038)return null;if(k<_&&k>1){let N=x[k-2],W=B.x-N.x,$=B.z-N.z;if(W*(z.x-B.x)+$*(z.z-B.z)<-.044*C*Wu(W,$))return null}if(S[k]=C,b+=C,k===_)break;let I=rr(y.height(z.x,z.z),y.height((B.x+z.x)*.5,(B.z+z.z)*.5));T[k]=I+(o?.867:.687);let L=H(0,.193,k/_)*H(1,.791,k/_);z.y=rr(z.y,T[k],I+L*(M+.62*qu(k*.28+A)))}for(let k=_-1;k>0;k--)x[k].y=rr(x[k].y,x[k+1].y-.615*S[k+1]);for(let k=1;k<_;k++)x[k].y=rr(x[k].y,x[k-1].y-.691*S[k]);for(let k=0;k<8;k++)for(let z=1;z<_;z++){let B=x[z],C=x[z-1],I=x[z+1],L=At(C.y,I.y,S[z]/(S[z+1]+S[z]));B.y=rr(T[z],At(B.y,L,.553))}let P=new Xi(x,!1,"centripetal");P.arcLengthDivisions=rr(104,uv(b*3.74));let U=j();for(let k=1;k<_*3;k++){let z=k/(_*3);if(P.getPoint(z,U),y.blocked(U.x,U.z,m*.91,U.y))return null;let B=hv(1,hv(z,1-z)*_*1.45)*(o?.413:.262);if(U.y<y.height(U.x,U.z)+B)return null}return P}var{sin:fa,cos:Fl,max:Yu,min:da,hypot:Fp,abs:As,atan2:Nl}=Math,Ki=(n,t)=>Fp(n.x-t.x,n.z-t.z),Up=(n,t,e)=>n+We(t-n)*e,A4=n=>j(n.x,n.y,n.z),pa=class{constructor(t,e,i,s=crypto.getRandomValues(new Uint32Array(1))[0]){this.scene=t,this.w=e,this.owl=i,this.expanded=Cg(),this.seed=s,this.owls={american:0,eurasian:0,phase:zi(s,103,37127)%10},this.flora=ir("tit")&&ir("cockatoo"),this.rng=le(this.seed),this.wet=ir("goose")&&ir("heron")?new Fu(t,e,this.seed):null,this.mice=this.expanded?new Ou(t,e,this.seed):null,this.birds=[],this.ticks=0,this.main=null,this.observer=j(),this.farHint=0,this.serial=1,this.lastCensus=j(88,88,88)}free(t,e=null){return!this.birds.some(i=>i!==e&&(Ki(i.dest||i.site,t)<(i.isOwl||i.heavy||e?.isOwl||e?.heavy?2.18:.892)||Ki(i.center,t)<.7))}add(t,e=!1,i="pigeon"){let s=++this.serial,r=le(zi(this.seed,s,4391));e&&(i="owl");let o=i==="sparrow"||i==="tit",a=i==="falcon",l=$g[i],c=e?this.owl:i==="bubo"?lv(this.scene,this.w,this.owl,r):l?new Iu(this.scene,this.w,i,r):o||a||ir(i)?new Qn(this.scene,this.w,i,r):new Hu(this.scene,this.w,r),h=r()<.5?0:Ht,u={isOwl:e,small:o,falcon:a,species:i,id:s,rng:r,mesh:c,center:A4(t),target:j(),yaw:t.yaw+h+(r()-.5)*.532,aim:0,bank:0,pitch:0,open:0,phase:r()*12,clock:r()*2.756,beat:r()*Kt,crouch:0,site:t,dest:null,travel:null,rest:e?4.9+r()*11.89:1.78+r()*12.802,elapsed:0,flaring:0,blink:0,near:1e3,life:0,size:e?.429:o?.106:a?.403:.239,off:e?.22:o?.049:a?.18:.11,name:e?"美洲雕鸮":o?"麻雀":a?"游隼":"岩鸽"};return l&&(Object.assign(u,{size:l.size,off:l.off,name:l.name,forest:l,heavy:i==="bubo"}),u.mesh.observer=this.observer,u.heavy&&(u.rest=4.27+11.49*r())),u.target.copy(u.center),u.target.y+=u.off,e&&(this.main=u,this.owls.american++),i==="bubo"&&this.owls.eurasian++,this.birds.push(u),u}census(t){this.lastCensus.copy(t);let e=this.birds.length===0;for(let a=this.birds.length-1;a>=0;a--){let l=this.birds[a];Ki(l.center,t)<(this.w.aerial?57.8:30.68)||l.travel&&Ki(l.dest,t)<(this.w.aerial?44:24)||(l.isOwl?(this.mice?.cancel(l),this.main=null):l.mesh.dispose(this.scene),this.birds.splice(a,1))}if(!this.main){let a=this.w.spots.filter(l=>Ki(l,t)>3.421&&Ki(l,t)<10.92&&this.free(l)&&(!e||l.key!=="cedar"));a.length||(a=this.w.spots.filter(l=>Ki(l,t)<16.41&&this.free(l))),a.length&&this.add(a[Math.floor(this.rng()*a.length)],!0)}let i=this.owls,s=this.flora&&this.main&&i.eurasian<Math.floor((i.american+i.phase)/10)&&!this.birds.some(a=>a.species==="bubo"),r=this.w.aerial?33.86:17.71,o=this.birds.filter(a=>Ki(a.center,t)<r).length;for(let a=0;a<24&&(s||o<(this.w.aerial?14:this.flora?11:9))&&this.birds.length<16;a++){let l=u=>this.birds.reduce((f,d)=>f+ +(d.species===u&&Ki(d.center,t)<r*1.34),0),c=this.expanded?l("sparrow")?l("pigeon")?l("falcon")?this.rng()<.591?"sparrow":"pigeon":"falcon":"pigeon":"sparrow":"pigeon";this.flora&&(c=(s?"bubo":["sparrow","pigeon","falcon","tit","cockatoo"].find(f=>!l(f)))||["tit","pigeon","sparrow","cockatoo","tit","sparrow","pigeon"][Math.floor(this.rng()*7)]);let h=this.w.spots.filter(u=>{let f=Ki(u,t);return f<1.67||f>r||!this.free(u)||!e&&f<(this.w.aerial?19:10.2)?!1:a===0&&e?f<9.7&&u.z<t.z-.91&&As(u.x-t.x)<(t.z-u.z)*.985:a===1&&e?f<7.7&&u.key!=="cedar":!0});h.length&&((c==="falcon"||c==="bubo")&&h.length>3&&(h.sort((u,f)=>f.y+ +!!f.rock*1.38-(u.y+ +!!u.rock*1.38)),h.length=Yu(3,Math.ceil(h.length*.292))),(c==="tit"||c==="cockatoo")&&h.length>3&&(h.sort((u,f)=>.141*Ki(u,t)+ +!!u.rock-(.141*Ki(f,t)+ +!!f.rock)),h.length=Yu(3,Math.ceil(h.length*.581))),this.add(h[Math.floor(this.rng()*h.length)],!1,c),o++,c==="bubo"&&(s=!1))}this.owl.root.visible=!!this.main}next(t){let e=t.rng,i=t.center,s=[],r=!!this.w.aerial,o=t.recent||(t.recent=[]);for(let l of this.w.spots){let c=Ki(l,i);if(c<(r?7.35:5.45)||c>(r?34.58:21.64)||o.includes(l.key)||!this.free(l,t))continue;let h=9.16*e()+.094*c-.168*As(i.y-l.y);Ki(l,this.observer)<1.7&&(h-=6),he(i.x,i.z)*he(l.x,l.z)<0&&(h+=.82),l.rock&&(t.isOwl||t.species==="tit")&&(h-=2.16),(t.falcon||t.heavy)&&(h+=.33*(l.y-Nt(l.z))+.135*c),t.small&&(h-=.167*c),s.push({s:l,score:h})}s.sort((l,c)=>c.score-l.score);let a=t.falcon||e()<(r?.981:t.small?.638:.858);for(let l=0,c=da(16,s.length);l<c;l++){let{s:h}=s[l],u=fv(t,h,this.w,a&&l<12,l);if(!u)continue;let f=u.getTangentAt(.986),d=Nl(f.x,f.z);return t.arriveYaw=Up(d,h.yaw+(Fl(h.yaw-d)<0?Ht:0),.891),t.startYaw=t.yaw,t.dest=h,t.travel=u,t.elapsed=0,t.distance=u.getLength(),t.duration=t.distance/(t.forest?t.forest.air+1.21*e():t.isOwl?4.491+1.251*e():t.falcon?7.341+2.79*e():t.small?4.913+1.68*e():5.349+1.916*e())+.611,t.seedRoll=e()*Kt,o.push(t.site.key),o.length>5&&o.shift(),!0}return t.rest=1.45+e()*2.41,!1}rest(t,e,i){t.isOwl&&this.mice?.meal(t,e),t.rest-=e,t.bank=ee(t.bank,0,11,e),t.pitch=ee(t.pitch,0,11,e),t.open=0,t.crouch=0,t.flare=0,t.coast=0;let s=t.center.distanceTo(this.observer),r=s<(t.isOwl?1.303:1.691)&&t.life>2.39;!t.cargo&&(t.rest<0||r&&t.elapsed>.573)&&(t.elapsed=0,this.next(t))}glide(t,e,i){let s=t.isOwl||t.heavy,r=s?.327:t.small?.186:t.falcon?.349:.263,o=t.elapsed,a=dt((o-r)/t.duration),l=da(.173,.676/t.duration),c=da(.208,.779/t.duration),h=1/(1-(l+c)*.5),u=a<l?h*a*a/(2*l):a>1-c?1-h*(1-a)**2/(2*c):h*(a-l*.5),f=t.duration+r-o,d=H(.526,.026,f);t.hunt&&Dg(t,u,f);let p=H(.082,r+.246,o);t.open=p*H(-.263,.251,f),t.crouch=H(0,.161,o)*(1-H(.163,.328,o)),t.flare=d*p;let v=t.travel,g=v.getTangentAt(u),m=v.getTangentAt(da(1,u+1.18/t.distance)),_=v.getTangentAt(Yu(0,u-1.18/t.distance)),y=Nl(g.x,g.z),x=We(Nl(m.x,m.z)-Nl(_.x,_.z));(a===0||!Number.isFinite(t.depart))&&(t.depart=t.startYaw+We(y-t.startYaw));let w=H(.602,2.266,As(t.depart-t.startYaw)),A=H(r*(.113+.305*w),r*(1.016+.491*w),o),T=At(t.startYaw,t.depart+We(y-t.depart),A);t.yaw=Up(t.yaw,Up(T,t.arriveYaw,d),1-Math.exp(-e*17.847)),t.bank=ee(t.bank,-dt(x*1.17,-.761,.761)*t.open*(1-d),10.77,e),t.pitch=ee(t.pitch,(-.66*Math.asin(g.y)-.267*d)*t.open,11.441,e),t.guard&&(t.pitch*=1-t.guard,t.bank*=1-t.guard),v.getPointAt(u,t.center);let S=t.forest?t.forest.rate:s?2.37:t.small?10.49:t.falcon?3.446:5.82,b=H(.55,1.58,o)*H(.57,1.37,f);t.small&&(b*=.524*H(-.36,.259,fa(9.32*o)));let M=fa(o*(s?1.66:t.falcon?1.209:2.32)+t.seedRoll)+.33*fa(3.5*o)+(t.falcon?.766:0);t.coast=ee(t.coast||0,b*H(-.43,.42,M)*(1-H(.087,.491,g.y)),7.21,e),t.beat+=e*Kt*S*(1.06+.184*d+.12*Fl(t.seedRoll+o)),t.clock+=e*(1.341+.368*d-.23*t.coast),t.center.y+=t.open*(1-d)*(1-(t.guard||0))*.0152*(1-t.coast*.81)*fa(t.beat+.716);let P=H(.367*r,.976*r,o)*H(2.125*r,1.149*r,o);t.center.y+=t.off*(P*w*.304-(1-t.open)),f<-.271&&(t.site=t.dest,t.dest=null,t.travel=null,t.elapsed=0,t.coast=0,t.center.copy(t.site),t.open=t.bank=t.pitch=t.crouch=t.flare=0,t.coast=0,t.yaw=t.arriveYaw,t.rest=s?5.29+t.rng()*13.441:t.small?1.51+t.rng()*6.41:t.falcon?6.18+t.rng()*12.74:3.43+t.rng()*12.46,t.hunt&&this.mice.land(t))}frame(t,e,i){this.observer.copy(i.position),this.ticks-=t,(this.ticks<=0||this.lastCensus.distanceTo(this.observer)>4.96)&&(this.census(this.observer),this.ticks=1.41),this.mice?.frame(t,e,this),this.wet?.frame(t,e,i);for(let r of this.birds){r.elapsed+=t*(r.hunt?1-.751*Math.exp(-((r.hunt.delta/.642)**2)):1),r.life+=t,r.travel?this.glide(r,t,e):this.rest(r,t,e),r.target.copy(r.center),r.target.y+=At(r.off*1.13,.017,r.open);let o=r.isOwl?.027:r.small?.008:r.falcon?.016:.045;r.target.x+=fa(r.yaw)*o,r.target.z+=Fl(r.yaw)*o}this.birds.forEach((r,o)=>{if(!r.isOwl)r.mesh.pose(r,e);else{let l=this.owl.root;l.visible=!0,l.position.copy(r.center),l.rotation.set(r.pitch,r.yaw,r.bank,"YXZ");let c=We(Nl(i.position.x-r.center.x,i.position.z-r.center.z)-r.yaw),h=H(16.71,3.87,r.center.distanceTo(i.position))*(.37+.63*H(-.48,.58,Fl(e*.873+r.phase))),u=dt(c*.671+.057,-.971,1.017)*h*H(3.127,2.574,As(c));r.aim=ee(r.aim,r.cargo||r.hunt||r.travel?0:u,3.47,t)}let a=this.w.uniforms.occupants?.value[o];a&&a.set(r.center.x,r.center.y,r.center.z,r.open>.43?0:r.isOwl||r.heavy?.22:r.small?.041:r.falcon?.136:.095)});let s=this.w.uniforms;if(s.draft){let r=this.main;r?s.draft.value.set(r.center.x,r.center.y+r.off*(1-r.open),r.center.z,.001+r.open):s.draft.value.w=0;let o=0;if(this.mice&&!this.w.aerial)for(let a of this.mice.animals){let l=a.center,c=a.caught?H(.48,.05,a.heldBy?.hunt?.delta??10):1;if(c<.001||o>=s.trails.value.length)continue;let h=.024+.047*a.speed;s.trails.value[o++].set(l.x-h*fa(a.yaw),l.y,l.z-h*Fl(a.yaw),c)}s.trailCount.value=o}if(this.w.uniforms.occupants)for(let r=this.birds.length;r<16;r++)this.w.uniforms.occupants.value[r].w=0}prepare(t,e,i,s=!1){let r=0;for(let o of this.birds){let a=t.position.distanceTo(o.target),l=o.size*(o.forest?1+1.69*o.open:o.small?1+.78*o.open:o.falcon?1+.53*o.open:1)*e/(2*Yu(.14,a)*Math.tan(t.fov*Ht/360)),c=o.target.clone().project(t);o.screen=c,o.dist=a,o.pixels=l;let h=c.z<1&&c.z>0&&As(c.x)<1+2.13*l/(e*t.aspect)&&As(c.y)<1+2.13*l/e;o.isOwl?(this.owl.choose(h?da(this.w.aerial?153:1e5,l*(o.open>.02?1.01:.812)):0,s&&h),this.owl.pose(i,o.aim,o),o.lod=this.owl.lod,r+=this.owl.triangles):(o.mesh.level(h?da(this.w.aerial?136:1e5,l):0,s&&h),o.lod=o.mesh.lod,h&&(r+=o.heavy?o.mesh.triangles:o.mesh.mesh.geometry.index.count/3))}this.triangles=r+(this.wet?.prepare(t,e,i,s)||0)+(this.mice?.prepare(t,e,i,s,this.owl)||0)}shadeEagle(t,e="live"){for(let i of this.birds)i.heavy&&i.mesh.shade(t,this.scene,e)}visible(t,e,i=!1){let s=[];for(let r of[...this.birds,...this.wet?.birds||[],...this.mice?.animals||[]]){let o=r.screen;if(!o||o.z<=0||o.z>=1||As(o.x)>.991||As(o.y)>.985||r.pixels<7)continue;let a=e.readDepth((o.x+1)/2,(o.y+1)/2);As(a-r.dist)<r.size*.819+.037&&s.push(r)}return s.sort((r,o)=>Fp(r.screen.x,r.screen.y)-Fp(o.screen.x,o.screen.y))}};var{floor:ga,hypot:Q7,abs:ma,min:tC,max:ju}=Math,E4=[],Np=(n,t)=>ga(n/4)*1048576+ga(t/4),Zu=class{constructor(){this.map=new Map}build(t){this.map.clear();let e=(r,o,a,l)=>{for(let c=ga((r-a)/4);c<=ga((r+a)/4);c++)for(let h=ga((o-a)/4);h<=ga((o+a)/4);h++){let u=1048576*c+h;this.map.has(u)||this.map.set(u,{stems:[],rocks:[]});let f=this.map.get(u);Array.isArray(l)?f.stems.push(l):f.rocks.push(l)}};for(let r of t.trunks)e(r[0],r[1],r[2]+2.17,r);for(let r of t.rocks)r.r>.118&&e(r.x,r.z,r.r+.53,r);let i=t.spots.filter(r=>!r.rock&&(r.key==="cedar"||this.height(r.x,r.z)<r.y-.135&&!this.blocked(r.x,r.z,.68))),s=le(31784);for(let r of t.rocks){if(!r.scan||r.h<.51||r.h>2.34||s()<.28)continue;let o=null;for(let a=0;a<7;a++){let l=r.x+(s()-.5)*r.W*.55,c=r.z+(s()-.5)*r.D*.55,h=r.surface(l,c);!isFinite(h)||h<Nt(c)+.159||h<It(l,c)+.166||this.blocked(l,c,.83)||o&&o.y>h||ju(ma(r.surface(l+.086,c)-h),ma(r.surface(l-.086,c)-h),ma(r.surface(l,c+.086)-h),ma(r.surface(l,c-.086)-h))>.044||this.height(l,c)>h+.036||(o={x:l,y:h+.006,z:c,yaw:s()*Ht*2,key:"rock/"+l.toFixed(3)+"/"+c.toFixed(3),rock:!0})}o&&i.push(o)}t.spots.length=0,t.spots.push(...i),this.rev=(this.rev||0)+1}height(t,e){let i=ju(It(t,e),Nt(e)),s=this.map.get(Np(t,e));if(!s)return i;for(let r of s.rocks){let o=t-r.x,a=e-r.z;if(!(r.high<=i||ma(o)>r.r||ma(a)>r.r))if(r.surface)i=ju(i,r.surface(t,e));else{let l=(o*o+a*a)/(r.r*r.r);l<1&&(i=ju(i,r.y+(r.high-r.y)*Math.sqrt(1-l)))}}return i}nearRocks(t,e){return this.map.get(Np(t,e))?.rocks||E4}stems(t,e){return this.map.get(Np(t,e))?.stems}blocked(t,e,i,s=-999){let r=this.stems(t,e);if(!r)return!1;for(let o=0;o<r.length;o++){let a=r[o],l=a[0]-t,c=a[1]-e,h=a[2]+i;if(l*l+c*c<h*h&&s<(a[3]??It(a[0],a[1])+17))return!0}return!1}};var $u=class extends Ks{constructor(t,e,i,s){super(t,e,i,!0),this.mesh=this.trees,this.chunks=s}covered(t,e){return t>=-2&&t<2&&e>=-2&&e<2&&Math.abs(this.x)<55&&Math.abs(this.z)<55||this.chunks.has(t+"/"+e)}cover(t){let e=this.blocks.get(t);e&&(e.object.visible=!1)}build(t,e){if(!(typeof document>"u")){this.start(t*12+6,e*12+6);for(let[i,s]of this.blocks){let[r,o]=i.split("/").map(Number);s.object.visible=!this.covered(r,o)}}}};var{floor:dv,abs:or,min:aC,max:lC,hypot:pv}=Math;var Ju=class{constructor(t,e,i,s){this.scene=t,this.w=e,this.player=i,this.water=s,this.base={trunks:e.trunks.slice(),rocks:e.rocks.slice(),spots:e.spots.slice()},this.index=e.index=new Zu,this.index.build(e),this.chunks=new Map,this.i=9999,this.j=9999,this.queue=[],this.rev=0,this.dirty=!1,this.far=new $u(t,e.uniforms,this.base,this.chunks),this.centralObjects=t.children.filter(r=>r.name.startsWith("Selva ")||r.name.startsWith("Streamside ")||r.name==="Broadleaf canopy")}update(t,e){let i=dv(t/12),s=dv(e/12),r=or(this.i-i)>1||or(this.j-s)>1;if(i!==this.i||s!==this.j){this.i=i,this.j=s;let l=or(t)<55&&or(e)<55;for(let c of this.centralObjects)c.visible=l;for(let[c,h]of this.chunks)if(!(or(h.i-i)<=2&&or(h.j-s)<=2)){for(let u of h.meshes)this.scene.remove(u),u.geometry.dispose();this.chunks.delete(c),this.dirty=!0}this.queue=[];for(let c=i-2;c<=i+2;c++)for(let h=s-2;h<=s+2;h++){if(c>=-2&&c<2&&h>=-2&&h<2)continue;let u=c+"/"+h;this.chunks.has(u)||this.queue.push({p:c,q:h,k:u,d:pv(c*12+6-t,h*12+6-e)})}this.queue.sort((c,h)=>c.d-h.d),this.far.build(i,s)}let o=1;for(;this.queue.length&&(o>0||r&&this.queue[0].d<15);){let{p:l,q:c,k:h}=this.queue.shift(),u=this.w.patch(l,c,zi(l,c));this.chunks.set(h,u),this.far.cover(h),this.dirty=!0,o--}if(this.dirty&&(this.queue.length%3===0||r||o<0)){for(let l of["trunks","rocks","spots"]){let c=this.w[l];c.length=0,or(t)<56&&or(e)<56&&c.push(...this.base[l]);for(let h of[...this.chunks.values()].sort((u,f)=>u.i-f.i||u.j-f.j))c.push(...h[l])}this.index.build(this.w),this.player.bind(this.w),this.rev++,this.dirty=!1}this.w.geology.sync(this.w.rocks,t,e,this.rev);let a=this.w.center;(pv(t-a.x,e-a.z)>5.51||this.rev!==this.lastShadow&&!this.queue.length)&&(this.w.shadow(t,e),this.lastShadow=this.rev),this.water.local(t,e,this.w,this.rev,!this.queue.length)}};var Vp=["owl","pigeon","sparrow","falcon","tit","bubo","cockatoo","goose","heron","swan","mouse"],mv=["open","beat","coast","flare","crouch"],gv=["aim","clock","guard","wingFrame","strike","clench","carry","eat"],vv=["dip","call","carry","strideMood"],xv=["alarm","caught","curve","step","speed"],yv=["pitch","yaw","bank"],_v=new Set(["beat","step","clock","speed"]),Gp={occupants:16,waders:2,trails:12},bv=n=>[n.x,n.y,n.z],Hp=class{constructor(){this.values=[]}push(...t){for(let e of t){if(e=Number(e??0),!Number.isFinite(e))throw Error("Invalid exposure");this.values.push(e)}}keys(t,e){for(let i of e)_v.has(i)?this.exact(t[i]??0):this.push(t[i])}exact(...t){for(let e of t){let i=Math.fround(e);this.push(i,e-i)}}vec(t){this.push(...t.toArray())}build(){return new Float32Array(this.values).buffer}},Wp=class{constructor(t,e){this.modern=e>=2;let i=Bh(new Uint8Array(t));if(i.length>256*1024||i.length%4!==0)throw Error("Invalid length");this.f=new Float32Array(i.buffer,i.byteOffset,i.length/4),this.i=0}pop(){let t=this.f[this.i++];if(!Number.isFinite(t))throw Error("Invalid number");return t}exact(){return this.pop()+this.pop()}count(t){let e=this.pop();if(e<0||e>t||Math.trunc(e)!==e)throw Error("Invalid count");return e}keys(t,e){for(let i of e)t[i]=this.modern&&_v.has(i)?this.exact():this.pop()}vec(t){let e=t.isVector3?3:t.isVector2?2:4;return t.fromArray(this.f,this.i),this.i+=e,t}};function C4(n,t){let e=t.mesh,i=t.species,s=t.isOwl?e.plumes:e.motion;if(n.push(Vp.indexOf(i)),n.exact(...bv(t.center)),n.push(t.target.x-t.center.x,t.target.y-t.center.y,t.target.z-t.center.z),n.keys(t,yv),t.isOwl||(n.push(e.scale),n.exact(e.phase,e.cycle??e.blink),n.vec((e.u.tint||e.u.variation).value)),n.vec(s.u.loft.value),n.vec(s.u.slip.value),i==="mouse"){n.keys(t,xv),n.push(...t.tail);return}if(n.keys(t,mv),t.isOwl)n.keys(t,gv),n.push(+!!t.hunt),t.hunt&&(n.push(t.elapsed,t.startYaw),n.keys(t.hunt,["inspect","bearing","tilt","delta"]));else if(i==="goose"||i==="heron"||i==="swan"){if(n.keys(t,vv),n.push(+!!t.stride),t.stride)for(let r of t.stride)n.push(r.y,r.z);n.push(+!!t.showFish+2*+!!t.hasFish,t.dive)}else n.push(+(t.site?.key==="cedar"))}function R4(n,t,e){let i=n.count(Vp.length-1),s=Vp[i],r=j(n.exact(),n.exact(),n.exact()),o=i>=7&&i<=9,a;s==="mouse"?a=t.mice.add(r.x,r.z):o?(a=t.wet.list.find(h=>!h.active&&h.species===s)||t.wet.spawn(s,"migration"),a.active=!0):a=t.add({x:r.x,y:r.y,z:r.z,yaw:0,key:""},s==="owl",s),a.center.copy(r),n.vec(a.target).add(r),n.keys(a,yv);let l=a.mesh,c=a.isOwl?l.plumes:l.motion;if(!a.isOwl&&(l.scale=n.pop(),l.mesh.scale.setScalar(l.scale),l.phase=n.exact(),l[s==="pigeon"&&!l.rig?"blink":"cycle"]=n.modern?n.exact():n.pop(),n.vec((l.u.tint||l.u.variation).value),s==="pigeon"&&l.rig&&l.scale>.4)){l.scale*=l.lib.d.scale,l.mesh.scale.setScalar(l.scale);let h=l.u.tint.value,u=h.y*.5,f=.914+.151*(h.x-.876)/.259;h.set(1+.112*u,1-.021*u,1-.143*u).multiplyScalar(f)}if(c.t=e,n.vec(c.u.loft.value),n.vec(c.u.slip.value),s==="mouse"){n.keys(a,xv);for(let h=0;h<a.tail.length;h++)a.tail[h]=n.pop();return}if(n.keys(a,mv),a.isOwl)n.keys(a,gv),n.pop()&&(a.elapsed=n.pop(),a.startYaw=n.pop(),n.keys(a.hunt={},["inspect","bearing","tilt","delta"])),l.root.visible=!0,l.root.position.copy(r),l.root.rotation.set(a.pitch,a.yaw,a.bank,"YXZ");else{if(o){n.keys(a,vv),n.pop()&&(a.stride=[{y:n.pop(),z:n.pop()},{y:n.pop(),z:n.pop()}]);let h=n.pop();a.showFish=!!(h&1),a.hasFish=!!h,a.dive=n.pop()}else n.pop()&&(a.site.key="cedar");l.pose(a,e),a.showFish&&a.fish&&(a.hit=a.hasFish=!0,t.wet.feeding(a,e))}}function Bp(n,t){if(!t.length){n.push(0);return}let e=t[0].i,i=t[0].j,s=e,r=i;for(let c of t)c.i<e&&(e=c.i),c.i>s&&(s=c.i),c.j<i&&(i=c.j),c.j>r&&(r=c.j);let o=Math.ceil((s+1-e)/6),a=r+1-i;if(o*a>4096)throw Error("Cell window too large");let l=new Uint32Array(o*a);for(let c of t){let h=c.i-e;l[(c.j-i)*o+Math.floor(h/6)]|=1<<h%6*4+(c.lod||0)}n.push(o,a,e,i);for(let c=0;c<l.length;c++)n.values.push(l[c])}function Op(n){let t=n.count(256),e=[];if(!t)return e;let i=n.count(512),s=n.pop(),r=n.pop();if(t*i>4096)throw Error("Invalid grid");for(let o=0;o<t*i;o++){let a=n.count(16777215);for(let l=a;l;l&=l-1){let c=31-Math.clz32(l&-l);e.push([s+o%t*6+(c>>2),r+Math.floor(o/t),c&3])}if(e.length>4096)throw Error("Cell overflow")}return e}function wv(n,t,e,i){let{world:s,wild:r,land:o,air:a,grass:l,stream:c,post:h}=n,u=s.uniforms,f=new Hp;f.exact(...bv(t.position),...t.quaternion.toArray(),t.fov,t.near,t.far),f.push(e,h.u.density.value,i?0:h.u.optic.value),f.vec(h.u.aimPoint.value),f.vec(r.observer),f.push(+!!o.centralObjects[0]?.visible,c.center,+c.active,+c.spray.visible);let d=i?a:o.far,p=[],v=[];Bp(f,i?[]:Array.from(o.chunks.values()));for(let y of d.blocks.values())y.object.visible&&p.push(y);Bp(f,p);for(let y of l.cells.values())y&&v.push(y.cell);Bp(f,v);for(let y of l.mats)f.push(y.uniforms.fieldRange.value);for(let y of[...c.rings,...c.u.swimmers.value])f.vec(y);f.vec(u.draft.value),f.push(u.trailCount.value);for(let y in Gp)for(let x of u[y].value)f.vec(x);let g=[...r.birds,...r.wet.birds,...r.mice.animals];f.push(g.length);for(let y of g)C4(f,y);let m=f.build(),_=n.company?.snapshot(t);return{..._?.length?{people:_}:{},v:2,optics:2,riverX:c.axis,world:s.seed,seed:r.seed,tick:n.tick(),sun:n.day(),flight:i,width:n.frameW,height:n.frameH,mm:i?0:Math.round(n.mm),actors:g.length,body:m}}function Mv(n,t){if(![1,2].includes(t.v)||t.world!==n.world.seed||!Number.isSafeInteger(t.tick))throw Error("Unknown world");let e=new Wp(t.body,t.v),i=t.tick/1e6,s=new ii;s.position.set(e.exact(),e.exact(),e.exact()),s.quaternion.set(e.exact(),e.exact(),e.exact(),e.exact()).normalize(),s.fov=e.exact(),s.near=e.exact(),s.far=e.exact(),s.aspect=t.width/t.height,s.updateProjectionMatrix(),s.updateMatrixWorld();let r=e.pop(),o=e.pop(),a=e.pop(),l=e.vec(new Yt),c=e.vec(j()),h=e.pop(),u=e.pop(),f=e.pop(),d=e.pop(),p=Op(e),v=Op(e),g=Op(e),m=Array.from({length:4},()=>e.pop()),_=b=>Array.from({length:b},()=>e.vec(new me)),y=_(6),x=_(3),w=_(1)[0],A=e.pop(),T={};for(let b in Gp)T[b]=_(Gp[b]);function S(b){b.observer.copy(c),b.owl.root.visible=!1;let M=e.count(128);for(let P=0;P<M;P++)R4(e,b,i);if(e.i!==e.f.length)throw Error("Unrecognised exposure")}return{frame:s,focus:r,density:o,optic:a,aim:l,home:h,river:u,water:f,spray:d,t:i,chunks:p,tiles:v,grass:g,ranges:m,rings:y,swimmers:x,draft:w,trailCount:A,env:T,populate:S}}async function P4(n){if(typeof CompressionStream=="function")try{return await new Response(new Blob([n]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()}catch{}let t=Fd(new Uint8Array(n),{level:4});return t.buffer.slice(t.byteOffset,t.byteOffset+t.length)}var I4=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),n=>n.toString(36)).join(""),Bl=n=>String(n).padStart(2,"0");function Av(n){let t=Date.now(),e=new Date(t),i=[e.getFullYear(),Bl(e.getMonth()+1),Bl(e.getDate()),"_",Bl(e.getHours()),Bl(e.getMinutes()),Bl(e.getSeconds()),"_",String(t%1e3).padStart(3,"0")].join(""),s="雨林",r=n.flight?"FPV":n.thermal?"热成像_"+n.mag.toFixed(1)+"x":n.mm+"mm",o="观鸟模拟器_"+s+"_"+i+"_"+r+"_"+n.width+"x"+n.height+".jpg",a=String(t)+"-"+I4();return Object.assign(n,{when:t,id:a,title:s,file:o}),n}function Sv(n,t){let e={...n,body:t},i={...e};return delete i.body,e.bytes=new TextEncoder().encode(JSON.stringify(i)).length+t.byteLength,e}function Tv(n,t){let e=new Uint8Array(t.body),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));localStorage.setItem(n+t.id,JSON.stringify({...t,body:btoa(i)}))}function Ol(n,t,e,i){return new Promise((s,r)=>{let o=n.transaction(t,e),a=c=>o.objectStore(c),l;o.oncomplete=()=>s(l?.()),o.onerror=o.onabort=()=>r(o.error||Error("storage error")),l=i(a)})}function L4(n){return new Promise((t,e)=>{let i=indexedDB.open(n,1),s=!1,r=()=>{s=!0,clearTimeout(o),e(Error("unavailable"))},o=setTimeout(r,4e3);i.onupgradeneeded=()=>{let a=i.result;a.objectStoreNames.contains("catalogue")||a.createObjectStore("catalogue",{keyPath:"id"}),a.objectStoreNames.contains("exposures")||a.createObjectStore("exposures")},i.onsuccess=()=>{if(clearTimeout(o),s){i.result.close();return}t(i.result)},i.onblocked=i.onerror=r})}var Ku=class{constructor(t=!1){this.dbName="buboware.birds."+window.fieldAccount,this.prefix=this.dbName+".v1.",this.pending=new Map,this.inflight=new Map,this.volatile=new Map,this.total=0,this.local=[],this.backend="",this.ready=this.init(),t||addEventListener("pagehide",()=>{for(let e of this.inflight.values())try{let i=Fd(new Uint8Array(e.body),{level:3});Tv(this.prefix,Sv(e,i.buffer.slice(i.byteOffset,i.byteOffset+i.length)))}catch{}})}async init(){try{this.db=await L4(this.dbName),this.db.onversionchange=()=>{this.db.close(),this.db=null},this.total=await Ol(this.db,["catalogue"],"readonly",t=>{let e=t("catalogue").count();return()=>e.result})}catch{this.db=null}try{let t=window.localStorage,e=this.prefix;if(this.local=Object.keys(t).filter(i=>i.startsWith(e)).map(i=>i.slice(e.length)),this.hasLocal=!0,this.db&&this.local.length){let i=await Ol(this.db,["catalogue"],"readonly",s=>{let r=this.local.map(o=>s("catalogue").getKey(o));return()=>new Set(r.map(o=>o.result).filter(Boolean))}).catch(()=>new Set);this.local=this.local.filter(s=>!i.has(s));for(let s of i)try{t.removeItem(e+s)}catch{}}this.total+=this.local.length}catch{this.hasLocal=!1}}enqueue(t){this.inflight.set(t.id,t);let e=new Promise(i=>setTimeout(i,0)).then(async()=>{let i=await P4(t.body),s=Sv(t,i),r=await this.put(s);return{shot:s,backend:r}}).finally(()=>{this.pending.delete(t.id),this.inflight.delete(t.id)});return this.pending.set(t.id,e),e}async flush(){await Promise.allSettled([...this.pending.values()])}async put(t){await this.ready;let{body:e,...i}=t;if(this.db)try{return await Ol(this.db,["catalogue","exposures"],"readwrite",s=>{s("exposures").add(e,i.id),s("catalogue").add(i)}),this.total++,this.backend="indexedDB"}catch{}if(this.hasLocal)try{return Tv(this.prefix,t),this.local.push(t.id),this.total++,this.backend="localStorage"}catch{}return this.volatile.set(t.id,t),this.total++,this.backend="memory"}async ids(){await this.ready,await this.flush();let t=[];this.db&&(t=await Ol(this.db,["catalogue"],"readonly",i=>{let s=i("catalogue").getAllKeys();return()=>s.result}));let e=[...new Set([...t,...this.local,...this.volatile.keys()])].sort().reverse();return this.total=e.length,e}async get(t){if(this.volatile.has(t))return this.volatile.get(t);if(this.local.includes(t)){let i=JSON.parse(localStorage.getItem(this.prefix+t));return i.body=Uint8Array.from(atob(i.body),s=>s.charCodeAt(0)).buffer,i}if(!this.db)throw Error("unavailable");let e=await Ol(this.db,["catalogue","exposures"],"readonly",i=>{let s=i("catalogue").get(t),r=i("exposures").get(t);return()=>({...s.result,body:r.result})});if(!(e.body instanceof ArrayBuffer))throw Error("missing");return e}};var{sin:va,cos:Ev,asin:k4,min:z4,sqrt:D4}=Math,U4=[56,58,27,-68,-70,0,78],F4=[46,47,16,-47,-58,2,66],N4=[63,66,93,114,128,136,146],B4=j(0,1,0),O4=j(1,0,0),V4=[.143,.097,.04],qp=(n,t,e)=>new _e().setFromEuler(new Qe(n,t,e,"YXZ"));function G4(n,t){let e=t+n.mesh.phase,i=n.dip,s=n.mesh.scale,r=va(e*3.59+.213*va(e*1.649)),o=e%6.821,a=(w,A,T,S)=>H(w,A,o)*H(S,T,o),l=a(.36,.737,1.824,2.163)-.873*a(3.512,3.857,4.467,5.069),c=H(-.19,.647,va(e*.817)+l*.841)*(1-i),h=(.421*va(e*.979)+.447*l)*(1-i)*(1-n.carry*.899)-n.bank*.17,u=(.134*l+.037*Ev(e*1.776))*(1-i)-.518*n.bank,f=.013*r+.092*i-.07*n.flare,d=j(0,5.469,-.53),p=new _e().setFromAxisAngle(O4,f),v=j(0,5.018,1.235).sub(d).applyQuaternion(p).add(d);v.y+=.033*r-.183*i+n.strideMood;let g=v.y,m=0;for(let w=0;w<7;w++){let T=At(At(U4[w],F4[w],c),N4[w],i)*ni+.021*va(e*3.229-w*.261)*(1-i);p.multiply(qp(T-m,(V4[6-w]||0)*h*(1-i),0)),v.addScaledVector(B4.clone().applyQuaternion(p),.816),g+=.816*Ev(T+f),m=T}let _=.099*va(e*1.874)+.112-.436*n.carry;if(i>.001){let w=(Nt(n.center.z)-n.center.y-.017)/s;_=At(_,k4(dt((g-w)/4.749,-.92,.996))+.041,H(0,.925,i))}let y=qp(_,h,u),x=qp(n.pitch,n.yaw,n.bank);return v.add(j(0,.23,.406).applyQuaternion(y)).multiplyScalar(s).applyQuaternion(x).add(n.center),{center:v,orientation:x.multiply(y),scale:s}}function Cv(n,t,e){if(n.featured||n.optics>=2||t.focus>0||n.thermal||n.flight)return 0;let{aim:i,frame:s}=t,r=1/0;for(let o of e){if(!o.active||o.species!=="heron"||o.open!==0)continue;let{center:a,orientation:l,scale:c}=G4(o,t.t),h=j(2*i.x-1,2*i.y-1,.5).unproject(s).sub(s.position).normalize(),u=j(1.096,.959,1.81).multiplyScalar(c),f=l.invert(),d=s.position.clone().sub(a).applyQuaternion(f).divide(u),p=h.applyQuaternion(f).divide(u),v=p.lengthSq(),g=d.dot(p),m=d.lengthSq()-1,_=g*g-v*m;if(g>=0||_<0)continue;let y=(-g-D4(_))/v;y>s.near&&y<s.far&&(r=z4(r,y))}return Number.isFinite(r)?r:0}var{abs:Rv,floor:Pv}=Math,H4=()=>new Promise(n=>requestAnimationFrame(n));function Qu(n,t){for(let e=0;e<n.length;e++)n[e].copy(t[e])}function Iv(n){n.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),n.removeFromParent()}function W4(n){let{world:t,scene:e,owl:i,post:s,wild:r,renderer:o}=n,a=e.children.slice(),l=n.land.centralObjects.map(P=>P.visible),c=t.center.clone(),h=t.geology,{x:u,z:f,rev:d,hq:p}=h,v=[],g=s.u;for(let P of["tTime","infrared","optic","printQuality","density","focus","archivePlane","aimPoint","eye","viewProj","factor","crop","draft","rasterHeight","mirrorCut","occupants","trails","trailCount","waders"]){let U=g[P],k=U.value;if(Array.isArray(k)){let z=k.map(B=>B.clone());v.push(()=>Qu(k,z))}else if(typeof k=="number")v.push(()=>{U.value=k});else{let z=k.clone();v.push(()=>k.copy(z))}}let m=i.plumes,_=m.u.loft.value.clone(),y=m.u.slip.value.clone(),x=m.t,w=i.root,A=w.position.clone(),T=w.quaternion.clone(),S=w.visible,b=i.lod,M=i.shadow.width;return()=>{o.setRenderTarget(null),s.scene=e,n.setSun();for(let P of v)P();for(let P of n.fixed)P.parent!==e&&e.add(P);e.children.splice(0,e.children.length,...a),n.land.centralObjects.forEach((P,U)=>P.visible=l[U]),h.rev=null,h.sync(t.rocks,u,f,d,p,!!t.aerial),m.u.loft.value.copy(_),m.u.slip.value.copy(y),m.t=x,w.visible=S,w.position.copy(A),w.quaternion.copy(T),i.shadow.setSize(M,M),i.u.texel.value=1/M,i.lod=b,r.main&&i.pose(x,r.main.aim,r.main),i.exact=!1,t.shadow(c.x,c.z),r.main&&i.shadowPass(o,e)}}var tf=class{constructor(t){this.l=t,this.stock=new Map}clear(t){for(let[e,i]of this.stock)if(!t?.has(e)){for(let s of i.meshes)s.removeFromParent(),s.geometry.dispose();this.stock.delete(e)}}async build(t,e,i,s,r){let{land:o,air:a,grass:l}=this.l,c=s?a:o.far,{x:h,z:u}=i.frame.position,f=performance.now(),d=async()=>{if(performance.now()-f>18&&(await H4(),f=performance.now()),r())throw Error("cancel")},p=new Set;for(let[_,y]of i.chunks)p.add("C"+_+"/"+y);for(let[_,y,x]of i.tiles)p.add((s?"A":"F")+_+"/"+y+"/"+x);for(let[_,y,x]of i.grass)p.add("G"+(s?"A":"F")+_+","+y+","+x);this.clear(p);for(let _ of o.centralObjects)_.visible=s?_===e.fork||_.name.startsWith("Streamside "):!!i.home;let v=s?83:56;if(Rv(h)<v&&Rv(u)<v&&e.rocks.push(...o.base.rocks),s){let _=Pv(h/12),y=Pv(u/12);for(let x=_-4;x<=_+4;x++)for(let w=y-4;w<=y+4;w++)x>=-2&&x<2&&w>=-2&&w<2||e.geology.region(e.rocks,x,w)}for(let[_,y]of i.chunks.sort((x,w)=>x[0]-w[0]||x[1]-w[1])){let x=_+"/"+y,w="C"+x,A=o.chunks.get(x),T=A||this.stock.get(w);T||(T=e.patch(_,y,zi(_,y)),this.stock.set(w,T));for(let S of T.meshes){let b=A?S.clone(!1):S;b.visible=!0,t.add(b)}e.rocks.push(...T.rocks),await d()}let g=this.tb=new Ks(t,e.uniforms,o.base,!s);g.trees.visible=!0,g.active=!0,g.covered=()=>!1;for(let[_,y,x]of i.tiles){let w=_+"/"+y,A=(s?"A":"F")+w+"/"+x,T=c.blocks.get(w),S=T?.lod===x?T.object.clone(!1):this.stock.get(A)?.meshes[0];S||(g.wanted.set(w,x),g.accept(vu(_,y,x,g.base,!s)),S=g.blocks.get(w).object,g.blocks.delete(w),this.stock.set(A,{meshes:[S]})),S.material=g.mat,S.visible=!0,g.trees.add(S),await d()}let m=this.field=new Ho(t,e);m.air=s,m.mats.forEach((_,y)=>_.uniforms.fieldRange.value=i.ranges[y]);for(let[_,y,x]of i.grass){let w=(s?"A":"F")+_+","+y+","+x,A="G"+w,T=l.cells.get(w)?.clone(!1)||this.stock.get(A)?.meshes[0];T||(T=m.build(_,y,x),T&&this.stock.set(A,{meshes:[T]})),T&&(T.material=m.mats[x],t.add(T)),await d()}}release(t){let{fauna:e,river:i,tb:s,field:r}=this;if(e){for(let o of[...e.birds,...e.wet.list])o.isOwl||o.mesh.dispose(t),o.fish&&Iv(o.fish);for(e.wet.beads?.dispose();e.mice.animals.length;)e.mice.discard(e.mice.animals.at(-1))}if(i){i.target.dispose();for(let o of[i.water,i.spray,i.falls.drops,i.falls.ribbons])Iv(o)}for(let o of this.stock.values())for(let a of o.meshes)a.removeFromParent();for(let o of r?.mats||[])o.dispose();s?.dispose(),s?.mat.dispose(),this.fauna=this.river=this.tb=this.field=null,t.clear()}async render(t,e="cover",i=()=>!1,s=null){let r=this.l,{renderer:o,world:a,post:l,owl:c}=r,h=e==="sensor",u=e==="thumb",f=Mv(r,t),{frame:d,focus:p,t:v}=f,g={...a,rocks:[],aerial:!!t.flight},m=new on,_=l.u,y=t.width<t.height,x=u?320:1440,w=y?x*9/16:x,A=y?x:x*9/16,T=new Eu,S=W4(r),b;r.rendering=!0;try{for(let N of r.fixed)m.add(N);l.scene=m,r.setSun(t.sun),_.infrared.value=t.thermal?1:0,_.tTime.value=v,_.aimPoint.value.copy(f.aim),_.optic.value=f.optic,_.density.value=f.density,_.factor.value=1,_.printQuality.value=u?0:1,_.crop.value.set(0,0,1,1),_.draft.value.copy(f.draft),_.trailCount.value=f.trailCount;for(let N in f.env)Qu(_[N].value,f.env[N]);if(await this.build(m,g,f,t.flight,i),i())throw Error("cancel");let M=this.river=new Wo(m,g,f.river,t.riverX??Math.round(d.position.x/18)*18);M.active=M.water.visible=!!f.water,M.spray.visible=!!f.spray,M.air=t.flight,M.falls.visible(!!f.water),Qu(M.rings,f.rings),Qu(M.u.swimmers.value,f.swimmers);let P=this.fauna=new pa(m,g,c,t.seed);c.exact=!0,f.populate(P),_.archivePlane.value=Cv(t,f,P.wet.list);let U=h?t.height*2:A,k=d.position.x,z=d.position.z;g.geology.sync(g.rocks,k,z,Symbol(),!u),P.prepare(d,U,v,!u),t.people?.length&&(b=ag(m,g,t,d,U,v)),g.shadow(k,z,m);let B=h?3072:c.shadow.width;if(c.shadow.setSize(B,B),c.u.texel.value=1/B,P.main&&c.shadowPass(o,m),P.shadeEagle(o,e),!u&&!t.thermal&&T.expose(o,P,U,h),i())throw Error("cancel");let C=h?y?2560:1692:Math.min(A,720);M.target.setSize(Math.round(C*d.aspect),C),M.prev.y=1e4,_.rasterHeight.value=C,M.reflect(o,m,d,P.main?.center||c.root.position,!!P.main?.open,!1),o.setSize(w,A,!1),l.size(w,A,1),l.draw(d,p);let I=P.visible(d,l).filter(N=>N.pixels>=.017*A).map(N=>N.name),L=[...new Set(I)].join("与")||"雨林";if(t.featured||(t.title=L),t.file=t.file.replace(/^观鸟模拟器_.*?_(?=\d{8}_)/,"观鸟模拟器_"+L+"_"),h){let N=p>0?p:Math.min(72,Math.max(.09,l.readDepth(f.aim.x,f.aim.y,!0)));return await s(d,N)}return o.domElement.toDataURL("image/jpeg",u?.8:.938)}finally{try{b?.(),T.dispose(),S()}finally{this.release(m),r.rendering=!1}}}};var ef=class{constructor(t,e,i){let s={depthBuffer:!1,minFilter:Ke,magFilter:Ke,generateMipmaps:!1};this.sensor=new He(2*t+i*2,2*e+i*2,s),this.out=new He(t,e,s),this.eye=new Ci(-1,1,1,-1,0,1),this.quad=new ie(new di(2,2),new Jt({depthTest:!1,depthWrite:!1,uniforms:{inputSensor:{value:this.sensor.texture},guard:{value:i}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
       uniform sampler2D inputSensor;
       uniform int guard;
       vec3 linearSample(ivec2 p){
         vec3 a=texelFetch(inputSensor,p,0).rgb;
         return mix(a/12.92,pow((a+.055)/1.055,vec3(2.4)),step(vec3(.04045),a));
       }
       void main(){
         ivec2 p=ivec2(gl_FragCoord.xy)*2+ivec2(guard);
         vec3 c=.25*(linearSample(p)+linearSample(p+ivec2(1,0))
                    +linearSample(p+ivec2(0,1))+linearSample(p+ivec2(1,1)));
         vec3 rgb=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));
         gl_FragColor=vec4(rgb,1.);
       }`})),this.quad.frustumCulled=!1}read(t,e){t.setRenderTarget(this.out),t.render(this.quad,this.eye),t.readRenderTargetPixels(this.out,0,0,this.out.width,this.out.height,e)}dispose(){this.quad.geometry.dispose(),this.quad.material.dispose(),this.sensor.dispose(),this.out.dispose()}};var ri=n=>document.getElementById(n),Xp=()=>new Promise(n=>requestAnimationFrame(n)),Yp=class{constructor(){this.src="static/strips.js",this.worker=new Worker(this.src),this.blocks=[],this.pending=null,this.worker.onmessage=t=>{let e=t.data;e.kind==="chunk"&&this.blocks.push(e.raw),e.kind==="done"&&(this.recycled=new Uint8Array(e.raw),this.resolve?.(),this.pending=null),e.kind==="error"&&this.fail(new Error(e.text))},this.worker.onerror=t=>this.fail(new Error(t.message||"JPEG encoding failed"))}fail(t){this.error=t,this.resolve?.(),this.pending=null}async ready(){if(this.pending&&await this.pending,this.error)throw this.error}send(t,e,i,s,r,o,a){this.pending=new Promise(l=>this.resolve=l),this.worker.postMessage({raw:t.buffer,width:e,height:i,fullHeight:s,index:r,first:o,last:a},[t.buffer])}drop(){this.worker.terminate(),this.blocks=[]}},nf=class{constructor(t){Object.assign(this,t),this.open=!1,this.busy=!1,this.abort=!1,this.mm=135,this.goal=135,this.aim=new Yt(.5,.5),this.afTime=0,this.meters=0,this.photo=null,this.frameW=7680,this.frameH=4320,this.rotated=!1,this.archive=new Ku,this.room=new tf(this),this.got=new Set,this.stills=0,this.frozen=null,ri("mm").oninput=e=>this.set(+e.target.value),ri("plus").onclick=()=>this.set(this.goal+(this.goal<70?10:35)),ri("minus").onclick=()=>this.set(this.goal-(this.goal<70?10:35)),ri("cancel").onclick=()=>this.cancel(),ri("snap").onclick=()=>this.fire()}toggle(t=!this.open){this.busy||this.open===t||(this.stop(),this.clear(),this.open=t,this.afTime=0,document.body.classList.remove("clear"),document.body.classList.toggle("camera",t),this.focus(.5,.5),this.resize(),this.notify(),ri("toast").replaceChildren(),t&&(this.mm=this.goal),this.stream.prev.y=1e3)}set(t){this.goal=dt(t<50?Math.round(t):Math.round(t/5)*5,17,800),ri("mm").value=this.goal}wheel(t){this.set(this.goal*Math.exp(-dt(t,-154,154)*.00131)+Math.sign(-t)*1.997)}focus(t,e){this.aim.set(dt(t,.015,.985),dt(1-e,.015,.985)),this.afTime=0,this.post.u.aimPoint.value.copy(this.aim);let i=ri("cross");i.style.left=this.aim.x*100+"%",i.style.top=100-100*this.aim.y+"%",i.classList.remove("sharp")}aspect(){return this.rotated=innerWidth<=590&&innerHeight>innerWidth,this.frameW=this.rotated?4320:7680,this.frameH=this.rotated?7680:4320,ri("sensor").textContent=this.rotated?"8K · 4320 × 7680":"8K · 7680 × 4320",this.open?this.frameW/this.frameH:innerWidth/innerHeight}apply(t,e){let i=this.post.u;if(!this.open){i.optic.value=0;return}this.mm=ee(this.mm,this.goal,17.1,e);let s=Math.round(this.mm)+" mm";ri("focal").textContent!==s&&(ri("focal").textContent=s),i.optic.value=this.mm,t.fov=2*Math.atan((this.rotated?36:20.25)/2/this.mm)/ni,t.near=.038,this.afTime-=e}measure(){!this.open||this.afTime>0||(this.afTime=.34,this.meters=this.post.readDepth(this.aim.x,this.aim.y,!0),ri("focusMeters").textContent=this.meters>51?"∞":this.meters.toFixed(2)+" m",ri("cross").classList.toggle("sharp",this.meters<49))}enter(t){return this.busy?(t.code==="Escape"&&this.cancel(),!0):this.open?t.code==="Escape"?(this.toggle(!1),!0):["Space","Enter","NumpadEnter"].includes(t.code)?(t.preventDefault(),t.repeat||this.fire(),!0):["Equal","NumpadAdd","BracketRight"].includes(t.code)?(this.set(this.goal+15),!0):["Minus","NumpadSubtract","BracketLeft"].includes(t.code)?(this.set(this.goal-15),!0):t.code==="KeyX"?(this.focus(.5,.5),!0):!1:!1}cancel(){this.abort=!0,this.encoder?.fail(new Error("cancel"))}status(t,e=ot("渲染 8K 原片")){ri("bar").value=dt(t),ri("status").textContent=e+"　"+Math.floor(100*t)+"%",this.progress=t}async tiles(t,e,i,s,r){let{renderer:o,post:a}=this,l=144,c=s<r||innerWidth<650?480:960,h=480,u=c*2+l*2,f=h*2+l*2,d=r/h,p=s/c,v=new ef(c,h,l),g=new Uint8Array(c*h*4),m=new Uint8Array(s*h*4);try{a.size(u,f,2),a.u.factor.value=2.73;let _=0;for(let x=0;x<d;x++){for(let A=0;A<p;A++){if(this.abort)throw new Error("cancel");let T=A*c,S=x*h;t.setViewOffset(s*2,r*2,T*2-l,S*2-l,u,f),a.u.crop.value.set((T*2-l)/(2*s),1-(2*(S+h)+l)/(r*2),u/(s*2),f/(r*2)),a.draw(t,e,v.sensor),v.read(o,g);for(let b=0;b<h;b++){let M=(h-1-b)*c*4;m.set(g.subarray(M,M+c*4),(b*s+T)*4)}(performance.now()-_>60||A===p-1)&&(this.status(.014+.932*((x*p+A+1)/(d*p))),await Xp(),_=performance.now())}if(await i.ready(),this.abort)throw new Error("cancel");let w=i.recycled;i.recycled=null,i.send(m,s,h,r,x,x===0,x===d-1),x<d-1&&(m=w||new Uint8Array(s*h*4))}this.status(.96,ot("写入 JPEG")),await i.ready();let y=new Blob(i.blocks,{type:"image/jpeg"});if(y.size<1e4)throw new Error(ot("空照片"));return y}finally{o.setRenderTarget(null),t.clearViewOffset(),v.dispose()}}flash(t,e=1150){let i=ri("shotFlag");i.textContent=t,clearTimeout(this.flagTimer),i.classList.add("lit"),this.flagTimer=setTimeout(()=>i.classList.remove("lit"),e)}fire(t=!1,e=!1){if(this.busy||this.rendering||this.gallery?.active||!window.ready||!t&&!e&&(!this.open||!Number.isFinite(this.cam.fov)||this.cam.fov>94||Math.abs(this.cam.fov-2*Math.atan((this.rotated?36:20.25)/2/this.mm)/ni)>.1)||t&&!this.world.aerial||e&&this.world.uniforms.infrared.value<.5)return!1;let i=performance.now();this.error=null;try{let s=this.cam;if(t||e){s=s.clone();let c=this.frameW/this.frameH,h=Math.tan(s.fov*ni*.5)*Math.max(1,s.aspect/c);s.aspect=c,s.fov=2*Math.atan(h)/ni}let r=wv(this,s,t?6.5:e?3.28:-1,t);r.thermal=e,e&&(r.mag=this.heatMag(),r.mm=0);let o=Av(r);this.frozen=o.tick/1e6;let a=this.photo={id:o.id,file:o.file,width:o.width,height:o.height,tick:o.tick,flight:t,thermal:e,mm:o.mm,storage:"pending"};this.stills++,this.pending=this.archive.enqueue(o).then(({shot:c,backend:h})=>(a.bytes=c.bytes,a.storage=h,this.photo===a&&(this.lastShot=c),this.gallery?.update(),h==="memory"&&this.storageWarning?.(o.id,!1),c)).catch(c=>(this.error=String(c),a.storage="failed",this.storageWarning?.(o.id,!0),null)),a.elapsed=(performance.now()-i)/1e3;let l=document.body.classList.contains("handheld")?ot("已存入相册"):ot("已拍摄　·　B 查看或发布");return t||e?this.flash(l):(this.sound.burst(2011,.21,.092,0,376),this.sound.burst(867,.164,.081,.083,266),this.show(l,1800),ri("snap").animate?.([{opacity:.24,transform:"scale(.87)"},{opacity:1,transform:"scale(1)"}],{duration:210})),!0}catch(s){return this.error=String(s),console.error(s),this.flash(ot("本次拍摄未保存，请重试"),3400),!1}}async exportShot(t=this.lastShot,e=""){if(this.busy||this.rendering||!t)return!1;this.busy=!0,this.pauseTiles?.(!0),this.abort=!1,this.error=null,this.clear(),this.stop();let i=performance.now(),s=!1;try{this.status(0,ot("重建快门现场")),ri("proof").hidden=!e,e&&(ri("proof").src=e),document.body.classList.add("busy"),ri("shutterProgress").classList.add("active"),await Xp(),await Xp(),await window.requireFull?.(()=>this.abort,l=>this.status(l,ot("载入高清模型")));let r=await this.room.render(t,"sensor",()=>this.abort,(l,c)=>(this.encoder=new Yp,this.tiles(l,c,this.encoder,t.width,t.height)));if(this.abort)throw Error("cancel");let o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=Qp(t.file),document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),3e4),this.exported={file:t.file,id:t.id,bytes:r.size,elapsed:(performance.now()-i)/1e3},this.status(1,ot("原片就绪")),s=!0}catch(r){this.abort||(console.error(r),this.error=String(r))}finally{this.encoder?.drop(),this.encoder=null,document.body.classList.remove("busy"),ri("shutterProgress").classList.remove("active"),ri("proof").removeAttribute("src"),this.gallery?.active||this.room.clear(),this.busy=!1,this.pauseTiles?.(!1),this.resetTime(),this.resize(),this.afTime=0}return s}};var Wt=n=>document.getElementById(n),to=n=>String(n).padStart(2,"0"),Lv=()=>new Promise(n=>requestAnimationFrame(n)),ar=4,kv=()=>ot("仅保存在本机浏览器。选择「发布作品」后，其他人才能在排行榜看到这张照片。");function jp(n){let t=new Date(n.when||0),e=to(t.getMonth()+1),i=to(t.getDate());return{format:n.flight?ot("FPV 穿越机"):n.thermal?`${ot("热成像")} `+n.mag.toFixed(1)+"×":(n.mm<35?`${ot("广角")} `:n.mm<70?`${ot("标准")} `:`${ot("长焦")} `)+n.mm+" mm",date:En()?t.toLocaleDateString(Vl(),{year:"numeric",month:"short",day:"numeric"}):t.getFullYear()+"."+e+"."+i,time:to(t.getHours())+":"+to(t.getMinutes())+":"+to(t.getSeconds())}}var sf=class extends Map{set(t,e){for(;this.size>=8;)this.delete(this.keys().next().value);return super.set(t,e)}},rf=class{constructor(t,e){this.l=t,this.freeze=e,t.gallery=this,this.active=this.closing=this.exporting=!1,this.serial=0,this.job=Promise.resolve(),this.panel=Wt("gallery"),this.home=document.body.classList.contains("homeLibrary"),this.home&&(Wt("returnLive").title=Wt("returnLive").ariaLabel=ot("返回首页"),Wt("returnLive").innerHTML=`<svg viewBox="0 0 24 24"><path d="m10 5-7 7 7 7M3 12h17"/></svg>${ot("返回首页")}`),this.proofs=new sf,this.thumbs=new sf,this.names=new Map;for(let s of["openAlbum","holdAlbum","resave","heatAlbum"])Wt(s).onclick=()=>this.open();Wt("returnLive").onclick=()=>this.close(),Wt("newer").onclick=()=>this.select(this.pos-1),Wt("older").onclick=()=>this.select(this.pos+1),Wt("prevSheet").onclick=()=>this.select(this.offset-ar),Wt("nextSheet").onclick=()=>this.select(this.offset+ar),Wt("export8").onclick=()=>this.save(),Wt("publish").onclick=()=>this.publish(),addEventListener("message",s=>{s.source!==window.parent||s.origin!==location.origin||!this.current||s.data?.shot!==this.current.id||s.data.type==="field:posted"&&(this.published=s.data.id,Wt("publish").textContent=this.published?ot("查看作品"):ot("发布作品"))});let i=()=>{if(this.proofs.clear(),this.thumbs.clear(),this.active&&!this.closing&&!this.exporting&&this.pos>=0){let s=this.pos;this.pos=-1,this.select(s)}};addEventListener("field:detail",i),addEventListener("field:limited",()=>{this.active&&!this.exporting&&(Wt("albumTip").textContent=ot("高清素材暂时无法载入，快门记录已保留。联网后可重试。"),this.availability())}),addEventListener("online",()=>this.availability()),addEventListener("offline",()=>this.availability()),window.preparePublication=async(s,r)=>{let o=()=>!this.active||this.closing||r();if(await window.requireFull?.(o,()=>{}),await this.job,o()||this.current?.id!==s||this.loading||Wt("print").hidden)throw Error(ot("照片状态已改变"));return{jpeg:Wt("print").src,subject:this.current.title.slice(0,100)}},t.archive.ready.then(()=>this.update())}update(){let t=this.l.archive.total;Wt("shotCount").textContent=Gl(t,"张"),Wt("total").textContent=Wt("scopeCount").textContent=Gl(t,"张"),Wt("openAlbum").title=`${ot("B · 查看我的相册，已收录")} `+Gl(t,"张"),Wt("resave").querySelector("span").textContent=ot("相册")+(t?"  "+t:"")}key(t){if(t.code==="KeyB")return t.preventDefault(),t.repeat||(this.active?this.close():this.open()),!0;if(!this.active)return!1;if(t.code==="Tab"){let e=[...this.panel.querySelectorAll("button:not(:disabled)")].filter(s=>s.offsetWidth),i=e.indexOf(document.activeElement);return t.preventDefault(),e[(i+(t.shiftKey?-1:1)+e.length)%e.length]?.focus(),!0}return(t.code==="Space"||t.code==="Enter")&&t.target.closest?.("button")&&this.panel.contains(t.target)?!0:(t.preventDefault(),t.code==="Escape"?(this.close(),!0):(!t.repeat&&this.ids?.length&&((t.code==="ArrowLeft"||t.code==="ArrowUp")&&this.select(this.pos-1),(t.code==="ArrowRight"||t.code==="ArrowDown")&&this.select(this.pos+1)),!0))}async open(){if(this.active||this.l.busy||this.closing||!this.freeze.ready()||(this.alreadyPaused=this.freeze.active,this.alreadyPaused||this.freeze.freeze(),!this.freeze.active))return;this.active=!0,this.ids=[],this.current=null,this.fill=null,this.pos=-1,this.loading=!1;let t=++this.serial;this.panel.hidden=!1,document.body.classList.add("viewing"),Wt("blankPage").hidden=Wt("albumGrid").hidden=!0,Wt("albumTip").textContent=ot("正在打开相册…"),Wt("returnLive").focus({preventScroll:!0});try{let e=await this.l.archive.ids();if(t!==this.serial)return;this.ids=e,this.update(),Wt("blankPage").hidden=!!e.length,Wt("albumGrid").hidden=!e.length,Wt("albumTip").textContent=e.length?kv():"",e.length&&this.select(0)}catch{t===this.serial&&(Wt("albumTip").textContent=ot("未能读取相册，请检查浏览器是否允许本地存储。"))}}async close(){if(!(!this.active||this.closing||this.l.busy||this.exporting)){if(this.home){window.fieldExit();return}this.closing=!0,++this.serial,await this.job,this.l.room.clear(),this.fill=null,this.thumbs.clear(),this.proofs.clear(),this.names.clear(),this.current=null,this.ids=[],this.panel.hidden=!0,this.active=!1,this.closing=!1,this.update(),document.body.classList.remove("viewing"),Wt("negatives").replaceChildren(),Wt("print").removeAttribute("src"),this.alreadyPaused||this.freeze.resume(),this.l.resize(),this.l.resetTime()}}select(t){if(!this.active||this.closing||this.l.busy||this.exporting||t<0||t>=this.ids.length||t===this.pos)return;this.pos=t,this.offset=Math.floor(t/ar)*ar,this.current=null;let e=++this.serial;this.loading=!0;let i=()=>e!==this.serial,s=this.offset,r=this.ids.slice(s,s+ar);Wt("newer").disabled=t===0,Wt("older").disabled=t+1>=this.ids.length,Wt("prevSheet").disabled=!s,Wt("nextSheet").disabled=s+ar>=this.ids.length,Wt("pageNo").textContent=to(1+s/ar)+"   /   "+to(Math.ceil(this.ids.length/ar)),this.published=null,Wt("publish").hidden=!1,Wt("publish").disabled=!0,Wt("publish").textContent=ot("发布作品"),Wt("export8").disabled=!0,Wt("print").hidden=!0,Wt("develop").hidden=!1,Wt("develop").lastElementChild.textContent=ot("正在显影"),Wt("exif").textContent=Wt("imageName").textContent="",Wt("negatives").replaceChildren();let o=r.map((a,l)=>{let c=document.createElement("button");c.className="negative",c.setAttribute("aria-pressed",String(t===s+l)),c.innerHTML='<div class="negativeFrame"><img alt="" hidden></div><span><b></b><small></small></span>',c.onclick=()=>this.select(s+l),Wt("negatives").appendChild(c);let h=this.thumbs.get(a)||this.proofs.get(a);if(h){let u=c.querySelector("img");u.src=h,u.hidden=!1}return c});this.job=this.job.then(async()=>{if(i())return;let a=await Promise.all(r.map(p=>this.l.archive.get(p).catch(()=>null)));if(i())return;a.forEach((p,v)=>{let g=o[v];if(!p){g.querySelector("b").textContent=ot("记录不可用");return}let{date:m,time:_,format:y}=jp(p);p.title=this.names.get(p.id)||p.title;let x=cr(p.title),w=En()?", ":"，";g.querySelector("b").textContent=x,g.querySelector("small").textContent=y+`
`+_,g.setAttribute("aria-label",[x,y,_].join(w)),g.title=m+" "+_+" · "+x});let l=a[t-s];if(!l)throw Error("missing");this.current=l;let{format:c,date:h,time:u}=jp(l);if(Wt("imageName").textContent=cr(l.title),Wt("exif").textContent=[h+" "+u,c.replaceAll(" "," ")].join("  ·  "),Wt("albumTip").textContent=this.l.archive.volatile.has(l.id)?ot("浏览器无法写入。本张照片仅保留到关闭网页，请及时导出。"):kv(),await Lv(),i())return;let f=this.proofs.get(l.id);if(f||(f=await this.l.room.render(l,"cover",i)),i())return;this.names.set(l.id,l.title),Wt("imageName").textContent=cr(l.title),this.proofs.set(l.id,f),Wt("print").alt=cr(l.title),Wt("print").src=f,Wt("print").hidden=!1,Wt("develop").hidden=!0,this.loading=!1,Wt("export8").disabled=!1,window.singlePlayer&&(Wt("albumTip").textContent=this.l.archive.volatile.has(l.id)?ot("浏览器无法写入，请及时导出。"):ot("已存入本机相册。可以单独发布照片，探索仍保持离线。")),!!window.fieldQuality&&!window.fieldQuality.complete&&!this.l.archive.volatile.has(l.id)&&(Wt("albumTip").textContent=window.fieldQuality.error?ot("快门记录已保留，联网后可重试高清素材。"):ot("预览中，高清羽毛和林地材质载入后将自动更新。")),this.availability(),!parent.fieldDisconnected&&navigator.onLine&&fetch("/api/by-shot/"+encodeURIComponent(l.id)).then(p=>p.ok?p.json():null).then(p=>{p?.id&&!i()&&(this.published=p.id,this.availability())}).catch(()=>{}),this.fill=async p=>{for(let v=0;v<r.length;v++){if(p())return;if(!a[v])continue;let g=o[v].querySelector("img"),m=r[v],_=this.thumbs.get(m)||this.proofs.get(m);if(!_){if(await Lv(),p())return;try{_=await this.l.room.render(a[v],"thumb",p)}catch{continue}if(p())return;this.thumbs.set(m,_)}this.names.set(m,a[v].title);let y=a[v],x=cr(y.title),{format:w,time:A}=jp(y);o[v].querySelector("b").textContent=x,o[v].title=[x,w,A].join(En()?", ":"，"),o[v].setAttribute("aria-label",o[v].title),g.src=_,g.hidden=!1}},await this.fill(i)}).catch(a=>{i()||(this.loading=!1,console.error(a),Wt("develop").lastElementChild.textContent=ot("暂时无法还原这张照片"),Wt("albumTip").textContent=ot("请使用拍摄时的游戏版本重新打开。原记录仍保留在相册中。"))})}availability(){if(!this.active||!this.current||this.loading||this.exporting)return;let t=!!parent.fieldDisconnected||!navigator.onLine,e=Wt("publish");e.disabled=t,e.textContent=t?ot("联网后发布"):this.published?ot("查看作品"):ot("发布作品"),t&&(Wt("albumTip").textContent=ot("已保存快门记录。重新联网后，可从「我的相册」发布。"))}async publish(){let t=this.current;if(!navigator.onLine||parent.fieldDisconnected||!t||t.featured||this.loading||this.closing||this.exporting)return;if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}if(this.current!==t||!this.active)return;let e={type:"field:publish",account:window.fieldAccount,shot:t.id,id:this.published};this.published||Object.assign(e,{pending:!!window.fieldQuality&&!window.fieldQuality.complete,jpeg:Wt("print").src,subject:t.title.slice(0,100),mm:t.mm||0,sun:t.sun,lens:t.flight?"drone":t.thermal?"thermal":"camera"}),window.parent.postMessage(e,location.origin)}async save(){if(this.closing||this.l.busy||this.exporting||!this.current||this.loading)return;this.exporting=!0,this.serial++,Wt("export8").disabled=Wt("publish").disabled=!0,await this.job;let t=await this.l.exportShot(this.current,Wt("print").src);if(this.exporting=!1,Wt("export8").disabled=!1,this.availability(),window.fieldQuality?.complete&&!this.proofs.has(this.current.id)){let i=this.pos;this.pos=-1,this.select(i);return}let e=this.serial;this.fill&&(this.job=this.fill(()=>e!==this.serial)),Wt("albumTip").textContent=t?ot("已导出原图。"):this.l.abort?ot("已取消导出，照片仍在相册中。"):ot("导出失败，请重试。照片仍在相册中。")}};var zv=q4;function q4(n=window){let t=n.document;if(!n.fieldAccount||n.parent?.fieldDisconnected)return()=>{};let e=n.crypto.getRandomValues(new Uint8Array(12)),i=Array.from(e,p=>p.toString(16).padStart(2,"0")).join(""),s={"Content-Type":"application/json","X-Bird-Request":"1","X-Bird-User":n.fieldAccount},r=!1,o=!1,a=!1,l=!1,c=0,h;function u(p){if(!n.navigator.onLine)return;let v=JSON.stringify({tab:i,seq:++c,action:p});n.fetch("/api/playtime",{method:"POST",credentials:"same-origin",headers:s,body:v,keepalive:p==="stop"}).catch(()=>{})}function f(){let p=!a&&!o&&!r&&!t.hidden&&n.navigator.onLine;p!==l&&(l=p,n.clearInterval(h),p?(u("start"),h=n.setInterval(()=>u("pulse"),15e3)):u("stop"))}t.addEventListener("visibilitychange",f),n.addEventListener("online",f),n.addEventListener("offline",f),n.addEventListener("pagehide",()=>{o=!0,f()}),n.addEventListener("pageshow",()=>{o=!1,f()});let d=n.leaveWorld;return n.leaveWorld=()=>{a=!0,f(),d?.()},f(),p=>{r=p,f()}}var Dv={eye:"M1.7 12S5.1 4.8 12 4.8 22.3 12 22.3 12 18.9 19.2 12 19.2 1.7 12 1.7 12ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0",people:"M14.7 20c0-3.4-2.5-5.9-6.4-5.9S2 16.6 2 20M12.1 7.5a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 1 1 7.6 0M15.5 4.1a3.6 3.6 0 0 1 0 6.9M16.4 14.1c3 .5 5.6 2.3 5.6 5.9",heat:"M7 19a9 9 0 0 1-4-7c0-5 5-9 10-9s8 4 8 9-4 9-9 9m-3-5c-2-1-3-3-2-6a5 5 0 0 1 9-1c2 3 .7 7-2.3 8M13.2 12a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0",shuffle:"M3 6h3c4 0 7 12 11 12h4m-3-3 3 3-3 3M3 18h3c1.5 0 2.7-1.3 3.8-3m4.4-6C15 7.2 16 6 18 6h3m-3-3 3 3-3 3",arrow:"M4 12h16m-6-6 6 6-6 6",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",down:"m6 9 6 6 6-6",back:"M20 12H4m6 6-6-6 6-6",map:"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16",award:"M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H3v2c0 3 2 5 6 5m7-7h5v2c0 3-2 5-6 5m-3 2v4m-4 3h8m-6 0v-2h4v2",bell:"M19 10a7 7 0 0 0-14 0c0 4-2 6-2 7h18c0-1-2-3-2-7Zm-9 10c1 1.5 3 1.5 4 0M12 3V2",user:"M19.5 21c-.2-3.8-3.1-6.5-7.5-6.5s-7.3 2.7-7.5 6.5M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0",code:"M15 12a5.5 5.5 0 1 0-3-3L3 18v3h4v-3h3l5-6ZM17 7h.01",book:"M12 6v15C9 19 6 18 2 19V4c4-1 7 0 10 2Zm0 0c3-2 6-3 10-2v15c-4-1-7 0-10 2M6 8h2m-2 3h2",volume:"M3 9h4l5-4v14l-5-4H3V9Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2c-1.3 1-2 1.4-2 3M12 17h.01",info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"m6 6 12 12M18 6 6 18",check:"m4 12 5 5L20 6",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.4 1.4M20 4l-1.4 1.4M4 20l1.4-1.4M20 20l-1.4-1.4",morning:"M3 17h18M6 21h12M7 17a5 5 0 0 1 10 0m-5-9V2m-3 3 3-3 3 3M3 10l1.4 1.4M21 10l-1.4 1.4",sunset:"M2 17h20M6 21h12M7 17a5 5 0 0 1 10 0M12 2v6M9 5l3 3 3-3M3 10l1.4 1.4M21 10l-1.4 1.4",moon:"M20.9 14.2A9.4 9.4 0 0 1 9.7 3 9.4 9.4 0 1 0 20.9 14.2ZM17 2v6m-3-3h6",pin:"M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0",target:"M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-6 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM12 1v3m0 16v3M1 12h3m16 0h3",mountain:"m2 19 9-15 4 7 2-3 5 11H2ZM7.3 10.5l2.7 2 2.2-2 1.9 1.3",waves:"M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0",falls:"M2 4h5c4 0 4 3 4 5v6M2 8h3q2 0 2 3v4M21 4h-2q-4 0-4 4v7m4-1V9h2M2 19q2.5-3 5 0t5 0 5 0 5 0",stream:"M5 3c8-2 19 3 7 8-16 6-8 10 8 10M10 3c12 3-3 7-7 10m17-4c0 5-17 9 1 9",forest:"m10 2-6 8h2l-4 7h16l-4-7h2L10 2Zm0 15v5m6-17 5 7h-2l3 6h-3",leaf:"M20 3C15 6 3 4 4 14c0 4 4 6 7 6 8 0 10-10 9-17ZM2 22l13-12",feather:"M3 21 16 8M6 18l1-8 6-6a5 5 0 0 1 7 7l-3 3h-5l2 2-2 2H6Z",lens:"M2 8Q2 6 4 6h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8Zm14 5a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 9h.1",time:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",heart:"M12 21C7 16.8 2 13.4 2 8.8A5.5 5.5 0 0 1 12 5.5 5.5 5.5 0 0 1 22 8.8C22 13.4 17 16.8 12 21Z",comment:"M21.5 11.5c0 5-4 9-9.5 9-1.7 0-3.3-.3-4.8-1L2 21l1.5-5a8.7 8.7 0 0 1-1.1-4.5c0-5 4.1-9 9.6-9s9.5 4 9.5 9ZM8 10h8m-8 4h5",photos:"M6 3h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM1 8v10q0 3 3 3h12M5 15l5-5 4 4 2-2 4 4M16 7h.01",exit:"M10 3H5q-2 0-2 2v14q0 2 2 2h5m-1-9h12m-5-5 5 5-5 5",copy:"M8 10q0-2 2-2h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2Zm8-6q0-1-2-1H5q-2 0-2 2v9q0 2 2 2",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",send:"m3 10 18-7-7 18-3-8-8-3Zm8 3L21 3",sparkle:"m11 5 2.3 6.1L20 13l-6.7 2.1L11 22l-2-6.9L2 13l7-1.9L11 5Zm8-3v5m-2.5-2.5h5",hot:"M13 2c1 7-5 7-3 12-3-1-3-4-3-6-8 9 0 14 5 14 7 0 13-9 1-20Z",focus:"M3 8V3h5M3 16v5h5M21 8V3h-5m5 13v5h-5m0-9a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",keyboard:"M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 4h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M9 15h6",expand:"M9 3H3v6m12-6h6v6m0 6v6h-6M3 15v6h6",reset:"M4 5v6h6M4 11a8 8 0 1 1 2 7"};function Zp(n){return'<svg class="i i-'+n+'" aria-hidden="true" viewBox="0 0 24 24"><path d="'+(Dv[n]||Dv.feather)+'"/></svg>'}function Uv(n,t){let e=Array.from(n.querySelectorAll(":scope > [data-tab]")),i=document.createElement("span");i.className="segment-lens lg-surface",i.setAttribute("aria-hidden","true"),n.prepend(i),n.dataset.lgLayer="track";let s=!1,r,o=()=>e.find(f=>f.getAttribute("aria-pressed")==="true")||e[0];function a(f,d=!1){let p=r;r=f;let{cx:v,cy:g,width:m,height:_}=f;Object.assign(i.style,{width:m+"px",height:_+"px",transform:"translate3d("+(v-m/2)+"px,"+(g-_/2)+"px,0)"});let y=window.PrismJelly;y?.lensPose(n,i,{...f,baseWidth:m,baseHeight:_}),d&&p&&y?.spring({key:i,values:f,dragging:s},p)}function l(f=!1){let d=o(),p=d.offsetWidth,v=d.offsetHeight;!p||!v||s||a({cx:d.offsetLeft+p/2,cy:d.offsetTop+v/2,width:p,height:v},f)}function c(f,d=!1){let p=e.find(v=>v.dataset.tab===String(f));if(!(!p||p.disabled)){for(let v of e)v.setAttribute("aria-pressed",String(v===p));l(!0),d&&t(String(f))}}e.forEach((f,d)=>{f.onclick=()=>c(f.dataset.tab,!0),f.addEventListener("keydown",p=>{let v={Home:0,End:e.length-1,ArrowLeft:(d+e.length-1)%e.length,ArrowRight:(d+1)%e.length}[p.key];v!==void 0&&(p.preventDefault(),e[v].focus(),e[v].click())})}),window.PrismJelly?.bindLens(n,i,{buttons:()=>e,selected:o,read:()=>r&&{...r,baseWidth:r.width,baseHeight:r.height},begin:()=>{s=!0},move:f=>a(f),commit:f=>{s=!1,c(f.dataset.tab,!0)},cancel:()=>{s=!1,l(!0)}});let h=0,u=new ResizeObserver(()=>{h||(h=requestAnimationFrame(()=>{h=0,l()}))});u.observe(n);for(let f of e)u.observe(f);return l(),window.PrismFastOptics?.refresh(n),c}var of=class{constructor(t){Object.assign(this,t),this.active=this.review=!1,this.plate=document.getElementById("standby"),this.status=document.getElementById("holdTitle"),this.button=document.getElementById("takeStill"),this.lens.storageWarning=(e,i)=>{let s=i?ot("本次未能保存，请重试"):ot("仅本次有效，请在相册导出");this.active&&this.lens.photo?.id===e?this.status.textContent=s:this.lens.flash(s,5100),this.update()},document.getElementById("pause").onclick=()=>this.toggle(),document.getElementById("resume").onclick=()=>this.resume(),document.getElementById("flightHold").onclick=()=>this.toggle(),document.getElementById("flightShot").onclick=this.button.onclick=()=>this.shoot()}update(){let t=this.lens;window.health&&Object.assign(window.health,{paused:this.active,review:this.review,busy:t.busy,time:this.time(),lock:this.lock(),shots:t.stills,found:t.got.size,photo:t.photo?.file,error:t.error})}freeze(){this.active||this.lens.busy||!this.ready()||(this.captured=this.lock(),this.active=!0,this.notePause?.(!0),this.review=!1,this.sound.pause(!0),this.tiles(!0),this.stop(),this.release(),this.status.textContent=this.flying()?ot("飞行已暂停"):ot("已暂停"),this.button.hidden=!this.flying(),document.body.classList.add("paused"),this.plate.hidden=!1,this.update())}resume(t=!1){!this.active||this.lens.busy||(this.active=this.review=!1,this.notePause?.(!1),this.release(),this.plate.hidden=!0,document.body.classList.remove("paused"),this.sound.pause(!1),this.tiles(!1),this.reset(),!t&&this.captured&&matchMedia("(pointer:fine)").matches&&this.capture(),this.update())}toggle(){this.active?this.resume():this.freeze()}shoot(){let t=this.lens;if(!this.flying()||!this.ready()||t.busy)return;let e=t.fire(!0);this.active&&(this.status.textContent=e?ot("已拍摄 · 飞行暂停"):ot("本次未保存 · 飞行暂停")),this.update()}key(t){return["KeyP","Pause"].includes(t.code)?(t.preventDefault(),t.repeat||this.toggle(),!0):this.active?(t.code==="Tab"||t.code==="Enter"&&this.plate.contains(t.target)||(t.preventDefault(),t.repeat)||(t.code==="Space"&&this.flying()&&this.shoot(),["Escape","Enter","NumpadEnter"].includes(t.code)&&this.resume()),!0):!1}};var Sn=n=>document.getElementById(n);function Vv(){return navigator.maxTouchPoints>0&&(matchMedia("(pointer: coarse)").matches||matchMedia("(hover: none)").matches&&Math.min(innerHeight,innerWidth)<950)}var ns=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+n+'"/></svg>',X4={jump:ns("M5 11l7-7 7 7M12 4v13M4 21h16"),duck:ns("M15 6a2.3 2.3 0 1 1 4.6 0 2.3 2.3 0 1 1-4.6 0M12 9l-5 5 7 1 3 5M12 9l3 3h5M7 14l-3 4h7"),menu:ns("M3 8h4m4 0h10M3 16h10m4 0h4M7 5v6m10 2v6"),album:ns("M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM6 3h12M4 17l5-5 4 4 3-3 5 5M15 10h.1"),pause:ns("M8 5v14M16 5v14"),exit:ns("M10 4H5v16h5M9 12h12m-5-5 5 5-5 5"),back:ns("M20 12H4m7-7-7 7 7 7"),expand:ns("M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"),wave:ns("M2 8q2.5-3 5 0t5 0t5 0t5 0M2 14q2.5-3 5 0t5 0t5 0t5 0M2 20q2.5-3 5 0t5 0t5 0t5 0"),mist:ns("M5 7h13m-16 5h13m-9 5h16")},Bn=n=>X4[n]||Zp(n),$p=["望远镜","长焦相机","穿越机","热成像仪"],Gv=["bin","lens","radio","ir"],Qi=(n,t,e,i="")=>'<button type="button" class="'+i+'" id="touch-'+n+'" aria-label="'+e+'" title="'+e+'">'+t+"</button>",Fv=(n,t)=>'<div id="touch-'+n+'" class="joy" role="group" aria-label="'+t+'"><div class="joyTrack"><i></i><i></i><i></i><i></i><b class="nub"></b></div><span>'+t+"</span></div>",Hv=()=>[["light","sun",ot("光照")],["mist","mist",ot("雾气")],["audio","volume",ot("环境声")],["full","expand",ot("全屏")],["hide","eye",ot("净屏")],["exit","exit",ot("返回大厅")]],Xe=n=>Sn("touch-"+n);function Nv(){let n=Gv.map((t,e)=>Qi("tool"+(e+1),Sn(t).querySelector("svg").outerHTML+"<span>"+ot($p[e])+"</span>",ot($p[e]),"item")).join("");return`<div class="touchBar"><div class="touchGroup pocket" role="group" aria-label="${ot("选择装备")}">`+n+'</div><div class="touchGroup switches">'+Qi("album",Bn("album")+"<i></i>",ot("相册"))+Qi("pause",Bn("pause"),ot("暂停"))+Qi("menu",Bn("menu"),ot("更多操作"))+'</div></div><div id="touch-panel" hidden>'+Hv().map(([t,e,i])=>Qi("menu-"+t,Bn(e)+"<span>"+i+"</span>",i)).join("")+'</div><div id="touch-note"><span id="touch-status"></span><button id="touch-quality" hidden></button></div>'+Fv("move",ot("移动"))+Fv("attitude",ot("俯仰 · 横滚"))+'<div class="onFoot">'+Qi("jump",Bn("jump")+`<span>${ot("跳 / 攀")}</span>`,ot("跳跃或攀爬"),"key")+Qi("duck",Bn("duck")+`<span>${ot("蹲下")}</span>`,ot("蹲下"),"key")+Qi("use","",ot("使用装备"),"mainKey")+'</div><div id="touch-optic">'+Qi("out",Bn("minus"),ot("缩小"))+`<div><output id="touch-focal" for="touch-zoom"></output><input type="range" id="touch-zoom" min="0" max="1000" step="1" aria-label="${ot("变焦")}"></div>`+Qi("in",Bn("plus"),ot("放大"))+'</div><div class="inUse">'+Qi("stow",Bn("back")+`<span>${ot("收起")}</span>`,ot("收起装备"),"key")+Qi("shutter","<i></i>",ot("拍照并收入相册"),"expose")+Qi("reset",Bn("reset")+`<span>${ot("重置")}</span>`,ot("重置穿越机"),"key")+"</div>"+Qi("restore",Bn("menu"),ot("恢复界面"))}function Y4(n,t){let e=-1;function i(){e=-1,n.classList.remove("pressed")}n.addEventListener("pointerdown",s=>{s.button||n.disabled||e!==-1||(s.preventDefault(),e=s.pointerId,n.setPointerCapture(e),n.classList.add("pressed"))}),n.addEventListener("pointerup",s=>{if(e!==s.pointerId)return;s.preventDefault(),i();let r=n.getBoundingClientRect(),o=12;s.clientX>=r.left-o&&s.clientX<=r.right+o&&s.clientY>=r.top-o&&s.clientY<=r.bottom+o&&t(s)}),n.addEventListener("lostpointercapture",s=>{s.pointerId===e&&i()}),n.addEventListener("pointercancel",s=>{s.pointerId===e&&i()}),n.addEventListener("click",s=>{s.detail===0&&!s.pointerType&&!n.disabled&&t(s)})}var Bv=(n,t)=>{let e=Math.hypot(n,t);if(e<.072)return[0,0];let i=dt((e-.072)/.928)/e;return[n*i,t*i]};function Ov(n,t,e){let i=Xe(n),s=i.querySelector(".nub"),r=-1,o=0,a=0,l=46,c=0,h=(p,v)=>{s.style.transform="translate3d("+(p*l).toFixed(2)+"px,"+(v*l).toFixed(2)+"px,0)"};function u(p,v,g){let{fpv:m}=e.read();if(m){let _=t===0,[y,x]=_?[Math.sign(p)*dt((Math.abs(p)-.072)/.928),dt(v,-1,1)]:Bv(p,v);e.quad.touch[t]=g?{x:y,y:x}:null,_&&g&&(e.quad.throttle=dt((1-x)*.5)),h(y,_?1-2*e.quad.throttle:x)}else if(t)h(0,0);else{let[_,y]=Bv(p,v);e.axes.x=_,e.axes.y=y,i.classList.toggle("running",y<-.53&&Math.hypot(_,y)>.84),h(_,y)}}function f(p){p&&p.pointerId!==r||(r=-1,i.classList.remove("active","running"),u(0,0,!1))}function d(p){p.pointerId===r&&(p.preventDefault(),u((p.clientX-o)/l,(p.clientY-a)/l+c,!0))}return i.onpointerdown=p=>{if(p.button||r!==-1||!e.enabled())return;p.preventDefault();let v=i.querySelector(".joyTrack").getBoundingClientRect();l=v.width*.351;let g=e.read().fpv;if(r=p.pointerId,c=g&&!t?1-2*e.quad.throttle:0,o=p.clientX,a=p.clientY,!g){let m=v.left+v.width*.5,_=v.top+v.height*.5;o=m+dt(p.clientX-m,-10,10),a=_+dt(p.clientY-_,-10,10)}i.setPointerCapture(r),i.classList.add("active"),d(p)},i.onpointermove=d,i.onlostpointercapture=i.onpointercancel=i.onpointerup=f,f}function Wv(n){let t=document.body,e=document.createElement("div");t.classList.add("handheld"),e.id="touchDeck",e.innerHTML=Nv(),t.append(e);let i=n.axes={x:0,y:0,duck:!1},s=(C,I)=>Y4(Xe(C),I),r=Xe("panel"),o=Xe("menu"),a=Ov("move",0,n),l=Ov("attitude",1,n),c=new Map,h=0,u=0,f="",d=-1e4,p=0,v=!1,g=-1,m=Xe("duck");function _(C){i.duck=C,m.setAttribute("aria-pressed",String(C)),m.lastElementChild.textContent=C?ot("站起"):ot("蹲下")}function y(C){r.hidden=!C,o.setAttribute("aria-expanded",String(C)),C&&(a(),l(),Xe("menu-light").lastElementChild.textContent=Sn("light").textContent.slice(1).trim(),Xe("menu-mist").lastElementChild.textContent=Sn("mist").textContent,Xe("menu-audio").lastElementChild.textContent=Sn("audio").classList.contains("off")?ot("开声音"):ot("关声音"),Xe("menu-full").lastElementChild.textContent=document.fullscreenElement?ot("退出全屏"):ot("全屏"),Xe("menu-full").hidden=!document.fullscreenEnabled)}function x(){i.x=i.y=0,g=-1,_(!1),c.clear(),u=0,a(),l(),y(!1)}let w=()=>{let C=n.read();return C.camera?[17,800,C.goal]:C.thermal?[1,10,C.heat]:C.bin?[5,16,C.mag]:[18,87,C.fov]},A=C=>{let[I,L]=w();n.zoom(dt(C,I,L)),S()},T=Xe("zoom");function S(){let[C,I,L]=w();T.value=Math.round(1e3*Math.log(L/C)/Math.log(I/C));let N=n.read().camera?Math.round(L)+" mm":L.toFixed(1)+"×";Xe("focal").textContent=N,T.setAttribute("aria-valuetext",N),Xe("in").disabled=L>=I,Xe("out").disabled=L<=C}T.oninput=()=>{let[C,I]=w();A(C*(I/C)**(+T.value*.001))};function b(C){let I=n.read(),L=w()[2];A(I.camera?L+C*Math.max(5,L*.158):L+C*(I.thermal?.5:1))}s("in",()=>b(1)),s("out",()=>b(-1));for(let C=1;C<=4;C++)s("tool"+C,()=>{n.enabled()&&(y(!1),C===n.read().slot?n.use():n.choose(C))});s("use",()=>n.use()),s("stow",()=>n.stow()),s("reset",()=>n.resetDrone()),s("shutter",()=>{let C=n.read();C.fpv?n.freeze.shoot():(C.thermal||C.camera)&&n.lens.fire(!1,C.thermal)}),s("pause",()=>n.freeze.toggle()),s("album",()=>n.gallery.open()),s("menu",()=>y(r.hidden)),s("quality",()=>Sn("detailMeter").click()),s("restore",()=>{t.classList.remove("clear"),x()});for(let[C]of Hv())s("menu-"+C,()=>{if(C==="exit"){window.fieldExit?.();return}C==="hide"&&x(),Sn(C).click(),y(!["hide","full"].includes(C))});document.addEventListener("pointerdown",C=>{!r.hidden&&!r.contains(C.target)&&!o.contains(C.target)&&y(!1)},!0),m.onpointerdown=C=>{C.button||g!==-1||!n.enabled()||(g=C.pointerId,C.preventDefault(),m.setPointerCapture(g),p=performance.now(),v=i.duck,_(!0))},m.onpointerup=C=>{C.pointerId===g&&(g=-1,_(performance.now()-p<335&&!v))},m.onpointercancel=m.onlostpointercapture=C=>{C.pointerId===g&&(g=-1,_(!1))},m.onclick=C=>{!C.detail&&!C.pointerType&&_(!i.duck)};let M=()=>{n.enabled()&&(_(!1),n.player.jump())};Xe("jump").onpointerdown=C=>{C.button||(C.preventDefault(),M())},Xe("jump").onclick=C=>{!C.detail&&!C.pointerType&&M()};let P=Sn("display");function U(C,I){P.addEventListener(C,L=>{L.pointerType!=="touch"||n.read().fpv||(L.preventDefault(),L.stopImmediatePropagation(),I(L))},{capture:!0,passive:!1})}let k=()=>{let[C,I]=c.values();return Math.max(16,Math.hypot(C.x-I.x,C.y-I.y))};U("pointerdown",C=>{if(!(!n.enabled()||c.size>=2)&&(P.setPointerCapture(C.pointerId),c.set(C.pointerId,{x:C.clientX,y:C.clientY,d:0,t:performance.now()}),c.size===2)){for(let I of c.values())I.d=1e3;u=k(),h=w()[2]}}),U("pointermove",C=>{let I=c.get(C.pointerId);if(!I||!n.enabled())return;let L=C.clientX-I.x,N=C.clientY-I.y;if(I.x=C.clientX,I.y=C.clientY,I.d+=Math.hypot(L,N),c.size===2){let W=k()/u,$=n.read();A(h*($.bin||$.thermal||$.camera?W:1/W))}else if(I.d>3){let W=dt(492/Math.min(innerWidth,innerHeight),.63,1.47);n.look(L*W,N*W)}}),U("pointerup",C=>{let I=c.get(C.pointerId);if(c.delete(C.pointerId),!(!I||I.d>=7||performance.now()-I.t>450)){if(t.classList.contains("clear")){t.classList.remove("clear");return}if(n.lens.open){let L=P.getBoundingClientRect();n.lens.focus((I.x-L.left)/L.width,(I.y-L.top)/L.height)}}});for(let C of["pointercancel","lostpointercapture"])U(C,I=>c.delete(I.pointerId));addEventListener("birdlanguage",()=>{let C=document.createElement("div");C.innerHTML=Nv();for(let I of C.querySelectorAll("[id]")){let L=Sn(I.id);if(!L)continue;for(let $ of["aria-label","title"])I.hasAttribute($)&&L.setAttribute($,I.getAttribute($));let N=I.querySelector(":scope > span"),W=L.querySelector(":scope > span");N&&W&&(W.textContent=N.textContent)}f="",z()});function z(){let C=n.read(),I=C.bin||C.thermal||C.camera,L=[C.slot,C.fpv,I,C.wearing,En()].join("/");if(L===f)return;f=L,x(),e.dataset.mode=C.fpv?"flight":C.camera?"camera":C.thermal?"heat":C.bin?"glass":"walk",Xe("move").lastElementChild.textContent=C.fpv?ot("油门 · 偏航"):ot("移动");for(let W=1;W<=4;W++)Xe("tool"+W).setAttribute("aria-pressed",String(W===C.slot));let N=Xe("use");N.innerHTML=Sn(Gv[C.slot-1]).querySelector("svg").outerHTML+`<span>${ot("使用")}</span>`,N.title=ot("使用")+(En()?" ":"")+ot($p[C.slot-1]),N.setAttribute("aria-label",N.title),Xe("stow").lastElementChild.textContent=C.fpv?ot("退出"):ot("收起"),Xe("stow").setAttribute("aria-label",C.fpv?ot("退出穿越机"):ot("收起装备")),I&&S(),d=-1e4}function B(C){if(C-d<230)return;d=C;let I=Sn("fieldMode");Xe("status").textContent!==I.textContent&&(Xe("status").textContent=I.textContent),Xe("status").classList.toggle("live",I.classList.contains("live"));let L=Sn("detailMeter"),N=Xe("quality");N.hidden!==L.hidden&&(N.hidden=L.hidden),N.hidden||(N.textContent!==L.textContent&&(N.textContent=L.textContent),N.disabled!==L.disabled&&(N.disabled=L.disabled)),Xe("album").classList.toggle("filled",n.lens.stills>0)}return addEventListener("orientationchange",x),addEventListener("resize",x),z(),B(performance.now()),{axes:i,sync:z,reset:x,tick:B}}var Jp=[{id:"falls",name:"双瀑溪谷",x:-.652,z:2.21,yaw:-.074,pitch:-.049,zoom:62,icon:"falls"},{id:"river",name:"碧水浅湾",x:4.42,z:14.5,yaw:-2.85,pitch:-.049,zoom:65,icon:"waves"},{id:"meadow",name:"林间草甸",x:21,z:30,yaw:-1.31,pitch:-.12,zoom:62,icon:"leaf"},{id:"ridge",name:"北岸石脊",x:-25,z:-37,yaw:1.43,pitch:-.12,zoom:67,icon:"mountain"},{id:"bend",name:"下游河曲",x:-18,z:47,yaw:2.08,pitch:-.05,zoom:65,icon:"stream"},{id:"wood",name:"雾林高地",x:22.25,z:-32.98,yaw:-.52,pitch:-.054,zoom:62,icon:"forest"}],qv=(n,t)=>Number.isFinite(n)&&Number.isFinite(t);function af(n,t){return!qv(n,t)||he(n,t)<.32||It(n,t)<Nt(t)+.04||ki(n,t,.36)>.86?!1:ki(n,t,.17)<1.1}function lf(n,t,e=af,i=17){if(!Number.isFinite(n)||!Number.isFinite(t))return null;if(e(n,t))return{x:n,z:t};for(let s=1;s<=Math.round(i/.25);s++){let r=.25*s,o=6*s;for(let a=0;a<o;a++){let l=2*Math.PI*(a/o+.0703*s),c=n+Math.sin(l)*r,h=t+Math.cos(l)*r;if(e(c,h))return{x:c,z:h}}}return null}function j4(n,t){let e=lf(n,t);if(!e)return null;let i=hi(e.x,e.z),s=Math.atan2(Li(i,e.z-6).cx-e.x,6);return{...e,yaw:s,pitch:-.112,zoom:65,id:"custom"}}function Xv(n){let t=new URLSearchParams(n),e=Jp.find(i=>i.id===t.get("place"));if(e)return e;if(t.has("x")&&t.has("z")){let i=Number(t.get("x")),s=Number(t.get("z"));if(qv(i,s))return j4(i,s)||Jp[0]}return Jp[0]}var Yv=document.body.classList.contains("homeLibrary"),cf=Xv(location.search),jv=Number(new URLSearchParams(location.search).get("sun")),Kp=[0,1,2,3].includes(jv)?jv:0,Es=async(n,t)=>{window.fieldPhase?.(n,t),await new Promise(e=>requestAnimationFrame(e))},Ae=n=>document.getElementById(n),tn=Ae("display"),On=document.body;async function Z4(){await Es(8,ot("准备光照"));let n=new Dh({canvas:tn,powerPreference:"high-performance",antialias:!0}),t=n1(),e=t.u;t.set(Kp,0,!0),await Es(12,ot("读取岩石与枝叶"));let i=new on,s=new ii(43,1,.021,116),r=await g1();await Es(28,ot("生成峡谷与溪流"));let o=[[-.71,.86,-.78],[.71,1.15,-.34],[-1,.49,.27],[-.52,.94,-.93]];e.sun.value.set(...o[Kp]).normalize();let a=I1(i,n,e,r);await Es(39,ot("林间渐醒"));let l=new Bo(a.uniforms);for(let[it,Zt,ae]of[["specimens",53,ot("铺开飞羽")],["passage",61,ot("雁群飞越河谷")],["canopy",68,ot("唤醒树冠里的鸟")],["swan",76,ot("天鹅游入浅湾")]])await Es(Zt,ae),El(Dn(it));await Es(82,ot("准备林间水雾")),i.add(l.root,l.perch);let c=Kp,h=0,u=1,f=1,d,p,v={},g=null,m=0,_=0,y=0,x=1,w=!1,A=!1,T=!1,S=!1,b=0,M=0,P=8,U=8,k=!0,z=2.5,B=2.5,C,I=null,L=!Yv&&Vv(),N=!1,W=30,$=0,st=0,et=0,q=0,Z="",at,V=!1,vt=!1,yt=-1,Mt=-20;function Dt(it=c){t.set(it,0,!0),e.sun.value.set(...o[it]).normalize(),l.u.key.value.set(...[[-.87,.51,.28],[.65,.72,.34],[-.91,.22,-.38],[-.37,.76,.61]][it]).normalize()}Dt();let kt=new Qh(n,i,a),Ct=i.children.slice(),O=new Wo(i,a),Qt=new Ho(i,a),Rt=new bu,gt=new eu(a,O,Rt),xt=new gu;await Es(88,ot("装配骨骼与羽毛"));let G=new Ju(i,a,gt,O),F=new pa(i,a,l,a.seed),R;function E(it=0){R&&(R.spawn=!0);let Zt=it===2?{id:"river",x:3.74,z:14,yaw:-2.928,pitch:-.049,zoom:65}:cf;if(G.update(Zt.x,Zt.z),Zt.id==="falls"&&it!==2){gt.reset(0);return}let ae=(Ge,Ni)=>{if(!af(Ge,Ni))return!1;let ro=gt.floor(Ge,Ni);if(gt.walls.some(([D,Q,ct,ft])=>(!ft||Math.abs(ro-ft)<2)&&Math.hypot(Ge-D,Ni-Q)<ct+.52))return!1;for(let D=0;D<8;D++){let Q=D*Math.PI/4,ct=gt.floor(Ge+.42*Math.cos(Q),Ni+.42*Math.sin(Q));if(Math.abs(ct-ro)>.46)return!1}return!0},xe=lf(Zt.x,Zt.z,ae,18);if(!xe){G.update(0,1.22),gt.reset(0);return}gt.reset(0,{...Zt,...xe}),Zt.id==="custom"&&gt.openView()}E();function Y(it){if(T||S||gt.started)return;let Zt=gt.yaw,ae=gt.y,xe=(ct,ft)=>!(!af(ct,ft)||Math.abs(gt.floor(ct,ft)-ae)>.8||it.some(tt=>Math.hypot(ct-tt[0],ft-tt[2])<1.28)||gt.walls.some(([tt,zt,Vt])=>Math.hypot(tt-ct,zt-ft)<Vt+.41)),Ge=lf(gt.x+1.66*Math.cos(Zt)-2.49*Math.sin(Zt),gt.z+1.66*Math.sin(Zt)+2.49*Math.cos(Zt),xe,6);if(!Ge)return;let Ni=it[0],ro=Ni?Math.atan2(Ni[0]-Ge.x,Ge.z-Ni[2]):Zt,D=Ni?Math.hypot(Ni[0]-Ge.x,Ni[2]-Ge.z):3,Q=Ni?dt(Math.atan2(Ni[1]+1.01-gt.floor(Ge.x,Ge.z)-1.716,D),-.42,.12):-.15;gt.reset(0,{...Ge,yaw:ro,pitch:Q,zoom:65})}F.wet&&(F.wet.stream=O,F.wet.flock.sound=Rt),await Es(92,ot("校准镜头"));let J=new yu(i,a,G,O),pt=new nu(kt.target.texture,e),nt=new _u(xt),rt=new nf({renderer:n,scene:i,world:a,owl:l,wild:F,stream:O,post:kt,sound:Rt,cam:s,stop:Ut,notify:St,resize:wt,show:Lt,clear:Et,timing:()=>m,resetTime:ht,pauseTiles:lt,land:G,air:J,grass:Qt,fixed:Ct,setSun:Dt,day:()=>c,tick:()=>_,heatMag:()=>z});function lt(it){let Zt=it||!!C?.active;J.freeze(Zt),G.far?.freeze?.(Zt)}C=new of({lens:rt,sound:Rt,stop:Ut,release:Et,tiles:lt,capture:bt,reset:ht,lock:Tt,ready:()=>!!window.ready&&!S&&M<.01,flying:()=>T,time:()=>m,redraw:()=>{T&&so(0)}});let ut=new rf(rt,C);kt.u.density.value=.706;function Et(){v={},Pt(),xt.touch=[null,null],I?.reset()}function ht(){y=0,$=0,st=0,q=performance.now()}function wt(){if(rt.busy||rt.rendering||rt.gallery?.active)return;let it=rt.aspect(),Zt=Math.min(innerWidth,innerHeight*it),ae=Zt/it,xe=T?Math.min(1,768/Math.max(Zt,ae),Math.sqrt(349920/(Zt*ae)))*f:Math.min(L?1.65:2,Math.max(1,devicePixelRatio),Math.sqrt((L?108e4:3072e3)/(Zt*ae)))*u;d=Math.max(2,Math.round(Zt*xe)),p=Math.max(2,Math.round(ae*xe)),s.aspect=it,s.near=T?.056:rt.open?.038:.021,s.far=T?252:116,n.setSize(d,p,!1),kt.size(d,p,T?-1:u),O.resize(d,p),T&&nt.size(d,p),C?.active&&!rt.busy&&(s.updateProjectionMatrix(),so(0))}wt(),addEventListener("resize",wt);function Lt(it,Zt=2100){clearTimeout(at);let ae=document.createElement("span");ae.textContent=it,Ae("toast").replaceChildren(ae),at=setTimeout(()=>{ae.style.opacity="0"},Zt)}function St(){let it=Tt(),Zt=[it,x,w,A,rt.open,S,T].join("/");if(Zt===Z)return;Z=Zt,On.classList.toggle("locked",it),On.classList.toggle("wearing",S),On.classList.toggle("fpv",T),On.classList.toggle("binocular",w),On.classList.toggle("thermal",A),a.uniforms.infrared.value=A?1:0;for(let xe of document.querySelectorAll("[data-slot]")){let Ge=Number(xe.dataset.slot)===x;xe.classList.toggle("active",Ge),xe.setAttribute("aria-pressed",String(Ge))}oi(x),I?.sync(),Ae("use").textContent=w||A||rt.open?ot("收起"):ot("使用");let ae=[["W A S D",ot("行走")],["Shift",ot("跑")],[ot("空格"),ot("跳 / 攀爬")],["C",ot("蹲下")],["1–4",ot("装备")],it?["Esc",ot("释放鼠标")]:[ot("单击"),ot("环顾")],[ot("右键"),["",ot("举镜"),ot("取景"),ot("戴眼镜"),ot("热成像")][x]]];Ae("hint").innerHTML=ae.map(([xe,Ge])=>"<span>"+(xe?"<kbd>"+xe+"</kbd> ":"")+Ge+"</span>").join("")}function Tt(){return V||document.pointerLockElement===tn}let qt=!1,Gt=!1,Xt=0,X=0;function Pt(){Xt=X=0,xt.clearMouse(),g=null}function mt(){!vt||Tt()||!Gt||(vt=!1,V=!0,St(),!T&&!S&&Lt(ot("移动鼠标环顾　·　Esc 释放鼠标"),1660))}function bt(){if(Gt=!0,!(Tt()||vt)){vt=!0;try{tn.requestPointerLock?tn.requestPointerLock()?.catch(mt):mt()}catch{mt()}}}function Ut(){V=vt=Gt=qt=!1,document.pointerLockElement===tn&&document.exitPointerLock?.(),Pt(),St()}function Ft(){if(rt.busy)return;C.active&&C.resume(!0);let it=T||S;Ut(),Et(),rt.open&&rt.toggle(!1),w=A=!1,T=!1,S=!1,it&&(J.exit(),M=.99,pt.raised=0,gt.update(1e-4,{},m,s),O.prev.y=1e4,kt.u.density.value=[.563,1.33,.194][h],ht()),On.classList.remove("clear"),Ae("toast").replaceChildren(),wt(),St()}function se(it){rt.busy||C.active||T||S||it===x||((w||A||rt.open)&&Ft(),J.active&&it!==3&&J.exit(),x=it,x===3&&J.start(gt.x,gt.z),St())}function Me(it){if(!rt.busy){if(Rt.start(),T||S||w||A||rt.open){Ft();return}x!==3&&Ut(),Et(),On.classList.remove("clear"),Ae("toast").replaceChildren(),x===1&&(w=!0,kt.u.aimPoint.value.set(.5,.5),P=U),x===2&&rt.toggle(!0),x===4&&(A=!0,z=B,kt.u.aimPoint.value.set(.5,.5)),x===3&&(S=!0,b=0,M=0,(it?.pointerType==="mouse"||it?.isTrusted&&matchMedia("(pointer:fine)").matches)&&bt(),J.start(gt.x,gt.z)),St()}}function Ve(){S=!1,T=!0,Et(),xt.begin(s,a),J.enter(xt.position.x,xt.position.z),M=1,kt.u.optic.value=0,kt.u.density.value=[.317,.712,.119][h],St(),wt(),ht()}function ne(it=0){rt.busy||T||S||(Ft(),E(it),J.active&&J.start(gt.x,gt.z))}let $e=Ae("toolMode");for(let it of $e.querySelectorAll("[data-slot]"))it.dataset.tab=it.dataset.slot;$e.classList.add("lg-segmented");let oi=Uv($e,it=>{se(+it),oi(x)});Ae("use").onclick=Me,Ae("quit").onclick=Ft,Ae("impact").onclick=()=>{T&&(Et(),xt.reset())},Ae("binMinus").onclick=()=>U=dt(U-1,5,16),Ae("binPlus").onclick=()=>U=dt(U+1,5,16),Ae("thermalClose").onclick=Ft,Ae("heatShot").onclick=()=>rt.fire(!1,!0),Ae("heatUp").onclick=()=>B=dt(B+.5,1,10),Ae("heatDown").onclick=()=>B=dt(B-.5,1,10);let ss=["☀　晨光","☼　晴昼","◒　暮色","☾　月夜"];Ae("light").textContent=ot(ss[c]),Ae("light").onclick=()=>{c=(c+1)%4,Ae("light").textContent=ot(ss[c]),Dt(),a.shadow()};let xa=()=>{Ae("mist").textContent=[ot("薄雾"),ot("浓雾"),ot("晴空")][h]};Ae("mist").onclick=()=>{h=(h+1)%3,xa()},addEventListener("birdlanguage",()=>{Z="",St(),xa(),Ae("light").textContent=ot(ss[c]),C?.active&&(Ae("holdTitle").textContent=T?ot("飞行已暂停"):ot("已暂停")),rt.gallery?.update(),R&&R.describe(R.single?ot("离线"):R.online?(R.total||1)+" "+ot("人在线"):R.active?ot("重新连接中"):ot("已离线"),!!R.online)}),Ae("audio").onclick=()=>{Rt.toggle(),Ae("audio").classList.toggle("off",Rt.muted),Lt(Rt.muted?ot("已静音"):ot("环境声已打开"),1100)},Ae("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Lt(ot("当前浏览器未允许全屏"))}};function Tn(){On.classList.toggle("clear")}Ae("hide").onclick=Tn;let eo={KeyH:"hide",KeyL:"light",KeyM:"audio",KeyV:"mist"};function ya(it){v[it]=!0,!T&&!S&&!rt.open&&it==="Space"&&gt.jump()}onkeydown=it=>{if(!(it.metaKey||it.altKey||it.ctrlKey)){if((it.code==="Space"||it.code.startsWith("Arrow"))&&it.preventDefault(),rt.busy){rt.enter(it);return}if(!(ut.key(it)||C.key(it))){if(T&&it.code==="Space"){it.repeat||C.shoot();return}if(A&&it.code==="Space"){it.repeat||rt.fire(!1,!0);return}if(it.code==="Escape"){it.repeat||(T||S||w||A||rt.open?Ft():(On.classList.remove("clear"),Ut()));return}if(!S){if(!T){if(["Digit1","Digit2","Digit3","Digit4","Numpad1","Numpad2","Numpad3","Numpad4"].includes(it.code)){it.repeat||se(+it.code.slice(-1));return}if(it.code==="KeyQ"){it.repeat||(se(2),Me());return}if(rt.enter(it))return}if(!it.repeat){if(it.code!=="KeyM"&&Rt.start(),ya(it.code),T){it.code==="KeyR"&&(Et(),xt.reset()),it.code==="KeyH"&&Tn(),it.code==="KeyM"&&Ae("audio").click();return}it.code==="KeyR"?ne():it.code==="KeyT"?ne(2):eo[it.code]&&Ae(eo[it.code]).click()}}}}},onkeyup=it=>v[it.code]=!1,onblur=()=>{k=!1,Et(),V&&Ut()},onfocus=()=>{k=!0,y=0},document.addEventListener("visibilitychange",()=>{y=0,Et(),document.hidden?Rt.ctx&&Rt.ctx.suspend().catch(()=>{}):Rt.ctx&&!C.active&&Rt.start()}),document.addEventListener("pointerdown",it=>{if(ut.active){(!it.target.closest("#gallery,#shutterProgress")||it.button===2)&&(it.preventDefault(),it.stopPropagation());return}if(C.active&&it.button!==2&&!it.ctrlKey){it.target.closest("#standby,#shutterProgress")||(it.preventDefault(),it.stopPropagation());return}if(it.target.closest("#audio")||Rt.start(),(it.button===2||it.button===0&&it.ctrlKey)&&!it.target.closest("#shutterProgress")){if(it.preventDefault(),it.stopPropagation(),C.active&&!T){C.resume();return}Me(it)}},!0),document.addEventListener("contextmenu",it=>it.preventDefault());for(let it of document.querySelectorAll("[data-key]"))it.onpointerdown=Zt=>{it.setPointerCapture(Zt.pointerId),ya(it.dataset.key)},it.onlostpointercapture=()=>v[it.dataset.key]=!1;document.addEventListener("pointerlockchange",()=>{let it=qt,Zt=document.pointerLockElement===tn;if(qt=Zt,vt=!1,V=!1,Pt(),Zt&&(!Gt||rt.open||C.active)){Ut();return}if(Zt&&!T&&!S&&Lt(ot("移动鼠标环顾　·　Esc 释放鼠标"),1500),!Zt&&(Gt=!1,it&&(T||S)&&!C.active&&!rt.busy&&k&&!document.hidden)){Ft();return}St()}),document.addEventListener("pointerlockerror",mt);function io(it,Zt,ae=!1){if(S||C.active||rt.busy||!k||!Number.isFinite(it+Zt))return;if(T){ae||xt.moveMouse(it,Zt);return}let xe=dt(Math.tan((rt.open||A||w?s.fov:gt.zoom)*ni*.5)/.60086,.019,1.26),Ge=(ae?-.00392:.00208)*xe;Xt+=it*Ge,X+=Zt*Ge}function no(it){let Zt=1-Math.exp(-it*93);gt.yaw+=Xt*Zt,gt.pitch=dt(gt.pitch-X*Zt,-1.477,1.472),Xt*=1-Zt,X*=1-Zt,Math.abs(Xt)<1e-7&&(Xt=0),Math.abs(X)<1e-7&&(X=0)}document.addEventListener("mousemove",it=>{if(it.sourceCapabilities?.firesTouchEvents||!(Tt()||T)||T&&!Tt()&&it.target!==tn)return;let Zt=it.movementX||0,ae=it.movementY||0;Math.abs(Zt)>Math.max(innerWidth*.67,810)||Math.abs(ae)>Math.max(innerHeight*.72,591)||io(Zt,ae)}),tn.onpointerdown=it=>{if(!(S||C.active||rt.busy||it.button!==0||g)){if(T){xt.crashed&&(Et(),xt.reset()),it.pointerType==="mouse"&&!Tt()&&bt();return}Tt()||(tn.setPointerCapture(it.pointerId),g={x:it.clientX,y:it.clientY,id:it.pointerId,motion:0})}},tn.onpointermove=it=>{if(!g||Tt()||g.id!==it.pointerId)return;let Zt=it.clientX-g.x,ae=it.clientY-g.y;g.motion+=Math.hypot(Zt,ae),io(Zt,ae,it.pointerType==="touch"),g.x=it.clientX,g.y=it.clientY},tn.onpointerup=it=>{if(!g||g.id!==it.pointerId)return;if(it.pointerType==="touch"&&g.motion<7&&On.classList.contains("clear")&&(m-yt<.46?(Tn(),yt=-1):yt=m),rt.open&&g.motion<5){let ae=tn.getBoundingClientRect();rt.focus((it.clientX-ae.left)/ae.width,(it.clientY-ae.top)/ae.height),g=null;return}let Zt=g.motion<4&&it.pointerType==="mouse"&&!T&&!S&&!Tt();g=null,Zt&&bt()},tn.onlostpointercapture=()=>g=null,tn.onwheel=it=>{if(it.preventDefault(),!(rt.busy||C.active||T||S)){if(rt.open){rt.wheel(it.deltaY);return}if(A){B=dt(B*Math.exp(-dt(it.deltaY,-170,170)*.00184),1,10);return}if(w){U=dt(U*Math.exp(-dt(it.deltaY,-170,170)*.00168),5,16);return}gt.zoom=dt(gt.zoom*Math.exp(it.deltaY*.0015),18,87)}},L&&(I=Wv({player:gt,quad:xt,freeze:C,lens:rt,gallery:ut,use:Me,stow:Ft,choose:se,enabled:()=>!!window.ready&&!rt.busy&&!C.active&&!S,read:()=>({slot:x,bin:w,thermal:A,fpv:T,wearing:S,camera:rt.open,goal:rt.goal,mag:U,heat:B,fov:gt.zoom}),zoom:it=>{rt.open?rt.set(it):A?B=it:w?U=it:gt.zoom=it},look:(it,Zt)=>io(1.86*it,1.86*Zt),resetDrone:()=>{T&&(Et(),xt.reset(),I?.reset())}})),St();function so(it){if(T){kt.draw(s,6.5,nt.target),nt.draw(n,m),R?.draw(n,s);return}kt.draw(s,rt.open||w?-1:3.28),rt.measure(),R?.draw(n,s),!rt.open&&!w&&!A&&(!On.classList.contains("clear")||S)&&pt.draw(n,s,gt,x,S?H(.031,.681,b):0,it,m)}function Cs(it){if(rt.busy||C.active||document.hidden||T&&!k){y=it,requestAnimationFrame(Cs);return}N&&(N=!1,wt());let Zt=y?(it-y)/1e3:.016,ae=dt(Zt,1e-4,.079);if(y=it,_+=Math.round(ae*1e6),m=_/1e6,S?(b+=ae,M=H(.49,.74,b),b>=.75&&J.ready&&Ve()):M>0&&(M=Math.max(0,M-ae*3.28)),Ae("curtain").style.opacity=M,I&&(I.tick(it),v.touchAxes=I.axes),T)xt.step(ae,v,s),J.update(s.position.x,s.position.z);else{if(S||no(ae),gt.update(ae,S?{}:v,m,s),G.update(s.position.x,s.position.z),J.active&&J.plan(gt.x,gt.z),!S&&!gt.mantle&&gt.speed<.26&&gt.height>1.51&&Math.abs(gt.x)<.97&&Math.abs(gt.z)<.57&&(v.KeyW||v.ArrowUp||I?.axes.y<-.35)&&m-Mt>9.2&&(Lt(matchMedia("(pointer:coarse)").matches?ot("轻点跳 / 攀翻过横枝，或按住蹲下穿过"):ot("空格翻越横枝　·　按住 C 蹲下穿过"),1820),Mt=m),rt.apply(s,ae),A){z=ee(z,B,15.4,ae),s.fov=2*Math.atan(Math.tan(gt.fov*ni*.5)/z)/ni;let xe=z.toFixed(1)+"×";Ae("thermalZoom").textContent!==xe&&(Ae("thermalZoom").textContent=xe)}if(w){P=ee(P,U,14,ae),s.fov=2*Math.atan(Math.tan(gt.fov*ni*.5)/P)/ni;let xe=P.toFixed(1)+" ×";Ae("magnify").textContent!==xe&&(Ae("magnify").textContent=xe)}}if(s.updateProjectionMatrix(),s.updateMatrixWorld(),Qt.update(s.position,T),R.step(s,p,m,ae,x,w||A||rt.open,T,xt),e.tTime.value=m,F.frame(ae,m,s),F.prepare(s,p,m),F.main&&(!T||F.main.dist<12&&F.main.pixels>14)&&l.shadowPass(n,i),F.shadeEagle(n),O.reflect(n,i,s,F.main?.center||l.root.position,!!F.main?.open,T||u<.81),kt.u.density.value=ee(kt.u.density.value,(T?[.317,.712,.119]:[.563,1.33,.194])[h],3.6,ae),so(ae),Rt.update(s,T?xt:null),et++===0){window.groveBoot?.finish(),window.ready=1,window.fieldReady?.(),C.notePause=zv();let xe=Math.hypot(gt.x-cf.x,gt.z-cf.z);xe>1.1&&cf.id==="custom"&&Lt(xe>12.1?ot("所选位置无法落脚，已回到双瀑溪谷"):`${ot("已避开树木和岩石，距选点")} `+xe.toFixed(1)+" m",3200),ht()}if($+=Math.min(Zt,.23),st++,$>.78||et===2){W=Math.round(st/$),$=0,st=0;let xe=Math.round(F.triangles/1e3);if(Ae("stats").textContent="AUTO LOD    "+xe+`K TRI
`+d+" × "+p+"   "+W+" FPS",et>23&&it-q>1460&&!S){let Ge=T?f:u;T?(W<35&&(f=Math.max(.75,f-.125)),W>54&&f<1&&(f=Math.min(1,f+.0625))):(W<27&&(u=Math.max(.64,u-.095)),W>51&&u<1&&(u=Math.min(1,u+.053))),(T?f:u)!==Ge&&(N=!0,q=it)}}window.health={company:R.stats(),handheld:!!I,eyeHeight:gt.height,fps:W,lod:l.lod,tris:l.triangles,width:d,height:p,frames:et,time:m,quality:T?f:u,x:gt.x,y:gt.y,z:gt.z,wet:gt.wet,steps:gt.stepCount,speed:gt.speed,yaw:gt.yaw,pitch:gt.pitch,cam:s.position.toArray(),fov:s.fov,far:s.far,mist:h,day:c,lock:Tt(),lens:rt.open,mm:rt.mm,shots:rt.stills,found:rt.got.size,tiles:T?J.blocks.size:G.chunks.size,birds:F.birds.length+(F.wet?.birds.length||0),aloft:F.birds.filter(xe=>xe.open>.1).length+(F.wet?.birds.filter(xe=>xe.open>.1).length||0),photo:rt.photo?.file,error:rt.error,item:x,bin:w,mag:P,fpv:T,thermal:A,heatMag:z,paused:!1,busy:!1,review:!1,wearing:S,black:M,dronePos:xt.position.toArray(),velocity:xt.velocity.toArray(),attitude:xt.rot.toArray(),airSpeed:xt.speed,altitude:xt.height,throttle:xt.throttle,signal:xt.strength,crashed:xt.crashed,gamepad:xt.stickConnected,contacts:xt.taps,climbing:!!gt.mantle,climbs:gt.climbs,grounded:gt.grounded,riverWidth:2*hi(s.position.x,s.position.z).bw,catchment:hi(s.position.x,s.position.z).i},requestAnimationFrame(Cs)}if(await window.promoteField?.(async(it,Zt)=>{let ae;if(["owl","specimens","passage","canopy","swan"].includes(it)){let xe;if(typeof DecompressionStream<"u"){let Ge=new Blob([Zt]).stream().pipeThrough(new DecompressionStream("deflate"));xe=new Uint8Array(await new Response(Ge).arrayBuffer())}else window.fieldAssets[it]=Zt,xe=Dn(it);ae=()=>it==="owl"?l.upgrade(xe):El(xe)}else ae=await v1(r,it,Zt);for(;rt.rendering;)await new Promise(xe=>setTimeout(xe,26));ae()})!==!1){if(Yv){window.ready=1,window.health={libraryOnly:!0},window.groveBoot?.finish(),window.fieldReady?.(),await ut.open();return}R=rt.company=new lu(i,a,kt,gt,Y,window.singlePlayer),await Es(96,ot("绘制第一帧")),requestAnimationFrame(Cs)}}requestAnimationFrame(()=>Z4().catch(n=>{console.error(n),window.fieldFailure(ot("场景载入失败，请检查 WebGL 2 和硬件加速设置。"))}));})();
