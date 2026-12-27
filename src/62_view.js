// ===== Drawing a live match =====
// World units are tiles. Boxes and floors are a cached picture; everything that moves is placed at its exact spot, so motion stays smooth.
class View{
 constructor(cv){this.cv=cv;this.g=cv.getContext("2d");this.cam={x:32,y:20,z:16,vx:0,vy:0,vz:0};this.mode="auto";this.ins={l:0,r:0,t:0,b:0};this.fx=[];this.kick=new Float32Array(10);this.dir=new Array(10).fill("d");this.sel=new Set();this.shake=0;this.t=0;this.fog=-1;this.names=1;this.mask=mkCv(256,160);this.mg=this.mask.getContext("2d");this.fa=new Float32Array(10).fill(1);this.dim=0;this.preview=null;this.resize()}
 resize(){const r=this.cv.getBoundingClientRect(),q=CFGQ()==="light"?1:Math.min(window.devicePixelRatio||1,2);this.dpr=q;this.W=Math.max(50,r.width);this.H=Math.max(50,r.height);this.cv.width=Math.round(this.W*q);this.cv.height=Math.round(this.H*q)}
 set(M){this.M=M;this.pic=mapPic(M.map);this.N=M.N;this.fx.length=0;this.kits=M.teams.map((t,s)=>this.kit(s));picLv(this.pic,2);M.ag.forEach(a=>{person(a.p,this.kits[a.s],0);person(a.p,this.kits[a.s],1)});const c=this.fit();this.cam={x:c.x,y:c.y,z:c.z,vx:0,vy:0,vz:0};this.ppl=M.ag.map(a=>null);this.sel.clear()}
 kit(s){const o=this.M.o.teams,k=o[s].kit||{p:"#8a94a8",s:"#ffffff"};return k}
 area(){const i=this.ins;return{x:i.l,y:i.t,w:Math.max(80,this.W-i.l-i.r),h:Math.max(80,this.H-i.t-i.b)}}
 bounds(){if(this.bd&&this.bdM===this.M.map)return this.bd;let x0=99,y0=99,x1=0,y1=0;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(!this.N.g[y*MW+x]){x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1)}this.bdM=this.M.map;return this.bd={x0:x0-1,y0:y0-1,x1:x1+1,y1:y1+1}}
 fit(){const a=this.area(),b=this.bounds();return{x:(b.x0+b.x1)/2,y:(b.y0+b.y1)/2,z:Math.min(a.w/(b.x1-b.x0),a.h/(b.y1-b.y0))}}
 camera(dt){const f=this.fit(),c=this.cam,M=this.M;let tx=f.x,ty=f.y,tz=f.z;const live=M.phase==="live"||M.phase==="post";
  if(this.mode==="free"){tx=this.free.x;ty=this.free.y;tz=this.free.z}
  else if(this.mode==="auto"&&live){let x0=99,y0=99,x1=0,y1=0,n=0;const put=(x,y,p)=>{x0=Math.min(x0,x-p);x1=Math.max(x1,x+p);y0=Math.min(y0,y-p);y1=Math.max(y1,y+p);n++};for(const a of M.ag)if((a.hp>0||M.time-a.dead<1.5)&&(this.fog<0||a.s===this.fog||this.fa[a.id]>.3))put(a.x,a.y,3.2);const b=M.bomb;if(b.st==="planted"||b.st==="drop")put(b.x,b.y,3);
   if(n){const a=this.area(),z=clamp(Math.min(a.w/(x1-x0),a.h/(y1-y0)),f.z,Math.max(f.z*2.1,30));const k=clamp((z/f.z-1.12)*4,0,1);tz=lerp(f.z,z,k);tx=lerp(f.x,(x0+x1)/2,k);ty=lerp(f.y,(y0+y1)/2,k);const B=this.bounds(),hw=a.w/tz/2,hh=a.h/tz/2;tx=B.x1-B.x0<hw*2?f.x:clamp(tx,B.x0+hw,B.x1-hw);ty=B.y1-B.y0<hh*2?f.y:clamp(ty,B.y0+hh,B.y1-hh)}}
  const sp=this.mode==="free"?14:2.3,sm=(k,v,t)=>{const w=sp,x=c[k]-t,e=Math.exp(-w*dt),q=(c[v]+w*x)*dt;c[v]=(c[v]-w*q)*e;c[k]=t+(x+q)*e};sm("x","vx",tx);sm("y","vy",ty);sm("z","vz",tz);this.shake*=Math.exp(-dt*7)}
 toW(px,py){const a=this.area(),c=this.cam;return[(px-a.x-a.w/2)/c.z+c.x,(py-a.y-a.h/2)/c.z+c.y]}
 toS(x,y){const a=this.area(),c=this.cam;return[(x-c.x)*c.z+a.x+a.w/2,(y-c.y)*c.z+a.y+a.h/2]}
 // engine news -> sparks, flashes, sounds
 on(e){const M=this.M,F=this.fx;if(F.length>260)F.splice(0,80);switch(e.t){
  case"shot":{const a=e.a,vis=this.fog<0||a.s===this.fog||this.fa[a.id]>.25;this.kick[a.id]=1;F.push({k:"mz",a,t:0,T:.055,vis});F.push({k:"tr",x0:a.x+Math.cos(a.ang)*.8,y0:a.y+Math.sin(a.ang)*.8,x1:e.x,y1:e.y,t:0,T:WP[e.w].t==="sniper"?.3:.075,q:WP[e.w].sil,zp:e.w==="zap",sn:WP[e.w].t==="sniper"||e.w==="zap",T1:M.isT(a.s)});if(!e.h&&!e.dry)F.push({k:"sp",x:e.x,y:e.y,t:0,T:.25,s:Math.random()*9});if(e.h)F.push({k:"hit",x:e.x,y:e.y,t:0,T:.35,hd:e.hd,s:Math.random()*9});break}
  case"kill":F.push({k:"sk",x:e.x,y:e.y,t:0,T:1.6,c:e.a?this.kits[e.a.s].p:"#fff"});if(e.head)this.shake=Math.max(this.shake,2);break;
  case"fake":F.push({k:"sp",x:e.x,y:e.y,t:0,T:.3,s:Math.random()*9});break;
  case"pop":if(e.k==="flash")F.push({k:"fl",x:e.x,y:e.y,t:0,T:.45});else if(e.k==="he"){F.push({k:"boom",x:e.x,y:e.y,t:0,T:.5,r:3.4});this.shake=Math.max(this.shake,4)}break;
  case"boom":F.push({k:"boom",x:e.x,y:e.y,t:0,T:1.5,r:12});this.shake=16;break;
  case"planted":case"defused":F.push({k:"ring",x:e.a.x,y:e.a.y,t:0,T:.9,c:e.t==="planted"?"#ff8a2b":"#5fd0ff"});break}}
 draw(dt,al){const M=this.M,g=this.g,q=this.dpr,c=this.cam,A=this.area();this.t+=dt;this.camera(dt);const z=c.z*q,k=z/16;let ox=(A.x+A.w/2)*q-c.x*z,oy=(A.y+A.h/2)*q-c.y*z;if(this.shake>.2&&CFG.shake){ox+=Math.sin(this.t*71)*this.shake*q*.5;oy+=Math.cos(this.t*83)*this.shake*q*.5}
  const X=x=>x*z+ox,Y=y=>y*z+oy;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="low";g.fillStyle=TH[this.N.m.theme].v;g.fillRect(0,0,this.cv.width,this.cv.height);const L=k>1&&k<2.4?2:1,pic=picLv(this.pic,L);if(k>=2.4)g.imageSmoothingEnabled=false;
  // only the part on screen
  {const sx=Math.max(0,-ox/z),sy=Math.max(0,-oy/z),ex=Math.min(MW,(this.cv.width-ox)/z),ey=Math.min(MH,(this.cv.height-oy)/z),p=16*L;if(ex>sx&&ey>sy)g.drawImage(pic,sx*p,sy*p,(ex-sx)*p,(ey-sy)*p,X(sx),Y(sy),(ex-sx)*z,(ey-sy)*z)}g.imageSmoothingEnabled=true;
  const spr=(s,x,y,w=s.aw,h=s.ah)=>g.drawImage(s,x-w*k/2,y-h*k,w*k,h*k),R=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const live=M.phase==="live"||M.phase==="post",b=M.bomb||{},P=M.ag.map(a=>[lerp(a.px??a.x,a.x,al),lerp(a.py??a.y,a.y,al)]);
  // who can we see
  for(const a of M.ag){const v=this.fog<0||a.s===this.fog||M.teams[this.fog].ag.some(o=>o.hp>0&&o.vis[a.id])||M.phase!=="live"||a.hp<=0?1:0;this.fa[a.id]+=(v-this.fa[a.id])*(1-Math.exp(-dt*(v?16:5)))}
  if(this.names&&c.z<30&&c.z>9)this.labels(g,X,Y,q);
  if(this.fog>=0&&live)this.fogDraw(g,P,X,Y,z,dt);
  if(this.preview&&M.phase==="buy")this.prev(g,X,Y,q);
  if(live){
  // burning floor
  for(const f of M.fx)if(f.t==="fire"){const n=11;R("rgba(40,16,8,.35)",X(f.x-f.r*.8),Y(f.y-f.r*.6),f.r*1.6*z,f.r*1.2*z);for(let i=0;i<n;i++){const a=i*2.4,r=f.r*.95*Math.sqrt((i+.5)/n),s=miscSpr("flame"+((this.t*9+i)|0)%4);g.globalAlpha=clamp((f.T-f.age)*2,0,1);spr(s,X(f.x+Math.cos(a)*r),Y(f.y+Math.sin(a)*r*.8+.4))}g.globalAlpha=1}
  if(b.st==="drop"&&(this.fog<0||M.isT(this.fog))){spr(miscSpr("bomb"),X(b.x),Y(b.y)+3*k);if((this.t*3|0)%2)R("#ff5a4a",X(b.x)-q,Y(b.y)-11*k,2*q,2*q)}
  if(b.st==="planted"||b.st==="defused"){const bl=b.st==="planted"&&(this.t%(clamp(b.tl/M.bt,.12,1)))<.09;if(b.st==="planted"){const u=(this.t*1.1)%1;g.globalAlpha=(1-u)*.55;g.strokeStyle="#ff5a3a";g.lineWidth=2*q;g.beginPath();g.ellipse(X(b.x),Y(b.y),u*2.6*z,u*1.9*z,0,0,TAU);g.stroke();g.globalAlpha=1}spr(miscSpr("bomb"),X(b.x),Y(b.y)+4*k);if(bl){g.globalAlpha=.5;R("#ff5040",X(b.x)-5*k,Y(b.y)-9*k,10*k,10*k);g.globalAlpha=1}}
  // the fallen
  for(const a of M.ag)if(a.hp<=0){const S=person(a.p,this.kits[a.s],a.hel),u=clamp((M.time-a.dead)*5,0,1);g.globalAlpha=lerp(1,.5,u);const x=X(P[a.id][0]),y=Y(P[a.id][1]);R("rgba(10,14,28,.3)",x-11*k,y-2*k,22*k,5*k);g.save();if(a.id%2){g.translate(x,0);g.scale(-1,1);g.translate(-x,0)}if(u<1){g.translate(x,y);g.rotate((1-u)*-1.2);g.translate(-x,-y)}spr(S.x,x,y+4*k);g.restore();g.globalAlpha=1}
  // guns on the floor
  for(const o of M.drops){const A=gunArt(o.k),e=A.s*k;g.save();g.translate(X(o.x),Y(o.y));g.rotate(Math.round(o.an*2)/2);g.globalAlpha=.35;g.fillStyle="#080c1a";g.fillRect(-A.W*e/2,A.H*e*.1,A.W*e,A.H*e*.3);g.globalAlpha=.95;g.drawImage(gunSpr(o.k),-A.W*e/2,-A.H*e/2,A.W*e,A.H*e);g.restore();g.globalAlpha=1}
  // coach's orders
  if(this.orders)for(const a of M.ag)if(a.ord&&a.hp>0&&a.s===this.orders.s){const o=a.ord;g.strokeStyle="rgba(255,226,120,.75)";g.lineWidth=2*q;g.setLineDash([5*q,5*q]);g.lineDashOffset=-this.t*22*q;g.beginPath();g.moveTo(X(P[a.id][0]),Y(P[a.id][1]));g.lineTo(X(o.x),Y(o.y));g.stroke();g.setLineDash([]);const r=5*q,x=X(o.x),y=Y(o.y);R("#0d1220",x-r-q,y-r-q,2*r+2*q,2*r+2*q);R("#ffd95a",x-r,y-r,2*r,2*r);R("#0d1220",x-q,y-q,2*q,2*q);if(o.look){const an=Math.atan2(o.look[1]-o.y,o.look[0]-o.x);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*22*q,y+Math.sin(an)*22*q);g.stroke()}}
  // people, back to front
  const ord=M.ag.filter(a=>a.hp>0&&this.fa[a.id]>.03).sort((p,o)=>P[p.id][1]-P[o.id][1]);
  for(const a of ord){const i=a.id,[wx,wy]=P[i],x=X(wx),y=Y(wy),K=this.kits[a.s],S=person(a.p,K,a.hel);this.kick[i]*=Math.exp(-dt*22);g.globalAlpha=this.fa[i];const an=a.ang,cs=Math.cos(an),sn=Math.sin(an);let d=this.dir[i];if(Math.abs(cs)>(d==="s"?.55:.78))d="s";else d=sn>0?"d":"u";this.dir[i]=d;
   // ring
   const sel=this.sel.has(i);g.fillStyle="rgba(8,12,26,.38)";g.beginPath();g.ellipse(x,y+.5*k,7.5*k,3.6*k,0,0,TAU);g.fill();g.strokeStyle=sel?"#ffe27a":M.isT(a.s)?"#ff9a3d":"#58b7ff";g.lineWidth=(sel?2.4:1.4)*q;g.globalAlpha=this.fa[i]*(sel?1:.8);g.beginPath();g.ellipse(x,y+.5*k,7.5*k,3.6*k,0,0,TAU);g.stroke();g.globalAlpha=this.fa[i];
   const mv=Math.hypot(a.vx,a.vy),fr=mv>.5?((a.step*1.55)|0)%4:0,act=a.act,flip=d==="s"&&cs<0,kk=this.kick[i]*1.8*k;
   const gun=()=>{if(act)return;const kn=M.time<3.2&&mv>3&&!a.tgt,w=kn?"knife":a.cur,G=gunArt(w),s=gunSpr(w),e=G.s*k*1.06,sk=FH_SKIN[fhTraits(a.p,{}).skin][1],two=WP[w]&&WP[w].t!=="pistol"&&WP[w].t!=="zap";g.save();g.translate(x-cs*kk+cs*2*k,y-7.5*k-sn*kk);g.rotate(a.rel>0?an+(cs<0?-1:1)*.45:an);if(cs<0)g.scale(1,-1);g.drawImage(s,-G.gx*e,-G.gy*e,G.W*e,G.H*e);const hd=(X,Y)=>{g.fillStyle="#0b0f1a";g.fillRect(X-1.7*k,Y-1.7*k,3.4*k,3.4*k);g.fillStyle=sk;g.fillRect(X-1.1*k,Y-1.1*k,2.2*k,2.2*k)};hd(.4*k,.9*k);if(two)hd(G.hand?(G.hand[0]-G.gx)*e:6.4*k,G.hand?(G.hand[1]-G.gy)*e:-.6*k);g.restore()};
   if(d==="u")gun();g.save();if(flip){g.translate(x,0);g.scale(-1,1);g.translate(-x,0)}const cr=act?.86:1;spr(S[d][fr],x,y+3.5*k,20,26*cr);g.restore();
   if(a.bomb&&(this.fog<0||a.s===this.fog))R("#ff5a3a",x+(d==="s"?(flip?4:-6):-1)*k,y-9*k,2.5*k,2.5*k);
   if(d!=="u")gun();
   if(a.hurt>.18){g.globalAlpha=.35*this.fa[i];R("#fff",x-5*k,y-18*k,10*k,18*k);g.globalAlpha=1}
   if(a.fl>.4){g.globalAlpha=.9;for(let j=0;j<3;j++){const u=this.t*5+j*2.1;R("#fff",x+Math.cos(u)*7*k-k,y-23*k+Math.sin(u)*2.4*k,2*k,2*k)}g.globalAlpha=1}
   if(a.rel>0){const u=1-a.rel/WP[a.cur].rel;R("#0d1220",x-8*k,y+5*k,16*k,3*k);R("#cfd8e6",x-7*k,y+6*k,14*k*u,k)}
   if(act){const T=act==="plant"?3:M.dfT(a),u=a.actT/T;R("#0d1220",x-12*k,y+5*k,24*k,4*k);R(act==="plant"?"#ff9a3d":"#58b7ff",x-11*k,y+6*k,22*k*u,2*k)}
   g.globalAlpha=1}
  // grenades in the air
  for(const n of M.nades){R("rgba(8,12,26,.35)",X(n.x)-2*k,Y(n.y),4*k,2*k);const s=miscSpr(n.k);g.save();g.translate(X(n.x),Y(n.y)-n.z*11*k-3*k);g.rotate(n.t*11);g.drawImage(s,-4*k,-4.5*k,8*k,9*k);g.restore()}
  for(const f of M.fx)if(f.t==="smoke"&&f.r>.1){for(let i=0;i<17;i++){const a=i*2.4+f.x,r=f.r*.86*Math.sqrt((i+.4)/17),s=miscSpr("puff"+(i%3)),w=(2.05+Math.sin(this.t*.9+i*1.7)*.12)*clamp(f.r/2,0.2,1)*16;g.globalAlpha=.86;g.drawImage(s,X(f.x+Math.cos(a+this.t*.06)*r)-w*k/2,Y(f.y+Math.sin(a+this.t*.06)*r*.92-.25)-w*k/2,w*k,w*k)}g.globalAlpha=1}
  // sparks and streaks
  for(const f of this.fx){f.t+=dt;const u=clamp(f.t/f.T,0,1);if(f.k==="tr"){const up=8*k,x0=X(f.x0),y0=Y(f.y0)-up,x1=X(f.x1),y1=Y(f.y1)-up;g.globalAlpha=(f.sn?1-u:1)*(f.q?.35:1);g.strokeStyle=f.zp?"#7fe0ff":f.sn?"#d8f0ff":f.T1?"#ffd98a":"#ffeec4";g.lineWidth=(f.sn?2:1.5)*q;g.beginPath();if(f.sn){g.moveTo(x0,y0);g.lineTo(x1,y1)}else{const a=u,b=Math.min(1,u+.45);g.moveTo(lerp(x0,x1,a),lerp(y0,y1,a));g.lineTo(lerp(x0,x1,b),lerp(y0,y1,b))}g.stroke()}
   else if(f.k==="mz"){if(f.vis&&f.a.hp>0){const a=f.a,p=P[a.id],G=gunArt(a.cur),e=G.s*k*1.06,q2=WP[a.cur].sil?.45:WP[a.cur].t==="sniper"||WP[a.cur].t==="shotgun"||WP[a.cur].t==="mg"?1.15:.85,c2=Math.cos(a.ang);g.save();g.translate(X(p[0])+c2*2*k,Y(p[1])-7.5*k);g.rotate(a.ang);if(c2<0)g.scale(1,-1);g.drawImage(miscSpr("mz"),(G.mz[0]-G.gx)*e,(G.mz[1]-G.gy)*e-6*k*q2,14*k*q2,12*k*q2);g.restore()}}
   else if(f.k==="sp"){g.globalAlpha=1-u;for(let i=0;i<4;i++){const a=f.s+i*1.7,r=(3+u*9)*k;R(i%2?"#ffe9a8":"#c9b9a0",X(f.x)+Math.cos(a)*r,Y(f.y)-8*k+Math.sin(a)*r+u*u*8*k,1.6*k,1.6*k)}}
   else if(f.k==="hit"){g.globalAlpha=1-u;for(let i=0;i<(f.hd?9:6);i++){const a=f.s+i*1.13,r=(2+u*(f.hd?15:10))*k;R(f.hd&&i%3===0?"#ffe27a":"#d43a3a",X(f.x)+Math.cos(a)*r,Y(f.y)-(f.hd?17:9)*k+Math.sin(a)*r+u*u*10*k,2*k,2*k)}}
   else if(f.k==="sk"){if(c.z>9){g.globalAlpha=u>.7?(1-u)/.3:1;const x=X(f.x),y=Y(f.y)-(18+u*12)*k,s=1.5*Math.max(1,k*.7);g.fillStyle="#0d1220";g.fillRect(x-5*s,y-5*s,10*s,9*s);g.fillStyle="#fff";g.fillRect(x-4*s,y-4*s,8*s,5*s);g.fillRect(x-3*s,y+s,6*s,2*s);g.fillStyle="#0d1220";g.fillRect(x-3*s,y-2*s,2*s,2*s);g.fillRect(x+s,y-2*s,2*s,2*s)}}
   else if(f.k==="fl"){g.globalAlpha=(1-u)*.9;const r=(1+u*4)*z,x=X(f.x),y=Y(f.y)-6*k,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,"#fff");G.addColorStop(.4,"rgba(255,255,240,.7)");G.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
   else if(f.k==="boom"){const n=f.r>6?46:20;for(let i=0;i<n;i++){const a=i*2.4,r=f.r*Math.sqrt((i+.5)/n)*(1-Math.pow(1-u,3)),s=(f.r>6?1.5:.8)*z*(1-u)*(1-.4*(i%3)/3);g.globalAlpha=clamp(1.6-u*1.7,0,1);R(u<.2?"#fff6cf":u<.42?(i%2?"#ffd04a":"#ff9a2e"):u<.7?(i%2?"#e5562a":"#8f3a26"):"#4a4650",X(f.x+Math.cos(a)*r)-s/2,Y(f.y+Math.sin(a)*r*.85)-s/2-u*10*k,s,s)}}
   else if(f.k==="ring"){g.globalAlpha=1-u;g.strokeStyle=f.c;g.lineWidth=3*q;g.beginPath();g.ellipse(X(f.x),Y(f.y),u*3*z,u*2.2*z,0,0,TAU);g.stroke()}
   g.globalAlpha=1}
  if(this.fx.length)this.fx=this.fx.filter(f=>f.t<f.T);
  // where we last saw them
  if(this.fog>=0&&M.phase==="live")M.intel[this.fog].forEach((o,i)=>{if(!o||M.ag[i].hp<=0||this.fa[i]>.4)return;const age=M.time-o.t;if(age>6)return;g.globalAlpha=(1-age/6)*.9;const x=X(o.x),y=Y(o.y),r=5*q;R("#0d1220",x-r-q,y-r-q,2*r+2*q,2*r+2*q);R(o.snd?"#c9823a":"#d8453a",x-r,y-r,2*r,2*r);g.fillStyle="#fff";g.font=`${11*q}px "Silkscreen"`;g.textAlign="center";g.textBaseline="middle";g.fillText(o.snd?"?":"!",x+.5*q,y+q*.5);g.globalAlpha=1});
  // names and health
  if(c.z>10&&this.tags!==0)for(const a of ord){if(this.fa[a.id]<.4)continue;const x=Math.round(X(P[a.id][0])),y=Math.round(Y(P[a.id][1])-(a.hel?24:23)*k),w=Math.round(clamp(c.z*1.15,16,34)*q),h=Math.round(3*q);R("#0d1220",x-w/2-q,y-h-q,w+2*q,h+2*q);R(a.hp>60?"#6fdc6a":a.hp>28?"#ffcf4a":"#ff5a4a",x-w/2,y-h,w*a.hp/100,h);if(c.z>17||this.sel.has(a.id)||a.s===this.nameSide){const fs=Math.round(clamp(c.z*.72,13,18.67)*q);g.font=`${fs}px "Jersey 10"`;g.textAlign="center";g.textBaseline="alphabetic";g.lineWidth=3*q;g.lineJoin="round";g.strokeStyle="#0d1220";g.strokeText(a.name,x,y-h-3*q);g.fillStyle=M.isT(a.s)?"#ffd2a0":"#c4e5ff";g.fillText(a.name,x,y-h-3*q)}}}
  if(this.flash>0){this.flash-=dt;g.globalAlpha=clamp(this.flash,0,1)*.6;R("#fff",0,0,this.cv.width,this.cv.height);g.globalAlpha=1}
  if(this.dim){g.fillStyle=`rgba(7,11,26,${this.dim})`;g.fillRect(0,0,this.cv.width,this.cv.height)}}
 labels(g,X,Y,q){const m=this.N.m,seen=new Set();g.font=`${Math.round(8*q)}px "Silkscreen"`;g.textAlign="center";g.textBaseline="middle";g.fillStyle=/snow|village|desert/.test(m.theme)?"rgba(40,30,30,.42)":"rgba(235,240,255,.34)";for(const r of m.rooms){if(seen.has(r[4])||r[2]*r[3]<16)continue;seen.add(r[4]);if(r[2]*this.cam.z<r[4].length*6)continue;g.fillText(r[4].toUpperCase(),X(r[0]+r[2]/2),Y(r[1]+Math.min(r[3]/2,r[3]-1)))}}
 fogDraw(g,P,X,Y,z,dt){const m=this.mg;m.globalCompositeOperation="source-over";m.clearRect(0,0,256,160);m.fillStyle="rgba(8,12,30,.52)";m.fillRect(0,0,256,160);m.globalCompositeOperation="destination-out";m.fillStyle="#000";const D=this.M;for(const a of D.teams[this.fog].ag)if(a.hp>0){const[x,y]=P[a.id];m.beginPath();m.arc(x*4,y*4,9,0,TAU);m.fill();m.beginPath();m.moveTo(x*4,y*4);for(let i=-22;i<=22;i++){const an=a.ang+i*.0477,dx=Math.cos(an),dy=Math.sin(an);let l=this.N.ray(x,y,dx,dy,34)+.35;for(const f of D.fx)if(f.t==="smoke"&&f.r>1){const px=f.x-x,py=f.y-y,t=px*dx+py*dy;if(t>0&&t<l+f.r&&Math.abs(-py*dx+px*dy)<f.r)l=Math.min(l,Math.max(.5,t-Math.sqrt(Math.max(0,f.r*f.r-(-py*dx+px*dy)**2))+.8))}m.lineTo((x+dx*l)*4,(y+dy*l)*4)}m.closePath();m.fill()}g.drawImage(this.mask,X(0),Y(0),MW*z,MH*z)}
 // the plan, drawn on the map during the buy phase
 prev(g,X,Y,q){const p=this.preview;if(p.id!==this.pvId){this.pvId=p.id;this.pv=planArt(this.M,p.s,p.k)}const u=this.t;for(const l of this.pv.lines){g.lineWidth=4*q;g.lineJoin="round";for(const[w,c]of[[7,"rgba(9,14,32,.65)"],[3.5,l.c]]){g.lineWidth=w*q;g.strokeStyle=c;if(w<4){g.setLineDash([10*q,7*q]);g.lineDashOffset=-u*34*q}g.beginPath();l.p.forEach((a,i)=>i?g.lineTo(X(a[0]),Y(a[1])):g.moveTo(X(a[0]),Y(a[1])));g.stroke();g.setLineDash([])}const e=l.p[l.p.length-1];this.dot(g,X(e[0]),Y(e[1]),q,l.n,l.c)}for(const d of this.pv.dots)this.dot(g,X(d.x),Y(d.y),q,d.n,d.c)}
 dot(g,x,y,q,n,c){const r=11*q;g.fillStyle="#0d1220";g.fillRect(x-r-2*q,y-r-2*q,2*r+4*q,2*r+4*q);g.fillStyle=c;g.fillRect(x-r,y-r,2*r,2*r);g.fillStyle="#0d1220";g.font=`${22*q}px "Jersey 10"`;g.textAlign="center";g.textBaseline="middle";g.fillText(n,x,y+q)}}
