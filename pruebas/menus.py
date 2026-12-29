# captura todas las pantallas del menú en un tamaño y las junta en hojas
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U,OUT=sys.argv[1],sys.argv[2];W,H=[int(x) for x in sys.argv[3].split('x')];SOLO=sys.argv[4].split(',') if len(sys.argv)>4 and sys.argv[4] else None
COLS=int(sys.argv[5]) if len(sys.argv)>5 else 4;PRE=sys.argv[6] if len(sys.argv)>6 else ''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900
    ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=1);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith('http://127.0.0.1') and not r.request.url.startswith('data:') and not r.request.url.startswith('blob:') else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(900)
    await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.chips=2480;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});0")
    if PRE:await pg.evaluate(PRE)
    L=SOLO or await pg.evaluate("Object.keys(N.UI.SCR).filter(k=>!/^(game|splash|boot)$/.test(k))")
    print(len(L),L)
    im=[]
    for s in L:
        try:
            await pg.evaluate("()=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go('%s')}"%s.split('|')[0]);await pg.wait_for_timeout(900)
            if '|' in s:await pg.evaluate(s.split('|',1)[1]);await pg.wait_for_timeout(500)
            im.append((s.split('|')[0],Image.open(io.BytesIO(await pg.screenshot())).convert('RGB')))
        except Exception as x:print('FALLA',s,str(x)[:150])
    await b.close();print(er)
    n=len(im);k=COLS;hoja=0
    rows=2 if W<900 else 3
    for i in range(0,n,k*rows):
        g=im[i:i+k*rows];S=Image.new('RGB',((W+8)*k,(H+22)*((len(g)+k-1)//k)),(60,60,70));d=ImageDraw.Draw(S)
        for j,(s,q) in enumerate(g):S.paste(q,((j%k)*(W+8),(j//k)*(H+22)+18));d.text(((j%k)*(W+8)+4,(j//k)*(H+22)+3),s,fill=(255,255,255))
        S.save(OUT.replace('.png','_%d.png'%hoja));hoja+=1
    print('hojas',hoja)
asyncio.run(main())
