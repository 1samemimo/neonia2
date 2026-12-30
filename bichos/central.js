/* BICHOS DE LA CENTRAL · huacalito, costalon, cebollina, romana, griton */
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
function pie(L,x,y,a,Ra,t){var Q=art(x,y,a||0);L.cur(Q.po([-2.8,-3,1,-3.4,4.4,-1.8,4.8,.4,-3,.4]),Ra||MAD,function(X,Y){return Y<Q(0,-1.8)[1]?(t?4:2):(t?3:1)},{});L.ln(pl(Q(-1,-3),Q(1,-.6)),R.ROJ,t?4:2,{})}
function brazo(L,p,q,r,Ra,t,do_,gu){var X=(p[0]+q[0])/2+(do_?do_[0]:0),Y=(p[1]+q[1])/2+(do_?do_[1]:2);L.tubo([p[0],p[1],r,X,Y,r*.9,q[0],q[1],r*.9],Ra,t?luzT(.1):1);if(gu!==0)guante(L,q[0],q[1],2.5,t)}
function llanto(L,x,y,h,w,t){L.f(function(X,Y){return Y>=y&&Y<=y+h&&X>=x-w/2&&X<x+w/2},[x-w,y-1,x+w,y+h+1],R.CIA,function(X,Y){return md(fl(Y)-(t||0),5)<2?5:X<x?4:3},{li:-1})}

/* ═════════ HUACALITO ═════════ huacal con patas que se asoma entre sus propias tablas; la fruta de arriba va brincando y él hace malabares para no tirarla */
function huacal(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-6,a,sx,sy),p,q,g,h,i,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],F=E.fr||[0,0,0],B=E.br;
 p=Q(6,-1);pata(L,p[0],p[1],x0+5+pf[0]*5,-1.6-pf[1]*5,6.4,1.6,1.3,PAL,1,1);pie(L,x0+5+pf[0]*5,-.4-pf[1]*5,-pf[1]*.4,MAD,0);
 brazo(L,Q(13,-8),Q(B[2],B[3]),1.4,PAL,0,[1,2],0);q=Q(B[2],B[3]);L.ell(q[0],q[1],2.1,2,PAL,2,{});
 /* la carga: tres naranjas y una hoja, cada una llega tarde a su manera */
 [[0,-24,2],[-7,-21.6,0],[7.4,-21.8,1]].forEach(function(z){q=Q(z[0]+(E.fx||0)*(z[2]+1)*.5,z[1]-(F[z[2]]||0));L.ell(q[0],q[1],5.2,5,R.NAR,bola(q[0],q[1],5.4,5.2,.04,4),{});L.pt(q[0]+1,q[1]-4,R.VER,1,{on:1});if(z[2]===2)L.poly([q[0]+1,q[1]-5,q[0]+3.4,q[1]-9,q[0]+7.4,q[1]-9.4,q[0]+5.4,q[1]-5.4],R.VER,function(X,Y){return Y<q[1]-7?4:3},{})});
 /* hueco oscuro y tablas */
 g=L.poly(Q.po([-13,-19,13,-19,13,0,-13,0]),R.NEG,1,{});L.poly(Q.po([-13,-19,13,-19,13,-12.6,-13,-12.6]),R.NEG,0,{en:g});
 p=Q(-4.6,-10.4);q=Q(4,-10.4);par(L,p,q,6,7,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:o.su?2:3,ph:o.su?2:4},R.NEG,2);
 h=L.poly(Q.po([-15,-20.4,15,-20.4,15,-15.4,-15,-15.4]),PAL,function(X,Y){var v=Q.iv(X,Y);return v[1]<-19?5:v[1]>-16.6?2:v[0]<-6?4:3},{});L.ln(pl(Q(-9,-17.6),Q(-2,-17.6)),PAL,2,{en:h});L.ln(pl(Q(3,-18.4),Q(9,-18.4)),PAL,2,{en:h});
 h=L.poly(Q.po([-15,-6.4,-3,-6.4,-1,-5,1.6,-6.8,4,-5.4,15,-6.4,15,.4,-15,.4]),PAL,function(X,Y){var v=Q.iv(X,Y);return v[1]<-5?5:v[1]>-1?2:v[0]<-6?4:3},{});L.ln(pl(Q(6,-2.6),Q(11,-2.6)),PAL,2,{en:h});
 if(E.bo){q=Q(0,-3.4);L.poly([q[0]-5.6,q[1]-1.8,q[0]+6,q[1]-1.8,q[0]+4.6,q[1]+3*E.bo-.6,q[0]-4.4,q[1]+3*E.bo-.6],R.BOC,1,{});muelas(L,[q[0]-4.4,q[1]-1.8],4,a,1.4,2,R.DIE,2,{li:-1})}else L.ln(pl(Q(-4,-3),Q(-1,-2),Q(2,-3),Q(4.6,-2)),PAL,0,{en:h});
 [[-13,1],[13,0]].forEach(function(z){L.poly(Q.po([z[0]-2,-21,z[0]+2,-21,z[0]+2,1.4,z[0]-2,1.4]),PAL,function(X,Y){return Q.iv(X,Y)[0]<z[0]-.4?(z[1]?5:3):(z[1]?3:2)},{});[-17.6,-3].forEach(function(y){q=Q(z[0],y);L.rec(rd(q[0]),rd(q[1]),1,2,R.NEG,1,{on:1})})});
 p=Q(-5,0);pata(L,p[0],p[1],x0-5+pn[0]*5,-1.6-pn[1]*5,6.4,1.8,1.5,PAL,luzT(.1),1);pie(L,x0-5+pn[0]*5,-.4-pn[1]*5,-pn[1]*.4,MAD,1);
 brazo(L,Q(-13.4,-8),Q(B[0],B[1]),1.6,PAL,1,[-1,2],0);q=Q(B[0],B[1]);L.ell(q[0],q[1],2.4,2.2,PAL,4,{});
 L.an=Q(0,-29);granos(L,E.mi,PAL,4);gotas(L,E.go,R.CIA);rayas(L,E.ra);(E.nj||[]).forEach(function(z){L.ell(z[0],z[1],4,3.8,R.NAR,bola(z[0],z[1],4,3.8,.05,4),{})})}
