import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp);n='q'+vp+'_'
def go(side,role='play',op=None):
    s.ev("([f,r,op])=>{PL.nolk=1;LV.P=null;LV.st=null;if(op)CFG['op'+f]=op;CFG.att={tern:{s:'holo',b:'comp',g:'vert',l:'laser'},basalt:{s:'dot'}};liveStart({map:window.MP||'lodge',role:r,a:3,b:8,dif:'normal',toWin:2,first:f,seed:11});startRound();window.A=LV.M.human}",[side,role,op])
def put(x,y,l,yaw,pit=0): s.ev("([x,y,l,w,p])=>{A.x=A.px=x+13;A.y=A.py=y+13;A.z=A.pz=l*SH;PL.yaw=w;PL.pit=p;A.drv=null}",[x,y,l,yaw,pit])
s.w(2500);s.sh(n+'menu')
go(0);s.w(4000);s.sh(n+'drone')
s.ev("()=>{LV.M.think=()=>{};LV.M.goLive();for(const b of LV.M.ag)if(b.s&&b!==A){b.hp=100}}");put(5.5,16.55,0,-1.57,.2);s.w(700);s.sh(n+'wall');s.ev("()=>{pressKey('jump',1);PL.keys.fwd=1}");s.w(2600);s.ev("()=>{PL.keys.fwd=0;CFG.view='tp'}");s.w(400);s.sh(n+'rope')
s.ev("()=>{A.rope=null;PL.st=2}");put(6,14,1,0,-.02);s.ev("()=>{const b=LV.M.ag[2];b.x=b.px=13+9;b.y=b.py=13+13;b.z=SH;LV.M.knock(b,LV.M.ag[8],WP.wasp)}");s.w(1500);s.sh(n+'prone');s.ev("()=>{PL.st=0;PL.lean=1;PL.ads=1;CFG.view='fp'}");put(8.2,13.4,1,-.3,-.3);s.w(900);s.sh(n+'ads')
s.ev("()=>liveEnd()");go(1,'play','owl');put(8.5,8.5,0,0);s.ev("()=>droneKey(A)");s.w(900);s.sh(n+'cam')
s.ev("()=>{const M=LV.M;droneKey(A);M.goLive();M.score=[2,0];M.over=true;M.winner=0;M.hist=[{s:0,t:0,why:'wipe',site:0},{s:1,t:0,why:'time',site:1}];M.phase='over'}");s.w(700);s.sh(n+'over')
s.ev("()=>{liveEnd();setupUi('play')}");s.w(300);s.sh(n+'setup');s.ev("()=>opsUi()");s.w(300);s.sh(n+'ops');s.ev("()=>helpUi()");s.w(300);s.sh(n+'help');s.end()
