import sys,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
VP={"q":(844,390,1,True),"w":(390,844,1,True),'d':(1440,860,1,False),'p':(844,390,2,True),'u':(390,844,2,True),'t':(1180,820,1,True)}
class S:
    def __init__(s,vp='d',file=ROOT+'/dev/breach.html'):
        s.pw=sync_playwright().start();s.b=s.pw.chromium.launch(args=['--use-gl=swiftshader'] );w,h,d,t=VP[vp];s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,has_touch=t);s.g=s.c.new_page();s.g.set_default_timeout(6000);s.er=[]
        s.g.on('pageerror',lambda e:s.er.append('PAGE '+str(e)+' '+str(e.stack)[:300]));s.g.on('console',lambda m:m.type in('error',) and s.er.append('CON '+m.text[:300]))
        s.g.goto('file://'+file);s.g.wait_for_timeout(700);s.g.evaluate("(v)=>{try{CFG.view=v}catch(e){}}",os.environ.get('PV',"fp"))
    def ev(s,j,*a): return s.g.evaluate(j,*a)
    def sh(s,n): s.g.screenshot(path=f'/tmp/s_{n}.png')
    def w(s,ms): s.g.wait_for_timeout(ms)
    def end(s): print('errors',len(s.er),s.er[:6]);s.b.close();s.pw.stop()
