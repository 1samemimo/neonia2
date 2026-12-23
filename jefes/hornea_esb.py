"""Hornea a los esbirros (esb.js) en una sola hoja: arte/esb.webp y arte/esb.json"""
import sys;sys.path.insert(0,"/home/claude/work/jefes2/")
import asyncio,base64,io,json,os
from PIL import Image
from playwright.async_api import async_playwright
sys.argv=['x','esb','1','run:0','/tmp/x.png']
from taller import abre,JS
O='/home/claude/neonia/arte/'
async def main():
    async with async_playwright() as pw:
        b,p=await abre(pw,'esb');I=await p.evaluate("TALLER.esb.fases.map(q=>({id:q.id,w:q.w,h:q.h,ox:q.ox,oy:q.oy,nf:q.nf,cps:q.cps}))");F=[];D={}
        for k,q in enumerate(I):
            D[q['id']]={'w':q['w'],'h':q['h'],'ox':q['ox'],'oy':q['oy'],'e':{}}
            for st,n in q['nf'].items():
                D[q['id']]['e'][st]={'n':n,'c':q['cps'].get(st,12),'f':[None]*n}
                for f in range(n):
                    u,ms,bx,su,co=await p.evaluate(JS,['esb',k+1,st,f]);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bb=im.getbbox();F.append((im.crop(bb),q['id'],st,f,bb[0],bb[1]))
        F.sort(key=lambda t:-t[0].height);W=1024;x=y=rh=0
        for t in F:
            im=t[0]
            if x+im.width>W:y+=rh+1;x=rh=0
            D[t[1]]['e'][t[2]]['f'][t[3]]=[x,y,im.width,im.height,t[4],t[5]];t[0].info['p']=(x,y);x+=im.width+1;rh=max(rh,im.height)
        S=Image.new('RGBA',(W,y+rh));[S.paste(t[0],t[0].info['p']) for t in F];S.save(O+'esb.webp','WEBP',lossless=True,quality=100,method=6);json.dump(D,open(O+'esb.json','w'),separators=(',',':'));print(len(F),'cuadros',S.size,os.path.getsize(O+'esb.webp')//1024,'KB',os.path.getsize(O+'esb.json')//1024,'KB json');await b.close()
asyncio.run(main())
