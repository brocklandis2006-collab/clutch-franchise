import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':960});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///tmp/art.html');g.wait_for_timeout(500)
    for m in sys.argv[1:]:
        g.evaluate('''(m)=>{const c=mapPic(m),d=mkCv(MW*16,MH*16);d.getContext('2d').drawImage(c,0,0);document.body.replaceChildren(d);d.style.cssText='position:fixed;left:0;top:0;z-index:99'}''',m);g.screenshot(path=f'/tmp/s_map_{m}.png')
    print(er[:4])
