import asyncio,sys
from playwright.async_api import async_playwright
IDS=sys.argv[2].split(',') if len(sys.argv)>2 else None
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();c=await b.new_context(viewport={'width':402,'height':874},device_scale_factor=int(__import__("os").environ.get("DPR","3")),has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e.stack)[:700]));p.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'escen' in m.text else None)
        await p.add_init_script("window.__NO_DIRECTO=1;window.__NEO_BROKERS=[];window.__NEO_RELAYS=[]");await p.goto('file://'+sys.argv[1]);await p.wait_for_timeout(700);await p.click('#bt');await p.wait_for_timeout(5300)
        await p.evaluate("N.PRUEBAS=1;N.S.opts.luz=1;N.S.opts.gfx=3;N.S.seen.news=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};window.__a=setInterval(function(){var o=document.getElementById('ov'),b=o&&o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,.newsov .nav');if(b)b.click()},400);0")
        ids=IDS or await p.evaluate("Object.keys(N.ESC.L)")
        for i in ids:
            await p.evaluate("(id)=>{var si=N.STAGES.findIndex(s=>s.boss===id);if(si<0)si={badbuncio:5,mia:4,saul:9,apagador:14}[id]||0;document.getElementById('ov').innerHTML='';N.go('game',()=>{N.startRun({stage:si,hero:'nova',risk:1,pacts:[]})})}",i);await p.wait_for_timeout(1500)
            await p.evaluate("(id)=>{var R=N.R;R.P.max=R.P.hp=1e6;R.bossCalled=1;R.miniCalled=1;R.evAt=[];R.t=200;N.BOSS.spawn(id,false)}",i);await p.wait_for_timeout(5200)
            await p.screenshot(path=f'/tmp/esc_{i}.png');print(i,await p.evaluate("[N.R.arena&&N.R.arena.esc,+N.ESC.cub.toFixed(2),N.ESC.err&&N.ESC.err.slice(0,200)]"))
        print(er[:6]);await b.close()
asyncio.run(m())
