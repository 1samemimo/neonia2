# ventanas dentro de la partida: subir de nivel, pausa, resultados (ganar/perder), avisos y HUD
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2];W,H=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '440x797').split('x')];DS=float(sys.argv[4]) if len(sys.argv)>4 else 1.25;QUE=(sys.argv[5] if len(sys.argv)>5 else 'hud,nivel,pausa,gana,pierde').split(',')
P={'jefe':"(function(){var R=N.R;R.P.max=R.P.hp=9999;R.P.lv=14;R.t=598;})()",'premio':"(function(){var R=N.R;R.won=true;R.t=612;R.kills=1240;R.chips=380;N.results(true);setTimeout(function(){document.querySelectorAll('.tst').forEach(function(e){e.remove()});var b=document.querySelector('.chestov button,.cofre button');b&&b.click()},1800)})()",'hud':"0",'nivel':"(function(){var R=N.R;R.P.lv=4;N.levelUp(N.choices())})()",'cofre':"(function(){N.levelUp(N.choices(),true)})()",'pausa':"N.pause()",'gana':"(function(){var R=N.R;R.won=true;R.t=612;R.kills=1240;R.chips=380;N.results(true)})()",'pierde':"(function(){var R=N.R;R.over=true;R.t=312;R.kills=540;R.chips=120;N.results(false)})()"}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900;im=[]
    ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=DS);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    for q in QUE:
        await pg.goto(U);await pg.wait_for_timeout(1000);await pg.click('#bt');await pg.wait_for_timeout(1000)
        await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.startCount({stage:0,hero:'nova',risk:4,players:1,pacts:[]});0")
        await pg.wait_for_timeout(9000)
        await pg.evaluate("()=>{var R=N.R;R.kills=212;R.chips=64;R.P.hp=R.P.max*.7}")
        try:await pg.evaluate(P[q])
        except Exception as x:print(q,str(x)[:200])
        await pg.wait_for_timeout(9000 if q=='jefe' else 4600 if q=='premio' else 2600 if q in('gana','pierde') else 1300);im.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    print(er[:5]);await b.close()
    S=Image.new('RGB',(sum(q.width+12 for q in im),max(q.height for q in im)),(60,60,70));x=0
    for q in im:S.paste(q,(x,0));x+=q.width+12
    S.save(OUT)
asyncio.run(main())
