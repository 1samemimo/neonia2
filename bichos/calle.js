/* BICHOS DE LA CALLE (Tianguis, Azoteas y Feria) · escupin, bomba, nido, pinatin, globo, carta, jarrito, fantasmin, antenita, paloma, tinacoE, sabana, patito, algodon */
(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,tubT=MB.tubT,luzT=MB.luzT,claves=MB.claves,suma=MB.suma,TAU=MB.TAU,PI=MB.PI,RD=MB.RD,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round;
var R=CB.R,ojo=CB.ojo,pata=CB.pata,paso=CB.paso,brinco=CB.brinco,sigue=CB.sigue,dientes=CB.dientes,bola=CB.bola,nuevo=CB.nuevo;
function reg(id,w,h,ox,oy,nf,cps,f,o){var F={w:w,h:h,ox:ox,oy:oy,nf:nf,cps:cps,dibuja:function(st,k,n){var L=nuevo(w,h,ox,oy);window.__an=null;f(L,st,k,n);if(L.an)window.__an=L.an;return L.sal()}};for(var k in o||{})F[k]=o[k];TALLER[id]={fases:[F]}}

/* ═════════ AYUDAS DE ESTE ARCHIVO ═════════ */
/* articulación de ida y vuelta: Q(x,y) pone un punto, Q.po una lista, Q.iv regresa un pixel al dibujo sin girar */
function art(x0,y0,a,sx,sy){a=a||0;sx=sx||1;sy=sy||1;var c=cos(a),s=sin(a),Q=function(x,y){return[x0+x*sx*c-y*sy*s,y0+x*sx*s+y*sy*c]};Q.po=function(A){return mv(A,x0,y0,a,sx,sy)};Q.iv=function(x,y){var X=x-x0,Y=y-y0;return[(X*c+Y*s)/sx,(Y*c-X*s)/sy]};return Q}
/* luz de cilindro en planos duros, u de -1 a 1 */
function cil(u){return u<-.56?4:u<.3?3:u<.74?2:1}
/* párpado parejo de n pixeles sobre un ojo ya puesto (g = su capa) */
function parpado(L,g,x,y,w,n,Ra,t){x=rd(x);y=rd(y);for(var j=-1;j<n;j++)for(var i=-1;i<=w;i++){if(j<0&&(i<1||i>w-2))continue;L.pt(x+i,y+j,Ra,j===n-1?0:t==null?3:t,{g:g})}}
/* ojo de susto: el mismo ojo con la pupila maciza y chiquita */
function ojop(L,x,y,w,h,o){o=o||{};o.mx=o.mx||0;o.pw=o.pw||2;o.ph=o.ph||2;x=rd(x);y=rd(y);var g=ojo(L,x,y,w,h,o),ce=o.ce||0;if(ce>.86)return g;var al=mx(1,rd(h*(1-ce))),y0=y+rd((h-al)*.55),ph=mn(al,o.ph);L.rec(cl(x+rd((w-o.pw)/2+o.mx),x,x+w-o.pw),cl(y0+rd((al-ph)/2+(o.my||0)),y0,y0+al-ph),o.pw,ph,R.OJO,0,{en:g});return g}
/* ojo noqueado: blanco completo con una «>» de orilla a orilla (d=-1 es «<») */
var KO=[["##....","..##..","....##","....##","..##..","##...."],["#...","###.",".###","###.","#..."]];
function nock(L,x,y,k,d){var F=KO[k>2.1?0:1],w=F[0].length,h=F.length,g=++L.n,X=rd(x-w/2),Y=rd(y-h/2),i,j;for(j=-2;j<h+2;j++)for(i=-2;i<w+2;i++){var e=(i<-1||i>w)+(j<-1||j>h);if(e>1||e&&((i<0||i>w-1)&&(j<0||j>h-1)))continue;var c=F[j]&&F[j][d<0?w-1-i:i];L.pt(X+i,Y+j,R.OJO,e||c==="#"?0:2,{g:g})}}
/* dibujito a mano (renglones de texto, K: letra → [rampa,tono]); a lo ladea a lo ancho, b lo inclina a lo alto y ol le pone orilla oscura */
function sello(L,x,y,F,K,a,b,ol){var m=(F[0].length-1)/2,h=(F.length-1)/2,k=Math.tan(a||0),z=Math.tan(b||0);x=rd(x);y=rd(y);(ol?[[-1,0],[1,0],[0,-1],[0,1],0]:[0]).forEach(function(o){F.forEach(function(r,j){for(var i=0;i<r.length;i++){var c=K[r[i]];if(c)L.pt(x+i-fl(m)+rd((h-j)*z)+(o?o[0]:0),y+j+rd((i-m)*k)+(o?o[1]:0),o?ol:c[0],o?0:c[1],{g:++L.n})}})})}
/* ojo apretado con línea: d=1 es «>» y d=-1 es «<» */
function tache(L,x,y,k,Ra,g,d,t){L.ln([x-k*d,y-k,x+k*d*.7,y,x-k*d,y+k],Ra,t||0,{en:g,g:2})}
var CEN=MB.CEN,ORO=["#5c2a10","#b8701c","#ffc93a","#fff0a0","#ffffff"];
/* chispa de cuatro picos en pixeles enteros */
function estre(L,x,y,n,Ra){Ra=Ra||CEN;x=rd(x);y=rd(y);for(var i=-n;i<=n;i++){var t=ab(i)>1?1:2;L.pt(x+i,y,Ra,t,{fx:1});L.pt(x,y+i,Ra,t,{fx:1})}if(n>2)L.pts([x-2,y-2,x+2,y-2,x-2,y+2,x+2,y+2],Ra,1,{fx:1});L.rec(x-1,y-1,3,3,Ra,3,{fx:1});L.pt(x,y,Ra,4,{fx:1})}
function gotas(L,A,Ra){(A||[]).forEach(function(z){if(z[2]<1.2)L.rec(rd(z[0]),rd(z[1]),z[2]<.9?1:2,z[2]<.9?1:2,Ra,4,{fx:1});else L.ell(z[0],z[1],z[2],z[2],Ra,function(x,y){return x<z[0]&&y<z[1]?5:3},{fx:1})})}
function nubes(L,A,Ra){(A||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.86,Ra||R.HUM,function(x,y){return y<z[1]-z[2]*.1&&x<z[0]+z[2]*.4?4:3},{fx:1})})}

/* ═════════ ESCUPÍN ═════════ caracol de vecindad con un garrafón por casa: chupa agua, se le infla el cachete y escupe */
var BAB=["#1d2310","#4c5a16","#87991f","#c4d838","#edf58c","#fdffe2"];
function escupin(L,E){var x0=E.x||0,xf=13+x0+(E.xf||0),xb=-17+x0+(E.xb||0),ca=E.ca||0,bo=E.bo||0,q,g,uu=0,vv=0;
 /* rastro de baba: se queda en el piso mientras él avanza */
 if(E.ba!=null)L.f(function(x,y){var z=xb-x;return z>-3&&x>-31&&y<0&&y>(z<7?-2:-1)&&md(x+E.ba*2,8)>z*.26-1.6},[-32,-3,xb+4,1],R.CIA,function(x,y){return md(x+E.ba*2+3,8)<2.5?5:y<-1?4:3},{fx:1});
 /* pie: la onda camina de la cola a la cabeza */
 L.cur([xb-2,-.6,xb+3,-3.8,xb+9,-6,-2+x0,-7.4,xf-7,-8.4,xf-1,-5.8,xf+2.6,-2.2,xf+1,.8,xf-8,.8,x0,.8,xb+6,.8,xb,.8],BAB,function(x,y){return y>-2.3?4:x>xb+5&&x<x0+3&&y<-3.4?2:3},{g:410,cl:function(x,y){return y<-1.3*mx(0,sin(x*.5-(E.fa||0)))}});
 /* garrafón con agua que se mueve sola */
 var ja=E.ja==null?-.2:E.ja,J=art(-6+x0+(E.jx||0),-4.6+(E.jy||0),ja),H=20,ni=E.ni==null?.72:E.ni,sl=E.sl||0,su=J(0,-H*ni);
 function anj(v){v*=20;return v<1?7.2:v<13.6?(md(v-2.2,4.2)<1?7.4:8.4):v<17?8.4-(v-13.6)*1.45:3.4}
 function den(x,y){var q=J.iv(x,y);vv=-q[1]/H;if(vv<0||vv>1)return false;uu=q[0]/anj(vv);return ab(uu)<=1}
 g=L.f(den,[x0-30,-36,x0+14,0],R.AZU,function(x,y){den(x,y);var r=vv<.68&&md(vv*20-2.2,4.2)<1?1:0,s=y-su[1]-(x-su[0])*sl;if(vv>.85)return uu<0?5:4;if(s<-.6)return uu<-.5?5:4-r;if(s<.5)return 5;return(uu<-.56?4:uu<.4?3:2)-r},{});
 L.poly(J.po([-6.2,-3.2,-4.8,-3.2,-4.8,-7.4,-6.2,-7]),R.AZU,5,{en:g});
 (E.bu||[]).forEach(function(z){q=J(z[0],z[1]);L.rec(rd(q[0]),rd(q[1]),2,2,R.AZU,5,{en:g})});
 L.poly(J.po([-4.4,-H+1,4.4,-H+1,4,-H-2.6,-4,-H-2.6]),R.ROJ,function(x,y){return J.iv(x,y)[0]<-1?4:3},{});
 /* cabeza con dos ojos de tallo que llegan tarde */
 var hx=10+x0+(E.hx||0),hy=-14.4+(E.hy||0),o=E.ot||[0,0,0,0],oj=E.oj||{};
 function tallo(x,y,X,Y,w,t){L.tubo([x,y,1.9,(x+X)/2+(t?-.6:.8),(y+Y)/2,1.6,X,Y,1.6],BAB,t?luzT(0):2,{});var X1=X-w/2,Y1=Y-w+1;
  if(E.x_){var e=L.ell(X,Y-w*.4,w*.62,w*.6,BAB,t?4:3,{});tache(L,X,Y-w*.4,2,BAB,e,t?1:-1);return}
  var e2=ojo(L,X1,Y1,w,w,{mx:oj.mx==null?(t?1:.4):oj.mx,my:oj.my||0,pw:oj.pw||3,ph:oj.ph||(t?4:3),ce:oj.ce});if(oj.pa!==0)parpado(L,e2,X1,Y1,w,oj.pa||2,BAB,t?4:3)}
 tallo(hx+3,hy-2.4,hx+5.6+o[2],hy-8.6+o[3],6,0);
 L.tubo([xf-8,-5.6,4.8,(xf-8+hx)/2-.6,(hy-5)/2-.6,4.8,hx-1,hy+1.4,5],BAB,luzT(.1),{g:410});
 L.cur([hx-6.2,hy+1,hx-4.8,hy-3.8,hx,hy-5.2,hx+4.6,hy-3.8,hx+7.4,hy-.2,hx+6.8,hy+3.6,hx+2,hy+5.4,hx-4,hy+4.6],BAB,function(x,y){var v=-.4*(x-hx)/7-.8*(y-hy)/5.6;return v>.44?4:v>-.7?3:2},{g:410});
 tallo(hx-1.8,hy-3,hx-3+o[0],hy-10.6+o[1],7,1);
 if(ca>.1){var cr=2.2+ca*4.2,cx=hx+3+ca*2.4,cy=hy+2+ca*.4;g=L.ell(cx,cy,cr,cr*.94,BAB,function(x,y){var v=-.55*(x-cx)/cr-.72*(y-cy)/cr;return v>.5?5:v>-.2?4:v>-.62?3:2},{li:1});
  if(ca>.7)L.ell(cx-.6,cy+cr*.3,cr*.44,cr*.28,R.ROS,4,{en:g});q=[cx+cr*.84,cy-cr*.12];L.ell(q[0]+.8,q[1],1.7,2,BAB,4,{li:1});L.rec(rd(q[0]+.6),rd(q[1]-1),2,2,R.BOC,1,{})}
 else if(bo>.1){L.ell(hx+7,hy+1.4,1.8+bo*1.8,1.8+bo*2.6,BAB,4,{li:1});L.ell(hx+7.8,hy+1.4,.8+bo*1.6,.9+bo*2.2,R.BOC,function(x,y){return y>hy+2?2:1},{li:0})}
 else{L.ln([hx-.4,hy+1.4,hx+1.4,hy+2.8,hx+4.4,hy+2.8,hx+7,hy+.4],BAB,0,{en:410});L.rec(rd(hx+3),rd(hy+3),2,2,R.DIE,2,{en:410});L.ell(hx-.8,hy-.4,1.5,1.1,R.ROS,4,{en:410})}
 L.an=[hx+.6,hy-5];gotas(L,E.go,R.CIA);if(E.ch)L.poly(E.ch,R.CIA,function(x,y){return y<hy+1.4?5:3},{fx:1})}
reg("escupin",76,46,36,42,{run:8,tele:5,go:4,hit:2},{run:11,tele:9,go:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={xf:2*s,xb:2*sin(u*TAU-1.3),fa:u*TAU,ba:f,ja:-.2+.07*sin(u*TAU-1),sl:sigue(u,.35,.24),hx:1.5*s,hy:-.9*cos(u*TAU),ot:[sigue(u,.18,1.7)-.8,sigue(u,.4,.7),sigue(u,.3,1.7)-.6,sigue(u,.5,.7)],oj:{ce:0,pa:f===5?5:2}};
 else if(st==="tele")E=[{xf:-1,hx:-2,hy:.6,ca:.22,ni:.7,ja:-.16,ot:[-2.4,0,-2,0],oj:{pa:0,pw:2,ph:3}},{xf:-1.6,hx:-3,hy:0,ca:.6,ni:.62,ja:-.24,sl:.14,bu:[[2,-6],[-3,-9]],ot:[-3,-.6,-2,-.6],oj:{pa:0,pw:2,ph:3}},{xf:-2,hx:-3,hy:-.8,ca:.9,ni:.54,ja:-.3,sl:-.12,bu:[[1,-8],[-4,-5]],ot:[-3.6,-1,-3,-1],oj:{pa:0,pw:2,ph:2,mx:1.4}},{xf:-2,hx:-3,hy:-1.4,ca:1.14,ni:.48,ja:-.3,sl:.12,bu:[[3,-5],[-2,-7]],ot:[-4,-.4,-3.4,.4],oj:{pa:0,pw:2,ph:2,mx:1.4}},{x:1,xf:-2,hx:-3.6,hy:-1.2,ca:1.24,ni:.46,ja:-.34,sl:-.12,bu:[[1,-7],[-3,-3]],ot:[-3,-1.2,-4,-.6],oj:{pa:0,pw:2,ph:2,mx:1.4}}][f];
 else if(st==="go")E=[{x:1,xf:3,hx:5,hy:1.6,bo:1,ni:.4,ja:.02,sl:-.3,ot:[-5,2,-5,2.6],oj:{ce:.5,pa:1},ch:[21,-14.6,28,-18.6,35,-18,38,-13,34,-8.6,27,-10],go:[[33,-22,1.4],[30,-5,1.2],[37,-7,.8]]},{x:0,xf:1,hx:3,hy:.4,bo:.6,ni:.4,ja:-.4,sl:.3,ot:[-3.4,1,-3,1.4],oj:{ce:.3,pa:1},go:[[26,-9,1.3],[33,-14,1.6],[36,-20,.8],[30,-4,.8]]},{x:-1,xf:-1,hx:-1.6,hy:1,bo:.25,ni:.44,ja:-.3,sl:-.2,ot:[2.4,.6,2.4,.6],go:[[16,-7,1.2],[17,-2,.8]]},{hx:-.4,hy:.2,ni:.56,ja:-.18,sl:.1,ot:[1,0,1,0],go:[[16,-3,.8]]}][f];
 else E=[{x:-2,xf:-2,hx:-4,hy:-2.6,bo:.8,ja:-.46,ni:.66,sl:.5,ot:[-5,3,-1,-1],x_:1,go:[[-18,-31,1.6],[-24,-28,1],[-13,-35,1.2],[-27,-21,.8]]},{x:-1,xf:-1,hx:-1.4,hy:-1,bo:.4,ja:-.04,ni:.66,sl:-.3,ot:[2,1,3,1],x_:1,go:[[-23,-17,1.2],[-28,-10,.8]]}][f];
 escupin(L,E)},{cy:16});

