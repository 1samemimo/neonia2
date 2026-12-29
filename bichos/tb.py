"""Hoja de bichos. uso: tb.py archivo.js "bitito:run,ata;veloz:run" salida.png [zoom=4] [columnas=8] [fondo] [sil]   (1x abajo de cada renglón para ver cómo se lee en el juego)"""
import asyncio,sys,base64,io
from PIL import Image
from playwright.async_api import async_playwright
D='/home/claude/work/bichos2/';J2='/home/claude/work/jefes2/';N='/home/claude/neonia/'
JS="""([id,st,f])=>{var t=performance.now(),c=TALLER.cuadro(id,1,st,f);return [c.toDataURL('image/png'),Math.round(performance.now()-t),TALLER.caja(c),c._su||0,TALLER.colores(id+1)]}"""
async def abre(pw,fs):
    b=await pw.chromium.launch();p=await b.new_page();p.on('pageerror',lambda e:print('ERROR',str(e)[:400]));p.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else None)
    await p.set_content('<html><body></body></html>')
    for f in [N+'px.js',J2+'pinceles.js',J2+'taller.js',D+'motor_b.js',D+'comun_b.js']+[D+x for x in fs]:await p.add_script_tag(content=open(f).read())
    return b,p
async def main():
    A=sys.argv;FS=A[1].split('+');Q=A[2];O=A[3];Z=int(A[4]) if len(A)>4 and A[4].isdigit() else 4;C=int(A[5]) if len(A)>5 and A[5].isdigit() else 8;F=next((a for a in A if a.startswith('#')),'#3d3557')
    async with async_playwright() as pw:
        b,p=await abre(pw,FS);R=[]
        for q in Q.split(';'):
            i,_,e=q.partition(':');nf=await p.evaluate("i=>TALLER[i].fases[0].nf",i);es=e.split(',') if e else list(nf)
            for s in es:
                L=[]
                for f in range(nf[s]):
                    u,ms,bx,su,co=await p.evaluate(JS,[i,s,f]);L.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'))
                print(i,s,nf[s],'cuadros · caja',bx,'· sueltos',su,'· colores',co,'· ms',ms);R.append(L)
        W=max(l[0].width*min(C,len(l)) for l in R)*Z;H=sum((l[0].height*Z*((len(l)+C-1)//C)+(l[0].height+4 if 'uno' in A else 0)) for l in R);S=Image.new('RGB',(W,H),F);y=0
        for l in R:
            w,h=l[0].size
            for k,m in enumerate(l):
                x,yy=(k%C)*w*Z,y+(k//C)*h*Z;m2=m.resize((w*Z,h*Z),Image.NEAREST)
                if 'sil' in A:q=Image.new('RGBA',m2.size,(10,6,20,255));S.paste(q,(x,yy),m2.split()[3])
                else:S.paste(m2,(x,yy),m2)
            y+=h*Z*((len(l)+C-1)//C)
            if 'uno' in A:
                for k,m in enumerate(l):S.paste(m,(k*w,y),m)
                y+=h+4
        S.save(O);print(O,S.size);await b.close()
if __name__=='__main__':asyncio.run(main())
