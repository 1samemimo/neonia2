import asyncio
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
        await p.goto('http://127.0.0.1:8767/t27.html');await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.chips=9000;N.S.skins={};N.HEROES.forEach(H=>N.S.owned[H.id]=1);N.go('menu')}");await p.wait_for_timeout(2500)
        F=[]
        for i,(scr,js) in enumerate([('heroes',"document.querySelector('.trj')&&document.querySelector('.trj').scrollIntoView({block:'center'})"),('heroes',"var t=document.querySelector('.trj .nav');t&&t.click();setTimeout(()=>{var q=document.querySelector('.trj');q&&q.scrollIntoView({block:'center'})},300)"),('tienda',"0"),('shop',"0")]):
            try:
                await p.evaluate("(s)=>N.debug.show(s)",scr);await p.wait_for_timeout(1200);await p.evaluate(js);await p.wait_for_timeout(1200);f=f'/tmp/fi{i}.png';await p.screenshot(path=f);F.append(Image.open(f).convert('RGB'))
            except Exception as e:print(scr,str(e)[:200])
        o=Image.new('RGB',(780*len(F),1688));[o.paste(m,(780*i,0)) for i,m in enumerate(F)];o.resize((o.width//2,844)).save('/tmp/fi.png');print(er,await p.evaluate("[N.S.skin,Object.keys(N.S.skins).length]"));await b.close()
asyncio.run(main())