/* ═════════ BOMBA ═════════ cohetón de feria que sabe perfectamente lo que le va a pasar: corre con las manos al aire y la vara arrastrando */
function bomba(L,E){var x0=E.x||0,yb=-5+(E.y||0),Q=art(x0,yb,E.a||0),sx=E.sx||1,H=15*(E.sy||1),bu=E.bu||0,lu=E.lu||0,uu=0,vv=0,q,g,i;
 function an(v){return(6.8+bu*5.6*Math.pow(sin(cl(v,.02,.98)*PI),.8))*sx}
 function den(x,y){var q=Q.iv(x,y);vv=-q[1]/H;if(vv<0||vv>1)return false;uu=q[0]/an(vv);return ab(uu)<=1}
 /* vara delgada amarrada al lomo */
 q=Q(-5-bu*3,-9);var va=E.va||[0,0];L.ln([q[0],q[1],x0-13+va[0]*.5,-5+va[1]*.5,x0-20+va[0],mn(-1,-1.4+va[1])],R.CAF,function(t){return t>.75?4:3},{});
 function mano(i){var z=E.m[i],h=Q((i?6:-6)*(1+bu*.6),-H*.42),v=Q(z[0],z[1]);L.tubo([h[0],h[1],1.2,(h[0]+v[0])/2+(i?1.8:-1.8),(h[1]+v[1])/2+1.4,1.1,v[0],v[1],1.2],R.CRE,i?2:luzT(0),{});L.ell(v[0],v[1]-.6,2.4,2.4,R.BLA,function(x,y){return x<v[0]+.6&&y<v[1]?4:2},{})}
 if(!E.mf){mano(0);mano(1)}
 [[3.6,E.pf,0],[-3.4,E.pn,1]].forEach(function(z){var h=Q(z[0],-1),X=x0+z[0]+z[1][0]*5,Y=-1.8-z[1][1]*4;pata(L,h[0],h[1],X,Y,6,1.4,1.3,R.CRE,z[2]?luzT(0):1,1);L.ell(X+1,Y+.2,3.2,2,R.MOR,function(x,y){return z[2]?(y<Y?4:3):2},{})});
 /* barbas de papel de china en la base */
 for(i=-2;i<=2;i++)L.poly(Q.po([i*3.3-2.2,-2.4,i*3.3+2.2,-2.4,i*(4.5+bu*1.2)+(E.ba||0),2]),R.CIA,i<0?4:i<1?3:2,{});
 /* tubo de cartón rojo con franjas amarillas; la punta es del mismo ancho, no es gorro */
 g=L.f(den,[x0-22,yb-H-10,x0+22,yb+8],function(x,y){den(x,y);return vv<.44&&md(uu*6.8+vv*H*1.1,6)<2.8?R.AMA:R.ROJ},function(x,y){den(x,y);return cl(cil(uu)+lu,1,5)},{});
 L.poly(Q.po([-5.2*sx-bu*2.4,-H*.46,-3.9*sx-bu*2.4,-H*.46,-3.9*sx-bu*2.4,-H*.8,-5.2*sx-bu*2.4,-H*.76]),R.ROJ,5,{en:g});
 var pt=E.pt||0,sa=E.sa||0;if(sa)L.poly(Q.po([-7*sx,-H+1,7*sx,-H+1,6*sx,-H-sa-1,-6*sx,-H-sa-1]),CEN,3,{li:1});
 L.poly(Q.po([-7.4*sx,-H+.6-sa,7.4*sx,-H+.6-sa,6.6*sx,-H-1.4-sa,1.1+pt,-H-8.4-sa,-1.1+pt,-H-8.4-sa,-6.6*sx,-H-1.4-sa]),function(x,y){var q=Q.iv(x,y),z=-q[1]-H-sa;return z>1.2&&md(z+q[0]*.45,6)>3.4&&z<6.4?R.ROJ:R.AMA},function(x,y){var q=Q.iv(x,y);return q[1]>-H-1-sa?(q[0]<0?3:2):q[0]<-1.6+pt*.4?4:q[0]<2?3:2},{});
 /* mecha */
 var t=Q(pt,-H-8-sa),me=E.me==null?1:E.me,M=sp([t[0],t[1],t[0]-.8,t[1]-2.6,t[0]-3.6,t[1]-4.4,t[0]-7,t[1]-4,t[0]-9.4,t[1]-1.4],2,0,6),k=mx(2,rd(M.length/2*me));M=M.slice(0,k*2);L.ln(M,R.CRE,function(v,i){return i%3===2?1:4},{});
 estre(L,M[k*2-2],M[k*2-1]-1,E.ch||2);(E.cp||[]).forEach(function(z){L.pt(M[k*2-2]+z[0],M[k*2-1]+z[1],CEN,z[2]||1,{fx:1})});
 /* cara de pánico */
 var o=E.oj||{},w=E.og||5,h=E.oh||6,c=Q(.6,-H*.68);
 if(E.x_){nock(L,c[0]-3.4,c[1],2.4,1);nock(L,c[0]+4,c[1],2.4,-1)}else{ojop(L,c[0]-w-.5,c[1]-h/2,w,h,{mx:o.mx,my:o.my});ojop(L,c[0]+.5,c[1]-h/2,w,h,{mx:o.mx,my:o.my})}
 var bo=E.bo==null?.5:E.bo,m=Q(.8,-H*.27);var gb=L.ell(m[0],m[1],3.3+(E.bw||0),.9+bo*2.1,R.BOC,function(x,y){return y>m[1]+bo*.7?2:1},{li:0});if(bo>.3)L.rec(rd(m[0]-2),rd(m[1]-bo*2.1-.3),4,1.4,R.DIE,2,{en:gb});
 if(E.mf){mano(0);mano(1)}
 L.an=t;gotas(L,E.su,R.CIA);nubes(L,E.hu);(E.ra||[]).forEach(function(z){L.ln(z,CEN,2,{fx:1})})}
reg("bomba",68,60,35,56,{run:8,tele:5,hit:2},{run:15,tele:10,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run"){var w=sin(u*TAU*2);E={y:-b*2.4,a:.13+.05*s,sy:.96+.08*b,sx:1.03-.06*b,pn:paso(u),pf:paso(u+.5),pt:-1.2+sigue(u*2,.25,.9),ba:-1.4+sigue(u*2,.3,1.4),va:[-1+sigue(u*2,.2,1),-3*mx(0,sigue(u*2,.35,1))],m:[[-11-w*1.4,-11-2.6*sin(u*TAU*2+.8)],[11-w*1.4,-13+2.6*sin(u*TAU*2+.8)]],oj:{my:-1.4,mx:-1},bo:.6+.3*w,ch:f%2?3:2,cp:[[-4-f%2,-3],[2,-4-f%3,2],[-6,2+f%2]],su:f%4<2?[[-14,-20-f%2*2,1]]:[[-15,-16-f%2*2,1]]}}
 else if(st==="tele")E=[{pn:[0,0],pf:[0,0],me:.66,bu:.1,m:[[-7.6,-3.6],[9,-3.6]],mf:1,oj:{my:-2,mx:-1},bo:.2,ch:3,pt:-.6},{y:.4,pn:[-.2,0],pf:[.2,0],me:.44,bu:.34,sy:1.04,m:[[-9,-4.4],[10.4,-4.4]],mf:1,og:6,oh:7,oj:{my:-2.6,mx:0},bo:.7,ch:2,hu:[[-9,-33,1.6]],ba:.6},{y:.6,pn:[-.4,0],pf:[.3,0],me:.26,bu:.64,sy:1.1,m:[[-11,-5],[12,-5]],mf:1,og:6,oh:8,oj:{my:-2,mx:0},bo:.9,ch:3,sa:1,hu:[[-8,-38,2],[-12,-41,1.4]]},{x:-1,y:.8,pn:[-.6,0],pf:[.5,0],me:.12,bu:.92,sy:1.14,lu:1,m:[[-13,-5],[14,-5]],mf:1,og:7,oh:8,oj:{my:0,mx:0},bo:1.1,bw:.6,ch:3,sa:2.4,su:[[-17,-20,1.2],[18,-22,1.2]],hu:[[-7,-41,2],[6,-40,1.6]],ra:[[-10,-24,-15,-27],[12,-24,17,-27]]},{x:1,y:.8,pn:[-.5,0],pf:[.6,0],me:.06,bu:1.02,sy:1.12,m:[[-13.6,-5.6],[14.6,-5.6]],mf:1,og:7,oh:8,oj:{my:.6,mx:0},bo:1.2,bw:.8,ch:4,sa:3.2,su:[[-19,-14,1.2],[20,-17,1.2]],hu:[[-9,-44,1.8],[8,-43,2]],ra:[[-11,-26,-17,-30],[13,-26,19,-30]]}][f];
 else E=[{x:-2,y:-2,a:-.34,sy:.9,sx:1.1,pn:[.5,.7],pf:[1.1,1],pt:2,ba:3,va:[3,-6],m:[[-11,-1],[11,-12]],x_:1,bo:.9,ch:3,cp:[[-5,-2],[3,-4]]},{x:-1,y:0,a:-.14,pn:[0,0],pf:[.6,.3],pt:.6,ba:1,va:[1,-2],m:[[-10,-4],[10.6,-8]],x_:1,bo:.5}][f];
 bomba(L,E)},{cy:21});

/* ═════════ NIDO ═════════ poste con colgadero: cables robados con diablitos, tenis que nadie baja y un montón de ojos que no parpadean juntos */
var CBL=["#0b0a18","#27233e","#454064","#6a648e","#9b95bd"];
function nido(L,E){var X0=E.x||0,a=E.a||0,P=art(X0,0,a*.35),Q=art(X0+2,-5.4,a,E.sx,E.sy),q,g,i,te=E.te||0,pu=E.pu||0;
 function lazo(cx,cy,rx,ry,ti,Ra,r,b){var p=[],i,t,c=cos(ti),s=sin(ti),z;for(i=0;i<=9;i++){t=(95+i*40)*RD;z=[cos(t)*rx,sin(t)*ry];z=Q(cx+z[0]*c-z[1]*s,cy+z[0]*s+z[1]*c);p.push(z[0],z[1],r)}return L.tubo(p,Ra,luzT(b||0),{})}
 function arco(a0,a1,k,Ra,r,b){var p=[],i,t,z;for(i=0;i<=5;i++){t=(a0+(a1-a0)*i/5)*RD;z=Q(cos(t)*14*k,-10.6+sin(t)*10*k*(i%2?1.08:.95));p.push(z[0],z[1],r)}return L.tubo(p,Ra,luzT(b||0),{})}
 function cable(A,Ra,r){L.tubo(tr3(A,r||1.2),Ra,luzT(0),{})}
 /* poste, cruceta y aisladores de porcelana */
 L.poly(P.po([-2.8,0,3.8,0,3,-43,-2,-43]),R.CAF,function(x,y){var u=P.iv(x,y);return u[0]<-.6?4:u[0]<1.8?3:2},{});
 L.poly(P.po([-20.4,-38.6,18,-38.6,18,-35.2,-20.4,-35.2]),R.CAF,function(x,y){return P.iv(x,y)[1]<-37.4?4:2},{});
 [-8.6,10.4].forEach(function(X){q=P(X,-39);L.poly([q[0]-3,q[1]+.8,q[0]-3,q[1]-1,q[0]-1.4,q[1]-1.8,q[0]-1.4,q[1]-4,q[0]+1.6,q[1]-4,q[0]+1.6,q[1]-1.8,q[0]+3.2,q[1]-1,q[0]+3.2,q[1]+.8],R.CIA,function(x,y){return x<q[0]-.4?5:3},{})});
 /* bajadas: una entera de cada lado y otra trozada que echa chispa */
 var u=P(-8.6,-41),v=Q(-9,-18),w=P(10.4,-41),z=Q(10,-17),r=P(17,-36);
 cable([u[0]-1,u[1],u[0]-5.6,u[1]+7,v[0]-2,v[1]-3,v[0],v[1]],CBL);cable([w[0]+1,w[1],w[0]+5.4,w[1]+8,z[0]+2,z[1]-3,z[0],z[1]],CBL);
 cable([r[0],r[1],r[0]+4+pu*.4,r[1]+5,r[0]+4+pu,r[1]+11,r[0]+6.4+pu*1.6,r[1]+14],R.AMA,1.1);q=[r[0]+6.4+pu*1.6,r[1]+15];L.rec(rd(q[0]-.6),rd(q[1]),2,2,ORO,3,{});if(E.cz===2)estre(L,q[0]+.6,q[1]+3,3);
 /* diablitos: pinzas rojas con cuernos mordiendo la bajada */
 [[-14,-33.4],[15.4,-32.6]].forEach(function(z){q=P(z[0],z[1]);L.poly([q[0]-3,q[1]-3.8,q[0]-1.4,q[1]-1.4,q[0]+1.4,q[1]-1.4,q[0]+3,q[1]-3.8,q[0]+2.6,q[1]+1.8,q[0],q[1]+3.8,q[0]-2.6,q[1]+1.8],R.ROJ,function(x,y){return x<q[0]-.4?4:3},{});L.pts([q[0]-1.2,q[1]+.4,q[0]+.8,q[1]+.4],R.LUZ,3,{})});
 /* maraña: lo hondo primero */
 lazo(-9.6,-15.6,4.6,5,-.3,R.CIA,1.2);lazo(9.4,-18.6,5,4,.5,R.ROS,1.2);lazo(0,-11,13.4,10.4,.12,CBL,2);lazo(-2.4,-12,11.4,10.6,.6,R.MOR,1.4);lazo(3,-11.4,11.6,10.4,-.5,CBL,1.7);
 q=Q(0,-10.6);g=L.ell(q[0],q[1],11.6*(E.sx||1),8.2*(E.sy||1),R.NEG,function(x,y){return y<q[1]-5?0:1},{});
 /* ojitos: cada quien ve y parpadea por su lado */
 [[-5,-12.4,6],[2.6,-13.6,6],[8.8,-10.6,4],[4.6,-7,3],[-9,-8.4,3],[-1.6,-6,4]].forEach(function(z,i){var u=Q(z[0],z[1]),w=z[2]+(w0(i)),c=(E.ci||[]).indexOf(i)>=0;if(E.x_||c)L.ln([u[0]-w/2,u[1]+(E.x_&&i%2?1:0),u[0],u[1]+1,u[0]+w/2,u[1]+(E.x_&&i%2?-1:0)],R.NEG,4,{en:g});else ojop(L,u[0]-w/2,u[1]-w/2,w,w,{mx:(E.mi||0)*(w>4?1.4:.6),my:(E.my||0)*(w>4?1:.6),pw:w>3?2:1,ph:w>5?3:w>3?2:1})});
 function w0(i){return E.og&&i<2?E.og:0}
 arco(196,300,.98,CBL,1.6,.1);arco(286,352,.96,R.AMA,1.2);
 arco(-16,118,1,CBL,2);arco(66,196,1,CBL,2,.12);arco(100,206,.9,R.ROS,1.3);arco(-30,60,.9,R.MOR,1.4);arco(44,140,.84,R.CIA,1.2);arco(20,168,1.14,CBL,1.4,-.1);lazo(12.4,-3.6,3.8,3,0,R.AMA,1.1);
 /* puntas que tocan el piso */
 q=Q(-9,-2);cable([q[0],q[1],q[0]-4,-1.6,q[0]-10,-2.4+mn(0,pu)],R.ROS,1.2);if(E.cz===1)estre(L,q[0]-12,-4+mn(0,pu),3);
 /* par de tenis: llegan tarde */
 var h=P(-16.4,-38);function tenis(X,Y,an,Ra,t){var T=art(X,Y,an);L.ln([h[0],h[1],X-.6,Y-4.6],R.BLA,t>3?4:3,{});L.poly(T.po([-4.6,2,-4.9,-4.8,-.7,-5,.2,-2.2,2.6,-1,5.2,-.4,5.8,2]),Ra,function(x,y){return T.iv(x,y)[0]<-1.8?t:t-1},{g:440});L.poly(T.po([2.8,-1.2,6,-.8,6,2,3,2]),R.BLA,t>3?3:2,{en:440});L.poly(T.po([-5.2,1.4,6.4,1.4,6,4,-5,4]),R.BLA,function(x,y){return T.iv(x,y)[0]<1&&t>3?4:3},{})}
 tenis(h[0]-5+te*.9,h[1]+11.6-ab(te)*.2,.24+te*.09,R.MAG,3);tenis(h[0]+1+te*1.2,h[1]+16.4-ab(te)*.3,-.1+te*.09,R.ROS,4);
 L.an=P(.4,-43);L.junta([R.OJO,R.BLA,CEN]);(E.ra||[]).forEach(function(z){L.ln(z,CEN,2,{fx:1})})}
reg("nido",72,62,36,57,{idle:4,hit:2},{idle:6,hit:10},function(L,st,f,n){
 if(st==="idle")nido(L,[{sx:1,sy:1,te:-1.4,mi:-.8,ci:[3]},{sx:1.04,sy:.95,a:.03,te:0,mi:.2,my:.8,ci:[4],cz:2,pu:-1},{sx:1,sy:1.04,te:1.6,mi:1,my:-.6,ci:[],og:1},{sx:.98,sy:1.01,a:-.03,te:.2,mi:.4,ci:[0,1,5],cz:1,pu:1}][f]);
 else nido(L,[{x:-1,sx:1.12,sy:.84,a:-.12,te:5,x_:1,cz:1,pu:-3,ra:[[20,-14,24,-17,23,-20],[-6,-31,-9,-34]]},{x:0,sx:.95,sy:1.07,a:.06,te:-3,x_:1,cz:2,pu:-1}][f])},{});

