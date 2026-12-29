/* BICHOS DE LAS FALDAS DE DON GOYO · teporingo, brasita, cenizo, tameme, tamemel, sismito, copito, goyito */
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

/* ═════════ TEPORINGO ═════════ conejito de los volcanes con la señal de NEONIA encima: medio cuerpo se le corre como tele mal sintonizada */
function tepo(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-5,a,sx,sy),H=art(Q(7+(E.cx||0),-8+(E.cb||0))[0],Q(7+(E.cx||0),-8+(E.cb||0))[1],a*.5+(E.ca||0),1,1),g,h,p,q,o=E.oj||{},or=E.or||[0,0],P=E.p;
 function pa(hx,hy,z,t,tr){p=Q(hx,hy);if(tr){L.tubo([p[0],p[1],3.6,(p[0]+x0+z[0])/2-1.4,(p[1]-z[1])/2-1,3,x0+z[0],-1.8-z[1],1.8],TEP,t?luzT(0):1);L.ell(x0+z[0]+1.6,-1.4-z[1],3.8,1.6,TEP,function(X,Y){return Y<-1.6-z[1]?(t?4:2):(t?3:1)},{})}else{L.tubo([p[0],p[1],2,x0+z[0],-1.6-z[1],1.5],TEP,t?luzT(0):1);L.ell(x0+z[0]+1,-1.2-z[1],2.4,1.4,TEP,t?4:2,{})}}
 pa(-5,-1,P[0],0,1);pa(6,-1,P[2],0,0);
 q=Q(-11.6,-3);L.ell(q[0],q[1]+(E.co||0),2.8,2.6,R.CRE,bola(q[0],q[1],3,3,.1,4),{});
 g=L.cur(Q.po([-11,1,-12.6,-5,-9.4,-11,-2,-13,5,-11.4,9.6,-6,9.4,1,3,3.6,-6,3.6]),TEP,bola(Q(-1,-5)[0],Q(-1,-5)[1],12,8.6,.08,4),{});
 q=Q(1,1.6);L.ell(q[0],q[1],7,2.4,R.CRE,2,{en:g});
 [[-7,-7],[-3,-9],[-5,-3]].forEach(function(z){q=Q(z[0],z[1]);L.ln([q[0],q[1],q[0]-2,q[1]+1.4],TEP,2,{en:g})});
 /* orejas cortas y redondas */
 [[-3.4,-8,or[0],0],[3,-8.6,or[1],1]].forEach(function(z){p=H(z[0],z[1]+2);q=H(z[0]-1-z[2]*1.6,z[1]-6+ab(z[2])*.8);L.tubo([p[0],p[1],2.6,(p[0]+q[0])/2-z[2]*.3,(p[1]+q[1])/2,3.3,q[0],q[1],2.4],TEP,z[3]?luzT(.1):luzT(-.2));L.tubo([p[0]+.4,p[1]-1.4,1,(p[0]+q[0])/2+.4-z[2]*.3,(p[1]+q[1])/2,1.6,q[0]+.3,q[1]+.6,.9],R.ROS,z[3]?4:3,{li:-1})});
 h=L.cur(H.po([-7.6,-1,-8,-6,-4.4,-10,1.4,-10.8,6.8,-8.4,9.4,-4,9.6,-.6,6.4,2.6,0,3.4,-5.4,2.4]),TEP,bola(H(0,-4)[0],H(0,-4)[1],9.4,7.4,.1,4),{});
 q=H(6.6,-.2);L.ell(q[0],q[1],3.6,2.7,R.CRE,function(X,Y){return Y<q[1]-.6?4:3},{en:h});q=H(9,-2.4);L.rec(rd(q[0])-1,rd(q[1]),2,1,R.ROS,3,{li:-1});
 if(E.bo){q=H(6.6,1);L.ell(q[0],q[1],2,1.6*E.bo,R.BOC,2,{})}else{q=H(6.6,.2);L.pts([q[0]-1,q[1],q[0],q[1]+1,q[0]+1,q[1]],TEP,0,{en:h})}
 q=H(6.4,1.2);if(!E.bo)L.rec(rd(q[0]),rd(q[1]),2,2,R.DIE,2,{li:-1});
 p=H(-1.4,-4.4);q=H(5,-4.6);
 if(E.li)par(L,p,q,5,6,{ce:o.ce,mx:.6,pw:3,ph:4,x_:o.x_},TEP,3);
 else if(o.x_)par(L,p,q,5,6,o,TEP,3);
 else{par(L,p,p,5,6,{ce:o.ce,mx:.6,pw:3,ph:4},TEP,3);/* un ojo es pura interferencia */L.rec(rd(q[0])-3,rd(q[1])-3,6,6,R.OJO,function(X,Y){var z=hh(fl(X),fl(Y),E.se||0);return z>.6?2:z>.3?1:0},{li:0})}
 pa(-7,-1,P[1],1,1);pa(4.6,0,P[3],1,0);
 /* la señal: renglones del dibujo que se corren, en rosa y cian */
 if(!E.li){var S=E.se||0,k;for(k=0;k<3;k++){var Y=rd(y0-6-hh(S,k,1)*17),X=rd(x0-12+hh(S,k,2)*14),W=5+rd(hh(S,k,3)*7);L.rec(X-2,Y,W,1,R.ROS,3,{fx:1,li:-1});L.rec(X+2,Y+1,W,1,R.CIA,3,{fx:1,li:-1})}L.rec(rd(x0-17-hh(S,5,1)*3),rd(y0-9-hh(S,5,2)*8),2,2,R.CIA,3,{fx:1});L.rec(rd(x0-19-hh(S,6,1)*3),rd(y0-4-hh(S,6,2)*10),2,1,R.ROS,3,{fx:1})}
 L.an=H(1,-11);nubes(L,E.po,ROC);granos(L,E.mi,TEP,4)}
