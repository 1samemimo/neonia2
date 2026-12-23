import asyncio,sys,json;sys.path.insert(0,'/home/claude/work/jefes2')
import h
from h import *
src=open('/mnt/user-data/outputs/neonia2.html').read();mine=open('/home/claude/neonia/g_jefes2.js').read();assert mine in src
SIN=src.replace(mine,'')
async def run(html,ids,boot):
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
        async def rt(r):
            if r.request.url.startswith('http://neonia.test/'): await r.fulfill(body=html,content_type='text/html')
            elif r.request.url.startswith(('data:','blob:')): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',rt);await pg.goto('http://neonia.test/');await pg.wait_for_timeout(700);await pg.click('#bt');await pg.wait_for_timeout(900);await pg.evaluate(boot)
        for si in ids:
            out[si]=await pg.evaluate("""(si)=>{if(!N.J2)T.check=function(){};T.start(si);var R=N.R;R.evAt=[];R.t=(R.S.bossAt||600)-1;T.step(8);var b=R.boss;b.hp=b.max*.6;T.step(4);b.hp=b.max*.3;T.step(3);R.ev=null;var u=[],d=[];for(var i=0;i<360;i++){var t0=performance.now();if(R.choosing)R.choosing=0;R.paused=false;b.hp=Math.max(b.hp,b.max*.2);T.real.call(N,1/60);var t1=performance.now();N.render(R.t);N.g.getImageData(0,0,1,1);var t2=performance.now();u.push(t1-t0);d.push(t2-t1)}var s=a=>{a.sort((x,y)=>x-y);return[+(a[180]).toFixed(1),+(a[342]).toFixed(1)]};return{upd:s(u),dib:s(d)}}""",si)
        await b.close()
    return out
async def main():
    ids=[0,3,7,9,11]
    R={i:{'a':[],'c':[]} for i in ids}
    for rep in range(3):
        a=await run(SIN,ids,BOOT);c=await run(src,ids,BOOT)
        for i in ids: R[i]['a'].append(a[i]['upd'][0]+a[i]['dib'][0]);R[i]['c'].append(c[i]['upd'][0]+c[i]['dib'][0])
    for i in ids: print(i,'mejor mediana ms por cuadro (3 rondas)  SIN',round(min(R[i]['a']),1),' CON',round(min(R[i]['c']),1),' todas',R[i])
asyncio.run(main())
