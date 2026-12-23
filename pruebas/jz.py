"""jefe de zona con hojas: entrada, ataques uno por uno, fases y derrota. python3 -P jz.py URL id si W H [falso]"""
import asyncio,sys,re
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,ID,SI,W,H=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]);FA=len(sys.argv)>6 and sys.argv[6]=='falso'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,has_touch=True,is_mobile=W<1000);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append(m.text[:200]) if m.type in('warning','error') and 'GL' not in m.text else None)
    if FA:
        async def r(route):
            u=route.request.url;m=re.search(r'arte/[a-z]+?([123])_(\w+)\.webp',u);st={'hunde':'siesta','sale':'entra'}.get(m[2],m[2])
            import os
            f=f'/home/claude/neonia/arte/saul{m[1]}_{st}.webp'
            if not os.path.exists(f):f=f'/home/claude/neonia/arte/saul{m[1]}_tired.webp'
            await route.fulfill(path=f,content_type='image/webp')
        await p.route(re.compile(f'arte/{ID}[123]_'),r)
    await p.goto(U);await p.wait_for_timeout(1200)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(1800);await p.evaluate("(si)=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P){R.P.hp=R.P.max=99999;R.P.w.forEach(w=>w.cd=9)}},120);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI)
    await p.wait_for_timeout(8000);await p.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-7}");ims=[]
    async def foto(n):
        f=f'/tmp/jz_{ID}.png';await p.screenshot(path=f);q=await p.evaluate("()=>{var e=N.R&&N.R.boss;return e?(e._s&&e._s._ak||'viejo')+' '+(e.st||'')+(e._za?' '+e._za.nm:''):'-'}");i=Image.open(f).convert('RGB');i=i.resize((int(i.width*300/i.width),int(i.height*300/i.width))) if W<H else i.resize((420,int(i.height*420/i.width)));ImageDraw.Draw(i).text((4,4),n+' '+q,fill=(255,230,90));ims.append(i)
    await p.wait_for_function("()=>N.R&&N.R.boss",timeout=60000)
    for i in range(6):await p.wait_for_timeout(500);await foto('entra')
    for ph in (1,2,3):
        if ph>1:
            await p.evaluate("(k)=>{var e=N.R.boss;if(e)e.hp=e.max*k}",[0,0,.6,.28][ph])
            for i in range(3):await p.wait_for_timeout(700);await foto('cambio')
            await p.wait_for_timeout(1500)
        L=await p.evaluate("(ph)=>{var d=N.BOSS.D[N.R.boss.bid].ph[ph-1];return d.map(s=>typeof s==='string'?s:(s.a||s.n))}",ph)
        for nm in dict.fromkeys(L):
            await p.evaluate("(nm)=>{var e=N.R.boss;e.tired=0;e.hide=0;e.act=null;e.q=[];e.st='';e.pt=9;e.heavyN=0;var d=N.BOSS.D[e.bid].ph[e.ph-1].find(s=>(typeof s==='string'?s:(s.a||s.n))===nm);N.BOSS.run(e,d,e.ph)}",nm)
            for w in (350,450,500):await p.wait_for_timeout(w);await foto(f'F{ph}')
            await p.wait_for_timeout(900)
    await p.evaluate("()=>{var e=N.R.boss;e.tired=2}");await p.wait_for_timeout(500);await foto('cansado')
    await p.evaluate("()=>{var e=N.R.boss;e.hide=0;N.G.hitE(e,e.hp+9e9,0,0)}")
    for i in range(6):await p.wait_for_timeout(380);await foto('cae')
    n=12 if W<H else 7;w,h=ims[0].size;o=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
    for i,m in enumerate(ims):o.paste(m,(w*(i%n),h*(i//n)))
    o.save(f'/tmp/jz_{ID}.png');print(ID,o.size,await p.evaluate("[N.R&&N.R.won,N.HOJAS.err,N.HOJAS_Z.err,N.J3_ERR||null]"),list(dict.fromkeys(er))[:6]);await b.close()
asyncio.run(main())
