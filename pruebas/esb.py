import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT,IDS,K=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4])
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();pg.on('pageerror',lambda e:print(str(e)[:300]));await pg.goto('file://'+U);await pg.wait_for_timeout(1400)
        R=await pg.evaluate("(ids)=>ids.map(i=>[0,100,1,101,2,102,3,103,4,104,5,105,6,7,8].map(x=>{try{var c=N.AE.fr(i,x,'',0),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);return d.toDataURL()}catch(e){return i+x+e.message}}))",IDS)
        rows=[]
        for r in R:
            bad=[x for x in r if not x.startswith('data')];
            if bad:print(bad[:2]);continue
            I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') for x in r];rows.append(I)
        W=max(sum(i.width*K+6 for i in r) for r in rows);H=sum(max(i.height for i in r)*K+6 for r in rows);o=Image.new('RGB',(W,H),(66,58,92));y=0
        for r in rows:
            x=0;h=max(i.height for i in r)*K
            for i in r:j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y+h-j.height),j);x+=j.width+6
            y+=h+6
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
