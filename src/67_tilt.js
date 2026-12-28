// ===== The 2.5D camera: the ground is seen at an angle and everything on it has height =====
// 16 picture pixels a tile across, 12 down. Walls stand 22 pixels tall, a raised floor 8, crates 17, low cover 9.
const TILT={T:.75,D:12,W:22,E:8,C:17,L:9,O:46,S:34};
const TILTPIC=new Map(),V12=[0,1,3,4,5,7,8,9,11,12,13,15];
function tiltPic(id){let P=TILTPIC.get(id);if(P)return P;const flat=mapPic(id,1),N=nav(id),m=N.m,T=TH[m.theme],g=N.g,W=MW*16,{D,O,S}=TILT,H=MH*D+O,fd=flat.getContext("2d").getImageData(0,0,W,MH*16).data;
 const base=mkCv(W,H),bg=base.getContext("2d"),bi=bg.createImageData(W,H),B=bi.data,at=mkCv(W,MH*S),ag=at.getContext("2d"),ai=ag.createImageData(W,MH*S),A=ai.data;const BR=T.b.map(hx),RM=hx(T.r),hs=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
 const K=(x,y)=>x<0||y<0||x>=MW||y>=MH?1:g[y*MW+x];const rc=new Int16Array(MW*MH).fill(-1);m.tall.forEach((r,i)=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++)if(K(x,y)===2)rc[y*MW+x]=i});m.low.forEach((r,i)=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++)if(K(x,y)===3)rc[y*MW+x]=i});
 const C1=T.crate.map(hx),C2=T.alt.map(hx),SB=(m.theme==="snow"?["#8fa3b8","#b4c6d8","#6a7f96"]:m.theme==="city"?["#54587a","#7a7fa8","#3a3e5c"]:["#a8946a","#c9b588","#7f6d49"]).map(hx),mul=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],soft=T.pat==="snow"||T.pat==="asph"||T.pat==="conc"||T.pat==="plate";
 // the front of a wall, d pixels below its top edge
 const face=(X,ty,d)=>{const x=X>>4,u=X&15;if(d<2)return mul(RM,d?.98:1.12);if(d===2)return mul(BR[2],.8);let c,k=1.06-d*.012;if(soft){const p=(x+ty)%3;c=u===0||d===12?BR[2]:u===1||d===13?mul(BR[0],1.14):hs(X>>2,(ty*22+d)>>1)>.93?BR[1]:BR[0];if(p===0&&d>14&&d<19)c=((u+d)%6)<2?BR[1]:c}else{const r=d>>2;c=(d&3)===3||((X+(r%2)*4)%8)===0?BR[2]:hs((X+(r%2)*4)>>3,ty*6+r)>.72?BR[1]:hs((X+(r%2)*4)>>3,ty*6+r)<.12?mul(BR[0],1.1):BR[0]}if(d>=TILT.W-3)k*=.7;if(u===0&&K(x-1,ty)!==1)k*=1.2;if(u===15&&K(x+1,ty)!==1)k*=.66;return mul(c,k)};
 const box=(X,gy,k,d)=>{// top (d<0) or front of a crate or low cover
  const x=X>>4,y=gy/D|0,i=rc[y*MW+x],r=(k===2?m.tall:m.low)[i];if(!r)return[90,90,90];const u=X-r[0]*16,w=r[2]*16,v=gy-r[1]*D,h=r[3]*D;if(k===3&&r[2]*r[3]>1){const hor=w>h;if(d<0){const a=hor?u%8:u%6,b=v%6;return b===5||a===7?SB[2]:b===0?mul(SB[1],1.05):SB[1]}const b=d%5,a=(u+(d/5|0)%2*4)%8;return b===4||a===0?SB[2]:b===0?SB[1]:SB[0]}
  const C=(k===2?i%3===1:i%2===0)?C2:C1,L=k===3?2:0,R2=w-1-L;if(u===L||u===R2)return[18,21,31];
  if(k===3){if(d<0){const e=Math.hypot((u-7.5)/6,(v-5.5)/6);return e>.86?mul(C[1],.8):e>.6?C[2]:C[0]}return d%5===0?mul(C[1],.75):u<5?C[2]:u>10?mul(C[1],.85):C[0]}
  if(d<0){if(v===0||v>=h-1||u<=L+2||u>=R2-1)return C[2];if(m.theme==="docks"||m.theme==="snow")return u%4===0?C[1]:C[0];return(u%8===0||v===3||v===h-4)?C[1]:C[0]}
  if(d===0)return C[2];if(d>TILT.C-3)return mul(C[1],.6);if(m.theme==="docks"||m.theme==="snow")return u%4===0?mul(C[1],.75):u%4===1?mul(C[1],1.18):C[1];if(d===3||d===12||u<4||u>w-5)return mul(C[1],1.2);return u%8===0||Math.abs((u%24)-d*1.4)<1?mul(C[1],.72):C[1]};
 const put=(X,sy,c,row,hi)=>{if(sy<0||sy>=H)return;let o=(sy*W+X)*4;B[o]=c[0]>255?255:c[0];B[o+1]=c[1]>255?255:c[1];B[o+2]=c[2]>255?255:c[2];B[o+3]=255;if(hi){const q=sy-(row*D-TILT.W+O);if(q>=0&&q<S){o=((row*S+q)*W+X)*4;A[o]=B[(sy*W+X)*4];A[o+1]=B[(sy*W+X)*4+1];A[o+2]=B[(sy*W+X)*4+2];A[o+3]=255}}};
 const lift=new Int8Array(D);
 for(let x=0;x<MW;x++)for(let u=0;u<16;u++){const X=x*16+u;let ps=-1,pk=1,ph=TILT.W,pr=0;
  for(let y=0;y<MH;y++){let k=g[y*MW+x];if(k===5)k=0;const h1=N.ht[y*MW+x],inset=k===3&&(()=>{const r=m.low[rc[y*MW+x]];return r&&r[2]*r[3]===1&&(u<2||u>13)})();if(inset)k=0;
   for(let v=0;v<D;v++){const gy=y*D+v,fl=k===1?0:h1===1?TILT.E:h1===.5?Math.round(N.hz(x+(u+.5)/16,y+(v+.5)/D)*TILT.E/2)*2:0,h=k===1?TILT.W:k===2?fl+TILT.C:k===3?fl+TILT.L:fl,sy=gy-h+O;
    // a drop towards the camera shows the front of what was behind
    if(h<ph&&ps>=0){const n=sy-ps-1;for(let d=0;d<n;d++){const c=pk===1?face(X,pr,d):pk===2||pk===3?(d<(pk===2?TILT.C:TILT.L)?mul(box(X,pr*D+D-1,pk,d),d?.84:1):[40,40,44]):d<1?mul(RM,1.1):mul(((d&3)===3||(X+(d>>2)*4)%8===0)?BR[2]:BR[0],.98-d*.03);put(X,ps+1+d,c,pr,1)}}
    let c;if(k===2||k===3)c=box(X,gy,k,-1);else{const o=((y*16+V12[v])*W+X)*4;c=[fd[o],fd[o+1],fd[o+2]];if(h1===.5&&fl){const e=lift[v]!==fl;if(v&&e)c=mul(c,.72)}lift[Math.min(D-1,v+1)]=fl}
    put(X,sy,c,y,h>0);ps=sy;ph=h;pk=k;pr=y}}}
 bg.putImageData(bi,0,0);ag.putImageData(ai,0,0);
 // doors, windows, lamps and signs on the walls
 const R=mkRng(m.id.length*31+m.id.charCodeAt(0)),glow=(x,y,r,col,a)=>{bg.save();bg.globalCompositeOperation="lighter";const G=bg.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,col);G.addColorStop(1,"rgba(0,0,0,0)");bg.globalAlpha=a;bg.fillStyle=G;bg.translate(0,y*.25);bg.scale(1,.75);bg.fillRect(x-r,y-r,2*r,2*r);bg.restore()};
 for(let y=1;y<MH-3;y++)for(let x=1;x<MW-1;x++){if(K(x,y)!==1||K(x,y+1)!==0||K(x,y+2)!==0||N.ht[(y+1)*MW+x]||hs(x*7,y*3)>.3)continue;const q=(c,a,b,w,h)=>{bg.fillStyle=ag.fillStyle=c;bg.fillRect(x*16+a,(y+1)*D-TILT.W+O+b,w,h);ag.fillRect(x*16+a,y*S+D+b,w,h)};wallBit(q,m.theme,hs(x+31,y),R,hs,x,(r,c,a,dy=8)=>glow(x*16+8,(y+1)*D+O+dy,r,c,a))}
 // the landmark is a real object: a stack of slices with its picture on top
 {const M=m.mark,X=M[1]*16,Y=M[2]*16,w=M[3]*16,h=M[4]*16,pad=24,up=14,c=mkCv(w+pad*2,h+pad*2),cg=c.getContext("2d");cg.translate(pad-X,pad-Y);const q=(col,a,b,wd=1,hh=1)=>{cg.fillStyle=col;cg.fillRect(a,b,wd,hh)},disc=(cx,cy,rx,ry,col)=>{for(let j=-ry;j<=ry;j++){const wd=Math.floor(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry))));q(col,cx-wd,cy+j,2*wd+1,1)}};landmark(q,M,()=>{},disc);const dk=mkCv(c.width,c.height),dg=dk.getContext("2d");dg.drawImage(c,0,0);dg.globalCompositeOperation="source-atop";dg.fillStyle=bvShade(T.b[0],-.12);dg.fillRect(0,0,c.width,c.height);const L=mkCv(c.width,c.height+up),lg=L.getContext("2d");for(let i=0;i<up;i++){lg.globalAlpha=1;lg.drawImage(dk,0,up-i);lg.globalAlpha=1}lg.globalCompositeOperation="source-atop";for(let i=0;i<6;i++){lg.fillStyle=`rgba(8,10,20,${.1})`;lg.fillRect(0,(L.height-pad)*(.55+i*.075),L.width,L.height)}lg.globalCompositeOperation="source-over";lg.drawImage(c,0,0);
  P={lm:L,lx:X-pad,ly:(M[2]+M[4])*D+O-(h+pad)-up,lr:M[2]+M[4],l0:M[1],l1:M[1]+M[3]};bg.drawImage(L,P.lx,P.ly);
  // whatever stands in front of it is painted again
  for(let y=M[2]+M[4];y<Math.min(MH,M[2]+M[4]+3);y++)bg.drawImage(at,P.lx,y*S,L.width,S,P.lx,y*D-TILT.W+O,L.width,S);const cx=X+w/2,cy=(M[2]+M[4]/2)*D+O;landmark(()=>{},M,(a,b,r,col,al)=>glow(a,cy+(b-Y-h/2)*.6,r,col,al),()=>{})}
 // the cut-outs take their light from the finished picture
 ag.globalCompositeOperation="source-atop";for(let r=0;r<MH;r++)ag.drawImage(base,0,r*D-TILT.W+O,W,S,0,r*S,W,S);{const lg=P.lm.getContext("2d");lg.globalCompositeOperation="source-atop";lg.drawImage(base,-P.lx,-P.ly)}
 Object.assign(P,{base,at,H,w:W});P.b2=null;TILTPIC.set(id,P);if(TILTPIC.size>4)TILTPIC.delete(TILTPIC.keys().next().value);return P}
