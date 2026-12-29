import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':760});
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500)
    print(await pg.evaluate("""()=>{var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#1d1740;display:flex;flex-wrap:wrap;gap:8px;padding:10px;align-content:flex-start';document.body.appendChild(d);
     var L='lock,ticket,flask,nocure,bug,fire,gift,trail,xp,shield,revive,magnet,brain,gem,wind,crown,mute,moon,dagger,angry,disk,clock,coin,tag,paint,bolt,star,heart,skull,vs,chest,ok,trophy,chili,mail,mic,cloud,phone,globe,ring,compass,wrench,camera,clap,vol,rev,chat,pin,mano,foco,chancla,jabon,guante,arena,piedra,dado,masc,nota,dna,speed,target,sword,bomb,flag,play,tools,eye,key,book,music,cat,candle,bell,calendar,map,run,hand,pot,cup,taco,corn,pinata,wave,plug,train,ball,box,code,pad'.split(','),ok=[];
     L.forEach(k=>{try{var c=N.UI.pxe(k,4);var w=document.createElement('div');w.style.cssText='width:84px;height:74px;color:#fff;font:11px monospace;text-align:center';w.appendChild(c);w.appendChild(document.createElement('br'));w.append(k);d.appendChild(w);ok.push(k)}catch(e){}});return ok.join(',')}"""))
    await pg.screenshot(path='/home/claude/work/menu/pxe.png');await b.close()
asyncio.run(main())
