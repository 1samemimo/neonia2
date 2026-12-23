# Jefes amigos: mecánicas especiales (cadena de tanques, fuga, donaciones, hype, clip, rango) y modo invitado (R.mirror)
import asyncio,sys,json
from playwright.async_api import async_playwright
from PIL import Image
OUT='/home/claude/work/jefes_amigos/'
async def boot(p,sec,errs):
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
    pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:300]));pg.on('console',lambda m: errs.append('CE '+m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
    await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
    await pg.goto('file:///home/claude/work/jefes_amigos/neonia2_priv.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.busy=0;N.go('menu');0");await pg.wait_for_timeout(400)
    idx=await pg.evaluate("N.STAGES.findIndex(function(s){return s.secret==='%s'})"%sec)
    await pg.evaluate("N.PT.god=1;N.R=null;N.debug.show('game');N.startRun({stage:%d,hero:'nova',risk:1,players:1});N.R.t=39;N.levelUp=function(ch){N.applyChoice(ch[0])};0"%idx);await pg.wait_for_timeout(9000)
    await pg.evaluate("""window.CL=function(){var R=N.R,e=R.boss;e.q=[];e.act=null;e.dash=0;e.tired=0;e.trans=0;e.jNap=0;e.st='';e.pt=40;e.pz=0;e.pzCd=60;R.camp.x=1e6;R.EB.length=0;R.Z=[];R.HZ=[];R.E.forEach(function(q){if(!q.boss)q.dead=1});var c=R.arena;R.P.x=c.x+30;R.P.y=c.y+40;e.x=c.x-40;e.y=c.y-10};0""")
    return b,pg
async def main():
    errs=[];shots=[]
    async with async_playwright() as p:
        async def snap(pg,n):
            f=OUT+'v3_'+n+'.png';await pg.screenshot(path=f);shots.append(f)
        b,pg=await boot(p,'bb',errs)
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'grafica'},2);0");await pg.wait_for_timeout(900);await snap(pg,'graf_aviso');await pg.wait_for_timeout(550);await snap(pg,'graf_on')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'tanques',c:6},3);0");await pg.wait_for_timeout(1500);await snap(pg,'tanques')
        h0=await pg.evaluate("N.R.boss.hp");await pg.evaluate("var L=N.R.E.filter(function(q){return!q.dead&&q.t==='tanqueh'});N.R.boss.x=L[0].x+20;N.R.boss.y=L[0].y;N.G.kill(L[0]);0");await pg.wait_for_timeout(500);await snap(pg,'cadena1');await pg.wait_for_timeout(700);await snap(pg,'cadena2')
        await pg.wait_for_timeout(2500);print('cadena: tanques vivos',await pg.evaluate("N.R.E.filter(function(q){return!q.dead&&q.t==='tanqueh'}).length"),'vida jefe',h0,'->',await pg.evaluate("N.R.boss.hp"))
        await pg.evaluate("CL();N.JAMIGOS.red=99.9;var c=N.R.arena;for(var i=0;i<3;i++)N.G.spawn('tanqueh',c.x+Math.cos(i*2)*90,c.y+Math.sin(i*2)*60);N.G.spawn('tecnico',c.x+80,c.y-20);0");await pg.wait_for_timeout(1300);await snap(pg,'fuga1');await pg.wait_for_timeout(4600);await snap(pg,'fuga_siesta');print('siesta tras fuga: tired',await pg.evaluate("N.R.boss.tired"),'H2',await pg.evaluate("N.JAMIGOS.red"))
        await pg.wait_for_timeout(2600);await snap(pg,'medormi')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'granpremio'},2);0");await pg.wait_for_timeout(2100);await snap(pg,'granpremio_on');await b.close()
        b,pg=await boot(p,'mia',errs)
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'donaciones',c:4},2);0");await pg.wait_for_timeout(1700);await snap(pg,'donaciones');hp=await pg.evaluate("(N.R.boss.hp-=600,N.R.boss.hp)");await pg.evaluate("N.R.P.x+=130;0");await pg.wait_for_timeout(5500);print('donaciones: vida',hp,'->',await pg.evaluate("N.R.boss.hp"),'hype',await pg.evaluate("N.JAMIGOS.hype"))
        await pg.evaluate("CL();N.JAMIGOS.hype=99.9;0");await pg.wait_for_timeout(900);await snap(pg,'hypetrain');print('escudo',await pg.evaluate("N.JAMIGOS.shT"))
        await pg.evaluate("CL();N.JAMIGOS.shT=0;N.JAMIGOS.clip={x:N.R.P.x,y:N.R.P.y+40,t:0,d:5};0");await pg.wait_for_timeout(500);await snap(pg,'clip');await pg.evaluate("N.R.P.y+=40;0");await pg.wait_for_timeout(500);await snap(pg,'clipeada');print('clip: tired',await pg.evaluate("N.R.boss.tired"))
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'garabatos',c:4},3);0");await pg.wait_for_timeout(1500);await snap(pg,'garabatos');await pg.wait_for_timeout(1700);await snap(pg,'garabatos_vivos');await b.close()
        b,pg=await boot(p,'saul',errs)
        await pg.evaluate("CL();N.R.boss.hp=N.R.boss.max*.6;0");await pg.wait_for_timeout(3500);await pg.evaluate("CL();N.JAMIGOS.lp=2;N.R.boss.hp-=N.R.boss.max*.02;0");await pg.wait_for_timeout(500);await snap(pg,'tilt');print('tilt: tired',await pg.evaluate("N.R.boss.tired"),await pg.evaluate("JSON.stringify([N.JAMIGOS.lp,N.JAMIGOS.rk])"))
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'jarana'},2);0");await pg.wait_for_timeout(1050);await snap(pg,'jarana')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'piedrota'},2);0");await pg.wait_for_timeout(850);await snap(pg,'piedrota1');await pg.wait_for_timeout(550);await snap(pg,'piedrota2')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'marquesiteros'},2);0");await pg.wait_for_timeout(3000);await snap(pg,'marquesiteros')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'ola'},2);0");await pg.wait_for_timeout(3900);await snap(pg,'ola_cambio')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'kukulcan',c:2},3);0");await pg.wait_for_timeout(1000);await snap(pg,'kukulcan_aviso');await b.close()
        # invitado: spawn regresa stubs; nada debe tronar ni aparecer
        for sec,bid in (('bb','badbuncio'),('mia','mia'),('saul','saul')):
            b,pg=await boot(p,sec,errs);await pg.evaluate("CL();N.R.mirror=1;window.__m=0;setInterval(function(){N.R.E.forEach(function(q){if(!q.boss&&!q.dead)__m++})},60);0")
            for ph in (0,1,2):
                n=await pg.evaluate("N.BOSS.D['%s'].ph[%d].length"%(bid,ph))
                for k in range(n):
                    await pg.evaluate("CL();N.R.boss.ph=%d;N.BOSS.run(N.R.boss,N.BOSS.D['%s'].ph[%d][%d],%d);0"%(ph+1,bid,ph,k,ph+1));await pg.wait_for_timeout(1500)
            print('invitado',sec,'enemigos creados:',await pg.evaluate("__m"),'errores',len(errs));await b.close()
    print('ERRORES',len(errs),errs[:6])
    ims=[Image.open(f).convert('RGB').crop((0,120,780,1240)).resize((390,560)) for f in shots];cols=6
    for g in range(0,len(ims),12):
        part=ims[g:g+12];S=Image.new('RGB',(390*cols,560*((len(part)+cols-1)//cols)))
        for i,im in enumerate(part):S.paste(im,((i%cols)*390,(i//cols)*560))
        S.save(OUT+'hoja_mec_%d.png'%(g//12))
    print([s.split('/')[-1] for s in shots])
asyncio.run(main())
