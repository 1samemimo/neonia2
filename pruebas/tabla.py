import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1]
INI="()=>{document.querySelector('#bt').click();N.S.seen=Object.assign(N.S.seen||{},{tut:1,cine:1,m_taller:1,m_amigos:1});N.S.newsSeen=N.NOV;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])}}"
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();errs=[];Ps=[]
        for i,(n,he,k,t,w) in enumerate([('Sam','nova',2400,600,1),('Kelvo','volt',900,420,0),('<b>Mia</b>','pomeo',3900,600,1),('tramposo','kumo',99999,60,0)]):
            c=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);p=await c.new_page();p.on('pageerror',lambda e:errs.append(str(e)[:200]));Ps.append(p)
            await p.add_init_script("window.__NEO_RELAYS=['ws://127.0.0.1:9201','ws://127.0.0.1:9202'];window.__NO_DIRECTO=1;window.__NEO_BROKERS=[]")
            await p.goto(U);await p.wait_for_timeout(1300);await p.evaluate(INI);await p.evaluate("([n,h])=>{N.S.nick=n;N.S.up={dmg:5,hp:5,spd:3,xp:5};N.S.st.runs=20;N.TABLA.juega(h)}",[n,he]);await p.wait_for_timeout(6500)
            print(n,await p.evaluate("[N.R.S.id,N.R.clasif,N.R.pacts,N.R.risk,N.R.P.max,JSON.stringify(N.S.up),N.R.daily,N.R.P.dmg||N.R.P.might]"))
            await p.evaluate("([k,t,w])=>{var R=N.R;R.paused=true;R.kills=k;R.t=t;R.lasT=t;R.P.lv=31;R.elites=4;R.won=!!w;R.wonOnce=!!w;R.paused=false;if(!w)R.over=1;N.results(!!w)}",[k,t,w]);await p.wait_for_timeout(5500);print('  ',await p.evaluate("(document.querySelector('.tabR')||{}).innerText"))
        await Ps[2].screenshot(path='/tmp/tb1.png');p=Ps[1];await p.evaluate("document.getElementById('ov').innerHTML='';N.R=null;N.go('tabla')");await p.wait_for_timeout(3000);await p.screenshot(path='/tmp/tb2.png');print(await p.evaluate("JSON.stringify(N.TABLA.L)"))
        await p.evaluate("document.querySelector('#ui').scrollTo(0,9999)");await p.wait_for_timeout(400);await p.screenshot(path='/tmp/tb3.png')
        await p.evaluate("N.go('menu')");await p.wait_for_timeout(1500);await p.screenshot(path='/tmp/tb4.png');print('err',errs);print(await p.evaluate("[1,2,3,4,5,6,7,8].map(k=>{var s=N.TABLA.semana(N.TABLA.num()+k-1);return N.STAGES[s.z].id+'/'+s.p}).join(' ')+' | '+N.TABLA.num()+' fin '+new Date(N.TABLA.fin(N.TABLA.num())).toISOString()"));await b.close()
asyncio.run(main())