/* ═════════ PIÑATÍN ═════════ burrito que se escapó de su propia fiesta: corre viendo para atrás y va regando los dulces */
var PAP=[R.ROS,R.AMA,R.CIA,R.NAR,R.VER];
/* papel de china en capas: cada renglón cuelga en picos sobre el de abajo */
function papel(Q,al,fa,so){var b=0,z=0;function v(x,y){var q=Q.iv(x,y);z=q[1]+45+fa-(md(q[0]+40,4)<2?0:1);b=fl(z/al);z-=b*al}return{R:function(x,y){v(x,y);return PAP[md(b,5)]},t:function(x,y){v(x,y);return(z>al-1.05?2:z<1.05?4:3)-(so&&so(x,y)?1:0)}}}
function dulce(L,x,y,Ra,v){x=rd(x);y=rd(y);if(v)L.poly([x-1.6,y-4,x+1.6,y-4,x,y-1.4,x+1.6,y+4,x-1.6,y+4,x,y+1.4],Ra,4,{});else L.poly([x-4,y-1.6,x-1.4,y,x-4,y+1.8,x+4.4,y+1.8,x+1.8,y,x+4.4,y-1.6],Ra,4,{});L.ell(x+.2,y+.2,2.3,2.2,Ra,function(X,Y){return X<x&&Y<y?5:3},{})}
function pinatin(L,E){var x0=E.x||0,y0=E.y||0,B=art(x0,-12.4+y0,E.a||0),P=E.p,q,g,p;
 (E.du||[]).forEach(function(z){dulce(L,z[0],z[1],PAP[z[2]],z[3])});
 /* cola de tiras */
 var c=E.co||[0,0,0];q=B(-11,-3);[[-7,2,R.CIA],[-8.4,-1.4,R.AMA],[-7,-4.4,R.ROS]].forEach(function(z,i){L.tubo([q[0],q[1],1.2,q[0]-4+c[0]*.4,q[1]-1+z[1]*.4+c[0]*.5,1.2,q[0]+z[0]+c[1]*.4,q[1]+z[1]+c[2]+i*.4,1.1],z[2],luzT(.1),{})});
 function pierna(hx,hy,X,al,t){var h=B(hx,hy),Y=-2.6-al,Z=art(X,Y,0);p=papel(Z,3,t?1:0,t?null:function(){return 1});X+=x0;L.tubo([h[0],h[1],3,(h[0]+X)/2,(h[1]+Y)/2,2.8,X,Y-.6,2.7],p.R,p.t,{});L.poly([X-2.9,Y-.2,X+2.8,Y-.2,X+3.4,Y+2.6,X-3.2,Y+2.6],R.MOR,t?function(x,y){return x<X?3:2}:1,{})}
 pierna(-6,3,P[0][0],P[0][1],0);pierna(9,3,P[2][0],P[2][1],0);
 /* panza de papel */
 p=papel(B,3,0,function(x,y){return B.iv(x,y)[1]>3.4});g=L.cur(B.po([-12.4,3,-13,-3,-9,-6.4,-1,-5.6,7,-6.4,12,-4,12,3,7,5.6,-7,5.6]),p.R,p.t,{});
 /* grieta por donde se le sale la fiesta */
 L.poly(B.po([-5,1,-2,-.6,-.4,1.2,2.4,.2,3.4,3,.6,4.8,-3.4,4.6]),R.BOC,1,{en:g});q=B(-2,2.6);L.rec(rd(q[0]),rd(q[1]),2,2,R.AMA,4,{en:g});q=B(1.2,2);L.rec(rd(q[0]),rd(q[1]),2,2,R.CIA,4,{en:g});
 /* mecate cortado en el lomo */
 q=B(-1,-5.6);var m=E.me||[0,0];L.tubo([q[0],q[1]+.6,1.3,q[0]-1.6+m[0]*.3,q[1]-4,1.2,q[0]-5+m[0],q[1]-6.6+m[1],1.1],R.CRE,function(x,y,A){return md(A.s,3)<1?1:A.w<0?4:3},{});
 pierna(-8.4,3,P[1][0],P[1][1],1);pierna(6.6,3,P[3][0],P[3][1],1);
 /* cuello y cabeza */
 var h=B(11.6+(E.hx||0),-10+(E.hy||0)),A=art(h[0],h[1],(E.a||0)*.5+(E.ha||0)),o=E.or||[0,0],oj=E.oj||{},i;
 function oreja(x,y,d,t){var u=A(x,y),v=A(x-3.4+d,y-8.4+ab(d)*.35);L.tubo([u[0],u[1]+1,1.7,(u[0]+v[0])/2-.4+d*.1,(u[1]+v[1])/2,2.5,v[0],v[1],.9],t?R.ROS:R.MAG,t?luzT(0):2,{});if(t)L.tubo([u[0]+.6,u[1]-.6,.6,(u[0]+v[0])/2+.4,(u[1]+v[1])/2+.4,1.1,v[0]+.3,v[1]+2,.4],R.AMA,3,{li:-1})}
 oreja(2.6,-4.6,o[1],0);q=B(8,-1);
 p=papel(A,3,2,null);L.tubo([q[0],q[1],5,(q[0]+h[0])/2-.6,(q[1]+h[1])/2,4.6,h[0]-1,h[1],4.6],p.R,p.t,{g:420});
 L.cur(A.po([-5.4,-1,-4,-5,1.6,-5.8,6,-3.6,10.4,-2,11.6,1.6,9.6,4.6,3,5,-4,4.4]),p.R,p.t,{g:420});
 /* crin de flecos */
 for(i=0;i<3;i++){q=A(-4.4-i*1.3,-3.6+i*3.4);L.poly([q[0]+1.6,q[1]-1.8,q[0]-3.4+(o[0]||0)*.3,q[1]-1.4+(E.cr||0),q[0]+.4,q[1]+2.4],[R.AMA,R.CIA,R.NAR][i],function(x,y){return y<q[1]?4:3},{})}
 oreja(-1.8,-4.4,o[0],1);
 /* hocico */
 q=A(8.4,1.4);L.ell(q[0],q[1],4.2,3.7,R.CRE,function(x,y){return y<q[1]-1&&x<q[0]+1.6?4:3},{});L.pts([q[0]+1,q[1]-1.8,q[0]+3,q[1]-1.4],R.CRE,0,{});
 var bo=E.bo||0,b=A(7.6,3);if(bo>.2){L.ell(b[0],b[1]+bo,3.2,.8+bo*1.8,R.BOC,1,{li:0});L.rec(rd(b[0]-2),rd(b[1]-.6),4,2,R.DIE,2,{})}else L.ln([b[0]-2.4,b[1]+.4,b[0]-.6,b[1]-.4,b[0]+1,b[1]+.4,b[0]+3,b[1]-.4],R.CRE,0,{});
 q=A(4.6,-3);if(E.x_){nock(L,q[0]+1.8,q[1]-.2,1.8,-1);nock(L,q[0]-3.8,q[1]+.4,2.4,1)}else{ojop(L,q[0]-.6,q[1]-3.4,4,6,{mx:-.6,my:oj.my||0});ojop(L,q[0]-7,q[1]-3.4,6,7,{mx:-1.6,my:oj.my||0,ph:3})}
 L.an=A(0,-5.6);gotas(L,E.su,R.CIA)}
reg("pinatin",80,54,40,50,{run:8,hit:2},{run:14,hit:10},function(L,st,f,n){var u=f/n,E,c=cos(u*TAU),s=sin(u*TAU);
 if(st==="run"){var tr=function(r,o){var q=md(u+o,1);return[r-cos(q*TAU)*5.2,mx(0,sin(q*TAU))*4.4]},de=function(r,o){var q=md(u+o,1);return[r+cos(q*TAU)*5.2,mx(0,-sin(q*TAU))*4.6]},D=[];
  [0,1,2].forEach(function(i){var t=md(u+i/3,1);D.push([-6-t*27,mn(fl(t*4)%2?-5:-3,-9-sin(t*PI*.9)*8+t*7),[1,2,0][i],fl(t*4)%2])});
  E={y:-1-ab(c)*2.6,a:-s*.17,p:[tr(-6,.1),tr(-8,0),de(8,.13),de(6,0)],co:[sigue(u,.15,2.4),sigue(u,.25,2),sigue(u,.32,3.4)],me:[sigue(u,.2,1.8)-1,sigue(u,.3,2)],hy:s*1.5,ha:s*.1,or:[-2+sigue(u,.18,2.6),-1.4+sigue(u,.26,2.6)],cr:sigue(u,.3,1.2),oj:{my:.4*s},bo:f%4<2?.3:.55,du:D,su:f%4<2?[[2,-34-f%2,1]]:[]}}
 else E=[{x:-2,y:-3,a:-.26,p:[[-9,4],[-6,2],[10,7],[8,8]],co:[2,3,-4],me:[4,-1],hx:-2,hy:-2,ha:-.34,or:[4,4],bo:1,x_:1,du:[[-17,-24,1,1],[-26,-13,2,0],[17,-6,0,1],[24,-16,3,0]]},{x:-1,y:-.6,a:-.1,p:[[-8,0],[-6,0],[8,2],[7,1]],co:[1,1,-1],me:[2,1],hx:-1,hy:-.6,ha:-.12,or:[2,2],bo:.6,x_:1,du:[[-22,-8,1,0],[-31,-3,2,1],[22,-3,0,0]]}][f];
 pinatin(L,E)},{cy:24});

/* ═════════ GLOBO ═════════ estrella metálica de cumpleaños: se cree muy viva porque nadie la agarra; su listón es su látigo */
var FOI=["#06203c","#0b5676","#14a0b8","#40dfe0","#b6fff2","#ffffff"];
function globo(L,E){var x0=E.x||0,y0=-26+(E.y||0),k=E.k||1,inf=E.inf||0,Q=art(x0,y0,E.a||0,k*(E.sx||1),k*(E.sy||1)),ti=E.ti||[],q,g,i;
 function est(e){var P=[],i,j;for(i=0;i<5;i++){var an=-90+i*72,ro=mz(16,15.4,cl(inf,0,1))*e,ri=mz(8.8,15,inf)*e,z=ti[i]||[0,0],an2=mz(10,17,cl(inf,0,1));[[-an2,.9],[0,1],[an2,.9]].forEach(function(w){var t=(an+w[0])*RD;P.push(cos(t)*ro*w[1]+z[0],sin(t)*ro*w[1]+z[1])});j=(an+36)*RD;P.push(cos(j)*ri,sin(j)*ri)}return Q.po(P)}
 var K=Q(0,mz(9.4,15,inf)),M=Q(cos(-18*RD)*13.4+(ti[1]||[0,0])[0],sin(-18*RD)*13.4+(ti[1]||[0,0])[1]),w=E.w||[0,0,0,0,0,0],l=E.l||[0,0];
 /* listón: del nudo a la mano, y de la mano al chicotazo */
 L.tubo([K[0],K[1],.9,K[0]-3+l[0],K[1]+5,.9,K[0]+2+l[1],K[1]+9,.9,K[0]+9+l[0],K[1]+6,.9,M[0]-1,M[1]+4,.9,M[0],M[1],.9],R.ROS,luzT(.1),{});
 L.tubo([M[0],M[1],1,M[0]+4+w[0],M[1]-5+w[1],1,M[0]+9+w[2],M[1]-5+w[3],.9,M[0]+13+w[4],M[1]+w[5],.7],R.ROS,luzT(.1),{});
 L.poly([K[0]-2.6,K[1]+2.6,K[0]-1,K[1]-1.6,K[0]+1,K[1]-1.6,K[0]+2.6,K[1]+2.6],FOI,2,{});
 /* costura plana de afuera y cuerpo inflado con reflejos de cromo */
 L.cur(est(1),FOI,2,{g:430});var pin=est(.87),de=MB.enP(sp(pin,2,1,6));
 g=L.cur(pin,FOI,function(x,y){var q=Q.iv(x,y),v=-.55*q[0]/14-.72*q[1]/14;return v>.62?4:v>-.44?3:v>-.56&&inf<.5?1:2},{li:-1});
 L.f(function(x,y){return de(x,y)&&!de(x+2,y+1.6)},[x0-22*k,y0-22*k,x0+22*k,y0+22*k],R.ROS,function(x,y){return y>y0+4?4:3},{en:g});
 [[-3.4,-9.4,1.6,3,.3],[-10.4,-3.4,2.4,1.3,-.2],[-6.6,8.6,1.2,2.2,.5]].forEach(function(z){q=Q(z[0],z[1]);var T=art(q[0],q[1],z[4]+(E.a||0));L.f(function(x,y){var p=T.iv(x,y);return p[0]*p[0]/z[2]/z[2]+p[1]*p[1]/z[3]/z[3]<=1},[q[0]-5,q[1]-5,q[0]+5,q[1]+5],FOI,5,{en:g})});
 /* arrugas en los rincones de la estrella */
 if(inf<.7)for(i=0;i<5;i++){var t=(-54+i*72)*RD,u=Q(cos(t)*7.4,sin(t)*7.4),v=Q(cos(t)*4.8,sin(t)*4.8);if(i!==0)L.ln([u[0],u[1],v[0],v[1]],FOI,1,{en:g})}
 /* mano: el pico enrolla el listón */
 L.ell(M[0],M[1],2,2.2,R.ROS,function(x,y){return x<M[0]?4:3},{});
 /* cara pícara */
 var o=E.oj||{},c=Q(-.4,-.8);if(E.x_){nock(L,c[0]-3.6,c[1]-.6,2.4,1);nock(L,c[0]+3.8,c[1]-.6,2.4,-1)}else{var ow=E.og||6;ojo(L,c[0]-ow-.6,c[1]-4,ow,ow+1,{mx:o.mx==null?1:o.mx,my:o.my||0,en:o.en==null?3:o.en,pa:FOI,pt:4,pw:o.pw||2,ph:o.ph||3,ce:o.ce});ojo(L,c[0]+.6,c[1]-4.4-(o.ce2||0),ow-(E.og?0:1),ow+1,{mx:o.mx==null?.6:o.mx,my:o.my||0,en:o.e2||0,iz:1,pa:FOI,pt:4,pw:o.pw||2,ph:o.ph||3,ce:o.ce})}
 var bo=E.bo||0,m=Q(.8,mz(5.4,7,cl(inf,0,1)));if(E.so){L.ell(m[0],m[1],2.4,2.1,FOI,4,{li:1});L.ell(m[0]+.2,m[1],1.1,1,R.BOC,1,{li:0})}
 else if(bo>.2){var gb=L.ell(m[0],m[1],3.2+bo,1+bo*2,R.BOC,function(x,y){return y>m[1]+bo?2:1},{li:0});L.rec(rd(m[0]-2),rd(m[1]-bo*2-.4),4,2,R.DIE,2,{en:gb})}
 else{/* sonrisa de lado, de diente a diente */L.poly(Q.po([-5,3.4,-1.4,4.8,2.4,4.2,6,1,5.8,4,3,7,-1.4,7.4,-4,6]),R.BOC,1,{li:0});L.poly(Q.po([-3.6,4.4,-1.2,5.4,2.6,4.8,5.2,2.6,4.8,4.4,2.6,6.2,-1.2,6.4,-3,5.8]),R.DIE,2,{li:-1})}
 if(E.ch)[-8,8.4].forEach(function(X){q=Q(X,4.6);L.ell(q[0],q[1],2.2,1.5,R.ROS,4,{en:g})});
 L.an=Q(0,-15);if(E.cq)estre(L,M[0]+13+w[4],M[1]+w[5],3);nubes(L,E.hu,R.BLA);(E.ra||[]).forEach(function(z){L.ln(z,R.BLA,4,{fx:1})})}
reg("globo",80,64,34,60,{run:8,tele:5,hit:2},{run:10,tele:10,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={y:-1.6*s-1,a:.07*sin(u*TAU-.8),sy:1+.03*s,ti:[[sigue(u,.3,1),0],[0,sigue(u,.1,2.2)-1],[sigue(u,.35,1),0],[sigue(u,.4,1),0],[0,sigue(u,.55,1.8)]],l:[sigue(u,.3,1.8),sigue(u,.45,2.4)],w:[sigue(u,.2,1.4),sigue(u,.25,1.6),sigue(u,.35,1.6),sigue(u,.4,3),sigue(u,.5,1.6),sigue(u,.55,4.4)],cq:f===6};
 else if(st==="tele")E=[{y:-.6,k:.96,inf:.02,ti:[[0,1],[-1,2],[0,0],[0,0],[1,2]],oj:{en:1},bo:.3,w:[0,1,-1,3,-2,4]},{y:-1.4,k:1.02,inf:.34,bo:.5,oj:{en:0,pw:2,ph:2},w:[0,2,-1,4,-2,6],ch:1},{y:-3.4,k:1.1,inf:.66,bo:.2,oj:{en:0,pw:2,ph:2,mx:0},og:7,so:1,w:[0,3,-1,6,-3,9],ch:1},{x:-1,y:-5.4,k:1.18,inf:.9,oj:{en:0,pw:2,ph:2,mx:0},og:8,so:1,w:[1,4,0,8,-2,11],ch:1,ra:[[-23,-34,-27,-37],[-24,-24,-28,-24],[21,-42,25,-45]]},{x:1,y:-5.8,k:1.23,inf:.98,oj:{en:0,pw:2,ph:2,mx:0,my:1},og:8,so:1,w:[1,3,1,7,0,11],ch:1,ra:[[-22,-40,-25,-44],[-24,-18,-28,-15],[23,-38,27,-40]]}][f];
 else E=[{x:-3,y:-2,a:-.4,sx:1.1,sy:.84,ti:[[4,3],[-3,-3],[-2,1],[3,0],[4,-3]],x_:1,bo:.9,w:[-2,3,-3,8,-5,10],l:[4,-3],hu:[[8,-10,2],[13,-7,1.6],[17,-9,1]]},{x:-1,y:0,a:-.16,sx:.96,sy:.96,ti:[[1,2],[-1,2],[0,0],[0,0],[1,2]],x_:1,bo:.5,w:[0,2,-1,4,-3,5],l:[-2,2]}][f];
 globo(L,E)},{ti:1.1,vuela:1});

