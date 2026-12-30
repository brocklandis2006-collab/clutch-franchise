// ===== The match engine. Everything happens on the map: sight lines, sound, bullets, grenades, the bomb. No drawing here. =====
// side 0 = team A, side 1 = team B. "T" attacks and plants, "CT" defends.
// side: who can buy it (none = both). sil: quiet, no streak. zoom: scope. pel: pellets.
const W0=(n,t,price,dmg,ap,rpm,mag,rel,sp,mv,rc,rng,rew,spd,x)=>Object.assign({n,t,price,dmg,ap,rpm,mag,rel,sp,mv,rc,rng,rew,spd,auto:0},x||{});
const WP={
 pike:W0("USP .45","pistol",0,35,.5,330,12,2.1,.0102,.05,.007,26,300,1,{side:"CT",sil:1,d:"Quiet starting pistol. Small magazine, kills with one clean headshot."}),
 marsh:W0("HK P2000","pistol",0,34,.5,340,13,2.1,.0115,.045,.007,24,300,1,{side:"CT",d:"The other defender's pistol. One more round, no silencer."}),
 tac:W0("Glock 17","pistol",0,30,.47,370,17,2.2,.0118,.045,.007,22,300,1,{side:"T",d:"Attackers start with this. Seventeen rounds to spray at close range."}),
 cub:W0("SIG P250","pistol",300,38,.64,340,13,2.1,.0112,.045,.008,24,300,1,{d:"Cheap step up against armor."}),
 twins:W0("Twin Beretta 92s","pistol",300,36,.57,480,30,3.6,.0155,.04,.007,20,300,1,{d:"One in each hand. Thirty rounds, slow reload."}),
 sabre:W0("FN Five-seveN","pistol",500,32,.91,400,20,2.1,.0112,.04,.006,24,300,1,{side:"CT",d:"Goes through armor like it isn't there."}),
 rattler:W0("TEC-9","pistol",500,33,.9,460,20,2.4,.0135,.022,.008,20,300,1,{side:"T",d:"Accurate on the run. Made for rushing."}),
 comet:W0("CZ 75 Auto","pistol",500,31,.78,600,16,2.7,.0145,.05,.011,18,100,1,{auto:1,d:"Fully automatic, sixteen rounds. Over in a second and a half."}),
 marshal:W0("S&W 327","pistol",600,86,.93,95,8,2.4,.0078,.11,.02,34,300,.95,{d:"Heavy revolver. Slow trigger, huge hit."}),
 anvil:W0("Desert Eagle","pistol",700,56,.9,200,7,2.2,.0092,.09,.02,34,300,.96,{d:"The hand cannon. One shot to the head ends anyone."}),
 hornet:W0("MAC-10","smg",1050,29,.575,800,30,2.4,.0205,.02,.0042,13,600,1,{side:"T",auto:1,d:"Cheap, fast, loose. For running into people."}),
 brick:W0("UMP45","smg",1200,35,.65,600,25,2.6,.0165,.032,.005,15,600,.94,{auto:1,d:"Slow and heavy hitting. Best value against armor."}),
 swift:W0("MP9","smg",1250,26,.6,857,30,2.1,.0175,.022,.0042,15,600,1,{side:"CT",auto:1,d:"Quick and steady while moving."}),
 keg:W0("PP-19 Bizon","smg",1400,27,.575,750,64,2.6,.0185,.028,.0036,14,600,.95,{auto:1,d:"Sixty-four rounds. Forget reloading."}),
 wasp:W0("MP7","smg",1500,29,.625,750,30,3,.0155,.03,.0044,17,600,.94,{auto:1,d:"Balanced. Holds up at medium range."}),
 hush:W0("MP5SD","smg",1500,27,.625,750,30,3,.0152,.03,.0042,17,600,.95,{auto:1,sil:1,d:"Silenced. They won't know where it came from."}),
 loom:W0("P90","smg",2350,26,.69,857,50,3.2,.0165,.028,.0038,18,300,.93,{auto:1,d:"Fifty rounds from a clear magazine on top."}),
 drover:W0("Benelli Nova","shotgun",1050,26,.5,68,8,3.2,.045,.015,.01,10,900,.9,{pel:9,d:"Pump action. Deadly up close."}),
 stub:W0("Sawed-off 870","shotgun",1100,32,.75,70,7,3.2,.062,.015,.01,7,900,.86,{side:"T",pel:8,d:"Sawed short. One room, one shot."}),
 boxer:W0("MAG-7","shotgun",1300,30,.75,71,5,2.6,.046,.015,.01,9,900,.9,{side:"CT",pel:8,d:"Box magazine. Hits hardest at the door."}),
 thresher:W0("Benelli M4","shotgun",2000,20,.8,171,7,2.9,.044,.012,.012,10,900,.88,{pel:6,d:"Automatic shotgun. Holds a hallway alone."}),
 mule:W0("IWI Negev","mg",1700,35,.71,800,150,5.7,.0205,.12,.0024,30,300,.6,{auto:1,d:"Never lets go. Good for blocking a door."}),
 anchor:W0("M249","mg",5200,32,.8,750,100,5.7,.0145,.12,.0034,34,300,.78,{auto:1,d:"Belt-fed. Heavy, expensive, a lot of fun."}),
 jackal:W0("Galil AR","rifle",1800,30,.775,660,35,2.8,.0098,.1,.0052,40,300,.86,{side:"T",auto:1,d:"Budget rifle. Big magazine."}),
 ranger:W0("FAMAS","rifle",1950,30,.7,660,25,3,.0095,.1,.005,40,300,.88,{side:"CT",auto:1,d:"The affordable defender's rifle."}),
 volk:W0("AK-47","rifle",2700,36,.775,600,30,2.5,.0082,.11,.0058,48,300,.87,{side:"T",auto:1,d:"The attacker's classic. One headshot, helmet or not."}),
 sentry:W0("M4A1","rifle",2900,33,.7,660,30,3,.0078,.1,.0048,48,300,.9,{side:"CT",auto:1,d:"Steady and accurate. The defender's standard."}),
 whisper:W0("Honey Badger","rifle",2900,38,.7,600,20,3,.0072,.1,.0044,48,300,.9,{side:"CT",auto:1,sil:1,d:"Silenced rifle. Twenty rounds, so make them count."}),
 talon:W0("SIG SG 553","rifle",3000,30,1,545,30,2.8,.0066,.1,.005,52,300,.84,{side:"T",auto:1,zoom:1,d:"Scoped. Ignores armor completely."}),
 bishop:W0("Steyr AUG","rifle",3300,28,.9,600,30,3.8,.0066,.1,.0046,52,300,.88,{side:"CT",auto:1,zoom:1,d:"Scoped rifle for long angles."}),
 kestrel:W0("Steyr Scout","sniper",1700,88,.85,48,10,3.4,.0035,.05,.02,99,300,.95,{zoom:1,d:"Light and mobile. Kills only on a headshot."}),
 longbow:W0("AWM","sniper",4750,115,.975,41,5,3.6,.002,.2,.03,99,100,.8,{zoom:1,d:"One shot. Anywhere above the legs."}),
 drumlin:W0("G3SG/1","sniper",5000,80,.825,240,20,4.7,.0046,.18,.012,99,300,.86,{side:"T",zoom:1,d:"Automatic sniper. Nobody likes you."}),
 halden:W0("FN SCAR-20","sniper",5000,80,.825,240,20,3.1,.0046,.18,.012,99,300,.86,{side:"CT",zoom:1,d:"Automatic sniper for the defense."}),
 zap:W0("Taser","zap",200,500,1,60,1,99,.004,.02,.001,4,0,1,{d:"One zap at arm's length. Always enough."})};
for(const k in WP)WP[k].id=k;
const GEAR={vest:["Vest",650,"Soaks up part of every body shot"],helmet:["Vest and helmet",1000,"Also protects the head"],kit:["Defuse kit",400,"Defuse in 4 seconds, not 7"],smoke:["Smoke",300,"Blocks sight for 14 seconds"],flash:["Flash",200,"Blinds anyone looking. Carry two"],he:["Frag",300,"Damage in a small area"],fire:["Firebomb",400,"Burns the floor for 6 seconds"],decoy:["Decoy",50,"Fake gunfire that draws attention"]};
const WTYPES=[["pistol","Pistols"],["smg","Submachine guns"],["shotgun","Shotguns"],["mg","Machine guns"],["rifle","Rifles"],["sniper","Sniper rifles"],["zap","Taser"]];
const NADE={smoke:300,flash:200,he:300,fire:400,decoy:50},ND0=()=>({smoke:0,flash:0,he:0,fire:0,decoy:0});
const STRATS={
 T:{rushA:"Rush A",rushB:"Rush B",execA:"Execute A",execB:"Execute B",splitA:"Split A",splitB:"Split B",default:"Default",fakeA:"Fake A, go B",fakeB:"Fake B, go A",pick:"Play for picks"},
 CT:{std:"Standard 2-1-2",heavyA:"Stack A",heavyB:"Stack B",aggro:"Push for info",midctl:"Hold middle",retake:"Fall back, retake"}};
