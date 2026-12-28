// ===== The better half of the computer players: trading, information, grenades, gadgets, falling back, flanking =====
{const P=Siege.prototype,sk=(a,k)=>((a.p[k]??70)-70)/30,F=P.fight,AT=P.attack,DF=P.defend,HP=P.holdPost,EM=P.emit,HL=P.help,PL=P.planRound,PD=P.prepDef,WK=P.walk;
 // the old way of playing can be switched on for one team, to compare
 P.nw=function(a){return this.o.old!==a.t};
 // a corner of the site few doors can see
 P.quiet=function(i=0){const H=this.H,l=this.S.l,o=this.siteN.map(n=>{const[,x,y]=H.npos(n);let c=0;for(const q of this.entries)if(H.los(x+.5,y+.5,l*SH+.6,q.x+q.nx*.3,q.y+q.ny*.3,q.z))c+=q.k==="door"?2:1;return[c+this.R()*.9,n]}).sort((a,b)=>a[0]-b[0]);return o[Math.min(o.length-1,i*3)][1]};
 P.planRound=function(c){PL.call(this,c);this.tr=[];this.newE=[];const d0={fast:[0,2],slow:[9,20]}[this.style]||[4,13],gd={};for(const a of this.ag)if(!a.human){a.bot.nt={};const g=a.bot.g||0;gd[g]=gd[g]??this.R.f(d0[0],d0[1]);a.bot.dl0=gd[g]+this.R()*2+(a.bot.br?4:0)}};
 // ---------- everybody hears of what just happened
 P.emit=function(t,o){const e=EM.call(this,t,o);if(this.phase!=="live"||!this.ag)return e;
  if((t==="kill"||t==="down")&&o.by&&o.by!==o.b&&o.by.s!==o.b.s){for(const a of this.ag){if(a.s!==o.b.s||a===o.b||a.human||a.hp<=0||a.down||!this.nw(a))continue;const d=Math.hypot(a.x-o.b.x,a.y-o.b.y)+Math.abs(a.z-o.b.z)*2;if(d<10&&this.R()<(a.s?.5:.75)+.2*sk(a,"team"))a.bot.trd={x:o.by.x,y:o.by.y,z:o.by.z,t:this.time};this.spotOne(a.s,o.by)}
   if(!o.by.human&&this.nw(o.by)&&o.by.s&&this.R()<.45)o.by.bot.mvA=this.time+this.R.f(.8,1.8)}
  if(t==="boom"&&/charge|burn/.test(o.k))this.onHole(o);return e};
 P.spotOne=function(s,b){const I=this.intel[s][b.id];if(!I||I.t<this.time-.3)this.intel[s][b.id]={x:b.x,y:b.y,z:b.z,t:this.time-.3,src:"kill"}};
 // a new way in: the ones closest find a better angle on it
 P.onHole=function(o){const H=this.H,l=this.S.l;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(const e of[H.ev(l,(o.x|0)+i,(o.y|0)+j),H.eh(l,(o.x|0)+i,(o.y|0)+j)]){const m=H.meta.get(e);if(!m||m.k!=="wall"||m.op)continue;const p=H.pass(e);if(!p.k||p.k==="v")continue;const[,x,y,h]=H.epos(e),a=H.cid(l,x,y),b=h?H.cid(l,x,y-1):H.cid(l,x-1,y);if(!this.siteSet.has(a)&&!this.siteSet.has(b))continue;m.op=1;const inA=this.siteSet.has(a);this.entries.push({e,x:h?x+.5:x,y:h?y:y+.5,z:l*SH+1.3,nx:h?0:inA?1:-1,ny:h?(inA?1:-1):0,in:inA?a:b,out:inA?b:a,oi:1,k:"hole"})}
  if(Math.abs(o.z-(l+1)*SH)<.5&&this.siteSet.has(H.cid(l,o.x|0,o.y|0)))this.entries.push({e:-1,x:o.x,y:o.y,z:(l+1)*SH-.3,nx:0,ny:0,in:H.cid(l,o.x|0,o.y|0),out:H.cid(l,o.x|0,o.y|0),oi:1,k:"hole"});
  const D=this.ag.filter(a=>a.s&&!a.human&&a.hp>0&&!a.down&&!a.bot.roam&&this.nw(a)).sort((p,q)=>Math.hypot(p.x-o.x,p.y-o.y)-Math.hypot(q.x-o.x,q.y-o.y)).slice(0,2);D.forEach((a,i)=>a.bot.mvA=this.time+.5+i*.5)};
 // ---------- a clear shot at a thing
 P.seesOb=function(a,q,far){const e=this.eye(a),d=Math.hypot(q.x-e[0],q.y-e[1],q.z-e[2]);if(d>far||d<.4||Math.abs(angDiff(a.yaw,Math.atan2(q.y-e[1],q.x-e[0])))>1.05)return false;return this.H.los(e[0],e[1],e[2],q.x+(q.nx||0)*.05,q.y+(q.ny||0)*.05,q.z+.06)&&!(this.fx.length&&this.smoked(e[0],e[1],e[2],q.x,q.y,q.z))};
 P.gadgetHunt=function(a,dt){const B=a.bot;if(a.rel>0||a.mag[a.cur]<=0)return false;let q=B.oq;if(q&&(q.dead||this.time>B.oqT)){B.oq=q=null}if(!q){if((B.ot=(B.ot||0)-dt)>0)return false;B.ot=.22;if(!B.nt)B.nt={};for(const o of this.ob){if(o.s===a.s||o.k==="cover"||o.k==="charge"&&o.go!=null||this.offline(o)&&o.k!=="cam")continue;const far=o.k==="drone"?9:o.k==="cam"?(o.own?6:11):o.k==="trap"?6:9;if(!this.seesOb(a,o,far))continue;if(B.nt[o.id]==null)B.nt[o.id]=this.R()<(o.k==="trap"?.3:o.k==="drone"?(this.phase==="live"?.6:.32):o.own?.45:.8)+.2*sk(a,"sense")?1:0;if(B.nt[o.id]){q=B.oq=o;B.oqT=this.time+2.6;break}}if(!q)return false}
  a.mvx=a.mvy=0;a.wantAds=1;const f=this.face(a,q.x,q.y,q.z+(q.k==="drone"?.08:0),dt,this.lv(a).turn),e=this.eye(a),p=Math.atan2(q.z-e[2],Math.hypot(q.x-e[0],q.y-e[1]));if(f<.035&&Math.abs(p-a.pit)<.035&&a.ads>.6&&!this.mateIn(a)){this.shoot(a);if(a.rc>3){B.oq=null;B.ot=.3}}return true};
 // ---------- shooting through a wall at somebody a camera, a drone or a friend can see
 P.wallShot=function(a,dt){const B=a.bot;if(a.mag[a.cur]<9||a.rel>0||WP[a.cur].pel>1)return false;let q=B.ws;if(!q){if((B.wsT=(B.wsT||0)-dt)>0)return false;B.wsT=.35;const e=this.eye(a),I=this.intel[a.s];for(const i in I){const o=I[i],b=this.ag[i];if(!b||b.hp<=0||this.time-o.t>.7||o.src==="kill")continue;const d=Math.hypot(o.x-e[0],o.y-e[1]);if(d>13||d<1.5||Math.abs(o.z-a.z)>4)continue;const w=this.thinWay(e,[o.x,o.y,o.z+1.05]);if(w>0&&w<3){if(this.R()<.4+.35*sk(a,"sense")){q=B.ws={x:o.x,y:o.y,z:o.z+1.05,i,t:this.time+.9+this.R()*.5}}else B.wsT=2.5;break}}if(!q)return false}
  if(this.time>q.t||a.mag[a.cur]<4){B.ws=null;B.wsT=4;return false}const o=this.intel[a.s][q.i];if(o&&this.time-o.t<.4){q.x=o.x;q.y=o.y}a.mvx=a.mvy=0;a.wantAds=1;if(this.face(a,q.x+Math.sin(this.time*17)*.22,q.y+Math.cos(this.time*13)*.22,q.z,dt,this.lv(a).turn)<.07&&!this.mateIn(a))this.shoot(a);return true};
 // how many thin walls are in between, or -1 when something solid is
 P.thinWay=function(e,t){const H=this.H,dx=t[0]-e[0],dy=t[1]-e[1],dz=t[2]-e[2],L=Math.hypot(dx,dy,dz);let o=0,n=0;const u=[dx/L,dy/L,dz/L];for(let i=0;i<5;i++){const h=H.ray(e[0]+u[0]*o,e[1]+u[1]*o,e[2]+u[2]*o,u[0],u[1],u[2],L-o);if(!h.k)return n;if(h.k==="prop"&&!WOOD.test(h.p.k)||h.k==="ground"||h.k==="stair"||h.k==="out"||(h.k==="wall"||h.k==="slab")&&TOUGH[h.m]>2)return-1;if(h.m!==M_GLASS)n++;o+=h.d+.02}return-1};
 // throws something so it lands about there
 P.lob=function(a,k,x,y,z){const e=this.eye(a),d=Math.hypot(x-e[0],y-e[1]),v=k==="impact"?14:11,g=11,dz=z-e[2];let best=null;for(let p=-1.1;p<.8;p+=.05){const t=d/(Math.cos(p)*v),Z=Math.sin(p)*v*t-g*t*t/2;const m=Math.abs(Z-dz);if(best==null||m<best[0])best=[m,p]}if(best[0]>1.2)return false;a.yaw=Math.atan2(y-e[1],x-e[0]);a.pit=best[1]-.12;const n=(a.nd[k]||0);if(k==="fire"){if(a.gad<=0)return false;a.gad--;this.throwN(a,"fire");return true}this.throwN(a,k);return a.nd[k]<n};
 // ---------- a gunfight, or what to do when there is nobody to shoot
 P.fight=function(a,dt){if(!this.nw(a))return F.call(this,a,dt);const B=a.bot,live=this.phase==="live";if(a.drv&&!a.human){if(!live||this.flyDrone(a,dt))return live;a.drv=null}
  const r=F.call(this,a,dt);if(live&&a.tgt){B.ws=B.oq=null;if(a.shd&&Math.hypot(a.tgt.x-a.x,a.tgt.y-a.y)>13)a.shd=0;
   // hurt and outnumbered: step out of it
   if(a.hp<42&&!a.act&&!a.rope&&this.time-(a.lastHurt||-9)<1&&this.R()<dt*2.2&&this.alive(a.s).length>1){B.fb=this.time+3.5;B.fbN=null}}
  if(B.fb>this.time&&!a.act&&!a.rope&&live&&this.fallBack(a,dt))return true;
  if(r||a.act||a.rope||a.vlt||a.down)return r;
  if(!live){if(a.s){for(const q of this.ob)if(q.k==="drone"&&Math.hypot(q.x-a.x,q.y-a.y)<4.6&&Math.abs(q.z-a.z)<1.5)return this.droneHunt(a,dt)}return false}
  if(this.gadgetHunt(a,dt))return true;if(this.wallShot(a,dt))return true;return this.support(a,dt)};
 P.droneHunt=function(a,dt){const B=a.bot;if(this.time<(B.dhT||0))return false;const r=this.gadgetHunt(a,dt);if(!r)B.dhT=this.time+.4;return r};
 P.fallBack=function(a,dt){const B=a.bot,H=this.H;if(B.fbN==null){const o=[],l=this.lvl(a.z),I=this.nearIntel(a,30,6)||a.hear;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=(a.x|0)+i,y=(a.y|0)+j;if(!H.stand(l,x,y)||H.stair[H.cid(l,x,y)]>=0||a.s&&H.room(l,x,y)===".")continue;const d=Math.hypot(i,j);if(d<1.5||d>7)continue;let s=-d*.25+this.R();if(I){if(H.los(I.x,I.y,I.z+1.5,x+.5,y+.5,l*SH+1.2))s-=4;s+=Math.hypot(I.x-x,I.y-y)*.18}o.push([s,H.cid(l,x,y)])}if(!o.length){B.fb=0;return false}o.sort((p,q)=>q[0]-p[0]);B.fbN=o[0][1]}
  if(H.near(a.x,a.y,a.z)===B.fbN||!this.goTo(a,B.fbN)){a.mvx=a.mvy=0;if(a.mag[a.cur]<WP[a.cur].mag*.7)this.reload(a);this.watch(a,dt);a.st=1;return true}this.walk(a,dt);a.run=a.tgt?0:1;if(!a.tgt)this.lookWay(a,dt);return true};
 // ---------- gadgets and grenades at the right moment
 P.support=function(a,dt){const B=a.bot,H=this.H,T=this.time;
  // trade: go where the shot came from while he is still busy
  const tr=B.trd;if(tr){if(T-tr.t>3.2||a.hp<35)B.trd=null;else if((this.goT||a.s||this.alive(0).length>=this.alive(1).length)&&this.goTo(a,H.near(tr.x,tr.y,tr.z))){this.walk(a,dt);a.run=0;this.face(a,tr.x,tr.y,tr.z+1.2,dt,this.lv(a).turn*.9);if(Math.hypot(tr.x-a.x,tr.y-a.y)<2)B.trd=null;return true}}
  if((B.sT=(B.sT||0)-dt)>0)return false;B.sT=.4+this.R()*.3;const k=a.O.gad,q=this.nearIntel(a,14,2.2),d=q?Math.hypot(q.x-a.x,q.y-a.y):99;
  if(k==="dart"&&a.gad>0){for(const b of this.ag)if(b.s===a.s&&b!==a&&b.hp>0&&(b.down||b.hp<55)&&Math.hypot(b.x-a.x,b.y-a.y)<14){const e=this.eye(a),p=this.parts(b)[1];if(H.los(e[0],e[1],e[2],p[0],p[1],p[2])){a.yaw=Math.atan2(b.y-a.y,b.x-a.x);a.gad--;this.heal1(a,b);return false}}if(a.hp<45){a.gad--;this.heal1(a,a)}}
  if(k==="ghost"&&a.gad>0&&!(a.gh>T)&&(B.roam&&q&&d<13||B.hunt)){this.useGad(a);return false}
  if(a.s){// defenders throw impacts at a door someone is behind
   if(a.nd.impact>0&&q&&d>3.5&&d<11&&q.src!=="eye"&&T-q.t<1.2&&this.R()<.3&&!this.ag.some(b=>b.s===a.s&&b!==a&&b.hp>0&&Math.hypot(b.x-q.x,b.y-q.y)<3)&&this.openTo(a,q)){this.lob(a,"impact",q.x,q.y,q.z+.3);return false}
   if(a.hp<65&&T-a.lastSeen>4){const h=this.ob.find(o=>o.k==="heal"&&!this.offline(o)&&Math.hypot(o.x-a.x,o.y-a.y)<14&&Math.abs(o.z-a.z)<1.5);if(h&&Math.hypot(h.x-a.x,h.y-a.y)>1.8&&this.goTo(a,H.near(h.x,h.y,h.z))){this.walk(a,dt);this.lookWay(a,dt);B.sT=0;return true}if(h){a.mvx=a.mvy=0;this.watch(a,dt);B.sT=0;return true}}
   return false}
  if(k==="fire"&&a.gad>0&&!a.shd){const b=this.bomb;let t=null;if(b.st==="planted"){const h=this.ag.find(o=>o.act&&o.act.k==="defuse");if(h&&h.act.t>.5)t=b}else if(q&&this.goT&&d>4&&d<12&&this.R()<.35)t=q;if(t&&!this.ag.some(o=>o.s===0&&o.hp>0&&Math.hypot(o.x-t.x,o.y-t.y)<2.6)&&this.openTo(a,t)){this.lob(a,"fire",t.x,t.y,t.z+.1);return false}}
  if(a.nd.he>0&&q&&T-q.t<1.5&&d>4.5&&d<12&&q.src!=="eye"&&this.R()<.4&&!this.ag.some(b=>b.s===a.s&&b!==a&&b.hp>0&&Math.hypot(b.x-q.x,b.y-q.y)<4.5)&&this.openTo(a,q)){this.lob(a,"he",q.x,q.y,q.z+.2)}return false};
 // could something thrown get near there
 P.openTo=function(a,q){const e=this.eye(a);const h=this.H.ray(e[0],e[1],e[2],(q.x-e[0])/Math.max(.1,Math.hypot(q.x-e[0],q.y-e[1])),(q.y-e[1])/Math.max(.1,Math.hypot(q.x-e[0],q.y-e[1])),.08,30);return h.d>Math.hypot(q.x-e[0],q.y-e[1])-1.6||h.m===M_GLASS};
 // ---------- a look with a drone before going in
 P.flyDrone=function(a,dt){const B=a.bot,q=a.drv;if(!q||q.dead||this.time>B.mdT||this.time-(a.lastHurt||-9)<1||a.hear&&this.time-a.hear.t<.5&&a.hear.d<6&&a.hear.k==="step"){if(q){q.mx=q.my=0}a.drv=null;return false}a.mvx=a.mvy=0;a.st=1;this.driveBot(a,q,B,dt);return true};
 P.wantDrone=function(a){const B=a.bot;if(B.md>=1||a.dr<=0||this.time-a.lastSeen<5||this.style==="fast")return false;const I=this.intel[0];for(const i in I)if(this.time-I[i].t<4)return false;if(this.ob.some(q=>q.k==="drone"&&this.siteSet.has(this.H.near(q.x,q.y,q.z))))return false;if(this.ag.some(b=>b.s===0&&b!==a&&b.drv))return false;const q=this.launch(a);if(!q)return false;B.md=(B.md||0)+1;B.dr=q;B.dp=null;B.dhold=0;B.dsite=1;B.dl=[this.R.pick(this.siteN),this.R.pick(this.siteN)];B.mdT=this.time+11;a.drv=q;return true};
 // the group stays with the one who opens the wall
 const SG=P.stage;P.stage=function(a){const B=a.bot,H=this.H;if(!this.nw(a)||B.stg!=null)return SG.call(this,a);const o=this.ag.find(o=>o.s===0&&o!==a&&o.hp>0&&!o.down&&o.bot.br&&o.bot.br.st<3&&(o.bot.g===B.g||this.style==="fast"));if(!o)return SG.call(this,a);const[l,x,y]=H.npos(o.bot.br.w.out),t=[],w=o.bot.br.w,used=this.ag.filter(b=>b.s===0&&b!==a).map(b=>b.bot.stg);for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const n=H.cid(l,x+i,y+j),d=Math.hypot(i,j);if(d<2||d>4.6||!H.stand(l,x+i,y+j)||H.stair[n]>=0||this.siteSet.has(n)||used.includes(n)||H.room(l,x+i,y+j)!==H.room(l,x,y))continue;t.push([Math.abs(d-2.6)+this.siteEyes(l,x+i,y+j)*.8+(H.los(x+i+.5,y+j+.5,l*SH+1.4,w.x+(w.nx?-w.nx*.2:0),w.y+(w.ny?-w.ny*.2:0),l*SH+1.4)?0:1.2)+this.R()*.6,n])}if(!t.length)return SG.call(this,a);t.sort((p,q)=>p[0]-q[0]);return B.stg=t[0][1]};
 // ---------- going in
 P.attack=function(a,dt){if(!this.nw(a))return AT.call(this,a,dt);const B=a.bot,H=this.H,b=this.bomb;
  // look before running: a drone first, everybody else keeps behind the cover
  if(!this.goT&&!this.order[0]&&this.live-this.left<B.dl0&&H.room(this.lvl(a.z),a.x|0,a.y|0)==="."){a.mvx=a.mvy=0;if(this.live-this.left>.5&&this.wantDrone(a))return;this.watch(a,dt);return}
  if(b.st!=="planted"&&!a.rope&&!a.vlt){if(!this.goT&&B.rdy&&!(B.br&&B.br.st<3)&&this.left>80&&this.wantDrone(a)){a.mvx=a.mvy=0;return}
   if(this.goT){// somebody else is planting: turn your back on him
    const pl=this.ag.find(o=>o.s===0&&o.act&&o.act.k==="plant");if(pl&&pl!==a&&this.siteSet.has(H.near(a.x,a.y,a.z))){a.mvx=a.mvy=0;this.coverPlant(a,pl,dt);return}
    if(this.entry(a,dt))return;
    if(b.by===a&&!B.smk&&this.siteSet.has(H.near(a.x,a.y,a.z))&&B.pn!=null&&H.near(a.x,a.y,a.z)===B.pn){B.smk=1;this.planterSmoke(a)}}}
  AT.call(this,a,dt);if(a.op==="bulwark"&&this.goT&&!a.act&&b.by!==a&&a.gad>0&&!a.tgt){const n=B.path&&B.path[B.pi];if(!a.shd&&n&&H.room(...H.npos(n.n))!=="."&&!this.siteSet.has(H.near(a.x,a.y,a.z))){a.shd=1;this.swap(a,a.sec)}}if(a.shd&&b.by===a)a.shd=0};
 P.coverPlant=function(a,pl,dt){const B=a.bot;if((B.cpT=(B.cpT||0)-dt)<=0){B.cpT=this.R.f(1,2);const e=this.eye(a),o=this.entries.filter(q=>Math.hypot(q.x-a.x,q.y-a.y)<13&&this.H.los(e[0],e[1],e[2],q.x+q.nx*.3,q.y+q.ny*.3,q.z));B.cpQ=o.length?this.R.pick(o):null}const h=a.hear;if(h&&this.time-h.t<1.5)this.face(a,h.x,h.y,h.z+1.2,dt,this.lv(a).turn*.8);else if(B.cpQ)this.face(a,B.cpQ.x,B.cpQ.y,B.cpQ.z,dt,5);else this.watch(a,dt);a.wantAds=1;a.st=1;void pl};
 // the one with the defuser smokes himself in when nobody else has cleared the room
 P.planterSmoke=function(a){if(a.nd.smoke>0){a.pit=-1.25;this.throwN(a,"smoke",.25)}};
 // the last step before the room: wait for a friend, blind or jam it, then go
 P.entry=function(a,dt){const B=a.bot,H=this.H;if(B.en||!B.path||this.siteSet.has(H.near(a.x,a.y,a.z)))return false;let k=-1;for(let i=B.pi;i<Math.min(B.path.length,B.pi+3);i++)if(this.siteSet.has(B.path[i].n)){k=i;break}if(k<0)return false;const[,x,y]=H.npos(B.path[k].n);if(!B.enT){B.enT=this.time;B.enF=0}const w=this.time-B.enT,A=this.alive(0),near=A.filter(o=>o!==a&&Math.hypot(o.x-a.x,o.y-a.y)<6&&Math.abs(o.z-a.z)<2).length;
  if(!B.enF){if(a.op==="hush"&&a.gad>0&&this.ob.some(q=>q.s===1&&!q.ps&&!this.offline(q)&&Math.hypot(q.x-a.x,q.y-a.y,q.z-a.z)<7)){B.enF=this.time;this.begin(a,"pulse",{p:{}});return true}
   const z=this.S.l*SH;if(a.nd.flash>0&&B.path[k].how!=="rope"&&this.openTo(a,{x:x+.5,y:y+.5})){const u=Math.atan2(y+.5-a.y,x+.5-a.x);if(this.lob(a,"flash",x+.5+Math.cos(u)*2.4,y+.5+Math.sin(u)*2.4,z+.4)){B.enF=this.time;return true}}B.enF=-1}
  const go=B.enF>0?this.time-B.enF>1.25:near>0||w>3||A.length<3||this.left<30;if(go||w>5){B.en=1;return false}a.mvx=a.mvy=0;this.face(a,x+.5,y+.5,this.S.l*SH+1.35,dt,this.lv(a).turn*.7);a.wantAds=1;return true};
 // a place to plant that the doors can't see well, with a friend's smoke if there is one
 P.plantSpot=function(){const H=this.H,l=this.S.l,c=this.bomb.by||this.bomb;let b=this.siteN[0],bs=-1e9;for(const n of this.siteN){const[,x,y]=H.npos(n);let s=this.R()*1.2-Math.hypot(c.x-x,c.y-y)*.55;for(const q of this.entries)if(H.los(x+.5,y+.5,l*SH+.7,q.x+q.nx*.3,q.y+q.ny*.3,q.z))s-=q.k==="win"?.5:.8;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!H.stand(l,x+i,y+j))s+=.35;if(s>bs){bs=s;b=n}}return b};
 // ---------- defending
 P.defend=function(a,dt){if(!this.nw(a))return DF.call(this,a,dt);const B=a.bot,H=this.H,T=this.time;
  if(B.mvA&&T>B.mvA&&!a.tgt){B.mvA=0;B.at=0;this.posts([a])}
  // when they go for the rooms, a roamer comes from behind
  if(this.goT&&B.roam&&!B.fl&&this.alive(1).length>1&&T-this.goT>1){B.fl=T}if(B.fl&&T-B.fl<22&&this.bomb.st!=="planted"){let q=null,bd=30;for(const i in this.intel[1]){const o=this.intel[1][i];if(this.ag[i].hp<=0||T-o.t>9)continue;const d=Math.hypot(o.x-a.x,o.y-a.y);if(d<bd){bd=d;q=o}}if(!q&&a.hear&&T-a.hear.t<6)q=a.hear;if(q){const n=H.near(q.x,q.y,q.z);if(H.room(...H.npos(n))!=="."&&H.near(a.x,a.y,a.z)!==n&&this.goTo(a,n)){this.walk(a,dt);a.slow=bd<8?1:0;this.lookWay(a,dt);return}}}
  DF.call(this,a,dt)};
 // holding: lean out instead of standing in the open, and keep the head low near windows
 P.holdPost=function(a,dt){HP.call(this,a,dt);if(!this.nw(a)||this.phase!=="live"||a.mvx||a.mvy)return;const B=a.bot,q=B.lko;if(!q)return;if((B.lnT=(B.lnT||0)-dt)<=0){B.lnT=.6;B.ln=0;const H=this.H,z=this.eyeZ(a);if(!H.los(a.x,a.y,z,q.x+q.nx*.3||q.x,q.y+q.ny*.3||q.y,q.z)){for(const s of[1,-1]){const x=a.x-Math.sin(a.yaw)*s*.42,y=a.y+Math.cos(a.yaw)*s*.42;if(!H.ray(a.x,a.y,z,-Math.sin(a.yaw)*s,Math.cos(a.yaw)*s,0,.5).k&&H.los(x,y,z,q.x+(q.nx||0)*.3,q.y+(q.ny||0)*.3,q.z)){B.ln=s;break}}}}a.lean=B.ln||0};
 // eyes: the way ahead, but also every opening on the side that hasn't been looked at yet
 const LW=P.lookWay;P.lookWay=function(a,dt){const B=a.bot;if(!this.nw(a)||this.phase!=="live")return LW.call(this,a,dt);const h=a.hear;if(h&&this.time-h.t<1.6&&h.d<14||this.nearIntel(a,7,2.5))return LW.call(this,a,dt);const H=this.H,l=this.lvl(a.z);if(H.room(l,a.x|0,a.y|0)===".")return LW.call(this,a,dt);
  if((B.svT=(B.svT||0)-dt)<=0){B.svT=.3;B.sv=B.sv&&this.time<B.sv.t?B.sv:null;if(!B.sv){const e=this.eye(a),ck=B.ck||(B.ck=new Map());let b=null,bd=6.5;for(const i of H.doors){const p=H.epos(i);if(p[0]!==l||ck.get(i)>this.time)continue;const x=p[3]?p[1]+.5:p[1],y=p[3]?p[2]:p[2]+.5,d=Math.hypot(x-a.x,y-a.y);if(d<1||d>bd||Math.abs(angDiff(a.yaw,Math.atan2(y-a.y,x-a.x)))>2.2||!H.los(e[0],e[1],e[2],lerp(x,e[0],.08),lerp(y,e[1],.08),l*SH+1.35))continue;bd=d;b={x,y,i}}if(b){ck.set(b.i,this.time+7);B.sv={x:b.x,y:b.y,z:l*SH+1.35,t:this.time+.55}}}}
  if(B.sv&&this.time<B.sv.t){this.face(a,B.sv.x,B.sv.y,B.sv.z,dt,this.lv(a).turn*.8);return}LW.call(this,a,dt)};
 // the grapple replaces the slow climb
 P.walk=function(a,dt,o){const B=a.bot,L=B.path&&B.path[B.pi];if(L&&L.how==="rope"&&!L.r.dn&&a.op==="sparrow"&&a.gad>0&&!a.rope&&!a.vlt&&!a.act&&Math.hypot(L.r.x-a.x,L.r.y-a.y)<1.6){const H=this.H,[l,x,y]=H.npos(L.n);a.gad--;if(L.e>=0&&H.pass(L.e).brk)this.emit("chip",{bits:H.unboard(L.e),m:M_BOARD,x:x+.5,y:y+.5,z:l*SH+1});const d=Math.hypot(x+.5-a.x,y+.5-a.y,l*SH-a.z);this.vaultTo(a,x+.5,y+.5,l*SH,.35+d/13,.5);a.hk=[x+.5,y+.5,l*SH+1.8,this.time+.35+d/13];this.emit("hook",{a});this.noise(a,15,"rope");B.pi++;return false}return WK.call(this,a,dt,o)};
 // known danger costs extra
 const AV=P.avoid;P.avoid=function(a){const f=AV.call(this,a);if(!this.nw(a)||this.phase!=="live")return f;const H=this.H,I=this.intel[a.s],k=[];for(const i in I){const o=I[i];if(this.ag[i].hp>0&&this.time-o.t<3&&o.src!=="kill")k.push(o)}const fi=this.fx.filter(f=>f.k==="fire");if(!k.length&&!fi.length)return f;return n=>{let c=f?f(n):0;const[l,x,y]=H.npos(n);for(const q of fi)if(Math.abs(q.z-l*SH)<1&&Math.hypot(q.x-x-.5,q.y-y-.5)<2.8)c+=14;for(const o of k.slice(0,2)){const d=Math.hypot(o.x-x-.5,o.y-y-.5);if(d<9&&d>1.5&&H.los(o.x,o.y,o.z+1.5,x+.5,y+.5,l*SH+1.2))c+=1.6}return c}};
}
