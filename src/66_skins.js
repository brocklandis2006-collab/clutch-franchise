// ===== Skins: finishes for every gun, knives and gloves. Looks only, and never for real money =====
const RAR=[["Standard","#a9b7d6"],["Uncommon","#58b7ff"],["Rare","#8a7bff"],["Epic","#e05ad0"],["Legendary","#ff5a5a"],["Exotic","#ffd23f"]],RARW=[52,27,13,5.6,2,.4],RARV=[40,90,220,560,1500,5000];
// id, name, rarity, pattern, colors
const FIN=[["dune","Dune Mesh",0,"net",["#c9a873","#a07c48","#6e5530","#e6cf9f"]],["pine","Pine Camo",0,"camo",["#4c5f3a","#33432a","#6f7f4c","#222c1d"]],["slate","Slate",0,"two",["#5f6c80","#3b4556","#8c9ab0","#262d3a"]],["harbor","Harbor Camo",0,"digi",["#3b5a78","#26405a","#6f93b0","#16283a"]],["brick","Brickwork",0,"brick",["#a2573a","#7c3d28","#d08a66","#4a2418"]],["frost","Whiteout",0,"camo",["#e3ebf3","#b7c6d6","#8ea3b8","#f8fbff"]],["olive","Field Issue",0,"two",["#6d7446","#4b5131","#969c62","#30351f"]],["carbon","Carbon Weave",0,"weave",["#2d3340","#1c202a","#49536a","#0f1219"]],
 ["amber","Amber Fade",1,"fade",["#ffb23f","#e0622a","#7a2a3a","#ffe08a"]],["tide","Tidebreaker",1,"wave",["#2a7fa8","#17506f","#8fe0ee","#0e3047"]],["wasp","Wasp Nest",1,"hex",["#f0b429","#2a241a","#ffdb70","#120e08"]],["toxic","Toxic",1,"splat",["#2b3324","#a8e23a","#e2ff8a","#171c12"]],["rally","Rally Stripe",1,"race",["#e8edf5","#d8322f","#2a4fa0","#aeb9cc"]],["circuit","Circuit",1,"circ",["#1c5b4a","#0f3a30","#7dffcf","#08211b"]],["mint","Mint Check",1,"check",["#aef0d4","#58b99a","#e8fff6","#2c7a63"]],["lava","Cooling Lava",1,"crack",["#2a2226","#ff6a22","#ffd24a","#150f12"]],["denim","Denim",1,"net",["#4a6da0","#33507c","#89a9d2","#1f3252"]],
 ["tiger","Night Tiger",2,"tiger",["#e2832a","#1c1518","#ffc06a","#0b080a"]],["aurora","Aurora",2,"fade",["#5affc0","#3a7bff","#a24aff","#dcfff4"]],["scale","Dragonscale",2,"scale",["#b0263a","#6b1226","#ff8a5a","#350812"]],["topo","Topographic",2,"topo",["#21485a","#f0e2b8","#3f7a86","#122a36"]],["storm","Stormcell",2,"bolt",["#26315e","#8fd2ff","#ffffff","#131a38"]],["koi","Koi Pond",2,"koi",["#f4f1ea","#e2502a","#2a2a34","#9fd6e2"]],["arcade","Arcade",2,"inv",["#1a1436","#ff4fa0","#1ff0e0","#ffd23f"]],["marble","Black Marble",2,"marble",["#20222c","#0e0f16","#d9c07a","#4a4d5c"]],
 ["sakura","Spring Rain",3,"petal",["#2a2440","#ff9ccc","#ffe0ee","#6a4f8a"]],["galaxy","Deep Field",3,"galaxy",["#1a1446","#6a2f9a","#ff7ab8","#0a0820"]],["inferno","Inferno",3,"flame",["#ffb020","#ff4a1a","#fff0a0","#2a0f14"]],["prism","Prism",3,"prism",["#ff5a7a","#ffd23f","#4ae0a0","#4a8aff"]],["glass","Stained Glass",3,"glass",["#d83a5a","#2f7ad0","#f0b429","#3aa86a"]],
 ["dragon","Paper Dragon",4,"koi",["#f0dfb0","#c42a2a","#1f1a1c","#e0a83a"]],["neon","Neon Row",4,"grid",["#150c30","#ff3fa0","#22f0e6","#4a2a90"]],["phoenix","Phoenix",4,"flame",["#ff7a3a","#c81a5a","#ffe27a","#3a0f3a"]],["crown","Crown Gold",5,"orn",["#f0c040","#a87818","#fff2b0","#5a3a08"]],["hyper","Hyperspace",5,"galaxy",["#0f2a5a","#22d0ff","#ffffff","#080e26"]],["ruby","Blood Ruby",5,"marble",["#c0182e","#5a0a1c","#ff9a8a","#ff3a4a"]],
 ["major","Major Champion",5,"orn",["#1a2448","#ffd23f","#fff4c0","#0c1230"],1]];
