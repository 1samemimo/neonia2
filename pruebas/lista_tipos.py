import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':800,'height':600})
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(900)
        print(await pg.evaluate("(()=>{var T=N.TYPES||N.ET||N.FOES||{};return JSON.stringify(Object.keys(N).filter(k=>N[k]&&typeof N[k]==='object'&&N[k].zumbi))})()"))
        k=await pg.evaluate("Object.keys(N).filter(k=>N[k]&&typeof N[k]==='object'&&N[k].zumbi)[0]")
        if k:print(await pg.evaluate("Object.keys(N['%s']).map(q=>q+':'+(N['%s'][q].n||'')+'/'+(N['%s'][q].b||N['%s'][q].beh||'')).join(' | ')"%(k,k,k,k)))
        print(await pg.evaluate("Object.keys(N.BOSS.D).filter(k=>N.BOSS.D[k].mini).map(k=>k+':'+N.BOSS.D[k].n).join(' | ')+' || '+Object.keys(N.BOSS.D).filter(k=>!N.BOSS.D[k].mini).join(',')+' || '+N.STAGES.map((s,i)=>i+':'+(s.id||'')+':'+s.mini+':'+s.boss).join(' ')"))
        await b.close()
asyncio.run(main())
