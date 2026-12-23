import asyncio,sys
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':402,'height':640});pg.on('pageerror',lambda e:print('PE',str(e)[:400]));pg.on('console',lambda c:print('C',c.text[:400]) if c.type in('error','warning') else None)
        await pg.add_init_script("window.__SINLUZ=1");await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(1500)
        for i in range(15):
            r=await pg.evaluate("""(i)=>{try{var t=performance.now();N.startRun({stage:i,risk:0,pacts:[],hero:'nova'});return[i,Math.round(performance.now()-t),N.R.map?N.R.map.tall.length:0,N.R.map&&N.R.map.tall.filter(o=>o.img.vivo||o.img.cuadros).length]}catch(e){return[i,e.message,(e.stack||'').slice(0,300)]}}""",i);print(r)
        await b.close()
asyncio.run(m())