reg("teporingo",68,46,36,42,{run:8,go:6,hit:2,libre:8},{run:14,go:15,hit:10,libre:13},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),A=[
  {y:.6,sy:.9,sx:1.08,p:[[-3,0],[-6,0],[5,0],[8,0]],or:[-.4,-.2],cb:1},{y:-2,sy:.98,sx:1.06,a:-.2,p:[[-8,0],[-11,0],[8,3],[11,4]],or:[.6,.6]},{y:-7,sx:1.12,sy:.94,a:-.16,p:[[-13,3],[-16,3],[12,8],[15,8]],or:[1.4,1.6],cx:1.4},{y:-9,sx:1.1,sy:.95,a:0,p:[[-13,8],[-15,7],[13,9],[15,8]],or:[1.6,1.8],cx:1.4},{y:-7,sx:1.04,a:.14,p:[[-9,9],[-11,8],[12,4],[14,3]],or:[1,1.2]},{y:-3,a:.2,sy:1,p:[[-4,7],[-6,6],[9,0],[12,0]],or:[-.6,-.4],cb:1},{y:-1,sy:.94,sx:1.02,a:.12,p:[[1,3],[-1,3],[6,0],[9,0]],or:[-1.2,-1],cb:1.4},{y:.4,sy:.9,sx:1.05,a:.02,p:[[0,0],[-3,0],[5,0],[8,0]],or:[-.8,-.6],cb:1.2}];
 if(st==="run"||st==="libre"){E=A[f];E.se=f;E.co=sigue(u,.3,1);E.oj={ce:f===7?.7:0};if(st==="libre"){E.li=1}if(f===1)E.po=[[-14,-2,2],[-18,-3,1.4]]}
 else if(st==="go")E=[{y:-4,sx:1.2,sy:.86,a:-.1,p:[[-16,2],[-19,2],[13,5],[17,5]],or:[2,2.2],cx:2,bo:.7,po:[[-20,-3,2.6],[-26,-4,1.8]]},{y:-6,sx:1.16,sy:.9,a:0,p:[[-15,5],[-18,5],[14,6],[17,5]],or:[2,2.2],cx:2,bo:.7},{y:-5,sx:1.06,a:.14,p:[[-6,7],[-9,7],[11,1],[14,0]],or:[1,1.2],bo:.7},{y:-1,sx:.96,sy:1,a:.2,p:[[3,3],[1,3],[4,0],[7,0]],or:[-1,-.8],cb:1},{y:-1,sx:1,sy:.96,a:-.06,p:[[0,0],[-3,0],[7,3],[10,3]],or:[-.4,0]},{y:-3,sx:1.12,sy:.92,a:-.18,p:[[-11,0],[-14,0],[11,6],[14,6]],or:[1.4,1.6],cx:1,po:[[-18,-2,2]]}][f],E.se=f+20,E.oj={};
 else E=[{x:-2,y:-5,a:-.3,sx:.96,p:[[-2,9],[-6,8],[9,10],[13,9]],or:[-2,-1.6],bo:1,se:31,oj:{x_:1},mi:[[14,-26,2],[-18,-24,2]]},{x:-1,y:-1,a:-.12,p:[[-3,0],[-6,0],[7,1],[10,1]],or:[-1,-.8],bo:.6,se:32,oj:{x_:1}}][f];
 tepo(L,E)},{cy:26});

/* ═════════ BRASITA ═════════ carboncito de buenas: la lumbre es su pelo, y se le nota el humor en el tamaño */
function brasita(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-5.4,a,sx,sy),g,p,q,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],B=E.br;
 q=Q(0,-13);flama(L,q[0],q[1]+2,E.fh||13,E.fw||7,E.fd||0,E.fa||0);
 p=Q(3,0);pata(L,p[0],p[1],x0+3.6+pf[0]*4.6,-1.6-pf[1]*3.6,6.4,1.4,1.4,CAR,1,1);L.ell(x0+4.6+pf[0]*4.6,-1.4-pf[1]*3.6,3,1.7,CAR,2,{});
 p=Q(8,-7);q=Q(B[2],B[3]);L.tubo([p[0],p[1],1.6,(p[0]+q[0])/2,(p[1]+q[1])/2+1.4,1.5,q[0],q[1],1.9],CAR,1);
 g=L.poly(Q.po([-9.6,-1,-11.4,-7,-9.4,-13,-4,-15.6,3,-15,9,-12.6,11.4,-6.6,9.6,-.8,4,1.4,-4,1.6]),CAR,function(X,Y){var v=Q.iv(X,Y),d=v[0]*.6+v[1]+7;return d<-9?5:d<-4.4?4:d<3?3:2},{});
 /* facetas y grietas encendidas */
 L.poly(Q.po([-9.4,-12.4,-4,-15.4,-1.6,-11.4,-6.4,-8.4]),CAR,4,{en:g});L.ln(pl(Q(-10.6,-5),Q(-7,-3.4),Q(-6,-.4)),R.NAR,(E.gl||0)>1?5:3,{en:g,g:2});L.ln(pl(Q(10.6,-9.4),Q(8,-6.8),Q(9,-3)),R.NAR,(E.gl||0)>1?4:3,{en:g,g:2});L.ln(pl(Q(-1,1),Q(1,-1),Q(5,-.6)),R.NAR,(E.gl||0)>0?4:3,{en:g});
 p=Q(-3,-8);q=Q(5,-8);par(L,p,q,6,6,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,pw:3,ph:4,ir:null},CAR,4);
 [[-6.6,-4.4],[8,-4.4]].forEach(function(z){q=Q(z[0],z[1]);L.rec(rd(q[0])-1,rd(q[1]),3,1,R.NAR,3,{en:g})});
 if(E.bo){q=Q(1.4,-3.2);L.ell(q[0],q[1],3.4,2.4*E.bo,R.NAR,function(X,Y){return Y>q[1]+.4?5:3},{li:0});if(E.bo>.8)L.rec(rd(q[0])-2,rd(q[1]-2.4*E.bo)+1,2,1,R.DIE,2,{li:-1})}else L.ln(pl(Q(-.6,-3.8),Q(1.2,-3),Q(3.4,-3.8)),R.NAR,4,{en:g});
 p=Q(-3.4,0);pata(L,p[0],p[1],x0-3.2+pn[0]*4.6,-1.6-pn[1]*3.6,6.4,1.6,1.5,CAR,3,1);L.ell(x0-2.2+pn[0]*4.6,-1.4-pn[1]*3.6,3.3,1.8,CAR,function(X,Y){return Y<-1.6-pn[1]*3.6?4:3},{});
 p=Q(-9,-6);q=Q(B[0],B[1]);L.tubo([p[0],p[1],1.8,(p[0]+q[0])/2-.6,(p[1]+q[1])/2+1.4,1.6,q[0],q[1],2.1],CAR,luzT(0));
 q=Q(0,-15);L.an=[q[0]+(E.fd||0)*.6,q[1]-(E.fh||13)+3];granos(L,E.mi,R.AMA,4)}
reg("brasita",56,58,28,54,{run:8,go:8,hit:2},{run:12,go:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);function ch(k){return[[-9-md(k*1.3,4),-24-md(k*2.6,12),1],[9+md(k*.9+2,4),-27-md(k*2.2+5,13),md(k,3)?1:2]]}
 if(st==="run")E={y:-b*3,sy:.94+.09*b,sx:1.05-.06*b,a:w*.08,pn:paso(u),pf:paso(u+.5),br:[-12.6,-6-w*3,12.6,-6+w*3],fh:13+sin(u*TAU*2)*1.6,fw:6.6,fd:-2.6+w*1.2,fa:u*TAU*2,gl:f%4===0?1:0,oj:{ce:f===6?.8:0},mi:ch(f)};
 else if(st==="go")E={y:-b*2.4,sy:.98+.08*b,sx:1.08-.05*b,a:.08+w*.06,pn:paso(u),pf:paso(u+.5),br:[-13,-12-w*2,13.4,-12+w*2],fh:22+sin(u*TAU*2)*2.6,fw:9,fd:-3+w*1.6,fa:u*TAU*2,gl:2,bo:1,oj:{en:3},mi:ch(f*1.6)};
 else E=[{x:-2.4,y:-3,a:-.32,sy:.9,sx:1.1,pn:[.8,.8],pf:[1.3,1],br:[-13,-13,13,-14],fh:7,fw:5,fd:5,fa:1,bo:1,oj:{x_:1},mi:[[13,-30,2],[-15,-26,2],[17,-22,1]]},{x:-1.2,a:-.14,pn:[.2,0],pf:[.8,.2],br:[-12.6,-9,12.6,-9],fh:9,fw:5.6,fd:2,fa:3,bo:.7,oj:{x_:1},mi:[[17,-18,1]]}][f];
 brasita(L,E)},{cy:18.4});

