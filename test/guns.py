import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("""()=>{document.body.innerHTML='';document.body.style.cssText='background:#4a5878;overflow:auto;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px;font:14px sans-serif';const S=['iron','dot','reflex','holo','x15','x25','x4'],B=['none','supp','comp','hider','brake','ext'],G=['none','vert','angle','horiz'];let i=0;for(const b in GUNS){const k=gunKey(b,{s:S[i%7],b:B[i%6],g:G[i%4],l:i%3?'none':'laser'});const d=document.createElement('div');d.append(gunPic(b,130),gunPic(k,130),document.createElement('br'),WP[b].n+' '+k.split('~').slice(1).join(' '));document.body.append(d);i++}}""")
s.w(300);s.sh('guns');s.end()
