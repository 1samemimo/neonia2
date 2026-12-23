import asyncio,io,sys
from playwright.async_api import async_playwright
from PIL import Image
exec(open('/home/claude/tests/pelea.py').read().split('async def m')[0].split('AUTO=')[1].join(['AUTO=','']))
U,OUT=sys.argv[1:3];IDS=[int(x) for x in sys.argv[3].split(',')]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();I=[]
        pg=await b.new_page(viewport={'width':402,'height':640});er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(700)
        try:await pg.click('#bt',timeout=1500)
        except Exception:pass
        await pg.wait_for_timeout(5000)
        await pg.evaluate("()=>{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1});N.S.seen=N.S.seen||{};N.S.seen.tut=1;N.S.opts.luz=1;N.S.opts.gfx=3;N.levelUp=function(ch){N.applyChoice(ch[0]);SFX.duck(false)}}");await pg.evaluate(AUTO)
        for st in IDS:
            await pg.evaluate("(st)=>{N.debug.startCount({stage:st,hero:'nova',risk:0,players:1})}",st);await pg.wait_for_timeout(400);await pg.wait_for_function("(st)=>N.R&&N.R.P&&N.scr=='game'&&N.R.si===st",arg=st,timeout=20000);await pg.wait_for_timeout(1500)
            await pg.evaluate("()=>{N.R.P.hp=N.R.P.max=99999;N.R.t=70}");await pg.wait_for_timeout(2600);I.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        n=len(I);co=min(5,n);ro=(n+co-1)//co;o=Image.new('RGB',(402*co,640*ro))
        for k,i in enumerate(I):o.paste(i,(402*(k%co),640*(k//co)))
        o.save(OUT);print(o.size,er[:3]);await b.close()
asyncio.run(m())
