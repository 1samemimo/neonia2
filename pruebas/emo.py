import asyncio,collections
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1280,'height':720});pg=await ctx.new_page()
        await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(900)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;N.S.st.wins=3;for(var i=0;i<30;i++)N.S.wins&&(N.S.wins[i]=1);0")
        tot=collections.defaultdict(set)
        JS="""(()=>{var o=[],w=document.createTreeWalker(document.getElementById('ui'),4),t;while(t=w.nextNode()){var m=t.nodeValue.match(/\\p{Extended_Pictographic}/gu);if(m)m.forEach(x=>o.push(x))}return [...new Set(o)]})()"""
        for s in ['menu','prep','heroes','taller','logros','amigos','opciones','codice','diario','tienda','pase','gacha','objetos','loteria','pruebas']:
            await pg.evaluate("N.busy=0;N.UI.show('%s')"%s);await pg.wait_for_timeout(350)
            for x in await pg.evaluate(JS):tot[x].add(s)
            nt=await pg.evaluate("document.querySelectorAll('#ui .wt').length")
            for i in range(1,nt):
                try:
                    await pg.evaluate("document.querySelectorAll('#ui .wt')[%d].click()"%i);await pg.wait_for_timeout(250)
                    for x in await pg.evaluate(JS):tot[x].add(s)
                except Exception as e:pass
        for k,v in sorted(tot.items(),key=lambda q:-len(q[1])):print(k,sorted(v))
        await b.close()
asyncio.run(main())
