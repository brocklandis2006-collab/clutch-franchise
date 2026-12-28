// ===== Pixel sprites: people, guns, grenades, smoke, fire =====
const mkCv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const SPR={people:new Map(),guns:{},misc:{},K:4};
const up4=(c,k=SPR.K)=>{const b=mkCv(c.width*k,c.height*k),g=b.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(c,0,0,b.width,b.height);b.aw=c.width;b.ah=c.height;return b};
function outline(c,col="#0d1220"){const g=c.getContext("2d"),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data,a=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3],e=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(a(x,y)<40&&(a(x-1,y)>200||a(x+1,y)>200||a(x,y-1)>200||a(x,y+1)>200))e.push([x,y]);g.fillStyle=col;e.forEach(([x,y])=>g.fillRect(x,y,1,1));return c}
// kit {p,s}; traits come from the same place as his headshot, so he looks like himself
function person(p,kit,hel){const T=fhTraits(p,{}),key=[kit.p,kit.s,T.skin,T.hc,T.hair,hel?1:0].join();let S=SPR.people.get(key);if(S)return S;const sk=FH_SKIN[T.skin],hr=T.hair==="bald"?[sk[1],sk[0],sk[2]]:FH_HAIR[T.hc],A=kit.p,B=kit.s,A2=bvShade(A,-.32),A3=bvShade(A,.24),pn="#2c3348",pn2="#1d2334",bt="#141927";S={};
 for(const dir of["d","u","s"]){S[dir]=[];for(let f=0;f<4;f++){const c=mkCv(20,26),g=c.getContext("2d"),q=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},b=f%2?1:0,ox=1,oy=2;
  // legs
  if(dir==="s"){const s=[0,3,0,-3][f];q(pn2,ox+8-s,oy+16+0,3,4);q(bt,ox+8-s,oy+20,4,2);q(pn,ox+7+s,oy+16,3,4);q(bt,ox+7+s,oy+20,4,2)}
  else{const l=f===1?2:0,r=f===3?2:0;q(pn,ox+5,oy+16,3,4-l);q(bt,ox+5,oy+20-l,3,2);q(pn2,ox+10,oy+16,3,4-r);q(bt,ox+10,oy+20-r,3,2)}
  const y=oy-b+1;
  // body
  if(dir==="s"){q(A,ox+5,y+9,7,7);q(A3,ox+5,y+9,7,1);q(A2,ox+5,y+14,7,2);q(B,ox+7,y+11,3,2);q(A2,ox+4,y+10,1,4)}
  else{q(A,ox+4,y+9,10,7);q(A3,ox+4,y+9,9,1);q(A2,ox+12,y+10,2,6);q(A2,ox+4,y+15,10,1);if(dir==="d"){q(B,ox+7,y+11,4,2);q(A2,ox+6,y+9,1,5);q(A2,ox+11,y+9,1,5)}else{q(B,ox+6,y+11,6,1);q(A2,ox+6,y+13,6,2)}}
  // head
  const hx=dir==="s"?ox+5:ox+5,hy=y+0;q(sk[1],hx,hy+2,8,7);q(sk[2],hx+(dir==="s"?0:7),hy+3,1,6);q(sk[2],hx,hy+8,8,1);
  if(dir==="u"){q(hr[0],hx,hy,8,7);q(hr[1],hx+1,hy,4,1);q(hr[2],hx,hy+6,8,1)}
  else if(dir==="d"){q(hr[0],hx,hy,8,3);q(hr[1],hx+1,hy,4,1);q(hr[0],hx,hy+3,1,2);q(hr[2],hx+7,hy+3,1,2);q("#1a1420",hx+2,hy+5,1,2);q("#1a1420",hx+5,hy+5,1,2);q(sk[0],hx+1,hy+4,3,1);if(/beard|big|goat|must/.test(T.beard))q(hr[2],hx+2,hy+8,4,1)}
  else{q(hr[0],hx,hy,8,3);q(hr[1],hx+2,hy,4,1);q(hr[0],hx,hy+3,3,3);q("#1a1420",hx+6,hy+5,1,2);if(/beard|big/.test(T.beard))q(hr[2],hx+4,hy+8,4,1)}
  if(hel){q(A2,hx-1,hy-1,10,3);q(A,hx,hy-1,8,2);q(A3,hx+1,hy-1,4,1);q(A2,hx-1,hy+2,dir==="u"?10:1,dir==="u"?3:2);if(dir!=="u")q(A2,hx+8,hy+2,1,2)}
  // headset
  q("#10151f",dir==="s"?hx+2:hx-1,hy+3,dir==="s"?3:1,4);q(B,dir==="s"?hx+3:hx-1,hy+4,1,2);if(dir!=="s"){q("#10151f",hx+8,hy+3,1,4);q(B,hx+8,hy+4,1,2)}if(!hel&&T.hair!=="afro")q("#10151f",hx+(dir==="s"?3:0),hy-1,dir==="s"?2:8,1);
  outline(c);S[dir].push(up4(c))}}
 // down
 {const c=mkCv(26,16),g=c.getContext("2d");g.translate(0,16);g.rotate(-Math.PI/2);g.imageSmoothingEnabled=false;g.drawImage(S.d[0],0,0,20,26);S.x=up4(c)}
 if(SPR.people.size>160)SPR.people.clear();SPR.people.set(key,S);return S}
