# captura cinta de presentación, cambio de fase y caída del jefe: impacto.py URL out zona [WxH DPR]
import asyncio,sys,io,json,base64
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
    await pg.evaluate("(z)=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.levelUp=function(ch){N.applyChoice(ch[0])};N.UI.startCount({stage:z,hero:'nova',risk:4,players:1,pacts:[]});window.__iv=setInterval(function(){var R=N.R;if(R&&R.P){R.P.hp=R.P.max=9999;R.P.w.forEach(function(w){w.t=9e9});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click()}},120);window.__F=[];var o=N.present,cap=0;window.__cap=function(n){cap=n};N.present=function(){var r=o.apply(this,arguments);if(cap>0){cap--;var c=document.createElement('canvas'),s=N.g.canvas;c.width=s.width/2|0;c.height=s.height/2|0;var g=c.getContext('2d');g.drawImage(s,0,0,c.width,c.height);__F.push(c.toDataURL('image/jpeg',.8))}return r}}",Z)
    await pg.wait_for_timeout(8500)
    await pg.evaluate("()=>{var R=N.R;R.miniCalled=1;R.evAt=[];R.form={c:1,s:1,e0:1,e1:1,e2:1};R.t=(R.S.bossAt||600)-1}")
    for i in range(60):
        await pg.wait_for_timeout(120)
        if await pg.evaluate("()=>!!(N.R.cine&&N.R.cine.k==='jefe'&&N.R.cine.t/N.R.cine.T>.35)"):break
    await pg.evaluate("__cap(1)");await pg.wait_for_timeout(500);await pg.evaluate("__cap(1)");await pg.wait_for_timeout(4500)
    await pg.evaluate("()=>{var e=N.R.boss;__cap(7);e.hp=e.max*.6}");await pg.wait_for_timeout(5200)
    await pg.evaluate("()=>{var e=N.R.boss;e.hp=e.max*.3}");await pg.wait_for_timeout(5200)
    await pg.evaluate("()=>{window.__L=[];var A=N.ANIMO,o=A.impacto;A.impacto=function(e,c){var a=[e&&e.bid,c,!!(e&&e._s),e&&e.dead,A.on,N.S.opts.flash,+(performance.now()/1000-A.ul).toFixed(2)];var r=o.apply(this,arguments);__L.push(a.concat(!!A.im,typeof A.fr));return r}}")
    print(await pg.evaluate("()=>[N.R.boss&&N.R.boss.hp,N.R.boss&&N.R.boss.ph,N.R.cine&&N.R.cine.k]"))
    
    for i in range(80):
        await pg.wait_for_timeout(200)
        if await pg.evaluate("()=>!N.R.cine"):break
    await pg.wait_for_timeout(900)
    print('inv',await pg.evaluate("()=>{var e=N.R.boss;return [e.hp,e.inv,e.ph,N.R.cine&&N.R.cine.k]}"))
    for i in range(6):
        await pg.evaluate("()=>{var e=N.R.boss;if(e&&!e.dead){__cap(9);N.G.hitE(e,e.hp+99999,0,0,'#fff')}}")
        await pg.wait_for_timeout(250)
        if await pg.evaluate("()=>!N.R.boss||N.R.boss.dead"):break
    await pg.wait_for_timeout(2500)
    F=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB') for u in await pg.evaluate("__F")]
    print(await pg.evaluate('__L'));print(len(F),json.dumps(await pg.evaluate("()=>[N.ANIMO&&N.ANIMO.err,N.HOJAS&&N.HOJAS.err,N.R&&N.R.won]")),er[:3])
    if F:
        w,h=F[0].size;S=Image.new('RGB',(w*8,h*((len(F)+7)//8)))
        for i,m in enumerate(F):S.paste(m.resize((w,h)),(w*(i%8),h*(i//8)))
        S.save(OUT);print(S.size)
    await b.close()
asyncio.run(main())
