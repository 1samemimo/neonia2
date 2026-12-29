/* BICHOS DEL METRO (Metro, Nube, Laboratorio y Planta) · topo, pulpo, tanque, curita, torniquete, boleto, vagon, iman, cursor, popup, spam, disco, nanobot, probeta */
(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,tubT=MB.tubT,luzT=MB.luzT,claves=MB.claves,suma=MB.suma,TAU=MB.TAU,PI=MB.PI,RD=MB.RD,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round;
var R=CB.R,ojo=CB.ojo,pata=CB.pata,paso=CB.paso,brinco=CB.brinco,sigue=CB.sigue,dientes=CB.dientes,bola=CB.bola,nuevo=CB.nuevo;
function reg(id,w,h,ox,oy,nf,cps,f,o){var F={w:w,h:h,ox:ox,oy:oy,nf:nf,cps:cps,dibuja:function(st,k,n){var L=nuevo(w,h,ox,oy);window.__an=null;f(L,st,k,n);if(L.an)window.__an=L.an;return L.sal()}};for(var k in o||{})F[k]=o[k];TALLER[id]={fases:[F]}}

/* ═════════ AYUDAS DE ESTE ARCHIVO ═════════ */
/* articulación de ida y vuelta: Q(x,y) pone un punto, Q.po una lista, Q.iv regresa un pixel al dibujo sin girar */
function art(x0,y0,a,sx,sy){a=a||0;sx=sx||1;sy=sy||1;var c=cos(a),s=sin(a),Q=function(x,y){return[x0+x*sx*c-y*sy*s,y0+x*sx*s+y*sy*c]};Q.po=function(A){return mv(A,x0,y0,a,sx,sy)};Q.iv=function(x,y){var X=x-x0,Y=y-y0;return[(X*c+Y*s)/sx,(Y*c-X*s)/sy]};return Q}
/* ojo noqueado: hueco oscuro con su «>» blanca (d=-1 es «<») */
function nock(L,x,y,k,d){L.ell(x,y,k+1.7,k+1.4,R.OJO,0,{});L.ln([x-k*.7*d,y-k*.8,x+k*.6*d,y,x-k*.7*d,y+k*.8],R.OJO,2,{})}
/* ojo apretado: d=1 es «>» y d=-1 es «<» */
function tache(L,x,y,k,d,Ra,t){L.ln([x-k*d,y-k,x+k*d*.7,y,x-k*d,y+k],Ra,t||0,{g:2})}
function gotas(L,A,Ra){(A||[]).forEach(function(z){if(z[2]<1.2)L.rec(rd(z[0]),rd(z[1]),z[2]<.9?1:2,z[2]<.9?1:2,Ra,4,{fx:1});else L.ell(z[0],z[1],z[2],z[2],Ra,function(x,y){return x<z[0]&&y<z[1]?5:3},{fx:1})})}
function nubes(L,A,Ra){(A||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.86,Ra||R.HUM,function(x,y){return y<z[1]-z[2]*.1&&x<z[0]+z[2]*.4?4:3},{fx:1})})}
/* rayitas de golpe o velocidad */
function rayas(L,A,Ra,t){(A||[]).forEach(function(z){L.ln(z,Ra||MB.CEN,t==null?3:t,{fx:1})})}
/* pedrusco de cinco lados; s es la semilla */
function casco(L,x,y,r,Ra,s,op){for(var p=[],i=0;i<5;i++){var a=i/5*TAU+hh(i,s,3)*.7,k=r*(.8+hh(i,s,5)*.42);p.push(x+cos(a)*k,y+sin(a)*k*.86)}return L.poly(p,Ra,function(X,Y){return Y<y-r*.28?4:X<x+r*.2?3:2},op||{})}
/* todo lo que quede bajo la línea del piso desaparece */
function corta(L,y){for(var i=mx(0,L.oy+y)*L.w;i<L.w*L.h;i++)L.r[i]=L.l[i]=L.k[i]=L.t[i]=0}
/* signo de más: la cura */
function mas(L,x,y,n,Ra,t){x=rd(x);y=rd(y);L.rec(x-n,y-1,n*2,2,Ra,t,{fx:1});L.rec(x-1,y-n,2,n*2,Ra,t,{fx:1});L.pt(x-1,y-n,Ra,t+1,{fx:1})}
var CEN=MB.CEN,PIE=["#4a1438","#96305e","#e2668e","#ffa8c0","#ffdbe4"],ORO=["#5c2a10","#b8701c","#ffc93a","#fff0a0","#ffffff"],PIS=["#171327","#37334f","#5b5878","#8b89a6","#bfbfd2","#e8e8f2"],TIE=["#1c0d18","#3c2028","#5e3634","#855444","#ad7a5c"];

/* ═════════ TOPO ═════════ minero sin sindicato: nada entre el escombro a manotazos y su taladro es un cable pelado a mordidas */
var TOP=["#1f0d1a","#4d2432","#80423f","#b56c4c","#e3a56e","#ffdcae"],COB=["#3d1020","#8c2f24","#d8662c","#ffa45c","#ffe6b0"];
function garra(L,x,y,an,t){for(var j=-1;j<=1;j++){var c=cos(an+j*.62),s=sin(an+j*.62);L.poly([x+c*2-s*1.5,y+s*2+c*1.5,x+c*7.8,y+s*7.8,x+c*2+s*1.5,y+s*2-c*1.5],R.DIE,t?2:1,{})}L.ell(x,y,3.9,3.4,PIE,function(X,Y){return Y<y-.8?(t?3:2):(t?2:1)},{})}
/* forro verde abierto como cáscara y cobre trenzado que da vueltas (fa) */
function taladro(L,x,y,b,fa){var D=art(x,y,b);L.tubo([].concat(D(-6,0),3,D(-2,0),3.2,D(2,0),3.3),R.VER,luzT(0));
 L.f(function(X,Y){var q=D.iv(X,Y);return q[0]>1&&q[0]<17&&ab(q[1])<=4.2*(1-(q[0]-1)/16.4)+.3},[x-18,y-18,x+18,y+18],COB,function(X,Y){var q=D.iv(X,Y),v=md(q[0]+q[1]*.9-fa,4);return v<1.2?1:q[1]<-.3?(v<2.6?4:3):(v<2.6?3:2)},{});
 L.poly(D.po([0,-3.2,1.4,-6,5.4,-5.4,3.4,-2]),R.VER,4,{});L.poly(D.po([0,3.2,1.4,6,5.4,5,3.4,1.8]),R.VER,2,{})}
/* escombro que se queda atrás mientras él avanza: losas y terrones disparejos, una fila atrás (at) y otra adelante */
function escombro(L,sc,at){for(var A=[],i=0;i<6;i++)A.push([-17+md(i*6-sc*24+(at?3:0),36),i%2]);A.sort(function(a,b){return a[0]-b[0]});A.forEach(function(z){var r=(1.6+2.8*Math.sqrt(mx(0,1-z[0]*z[0]/420)))*(z[1]?1.24:.8);if(at)casco(L,z[0]*.92,-2.6-r*.4,r*.8,z[1]?TIE:PIS,z[1]+7);else casco(L,z[0],.9-r*.56,r,z[1]?PIS:TIE,z[1]+4)})}
/* el piso se levanta en losas y por las grietas sale la luz del casco */
function costra(L,k,x,lu,fa){function K(A){return A.map(function(v,i){return i%2?(v>0?v:v*k):v+x})}
 if(lu)[[-10,-4,-7,-6,-11,-19-lu,-17,-16-lu],[7,-6,10,-4,17,-16-lu,11,-20-lu]].forEach(function(z){L.poly(K(z),R.LUZ,function(X,Y){return Y<-15?2:3},{fx:1,li:-1})});
 L.poly(K([-11,1,-8,-8,0,-12,8,-8,11,1]),R.LUZ,lu?3:1,{});if(fa!=null)taladro(L,x,-5*k,-PI/2,fa);
 [[-20,1.6,-19,-4,-11,-8,-7,-3.4,-8,2],[8,2,7.4,-3.4,11,-8.4,19,-4.4,20,1.4],[-9.4,2.6,-10.6,-8,-4,-12.4,-1.6,-6,-2.4,2.6],[1.6,2.6,1.6,-6.4,4.4,-13,11,-8.6,9.4,2.6],[-5,3,-5.4,-2.2,-.6,-4.8,4.8,-2.4,4.6,3]].forEach(function(z){var p=K(z),a=(p[4]+p[0])/2;L.poly(p,PIS,function(X,Y){var v=(X-a)*.45+(Y+3);return v<-6?5:v<-2.4?4:v<2?3:2},{})})}
