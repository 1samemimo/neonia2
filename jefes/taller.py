"""Hoja de contacto del taller. uso:
 taller.py JEFE FASE "idle:0-11,ata:5" salida.png [zoom=2] [columnas=6] [fondo=#3d3557] [sil]
 'sil' agrega la silueta negra. Imprime ms por cuadro, colores, pixeles sueltos y caja."""
import asyncio,sys,base64,io
from PIL import Image
from playwright.async_api import async_playwright
D='/home/claude/work/jefes2/';N='/home/claude/neonia/'
J,P,Q,O=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4];Z=int(sys.argv[5]) if len(sys.argv)>5 else 2;C=int(sys.argv[6]) if len(sys.argv)>6 else 6;F=sys.argv[7] if len(sys.argv)>7 else '#3d3557';S='sil' in sys.argv
async def abre(pw,J):
    b=await pw.chromium.launch();p=await b.new_page();p.on('pageerror',lambda e:print('ERROR',str(e)[:400]));p.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else None)
    await p.set_content('<html><body></body></html>')
    for f in (N+'px.js',D+'pinceles.js',D+'taller.js',D+J+'.js'):await p.add_script_tag(content=open(f).read())
    return b,p
JS="""([id,ph,st,f])=>{var t=performance.now(),c=TALLER.cuadro(id,ph,st,f);return [c.toDataURL('image/png'),Math.round(performance.now()-t),TALLER.caja(c),c._su||0,TALLER.colores(id+ph)]}"""
async def main():
    async with async_playwright() as pw:
        b,p=await abre(pw,J);L=[]
        for q in Q.split(','):
            st,_,r=q.partition(':');n=await p.evaluate("([i,p,s])=>TALLER[i].fases[p-1].nf[s]||1",[J,P,st])
            if not r:fs=range(n)
            elif '-' in r:a,z=r.split('-');fs=range(int(a),int(z)+1)
            else:fs=[int(r)]
            for f in fs:
                u,ms,bx,su,co=await p.evaluate(JS,[J,P,st,f]);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');L.append(im);print(f'{st}{f}: {ms} ms · caja {bx} · sueltos {su} · colores {co}')
        w,h=L[0].size;k=2 if S else 1;C2=min(C,len(L));o=Image.new('RGB',(w*C2,h*k*((len(L)+C2-1)//C2)),F)
        for i,m in enumerate(L):
            x,y=(i%C2)*w,(i//C2)*h*k;o.paste(m,(x,y),m)
            if S:s=Image.new('RGBA',m.size,(10,6,20,255));o.paste((210,205,235),(x,y+h,x+w,y+h*2));o.paste(s,(x,y+h),m.split()[3])
        o=o.resize((o.width*Z,o.height*Z),Image.NEAREST);o.save(O);print(O,o.size);await b.close()
if __name__=='__main__':asyncio.run(main())
