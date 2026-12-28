# pictures of a map in the 2.5D camera: tilt.py vp map [z] -> /tmp/s_*.png
import sys;sys.dont_write_bytecode=True
from pw import S
vp,ids=sys.argv[1],sys.argv[2].split(',')
s=S(vp)
for m in ids:
    print(m,s.ev("""async(m)=>{CFG.ptip=1;CFG.cam3=1;const W=baseWorld(),t0=performance.now();tiltPic(m);const t1=performance.now()-t0;liveMatch({map:m,A:W[3],B:W[8],you:0,style:'plan',toWin:5,rt:80,seed:11,startT:0,dif:'normal'});lvGo();const M=LV.M;for(let i=0;i<30*14;i++){M.step(1/30);M.ev.length=0}LV.V.fog=-1;LV.V.mode='map';LV.pause=1;return Math.round(t1)}""",m));s.w(900);s.sh(m+'_tm')
    s.ev("()=>{const M=LV.M,V=LV.V,a=M.alive(0)[0];V.mode='free';V.free={x:a.x,y:a.y,z:34};}");s.w(900);s.sh(m+'_tz');s.ev("()=>{LV.V.fog=0}");s.w(500);s.sh(m+'_tf');s.ev("()=>lvEnd()")
s.end()