/* ═════════ CARTA ═════════ el Sol se salió de la lotería: presumido, bigotón, con su abanico y la mano llena de frijoles */
var FRI=["#1c0a14","#4a1820","#7e302c","#b5553e","#f0a080"];
/* perfil por tabla: [v,ancho,v,ancho,…] */
function tabla(T,v){for(var i=2;i<T.length;i+=2)if(v<=T[i])return mz(T[i-1],T[i+1],(v-T[i-2])/(T[i]-T[i-2]));return T[T.length-1]}
function frijol(L,x,y,a){var T=art(x,y,a||0);L.f(function(X,Y){var q=T.iv(X,Y);return q[0]*q[0]/7+q[1]*q[1]/3.4<=1},[x-4,y-4,x+4,y+4],FRI,function(X,Y){return Y<y-.2?3:2},{});L.pt(x-1,y-1,FRI,4,{on:1})}
function carta(L,E){var x0=E.x||0,a=E.a||0,be=E.be||0,H=29,Q=art(x0,-8+(E.y||0),a,E.sx,E.sy),q,g,i,cx=0,cy=0,gi=E.gi||0,bb=[x0-34,-54,x0+34,2],SX=0,SY=16.6;
 function C(x,y){return Q(x+be*y*y/H/H,-y)}
 function loc(x,y){var q=Q.iv(x,y);cy=-q[1];cx=q[0]-be*cy*cy/H/H}
 function den(x,y){loc(x,y);return cy>=0&&cy<=H&&ab(cx)<=11.4&&!(ab(cx)>10.4&&(cy<1||cy>H-1))}
 function brazo(i){var h=C(i?10.4:-10.4,14),z=E.m[i],X=h[0]+z[0],Y=h[1]+z[1];L.tubo([h[0],h[1],1.5,(h[0]+X)/2+(z[2]||0),(h[1]+Y)/2+(z[3]==null?1.8:z[3]),1.4,X,Y,1.4],R.ROJ,i?luzT(0):2,{});return[X,Y]}
 [[4.4,E.pf||[0,0],0],[-4.4,E.pn||[0,0],1]].forEach(function(z){var h=C(z[0],.8),X=x0+z[0]+z[1][0]*4.6,Y=-1.8-z[1][1]*4.4;pata(L,h[0],h[1],X,Y,8.4,1.5,1.4,R.ROJ,z[2]?luzT(0):1,1);L.ell(X+1,Y+.2,3.3,2,R.CAF,function(x,y){return z[2]?(y<Y?4:3):2},{})});
 /* canto de cartón y cara impresa: todo el dibujo se dobla con la carta */
 L.f(function(x,y){return den(x-1.3,y-.3)},bb,R.CRE,2,{g:450});
 function zona(x,y){loc(x,y);var b=ab(cx);if(b>9.7||cy<1.8||cy>H-1.7)return[R.CRE,cx<-10.4||cy>H-.8?5:cy<1?3:4];if(b>8.6||cy<2.9||cy>H-2.8)return[R.ROJ,3];if(cy<6)return cy>3.8&&cy<5&&b<6.2&&md(cx+20.6,3.8)<2.7?[R.CRE,1]:[R.CRE,4];if(cy<7)return[R.ROJ,3];
  var X=cx-SX,Y=cy-SY,d=Math.hypot(X,Y),t=md(Math.atan2(Y,X)/TAU*8+gi,1),v=-.5*X/6.9+.75*Y/6.9;if(d<6.9)return[R.AMA,v>.5?4:v>-.62?3:2];if(d<6.9+4.6*mx(0,(1-ab(2*t-1)-.2)/.8))return[E.ro?R.ROJ:R.NAR,3];return[R.AZU,cy>17?2:1]}
 g=L.f(den,bb,function(x,y){return zona(x,y)[0]},function(x,y){return zona(x,y)[1]},{g:450});
 /* cara del sol */
 var c=C(SX,SY+2.4),o=E.oj||{};if(E.x_){nock(L,c[0]-3,c[1],1.9,1);nock(L,c[0]+3.4,c[1],1.9,-1)}else{ojo(L,c[0]-4.6,c[1]-2.6,4,5,{pw:2,ph:3,mx:o.mx==null?.6:o.mx,my:o.my,en:o.en==null?2:o.en,pa:R.AMA,pt:3,ce:o.ce});ojo(L,c[0]+.4,c[1]-2.6,4,5,{pw:2,ph:3,mx:o.mx==null?.6:o.mx,my:o.my,en:o.e2==null?1:o.e2,iz:1,pa:R.AMA,pt:3,ce:o.ce})}
 c=C(SX,SY-2.6);var bo=E.bo||0;if(bo>.1)L.ell(c[0]+.4,c[1]+2.8+bo,1.6+bo,1+bo*1.4,R.BOC,2,{li:0});sello(L,c[0]+.4,c[1]-1,["#.........#","##..###..##",".####+####.","..##...##.."],{"#":[R.CAF,0],"+":[R.CAF,1]},a);
 /* mano del abanico: tres cartas chicas */
 var h=brazo(0),F=E.ab||[-.4,.42];for(i=-1;i<=1;i++){var K=art(h[0],h[1],F[0]+i*F[1]);var gc=L.poly(K.po([-3.2,-1,3.2,-1,3.2,-11,-3.2,-11]),R.CRE,4,{});L.poly(K.po([-1.8,-2.4,1.8,-2.4,1.8,-9.6,-1.8,-9.6]),[R.CIA,R.ROS,R.VER][i+1],3,{en:gc})}
 L.ell(h[0],h[1],2.4,2.3,R.AMA,function(x,y){return y<h[1]?4:3},{});
 /* mano de los frijoles */
 h=brazo(1);if(E.pu){frijol(L,h[0]-2,h[1]-3,.4);frijol(L,h[0]+2.4,h[1]-2.8,-.5)}L.ell(h[0],h[1],2.5,2.4,R.AMA,function(x,y){return x<h[0]+.6&&y<h[1]?4:3},{});
 (E.fr||[]).forEach(function(z){frijol(L,z[0],z[1],z[2])});L.an=C(0,H);(E.ra||[]).forEach(function(z){L.ln(z,R.AMA,4,{fx:1})})}
reg("carta",94,62,40,57,{run:8,tele:5,go:4,hit:2},{run:12,tele:10,go:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*1.8,a:.07*s+.03,be:-1.2+sigue(u*2,.2,2),pn:paso(u),pf:paso(u+.5),gi:u*2,ab:[-.5+.36*sin(u*TAU*2),.4],m:[[-5,-2+.8*sin(u*TAU*2)],[4+s*2.4,6-b*1.4]],oj:{my:0}};
 else if(st==="tele")E=[{a:-.04,be:-1.6,m:[[-4,4],[6,0]],ab:[-1.2,.2],oj:{en:1},gi:.2,pu:1},{x:-1,a:-.12,be:-3,m:[[-5,5],[5,-11,3,-2]],pu:1,ab:[-1.7,.1],oj:{my:-1},gi:.4,pf:[.5,.3]},{x:-2,a:-.2,be:-4.8,m:[[-5,5],[-2,-18,5,-1]],pu:1,ab:[-1.9,.08],gi:.6,pf:[1,.7]},{x:-2,a:-.22,be:-5.2,m:[[-5,5],[-4,-18.6,5,-1]],pu:1,ab:[-2,.08],ro:1,oj:{en:3,e2:2},gi:.9,pf:[1,.9],ra:[[-14,-46,-17,-49],[12,-45,15,-49]]},{x:-3,a:-.24,be:-5.4,m:[[-5,5],[-5,-18,5,-1]],pu:1,ab:[-2,.08],ro:1,oj:{en:3,e2:2},gi:1.4,pf:[1.1,.8],ra:[[-19,-44,-23,-46],[8,-48,9,-52]]}][f];
 else if(st==="go")E=[{x:3,a:.22,be:6,m:[[-5,2],[11,-1,0,-1]],ab:[-1.4,.3],pn:[-1,0],pf:[1,0],bo:.7,oj:{en:3,e2:2},gi:.2,fr:[[29,-32,.4],[35,-24,-.3],[29,-16,.8]]},{x:3,a:.27,be:3.6,m:[[-6,1],[9,6]],ab:[-1,.4],pn:[-1,0],pf:[1,0],bo:.4,gi:.5,fr:[[36,-37,1],[42,-22,.2],[36,-9,-.6]]},{x:1,a:.04,be:-3.4,m:[[-5,-1],[6,7]],ab:[-.7,.44],pn:[-.6,0],pf:[.5,0],gi:.8},{x:0,a:-.02,be:1.4,m:[[-5,-2],[5,6]],ab:[-.4,.4],pn:[-.2,0],pf:[.2,0],gi:1}][f];
 else E=[{x:-3,y:-1.6,a:-.26,be:-8,pn:[.4,.6],pf:[1,1],m:[[-6,-5],[7,-7]],ab:[-1,.7],x_:1,bo:.8,fr:[[18,-14,.6]]},{x:-1,y:0,a:-.1,be:3,pn:[0,0],pf:[.6,.3],m:[[-5,-1],[6,3]],ab:[-.6,.5],x_:1,bo:.4,fr:[[22,-4,1.4]]}][f];
 carta(L,E)},{cy:18.4});

/* ═════════ JARRITO ═════════ jarrito de barro lleno de jamaica hasta el tope: camina mareado con la mano en la cintura y tira con el popote */
var CLA=["#2c0d16","#6e2a20","#aa4b28","#dc7a38","#f8ac62","#ffe0b0"],JAM=["#2e0420","#6e0c38","#ae1848","#e53860","#ff8598","#ffdce0"];
function jarrito(L,E){var x0=E.x||0,H=21,Q=art(x0,-3.4+(E.y||0),E.a||0,E.sx,E.sy),uu=0,vv=0,q,g,i,sl=E.sl||0,TA=[0,5.6,.1,8,.25,10.4,.42,11.2,.58,10,.72,7.8,.8,7.4,.9,8.4,1,9.2];
 function den(x,y){var q=Q.iv(x,y);vv=-q[1]/H;if(vv<0||vv>1)return false;uu=q[0]/tabla(TA,vv);return ab(uu)<=1}
 [[4.6,E.pf||[0,0],0],[-4.6,E.pn||[0,0],1]].forEach(function(z){var h=Q(z[0],-2),X=x0+z[0]+z[1][0]*3.4,Y=-1.6-z[1][1]*3.6;L.tubo([h[0],h[1],2.2,X,Y,1.8],CLA,z[2]?2:1,{});L.ell(X+1,Y,3.6,1.9,CLA,function(x,y){return z[2]?(y<Y?4:3):2},{})});
 /* asa: el brazo en la cintura */
 L.tubo([].concat(Q(-7,-17.6),1.8,Q(-14,-17.4),1.8,Q(-15.6,-10.6),1.8,Q(-9.4,-6.4),1.7),CLA,luzT(0),{});
 /* rodaja de limón en la orilla */
 q=Q(-7.6,-H-2.2);L.ell(q[0],q[1],4.3,4.3,R.VER,2,{});L.ell(q[0],q[1],3.2,3.2,R.VER,function(x,y){return ab(x-q[0])<.6||ab(y-q[1])<.6?5:4},{li:-1});
 /* barro: vidriado que escurre del borde y puntitos blancos */
 g=L.f(den,[x0-26,-40,x0+26,4],function(x,y){den(x,y);return vv>.84+.06*sin(uu*8+1)?R.CAF:vv>.74&&vv<.785||vv>.1&&vv<.2&&md(uu*11+20,4.4)<2.1?R.CRE:CLA},function(x,y){den(x,y);var t=cil(uu);return vv>.84+.06*sin(uu*8+1)?(uu<-.5?4:uu<-.2?3:2):vv>.74&&vv<.785||vv>.1&&vv<.2&&md(uu*11+20,4.4)<2.1?t:vv<.1?t-1:t},{});
 L.poly(Q.po([-8.6,-12.6,-7.2,-13.6,-7.8,-8,-9.2,-8.6]),CLA,5,{en:g});
 /* boca del jarro con el agua ladeada */
 var c=Q(0,-H),T=art(c[0],c[1],(E.a||0)+sl*.5);function ov(rx,ry,dy){return function(x,y){var q=T.iv(x,y);return q[0]*q[0]/rx/rx+(q[1]-dy)*(q[1]-dy)/ry/ry<=1}}
 var gb=[c[0]-13,c[1]-7,c[0]+13,c[1]+7];L.f(ov(9.6,3.1,0),gb,CLA,function(x,y){return y<c[1]?2:4},{});T=art(c[0],c[1],(E.a||0)+sl);var gj=L.f(ov(8.1,2.2,-.2),gb,JAM,function(x,y){var q=T.iv(x,y);return q[1]<-1.2?2:q[0]<-2?4:3},{});
 q=T(-2.6,-1.6);L.poly([q[0]-2,q[1]-1.6,q[0]+1.6,q[1]-2,q[0]+2.2,q[1]+1.2,q[0]-1.6,q[1]+1.6],R.CIA,function(x,y){return x<q[0]?5:4},{});
 if(E.ol){q=T(E.ol*7.4,-1);L.cur([q[0]-3.4,q[1]+1.4,q[0]-1.4+E.ol,q[1]-3.2,q[0]+1.6+E.ol*2,q[1]-4.6,q[0]+2+E.ol*1.6,q[1]-1,q[0]+3,q[1]+1.4],JAM,function(x,y){return y<q[1]-2?4:3},{})}
 /* popote de codo: su cañón */
 var e=Q((E.el||[4.6,-29])[0],(E.el||[4.6,-29])[1]),p=Q((E.po||[11,-32.4])[0],(E.po||[11,-32.4])[1]),r=E.pr||[1.7,1.7,1.7],b=Q(2.4,-H),TP=tubT([b[0],b[1],r[0],e[0],e[1],r[1],p[0],p[1],r[2]]);
 var gp=L.f(TP.te,TP.bb,R.BLA,function(x,y,A){return A.w<.3?4:3},{});L.f(TP.te,TP.bb,R.ROJ,function(x,y,A){return md(A.s+(E.ra||0),4)<2?(A.w<0?3:2):null},{en:gp});
 if(E.go_){L.ell(p[0]+1.4,p[1],E.go_,E.go_,JAM,function(x,y){return x<p[0]+1.4&&y<p[1]?5:3},{})}
 /* cara de mareado */
 var o=E.oj||{};c=Q(1.4,-11.6);if(E.x_){nock(L,c[0]-4.2,c[1],2.5,1);nock(L,c[0]+4.4,c[1],2.4,-1)}else{var p1=o.pa==null?2:o.pa,p2=o.p2==null?3:o.p2,z1=ojo(L,c[0]-7.4,c[1]-3.6,6,7,{pw:3,ph:3,mx:o.mx||0,my:o.my==null?1:o.my});if(p1)parpado(L,z1,c[0]-7.4,c[1]-3.6,6,p1,CLA,4);z1=ojo(L,c[0]+.6,c[1]-3.6,5,7,{pw:3,ph:3,mx:o.mx||0,my:o.my==null?1:o.my});if(p2)parpado(L,z1,c[0]+.6,c[1]-3.6,5,p2,CLA,3)}
 [[-8,1],[7.4,1]].forEach(function(z){L.rec(rd(c[0]+z[0]),rd(c[1]+4.4),2,1,JAM,4,{en:g})});
 var m=Q(1.4,-5.4),bo=E.bo||0;if(E.so){L.ell(m[0]+1,m[1],2,1.8,CLA,4,{li:0});L.rec(rd(m[0]+.4),rd(m[1]-.6),2,2,R.BOC,1,{})}else if(bo>.2)L.ell(m[0],m[1],2.4+bo,1+bo*1.6,R.BOC,function(x,y){return y>m[1]?2:1},{li:0});else L.ln([m[0]-3.4,m[1]-.4,m[0]-1.6,m[1]+.8,m[0]+.4,m[1]-.2,m[0]+2,m[1]+.8,m[0]+4,m[1]-.8],CLA,0,{en:g});
 L.an=Q(0,-H-3);if(E.ch){L.tubo([p[0]+2,p[1],1,p[0]+9,p[1]-1,1.6,p[0]+17,p[1],2.6,p[0]+23,p[1]+1.6,1.4],JAM,function(x,y,A){return A.w<-.1?4:3},{fx:1});gotas(L,[[p[0]+27,p[1]+3,1.4],[p[0]+18,p[1]-5,1.2],[p[0]+12,p[1]+4,1.2],[p[0]+25,p[1]-3,.8]],JAM)}gotas(L,E.go,JAM)}
