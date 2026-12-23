"""captura en partida: python3 -P /tmp/esbj.py URL W H out reto(15-17) ids n"""
import asyncio,sys
from playwright.async_api import async_playwright
U,W,H,O,SI,IDS,NN=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],int(sys.argv[5]),sys.argv[6].split(','),int(sys.argv[7])
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2 if W<900 else 1,has_touch=W<900,is_mobile=W<900);p=await c.new_page();er=[]
        p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append(m.text[:300]) if m.type in('warning','error') else None)
        await p.goto(U);await p.wait_for_timeout(1200)
        await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.seen.cj={badbuncio:1,mia:1,saul:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
        await p.wait_for_timeout(2600)
        await p.evaluate("(si)=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max=99999},120);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI)
        await p.wait_for_timeout(11000)
        print(await p.evaluate("({ok:N.ESB&&N.ESB.ok,g:Object.keys(N.PLAY||{}).slice(0,20).join()})"))
        await p.evaluate("""([ids,n])=>{const R=N.R;R.miniCalled=1;R.E.length=0;window.__mk=()=>{for(let i=0;i<n;i++){const id=ids[i%ids.length],a=i/n*6.283+.3,r=62+i%3*26;const e=N.G.spawn(id,R.P.x+Math.cos(a)*r*1.25,R.P.y+Math.sin(a)*r*.8);if(e){e.hp=e.max=99999;e.spd*=.3;e.mod=null;e.ver=0}}};__mk()}""",[IDS,NN])
        for k in range(3):
            await p.wait_for_timeout(1100);await p.screenshot(path=f'{O}_{k}.png')
        print(await p.evaluate("({err:N.ESB.err,n:N.R&&N.R.E.length})"),er[:4]);await b.close()
asyncio.run(main())
