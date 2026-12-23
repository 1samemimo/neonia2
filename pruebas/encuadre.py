import asyncio,sys
from playwright.async_api import async_playwright
async def uno(b,w,h,d,tag,si,mob):
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,has_touch=mob,is_mobile=mob);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)))
    await p.add_init_script("window.__NO_DIRECTO=1");await p.goto('file:///home/claude/work/pub/web.html');await p.wait_for_timeout(700);await p.click('#bt');await p.wait_for_timeout(5300)
    await p.evaluate("N.PRUEBAS=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};window.__a=setInterval(function(){var o=document.getElementById('ov'),b=o&&o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},400);N.debug.startCount({stage:%d,hero:'nova',risk:1,players:1});0"%si);await p.wait_for_timeout(3500)
    await p.evaluate("N.R.P.max=N.R.P.hp=99999;N.R.t=(N.R.S.bossAt||600)-1;0");await p.wait_for_timeout(6500)
    out=[]
    for k,key in enumerate(['a','d','w','s']):
        await p.keyboard.down(key);await p.wait_for_timeout(1700);await p.keyboard.up(key)
        out.append(await p.evaluate("(()=>{var R=N.R,c=R.cam,e=R.boss;if(!e)return 0;return{hx:Math.round((R.P.x-c.x)/N.LW*100),hy:Math.round((R.P.y-c.y)/N.LH*100),bx:Math.round((e.x-c.x)/N.LW*100),by:Math.round((e.y-c.y)/N.LH*100)}})()"))
        if k in(0,2):await p.screenshot(path=f'/home/claude/work/pub/enc_{tag}{k}.png')
    print(tag,await p.evaluate("[N.LW,N.LH,N.k]"),out,er[:3]);await c.close()
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();await uno(b,402,874,3,'v',0,True);await uno(b,874,402,3,'h',4,True);await uno(b,1366,768,1,'d',8,False);await b.close()
asyncio.run(m())
