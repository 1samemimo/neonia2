/* MINIJEFE DE LA CENTRAL · diablero */
(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,tubT=MB.tubT,luzT=MB.luzT,claves=MB.claves,suma=MB.suma,TAU=MB.TAU,PI=MB.PI,RD=MB.RD,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round;
var R=CB.R,ojo=CB.ojo,pata=CB.pata,paso=CB.paso,brinco=CB.brinco,sigue=CB.sigue,dientes=CB.dientes,bola=CB.bola,nuevo=CB.nuevo;
function reg(id,w,h,ox,oy,nf,cps,f,o){var F={w:w,h:h,ox:ox,oy:oy,nf:nf,cps:cps,dibuja:function(st,k,n){var L=nuevo(w,h,ox,oy);window.__an=null;f(L,st,k,n);if(L.an)window.__an=L.an;return L.sal()}};for(var k in o||{})F[k]=o[k];TALLER[id]={fases:[F]}}

/* ═════════ AYUDAS DE ESTE ARCHIVO ═════════ (las primeras son las mismas de calle.js, para que todo salga de la misma mano) */
function art(x0,y0,a,sx,sy){a=a||0;sx=sx||1;sy=sy||1;var c=cos(a),s=sin(a),Q=function(x,y){return[x0+x*sx*c-y*sy*s,y0+x*sx*s+y*sy*c]};Q.po=function(A){return mv(A,x0,y0,a,sx,sy)};Q.iv=function(x,y){var X=x-x0,Y=y-y0;return[(X*c+Y*s)/sx,(Y*c-X*s)/sy]};return Q}
function ojop(L,x,y,w,h,o){o=o||{};o.mx=o.mx||0;o.pw=o.pw||2;o.ph=o.ph||2;x=rd(x);y=rd(y);var g=ojo(L,x,y,w,h,o),ce=o.ce||0;if(ce>.86)return g;var al=mx(1,rd(h*(1-ce))),y0=y+rd((h-al)*.55),ph=mn(al,o.ph);L.rec(cl(x+rd((w-o.pw)/2+o.mx),x,x+w-o.pw),cl(y0+rd((al-ph)/2+(o.my||0)),y0,y0+al-ph),o.pw,ph,R.OJO,0,{en:g});return g}
var KO=[["##....","..##..","....##","....##","..##..","##...."],["#...","###.",".###","###.","#..."]];
function nock(L,x,y,k,d){var F=KO[k>2.1?0:1],w=F[0].length,h=F.length,g=++L.n,X=rd(x-w/2),Y=rd(y-h/2),i,j;for(j=-2;j<h+2;j++)for(i=-2;i<w+2;i++){var e=(i<-1||i>w)+(j<-1||j>h);if(e>1||e&&((i<0||i>w-1)&&(j<0||j>h-1)))continue;var c=F[j]&&F[j][d<0?w-1-i:i];L.pt(X+i,Y+j,R.OJO,e||c==="#"?0:2,{g:g})}}
var CEN=MB.CEN,ORO=["#5c2a10","#b8701c","#ffc93a","#fff0a0","#ffffff"];
function estre(L,x,y,n,Ra){Ra=Ra||CEN;x=rd(x);y=rd(y);for(var i=-n;i<=n;i++){var t=ab(i)>1?1:2;L.pt(x+i,y,Ra,t,{fx:1});L.pt(x,y+i,Ra,t,{fx:1})}if(n>2)L.pts([x-2,y-2,x+2,y-2,x-2,y+2,x+2,y+2],Ra,1,{fx:1});L.rec(x-1,y-1,3,3,Ra,3,{fx:1});L.pt(x,y,Ra,4,{fx:1})}
function gotas(L,A,Ra){(A||[]).forEach(function(z){if(z[2]<1.2)L.rec(rd(z[0]),rd(z[1]),z[2]<.9?1:2,z[2]<.9?1:2,Ra,4,{fx:1});else L.ell(z[0],z[1],z[2],z[2],Ra,function(x,y){return x<z[0]&&y<z[1]?5:3},{fx:1})})}
function nubes(L,A,Ra){(A||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.86,Ra||R.HUM,function(x,y){return y<z[1]-z[2]*.1&&x<z[0]+z[2]*.4?4:3},{fx:1})})}
/* puntos sueltos a lista plana */
function pl(){for(var o=[],i=0;i<arguments.length;i++)o.push(arguments[i][0],arguments[i][1]);return o}
/* par de ojos con el centro de cada uno; o.x_ los noquea, o.su los pone de susto */
function parpado(L,g,x,y,w,n,Ra,t){x=rd(x);y=rd(y);for(var j=-1;j<n;j++)for(var i=-1;i<=w;i++){if(j<0&&(i<1||i>w-2))continue;L.pt(x+i,y+j,Ra,j===n-1?0:t==null?3:t,{g:g})}}
function par(L,p,q,w,h,o,pa,pt){o=o||{};var k=w>5&&q[0]-p[0]>=9.4?3:2;if(o.x_){nock(L,p[0],p[1],k,1);nock(L,q[0],q[1],k,-1);return}
 [[p,0],[q,1]].forEach(function(z){var X=z[0][0]-w/2,Y=z[0][1]-h/2,g=(o.su?ojop:ojo)(L,X,Y,w,h,{ce:o.ce,mx:o.mx==null?(w%2?.4:1):o.mx,my:o.my,en:o.en,iz:z[1],pa:pa,pt:pt,pw:o.pw||2,ph:o.ph||(o.su?2:h>5?4:3)});if(o.fl)parpado(L,g,X,Y,w,o.fl,pa,pt)})}
