import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:12,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    print(await pg.evaluate("()=>{var R=N.R;document.querySelectorAll('.newsov').forEach(e=>e.remove());R.t=62;setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9)},50);N.REGLAS.abre('cultivo');for(var i=0;i<10;i++)N.G.spawn(['probeta','bitito','nanobot'][i%3],R.P.x-90+i*18,R.P.y-90,{force:1});return 1}"));F=[]
    for i in range(6):await pg.wait_for_timeout(1900);F.append(Image.open(io.BytesIO(await pg.screenshot())));print(await pg.evaluate("()=>[N.R.rg.L.length,N.R.HZ&&N.R.HZ.map(h=>h.k).join(),N.REGLAS.err]"))
    w,h=F[0].size;o=Image.new('RGB',(w*3,560*2))
    for i,f in enumerate(F):o.paste(f.crop((0,240,w,800)),((i%3)*w,(i//3)*560))
    o.save(sys.argv[2]);print(er,await pg.evaluate("()=>[N.scr,N.R.t,N.R.paused,JSON.stringify(N.FALLAS).slice(0,500)]"));await b.close()
asyncio.run(main())
