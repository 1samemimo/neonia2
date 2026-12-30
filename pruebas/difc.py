"""dificultad con el robot. python3 -P difc.py HTML etiqueta nivelMejoras repeticiones zona,zona,… [obreros]"""
import asyncio,sys,json,time
from playwright.async_api import async_playwright
H,ET,UP,N,ZS=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),[int(z) for z in sys.argv[5].split(',')]
D='/home/claude/work/balance/'
async def pag(pw):
    b=await pw.chromium.launch(args=['--js-flags=--max-old-space-size=1500']);pg=await b.new_page(viewport={'width':390,'height':844});pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.add_init_script("window.__SINLUZ=1;window.__NO_DIRECTO=1;"+open(D+'reloj.js').read());await pg.goto('file://'+H)
    await pg.evaluate(open(D+'bot.js').read());await pg.evaluate("window.__Tgo=T.go;0");await pg.evaluate(open(D+'robots_minis.js').read());await pg.evaluate(open(D+'robots_jefes.js').read());await pg.evaluate("T.go=__Tgo;BOT.prep();0");await pg.evaluate(open(D+'arma.js').read())
    await pg.evaluate("()=>{if(N.CENTRAL&&N.CENTRAL.alta&&!N.STAGES.some(s=>s.id==='central'))N.CENTRAL.alta()}")
    await pg.evaluate("(u)=>{var o=N.S.up;N.TALLER.forEach(q=>o[q.id]=Math.min(q.max,u));window.__UP=JSON.stringify(o);var oS=N.startRun;N.startRun=function(){N.S.up=JSON.parse(window.__UP);N.S.st.runs=20;if(!N.S.comp||!N.S.comp.lv.xolo){N.COMPAS.da('xolo',3);N.COMPAS.S().on='xolo'}return oS.apply(this,arguments)};0}",UP);return b,pg
async def main():
  async with async_playwright() as pw:
    J=[dict(stage=z,hero='nova',estilo='rec',sem=100+i*17+z) for z in ZS for i in range(N)];R=[None]*len(J);q=list(range(len(J)))
    async def obrero():
        b,pg=await pag(pw)
        while q:
            i=q.pop(0);t=time.time()
            try:R[i]=await asyncio.wait_for(pg.evaluate("o=>BOT.partida(o)",J[i]),280)
            except Exception as x:
                R[i]={'falla':str(x)[:120]}
                try:await b.close()
                except Exception:pass
                b,pg=await pag(pw)
            R[i]['seg']=round(time.time()-t);R[i]['pe']=pg.errs[:2];pg.errs.clear()
        await b.close()
    await asyncio.gather(*[obrero() for _ in range(int(sys.argv[6]) if len(sys.argv)>6 else 2)])
    json.dump(R,open(f'/tmp/dif_{ET}.json','w'))
    for z in ZS:
        L=[r for j,r in zip(J,R) if j['stage']==z];ga=sum(1 for r in L if r.get('won'));print(ET,'zona',z,f'{ga}/{len(L)}',[(r.get('won'),round((r.get('t') or 0)/60,1) if r.get('t') else r.get('falla'),r.get('seg')) for r in L],[r['pe'] for r in L if r['pe']][:1],flush=True)
    print({k:(v if not isinstance(v,(dict,list)) else '...') for k,v in R[0].items()})
asyncio.run(main())
