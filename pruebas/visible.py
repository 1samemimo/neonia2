"""¿Se ve todo lo que se puede tocar? Abre cada ventana de la partida y cada menú y revisa que cada botón/carta/texto importante esté pintado de verdad.
   python3 -P visible.py URL [safari|chrome] [carpeta]"""
import sys,time,asyncio;sys.path.insert(0,'/home/claude/tests')
U=sys.argv[1];M=sys.argv[2] if len(sys.argv)>2 else 'safari';OUT=sys.argv[3] if len(sys.argv)>3 else '/tmp/vis'
import os;os.makedirs(OUT,exist_ok=True)
CHK="""return (function(sel){var o=[],n=0;[].forEach.call(document.querySelectorAll(sel),function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);if(s.display==='none'||!r.width||!r.height||e.closest('[hidden]'))return;n++;var op=1,p=e;while(p&&p.nodeType===1){op*=+getComputedStyle(p).opacity;p=p.parentElement}
 var x=r.left+r.width/2,y=r.top+r.height/2,q=y>0&&y<innerHeight&&x>0&&x<innerWidth?document.elementFromPoint(x,y):e;var tapa=q&&q!==e&&!e.contains(q)&&!q.contains(e);
 if(op<.35||s.visibility==='hidden'||tapa||r.width<4||r.height<4)o.push((e.className||e.tagName)+' «'+e.textContent.trim().slice(0,24)+'» op='+op.toFixed(2)+(tapa?' TAPADO por '+(q.className||q.id||q.tagName):''))});return n+' revisados'+(o.length?' · MAL: '+o.slice(0,8).join(' ; '):' · bien')})(arguments[0])"""
PASOS=[
 ('nivel',"N.R.P.xp=N.R.P.xpN",'#ov .lvl h2,#ov .lvl .card,#ov .lvl .card b,#ov .lvl .card .lin,#ov .ltools button',"document.querySelector('#ov .lvl .card').click()"),
 ('talento',"N.R.P.lv=6;N.R.choosing=true;N.levelUp(N.choices())",'#ov .lvl h2,#ov .talv button,#ov .talv b',"var b=document.querySelector('#ov .talv button,#ov .lvl .card');b&&b.click()"),
 ('cofre',"N.R.choosing=true;N.chestOpen(N.choices().slice(0,1))",'#ov .chestov h2,#ov .chestov .slot,#ov .chestov .nav',"var b=document.querySelector('#ov .chestov .nav');b&&b.click()"),
 ('pausa',"N.R.choosing=false;N.pause()",'#ov .pause button,#ov .pause h2',"var b=document.querySelector('#ov .pause button');b&&b.click()"),
 ('resultado',"N.R.paused=false;N.R.choosing=false;N.results(false)",'#ov .res button,#ov .res h2',""),
]
MENUS=['menu','prep','heroes','taller','tienda','pase','gacha','codice','objetos','loteria','logros','opciones','perfil','amigos','diario','tabla','posadas','historias','parche','alhilo']
INI="document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.chips=900;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.debug.startCount({stage:0,hero:'nova',risk:4,players:1})"
class Ch:
    def __init__(s):
        from playwright.sync_api import sync_playwright
        s.w=sync_playwright().start();s.b=s.w.chromium.launch();s.p=s.b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True).new_page()
    def go(s,u):s.p.goto(u)
    def js(s,c,*a):return s.p.evaluate("([c,a])=>(new Function(c)).apply(null,a)",[c,list(a)])
    def shot(s,f):s.p.screenshot(path=f)
    def fin(s):s.b.close();s.w.stop()
if M=='safari':
    from saf import Saf;s=Saf()
else:s=Ch()
mal=0
try:
    s.go(U);time.sleep(2.5);s.js(INI);time.sleep(5)
    for n,pre,sel,cierra in PASOS:
        try:
            s.js(pre);time.sleep(2.6);r=s.js(CHK,sel)
        except Exception as e:r='ERROR '+str(e)[:160]
        s.shot(f'{OUT}/{n}.png');print(n,'→',r);mal+=('MAL' in r or 'ERROR' in r or r.startswith('0 '))
        try:
            if cierra:s.js(cierra);time.sleep(.8)
        except Exception as e:print('  cierra',str(e)[:80])
    for m in MENUS:
        try:
            s.js("document.getElementById('ov').innerHTML='';N.R=null;N.debug.show(arguments[0])",m);time.sleep(1.5);r=s.js(CHK,'#ui button,#ui h1,#ui h2,#ui h3')
        except Exception as e:r='ERROR '+str(e)[:160]
        s.shot(f'{OUT}/m_{m}.png');print('menú',m,'→',r);mal+=('MAL' in r or 'ERROR' in r)
finally:s.fin()
print('FALLAS',mal)
