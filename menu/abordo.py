"""acercamiento de la chalupa con el héroe a bordo"""
import asyncio,sys
from playwright.async_api import async_playwright
AY=open('/home/claude/work/menu/reglas_ay.js').read()
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=2);pg=await c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.goto(sys.argv[1]);await pg.wait_for_function("window.N&&N.STAGES",timeout=60000);await pg.wait_for_timeout(2500)
        await pg.evaluate(AY);await pg.evaluate("(z)=>__va(z)",'xochimilco');await pg.wait_for_timeout(300)
        await pg.evaluate("(k)=>{N.REGLAS.cierra&&N.R.rg&&N.REGLAS.cierra();N.REGLAS.abre('mariachi')}",0)
        await pg.evaluate("__mariachi2?0:0") if False else None
        await pg.evaluate("()=>{(window.__gu||window.__guiones||{}).mariachi2&&(window.__gu||window.__guiones).mariachi2()}")
        await pg.wait_for_timeout(500);print(await pg.evaluate("[N.R.P._ab,N.R.P.an,N.R.P.moving,N.REGLAS.err]"),er);await pg.screenshot(path='abordo.png',clip={'x':120,'y':300,'width':220,'height':150});await b.close()
asyncio.run(main())
