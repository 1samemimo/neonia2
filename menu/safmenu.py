# menú en el motor de Safari
import sys,time;sys.path.insert(0,"/home/claude/tests")
from saf import Saf
U,O,L=sys.argv[1],sys.argv[2],sys.argv[3].split(',');s=Saf()
try:
    s.go(U);time.sleep(3);s.shot(O+'_portada.png')
    s.js("window.__e=[];window.onerror=function(m){__e.push(String(m))};document.querySelector('#bt').click();N.S.seen={tut:1,m_taller:1,m_amigos:1};N.S.newsSeen=N.NEWS&&N.NEWS.ver;N.S.st.runs=14;N.S.chips=12480;N.S.lastStage=2;N.go('menu')");time.sleep(2.5)
    print(s.js("return JSON.stringify([innerWidth,innerHeight,devicePixelRatio,navigator.userAgent])"))
    for k in L:
        s.js("document.querySelectorAll('.newsov').forEach(function(e){e.remove()});N.go('%s')"%k);time.sleep(1.8);s.shot(O+'_'+k+'.png')
    print(s.js("return JSON.stringify([window.__e,N.INTERFAZ&&N.INTERFAZ.err,N.PORTADA&&N.PORTADA.err])"))
finally:
    try:s.fin()
    except Exception:pass
