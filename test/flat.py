# plays from above with a real mouse and keyboard: flat.py [vp]
import sys,math;sys.dont_write_bytecode=True
from pw import S
import os
vp=sys.argv[1] if len(sys.argv)>1 else 'd';s=S(vp);pg=s.g
s.ev("(m)=>{CFG.view='2d';LV.P=null;LV.st=null;liveStart({role:'play',a:3,b:8,dif:'easy',toWin:2,first:0,seed:5,map:m,prep:6,time:150})}",os.environ.get('MP','lodge'));s.w(500);s.ev("()=>{LV.pick&&startRound()}");s.w(600)
st=lambda:s.ev("()=>{const a=LV.M.human;return{ph:LV.M.phase,x:a.x,y:a.y,z:a.z,yaw:PL.yaw,pit:PL.pit,hp:a.hp,drv:!!a.drv,cam:C3.ob||0,fl:LV.cam&&LV.cam.fl,p:proj3(a.x,a.y,a.z),lock:!!document.pointerLockElement,err:LV.err||0}}")
print('prep',st());s.sh('f1')
s.ev("()=>{const M=LV.M;M.left=0}");s.w(1500);print('live',st())
s.ev("()=>{const a=LV.M.human;if(a.drv)droneKey(a)}");s.w(300)
W,H=s.ev("()=>[innerWidth,innerHeight]")
if vp=='d':
    for nm,k,dx,dy in(('right','d',1,0),('up','w',0,-1),('left','a',-1,0),('down','s',0,1)):
        for mx,my in((.8,.3),(.2,.7)):
            pg.mouse.move(W*mx,H*my);s.w(200);a=st();pg.keyboard.down(k);s.w(700);pg.keyboard.up(k);b=st();print(nm,'mouse',mx,my,'moved %.2f %.2f'%(b['x']-a['x'],b['y']-a['y']),'yaw %.2f'%b['yaw'],'pit %.2f'%b['pit'])
    # aim at an enemy put 5 m away in the open, chest then head
    s.ev("()=>{const M=LV.M,a=M.human;M.dif=null;const e=M.ag.find(q=>q.s!==a.s);window.E=e;window.hold=setInterval(()=>{e.x=a.x-5;e.y=a.y;e.z=a.z;e.st=0;e.stv=0;e.down=0;e.hp=Math.max(e.hp,1);e.vx=e.vy=0;a.hp=100;a.down=0},15)}");s.w(500)
    for nm,z in(('chest',1.1),('head',1.62)):
        for _ in range(6):
         p=s.ev("(z)=>{const p=proj3(E.x,E.y,E.z+z);return[p[0]*innerWidth,p[1]*innerHeight]}",z);pg.mouse.move(*p);s.w(200)
        print(nm,'over',s.ev("()=>[!!PL.over,PL.head]"),end=' ');s.ev("()=>{window.n0=LV.M.stats[E.t][E.i].d;E.hp=100;window.hs=0;const on=LV.V.on.bind(LV.V)}");pg.mouse.down();s.w(700);pg.mouse.up();print('enemy hp after',s.ev("()=>Math.round(E.hp)"),st()['hp']);s.sh('f2' if nm=='chest' else 'f3');s.ev("()=>{E.hp=100}")
    s.ev("()=>clearInterval(hold)")
s.sh('f4');print('page errors',st()['err']);s.end()
