import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U='/home/claude/work/estilo/b.html'
JS="""()=>{var W=420,H=330,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.fillStyle='#2a1c44';g.fillRect(0,0,W,H);N.MOT.trazos(g);var V=N.VFX,L=[],x,i,T=0;N.R=N.R||null;
 var sp=['star','bigstar','cursor','chancla','coin','fry','perro','onda'];sp.forEach(function(s,j){for(i=0;i<6;i++){var b={spr:s,vx:Math.cos(i),vy:Math.sin(i),_vf:0};if(s==='perro')b.vx=i<4?1:-1;V.b(g,b,16+i*24+(s==='onda'?i*14:0),14+j*22+(j>6?8:0),i/22+.001,L)}});
 var es=[null,'dulce','colacion','cono','petalo','pluma','dardo','tortilla','balon','chispa','data','cabina','burbuja'];es.forEach(function(s,j){for(i=0;i<4;i++)V.eb(g,{s:s,c:['#ff4fd8','#3dff7a','#ffd23c','#2cf5ff'][j%4],r:s==='burbuja'?6:3,vx:Math.cos(i*1.5),vy:Math.sin(i*1.5),_vf:0},180+i*20,12+j*20,i/9+.001,L)});
 for(i=0;i<6;i++){V.fx(g,{arc:1,x:300+i*0,y:0,a:0,r:36,T:.2,t:.2,c:'#8ff0ff',_v:0,x:285+(i%3)*50,y:34+(i>2?62:0)},1-i/6-.01,L);V.fx(g,{arc:1,a:0,r:28,T:.2,t:.2,c:'#ffffff',_v:0,x:285+(i%3)*46,y:150+(i>2?50:0)},1-i/6-.01,L)}
 for(i=0;i<7;i++)V.fx(g,{ring:1,x:26+i*56,y:236,r:36,T:.46,t:.46,c:'#ff9a4d',_v:1},1-i/7-.01,L);
 for(i=0;i<5;i++)V.fx(g,{sq:1,x:18+i*30,y:300,r:12,T:1,t:1,c:'#3dff7a'},1-i/5-.01,L);
 for(i=0;i<6;i++){var z={k:'fire',x:176+i*14,y:304,r:7,t:.1,d:1,c:'#ffb02e',_s:i};if(i<4)V.zona(g,z,i*.08,L)}
 V.zona(g,{k:'paint',x:256,y:300,r:14,t:.2,d:2,c:'#ff4fd8',_s:1},0,L);V.zona(g,{k:'fire',flor:1,x:290,y:304,r:10,t:.1,d:1,c:'#ff8a1f',_s:0},0,L);
 for(i=0;i<4;i++){V.pick(g,{k:'gem',v:1,x:i,y:0},0,0);}
 [1,6,30].forEach(function(v,j){for(i=0;i<3;i++){g.save();g.translate(312+i*16,268+j*20);V.pick(g,{k:'gem',v:v,x:0,y:0},2,(3+i)/7+.001);g.restore()}});for(i=0;i<3;i++){g.save();g.translate(364+i*16,268);V.pick(g,{k:'heart',x:0,y:0},2,i/7+.001);g.translate(0,20);V.pick(g,{k:'chip',x:0,y:0},2,i/10+.001);g.restore()}
 V.fx(g,{bolt:1,x1:350,y1:310,x2:412,y2:318,c:'#fff36b',_sd:3},.9,L);
 for(i=0;i<4;i++){var q=V.golpe(i,'#ff4fd8',1);g.drawImage(q,8+i*26,262)}
 return c.toDataURL()}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(1300);d=await pg.evaluate(JS);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));im.resize((im.width*4,im.height*4),0).save('/home/claude/work/estilo/vfx.png');print(er);await b.close()
asyncio.run(main())
