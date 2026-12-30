# los turnos de La Central en un teléfono: central.py URL out
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=1.5);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{var z=N.CENTRAL.alta();N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.busy=0;N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}");await pg.wait_for_timeout(8500)
    print(await pg.evaluate("()=>{setInterval(()=>{var R=N.R;var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav,#ov .card');if(c)c.click();R.P.hp=R.P.max;R.P.w.forEach(w=>w.t=9e9)},50);return[N.R.S.id,N.CENTRAL.err,N.R.t]}"));F=[]
    async def foto():F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    async def va(t,x,y,n=0):
        await pg.evaluate("([t,x,y,n])=>{var R=N.R;document.querySelectorAll('.newsov').forEach(e=>e.remove());R.t=t;R.P.x=x;R.P.y=y;for(var i=0;i<n;i++)N.G.spawn(['bitito','veloz','tanque'][i%3],x-120+i%8*34,y-80-(i>>3)*26,{force:1})}",[t,x,y,n])
    D=await pg.evaluate("()=>{var L=[];for(var n=0;n<5;n++)L.push(n);return N.CENTRAL.AN}")
    async def tr(n,p,x,y,k=0,ms=900):
        await va(45*n+p,x,y,k);await pg.wait_for_timeout(ms);await foto()
    A=await pg.evaluate("()=>N.CENTRAL.AN")
    act=await pg.evaluate("()=>{var o=[];for(var x of N.CENTRAL.AN){o.push(x)}return o}")
    await tr(4,1.2,250,440,10,1200)
    await tr(4,9,250,440,0,900)
    await tr(1,14,1100,1040,16,1200)
    await pg.evaluate("()=>{var R=N.R;R.t=45+16;R.P.x=1500;R.P.y=1000;window.__s=setInterval(()=>{R.P.my=0;R.P.mx=-1;if(!N.CENTRAL.S.sub)R.P.y=1000},16)}")
    v=[]
    for i in range(22):
        await pg.wait_for_timeout(250);q=await pg.evaluate("()=>[N.CENTRAL.S.sub&&N.CENTRAL.S.sub.t,Math.round(N.R.P.x),+N.R.t.toFixed(2)]");v.append(q)
        if q[0] and q[0]>.5 and len(F)<4 and q[0]>.5:await foto()
    print('subida',v);await pg.evaluate("()=>clearInterval(__s)")
    while len(F)<4 and q[0]>.5:await foto()
    nv=await pg.evaluate("()=>{var h=(x,y)=>N.MUROS.az(x,y);var n=2;return N.CENTRAL.NA[Math.floor(h(n*7+5*13+3,n*31+5+11)*6)]}");print('remate',nv[4])
    await tr(2,8,nv[0]+nv[2]/2,nv[1]+nv[3]/2+20,14,1200)
    await tr(3,3.2+4.6,1280,1000,16,300);await tr(3,3.2+4.9,1280,1000,8,500);await pg.wait_for_timeout(900);await foto()
    print(await pg.evaluate("()=>[N.CENTRAL.err,N.R.t,N.R.P.x,JSON.stringify(N.FALLAS).slice(0,300)]"),er)
    w,h=F[0].size;o=Image.new('RGB',(w*4,h*2))
    for i,f in enumerate(F[:8]):o.paste(f,((i%4)*w,(i//4)*h))
    o.save(sys.argv[2]);await b.close()
asyncio.run(main())
