"""ficha de zona con su regla y tarjeta de novedades"""
import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
U=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=2,is_mobile=True,has_touch=True);pg=await c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
        await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{N.S.seen.tut=1;N.S.unlock=20;N.S.newsSeen=N.NEWS&&N.NEWS.ver;try{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1})}catch(e){}return 0}")
        print(await pg.evaluate("()=>Object.keys(N.SCR||N.UI.SCR||{}).join(',')"))
        F=[]
        await pg.evaluate("()=>{document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.busy=0;N.go('prep')}");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/iz0.png');F.append('/tmp/iz0.png')
        r=await pg.evaluate("()=>{var q=document.querySelector('.prgl');return q?q.textContent:null}");print('regla visible:',r)
        await pg.evaluate("()=>{N.S.newsSeen=0;N.go('alhilo')}") ;await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/iz1.png');F.append('/tmp/iz1.png')
        I=[Image.open(f).convert('RGB') for f in F];S=Image.new('RGB',(sum(i.width for i in I),I[0].height));x=0
        for i in I:S.paste(i,(x,0));x+=i.width
        S.save(sys.argv[2]);print(S.size,er);await b.close()
asyncio.run(main())