reg("huacalito",70,62,34,58,{run:8,ata:6,hit:2},{run:13,ata:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),A=paso(u),Z=paso(u+.5),O=[0,0];
 if(st==="run")E={y:-b*2,sy:.95+.07*b,sx:1.03-.04*b,a:w*.06,pf:A,pn:Z,fr:[mx(0,sigue(u*2,.18,2.4)),mx(0,sigue(u*2,.3,2.6)),mx(0,sigue(u*2,.4,3.4))],fx:-w,br:[-17,-17+w*1.6,17,-17-w*1.6],oj:{mx:f<4?1:0,ce:f===5?.8:0}};
 else if(st==="ata")E=[{y:1.4,sy:.88,sx:1.05,a:-.08,pf:O,pn:O,br:[-18,-6,16,-6],oj:{en:3}},{y:2,sy:.8,sx:1.08,a:-.16,pf:O,pn:O,br:[-19,-12,14,-12],oj:{en:3},fr:[1,0,0]},{x:4,y:-3,sy:1.08,a:.2,pf:[1,.2],pn:[-1,.5],br:[-11,-22,22,-16],oj:{en:3},bo:1.3,fr:[4,5,7],fx:-2,ra:[[-20,-14,-26,-15],[-19,-8,-25,-8]]},{x:6,y:-2,sy:1.02,a:.26,pf:[1,0],pn:[-1,.3],br:[-10,-20,23,-12],oj:{en:3},bo:1.5,fr:[5,7,9],fx:-3},{x:3,y:0,a:.1,pf:[.6,0],pn:[-.6,0],br:[-15,-10,19,-10],bo:.7,oj:{},fr:[2,3,4]},{x:1,y:.6,sy:.94,pf:[.2,0],pn:[-.2,0],br:[-17,-10,17,-10],oj:{ce:.4},fr:[0,0,1]}][f];
 else E=[{x:-3,y:-3,a:-.24,pf:[1,.7],pn:[.3,.2],br:[-19,-20,17,-22],oj:{x_:1},bo:1.3,fr:[4,6,9],fx:2,mi:[[18,-30,2],[23,-22,2]]},{x:-1.4,y:0,a:-.12,pf:[.5,.1],pn:O,br:[-18,-14,17,-14],oj:{x_:1},bo:.8,fr:[1,2,3],mi:[[24,-26,1]]}][f];
 huacal(L,E)},{cy:20});

/* ═════════ COSTALÓN ═════════ costal panzón de frijol: camina como luchador retirado, y cuando se enoja se vuelve bola */
function cara(L,H,E,k){var o=E.oj||{},p=H(-1.4,-3),q=H(7.6,-3.4),h=E._g,z;k=k||1;
 par(L,p,q,6,6,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:2,ph:o.su?2:3},YUT,3);
 if(!o.x_&&!o.su){L.ln(pl(H(-4.6,-7.6+(o.en?0:-1)),H(1.4,-6.4)),R.CAF,0,{g:2});L.ln(pl(H(5,-6.8),H(11,-8.4+(o.en?0:-1))),R.CAF,0,{g:2})}
 if(E.bo){z=H(3.4,4.4);L.cur([z[0]-6.6,z[1]-1.4,z[0],z[1]-2.6,z[0]+6.6,z[1]-1.8,z[0]+4.8,z[1]+2.6*E.bo,z[0],z[1]+3.6*E.bo,z[0]-4.6,z[1]+2.6*E.bo],R.BOC,1,{});L.cur([z[0]-3,z[1]+2.4*E.bo,z[0],z[1]+1.2*E.bo,z[0]+3,z[1]+2.2*E.bo,z[0],z[1]+3.4*E.bo],R.LEN,2,{li:-1});[-4,-1,2].forEach(function(i){L.ln([z[0]+i,z[1]-2.2,z[0]+i,z[1]-.2],YUT,1,{})})}
 else{z=[];for(var i=0;i<=6;i++){var q2=H(-3+i*2.2,4+(i%2)*1.4);z.push(q2[0],q2[1])}L.ln(z,R.CAF,0,{});[0,2,4].forEach(function(i){var q3=H(-1+i*2.2,3);L.ln([q3[0],q3[1]-.4,q3[0],q3[1]+3],R.CAF,0,{})})}}
