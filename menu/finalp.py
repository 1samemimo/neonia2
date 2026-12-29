import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--disable-blink-features=AutomationControlled']);c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=1,has_touch=True,is_mobile=True)
        await c.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>false});window.__e=[];addEventListener('error',e=>__e.push(e.message));var w=console.warn;console.warn=function(){__e.push('W '+[].join.call(arguments,' ').slice(0,160));w.apply(console,arguments)}")
        pg=await c.new_page();F=[]
        async def foto(): F.append(Image.open(io.BytesIO(await pg.screenshot())))
        await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3000)
        await pg.evaluate("()=>{N.S.seen=N.S.seen||{};N.S.seen.cine=1;N.S.seen.tut=1;N.S.st.runs=30}")
        await pg.tap('#bt');await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{N.startRun({stage:14,hero:'nova',risk:1,players:1,pacts:[]});N.UI.show('game')}")
        await pg.wait_for_timeout(6000);await foto()
        await pg.evaluate("()=>{var R=N.R;R.won=true;R.kills=900;R.t=605;N.results(true);N.results(true)}");await pg.wait_for_timeout(2500);await foto()
        print('peli',await pg.evaluate("()=>!!document.querySelector('.cine')+' res '+!!document.querySelector('#ov .res')"))
        x=await pg.query_selector('.cx')
        if x: await x.tap()
        for k in range(3): await pg.wait_for_timeout(1700);await foto()
        print('res',await pg.evaluate("()=>[document.querySelectorAll('#ov .res').length,(document.querySelector('#ov .res')||{innerText:''}).innerText.replace(/\\n/g,' | ').slice(0,500),__e]"))
        im=Image.new('RGB',(len(F)*444,797))
        for i,f in enumerate(F): im.paste(f,(i*444,0))
        im.save(sys.argv[2]);await b.close()
asyncio.run(main())
