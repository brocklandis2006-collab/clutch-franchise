// hunts for silly behaviour, with and without a person on the team: node test/bugs.js N
const E=require("./load.js")("MAPS,Match,baseWorld,engTeam,WP,angDiff,INP0");const W=E.baseWorld(),N=+process.argv[2]||2,only=process.argv[3];
const B={min:0,rounds:0,blind:0,stuck:0,wall:0,noDefuse:0,bombLost:0,ranOut:0,shotIdle:0,hurtHits:0,wiggle:0,jam:0,openIdle:0,spawnT:0,friend:0},ex={};const note=(k,s)=>{B[k]++;(ex[k]=ex[k]||[]).length<4&&ex[k].push(s)};
for(const m of E.MAPS){if(only&&m.id!==only)continue;for(let g=0;g<N*2;g++){const hum=g%2,M=new E.Match({map:m.id,seed:g*17+3,startT:g>>1&1,...(hum?{human:0,play:1}:{}),teams:[E.engTeam(W[4],m.id),E.engTeam(W[5],m.id)],toWin:7});const Z=M.ag.map(()=>({}));
 const hurt=M.hurt;M.hurt=function(b,d,a,by,h){hurt.call(this,b,d,a,by,h);if(a&&a.s!==b.s&&b.hp>0&&!b.human&&by!=="fire"&&by!=="he"){B.hurtHits++;const z=Z[b.id];if(!z.hu)z.hu={t:this.time,a}}};
 while(!M.over){M.plan();M.start();B.rounds++;Z.forEach((z,i)=>{for(const k in z)delete z[k]});let noD=0,lost=0,sp=0;while(M.phase==="live"){
   const h=M.me;if(hum&&h&&h.hp>0){// stands with his team for a bit, then goes where the site is, slowly
     const I=h.inp,S=M.N.sites[M.tac[h.s].site||"A"].plant,c=M.N.free(...S),f=M.N.field(...c);let b=[h.x|0,h.y|0],v=f[b[1]*96+b[0]],t=null;for(let j=0;j<8;j++){const X=b[0]+[1,-1,0,0,1,1,-1,-1][j],Y=b[1]+[0,0,1,-1,1,-1,1,-1][j];if(M.N.step(b[0],b[1],j)&&f[Y*96+X]<v){v=f[Y*96+X];t=[X,Y]}}I.mx=I.my=0;if(t&&M.time%8<6){const dx=t[0]+.5-h.x,dy=t[1]+.5-h.y,d=Math.hypot(dx,dy)||1;I.mx=dx/d;I.my=dy/d;I.ang=Math.atan2(dy,dx)}const u=M.canUse(h);I.use=u&&u.k!=="gun"?1:0}
   M.step(1/30);if(M.phase!=="live")break;B.min+=1/1800;const b=M.bomb;
   for(const a of M.ag){if(a.hp<=0||a.human)continue;const z=Z[a.id],E2=M.teams[1-a.s].ag,w=`${m.id} r${M.round} t${M.time.toFixed(1)} ${a.name} ${M.isT(a.s)?"T":"CT"} ${a.x.toFixed(1)},${a.y.toFixed(1)}`;
    // somebody in plain view in front of him and he does nothing
    let vis=0;for(const q of E2)if(q.hp>0&&!a.fl){const d=Math.hypot(q.x-a.x,q.y-a.y);if(d<20&&M.see(a,q))vis=1}z.bl=vis&&!a.tgt?(z.bl||0)+1/30:0;if(z.bl>1.1){note("blind",w);z.bl=-5}
    if(z.hu){if(a.tgt||Math.hypot(a.vx,a.vy)>1.5||a.act)z.hu=null;else if(M.time-z.hu.t>.9){if(Math.abs(E.angDiff(a.ang,Math.atan2(z.hu.a.y-a.y,z.hu.a.x-a.x)))>1)note("shotIdle",w);z.hu=null}}
    if(a.goal&&!a.act&&Math.hypot(a.goal[0]-a.x,a.goal[1]-a.y)>1.5&&Math.hypot(a.vx,a.vy)<.25)z.st=(z.st||0)+1/30;else z.st=0;if(z.st>1.2){note("stuck",w+" goal "+a.goal.map(v=>v.toFixed(1)));z.st=-6}
    const wl=M.N.ray(a.x,a.y,Math.cos(a.ang),Math.sin(a.ang),6)<1.1&&!a.tgt&&!a.act&&Math.hypot(a.vx,a.vy)<.5;z.wl=wl?(z.wl||0)+1/30:0;if(z.wl>2){note("wall",w+` ${a.group} hold ${!!a.holding} look ${a.look&&a.look.map(v=>v.toFixed(1))}`);z.wl=-8}
    // running back and forth on the spot
    if(!z.h)z.h=[];if((M.tick%6)===0){z.h.push([a.x,a.y]);if(z.h.length>30)z.h.shift();if(z.h.length===30){let l=0;for(let i=1;i<30;i++)l+=Math.hypot(z.h[i][0]-z.h[i-1][0],z.h[i][1]-z.h[i-1][1]);const X=z.h.map(p=>p[0]),Y=z.h.map(p=>p[1]),ext=Math.max(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y));if(l>8&&ext<2.4&&!a.tgt){note("wiggle",w+` ${a.group} wing ${a.wing} trd ${a.trd>M.time} hlp ${a.hlp}`);z.h=[]}}}
    if(M.time>16&&M.isT(a.s)&&Math.hypot(a.x-M.N.tS[0],a.y-M.N.tS[1])<7&&!a.sv){if(!z.sp){z.sp=1;note("spawnT",w+" "+(M.tac[a.s].ph)+" wing "+a.wing)}}}
   // everyone dead and nobody defuses; the bomb lies there and nobody wants it
   if(b.st==="planted"&&!M.alive(M.ts).length&&b.tl>9){const c=M.alive(1-M.ts);noD=c.some(a=>a.act==="defuse"||a.human)?0:noD+1/30;if(noD>12){note("noDefuse",`${m.id} r${M.round} t${M.time.toFixed(1)}`);noD=-99}}
   if(b.st==="drop"){lost+=1/30;if(lost>14){note("bombLost",`${m.id} r${M.round} t${M.time.toFixed(1)} alive ${M.alive(M.ts).length} ph ${M.tac[M.ts].ph} fetch ${M.alive(M.ts).map(a=>a.fetch)}`);lost=-99}}else lost=0}
  if(M.why==="time"&&M.alive(M.ts).length>=2&&M.tac[M.ts].ph!=="save"){const h=M.me;note("ranOut",`${m.id} r${M.round} alive ${M.alive(M.ts).length}v${M.alive(1-M.ts).length} ph ${M.tac[M.ts].ph} human ${hum&&M.isT(0)?(h.hp>0?(h.bomb?"has bomb":"alive"):"dead"):"no"}`)}
  while(M.phase!=="done")M.step(1/30);M.ev.length=0;M.nextUp()}}}
console.log(JSON.stringify(B,(k,v)=>typeof v==="number"?Math.round(v*10)/10:v));for(const k in ex)console.log(k,ex[k]);
