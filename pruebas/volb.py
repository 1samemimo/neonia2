import asyncio
from playwright.async_api import async_playwright
O='/home/claude/tests/'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:200]) if m.type=='error' or (m.type=='warning' and 'Canvas2D' not in m.text and 'GL' not in m.text) else None)
    await p.goto('file:///home/claude/work/pub/i17.html');await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{volcan:1},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2500);await p.evaluate("()=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();if(N.R&&N.R.P)N.R.P.hp=N.R.P.max=99999},200);N.debug.startCount({stage:19,hero:'nova',risk:1,players:1})}")
    await p.wait_for_timeout(14000);print(await p.evaluate("()=>[N.scr,N.R&&N.R.S.id,N.R&&N.R.t,N.R&&N.R.E.length]"));await p.screenshot(path=O+'vo0.png')
    await p.evaluate("()=>{N.R.t=299;N.R.miniCalled=0}")
    for i in range(60):
      await p.wait_for_timeout(500);z=await p.evaluate("()=>N.R.mini&&[N.R.mini.bid,N.R.mini.hp,N.R.mini.max]")
      if z:break
    print('mini',z);await p.wait_for_timeout(6000);await p.screenshot(path=O+'vo1.png')
    await p.evaluate("()=>{var m=N.R.mini;if(m)N.G.hitE(m,1e9,0,0);N.R.t=598}")
    for i in range(80):
      await p.wait_for_timeout(500);z=await p.evaluate("()=>N.R.boss&&[N.R.boss.bid,Math.round(N.R.boss.hp),N.R.boss.max]")
      if z:break
    print('jefe',z)
    for i in range(5):
      await p.wait_for_timeout(4500);await p.screenshot(path=O+f'vo{2+i}.png');await p.mouse.click(195,300)
    for i in range(80):
      z=await p.evaluate("()=>{var e=N.R.boss;if(e&&!e.dead)N.G.hitE(e,e.max*.03,0,0);return[e&&Math.round(e.hp),N.R.won,!!document.querySelector('#ov .res')]}")
      if z[2]:break
      await p.wait_for_timeout(500)
    await p.wait_for_timeout(1500);await p.screenshot(path=O+'vo7.png');print('fin',z,await p.evaluate("[N.BALANCE.err]"),er[:6]);await b.close()
asyncio.run(main())
