import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
import numpy as np
V=sys.argv[1];IDS=sys.argv[2].split(',');K=int(sys.argv[3]);OUT=sys.argv[4]
JS="""(L)=>L.map(function(q){try{var a=q.split(':'),c=a[0]==='H'?N.heroF(a[1],a[2]||'idle',+(a[3]||0),0):a[0]==='E'?N.enF(a[1],+(a[2]||0)):N.retratoJefe(a[1],96);var k=document.createElement('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);return k.toDataURL()}catch(e){return null}})"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+V);await pg.wait_for_timeout(1300);R=await pg.evaluate('(L)=>('+JS+')(L)',IDS);await b.close()
    ims=[]
    for d,i in zip(R,IDS):
        im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');bb=im.getbbox();im=im.crop(bb);ims.append(im)
        a=np.array(im);m=a[...,3]>0;c=a[m][:,:3].astype(float);L=(c@[.2126,.7152,.0722])/255
        # tamano medio de mancha
        g=(a[...,0].astype(int)<<16)+(a[...,1].astype(int)<<8)+a[...,2];g[~m]=-1
        same=((g[:,1:]==g[:,:-1])&m[:,1:]).sum()+((g[1:]==g[:-1])&m[1:]).sum();tot=(m[:,1:]&m[:,:-1]).sum()+(m[1:]&m[:-1]).sum()
        mx=c.max(1);mn=c.min(1);sat=((mx-mn)/np.maximum(mx,1))
        print(f"{i:24s} {im.size} col {len(np.unique(g[m]))} negro {np.mean(L<.08):.2f} oscuro {np.mean(L<.22):.2f} claro {np.mean(L>.7):.2f} sat {sat.mean():.2f} iguales {same/tot:.2f}")
    W=sum(i.width for i in ims)*K+12*len(ims);H=max(i.height for i in ims)*K+16;o=Image.new('RGB',(W,H),(60,50,84));x=6
    for i in ims:
        q=i.resize((i.width*K,i.height*K),0);o.paste(q,(x,H-8-q.height),q);x+=q.width+12
    o.save(OUT)
asyncio.run(main())
