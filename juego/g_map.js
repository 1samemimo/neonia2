/* NEONIA · motor de mapas: mundos diseñados con calles, edificios en 3/4, azoteas, andenes e islas de datos.
   Piso horneado por pixel (materiales con ruido), objetos altos ordenados por profundidad, colisión por rejilla de 16 px,
   campo de flujo para que los bugs rodeen obstáculos, luces, emisores de ambiente y capas de parallax. */
(function(N){"use strict";
var CS=16,TAU=Math.PI*2,H=N.H;
var M={cur:null,CS:CS};N.MAP=M;
function R(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function rgb(c){var n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
/* ruido rápido para hornear el piso: enteros puros y las 4 esquinas de la celda se guardan (antes se recalculaban en cada pixel) */
function HF(x,y){var h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return(h>>>8)/16777216}
/* ruido en trazos de 4×1 alternados: textura con intención en vez de granito */
function HC(x,y){return HF((x+(y&1)*2+(y>>3)*5)>>2,y)}
var vX=NaN,vY=NaN,vS=0,va=0,vb=0,vc=0,vd=0;
function vn(x,y,s){var X=Math.floor(x/s),Y=Math.floor(y/s),fx=x/s-X,fy=y/s-Y;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);if(X!==vX||Y!==vY||s!==vS){vX=X;vY=Y;vS=s;va=H(X,Y);vb=H(X+1,Y);vc=H(X,Y+1);vd=H(X+1,Y+1)}return va+(vb-va)*fx+(vc-va)*fy+(va-vb-vc+vd)*fx*fy}
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
M.rng=rng;M.R=R;M.vn=vn;
function cv(w,h){var c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));var g=c.getContext("2d");g.imageSmoothingEnabled=false;return[c,g]}
M.cv=cv;
/* ---------- materiales del piso: cada uno devuelve [r,g,b] para un pixel del mundo ---------- */
var SH=[0,0,0];/* se reutiliza: bake la lee en el momento */function sh(c,k){var a=c[0]+k,b=c[1]+k,d=c[2]+k;SH[0]=a<0?0:a>255?255:a;SH[1]=b<0?0:b>255?255:b;SH[2]=d<0?0:d>255?255:d;return SH}
var C={};function col(h){return C[h]||(C[h]=rgb(h))}
var MAT={
 asf:function(x,y,o){var b=col(o.c||"#24203a"),n=HC(x,y),w=vn(x,y,48);var k=Math.round((w-.5)*10);if(n>.965)k+=7;else if(n<.03)k-=6;else if(n>.9)k+=3;return sh(b,k)},
 acera:function(x,y,o){var t=o.t||16,lx=((x-o.x)%t+t)%t,ly=((y-o.y)%t+t)%t,tx=Math.floor((x-o.x)/t),ty=Math.floor((y-o.y)/t),b=col(o.c||"#3a3554");if(lx===0||ly===0)return sh(b,-14);var k=Math.round((H(tx+o.x,ty)-.5)*8)+(ly===1?6:0)+(lx===t-1||ly===t-1?-4:0);if(HC(x,y)>.97)k-=5;return sh(b,k)},
 plaza:function(x,y,o){var t=o.t||24,lx=((x-o.x)%t+t)%t,ly=((y-o.y)%t+t)%t,tx=Math.floor((x-o.x)/t),ty=Math.floor((y-o.y)/t),a=col(o.c||"#433656"),b=col(o.c2||"#3a2f4c");if(lx===0||ly===0)return sh(b,-12);var base=(tx+ty)%2?a:b,d=Math.abs(lx-t/2)+Math.abs(ly-t/2);var k=d===Math.floor(t/2)-2?7:0;if(HC(x,y)>.975)k-=6;return sh(base,k+(ly===1?4:0))},
 pasto:function(x,y,o){var b=col(o.c||"#1c3d33"),n=HC(x,y),w=vn(x,y,20);var k=Math.round((w-.5)*14);if(n>.94)k+=14;else if(n>.86)k+=6;else if(n<.06)k-=8;return sh(b,k)},
 tierra:function(x,y,o){var b=col(o.c||"#3a2b31"),n=HC(x,y);var k=Math.round((vn(x,y,24)-.5)*10)+(n>.95?8:n<.05?-7:0);return sh(b,k)},
 techo:function(x,y,o){var b=col(o.c||"#3a344f"),n=HC(x,y);var k=(n>.92?6:n<.08?-6:0)+Math.round((vn(x,y,40)-.5)*8);var s=o.s||0;if(s&&((x-o.x)%s===0||(y-o.y)%s===0))k-=9;return sh(b,k)},
 loseta:function(x,y,o){var t=o.t||16,lx=((x-o.x)%t+t)%t,ly=((y-o.y)%t+t)%t,b=col(o.c||"#3b4163");if(lx===0||ly===0)return sh(b,-16);var k=(ly===1||lx===1?8:0)+Math.round((H(Math.floor((x-o.x)/t),Math.floor((y-o.y)/t)+7)-.5)*6);return sh(b,k)},
 via:function(x,y,o){var b=col(o.c||"#2a2433"),n=HC(x,y);return sh(b,n>.7?8:n<.25?-6:0)},
 datos:function(x,y,o){var b=col(o.c||"#2a1b4c"),lx=((x-o.x)%32+32)%32,ly=((y-o.y)%32+32)%32;var k=Math.round((vn(x,y,30)-.5)*8);if(lx===0||ly===0)return sh(col("#3e2872"),k);if(HC(x,y)>.985)return col("#5a3aa0");return sh(b,k)},
 madera:function(x,y,o){var p=o.v?((x-o.x)%8+8)%8:((y-o.y)%8+8)%8,b=col(o.c||"#5a3a2c");if(p===0)return sh(b,-22);var j=o.v?Math.floor((x-o.x)/8):Math.floor((y-o.y)/8);var seam=((o.v?y:x)+j*37)%64===0;var k=(p===1?8:0)+Math.round((H(j,Math.floor((o.v?y:x)/7))-.5)*8)+(seam?-18:0);return sh(b,k)},
 concreto:function(x,y,o){var b=col(o.c||"#3e3850"),n=HC(x,y);var k=Math.round((vn(x,y,30)-.5)*10)+(n>.96?7:n<.04?-7:0);return sh(b,k)},
 metal:function(x,y,o){var t=32,lx=((x-o.x)%t+t)%t,ly=((y-o.y)%t+t)%t,b=col(o.c||"#3a4058");if(lx===0||ly===0)return sh(b,-16);if((lx===3||lx===t-3)&&(ly===3||ly===t-3))return sh(b,26);var k=(ly===1?7:0)+((lx+ly)%7===0?3:0);return sh(b,k)},
 agua:function(x,y,o){var b=col(o.c||"#1a2a5c"),w=vn(x,y,14);return sh(b,Math.round((w-.5)*16))},
 cancha:function(x,y,o){var b=col(o.c||"#24486a"),n=HC(x,y);return sh(b,n>.97?6:n<.03?-6:0)},
 alfombra:function(x,y,o){var b=col(o.c||"#5a1f3a"),p=((x+y)%6+6)%6;return sh(b,p===0?-8:p===3?5:0)},
 ladrillo:function(x,y,o){var bw=12,bh=6,row=Math.floor((y-o.y)/bh),lx=(((x-o.x)+(row%2?6:0))%bw+bw)%bw,ly=((y-o.y)%bh+bh)%bh,b=col(o.c||"#8a4a3a");if(lx===0||ly===0)return sh(b,-26);var k=Math.round((H(Math.floor(((x-o.x)+(row%2?6:0))/bw),row)-.5)*14)+(ly===1?6:0);if(HC(x,y)>.97)k-=10;return sh(b,k)},
 imper:function(x,y,o){var b=col(o.c||"#7a2e3c"),k=Math.round((vn(x,y,36)-.5)*12);var s=o.s||64;if(((y-o.y)%s+s)%s===0||((x-o.x)%(s*2)+s*2)%(s*2)===0)k-=12;else if(((y-o.y)%s+s)%s===1)k+=6;if(HC(x,y)>.96)k+=6;return sh(b,k)},
 losa:function(x,y,o){var t=o.t||32,lx=((x-o.x)%t+t)%t,ly=((y-o.y)%t+t)%t,tx=Math.floor((x-o.x)/t),ty=Math.floor((y-o.y)/t),b=col(o.c||"#4a4466");if(lx===0||ly===0)return sh(b,-15);var k=Math.round((H(tx+3,ty+5)-.5)*10)+(ly===1||lx===1?7:0)+(lx===t-1||ly===t-1?-5:0);if(HC(x,y)>.985)k+=8;return sh(b,k)},
 void:function(){return null}};
M.MAT=MAT;
/* ---------- mapa ---------- */
function Mp(si,W,Hh,seed){this.si=si;this.W=W;this.H=Hh;this.gw=Math.ceil(W/CS);this.gh=Math.ceil(Hh/CS);this.sol=new Uint8Array(this.gw*this.gh);this.P=[];this.D=[];this.tall=[];this.bk={};this.lights=[];this.emit=[];this.water=[];this.top=[];this.hz=[];this.secret={};this.r=rng(seed||si*977+13);this.amb={};this.start={x:W/2,y:Hh/2};this.bossAt=null;this.par=null}
var MP=Mp.prototype;
MP.paint=function(x,y,w,h,mat,o){o=o||{};o.x=o.x==null?x:o.x;o.y=o.y==null?y:o.y;this.P.push([Math.round(x),Math.round(y),Math.round(w),Math.round(h),mat,o]);if(mat==="void")this.solid(x,y,w,h,2);return this};
MP.draw=function(fn){this.D.push(fn);return this};
MP.solid=function(x,y,w,h,v){v=v==null?1:v;var x0=Math.max(0,Math.floor(x/CS)),y0=Math.max(0,Math.floor(y/CS)),x1=Math.min(this.gw-1,Math.ceil((x+w)/CS)-1),y1=Math.min(this.gh-1,Math.ceil((y+h)/CS)-1);for(var j=y0;j<=y1;j++)for(var i=x0;i<=x1;i++)this.sol[j*this.gw+i]=v;return this};
MP.clear=function(x,y,w,h){return this.solid(x,y,w,h,0)};
MP.cell=function(x,y){var i=Math.floor(x/CS),j=Math.floor(y/CS);if(i<0||j<0||i>=this.gw||j>=this.gh)return 1;return this.sol[j*this.gw+i]};
MP.free=function(x,y,fly){var c=this.cell(x,y);return c===0||(fly&&c===2)};
MP.box=function(x,y,hw,hh,fly){return!this.free(x-hw,y-hh,fly)||!this.free(x+hw,y-hh,fly)||!this.free(x-hw,y+hh,fly)||!this.free(x+hw,y+hh,fly)};
MP.add=function(o){o.base=o.base==null?o.y+o.img.height:o.base;this.tall.push(o);var k0=Math.floor(o.x/256),k1=Math.floor((o.x+o.img.width)/256),j0=Math.floor(o.y/256),j1=Math.floor((o.y+o.img.height)/256);for(var i=k0;i<=k1;i++)for(var j=j0;j<=j1;j++){var k=i+","+j;(this.bk[k]||(this.bk[k]=[])).push(o)}return o};
MP.light=function(x,y,r,c,a,fl){this.lights.push([x,y,r,c,a||.3,fl||0]);return this};
MP.near=function(x,y,fly){/* celda libre más cercana (espiral) */var i0=Math.floor(x/CS),j0=Math.floor(y/CS);/* solo la orilla de cada vuelta, en el mismo orden de antes: era 14 veces más trabajo */for(var r=0;r<40;r++)for(var dj=-r;dj<=r;dj++)for(var paso=dj===-r||dj===r||!r?1:2*r,di=-r;di<=r;di+=paso){var i=i0+di,j=j0+dj;if(i<1||j<1||i>=this.gw-1||j>=this.gh-1)continue;var c=this.sol[j*this.gw+i];if(c===0||(fly&&c===2))return[i*CS+CS/2,j*CS+CS/2]}return[x,y]};
/* hornear el piso: materiales por pixel y luego trazos encima */
MP.bakeStart=function(rx,ry,rw,rh){rx=rx||0;ry=ry||0;var W=rw||this.W,Hh=rh||this.H,a=cv(W,Hh);return this.bk0={rx:rx,ry:ry,W:W,H:Hh,c:a[0],g:a[1],id:a[1].createImageData(W,Hh),p:0,y:null}};
/* pinta materiales hasta agotar los ms (ms=0: todo). Devuelve true al terminar */
MP.bakeStep=function(ms){var b=this.bk0,D=b.id.data,W=b.W,rx=b.rx,ry=b.ry,t0=ms?performance.now():0,rows=0;
 for(;b.p<this.P.length;b.p++,b.y=null){var q=this.P[b.p],x0=Math.max(rx,q[0]),y0=Math.max(ry,q[1]),x1=Math.min(rx+W,q[0]+q[2]),y1=Math.min(ry+b.H,q[1]+q[3]),f=MAT[q[4]],o=q[5],clip=o.clip;if(b.y==null)b.y=y0;
  for(;b.y<y1;b.y++){var y=b.y,i=((y-ry)*W+(x0-rx))*4;for(var x=x0;x<x1;x++,i+=4){if(clip&&!clip(x,y))continue;var v=f(x,y,o);if(!v){D[i+3]=0;continue}D[i]=v[0];D[i+1]=v[1];D[i+2]=v[2];D[i+3]=255}
   if(ms&&(++rows&7)===0&&performance.now()-t0>ms){b.y++;return false}}}
 return true};
MP.bakeEnd=function(){var b=this.bk0,g=b.g,self=this;g.putImageData(b.id,0,0);g.save();g.translate(-b.rx,-b.ry);this.D.forEach(function(fn){fn(g,self)});g.restore();this.floor=b.c;this.fx=b.rx;this.fy=b.ry;this.P=null;this.D=null;this.bk0=null};
MP.bake=function(rx,ry,rw,rh){this.bakeStart(rx,ry,rw,rh);this.bakeStep(0);this.bakeEnd()};
/* ¿qué objetos altos caen en pantalla? */
MP.visible=function(x,y,w,h){var out=[],seen=new Set(),k0=Math.floor(x/256)-1,k1=Math.floor((x+w)/256)+1,j0=Math.floor(y/256)-1,j1=Math.floor((y+h)/256)+1;for(var i=k0;i<=k1;i++)for(var j=j0;j<=j1;j++){var b=this.bk[i+","+j];if(!b)continue;for(var n=0;n<b.length;n++){var o=b[n];if(seen.has(o))continue;seen.add(o);if(o.x>x+w||o.y>y+h||o.x+o.img.width<x||o.y+o.img.height<y)continue;out.push(o)}}return out};
M.Mp=Mp;
/* ---------- movimiento con colisión (deslizar por paredes y doblar esquinas) ---------- */
M.move=function(o,dx,dy,hw,hh,fly){var m=M.cur;if(!m){o.x+=dx;o.y+=dy;return}hw=hw||5;hh=hh||3;
 var steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/6)),sx=dx/steps,sy=dy/steps;
 for(var s=0;s<steps;s++){var nx=o.x+sx;if(!m.box(nx,o.y,hw,hh,fly))o.x=nx;else if(Math.abs(sx)>Math.abs(sy)*.5){/* asistencia de esquina */for(var k=1;k<=4;k++){if(!m.box(nx,o.y-k,hw,hh,fly)){o.y-=Math.min(1,k);break}if(!m.box(nx,o.y+k,hw,hh,fly)){o.y+=Math.min(1,k);break}}}
  var ny=o.y+sy;if(!m.box(o.x,ny,hw,hh,fly))o.y=ny;else if(Math.abs(sy)>Math.abs(sx)*.5){for(var k2=1;k2<=4;k2++){if(!m.box(o.x-k2,ny,hw,hh,fly)){o.x-=Math.min(1,k2);break}if(!m.box(o.x+k2,ny,hw,hh,fly)){o.x+=Math.min(1,k2);break}}}}
 o.x=Math.max(hw,Math.min(m.W-hw,o.x));o.y=Math.max(hh,Math.min(m.H-hh,o.y))};
