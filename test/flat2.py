# pictures of 2D play: flat2.py vp name map role side secs x y floor
import sys;sys.dont_write_bytecode=True
from pw import S
vp,nm,mp,role,side,secs=sys.argv[1:7];pos=[float(v) for v in sys.argv[7:]];s=S(vp)
s.ev("([m,r,f])=>{CFG.view='2d';CFG.cview='2d';LV.P=null;LV.st=null;liveStart({role:r,a:3,b:8,dif:'easy',toWin:2,bans:0,first:f,seed:7,map:m,prep:8,time:150})}",[mp,role,int(side)]);s.w(300);s.ev("()=>{LV.pick&&startRound()}");s.w(300)
s.ev("(n)=>{const M=LV.M;for(let i=0;i<n*30;i++){if(M.phase==='over')break;M.step();M.ev.length=0}if(M.human){M.human.drv=null;if(M.human.hp<=0){M.human.hp=100;M.human.down=0}}}",float(secs))
if pos: s.ev("([x,y,l])=>{const a=LV.M.human;a.x=a.px=LV.M.H.m.at[0]+x;a.y=a.py=LV.M.H.m.at[1]+y;a.z=l*SH;a.vz=0;a.drv=null}",pos)
W,H=s.ev("()=>[innerWidth,innerHeight]")
if vp=='d': s.g.mouse.move(W*.68,H*.36)
s.w(1200);s.sh(nm);print(nm,s.ev("()=>[LV.M.phase,LV.M.human&&LV.M.human.hp,C3.ob,LV.err||0]"));s.end()
