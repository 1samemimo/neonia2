import asyncio,sys;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[]
    async with async_playwright() as p:
        b,pg=await page(p,w=1500,h=1000,errs=errs,mobile=False)
        d=await pg.evaluate("""()=>{var M=Object.keys(N.J2.MIN),k=4,cw=150,ch=205,cols=10,rows=Math.ceil(M.length/cols),cv=document.createElement('canvas');cv.width=cw*cols;cv.height=ch*rows;var g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2440';g.fillRect(0,0,cv.width,cv.height);
          M.forEach((id,i)=>{var x=i%cols*cw,y=Math.floor(i/cols)*ch,a=EN.frame(id,0,''),t=EN.frame(id,1,'tele'),s=PX.flash(a,'#000');g.drawImage(a,x+4,y+16,a.width*3,a.height*3);g.drawImage(t,x+78,y+16,t.width*3,t.height*3);g.drawImage(s,x+4,y+108,a.width*3,a.height*3);g.drawImage(a,x+100,y+120);g.fillStyle='#fff';g.font='11px monospace';g.fillText(id,x+4,y+11)});return cv.toDataURL()}""")
        open(OUT+'v_esbirros.png','wb').write(base64.b64decode(d.split(',')[1]));print(errs);await b.close()
asyncio.run(main())
