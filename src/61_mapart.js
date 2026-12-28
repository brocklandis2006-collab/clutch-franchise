// ===== Map pictures: 1536 x 960 art pixels, drawn once per map =====
const TH={
 desert:{f:["#c9a26b","#bf9760","#d3ae78"],s:["#b98a52","#ad7f48","#c59860"],w:["#8d5f3a","#7c5231","#9f6e46"],r:"#c48c5a",b:["#a8713f","#8c5a30","#6d4424"],v:"#5a3b25",pat:"sand",crate:["#a8733a","#8a5a2a","#d09a58"],alt:["#5f7a6a","#46604f","#86a592"],deco:"roof",paint:"#8c3f22",glow:0},
 docks:{f:["#7c8794","#747f8c","#858f9c"],s:["#6a7683","#626e7b","#74808d"],w:["#3a4a5e","#334255","#435469"],r:"#6d86a3",b:["#4d6076","#405268","#2e3d50"],v:"#1b2737",pat:"conc",crate:["#c4502e","#9c3a1e","#e87c54"],alt:["#2f7d9c","#205d77","#57a9c8"],deco:"water",paint:"#f2c53d",glow:0},
 snow:{f:["#dfe8f2","#d5e0ec","#e8f0f8"],s:["#c6d4e3","#bccbdb","#d0dcea"],w:["#6a7f98","#5f748d","#768ba4"],r:"#f6fbff",b:["#4a5d76","#3d4f67","#2f3f55"],v:"#33455c",pat:"snow",crate:["#4a7a99","#355f7b","#74a5c4"],alt:["#b8562f","#90401f","#dd7d52"],deco:"snow",paint:"#2f6fc0",glow:0},
 city:{f:["#3b3f55","#363a4f","#42465d"],s:["#4a3f5f","#443957","#514668"],w:["#23263a","#1f2234","#282c42"],r:"#5a5f86",b:["#343a5c","#2b304e","#1f233b"],v:"#141627",pat:"asph",crate:["#6b5a8a","#50426b","#9180b5"],alt:["#2e7f78","#1f5e58","#4fb3aa"],deco:"neon",paint:"#ff4fa0",glow:1},
 jungle:{f:["#7d8468","#747b5f","#878e72"],s:["#8d8a72","#848169","#98957d"],w:["#3f5a3a","#375033","#486541"],r:"#7fa35c",b:["#6b6a58","#58584a","#434439"],v:"#223521",pat:"slab",crate:["#8a8672","#6d6a58","#aca890"],alt:["#7a5a34","#5e4425","#a07a4a"],deco:"trees",paint:"#e8d06a",glow:0},
 factory:{f:["#6f6a66","#67625e","#78736f"],s:["#5c5f68","#555861","#666973"],w:["#3b3634","#34302e","#433d3b"],r:"#8a7466",b:["#7a4a34","#643a28","#4a2a1d"],v:"#201c1b",pat:"plate",crate:["#c79a2e","#9d761d","#ecc25a"],alt:["#5a6b7c","#455462","#8194a6"],deco:"pipes",paint:"#ff8a2b",glow:0},
 airport:{f:["#a9adb8","#9fa4b0","#b4b8c2"],s:["#8f98ab","#8790a4","#98a1b3"],w:["#46506a","#3f4861","#505b77"],r:"#c9d2e4",b:["#d8d3cb","#c3beb6","#8d8a88"],v:"#2a3047",pat:"tile",crate:["#3f7fb5","#2f628e","#7ab2de"],alt:["#c98a35","#9f6a22","#ecb668"],deco:"water",paint:"#f0c030",glow:0},
 metro:{f:["#6d7270","#656a68","#767b78"],s:["#5d6a66","#56625e","#66736e"],w:["#23302f","#1f2a29","#2a3938"],r:"#8fae9f",b:["#dfe3d6","#c9cfc0","#7d8a80"],v:"#0f1716",pat:"tile",crate:["#a83e34","#822c25","#d9695c"],alt:["#3f6f8f","#2f556f","#6da0c0"],deco:"pipes",paint:"#ffd23f",glow:1},
 fair:{f:["#5a4a52","#53444c","#62525a"],s:["#6a4a4a","#614343","#745353"],w:["#3a2348","#331e40","#442a54"],r:"#d9b45a",b:["#8f3352","#76284a","#501a38"],v:"#170f22",pat:"plank",crate:["#c0392b","#93281d","#ec6d5c"],alt:["#2f7fa8","#225f80","#5fb0d8"],deco:"tents",paint:"#ffd23f",glow:1},
 rig:{f:["#59646b","#525d64","#626e75"],s:["#5f5a50","#575248","#696458"],w:["#2a343c","#252e35","#323d46"],r:"#d8a02c",b:["#8a4a2e","#743c25","#4c2618"],v:"#0b1a26",pat:"plate",crate:["#c96a2a","#9c4e1c","#eb9a58"],alt:["#3f7f8f","#2e616e","#6fb0be"],deco:"pipes",paint:"#ffd23f",glow:1},
 site:{f:["#a7a49b","#9d9a91","#b1aea5"],s:["#9b9484","#918a7a","#a59e8e"],w:["#6b6a66","#62615d","#757470"],r:"#d9d5c8",b:["#b5b1a4","#a5a194","#76736a"],v:"#7fa6c4",pat:"conc",crate:["#d08a2a","#a56a1a","#f0b65e"],alt:["#c4502e","#9c3a1e","#e87c54"],deco:"pipes",paint:"#e8641e",glow:0},
 hotel:{f:["#d8cdb8","#cec3ae","#e2d8c4"],s:["#9c3a40","#903338","#a84449"],w:["#5a3a2c","#503326","#654434"],r:"#e8c25a",b:["#7d3640","#6f2e38","#4e1c26"],v:"#1f1410",pat:"tile",crate:["#8a5a34","#6c4424","#b88452"],alt:["#2f6a5a","#235044","#58a08c"],deco:"water",paint:"#ffe9a8",glow:0},
 village:{f:["#b9a58c","#af9b82","#c3b097"],s:["#a8937c","#9e8972","#b39e87"],w:["#a5502f","#944527","#b65f3b"],r:"#d98558",b:["#d9c39c","#c4ad86","#a18b66"],v:"#6d3018",pat:"cobble",crate:["#8a5f38","#6c4826","#b0824f"],alt:["#4f7a4a","#3b5f37","#76a56f"],deco:"tiles",paint:"#7a2437",glow:0}};
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const LET={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"]};
const MAPPIC=new Map();
function mapPic(id,d3){const key=d3?id+"|3":id;let c=MAPPIC.get(key);if(c)return c;const N=nav(id),m=N.m,T=TH[m.theme],g=N.g,W=MW*16,H=MH*16;c=mkCv(W,H);const x2=c.getContext("2d"),im=x2.createImageData(W,H),D=im.data;const F=T.f.map(hx),S=T.s.map(hx),WL=T.w.map(hx),RM=hx(T.r),BR=T.b.map(hx),VD=hx(T.v);
 const hs=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},solid=(x,y)=>x<0||y<0||x>=MW||y>=MH||g[y*MW+x]===1;
 const far=new Float32Array(MW*MH);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(solid(x,y)){let d=9;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(!solid(x+i,y+j)&&x+i>0)d=Math.min(d,Math.max(Math.abs(i),Math.abs(j)));far[y*MW+x]=d}
 const pit=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&g[y*MW+x]===4,HT=(x,y)=>x<0||y<0||x>=MW||y>=MH?0:N.ht[y*MW+x];const PT={desert:['#3fa7a0','#2f8b87','#8fe0d2'],docks:['#1b4468','#163a5a','#4f86ad'],snow:['#5fb4dd','#4a9cc7','#d5f3ff'],city:['#1c2c4c','#16233f','#ff4fa0'],jungle:['#2f7f78','#276a66','#8fd6b8'],factory:['#c8501c','#9c3511','#ffc04a'],village:['#3f7fae','#336a94','#a9d8ee'],airport:['#6f86a8','#617799','#c4d8f0'],metro:['#1c2322','#161c1b','#59706a'],fair:['#2b3f7a','#22336a','#ff7ac0'],rig:['#12303f','#0d2532','#4f8a9a'],site:['#86aecb','#7ba4c2','#c9dfee'],hotel:['#3fa7b8','#33929f','#b4eef0']}[m.theme].map(hx);const inR=(r,x,y)=>x>=r[0]&&y>=r[1]&&x<r[0]+r[2]&&y<r[1]+r[3];
 const put=(X,Y,c,k)=>{const o=(Y*W+X)*4;D[o]=clamp(c[0]*k,0,255);D[o+1]=clamp(c[1]*k,0,255);D[o+2]=clamp(c[2]*k,0,255);D[o+3]=255};
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const x=X>>4,y=Y>>4,u=X&15,v=Y&15,b=PXB[(Y&3)*4+(X&3)];
  if(pit(x,y)){// water, ice, lava: you can see and shoot over it, not cross it
   const tp=!pit(x,y-1),lf=!pit(x-1,y),rt=!pit(x+1,y),bt=!pit(x,y+1);if(tp&&v<9){put(X,Y,v<2?RM:BR[(v>>2)%2],v>6?.6:1);continue}if((lf&&u<2)||(rt&&u>13)||(bt&&v>13)){put(X,Y,RM,(lf&&u===1)||(rt&&u===14)||(bt&&v===14)?.55:.95);continue}
   const w=Math.sin(Y*.55+Math.sin(X*.09)*2.2+Math.sin(X*.031+Y*.04)*2),q=hs(X>>2,Y>>1);const c=PT[w>.86&&q>.35?2:w>.2?0:1];put(X,Y,c,tp&&v<13?.72:m.theme==="factory"&&q>.8?1.25:1);continue}
  if(!solid(x,y)){const site=inR(m.A,x,y)||inR(m.B,x,y),P=site?S:F,n=hs(X>>1,Y>>1);let c=P[n<.12?1:n>.9?2:0],k=1;
   if(T.pat==="conc"){if(((X)%48)===0||((Y)%48)===0)k=.84;else if((X%48)===1||(Y%48)===1)k=1.06;if(hs(X>>4,Y>>3)>.965&&hs(X,Y)>.4)k*=.9}
   else if(T.pat==="sand"){const w=Math.sin((Y+Math.sin(X*.05)*7)*.42+hs(X>>6,Y>>6)*6);if(w>.93)k=.94;if(n>.985)k=.8;if(site&&((X%32)===0||(Y%32)===0))k=.86}
   else if(T.pat==="snow"){if(n>.96)k=1.05;const q=Math.sin(X*.045)+Math.sin(Y*.06+X*.02);if(q>1.1+b*.5)k=.955;if(site&&((X%32)===0||(Y%32)===0))k=.9}
   else if(T.pat==="asph"){if(n>.95)k=1.13;if(n<.05)k=.86;if(site&&((X+Y)%32<2))k=1.13;if(!site&&hs(X>>5,Y>>5)>.9&&b<.35)k=.88}
   else if(T.pat==="slab"){const r=Y>>4,ox=(X+(r%2)*13)|0;if((Y&15)===0||(ox%26)===0)k=.78;else if((Y&15)===1||(ox%26)===1)k=1.08;if(hs((X>>3)+7,Y>>3)>.88&&n>.35)c=n>.7?[104,132,72]:[88,114,62]}
   else if(T.pat==="plate"){if((X%32)===0||(Y%32)===0)k=.76;else if((X%32)===1||(Y%32)===1)k=1.12;const a=X%32,d=Y%32;if((a===4||a===28)&&(d===4||d===28))k=1.3;if(hs(X>>5,Y>>5)>.8&&(X+Y)%6<1)k*=.9}
   else if(T.pat==="tile"){const e=(X%16)===0||(Y%16)===0;if(e)k=.86;else if((X%16)===1||(Y%16)===1)k=1.07;if((((X>>4)+(Y>>4))&1)&&!e)k*=.965;if(hs(X>>4,Y>>4)>.94&&n>.3)k*=.9}
   else if(T.pat==="plank"){const r=Y>>3,ox=X+hs(r,3)*64|0;if((Y&7)===0)k=.74;else if((Y&7)===1)k=1.08;if(ox%46===0)k=.72;k*=.93+hs(ox/46|0,r)*.14;if(ox%46===3&&(Y&7)===3)k=.66}
   else if(T.pat==="cobble"){const r=Y>>3,ox=X+(r%2)*5;if((Y&7)===0||(ox%10)===0)k=.8;else if((Y&7)===1)k=1.07;k*=.95+hs(ox/10|0,r)*.1}
   // shade next to walls
   let sh=0;if(solid(x,y-1))sh=Math.max(sh,1-v/9);if(solid(x-1,y))sh=Math.max(sh,(1-u/6)*.75);if(!solid(x,y-1)&&!solid(x-1,y)&&solid(x-1,y-1))sh=Math.max(sh,(1-Math.max(u/6,v/9))*.8);if(sh>0)k*=1-.42*(sh>b*.9?.9:.35)*Math.min(1,sh+.4);
   // raised floors catch the light and end in a small cliff; ramps are steps
   const h=HT(x,y);if(h===1){k*=1.1;c=[lerp(c[0],255,.08),lerp(c[1],246,.07),lerp(c[2],225,.03)];const lo=(a,b)=>!solid(a,b)&&!pit(a,b)&&HT(a,b)<.5;if(d3&&lo(x,y+1)&&v>13){c=RM;k=1.12}else if(!d3&&lo(x,y+1)&&v>=6){const vv=v-6,bk=((vv%4)===3||((X+((vv>>2)%2)*4)%8)===0);c=vv===0?RM:bk?BR[2]:BR[0];k=vv===0?1.15:vv>7?.7:.95}else if((lo(x+1,y)&&u>13)||(lo(x-1,y)&&u<2)||(lo(x,y-1)&&v<2)){c=RM;k=u===15||u===0?.7:1.1}}
   else if(h===.5){const vt=[[0,-1],[0,1],[0,-2],[0,2]].some(([a,b])=>HT(x+a,y+b)===1),hz=[[-1,0],[1,0],[-2,0],[2,0]].some(([a,b])=>HT(x+a,y+b)===1),d=vt&&!(HT(x-1,y)===1||HT(x+1,y)===1)?1:hz?0:1,q=d?Y%6:X%6;k*=q===0?.58:q===1?1.24:q>3?.94:1.06}
   else if(!solid(x,y-1)&&HT(x,y-1)===1&&v<6)k*=.62+v*.055;else if(!solid(x-1,y)&&HT(x-1,y)===1&&u<4)k*=.74;
   put(X,Y,c,k)}
  else{const op=!solid(x,y+1),fd=far[y*MW+x];
   if(!d3&&op&&v>=5){// the wall's front
    const vv=v-5,brk=T.pat==="snow"||T.pat==="asph"||T.pat==="conc"?(X%16===0||vv===5):((vv%4)===3||((X+((vv>>2)%2)*4)%8)===0);let c=brk?BR[2]:hs((X+((vv>>2)%2)*4)>>3,(y*4+(vv>>2)))>.75?BR[1]:BR[0],k=vv===0?1.22:vv>9?.72:1;put(X,Y,c,k)}
   else{let c=WL[hs(X>>1,Y>>1)<.1?1:0],k=1;const N1=!solid(x,y-1),Ea=!solid(x+1,y),We=!solid(x-1,y);const e=(N1&&v<2)||(Ea&&u>13)||(We&&u<2)||(op&&(d3?v>=13:v>=3))||(!solid(x+1,y-1)&&u>13&&v<2)||(!solid(x-1,y-1)&&u<2&&v<2)||(!solid(x+1,y+1)&&u>13&&v>13)||(!solid(x-1,y+1)&&u<2&&v>13);
    if(e){c=RM;if(Ea&&u===15)k=.8}else{const dk=clamp((fd-1.4)/2.2,0,1);if(T.deco==="tiles"){const a=(X+((Y>>2)%2)*3)%6;k=(Y%4===3||a===0)?.84:1.02}else if(T.deco==="water"&&fd>=3){c=[27,58,92];const w=Math.sin(Y*.8+Math.sin(X*.12)*2.5);k=w>.9?1.5:1}else if(T.deco==="snow"){k=.98+hs(X>>2,Y>>2)*.05}
     c=[lerp(c[0]*k,VD[0],dk*.75),lerp(c[1]*k,VD[1],dk*.75),lerp(c[2]*k,VD[2],dk*.75)];k=1}
    put(X,Y,c,k)}}}
 x2.putImageData(im,0,0);const q=(col,x,y,w=1,h=1)=>{x2.fillStyle=col;x2.fillRect(x,y,w,h)},R=mkRng(m.id.length*77+m.id.charCodeAt(1));
 // things on the roofs
 for(let y=1;y<MH-3;y++)for(let x=1;x<MW-3;x++){let ok=true;for(let j=0;j<2&&ok;j++)for(let i=0;i<2;i++)if(!solid(x+i,y+j)||far[(y+j)*MW+x+i]<1||!solid(x+i,y+j+1)){ok=false;break}if(!ok||R()>.03)continue;const X=x*16+4,Y=y*16+3,f=far[y*MW+x],a=clamp(1.15-f*.17,.35,1);x2.globalAlpha=a;
  if(T.deco==="trees"){const r=9+R.i(5);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j)+Math.sin(Math.atan2(j,i)*7+x)*1.4;if(d<r)q(d>r-1.6?"#1c3018":(i+j<-r*.5?(hs(i,j)>.4?"#6fa04a":"#8abb5c"):hs(i+9,j)>.6?"#4a7a36":"#3a6329"),X+12+i,Y+10+j)}}
  else if(T.deco==="snow"){q("#e9f2fa",X,Y+4,22,14);q("#c3d3e4",X,Y+14,22,4);q("#fff",X+2,Y+4,14,3)}
  else if(T.deco==="neon"){const c=R.pick(["#ff4fa0","#1ff0e0","#ffd23f","#8a7bff"]),t=R.i(3);q("#0d0f1c",X-1,Y+3,26,12);x2.globalAlpha=a*.35;q(c,X-3,Y+1,30,16);x2.globalAlpha=a;q("#12142a",X,Y+4,24,10);if(t===0){q(c,X+2,Y+6,3,6);q(c,X+7,Y+6,3,6);q(c,X+12,Y+6,9,2);q(c,X+12,Y+10,6,2)}else if(t===1){q(c,X+3,Y+8,18,2);q(c,X+6,Y+6,2,6);q(c,X+15,Y+6,2,6)}else{for(let i=0;i<4;i++)q(c,X+2+i*6,Y+6,4,6)}}
  else if(T.deco==="pipes"){const l=20+R.i(8);q("#1a1716",X-1,Y+4,l+2,7);q("#8f7f74",X,Y+5,l,5);q("#c2b2a5",X,Y+5,l,1);q("#5c4f47",X+5,Y+4,3,7);q("#5c4f47",X+l-6,Y+4,3,7);if(R()<.5){q("#1a1716",X+9,Y-3,9,8);q("#c0392b",X+10,Y-2,7,6);q("#e8705f",X+10,Y-2,7,1)}}
  else if(T.deco==="water"){if(f<3){q("#1a2433",X,Y+2,20,14);q("#5d7188",X+1,Y+3,18,12);q("#7f96af",X+1,Y+3,18,2);for(let i=0;i<4;i++)q("#3a4a5e",X+3+i*4,Y+7,2,6)}else if(R()<.4){q("#e9eef5",X,Y+6,18,6);q("#c4502e",X+2,Y+11,14,3);q("#2f7d9c",X+6,Y+3,6,4)}}
  else if(T.deco==="tents"){if(R()<.7){const c=R.pick(["#ffd23f","#ff5a8a","#5fd0ff","#7be07a"]);for(let i=0;i<6;i++){q("#120b1c",X+i*4,Y+8+(i%2)*2,4,4);q(i%2?c:"#fff1c8",X+1+i*4,Y+9+(i%2)*2,2,2)}}else{q("#2a1836",X,Y+3,20,12);q("#5a3a6a",X+1,Y+4,18,2);q("#1a0f24",X+4,Y+8,12,5)}}
  else if(T.deco==="roof"){if(R()<.5){q("#4a2f1c",X,Y+2,22,15);const c=R.pick(["#c0503a","#3f7f8f","#d8a83a"]);for(let i=0;i<5;i++){q(i%2?"#f0e2c0":c,X+1+i*4,Y+3,4,13)}}else{q("#5d3c25",X+2,Y+3,16,13);q("#b88455",X+3,Y+4,14,11);q("#3b2415",X+6,Y+7,8,6)}}
  else{if(R()<.6){q("#5a2412",X+3,Y,12,16);q("#c9a27a",X+4,Y+1,10,12);q("#3b1a10",X+6,Y+3,6,5)}else{for(let j=0;j<14;j++)for(let i=0;i<20;i++)if(hs(i+x,j+y)>.35)q(hs(i,j+x)>.6?"#7a9c4a":"#54783a",X+i,Y+j)}}
  x2.globalAlpha=1;x+=2}
 // site paint
 for(const s of["A","B"]){const r=m[s],z=7,w=5*z,h=7*z,cx=Math.round((r[0]+r[2]/2)*16-w/2),cy=Math.round((r[1]+r[3]/2)*16-h/2);x2.globalAlpha=T.glow?.55:.42;for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(LET[s][j][i]==="1")for(let b=0;b<z;b++)for(let a=0;a<z;a++){const X=cx+i*z+a,Y=cy+j*z+b;if(g[(Y>>4)*MW+(X>>4)]===0&&hs(X,Y)>.13)q(T.paint,X,Y)}
  const Q=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+i,Y=y+j;if(g[(Y>>4)*MW+(X>>4)]===0&&(X+Y)%10<6)q(T.paint,X,Y)}},X0=r[0]*16+8,Y0=r[1]*16+8,W0=r[2]*16-16,H0=r[3]*16-16;Q(X0,Y0,W0,3);Q(X0,Y0+H0-3,W0,3);Q(X0,Y0,3,H0);Q(X0+W0-3,Y0,3,H0);x2.globalAlpha=1}
 // boxes
 const C1=T.crate,C2=T.alt;if(!d3)m.tall.forEach((r,i)=>{const X=r[0]*16,Y=r[1]*16,w=r[2]*16,h=r[3]*16,K=i%3===1?C2:C1,up=7;x2.globalAlpha=.32;q("#000",X+w,Y+4,5,h-2);q("#000",X+3,Y+h,w+1,4);x2.globalAlpha=1;q("#12151f",X-1,Y-up-1,w+2,h+up+2);q(K[0],X,Y-up,w,h-4);q(K[2],X,Y-up,w,2);q(K[2],X,Y-up,2,h-4);q(K[1],X+w-2,Y-up+2,2,h-6);const fy=Y+h-up-4,fh=up+4;q(K[1],X,fy,w,fh);q(bvShade(K[1],-.3),X,fy+fh-2,w,2);q(K[2],X,fy,w,1);
   if(m.theme==="docks"||m.theme==="snow"){for(let k=4;k<w-2;k+=4){q(K[1],X+k,Y-up+3,1,h-9);q(bvShade(K[1],-.25),X+k,fy+2,1,fh-3)}}else if(m.theme==="jungle"){q(K[1],X+5,Y-up+5,w-10,1);q(K[1],X+5,Y-up+h-12,w-10,1);q("#6f8f4a",X+2,Y-up+1,7,3);q("#6f8f4a",X+w-8,Y-up+h-10,6,4)}
   else{for(let k=8;k<w;k+=8)q(K[1],X+k,Y-up+2,1,h-7);q(bvShade(K[1],-.25),X+4,fy+3,w-8,1);q(K[1],X+3,Y-up+3,w-6,1);q(K[1],X+3,Y-up+h-9,w-6,1)}});
 if(!d3)m.low.forEach((r,i)=>{const X=r[0]*16,Y=r[1]*16,w=r[2]*16,h=r[3]*16;x2.globalAlpha=.3;q("#000",X+2,Y+h-2,w,4);x2.globalAlpha=1;
  if(r[2]*r[3]===1){const K=i%2?C1:C2;q("#12151f",X+2,Y,12,16);q(K[0],X+3,Y+1,10,14);q(K[2],X+3,Y+1,10,4);q(K[1],X+4,Y+2,8,2);q(K[1],X+11,Y+5,2,10);q(bvShade(K[1],-.2),X+3,Y+8,10,1);q(bvShade(K[1],-.2),X+3,Y+13,10,1);q(K[2],X+5,Y+5,1,9)}
  else{const s=m.theme==="snow"?["#8fa3b8","#b4c6d8","#6a7f96"]:m.theme==="city"?["#54587a","#7a7fa8","#3a3e5c"]:["#a8946a","#c9b588","#7f6d49"];const hor=w>h;q("#12151f",X+1,Y+1,w-2,h-1);const nx=hor?w/8:(w-4)/6,ny=hor?2:h/6;for(let j=0;j<Math.floor(ny);j++)for(let k=0;k<Math.floor(hor?w/8:2);k++){const bx=X+2+k*(hor?8:6)+(hor&&j%2?1:0),by=Y+2+j*(hor?6:5);const bw=Math.min(hor?7:6,X+w-2-bx);if(bw>1){q(s[0],bx,by,bw,5);q(s[1],bx,by,bw,1);q(s[2],bx,by+4,bw,1);q(s[2],bx+bw-1,by,1,5)}}}});
 dress(x2,N,T,q,R,hs,solid,far,d3);
 MAPPIC.set(key,c);c.lv={1:c};return c}
const picLv=(c,k)=>c.lv[k]||(c.lv[k]=up4(c,k));
// a small preview for menus
function mapThumb(id,w){const p=mapPic(id),c=mkCv(w,Math.round(w*.625)),g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(p,0,0,c.width,c.height);c.className="mthumb";return c}
