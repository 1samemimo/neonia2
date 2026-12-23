import asyncio
from playwright.async_api import async_playwright
JS="""()=>['badbuncio','mia','saul','saulbs'].map(i=>{var o=[i,!!N.BOSS.D[i]];var S=N.BOSS.spawn||N.BOSS.go;o.push(Object.keys(N.BOSS).join(','));var e={bid:i,boss:i,ph:1,f:0,st:'',t:i,x:0,y:0,anT:0,hp:50,max:100,vx:0,vy:0};try{var c=N.bossSpr(e);o.push(c?[c.width,c.height]:null)}catch(x){o.push(x.message)}return o})"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();lg=[];pg.on('console',lambda m:lg.append(m.text));await pg.goto('file:///home/claude/work/pub/acab.html');await pg.wait_for_timeout(1500);print(await pg.evaluate(JS));print(lg[:8]);await b.close()
asyncio.run(m())