function frijol(L,A){(A||[]).forEach(function(z){L.ell(z[0],z[1],2,1.5,R.CAF,function(X,Y){return Y<z[1]-.2&&X<z[0]?4:2},{})})}
function costal(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-5,a,sx,sy),H=art(Q(3+(E.cx||0),-18+(E.cb||0))[0],Q(3+(E.cx||0),-18+(E.cb||0))[1],a*.6),p,q,g,i,pf=E.pf||[0,0],pn=E.pn||[0,0],B=E.br;
 q=[x0+8+pf[0]*4.6,-1.6-pf[1]*4.4];p=Q(8,-1);L.tubo([p[0],p[1],3.4,q[0],q[1]-1,2.8],YUT,1);pie(L,q[0],q[1]+1.2,-pf[1]*.3,MAD,0);
 brazo(L,Q(15,-17),Q(B[2],B[3]),2.7,YUT,0,[2,2],0);q=Q(B[2],B[3]);L.ell(q[0],q[1],3.4,3.2,YUT,bola(q[0],q[1],3.6,3.4,-.3,3),{});
 /* moño del costal */
 p=Q(-1,-35);q=[p[0]+(E.mo||0),p[1]-7];L.poly([p[0]-3,p[1]+2,q[0]-8,q[1]-.6,q[0]-3.6,q[1]+1.4,q[0]-1,q[1]-3.2,q[0]+2.6,q[1]+.6,q[0]+7.6,q[1]-2,p[0]+3.4,p[1]+2],YUT,function(X,Y){return X<q[0]-3?4:X<q[0]+2?3:2},{});
 g=E._g=L.cur(Q.po([-5,-35,5,-35,11,-30,16.4,-20,18,-9,14,-.6,4,2,-7,2,-16.4,-.4,-19,-9,-17,-21,-11,-30]),YUT,bola(Q(-1,-15)[0],Q(-1,-15)[1],20,20,.1,4),{});
 /* trama: puntadas cortas, agrupadas en la sombra */
 for(i=0;i<16;i++){var X=-15+hh(i,3,5)*30,Y=-28+hh(i,7,5)*27;p=Q(X,Y);if(X>-6&&X<13&&Y<-9&&Y>-26)continue;L.ln([p[0],p[1],p[0]+3,p[1]],YUT,X>6||Y>-6?1:2,{en:g})}
 /* parche de paliacate con puntadas */
 q=L.poly(Q.po([-15.4,-14,-6.6,-15,-5.8,-5.6,-14.8,-4.8]),R.ROJ,function(X,Y){var v=Q.iv(X,Y);return v[1]<-12.8?4:3},{en:g});L.ln(Q.po([-15.4,-14,-6.6,-15,-5.8,-5.6,-14.8,-4.8,-15.4,-14]),R.ROJ,0,{en:g});[[-12.6,-11],[-9,-8.4],[-9.6,-12],[-12.8,-7.4]].forEach(function(z){p=Q(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),1,1,R.BLA,4,{en:g})});
 /* lazo */
 L.tubo(tr3(pl(Q(-6,-33.6),Q(0,-32.6),Q(6,-33.8)),1.5),R.ROJ,3);p=Q(-5.4,-33);L.tubo([p[0],p[1],1.2,p[0]-3+(E.mo||0)*.3,p[1]+4,1.1,p[0]-3.4+(E.mo||0)*.7,p[1]+8,.9],R.ROJ,4);L.tubo([p[0]+1,p[1],1.1,p[0]-.4+(E.mo||0)*.3,p[1]+3.4,1,p[0]+.4+(E.mo||0)*.6,p[1]+6.4,.8],R.ROJ,2);
 cara(L,H,E);
 q=[x0-7+pn[0]*4.6,-1.4-pn[1]*4.4];p=Q(-7,0);L.tubo([p[0],p[1],3.8,q[0],q[1]-1,3],YUT,luzT(.05));pie(L,q[0],q[1]+1.2,-pn[1]*.3,MAD,1);
 brazo(L,Q(-15.4,-19),Q(B[0],B[1]),3,YUT,1,[-2.4,2],0);q=Q(B[0],B[1]);L.ell(q[0],q[1],3.7,3.5,YUT,bola(q[0],q[1],3.8,3.6,.1,4),{});
 L.an=Q(-1,-40);frijol(L,E.fj);gotas(L,E.go,R.CIA);nubes(L,E.po,YUT);granos(L,E.mi,YUT,4);rayas(L,E.ra)}
/* hecho bola: la cara da vueltas con todo y costal */
function rueda(L,E){var r=E.r||16,x=E.x||0,y=-r*(E.sy||1)+1+(E.y||0)-mx(0,-cos(E.a))*6,sx=E.sx||1,sy=E.sy||1,Q=art(x,y,E.a,1,1),p,q,g;nubes(L,E.po,YUT);p=Q(0,-r+1);q=Q(-1,-r-6);var c=cos(E.a),s=sin(E.a);L.poly(Q.po([-3,-r+2,-7,-r-5,-2,-r-3.4,0,-r-7,3,-r-3.6,7,-r-5,3.4,-r+2]),YUT,3,{});
 g=E._g=L.ell(x,y,r*sx,r*sy,YUT,bola(x,y,r*1.06*sx,r*1.06*sy,.1,4),{});L.poly(Q.po([-13,4,-6,2,-3,9,-9,13]),R.ROJ,3,{en:g});L.ln(Q.po([-13,4,-6,2,-3,9,-9,13]),R.ROJ,0,{en:g});L.tubo(tr3(pl(Q(-5,-r+2.6),Q(0,-r+3.6),Q(5,-r+2.6)),1.3),R.ROJ,3);
 cara(L,art(Q(-1.4,0)[0],Q(-1.4,0)[1],E.a,1,1),E);frijol(L,E.fj);rayas(L,E.ra,YUT,5)}
reg("costalon",88,72,44,66,{run:8,tele:5,go:6,hit:2},{run:9,tele:9,go:16,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),A=paso(u),Z=paso(u+.5),O=[0,0];
 if(st==="run")E={y:-b*1.4,sy:.97+.04*b,sx:1.03-.03*b,a:w*.07,pf:A,pn:Z,mo:sigue(u,.25,2.4),br:[-20+w*2,-9-b,20+w*2,-8-b],oj:{ce:f===6?.8:0,mx:1,en:1},fj:[[-20-(f%4)*1.6,-3+mn(0,(f%4)-2)*2]]};
 else if(st==="tele")E=[{y:1,sy:.94,sx:1.03,pf:O,pn:O,br:[-20,-14,20,-12],oj:{en:2},mo:-1},{y:2,sy:.86,sx:1.08,a:-.06,pf:O,pn:O,br:[-22,-18,16,-20],oj:{en:3},mo:-3,cb:1},{x:-3,y:2,sy:.82,sx:1.12,a:-.14,pf:[.2,0],pn:[.2,0],br:[-20,-24,12,-24],oj:{en:3},bo:.7,mo:-5,cb:2,po:[[-22,-3,3],[-27,-4,2]]},{x:-4,y:2,sy:.8,sx:1.13,a:-.18,pf:[.5,.3],pn:O,br:[-20,-25,12,-25],oj:{en:3},bo:1,mo:-4,cb:2,po:[[-24,-4,3.4],[-30,-6,2.2],[-20,-2,2]]},{x:-3,y:2,sy:.81,sx:1.12,a:-.16,pf:[-.4,0],pn:[.5,.3],br:[-20,-24,12,-24],oj:{en:3},bo:1,mo:-6,cb:2,po:[[-22,-3,2.6],[-28,-5,3],[-33,-8,1.6]]}][f];
 else if(st==="go"){rueda(L,{a:u*TAU,r:16.6,y:f%3===1?-2:0,sx:f%3?1:1.06,sy:f%3?1:.94,oj:{en:3},bo:1,po:[[-17-(f%3)*3,-3,3.4-(f%3)*.7],[-24-(f%2)*3,-5-(f%2)*2,2]],fj:[[-20-f%3*4,-9-(f%3)*3],[-26-(f+1)%3*3,-4]],ra:[[-22,-24,-31,-24],[-20,-30,-27,-30]]});L.an=[0,-34];return}
 else E=[{x:-3,y:-2,sy:1.02,a:-.22,pf:[1,.7],pn:[.3,.1],br:[-22,-24,21,-26],oj:{x_:1},bo:1.2,mo:5,fj:[[20,-32],[25,-24]]},{x:-1.4,a:-.1,sy:.96,pf:[.4,0],pn:O,br:[-21,-14,20,-14],oj:{x_:1},bo:.7,mo:2,fj:[[25,-20]]}][f];
 costal(L,E)},{cy:18});