/* ═════════ CENIZO ═════════ alguien barrió la ceniza y no la recogió: trae el recogedor de sombrero y se deshace en montón */
function recog(L,x,y,a,t){var U=art(x,y,a);var m=U(-3,-6);L.tubo(tr3(pl(U(-1,-5),U(-6,-10),U(-11,-12)),1.3),R.ROJ,luzT(0));var g=L.poly(U.po([-9,0,-7,-7,7,-7,9.6,0]),R.ROJ,function(X,Y){var v=U.iv(X,Y);return v[1]<-5?4:v[0]<-3?3:v[0]>5?1:2},{});L.poly(U.po([-10,-1.6,10.6,-1.6,10.6,.6,-10,.6]),R.ROJ,function(X,Y){return U.iv(X,Y)[1]<-.8?5:3},{});return g}
function cenizo(L,E){var x0=E.x||0,y0=(E.y||0)-3,k=E.in||0,w=E.w||0,g,q,o=E.oj||{},i,W=9.6+k*2.4,B=E.br;
 /* cuerpo de humo que se deshilacha */
 var T=[];for(i=0;i<=6;i++)T.push([x0-W-1+i*(W*2+2)/6+sigue(E.u,i*.13,1.6),y0-(i%2?9:0)+sigue(E.u,i*.21+.2,1.8)]);
 var P=[x0-W*.8,y0-31,x0-W-1,y0-22,x0-W-1.6,y0-12];T.forEach(function(t){P.push(t[0],t[1])});P.push(x0+W+1.6,y0-12,x0+W+1,y0-22,x0+W*.8,y0-31,x0,y0-35);
 function brazo(sx,h,t){var a=x0+sx*(W-1),b=y0-17;L.tubo([a,b,3,(a+h[0]+x0)/2,(b+y0+h[1])/2+1.6,2.6,x0+h[0],y0+h[1],2.9],CEZ,t?luzT(.05):luzT(-.35));L.ell(x0+h[0]+sx,y0+h[1],2.4,2.4,CEZ,t?4:2,{})}
 brazo(1,B[1],0);
 g=L.cur(P,CEZ,function(X,Y){var u=(X-x0)/W,v=(Y-y0+20)/16,q=-.6*u-.55*v;return q>.72?5:q>.18?4:q>-.5?3:q>-.95?2:1},{D:4});
 /* basuritas que se quedaron adentro: una corcholata, una brasa y un clip */
 q=[x0-4+w*.4,y0-9];L.ell(q[0],q[1],2,1.8,R.MET,function(X,Y){return X+Y<q[0]+q[1]?4:2},{en:g});L.rec(rd(x0+4),rd(y0-13),2,2,R.NAR,4,{en:g});L.rec(rd(x0-7),rd(y0-15),2,1,R.NAR,3,{en:g});
 L.tonoP([x0-W,y0-15,x0+W,y0-15,x0+W,y0-13.6,x0-W,y0-13],-1,{en:g});
 if(k>.4)[[-1],[1]].forEach(function(z){L.ell(x0+1+z[0]*(W-2),y0-20,4,3.6,CEZ,bola(x0+z[0]*(W-2),y0-20,4,3.6,z[0]<0?.2:-.2,4),{})});
 /* ojos: huecos con brasa adentro */
 var ey=y0-26;if(o.x_)par(L,[x0-3.4,ey],[x0+6,ey],6,6,o,CEZ,3);else[[-3.4],[6]].forEach(function(z){var X=x0+z[0]+(o.mx||0)*.4;L.ell(x0+z[0],ey,3.6,(o.ce||0)>.6?1.2:4-(o.en?.8:0),R.NEG,0,{li:-1});if((o.ce||0)<.6){L.ell(X+.6,ey+.4,2.1,2.3,R.NAR,function(x,y){return x+y<X+ey?5:3},{li:-1})}});
 if(o.en&&!o.x_){L.ln([x0-7.6,ey-4,x0,ey-1.6],CEZ,0,{en:g,g:2});L.ln([x0+10,ey-4,x0+2.6,ey-1.6],CEZ,0,{en:g,g:2})}
 if(E.bo)L.ell(x0+1.6,y0-18.4,E.bo*2.6,E.bo*2.9,R.NEG,function(X,Y){return Y>y0-17?1:0},{});else L.ln([x0-2,y0-19.4,x0,y0-18.4,x0+3,y0-18.4,x0+5,y0-19.6],CEZ,0,{en:g});
 recog(L,x0+(E.hx||0),y0-33+(E.hy||0),E.ha==null?-.1:E.ha);
 brazo(-1,B[0],1);L.an=[x0+(E.hx||0),y0-41+(E.hy||0)];
 (E.so||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.82,CEZ,function(X,Y){return X+Y<z[0]+z[1]-z[2]*.4?5:X+Y<z[0]+z[1]+z[2]*.5?4:3},{fx:1})});granos(L,E.mi,CEZ,4)}
function monton(L,f){var h=[10,11.4,13,15][f],o=[-1,.6,-.6,1][f],P=[-19,0,-14,-3.6,-8,-h*.62,-2,-h,4,-h*.86,10,-h*.5,16,-3,20,0],g=L.cur(P,CEZ,function(X,Y){var u=X/18,v=(Y+6)/8,q=-.6*u-.6*v;return q>.6?5:q>.1?4:q>-.5?3:2},{D:4});L.pts([-9,-3,6,-2,11,-3],CEZ,1,{en:g});L.rec(-13,-3,2,1,R.NAR,3,{en:g});L.ell(9,-3.6,2,1.7,R.MET,3,{en:g});
 [[-4],[4]].forEach(function(z){L.ell(z[0],-h*.42,2.7,f===2?.8:2.6,R.NEG,0,{li:-1});if(f!==2)L.ell(z[0]+o*.5,-h*.42+.2,1.5,1.5,R.NAR,4,{li:-1})});recog(L,1+o,-h+1.6-(f===3?2:0),-.24+o*.1);
 for(var i=0;i<5;i++){var a=i*1.26+f*.9,r=21-f*3-i%2*3;L.rec(rd(cos(a)*r),rd(-9+sin(a)*7-f*1.6),i%2?2:1,1,CEZ,4,{fx:1})}L.an=[0,-h-8]}
