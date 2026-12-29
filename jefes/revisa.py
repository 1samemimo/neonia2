"""Revisión de un jefe ya horneado: un renglón por fase con un cuadro clave de cada estado, y otro con la secuencia de su ataque. revisa.py jefe out"""
import json,sys
from PIL import Image,ImageDraw,ImageFont
A='/home/claude/neonia/arte/';D=json.load(open(A+'datos.json'));j,out=sys.argv[1],sys.argv[2];K={'idle':.0,'run':.3,'tele':.75,'ata':.42,'atb':.42,'esp':.5,'dash':.3,'tired':.4,'hit':.3,'burla':.5,'entra':.45,'ko':.9}
fs=sorted(D[j]);ES=[s for s in D[j]['1']['e']];W=176;H=155;S=Image.new('RGB',(W*len(ES),(H+14)*len(fs)),'#3d3557');d=ImageDraw.Draw(S);f=ImageFont.truetype('/home/claude/work/menu/titulo2.ttf',13)
for r,ph in enumerate(fs):
    for c,st in enumerate(ES):
        E=D[j][ph]['e'].get(st)
        if not E:continue
        i=min(E['n']-1,int(E['n']*K.get(st,.4)));q=E['f'][i];im=Image.open(f'{A}{j}{ph}_{st}.webp').convert('RGBA');m=Image.new('RGBA',(D[j][ph]['w'],D[j][ph]['h']));m.paste(im.crop((q[0],q[1],q[0]+q[2],q[1]+q[3])),(q[4],q[5]));m=m.resize((W,int(W*m.height/m.width)),Image.LANCZOS);S.paste(m,(c*W,r*(H+14)+14),m);d.text((c*W+4,r*(H+14)),f'{ph} {st} {i}/{E["n"]}',font=f,fill='#ffd75a')
S.save(out);print(S.size)
