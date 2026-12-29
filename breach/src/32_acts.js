// ===== Moving about, using things, gadgets and drones =====
const ACTT={reinf:3.2,board:1.6,unboard:.9,plant:3.2,defuse:6,revive:4,burn:1.6,charge:1,trap:1.6,ocam:1.2,slot:2,pulse:.7,jam:1.1,heal:1.4,mitt:1.1,cover:2.1,shield:.8,scan:.8,wire:1.4,armor:2.4};
{const P=Siege.prototype;
 P.speed=function(a,run){if(a.down)return .7;const b=[0,3.3,3.65,4.05][a.sp]*WP[a.cur].mv;return b*(a.st===2?.24:a.st===1?.55:1)*(run&&!a.ads&&a.st===0?1.38:1)*(1-a.ads*.42)*(a.slow?.5:1)*(a.shd?.72:1)};
 P.stepAg=function(a,dt){const H=this.H,w=WP[a.cur];if(a.cd>0)a.cd-=dt;if(a.fl>0)a.fl-=dt;a.rc=Math.max(0,a.rc-dt*(this.time-a.lastShot>.16?26:3));const rk=1-Math.exp(-dt*(this.time-a.lastShot>.14?9:2.2));a.kp=(a.kp||0)*(1-rk);a.ky=(a.ky||0)*(1-rk);
  if(a.rel>0){a.rel-=dt;if(a.rel<=0){a.rel=0;a.mag[a.cur]=w.mag+(a.emptyRel?0:1);this.emit("reloaded",{a})}}
  if(a.down){a.bleed-=a.healT>this.time?0:dt;if(a.bleed<=0){this.kill(a,a.downBy,"bled",0,0);return}}
  if(a.human)this.humanStep(a,dt);
  a.stv+=clamp((a.down?2:a.st)-a.stv,-dt*(a.st===2||a.stv>1?2.4:5.5),dt*(a.st===2||a.stv>1?2.4:5.5));a.lv+=clamp((a.lean||0)-a.lv,-dt*6,dt*6);a.ads+=clamp((a.wantAds&&!a.rel&&!a.run&&!a.act?1:0)-a.ads,-dt*7,dt/w.at);
  if(a.stv>1.2){a.byaw=a.byaw??a.yaw;const d=angDiff(a.byaw,a.yaw);if(Math.abs(d)>.6||Math.hypot(a.vx,a.vy)>.3)a.byaw+=clamp(d,-dt*2.4,dt*2.4)}else if(!a.down)a.byaw=null;
  if(a.vlt){const v=a.vlt;v.t+=dt;const u=clamp(v.t/v.T,0,1);a.x=lerp(v.x0,v.x1,u);a.y=lerp(v.y0,v.y1,u);a.z=lerp(v.z0,v.z1,u)+Math.sin(u*Math.PI)*v.h;a.vx=a.vy=a.vz=0;if(u>=1){a.vlt=null;a.z=v.z1}return}
  if(a.rope){this.ropeStep(a,dt);return}
  if(a.act){this.actStep(a,dt);a.mvx=a.mvy=0}
  // walk
  const sp=this.speed(a,a.run),l=Math.hypot(a.mvx||0,a.mvy||0),k=l>1?1/l:1,tx=(a.mvx||0)*k*sp,ty=(a.mvy||0)*k*sp,ac=1-Math.exp(-dt*(l>.05?13:17));a.vx+=(tx-a.vx)*ac;a.vy+=(ty-a.vy)*ac;
  const h=a.st===2||a.down?.5:BODY[Math.round(Math.min(1,a.stv))].h,r=.25,go=(x,y)=>{const g=H.gz(x,y,a.z);if(H.hitBox(x,y,a.z,r,h)&&!H.hitBox(a.x,a.y,a.z,r-.02,h))return false;if(g>a.z+.5)return false;for(const b of this.ag)if(b.s!==a.s&&b.hp>0&&!b.down&&Math.abs(b.z-a.z)<1.2){const d=Math.hypot(b.x-x,b.y-y);if(d<.42&&d<Math.hypot(b.x-a.x,b.y-a.y))return false}a.x=x;a.y=y;return true};
  const x0=a.x,y0=a.y;if(Math.abs(a.vx)+Math.abs(a.vy)>.01){const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt;if(!go(nx,ny)){const A=go(nx,a.y),B=go(a.x,ny);if(!A)a.vx*=.3;if(!B)a.vy*=.3}}
  a.mvd=Math.hypot(a.x-x0,a.y-y0);
  // friends make room for each other instead of blocking the door
  for(const b of this.ag)if(b!==a&&b.s===a.s&&b.hp>0&&!b.down&&!b.rope&&!b.vlt&&Math.abs(b.z-a.z)<1){const X=a.x-b.x,Y=a.y-b.y,d=Math.hypot(X,Y);if(d<.5){const u=(.5-d)*(a.human?.5:2.4)*dt,c=d>.01?X/d:Math.cos(a.id),q=d>.01?Y/d:Math.sin(a.id);if(!H.hitBox(a.x+c*u,a.y+q*u,a.z,r,h))a.x+=c*u,a.y+=q*u}}
  // pushed out of whatever grew over him
  const g=H.gz(a.x,a.y,a.z);if(a.z>g+.02){a.vz-=16*dt;a.z=Math.max(g,a.z+a.vz*dt);if(a.z<=g+.001&&a.vz<-9.5){this.hurt(a,(-a.vz-9)*14,a,1,"fall",0)}if(a.z<=g){if(a.vz<-4)this.noise(a,11,"step");a.vz=0}}else{a.z=g>a.z?Math.min(g,a.z+dt*4.5):g;a.vz=0}
  const v=a.mvd/dt;a.step+=v*dt;if(v>.6&&(a.sf=(a.sf||0)+v*dt)>1.5){a.sf=0;const q=a.st||a.slow?0:a.run?12:7.5;this.emit("step",{a,q:a.st||a.slow?.25:a.run?1:.6});if(q)this.noise(a,q,"step")}};
 // ---------- ropes on the outside wall. d: which way the wall is (0 east, 1 west, 2 south, 3 north)
 const DX=[1,-1,0,0],DY=[0,0,1,-1];
 P.ropeSpot=function(a){if(a.s||a.rope)return null;const H=this.H,l=this.lvl(a.z),x=a.x|0,y=a.y|0;
  if(l>H.G&&l===H.topAt(x,y)){// from the roof over the edge
   for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(H.room(H.G,X,Y)==="."&&H.stand(H.G,X,Y)&&Math.abs(d<2?a.x-(x+.5+DX[d]*.5):a.y-(y+.5+DY[d]*.5))<.6)return{d:d^1,x:d<2?(d?x-.42:x+1.42):a.x,y:d<2?a.y:(d===2?y+1.42:y-.42),z:l*SH-1.7}}return null}
  if(l!==H.G||a.z>H.G*SH+.3||H.room(H.G,x,y)!==".")return null;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(H.room(H.G,X,Y)!=="."&&Math.abs(d<2?a.x-(x+.5+DX[d]*.5):a.y-(y+.5+DY[d]*.5))<.75)return{d,x:d<2?(d?x+.42:x+.58):a.x,y:d<2?a.y:(d===3?y+.42:y+.58),z:a.z+.3}}return null};
 P.ropeOn=function(a){const H=this.H,r=this.ropeSpot(a);if(!r||a.act||a.down)return false;a.rope={d:r.d,vz:0};a.st=0;const up=a.z>(H.G+1)*SH-1;a.x=r.x;a.y=r.y;a.z=r.z;a.vx=a.vy=a.vz=0;this.emit("rope",{a});this.noise(a,9,"rope");if(up)a.px=a.x,a.py=a.y,a.pz=a.z;return true};
 // the window or hole in front of someone on a rope
 P.ropeWin=function(a){const H=this.H,d=a.rope.d,l=clamp(Math.floor((a.z+1.1)/SH),0,H.F-1),e=H.edgeAt(l,a.x|0,a.y|0,d),p=H.pass(e);if(!p.k||Math.abs(a.z-l*SH)>1.35)return null;return{e,l,p,X:(a.x|0)+DX[d],Y:(a.y|0)+DY[d]}};
 P.ropeIn=function(a){const w=this.ropeWin(a);if(!w||!this.H.stand(w.l,w.X,w.Y))return false;if(w.p.brk){this.emit("chip",{bits:this.H.unboard(w.e),m:M_BOARD,x:a.x,y:a.y,z:a.z+1});this.noise(a,18,"break")}this.vaultTo(a,w.X+.5,w.Y+.5,w.l*SH,.55,.35);a.rope=null;return true};
 P.vaultTo=function(a,x,y,z,T,h){a.vlt={x0:a.x,y0:a.y,z0:a.z,x1:x,y1:y,z1:z,t:0,T,h};a.st=0;this.emit("vault",{a});this.noise(a,9,"step")};
 P.ropeStep=function(a,dt){const H=this.H,R=a.rope,d=R.d,u=a.ropeU||0,s=a.ropeS||0;a.stv=0;const nz=a.z+clamp(u,-1,1)*(u<0?3.4:2.1)*dt,tl=H.topAt((a.x|0)+DX[d],(a.y|0)+DY[d]),top=tl*SH-1.2;if(nz>top){const X=(a.x|0)+DX[d],Y=(a.y|0)+DY[d];if(H.stand(tl,X,Y)){a.rope=null;this.vaultTo(a,X+.5,Y+.5,tl*SH,.7,.3);return}}a.z=clamp(nz,H.G*SH,top);if(a.z<=H.G*SH+.02&&u<0){a.rope=null;a.z=H.G*SH;return}
  // sideways along the wall, as long as there is a wall
  if(s){const sx=d<2?0:s,sy=d<2?s:0,nx=a.x+sx*1.7*dt,ny=a.y+sy*1.7*dt,X=Math.floor(nx),Y=Math.floor(ny);if(H.room(H.G,X,Y)==="."&&H.room(H.G,X+DX[d],Y+DY[d])!=="."&&!H.hitBox(nx,ny,a.z,.2,1.5,.4)){a.x=nx;a.y=ny}}a.vx=a.vy=a.vz=0;a.step+=(Math.abs(u)+Math.abs(s))*dt*2};
 // ---------- vaulting a sill or a low hole in front
 P.vaultSpot=function(a){if(a.rope||a.vlt||a.st===2||a.down)return null;const H=this.H,l=this.lvl(a.z),c=Math.cos(a.yaw),s=Math.sin(a.yaw),d=Math.abs(c)>Math.abs(s)?(c>0?0:1):(s>0?2:3),x=a.x|0,y=a.y|0;if(Math.abs(a.z-l*SH)>.3||H.stair[H.cid(l,x,y)]>=0)return null;if(Math.abs(d<2?a.x-(x+.5+DX[d]*.5):a.y-(y+.5+DY[d]*.5))>.72)return null;const e=H.edgeAt(l,x,y,d),p=H.pass(e),X=x+DX[d],Y=y+DY[d];if(p.k!=="v"||p.brk)return null;const z=H.stand(l,X,Y)?l*SH:l>0?H.gz(X+.5,Y+.5,l*SH-.6):null;if(z==null||X<1||Y<1||H.hitBox(X+.5,Y+.5,z,.24,1.6))return null;return{e,X,Y,z}};
 P.vault=function(a){const v=this.vaultSpot(a);if(!v)return false;this.vaultTo(a,v.X+.5,v.Y+.5,v.z,v.z<a.z-1?.8:.62,.75);return true};
 // ---------- jobs that take a while
 P.begin=function(a,k,o={}){if(a.act||a.hp<=0||a.down||a.vlt||a.rope)return false;a.act=Object.assign({k,t:0,T:ACTT[k]*(k==="revive"&&a.human?1:1)},o);a.rel=0;a.vx=a.vy=0;this.emit("act",{a,k});if(k==="plant"||k==="defuse")this.noise(a,12,k);return true};
 P.stop=function(a){if(a.act){a.act=null;this.emit("stop",{a})}};
 P.actStep=function(a,dt){const q=a.act,H=this.H;q.t+=dt;if((q.n=(q.n||0)-dt)<=0){q.n=.55;this.emit("work",{a,k:q.k})}
  if(q.k==="revive"&&(!q.b.down||q.b.hp<=0||Math.hypot(q.b.x-a.x,q.b.y-a.y)>1.7))return this.stop(a);if(q.k==="revive")q.b.bleed=Math.max(q.b.bleed,2);if(q.k==="defuse"&&this.bomb.st!=="planted")return this.stop(a);if(q.t<q.T)return;a.act=null;const st=this.stats[a.t][a.i];
  if(q.k==="reinf"){if(q.h){if(q.h.st===0&&a.rf>0){a.rf--;H.reinfHatch(q.h)}}else if(a.rf>0&&H.canReinf(q.e)){a.rf--;H.reinf(q.e);// a pair of sections at a time
     const[l,x,y,h]=H.epos(q.e);for(const d of[1,-1]){const e2=h?H.eh(l,x+d,y):H.ev(l,x,y+d);if(H.canReinf(e2)){H.reinf(e2);break}}}}
  else if(q.k==="board"){if(H.canBoard(q.e)){H.board(q.e);const b=this.H.E[q.e],m=this.H.meta.get(q.e);if(m.k==="door")for(let i=0;i<16;i++)b[i]=0;H.mark("e"+q.e)}}
  else if(q.k==="unboard"){this.emit("chip",{bits:H.unboard(q.e),m:M_BOARD,x:a.x,y:a.y,z:a.z+1});this.noise(a,16,"break")}
  else if(q.k==="plant"){const b=this.bomb;b.st="planted";b.by=null;b.x=a.x+Math.cos(a.yaw)*.45;b.y=a.y+Math.sin(a.yaw)*.45;b.z=a.z;b.t=45;st.pl++;this.emit("planted",{a});for(const d of this.ag)if(d.s===1&&d.hp>0)d.hear={x:b.x,y:b.y,z:b.z,t:this.time,d:0,k:"plant",a}}
  else if(q.k==="defuse"){st.df++;this.bomb.st="off";this.emit("defused",{a});this.finish(1,"disabled")}
  else if(q.k==="revive"){const b=q.b;b.down=0;b.hp=50;b.st=0;b.byaw=null;b.dmgBy={};st.rv++;this.emit("revived",{a,b})}
  else if(a.gad>0||q.k==="unboard"){a.gad--;const p=q.p;if(q.k==="burn"){this.add({k:"burn",s:a.s,by:a,x:p.x,y:p.y,z:p.z,e:p.e,h:p.h,nx:p.nx,ny:p.ny,t:4.5});this.emit("burn",p)}
   else if(q.k==="charge")this.add({k:"charge",s:a.s,by:a,x:p.x,y:p.y,z:p.z,e:p.e,c:p.c,h:p.h,nx:p.nx,ny:p.ny,hp:1});
   else if(q.k==="trap")this.add({k:"trap",s:a.s,by:a,x:p.x,y:p.y,z:p.z,e:p.e,hz:p.hz,hp:1,nx:p.nx,ny:p.ny});
   else if(q.k==="ocam")this.add({k:"cam",own:1,s:a.s,by:a,x:p.x,y:p.y,z:p.z,yaw:Math.atan2(p.ny,p.nx),yaw0:Math.atan2(p.ny,p.nx),pit:-.1,hp:1});
   else if(/jam|heal|mitt/.test(q.k))this.add({k:q.k,s:a.s,by:a,x:p.x,y:p.y,z:p.z,n:3});else if(q.k==="cover"||q.k==="shield")this.putCover(a,p,q.k);
   else if(q.k==="pulse")this.pulse(a);
   else if(q.k==="slot"){const A=H.E[p.e];for(let r=9;r<12;r++)for(let c=1;c<7;c++)A[r*8+c]=0;H.meta.get(p.e).slot=1;H.mark("e"+p.e)}}};
 // ---------- what is in front of him: the wall section, floor or hatch he is looking at
 P.aimAt=function(a,max=1.7){const e=this.eye(a),c=Math.cos(a.pit);return this.H.ray(e[0],e[1],e[2],Math.cos(a.yaw)*c,Math.sin(a.yaw)*c,Math.sin(a.pit),max)};
 P.spotOn=function(a,h){const e=this.eye(a),c=Math.cos(a.pit),x=e[0]+Math.cos(a.yaw)*c*h.d,y=e[1]+Math.sin(a.yaw)*c*h.d,z=e[2]+Math.sin(a.pit)*h.d;if(h.k==="wall"){const n=h.vx?[a.x>x?1:-1,0]:[0,a.y>y?1:-1];return{x:x+n[0]*.09,y:y+n[1]*.09,z,e:h.e,nx:n[0],ny:n[1]}}return{x,y,z:z+.03,c:h.c,nx:0,ny:0,h:h.k==="slab"?this.H.hatch.find(q=>q.c.includes(h.c)):null}};
 // everything he could do right now, best first: [key, words, function]
 P.options=function(a){const o=[],H=this.H,b=this.bomb,live=this.phase==="live";if(a.down||a.hp<=0||a.vlt)return o;if(a.rope){const w=this.ropeWin(a);if(w)o.push(["jump",w.p.brk?"Break in":"Climb in",()=>this.ropeIn(a)]);return o}
  for(const q of this.ag)if(q.s===a.s&&q.down&&q!==a&&Math.hypot(q.x-a.x,q.y-a.y)<1.5&&Math.abs(q.z-a.z)<1)o.push(["use","Revive "+q.name,()=>this.begin(a,"revive",{b:q})]);
  if(live&&a.s&&b.st==="planted"&&Math.hypot(b.x-a.x,b.y-a.y)<1.5&&Math.abs(b.z-a.z)<1)o.push(["use","Disable the defuser",()=>this.begin(a,"defuse")]);
  if(live&&!a.s&&b.by===a&&this.inSite(a.x,a.y,a.z))o.push(["use","Plant the defuser",()=>this.begin(a,"plant")]);
  const h=this.aimAt(a);if(h.k==="wall"){const m=H.meta.get(h.e);if(m){if(a.s&&H.canBoard(h.e))o.push(["use","Board up",()=>this.begin(a,"board",{e:h.e})]);if(h.m===M_BOARD||h.m===M_ARM||m.bd&&!H.canBoard(h.e))o.push(["use","Break the boards",()=>this.begin(a,"unboard",{e:h.e})]);if(a.s&&a.rf>0&&H.canReinf(h.e))o.push(["use","Reinforce ("+a.rf+")",()=>this.begin(a,"reinf",{e:h.e})])}}
  if(a.s&&!o.length){const e=this.gapAt(a);if(e>=0&&H.canBoard(e))o.push(["use","Board up",()=>this.begin(a,"board",{e})]);const q=H.hatch.find(q=>!q.st&&q.l===this.lvl(a.z)&&Math.hypot(q.x-a.x,q.y-a.y)<1.5&&a.pit<-.5);if(q&&a.rf>0)o.push(["use","Reinforce the hatch ("+a.rf+")",()=>this.begin(a,"reinf",{h:q})])}
  if(a.op==="bulwark"){if(a.shd&&this.floorSpot(a,1))o.push(["use","Plant the shield",()=>this.begin(a,"shield",{p:this.floorSpot(a,1)})]);else{const q=this.pickShield(a);if(q)o.push(["use","Pick up the shield",()=>{q.ps.forEach(p=>H.delProp(p));this.del(q);a.gad=1}])}}
  if(this.vaultSpot(a))o.push(["jump","Climb over",()=>this.vault(a)]);else if(this.ropeSpot(a))o.push(["jump",this.lvl(a.z)?"Rope down":"Rope up",()=>this.ropeOn(a)]);
  return o};
 // the open door or window he is facing
 P.gapAt=function(a){const H=this.H,l=this.lvl(a.z),x=a.x|0,y=a.y|0,c=Math.cos(a.yaw),s=Math.sin(a.yaw),d=Math.abs(c)>Math.abs(s)?(c>0?0:1):(s>0?2:3);let X=x,Y=y;for(let i=0;i<2;i++){const e=H.edgeAt(l,X,Y,d),m=H.meta.get(e);if(m&&(m.k==="door"||m.k==="win")){const D=Math.abs(d<2?a.x-(X+.5+DX[d]*.5):a.y-(Y+.5+DY[d]*.5));return D<1.5?e:-1}X+=DX[d];Y+=DY[d]}return-1};
 P.gadSpot=function(a){if(a.gad<=0||a.down||a.rope||a.vlt)return null;const k=a.O.gad,H=this.H;if(k==="armor"){const e=this.gapAt(a);if(e<0||!H.canBoard(e))return null;const[l,x,y,h]=H.epos(e);return{e,x:h?x+.5:x,y:h?y:y+.5,z:l*SH+1,nx:0,ny:0}}if(k==="trap"){const e=this.gapAt(a);if(e<0||this.ob.some(q=>q.k==="trap"&&q.e===e))return null;const[l,x,y,h]=H.epos(e),win=H.meta.get(e).k==="win";return{e,hz:h,x:h?x+.5:x,y:h?y:y+.5,z:l*SH+(win?1.15:.3),nx:h?0:Math.sign(a.x-x),ny:h?Math.sign(a.y-y):0}}
  if(/magp|pulse|hook|dart|fire|ghost|scan|shell|decoy|gas/.test(k))return null;if(/jam|heal|mitt|cover|shield|wire/.test(k))return this.floorSpot(a,k==="cover"||k==="shield");const h=this.aimAt(a,k==="ocam"?2.4:1.8);if(k==="ocam")return h.k==="wall"&&h.m!==M_GLASS&&h.m!==M_BOARD?this.spotOn(a,h):null;
  if(k==="slot"){if(h.k!=="wall")return null;const m=H.meta.get(h.e);return m&&m.k==="wall"&&!m.out&&!m.slot?this.spotOn(a,h):null}
  if(h.k==="wall"){const m=H.meta.get(h.e);if(!m||m.k!=="wall"&&h.m!==M_STEEL||h.m===M_HARD||k==="charge"&&h.m===M_STEEL)return null;return this.spotOn(a,h)}
  if(h.k==="slab"&&h.c!=null){const p=this.spotOn(a,h);if(k==="charge"&&h.m!==M_STEEL||k==="burn"&&h.m===M_STEEL)return p}return null};
 P.useGad=function(a){const k=a.O.gad;if(a.act||a.down)return false;if(k==="shield"){if(a.shd){a.shd=0;return true}if(a.gad>0){a.shd=1;this.swap(a,a.sec);return true}return false}if(a.gad<=0&&k!=="charge")return false;if(k==="pulse"||k==="scan")return this.begin(a,k,{p:{}});if(k==="shell"||k==="gas"){if(a.rope||a.vlt||a.shd||this.phase!=="live"&&!a.s)return false;a.gad--;this.throwN(a,k);return true}if(k==="decoy")return this.sendDecoy(a);if(k==="hook")return this.hook(a);if(k==="dart")return this.dart(a);if(k==="fire"){if(a.rope||a.vlt)return false;a.gad--;this.throwN(a,"fire");return true}if(k==="ghost"){if(a.gh>this.time)return false;a.gad--;a.gh=this.time+12;this.emit("ghost",{a});return true}if(k==="charge"){const p=this.gadSpot(a);if(p)return this.begin(a,"charge",{p});return this.setOff(a)}const p=this.gadSpot(a);return p?this.begin(a,k,{p}):false};
 P.setOff=function(a){const l=this.ob.filter(q=>q.k==="charge"&&q.by===a);l.forEach((q,i)=>q.go=.12+i*.1);if(l.length)this.emit("click",{a});return l.length>0};
 // ---------- devices
 P.stepOb=function(dt){const H=this.H;this.burnStep(dt);for(const q of this.ob.slice()){
   if(q.off>this.time&&q.s)continue;if(q.k==="burn"){if(this.jammed(q)){q.jm=1;continue}q.jm=0;q.t-=dt;if((q.n=(q.n||0)-dt)<=0){q.n=.12;this.emit("sizzle",{q});}if(q.t<=0){this.del(q);const bits=[];if(q.h)H.popHatch(q.h.c[0],bits);else H.door(q.e,5,this.R).forEach(b=>bits.push(b));if(q.e!=null){const m=H.meta.get(q.e);if(m)m.rf=0}this.emit("boom",{x:q.x,y:q.y,z:q.z,r:1.8,bits,k:"burn"});this.holeMade(q.x,q.y,q.z,1);this.noise(q.by,40,"boom",q.x,q.y,q.z);this.shove(q)}}
   else if(q.k==="charge"&&q.go!=null){if(this.jammed(q)){q.go=null;this.emit("jammed",{q});continue}q.go-=dt;if(q.go<=0){this.del(q);const bits=q.e!=null?H.door(q.e,3,this.R):H.dig(q.x,q.y,q.z,q.h?1:.95,3,.2,this.R);if(q.e==null&&!q.h&&q.c!=null){const f=H.S[q.c];if(f&&TOUGH[f[27]||1]<=3){for(let i=0;i<64;i++)if(f[i]&&TOUGH[f[i]]<=3)f[i]=0;H.mark("s"+q.c)}}this.emit("boom",{x:q.x,y:q.y,z:q.z,r:2.2,bits,k:"charge"});this.holeMade(q.x,q.y,q.z,1);this.noise(q.by,40,"boom",q.x,q.y,q.z);this.shove(q)}}
   else if(q.k==="trap"){for(const a of this.ag){if(a.s===q.s||a.hp<=0||a.z>q.z+1.2||a.z<q.z-1.6)continue;const dn=q.hz?Math.abs(a.y-q.y):Math.abs(a.x-q.x),du=q.hz?Math.abs(a.x-q.x):Math.abs(a.y-q.y);if(dn<.3&&du<.6){if(a.st===2&&q.z%SH>1)continue;this.del(q);this.boom(q.x,q.y,q.z,2.6,a.human?62*this.lv(q.by).soft:62,q.by,1,{k:"trap",dig:0});this.stats[q.by.t][q.by.i].tr=(this.stats[q.by.t][q.by.i].tr||0)+1;break}}}
   else if(q.k==="heal"){for(const b of this.ag)if(b.s===q.s&&b.hp>0&&Math.hypot(b.x-q.x,b.y-q.y)<2.7&&Math.abs(b.z-q.z)<1.5){b.healT=this.time+.2;if(!b.down&&b.hp<100)b.hp=Math.min(100,b.hp+7*dt)}}
   else if(q.k==="drone"){if(this.ob.some(j=>j.k==="jam"&&!this.offline(j)&&Math.hypot(j.x-q.x,j.y-q.y,j.z-q.z)<3.6)){this.breakOb(q,null,"jam");continue}this.stepDrone(q,dt)}else if(q.k==="cam"&&!this.ag.some(a=>a.camv===q))q.yaw=q.yaw0+Math.sin(this.time*.5+q.id)*.45}
  // the defuser on the floor is picked up by walking over it
  const b=this.bomb;if(b.st==="drop")for(const a of this.ag)if(!a.s&&a.hp>0&&!a.down&&Math.hypot(a.x-b.x,a.y-b.y)<.8&&Math.abs(a.z-b.z)<1){b.st="held";b.by=a;this.emit("bombup",{a});break}};
 // whoever stands right behind a wall that blows gets hurt
 P.shove=function(q){for(const b of this.ag){if(b.hp<=0||b.s===q.s)continue;const d=Math.hypot(b.x-q.x,b.y-q.y),z=b.z+.9-q.z;if(d<1.9&&Math.abs(z)<2.2)this.hurt(b,90*(1-d/2.6),q.by,1,"boom",0),b.fl=Math.max(b.fl,.7)}};
 // ---------- the newer gadgets
 P.jammed=function(q){return this.ob.some(j=>j.k==="jam"&&!this.offline(j)&&Math.hypot(j.x-q.x,j.y-q.y,j.z-q.z)<4)};
 P.pulse=function(a){let n=0;for(const q of this.ob)if(q.s!==a.s&&!q.ps&&Math.hypot(q.x-a.x,q.y-a.y,(q.z-a.z-1)*1)<7){q.off=this.time+12;n++}for(const b of this.ag)if(b.s!==a.s){if(b.gh>this.time&&Math.hypot(b.x-a.x,b.y-a.y)<7)b.gh=0;if(b.camv&&b.camv.off>this.time)b.camv=null}this.emit("pulse",{x:a.x,y:a.y,z:a.z+1,n,a})};
 // on the floor in front of him. Covers go into the middle of a free cell
 P.floorSpot=function(a,big){const H=this.H,l=this.lvl(a.z),c=Math.cos(a.yaw),s=Math.sin(a.yaw);if(big){const d=Math.abs(c)>Math.abs(s)?(c>0?0:1):(s>0?2:3),x=(a.x|0)+DX[d],y=(a.y|0)+DY[d],e=H.edgeAt(l,a.x|0,a.y|0,d);if(H.E[e]||!H.stand(l,x,y)||H.stair[H.cid(l,x,y)]>=0||Math.abs(a.z-l*SH)>.3)return null;if(this.ag.some(b=>b!==a&&b.hp>0&&(b.x|0)===x&&(b.y|0)===y&&Math.abs(b.z-a.z)<1.5))return null;return{x:x+.5,y:y+.5,z:l*SH,d,nx:0,ny:0,l}}
  const e=this.eye(a),r=H.ray(a.x,a.y,a.z+.3,c,s,0,.95),D=Math.max(.3,Math.min(.8,r.d-.22)),x=a.x+c*D,y=a.y+s*D,z=H.gz(x,y,a.z);void e;if(Math.abs(z-a.z)>.5)return null;return{x,y,z,nx:0,ny:0}};
 P.putCover=function(a,p,k){const H=this.H,v=p.d<2,T=k==="cover"?.13:.07,W=k==="cover"?.62:.5,mk=(z0,z1)=>H.addProp({l:p.l,k:k==="cover"?"hcover":"fshield",x0:p.x-(v?T:W),y0:p.y-(v?W:T),x1:p.x+(v?T:W),y1:p.y+(v?W:T),z0:p.z+z0,z1:p.z+z1,o:{},live:1}),ps=k==="cover"?[mk(0,1.05),mk(1.27,1.62)]:[mk(0,1.3)];this.add({k:"cover",s:a.s,by:a,x:p.x,y:p.y,z:p.z+.6,ps,sh:k==="shield"?1:0});a.shd=0;this.emit("cover",{a})};
 P.pickShield=function(a){const q=this.ob.find(q=>q.k==="cover"&&q.sh&&q.by===a&&Math.hypot(q.x-a.x,q.y-a.y)<1.6&&Math.abs(q.z-a.z)<1.5);return q||null};
 P.hookSpot=function(a){if(a.s||a.gad<=0||a.rope||a.vlt)return null;const H=this.H,e=this.eye(a),c=Math.cos(a.pit),dx=Math.cos(a.yaw)*c,dy=Math.sin(a.yaw)*c,dz=Math.sin(a.pit);let o=0,h;for(let i=0;i<3;i++){h=H.ray(e[0]+dx*o,e[1]+dy*o,e[2]+dz*o,dx,dy,dz,16-o);if(h.k==="wall"&&h.m===M_GLASS){break}break}const l0=this.lvl(a.z),out=H.room(l0,a.x|0,a.y|0)===".";
  if(out&&l0===H.G&&h.k==="wall"){const[l,x,y,hz]=H.epos(h.e),m=H.meta.get(h.e);if(!m||!m.out||a.z>H.G*SH+1)return null;const ix=hz?x:H.room(l,x,y)==="."?x-1:x,iy=hz?(H.room(l,x,y)==="."?y-1:y):y,p=H.pass(h.e);if(p.k&&l>H.G&&H.stand(l,ix,iy))return{x:ix+.5,y:iy+.5,z:l*SH,e:h.e,t:"Grapple to the window"};const tl=H.topAt(ix,iy);if(H.stand(tl,ix,iy))return{x:ix+.5,y:iy+.5,z:tl*SH,t:"Grapple to the roof"};return null}
  // through an open hatch overhead
  if(dz>.45){for(const q of H.hatch){if(q.st!==2||q.l!==l0+1||Math.hypot(q.x-a.x,q.y-a.y)>3)continue;for(const[i,j]of[[1.5,.5],[-1.5,.5],[.5,1.5],[.5,-1.5],[-1.5,-.5],[1.5,-.5]]){const X=Math.floor(q.x+i),Y=Math.floor(q.y+j);if(H.stand(q.l,X,Y)&&!q.c.includes(H.cid(q.l,X,Y)))return{x:X+.5,y:Y+.5,z:q.l*SH,t:"Grapple through the hatch"}}}}return null};
 P.hook=function(a){const p=this.hookSpot(a);if(!p)return false;a.gad--;if(p.e!=null&&H_brk(this,p.e))this.emit("chip",{bits:this.H.unboard(p.e),m:M_BOARD,x:p.x,y:p.y,z:p.z+1});const d=Math.hypot(p.x-a.x,p.y-a.y,p.z-a.z);this.vaultTo(a,p.x,p.y,p.z,.35+d/13,.5);a.hk=[p.x,p.y,p.z+1.8,this.time+.35+d/13];this.emit("hook",{a});this.noise(a,15,"rope");return true};
 const H_brk=(M,e)=>M.H.pass(e).brk;
 // who the dart would reach
 P.dartAt=function(a){if(a.gad<=0)return null;if(a.pit<-.95)return a.hp<100&&!a.down?a:null;const e=this.eye(a);let b=null,bd=.16;for(const q of this.ag){if(q.s!==a.s||q===a||q.hp<=0||!q.down&&q.hp>=100)continue;const p=this.parts(q)[1],dx=(p[0]+p[3])/2-e[0],dy=(p[1]+p[4])/2-e[1],dz=(p[2]+p[5])/2-e[2],d=Math.hypot(dx,dy,dz);if(d>16)continue;const A=Math.hypot(angDiff(a.yaw,Math.atan2(dy,dx)),Math.atan2(dz,Math.hypot(dx,dy))-a.pit)-.35/Math.max(1,d);if(A<bd&&this.H.los(e[0],e[1],e[2],e[0]+dx,e[1]+dy,e[2]+dz)){bd=A;b=q}}return b};
 P.dart=function(a){const b=this.dartAt(a);if(!b||a.cd>0)return false;a.gad--;a.cd=.9;this.heal1(a,b);return true};
 P.heal1=function(a,b){if(b.down){b.down=0;b.hp=45;b.st=0;b.byaw=null;b.dmgBy={};this.stats[a.t][a.i].rv++;this.emit("revived",{a,b})}else b.hp=Math.min(100,b.hp+45);this.emit("dart",{a,b})};
 P.burnStep=function(dt){for(const f of this.fx)if(f.k==="fire"&&f.r>.5)for(const b of this.ag){if(b.hp<=0||Math.abs(b.z-f.z)>1)continue;const X=b.x-f.x,Y=b.y-f.y,u=clamp(X*f.dx+Y*f.dy,-f.L,f.L);if(Math.hypot(X-f.dx*u,Y-f.dy*u)<.75)this.hurt(b,26*dt*(b.human&&f.by!==b?this.lv(f.by).soft:1),f.by.s===b.s?b:f.by,0,"fire",0)}};
 // ---------- drones
 P.launch=function(a){if(a.dr<=0||a.s||a.down)return null;a.dr--;const e=this.eye(a),q=this.add({k:"drone",s:0,by:a,x:a.x+Math.cos(a.yaw)*.4,y:a.y+Math.sin(a.yaw)*.4,z:a.z+.1,vz:0,yaw:a.yaw,pit:0,hp:1,steal:a.op==="magpie"?1:0});if(this.H.hitBox(q.x,q.y,q.z,.1,.2,.03)){q.x=a.x;q.y=a.y}q.px=q.x;q.py=q.y;q.pz=q.z;a.lastDr=q;this.emit("launch",{a});return q};
 P.stepDrone=function(q,dt){const H=this.H,sp=3.6,vx=(q.mx||0)*sp,vy=(q.my||0)*sp;if(q.mx||q.my){const f=(x,y)=>{if(H.gz(x,y,q.z)>q.z+.36||H.hitBox(x,y,q.z,.11,.2,.04)&&!H.hitBox(q.x,q.y,q.z,.1,.2,.04))return false;q.x=x;q.y=y;return true};if(!f(q.x+vx*dt,q.y+vy*dt)){f(q.x+vx*dt,q.y);f(q.x,q.y+vy*dt)}if((q.nt=(q.nt||0)-dt)<0){q.nt=.4;this.noise({s:0},3.2,"drone",q.x,q.y,q.z)}}
  if(q.jump&&q.vz===0){q.vz=4.6;q.jump=0;this.emit("hop",{q})}const g=H.gz(q.x,q.y,q.z);if(q.z>g+.01||q.vz>0){q.vz-=13*dt;q.z=Math.max(g,q.z+q.vz*dt);if(q.vz>0&&H.roofed(q.x,q.y,q.z,.2))q.vz=0;if(q.z<=g)q.vz=0}else{q.z=g;q.vz=0}};
 P.canSteal=function(q){if(!q||!q.steal)return null;return this.ob.find(t=>t.s===1&&(t.k==="trap"||t.k==="cam"||t.k==="jam"||t.k==="mitt"||t.k==="heal")&&Math.hypot(t.x-q.x,t.y-q.y)<1.3&&Math.abs(t.z-q.z)<(t.k==="cam"?2.9:1.6))};
 P.steal=function(q){const t=this.canSteal(q);if(!t)return false;q.steal=0;this.del(t);this.emit("steal",{q,th:t});return true};
}
