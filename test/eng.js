const E=require("./load.js")("MAPS,Match,mkRng,STRATS");const N=+process.argv[2]||4,df=+process.argv[3]||0,only=process.argv[4];
const mk=(lvl,R)=>{const ro=["entry","support","igl","lurk","awp"];return ro.map((r,i)=>{const v=()=>Math.max(30,Math.min(99,lvl+R.g()*6));const a={aim:v(),reflex:v(),spray:v(),awp:r==="awp"?v()+5:v()-20,util:v(),sense:v(),team:v(),comp:v(),lead:v(),aggr:50+R.g()*15};return{id:r+i,name:r,role:r,a}})};
let tot={r:0,T:0,pl:0,why:{},k:0,hs:0,dur:0,fk:0,cl:0,stk:0,buy:{},str:{},w0:0,g:0,sc:0,by:{},ot:0};const t0=Date.now();
for(const m of E.MAPS){if(only&&m.id!==only)continue;let q={r:0,T:0,pl:0,A:0};for(let i=0;i<N;i++){const R=E.mkRng(i*77+m.id.length*1000+5);const M=new E.Match({map:m.id,seed:i*31+7,startT:i%2,teams:[{players:mk(70+df,R)},{players:mk(70,R)}]});
 // count kills by weapon
 const em=M.emit;M.emit=function(t,o){if(t==="kill"&&o){tot.by[o.by]=(tot.by[o.by]||0)+1}return em.call(this,t,o)};
 M.finish();tot.g++;if(M.winner===0)tot.w0++;tot.sc+=M.score[0]-M.score[1];tot.stk+=M.stk||0;if(M.ot)tot.ot++;
 for(const h of M.hist){q.r++;if(h.T)q.T++;if(h.pl){q.pl++;if(h.pl==="A")q.A++}tot.why[h.why]=(tot.why[h.why]||0)+1;tot.dur+=h.dur;if(h.cl)tot.cl++;if(h.first===h.s)tot.fk++;h.buy.forEach(b=>tot.buy[b]=(tot.buy[b]||0)+1);h.str.forEach((k,s)=>{const z=tot.str[k]=tot.str[k]||[0,0];z[0]++;if(h.s===s)z[1]++})}
 for(const a of M.ag){tot.k+=a.st.k;tot.hs+=a.st.hs}}
 tot.r+=q.r;tot.T+=q.T;tot.pl+=q.pl;console.log(m.name.padEnd(10),"rounds",q.r,"T win",(q.T/q.r*100).toFixed(0)+"%","planted",(q.pl/q.r*100).toFixed(0)+"%","A share",(q.A/(q.pl||1)*100).toFixed(0)+"%")}
const r=tot.r;console.log("\nT win",(tot.T/r*100).toFixed(1),"plant",(tot.pl/r*100).toFixed(1),"kills/rd",(tot.k/r).toFixed(2),"HS",(tot.hs/tot.k*100).toFixed(0)+"%","round s",(tot.dur/r).toFixed(1),"first kill wins",(tot.fk/r*100).toFixed(0),"clutch",(tot.cl/r*100).toFixed(1)+"%","stuck",tot.stk,"OT",tot.ot,"/",tot.g);
console.log("team0 wins",tot.w0,"/",tot.g,"round diff",(tot.sc/tot.g).toFixed(1),"ms/match",((Date.now()-t0)/tot.g).toFixed(0));console.log(tot.why,tot.buy,tot.by);console.log(Object.entries(tot.str).map(([k,v])=>k+" "+v[0]+" "+(v[1]/v[0]*100).toFixed(0)+"%").join(" | "));