const FBY={};for(const[id,n,r,pt,c,sp]of FIN)FBY[id]={id,n,r,pt,c,sp};
const KNIVES=[["knife","Field Knife"],["kn_hook","Hook"],["kn_spike","Spike"],["kn_twin","Twinblade"],["kn_cleave","Cleaver"]];
const WEAR=[["Mint",.08],["Clean",.2],["Used",.42],["Worn",.65],["Battered",1.01]],wearN=w=>WEAR.find(x=>w<x[1])[0];
const nHash=(x,y,s)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,69069);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const vNoise=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,f=t=>t*t*(3-2*t);return lerp(lerp(nHash(i,j,s),nHash(i+1,j,s),f(u)),lerp(nHash(i,j+1,s),nHash(i+1,j+1,s),f(u)),f(v))};
// color number at a pixel. x,y in gun pixels, z = size of the pattern, s = seed
const PATS={two:(x,y,s,W,H)=>y<H*.42?0:1,
 net:(x,y)=>((x+y)%5===0||(x-y+500)%5===0)?1:(x*3+y*7)%11===0?3:0,
 camo:(x,y,s)=>{const n=vNoise(x/7,y/5,s)*.7+vNoise(x/3,y/3,s+4)*.3;return n<.36?1:n<.58?0:n<.7?2:3},
 digi:(x,y,s)=>{const n=vNoise((x>>1)/4,(y>>1)/3,s)*.65+nHash(x>>1,y>>1,s)*.35;return n<.36?1:n<.58?0:n<.72?2:3},
 brick:(x,y)=>y%4===3?3:(x+((y>>2)%2)*4)%8===0?3:nHash((x+((y>>2)%2)*4)>>3,y>>2,3)<.3?1:y%4===0?2:0,
 weave:(x,y)=>((x>>1)+(y>>1))%2?((x+y)%4<2?0:2):1,
 fade:(x,y,s,W)=>{const t=x/W*2.99+(PXB[(y&3)*4+(x&3)]-.5)*.9;return t<.55?3:t<1.3?0:t<2.1?1:2},
 wave:(x,y,s)=>{const v=(y+Math.sin(x*.32+s)*2.4+40)%8;return v<1.4?2:v<4?0:v<6?1:3},
 hex:(x,y)=>{const r=y/5|0,X=(x+(r%2)*4)%8,Y=y%5;return Y===0||X===0?1:X===1&&Y===1?2:0},
 splat:(x,y,s)=>{let d=9;const i=x/9|0,j=y/8|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const h=nHash(i+a,j+b,s);if(h<.62){const cx=(i+a+h*1.4)*9,cy=(j+b+nHash(j+b,i+a,s+2))*8;d=Math.min(d,Math.hypot(x-cx,y-cy)-1-h*4)}}return d<-1.2?2:d<0?1:d<1?3:0},
 race:(x,y,s,W,H)=>{const v=(x+y*1.2)/W;return v>.42&&v<.52?1:v>.55&&v<.6?2:v>.63&&v<.8&&(y%3===0)?3:0},
 circ:(x,y,s)=>{const a=nHash(x/4|0,y/4|0,s);return x%4===1&&a<.5?2:y%4===2&&a>.42?2:(x%4===1&&y%4===2)?3:a<.2?1:0},
 check:(x,y)=>((x>>2)+(y>>2))%2?0:1,
 crack:(x,y,s)=>{const n=Math.abs(vNoise(x/5,y/4,s)-.5),m=Math.abs(vNoise(x/3+9,y/3,s)-.5);return n<.035?2:n<.075||m<.03?1:nHash(x,y,s)<.1?3:0},
 tiger:(x,y,s)=>{const v=Math.sin(x*.62+Math.sin(y*.42+s)*2.1+vNoise(x/6,y/6,s)*4);return v>.45?1:v<-.86?2:0},
 scale:(x,y)=>{const r=y/4|0,X=(x+(r%2)*3)%6-3,Y=y%4;const d=Math.hypot(X,Y+.5);return d>2.7&&d<3.9?1:Y===0?2:0},
 topo:(x,y,s)=>{const n=vNoise(x/10,y/8,s)*7;return n-Math.floor(n)<.2?1:n<2.8?3:n<4?0:2},
 bolt:(x,y,s,W)=>{for(let i=0;i<4;i++){const c=(i+.5)/4*W+Math.abs((y*1.7+i*5)%8-4)*1.6-3+Math.sin(i*9+s)*5,d=Math.abs(x-c);if(d<1)return 2;if(d<2.1)return 1}return vNoise(x/9,y/6,s)>.55?3:0},
 koi:(x,y,s)=>{const n=vNoise(x/8,y/6,s),m=vNoise(x/5+30,y/5,s+7);return n>.62?1:m>.72?2:n<.24?3:0},
 inv:(x,y,s)=>{const c=x/9|0,r=y/8|0,u=x%9,v=y%8;if(u>6||v>5)return 0;const S=["0100010","0011100","0110110","1111111","1011101","0010100"][v];return S[u]==="1"?1+Math.floor(nHash(c,r,s)*3):0},
 marble:(x,y,s)=>{const w=vNoise(x/7,y/7,s)*5,n=Math.sin((x+y*1.6)*.22+w*1.9);return n>.93?2:n>.74?3:n<-.4?1:0},
 petal:(x,y,s)=>{const i=x/7|0,j=y/6|0,h=nHash(i,j,s);if(h>.6)return vNoise(x/9,y/7,s)>.6?3:0;const u=x-i*7-2-h*3,v=y-j*6-2-h*2;return u*u+v*v*1.6<1.6?2:u*u+v*v<4.6&&(u+v)%2>-1?1:0},
 galaxy:(x,y,s)=>{if(nHash(x,y,s+3)>.965)return 2;const n=vNoise(x/9,y/6,s)*.6+vNoise(x/4,y/4,s+1)*.4+(PXB[(y&3)*4+(x&3)]-.5)*.16;return n>.66?2:n>.5?1:n>.34?0:3},
 flame:(x,y,s,W)=>{const t=x/W+Math.sin(y*.8+s)*.05+Math.sin(y*.37+x*.2)*.05+(vNoise(x/5,y/3,s)-.5)*.34;return t<.28?2:t<.46?0:t<.68?1:3},
 prism:(x,y,s)=>{const a=(x*.5+Math.abs((y*2+s*3)%14-7))/6|0;return a%4},
 glass:(x,y,s)=>{let b=99,b2=99,c=0;const i=x/7|0,j=y/7|0;for(let a=-1;a<2;a++)for(let e=-1;e<2;e++){const h=nHash(i+a,j+e,s),k=nHash(j+e,i+a,s+5),d=Math.hypot(x-(i+a+h)*7,y-(j+e+k)*7);if(d<b){b2=b;b=d;c=(h*97|0)%4}else if(d<b2)b2=d}return b2-b<1.1?-1:c},
 grid:(x,y,s,W,H)=>{const h=H*.5;if(y<h)return nHash(x,y,s)>.96?2:y>h-3?1:0;return Math.abs((x-W/2)/(1+(y-h)*.22)%5)<.9||(y-h|0)%3===0?2:3},
 orn:(x,y,s)=>{const u=Math.abs(x%12-6),v=Math.abs(y%10-5);const d=u*u*.6+v*v;return d<2?2:d>7&&d<13?1:(u+v)%7===0?2:0}};
