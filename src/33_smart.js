// ===== Smarter players, third generation: help each other, look where it matters, dodge, and four honest levels =====
// rt = how fast they react · er = how far their aim wanders · tm = how well they work together · soft = how hard bullets hit you when you play
// near = how far off your screen they may shoot you from · hs = how often they go for the head
const LEVEL={easy:{rt:1.45,er:1.4,tm:.35,soft:.5,near:22,hs:.5,turn:.8},normal:{rt:1,er:1,tm:1,soft:.64,near:26,hs:1,turn:1},hard:{rt:.85,er:.88,tm:1.25,soft:.78,near:28,hs:1.15,turn:1.15},elite:{rt:.68,er:.73,tm:1.6,soft:.92,near:31,hs:1.4,turn:1.35}};
{const P=Match.prototype,start=P.start,die=P.die,holdAt=P.holdAt,aim=P.aim,hurt=P.hurt;
 P.level=function(s,k,mix){let L=LEVEL[k]||LEVEL.normal;if(mix!=null){const n=LEVEL.normal,o={};for(const q in L)o[q]=lerp(n[q],L[q],mix);L=o}this.lv=this.lv||[LEVEL.normal,LEVEL.normal];this.lv[s]=L;return L};
 P.start=function(ch){this.lv=this.lv||[LEVEL.normal,LEVEL.normal];start.call(this,ch);for(const a of this.ag){a.wing=0;a.supK=null;a.hitP=null;a.av=null;a.reloc=0;a.hlp=0}this.wingT=0};
 // chance that a team-minded act happens: his own teamwork and the level he plays at
 P.team=function(a,b){return this.R()<clamp((.25+a.e.team*.75)*this.lv[a.s].tm*(b||1),0,.97)};
 // the next corner on his way: where somebody would show up first
 P.ahead=function(a,g){if(this.lv[a.s].off&&/l/.test(this.lv[a.s].off))return null;const N=this.N,c=N.free(g[0],g[1]),f=N.field(c[0],c[1]);let q=N.free(a.x,a.y),l=null;for(let n=0;n<11;n++){let v=f[q[1]*MW+q[0]],t=null;for(let j=0;j<8;j++){const X=q[0]+NX[j],Y=q[1]+NY[j];if(!N.step(q[0],q[1],j))continue;if(f[Y*MW+X]<v){v=f[Y*MW+X];t=[X,Y]}}if(!t)break;q=t;l=q;if(n>2&&!N.los(a.x,a.y,q[0]+.5,q[1]+.5))break}return l&&Math.hypot(l[0]+.5-a.x,l[1]+.5-a.y)>1.5?[l[0]+.5,l[1]+.5]:null};
 // no point staring at a wall: if something is right in front of him, watch the way they'd come instead
 P.eye=function(a,q){const an=Math.atan2(q[1]-a.y,q[0]-a.x);return this.N.ray(a.x,a.y,Math.cos(an),Math.sin(an),20)<2.5&&this.ahead(a,q)||q};
 // grenades coming in: step away from a frag or a fire, look away from a flash
 P.dodge=function(a){if(this.lv[a.s].off&&/d/.test(this.lv[a.s].off))return false;for(const n of this.nades){if(n.s===a.s)continue;const left=n.T-n.t;if(left>1||left<.08)continue;n.dz=n.dz||{};if(n.dz[a.id]===undefined)n.dz[a.id]=this.R()<(.15+a.e.sen*.6)*Math.min(1.25,this.lv[a.s].tm+.1)&&this.N.los(a.x,a.y,n.x,n.y)?1:0;if(!n.dz[a.id])continue;
   if(n.k==="flash"){if(left<.42&&Math.hypot(n.x1-a.x,n.y1-a.y)<15)a.av={t:this.time+left+.12,an:Math.atan2(a.y-n.y1,a.x-n.x1)};continue}
   if(n.k!=="he"&&n.k!=="fire")continue;const r=n.k==="he"?4.6:2.8,d=Math.hypot(n.x1-a.x,n.y1-a.y);if(d>r)continue;const an=d>.2?Math.atan2(a.y-n.y1,a.x-n.x1):a.ang+Math.PI;for(const o of[0,.6,-.6,1.2,-1.2,1.8,-1.8]){const x=n.x1+Math.cos(an+o)*(r+.8),y=n.y1+Math.sin(an+o)*(r+.8);if(!this.N.solid(x,y)&&this.N.walk(a.x,a.y,x,y)){a.goal=[x,y];a.run=1;a.direct=1;return true}}}return false};
 // nobody of his own to shoot at: is there something smarter to do than follow the plan?
 P.smart=function(a){if(this.dodge(a))return true;if(a.sv||a.flee||a.toDf||a.toPl||a.act||this.o.range)return false;const N=this.N,L=this.lv[a.s];
  // shot from somewhere: face it, and get out of the way when it hurts
  if(a.hitP&&this.time-a.hitT<1.1){a.look=a.hitP;const s=a.lastSafe;a.goal=a.hp<55&&s&&Math.hypot(s[0]-a.x,s[1]-a.y)<7?s:null;a.run=1;return true}
  // a friend is in a fight: get a second gun on it
  let pal=null,bd=13;if(!(L.off&&/p/.test(L.off)))for(const b of this.teams[a.s].ag)if(b!==a&&b.hp>0){const d=Math.hypot(b.x-a.x,b.y-a.y);if(d>=bd)continue;const f=b.human?this.foeOf(b):b.tgt&&b.tgt.hp>0?b.tgt:null;if(f){pal={b,f};bd=d}}
  if(pal){const{b,f}=pal,k=b.id+"_"+f.id;if(a.supK!==k){a.supK=k;a.hlp=(b.human||this.team(a,1))&&a.hp>22?1:0;a.hlT=this.time}
   if(a.hlp&&this.time-a.hlT<3.5){if(N.los(a.x,a.y,f.x,f.y)&&!this.smoked(a.x,a.y,f.x,f.y)){a.look=[f.x,f.y];a.goal=null;return true}
     // a man holding an angle only leaves it when it's right next door
     if(!a.holding||bd<6){const an=Math.atan2(f.y-b.y,f.x-b.x),sd=(a.x-b.x)*-Math.sin(an)+(a.y-b.y)*Math.cos(an)>0?1:-1;for(const[s,w]of[[sd,1.7],[-sd,1.7],[sd,2.8],[-sd,2.8]]){const x=b.x-Math.sin(an)*s*w,y=b.y+Math.cos(an)*s*w;if(!N.solid(x,y)&&N.los(x,y,f.x,f.y)){a.goal=[x,y];a.run=1;a.look=[f.x,f.y];return true}}}}}
  // wingman: stays off your shoulder, watches the side you're not watching
  if(a.wing&&this.me&&this.me.human&&this.me.hp>0){const h=this.me,d=N.dist(a.x,a.y,h.x,h.y),W=this.wingSpot(h,a);if(W){const g=Math.hypot(W[0]-a.x,W[1]-a.y);if(d<26){a.goal=g>.55?W:null;a.run=g>5||Math.hypot(h.vx,h.vy)>3.4?1:g>2?.8:.5;const o=h.ang+(a.wingS||1)*.62,l=N.ray(a.x,a.y,Math.cos(o),Math.sin(o),14);a.look=g>7?this.ahead(a,W):l>3?[a.x+Math.cos(o)*l,a.y+Math.sin(o)*l]:[h.x+Math.cos(h.ang)*9,h.y+Math.sin(h.ang)*9];if(g>7&&!a.look)a.look=null;a.lk2=1;this.near(a);return true}}}
  return false};
 P.foeOf=function(h){let q=null,v=1e9;for(const b of this.teams[1-h.s].ag)if(b.hp>0&&h.vis[b.id]){const d=Math.hypot(b.x-h.x,b.y-h.y)+Math.abs(angDiff(h.ang,Math.atan2(b.y-h.y,b.x-h.x)))*6;if(d<v){v=d;q=b}}return q};
 // two to three steps behind and to the side, never in the doorway you're using
 P.wingSpot=function(h,a){const N=this.N;if(a.wp0&&this.time<a.wpT&&Math.hypot(a.wp0[0]-h.x,a.wp0[1]-h.y)<5)return a.wp0;a.wpT=this.time+.7;const mv=Math.hypot(h.vx,h.vy),an=mv>1?Math.atan2(h.vy,h.vx):h.ang;let best=null,bv=-1e9;for(const o of[2.3,-2.3,1.7,-1.7,2.9])for(const r of[2.6,3.6]){const x=h.x+Math.cos(an+o)*r,y=h.y+Math.sin(an+o)*r;if(N.solid(x,y)||!N.walk(h.x,h.y,x,y))continue;let v=-Math.hypot(x-a.x,y-a.y)*.5+(Math.sign(o)===(a.wingS||1)?1:0);for(const b of this.teams[a.s].ag)if(b!==a&&b!==h&&b.hp>0&&Math.hypot(b.x-x,b.y-y)<1.4)v-=4;if(v>bv){bv=v;best=[x,y]}}if(!best)best=[h.x-Math.cos(an)*1.8,h.y-Math.sin(an)*1.8];if(N.solid(best[0],best[1])){const f=N.free(h.x,h.y);best=[f[0]+.5,f[1]+.5]}return a.wp0=best};
 // who goes with you: the closest man without another job, two of them when the team is attacking
 P.wings=function(){const h=this.me;if(!h||!h.human||this.o.range)return;if(this.time<this.wingT)return;this.wingT=this.time+1.2;const s=h.s,t=this.tac[s],pl=this.bomb.st==="planted",T=this.isT(s),L=this.teams[s].ag.filter(a=>a!==h);for(const a of L)if(a.wing&&(a.hp<=0||a.ord||h.hp<=0)){a.wing=0}
  if(h.hp<=0||t.ph==="save"||t.ph==="cust"||(pl&&T)){L.forEach(a=>a.wing=0);return}const n=T?2:pl?1:1,mv=Math.hypot(h.vx,h.vy)>.6;let c=L.filter(a=>a.wing&&a.hp>0);if(!T&&!pl&&!mv&&!c.length)return;
  for(const a of c.slice())if(this.N.dist(a.x,a.y,h.x,h.y)>24||a.toPl||a.toDf||a.fetch||a.bomb&&T&&t.ph==="go"){a.wing=0;if(a.wasH)this.holdAt(a,a.wasH,0,0);a.wasH=null}
  c=c.filter(a=>a.wing);if(c.length>=n||this.time<3)return;const o=L.filter(a=>a.hp>0&&!a.wing&&!a.ord&&!a.toPl&&!a.toDf&&!a.fetch&&!a.sv&&!a.tgt&&!a.rotTo&&!a.bomb&&(T||a.group===h.group||a.group==="M"||pl)).map(a=>[this.N.dist(a.x,a.y,h.x,h.y),a]).filter(x=>x[0]<(T?20:12)).sort((x,y)=>x[0]-y[0])[0];if(o){const a=o[1];a.wing=1;a.wingS=c.length?-(c[0].wingS||1):(this.R()<.5?1:-1);a.wasH=a.holding?a.group:null;a.holding=null;a.wp0=null}};
 {const b=P.tacT,c=P.tacCT;P.tacT=function(s){b.call(this,s);if(this.me&&this.me.s===s&&this.phase==="live")this.wings()};P.tacCT=function(s){c.call(this,s);if(this.me&&this.me.s===s&&this.phase==="live")this.wings()}}
 // a killer who stays put gets killed: find another corner
 P.die=function(b,a,by,head){die.call(this,b,a,by,head);if(a&&a.s!==b.s&&a.hp>0&&!a.human&&a.holding&&this.phase==="live"&&!/r/.test(this.lv[a.s].off||'')&&this.team(a,.55)){a.reloc=1;a.swap=this.time+this.R.f(.7,1.8)}};
 // two men on one door stand apart, so nobody can look at both
 P.holdAt=function(a,g,i,deep){holdAt.call(this,a,g,i,deep);if(deep||a.role==="awp"||/c/.test(this.lv[a.s].off||''))return;const h=a.holding,N=this.N;if(!h)return;const L=(g==="M"?N.midH:N.sites[g].holds).filter(q=>g==="M"||q.door===h.door),ot=this.alive(a.s).filter(b=>b!==a&&b.holding&&b.group===g).map(b=>b.holding);if(!ot.length||L.length<3||!this.team(a,.8))return;let best=h,bv=-1e9;for(let n=0;n<Math.min(7,L.length);n++){const q=L[n];if(ot.includes(q))continue;let v=-n*.16;for(const o of ot){const d=Math.hypot(o.x-q.x,o.y-q.y);if(d<2.6)v-=2;const A=Math.atan2(q.y-q.look[1],q.x-q.look[0]),B=Math.atan2(o.y-q.look[1],o.x-q.look[0]);v+=Math.min(1.2,Math.abs(angDiff(A,B)))*.9}if(v>bv){bv=v;best=q}}if(best!==h){a.holding=best;a.plan=[{x:best.x,y:best.y,r:.35,hold:1,look:best.look}];a.pi=0}};
 P.aim=function(a,dt){if(a.av){if(this.time<a.av.t&&!a.act){a.ang+=angDiff(a.ang,a.av.an)*(1-Math.exp(-dt*14));return}a.av=null}aim.call(this,a,dt)}}
