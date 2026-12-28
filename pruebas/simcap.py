import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':393,'height':740});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));await p.goto(sys.argv[1]);await p.wait_for_timeout(1500)
    print(await p.evaluate("""()=>{var out={};N.unlock=function(){};N.save=function(){};['barrio','dest','temp'].forEach(b=>{for(var ph of ['nuevo','lleno']){if(ph==='nuevo'){N.S=N.norm({});}var c={},k={},bad=0,und=0,mx=0,run=0,t0=performance.now();N.GACHA.S().p50=0;for(var i=0;i<4000;i++){N.GACHA.S().f=5;var q;try{q=N.GACHA.pull(b)}catch(e){bad++;out.err=String(e.stack).slice(0,300);continue}c[q.r]=(c[q.r]||0)+1;k[q.p.k]=(k[q.p.k]||0)+1;if(!q.t||/undefined|NaN/.test(q.t+q.s))und=q.t+'|'+q.s+'|'+JSON.stringify(q.p);run=q.r==='l'?0:run+1;mx=Math.max(mx,run);if(ph==='nuevo'&&i===199){out[b+'_200']={comp:Object.keys(N.COMPAS.S().lv).length,rem:Object.keys(N.COMPAS.S().rm).length,fo:Object.keys(N.CUENTA.S().fo).length,ma:Object.keys(N.CUENTA.S().ma).length,her:Object.keys(N.S.owned).length,sk:Object.keys(N.S.skins).length,st:N.GACHA.S().st}}}out[b+'_'+ph]=[c,k,bad,und,mx]}});return JSON.stringify(out,null,1)}"""),er)
    await b.close()
asyncio.run(main())
