// ===== Map bans and picks =====
// seven maps are in play at a time. A career has its own pool that changes a little every half; a quick series draws seven
const poolOf=()=>G&&G.pool?G.pool.slice():RND.sh(MAPS.map(m=>m.id)).slice(0,7);
const bestMaps=t=>Object.entries(t.maps).filter(x=>!(G&&G.pool)||G.pool.includes(x[0])).sort((a,b)=>b[1]-a[1]);
function poolTurn(){const out=MAPS.map(m=>m.id).filter(m=>!G.pool.includes(m));if(!out.length)return;const age=G.poolAge=G.poolAge||{},n=RND.pick(out),old=G.pool.slice().sort((a,b)=>(age[a]||0)-(age[b]||0)).slice(0,3),o=RND.pick(old);G.pool=G.pool.map(m=>m===o?n:m);age[n]=G.h;G.focus.maps=G.focus.maps.filter(m=>G.pool.includes(m));mail(`${MAP_BY[n].name} joins the map pool`,`${MAP_BY[n].name} replaces ${MAP_BY[o].name} in official matches this half. ${MAP_BY[n].blurb} Your team is ${me().maps[n]>62?"already comfortable there":me().maps[n]>48?"fair on it, no more":"not ready for it, so put it in the practice plan"}.`,{big:1})}
function vetoOrder(bo){return bo===1?["b0","b1","b0","b1","b0","b1"]:bo===3?["b0","b1","p0","p1","b0","b1"]:["b0","b1","p0","p1","p0","p1"]}
function vetoAI(t,o,left,act){const s=m=>t.maps[m]-o.maps[m]*.85+RND.g()*4;const l=left.slice().sort((a,b)=>s(b)-s(a));return act==="p"?l[0]:l[l.length-1]}
function autoVeto(A,B,bo){let left=poolOf();const P=[];for(const s of vetoOrder(bo)){const t=+s[1]?B:A,o=+s[1]?A:B,m=vetoAI(t,o,left,s[0]);left=left.filter(x=>x!==m);if(s[0]==="p")P.push(m)}return[...P,left[0]]}
