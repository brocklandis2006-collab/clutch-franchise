// plants, how rounds end, and what attackers leave unused. plant.js matches seed first  (env NO = ideas off, V = team with the older brain, JSON=1 for adding runs up)
// a raised shield and a stolen device count as used: those two never lower the number they carry
const E=require("./lib.js"),N=+process.argv[2]||12,sd=+process.argv[3]||0,i0=+process.argv[4]||0,o={r:0,w:0,go:0,car:0,carS:0,beg:0,cut:0,pl:0,plw:0,ahead:0,aheadPl:0,wipeA:0,t:0};const inc=(k,v=1)=>o[k]=(o[k]||0)+v;
for(let i=i0;i<i0+N;i++){const m=E.HOUSES[i%6].id,M=new E.Siege({map:m,seed:i*131+sd,teams:[E.mkT("a",72,i+sd),E.mkT("b",72,i+50+sd)],first:i%2,no:process.env.NO||"",v5:process.env.V?JSON.parse(process.env.V):undefined});
 while(!M.over){M.start({});const A=M.ag.filter(a=>!a.s),had=A.map(a=>[a.gad,{...a.nd}]),sh=new Set(),st=new Set(),plt=new Set();let beg=0,carS=0,ahead=0,ng=0,go=0;
  while(M.phase!=="over"){M.step();for(const e of M.ev.splice(0)){if(e.t==="act"&&e.k==="plant")beg++;if(e.t==="steal"&&e.q&&e.q.by)st.add(e.q.by.id);if(e.t==="planted")plt.add(1)}for(const a of A)if(a.shd)sh.add(a.id);
   if(M.phase==="live"){const b=M.bomb;if(b.by&&M.siteSet.has(M.H.near(b.by.x,b.by.y,b.by.z)))carS=1;if(M.goT&&!go){go=1;inc("goT",M.live-M.left);inc("goA",M.alive(0).length);inc("goD",M.alive(1).length)}if(b.st!=="planted"&&M.alive(0).length>M.alive(1).length&&M.alive(1).length)ahead=1}}
  const h=M.hist[M.hist.length-1],w=h.s===0;o.r++;inc("map "+m);if(w){o.w++;inc("won "+m)}inc("end "+(h.s?"D ":"A ")+h.why);if(go)o.go++;if(carS)o.carS++;if(beg)o.beg++;if(beg&&!plt.size)o.cut++;if(plt.size){o.pl++;inc("pl "+m);if(w)o.plw++}if(ahead){o.ahead++;if(plt.size)o.aheadPl++}o.t+=M.live-M.left;
  for(const a of A){const j=A.indexOf(a),g0=had[j][0],use=a.O.gad==="shield"?(sh.has(a.id)?1:0):a.O.gad==="magp"?(st.has(a.id)?1:0):Math.max(0,g0-a.gad),dead=a.hp<=0||a.down;inc("g0",g0);inc("g",use);inc("op0 "+a.op,g0);inc("op "+a.op,use);inc("opn "+a.op);if(use)inc("opu "+a.op);if(use)inc("anyg");inc("anyg0");
   let n0=0,n1=0;for(const k in had[j][1]){const q=had[j][1][k],l=a.nd[k]||0;n0+=q;n1+=l;inc("n0 "+k,q);inc("n "+k,q-l)}inc("n0",n0);inc("n",n0-n1);if(dead&&!M.goT)inc("dead0")}
  M.next()}}
if(process.env.JSON)console.log(JSON.stringify(o));else require("./addup.js")(o);
