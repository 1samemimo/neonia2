# tira en partida del héroe: arranca, corre, frena, arranca, se voltea. tirah.py URL out heroe
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];HE=sys.argv[3] if len(sys.argv)>3 else 'nova'
REC="""()=>new Promise(ok=>{var C=document.createElement('canvas'),S=72,Z=2,N0=60,co=20;C.width=co*S*Z;C.height=Math.ceil(N0/co)*S*Z;var g=C.getContext('2d');g.imageSmoothingEnabled=false;var i=0,k=0,log=[],o=N.render;
 function key(t,c){window.dispatchEvent(new KeyboardEvent(t,{key:c,code:'Key'+c.toUpperCase(),bubbles:true}));document.dispatchEvent(new KeyboardEvent(t,{key:c,code:'Key'+c.toUpperCase(),bubbles:true}))}
 N.render=function(t){var r=o.apply(this,arguments);k++;var P=N.R.P;if(k%2===0&&i<N0){if(i===3)key('keydown','d');if(i===16)key('keyup','d');if(i===30)key('keydown','d');if(i===42){key('keyup','d');key('keydown','a')}if(i===56)key('keyup','a');
  var cv=N.g.canvas,cm=N.MOT?N.MOT.cam(N.R):[N.R.cam.x,N.R.cam.y],x=Math.round(P.x-cm[0])-S/2,y=Math.round(P.y-cm[1])-S+14;g.drawImage(cv,x,y,S,S,(i%co)*S*Z,Math.floor(i/co)*S*Z,S*Z,S*Z);log.push(P.an+Math.round(P.f*10)/10);i++;if(i===N0){N.render=o;ok([C.toDataURL('image/png'),log.join(' '),N.AH.err])}}return r}})"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1100,'height':620});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1300);await pg.click('#bt');await pg.wait_for_timeout(700)
    await pg.evaluate("(h)=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.startCount({stage:0,hero:h,risk:4,players:1,pacts:[]})}",HE)
    await pg.wait_for_timeout(9500)
    await pg.evaluate("()=>{var R=N.R;R.E.length=0;R.t=5;N.G.spawn=function(){return null}}")
    r=await asyncio.wait_for(pg.evaluate(REC),60);open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(er[:2],r[1:]);await b.close()
asyncio.run(main())
