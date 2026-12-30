import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:2,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    print(await pg.evaluate("()=>{var R=N.R,m=R.map,z=m.tend[0];document.querySelectorAll('.newsov').forEach(e=>e.remove());R.t=62;R.P.x=z[0]+z[2]/2;R.P.y=z[1]+70;setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9)},50);N.REGLAS.abre('viento');var E=R.rg;window.E=E;E.x.f=0;E.x.t=99;E.x.T=1;return[m.tend.length,z,E.k]}"));F=[]
    await pg.wait_for_timeout(2300);print(await pg.evaluate("()=>{var R=N.R,z=R.map.tend[0];E.x.a=0;for(var i=0;i<14;i++){var e=N.G.spawn(['bitito','veloz','zumbi','antenita'][i%4],z[0]-10-i*13,z[1]+(i%3-1)*8,{force:1});if(e)e.spd=0}return[E.x.f,R.E.length]}"))
    for i in range(6):await pg.wait_for_timeout(650);F.append(Image.open(io.BytesIO(await pg.screenshot())));print(await pg.evaluate("()=>[E.x.f,+E.x.t.toFixed(1),E.L.length,N.REGLAS.err]"))
    w,h=F[0].size;o=Image.new('RGB',(w*3,560*2))
    for i,f in enumerate(F):o.paste(f.crop((0,240,w,800)),((i%3)*w,(i//3)*560))
    o.save(sys.argv[2]);print(er,await pg.evaluate("()=>[N.scr,N.R.t,N.R.paused,JSON.stringify(N.FALLAS).slice(0,500)]"));await b.close()
asyncio.run(main())