/* ═════════ CEBOLLINA ═════════ cebolla morada dramática: se peina de cola alta con sus rabos verdes y llora a chorros por todo */
function cebolla(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-5,a,sx,sy),p,q,g,i,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],B=E.br,V=E.v||[0,0,0];
 q=[x0+4+pf[0]*4.4,-.6-pf[1]*4.4];p=Q(4,-1);L.tubo([p[0],p[1],1.4,q[0],q[1]-1.4,1.2],R.CRE,1);tenis(L,q[0],q[1],-pf[1]*.4,R.MEN,0);
 /* cola de rabos verdes */
 [[3,3,5,-14,1],[-3,-4,-9,-13,2],[0,-1,-2,-18,0]].forEach(function(z,k){p=Q(z[0]*.5,-24);var d=V[k]||0;q=[p[0]+z[2]+d*3.4,p[1]+z[3]+ab(d)*1.6];L.tubo([p[0],p[1]+2,2.6,p[0]+z[1]+d,p[1]-7,2.2,q[0],q[1],1],R.VER,k===2?luzT(.2):luzT(k?-.1:-.35));L.ln([p[0],p[1],p[0]+z[1]+d,p[1]-7],R.VER,k===2?4:2,{on:1})});
 brazo(L,Q(11,-9),Q(B[2],B[3]),1.3,R.CRE,0,[1,2],1);
 g=L.cur(Q.po([-2.4,-25,2.4,-25,5,-21.4,11,-17,14,-10,11.6,-3,5,.8,-5,.8,-11.6,-3,-14,-10,-11,-17,-5,-21.4]),MOC,bola(Q(-1,-10)[0],Q(-1,-10)[1],14.4,12.6,.08,4),{});
 /* gajos: líneas que nacen arriba y se abren */
 [[-9.4,1],[-4.4,1],[9.6,1]].forEach(function(z){L.ln(pl(Q(z[0]*.16,-23),Q(z[0]*.74,-16),Q(z[0]*1.12,-9),Q(z[0]*.7,-1)),MOC,1,{en:g,sp:1})});L.ln(pl(Q(-1.4,-22),Q(-8,-15),Q(-11,-9)),MOC,5,{en:g,sp:1});
 L.poly(Q.po([-7,-.6,7,-.6,4.4,1.4,-4.4,1.4]),R.CRE,3,{en:g});[-4,0,4].forEach(function(i){p=Q(i,.6);L.ln([p[0],p[1],p[0]+i*.3,p[1]+2.4],R.CRE,1,{})});
 L.tubo(tr3(pl(Q(-3.6,-22.6),Q(0,-22),Q(3.6,-22.6)),1.4),R.AMA,3);
 p=Q(-1.6,-10.6);q=Q(7.6,-10.6);
 par(L,p,q,7,o.x_?6:8,{ce:o.ce,mx:o.mx,my:o.my==null?1:o.my,en:o.en,x_:o.x_,su:o.su,pw:3,ph:o.su?3:5},MOC,3);
 if(!o.x_){L.ln(pl(Q(-5.6,-16.4),Q(-1,-17.8-(E.ce||0))),MOC,0,{g:1});L.ln(pl(Q(6.6,-17.8-(E.ce||0)),Q(11,-16.2)),MOC,0,{g:1})}
 /* chapas */
 if(!E.bo||E.bo<1.4){q=Q(-6,-5);L.rec(rd(q[0]),rd(q[1]),3,1,R.ROS,4,{en:g});q=Q(10,-5);L.rec(rd(q[0]),rd(q[1]),2,1,R.ROS,4,{en:g})}
 if(E.bo){q=Q(3,-4.6);L.cur([q[0]-4.4*mn(1.3,E.bo),q[1]-1,q[0],q[1]-1.8-E.bo*.6,q[0]+4.4*mn(1.3,E.bo),q[1]-1,q[0]+3.4*E.bo,q[1]+2.4*E.bo,q[0],q[1]+3*E.bo,q[0]-3.4*E.bo,q[1]+2.4*E.bo],R.BOC,1,{});if(E.bo>1){L.rec(rd(q[0]-2),rd(q[1]-1.4),5,1,R.DIE,2,{li:-1});L.ell(q[0],q[1]+2*E.bo,2.4,1.2,R.LEN,2,{li:-1})}}else{q=Q(3,-3.4);L.ln([q[0]-3,q[1]+1,q[0]-1,q[1],q[0]+1,q[1]+.6,q[0]+3,q[1]-.4],MOC,0,{en:g})}
 /* lágrimas: ríos por los cachetes o chorros al aire */
 if(E.ll){p=Q(-2.4,-6.4);llanto(L,rd(p[0]),rd(p[1]),E.ll,2,E.lt);p=Q(8.6,-6.4);llanto(L,rd(p[0]),rd(p[1]),E.ll,2,(E.lt||0)+2)}
 q=[x0-4+pn[0]*4.4,-.6-pn[1]*4.4];p=Q(-4,0);L.tubo([p[0],p[1],1.6,q[0],q[1]-1.4,1.4],R.CRE,3);tenis(L,q[0],q[1],-pn[1]*.4,R.MEN,1);
 brazo(L,Q(-11.4,-9),Q(B[0],B[1]),1.5,R.CRE,1,[-1,2],1);
 (E.ch||[]).forEach(function(z){L.tubo(z,R.CIA,luzT(.2),{li:-1})});L.an=Q(0,-30);gotas(L,E.go,R.CIA);rayas(L,E.ra,R.CIA,4)}
