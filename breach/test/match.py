# whole matches through the real screens, time sped up; then script time per frame
import sys;sys.dont_write_bytecode=True
from pw import S
import os
s=S('d');s.ev("m=>{window.MP=m}",os.environ.get('MP','lodge'))
s.ev("()=>{CFG.board=0}")
for role,first in(('play',0),('coach',1)):
    s.ev("([r,f])=>{PL.nolk=1;LV.P=null;LV.st=null;LV.over=0;liveStart({map:MP,role:r,a:5,b:9,dif:'normal',toWin:3,first:f,seed:4,bans:0})}",[role,first]);log=[]
    for k in range(400):
        r=s.ev("""()=>{if(LV.over)return'over';if(LV.pick){startRound();return'round '+LV.M.round+' side '+mySide()}const M=LV.M;for(let i=0;i<240&&M.phase!=='over';i++)M.step();return null}""")
        if r:log.append(r)
        if r=='over':break
        s.w(40)
    print(role,log,s.ev("()=>[LV.M.score,LV.M.hist.map(h=>h.why+h.t).join(),LV.err||0]"));s.sh('m_'+role);s.ev("()=>{LV.over=0;liveEnd()}");s.w(200)
s.ev("()=>{PL.nolk=1;LV.P=null;liveStart({map:MP,role:'play',a:5,b:9,dif:'normal',toWin:3,first:0,seed:4});startRound();const M=LV.M;M.goLive();const a=M.human;a.drv=null;a.x=13+9;a.y=13+12;a.z=SH;PL.yaw=0;PL.pit=0;M.think=()=>{};a.mag[a.cur]=9999}");s.w(500)
print('script ms/frame while shooting',s.ev("""()=>new Promise(r=>{let t=0,n=0,mx=0;const V=LV.V,d=V.draw;V.draw=function(...a){const q=performance.now();d.apply(this,a);const k=performance.now()-q;t+=k;mx=Math.max(mx,k);n++};PL.fire=1;const iv=setInterval(()=>{PL.yaw+=.05;LV.M.human.mag[LV.M.human.cur]=99},50);setTimeout(()=>{clearInterval(iv);PL.fire=0;V.draw=d;r([(t/n).toFixed(1),mx.toFixed(1),n,V.bits.length,V.tri])},5000)})"""));s.sh('m_shoot')
print('buffers',s.ev("()=>G3.hgl.B.size"));s.end()
