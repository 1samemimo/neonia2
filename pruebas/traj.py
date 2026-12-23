"""python3 -P /tmp/traj.py out zoom ids big "an:f,an:f" """
import asyncio,base64,io,sys
from PIL import Image
from playwright.async_api import async_playwright
O,Z,IDS,BIG,Q=sys.argv[1],int(sys.argv[2]),sys.argv[3].split(','),int(sys.argv[4]),sys.argv[5].split(',');CO=int(sys.argv[6]) if len(sys.argv)>6 else 2
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));await p.goto('http://127.0.0.1:8767/t27.html');await p.wait_for_timeout(3000);R=[]
        for h in IDS:
            u=await p.evaluate("""([h,big,Q])=>{const K=N.SKINS.findIndex(k=>k.h===h);N.AH.err=null;const W=big?72:N.AH.H[h]&&N.AH.H[h].pet?40:48,c=document.createElement('canvas');c.width=W*(Q.length+1);c.height=W;const g=c.getContext('2d');N.SPR_BIG=big;g.drawImage(N.AH.get(h,'idle',0,0),0,0);Q.forEach((q,i)=>{const [a,f]=q.split(':');g.drawImage(N.AH.get(h,a,+f,K),W*(i+1),0)});N.SPR_BIG=0;return [c.toDataURL(),K,N.AH.err]}""",[h,BIG,Q])
            if u[2]:print(h,u[1],u[2][:400])
            m=Image.open(io.BytesIO(base64.b64decode(u[0].split(',')[1]))).convert('RGBA');t=Image.new('RGBA',m.size,(84,76,116,255));t.alpha_composite(m);R.append(t.convert('RGB').resize((m.width*Z,m.height*Z),0))
        w=max(r.width for r in R);h=max(r.height for r in R);o=Image.new('RGB',(w*CO,h*((len(R)+CO-1)//CO)),(84,76,116))
        for i,r in enumerate(R):o.paste(r,((i%CO)*w,(i//CO)*h))
        o.save(O);print(o.size,er[:2]);await b.close()
asyncio.run(main())
