import asyncio, sys
from playwright.async_api import async_playwright
# uso: python3 sheet.py salida.png "js que devuelve lista de canvases" escala
async def main():
    out = sys.argv[1]; expr = sys.argv[2]; k = int(sys.argv[3]) if len(sys.argv) > 3 else 3
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1400, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html'); await pg.wait_for_timeout(800)
        await pg.evaluate("""(function(k){var L=(%s);var W=0,H=0;L.forEach(function(c){W+=c.width*k+12;H=Math.max(H,c.height*k*2+20)});
          var cv=document.createElement('canvas');cv.width=Math.min(1400,W+12);cv.height=Math.ceil(W/1400+1)*H+12;var g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2440';g.fillRect(0,0,cv.width,cv.height);
          var x=6,y=6;L.forEach(function(c){if(x+c.width*k>cv.width){x=6;y+=H}g.drawImage(c,x,y,c.width*k,c.height*k);var t=PX.flash(c,'#000');g.drawImage(t,x,y+c.height*k+6,c.width*k,c.height*k);x+=c.width*k+12});
          cv.id='SHEET';cv.style.cssText='position:fixed;left:0;top:0;z-index:99999';document.body.appendChild(cv)})(%d)""" % (expr, k))
        el = await pg.query_selector('#SHEET'); await el.screenshot(path=out)
        print('errors', errs); await b.close()
asyncio.run(main())
