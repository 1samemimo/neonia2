# partida completa hasta ganar en la compilación final, dibujando de vez en cuando, con capturas y errores de consola
import asyncio,sys,json,base64
A=sys.argv[1:];sys.argv=['x','o','j','--html','/home/claude/work/balance/fin.html']
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
JS="""(o)=>{var pa=BOT.paso,k=0,rn=0,caps=[];BOT.paso=function(R){pa(R);if(++k%25===0){N.render(performance.now()/1000);rn++;if(caps.length<4&&R.t>[150,420,608,640][caps.length]){var c=document.createElement('canvas');c.width=N.LW;c.height=N.LH;c.getContext('2d').drawImage(N.lo,0,0);caps.push(c.toDataURL())}}};var r=BOT.partida(o);BOT.paso=pa;r.pintados=rn;r.caps=caps;r.bal=N.BALANCE.err;r.pel=[N.PEL.err,N.J2.err];r.apr=N.S.apr;return r}"""
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,arg('--html'),er);pg.on('console',lambda c:er.append('consola '+c.text[:200]) if c.type in('error','warning') and 'ERR_' not in c.text and 'readback' not in c.text and 'Fetch' not in c.text else None)
        print('último cargado',await pg.evaluate("!!N.BALANCE"))
        for sem in range(1,7):
            r=await pg.evaluate(JS,dict(stage=int(A[0]) if A else 0,hero=A[1] if len(A)>1 else 'nova',estilo='rec',sem=sem))
            C=r.pop('caps');print(json.dumps({k:r[k] for k in('t','won','over','lv','k','mini','minis','boss','pintados','bal','pel','apr','err','ad')},ensure_ascii=False),flush=True)
            if r['won']:
                for i,c in enumerate(C):open(D+'fin_%d.png'%i,'wb').write(base64.b64decode(c.split(',')[1]))
                break
        print('ERRORES',er[:8]);await b.close()
asyncio.run(m())
