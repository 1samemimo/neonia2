# captura una zona con su gente en pantalla: horda.py URL out zona minuto WxH DPR
import asyncio,sys,io
from playwright.async_api import async_playwright
U,OUT,Z,M=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4]);W,H=[int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '440x797').split('x')];DS=float(sys.argv[6]) if len(sys.argv)>6 else 2
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900;ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=DS);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    async def ruta(r):
        u=r.request.url
        if '/arte/' in u:
            f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
            try:return await r.fulfill(path=f)
            except Exception:return await r.abort()
        if u.startswith(('http://127.0.0.1','data:','blob:')):return await r.continue_()
        return await r.abort()
    await pg.route('**/*',ruta)
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(900)
    await pg.evaluate("(z)=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.startCount({stage:z,hero:'nova',risk:4,players:1,pacts:[]})}",Z)
    await pg.wait_for_timeout(8500)
    await pg.evaluate("(t)=>{window.TIPOS=t}",sys.argv[7].split(',') if len(sys.argv)>7 else None)
    await pg.evaluate("(m)=>{var R=N.R;R.P.max=R.P.hp=99999;R.t=m*60;R.miniCalled=R.bossCalled=1;R.evAt=[];if(R.lot){R.lot.n=99;R.lot.pend=0}R.form={c:1,s:1,e0:1,e1:1,e2:1};R.P.w.forEach(w=>w.t=9e9);for(var i=0;i<6;i++){(window.TIPOS||N.G.pool()).forEach(function(t){N.G.spawn(t)})};window.__pon=function(){R.E.forEach(function(e,i){var a=i*2.399,d=70+i*5.2;e.x=R.P.x+Math.cos(a)*d;e.y=R.P.y+Math.sin(a)*d*.9})};__pon()}",M)
    await pg.wait_for_timeout(int(sys.argv[8]) if len(sys.argv)>8 else 700)
    print(await pg.evaluate("()=>[N.LW,N.LH,N.R.E.length,N.R.E.map(e=>e.t).join(' ').slice(0,300)]"),er[:3])
    im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');im.save(OUT);await b.close()
from PIL import Image
asyncio.run(main())
