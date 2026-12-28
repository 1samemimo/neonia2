"""la rosca en teléfono: python3 -P rosca.py URL outbase"""
import asyncio,sys
from playwright.async_api import async_playwright
U,O=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:400]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1,cine:1};N.S.newsSeen=N.NOV;N.S.st.runs=20;}");await p.wait_for_timeout(1500);await p.evaluate("N.go('estelar')");await p.wait_for_timeout(3500);await p.screenshot(path=O+'_cartel.png')
    await p.evaluate("""()=>{N.levelUp=function(ch){N.applyChoice(ch[0])};window.__iv=setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max},150);var i=N.STAGES.findIndex(s=>s.id==='temporada');N.debug.startCount({stage:i,hero:'nova',risk:1,players:1})}""")
    await p.wait_for_timeout(5000);await p.evaluate("()=>{var R=N.R;['chancla','rayo'].forEach(id=>{if(N.WEAP[id])R.P.w.push({id:id,lv:4,cd:0,ev:0})});R.t=21}");await p.wait_for_timeout(9000);await p.screenshot(path=O+'_f1.png')
    async def ataque(n,ph,w,tag):
        await p.evaluate("""([n,ph])=>{var R=N.R,e=R.boss;if(!e)return;R._rz=[];if(e.ph!==ph){e.ph=ph;e.hp=e.max*[1,.6,.3][ph-1]}e.trans=0;e.hide=0;e.tired=0;e.act=null;e.av=null;e.q=[];e.dash=0;e.pt=99;N.BOSS.run(e,n,ph)}""",[n,ph])
        await p.wait_for_timeout(w);await p.screenshot(path=f'{O}_{tag}.png')
    print(await p.evaluate("[N.R.boss&&N.R.boss.bid,N.R.arena&&N.R.arena.esc,N.TEMPORADA.err,N.R.t]"))
    await ataque('rfruta',1,2600,'fruta')
    await ataque('rcuchillo',2,3200,'cuchi');await p.wait_for_timeout(2600);await p.screenshot(path=O+'_oro.png')
    await ataque('rcerca',2,2300,'cerca');await ataque('rchoco',3,4200,'choco')
    r=await p.evaluate("""()=>{var R=N.R,e=R.boss,i;e.pt=1;e.hide=0;e.q=[];R._rz=[];for(i=0;i<3600;i++){R.P.hp=R.P.max;R.paused=false;R.choosing=false;if(i%3==0){var o=(R._rz||[]).find(z=>z.k==='oro');if(o){R.P.x=o.x;R.P.y=o.y}N.G.hitE(e,e.max*.0012,0,0,'#fff')}try{N.update(1/30)}catch(x){return['EXC',String(x.stack).slice(0,400)]}if(R.won||!R.boss)break}return[i,R.won,e.ph,N.TEMPORADA.err,JSON.stringify(N.S.temp)]}""");print(r)
    await p.wait_for_timeout(9000);await p.screenshot(path=O+'_fin.png');print(await p.evaluate("[N.scr,JSON.stringify(N.S.temp),(document.querySelector('.teR')||{}).innerText]"),er[:4]);await b.close()
asyncio.run(main())
