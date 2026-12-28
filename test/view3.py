# first and third person pictures: view3.py vp map[,map] -> /tmp/s_<map>_fp.png, _tp.png
import sys;sys.dont_write_bytecode=True
from pw import S
vp,ids=sys.argv[1],sys.argv[2].split(',')
s=S(vp)
for m in ids:
    print(m,s.ev("""async(m)=>{CFG.ptip=1;CFG.pv='fp';PLY.nolk=1;const W=baseWorld();const t0=performance.now();const ok=gl3();if(ok)build3(m);const t1=performance.now()-t0;liveMatch({map:m,A:W[3],B:W[8],you:0,play:0,style:'play',toWin:5,rt:80,seed:11,startT:0,dif:'normal'});lvGo();const M=LV.M;const a=M.me;a.human=0;for(let i=0;i<30*9;i++){M.step(1/30);if(a.hp<=0)break}M.ev.length=0;a.human=1;a.inp=INP0();a.hp=100;a.prim=a.cur='volk';a.mag.volk=30;M.dieN=0;const h=M.hurt;M.hurt=function(b,...r){if(b!==a)h.call(this,b,...r)};C3.who=a;C3.yaw=a.ang;C3.pit=0;return[ok,Math.round(t1),G3.tris]}""",m));s.w(500);s.sh(m+'_fp');s.ev("()=>setPv('tp')");s.w(500);s.sh(m+'_tp');s.ev("()=>{CFG.pv='fp';lvEnd()}")
s.end()