/* hilera de muelas cuadradas, parejas aunque la cara se ladee */
function muelas(L,p,n,an,w,h,Ra,t,op){for(var i=0;i<n;i++)L.rec(rd(p[0])+i*(w+1),rd(p[1]+i*(w+1)*Math.tan(an||0)),w,h,Ra||R.DIE,t==null?2:t,op||{})}
function rayas(L,A,Ra,t){(A||[]).forEach(function(z){L.ln(z,Ra||R.AMA,t==null?4:t,{fx:1})})}
function granos(L,A,Ra,t){(A||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],Ra,t,{fx:1})})}


function flama(L,x,y,h,w,dx,fa){function eje(v){return x+dx*v*v+sin(v*4.4-fa)*w*.24*v}
 function capa(H,W,Ra,t,op){L.f(function(X,Z){var v=(y-Z)/H;if(v<-.08||v>1)return false;v=mx(0,v);return ab(X-eje(v*H/h))<=W*(v<.3?.7+v:1-Math.pow((v-.3)/.7,1.3))},[x-W*1.7-ab(dx)-2,y-H-1,x+W*1.7+ab(dx)+2,y+2],Ra,t,op)}
 var g=++L.n;capa(h,w,R.NAR,function(X,Z){return X>eje((y-Z)/h)+w*.5?2:3},{g:g});
 if(h>7)[[-1,.34,.8,1],[1,.26,.68,2.4]].forEach(function(z){var b=y-h*z[1],X=eje(z[1])+z[0]*w*.72,k=sin(fa+z[3])*w*.24;L.poly([X-z[0]*w*.5,b+h*.1,X+z[0]*w*.36,b+h*.04,X+z[0]*w*.56+dx*.34+k,y-h*z[2]-k*.4,X-z[0]*w*.4,b-h*.16],R.NAR,z[0]<0?3:2,{g:g})});
 capa(h*.74,w*.7,R.AMA,3,{li:-1});capa(h*.46,w*.44,R.AMA,5,{li:-1})}

function tenis(L,x,y,a,Ra,t){var Q=art(x,y,a||0);L.cur(Q.po([-2.6,-3.4,.8,-3.6,2,-2.2,4.6,-1.4,4.8,.4,-3,.4]),Ra||R.ROJ,function(X,Y){return Y<Q(0,-2)[1]?(t?4:3):(t?3:2)},{});L.ln(pl(Q(-2.8,.2),Q(4.6,.2)),R.BLA,t?4:2,{})}
function guante(L,x,y,r,t){return L.ell(x,y,r||2.5,r||2.4,R.BLA,function(X,Y){return Y>y+.8?2:t?4:3})}

var CAR=["#0d0814","#241a2e","#3d2f48","#5c4a66","#86738e","#b4a4ba"],TEP=["#2a1420","#5c3428","#8f5a3c","#c08657","#e0b080","#f8dcb0"],ROC=["#16122a","#383050","#5c5272","#857a98","#b0a6bc","#dcd4e0"],CEZ=["#2a2038","#584a68","#857890","#b2a6b6","#d8cfd8","#f6f0f4"],ESC=["#071c20","#0e4a48","#1c8068","#3cba7c","#94e88a","#e4ffb8"],PAJ=["#4a2814","#94602a","#d29a48","#f4cf7c","#fff0b8","#ffffff"],MAD=R.CAF;


