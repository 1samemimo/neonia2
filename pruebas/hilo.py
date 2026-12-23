import asyncio,sys
from playwright.async_api import async_playwright
O='/home/claude/tests/';N_=int(sys.argv[2]) if len(sys.argv)>2 else 3
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:200]) if m.type=='error' or (m.type=='warning' and 'Canvas2D' not in m.text and 'GL' not in m.text and 'Audio' not in m.text) else None)
    await p.goto(sys.argv[1]);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{cine:1},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2500);await p.evaluate("document.querySelector('.hlM')&&document.querySelector('.hlM').scrollIntoView()");await p.wait_for_timeout(300);await p.screenshot(path=O+'hl0.png')
    await p.evaluate("N.go('alhilo')");await p.wait_for_timeout(3000);await p.screenshot(path=O+'hl1.png')
    await p.evaluate("()=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,.tal button,.talv button');if(c)c.click();if(N.R&&N.R.P&&!window.__muere)N.R.P.hp=N.R.P.max},200);N.ALHILO.juega('nova')}")
    for k in range(N_):
      z=None
      for i in range(140):
        await p.wait_for_timeout(500);z=await p.evaluate("()=>{var R=N.R;return R&&R.hilo?[R.S.id,R.hilo.fa,R.hilo.sub,R.P.lv,R.P.w.length,R.boss&&R.boss.bid,R.boss&&Math.round(R.boss.max),Math.round(R.P.max)]:null}")
        if z and z[5]:break
      print(k,z,await p.evaluate("N.ALHILO.err"),flush=True);await p.wait_for_timeout(7000)
      if k==0:await p.screenshot(path=O+'hl2.png')
      if k==N_-1:
        await p.evaluate("()=>{window.__muere=1;N.R.P.rev=0;N.R.P.inv=0;setInterval(()=>{var R=N.R;if(R&&!R.over&&!R.paused){R.P.inv=0;R.P.rev=0;R.P.shield=0;N.G.hurt(1e9)}},300)}")
        try:await p.wait_for_selector('.hlR',timeout=30000)
        except Exception as e:print('no muere')
        await p.wait_for_timeout(1200);await p.screenshot(path=O+'hl4.png');break
      for i in range(120):
        await p.evaluate("()=>{var e=N.R&&N.R.boss;if(e&&!e.dead&&!(N.R.paused))N.G.hitE(e,e.max*.04,0,0)}")
        if await p.query_selector('.hlR'):break
        await p.wait_for_timeout(400)
      await p.wait_for_timeout(1200)
      if k==0:await p.screenshot(path=O+'hl3.png')
      print('  descanso',await p.evaluate("[...document.querySelectorAll('.hlC b')].map(b=>b.textContent).join(' | ')+' :: '+(document.querySelector('.hlR h2')||{}).textContent"))
      await p.evaluate("()=>{var b=document.querySelector('.hlC');b&&b.click()}")
    print('fin',await p.evaluate("[N.S.hilo,N.S.beat,N.ALHILO.err,(document.querySelector('.hlR')||{}).innerText]"),er[:6]);await b.close()
asyncio.run(main())
