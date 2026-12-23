import asyncio,base64,os
from playwright.async_api import async_playwright
O=[('menu','Menú'),('barrio','Barrio Neón'),('tianguis','Tianguis'),('azoteas','Azoteas'),('metro','Metro'),('nube','La Nube'),('feria','Feria'),('panteon','Panteón'),('arena','Arena'),('fabrica','Tortillería'),('canales','Xochimilco'),('estadio','Estadio'),('piramide','Pirámide'),('lab','Laboratorio'),('planta','Planta'),('nucleo','Núcleo'),('jefe_badbuncio','Kevin'),('jefe_mia','Mia'),('jefe_saul','Saúl')]
os.makedirs('/home/claude/work/mus',exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('http://localhost:8766/neonia2.html');await pg.wait_for_timeout(1200)
        for i,(k,n) in enumerate(O):
            d=await pg.evaluate("""async(k)=>{var P=SFX.partituras[({jefe_badbuncio:'norte',jefe_mia:'kawaii',jefe_saul:'jarana'})[k]||k];var b=await SFX.hornea(k,k==='menu'?22:30,2),d=b.getChannelData(0),q=new Int16Array(d.length);for(var i=0;i<d.length;i++)q[i]=Math.max(-1,Math.min(1,d[i]*.7))*32767;var u=new Uint8Array(q.buffer),s='';for(i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}""",k)
            open(f'/home/claude/work/mus/{i:02d}.raw','wb').write(base64.b64decode(d))
        await b.close()
asyncio.run(main())
