// ===== Maps: 64 x 40 tiles, carved out of solid rock from rectangles =====
// rooms [x,y,w,h,callout,floor] · tall [x,y,w,h] blocks sight · low [x,y,w,h] waist-high cover · routes end at the door of the site
const MW=64,MH=40;
const MAPS=[
{id:"saltworks",df:.22,pp:1,name:"Saltworks",theme:"desert",blurb:"Long lanes and an open middle. Snipers love it.",
 t:[2,15,7,9],ct:[54,15,8,9],A:[42,3,13,10],B:[42,27,13,10],
 rooms:[[4,4,4,12,"T ramp"],[4,3,31,5,"A long"],[34,4,9,4,"A door"],[8,18,19,4,"T mid"],[25,13,12,13,"Mid"],[36,18,9,4,"Mid door"],[44,15,11,9,"CT"],[30,8,4,6,"Catwalk"],[33,9,10,3,"A short"],[4,23,4,12,"T tunnels"],[4,32,29,4,"B tunnels"],[32,31,11,4,"B door"],[29,25,4,5,"Lower mid"],[32,27,11,3,"B short"],[55,8,4,8,"A back"],[53,8,6,3,"A back"],[47,12,3,4,"A ramp"],[55,23,4,8,"B back"],[53,28,6,3,"B back"]],
 tall:[[46,6,2,2],[51,4,2,1],[45,31,2,2],[51,34,2,2],[30,18,2,2],[15,4,2,1],[17,34,2,1],[27,15,1,2]],
 low:[[49,8,2,1],[44,10,1,1],[43,4,1,1],[49,29,2,1],[47,35,1,1],[34,23,2,1],[33,15,1,2],[26,23,1,1],[23,6,1,1],[26,33,1,1],[48,19,1,2],[20,19,1,1]],
 routes:{A:[["A long",[[10,5],[22,5],[40,5]]],["A short",[[18,19],[27,17],[31,10],[41,10]]]],B:[["B tunnels",[[6,33],[18,33],[41,32]]],["B short",[[18,20],[28,22],[31,27],[41,28]]]],M:[["Mid",[[18,19],[27,20]]]]},
 smoke:{A:[[56,9],[48,13]],B:[[56,29],[41,28]]},mid:[35,19]},
{id:"harbor",df:.45,name:"Harbor 9",theme:"docks",blurb:"Containers everywhere. Close fights, fast rotations.",
 t:[2,29,9,9],ct:[52,3,10,8],A:[40,24,14,12],B:[20,3,14,10],
 rooms:[[10,33,23,4,"A main"],[32,31,9,4,"A door"],[7,21,4,9,"T stairs"],[9,19,23,5,"Mid"],[30,16,9,9,"Yard"],[38,19,9,3,"Connector"],[43,20,4,5,"Connector"],[34,11,4,6,"CT mid"],[34,9,19,4,"Dock road"],[3,8,4,22,"Pier"],[3,5,18,4,"B main"],[24,12,4,8,"Crane"],[33,4,20,3,"B back"],[56,10,4,18,"Warehouse"],[53,26,7,4,"A back"]],
 tall:[[44,28,3,2],[49,32,3,2],[41,33,1,1],[24,5,3,2],[29,9,2,2],[33,19,2,2],[17,20,2,2],[20,34,2,1],[4,18,2,1],[23,22,2,1]],
 low:[[47,25,1,2],[51,27,1,1],[45,33,2,1],[21,10,2,1],[30,4,1,2],[27,8,1,1],[36,17,1,1],[14,21,1,1],[28,20,1,2],[12,7,1,1],[28,34,1,1],[44,10,2,1],[57,18,1,1]],
 routes:{A:[["A main",[[13,34],[26,34],[39,32]]],["Connector",[[9,24],[22,21],[34,23],[44,21]]]],B:[["B main",[[4,24],[5,12],[18,6]]],["Crane",[[9,24],[20,20],[25,15]]]],M:[["Mid",[[9,24],[21,21]]]]},
 smoke:{A:[[55,27],[45,22]],B:[[35,5],[26,15]]},mid:[33,17]},
{id:"frostline",df:.95,name:"Frostline",theme:"snow",blurb:"A mirrored research station. Win the middle, win the map.",
 t:[27,32,10,7],ct:[25,4,14,6],A:[4,8,14,12],B:[46,8,14,12],
 rooms:[[6,34,22,4,"A tunnel"],[6,23,4,12,"A hall"],[7,19,4,5,"A door"],[36,34,22,4,"B tunnel"],[54,23,4,12,"B hall"],[53,19,4,5,"B door"],[30,23,4,10,"T mid"],[24,14,16,10,"Reactor"],[30,9,4,6,"CT mid"],[17,16,8,3,"A connector"],[39,16,8,3,"B connector"],[13,3,13,4,"A back"],[13,3,4,6,"A back"],[38,3,13,4,"B back"],[47,3,4,6,"B back"]],
 tall:[[8,11,2,2],[13,15,2,2],[5,17,1,1],[50,12,3,2],[56,10,2,1],[31,17,2,2],[26,20,1,2],[37,16,1,2],[16,35,2,1],[46,35,2,1]],
 low:[[11,9,1,1],[6,14,2,1],[15,11,1,2],[48,16,1,2],[54,16,2,1],[47,10,1,1],[27,16,2,1],[35,21,2,1],[29,4,1,1],[34,5,1,1],[7,28,1,1],[56,29,1,1],[21,17,1,1],[32,12,1,1]],
 routes:{A:[["A hall",[[18,35],[8,32],[9,21]]],["A connector",[[31,28],[26,19],[19,17]]]],B:[["B hall",[[44,35],[55,32],[54,21]]],["B connector",[[32,28],[37,19],[44,17]]]],M:[["Reactor",[[31,30],[31,24]]]]},
 smoke:{A:[[15,6],[19,17]],B:[[49,6],[44,17]]},mid:[31,14]},
{id:"neon",df:.65,name:"Neon Row",theme:"city",blurb:"Night market streets. Tight corners and a wide boulevard.",
 t:[53,15,9,10],ct:[2,14,9,10],A:[12,2,15,10],B:[13,28,15,10],
 rooms:[[56,4,4,12,"T alley"],[38,4,21,5,"Arcade"],[26,4,13,4,"A main"],[43,18,11,4,"Boulevard"],[29,13,15,12,"Market"],[10,17,20,4,"CT street"],[30,8,3,6,"Balcony"],[26,9,7,3,"A side"],[56,24,4,11,"T subway"],[40,31,19,4,"Subway"],[27,32,14,4,"B main"],[34,24,3,6,"Noodle bar"],[27,28,10,3,"B side"],[4,5,4,10,"A back"],[4,5,9,3,"A back"],[4,23,4,11,"B back"],[4,31,10,3,"B back"],[18,11,3,7,"Heaven stairs"]],
 tall:[[16,5,2,2],[22,8,2,2],[24,3,1,1],[17,31,2,2],[23,34,2,2],[36,17,3,2],[31,21,2,1],[48,5,2,1],[48,33,2,1],[24,17,2,1]],
 low:[[20,4,1,2],[14,9,2,1],[21,30,1,1],[15,35,1,2],[25,30,1,1],[41,15,1,2],[33,15,1,1],[40,22,1,1],[14,19,1,1],[34,6,1,1],[33,34,1,1],[57,10,1,1],[57,29,1,1],[6,18,1,2]],
 routes:{A:[["Arcade",[[57,8],[45,6],[29,5]]],["Balcony",[[48,19],[41,17],[31,14],[28,10]]]],B:[["Subway",[[57,28],[48,32],[30,33]]],["Noodle bar",[[48,20],[41,20],[35,25],[29,29]]]],M:[["Boulevard",[[49,19],[42,19]]]]},
 smoke:{A:[[10,6],[19,13]],B:[[11,32],[29,29]]},mid:[28,18]},
{id:"monsoon",df:.25,name:"Monsoon",theme:"jungle",blurb:"Flooded temple ruins. Strong for patient attackers.",
 t:[2,2,10,9],ct:[45,19,10,9],A:[46,2,14,12],B:[16,26,14,12],
 rooms:[[11,4,21,4,"A path"],[31,3,6,7,"Shrine"],[36,5,11,4,"A gate"],[3,10,4,22,"B steps"],[3,30,14,4,"Well"],[10,9,5,7,"Vines"],[12,12,13,4,"T mid"],[24,11,15,14,"Courtyard"],[38,14,9,3,"Waterfall"],[45,13,4,4,"Waterfall"],[23,24,4,3,"Drain"],[38,21,10,4,"CT mid"],[45,21,7,12,"CT garden"],[54,13,4,12,"A back"],[29,32,20,4,"River"]],
 tall:[[50,5,2,2],[55,9,2,2],[48,10,1,1],[20,30,2,2],[25,34,2,2],[29,16,2,2],[34,20,2,2],[20,5,2,1],[33,5,1,2],[4,14,1,1]],
 low:[[53,3,1,2],[52,10,2,1],[57,6,1,1],[23,28,2,1],[18,35,1,1],[28,31,1,1],[26,20,1,2],[33,13,2,1],[42,22,1,1],[36,34,1,1],[56,20,1,1],[48,27,1,1],[17,13,1,1],[28,5,1,1]],
 routes:{A:[["A path",[[15,5],[27,6],[43,6]]],["Waterfall",[[13,11],[25,14],[37,15],[46,15]]]],B:[["B steps",[[4,13],[4,28],[14,31]]],["Drain",[[13,12],[24,16],[25,25]]]],M:[["Courtyard",[[13,13],[24,14]]]]},
 smoke:{A:[[56,15],[46,15]],B:[[31,33],[24,27]]},mid:[37,22]},
{id:"foundry",df:.95,name:"Foundry",theme:"factory",blurb:"Two sites, wall to wall. Rotations take seconds.",
 t:[2,15,8,10],ct:[50,14,9,11],A:[26,3,14,12],B:[28,25,14,10],
 rooms:[[9,16,10,8,"Yard"],[12,5,4,12,"Pipes"],[15,6,12,4,"A main"],[18,17,25,5,"Main hall"],[31,14,4,4,"Ladder"],[33,21,4,5,"Stairs"],[12,23,4,12,"Scrapyard"],[15,28,14,4,"B main"],[12,33,4,5,"Outside"],[12,35,36,3,"Outside"],[44,29,4,8,"Silo"],[41,30,6,3,"Silo"],[42,16,12,6,"Control"],[39,6,15,4,"A back"],[51,6,4,9,"A back"],[50,21,4,8,"B back"],[41,26,12,3,"B back"]],
 tall:[[30,6,2,2],[35,10,2,2],[27,12,1,1],[32,28,2,2],[37,32,2,1],[29,33,1,1],[26,18,2,2],[13,18,2,2],[30,36,2,1],[39,18,1,2],[45,18,1,1]],
 low:[[33,4,1,2],[28,9,1,1],[38,5,1,1],[38,13,1,1],[35,27,1,1],[30,31,1,1],[40,28,1,2],[21,20,1,1],[34,18,1,1],[20,7,1,1],[21,30,1,1],[46,7,1,1],[47,20,1,1],[52,24,1,1],[13,28,1,1]],
 routes:{A:[["Pipes",[[13,14],[14,8],[24,7]]],["Ladder",[[16,20],[24,20],[32,16]]]],B:[["B main",[[13,25],[14,30],[26,29]]],["Outside",[[13,30],[14,36],[32,37],[45,34],[43,31]]]],M:[["Main hall",[[14,21],[20,19]]]]},
 smoke:{A:[[41,7],[32,16]],B:[[43,27],[35,22]]},mid:[41,19]},
{id:"belvedere",df:.2,name:"Belvedere",theme:"village",blurb:"Hill town above the vines. Brutal close-range B site.",
 t:[52,28,10,10],ct:[17,3,11,9],A:[36,3,14,11],B:[7,24,14,12],
 rooms:[[55,11,4,18,"Vineyard"],[49,8,10,4,"A main"],[45,27,8,4,"T street"],[31,17,15,11,"Piazza"],[40,13,4,5,"Steps"],[17,16,15,4,"CT lane"],[15,8,4,10,"CT lane"],[5,8,13,4,"CT lane"],[24,33,29,4,"Banana wall"],[20,31,5,6,"B main"],[24,23,8,3,"Kitchen"],[20,25,5,4,"Kitchen"],[24,23,3,5,"Kitchen"],[5,10,4,15,"B back"],[18,4,19,3,"A back"]],
 tall:[[40,6,2,2],[45,9,2,2],[37,11,1,1],[11,28,2,2],[16,32,2,2],[37,21,3,2],[33,18,1,1],[56,18,2,1],[36,34,2,1],[24,17,2,1]],
 low:[[43,4,1,1],[47,5,1,2],[39,10,1,1],[14,26,1,1],[9,33,2,1],[18,28,1,1],[43,19,1,2],[34,25,2,1],[50,29,1,1],[30,35,1,1],[45,34,1,1],[16,13,1,1],[27,5,1,1],[52,10,1,1],[6,17,1,1]],
 routes:{A:[["Vineyard",[[57,24],[57,13],[52,9]]],["Steps",[[48,28],[43,24],[41,16]]]],B:[["Banana wall",[[49,34],[34,35],[23,33]]],["Kitchen",[[48,28],[35,23],[26,24],[22,27]]]],M:[["Piazza",[[49,28],[44,23]]]]},
 smoke:{A:[[34,5],[41,15]],B:[[6,21],[22,27]]},mid:[33,19]}];
