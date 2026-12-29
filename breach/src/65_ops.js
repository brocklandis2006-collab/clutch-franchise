// ===== Operators: what the players look like on the map. Helmets, plates, pouches and pads; the team shows as patches and bands =====
// cloth, cloth dark, gear, gear dark, trousers, trousers dark, pads, boots, helmet, scarf
const OPS={
 desert:{CT:["#c2a272","#94774d","#8b7a52","#5e5136","#a88d62","#7f6844","#57503d","#5b4630","#b59b6b","#8a7350"],T:["#8d6f4d","#66502f","#4e4a3c","#33302a","#5d6a86","#434e67","#3a3730","#3f2f22","#7d6b4a","#b9553c"]},
 docks:{CT:["#3f5878","#2b3e58","#29364a","#1a2433","#35465f","#253347","#1d2634","#161b26","#344a66","#22304a"],T:["#6e6558","#4d463c","#453b31","#2c251f","#4a4d57","#33363f","#26272d","#1f1b1a","#54514a","#1f2229"]},
 snow:{CT:["#dfe8f2","#a9b9cb","#8395ab","#586a82","#c9d6e4","#97a9bd","#5b6c83","#3e4a5c","#e9f0f7","#8ba0b8"],T:["#8f9aa6","#69747f","#4b5058","#31353c","#737c86","#545c66","#3a3f47","#2b2a2c","#a3acb5","#c9ced4"]},
 city:{CT:["#3a4160","#272c45","#20253a","#131728","#323853","#22273c","#171b2c","#10131f","#2c3250","#1a1f35"],T:["#6a4a72","#4a3252","#322a3c","#1e1926","#3f3d52","#2b2a3a","#231f2c","#19161f","#4a3a55","#211a2a"]},
 jungle:{CT:["#5f7440","#42532b","#3f4a2c","#29311d","#55683a","#3b4a28","#2c3320","#2b2519","#566a3a","#38462a"],T:["#7a6a42","#57492b","#4a4028","#2f2919","#5b5a3a","#403f28","#322d1e","#2b2118","#6b5f3c","#8a4a30"]},
 factory:{CT:["#5d6b7d","#424d5c","#37414f","#232a35","#4f5b6b","#39424f","#272e39","#1c1f27","#54616f","#2c3542"],T:["#a5673a","#774626","#4b3a30","#2f241e","#6d5a4c","#4e4036","#352c27","#251d19","#8a7a30","#3a302b"]},
 airport:{CT:["#3a4a72","#2a3757","#28324d","#1b2338","#5a6b96","#3f4d72","#242c44","#161b2a","#4a5a84","#f0c030"],T:["#7a6a58","#57493b","#3c3a40","#28272c","#8a8478","#5f5a50","#34302c","#201d1b","#6a5f50","#c05a2a"]},
 metro:{CT:["#33484a","#223234","#26373a","#182426","#4b6668","#34484a","#1f2b2d","#141b1c","#3f585a","#ffd23f"],T:["#6b5a4a","#4a3d31","#38353a","#252328","#7a7168","#544d46","#2d2a28","#1c1a19","#5d5044","#a83e34"]},
 fair:{CT:["#33406e","#232d50","#2b2f4a","#1c2034","#4c5c94","#36426c","#20243a","#141724","#40508a","#5fd0ff"],T:["#7a3f4a","#582b35","#3a2f3e","#261f2a","#8a6a50","#5f4836","#2e2530","#1b161d","#6a4a58","#ffb04a"]},
 rig:{CT:["#2f4654","#21333f","#24343f","#161f27","#44606f","#2f4450","#1d2830","#12181d","#3a5462","#ffd23f"],T:["#7a5030","#573820","#3c3b3a","#262625","#8a7a60","#5f543f","#2e2c29","#1c1b1a","#6a5236","#d8641e"]},
 site:{CT:["#5a6b80","#414f61","#38424e","#252c35","#75859a","#505d6f","#2c343e","#1a1f26","#66788e","#ffd23f"],T:["#a06a34","#754c22","#4e463c","#332d26","#8d8574","#625b4d","#3a352d","#25211c","#c8872c","#e8641e"]},
 hotel:{CT:["#26304c","#1a2238","#20263a","#141827","#3b4870","#28324f","#1b2032","#0f121c","#303c60","#e8c25a"],T:["#5c3a44","#42272f","#33292c","#201a1c","#7a6656","#54463a","#2a2425","#181415","#523641","#c0392b"]},
 village:{CT:["#4e6284","#374763","#2f3b52","#1d2636","#445472","#303c54","#222a3a","#1b1d27","#42557a","#27324a"],T:["#7d5138","#583625","#403129","#281e19","#67645a","#4a4840","#322e2a","#241c18","#5d5648","#a8452f"]}};
