# combate de cerca: zoom.py <html> <out> <stage> <heroe> armas... ; hoja de cuadros consecutivos ampliados
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT,SI,HE=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4];WS=sys.argv[5:]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':960,'height':600});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4300)
        await pg.evaluate("void(N.S.seen.news=1,N.S.seen.tut=1,N.STORY.CH.forEach(function(c){N.S.story=N.S.story||{pre:{},frag:{}};N.S.story.pre[c.id]=1}),N.levelUp=function(ch,c){N.R.P.xp=0;try{N.debug.show('game')}catch(e){}SFX.duck(false)})")
        ims=[]
        for w in WS:
            await pg.evaluate("""([si,he,w])=>{document.querySelectorAll('.news,.nws').forEach(q=>q.remove());N.S.sel=he;try{N.R=null;N.debug.show('game')}catch(e){}N.startRun({stage:si,hero:he,risk:1,pacts:[]});var P=N.R.P;P.hp=P.max=1e6;N.R.t=100;if(w!=='-'){P.w.length=0;P.w.push({id:w,lv:5,t:0});}}""",[SI,HE,w])
            await pg.wait_for_timeout(3800)
            for k in range(4):
                d=await pg.evaluate("N.g.canvas.toDataURL()");import base64
                im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB');W,H=im.size
                im=im.crop((W//2-70,H//2-60,W//2+70,H//2+44)).resize((560,416),0);ims.append(im);await pg.wait_for_timeout(90)
        print(er);await b.close()
    c=4;o=Image.new('RGB',(560*c,416*((len(ims)+c-1)//c)));[o.paste(m,((k%c)*560,(k//c)*416)) for k,m in enumerate(ims)];o.save(OUT)
asyncio.run(main())