reg("jarrito",80,60,35,56,{run:8,tele:5,go:4,hit:2},{run:11,tele:10,go:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run"){var q=sigue(u,.14,1);E={a:.17*s,y:-b*1.4,sy:1.02-.04*b,pn:paso(u+.25),pf:paso(u+.75),sl:-.2*sigue(u,.2,1),ol:f===3||f===2?.9:f===6||f===7?-.9:0,el:[4.6+q*.8,-29],po:[11+q*1.8,-32+ab(q)*.8],oj:{mx:1.2*sin(u*TAU+2.4),my:1.2*cos(u*TAU+2.4),pa:2,p2:f===4?4:3},go:f===2?[[13,-31,1.4]]:f===3?[[17,-30,1.3],[13,-34,.9]]:f===4?[[21,-24,1.2],[18,-31,.8]]:f===6?[[-15,-31,1.4]]:f===7?[[-19,-30,1.3],[-14,-34,.9]]:f===0?[[-23,-23,1.2],[-20,-31,.8]]:[]}}
 else if(st==="tele")E=[{a:-.05,sy:1.03,sx:.98,el:[6,-27.6],po:[13,-28.6],oj:{pa:0,p2:0,mx:1,my:0},so:1},{x:-1,a:-.1,sy:1.06,sx:.96,el:[8,-26],po:[16,-25],pr:[2.4,1.7,1.7],oj:{pa:0,p2:0,mx:1,my:-1},so:1},{x:-1,a:-.12,sy:.96,sx:1.05,el:[8.6,-25.4],po:[17,-24],pr:[1.8,2.8,1.7],oj:{pa:2,p2:2,mx:1,my:0},so:1,pf:[.3,0]},{x:-1,a:-.13,sy:.9,sx:1.09,el:[8.6,-25.4],po:[17,-24],pr:[1.8,2,2.6],go_:2.6,oj:{pa:3,p2:3,mx:1,my:1},so:1,pf:[.3,0]},{x:-2,a:-.13,sy:.88,sx:1.11,el:[8.6,-25],po:[17,-23.6],pr:[1.8,2.4,2.7],go_:3.4,oj:{pa:3,p2:3,mx:1,my:1},so:1,pf:[.4,0]}][f];
 else if(st==="go")E=[{x:0,a:-.08,sy:.9,sx:1.08,el:[8.6,-25.4],po:[15.6,-24],pr:[1.8,1.7,1.9],oj:{ce:.6,pa:0,p2:0,mx:1},so:1,ol:-.6,pf:[.3,0],pn:[0,0],ch:1},{x:-3,a:-.3,sy:1.02,el:[7,-28],po:[14,-30],oj:{ce:.6,pa:0,p2:0},bo:.6,ol:-1,pf:[1,.7],pn:[.1,0],go:[[24,-31,1.4],[33,-27,1.6],[40,-21,1.3],[-20,-28,1.3],[41,-31,.8]]},{x:-1,a:.08,sy:.94,sx:1.04,el:[5.4,-29],po:[11,-33],sl:-.2,oj:{mx:-1},pf:[.4,0],pn:[0,0],go:[[17,-27,1.2],[24,-14,.9]]},{a:-.02,el:[4.6,-29],po:[11,-32],oj:{mx:0}}][f];
 else E=[{x:-3,y:-1.4,a:-.4,sy:.94,sx:1.05,sl:.4,ol:-1.1,pn:[.4,.4],pf:[1.4,1],el:[7,-28],po:[14,-28],x_:1,bo:.9,go:[[-22,-32,1.7],[-28,-26,1.4],[-17,-37,1.2],[-30,-19,.9]]},{x:-1,a:-.16,sl:-.2,pn:[0,0],pf:[.6,.3],el:[3,-29],po:[7,-34],x_:1,bo:.5,go:[[-26,-14,1.3],[-31,-8,.9]]}][f];
 jarrito(L,E)},{cy:13.6});

/* ═════════ FANTASMÍN ═════════ el que salió movido en la foto: puro susto con las manos en los cachetes… hasta que sonríe */
var FAN=["#1c0b3c","#45208a","#6f3cc8","#9d6cf0","#cfadff","#f6ecff"];
/* interferencia: recorre renglones completos del dibujo, cara y todo */
function corre(L,y,h,dx){var w=L.w,j,i,Y=rd(y)+L.oy;dx=rd(dx);if(dx)for(j=mx(0,Y);j<mn(L.h,Y+h);j++)["r","t","l","k"].forEach(function(n){var F=Array.prototype.slice.call(L[n],j*w,j*w+w);for(i=0;i<w;i++){var v=F[i-dx];L[n][j*w+i]=v===undefined?(n==="r"?undefined:0):v}})}
function fantasmin(L,E){var x0=E.x||0,y0=-5+(E.y||0),H=31*(E.sy||1),W=E.sx||1,fa=E.fa||0,va=E.va==null?-4:E.va,uu=0,vv=0,g,q,i,bb=[x0-34,y0-H-2,x0+28,y0+1];
 function ej(v){var k=1-v;return x0+va*k*k+1.8*sin(v*5.2-fa)*k}
 function den(x,y){vv=(y0-y)/H;if(vv<0||vv>1)return false;var w=(vv>.56?10.6*Math.sqrt(1-Math.pow((vv-.56)/.44,2)):10.6+(.56-vv)*2.4)*W;uu=(x-ej(vv))/w;return ab(uu)<=1&&vv*H>4+3.2*sin(uu*6.4+fa)}
 /* copias movidas que se quedan atrás */
 var ec=E.ec==null?1:E.ec;if(ec){L.f(function(x,y){return den(x+9*ec,y)},bb,FAN,1,{fx:1,li:-1});L.f(function(x,y){return den(x+4.6*ec,y)},bb,FAN,2,{fx:1,li:-1})}
 g=L.f(den,bb,FAN,function(x,y){den(x,y);var t=uu<-.46?4:uu<.44?3:2;if(vv>.82)t=uu<.1?5:4;if(vv<.36)t--;if(vv<.17)t--;if(md(fl(y)+(E.li||0),4)===0)t--;return mx(1,t)},{});
 /* orillas corridas: azul de un lado, rosa del otro */
 L.f(function(x,y){return den(x,y)&&!den(x-1.4,y)},bb,R.CIA,4,{en:g});L.f(function(x,y){return den(x,y)&&!den(x+1.4,y)},bb,R.ROS,3,{en:g});
 var c=[ej(.66)+1.4*W,y0-H*.66],ri=E.ri||0,o=E.oj||{};
 if(E.x_){nock(L,c[0]-4.2,c[1],2.6,1);nock(L,c[0]+4.2,c[1],2.6,-1)}else if(ri>.4){ojo(L,c[0]-6.6,c[1]-3.4,6,7,{pw:3,ph:4,mx:.8,en:3,pa:FAN,pt:3});ojo(L,c[0]+.8,c[1]-3.4,6,7,{pw:3,ph:4,mx:.6,en:3,iz:1,pa:FAN,pt:3})}
 else{ojop(L,c[0]-5.8,c[1]-3.8,5,8,{mx:o.mx||0,my:o.my||0});ojop(L,c[0]+1.2,c[1]-3.8,5,8,{mx:o.mx||0,my:o.my||0});L.ln([c[0]-7,c[1]-4.6,c[0]-3,c[1]-7],FAN,0,{en:g});L.ln([c[0]+7,c[1]-4.6,c[0]+3.4,c[1]-7],FAN,0,{en:g})}
 /* de «o» de susto a sonrisa de lado a lado */
 var m=[ej(.4)+1.2*W,y0-H*.42],w=(4.4+ri*4)*W;if(ri>.1){var P=[-w,-1.6-ri*1.6,-w*.5,.2,0,.9,w*.5,.2,w,-1.6-ri*1.6,w*.84,1.4+ri,w*.4,2.6+ri*2.4,0,3.2+ri*2.6,-w*.4,2.6+ri*2.4,-w*.84,1.4+ri].map(function(v,i){return v+m[i%2]});var gm=L.poly(P,R.BOC,1,{li:0});L.poly(P.map(function(v,i){return m[i%2]+(v-m[i%2])*(i%2?.7:.86)+(i%2?.5:0)}),R.DIE,2,{en:gm});for(i=-1;i<=1;i++)L.ln([m[0]+i*w*.42,m[1]-1,m[0]+i*w*.42,m[1]+5+ri*2],R.BOC,1,{en:gm})}
 else L.ell(m[0],m[1],2.3+(E.bo||0),3+(E.bo||0)*1.4,R.BOC,function(x,y){return y>m[1]+1?2:1},{li:0});
 /* manitas de humo */
 (E.m||[]).forEach(function(z,i){var h=[ej(.44)+(i?9.6:-9.6)*W,y0-H*.4],v=[c[0]+z[0],c[1]+z[1]];L.tubo([h[0],h[1],2,(h[0]+v[0])/2+(i?1.6:-1.6),(h[1]+v[1])/2+1.4,1.8,v[0],v[1],1.6],FAN,luzT(.2),{});L.ell(v[0],v[1]-.6,2.3,2.6,FAN,function(x,y){return y<v[1]?5:4},{});if(E.ga)[-1.8,0,1.8].forEach(function(k){L.ln([v[0]+k,v[1]-2,v[0]+k*1.7,v[1]-5],FAN,4,{})})});
 L.an=[ej(1),y0-H];(E.ba||[]).forEach(function(b){corre(L,b[0]+(E.y||0),b[1],b[2])})}
reg("fantasmin",84,60,42,55,{run:8,tele:5,go:4,hit:2},{run:11,tele:11,go:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),M=[[-7.6,5.4],[8.4,5.4]];
 if(st==="run"){E={y:-1.8*s,fa:u*TAU,li:f,va:-5+sigue(u,.2,1.4),sy:1+.03*s,m:[[-7.8,5.6+.6*s],[8.4,5.6+.6*s]],oj:{mx:f%4<2?-1:1,my:.6},bo:.3*mx(0,s),ba:[[-36+f*4,3,f%2?3:-3],[-20+f*4,2,2]]};if(f===5){E.ri=1;E.ba=[[-31,4,5],[-21,3,-5],[-12,3,4]]}}
 else if(st==="tele")E=[{y:1,sy:.95,sx:1.05,fa:0,m:M,oj:{my:1},bo:.6,ba:[[-30,2,3]]},{y:0,fa:1.2,li:1,m:[[-9,8],[10,8]],ri:.3,oj:{mx:1},ba:[[-33,3,-4],[-22,2,4]]},{y:-1,sy:1.04,fa:2.4,li:2,m:[[-11,11],[12,11]],ri:.8,ba:[[-29,3,5],[-16,3,-5]]},{y:-2,sy:1.12,sx:.8,fa:3.6,li:3,ri:1,ec:1.4,ba:[[-39,4,8],[-33,3,-6],[-26,4,7],[-19,3,-8],[-13,4,6]]},{y:-2,sy:1.16,sx:.72,fa:4.8,li:1,ri:1,ec:1.6,ba:[[-40,3,-8],[-35,4,6],[-28,3,-7],[-22,4,8],[-15,3,-6],[-10,3,7]]}][f];
 else if(st==="go")E=[{x:3,y:-2,sy:1.14,sx:1.12,fa:1,va:-7,ri:1.25,m:[[-13,-9],[14,-9]],ga:1,ec:1.3,ba:[[-41,3,6],[-24,3,-6],[-12,3,6]]},{x:5,y:-1,sy:1.04,sx:1.16,fa:2,li:1,va:-8,ri:1.2,m:[[-14,-5],[15,-4]],ga:1,ba:[[-30,2,-4]]},{x:2,y:0,sy:.96,sx:1.05,fa:3,li:2,va:-2,ri:.5,m:[[-11,4],[12,5]],ba:[[-18,3,4]]},{x:0,y:.6,sy:.98,fa:4,li:3,va:-3,m:M,oj:{mx:1},ba:[[-34,2,-3]]}][f];
 else E=[{x:-3,y:-2,sy:.86,sx:1.16,fa:2,va:7,x_:1,bo:.8,m:[[-12,-4],[13,-6]],ba:[[-30,3,-7],[-22,3,6],[-13,4,-5]]},{x:-1,y:-1,sy:1.04,fa:4,li:2,va:2,x_:1,bo:.3,m:[[-10,2],[11,1]],ba:[[-26,3,4],[-14,2,-4]]}][f];
 fantasmin(L,E)},{ti:1.3,vuela:1});

/* ═════════ ANTENITA ═════════ tele de bulbos con patas y orejas de conejo; trae su bolita de papel aluminio y manda ondas para tapar a los demás */
var TVR=["#04161c","#0b3b44","#11656a","#22a098","#7fe8cf","#e9fff5"];
function antenita(L,E){var x0=E.x||0,Q=art(x0,-6+(E.y||0),E.a||0,E.sx,E.sy),q,g,s,i,o=E.or||[0,0,0,0],P=E.p||[[0,0],[0,0],[0,0],[0,0]];
 function pt(h,z,t){var u=Q(h,.2),X=x0+h*1.1+z[0]*3.4,Y=-1-z[1]*3.4;L.tubo([u[0],u[1],1.7,(u[0]+X)/2,(u[1]+Y)/2,1.6,X,Y-.6,1.2],R.CAF,t?luzT(0):1,{});L.rec(rd(X-1.6),rd(Y-1),3,2,ORO,t?2:1,{})}
 pt(-5.4,P[0],0);pt(10.6,P[2],0);
 /* orejas de conejo con papel aluminio */
 var b=Q(1,-18.4),t1=Q(-11.6,-30.4),t2=Q(12.6,-31);t1[0]+=o[0];t1[1]+=o[1];t2[0]+=o[2];t2[1]+=o[3];
 function vara(t,dx,dy){L.tubo([b[0],b[1],1.2,(b[0]+t[0])/2-dx*.4,(b[1]+t[1])/2-dy*.3,1,t[0],t[1],.8],R.MET,luzT(.2),{});L.ell(t[0],t[1]-.6,2.1,2.1,R.ROS,function(x,y){return x<t[0]+.2&&y<t[1]-.6?5:3},{})}
 vara(t2,o[2],o[3]);vara(t1,o[0],o[1]);q=[mz(b[0],t1[0],.6)-o[0]*.2,mz(b[1],t1[1],.6)];L.poly([q[0]-3,q[1]-1,q[0]-1,q[1]-3,q[0]+2,q[1]-2.4,q[0]+3,q[1]+.6,q[0]+.6,q[1]+2.8,q[0]-2.4,q[1]+2],R.MET,function(x,y){return x+y<q[0]+q[1]-1?5:x<q[0]+1?3:2},{});
 function onda(t,d,k){[4.4,7.4].forEach(function(r,j){if((k+j)%3===2)return;var A=[];for(var i=-2;i<=2;i++)A.push(t[0]+cos(d+i*.36)*r,t[1]-.6+sin(d+i*.36)*r);L.ln(A,R.CIA,j?3:4,{fx:1})})}
 if(E.on!=null){onda(t1,-2.5,E.on);onda(t2,-.64,E.on+1)}
 L.ell(b[0],b[1]+.4,4.4,2.8,R.GRI,function(x,y){return y<b[1]-.8?4:x<b[0]+1?3:2},{});
 /* mueble de madera */
 g=L.poly(Q.po([-13.4,-1.4,-13.4,-16.6,-12,-18,12,-18,13.4,-16.6,13.4,-1.4,12,0,-12,0]),R.CAF,function(x,y){var q=Q.iv(x,y);return q[1]<-16?4:q[1]>-1.8||q[0]>12?2:q[0]<-12?4:3},{});
 /* perillas y bocina */
 L.poly(Q.po([-11.6,-15,-6.4,-15,-6.4,-2.4,-11.6,-2.4]),R.CAF,1,{en:g});[-12.6,-8.6].forEach(function(y,i){q=Q(-8.9,y);L.ell(q[0],q[1],1.8,1.8,ORO,function(x,y){return x<q[0]&&y<q[1]?3:2},{li:0})});[-5.4,-3.6].forEach(function(y){var u=Q(-11,y),v=Q(-7,y);L.ln([u[0],u[1],v[0],v[1]],R.CAF,3,{en:g})});
 /* pantalla: su cara */
 s=L.cur(Q.po([-3.8,-14.8,3.8,-15.6,11,-14.8,11.6,-8.8,11,-2.8,3.8,-2,-3.8,-2.8,-4.6,-8.8]),TVR,function(x,y){var q=Q.iv(x,y),k=-q[1]-2+(E.es||0);return E.x_?(hh(fl(x/2),fl(y/2),E.x_)>.62?4:hh(fl(x/2),fl(y/2),E.x_)>.34?2:1):md(k,16)<2.4?4:q[0]<-1&&q[1]<-10?4:q[1]<-12.6?3:2},{li:0});
 var c=Q(3.7,-9.6),oj=E.oj||{};if(E.x_){nock(L,c[0]-3.6,c[1]+.2,2.4,1);nock(L,c[0]+4,c[1]+.2,2.4,-1)}else{ojo(L,c[0]-6.2,c[1]-3,5,6,{pw:2,ph:3,mx:oj.mx==null?1:oj.mx,my:oj.my||0,en:oj.en==null?2:oj.en,pa:TVR,pt:3,ce:oj.ce});ojo(L,c[0]+1.2,c[1]-3,5,6,{pw:2,ph:3,mx:oj.mx==null?1:oj.mx,my:oj.my||0,en:oj.en==null?2:oj.en,iz:1,pa:TVR,pt:3,ce:oj.ce})}
 q=Q(3.7,-4.6);if(E.bo)L.ell(q[0],q[1],2.6,1.4,TVR,0,{li:-1});else L.ln([q[0]-3.6,q[1]+.4,q[0]-1.6,q[1]+(E.sr||0)+.4,q[0]+2,q[1]+(E.sr||0)+.4,q[0]+4,q[1]-.6],TVR,5,{en:s});
 pt(-10.6,P[1],1);pt(5.4,P[3],1);L.an=Q(1,-20);(E.ra||[]).forEach(function(z){L.ln(z,CEN,2,{fx:1})})}
