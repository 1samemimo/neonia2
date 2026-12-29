"""Hornea los cuadros de un jefe a hojas WebP sin pérdida. uso: hornea.py JEFE [fases=123] [estados=idle,ata]
Deja /home/claude/neonia/arte/<jefe><fase>_<estado>.webp y /home/claude/neonia/arte/datos.json"""
import sys;sys.path.insert(0,"/home/claude/work/jefes2/")
import asyncio,sys,base64,io,json,os,time
from PIL import Image
from playwright.async_api import async_playwright
A=sys.argv[:];J=A[1];FS=[int(c) for c in (A[2] if len(A)>2 else '123')];ES=A[3].split(',') if len(A)>3 else None
sys.argv=[A[0],J,'1','idle:0','/tmp/x.png']
from taller import abre,JS
O='/home/claude/neonia/arte/';os.makedirs(O,exist_ok=True);DP=O+'datos.json';DAT=json.load(open(DP)) if os.path.exists(DP) else {}
async def main():
    async with async_playwright() as pw:
        b,p=await abre(pw,J);tot=0;t0=time.time()
        for ph in FS:
            I=await p.evaluate("([i,p])=>{var q=TALLER[i].fases[p-1];return{w:q.w,h:q.h,ox:q.ox,oy:q.oy,nf:q.nf,cps:q.cps||{},vu:q.vuelta||{},cara:q.cara||null,fijo:q.fijo||0}}",[J,ph])
            D=DAT.setdefault(J,{}).setdefault(str(ph),{});D.update(w=I['w'],h=I['h'],ox=I['ox'],oy=I['oy'],cara=I['cara'],fijo=I['fijo']);D.setdefault('e',{})
            for st,n in I['nf'].items():
                if ES and st not in ES:continue
                fr=[]
                for f in range(n):
                    u,ms,bx,su,co=await p.evaluate(JS,[J,ph,st,f]);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bb=im.getbbox() or (0,0,1,1);fr.append((im.crop(bb),bb[0],bb[1]))
                # acomodo en renglones de hasta 2048
                x=y=rh=W=0;pos=[]
                for im,dx,dy in fr:
                    if x+im.width>2048:y+=rh+1;x=rh=0
                    pos.append([x,y,im.width,im.height,dx,dy]);x+=im.width+1;rh=max(rh,im.height);W=max(W,x)
                S=Image.new('RGBA',(W,y+rh));[S.paste(im,(q[0],q[1])) for (im,_,_),q in zip(fr,pos)]
                f=f'{O}{J}{ph}_{st}.webp';S.save(f,'WEBP',lossless=True,quality=80,method=5,exact=False);k=os.path.getsize(f);tot+=k
                D['e'][st]={'n':n,'c':I['cps'].get(st,10),'f':pos,'v':I['vu'].get(st)};print(f'{J}{ph} {st}: {n} cuadros {S.size} {k//1024} KB',flush=True)
            for st in list(D['e']):
                if st not in I['nf']:del D['e'][st]
        # varios ayudantes hornean a la vez: se toma turno, se vuelve a leer el archivo y solo se cambia lo mío
        import fcntl
        with open('/tmp/horno_datos.lock','w') as lk:
            fcntl.flock(lk,fcntl.LOCK_EX);HOY=json.load(open(DP)) if os.path.exists(DP) else {};HOY.setdefault(J,{}).update({str(ph):DAT[J][str(ph)] for ph in FS});tmp=DP+'.'+J+'.tmp';json.dump(HOY,open(tmp,'w'),separators=(',',':'));os.replace(tmp,DP)
        print('total KB',tot//1024,'segundos',round(time.time()-t0));await b.close()
asyncio.run(main())
