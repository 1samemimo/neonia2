# menú en el motor de Safari con la densidad del iPhone (3 puntos por pixel)
import sys,time,os,subprocess;sys.path.insert(0,"/home/claude/tests")
import saf
from saf import Saf
E=int(os.environ.get('ESC','3'))
class S3(Saf):
    def __init__(s,w=440,h=797,port=4456):
        env=dict(os.environ,DISPLAY=':78',GDK_SCALE=str(E),WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',LIBGL_ALWAYS_SOFTWARE='1',WEBKIT_DISABLE_DMABUF_RENDERER='1',GDK_BACKEND='x11',NO_PROXY='*',no_proxy='*',XDG_RUNTIME_DIR='/tmp')
        for k in('HTTP_PROXY','HTTPS_PROXY','http_proxy','https_proxy'):env.pop(k,None)
        s.x=subprocess.Popen(['Xvfb',':78','-screen','0','1800x2900x24'],stderr=subprocess.DEVNULL);time.sleep(1)
        s.d=subprocess.Popen(['WebKitWebDriver',f'--port={port}'],env=env,stderr=subprocess.DEVNULL);time.sleep(1)
        s.b=f'http://127.0.0.1:{port}'
        r=s.q('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}})
        s.id=r['sessionId'];s.q('POST',f'/session/{s.id}/window/rect',{'width':w,'height':h})
if __name__=='__main__':
    U,O,L=sys.argv[1],sys.argv[2],sys.argv[3].split(',');s=S3()
    try:
        s.go(U);time.sleep(4);s.shot(O+'_portada.png')
        s.js("window.__e=[];window.onerror=function(m){__e.push(String(m))};document.querySelector('#bt').click();N.S.seen={tut:1,m_taller:1,m_amigos:1};N.S.newsSeen=N.NEWS&&N.NEWS.ver;N.S.st.runs=14;N.S.chips=12480;N.S.lastStage=2;N.go('menu')");time.sleep(3)
        print(s.js("return JSON.stringify([innerWidth,innerHeight,devicePixelRatio])"))
        for k in L:
            s.js("document.querySelectorAll('.newsov').forEach(function(e){e.remove()});N.go('%s')"%k);time.sleep(2.4);s.shot(O+'_'+k+'.png')
        print(s.js("return JSON.stringify([window.__e,N.INTERFAZ&&N.INTERFAZ.err,N.PORTADA&&N.PORTADA.err])"))
    finally:
        try:s.fin()
        except Exception:pass
