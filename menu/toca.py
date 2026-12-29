import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        for eng in ('chromium','webkit'):
            try: b=await getattr(p,eng).launch()
            except Exception as e: print(eng,'no hay',str(e)[:60]);continue
            for t in ('Ya tengo perfil','Ver el menú','JUGAR'):
                c=await b.new_context(viewport={'width':440,'height':797},has_touch=True,is_mobile=True);pg=await c.new_page()
                await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3500);await pg.tap('#bt');await pg.wait_for_timeout(1500)
                r=await pg.evaluate("(t)=>{var b=[].filter.call(document.querySelectorAll('.title button'),b=>b.innerText.trim()===t)[0].getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]}",t)
                await pg.touchscreen.tap(*r);await pg.wait_for_timeout(1500);print(eng,t,'->',await pg.evaluate("()=>N.scr"));await c.close()
            await b.close()
asyncio.run(main())
