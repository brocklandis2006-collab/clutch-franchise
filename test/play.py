# plays the start of a match for real: play.py VP side role
import sys;sys.dont_write_bytecode=True
from pw import S
vp,side,role=sys.argv[1],int(sys.argv[2]),sys.argv[3]
s=S(vp);n=f'{vp}{side}{role[0]}'
s.sh(n+'_menu')
s.ev("([f,r])=>{PL.nolk=1;LV.P=null;LV.st=null;liveStart({map:window.MP||'lodge',role:r,a:3,b:8,dif:'normal',toWin:2,first:f,seed:11})}",[side,role]);s.w(500);s.sh(n+'_pick')
s.ev("()=>startRound()");s.w(3500);s.sh(n+'_prep');print(s.ev("()=>[LV.M.phase,LV.V.tri,LV.ft]"))
s.ev("()=>{LV.M.left=.1}");s.w(4000);s.sh(n+'_live');print(s.ev("()=>[LV.M.phase,LV.M.left,LV.ft,LV.err]"));s.w(6000);s.sh(n+'_live2')
s.end()
