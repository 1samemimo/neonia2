import asyncio,sys,json;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[]
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        r=await pg.evaluate("""()=>{T.start(0);var R=N.R;var strict=JSON.parse(JSON.stringify(N.J2.OWN));R.t=598;T.step(5);var b=R.boss;
          /* control: el módulo 'permite' veloz; el verificador usa la lista estricta y debe marcarlo */
          N.J2.OWN.bache.push('veloz');var chk=T.check,OW=N.J2.OWN;T.check=function(){N.J2.OWN=strict;chk();N.J2.OWN=OW};N.G.spawn('veloz',R.P.x+60,R.P.y,{force:1});T.step(1);var con=JSON.stringify(T.viol);
          OW.bache.pop();T.viol={};T.step(1);var a=JSON.stringify(T.viol);
          /* campear: quieto con el jefe vivo → deben llegar conitos, no veloces */
          T.still=1;var tipos={};T.step(25,()=>{R.E.forEach(e=>{if(!e.dead&&e!==b)tipos[e.t]=1})});T.still=0;
          return{control_detecta:con,sin_permiso:a,campeando:Object.keys(tipos),viol:T.viol,found:R.found}}""")
        print(json.dumps(r,ensure_ascii=False));print('ERRORES',errs);await b.close()
asyncio.run(main())