function miscSpr(k){let s=SPR.misc[k];if(s)return s;let c;const mk=(w,h,f)=>{c=mkCv(w,h);const g=c.getContext("2d");f((col,x,y,W=1,H=1)=>{g.fillStyle=col;g.fillRect(x,y,W,H)},g)};
 if(k==="bomb")mk(14,12,q=>{q("#3a2a20",2,3,10,7);q("#d9483b",2,4,3,5);q("#d9483b",6,4,3,5);q("#ff8a6b",2,4,3,1);q("#ff8a6b",6,4,3,1);q("#1a2030",9,3,4,6);q("#7dff6a",10,4,2,2);q("#e0c04a",4,2,5,1)});
 else if(/^smoke|^flash|^he$|^fire$|^decoy$/.test(k))mk(8,9,q=>{const c={smoke:"#8d99a8",flash:"#e8edf5",he:"#4e7a3f",fire:"#d9702a",decoy:"#b89a5a"}[k],b={smoke:"#2f7fd0",flash:"#8b95a8",he:"#e0c04a",fire:"#ffd23f",decoy:"#3a4356"}[k];if(k==="fire"){q("#6f9a4e",2,3,4,5);q("#a4cf7c",2,3,1,4);q("#5a7a3f",3,1,2,2);q("#ff9a2e",3,0,2,1);q("#ffe27a",4,0,1,1);return}if(k==="he"){q(c,2,2,4,5);q(c,1,3,6,3);q("#86b26c",2,3,1,2);q("#2f4a26",5,3,1,3)}else{q(c,2,2,4,6);q("#fff",2,2,1,5);q("rgba(0,0,0,.3)",5,2,1,6)}q(b,2,4,4,1);q("#1a2030",3,0,2,2);q("#aab4c4",5,0,1,3)});
 else if(/^puff/.test(k)){const r=mkRng(k.charCodeAt(4)*991);mk(28,28,(q,g)=>{for(let y=0;y<28;y++)for(let x=0;x<28;x++){const an=Math.atan2(y-13.5,x-13.5),d=Math.hypot(x-13.5,y-13.5)+Math.max(Math.abs(Math.sin(an*2.5+k.charCodeAt(4))),.35)*-1.6+1.6,b=PXB[(y&3)*4+(x&3)];if(d<13&&(d<11||b>.45)){const v=(x+y*1.6)/72+b*.12;q(v<.27?"#e6ebf2":v<.5?"#c9d1dc":v<.68?"#aab4c2":"#8e99aa",x,y)}}})}
 else if(/^flame/.test(k)){const n=+k[5];mk(14,18,q=>{for(let y=0;y<18;y++){const t=y/17,w=Math.sin(t*2.5+.35)*5.4*(t>.12?1:.5)+Math.sin(y*1.1+n*2.1)*1.1,o=Math.sin(y*.7+n*2.1)*1.6*(1-t);for(let x=0;x<14;x++){const a=Math.abs(x-6.5-o);if(a<w)q(a<w*.35&&t>.4?"#fff2a8":a<w*.65&&t>.25?"#ffc13a":a<w*.85?"#ff7a22":"#c8371c",x,y)}}})}
 else if(k==="mz")mk(14,12,q=>{q("#fff7d0",1,4,7,4);q("#ffd95a",0,3,9,1);q("#ffd95a",0,8,9,1);q("#ffd95a",8,5,4,2);q("#ff9d2e",12,5,2,1);q("#ffd95a",4,0,2,3);q("#ffd95a",4,9,2,3)});
 if(!/puff|flame|mz/.test(k))outline(c);s=up4(c);s.raw=c;return SPR.misc[k]=s}

// grenades and gear, for menus
const GEARP={};function gearPic(k,z=30){let c=GEARP[k];if(!c){c=mkCv(20,20);const g=c.getContext("2d"),q=(a,x,y,w=1,h=1)=>{g.fillStyle=a;g.fillRect(x,y,w,h)};
 if(k==="vest"||k==="helmet"){q("#465a80",4,5,12,12);q("#7287ac",4,5,12,1);q("#33435f",14,6,2,11);q("#0b0f1a",7,4,6,3);q("#465a80",4,3,3,3);q("#465a80",13,3,3,3);q("#33435f",5,9,4,3);q("#33435f",10,9,4,3);q("#33435f",5,13,9,3);q("#8ea6cf",5,9,4,1);q("#8ea6cf",10,9,4,1);q("#8ea6cf",5,13,9,1);if(k==="helmet"){q("#0b0f1a",3,-1,14,8);q("#55683f",4,0,12,5);q("#8ea066",5,0,9,1);q("#495833",3,5,14,1);q("#313c22",14,1,2,4)}}
 else if(k==="kit"){q("#c23c36",3,6,14,11);q("#f0776a",3,6,14,1);q("#8f2727",3,15,14,2);q("#fff",9,8,2,7);q("#fff",7,10,6,3);q("#2b303b",7,3,6,1);q("#2b303b",6,3,1,3);q("#2b303b",13,3,1,3)}
 else{const m=miscSpr(k).raw;g.imageSmoothingEnabled=false;g.drawImage(m,2,1,16,18)}
 outline(c,"#0b0f1a");GEARP[k]=c}const b=mkCv(20,20);b.getContext("2d").drawImage(c,0,0);b.className="gp";b.style.width=b.style.height=z+"px";return b}
