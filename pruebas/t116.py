import asyncio,json,sys
from playwright.async_api import async_playwright
# perfila bloqueos largos desde la carga hasta jugar, con CPU 4x mas lenta (celular)
URL=sys.argv[1] if len(sys.argv)>1 else 'file:///home/claude/work/pub/index.html'
PRE="""window.__lt=[];try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){__lt.push([Math.round(e.startTime),Math.round(e.duration)])})}).observe({entryTypes:['longtask']})}catch(e){}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);await ctx.add_init_script(PRE)
        pg=await ctx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        cdp=await ctx.new_cdp_session(pg);await cdp.send('Emulation.setCPUThrottlingRate',{'rate':4});await cdp.send('Profiler.enable');await cdp.send('Profiler.start')
        async def fase(n):
            r=await pg.evaluate("(function(){var a=__lt.slice();__lt.length=0;return a})()");r=[x for x in r if x[1]>150];print(n,'bloqueos>150ms:',len(r),'peor',max([x[1] for x in r] or [0]),sorted(r,key=lambda x:-x[1])[:5])
        await pg.goto(URL);await pg.wait_for_timeout(2500);await fase('carga')
        await pg.tap('#bt');await pg.wait_for_timeout(7000);await fase('portada')
        await pg.evaluate("void(N.S.seen.news=1,N.debug.show('menu'))");await pg.wait_for_timeout(4000);await fase('menu')
        await pg.evaluate("void(N.STORY.CH.forEach(function(c){N.S.story=N.S.story||{pre:{},frag:{}};N.S.story.pre[c.id]=1}),N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)},N.LOT&&(N.LOT.auto=1),N.startRun({stage:0,risk:0,pacts:[]}))");await pg.wait_for_timeout(9000);await fase('partida')
        await pg.evaluate("void(N.R.P.hp=N.R.P.max=1e6,N.R.t=448)");await pg.wait_for_timeout(9000);await fase('minijefe')
        await pg.evaluate("void(N.R.t=598)");await pg.wait_for_timeout(9000);await fase('jefe')
        pr=(await cdp.send('Profiler.stop'))['profile'];nd={n['id']:n for n in pr['nodes']};par={}
        for n in pr['nodes']:
            for c in n.get('children',[]):par[c]=n['id']
        self={};tot={};dt=pr['timeDeltas']
        for s,d in zip(pr['samples'],dt):
            f=nd[s]['callFrame'];k=f['functionName']+':'+str(f['lineNumber']+1);self[k]=self.get(k,0)+d;seen=set();x=s
            while x:
                f=nd[x]['callFrame'];k=f['functionName']+':'+str(f['lineNumber']+1)
                if k not in seen:seen.add(k);tot[k]=tot.get(k,0)+d
                x=par.get(x)
        print('SELF',[(k,round(v/1000)) for k,v in sorted(self.items(),key=lambda q:-q[1])[:14]])
        print('TOTAL',[(k,round(v/1000)) for k,v in sorted(tot.items(),key=lambda q:-q[1])[:30]])
        print('errores',er);await b.close()
asyncio.run(main())