/* si algo quedó dentro de una pared (empujes, teletransportes), lo saca a la celda libre más cercana */
M.unstick=function(o,fly){var m=M.cur;if(!m)return;if(m.box(o.x,o.y,4,2,fly)){var p=m.near(o.x,o.y,fly);o.x=p[0];o.y=p[1]}};
/* ---------- campo de flujo: BFS desde el héroe; cada bug sigue el gradiente para rodear obstáculos ---------- */
var FF={n:96,d:null,q:null,i0:0,j0:0,t:-1,pi:-1,pj:-1};
M.flow=function(px,py){var m=M.cur;if(!m)return;var n=FF.n,pi=Math.floor(px/CS),pj=Math.floor(py/CS);if(pi===FF.pi&&pj===FF.pj&&FF.d)return;FF.pi=pi;FF.pj=pj;
 if(!FF.d){FF.d=new Int16Array(n*n);FF.q=new Int32Array(n*n)}var d=FF.d,q=FF.q,i0=pi-(n>>1),j0=pj-(n>>1);FF.i0=i0;FF.j0=j0;d.fill(-1);
 var gw=m.gw,gh=m.gh,sol=m.sol,h=0,t=0;function ok(i,j){var I=i+i0,J=j+j0;return i>=0&&j>=0&&i<n&&j<n&&I>=0&&J>=0&&I<gw&&J<gh&&sol[J*gw+I]===0}
 var si=n>>1,sj=n>>1;d[sj*n+si]=0;q[t++]=sj*n+si;
 while(h<t){var c=q[h++],ci=c%n,cj=(c-ci)/n,cd=d[c]+1;
  if(ci>0&&d[c-1]<0&&ok(ci-1,cj)){d[c-1]=cd;q[t++]=c-1}if(ci<n-1&&d[c+1]<0&&ok(ci+1,cj)){d[c+1]=cd;q[t++]=c+1}
  if(cj>0&&d[c-n]<0&&ok(ci,cj-1)){d[c-n]=cd;q[t++]=c-n}if(cj<n-1&&d[c+n]<0&&ok(ci,cj+1)){d[c+n]=cd;q[t++]=c+n}}};
