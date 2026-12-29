# como una persona de verdad: sin la marca de robot, con toques reales. real.py URL out.png [seg]
import asyncio,sys,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--disable-blink-features=AutomationControlled','--autoplay-policy=no-user-gesture-required']);c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=1,has_touch=True,is_mobile=True)
        await c.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>false});window.__e=[];addEventListener('error',e=>__e.push(e.message+' '+(e.filename||'').slice(-20)+':'+e.lineno));addEventListener('unhandledrejection',e=>__e.push('P '+e.reason));var w=console.warn;console.warn=function(){__e.push('W '+[].join.call(arguments,' ').slice(0,160));w.apply(console,arguments)}")
        pg=await c.new_page();F=[]
        async def foto(): F.append(Image.open(io.BytesIO(await pg.screenshot())))
        await pg.goto(sys.argv[1]);await pg.wait_for_timeout(3500);await foto();await pg.tap('#bt');seg=int(sys.argv[3]) if len(sys.argv)>3 else 60
        await pg.wait_for_timeout(1800);await foto()
        x=await pg.query_selector('.cx')
        if x: await x.tap();await pg.wait_for_timeout(1600);await foto();print('pelicula saltada')
        r=await pg.evaluate("()=>{var b=document.querySelector('.iniJ');if(!b)return null;var q=b.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]}");print('jugar',r)
        if r: await pg.touchscreen.tap(*r)
        for k in range(seg//4):
            await pg.wait_for_timeout(4000);await foto();print(k,await pg.evaluate("()=>[N.scr,N.R&&+N.R.t.toFixed(1),N.R&&N.R.P.lv,document.body.className.slice(0,60),(document.getElementById('ov')||{innerText:''}).innerText.replace(/\\n/g,' | ').slice(0,120)]"))
            await pg.evaluate("()=>{var R=N.R;if(!R)return;N.move=function(){var b=null,d=1e9,P=R.P;R.G.forEach(g=>{var z=Math.hypot(g.x-P.x,g.y-P.y);if(z<d){d=z;b=g}});if(!b)return{x:0,y:0};var l=d||1;return{x:(b.x-P.x)/l,y:(b.y-P.y)/l}}}")
            q=await pg.evaluate("()=>{var b=document.querySelector('#ov .lvl .card,#ov .lvl button');if(!b)return null;var q=b.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]}")
            if q: await pg.touchscreen.tap(*q)
        print(await pg.evaluate("()=>[__e,N.FALLAS]"))
        n=len(F);W=6;im=Image.new('RGB',(W*294,((n+W-1)//W)*532))
        for i,f in enumerate(F): im.paste(f.resize((290,525)),((i%W)*294,(i//W)*532))
        im.save(sys.argv[2]);await b.close()
asyncio.run(main())
