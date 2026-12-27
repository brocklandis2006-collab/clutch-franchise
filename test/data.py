import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
# save, reload the page, continue
s.ev("async()=>{SLOT=0;newWorld({mode:'gm',me:9,teams:baseWorld(),you:{name:'Zed',nat:'USA',face:5,age:36}});for(let i=0;i<30;i++){if(tickDay()==='match')simMine(today())}await saveNow()}")
a=s.ev("()=>JSON.stringify([G.d,G.cash,G.log,me().n,G.ms.length])");s.g.reload();s.w(900);print('continue tile:',s.g.inner_text('.tile.cont').replace('\n',' | '));s.g.click('.tile.cont');s.w(500)
print('same after reload:',a==s.ev("()=>JSON.stringify([G.d,G.cash,G.log,me().n,G.ms.length])"))
s.ev("()=>quitCareer()");s.w(600)
# importer
def imp(t): return s.ev("(t)=>{const r=readRoster(t);return r.err?{err:r.err}:{n:r.n,np:r.np,notes:r.notes,teams:r.teams.length,s:r.teams.filter(x=>x.players.length<5).length,ex:r.teams.flatMap(t=>t.players.map(p=>[t.n,p.name,p.nat,p.role,p.age,ovr(p)])).filter(x=>/ace|Bo |zed/i.test(x[1])).slice(0,3)}}",t)
print(imp("Team,Player,Country,Role,Age,Overall\nMy Team,ace,USA,Entry,21,78\nMy Team,\"Bo \"\"B\"\" Lee\",South Korea,AWPer,19,91\n"))
print(imp("Player\tTeam\tRating 2.0\tCountry\nzed\tVoltage\t1.25\tFrance\nq\tVoltage\t0.88\tde\nw\tNew Org\t1.05\tMars"))
print(imp("hello"));print(imp("[1,2"));print(imp('{"teams":[{"n":"<b>X</b>","players":[{"name":"<img src=x onerror=alert(1)>","a":{"aim":"900"}},null]}]}'))
print('csv round trip',s.ev("()=>{const W=baseWorld(),r=readRoster(rosCsv(W));let d=0;W.forEach(t=>t.players.forEach(p=>{const q=r.teams.flatMap(x=>x.players).find(x=>x.name===p.name&&x.last===p.last);if(!q||ovr(q)!==ovr(p)||q.role!==p.role)d++}));return [r.n,r.np,r.notes,'different',d]}"))
# import by hand, play it, reset
s.g.click('.tile:has-text("Teams and")');s.w(300);s.sh('teams');s.g.click('button:has-text("Import a roster")');s.g.fill('textarea',"Team,Player,Role,Overall\nHome Heroes,ace,Entry,95\nHome Heroes,two,AWP,94\nHome Heroes,three,IGL,90\nHome Heroes,four,Support,91\nHome Heroes,five,Lurk,92\n");s.w(500);s.sh('import');s.g.click('.mfoot .go');s.w(400);print('has team',s.ev("()=>baseWorld().some(t=>t.n==='Home Heroes'&&teamOvr(t)>88)"));s.g.reload();s.w(900);print('still there after reload',s.ev("()=>baseWorld().some(t=>t.n==='Home Heroes')"))
s.g.click('.tile:has-text("Teams and")');s.w(300);s.g.click('.tb1 >> nth=0');s.w(300);s.sh('editt');s.g.click('.modal tbody tr >> nth=0');s.w(200);s.sh('editp');s.g.click('.mback:last-child .mfoot .go');s.g.click('.mfoot .go');s.w(200);s.g.click('button:has-text("Back to the original")');s.g.click('.mfoot .bad');s.w(400);print('reset',s.ev("()=>!baseWorld().some(t=>t.n==='Home Heroes')"))
s.end()
