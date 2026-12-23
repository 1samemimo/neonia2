import asyncio,sys
from playwright.async_api import async_playwright
JS="""()=>{var r={};N.JEFES3&&0;var ids=['toro','rudo','bache','serpiente','tortilladora','neoniaexe','mia','saul'];ids.forEach(id=>{var L=[];for(var i=0;i<5;i++){var t=performance.now();N._mk&&N._mk(id,'run',i,1);L.push(performance.now()-t)}r[id]=L.map(x=>+x.toFixed(1))});return r}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for U in sys.argv[1:]:
            pg=await b.new_page();await pg.goto('file://'+U);await pg.wait_for_timeout(2500)
            print(U,await pg.evaluate(JS))
        await b.close()
asyncio.run(m())
