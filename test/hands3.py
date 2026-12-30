# guns in first person: hands3.py key[+finish] ...   pictures /tmp/s_h1.png ...
import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("""()=>{CFG.ptip=1;CFG.pv='fp';PLY.nolk=1;const W=baseWorld();liveMatch({map:'neon',A:W[3],B:W[8],you:0,play:0,style:'play',toWin:5,rt:80,seed:7,startT:0,dif:'normal'});lvGo();const M=LV.M,a=M.me;window.A=a;const N=M.N;M.tacT=M.tacCT=()=>{};M.endRound=()=>{};const c=N.mid;a.x=a.px=c[0]+.5;a.y=a.py=c[1]+.5;let best=0,an=0;for(let k=0;k<40;k++){const r=N.ray(a.x,a.y,Math.cos(k*.157),Math.sin(k*.157),40);if(r>best){best=r;an=k*.157}}let i=0;for(const q of M.ag){if(q===a)continue;q.dummy=1;i++;q.x=q.px=a.x+Math.cos(an+(i%3-1)*.2)*(4+i);q.y=q.py=a.y+Math.sin(an+(i%3-1)*.2)*(4+i)}C3.who=a;C3.yaw=an;C3.pit=0;window.OS=skinFor}""")
for i,a in enumerate(sys.argv[1:]):
    k,_,f=a.partition('+');s.ev("([k,f])=>{const t=WP[k].t==='pistol'||WP[k].t==='zap';if(t)A.sec=k;else A.prim=k;A.cur=k;A.mag[k]=WP[k].mag;skinFor=(M,a,q)=>f&&q===k?{f,sd:7,w:0,st:[]}:null}",[k,f]);s.w(900);s.sh('h%d'%(i+1))
s.end()
