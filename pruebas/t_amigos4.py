# capturas finas: aviso y golpe de los ataques retocados
import asyncio,importlib.util
from playwright.async_api import async_playwright
from PIL import Image
sp=importlib.util.spec_from_file_location('a2','/home/claude/tests/t_amigos2.py');src=open(sp.origin).read().replace('asyncio.run(main())','');ns={};exec(src,ns);boot=ns['boot'];OUT=ns['OUT']
async def main():
    errs=[];shots=[]
    async with async_playwright() as p:
        async def snap(pg,n):
            f=OUT+'v4_'+n+'.png';await pg.screenshot(path=f);shots.append(f)
        b,pg=await boot(p,'bb',errs)
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'grafica'},2);0")
        await pg.wait_for_function("N.R.boss&&document&&true");await pg.wait_for_timeout(1290);await snap(pg,'graf_on')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'jalar'},1);0");await pg.wait_for_timeout(700);await snap(pg,'jalar_aviso');await pg.wait_for_timeout(700);await snap(pg,'jalar_on');await b.close()
        b,pg=await boot(p,'saul',errs)
        await pg.evaluate("CL();N.R.boss.hp=N.R.boss.max*.3;N.R.boss.ph=2;0");await pg.wait_for_timeout(3200)
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'kukulcan'},3);0");await pg.wait_for_timeout(950);await snap(pg,'kuku_aviso');await pg.wait_for_timeout(900);await snap(pg,'kuku_on')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'piedrota'},2);0");await pg.wait_for_timeout(800);await snap(pg,'roca1');await pg.wait_for_timeout(350);await snap(pg,'roca2')
        await pg.evaluate("CL();N.BOSS.run(N.R.boss,{n:'jarana'},2);0");await pg.wait_for_timeout(1000);await snap(pg,'jarana');await b.close()
    print('ERRORES',len(errs),errs[:4]);S=Image.new('RGB',(520*4,700*2))
    for i,f in enumerate(shots):S.paste(Image.open(f).convert('RGB').crop((0,250,780,1300)).resize((520,700)),((i%4)*520,(i//4)*700))
    S.save(OUT+'hoja_fino.png')
asyncio.run(main())
