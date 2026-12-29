import asyncio,sys,json
from playwright.async_api import async_playwright
U=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':440,'height':797});pg.on('pageerror',lambda e:print('EXC',str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    for j in sys.argv[2:]:print(await pg.evaluate(j))
    await b.close()
asyncio.run(main())
