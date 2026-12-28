import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp);n='j'+vp+'_'
s.ev("()=>{PL.nolk=1;CFG.op1='anvil';CFG.op0='rivet';CFG.lo=null;liveStart({map:'station',role:'play',a:3,b:8,dif:'normal',toWin:2,first:0,seed:12})}");s.w(900);s.sh(n+'pick')
s.ev("()=>{startRound();LV.M.goLive();const M=LV.M;M.kill(M.ag[7],M.ag[0],'gun',0,0);M.kill(M.ag[1],M.ag[8],'gun',0,0)}");s.w(900);s.sh(n+'play')
s.ev("()=>{liveEnd();liveStart({map:'station',role:'coach',a:3,b:8,dif:'normal',toWin:2,first:0,seed:12});startRound();LV.M.goLive()}");s.w(1500);s.sh(n+'coach')
s.ev("()=>{liveEnd();opsUi()}");s.w(900);s.sh(n+'ops');s.end()
