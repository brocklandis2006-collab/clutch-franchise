// ===== Getting the defuser down: go in together, the carrier with the group, smoke where it hides something, gadgets while there is time =====
{const P=Siege.prototype,PR=P.planRound,AT=P.attack,SU=P.support,BR=P.breach,FB=P.fallBack;
 // v6:1 in the options gives a team the older brain, no:"digits" switches single ideas off
 P.v7=function(a,k){const v=this.o.v6;return this.v6(a)&&!(Array.isArray(v)?v.includes(a.t):v===a.t)&&!(k&&this.o.no&&this.o.no.includes(k))};
 P.steps=function(a){return this.siteF?this.siteF[this.H.near(a.x,a.y,a.z)]:0};
 P.planRound=function(cfg){PR.call(this,cfg);const A=this.ag.filter(a=>!a.s),b=this.bomb,c=b.by;if(!c||c.human||!this.v7(c,"2"))return;
  // the defuser goes to somebody in the bigger group who has no wall to open and no shield to hold
  const n=g=>A.filter(o=>o.bot.g===g).length,s=o=>(o.human?-99:0)+n(o.bot.g)*2-(o.bot.br?3:0)-(o.op==="bulwark"?4:0)+(o.nd.smoke>0?2:0)+(o.i===c.i?.5:0);b.by=A.slice().sort((p,q)=>s(q)-s(p))[0]};
 // ---------- somebody who is down is no longer a reason to wait: he used to count as an enemy in the rooms, which kept the carrier from planting
 const EI=P.enemyIn,NI=P.nearIntel,up=(M,s,f)=>{const I=M.intel[s],o={};for(const i in I)if(!(M.ag[i]&&M.ag[i].down))o[i]=I[i];M.intel[s]=o;try{return f()}finally{M.intel[s]=I}};
 P.enemyIn=function(s,age){const a=this.ag.find(a=>a.s===s&&!a.human);return a&&this.v7(a,"1")?up(this,s,()=>EI.call(this,s,age)):EI.call(this,s,age)};
 P.nearIntel=function(a,r,age){return this.v7(a,"1")?up(this,a.s,()=>NI.call(this,a,r,age)):NI.call(this,a,r,age)};
 // ---------- whoever opens a wall leaves with his group, not after it, and takes the first good wall on his way instead of the one across the house
 const GL=P.goLive;P.goLive=function(){GL.call(this);for(const a of this.ag)if(!a.s&&!a.human&&a.bot.br&&this.v7(a,"8"))a.bot.dl0=Math.max(1,a.bot.dl0-4)};
 P.breach=function(a,dt){const B=a.bot,q=B.br,H=this.H,T=this.time;if(q&&q.st===0&&!q.co&&!a.act&&!a.rope&&!a.vlt&&!(q.nT>T)&&this.v7(a,"8")){q.nT=T+1.2;const l=this.lvl(a.z),s=H.near(a.x,a.y,a.z),soft=a.O.gad==="charge",left=q.w.out===s?0:B.path&&B.goal===q.w.out?B.path.length-B.pi:99;if(l===this.S.l&&left>4){const c=[];for(const w of this.walls){const m=H.meta.get(w.e),d=Math.hypot(w.x-a.x,w.y-a.y);if(d>9||w.e===q.w.e||soft&&m.rf||H.pass(w.e).k||!H.stand(...H.npos(w.out))||this.ag.some(o=>o!==a&&o.bot&&o.bot.br&&o.bot.br.w.e===w.e))continue;c.push([d-(m.rf?1.5:0),w])}c.sort((p,q)=>p[0]-q[0]);for(const[,w]of c.slice(0,3)){const p=s===w.out?[]:H.path(s,w.out,1,n=>this.siteSet.has(n)?40:0);if(p&&p.length<left*.6&&!p.some(o=>this.siteSet.has(o.n))){q.w=w;q.try=0;B.path=null;break}}}}
  return BR.call(this,a,dt)};
 // ---------- the carrier
 // a corner of the rooms that nobody we know about, or expect, can look into
 P.hidSpot=function(a){const H=this.H,l=this.S.l,K=[];for(const q of this.belA[0]){const o=q.w>.07&&Math.abs(q.z-l*SH)<1.6;if(o)K.push(q)}let b=null,bs=-1e9;for(const n of this.siteN){const[,x,y]=H.npos(n),d=Math.hypot(x+.5-a.x,y+.5-a.y);if(d>13)continue;let e=0,nr=0;for(const q of K){const D=Math.hypot(q.x-x-.5,q.y-y-.5);if(D<3.5)nr+=q.w;if(D<16&&H.los(q.x,q.y,q.z+1.4,x+.5,y+.5,l*SH+.8))e+=q.w}if(e>.4||nr>.3)continue;const s=-d*.5-e*5-nr*3;if(s>bs){bs=s;b=n}}return b};
 P.attack=function(a,dt){const b=this.bomb,B=a.bot,H=this.H,T=this.time;
  // more of us than of them: no need to hunt the last ones first. Friends keep them busy, he plants where they can't see him
  if(this.goT&&b.by===a&&b.st!=="planted"&&!a.act&&!a.tgt&&!a.rope&&!a.vlt&&!B.od&&this.v7(a,"0")&&this.alive(0).length>this.alive(1).length&&T-a.lastSeen>.4&&Math.abs(a.z-this.S.l*SH)<1.6){const s=H.near(a.x,a.y,a.z),A=this.alive(0);if((this.siteSet.has(s)||this.steps(a)<16)&&A.some(o=>o!==a&&Math.hypot(o.x-a.x,o.y-a.y)+Math.abs(o.z-a.z)*2<12)){if(!(B.hsT>T)){B.hsT=T+1;const n=this.hidSpot(a);if(n!==B.hs){B.hs=n}}
    if(B.hs!=null){if(s===B.hs){a.mvx=a.mvy=0;this.begin(a,"plant");return}if(this.goTo(a,B.hs,{tax:n=>B.tax(n)*.3})&&B.path.length-B.pi<18){B.en=1;B.pn=B.hs;B.pnT=T+5;this.walk(a,dt);this.lookWay(a,dt);return}B.hs=null}}}
  if(this.goT&&b.by===a&&b.st!=="planted"&&!a.act&&!a.tgt&&!a.rope&&!a.vlt&&!B.od&&this.v7(a,"3")){const nr=H.near(a.x,a.y,a.z);if(!this.siteSet.has(nr)){const A=this.alive(0),D=this.alive(1).length,ins=A.filter(o=>o!==a&&this.siteSet.has(H.near(o.x,o.y,o.z))).length,q=this.nearIntel(a,7,1.5);
    if(!q&&T-a.lastSeen>.6&&(ins>0||A.length===1||D<2)&&(ins>1||this.massIn(0)<.9||A.length>D+1)){if(B.pn==null||B.pnT<T){B.pn=this.plantSpot();B.pnT=T+9}if(this.goTo(a,B.pn,{tax:n=>B.tax(n)*.3})){B.en=1;this.walk(a,dt);const l=this.lvl(a.z);a.run=H.room(l,a.x|0,a.y|0)==="."||this.left<35?1:0;this.lookWay(a,dt);return}B.pn=null}}}
  // Quarry doesn't need to be in his place: a thin wall in view is enough
  if(a.O.gad==="shell"&&a.gad>0&&b.st!=="planted"&&!a.act&&!a.tgt&&!a.rope&&!a.vlt&&!B.rdy&&!this.goT&&B.slN==null&&this.live-this.left>16&&T-a.lastSeen>1&&this.v7(a,"9")){if(!B.shW&&!(B.shT7>T)){B.shT7=T+1;const e=this.eye(a);let bs=16;for(const q of this.walls){const m=H.meta.get(q.e),d=Math.hypot(q.x-e[0],q.y-e[1]);if(d>=bs||d<2.6||m.rf||H.pass(q.e).k||q.nx*(e[0]-q.x)+q.ny*(e[1]-q.y)>0||Math.abs(q.z-e[2])>4||!H.los(e[0],e[1],e[2],q.x-q.nx*.25,q.y-q.ny*.25,q.z)||this.ag.some(o=>o.s===0&&o!==a&&o.hp>0&&Math.hypot(o.x-q.x,o.y-q.y)<2.6))continue;bs=d;B.shW=q;B.shS=T}}
   const w=B.shW;if(w){a.mvx=a.mvy=0;if(T-B.shS>3){B.shW=null;B.shT7=T+8}else if(this.face(a,w.x,w.y,w.z,dt,7)<.03&&Math.abs(Math.atan2(w.z-this.eye(a)[2],Math.hypot(w.x-a.x,w.y-a.y))-a.pit)<.05){a.gad--;this.throwN(a,"shell");B.shW=null;B.shT7=T+14}return}}
  AT.call(this,a,dt)};
 // ---------- smoke: between the carrier and whoever probably looks there
 P.smokeFor=function(a,x,y,z){const L=this.belA&&this.belA[0];if(!L)return null;let b=null,bw=.12;const l=this.S.l,c=[];for(const q of L){if(q.w<.05||Math.abs(q.z-z)>1.5)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<2.5||d>14||!this.H.los(q.x,q.y,q.z+1.4,x,y,z+1.1))continue;c.push([q,d])}for(const[q]of c){let w=0;const an=Math.atan2(q.y-y,q.x-x);for(const[p]of c)if(Math.abs(angDiff(an,Math.atan2(p.y-y,p.x-x)))<.45)w+=p.w;if(w>bw){bw=w;b=[q,an]}}void l;if(!b)return null;const d=Math.min(2.2,Math.hypot(b[0].x-x,b[0].y-y)*.5);return[x+Math.cos(b[1])*d,y+Math.sin(b[1])*d]};
 P.support=function(a,dt){const B=a.bot,T=this.time,b=this.bomb;if(!a.s&&this.v7(a)&&this.phase==="live"&&!a.act&&!a.rope&&!a.vlt&&!a.shd&&!(B.s7>T)){B.s7=T+.4;const H=this.H,mates=this.alive(0);
   if(a.nd.smoke>0&&this.v7(a,"4")&&!(this.smT>T)&&this.goT&&b.st!=="planted"&&b.by){const c=b.by,n=!c.human&&c.bot.pn!=null&&(this.siteSet.has(H.near(c.x,c.y,c.z))||c.bot.en||this.steps(c)<9)?H.npos(c.bot.pn):null;if(n){const X=n[1]+.5,Y=n[2]+.5,s=this.smokeFor(a,X,Y,this.S.l*SH);if(s){const d=Math.hypot(s[0]-a.x,s[1]-a.y);if(d>2&&d<12&&Math.abs(a.z-this.S.l*SH)<1.6&&this.openTo(a,{x:s[0],y:s[1]})&&this.lob(a,"smoke",s[0],s[1],this.S.l*SH+.1)){this.smT=T+8;return false}}}}
   // Beacon scans when somebody is probably close enough to show up, not only at the door
   if(a.O.gad==="scan"&&a.gad>0&&!a.tgt&&!(B.scT>T)&&T-a.lastSeen>1.2&&this.v7(a,"9")){let m=0;for(const q of this.belA[0])if(Math.hypot(q.x-a.x,q.y-a.y,q.z-a.z)<9)m+=q.w;if(m>(b.st==="planted"?.5:1.2)){B.scT=T+10;this.begin(a,"scan",{p:{}});return true}}
   // somebody works on the defuser: make him stop
   if(b.st==="planted"&&this.v7(a,"5")){const h=this.ag.find(o=>o.s&&o.hp>0&&o.act&&o.act.k==="defuse"&&o.act.t>.5);if(h&&!a.vis[h.id]&&!mates.some(o=>Math.hypot(o.x-b.x,o.y-b.y)<4))for(const k of["he","flash"])if(a.nd[k]>0&&this.toss(a,k,b.x,b.y,b.z)){B.s7=T+1.5;return false}}
   // a copy goes round the corner first
   if(a.O.gad==="decoy"&&a.gad>0&&this.v7(a,"6")&&b.st!=="planted"&&!a.tgt&&!(B.dcT2>T)&&H.room(this.lvl(a.z),a.x|0,a.y|0)!=="."){const q=this.nearIntel(a,11,2.5);if(q&&!a.vis[this.ag.indexOf(q)]&&Math.abs(q.z-a.z)<1.5){const s=this.aimSpot(a,q.x,q.y,q.z+1);if(Math.hypot(s[0]-a.x,s[1]-a.y)>1.2){a.yaw=Math.atan2(s[1]-a.y,s[0]-a.x);if(this.sendDecoy(a)){B.dcT2=T+9;return false}}}}}
  return SU.call(this,a,dt)};
 // shot at and stepping back: smoke in between
 P.fallBack=function(a,dt){const B=a.bot,T=this.time;if(!a.s&&a.nd.smoke>0&&!a.shd&&!a.act&&!(B.fsT>T)&&B.lastT&&T-B.lastT<2&&this.v7(a,"7")){B.fsT=T+9;const L=B.last,d=Math.hypot(L[0]-a.x,L[1]-a.y);if(d>4&&d<16&&!this.alive(0).some(o=>o!==a&&o.tgt)){const u=Math.min(4,d*.45),w=Math.atan2(L[1]-a.y,L[0]-a.x);this.lob(a,"smoke",a.x+Math.cos(w)*u,a.y+Math.sin(w)*u,a.z+.1)}}return FB.call(this,a,dt)};
}
