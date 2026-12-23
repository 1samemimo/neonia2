import asyncio,base64,io,os
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
H='nova volt kumo pixa brinco zafira turbo glitchy bombo grafi lupe xolo pomeo papitas'.split()
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page();await p.goto('http://127.0.0.1:8767/t27.html');await p.wait_for_timeout(3000);Q=[('run',i) for i in range(12)]+[('run',i) for i in range(12)]+[('atk',x) for x in (0,.25,1,1.5,2,2.25,3,4)]+[('spc',x) for x in (0,.5,1,2,2.5,3,3.5,4,4.5,5)];D={}
        for h in H:
            D[h]=[]
            for a,f in Q:
                if h=='nova' and a=='run':f=f*8/12
                u=await p.evaluate("([h,a,f])=>{const k=N.X.trajeDe(h);N.SPR_BIG=1;const c=N.AH.get(h,a,f,k);N.SPR_BIG=0;return c.toDataURL()}",[h,a,f]);D[h].append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'))
        await b.close()
    fr=[]
    for i in range(len(Q)):
        o=Image.new('RGBA',(78*7,84*2),(38,24,62,255));d=ImageDraw.Draw(o)
        for j,h in enumerate(H):
            x,y=(j%7)*78,(j//7)*84;d.rectangle((x,y+72,x+77,y+83),fill=(58,36,92,255));d.ellipse((x+20,y+72,x+58,y+80),fill=(20,12,36,255));o.alpha_composite(D[h][i],(x+3,y+5))
        fr.append(o.convert('RGB').resize((78*7*2,84*2*2),0))
    P=Image.new('RGB',(fr[0].width,fr[0].height*3));[P.paste(fr[k],(0,fr[0].height*n)) for n,k in enumerate((2,27,37))];pal=P.quantize(255,dither=0);G=[f.quantize(palette=pal,dither=0) for f in fr];O='/mnt/user-data/outputs/trajes_nuevos.gif';G[0].save(O,save_all=True,append_images=G[1:],duration=80,loop=0,disposal=1);fr[3].save('/tmp/gt.png');print(len(fr),os.path.getsize(O)//1024,'KB',fr[0].size)
asyncio.run(main())
