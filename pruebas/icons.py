import asyncio,base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(800)
        d=await pg.evaluate("""(()=>{var ids=Object.keys(N.PASS),c=document.createElement('canvas'),k=6;c.width=ids.length*18*k;c.height=18*k;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#120c2a';g.fillRect(0,0,c.width,c.height);ids.forEach((id,i)=>{var ic=N.icon('p',id);g.drawImage(ic,i*18*k+k,k,ic.width*k,ic.height*k)});return c.toDataURL()})()""")
        open('icons.png','wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(main())
