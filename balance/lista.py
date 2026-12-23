# lista final de ataques por jefe tal como quedan al cargar todo
import asyncio,sys,json
sys.argv=['x','o','j']
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,D+'p.html',er)
        r=await pg.evaluate("()=>{var o={};Object.keys(N.BOSS.D).forEach(k=>{var d=N.BOSS.D[k];o[k]=[d.mini?'mini':'jefe',d.mv||'',(d.ph||[]).map(l=>l.map(s=>typeof s==='string'?s:(s.a||s.n)).join(' '))]});return {o:o,A:Object.keys(N.BOSS.A),S:N.STAGES.map(s=>[s.id,s.boss,s.mini,s.bossAt,s.hpK,s.rateK]),lw:[N.LW,N.LH,N.k],ew:N.EXTRA_W,pas:Object.keys(N.PASS)}}")
        for k,v in r['o'].items():print(k,v)
        print(r['A']);print(r['S']);print(r['lw'],r['ew'],r['pas']);print(er)
        await b.close()
asyncio.run(m())