function topo(L,E){var x0=E.x||0,y0=E.y||0,Q=art(x0,y0,E.a,E.sx,E.sy),q,v,w,g,o=E.oj||{},m=E.m||[0,-6,0],d=E.dr||[12,-5,.2],h=E.hd||[0,0,0],c=E.co||[0,0],bo=E.bo||0;
 if(E.ho)L.ell(0,-1.8,15.4,3.8,R.NEG,1,{});
 if(!E.no){if(!E.ai)escombro(L,E.sc||0,1);
  /* el cable que lo alimenta sale del lomo y vuelve a entrar al piso */
  q=Q(-9,-2);L.tubo([q[0],q[1],2.1,q[0]-6+c[0]*.5,q[1]-7+c[1]*.6,2,q[0]-11.6+c[0],q[1]-4.6+c[1],1.9,q[0]-13.4+c[0]*.4,3,1.8],R.VER,luzT(0));
  if(E.ai)[[6,10,0],[-5,11,1]].forEach(function(z){var u=Q(z[0],z[1]);L.ell(u[0]+1.4,u[1],4.6,2.6,PIE,function(X,Y){return Y<u[1]-.4?2+z[2]:1+z[2]},{});L.pts([u[0]+5,u[1]+1,u[0]+3,u[1]+1.8,u[0]+1,u[1]+1.8],R.DIE,2,{})});
  /* brazo lejano con el taladro */
  q=Q(8,-4);L.tubo([q[0],q[1],2.8,(q[0]+x0+d[0])/2+1,(q[1]+d[1])/2+1.6,2.5,x0+d[0],d[1],2.4],TOP,1);taladro(L,x0+d[0]+2,d[1],d[2],E.fa||0);L.ell(x0+d[0]-.4,d[1]+.4,3.2,3,PIE,function(X,Y){return Y<d[1]?2:1},{});
  /* cuerpo sin cuello, panza clara */
  v=Q(-1,-6);g=L.cur(Q.po([-11.6,9,-13.4,-2,-11.4,-13.6,-5.4,-21,4,-21.6,10,-16.4,12,-4,10.4,9,0,11.6]),TOP,bola(v[0],v[1],13.6,16,0,4),{});
  q=Q(3.4,2);L.ell(q[0],q[1],7,8.4,TOP,function(X,Y){return Y<q[1]-1?5:4},{en:g});
  /* hocico, dientes de excavadora y nariz */
  if(bo>.1){q=Q(8,-4.6+bo*1.8);L.ell(q[0],q[1],4.8,1.2+bo*3.4,R.BOC,function(X,Y){return Y>q[1]+bo*1.6?2:1},{li:0})}
  w=Q(4,-9.4);q=Q(9,-9.6);v=Q(13.4,-10);L.tubo([w[0],w[1],4.7,q[0],q[1],4.3,v[0],v[1],3.3],TOP,luzT(.1,5,4,3));
  q=Q(9,-6.2);L.rec(rd(q[0]),rd(q[1]),4,bo>.3?4:3,R.DIE,function(X,Y){return X<rd(q[0])+2?2:1},{lr:R.BOC});
  q=Q(16.2,-11.2);L.ell(q[0],q[1],3,2.7,PIE,function(X,Y){return X<q[0]&&Y<q[1]?4:Y<q[1]+1?3:2},{});
  /* ojos de fondo de botella */
  if(E.x_)[[-1.4,1],[7,-1]].forEach(function(z){q=Q(z[0],-15);tache(L,q[0],q[1],2.8,z[1],TOP)});
  else if(!o.no){q=Q(-4.6,-15.6);v=Q(-11.4,-17);L.ln([q[0],q[1],v[0],v[1]],TOP,0,{en:g});[[-1,0],[7.8,1]].forEach(function(z){q=Q(z[0],-15.6);ojo(L,q[0]-3.5,q[1]-3.5,7,7,{mx:o.mx==null?1.4:o.mx,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en,iz:z[1],pa:TOP,pt:3})})}
  /* casco con lámpara: va suelto y rebota */
  q=Q(0,-19.6);var H=art(q[0]+h[0],q[1]+h[1],(E.a||0)+h[2],E.sx,E.sy);v=H(-1,-3);
  g=L.cur(H.po([-12.2,0,-12.2,-6,-7.6,-11.6,-.6,-13.2,6.8,-11.8,11.4,-6.4,12,0]),R.AMA,bola(v[0],v[1],13,11,0,4),{});
  L.poly(H.po([-3.4,-14,1.6,-14,2.6,-2,-2.4,-2]),R.AMA,function(X,Y){return H.iv(X,Y)[0]<0?5:4},{en:g});q=H(-7.4,-7.4);L.ell(q[0],q[1],1.6,2.4,R.AMA,5,{en:g});
  L.cur(H.po([-14.8,-1.6,-12,-3.2,11,-3.2,17.4,-1,16,.9,-13.6,.9]),R.AMA,function(X,Y){return H.iv(X,Y)[1]<-1.2?4:2},{});
  w=H(9.6,-7);L.ell(w[0],w[1],4.2,4.2,R.MET,function(X,Y){return X<w[0]-1?4:2},{});L.ell(w[0]+.8,w[1]+.1,2.7,2.8,R.LUZ,function(X,Y){return Y<w[1]+.6?3:2},{li:0});
  if(E.ra)rayas(L,[[6,-2.6,9.4,-4.4],[6.6,.4,11,.4],[6,3,9.4,4.6]].map(function(z){return[w[0]+z[0],w[1]+z[1],w[0]+z[2],w[1]+z[3]]}),CEN,E.ra+1);L.an=H(-1,-13);
  /* mano que rema */
  q=Q(-7.4,-5);L.tubo([q[0],q[1],3.4,(q[0]+x0+m[0])/2-1.6,(q[1]+m[1])/2+1.6,2.9,x0+m[0],m[1],2.5],TOP,luzT(.05));garra(L,x0+m[0]+1,m[1],m[2],1);
  if(!E.ai)corta(L,0)}
 if(E.cs)costra(L,E.cs[0],E.cs[1],E.cs[2],E.cs[3]);else escombro(L,E.sc||0);
 (E.ca||[]).forEach(function(z){casco(L,z[0],z[1],z[2],z[3]%2?PIS:TIE,z[3]+2)});nubes(L,E.po);if(!L.an)L.an=[0,-12]}
reg("topo",88,78,40,72,{run:8,tele:5,go:4,hit:2},{run:12,tele:9,go:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run"){var p=paso(u+.1),k=f%4,j=(k+2)%4;E={x:1.3*s,y:-1.2*sin(u*TAU-.6),a:.05+.04*s,sy:1+.035*sin(u*TAU-1),m:[-3+p[0]*8,-4.6-p[1]*5,p[1]>.1?-.3:.9],dr:[12+f%2,-5.4+f%2*.8,.16],fa:f*1.5,hd:[0,.8*sin(u*TAU-2.2),0],co:[sigue(u,.2,1.8),sigue(u,.35,2.6)],oj:{en:2},sc:u,ra:f%4<2?1:0,ca:[[26-k*2.4,-7-[0,5,7,4][k],1.7,k],[22-j*2.8,-6-[0,4,6,3][j],1.4,j+1]]}}
 else if(st==="tele")E=[{y:4,sy:.94,sx:1.05,a:.1,m:[8,-15,-.7],dr:[13,-3,.7],hd:[0,-2.4,0],oj:{en:0,my:1},ra:1},{y:14,a:.14,m:[13,-4,.5],dr:[17,3,1.2],hd:[0,-1,0],oj:{no:1},ra:1,ca:[[-20,-7,1.6,1],[21,-9,1.8,2]]},{no:1,cs:[.55,0,0]},{no:1,cs:[.98,-1,2,1],ca:[[-13,-15,1.6,1],[15,-17,1.8,2]]},{no:1,cs:[1.1,1,6,3],ca:[[-15,-19,1.7,3],[13,-13,1.5,2],[20,-12,1.4,1]]}][f];
 else if(st==="go")E=[{ai:1,ho:1,y:-13,sy:1.14,sx:.9,a:-.06,m:[-13,-31,-2.1],dr:[17,-25,-1.05],fa:1,hd:[0,-1,0],bo:.9,oj:{en:3,mx:1.6},ra:2,co:[2,5],ca:[[-19,-14,2.4,1],[20,-12,2.6,2],[-24,-6,1.8,4],[25,-22,2,3],[-14,-27,1.8,2]],po:[[-17,-3,3],[18,-3,3.2],[-22,-5,2]]},{ai:1,ho:1,y:-24,sy:1.03,a:.1,m:[-17,-36,-2.6],dr:[17,-30,-.42],fa:2.6,hd:[-1,-3,-.12],bo:1,oj:{en:3,mx:1.6},ra:2,co:[-1,2],ca:[[-27,-18,2.2,1],[27,-9,2.3,2],[-30,-6,1.7,4],[31,-20,1.8,3]],po:[[-21,-4,2.4],[22,-4,2.6]]},{y:3.4,sy:.86,sx:1.12,a:.06,m:[13,-4,.6],dr:[13,-4,.3],hd:[0,2,0],oj:{ce:.4},ca:[[-29,-3,1.8,1],[30,-3,1.8,2]],po:[[-20,-3,3.4],[22,-3,3.4],[-26,-6,2],[28,-6,2.2]]},{y:-.4,sy:1.03,sx:.99,a:.03,m:[6,-5,.6],dr:[12,-5,.18],fa:1.5,hd:[0,-1.6,0],oj:{en:2},ra:1,po:[[-27,-6,1.6],[29,-7,1.6]]}][f];
 else E=[{x:-2,y:-3,a:-.26,sy:.94,sx:1.06,m:[-15,-17,-2.4],dr:[14,-14,-.8],hd:[-5,-7,-.5],bo:.8,x_:1,co:[-2,-4],ca:[[19,-26,1.8,1],[-24,-20,1.6,2]]},{x:-1,y:0,a:-.12,m:[-11,-9,-1.8],dr:[13,-8,-.2],hd:[-2,-3,-.2],bo:.4,x_:1,co:[-1,-1]}][f];
 topo(L,E)},{cy:24});

/* ═════════ PULPO ═════════ el módem de la estación: nunca da señal, pero qué latigazos da */
function clavija(L,x,y,b,k,t){var D=art(x,y,b,k,k),g=L.poly(D.po([-2.4,-1.8,-.4,-2.9,4.8,-2.9,4.8,2.9,-.4,2.9,-2.4,1.8]),R.BLA,function(X,Y){return(X-x)*.3+Y-y<.7?(t?4:2):(t?2:1)},{});L.f(function(X,Y){return D.iv(X,Y)[0]>2.6},[x-8,y-8,x+8,y+8],R.AMA,function(X,Y){return md(fl(D.iv(X,Y)[1]+8),2)?(t?4:2):(t?2:1)},{en:g})}
function pulpo(L,E){var x0=E.x||0,Q=art(x0,-12+(E.y||0),E.a,E.sx,E.sy),q,v,g,p,i,j,o=E.oj||{},bo=E.bo||0,an=E.an||[0,0],w=E.wh,P=E.p||[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]];
 /* tentáculo: sale del cuello, se abre y repta de lado con la clavija por delante */
 function tent(bx,X,d,z,t){var b=Q(bx,-2),F=x0+X+z[0]*5,h=z[1]*3.4;L.tubo([b[0],b[1],3.1,b[0]+(F-b[0])*.42,b[1]+5-h*.5,2.8,F-d*5,-3-h*1.6,2.4,F,-2.8-h,2],R.AZU,t?luzT(0):luzT(-.2,2,2,1));clavija(L,F+d*1.4,-2.9-h,d>0?-h*.14:PI+h*.14,.86,t)}
 if(E.ba)E.ba.forEach(function(z){MB.barrido(L,z,R.AMA)});
 tent(-6,-15,-1,P[0],0);tent(2,6,1,P[1],0);tent(8,18,1,P[2],0);
 /* el cable amarillo es el que pega: sale de atrás de la cabeza */
 if(w){q=Q(9,-3);L.tubo([q[0],q[1],3.2,x0+w[0],w[1],2.9,x0+w[2],w[3],2.6,x0+w[4],w[5],2.2],R.AMA,luzT(0));clavija(L,x0+w[4],w[5],w[6],1.3,1)}
 q=Q(0,-.6);L.ell(q[0],q[1],10.4,3.6,R.AZU,1,{});
 tent(5,12,1,P[5],1);tent(-9,-21,-1,P[3],1);tent(-3,-8,-1,P[4],1);
 /* antenas: son sus orejas */
 [[-9,-18.6,-5,0],[8,-19,5,1]].forEach(function(z){var b=Q(z[0],z[1]),t=Q(z[0]+z[2]+an[z[3]],z[1]-13+ab(an[z[3]])*.3);L.tubo([b[0],b[1]+1,2.3,(b[0]+t[0])/2-an[z[3]]*.14,(b[1]+t[1])/2,2,t[0],t[1],1.7],R.GRI,luzT(0));L.ell(t[0],t[1]-.6,2,2,E.ro?R.ROS:R.CIA,function(X,Y){return X<t[0]&&Y<t[1]-.4?4:3},{})});
 /* cabeza de plástico con cara negra */
 v=Q(-1,-10);g=L.cur(Q.po([-10,0,-14,-5,-15.8,-12,-12.6,-19,-5,-22,5,-22,12.6,-19,15.8,-12,14,-5,10,0,0,1.6]),R.BLA,bola(v[0],v[1],16.6,12.8,0,4),{});
 for(i=0;i<2;i++){q=Q(-13.8,-11+i*3.4);v=Q(-11,-12+i*3.4);L.ln([q[0],q[1],v[0],v[1]],R.BLA,0,{en:g})}
 p=L.cur(Q.po([-7,-1.2,-9.4,-7,-7.8,-15.6,0,-18.4,9.4,-17.2,14.2,-10.8,12.8,-3.2,5,-.2]),R.NEG,function(X,Y){var z=Q.iv(X,Y);return z[0]*.55+z[1]<-16?2:1},{});
 for(i=0;i<3;i++){q=Q(-2.6+i*5,-15);j=E.ro?(E.le||0)%2:md((E.le||0)+i,3)<2;L.rec(rd(q[0])-1,rd(q[1])-1,3,2,E.ro?R.ROJ:[R.VER,R.AMA,R.ROS][i],j?(E.ro||i?3:4):1,{en:p})}
 /* la boca es el puerto de red: dientes de contacto dorado */
 var b4=bo*4.6;L.poly(Q.po([-3.8,-5.2,9.2,-5.2,9.2,-.4+b4,6.6,-.4+b4,6.6,1.6+b4,-1.2,1.6+b4,-1.2,-.4+b4,-3.8,-.4+b4]),R.MET,3,{});
 g=L.poly(Q.po([-2.6,-4.2,8,-4.2,8,-1.4+b4,5.4,-1.4+b4,5.4,.6+b4,0,.6+b4,0,-1.4+b4,-2.6,-1.4+b4]),R.BOC,1,{li:-1});for(i=0;i<3;i++){q=Q(-1.6+i*3.2,-4.4);L.rec(rd(q[0]),rd(q[1]),2,2+(bo>.4?1:0),R.AMA,i?3:4,{en:g})}
 [[-2.4,1],[6.6,-1]].forEach(function(z){q=Q(z[0],-8.8);if(E.x_)nock(L,q[0],q[1],2.5,z[1]);else ojo(L,q[0]-3.5,q[1]-3.5,7,7,{mx:o.mx==null?1.4:o.mx,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en,iz:z[1]<0?1:0,pa:R.NEG,pt:3})});
 L.an=Q(0,-22);
 for(j=0;j<(E.on||0);j++){for(v=[],i=0;i<5;i++)v.push(x0+cos(-2.3+i*.365)*(5+j*3.6),-37+sin(-2.3+i*.365)*(5+j*3.6));L.ln(v,R.CIA,4,{fx:1})}
 if(E.im)MB.destello(L,E.im[0],E.im[1],E.im[2],E.im[3],6,3,CEN);rayas(L,E.ch,CEN,3);(E.ca||[]).forEach(function(z){casco(L,z[0],z[1],z[2],PIS,z[3])})}
