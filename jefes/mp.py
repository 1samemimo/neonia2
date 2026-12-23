# dos celulares reales (anfitrión + invitado) con el transporte falso de /home/claude/tests/mp; página armada solo en memoria
import asyncio,json,sys
from playwright.async_api import async_playwright
OUT='/home/claude/work/jefes2/'
MOCK=open('/home/claude/tests/mp/mockT.js').read()
src=open('/mnt/user-data/outputs/neonia2.html').read();j=src.rindex('</script>');HTML=src[:j]+'\n'+open('/home/claude/neonia/g_web.js').read()+'\n'+src[j:]
async def boot(ctx,name,hero,errs):
    pg=await ctx.new_page();await pg.set_viewport_size({'width':390,'height':844})
    pg.on('pageerror',lambda e: errs.append(name+' PE '+str(e)[:300]));pg.on('console',lambda m: errs.append(name+' CE '+m.text[:400]) if m.type=='error' and 'ERR_' not in m.text else None)
    await pg.add_init_script(MOCK)
    async def rt(r):
        u=r.request.url
        if u.startswith('http://neonia.test/'): await r.fulfill(body=HTML,content_type='text/html')
        elif u.startswith('data:') or u.startswith('blob:'): await r.continue_()
        else: await r.abort()
    await pg.route('**/*',rt);await pg.goto('http://neonia.test/');await pg.wait_for_timeout(700)
    await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.sel='%s';N.S.nick='%s';if(N.LOT)N.LOT.auto=1;N.PT.god=1;0"%(hero,name))
    await pg.click('#bt');await pg.wait_for_timeout(900);await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0])});0");return pg
SNAP="""()=>{var R=N.R,b=R&&R.boss;if(!R)return null;var o={pz:window.__pz||0,t:+R.t.toFixed(1),sh:R.shared,mir:R.mirror||0,bid:b&&!b.dead?b.bid:null,ph:b&&b.ph,ver:b&&b.ver,e:[],bad:[],won:!!R.won,err:N.J2.err||null};if(b&&!b.dead){var own=N.J2.OWN[b.bid]||[];R.E.forEach(e=>{if(e.dead||e===b)return;o.e.push([e.nid||0,e.t,Math.round(e.x),Math.round(e.y),e.ver||0]);if(own.indexOf(e.t)<0)o.bad.push(e.t)})}return o}"""
async def main():
    errs=[]
    async with async_playwright() as p:
        for si in [int(x) for x in sys.argv[1].split(',')]:
            b=await p.chromium.launch();ctx=await b.new_context();A=await boot(ctx,'Host','nova',errs);B=await boot(ctx,'Invitado','papitas',errs)
            await A.evaluate("N.busy=0;N.go('amigos');0");await A.wait_for_timeout(500)
            await A.evaluate("[].filter.call(document.querySelectorAll('.lobby button'),function(b){return /Crear sala/.test(b.textContent)})[0].click();0");await A.wait_for_timeout(900)
            code=await A.evaluate("N.NET.code");await B.evaluate("N.busy=0;N.go('amigos');N.NET.join('%s',false,function(ok){N.debug.lobby()});0"%code);await B.wait_for_timeout(1500)
            
            for pg in (A,B): await pg.evaluate("window.__k=setInterval(function(){var R=N.R;if(!R)return;R.chestQ=[];if(R.choosing||R.paused){window.__pz=(window.__pz||0)+1;R.choosing=0;R.paused=false}},100);0")
            await A.evaluate("N.NET.hostStart({stage:%d,risk:1,pacts:[]});0"%si);await A.wait_for_timeout(6500)
            await A.evaluate("N.R.miniCalled=1;N.R.evAt=[];N.R.t=(N.R.S.bossAt||600)-6;0");await A.wait_for_timeout(9000)
            stat={'host_bad':0,'inv_bad':0,'sin_nid':0,'huerf':0,'n':0,'tipos':set(),'dif':[],'maxInv':0}
            for ph in (1,2,3):
                if ph>1: await A.evaluate("N.R.boss.hp=N.R.boss.max*%s;0"%(.6 if ph==2 else .3))
                for k in range(28):
                    await A.wait_for_timeout(350);h=await A.evaluate(SNAP);g=await B.evaluate(SNAP)
                    if not h or not g or not h['bid'] or not g['bid']: continue
                    stat['n']+=1;stat['host_bad']+=len(h['bad']);stat['inv_bad']+=len(g['bad']);hi={e[0]:e for e in h['e']};stat['maxInv']=max(stat['maxInv'],len(g['e']))
                    for e in g['e']:
                        stat['tipos'].add(e[1])
                        if not e[0]: stat['sin_nid']+=1
                        elif e[0] in hi:
                            q=hi[e[0]];stat['dif'].append(abs(q[2]-e[2])+abs(q[3]-e[3]))
                            if q[1]!=e[1] or q[4]!=e[4]: stat['huerf']+=1000
                        else: stat['huerf']+=1
                print(si,'fase',ph,'host',h and [h['bid'],h['ph'],h['ver'],len(h['e'])],'inv',g and [g['bid'],g['ph'],g['ver'],len(g['e']),'mirror',g['mir']],flush=True)
                if ph==3: await A.screenshot(path=OUT+'mp_%02d_host.png'%si);await B.screenshot(path=OUT+'mp_%02d_inv.png'%si)
            await A.evaluate("N.R.boss.trans=0;N.R.boss.hide=0;N.G.hitE(N.R.boss,1e9);0");await A.wait_for_timeout(1500);h=await A.evaluate(SNAP);g=await B.evaluate(SNAP)
            d=sorted(stat['dif']);print(json.dumps({'stage':si,'muestras':stat['n'],'genericos_host':stat['host_bad'],'genericos_inv':stat['inv_bad'],'creados_por_invitado(sin nid)':stat['sin_nid'],'huerfanos_momentaneos':stat['huerf'],'tipos_inv':sorted(stat['tipos']),'max_inv':stat['maxInv'],'dif_px_mediana':d[len(d)//2] if d else None,'dif_px_p95':d[int(len(d)*.95)] if d else None,'gano':[h['won'],g['won']],'pausas':[h['pz'],g['pz']],'err':[h['err'],g['err']]},ensure_ascii=False),flush=True)
            await b.close()
    print('ERRORES',len(errs),errs[:6])
asyncio.run(main())
