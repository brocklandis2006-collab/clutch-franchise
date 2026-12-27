import sys;sys.dont_write_bytecode=True
from pw import S
import base64
s=S('d');u=s.ev("""()=>{const c=mkCv(180,180),g=c.getContext('2d');g.imageSmoothingEnabled=false;const b=mkCv(30,30),x=b.getContext('2d');for(let j=0;j<30;j++)for(let i=0;i<30;i++){x.fillStyle=(i+j)/60>.5+PXB[(j&3)*4+(i&3)]*.3-.15?'#b5481a':'#e0692a';x.fillRect(i,j,1,1)}const q=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const C=(o,c)=>{for(let j=0;j<30;j++)for(let i=0;i<30;i++){const d=Math.hypot(i-14.5+o,j-14.5+o),a=Math.atan2(j-14.5+o,i-14.5+o);if(d<11.2&&d>6.2&&!(Math.abs(a)<.62))q(c,i,j,1,1)}};C(-1,'#5a1e08');C(0,'#ffe27a');for(let j=0;j<30;j++)for(let i=0;i<30;i++){const d=Math.hypot(i-14.5,j-14.5);if(d<2.2)q('#fff',i,j,1,1)}q('#fff',14,1,2,5);q('#fff',14,24,2,5);q('#fff',1,14,4,2);q('#fff',21,14,8,2);g.drawImage(b,0,0,180,180);return c.toDataURL('image/png')}""")
open(__import__('pw').ROOT+'/src/icon.png','wb').write(base64.b64decode(u.split(',')[1]));s.end()
