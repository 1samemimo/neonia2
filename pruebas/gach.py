import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=30;N.S.beat={barrio:1,tianguis:1,azoteas:1,metro:1};N.S.chips=4200;N.GACHA.S().f=60;N.go('menu')}");await p.wait_for_timeout(1500);await p.mouse.click(196,400);await p.wait_for_timeout(1800)
    await p.screenshot(path=OUT+'_menu.png');h=await p.evaluate("document.querySelector('#ui').scrollHeight")
    await p.evaluate("document.querySelector('#ui').scrollTop=9999");await p.wait_for_timeout(500);await p.screenshot(path=OUT+'_menub.png')
    for s in ('gacha','perfil'):
      await p.evaluate("(s)=>N.go(s)",s);await p.wait_for_timeout(1800);await p.screenshot(path=f'{OUT}_{s}.png');await p.evaluate("document.querySelector('#ui').scrollTop=620");await p.wait_for_timeout(500);await p.screenshot(path=f'{OUT}_{s}2.png')
    print(h,er)
    await b.close()
asyncio.run(main())
