import asyncio,sys,collections
from playwright.async_api import async_playwright
async def main():
    U,si=sys.argv[1],int(sys.argv[2]) if len(sys.argv)>2 else 1
    src=open(U).read().split('\n');mod={};cur='?'
    import re
    for i,l in enumerate(src):
        m=re.match(r'^/\* ?NEONIA[^a-zA-Z0-9]*(.{0,34})',l)
        if m:cur=m.group(1)
        mod[i]=cur
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':402,'height':874},device_scale_factor=3,has_touch=True,is_mobile=True);pg=await c.new_page();await pg.add_init_script("window.__NO_DIRECTO=1")
        await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4800)
        await pg.evaluate("""async(si)=>{N.S.seen.news=1;N.S.seen.tut=1;N.STORY.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.R.P.xp=0;N.R.choosing=false};N.go('game',()=>N.startRun({stage:si,hero:'nova',risk:1,pacts:[]}));await new Promise(r=>setTimeout(r,2500));var R=N.R,P=R.P;P.hp=P.max=1e7;R.t=40;var T=R.S.base,i=0;while(R.E.length<90&&i++<300){var a=Math.random()*6.28;N.G.spawn(T[i%T.length],P.x+Math.cos(a)*150,P.y+Math.sin(a)*150)}}""",si)
        s=await c.new_cdp_session(pg);await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{'interval':200});await s.send('Profiler.start')
        await pg.evaluate("async()=>{for(var k=0;k<140;k++){N.update(1/60);N.render(performance.now()/1000);N.present();if(k%10===0)await new Promise(r=>setTimeout(r,0))}}")
        P=(await s.send('Profiler.stop'))['profile'];N={n['id']:n for n in P['nodes']};par={}
        for n in P['nodes']:
            for ch in n.get('children',[]):par[ch]=n['id']
        self=collections.Counter();tot=collections.Counter();cnt=collections.Counter(P['samples']);T=len(P['samples'])
        for i,k in cnt.items():
            n=N[i];f=n['callFrame'];
            def nm(f):return f"{f['functionName'] or '(anon)'} @{mod.get(f['lineNumber'],'-')}:{f['lineNumber']+1}"
            nat=f['lineNumber']<0
            seen=set();j=i;first=None
            while j in par or j in N:
                g=N[j]['callFrame']
                if g['lineNumber']>=0:
                    x=nm(g)
                    if first is None:first=x
                    if x not in seen:seen.add(x);tot[x]+=k
                if j not in par:break
                j=par[j]
            self[(first or f['functionName'])]+=k
        print('SELF (con nativos dentro)');[print(f'{100*v/T:5.1f}%  {k}') for k,v in self.most_common(28)]
        print('TOTAL');[print(f'{100*v/T:5.1f}%  {k}') for k,v in tot.most_common(46)]
        await b.close()
asyncio.run(main())
