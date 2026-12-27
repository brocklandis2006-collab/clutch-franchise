import sys;sys.dont_write_bytecode=True
from playwright.sync_api import sync_playwright
import pw
SZ={'up':(390,844),'side':(844,390),'small':(360,640),'smallside':(667,375),'big':(430,932),'bigside':(932,430)}
AUD='''()=>{const W=innerWidth,H=innerHeight,o=[];const m=[...document.querySelectorAll('.mback')].pop(),sh=document.querySelector('.sheet:not([hidden])'),lv=!document.querySelector('#live').hidden;const bw=lv&&document.querySelector('.buyw:not([hidden])');const rp=document.querySelector('.rep1');const root=rp||m||sh||bw||(lv?document.querySelector('#live'):document.querySelector('#app'));
const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden'};const nm=e=>(e.className||e.tagName)+':'+(e.textContent||'').trim().slice(0,22);const scX=e=>{for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden/.test(s.overflowX)&&p!==document.body&&p.id!=='app')return p}return null};
for(const e of root.querySelectorAll('*')){if(!vis(e)||e.closest('svg'))continue;const r=e.getBoundingClientRect();if(r.right>W+1.5||r.left<-1.5){const s=scX(e);if(!s||s.scrollWidth<=s.clientWidth+1)o.push('off screen '+nm(e))}if(e.tagName==='BUTTON'&&!e.classList.contains('lnk')&&!e.classList.contains('shx')&&(r.height<27||r.width<26))o.push('tiny '+nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(e.children.length===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+3&&e.clientWidth>0&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).textOverflow!=='ellipsis'&&!['CANVAS','INPUT','TEXTAREA','SELECT','OPTION'].includes(e.tagName))o.push('clipped '+nm(e))}
for(const e of root.querySelectorAll('.tw,.cbody,.mbody,.bwb'))if(vis(e)&&e.scrollWidth>e.clientWidth+2)o.push('scrolls sideways '+e.className+' '+e.scrollWidth+'/'+e.clientWidth+' '+nm(e));
if(lv&&!bw&&!sh&&!m){const l=[...root.querySelectorAll('.lvtop,.chip,.fab,.pfab,.selb,.mmap,.phud>div,.tcb,.pbar,.ctl .ic')].filter(vis);for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i].getBoundingClientRect(),b=l[j].getBoundingClientRect();if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)o.push('overlap '+nm(l[i])+' x '+nm(l[j]))}for(const e of l){const r=e.getBoundingClientRect();if(r.bottom>H+1||r.top<-1)o.push('off '+nm(e))}}
return [...new Set(o)].slice(0,8)}'''
tot=0
def run(k,shots):
    global tot
    s=pw.S.__new__(pw.S);s.pw=sync_playwright().start();s.b=s.pw.chromium.launch();w,h=SZ[k];s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True);s.g=s.c.new_page();s.g.set_default_timeout(5000);s.er=[];s.g.on('pageerror',lambda e:s.er.append(str(e)+str(e.stack)[:300]));s.g.on('console',lambda m:m.type=='error' and s.er.append(m.text[:200]));s.g.goto('file://'+__import__('pw').ROOT+'/dev/clutch.html');s.g.wait_for_timeout(700)
    def ck(n):
        global tot
        s.w(160);r=s.ev(AUD)
        if r: tot+=len(r);print(k,n,r)
        if shots: s.sh(f'{k}_{n}')
    ev=s.ev;ev('()=>{CFG.ptip=1}');ck('menu');s.g.tap('.tile.hot');ck('quick');ev("()=>{document.querySelector('.optw').open=true;document.querySelector('#app').scrollTop=400}");ck('quickopt');ev("()=>{document.querySelector('#app').scrollTop=0;QP.map='harbor';CFG.style='direct';CFG.toWin=5;QP.start='T'}");s.g.tap('.gobar .go');ck('intro');s.g.tap('.mfoot .go');s.w(300);ck('buy');s.g.tap('.bwp');ck('shop');s.g.tap('.mfoot .go');s.g.tap('.bwf .go');s.w(2500);ck('live');s.g.tap('.c0 .chip');ck('picked');s.g.tap('.fab');ck('sheet');s.g.tap('.cl2');s.w(1200);ck('live2');s.g.tap('.fab');s.g.tap('.shrow button:has-text("Skip")');s.w(300);ck('banner');s.w(2600);ck('buy2');s.g.tap('.bwh button');ck('lvmenu');s.g.tap('.vm button:has-text("Scoreboard")');ck('board');s.g.tap('.x');s.g.tap('.bwh button');s.g.tap('.vm button:has-text("Skip to the end")');s.w(400);ck('final');s.g.tap('.mfoot .go');s.w(300)
    for f,n in [("armoryUi()","armory"),("mapsUi(1)","maps"),("teamsUi()","teams"),("settingsUi()","settings")]: ev(f);ck(n)
    s.g.tap('.mfoot .go');ev("newCareer('gm')");ck('newcareer')
    ev("async()=>{SLOT=0;newWorld({mode:'gm',me:9,teams:baseWorld(),you:{name:'Zed',nat:'USA',face:5,age:36}});for(let i=0;i<45;i++){if(needsYou())answer(needsYou(),1);if(tickDay()==='match')simMine(today())}enter()}");s.w(200)
    for t in ['home','squad','prac','mkt','comp','world','off']: ev("(t)=>{CV.tab=t;draw()}",t);ck('c_'+t);ev("()=>{const b=document.querySelector('.cbody');b.scrollTop=b.scrollHeight/2}");s.w(60)
    ev("()=>{CV.sub.w={v:'pl'};CV.tab='world';draw()}");ck('c_players');ev("()=>playerUi(me().players[0])");ck('c_player');ev("()=>{document.querySelectorAll('.mback').forEach(m=>m.remove());contractUi(me().players[0])}");ck('c_contract');ev("()=>{document.querySelectorAll('.mback').forEach(m=>m.remove());matchDay(myNext())}");ck('c_matchday');ev("()=>{document.querySelectorAll('.mback').forEach(m=>m.remove());vetoUi(me(),T_(3),3,0,()=>{})}");ck('c_veto');ev("()=>{document.querySelectorAll('.mback').forEach(m=>m.remove());bidUi(T_(20).players[1]);teamUi(T_(3))}");ck('c_team')
    X="document.querySelectorAll('.mback').forEach(m=>m.remove());"
    ev("async()=>{"+X+"G=null;SLOT=null;LK.coins=3000;for(let i=0;i<9;i++){const r=rollItem(RND);lkAdd(r.k,r)}document.querySelector('#bg').hidden=false}")
    for t in ['items','cases','shop','work','chal']: ev("t=>lockerUi(t)",t);ck('lk_'+t)
    ev("()=>itemUi(LK.items[0])");ck('lk_item');ev("()=>{"+X+"PLANS=[];const p={id:'a',n:'Execute A 2',map:'harbor',side:'T',site:'A',slots:BR.map(()=>({st:[]}))};copyStd(p,'execA');PLANS=[p];boardUi()}");ck('board0');ev("()=>newPlan()");ck('board_new');ev("()=>{"+X+"boardEdit(PLANS[0])}");s.w(300);ck('board1');ev("()=>boardTest(PLANS[0])");s.w(600);ck('board2');ev("()=>{lvEnd();rangeUi()}");ck('range');ev("()=>ctlUi()");ck('ctl');ev("()=>{"+X+"rangeGo()}");s.w(700);ck('rangelive');ev("()=>{lvEnd();const W=baseWorld();CFG.ptip=1;CFG.autofire=1;liveMatch({map:'neon',A:W[3],B:W[8],you:0,play:0,style:'play',toWin:5,rt:80,seed:7,startT:0,dif:'normal'})}");s.w(400);ck('playbuy');ev("()=>lvGo()");s.w(900);ck('playlive');ev("()=>phSheet(true)");ck('playsheet');ev("()=>{phSheet(false);lvMenu()}");ck('playmenu');ev("()=>{"+X+"LV.pause=0;lvFinish()}");s.w(200);ck('playend');ev("()=>analysisUi(LV.M,LV.cfg.A,LV.cfg.B)")
    for t in ['Rounds','Players','Heat','High']: s.g.tap(f'.ana .mtabs button:has-text("{t}")');ck('an_'+t)
    ev("()=>{document.querySelectorAll('.mback').forEach((m,i)=>i&&m.remove());replayUi(LV.M,{r:2})}");s.w(400);ck('replay');ev("()=>{document.querySelector('.rep1').remove();"+X+"LV.endOn=0;lvEnd();proCareer()}");ck('pro_new')
    ev("()=>{SLOT=0;newPro({team:40,teams:baseWorld(),name:'brock',nat:'USA',face:4,role:'entry'});enter()}")
    for t in ['home','squad','prac','mkt','comp','world','off']: ev("(t)=>{CV.tab=t;draw()}",t);ck('p_'+t)
    ev("()=>{for(let i=0;i<9&&!today();i++){if(needsYou())answer(needsYou(),0);tickDay()}matchDay(today()||myNext())}");ck('p_match');ev("()=>{"+X+"const m=today();if(m){const r=simMine(m);showRes(m,r)}}");ck('p_res')
    if s.er: print(k,'ERRORS',s.er[:3])
    s.b.close();s.pw.stop()
ks=sys.argv[1].split(',') if len(sys.argv)>1 else list(SZ)
for k in ks: run(k,len(sys.argv)>2)
print('problems',tot)