const SKART=new Map();
// stickers: [kind, x, y, z] kind = team id "t:3", icon "i:crown", letters "x:GG"
function stickerCv(k,own){const c=mkCv(14,14),g=c.getContext("2d");g.imageSmoothingEnabled=true;const[a,b]=[k[0],k.slice(2)];if(a==="x"){g.fillStyle="#0b0f1a";g.fillRect(0,2,14,10);g.fillStyle="#ffd23f";g.fillRect(1,3,12,8);g.fillStyle="#0b0f1a";const F={G:["111","100","101","111"],W:["101","101","111","111"],P:["111","101","111","100"],1:["010","110","010","111"],0:["111","101","101","111"],E:["111","110","100","111"],Z:["111","001","010","111"],"!":["010","010","000","010"],"?":["111","001","000","010"]};[...b.slice(0,3)].forEach((ch,i)=>(F[ch]||F["!"]).forEach((r,y)=>[...r].forEach((v,x)=>v==="1"&&g.fillRect(2+i*4+x,5+y,1,1))))}
 else if(a==="t"){const t=own||baseWorld()[+b]||baseWorld()[0];g.drawImage(logoOf(t,14),0,0,14,14)}else g.drawImage(pxIcon(ICONS[b]?b:"star"),0,0,14,14);return c}
