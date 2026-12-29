# opens the start page, starts each game, plays a little, comes back
import sys,os,threading,http.server,functools
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=R));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-gl=swiftshader'])
    for name,url in(('web',f'http://127.0.0.1:{srv.server_port}/'),('file','file://'+R+'/index.html')):
      for vp,w,h,t in(('d',1440,860,False),('p',844,390,True),('u',390,844,True)):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and er.append(m.text[:200]))
        g.goto(url);g.wait_for_timeout(400);g.screenshot(path=f'/tmp/s_st_{vp}.png');o=[]
        for id,T in(('clutch','CLUTCH'),('breach','BREACH')):
            g.click(f'[data-g={id}]');g.wait_for_timeout(2500);o.append(g.evaluate("()=>[document.title,document.querySelector('.logo1 b').textContent,location.hash,document.documentElement.scrollWidth<=innerWidth]"))
            g.evaluate("(k)=>localStorage.setItem('t.'+k,1)",id);g.screenshot(path=f'/tmp/s_st_{vp}_{id}.png')
            g.reload();g.wait_for_timeout(1500);o.append(('reload keeps',g.title()))
            g.get_by_role('button',name='All games').click();g.wait_for_timeout(1500);o.append(g.title())
        g.click('[data-g=breach]');g.wait_for_timeout(1500);g.go_back();g.wait_for_timeout(1200);o.append(('back',g.title(),g.evaluate("()=>Object.keys(localStorage).length")))
        print(name,vp,o,'errors',er);c.close()
    b.close()
