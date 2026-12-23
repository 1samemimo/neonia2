import json
from PIL import Image
d=json.load(open('/home/claude/neonia/arte/datos.json'));mal=[];tot=0
for k,v in d.items():
    for ph,q in v.items():
        for st,e in q['e'].items():
            m=Image.open(f'/home/claude/neonia/arte/{k}{ph}_{st}.webp').convert('RGBA');b=0
            for p in e['f']:
                if p[2]==0: continue
                c=m.crop((p[0],p[1],p[0]+p[2],p[1]+p[3])).getbbox()
                if p[0]+p[2]>m.width or p[1]+p[3]>m.height or c!=(0,0,p[2],p[3]):b+=1
            tot+=1
            if b:mal.append((k,ph,st,b,e['n']))
print(tot,'estados · no cuadran:',mal)
