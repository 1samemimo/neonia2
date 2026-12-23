# el parche: bien puesto, ausente, mal formado y con valores fuera de rango
import asyncio,sys,json
sys.argv=['x','o','j']
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
bueno=open('/home/claude/neonia/parche.json').read();js=open('/home/claude/neonia/g_balance.js').read()
MIRA="""()=>{var R=BOT.nueva({stage:0,hero:'volt',estilo:'rec',sem:5,hab:1});for(var i=0;i<150;i++){N.update(1/30);__adv(33)}R.P.w=[{id:'error',lv:8,t:0,a:0},{id:'yoyo',lv:4,t:0,a:0}];var e=N.BOSS.spawn('bache');return{v:N.BALANCE.parche.v,notas:N.BALANCE.parche.notas.length,armas:Object.keys(N.BALANCE.parche.armas).length,error8:+N.famMul('error',0).toFixed(3),cdErr:N.WEAP.error.cd,yoyo4:+N.famMul('yoyo',0).toFixed(3),hpMax:R.P.max,bit:N.EST.bitito.slice(0,3),hpK:N.STAGES[0].hpK,jefe:Math.round(e.max),dmgJ:+e.dmg.toFixed(1),err:N.BALANCE.err,t:+R.t.toFixed(1)}}"""
C={'ausente':'void 0','parche 1.0':'N.PARCHE='+bueno,'texto':'N.PARCHE="hola"','null':'N.PARCHE=null','lista':'N.PARCHE=[1,2]','armas rotas':'N.PARCHE={armas:"x",heroes:[1],jefes:null,notas:"no",v:{}}',
'valores malos':'N.PARCHE={armas:{error:{dmg:"mucho",cd:NaN,area:[1,2]},noexiste:{dmg:2},yoyo:null},heroes:{volt:{hp:Infinity}},bichos:{bitito:{hp:null}},notas:[1,["a"],["sube","X","Y"]]}',
'fuera de rango':'N.PARCHE={armas:{error:{dmg:99,cd:0.001}},heroes:{volt:{hp:50}},bichos:{bitito:{hp:-4,dmg:900}},jefes:{bache:{hp:9,dmg:0}},zonas:{barrio:{hp:0,ritmo:77}}}'}
async def m():
    async with async_playwright() as pw:
        for k,c in C.items():
            er=[];b=await pw.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:er.append(str(e)[:200]))
            await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
            await pg.add_init_script("window.__SINLUZ=1;window.__NO_DIRECTO=1;"+open(D+'reloj.js').read());await pg.goto('file://'+D+'p.html');await pg.add_script_tag(content=c+';');await pg.add_script_tag(content=js)
            await pg.evaluate(open(D+'bot.js').read());await pg.evaluate("BOT.prep();0");print(k,'->',json.dumps(await pg.evaluate(MIRA),ensure_ascii=False),er[:2],flush=True);await b.close()
asyncio.run(m())
