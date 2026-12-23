import asyncio
from playwright.async_api import async_playwright
# todos los ataques declarados existen, y cada minijefe/jefe secreto usa ataques distintos sin errores
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1280,'height':720});errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:200]))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(3500)
        print(await pg.evaluate("""(()=>{var D=N.BOSS?N.BOSS.D:BO.D,A=N.BOSS.A,bad=[],num=[],c=0;for(var k in D)(D[k].ph||[]).forEach(function(ph){ph.forEach(function(s){c++;var nm=typeof s==='string'?s:(s.a||s.n);if(!A[nm])bad.push(k+':'+nm);if(typeof s!=='string'&&typeof s.n==='string'&&s.a)num.push(k+':'+nm)})});return JSON.stringify({ataques:c,sinFuncion:bad.slice(0,20),raros:num})})()"""))
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.debug.show('menu')");await pg.wait_for_timeout(500)
        await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)});N.LOTERIA&&(N.LOTERIA.auto=1);window.__c=setInterval(function(){var b=document.querySelector('#ov .lotc,#ov .antx button,#ov .tgx button,#ov .chestov .nav');if(b)b.click()},300);0")
        await pg.evaluate("N.debug.startCount({stage:0,hero:'nova',risk:0,players:1})");await pg.wait_for_timeout(5000)
        minis=await pg.evaluate("Object.keys(N.BOSS.D).filter(k=>N.BOSS.D[k].mini)");print(len(minis),minis)
        for m in minis:
            n0=len(errs)
            r=await pg.evaluate("""(m)=>{var R=N.R,o={};R.P.hp=R.P.max=1e6;R.mini=null;R.E.forEach(e=>{e.dead=1});R.t=200;var e=N.BOSS.spawn(m,true);if(!e)return'sin spawn';var A=N.BOSS.A,seen={},O={};for(var k in A)(function(k){O[k]=A[k];A[k]=function(){seen[k]=(seen[k]||0)+1;return O[k].apply(this,arguments)}})(k);var mb=0;for(var i=0;i<60*22;i++){N.update(1/60);if(i===60*11)e.hp=e.max*.4;mb=Math.max(mb,R.B.length);if(R.paused||R.choosing){R.paused=false;R.choosing=0}}for(var k in O)A[k]=O[k];var ty={};R.E.forEach(q=>{if(!q.dead&&!q.mini)ty[q.t||q.ty||q.k]=1});e.dead=1;R.mini=null;return JSON.stringify({at:seen,balas:mb,esb:Object.keys(ty).slice(0,6)})}""",m)
            print(m,r,errs[n0:n0+2])
        await b.close()
asyncio.run(main())
