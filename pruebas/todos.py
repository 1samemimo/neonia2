import asyncio,sys
from playwright.async_api import async_playwright
JS="""([k,n])=>{var r={},tot=0,T0=performance.now();var L=[];
Object.keys(N.MINIS).forEach(id=>L.push([id,{idle:8,run:6,tele:4,hit:3,tired:4,ko:1},2]));Object.keys(N.JEFES3).concat(Object.keys(N.JEFES4)).forEach(id=>L.push([id,{idle:8,run:6,tele:4,hit:3,tired:4,trans:4},3]));Object.keys(N.AMIGOSF).forEach(id=>L.push([id,N.AMIGOSF[id].nf,3]));
L.filter((x,i)=>i%n===k).forEach(q=>{for(var st in q[1])for(var f=0;f<q[1][st];f+=.5)for(var ph=1;ph<=q[2];ph++){try{if((st==='trans'||st==='ko')&&f%1)continue;var c=N._mk(q[0],st,f,ph);tot++;if(!c||!c.width)throw new Error('vacio')}catch(e){var kk=q[0]+' '+st;r[kk]=(r[kk]||[]);if(r[kk].length<2)r[kk].push(f+'/'+ph+' '+String(e.stack).slice(0,260))}}});return [tot,Math.round((performance.now()-T0)/tot*10)/10,r]}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def uno(k):
            pg=await b.new_page();await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(1500);return await pg.evaluate(JS,[k,2])
        for R in await asyncio.gather(uno(0),uno(1)):
            print(R[0],'cuadros',R[1],'ms');[print(k,v) for k,v in R[2].items()]
        await b.close()
asyncio.run(m())
