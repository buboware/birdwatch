import * as T from 'three';
import {v3,damp,clamp,smooth,wrap} from './core.js';
import {Model,trim,carbon,rubber,metal,brass,bronze,inky,finishMaterial,glove} from './gearSurface.js';
const {sin,cos,PI,min,max}=Math;
function ocular(m,x,y,z,r){
    m.disc(x,y,z,r,.013,carbon,1);
    m.disc(x,y,z+.007,r*.87,.005,inky);
    m.disc(x,y,z+.010,r*.77,.002,0x08272d,3);
    m.ball([x,y,z+.011],[r*.767,r*.767,r*.168],0x0e1b29,3,null,32);
    for(let j=0;j<3;j++)m.ring(x,y,z+.009+j*.0018,r*(.782+j*.054),.00125,j===1?trim:rubber,1);
    m.ring(x,y,z+.0145,r*.965,r*.112,rubber,1)
}
function binoculars(mat){
   const m=new Model(mat,mat===null);
   for(let s of [-1,1]){
      let X=.048*s,x=.037*s;
      m.disc(X,0,-.054,.0365,.101,0x3d4940,1,44,.0349);
      m.disc(X,0,-.102,.0376,.015,carbon,1);m.rib(X,0,-.102,.0372,.012,trim,56);
      m.ring(X,0,-.087,.0368,.0014,brass,2);
      m.disc(X,0,-.027,.0357,.016,0x24342e,1,44);
      m.box([X,-.001,-.013],[.075,.064,.085],.021,0x343e34,1);
      m.box([X,-.001,.017],[.075,.0655,.012],.004,0x2a342e,1);
      m.disc(x,0,.031,.031,.023,carbon,1,40,.026);
      m.disc(x,0,.047,.025,.013,rubber,1);m.rib(x,0,.047,.0249,.011,trim,36);
      m.ring(x,0,.055,.0246,.00112,s>0?brass:metal,2);
      m.disc(x,0,.059,.026,.009,trim);
      ocular(m,x,0,.066,.0259);
      m.box([s*.083,-.002,-.001],[.013,.021,.012],.003,bronze,2);
      m.box([s*.085,-.019,.007],[.014,.055,.007],.002,carbon,4,[.43,0,-s*.084]);
      if(m.third){
        m.disc(X,0,-.1106,.032,.0023,inky);
        m.ball([X,0,-.111],[.0287,.0287,.005],0x11333a,3)
      }
      glove(m,s,.087*s,-.018,-.012,'bino')
   }
   m.box([0,.004,-.041],[.079,.03,.056],.009,0x465043,1);
   m.box([0,0,.012],[.067,.025,.017],.005,carbon);
   m.disc(0,.012,-.003,.017,.067,carbon);
   m.disc(0,.02,.018,.0178,.031,rubber,1);m.rib(0,.02,.018,.0182,.024,0x313a32,29);
   m.ring(0,.02,.031,.0179,.00084,bronze,2);
   m.disc(0,.02,.035,.014,.002,0x343835,1);
   m.screen([0,.019,.0365],.022,.012,(c,w,h)=>{
      c.fillStyle='#26302d';c.fillRect(0,0,w,h);c.fillStyle='#e0cb94';c.font='600 203px monospace';c.textAlign='center';c.fillText('8×42',w*.5,h*.69)
   });
   return m.build()
}
function camera(mat,frame){
   let m=new Model(mat,mat===null);
   m.box([.013,0,0],[.18,.116,.071],.014,carbon,1);
   m.box([.083,-.007,-.022],[.052,.111,.094],.021,rubber,1);
   m.box([.08,.034,.001],[.048,.019,.073],.008,trim,1);
   m.box([-.001,.06,.0],[.067,.039,.071],.012,trim,1);
   m.box([0,.06,.036],[.058,.037,.033],.009,rubber,1);
   m.box([0,.06,.053],[.043,.026,.006],.003,inky);
   m.box([0,.06,.0563],[.033,.017,.003],.001,0x0b2528,3);
   m.box([-.015,-.006,.038],[.112,.078,.011],.006,0x0b0f10);
   m.screen([-.015,-.006,.04362],.099,.064,(c,w,h)=>{
       c.fillStyle='#0b1a19c6';c.fillRect(0,0,w,h*.13);c.fillRect(0,h*.84,w,h*.16);
       c.fillStyle='#dce2d3';c.font='bold 37px monospace';c.fillText('M   AF-C       JPG     8K',21,46);
       c.fillText('1/2000    F5.6   ISO 400',17,h-25);
       c.strokeStyle='#8bdcb9';c.lineWidth=5;
       c.strokeRect(w*.422,h*.39,w*.156,h*.186);
   },undefined,frame);
   for(let s of [-1,1]){
      let x=s*.051;
      m.tube([x,.052,.003],[x,.067,.003],.019,.019,carbon,1,29);
      m.tube([x,.066,.003],[x,.068,.003],.0195,.0195,metal,2);
      for(let i=0;i<24;i++){
         let a=i*PI/12;
         m.box([x+.019*cos(a),.061,.003+.019*sin(a)],[.001,.011,.002],.0001,trim,1,[0,-a,0]);
         if(i%2===0)m.box([x+.016*cos(a),.0687,.003+.016*sin(a)],[.003,.0004,.001],0,i===0?0xca4634:0xaaa99a,0,[0,-a,0])
      }
      m.tube([x,.068,.003],[x,.069,.003],.013,.013,trim)
   }
   m.tube([.087,.046,-.031],[.087,.058,-.031],.0117,.0112,metal,2);
   for(let i=0;i<5;i++)m.disc(.053,.029-.0178*i,.038,.0051,.006,i===0?0x7e2f23:trim);
   m.disc(.077,-.012,.038,.017,.006,0x282f2f);m.ring(.077,-.012,.041,.015,.0013,metal,2);
   m.disc(.077,-.012,.042,.008,.004,carbon);
   const white=0xc9c9b5;
   for(let [z,l,r,c,f]of [[.052,.035,.048,metal,2],[.086,.041,.051,white,0],[.123,.033,.052,trim,1],[.163,.047,.053,white,0],[.209,.046,.056,carbon,1],[.247,.035,.057,white,0],[.286,.057,.062,trim,1],[.325,.027,.065,carbon,1]]){
      m.disc(0,0,-z,r,l,c,f,49)
   }
   for(let [z,r,d]of [[.123,.052,.029],[.21,.056,.041],[.306,.062,.015]])m.rib(0,0,-z,r,d,0x313439,62);
   m.ring(0,0,-.252,.057,.0029,0xa72919);m.ring(0,0,-.177,.053,.001,metal,2);
   m.box([0,.052,-.161],[.045,.0034,.018],.0016,carbon);
   for(let i=-2;i<3;i++)m.box([i*.006,.0541,-.162],[.0009,.0004,.007],0,i===0?0xeab753:0xdbd9c9);
   if(m.third){
      m.disc(0,0,-.34,.062,.004,inky);
      m.ball([0,0,-.341],[.055,.055,.007],0x113842,3);
      m.ring(0,0,-.345,.06,.003,trim);
      m.ring(0,0,-.344,.056,.0012,brass,2);
      m.ring(0,0,-.352,.064,.004,rubber,1)
   }
   glove(m,1,.105,-.018,-.003,'grip');
   glove(m,-1,-.057,-.034,-.135,'barrel');
   return m.build()
}
function radio(mat){
   const m=new Model(mat,mat===null);
   m.box([0,0,0],[.218,.145,.054],.019,0x272e30,1);
   m.box([0,.023,.021],[.21,.09,.022],.008,trim);
   m.box([0,-.046,.027],[.102,.048,.013],.006,inky);
   m.screen([0,-.046,.0342],.09,.037,(c,w,h)=>{
      c.fillStyle='#203231';c.fillRect(0,0,w,h);c.fillStyle='#e4c785';c.font='bold 76px monospace';
      c.fillText('ACRO',37,86);c.fillStyle='#f5eace';c.fillText('00:00',w-269,86);
      c.fillStyle='#8fbfb3';for(let i=0;i<16;i++)c.fillRect(40+i*43,131,31,37);
      c.fillStyle='#e5eddd';c.font='bold 58px monospace';c.fillText('2.4 GHz     8.2 V',40,260)
   });
   for(let s of [-1,1]){
      const x=.062*s;
      m.box([s*.09,-.036,-.013],[.055,.124,.066],.02,carbon,1,[-.04,.04*s,-s*.19]);
      m.disc(x,.021,.034,.0416,.012,carbon,1,36);
      m.ring(x,.021,.04,.039,.0023,metal,2);
      m.disc(x,.021,.041,.033,.004,inky,1,43);
      m.ring(x,.021,.043,.031,.0028,trim);
      m.ball([x,.021,.042],[.021,.021,.013],carbon);
      m.disc(x,.021,.061,.004,.036,metal,2,19);
      m.disc(x,.021,.078,.008,.018,0x93412b,2);
      m.rib(x,.021,.078,.0078,.017,0xca6236,19,2);
      m.ring(x,.021,.087,.008,.00085,brass,2);
      for(let l=0;l<2;l++){
         let X=s*(.051+.028*l);
         m.tube([X,.07,-.006],[X,.079,-.006],.007,.007,metal,2,7);
         m.tube([X,.076,-.006],[X,.1+.005*l,.001-l*.016],.003,.0027,metal,2,12);
         m.ball([X,.1+.005*l,.001-l*.016],[.004,.008,.004],l===0?0x9d452c:trim)
      }
      m.box([s*.024,.074,-.01],[.028,.013,.022],.0025,rubber,1);
      for(let i=0;i<4;i++)m.disc(s*(.057+.011*i),-.039,.029,.0042,.006,trim,1);
      glove(m,s,s*.114,-.022,.007,'radio')
   }
   m.box([0,.089,-.027],[.018,.06,.021],.006,carbon);
   m.box([0,.12,-.027],[.151,.014,.017],.006,0x242925,1);
   m.disc(0,.037,.034,.009,.005,rubber,1);
   m.ring(0,.037,.037,.0057,.00087,brass,2);
   m.ring(0,-.008,.037,.009,.002,metal,2);
   return m.build()
}
function goggles(mat){
    const m=new Model(mat,mat===null);
    for(let s of [-1,1]){
       const x=.047*s;
       m.box([x,.0,-.035],[.108,.108,.089],.032,0x343937,1);
       m.box([x,.0,.0],[.099,.102,.047],.022,carbon,1);
       m.box([x,.0,.022],[.095,.096,.027],.012,inky,4);
       ocular(m,x,.002,.039,.039);
       m.box([s*.104,0,.003],[.012,.056,.138],.004,0x222a25,4,[0,s*.26,0]);
       m.tube([s*.072,.044,-.036],[s*.091,.092,-.031],.004,.003,carbon,1);
       m.box([s*.091,.098,-.03],[.026,.022,.027],.008,trim);
       if(!m.third)glove(m,s,.114,-.018,-.02,'grip')
    }
    m.box([0,.035,-.032],[.094,.037,.058],.008,carbon);
    return m.build()
}
function monocular(mat){
   const m=new Model(mat,mat===null),pine=0x374844,sage=0x526057,signal=0xe19543;
   // Rubber-cased thermal monocular, rear eyecup, raised keys, dual
   // knurled rings, a sealed battery compartment and a recessed IR lens.
   m.box([0,.001,-.022],[.097,.101,.176],.031,pine,1);
   m.box([0,.003,.026],[.103,.106,.087],.028,carbon,1);
   m.box([0,.003,.055],[.093,.099,.036],.019,trim,1);
   m.box([0,.001,-.062],[.108,.109,.028],.013,rubber);
   m.disc(0,.003,-.111,.052,.071,carbon,1,48,.047);
   m.rib(0,.003,-.123,.0528,.032,trim,52);
   for(const z of [-.148,-.101,-.094])m.ring(0,.003,z,.0513,z===-.101?.00175:.00141,z===-.101?signal:metal,2);
   m.disc(0,.003,-.15,.042,.003,0x281429,3,48);
   m.disc(0,.005,.079,.0365,.026,inky,0,42);
   m.disc(0,.005,.081,.041,.017,rubber,1);
   m.rib(0,.005,.08,.0418,.016,trim,46);
   m.ring(0,.005,.091,.037,.0021,signal,2);
   m.disc(0,.005,.098,.032,.013,carbon);
   m.disc(0,.005,.109,.034,.017,rubber,1,48,.042);
   m.ring(0,.005,.118,.039,.0041,rubber,1);
   m.disc(0,.005,.118,.034,.0016,inky);
   m.ring(0,.005,.118,.026,.002,trim);
   m.ball([0,.005,.119],[.023,.023,.0033],0x19283f,3,null,42);
   m.ring(0,.005,.118,.023,.0014,bronze,2);
   for(let s of [-1,1]){
     m.box([.049*s,-.003,-.018],[.009,.054,.112],.004,carbon,4);
     for(let k=0;k<10;k++)m.box([.054*s,-.004,-.055+.01*k],[.004,.046,.003],.001,sage,1,[.27,0,0]);
     m.box([s*.032,.044,.031],[.019,.012,.057],.005,pine,1);
     m.disc(s*.034,-.03,.074,.0036,.0027,bronze,2);
     m.box([s*.034,-.03,.0755],[.0047,.0009,.001],.00024,carbon)
   }
   m.box([0,.053,-.013],[.043,.015,.135],.007,carbon);
   for(let j=0;j<4;j++){
      const z=-.057+.029*j;
      m.box([0,.062,z],[.032,.009,.021],.004,j===3?signal:pine,1);
      if(j<3){
         m.box([0,.0668,z],[.011,.00085,.0019],.00028,0xd3daaf);
         if(!j)m.box([0,.0668,z],[.0019,.00085,.011],.00028,0xd3daaf)
      }else m.ball([0,.0668,z],[.0032,.00091,.0032],carbon)
   }
   m.screen([-.024,.036,.0736],.032,.010,(c,w,h)=>{
     c.fillStyle='#172326';c.fillRect(0,0,w,h);c.fillStyle='#ffce82';c.textAlign='center';
     c.font='bold 177px monospace';c.fillText('LWIR',w*.5,h*.77)
   });
   m.box([.004,-.052,-.012],[.064,.035,.092],.011,trim,1);
   m.disc(0,-.055,.033,.015,.014,carbon,1);m.ring(0,-.055,.04,.013,.0014,metal,2);
   glove(m,1,.061,-.017,.014,'bino');
   return m.build()
}
// Third-person equipment uses the first-person instrument and grips.
export function instrument(index){
   return [null,binoculars,camera,radio,monocular,goggles][index](null).children.at(-1).geometry
}
export class Gear{
  constructor(tex,light){
     this.scene=new T.Scene();
     this.cam=new T.PerspectiveCamera(49,1,.009,3);
     this.mat=finishMaterial(light,tex);
     this.light=light;
     this.slots=[null,binoculars(this.mat),camera(this.mat,tex),radio(this.mat),monocular(this.mat),goggles(this.mat)];
     this.scene.add(...this.slots.slice(1));this.slot=1;this.raised=1;this.swing=0;this.pitch=0
  }
  draw(r,cam,player,slot,wear,dt,t){
    const g=this.cam;
    if(slot!==this.slot){this.slot=slot;this.raised=0}
    this.raised=damp(this.raised,1,11.7,dt);
    const aspect=cam.aspect,small=min(1,aspect/.99),move=clamp(player.speed/4.68);
    g.aspect=aspect;g.updateProjectionMatrix();
    let quat=cam.quaternion.clone().invert();
    this.mat.uniforms.keyLight.value.copy(this.light.sun.value).applyQuaternion(quat);
    const h=player.cycle;
    this.swing=damp(this.swing,clamp(wrap((this.yaw0??player.yaw)-player.yaw)*.46,-.036,.036),14.,dt);
    this.pitch=damp(this.pitch,clamp((this.p0??player.pitch)-player.pitch,-.03,.03),14.,dt);
    this.yaw0=player.yaw;this.p0=player.pitch;
    const shift=this.swing+.009*sin(h*.5)*move;
    const lift=this.pitch*.49+.005*cos(h)*move+.00186*sin(t*1.53)+min(.014,player.flex*.5);
    for(let k=1;k<=5;k++)this.slots[k].visible=k===slot||k===5&&wear>0;
    let m=this.slots[slot],x0=[0,.176,.213,.184,.163][slot],y0=[0,-.127,-.159,-.176,-.132][slot],z0=[0,-.514,-.604,-.612,-.501][slot];
    m.scale.setScalar(small);
    m.position.set(x0*min(1,aspect*.663)+shift,y0-.113*(1-small)-.142*(1-this.raised)-wear*.34+lift-player.effort*.154,z0+.008*sin(h*.5)*move);
    m.rotation.set([0,.298,.177,-.467,.213][slot]+lift-.337*player.effort,[0,.346,.464,.153,.218][slot]-shift*1.41,-.064+shift*.34-.04*wear,'YXZ');
    if(wear>0){
       const o=this.slots[5];o.scale.setScalar(min(1,.6+small*.4));
       o.position.set(.043*(1-wear),-.333*Math.pow(1-wear,1.68),-.517+wear*.415);
       o.rotation.set(-.266*(1-wear),.194*(1-wear),-.108*(1-wear))
    }
    r.autoClear=false;r.clearDepth();r.render(this.scene,g);r.autoClear=true
  }
}