const STICK=["i:crown","i:star","i:dagger","i:cross","x:GG","x:EZ!","x:1","x:?"].filter(k=>k[0]!=="i"||ICONS[k.slice(2)]);
// sk = {f: finish id or null, pt,c,z (own design), sd: seed, w: wear, st: stickers}
const skKey=(k,sk)=>k+"|"+(sk.f||"")+(sk.pt||"")+(sk.c||[]).join("")+(sk.z||1)+"|"+(sk.sd||0)+"|"+Math.round((sk.w||0)*20)+"|"+(sk.st||[]).map(s=>s.join(":")).join(";");
function skinArt(k,sk){if(!sk)return gunArt(k);const key=skKey(k,sk);let S=SKART.get(key);if(S)return S;const A=gunArt(k),F=sk.f?FBY[sk.f]:null,pt=PATS[sk.pt||F&&F.pt]||PATS.two,cs=(sk.c||F.c).map(hx),z=sk.z||1,sd=sk.sd||7,wr=sk.w||0,W=A.W,H=A.H,c=mkCv(W,H),g=c.getContext("2d"),im=g.createImageData(W,H),P=im.data,cnt={};
 for(let i=0;i<W*H;i++)if(A._id[i])cnt[A._id[i]]=(cnt[A._id[i]]||0)+1;let mx=0;for(const q in cnt)mx=Math.max(mx,cnt[q]);const knife=/^kn/.test(k),lim=knife?20:Math.min(46,mx*.22),x1=A.mz[0];
 const put=(i,r,g2,b)=>{P[i*4]=r;P[i*4+1]=g2;P[i*4+2]=b;P[i*4+3]=255},tv=[1.24,1,.76,.52];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,m=A._m[i];if(!m)continue;const t=A._t[i];let col=hx(GM[m][t]);const paint=cnt[A._id[i]]>=lim&&!(m==="s"&&!knife&&x>x1-24)&&!(knife&&m!=="c");
  if(paint){const q=pt(Math.floor(x/z),Math.floor(y/z),sd,W/z,H/z),b=q<0?[18,16,22]:cs[q%4];const rub=wr>0?nHash(x,y,sd)*.5+vNoise(x/4,y/3,sd)*.5+(t===0?-.2:0):1;if(!(rub<wr*.62)){const v=tv[t];col=b.map(u=>clamp(v>1?u+(255-u)*(v-1)*1.1:u*v,0,255))}else col=col.map(u=>clamp(u*1.12+12,0,255))}put(i,...col)}
 g.putImageData(im,0,0);for(const[c2,x,y,w,h]of A._ov){g.fillStyle=c2;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=Math.round(x)+i,Y=Math.round(y)+j;if(X>=0&&Y>=0&&X<W&&Y<H&&A._id[Y*W+X])g.fillRect(X,Y,1,1)}}
 if(sk.st&&sk.st.length){const t=mkCv(W,H),tg=t.getContext("2d");for(const[kd,x,y,zz]of sk.st){const s=stickerCv(kd,sk.own),d=Math.round(14*(zz||.7));tg.imageSmoothingEnabled=true;tg.drawImage(s,Math.round(x-d/2),Math.round(y-d/2),d,d)}tg.globalCompositeOperation="destination-in";tg.drawImage(A.c,0,0);g.drawImage(t,0,0)}
 outline(c,"#0b0f1a");S=Object.assign({},A,{c,hi:null,skin:1});if(SKART.size>260)SKART.delete(SKART.keys().next().value);SKART.set(key,S);return S}
