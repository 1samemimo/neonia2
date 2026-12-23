import asyncio,base64,sys
from playwright.async_api import async_playwright
JS=r"""(what)=>{var K=2,bg='#3a3058',c=document.createElement('canvas'),g=c.getContext('2d');function cell(list,cw,ch,cols,fn){c.width=cols*cw*K;c.height=Math.ceil(list.length/cols)*ch*K;g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);list.forEach(function(q,i){var x=(i%cols)*cw*K,y=Math.floor(i/cols)*ch*K,im=null;try{im=fn(q)}catch(e){g.fillStyle='#f00';g.fillRect(x+4,y+4,8,8);return}
 if(im){g.drawImage(im,x+Math.round((cw-im.width)/2)*K,y+(ch-im.height-9)*K,im.width*K,im.height*K)}g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(q.n||q,x+3,y+ch*K-4)})}
 if(what==='heroes'){var L=[];N.HEROES.forEach(function(h){[['idle',0],['run',0],['run',2],['run',4],['atk',1],['spc',1],['hit',0]].forEach(function(a){L.push({h:h.id,a:a[0],f:a[1],n:h.id+' '+a[0]+a[1]})})});cell(L,72,72,14,function(q){return N.heroF(q.h,q.a,q.f,0)})}
 if(what==='enemigos'){var L=Object.keys(N.EST);cell(L,48,46,13,function(q){return N.enF(q,0)})}
 if(what==='jefes'){var L=Object.keys(N.BOSS.D);cell(L,150,130,6,function(q){var d=N.BOSS.D[q],a=d.art||q;return EN.B[a]?EN.frame(a,0,''):EN.EL&&EN.EL[a]?N.eliteF(a,0):CH.D[a]?N.bossF(a,'idle',0):EN.frame(a,0,'')})}
 return c.toDataURL()}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file:///home/claude/work/pub/arte.html');await pg.wait_for_timeout(1200)
        for w in sys.argv[1:] or ['heroes','enemigos','jefes']:
            d=await pg.evaluate(JS,w);open('hoja_%s.png'%w,'wb').write(base64.b64decode(d.split(',')[1]))
        await b.close()
asyncio.run(main())
