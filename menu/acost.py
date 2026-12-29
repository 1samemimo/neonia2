import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':956,'height':440},has_touch=True,is_mobile=True);pg=await c.new_page()
        await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3500);await pg.tap('#bt');await pg.wait_for_timeout(1500)
        print(await pg.evaluate("()=>{var o=[];[].forEach.call(document.querySelector('.title').children,e=>{var r=e.getBoundingClientRect(),s=getComputedStyle(e);o.push([e.tagName,e.className,s.position,Math.round(r.top),Math.round(r.bottom),s.margin])});var s=getComputedStyle(document.querySelector('.title'));o.push([s.flexDirection,s.justifyContent,s.position,s.padding,document.querySelector('.title').clientHeight]);return o}"))
        await b.close()
asyncio.run(main())
