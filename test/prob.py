import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp)
s.g.click('.tile:has-text("Pro player")');s.w(200);s.sh(vp+'_pr0');s.g.fill('input[type=text]','brock');s.g.click('.tgrid button >> nth=1');s.g.click('.gobar .go');s.w(600);s.sh(vp+'_pr1')
for i,t in enumerate(['squad','prac','mkt','comp','off']): s.ev("t=>{CV.tab=t;draw()}",t);s.w(120);s.sh(f'{vp}_prt{i}')
for i in range(12):
    if 'Match' in s.g.inner_text('.cbtn'):break
    if 'Decide' in s.g.inner_text('.cbtn'): s.ev("()=>{CV.tab='home';draw()}");s.g.click('.mail.ask .mo2 button >> nth=0')
    else: s.g.click('.cbtn')
    s.w(100)
s.g.click('.cbtn');s.w(200);s.sh(vp+'_pr2');s.g.click('.mfoot .go');s.w(300);s.g.click('.mfoot .go');s.w(500);
if s.g.query_selector('.modal:has-text("Controls")'): s.sh(vp+'_pr3');s.g.click('.mfoot .go')
s.w(200);s.g.click('.pbr .go');s.w(1500);s.sh(vp+'_pr4');print(s.ev("()=>[LV.M.me.name,LV.M.me.p.me]"));s.ev("()=>{LV.cfg.onQuit()}");s.w(400);s.sh(vp+'_pr5');s.g.click('.mfoot .go');s.w(500);s.sh(vp+'_pr6');s.g.click('.mfoot .go');s.w(200)
s.ev("()=>{for(let i=0;i<120;i++){const y=needsYou();if(y){answer(y,2%y.opts.length);continue}if(today()){simMine(today());continue}tickDay()}Q.toast.length=0;Q.trophy.length=0;CV.tab='home';draw()}");s.w(300);s.sh(vp+'_pr7');s.ev("()=>{document.querySelectorAll('.mback').forEach(m=>m.remove());CV.tab='off';draw();saveNow()}");s.w(300);s.sh(vp+'_pr8');s.ev("()=>quitCareer()");s.w(500);s.sh(vp+'_pr9');s.end()
