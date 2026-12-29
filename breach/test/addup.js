// prints what plant.js counted, one or more runs added up
const show=o=>{const p=(a,b)=>((o[a]||0)/(o[b]||1)*100).toFixed(0)+"%",ks=q=>Object.keys(o).filter(k=>k.startsWith(q)).sort().map(k=>k.slice(q.length));
 console.log("rounds",o.r,"| attack wins",p("w","r"),"| plants",p("pl","r"),"| won after a plant",p("plw","pl"),"| live s",(o.t/o.r).toFixed(0));
 console.log("went in",p("go","r"),"at",((o.goT||0)/o.go).toFixed(0)+"s with",((o.goA||0)/o.go).toFixed(1)+"v"+((o.goD||0)/o.go).toFixed(1),"| defuser reached the rooms",p("carS","r"),"| began to plant",p("beg","r"),"| cut off",p("cut","beg"),"| ahead",p("ahead","r"),"and then planted",p("aheadPl","ahead"));
 console.log("ends",ks("end ").map(k=>k+" "+p("end "+k,"r")).join(", "));console.log("maps",ks("map ").map(k=>k+" wins "+p("won "+k,"map "+k)+" plants "+p("pl "+k,"map "+k)+" ("+o["map "+k]+")").join(", "));
 console.log("gadgets unused",(100-o.g/o.g0*100).toFixed(0)+"%, players who used theirs",p("anyg","anyg0"),"| grenades unused",(100-o.n/o.n0*100).toFixed(0)+"%",ks("n0 ").map(k=>k+" used "+p("n "+k,"n0 "+k)).join(", "));console.log("by operator, players who used it / share used:",ks("opn ").map(k=>k+" "+p("opu "+k,"opn "+k)+"/"+p("op "+k,"op0 "+k)).join(", "))};
module.exports=show;
if(require.main===module){const o={};for(const f of process.argv.slice(2)){const q=JSON.parse(require('fs').readFileSync(f,'utf8'));for(const k in q)o[k]=(o[k]||0)+q[k]}show(o)}