const TH_NEON=["#ff4fa0","#1ff0e0","#ffd23f","#8a7bff"];
// one 16 x 22 piece of wall
function wallBit(q,th,k,R,hs,x,glow){const o="#10131c";
 if(th==="fair"){const c=R.pick(TH_NEON);if(k<.5){for(let i=0;i<8;i++){q(i%2?c:"#f4ead0",i*2,3,2,5+(i%2));}q("#1a0f24",1,9,14,10);q("#ffd98a",2,10,12,7);q(c,3,13,3,4);q("#7be07a",7,14,3,3);q("#ff5a4a",11,12,2,5);glow(44,"#ffd890",.3)}else{for(let i=0;i<4;i++){q(o,i*4,6+(i%2)*2,4,4);q(["#ffd23f","#ff5a8a","#5fd0ff","#7be07a"][i],i*4+1,7+(i%2)*2,2,2)}glow(40,c,.24)}return}
 if(th==="city"){const c=R.pick(TH_NEON);q("#0d0f1c",1,3,14,12);q(c,2,4,12,1);q(c,2,13,12,1);if(k<.4){q(c,4,7,3,4);q(c,9,7,3,4)}else if(k<.7){q(c,3,7,10,1);q(c,3,10,7,1)}else{q(c,6,6,4,6);q("#0d0f1c",7,8,2,2)}glow(52,c,.3);return}
 if(k<.3){q(o,2,4,12,18);q(th==="snow"?"#3f7fae":th==="docks"?"#8f3a22":th==="factory"?"#6a5a2a":th==="airport"?"#5f7fa8":th==="metro"?"#3f6f8f":th==="rig"?"#c96a2a":th==="hotel"?"#a5803a":"#5a3a22",3,5,10,17);q("rgba(255,255,255,.22)",3,5,10,1);q("rgba(0,0,0,.28)",5,8,6,5);q("rgba(0,0,0,.28)",5,15,6,5);q("#ffd23f",11,13,1,2);q("rgba(255,255,255,.18)",2,3,12,1);return}
 if(k<.62){q(o,2,5,12,10);if(th==="desert"||th==="village"){q("#7a4a2a",3,6,10,8);q("#a86a3c",3,6,4,8);q("#a86a3c",9,6,4,8);q("#8a5530",3,9,4,1);q("#8a5530",9,9,4,1)}else{q("#ffd98a",3,6,10,8);q("#fff2c8",3,6,10,2);q(o,8,6,1,8);q(o,3,10,10,1);glow(34,"#ffc870",.22)}q("rgba(255,255,255,.25)",1,15,14,1);return}
 if(k<.8){q(o,6,4,4,6);q("#ffe9a8",7,5,2,4);q("rgba(255,240,190,.25)",4,10,8,3);glow(44,"#ffd890",th==="snow"||th==="desert"?.12:.28);return}
 if(th==="jungle"||th==="village"){for(let i=0;i<7;i++){const l=6+(hs(x,i)*13|0);q(i%2?"#5f8a3c":"#79a84a",1+i*2,1,2,l);q("#4b7232",1+i*2,l,1,2)}return}
 q(o,3,5,10,12);q(R.pick(["#c4502e","#2f7d9c","#d8a83a"]),4,6,8,10);q("#f0e8d8",5,8,6,1);q("#f0e8d8",5,11,4,1)}
