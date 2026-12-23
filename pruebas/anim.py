# secuencia de cuadros: anim.py html salida id estado ph pasos K
import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1:3];Q=[q.split(':') for q in sys.argv[3].split(',')];K=int(sys.argv[4])
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(1500);rows=[]
        for id,st,ph,n in Q:
            R=await pg.evaluate("""([id,st,ph,n])=>{var o=[];for(var f=0;f<n;f+=.5){var c=N._mk(id,st,f,+ph),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push(d.toDataURL())}return o}""",[id,st,ph,int(n)])
            I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') for x in R];rows.append(I)
        W=max(sum(i.width for i in r) for r in rows)*K;H=sum(max(i.height for i in r) for r in rows)*K;o=Image.new('RGB',(W,H),(58,48,82));y=0
        for r in rows:
            x=0
            for i in r:j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y),j);x+=j.width
            y+=max(i.height for i in r)*K
        o.save(OUT);print(o.size,er[:3]);await b.close()
asyncio.run(m())
