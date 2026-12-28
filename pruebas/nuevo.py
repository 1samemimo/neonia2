"""la primera vez de alguien, tal cual: abre, toca lo que resalta, juega y pierde. fotos cada paso. python3 -P nuevo.py URL outdir"""
import asyncio,sys,os
from playwright.async_api import async_playwright
U,O=sys.argv[1],sys.argv[2];os.makedirs(O,exist_ok=True)
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script('window.__INI=1');p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));n=[0];log=[]
    async def foto(t):
        n[0]+=1;await p.screenshot(path=f'{O}/{n[0]:02d}_{t}.png');log.append(t)
    await p.goto(U);await p.wait_for_timeout(2500);await foto('titulo')
    await p.tap('#bt');await p.wait_for_timeout(2500);await foto('tras_titulo')
    for k in range(14):
        s=await p.evaluate("""()=>{var v=e=>{var r=e.getBoundingClientRect();return r.width>30&&r.height>20&&r.top>=0&&r.bottom<=innerHeight+4&&getComputedStyle(e).visibility!=='hidden'&&!e.disabled};var B=[...document.querySelectorAll('button')].filter(v);return{scr:N.scr,run:!!(N.R&&!N.R.over),t:N.R&&+N.R.t.toFixed(1),paus:N.R&&!!N.R.paused,b:B.map(x=>x.textContent.trim().slice(0,28)).slice(0,14)}}""")
        print(k,s,flush=True)
        if s['run'] and not s['paus'] and s['t']>1:break
        if s['scr']=='title':
            await p.evaluate("()=>{var j=document.querySelector('.iniJ')||document.querySelector('.title');if(j)j.click()}");await p.wait_for_timeout(2600);await foto('tap');continue
        await p.evaluate("""()=>{var v=e=>{var r=e.getBoundingClientRect();return r.width>30&&r.height>20&&r.top>=0&&r.bottom<=innerHeight+4&&!e.disabled};var B=[...document.querySelectorAll('button')].filter(v),q=B.find(x=>/jugar|empezar|siguiente|listo|entendido|seguir|¡va|saltar/i.test(x.textContent))||B.find(x=>/prim/.test(x.className))||B[0];if(q)q.click()}""");await p.wait_for_timeout(2600);await foto('paso%d'%k)
    # juega con un robot sencillo: huye del más cercano y elige lo primero
    await p.evaluate("""()=>{var ks={};window.__lv=0;setInterval(()=>{var R=N.R;if(!R||R.over)return;var P=R.P,fx=0,fy=0;R.E.forEach(e=>{if(e.dead)return;var a=P.x-e.x,b=P.y-e.y,d=Math.hypot(a,b)||1;if(d<150){fx+=a/d/d;fy+=b/d/d}});R.G.forEach(g=>{var a=g.x-P.x,b=g.y-P.y,d=Math.hypot(a,b)||1;if(d<120){fx+=a/d/d*.5;fy+=b/d/d*.5}});var l=Math.hypot(fx,fy);if(l>0){fx/=l;fy/=l;var s=5.2,nx=P.x+fx*s,ny=P.y+fy*s;if(!R.paused&&!R.choosing&&(!R.map||R.map.free(nx,ny))){P.x=nx;P.y=ny;P.mx=fx;P.my=fy}}},60)}""")
    for i in range(26):
        await p.wait_for_timeout(6000);s=await p.evaluate("()=>{var o=document.querySelector('#ov');return{scr:N.scr,t:N.R&&+N.R.t.toFixed(0),lv:N.R&&N.R.P.lv,hp:N.R&&Math.round(N.R.P.hp),over:N.R&&N.R.over,ov:o?o.innerText.replace(/\\s+/g,' ').slice(0,160):''}}")
        await foto('juego%d'%i);print(i,s,flush=True)
        if s['ov']:await p.evaluate("()=>{var o=document.querySelector('#ov'),b=[...o.querySelectorAll('button')].filter(x=>!x.disabled&&x.offsetParent);if(b[0]&&!(N.R&&N.R.over))b[0].click()}")
        if s['over']:
            await p.wait_for_timeout(4000);await foto('final1');await p.wait_for_timeout(3000);await foto('final2');break
        if i==16:await p.evaluate("N.R&&(N.R.P.hp=1)")
    print('err',er[:5]);await b.close()
asyncio.run(main())
