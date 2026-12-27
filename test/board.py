import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp)
s.ev("()=>boardUi()");s.g.click('.npl');s.w(100);s.g.select_option('.modal select >> nth=1','execA');s.g.click('.mfoot .go');s.w(500);s.sh(vp+'_bd1')
s.g.click('.bpb button >> nth=3');s.g.click('.btb button >> nth=0')
bb=s.g.query_selector('.bcv').bounding_box();s.g.mouse.click(bb['x']+bb['width']*.5,bb['y']+bb['height']*.45);s.w(80);s.g.click('.btb button:has-text("Smoke")');s.g.mouse.click(bb['x']+bb['width']*.55,bb['y']+bb['height']*.35);s.g.click('.btb button:has-text("Wait")');s.g.click('.btb button:has-text("Preview")');s.w(1500);s.sh(vp+'_bd2')
s.g.click('.beh .go');s.w(2500);s.sh(vp+'_bd3')
for i in range(6): s.g.click('.pbar .go');s.w(1900)
print(s.ev("()=>LV.M.hist.map(h=>[h.s,h.why,h.pl,h.str[0]].join())"));s.sh(vp+'_bd4');s.g.click('.pbar button');s.w(200);s.g.click('.beh button');s.w(300);s.sh(vp+'_bd5')
# all standard plans as copies on all maps, simulated
r=s.ev("""()=>{const o=[],W=baseWorld();for(const m of MAPS)for(const sd of['T','CT'])for(const k of Object.keys(STRATS[sd]).filter((_,i)=>i%3===0)){const p={id:'x',n:'x',map:m.id,side:sd,site:sd==='T'?siteOf(k)||'A':null,slots:BR.map(()=>({st:[]}))};copyStd(p,k);const M=new Match({map:m.id,teams:[engTeam(W[5],m.id),engTeam(W[6],m.id)],plays:{x:p},seed:3,startT:sd==='T'?0:1,toWin:99});let w=0,n=0,pl=0;for(let i=0;i<8;i++){M.plan();M.ag.forEach(a=>a.money=16000);M.start([{buy:'full',strat:'c:x'},{buy:'full'}]);M.runRound();n++;if(M.win===0)w++;if(M.bomb.site)pl++;M.nextUp()}o.push([m.id.slice(0,4),k,w,pl].join(' '))}return o}""");print(r);s.end()
