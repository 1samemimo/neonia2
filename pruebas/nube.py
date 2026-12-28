"""perfil de punta a punta contra un relevo local: crear, abrir en otro aparato, cambiar clave, copia en archivo, borrar"""
import asyncio,sys,json
from playwright.async_api import async_playwright
U,RL,OUT=sys.argv[1],sys.argv[2],sys.argv[3]
INI="()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=9;N.S.cta={nv:9};N.go('menu')}"
async def ap(b):
    c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True);await c.add_init_script(f'window.__NEO_RELAYS=["{RL}"]');p=await c.new_page();p.er=[];p.on('pageerror',lambda e:p.er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate(INI);await p.wait_for_timeout(1500);await p.mouse.click(196,400);await p.wait_for_timeout(1500);return p
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();A=await ap(b)
    await A.evaluate("()=>{N.S.chips=5555;N.COMPAS.da('xolo',2);N.CUENTA.daFondo('luna');N.save()}")
    await A.click('.ctaM');await A.wait_for_timeout(1500);await A.click('text=Proteger mi avance');await A.wait_for_timeout(300);await A.fill('#ctaN','Prueba Uno');await A.fill('#ctaK','123456');await A.click('.ctaGo');await A.wait_for_timeout(300);print('clave facil:',await A.inner_text('.pfm'))
    await A.fill('#ctaK','');await A.click('.ctaIn');k=await A.input_value('#ctaK');print('clave:',k);await A.click('.ctaGo');await A.wait_for_selector('.ctaOk',timeout=20000);await A.wait_for_timeout(300);await A.screenshot(path=OUT+'_0.png');await A.click('text=Ya la guardé');await A.wait_for_timeout(500);await A.evaluate("document.querySelector('#ui').scrollTop=250");await A.wait_for_timeout(300);await A.screenshot(path=OUT+'_1.png');print('A:',await A.evaluate("[N.CUENTA.estado(),N.PERFIL.copias]"))
    B=await ap(b);print('B antes:',await B.evaluate("[N.S.chips,N.COMPAS.lv('xolo')]"));await B.evaluate("N.CUENTA.crear('entrar')");await B.wait_for_timeout(200);await B.fill('#ctaN','prueba uno');await B.fill('#ctaK','otra-clave-9');await B.click('.ctaGo');await B.wait_for_timeout(4000);print('mala:',await B.inner_text('.pfm'));await B.fill('#ctaK',k);await B.click('.ctaGo');await B.wait_for_timeout(4500);print('B despues:',await B.evaluate("[N.S.chips,N.COMPAS.lv('xolo'),N.CUENTA.tieneF('luna'),N.PERFIL.yo&&N.PERFIL.yo.n]"));await B.screenshot(path=OUT+'_2.png')
    print('cambia mala:',await A.evaluate("N.PERFIL.cambia('nada-que-ver','nueva-clave-88')"));print('cambia:',await A.evaluate("(k)=>N.PERFIL.cambia(k,'nueva-clave-88')",k))
    C=await ap(b);print('vieja:',await C.evaluate("(k)=>N.PERFIL.entra('Prueba Uno',k,0)",k));print('nueva:',await C.evaluate("N.PERFIL.entra('Prueba Uno','nueva-clave-88',0)"),await C.evaluate("[N.S.chips,N.COMPAS.lv('xolo')]"))
    D=await ap(b);t=await A.evaluate("JSON.stringify({neonia:1,ts:Date.now(),s:Object.assign(N.PERFIL.int.mio(),{nick:'<img src=x onerror=alert(1)>','__proto__':1})})");print('copia:',repr(await D.evaluate("(t)=>N.CUENTA.lee(t)",t)),await D.evaluate("[N.S.chips,N.COMPAS.lv('xolo'),N.S.nick]"),'basura:',await D.evaluate("N.CUENTA.lee('{\"a\":1}')"))
    print('borra:',await C.evaluate("N.PERFIL.borra()"));print('ya no:',await D.evaluate("N.PERFIL.entra('Prueba Uno','nueva-clave-88',0)"))
    # se pierde el guardado principal: vuelve de la copia del día
    await D.evaluate("()=>{localStorage.setItem(N.SK+'-dia',JSON.stringify(N.S));localStorage.setItem(N.SK,'{roto')}");await D.reload();await D.wait_for_timeout(1500);print('recupera:',await D.evaluate("[N.CUENTA.recupero,N.S.chips]"))
    print([x.er for x in (A,B,C,D)],await A.evaluate("N.CUENTA.err"));await b.close()
asyncio.run(main())
