import asyncio,json
from playwright.async_api import async_playwright
U='/home/claude/work/pub/index.html'
JS="""()=>{var o={CH:N.STORY.CH,who:N.STORY.WHO||null,D:{},A:N.ALMAS.D};Object.keys(N.BOSS.D).forEach(k=>{var d=N.BOSS.D[k];o.D[k]={n:d.n,line:d.line,bye:d.bye,radio:d.radio,mini:d.mini}});return JSON.stringify(o)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_());await pg.goto('file://'+U);await pg.wait_for_timeout(1500);d=json.loads(await pg.evaluate(JS));json.dump(d,open('/home/claude/work/voces.json','w'),ensure_ascii=False,indent=1);await b.close()
    print(json.dumps(d['CH'],ensure_ascii=False)[:6000]);print(d['who']);print({k:(v['n'],v['bye'],v['radio'] and v['radio'][:30]) for k,v in d['D'].items()})
asyncio.run(main())