const artSpr=A=>A.hi||(A.hi=up4(A.c,2));
function skinPic(k,w,sk){const A=skinArt(k,sk),c=mkCv(A.W,A.H);c.getContext("2d").drawImage(A.c,0,0);c.className="gp";c.style.width=w+"px";c.style.height=Math.round(w*A.H/A.W)+"px";return c}
// gloves: a pair, for menus
function glovePic(sk,w){const c=mkCv(44,30),g=c.getContext("2d"),F=sk&&(sk.f?FBY[sk.f]:null),cs=(sk?sk.c||F.c:["#3a4356","#2a3140","#5a6476","#1a1f2b"]).map(hx),pt=PATS[sk&&(sk.pt||F.pt)||"two"],wr=sk?sk.w||0:0;const px=(x,y,t)=>{const q=pt(x,y,(sk&&sk.sd)||3,44,30),b=q<0?[18,16,22]:cs[q%4],r=wr&&nHash(x,y,5)<wr*.4?.7:1;g.fillStyle=`rgb(${b.map(v=>clamp(v*t*r,0,255)|0).join()})`;g.fillRect(x,y,1,1)};
 for(const[ox,fl]of[[3,1],[23,-1]])for(let y=2;y<27;y++)for(let x=0;x<18;x++){const X=fl>0?x:17-x;let on=0;if(y>=11&&y<20&&X>=3&&X<15)on=1;if(y<11&&X>=3&&X<15&&(X-3)%3!==2&&y>=[4,2,3,5][(X-3)/3|0])on=1;if(X<4&&y>=10&&y<17&&X>=(y-10)*.3)on=1;if(y>=20&&y<27&&X>=4&&X<14)on=2;if(on)px(ox+x,y,on===2?.7:X>12?.75:y<5?1.2:1)}
 outline(c,"#0b0f1a");c.className="gp";c.style.width=w+"px";c.style.height=Math.round(w*30/44)+"px";return c}
