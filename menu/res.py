# pantalla de resultados completa: gana (con cofre y premios) y pierde
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2];W,H=[int(x) for x in sys.argv[3].split('x')];DS=float(sys.argv[4])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900;im=[]
    ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=DS);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    for q in ('gana','pierde'):
        await pg.goto(U);await pg.wait_for_timeout(1000);await pg.click('#bt');await pg.wait_for_timeout(1000)
        await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.startCount({stage:0,hero:'nova',risk:4,players:1,pacts:[]});0")
        await pg.wait_for_timeout(9000)
        await pg.evaluate("()=>{var R=N.R;R.P.lv=17;['llave','papas','rayo'].forEach(function(k,i){R.P.w.push({id:k,lv:4+i,cd:0,t:0})});R.dm=R.dm||{}}")
        await pg.evaluate("(function(){var R=N.R;R.won=%s;%sR.t=%d;R.kills=%d;R.chips=380;N.results(%s)})()"%(('true','',612,1240,'true') if q=='gana' else ('false','R.over=true;',312,540,'false')))
        for i in range(26):
            await pg.wait_for_timeout(500)
            r=await pg.evaluate("()=>{var c=document.querySelector('.chestov');if(c){var b=c.querySelector('button');if(b)b.click();return 1}return 0}")
            if i>12 and not r:break
        await pg.wait_for_timeout(1500)
        im.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        h=await pg.evaluate("()=>{var o=document.getElementById('ov'),L=[o].concat([].slice.call(o.querySelectorAll('*'))),k=null;L.forEach(e=>{if(!k&&e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY))k=e});if(!k)return 0;k.scrollTop=1e5;return [k.className,k.scrollHeight,k.clientHeight]}");print(q,h)
        await pg.wait_for_timeout(600);im.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    print(er[:5]);await b.close()
    S=Image.new('RGB',(sum(q.width+12 for q in im),max(q.height for q in im)),(60,60,70));x=0
    for q in im:S.paste(q,(x,0));x+=q.width+12
    S.save(OUT)
asyncio.run(main())
