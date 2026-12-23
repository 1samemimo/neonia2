import asyncio,hashlib
from playwright.async_api import async_playwright
# mide startRun a CPU 4x (antes/despues, con y sin adelanto) y compara que el mapa salga igual en estructura
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,u in (('antes','file:///home/claude/work/eli/index.html'),('ahora','file:///home/claude/work/pub/index.html')):
            ctx=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);pg=await ctx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
            await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
            await pg.goto(u);await pg.wait_for_timeout(900);await pg.tap('#bt');await pg.wait_for_timeout(5500)
            cdp=await ctx.new_cdp_session(pg);await cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
            r=await pg.evaluate("""()=>{var o=[];for(var i=0;i<15;i+=1){var t=performance.now();var m=N.MAP.build(i);var h=0;for(var k=0;k<m.sol.length;k++)h=(h*31+m.sol[k])|0;o.push([i,Math.round(performance.now()-t),h,m.tall.length])}return o}""")
            print(tag,'ms:',[q[1] for q in r],'total',sum(q[1] for q in r));print('   huella',[q[2]%9973 for q in r],[q[3] for q in r])
            if tag=='ahora':
                await pg.evaluate("void(N.scr='prep',N.MAP.prewarm(2))");await pg.wait_for_timeout(9000)
                print('adelantado listo',await pg.evaluate("N.MAP.preOK(2)"),'ms al arrancar',await pg.evaluate("(function(){var t=performance.now();N.MAP.build(2);return Math.round(performance.now()-t)})()"))
            print(er);await ctx.close()
        await b.close()
asyncio.run(main())
