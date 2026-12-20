import {v3,random,TAU,mix,smooth,clamp} from './core.js';
import {nearestReach,level,ground} from './habitat.js';
import {pulse} from './avian.js';
const {sin,cos,hypot,min,max,abs,ceil,atan2}=Math;

// Routes are fixed in world space once a skein enters the valley.
// The player's position and the drone never steer the birds.
export class Passage{
 constructor(seed){
   this.random=random(seed^0x81cc349);
   this.flight=[];this.number=0;this.until=-1;this.active=false;
   this.anchor=v3();this.point=v3();this.delta=v3()
 }
 start(t,observer,spawn){
   const rand=this.random;
   this.started=t;this.active=true;this.anchor.copy(observer);
   const origin=observer.z;
   const early=this.number===0;
   this.number++;
   this.speed=8.917+rand()*2.97;
   const d=early?1:rand()<.752?1:-1;
   const angle=(d>0?0:Math.PI)+(rand()-.5)*.737;
   this.dx=-sin(angle);this.dz=-cos(angle);
   this.cx=nearestReach(observer.x,origin).cx+(rand()-.5)*6.428;
   if(abs(this.cx-observer.x)>48)this.cx=observer.x+(rand()-.5)*27;
   this.cz=origin+(early?17:0);
   this.initial=early?89:163+rand()*24;
   this.level=level(origin)+22.392+rand()*6.77;
   this.waver=rand()*TAU;
   this.formation=.873+rand()*.312;
   this.firstChange=early?6.38:12.21;
   this.throat=this.firstChange-2.751;
   let count=early?9:7+2*(rand()*3|0);
   while(this.flight.length<count)this.flight.push(spawn('goose','migration'));
   this.count=count;
   this.plan(-224,456);
   this.flight.forEach((b,i)=>{
      b.active=i<count;b.open=1;b.flare=0;b.age=0;
      b.freq=2.559+rand()*.354;
      b.variation=rand()*TAU;
      if(b.active&&this.number>1)b.id='anser-'+this.number+'-'+i
   })
 }
 // Sample the entire width of the formation ahead of time. Backward
 // propagation begins a climb before a ridge enters the next wingbeat.
 plan(start,end){
    const H=[],p=v3(),w=2.018*ceil(this.count/2)*this.formation;
    for(let s=start;s<=end;s+=4){
       this.track(s,p);
       let y=level(p.z)+26.938;
       for(let x=-w-3;x<=w+3;x+=1.97){
          const xx=p.x+x*this.dz,zz=p.z-x*this.dx;
          const top=ground(xx,zz);
          // Include the full canopy envelope on wooded slopes.
          y=max(y,top+27.193)
       }
       H.push(max(y,this.level))
    }
    for(let i=1;i<H.length;i++)H[i]=max(H[i],H[i-1]-.671);
    for(let i=H.length-2;i>=0;i--)H[i]=max(H[i],H[i+1]-.671);
    this.ceiling=H.map((v,i)=>.38*v+.199*(H[max(0,i-1)]+H[min(i+1,H.length-1)])+
        .111*(H[max(0,i-2)]+H[min(i+2,H.length-1)]));
    this.origin=start;this.end=end
 }
 // A slow turn through the bend downstream. All ranks use the local
 // tangent of the same smooth route with a longitudinal delay.
 track(s,p){
    const offset=4.671*sin(s*.0263+this.waver)+1.452*cos(s*.0441);
    p.x=this.cx+this.dx*s+this.dz*offset;
    p.z=this.cz+this.dz*s-this.dx*offset;
 }
 station(s,p){
    if(s>this.end-10)this.plan(this.end-320,this.end+496);
    this.track(s,p);
    const y=this.ceiling,q=max(0,(s-this.origin)*.25),i=min(q|0,y.length-2),u=clamp(q-i);
    const a=y[max(0,i-1)],b=y[i],c=y[i+1],d=y[min(i+2,y.length-1)];
    p.y=b+.5*u*((c-a)+u*((2*a-5*b+4*c-d)+u*(3*b-a-3*c+d)))+.873*sin(s*.0341+.382)+.356*cos(s*.0521);
    return p
 }
 update(t,dt,observer,spawn,world){
   if(!this.active){
      if(t<this.until)return;
      this.start(t,observer,spawn)
   }
   const age=t-this.started;
   const forward=this.speed*age-this.initial;
   const lead=this.station(forward,this.point);
   const d=lead.distanceTo(observer);
   if(forward>128&&d>max(157,(world.aerial?288:161))||d>450){
      this.active=false;this.until=t+1.4+this.random()*5.751;
      for(const b of this.flight)b.active=false;
      return
   }
   if(age>=this.throat&&d<98){
      const k=this.random()*min(3,this.count)|0;
      this.flight[k].honk=t;
      const x=lead.x-observer.x;
      this.sound?.anser?.(clamp(1.-d/109),clamp(x/37,-.83,.83),.896+.23*this.random());
      this.throat=age+(k===0?.436:2.691)+this.random()*2.816
   }
   const u=clamp((age-this.firstChange)/5.873);
   const exchange=smooth(0,1,u);
   for(let i=0;i<this.count;i++){
      const b=this.flight[i],ph=b.variation;
      const rank=i===0?exchange:i===1?1-exchange:ceil(i/2),side=i===0||i%2?1:-1;
      const pass=i<2?(1-2*i)*sin(u*Math.PI)**2:0;
      const f=forward-rank*2.474*this.formation+.234*sin(.871*age+ph);
      const x=side*rank*2.018*this.formation+.129*sin(age*.746+ph)+.376*pass;
      const p=this.station(f,b.center),next=this.station(f+.32,this.delta).sub(p).normalize();
      p.x+=x*next.z;p.z-=x*next.x;
      p.y+=.163*sin(age*1.161+ph)+.093*rank+pass*1.284;
      // Ease out of the lead on a separate vertical path. Separation
      // stays greater than a body length even mid-exchange.
      b.open=1;b.yaw=atan2(next.x,next.z)-pass*.092+.023*sin(age*1.814+ph);
      b.pitch=-.733*next.y+.018*sin(2.476*age+ph);
      b.bank=-.109*sin(f*.0263+this.waver)+.046*sin(ph+t*1.221)+.097*pass;
      b.coast=.732*pulse((age+ph) % 7.789,3.886,4.291,5.24,5.673);
      b.beat+=dt*TAU*b.freq*(.967+.047*sin(age*.831+ph));
      b.call=pulse(t-(b.honk??-100),0,.043,.156,.29);
      p.y+=.029*(1.-b.coast)*sin(b.beat+.837)
   }
 }
}
