# los cinco bugs de La Central en acción: cbugs.py URL out
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='warning' and 'central' in m.text else None)
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{var z=N.CENTRAL.alta();N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    await pg.evaluate("()=>{window.__q=0;setInterval(()=>{var R=N.R;var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();document.querySelectorAll('.newsov').forEach(e=>e.remove());R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9);R.t=95+(R.t%20)},50);N.CENTRAL.B.vP=1}");F=[]
    async def pon(L):await pg.evaluate("(L)=>{var R=N.R;R.P.x=1280;R.P.y=1040;R.E.forEach(e=>{e.dead=1});R.E.length=0;window.__L=L.map(q=>{var e=N.G.spawn(q[0],1280+q[1],1040+q[2],{force:1});e.hp=e.max=4000;return e})}",L)
    async def esp(js,mx=9000):
        for i in range(mx//120):
            if await pg.evaluate(js):return 1
            await pg.wait_for_timeout(120)
        print('no llegó',js[:70]);return 0
    async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').crop((0,140,660,1000)))
    await pg.evaluate("()=>{setInterval(()=>{N.R.E.forEach(e=>{if(!(window.__L||[]).includes(e))e.dead=1})},30)}")
    print(await pg.evaluate("()=>[N.R.P.h,N.LW,N.LH]"))
    H=[['huacalito',-90,-150],['huacalito',-70,-140],['huacalito',-110,-136],['huacalito',90,-150],['huacalito',110,-140],['huacalito',100,-156]]
    await pon(H);await esp("()=>N.R.E.some(e=>e._hs&&e._hs._hs&&e._hs._hs._su>=1)");await foto()
    await esp("()=>N.R.E.some(e=>e.st==='ata'&&e.vj<.5)");await foto();await esp("()=>N.R.E.some(e=>e._cae&&e._cae.t>.12)");await foto();await esp("()=>N.R.E.some(e=>e._mar&&e.stun>0)");await foto()
    await pg.evaluate("()=>{__L=[];N.CENTRAL.B.pe={t:9,n:7,a:null,g:3.6,xp:0,s:0};N.R.xpTot=0}");await pg.wait_for_timeout(300);await foto();print(await pg.evaluate("()=>N.CENTRAL.B.pe"))
    await pon([['griton',-40,-90],['huacalito',-90,-60],['costalon',-90,-120],['romana',60,-60],['huacalito',0,-140]]);await pg.evaluate("()=>{__L[0].vj=.1}");await esp("()=>N.R.E.some(e=>e._pri>N.R.t)");await foto();await pg.wait_for_timeout(400);await foto()
    await pon([['costalon',-150,-90]]);await pg.evaluate("()=>{__L[0].vj=.1}");await esp("()=>N.R.E.some(e=>e.st==='go'&&e.vj<.8)");await foto()
    print(await pg.evaluate("()=>[N.CENTRAL.err,JSON.stringify(N.FALLAS).slice(0,400)]"),er[:4])
    w,h=F[0].size;o=Image.new('RGB',(w*4,h*2))
    for i,f in enumerate(F[:8]):o.paste(f,((i%4)*w,(i//4)*h))
    o.save(sys.argv[2]);await b.close()
asyncio.run(main())
