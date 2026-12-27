import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1290});er=[]
    g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///tmp/art.html');g.wait_for_timeout(300)
    g.evaluate('''()=>{document.body.innerHTML='';document.body.style.cssText='margin:0;background:#5a6478;overflow:auto';const c=mkCv(1500,1290),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#48546a';x.fillRect(0,0,1500,1290);x.font='20px "Jersey 10"';
    Object.keys(GUNS).forEach((k,i)=>{const A=gunArt(k),X=(i%5)*298+10,Y=(i/5|0)*180+10,z=A.W<=60?3.4:2.5;x.fillStyle='#fff';x.drawImage(A.c,X,Y+10,A.W*z,A.H*z);x.fillText(k,X,Y+150);x.fillStyle='#f0f'; });document.body.append(c)}''')
    g.screenshot(path='/tmp/guns.png');print(er[:5])
