# pictures for judging graphics: scene.py map name=x,y,level,yaw,pitch[,mode] ... people=1 puts a group in front
import sys;sys.dont_write_bytecode=True
from pw import S
import os
s=S(os.environ.get('VP','d'));mp=sys.argv[1]
s.ev("([m])=>{CFG.view='fp';PL.nolk=1;LV.P=null;LV.st=null;liveStart({role:'play',a:3,b:8,dif:'easy',toWin:2,bans:0,first:0,seed:5,map:m,prep:3,time:150});startRound();const M=LV.M;M.think=()=>{};M.goLive();window.hudOff=()=>document.querySelectorAll('.hud,.toast').forEach(e=>e.style.opacity=0)}",[mp]);s.w(300)
for a in sys.argv[2:]:
    n,v=a.split('=');v=v.split(',');x,y,l,yaw,p=map(float,v[:5]);md=v[5] if len(v)>5 else 'fp'
    s.ev("""([x,y,l,yaw,p,md])=>{const M=LV.M,a=M.human;CFG.view=md==='tp'?'tp':'fp';M.bomb.t=99;a.drv=null;a.hp=100;a.x=a.px=M.H.m.at[0]+x;a.y=a.py=M.H.m.at[1]+y;a.z=a.pz=l*SH;PL.yaw=a.yaw=yaw;PL.pit=a.pit=p;let k=0;const pp=md==='people'||md==='tp';for(const b of M.ag){if(b===a)continue;if(!pp){b.x=b.px=2;b.y=b.py=2;continue}const i=k++,r=2.2+(i%3)*1.3,w=yaw+(i-4)*.17;const X=a.x+Math.cos(w)*r*1.1,Y=a.y+Math.sin(w)*r*1.1;b.x=b.px=X;b.y=b.py=Y;b.z=b.pz=a.z;b.yaw=yaw+Math.PI+(i-4)*.35;b.st=i%4===1?1:0;b.hp=100;b.down=0}}""",[x,y,l,yaw,p,md]);s.w(700);s.sh(n)
s.end()
