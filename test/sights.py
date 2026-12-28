import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("()=>{PL.nolk=1;CFG.op0='hush';CFG.view='fp';liveStart({map:'bank',role:'play',a:3,b:8,dif:'normal',toWin:2,first:0,seed:11});startRound();window.A=LV.M.human;LV.M.think=()=>{};LV.M.goLive();LV.M.look=()=>{};A.drv=null;A.x=A.px=13+13.2;A.y=A.py=14+15.2;A.z=A.pz=SH;PL.yaw=-2.1;PL.pit=.02}")
for k,at in [('iron','tern~iron~none~none~laser'),('dot','tern~dot~supp~vert~none'),('reflex','lark~reflex~none~angle~none'),('holo','orrin~holo~comp~vert~laser'),('x15','basalt~x15~none~none~none'),('x25','harrow~x25~none~none~none'),('x4','quill~x4~brake~none~none'),('pist','spur~dot~none~none~laser')]:
    s.ev("k=>{const p=k.split('~');A.cur=A.prim=gunKey(p[0],{s:p[1],b:p[2],g:p[3],l:p[4]});A.mag[A.cur]=30;PL.ads=1;PL.lean=0}",at);s.w(900);s.sh('s_'+k)
s.ev("()=>{PL.ads=0;PL.lean=1}");s.w(700);s.sh('s_lr');s.ev("()=>{PL.lean=-1}");s.w(700);s.sh('s_ll');s.ev("()=>{PL.lean=0;A.shd=1}");s.w(500);s.sh('s_shield');s.ev("()=>{A.shd=0;CFG.view='tp';PL.lean=1}");s.w(700);s.sh('s_tpl');s.end()
