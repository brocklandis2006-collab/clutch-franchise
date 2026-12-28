// ===== One match: rounds, bodies, bullets, blasts and gadgets. Side 0 attacks, side 1 defends; teams swap =====
const DTK=1/30,BODY=[{h:1.76,eye:1.55,hd:1.56,ch:1.12},{h:1.42,eye:1.2,hd:1.22,ch:.8},{h:.5,eye:.33,hd:.32,ch:.26}],ARM=[1,1,.9,.8];
const LEVEL={easy:{rt:.74,er:3.4,tm:.45,soft:.55,turn:4.5},normal:{rt:.55,er:2.5,tm:.7,soft:.8,turn:6.5},hard:{rt:.43,er:1.9,tm:.9,soft:1,turn:8.5},elite:{rt:.33,er:1.45,tm:1,soft:1,turn:11}};
class Siege{
 // o: {map,teams:[{n,players}],seed,toWin,first,human:{t,i},level,prep,time}
 constructor(o){this.o=o;this.R=mkRng(o.seed||1);this.m=houseOf(o.map);this.score=[0,0];this.round=0;this.atk=o.first||0;this.toWin=o.toWin||4;this.ev=[];this.hist=[];this.over=false;this.winner=-1;this.siteUse=[0,0,0,0];this.stats=o.teams.map(t=>t.players.map(()=>({k:0,d:0,a:0,pl:0,df:0,rv:0,op:0,hs:0,dn:0,wb:0})));this.phase="pick"}
 emit(t,o){const e=Object.assign({t},o||{});this.ev.push(e);if(this.ev.length>600)this.ev.splice(0,200);return e}
 sideOf(t){return t===this.atk?0:1}teamOf(s){return s===0?this.atk:1-this.atk}
 // your own team is always normal, the level is for the others
 lv(a){return LEVEL[a.t===0||!this.o.level?"normal":this.o.level]}
 // picks: [[op,gun] x5 for the attackers, for the defenders], site: index, plan
 start(cfg={}){const H=this.H=new House(this.m),R=this.R;H._ev=new Map();this.time=0;this.phase="prep";this.left=this.o.prep??40;this.live=this.o.time??170;this.ag=[];this.ob=[];this.nades=[];this.fx=[];this.oid=1;this.kl=[];this.bomb={st:"held",by:null,x:0,y:0,z:0,t:0};this.found=0;this.intel=[{},{}];this.res=null;this.human=null;this.first=null;this.round++;
  const ns=this.m.sites.length;this.site=cfg.site??(()=>{const mn=Math.min(...this.siteUse.slice(0,ns)),l=[];for(let i=0;i<ns;i++)if(this.siteUse[i]===mn)l.push(i);return R.pick(l)})();this.siteUse[this.site]++;const S=this.S=H.sites[this.site],sp=cfg.spawn??R.i(this.m.spawns.length);this.spawn=this.m.spawns[sp];
  for(const s of[0,1]){const t=this.teamOf(s),pk=this.onlyOne(s,cfg.picks&&cfg.picks[s]||this.autoPick(s));for(let i=0;i<5;i++){const p=this.o.teams[t].players[i],[op,g,sg]=pk[i],O=OPER[op],a={id:this.ag.length,s,t,i,p,name:p.name,op,O,prim:g&&WP[g]?g:gunKey(O.g[0]),sec:sg&&WP[sg]?sg:gunKey(O.sec[0]),hp:100,ar:O.ar,sp:O.sp,x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,yaw:0,pit:0,st:0,stv:0,lean:0,lv:0,step:0,cd:0,rc:0,rel:0,ads:0,mag:{},nd:Object.assign({},O.nd),gad:O.gn,rf:s?O.rf||2:0,dr:s?0:O.dr||2,fl:0,act:null,down:0,hear:null,lastShot:-9,lastSeen:-9,vis:[],see:0,tgt:null,bot:{},gh:0,shd:0};a.cur=a.prim;a.mag[a.prim]=WP[a.prim].mag;a.mag[a.sec]=WP[a.sec].mag;this.ag.push(a)}}
  // places to start
  const c0=S.cells.filter(([x,y])=>H.stand(S.l,x,y)),df=R.sh(c0);for(const a of this.ag){if(a.s){const[x,y]=df[a.i%df.length];a.x=x+.5;a.y=y+.5;a.z=S.l*SH;{let b=0;for(let k=0;k<16;k++){const w=k/16*TAU,d=H.ray(a.x,a.y,a.z+1.4,Math.cos(w),Math.sin(w),0,14).d;if(d>b){b=d;a.yaw=w}}}}else{let x,y,k=0;do{const u=(a.i-2)*1.3*(k?R():1),b=(k?R():a.i%2)*1.1,D=this.spawn.d,P=this.spawn;x=this.m.at[0]+P.x+(D==="n"||D==="s"?u:D==="w"?b:-b);y=this.m.at[1]+P.y+(D==="n"?b:D==="s"?-b:u)}while(H.hitBox(x,y,H.G*SH,.3,1.7)&&++k<40);a.x=x;a.y=y;a.z=H.G*SH;a.yaw={n:-Math.PI/2,s:Math.PI/2,w:Math.PI,e:0}[this.spawn.d]}a.px=a.x;a.py=a.y;a.pz=a.z}
  const c=this.alive(0);this.bomb.by=c[R.i(5)];H.cams.forEach(q=>this.add({k:"cam",s:1,x:q.x,y:q.y,z:q.z,yaw:q.yaw,yaw0:q.yaw,pit:-.35,hp:1}));
  if(this.o.human){const a=this.ag.find(a=>a.t===this.o.human.t&&a.i===this.o.human.i);a.human=1;a.inp=INP0();this.human=a}this.planRound(cfg);this.emit("round",{n:this.round});return this}
 // five different operators, with at least one who opens walls and one who makes them stronger
 autoPick(s,not=[]){const R=this.R,k=R.sh(OPK[s].filter(o=>!not.includes(o))),must=s?["mason","anvil"]:["rivet","tinder"];if(!not.some(o=>must.includes(o))){const i=k.findIndex(o=>must.includes(o));if(i>0)k.unshift(...k.splice(i,1))}return R.sh(k.slice(0,5)).map(o=>this.kitFor(o))}
 kitFor(o){const R=this.R,O=OPER[o],g=R()<.7?O.g[0]:O.g[1],p=R()<.7?O.sec[0]:O.sec[1];return[o,gunKey(g,randAtt(g,R)),gunKey(p,randAtt(p,R))]}
 // nobody plays the same operator as a teammate: whoever comes later in the list changes
 onlyOne(s,l){const seen=new Set();return l.map(p=>{if(!p||seen.has(p[0])||OPER[p[0]].s!==s){const all=new Set(l.map(q=>q&&q[0])),f=OPK[s].filter(o=>!seen.has(o)&&!all.has(o));p=this.kitFor(this.R.pick(f.length?f:OPK[s].filter(o=>!seen.has(o))))}seen.add(p[0]);return p})}
 alive(s){return this.ag.filter(a=>a.s===s&&a.hp>0&&!a.down)}
 add(o){o.id=this.oid++;const h=OBH[o.k];if(h){o.hp=o.own?3:h[0];o.r=h[1]}this.ob.push(o);return o}
 del(o){const i=this.ob.indexOf(o);if(i>=0)this.ob.splice(i,1);o.dead=1}
 eyeZ(a){return a.z+(a.down?.4:lerp(BODY[Math.min(a.stv|0,2)].eye,BODY[Math.min((a.stv|0)+1,2)].eye,a.stv%1))}
 // leaning moves the head out sideways, as far as the wall lets it
 eye(a){let x=a.x,y=a.y,z=this.eyeZ(a);if(a.stv>1.5){x+=Math.cos(a.byaw??a.yaw)*.45;y+=Math.sin(a.byaw??a.yaw)*.45;if(this.H.ray(a.x,a.y,z,Math.cos(a.byaw??a.yaw),Math.sin(a.byaw??a.yaw),0,.5).k){x=a.x;y=a.y}}else if(Math.abs(a.lv)>.02){const l=a.lv*.42,sx=-Math.sin(a.yaw)*Math.sign(l),sy=Math.cos(a.yaw)*Math.sign(l),h=this.H.ray(a.x,a.y,z,sx,sy,0,Math.abs(l)+.12),d=Math.max(0,Math.min(Math.abs(l),h.d-.12));x+=sx*d;y+=sy*d;z-=Math.abs(a.lv)*.07}return[x,y,z]}
 // ---------- bodies
 // parts as thick lines: [x0,y0,z0,x1,y1,z1,r,zone]
 parts(a){const e=this.eye(a),z=a.z;if(a.down||a.stv>1.5){const w=a.byaw??a.yaw,c=Math.cos(w),s=Math.sin(w),k=a.down?.25:.45;return[[a.x+c*(k+.12),a.y+s*(k+.12),z+.3,a.x+c*(k+.13),a.y+s*(k+.13),z+.31,.16,2],[a.x+c*k*.7,a.y+s*k*.7,z+.22,a.x-c*.3,a.y-s*.3,z+.2,.24,1],[a.x-c*.3,a.y-s*.3,z+.16,a.x-c*1,a.y-s*1,z+.12,.17,0]]}
  const d=clamp(a.stv,0,1)*.33,hx=e[0],hy=e[1];return[[hx,hy,z+1.56-d-Math.abs(a.lv)*.07,hx,hy,z+1.6-d,.165,2],[lerp(a.x,hx,.75),lerp(a.y,hy,.75),z+1.3-d,a.x,a.y,z+.82-d*.8,.235,1],[a.x,a.y,z+.8-d*.8,a.x,a.y,z+.15,.19,0]]}
 bodyHit(a,x,y,z,dx,dy,dz,max){if(Math.abs(a.x-x-dx*((a.x-x)*dx+(a.y-y)*dy+(a.z+1-z)*dz))>2.2)return null;let best=null;for(const[x0,y0,z0,x1,y1,z1,r,zn]of this.parts(a)){const ux=x1-x0,uy=y1-y0,uz=z1-z0,wx=x-x0,wy=y-y0,wz=z-z0,b=dx*ux+dy*uy+dz*uz,c=ux*ux+uy*uy+uz*uz,d=dx*wx+dy*wy+dz*wz,e=ux*wx+uy*wy+uz*wz,D=c-b*b;let sc=D<1e-7?0:clamp((e-b*d)/D,0,1);const t=Math.max(0,b*sc-d),qx=wx+dx*t-ux*sc,qy=wy+dy*t-uy*sc,qz=wz+dz*t-uz*sc,q=qx*qx+qy*qy+qz*qz;if(q<r*r&&t<max){const T=Math.max(0,t-Math.sqrt(r*r-q));if(!best||zn===2&&T<best.d+.3||T<best.d-.05)best={d:T,a,zn}}}return best}
 // ---------- a bullet: goes on through wood, glass and boards until nothing is left of it
 bullet(a,x,y,z,dx,dy,dz,w,sg){const H=this.H,segs=[];let dmg=w.dmg,o=0,wb=0,end=null,skip=null;const sx=x,sy=y,sz=z;for(let n=0;n<7;n++){const h=H.ray(x,y,z,dx,dy,dz,70-o,skip);let b=null;for(const q of this.ag){if(q===a||q.hp<=0)continue;const r=this.bodyHit(q,x,y,z,dx,dy,dz,h.d);if(r&&(!b||r.d<b.d))b=r}
   // devices can be shot
   let ob=null;for(const q of this.ob){if(q.hp==null||q.s===a.s)continue;const t=(q.x-x)*dx+(q.y-y)*dy+(q.z-z)*dz;if(t<.05||t>(b?b.d:h.d)+.12)continue;const D=Math.hypot(x+dx*t-q.x,y+dy*t-q.y,z+dz*t-q.z);if(D<(q.r||.16)&&(!ob||t<ob.t))ob={t,q}}
   if(ob&&!(b&&b.d<ob.t)){this.hitOb(ob.q,a,w,dmg);end=[x+dx*ob.t,y+dy*ob.t,z+dz*ob.t];break}
   if(b){const D=o+b.d,f=D>w.rng?Math.max(.45,1-(D-w.rng)/60):1;end=[x+dx*b.d,y+dy*b.d,z+dz*b.d];if(this.shielded(b.a,dx,dy)){this.emit("spark",{x:end[0],y:end[1],z:end[2],m:5});break}this.emit("hit",{x:end[0],y:end[1],z:end[2],a,b:b.a,hd:b.zn===2,wb});this.hurt(b.a,dmg*f*(b.zn===0?.75:1),a,b.zn,w,wb);break}
   end=[x+dx*h.d,y+dy*h.d,z+dz*h.d];o+=h.d;if(!h.k||h.k==="out")break;if(h.k==="ground"||h.k==="stair"){this.emit("spark",{x:end[0],y:end[1],z:end[2],m:h.k});break}
   if(h.k==="prop"){this.emit("spark",{x:end[0],y:end[1],z:end[2],m:"wood"});if(!WOOD.test(h.p.k))break;dmg*=.6;skip=skip||new Set();skip.add(h.p)}
   else{if(h.m!==M_GLASS)wb++;if(TOUGH[h.m]>2){this.emit("spark",{x:end[0],y:end[1],z:end[2],m:h.m});break}const bits=sg||w.big?H.dig(end[0],end[1],end[2],w.big?.2:.17,2,.4,this.R):H.chip(h);this.emit("chip",{bits,m:h.m,x:end[0],y:end[1],z:end[2],sg});this.holeMade(end[0],end[1],end[2],sg?.3:.06);dmg*=h.m===M_GLASS?.96:h.m===M_BOARD?.88:h.k==="slab"?w.wp*.88:w.wp}
   if(dmg<w.dmg*.22)break;x=end[0]+dx*.02;y=end[1]+dy*.02;z=end[2]+dz*.02;o+=.02}
  return end||[sx+dx*40,sy+dy*40,sz+dz*40]}
 shoot(a){const w=WP[a.cur],R=this.R;if(a.cd>0||a.rel>0||a.act||a.down)return false;if(a.mag[a.cur]<=0){this.reload(a);this.emit("dry",{a});return false}a.mag[a.cur]--;a.cd=60/w.rpm;a.lastShot=this.time;const e=this.eye(a),mv=Math.hypot(a.vx,a.vy),sp=lerp(w.hip*(1-.25*Math.min(1,a.stv)),w.ads,a.shd?0:a.ads)+(w.pel>1?0:mv*.004*(1-a.ads*.6))+Math.min(.02,a.rc*.0012);let ends=[];
  for(let i=0;i<w.pel;i++){const an=R()*TAU,r=sp*Math.sqrt(R()),yw=a.yaw+(a.ky||0)+Math.cos(an)*r,pt=a.pit+(a.kp||0)+Math.sin(an)*r,c=Math.cos(pt);ends.push(this.bullet(a,e[0],e[1],e[2],Math.cos(yw)*c,Math.sin(yw)*c,Math.sin(pt),w,w.pel>1))}
  a.rc=Math.min(14,a.rc+1);const kk=(a.human?1:.5)*(a.st===2?.55:a.st===1?.8:1);a.kp=(a.kp||0)+w.rise*kk*(1+R()*.35);a.ky=(a.ky||0)+w.rise*w.sw*kk*.55*Math.sin(a.rc*.9+a.id)*(.5+R()*.6);this.emit("shot",{a,w:a.cur,x:e[0],y:e[1],z:e[2],to:ends});this.noise(a,w.sil?9:34,"shot");return true}
 reload(a){const w=WP[a.cur];if(a.rel>0||a.mag[a.cur]>=w.mag+(a.mag[a.cur]>0?1:0)||a.act||a.down)return;a.rel=w.rel;a.emptyRel=a.mag[a.cur]<=0;this.emit("reload",{a})}
 swap(a,k){if(a.cur===k||a.act)return;a.cur=k;a.rel=0;a.cd=Math.max(a.cd,.35);a.rc=0;this.emit("swap",{a})}
 // everybody on the other side who is close enough hears it
 noise(a,r,k,x=a.x,y=a.y,z=a.z){if(a.gh>this.time&&k==="step")return;for(const b of this.ag){if(b.s===a.s||b.hp<=0||b.human)continue;const d=Math.hypot(b.x-x,b.y-y,(b.z-z)*1.5);if(d<r*(this.H.inside(this.H.G,x,y)?1:.75)){const q=k==="step"?.9:k==="shot"?1.4:.6;if(!b.hear||b.hear.t<this.time-.4||d<b.hear.d)b.hear={x:x+this.R.g()*q,y:y+this.R.g()*q,z,t:this.time,d,k,a}}}}
 holeMade(x,y,z,r){if(r>=.25){const l=this.holes||(this.holes=[]);l.push({x,y,z,r,t:this.time,rd:this.round});if(l.length>30)l.shift()}}
 // ---------- getting hurt
 hurt(b,d,by,zn,w,wb){if(b.hp<=0||this.phase!=="live"||by&&by.s===b.s&&by!==b)return;if(b.human&&by&&!by.human)d*=this.lv(by).soft;if(by&&by!==b)(b.dmgBy=b.dmgBy||{})[by.id]=(b.dmgBy[by.id]||0)+d;b.lastHurt=this.time;
  if(zn===2){this.kill(b,by,w,1,wb);return}if(b.down){this.kill(b,by,w,0,wb);return}b.hp-=d*(w==="boom"?1:ARM[b.ar]);this.emit("ouch",{b,by,d});if(!b.human&&by&&!b.tgt){b.hear={x:by.x,y:by.y,z:by.z,t:this.time,d:0,k:"hit",a:by};b.alert=this.time}
  if(b.hp<=0){b.hp=1;const mates=this.alive(b.s).filter(q=>q!==b).length;if(mates&&!b.wasDown&&w!=="boom"){this.knock(b,by,w,wb)}else this.kill(b,by,w,0,wb)}}
 knock(b,by,w,wb){b.hp=100;b.down=1;b.wasDown=1;b.bleed=28;b.act=null;b.rel=0;b.byaw=b.yaw;b.downBy=by;b.rope=null;b.vlt=null;this.dropBomb(b);if(by&&by!==b)this.stats[by.t][by.i].dn++;this.emit("down",{b,by,w:typeof w==="object"?by&&by.cur:w,wb});this.check()}
 kill(b,by,w,hs,wb){if(b.hp<=0)return;b.hp=0;b.dead=this.time;b.down=0;b.act=null;b.rope=null;b.vlt=null;this.dropBomb(b);const st=this.stats;st[b.t][b.i].d++;const k=b.downBy&&(!by||by===b||by.s===b.s)?b.downBy:by;if(k&&k!==b&&k.s!==b.s){const q=st[k.t][k.i];q.k++;if(hs&&!b.wasDown)q.hs++;if(wb)q.wb++;if(!this.first){this.first=k;q.op++}for(const i in b.dmgBy||{}){const h=this.ag[i];if(h!==k&&h.s!==b.s&&b.dmgBy[i]>30)st[h.t][h.i].a++}}
  const n=typeof w==="object"&&w?by.cur:w||"bled";this.kl.push({by:k,b,w:n,hs,wb,t:this.time});this.emit("kill",{by:k,b,w:n,hs,wb});if(b.drv){b.drv=null}this.check()}
 dropBomb(b){const q=this.bomb;if(q.by===b&&q.st==="held"){q.st="drop";q.by=null;q.x=b.x;q.y=b.y;q.z=b.z;this.emit("bombdrop",{})}}
 // is he holding his shield towards the bullet
 shielded(b,dx,dy){return b.shd&&!b.down&&-(Math.cos(b.yaw)*dx+Math.sin(b.yaw)*dy)>.42}
 // small things take one bullet, tougher ones a few
 hitOb(q,by,w,dmg){if(q.dead)return;q.hp-=q.k==="heal"||q.k==="burn"?dmg:1;this.emit("spark",{x:q.x,y:q.y,z:q.z,m:5});if(q.hp<=0)this.breakOb(q,by,w)}
 breakOb(q,by,w){if(q.dead)return;q.hp=0;if(q.ps)q.ps.forEach(p=>this.H.delProp(p));if(by&&by.s!==q.s){const s=this.stats[by.t][by.i];s.gb=(s.gb||0)+1}this.emit("obbreak",{q,by});for(const a of this.ag)if(a.drv===q)a.drv=null;this.del(q)}
 // ---------- blasts
 boom(x,y,z,r,dmg,by,pow,o={}){const H=this.H,bits=o.dig===0?[]:H.dig(x,y,z,o.dig||r*.45,pow,.35,this.R);this.emit("boom",{x,y,z,r,bits,k:o.k});this.holeMade(x,y,z,o.dig||r*.45);if(by)this.noise(by,40,"boom",x,y,z);for(const e of this.nearEdges(x,y,z,r*.55))H.unboard(e).forEach(b=>bits.push(b));
  for(const b of this.ag){if(b.hp<=0)continue;const cz=b.z+(b.st===2||b.down?.2:.9),d=Math.hypot(b.x-x,b.y-y,cz-z);if(d>r)continue;const f=H.los(x,y,z,b.x,b.y,cz)?1:H.los(x,y,z,b.x,b.y,b.z+.3)?.6:0;if(f)this.hurt(b,dmg*f*(1-Math.pow(d/r,1.6)*.75),by||b,1,"boom",0)}
  for(const q of this.ob.slice())if((q.hp!=null||q.ps)&&Math.hypot(q.x-x,q.y-y,(q.z-z)*.6)<r*(q.ps?.5:.6)&&(!by||q.s!==by.s))this.breakOb(q,by,"boom")}
 nearEdges(x,y,z,r){const H=this.H,l=clamp(Math.floor(z/SH),0,H.F-1),o=[];for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)for(const e of[H.ev(l,(x|0)+i,(y|0)+j),H.eh(l,(x|0)+i,(y|0)+j)]){const m=H.meta.get(e);if(!m||!m.bd)continue;const[,X,Y,h]=H.epos(e);if(Math.hypot((h?X+.5:X)-x,(h?Y:Y+.5)-y)<r)o.push(e)}return o}
 throwN(a,k,pw=1){if(k!=="fire"&&!(a.nd[k]>0)||a.act||a.down||a.shd)return;if(k!=="fire")a.nd[k]--;const e=this.eye(a),c=Math.cos(a.pit+.12),v=(k==="impact"?14:11)*pw;this.nades.push({k,by:a,x:e[0]+Math.cos(a.yaw)*.25,y:e[1]+Math.sin(a.yaw)*.25,z:e[2]-.08,vx:Math.cos(a.yaw)*c*v+a.vx*.4,vy:Math.sin(a.yaw)*c*v+a.vy*.4,vz:Math.sin(a.pit+.12)*v,dx:Math.cos(a.yaw),dy:Math.sin(a.yaw),t:k==="he"?2.4:k==="flash"?1.3:k==="smoke"?1.5:k==="fire"?1.6:4});a.thrT=this.time;this.emit("throw",{a,k})}
 stepNades(dt){const H=this.H;for(const n of this.nades.slice()){n.t-=dt;n.vz-=11*dt;if(this.caught(n)){this.nades.splice(this.nades.indexOf(n),1);continue}const L=Math.hypot(n.vx,n.vy,n.vz),d=L*dt;if(L>.2){const h=H.ray(n.x,n.y,n.z,n.vx/L,n.vy/L,n.vz/L,d+.06);if(h.k&&h.m===M_GLASS){this.emit("chip",{bits:H.chip(h),m:M_GLASS,x:n.x,y:n.y,z:n.z})}else if(h.k){if(n.k==="impact"){n.t=-1}else{const u=Math.max(0,h.d-.07);n.x+=n.vx/L*u;n.y+=n.vy/L*u;n.z+=n.vz/L*u;if(h.k==="wall"){if(h.vx)n.vx*=-.42;else n.vy*=-.42;n.vz*=.7}else if(h.k==="prop"){n.vx*=-.35;n.vy*=-.35;n.vz=Math.abs(n.vz)*.3}else{n.vz=Math.abs(n.vz)>1.2?-n.vz*.38:0;n.vx*=.62;n.vy*=.62}if(L>1.5)this.emit("tink",{x:n.x,y:n.y,z:n.z});if(n.t>0)continue}}else{n.x+=n.vx*dt;n.y+=n.vy*dt;n.z+=n.vz*dt}}
   if(n.t<=0){this.nades.splice(this.nades.indexOf(n),1);if(n.k==="he")this.boom(n.x,n.y,n.z+.1,4.6,125,n.by,2,{k:"he",dig:.95});else if(n.k==="impact")this.boom(n.x,n.y,n.z,2.1,55,n.by,2,{k:"impact",dig:.85});else if(n.k==="fire"){const l=Math.hypot(n.dx,n.dy)||1;this.fx.push({k:"fire",x:n.x,y:n.y,z:this.H.gz(n.x,n.y,n.z+.1),dx:n.dx/l,dy:n.dy/l,L:2.4,r:0,t:14,by:n.by});this.emit("fire",{x:n.x,y:n.y,z:n.z})}else if(n.k==="smoke"){this.fx.push({k:"smoke",x:n.x,y:n.y,z:n.z,r:.3,t:11,s:n.by.s});this.emit("smoke",{x:n.x,y:n.y,z:n.z})}else this.flashAt(n)}}
  for(const f of this.fx.slice()){f.t-=dt;if(f.k==="fire"){f.r=Math.min(1,f.r+dt*2);if(f.t<=0)this.fx.splice(this.fx.indexOf(f),1);continue}f.r=f.t<1.2?f.t/1.2*2.7:Math.min(2.7,f.r+dt*3.2);if(f.t<=0)this.fx.splice(this.fx.indexOf(f),1)}}
 // a catcher knocks it out of the air
 caught(n){if(n.by.s||!n.by)return false;const q=this.ob.find(q=>q.k==="mitt"&&!this.offline(q)&&Math.hypot(q.x-n.x,q.y-n.y,q.z-n.z)<3.5&&this.H.los(q.x,q.y,q.z+.15,n.x,n.y,n.z));if(!q)return false;this.emit("catch",{q,x:n.x,y:n.y,z:n.z});if(--q.n<=0)this.del(q);return true}
 offline(q){return q.off>this.time}
 flashAt(n){this.emit("flash",{x:n.x,y:n.y,z:n.z});for(const b of this.ag){if(b.hp<=0)continue;const e=this.eye(b),d=Math.hypot(e[0]-n.x,e[1]-n.y,e[2]-n.z);if(d>13||!this.H.los(n.x,n.y,n.z+.1,e[0],e[1],e[2]))continue;const f=Math.abs(angDiff(b.yaw,Math.atan2(n.y-e[1],n.x-e[0]))),p=(f<1?1:f<1.8?.6:.25)*(1-d/18);b.fl=Math.max(b.fl,p*3.4)}}
 smoked(x,y,z,X,Y,Z){for(const f of this.fx){if(f.k!=="smoke"||f.r<.8)continue;const dx=X-x,dy=Y-y,dz=Z-z,L=dx*dx+dy*dy+dz*dz||1,t=clamp(((f.x-x)*dx+(f.y-y)*dy+(f.z+.9-z)*dz)/L,0,1);if(Math.hypot(x+dx*t-f.x,y+dy*t-f.y,(z+dz*t-f.z-.9)*1.2)<f.r*.85)return true}return false}
 // ---------- who sees whom
 sees(a,b){if(a.fl>.5||a.drv||a.camv!=null)return 0;const e=this.eye(a),dx=b.x-e[0],dy=b.y-e[1],d=Math.hypot(dx,dy);if(d>45)return 0;if(d>.8&&Math.abs(angDiff(a.yaw,Math.atan2(dy,dx)))>1)return 0;return this.eyeSees(e,b)}
 // 0 nothing, 1 a piece of the body, 2 the head
 eyeSees(e,b){const p=this.parts(b),H=this.H;if(this.fx.length&&this.smoked(e[0],e[1],e[2],b.x,b.y,b.z+1))return 0;if(H.los(e[0],e[1],e[2],p[0][0],p[0][1],p[0][2]))return 2;if(H.los(e[0],e[1],e[2],p[1][0],p[1][1],p[1][2]-.12))return 1;return 0}
 spot(s,b,src){const I=this.intel[s];I[b.id]={x:b.x,y:b.y,z:b.z,t:this.time,src}}
 look(){const T=(this.tick=(this.tick||0)+1);for(const a of this.ag){if(a.hp<=0||a.down||(T+a.id)%3)continue;let n=0;for(const b of this.ag){if(b.s===a.s||b.hp<=0){a.vis[b.id]=0;continue}const v=this.sees(a,b);a.vis[b.id]=v;if(v){n++;this.spot(a.s,b,"eye")}}a.see=n}
  if(T%6===0)for(const q of this.ob){if(q.k!=="cam"&&q.k!=="drone"||this.offline(q))continue;if(q.k==="drone"){const c=this.H.room(this.lvl(q.z),q.x|0,q.y|0);if(!this.found&&this.S.r.includes(c)&&this.lvl(q.z)===this.S.l){this.found=1;this.emit("found",{})}}if(q.k==="cam"&&(this.phase!=="live"||!this.ag.some(a=>a.camv===q)&&(this.time+q.id*1.7)%5>1.4))continue;for(const b of this.ag){if(b.s===q.s||b.hp<=0||b.gh>this.time)continue;const dx=b.x-q.x,dy=b.y-q.y,d=Math.hypot(dx,dy);if(d>16||q.k==="cam"&&Math.abs(angDiff(q.yaw,Math.atan2(dy,dx)))>1.1)continue;if(this.eyeSees([q.x,q.y,q.z+.05],b))this.spot(q.s,b,q.k)}}}
 lvl(z){return clamp(Math.floor((z+.5)/SH),0,this.H.F)}
 roomName(x,y,z){const l=this.lvl(z),r=this.H.room(l,x|0,y|0);return r==="."?"Outside":(this.m.names[l]||{})[r]||"Outside"}
 // ---------- one step of time
 step(dt=DTK){if(this.phase==="over"||this.phase==="pick")return;this.time+=dt;for(const a of this.ag){a.px=a.x;a.py=a.y;a.pz=a.z}for(const q of this.ob)if(q.k==="drone"){q.px=q.x;q.py=q.y;q.pz=q.z}
  if(this.phase==="prep"){this.left-=dt;if(this.left<=0)this.goLive()}else if(this.phase==="live"){if(this.bomb.st==="planted"){this.bomb.t-=dt;if(this.bomb.t<=0)return this.finish(0,"defuser")}else{this.left-=dt;if(this.left<=0&&!this.ag.some(a=>a.hp>0&&!a.down&&a.act&&a.act.k==="plant"))return this.finish(1,"time")}}else{this.endT-=dt;if(this.endT<=0){this.phase="over";return}}
  this.look();if(this.phase!=="end")this.think(dt);for(const a of this.ag)if(a.hp>0)this.stepAg(a,dt);this.stepOb(dt);this.stepNades(dt)}
 goLive(){this.phase="live";this.left=this.live;this.found=1;for(const a of this.ag){if(a.drv){a.drv.idle=1;a.drv=null}a.camv=null}this.emit("live",{})}
 finish(s,why){if(this.phase==="end")return;const t=this.teamOf(s);this.phase="end";this.endT=3.2;this.res={s,t,why};this.score[t]++;this.hist.push({s,t,why,site:this.site,k:this.kl.length,time:this.time});this.emit("end",{s,t,why});if(this.score[t]>=this.toWin&&(this.score[t]-this.score[1-t]>=2||this.score[t]>=this.toWin+1)){this.over=true;this.winner=t}}
 // sides swap after every toWin-1 rounds, then every round
 next(){const h=this.toWin-1,r=this.round;if(r===h||r>=2*h)this.atk=1-this.atk;this.phase="pick"}
 check(){if(this.phase!=="live")return;if(!this.alive(1).length)this.finish(0,"wipe");else if(!this.alive(0).length&&this.bomb.st!=="planted")this.finish(1,"wipe")}
 inSite(x,y,z){return this.lvl(z)===this.S.l&&this.S.r.includes(this.H.room(this.S.l,x|0,y|0))}
}
const INP0=()=>({mx:0,my:0,yaw:0,pit:0,fire:0,ads:0,rel:0,st:0,lean:0,use:0,gad:0,nade:0,jump:0,run:0,sw:0,slow:0});
