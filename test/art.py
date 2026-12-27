import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':2080,'height':2000});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:m.type=='error' and er.append(m.text))
    g.goto('file:///tmp/art.html');g.wait_for_timeout(300)
    g.evaluate('''()=>{document.body.innerHTML='';document.body.style.cssText='margin:0;background:#222;display:flex;flex-wrap:wrap;gap:8px';
    for(const m of MAPS){const c=mapPic(m.id),d=mkCv(1024,640);d.getContext('2d').drawImage(c,0,0);d.style.width='680px';document.body.append(d)}
    const W=baseWorld();const c=mkCv(1360,420),x=c.getContext('2d');x.fillStyle='#8a8f9a';x.fillRect(0,0,1360,420);x.imageSmoothingEnabled=false;
    W.slice(0,12).forEach((t,i)=>{const p=t.players[i%5],s=person(p,t,i%2);['d','u','s'].forEach((d,j)=>x.drawImage(s[d][(i+j)%4],i*112+j*36,10,40,52));x.drawImage(s.x,i*112,70,52,32);x.drawImage(PXL.canvas(logoSvg(t),32),i*112,110,64,64);x.drawImage(faceCv(p,t),i*112,190,96,96)});
    Object.keys(WP).forEach((k,i)=>x.drawImage(gunSpr(k),i*100,300,96,36));['bomb','smoke','flash','he','fire','puff1','puff2','flame0','flame1','mz'].forEach((k,i)=>{const s=miscSpr(k);x.drawImage(s,i*80,350,s.aw*2.4,s.ah*2.4)});document.body.append(c);}''')
    g.screenshot(path=sys.argv[1]);print(er[:5])
