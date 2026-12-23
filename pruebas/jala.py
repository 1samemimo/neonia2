"""Menú: al deslizar o rebotar, el fondo no cambia de tamaño. uso: jala.py URL"""
import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':720},is_mobile=True,has_touch=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));p.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
    await p.goto(sys.argv[1]);await p.wait_for_timeout(1300);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.go('menu')}");await p.wait_for_timeout(2500);ims=[]
    print(await p.evaluate("[getComputedStyle(document.getElementById('ui')).overscrollBehaviorY,getComputedStyle(document.body).overscrollBehaviorY]"))
    for k,y in enumerate((0,37,160,'max',-140)):
      if y==-140:
        await p.evaluate("()=>{var u=document.getElementById('ui');u.scrollTop=0;Object.defineProperty(u,'scrollTop',{configurable:true,get:()=>-140,set:()=>{}});[...u.children].forEach(e=>e.style.transform='translateY(140px)')}")
      else:await p.evaluate("(y)=>{var u=document.getElementById('ui');u.scrollTop=y==='max'?99999:y}",y)
      await p.wait_for_timeout(500);f=f'/tmp/jl{k}.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
    w,h=ims[0].size;o=Image.new('RGB',(w*5,h))
    for i,m in enumerate(ims):o.paste(m,(i*w,0))
    o.save('/home/claude/tests/jala.png');print(er);await b.close()
asyncio.run(main())
