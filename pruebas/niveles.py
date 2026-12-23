import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
U=sys.argv[1];OUT=sys.argv[2];IDX=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else list(range(15))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':640,'height':400});er=[];pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4300)
        await pg.evaluate("void(N.S.seen.news=1,N.S.seen.tut=1,N.STORY.CH.forEach(function(c){N.S.story=N.S.story||{pre:{},frag:{}};N.S.story.pre[c.id]=1}),N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)},N.LOT&&(N.LOT.auto=1))")
        ims=[]
        for i in IDX:
            await pg.evaluate("(i)=>{document.querySelectorAll('.news,.nws').forEach(function(q){q.remove()});N.S.sel=['nova','zafira','turbo','glitchy','bombo','grafi','lupe','volt','kumo','pixa','brinco','xolo','pomeo','papitas','nova'][i%15];try{N.R=null;N.debug.show('game')}catch(e){}N.startRun({stage:i,hero:N.S.sel,risk:1,pacts:[]});N.R.P.hp=N.R.P.max=1e6;N.R.t=70}",i)
            await pg.wait_for_timeout(5200);f=f'/home/claude/work/estilo/n{i}.png';await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
        print(er);await b.close()
    c=3;o=Image.new('RGB',(640*c,400*((len(ims)+c-1)//c)));[o.paste(m,((k%c)*640,(k//c)*400)) for k,m in enumerate(ims)];o.save(OUT)
asyncio.run(main())
