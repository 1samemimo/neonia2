import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
U=sys.argv[1];O=sys.argv[2];IDS=sys.argv[3].split(',') if len(sys.argv)>3 else ['badbuncio','mia','saul'];NP=int(sys.argv[4]) if len(sys.argv)>4 else 8
SI={'badbuncio':15,'mia':16,'saul':17}
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for id in IDS:
      p=await b.new_page(viewport={'width':960,'height':600});er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));p.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
      await p.goto(U);await p.wait_for_timeout(1200)
      await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.seen.cj={badbuncio:1,mia:1,saul:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
      await p.wait_for_timeout(2200);await p.evaluate("(si)=>{window.__at=[];setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P){R.P.hp=R.P.max=99999;var e=R.boss;if(e&&e.pose&&e.pose!==window.__lp){window.__lp=e.pose;window.__at.push(e.pose)}}},120);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI[id])
      await p.wait_for_timeout(9000);await p.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-1}")
      for i in range(60):
        await p.wait_for_timeout(300)
        if await p.evaluate("!!(N.R&&N.R.boss)"):break
      await p.wait_for_timeout(6500);ims=[]
      for ph in range(3):
        if ph:await p.evaluate("(k)=>{var e=N.R.boss;if(e)e.hp=e.max*k}",[1,.6,.28][ph]);await p.wait_for_timeout(4200)
        for i in range(NP//2 if ph==0 else (NP+3)//4):
          await p.wait_for_timeout(2300);f=f'/tmp/am_{id}_{ph}{i}.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
      n=3;o=Image.new('RGB',(960*n,600*((len(ims)+n-1)//n)))
      for i,m in enumerate(ims):o.paste(m,((i%n)*960,(i//n)*600))
      o.resize((o.width*2//3,o.height*2//3),Image.LANCZOS).save(f'{O}_{id}.png');print(id,await p.evaluate("[N.R.boss&&N.R.boss.ph,window.__at]"),er[:3],flush=True);await p.close()
    await b.close()
asyncio.run(main())
