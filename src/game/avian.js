import * as T from 'three';
import {v3,PI,TAU,mix,smooth,clamp} from './core.js';
import {Creature} from './creature.js';
const {sin,cos,abs,min,max}=Math;
export const side=s=>s<0?'.R':'.L';
const Q=new T.Quaternion(),axis=v3();
export const pulse=(t,a,b,c,d)=>smooth(a,b,t)*smooth(d,c,t);
export const blink=(t,r)=>pulse(t%r,0,.047,.065,.158)+.774*pulse(t%(r*3),.221,.252,.267,.346);

export function eyelid(r,s,t,x,z){
  Q.setFromAxisAngle(axis.set(z,0,-s*x).normalize(),1.768*t);
  r.apply(r.idx['Lid'+side(s)],Q)
}
export const canopySpecies={
  tit:{size:.087,off:.038,name:'银喉长尾山雀',rate:12.09,air:4.71},
  cockatoo:{size:.494,off:.194,name:'葵花凤头鹦鹉',rate:3.79,air:6.851},
  bubo:{size:.679,off:.297,name:'欧亚雕鸮',rate:2.21,air:5.373}
};
const power={tit:1.008,cockatoo:.876,bubo:.711,goose:.692,swan:.573,heron:.813};
export function flight(r,b,k,t,breath,opening){
  const phase=b.beat,coast=b.coast||0,bank=b.bank,rest=1-opening;
  const brake=b.flare||0,air=opening;
  const work=air*(1.-coast);
  let stroke=cos(phase)+.097*sin(phase*2-.392);
  // On the upstroke, fold the elbow, turn the hand and let the
  // outermost primaries follow the wrist a little later.
  const load=smooth(.047,.972,-sin(phase-.237))*work;
  const stall=brake*air;
  const wet=k==='goose'||k==='swan'||k==='heron',fold=wet?.177:k==='tit'?.341:.233;
  const chop=k==='bubo'?.049:.091;
  const angle=power[k]*work*stroke+air*(.096+.042*sin(t*2.27)*coast)+.249*stall;
  for(const s of [-1,1]){
    const a=side(s),roll=s*bank*air;
    const high=angle+.136*roll+.015*rest*breath;
    r.set('Shoulder'+a,-.04*air+.112*stall,-s*.069*load,s*high);
    r.set('Elbow'+a,-.076*work*sin(phase-.259),s*(.058*air+fold*.747*load),
       s*(.021*air+work*.196*(cos(phase-.53)-stroke)-.101*load));
    r.set('Wrist'+a,-.118*work*sin(phase-.89),s*(.048*air+fold*load-.094*stall),
       s*(.042*air+work*.376*(cos(phase-.963)-stroke)-.126*load+.064*stall));
    r.set('Hand'+a,.042*air-.156*load,s*.071*load,s*work*.096*(cos(phase-1.07)-stroke));
    r.set('Alula'+a,.281*stall+.162*load,s*.061*load);
    for(let j=0;j<4;j++){
       let slip=work*(cos(phase-1.109-.082*j)-stroke);
       r.set('Finger.'+j+a,.016*air+chop*slip,
          -s*(j-1.5)*(.019*air+.032*stall+.017*load),
          s*(.044*slip+air*.013*sin(t*10.746+j*.837+s*.021)))
    }
  }
  for(let i=0;i<8;i++){
    const fan=i-3.5;
    r.set('Tail.0'+i,.014*air*sin(5.283*t+i*.451)+.021*fan*bank,-fan*((k==='tit'?.042:k==='cockatoo'?.064:k==='bubo'?.081:.091)*air+.063*stall),.017*fan*air)
  }
  return stroke*work
}