reg("pulpo",100,66,36,61,{run:8,tele:5,go:4,hit:2},{run:12,tele:9,go:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*2,sy:.96+.07*b,sx:1.03-.05*b,a:.04*s,p:[.5,.08,.62,0,.55,.12].map(function(k){return paso(u+k)}),an:[sigue(u*2,.2,1.8)-1.4,sigue(u*2,.27,1.8)-1.6],le:f>>1,oj:{en:2},wh:[21+sigue(u,.1,1),-8-b,29+sigue(u,.25,1.6),-14-b*1.4,25+sigue(u,.4,2.6),-23-sigue(u,.4,1.6),-2.4]};
 else if(st==="tele")E=[{y:1,sy:.95,sx:1.03,le:0,ro:1,oj:{en:-2,mx:1},an:[-1,1],wh:[24,-20,22,-34,11,-39,3]},{y:2,sy:.9,sx:1.06,a:-.08,le:1,ro:1,oj:{en:3},an:[-3,3],on:1,wh:[24,-25,16,-43,-2,-45,2.8]},{y:2.6,sy:.87,sx:1.08,a:-.12,le:0,ro:1,oj:{en:3},an:[-4,4],on:2,wh:[23,-27,12,-48,-10,-45,2.6]},{x:-1,y:2.8,sy:.86,sx:1.09,a:-.13,le:1,ro:1,oj:{en:4},an:[-5,3],on:1,wh:[23,-28,11,-50,-12,-44,2.4],ch:[[-22,-47,-25,-50],[-23,-41,-27,-40],[-17,-50,-17,-54]]},{x:0,y:2.4,sy:.88,sx:1.08,a:-.11,le:0,ro:1,oj:{en:4},an:[-3,5],on:2,wh:[23,-27,13,-48,-10,-47,2.7],ch:[[-20,-51,-22,-55],[-21,-44,-26,-45]]}][f];
 else if(st==="go")E=[{x:4,y:-2,sy:1.08,sx:.97,a:.16,bo:1,le:1,ro:1,oj:{en:3,mx:2},an:[-6,-5],p:[[-.6,0],[0,0],[.6,0],[-.8,0],[0,0],[.6,0]],ba:[[-14,-46,.6,4,-55,2.4,23,-50,3.8,37,-36,4.6]],wh:[21,-24,30,-33,39,-27,.7]},{x:5,y:1.4,sy:.93,sx:1.05,a:.13,bo:.6,le:0,ro:1,oj:{en:3,mx:2,ce:.2},an:[-4,-3],p:[[-.6,0],[0,0],[.6,0],[-.8,0],[0,0],[.6,0]],ba:[[14,-53,.5,33,-44,2.4,46,-26,4,48,-9,4.4]],wh:[20,-13,30,-13,38,-6,.45],im:[46,-4,9,6],ca:[[38,-14,1.6,1],[53,-13,1.8,2]]},{x:2.4,y:.6,sy:.97,a:.04,bo:.1,le:1,oj:{en:3},an:[2,2.4],wh:[20,-7,27,-5,34,-4,.1],ca:[[46,-3,1.4,1]]},{x:.6,y:-.6,sy:1.02,le:2,oj:{en:2},an:[.6,.6],wh:[21,-8,29,-12,27,-20,-2.1]}][f];
 else E=[{x:-3,y:-2,sy:.92,sx:1.07,a:-.26,bo:.9,le:0,ro:1,x_:1,an:[6,5],p:[[.2,.6],[1,1.4],[1.2,2],[.2,0],[.8,1],[1.4,2]],wh:[23,-20,31,-27,28,-36,-2.1],ch:[[-16,-44,-19,-48],[19,-46,22,-50]]},{x:-1.4,y:0,sy:.98,a:-.12,bo:.4,le:1,ro:1,x_:1,an:[3,3],p:[[0,0],[.4,.4],[.8,.8],[0,0],[.3,.2],[.8,.8]],wh:[22,-12,30,-18,28,-27,-2.2]}][f];
 pulpo(L,E)},{cy:20});

/* ═════════ TANQUE ═════════ la caja fuerte de la taquilla se salió caminando y agarró de escudo una puerta de vagón */
var CAJ=["#0b1e26","#1b4146","#2f6c66","#55a08a","#9ad8b2","#e4ffe4"];
function tanque(L,E){var x0=E.x||0,Q=art(x0,-12+(E.y||0),E.a,E.sx,E.sy),q,v,g,i,s=E.es||[0,0,0],m=E.m||[-19,-9],o=E.oj||{},ce=E.ce||0;
 function pierna(bx,z,t){var h=Q(bx,-3),X=x0+bx+z[0],Y=-z[1];L.tubo([h[0],h[1],5.2,(h[0]+X)/2+1.2,(h[1]+Y-4)/2,4.8,X,Y-4,4.4],R.MET,t?luzT(0,4,3,2):luzT(-.2,2,2,1));L.poly([X-6.4,Y+.4,X-6.4,Y-3,X-3.6,Y-5.4,X+4,Y-5.4,X+7.8,Y-2.4,X+8,Y+.4],R.GRI,function(x,y){return y<Y-3.4?(t?4:3):x<X+2?(t?3:2):(t?2:1)},{})}
 pierna(8,E.p[0],0);pierna(-7,E.p[1],1);
 /* caja, puerta con volante y remaches */
 g=L.poly(Q.po([-15.6,-3,-15.6,-27,-13,-30,13,-30,15.6,-27,15.6,-3,13,0,-13,0]),CAJ,function(x,y){var z=Q.iv(x,y);return z[1]<-28.2?5:z[1]<-26.6||z[0]<-13?4:z[1]>-2.4?1:z[0]>12.6?2:3},{});
 g=L.poly(Q.po([-11.6,-4.2,-11.6,-24.8,-9.8,-26.4,9.8,-26.4,11.6,-24.8,11.6,-4.2,9.8,-2.6,-9.8,-2.6]),CAJ,function(x,y){var z=Q.iv(x,y);return z[1]<-24.8||z[0]<-10?4:z[1]>-4.2||z[0]>10?2:3},{});
 [[-14.4,-21],[-14.4,-9]].forEach(function(z){q=Q(z[0],z[1]);L.rec(rd(q[0]-1),rd(q[1]-2),4,4,R.MET,function(x,y){return y<q[1]-.6?4:2},{})});
 q=Q(0,-8.4);L.ell(q[0],q[1],5,4.9,ORO,function(x,y){var k=x+y-q[0]-q[1];return k<-1.6?3:k<3?2:1},{});v=E.vo||0;L.ell(q[0],q[1],3.1,3,ORO,1,{li:0});L.ln([q[0]-cos(v)*2.4,q[1]-sin(v)*2.4,q[0]+cos(v)*2.4,q[1]+sin(v)*2.4],ORO,3,{});
 /* mirilla: hay alguien adentro */
 L.poly(Q.po([-8.8,-14.2,-8.8,-23.8,10.8,-23.8,10.8,-14.2]),R.NEG,1,{li:0});q=Q(1.6+(o.mx==null?1.6:o.mx)*.7,-18.8);
 if(E.x_)nock(L,q[0],q[1],3.4,1);else ojo(L,q[0]-5,q[1]-4,10,8,{ir:R.ROJ,pw:5,ph:6,mx:o.mx==null?1.6:o.mx,my:o.my||0,ce:o.ce});
 L.poly(Q.po([-11,-26,12.6,-24.8+ce,12.6,-21+ce,-11,-22.8+ce*.4]),CAJ,function(x,y){var z=Q.iv(x,y);return z[1]<-23.6+ce*(z[0]+11)/23.6?5:3},{});L.an=Q(-2,-30);
 /* brazo y puerta */
 var S=art(x0+20+s[0],-21+(E.y||0)*.5+s[1],(E.a||0)*.7+s[2]),bb=[x0+s[0]-6,-54,x0+s[0]+46,6];q=Q(12,-9);v=S(-2,4);L.tubo([q[0],q[1],3.6,(q[0]+v[0])/2,(q[1]+v[1])/2+2.4,3.2,v[0],v[1],3],R.MET,luzT(0));
 g=L.poly(S.po([-7.4,18.6,-7.4,-17.4,-4.8,-20,5,-20,7.6,-17.4,7.6,18.6,6.2,20,-6,20]),R.NAR,function(x,y){var z=S.iv(x,y);return z[0]<-5.4||z[1]<-18.4?4:z[0]<3?3:2},{});
 L.f(function(x,y){return S.iv(x,y)[0]>5.4},bb,R.NEG,function(x,y){return S.iv(x,y)[0]>6.6?1:3},{en:g});
 L.f(function(x,y){var z=S.iv(x,y);return z[0]<5.4&&z[1]>.4&&z[1]<3.6},bb,R.BLA,function(x,y){return S.iv(x,y)[0]<-5?4:3},{en:g});
 L.f(function(x,y){var z=S.iv(x,y);return z[0]<5.4&&z[1]>12.6&&z[1]<18.4},bb,function(x,y){var z=S.iv(x,y);return md(z[0]+z[1],6)<3?R.AMA:R.NEG},2,{en:g});
 L.poly(S.po([-5,-4,-5,-13.6,-3,-15.8,1.8,-15.8,3.8,-13.6,3.8,-4,1.8,-2.4,-3,-2.4]),R.AZU,function(x,y){var z=S.iv(x,y),k=z[0]*1.1+z[1];return k>-13&&k<-9?4:z[1]<-9.4?1:2},{});
 L.ln(S.po([-4.4,10.4,-2,6.2,0,10,2.6,5.6]),R.ROS,3,{en:g});
 /* el otro puño le ayuda a cargar tanto fierro */
 q=Q(-14.6,-17);v=[x0+m[0],m[1]];L.tubo([q[0],q[1],4,(q[0]+v[0])/2-2,(q[1]+v[1])/2,3.6,v[0],v[1]-3,3.2],R.MET,luzT(0));L.ell(q[0],q[1]-.6,4.8,4.5,CAJ,bola(q[0],q[1]-.6,5,4.7,0,4),{});g=L.cur([v[0]-5,v[1]+3,v[0]-5.4,v[1]-2,v[0]-2,v[1]-4.4,v[0]+3.4,v[1]-3.8,v[0]+5.2,v[1],v[0]+4,v[1]+3.4],R.GRI,bola(v[0],v[1],5.6,4.6,0,4),{});L.ln([v[0]+1,v[1]-1,v[0]+1,v[1]+2],R.GRI,1,{en:g});L.ln([v[0]+3,v[1]-1,v[0]+3,v[1]+2],R.GRI,1,{en:g});
 nubes(L,E.po);(E.ca||[]).forEach(function(z){casco(L,z[0],z[1],z[2],PIS,z[3])});rayas(L,E.ra,CEN,2);(E.mo||[]).forEach(function(z){L.ell(z[0],z[1],2.7,2.6,ORO,function(x,y){return x+y<z[0]+z[1]?3:2},{})})}