reg("antenita",76,60,36,56,{run:8,hit:2},{run:11,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*1.8,a:.06*s,sy:1.02-.04*b,p:[paso(u+.5),paso(u),paso(u),paso(u+.5)],or:[-1+sigue(u*2,.25,2),sigue(u*2,.3,1),-1+sigue(u*2,.35,2),sigue(u*2,.4,1)],on:f%3,es:f*2,oj:{ce:f===6?.8:0},sr:1};
 else E=[{x:-3,y:-2,a:-.3,p:[[0,1],[.6,.8],[1,1.2],[1.2,1]],or:[7,6,-6,5],x_:3,bo:1,ra:[[-18,-34,-22,-37],[18,-40,22,-43],[20,-31,25,-31]]},{x:-1,y:-.6,a:-.12,p:[[0,0],[0,0],[.6,.4],[.8,.3]],or:[-5,2,5,1],x_:7,bo:1}][f];
 antenita(L,E)},{cy:13.6});

/* ═════════ PALOMA ═════════ paloma de plaza con los audífonos a todo volumen y una papa robada: no te vio, pero ya te vio */
var PAL=["#12142c","#333a64","#5a659a","#8c9ccb","#c0cdee","#f2f7ff"],PIC=["#241626","#6a5560","#b8a098","#f0dccc"];
function paloma(L,E){var x0=E.x||0,a=E.a||0,B=art(x0,-21+(E.y||0),a,E.sx,E.sy),q,g,i,co=E.co||0;
 /* ala: hombro → muñeca → punta, con plumas largas en la orilla de atrás */
 function ala(W,t){var S=[t?0:3.4,t?-3.4:-4.6],w=[S[0]+W[0],S[1]+W[1]],T=[S[0]+W[2],S[1]+W[3]],d=[T[0]-w[0],T[1]-w[1]],k=W[4]||1,tr=[-7*k,(W[5]==null?1.6:W[5])*k],D=d[0]*d[0]+d[1]*d[1]||1;
  function m(p,r,j){return[p[0]+tr[0]*r+d[0]*j,p[1]+tr[1]*r+d[1]*j]}
  var P=[].concat(S,w,T,m(T,.46,-.06),m(T,.36,-.3),m(T,.92,-.22),m(T,.74,-.5),m(w,1.3,.36),m(w,1,.12),[S[0]+W[0]*.5+tr[0]*1.36,S[1]+W[1]*.5+tr[1]*1.36],[S[0]+tr[0]*1.2,S[1]+tr[1]*1.2+1.4]);
  var h=L.poly(B.po(P),PAL,function(x,y){var p=B.iv(x,y),j=((p[0]-w[0])*d[0]+(p[1]-w[1])*d[1])/D,r=((p[0]-w[0]*cl(j+1,0,1))*tr[0])/(tr[0]*tr[0]);var v=j>.62?1:j>.2?2:r>.78?1:r>.34?3:4;return t?v:mx(1,v-1)},{});
  if(t){var u=B(w[0],w[1]),n1=B.apply(null,m(T,.36,-.3)),n2=B.apply(null,m(T,.74,-.5));L.ln([mz(u[0],n1[0],.4),mz(u[1],n1[1],.4),n1[0],n1[1]],PAL,0,{en:h});L.ln([mz(u[0],n2[0],.4),mz(u[1],n2[1],.4),n2[0],n2[1]],PAL,0,{en:h})}}
 ala(E.w2||E.w,0);
 /* cola en abanico: llega tarde */
 var ct=art(B(-10,0)[0],B(-10,0)[1],a+co);[[-11,3.4,2],[-12.4,-1,3],[-11,-4.6,3]].forEach(function(z){L.poly(ct.po([1,-1.6,1,2,z[0]+1,z[1]+2.4,z[0]-.6,z[1]+.6,z[0],z[1]-1.6]),PAL,function(x,y){var p=ct.iv(x,y);return p[0]<-9.4?1:p[0]<-8?4:z[2]},{})});
 /* patas recogidas */
 [[-3,5],[0,5.6]].forEach(function(z,i){q=B(z[0],z[1]);var pa=E.pa||0;L.ln([q[0],q[1],q[0]-2+pa,q[1]+3],R.ROS,i?3:2,{g:2});L.ln([q[0]-3+pa,q[1]+4,q[0]+pa,q[1]+4],R.ROS,i?3:2,{})});
 /* cuerpo gordito */
 g=L.cur(B.po([-12.4,-.6,-8,-4.6,-1,-6.2,5,-5.6,9,-2.4,9.6,2.4,5.6,6,-1,6.6,-7,4.4,-12,1.8]),PAL,function(x,y){var p=B.iv(x,y);return p[1]<-3.4?4:p[1]<2?3:p[1]<4.6?2:1},{g:460});
 var h=B(11.6+(E.hx||0),-9.6+(E.hy||0)),A=art(h[0],h[1],a*.6+(E.ha||0));q=B(6,-2.4);
 var gn=L.tubo([q[0],q[1],5.6,(q[0]+h[0])/2+.4,(q[1]+h[1])/2+.4,4.8,h[0],h[1]+.6,4.6],PAL,luzT(-.1),{g:460});
 /* cuello tornasol */
 L.tubo([q[0]-3.4,q[1]-3,1.5,q[0]+1.4,q[1]-.4,1.7,q[0]+6,q[1]+.4,1.5],R.MOR,luzT(.1),{en:460});L.tubo([q[0]-2.4,q[1]-5.6,1.4,q[0]+2.4,q[1]-3.4,1.6,q[0]+7,q[1]-2.6,1.4],R.MEN,luzT(.1),{en:460});
 L.ell(h[0],h[1],5.4,5.1,PAL,bola(h[0],h[1],5.6,5.2,-.1,4),{g:460});
 /* pico claro y papa a la francesa atravesada: el pico asoma de los dos lados */
 if(E.bo)L.poly(A.po([4,3,10,3.6,8.4,3.8+E.bo*2.6,4,4.4+E.bo]),PIC,1,{});L.poly(A.po([3.4,-1.2,7,-1.2,12.6,2.2,11.6,3.8,4,3.8]),PIC,function(x,y){var p=A.iv(x,y);return p[1]<p[0]*.1+.6?3:p[1]<2.4?2:1},{});
 q=A(8.2,1.4);if(E.fr!==0){var T=art(q[0],q[1],E.fa==null?1.05:E.fa);L.poly(T.po([-5.4,-1.3,5.8,-1.3,5.8,1.3,-5.4,1.3]),R.AMA,function(x,y){var p=T.iv(x,y);return ab(p[0]-.2)>4.6?5:p[1]>.1?4:3},{})}
 /* audífonos y ojo pelón */
 L.tubo([].concat(A(-3.4,1),1.3,A(-5,-4),1.3,A(-1,-6.6),1.4,A(3.4,-5.4),1.2),R.ROS,luzT(.1),{});
 q=A(1.2,-1.2);var og=E.og||0;if(E.x_){L.ell(q[0]+.6,q[1],4.2,4,R.OJO,2,{});L.ln([q[0]-1.4,q[1]-2.4,q[0]+1.6,q[1],q[0]-1.4,q[1]+2.4],R.OJO,0,{g:2})}else{var w=7+og;ojo(L,q[0]-w/2+.6,q[1]-w/2,w,w,{pw:4,ph:4,mx:E.mx==null?1:E.mx,my:E.my||0,ir:E.ir||R.NAR})}
 q=A(-3.8,1.4);L.ell(q[0],q[1],2.9,3.1,R.ROS,function(x,y){return x<q[0]&&y<q[1]?4:3},{});L.ell(q[0],q[1],1.3,1.4,R.CIA,E.mu?5:3,{li:-1});
 ala(E.w,1);L.an=A(-1,-6.4);
 (E.pl||[]).forEach(function(z){var T=art(z[0],z[1],z[2]);L.poly(T.po([-3.4,0,-.6,-1.4,3,-.2,-.6,1.4]),PAL,4,{})});(E.ra||[]).forEach(function(z){L.ln(z,R.BLA,3,{fx:1})});
 (E.nt||[]).forEach(function(z){var x=rd(z[0]),y=rd(z[1]);L.pts([x,y,x+1,y,x,y+1,x+1,y+1,x+1,y-1,x+1,y-2,x+1,y-3,x+2,y-3,x+3,y-2],R.CIA,4,{fx:1})})}
/* aleteo real: arriba, abre, baja con las puntas dobladas, toca abajo, recoge y sube con la muñeca por delante */
var ALE=[[-1,-9,-7,-20],[3,-9.6,4,-22,1.05],[5.4,-6,10,-16,1.1],[5.6,-.6,10,-4,1.12,3],[4,5,5.4,14,1.1,1],[1,5,-4,13.4,1,-1],[1.6,-4,-6,3.4,.9,3],[.6,-8.4,-9,-9,.92,3]];
reg("paloma",84,68,40,60,{run:8,tele:5,go:6,hit:2},{run:16,tele:11,go:16,hit:10},function(L,st,f,n){var u=f/n,E;
 if(st==="run"){var Y=[1.4,.8,-.6,-2,-2.8,-2,-.4,1][f];E={y:Y,a:-.16+[.02,.05,.07,.04,0,-.04,-.05,-.02][f],w:ALE[f],hy:-Y*.8,hx:[0,.4,.8,.4,0,-.4,-.6,-.2][f],co:[.1,.2,.16,0,-.14,-.2,-.1,.02][f],pa:[-1,-.6,0,.6,.4,0,-.6,-1][f],mu:f%4<2,nt:f<4?[[-9-f,-39-f*2]]:[[-15-f*.5,-34-(f-4)*2]],my:f%4===3?1:0}}
 else if(st==="tele")E=[{y:-1,a:-.34,w:ALE[1],hy:1,co:.3,pa:1},{y:-3,a:-.5,w:ALE[3],hy:1.6,co:.5,pa:2,og:1},{y:-4,a:-.62,w:ALE[0],hy:2,hx:-1,co:.6,pa:2.4,og:1,ir:R.ROJ},{x:-1,y:-4.4,a:-.66,w:ALE[1],hy:2.4,hx:-1,co:.66,pa:2.6,og:2,ir:R.ROJ,mu:1,fa:1.25,ra:[[17,-46,21,-49],[24,-38,29,-39]]},{x:1,y:-4,a:-.64,w:ALE[0],hy:2,hx:-1,co:.6,pa:2,og:2,ir:R.ROJ,fa:.85,ra:[[21,-47,24,-51],[25,-33,30,-32]]}][f];
 else if(st==="go"){var k=f%2,r=[0,1,2,1,0,-1][f];E={x:2,y:4+k*.6,a:.74+k*.03,w:[-4,-6.4,-17+r*.6,-9.4+r,.86,2.4],w2:[-3,-7,-15-r*.6,-12-r,.86,2.4],hx:1.6,hy:1,ha:-.2,co:-.1+r*.05,pa:-3,fa:1.9+k*.2,og:1,ir:R.ROJ,mu:k,ra:[[-22-f%3*4,-46+f%3*2,-14-f%3*4,-39+f%3*2],[-10-f%2*4,-53+f%2*3,-4-f%2*4,-47+f%2*3],[-28+f%3*3,-32,-22+f%3*3,-27]]}}
 else E=[{x:-3,y:-3,a:-.8,w:[5,-6,12,-14],w2:[-3,-8,-13,-14],hx:-1,hy:1,co:.8,pa:3,x_:1,bo:1,fr:0,pl:[[-19,-34,.6],[19,-17,-.4],[-13,-10,1.2]]},{x:-1,y:0,a:-.4,w:[4,4,5,13],w2:[4,-6,9,-15],co:.4,pa:1,x_:1,bo:.6,fr:0,pl:[[-24,-26,1],[22,-9,.2],[-16,-4,.4]]}][f];
 paloma(L,E)},{ti:2.2,vuela:1});

/* ═════════ TINACO ═════════ tinaco negro de azotea, gruñón: la tapa es la quijada de arriba; se baja de sus tabiques y rueda acostado */
var TIN=["#0a0a18","#20223a","#383c60","#5a618e","#98a1ca","#dbe2f6"],LAD=["#2a0a14","#7a2822","#b8482e","#e4703e","#ffb088"];
/* de pie: tanque de costillas sobre tabiques, ojos en la tapa */
function tinaco(L,E){var x0=E.x||0,H=25,Q=art(x0,-6+(E.y||0),E.a||0,E.sx,E.sy),uu=0,vv=0,q,g,i,ab_=E.ab||0,la=E.la||[0,0,0,0];
 /* tabiques encimados: brincan un pelo cuando él se sacude */
 [[-13,-3.2,11,0],[2,-3.2,11,1],[-12,-6.4,10,2],[3,-6.4,10,3]].forEach(function(z){L.rec(rd(z[0]),rd(z[1]-la[z[3]]),z[2],3,LAD,function(x,y){return y<z[1]-la[z[3]]+1?4:x<z[0]+z[2]*.6?3:2},{});L.rec(rd(z[0]+3),rd(z[1]-la[z[3]])+1,3,1,LAD,1,{on:1,en:L.n-1})});
 function an(v){return v<.03?12.8:v<.78?(md(v*H-1.4,4.8)<1.3?12.9:14):mz(14,9.8,Math.pow((v-.78)/.22,1.5))}
 function den(x,y){var q=Q.iv(x,y);vv=-q[1]/H;if(vv<0||vv>1)return false;uu=q[0]/an(vv);return ab(uu)<=1}
 /* tubo de salida que gotea */
 q=Q(12,-4);L.tubo([q[0],q[1],1.6,q[0]+4.6,q[1]+.2,1.6,q[0]+6,q[1]+2.4,1.6],R.MET,luzT(0),{});if(E.gt!=null)L.rec(rd(q[0]+5),rd(mn(-2,q[1]+4+E.gt)),2,E.gt>4?1:3,R.CIA,4,{fx:1});
 g=L.f(den,[x0-32,-50,x0+32,2],TIN,function(x,y){den(x,y);var t=uu<-.78?3:uu<-.46?4:uu<.2?3:uu<.7?2:1;if(vv<.78&&md(vv*H-1.4,4.8)<1.3)t--;if(vv>.8)t=uu<-.2?4:uu<.4?3:2;return mx(1,t)},{});
 L.poly(Q.po([-9.8,-3,-8.4,-3,-8.4,-8,-9.8,-8]),TIN,5,{en:g});L.poly(Q.po([-9.8,-12,-8.4,-12,-8.4,-17,-9.8,-17]),TIN,5,{en:g});
 /* boca: entre el brocal y la tapa */
 var b=Q(-9.6,-H),Z=art(b[0],b[1]-.6,(E.a||0)-ab_*.7);if(ab_>.05){var p1=Q(-9,-H+.6),p2=Q(9.4,-H+.6),p3=Z(19,.4),p4=Z(.4,.4);var gb=L.poly([].concat(p1,p2,p3,p4),R.BOC,1,{li:0});
  if(ab_>.4){q=Q(1.6,-H-.6-ab_*1.4);L.ell(q[0],q[1],7,1.4+ab_*2,R.CIA,function(x,y){return y<q[1]-.6?5:3},{en:gb})}
  var a1=Z(4,.2),a2=Z(18.4,.2);dientes(L,a1[0],a1[1],a2[0],a2[1],5,mn(4,1.4+ab_*4),1)}
 L.poly(Q.po([-10.4,-H-1,10.4,-H-1,10.4,-H+1.2,-10.4,-H+1.2]),TIN,function(x,y){var q=Q.iv(x,y);return q[0]<-3?4:q[0]<4?3:2},{});
 if(ab_>.05){a1=Q(-6,-H-.8);a2=Q(9.6,-H-.8);dientes(L,a1[0],a1[1],a2[0],a2[1],5,mn(3.4,1.2+ab_*3.4),-1)}
 /* tapa */
 L.poly(Z.po([-1,.6,20.4,.6,20.4,-1.6,17,-4,12.4,-5,6.6,-5,2.4,-4,-1,-1.6]),TIN,function(x,y){var q=Z.iv(x,y);return q[1]>-1?2:q[0]<8?4:q[0]<14?3:2},{});
 var o=E.oj||{},e1=Z(5.6,-6.4),e2=Z(13.8,-6.4);if(E.x_){[e1,e2].forEach(function(e,i){L.ell(e[0],e[1],4.4,4,TIN,i?2:3,{});nock(L,e[0],e[1],2.4,i?-1:1)})}
 else{ojo(L,e2[0]-3,e2[1]-3.4,7,7,{pw:3,ph:4,mx:o.mx==null?1:o.mx,my:o.my||0,en:o.en==null?4:o.en,iz:1,pa:TIN,pt:3,ce:o.ce});ojo(L,e1[0]-3.4,e1[1]-3.4,7,7,{pw:3,ph:4,mx:o.mx==null?1:o.mx,my:o.my||0,en:o.en==null?4:o.en,pa:TIN,pt:4,ce:o.ce})}
 L.an=Z(9.6,-9.6);gotas(L,E.go,R.CIA);nubes(L,E.hu);(E.ra||[]).forEach(function(z){L.ln(z,R.BLA,3,{fx:1})})}
