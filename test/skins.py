import sys;sys.dont_write_bytecode=True
from pw import S
s=S('d')
s.ev('''()=>{const w=el('div',{style:'position:fixed;inset:0;background:#39415c;z-index:99;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;font-size:11px;overflow:hidden'});const gs=['volk','sentry','longbow','brick','anvil','drover','talon','loom'];FIN.forEach((f,i)=>{const k=gs[i%8];w.append(el('div',skinPic(k,WP[k].t==='pistol'?100:165,{f:f[0],sd:i*7+3,w:i%5===4?.5:0,st:i%6===0?[['i:crown',40,14,.7],['t:3',20,13,.6]]:[]}),el('div',{style:'color:'+RAR[f[2]][1]},f[1])))});KNIVES.forEach((k,i)=>w.append(skinPic(k[0],130,{f:FIN[20+i*3][0],sd:4,w:0})));for(let i=0;i<4;i++)w.append(glovePic({f:FIN[10+i*5][0],sd:4,w:0},100));document.body.append(w)}''');s.sh('skins');s.end()