reg("tanque",98,60,38,55,{run:8,ata:6,hit:2},{run:10,ata:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),k=f%4;
 if(st==="run"){function z(o){var q=paso(u+o);return[q[0]*4,q[1]*4.6]}E={y:[2,.8,-1.2,-.2][k],sy:[.95,.985,1.02,1][k],sx:[1.03,1.01,.99,1][k],a:-.05*cos(u*TAU),p:[z(.5),z(0)],es:[.5*s,[-.6,2,.6,-1.2][k],.03*[0,1,-1,0][k]],m:[-20+3*s,[-7.4,-8,-10,-9.4][k]],vo:fl(f/4)*PI/3+(k===0?.5:0),ce:k===0?1:0,oj:{my:k===0?1:0},po:k<2?(f<4?[[8+k*4,-1.8-k*2,3.4-k*.8],[-15-k*4,-1.8-k*2,3.2-k*.8]]:[[30+k*4,-1.8-k*2,3.4-k*.8],[1-k*3,-1.6-k*1.6,2.8-k*.8]]):[],ca:k===0?[]:k===1?[[f<4?12:29,-6,1.4,3]]:k===2?[[f<4?13:30,-4,1.4,3]]:[]}}
 else if(st==="ata")E=[{x:-2,y:1.8,sy:.95,sx:1.03,a:-.06,es:[-3,-2,-.06],m:[-17,-12],ce:2,p:[[1,0],[-1,0]]},{x:-3.4,y:2.8,sy:.92,sx:1.05,a:-.12,es:[-4,-9,-.16],m:[-16,-15],ce:3,p:[[2,3.4],[-1,0]]},{x:6,y:-1,sy:1.03,a:.14,es:[7,-3,.2],m:[-26,-17],ce:1,p:[[7,1],[-6,0]],ra:[[-26,-36,-17,-36],[-30,-28,-21,-28]]},{x:7,y:2,sy:.94,sx:1.04,a:.1,es:[8,2,.12],m:[-22,-8],ce:3,p:[[6,0],[-6,0]],po:[[45,-2.4,3.4],[50,-5,2.2],[24,-2,2.8],[-10,-2,2.4]],ca:[[47,-13,2,1],[52,-9,1.6,2],[41,-8,1.5,4]]},{x:4,y:.6,a:.03,es:[3,1,.04],m:[-20,-8],ce:2,p:[[3,0],[-3,0]],po:[[49,-6,1.8],[43,-3,1.6]]},{x:1.4,y:-.6,es:[.6,-1.2,0],m:[-19,-10],p:[[1,0],[-1,0]]}][f];
 else E=[{x:-3,y:-1,a:-.17,es:[4,-4,.24],m:[-26,-20],x_:1,p:[[3,4],[0,0]],ce:-1.6,mo:[[-8,-50],[2,-47],[-25,-36]],ra:[[34,-46,38,-50],[37,-38,42,-39]]},{x:-1.6,y:.8,a:-.07,es:[1.4,1,.08],m:[-22,-12],x_:1,p:[[1,0],[0,0]],ce:-.6,mo:[[-30,-24],[-14,-46]]}][f];
 tanque(L,E)},{cy:16});

/* ═════════ CURITA ═════════ botiquín de estación: siempre va tarde a curar a otro bug */
function curita(L,E){var x0=E.x||0,Q=art(x0,-8+(E.y||0),E.a,E.sx,E.sy),q,v,g,o=E.oj||{},j=E.je||[22,-14,-.3,0],h=E.hd||[0,0,0],S=art(x0+j[0],j[1],j[2]),pl=j[3]||0,bo=E.bo||0,br=E.br||[-4,4],bb=[x0-26,-48,x0+26,2];
 function pie(bx,z,t){var u=Q(bx,-1),X=x0+bx+z[0]*5.2,Y=-1.4-z[1]*4.8;pata(L,u[0],u[1],X,Y-.6,8.6,1.9,1.7,R.ROS,t?luzT(0):1,1);L.cur([X-2.8,Y+1.8,X-3,Y-1.2,X+.6,Y-2,X+4.4,Y+.2,X+4.2,Y+1.8],R.BLA,function(x,y){return y<Y?(t?4:2):(t?2:1)},{})}
 pie(5,E.p[0],0);L.tubo([].concat(Q(2.4,-15),1.7,Q(3,-21.4),1.7,Q(9.8,-21.4),1.7,Q(10.4,-15),1.7),R.GRI,luzT(0));
 /* jeringa de jugo verde, siempre por delante */
 q=S(-7,0);v=S(-12+pl,0);L.tubo([q[0],q[1],1.1,v[0],v[1],1.1],R.MET,3);L.poly(S.po([-14+pl,-3.6,-12+pl,-3.6,-12+pl,3.6,-14+pl,3.6]),R.MET,function(x,y){return S.iv(x,y)[1]<0?4:3},{});
 q=S(9.6,0);v=S(16,0);L.ln([q[0],q[1],v[0],v[1]],R.MET,4,{});L.poly(S.po([6.4,-2,10,-1.4,10,1.4,6.4,2]),R.MET,3,{});
 g=L.poly(S.po([-7,-3.9,7,-3.9,7,3.9,-7,3.9]),R.CIA,function(x,y){return S.iv(x,y)[1]<-2.4?5:4},{});L.f(function(x,y){var z=S.iv(x,y);return z[0]>-6.4+pl&&z[0]<6&&ab(z[1])<3},[x0+j[0]-10,j[1]-10,x0+j[0]+10,j[1]+10],R.VER,function(x,y){var z=S.iv(x,y);return z[1]<-1.4?5:md(z[0]*1.2+(E.bu||0),5)<1.6&&ab(z[1])<1?5:z[1]<1.4?3:2},{en:g});
 L.poly(S.po([-8.4,-5.2,-6.4,-5.2,-6.4,5.2,-8.4,5.2]),R.BLA,function(x,y){return S.iv(x,y)[1]<0?4:2},{});
 q=Q(11,-5);v=S(-1.6,3.6);L.tubo([q[0],q[1],2.1,(q[0]+v[0])/2+.6,(q[1]+v[1])/2+2.6,1.9,v[0],v[1],1.8],R.ROS,luzT(-.1,3,2,1));L.ell(v[0],v[1]-.6,3,2.7,R.BLA,function(x,y){return y<v[1]-.6?4:2},{});
 /* caja con tapa rosa, broches y curita */
 g=L.poly(Q.po([-13,-1.6,-13,-15.6,-11.4,-17.2,11.4,-17.2,13,-15.6,13,-1.6,11.4,0,-11.4,0]),R.BLA,function(x,y){var z=Q.iv(x,y);return z[0]<-11?4:z[1]>-1.8?1:z[0]>10.4?2:3},{});
 L.f(function(x,y){return Q.iv(x,y)[1]<-11.6},bb,E.ta?R.BOC:R.ROS,function(x,y){var z=Q.iv(x,y);return E.ta?1:z[1]<-15.6?4:z[1]>-12.8||z[0]>10.4?2:3},{en:g});
 if(E.ta){q=Q(-12.4,-13);var T=art(q[0],q[1],(E.a||0)-E.ta);L.poly(T.po([0,0,0,-4.4,1.6,-6,23,-6,24.6,-4.4,24.6,0]),R.ROS,function(x,y){return T.iv(x,y)[1]<-4.2?4:3},{})}else[-10.4,9.6].forEach(function(z){q=Q(z,-11.8);L.rec(rd(q[0])-1,rd(q[1])-1,3,3,R.AMA,function(x,y){return y<rd(q[1])?4:2},{})});
 /* cara de apurado: dientes apretados */
 q=Q(1.4,-3);if(bo>.1){L.ell(q[0],q[1]+bo*.6,3.6+bo*1.4,1+bo*3,R.BOC,function(x,y){return y>q[1]+bo*1.6?2:1},{li:0});L.rec(rd(q[0])-3,rd(q[1]-bo*2),6,2,R.DIE,2,{li:-1})}else L.rec(rd(q[0])-5,rd(q[1])-2,11,4,R.DIE,function(x,y){return md(fl(x)-rd(q[0])+5,3)===2?0:y<rd(q[1])?2:1},{lr:R.BOC});
 [[-3.6,1],[5.4,-1]].forEach(function(z){q=Q(z[0],-9.8);if(E.x_)tache(L,q[0],q[1],2.8,z[1],R.BLA);else ojo(L,q[0]-3.5,q[1]-3.5,7,7,{mx:o.mx==null?1:o.mx,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en==null?-3:o.en,iz:z[1]<0?1:0,pa:R.ROS,pt:3})});
 /* gorrito con su más verde */
 q=Q(-4.4,-16.4);var C=art(q[0]+h[0],q[1]+h[1],(E.a||0)-.1+h[2]);g=L.poly(C.po([-6.8,0,-8.4,-6.4,-4,-9.4,4.4,-9.4,8.6,-6.4,7,0]),R.BLA,function(x,y){var z=C.iv(x,y);return z[1]>-1.6?2:z[0]<4?4:3},{});q=C(.2,-5.4);L.rec(rd(q[0])-3,rd(q[1])-1,6,2,R.VER,2,{en:g});L.rec(rd(q[0])-1,rd(q[1])-3,2,6,R.VER,2,{en:g});L.an=C(0,-9.4);
 pie(-5,E.p[1],1);
 /* brazo libre: bracea */
 q=Q(-10.6,-5.6);v=Q(-10.6+br[0],-5.6+br[1]);L.tubo([q[0],q[1],2.2,(q[0]+v[0])/2-1,(q[1]+v[1])/2+1,2,v[0],v[1],1.8],R.ROS,luzT(.05));L.ell(v[0],v[1],3,2.8,R.BLA,function(x,y){return x+y<v[0]+v[1]+.6?4:2},{});
 gotas(L,E.su,R.CIA);if(E.sp){v=S(16,0);L.tubo([v[0],v[1],1.2,v[0]+3,v[1]-8,2.2,v[0]+10,v[1]-13,3,v[0]+18,v[1]-9,2],R.VER,luzT(0,5,4,3),{fx:1})}
 gotas(L,E.gv,R.VER);(E.ma||[]).forEach(function(z){mas(L,z[0],z[1],z[2],R.VER,z[2]>2?4:3)});
 (E.ve||[]).forEach(function(z){L.tubo([z[0]+1,z[1]+2,1.5,z[0]+6,z[1]+5,1.5,z[0]+9,z[1]+9,1.3,z[0]+13,z[1]+10,1],R.BLA,3,{});L.ell(z[0],z[1],3.8,3.6,R.BLA,function(x,y){return x+y<z[0]+z[1]?4:2},{});L.rec(rd(z[0])-1,rd(z[1])-1,2,2,R.BLA,0,{})})}
