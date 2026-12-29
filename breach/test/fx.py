import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("()=>{PL.nolk=1;CFG.op0='hush';CFG.view='fp';liveStart({map:'bank',role:'play',a:3,b:8,dif:'normal',toWin:2,first:0,bans:0,seed:11});startRound();window.A=LV.M.human;LV.M.think=()=>{};LV.M.goLive();LV.M.look=()=>{};A.drv=null;A.x=A.px=13+13.2;A.y=A.py=14+15.2;A.z=A.pz=SH;PL.yaw=-2.1;PL.pit=.02;let k=0;for(const b of LV.M.ag)if(b!==A){b.x=b.px=A.x-3-(k%3)*1.1;b.y=b.py=A.y-3.5-(k++%4)*.9;b.z=b.pz=SH;b.yaw=1+k*.6}}")
s.w(500);s.ev("()=>{window.F=setInterval(()=>{PL.fire=1;A.mag[A.cur]=30},10)}");s.w(500);s.sh('e1');s.ev("()=>{clearInterval(F);PL.fire=0;LV.M.boom(A.x-5,A.y-6,SH+.4,4.6,0,A,0,{k:'he',dig:0})}");s.w(120);s.sh('e2');s.w(500);s.sh('e3');s.w(900);s.sh('e4');s.end()
