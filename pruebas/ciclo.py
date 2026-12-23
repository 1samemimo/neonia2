import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U='/home/claude/work/estilo/b.html';OUT='/home/claude/work/estilo/ciclo.png'
JS="""(ids)=>{var S=[],er=[];ids.forEach(function(id){[0,100,1,101,2,102,3,103,4,104,5,105].forEach(function(ix){try{var c=N.AE.fr(id,ix,'',0);S.push([id,ix,c.toDataURL()])}catch(e){er.push(id+ix+e.message);S.push([id,ix,null])}})});return{S:S,er:er}}"""
ALL="""()=>Object.keys(EN.E).filter(id=>EN.E[id].ae&&!EN.E[id].hero)"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(1300);ids=await pg.evaluate(ALL);sel=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else ids
        R=await pg.evaluate(JS,sel);print(len(ids),'errores',R['er'][:10],er[:3]);await b.close()
    K=2;rows=[];row=[]
    for id,ix,d in R['S']:
        row.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA') if d else Image.new('RGBA',(8,8)));
        if len(row)==12:rows.append(row);row=[]
    CW=max(i.width for r in rows for i in r)*K+4;H=[max(i.height for i in r)*K+4 for r in rows];cols=2;half=(len(rows)+1)//2
    o=Image.new('RGB',(CW*12*cols+20,max(sum(H[:half]),sum(H[half:]))),(58,48,82))
    for k,r in enumerate(rows):
        c=0 if k<half else 1;y=sum(H[:k]) if c==0 else sum(H[half:k])
        for j,i in enumerate(r):
            q=i.resize((i.width*K,i.height*K),0);o.paste(q,(c*(CW*12+20)+j*CW,y+H[k]-q.height),q)
    o.save(OUT);print(o.size)
asyncio.run(main())
