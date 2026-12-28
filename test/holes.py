# breaks things and takes pictures
import sys;sys.dont_write_bytecode=True
from pw import S
import re
src=open(__file__.replace('holes','look')).read();init=re.search(r's\.ev\("""(.*?)"""\)',src,re.S).group(1)
s=S('d');s.ev(init)
s.ev("""()=>{const H=M.H;const X=13,Y=13,b=(l)=>V.debris(l,1.5);const at=(x,y,z,yaw,pit,n,w,sp)=>{const W=WP[w];for(let i=0;i<n;i++)for(let k=0;k<W.pel;k++){const a=yaw+(Math.random()-.5)*sp,p=pit+(Math.random()-.5)*sp;M.bullet(M.ag[0],X+x,Y+y,z,Math.cos(a)*Math.cos(p),Math.sin(a)*Math.cos(p),Math.sin(p),W,W.pel>1)}};M.phase='live';
 at(14.6,7.5,1.5,-1.57,0,26,'volk',.5);at(9.5,7.5,1.5,-1.57,0,3,'thresher',.35);b(H.door(H.eh(0,X+12,Y+6),3));H.reinf(H.eh(0,X+7,Y+6));H.reinf(H.eh(0,X+6,Y+6));
 b(H.dig(X+17.5,Y+3,SH,.95,3,.2));at(10,11.5,1.4,1.57,1.4,10,'volk',.3);const o=[];H.popHatch(H.hatch[0].c[0],o);b(o);b(H.door(H.ev(1,X+6,Y+12),3));for(const e of M.ev.splice(0))V.on(e);
 window.shot=(mode,v)=>{if(mode==='top')V.draw(.016,1,{mode,x:13+v[0],y:13+v[1],fl:v[2],h:v[3],yaw:-Math.PI/2,pit:v[4]||1.05,side:-1});else V.draw(.016,1,{mode:'cam',q:{x:13+v[0],y:13+v[1],z:v[2]},yaw:v[3],pit:v[4]||0,who:null,side:-1});G3.gl.finish()}}""")
for n,m,v in [('h1','cam',[11,8.6,1.6,-1.35,0]),('h2','cam',[14.2,5.2,1.6,-.75,.45]),('h3','cam',[8,.9,1.6,1.1,.35]),('h4','top',[11,9,1,26,1])]:
    s.ev("([m,v])=>{for(let i=0;i<25;i++)shot(m,v)}",[m,v]);s.w(100);s.sh(n)
s.end()
