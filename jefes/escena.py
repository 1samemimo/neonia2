"""Pone cuadros del taller sobre la arena real, a tamaño de juego (Nova ya está en la foto). uso: escena.py JEFE FASE "idle:0,ata:5" salida.png [zoom=2]"""
import sys;sys.path.insert(0,"/home/claude/work/jefes2/")
import asyncio,sys,base64,io
from PIL import Image
from playwright.async_api import async_playwright
A=sys.argv[:];sys.argv=[A[0],A[1],A[2],A[3],A[4]]
import taller
from taller import abre,JS
async def main():
    J,P,Q,O=A[1],int(A[2]),A[3],A[4];Z=int(A[5]) if len(A)>5 else 2
    async with async_playwright() as pw:
        b,p=await abre(pw,J);L=[];ox,oy=await p.evaluate("([i,p])=>{var q=TALLER[i].fases[p-1];return[q.ox,q.oy]}",[J,P])
        for q in Q.split(','):
            st,_,r=q.partition(':');u=(await p.evaluate(JS,[J,P,st,int(r or 0)]))[0];s=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');m=Image.open(f'/home/claude/work/jefes2/fondo_{J}{P}.png').convert('RGB')
            sh=Image.new('RGBA',(150,26),(0,0,0,0));from PIL import ImageDraw;ImageDraw.Draw(sh).ellipse((0,0,149,25),fill=(6,3,18,120));m.paste(sh,(285-75,215-13),sh);m.paste(s,(285-ox,215-oy),s);L.append(m)
        w,h=L[0].size;o=Image.new('RGB',(w*min(2,len(L)),h*((len(L)+1)//2)))
        for i,m in enumerate(L):o.paste(m,((i%2)*w,(i//2)*h))
        o.resize((o.width*Z,o.height*Z),Image.NEAREST).save(O);print(O);await b.close()
asyncio.run(main())
