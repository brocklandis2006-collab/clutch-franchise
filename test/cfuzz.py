import sys,random;sys.dont_write_bytecode=True
from pw import S
# presses random buttons and keys for a while; prints errors and stuck states
vp,secs,seed=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);import time
random.seed(seed);s=S(vp);g=s.g
g.evaluate("(q)=>{let a=q;Math.random=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}",seed)
g.evaluate("async()=>{SLOT=0;if(MODE==='pro')newPro({team:ME,teams:baseWorld(),name:'T',nat:'USA',face:5,role:'entry'});else newWorld({mode:MODE,me:ME,teams:baseWorld(),you:{name:'T',nat:'USA',face:5,age:36}});CFG.toWin=5;CFG.speed=4;enter()}".replace('MODE',repr(sys.argv[4])).replace('ME',sys.argv[5]));t0=time.time();n=0;last=[]
JS='''(r)=>{const m=[...document.querySelectorAll('.mback')].pop();const root=m||(document.querySelector('#live').hidden?document.querySelector('#app'):document.querySelector('#live'));const l=[...root.querySelectorAll('button,select,input[type=range],summary')].filter(b=>!b.disabled&&b.offsetParent!==null&&!/Import|Choose a file|Export|main menu|Delete/.test(b.textContent));if(!l.length)return 'none '+(m?'modal':'');const b=l[Math.floor(r*l.length)];if(b.tagName==='SELECT'){b.selectedIndex=Math.floor(Math.random()*b.options.length);b.dispatchEvent(new Event('change'));return 'select'}if(b.type==='range'){b.value=+b.min+Math.random()*(b.max-b.min);b.dispatchEvent(new Event('input'));b.dispatchEvent(new Event('change'));return 'range'}b.click();return (b.textContent||b.title).slice(0,30)}'''
stuck=0;live=0
while time.time()-t0<secs:
    n+=1;q=random.random()
    try:
        if q<.1: g.mouse.click(random.randint(5,380),random.randint(5,380));r='click'
        elif q<.17: k=random.choice(['1','2','3','4','5','6',' ','Enter','Escape','Tab','0','F1','F3']);g.keyboard.press(k);r='key '+k
        else: r=g.evaluate(JS,random.random())
    except Exception as e: r='EXC '+str(e)[:200];s.er.append(r)
    last.append(r);last=last[-14:]
    if r.startswith('none'): stuck+=1;g.wait_for_timeout(400)
    else: stuck=0
    if stuck>12: print('STUCK',last);s.sh('stuck%d'%seed);break
    if s.er: break
    g.wait_for_timeout(random.choice([10,20,40,200]))
    bad=g.evaluate("()=>{if(!G)return '';const o=[];const ids=new Set();for(const t of G.teams){if(t!==me()&&t.players.length<5)o.push('short '+t.ab);if(t.players.length>9)o.push('long '+t.ab);for(const p of t.players){if(ids.has(p.id))o.push('dup '+p.name);ids.add(p.id);if(!p.k||!(p.k.sal>0))o.push('contract '+p.name);if(!(p.mor>=0)||!(p.tired>=0)||!(p.form>-99))o.push('nan '+p.name)}}for(const p of G.fa)if(ids.has(p.id))o.push('dup fa '+p.name);if(!isFinite(G.cash))o.push('cash');if(G.mode==='pro'){const n=G.teams.filter(t=>t.players.some(p=>p.me)).length;if(n!==1)o.push('me in '+n)}return o.slice(0,4).join()}")
    if bad: print('BAD',bad,last);break
    live+=g.evaluate("()=>LV.on?1:0")
print(g.evaluate("()=>G?[halfN(G.h),G.d,G.cash,G.log,me().n,me().players.length]:'menu'"));print(vp,seed,'actions',n,'live',live);
if s.er: print(last)
s.end()
