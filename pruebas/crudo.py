import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
sys.argv=sys.argv
U=sys.argv[1];OUT=sys.argv[2];ids=sys.argv[3].split(',');K=4
JS="""(ids)=>{var o=[];[0,1].forEach(on=>{N.ACAB.on=on;ids.forEach(id=>{var mini=!!N.BOSS.D[id].mini;var e={bid:id,boss:mini?0:id,mini:mini,ph:1,f:2,st:'',t:.3,x:0,y:0,anT:.3,hp:50,max:100,vx:0,vy:0,an:'idle'};var c=N.bossSpr(e),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push(d.toDataURL())})});return o}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file://'+U);await pg.wait_for_timeout(1500);R=await pg.evaluate(JS,ids)
        I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') for x in R];I=[i.crop(i.getbbox()) for i in I];n=len(ids);W=sum(i.width*K+10 for i in I[:n]);H=max(i.height for i in I)*K+10;o=Image.new('RGB',(W,H*2),(58,48,82))
        for r in(0,1):
            x=0
            for i in I[r*n:r*n+n]:j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,r*H+H-j.height),j);x+=j.width+10
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
