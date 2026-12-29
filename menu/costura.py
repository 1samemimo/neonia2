import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U=sys.argv[1]
V={'base':"",'pix':"#neo#neo .nav,#neo#neo .jugar,#neo#neo .jugar::after{image-rendering:pixelated!important}",'fondo':"#neo#neo .nav:not(input){background:linear-gradient(var(--fc,#372c6e),var(--fc,#372c6e)) center/calc(100% - 8px) calc(100% - 8px) no-repeat!important}#neo#neo .nav.prim,#neo#neo #ui .jugar{--fc:#ee3dac}"}
async def main():
  async with async_playwright() as p:
    for eng in ('chromium','webkit'):
      try:b=await getattr(p,eng).launch()
      except Exception as x:print(eng,'no',str(x)[:80]);continue
      for dpr in (3,2.625):
        ctx=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=dpr,is_mobile=True,has_touch=True);pg=await ctx.new_page()
        await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
        await pg.goto(U);await pg.wait_for_timeout(1600);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.show('menu')");await pg.wait_for_timeout(900)
        for k,c in V.items():
            await pg.evaluate("c=>{var s=document.getElementById('tst9')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'tst9'}));s.textContent=c}",c);await pg.wait_for_timeout(300)
            r=await pg.evaluate("()=>{var a=document.querySelector('.hmb').getBoundingClientRect();return [a.x,a.y,a.width,a.height]}")
            im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');x,y,w,h=[v*dpr for v in r]
            # línea horizontal a la mitad alta del botón: cuenta saltos de color de 1 punto cerca de la orilla
            yy=int(y+h*.22);row=[im.getpixel((int(x)+i,yy)) for i in range(int(8*dpr),int(16*dpr))];xx=int(x+w*.12);col=[im.getpixel((int(x+w*.06),int(y)+i)) for i in range(int(7*dpr),int(16*dpr))]
            print(eng,dpr,k,'fila distintos',len(set(row)),'col distintos',len(set(col)),sorted(set(row))[:4])
            if eng=='webkit':im.crop((int(x)-6,int(y)-6,int(x+w)+6,int(y+h)+6)).save('cost_%s_%s_%s.png'%(eng,k,dpr))
        await ctx.close()
      await b.close()
asyncio.run(main())
