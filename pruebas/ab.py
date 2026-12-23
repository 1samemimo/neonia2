import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
SETS={'heroes':"['nova','volt','kumo','pixa','brinco','zafira','turbo','glitchy','bombo','grafi','lupe','xolo','pomeo','papitas'].map(function(h){return ['H',h]})",
'enemigos':"['bitito','veloz','zumbi','tanque','escupin','embestidor','rata','mosco','vela','calaverita','luchadorcito','ajolotito','nanobot','popup','jarrito','globo'].map(function(h){return ['E',h]})",
'jefes':"['rudo','mariachi','toro','rataMetro','alebrije','catrina','bache','ajolote'].map(function(h){return ['R',h]})"}
JS="""(L)=>L.map(function(q){try{var c=q[0]==='H'?N.heroF(q[1],'idle',0,0):q[0]==='E'?N.enF(q[1],0):q[0]==='M'?(EN.EL&&EN.EL[q[1]]?N.eliteF(q[1],0):EN.frame(q[1],0,'')):N.retratoJefe(q[1],96);var k=document.createElement('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);return k.toDataURL()}catch(e){return null}})"""
async def main():
    sets=sys.argv[2].split(',');K=int(sys.argv[3]) if len(sys.argv)>3 else 3
    vs=sys.argv[1].split(',')
    async with async_playwright() as p:
        b=await p.chromium.launch();R=[]
        for v in vs:
            pg=await b.new_page();await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
            await pg.goto('file:///home/claude/work/estilo/'+v+'.html');await pg.wait_for_timeout(1300);row=[]
            for s in sets:
                row+=[Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA') if d else None for d in await pg.evaluate('(function(){return ('+JS+')('+SETS[s]+')})()')]
            R.append([i for i in row if i]);await pg.close()
        await b.close()
    W=sum(i.width for i in R[0])*K+8*len(R[0]);H=max(i.height for i in R[0])*K+16;o=Image.new('RGB',(W,H*len(R)),(52,42,74))
    for j,row in enumerate(R):
        x=4
        if j%2:o.paste((36,32,58),(0,j*H,W,(j+1)*H))
        for i in row:
            q=i.resize((i.width*K,i.height*K),0);o.paste(q,(x,(j+1)*H-8-q.height),q);x+=q.width+8
    o.save('/home/claude/work/estilo/ab_'+'_'.join(sets)+'.png');print(o.size)
asyncio.run(main())