reg("curita",92,66,32,61,{run:8,go:4,hit:2},{run:15,go:11,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s),k=f%4,j=(k+2)%4;
 if(st==="run")E={y:-b*3,sy:.95+.08*b,sx:1.03-.05*b,a:.1+.04*s,p:[paso(u+.5),paso(u)],hd:[-.6-sigue(u*2,.2,.6),-.4-sigue(u*2,.3,1.4),-.05],je:[22+s,-14-b*1.6,-.28+.07*sin(u*TAU*2-1),0],br:[-4-4.6*s,3.6-ab(s)*1.6],bu:f*1.25,oj:{mx:f===5||f===6?-2:1},su:[[-17-k*3.4,-25-[0,2.4,2,-1][k],1.5],[-16-j*3.4,-19-[0,2,1.4,-1.4][j],1.2]]};
 else if(st==="go")E=[{y:-4,sy:1.1,sx:.95,a:-.08,p:[[.7,.5],[-.5,.2]],je:[20,-21,-1.05,6],hd:[0,-2,.1],br:[-5,-6],bo:1,oj:{en:0,my:-1},sp:1,gv:[[23,-51,1.4],[49,-42,1.6]],ma:[[12,-46,2],[42,-36,2]]},{y:1,sy:.92,sx:1.06,a:-.16,p:[[.7,0],[-.3,0]],je:[18,-17,-1.2,6.4],hd:[-1,1,-.1],br:[-5,1],bo:.5,oj:{en:0,ce:.3},gv:[[30,-42,1.3],[50,-29,1.5]],ma:[[38,-45,3],[19,-50,2],[47,-36,3]]},{y:.4,sy:.97,sx:1.02,a:-.03,p:[[.4,0],[-.3,0]],je:[20,-15,-.7,3],hd:[0,-1.4,.05],br:[-4,4],oj:{en:-1},ma:[[40,-50,3],[50,-41,2]]},{y:-.6,sy:1.03,p:[[.2,0],[-.2,0]],je:[21.6,-14,-.4,1],hd:[0,.6,0],br:[-3.4,4.4],ma:[[41,-54,2]]}][f];
 else E=[{x:-2,y:-4,sy:.92,sx:1.06,a:-.24,p:[[1,1],[.2,.5]],ta:1.1,x_:1,bo:.9,je:[21,-21,-.9,0],hd:[10,-11,.6],br:[-6,-6],ve:[[-22,-40]],gv:[[33,-38,1.4]]},{x:-1,y:-.4,sy:.98,a:-.1,p:[[.6,.3],[0,0]],ta:.5,x_:1,bo:.4,je:[22,-16,-.5,0],hd:[6,-7,.3],br:[-5,-1],ve:[[-26,-27]]}][f];
 curita(L,E)},{cy:20.8});

/* ═════════ TORNIQUETE ═════════ poli de estación: sin boleto no pasa nadie, y tiene tres brazos para cumplirlo */
function guante(L,x,y,k,t){L.ell(x-4.4*k,y+.4*k,1.8*k,2.4*k,R.BLA,t?3:2,{});var g=L.cur([x-3.2*k,y+3.6*k,x-4*k,y-1*k,x-3.8*k,y-5*k,x-1.6*k,y-6.6*k,x+1.8*k,y-6.6*k,x+4.4*k,y-5*k,x+4.6*k,y-.6*k,x+3.4*k,y+3.6*k],R.BLA,function(X,Y){return Y<y-1*k&&X<x+1.6?(t?4:3):Y<y+1.8*k?(t?3:2):(t?2:1)},{});[-1.4,1.6].forEach(function(d){L.ln([x+d,y-6*k,x+d,y-3*k],R.BLA,t?1:0,{en:g})})}
function torni(L,E){var x0=E.x||0,Q=art(x0,-4,E.a,E.sx,E.sy),q,v,g,dr=E.dr||0,o=E.oj||{},h=E.hd||[0,0,0],A=[0,1,2].map(function(k){var t=(E.th||0)+k*TAU/3;return{k:k,c:cos(t),s:sin(t)}}).sort(function(a,b){return a.s-b.s});
 function brazo(z){var t=z.s>-.1,u=Q(z.c*7,-8.6+z.s*2),v=Q(z.c*22,-8.6+z.s*7);v[1]+=dr*(1+z.k*.6);L.tubo([u[0],u[1],2.5,(u[0]+v[0])/2,(u[1]+v[1])/2-(dr?1.4:0),2.4,v[0],v[1],2.3],R.MET,t?luzT(0):luzT(-.2,3,2,1));L.ell(v[0]+z.c*.4,v[1],2.9,3.2,R.AMA,t?3:2,{});
  if(z.k===0){var X=v[0]+z.c*5.4,Y=v[1]-3+z.s,r=t?6.6:5.8;g=L.ell(X,Y,r,r,R.ROJ,function(x,y){return x+y<X+Y-4?4:x+y<X+Y+5?3:2},{});L.rec(rd(X)-4,rd(Y)-1,8,3,R.BLA,t?3:2,{en:g})}else guante(L,v[0]+z.c*3.6,v[1]-1.4+z.s,t?1.08:.94,t)}
 A.forEach(function(z){if(z.s<=-.1)brazo(z)});
 /* base atornillada, uniforme y cubo de los brazos */
 g=L.poly([x0-12.6,.8,x0-11.8,-3.4,x0-8.4,-5.6,x0+8.4,-5.6,x0+11.8,-3.4,x0+12.6,.8],R.GRI,function(x,y){return y<-3.6?4:x<x0-3?3:2},{});L.rec(rd(x0)-9,-2,2,2,R.GRI,5,{en:g});L.rec(rd(x0)+7,-2,2,2,R.GRI,4,{en:g});
 L.poly(Q.po([-7.4,1,-9.4,-8,-9,-16.6,9,-16.6,9.4,-8,7.4,1]),R.AZU,function(x,y){var z=Q.iv(x,y)[0]/9;return z<-.55?3:z<.3?2:1},{});
 q=Q(0,-8.6);L.ell(q[0],q[1],10.8,3.8,R.MET,function(x,y){return y<q[1]-1.4?4:y<q[1]+1.4?(x<q[0]?3:2):1},{});
 /* cara de fierro, bigote y silbato */
 v=Q(-1,-20);g=L.cur(Q.po([-8.6,-14.6,-10.6,-20,-10,-27.6,10.4,-27.6,11.8,-20.6,10,-14.6,4,-12.8,-4,-12.8]),R.MET,bola(v[0],v[1],12,9,.05,4),{});
 [[-2.6,1],[5.8,-1]].forEach(function(z){q=Q(z[0],-22);if(E.x_)tache(L,q[0],q[1],2.4,z[1],R.MET);else ojo(L,q[0]-3,q[1]-3,6,6,{mx:o.mx||0,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en==null?2:o.en,iz:z[1]<0?1:0,pa:R.MET,pt:3})});
 if(E.si!==0){q=Q(11.4,-13);L.poly(Q.po([3.4,-14.8,10,-15,10,-12.6,3.4,-12.4]),ORO,3,{});L.ell(q[0],q[1],3,2.8,ORO,function(x,y){return x+y<q[0]+q[1]?3:2},{});L.rec(rd(q[0]),rd(q[1])-2,2,1,ORO,0,{});if(E.pi)rayas(L,[[4,-3,8,-5.4],[5,-.4,9.6,-.4],[4,2.4,8,4.4]].map(function(z){return[q[0]+z[0],q[1]+z[1],q[0]+z[2],q[1]+z[3]]}),CEN,3)}
 else{q=Q(3,-14);L.ell(q[0],q[1],2.6,2.2,R.BOC,1,{li:0})}
 L.cur(Q.po([-8,-14,-5.6,-18,0,-19,2,-17.8,4,-19,9.4,-17.8,12,-14.2,8,-14.8,3.6,-15.2,2,-16.2,.4,-15.2,-4,-14.6]),R.CAF,function(x,y){return y<v[1]+3.4?2:1},{});
 /* gorra con placa: cada brazo que pasa se la mueve */
 q=Q(0,-26.6);var C=art(q[0]+h[0],q[1]+h[1],(E.a||0)+h[2]);v=C(-1,-6);g=L.cur(C.po([-11.8,-2.6,-14.4,-7.4,-10,-11.6,-1,-12.8,9,-12,14.8,-8,12.4,-2.6]),R.AZU,bola(v[0],v[1],15,8,-.1,3),{});
 L.poly(C.po([-11.4,.8,-11.8,-3.8,12,-3.8,11.8,.8]),R.AZU,function(x,y){return C.iv(x,y)[1]<-2.2?1:0},{});L.f(function(x,y){var z=C.iv(x,y);return z[1]>-2&&z[1]<-.4&&ab(z[0])<11},[v[0]-20,v[1]-16,v[0]+20,v[1]+16],ORO,2,{en:L.capa(C(-6,-1)[0],C(-6,-1)[1])});
 L.cur(C.po([-2,-.2,10,-1.2,17.4,1.4,16,3.2,7,2.6,-2,2]),R.NEG,function(x,y){return C.iv(x,y)[1]<.6?3:2},{});
 q=C(3,-7);L.poly([q[0],q[1]-4,q[0]+3.6,q[1]-1.8,q[0]+2.6,q[1]+2.6,q[0],q[1]+4,q[0]-2.6,q[1]+2.6,q[0]-3.6,q[1]-1.8],ORO,function(x,y){return x+y<q[0]+q[1]?3:2},{});L.rec(rd(q[0])-1,rd(q[1])-1,2,2,ORO,1,{});L.an=C(0,-12.8);
 A.forEach(function(z){if(z.s>-.1)brazo(z)});rayas(L,E.ra,CEN,3);if(E.sl)L.ell(E.sl[0],E.sl[1],3,2.8,ORO,function(x,y){return x<E.sl[0]?3:2},{})}
