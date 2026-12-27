import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp)
s.ev("()=>{const W=baseWorld();CFG.fog=0;liveMatch({map:'belvedere',A:W[3],B:W[8],you:0,style:'calls',toWin:7,rt:80,seed:77,startT:0,dif:'normal'});}");s.w(300)
s.ev("()=>{LV.M.start();lvFinish()}");s.w(400);s.sh(vp+'_rp0')
print(s.ev("()=>{const r=LV.M.rec;return[r.rs.length,LV.M.hist.length,r.rs.reduce((a,q)=>a+q.f.length*360+q.ev.length*80,0)/1e6,highlights(r,LV.M).map(h=>h.n+' '+LV.M.ag[h.i].name+' r'+h.r.n+' '+h.a.toFixed(0)+'-'+h.b.toFixed(0))]}"))
s.g.click('.mfoot button:has-text("Replays")');s.w(3500);s.sh(vp+'_rp1');s.g.click('.rrs button >> nth=4');s.w(300)
b=s.g.query_selector('.rtr').bounding_box();s.g.mouse.click(b['x']+b['width']*.7,b['y']+10);s.w(700);s.sh(vp+'_rp2');s.g.click('.rtop button')
s.g.click('.mfoot button:has-text("Analysis")')
for i,t in enumerate(['Rounds','Players','Heat map','Highlights']): s.g.click(f'.ana .mtabs button:has-text("{t}")');s.w(200);s.sh(f'{vp}_an{i}')
s.end()