/* acostado: se le ve la tapa de frente y toda la cara da vueltas */
function tinaRueda(L,E){var x0=E.x||0,r=15.6,y0=-r-1+(E.y||0),sx=E.sx||1,sy=E.sy||1,ro=E.ro||0,g,q,i;y0+=(1-sy)*r;function K(x,y){var c=cos(ro),s=sin(ro);return[x0+(x*c-y*s)*sx,y0+(x*s+y*c)*sy]}
 /* tubo: marca la vuelta */
 q=K(0,-r+1);i=K(0,-r-3.4);L.tubo([q[0],q[1],1.8,i[0],i[1],1.8],R.MET,luzT(0),{});
 function pl(cx,cy,k){return function(x,y){var v=-.55*(x-cx)/k-.72*(y-cy)/k;return v>.5?4:v>-.1?3:v>-.62?2:1}}
 g=L.ell(x0,y0,r*sx,r*sy,TIN,pl(x0,y0,r),{});for(i=0;i<8;i++){var t=i/8*TAU+.2,a=K(cos(t)*(r-.4),sin(t)*(r-.4)),b=K(cos(t)*(r-3),sin(t)*(r-3));L.ln([a[0],a[1],b[0],b[1]],TIN,0,{en:g})}
 L.ell(x0,y0,12.4*sx,12.4*sy,TIN,function(x,y){return pl(x0,y0,-12.4)(x,y)-1},{});L.ell(x0,y0,11*sx,11*sy,TIN,pl(x0,y0,11),{});
 var ga=[x0-5,y0-7.6];L.ell(ga[0]*1,ga[1]*1,2.6,1,TIN,5,{on:1,li:-1});
 /* boca con dientes que gira */
 var P=[],A=[-7.4,1.6,-3.6,2.4,0,2.6,3.6,2.4,7.4,1.6,6,6,2.6,8.4,-2.6,8.4,-6,6];for(i=0;i<A.length;i+=2){q=K(A[i],A[i+1]);P.push(q[0],q[1])}var gb=L.poly(P,R.BOC,1,{li:0});
 var a1=K(-6.4,2.2),a2=K(6.4,2.2),dx=(a2[0]-a1[0])/5,dy=(a2[1]-a1[1])/5,n=K(0,5.8),m=K(0,2.4),nx=n[0]-m[0],ny=n[1]-m[1];for(i=0;i<5;i++)L.poly([a1[0]+dx*i,a1[1]+dy*i,a1[0]+dx*(i+1),a1[1]+dy*(i+1),a1[0]+dx*(i+.5)+nx,a1[1]+dy*(i+.5)+ny],R.DIE,2,{en:gb});
 /* ojos: giran con la tapa pero siempre ven para adelante */
 [[-4.4,-2.6],[4.4,-2.6]].forEach(function(z,j){q=K(z[0],z[1]);if(E.x_)nock(L,q[0],q[1],2.2,j?-1:1);else ojo(L,q[0]-3,q[1]-3,6,6,{pw:3,ph:3,mx:1,my:0});var u=K(z[0]+(j?3.8:-3.8),z[1]-5),v=K(z[0]+(j?-3.4:3.4),z[1]-2);L.tubo([u[0],u[1],1.3,v[0],v[1],1.3],TIN,1,{li:0})});
 L.an=[x0,y0-r];nubes(L,E.hu);gotas(L,E.go,R.CIA);(E.ra||[]).forEach(function(z){L.ln(z,R.BLA,3,{fx:1})})}
reg("tinacoE",88,66,44,61,{idle:4,tele:5,go:6,hit:2},{idle:5,tele:10,go:15,hit:10},function(L,st,f,n){
 if(st==="idle")tinaco(L,[{ab:.14,gt:0,oj:{ce:.3,en:3,mx:0}},{sy:1.02,sx:.99,ab:.26,gt:3,oj:{ce:.3,en:3,mx:1}},{sy:1.03,sx:.98,ab:.38,la:[0,0,0,1],oj:{en:4,mx:1}},{sy:.98,sx:1.01,ab:.22,oj:{ce:.2,en:3,mx:-1}}][f]);
 else if(st==="tele"){if(f<2)tinaco(L,[{y:0,sy:.88,sx:1.07,ab:0,oj:{en:5},ra:[[-20,-38,-24,-42],[20,-38,24,-42]]},{x:1,y:-5,sy:1.06,sx:.96,a:.2,ab:.7,la:[0,0,0,0],oj:{en:2},go:[[14,-40,1.4],[19,-35,1.2]]}][f]);else tinaRueda(L,[{x:1,y:-6,ro:-.5,sx:.8,sy:1.04},{x:0,y:0,ro:-.16,sx:1.05,sy:.95,hu:[[-17,-3,2.6],[-22,-5,1.8],[-26,-2,1.2]],ra:[[-24,-14,-19,-14],[-26,-20,-20,-20]]},{x:-1,y:0,ro:.2,sx:1.06,sy:.94,hu:[[-18,-4,2.8],[-24,-7,2],[-29,-4,1.4],[-21,-10,1.4]],ra:[[-27,-17,-20,-17],[-25,-24,-20,-23]]}][f-2])}
 else if(st==="go")tinaRueda(L,{x:1,y:[0,0,-1.6,-4,-2,0][f],ro:f/6*TAU,sx:f===0||f===5?1.03:1,sy:f===0||f===5?.97:1,hu:[[-19-f%3*4,-3-f%3,2.6-f%3*.6],[-30-f%2*4,-5-f%2*2,1.4]],go:f%2?[[-14-f,-31,1.3]]:[[8+f,-37,1.2]],ra:[[-31+f%3*2,-22+f%2*5,-22+f%3*2,-22+f%2*5],[-34+f%2*4,-13-f%3*2,-26+f%2*4,-13-f%3*2]]});
 else tinaco(L,[{x:-3,y:-2,a:-.2,sy:.96,ab:1,la:[1,0,2,1],x_:1,go:[[16,-41,1.8],[21,-35,1.4],[9,-47,1.5],[25,-28,1]]},{x:-1,y:0,a:-.08,sy:1.02,ab:.4,x_:1,go:[[24,-20,1.3],[27,-12,.9]]}][f])},{});

/* ═════════ SÁBANA ═════════ se voló del tendedero con todo y pinzas: nomás quiere un abrazo (y no te va a soltar) */
function sabana(L,E){var x0=E.x||0,yt=-37+(E.y||0),H=28*(E.sy||1),W=E.sx||1,fa=E.fa||0,va=E.va==null?-5:E.va,on=E.on==null?1:E.on,q,g,i,uu=0,vv=0,bb=[x0-34,yt-6,x0+34,2];
 function ej(v){return x0+va*v*v+1.9*on*sin(v*4.6-fa)*v}
 function an(v){return(10.4+3.6*v+.9*on*sin(v*6-fa)*v)*W}
 function bo(u){u=ab(u);return u<.56?1.5*cos(u/.56*PI/2):(u-.56)/.44*4.4}
 function F(u,v){return[ej(v)+u*an(v),yt+bo(u)+v*H]}
 function den(x,y){vv=(y-yt)/H;if(vv<-.02)return false;uu=(x-ej(vv))/an(vv);if(ab(uu)>1)return false;vv=(y-yt-bo(uu))/H;return vv>=0&&vv<=1+.075*on*sin(uu*7.4-fa*1)}
 /* cuerda que se trajo del tendedero */
 var p1=F(-.5,0),p2=F(.5,0),cu=E.cu||[0,0];L.tubo([x0-21+cu[0],yt+4+cu[1],.9,x0-15+cu[0]*.5,yt+2.4+cu[1]*.5,.9,p1[0],p1[1]-1,.9,p2[0],p2[1]-1,.9,p2[0]+6,yt+1.6-cu[1]*.4,.9,p2[0]+10,yt+4.4-cu[1]*.8,.9],R.VER,function(x,y,A){return md(A.s,4)<1.4?2:4},{});
 /* mangas: la de atrás primero */
 function manga(i){var z=E.m[i],s=i?[.74,.3]:E.h0||[-.44,.64],h=F(s[0],s[1]),X=x0+z[0],Y=yt+37+z[1],mxx=(h[0]+X)/2+(z[2]||0),my=(h[1]+Y)/2+(z[3]==null?2.4:z[3]),a=Math.atan2(Y-my,X-mxx);
  L.tubo([h[0],h[1],2.8,mxx,my,3,X,Y,3.6],R.BLA,i?function(x,y,A){return A.ny<-.2?3:A.ny<.5?2:1}:luzT(.25),{});
  L.poly([mxx,my+2,X-cos(a)*1.4,Y+2.4,X-cos(a)*2.4-1.6,Y+7+(E.fl||0)],R.BLA,i?1:2,{});var T=art(X,Y,a);
  L.f(function(x,y){var q=T.iv(x,y);return q[0]>-1.6&&q[0]<.8&&ab(q[1])<3.9},[X-6,Y-6,X+6,Y+6],R.CIA,i?2:3,{});L.f(function(x,y){var q=T.iv(x,y);return q[0]*q[0]/2.2+q[1]*q[1]/8<=1},[X-5,Y-5,X+5,Y+5],R.NEG,1,{li:-1})}
 manga(1);
 /* tela: los pliegues caminan y la orilla llega tarde */
 g=L.f(den,bb,function(x,y){den(x,y);return vv>.84&&vv<.92?R.CIA:R.BLA},function(x,y){den(x,y);var s=sin(uu*6.6+vv*1.8-fa),t=uu<-.5?4:3;if(vv>.3){if(s>.5)t=4;else if(s<-.62)t=2}if(uu>.7)t=2;if(vv<.08&&uu<.5)t=4;return vv>.84&&vv<.92?(t>3?4:t>2?3:2):t},{});
 /* florecitas estampadas: van con la tela */
 [[-.66,.52],[.68,.5],[-.2,.72],[.4,.74],[-.74,.1],[-.72,.78]].forEach(function(z,i){q=F(z[0],z[1]);var x=rd(q[0]),y=rd(q[1]),Ra=i%2?R.ROS:R.MOR;L.pts([x-1,y,x+1,y,x,y-1,x,y+1],Ra,3,{en:g});L.pt(x,y,R.AMA,3,{en:g})});
 /* cara de necesitado */
 var c=F(.1,.23),o=E.oj||{};if(E.x_){nock(L,c[0]-4.4,c[1],2.4,1);nock(L,c[0]+4.6,c[1],2.4,-1)}else if(o.fe){[-4.6,4.6].forEach(function(X){L.ln([c[0]+X-2.6,c[1]+1.4,c[0]+X,c[1]-1.6,c[0]+X+2.6,c[1]+1.4],R.OJO,0,{en:g,g:2})})}
 else{ojo(L,c[0]-7,c[1]-3.6,6,7,{pw:3,ph:4,mx:o.mx==null?1:o.mx,my:o.my||0,ce:o.ce});ojo(L,c[0]+1.4,c[1]-3.6,6,7,{pw:3,ph:4,mx:o.mx==null?1:o.mx,my:o.my||0,ce:o.ce})}
 [-8.6,8.2].forEach(function(X){L.rec(rd(c[0]+X),rd(c[1]+4.6),3,1,R.ROS,4,{en:g})});
 var m=F(.12,.46),b=E.bo==null?.4:E.bo;if(b>.1){var P=[-4.4-b,-1.4,0,-.6,4.4+b,-1.4,3.6+b*.6,1+b*2.4,0,2+b*4,-3.6-b*.6,1+b*2.4].map(function(v,i){return v+m[i%2]});var gb=L.cur(P,R.BOC,1,{li:0});L.ell(m[0]+.4,m[1]+1+b*3.4,2.6,1.6,R.LEN,3,{en:gb})}else L.ln([m[0]-3,m[1]+1,m[0],m[1]-.4,m[0]+3,m[1]+1],R.OJO,0,{en:g});
 /* pinzas de madera: son sus cejas */
 [[-4.2,-1],[4.8,1]].forEach(function(z){sello(L,c[0]+z[0],F(.3,0)[1]-6,["lm.lm","lm.lm","lm.lm","lmdlm","sssss","lmdlm","lmmmm","llmmm",".lmm."],{l:[R.CAF,4],m:[R.CAF,3],d:[R.CAF,0],s:[R.MET,4]},0,z[1]*(E.ce==null?.3:E.ce),R.CAF)});
 manga(0);L.an=F(0,-.06);(E.co||[]).forEach(function(z){var x=rd(z[0]),y=rd(z[1]);L.pts([x-1,y-1,x+1,y-1,x-2,y,x-1,y,x,y,x+1,y,x+2,y,x-1,y+1,x,y+1,x+1,y+1,x,y+2],R.ROS,3,{fx:1});L.pt(x-1,y,R.ROS,5,{fx:1})});(E.ra||[]).forEach(function(z){L.ln(z,R.BLA,3,{fx:1})})}
reg("sabana",84,60,40,56,{run:8,ata:6,hit:2},{run:10,ata:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={y:-1.8*s,fa:u*TAU,va:-6+sigue(u,.2,1.6),cu:[sigue(u,.3,1.6),sigue(u,.4,2.4)],m:[[17+1.6*sin(u*TAU+.6),-15-2.2*sigue(u,.15,1)],[20+1.6*sin(u*TAU+2),-27-2.2*sigue(u,.55,1)]],fl:sigue(u,.35,1.4),ce:-.32+.1*s,oj:{ce:f===6?.9:0},bo:.35+.2*mx(0,s)};
 else if(st==="ata")E=[{x:-2,y:1,sy:.92,sx:1.06,fa:0,va:2,cu:[-1,-1],h0:[-.8,.4],m:[[-15,-22,-1,-1],[15,-29,2,-1]],ce:.1,bo:.7,oj:{my:-1}},{x:-3,y:1.4,sy:.88,sx:1.1,fa:.8,va:4,cu:[-2,-3],h0:[-.8,.4],m:[[-19,-29,0,-1],[18,-34,3,0]],ce:.4,bo:1,oj:{mx:1}},{x:5,y:-3,sy:1.08,sx:.96,fa:1.8,va:-13,cu:[-5,2],m:[[22,-12,0,1],[25,-28,0,-2]],ce:.4,bo:1.1,ra:[[-19,-14,-26,-13],[-20,-21,-28,-21]]},{x:6,y:0,sy:.9,sx:1.1,fa:3,va:-4,cu:[2,3],m:[[14,-13,0,3],[8,-16,8,4]],ce:-.3,bo:.6,oj:{fe:1},co:[[17,-37],[23,-31]]},{x:4,y:.6,sy:.95,sx:1.05,fa:4.2,va:2,cu:[1,1],m:[[14,-12,0,3],[11,-18,6,3]],ce:-.3,bo:.5,oj:{fe:1},co:[[19,-42]]},{x:1,y:0,sy:1.02,fa:5.4,va:-3,cu:[0,0],m:[[15,-15],[18,-24]],ce:-.3,bo:.4}][f];
 else E=[{x:-3,y:-2,sy:.86,sx:1.12,fa:1,va:12,cu:[4,-3],h0:[-.8,.4],m:[[-14,-33,0,0],[18,-32,2,0]],ce:-.5,x_:1,bo:1},{x:-1,y:-.6,sy:1,fa:3,va:4,cu:[2,-1],h0:[-.8,.4],m:[[-14,-20],[16,-25]],ce:-.4,x_:1,bo:.4}][f];
 sabana(L,E)},{ti:1.2,vuela:1});

