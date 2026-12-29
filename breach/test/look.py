# pictures of the house from set places: look.py name=mode:x,y,z,yaw,pit ...
import sys,json;sys.dont_write_bytecode=True
from pw import S
s=S('d')
import os
s.ev("""()=>{DEMO.on=0;DEMO.M=null;document.querySelector("#app").hidden=true;const MP="@@";document.body.style.background='#000';window.cv2=document.createElement('canvas');cv2.width=1440;cv2.height=860;gl3();G3.cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:99';document.body.append(G3.cv);const W=baseWorld(),mk=t=>({n:t.n,players:t.players.slice(0,5).map(p=>Object.assign({},p,p.a||{}))});window.M=new Siege({map:MP,seed:5,teams:[mk(W[3]),mk(W[8])]});M.start({site:0,style:'split'});window.V=new View(cv2);LV.M=M;LV.V=V;V.set(M,[{p:'#12304f',s:'#5fe0c4'},{p:'#b4571f',s:'#ffd23f'}])}""".replace('@@',os.environ.get('MP','lodge')))
for a in sys.argv[1:]:
    n,r=a.split('=');sec,mode,v=r.split(':');v=[float(q) for q in v.split(',')]
    print(n,s.ev("""([sec,mode,v])=>{const n=sec*30;for(let i=0;i<n;i++){M.step();for(const e of M.ev.splice(0))V.on(e);if(M.phase==='over')break}const t0=performance.now();if(mode==='flat')V.draw(.016,1,{mode,x:M.H.m.at[0]+v[0],y:M.H.m.at[1]+v[1],fl:v[2],h:v[3],side:-1});else if(mode==='top')V.draw(.016,1,{mode,x:M.H.m.at[0]+v[0],y:M.H.m.at[1]+v[1],fl:v[2],h:v[3],yaw:-Math.PI/2,pit:v[4]||1.05,side:-1});else V.draw(.016,1,{mode:'cam',q:{x:M.H.m.at[0]+v[0],y:M.H.m.at[1]+v[1],z:v[2]},yaw:v[3],pit:v[4]||0,who:null,side:-1});G3.gl.finish();return[M.phase,M.left|0,V.tri,Math.round(performance.now()-t0),G3.cv.width,G3.gl.getError()]}""",[float(sec),mode,v]));s.w(120);s.sh(n)
s.end()
