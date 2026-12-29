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
        await pg.evaluate("()=>{N.S.seen=N.S.seen||{};N.S.seen.cine=1;N.S.seen.tut=1;N.S.st.runs=30;N.S.newsSeen=N.NOV}")
        await pg.tap('#bt');await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{N.startRun({stage:0,hero:'nova',risk:1,players:1,pacts:[]});N.UI.show('game')}")
        await pg.wait_for_timeout(6000);await foto()
        await pg.evaluate('()=>{N.LOTERIA?N.LOTERIA.offer():N.LOT.offer()}');await pg.wait_for_timeout(2600);await foto();print(await pg.evaluate('()=>__e'))
        im=Image.new('RGB',(len(F)*444,797))
        for i,f in enumerate(F): im.paste(f,(i*444,0))
        im.save(sys.argv[2]);await b.close()
asyncio.run(main())