var YUT=["#3a2420","#7a5638","#a87f50","#cfa872","#ecd09c","#fff0c8"],PAL=["#3a1c18","#7a4426","#ac6c38","#d89a56","#f4c884","#ffecba"],MOC=["#2a0a34","#5e1a5c","#9a3084","#cf5aa8","#f09cd0","#ffe0f4"],LAT=["#3a1a14","#7c4218","#bd7c22","#eab43c","#ffe07c","#fffbd8"];

/* ═════════ EL DIABLERO DEL ANDÉN 13 ═════════ un diablito de carga sin dueño: manubrios de cuernos, fierro rojo despintado, llanta ponchada y mecate de cola.
   La torre de cajas NO va aquí: el juego la pinta aparte sobre la charola, meciéndose. */
var FIE=["#2a0614","#6e1020","#b01e2c","#e8403a","#ff8a5c","#ffd8a8"],HUL=["#07050e","#1a1626","#332c44","#544a66","#7c7090"],ACE=["#141828","#343e58","#5e6c8c","#94a4c0","#d0dcec","#ffffff"],MEC=["#4a3018","#8a6030","#c89a54","#ecc888","#fff0c4"];
function llanta(L,x,y,r,a,po,t){/* po: ponchada → se aplasta abajo */
 var g=L.f(function(X,Y){var dx=(X-x)/(r+(po?1.6:0)),dy=(Y-y)/r;return dx*dx+dy*dy<=1&&(!po||Y<y+r*.72)},[x-r-3,y-r-1,x+r+3,y+r+1],HUL,function(X,Y){var d=Math.hypot(X-x,Y-y)/r,k=md(Math.atan2(Y-y,X-x)-a,TAU/10)<.3;return d>.78?(k?0:t?3:2):d>.6?1:2},{});
 L.ell(x,y,r*.56,r*.56,ACE,bola(x,y,r*.6,r*.6,t?.1:-.4,4),{});for(var i=0;i<3;i++){var b=a+i*TAU/3;L.ln([x,y,x+cos(b)*r*.44,y+sin(b)*r*.44],ACE,1,{g:2})}L.ell(x,y,1.8,1.8,ACE,t?5:3,{});
 if(po){L.poly([x-r-3,y+r*.62,x-r*.5,y+r*.4,x+r*.5,y+r*.42,x+r+2.6,y+r*.66,x+r+1,y+r*.86,x-r-1,y+r*.86],HUL,function(X,Y){return Y<y+r*.6?3:1},{})}}
