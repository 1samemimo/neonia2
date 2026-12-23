import asyncio,io,sys
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,OUT=sys.argv[1:3];K=sys.argv[3].split(',') if len(sys.argv)>3 else None
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.goto('file://'+U);await pg.wait_for_timeout(700);await pg.click('#bt');await pg.wait_for_timeout(4500)
        await pg.evaluate("()=>{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1});N.S.seen.tut=1;N.S.chips=9000}")
        ks=K or await pg.evaluate("Object.keys(N.UI.SCR).filter(k=>!['boot','title','game'].includes(k))");print(ks)
        I=[]
        for k in ks:
            await pg.evaluate("k=>{document.getElementById('ov').innerHTML='';N.debug.show(k)}",k);await pg.wait_for_timeout(900);await pg.evaluate("document.querySelectorAll('#ov > *,.newsov').forEach(x=>x.remove())");await pg.wait_for_timeout(300);im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');ImageDraw.Draw(im).text((4,768),k,fill='#0f0');I.append(im)
        n=len(I);co=min(7,n);ro=(n+co-1)//co;o=Image.new('RGB',(390*co,780*ro));[o.paste(i,(390*(j%co),780*(j//co))) for j,i in enumerate(I)];o.save(OUT);print(o.size,er[:4]);await b.close()
asyncio.run(m())
