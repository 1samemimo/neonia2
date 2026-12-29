import asyncio,sys,json,os
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
src=open('/home/claude/tests/vivos.py').read();J=src.split('J="""')[1].split('"""')[0].replace('var q=__mide();','var q={};')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:200],(e.stack or '')[:500]))
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1500)
        for m in [2,4,6,8,9.6]:
            try:await pg.evaluate(J,[int(sys.argv[2]),m])
            except Exception as x:print('X',str(x)[:200])
        print('FALLAS',json.dumps(await pg.evaluate("N.FALLAS.L"),ensure_ascii=False)[:3000],flush=True)
        await b.close()
asyncio.run(main())
