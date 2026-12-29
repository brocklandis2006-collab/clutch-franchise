#!/bin/bash
# puts both finished games and the start page into index.html. Run after either game's release file changes
cd "$(dirname "$0")/.."; python3 -I - <<'PY'
import json,base64
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
g=lambda p:json.dumps(open(p,encoding='utf8').read(),ensure_ascii=False).replace('</','<\\/').replace('<!--','\\u003c!--').replace('<script','\\u003cscript')
v={'font':b('fonts/jersey-10-latin-400-normal.woff2'),'icon':'data:image/png;base64,'+b('breach/src/icon.png'),'pic_clutch':'data:image/jpeg;base64,'+b('start/clutch.jpg'),'pic_breach':'data:image/jpeg;base64,'+b('start/breach.jpg'),'clutch':g('clutch-franchise.html'),'breach':g('breach/breach-franchise.html')}
import re
h=re.sub(r'\{\{(\w+)\}\}',lambda m:v[m[1]],open('start/page.html',encoding='utf8').read())
open('index.html','w',encoding='utf8').write(h);print('index.html',len(h)//1024,'KB')
PY
