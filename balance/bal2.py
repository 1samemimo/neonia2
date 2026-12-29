#!/usr/bin/env python3
"""fuerza de cada arma (las de siempre y las de la casa) en horda y contra un solo blanco. python3 -P bal2.py salida.json armas|todas reps_horda reps_jefe [parche.json]"""
import asyncio,sys,os,json,time,subprocess
from playwright.async_api import async_playwright
D='/home/claude/work/balance/';M=D+'m2/';NEO='/home/claude/neonia/';os.makedirs(M,exist_ok=True)
OUT,QUE,NH,NJ=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);PJ=sys.argv[5] if len(sys.argv)>5 else NEO+'parche.json'
VIE='estrella llave niebla cursor yoyo monedas nitro error bajo aerosol chancla aullido zarpazo papas rayo disco dron petardo sombrero lazo maraca chile'.split()
NUE='recado tortillas bobina cable cafe nube cortafuegos seleccion clavas maroma tragam vitrina multas rin ventana eco bocina saludo lata perro escoba chisme hueso almas estambre rondin salsa refresco'.split()
L={'viejas':VIE,'nuevas':NUE,'todas':VIE+NUE}.get(QUE) or QUE.split(',')
DE=dict(zip(NUE,sum(([h,h] for h in 'nova volt kumo pixa brinco zafira turbo glitchy bombo grafi lupe xolo pomeo papitas'.split()),[])))
NIV=[(1,0,1),(4,0,3),(8,0,6),(8,1,8.5)]
if not os.environ.get('YA'):subprocess.run(['python3','build2.py'],cwd=NEO,env=dict(os.environ,SKIPM='g_balance.js',NEO_OUT=M+'juego.html'),check=True,stdout=subprocess.DEVNULL)
async def abre(pw):
    P=json.load(open(PJ));b=await pw.chromium.launch(args=['--js-flags=--max-old-space-size=1500']);pg=await b.new_page(viewport={'width':390,'height':844});pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.add_init_script("window.__SINLUZ=1;window.__NO_DIRECTO=1;"+open(D+'reloj.js').read());await pg.goto('file://'+M+'juego.html')
    await pg.add_script_tag(content='N.PARCHE='+json.dumps(P)+';');await pg.add_script_tag(content=open(NEO+'g_balance.js').read())
    await pg.evaluate(open(D+'bot.js').read());await pg.evaluate("window.__Tgo=T.go;0")
    for f in('robots_minis.js','robots_jefes.js'):await pg.evaluate(open(D+f).read())
    await pg.evaluate("T.go=__Tgo;BOT.prep();0");await pg.evaluate(open(D+'arma.js').read());return b,pg
async def m():
    R=[];t0=time.time()
    async with async_playwright() as pw:
        b,pg=await abre(pw)
        for w in L:
            f=[]
            for lv,ev,mi in NIV:
                h=[];j=[]
                for esc,n in(('horda',NH),('jefe',NJ)):
                    for s in range(n):
                        o=dict(modo='arma',w=w,lv=lv,ev=ev,min=mi,sem=100+s*100+lv+ev,esc=esc,dur=22 if esc=='horda' else 16,hero=DE.get(w,'kumo'))
                        try:r=await asyncio.wait_for(pg.evaluate("o=>BOT.arma(o)",o),240)
                        except Exception as x:
                            print('falla',o,str(x)[:120],flush=True);await b.close();b,pg=await abre(pw);continue
                        (h if esc=='horda' else j).append(r['dps'] if esc=='horda' else r['jefe'])
                        if r['err'] or pg.errs:print('ERR',w,r['err'],pg.errs[:1]);pg.errs.clear()
                f.append((round(sum(h)/max(1,len(h)),1),round(sum(j)/max(1,len(j)),1)))
            R.append((w,f));print('%-12s'%w,'  '.join('%6.0f/%-6.0f'%q for q in f),'%.0fs'%(time.time()-t0),flush=True);json.dump(R,open(OUT,'w'))
        print('err',await pg.evaluate("N.ARMAS2&&N.ARMAS2.err"));await b.close()
asyncio.run(m())
