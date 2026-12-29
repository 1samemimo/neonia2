import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();
        for w,h in((440,797),(797,440),(1280,720)):
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,has_touch=w<1000,is_mobile=w<1000);pg=await c.new_page()
            await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3500)
            try: await pg.tap('#bt') if w<1000 else await pg.click('#bt')
            except Exception as e: print('bt',str(e)[:80])
            await pg.wait_for_timeout(1800)
            print(w,await pg.evaluate("()=>[].map.call(document.querySelectorAll('.title button'),b=>{var r=b.getBoundingClientRect(),s=getComputedStyle(b);return[b.innerText,Math.round(r.left),Math.round(r.right),Math.round(r.top),s.position,s.margin,s.transform,s.display]}).concat([[getComputedStyle(document.querySelector('.title')).display,innerWidth]])"))
            await pg.screenshot(path=f'jug_{w}.png');await c.close()
        await b.close()
asyncio.run(main())