reg("torniquete",84,64,41,57,{run:8,hit:2},{run:10,hit:10},function(L,st,f,n){var u=f/n,t=u*TAU,E;
 if(st==="run")E={th:t,x:-.7*cos(t),a:.03*sin(t),sy:1+.02*sin(t*3),hd:[0,-.8-.9*sin(t*3+.6),.05*sin(t*3)],oj:{mx:1.5*cos(t+(f<3||f>6?0:f<6?-TAU/3:-TAU*2/3)),en:2},pi:f%4<2};
 else E=[{th:.5,x:-2,a:-.2,sy:.96,dr:3,x_:1,si:0,hd:[-6,-8,-.6],sl:[18,-32],ra:[[-20,-44,-24,-48],[16,-42,20,-46]]},{th:.8,x:-1,a:-.09,dr:2,x_:1,si:0,hd:[-3,-3,-.26],sl:[23,-14]}][f];
 torni(L,E)},{gira:1});

/* ═════════ BOLETO ═════════ boleto doblado como avión y con ínfulas de piloto: bufanda del talón arrancado y ala con filo de navaja */
function pico4(L,x,y,n){x=rd(x);y=rd(y);for(var i=-n;i<=n;i++){L.pt(x+i,y,CEN,ab(i)>1?1:3,{fx:1});L.pt(x,y+i,CEN,ab(i)>1?1:3,{fx:1})}L.rec(x-1,y-1,3,3,CEN,2,{fx:1});L.pt(x,y,CEN,4,{fx:1})}
function boleto(L,E){var x0=E.x||0,P=art(x0,-15+(E.y||0),E.a,E.sx,E.sy),q,v,g,i,al=E.al==null?.8:E.al,aw=E.aw==null?.7:E.aw,o=E.oj||{},bo=E.bo||0,bu=E.bu||[0,0,0,0],ar=E.ar||0,A,bb=[x0-34,-44,x0+34,6];
 /* papel arrugado: cada esquina se le va para donde quiere */
 function pp(a){return P.po(ar?a.map(function(z,k){return z+(hh(k,a.length,3)-.5)*5*ar}):a)}
 function pierna(bx,z,t){if(E.vo){q=P(bx-2,3);v=P(bx-10,6+(t?2:0));L.tubo([q[0],q[1],1.4,v[0],v[1],1.2],R.CRE,t?3:1);return}
  var h=P(bx,3),X=x0+bx+z[0]*3,Y=-1-z[1]*4;pata(L,h[0],h[1],X,Y-.6,9,1.4,1.3,R.CRE,t?luzT(0):1,-1);L.poly([X-2.2,Y+1.6,X-1,Y-2,X+1.4,Y-1.4,X+5,Y+1.6],R.ROJ,function(x,y){return y<Y?(t?4:2):(t?3:1)},{})}
 /* ala lejana, bufanda y pata lejana */
 L.poly(pp([15,-1,-11,-4,-12,-4-14*al]),R.CRE,function(x,y){return P.iv(x,y)[0]<-8?1:2},{});
 pierna(0,E.p?E.p[0]:[0,0],0);
 q=P(-1,-3);L.tubo([q[0],q[1],2.6,q[0]-7+bu[0]*.5,q[1]-2.6+bu[1]*.5,2.3,q[0]-14+bu[0],q[1]-1.6+bu[1],2.3,q[0]-20+bu[2],q[1]-3+bu[3],1.9],R.ROJ,luzT(0));
 /* quilla y quijada */
 L.poly(pp([17,.6,-12,-4,-13,3,-7,7.4,3,5]),R.CRE,function(x,y){return P.iv(x,y)[1]>3?1:2},{});
 pierna(-6,E.p?E.p[1]:[0,0],1);
 if(bo>.1){L.poly(pp([15,1.4,2,1.6,3,4+bo*4,7,4.6+bo*4.4]),R.BOC,function(x,y){return P.iv(x,y)[1]>3+bo*2?2:1},{li:0});L.poly(pp([13,2.6+bo*4,2,3+bo*4.4,4,6+bo*4.6]),R.CRE,2,{})}
 /* ala de navaja: orilla de acero, banda magnética y corte dentado */
 A=[17,0,-12,-2.4];for(i=1;i<4;i++)A.push(-12.6-i*.7-(i%2?1.8:0),-2.4+15*aw*i/4);A.push(-15,-2.4+15*aw);
 g=L.poly(pp(A),R.CRE,function(x,y){var z=P.iv(x,y);return aw<0?(z[0]>4?3:2):z[1]<1?4:3},{});
 L.f(function(x,y){var z=P.iv(x,y);return z[0]>-10.4&&z[0]<-6.2},bb,R.CAF,function(x,y){return P.iv(x,y)[0]<-9?2:1},{en:g});L.f(function(x,y){var z=P.iv(x,y);return z[0]>-4.6&&z[0]<-2.4},bb,R.ROJ,3,{en:g});
 q=P(16.4,.2);v=P(-14.6,-2.4+14.6*aw);if(!ar)L.ln([q[0],q[1],v[0],v[1]],R.MET,function(t){return md(t*3+(E.fi||0),1.4)<.5?5:4},{});
 if(bo<=.1){q=P(5,1);v=P(13,.8);dientes(L,q[0],q[1],v[0],v[1],3,2.8,1)}else{q=P(4,1.2);v=P(14,1);dientes(L,q[0],q[1],v[0],v[1],4,3,1)}
 /* ojos en la cabina */
 [[2,-5,1],[9,-4.4,-1]].forEach(function(z){q=P(z[0],z[1]);if(E.x_){L.ell(q[0],q[1],3.6,3.4,R.CRE,4,{});tache(L,q[0],q[1],2,z[2],R.CRE)}else ojo(L,q[0]-3,q[1]-3.5,6,7,{mx:o.mx==null?1:o.mx,my:o.my||0,pw:2,ph:4,ce:o.ce,en:o.en==null?2:o.en,iz:z[2]<0?1:0,pa:R.CRE,pt:3})});L.an=P(2,-9);
 rayas(L,E.ra,CEN,3);if(E.br)pico4(L,E.br[0],E.br[1],E.br[2]);nubes(L,E.po);(E.tr||[]).forEach(function(z){L.poly([z[0]-2.4,z[1]+1.6,z[0]+.4,z[1]-2.2,z[0]+2.6,z[1]+1],z[2]?R.ROJ:R.CRE,3,{})})}
reg("boleto",84,56,40,50,{run:8,tele:5,go:6,hit:2},{run:11,tele:10,go:17,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s),t=u*TAU;
 if(st==="run")E={y:-b*3.4,a:-.1+.05*s,sy:.96+.06*b,al:.82+.2*sin(u*TAU*2-1),aw:.62-.24*sin(u*TAU*2-1),p:[[.4,mx(0,-s)*1.2],[-.3,mx(0,s)*1.2]],bu:[sigue(u*2,.2,1),sigue(u*2,.25,1.6),sigue(u*2,.4,1.6),sigue(u*2,.45,2.6)],fi:u*1.4,oj:{en:2,mx:f>4?1.6:.6,ce:f===7?.6:0}};
 else if(st==="tele")E=[{x:-1,y:1,a:-.2,al:1,aw:.9,p:[[.6,0],[-.3,0]],bu:[2,2,2,4],oj:{en:-1}},{x:-4,y:2.4,a:.08,sy:.94,al:1.12,aw:-.55,p:[[1.4,0],[.2,0]],bu:[1,-1,2,0],oj:{en:3}},{x:-7,y:3.4,a:.14,sy:.9,sx:1.05,al:1.2,aw:-.95,p:[[2.2,0],[1,0]],bu:[-1,-3,-1,-5],oj:{en:3,ce:.2},po:[[-20,-2,2.4]]},{x:-8,y:3.4,a:.16,sy:.9,sx:1.06,al:1.24,aw:-1,p:[[2.4,0],[1.2,0]],bu:[-2,-4,-2,-3],bo:.3,oj:{en:3,ce:.2},br:[10,-9,3],po:[[-24,-3,2],[-19,-2,1.6]]},{x:-7,y:3.4,a:.13,sy:.9,sx:1.05,al:1.16,aw:-.92,p:[[2.2,0],[1,0]],bu:[-1,-3,-3,-6],bo:.3,oj:{en:3,ce:.2},br:[11,-9,5],po:[[-27,-4,1.8],[-21,-2,2.2]]}][f];
 else if(st==="go")E={y:1.4*sin(t),a:.05,sx:1.16,sy:.92,vo:1,al:cos(t),aw:cos(t),bo:.7,fi:f*.5,bu:[-5,2+1.6*sin(t*2),-9,3+2.4*sin(t*2-1.4)],oj:{en:3,mx:2},ra:[[-37,-25+f%3*3,-26,-25+f%3*3],[-38,-7-f%2*3,-29,-7-f%2*3]]};
 else E=[{x:-2,y:-4,a:-.42,al:.5,aw:.3,ar:1,x_:1,bo:.8,vo:0,p:[[1.4,1.4],[.6,.8]],bu:[4,-6,7,-11],tr:[[-20,-33,0],[18,-34,1],[-26,-22,0]]},{x:-1,y:-.6,a:-.2,al:.7,aw:.5,ar:.5,x_:1,bo:.4,p:[[.6,.2],[0,0]],bu:[2,-2,3,-5],tr:[[-25,-24,0],[22,-22,1]]}][f];
 boleto(L,E)},{ti:1.3});

