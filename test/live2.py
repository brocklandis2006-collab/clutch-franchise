import sys;sys.dont_write_bytecode=True
from pw import S
# career match coached live with direct orders, on a given screen
vp=sys.argv[1];s=S(vp)
s.ev("""async()=>{const W=baseWorld();SLOT=0;newWorld({mode:'gm',me:14,teams:W,you:{name:'T',nat:'USA',face:5,age:36}});CFG.style='direct';CFG.toWin=5;enter();}""");s.w(200)
for i in range(12):
    if 'Match' in s.g.inner_text('.cbtn'):break
    if 'Decide' in s.g.inner_text('.cbtn'): s.g.click('.mail.ask .mo2 button >> nth=0')
    else: s.g.click('.cbtn')
    s.w(100)
s.g.click('.cbtn');s.w(200);s.g.click('.mfoot .go');s.w(300);s.sh(vp+'2_veto')
s.g.click('.mfoot button:has-text("Assistant")');s.w(300);s.g.click('.mfoot .go');s.w(200);s.g.click('.mfoot .go');s.w(500);s.sh(vp+'2_buy');s.g.click('.plan .go');s.w(1500)
s.g.click('.p0 .pc >> nth=0');s.w(200);p=s.ev("()=>{const a=LV.M.ag[1];const r=LV.V.toS(LV.M.N.mid[0],LV.M.N.mid[1]);return r}");s.g.mouse.click(p[0],p[1]);s.w(1500);s.sh(vp+'2_order')
print('order',s.ev("()=>{const a=LV.M.ag.filter(a=>a.ord);return a.map(a=>[a.name,a.ord.x,a.ord.y])}"))
s.g.keyboard.press('0') if vp=='d' else s.g.click('.ordb button:has-text("All")');s.w(100);s.g.mouse.click(p[0]+20,p[1]+10);s.w(1500);s.sh(vp+'2_all')
s.g.click('.ctl button:has-text("Skip")');s.w(700);s.sh(vp+'2_ban');s.w(1500)
s.g.click('.phm' if s.g.is_visible('.phm') else '.ctl button:last-child');s.w(200);s.sh(vp+'2_menu');s.g.click('.vm button:has-text("Skip to the end")');s.w(500);s.sh(vp+'2_fin');s.g.click('.mfoot .go');s.w(500)
if s.g.query_selector('.intro'): s.g.click('.mfoot .go');s.w(500);s.g.click('.ctl button:last-child');s.w(200);s.g.click('.vm .bad');s.w(1500);s.sh(vp+'2_q')
for i in range(3):
    b=s.g.query_selector('.mback .mfoot .go')
    if b: b.click();s.w(500)
print(s.ev("()=>[G.log,G.ms.filter(m=>m.r&&(m.a===G.me||m.b===G.me)).map(m=>m.r.s.join('-')),LV.on,document.querySelectorAll('.mback').length]"));s.sh(vp+'2_after');s.end()