const gloveCol=sk=>sk?(sk.c||FBY[sk.f].c)[0]:null;
// ---------- the locker: shared by every mode, saved in the browser ----------
let LK={v:1,coins:250,items:[],eq:{},n:1,ch:null,tot:{},free:1};
const lkSave=()=>DB.set("locker",JSON.stringify(LK));
async function lkLoad(){try{const s=await DB.get("locker");if(s){const o=JSON.parse(s);if(o&&o.v===1&&Array.isArray(o.items))LK=Object.assign(LK,o)}}catch(e){console.warn(e)}lkCh()}
const GUNK=()=>Object.keys(WP).filter(k=>k!=="zap");
function lkAdd(k,sk){const it=Object.assign({u:LK.n++,k,at:Date.now()},sk);LK.items.push(it);lkSave();return it}
const lkItem=u=>LK.items.find(i=>i.u===u),lkEq=k=>LK.eq[k]!=null?lkItem(LK.eq[k])||null:null;
const itR=i=>i.pt?(i.own?3:3):FBY[i.f].r,itN=i=>i.name||(FBY[i.f]?FBY[i.f].n:"Own design"),kName=k=>k==="gloves"?"Gloves":WP[k]?WP[k].n:(KNIVES.find(q=>q[0]===k)||[0,"Knife"])[1];
const itPic=(i,w)=>i.k==="gloves"?glovePic(i,w*.62):skinPic(i.k,/^kn/.test(i.k)||WP[i.k]&&WP[i.k].t==="pistol"?w*.72:w,i);
const itVal=i=>i.pt?0:Math.round(RARV[itR(i)]*(1.15-.6*(i.w||0))*(/^kn|glo/.test(i.k)?3:1)/5)*5;
const slotK=k=>/^kn/.test(k)?"knife":k;
function rollItem(R,o){o=o||{};let r=+R.w(Object.fromEntries(RARW.map((v,i)=>[i,i<(o.min||0)?0:v])));const exo=r===5||R()<.012;const f=R.pick(FIN.filter(q=>q[2]===r&&!q[5]))[0];let k;if(o.k)k=o.k;else if(exo)k=R()<.6?R.pick(KNIVES)[0]:"gloves";else k=R.pick(o.guns||GUNK());return{k,f,sd:R.i(1,999),w:Math.round(Math.pow(R(),1.7)*100)/100}}
const CASES={street:["Street case",150,"Any gun. The usual odds.",{}],rifle:["Rifle case",240,"Rifles and snipers only.",{t:["rifle","sniper"]}],prime:["Prime case",600,"Rare or better, guaranteed.",{min:2}]};
function coins(n,why){if(!n)return;LK.coins+=n;lkSave();if(why)toast(`${n>0?"+":""}${n} coins. ${why}`)}
// ---------- challenges: three at a time ----------
const CHAL=[["win","Win matches",[2,3,5],[90,130,200]],["rds","Win rounds",[20,35,60],[70,110,170]],["hs","Headshot kills by your team",[25,45,80],[70,110,170]],["plant","Plant the bomb",[8,14,22],[70,100,150]],["def","Defuse the bomb",[3,6,9],[80,130,180]],["cl","Win clutches",[2,4,6],[90,150,220]],["ace","Four or five kills in a round",[2,4,6],[90,150,210]],["pis","Win pistol rounds",[3,5,8],[70,110,160]],["smg","Kills with submachine guns",[12,22,35],[70,110,150]],["awp","Kills with sniper rifles",[14,24,40],[70,110,160]],["nade","Kills with grenades and fire",[2,4,7],[80,130,190]]];
function lkCh(){if(!LK.ch)LK.ch=[];while(LK.ch.length<3){const l=CHAL.filter(c=>!LK.ch.some(q=>q.k===c[0])),c=RND.pick(l),z=RND.i(3);LK.ch.push({k:c[0],n:c[2][z],c:c[3][z],p:0})}}
const chN=q=>CHAL.find(c=>c[0]===q.k)[1];
// what a finished map is worth
function lkMatch(M,y,o){if(y<0||!M||M._lk)return null;M._lk=1;const w=M.winner===y,S=M.teams[y].ag,sum=f=>S.reduce((a,b)=>a+f(b.st),0),won=M.hist.filter(h=>h.s===y).length,dk=(M.kl||[]).filter(k=>k.s===y),by=f=>dk.filter(f).length;const add={win:w?1:0,rds:won,hs:sum(s=>s.hs),plant:sum(s=>s.pl),def:sum(s=>s.df),cl:sum(s=>s.cl),ace:sum(s=>s.mk[4]+s.mk[5]),pis:M.hist.filter(h=>h.s===y&&(h.r===1||h.r===M.half+1)).length,smg:by(k=>WP[k.w]&&WP[k.w].t==="smg"),awp:by(k=>WP[k.w]&&WP[k.w].t==="sniper"),nade:by(k=>NADE[k.w])};
 const len=clamp(M.hist.length/18,.3,1.3),c=Math.round((w?60:25)*len+won*2),out={c,done:[],drop:null};LK.coins+=c;for(const q of LK.ch){q.p+=add[q.k]||0;if(q.p>=q.n){LK.coins+=q.c;out.done.push([chN(q),q.c])}}LK.ch=LK.ch.filter(q=>q.p<q.n);lkCh();for(const k in add)LK.tot[k]=(LK.tot[k]||0)+add[k];LK.tot.maps=(LK.tot.maps||0)+1;if(w&&RND()<.3*len)out.drop=lkAdd(...(i=>[i.k,i])(rollItem(RND)));lkSave();return out}
