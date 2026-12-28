// ===== Coaching: pools, bans, nerves, plans, orders for one player, and what went wrong =====
const TALK={calm:["Calm them down","Shaky players settle, and nobody gets carried away"],fire:["Fire them up","Everyone gets a lift, but the really nervous ones feel more pressure"],praise:["Back one player","One player gets a big lift"]};
{const P=Siege.prototype,hs=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0},ap=P.attack,df=P.defend,PS=P.posts,SG=P.stage,WT=P.watch,TT=P.teamThink,PR=P.planRound,EM=P.emit,FN=P.finish,ST=P.start,LV0=P.lv,GL=P.goLive;
 // ---------- three operators a side that somebody plays best
 P.pool=function(p){return p._pool||(p._pool=(R=>[R.sh(OPK[0]).slice(0,3),R.sh(OPK[1]).slice(0,3)])(mkRng(hs(p.id+"|"+p.name))))};
 P.opsOf=function(s){return OPK[s].filter(o=>!(this.bans||[]).includes(o))};
 P.autoPick=function(s,not=[],off=0){const R=this.R,T=this.o.teams[this.teamOf(s)].players,free=R.sh(this.opsOf(s).filter(o=>!not.includes(o))),out=[],must=s?["mason","anvil"]:["rivet","tinder"],who=[];for(let i=off;i<5;i++)who.push(i);
  // whoever has the fewest choices left goes first
  const left=new Set(who);while(left.size&&free.length){let b=null,bn=99,bo=null;for(const i of left){const o=free.filter(o=>this.pool(T[i])[s].includes(o));if(o.length<bn){bn=o.length;b=i;bo=o}}const o=bo.length?bo[0]:free[0];out[b-off]=o;free.splice(free.indexOf(o),1);left.delete(b)}
  if(!not.concat(out).some(o=>must.includes(o))){const m=must.find(o=>free.includes(o));if(m){let k=out.findIndex((o,j)=>!this.pool(T[j+off])[s].includes(o));if(k<0)k=R.i(out.length);out[k]=m}}
  return out.map(o=>this.kitFor(o))};
 P.onlyOne=function(s,l){const seen=new Set(),ban=this.bans||[];return l.map(p=>{if(!p||seen.has(p[0])||ban.includes(p[0])||OPER[p[0]].s!==s){const all=new Set(l.map(q=>q&&q[0])),A=this.opsOf(s).filter(o=>!seen.has(o)),f=A.filter(o=>!all.has(o));p=this.kitFor(this.R.pick(f.length?f:A))}seen.add(p[0]);return p})};
 // ---------- bans: one attacker and one defender from each team
 P.banPick=function(t,s){const T=this.o.teams[1-t].players.slice(0,5),b=this.bans||(this.bans=[]);let o=null,bs=-1;for(const k of OPK[s]){if(b.includes(k))continue;const v=T.reduce((n,p)=>n+(this.pool(p)[s].includes(k)?1:0),0)+this.R()*1.4;if(v>bs){bs=v;o=k}}return o};
 P.ban=function(o){const b=this.bans||(this.bans=[]);if(o&&!b.includes(o))b.push(o)};
 // ---------- nerves: -1 shaking, 0 steady, 1 on fire
 P.moodOf=function(t,i){if(!this.mood)this.mood=[0,1].map(()=>[0,0,0,0,0]);return this.mood[t][i]};
 P.lift=function(t,i,v){this.moodOf(t,i);this.mood[t][i]=clamp(this.mood[t][i]+v,-1,1)};
 P.lv=function(a){if(a._lv)return a._lv;const L=LV0.call(this,a),m=this.moodOf(a.t,a.i),off=a.p&&!this.pool(a.p)[a.s].includes(a.op);return a._lv=Object.assign({},L,{rt:L.rt*(1-.1*m)*(off?1.06:1),er:L.er*(1-.12*m)*(off?1.09:1)})};
 P.talk=function(t,k,i){this.moodOf(t,0);const m=this.mood[t];if(this.talked&&this.talked[t]===this.round)return false;(this.talked=this.talked||[])[t]=this.round;for(let j=0;j<5;j++){if(k==="calm")m[j]=m[j]<0?m[j]*.35:m[j]*.85;else if(k==="fire")m[j]=clamp(m[j]+(m[j]<-.4?-.12:.22),-1,1);else if(j===i)m[j]=clamp(m[j]+.45,-1,1)}return true};
 P.toLeft=function(t){return(this.tos||(this.tos=[2,2]))[t]};
 P.timeout=function(t){if(!this.toLeft(t)||this.toR===this.round)return false;this.tos[t]--;this.toR=this.round;this.moodOf(0,0);this.mood[t]=this.mood[t].map(m=>Math.max(m,.1));this.mood[1-t]=this.mood[1-t].map(m=>m>0?m*.5:m);return true};
 // ---------- every team has habits, and changes what doesn't work
 P.habits=function(t){const H=this._hab||(this._hab=[]);if(H[t])return H[t];const R=mkRng(hs(this.o.teams[t].n+"|h")),st={split:3,fast:1.2,slow:2,high:1},se={hold:3,mix:3,roam:1},a=R.pick(["split","fast","slow","high"]),b=R.pick(["hold","mix","mix","roam"]);st[a]*=2.6;se[b]*=2.2;return H[t]={st,se,a,b,sp:R.i(this.m.spawns.length)}};
 P.pickBy=function(t,s,w,key){const o=Object.assign({},w),L=this.hist.filter(h=>h.plan&&h.teamA===(s?1-t:t));for(const h of L){const k=h.plan[key];if(o[k]!=null)o[k]*=h.t===t?1.25:.5}return this.R.w(o)};
 P.start=function(cfg={}){const c=Object.assign({},cfg);this.moodOf(0,0);for(const m of this.mood)for(let i=0;i<5;i++)m[i]*=.88;if(c.spawn==null){const t=this.teamOf(0);if(this.R()<.4)c.spawn=this.habits(t).sp}if(!c.style)c.style=this.pickBy(this.teamOf(0),0,this.habits(this.teamOf(0)).st,"style");if(!c.setup)c.setup=this.pickBy(this.teamOf(1),1,this.habits(this.teamOf(1)).se,"setup");this.pl=[null,null];this.log=[];this._went=0;return ST.call(this,c)};
 // the other coach takes his timeouts too
 P.next=(NX=>function(...r){const o=NX.apply(this,r);this.toBy=null;for(const t of[0,1]){if(t===0&&this.o.coach||this.over)continue;this.moodOf(t,0);const v=this.mood[t].reduce((a,b)=>a+b,0)/5;if(v<-.3&&this.toLeft(t)){this.timeout(t);this.toBy=t}else if(v<-.12)this.talk(t,"calm")}return o})(P.next);
 // ---------- what happened, for afterwards
 P.emit=function(t,o){const e=EM.call(this,t,o);if((t==="kill"||t==="down")&&o.b&&this.ag&&this.phase==="live"&&!o.b._lg){const b=o.b,k=o.by&&o.by!==b?o.by:null;b._lg=1;const near=this.ag.filter(q=>q!==b&&q.s===b.s&&q.hp>0&&!q.down&&Math.hypot(q.x-b.x,q.y-b.y)<7.5&&Math.abs(q.z-b.z)<2).length;this.log.push({t:this.live-this.left,pl:this.bomb.st==="planted",s:b.s,tm:b.t,i:b.i,n:b.name,op:b.op,x:b.x,y:b.y,l:this.lvl(b.z),room:this.roomName(b.x,b.y,b.z),alone:!near&&this.ag.some(q=>q!==b&&q.s===b.s&&q.hp>0),go:!!this.goT,by:k?{tm:k.t,i:k.i,n:k.name,op:k.op,x:k.x,y:k.y,l:this.lvl(k.z),room:this.roomName(k.x,k.y,k.z)}:null,back:k?Math.abs(angDiff(b.yaw,Math.atan2(k.y-b.y,k.x-b.x)))>1.25:false,w:o.w,hs:!!o.hs,wb:!!o.wb,left:[this.alive(0).length,this.alive(1).length]})}
  if(t==="planted")this.log.push({ev:"plant",t:this.live-this.left,n:o.a.name,x:this.bomb.x,y:this.bomb.y,l:this.lvl(this.bomb.z)});if(t==="revived"&&o.b)o.b._lg=0;return e};
 P.finish=function(s,why){if(this.phase==="end")return;const w=this.teamOf(s);FN.call(this,s,why);const h=this.hist[this.hist.length-1];h.log=this.log;h.teamA=this.atk;h.plan={style:this.style,setup:this.setup,spawn:this.m.spawns.indexOf(this.spawn)};h.go=this.goT?this.goAt:null;h.ops=[0,1].map(t=>this.ag.filter(a=>a.t===t).map(a=>a.op));h.gad=this.ag.map(a=>[a.t,a.i,a.O.gn-a.gad]);h.live=this.live-this.left;
  this.moodOf(0,0);for(const a of this.ag){const k=this.log.filter(l=>l.by&&l.by.tm===a.t&&l.by.i===a.i).length,d=this.log.some(l=>l.tm===a.t&&l.i===a.i);this.lift(a.t,a.i,(a.t===w?.12:-.12)+k*.12-(d&&!k?.08:0))}};
 // up to three things worth telling a coach
 P.review=function(h,t){const o=[],s=h.teamA===t?0:1,D=h.log.filter(l=>l.tm===t&&!l.ev),K=h.log.filter(l=>l.tm===1-t&&!l.ev),c=(l,f)=>l.filter(f).length,al=c(D,l=>l.alone),bk=c(D,l=>l.back),W=h.t===t;
  if(!s){const e=c(D,l=>!l.go);if(e>=2)o.push(`You lost ${e} players before going in. Have them wait where the rooms can't see them.`);if(h.why==="time")o.push("Time ran out. Set an earlier moment to go in.");const br=h.ops[t].findIndex(o=>o==="rivet");if(!W&&br>=0&&h.gad.find(g=>g[0]===t&&g[1]===br)[2]===0)o.push("Rivet never opened a wall. Give him one on the board.")}
  if(al>=2)o.push(`${al} of your players had nobody near them when they went out. Put them in pairs.`);
  if(bk>=2)o.push(`${bk} were hit from the side or behind. Someone has to watch that way.`);
  const r={};for(const l of D)if(l.by&&l.by.tm!==t)r[l.by.room]=(r[l.by.room]||0)+1;const b=Object.entries(r).sort((p,q)=>q[1]-p[1])[0];if(b&&b[1]>=2)o.push(`${b[1]} of them were shot from ${b[0]==="Outside"?"outside":"the "+b[0].toLowerCase()}.`);
  const wb=c(D,l=>l.wb);if(wb>=2)o.push(`${wb} went out through a wall. ${s?"Reinforce":"Stay off"} the thin ones.`);
  if(s&&h.log.some(l=>l.ev==="plant")&&!W)o.push("They got the plant down. Keep someone in the rooms.");
  const best={};for(const l of K)if(l.by&&l.by.tm===t)best[l.by.n]=(best[l.by.n]||0)+1;const m=Object.entries(best).sort((p,q)=>q[1]-p[1])[0];if(m&&m[1]>=2)o.push(`${m[0]} took ${m[1]} of them out.`);
  if(K.length&&D.length&&o.length<3){const f=h.log.find(l=>!l.ev);o.push(f.tm===t?`They got the first one, ${f.n}.`:`${f.by?f.by.n:"Your team"} got the first one.`)}return o.slice(0,3)};
 // what we know about the other team so far, on one side
 P.scout=function(t,s){const L=this.hist.filter(h=>h.plan&&(h.teamA===t)===(s===0)),c=k=>{const o={};for(const h of L){const v=h.plan[k];o[v]=(o[v]||0)+1}return Object.entries(o).sort((a,b)=>b[1]-a[1])};const ops={};for(const h of L)for(const o of h.ops[t])ops[o]=(ops[o]||0)+1;return{n:L.length,style:c("style"),setup:c("setup"),spawn:c("spawn"),ops:Object.entries(ops).sort((a,b)=>b[1]-a[1]),hab:this.habits(t)}};
 // ---------- a plan from the board
 // {pos:{i:{n,w:[x,y]}}, walls:[e], doors:{e:"board"|"open"}, br:{i:e}, go:seconds}
 P.pinPost=function(a,n,w){const H=this.H,[l,x,y]=H.npos(n),e=[x+.5,y+.5,l*SH+1.4],q=(X,Y,Z)=>({x:X,y:Y,z:Z,nx:0,ny:0,k:"door",oi:1}),see=this.openings(l).filter(o=>{const d=Math.hypot(o.x-e[0],o.y-e[1]);return d>.8&&d<14&&H.los(e[0],e[1],e[2],lerp(o.x,e[0],.15/d),lerp(o.y,e[1],.15/d),o.z)}).sort((p,r)=>Math.abs(Math.hypot(p.x-e[0],p.y-e[1])-4)-Math.abs(Math.hypot(r.x-e[0],r.y-e[1])-4)).map(o=>q(o.x,o.y,o.z)).slice(0,4),B=a.bot;let pr=w?q(w[0],w[1],l*SH+1.3):see[0];if(!pr){let b=0;for(let i=0;i<16;i++){const an=i/16*TAU,d=H.ray(e[0],e[1],e[2],Math.cos(an),Math.sin(an),0,14).d;if(d>b){b=d;pr=q(e[0]+Math.cos(an)*d,e[1]+Math.sin(an)*d,e[2])}}}
  B.post={n,x,y,l,r:H.room(l,x,y),see:w?[pr]:[pr,...see.filter(s=>s!==pr)],pr,pin:1};B.pin={n,w};B.roam=0;B.hunt=0;B.fl=0;B.at=0};
 P.posts=function(D){const pin=D.filter(a=>a.bot&&a.bot.pin),r=D.filter(a=>!pin.includes(a));for(const a of pin){const B=a.bot;if(!B.post&&(B.pinF=(B.pinF||0)+1)>3){B.pin=null;this.emit("cant",{a});r.push(a);continue}this.pinPost(a,B.pin.n,B.pin.w)}if(r.length)PS.call(this,r)};
 P.wallOf=function(e){return this.walls.find(w=>w.e===e)};
 P.applyPlan=function(s,pl){this.pl[s]=pl;const L=this.ag.filter(a=>a.s===s&&!a.human),H=this.H;for(const a of L){const B=a.bot,p=pl&&pl.pos&&pl.pos[a.i];
   if(s){if(p){B.pinF=0;this.pinPost(a,p.n,p.w)}else if(B.pin){B.pin=null;B.post=null;this.posts([a])}}
   else{B.ps=p?p.n:null;B.pw=p?p.w:null;B.od=null;if(p){B.stg=p.n;B.rdy=0;B.path=null;B.fol=0}const e=pl&&pl.br&&pl.br[a.i];if(e!=null&&this.wallOf(e)&&a.gad>0){B.br={w:this.wallOf(e),st:0,co:1};B.brn=0}}}
  if(s&&pl&&this.phase==="prep"){const J=this.jobs,rf=L.reduce((n,a)=>n+a.rf,0),W=(pl.walls||[]).map(e=>this.wallOf(e)).filter(w=>w&&!H.meta.get(w.e).rf&&H.stand(...H.npos(w.in))).slice(0,rf);if(W.length){for(let i=J.length-1;i>=0;i--)if(J[i].k==="reinf"&&W.some(w=>w.e===J[i].e||J[i].e!=null&&this.twin(w.e,J[i].e)))J.splice(i,1);let k=J.filter(j=>j.k==="reinf").length-(rf-W.length);for(let i=J.length-1;i>=0&&k>0;i--)if(J[i].k==="reinf"){J.splice(i,1);k--}for(const w of W)J.unshift({k:"reinf",e:w.e,n:w.in,x:w.x,y:w.y,z:w.z,p:0})}
   for(const e in pl.doors||{}){const q=this.entries.find(q=>q.e===+e),i=J.findIndex(j=>j.k==="board"&&j.e===+e);if(pl.doors[e]==="open"){if(i>=0)J.splice(i,1)}else if(q&&i<0&&H.stand(...H.npos(q.in)))J.push({k:"board",e:q.e,n:q.in,x:q.x,y:q.y,z:q.z,p:1})}}};
 // two sections side by side get one steel plate
 P.twin=function(a,b){const H=this.H,[l,x,y,h]=H.epos(a),[L,X,Y,K]=H.epos(b);return l===L&&h===K&&(h?y===Y&&Math.abs(x-X)===1:x===X&&Math.abs(y-Y)===1)};
 P.stage=function(a){const B=a.bot;if(B.ps!=null)return B.stg=B.ps;return SG.call(this,a)};
 P.watch=function(a,dt){const B=a.bot,w=B.od?B.od.w:B.ps!=null&&B.rdy&&!this.goT?B.pw:null;if(w&&!(a.hear&&this.time-a.hear.t<1.6&&a.hear.d<9)&&!this.nearIntel(a,10,2.4)){this.face(a,w[0],w[1],a.z+1.3,dt,5);a.wantAds=1;return}return WT.call(this,a,dt)};
 // ---------- one player gets his own order
 P.tell=function(a,k,o={}){const B=a.bot,T=this.time;if(a.human||a.hp<=0||!B)return false;const free=()=>{B.od=null;B.thr=null;if(B.pin){B.pin=null;B.post=null}B.hunt=0};switch(k){
  case"move":{const H=this.H,[l,x,y]=H.npos(o.n);if(!H.stand(l,x,y))return false;free();if(B.jb&&!B.jb.own)this.jobs.push(B.jb);B.jb=null;if(a.s)this.pinPost(a,o.n,o.w||null),B.pinF=0;else B.od={k,n:o.n,w:o.w||null,t:T};B.path=null;B.goal=null;return true}
  case"look":if(B.pin){this.pinPost(a,B.pin.n,o.w);return true}if(B.od){B.od.w=o.w;return true}if(!a.s&&this.goT==null&&B.rdy){B.pw=o.w;B.ps=this.H.near(a.x,a.y,a.z);return true}return this.tell(a,"move",{n:this.H.near(a.x,a.y,a.z),w:o.w});
  case"free":free();B.ps=null;B.roam=0;if(a.s)this.posts([a]);return true;
  case"hunt":free();B.roam=1;B.hunt=T;B.chN=0;if(a.s)this.posts([a]);return true;
  case"back":free();B.roam=0;B.fb=0;if(a.s)this.posts([a]);return true;
  case"fall":free();B.fb=T+5;B.fbN=null;return true;
  case"throw":{const n=Object.keys(a.nd).find(n=>a.nd[n]>0);if(!n)return false;B.thr={k:n,x:o.x,y:o.y,z:o.z,t:T};return true}
  case"open":if(!/burn|charge/.test(a.O.gad)||a.gad<=0)return false;{const w=o.e!=null&&this.wallOf(o.e);free();B.brn=0;if(w)B.br={w,st:0,co:1};else this.nextBreach(a);B.rdy=0;return!!B.br}
  case"drone":{if(a.s||a.dr<=0||a.drv||a.act||this.phase!=="live")return false;const q=this.launch(a);if(!q)return false;B.dr=q;B.dp=null;B.dhold=0;B.dsite=1;B.dl=[this.R.pick(this.siteN),this.R.pick(this.siteN)];B.mdT=T+14;a.drv=q;return true}
  case"gad":return/^(pulse|ghost|shield|scan|decoy|shell|gas)$/.test(a.O.gad)?this.useGad(a):false}return false};
 // everybody on one side at once
 P.call=function(s,k){const L=this.ag.filter(a=>a.s===s&&a.hp>0&&!a.human),T=this.time;if(k==="regroup"){const c=!s&&this.bomb.by||L.slice().sort((p,q)=>L.reduce((n,o)=>n+Math.hypot(o.x-p.x,o.y-p.y),0)-L.reduce((n,o)=>n+Math.hypot(o.x-q.x,o.y-q.y),0))[0];if(!c)return;const H=this.H,l=this.lvl(c.z),F=[];for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=(c.x|0)+i,y=(c.y|0)+j;if(H.stand(l,x,y)&&!(H.stair[H.cid(l,x,y)]>=0)&&(i||j)&&this.clear(c,x+.5,y+.5))F.push([Math.hypot(i,j),H.cid(l,x,y)])}F.sort((a,b)=>a[0]-b[0]);const u=[];for(const a of L){if(a===c){this.tell(a,"move",{n:H.near(a.x,a.y,a.z)});continue}const f=F.find(([,n])=>!u.some(m=>{const[,x,y]=H.npos(m),[,X,Y]=H.npos(n);return Math.hypot(x-X,y-Y)<1.4}));if(f){u.push(f[1]);this.tell(a,"move",{n:f[1]})}}this.order[s]="hold";return}
  if(k==="retake"){this.rtT=T;for(const a of L){a.bot.pin=null;a.bot.fb=0}return}
  this.order[s]=this.order[s]===k?null:k;const on=this.order[s];if(on&&(k==="push"||k==="plant"||k==="back"))for(const a of L){const B=a.bot;B.od=null;B.ps=null;if(s){B.pin=null;B.hunt=0;if(k==="back"){B.roam=0;B.post=null;this.posts([a])}}}if(on&&k==="plant"&&!this.goT)this.goT=T;if(!on&&s)for(const a of L)a.bot.hunt=0};
 P.teamThink=function(){const g0=this.goT;TT.call(this);const pl=this.pl&&this.pl[0],el=this.live-this.left,O=this.order[0];if(this.bomb.st!=="planted"){if(O==="plant"){if(!this.goT)this.goT=this.time}else if(pl&&pl.go!=null&&!O&&this.left>32){if(el<pl.go){if(!g0)this.goT=null}else if(!this.goT)this.goT=this.time}}
  if(this.goT&&!this._went){this._went=1;this.goAt=el;this.emit("go",{})}};
 const doThrow=(M,a,dt)=>{const B=a.bot,q=B.thr;if(!q)return false;if(M.time-q.t>9||!(a.nd[q.k]>0)){B.thr=null;return false}if(a.act||a.rope||a.vlt)return false;const d=Math.hypot(q.x-a.x,q.y-a.y);if(d<13&&d>1.5&&Math.abs(q.z-a.z)<1.5&&M.openTo(a,q)&&M.lob(a,q.k,q.x,q.y,q.z+.1)){B.thr=null;return true}const n=M.H.near(q.x,q.y,q.z);if(M.goTo(a,n)){M.walk(a,dt);M.lookWay(a,dt);return true}B.thr=null;return false};
 P.attack=function(a,dt){const B=a.bot,od=B.od;if(doThrow(this,a,dt))return;if(od&&(this.left<40||this.alive(0).length===1&&this.time-od.t>12&&this.bomb.st!=="planted")){B.od=null;this.emit("alone",{a})}if(B.od&&!a.rope&&!a.vlt&&!a.act){const H=this.H;if(od.at||H.near(a.x,a.y,a.z)===od.n){if(!od.at){od.at=1;this.emit("inplace",{a})}a.mvx=a.mvy=0;a.wantAds=1;if(a.id%2)a.st=1;this.watch(a,dt);return}if(this.goTo(a,od.n)){this.walk(a,dt);a.run=H.room(this.lvl(a.z),a.x|0,a.y|0)==="."&&this.time-a.lastSeen>4?1:0;this.lookWay(a,dt);return}if((od.f=(od.f||0)+dt)>2){B.od=null;this.emit("cant",{a})}a.mvx=a.mvy=0;this.watch(a,dt);return}
  // a spot on the board that can't be reached: forget it
  if(B.ps!=null&&!this.goT&&B.rdy){const[,x,y]=this.H.npos(B.ps);if(Math.hypot(x+.5-a.x,y+.5-a.y)>2.5){if((B.psF=(B.psF||0)+dt)>2){B.ps=B.stg=null;B.rdy=0;this.emit("cant",{a})}}else B.psF=0}return ap.call(this,a,dt)};
 P.defend=function(a,dt){if(doThrow(this,a,dt))return;return df.call(this,a,dt)};
 // the wall the coach picked is steel by now, or gone: say so
 const NB=P.nextBreach;P.nextBreach=function(a){const q=a.bot.br;if(q&&q.co&&q.st===0){const m=this.H.meta.get(q.w.e);this.emit("cant",{a,why:m&&m.rf?"steel":"open"})}return NB.call(this,a)};
 // ---------- a computer player never shuts himself or a teammate in with his own cover
 const PC=P.putCover;P.putCover=function(a,p,k){if(a.human)return PC.call(this,a,p,k);const H=this.H,L=this.ag.filter(b=>b.s===a.s&&b.hp>0&&Math.hypot(b.x-a.x,b.y-a.y)<7&&Math.abs(b.z-a.z)<2).map(b=>H.near(b.x,b.y,b.z)),far=this.siteN.filter((n,i)=>i%Math.max(1,this.siteN.length/5|0)===0).concat(H.doors.slice(0,4).map(e=>{const[l,x,y]=H.epos(e);return H.cid(l,x,y)}).filter(n=>H.stand(...H.npos(n)))),way=()=>L.map(n=>far.map(f=>f===n||!!H.path(n,f,0,null))),w0=way();PC.call(this,a,p,k);const w1=way();if(w0.some((r,i)=>r.some((v,j)=>v&&!w1[i][j]))){const o=this.ob[this.ob.length-1];if(o&&o.k==="cover"&&o.by===a){for(const q of o.ps)H.delProp(q);this.del(o);a.gad++;a.bot.noC=(a.bot.noC||0)+1}}};
}
