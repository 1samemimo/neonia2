# pelea contra el jefe de una zona, capturas por fase: pelea.py URL out zona WxH DPR segundos
import asyncio,sys,io,json
from PIL import Image
from playwright.async_api import async_playwright
U,OUT,Z=sys.argv[1],sys.argv[2],int(sys.argv[3]);W,H=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '440x797').split('x')];DS=float(sys.argv[5]) if len(sys.argv)>5 else 1.5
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
    await pg.evaluate("(z)=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.levelUp=function(ch){N.applyChoice(ch[0])};N.UI.startCount({stage:z,hero:'nova',risk:4,players:1,pacts:[]});setInterval(function(){var R=N.R;if(R&&R.P){R.P.hp=R.P.max=9999;R.P.w.forEach(function(w){w.t=9e9});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click()}},120)}",Z)
    await pg.wait_for_timeout(8500)
    await pg.evaluate("()=>{var R=N.R;R.miniCalled=1;R.evAt=[];R.form={c:1,s:1,e0:1,e1:1,e2:1};R.t=(R.S.bossAt||600)-1.2}")
    F=[]
    async def foto():
        F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    for t in(1800,1500,1500,1500):await pg.wait_for_timeout(t);await foto()
    await pg.wait_for_timeout(3500)
    for hp in(.62,.3):
        await pg.evaluate("(h)=>{var e=N.R.boss;if(e)e.hp=e.max*h}",hp)
        import time;t0=time.time();Lz=[]
        for i in range(26):
            im=Image.open(io.BytesIO(await pg.screenshot())).convert('L').resize((44,80));px=list(im.getdata());Lz.append((round(time.time()-t0,1),round(sum(px)/len(px))));
            if sum(px)/len(px)>95:await foto()
            await pg.wait_for_timeout(60)
        print(hp,Lz)
    print(json.dumps(await pg.evaluate("()=>{var e=N.R.boss;return [e&&e.t,e&&e.ph,N.HOJAS&&N.HOJAS.err,N.HOJAS&&N.HOJAS.falla,N.HOJAS&&N.HOJAS.lista&&N.HOJAS.lista(e.t,3),N.BICHOS&&N.BICHOS.err,N.LW,N.LH]}")),er[:3])
    w=int(W*DS*.62);h=int(H*DS*.62);n=len(F);S=Image.new('RGB',(w*8,h*((n+7)//8)))
    for i,m in enumerate(F):S.paste(m.resize((w,h),Image.LANCZOS),(w*(i%8),h*(i//8)))
    S.save(OUT);F[5].save(OUT.replace('.png','_g.png'));await b.close()
asyncio.run(main())