/* dirección sugerida para un bug en (x,y); null = ve directo */
M.dir=function(x,y){var m=M.cur;if(!m||!FF.d)return null;var n=FF.n,i=Math.floor(x/CS)-FF.i0,j=Math.floor(y/CS)-FF.j0;if(i<1||j<1||i>=n-1||j>=n-1)return null;var d=FF.d,c=j*n+i,v=d[c];if(v<0||v<3)return null;
 var best=v,bx=0,by=0;for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){if(!di&&!dj)continue;var w=d[c+dj*n+di];if(w<0)continue;if(di&&dj&&(d[c+di]<0||d[c+dj*n]<0))continue;var cost=w+(di&&dj?.4:0);if(cost<best){best=cost;bx=di;by=dj}}
 if(!bx&&!by)return null;var l=Math.hypot(bx,by);return[bx/l,by/l]};
/* ¿hay pared entre dos puntos? (para decidir si un bug puede ir directo) */
M.clear=function(x0,y0,x1,y1){var m=M.cur;if(!m)return true;var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),n=Math.ceil(l/10);for(var i=1;i<n;i++){if(m.cell(x0+dx*i/n,y0+dy*i/n)!==0)return false}return true};
/* ================= SPRITES DE UTILERÍA (motor PX: luz arriba-izquierda, rampas con tono) ================= */
var SPC={},sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
function mk(key,w,h,pal,fn){if(SPC[key])return SPC[key];/* objetos rehechos en g_utileria.js */if(M.UT){var q=/^(.*?)(\d*)$/.exec(key),U=M.UT[q[1]];if(U){var r=U(+(q[2]||0),key);if(r){r.__k=key;r.__tx=1;return SPC[key]=r}}}var s=new PX.S(w,h,pal),tx=M.TXP&&M.TXP(key,pal);if(tx)s.tx=tx;fn(s);var o=SPC[key]=s.render();o.__k=key;return o}
M.mk=mk;M.SPC=SPC;
var SPR={
 arbol:function(v){var P=[["#2f8a5a","#1f5a3e"],["#8a5ad6","#5a3aa0"],["#3aa070","#24704e"],["#d65a8a","#8a3a6a"]][v%4];return mk("arbol"+v,44,54,{h:P[0],s:P[1],t:"#5a3a2e"},function(s){s.rect(20,30,5,20,"t",cyl(22,3,30,50));s.cap(22,38,14,30,1.2,"t",2);s.cap(23,36,31,29,1.2,"t",2);s.ell(22,20,17,14,"s",sph(18,14,17,14,.1));s.ell(14,22,10,9,"h",sph(11,18,10,9,.2));s.ell(29,21,11,9,"h",sph(26,17,11,9,.2));s.ell(22,13,12,10,"h",sph(19,9,12,10,.3));s.ell(20,26,9,6,"s",sph(18,24,9,6,0),{under:1});if(v===1||v===3)for(var i=0;i<14;i++){s.dot(10+((i*7)%26),8+((i*11)%20),v===1?"#d9b8ff":"#ffc0dd",3)}})},
 palma:function(){return mk("palma",40,64,{t:"#7a5a3a",h:"#3aa070"},function(s){for(var i=0;i<10;i++)s.rect(18+Math.round(Math.sin(i*.4)*2),20+i*4,5,4,"t",cyl(20,3,20,62));for(var k=0;k<6;k++){var a=k/6*TAU+.3;s.cap(20,18,20+Math.cos(a)*17,18+Math.sin(a)*9+5,2,"h",sph(16,12,14,10,.1))}s.ell(20,18,4,3,"h",3)})},
 banca:function(){return mk("banca",30,16,{m:"#a06a3a",f:"#3a3a5a"},function(s){s.rect(3,9,2,6,"f",2);s.rect(25,9,2,6,"f",2);s.rect(1,7,28,3,"m",flat(3));s.rect(1,2,28,3,"m",flat(2));s.rect(2,5,1,3,"f",2);s.rect(27,5,1,3,"f",2)})},
 bote:function(){return mk("bote",12,16,{b:"#3a7a5a",l:"#2a2a40"},function(s){s.rect(2,4,8,11,"b",cyl(6,4,4,15));s.ell(6,4,4.5,1.6,"l",3);s.rect(2,8,8,1,"b",1,{on:1})})},
 hidrante:function(){return mk("hidr",10,14,{r:"#ff3d4d"},function(s){s.rect(3,4,5,9,"r",cyl(5,3,4,13));s.ell(5,4,3,2,"r",sph(4,3,3,2,.2));s.rect(1,7,8,2,"r",2)})},
 auto:function(v){var c=["#ff3d6b","#2cf5ff","#ffd23c","#3dff7a","#9b5cff","#f0f0ff"][v%6];return mk("auto"+v,40,26,{b:c,v:"#1c2a4a",k:"#1a1626",l:"#fff6b0",r:"#ff3d4d"},function(s){s.ell(8,21,4,4,"k",sph(7,20,4,4));s.ell(31,21,4,4,"k",sph(30,20,4,4));s.rect(2,11,36,10,"b",cyl(20,18,11,21,.1));s.poly([9,11,13,4,28,4,33,11],"b",sph(18,5,12,6,.2));s.poly([12,10,15,6,20,6,20,10],"v",flat(3));s.poly([22,10,22,6,27,6,30,10],"v",flat(2));s.rect(36,13,2,3,"l",4,{nol:1});s.rect(2,13,2,3,"r",3,{nol:1});s.rect(4,16,32,1,"b",1,{on:1})})},
 lampara:function(){return ST.SP.lamp},
 semaforo:function(){return mk("sema",12,42,{p:"#3a3a5a",r:"#ff3d4d",y:"#ffd23c",g:"#3dff7a"},function(s){s.rect(5,12,2,29,"p",cyl(6,1.5,12,41));s.rect(3,1,6,13,"p",flat(1));s.ell(6,4,1.6,1.6,"r",4,{nol:1});s.ell(6,7.5,1.6,1.6,"y",1,{nol:1});s.ell(6,11,1.6,1.6,"g",1,{nol:1})})},
 parada:function(){return mk("parada",52,38,{t:"#2cf5ff",p:"#3a3a5a",b:"#a06a3a",a:"#ff4fd8"},function(s){s.rect(2,2,48,5,"t",flat(3));s.rect(4,7,2,30,"p",2);s.rect(46,7,2,30,"p",2);s.rect(30,8,14,20,"a",flat(2));s.rect(31,9,12,18,"#ffd9f0",null,{fx:1,nol:1});s.rect(8,26,20,3,"b",3);s.rect(9,29,1,7,"p",1);s.rect(26,29,1,7,"p",1)})},
 kiosko:function(){return mk("kiosko",120,104,{r:"#2c8a6a",c:"#e8e2f4",b:"#8a7aa8",d:"#ffd23c",f:"#ff4fd8"},function(s){s.ell(60,88,56,14,"b",cyl(60,56,74,102));s.ell(60,84,54,12,"b",sph(52,78,54,12,.3));for(var i=0;i<7;i++){var a=Math.PI*(i/6),x=60-Math.cos(a)*44,yb=84+Math.sin(a)*4;s.rect(x-2,40+Math.sin(a)*4,4,yb-40,"c",cyl(x,2,40,yb))}s.poly([10,42,60,8,110,42,60,52],"r",sph(48,22,40,26,.15));s.poly([10,42,60,52,110,42,110,46,60,56,10,46],"r",flat(1));s.rect(59,0,2,10,"c",3);s.poly([61,1,70,4,61,7],"f",3);for(var k=0;k<12;k++)s.dot(12+k*8.5,46+Math.sin(k/11*Math.PI)*6,k%2?"d":"f",4,1);s.rect(52,94,16,8,"b",flat(3))})},
 fuente:function(){return mk("fuente",76,50,{p:"#8a84a8",a:"#3a7aff",w:"#bfe8ff"},function(s){s.ell(38,36,36,13,"p",cyl(38,36,26,49));s.ell(38,33,34,11,"p",sph(30,28,34,11,.3));s.ell(38,33,29,8,"a",flat(2),{nol:1});s.ell(33,31,12,3,"a",flat(3),{on:1,nol:1});s.rect(35,12,6,22,"p",cyl(38,3,12,34));s.ell(38,12,10,4,"p",sph(35,10,10,4,.2));s.ell(38,11,7,2.4,"a",3,{nol:1});s.ell(38,6,2,3,"w",4,{nol:1})})},
 puesto:function(v){var A=[["#ff3d6b","#ffd9e4"],["#2cf5ff","#e8fdff"],["#ffd23c","#fff7d0"],["#3dff7a","#e2ffe9"],["#9b5cff","#efe4ff"]][v%5];return mk("puesto"+v,68,56,{a:A[0],w:A[1],t:"#7a4a3a",m:"#e8e2f4",p:"#5a5a7a"},function(s){s.rect(4,22,2,32,"p",2);s.rect(62,22,2,32,"p",2);s.rect(2,34,64,18,"t",cyl(34,32,34,52,.1));s.rect(2,32,64,4,"m",flat(3));var gc=[["#ff8a2a","#ffd23c","#3dff7a"],["#ff4fd8","#2cf5ff","#ffd23c"],["#e8e2f4","#ffd23c","#ff3d4d"]][v%3];for(var i=0;i<24;i++)s.dot(6+((i*5)%58),28+(i%3),gc[i%3],3);for(var k=0;k<7;k++)s.poly([1+k*9.5,6,10.5+k*9.5,6,10.5+k*9.5,20,1+k*9.5,24],k%2?"w":"a",sph(30,4,40,14,.1));s.rect(1,4,66,3,"a",flat(1));for(var j=0;j<8;j++)s.dot(4+j*8.5,25,j%2?"#ffd23c":"#fff3c0",4,1)})},
 carrito:function(){return ST.SP.cart},
 cajas:function(){return mk("cajas",28,24,{c:"#a0703a",f:"#ff8a2a",g:"#3dff7a"},function(s){s.rect(1,10,14,13,"c",flat(2));s.rect(1,10,14,2,"c",3);s.rect(14,12,13,11,"c",flat(1));s.rect(14,12,13,2,"c",3);s.rect(6,2,12,9,"c",flat(2));s.rect(6,2,12,2,"c",3);for(var i=0;i<4;i++){s.dot(8+i*2,1,i%2?"f":"g",3)}})},
 barril:function(){return mk("barril",14,18,{b:"#3a6aa0",r:"#2a2a40"},function(s){s.rect(2,3,10,14,"b",cyl(7,5,3,17));s.ell(7,3,5,1.8,"b",4);s.rect(2,7,10,1,"r",2,{on:1});s.rect(2,13,10,1,"r",2,{on:1})})},
 tinaco:function(){return ST.SP.tinaco},
 antena:function(){return ST.SP.ant},
 clima:function(){return mk("clima",20,18,{c:"#c8c4dc",f:"#3a3a5a"},function(s){s.rect(1,4,18,13,"c",cyl(10,9,4,17));s.rect(1,2,18,3,"c",4);s.ell(10,10,5,5,"f",flat(1));for(var a=0;a<4;a++)s.cap(10,10,10+Math.cos(a*1.57)*4,10+Math.sin(a*1.57)*4,.5,"c",1)})},
 antenaP:function(){return mk("parab",18,18,{d:"#e8e4f4",p:"#5a5a7a"},function(s){s.rect(8,10,2,7,"p",2);s.ell(9,7,8,6,"d",sph(6,5,8,6,.2));s.ell(10,8,5,3.5,"d",1,{on:1});s.cap(9,7,13,3,.5,"p",2)})},
 palomar:function(){return mk("palomar",36,40,{w:"#8a5a3a",r:"#5a3a3a",h:"#1a1020"},function(s){s.rect(4,14,28,25,"w",cyl(18,14,14,39,.1));s.poly([1,15,18,2,35,15],"r",sph(14,6,16,10,.2));for(var j=0;j<2;j++)for(var i=0;i<3;i++)s.ell(10+i*8,21+j*8,2.4,2.4,"h",flat(0),{nol:1});s.rect(4,30,28,1,"w",1,{on:1})})},
 calentador:function(){return mk("calent",14,24,{c:"#e8e4f4",p:"#8a8ab0"},function(s){s.rect(2,4,10,18,"c",cyl(7,5,4,22));s.ell(7,4,5,2,"c",4);s.rect(5,0,1,5,"p",2);s.rect(9,1,1,4,"p",2)})},
 pilar:function(){return ST.SP.pillar},
 maquina:function(v){var c=["#ff3d6b","#2cf5ff","#3dff7a"][v%3];return mk("maq"+v,20,34,{b:c,g:"#bfe8ff",k:"#1a1626"},function(s){s.rect(1,1,18,32,"b",cyl(10,9,1,33,.1));s.rect(3,4,10,20,"g",flat(3));for(var i=0;i<4;i++)s.rect(4,6+i*5,8,1,i%2?"#ffd23c":"#ff8fd8",null,{fx:1,nol:1});s.rect(14,6,3,8,"k",2);s.rect(3,27,14,3,"k",1)})},
 torniquete:function(){return mk("torni",18,20,{m:"#b8bcd8",r:"#3dff7a"},function(s){s.rect(2,6,14,13,"m",cyl(9,7,6,19));s.rect(2,4,14,3,"m",4);s.dot(13,9,"r",4,1);s.cap(9,10,17,8,.8,"m",3)})},
 taquilla:function(){return mk("taquilla",48,44,{w:"#3a4468",g:"#7ff0ff",s:"#ff4fd8"},function(s){s.rect(2,8,44,35,"w",cyl(24,22,8,43,.1));s.rect(2,4,44,5,"w",4);s.rect(8,16,32,12,"g",flat(2));s.rect(8,16,32,2,"g",4,{on:1});s.rect(6,30,36,3,"w",3)})},
 servidor:function(){return ST.SP.server},
 cristal:function(v){var c=["#2cf5ff","#ff4fd8","#3dff7a"][v%3];return mk("crist"+v,20,30,{c:c},function(s){s.poly([10,1,17,12,13,28,7,28,3,12],"c",sph(7,9,8,12,.3));s.poly([10,1,10,28,7,28,3,12],"c",1,{on:1})})},
 aro:function(){return mk("aro",18,46,{p:"#8a8ab0",b:"#e8e4f4",r:"#ff8a2a"},function(s){s.rect(8,16,2,29,"p",cyl(9,1.5,16,45));s.rect(1,2,16,12,"b",flat(3));s.rect(5,6,8,5,"b",1,{on:1});s.ell(9,15,5,1.6,"r",3)})},
 vela:function(){return mk("vela",8,14,{w:"#f4ecd6",f:"#ffd23c"},function(s){s.rect(2,6,4,8,"w",cyl(4,2,6,14));s.ell(4,3.5,1.6,2.6,"f",4,{nol:1})})},
 cempa:function(){return mk("cempa",12,10,{o:"#ff8a1f",g:"#2f8a4a"},function(s){s.rect(5,5,2,5,"g",2);s.ell(4,4,3,3,"o",sph(3,3,3,3,.2));s.ell(8,5,3,3,"o",sph(7,4,3,3,.2))})},
 nubeP:function(){return ST.SP.cloud},
 gato:function(){return ST.SP.cat}};
