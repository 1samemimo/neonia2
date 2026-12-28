import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
INI="""()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=30;N.S.cta={nv:19};N.S.owned.volt=1;N.S.chips=4200;N.GACHA.S().f=20;N.go('menu')}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate(INI);await p.wait_for_timeout(1500);await p.mouse.click(196,400);await p.wait_for_timeout(1500);await p.evaluate("N.go('gacha')");await p.wait_for_timeout(1700)
    n=[0]
    async def f(w=0):
      if w:await p.wait_for_timeout(w)
      await p.screenshot(path=f'{OUT}_{n[0]}.png');n[0]+=1
    await f();await p.evaluate("document.querySelector('#ui').scrollTop=9999");await f(400)
    await p.evaluate("""()=>{var D=N.CAPS.da,L=[{k:'chips',v:120,r:'c'},{k:'skin',pick:['nova',N.X.trajeDe('nova')],r:'e'},{k:'remate',id:'monedas',r:'e'},{k:'comp',id:'alebrije',r:'l'},{k:'marco',id:'talavera',r:'r'},{k:'comp',id:'cocuyo',r:'r'},{k:'comp',id:'cocuyo',r:'r'},{k:'gold',id:N.LOT.CARDS[3].id,r:'e'},{k:'hero',id:'turbo',r:'l'},{k:'estr',v:2,r:'c'}].map(p=>{var o=D(p);return{r:p.r,t:o.t,s:o.s,nv:o.nv,lv:o.lv,p:p}});N.CAPS.abre(L,N.CAPS.maquinas()[1],function(){window.__fin=1})}""")
    await p.wait_for_timeout(700);await p.mouse.click(196,300)
    async def ver(i):
      for _ in range(80):
        t=await p.evaluate("(document.querySelector('.gcTo')||{}).textContent||''")
        if t.startswith(f'{i} de'):break
        await p.wait_for_timeout(60)
        if t and 'seguir' in t and int(t.split()[0])<i:
          await p.wait_for_timeout(420);await p.mouse.click(196,300)
    for i in (2,3,4,8,9):
      await ver(i);await f(900)
    await p.wait_for_timeout(400);await p.mouse.click(196,300);await ver(10);await p.wait_for_timeout(500);await p.mouse.click(196,300);await f(1500)
    await p.evaluate("document.querySelectorAll('.gcZ .gcC')[0].click()");await f(500)
    await p.evaluate("()=>{document.querySelectorAll('.ctaW').forEach(e=>e.remove());N.CAPS.vitrina(null,'remate')}");await f(1700)
    print(await p.evaluate("[N.CAPS.err,N.CUENTA.err,N.COMPAS.err]"),er,n[0])
    await b.close()
asyncio.run(main())
