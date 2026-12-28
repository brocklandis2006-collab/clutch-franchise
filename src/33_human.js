// ===== The person at the controls =====
{const P=Siege.prototype;
 // someone who is out still drives drones and turns cameras
 P.ghostStep=function(a){const x=a.mvx,y=a.mvy;this.humanStep(a,0);a.mvx=x;a.mvy=y};
 P.humanStep=function(a,dt){const I=a.inp,q=a.drv;a.mvx=a.mvy=0;
  if(q){if(q.dead){a.drv=null;return}q.yaw=I.yaw;q.pit=clamp(I.pit,-.9,.9);const c=Math.cos(I.yaw),s=Math.sin(I.yaw);q.mx=c*I.my-s*I.mx;q.my=s*I.my+c*I.mx;const l=Math.hypot(q.mx,q.my);if(l>1){q.mx/=l;q.my/=l}if(I.jump){q.jump=1;I.jump=0}if(I.useT){this.steal(q);I.useT=0}I.fireT=I.gad=I.nade=I.rel=I.sw=0;return}
  if(a.camv){if(a.camv.dead){a.camv=null;return}const k=a.camv;k.yaw=k.yaw0+clamp(angDiff(k.yaw0,I.yaw),-1.3,1.3);k.pit=clamp(I.pit,-1.1,.5);I.jump=I.useT=I.gad=I.nade=I.rel=I.sw=0;return}
  if(a.down){a.yaw=I.yaw;a.pit=I.pit;const c=Math.cos(I.yaw),s=Math.sin(I.yaw);a.mvx=c*I.my-s*I.mx;a.mvy=s*I.my+c*I.mx;return}
  a.yaw=I.yaw;a.pit=clamp(I.pit,-1.45,1.45);a.lean=a.rope?0:I.lean;a.slow=I.slow;a.wantAds=I.ads;if(!a.vlt&&!a.rope)a.st=I.st;
  const c=Math.cos(I.yaw),s=Math.sin(I.yaw);
  if(a.act){if(!I.use&&a.act.hold){this.stop(a)}else if(!a.act.hold&&(I.my||I.mx)&&a.act.t>.15&&a.act.k!=="unboard")this.stop(a);I.jump=I.useT=0;return}
  if(a.rope){a.ropeU=I.my;const d=a.rope.d;a.ropeS=(d===0?1:d===1?-1:d===2?-1:1)*I.mx;if(I.jump){if(!this.ropeIn(a)&&!I.my){}I.jump=0}if(I.st===1&&a.z<this.H.G*SH+1.2){a.rope=null;I.st=0}}
  else{a.mvx=c*I.my-s*I.mx;a.mvy=s*I.my+c*I.mx;a.run=!a.shd&&I.run&&I.my>.3&&!I.fire&&!I.ads?1:0;if(I.run&&I.my>.3&&I.st===1)I.st=0;
   if(I.jump){const o=this.options(a).find(o=>o[0]==="jump");if(o)o[2]();else if(I.st){I.st=0}else if(this.H.gz(a.x,a.y,a.z)>=a.z-.02){a.vz=3.6;a.z+=.03}I.jump=0}
   if(I.useT){const o=this.options(a).find(o=>o[0]==="use");if(o){o[2]();if(a.act)a.act.hold=1}I.useT=0}}
  if(I.rel){this.reload(a);I.rel=0}if(I.sw){if(a.shd)a.shd=0;this.swap(a,I.sw===1?a.prim:I.sw===2?a.sec:a.cur===a.prim?a.sec:a.prim);I.sw=0}
  if(I.nade){this.throwN(a,I.nade);I.nade=0}if(I.gad){this.useGad(a);I.gad=0}
  const w=WP[a.cur];if(I.fire&&(w.auto||!I.fired)){if(this.shoot(a)||a.mag[a.cur]<=0)I.fired=1}if(!I.fire)I.fired=0};
 // near misses count a little for thumbs and sticks: turn the view towards a body close to the crosshair
 P.assist=function(a,k){const e=this.eye(a);let b=null,bd=k;for(const q of this.ag){if(q.s===a.s||q.hp<=0||!a.vis[q.id])continue;const p=this.parts(q)[1],dx=(p[0]+p[3])/2-e[0],dy=(p[1]+p[4])/2-e[1],dz=(p[2]+p[5])/2+.15-e[2],d=Math.hypot(dx,dy),A=angDiff(a.yaw,Math.atan2(dy,dx)),B=Math.atan2(dz,d)-a.pit,m=Math.hypot(A,B);if(m<bd){bd=m;b={a:A,p:B,d,q}}}return b};
}
