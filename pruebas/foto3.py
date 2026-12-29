# una o varias pantallas a tamaño real de su teléfono (440×797 a 3x) o el que se pida; guarda PNG juntos a lo ancho
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2];L=sys.argv[3].split(';;') if ';;' in sys.argv[3] else sys.argv[3].split(';');W,H=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '440x797').split('x')];DS=float(sys.argv[5]) if len(sys.argv)>5 else 3;PRE=sys.argv[6] if len(sys.argv)>6 else 'N.S.st.runs=14'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900
    ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=DS);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:160]) if m.type in('warning','error') and 'net::' not in m.text and 'Failed' not in m.text else None)
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(1300)
    await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.chips=2480;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});"+PRE+";0")
    im=[]
    for s in L:
        a,_,js=s.partition('|')
        await pg.evaluate("()=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go('%s')}"%a);await pg.wait_for_timeout(3600 if a=="title" else 1700)
        await pg.evaluate("document.querySelectorAll('.newsov').forEach(e=>e.remove())")
        if js:print(await pg.evaluate(js));await pg.wait_for_timeout(700)
        im.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    print(er[:6], await pg.evaluate("[N.PORTADA&&N.PORTADA.err]"));await b.close()
    S=Image.new('RGB',(sum(q.width+12 for q in im),max(q.height for q in im)),(60,60,70));x=0
    for q in im:S.paste(q,(x,0));x+=q.width+12
    S.save(OUT)
asyncio.run(main())
