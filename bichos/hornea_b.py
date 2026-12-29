"""Hornea bichos a hojas WebP sin pérdida: una por bicho. uso: hornea_b.py archivo.js[+otro.js] [ids,separados,por,coma]
Deja /home/claude/neonia/arte/b/<id>.webp y agrega sus medidas a /home/claude/neonia/arte/bichos.json"""
import asyncio,sys,base64,io,json,os,fcntl,time
sys.path.insert(0,'/home/claude/work/bichos2/')
from PIL import Image
from playwright.async_api import async_playwright
import tb
O='/home/claude/neonia/arte/b/';os.makedirs(O,exist_ok=True);DP='/home/claude/neonia/arte/bichos.json'
JS="""([id,st,f])=>{var F=TALLER[id].fases[0],L=F._L;var c=TALLER.cuadro(id,1,st,f);return [c.toDataURL('image/png'),window.__an||null]}"""
async def main():
    FS=sys.argv[1].split('+');IDS=sys.argv[2].split(',') if len(sys.argv)>2 else None;N={}
    async with async_playwright() as pw:
        b,p=await tb.abre(pw,FS);todos=await p.evaluate("Object.keys(TALLER).filter(k=>TALLER[k]&&TALLER[k].fases)")
        for i in IDS or todos:
            I=await p.evaluate("i=>{var q=TALLER[i].fases[0];return{w:q.w,h:q.h,ox:q.ox,oy:q.oy,nf:q.nf,cps:q.cps||{},cy:q.cy||0,ti:q.ti||0,fijo:q.fijo||0,vu:q.vuela||0,br:q.brinca||0,gira:q.gira||0}}",i);fr=[]
            for st,n in I['nf'].items():
                for f in range(n):
                    u,an=await p.evaluate(JS,[i,st,f]);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bb=im.getbbox() or (0,0,1,1);fr.append((st,im.crop(bb),bb,an))
                    if bb[0]<=0 or bb[1]<=0 or bb[2]>=I['w'] or bb[3]>=I['h']:print('  OJO: se corta',i,st,f,bb,(I['w'],I['h']))
            x=y=rh=W=0;pos=[]
            for st,im,bb,an in fr:
                if x+im.width>512:y+=rh+1;x=rh=0
                pos.append((x,y));x+=im.width+1;rh=max(rh,im.height);W=max(W,x)
            S=Image.new('RGBA',(W,y+rh));[S.paste(im,q) for (_,im,_,_),q in zip(fr,pos)]
            f=f'{O}{i}.webp';S.save(f,'WEBP',lossless=True,quality=90,method=6,exact=False)
            ox,oy=I['ox'],I['oy'];W2=max(max(ox-bb[0],bb[2]-ox) for _,_,bb,_ in fr)+1;T=max(oy-bb[1] for _,_,bb,_ in fr)+1;B=max(1,max(bb[3]-oy for _,_,bb,_ in fr)+1)
            run=[bb for st,_,bb,_ in fr if st=='run'] or [bb for _,_,bb,_ in fr]
            D={'m':[W2,T,B],'bw':round(sum(q[2]-q[0] for q in run)/len(run)),'bh':round(max(oy-q[1] for q in run)),'e':{}}
            for k in('cy','ti','fijo','vu','br','gira'):
                if I[k]:D[k]=I[k]
            k=0
            for st,n in I['nf'].items():
                L=[]
                for f2 in range(n):
                    _,im,bb,an=fr[k];q=[pos[k][0],pos[k][1],im.width,im.height,bb[0]-ox,bb[1]-oy];L.append(q+([round(an[0]),round(an[1])] if an else []));k+=1
                D['e'][st]=[I['cps'].get(st,12),L]
            N[i]=D;print(i,len(fr),'cuadros',S.size,os.path.getsize(f_:=f'{O}{i}.webp'),'bytes',D['m'])
        await b.close()
    with open('/tmp/horno_b.lock','w') as lk:
        fcntl.flock(lk,fcntl.LOCK_EX);H=json.load(open(DP)) if os.path.exists(DP) else {};H.update(N);t=DP+'.tmp%d'%os.getpid();json.dump(H,open(t,'w'),separators=(',',':'));os.replace(t,DP);print('bichos listos:',len(H),os.path.getsize(DP),'bytes de medidas')
asyncio.run(main())
