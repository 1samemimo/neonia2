# códice de los jefes amigos + un stage normal (piramide) para confirmar que nada mío se mete
import asyncio
from playwright.async_api import async_playwright
OUT='/home/claude/work/jefes_amigos/'
async def main():
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:300]));pg.on('console',lambda m: errs.append('CE '+m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///home/claude/work/jefes_amigos/neonia2_priv.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.busy=0;['turbinita','tecnico','tanqueh','viewer','dona','garabato','alux','iguana','marquesitero','habanerito','badbuncio','mia','saul'].forEach(function(k){N.CODEX.see('bug',k);N.CODEX.see('bug',k)});N.cxTab='jefes';N.go('codice');0");await pg.wait_for_timeout(1200)
        await pg.evaluate("[].slice.call(document.querySelectorAll('.cx')).filter(function(d){return /Badbuncio/.test(d.textContent)})[0].scrollIntoView();0");await pg.wait_for_timeout(500);await pg.screenshot(path=OUT+'codice_jefes.png')
        await pg.evaluate("N.cxTab='bugs';N.go('codice');0");await pg.wait_for_timeout(1200);await pg.evaluate("[].slice.call(document.querySelectorAll('.cx')).filter(function(d){return /Turbinita/.test(d.textContent)})[0].scrollIntoView();0");await pg.wait_for_timeout(500);await pg.screenshot(path=OUT+'codice_bugs.png')
        idx=await pg.evaluate("N.STAGES.findIndex(function(s){return s.id==='piramide'})")
        await pg.evaluate("N.PT.god=1;N.R=null;N.debug.show('game');N.levelUp=function(ch){N.applyChoice(ch[0])};N.startRun({stage:%d,hero:'nova',risk:0,players:1});0"%idx);await pg.wait_for_timeout(9000)
        print('piramide',await pg.evaluate("JSON.stringify((function(){var R=N.R,o={};R.E.forEach(function(e){o[e.t]=(o[e.t]||0)+1});return{t:Math.round(R.t),tipos:o,ch:!!R.choosing,pa:!!R.paused}})())"))
        await pg.evaluate("N.R.t=598;0");await pg.wait_for_timeout(9000);print('piramide jefe',await pg.evaluate("JSON.stringify({t:Math.round(N.R.t),b:N.R.boss&&N.R.boss.bid,ch:!!N.R.choosing,pa:!!N.R.paused,ov:[].map.call(document.querySelectorAll('#ov>*'),function(d){return d.className}).join()})"))
        print('ERRORES',len(errs),errs[:4]);await b.close()
asyncio.run(main())