export class CanopyBird extends Creature{
 pose(b,t){
    const r=this.rig,k=this.kind,owl=k==='bubo',tit=k==='tit';
    const air=b.open,rest=1.-air,flare=b.flare||0;
    const tt=t+this.phase,clock=tt*(owl?.747:tit?1.83:1.061),time=clock%7.337;
    const breath=sin(tt*(owl?2.27:tit?6.03:3.217)+.162*sin(tt*1.926));
    const look=pulse(time,.57,.793,1.876,2.251)-.943*pulse(time,3.102,3.497,5.194,5.603);
    const tip=pulse(time,1.17,1.38,1.886,2.189)+.629*pulse(time,4.013,4.321,4.569,4.813);
    const peck=pulse(time,5.848,6.086,6.169,6.457)*rest;
    const turn=(look*(owl?1.053:.801)+.391*sin(clock*1.397)+.197*cos(tt*2.311))*(1.-air*.921)+b.bank*.162;
    const tuck=air*(1.-flare);
    const lift=smooth(.016,.944,air);
    r.reset();
    const stroke=flight(r,b,k,tt,breath,lift);
    this.motion.step(t,turn,stroke,b);
    const lean=air*(owl?1.082:tit?.752:.842)+b.crouch*.103-.211*flare;
    const C=this.lib.pivots[r.idx.Girdle].p;
    let offY=C.y*(1.-cos(lean))+C.z*sin(lean)-b.crouch*.461;
    let offZ=C.z*(1.-cos(lean))-C.y*sin(lean);
    r.set('Root',lean,0,0,0,offY,offZ);
    r.set('Girdle',-lean*.956);
    r.set('Breast',.0125*breath,0,0,0,.059*breath*rest,.029*breath);
    const head=(.118*sin(clock*2.24)-.117*tip)*rest+.476*peck-.431*b.pitch*air;
    let roll=rest*tip*(owl?.257:.164)*cos(1.68*clock)-b.bank*.614;
    r.set('Nape',-.295*lean+.354*head,.412*turn,.31*roll,0,-.147*peck+.029*breath*rest-(owl?.288*tuck:0),.118*peck+(owl?.316*tuck:0));
    r.set('Skull',-.683*lean+.646*head,.588*turn,.69*roll);
    r.set('Mandible',(.107+.063*cos(tt*23.1))*peck+(!owl?.064*tip*rest:0));
    // A perched long-tailed tit lifts its rectrices to balance. The
    // counterweight leads a peck, then settles as the skull comes back up.
    const balance=tit?.192+.041*breath+.067*look+.053*pulse(time,5.711,6.03,6.144,6.597):.077*breath+.061*look;
    r.set('Rudder',-(owl?.541:tit?.564:.357)*air+.263*flare+rest*balance,b.bank*.271+rest*.077*tip,-b.bank*.476);
    const close=blink(tt,this.cycle);
    for(const s of [-1,1]){
       const a=side(s);
       eyelid(r,s,owl?max(close,.411-.113*tip+.031*sin(tt*1.587+s*.296)-.096*air):close,owl?.149:tit?.707:.811,owl?.987:tit?.705:.583);
       r.set('Thigh'+a,.476*tuck-.23*flare-.171*b.crouch,0,0,0,.414*tuck,.088*flare+.286*tuck);
       r.set('Tarsus'+a,.497*tuck-.095*flare);
       r.set('Digits'+a,.884*tuck+.197*flare);
       if(owl)r.set('Tuft'+a,-.561*air+rest*(.206*tip+.12*sin(tt*2.644+s*.621)-.134),s*turn*.041,s*(.147*tip-.106*air-.073))
    }
    if(k==='cockatoo'){
       const alarm=smooth(4.775,1.846,b.center.distanceTo(this.observer||b.center));
       for(let i=0;i<6;i++){
         const t0=(clock-.019*i+7.337)%7.337;
         const raised=max(.391*alarm,pulse(t0,.836,1.397,2.523,3.533),.67*pulse(t0,4.01,4.341,4.542,4.887));
         r.set('Crest.0'+i,rest*(raised*(1.363-.064*i)+.017*sin(6.274*(clock-.043*i))+.041*breath*raised)-.137*air,turn*.058)
       }
    }
    r.resolve();
    this.u.deployment.value=lift;
    this.mesh.position.copy(b.center);this.mesh.position.y-=C.y*air*this.scale;
    this.mesh.rotation.set(b.pitch,b.yaw,b.bank,'YXZ')
 }
}
