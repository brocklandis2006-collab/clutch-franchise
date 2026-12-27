const E=require("./load.js")("MAPS,newWorld,tickDay,book,simMatch,answer,needsYou,rank,teamOvr,ovr,lineup,sal0,rtg,halfN,wkSal,merch,wkStaff,facUp,fixTeam,fin,g:()=>G,me");
const mode=process.argv[2]||"gm",H=+process.argv[3]||6,me=+(process.argv[4]||25);const G=E.newWorld({mode,me,you:{name:"Test"},name:"x"});const t0=Date.now();let g=E.g();
for(let h=0;h<H;h++){let n=0;const h0=g.h;const c0=g.cash;
 if(mode==="gm")for(const s of["title","gear","drink"]){const o=g.spo.find(x=>x.s===s&&!x.g);if(o){g.sp.push(Object.assign({end:g.h+o.len-1},o));g.spo=g.spo.filter(x=>x.s!==s)}}
 while(g.h===h0&&n++<2000){const r=E.tickDay();if(r==="match"){const m=g.ms.find(m=>!m.r&&m.d<=g.d&&(m.a===g.me||m.b===g.me));if(E.me().players.length<5)E.fixTeam(E.me());E.book(m,E.simMatch(m))}else if(r==="mail"){const q=E.needsYou();E.answer(q,q.k==="bid"?1:Math.floor(Math.random()*q.opts.length))}}
 // sign everyone again
 if(mode==="gm"){for(const p of g.fa.slice())0;for(const p of E.me().players)if(p.k.end<=g.h)p.k.end=g.h+1;E.fixTeam(E.me())}
 const bad=g.teams.filter(t=>t.players.length<5||t.players.some(p=>Object.values(p.a).some(v=>!(v>=0))));const rk=E.rank(),ov=g.teams.map(E.teamOvr).sort((a,b)=>b-a);const all=g.teams.flatMap(t=>t.players);
 console.log(E.halfN(h0),"n",n,"me",E.me().ab,"rk",rk.indexOf(E.me())+1,"elo",E.me().elo,"ovr",E.teamOvr(E.me()),"cash",c0,"->",g.cash,"wk",[E.wkSal(),E.merch(),g.sp.reduce((a,b)=>a+b.wk,0)].join("/"),"fans",Math.round(E.me().fans),"| bad",bad.length,"ovr top/mid/low",ov[0],ov[23],ov[47],"elo",rk[0].elo,rk[47].elo,"age",(all.reduce((s,p)=>s+p.age,0)/all.length).toFixed(1),"FA",g.fa.length,"champ",(g.hist.find(x=>x.c==="Crown Major")||{}).wn,"unplayed",0,"KB",JSON.stringify(g).length>>10)}
console.log("ms",Date.now()-t0);console.log(g.past.slice(0,3));console.log(g.news.slice(0,8).map(x=>x.x).join("\n"));console.log(g.mail.slice(0,8).map(x=>x.t+(x.res?" -> "+x.res:"")).join("\n"));
