"""Primera vez: guardado vacío, como lo ve alguien nuevo en iPhone. primera.py URL out"""
import asyncio,sys,io,os
from PIL import Image
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=1.5,is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);F=[];T=[]
        async def foto(n):F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'));T.append(n)
        await pg.goto(U);await pg.wait_for_timeout(700);await foto('0.7');await pg.wait_for_timeout(1500);await foto('2.2')
        await pg.tap('#bt');await pg.wait_for_timeout(900);await foto('toque')
        await pg.wait_for_timeout(900);await pg.evaluate("()=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>/^JUGAR/.test(b.innerText.trim()))[0];if(b)b.click()}")
        for k in range(15):
            await pg.wait_for_timeout(1700)
            await foto('+%d'%k);t=await pg.evaluate("()=>{var q=[].slice.call(document.querySelectorAll('button')).filter(b=>{var r=b.getBoundingClientRect();return r.width>30&&r.height>20&&getComputedStyle(b).visibility!=='hidden'});return[N.scr,q.map(b=>b.innerText.replace(/\\n/g,' ').slice(0,24)).slice(0,14)]}");print(k,t)
            await pg.touchscreen.tap(220,700) if k<8 else None
        print(er);w,h=F[0].size;w2,h2=int(w*.55),int(h*.55);S=Image.new('RGB',(w2*6,h2*((len(F)+5)//6)))
        for i,f in enumerate(F):S.paste(f.resize((w2,h2),Image.LANCZOS),((i%6)*w2,(i//6)*h2))
        S.save(OUT);print(S.size);await b.close()
asyncio.run(main())
