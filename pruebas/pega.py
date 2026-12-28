"""avisos y golpes: cuadros seguidos del jefe o minijefe. python3 -P pega.py URL si out [mini id]"""
import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
U,SI,OUT=sys.argv[1],int(sys.argv[2]),sys.argv[3];MI=sys.argv[4] if len(sys.argv)>4 else ''
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('requestfailed',lambda q:er.append('F '+q.url[-60:]));p.on('response',lambda q:er.append('4 '+q.url[-60:]) if q.status==404 else None);p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append(m.text[:200]) if m.type in('warning','error') and 'GL' not in m.text and 'readback' not in m.text and '404' not in m.text else None)
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.opts.gfx=3;N.GFX.aplica();N.go('menu')}");await p.wait_for_timeout(1500)
    await p.evaluate("""([si,mi])=>{N.levelUp=function(ch){N.applyChoice(ch[0])};setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P){R.P.hp=R.P.max=99999}},120);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}""",[SI,MI]);await p.wait_for_timeout(6500)
    await p.evaluate("([mi])=>{var R=N.R;R.miniCalled=1;if(mi){R.t=200;R.E.forEach(e=>e.dead=1);N.BOSS.spawn(mi,true)}else R.t=(R.S.bossAt||600)-2}",[MI])
    await p.wait_for_function("()=>N.R&&(N.R.boss||N.R.mini)",timeout=30000);await p.wait_for_function("()=>{var e=N.R&&(N.R.boss||N.R.mini);if(!e)return 0;window.__t0=window.__t0||N.R.t;return N.R.t>window.__t0+2.6&&!N.R.cine}",timeout=60000)
    # avanza la partida a mano: 24 cuadros desde que empieza un aviso
    r=await p.evaluate("""async()=>{var R=N.R,e=R.boss||R.mini,o=[],oU=N.update,C=[];var paso=()=>{N.update(1/30);N.render(R.t)};R.paused=false;var f=0;N.update=function(){};
      var up=(d)=>oU.call(N,d);for(var i=0;i<900&&C.length<24;i++){up(1/30);if(e.dead)break;if(!f&&(e.st==='tele')){f=1;o.push([e._gv&&e._gv.nm,e._gv&&e._gv.k,e._gv&&+e._gv.T.toFixed(2)])}if(f&&(i%2===0)){N.render(R.t);var c=N.lo,z=document.createElement('canvas'),s=300;z.width=s;z.height=s;var g=z.getContext('2d'),cm=R.cam;g.drawImage(c,Math.round(e.x-cm.x-s/2),Math.round(e.y-cm.y-s*.72),s,s,0,0,s,s);C.push(z)}}
      N.update=oU;var W=document.createElement('canvas');W.width=300*8;W.height=300*Math.max(1,Math.ceil(C.length/8));var g=W.getContext('2d');C.forEach((c,i)=>g.drawImage(c,300*(i%8),300*Math.floor(i/8)));return[o.concat([['t',R.t,'paus',!!R.paused,!!R.choosing,'pt',e.pt,'tr',e.trans,'cine',!!R.cine,'st',e.st,'hide',e.hide,C.length]]),N.GOLPE.err,W.toDataURL('image/png')]}""")
    import base64;open(OUT,'wb').write(base64.b64decode(r[2].split(',')[1]));print(r[0],r[1],er[:4]);await b.close()
asyncio.run(main())
