"""Pruebas en el motor de Safari (WebKitGTK) por WebDriver. Uso: from saf import Saf"""
import json,os,subprocess,time,urllib.request,base64
class Saf:
    def __init__(s,w=390,h=780,port=4455):
        env=dict(os.environ,DISPLAY=':77',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',LIBGL_ALWAYS_SOFTWARE='1',WEBKIT_DISABLE_DMABUF_RENDERER='1',MESA_SHADER_CACHE_DISABLE='true',GDK_BACKEND='x11',NO_PROXY='*',no_proxy='*',XDG_RUNTIME_DIR='/tmp')
        for k in('HTTP_PROXY','HTTPS_PROXY','http_proxy','https_proxy'):env.pop(k,None)
        s.x=subprocess.Popen(['Xvfb',':77','-screen','0','1400x1000x24'],stderr=subprocess.DEVNULL);time.sleep(1)
        s.d=subprocess.Popen(['WebKitWebDriver',f'--port={port}'],env=env,stderr=subprocess.DEVNULL);time.sleep(1)
        s.b=f'http://127.0.0.1:{port}'
        r=s.q('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}})
        s.id=r['sessionId'];s.q('POST',f'/session/{s.id}/window/rect',{'width':w,'height':h})
    def q(s,m,p,b=None):
        r=urllib.request.Request(s.b+p,method=m,data=json.dumps(b if b is not None else {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
        op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try:return json.loads(op.open(r,timeout=120).read())['value']
        except urllib.error.HTTPError as e:raise RuntimeError(e.read().decode()[:400])
    def go(s,u):s.q('POST',f'/session/{s.id}/url',{'url':u})
    def js(s,c,*a):return s.q('POST',f'/session/{s.id}/execute/sync',{'script':c,'args':list(a)})
    def shot(s,f):open(f,'wb').write(base64.b64decode(s.q('GET',f'/session/{s.id}/screenshot')))
    def fin(s):
        try:s.q('DELETE',f'/session/{s.id}')
        except Exception:pass
        s.d.kill();s.x.kill()
