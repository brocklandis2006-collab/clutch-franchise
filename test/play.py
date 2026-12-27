import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp)
s.ev("()=>{CFG.style='play';CFG.toWin=5;QP.map='saltworks';QP.start='T';quickUi()}");s.w(150);s.sh(vp+'_pl0');s.g.click('.gobar .go');s.w(200);s.g.click('.mfoot .go');s.w(700)
s.sh(vp+'_pl1');s.g.click('.mfoot .go');s.w(200);s.sh(vp+'_pl2');s.g.click('.pbr .go');s.w(500)
if vp=='d':
    s.g.mouse.move(1000,300);s.g.keyboard.down('d');s.w(2500);s.g.keyboard.up('d');s.g.keyboard.press('f');s.w(200);s.sh(vp+'_pl3');s.g.keyboard.press('g');s.w(300);s.g.mouse.down();s.w(700);s.sh(vp+'_pl4');s.g.mouse.up();s.g.keyboard.press('r');s.w(400)
else:
    T="""([sel,pts])=>{const z=document.querySelector(sel),r=z.getBoundingClientRect();const ev=(t,p)=>z.dispatchEvent(new PointerEvent(t,{pointerId:sel=='.za'?11:12,pointerType:'touch',bubbles:true,clientX:r.left+p[0]*r.width,clientY:r.top+p[1]*r.height}));z.setPointerCapture=()=>{};ev('pointerdown',pts[0]);pts.slice(1).forEach(p=>ev('pointermove',p))}"""
    s.ev(T,['.za',[[.5,.6],[.8,.6]]]);s.w(1800);s.ev(T,['.zb',[[.3,.6],[.6,.45]]]);s.w(500);s.sh(vp+'_pl3')
print(s.ev("()=>{const a=LV.M.me;return[a.name,a.human,a.x,a.y,a.hp,a.mag[a.cur],a.nd,LV.V.cam]}"))
s.w(3000);s.sh(vp+'_pl5')
s.ev("()=>{const M=LV.M;M.me.hp=1;M.hurt(M.me,50,M.teams[1].ag[0],'volk',1)}");s.w(900);s.sh(vp+'_pl6')
if vp=='d': s.g.keyboard.press('e')
else: s.g.click('.prm')
s.w(600);print(s.ev("()=>[LV.M.me.name,LV.M.me.human,LV.M.me.hp]"));s.sh(vp+'_pl7')
s.ev("()=>{lvFinish()}");s.w(300);s.ev("()=>{LV.endOn=0;document.querySelectorAll('.mback').forEach(e=>e.remove());lvEnd();rangeUi()}");s.w(150);s.sh(vp+'_rg0');s.g.click('.gobar .go');s.w(1500);s.sh(vp+'_rg1');s.end()