const OPVM=new WeakMap(),opV=p=>{let v=OPVM.get(p);if(v==null){let h=5;for(const c of p.name+p.id)h=Math.imul(h^c.charCodeAt(0),16777619);OPVM.set(p,v=(h^h>>>15)>>>0)}return v};
const OPW=40,OPH=54;
// t: {side:"T"|"CT", th, kit:{p,s}}; L: {hel, ar, bag}. dirs: d front, e front turned, s side, w back turned, u back
function opSpr(p,t,L){const T=fhTraits(p,{}),v=opV(p),key=[t.side,t.th,t.kit.p,t.kit.s,T.skin,v%6,v%5,v%3,L.hel?1:0,L.ar?1:0,L.bag?1:0].join();let S=SPR.people.get(key);if(S)return S;
 const P=OPS[t.th][t.side],[C,C2,V,V2,N1,N2,PD,BT,HM,SC]=P,C3=bvShade(C,.2),V3=bvShade(V,.22),H3=bvShade(HM,.22),H2=bvShade(HM,-.28),sk=FH_SKIN[T.skin],tc=t.kit.p,ts=t.kit.s,CT=t.side==="CT",hv=v%6,camo=/desert|snow|jungle/.test(t.th);S={C,C2,sk,gl:v%2?PD:V2};
 const one=(dir,f,cr)=>{const c=mkCv(OPW,OPH),g=c.getContext("2d"),q=(k,x,y,w=1,h=1)=>{if(w>0&&h>0){g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}},sd=dir==="s",bk=dir==="u"||dir==="w",tn=dir==="e"||dir==="w"?1:0,w6=f<0?0:f,ph=w6/6*TAU,mv=f>=0,sw=mv?Math.sin(ph):0,bob=mv?Math.round(Math.abs(Math.cos(ph))*1.4):0,B=cr?8:0,gy=50,hipY=gy-15+B,top=hipY-14-bob+(cr?1:0);
  // ---- legs
  const leg=(x,lift,fwd,far)=>{const a=far?N2:N1,b=far?bvShade(N2,-.15):N2;if(cr){q(a,x-1,hipY-1,6,5);q(b,x-1,hipY+3,6,1);q(PD,x,hipY+2,4,3);q(b,x+(fwd||0),hipY+4,4,3);q(BT,x-1+(fwd||0),gy-4,6,4);return}
   const L2=15-lift;q(a,x+Math.round(fwd*.4),hipY-1,5,7);q(b,x+4+Math.round(fwd*.4),hipY,1,6);q(a,x+fwd,hipY+6,5,L2-9);q(b,x+3+fwd,hipY+6,2,L2-9);if(!bk){q(PD,x+Math.round(fwd*.7),hipY+4,5,4);q(bvShade(PD,.25),x+Math.round(fwd*.7),hipY+4,4,1)}q(BT,x+fwd,gy-4-lift,5,4);q(BT,x+fwd+(sd?1:0),gy-2-lift,sd?6:5,2);q("#0d0f16",x+fwd,gy-1-lift,sd?7:5,1)};
  if(sd){const s=Math.round(sw*5);leg(17-s,mv?Math.max(0,Math.round(-Math.cos(ph)*3)):0,-s*.4,1);leg(17+s,mv?Math.max(0,Math.round(Math.cos(ph)*3)):0,s*.4,0)}
  else{const l=mv?Math.max(0,Math.round(sw*4)):0,r=mv?Math.max(0,Math.round(-sw*4)):0;leg(13,l,0,0);leg(22,r,0,1)}
  // holster on the thigh
  if(!cr){q(V2,sd?18:27,hipY+1,3,5);q("#10131c",sd?19:28,hipY,2,3)}
  // ---- body
  const bx=sd?14:11,bw=sd?12:18,sh=tn*2;q(C,bx,top+1,bw,14);q(C3,bx+1,top+1,bw-3,1);q(C2,bx+bw-3,top+2,3,13);q(C2,bx,top+13,bw,2);
  if(camo)for(let i=0;i<9;i++){const z=(v>>(i%7))%5;q(i%2?C2:C3,bx+1+(i*5+z)%(bw-3),top+2+(i*4+z)%10,3,1)}
  // shoulders, sleeves
  if(!sd){q(C,bx-2,top+2,3,9);q(C2,bx-2,top+9,3,3);q(C2,bx+bw-1,top+2,3,10);q(tc,bx-2,top+4,3,3);q(ts,bx-2,top+7,3,1);q(tc,bx+bw-1,top+4,3,3);q(ts,bx+bw-1,top+7,3,1)}else{q(tc,bx+4,top+4,4,3);q(ts,bx+4,top+7,4,1)}
  // carrier or chest rig
  if(L.ar){const x=sd?bx:bx+2,w=sd?bw:14;q(V,x,top+2,w,11);q(V3,x,top+2,w-1,1);q(V2,x+w-2,top+3,2,10);q(V2,x,top+12,w,1);if(!sd){q(V,x+1,top-1,3,4);q(V,x+w-4,top-1,3,4);q(V2,x+2,top,1,2);q(V2,x+w-3,top,1,2)}
   if(bk){q(V2,x+2,top+4,w-5,1);q(V2,x+2,top+6,w-5,1);q(tc,x+3+sh,top+8,8,3);q(ts,x+4+sh,top+9,6,1)}
   else if(sd){q(V2,bx+7,top+7,4,5);q(V3,bx+7,top+7,3,1);q(V2,bx+2,top+8,3,4)}
   else{for(let i=0;i<3;i++){q(V2,x+1+i*4+sh,top+7,4,5);q(V3,x+1+i*4+sh,top+7,3,2);q("#11141d",x+2+i*4+sh,top+6,2,1)}q(tc,x+2+sh,top+3,4,3);q(ts,x+3+sh,top+4,2,1);q("#11141d",x+9+sh,top+3,3,3);q("#7fe06a",x+9+sh,top+3,1,1)}}
  else{if(bk){q(V2,bx+4,top,2,13);q(V2,bx+bw-6,top,2,13);q(tc,bx+5+sh,top+5,8,3)}else if(sd)q(V2,bx+5,top+6,6,4);else{q(V2,bx+4,top,2,8);q(V2,bx+bw-6,top,2,8);q(V,bx+3+sh,top+8,12,4);q(V3,bx+3+sh,top+8,11,1);q(V2,bx+7+sh,top+8,1,4);q(V2,bx+11+sh,top+8,1,4);q(tc,bx+3+sh,top+4,3,3)}}
  // belt and pouches
  q("#191c26",bx,top+14,bw,2);q(V,bx,top+14,3,4);q(V2,bx,top+17,3,1);if(!sd){q(V2,bx+bw-4,top+14,4,4);q("#c9b26a",bx+8+sh,top+14,3,2)}
  // backpack (bomb or kit)
  if(L.bag&&(bk||sd)){const x=sd?bx-5:bx+4,w=sd?6:11;q("#2b2520",x,top+3,w,11);q("#4a3d31",x,top+3,w,2);q("#1b1714",x+1,top+8,w-2,1);q("#ff5a3a",x+2,top+5,2,2)}
  // ---- head
  const hx=(sd?14:14)+(tn&&!bk?1:tn?-1:0),hy=top-14,hw=12,E=hy+7,helm=L.hel,mask=CT?"#20242f":SC;
  q(bk?mask:sk[1],hx+1,hy+2,hw-2,11);q(sk[2],hx+3,hy+12,6,3);q(CT?C2:SC,hx+2,hy+12,sd?8:8,3);
  if(!bk){const face=CT?hv%3:[0,1,3,0,1,3][hv];// 0 full mask, 1 scarf over the mouth, 2 bare chin, 3 skull-free cloth wrap
   if(face===0){q(mask,hx+1,hy+2,hw-2,12);q(sk[1],hx+(sd?6:2)+tn,E-1,sd?5:8,4)}
   else if(face===1||face===3){q(face===3?SC:mask,hx+1,E+3,hw-2,5);q(bvShade(face===3?SC:mask,.2),hx+2,E+3,hw-5,1);if(face===3&&!helm)q(SC,hx,hy,hw,6)}
   else{q(sk[2],hx+(sd?8:3),E+5,sd?3:6,1);if(/beard|big|goat|must/.test(T.beard))q((T.hair==="bald"?FH_HAIR[0]:FH_HAIR[T.hc])[2],hx+2,E+4,hw-4,3)}
   // eyes or goggles
   const gog=CT?(helm?hv!==1:hv===4):hv===2;if(gog){q("#0c0f17",hx+(sd?4:0)+tn,E-2,sd?8:12,5);q(CT?"#ff9b3a":"#58c2d8",hx+(sd?6:1)+tn,E-1,sd?6:10,3);q(CT?"#ffd08a":"#c4f2fb",hx+(sd?7:2)+tn,E-1,3,1);if(!sd)q("#0c0f17",hx+6+tn,E,1,2)}
   else{q("#14101a",hx+(sd?9:3)+tn,E,2,2);if(!sd)q("#14101a",hx+8+tn,E,2,2);q("#fff",hx+(sd?9:3)+tn,E,1,1);if(!sd)q("#fff",hx+8+tn,E,1,1)}}
  else q(bvShade(mask,.12),hx+3,hy+6,6,1);
  if(helm){if(CT){// high-cut helmet, rails, mount, band
     q(HM,hx-1,hy-2,hw+2,8);q(HM,hx+1,hy-3,hw-2,1);q(H3,hx+1,hy-2,hw-4,1);q(H2,hx+hw-1,hy-1,2,7);q(H2,hx-1,hy+4,hw+2,2);if(camo){q(H2,hx+2,hy,3,1);q(H3,hx+6,hy+2,3,1)}if(bk){q(HM,hx-1,hy+5,hw+2,3);q(H2,hx-1,hy+7,hw+2,1);q(tc,hx+3,hy+3,6,2)}else{q("#10131c",hx+(sd?9:4)+tn,hy-1,4,3);q(tc,hx+(sd?2:0),hy+3,sd?6:3,1);if(!sd)q(tc,hx+hw-3,hy+3,3,1)}
     q("#161a25",hx+(sd?3:-2),hy+4,sd?5:3,6);q(tc,hx+(sd?4:-2),hy+6,sd?3:2,2);if(!sd){q("#161a25",hx+hw-1,hy+4,3,6);q(tc,hx+hw,hy+6,2,2)}if(!bk&&sd)q("#161a25",hx+7,hy+11,5,1)}
    else{// old steel helmet with a cloth band
     q(HM,hx-1,hy-2,hw+2,7);q(HM,hx+1,hy-3,hw-2,1);q(H3,hx+1,hy-2,hw-5,1);q(H2,hx-2,hy+4,hw+4,2);q(H2,hx+hw,hy-1,1,5);q(tc,hx-1,hy+2,hw+2,2);q(ts,hx+(sd?8:5),hy+2,2,2);if(bk)q(HM,hx-1,hy+5,hw+2,2)}}
  else if(CT){// cap and headset
   q(HM,hx,hy-1,hw,6);q(H3,hx+1,hy-1,hw-4,1);q(H2,hx,hy+4,hw,1);if(!bk)q(H2,hx+(sd?8:1)+tn,hy+4,sd?7:10,2);q(tc,hx+(sd?4:4)+tn,hy+1,4,2);q("#161a25",hx+(sd?3:-1),hy+4,sd?4:2,6);if(!sd)q("#161a25",hx+hw-1,hy+4,2,6);q("#161a25",hx+(sd?4:1),hy-2,sd?2:hw-2,1)}
  else if(hv===0||hv===4){q(mask,hx,hy-1,hw,7);q(bvShade(mask,.18),hx+1,hy-1,hw-4,1);q(tc,hx,hy+3,hw,2)}// beanie
  else if(hv===1){const h=T.hair==="bald"?sk:FH_HAIR[T.hc];q(h[0],hx,hy,hw,5);q(h[1],hx+1,hy,hw-4,1);q(tc,hx,hy+4,hw,2);if(bk){q(h[0],hx,hy,hw,9);q(tc,hx,hy+4,hw,2);q(tc,hx+4,hy+6,2,4)}}// headband
  else{q(HM,hx-1,hy-1,hw+1,6);q(H3,hx,hy-1,hw-4,1);if(!bk)q(H2,hx+(sd?8:0)+tn,hy+4,sd?6:12,1);q(tc,hx,hy+3,hw,1);if(hv===3||hv===5){q(SC,hx-1,hy+(bk?2:4),bk?hw+2:2,bk?9:6);if(!sd&&!bk)q(SC,hx+hw-1,hy+4,2,6)}}
  outline(c,"#0b0e18");const o=up4(c,2);o.aw=OPW/2;o.ah=OPH/2;return o};
 for(const d of["d","e","s","w","u"]){S[d]=[];for(let f=0;f<6;f++)S[d].push(one(d,f));S[d].push(one(d,-1));S[d].push(one(d,-1,1))}
 // on the ground: on his back, arms out
 {const src=one("d",-1),c=mkCv(OPH+4,OPW),g=c.getContext("2d");g.translate(2,OPW);g.rotate(-Math.PI/2);g.imageSmoothingEnabled=false;g.drawImage(src,0,0,OPW,OPH);const b=up4(c,2);b.aw=(OPH+4)/2;b.ah=OPW/2;S.x=b}
 if(SPR.people.size>120)SPR.people.clear();SPR.people.set(key,S);return S}
// kept for menus and tests that still ask for the plain name
const OP_IDLE=6,OP_CR=7;
