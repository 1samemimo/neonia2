# Saca los sprites COMPLETOS que se ven en el juego (no recortes) con y sin acabado, y arma hojas
import sys,asyncio,base64,io,os,glob
from playwright.async_api import async_playwright
from PIL import Image
V=sys.argv[1];OUT=sys.argv[2]
JS="""(on)=>{if(N.ACAB)N.ACAB.on=on;var o={},B=N.BOSS.D;function P(k,c){if(!c||!c.width)return;var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o[k]=d.toDataURL()}
(window.AHH=['nova','volt'].concat(Object.keys((typeof CH!=='undefined'&&(CH.H||CH.D))||{}),['zafira','glitchy','chispa','doc','luna','rex','kira','abuela']).filter((x,i,a)=>a.indexOf(x)===i)).forEach(h=>{try{P('H_'+h,N.heroF(h,'idle',0,0))}catch(x){}});
Object.keys(EN.E).filter(i=>EN.E[i].ae&&!EN.E[i].hero).forEach(i=>P('E_'+i,N.enF(i,0)));
var er=[];Object.keys(B).forEach(i=>{[1,2,3].forEach(ph=>{['','tele'].forEach(st=>{if(st&&ph>1)return;var mini=!!(B[i].mini||N.MINIS&&N.MINIS[i]);[0,1].forEach(m=>{try{var e={bid:i,boss:m?0:i,mini:m,ph:ph,f:0,st:st,t:i,x:0,y:0,anT:0,hp:50,max:100,vx:0,vy:0,an:'idle'};if(m&&ph>1)return;var c=N.bossSpr(e);if(c)P('J_'+i+(m?'_m':'_f'+ph)+(st?'_t':''),c)}catch(x){er.push(i+' '+m+' '+x.message)}})})})});
['badbuncio','mia','saul'].forEach(i=>{delete o['J_'+i+'_f1'];delete o['J_'+i+'_f2'];delete o['J_'+i+'_f3'];delete o['J_'+i+'_f1_t'];[1,2,3].forEach(ph=>{var R0=N.R;['idle','atk','spc'].forEach(a=>{try{N.R={boss:{bid:i,boss:i,ph:ph,f:0},E:[],t:0,P:{x:0,y:0}};P('J_'+i+'_a'+ph+a,N.bossF(i,a,0,ph>2?1:0))}catch(x){er.push(i+x.message)}});N.R=R0})});return [o,er]}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+V);await pg.wait_for_timeout(1500)
        for on in (0,1):
            R,e2=await pg.evaluate(JS,on);d=f'{OUT}/{"con" if on else "sin"}';os.makedirs(d,exist_ok=True);[os.remove(f) for f in glob.glob(d+'/*.png')]
            for k,v in R.items():open(f'{d}/{k}.png','wb').write(base64.b64decode(v.split(',')[1]))
            print(on,len(R),e2[:6])
        print(await pg.evaluate("()=>N.ACAB&&[N.ACAB.n,Math.round(N.ACAB.ms)]"),er[:4]);await b.close()
asyncio.run(m())
