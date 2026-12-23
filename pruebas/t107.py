import asyncio,sys
from playwright.async_api import async_playwright
OUT='/home/claude/tests/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
        pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e: errs.append('PE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(400)
        await pg.click('#bt');await pg.wait_for_timeout(5200)
        await pg.evaluate("N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;0")
        await pg.evaluate("N.debug.show('menu')");await pg.wait_for_timeout(600)
        await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)})")
        await pg.evaluate("N.debug.startCount({stage:0,hero:'xolo',risk:0,players:1})")
        await pg.wait_for_timeout(4200)
        res=[]
        for pid in ['tele','usb','para','vela','trompo','abanico','esten']:
            res.append(await pg.evaluate("(()=>{var P=N.R.P;P.pas['%s']=2;var m=N.R&&1;return JSON.stringify(Object.keys(P.pas))})()"%pid))
        await pg.evaluate("N.R.P.w[0].lv=8;N.R.P.hp=10;N.chestOpen(N.chestRewards(1))")
        await pg.wait_for_timeout(3500)
        await pg.screenshot(path=OUT+'evo_chest.png')
        await pg.mouse.click(195,700);await pg.wait_for_timeout(2500)
        await pg.evaluate("document.querySelectorAll('#ov button').forEach(b=>{if(/Tomar|Seguir|Listo|OK/i.test(b.textContent))b.click()})")
        await pg.wait_for_timeout(3000)
        print(await pg.evaluate("JSON.stringify({ev:N.R.P.w[0].ev,hp:Math.round(N.R.P.hp),max:N.R.P.max,pas:N.R.P.pas})"))
        await pg.screenshot(path=OUT+'evo_play.png')
        print(await pg.evaluate("(()=>{var a=N.R.P.spcCD;N.applyChoice({k:'p',id:'firma',lv:1});return JSON.stringify([N.PASS.firma.n,N.PASS.firma.d,a,N.R.P.spcCD,N.R.P.pas.firma])})()"))
        print('errors',errs[:8]);await b.close()
asyncio.run(main())
