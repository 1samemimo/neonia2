import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=30;N.S.st.kills=8200;N.S.st.wins=9;N.S.st.bosses=12;N.S.st.time=14000;N.S.beat={barrio:1,tianguis:1,azoteas:1,metro:1};N.S.chips=4200;N.S.cta=null;N.COMPAS.da('alebrije');N.COMPAS.da('xolo',2);N.COMPAS.da('tlacuache');N.COMPAS.daRemate('petalos');N.CUENTA.daFondo('luna');N.CUENTA.daFondo('aurora');N.CUENTA.daMarco('nahual');N.CUENTA.S().bg='aurora';N.CUENTA.S().mk='nahual';N.go('menu')}");await p.wait_for_timeout(1500);await p.mouse.click(196,400);await p.wait_for_timeout(1800)
    n=[0]
    async def f(): 
      await p.screenshot(path=f'{OUT}_{n[0]}.png');n[0]+=1
    await f();await p.evaluate("N.go('perfil')");await p.wait_for_timeout(1700);await f()
    await p.evaluate("document.querySelector('.ctaEd').click()");await p.wait_for_timeout(500);await f()
    await p.evaluate("document.querySelectorAll('.ctaV .wt')[1].click()");await p.wait_for_timeout(500);await f()
    await p.evaluate("document.querySelectorAll('.ctaV .wt')[3].click()");await p.wait_for_timeout(500);await f()
    await p.evaluate("()=>{document.querySelector('.ctaEd').click();document.querySelector('#ui').scrollTop=430}");await p.wait_for_timeout(500);await f()
    await p.evaluate("N.CUENTA.crear('nuevo')");await p.wait_for_timeout(400);await p.evaluate("document.querySelector('.ctaIn').click()");await p.wait_for_timeout(300);await f()
    print(await p.evaluate("[N.CUENTA.err,N.COMPAS.err,JSON.stringify(N.CUENTA.nivel())]"),er)
    await b.close()
asyncio.run(main())