function diablero(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,Q=art(x0-14,y0-11,a-.16,E.sx||1,E.sy||1),p,q,g,h,i,o=E.oj||{},w=E.w||0,cu=E.cu||0;
 /* cola de mecate */
 p=Q(-3,-22);var C=E.co||[-14,2,-24,-6,-32,-2];L.tubo([p[0],p[1],1.6,p[0]+C[0],p[1]+C[1],1.6,p[0]+C[2],p[1]+C[3],1.4,p[0]+C[4],p[1]+C[5],1.3],MEC,function(X,Y,A){return md(A.s,5)<2?1:A.ny<0?4:3},{});q=[p[0]+C[4],p[1]+C[5]];L.poly([q[0]+2,q[1]-3.6,q[0]-6.4,q[1]-1,q[0]+1.6,q[1]+4],FIE,3,{});
 /* larguero de atrás y travesaños */
 L.tubo(tr3(pl(Q(5,4),Q(5,-34),Q(3,-66)),2.4),FIE,1);
 [-16,-34,-51].forEach(function(y,k){L.tubo(tr3(pl(Q(-4,y),Q(5,y-1)),1.9),FIE,k%2?2:3)});
 llanta(L,Q(6,2)[0],Q(6,2)[1]-1,9,w,0,0);
 /* charola: quijada de fierro con dientes de placa antiderrapante */
 var jx=E.bo||0;g=L.poly(pl(Q(-1,6),Q(3,1),Q(42,5+jx),Q(44,9+jx),Q(4,10)),FIE,function(X,Y){var v=Q.iv(X,Y);return v[1]-(v[0]*.12)<3.4?5:v[0]>34?2:3},{});
 for(i=0;i<6;i++){p=Q(8+i*5.6,4+jx*(8+i*5.6)/44-.4);L.poly([p[0]-2,p[1]+.4,p[0]+2.2,p[1]+.4,p[0]+.2,p[1]-3.4],ACE,function(X){return X<p[0]?4:2},{})}
 /* larguero de adelante: lámina con el 13 pintado */
 L.tubo(tr3(pl(Q(-6,5),Q(-7,-34),Q(-9,-66)),2.9),FIE,luzT(.05));
 h=L.poly(Q.po([-9,-46,6,-47,6,-27,-8.4,-26]),MEC,function(X,Y){var v=Q.iv(X,Y);return v[1]<-44?4:v[0]>3?2:3},{});[[-5,-41,2,11],[-1,-41,5,2],[-1,-36.6,5,2],[-1,-32,5,2],[2,-41,2,11]].forEach(function(z){p=Q(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),z[2],z[3],FIE,1,{en:h})});[[-7,-44],[4,-45],[-6.4,-28.4],[4,-29]].forEach(function(z){p=Q(z[0],z[1]);L.pt(p[0],p[1],ACE,1,{en:h})});
 /* fierro despintado: racimos de óxido */
 [[-8,-14],[-7,-20],[-9,-56]].forEach(function(z){p=Q(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),2,3,MAD,2,{on:1})});
 llanta(L,Q(-8,3)[0],Q(-8,3)[1]-.4+(E.hu||0),10.4,w,1,1);
 /* cabeza: el travesaño de arriba hecho cara */
 var H=art(Q(-2,-66)[0]+(E.hx||0),Q(-2,-66)[1]+(E.hy||0),a*.4+(E.ha||0));
 /* cuernos: manubrios con puño de hule */
 [[7,-6,18,-13,20,-27,0],[-8,-6,-21,-9,-27,-24,1]].forEach(function(z){var A=H(z[0],z[1]),B=H(z[2],z[3]+cu*.4),D=H(z[4]+(z[6]?-cu:cu)*.6,z[5]+cu);L.tubo([A[0],A[1],3.6,B[0],B[1],3.2,D[0],D[1],2.6],ACE,z[6]?luzT(.05):luzT(-.4));var m=[(B[0]+D[0])/2,(B[1]+D[1])/2];L.tubo([m[0],m[1],3.6,D[0],D[1],3.2],HUL,z[6]?luzT(.1,4,3,2):luzT(-.3,3,2,1));L.ell(D[0],D[1],2.6,2.2,FIE,z[6]?4:3,{})});
 g=L.cur(H.po([-15,-9,-9,-15,1,-16.4,11,-14.6,16,-8,15.4,2,9,8,-2,9,-12,7,-16.4,0]),FIE,bola(H(-1,-3)[0],H(-1,-3)[1],17,13.4,.06,4),{});
 L.ln(pl(H(-12,-11),H(-4,-13.6),H(5,-13.8)),FIE,5,{en:g});[[-12,3],[-9,5.4],[12,-9.6]].forEach(function(z){p=H(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),3,2,MAD,2,{en:g})});
 p=H(-4,-5);q=H(8,-5.6);
 if(o.x_){nock(L,p[0],p[1],3,1);nock(L,q[0],q[1],3,-1)}
 else{[[p,0],[q,1]].forEach(function(z){var X=z[0][0],Y=z[0][1],W=z[1]?9:10;L.ell(X,Y,W/2+1.4,5.6,HUL,0,{});var e=ojo(L,X-W/2,Y-4,W,8,{ce:o.ce,mx:o.mx==null?2:o.mx,my:o.my||0,en:o.en==null?4:o.en,iz:z[1],pa:FIE,pt:3,ir:R.AMA,pw:5,ph:5})});}
 /* boca del tubo: rendija con dientes; se abre al rugir */
 var b=E.bc||0;p=H(1,3.4);if(b>0){L.cur([p[0]-9,p[1]-1.6,p[0],p[1]-2.6,p[0]+11,p[1]-2,p[0]+9,p[1]+3+b*3,p[0],p[1]+4+b*4,p[0]-7,p[1]+3+b*3],R.BOC,1,{});for(i=0;i<5;i++)L.poly([p[0]-7+i*3.6,p[1]-2,p[0]-4+i*3.6,p[1]-2,p[0]-5.4+i*3.6,p[1]+2.4],R.DIE,i%2?1:2,{li:-1});L.ell(p[0]+1,p[1]+1.6+b*4,4.4,1.4+b,R.LEN,2,{li:-1})}
 else{L.ln(pl([p[0]-8,p[1]+.6],[p[0]-3,p[1]+2.4],[p[0]+4,p[1]+2],[p[0]+10,p[1]-1]),HUL,0,{g:2});[-5,-1,3,6].forEach(function(z){L.rec(rd(p[0]+z),rd(p[1]+(z>4?0:1.4)),2,2,R.DIE,2,{li:-1})})}
 /* humo de coraje, chispas y polvo */
 nubes(L,E.po,R.HUM);granos(L,E.mi,R.AMA,4);rayas(L,E.ra,FIE,5);gotas(L,E.go,R.CIA);(E.es||[]).forEach(function(z){estre(L,z[0],z[1],z[2],ORO)});
 L.an=H(0,-17)}
