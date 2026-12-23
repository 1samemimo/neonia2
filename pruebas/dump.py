import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(800)
        d=await pg.evaluate("""JSON.stringify({W:Object.keys(N.WEAP).map(k=>[k,N.WEAP[k].n,N.WEAP[k].k,N.WEAP[k].d]),E:N.EVO,P:Object.keys(N.PASS).map(k=>[k,N.PASS[k].n,N.PASS[k].d]),H:N.HEROES.map(h=>[h.id,h.n,h.w,h.price])})""")
        open('dump.json','w').write(d);await b.close()
asyncio.run(main())
