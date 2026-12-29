# the gun in first person: hip, aiming, reload steps. hands.py name=key[,ads][,rl] ...
import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("()=>{PL.nolk=1;CFG.op0='hush';CFG.view='fp';liveStart({map:'bank',role:'play',a:3,b:8,dif:'normal',toWin:2,first:0,bans:0,seed:11});startRound();window.A=LV.M.human;LV.M.think=()=>{};LV.M.goLive();LV.M.look=()=>{};A.drv=null;A.x=A.px=13+13.2;A.y=A.py=14+15.2;A.z=A.pz=SH;PL.yaw=-2.1;PL.pit=.02}")
for a in sys.argv[1:]:
    n,k=a.split('=');q=k.split(',');s.ev("([k,ads,rl])=>{const p=k.split('~');window.K&&clearInterval(K);A.cur=A.prim=gunKey(p[0],{s:p[1],b:p[2],g:p[3],l:p[4]});A.mag[A.cur]=30;PL.ads=ads;A.rel=0;if(rl){window.K=setInterval(()=>{A.rel=WP[A.cur].rel*(1-rl)},5)}}",[q[0],int(q[1]) if len(q)>1 else 0,float(q[2]) if len(q)>2 else 0]);s.w(900);s.sh(n)
s.end()
