// Character space is metres, facing -Z. The same indexed joint palette
// drives the body, the gloves and equipment, at all three detail levels.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Model,trim,carbon,rubber,metal,brass,inky,leather} from './gearSurface.js';
import {instrument} from './gear.js';
const {sin,cos,PI,abs}=Math;
const coat=0xc8c4bc,seam=0x8a8982,shade=0x93978a,pants=0x4e5043,boot=0x554334,sole=0x211e19;
const web=0x393c32,strap=0x5f604d,canvas=0x806949,olive=0x515342;
const flesh=0xd89c76,blush=0xc48965,lip=0x905843,hair=0x30251e;
const kits=new Map();
function weight(geometry,j){
 const n=geometry.getAttribute('position').count;
 geometry.setAttribute('bone',new T.BufferAttribute(new Uint8Array(n).fill(j),1));
 return geometry
}
class Tailor extends Model{
 constructor(tier){
   super(null,true);this.tier=tier;this.fine=tier===0;this.mid=tier<2;this.j=0
 }
 part(g,...args){super.part(g,...args);weight(this.parts.at(-1),this.j)}
 box(p,size,r,c,f=0,q){
   this.part(this.fine&&r>.0001?new RoundedBoxGeometry(...size,1,r):new T.BoxGeometry(...size),p,c,f,q)
 }
 ball(p,size,c,f=0,q=null,n=14){
    const a=this.fine?n:this.mid?9:6;
    this.part(new T.SphereGeometry(1,a,Math.max(4,Math.floor(a*.63))).scale(...size),p,c,f,q)
 }
 panel(rows,c,f=0,fold=0,warp=null,steps=24){
    // Sections contain height, half-width, half-depth and centre offset.
    // Deform the rings before computing normals so folds catch rim light.
    const n=this.fine?steps:this.mid?12:7,pts=[],faces=[];
    let active=rows;
    if(!this.fine&&rows.length>6)active=rows.filter((r,i)=>i===0||i===rows.length-1||i%(this.mid?2:3)===1);
    for(let i=0;i<active.length;i++){
       const [y,w,d,z=0,x=0,k=0]=active[i];
       for(let j=0;j<n;j++){
          const a=2*PI*j/n;
          const jitter=fold*(.49*sin(5*a+y*13)+.32*cos(8*a-y*15)+.19*sin(3*a-y*22));
          let p=[x+sin(a)*(w+jitter),y+k*cos(a+.71)+fold*sin(4*a+2*y)*.53,z-cos(a)*(d+jitter)];
          if(warp)p=warp(p,a,y);
          pts.push(...p);
          if(!i)continue;
          const l=(i-1)*n+j,r=(i-1)*n+(j+1)%n;
          faces.push(l,l+n,r,r,l+n,r+n)
       }
    }
    const m=(active.length-1)*n;
    for(let j=1;j<n-1;j++)faces.push(0,j,j+1,m,m+j+1,m+j);
    let g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    g.setIndex(faces);g.computeVertexNormals();this.part(g,[0,0,0],c,f)
 }
 welts(path,r,c,f=4){
    if(!this.fine)return;
    const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));
    this.part(new T.TubeGeometry(curve,Math.max(5,path.length*2),r,5,false),[0,0,0],c,f)
 }
}
function parka(m){
 m.j=0;
 m.panel([[-.104,.147,.127,.016],[-.093,.193,.151,.011],[-.055,.211,.15,.01],[.004,.207,.156,.014],[.114,.167,.125,.012]],pants,9,.005);
 m.j=1;
 m.panel([[-.051,.19,.145],[-.033,.223,.168],[.005,.213,.153],[.022,.219,.157],[.063,.214,.145,.001,0,.009],
    [.096,.201,.154,-.007],[.145,.183,.135],[.184,.186,.132,.004,0,.014],[.22,.193,.138],[.253,.192,.134],
    [.325,.199,.151,-.005],[.406,.211,.154,-.008],[.464,.226,.147,.003],[.496,.237,.139],[.53,.219,.122,.005],
    [.56,.194,.101],[.586,.123,.096]],coat,5,.006);
 m.panel([[.038,.218,.164],[.055,.215,.162],[.084,.219,.164],[.096,.218,.163]],web,4,.001);
 m.box([0,.072,-.168],[.091,.044,.018],.006,trim,1);
 m.box([0,.071,-.181],[.046,.028,.009],.003,0x63645b,2);
 m.panel([[.493,.173,.134,.031],[.531,.183,.164,.041],[.58,.156,.136,.056],[.599,.142,.106,.034],
    [.609,.111,.096,.035],[.615,.09,.068,.04]],shade,5,.011);
 m.panel([[.524,.094,.083],[.587,.085,.082],[.643,.063,.066],[.715,.058,.054]],blush,6);
 m.panel([[.51,.115,.111,-.01],[.545,.121,.124,-.019,0,.006],[.57,.113,.119,-.016,0,-.004],
    [.607,.108,.107,-.01],[.63,.097,.099,.002,0,.005],[.647,.091,.09]],0x454b3a,4,.004);
 m.welts([[0,.063,-.17],[0,.113,-.157],[0,.181,-.137],[0,.248,-.141],[0,.318,-.161],[0,.407,-.168],[0,.482,-.153],[0,.522,-.126]],.006,web);
 m.welts([[-.007,.105,-.161],[-.006,.182,-.138],[-.007,.296,-.155],[-.007,.398,-.167],[-.007,.499,-.137]],.002,0xaeac8c);
 // Day pack, bedroll, side compression straps and a folded map pocket.
 m.box([0,.301,.208],[.36,.531,.213],.075,olive,4);
 m.box([0,.299,.272],[.336,.443,.152],.055,canvas,9);
 m.box([0,.491,.265],[.355,.141,.196],.041,0x6b6349,4,[-.065,0,0]);
 m.box([0,.263,.34],[.255,.24,.058],.029,0x776044,4);
 m.box([0,.321,.372],[.078,.044,.007],.003,0xa3845b,4);
 if(m.mid){
    m.box([0,.298,.379],[.051,.006,.005],.001,0x604634);
    m.welts([[-.083,.526,.206],[-.057,.598,.188],[.048,.598,.188],[.085,.526,.209]],.014,web);
    m.welts([[-.138,.18,.35],[-.142,.311,.348],[-.105,.361,.364],[.11,.365,.363],[.142,.29,.35]],.0047,web)
 }
 for(const s of [-1,1]){
    const x=.109*s;
    m.box([x,.406,.361],[.032,.154,.012],.003,web,4,[.018,0,.08*s]);
    m.box([x,.38,.37],[.044,.057,.017],.004,trim);
    m.box([.175*s,.195,.216],[.065,.217,.156],.02,strap,4);
    m.box([.13*s,.519,-.068],[.055,.079,.139],.025,web,4,[.52,0,-s*.15]);
    m.box([.144*s,.401,-.11],[.058,.243,.046],.022,olive,4,[.12,0,s*.021]);
    m.box([.153*s,.266,-.104],[.043,.16,.029],.01,web,4,[-.11,0,s*.14]);
    m.box([.12*s,.55,.038],[.054,.058,.211],.022,olive,4,[.126,0,.1*s]);
    if(!m.mid)continue;
    m.box([x,.398,.377],[.033,.013,.005],.001,0x767264,2);
    m.box([.147*s,.368,-.14],[.058,.035,.012],.005,trim);
    m.box([.146*s,.383,-.15],[.038,.011,.011],.002,0x887658,2);
    m.box([.085*s,.302,-.139],[.083,.109,.02],.009,seam,5,[.054,-s*.39,0]);
    m.box([.085*s,.337,-.146],[.086,.036,.018],.006,coat,5,[.087,-s*.39,0]);
    m.ball([.083*s,.337,-.161],[.006,.006,.004],0x514733,2);
    m.welts([[.138*s,.186,-.103],[.149*s,.397,-.134],[.123*s,.531,-.108],[.125*s,.586,-.036],[.12*s,.571,.086]],.006,strap);
    m.welts([[.057*s,.106,-.155],[.118*s,.151,-.129],[.166*s,.208,-.084]],.004,olive);
    for(const y of [.136,.446])m.box([.17*s,y,.297],[.027,.027,.123],.003,web,4);
    if(s===1){
      m.tube([.192,.244,.239],[.192,.38,.239],.045,.041,0x536d68,2,12);
      m.tube([.192,.375,.239],[.192,.405,.239],.035,.035,trim,1,12)
    }
 }
 m.box([0,.425,-.168],[.254,.021,.014],.004,web,4);
 m.box([.035,.422,-.18],[.052,.03,.015],.004,trim,1);
 m.box([.059,.425,-.191],[.011,.022,.004],.001,0xc88945)
}
function portrait(m){
 // Eye level is y=0. The slightly flattened front, temples, cheek and jaw
 // are profiled separately; face and soft hat remain distinct in silhouette.
 m.j=2;
 m.panel([[-.127,.029,.035,-.046],[-.119,.048,.056,-.036],[-.104,.061,.076,-.021],
    [-.079,.072,.086,-.011],[-.054,.078,.093,-.005],[-.032,.081,.094,-.004],
    [-.016,.083,.095,-.004],[.003,.083,.094,-.002],[.018,.083,.099,-.001],
    [.055,.084,.099,.004],[.081,.078,.085,.012],[.1,.05,.058,.019],[.113,.019,.031,.017]],
    flesh,6,0,([x,y,z],a)=>[x,y,z-.008*sin(a*2)**2*Math.max(0,cos(a))],38);
 m.panel([[-.09,.067,.068,.036],[-.06,.083,.084,.024],[.014,.092,.104,.011],[.052,.086,.099,.016],[.102,.046,.058,.008]],hair,7,.002,
   ([x,y,z],a,h)=>[x,y+Math.max(0,cos(a))**2*Math.max(.06-h,0)*.98,z+.035*Math.max(0,cos(a))],30);
 for(const side of [-1,1]){
    const x=side*.083;
    m.ball([x,-.025,-.002],[.016,.032,.019],blush,6,[.17,0,-.103*side]);
    if(!m.mid)continue;
    m.ball([side*.092,-.021,-.009],[.006,.018,.012],0x9d5e4c,6);
    m.ball([x*.91,-.003,-.038],[.008,.027,.012],hair,7);
    m.ball([side*.034,.018,-.096],[.026,.004,.004],hair,7,[0,.24*side,.19*side]);
    m.ball([side*.033,0,-.096],[.016,.0075,.006],0xd4c5a7);
    m.ball([side*.033,0,-.1],[.006,.006,.0032],0x312523,8);
    m.ball([side*.012,-.042,-.101],[.008,.006,.008],blush,6);
    // Slim, curved, polarized field glasses.
    m.ball([side*.038,.0002,-.098],[.0362,.026,.011],trim,1,[.075,.308*side,.071*side],20);
    m.ball([side*.0395,0,-.101],[.033,.023,.01],0x29312f,3,[.083,.31*side,.08*side],20);
    m.tube([side*.066,.007,-.088],[side*.088,.009,-.004],.0045,.0027,carbon,1,8);
    m.welts([[side*.038,.024,-.105],[side*.071,.019,-.088],[side*.086,.016,-.039],[side*.091,.007,-.001]],.0035,trim,2)
 }
 if(m.mid){
    m.box([0,.009,-.107],[.026,.007,.009],.002,carbon);
    m.panel([[-.051,.012,.009,-.102],[-.045,.017,.017,-.105],[-.038,.013,.018,-.106],
       [-.029,.012,.016,-.105],[.006,.009,.011,-.094],[.018,.013,.007,-.093]],flesh,6,0,null,14);
    m.ball([0,-.071,-.098],[.026,.004,.008],lip,6);
    m.ball([0,-.078,-.098],[.022,.005,.008],0xc4765d,6);
    m.welts([[-.025,-.072,-.098],[-.011,-.073,-.106],[0,-.072,-.105],[.012,-.073,-.106],[.025,-.072,-.098]],.00125,0x703329);
    m.welts([[-.081,-.024,0],[-.076,-.09,-.033],[-.036,-.138,-.072],[0,-.164,-.092],[.052,-.131,-.071],[.082,-.012,-.012]],.0021,web)
 }
 // The brim has a downturned edge and curled sides.
 const curl=([x,y,z],a)=>[x,y-.012*cos(2*a)+.003*sin(5*a),z];
 m.panel([[.042,.101,.122],[.035,.154,.171,.011],[.033,.17,.19,.009],[.04,.172,.19,.009],[.05,.13,.157,.01],
    [.053,.093,.115]],0x9b8862,4,0,curl,38);
 m.panel([[.049,.098,.115],[.056,.104,.119],[.087,.1,.118],[.114,.088,.101,.007],
    [.126,.069,.082,.012],[.123,.039,.059,.011],[.12,.005,.01,.009]],0xa08b65,4,.002,null,30);
 m.panel([[.05,.105,.121],[.074,.104,.12],[.08,.103,.12]],0x504839,4,.0008);
 if(m.mid){
    for(const s of [-1,1]){
       m.ball([.1*s,.093,.007],[.003,.005,.005],0x37342b,2);
       m.ball([.1*s,.091,.029],[.003,.005,.005],0x37342b,2);
       m.box([.066*s,.071,-.095],[.018,.021,.006],.001,0x786341,4,[0,s*.64,0])
    }
    m.box([.003,.081,-.12],[.04,.023,.004],.001,0x62583b,4);
    m.box([.005,.082,-.124],[.022,.007,.003],.001,0xcab484)
 }
}
function legs(m,s){
 // Positive y is the long axis of each limb and follows its IK chain.
 m.j=s<0?3:6;
 m.panel([[-.06,.082,.094],[.007,.103,.112],[.083,.105,.115],[.18,.101,.103],[.208,.092,.104,0,0,.01],
    [.274,.092,.093],[.351,.079,.082],[.38,.087,.089],[.413,.077,.079],[.458,.08,.074],[.477,.069,.063]],
    pants,9,.005);
 if(m.mid){
    m.box([s*.089,.23,.005],[.038,.16,.137],.016,0x5c5c48,9);
    m.box([s*.109,.173,.004],[.017,.055,.137],.005,0x676756,9,[0,0,.069*s]);
    m.welts([[s*.082,.072,0],[s*.098,.125,0],[s*.108,.245,.003],[s*.086,.351,0],[s*.077,.431,.003]],.003,web)
 }
 m.j++;
 m.panel([[-.046,.054,.062],[.004,.077,.076],[.039,.076,.074],[.088,.07,.076],[.123,.072,.077],
    [.174,.075,.071],[.231,.064,.065],[.32,.057,.057],[.349,.06,.059],[.377,.058,.052],[.43,.047,.049]],0x484b40,9,.005);
 m.j++;
 m.box([0,-.054,-.05],[.131,.052,.29],.025,sole,1);
 m.box([0,-.025,-.053],[.132,.045,.281],.021,0x413b32,4);
 m.ball([0,-.007,-.064],[.065,.059,.129],boot,4);
 m.panel([[-.045,.058,.085],[0,.067,.083],[.033,.065,.071],[.081,.062,.061],[.102,.058,.059]],boot,4,.002);
 if(!m.mid)return;
 m.panel([[.068,.063,.065],[.074,.064,.068],[.096,.063,.064]],0x282624,4);
 m.ball([0,-.027,-.146],[.063,.044,.047],0x373631,1);
 for(let i=0;i<5;i++){
    const z=-.126+i*.015,y=.032+i*.009;
    m.tube([-.036,y,z],[.036,y+.004,z+.009],.0036,.0031,0x94774a,4,6);
    m.box([0,-.079,-.161+i*.057],[.123,.014,.026],.006,rubber,1)
 }
}
function arms(m,s){
 m.j=s<0?9:11;
 m.panel([[-.071,.044,.053],[-.057,.073,.076],[-.026,.087,.084],[.03,.089,.085],[.087,.076,.076],
    [.17,.071,.072],[.197,.068,.073,0,0,.016],[.212,.074,.071],[.261,.063,.064],[.298,.066,.064],
    [.316,.059,.061],[.344,.05,.054]],coat,5,.004);
 if(m.mid){
    m.welts([[.074*s,.011,.027],[s*.077,.087,.025],[s*.069,.175,.013],[s*.066,.239,.014],[s*.051,.304,.026]],.0025,olive);
    m.box([s*.081,.086,0],[.012,.084,.087],.003,seam,5);
    m.box([s*.088,.081,0],[.005,.044,.059],.002,olive,4);
    m.box([s*.091,.08,0],[.005,.017,.035],.001,0xb59862,4)
 }
 m.j++;
 m.panel([[-.031,.056,.057],[0,.067,.068],[.022,.065,.064],[.052,.071,.069],[.072,.064,.062],
    [.106,.061,.06],[.179,.056,.057,0,0,.012],[.223,.052,.049],[.258,.054,.051],[.291,.047,.048]],
    coat,5,.004);
 m.panel([[.242,.057,.056],[.258,.057,.056],[.284,.052,.053],[.292,.053,.051]],shade,5,.001);
 m.panel([[.286,.051,.049],[.302,.048,.048],[.319,.042,.044]],web,4,.001);
 if(m.mid)m.tube([0,.253,0],[0,.269,0],.058,.058,0x434538,4,12)
}
export function bodyShape(tier){
 const id='actor'+tier;
 if(kits.has(id))return kits.get(id);
 const m=new Tailor(tier);
 parka(m);portrait(m);
 for(const s of [-1,1]){legs(m,s);arms(m,s)}
 const body=mergeGeometries(m.parts);
 body.boundingSphere=new T.Sphere(new T.Vector3(0,.97,0),1.43);
 kits.set(id,body);return body
}
export function kitShape(tool,tier){
 const id='kit'+tool+'_'+tier;
 if(kits.has(id))return kits.get(id);
 const m=new Tailor(tier);
 m.j=13;
 const detailed=tier===0;
 if(detailed)m.parts.push(weight(instrument(tool),13));
 else{
    if(tool===1){
       for(const s of [-1,1])m.disc(.043*s,0,-.019,.041,.181,web,1,10);
       m.box([0,.003,0],[.127,.038,.07],.005,web,1)
    }
    if(tool===2){
       m.box([0,0,0],[.193,.143,.079],.015,carbon,1);
       m.disc(0,0,-.174,.061,.294,0xc6c1ac,0,14);
       for(const z of [-.134,-.264,-.32])m.disc(0,0,z,.063,.052,trim,1,14);
       m.disc(0,0,-.35,.053,.01,0x114343,3,10)
    }
    if(tool===3)m.box([0,0,0],[.216,.143,.065],.006,carbon,1);
    if(tool===4)m.disc(0,0,-.02,.054,.257,web,1,12);
    for(const s of [-1,1]){
       if(tool===4&&s<0)continue;
       const barrel=s===-1&&tool===2;
       m.ball([s*(barrel?.054:tool===4?.061:.093),barrel?-.045:-.025,barrel?-.139:0],[.042,.066,.045],leather,4)
    }
 }
 if(tool===3){
    m.j=14;
    if(detailed)m.parts.push(weight(instrument(5),14));
    else m.box([0,0,-.021],[.226,.109,.113],.02,carbon,1);
    // A retaining strap and a pair of antennae distinguish the pilot.
    m.box([0,.004,.146],[.185,.035,.064],.016,carbon,1);
    for(const s of [-1,1]){
       m.box([s*.096,0,.088],[.018,.043,.17],.006,rubber,4);
       m.box([s*.053,0,-.082],[.082,.079,.012],.005,0x222c2b,1);
       m.box([s*.074,.009,-.091],[.024,.005,.009],.002,s>0?0x74b9a8:0xe6834e,2)
    }
 }
 if(tool===4){
    m.j=15;
    m.ball([0,0,0],[.039,.08,.055],leather,4);
    if(m.mid)for(let i=0;i<4;i++)m.ball([.008,-.06,-.038+i*.024],[.021,.048,.014],leather,4)
 }
 const kit=mergeGeometries(m.parts);
 kit.boundingSphere=new T.Sphere(new T.Vector3(0,1.38,0),1.18);
 kits.set(id,kit);return kit
}
