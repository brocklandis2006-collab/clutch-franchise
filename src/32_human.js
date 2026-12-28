// ===== A person at the controls. Same body, same guns, same rules; the aim and the feet are yours =====
const INP0=()=>({mx:0,my:0,ang:null,fire:0,scope:0,walk:0,cr:0,rl:0,use:0,slot:0,nade:null,drop:0,as:0});
// the body, in sprite units: everybody is hit exactly where he is drawn
const BD={gun:14,sh:16.2,hip:10,chin:17.2,top:23.6,hw:3.1,tw:4.9,lw:3.9,cr:4.3,hd:20.4};
const KICK={pistol:[.006,.8],smg:[.034,.62],shotgun:[.02,1],mg:[.055,.3],rifle:[.05,.42],sniper:[.03,.9],zap:[0,1]};
function kickAt(w,n){const[k0,f]=KICK[w.t],h=[...(w.id||w.n)].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261),q=(h%97)/97,q2=((h>>>9)%89)/89,m=k0*(w.t==="rifle"?(w.dmg-18)/16:w.t==="smg"?w.dmg/28:1)*(w.sil?.72:1);if(!w.auto)return m*(((w.dmg+n*3|0)%2)?1:-1)*Math.min(1,n/3);const g=clamp((n-1.6)/5,0,1);return m*g*(Math.sin(n*f*(.75+q2*.5)+q*6.28)*.75+(q2>.5?.35:-.35))}
{const P=Match.prototype,agent=P.agent,move=P.move,see=P.see,start=P.start,run=P.runRound,hurt=P.hurt;
 P.start=function(ch){start.call(this,ch);const h=this.o.play;for(const a of this.ag){a.human=0;a.knife=0;a.crouch=undefined}if(h!=null&&this.o.human>=0){const a=this.teams[this.o.human].ag[h];if(a){a.human=1;a.inp=INP0();this.me=a}}};
 // nobody at the desk: the round finishes on its own
 P.runRound=function(){if(this.phase==="buy")this.start();for(const a of this.ag)if(a.human){a.human=0;a.knife=0;a.crouch=undefined;a.act=null}run.call(this)};
 P.takeOver=function(b){for(const a of this.ag)a.human=0;b.human=1;b.inp=INP0();b.act=null;b.tgt=null;this.me=b};
 // you can't be shot from far beyond your own screen
 P.see=function(a,b){if(b.human&&Math.hypot(a.x-b.x,a.y-b.y)>(this.o.reach||30))return false;return see.call(this,a,b)};
 P.hurt=function(b,dm,a,by,head){if(b.human&&a&&a.s!==b.s)dm*=this.o.soft||1;return hurt.call(this,b,dm,a,by,head)};
 P.agent=function(a,dt){return a.human?this.humanStep(a,dt):a.dummy?this.dummyStep(a,dt):agent.call(this,a,dt)};
 P.humanStep=function(a,dt){const I=a.inp,N=this.N,E=this.teams[1-a.s].ag,b=this.bomb;a.cd-=dt;a.fl=Math.max(0,a.fl-dt);a.hurt=Math.max(0,a.hurt-dt);a.rc=Math.max(0,a.rc-dt*(3.8)*(a.trig?0:1.7));a.trig=0;a.kk=(a.kk||0)*Math.exp(-dt*(a.cd>-.08?1.2:11));a.goal=null;a.tgt=null;a.look=null;a.crouch=!!I.cr;if(a.rel>0){a.rel-=dt;if(a.rel<=0)a.mag[a.cur]=WP[a.cur].mag}
  if((this.tick+a.id)%2===0||this.phase==="post")for(const q of E){const v=q.hp>0&&this.see(a,q);a.vis[q.id]=v?1:0;if(v){a.aw[q.id]=1;this.spot(a,q);q.seen=this.time}else a.aw[q.id]=0}
  if(this.phase==="post"&&!this.o.range)return;
  if(b.st==="drop"&&this.isT(a.s)&&Math.hypot(b.x-a.x,b.y-a.y)<1.1&&!(a.dropT>this.time))this.take(a);
  if(I.ang!=null){let w=I.ang;if(I.as){const q=this.assist(a,w,I.as);if(q)w=q}a.ang=w}
  // which gun
  if(I.slot){const s=I.slot;I.slot=0;const was=a.knife?"k":a.cur;if(s===9)I.slot=a.knife?(a.prim?1:2):a.cur===a.prim?2:a.prim?1:3;const z=I.slot||s;I.slot=0;if(z===1&&a.prim){a.knife=0;a.cur=a.prim}else if(z===2){a.knife=0;a.cur=a.sec}else if(z===3)a.knife=1;else if(z===4&&a.zap){a.knife=0;a.cur="zap";a.mag.zap=a.mag.zap??1}if(was!==(a.knife?"k":a.cur)){a.rel=0;a.cd=Math.max(a.cd,.3);a.rc=0;I.held=I.fire;this.emit("swap",{a})}}
  const w=WP[a.cur];if(!a.knife&&a.cur!=="zap"&&a.rel<=0&&!a.act&&((I.rl&&a.mag[a.cur]<w.mag)||a.mag[a.cur]<=0)){a.rel=w.rel;this.emit("reload",{a})}I.rl=0;
  if(I.nade){const n=I.nade;I.nade=null;if(a.nd[n.k]&&!a.act){this.toss(a,n.k,n.x,n.y);if(this.tick&&n.k==="flash")a.fl=Math.min(a.fl,.2)}}
  if(I.drop){I.drop=0;if(a.bomb&&b.st==="held"){a.bomb=0;a.act=null;a.dropT=this.time+3;this.bomb={st:"drop",x:a.x+Math.cos(a.ang)*1.4,y:a.y+Math.sin(a.ang)*1.4};const f=N.free(this.bomb.x,this.bomb.y);if(N.solid(this.bomb.x,this.bomb.y)){this.bomb.x=f[0]+.5;this.bomb.y=f[1]+.5}this.emit("drop",{a})}}
  // plant, defuse, swap guns with the floor
  const u=this.canUse(a);if(I.use&&u){if(u.k==="plant"&&!a.act)this.startPlant(a);else if(u.k==="defuse"&&!a.act){a.act="defuse";a.actT=0;this.emit("defuse",{a})}else if(u.k==="gun"&&!I.useH){const o=u.o;this.drops.splice(this.drops.indexOf(o),1);const pst=WP[o.k].t==="pistol";const old=pst?a.sec:a.prim;if(old)this.drops.push({k:old,x:a.x,y:a.y+.3,mag:a.mag[old]??WP[old].mag,an:this.R()*TAU,o:pst?a.id:a.pOwn??a.id});if(pst)a.sec=o.k;else{a.prim=o.k;a.pOwn=o.o===a.id?null:o.o??null}a.mag[o.k]=o.mag;a.knife=0;a.cur=o.k;a.rel=0;a.cd=.45;this.emit("grab",{a,k:o.k})}}
  I.useH=I.use;if(a.act&&(!I.use||(a.act==="defuse"&&(this.bomb.st!=="planted"||Math.hypot(b.x-a.x,b.y-a.y)>1.9))))a.act=null;if(a.act){this.aim(a,dt);return}
  // the trigger
  if(!I.fire)I.held=0;if(!I.fire||a.cd>0||a.rel>0)return;if(a.knife){a.cd=.5;a.lastShot=this.time;this.emit("slash",{a});for(const q of E){if(q.hp<=0)continue;const d=Math.hypot(q.x-a.x,q.y-a.y);if(d<1.7&&Math.abs(angDiff(a.ang,Math.atan2(q.y-a.y,q.x-a.x)))<.8&&N.los(a.x,a.y,q.x,q.y)){const back=Math.abs(angDiff(q.ang,a.ang))<1.1;this.hurt(q,back?180:55,a,"knife",0);break}}return}
  if((!w.auto&&I.held)||a.mag[a.cur]<=0)return;I.held=1;const t=this.onLine(a,a.ang),d=t?t.d:12;a.slope=t?(N.h(t.q.x,t.q.y)-N.h(a.x,a.y))/Math.max(1,d):0;const rc=a.rc,sp0=w.sp;const steady=lerp(1.2,.85,clamp(a.e.spr,0,1))*(I.cr?.72:1)*(I.scope?(w.zoom?.55:.8):w.t==="sniper"?6:1);WP[a.cur]=steady===1?w:Object.assign({},w,{sp:w.sp*steady});I.lucky=I.as&&I.hz&&a.rc<3.2?1:0;const kk=(a.kk||0)*(I.as?.45:1);this.fire(a,a.ang+kk,1.2,0,d);WP[a.cur]=w;a.slope=0;a.kk=(a.kk||0)+(kickAt(w,a.rc)*(I.cr?.75:1)*(I.scope?.8:1)*lerp(1.15,.85,clamp(a.e.spr,0,1))-(a.kk||0))*.6};
 // each gun pulls its own way: the same pattern every time, so it can be learned and pulled against
 P.kick=a=>a.kk||0;
 // your bullets test against the drawn figure: head, body and legs, as tall as they look on screen.
 // Everything is measured from the height of the barrel. U = tiles per sprite unit (feet 0, chin 15, top of the helmet 23)
 P.humanHit=function(a,ang,wall){const dx=Math.cos(ang),dy=Math.sin(ang),I=a.inp||{},U0=I.u||.0625,T=I.t||1,U=U0/T,B=BD.gun*U,N=this.N;if(wall==null)wall=N.ray(a.x,a.y,dx,dy,75,a.slope||0);let best=null;
  const box=(cx,cy,hw,y0,y1)=>{let t0=0,t1=1e9;for(const[o,d,lo,hi]of[[a.x,dx,cx-hw,cx+hw],[a.y,dy,cy+y0,cy+y1]]){if(Math.abs(d)<1e-6){if(o<lo||o>hi)return null;continue}let p=(lo-o)/d,q=(hi-o)/d;if(p>q)[p,q]=[q,p];t0=Math.max(t0,p);t1=Math.min(t1,q)}return t0<=t1?[t0,t1]:null};
  for(const b of this.teams[1-a.s].ag){if(b.hp<=0)continue;const D=Math.hypot(b.x-a.x,b.y-a.y);if(best&&D>best.d+1.5)continue;const c=b.cv||b.act?BD.cr*U:0,hTop=B-BD.top*U+c,chin=B-BD.chin*U+c,hip=B-BD.hip*U+c,feet=B+.6*U;let z=-1;
   const lf=this.liftOf(a,b);for(const[x,y0]of[[b.x,b.y],[b.px??b.x,b.py??b.y]]){const y=y0-lf;const h=box(x,y,BD.hw*U0,hTop,chin),t=box(x,y,BD.tw*U0,chin,hip),l=box(x,y,BD.lw*U0,hip,feet);if(!h&&!t&&!l)continue;let q=t?1:h?2:0;
    // shooting up or down the screen the line crosses all of him: the crosshair decides
    if(h&&(t||l)){const cy=I.ay!=null&&Math.abs((I.ax??x)-x)<1.2?I.ay-y:null;q=cy!=null&&cy<=chin&&cy>=hTop-.12?2:1}
    if(h&&I.as&&I.lucky)q=2;
    if(q!==2&&I.as&&Math.abs(-(y-a.y)*dx+(x-a.x)*dy)<.09&&t&&this.R&&I.lucky)q=2;z=Math.max(z,q)}
   if(z<0)continue;if(D>wall&&!N.los(a.x,a.y,b.x,b.y))continue;if(!best||D<best.d)best={b,d:Math.max(.1,D),z}}return best};
 // with the tilted camera a man on a ledge is drawn higher up: this is how much, in tiles of ground
 P.liftOf=function(a,b){const I=a.inp;return I&&I.el?(this.N.hz(b.x,b.y)-this.N.hz(a.x,a.y))*I.el/(I.t||1):0};
 // who is under the crosshair
 P.onLine=function(a,ang){const dx=Math.cos(ang),dy=Math.sin(ang);let b=null;for(const q of this.teams[1-a.s].ag){if(q.hp<=0||!a.vis[q.id])continue;const rx=q.x-a.x,ry=q.y-a.y,al=rx*dx+ry*dy;if(al<=.2)continue;const l=-ry*dx+rx*dy;if(Math.abs(l)<.75&&(!b||al<b.d))b={q,d:al,l}}return b};
 // thumbs get a little help
 P.assist=function(a,ang,k){const I=a.inp||{};I.hz=0;let b=null,v=k;for(const q of this.teams[1-a.s].ag){if(q.hp<=0||!a.vis[q.id])continue;const d=Math.hypot(q.x-a.x,q.y-a.y),df=Math.abs(angDiff(ang,Math.atan2(q.y-a.y,q.x-a.x)));const z=df*(1+d*.012);if(z<v){v=z;b=q}}if(!b)return null;const t=Math.atan2(b.y-this.liftOf(a,b)+b.vy*.03-a.y,b.x+b.vx*.03-a.x);if(!I.as)return ang+angDiff(ang,t)*.82;
  // closer to the head than to the chest? then that's what you're aiming at. From straight above or below a precise thumb decides
  const U=(I.u||.0625)/(I.t||1),hy=b.y-this.liftOf(a,b)-(BD.hd-BD.gun)*U,h=Math.atan2(hy-a.y,b.x+b.vx*.03-a.x),eh=Math.abs(angDiff(ang,h)),ec=Math.abs(angDiff(ang,t)),side=Math.abs(angDiff(h,t));if(side>.012?eh<ec:ec<.045){I.hz=1;return ang+angDiff(ang,h)*.86}return ang+angDiff(ang,t)*.82};
 P.canUse=function(a){const b=this.bomb;if(a.hp<=0)return null;if(this.phase!=="live")return null;if(b.st==="held"&&b.by===a&&this.inSiteAny(a.x,a.y))return{k:"plant"};if(b.st==="planted"&&!this.isT(a.s)&&Math.hypot(b.x-a.x,b.y-a.y)<1.7)return{k:"defuse"};let o=null,d=1.4;for(const q of this.drops||[]){const z=Math.hypot(q.x-a.x,q.y-a.y);if(z<d){d=z;o=q}}return o?{k:"gun",o}:null};
 P.move=function(dt){const h=this.me&&this.me.human&&this.me.hp>0?this.me:null;if(!h)return move.call(this,dt);const I=h.inp;let m=Math.hypot(I.mx,I.my);if(m>1){I.mx/=m;I.my/=m;m=1}h.goal=null;const ox=h.x,oy=h.y,vx=h.vx,vy=h.vy;this._hp=h.hp;h.hp=-1;move.call(this,dt);h.hp=this._hp;
  const w=WP[h.cur],sp=5*(h.knife?1.06:w.spd)*(I.cr?.38:I.walk?.5:1)*(I.scope?.62:1)*(h.hurt>0?.78:1)*(h.act?0:1),k=1-Math.exp(-dt*(m?13:17));h.vx=vx+(I.mx*sp-vx)*k;h.vy=vy+(I.my*sp-vy)*k;const r=.3,N=this.N;let nx=h.x+h.vx*dt;if(N.blk(h.x,h.y,nx+Math.sign(h.vx)*r,h.y-r*.8)||N.blk(h.x,h.y,nx+Math.sign(h.vx)*r,h.y+r*.8)){// slide around corners
    const up=!N.blk(h.x,h.y,nx+Math.sign(h.vx)*r,h.y-r*2.2)&&!N.blk(h.x,h.y,h.x,h.y-r*2),dn=!N.blk(h.x,h.y,nx+Math.sign(h.vx)*r,h.y+r*2.2)&&!N.blk(h.x,h.y,h.x,h.y+r*2);if(Math.abs(I.my)<.3&&up!==dn)h.vy+=(up?-1:1)*sp*.5*k*3;nx=h.x;h.vx=0}h.x=nx;let ny=h.y+h.vy*dt;if(N.blk(h.x,h.y,h.x-r*.8,ny+Math.sign(h.vy)*r)||N.blk(h.x,h.y,h.x+r*.8,ny+Math.sign(h.vy)*r)){const lf=!N.blk(h.x,h.y,h.x-r*2.2,ny+Math.sign(h.vy)*r)&&!N.blk(h.x,h.y,h.x-r*2,h.y),rt=!N.blk(h.x,h.y,h.x+r*2.2,ny+Math.sign(h.vy)*r)&&!N.blk(h.x,h.y,h.x+r*2,h.y);if(Math.abs(I.mx)<.3&&lf!==rt)h.vx+=(lf?-1:1)*sp*.5*k*3;ny=h.y;h.vy=0}h.y=ny;
  const mv=Math.hypot(h.x-ox,h.y-oy);h.step+=mv;if(mv>dt*3.3){h.ft=(h.ft||0)+mv;if(h.ft>2){h.ft=0;this.hear(h,10,1.2);this.emit("foot",{a:h})}}};
 // targets on the range
 P.dummyStep=function(a,dt){a.hurt=Math.max(0,a.hurt-dt);a.cd-=dt;a.tgt=null;const h=this.me;if(a.dummy===2){a.dT=(a.dT||0)-dt;if(a.dT<=0){a.dT=this.R.f(.5,1.4);a.dS=this.R.pick([-1,1,1,-1,0])}const an=Math.atan2(h.y-a.y,h.x-a.x),x=a.x-Math.sin(an)*a.dS*1.2,y=a.y+Math.cos(an)*a.dS*1.2;if(a.dS&&this.N.walk(a.x,a.y,x,y)){a.goal=[x,y];a.run=.75;a.direct=1}else{a.dS*=-1;a.goal=null}}else a.goal=null;a.ang=Math.atan2(h.y-a.y,h.x-a.x)}}
