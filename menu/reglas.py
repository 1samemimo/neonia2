"""Las reglas del lugar en acción: reglas.py URL out.png zona[:regla],… [segundos] [WxH] [DPR]
Pone gente alrededor, prende la regla, coloca al héroe junto al objeto y captura a los N segundos. Informa errores y cuántos bugs cayeron por la regla."""
import asyncio,sys,io,json
from PIL import Image,ImageDraw,ImageFont
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];ZS=sys.argv[3].split(',');SEG=float(sys.argv[4]) if len(sys.argv)>4 else 4;W,H=[int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '440x797').split('x')];DS=float(sys.argv[6]) if len(sys.argv)>6 else 1.5
J=open('/home/claude/work/menu/reglas_ay.js').read()
async def main():
  F=[]
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for zz in ZS:
      z,_,k=zz.partition(':');ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True,device_scale_factor=DS);pg=await ctx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:260]))
      async def ruta(r):
        u=r.request.url
        if '/arte/' in u:
          import os
          f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
          return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
        return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
      await pg.route('**/*',ruta);await pg.goto(U);await pg.wait_for_timeout(1000);await pg.click('#bt');await pg.wait_for_timeout(700);await pg.add_script_tag(content=J)
      await pg.evaluate("(z)=>__va(z)",z)
      for _ in range(60):
        await pg.wait_for_timeout(250)
        if await pg.evaluate("()=>!!(N.R&&N.R.t>1.2&&N.scr==='game')"):break
      g=k or '';kk=g.rstrip('0123456789').split('_')[0]
      await pg.evaluate("([z,k])=>__reg(z,k)",[z,kk]);await pg.evaluate("(g)=>__guion(g||N.R.rg.k)",g);T=[]
      for q in range(2):
        await pg.evaluate("()=>{__pinta()}");await pg.wait_for_timeout(120)
      T.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
      r=await pg.evaluate("()=>__info()");print(z,json.dumps(r,ensure_ascii=False)[:420],er[:2]);F.append((z,r.get('k'),T));await ctx.close()
    await b.close()
  w,h=F[0][2][0].size;k=.62 if w>600 else 1;w2,h2=int(w*k),int(h*k);n=len(F);col=min(n,5);S=Image.new('RGB',(col*w2,((n+col-1)//col)*h2));d=ImageDraw.Draw(S);f=ImageFont.truetype('/home/claude/work/menu/titulo2.ttf',20)
  for i,(z,kk,T) in enumerate(F):
    S.paste(T[-1].resize((w2,h2),Image.LANCZOS),((i%col)*w2,(i//col)*h2));d.text(((i%col)*w2+8,(i//col)*h2+h2-28),f'{ZS[i]}',font=f,fill='#7ae8ff',stroke_width=3,stroke_fill='#07050e')
    for q,im in enumerate(T):im.save(f'/tmp/reg_{ZS[i].replace(chr(58),chr(95))}.png')
  S.save(OUT);print(S.size)
asyncio.run(main())
