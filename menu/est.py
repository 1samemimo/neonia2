# como pant.py pero con un avance de jugador real (14 partidas, héroes abiertos, compañeros…): est.py URL OUT WxH DPR "scr[:js],scr" 
import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];W,H=[int(x) for x in sys.argv[3].split('x')];DPR=float(sys.argv[4]);L=sys.argv[5].split(';;')
JS="""()=>{var S=N.S;S.seen=S.seen||{};S.seen.tut=1;S.seen.m_taller=1;S.seen.m_amigos=1;if(N.NEWS)S.newsSeen=N.NEWS.ver;S.chips=12480;var st=S.st;st.runs=14;st.wins=4;st.kills=8412;st.bosses=5;st.time=7200;['nova','volt','kumo','brinco','lupe','pixa'].forEach(k=>{S.heroes=S.heroes||{};if(Array.isArray(S.heroes)){if(S.heroes.indexOf(k)<0)S.heroes.push(k)}else S.heroes[k]=1});['barrio','tianguis','azoteas'].forEach(k=>{S.beat[k]=2});S.lastStage=2;S.name=S.name||'Samuel';try{S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{S.story.pre[c.id]=1;S.story.frag[c.id]=1})}catch(e){}try{var C=N.COMPAS;C.L.slice(0,9).forEach((q,i)=>{C.S().lv[q.id]=1+i%5});C.S().on='tlacuache'}catch(e){}try{['primer','aguante','llave'].forEach(k=>S.ach[k]=1)}catch(e){}S.up=S.up||{};try{N.TALLER.slice(0,4).forEach((t,i)=>S.up[t.id]=i+1)}catch(e){}N.busy=0;N.save&&N.save();return JSON.stringify([st,Object.keys(S)]).slice(0,900)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=DPR,is_mobile=W<900,has_touch=W<900);pg=await ctx.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
        await pg.goto(U);await pg.wait_for_timeout(1300);await pg.click('#bt');await pg.wait_for_timeout(900)
        r=await pg.evaluate(JS)
        if '-v' in sys.argv:print(r)
        for q in L:
            s,_,j=q.partition(':')
            s,_,sc=s.partition('@')
            try:
                await pg.evaluate("s=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go(s)}",s);await pg.wait_for_timeout(1000)
                if j:print(s,await pg.evaluate(j));await pg.wait_for_timeout(700)
                if sc:await pg.evaluate("y=>{document.getElementById('ui').scrollTop=y}",int(sc));await pg.wait_for_timeout(300)
                await pg.screenshot(path='%s/%s%s.png'%(OUT,s,'_'+sc if sc else ''))
            except Exception as x:print(s,'FALLA',str(x)[:200])
        print('errores',er, await pg.evaluate("[N.INTERFAZ&&N.INTERFAZ.err,N.PORTADA&&N.PORTADA.err]"));await b.close()
asyncio.run(main())
