import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1:3];K=4;ids=sys.argv[3].split(',')
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(1500)
        R=await pg.evaluate("""(ids)=>{var o=[];ids.forEach(i=>{[[0,0],[0,2],[0,3],['gigante',0]].forEach(q=>{var c=N.enF(i,1,'',q[0]||undefined,q[1]||undefined),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push(d.toDataURL())})});Object.keys(EN.EL).slice(0,6).forEach(i=>{var c=N.eliteF(i,1),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push(d.toDataURL())});return o}""",ids)
        I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') for x in R];x=y=0;H=0;o=Image.new('RGB',(1900,1500),(58,48,82))
        for i in I:
            i=i.crop(i.getbbox());i=i.resize((i.width*K,i.height*K),0)
            if x+i.width>1890:x=0;y+=H+10;H=0
            o.paste(i,(x,y),i);x+=i.width+12;H=max(H,i.height)
        o.crop((0,0,1900,y+H+8)).save(OUT);print(er[:3]);await b.close()
asyncio.run(m())