const MAP_BY=Object.fromEntries(MAPS.map(m=>[m.id,m]));
// ---------- what the players know about a map ----------
const NAV=new Map();
function nav(id){let N=NAV.get(id);if(N)return N;const m=MAP_BY[id],g=new Uint8Array(MW*MH).fill(1),nm=new Array(MW*MH).fill("");
 const carve=(r,name)=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++)if(x>0&&y>0&&x<MW-1&&y<MH-1){g[y*MW+x]=0;if(name&&!nm[y*MW+x])nm[y*MW+x]=name}};
 carve(m.A,"A site");carve(m.B,"B site");carve(m.t,"T spawn");carve(m.ct,"CT spawn");m.rooms.forEach(r=>carve(r,r[4]));
 const put=(r,v)=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++)if(g[y*MW+x]===0)g[y*MW+x]=v};m.tall.forEach(r=>put(r,2));m.low.forEach(r=>put(r,3));
 N={m,g,nm,fields:new Map()};NAV.set(id,N);
 N.solid=(x,y)=>x<0||y<0||x>=MW||y>=MH||g[(y|0)*MW+(x|0)]!==0;
 N.name=(x,y)=>nm[clamp(y|0,0,MH-1)*MW+clamp(x|0,0,MW-1)]||"";
 // sight and bullets: walls and tall crates stop them
 N.ray=(x0,y0,dx,dy,max)=>{let x=x0|0,y=y0|0;const sx=dx>0?1:-1,sy=dy>0?1:-1,tx=dx?Math.abs(1/dx):1e9,ty=dy?Math.abs(1/dy):1e9;let ax=dx?(dx>0?x+1-x0:x0-x)*tx:1e9,ay=dy?(dy>0?y+1-y0:y0-y)*ty:1e9,t=0;for(let n=0;n<140;n++){if(x<0||y<0||x>=MW||y>=MH)return Math.min(t,max);const c=g[y*MW+x];if(c===1||c===2)return Math.min(t,max);if(ax<ay){t=ax;ax+=tx;x+=sx}else{t=ay;ay+=ty;y+=sy}if(t>max)return max}return max};
 N.los=(x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy);return d<.01||N.ray(x0,y0,dx/d,dy/d,d)>=d-.001};
 // distance to a tile from everywhere (kept, because everyone shares them)
 N.field=(tx,ty)=>{const k=ty*MW+tx;let f=N.fields.get(k);if(f)return f;f=new Int32Array(MW*MH).fill(1e8);if(g[k]!==0)return f;const Q=[];let head=0;f[k]=0;const B=[[k]];
  for(let c=0;c<B.length;c++){const l=B[c];if(!l)continue;for(let i=0;i<l.length;i++){const n=l[i];if(f[n]!==c)continue;const x=n%MW,y=n/MW|0;for(let j=0;j<8;j++){const ex=NX[j],ey=NY[j],q=n+ey*MW+ex;if(g[q]!==0)continue;if(j>3&&(g[n+ex]!==0||g[n+ey*MW]!==0))continue;const w=c+(j>3?14:10)+N.edge[q];if(w<f[q]){f[q]=w;(B[w]||(B[w]=[])).push(q)}}}B[c]=null}
  if(N.fields.size>900)N.fields.clear();N.fields.set(k,f);return f};
 N.edge=new Uint8Array(MW*MH);for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++)if(!g[y*MW+x]){let c=0;for(let j=0;j<8;j++)if(g[(y+NY[j])*MW+x+NX[j]])c++;N.edge[y*MW+x]=c?3:0}
 N.free=(x,y)=>{x=clamp(x|0,1,MW-2);y=clamp(y|0,1,MH-2);if(!g[y*MW+x])return[x,y];for(let r=1;r<9;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r){const X=x+i,Y=y+j;if(X>0&&Y>0&&X<MW-1&&Y<MH-1&&!g[Y*MW+X])return[X,Y]}return[x,y]};
 N.dist=(x0,y0,x1,y1)=>{const a=N.free(x0,y0),b=N.free(x1,y1);return N.field(b[0],b[1])[a[1]*MW+a[0]]/10};
 // can a body walk straight from here to there
 N.walk=(x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy),n=Math.ceil(d/.3),ox=-dy/(d||1)*.33,oy=dx/(d||1)*.33;for(let i=1;i<=n;i++){const t=i/n,x=x0+dx*t,y=y0+dy*t;if(N.solid(x+ox,y+oy)||N.solid(x-ox,y-oy))return false}return true};
 // nearby separate standing spots
 N.spread=(x,y,n)=>{const s=N.free(x,y),out=[],seen=new Set([s[1]*MW+s[0]]),q=[s];while(q.length&&out.length<n){const c=q.shift();if(out.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1])>1.3))out.push(c);for(let j=0;j<4;j++){const X=c[0]+NX[j],Y=c[1]+NY[j],k=Y*MW+X;if(!seen.has(k)&&!g[k]){seen.add(k);q.push([X,Y])}}}while(out.length<n)out.push(s);return out};
 const tS=N.free(m.t[0]+m.t[2]/2,m.t[1]+m.t[3]/2),cS=N.free(m.ct[0]+m.ct[2]/2,m.ct[1]+m.ct[3]/2);N.tS=tS;N.cS=cS;
 const cov=(x,y)=>{let c=0;for(let j=0;j<8;j++)if(g[(y+NY[j])*MW+x+NX[j]])c++;return c};
 N.sites={};for(const s of["A","B"]){const r=m[s],S={r,c:[r[0]+r[2]/2,r[1]+r[3]/2],routes:m.routes[s].map(([n,p])=>({n,p:p.map(q=>N.free(q[0],q[1]))})),smoke:m.smoke[s]};N.sites[s]=S;
  S.doors=S.routes.map(q=>q.p[q.p.length-1]);const cand=[];
  for(let y=Math.max(1,r[1]-3);y<Math.min(MH-1,r[1]+r[3]+3);y++)for(let x=Math.max(1,r[0]-4);x<Math.min(MW-1,r[0]+r[2]+4);x++)if(!g[y*MW+x]&&N.field(cS[0],cS[1])[y*MW+x]<1e8){const dT=N.field(tS[0],tS[1])[y*MW+x];cand.push([x,y,cov(x,y),dT])}
  const pick=(score,n,gap)=>{const l=cand.map(c=>[c,score(c)]).filter(q=>q[1]>-90).sort((a,b)=>b[1]-a[1]),o=[];for(const[c]of l){if(o.every(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>gap))o.push([c[0],c[1]]);if(o.length>=n)break}return o};
  const inR=c=>c[0]>=r[0]&&c[1]>=r[1]&&c[0]<r[0]+r[2]&&c[1]<r[1]+r[3];
  // where the bomb goes: inside, some cover, closer to the middle
  S.plants=pick(c=>inR(c)?-Math.hypot(c[0]+.5-S.c[0],c[1]+.5-S.c[1])*.6+Math.min(3,c[2])*.9:-99,3,3);S.plant=S.plants[0];
  S.holds=[];S.doors.forEach((d,i)=>{const v=pick(c=>{const D=Math.hypot(c[0]-d[0],c[1]-d[1]);if(D<5||D>19||!N.los(c[0]+.5,c[1]+.5,d[0]+.5,d[1]+.5))return-99;let e=0;for(let a=0;a<16;a++)e+=N.ray(c[0]+.5,c[1]+.5,Math.cos(a*TAU/16),Math.sin(a*TAU/16),16);return Math.min(4,c[2])*1.6-e*.045-Math.abs(D-10)*.12+(inR(c)?1:0)},4,2.6);v.forEach(q=>S.holds.push({x:q[0]+.5,y:q[1]+.5,look:[d[0]+.5,d[1]+.5],door:i}))});
  S.post=pick(c=>{const D=Math.hypot(c[0]-S.plant[0],c[1]-S.plant[1]);if(D<4||D>15||!N.los(c[0]+.5,c[1]+.5,S.plant[0]+.5,S.plant[1]+.5))return-99;return Math.min(4,c[2])*1.2-c[3]*.004-Math.abs(D-9)*.1},6,3).map(q=>({x:q[0]+.5,y:q[1]+.5}));
  // hide just before each door, out of sight of the holders
  S.stage=S.routes.map((q,i)=>{const d=S.doors[i];let k=q.p.length-2,c=d.slice(),best=null;for(let n=0;n<18;n++){if(k>0&&Math.hypot(c[0]-q.p[k][0],c[1]-q.p[k][1])<2)k--;const f=N.field(q.p[Math.max(0,k)][0],q.p[Math.max(0,k)][1]);let b=null,bv=f[c[1]*MW+c[0]];for(let j=0;j<8;j++){const X=c[0]+NX[j],Y=c[1]+NY[j];if(!g[Y*MW+X]&&f[Y*MW+X]<bv){bv=f[Y*MW+X];b=[X,Y]}}if(!b)break;c=b;if(n>=2){const seen=S.holds.filter(h=>N.los(h.x,h.y,c[0]+.5,c[1]+.5)).length;if(!best||seen<best.s)best={s:seen,c};if(!seen)break}}return best?best.c:d})}
 N.mid=N.free(m.mid[0],m.mid[1]);N.midR=m.routes.M[0][1].map(p=>N.free(p[0],p[1]));
 {const e=N.midR[N.midR.length-1],o=[];for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++)if(!g[y*MW+x]){const D=Math.hypot(x-N.mid[0],y-N.mid[1]);if(D>9)continue;const E2=Math.hypot(x-e[0],y-e[1]);if(E2<7||!N.los(x+.5,y+.5,e[0]+.5,e[1]+.5))continue;if(N.dist(x,y,cS[0],cS[1])>N.dist(x,y,tS[0],tS[1])+4)continue;o.push([cov(x,y)*1.2-D*.25-Math.max(0,E2-18)*.3,x,y])}
  o.sort((a,b)=>b[0]-a[0]);N.midH=[];for(const q of o){if(N.midH.every(h=>Math.hypot(h.x-q[1],h.y-q[2])>2.6))N.midH.push({x:q[1]+.5,y:q[2]+.5,look:[e[0]+.5,e[1]+.5]});if(N.midH.length>=4)break}if(!N.midH.length)N.midH.push({x:N.mid[0]+.5,y:N.mid[1]+.5,look:[e[0]+.5,e[1]+.5]})}
 return N}
const NX=[1,-1,0,0,1,1,-1,-1],NY=[0,0,1,-1,1,-1,1,-1];
