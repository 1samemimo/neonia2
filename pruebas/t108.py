import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(900)
        print(await pg.evaluate("""(()=>{var T0=N.X.today,bad=0,bm=0;for(var i=0;i<400;i++){var d=new Date(2026,11,1);d.setDate(d.getDate()+i);var k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();N.X.today=()=>k;try{N.SHOP.deals()}catch(e){bad++}
          N.S.ms={d:'',list:[]};if(N.SHOP.missions().some(m=>!(m.t>0)))bm++}N.X.today=T0;return JSON.stringify({dias:400,tiendaTruena:bad,misionesMalas:bm})})()"""))
        await b.close()
asyncio.run(main())
