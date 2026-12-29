#!/bin/bash
# puts every source file into one HTML page
cd "$(dirname "$0")"; mkdir -p dev; python3 -I - "$@" <<'PY'
import glob,base64,sys
import os;S=os.getcwd()+'/'+os.environ.get('SRC','src')+'/';F=os.getcwd()+'/fonts/'
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
css=''.join(f"@font-face{{font-family:'{n}';src:url(data:font/woff2;base64,{b(F+f)}) format('woff2');font-display:block}}\n" for n,f in[('Jersey 10','jersey-10-latin-400-normal.woff2'),('Silkscreen','silkscreen-latin-400-normal.woff2')])
css+=''.join(open(p).read() for p in sorted(glob.glob(S+'*.css')))
js='\n'.join(open(p).read() for p in sorted(glob.glob(S+'*.js')))
ic='';
try: ic='data:image/png;base64,'+b(S+'icon.png')
except Exception: pass
body=open(S+'body.html').read() if glob.glob(S+'body.html') else ''
h=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Breach Franchise</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#0b1020">
<link rel="icon" href="{ic}"><link rel="apple-touch-icon" href="{ic}">
<style>{css}</style></head><body>{body}
<script>"use strict";
{js}
</script></body></html>'''
open("/tmp/all.js","w").write(js)
if os.system("node --check /tmp/all.js"): sys.exit(1)
out=sys.argv[1] if len(sys.argv)>1 else 'dev/breach.html'
open(out,'w').write(h);print(out,len(h)//1024,'KB')
PY