reg("cebollina",74,64,36,60,{run:8,tele:4,go:4,hit:2},{run:12,tele:10,go:9,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),A=paso(u),Z=paso(u+.5),O=[0,0];
 if(st==="run")E={y:-b*1.8,sy:.96+.06*b,sx:1.03-.04*b,a:w*.05,pf:A,pn:Z,v:[sigue(u,.2,1),sigue(u,.3,1.2),sigue(u,.36,1.1)],br:[-14+w*2,-16-b,16+w*2,-6],oj:{ce:f===3?.7:0,mx:1},ll:5,lt:f*2,go:[[-14-(f%4)*2,-9+(f%4)*2,1.4],[-11-((f+2)%4)*2,-13+((f+2)%4)*2.4,1]]};
 else if(st==="tele")E=[{y:1,sy:.93,sx:1.04,v:[0,-.4,.2],br:[-15,-8,15,-8],oj:{su:1},ll:3,lt:0,ce:1},{y:1.6,sy:.86,sx:1.08,v:[.4,-.8,.6],br:[-8,-3,11,-3],oj:{ce:.7},ll:4,lt:2,ce:0,bo:.5},{x:-1,y:1.4,sy:.88,sx:1.1,a:-.06,v:[.8,-1.2,1],br:[-8,-4,11,-4],oj:{ce:.96},bo:.7,go:[[-15,-22,1.4],[17,-22,1.4]]},{x:1,y:1.4,sy:.89,sx:1.1,a:-.03,v:[.4,-.8,.7],br:[-8,-4,11,-4],oj:{ce:.96},bo:.8,go:[[-17,-25,1.4],[19,-25,1.4],[-12,-28,1]]}][f];
 else if(st==="go")E=[{y:-2,sy:1.14,sx:.96,a:-.12,v:[-1,1,.4],br:[-18,-20,17,-20],oj:{ce:.96},bo:2.1,ch:[[-7,-19,1.8,-15,-28,1.8,-22,-22,1.4],[12,-19,1.8,20,-28,1.8,27,-22,1.4]],go:[[-25,-16,1.6],[30,-16,1.6]],ce:1},{y:-1,sy:1.08,a:-.1,v:[-.6,.6,0],br:[-19,-22,18,-22],oj:{ce:.96},bo:2.2,ch:[[-7,-18,2,-15,-25,2,-24,-14,1.6],[12,-18,2,20,-25,2,29,-14,1.6]],go:[[-27,-8,1.6],[32,-8,1.6]],ce:1},{y:.6,sy:.96,a:-.02,v:[.4,-.4,.4],br:[-16,-12,16,-12],oj:{ce:.6},bo:1.3,ll:7,lt:1},{y:1,sy:.95,v:[0,0,0],br:[-13,-8,14,-10],oj:{ce:.3},ll:5,lt:3}][f];
 else E=[{x:-3,y:-3,a:-.26,pf:[1,.7],pn:[.3,.2],v:[2,1.6,2],br:[-17,-18,17,-18],oj:{x_:1},bo:1.4,go:[[18,-26,1.6],[23,-18,1.4]]},{x:-1.4,a:-.12,pf:[.5,0],pn:O,v:[1,.8,1],br:[-16,-12,16,-12],oj:{x_:1},bo:.8,go:[[23,-14,1.2]]}][f];
 cebolla(L,E)},{cy:17});