function lkTrophy(name,big){const n=big?800:300;LK.coins+=n;const got=[];if(big){const l=GUNK().filter(k=>!LK.items.some(i=>i.f==="major"&&i.k===k));const R=RND.sh(["volk","sentry","longbow","anvil","whisper"].filter(k=>l.includes(k))).concat(RND.sh(l)).slice(0,3);for(const k of R)got.push(lkAdd(k,{f:"major",sd:RND.i(1,99),w:0,name:"Major Champion"}));if(!LK.items.some(i=>i.f==="major"&&/^kn/.test(i.k)))got.push(lkAdd("kn_spike",{f:"major",sd:5,w:0}))}lkSave();modal(name,el("div.got",el("p",`Your trophy room pays out ${n} coins.`+(got.length?" The Major Champion set is yours:":"")),el("div.its",got.map(i=>el("div.it",itPic(i,110),el("b",kName(i.k)),el("small",itN(i)))))),[["Great",null,"go"]])}
// ---------- what each player on the map carries ----------
let SKVM=new WeakMap();
function skinFor(M,a,k){const me=M.o.human,s=slotK(k);if(a.s===me||a.p.me){const e=lkEq(s);if(e)return e}
 const p=a.p;let C=SKVM.get(p);if(!C)SKVM.set(p,C={});if(k in C)return C[k];let h=17;for(const c of p.name+p.id+k)h=Math.imul(h^c.charCodeAt(0),16777619);const R=mkRng(h>>>0),o=ovr(p);let r=null;const t=M.o.teams[a.s];
 if(o>=86&&fnFav(p)===k)r={f:null,pt:R.pick(["tiger","scale","flame","marble","galaxy","wave"]),c:[t.kit.p,bvShade(t.kit.p,-.45),t.kit.s,bvShade(t.kit.p,-.7)],sd:R.i(1,99),w:0,sig:1,name:p.name+" signature"};
 else if(R()<clamp((o-55)/38,.12,.8)){r=rollItem(R,{k:s==="knife"?R.pick(KNIVES)[0]:k,min:o>82?1:0});r.w*=.6}return C[k]=r}
const fnFav=p=>p.role==="awp"?"longbow":(p.name.charCodeAt(0)+p.name.length)%2?"volk":"sentry";
View.prototype.ga=function(a,k){const M=this.M;let o=a;if(k===a.prim&&a.pOwn!=null)o=M.ag[a.pOwn];if(k==="knife"){const s=skinFor(M,o,"knife");return s?skinArt(s.k||"knife",s):gunArt("knife")}return skinArt(k,k==="zap"?null:skinFor(M,o,k))};
