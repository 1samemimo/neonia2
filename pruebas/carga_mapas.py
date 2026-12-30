"""cuánto tarda en armarse cada mapa: carga_mapas.py URL z,z"""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':440,'height':797});await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3000)
        for z in sys.argv[2].split(','):
            print(z,await pg.evaluate("(z)=>{var L=[];for(var i=0;i<2;i++){var t=performance.now();var m=N.MAP.build(z);L.push(Math.round(performance.now()-t))}return L}",int(z)))
        await b.close()
asyncio.run(main())