/* ═════════ VAGÓN ═════════ vagoncito de cuerda con el humor de la hora pico: quijada de defensa y un pasajero que ya se quiere bajar */
function vagon(L,E){var x0=E.x||0,Q=art(x0,-6+(E.y||0),E.a,E.sx,E.sy),q,v,g,i,c,o=E.oj||{},bo=E.bo||0,w=E.w||[0,0,0,0];
 nubes(L,E.po);rayas(L,E.ra,CEN,2);
 /* llave de cuerda */
 if(!E.sl){q=Q(-19,-13);c=cos(E.kl||0);L.rec(rd(q[0])-4,rd(q[1])-1,5,2,R.MET,3,{});[-1,1].forEach(function(z){var y=q[1]+z*c*4.6;L.ell(q[0]-5,y,2.6,1.5+2.4*ab(c),ORO,function(x,Y){return Y<y?3:2},{});if(ab(c)>.5)L.rec(rd(q[0]-5),rd(y)-1,1,2,ORO,0,{})})}
 /* ruedas lejanas */
 [-8,13].forEach(function(z){L.ell(x0+z,-4.6,4.6,4.6,R.NEG,1,{})});
 /* caja naranja con franja */
 L.poly(Q.po([-13,-25,-11,-29.6,3,-29.6,5,-25]),R.MET,function(x,y){return Q.iv(x,y)[1]<-27.6?4:2},{});
 g=L.cur(Q.po([-19.4,-1,-20.4,-7,-20.4,-20,-18,-25.4,-11,-26.8,9,-26.8,16,-25,19.8,-18.6,21,-9,19.6,-1,0,.2]),R.NAR,function(x,y){var z=Q.iv(x,y);return z[1]<-24.2?4:z[0]<-18?4:z[1]>-3.4?1:z[0]>17.6||z[1]>-6?2:3},{});
 L.f(function(x,y){var z=Q.iv(x,y);return z[1]>-10.6&&z[1]<-7.4},[x0-26,-40,x0+28,4],R.CRE,function(x,y){return Q.iv(x,y)[0]<-17?5:Q.iv(x,y)[0]>16?3:4},{en:g});
 /* ventanillas: en una va alguien */
 [[-14.6,0],[-6,1]].forEach(function(z){var h=L.poly(Q.po([z[0]-3.2,-13.4,z[0]-3.2,-20.6,z[0]-2,-21.8,z[0]+2,-21.8,z[0]+3.2,-20.6,z[0]+3.2,-13.4]),R.AZU,z[1]?0:1,{});if(z[1]){q=Q(z[0],-17+(E.pa||0));L.ell(q[0],q[1]+2,3,3.6,R.MOR,2,{en:h});L.rec(rd(q[0])-2,rd(q[1])-1,2,3,R.OJO,2,{en:h});L.rec(rd(q[0])+1,rd(q[1])-1,2,3,R.OJO,2,{en:h});L.pts([rd(q[0])-1,rd(q[1]),rd(q[0])+2,rd(q[1])],R.OJO,0,{en:h})}else L.ln(Q.po([z[0]-2,-15,z[0]+1.6,-20]),R.AZU,4,{en:h})});
 /* parabrisas con los ojos y quijada de defensa */
 L.cur(Q.po([0,-13.4,-.6,-20,1.6,-24.4,9,-25,15.4,-23.4,18.6,-17.4,19,-13,10,-12.2]),R.NEG,1,{li:0});
 [[4.6,1],[13,-1]].forEach(function(z){q=Q(z[0],-18);if(E.x_)nock(L,q[0],q[1],2.6,z[1]);else ojo(L,q[0]-3.5,q[1]-3.5,7,7,{mx:o.mx==null?1.4:o.mx,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en==null?3:o.en,iz:z[1]<0?1:0,pa:R.NAR,pt:3})});
 L.poly(Q.po([-.6,-8,19.4,-9,20.4,-2+bo*3,0,-1+bo*3]),R.BOC,1,{li:0});
 q=[-3,-5+bo*3.4,22,-6+bo*3.4,23.4,-1+bo*3.4,20.6,1.2+bo*3.4,-1.6,1.2+bo*3.4];[2.4,8.6,15.4].forEach(function(z,k){L.poly(Q.po([z-1.8,q[1]+.6,z+2,q[1]+.4,z+.2,q[1]-(k===1?2.6:4.4)]),R.DIE,function(x,y){return Q.iv(x,y)[0]<z?2:1},{})});
 L.poly(Q.po(q),R.MET,function(x,y){var z=Q.iv(x,y)[1]-bo*3.4;return z<-3.4?4:z<-1?3:2},{});
 v=Q(19.6,-11);L.ell(v[0],v[1],2.4,2.9,R.LUZ,function(x,y){return x<v[0]+.6?3:2},{});L.an=Q(-3,-29.6);
 /* ruedas de juguete: la ranura cuenta las vueltas */
 [[-12,0],[7,2]].forEach(function(z){var X=x0+z[0]+w[z[1]],Y=-5.4+w[z[1]+1],a=(E.ru||0)+z[1]*.4;L.ell(X,Y,5.8,5.6,R.NEG,function(x,y){return x+y<X+Y-3.4?4:x+y<X+Y+2?3:2},{});L.ell(X,Y,3.6,3.5,R.AMA,function(x,y){return x+y<X+Y-1?4:3},{});L.ln([X-cos(a)*2.6,Y-sin(a)*2.6,X+cos(a)*2.6,Y+sin(a)*2.6],R.CAF,1,{});L.pt(X+cos(a)*2.6,Y+sin(a)*2.6,R.ROJ,3,{})});
 if(E.sl){q=E.sl;L.ell(q[0]-3,q[1],2.8,2.6,ORO,3,{});L.ell(q[0]+3,q[1]-1,2.8,2.6,ORO,2,{});L.rec(rd(q[0])-1,rd(q[1]),2,5,R.MET,3,{})}(E.ch||[]).forEach(function(z){pico4(L,z[0],z[1],z[2])})}
reg("vagon",92,54,44,49,{run:8,hit:2},{run:14,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),k=f%4,j=(k+2)%4;
 if(st==="run")E={y:-1.1-1.3*sin(u*TAU*2),a:.035*sin(u*TAU*2-.8),sy:1+.03*sin(u*TAU*2),ru:u*TAU,kl:u*TAU*2,bo:.35+.35*sin(u*TAU*2-1.8),pa:sigue(u*2,.35,1.2),oj:{en:3},po:[[-27-k*3.4,-5-k*2.4,3.4-k*.5],[-25-j*3.6,-3-j*3,3-j*.5]],ra:[[-19,-3,-25-k,-6-k],[-19,-2,-27,-2-k%2]],ch:k<2?[[-24-k*5,-11-k*3,2]]:[[-21-k*2,-4-k*3,1]]};
 else E=[{x:-3,y:-4,a:-.22,ru:.6,bo:1,x_:1,w:[-2,0,5,-4],sl:[-30,-32],pa:-1,ch:[[24,-36,3],[-24,-12,2]],po:[[-22,-3,3]]},{x:-1.4,y:-1,a:-.09,ru:1.2,bo:.6,x_:1,w:[-1,0,2,-1.4],sl:[-34,-16],pa:1,po:[[-26,-5,2.4]]}][f];
 vagon(L,E)},{cy:36});

/* ═════════ IMÁN ═════════ herradura hambrienta: las puntas son la boca y trae pegado todo lo que se ha tragado a medias */
function gema(L,x,y,k,Ra){L.poly([x-1.6*k,y-3.6*k,x+1.8*k,y-3.6*k,x+3.8*k,y-1*k,x,y+4.2*k,x-3.8*k,y-1*k],Ra,function(X,Y){return Y<y-1.2*k?(X<x+.6?5:4):X<x-.8*k?4:X<x+1.2*k?3:2},{})}
function tuerca(L,x,y,k,a){for(var p=[],i=0;i<6;i++)p.push(x+cos(a+i*PI/3)*4.2*k,y+sin(a+i*PI/3)*4*k);L.poly(p,R.MET,function(X,Y){return X+Y<x+y-1.6?5:X+Y<x+y+2?3:2},{});L.ell(x,y,1.6*k,1.6*k,R.NEG,1,{li:0})}
function iman(L,E){var x0=E.x||0,Q=art(x0,-17+(E.y||0),E.a,E.sx,E.sy),q,v,i,j=E.j||0,o=E.oj||{},I=E.it||[[0,0],[0,0],[0,0],[0,0]];
 function T(A){for(var p=[],i=0;i<A.length;i+=3){var z=Q(A[i],A[i+1]);p.push(z[0],z[1],A[i+2])}return p}
 q=Q(-16+I[0][0],-7+I[0][1]);gema(L,q[0],q[1],1.05,R.CIA);q=Q(-17+I[1][0],3+I[1][1]);tuerca(L,q[0],q[1],1,E.g||0);q=Q(-9+I[2][0],14+I[2][1]);gema(L,q[0],q[1],.95,R.VER);
 /* garganta y lengua al fondo de la herradura */
 L.poly(Q.po([-6,-5,1,-6,0,6,-6,5]),R.BOC,1,{li:0});q=T([-3,2.4,2.4,2,2.2+(E.le||0),2.3,7,1.4+(E.le||0)*2,1.7]);L.tubo(q,["#5c1230","#b02a4c","#ee5a72","#ff9aa2"],function(x,y,A){return A.ny<-.1?3:2});
 /* mitad roja, mitad azul */
 L.tubo(T([15,-10.4-j,4.5,5,-11.4-j*.5,4.9,-5,-8.6,5.2,-9.6,0,5.4,-5,8.6,5.2,5,11.4+j*.5,4.9,15,10.4+j,4.5]),function(x,y){return Q.iv(x,y)[1]<0?R.ROJ:R.AZU},luzT(0));
 q=Q(-9,-7);L.ell(q[0],q[1],1.4,2.4,R.ROJ,5,{});
 /* puntas de acero con colmillos */
 [-1,1].forEach(function(z){var a=Q(9,z*(5.8+j)),b=Q(19,z*(5.2+j));dientes(L,a[0],a[1],b[0],b[1],3,[3.4,2.8,4],-z)});
 [-1,1].forEach(function(z){L.tubo(T([10.4,z*(10.7+j),4.9,14,z*(10.5+j),4.9,17.4,z*(10+j),4.7]),R.MET,z<0?luzT(.1,5,4,3):luzT(0,4,3,2))});
 q=Q(4+I[3][0],17.4+j*.4+I[3][1]);tuerca(L,q[0],q[1],.8,.3+(E.g||0));
 [[-5,-14.4,1],[4,-16-j*.4,-1]].forEach(function(z){q=Q(z[0],z[1]);if(E.x_){L.ell(q[0],q[1],4,3.8,R.ROJ,4,{});tache(L,q[0],q[1],2.2,z[2],R.ROJ)}else ojo(L,q[0]-3.5,q[1]-3.5,7,7,{mx:o.mx==null?1.4:o.mx,my:o.my||0,pw:3,ph:4,ce:o.ce,en:o.en==null?2:o.en,iz:z[2]<0?1:0,pa:R.ROJ,pt:3})});L.an=Q(-1,-18);
 /* rayitos entre las puntas */
 (E.ry||[]).forEach(function(z){for(var p=[],i=0;i<=5;i++){var y=mz(-5.4-j,5.4+j,i/5),w=Q(z[0]+(i%5?(i%2?z[1]:-z[1]):0),y);p.push(w[0],w[1])}L.ln(p,R.CIA,3,{fx:1,g:2,gx:1});L.ln(p,R.CIA,5,{fx:1})});
 if(E.br)pico4(L,E.br[0],E.br[1],E.br[2]);rayas(L,E.ra,CEN,3)}