/* ═════════ ROMANA ═════════ balanza de mercado muy digna: te barre con la mirada, te pesa y te cobra. Los platos le cuelgan de los brazos */
function romana(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sy=E.sy||1,sx=E.sx||1,Q=art(x0,y0-6,a,sx,sy),p,q,g,h,i,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],b=E.b||0,C=Q(0,-27),c=cos(b+a),s=sin(b+a),W=E.w||[0,0];
 function plato(k,d,t){var X=C[0]+k*17*c,Y=C[1]+k*17*s,x=X+W[d],y=Y+12;L.ln([X,Y,x-5.4,y],R.MET,t?4:2,{});L.ln([X,Y,x+5.4,y],R.MET,t?3:1,{});
  if(d){L.ell(x,y-2,3.6,3.2,R.VER,bola(x,y-2,3.8,3.4,.1,4),{});if(E.ge)L.poly([x-1,y-9,x+2,y-6,x-1,y-3,x-4,y-6],R.CIA,function(X,Y){return X<x-1?5:3},{})}else{L.rec(rd(x)-3,rd(y)-5,6,5,LAT,function(X,Y){return X<x-1?4:2},{});L.rec(rd(x)-1,rd(y)-7,2,2,LAT,3,{})}
  L.cur([x-7.6,y-.4,x+7.6,y-.4,x+5,y+3,x-5,y+3],LAT,function(X,Y){return Y<y+.6?4:X<x?3:2},{})}
 q=[x0+4+pf[0]*4,-.6-pf[1]*4];p=Q(3,-1);L.tubo([p[0],p[1],1.4,q[0],q[1]-1.6,1.2],R.MET,1);L.poly([q[0]-3,q[1]+.6,q[0]+4,q[1]+.6,q[0]+3,q[1]-3.4,q[0]-2,q[1]-3.4],LAT,1,{});
 plato(1,1,0);
 /* columna y vestido esmaltado */
 g=L.cur(Q.po([-4,-13,4,-13,9,-3,10.6,1.6,0,3,-10.6,1.6,-9,-3]),R.ROJ,function(X,Y){var v=Q.iv(X,Y);return v[1]>.6?1:v[0]<-5?4:v[0]>4.4?2:3},{});L.ln(Q.po([-9.4,-1,0,.4,9.4,-1]),LAT,4,{en:g});[[-4,-6],[3,-5]].forEach(function(z){p=Q(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),2,2,LAT,4,{en:g})});
 /* cruz: el brazo que se ladea, con cresta de latón */
 p=Q(0,-24);L.tubo([p[0],p[1]+4,2,C[0],C[1]-1,2],LAT,luzT(0));L.poly([C[0]-18*c+1.6*s,C[1]-18*s-1.6*c,C[0]-1.4*c+3.4*s,C[1]-3.4*c,C[0]+18*c+1.6*s,C[1]+18*s-1.6*c,C[0]+18*c-1.2*s,C[1]+18*s+1.2*c,C[0]-18*c-1.2*s,C[1]-18*s+1.2*c],LAT,function(X,Y){return X<C[0]-4?4:X<C[0]+8?3:2},{});
 q=[C[0]+(E.go2||0)*.3,C[1]-6];L.tubo([C[0],C[1]-2,1.6,q[0]-2.6,q[1]-1,1.3,q[0],q[1]-4.4,1.3,q[0]+3,q[1]-2,1,q[0]+1.6,q[1]+.6,.9],LAT,luzT(.1));
 /* carátula: cara */
 p=Q(1,-14);h=L.ell(p[0],p[1],11.4,11,LAT,bola(p[0],p[1],11.6,11.2,0,4),{});g=L.ell(p[0],p[1]+.2,9.2,8.8,R.CRE,function(X,Y){return Y<p[1]-3&&X<p[0]+3?4:Y>p[1]+4?2:3},{});
 for(i=0;i<9;i++){var k=PI*(.98+i*.13),X=p[0]+cos(k)*7.8,Y=p[1]+sin(k)*7.4;L.rec(rd(X),rd(Y),1,i%4?1:2,i>6?R.ROJ:R.CRE,i>6?3:0,{en:g})}
 var e1=Q(-2.4,-14.6),e2=Q(5.6,-14.8);par(L,e1,e2,6,6,{ce:o.ce==null?.34:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:o.su?2:3,ph:o.su?2:4},LAT,2);
 if(!o.x_)[[e1,-1],[e2,1]].forEach(function(z){L.ln([z[0][0]-3.4,z[0][1]-1.6-(o.ce===0?1.4:0),z[0][0]+3,z[0][1]-1.6-(o.ce===0?1.4:0)],R.OJO,0,{g:1});L.ln([z[0][0]+z[1]*3,z[0][1]-2,z[0][0]+z[1]*4.6,z[0][1]-3.6],R.OJO,0,{})});
 /* aguja-nariz */
 k=-PI/2+(E.ag==null?-.4:E.ag);L.ln([p[0]+1,p[1]+1.6,p[0]+1+cos(k)*8,p[1]+1.6+sin(k)*7.4],R.OJO,0,{g:1});L.rec(rd(p[0]),rd(p[1])+1,3,2,LAT,3,{});
 q=Q(2.4,-8);if(E.bo)L.ell(q[0],q[1],2.2*mn(1.3,E.bo),1.5*E.bo,R.BOC,1,{});else{L.ln([q[0]-3,q[1]-.6,q[0]-1,q[1]+.4,q[0]+1.4,q[1]+.4,q[0]+3,q[1]-1.4],R.CRE,0,{en:g})}L.pt(q[0]+4.6,q[1]-1.4,R.CRE,0,{en:g});q=Q(-5.4,-10);L.rec(rd(q[0]),rd(q[1]),2,1,R.ROJ,4,{en:g});
 plato(-1,0,1);
 q=[x0-4+pn[0]*4,-.6-pn[1]*4];p=Q(-4,1);L.tubo([p[0],p[1],1.5,q[0],q[1]-1.6,1.3],R.MET,3);L.poly([q[0]-3,q[1]+.6,q[0]+4,q[1]+.6,q[0]+3,q[1]-3.4,q[0]-2,q[1]-3.4],LAT,function(X){return X<q[0]?4:3},{});
 L.an=Q(0,-34);granos(L,E.mi,LAT,4);rayas(L,E.ra,LAT,4);(E.es||[]).forEach(function(z){estre(L,z[0],z[1],z[2],LAT)})}
reg("romana",84,66,40,62,{run:8,tele:4,go:4,hit:2},{run:10,tele:10,go:9,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),A=paso(u),Z=paso(u+.5),O=[0,0];
 if(st==="run")E={y:-b*1.2,a:w*.04,sy:.98+.03*b,pf:A,pn:Z,b:sigue(u,.12,.16),w:[sigue(u,.3,2),sigue(u,.34,2)],ag:sigue(u,.2,.5),oj:{mx:f<3?0:1,ce:f===6?.8:.34}};
 else if(st==="tele")E=[{y:.6,sy:.97,b:.1,w:[1,1],ag:.2,oj:{ce:.1,mx:1},bo:.6},{y:0,sy:1.02,b:.3,w:[-1,-1],ag:.9,oj:{en:2,ce:0,mx:1},ge:1,bo:.8},{x:-1,y:-.6,sy:1.04,b:.42,w:[1,-2],ag:1.3,oj:{en:2,ce:0,mx:1},ge:1,bo:1,es:[[24,-22,2]]},{x:0,y:-.4,sy:1.04,b:.38,w:[-1,1],ag:1.1,oj:{en:2,ce:0,mx:1},ge:1,bo:1,es:[[25,-25,3]]}][f];
 else if(st==="go")E=[{x:3,y:-1,a:.14,sy:1.03,b:.5,w:[-3,4],ag:1.6,oj:{en:3,ce:0,mx:1},bo:1.4,ra:[[30,-14,37,-14],[29,-20,36,-23],[29,-8,36,-5]]},{x:2,a:.1,b:.36,w:[2,-3],ag:1.5,oj:{en:3,ce:0},bo:1.2,ra:[[33,-14,38,-14]]},{x:1,a:.03,b:-.1,w:[2,2],ag:.4,oj:{ce:.5}},{b:0,w:[-1,-1],ag:-.2,oj:{ce:.34}}][f];
 else E=[{x:-3,y:-2,a:-.24,pf:[1,.7],pn:[.3,.2],b:-.4,w:[5,5],ag:-2,oj:{x_:1},bo:1.4,mi:[[22,-32,2],[27,-24,2]]},{x:-1.4,a:-.12,pf:[.4,0],pn:O,b:.2,w:[-3,-3],ag:2,oj:{x_:1},bo:.9,mi:[[28,-20,1]]}][f];
 romana(L,E)},{cy:16});

