import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];s=S(vp);n='c'+vp+'_'
s.ev("()=>{CFG.board=1;liveStart({map:'lodge',role:'coach',a:3,b:8,dif:'normal',toWin:3,first:0,seed:12})}");s.w(900);s.sh(n+'ban')
s.ev("()=>{const b=[...document.querySelectorAll('.bnb')];b[0].click();[...document.querySelectorAll('.bnb')][10].click();[...document.querySelectorAll('.pkin .go')].pop().click()}");s.w(300);s.sh(n+'ban2')
s.ev("()=>[...document.querySelectorAll('.pkin .go')].pop().click()");s.w(400);s.sh(n+'pick')
s.ev("()=>[...document.querySelectorAll('.pkin .seg button')].find(b=>b.textContent==='Scouting').click()");s.w(300);s.sh(n+'scout')
s.ev("()=>{[...document.querySelectorAll('.pkin .go')].pop().click()}");s.w(400)
s.ev("()=>{const M=LV.M;while(M.phase==='prep'&&M.left>.2)M.step();}");s.w(1200);print('board',s.ev("()=>LV.board"));s.sh(n+'att')
print(s.ev("""()=>{const A=LV.hud.brd.boardApi,c=document.querySelector('.bdcv'),r=c.getBoundingClientRect();const ev=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+r.width*x,clientY:r.top+r.height*y,pointerId:1,bubbles:true}));c.setPointerCapture=()=>{};const tap=(x,y)=>{ev('pointerdown',x,y);ev('pointerup',x,y)};A.st.sel=1;A.draw();tap(.12,.4);A.st.tool='look';tap(.4,.5);A.st.tool='place';A.draw();return JSON.stringify(A.pl)}"""));s.w(200);s.sh(n+'att2')
s.ev("()=>LV.hud.brd.boardApi.done()");s.w(700);s.ev("()=>{selCoach(LV.M.ag.find(a=>a.s===0&&a.i===1&&a.hp>0))}");s.w(500);s.sh(n+'live');s.w(2500);s.ev("()=>{LV.paused=1;const a=LV.top.sel;if(a){LV.top.aim='move';const p=proj3(a.x+3,a.y+1,a.z);coachTap(p[0]*innerWidth,p[1]*innerHeight)}}");s.w(400);print(s.ev("()=>{const a=LV.top.sel;return a&&[a.name,JSON.stringify(a.bot.od),a.x,a.y,LV.top.aim]}"));s.sh(n+'order')
s.ev("()=>{LV.paused=0;const M=LV.M;let k=0;while(M.phase!=='end'&&k++<9000)M.step()}");s.w(4500);s.sh(n+'pick2')
s.ev("()=>[...document.querySelectorAll('.pkin .seg button')].find(b=>b.textContent==='Last round').click()");s.w(400);s.sh(n+'last')
s.ev("()=>{liveEnd();liveStart({map:'station',role:'coach',a:3,b:8,dif:'normal',toWin:3,first:1,seed:12,bans:0});startRound()}");s.w(900);s.sh(n+'def')
s.ev("()=>{const A=LV.hud.brd.boardApi;A.st.tool='walls';A.draw()}");s.w(200)
print(s.ev("""()=>{const A=LV.hud.brd.boardApi,c=document.querySelector('.bdcv'),r=c.getBoundingClientRect(),M=LV.M,W=M.H.hw+4,D=M.H.hh+4;c.setPointerCapture=()=>{};const w=M.walls.filter(w=>M.H.stand(...M.H.npos(w.in)));let n=0;for(const q of w.filter((q,i)=>i%4===0).slice(0,3)){const x=r.left+(q.x-M.m.at[0]+2)/W*r.width,y=r.top+(q.y-M.m.at[1]+2)/D*r.height;for(const t of['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}))}return JSON.stringify(A.pl)}"""));s.w(200);s.sh(n+'def2')
s.ev("()=>LV.hud.brd.boardApi.done()");s.w(900);s.sh(n+'dlive');s.end()
