# retrata todas las pantallas del menú como en el iPhone de Samuel
import asyncio,sys,json
from playwright.async_api import async_playwright
U=sys.argv[1];OUT=sys.argv[2];W=int(sys.argv[3]) if len(sys.argv)>3 else 440;H=int(sys.argv[4]) if len(sys.argv)>4 else 797;SOLO=sys.argv[5].split(',') if len(sys.argv)>5 and sys.argv[5] else None;DPR=float(sys.argv[6]) if len(sys.argv)>6 else 2
PREP="""()=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.chips=48250;N.busy=0;try{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1})}catch(e){}return Object.keys(N.UI.SCR)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=DPR,is_mobile=W<900,has_touch=W<900);pg=await ctx.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
        await pg.goto(U);await pg.wait_for_timeout(1600)
        await pg.screenshot(path=OUT+'/00_portada.png')
        await pg.click('#bt');await pg.wait_for_timeout(1200)
        L=await pg.evaluate(PREP);print(L)
        for s in L:
            if s in('game','splash','boot'):continue
            if SOLO and s not in SOLO:continue
            try:
                await pg.evaluate("s=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go(s)}",s);await pg.wait_for_timeout(900)
                await pg.screenshot(path=OUT+'/%s.png'%s)
                h=await pg.evaluate("()=>{var u=document.querySelector('#ui'),m=u,k=0;u.querySelectorAll('*').forEach(e=>{if(e.scrollHeight>e.clientHeight+40&&/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>k){k=e.scrollHeight;m=e}});return [u.scrollHeight,u.clientHeight,m.className||m.id,k]}");print(s,h)
            except Exception as x:print(s,'FALLA',str(x)[:160])
        print('errores',er);await b.close()
asyncio.run(main())
