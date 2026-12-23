import asyncio,json
from playwright.async_api import async_playwright
# cada talento de cada héroe: sin errores y con efecto medible contra "sin talento"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':600});errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:200]))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(3000)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.S.opts.speed=0;N.debug.show('menu');void(N.levelUp=function(ch,c){N.applyChoice(ch[0])});0")
        await pg.evaluate("""window.SIM=function(h,ti,i){N.debug.show('game');N.startRun({stage:0,hero:h,risk:4,players:1});var R=N.R,P=R.P;R.t=60;R.evAt=[];R.eliteAt=[];R.form={c:1,s:1};R.errDone=1;R.miniCalled=1;if(R.lot)R.lot.n=9;P.lv=12;P.w[0].lv=5;P.hp=P.max=1e5;P.hp=5e4;if(ti>=0)N.TAL.take(ti,i);N.RITMO.falta=function(){return 0};
          var dmg=0,oH=N.fusHit;var d0=function(){var s=0;for(var k in(R.dmgW||{}))s+=R.dmgW[k];return s};var mv=0;N.move=function(){mv+=.02;return{x:Math.cos(mv),y:Math.sin(mv)}};
          for(var f=0;f<60*24;f++){R.acc=0;if(R.E.filter(e=>!e.dead).length<36){var a=Math.random()*6.28;var e=N.G.spawn('zumbi',P.x+Math.cos(a)*70,P.y+Math.sin(a)*60,{force:1});if(e){e.hp=e.max=70}}if(f%(60*8)===120){P.spc=0;N.special()}N.update(1/60);if(R.paused||R.choosing){R.paused=false;R.choosing=false}P.xp=0}
          return{d:Math.round(d0()),k:R.kills,hp:Math.round(P.hp-5e4),tal:Math.round((R.dmgW||{}).talento||0),cd:+P.spcCD.toFixed(1)}};0""")
        H=await pg.evaluate("Object.keys(N.TAL.T)")
        for h in H:
            n0=len(errs);out=[]
            base=await pg.evaluate("(h)=>SIM(h,-1,0)",h)
            for ti in(0,1):
                for i in(0,1):
                    r=await pg.evaluate("([h,t,i])=>SIM(h,t,i)",[h,ti,i]);nm=await pg.evaluate("([h,t,i])=>N.TAL.T[h][t][i].n",[h,ti,i])
                    out.append('%s: %+d%% k%+d hp%+d%s'%(nm,round((r['d']/max(1,base['d'])-1)*100),r['k']-base['k'],r['hp']-base['hp'],'' if r['cd']==base['cd'] else ' cd%.1f>%.1f'%(base['cd'],r['cd'])))
            print(h,base['d'],'|',' | '.join(out),errs[n0:n0+2])
        await b.close()
asyncio.run(main())
