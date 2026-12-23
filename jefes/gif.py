"""GIF de un estado: gif.py JEFE FASE estado salida.gif [zoom=2]"""
import sys;sys.path.insert(0,"/home/claude/work/jefes2/")
import asyncio,base64,io
from PIL import Image
from playwright.async_api import async_playwright
A=sys.argv[:];sys.argv=[A[0],A[1],A[2],'idle:0','/tmp/x.png']
from taller import abre,JS
async def main():
    J,P,st,O=A[1],int(A[2]),A[3],A[4];Z=int(A[5]) if len(A)>5 else 2
    async with async_playwright() as pw:
        b,p=await abre(pw,J);n,c=await p.evaluate("([i,p,s])=>{var q=TALLER[i].fases[p-1];return[q.nf[s]||1,(q.cps||{})[s]||10]}",[J,P,st]);L=[]
        for f in range(n):
            u=(await p.evaluate(JS,[J,P,st,f]))[0];m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');o=Image.new('RGB',m.size,'#3d3557');o.paste(m,(0,0),m);L.append(o.resize((o.width*Z,o.height*Z),Image.NEAREST).quantize(128))
        L[0].save(O,save_all=True,append_images=L[1:],duration=int(1000/c),loop=0);print(O,n,'cuadros');await b.close()
asyncio.run(main())