reg("cenizo",76,60,37,55,{run:8,tele:4,go:4,hit:2,pila:4},{run:9,tele:10,go:12,hit:10,pila:6},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU);
 if(st==="pila"){monton(L,f);return}
 if(st==="run")E={u:u,y:-1.6-w*1.8,x:0,w:w,br:[[-15-w,-13+w*2.4],[15+w,-14-w*2.4]],ha:-.1+sigue(u,.2,.09),hx:sigue(u,.2,1),oj:{ce:f===5?.9:0}};
 else if(st==="tele")E=[{u:0,in:.4,y:1,br:[[-15,-18],[15,-18]],oj:{en:1},bo:.6},{u:.1,in:.9,y:0,br:[[-16,-22],[16,-22]],hy:-1,oj:{en:1},bo:.5},{u:.2,x:-1.4,in:1.5,y:-1,br:[[-17,-25],[17,-25]],hy:-2,ha:-.24,oj:{en:1},bo:.4},{u:.3,x:-1,in:1.4,y:-.4,br:[[-18,-24],[16,-26]],hy:-1.4,ha:-.16,oj:{en:1},bo:.45}][f];
 else if(st==="go")E=[{u:.2,x:2,in:-.6,y:-1,br:[[-11,-10],[15,-20]],ha:.2,hx:2,oj:{en:1,mx:2},bo:1.4,so:[[15,-22,3.6],[21,-20,2.8]]},{u:.4,x:3,in:-.8,y:-.4,br:[[-11,-9],[16,-18]],ha:.24,hx:2,oj:{en:1,mx:2},bo:1.5,so:[[18,-22,4.6],[27,-19,3.8],[24,-26,2.4]]},{u:.6,x:1.4,in:-.4,br:[[-13,-10],[15,-14]],ha:.1,oj:{ce:.9},bo:.8,so:[[29,-20,3],[33,-25,1.8]]},{u:.8,in:0,br:[[-15,-13],[15,-14]],oj:{},bo:.3}][f];
 else E=[{u:.1,x:-3,y:-3,in:-.4,br:[[-17,-25],[14,-27]],ha:-.6,hx:-3,hy:-3,oj:{x_:1},bo:1.2,mi:[[14,-38,2],[18,-28,2],[-20,-32,2],[20,-18,1]]},{u:.4,x:-1.4,y:-1,br:[[-16,-18],[15,-19]],ha:-.3,hx:-1,hy:-1,oj:{x_:1},bo:.8,mi:[[20,-24,2],[-21,-22,1]]}][f];
 cenizo(L,E)},{ti:1.1,vuela:1});

/* ═════════ TAMEME ═════════ escarabajo cargador: lleva su piedra con mecapal en la frente, y sin ella no sabe qué hacer con las manos */
function piedra(L,x,y,a,k){k=k||1;var U=art(x,y,a||0,k,k),g=L.poly(U.po([-13,2,-11.4,-7,-4.6,-13,5,-12.4,11.6,-6.6,13,1.6,8.6,8,-1,9.6,-9.4,7.6]),ROC,function(X,Y){var v=U.iv(X,Y),d=v[0]*.55+v[1];return d<-9?5:d<-3?4:d<4.6?3:d<9?2:1},{});
 L.poly(U.po([-11.2,-6.6,-4.6,-12.6,-1.4,-7,-6,-2.4]),ROC,4,{en:g});L.ln(pl(U(4,-12),U(6.4,-6.6),U(12.4,-3)),ROC,2,{en:g});
 /* espiral tallada, inventada */
 var S=[];for(var i=0;i<11;i++){var b=i*.86,r=.9+i*.46,p=U(2+cos(b)*r,1+sin(b)*r*.92);S.push(p[0],p[1])}L.ln(S,ROC,1,{en:g});[[-8,3],[-6.4,5]].forEach(function(z){var p=U(z[0],z[1]);L.rec(rd(p[0]),rd(p[1]),2,1,R.VER,3,{en:g})});return g}
function tameme(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-9,a,sx,sy),H=art(Q(10.6+(E.cx||0),-3+(E.cb||0))[0],Q(10.6+(E.cx||0),-3+(E.cb||0))[1],a*.4+(E.ca||0)),g,h,p,q,o=E.oj||{},P=E.p,i;
 function pat(hx,z,t){p=Q(hx,2);pata(L,p[0],p[1],x0+hx+z[0]*4.6,-1.4-z[1]*3.4,8.6,1.7,1.2,ESC,t?3:1,hx<0?-1:1);L.ell(x0+hx+z[0]*4.6+1.2,-1.2-z[1]*3.4,2.4,1.4,R.NEG,t?3:2,{})}
 pat(-6.4,P[0],0);pat(1,P[1],0);pat(7.4,P[2],0);
 if(E.al){p=Q(5,-3);L.tubo([p[0],p[1],1.9,p[0]+5,p[1]-9,1.7,E.al[0]+8,E.al[1]+8,1.7],ESC,1)}
 if(E.pi)piedra(L,Q(-3.6,-17)[0]+(E.pi[0]||0),Q(-3.6,-17)[1]+(E.pi[1]||0),a+(E.pi[2]||0),1);
 /* caparazón */
 g=L.cur(Q.po([-13,1,-13.6,-4,-10.6,-9.4,-4,-12.4,4,-11.6,9.6,-7,11,-1,8,4,-2,5.6,-10,4.4]),ESC,bola(Q(-2,-3)[0],Q(-2,-3)[1],13.4,9.4,.06,5),{});
 L.ln(pl(Q(-3,-12),Q(-1,-6),Q(-1.4,.6),Q(-3,5)),ESC,0,{en:g,g:2,sp:1});
 [[-9,-3],[-6.6,1],[4,-5],[5.6,-.4]].forEach(function(z){q=Q(z[0],z[1]);L.ell(q[0],q[1],1.4,1.3,R.AMA,z[0]<0?4:3,{en:g})});
 L.poly(Q.po([-12,3.4,8.6,3,7,5.6,-9.6,5.6]),R.CRE,2,{en:g});
 /* mecapal: de la frente a la carga */
 if(E.pi){p=H(-1,-8.4);q=Q(-9+(E.pi[0]||0),-13+(E.pi[1]||0));L.tubo(tr3([p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2+.6,q[0],q[1]],1),R.ROJ,3)}
 /* cabeza */
 p=H(1,-5);[[0,-1,0],[4,-1.4,1]].forEach(function(z){var r=H(z[0]+.6,-8),s=H(z[0]+3+(E.an||0)*.6,-13),t=H(z[0]+6.6+(E.an||0),-14.6-z[2]);L.tubo([r[0],r[1],1,s[0],s[1],.9,t[0],t[1],1.6],ESC,z[2]?3:2)});
 h=L.cur(H.po([-5.4,-.4,-5.8,-5.4,-3,-9.4,2,-10,6.8,-7.6,8.4,-3,6.8,1.4,1.4,3,-3.4,2.2]),R.CRE,bola(H(1,-3.6)[0],H(1,-3.6)[1],7.6,6.6,.04,4),{});
 if(E.pi||E.al)L.poly(H.po([-6,-9.4,7.2,-9.4,7.8,-6.4,-6,-6.8]),R.ROJ,function(X,Y){return H.iv(X,Y)[1]<-8.2?4:3},{en:h});
 p=H(-.6,-3.8);q=H(5,-3.8);par(L,p,q,5,E.pi?5:6,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:2,ph:3},R.CRE,3);
 if(E.bo){q=H(3,.4);L.ell(q[0],q[1],2.4,1.7*E.bo,R.BOC,2,{})}else L.ln(pl(H(1,.2),H(3,-.2),H(5,.2)),R.CRE,0,{en:h});
 q=H(6.6,.6);L.poly([q[0],q[1]-1,q[0]+3.4,q[1]+.4,q[0]+1,q[1]+1.8],ESC,3,{});
 pat(-9,P[3],1);pat(-1.6,P[4],1);pat(5,P[5],1);
 if(E.al){piedra(L,E.al[0],E.al[1],E.al[2],1.04);p=Q(-6,-4);L.tubo([p[0],p[1],2.1,p[0]-3,p[1]-9,1.9,E.al[0]-9,E.al[1]+7,1.9],ESC,luzT(.1));L.ell(E.al[0]-9,E.al[1]+6,2.4,2.2,ESC,4,{});L.ell(E.al[0]+8,E.al[1]+7,2.2,2,ESC,2,{})}
 else if(E.ma){p=Q(4,0);q=Q(E.ma[0],E.ma[1]);L.tubo([p[0],p[1],1.6,(p[0]+q[0])/2,(p[1]+q[1])/2+1.4,1.4,q[0],q[1],1.7],ESC,4);if(E.ma.length>2){p=Q(-6,-1);q=Q(E.ma[2],E.ma[3]);L.tubo([p[0],p[1],1.6,(p[0]+q[0])/2,(p[1]+q[1])/2+1.4,1.4,q[0],q[1],1.7],ESC,4)}}
 L.an=H(1,-10);gotas(L,E.go,R.CIA);granos(L,E.mi,ROC,4);nubes(L,E.po,ROC)}
