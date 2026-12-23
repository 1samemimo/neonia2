"""pelea de jefe amigo en el motor de Safari: python3 -P safj.py URL si out"""
import sys,time;sys.path.insert(0,"/home/claude/tests")
from saf import Saf
U,SI,O=sys.argv[1],int(sys.argv[2]),sys.argv[3];s=Saf()
try:
    s.go(U);time.sleep(3)
    s.js("window.__e=[];window.onerror=function(m){__e.push(String(m))};document.querySelector('#bt').click();N.S.seen={tut:1};N.S.seen.cj={bache:1,badbuncio:1,mia:1,saul:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')");time.sleep(3)
    s.js("setInterval(function(){var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max=99999},150);N.debug.startCount({stage:arguments[0],hero:'nova',risk:1,players:1})",SI);time.sleep(12)
    s.js("var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-1");time.sleep(14);s.shot(O+'_1.png') if hasattr(s,'shot') else None
    s.js("var e=N.R.boss;if(e)e.hp=e.max*.28");time.sleep(12);s.shot(O+'_2.png') if hasattr(s,'shot') else None
    print(s.js("return JSON.stringify([N.R&&N.R.boss&&N.R.boss.ph,N.HOJAS.err,N.HOJAS.falla,N.HOJAS.lista('mia',3),N.ESB.ok,N.ESB.err,window.__e])"))
finally:
    try:s.fin()
    except Exception:pass
