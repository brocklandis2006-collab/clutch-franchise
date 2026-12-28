// one side at a time: new brain against the old one, single rounds. side.js def|att|both|old rounds seed off [setup] [style]
const E=require("./lib.js"),[,,w,n,sd,off,setup,style]=process.argv,N=+n||60;const mp=(process.env.MPS||E.HOUSES.map(h=>h.id).join()).split(",");let W=0,why={},per={};
for(let i=0;i<N;i++){const nw=w==="def"?1:0,m=mp[i%mp.length];// team 1 is the old one
 const o={map:m,seed:i*131+(+sd||0),teams:[E.mkT("n",72,i),E.mkT("o",72,i+70)],first:w==="def"?1:0,off:off||""};if(w==="def"||w==="att")o.v2=1;if(w==="old")o.v2=[0,1];const M=new E.Siege(o),c={};if(setup&&setup!=="-")c.setup=setup;if(style&&style!=="-")c.style=style;E.play(M,c);const h=M.hist[0],ok=(h.s===(w==="def"?1:0));W+=ok;const p=per[m]||(per[m]=[0,0]);p[0]+=ok;p[1]++;const k=(h.s?"D ":"A ")+h.why;why[k]=(why[k]||0)+1}
console.log(w.padEnd(4),"off="+(off||"-"),setup||"",style||"",(W/N*100).toFixed(0)+"% of",N,JSON.stringify(per),JSON.stringify(why));
