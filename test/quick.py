import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d');g=s.g
# preview matches what they really buy, in every round of a coached map; then the assistant takes over
s.ev("()=>{const W=baseWorld();liveMatch({map:'neon',A:W[3],B:W[8],you:0,style:'plan',toWin:7,rt:45,seed:5,startT:1,dif:'normal'});cancelAnimationFrame(LV.raf);LV.raf=1}")
print('buys differ from preview:',s.ev("()=>{let bad=0,n=0;const M=LV.M;for(let i=0;i<9&&!M.over;i++){const p=LV.look.map(x=>x.g+x.m+x.ar+x.kit);lvGo();const q=M.teams[0].ag.map(a=>(a.prim||a.sec)+a.money+a.ar+a.kit);p.forEach((v,j)=>{n++;if(v!==q[j])bad++});M.runRound();M.nextUp();if(!M.over)lvPlan()}return bad+' of '+n}"))
s.ev("()=>{lvEnd();showMenu()}");s.w(300)
g.click('.tile.hot');s.w(200);g.click('.seg button:has-text("Best of 3")');s.w(200);g.click('.gobar .go');s.w(300);g.click('.mfoot button:has-text("Assistant")');s.w(200);g.click('.mfoot .go');s.w(200);g.click('.mfoot .go');s.w(400)
g.click('.ctl button:last-child');s.w(150);g.click('.vm button:has-text("Let the assistant")');s.w(3500);print('assistant started round:',s.ev("()=>[LV.M.phase,LV.M.time.toFixed(1)]"))
for i in range(3):
    if not s.ev("()=>LV.on"): break
    g.click('.ctl button:last-child' if not g.is_visible('.phm') else '.phm');s.w(150);g.click('.vm button:has-text("Skip to the end")');s.w(500);g.click('.mfoot .go');s.w(400)
    if g.query_selector('.intro'): g.click('.mfoot .go');s.w(400)
s.sh('series');print('series card:',g.inner_text('.modal').replace('\n',' ')[:120]);g.click('.mfoot .go');s.w(600);print('menu back',g.is_visible('.tile.hot'))
g.click('.tile.hot');s.w(200);g.click('.seg button:has-text("One map")');g.click('.seg button:has-text("Just watch")');s.w(150);g.click('.gobar .go');s.w(200);g.click('.mfoot .go');s.w(4000);print('watching',s.ev("()=>[LV.M.phase,LV.V.fog]"));s.end()
