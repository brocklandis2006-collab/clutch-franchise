import sys;sys.dont_write_bytecode=True
from pw import S
# steps a watched match to moments with action and photographs them
s=S(sys.argv[1]);m=sys.argv[2];n=int(sys.argv[3]) if len(sys.argv)>3 else 3
s.ev("(m)=>{const W=baseWorld();CFG.fog=0;liveMatch({map:m,A:W[3],B:W[8],you:0,style:'calls',toWin:7,rt:60,seed:77,startT:0,dif:'normal'});LV.pause=1;LV.M.start([{buy:'full',strat:'execA'},{}]);for(const a of LV.M.ag){a.money=9000;a.prim=LV.M.isT(a.s)?'volk':'sentry';if(a.role==='awp')a.prim='longbow';a.cur=a.prim;a.mag[a.prim]=30;a.nd={smoke:1,flash:2,he:1,fire:1};a.ar=100;a.hel=1}lvBot()}",m)
for i in range(n):
    s.ev("()=>{const M=LV.M,V=LV.V;let g=0;while(g++<1500&&M.phase==='live'){M.step(1/30);lvNews();V.fx.forEach(f=>f.t+=1/30);if(g>40&&M.ag.filter(a=>a.tgt&&a.hp>0).length>=2&&V.fx.some(f=>f.k==='tr'&&f.t<.05))break}for(let i=0;i<60;i++)V.camera(.05)}")
    s.w(60);s.sh(f'z{i}')
s.end()