M.SPR=SPR;
/* poner un objeto: x,y = pies (centro de la base). foot = [ancho,alto] de colisión */
function put(m,img,x,y,foot,o){o=o||{};if(!o.noShadow){var sw=Math.max(4,img.width*.36);m.draw(function(g){g.fillStyle="rgba(8,4,20,.38)";g.beginPath();g.ellipse(x,y-1,sw,Math.max(2,sw*.3),0,0,TAU);g.fill()})}var t=m.add({img:img,x:Math.round(x-img.width/2),y:Math.round(y-img.height),base:Math.round(y),fade:o.fade,fly:o.fly});if(foot)m.solid(x-foot[0]/2,y-foot[1],foot[0],foot[1]);if(o.light)m.light(x+(o.lx||0),y-img.height+(o.ly||0),o.light[1]||40,o.light[0],o.light[2]||.3,o.light[3]||0);return t}
M.put=put;
/* ================= EDIFICIOS EN 3/4 (techo arriba, fachada abajo) ================= */
var SIGNS=["TACOS","FARMACIA","24H","ABARROTES","BILLAR","KARAOKE","LAVANDERIA","NEONIA","PAPELERIA","TORTAS","ESTETICA","CAFE","GYM","OPTICA","CIBER","PAN","POZOLE","HOTEL","DENTISTA","DISCOS"];
var NEON=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff7a3d","#9b5cff"];
M.SIGNS=SIGNS;M.NEON=NEON;
function roofItems(g,w,h,r,rr,kind){var n=Math.floor(w*h/1100)+2;
 /* manchas de agua y tuberías */for(var s=0;s<Math.floor(w*h/1800);s++){g.fillStyle="rgba(8,4,20,"+(.1+r()*.12)+")";g.beginPath();g.ellipse(4+r()*(w-8),4+r()*(h-8),3+r()*9,2+r()*4,0,0,TAU);g.fill()}
 for(var p=0;p<Math.floor(w/70);p++){var py=6+r()*(h-12),px=4+r()*(w*.4),pl=w*.3+r()*w*.3;R(g,px,py,pl,2,"#7a7698");R(g,px,py,pl,1,"#b8b4d0")}
 for(var i=0;i<n;i++){var x=6+r()*(w-26),y=6+r()*(h-24),k=r();
  if(k<.28){/* tinaco negro */R(g,x+1,y+9,12,3,"rgba(8,4,20,.35)");g.fillStyle="#22222e";g.beginPath();g.ellipse(x+6,y+6,6,6,0,0,TAU);g.fill();g.strokeStyle="#3a3a50";g.beginPath();g.ellipse(x+6,y+6,4,4,0,0,TAU);g.stroke();R(g,x+3,y+2,3,1,"#5a5a7a")}
  else if(k<.48){/* clima */R(g,x+1,y+7,11,2,"rgba(8,4,20,.35)");R(g,x,y,11,7,"#b8b4cc");R(g,x,y,11,1,"#e8e4f4");g.fillStyle="#4a4a68";g.beginPath();g.arc(x+5.5,y+3.5,2.4,0,TAU);g.fill()}
  else if(k<.6){/* tragaluz */R(g,x,y,14,10,rr[0]);R(g,x+1,y+1,12,8,"#5ab0e8");R(g,x+1,y+1,12,2,"#a8e0ff");R(g,x+7,y+1,1,8,rr[1])}
  else if(k<.72){/* panel solar */R(g,x,y,16,9,"#1a2a5a");for(var a=0;a<16;a+=4)R(g,x+a,y,1,9,"#2a4a8a");R(g,x,y+4,16,1,"#2a4a8a");R(g,x,y,16,1,"#5a7ad6")}
  else if(k<.82){/* tendedero */g.strokeStyle="#9a96b8";g.beginPath();g.moveTo(x,y+3);g.lineTo(x+18,y+5);g.stroke();for(var j=0;j<4;j++)R(g,x+2+j*4,y+3+j*.5,3,4,NEON[(j+i)%6])}
  else if(k<.9){/* antena */R(g,x+4,y,1,10,"#8a8fb0");R(g,x+1,y+2,7,1,"#8a8fb0");R(g,x+2,y+5,5,1,"#8a8fb0");R(g,x+5,y+10,6,1,"rgba(8,4,20,.4)")}
  else if(k<.93){/* tanque de gas */R(g,x+1,y+12,8,2,"rgba(8,4,20,.4)");R(g,x,y,8,12,"#d8d4e8");R(g,x,y,8,2,"#f4f0ff");R(g,x+6,y,2,12,"#a8a4c0");R(g,x+3,y-2,2,2,"#8a86a8")}
  else if(k<.96){/* macetas */for(var mm=0;mm<3;mm++){R(g,x+mm*6,y+4,5,4,"#a0503a");R(g,x+mm*6,y+1,5,3,["#3aa060","#ff4fd8","#ffd23c"][mm]);R(g,x+mm*6+1,y,3,1,"#2f8a4a")}}
  else{/* parabólica */g.fillStyle="#e8e4f4";g.beginPath();g.ellipse(x+5,y+5,5,4,-.4,0,TAU);g.fill();g.fillStyle="#b8b4cc";g.beginPath();g.ellipse(x+6,y+6,3,2,-.4,0,TAU);g.fill()}}}
