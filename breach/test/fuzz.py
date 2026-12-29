# presses everything at random: fuzz.py vp secs seed role side
import sys,random,time;sys.dont_write_bytecode=True
from pw import S
vp,secs,seed,role,side=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],int(sys.argv[5]);random.seed(seed);s=S(vp)
import os
s.ev(("([f,r,sd])=>{PL.nolk=1;CFG.view='VV';LV.P=null;LV.st=null;liveStart({role:r,a:sd%40,b:(sd*7+3)%40,dif:'easy',map:'MM',toWin:2,first:f,seed:sd,prep:8,time:60})}").replace('VV',os.environ.get('VW','fp')).replace('MM',os.environ.get('MP','lodge')),[side,role,seed]);t0=time.time();n=0;seen=set()
JS="""(r)=>{if(!LV.on){const l=[...document.querySelectorAll('#app button')];const m=[...document.querySelectorAll('.mback button')];const b=(m.length?m:l)[Math.floor(r()*0+Math.random()*(m.length||l.length))];b&&b.click();return'menu'}const w=[...document.querySelectorAll('.mback button')],p=LV.pick?[...LV.hud.pick.querySelectorAll('button')]:[];const L=w.length?w:p.length&&Math.random()<.4?p:null;if(LV.pick&&!w.length&&Math.random()<.25&&!LV.over){startRound();return'start'}if(L){const b=L[Math.floor(Math.random()*L.length)];if(/Leave/.test(b.textContent)&&Math.random()<.9)return'';b.click();return b.textContent.slice(0,14)}if(LV.pick)return'';const K=Object.keys(KEY0);const k=K[Math.floor(Math.random()*K.length)];pressKey(k,Math.random()<.65?1:0);PL.fire=Math.random()<.35?1:0;PL.keys.fwd=Math.random()<.7?1:0;if(is2()){PL.mx=Math.random()*innerWidth;PL.my=Math.random()*innerHeight;if(TOUCH)PL.r2=Math.random()<.6?[Math.random()*2-1,Math.random()*2-1]:null}look((Math.random()-.5)*500,(Math.random()-.5)*160,.003);if(coach()){const c=[...LV.hud.coa.querySelectorAll('button')];if(c.length)c[Math.floor(Math.random()*c.length)].click();if(Math.random()<.2)coachTap(Math.random()*innerWidth,Math.random()*innerHeight)}const a=LV.M.human;if(a&&(!isFinite(a.x+a.y+a.z)||a.z<-1||a.z>12))throw new Error('lost '+[a.x,a.y,a.z]);return LV.M.phase+LV.M.round}"""
JS=JS.replace("(r)=>","()=>").replace("r()*0+","")
while time.time()-t0<secs:
    r=s.ev(JS);n+=1;seen.add(r)
    s.w(60)
print(vp,seed,role,'actions',n,'over',s.ev("()=>LV.over||0"),'stuck errors',s.ev("()=>LV.err||0"),sorted(x for x in seen if x)[:12]);s.end()
