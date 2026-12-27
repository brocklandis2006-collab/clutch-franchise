import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp)
s.ev("()=>{LK.coins=5000;for(let i=0;i<26;i++){const r=rollItem(RND);lkAdd(r.k,r)}LK.eq.volk=lkAdd('volk',{f:'dragon',sd:3,w:0}).u;lockerUi('items')}");s.w(200);s.sh(vp+'_lk1')
s.ev("()=>lockerUi('cases')");s.w(100);s.sh(vp+'_lk2');s.g.click('.case .go >> nth=2');s.w(1200);s.sh(vp+'_lk3');s.w(4200);s.sh(vp+'_lk4');s.g.click('.mfoot .go')
for t in ['shop','work','chal']:
    s.ev("t=>lockerUi(t)",t);s.w(150);s.sh(vp+'_lk_'+t)
s.ev("()=>lockerUi('work')");s.g.click('.wkv canvas',position={'x':120,'y':40});s.w(100);s.g.click('.wk .mfoot .go');s.w(300);s.sh(vp+'_lk5')
print(s.ev("()=>[LK.items.length,LK.items.at(-1),document.documentElement.scrollWidth-innerWidth]"));s.end()