/* fachada: pisos con ventanas, planta baja con negocio, toldo y letrero de neón */
function bldImg(o,r){var w=o.w,Ht=o.h,hb=o.hb,rh=Ht-hb,a=cv(w,Ht),c=a[0],g=a[1];if(!o.roofSet){var rk=r();o.roof=rk<.22?"#7a2e3c":rk<.36?"#b8b0c8":rk<.52?"#8a4a3a":o.roof;o.roofKind=rk<.22?"imper":rk<.36?"blanco":rk<.52?"ladrillo":"grava"}var wr=PX.ramp(o.wall),rr=PX.ramp(o.roof);
 /* techo */R(g,0,0,w,rh,rr[2]);for(var i=0;i<w*rh*.07;i++)R(g,r()*w,r()*rh,1,1,r()<.5?rr[1]:rr[3]);
 if(o.roofKind==="ladrillo"){for(var ly=4;ly<rh-2;ly+=6){R(g,2,ly,w-4,1,rr[0]);for(var lx=((ly/6)%2?6:0)+2;lx<w-2;lx+=12)R(g,lx,ly,1,6,rr[0])}}
 if(o.roofKind==="imper"||o.roofKind==="blanco"){for(var sy=10;sy<rh-4;sy+=20){R(g,2,sy,w-4,1,rr[1]);R(g,2,sy+1,w-4,1,rr[3])}}
 if(o.imper){for(var y=8;y<rh-4;y+=14)R(g,2,y,w-4,1,rr[1])}
 R(g,0,0,w,2,rr[4]);R(g,0,0,2,rh,rr[3]);R(g,w-2,0,2,rh,rr[1]);R(g,0,rh-2,w,2,rr[3]);R(g,2,2,w-4,1,rr[0]);R(g,2,2,1,rh-4,rr[1]);
 if(o.items!==false)roofItems(g,w,rh-4,r,rr);
 if(o.roofFn)o.roofFn(g,w,rh,r);
 /* fachada */var y0=rh;R(g,0,y0,w,hb,wr[2]);
 for(var k=0;k<w*hb*.05;k++)R(g,r()*w,y0+r()*hb,1,1,r()<.5?wr[1]:wr[3]);
 R(g,0,y0,w,1,wr[4]);R(g,0,y0+1,w,2,wr[0]);R(g,0,y0,1,hb,wr[3]);R(g,w-1,y0,1,hb,wr[0]);
 var gf=Math.min(22,hb-6),up=hb-gf-3,fl=Math.max(0,Math.floor(up/13));
 for(var f=0;f<fl;f++){var fy=y0+4+f*13;if(f>0)R(g,1,fy-2,w-2,1,wr[1]);var ww=o.winW||5,gap=o.winGap||5,cols=Math.floor((w-6)/(ww+gap)),ox=Math.floor((w-cols*(ww+gap)+gap)/2);
  for(var q=0;q<cols;q++){var wx=ox+q*(ww+gap),lit=r(),gc=lit<.35?"#ffd98a":lit<.47?"#7ff0ff":lit<.53?"#ff8fd8":"#1a1532";R(g,wx-1,fy-1,ww+2,9,wr[0]);R(g,wx,fy,ww,7,gc);if(lit<.53){R(g,wx,fy,ww,1,"#fff4d0");if(r()<.3)R(g,wx,fy,Math.ceil(ww/2),7,PX.mix(gc,"#ff4fd8",.4))}else R(g,wx,fy,1,7,"#2a2450");R(g,wx-1,fy+7,ww+2,1,wr[3]);
   if(r()<.12){R(g,wx-2,fy+7,ww+4,1,"#c8c4dc");for(var pl=0;pl<ww;pl+=2)R(g,wx+pl,fy+5,1,2,"#3dbf6a")}}}
 /* planta baja */var gy=y0+hb-gf;R(g,1,gy-1,w-2,1,wr[4]);
 if(o.shop!==false){var shopW=w-8,sx=4,lit=o.lit==null?r()<.75:o.lit;
  if(lit){R(g,sx,gy+5,shopW,gf-6,"#2a1a2e");R(g,sx+1,gy+6,shopW-2,gf-8,o.glow||"#ffcf7a");R(g,sx+1,gy+gf-6,shopW-2,4,"#ffe9b0");for(var b=0;b<shopW;b+=6)R(g,sx+b,gy+6,1,gf-8,"#3a2a2e");
   /* gente adentro: siluetas */for(var pp=0;pp<2;pp++)if(r()<.5){var px=sx+4+r()*(shopW-10);R(g,px,gy+gf-11,3,6,"#6a3a4a");R(g,px,gy+gf-13,3,2,"#6a3a4a")}}
  else{R(g,sx,gy+5,shopW,gf-6,"#4a4868");for(var sl=gy+6;sl<gy+gf-1;sl+=2)R(g,sx,sl,shopW,1,"#5c5a7c");if(r()<.6){R(g,sx+4+r()*(shopW-16),gy+8,8,5,NEON[Math.floor(r()*6)])}}
  /* toldo */var ac=o.awn||NEON[Math.floor(r()*6)];for(var t=0;t<shopW;t+=6){R(g,sx+t,gy+1,3,4,ac);R(g,sx+t+3,gy+1,3,4,"#f4ecf8")}R(g,sx,gy+4,shopW,1,"rgba(8,4,20,.4)");
  var door=sx+Math.floor(r()*(shopW-10));R(g,door,gy+gf-13,8,13,"#1a1226");R(g,door+1,gy+gf-12,6,1,"#3a2a40")}
 R(g,0,Ht-1,w,1,wr[0]);
 /* letrero */if(o.sign){var tx=o.sign,sw=tx.length*4+3,sx2=Math.round((w-sw)/2),sy=Math.max(y0+3,gy-12);ST.sign(g,tx,sx2,sy,o.signC||"#ff4fd8",null);o._sx=sx2+sw/2;o._sy=sy+4;o._sw=sw}
 return c}
