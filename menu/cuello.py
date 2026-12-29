# ¿a quién se le suelta la cabeza? por héroe, traje y estado: junta los cuadros y mide si el cuerpo se parte en pedazos grandes
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
JS="""()=>{function piezas(c){var w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,m=new Int32Array(w*h),n=0,T=[],q=[];for(var i=0;i<w*h;i++){if(d[i*4+3]<40||m[i])continue;n++;var k=0,y0=1e9,y1=-1;q=[i];m[i]=n;while(q.length){var p=q.pop();k++;var x=p%w,y=(p/w)|0;if(y<y0)y0=y;if(y>y1)y1=y;for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;var z=Y*w+X;if(d[z*4+3]>=40&&!m[z]){m[z]=n;q.push(z)}}}T.push([k,y0,y1])}T.sort((a,b)=>b[0]-a[0]);return T.slice(0,3)}
 /* renglón más flaco entre cabeza y pecho */
 function flaco(c){var w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,R=[];for(var y=0;y<h;y++){var k=0;for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>=40)k++;R.push(k)}return R}
 var o=[];N.HEROES.forEach(H=>{[0,1].forEach(big=>{['idle','run'].forEach(an=>{N.SPR_BIG=big;var A=N.sprAnim&&N.sprHas&&N.sprHas(H.id)&&N.sprAnim(H.id,an),n=A&&A.n||8,L=[];for(var f=0;f<n;f++){try{var c=N.heroF(H.id,an,f);L.push({t:piezas(c),r:flaco(c)})}catch(e){}}N.SPR_BIG=0;
   var mal=[];L.forEach((q,f)=>{var b=L[0].r;/* renglones que en este cuadro quedan casi vacíos entre dos llenos */for(var y=3;y<q.r.length-3;y++)if(q.r[y]<=2&&q.r[y-2]>6&&q.r[y+2]>6)mal.push(f+'@'+y);if(q.t[1]&&q.t[1][0]>60)mal.push(f+':'+q.t.map(z=>z.join('/')).join(' '))});
   o.push([H.id,big?'grande':'chico',an,n,L[0]?L[0].r.length:0,mal.slice(0,6).join(' ; ')])})})});return o}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(700)
    for q in await pg.evaluate(JS):print(q)
    r=await pg.evaluate("""()=>{N.SPR_BIG=1;var A=N.sprAnim('pixa','idle'),n=A&&A.n||8,Z=5,c0=N.heroF('pixa','idle',0),d=document.createElement('canvas');d.width=c0.width*Z*Math.min(n,8);d.height=c0.height*Z;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#f5b080';g.fillRect(0,0,d.width,d.height);for(var f=0;f<Math.min(n,8);f++)g.drawImage(N.heroF('pixa','idle',f),f*c0.width*Z,0,c0.width*Z,c0.height*Z);N.SPR_BIG=0;return [d.toDataURL('image/png'),n,JSON.stringify(Object.keys(A||{})),A&&A.cyc]}""")
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1:],er[:2]);await b.close()
asyncio.run(main())
