import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp);n='i'+vp+'_'
s.ev("()=>{PL.nolk=1;CFG.op1='anvil';CFG.op0='rivet';CFG.lo=null;CFG.att={tern:{s:'holo',b:'comp',g:'vert',l:'laser'}};liveStart({map:'station',role:'play',a:3,b:8,dif:'normal',toWin:2,first:0,seed:12});[...document.querySelectorAll('.opb')].find(b=>/Hush/.test(b.textContent)).click()}");s.w(500);s.sh(n+'load');s.ev("()=>{LV.hud.pick.scrollTop=9999}");s.w(200);s.sh(n+'load2')
s.ev("()=>{liveEnd();liveStart({map:'bank',role:'play',a:3,b:8,dif:'normal',toWin:2,first:1,seed:12});startRound();window.A=LV.M.human}");s.w(1500);s.sh(n+'def')
s.ev("()=>{LV.M.goLive();LV.M.kill(A,LV.M.ag[0],'boom',0,0)}");s.w(900);s.sh(n+'dead');s.ev("()=>pressKey('drone',1)");s.w(500);s.sh(n+'deadcam');s.ev("()=>pressKey('use',1)");s.w(400);print(s.ev("()=>[A.hp,!!A.camv,PL.ci]"))
s.ev("()=>{liveEnd();setupUi('play')}");s.w(300);s.sh(n+'setup');s.end()