function seis(u,k){return[0,.5,.25,.5,0,.75].map(function(d){var q=paso(u+d);return[q[0]*k,q[1]*k]})}
reg("tameme",76,66,36,62,{run:8,tele:5,hit:2},{run:9,tele:8,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU*2),Z6=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]];
 if(st==="run")E={y:-ab(sin(u*TAU))*1.2,sy:.97+.02*w,a:.02+w*.02,p:seis(u,.8),pi:[sigue(u*2,.2,.7),sigue(u*2,.3,1),sigue(u*2,.25,.04)],cb:1+w*.5,an:w,ma:[12,1.6+w*.6],oj:{ce:f===6?.8:.1,en:1},go:f%4<2?[[20,-20,1.2]]:[]};
 else if(st==="tele")E=[{y:1.6,sy:.9,sx:1.04,p:Z6,al:[-2,-26,-.1],oj:{en:3}},{y:.6,sy:.96,p:Z6,al:[-1,-34,0],oj:{en:3},bo:.7},{x:-1,y:-.4,sy:1.02,a:-.08,p:Z6,al:[-4,-41,-.14],cb:-1,oj:{en:3},bo:1,an:-1},{x:-1.6,y:.2,sy:1,a:-.1,p:Z6,al:[-5.4,-40.4,-.2],cb:-1,oj:{en:3},bo:1,an:-1.6,go:[[17,-26,1.4]]},{x:-.6,y:0,sy:1.01,a:-.07,p:Z6,al:[-3,-41,-.1],cb:-1,oj:{en:3},bo:1,an:-.4,go:[[18,-22,1.4]]}][f];
 else E=[{x:-2.4,y:-1,a:-.2,p:[[.3,.4],[.6,.6],[1,.8],[.3,.3],[.6,.6],[1,.9]],pi:[-3,-3,-.2],cb:-1,oj:{x_:1},bo:1,an:-3,ma:[13,-6],mi:[[16,-32,2],[20,-22,2]]},{x:-1.2,a:-.1,p:Z6,pi:[-1,1,-.06],oj:{x_:1},bo:.6,an:-1,ma:[13,-1]}][f];
 tameme(L,E)},{cy:13});
reg("tamemel",68,44,32,40,{run:8,hit:2},{run:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 if(st==="run")E={y:-1-b*3,sy:.95+.08*b,sx:1.04-.05*b,a:-.08+w*.05,p:seis(u,1.25),cb:-1.4,cx:.6,ca:-.1,an:-1.6+w,ma:[17,2-w*2.4,-14,-9+w*2.6],oj:{su:1,mx:f<4?1:-1},bo:.9,go:[[-15-md(f*1.6,6),-17-md(f*2,6),1.4],[-12-md(f*1.6+3,6),-22-md(f*2+3,5),1]]};
 else E=[{x:-2.4,y:-3,a:-.3,p:[[.3,.6],[.6,.8],[1,1],[.3,.6],[.6,.9],[1,1.1]],cb:-1,oj:{x_:1},bo:1,an:-3,ma:[17,-1,-13,-12],mi:[[16,-24,2],[18,-16,1]]},{x:-1.2,a:-.14,p:[[0,0],[0,0],[.4,.1],[0,0],[0,0],[.4,.1]],oj:{x_:1},bo:.7,an:-1,ma:[17,1,-14,-7]}][f];
 tameme(L,E)},{cy:22});

