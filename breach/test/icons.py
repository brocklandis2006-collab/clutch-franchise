import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev("()=>{DEMO.on=0;document.body.innerHTML='';document.body.style.cssText='background:#24304f;display:grid;grid-template-columns:repeat(8,1fr);gap:18px;padding:20px;color:#fff;font:20px sans-serif;text-align:center';for(const k in OPER){const d=document.createElement('div');d.append(opIcon(k,130),document.createElement('br'),opIcon(k,26),' '+OPER[k].n);document.body.append(d)}}")
s.w(300);s.sh('icons');s.end()
