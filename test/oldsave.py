# a career saved by v1 and v3 must open and carry on in the new build
import sys,json;sys.dont_write_bytecode=True
from pw import S
import os
for f in sys.argv[1:]:
    for mode in('gm','coach'):
        s=S('d',f);j=s.ev("""async(mode)=>{SLOT=0;newWorld({mode,me:11,teams:baseWorld(),you:{name:'Zed',nat:'USA',face:5,age:36}});for(let i=0;i<160;i++){if(needsYou())answer(needsYou(),1);if(me().players.length<5)fixTeam(me());if(tickDay()==='match')simMine(today())}await new Promise(r=>setTimeout(r,500));return JSON.stringify(G)}""",mode);s.end()
        n=S('d');r=n.ev("""async(j)=>{G=JSON.parse(j);SLOT=1;await saveNow();G=null;await loadSlot(1);const h0=G.h;for(const t of['home','squad','prac','mkt','comp','world','off']){CV.tab=t;draw()}for(let i=0;i<150;i++){if(needsYou())answer(needsYou(),0);if(me().players.length<5)fixTeam(me());if(tickDay()==='match')simMine(today())}document.querySelectorAll('.mback').forEach(m=>m.remove());while(!today()){if(needsYou()){answer(needsYou(),0);continue}tickDay()}const m=today();return[halfN(G.h),me().n,G.log,Math.round(G.cash)]}""",j);print(os.path.basename(f),mode,r);n.w(200);n.ev("()=>matchDay(today())");n.g.click('.mfoot .go');n.w(200);n.end()
