// ===== 16-bit headshots (from Five-Hole Franchise, now with headsets) =====
const BVW=c=>/^#(f{3}|f{6}|f[0-9a-f]f[0-9a-f]f[0-9a-f])$/i.test(c||"");
function bvShade(c,k){let r,g,b;const R=/^rgb\((\d+),\s*(\d+),\s*(\d+)/.exec(c||"");if(R){r=+R[1];g=+R[2];b=+R[3]}else{const m=/^#?([0-9a-f]{6})$/i.exec(c||"")||(/^#?([0-9a-f]{3})$/i.exec(c||"")?[0,c.replace("#","").split("").map(x=>x+x).join("")]:null);if(!m)return c;const n=parseInt(m[1],16);r=n>>16;g=n>>8&255;b=n&255}const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return`rgb(${f(r)},${f(g)},${f(b)})`}
function g3Hex(c){const R=/^rgb\((\d+),\s*(\d+),\s*(\d+)/.exec(c||"");if(R)return[R[1]/255,R[2]/255,R[3]/255];const n=parseInt((c||"#888888").slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]}
const PXB=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),ASIA=/KOR|CHN|JPN|MGL|KAZ/,LATAM=/BRA|ARG|CHI|MEX|COL|PER/,MENA=/TUR|KSA|ISR|EGY/,SEA=/THA|PHI|INA|MAS|VIE|IND/;
const FH={S:48,cache:new Map()};
function fhHash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0}
const fhSeed=p=>p.face!=null?p.face>>>0:fhHash(p.name||"?");
function fhRng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// light, base, shade, deep, lip
const FH_SKIN=[["#ffe3cb","#f5c9a6","#d99f7c","#a86b52","#c9756a"],["#fbd7b6","#eab98f","#c98e68","#94593f","#bb6a5a"],["#f0c69c","#dba677","#b57c52","#825034","#a85c4a"],["#dda878","#c18654","#966039","#653c23","#8f4a38"],["#b27a50","#935d38","#6d4026","#452717","#74392b"],["#875537","#6b3f27","#4c2b1a","#2e190f","#5a2a22"]];
// base, light, dark
const FH_HAIR={black:["#262229","#45414f","#121017"],dark:["#3d2a20","#5f4433","#231610"],brown:["#62422a","#8a6242","#3d2718"],light:["#92693d","#bd915b","#644524"],blond:["#cfa14e","#efcd80","#94702e"],pale:["#e0c587","#f8e8b8","#a88c50"],red:["#a8481f","#d6733a","#6e2b10"],gray:["#8e9299","#b9bdc4","#5f636b"],white:["#c9ccd2","#eceef2","#92969e"]};
function fhPick(v,w){let t=0;for(const k in w)t+=w[k];let x=v*t;for(const k in w)if((x-=w[k])<0)return k;return Object.keys(w)[0]}
// Each trait has its own draw, so growing older, going gray or changing style never reshuffles the rest of his face.
function fhTraits(p,o){const sd=fhSeed(p),q=k=>fhRng(sd^fhHash(k))(),nat=ASIA.test(p.nat)?"KAZ":p.nat||"CAN",age=p.age||26,G=p.pos==="G",coach=!!(o&&o.coach),enf=/Enforcer|Bruiser|Grinder/i.test(p.type||""),nord=/SWE|FIN|NOR|DEN|LAT/.test(nat),slav=/RUS|CZE|SVK|BLR|SLO/.test(nat),mix=/CAN|USA|GBR|FRA|GER|SUI|SWE|AUT/.test(nat),T={};
 T.skin=+fhPick(q("skin"),LATAM.test(nat)?{0:12,1:34,2:28,3:16,4:7,5:3}:MENA.test(nat)?{1:35,2:45,3:18,4:2}:SEA.test(nat)?{1:18,2:48,3:28,4:6}:nat==="KAZ"?{1:25,2:55,0:20}:nord&&nat!=="SWE"?{0:66,1:30,2:3,4:1}:mix?{0:46,1:32,2:8,3:5,4:5,5:4}:{0:48,1:42,2:10});const dk=T.skin>=3,hv=q("hc");
 T.hc=LATAM.test(nat)||MENA.test(nat)||SEA.test(nat)?fhPick(hv,{black:52,dark:38,brown:10}):dk?fhPick(hv,{black:85,dark:15}):nat==="KAZ"?fhPick(hv,{black:80,dark:20}):fhPick(hv,nord?{blond:30,pale:14,light:22,brown:18,dark:10,red:6}:slav?{dark:26,brown:32,light:20,blond:14,black:8}:{dark:26,brown:32,light:15,blond:13,black:8,red:6});T.hc0=T.hc;
 const gr=q("gray"),lose=q("lose");T.gray=age>=(coach?46:34)+gr*(coach?16:12);T.salt=!T.gray&&age>=31+gr*12;if(T.gray)T.hc=age>(coach?60:40)||gr<.12?"white":"gray";
 const bald=lose<(age<24?0:age<29?.03:age<33?.09:age<38?.17:coach?.32:.26),rec=!bald&&lose<(age<26?.03:age<31?.14:age<36?.32:.5);
 T.hair=bald?"bald":dk?fhPick(q("hair"),{buzz:30,fade:26,curl:20,afro:9,dread:15}):fhPick(q("hair"),coach?{crop:26,part:28,back:20,buzz:14,spike:4,flow:8}:{flow:22,crop:18,part:17,back:13,buzz:8,spike:9,curl:8,mull:8,bun:4,fringe:9});T.rec=rec&&!/afro|dread|bun|buzz|fade/.test(T.hair);
 const fb=q("beard");T.beard=coach?fhPick(fb,{none:52,stub:14,must:9,goat:8,beard:17}):age<21?(fb<.6?"none":fb<.72?"stub":fb<.78?"must":"none"):fhPick(fb,{none:34,stub:25,beard:18,goat:8,must:8,big:age>26?7:2});
 const w=p.wt||195,h=p.ht||73,bulk=Math.max(-1,Math.min(1,(w-(h-73)*5-198)/26));T.hw=9.2+bulk*.7+(q("hw")-.5)*1.3;T.hh=23+Math.round((q("hh")-.4)*2.4);T.jw=4.7+q("jw")*2.6+bulk*.5+(enf?.5:0);T.je=1.35+q("je")*1.3;T.neck=5.6+bulk*.9+q("neck")*.6;T.sh=20.5+bulk*1.3;
 T.eye=dk||T.hc0==="black"?fhPick(q("eye"),{brown:88,hazel:12}):fhPick(q("eye"),nord?{blue:56,green:16,gray:14,brown:14}:{blue:32,green:14,gray:8,brown:32,hazel:14});T.ed=4+(q("ed")<.4?1:0);T.es=q("es");T.brow=q("brow")<.35?2:1;const bv=q("ba");T.ba=enf?1:bv<.3?1:bv<.45?-1:0;T.uni=q("uni");
 const nv=q("nw");T.nw=nv<.45?2:nv<.85?1:3;T.nl=5+Math.round(q("nl"));T.nb=q("nb")<(enf?.5:.12)?(q("nd")<.5?1:-1):0;T.mw=3+Math.round(q("mw"));T.mood=fhPick(q("mood"),enf?{stern:46,flat:30,gap:24}:{flat:42,smirk:26,smile:18,gap:G?4:9,stern:12});if(coach&&T.mood==="gap")T.mood="flat";
 T.scar=q("scar")<(enf?.5:.14)?1+Math.floor(q("sk")*3):0;T.age=age;T.freck=T.hc0==="red"?q("fr")<.7:T.skin===0&&q("fr")<.08;T.G=G;T.coach=coach;T.glass=coach&&q("glass")<.3;T.tie=Math.floor(q("tie")*4);T.v=q("v");T.flip=q("flip")<.5?-1:1;return T}
function fhDraw(p,kit,o){o=o||{};const S=FH.S,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d"),T=fhTraits(p,o),sk=FH_SKIN[T.skin],hr=FH_HAIR[T.hc],A=kit&&kit.p||"#33415f",B=kit&&kit.s||"#c9d3e2",cx=24,top=T.G&&!o.coach?10:8,H=T.hh,chin=top+H,ey=top+11,px=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)},L=(c,k)=>bvShade(c,k);
 const lay=document.createElement("canvas");lay.width=lay.height=S;const m=lay.getContext("2d",{willReadFrequently:true}),P=(col,x,y,w=1,h=1)=>{m.fillStyle=col;m.fillRect(Math.round(x),Math.round(y),w,h)};
 const half=y=>{const t=(y+.5-top)/H;if(t<0||t>1)return 0;if(t<.24){const u=(.24-t)/.24;return T.hw*Math.sqrt(1-u*u*.72)}if(t<.56)return T.hw;const u=(t-.56)/.44;let w=T.hw+(T.jw-T.hw)*Math.pow(u,T.je);if(t>.93)w-=1.6;return w};
 // sweater (or a suit, for coaches)
 const shT=chin+3,yk=BVW(A)?"#dfe6ef":A,dkA=L(yk,-.34),hiA=L(yk,.2);
 for(let y=shT;y<S;y++){const t=(y-shT)/(S-shT),w=Math.round(T.neck+2+(T.sh-T.neck-2)*Math.min(1,Math.pow(t*1.5,.62)));for(let x=-w;x<w;x++){const u=x/w;let q=o.coach?"#262d40":yk;if(!o.coach&&t<.42&&Math.abs(x)>T.neck+1)q=BVW(A)?B:L(B,0);const base=q;if(u>.5||(u>.28&&(x+y)%2))q=L(base,-.3);else if(u<-.55&&(x+y)%2)q=L(base,.18);P(q,cx+x,y)}}
 if(o.coach){for(let i=0;i<9;i++){P("#eef2f7",cx-4+i*.45,shT+i,Math.max(1,8-Math.round(i*.9)),1);P("#161c2b",cx-6+i*.45,shT+i,2,1);P("#161c2b",cx+5-i*.45,shT+i,2,1)}const tc=["#b3233a","#24509e","#20704c","#c99a2e"][T.tie];const tt=kit&&!BVW(A)?A:tc;P(tt,cx-1,shT+1,3,2);P(tt,cx-1,shT+3,2,8);P(L(tt,-.3),cx+1,shT+3,1,8)}
 // neck
 const nT=chin-6;for(let y=nT;y<shT+3;y++){const w=Math.round(T.neck);for(let x=-w;x<w;x++){let q=y<chin+2?sk[2]:sk[1];if(x>w*.4)q=sk[2];if(y<chin+1&&x>0)q=sk[3];P(q,cx+x,y)}}
 if(!o.coach){for(let i=0;i<4;i++){const w=Math.round(T.neck)+1-i;P(BVW(B)?"#f3f6fa":B,cx-w-1,shT+i,2,1);P(BVW(B)?"#ccd6e2":L(B,-.25),cx+w-1,shT+i,2,1);if(i>1)P(sk[2],cx-w+1,shT+i,2*w-2,1)}P(BVW(B)?"#e6ecf3":B,cx-4,shT+4,8,1);
  if(o.cap){const q=BVW(yk)||g3Hex(yk).reduce((a,b)=>a+b)>1.9?"#1b2440":"#ffffff",x=cx+9,y=shT+6,G5=o.cap==="C"?["111","100","100","100","111"]:["010","101","111","101","101"];G5.forEach((r,j)=>[...r].forEach((b,i)=>b==="1"&&P(q,x+i,y+j)))}}
 // hair behind the head
 const hl=x=>x<-2?hr[1]:x>5?hr[2]:hr[0];
 if(/flow|mull|dread|bun/.test(T.hair)&&!T.rec){const len=T.hair==="dread"?chin+4:T.hair==="mull"?chin+3:T.hair==="bun"?0:chin+1;for(let y=top+4;y<len;y++){const w=Math.round(T.hw+(T.hair==="dread"?2.4:1.6)+Math.sin(y*.7+T.v*6)*.7+(y>chin-6?1:0));for(const s of[-1,1])for(let i=0;i<4;i++){const x=s<0?-w+i:w-1-i;P(T.hair==="dread"&&(i+y)%3===0?hr[2]:s>0?hr[2]:i===0?hr[1]:hr[0],cx+x,y)}}}
 if(T.hair==="bun"){P(hr[0],cx-3,top-6,6,4);P(hr[1],cx-3,top-6,3,2);P(hr[2],cx+1,top-4,2,2)}
 // ears
 for(const s of[-1,1]){const x=s<0?cx-Math.round(T.hw)-2:cx+Math.round(T.hw);P(s<0?sk[1]:sk[2],x,ey-1,2,6);P(s<0?sk[2]:sk[3],x+(s<0?1:0),ey+1,1,3)}
 // face
 for(let y=top;y<chin;y++){const w=Math.round(half(y));for(let x=-w;x<w;x++){const u=(x+.5)/w,t=(y-top)/H;let q=sk[1];if(u>.6)q=sk[2];if(u<-.1&&u>-.62&&t>.24&&t<.42)q=sk[0];if(u<-.35&&u>-.75&&t>.54&&t<.64)q=sk[0];if(t>.9)q=u>.1?sk[3]:sk[2];else if(t>.62&&u>.74)q=sk[3];P(q,cx+x,y)}}
 // brow ridge, eyes
 const E={blue:["#2f6fc0","#7db4ea"],green:["#2f7a56","#7dbb8e"],gray:["#5d6c7c","#a3b2c0"],brown:["#4a2a18","#7d5030"],hazel:["#6b5426","#a88a48"]}[T.eye],bc=T.hair==="bald"?FH_HAIR[T.gray?"gray":T.hc][2]:hr[2],D=T.ed,ink="#22141a";
 for(const s of[-1,1]){const x0=s<0?cx-D-3:cx+D-1,narrow=T.es<.3;P(sk[2],x0,ey-1,4,1);P(ink,x0,ey,4,1);P("#fbfcfe",x0,ey+1,4,narrow?1:2);const ix=x0+1;P(E[0],ix,ey+1,2,narrow?1:2);P(E[1],ix,ey+1,1,1);if(!narrow)P("#fff",ix+1,ey+1,1,1);if(!narrow)P(sk[2],x0,ey+3,4,1);else P(sk[2],x0,ey+2,4,1);if(T.age>31||T.coach)P(sk[3],s<0?x0:x0+1,ey+(narrow?3:4),3,1);
  const by=ey-3-(T.brow>1?1:0);for(let i=0;i<5;i++){const inn=s<0?i:4-i,dy=T.ba>0?(inn>3?1:0):T.ba<0?(inn<1?1:0):(inn<1?1:0);P(bc,(s<0?x0-1:x0)+i,by+dy,1,T.brow)}}
 if(T.uni<.05)P(bc,cx-1,ey-3,2,1);
 // nose
 {const nx=cx-1+(T.nb||0),n0=ey+2,n1=n0+T.nl;for(let y=ey;y<n1;y++){const k=T.nb&&y>n0+1&&y<n0+4?T.nb:0;P(sk[0],cx-1+k,y,1,1);P(sk[2],cx+1+k,y,1,1)}P(sk[1],nx-T.nw,n1-1,2*T.nw+1,2);P(sk[0],nx-1,n1-1,1,1);P(sk[2],nx+T.nw-1,n1-1,2,2);P(sk[3],nx-T.nw,n1+1,2*T.nw+1,1);P(sk[2],nx,n1+1,1,1);if(T.nb)P(sk[3],cx+T.nb,n0+2,1,1)}
 // mouth
 const my=chin-6,mw=T.mw,lip=sk[4];
 if(T.mood==="smile"||T.mood==="gap"){P(ink,cx-mw-1,my,2*mw+2,1);P("#fdfdfb",cx-mw,my+1,2*mw,1);P("#d9dbe2",cx+1,my+1,mw-1,1);P(lip,cx-mw+1,my+2,2*mw-2,1);P(sk[3],cx-mw-2,my-1,1,1);P(sk[3],cx+mw+1,my-1,1,1);if(T.mood==="gap")P(ink,cx-1+(T.v<.5?0:2),my+1,T.v<.3?2:1,1)}
 else if(T.mood==="smirk"){P("#5a2a2a",cx-mw,my,2*mw,1);P(T.flip<0?"#5a2a2a":"#5a2a2a",T.flip<0?cx-mw-1:cx+mw,my-1,1,1);P(lip,cx-mw+1,my+1,2*mw-2,1)}
 else{P("#5a2a2a",cx-mw,my,2*mw,1);if(T.mood==="stern"){P("#5a2a2a",cx-mw-1,my+1,1,1);P("#5a2a2a",cx+mw,my+1,1,1)}P(lip,cx-mw+1,my+1,2*mw-2,1)}
 P(sk[2],cx-2,my+3,4,1);if(T.age>33||T.coach&&T.age>45){for(const s of[-1,1]){P(sk[2],cx+s*(mw+2)-(s<0?0:1),my-3,1,3);}P(sk[2],cx-5,top+7,9,1)}if(T.age>50)P(sk[2],cx-4,top+5,7,1);
 if(T.freck)[[-6,5],[-4,6],[-7,7],[5,5],[3,6],[6,7]].forEach(([x,y])=>P(sk[2],cx+x,ey+y));
 // whiskers follow the jaw
 const bh=T.gray?FH_HAIR.gray:hr,bd=T.beard,jaw=(f,y0)=>{for(let y=y0;y<chin+(bd==="big"?3:bd==="beard"?1:0);y++){const w=Math.round(y<chin?half(y):T.jw-(y-chin)*1.2);for(let x=-w;x<w;x++)f(x,y,w)}},mth=(x,y)=>y>=my-0&&y<=my+1&&x>=-mw&&x<mw;
 if(bd==="stub")jaw((x,y,w)=>{if(mth(x,y))return;const edge=Math.abs(x+.5)>w*.55||y>my+2||(y===my-2&&Math.abs(x)<5);if(edge&&(x+y)%2)P(sk[T.hc==="blond"||T.hc==="pale"?2:3],cx+x,y)},ey+7);
 if(bd==="beard"||bd==="big")jaw((x,y,w)=>{if(mth(x,y))return;const a=Math.abs(x+.5)/w,on=y>=my+2||(y>=my-2&&a>.42)||(y>=ey+4&&a>.74)||(y>=my-2&&y<my&&Math.abs(x+.5)<mw+1.5);if(on){let q=x>w*.35?bh[2]:bh[0];if(x<-1&&(x*3+y*5)%4===0)q=bh[1];else if((x*5+y*3)%7===0)q=bh[2];P(q,cx+x,y)}},ey+3);
 if(bd==="must"||bd==="goat"){const w=mw+(bd==="must"?1:0);P(bh[0],cx-w,my-2,2*w,1);P(bh[2],cx-w-(T.v<.5?1:0),my-1,2*w+(T.v<.5?2:0),1);P(bh[1],cx-2,my-2,1,1)}
 if(bd==="goat"){P(bh[0],cx-3,my+2,6,chin-my-2);P(bh[2],cx+1,my+2,2,chin-my-2);P(bh[0],cx-mw-1,my-1,1,4);P(bh[2],cx+mw,my-1,1,4)}
 // hair on top
 const st=T.hair,line=top+(T.rec?4:6),sideY=ey-(st==="bald"||st==="buzz"||st==="fade"?1:0)+(st==="crop"||st==="part"||st==="back"?1:0);
 const put=(x,y,k)=>P(k===1?hr[1]:k===2?hr[2]:hr[0],cx+x,y),strand=(x,y,w)=>{const u=x/w;if(u>.5)return 2;const n=(x*7+y*3+(T.v*9|0))%6;return u<-.05&&u>-.6&&y<top+5&&n<3?1:n===5?2:0};
 if(st==="bald"){for(let y=ey-3;y<ey+1;y++)for(const s of[-1,1]){const w=Math.round(half(y));if(T.v<.6)P((y+s)%2?hr[2]:sk[2],s<0?cx-w:cx+w-1,y)}P("#fff6ea",cx-5,top+3,3,1);P(sk[0],cx-6,top+4,5,1)}
 else{const up=st==="afro"?5:st==="curl"?3:st==="spike"?3:st==="back"||st==="bun"?2:st==="buzz"||st==="fade"?1:st==="dread"?3:2,grow=st==="afro"?3:st==="buzz"||st==="fade"?0:st==="curl"||st==="dread"?2:1;
  for(let y=top-up;y<sideY+2;y++){const t=(y-(top-up)+.6)/(up+6),w0=y<top+6?T.hw*Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,t),2)))*.94+T.hw*.06+grow*Math.min(1,t*1.5):T.hw+grow*.6,w=Math.round(w0);for(let x=-w;x<w;x++){let on;const a=Math.abs(x+.5);
    if(y<line){on=true;if(T.rec&&y>top&&a>2.2+(line-y)*.4&&a<T.hw-1.2)on=false}
    else on=a>Math.round(half(y))-(y>ey-1?1:2)&&y<=sideY;
    if(st==="part"&&y>=line-1&&y<line+2&&!T.rec)on=on||(x*T.flip>-3+(y-line)*3&&a<T.hw-1);
    if(st==="fringe"&&y>=line&&y<ey-3)on=on||(a<T.hw-1&&((x+20)%4!==0||y<line+1));
    if(st==="flow"&&y>=line-1&&y<line+3)on=on||a>2.5+(3-(y-line))*1.2;
    if((st==="curl"||st==="afro")&&y>=line-1&&y<line+1)on=(x*3+y)%4!==0&&(on||a<T.hw-1);
    if(st==="spike"&&y<top)on=on&&((x+24)%4<(y<top-1?1:y<top?3:4));
    if((st==="curl"||st==="afro"||st==="dread")&&y<top-up+2&&(x+y)%3===0)on=false;
    if(!on)continue;let k=strand(x,y,w);if(st==="buzz")k=(x+y)%2?2:0;if(st==="fade"&&y>top+3)k=(x+y)%2?2:0;if((st==="curl"||st==="afro"))k=(x*2+y*3)%5===0?1:(x+y*2)%4===0?2:0;if(st==="dread")k=(x+24)%3===0?2:k;if((st==="buzz"||st==="fade"&&y>top+3)&&(x+y)%2&&a>half(y)-1.5&&y>top+4){P(sk[3],cx+x,y);continue}if(st==="part"&&!T.rec&&x===-3*T.flip&&y<line&&y>top-1)k=2;if(st==="back"&&(x+30)%3===0&&y>top-1)k=2;put(x,y,k)}}
  if(T.salt)for(let y=ey-4;y<=sideY;y+=1)for(const s of[-1,1])if((y+s)%2===0){const w=Math.round(half(y));P("#a7abb3",s<0?cx-w:cx+w-1,y)}
  for(let x=-Math.round(T.hw)+3;x<T.hw-3;x++)if(!/fringe|part/.test(st)&&!(T.rec&&Math.abs(x)>3))P(sk[2],cx+x,line)}
 if(T.scar){const s=T.flip;if(T.scar===1){P(sk[0],cx+s*7-1,ey-4,1,4);P(sk[3],cx+s*7,ey-4,1,3)}else if(T.scar===2){P(sk[3],cx+s*6-1,ey+6,3,1);P(sk[0],cx+s*6-1,ey+7,3,1)}else P(sk[3],cx+s*3,chin-3,2,1)}
 if(p.inj&&!o.coach){const s=-T.flip;P("#f0d9b8",cx+s*6-2,ey+5,5,2);P("#d3b48c",cx+s*6-2,ey+6,5,1);P("#e8c79c",cx+s*6,ey+5,1,1)}
 if(T.glass){for(const s of[-1,1]){const x0=s<0?cx-D-4:cx+D-2;P("#1a2030",x0,ey-1,6,1);P("#1a2030",x0,ey+4,6,1);P("#1a2030",x0,ey,1,4);P("#1a2030",x0+5,ey,1,4)}P("#1a2030",cx-D+2,ey,2*D-4,1)}
 // headset
 if(o.hs!==0&&!o.coach){const hc="#1a2033",hh="#4a5877",ac=BVW(A)?B:A,e=Math.round(T.hw),yT=top-(T.hair==="afro"?6:T.hair==="curl"||T.hair==="spike"||T.hair==="dread"?4:3);for(let x=-e-1;x<=e;x++){const u=(x+.5)/(e+1),y=Math.round(yT+(1-Math.sqrt(Math.max(0,1-u*u)))*9);P(hc,cx+x,y,1,3);P(hh,cx+x,y,1,1)}
  for(const q of[-1,1]){const x=q<0?cx-e-3:cx+e;P(hc,x,ey-5,3,5);P(hc,x-(q<0?1:0),ey-2,4,8);P(ac,x+(q<0?0:1),ey-1,2,6);P(L(ac,-.35),x+(q<0?1:2),ey+1,1,4)}if(T.v<.65){P(hc,cx-e-1,ey+6,1,4);P(hc,cx-e,ey+10,3,1);P(hc,cx-e+3,ey+11,3,1);P(hh,cx-e+5,ey+11,2,1)}}
 // one-pixel outline around the whole figure
 const D0=m.getImageData(0,0,S,S),a=D0.data,al=(x,y)=>x<0||y<0||x>=S||y>=S?0:a[(y*S+x)*4+3],ed=[];for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(!al(x,y)&&(al(x-1,y)||al(x+1,y)||al(x,y-1)||al(x,y+1)))ed.push([x,y]);ed.forEach(([x,y])=>P("#0f1526",x,y));
 // backdrop: club colors, stepped
 const bg=BVW(A)?B:A,b1=bvShade(bg,-.52),b2=bvShade(bg,-.3),b3=bvShade(bg,-.08);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const t=(S-y)/S*.8+(x/S)*.55,q=t*2,i=q|0,f=q-i>PXB[(y&3)*4+(x&3)]?1:0;px([b1,b2,b3,b3][Math.min(3,i+f)],x,y)}
 g.globalAlpha=.16;g.fillStyle="#fff";for(let i=0;i<S;i++){g.fillRect(i,Math.round(34-i*.55),1,5);g.fillRect(i,Math.round(44-i*.55),1,2)}g.globalAlpha=1;g.drawImage(lay,0,0);return c}
// The colors he wears: his club, country, or a plain practice sweater for the draft class and free agents.
function faceCv(p,kit,o){o=o||{};const k=kit||{p:"#4a5a78",s:"#c9d6ea"},key=[fhSeed(p),p.nat,p.age,k.p,k.s,o.coach?1:0].join("|");let c=FH.cache.get(key);if(!c){c=fhDraw(p,k,o);if(FH.cache.size>500)FH.cache.delete(FH.cache.keys().next().value);FH.cache.set(key,c)}return c}
