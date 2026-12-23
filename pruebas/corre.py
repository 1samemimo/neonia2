import asyncio,base64
from playwright.async_api import async_playwright
JS=r"""()=>{var K=3,H=['nova','volt','kumo','pixa','brinco'],c=document.createElement('canvas');c.width=16*50*K;c.height=5*50*K;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#3a3058';g.fillRect(0,0,c.width,c.height);H.forEach(function(h,j){for(var f=0;f<16;f++){var im=N.heroF(h,'run',f,0);g.drawImage(im,f*50*K,j*50*K,im.width*K,im.height*K)}});return c.toDataURL()}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file:///home/claude/work/pub/prueba.html');await pg.wait_for_timeout(1200);d=await pg.evaluate(JS);open('corre.png','wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(main())