M.bldImg=bldImg;
/* edificio sólido completo: x,y = esquina superior del techo; w,h = tamaño dibujado; hb = alto de fachada */
function bld(m,x,y,w,h,o){o=o||{};var r=m.r;o.roofSet=o.roofSet||!!o.roof;o.w=w;o.h=h;o.hb=o.hb||Math.min(h-20,32+Math.floor(r()*4)*10);o.wall=o.wall||["#4a3a6a","#3a4a6a","#5a3a5a","#4a4466","#3e3a5e","#5a4060"][Math.floor(r()*6)];o.roof=o.roof||["#3a344f","#40394f","#343048"][Math.floor(r()*3)];
 if(o.sign===undefined&&r()<.7)o.sign=SIGNS[Math.floor(r()*SIGNS.length)];if(o.sign&&!o.signC)o.signC=NEON[Math.floor(r()*NEON.length)];
 var img=(M.ARQ||bldImg)(o,r);m.add({img:img,x:x,y:y,base:y+h});m.solid(x,y,w,h);
 if(o.sign)m.light(x+o._sx,y+o._sy+6,o._sw*1.3,o.signC,.34,r()<.25?1:0);
 if(o.shop!==false)m.light(x+w/2,y+h+4,Math.min(70,w*.5),"#ffcf7a",.12);
 /* sombra de contacto al pie de la fachada */m.draw(function(g){R(g,x,y+h,w,2,"rgba(8,4,20,.35)");R(g,x,y+h+2,w,2,"rgba(8,4,20,.18)");R(g,x+w,y+6,3,h-6,"rgba(8,4,20,.3)")});
 return img}
