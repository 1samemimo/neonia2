import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw,ImageFont
U,OUT=sys.argv[1:3];K=4
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();G={}
        for tag,u in(('a','/tmp/base.html'),('b',U)):
            pg=await b.new_page();await pg.goto('file://'+u);await pg.wait_for_timeout(1400)
            G[tag]=await pg.evaluate("""()=>{var o={};N.SPR_BIG=1;['xolo','pomeo','papitas'].forEach(id=>{['idle','run'].forEach(an=>{o[id+an]=[];for(var i=0;i<24;i++){var t=i/24,q=N.sprAnim(id,an),f=an=='run'?(t*2%1)*q.n:t*q.n;N.sprAnim(id,an);var c=N.heroF(id,an,f,0);o[id+an].push(c.toDataURL())}})});N.SPR_BIG=0;return o}""")
        D=lambda x:Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA')
        w=72*K;F=[];f=ImageFont.load_default(18)
        for i in range(24):
            o=Image.new('RGB',(w*3+40,w*3+70),(62,54,90));d=ImageDraw.Draw(o);d.text((60,14),'ANTES',fill=(200,190,220),font=f);d.text((w+110,14),'AHORA',fill=(255,226,120),font=f);d.text((2*w+110,14),'CORRIENDO',fill=(255,226,120),font=f)
            for r,id in enumerate(('xolo','pomeo','papitas')):
                y=44+r*w
                for c,(t,an) in enumerate((('a','idle'),('b','idle'),('b','run'))):
                    s=D(G[t][id+an][i]);s=s.resize((s.width*K,s.height*K),0);o.paste(s,(20+c*w+(w-s.width)//2,y+w-s.height),s)
            F.append(o.quantize(128,dither=0))
        F[0].save(OUT,save_all=True,append_images=F[1:],duration=70,loop=0);print(F[0].size);await b.close()
asyncio.run(m())
