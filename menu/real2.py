# persona nueva: portada → JUGAR → pierde → resultados → menú → pestañas, con toques reales. real2.py URL out
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--disable-blink-features=AutomationControlled']);c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=1,has_touch=True,is_mobile=True)
        await c.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>false});window.__e=[];addEventListener('error',e=>__e.push(e.message+' '+e.lineno));addEventListener('unhandledrejection',e=>__e.push('P '+e.reason));var w=console.warn;console.warn=function(){__e.push('W '+[].join.call(arguments,' ').slice(0,160));w.apply(console,arguments)}")
        pg=await c.new_page();F=[]
        async def foto(t=''): F.append(Image.open(io.BytesIO(await pg.screenshot())));print(len(F),t,await pg.evaluate("()=>[N.scr,(document.getElementById('ov')||{innerText:''}).innerText.replace(/\\n+/g,' | ').slice(0,200)]"))
        async def toca(sel=None,txt=None):
            r=await pg.evaluate("([s,t])=>{var L=[].slice.call(document.querySelectorAll(s||'button')).filter(b=>b.offsetParent&&(!t||b.innerText.trim().toLowerCase().indexOf(t.toLowerCase())===0));if(!L.length)return null;var b=L[0];b.scrollIntoView({block:'center'});var q=b.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2,b.innerText.slice(0,30)]}",[sel,txt])
            if r: await pg.touchscreen.tap(r[0],r[1])
            print('  toca',sel,txt,'->',r);return r
        await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3500);await pg.tap('#bt');await pg.wait_for_timeout(1500);await toca('.cx');await pg.wait_for_timeout(1500);await toca('.iniJ');await pg.wait_for_timeout(9000);await foto('partida')
        await pg.evaluate("()=>{var R=N.R;R.t=95;R.kills=140;R.P.hp=1;R.P.inv=0;R.guia=0;N.hurt?N.hurt(R.P,50):0;R.P.hp=0}");await pg.wait_for_timeout(1200);await foto('muere')
        await pg.evaluate("()=>{if(N.R&&!N.R.over){N.R.over=true;N.results(false)}}")
        for k in range(4): await pg.wait_for_timeout(1500);await foto('res')
        print(await pg.evaluate("()=>[].map.call(document.querySelectorAll('#ov button'),b=>b.innerText.trim()).filter(Boolean)"))
        r=await toca('#ov button','Menú') or await toca('#ov button','Al menú') or await toca('#ov button','Volver')
        for k in range(4): await pg.wait_for_timeout(1700);await foto('menu')
        n=await pg.evaluate("()=>document.querySelectorAll('#pie .tabp').length")
        for i in range(n):
            q=await pg.evaluate("(i)=>{var b=document.querySelectorAll('#pie .tabp')[i],r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,b.innerText]}",i);await pg.touchscreen.tap(q[0],q[1]);await pg.wait_for_timeout(1500);await foto('pie '+q[2])
        print(await pg.evaluate("()=>[__e,N.FALLAS]"))
        W=8;n=len(F);im=Image.new('RGB',(W*334,((n+W-1)//W)*608))
        for i,f in enumerate(F): im.paste(f.resize((330,598),1),((i%W)*334,(i//W)*608))
        im.save(sys.argv[2]);await b.close()
asyncio.run(main())
