// can anybody inside see an attacker where he starts, and how long is he in the open on the way in
const E=require("./lib.js"),{SH}=E;for(const m of E.HOUSES){const H=new E.House(m);const eyes=[];for(let l=H.G;l<=H.F;l++)for(let y=0;y<H.H;y++)for(let x=0;x<H.W;x++)if(H.room(l,x,y)!=="."&&H.stand(l,x,y)&&l<H.F)eyes.push([x+.5,y+.5,l*SH+1.5,l]);
 for(const s of m.spawns){let bad=0,who={};for(let i=0;i<5;i++)for(const j of[0,1.2]){const u=(i-2)*1.3,v=s.d==="n"||s.d==="s",x=m.at[0]+s.x+(v?u:s.d==="w"?j:-j),y=m.at[1]+s.y+(v?(s.d==="n"?j:-j):u);if(H.hitBox(x,y,H.G*SH,.26,1.7)){who.blocked=(who.blocked||0)+1}for(const e of eyes)if(H.los(e[0],e[1],e[2],x,y,H.G*SH+1.5)||H.los(e[0],e[1],e[2],x,y,H.G*SH+1)){bad++;const k=e[3]+H.room(e[3],e[0]|0,e[1]|0);who[k]=(who[k]||0)+1}}
  // open cells near the spawn that no window sees
  let safe=0,n=0;for(let y=-4;y<=4;y++)for(let x=-6;x<=6;x++){const X=(m.at[0]+s.x+x)|0,Y=(m.at[1]+s.y+y)|0;if(!H.stand(H.G,X,Y))continue;n++;if(!eyes.some((e,i)=>i%3===0&&H.los(e[0],e[1],e[2],X+.5,Y+.5,H.G*SH+1.5)))safe++}
  console.log(m.id.padEnd(8),s.n.padEnd(15),"seen from",bad,"places",JSON.stringify(who),"safe ground",safe+"/"+n)}}
