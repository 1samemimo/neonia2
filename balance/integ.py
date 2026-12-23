import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));p.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None)
        await p.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await p.goto('file:///home/claude/work/balance/integ.html');await p.wait_for_timeout(900);await p.click('#bt');await p.wait_for_timeout(4500)
        await p.evaluate("N.S.seen.tut=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1});N.LOT.auto=1;N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false)};N.debug.startCount({stage:0,hero:'kumo',risk:4,players:1});0");await p.wait_for_timeout(16000)
        print(await p.evaluate("({v:N.BALANCE.parche.v,notas:N.BALANCE.parche.notas.length,err:N.BALANCE.err,t:+N.R.t.toFixed(1),vivos:N.R.E.length,est:N.BALANCE.estado(),niebla:N.famMul('niebla',0)})"),'errores',er[:4]);await p.screenshot(path='/home/claude/work/balance/out/integ.png');await b.close()
asyncio.run(m())
