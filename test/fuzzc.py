# a coach who presses everything: fuzzc.py vp secs seed map
import sys,random,time;sys.dont_write_bytecode=True
from pw import S
vp,secs,seed,mp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];s=S(vp)
s.ev("([m,sd])=>{CFG.board=1;CFG.cview='2d';liveStart({map:m,role:'coach',a:sd%26,b:(sd*7+3)%26,dif:'normal',toWin:2,first:sd%2,seed:sd,prep:14,time:80})}",[mp,seed]);t0=time.time();n=0;seen={}
JS="""()=>{const R=Math.random;if(LV.over){const c=LV.cfg;liveEnd();liveStart(Object.assign({},c,{seed:0,first:1-c.first}));return'again'}
const cp=(c,x,y,u)=>{for(const t of u)c.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,pointerType:'mouse',bubbles:true}))};
if(LV.on&&!LV.pick&&!LV.board&&LV.M.H&&R()<.35){for(let i=0;i<90;i++){if(LV.M.phase==='over'||LV.board)break;LV.M.step()}for(const e of LV.M.ev.splice(0)){LV.V.on(e);liveEv(e)}}
if(!LV.pick&&LV.board&&R()<.6){const c=document.querySelector('.brd .bdcv');if(c){c.setPointerCapture=()=>{};const r=c.getBoundingClientRect(),x=r.left+R()*r.width,y=r.top+R()*r.height;cp(c,x,y,['pointerdown']);if(R()<.5)cp(c,x+R()*60-30,y+R()*60-30,['pointermove','pointermove']);cp(c,x,y,['pointerup']);return'board tap'}}
if(!LV.pick&&!LV.board&&R()<.35){LV.cv.setPointerCapture=()=>{};const x=R()*innerWidth,y=R()*innerHeight;cp(LV.cv,x,y,['pointerdown','pointerup']);return'view tap'}
const M=[...document.querySelectorAll('#modals button')],l=(M.length?M:[...document.querySelectorAll('#live button')]).filter(b=>b.offsetParent&&!b.disabled&&!/Leave|Menu/.test(b.textContent));if(!l.length)return null;const b=l[Math.floor(R()*l.length)];const t=b.textContent.slice(0,14);b.click();return t}"""
while time.time()-t0<secs:
    r=s.ev(JS);n+=1;seen[r]=seen.get(r,0)+1;s.w(35)
print(vp,seed,mp,'actions',n,'kinds',len(seen),'rounds',s.ev("()=>LV.M.round"),'caught',s.ev("()=>LV.err||0"),'last',s.ev("()=>[LV.pick,LV.board,LV.M.phase]"));s.end()
