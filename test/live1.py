import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp);s.w(1500);s.sh(vp+'_menu');s.g.click('.tile.hot');s.w(300);s.sh(vp+'_quick')
s.ev("QP.map=%r;CFG.style='calls';quickUi()"%(sys.argv[2] if len(sys.argv)>2 else 'saltworks'));s.g.click('.gobar .go');s.w(300);s.sh(vp+'_intro');s.g.click('.mfoot .go');s.w(700);s.sh(vp+'_buy');s.g.click('.plan .go')
s.w(9000);s.sh(vp+'_live1');s.w(9000);s.sh(vp+'_live2');s.w(9000);s.sh(vp+'_live3');s.end()