reg("diablero",168,138,92,122,{idle:6,run:8,tele:5,go:6,hit:2,tired:4},{idle:7,run:13,tele:10,go:18,hit:10,tired:5},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),c=cos(u*TAU);
 if(st==="idle")E={y:0,a:w*.02,hx:w*1.4,hy:c*.8,ha:w*.03,cu:w*.8,bo:w*.8,co:[-13,3+w,-22,-5+c*2,-30,-2-w*3],oj:{ce:f===4?.85:0},po:f<3?[[-28-f,-94-f*4,3-f*.6]]:[]};
 else if(st==="run"){var ho=f%4<2?-2.4:.6;E={y:ho,a:.05+(f%4<2?.03:-.02),w:u*TAU,hu:f%4<2?1.4:0,hx:2+sigue(u*2,.2,1),hy:sigue(u*2,.25,1.4),cu:sigue(u*2,.3,2.2),bo:sigue(u*2,.2,1.4),co:[-14,1+w*2,-26,-7+c*3,-37,-5-w*4],oj:{ce:0,en:4},po:[[-30-(f%4)*4,-4-(f%4),4-(f%4)*.8]],ra:[[-36,-40,-46,-40],[-38,-22,-46,-22]]}}
 else if(st==="tele")E=[{a:-.05,y:0,hy:2,ha:-.06,cu:2,oj:{en:5}},{a:-.14,x:-2,hy:3,ha:-.1,cu:4,bc:.4,oj:{en:6},bo:-2,co:[-10,8,-18,12,-28,10]},{a:-.22,x:-5,hy:4,ha:-.14,cu:5,bc:.8,oj:{en:6},bo:-3,w:1,co:[-8,10,-16,16,-26,18],po:[[-34,-5,4],[-42,-8,3]]},{a:-.24,x:-6,hy:4,ha:-.12,cu:6,bc:1,oj:{en:6},bo:-3,w:2.4,co:[-8,11,-15,18,-25,21],po:[[-36,-6,5],[-46,-10,4],[-30,-3,3]],mi:[[-26,-8,2],[-30,-14,2]]},{a:-.22,x:-5,hy:4,ha:-.16,cu:5,bc:1,oj:{en:6},bo:-2,w:4,co:[-8,10,-16,17,-27,16],po:[[-38,-7,4],[-48,-12,3]],mi:[[-28,-12,2],[-34,-7,2]]}][f];
 else if(st==="go"){var t=f%2?1:-1;E={a:.2+t*.015,x:4,y:t<0?-2:0,w:f*1.4,hu:t<0?2:0,hx:5,hy:2+t*.6,ha:.1,cu:-4+t,bo:3+t,bc:1.1,oj:{en:6,mx:3},co:[-16,-4+t*2,-32,-6-t*3,-46,-2+t*4],po:[[-32-f%3*5,-5-(f%3)*2,5-(f%3)*1.2],[-46-(f%2)*5,-9,3]],mi:[[-22-(f%3)*5,-6-(f%3)*4,2],[-30-((f+1)%3)*5,-4-((f+1)%3)*5,2]],ra:[[-42,-60,-58,-60],[-46,-44,-60,-44],[-40,-28,-56,-28]]}}
 else if(st==="hit")E=[{a:-.2,x:-4,y:-2,hx:-4,hy:-2,ha:-.2,cu:-6,bc:1,oj:{x_:1},bo:4,co:[-10,-8,-20,-16,-32,-16],mi:[[26,-88,3],[32,-76,2],[20,-96,2]]},{a:-.1,x:-2,hx:-2,ha:-.1,cu:-2,bc:.5,oj:{x_:1},bo:2,mi:[[36,-80,2]]}][f];
 else E={a:.34+w*.02,x:-2,y:3,sy:.96,hx:7+w*1.4,hy:9+c,ha:.3+w*.05,cu:7+w,bo:-1,bc:.6+w*.2,oj:{x_:1},w:.4,co:[-12,10,-20,20,-32,22+w],es:[0,1,2].map(function(i){var b=u*TAU+i*TAU/3;return[22+cos(b)*20,-92+sin(b)*6,i===f%3?3:2]}),po:[[-34,-4,3+w]]};
 diablero(L,E)});
})();
