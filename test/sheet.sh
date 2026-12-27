#!/bin/bash
# sheet.sh COLS WIDTH name... : joins screenshots
python3 - "$@" <<'PY'
import sys
from PIL import Image
c=int(sys.argv[1]);w=int(sys.argv[2]);I=[Image.open(f'/tmp/s_{n}.png').convert('RGB') for n in sys.argv[3:]]
I=[i.resize((w,int(i.height*w/i.width))) for i in I];h=max(i.height for i in I);o=Image.new('RGB',(w*c,h*((len(I)+c-1)//c)))
for k,i in enumerate(I): o.paste(i,((k%c)*w,(k//c)*h))
o.save('/tmp/sheet.png')
PY
