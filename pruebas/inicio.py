import asyncio,sys,collections
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for U in sys.argv[1:]:
            c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True);pg=await c.new_page();await pg.add_init_script("window.__NO_DIRECTO=1;window.__NEO_BROKERS=[];window.__NEO_RELAYS=[]");s=await c.new_cdp_session(pg);await s.send('Emulation.setCPUThrottlingRate',{'rate':4})
            await pg.goto(U);out=[]
            FR="()=>new Promise(ok=>{var n=0,t0=performance.now();(function g(){n++;if(performance.now()-t0<3500)requestAnimationFrame(g);else ok([N.scr,+(n/3.5).toFixed(1)])})()})"
            await pg.wait_for_timeout(1500);out.append(await pg.evaluate(FR));await pg.click('#bt');await pg.wait_for_timeout(1000);out.append(await pg.evaluate(FR));await pg.wait_for_timeout(4500);out.append(await pg.evaluate(FR));await pg.evaluate("N.debug.show('menu')");await pg.wait_for_timeout(1500);out.append(await pg.evaluate(FR))
            print(U[-22:],out);await c.close()
        await b.close()
asyncio.run(main())