/* ═════════ SISMITO ═════════ sismógrafo de madera con los nervios de punta: siente el temblor antes que nadie y lo dibuja en su propia panza */
function sismito(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-8,a,sx,sy),g,h,p,q,i,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],am=E.am==null?1:E.am,B=E.br;
 p=Q(6,0);pata(L,p[0],p[1],x0+6+pf[0]*4.6,-1.8-pf[1]*4,8,1.4,1.2,R.MET,1,1);tenis(L,x0+6+pf[0]*4.6,-.6-pf[1]*4,-pf[1]*.4,R.AZU,0);
 p=Q(12,-10);q=Q(B[2],B[3]);L.tubo([p[0],p[1],1.4,(p[0]+q[0])/2+1,(p[1]+q[1])/2+2,1.3,q[0],q[1],1.3],R.MET,2);guante(L,q[0],q[1],2.5,0);
 /* caja */
 g=L.poly(Q.po([-13,-9,13,-9,13.6,1.6,-13.6,1.6]),MAD,function(X,Y){var v=Q.iv(X,Y);return v[1]<-7.4?5:v[0]<-9?4:v[0]>9?2:3},{});
 [[-11,-3],[11,-3]].forEach(function(z){q=Q(z[0],z[1]);L.rec(rd(q[0])-1,rd(q[1]),2,2,R.AMA,4,{en:g})});L.ln(pl(Q(-13,-1),Q(13,-1)),MAD,2,{en:g});
 /* rollos de latón a los lados y papel en medio */
 h=L.poly(Q.po([-10,-26,10.6,-26,10.6,-8.6,-10,-8.6]),R.CRE,function(X,Y){var v=Q.iv(X,Y);return v[1]<-23.4?4:v[0]>7?2:v[1]>-11?2:3},{});
 for(i=0;i<3;i++)L.ln(pl(Q(-9.4,-14+i*2.6-.6),Q(10,-14+i*2.6-.6)),R.CRE,2,{en:h});
 var S=[];for(i=0;i<=10;i++){var t=i+(E.fa||0),v=(sin(t*2.1)*.7+sin(t*3.7+1)*.5)*am*2.2;q=Q(-9.4+i*1.96,-11.6+cl(v,-3.4,2.4));S.push(q[0],q[1])}L.ln(S,E.ro?R.ROJ:R.AZU,E.ro?3:2,{en:h,g:am>1.6?2:1});
 [[-11.4,4],[11.8,2]].forEach(function(z){L.poly(Q.po([z[0]-2,-27,z[0]+2,-27,z[0]+2,-8.4,z[0]-2,-8.4]),R.AMA,function(X,Y){var v=Q.iv(X,Y);return v[0]<z[0]-.6?z[1]:v[1]<-25?4:z[1]-1},{});q=Q(z[0],-27.6);L.ell(q[0],q[1],2.7,1.6,R.AMA,z[1],{})});
 /* aguja: copete que marca el temblor */
 p=Q(.4,-26.4);q=[p[0]+(E.ag||0),p[1]-9+ab(E.ag||0)*.3];L.tubo([p[0],p[1],1.6,(p[0]+q[0])/2,(p[1]+q[1])/2,1,q[0],q[1],.9],R.MET,luzT(0));L.ell(q[0],q[1]-.6,2.3,2.3,R.ROJ,bola(q[0],q[1]-.6,2.5,2.5,.1,4),{});
 /* cara en el papel */
 p=Q(-3.4,-19);q=Q(5.4,-19);par(L,p,q,7,7,{ce:o.ce,mx:o.mx||0,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:2,ph:o.su?2:4},R.CRE,3);
 if(!o.x_&&!o.en){L.ln(pl(Q(-6.6,-24.6),Q(-1,-25.6)),MAD,0,{});L.ln(pl(Q(3,-25.6),Q(8.6,-24.6)),MAD,0,{})}
 if(E.bo){q=Q(1,-4.2);L.poly([q[0]-5,q[1]-2,q[0]+5,q[1]-2,q[0]+4,q[1]+2.4*E.bo,q[0]-4,q[1]+2.4*E.bo],R.BOC,1,{});muelas(L,[q[0]-4,q[1]-2],4,a,1,2,R.DIE,2,{li:-1})}else{q=Q(1,-4.6);L.ln([q[0]-3.4,q[1],q[0]-1.6,q[1]+1,q[0],q[1],q[0]+1.8,q[1]+1,q[0]+3.6,q[1]],MAD,0,{en:g})}
 p=Q(-6,0);pata(L,p[0],p[1],x0-6+pn[0]*4.6,-1.8-pn[1]*4,8,1.6,1.3,R.MET,3,1);tenis(L,x0-6+pn[0]*4.6,-.6-pn[1]*4,-pn[1]*.4,R.AZU,1);
 p=Q(-13,-9);q=Q(B[0],B[1]);L.tubo([p[0],p[1],1.5,(p[0]+q[0])/2-1.4,(p[1]+q[1])/2+2,1.4,q[0],q[1],1.4],R.MET,luzT(0));guante(L,q[0],q[1],2.7,1);
 L.an=Q(0,-28);gotas(L,E.go,R.CIA);rayas(L,E.ra,R.ROJ,4);nubes(L,E.po,ROC);granos(L,E.mi,R.CRE,4)}
reg("sismito",72,64,36,59,{run:8,tele:4,go:6,hit:2},{run:12,tele:16,go:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 if(st==="run")E={y:-b*2.2,sy:.97+.05*b,sx:1.02-.03*b,a:w*.05,pn:paso(u),pf:paso(u+.5),br:[-10,-3+w*1.4,10,-3-w*1.4],am:.7,fa:f*1.3,ag:sigue(u*2,.2,2.4),oj:{mx:f<4?1.6:-1.4,ce:f===7?.8:0},go:f%4===1?[[15,-32,1.3]]:[]};
 else if(st==="tele"){var j=f%2?1.4:-1.4;E={x:j*.6,y:1.6-(f>1?.6:0),sy:.92,sx:1.05,a:j*.02,pn:[-.4,0],pf:[.4,0],br:[-7,-24+f%2,8,-24-f%2],am:1.3+f*.5,ro:1,fa:f*2.7,ag:j*3.4,oj:{su:1},bo:1,go:[[-17,-30-f,1.3],[18,-28-f*1.4,1.4]],ra:f>1?[[-19,-16,-23,-18],[-19,-10,-23,-10],[20,-16,24,-18],[20,-10,24,-10]]:[]}}
 else if(st==="go")E=[{y:-1,sy:1.08,sx:.95,pn:[-.2,.1],pf:[.2,.1],br:[-17,-14,17,-14],am:1.4,fa:1,ag:0,oj:{su:1},bo:1},{y:-3,sy:1.08,sx:.95,pn:[-.6,.9],pf:[.6,.9],br:[-18,-20,18,-20],am:1.6,fa:4,ag:-2,oj:{su:1},bo:1.2},{y:-4,sy:1.02,pn:[-1,1.3],pf:[1,1.3],br:[-18,-23,18,-23],am:1.8,fa:7,ag:2,oj:{su:1},bo:1.2},{y:-4,sy:1.02,pn:[-1,1.2],pf:[1,1.2],br:[-18,-22,18,-22],am:2,fa:9,ag:-2,oj:{ce:.9},bo:1.2},{y:-1.6,sy:1.06,sx:.96,pn:[-.6,.4],pf:[.6,.4],br:[-17,-19,17,-19],am:2,fa:12,ag:0,oj:{ce:.9},bo:1},{y:2.2,sy:.84,sx:1.12,pn:[-1,0],pf:[1,0],br:[-16,-5,16,-5],am:2.2,ro:1,fa:15,ag:4,oj:{ce:.9},bo:.8,po:[[-17,-3,2.8],[18,-3,2.8],[-22,-5,1.8],[23,-5,1.8]]}][f];
 else E=[{x:-3,y:-2,a:-.3,sy:.94,pn:[.8,.8],pf:[1.3,1],br:[-16,-20,15,-22],am:2,ro:1,fa:3,ag:-6,oj:{x_:1},bo:1,mi:[[18,-34,2],[22,-24,2]]},{x:-1.4,a:-.14,pn:[.2,0],pf:[.8,.2],br:[-15,-13,15,-14],am:1.4,ro:1,fa:6,ag:3,oj:{x_:1},bo:.7}][f];
 sismito(L,E)},{cy:18.4});

