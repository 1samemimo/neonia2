"""Revisión rápida de bichos horneados: revisa_b.py out id,id,…  (carrera, media carrera, aviso, golpe, dolor) a 3x y a tamaño real"""
import json,sys
from PIL import Image,ImageDraw,ImageFont
A='/home/claude/neonia/arte/';H=json.load(open(A+'bichos.json'));out=sys.argv[1];ids=sys.argv[2].split(',');Z=3;CW,CH=76*Z+30,58*Z+30;f=ImageFont.truetype('/home/claude/work/menu/titulo2.ttf',16)
S=Image.new('RGB',(CW*5//1,CH*0+1));L=[]
for i in ids:
    D=H[i];e=D['e'];im=Image.open(A+'b/'+i+'.webp').convert('RGBA');q=[]
    b=e.get('run') or e['idle'];q.append(b[1][0]);q.append(b[1][len(b[1])//2])
    for s,k in(('tele',-1),('go',1),('ata',2),('hit',0)):
        if s in e:q.append(e[s][1][k])
    L.append((i,[(im.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])),r[4],r[5]) for r in q]))
col=2;W=CW*0+col*5*200;rowh=190;S=Image.new('RGB',(col*5*200,rowh*((len(L)+col-1)//col)),'#3d3557');d=ImageDraw.Draw(S)
for n,(i,q) in enumerate(L):
    X=(n%col)*1000;Y=(n//col)*rowh;d.text((X+6,Y+4),i,font=f,fill='#ffd75a')
    for k,(m,ox,oy) in enumerate(q[:5]):
        cx=X+100+k*200;by=Y+rowh-14;b=m.resize((m.width*Z,m.height*Z),Image.NEAREST);S.paste(b,(cx+ox*Z,by+oy*Z),b)
    m,ox,oy=q[0];S.paste(m,(X+70,Y+22),m)
S.save(out);print(S.size)
