# pelea con El Diablero: cmini.py URL out
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:400]) if m.type=='warning' and 'central' in m.text else None)
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{var z=N.CENTRAL.alta();N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    await pg.evaluate("()=>{setInterval(()=>{var R=N.R;var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();document.querySelectorAll('.newsov').forEach(e=>e.remove());R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9);R.E.forEach(e=>{if(!e.mini)e.dead=1})},50);N.R.P.x=1280;N.R.P.y=1040;N.R.t=190;N.BOSS.spawn('diablero',1);Object.defineProperty(window,'__e',{get:()=>N.R.mini||window.__z||{},set:()=>{}});window.__z=N.R.mini;window.__h=[];setInterval(()=>{var k=__e.dm+'/'+__e.nc+(__e.tired>0?'/cansado':'')+(__e.trans>0?'/trans':'');if(!__h.length||__h[__h.length-1][0]!==k)__h.push([k,+N.R.t.toFixed(1)])},30)}");F=[]
    async def esp(js,mx=16000):
        for i in range(mx//100):
            if await pg.evaluate(js):return 1
            await pg.wait_for_timeout(100)
        print('no llegó',js[:80],await pg.evaluate("()=>[__e.dm,__e.nc,__e.st,__e.dash,__e.tired,__e.hp/__e.max,N.R.t]"));return 0
    async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').crop((0,60,660,1120)))
    await pg.wait_for_timeout(2600);await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='nara'&&h.t>.5&&!h.h)");await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='carr'&&h.t>h.d+.25)");await foto()
    await esp("()=>N.CENTRAL.HJ.some(h=>h.k==='raya'&&h.t>.5)");await foto()
    await pg.evaluate("()=>{__e.hp-=__e.max*.11}");await pg.wait_for_timeout(700);await foto()
    await pg.evaluate("()=>{__e.hp-=__e.max*.18}");await esp("()=>__e.dm==='loco'&&__e.dt<2.2");await foto()
    await esp("()=>__e.tired>0&&__e.tired<3.4");await foto()
    await esp("()=>__e.dm==='carga'&&__e.nc>0");await pg.wait_for_timeout(250);await foto()
    print(await pg.evaluate("()=>[N.CENTRAL.err,JSON.stringify(N.FALLAS).slice(0,300),__e.ph,__e.hp/__e.max]"),er[:4])
    print(await pg.evaluate("()=>JSON.stringify(__h)"));print(await pg.evaluate("()=>{var e=__e;return [e.x,e.y,e.hide,e.under,N.R.P.x,N.R.P.y,e._mi,N.bossSpr(e)&&N.bossSpr(e).width,['idle','run','tele','go','hit','tired'].map(s=>{var c=N.BICHOS.pose('diablero',s,2);return c?c.width:null})]}"))
    await pg.evaluate("()=>{N.G.hitE(__e,9e9)}");await pg.wait_for_timeout(1500);print('vencido',await pg.evaluate("()=>[__e.dead,N.R.mini]"),er[:3])
    w,h=F[0].size;o=Image.new('RGB',(w*4,h*2))
    for i,f in enumerate(F[:8]):o.paste(f,((i%4)*w,(i//4)*h))
    o.save(sys.argv[2]);await b.close()
asyncio.run(main())
