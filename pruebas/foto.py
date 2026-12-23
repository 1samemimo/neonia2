import asyncio,sys
from playwright.async_api import async_playwright
O='/home/claude/tests/'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:200]) if 'foto' in m.text else None)
    await p.goto(sys.argv[1]);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{cine:1},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2500);await p.evaluate("()=>{window.__iv=setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();if(N.R&&N.R.P)N.R.P.hp=N.R.P.max},200);N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})}")
    await p.wait_for_timeout(22000);await p.evaluate("N.pause()");await p.wait_for_timeout(700);await p.screenshot(path=O+'ft0.png')
    await p.click('.ftX');await p.wait_for_timeout(900);await p.screenshot(path=O+'ft1.png')
    async def pon(g,i):await p.evaluate("([g,i])=>document.querySelectorAll('.ftG')[g].children[i].click()",[g,i]);await p.wait_for_timeout(350)
    await pon(0,1);await pon(1,1);await pon(2,2);await pon(3,2);await p.screenshot(path=O+'ft2.png')
    await pon(0,3);await pon(1,5);await pon(2,4);await pon(3,0);await p.mouse.move(200,230);await p.mouse.down();await p.mouse.move(190,220,steps=4);await p.mouse.up();await p.wait_for_timeout(300);await p.screenshot(path=O+'ft3.png')
    await p.click('.ftA .prim');await p.wait_for_timeout(1500);await p.screenshot(path=O+'ft4.png');print(await p.evaluate("()=>{var i=document.querySelector('.ftS img');return[i.naturalWidth,i.naturalHeight,N.FOTOM.err]}"))
    await p.evaluate("()=>{document.querySelector('.ftS button').click();document.querySelector('.ftA button').click()}");await p.wait_for_timeout(500);print(await p.evaluate("()=>[!!document.querySelector('#ov .pause:not([hidden])'),N.R.paused,document.body.className]"),er);await b.close()
asyncio.run(main())
