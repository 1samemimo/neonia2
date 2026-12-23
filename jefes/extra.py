# regresiones: jefes secretos intactos, modo infinito tras ganar, reiniciar, códice, todos los héroes contra un jefe
import asyncio,sys,json;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[]
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        print('secretos',json.dumps(await pg.evaluate("""()=>['bb','mia','saul'].map(s=>{var i=N.STAGES.findIndex(q=>q.secret===s);T.start(i);var R=N.R;T.step(48);var b=R.boss,tp={};T.step(20,()=>{R.E.forEach(e=>{if(!e.dead&&e!==b)tp[e.t]=1})});return[b&&b.bid,b&&b.ph,'jefes2 activo:',!!(N.J2.B[b&&b.bid]),Object.keys(tp)]})"""),ensure_ascii=False))
        print('infinito',json.dumps(await pg.evaluate("""()=>{T.start(0);var R=N.R;R.t=599;T.step(8);var b=R.boss;N.G.hitE(b,1e9);T.step(1);var won=R.won;R.won=false;R.inf={t:0,nm:1e9,na:1e9,ak:0};R.over=false;T.step(20);var tp={};R.E.forEach(e=>{if(!e.dead)tp[e.t]=1});return{won:won,genericos_vuelven:Object.keys(tp),jm:R.E.filter(e=>!e.dead&&e.jm).length,err:N.J2.err||null}}"""),ensure_ascii=False))
        print('mini 5:00 conserva bichos del stage',json.dumps(await pg.evaluate("""()=>{T.start(1);var R=N.R;R.t=299;T.step(12);var tp={};R.E.forEach(e=>{if(!e.dead)tp[e.t]=1});return[R.mini&&R.mini.bid,Object.keys(tp)]}"""),ensure_ascii=False))
        print('héroes',json.dumps(await pg.evaluate("""()=>N.HEROES.map((h,k)=>{T.hero=h.id;T.start([0,3,6,11,14][k%5]);var R=N.R;R.t=599;T.step(14);T.viol={};T.step(6);return h.id+':'+(R.boss&&R.boss.bid)+(Object.keys(T.viol).length?JSON.stringify(T.viol):' ok')})"""),ensure_ascii=False))
        print('códice',json.dumps(await pg.evaluate("""()=>N.CODEX.bugs().filter(b=>N.J2.MIN[b.id]).map(b=>b.n+' / '+b.w).slice(0,4).concat([N.CODEX.bugs().filter(b=>N.J2.MIN[b.id]).length])"""),ensure_ascii=False))
        print('ids originales sin tocar en jefes secretos',await pg.evaluate("['badbuncio','mia','saul'].every(k=>!N.BOSS.D[k].j2)"),'err',await pg.evaluate("N.J2.err||null"))
        print('ERRORES',[e for e in errs if 'willRead' not in e][:8]);await b.close()
asyncio.run(main())
