import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{var z=N.CENTRAL.alta();N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}");F=[]
    for t in(8200,1500,1200):
        await pg.wait_for_timeout(t);F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    await pg.evaluate("()=>{N.CENTRAL.B.pe={t:9,n:7,a:null,g:3.6,xp:0,s:0};N.R.xpTot=0}");await pg.wait_for_timeout(300);F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    print(er);w,h=F[0].size;o=Image.new('RGB',(w*4,h));[o.paste(f,(i*w,0)) for i,f in enumerate(F)];o.save(sys.argv[2]);await b.close()
asyncio.run(main())
