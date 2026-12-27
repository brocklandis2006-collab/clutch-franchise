// post-plant, saving and reaction numbers
const E=require("./load.js")("MAPS,Match,baseWorld,engTeam");const W=E.baseWorld(),K=+process.argv[2]||3;
const o={r:0,pl:0,boom:0,tBoomAlive:0,tDie:0,ctDie:0,def:0,sv:0,svEnemy:0,svAlive:0,svAll:0,campT:0,ctSec:0,late:0,react:[],noreact:0,contact:0,frozen:0,live:0};
for(const m of E.MAPS)for(let i=0;i<K;i++){const M=new E.Match({map:m.id,seed:i*31+7,startT:i%2,teams:[E.engTeam(W[(i*2)%20],m.id),E.engTeam(W[(i*2+1)%20],m.id)]});while(!M.over){M.plan();M.start();o.r++;let g=0,con=null,rk=null,rot=false;const still=new Float32Array(10);let pre=null;
 while(M.phase!=="done"&&g++<9000){if(M.bomb.st==="planted"&&M.bomb.tl<.05)pre=M.ag.map(a=>a.hp>0);const was=M.bomb.st;M.step(1/30);const ct=1-M.ts,T=M.ts;if(M.phase==="live"){for(const a of M.ag)if(a.hp>0){o.live+=1/30;if(Math.hypot(a.vx,a.vy)<.3)still[a.id]+=1/30;else still[a.id]=0;if(a.s===ct){o.ctSec+=1/30;if(Math.hypot(a.x-M.N.tS[0],a.y-M.N.tS[1])<6)o.campT+=1/30}}
   if(!con&&M.bomb.st!=="planted")for(const s of["A","B"]){const S=M.N.sites[s];const n=M.intel[ct].filter((q,j)=>q&&!q.snd&&M.ag[j].hp>0&&M.time-q.t<1.5&&Math.hypot(q.x-S.c[0],q.y-S.c[1])<14).length;if(n>=2){con=M.time;rk=s;o.contact++}}
   if(con&&!rot&&M.time-con<8){if(M.teams[ct].ag.some(a=>a.hp>0&&a.group===rk&&a.rotAt&&a.rotAt>=con-3)||M.log.some(l=>l.r===M.round&&l.k==="rotate"&&l.site===rk&&l.time>=con-4)){rot=true;o.react.push(Math.max(0,M.log.filter(l=>l.r===M.round&&l.k==="rotate"&&l.site===rk).map(l=>l.time).pop()-con||0))}}}
  if(was==="planted"&&M.bomb.st==="blown"&&pre){o.boom++;M.ag.forEach((a,j)=>{if(!pre[j])return;const d=Math.hypot(a.x-M.bomb.x,a.y-M.bomb.y);if(a.s===T){o.tBoomAlive++;if(a.hp<=0)o.tDie++}else if(a.hp<=0)o.ctDie++;else{o.svAlive++}})}}
 if(con&&!rot)o.noreact++;if(M.bomb.site)o.pl++;if(M.why==="defuse")o.def++;for(const s of[0,1])if(M.tac[s].ph==="save"){o.sv++;for(const a of M.teams[s].ag)if(a.hp>0){o.svAll++;const e=M.isT(s)?M.N.cS:M.N.tS;if(Math.hypot(a.x-e[0],a.y-e[1])<7)o.svEnemy++}}
 M.nextUp()}}
const p=(a,b)=>(a/(b||1)*100).toFixed(0)+"%",av=l=>l.length?(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1):"-";
console.log("rounds",o.r,"| planted",p(o.pl,o.r),"| defused",p(o.def,o.pl),"of plants | blew up",p(o.boom,o.pl));
console.log("attackers alive at the blast who die in it:",p(o.tDie,o.tBoomAlive),`(${o.tDie}/${o.tBoomAlive})`,"| defenders lost to the blast per boom",(o.ctDie/o.boom).toFixed(2));
console.log("saves",o.sv,"| savers who end in the enemy spawn",p(o.svEnemy,o.svAll),"| defender time spent at attacker spawn",p(o.campT,o.ctSec));
console.log("contact at a site with 2+ seen:",o.contact,"| nobody rotates",p(o.noreact,o.contact),"| average delay",av(o.react)+"s");
