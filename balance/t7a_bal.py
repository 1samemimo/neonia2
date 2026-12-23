import asyncio
from playwright.async_api import async_playwright
OUT='/home/claude/work/balance/out/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await (await b.new_context(viewport={'width':1280,'height':720})).new_page();errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///home/claude/work/balance/fin.html');await pg.wait_for_timeout(300)
        await pg.evaluate("N.LOT.auto=1;void(N.levelUp=function(ch){N.applyChoice(ch[0])})")
        await pg.evaluate("N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});0")
        # POMEO
        await pg.evaluate("(function(){var s=N.SEC.S();s.churu=3;N.debug.show('game');N.startRun({stage:2,hero:'nova',risk:0,players:1});var P=N.R.P;P.hp=P.max=99999;N.R.t=245;var g=N.R.map.secret.gato;P.x=g.x;P.y=g.y+12})()")
        await pg.wait_for_timeout(1200)
        await pg.screenshot(path=OUT+'sec_gato.png')
        r1=await pg.evaluate("JSON.stringify({gatoT:N.R.sx.gatoT})")
        await pg.evaluate("N.R.sx.gatoT=.05");await pg.wait_for_timeout(600)
        await pg.screenshot(path=OUT+'sec_pomeo.png')
        print('pomeo',r1,await pg.evaluate("JSON.stringify({own:!!N.S.owned.pomeo,pop:!!document.querySelector('.secretpop')})"))
        await pg.evaluate("document.querySelector('.secretpop button').click()")
        # PAPITAS
        await pg.evaluate("(function(){var s=N.SEC.S();s.papas={barrio:1,tianguis:1,azoteas:1,metro:1,nube:1};N.debug.show('game');N.startRun({stage:4,hero:'nova',risk:0,players:1});var P=N.R.P;P.hp=P.max=99999;var g=N.R.map.secret.glitch;P.x=g.x;P.y=g.y+30;N.R.t=30})()")
        await pg.wait_for_timeout(1200);await pg.screenshot(path=OUT+'sec_code.png')
        code=await pg.evaluate("N.SEC.S().code")
        await pg.evaluate("(function(){var s=N.SEC.S();s.codeOK=1;N.R.t=485;N.R.sx.hearts=0})()");await pg.wait_for_timeout(400)
        await pg.evaluate("(function(){var R=N.R,sx=R.sx;R.P.x=sx.nubeX;R.P.y=sx.nubeY;sx.onCloud=4.95})()");await pg.wait_for_timeout(300)
        await pg.evaluate("(function(){var R=N.R,sx=R.sx;R.P.x=sx.nubeX;R.P.y=sx.nubeY})()");await pg.wait_for_timeout(300)
        await pg.screenshot(path=OUT+'sec_papitas.png')
        print('papitas code',code,await pg.evaluate("JSON.stringify({own:!!N.S.owned.papitas,pop:!!document.querySelector('.secretpop')})"))
        b2=await pg.query_selector('.secretpop button')
        if b2: await b2.click()
        # BADBUNCIO
        for sid,tag in [('badbuncio','bb'),('mia','mia')]:
            await pg.evaluate("(function(id){var s=N.SEC.S();s.bbReady=1;s.miaReady=1;var i=N.STAGES.findIndex(function(q){return q.id===id});N.debug.show('game');N.startRun({stage:i,hero:'nova',risk:0,players:1});var P=N.R.P;P.hp=P.max=99999;N.R.t=36})('%s')"%sid)
            await pg.wait_for_timeout(7000);await pg.screenshot(path=OUT+f'sec_{tag}1.png')
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=N.R.boss.max*.6)");await pg.wait_for_timeout(4500);await pg.screenshot(path=OUT+f'sec_{tag}2.png')
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=N.R.boss.max*.3)");await pg.wait_for_timeout(5000);await pg.screenshot(path=OUT+f'sec_{tag}3.png')
            print(sid,await pg.evaluate("JSON.stringify({boss:N.R.boss&&N.R.boss.bid,ph:N.R.boss&&N.R.boss.ph,px:Math.round(N.R.P.x)})"))
        # CLUB + KONAMI + ROSEBUD
        await pg.evaluate("N.R=null;N.debug.show('menu')");await pg.wait_for_timeout(500)
        for k in ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']:
            await pg.keyboard.press(k);await pg.wait_for_timeout(40)
        c0=await pg.evaluate("N.S.chips")
        for k in 'rosebud': await pg.keyboard.press(k);await pg.wait_for_timeout(30)
        print('retro',await pg.evaluate("N.S.opts.retro"),'chips+',await pg.evaluate("N.S.chips")-c0)
        await pg.evaluate("N.debug.show('menu')");await pg.wait_for_timeout(500);await pg.screenshot(path=OUT+'sec_menu.png')
        await pg.evaluate("N.debug.show('club')");await pg.wait_for_timeout(500)
        for i in range(6): await pg.evaluate("void(document.querySelectorAll('.words .nav:not([disabled])')[0].click())");await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(400);await pg.screenshot(path=OUT+'sec_club.png')
        await pg.evaluate("N.SEC.S().dia=2;N.debug.show('club')");await pg.wait_for_timeout(400)
        for i in range(6): await pg.evaluate("void(document.querySelectorAll('.words .nav:not([disabled])')[0].click())");await pg.wait_for_timeout(100)
        await pg.wait_for_timeout(800);await pg.screenshot(path=OUT+'sec_glitch.png');await pg.wait_for_timeout(2600)
        print('ach',await pg.evaluate("Object.keys(N.S.ach).join(',')"))
        # HADOU + BARREL ROLL
        await pg.evaluate("N.debug.show('game');N.startRun({stage:0,hero:'nova',risk:0,players:1});N.R.P.hp=N.R.P.max=9999")
        await pg.wait_for_timeout(500)
        for k in ['ArrowDown','ArrowRight','ArrowRight']: await pg.keyboard.press(k);await pg.wait_for_timeout(40)
        await pg.keyboard.press('Space');await pg.wait_for_timeout(300)
        h1=await pg.evaluate("N.R.B.some(function(b){return b.spr==='onda'})")
        await pg.keyboard.press('Shift');await pg.wait_for_timeout(80);await pg.keyboard.press('Shift');await pg.wait_for_timeout(100)
        print('hadou',h1,'roll',await pg.evaluate("N.R.P.roll>0||N.R.P.rollCd>0"))
        print('errors',errs[:6])
        await b.close()
asyncio.run(main())
