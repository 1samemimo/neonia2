import sys
from PIL import Image,ImageDraw,ImageFont
import base64,re
# antes/ahora con la letra del juego
from fontTools.ttLib import TTFont
f=TTFont('/home/claude/neonia/fonts/neo/neonia-titulo.woff2');f.flavor=None;f.save('/home/claude/work/menu/titulo.ttf')
F=ImageFont.truetype('/home/claude/work/menu/titulo.ttf',64);F2=ImageFont.truetype('/home/claude/work/menu/titulo.ttf',44)
o=sys.argv[1];P=[p.split('|') for p in sys.argv[2:]]
W=620;H=round(797/440*W);n=len(P);S=Image.new('RGB',(W*2+90,(H+40)*n+130),(19,14,43));d=ImageDraw.Draw(S)
d.text((30+W//2,65),'ANTES',font=F,fill=(131,120,173),anchor='mm');d.text((60+W+W//2,65),'AHORA',font=F,fill=(255,208,90),anchor='mm')
for i,(a,b) in enumerate(P):
    y=120+i*(H+40)
    for j,q in enumerate((a,b)):
        im=Image.open(q).convert('RGB').resize((W,H),Image.LANCZOS);x=30+j*(W+30);d.rectangle([x-6,y-6,x+W+5,y+H+5],fill=(255,208,90) if j else (77,65,144));S.paste(im,(x,y))
S.save(o,quality=90);print(S.size)