/* ═════════ COPITO ═════════ muñequito de nieve que cuida la siesta: camina de puntitas y calla a todos */
var NIE=["#22304e","#5a78a8","#98b8dc","#cfe2f6","#f0f8ff","#ffffff"];
function copito(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-3,a,sx,sy),H=art(Q(.6,-11.6+(E.cb||0))[0]+(E.cx||0),Q(.6,-11.6+(E.cb||0))[1],a+(E.ca||0)),g,h,p,q,o=E.oj||{},B=E.br,pf=E.pf||[0,0],pn=E.pn||[0,0];
 L.ell(x0+4+pf[0]*4,-1.4-pf[1]*3,3,1.8,NIE,2,{});
 p=Q(7,-8);q=Q(B[2],B[3]);L.tubo(tr3([p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2+1,q[0],q[1]],1.1),MAD,2);L.pts([q[0]+1,q[1]-2,q[0]+2,q[1]],MAD,3,{});
 g=L.ell(Q(0,-6)[0],Q(0,-6)[1],9.6*sx,7.8*sy,NIE,bola(Q(0,-6)[0],Q(0,-6)[1],9.8,8,.08,5),{});[[2,-8],[2.6,-4.4]].forEach(function(z){q=Q(z[0],z[1]);L.rec(rd(q[0]),rd(q[1]),2,2,CAR,1,{en:g})});
 h=L.ell(H(1,-6.4)[0],H(1,-6.4)[1],7.6,7.2,NIE,bola(H(1,-6.4)[0],H(1,-6.4)[1],7.8,7.4,.08,5),{});
 /* bufanda */
 L.poly(H.po([-6.6,-1.6,8,-1.6,8.4,1.6,-6.4,1.8]),R.CIA,function(X,Y){return H.iv(X,Y)[1]<-.2?4:2},{});p=H(-5,0);L.tubo([p[0],p[1],1.9,p[0]-5,p[1]+1+(E.ve||0)*.5,2,p[0]-10,p[1]-.4+(E.ve||0)*1.4,1.7],R.CIA,luzT(0));
 p=H(-1.2,-7.6);q=H(5.4,-7.6);par(L,p,q,5,5,{ce:o.ce,mx:o.mx==null?.6:o.mx,en:o.en,x_:o.x_,pw:2,ph:3},NIE,3);
 q=H(6.4,-4.4);L.poly([q[0]-1,q[1]-1.6,q[0]+6,q[1]+.6,q[0]-1,q[1]+1.4],R.NAR,function(X,Y){return Y<q[1]?4:3},{});
 if(E.bo){q=H(2.4,-2.6);L.ell(q[0],q[1],1.8,1.4*E.bo,R.BOC,1,{li:-1})}
 /* gorro tejido */
 L.cur(H.po([-7.4,-10.6,-6,-14.6,0,-17,6,-15.6,9,-11,1,-12]),R.ROJ,function(X,Y){var v=H.iv(X,Y);return md(fl(v[0]+20),4)<2?4:3},{});q=H(.6+(E.po?E.po[0]:0),-18.4+(E.po?E.po[1]:0));L.ell(q[0],q[1],2.6,2.5,NIE,bola(q[0],q[1],2.8,2.7,.1,5),{});L.poly(H.po([-8,-12,9.6,-12.6,9.8,-10.2,-7.8,-9.8]),NIE,function(X,Y){return H.iv(X,Y)[0]<0?5:3},{});
 L.ell(x0-4+pn[0]*4,-1.4-pn[1]*3,3.4,2,NIE,4,{});
 p=Q(-7,-8);q=E.sh?H(5,-2):Q(B[0],B[1]);L.tubo(tr3([p[0],p[1],(p[0]+q[0])/2-1,(p[1]+q[1])/2+2,q[0],q[1]],1.1),MAD,3);if(E.sh)L.ln([q[0],q[1],q[0]+.6,q[1]-3.4],MAD,4,{});else L.pts([q[0]-1,q[1]-2,q[0]-2,q[1]],MAD,4,{});
 L.an=H(1,-16);granos(L,E.mi,NIE,4);rayas(L,E.ra,NIE,4)}
reg("copito",56,48,28,44,{run:8,ata:6,hit:2},{run:11,ata:13,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 if(st==="run")E={y:-b*3.4,sy:.93+.1*b,sx:1.06-.08*b,a:w*.09,pn:paso(u),pf:paso(u+.5),br:[-13,-9+w*2,13,-10-w*2],ve:sigue(u*2,.25,1.4),po:[-1+sigue(u*2,.25,1),0],oj:{ce:f===5?.8:0},sh:f===2||f===3};
 else if(st==="ata")E=[{x:-1,sy:.9,sx:1.07,a:-.1,br:[-12,-12,12,-13],oj:{en:2}},{x:-2,sy:.86,sx:1.1,a:-.16,br:[-12,-14,11,-15],oj:{en:2}},{x:4,y:-3,a:.2,br:[10,-13,15,-10],oj:{en:3},bo:1.2,pn:[-.8,.4],pf:[.6,.8],ra:[[20,-18,24,-21],[21,-10,26,-10]]},{x:5,y:-1,a:.16,br:[11,-9,15,-7],oj:{en:3},bo:1,pn:[-.6,0],pf:[.9,.1]},{x:3,sy:.95,a:.06,br:[-4,-9,14,-9],oj:{en:1}},{x:1,br:[-12,-9,13,-9],oj:{}}][f];
 else E=[{x:-2.4,y:-3,a:-.3,ca:-.16,cx:-1,cb:-2,pn:[.6,.6],pf:[1.2,.8],br:[-12,-16,13,-17],ve:-2,po:[-3,1],oj:{x_:1},bo:1.2,mi:[[14,-30,2],[17,-20,2],[-16,-26,2]]},{x:-1.2,a:-.12,pn:[.1,0],pf:[.6,.1],br:[-13,-12,13,-13],po:[-1,0],oj:{x_:1},bo:.8,mi:[[19,-14,1]]}][f];
 copito(L,E)},{cy:16});