/* ═════════ PATITO ═════════ patito de tiro al blanco que se cansó: se llevó su riel, su rueda y el rifle de corcho */
var COR=["#3a1c1c","#8a5636","#c88e58","#ecc48c","#fff0cc"];
function patito(L,E){var x0=E.x||0,y0=E.y||0,Q=art(x0,-9+y0,E.a||0,E.sx,E.sy),q,g,i,gi=(E.gi||0)*TAU;
 /* rueda y horquilla */
 var cx=x0,cy=-4.4;L.ell(cx,cy,4.4,4.4,R.NEG,function(x,y){return x<cx&&y<cy?3:2},{});L.ell(cx,cy,2.8,2.8,R.MET,function(x,y){return x<cx?3:2},{li:-1});for(i=0;i<2;i++){var t=gi+i*PI/2;L.ln([cx-cos(t)*2.6,cy-sin(t)*2.6,cx+cos(t)*2.6,cy+sin(t)*2.6],R.MET,0,{})}
 q=Q(0,1);L.tubo([cx,cy,1.1,q[0],q[1],1.4],R.MET,luzT(0),{});L.rec(rd(cx-1),rd(cy-1),2,2,ORO,2,{});
 /* pedazo de riel pintado de feria */
 L.poly(Q.po([-12.4,-1.4,12.4,-1.4,13,.8,12,2.4,-12,2.4,-13,.8]),function(x,y){return md(Q.iv(x,y)[0]+30,6)<3?R.ROJ:R.BLA},function(x,y){return Q.iv(x,y)[1]<.4?4:2},{});
 /* cola y cuerpo de hule */
 var co=E.co||0;g=L.cur(Q.po([-15,-13.6+co,-11.6,-12.6+co*.6,-8.4,-9.8,-3,-10.4,4,-11,9,-10.4,11.8,-6.6,10.4,-2,6.4,-1,-6,-1,-10.6,-2.6,-13,-6.6]),R.AMA,function(x,y){var p=Q.iv(x,y),v=-.4*(p[0]+1)/12-.8*(p[1]+6)/5;return v>.5?4:v>-.52?3:2},{g:480});
 q=Q(-7.6,-8);L.ell(q[0],q[1],2,1.1,R.AMA,5,{en:480});
 /* diana de la panza */
 q=Q(4,-5.4);var gd=L.ell(q[0],q[1],5,4.7,R.ROJ,function(x,y){return x<q[0]?3:2},{});L.ell(q[0],q[1],3.3,3.1,R.BLA,function(x,y){return x<q[0]+1?4:3},{en:gd});L.ell(q[0],q[1],1.6,1.6,R.ROJ,3,{en:gd});
 /* rifle de corcho */
 var r=Q(3.4+(E.rx||0),-9.4+(E.ry||0)),B=art(r[0],r[1],E.ra==null?-.5:E.ra);
 L.poly(B.po([-12,3.6,-11.4,-.6,-3,-1.6,2,-1.6,2,1.2,-3.6,1.4,-8.4,4.4]),R.CAF,function(x,y){return B.iv(x,y)[1]<.4?4:3},{});q=B(1,-.4);var u=B(14.6,-.4);L.tubo([q[0],q[1],1.4,u[0],u[1],1.4],R.MET,luzT(.1),{});
 if(E.cu){L.ln(sp([u[0],u[1]].concat(E.cu),2,0,5),R.CRE,3,{});var n=E.cu.length;L.ell(E.cu[n-2],E.cu[n-1],2.3,2.1,COR,function(x,y){return y<E.cu[n-1]-.2?3:2},{})}else{q=B(16.4,-.4);L.ell(q[0],q[1],2.2,2.2,COR,function(x,y){return y<q[1]-.2?3:2},{})}
 /* ala que lo sostiene */
 var w0=Q(-3.6,-9.4),w1=B(-2.4,2);L.cur([w0[0]-3.4,w0[1]+1,w0[0]-.6,w0[1]-2.4,(w0[0]+w1[0])/2+2.4,(w0[1]+w1[1])/2-2.4,w1[0]+2.8,w1[1]-1.4,w1[0]+2.6,w1[1]+1.6,w1[0]-1.4,w1[1]+2.6,(w0[0]+w1[0])/2-1.6,(w0[1]+w1[1])/2+3],R.AMA,function(x,y){return y<(w0[1]+w1[1])/2-.4?4:3},{});
 /* cabeza */
 var h=Q(4.4+(E.hx||0),-17+(E.hy||0)),A=art(h[0],h[1],(E.a||0)+(E.ha||0)),co2=E.cp||0;L.poly(A.po([-2.4,-5.4,-4.4+co2,-9.4,-1,-7.4,-.6+co2,-10.4,2,-6]),R.AMA,function(x,y){return A.iv(x,y)[0]<-1?4:3},{});
 L.ell(h[0],h[1],6.9,6.6,R.AMA,bola(h[0],h[1],7,6.8,0,4),{g:480});q=A(-3.2,-3.6);L.ell(q[0],q[1],1.6,1.2,R.AMA,5,{en:480});
 var bo=E.bo||0;if(bo)L.poly(A.po([4.6,2,10.4,2.4,9,3.4+bo*2.4,5,4+bo*2]),R.NAR,2,{});L.poly(A.po([4.4,-1.8,8.4,-1.6,12.2,.4,11.4,2.4,4.6,2.8]),R.NAR,function(x,y){var p=A.iv(x,y);return p[1]<.2?4:3},{});q=A(-1,2.4);L.rec(rd(q[0]),rd(q[1]),3,2,R.NAR,4,{en:480});
 var o=E.oj||{};q=A(1.6,-1.6);if(E.x_)nock(L,q[0],q[1],2.6,1);else ojo(L,q[0]-2.8,q[1]-3.6,6,7,{pw:3,ph:4,mx:o.mx==null?1:o.mx,my:o.my||0,en:o.en==null?3:o.en,pa:R.AMA,pt:3,ce:o.ce});
 if(E.fg)estre(L,u[0]+3,u[1],E.fg);if(E.pu)L.poly([u[0]+2,u[1]-1,u[0]+6,u[1]-5,u[0]+6.6,u[1]-1.6,u[0]+12,u[1]-3,u[0]+8,u[1],u[0]+12,u[1]+3,u[0]+6.6,u[1]+1.6,u[0]+6,u[1]+5,u[0]+2,u[1]+1],CEN,function(x,y){return x<u[0]+6?3:2},{fx:1});
 L.an=A(0,-6.4);(E.ra2||[]).forEach(function(z){L.ln(z,CEN,2,{fx:1})});nubes(L,E.hu,R.BLA)}
reg("patito",88,56,36,52,{run:8,tele:5,go:4,hit:2},{run:11,tele:10,go:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={a:.11*s,y:-ab(sin(u*TAU))*.8,gi:u,co:sigue(u,.25,1.6),cp:sigue(u,.3,1.8)-.8,hx:sigue(u,.1,.8),hy:-ab(sigue(u,.1,.8)),ha:-.07*s,ra:-2.12+sigue(u,.2,.09),rx:-8.4,ry:-2.4,oj:{ce:f===5?.8:0}};
 else if(st==="tele")E=[{a:-.04,ra:-1.3,rx:-4,ry:-1.6,oj:{en:2}},{x:-1,a:-.06,ra:-.4,rx:0,ry:-.4,hx:-1,hy:0,cp:-1,oj:{ce:.2}},{x:-2,a:-.07,ra:.04,rx:0,ry:-.4,hx:-1,hy:.6,cp:-2,oj:{ce:.4,en:4},sy:.97},{x:-2,a:-.07,ra:.02,rx:0,ry:-.6,hx:-1,hy:.8,cp:-2,oj:{ce:.45,en:4},sy:.95,sx:1.03,fg:2},{x:-3,a:-.08,ra:.07,rx:0,ry:-.2,hx:-1,hy:.8,cp:-2.4,oj:{ce:.45,en:4},sy:.95,sx:1.03,fg:3}][f];
 else if(st==="go")E=[{x:-1,a:-.1,ra:.04,rx:0,ry:-.6,hx:-1,hy:.4,cp:-4,oj:{ce:.7},bo:.8,pu:1,cu:[26,-23,34,-19,43,-19]},{x:-5,a:-.26,gi:-.2,ra:-.42,rx:-2,ry:-1.4,hx:-2,cp:-4,co:-2,oj:{ce:.4},bo:.5,cu:[18,-28,24,-22,27,-15],hu:[[16,-31,2],[21,-34,1.4]]},{x:-3,a:.08,gi:-.1,ra:-.3,ry:-.4,cp:1,co:1.4,oj:{en:1},cu:[16,-19,18,-13,17,-9],hu:[[20,-36,1.4]]},{x:-1,a:-.02,ra:-1.2,rx:-4,ry:-1.4,oj:{en:2}}][f];
 else E=[{x:-3,a:-.62,gi:-.2,ra:-.9,rx:0,ry:0,co:3,cp:4,hx:-1,ha:-.1,x_:1,bo:1,ra2:[[14,-36,18,-40],[17,-29,23,-30],[7,-41,8,-46]]},{x:-1,a:-.2,gi:-.1,ra:-1.5,rx:-4,ry:-1.6,co:1,cp:2,x_:1,bo:.5}][f];
 patito(L,E)},{cy:27});

/* ═════════ ALGODÓN ═════════ algodón de azúcar que brinca en su palo; cada salto se despeina, y de lo que muerde ya no se despega */
var ALR=["#5a1248","#b8408c","#f074bc","#ffa6da","#ffd6ef","#fff6fc"],ALA=["#173a68","#3a7ec0","#6cbcf0","#a6e2ff","#dcf8ff","#ffffff"];
function algodon(L,E){var x0=E.x||0,yb=E.y||0,sx=E.sx||1,sy=E.sy||1,la=E.la||0,lx=E.lx||0,fa=E.fa||0,q,g=490,i,P=art(x0+(E.px||0),yb,E.pa||0);
 /* palo de cartón: es su única pata */
 var N=P(0,-12*mn(1,sy*1.02)),c=[N[0]+(E.cx||0),N[1]-9.6*sy];L.poly(P.po([-1.1,0,1.1,0,3.2,-14*sy,-3.2,-14*sy]),R.CRE,function(x,y){var p=P.iv(x,y);return md(-p[1]+p[0]*.8,5)<1.3?2:p[0]<0?5:3},{});L.ell(P(0,0)[0],P(0,-.8)[1],1.9,1.1,R.CRE,3,{});
 /* hebras que se quedan atrás */
 (E.he||[]).forEach(function(z,i){L.ln(z,i%2?ALA:ALR,i%2?3:4,{sp:1,fx:1})});(E.mo||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.8,z[3]?ALA:ALR,function(x,y){return y<z[1]?4:3},{fx:1})});
 /* nube: bolas que llegan tarde; rosa arriba y azul abajo, revueltas */
 function mitad(x,y){return y>c[1]+3.2+1.9*sin((x-c[0])*.5+1+lx*.2)?ALA:ALR}
 function bola2(a,d,r,w){var X=c[0]+cos(a)*d*1.16*sx+lx*w,Y=c[1]+sin(a)*d*sy*.92+la*w,k=r*(1+.07*sin(fa+a*2));L.ell(X,Y,k*(sx*.5+.5),k*(sy*.5+.5),mitad,function(x,y){var v=-.5*(x-X)/k-.76*(y-Y)/k;return v>.6?5:v>.02?4:v>-.62?3:2},{g:g})}
 [[.5,7.6,5.6,.7],[2.6,7.6,5.6,.8],[1.57,6,6,.5],[0,9.6,5,1],[3.14,9.6,5.2,1.1],[-.75,9.2,5,1],[-2.4,9.2,5.4,1.1],[-1.57,9.6,5.2,1.2],[-1.2,3,9,.4],[1.4,2,8.6,.3]].forEach(function(z){bola2(z[0],z[1],z[2],z[3])});
 /* remolino de azúcar */
 function hebra(A,t){var B=[];for(var i=0;i<A.length;i+=2)B.push(c[0]+A[i]*sx+lx*.8,c[1]+A[i+1]*sy+la*.8);L.ln(B,ALR,t,{sp:1,en:g})}
 hebra([-10,-3,-8,-8,-3,-10.6,2,-10,5,-7.6],2);hebra([-6,-12,0,-13.4,5,-11.6],5);hebra([7,-10,10.4,-5.6,11,-1],2);
 /* mechón parado */
 q=[c[0]+lx*1.3-1,c[1]-13*sy+la*1.2];L.cur([q[0]-3.4,q[1]+2.6,q[0]-1.4+(E.me||0)*.4,q[1]-2.4,q[0]+2.6+(E.me||0),q[1]-4.4,q[0]+1.4+(E.me||0)*.7,q[1]-1.6,q[0]+3.4,q[1]+2.4],ALR,4,{g:g});
 /* cara: un ojo más grande que el otro y boca con hilos de caramelo */
 var o=E.oj||{},e=[c[0]+1.6+lx*.3,c[1]-1.6+la*.4],bo=E.bo||0;if(E.x_){nock(L,e[0]-4.4,e[1],2.6,1);nock(L,e[0]+4.6,e[1],2.4,-1)}else{ojo(L,e[0]-7.6,e[1]-4,7,8,{pw:3,ph:4,mx:o.mx==null?1.2:o.mx,my:o.my||0,en:o.en==null?2:o.en,pa:ALR,pt:3,ce:o.ce});ojo(L,e[0]+1.4,e[1]-3,5,6,{pw:2,ph:3,mx:o.mx==null?.8:o.mx,my:o.my||0,en:o.en==null?2:o.en,iz:1,pa:ALR,pt:3,ce:o.ce})}
 var m=[e[0]+.2,e[1]+6.4],w=4.4+bo*2,k=1+bo*4.6;var gb=L.cur([m[0]-w,m[1]-.8,m[0],m[1]-1.4-bo,m[0]+w,m[1]-1,m[0]+w*.8,m[1]+k*.7,m[0],m[1]+k,m[0]-w*.8,m[1]+k*.7],R.BOC,function(x,y){return y>m[1]+k*.55?2:1},{li:0});
 if(bo>.2){[-.5,.1,.62].forEach(function(z){L.ln([m[0]+z*w,m[1]-1.4-bo,m[0]+z*w*.8,m[1]+k],ALR,4,{en:gb})});L.rec(rd(m[0]-w*.24),rd(m[1]-1-bo*.6),2,2,R.DIE,2,{en:gb});q=[m[0]+w*.4,m[1]+k];L.rec(rd(q[0]),rd(q[1]-1),2,rd(2+bo*2),ALR,4,{})}else L.rec(rd(m[0]+1),rd(m[1]-1),2,2,R.DIE,2,{en:gb});
 L.an=[c[0]+lx*1.1,c[1]-13.4*sy+la*1.1]}
reg("algodon",80,66,38,62,{run:8,ata:6,hit:2},{run:12,ata:13,hit:10},function(L,st,f,n){var u=f/n,E,b;
 if(st==="run"){b=brinco(u,9,1);var v=cos(cl((u-.22)/.78,0,1)*PI);E={y:b.y,sx:b.sx,sy:b.sy,la:b.ai?1.9*v:-1.4,lx:b.ai?-1.6:-.4,pa:b.ai?.22*v:-.1,fa:u*TAU,me:b.ai?-3:1.4,oj:{my:b.ai&&u<.6?-1:1,ce:f===0?.3:0},bo:b.ai&&u>.3&&u<.8?.4:.05,
  he:b.ai?[[-12,-24+b.y,-18,-22+b.y+v*3,-23,-24+b.y+v*5],[-11,-16+b.y,-17,-13+b.y+v*3,-21,-14+b.y+v*5]]:[[-14,-17,-19,-18,-22,-15]],mo:[[-20-f*1.4,-9-f*.9,1.8-f*.12,f%2]]}}
 else if(st==="ata")E=[{sx:1.12,sy:.84,la:1.4,lx:-1,pa:-.06,oj:{ce:.25,en:3},me:1},{sx:1.18,sy:.74,la:2,lx:-2,pa:-.1,cx:-2,oj:{ce:.4,en:3},me:2,bo:.1},{x:2,y:-4,sx:.96,sy:1.12,la:-1,lx:3,pa:.42,cx:3,bo:1.1,oj:{en:3},me:-5,he:[[-3,-27,-12,-30,-18,-26,-24,-28],[-3,-19,-11,-16,-17,-19,-22,-16]]},{x:5,y:0,sx:1.12,sy:.88,la:1,lx:3,pa:.4,cx:3,bo:.5,oj:{en:4,ce:.3},me:3,he:[[-3,-22,-12,-20,-17,-24]],mo:[[-14,-15,1.6,1],[26,-24,1.4,0]]},{x:3,y:0,sx:1.02,sy:1,la:0,lx:-2,pa:.16,cx:0,bo:.7,oj:{en:2},me:-2},{x:1,sx:1.02,sy:.98,la:.6,lx:.6,pa:.04,bo:.1,oj:{en:2},me:1}][f];
 else E=[{x:-3,y:-3,sx:1.16,sy:.84,la:-1,lx:-4,pa:-.42,x_:1,bo:.8,me:5,he:[[4,-30,13,-37,22,-33],[6,-18,15,-14,22,-18]],mo:[[-24,-18,2.2,0],[20,-26,2,1],[15,-39,1.6,0]]},{x:-1,y:0,sx:.94,sy:1.08,la:1,lx:2,pa:-.14,x_:1,bo:.4,me:-3,mo:[[-27,-9,1.8,1],[24,-13,1.6,0]]}][f];
 algodon(L,E)},{ti:1.9,brinca:1});
})();