reg("iman",88,58,40,51,{run:8,ata:6,hit:2},{run:11,ata:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),c=cos(u*TAU);
 function w(k){return[[sigue(u,.15,1.2)*k,sigue(u,.3,1.6)*k],[sigue(u,.25,1.4)*k,sigue(u,.4,1.6)*k],[sigue(u,.3,1.4)*k,sigue(u,.2,1.2)*k],[sigue(u,.2,1)*k,sigue(u,.35,1.2)*k]]}
 if(st==="run")E={y:-1.8*s,a:.07*c,j:.6+1.5*sin(u*TAU-1),le:sigue(u,.3,1),it:w(1),g:u*TAU/6,ry:f%4===3?[]:[[15+f%3,[3,-3.4,2.4][f%3]]].concat(f%4===1?[[11,-2.4]]:[]),oj:{en:2,ce:f===5?.7:0}};
 else if(st==="ata")E=[{x:-2,y:0,a:-.08,j:1.4,it:[[-1,0],[-1,1],[-1,1],[-1,0]],ry:[[16,3]],oj:{en:3}},{x:-5,y:1,a:-.2,sx:.95,j:5.6,le:-2,it:[[-2,-1],[-3,1],[-1,2],[-1,1]],ry:[[14,4],[18,-4]],oj:{en:3,my:1}},{x:7,y:-1,a:.06,sx:1.08,j:6.4,le:1,it:[[-5,0],[-6,0],[-5,1],[-4,1]],ry:[[18,4]],oj:{en:3,mx:2}},{x:9,y:0,a:.05,sx:1.07,sy:.95,j:-3.6,it:[[2,1],[3,0],[2,-1],[2,-1]],br:[31,-17,6],oj:{en:4,ce:.5},ra:[[33,-29,37,-33],[34,-6,38,-2]]},{x:5,y:.6,a:0,j:-2.8,it:[[1,2],[1,2],[0,1],[0,1]],oj:{en:3,ce:.2}},{x:1.4,y:-.6,a:-.03,j:.6,it:[[-1,-1],[-1,-1],[0,-1],[0,-1]],ry:[[16,2.6]],oj:{en:2}}][f];
 else E=[{x:-3,y:-3,a:-.38,j:3.4,le:2.4,g:.6,it:[[-8,-10],[-9,-3],[-10,4],[4,6]],x_:1,ra:[[-20,-40,-24,-44],[14,-42,18,-46]]},{x:-1.6,y:-1,a:-.18,j:1.6,le:1,g:1,it:[[-11,2],[-13,8],[-8,6],[7,5]],x_:1}][f];
 iman(L,E)},{ti:1.2,vuela:1});

/* ═════════ CURSOR ═════════ se le cayó la compu y le salió cola: flecha con cuerpo de lagartija y una manita que te hace clic */
function manita(L,x,y,b,ci,t){var D=art(x,y,b),g,q;L.tubo([].concat(D(-6,0),1.9,D(-3,0),2.2),R.CIA,3);if(!ci)L.tubo([].concat(D(0,-2),2,D(4.6,-2.2),1.9,D(9,-2.2),1.8),R.BLA,luzT(.1));
 g=L.cur(D.po([-3.8,-3.6,1.8,-4.4,4.4,-1.6,4,2.4,.6,4.6,-3.6,3.4]),R.BLA,bola(x,y,4.8,4.8,.1,4),{});[-.8,1.6].forEach(function(z){L.ln(D.po([1.4,z,4.4,z]),R.BLA,1,{en:g})});if(ci)L.ln(D.po([1.4,-3.2,4.4,-3]),R.BLA,1,{en:g});q=D(-.6,3.8);L.ell(q[0],q[1],1.9,1.6,R.BLA,3,{})}
function cursor(L,E){var x0=E.x||0,h=E.h||[5,-25,-.7],H=art(x0+h[0],h[1],h[2],E.sx,E.sy),c=E.co,m=E.m||[15,-11,.1,0],o=E.oj||{},q=H(-5,0),v,g,T,i,lz=luzT(0),p=[q[0],q[1],4.6,x0+c[0],c[1],4.8,x0+c[2],c[3],3.8];
 if(E.co4!==0)p.push(x0+c[4],c[5],2.6,x0+c[6],c[7],.7);
 /* espinas del lomo y cuerpo a rayas */
 T=tubT(p);for(i=0;i<3;i++){v=MB.enTubo(T,T.L*(.24+i*.2),1);var nx=cos(v[2]+PI/2),ny=sin(v[2]+PI/2),k=3.6-i*.7;L.poly([v[0]-cos(v[2])*2.2-nx,v[1]-sin(v[2])*2.2-ny,v[0]+nx*k,v[1]+ny*k,v[0]+cos(v[2])*2.2-nx,v[1]+sin(v[2])*2.2-ny],R.AMA,3,{})}
 L.f(T.te,T.bb,R.VER,function(x,y,A){var t=lz(x,y,A);return md(A.s,7.4)<2.4?mx(1,t-1):t},{});
 if(E.pd){q=E.pd;L.tubo([x0+q[0],q[1],2.6,x0+q[2],q[3],1.8,x0+q[4],q[5],.7],R.VER,luzT(0))}
 /* brazo que se estira */
 q=H(-5,4);v=[x0+m[0]-cos(m[2])*6,m[1]-sin(m[2])*6];function brazo(){L.tubo([q[0],q[1],1.9,(q[0]+v[0])/2-1,(q[1]+v[1])/2+2.6,1.7,v[0],v[1],1.6],R.VER,luzT(0));manita(L,x0+m[0],m[1],m[2],m[3],1)}
 if(E.li)L.ln([x0+m[0]+7,m[1],x0+E.li,m[1]],CEN,function(t,i){return md(i+E.lf,5)<3?3:null},{fx:1,g:2});
 /* lengua y flecha */
 if(E.le){var a=H(13,1),b=H(18+E.le,1.6);L.ln([a[0],a[1],b[0],b[1]],R.ROS,3,{g:2});L.pts([b[0]+1,b[1]-1.4,b[0]+1,b[1]+1.8],R.ROS,3,{})}
 g=L.poly(H.po([17,0,-8.6,-11.4,-4.6,-3,-4.6,3,-8.6,11.4]),R.BLA,bola(x0+h[0],h[1],13,13,.12,4),{});
 L.ln(H.po([14,1.8,8,3.4,3.4,6.8]),R.BLA,0,{en:g});
 q=H(-.6,-.4);if(E.x_)tache(L,q[0],q[1],3.4,1,R.BLA);else ojo(L,q[0]-4,q[1]-4,8,8,{ir:R.CIA,pw:4,ph:5,mx:o.mx==null?1.4:o.mx,my:o.my||0,ce:o.ce,en:o.en,pa:R.BLA,pt:3});L.an=H(-3,-8);
 q=H(-5,4);brazo();
 /* ruedita de cargando y rayas del clic */
 if(E.ca!=null)for(i=0;i<8;i++){var z=i/8*TAU,r=md(i-E.ca,8);L.rec(rd(x0+m[0]+15+cos(z)*6)-1,rd(m[1]-2+sin(z)*6)-1,2,2,R.CIA,r<3?5:r<5?3:1,{fx:1})}
 if(E.cl){v=[x0+m[0]+cos(m[2])*11,m[1]-2+sin(m[2])*9];for(i=-2;i<=2;i++){var y=i*.6;L.ln([v[0]+cos(y)*3,v[1]+sin(y)*3,v[0]+cos(y)*(6+E.cl),v[1]+sin(y)*(6+E.cl)],CEN,3,{fx:1})}}rayas(L,E.ra,CEN,3)}
reg("cursor",92,56,36,50,{run:8,tele:5,go:4,hit:2},{run:11,tele:9,go:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 function cu(k,dx,dy){return[-6+sigue(u,.1,1.6)*k+dx,-16+dy*.6-1.4*s,-3+sigue(u,.25,2.6)*k+dx*.6,-8+dy*.4-1*s,-10+sigue(u,.4,2.6)*k,-4-sigue(u,.35,1)*k,-18+sigue(u,.55,2)*k,-8+sigue(u,.5,3.4)*k]}
 if(st==="run")E={h:[5+.8*sin(u*TAU-.6),-25-1.8*s,-.66+.1*sin(u*TAU-.8)],co:cu(1,0,0),m:[15+sigue(u,.2,1.4),-10-1.4*sin(u*TAU-1),.2+.2*sin(u*TAU-1.4),0],oj:{ce:f===6?.8:0,mx:f>2&&f<6?1.8:1},le:f===2?3:f===3?5:f===4?2:0};
 else if(st==="tele")E=[{h:[2,-25,-.8],co:cu(0,-1,0),m:[8,-13,-.6,0],oj:{en:-2}},{h:[0,-26,-.72],co:cu(0,-3,0),m:[13,-20,-.5,0],ca:0,oj:{en:2}},{h:[-1,-25,-.6],co:cu(0,-4,1),m:[16,-19,-.1,0],ca:2,oj:{en:3}},{h:[-2,-25,-.56],co:cu(0,-5,1),m:[17,-19,0,0],ca:4,oj:{en:3},ra:[[-22,-14,-25,-17],[-20,-3,-24,-1]]},{h:[-1,-24.4,-.6],co:cu(0,-4,2),m:[17,-18,.06,0],ca:6,oj:{en:3},ra:[[-23,-11,-27,-12]]}][f];
 else if(st==="go")E=[{x:3,h:[8,-22,-.24],sx:1.05,co:cu(0,2,2),m:[23,-14,.3,0],cl:3,oj:{en:3,mx:2}},{x:0,h:[1,-24,-.7],co:cu(0,-3,1),m:[17,-14,0,1],li:46,lf:0,oj:{en:3,ce:.2},ra:[[21,-21,24,-24],[21,-7,24,-4]]},{x:-3,h:[-3,-25,-1],sx:.96,co:cu(0,-6,2),m:[7,-13,-.2,1],li:38,lf:2,oj:{en:4,ce:.4},ra:[[-23,-15,-27,-17]]},{x:-1,h:[2,-25.4,-.76],co:cu(0,-1,0),m:[12,-11,.1,0],oj:{en:1}}][f];
 else E=[{x:-3,h:[0,-27,-1.3],sy:.9,co:[-6,-19,2,-13,0,0,0,0],co4:0,pd:[-6,-6,-13,-3,-19,-8],m:[14,-28,-1.2,0],x_:1,le:4,ra:[[-15,-38,-19,-42],[10,-44,12,-48]]},{x:-1.4,h:[3,-25,-.96],co:[-5,-17,0,-10,0,0,0,0],co4:0,pd:[-9,-3,-16,-5,-22,-2],m:[15,-17,-.4,0],x_:1,le:2}][f];
 cursor(L,E)},{ti:1.4,vuela:1});
})();