/* ═════════ GRITÓN ═════════ megáfono con mandil: su cabeza entera es la bocina. Vive de gritar ofertas y contagia la prisa */
function grito(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sy=E.sy||1,sx=E.sx||1,Q=art(x0,y0-6,a,sx,sy),k=E.k||1,H=art(Q(0,-18)[0]+(E.hx||0),Q(0,-18)[1]+(E.hy||0),a*.5+(E.ha==null?-.14:E.ha),E.hs||1,1),p,q,g,h,i,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],B=E.br,r=11*k;
 q=[x0+4+pf[0]*4.8,-.6-pf[1]*4.6];p=Q(4,-1);L.tubo([p[0],p[1],2,q[0],q[1]-1.6,1.7],R.AZU,1);tenis(L,q[0],q[1],-pf[1]*.4,R.BLA,0);
 brazo(L,Q(7,-12),Q(B[2],B[3]),1.7,R.AMA,0,[1,2],1);
 /* cuerpo: playera amarilla y mandil de cuadritos */
 g=L.cur(Q.po([-6.4,-15,6.4,-15,8.6,-8,8.4,1,0,2.6,-8.4,1,-8.6,-8]),R.AMA,bola(Q(-1,-7)[0],Q(-1,-7)[1],9.4,9,.05,4),{});
 h=L.poly(Q.po([-4,-12.6,7.6,-12.6,8.4,2,-5.4,2]),R.AZU,function(X,Y){var v=Q.iv(X,Y);return((fl((v[0]+20)/3)+fl((v[1]+20)/3))&1)?3:5},{en:g});L.ln(Q.po([-4,-12.6,-5.4,2]),R.AZU,1,{en:g});q=Q(1.6,-3);L.rec(rd(q[0])-3,rd(q[1])-1,7,4,R.AZU,2,{en:g});L.rec(rd(q[0])-3,rd(q[1])-1,7,1,R.AZU,1,{en:g});q=Q(3.4,-5.4);L.rec(rd(q[0]),rd(q[1]),2,3,R.AMA,4,{en:g});
 /* cabeza: es un megáfono de lado; culata gris, cono rojo largo, aro amarillo y la boca adentro de la campana */
 r=12*k;p=H(-15,-7);q=H(-11,-7);L.tubo([p[0],p[1],3,q[0],q[1],4.4],R.MET,luzT(0));p=H(-17,-7);L.ell(p[0],p[1],1.8,3.4,R.MET,2,{});
 p=H(-4,-1);q=H(-5,5);L.tubo([p[0],p[1],1.7,q[0],q[1],1.5],R.MET,2);
 h=L.poly(H.po([-13,-12,-4,-12.6,9,-7-r,9,-7+r,-4,-1,-13,-2]),R.ROJ,function(X,Y){var v=H.iv(X,Y),e=v[0]<-4?5.4:5.4+(v[0]+4)/13*(r-5.4),z=(v[1]+7)/e;return z<-.62?5:z<-.2?4:z<.5?3:2},{});
 q=H(9.6,-7);L.ell(q[0],q[1],4.4*mx(.8,k),r+1.2,R.AMA,function(X,Y){return X<q[0]-1&&Y<q[1]+2?4:Y>q[1]+5?2:3},{});
 g=L.ell(q[0]+.8,q[1],3.2*mx(.8,k),r-1,R.BOC,function(X,Y){return X<q[0]?0:1},{});
 var bo=E.bo||.4;L.f(function(X,Y){var A1=(X-q[0]-.8)/(3.2*mx(.8,k)),B1=(Y-q[1])/(r-1);return A1*A1+B1*B1<1&&Y<q[1]-r*.62},[q[0]-6,q[1]-r,q[0]+7,q[1]],R.DIE,2,{en:g});L.ell(q[0]+1.4,q[1]+r*.74,2.6*k+.4,1.4+bo*3.2,R.LEN,function(X,Y){return X<q[0]+1?3:2},{en:g});if(E.vi)L.tubo([q[0]+1.6,q[1]-r*.4,.9,q[0]+1.6,q[1]-r*.12,1.2],R.LEN,2,{en:g});
 /* ojos en el lomo del cono */
 p=H(-6.6,-10.4);q=H(1.6,-11.8);par(L,p,q,6,7,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:o.su?2:3,ph:o.su?2:4},R.ROJ,3);
 /* gorrito de papel, chueco */
 q=H(-9,-14.4);L.poly([q[0]-5.4,q[1]+2.4,q[0]-4.4,q[1]-4+(E.gb||0),q[0]+.6,q[1]-6+(E.gb||0),q[0]+4.6,q[1]+.4],R.CRE,function(X,Y){return X<q[0]-1.4?5:X<q[0]+1.6?4:2},{});L.ln([q[0]-5,q[1]+2,q[0]+4,q[1]+.2],R.AZU,3,{g:1});
 q=[x0-4+pn[0]*4.8,-.6-pn[1]*4.6];p=Q(-4,0);L.tubo([p[0],p[1],2.2,q[0],q[1]-1.6,1.9],R.AZU,luzT(0));tenis(L,q[0],q[1],-pn[1]*.4,R.BLA,1);
 brazo(L,Q(-7,-12),Q(B[0],B[1]),1.9,R.AMA,1,[-1.4,2],1);
 if(0){q=Q(B[0],B[1]);L.poly([q[0]-6,q[1]-11,q[0]+5,q[1]-12,q[0]+5.6,q[1]-3,q[0]-5.4,q[1]-2],R.VER,function(X,Y){return Y<q[1]-10?5:4},{});L.rec(rd(q[0])-3,rd(q[1])-9,2,5,R.ROJ,2,{});L.rec(rd(q[0]),rd(q[1])-9,3,2,R.ROJ,2,{});L.rec(rd(q[0]),rd(q[1])-6,3,2,R.ROJ,2,{})}
 L.an=H(-6,-23);(E.on||[]).forEach(function(z){var P=[],i;for(i=-3;i<=3;i++){var t=i/3*.72;P.push(z[0]+4+cos(t)*z[1]-z[1],-31+sin(t)*z[1]*1.2+(E.hy||0))}L.ln(P,z[2]||R.AMA,4,{fx:1,g:2,gx:1})});rayas(L,E.ra);gotas(L,E.go,R.CIA);granos(L,E.mi,R.ROJ,4)}
