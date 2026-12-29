# every gun as a solid thing. guns3.py [base] : all guns, or one gun with every attachment
import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d');b=sys.argv[1] if len(sys.argv)>1 else ''
s.ev("""(b)=>{gl3();houseArt();DEMO.on=0;document.body.innerHTML='';document.body.style.cssText='background:#5a6888;overflow:auto;display:grid;grid-template-columns:repeat('+(b?4:6)+',1fr);gap:4px;padding:4px;font:13px sans-serif;color:#fff;image-rendering:pixelated';const add=(k,t)=>{const c=gunShot(k,b?460:300,b?210:130,b?.45:.4,.22),d=document.createElement('div'),e=mkCv(c.width,c.height);e.getContext('2d').drawImage(c,0,0);e.style.width='100%';d.append(e,t);document.body.append(d)};
 if(!b)for(const g in GUNS)add(gunKey(g,{}),WP[g].n);else for(const a of[{},{s:'dot',g:'vert'},{s:'reflex',g:'angle'},{s:'holo',g:'horiz'},{s:'x15',l:'laser'},{s:'x25'},{s:'x4'},{b:'supp'},{b:'comp'},{b:'hider'},{b:'brake'},{b:'ext'}]){const p=[b,a.s||'iron',a.b||'none',a.g||'none',a.l||'none'];if(!WP[p.join('~')])WP[p.join('~')]=WP[b];add(p.join('~'),JSON.stringify(a))}}""",b)
s.w(300);s.sh('g3');s.end()
