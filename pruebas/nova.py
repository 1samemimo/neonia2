import asyncio,sys
from playwright.async_api import async_playwright
H=sys.argv[1]
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1200,'height':760});await p.goto('file://'+H);await p.wait_for_timeout(1500)
        await p.evaluate("""()=>{var c=document.createElement('canvas');c.width=1200;c.height=760;c.style='position:fixed;inset:0;z-index:99999;background:#3a3550';document.body.appendChild(c);var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#3a3550';g.fillRect(0,0,1200,760);N.SPR_BIG=1;for(var i=0;i<6;i++){var s=N.heroF('nova','run',i);g.drawImage(s,10+i*195,0,s.width*2.7|0,s.height*2.7|0)}var q=N.heroF('nova','idle',0);g.drawImage(q,10,210,q.width*7,q.height*7);N.SPR_BIG=0;document.title=q.width+'x'+q.height;var P=N.STORY;g.fillStyle='#fff'}""")
        print(await p.title());await p.screenshot(path='/tmp/nova.png');await b.close()
asyncio.run(m())
