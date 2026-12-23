import asyncio,base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(900)
        # call the internal head() via a fake team row: build rows by injecting fake NET peers is heavy; instead reimplement through exported helper
        d=await pg.evaluate("""(function(){var H=N.HEROES.map(function(h){return h.id}),k=4,S=24,c=document.createElement('canvas');c.width=H.length*(S+4)*k;c.height=(S+4)*k;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#120c2a';g.fillRect(0,0,c.width,c.height);
          H.forEach(function(id,i){var t=document.createElement('canvas');t.width=t.height=S;N.NET.X2.headTest(t,id,0);g.fillStyle='#2a2058';g.fillRect(i*(S+4)*k+2*k,2*k,S*k,S*k);g.drawImage(t,i*(S+4)*k+2*k,2*k,S*k,S*k)});return c.toDataURL()})()""")
        open('heads.png','wb').write(base64.b64decode(d.split(',')[1]));print(errs);await b.close()
asyncio.run(main())
