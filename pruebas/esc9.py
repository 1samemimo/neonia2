"""escenarios solos. python3 -P esc9.py URL out zoom id:r id:r … (dibuja p + a + f en t fijo)"""
import asyncio,sys,base64,io
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,O,Z=sys.argv[1],sys.argv[2],float(sys.argv[3]);IDS=sys.argv[4:]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':900,'height':700});er=[];p.on('pageerror',lambda e:er.append(str(e)[:400]));p.on('console',lambda m:er.append(m.text[:400]) if m.type=='error' else None)
    await p.goto(U);await p.wait_for_function("window.N&&N.ESC&&document.querySelector('#bt')");await p.wait_for_timeout(1800);ims=[]
    for q in IDS:
        id,r,t=(q.split(':')+['252','3.3'])[:3] if q.count(':')<2 else q.split(':')
        t0=await p.evaluate("""([id,r,t])=>{N.LW=342;N.LH=620;var Q={r:r,ry:Math.round(r*.74),x:0,y:0,e:{st:'',ph:+id.slice(-1)||1},t:5,c:'#ff4fd8',c2:'#2cf5ff'},a=performance.now(),E=N.ESC.arma(id,Q),b=performance.now(),c=document.createElement('canvas');c.width=E.W;c.height=E.H;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(E.c,0,0);E.l.a&&E.l.a(g,t,E,E.x,E.y,E.r,E.ry,Q);var c2=document.createElement('canvas');c2.width=E.W;c2.height=E.H;var g2=c2.getContext('2d');var d=performance.now();for(var i=0;i<20;i++){E.l.a&&E.l.a(g2,t,E,E.x,E.y,E.r,E.ry,Q)}E.l.f&&E.l.f(g,t,E,E.x,E.y,E.r,E.ry,Q);try{var h=N.heroF('nova','idle',0,0);g.drawImage(h,E.x-h.width/2|0,E.y+60-h.height)}catch(z){}window.__u=c.toDataURL();return[Math.round(b-a),((performance.now()-d)/20).toFixed(2),E.W,E.H]}""",[id,int(r),float(t)])
        u=await p.evaluate("__u");i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');print(id,t0);ims.append(i.resize((int(i.width*Z),int(i.height*Z)),0))
    W=sum(i.width for i in ims);o=Image.new('RGB',(W,max(i.height for i in ims)));x=0
    for i in ims:o.paste(i,(x,0));x+=i.width
    o.save(O);print(o.size,er[:4],await p.evaluate("N.ESC.err||null"));await b.close()
asyncio.run(main())
