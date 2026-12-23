import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);pg=await ctx.new_page()
        await pg.route('**/*', lambda r: r.abort() if 'http' in r.request.url[:4] else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(900)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;0")
        for s in ['prep','heroes','taller','logros','amigos','club','opciones','creditos','codice','diario','tienda','pase','gacha','objetos','loteria','pruebas']:
            await pg.evaluate("N.busy=0;N.go('%s')"%s);await pg.wait_for_timeout(1500)
            print(s,await pg.evaluate("""(()=>{function d(e,k){if(k>3)return'';var o=e.tagName.toLowerCase()+(e.className&&typeof e.className=='string'?'.'+e.className.trim().replace(/ +/g,'.'):'');var c=[].slice.call(e.children,0,7).map(x=>d(x,k+1)).filter(Boolean);return o+(e.children.length?'('+c.join(',')+(e.children.length>7?',…':'')+')':'')}return [].map.call(document.getElementById('ui').children,x=>d(x,0)).join(' ').slice(0,520)})()"""));
        await b.close()
asyncio.run(main())
