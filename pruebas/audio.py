import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=await b.new_page(viewport={'width':844,'height':390});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='warning' and 'sica' in m.text else None)
        await pg.goto('http://localhost:8766/neonia2.html');await pg.wait_for_timeout(1500)
        r=await pg.evaluate("""async()=>{var o={},names=Object.keys(SFX.partituras);for(const n of names){var b=await SFX.hornea(n,34,1),d=b.getChannelData(0),pk=0,sg=[];for(var k=0;k<8;k++){var s=0,a=Math.floor(d.length*k/8),z=Math.floor(d.length*(k+1)/8);for(var i=a;i<z;i++){s+=d[i]*d[i];pk=Math.max(pk,Math.abs(d[i]))}sg.push(+(20*Math.log10(Math.sqrt(s/(z-a))+1e-6)).toFixed(1))}o[n]=[+pk.toFixed(2),sg.join(' ')]}return o}""")
        for k,v in r.items():print(k,v)
        await pg.click('#bt');await pg.wait_for_timeout(4200)
        print(await pg.evaluate("""async()=>{N.S.opts.voz=.9;var t=N.STORY.CH[0].pre[0][1],id=N.VOZ.id('op',t);var d=await N.VOZ.di('op',t);var A=SFX._ctx();return [id,d,A.state,N.VOZ.hablando(),N.VOZ.id('mia','¡No seas groserooo!'),N.VOZ.id('saul','Simón'),N.VOZ.id('badbuncio','Mimimi'),N.VOZ_IDS.length]}"""))
        print('todas cargan:',await pg.evaluate("""async()=>{var ok=0,mal=[];for(const i of N.VOZ_IDS){try{var r=await fetch('voz/'+i+'.mp3');await SFX._ctx().decodeAudioData(await r.arrayBuffer());ok++}catch(e){mal.push(i)}}return [ok,mal]}"""))
        await pg.evaluate("void(N.S.seen.news=1,N.S.seen.tut=1,N.S.story={pre:{},frag:{}},N.R=null,N.debug.show('game'),N.startRun({stage:0,hero:'nova',risk:1,pacts:[]}))");await pg.wait_for_timeout(1500)
        print('intro',await pg.evaluate("[document.querySelector('.stBox p')&&document.querySelector('.stBox p').textContent.slice(0,40),N.VOZ.hablando()]"))
        print(er[:5]);await b.close()
asyncio.run(main())
