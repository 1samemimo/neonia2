"""Encuadre de la cinta: caras.py out [ajustes.json]  → por jefe y fase, el recorte exacto que saldría (idle cuadro 0 y burla a la mitad), con cruz en el punto actual"""
import json,sys
from PIL import Image,ImageDraw,ImageFont
A='/home/claude/neonia/arte/';D=json.load(open(A+'datos.json'));AJ=json.load(open(sys.argv[2])) if len(sys.argv)>2 else {}
f=ImageFont.truetype('/home/claude/work/menu/titulo2.ttf',18);W,H,Z=150,58,3;ids=list(D)
S=Image.new('RGB',(W*Z*3+30,(H*Z+24)*len(ids)),'#1a0a2e');d=ImageDraw.Draw(S)
def cuadro(i,p,st,fr):
    q=D[i][p];e=q['e'][st];im=Image.open(A+f'{i}{p}_{st}.webp').convert('RGBA');r=e['f'][fr];c=Image.new('RGBA',(q['w'],q['h']));c.alpha_composite(im.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])),(r[4],r[5]));return c
for n,i in enumerate(ids):
    for m,p in enumerate(('1','2','3')):
        if p not in D[i]:continue
        q=D[i][p];x,y=AJ.get(i+p,q['cara']);c=cuadro(i,p,'idle',0);b=Image.new('RGBA',(W,H),'#3a1050');b.alpha_composite(c.crop((int(x-W/2),int(y-H/2),int(x-W/2)+W,int(y-H/2)+H)));b=b.resize((W*Z,H*Z),Image.NEAREST);X=m*(W*Z+15);Y=n*(H*Z+24)+22;S.paste(b.convert('RGB'),(X,Y));d.text((X+4,Y-21),f'{i} {p}  {x},{y}',font=f,fill='#ffd75a')
        # franja real de la cinta (24 px de alto a escala 1) y centro
        yy=Y+int((H/2-13)*Z);d.rectangle((X,yy,X+W*Z-1,yy+24*Z),outline='#ff4f8a');d.line((X+W*Z//2-9,Y+H*Z//2,X+W*Z//2+9,Y+H*Z//2),fill='#2cf5ff');d.line((X+W*Z//2,Y+H*Z//2-9,X+W*Z//2,Y+H*Z//2+9),fill='#2cf5ff')
S.save(sys.argv[1]);print(S.size)
