import asyncio, sys, json
from playwright.async_api import async_playwright
OUT = '/home/claude/work/jefes2/'
# uso: python3 shot.py tag stage1,stage2,... [fases: 1,2,3,d]  [espera_s]
async def fight(pg, si, tag, errs, phases, wait):
    await pg.evaluate("""(function(si){N.PT.god=1;N.R=null;N.debug.show('game');N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false)};
      N.startRun({stage:si,hero:'nova',risk:4,players:1});N.R.t=(N.R.S.bossAt||600)-5;N.R.P.hp=N.R.P.max=99999})(%d)""" % si)
    await pg.wait_for_timeout(int(6500))
    info = {}
    for ph in phases:
        if ph == '1':
            await pg.wait_for_timeout(int(wait*1000))
        elif ph == '2':
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=N.R.boss.max*.6)"); await pg.wait_for_timeout(int(wait*1000)+1800)
        elif ph == '3':
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=N.R.boss.max*.3)"); await pg.wait_for_timeout(int(wait*1000)+1800)
        elif ph == 'r':
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=N.R.boss.max*.1)"); await pg.wait_for_timeout(int(wait*1000)+1500)
        elif ph == 'd':
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=5,N.G.hitE(N.R.boss,50))"); await pg.wait_for_timeout(1600)
        elif ph.startswith('w'):
            await pg.wait_for_timeout(int(float(ph[1:])*1000)); continue
        await pg.screenshot(path='%s%s_%d_%s.png' % (OUT, tag, si, ph))
        info[ph] = await pg.evaluate("JSON.stringify({bid:N.R&&N.R.boss&&N.R.boss.bid,ph:N.R&&N.R.boss&&N.R.boss.ph,E:N.R&&N.R.E.length,EB:N.R&&N.R.EB.length,HZ:N.R&&(N.R.HZ||[]).length,won:N.R&&N.R.won,mins:N.R&&N.R.E.filter(function(e){return e.jm}).length})")
    print(si, info, flush=True)

async def main():
    tag = sys.argv[1]; stages = [int(x) for x in sys.argv[2].split(',')]
    phases = (sys.argv[3] if len(sys.argv) > 3 else '1,2,3').split(',')
    wait = float(sys.argv[4]) if len(sys.argv) > 4 else 3
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append('PE ' + str(e)[:300]))
        pg.on('console', lambda m: errs.append('CE ' + m.text[:300]) if m.type == 'error' else None)
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html'); await pg.wait_for_timeout(600)
        await pg.click('#bt'); await pg.wait_for_timeout(1500)
        await pg.evaluate("N.S.seen=N.S.seen||{};N.S.seen.tut=1;if(N.LOT)N.LOT.auto=1;N.busy=0;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});0")
        for si in stages:
            try:
                await fight(pg, si, tag, errs, phases, wait)
            except Exception as ex:
                print('EXC', si, ex)
        print('errors', len(errs), errs[:10])
        await b.close()
asyncio.run(main())
