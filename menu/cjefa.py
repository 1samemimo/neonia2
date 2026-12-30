# pelea con La Báscula Mayor: cjefa.py URL out
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:400]) if m.type=='warning' and ('central' in m.text or 'arena' in m.text or 'esc' in m.text) else None)
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{var z=N.CENTRAL.alta();N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    await pg.evaluate("()=>{setInterval(()=>{var R=N.R;var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();document.querySelectorAll('.newsov').forEach(e=>e.remove());R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9)},50);N.R.P.x=1280;N.R.P.y=1040;N.R.t=599.5;N.R.miniCalled=1;setInterval(()=>{if(N.R.mini&&!N.R.mini.dead){N.R.mini.dead=1;N.R.mini=null}},200)}");F=[]
    async def esp(js,mx=20000):
        for i in range(mx//100):
            if await pg.evaluate(js):return 1
            await pg.wait_for_timeout(100)
        print('no llegó',js[:80],await pg.evaluate("()=>N.R.boss?[N.R.boss.bid,N.R.boss.ph,N.R.boss.st,N.R.boss.hp/N.R.boss.max,N.CENTRAL.HJ.map(h=>h.k).join()]:null"));return 0
    async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').crop((0,60,660,1120)))
    await esp("()=>N.R.boss&&N.R.arena&&N.R.arena.esc");await pg.wait_for_timeout(5000);await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='losa'&&h.t>.8)");await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='aguja'&&h.t>h.W+.5)");await foto()
    await pg.evaluate("()=>{N.R.boss.hp=N.R.boss.max*.66}");await esp("()=>N.R.boss.ph===2&&!(N.R.boss.trans>0)");await esp("()=>N.R.E.filter(e=>e.t==='pesita'&&!e.dead).length>5");await pg.wait_for_timeout(600);await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='plato'&&h.t>.5)");await foto()
    await pg.evaluate("()=>{var Q=N.R.arena,i=0;N.R.E.forEach(e=>{if(!e.boss&&!e.dead){if(i>5)e.dead=1;else{e.x=Q.x+(i%2?-1:1)*Q.r*.5;e.y=Q.y;}i++}})}");await esp("()=>N.R.boss.tired>0");await pg.wait_for_timeout(300);await foto()
    await pg.evaluate("()=>{N.R.boss.tired=0;N.R.boss.hp=N.R.boss.max*.35}");await esp("()=>N.R.boss.ph===3&&!(N.R.boss.trans>0)");await pg.wait_for_timeout(2500);await foto()
    await esp("()=>N.CENTRAL.J.so");await foto()
    print(await pg.evaluate("()=>[N.CENTRAL.err,N.ESC.err||null,JSON.stringify(N.FALLAS).slice(0,300)]"),er[:4])
    await pg.evaluate("()=>{N.R.boss.hp=1;N.G.hitE(N.R.boss,99)}");await pg.wait_for_timeout(2500);print('vencida',await pg.evaluate("()=>[N.R.won,N.R.boss&&N.R.boss.dead]"),er[:3])
    w,h=F[0].size;o=Image.new('RGB',(w*4,h*2))
    for i,f in enumerate(F[:8]):o.paste(f,((i%4)*w,(i//4)*h))
    o.save(sys.argv[2]);await b.close()
asyncio.run(main())
