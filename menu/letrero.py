import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1);pg=await c.new_page()
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    r=await pg.evaluate("""async()=>{var D=N.BOSS.D,o=[];for(var k in D)for(var t of ['¡'+D[k].n+' se enoja!']){document.querySelectorAll('.ban').forEach(e=>e.remove());N.banner(t,(D[k].line||[])[1]||'');await new Promise(r=>setTimeout(r,30));var e=document.querySelector('.ban');if(!e)continue;var q=e.getBoundingClientRect(),w=e.querySelector('b').getBoundingClientRect();if(w.left<q.left-1||w.right>q.right+1||q.right>440||q.left<0||e.querySelector('b').scrollWidth>e.querySelector('b').clientWidth+1)o.push([k,Math.round(w.left),Math.round(w.right),Math.round(q.left),Math.round(q.right)])}return o}""")
    print('se salen:',r);await pg.evaluate("()=>{document.querySelectorAll('.ban').forEach(e=>e.remove());}");L=[('¡La Tortilladora 3000 se enoja!','¡Voy tarde, voy tarde!'),('¡Remate!','En la bodega prendida todo cae al doble'),('¡Te encontraron!','Si te quedas quieto, te cazan'),('La Muerte','Cada bug que cae tiene 12 % de probabilidad de estallar y dañar alrededor.')]
    from PIL import Image;import io;o=Image.new('RGB',(880,440))
    for i,(t,d) in enumerate(L):
        await pg.evaluate('([t,d])=>{document.querySelectorAll(".ban").forEach(e=>e.remove());N.banner(t,d)}',[t,d]);await pg.wait_for_timeout(450);o.paste(Image.open(io.BytesIO(await pg.screenshot(clip={'x':0,'y':40,'width':440,'height':220}))),((i%2)*440,(i//2)*220))
    o.save(sys.argv[2]);await b.close()
asyncio.run(main())
