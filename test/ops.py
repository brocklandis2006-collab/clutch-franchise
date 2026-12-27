import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1000});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+__import__('pw').ROOT+'/dev/clutch.html');g.wait_for_timeout(500)
    g.evaluate('''()=>{const W=baseWorld(),d=mkCv(1500,1000),x=d.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#6b6f78';x.fillRect(0,0,1500,1000);const ths=Object.keys(OPS);let r=0;ths.forEach((th,ti)=>{for(const[si,side]of['CT','T'].entries()){const t=W[(ti*3+si*7)%40];for(let i=0;i<4;i++){const S=opSpr(t.players[i],{side,th,kit:{p:t.p,s:t.s}},{hel:i!==1,ar:i!==1,bag:side==='T'&&i===2});const D=['d','e','s','w','u'];const im=S[D[(i+ti)%5]][i===3?7:i===0?6:(i*2)%6];x.drawImage(im,10+i*88+si*380,ti*140,80,108)}}});
    const t=W[4],S=opSpr(t.players[0],{side:'CT',th:'desert',kit:{p:t.p,s:t.s}},{hel:1,ar:1});['d','e','s','w','u'].forEach((k,j)=>{for(let f=0;f<8;f++)x.drawImage(S[k][f],790+f*88,j*120,80,108)});x.drawImage(S.x,800,620,116,80);const S2=opSpr(t.players[2],{side:'T',th:'village',kit:{p:t.p,s:t.s}},{hel:0,ar:1});['d','e','s'].forEach((k,j)=>{for(let f=0;f<6;f++)x.drawImage(S2[k][f],930+f*88,620+j*120,80,108)});
    document.body.replaceChildren(d);d.style.cssText='position:fixed;left:0;top:0'}''');g.screenshot(path='/tmp/s_ops.png');print(er[:3])
