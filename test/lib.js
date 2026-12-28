const F=require("fs").readdirSync(__dirname+"/../src").filter(f=>/^(1|2|3|4)\d_.*\.js$/.test(f)).sort();
const E=require("./load.js")("TALK,Siege,HOUSES,House,SH,mkRng,OPER,OPK,WP,INP0,LEVEL,H_P:House.prototype",F);
E.mkT=(n,lv,seed)=>{const R=E.mkRng(seed);return{n,players:[0,1,2,3,4].map(i=>{const v=()=>Math.max(30,Math.min(99,lv+R.g()*6));return{id:n+i,name:n+i,aim:v(),reflex:v(),sense:v(),team:v(),aggr:50+R.g()*15}})}};
E.play=(M,cfg,max=400)=>{M.start(cfg);let n=0;while(M.phase!=="over"&&n++<max*30)M.step();const r=M.res;M.next();return r};
module.exports=E;
