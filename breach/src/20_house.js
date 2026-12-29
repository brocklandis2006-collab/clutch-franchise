// ===== The house: thin walls and floors made of little chunks that can break one by one =====
// One cell is a metre. A storey is SH high. A wall section is 8 chunks wide and 24 high, a piece of floor is 8 by 8
const SH=3.25,CK=.125,WR=24;
// what a chunk is made of. 0 nothing
const M_SOFT=1,M_STUD=2,M_BOARD=3,M_HARD=4,M_STEEL=5,M_GLASS=6,M_HATCH=7,M_RAIL=8,M_ARM=9;
// how hard it is to break: a bullet has power 1, a shotgun or a small blast 2, a charge 3, the burner 5
const TOUGH=[0,1,2,1,99,5,0,3,99,2.5];
class House{
 constructor(m){this.m=m;this.W=m.w;this.H=m.h;this.F=m.fl.length;this.G=m.g||0;this.hw=m.fl[this.G][0].length;this.hh=m.fl[this.G].length;const{W,H,F}=this;this.nV=(W+1)*H*(F+1);this.nH=W*(H+1)*(F+1);this.E=new Array(this.nV+this.nH).fill(null);this.meta=new Map();this.S=new Array(W*H*(F+1)).fill(null);this.R=new Array(W*H*(F+1)).fill(".");this.stair=new Int8Array(W*H*(F+1)).fill(-1);this.stairs=[];this.props=[];this.pc=new Map();this.dirty=new Set();this.ver=1;this.pv=new Map();this.hatch=[];this.cams=[];this.build()}
 cid(l,x,y){return(l*this.H+y)*this.W+x}
 ev(l,x,y){return(l*this.H+y)*(this.W+1)+x}
 eh(l,x,y){return this.nV+(l*(this.H+1)+y)*this.W+x}
 // where a wall section is: [level, x, y, 1 if it runs along x]
 epos(e){if(e<this.nV){const w=this.W+1,x=e%w,r=(e/w)|0;return[(r/this.H)|0,x,r%this.H,0]}e-=this.nV;const x=e%this.W,r=(e/this.W)|0;return[(r/(this.H+1))|0,x,r%(this.H+1),1]}
 room(l,x,y){return x<0||y<0||x>=this.W||y>=this.H||l<0||l>this.F?".":this.R[this.cid(l,x,y)]}
 // how many storeys stand on this spot: the level of its roof. A lower part of the house has its own
 topAt(x,y){const T=this._top||(this._top=new Map()),k=y*this.W+x;let t=T.get(k);if(t==null){t=0;for(let l=this.F-1;l>=0;l--)if(this.room(l,x,y)!=="."){t=l+1;break}T.set(k,t)}return t}
 inside(l,x,y){return this.room(l,x|0,y|0)!=="."}
 build(){const m=this.m,{W,H,F}=this,[ox,oy]=m.at,fill=(e,v,r0=0,r1=WR)=>{const a=this.E[e]||(this.E[e]=new Uint8Array(8*WR));for(let r=r0;r<r1;r++)for(let c=0;c<8;c++)a[r*8+c]=v;return a};
  m.fl.forEach((rows,l)=>rows.forEach((s,j)=>{for(let i=0;i<s.length;i++)if(s[i]!==".")this.R[this.cid(l,ox+i,oy+j)]=s[i]}));
  // the roof covers whatever is below it
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(this.room(F-1,x,y)!==".")this.R[this.cid(F,x,y)]="^";
  const hard=new Set(m.hard||[]),sx=new Set(m.softOut||[]);this.pairs={};
  for(let l=0;l<F;l++){for(let y=0;y<H;y++)for(let x=0;x<=W;x++)this.wallAt(l,this.ev(l,x,y),this.room(l,x-1,y),this.room(l,x,y),hard,fill);for(let y=0;y<=H;y++)for(let x=0;x<W;x++)this.wallAt(l,this.eh(l,x,y),this.room(l,x,y-1),this.room(l,x,y),hard,fill)}
  // floors
  for(let l=1;l<=F;l++)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(this.room(l-1,x,y)!=="."||this.room(l,x,y)!=="."){this.S[this.cid(l,x,y)]=new Uint8Array(64).fill(l<=this.G&&this.room(l-1,x,y)==="."?M_HARD:M_SOFT)}else if(l===this.G)this.S[this.cid(l,x,y)]=new Uint8Array(64).fill(M_HARD)
  for(const s of m.stairs){const[l,x,y,w,h,d]=s,k=this.stairs.length,X=ox+x,Y=oy+y;this.stairs.push({l,x:X,y:Y,w,h,d});for(let j=0;j<h;j++)for(let i=0;i<w;i++){this.stair[this.cid(l,X+i,Y+j)]=k;this.S[this.cid(l+1,X+i,Y+j)]=null}
   // a rail around the opening upstairs, except where the stairs arrive
   const rail=(e)=>{if(!this.E[e]){fill(e,M_RAIL,0,8);this.meta.set(e,{k:"rail"})}};for(let j=0;j<h;j++){if(d!=="w")rail(this.ev(l+1,X,Y+j));if(d!=="e")rail(this.ev(l+1,X+w,Y+j))}for(let i=0;i<w;i++){if(d!=="n")rail(this.eh(l+1,X+i,Y));if(d!=="s")rail(this.eh(l+1,X+i,Y+h))}}
  for(const[l,x,y]of m.hatch){const c=[];for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const q=this.cid(l,ox+x+i,oy+y+j);if(this.S[q]){this.S[q].fill(M_HATCH);c.push(q)}}this.hatch.push({l,x:ox+x+1,y:oy+y+1,c,st:0})}
  // a: [rooms, where along their shared wall, how wide]
  const cut=(e,r0,r1)=>{const a=this.E[e];if(a)for(let r=r0;r<r1;r++)for(let c=0;c<8;c++)a[r*8+c]=0};this.doors=[];this.wins=[];
  for(const[l,p,u,w=1]of m.doors)for(const e of this.pick(l,p,u,w)){cut(e,0,17);this.meta.set(e,Object.assign(this.meta.get(e)||{},{k:"door"}));this.doors.push(e)}
  for(const[l,p,u,w=1]of m.wins)for(const e of this.pick(l,p,u,w)){cut(e,7,18);fill(e,M_GLASS,7,18);this.meta.set(e,Object.assign(this.meta.get(e)||{},{k:"win"}));this.wins.push(e)}
  for(const[l,p,u,w=1]of m.softOut||[])for(const e of this.pick(l,p,u,w)){const a=this.E[e];for(let i=0;i<a.length;i++)if(a[i]===M_HARD)a[i]=i%8===0||i%8===4?M_STUD:M_SOFT;const q=this.meta.get(e);if(q)q.soft=1}
  for(const q of m.props){const[l,k,x,y,w,h,z,o]=q;this.addProp({l,k,x0:ox+x,y0:oy+y,x1:ox+x+w,y1:oy+y+h,z0:l*SH+((o&&o.z0)||0),z1:l*SH+z,o:o||{}})}
  m.spawns.forEach(s=>(s.sc||[]).forEach(([x,y,w,h])=>this.addProp({l:this.G,k:"screenw",x0:ox+x,y0:oy+y,x1:ox+x+w,y1:oy+y+h,z0:this.G*SH,z1:this.G*SH+(m.scz||3.4),o:{}})));
  this.cams=(m.cams||[]).map(([l,x,y,yaw],i)=>({l,x:ox+x,y:oy+y,z:l*SH+2.7,yaw,hp:1,i}));
  this.sites=m.sites.map(s=>{const cells=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(s.r.includes(this.room(s.l,x,y)))cells.push([x,y]);return Object.assign({cells},s)});
  this.dirty.clear()}
 wallAt(l,e,a,b,hard,fill){if(a===b)return;const out=a==="."||b===".",p=[a,b].sort().join("");(this.pairs[l+p]=this.pairs[l+p]||[]).push(e);const hd=out||hard.has(l+p),A=fill(e,hd?M_HARD:M_SOFT);if(!hd)for(let r=0;r<WR;r++){A[r*8]=M_STUD;A[r*8+4]=M_STUD}this.meta.set(e,{k:"wall",out:out?1:0,a,b,soft:hd?0:1})}
 // sections of the wall two rooms share. u: 0 to 1 along it, or [side, 0 to 1] when the house has several faces there
 pick(l,p,u,w){let L=this.pairs[l+[...p].sort().join("")];if(!L)throw new Error("no wall "+l+p);if(Array.isArray(u)){const s=u[0];u=u[1];L=L.filter(e=>{const[,x,y,h]=this.epos(e),q=h?(this.room(l,x,y)==="."?"s":"n"):(this.room(l,x,y)==="."?"e":"w");return q===s})}
  if(!L.length)throw new Error("no wall there "+l+p+u);const i=clamp(Math.round(u*(L.length-1)-(w-1)/2),0,L.length-w);return L.slice(i,i+w)}
 addProp(p){this.props.push(p);for(let y=Math.floor(p.y0+.01);y<=Math.floor(p.y1-.01);y++)for(let x=Math.floor(p.x0+.01);x<=Math.floor(p.x1-.01);x++){if(x<0||y<0||x>=this.W||y>=this.H)continue;for(let l=p.l;l<=this.F&&(l===p.l||p.z1>l*SH+.1&&this.room(this.G,x,y)===".");l++){const c=this.cid(l,x,y);if(!this.pc.has(c))this.pc.set(c,[]);this.pc.get(c).push(p)}}this.ver++;this.pv.clear();return p}
 delProp(p){const i=this.props.indexOf(p);if(i<0)return;this.props.splice(i,1);for(const l of this.pc.values()){const j=l.indexOf(p);if(j>=0)l.splice(j,1)}this.ver++;this.pv.clear()}
 // ---------- how high the ground is under a pair of feet
 slabAt(l,x,y){const s=this.S[this.cid(l,x|0,y|0)];return s?s[((y%1)*8|0)*8+((x%1)*8|0)]:0}
 rampZ(k,x,y){const s=this.stairs[k],u=s.d==="e"?(x-s.x)/s.w:s.d==="w"?(s.x+s.w-x)/s.w:s.d==="s"?(y-s.y)/s.h:(s.y+s.h-y)/s.h;return(s.l+clamp(u,0,1))*SH}
 gz(x,y,z){const{W,H,F}=this;if(x<0||y<0||x>=W||y>=H)return 0;let g=this.G&&this.room(0,x|0,y|0)==="."?this.G*SH:0;const X=x|0,Y=y|0,L=Math.min(F,Math.floor((z+.45)/SH));for(let l=L;l>=0;l--){const k=this.stair[this.cid(l,X,Y)];if(k>=0){const r=this.rampZ(k,x,y);if(r<=z+.45){g=Math.max(g,r);break}}if(l>0&&this.S[this.cid(l,X,Y)]){let n=0;for(const[i,j]of[[0,0],[.2,.2],[-.2,.2],[.2,-.2],[-.2,-.2]])if(this.slabAt(l,clamp(x+i,0,W-.01),clamp(y+j,0,H-.01)))n+=i?1:2;if(n>=2){g=Math.max(g,l*SH);break}}}
  for(let l=Math.max(0,L-1);l<=L;l++){const p=this.pc.get(this.cid(l,X,Y));if(p)for(const q of p)if(x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1&&q.z1<=z+.45&&q.z1>g)g=q.z1}return g}
 // is there something solid in a box r wide, from z+lo to z+h
 hitBox(x,y,z,r,h,lo=.36){const{W,H,F}=this;if(x-r<.3||y-r<.3||x+r>W-.3||y+r>H-.3)return true;const a=z+lo,b=z+h,x0=x-r,x1=x+r,y0=y-r,y1=y+r;
  for(let l=Math.max(0,Math.floor(a/SH));l<=Math.min(F,Math.floor(b/SH));l++){const r0=Math.max(0,Math.floor((a-l*SH)/CK)),r1=Math.min(WR-1,Math.floor((b-l*SH)/CK));if(r1>=r0&&l<=F){
    for(let X=Math.ceil(x0-.07);X<=Math.floor(x1+.07);X++)for(let Y=Math.floor(y0);Y<=Math.floor(y1);Y++){const e=this.E[this.ev(l,X,Y)];if(!e)continue;const c0=Math.max(0,Math.floor((y0-Y)*8)),c1=Math.min(7,Math.floor((y1-Y)*8-.001));for(let q=r0;q<=r1;q++)for(let c=c0;c<=c1;c++)if(e[q*8+c])return true}
    for(let Y=Math.ceil(y0-.07);Y<=Math.floor(y1+.07);Y++)for(let X=Math.floor(x0);X<=Math.floor(x1);X++){const e=this.E[this.eh(l,X,Y)];if(!e)continue;const c0=Math.max(0,Math.floor((x0-X)*8)),c1=Math.min(7,Math.floor((x1-X)*8-.001));for(let q=r0;q<=r1;q++)for(let c=c0;c<=c1;c++)if(e[q*8+c])return true}}
   for(let Y=Math.floor(y0);Y<=Math.floor(y1);Y++)for(let X=Math.floor(x0);X<=Math.floor(x1);X++){const p=this.pc.get(this.cid(l,X,Y));if(p)for(const q of p)if(q.x1>x0&&q.x0<x1&&q.y1>y0&&q.y0<y1&&q.z1>a&&q.z0<b)return true}}
  // stairs are solid underneath
  const g=this.stair[this.cid(clamp(Math.floor((z+.3)/SH),0,F),x|0,y|0)];if(g>=0&&this.rampZ(g,x,y)>z+.5)return true;return false}
 // a ceiling above the head?
 roofed(x,y,z,h){const l=Math.floor((z+h)/SH);if(l<=Math.floor((z+.3)/SH)||l>this.F)return false;return!!this.slabAt(l,x,y)}
 // ---------- a line through the house. Returns the first thing it meets: {d,k:"wall"|"slab"|"prop"|"ground"|"out",...}
 ray(x,y,z,dx,dy,dz,max,skip){const{W,H,F}=this;let X=Math.floor(x),Y=Math.floor(y),t=0;const sx=dx>0?1:-1,sy=dy>0?1:-1,ix=dx?Math.abs(1/dx):1e9,iy=dy?Math.abs(1/dy):1e9,iz=dz?Math.abs(1/dz):1e9;let ax=dx?(dx>0?X+1-x:x-X)*ix:1e9,ay=dy?(dy>0?Y+1-y:y-Y)*iy:1e9;const sz=dz>0?1:-1;let Lz=dz>0?Math.floor(z/SH)+1:Math.ceil(z/SH)-1,az=dz?Math.max(0,(Lz*SH-z)/dz):1e9;
  for(let n=0;n<220;n++){const t1=Math.min(ax,ay,az);
   // furniture in this cell
   if(X>=0&&Y>=0&&X<W&&Y<H){const zm=z+dz*(t+1e-4),l=Math.floor(zm/SH);if(l>=0&&l<=F){const i=this.cid(l,X,Y),p=this.pc.get(i);if(p)for(const q of p){if(skip&&skip.has(q))continue;const h=this.slabBox(x,y,z,dx,dy,dz,q);if(h>=t-.001&&h<=Math.min(t1,max)+.001)return{d:Math.max(0,h),k:"prop",p:q}}
     const st=this.stair[i];if(st>=0){for(const f of[0,.25,.5,.75,1]){const T=t+(Math.min(t1,max,t+3)-t)*f;if(z+dz*T<this.rampZ(st,x+dx*T,y+dy*T)-.02)return{d:T,k:"stair"}}}}}
   if(t1>=max)return{d:max,k:null};t=t1;const px=x+dx*t,py=y+dy*t,pz=z+dz*t;
   if(t===az){if(Lz<=0)return{d:t,k:"ground"};if(Lz<=F&&px>=0&&py>=0&&px<W&&py<H){const c=this.cid(Lz,Math.floor(px),Math.floor(py)),s=this.S[c];if(s){const i=((py%1)*8|0)*8+((px%1)*8|0);if(s[i])return{d:t,k:"slab",c,i,m:s[i],l:Lz}}}Lz+=sz;az=(Lz*SH-z)/dz;continue}
   const vx=t===ax,PX=vx?(dx>0?X+1:X):X,PY=vx?Y:(dy>0?Y+1:Y);if(vx){X+=sx;ax+=ix}else{Y+=sy;ay+=iy}
   if(X<0||Y<0||X>=W||Y>=H)return{d:t,k:"out"};const l=Math.floor(pz/SH);if(l<0||l>F)continue;const zr=pz-l*SH,id=vx?this.ev(l,PX,PY):this.eh(l,PX,PY),r=Math.floor(zr/CK);if(r>=WR){if(this.S[this.cid(Math.min(F,l+1),X,Y)]&&l<F)return{d:t,k:"slab",m:M_HARD,l:l+1};continue}const e=this.E[id];if(e){const c=clamp(Math.floor((vx?py-PY:px-PX)*8),0,7),i=r*8+c;if(e[i])return{d:t,k:"wall",e:id,i,m:e[i],vx}}}
  return{d:max,k:null}}
 slabBox(x,y,z,dx,dy,dz,q){let a=-1e9,b=1e9;for(const[o,d,l,h]of[[x,dx,q.x0,q.x1],[y,dy,q.y0,q.y1],[z,dz,q.z0,q.z1]]){if(Math.abs(d)<1e-9){if(o<l||o>h)return-1;continue}let t0=(l-o)/d,t1=(h-o)/d;if(t0>t1)[t0,t1]=[t1,t0];a=Math.max(a,t0);b=Math.min(b,t1)}return a<=b&&b>0?a:-1}
 // can you see from here to there. Glass doesn't stop the eye
 los(x,y,z,X,Y,Z){const dx=X-x,dy=Y-y,dz=Z-z,L=Math.hypot(dx,dy,dz);if(L<.05)return true;let o=0;const ux=dx/L,uy=dy/L,uz=dz/L;for(let i=0;i<4;i++){const h=this.ray(x+ux*o,y+uy*o,z+uz*o,ux,uy,uz,L-o);if(!h.k)return true;if(h.m===M_GLASS){o+=h.d+.01;continue}return false}return false}
 // ---------- breaking things
 mark(k){this.dirty.add(k);this.ver++}
 // takes chunks away near a point. pow says what gives way. Returns what flew off, for the debris
 dig(x,y,z,r,pow,rough=.35,rnd=Math.random){const out=[],{W,H,F}=this;for(let l=Math.max(0,Math.floor((z-r)/SH));l<=Math.min(F,Math.floor((z+r)/SH));l++){
   for(let Y=Math.max(0,Math.floor(y-r));Y<=Math.min(H-1,Math.floor(y+r));Y++)for(let X=Math.max(0,Math.ceil(x-r));X<=Math.min(W,Math.floor(x+r));X++)this.digE(this.ev(l,X,Y),l,Math.abs(X-x),y-Y,z-l*SH,r,pow,rough,rnd,out);
   for(let Y=Math.max(0,Math.ceil(y-r));Y<=Math.min(H,Math.floor(y+r));Y++)for(let X=Math.max(0,Math.floor(x-r));X<=Math.min(W-1,Math.floor(x+r));X++)this.digE(this.eh(l,X,Y),l,Math.abs(Y-y),x-X,z-l*SH,r,pow,rough,rnd,out);
   if(l>0){const dz=Math.abs(l*SH-z);if(dz<r)for(let Y=Math.max(0,Math.floor(y-r));Y<=Math.min(H-1,Math.floor(y+r));Y++)for(let X=Math.max(0,Math.floor(x-r));X<=Math.min(W-1,Math.floor(x+r));X++){const c=this.cid(l,X,Y),s=this.S[c];if(!s)continue;let ch=0;for(let i=0;i<64;i++)if(s[i]&&TOUGH[s[i]]<=pow){const q=Math.hypot(X+((i&7)+.5)/8-x,Y+((i>>3)+.5)/8-y,dz);if(q<r*(1-rough*rnd())){if(s[i]===M_HATCH){this.popHatch(c,out);ch=0;break}out.push([X+((i&7)+.5)/8,Y+((i>>3)+.5)/8,l*SH-.1,s[i]]);s[i]=0;ch=1}}if(ch)this.mark("s"+c)}}}
  return out}
 digE(e,l,dn,u,z,r,pow,rough,rnd,out){const a=this.E[e];if(!a||dn>=r)return;let ch=0;const c0=Math.max(0,Math.floor((u-r)*8)),c1=Math.min(7,Math.ceil((u+r)*8)),r0=Math.max(0,Math.floor((z-r)/CK)),r1=Math.min(WR-1,Math.ceil((z+r)/CK));for(let q=r0;q<=r1;q++)for(let c=c0;c<=c1;c++){const i=q*8+c;if(a[i]&&TOUGH[a[i]]<=pow&&Math.hypot((c+.5)/8-u,(q+.5)*CK-z,dn)<r*(1-rough*rnd())){out.push(this.cpos(e,i,a[i]));a[i]=0;ch=1}}if(ch){this.loose(e,out);this.mark("e"+e)}}
 cpos(e,i,m){const[l,x,y,h]=this.epos(e),u=((i&7)+.5)/8,z=l*SH+((i>>3)+.5)*CK;return h?[x+u,y,z,m]:[x,y+u,z,m]}
 // one chunk, where a bullet went through
 chip(h){if(h.k==="wall"){const a=this.E[h.e];if(!a||!a[h.i])return[];const m=a[h.i];if(m===M_GLASS)return this.shatter(h.e);if(TOUGH[m]>2)return[];a[h.i]=0;const o=[this.cpos(h.e,h.i,m)];this.loose(h.e,o);this.mark("e"+h.e);return o}if(h.k==="slab"&&h.c!=null){const s=this.S[h.c];if(!s||TOUGH[s[h.i]]>2)return[];const m=s[h.i];s[h.i]=0;this.mark("s"+h.c);return[[h.c%this.W+((h.i&7)+.5)/8,((h.c/this.W)|0)%this.H+((h.i>>3)+.5)/8,h.l*SH-.1,m]]}return[]}
 shatter(e){const a=this.E[e],o=[];for(let i=0;i<a.length;i++)if(a[i]===M_GLASS){a[i]=0;if(i%5===0)o.push(this.cpos(e,i,M_GLASS))}this.mark("e"+e);return o}
 unboard(e){const a=this.E[e],o=[];if(!a)return o;for(let i=0;i<a.length;i++)if(a[i]===M_BOARD||a[i]===M_GLASS||a[i]===M_ARM){if(i%3===0)o.push(this.cpos(e,i,a[i]));a[i]=0}this.mark("e"+e);return o}
 // pieces that hang in the air come down
 loose(e,out){const a=this.E[e],s=this._s||(this._s=new Uint8Array(192)),q=[];s.fill(0);for(let r=0;r<WR;r++)for(let c=0;c<8;c++)if((r===0||r===WR-1||c===0||c===7)&&a[r*8+c]&&a[r*8+c]!==M_GLASS){s[r*8+c]=1;q.push(r*8+c)}while(q.length){const i=q.pop(),c=i&7,r=i>>3;for(const[C,R]of[[c+1,r],[c-1,r],[c,r+1],[c,r-1]]){if(C<0||C>7||R<0||R>=WR)continue;const j=R*8+C;if(a[j]&&!s[j]){s[j]=1;q.push(j)}}}for(let i=0;i<192;i++)if(a[i]&&!s[i]){out.push(this.cpos(e,i,a[i]));a[i]=0}}
 popHatch(c,out){const h=this.hatch.find(h=>h.c.includes(c));if(!h||h.st===2)return;h.st=2;for(const q of h.c){const s=this.S[q],X=q%this.W,Y=((q/this.W)|0)%this.H;for(let i=0;i<64;i++){if(s[i]&&i%3===0)out.push([X+((i&7)+.5)/8,Y+((i>>3)+.5)/8,h.l*SH-.1,M_HATCH]);s[i]=0}this.mark("s"+q)}}
 // a doorway through one spot of a wall: what a charge leaves behind
 door(e,pow,rnd=Math.random){const[l,x,y,h]=this.epos(e),out=[];for(const[d,c0,c1]of[[-1,6,7],[0,0,7],[1,0,1]]){const q=h?(x+d<0||x+d>=this.W?-1:this.eh(l,x+d,y)):(y+d<0||y+d>=this.H?-1:this.ev(l,x,y+d));const a=q>=0&&this.E[q];if(!a)continue;let ch=0;for(let r=0;r<17+(d?0:rnd()*2|0);r++)for(let c=c0;c<=c1;c++){const i=r*8+c;if(!a[i]||TOUGH[a[i]]>pow)continue;if(d&&rnd()<.3)continue;out.push(this.cpos(q,i,a[i]));a[i]=0;ch=1}if(ch){this.loose(q,out);this.mark("e"+q)}}return out}
 // ---------- fixing things up
 canReinf(e){const a=this.E[e],m=this.meta.get(e);if(!a||!m||!m.soft||m.k!=="wall"||m.rf)return false;let n=0;for(let i=0;i<192;i++)if(a[i])n++;return n>120}
 reinf(e){const a=this.E[e];if(!a)return;for(let i=0;i<192;i++)a[i]=M_STEEL;this.meta.get(e).rf=1;this.mark("e"+e)}
 canBoard(e){const m=this.meta.get(e),a=this.E[e];if(!m||(m.k!=="door"&&m.k!=="win"))return false;const r=m.k==="door"?[0,17]:[7,18];let n=0;for(let i=r[0]*8;i<r[1]*8;i++)if(a[i]===M_BOARD||a[i]===M_ARM)n++;return n<8}
 board(e){const m=this.meta.get(e),a=this.E[e],r=m.k==="door"?[0,17]:[7,18];for(let i=r[0]*8;i<r[1]*8;i++)if(!a[i]||a[i]===M_GLASS)a[i]=M_BOARD;m.bd=1;this.mark("e"+e)}
 reinfHatch(h){if(h.st)return;h.st=1;for(const q of h.c){this.S[q].fill(M_STEEL);this.mark("s"+q)}}
 // ---------- which way can a person get through this wall section
 // k: "w" upright, "c" crouched, "v" over a sill, null no way. m: where the gap is, brk: boards or glass in it
 pass(e){const a=this.E[e];if(!a)return PASS_OPEN;let p=this.pv.get(e);if(p&&p.v===this.evv(e))return p;p={k:null,m:.5,brk:0,v:this.evv(e)};this.pv.set(e,p);
  const test=(r0,r1)=>{let best=0,at=0,b=0,run=0;for(let c=0;c<=8;c++){let ok=c<8;if(ok)for(let r=r0;r<=r1;r++){const v=a[r*8+c];if(v&&v!==M_BOARD&&v!==M_GLASS&&v!==M_ARM){ok=false;break}}if(ok)run++;else{if(run>best){best=run;at=c-run/2}run=0}}if(best>=5){for(let r=r0;r<=r1;r++)for(let c=Math.floor(at-best/2);c<at+best/2;c++)if(a[r*8+c]){b++;if(a[r*8+c]===M_ARM)b+=1000}return[at/8,b]}return null};
  let t=test(3,14);if(t){p.k="w"}else if((t=test(3,10)))p.k="c";else for(let s=4;s<=9;s++)if((t=test(s,s+8))){p.k="v";p.s=s;break}if(t){p.m=t[0];p.brk=t[1]>=1000?2:t[1]>0?1:0}return p}
 evv(e){return this._ev&&this._ev.get(e)||0}
 bump(k){if(!this._ev)this._ev=new Map();if(k[0]==="e"){const e=+k.slice(1);this._ev.set(e,(this._ev.get(e)||0)+1)}}
}
{const f=House.prototype.mark;House.prototype.mark=function(k){this.bump(k);f.call(this,k)}}
const PASS_OPEN={k:"w",m:.5,brk:0};
