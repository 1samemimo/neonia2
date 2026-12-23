import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.route('**/*', lambda r: r.abort() if 'localhost' not in r.request.url and r.request.url.startswith('http') else r.continue_())
        await pg.goto('http://localhost:8766/neonia2_web.html');await pg.wait_for_timeout(900);await pg.tap('#bt');await pg.wait_for_timeout(3800)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.debug.show('menu')");await pg.wait_for_timeout(600)
        for s in ['logros','tienda','amigos']:
            await pg.evaluate("N.busy=0;N.go('%s')"%s);await pg.wait_for_timeout(1300);a=await pg.evaluate("N.scr")
            await pg.touchscreen.tap(60,28);await pg.wait_for_timeout(1300);print('barra',a,'->',await pg.evaluate("N.scr"))
        await pg.evaluate("N.busy=0;N.go('codice')");await pg.wait_for_timeout(1300);await pg.touchscreen.tap(200,500);await pg.wait_for_timeout(300)
        await pg.evaluate("history.back()");await pg.wait_for_timeout(1500);print('atras del telefono codice ->',await pg.evaluate("N.scr"))
        await pg.evaluate("history.back()");await pg.wait_for_timeout(900);print('atras en menu ->',await pg.evaluate("N.scr+' '+document.getElementById('toast').textContent"))
        await pg.evaluate("N.busy=0;N.go('taller')");await pg.wait_for_timeout(1300);await pg.keyboard.press('Escape');await pg.wait_for_timeout(1300);print('esc taller ->',await pg.evaluate("N.scr"),errs)
        await b.close()
asyncio.run(main())
