"""Primeros pasos: juega como novato y captura cada paso"""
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
        await pg.route('**/*',ruta);F=[]
        async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        await pg.goto(U);await pg.wait_for_timeout(2000);await pg.tap('#bt');await pg.wait_for_timeout(1500);await foto();VIA=sys.argv[3];await pg.evaluate("(v)=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>b.innerText.trim()===v)[0];window.__v=b?1:0;if(b)b.click()}",'JUGAR' if VIA=='directo' else 'Ver el menú');await pg.wait_for_timeout(1500);await foto()
        await pg.evaluate("()=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>/^JUGAR/.test(b.innerText.trim()))[0];if(b)b.click()}");await pg.wait_for_timeout(1500)
        for k in range(14):
            if not await pg.evaluate("()=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>/^Saltar/.test(b.innerText.trim()))[0];if(b){b.click();return 1}return 0}"):break
            
            await pg.wait_for_timeout(700)
        for k in range(16):
            q=await pg.evaluate("()=>({t:N.R&&+N.R.t.toFixed(1),g:(document.querySelector('.guia')||{}).innerText,tip:(document.querySelector('.tip')||{}).innerText,G:N.R&&N.R.G.length,lv:N.R&&N.R.P.lv})");print(q);await foto() if len(F)<18 else None
            await pg.evaluate("()=>{var R=N.R;if(!R)return;var b=null,d=1e9;R.G.forEach(g=>{var z=Math.hypot(g.x-R.P.x,g.y-R.P.y);if(z<d){d=z;b=g}});N.move=function(){if(!b||b.x==null)return{x:0,y:0};var l=Math.hypot(b.x-R.P.x,b.y-R.P.y)||1;return{x:(b.x-R.P.x)/l,y:(b.y-R.P.y)/l}};if(document.body.classList.contains('guiaSp')&&!window.__sp){window.__sp=1;setTimeout(()=>N.special(),2500)}}")
            await pg.wait_for_timeout(1900);await pg.evaluate("()=>{var b=document.querySelector('#ov .lvl .card');if(b)b.click()}")
        print(er);await foto();w,h=F[0].size;w2,h2=int(w*.6),int(h*.6);S=Image.new('RGB',(w2*6,h2*((len(F)+5)//6)))
        for i,f in enumerate(F):S.paste(f.resize((w2,h2),Image.LANCZOS),((i%6)*w2,(i//6)*h2))
        S.save(OUT);print(S.size);await b.close()
asyncio.run(main())
