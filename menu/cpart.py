# compañeros en la partida: captura cercana de cada uno con su héroe, y tira de cuadros mini
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=3);pg=await ctx.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(900)
    # tira de minis: reposo 0 y 3, correr 0-5, gracia 0-5
    r=await pg.evaluate("""()=>{var Z=3,C=N.COMPAS,d=document.createElement('canvas');d.width=14*37*Z/ (1);d.height=15*38*Z;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#33285a';g.fillRect(0,0,d.width,d.height);C.L.forEach((q,i)=>{var S=[['idle',0],['idle',3]];for(var f=0;f<6;f++)S.push(['run',f]);for(f=0;f<6;f++)S.push(['gracia',f]);S.forEach((s,j)=>{var c=C.cuadro(q.id,s[0],s[1],1);if(c)g.drawImage(c,j*37*Z,i*38*Z,36*Z,36*Z)})});return [d.toDataURL('image/png'),C.ARTE.err||null]}""")
    import base64;open(OUT+'_minis.png','wb').write(base64.b64decode(r[0].split(',')[1]));print('err arte',r[1])
    await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.COMPAS.da('tlacuache');N.COMPAS.S().on='tlacuache';N.UI.startCount({stage:0,hero:'nova',risk:4,players:1,pacts:[]});0");await pg.wait_for_timeout(9000)
    im=[]
    for k in ('tlacuache','xolo','quetzal','alebrije','camellito','calaquita'):
        await pg.evaluate("k=>{var C=N.COMPAS;C.da(k);C.S().on=k;var c=(C.mio&&C.mio())||null;var R=N.R;for(var q in R){if(R[q]&&R[q].id&&C.BY[R[q].id]&&R[q].an!=null){R[q].id=k}}if(R.cps)R.cps.forEach(z=>z.id=k)}",k);await pg.wait_for_timeout(700)
        s=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB');W,H=s.size;im.append(s.crop((W//2-260,H//2-330,W//2+260,H//2+130)))
    S=Image.new('RGB',(3*530,2*470));[S.paste(q,((i%3)*530,(i//3)*470)) for i,q in enumerate(im)];S.save(OUT+'_partida.png');print(er[:4]);await b.close()
asyncio.run(main())
