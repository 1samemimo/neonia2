"""Simulador de balance de NEONIA, sin dibujo.
Uso: python3 -P sim.py salida.jsonl trabajos.json [--html p.html] [--extra g_balance.js] [--seg 85]
Corre los trabajos que falten (se puede cortar y seguir). Cada línea de la salida es una partida o una prueba de arma.
"""
import asyncio,json,sys,time,os
from playwright.async_api import async_playwright
D='/home/claude/work/balance/'
def arg(n,d=None):
    return sys.argv[sys.argv.index(n)+1] if n in sys.argv else d
async def abre(pw,html,errs):
    b=await pw.chromium.launch(args=['--js-flags=--max-old-space-size=1500']);pg=await b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.add_init_script("window.__SINLUZ=1;window.__NO_DIRECTO=1;"+open(D+'reloj.js').read())
    await pg.goto('file://'+html)
    ex=arg('--extra')
    if ex: await pg.add_script_tag(content=open(ex).read())
    await pg.evaluate(open(D+'bot.js').read())
    ini=open('/home/claude/work/peleas/jefes_bot.js').read();mini=open('/home/claude/work/peleas/minis_bot.js').read()
    await pg.evaluate("window.__Tgo=T.go;0");await pg.evaluate(mini);await pg.evaluate(ini);await pg.evaluate("T.go=__Tgo;BOT.prep();0")
    if os.path.exists(D+'arma.js'): await pg.evaluate(open(D+'arma.js').read())
    return b,pg
async def main():
    out,jobs=sys.argv[1],json.load(open(sys.argv[2]));html=arg('--html',D+'p.html');lim=float(arg('--seg','85'));t0=time.time()
    hechos=set()
    if os.path.exists(out):
        for l in open(out):
            try:hechos.add(json.dumps(json.loads(l)['o'],sort_keys=True))
            except Exception:pass
    pend=[j for j in jobs if json.dumps(j,sort_keys=True) not in hechos]
    print('faltan',len(pend),'de',len(jobs),flush=True)
    if not pend:return
    errs=[]
    async with async_playwright() as pw:
        b,pg=await abre(pw,html,errs);n=0
        for j in pend:
            if time.time()-t0>lim:break
            try:r=await pg.evaluate("o=>o.modo==='arma'?BOT.arma(o):BOT.partida(o)",j)
            except Exception as e:
                print('FALLA',j,str(e)[:400],flush=True);
                try:await b.close()
                except Exception:pass
                b,pg=await abre(pw,html,errs);continue
            r['pe']=errs[:2];errs.clear()
            open(out,'a').write(json.dumps(r,ensure_ascii=False)+'\n');n+=1
            if '-v' in sys.argv:print(json.dumps(r,ensure_ascii=False)[:1500],flush=True)
        await b.close()
    print('hechos',n,'en',round(time.time()-t0),'s; quedan',len(pend)-n,flush=True)
asyncio.run(main())
