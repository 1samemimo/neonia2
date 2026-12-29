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
        await pg.evaluate("""()=>{window.__m=[];var o=N.REC.pinta;N.REC.pinta=function(g,k,x,y,t,q){try{return o.apply(this,arguments)}catch(e){if(__m.length<6)__m.push([k,x,y,t,q&&JSON.stringify(q).slice(0,300),String(e.stack).slice(0,500)]);throw e}};
         var d=N.G.drop;if(d)N.G.drop=function(k,x,y,v){if(!(x===x)||!(y===y)||x==null)__m.length<6&&__m.push(['drop',k,x,y,v,(new Error()).stack.slice(0,500)]);return d.apply(this,arguments)}}""")
        for m in [1,2,3,4,5,6]:await pg.evaluate(J,[int(sys.argv[2]),m]);print(m,json.dumps(await pg.evaluate("__m"))[:1500],flush=True)
        await b.close()
asyncio.run(main())