const STRAT_TIP={rushA:"Everyone runs A at once. Fast, loud, risky.",rushB:"Everyone runs B at once. Fast, loud, risky.",execA:"Gather, smoke the defenders off, hit A together.",execB:"Gather, smoke the defenders off, hit B together.",splitA:"Hit A from two sides at the same moment.",splitB:"Hit B from two sides at the same moment.",default:"Spread out, take space, then pick the weaker site.",fakeA:"Two make noise at A. Three go B once defenders move.",fakeB:"Two make noise at B. Three go A once defenders move.",pick:"Hold angles and wait for an early kill.",std:"Two on each site, one in the middle.",heavyA:"Three on A. B has one man.",heavyB:"Three on B. A has one man.",aggro:"Step out early for information, then fall back.",midctl:"Two in the middle, ready to rotate.",retake:"Play deep, give up space, win it back together."};
const siteOf=k=>k[0]==="c"&&k[1]===":"?null:k==="fakeA"?"B":k==="fakeB"?"A":/A$/.test(k)?"A":/B$/.test(k)?"B":null;
const BUYS={eco:"Save money",force:"Force buy",half:"Light buy",full:"Full buy"};
const LOSS=[1400,1900,2400,2900,3400];
class Match{
 constructor(o){this.o=o;this.map=o.map;this.N=nav(o.map);this.R=mkRng(o.seed??1);this.toWin=o.toWin||13;this.rt=o.roundTime||90;this.bt=o.bombTime||40;this.half=this.toWin-1;
  this.score=[0,0];this.round=0;this.ts=o.startT??0;this.over=false;this.ot=0;this.hist=[];this.ev=[];this.log=[];this.kl=[];this.mom=[0,0];this.tos=[3,3];this.call=[null,null];this.next=[{},{}];this.strHist=[{},{}];this.lossB=[1,1];this.halves=[];this.boost=[0,0];
  this.teams=o.teams.map((t,s)=>({t,s,ag:t.players.slice(0,5).map((p,i)=>this.mkAgent(p,s,i))}));this.ag=[...this.teams[0].ag,...this.teams[1].ag];this.ag.forEach((a,i)=>{a.id=i;a.aw=new Float32Array(10);a.vis=new Uint8Array(10)});this.phase="idle"}
 mkAgent(p,s,slot){const t=this.o.teams[s],c=((t.comfort??55)-55)/100,ch=((t.chem??55)-55)/100,f=(p.form||0)/100,A=p.a,k=1+c*.13+ch*.09+f*.3-(p.tired||0)*.0009;const e=v=>clamp((v*k-28)/70,0.02,1.12);
  return{p,s,slot,name:p.name,role:p.role,e:{aim:e(A.aim),ref:e(A.reflex),spr:e(A.spray),awp:e(A.awp),util:e(A.util),sen:e(A.sense),team:e(A.team),comp:e(A.comp),lead:e(A.lead)},aggr:(A.aggr??50)/100,x:0,y:0,vx:0,vy:0,ang:0,hp:100,ar:0,hel:0,kit:0,money:800,prim:null,sec:"pike",cur:"pike",mag:{},nd:ND0(),st:{k:0,d:0,a:0,dmg:0,hs:0,ok:0,od:0,kast:0,mk:[0,0,0,0,0,0],cl:0,mvp:0,pl:0,df:0,ud:0,fa:0,rd:0,shots:0,hits:0},step:0}}
 isT(s){return s===this.ts}
 emit(t,o){o=Object.assign({},o);o.t=t;o.at=this.time;this.ev.push(o);if(this.ev.length>4000)this.ev.splice(0,2000);return o}
 say(k,o){const e=Object.assign({k,r:this.round,time:this.time},o);this.log.push(e);this.emit("log",{e})}
 alive(s){return this.teams[s].ag.filter(a=>a.hp>0)}
 // ---------- between rounds ----------
 plan(){// opens the buy phase: works out what each side would do on its own
  if(this.over)return;this.round++;this.phase="buy";this.time=0;this.sug=[0,1].map(s=>this.suggest(s));this.rts=[0,1].map(()=>{const n=this.N.sites.A.routes.length,m=+this.R.w({0:4,1:3.2,2:2.8});return[m%n,(m+1+this.R.i(n-1))%n]});for(const s of[0,1])if(s!==this.o.human&&this.tos[s]>0&&this.hist.length>3&&this.hist.slice(-4).every(h=>h.s!==s)&&!this.isPistol()){this.timeout(s);this.aiTo=s}return this.sug}
 avg(s){return this.teams[s].ag.reduce((a,b)=>a+b.money,0)/5}
 suggest(s){const T=this.isT(s),t=this.teams[s],m=this.avg(s),R=this.R,pist=this.isPistol(),last=this.round===this.half*2||this.score[0]===this.toWin-1||this.score[1]===this.toWin-1||this.round===this.half;let have=t.ag.filter(a=>a.prim&&a.hp>0).length;
  let buy=pist?"full":m+have*420>=4100?"full":last?"force":m>=2900?(R()<.55?"half":"force"):m>=2100&&this.lossB[s]>=3&&R()<.35?"force":"eco";if(!pist&&this.lossB[s]===0&&buy==="eco"&&m>1500)buy="force";
  const w={},h=this.strHist[s],bk=t.t.book||{};for(const k in STRATS[T?"T":"CT"]){let v=T?{rushA:.7,rushB:.7,execA:1.5,execB:1.5,splitA:1.1,splitB:1.1,default:2.2,fakeA:.6,fakeB:.6,pick:.8}[k]:{std:3,heavyA:.9,heavyB:.9,aggro:.9,midctl:1.1,retake:.8}[k];
   v*=.7+(bk[k]??50)/100*.8;const q=h[k];if(q)v*=clamp(.65+(q.w+1)/(q.n+2),.5,1.7);
   if(T&&(buy==="eco"||buy==="half")){if(/rush/.test(k))v*=3;if(/exec|fake/.test(k))v*=.4}if(!T&&buy==="eco"&&/heavy/.test(k))v*=2.4;
   if(!T){const e=this.strHist[1-s];let a=1,b=1;for(const z in e){if(siteOf(z)==="A")a+=e[z].n;if(siteOf(z)==="B")b+=e[z].n}if(k==="heavyA")v*=.6+a/(a+b);if(k==="heavyB")v*=.6+b/(a+b)}
   const st=t.t.style;if(st)v*=st[k]??1;w[k]=v}
  return{buy,strat:R.w(w)}}
 isPistol(){return!this.o.noPistol&&(this.round===1||this.round===this.half+1)}
 // ch[s]={buy,strat}
 start(ch){const R=this.R;ch=ch||[{}, {}];this.ch=[0,1].map(s=>Object.assign({},this.sug[s],this.next[s],ch[s]));this.next=[{},{}];this.time=0;this.phase="live";this.bomb={st:"none"};this.nades=[];this.fx=[];this.call=[null,null];this.tl=this.rt;this.kills=[];this.first=null;this.endT=0;this.intel=[new Array(10).fill(null),new Array(10).fill(null)];this.checked=new Map();this.rdDmg={};this.cl=[null,null];this.clN=[0,0];this.noise=[];this.drops=[];
  this.eqv=[0,0];
  for(const t of this.teams){const T=this.isT(t.s),n=this.N,m=n.m,r=T?m.t:m.ct,c=T?n.tS:n.cS,sp=n.spread(c[0],c[1],5);t.ag.forEach((a,i)=>{const live=a.hp>0&&this.round>1&&!this.isPistol();if(!live){a.prim=null;a.pOwn=null;a.sec=this.pis0(a,T);a.ar=0;a.hel=0;a.kit=0;a.zap=0;a.nd=ND0()}
    if(this.isPistol()){a.money=800;a.prim=null;a.sec=this.pis0(a,T);a.ar=0;a.hel=0;a.kit=0;a.nd=ND0()}
    a.hp=100;a.x=sp[i][0]+.5;a.y=sp[i][1]+.5;a.px=a.x;a.py=a.y;a.vx=a.vy=0;a.ang=Math.atan2(MH/2-a.y,MW/2-a.x);a.dead=0;a.tgt=null;a.aw.fill(0);a.vis.fill(0);a.cd=0;a.rel=0;a.rc=0;a.fl=0;a.think=R()*.15;a.plan=[];a.pi=0;a.ord=null;a.hunt=null;a.act=null;a.actT=0;a.stuck=0;a.errL=a.errV=0;a.rk=0;a.ra=0;a.trd=0;a.bomb=0;a.holding=null;a.wait=0;a.thr=0;a.lastHit=-9;a.group=null;a.burst=0;a.str=0;a.dmgBy={};a.hurt=0;a.look=null;a.goal=null;a.run=1;a.saw=-9;a.fell=0;a.sv=0;a.flee=0;a.fake=0;a.hid=null;a.flank=0;a.rotAt=0;a.gp=null;a.ppSwap=99;a.toPl=0;a.toDf=0;a.fetch=0;a.rotTo=null;a.stg=null;a.flBy=null;a.seenAt=null;a.lastSafe=null;a.backP=null;a.st.rd++})}
  if(this.isPistol()&&this.round>1)this.lossB=[1,1];
  for(const t of this.teams){const wn=this.ch[t.s].want||{};t.ag.forEach(a=>a.want=wn[a.slot]||null);const R0=this.R;this.R=this.buyR(t.s);const p0=t.ag.map(a=>a.prim);this.buy(t.s,this.ch[t.s].buy);this.R=R0;t.ag.forEach((a,i)=>{if(a.prim!==p0[i])a.pOwn=null});t.ag.forEach(a=>{a.want=null;a.arW=a.ar>0?this.round:0;a.lastShot=-9;a.cur=a.prim||a.sec;a.mag={[a.sec]:WP[a.sec].mag};if(a.prim)a.mag[a.prim]=WP[a.prim].mag;this.eqv[t.s]+=this.worth(a)})}
  for(const s of[0,1]){const k=this.ch[s].strat;this.strHist[s][k]=this.strHist[s][k]||{n:0,w:0};this.strHist[s][k].n++}
  this.setT(this.ts,this.ch[this.ts].strat);this.setCT(1-this.ts,this.ch[1-this.ts].strat);this.emit("start")}
 // every player has favorites, worked out from his name
 fav(a,n){let h=7;for(const c of a.name+n)h=Math.imul(h^c.charCodeAt(0),16777619);return((h^h>>>13)>>>0)%1000/1000}
 pis0(a,T){return T?"tac":this.fav(a,"p")<.68?"pike":"marsh"}
 choose(a,l,T){l=l.filter(k=>!WP[k].side||(WP[k].side==="T")===T);let b=l[0],v=-1;for(const k of l){const q=this.fav(a,k)+this.R()*.6;if(q>v){v=q;b=k}}return b}
 buyR(s){return mkRng(this.round*19+s*7+(this.o.seed||1)%99991)}
 worth(a){return(a.prim?WP[a.prim].price:0)+WP[a.sec].price+(a.ar?650:0)+(a.hel?350:0)+(a.kit?400:0)+a.nd.smoke*300+a.nd.flash*200+a.nd.he*300+a.nd.fire*400+(a.nd.decoy||0)*50+(a.zap?200:0)}
 buy(s,kind){const T=this.isT(s),t=this.teams[s],pist=this.isPistol(),R=this.R,sp=(a,c)=>a.money>=c?(a.money-=c,true):false;
  const arm=a=>{if(!a.ar&&sp(a,650))a.ar=100;else if(a.ar<60&&a.ar&&sp(a,650))a.ar=100;if(a.ar&&!a.hel&&sp(a,350))a.hel=1};
  const nades=(a,n)=>{const l=a.role==="support"?["smoke","flash","fire","flash","he"]:a.role==="igl"?["smoke","fire","flash","he"]:a.role==="entry"?["flash","flash","he","smoke"]:a.role==="awp"?["flash","smoke","flash"]:["smoke","flash","fire","he"];for(const k of l){if(n<=0)break;if(a.nd[k]>=(k==="flash"?2:1))continue;if(sp(a,NADE[k])){a.nd[k]++;n--}}};
  const drop=[];let awpers=t.ag.filter(a=>a.prim==="longbow").length;
  for(const a of t.ag){if(a.want){this.shop(a,a.want,T);continue}
   if(pist){if(a.role==="support"){nades(a,2)}else if(!T&&a.role==="igl"&&sp(a,400)){a.kit=1;nades(a,1)}else if(R()<.66)arm(a);else{const k=this.choose(a,["anvil","sabre","rattler","cub","twins","marshal"],T);if(sp(a,WP[k].price)){a.sec=k;nades(a,1)}else arm(a)}continue}
   if(kind==="eco"){if(!a.prim&&WP[a.sec].price<500&&a.money>=2400&&R()<.4){const k=this.choose(a,["anvil","cub","sabre","rattler","comet","twins","marshal"],T);if(sp(a,WP[k].price))a.sec=k}continue}
   const reserve=kind==="half"?1400:0,bud=a.money-reserve,awpOK=a.role==="awp"&&a.e.awp>.25;
   // a saved gun stays: only the bots trade up, and never you
   if(!a.prim||a.slot!==(s===this.o.human?this.o.play:-1)&&((WP[a.prim].t!=="rifle"&&WP[a.prim].t!=="sniper"&&a.money>4300)||(awpOK&&a.prim!=="longbow"&&a.money>=6100&&!awpers))){
    if(kind!=="half"&&awpOK&&a.money>=(kind==="force"?4900:5400)&&!awpers){sp(a,4750);a.prim="longbow";awpers++}
    else if(!a.prim||WP[a.prim].t!=="rifle"){const rf=T?["volk","jackal"]:["sentry","ranger"];if(T?this.fav(a,"tl")>.86&&bud>4200:this.fav(a,"tl")>.88&&bud>4600)rf[0]=T?"talon":"bishop";else if(!T&&this.fav(a,"wh")>.5)rf[0]="whisper";if(a.money>12500&&R()<.16)rf[0]=R()<.5?"anchor":T?"drumlin":"halden";if(bud>=WP[rf[0]].price+1000){sp(a,WP[rf[0]].price);a.prim=rf[0]}else if(bud>=WP[rf[1]].price+650){sp(a,WP[rf[1]].price);a.prim=rf[1]}else if(awpOK&&bud>=2350){sp(a,1700);a.prim="kestrel"}else if(bud>=1900&&kind!=="eco"){const w=this.choose(a,R()<.8?["wasp","hush","brick","hornet","swift","keg"]:["drover","boxer","stub","mule"],T);sp(a,WP[w].price);a.prim=w}else if(bud>=1350&&kind==="force"&&WP[a.sec].price<500){const k=this.choose(a,["anvil","sabre","rattler","comet"],T);if(sp(a,WP[k].price))a.sec=k}}}
   if(a.money-reserve>=650||kind!=="half")arm(a);if(!T&&!a.kit&&a.money-reserve>=900&&(a.role!=="awp"||a.money>2500)&&sp(a,400))a.kit=1;nades(a,Math.floor((a.money-reserve)/420)>3?4:Math.max(0,Math.floor((a.money-reserve)/420)));if(WP[a.sec].price<400&&a.money-reserve>2400&&R()<.5){const k=this.choose(a,["anvil","sabre","rattler","cub"],T);if(sp(a,WP[k].price))a.sec=k}if(a.money>1500&&R()<.06&&sp(a,200))a.zap=1;if(a.money>800&&!a.nd.decoy&&this.fav(a,"dc")>.8&&sp(a,50))a.nd.decoy=1}
  // rich players buy for poor ones
  if(kind==="full"||kind==="force")for(const a of t.ag)if(!a.prim&&!a.want){const g=t.ag.filter(b=>b!==a&&b.prim&&b.money>=3300&&!b.want).sort((x,y)=>y.money-x.money)[0];if(g){const w=T?"volk":"sentry";g.money-=WP[w].price;a.prim=w;arm(a)}}}
 // a hand-picked basket: list of ids, bought in order while the money lasts
 shop(a,l,T){for(const k of l){const w=WP[k];if(w){if(w.side&&(w.side==="T")!==T)continue;if(a.money<w.price)continue;a.money-=w.price;if(k==="zap")a.zap=1;else if(w.t==="pistol")a.sec=k;else a.prim=k}
   else if(k==="vest"){if(a.money>=650&&a.ar<100){a.money-=650;a.ar=100}}else if(k==="helmet"){const c=a.ar>=100?350:1000;if(!a.hel&&a.money>=c){a.money-=c;a.ar=100;a.hel=1}}else if(k==="kit"){if(!T&&!a.kit&&a.money>=400){a.money-=400;a.kit=1}}
   else if(NADE[k]&&a.money>=NADE[k]&&(a.nd[k]||0)<(k==="flash"?2:1)&&Object.values(a.nd).reduce((x,y)=>x+y,0)<4){a.money-=NADE[k];a.nd[k]=(a.nd[k]||0)+1}}}
 // ---------- attack plans ----------
 siteD(s,st){// how many defenders this side thinks are at a site
  const S=this.N.sites[st];let n=0;this.intel[s].forEach((q,i)=>{if(q&&this.ag[i].hp>0&&this.time-q.t<18&&Math.hypot(q.x-S.c[0],q.y-S.c[1])<14)n+=1-(this.time-q.t)/30});return n}
 // a plan drawn on the strategy board: every player gets his own list of steps
 play(k){return k&&k[1]===":"&&k[0]==="c"?(this.o.plays||{})[k.slice(2)]:null}
 custom(a,sl,L){const N=this.N,st=[];let p=[a.x,a.y];for(const q of sl){if(q.w)st.push({wt:q.w});else if(q.k)st.push({th:q.k,x:q.x,y:q.y});else{p=[q.x,q.y];st.push({x:q.x,y:q.y,r:.7})}}const lk=[...sl].reverse().find(q=>q.lx!=null);const l=lk?[lk.lx,lk.ly]:L;st.push({x:p[0],y:p[1],r:.6,hold:1,look:l});a.plan=st;a.pi=0;a.wait=0;return{x:p[0],y:p[1],look:l}}
 setT(s,k){const pl=this.play(k);if(pl){const by=this.byRole(s),N=this.N;this.tac=this.tac||[];const site=pl.site||"A",S=N.sites[site];this.tac[s]={k,s,site,ph:"cust",at:this.time,go:0,clr:0,bk:(this.teams[s].t.book||{})[k]??60};if(this.bomb.st==="none"){const c=by[Math.min(by.length-1,1)];c.bomb=1;this.bomb={st:"held",by:c}}by.forEach((a,i)=>{a.holding=null;const e=this.custom(a,(pl.slots[i]||{st:[]}).st,S.c);const j=S.doors.map((d,q)=>[N.dist(e.x,e.y,d[0],d[1]),q]).sort((x,y)=>x[0]-y[0])[0][1];a.group=site+j;a.stg={x:e.x,y:e.y}});return}const ag=this.alive(s),R=this.R,N=this.N,ord=["entry","support","igl","lurk","awp"],by=ag.slice().sort((a,b)=>ord.indexOf(a.role)-ord.indexOf(b.role));
  const bk=(this.teams[s].t.book||{})[k]??50;const X=this.tac=this.tac||[];const F=this.rt/80;const t={k,s,site:siteOf(k),ph:"setup",at:this.time,go:0,clr:0,bk};X[s]=t;
  // the bomb goes to a steady man, not the first one in
  if(this.bomb.st==="none"){const c=by[Math.min(by.length-1,1)];c.bomb=1;this.bomb={st:"held",by:c}}
  const rt=(a,st,i,stage)=>{const S=N.sites[st],q=S.routes[i],n=ag.filter(b=>b.group===st+i).length;a.group=st+i;const pts=stage?q.p.slice(0,-1):q.p.slice(0,-1);a.plan=pts.map(p=>({x:p[0]+.5,y:p[1]+.5,r:3}));const g=N.spread(S.stage[i][0],S.stage[i][1],5)[n%5];a.stg={x:g[0]+.5,y:g[1]+.5};a.plan.push({x:a.stg.x,y:a.stg.y,r:.6,hold:1,look:[S.doors[i][0]+.5,S.doors[i][1]+.5]});a.pi=0;a.role2=null};
  const md=a=>{a.group="M";const p=N.midR,g=N.spread(p[p.length-1][0],p[p.length-1][1],3)[ag.filter(b=>b.group==="M").length-1]||p[p.length-1];a.plan=[...p.slice(0,-1).map(q=>({x:q[0]+.5,y:q[1]+.5,r:3})),{x:g[0]+.5,y:g[1]+.5,r:.6,hold:1,look:[N.mid[0]+.5,N.mid[1]+.5]}];a.pi=0};
  ag.forEach(a=>{a.group=null;a.plan=[];a.holding=null});const[main,o]=this.rts[s];
  if(/rush/.test(k)){by.forEach(a=>rt(a,t.site,main));t.go=this.time+1;t.fast=1;t.main=main}
  else if(/exec/.test(k)){by.forEach((a,i)=>i===3&&ag.length>3?rt(a,t.site,o):rt(a,t.site,main));t.go=this.time+R.f(20,33)*F;t.main=main}
  else if(/split/.test(k)){by.forEach((a,i)=>rt(a,t.site,i%2?o:main));t.go=this.time+R.f(20,30)*F;t.main=main}
  else if(/fake/.test(k)){const f=t.site==="A"?"B":"A";by.forEach((a,i)=>{if(i===0||i===3)rt(a,f,main);else rt(a,t.site,o)});t.fake=f;t.fkAt=this.time+R.f(14,20)*F;t.go=t.fkAt+R.f(7,10)*F;t.main=o}
  else{const fl=R()<.5;by.forEach((a,i)=>{if(i===3)rt(a,fl?"A":"B",main);else if(i===0)rt(a,fl?"B":"A",o);else md(a)});t.go=this.time+(k==="pick"?R.f(30,40):R.f(20,30))*F}
  if(this.time>5)t.go=this.time+2}
 byRole(s){const o=["entry","support","igl","lurk","awp"];return this.alive(s).slice().sort((a,b)=>o.indexOf(a.role)-o.indexOf(b.role)||a.slot-b.slot)}
 // everybody converges on one site
 commit(s,site,fast){const t=this.tac[s];if(!t||this.bomb.st==="planted")return;t.site=site;t.ph="setup";t.k2=site;const ag=this.alive(s),N=this.N,S=N.sites[site];ag.forEach(a=>a.group=null);ag.forEach((a,i)=>{const j=S.stage.map((p,k)=>[N.dist(a.x,a.y,p[0],p[1]),k]).sort((p,q)=>p[0]-q[0])[0][1];const n=ag.filter(b=>b.group===site+j).length;a.group=site+j;const g=N.spread(S.stage[j][0],S.stage[j][1],5)[n%5];a.stg={x:g[0]+.5,y:g[1]+.5};a.plan=[{x:a.stg.x,y:a.stg.y,r:.7,hold:1,look:[S.doors[j][0]+.5,S.doors[j][1]+.5]}];a.pi=0;a.holding=null});t.go=this.time+(fast?1.5:7);t.conv=1;t.min=this.time+(fast?1:2);t.fast=fast}
 // go: smokes, flashes, then in
 execute(t){t.ph="go";t.goT=this.time;t.clr=0;const ag=this.alive(t.s),N=this.N,S=N.sites[t.site],R=this.R,bk=t.bk/100;const mine=ag.filter(a=>a.group&&a.group[0]===t.site);let sm=S.smoke.slice(),fl=2;
  const spots=[...S.holds].sort((a,b)=>Math.hypot(a.x-S.c[0],a.y-S.c[1])-Math.hypot(b.x-S.c[0],b.y-S.c[1]));
  const ord=mine.slice().sort((a,b)=>["entry","igl","support","lurk","awp"].indexOf(a.role)-["entry","igl","support","lurk","awp"].indexOf(b.role));
  ord.forEach((a,i)=>{const j=+a.group[1],D=S.doors[j],steps=[];let del=0;
   if(!(/rush/.test(t.k)&&i===0)){const q=sm.findIndex(p=>Math.hypot(p[0]-a.x,p[1]-a.y)<23);if(a.nd.smoke&&q>=0&&!t.fast){const p=sm.splice(q,1)[0];steps.push({th:"smoke",x:p[0]+.5+R.g()*(1.3-a.e.util-bk*.3),y:p[1]+.5+R.g()*(1.3-a.e.util-bk*.3)});del=.5}
    if(a.nd.fire&&!t.fast&&R()<.4+a.e.util*.5){const h=spots.filter(h=>Math.hypot(h.x-a.x,h.y-a.y)<17)[0];if(h)steps.push({th:"fire",x:h.x+R.g()*.8,y:h.y+R.g()*.8})}
    if(a.nd.he&&!t.fast&&R()<.5){const h=spots[(i+1)%spots.length];if(h&&Math.hypot(h.x-a.x,h.y-a.y)<20)steps.push({th:"he",x:h.x,y:h.y})}if(a.nd.flash&&fl>0&&i>0){fl--;steps.push({th:"flash",x:D[0]+.5+(S.c[0]-D[0])*.35,y:D[1]+.5+(S.c[1]-D[1])*.35})}}
   if(steps.length<1||i===0)steps.push({wt:(t.fast?.1:1.7-bk*.3)+i*.12});else steps.push({wt:.25+i*.12});
   steps.push({x:D[0]+.5+R.f(-.5,.5),y:D[1]+.5+R.f(-.5,.5),r:1.6,cl:1});
   let h=spots[(i*2+(j?1:0))%spots.length]||{x:S.c[0],y:S.c[1]};if(a.role==="lurk"&&!a.bomb&&!t.fast&&ord.length>=4&&a.e.sen>R()*1.1){const e=S.smoke[1]||S.smoke[0];h={x:e[0]+.5,y:e[1]+.5}}if(a.bomb){steps.push({wt:.8});steps.push({x:S.plant[0]+.5,y:S.plant[1]+.5,r:2.2,cl:1})}else steps.push({x:h.x,y:h.y,r:1,cl:1});steps.push({x:h.x,y:h.y,r:1,hold:1,cl:1});a.plan=steps;a.pi=0;a.wait=0;a.holding=null});
  this.say("exec",{s:t.s,site:t.site,k:t.k})}
 // ---------- defense ----------
 setCT(s,k){const pl=this.play(k);if(pl){const N=this.N;this.tac=this.tac||[];this.tac[s]={k,s,ph:"hold",at:this.time,rot:0,bk:60};this.byRole(s).forEach((a,i)=>{const e=this.custom(a,(pl.slots[i]||{st:[]}).st,[N.mid[0]+.5,N.mid[1]+.5]);const d=[["A",...N.sites.A.c],["B",...N.sites.B.c],["M",...N.mid]].map(([g,x,y])=>[Math.hypot(e.x-x,e.y-y),g]).sort((x,y)=>x[0]-y[0])[0][1];a.group=d;a.holding={x:e.x,y:e.y,look:e.look,door:0};a.swap=1e9;a.fell=0});return}const ag=this.alive(s),N=this.N,R=this.R;this.tac=this.tac||[];const t=this.tac[s]={k,s,ph:"hold",at:this.time,rot:0,bk:(this.teams[s].t.book||{})[k]??50};
  let n=k==="heavyA"?[3,1,1]:k==="heavyB"?[1,1,3]:k==="midctl"?[1,2,2]:[2,1,2];if(ag.length<5){const f=ag.length/5;n=n.map(v=>Math.round(v*f));while(n[0]+n[1]+n[2]<ag.length)n[n[0]<=n[2]?0:2]++;}
  const by=R.sh(ag).sort((a,b)=>(b.role==="awp"?1:0)-(a.role==="awp"?1:0));const slots=[];for(let i=0;i<n[1];i++)slots.push("M");for(let i=0;i<Math.max(n[0],n[2]);i++){if(i<n[0])slots.push("A");if(i<n[2])slots.push("B")}
  if(k==="aggro"&&slots[0]==="M"&&R()<.5)slots.reverse();const used={A:0,B:0,M:0};
  by.forEach((a,i)=>{const g=slots[i]||"A";this.holdAt(a,g,used[g]++,k==="retake");if(k==="aggro"&&used[g]===1){const p=g==="M"?N.midR[N.midR.length-1]:N.sites[g].doors[R.i(2)];a.plan.unshift({x:p[0]+.5,y:p[1]+.5,r:1.5},{wt:R.f(2,5),look:g==="M"?[N.midR[0][0],N.midR[0][1]]:null})}})}
 fall(a,k,i){const S=this.N.sites[k],e=S.smoke.slice().sort((p,q)=>this.N.dist(a.x,a.y,...p)-this.N.dist(a.x,a.y,...q))[0],g=this.N.spread(e[0],e[1],5)[i%5];a.holding=null;a.fell=1;a.group=k;a.plan=[{x:g[0]+.5,y:g[1]+.5,r:.7,hold:1,look:[S.c[0],S.c[1]]}];a.pi=0}
 holdAt(a,g,i,deep){const N=this.N,R=this.R;a.group=g;let L=g==="M"?N.midH:N.sites[g].holds;const S0=N.sites[g],want=g==="M"?0:(i+(this.round%S0.doors.length))%S0.doors.length;let l=g==="M"?L:L.filter(h=>h.door===want);if(!l.length)l=L;const ot=this.alive(a.s).filter(b=>b!==a&&b.holding).map(b=>b.holding);
  let c=l.filter(h=>!ot.includes(h));if(!c.length)c=l;let h=a.role==="awp"?c.slice().sort((p,q)=>Math.hypot(q.x-q.look[0],q.y-q.look[1])-Math.hypot(p.x-p.look[0],p.y-p.look[1]))[0]:c[Math.min(c.length-1,Math.floor(R()*R()*c.length*1.4))];
  if(deep&&g!=="M"){const S=N.sites[g];h={x:S.smoke[0][0]+.5,y:S.smoke[0][1]+.5,look:[S.c[0],S.c[1]],door:0};const f=N.spread(h.x,h.y,3)[i%3];h.x=f[0]+.5;h.y=f[1]+.5}
  a.holding=h;a.plan=[{x:h.x,y:h.y,r:.35,hold:1,look:h.look}];a.pi=0;a.swap=this.time+R.f(9,20)}
 // ---------- one step of time ----------
 step(dt){if(this.phase!=="live"&&this.phase!=="post")return;this.time+=dt;const L=this.ag;
  if(this.phase==="post"){this.endT-=dt;if(this.endT<=0){this.phase="done"}}
  for(const a of L){a.px=a.x;a.py=a.y}
  if(this.phase==="live"){if(this.bomb.st==="planted"){this.bomb.tl-=dt;if(this.bomb.tl<=0)this.explode()}else{this.tl-=dt;if(this.tl<=0&&!L.some(a=>a.act==="plant"))this.endRound(1-this.ts,"time")}
   this.tick=(this.tick||0)+1;if(this.tick%6===0){this.tacT(this.ts);this.tacCT(1-this.ts)}}
  for(const a of L)if(a.hp>0)this.agent(a,dt);this.move(dt);this.nadeStep(dt)}
 // ---------- team brain, attackers ----------
 tacT(s){const t=this.tac[s],ag=this.alive(s),R=this.R;if(!ag.length)return;const al=this.alive(1-s).length,b=this.bomb,left=this.tl;
  const call=this.call[s];if(call){this.call[s]=null;if(call==="A"||call==="B")this.commit(s,call,0);else if(call==="goA"||call==="goB")this.commit(s,call[2],1);else if(call==="go"&&t.ph==="setup"){t.go=this.time;t.rush=1}else if(call==="slow"){t.slow=1;t.go=Math.max(t.go,this.time+14)}else if(call==="group"){const c=b.by&&b.by.hp>0?b.by:ag[0];const f=this.N.spread(c.x,c.y,5);ag.forEach((a,i)=>{a.plan=[{x:f[i][0]+.5,y:f[i][1]+.5,r:.7,hold:1}];a.pi=0});t.go=this.time+9;t.regr=1}else if(call==="save")this.startSave(s,1)}
  if(b.st==="planted"){if(t.ph!=="post"){t.ph="post";this.postPlant(s)}this.postTick(s);return}
  if(b.st==="drop"&&ag.some(a=>!a.human)&&!ag.some(a=>a.fetch&&!a.human)){const n=ag.filter(a=>!a.human).sort((x,y)=>this.N.dist(x.x,x.y,b.x,b.y)-this.N.dist(y.x,y.y,b.x,b.y))[0];n.fetch=1}
  if(t.ph==="save"){this.saveTick(s);return}
  // hopeless late rounds: keep the guns
  if(left<9&&t.ph!=="go"&&ag.length<al&&this.worthSaving(s)&&!ag.some(a=>a.toPl||a.act)){this.startSave(s);return}
  if(t.ph==="cust"){const c=b.by,dn=a=>a.pi>=a.plan.length-1,lost=this.kills.filter(k=>k.v.s===s).length;if((c&&c.hp>0&&dn(c)&&ag.filter(dn).length>=Math.min(ag.length,3))||left<26||(lost>=2&&this.time>12)){t.ph="go";t.goT=this.time;this.say("exec",{s,site:t.site,k:t.k});if(left<26||lost>=2)for(const a of ag)if(!dn(a)&&!a.tgt){const p=this.N.sites[t.site].plant;a.plan=[{x:p[0]+.5,y:p[1]+.5,r:3,cl:1,hold:1}];a.pi=0;a.wait=0}}}
  if(t.ph==="setup"){
   if(t.fake&&this.time>t.fkAt&&!t.fkd){t.fkd=1;ag.filter(a=>a.group&&a.group[0]===t.fake).forEach(a=>{const S=this.N.sites[t.fake],st=[];if(a.nd.smoke)st.push({th:"smoke",x:S.smoke[0][0]+.5,y:S.smoke[0][1]+.5});if(a.nd.flash)st.push({th:"flash",x:S.c[0],y:S.c[1]});if(a.nd.he)st.push({th:"he",x:S.c[0],y:S.c[1]});if(a.nd.decoy)st.push({th:"decoy",x:S.c[0],y:S.c[1]});st.push({noise:1},{wt:4});st.push({x:a.stg.x,y:a.stg.y,r:1,hold:1});a.plan=st;a.pi=0;a.wait=0})}
   const adv=ag.length-al;
   // a kill opens a hole: go through it. two quick losses: stop, regroup, look elsewhere
   const lk=this.kills[this.kills.length-1];if(lk&&lk!==t.lk&&this.time-lk.t<2){t.lk=lk;const near=k=>{const S=this.N.sites[k];return Math.min(Math.hypot(lk.x-S.c[0],lk.y-S.c[1]),...S.doors.map(d=>Math.hypot(lk.x-d[0],lk.y-d[1])))};const k=near("A")<near("B")?"A":"B",sm=Math.max(...ag.map(a=>a.e.sen));if(lk.v.s!==s&&near(k)<13&&left>18&&adv>=0&&R()<.2+sm*.4&&!t.fake){if(t.site!==k){this.commit(s,k,adv>0?1:0);this.tac[s].opp=1;this.say("read",{s,site:k});return}t.go=Math.min(t.go,this.time+2.5)}
     else if(lk.v.s===s&&t.site&&!t.fast&&left>34&&this.siteD(s,t.site)>=1.6&&R()<.3+sm*.45&&!t.sw){const o2=t.site==="A"?"B":"A";this.say("read",{s,site:o2});this.commit(s,o2,0);this.tac[s].sw=1;return}}
   if(!t.site){// default: read the map, then choose
    if(t.rush||this.time>t.go||(adv>0&&this.time>16*this.rt/75)||left<30){const a=this.siteD(s,"A"),bb=this.siteD(s,"B"),h=this.strHist[1-s];let pA=bb-a+R.g()*(1.1-Math.max(...ag.map(q=>q.e.lead))*.7);const near=ag.reduce((q,x)=>q+(this.N.dist(x.x,x.y,...this.N.sites.A.stage[0])<this.N.dist(x.x,x.y,...this.N.sites.B.stage[0])?1:-1),0);pA+=near*.12;this.commit(s,pA>0?"A":"B",t.rush?1:0)}}
   else{const mine=ag.filter(a=>a.group&&a.group[0]===t.site&&a.stg),rdy=mine.filter(a=>a.human||Math.hypot(a.x-a.stg.x,a.y-a.stg.y)<3.2).length;const all=rdy>=mine.length;
    if((all&&(this.time>=t.go||(t.conv&&this.time>t.min)))||this.time>t.go+6||left<24||(t.fast&&this.time>=t.go)||(adv>1&&rdy>=2)){
     // too many of them there? go somewhere else, once
     const o=t.site==="A"?"B":"A";if(!t.sw&&!t.fast&&left>38&&this.siteD(s,t.site)-this.siteD(s,o)>1.6+R()&&Math.max(...ag.map(q=>q.e.lead))>R()){t.sw=1;this.say("read",{s,site:o});this.commit(s,o,0);t.sw=1}else{const S=this.N.sites[t.site],bl=!t.fast&&!t.wtd&&left>30&&mine.length&&mine.every(a=>{const D=S.doors[+a.group[1]];return this.fx.some(f=>(f.t==="smoke"||f.t==="fire")&&f.s!==s&&f.T-f.age>1.5&&Math.hypot(f.x-D[0]-.5,f.y-D[1]-.5)<3.4)});if(bl){t.wtd=1;t.go=this.time+R.f(4,8);t.min=t.go;t.conv=1;t.hold=t.go}else if(!(t.hold>this.time))this.execute(t)}}}}
  else if(t.ph==="go"){const c=b.by;if(c&&c.hp>0){const S=this.N.sites[t.site],inS=this.inSite(c.x,c.y,t.site),near=q=>Math.hypot(q.x-S.c[0],q.y-S.c[1]),fgt=ag.some(a=>a.tgt&&(a===c||near(a.tgt)<13)),clear=!fgt&&this.time-(t.hot||-9)>.35;if(fgt)t.hot=this.time;
     const there=ag.filter(a=>a!==c&&near(a)<12).length;
     if(!c.act&&!c.toPl&&(clear||left<12||(this.fx.some(f=>f.t==="smoke"&&Math.hypot(f.x-S.plant[0],f.y-S.plant[1])<3)&&there>1))&&(there>0||ag.length===1||left<14)&&this.time-t.goT>1.4){c.toPl=1;const p=S.plants.slice().sort((x,y)=>Math.hypot(x[0]-c.x,x[1]-c.y)-Math.hypot(y[0]-c.x,y[1]-c.y))[left<14?0:R.i(Math.min(2,S.plants.length))];c.plan=[{x:p[0]+.5,y:p[1]+.5,r:.5},{plant:1}];c.pi=0}}
   // the push died: back off and try the other side if there's time
   const lost=this.kills.filter(k=>k.v.s===s&&k.t>=t.goT).length,got=this.kills.filter(k=>k.v.s!==s&&k.t>=t.goT).length;if((this.time-t.goT>13||(lost>=2&&!got&&this.time-t.goT>3))&&left>30&&!t.sw&&ag.length>=2&&!ag.some(a=>this.inSite(a.x,a.y,t.site))){t.sw=1;const o=t.site==="A"?"B":"A";this.commit(s,o,0);this.tac[s].sw=1}}}
 inSite(x,y,s){const r=this.N.m[s];return x>=r[0]&&y>=r[1]&&x<=r[0]+r[2]&&y<=r[1]+r[3]}
 // ---------- team brain, defenders ----------
 intelC(s){let x=0,y=0,n=0;this.intel[s].forEach((q,i)=>{if(q&&this.ag[i].hp>0&&this.time-q.t<8){x+=q.x;y+=q.y;n++}});return n?{x:x/n,y:y/n}:null}
 dfT(a){return a.kit?4:7}
 // ---------- one player ----------
 see(a,b){if(a.fl>.45)return false;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>52)return false;if(d>1.6&&Math.abs(angDiff(a.ang,Math.atan2(dy,dx)))>1.05)return false;if(!this.N.los(a.x,a.y,b.x,b.y)){// shoulders show around a corner
   const nx=-dy/d*.24,ny=dx/d*.24;if(!this.N.los(a.x,a.y,b.x+nx,b.y+ny)&&!this.N.los(a.x,a.y,b.x-nx,b.y-ny))return false}return!this.smoked(a.x,a.y,b.x,b.y)}
 smoked(x0,y0,x1,y1){for(const f of this.fx)if(f.t==="smoke"&&f.r>.8){const dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1,t=clamp(((f.x-x0)*dx+(f.y-y0)*dy)/l,0,1),d=Math.hypot(x0+dx*t-f.x,y0+dy*t-f.y);if(d<f.r-.35)return true}return false}
 spot(a,b,snd){const q=this.intel[a.s],i=b.id,f=snd||0,o=q[i];if(o&&snd&&!o.snd&&this.time-o.t<1.5)return;q[i]={x:b.x+(f?this.R.g()*f:0),y:b.y+(f?this.R.g()*f:0),t:this.time,snd:f?1:0}}
 hear(b,r,fz){for(const a of this.teams[1-b.s].ag)if(a.hp>0&&Math.hypot(a.x-b.x,a.y-b.y)<r*(.7+a.e.sen*.5))return this.spot(a,b,fz)}
 agent(a,dt){const R=this.R,E=this.teams[1-a.s].ag;a.cd-=dt;a.fl=Math.max(0,a.fl-dt);a.hurt=Math.max(0,a.hurt-dt);a.rc=Math.max(0,a.rc-dt*(3.4+a.e.spr*2.4)*(a.trig?0:1.6));a.trig=0;if(a.rel>0){a.rel-=dt;if(a.rel<=0)a.mag[a.cur]=WP[a.cur].mag}
  // eyes
  if((this.tick+a.id)%2===0||this.phase==="post"){const h=dt*2;for(const b of E){const v=b.hp>0&&this.see(a,b);a.vis[b.id]=v?1:0;if(v){const an=Math.abs(angDiff(a.ang,Math.atan2(b.y-a.y,b.x-a.x))),d=Math.hypot(b.x-a.x,b.y-a.y);const q=this.intel[a.s][b.id],exp=q&&this.time-q.t<3?.8:1;const rt=(.36-.17*a.e.ref)*(1+an*.75)*exp*(1+Math.max(0,d-18)*.012)*(an<.35&&a.pi>=a.plan.length-1?(a.holding?(b.human?Math.max(.68,(this.N.m.df||.74)*.7):(this.N.m.df||.74)*.7)*(this.tac[a.s]&&this.tac[a.s].k!=='retake'?1:1.25):a.group==='P'?this.N.m.pp||1.08:this.isT(a.s)&&this.tac[a.s]&&this.tac[a.s].ph==='setup'&&a.plan[a.pi]&&a.plan[a.pi].hold?.8:1):1)*(a.fl>0?1.6:1)*(a.act?1.8:1)*this.lv[a.s].rt;a.aw[b.id]+=h/rt;if(a.aw[b.id]>=1){this.spot(a,b);b.seen=this.time}}else a.aw[b.id]=Math.max(0,a.aw[b.id]-h*1.4)}}
  // pick a target
  if(this.phase==="post"){a.tgt=null}
  if(this.phase==="live"){let best=null,bs=1e9;for(const b of E)if(b.hp>0&&a.vis[b.id]&&a.aw[b.id]>=1){const d=Math.hypot(b.x-a.x,b.y-a.y),an=Math.abs(angDiff(a.ang,Math.atan2(b.y-a.y,b.x-a.x)));let q=d*.5+an*9-(b===a.tgt?5:0)-(b.hp<40?1.5:0);if(b.act)q-=2;if(q<bs){bs=q;best=b}}
   if(best!==a.tgt){if(best){const ac=a.e.aim,w=WP[a.cur],an=Math.abs(angDiff(a.ang,Math.atan2(best.y-a.y,best.x-a.x))),s0=lerp(.13,.05,ac)*(1+an)*(a.holding?.45:1)*this.lv[a.s].er;a.errL=R.g()*s0;a.errV=R.g()*s0*.6;a.rk=0;a.hs=R()<(.1+.34*ac)*this.lv[a.s].hs&&w.t!=="sniper";a.burst=0}a.tgt=best;a.tT=0}
   if(a.tgt){a.tT+=dt;a.saw=this.time;a.seenAt=[a.tgt.x,a.tgt.y]}}
  if((a.think-=dt)<=0){a.think=.1+R()*.03;this.brain(a)}
  this.aim(a,dt)}
 brain(a){const N=this.N,R=this.R,w=WP[a.cur],b=this.bomb;let g=null,run=1;a.look=null;
  // weapon in hand
  const best=a.prim||a.sec;if(a.cur!==best&&!a.tgt&&a.rel<=0)a.cur=best;if(a.cur!=='zap'&&a.rel<=0&&a.mag[a.cur]<=0){if(a.tgt&&a.cur===a.prim&&Math.hypot(a.tgt.x-a.x,a.tgt.y-a.y)<12&&a.mag[a.sec]>0){a.cur=a.sec;a.cd=.35}else{a.rel=w.rel;this.emit("reload",{a})}}
  else if(a.cur!=='zap'&&a.rel<=0&&!a.tgt&&a.mag[a.cur]<w.mag*.5&&this.time-a.saw>1.4&&!a.act&&(a.mag[a.cur]<w.mag*.25||!this.intel[a.s].some((q,i)=>q&&!q.snd&&this.ag[i].hp>0&&this.time-q.t<2.5&&Math.hypot(q.x-a.x,q.y-a.y)<11))){a.rel=w.rel;this.emit("reload",{a})}
  if(this.phase==="post"){a.goal=null;a.act=null;return}
  // fire and falling grenades
  a.fg=0;const fr=this.fx.find(f=>f.t==="fire"&&f.T-f.age>.15&&Math.hypot(f.x-a.x,f.y-a.y)<f.r+.5);if(fr&&!(a.act==="defuse"&&b.tl<6)){const an=Math.atan2(a.y-fr.y,a.x-fr.x);for(const o of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){const x=fr.x+Math.cos(an+o)*(fr.r+1.4),y=fr.y+Math.sin(an+o)*(fr.r+1.4);if(!N.solid(x,y)&&N.walk(a.x,a.y,x,y)){a.act=null;a.goal=[x,y];a.run=1;a.direct=1;a.fg=1;return}}const o=this.outOf(a);if(o){a.act=null;a.goal=o;a.run=1;a.direct=0;a.fg=1;return}}a.direct=0;
  // planting or defusing: stay on it unless shot at and there's time
  if(a.act){const T=a.act==="plant";if(a.tgt&&!(T?this.tl<4:b.tl<this.dfT(a)-a.actT+1.6)){a.act=null}else{a.goal=null;return}}
  if(a.flee&&b.st==="planted"){const c=N.free(a.x,a.y),SF=safeField(N,b.x,b.y),nd=SF[c[1]*MW+c[0]]/10/4.1;a.act=null;if(nd<=0){if(!a.tgt){a.goal=null;a.look=[b.x,b.y];if(!this.isT(a.s)||b.tl<3)return}else if(b.tl>1){this.fight(a);return}}else if(!(a.tgt&&b.tl>nd+3.2)){const q=descend(N,SF,a.x,a.y);a.goal=[q[0]+.5,q[1]+.5];a.run=1;a.direct=0;return}}
  if(a.tgt){const zd=Math.hypot(a.tgt.x-a.x,a.tgt.y-a.y);if(a.zap&&zd<2.4&&a.cur!=='zap'){a.cur='zap';a.mag.zap=1;a.cd=.12}else if(a.cur==='zap'&&(zd>3||a.mag.zap<=0)){a.zap=a.mag.zap>0?1:0;a.cur=a.mag[a.prim]>0?a.prim:a.sec;a.rel=0;a.cd=.25}this.fight(a);return}if(a.cur==='zap'){a.zap=a.mag.zap>0?1:0;a.cur=best;a.rel=0}
  // blind: step back out of the open
  if(a.fl>.5){const h=a.backP;if(h&&N.walk(a.x,a.y,h[0],h[1])){a.goal=h;a.run=1;return}a.goal=null;return}
  // coach's direct order comes first
  if(a.ord){const o=a.ord,d=Math.hypot(o.x-a.x,o.y-a.y);a.goal=d>.4?[o.x,o.y]:null;a.run=o.walk?0:1;if(o.look)a.look=o.look;if(d<.6){if(b.st==="held"&&b.by===a&&this.inSiteAny(a.x,a.y)&&this.isT(a.s)&&o.pl!==0){this.startPlant(a);return}if(b.st==="planted"&&!this.isT(a.s)&&Math.hypot(b.x-a.x,b.y-a.y)<1.6){a.act="defuse";a.actT=0;this.emit("defuse",{a});return}}if(a.goal===null&&!a.look)this.scan(a);this.near(a);return}
  if(this.smart(a))return;
  if(a.fetch){if(b.st!=="drop")a.fetch=0;else{a.goal=[b.x,b.y];a.run=1;if(Math.hypot(b.x-a.x,b.y-a.y)<.8){a.fetch=0;this.take(a)}return}}
  if(b.st==="drop"&&this.isT(a.s)&&Math.hypot(b.x-a.x,b.y-a.y)<1)this.take(a);
  // he was just here: hold the angle, or go get him
  const si=a.seenAt&&this.time-a.saw<2.6;if(si&&!a.toPl){if(a.holding||this.isT(a.s)&&this.tac[a.s].ph==="post"){const p=a.plan[a.pi],d=p&&p.x?Math.hypot(p.x-a.x,p.y-a.y):0;if(d<3.5||this.time-a.saw<(this.isT(a.s)?.7:1.6)){a.look=a.seenAt;a.goal=d>.5&&d<3.5?[p.x,p.y]:null;a.run=.5;return}}
   else
   {if(a.hp<35&&a.e.sen>R()*1.2){a.look=a.seenAt;a.goal=a.backP||null;return}if(this.time-a.saw<.9){a.look=a.seenAt;a.goal=null;return}}}
  if(a.trd>this.time&&a.trP&&a.hp>25){a.goal=a.trP;a.run=1;a.look=a.trP;if(Math.hypot(a.trP[0]-a.x,a.trP[1]-a.y)<1.5)a.trd=0;return}
  // hear a defuse: go stop it
  if(b.st==="planted"&&this.isT(a.s)){const d=this.teams[1-a.s].ag.find(q=>q.act==="defuse"&&q.hp>0);if(d&&!a.flee&&(d.actT>.35+(1-a.e.sen)*.6)&&this.dfT(d)-d.actT<b.tl){a.goal=N.los(a.x,a.y,b.x,b.y)&&!this.smoked(a.x,a.y,b.x,b.y)?null:[b.x,b.y];a.look=[b.x,b.y];a.run=1;if(!a.goal&&d.actT>1&&this.R()<.2&&a.nd.he)this.toss(a,"he",b.x,b.y);return}}
  if(!a.thr&&a.cd<=0&&!a.toPl&&!a.toDf&&R()<.03+a.e.util*.035&&this.nadeIdea(a))return;
  // a better gun on the floor
  if(this.drops.length&&!a.toPl&&!a.toDf&&!a.tgt){const v=a.prim?WP[a.prim].price:0;let q=null,bd=4.5;for(const o of this.drops){const w=WP[o.k];if(w.t==="pistol"||w.price<v+1100||(o.k==="longbow"&&a.e.awp<.4))continue;const d=Math.hypot(o.x-a.x,o.y-a.y);if(d<bd&&N.walk(a.x,a.y,o.x,o.y)){bd=d;q=o}}if(q){a.goal=[q.x,q.y];a.run=1;if(bd<.7){this.drops.splice(this.drops.indexOf(q),1);if(a.prim)this.drops.push({k:a.prim,x:a.x,y:a.y+.2,mag:a.mag[a.prim],an:R()*TAU,o:a.pOwn??a.id});a.prim=q.k;a.pOwn=q.o===a.id?null:q.o??null;a.mag[q.k]=q.mag;a.cur=q.k;a.cd=.6;this.emit("grab",{a,k:q.k})}return}}
  this.planStep(a);this.near(a)}
 inSiteAny(x,y){return this.inSite(x,y,"A")||this.inSite(x,y,"B")}
 take(a){this.bomb={st:"held",by:a};a.bomb=1;this.emit("pick",{a})}
 startPlant(a){a.act="plant";a.actT=0;a.toPl=1;this.emit("plant0",{a})}
 // look at sounds close by
 near(a){if(a.look&&!a.lk2)return;let q=null,bd=13;this.intel[a.s].forEach((o,i)=>{if(o&&this.ag[i].hp>0&&this.time-o.t<2.2){const d=Math.hypot(o.x-a.x,o.y-a.y);if(d<bd){bd=d;q=o}}});if(q){a.look=[q.x,q.y];if(a.run&&bd<7&&a.goal&&!this.tac[a.s].fast)a.run=.5}}
 scan(a){const N=this.N;if(!a.sc||this.time>a.scT){a.scT=this.time+1.2+this.R()*1.6;let best=null,bv=-1;for(let i=0;i<8;i++){const an=this.R()*TAU,l=N.ray(a.x,a.y,Math.cos(an),Math.sin(an),18);if(l>bv){bv=l;best=an}}a.sc=[a.x+Math.cos(best)*8,a.y+Math.sin(best)*8]}a.look=a.sc}
 planStep(a){const N=this.N,p=a.plan[a.pi],R=this.R,t=this.tac[a.s];a.lk2=0;if(!p){a.goal=null;this.scan(a);return}const nx=()=>{a.pi++;a.wait=0};
  if(p.th){if(a.nd[p.th]&&!a.thr){if(Math.hypot(p.x-a.x,p.y-a.y)<28)this.toss(a,p.th,p.x,p.y)}nx();a.goal=null;return}
  if(p.wt!=null){a.wait+=.115;a.goal=null;if(p.look)a.look=p.look;else this.scan(a);if(a.wait>=p.wt)nx();return}
  if(p.noise){this.hear(a,60,2);const d=this.N.sites[t.fake||"A"];this.fire(a,Math.atan2(d.c[1]-a.y,d.c[0]-a.x),0,1);nx();return}
  if(p.plant){if(this.bomb.by!==a){nx();return}if(this.inSiteAny(a.x,a.y))this.startPlant(a);else nx();return}
  if(p.defuse){if(this.bomb.st==="planted"&&Math.hypot(this.bomb.x-a.x,this.bomb.y-a.y)<1.6){a.act="defuse";a.actT=0;a.toDf=0;this.emit("defuse",{a})}else{a.toDf=0;nx()}return}
  const d=Math.hypot(p.x-a.x,p.y-a.y);if(d<p.r||(p.r>1&&d<p.r+.4)){if(p.hold){a.goal=d>.35&&p.r<1?[p.x,p.y]:null;if(p.pp){// watch the ways in, glance at the bomb
      const S=N.sites[this.bomb.site||"A"];if(!a.lkT||this.time>a.lkT){a.lkT=this.time+1.5+R()*2.5;a.lk=this.eye(a,R()<.4?[this.bomb.x,this.bomb.y]:S.smoke[R.i(S.smoke.length)])}a.look=a.lk}
     else if(p.look&&d<.8&&p.lc!==a.id&&(p.lc=a.id,p.look=this.eye(a,p.look),0));
     else if(p.cl)this.clearLook(a)||this.scan(a);else if(p.look)a.look=p.look;else this.scan(a);a.lk2=1;
     // a smoke for the door when they come, a peek when bored
     if(a.holding&&!this.isT(a.s)&&!a.thr){const q=this.intel[a.s].filter((o,i)=>o&&this.ag[i].hp>0&&this.time-o.t<2&&Math.hypot(o.x-p.look?.[0],o.y-p.look?.[1])<7);if(q.length>=(2-a.e.util)&&R()<.12){const k=a.nd.fire?"fire":a.nd.he?"he":a.nd.smoke?"smoke":null;if(k&&Math.hypot(p.look[0]-a.x,p.look[1]-a.y)>4)this.toss(a,k,p.look[0]+R.g(),p.look[1]+R.g())}}
     return}nx();return this.planStep(a)}
  a.goal=[p.x,p.y];a.run=1;
  // sneak when setting up, sprint when it's on
  if(this.isT(a.s)){if(t.ph==="setup"&&!t.fast&&a.stg&&Math.hypot(a.stg.x-a.x,a.stg.y-a.y)<11)a.run=t.slow?.45:.55;if(t.slow&&t.ph==="setup")a.run=Math.min(a.run,.55)}
  else if(a.holding&&this.time>12&&a.group!=="R"&&!t.rot&&d<9)a.run=.5;
  if(p.slow){a.run=.5;if(p.lk)a.look=p.lk}
  if(p.cl)this.clearLook(a);if(!a.look&&a.run>=.4){a.look=this.ahead(a,a.goal);a.lk2=1}}
 // a use for a grenade right now?
 nadeIdea(a){const N=this.N,R=this.R,nd=a.nd;if(!(nd.he||nd.flash||nd.fire||nd.smoke||nd.decoy))return false;const T=this.isT(a.s),t=this.tac[a.s];let q=null,bd=22;this.intel[a.s].forEach((o,i)=>{if(!o||this.ag[i].hp<=0||this.time-o.t>1.8)return;const d=Math.hypot(o.x-a.x,o.y-a.y);if(d>5.5&&d<bd){bd=d;q=o}});
  if(q){const los=N.los(a.x,a.y,q.x,q.y),pal=this.teams[a.s].ag.some(b=>b.hp>0&&Math.hypot(b.x-q.x,b.y-q.y)<4.2);if(pal)return false;if(nd.he&&bd<19){this.toss(a,"he",q.x+R.g()*(1.3-a.e.util),q.y+R.g()*(1.3-a.e.util));return true}if(nd.fire&&!los&&!T&&bd<16){this.toss(a,"fire",q.x,q.y);return true}if(nd.flash&&!los&&bd<15&&R()<.6){this.toss(a,"flash",lerp(a.x,q.x,.75),lerp(a.y,q.y,.75));return true}return false}
  // early smokes and fires at the doors slow an attack down
  if(!T&&a.holding&&this.time>5&&this.time<30&&t.ph==="hold"&&R()<.16){const l=a.holding.look,d=Math.hypot(l[0]-a.x,l[1]-a.y);if(d>5&&d<21){const k=nd.smoke&&a.group!=="M"?"smoke":nd.flash>1?"flash":null;if(k){this.toss(a,k,l[0],l[1]);return true}}}
  if(T&&t.ph==="setup"&&a.group==="M"&&nd.smoke&&this.time>7&&R()<.2){this.toss(a,"smoke",N.midH[0].x,N.midH[0].y);return true}
  if(T&&nd.decoy&&t.site&&t.ph==="setup"&&this.time>10&&R()<.2){const S=N.sites[t.site==="A"?"B":"A"],d=S.doors[0];if(Math.hypot(d[0]-a.x,d[1]-a.y)<25){this.toss(a,"decoy",d[0]+.5,d[1]+.5);return true}}
  return false}
 // sweep the usual hiding places, nearest first
 clearLook(a){const t=this.tac[a.s],s=this.bomb.st==="planted"?this.bomb.site:t.site||(a.group||"A")[0],S=this.N.sites[s];if(!S)return false;const L=this.isT(a.s)?S.holds:S.post;let b=null,bd=1e9;for(const h of L){const k=a.s+"|"+h.x+"|"+h.y,c=this.checked.get(k)||-9;if(this.time-c<3.5)continue;const d=Math.hypot(h.x-a.x,h.y-a.y);if(d>18||d<.6||!this.N.los(a.x,a.y,h.x,h.y))continue;const q=d+Math.abs(angDiff(a.ang,Math.atan2(h.y-a.y,h.x-a.x)))*4;if(q<bd){bd=q;b=h}}
  if(!b)return false;a.look=[b.x,b.y];if(Math.abs(angDiff(a.ang,Math.atan2(b.y-a.y,b.x-a.x)))<.15)this.checked.set(a.s+"|"+b.x+"|"+b.y,this.time);return true}
 // how he moves while shooting
 fight(a){const t=a.tgt,d=Math.hypot(t.x-a.x,t.y-a.y),w=WP[a.cur],R=this.R,N=this.N,an=Math.atan2(t.y-a.y,t.x-a.x);a.run=1;const T=this.isT(a.s),tac=this.tac[a.s];
  if(!a.backP||a.tT<.15){a.backP=a.lastSafe||null}
  // out of bullets or badly hurt and not cornered: get behind something
  if((a.rel>0||(a.hp<30&&d>8&&a.e.sen*.8>R()&&t.hp>40)||(w.t==="sniper"&&a.cd>.5&&d<22&&R()<.8))&&a.backP&&!(T&&tac.ph==="go"&&tac.fast)){const b=a.backP;if(Math.hypot(b[0]-a.x,b[1]-a.y)>.3){a.goal=b;return}}
  if((w.t==="shotgun"||w.t==="smg"||w.t==="zap"||(w.t==="pistol"&&a.cur!=="anvil"&&a.cur!=="marshal"&&a.aggr>.45))&&d>(w.t==="shotgun"?3.5:6)&&!a.holding){a.goal=[t.x,t.y];a.run=w.t==="shotgun"?1:.8;return}
  if(w.t==="sniper"){a.goal=null;return}
  // short sidesteps between bursts
  if(a.cd>.09||a.rc>5||d<5){if(R()<.35)a.str=R()<.5?-1:1;const k=d<6?1.1:.55,x=a.x-Math.sin(an)*a.str*k,y=a.y+Math.cos(an)*a.str*k;if(N.walk(a.x,a.y,x,y)){a.goal=[x,y];a.run=d<6?.75:.4;a.direct=1}else a.str*=-1}else a.goal=null}
 // ---------- aiming and the trigger ----------
 aim(a,dt){const R=this.R,w=WP[a.cur],t=a.tgt;
  if(a.act){a.actT+=dt;const b=this.bomb;if(a.act==="plant"){if(a.actT>=3){a.act=null;a.toPl=0;a.bomb=0;const st=this.inSite(a.x,a.y,"A")?"A":"B";this.bomb={st:"planted",x:a.x,y:a.y,site:st,tl:this.bt,by:a};a.money=Math.min(16000,a.money+300);a.st.pl++;this.plT=this.time;this.emit("planted",{a,site:st});this.say("plant",{s:a.s,a:a.id,site:st})}return}
   if(b.st!=="planted"){a.act=null;return}if(a.fake&&a.actT>.55){a.act=null;a.fake=0;a.toDf=0;const t=this.tac[a.s];t.fkU=this.time+R.f(1.8,3);t.clr=this.time;const g=this.N.sites[b.site].post.slice().sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y))[0];if(g){a.plan=[{x:g.x,y:g.y,r:.6,hold:1,look:approach(this.N,g.x,g.y,...this.N.sites[b.site].doors[0].map(v=>v+.5))}];a.pi=0}return}if(a.actT>=this.dfT(a)){a.act=null;b.st="defused";a.st.df++;a.money=Math.min(16000,a.money+300);this.dfBy=a;this.emit("defused",{a});this.endRound(a.s,"defuse",a)}return}
  let want=a.ang;if(t){const dx=t.x-a.x,dy=t.y-a.y,d=Math.hypot(dx,dy)||.1,ac=w.t==="sniper"?a.e.awp:a.e.aim;const pres=1+(this.cl[a.s]?.18*(1-a.e.comp):0)+Math.max(0,-this.mom[a.s])*.14*(1-a.e.comp)-Math.max(0,this.mom[a.s])*.05-(this.boost[a.s]>0?.03:0);
   const base=(w.t==="sniper"?lerp(.026,.0055,ac):lerp(.03,.0095,ac))*this.lv[a.s].er*pres*(a.fl>0?2.5:1)*(a.hurt>0?1.25-.2*a.e.comp:1),k=Math.exp(-dt*lerp(3.4,8.4,a.e.ref*.4+ac*.6));
   const lat=Math.abs(-dy/d*t.vx+dx/d*t.vy)/d;const s=base+lat*.035*(1.3-ac);a.errL=a.errL*k+R.g()*s*Math.sqrt(1-k*k);a.errV=a.errV*k+R.g()*s*.8*Math.sqrt(1-k*k);want=Math.atan2(dy,dx)+a.errL;
   a.ang+=angDiff(a.ang,want)*(1-Math.exp(-dt*lerp(13,26,a.e.ref)*this.lv[a.s].turn));
   if(a.cd<=0&&a.rel<=0&&a.mag[a.cur]>0&&a.vis[t.id]){const off=Math.abs(angDiff(a.ang,Math.atan2(dy,dx))),sp=Math.hypot(a.vx,a.vy),tol=Math.max(.34/d,.012)*(w.t==="sniper"?.8:w.t==="shotgun"?2.5:1.5);const still=sp<1.5||d<4||w.t==="smg"||w.t==="shotgun"||w.t==="zap"||a.cur==="rattler";if(w.t==="zap"&&d>2.6)return;
     const rest=w.auto&&w.t!=="mg"&&d>13&&a.burst>=(d>22?2:d>17?4:6);if(rest){a.burst=0;a.cd=.2+.2*(1-a.e.spr)}
     else if(off<tol&&still&&(w.t!=="sniper"||a.tT>.12+.3*(1-ac))){const vz=(a.hs?1.6:1.22)+a.errV*d;this.fire(a,a.ang,vz,0,d);a.burst++}}
   return}
  if(a.look)want=Math.atan2(a.look[1]-a.y,a.look[0]-a.x);else if(Math.hypot(a.vx,a.vy)>.6)want=Math.atan2(a.vy,a.vx);
  a.ang+=angDiff(a.ang,want)*(1-Math.exp(-dt*7.5));
  // remember the last place nobody could see me
  if(!a.tgt&&(this.tick+a.id)%12===0&&!this.teams[1-a.s].ag.some(b=>b.hp>0&&b.vis[a.id]))a.lastSafe=[a.x,a.y]}
 fire(a,ang,vz,dry,td){const w=WP[a.cur],R=this.R;if(a.mag[a.cur]<=0)return;a.mag[a.cur]--;a.cd=60/w.rpm*(w.auto?1:w.t==="pistol"?1+.35*(1-a.e.spr)*R():1);a.trig=1;a.lastShot=this.time;if(!dry)a.st.shots++;const sp=Math.hypot(a.vx,a.vy),mv=clamp((sp-1.4)/3.2,0,1);const sg=w.sp*(w.zoom&&mv<.05&&(td||0)>12?.72:1)+w.mv*mv+w.rc*Math.max(0,a.rc-1)*(1.25-a.e.spr*.85)*(a.human?.42:.9);a.rc=Math.min(12,a.rc+1);this.hear(a,w.sil?16:50,w.sil?3.5:w.t==="smg"?2.5:1.6);
  for(let p=0;p<(w.pel||1);p++){const an=ang+R.g()*sg*.72,dx=Math.cos(an),dy=Math.sin(an);let z=vz+(R.g()*sg*.6)*(td||10);const h0=this.N.h(a.x,a.y),sl=a.tgt?(this.N.h(a.tgt.x,a.tgt.y)-h0)/Math.max(1,td||10):a.slope||0,wall0=this.N.ray(a.x,a.y,dx,dy,75,sl);let wall=wall0,hit=null,hd=wall,hl=0;for(const b of this.teams[1-a.s].ag)if(b.hp>0){const rx=b.x-a.x,ry=b.y-a.y,al=rx*dx+ry*dy;if(al<=0||al>hd)continue;const l=Math.abs(-ry*dx+rx*dy);if(l<.31&&Math.abs(this.N.h(b.x,b.y)-h0-sl*al)<.65){hit=b;hd=al;hl=l}}
   if(a.human){this._sg=sg;const H=this.humanHit(a,an,wall);if(a.inp&&a.inp.d3)wall=this.z3.d;hit=H?H.b:null;hd=H?H.d:wall;hl=0;z=H?[.6,1.2,1.6][H.z]:1.2}
   if(hit&&z>0&&z<1.8&&!dry){const d3=a.human&&a.inp&&a.inp.d3;// low cover right in front of him takes the low shots
     let cov=0;for(let q=.6;q<=1.7;q+=.35){const X=a.x+dx*(hd-q),Y=a.y+dy*(hd-q);if(!d3&&this.N.g[(Y|0)*MW+(X|0)]===3)cov=1}const head=z>1.45&&hl<.17;if(!d3&&this.N.h(hit.x,hit.y)-h0>=.9&&z<.72&&hd>3)cov=2;if(cov&&(z<1.05||cov===2)){this.emit("shot",{a,x:a.x+dx*(hd-.8),y:a.y+dy*(hd-.8),w:a.cur,h:0});continue}
     if(z>1.5&&!head){this.emit("shot",{a,x:a.x+dx*wall,y:a.y+dy*wall,w:a.cur,h:0});continue}
     let dm=w.dmg*Math.pow(.93,Math.max(0,hd-w.rng*.35)/w.rng*6);if(head)dm*=w.t==="shotgun"?1.6:4;else if(z<.75)dm*=.75;const arm=hit.ar>0&&(!head||hit.hel)&&z>=.75;if(arm){const f=dm*w.ap;hit.ar=Math.max(0,hit.ar-dm*(1-w.ap)*.5);dm=f}this.emit("shot",{a,x:hit.x,y:hit.y-(head&&a.human?.6:0),w:a.cur,h:1,hd:head?1:0});if(!p)a.st.hits++;this.hurt(hit,dm,a,a.cur,head)}
   else this.emit("shot",{a,x:a.x+dx*wall,y:a.y+dy*wall,w:a.cur,h:0,dry})}}
 // once a round is decided nobody dies any more: whoever is standing keeps his gear
 hurt(b,dm,a,by,head){if(b.hp<=0||this.phase!=="live")return;const d=Math.min(b.hp,Math.max(1,Math.round(dm)));b.hp-=d;b.hurt=.35;b.lastHit=this.time;b.vx*=.5;b.vy*=.5;if(a&&a.s!==b.s){a.st.dmg+=d;b.dmgBy[a.id]=(b.dmgBy[a.id]||0)+d;if(NADE[by]&&by!=="flash")a.st.ud+=d;if(!b.tgt&&by!=="fire"){b.look=[a.x,a.y];b.hitP=[a.x,a.y];b.hitT=this.time;b.ang+=angDiff(b.ang,Math.atan2(a.y-b.y,a.x-b.x))*(.3+.3*b.e.ref);this.spot(b,a,1)}}if(b.hp<=0)this.die(b,a,by,head)}
 die(b,a,by,head){b.hp=0;b.dead=this.time;b.act=null;b.tgt=null;b.st.d++;b.vx=b.vy=0;const s=1-b.s;let as=null,av=24;for(const i in b.dmgBy)if(+i!==(a?a.id:-1)&&b.dmgBy[i]>av){av=b.dmgBy[i];as=this.ag[i]}let fa=null;if(!as&&b.flBy&&b.flBy!==a&&this.time-b.flAt<2.6){as=b.flBy;fa=1}
  if(a&&a.s!==b.s){a.st.k++;a.ra++;if(head)a.st.hs++;a.money=Math.min(16000,a.money+(WP[by]?WP[by].rew:300));if(as){as.st.a++;as.asR=this.round}}
  if(!this.first&&a&&a.s!==b.s){this.first={k:a,v:b};a.st.ok++;b.st.od++}
  const trade=this.kills.find(k=>k.a===b&&this.time-k.t<4);if(trade)trade.v.tradR=this.round;const K={a,v:b,by,head,as,t:this.time,fa,trade:!!trade,x:b.x,y:b.y};this.kills.push(K);if(a&&a.s!==b.s)this.kl.push({s:a.s,a:a.id,v:b.id,w:by,hd:head?1:0,x:b.x,y:b.y,ax:a.x,ay:a.y,r:this.round,t:this.time,T:this.isT(a.s)?1:0,tr:trade?1:0,op:this.first&&this.first.v===b?1:0});this.emit("kill",K);
  if(b.bomb&&this.bomb.by===b&&this.bomb.st==="held"){b.bomb=0;this.bomb={st:"drop",x:b.x,y:b.y};this.emit("drop",{a:b})}
  const dk=b.prim||(WP[b.sec].price>=500?b.sec:null);if(dk)this.drops.push({k:dk,x:b.x+(this.R()-.5)*.8,y:b.y+.25,mag:b.mag[dk]??WP[dk].mag,an:this.R()*TAU,o:dk===b.prim?b.pOwn??b.id:b.id});
  // friends nearby go for the trade
  if(a)for(const q of this.alive(b.s)){this.intel[q.s][a.id]={x:a.x,y:a.y,t:this.time,snd:0};if(!q.tgt&&!q.act&&Math.hypot(q.x-b.x,q.y-b.y)<11&&(q.e.team*.8+q.aggr*.3)*Math.min(1.35,.4+this.lv[q.s].tm*.6)+(b.human?.4:0)>this.R()*1.1&&!q.ord&&!q.sv){q.trd=this.time+2.6;q.trP=[a.x,a.y]}}
  for(const z of[0,1]){const l=this.alive(z),o=this.alive(1-z).length;if(l.length===1&&o>=1&&!this.cl[z]&&(o>1)){this.cl[z]=l[0];this.clN[z]=o;this.emit("clutch",{a:l[0],n:o})}}
  if(this.phase!=="live")return;const nT=this.alive(this.ts).length,nC=this.alive(1-this.ts).length;if(!nC)this.endRound(this.ts,"elim");else if(!nT&&this.bomb.st!=="planted")this.endRound(1-this.ts,"elim")}
 explode(){const b=this.bomb;b.st="blown";this.emit("boom",{x:b.x,y:b.y});for(const a of this.ag)if(a.hp>0){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<BLAST)this.hurtBoom(a,(1-d/BLAST)*240)}if(this.phase==="live")this.endRound(this.ts,"boom")}
 hurtBoom(a,d){a.hp=Math.max(0,a.hp-d);if(a.hp<=0){a.dead=this.time;a.st.d++;a.act=null;a.tgt=null}}
 // ---------- grenades ----------
 toss(a,k,x,y){if(!a.nd[k])return;if(k==="fire"&&!a.human&&this.teams[a.s].ag.some(b=>b.hp>0&&(Math.hypot(b.x-x,b.y-y)<3.6||b!==a&&b.goal&&Math.hypot(b.goal[0]-x,b.goal[1]-y)<2.6&&Math.hypot(b.x-x,b.y-y)<9)))return;a.nd[k]--;const d=Math.hypot(x-a.x,y-a.y),m=Math.min(1,25/d);x=a.x+(x-a.x)*m;y=a.y+(y-a.y)*m;const f=this.N.free(x,y);if(this.N.solid(x,y)){x=f[0]+.5;y=f[1]+.5}a.thr=0;a.cd=Math.max(a.cd,.45);this.nades.push({k,a,s:a.s,x0:a.x,y0:a.y,x1:x,y1:y,x:a.x,y:a.y,z:0,t:0,T:.35+d/17});this.emit("toss",{a,k})}
 nadeStep(dt){const R=this.R;for(const n of this.nades){n.t+=dt;const u=Math.min(1,n.t/n.T);n.x=lerp(n.x0,n.x1,u);n.y=lerp(n.y0,n.y1,u);n.z=Math.sin(u*Math.PI)*Math.min(3,1+n.T);if(u>=1){n.done=1;this.pop(n)}}if(this.nades.length)this.nades=this.nades.filter(n=>!n.done);
  for(const f of this.fx){f.age+=dt;if(f.t==="smoke"){f.r=f.age<.8?f.age/.8*2.7:f.age>f.T-1.2?Math.max(0,(f.T-f.age)/1.2*2.7):2.7}else if(f.t==="decoy"){if(f.age>f.n){f.n=f.age+.35+R()*.7;const w=f.a.prim||"tac";this.emit("fake",{x:f.x,y:f.y,w});const q=this.intel[1-f.s],i=this.teams[f.s].ag[R.i(5)].id;if(this.ag[i].hp>0&&(!q[i]||this.time-q[i].t>3))q[i]={x:f.x,y:f.y,t:this.time,snd:1}}}else if(f.t==="fire"){f.r=Math.min(1.9,f.age*5);for(const a of this.ag)if(a.hp>0&&Math.hypot(a.x-f.x,a.y-f.y)<f.r+.2){a.burn=(a.burn||0)+dt*34;if(a.burn>4){const d=a.burn;a.burn=0;this.hurt(a,d,f.a.s===a.s?null:f.a,"fire")}}if(this.fx.some(q=>q.t==="smoke"&&q.r>1&&Math.hypot(q.x-f.x,q.y-f.y)<2.4))f.age=f.T}}
  if(this.fx.length)this.fx=this.fx.filter(f=>f.age<f.T)}
 pop(n){const S=this.fxNew=1;if(n.k==="smoke")this.fx.push({t:"smoke",x:n.x,y:n.y,r:0,age:0,T:14,s:n.s});else if(n.k==="decoy")this.fx.push({t:"decoy",x:n.x,y:n.y,r:0,age:0,T:9,s:n.s,a:n.a,n:0});else if(n.k==="fire")this.fx.push({t:"fire",x:n.x,y:n.y,r:0,age:0,T:6,s:n.s,a:n.a});
  else if(n.k==="he"){for(const b of this.ag)if(b.hp>0){const d=Math.hypot(b.x-n.x,b.y-n.y);if(d<5&&this.N.los(n.x,n.y,b.x,b.y)&&b.s!==n.s)this.hurt(b,82*(1-d/5)*(b.ar?.6:1),n.a,"he")}}
  else for(const b of this.ag)if(b.hp>0){const d=Math.hypot(b.x-n.x,b.y-n.y);if(d>17||!this.N.los(b.x,b.y,n.x,n.y))continue;const an=Math.abs(angDiff(b.ang,Math.atan2(n.y-b.y,n.x-b.x)));let v=(an<.9?2.5:an<1.6?1.3:.4)*(1-d/24);if(b.s===n.s)v*=.12+.5*(1-n.a.e.util);if(this.R()<b.e.sen*.3)v*=.4;if(v>b.fl){b.fl=v;if(b.s!==n.s){b.flBy=n.a;b.flAt=this.time;if(v>.9)n.a.st.fa++}if(v>.7)b.aw.fill(0)}}
  this.emit("pop",{k:n.k,x:n.x,y:n.y,s:n.s})}
 // ---------- legs ----------
 move(dt){const N=this.N,L=this.ag;for(const a of L){if(a.hp<=0)continue;let gx=0,gy=0,sp=0;const w=WP[a.cur];
   if(a.goal&&!a.act){const d=Math.hypot(a.goal[0]-a.x,a.goal[1]-a.y);if(d>.12){let tx=a.goal[0],ty=a.goal[1];if(!a.direct&&!(d<3&&N.walk(a.x,a.y,tx,ty))){const c=N.free(tx,ty),f=N.field(c[0],c[1]);if(!a.wp||a.wpk!==c[1]*MW+c[0]||(this.tick+a.id)%5===0||Math.hypot(a.wp[0]-a.x,a.wp[1]-a.y)<.25){let x=a.x|0,y=a.y|0;if(N.g[y*MW+x]){const q=N.free(x,y);x=q[0];y=q[1]}let best=[x+.5,y+.5],first=null;for(let n=0;n<9;n++){let bv=f[y*MW+x],bx=-1,by=0;for(let j=0;j<8;j++){const X=x+NX[j],Y=y+NY[j];if(!N.step(x,y,j))continue;if(f[Y*MW+X]<bv){bv=f[Y*MW+X];bx=X;by=Y}}if(bx<0)break;x=bx;y=by;if(!first)first=[x+.5,y+.5];if(N.walk(a.x,a.y,x+.5,y+.5))best=[x+.5,y+.5];else if(n>1)break}if(Math.hypot(best[0]-a.x,best[1]-a.y)<.3&&first)best=first;a.wp=best;a.wpk=c[1]*MW+c[0]}tx=a.wp[0];ty=a.wp[1]}
     const q=Math.hypot(tx-a.x,ty-a.y)||1;gx=(tx-a.x)/q;gy=(ty-a.y)/q;sp=5*w.spd*(a.run===undefined?1:a.run)*(a.hurt>0?.72:1)*Math.min(1,d/.4+.2)}}
   if(sp&&this.fx.length&&!a.fg){const s=this.roundFire(a,gx,gy);if(s){gx=s[0];gy=s[1];sp*=s[2]}}
   let slow=1;for(const b of this.teams[a.s].ag)if(b!==a&&(b.hp>0||b===this.me&&b.human&&this._hp>0)){const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy),me=b.human&&!a.act,w=me?1.5:1.15;if(d<w&&d>.001){gx+=dx/d*(w-d)*(me?1.7:1.1);gy+=dy/d*(w-d)*(me?1.7:1.1);if(sp<1.4&&d<.8||me&&sp<2.4&&d<1.2)sp=me?2.4:1.4}
     // keep a gap to the man in front
     if(sp>1&&d<1.9&&!a.tgt&&!me&&-(dx*gx+dy*gy)/(d||1)>.72&&(b.vx*gx+b.vy*gy)>.5)slow=Math.min(slow,.5+.5*clamp((d-1)/.9,0,1))}sp*=slow;
   const k=1-Math.exp(-dt*(sp?11:15));a.vx+=(gx*sp-a.vx)*k;a.vy+=(gy*sp-a.vy)*k;const r=.3,ox=a.x,oy=a.y;let nx=a.x+a.vx*dt;if(N.blk(a.x,a.y,nx+Math.sign(a.vx)*r,a.y-r*.8)||N.blk(a.x,a.y,nx+Math.sign(a.vx)*r,a.y+r*.8)){nx=a.x;a.vx=0}a.x=nx;let ny=a.y+a.vy*dt;if(N.blk(a.x,a.y,a.x-r*.8,ny+Math.sign(a.vy)*r)||N.blk(a.x,a.y,a.x+r*.8,ny+Math.sign(a.vy)*r)){ny=a.y;a.vy=0}a.y=ny;
   const mv=Math.hypot(a.x-ox,a.y-oy);if(sp>1&&a.goal){if(mv<dt*.5){a.stuck+=dt;if(a.stuck>.6){const c=N.free(a.x,a.y);a.wp=[c[0]+.5+(this.R()-.5)*.3,c[1]+.5+(this.R()-.5)*.3];a.vx=(a.wp[0]-a.x)*3;a.vy=(a.wp[1]-a.y)*3;a.x=lerp(a.x,c[0]+.5,.3);a.y=lerp(a.y,c[1]+.5,.3);if(a.stuck>3){a.plan.length>a.pi+1&&a.pi++;a.stuck=0;this.stk=(this.stk||0)+1}}}else a.stuck=Math.max(0,a.stuck-dt)}
   a.step+=mv;if(mv>dt*3.3){a.ft=(a.ft||0)+mv;if(a.ft>2){a.ft=0;this.hear(a,10,1.2);this.emit("foot",{a})}}}}
 // ---------- the end of a round ----------
 endRound(s,why,a){if(this.phase!=="live")return;this.phase="post";this.endT=2.6;this.win=s;this.why=why;this.score[s]++;const T=this.isT(s),L=this.ag;
  const pay=why==="elim"&&!(T&&this.bomb.st==="planted")?3250:why==="time"?3250:3500;for(const x of this.teams[s].ag)x.money=Math.min(16000,x.money+pay);const l=1-s,lb=LOSS[clamp(this.lossB[l],0,4)];for(const x of this.teams[l].ag)x.money=Math.min(16000,x.money+(why==="time"&&this.isT(l)&&x.hp>0?0:lb)+(this.isT(l)&&(this.bomb.st==="planted"||this.bomb.st==="defused")?600:0));this.lossB[l]=Math.min(4,this.lossB[l]+1);this.lossB[s]=Math.max(0,this.lossB[s]-1);if(this.lossB[s]>1)this.lossB[s]=1;
  if(this.cl[s]&&this.cl[s].hp>0){this.cl[s].st.cl++;this.clutch={a:this.cl[s],n:this.clN[s]}}else this.clutch=null;
  let mv=null,mb=-1;for(const x of this.teams[s].ag){const dmg=Object.values(this.teams[1-s].ag).reduce((q,v)=>q+(v.dmgBy[x.id]||0),0);const v=x.ra*100+dmg*.5+(x===a?120:0)+(this.clutch&&this.clutch.a===x?150:0)+(why==="boom"&&this.bomb.by===x?60:0);if(v>mb){mb=v;mv=x}}if(mv){mv.st.mvp++;this.mvp=mv}
  for(const x of L){if(x.ra)x.st.mk[x.ra]++;if(x.ra||x.asR===this.round||x.hp>0||x.tradR===this.round)x.st.kast++}
  const up=this.eqv[s]<this.eqv[l]*.6?.32:.2;this.mom[s]=clamp(this.mom[s]*.8+up,-1,1);this.mom[l]=clamp(this.mom[l]*.8-up,-1,1);this.boost=this.boost.map(v=>Math.max(0,v-1));this.strHist[s][this.ch[s].strat].w++;
  const h={r:this.round,s,why,T,buy:this.ch.map(c=>c.buy),str:this.ch.map(c=>c.strat),eq:this.eqv.slice(),mvp:mv&&mv.id,first:this.first?this.first.k.s:null,pl:this.bomb.site||null,cl:this.clutch?this.clutch.n:0,dur:this.time};this.hist.push(h);this.emit("end",{s,why,h});this.say("end",{s,why});
  const A=this.score,w=this.toWin;if(!this.ot){if(A[s]>=w)this.over=true;else if(this.round===this.half*2){this.ot=1;this.otB=A[0];this.swap(1)}else if(this.round===this.half)this.swap(0)}
  else{const n=this.round-this.half*2,m=(n-1)%6+1,d=Math.abs(A[0]-A[1]),x=[A[0]-this.otB,A[1]-this.otB];if(x[0]>=4||x[1]>=4)this.over=true;else if(m===3)this.swap(1);else if(m===6){this.ot++;this.otB=A[0];this.otBal=1;this.swap(1)}}
  if(this.over)this.winner=s}
 swap(ot){this.halves.push(this.score.slice());this.pend={ot}}
 // call when the round is finished: changes ends if needed, returns true if there's another round
 nextUp(){if(this.pend){const p=this.pend;this.pend=null;this.ts=1-this.ts;this.lossB=[1,1];for(const a of this.ag){a.hp=0;a.money=p.ot?10000:800}this.emit("half",p)}return!this.over}
 timeout(s){if(this.tos[s]<=0||this.phase!=="buy"||(this.toR||[])[s]===this.round)return false;(this.toR=this.toR||[])[s]=this.round;this.tos[s]--;this.mom[1-s]*=.35;if(this.mom[s]<0)this.mom[s]*=.25;this.boost[s]=3;this.emit("timeout",{s});return true}
 // plays the rest without drawing
 runRound(){if(this.phase==="buy")this.start();let n=0;while(this.phase!=="done"&&n++<9000)this.step(1/30);this.ev.length=0}
 finish(){let g=0;while(!this.over&&g++<120){if(this.phase==="idle"||this.phase==="done"){if(this.phase==="done")this.nextUp();if(this.over)break;this.plan()}this.runRound();if(this.over)break;this.nextUp();this.phase="idle"}return this}
 box(){const n=Math.max(1,this.hist.length);return this.teams.map(t=>t.ag.map(a=>statLine(a.p,a.st,n)))}}
function rating(s,n){n=Math.max(1,n);const kpr=s.k/n,dpr=s.d/n,apr=s.a/n,adr=s.dmg/n,ka=s.kast/n*100,imp=2.13*kpr+.42*apr-.41;return Math.max(0,.0073*ka+.3591*kpr-.5329*dpr+.2372*imp+.0032*adr+.1587)}
function statLine(p,s,n){return{id:p.id,name:p.name,k:s.k,d:s.d,a:s.a,adr:Math.round(s.dmg/n),dmg:s.dmg,hs:s.hs,kast:s.kast,ok:s.ok,od:s.od,mk:s.mk.slice(),cl:s.cl,mvp:s.mvp,n,rt:Math.round(rating(s,n)*100)/100}}
