"""todos los bichos a tamaño real de iPhone sobre el piso de una zona. python3 -P hojaesp.py URL out"""
import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1400,'height':900});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.go('menu')}");await p.wait_for_timeout(1500)
    await p.evaluate("N.levelUp=function(ch){N.applyChoice(ch[0])};N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})");await p.wait_for_timeout(6000)
    r=await p.evaluate("""async()=>{var ids=Object.keys(EN.E).filter(k=>N.EST[k]&&!EN.E[k].oculto);var W=14,CW=84,CH=92;var c=document.createElement('canvas');c.width=W*CW;c.height=Math.ceil(ids.length/W)*CH;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#1d1a34';g.fillRect(0,0,c.width,c.height);
     var L=[];for(var i=0;i<ids.length;i++){var x=(i%W)*CW,y=Math.floor(i/W)*CH;g.fillStyle=(i%W+Math.floor(i/W))%2?'#221f3c':'#1a1730';g.fillRect(x,y,CW,CH);var s=null;for(var t=0;t<4&&!s;t++){try{s=(N.ESB&&N.ESB.src&&N.ESB.src({t:ids[i],f:1,st:'',ver:1,x:0,y:0},1))||N.enF(ids[i],1,'',null,1)}catch(e){L.push(ids[i]+':'+e.message);break}}
      if(!(s&&s.width))L.push('falta '+ids[i]);if(s&&s.width){L.push([ids[i],s.width,s.height]);var k=Math.min(1,CW/s.width,(CH-14)/s.height);g.drawImage(s,Math.round(x+CW/2-s.width*k/2),Math.round(y+CH-14-s.height*k),s.width*k,s.height*k)}g.fillStyle='#b8b0e0';g.font='9px monospace';g.fillText(ids[i].slice(0,13),x+3,y+CH-3)}
     return[c.toDataURL(),ids.length,L.slice(0,6)]}""")
    import base64;open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1],r[2],er[:3]);await b.close()
asyncio.run(main())
