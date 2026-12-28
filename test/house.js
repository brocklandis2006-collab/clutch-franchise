const E=require("./load.js")("House,HOUSES,SH,mkRng");const{House,HOUSES,SH}=E;
for(const m of HOUSES){let t=Date.now();const H=new House(m);console.log(m.name,"built in",Date.now()-t,"ms, wall sections",H.E.filter(Boolean).length,"soft",[...H.meta.values()].filter(q=>q.soft).length);
 const sp=m.spawns.map(s=>H.near(m.at[0]+s.x,m.at[1]+s.y,0));t=Date.now();const D=H.field(sp[0],0);console.log("field ms",Date.now()-t);
 // every indoor cell can be reached without ropes
 const bad={};let ok=0;for(let l=0;l<H.F;l++)for(let y=0;y<H.H;y++)for(let x=0;x<H.W;x++){if(H.room(l,x,y)==="."||!H.stand(l,x,y))continue;if(D[H.cid(l,x,y)]>=1e8){(bad[l+H.room(l,x,y)]=bad[l+H.room(l,x,y)]||[]).push([x-m.at[0],y-m.at[1]].join())}else ok++}console.log("reachable",ok,"not",JSON.stringify(bad));
 for(const s of sp){const F=H.field(s,1);console.log("spawn",H.npos(s).join(),"stand",H.stand(...H.npos(s)),H.sites.map(q=>q.n+" "+Math.min(...q.cells.map(c=>F[H.cid(q.l,c[0],c[1])])).toFixed(0)).join(" | "))}
 // plan
 for(let l=0;l<H.F;l++){console.log("level",l);for(let y=m.at[1]-1;y<m.at[1]+17;y++){let a="",b="";for(let x=m.at[0]-1;x<m.at[0]+23;x++){const e=H.eh(l,x,y),q=H.meta.get(e),v=H.meta.get(H.ev(l,x,y)),hh=q=>!q?" ":q.k==="door"?"o":q.k==="win"?"w":q.k==="rail"?"~":q.soft?"-":"#";a+="+"+hh(q);b+=(hh(v)==="-"?"|":hh(v))+(H.stair[H.cid(l,x,y)]>=0?"/":!H.stand(l,x,y)&&H.room(l,x,y)!=="."?"x":H.room(l,x,y)==="."?" ":H.room(l,x,y))}console.log(a+"\n"+b)}}}
