"""entrada, pelea, derrota y despedida de corrido: python3 -P /tmp/cj.py URL id si"""
import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
U,ID,SI=sys.argv[1],sys.argv[2],int(sys.argv[3])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=1");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]))
    await p.goto(U);await p.wait_for_timeout(1200)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2200);await p.evaluate("(si)=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max=99999},150);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI)
    await p.wait_for_timeout(9000);await p.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-4}");ims=[]
    async def ve(n,ms):
        for i in range(n):
            await p.wait_for_timeout(ms);f=f'/tmp/cj_{len(ims)}.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB').resize((260,563)))
    await ve(13,1700)
    for k in (.6,.28):
        await p.evaluate("(k)=>{var e=N.R.boss;if(e)e.hp=e.max*k}",k);await p.wait_for_timeout(6500)
    await p.evaluate("()=>{var e=N.R.boss;N.G.hitE(e,e.hp+9e9,0,0)}");await ve(14,650)
    o=Image.new('RGB',(260*9,563*3))
    for i,m in enumerate(ims):o.paste(m,(260*(i%9),563*(i//9)))
    o.save(f'/tmp/cj_{ID}.png');print(ID,await p.evaluate("[N.R&&N.R.won,N.HOJAS.err,N.CINE.err||null]"),er[:3]);await b.close()
asyncio.run(main())
