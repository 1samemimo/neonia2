import asyncio,json,sys
from playwright.async_api import async_playwright
OUT='/home/claude/work/balance/out/mp/'
MOCK=open('/home/claude/tests/mp/mockT.js').read()
src=open('/home/claude/work/balance/fin.html').read();j=src.rindex('</script>');HTML=src[:j]+'\n'+open('/home/claude/neonia/g_web.js').read()+'\n'+src[j:]
async def boot(ctx,name,hero,errs):
    pg=await ctx.new_page();await pg.set_viewport_size({'width':390,'height':844})
    pg.on('pageerror',lambda e: errs.append(name+' PE '+str(e)[:300]));pg.on('console',lambda m: errs.append(name+' CE '+m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and 'Fetch' not in m.text else None)
    await pg.add_init_script(MOCK)
    async def rt(r):
        u=r.request.url
        if u.startswith('http://neonia.test/'): await r.fulfill(body=HTML,content_type='text/html')
        elif u.startswith('data:') or u.startswith('blob:'): await r.continue_()
        else: await r.abort()
    await pg.route('**/*',rt);await pg.goto('http://neonia.test/');await pg.wait_for_timeout(700)
    await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.sel='%s';N.S.nick='%s';if(N.LOT)N.LOT.auto=1;N.PT.god=1;0"%(hero,name))
    await pg.click('#bt');await pg.wait_for_timeout(900);await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0])});window.__k=setInterval(function(){var R=N.R;if(!R)return;R.chestQ=[];if(R.choosing||R.paused){R.choosing=0;R.paused=false}},100);0");return pg
SNAP="""()=>{var R=N.R,b=R&&(R.boss&&!R.boss.dead?R.boss:R.mini&&!R.mini.dead?R.mini:null);if(!R)return null;var S=b&&b._pe,o={mir:R.mirror||0,sh:R.shared||0,bid:b&&b.bid,x:b&&Math.round(b.x),y:b&&Math.round(b.y),hp:b&&Math.round(b.hp/b.max*100),ph:b&&b.ph,M:!!(S&&S.M),mk:S&&S.M?JSON.stringify([S.M.a!=null?+S.M.a.toFixed(1):0,S.M.s,S.M.k,(S.M.c||S.M.p||[]).length]):'',nR:!R.boss,ctrl:!!(S&&S.ctrl),err:N.PEL.err,j:N.J2.err,psd:b&&b.psd,own:{},sin:0,pos:S&&(S.po||S.no||S.bo||S.tp||S.gr||[]).map&&(S.po||S.no||S.bo||S.tp||S.gr||[]).map(q=>[Math.round(q.x),Math.round(q.y)]).join(' '),won:!!R.won};R.E.forEach(e=>{if(e.dead||e===b)return;o.own[e.t]=(o.own[e.t]||0)+1;if(!e.nid)o.sin++});return o}"""
async def main():
    errs=[]
    async with async_playwright() as p:
        for spec in sys.argv[1].split(','):
            si,mini=(spec.split(':')+[None])[:2];b=await p.chromium.launch();ctx=await b.new_context();A=await boot(ctx,'Host','nova',errs);B=await boot(ctx,'Invitado','papitas',errs)
            await A.evaluate("N.busy=0;N.go('amigos');0");await A.wait_for_timeout(500)
            await A.evaluate("N.NET.join('TACO47',true,function(ok){window.__ok=ok;N.debug.lobby()});0");await A.wait_for_timeout(1500)
            code=await A.evaluate("N.NET.code");await B.evaluate("N.busy=0;N.go('amigos');N.NET.join('%s',false,function(ok){N.debug.lobby()});0"%code);await B.wait_for_timeout(1500)
            await A.evaluate("N.NET.hostStart({stage:%s,risk:1,pacts:[]});0"%si);
            for w in range(60):
                await A.wait_for_timeout(500)
                if await A.evaluate("!!(N.R&&N.R.t>1)") and await B.evaluate("!!(N.R&&N.R.t>1)"): break
            print('sala',code,await A.evaluate("[window.__ok,N.NET.host,N.scr]"));print('arranque',round(w*.5+.5,1),'s  host',await A.evaluate("[!!N.R,N.scr,N.NET.list().length]"),'inv',await B.evaluate("[!!N.R,N.scr]"),flush=True)
            for pg in(A,B): await pg.evaluate("window.__m=0;N.move=function(){window.__m+=.02;return{x:Math.cos(__m),y:Math.sin(__m*1.3)}};0")
            if mini: await A.evaluate("N.R.miniCalled=1;N.R.evAt=[];N.R.t=310;N.BOSS.spawn('%s',true);N.R.mini.hp=N.R.mini.max=N.R.mini.max*8;0"%mini)
            else: await A.evaluate("N.R.miniCalled=1;N.R.evAt=[];N.R.t=(N.R.S.bossAt||600)-2;0")
            await A.wait_for_timeout(3500);dif=[];ej=0;tip=set();sin=0;igual=0;M=[0,0];n=0;am=0;vis=[]
            for k in range(40):
                await A.wait_for_timeout(450);h=await A.evaluate(SNAP);g=await B.evaluate(SNAP)
                if k==20: await A.evaluate("var q=N.R.boss||N.R.mini;q.hp=q.max*.45;0")
                if not h['bid'] or not g['bid']: continue
                n+=1;dif.append(abs(h['x']-g['x'])+abs(h['y']-g['y']));sin+=g['sin'];tip|=set(g['own']);igual+=h['pos']==g['pos'] and bool(h['pos']);M[0]+=h['M'] or h['ctrl'];M[1]+=g['M'] or g['ctrl']
                am+=bool(h['M'] and g['M'])
                if h['M'] and g['M'] and not vis:
                    vis=[h['mk'],g['mk']];await A.wait_for_timeout(900);await A.screenshot(path=OUT+'mp_%s_h.png'%spec.replace(':','_'));await B.screenshot(path=OUT+'mp_%s_i.png'%spec.replace(':','_'))
                if mini and k==12: await A.screenshot(path=OUT+'mp_%s_h.png'%spec.replace(':','_'));await B.screenshot(path=OUT+'mp_%s_i.png'%spec.replace(':','_'))
            dif.sort();print(json.dumps({'caso':spec,'n':n,'host':[h['bid'],h['ph'],h['hp']],'inv':[g['bid'],g['ph'],g['hp'],'espejo',g['mir']],'semilla_igual':h['psd']==g['psd'],'objetos_mismo_lugar':igual,'dif_px_med':dif[len(dif)//2] if dif else None,'sin_nid_inv':sin,'tipos_inv':sorted(tip),'mecanica[h,i]':M,'momento_a_la_vez':am,'datos':vis,'err':[h['err'],g['err'],h['j'],g['j']]},ensure_ascii=False),flush=True)
            await A.evaluate("var q=N.R.boss||N.R.mini;q.trans=0;q.hide=0;q.under=0;N.G.hitE(q,1e12);0");await A.wait_for_timeout(1500);h=await A.evaluate(SNAP);g=await B.evaluate(SNAP);print('   al morir: host',h['bid'],h['won'],'inv',g['bid'],g['won'],'papeles h/i',await A.evaluate("[N.R.E.filter(e=>e._bk).length,N.BALANCE.err,!!N.R.shared]"),await B.evaluate("[N.R.E.filter(e=>e._bk).length,N.BALANCE.err,!!N.R.mirror]"),'cola',await A.evaluate("N.PEL.L.length"),await B.evaluate("N.PEL.L.length"),flush=True);await b.close()
    print('ERRORES',len(errs),errs[:6])
asyncio.run(main())
