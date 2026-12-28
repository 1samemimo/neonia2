"""cápsulas y perfil en el motor de Safari"""
import sys,time;sys.path.insert(0,"/home/claude/tests")
from saf import Saf
U,O=sys.argv[1],sys.argv[2];s=Saf()
try:
    s.go(U);time.sleep(3)
    s.js("window.__e=[];window.onerror=function(m){__e.push(String(m))};document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.cta={nv:9};N.GACHA.S().f=20;N.COMPAS.da('xolo');N.go('menu')");time.sleep(3);s.shot(O+'_0.png')
    s.js("N.go('gacha')");time.sleep(3);s.shot(O+'_1.png');s.js("document.querySelector('.gcB.dz').click()");time.sleep(4);s.shot(O+'_2.png');time.sleep(5);s.shot(O+'_3.png')
    for i in range(12):
        s.js("var b=document.querySelector('.gcSk');if(b)b.click()");time.sleep(.6)
        if s.js("return !!document.querySelector('.gcZ')"):break
        time.sleep(2.2)
    time.sleep(1);s.shot(O+'_4.png');s.js("document.querySelector('.gcZ .rrow .nav').click();N.go('perfil')");time.sleep(3);s.shot(O+'_5.png')
    print(s.js("return JSON.stringify([N.CAPS.err,N.CUENTA.err,N.COMPAS.err,N.GACHA.S().n,window.__e])"))
finally:
    try:s.fin()
    except Exception:pass
