# captura la escena de entrada de un jefe: escena.py URL out nombre(jefe_virus) [WxH DPR] [n cuadros] [cada ms]
import asyncio,sys,io,json
from PIL import Image
from playwright.async_api import async_playwright
U,OUT,NO=sys.argv[1],sys.argv[2],sys.argv[3];W,H=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '440x797').split('x')];DS=float(sys.argv[5]) if len(sys.argv)>5 else 1;NC=int(sys.argv[6]) if len(sys.argv)>6 else 16;CA=int(sys.argv[7]) if len(sys.argv)>7 else 700
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();mob=W<900;ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,device_scale_factor=DS);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    async def ruta(r):
        u=r.request.url
        if '/arte/' in u:
            try:return await r.fulfill(path='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0])
            except Exception:return await r.abort()
        if u.startswith(('http://127.0.0.1','data:','blob:')):return await r.continue_()
        return await r.abort()
    await pg.route('**/*',ruta)
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(900)
    await pg.evaluate("()=>{window.__CINEJ=1;N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;document.querySelectorAll('.newsov').forEach(e=>e.remove())}")
    F=[]
    for no in NO.split(','):
        await pg.evaluate("(n)=>{var i=n.replace(\"jefe_\",\"\");if(N.HOJAS&&N.HOJAS.D(i,1))N.HOJAS.fase(i,1)}",no);await pg.wait_for_timeout(2500);await pg.evaluate("(n)=>{window.__fin=0;N.CINEJ.abre(n,function(){window.__fin=1})}",no)
        for i in range(120):
            await pg.wait_for_timeout(100)
            if await pg.evaluate("()=>N.CINE.activa&&N.CINE.activa()"):break
        L=[]
        for i in range(NC):
            await pg.wait_for_timeout(CA);L.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
            if await pg.evaluate("window.__fin"):break
        F.append(L);print(no,len(L),await pg.evaluate("()=>[N.CINEJ.err,window.__fin]"))
        await pg.evaluate("()=>{var c=document.querySelector('.cine .sk,.cine .salta,.gcine .sk');if(c)c.click();N.CINE.cierra&&N.CINE.cierra()}");await pg.wait_for_timeout(600)
    w,h=F[0][0].size;k=min(1,300/w);w2,h2=int(w*k),int(h*k);n=max(len(l) for l in F);S=Image.new('RGB',(w2*min(n,8),h2*sum((len(l)+7)//8 for l in F)));y=0
    for L in F:
        for i,m in enumerate(L):S.paste(m.resize((w2,h2),Image.LANCZOS),(w2*(i%8),y+h2*(i//8)))
        y+=h2*((len(L)+7)//8)
    S.save(OUT);print(S.size,er[:3]);await b.close()
asyncio.run(main())
