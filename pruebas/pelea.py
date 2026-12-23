# pelea.py html salida jefe:stage[:m] ... : entra a la pelea y guarda fotos seguidas + ms por cuadro
import asyncio,sys,json,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1:3];NF=int(__import__('os').environ.get('FOTOS','4'))
AUTO="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o||o.querySelector('.res:not(.lotx):not(.antx):not(.tgx)'))return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,.lvl .nav');if(b)b.click()},450);0"
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for q in sys.argv[3:]:
            z=q.split(':');id=z[0];st=int(z[1]);mini=len(z)>2 and z[2]=='m';sola=id=='mapa'
            pg=await b.new_page(viewport={'width':402,'height':720},device_scale_factor=int(__import__('os').environ.get('DPR','1')));er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(700)
            try:await pg.click('#bt',timeout=1500)
            except Exception:pass
            await pg.wait_for_timeout(5000)
            await pg.evaluate("()=>{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1});N.S.seen=N.S.seen||{};N.S.seen.tut=1;N.S.opts.luz=1;N.S.opts.gfx=3;N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false)}}")
            await pg.evaluate(AUTO)
            await pg.evaluate("(st)=>{N.debug.startCount({stage:st,hero:'nova',risk:0,players:1})}",st);await pg.wait_for_function("()=>N.R&&N.R.P&&N.scr==\"game\"",timeout=20000);await pg.wait_for_timeout(1500)
            await pg.evaluate("()=>{N.R.P.hp=N.R.P.max=99999;N.R.t=%s}"%('130' if mini or sola else '598'));
            if mini:await pg.evaluate("(id)=>{N.BOSS.spawn(id,true)}",id)
            await pg.wait_for_timeout(6500);I=[]
            for k in range(NF):
                I.append(Image.open(io.BytesIO(await pg.screenshot())));await pg.wait_for_timeout(230)
            ms=await pg.evaluate("()=>new Promise(r=>{var n=0,t0=performance.now(),L=[],u=t0;(function f(){var t=performance.now();L.push(t-u);u=t;if(++n<90)requestAnimationFrame(f);else{L.sort((a,b)=>b-a);r([Math.round((t-t0)/n*10)/10,L.slice(0,4).map(Math.round),N.R&&N.R.boss&&N.R.boss.bid,N.R&&N.R.mini&&N.R.mini.bid,N.PESO&&N.PESO.n])}})()})")
            o=Image.new('RGB',(I[0].width*NF,I[0].height));[o.paste(i.convert('RGB'),(I[0].width*k,0)) for k,i in enumerate(I)];o.save(f'{OUT}_{id}{st}.png');print(id,ms,er[:3],flush=True);await pg.close()
        await b.close()
asyncio.run(m())
