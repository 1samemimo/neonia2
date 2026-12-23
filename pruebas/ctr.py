"""contratos: pantalla, menú y cada contrato jugado por un robot. python3 -P ctr.py URL W H out id,id"""
import asyncio,sys
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,W,H,O,IDS=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5].split(',')
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<1000);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append(m.text[:200]) if m.type in('warning','error') and 'GL' not in m.text else None)
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}");await p.wait_for_timeout(2600)
    ims=[]
    async def foto(n):
        await p.screenshot(path='/tmp/ctr.png');i=Image.open('/tmp/ctr.png').convert('RGB');k=(320 if W<H else 560)/i.width;i=i.resize((int(i.width*k),int(i.height*k)));ImageDraw.Draw(i).text((4,4),n,fill=(255,230,90));ims.append(i)
    await foto('menu');await p.evaluate("()=>N.go('contratos')");await p.wait_for_timeout(1500);await foto('lista')
    for id in IDS:
        await p.evaluate("(id)=>N.CONTRATOS.juega(id)",id)
        try:await p.wait_for_selector('.ctP button',timeout=20000)
        except Exception as e:print(id,'NO ABRE',er[-3:]);continue
        await p.wait_for_timeout(700)
        if id==IDS[0]:await foto(id)
        await p.click('.ctP button')
        await p.evaluate("()=>{clearInterval(window.__iv);var a=0;window.__iv=setInterval(()=>{var R=N.R;if(!R||!R.ctr||R.ctr.st!=='juego')return;var P=R.P,C=R.ctr,q=C.q;a+=.05;var b=null;if(q.k==='prende'||q.k==='monedas'){var d=1e9;C.pts.forEach(z=>{if(z.on)return;var e=Math.hypot(z.x-P.x,z.y-P.y);if(e<d){d=e;b=z}})}if(b){P.x+=(b.x-P.x)*.12;P.y+=(b.y-P.y)*.12}else{P.x+=Math.cos(a)*2.4;P.y+=Math.sin(a)*2.4}if(q.id!=='golpes')P.hp=Math.max(P.hp,P.max*.9)},33)}")
        for w in (5000,9000):await p.wait_for_timeout(w);await foto(id)
        q=await p.evaluate("()=>{var C=N.R&&N.R.ctr;return C?[C.st,C.n,+C.tl.toFixed(1),C.q0,C.go,N.R.E.filter(e=>!e.dead).length,N.R.P.w.map(w=>w.id+w.lv).join(' ')]:'fin'}")
        if id==IDS[-1]:
            await p.evaluate("()=>{var C=N.R.ctr;if(C.q.k==='mata')C.k0-=999;else if(C.q.k==='aguanta')C.tl=.01;else if(C.q.k==='cuenta')C.k0-=999;else if(C.q.k==='cara'){N.G.hitE(C.mv,9e9,0,0)}else C.n=999}");await p.wait_for_timeout(2600);await foto('gana')
        print(id,q);await p.evaluate("()=>{N.R&&(N.R.over=true);N.UI.OV.innerHTML='';N.R=null;N.go('contratos')}");await p.wait_for_timeout(900)
    await p.wait_for_timeout(500);await foto('despues')
    n=7 if W<H else 4;w,h=ims[0].size;o=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
    for i,m in enumerate(ims):o.paste(m,(w*(i%n),h*(i//n)))
    o.save(O);print(o.size,await p.evaluate("[N.CONTRATOS.err,N.S.ctr]"),list(dict.fromkeys(er))[:6]);await b.close()
asyncio.run(main())
