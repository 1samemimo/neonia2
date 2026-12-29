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
/* ojo noqueado: hueco oscuro con su «>» blanca (d=-1 es «<») */
function nock(L,x,y,k,d){L.ell(x,y,k+1.7,k+1.4,R.OJO,0,{});L.ln([x-k*.7*d,y-k*.8,x+k*.6*d,y,x-k*.7*d,y+k*.8],R.OJO,2,{})}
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
  var e2=ojo(L,X1,Y1,w,w,{mx:oj.mx==null?1:oj.mx,my:oj.my||0,pw:oj.pw||3,ph:oj.ph||(t?4:3),ce:oj.ce});if(oj.pa!==0)parpado(L,e2,X1,Y1,w,oj.pa||2,BAB,t?4:3)}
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
 L.poly(Q.po([-7.4*sx,-H+.6-sa,7.4*sx,-H+.6-sa,6.6*sx,-H-1.4-sa,1.1+pt,-H-8.4-sa,-1.1+pt,-H-8.4-sa,-6.6*sx,-H-1.4-sa]),R.AMA,function(x,y){var q=Q.iv(x,y);return q[1]>-H-1-sa?(q[0]<0?3:2):q[0]<-1.6+pt*.4?4:q[0]<2?3:2},{});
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
 L.an=P(.4,-43);(E.ra||[]).forEach(function(z){L.ln(z,CEN,2,{fx:1})})}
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
  [0,1,2].forEach(function(i){var t=md(u+i/3,1);D.push([-6-t*27,mn(-3,-9-sin(t*PI*.9)*8+t*7),[1,2,0][i],fl(t*4)%2])});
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
 g=L.cur(pin,FOI,function(x,y){var q=Q.iv(x,y),v=-.55*q[0]/14-.72*q[1]/14;return v>.62?4:v>-.44?3:v>-.56?1:2},{li:-1});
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
 else if(st==="tele")E=[{y:.6,k:.96,inf:.02,ti:[[0,1],[-1,2],[0,0],[0,0],[1,2]],oj:{en:1},bo:.3,w:[0,1,-1,3,-2,4]},{y:0,k:1.02,inf:.34,bo:.5,oj:{en:0,pw:2,ph:2},w:[0,2,-1,4,-2,6],ch:1},{y:-1,k:1.1,inf:.66,bo:.2,oj:{en:0,pw:2,ph:2,mx:0},og:7,so:1,w:[0,3,-1,6,-3,9],ch:1},{x:-1,y:-1.4,k:1.18,inf:.9,oj:{en:0,pw:2,ph:2,mx:0},og:8,so:1,w:[1,4,0,8,-2,11],ch:1,ra:[[-23,-34,-27,-37],[-24,-24,-28,-24],[21,-42,25,-45]]},{x:1,y:-1,k:1.23,inf:.98,oj:{en:0,pw:2,ph:2,mx:0,my:1},og:8,so:1,w:[1,3,1,7,0,11],ch:1,ra:[[-22,-40,-25,-44],[-24,-18,-28,-15],[23,-38,27,-40]]}][f];
 else E=[{x:-3,y:-2,a:-.4,sx:1.1,sy:.84,ti:[[4,3],[-3,-3],[-2,1],[3,0],[4,-3]],x_:1,bo:.9,w:[-2,3,-3,8,-5,10],l:[4,-3],hu:[[8,-10,2],[13,-7,1.6],[17,-9,1]]},{x:-1,y:0,a:-.16,sx:.96,sy:.96,ti:[[1,2],[-1,2],[0,0],[0,0],[1,2]],x_:1,bo:.5,w:[0,2,-1,4,-3,5],l:[-2,2]}][f];
 globo(L,E)},{ti:1.1,vuela:1});
})();