Object.assign(View.prototype,{
 tilt(on){this.T=on?TILT.T:1;this.EL=on?TILT.E/16:0;this.t3=on?1:0;this.tp=on&&this.M?tiltPic(this.M.map):null},
 // how high the ground is under a spot, in tiles on the screen
 el(x,y){return this.EL?this.N.hz(x,y)*this.EL:0},
 ground(g,z,ox,oy){const P=this.tp,L=z/16>1?2:1;if(L===2&&!P.b2)P.b2=up4(P.base,2);const I=L===2?P.b2:P.base,u=z/16,p=L,oy2=oy-TILT.O*u,W=this.cv.width,H=this.cv.height,sx=Math.max(0,-ox/u),sy=Math.max(0,-oy2/u),ex=Math.min(P.w,(W-ox)/u),ey=Math.min(P.H,(H-oy2)/u);if(ex>sx&&ey>sy)g.drawImage(I,sx*p,sy*p,(ex-sx)*p,(ey-sy)*p,ox+sx*u,oy2+sy*u,(ex-sx)*u,(ey-sy)*u)},
 // paint again whatever stands between the camera and something at (x,y), hw tiles to each side
 cover(g,z,ox,oy,x,y,hw){const P=this.tp,u=z/16,r0=(y|0)+1,sx=Math.max(0,Math.floor((x-hw)*16)),ex=Math.min(P.w,Math.ceil((x+hw)*16)),w=ex-sx;if(w<1)return;const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=u<=1;for(let r=r0;r<Math.min(MH,r0+3);r++)g.drawImage(P.at,sx,r*TILT.S,w,TILT.S,ox+sx*u,oy+(r*TILT.D-TILT.W)*u,w*u,TILT.S*u);
  if(y<P.lr-.5&&y>P.lr-9&&x+hw>P.l0-1&&x-hw<P.l1+1){const a=Math.max(0,sx-P.lx),b=Math.min(P.lm.width,ex-P.lx);if(b>a)g.drawImage(P.lm,a,0,b-a,P.lm.height,ox+(P.lx+a)*u,oy+(P.ly-TILT.O)*u,(b-a)*u,P.lm.height*u)}g.imageSmoothingEnabled=s},
 // is he behind something tall?
 behind(x,y){const N=this.N,a=x|0,b=y|0;for(let r=1;r<3;r++){const k=N.g[Math.min(MH-1,b+r)*MW+a];if(k===1||(k===2&&r===1))return true}const P=this.tp;return x>P.l0-.3&&x<P.l1+.3&&y<P.lr-3&&y>P.lr-7}});
// a one-color copy of a sprite, for seeing people through walls
const SHADE=new WeakMap();function shadeSpr(s,c){let m=SHADE.get(s);if(!m)SHADE.set(s,m={});if(m[c])return m[c];const b=mkCv(s.width,s.height),g=b.getContext("2d");g.drawImage(s,0,0);g.globalCompositeOperation="source-in";g.fillStyle=c;g.fillRect(0,0,b.width,b.height);return m[c]=b}
