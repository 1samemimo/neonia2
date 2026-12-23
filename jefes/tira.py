"""tira de esbirros: cada fila uno, estados elegidos; python3 -P tira.py out.png zoom ids "run:0,run:3,tele:2,go:2" """
import sys;sys.path.insert(0,"/home/claude/work/jefes2/")
import asyncio,base64,io
from PIL import Image
from playwright.async_api import async_playwright
O,Z,IDS,Q=sys.argv[1],int(sys.argv[2]),sys.argv[3].split(','),sys.argv[4].split(',')
CO=int(sys.argv[5]) if len(sys.argv)>5 else 2
sys.argv=['x','esb','1','run:0','/tmp/x.png']
from taller import abre,JS
async def main():
    async with async_playwright() as pw:
        b,p=await abre(pw,'esb');A=await p.evaluate("TALLER.esb.fases.map(q=>q.id)");R=[]
        for i in IDS:
            fs=[]
            for q in Q:
                st,f=q.split(':');u=(await p.evaluate(JS,['esb',A.index(i)+1,st,int(f)]))[0];fs.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'))
            w=sum(m.width for m in fs);h=fs[0].height;o=Image.new('RGBA',(w,h),(74,66,104,255));x=0
            for m in fs:o.alpha_composite(m,(x,0));x+=m.width
            R.append(o)
        await b.close()
    W=max(r.width for r in R);filas=[R[i:i+CO] for i in range(0,len(R),CO)];H=sum(max(r.height for r in f) for f in filas);S=Image.new('RGB',(W*CO,H),(74,66,104));y=0
    for f in filas:
        for k,r in enumerate(f):S.paste(r.convert('RGB'),(k*W,y))
        y+=max(r.height for r in f)
    S.resize((S.width*Z,S.height*Z),0).save(O);print(S.size)
asyncio.run(main())