// path of tiles from a to b
function tilePath(N,a,b){a=N.free(...a);b=N.free(...b);const f=N.field(b[0],b[1]),o=[[a[0]+.5,a[1]+.5]];let c=a;for(let n=0;n<160&&(c[0]!==b[0]||c[1]!==b[1]);n++){let v=f[c[1]*MW+c[0]],t=null;for(let j=0;j<8;j++){const x=c[0]+NX[j],y=c[1]+NY[j];if(N.g[y*MW+x]||(j>3&&(N.g[c[1]*MW+x]||N.g[y*MW+c[0]])))continue;if(f[y*MW+x]<v){v=f[y*MW+x];t=[x,y]}}if(!t)break;c=t;if(n%2)o.push([c[0]+.5,c[1]+.5])}o.push([b[0]+.5,b[1]+.5]);return o}
function planArt(M,s,k){const N=M.N,T=M.isT(s),L=[],D=[],S=N.sites,run=pts=>{let o=[];for(let i=1;i<pts.length;i++)o=o.concat(tilePath(N,pts[i-1],pts[i]));return o};const rt=(st,i,n,c)=>L.push({p:run([N.tS,...S[st].routes[i].p,S[st].plant]),n,c});const O="#ffb04a",Y="#ffe27a",G="#9fb0cc";
 if(T){const st=siteOf(k);if(/rush/.test(k))rt(st,0,5,O);else if(/exec/.test(k)){rt(st,0,4,O);rt(st,1,1,Y)}else if(/split/.test(k)){rt(st,0,3,O);rt(st,1,2,O)}else if(/fake/.test(k)){rt(st==="A"?"B":"A",0,2,G);rt(st,1,3,O)}else{rt("A",0,1,Y);L.push({p:run([N.tS,...N.midR]),n:3,c:Y});rt("B",0,1,Y)}}
 else{const n=k==="heavyA"?[3,1,1]:k==="heavyB"?[1,1,3]:k==="midctl"?[1,2,2]:[2,1,2],B="#6fc3ff",deep=k==="retake";const at=st=>deep?S[st].smoke[0]:S[st].plant;D.push({x:at("A")[0]+.5,y:at("A")[1]+.5,n:n[0],c:B},{x:N.midH[0].x,y:N.midH[0].y,n:n[1],c:B},{x:at("B")[0]+.5,y:at("B")[1]+.5,n:n[2],c:B});if(k==="aggro"){L.push({p:tilePath(N,S.A.plant,S.A.doors[0]),n:"!",c:Y},{p:tilePath(N,[N.midH[0].x|0,N.midH[0].y|0],N.midR[N.midR.length-1]),n:"!",c:Y})}}
 return{lines:L,dots:D}}
