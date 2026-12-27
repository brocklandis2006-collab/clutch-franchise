// ===== Map bans and picks =====
function vetoOrder(bo){return bo===1?["b0","b1","b0","b1","b0","b1"]:bo===3?["b0","b1","p0","p1","b0","b1"]:["b0","b1","p0","p1","p0","p1"]}
function vetoAI(t,o,left,act){const s=m=>t.maps[m]-o.maps[m]*.85+RND.g()*4;const l=left.slice().sort((a,b)=>s(b)-s(a));return act==="p"?l[0]:l[l.length-1]}
function autoVeto(A,B,bo){let left=MAPS.map(m=>m.id);const P=[];for(const s of vetoOrder(bo)){const t=+s[1]?B:A,o=+s[1]?A:B,m=vetoAI(t,o,left,s[0]);left=left.filter(x=>x!==m);if(s[0]==="p")P.push(m)}return[...P,left[0]]}
