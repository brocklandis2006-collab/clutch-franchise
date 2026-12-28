// ===== Bursts, and the gadgets of Beacon, Quarry, Vane, Thistle, Gale and Shutter =====
{const P=Siege.prototype,SH0=P.shoot,SA=P.stepAg,AS=P.actStep,SP=P.speed,SO=P.stepOb,BS=P.burnStep,BG=P.begin;
 // three rounds for one pull
 P.shoot=function(a){const w=WP[a.cur],r=SH0.call(this,a);if(r&&w.bst){a.bl=a.bl>0?a.bl-1:w.bst-1;if(!a.bl)a.cd=w.gap}return r};
 P.stepAg=function(a,dt){if(a.bl>0){const w=WP[a.cur];if(!w.bst||a.rel>0||a.act||a.down||a.mag[a.cur]<=0){a.bl=0;if(w.bst)a.cd=w.gap}else if(a.cd<=dt)this.shoot(a)}if(a.mk>this.time&&this.phase==="live"&&(this.tick+a.id)%6===0)this.spot(1-a.s,a,"scan");return SA.call(this,a,dt)};
 P.actStep=function(a,dt){const q=a.act;AS.call(this,a,dt);if(!q||a.act||q.t<q.T||a.hp<=0)return;const p=q.p||{};
  if(q.k==="scan"){let n=0;for(const b of this.ag)if(b.s!==a.s&&b.hp>0&&!(b.gh>this.time)&&Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)<10){b.mk=this.time+4;this.spot(a.s,b,"scan");n++}this.emit("pulse",{x:a.x,y:a.y,z:a.z+1,n,a,sc:1})}
  else if(q.k==="wire")this.add({k:"wire",s:a.s,by:a,x:p.x,y:p.y,z:p.z,nx:0,ny:0});
  else if(q.k==="armor"&&this.H.canBoard(p.e)){const H=this.H,m=H.meta.get(p.e),A=H.E[p.e],r=m.k==="door"?[0,17]:[7,18];for(let i=r[0]*8;i<r[1]*8;i++)if(!A[i]||A[i]===M_GLASS)A[i]=M_ARM;m.bd=1;H.mark("e"+p.e);this.emit("cover",{a})}};
 // pulling steel slats off a door takes its time, unless they are your own
 P.begin=function(a,k,o={}){const r=BG.call(this,a,k,o);if(r&&k==="unboard"&&this.H.E[o.e]&&this.H.E[o.e].includes(M_ARM))a.act.T=a.s?1.2:3.4;return r};
 // ---------- wire: slow, and heard
 P.inWire=function(a){if(a.s||a.rope||a.vlt)return null;for(const q of this.ob)if(q.k==="wire"&&Math.abs(q.z-a.z)<.6&&Math.hypot(q.x-a.x,q.y-a.y)<.95)return q;return null};
 P.speed=function(a,run){const v=SP.call(this,a,run);return a.wi>this.time?v*(run?.46:.55):v};
 P.stepOb=function(dt){SO.call(this,dt);if((this.tick||0)%3===0)for(const a of this.ag)if(!a.s&&a.hp>0&&!a.down){const q=this.inWire(a);if(q){a.wi=this.time+.15;if(Math.hypot(a.vx,a.vy)>.3&&!((a.wn||0)>this.time)){a.wn=this.time+.6;this.noise(a,13,"step");this.emit("rattle",{x:q.x,y:q.y,z:q.z})}}}
  for(const q of this.ob.slice())if(q.k==="decoy")this.stepDecoy(q,dt)};
 // ---------- gas: thick, green, and only bad for attackers
 P.burnStep=function(dt){BS.call(this,dt);for(const f of this.fx)if(f.k==="gas"&&f.r>.8)for(const b of this.ag)if(!b.s&&b.hp>0&&Math.abs(b.z-f.z)<1.6&&Math.hypot(b.x-f.x,b.y-f.y)<f.r)this.hurt(b,15*dt*(b.human?this.lv(f.by).soft:1),f.by,0,"gas",0)};
 // ---------- the shell: a doorway in anything soft, a small bang on the rest
 P.shellHit=function(n){const H=this.H,h=n.hit,by=n.by;let bits=[],ok=0;if(h&&h.k==="wall"&&!H.meta.get(h.e).rf&&h.m!==M_HARD&&h.m!==M_STEEL){bits=H.door(h.e,3,this.R);H.unboard(h.e).forEach(b=>bits.push(b));ok=1}else if(h&&h.k==="slab"&&h.c!=null)bits=H.dig(n.x,n.y,n.z,1,3,.2,this.R);this.emit("boom",{x:n.x,y:n.y,z:n.z,r:2,bits,k:"charge"});this.holeMade(n.x,n.y,n.z,1);this.noise(by,40,"boom",n.x,n.y,n.z);this.shove({x:n.x,y:n.y,z:n.z,s:by.s,by});for(const e of this.nearEdges(n.x,n.y,n.z,1.2))H.unboard(e);for(const q of this.ob.slice())if(q.s!==by.s&&(q.hp!=null||q.ps)&&Math.hypot(q.x-n.x,q.y-n.y,q.z-n.z)<1.5)this.breakOb(q,by,"boom");return ok};
 // ---------- a copy of himself that runs ahead
 P.sendDecoy=function(a){if(a.gad<=0||a.rope||a.vlt||a.act||this.phase!=="live")return false;a.gad--;const c=Math.cos(a.yaw),s=Math.sin(a.yaw);this.add({k:"decoy",s:a.s,by:a,x:a.x+c*.3,y:a.y+s*.3,z:a.z+1.1,zf:a.z,yaw:a.yaw,t:9,step:0,mvd:1,nx:0,ny:0});this.emit("decoy",{a});return true};
 P.stepDecoy=function(q,dt){const H=this.H;q.t-=dt;if(q.t<=0){this.del(q);return}q.px=q.x;q.py=q.y;q.pz=q.zf;const c=Math.cos(q.yaw),s=Math.sin(q.yaw),go=(x,y)=>{if(H.gz(x,y,q.zf)>q.zf+.5||H.hitBox(x,y,q.zf,.25,1.7))return false;q.x=x;q.y=y;return true};const v=3.4*dt,x0=q.x,y0=q.y;if(!go(q.x+c*v,q.y+s*v))go(q.x+c*v,q.y)||go(q.x,q.y+s*v);q.mvd=Math.hypot(q.x-x0,q.y-y0)/dt;q.step+=q.mvd*dt;const g=H.gz(q.x,q.y,q.zf);q.zf=q.zf>g+.05?Math.max(g,q.zf-5*dt):g;q.z=q.zf+1.1;
  if(q.mvd>1&&(q.sf=(q.sf||0)-dt)<0){q.sf=.5;for(const b of this.ag)if(b.s!==q.s&&b.hp>0&&!b.human&&Math.hypot(b.x-q.x,b.y-q.y)<9&&!(b.hear&&this.time-b.hear.t<.4))b.hear={x:q.x,y:q.y,z:q.zf,t:this.time,d:Math.hypot(b.x-q.x,b.y-q.y),k:"step",a:q.by}}};
 // shooting a decoy shows where you are
 const BO=P.breakOb;P.breakOb=function(q,by,w){if(!q.dead&&q.k==="decoy"&&by&&by.s!==q.s){by.mk=this.time+3;this.spot(q.s,by,"scan")}return BO.call(this,q,by,w)};
}