reg("griton",96,74,42,66,{run:8,tele:4,go:4,hit:2},{run:13,tele:10,go:10,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),A=paso(u),Z=paso(u+.5),O=[0,0];
 if(st==="run")E={y:-b*2,sy:.95+.07*b,sx:1.03-.04*b,a:.05+w*.05,pf:A,pn:Z,hy:sigue(u*2,.2,.8),k:.92+.1*(f%4<2?1:0),bo:f%4<2?1:.4,ca2:1,gb:sigue(u*2,.35,1),br:[-13+w*2,-20-b*2,13-w*2,-7],oj:{mx:1,ce:f===5?.8:0}};
 else if(st==="tele")E=[{y:1,sy:.93,sx:1.04,k:.8,bo:.2,br:[-14,-10,13,-10],oj:{su:1},ha:-.2},{y:1.6,sy:1,sx:1.1,k:.66,bo:0,hs:.94,br:[-15,-14,13,-14],oj:{ce:.5},ha:-.4,hx:-2},{x:-2,y:1,sy:1.06,sx:1.16,k:.6,bo:0,hs:.9,br:[-16,-18,12,-18],oj:{ce:.96},ha:-.5,hx:-4,ra:[[22,-30,16,-28],[23,-22,17,-22]]},{x:-1,y:1,sy:1.08,sx:1.18,k:.62,bo:0,hs:.9,br:[-16,-19,12,-19],oj:{ce:.96},ha:-.48,hx:-4,ra:[[26,-32,20,-29],[27,-21,21,-21],[24,-13,18,-15]]}][f];
 else if(st==="go")E=[{x:3,y:-1.6,sy:1.02,a:.12,k:1.24,bo:1.6,vi:1,hs:1.08,ha:.02,hx:2,br:[-13,-24,15,-20],oj:{ce:.96},on:[[25,9]],gb:-3},{x:3,y:-1,a:.1,k:1.2,bo:1.4,vi:1,hs:1.06,ha:-.02,hx:2,br:[-14,-24,15,-20],oj:{ce:.96},on:[[25,9],[32,14]],gb:-2},{x:1,k:1.12,bo:1.5,vi:1,ha:-.08,br:[-13,-22,14,-18],oj:{en:2},on:[[36,16]]},{k:1,bo:.8,br:[-13,-16,13,-10],oj:{mx:1}}][f];
 else E=[{x:-3,y:-3,a:-.26,pf:[1,.7],pn:[.3,.2],k:.9,bo:1.2,ha:-.5,br:[-16,-22,15,-22],oj:{x_:1},gb:-4,mi:[[22,-36,2],[27,-28,2]]},{x:-1.4,a:-.12,pf:[.5,0],pn:O,k:.86,bo:.6,ha:-.3,br:[-15,-14,14,-14],oj:{x_:1},gb:-1,mi:[[28,-24,1]]}][f];
 grito(L,E)},{cy:19});
/* ═════════ PESITA ═════════ pesa de latón muy formal: marcha con la barbilla en alto y cuando pega se avienta de panza */
function pesita(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-4,a,sx,sy),p,q,g,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0];
 q=[x0+4+pf[0]*3.6,-.6-pf[1]*3.6];p=Q(4,-1);L.tubo([p[0],p[1],1.5,q[0],q[1]-1.4,1.3],LAT,1);pie(L,q[0],q[1],-pf[1]*.4,R.NEG,0);
 L.tubo([Q(-4,-17)[0],Q(-4,-17)[1],1.8,Q(-3,-23)[0],Q(-3,-23)[1],1.8,Q(3,-23)[0],Q(3,-23)[1],1.8,Q(4,-17)[0],Q(4,-17)[1],1.8],LAT,luzT(.1));
 g=L.cur(Q.po([-8,-18,0,-19,8,-18,10,-9,12.6,.6,0,2,-12.6,.6,-10,-9]),LAT,function(X,Y){var v=Q.iv(X,Y);return v[1]>-1?1:v[0]<-5?4:v[0]>5.6?2:3},{});L.ln(Q.po([-7.6,-16.6,7.6,-16.6]),LAT,5,{en:g});
 L.poly(Q.po([-5,-4.6,5.4,-4.6,5.8,-1,-5.4,-1]),LAT,1,{en:g});p=Q(-1.6,-4);L.rec(rd(p[0]),rd(p[1]),1,3,LAT,5,{en:g});p=Q(1.4,-4);L.rec(rd(p[0]),rd(p[1]),2,3,LAT,5,{en:g});
 p=Q(-2.4,-11);q=Q(5,-11);par(L,p,q,5,6,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:2,ph:3},LAT,2);if(E.bo){q=Q(1.6,-6.4);L.ell(q[0],q[1],2.6,1.5*E.bo,R.BOC,2,{})}
 q=[x0-4+pn[0]*3.6,-.6-pn[1]*3.6];p=Q(-4,0);L.tubo([p[0],p[1],1.6,q[0],q[1]-1.4,1.4],LAT,3);pie(L,q[0],q[1],-pn[1]*.4,R.NEG,1);
 L.an=Q(0,-25);granos(L,E.mi,LAT,5);rayas(L,E.ra,LAT,4)}
reg("pesita",58,46,28,42,{run:8,ata:6,hit:2},{run:12,ata:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),O=[0,0];
 if(st==="run")E={y:-b*1.6,sy:.95+.07*b,sx:1.03-.04*b,a:-.04+w*.05,pf:paso(u),pn:paso(u+.5),oj:{mx:1,ce:f===5?.8:.2}};
 else if(st==="ata")E=[{y:1,sy:.88,sx:1.05,a:-.1,pf:O,pn:O,oj:{en:3}},{y:1.4,sy:.8,sx:1.08,a:-.18,pf:O,pn:O,oj:{en:3}},{x:4,y:-4,sy:1.06,a:.3,pf:[1,.4],pn:[-1,.8],oj:{en:3},bo:1.2,ra:[[-17,-12,-23,-13],[-16,-6,-22,-6]]},{x:6,y:-1,sy:.94,sx:1.08,a:.4,pf:[1,.1],pn:[-1,.5],oj:{en:3},bo:1.4},{x:3,a:.14,pf:[.5,0],pn:[-.5,0],oj:{}},{x:1,sy:.96,pf:O,pn:O,oj:{ce:.4}}][f];
 else E=[{x:-3,y:-2,a:-.26,pf:[1,.7],pn:[.3,.2],oj:{x_:1},bo:1.3,mi:[[14,-26,2],[18,-18,2]]},{x:-1.4,a:-.12,pf:[.4,0],pn:O,oj:{x_:1},bo:.8,mi:[[19,-16,1]]}][f];
 pesita(L,E)},{cy:15});
})();