M.bld=bld;
/* ================= KIT DE CIUDAD ================= */
/* calle con carriles: dir "h" o "v" */
function road(m,x,y,w,h,o){o=o||{};m.paint(x,y,w,h,"asf",{c:o.c});var dir=w>=h?"h":"v";
 m.draw(function(g){var i;if(dir==="h"){var cy=y+Math.floor(h/2);if(o.dbl){R(g,x,cy-2,w,1,"#ffd23c");R(g,x,cy+1,w,1,"#ffd23c")}else for(i=x+8;i<x+w-12;i+=36)R(g,i,cy,18,2,"#d8c060");for(i=x;i<x+w;i+=1){if(H(i,y)>.997)R(g,i,y+4+H(y,i)*(h-8),6,1,"#1a1730")}}
  else{var cx=x+Math.floor(w/2);if(o.dbl){R(g,cx-2,y,1,h,"#ffd23c");R(g,cx+1,y,1,h,"#ffd23c")}else for(i=y+8;i<y+h-12;i+=36)R(g,cx,i,2,18,"#d8c060")}
  /* manchas de aceite y coladeras */var n=Math.floor(w*h/9000);for(i=0;i<n;i++){var px=x+H(i,x+y)*w,py=y+H(y,i+x)*h;g.fillStyle="rgba(10,6,24,.35)";g.beginPath();g.ellipse(px,py,6+H(i,3)*8,2+H(i,4)*3,0,0,TAU);g.fill()}});
 return m}
/* banqueta con guarnición en relieve */
function walk(m,x,y,w,h,o){o=o||{};m.paint(x,y,w,h,"acera",{c:o.c});m.draw(function(g){var c="#56507a",d="#1e1a32";R(g,x,y,w,2,c);R(g,x,y,2,h,c);R(g,x,y+h-2,w,1,"#4a4468");R(g,x,y+h-1,w,1,d);R(g,x+w-1,y,1,h,d);R(g,x+w-2,y,1,h,"#4a4468")});return m}
/* paso de cebra */
function zebra(m,x,y,w,h){m.draw(function(g){if(w>h){for(var i=x+4;i<x+w-4;i+=10)R(g,i,y+3,6,h-6,"rgba(220,216,240,.72)")}else for(var j=y+4;j<y+h-4;j+=10)R(g,x+3,j,w-6,6,"rgba(220,216,240,.72)")})}
function manhole(m,x,y){m.draw(function(g){g.fillStyle="#24223a";g.beginPath();g.ellipse(x,y,8,4.5,0,0,TAU);g.fill();g.fillStyle="#3a3658";for(var i=-5;i<=5;i+=2)R(g,x+i,y-2,1,4,"#3a3658");R(g,x-7,y-1,14,1,"#2e2a48")});m.emit.push({x:x,y:y,k:"vapor"})}
/* charco chico: orilla dispareja, borde hundido arriba, filo de luz abajo y el reflejo del neón partido por el agua */
function puddle(m,x,y,w,c){c=c||"#ff4fd8";var h=Math.max(3,Math.round(w*.3));m.water.push({x:x,y:y,w:w*.8,h:h,c:c});m.draw(function(g){var X=Math.round(x),Y=Math.round(y),s=(X*7+Y*13)%97,j;function an(j){var q=j/(h+.5),b=Math.sqrt(Math.max(0,1-q*q))*w;return[Math.round(-b*(1+.16*Math.sin(j*1.7+s))-(j===((s%3)-1)?w*.16:0)),Math.round(b*(1+.14*Math.sin(j*2.1+s*1.3))+(j===(s%2)?w*.2:0))]}
 for(j=-h;j<=h;j++){var a=an(j),v=(j+h)/(2*h);g.globalAlpha=.8;R(g,X+a[0],Y+j,a[1]-a[0],1,v<.4?"#0b0a24":v<.72?"#141a40":"#1d2958")}
 for(j=-h;j<=h;j++){var e=an(j),f=j>-h?an(j-1):[0,0],k=j<h?an(j+1):[0,0];g.globalAlpha=.8;if(f[0]>e[0])R(g,X+e[0],Y+j,f[0]-e[0],1,"#05030e");if(f[1]<e[1])R(g,X+f[1],Y+j,e[1]-f[1],1,"#05030e");if(j===-h)R(g,X+e[0],Y+j,e[1]-e[0],1,"#05030e");g.globalAlpha=.5;if(k[0]>e[0])R(g,X+e[0],Y+j,k[0]-e[0],1,"#7f9ae0");if(k[1]<e[1])R(g,X+k[1],Y+j,e[1]-k[1],1,"#7f9ae0")}
 var rx=X+Math.round(Math.sin(s)*w*.25);for(j=-h+1;j<h;j++){if((j+s)%4===2)continue;var z=2+Math.round((j+h)/(2*h)*w*.16),o=Math.round(Math.sin(j*1.9+s));g.globalAlpha=.5-.18*(j+h)/(2*h);R(g,rx-z+o,Y+j,z*2,1,c);g.globalAlpha=.4;R(g,rx-(z>>1)+o,Y+j,Math.max(1,z>>1),1,"#fff4e0")}g.globalAlpha=1})}
