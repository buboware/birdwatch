import {clamp,random} from './core.js';
import {nearestReach,level,broad} from './habitat.js';
export class RiverSound{
  constructor(){this.muted=false;this.next=0}
  pause(value){
    this.paused=value;
    if(value){if(this.ctx)this.ctx.suspend().catch(()=>{})}
    else if(this.ctx&&!document.hidden)this.start()
  }
  start(){
    if(this.muted||this.paused)return;
    if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
    const Engine=window.AudioContext||window.webkitAudioContext;if(!Engine)return;
    try{
      const c=this.ctx=new Engine(),r=random(57451);
      this.master=c.createGain();this.master.gain.value=.001;this.master.connect(c.destination);
      this.master.gain.setTargetAtTime(.58,c.currentTime,.37);
      const buf=this.buf=c.createBuffer(2,5*c.sampleRate,c.sampleRate);
      for(let j=0;j<2;j++){
        let d=buf.getChannelData(j);for(let k=0;k<d.length;k++)d[k]=2*r()-1
      }
      this.pan=c.createStereoPanner();this.pan.connect(this.master);
      this.river=this.continuous(736,1.2,.11,.074,this.pan);
      this.bubbles=this.continuous(4251,.82,.052,.317,this.pan);
      this.leaves=this.continuous(264,.48,.103,.087,this.master);
      this.motor=c.createGain();this.motor.gain.value=0;this.motor.connect(this.master);
      this.rotors=[0,1,2].map(i=>{let osc=c.createOscillator();osc.type=i?'sine':'triangle';osc.connect(this.motor);osc.start();return osc});
      this.continuous(7690,2.9,.016,.46,this.master)
    }catch{this.ctx=null}
  }
  continuous(hz,q,level,freq,out){
     let c=this.ctx,s=c.createBufferSource();s.buffer=this.buf;s.loop=true;
     let b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=hz;b.Q.value=q;
     let g=c.createGain();g.gain.value=level;
     s.connect(b);b.connect(g);g.connect(out);
     let mod=c.createOscillator(),amp=c.createGain();mod.frequency.value=freq;amp.gain.value=level*.21;mod.connect(amp).connect(g.gain);mod.start();s.start(0,4.7*Math.random());return g.gain
  }
  toggle(){
    this.muted=!this.muted;if(!this.muted)this.start();
    if(this.ctx)this.master.gain.setTargetAtTime(this.muted?0:.58,this.ctx.currentTime,.071)
  }
  burst(hz,gain,len,delay=0,end=hz*.45,q=.91){
     let c=this.ctx;if(!c||this.muted)return;
     let s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+delay;
     b.type='bandpass';b.frequency.setValueAtTime(hz,t);b.frequency.exponentialRampToValueAtTime(end,t+len);b.Q.value=q;
     g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(gain,t+len*.114);g.gain.exponentialRampToValueAtTime(.00012,t+len);
     s.buffer=this.buf;s.connect(b).connect(g).connect(this.master);s.start(t,Math.random()*3.6,len+.011)
  }
  anser(weight,pan,ratio){
    const c=this.ctx;if(!c||this.muted||weight<.054)return;
    const sink=c.createStereoPanner(),env=c.createGain(),t=c.currentTime;
    sink.pan.value=pan;sink.connect(this.master);env.connect(sink);
    const a=weight*.034;
    env.gain.setValueAtTime(.00001,t);
    env.gain.exponentialRampToValueAtTime(a,t+.049);
    env.gain.exponentialRampToValueAtTime(a*.633,t+.159);
    env.gain.exponentialRampToValueAtTime(.00001,t+.379);
    for(let i=1;i<=6;i++){
       const v=c.createOscillator(),g=c.createGain(),pitch=ratio*(i+.004*i*i);
       v.frequency.setValueAtTime(346*pitch,t);
       v.frequency.exponentialRampToValueAtTime(551*pitch,t+.083);
       v.frequency.exponentialRampToValueAtTime(501*pitch,t+.173);
       v.frequency.exponentialRampToValueAtTime(311*pitch,t+.347);
       g.gain.value=[.327,.943,.522,.166,.072,.043][i-1];
       v.connect(g).connect(env);v.start(t);v.stop(t+.388)
    }
  }
  step(wet,p){
    let f=.95+Math.random()*.15;
    this.burst(147*f,p*.92,.184,0,61*f);
    if(wet){this.burst(1540,.363*p,.36,.021,415);this.burst(4732,.09*p,.22,.079,1856);this.burst(475,.37*p,.27,.072,1642,3.6)}
    else{this.burst(1214*f,p*.115,.213,.027,392);this.burst(5462*f,p*.062,.169,.012,1209)}
  }
  update(cam,quad){
    let c=this.ctx;if(!c||this.muted)return;
    const {x,y,z}=cam.position,reach=nearestReach(x,z),d=reach.cx-x,dist=Math.max(0,Math.abs(d)-reach.bw*.92)*.95+Math.abs(y-level(z))*.63;
    let strength=1/(1+.127*dist*dist),n=c.currentTime;
    this.river.setTargetAtTime(.034+.19*strength+.112*strength*Math.exp(-.068*(z+11.36)**2),n,.26);this.bubbles.setTargetAtTime(.023+.067*strength,n,.19);
    this.pan.pan.setTargetAtTime(clamp(d*cam.matrixWorld.elements[0]*(.241-.169*broad(z)),-.73,.73),n,.21);
    let m=quad&&!quad.crashed?quad.motors:0;
    this.motor.gain.setTargetAtTime(m>0?.019+m*.056:0,n,.059);
    for(let i=0;i<this.rotors.length;i++)this.rotors[i].frequency.setTargetAtTime((84+m*359)*(i===2?2.031:1+.019*i)+Math.sin(n*21+i)*m*4,n,.038);
  }
}
