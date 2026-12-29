"""Primeros pasos: juega como novato y captura cada paso"""
import asyncio,sys,io,os
from PIL import Image
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=1.5,is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);F=[]
        async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        await pg.goto(U);await pg.wait_for_timeout(2000);await pg.tap('#bt');await pg.wait_for_timeout(1500);await pg.touchscreen.tap(220,300);await pg.wait_for_timeout(1300)
        await pg.evaluate("()=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>/^JUGAR/.test(b.innerText.trim()))[0];if(b)b.click()}");await pg.wait_for_timeout(1500)
        for k in range(14):
            if not await pg.evaluate("()=>{var b=[].slice.call(document.querySelectorAll('button')).filter(b=>/^Saltar/.test(b.innerText.trim()))[0];if(b){b.click();return 1}return 0}"):break
            
            await pg.wait_for_timeout(700)
        ult=None;I="()=>({p:N.PRIMEROS.p,err:N.PRIMEROS.err,t:N.R&&+N.R.t.toFixed(1),tx:(document.querySelector('.ppa')||{}).innerText,k:N.R&&N.R.kills,lv:N.R&&N.R.P.lv,rg:N.R&&N.R.rg&&N.R.rg.k})"
        for k in range(70):
            q=await pg.evaluate(I)
            if q['p']!=ult or q['tx'] and k%9==0:print(q);await foto() if len(F)<12 else None
            ult=q['p']
            if q['p']==0 and k>4:await pg.evaluate("()=>{N.move=function(){return{x:.8,y:.3}}}")
            if q['p']==1:await pg.evaluate("()=>{N.move=function(){return{x:0,y:0}}}")
            if q['p']==2:await pg.evaluate("()=>{var R=N.R,b=null,d=1e9;R.G.forEach(g=>{var z=Math.hypot(g.x-R.P.x,g.y-R.P.y);if(z<d){d=z;b=g}});N.move=function(){if(!b||b.x==null)return{x:0,y:0};var l=Math.hypot(b.x-R.P.x,b.y-R.P.y)||1;return{x:(b.x-R.P.x)/l*.8,y:(b.y-R.P.y)/l*.8}}}")
            if q['p']==3 and q['tx'] and k%5==4:await pg.evaluate("()=>N.special()")
            await pg.evaluate("()=>{var b=document.querySelector('#ov .lvl .card');if(b)b.click()}")
            if q['p']<0 and k>20:break
            await pg.wait_for_timeout(600)
        print(er);await foto();w,h=F[0].size;w2,h2=int(w*.6),int(h*.6);S=Image.new('RGB',(w2*6,h2*((len(F)+5)//6)))
        for i,f in enumerate(F):S.paste(f.resize((w2,h2),Image.LANCZOS),((i%6)*w2,(i//6)*h2))
        S.save(OUT);print(S.size);await b.close()
asyncio.run(main())