function grafiti(m,x,y,w,txtS,c){m.draw(function(g){ST.txt(g,txtS,x,y,c);ST.txt(g,txtS,x+1,y,PX.mix(c,"#000000",.4))})}
/* calcomanías del piso: grietas, manchas, basura, hojas, coladeras, tuberías, circuitos… (dan vida al suelo) */
function decals(m,x,y,w,h,set,dens){m.draw(function(g){var n=Math.floor(w*h*(dens||1)/2600),r=M.rng(x*13+y*7+w);for(var i=0;i<n;i++){var k=set[Math.floor(r()*set.length)],px=x+r()*w,py=y+r()*h,j;
  if(k==="grieta"){g.fillStyle="rgba(10,6,24,.55)";var cx=px,cy=py;for(j=0;j<14;j++){g.fillRect(Math.round(cx),Math.round(cy),1,1);cx+=r()<.5?1:0;cy+=r()<.6?1:-1;if(r()<.12){g.fillRect(Math.round(cx)+1,Math.round(cy),1,1)}}}
  else if(k==="mancha"){g.fillStyle="rgba(8,4,20,"+(.12+r()*.16)+")";g.beginPath();g.ellipse(px,py,4+r()*12,2+r()*5,0,0,TAU);g.fill()}
  else if(k==="chicle"){g.fillStyle="rgba(10,6,24,.5)";for(j=0;j<5;j++)g.fillRect(Math.round(px+r()*10),Math.round(py+r()*6),1,1)}
  else if(k==="basura"){g.fillStyle=["#e8e4f4","#ff4fd8","#ffd23c","#3a7bff","#c8c0e0"][Math.floor(r()*5)];g.fillRect(Math.round(px),Math.round(py),2+Math.floor(r()*2),1+Math.floor(r()*2))}
  else if(k==="hoja"){g.fillStyle=["#3a8a4a","#c86a2a","#d6a03a","#5aa05a"][Math.floor(r()*4)];g.fillRect(Math.round(px),Math.round(py),2,1);g.fillRect(Math.round(px)+1,Math.round(py)+1,1,1)}
  else if(k==="coladera"){R(g,px,py,8,6,"#1a1630");for(j=1;j<8;j+=2)R(g,px+j,py+1,1,4,"#3a3658")}
  else if(k==="tubo"){var L=20+r()*60,vert=r()<.5;R(g,px,py,vert?2:L,vert?L:2,"#8a86a8");R(g,px,py,vert?1:L,1,"#c8c4e0");R(g,px+(vert?2:0),py+(vert?0:2),vert?1:L,vert?L:1,"rgba(8,4,20,.4)");for(j=0;j<L;j+=16)R(g,px+(vert?-1:j),py+(vert?j:-1),vert?4:2,vert?2:4,"#6a6688")}
  else if(k==="charco"){g.fillStyle="rgba(120,160,255,.10)";g.beginPath();g.ellipse(px,py,6+r()*10,3+r()*3,0,0,TAU);g.fill();g.fillStyle="rgba(200,220,255,.25)";g.fillRect(Math.round(px-3),Math.round(py-1),4,1)}
  else if(k==="circuito"){var c=r()<.5?"rgba(44,245,255,.35)":"rgba(255,79,216,.3)",cx2=px,cy2=py;g.fillStyle=c;for(j=0;j<4;j++){var L2=8+r()*26,hz=j%2===0;g.fillRect(Math.round(cx2),Math.round(cy2),hz?L2:1,hz?1:L2);if(hz)cx2+=L2;else cy2+=L2}g.fillRect(Math.round(cx2)-1,Math.round(cy2)-1,3,3)}
  else if(k==="brillo"){g.fillStyle=["rgba(44,245,255,.25)","rgba(255,79,216,.2)","rgba(61,255,122,.22)"][Math.floor(r()*3)];g.fillRect(Math.round(px/16)*16+1,Math.round(py/16)*16+1,15,15)}
  else if(k==="planta"){g.fillStyle="#1e4a32";g.fillRect(Math.round(px),Math.round(py),3,2);g.fillStyle="#3aa060";g.fillRect(Math.round(px)+1,Math.round(py)-1,1,2)}
  else if(k==="flecha"){g.fillStyle="rgba(230,226,250,.45)";g.fillRect(Math.round(px),Math.round(py),10,2);g.fillRect(Math.round(px)+8,Math.round(py)-2,1,6);g.fillRect(Math.round(px)+9,Math.round(py)-1,1,4)}
  else if(k==="loseta"){g.fillStyle="rgba(8,4,20,.22)";g.fillRect(Math.round(px/16)*16+1,Math.round(py/16)*16+1,15,15)}}})}
M.decals=decals;
M.kit={road:road,walk:walk,zebra:zebra,manhole:manhole,puddle:puddle,bld:bld,put:put,grafiti:grafiti};
/* ================= CONSTRUIR EL MAPA DE UN STAGE ================= */
M.DEFS={};
M.build=function(si){ST.props();var S0=N.STAGES[si],def=M.DEFS[S0.map||S0.id];if(!def)return M.cur=null;var key="map"+si;var m=PRE&&PRE.si===si?PRE.m:null;PRE=null;if(m){M.cur=m;if(m.bk0){m.bakeStep(0);m.bakeEnd()}}else{m=new Mp(si,def.W,def.H,def.seed||si*131+7);def.make(m,M.kit,m.r);m.bake()}M.cur=m;FF.pi=-9;FF.d=null;return m};
/* adelanta el mapa mientras eliges stage (pedacitos de 6 ms) para que la partida arranque sin pausa */
var PRE=null,PT=0;
M.prewarm=function(si){var S0=N.STAGES[si],def=S0&&M.DEFS[S0.map||S0.id];if(!def||PRE&&PRE.si===si)return;clearTimeout(PT);ST.props();var keep=M.cur,m=new Mp(si,def.W,def.H,def.seed||si*131+7);M.cur=m;try{def.make(m,M.kit,m.r);m.bakeStart()}catch(e){M.cur=keep;return}M.cur=keep;var J=PRE={si:si,m:m};
 (function paso(){if(PRE!==J||!m.bk0||N.scr==="game")return;var k=M.cur;M.cur=m;var fin=m.bakeStep(6);if(fin)m.bakeEnd();M.cur=k;if(!fin)PT=setTimeout(paso,18)})()};
M.preM=function(){return PRE&&PRE.m};
M.preOK=function(si){return!!(PRE&&PRE.si===si&&!PRE.m.bk0)};
/* miniatura real del mapa (se hornea solo la zona de inicio y se guarda) */
var TH={};
M.thumb=function(si,w){ST.props();var k0=si+"_"+w;if(TH[k0])return TH[k0];var S0=N.STAGES[si],def=M.DEFS[S0.map||S0.id];var a=cv(w,Math.round(w*9/16));if(!def)return a[0];
 var keep=M.cur,m=new Mp(si,def.W,def.H,def.seed||si*131+7);M.cur=m;def.make(m,M.kit,m.r);var vw=Math.min(m.W,520),vh=Math.round(vw*9/16),cx=Math.max(0,Math.min(m.W-vw,Math.round(m.start.x-vw/2))),cy=Math.max(0,Math.min(m.H-vh,Math.round(m.start.y-vh*.6)));m.bake(cx,cy,vw,vh);M.cur=keep;
 var g=a[1],k=w/vw;g.fillStyle="#0b0820";g.fillRect(0,0,w,a[0].height);g.save();g.scale(k,k);if(m.par)m.par(g,cx,cy,vw,vh,0);g.translate(-cx,-cy);g.drawImage(m.floor,cx,cy);m.visible(cx,cy,vw,vh).sort(function(p,q){return p.base-q.base}).forEach(function(o){g.drawImage(o.img,o.x,o.y)});(m.top||[]).forEach(function(o){g.drawImage(o.img,o.x,o.y)});g.restore();
 g.globalCompositeOperation="lighter";m.lights.forEach(function(l){var lx=(l[0]-cx)*k,ly=(l[1]-cy)*k,rr=l[2]*k;if(lx<-rr||ly<-rr||lx>w+rr||ly>a[0].height+rr)return;var gr=g.createRadialGradient(lx,ly,0,lx,ly,rr);gr.addColorStop(0,hexA(l[3],l[4]));gr.addColorStop(1,hexA(l[3],0));g.fillStyle=gr;g.fillRect(lx-rr,ly-rr,rr*2,rr*2)});g.globalCompositeOperation="source-over";
 return TH[k0]=a[0]};
function hexA(h,a){var n=parseInt(h.slice(1),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
M.hexA=hexA;
})(N);
