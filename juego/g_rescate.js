/* NEONIA · RESCATE: si un amigo cae, se nota y se encuentra.
   · Lejos: su cara en la orilla de la pantalla, con una flecha que gira hacia él, los metros y los segundos que le quedan.
   · En el piso: una hilera de galones que sale de tus pies y corre hacia él.
   · Donde cayó: una columna de luz que se ve por encima de todo, ondas en el piso y la cuenta en grande.
   · Suena una sirena corta; se acelera cuando quedan menos de 10 segundos.
   · El que está caído ve quién viene y a cuántos metros. Solo dibuja: no cambia reglas ni manda nada por la red. */
(function(N){"use strict";
var NET=N.NET;if(!NET||typeof PX==="undefined"||!N.MAP)return;
var F=Math.floor,TAU=Math.PI*2,RS=N.RESCATE={err:null},ROJO="#ff3d5a",VERDE="#3dff7a",CIAN="#2cf5ff",dw={},dwT=0,sT=0,B={},FL={},ant={};
function warn(e){if(!RS.err){RS.err=String(e&&e.stack||e);console.warn("rescate",e)}}
function cl(v,a,b){return v<a?a:v>b?b:v}
function R2(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function T(g,s,x,y,c){ST.txt(g,s,Math.round(x)+1,Math.round(y)+1,"#07050e");ST.txt(g,s,Math.round(x),Math.round(y),c)}
function lim(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9 ]/g,"").slice(0,8)||"AMIGO"}
function k2(){return N.LW&&innerWidth/N.LW<1.9?2:1}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function caidos(){var L=[];for(var k in NET.fr){var o=NET.fr[k];if(o.dn&&!o.out)L.push([k,o])}return L}
function segs(k){return dw[k]==null?null:Math.max(0,Math.round(dw[k]))}
/* cara recortada del cuadro del héroe */
function busto(h,sk){var q=h+"|"+sk;if(B[q])return B[q];var s=N.heroF(h,"idle",0,sk||0),w=s.width,H=s.height,d=s.getContext("2d").getImageData(0,0,w,H).data,x,y,y0=H,x0=w,x1=0;for(y=0;y<H&&y0===H;y++)for(x=0;x<w;x++)if(d[(y*w+x)*4+3]>90){y0=y;break}for(y=y0;y<Math.min(H,y0+20);y++)for(x=0;x<w;x++)if(d[(y*w+x)*4+3]>90){if(x<x0)x0=x;if(x>x1)x1=x}var c=document.createElement("canvas");c.width=24;c.height=20;c.getContext("2d").drawImage(s,Math.round((x0+x1)/2)-12,y0-1,24,20,0,0,24,20);return B[q]=c}
/* flecha gruesa en 16 rumbos, dibujada a su tamaño (sin girar la imagen) */
function flecha(a,c){var n=((Math.round(a/(TAU/16))%16)+16)%16,q=n+c;if(FL[q])return FL[q];var s=new PX.S(27,27,{f:c}),r=n*TAU/16,co=Math.cos(r),si=Math.sin(r);function p(u,v){return[13.5+u*co-v*si,13.5+u*si+v*co]}s.poly([].concat(p(11,0),p(-1,-10),p(1,-4),p(-9,-4),p(-9,4),p(1,4),p(-1,10)),"f",PX.flat(2));s.poly([].concat(p(9,-.6),p(1,-7),p(2.4,-2.6),p(-7,-2.6),p(-7,-.6)),"f",PX.flat(4),{nol:1});return FL[q]=s.render({noOutline:0})}
function rumbo(dx,dy){var h=Math.abs(dx)>Math.abs(dy)*.45?(dx>0?"a la derecha":"a la izquierda"):"",v=Math.abs(dy)>Math.abs(dx)*.45?(dy<0?"arriba":"abajo"):"";return v&&h?v+" "+h:v||h}
/* ---------- mundo: columna, ondas y galones ---------- */
function mundo(g,t){var R=N.R,P=R.P,L=caidos();if(!L.length)return;L.forEach(function(q){var o=q[1],x=Math.round(o.x),y=Math.round(o.y),s=segs(q[0]),ur=s!=null&&s<10,rv=NET.rvId===q[0]&&NET.rvT>0,c=rv?VERDE:ur&&F(t*8)%2?"#ffffff":ROJO,i,k=k2();
  /* columna de luz por franjas que suben */
  var al=170;for(i=0;i<al;i+=4){var w=i<10?16:12-((F(i/4)-F(t*(rm()?0:14)))%5===0?0:3);g.globalAlpha=(1-i/al)*((F(i/4)-F(t*(rm()?0:14)))%5===0?.6:.3);R2(g,x-w/2,y-6-i,w,4,c)}g.globalAlpha=1;for(i=0;i<al;i+=4){g.globalAlpha=(1-i/al)*.9;R2(g,x-8,y-6-i,1,3,c);R2(g,x+7,y-6-i,1,3,c)}g.globalAlpha=1;
  /* ondas en el piso */
  for(i=0;i<2;i++){var u=((t*(ur?1.1:.7)+i*.5)%1),rx=20+u*74;g.globalAlpha=(1-u)*.8;for(var a=0;a<40;a++){var an=a/40*TAU;R2(g,x+Math.cos(an)*rx,y+Math.sin(an)*rx*.62,2,1,c)}}g.globalAlpha=1;
  if(s!=null)doble(g,x,y-62,k+1,function(g){var tx=String(s);T(g,tx,-tx.length*2,-6,rv?VERDE:ur?"#ffffff":"#ffd23c")})})}
function doble(g,x,y,k,f){g.save();g.translate(Math.round(x),Math.round(y));g.scale(k,k);try{f(g)}finally{g.restore()}}
function galones(g,t){var R=N.R,P=R.P,q=cerca();if(!q||P.down||R.over)return;var o=q[1],dx=o.x-P.x,dy=o.y-P.y,d=Math.hypot(dx,dy)||1;if(d<54)return;var ux=dx/d,uy=dy/d,mx=Math.min(d-34,150),k=k2(),jj=k>1?7:5,s=segs(q[0]),c=s!=null&&s<10&&F(t*8)%2?"#ffffff":ROJO,pa=k>1?22:17,of=rm()?0:(t*54)%pa;for(var r=26+of;r<mx;r+=pa){var x=P.x+ux*r,y=P.y+uy*r*.98,al=Math.min(1,(r-20)/20)*Math.min(1,(mx-r)/24+.2);g.globalAlpha=al;for(var j=-jj;j<=jj;j++){var b=-Math.abs(j)*1.05;R2(g,x+ux*b-uy*j-1,y+uy*b+ux*j-1,k+3,k+3,"#07050e")}for(j=-jj;j<=jj;j++){b=-Math.abs(j)*1.05;R2(g,x+ux*b-uy*j,y+uy*b+ux*j,k+1,k+1,c)}}g.globalAlpha=1}
function cerca(){var P=N.R.P,b=null,bd=1e18;caidos().forEach(function(q){var d=Math.hypot(q[1].x-P.x,q[1].y-P.y);if(d<bd){bd=d;b=q}});return b}
/* ---------- orilla de la pantalla ---------- */
function orilla(g,LW,LH,t){var R=N.R,P=R.P,cam=R.cam,k=k2(),e=LW/Math.max(1,innerWidth),baja=innerHeight<520,mT=baja?86*e:Math.max(112*e,60),mB=baja?44*e:Math.max(158*e,54),mX=30*k;if(P.down&&!R.over){mio(g,LW,LH,t,k);return}
 caidos().forEach(function(q,n){var o=q[1],sx=o.x-cam.x,sy=o.y-14-cam.y;if(sx>14&&sx<LW-14&&sy>mT*.55&&sy<LH-26)return;var cx=LW/2,cy=(mT+LH-mB)/2,dx=sx-cx,dy=sy-cy,s=Math.min((LW/2-mX)/Math.max(1,Math.abs(dx)),((LH-mB-mT)/2)/Math.max(1,Math.abs(dy))),ax=cx+dx*s,ay=cy+dy*s+n*8;/* acostado: que no caiga sobre los botones ni sobre las tarjetas de amigos */if(baja&&ax>LW-150*e)ax=LW-150*e-14*k*0;var a=Math.atan2(o.y-P.y,o.x-P.x),sg=segs(q[0]),ur=sg!=null&&sg<10,la=F(t*(ur?8:4))%2,c=la?"#ffffff":ROJO,m=Math.round(Math.hypot(o.x-P.x,o.y-P.y)/16)+" M";
  doble(g,ax,ay,k,function(g){var bo=rm()?0:Math.round(Math.sin(t*6)*1.5);
   g.drawImage(flecha(a,c),Math.round(Math.cos(a)*(23+bo))-13,Math.round(Math.sin(a)*(21+bo))-13);
   R2(g,-15,-13,30,26,"#07050e");R2(g,-14,-12,28,24,c);R2(g,-13,-11,26,22,la?"#5a1626":"#3a0f1e");g.drawImage(busto(o.h,o.sk|0),-12,-10);
   var nm=lim(o.n);T(g,nm,-nm.length*2,-21,"#ffffff");var t2=m+(sg!=null?"  "+sg+"S":"");R2(g,-t2.length*2-2,13,t2.length*4+3,8,"rgba(7,5,14,.86)");ST.txt(g,m,-t2.length*2,15,"#ffd23c");if(sg!=null)ST.txt(g,sg+"S",-t2.length*2+(m.length+2)*4,15,ur?"#ffffff":"#ff8fa0")})})}
/* el caído ve quién viene */
function mio(g,LW,LH,t,k){var P=N.R.P,b=null,bd=1e18;for(var i in NET.fr){var o=NET.fr[i];if(o.dn||o.out)continue;var d=Math.hypot(o.x-P.x,o.y-P.y);if(d<bd){bd=d;b=o}}if(!b)return;var a=Math.atan2(b.y-P.y,b.x-P.x),x=P.x-N.R.cam.x,y=P.y-N.R.cam.y,m=Math.round(bd/16),v=ant.d!=null&&bd<ant.d-.4;ant.d=ant.d==null?bd:ant.d+(bd-ant.d)*.08;
 if(bd>60)g.drawImage(flecha(a,CIAN),Math.round(x+Math.cos(a)*46)-13,Math.round(y-12+Math.sin(a)*34)-13);var s=lim(b.n)+(bd<70?" YA LLEGO":v?" VIENE":" ESTA")+(bd<70?"":" A "+m+" M");doble(g,x,innerHeight<520?y-84:y+54,k,function(g){R2(g,-s.length*2-4,-2,s.length*4+7,9,"rgba(7,5,14,.86)");ST.txt(g,s,-s.length*2,0,bd<70?VERDE:CIAN)})}
/* ---------- ganchos ---------- */
function activo(){var R=N.R;return R&&R.coop&&NET.rj&&N.scr==="game"&&!R.won}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;return r};
if(N.FX2&&N.FX2.overlay){var oOv=N.FX2.overlay;N.FX2.overlay=function(g,LW,LH,t){var r=oOv.apply(this,arguments);if(activo())try{/* encima de la noche: así se ve encendido */var c=N.R.cam;g.save();g.translate(-Math.round(c.x),-Math.round(c.y));try{galones(g,t);mundo(g,t)}finally{g.restore()}orilla(g,LW,LH,t)}catch(x){warn(x)}return r}}
if(N.LUZ&&N.LUZ.post){var oP=N.LUZ.post;N.LUZ.post=function(g,t,cx,cy,LW,LH,L){if(activo())caidos().forEach(function(q){L.push([q[1].x,q[1].y-20,92,ROJO,.34]);L.push([q[1].x,q[1].y-80,50,ROJO,.2])});return oP.apply(this,arguments)}}
var oT=NET.tick;NET.tick=function(dt){var r=oT.apply(NET,arguments);try{if(!activo())return r;var now=performance.now(),R=N.R,P=R.P;if(now-dwT>250){dwT=now;dw={};NET.list().forEach(function(p){if(!p.me&&p.pr&&p.pr.dn)dw[p.id||p.n]=+p.pr.dw})}
  var L=caidos(),vi={};L.forEach(function(q){vi[q[0]]=1;if(!ant[q[0]]){sT=0;if(navigator.vibrate)try{navigator.vibrate([90,60,90])}catch(e){}}});for(var k in ant)if(k!=="d")delete ant[k];for(k in vi)ant[k]=1;if(!P.down)ant.d=null;
  if(L.length&&!P.down&&!R.over){sT-=dt;if(sT<=0){var c=cerca(),s=segs(c[0]),ur=s!=null&&s<10;sT=ur?1.3:3.4;if(!(NET.rvId===c[0]&&NET.rvT>0)){SFX.play("aviso",{gap:.2,pitch:ur?1.35:1.1})}}}}catch(x){warn(x)}return r};
RS.rumbo=rumbo;
})(N);