/* ═════════ GOYITO ═════════ volcancito que imita en todo a Don Goyo: sarape, sombrero y un bigote de humo que se cuida mucho */
function goyito(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-6,a,sx,sy),g,p,q,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],B=E.br,i,k=E.in||0;
 p=Q(5,0);pata(L,p[0],p[1],x0+5+pf[0]*4.6,-1.8-pf[1]*3.8,6.6,1.8,1.6,CAR,2,1);L.ell(x0+6+pf[0]*4.6,-1.5-pf[1]*3.8,3.4,1.8,MAD,2,{});
 p=Q(11,-9);q=Q(B[2],B[3]);L.tubo([p[0],p[1],2.2,(p[0]+q[0])/2+1,(p[1]+q[1])/2+1.6,2,q[0],q[1],2.4],ROC,2);
 /* fumarola */
 q=Q(1,-31);(E.fu||[]).forEach(function(z){L.ell(q[0]+z[0],q[1]+z[1],z[2],z[2]*.86,CEZ,function(X,Y){return X+Y<q[0]+z[0]+q[1]+z[1]-z[2]*.3?5:4},{fx:1})});
 g=L.cur(Q.po([-14-k,1,-12.4-k*1.4,-6,-9-k*.6,-14,-5.6,-23,6.4,-23,9.8+k*.6,-14,13+k*1.4,-6,14.6+k,1,0,3]),ROC,function(X,Y){var v=Q.iv(X,Y),u=(v[0]+3)/(5+(v[1]+24)*.42);return u<-.5?5:u<.2?4:u<.9?3:2},{});
 /* sarape con grecas inventadas */
 var h=L.poly(Q.po([-13.4-k,-8,14-k*0+k,-8,15.4+k,-.4,-14.8-k,-.4]),R.ROJ,function(X,Y){var v=Q.iv(X,Y);return v[1]<-6.6?4:v[1]>-2?2:3},{});
 for(i=0;i<6;i++)L.poly(Q.po([-12.6+i*4.8,-2.4,-10.4+i*4.8,-5.4,-8.2+i*4.8,-2.4]),i%2?R.AMA:R.CIA,function(X,Y){return Q.iv(X,Y)[0]>6?2:3},{en:h});L.ln(pl(Q(-14,-6.6),Q(14.6,-6.6)),R.AMA,3,{en:h});for(i=0;i<9;i++){q=Q(-13.4+i*3.4,.4);L.rec(rd(q[0]),rd(q[1]),1,2,R.ROJ,i%2?4:2,{})}
 /* sombrero */
 q=art(Q(.4,-22+(E.sy2||0))[0],Q(.4,-22+(E.sy2||0))[1],a+(E.sa||0));L.cur(q.po([-5.4,-1,-4.6,-7.6,0,-9.4,5.4,-7.6,6.4,-1]),PAJ,function(X,Y){var v=q.iv(X,Y);return v[0]<-1.6?4:v[0]>3?2:3},{});L.poly(q.po([-5.6,-3,6.6,-3,6.8,-.8,-5.8,-.8]),R.ROJ,3,{});L.cur(q.po([-15,-2.6,-8,-.6,0,-.2,9,-.6,16,-2.8,12.4,1.8,0,3,-11.6,1.8]),PAJ,function(X,Y){var v=q.iv(X,Y);return v[1]<.6?4:v[0]>5?2:3},{});
 /* cara: ojos de lumbre, cejas y bigotazo */
 p=Q(-3.4,-15.4);q=Q(5,-15.4);par(L,p,q,6,6,{ce:o.ce,mx:o.mx==null?1:o.mx,en:o.en,x_:o.x_,pw:3,ph:4},ROC,3);
 if(!o.x_){L.ln(pl(Q(-6.6,-19.4+(o.en?0:-.6)),Q(-1,-18.6+(o.en?1:0))),CEZ,4,{g:2});L.ln(pl(Q(2.4,-18.6+(o.en?1:0)),Q(8.4,-19.4+(o.en?0:-.6))),CEZ,3,{g:2})}
 if(E.bo){q=Q(1.4,-8.6);L.ell(q[0],q[1],3.4,2.6*E.bo,R.NAR,function(X,Y){return Y>q[1]?5:3},{li:0})}
 q=Q(1.4,-11.4);var m=E.bi||0;L.cur([q[0],q[1]-1.6,q[0]-6,q[1]-1.4,q[0]-11,q[1]+1.8+m,q[0]-6,q[1]+2.4+m*.6,q[0],q[1]+1.4,q[0]+6,q[1]+2.4+m*.6,q[0]+11,q[1]+1.8+m,q[0]+6,q[1]-1.4],CEZ,function(X,Y){return Y<q[1]?5:X>q[0]+5?3:4},{});
 p=Q(-5,0);pata(L,p[0],p[1],x0-5+pn[0]*4.6,-1.8-pn[1]*3.8,6.6,2,1.7,CAR,3,1);L.ell(x0-4+pn[0]*4.6,-1.5-pn[1]*3.8,3.8,1.9,MAD,3,{});
 p=Q(-11,-9);q=Q(B[0],B[1]);L.tubo([p[0],p[1],2.4,(p[0]+q[0])/2-1,(p[1]+q[1])/2+1.6,2.1,q[0],q[1],2.6],ROC,luzT(.1));
 L.an=Q(1,-32);(E.so||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.82,CEZ,function(X,Y){return X+Y<z[0]+z[1]-z[2]*.4?5:X+Y<z[0]+z[1]+z[2]*.5?4:3},{fx:1})});granos(L,E.mi,R.NAR,4)}
reg("goyito",76,68,37,63,{run:8,tele:4,go:4,hit:2},{run:11,tele:10,go:14,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);function fu(k,r){return[0,1,2].map(function(i){var t=md(k/8+i/3,1);return[sin(t*4+i)*2.4-t*4,-2-t*13,(r||2.6)*(1-t*.5)]})}
 if(st==="run")E={y:-b*2.2,sy:.96+.06*b,sx:1.03-.04*b,a:w*.06,pn:paso(u),pf:paso(u+.5),br:[-15,-5+w*3,15.4,-5-w*3],fu:fu(f),bi:sigue(u*2,.25,1.2),sy2:mx(0,sigue(u*2,.2,.6))*-1,oj:{ce:f===6?.8:0}};
 else if(st==="tele")E=[{y:1,sy:.95,sx:1.04,in:.6,br:[-14,-12,14.6,-12],fu:fu(1,2),oj:{en:2}},{y:.6,sy:1,in:1.4,br:[-13,-16,13.6,-16],fu:[],sy2:-1,oj:{en:2,ce:.2}},{x:-1.4,y:.2,sy:1.03,in:2.2,a:-.1,br:[-12,-19,12.6,-19],fu:[],sy2:-2,sa:-.1,bi:-2,oj:{en:3,ce:.3}},{x:-.8,y:.4,sy:1.02,in:2,a:-.08,br:[-12,-18,13,-20],fu:[],sy2:-1.4,sa:-.04,bi:-1.4,oj:{en:3,ce:.3}}][f];
 else if(st==="go")E=[{x:3,y:-1,a:.2,in:-.8,br:[-15,-3,15,-3],bo:1.4,bi:-3,sy2:-4,sa:.16,fu:[],oj:{ce:.9},so:[[19,-20,4],[26,-17,3]]},{x:3.4,a:.22,in:-.8,br:[-15,-2,15,-2],bo:1.3,bi:-2,sy2:-3,sa:.2,fu:[],oj:{ce:.9},so:[[24,-20,5],[33,-16,3.6],[28,-27,2.6]]},{x:1.6,a:.08,br:[-15,-4,15,-4],bo:.7,bi:1,sy2:0,fu:fu(2),oj:{ce:.4},so:[[34,-20,2.8]]},{br:[-15,-5,15.4,-5],fu:fu(4),oj:{}}][f];
 else E=[{x:-3,y:-2,a:-.28,sy:.92,sx:1.05,pn:[.7,.7],pf:[1.2,.9],br:[-16,-16,16,-17],bo:1.2,bi:-3,sy2:-6,sa:-.4,fu:[],oj:{x_:1},mi:[[16,-42,2],[21,-32,2],[-18,-38,2]]},{x:-1.4,a:-.12,pn:[.2,0],pf:[.7,.2],br:[-15.6,-10,15.6,-11],bo:.8,bi:-1,sy2:-2,sa:-.16,fu:fu(3,2),oj:{x_:1}}][f];
 goyito(L,E)},{cy:18.4});

})();
