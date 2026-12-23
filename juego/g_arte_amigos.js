/* NEONIA 2 · Arte de los jefes amigos: MiaWhikini, Saúl y Badbuncio (con permiso, siempre con respeto).
   Dibujo nativo con PX: se mueve la geometría, nunca se gira ni se escala una imagen. Cada fase es otra silueta:
   · Mia: En vivo → Artista en vivo (pincel gigante, audífonos de gatito, delantal manchado) → Gata de neón (guantes de patita, cola con cascabel).
   · Saúl: De Mérida → Rankeada (chamarra, audífonos, visor, guantes) → Guardián del cenote (pectoral de jade, capa de plumas, agua).
   · Badbuncio: ingeniero → corredor → caballa de energía con hélices en la espalda.
   Estados: reposo, mira, correr, tele, ata, atb, esp (8 cuadros: anticipación, estirón, golpe, sostenido, regreso), hit, burla, cansado, despedida y los propios de cada quien.
   N.amigoGesto(e,"hit"|"burla") pone un gesto corto si el jefe no está atacando (regresa true si quedó). N.amigoFase(id) dice en qué fase va o en cuál cayó.
   Solo mira e.bid, e.ph, e.st, e.tired, e.dash, e.pose, e.poseT, la posición y el reloj: en multijugador cada celular lo calcula solo.
   No toca daño, ataques, e.r ni e.h (los disparos salen del mismo punto de siempre). */
(function(N){"use strict";
if(typeof PX==="undefined"||!N)return;
var TAU=Math.PI*2,PI=Math.PI,RD=PI/180,K="#0d0916",flat=PX.flat,sin=Math.sin,cos=Math.cos,rd=Math.round,ab=Math.abs,mx=Math.max,mn=Math.min,pw=Math.pow;
var A={},C={};N.AMIGOSF=A;
function cl(v,a,b){return v<a?a:v>b?b:v}
/* luz en planos, como Nova: sombra, base y un solo brillo por material */
function tn(v){PX.lv(v>.74?3+(v-.74)/.26:v>.02?2+(v-.02)/.72:mx(.4,1+(v+.6)/.62));return v>.74?3:v>.02?2:1}
function sph(cx,cy,rx,ry,b){b=b||0;return function(x,y){var nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1){var k=1/Math.sqrt(d);nx*=k;ny*=k;d=1}return tn(-.52*nx-.62*ny+.58*Math.sqrt(1-d)+b)}}
function cyl(cx,rx,y0,y1,b){b=b||0;return function(x,y){var nx=mx(-1,mn(1,(x-cx)/rx)),v=(y-y0)/((y1-y0)||1);return tn(-.52*nx+.58*Math.sqrt(1-nx*nx)+.18-v*.42+b)}}
/* el material se nombra por su tono base: la rampa y la tinta las pone el motor */
function MT(t){return t[2]}
/* ---------- pinceles con volumen ---------- */
function E(s,x,y,rx,ry,m,b,op){return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op)}
function F(s,x,y,rx,ry,m,t,op){op=op||{};if(op.nol==null)op.nol=1;return s.ell(x,y,rx,ry,m,flat(t),op)}
function RC(s,x,y,w,h,m,b,op){return s.rect(x,y,w,h,m,cyl(x+w/2,w/2,y,y+h,b||0),op)}
function PL(s,p,m,b,op){var a=1e9,c=-1e9,d=1e9,e=-1e9;for(var i=0;i<p.length;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);d=mn(d,p[i+1]);e=mx(e,p[i+1])}return s.poly(p,m,sph((a+c)/2,(d+e)/2,(c-a)/2*1.1,(e-d)/2*1.1,b||0),op)}
function PG(s,p,m,t,op){return s.poly(p,m,typeof t==="function"?t:flat(t),op)}
function T(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,R=mx(r1,r2),q=sph(0,0,1,1,b||0),nx=0,ny=0,nr=1;
 return s.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;nx=x-x1-dx*t;ny=y-y1-dy*t;nr=r1+(r2-r1)*t;return nx*nx+ny*ny<=nr*nr},[mn(x1,x2)-R-1,mn(y1,y2)-R-1,mx(x1,x2)+R+1,mx(y1,y2)+R+1],m,function(){return q(nx/nr,ny/nr)},op)}
function LN(s,x1,y1,x2,y2,r,c,op){op=op||{};op.fx=1;if(op.nol==null)op.nol=1;return s.cap(x1,y1,x2,y2,r,c,null,op)}
function FX(s,x,y,w,h,c,op){op=op||{};op.fx=1;op.nol=1;return s.rect(x,y,w,h,c,null,op)}
function dir(a){return[sin(a*RD),cos(a*RD)]}
/* lienzo cuyos pixeles sueltos heredan la capa de abajo: así una pestaña no recibe contorno ni sombra ajena */
function lienzo(w,h,pal){var s=new PX.S(w,h,pal),d=PX.S.prototype.dot;s.dot=function(x,y,m,t,nol){var X=Math.floor(x+this.ox),Y=Math.floor(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;var i=Y*this.w+X,l=this.m[i]?this.l[i]:0,o=this.m[i]?this.o[i]:0;d.call(this,x,y,m,t,nol);this.l[i]=l;if(nol)this.o[i]=o;return this};return s}
function P0(s,x,y,c){return s.dot(rd(x),rd(y),c,null,1)}
/* mechón: curva suave por puntos [x,y,r,...] con hebras y banda de brillo. sh=[desde,hasta] a lo largo · hb: hebras */
function MC(s,p,m,b,op,sh,hb){var n=p.length/3,X=[],Y=[],R=[],i,j,D=5;b=b||0;
 function g(k,o){return p[cl(k,0,n-1)*3+o]}
 for(i=0;i<n-1;i++)for(j=0;j<D+(i===n-2?1:0);j++){var t=j/D,t2=t*t,t3=t2*t;[X,Y].forEach(function(L,o){var a=g(i-1,o),q=g(i,o),c=g(i+1,o),d=g(i+2,o);L.push(.5*(2*q+(c-a)*t+(2*a-5*q+4*c-d)*t2+(3*q-a-3*c+d)*t3))});R.push(g(i,2)+(g(i+1,2)-g(i,2))*t)}
 var L=X.length,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(i=0;i<L;i++){x0=mn(x0,X[i]-R[i]);x1=mx(x1,X[i]+R[i]);y0=mn(y0,Y[i]-R[i]);y1=mx(y1,Y[i]+R[i])}
 var gx=Math.floor(x0)-1,gy=Math.floor(y0)-1,gw=Math.ceil(x1)-gx+2,gh=Math.ceil(y1)-gy+2,B=new Float32Array(gw*gh).fill(9),V=new Float32Array(gw*gh),W=new Float32Array(gw*gh),U=new Float32Array(gw*gh),Q=new Float32Array(gw*gh);
 for(i=0;i<L-1;i++){var dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],l2=dx*dx+dy*dy||1e-6,ll=Math.sqrt(l2),M=mx(R[i],R[i+1]),ax=Math.floor(mn(X[i],X[i+1])-M),bx=Math.ceil(mx(X[i],X[i+1])+M),ay=Math.floor(mn(Y[i],Y[i+1])-M),by=Math.ceil(mx(Y[i],Y[i+1])+M);
  for(var yy=ay;yy<=by;yy++)for(var xx=ax;xx<=bx;xx++){var px=xx+.5,py=yy+.5,t=((px-X[i])*dx+(py-Y[i])*dy)/l2;t=t<0?0:t>1?1:t;var ex=px-X[i]-dx*t,ey=py-Y[i]-dy*t,r=R[i]+(R[i+1]-R[i])*t,d=(ex*ex+ey*ey)/(r*r),k=(yy-gy)*gw+xx-gx;if(d<=1.0001&&d<B[k]){B[k]=d;V[k]=(-.52*ex-.62*ey)/r;W[k]=(ey*dx-ex*dy)/ll/r;U[k]=(i+t)/(L-1);Q[k]=r}}}
 var h=0,de=op&&op.de||-9,ha=op&&op.a||9;return s.fill(function(x,y){h=(Math.floor(y)-gy)*gw+Math.floor(x)-gx;if(!(B[h]<2))return false;var c=U[h]-.05*ab(W[h]);return c>=de&&c<=ha},[x0-1,y0-1,x1+1,y1+1],m,
 function(){var v=V[h]+.58*Math.sqrt(mx(0,1-B[h]))+b,w=W[h],u=U[h],r=Q[h];if(sh&&u>sh[0]&&u<sh[1]&&ab(w)<.7)v+=.5;var q=tn(v);if(hb&&r>2.4){var z=w*hb+7.5;z-=Math.floor(z);if(z*r/hb<1.05&&q>0)q--}return q},op)}
/* falda con pliegues: q=[c,y0,y1,w0,w1,vaivén,fase,nPliegues,onda] */
function zz(v){v=v/TAU+.25;v-=Math.floor(v);return v<.5?v*4-1:3-v*4}
function falda(s,q,m,b,op){var c=q[0],y0=q[1],y1=q[2],w0=q[3],w1=q[4],sh=q[5],ph=q[6],k=q[7],es=q[8];function U(x,y){var v=(y-y0)/(y1-y0);return(x-c-sh*v*v)/(w0+(w1-w0)*pw(mx(0,v),.6))}
 return s.fill(function(x,y){if(y<y0)return false;var u=U(x,y);return u>=-1&&u<=1&&y<=y1-4*u*u+es*zz(u*k+ph)},[c-w1-ab(sh)-3,y0-1,c+w1+ab(sh)+3,y1+es+2],m,function(x,y){var u=U(x,y),v=(y-y0)/(y1-y0),f=zz(u*k+ph+1.1);return tn(.34-u*.34+f*.5*(.35+v*.65)-v*.12+(b||0))},op)}
/* vuelo de falda en planos limpios: pliegue oscuro que se abre hacia abajo, base y un plano de luz del lado izquierdo */
function vuelo(s,q,m,op,b){var c=q[0],y0=q[1],y1=q[2],w0=q[3],w1=q[4],sh=q[5],ph=q[6],k=q[7],es=q[8];b=b||0;function U(x,y){var v=(y-y0)/(y1-y0);return(x-c-sh*v*v)/(w0+(w1-w0)*pw(mx(0,v),.6))}
 return s.fill(function(x,y){if(y<y0)return false;var u=U(x,y);return u>=-1&&u<=1&&y<=y1-4*u*u+es*zz(u*k+ph)},[c-w1-ab(sh)-3,y0-1,c+w1+ab(sh)+3,y1+es+2],m,function(x,y){var u=U(x,y),v=(y-y0)/(y1-y0),g=zz(u*k+ph),t=g<-1+.85*v?1:g>.3-.2*v&&u<.3&&v>.12?3:2;if(u>.66&&t>1)t--;return cl(t+b,0,4)},op)}
/* orilla de la falda: una sola cinta de color, sin puntitos */
function orla(s,q,up,c1,gr){var w=q[4];for(var x=-w;x<=w;x+=.5){var u=x/w,y=q[2]-4*u*u+q[8]*zz(u*q[7]+q[6])-up,X=q[0]+q[5]+x;for(var j=0;j<(gr||1);j++)if(s.has(X,y-j))s.dot(X,y-j,c1,null,1)}}
/* tajo de barrido: media luna que nace en punta y engorda hacia donde va el golpe */
function tajo(s,x,y,r,g,a0,a1,c1,c2,c3){var d=a1<a0?-1:1,A=ab(a1-a0);function fr(X,Y){var q=Math.atan2(Y-y,X-x),k=(q-a0)*d;while(k<-.3)k+=TAU;while(k>TAU-.3)k-=TAU;return k/A}
 s.fill(function(X,Y){var k=fr(X,Y);if(k<0||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r&&h>=r-w},[x-r-1,y-r-1,x+r+1,y+r+1],c1,null,{fx:1,nol:1,nocast:1});
 s.fill(function(X,Y){var k=fr(X,Y);if(k<.25||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r-w*.12&&h>=r-w*.62},[x-r-1,y-r-1,x+r+1,y+r+1],c2,null,{fx:1,nol:1,nocast:1});
 if(c3)s.fill(function(X,Y){var k=fr(X,Y);if(k<.5||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r-w*.2&&h>=r-w*.42},[x-r-1,y-r-1,x+r+1,y+r+1],c3,null,{fx:1,nol:1,nocast:1})}
/* gota y mancha de pintura de luz */
function gota(s,x,y,r,m){s.fill(function(X,Y){var dx=X-x,dy=Y-y;if(dy<0)return ab(dx)<r*(1+dy/(r*2.6));return dx*dx+dy*dy<=r*r},[x-r-1,y-r*2.8,x+r+1,y+r+1],m,function(X,Y){return X<x&&Y<y+r*.3?3:2},{ink:"go"})}
/* huellita de luz */
var HU=["...aa.aa...","..awa.awa..","aa.aa.aa.aa","wa.......wa","aa..aaa..aa","...awwaa...","..awwaaaa..","..aaaaaaa..","...aa.aa..."];
function huella(s,x,y,c,l){s.map(rd(x)-5,rd(y)-4,HU,{a:c,w:l||"#ffffff"})}
/* estrella de cuatro puntas, solo sobre la tela que se pida */
var ES=[["...a...","...a...","..awa..","aawwwaa","..awa..","...a...","...a..."],["..a..","..a..","aawaa","..a..","..a.."]];
function estre(s,x,y,k,c,on){var M=ES[k],n=M.length,h=n>>1;x=rd(x);y=rd(y);for(var j=0;j<n;j++)for(var i=0;i<n;i++)if(M[j][i]!=="."&&s.has(x+i-h,y+j-h)===on)s.dot(x+i-h,y+j-h,M[j][i]==="w"?"#ffffff":c,null,1)}
/* pintura lisa en tres planos, sin tinta por dentro: t(x,y) decide si va y lz(x,y) da 1, 2 o 3 */
function plano(s,t,bb,C3,lz,op){for(var k=1;k<4;k++)(function(k){s.fill(function(X,Y){return t(X,Y)&&lz(X,Y)===k},bb,C3[k-1],null,op||{fx:1,nol:0})})(k)}
/* corazón mediano, pixel por pixel */
var CM=[".bb...bb.","bwwb.bbbb","bwbbbbbbd","bbbbbbbbd",".bbbbbbd.","..bbbbd..","...bbd...","....d...."],CK2={b:"#ff5ea8",w:"#ffe4f2",d:"#c0307a"};
function coram(s,x,y){s.map(rd(x)-4,rd(y)-4,CM,CK2)}
/* raya de pixeles que hereda la capa de abajo: no recibe tinta ni echa sombra */
function raya(s,x1,y1,x2,y2,c,on,g){var n=Math.ceil(mx(ab(x2-x1),ab(y2-y1))),ho=ab(x2-x1)>ab(y2-y1);for(var i=0;i<=n;i++){var X=x1+(x2-x1)*i/(n||1),Y=y1+(y2-y1)*i/(n||1);for(var j=0;j<(g||1);j++){var xx=ho?X:X+j,yy=ho?Y+j:Y;if(!on||on.indexOf(s.has(rd(xx),rd(yy)))>=0)P0(s,xx,yy,c)}}}
/* moño de listón */
function mono(s,x,y,r,m,k,lz){k=k||0;if(lz){MC(s,[x,y,1.3,x-r*.6+k,y+r*1.1,1.4,x-r*.7+k*2,y+r*2.1,.6],m,-.1,{ink:"ml"});MC(s,[x,y,1.3,x+r*.6+k,y+r*1.1,1.4,x+r*.5+k*2,y+r*2.2,.6],m,-.15,{ink:"ml"})}
 PL(s,[x,y-.5,x-r*1.25,y-r*.85,x-r*1.4,y+r*.2,x-r*1.1,y+r*.85,x,y+1],m,.22,{ink:"mo"});PL(s,[x,y-.5,x+r*1.25,y-r*.85,x+r*1.4,y+r*.2,x+r*1.1,y+r*.85,x,y+1],m,.02,{ink:"mo"});E(s,x,y,r*.42+.4,r*.42+.4,m,.4,{ink:"mc"})}
/* brazo de dos huesos: regresa codo y muñeca */
function codo(x,y,a1,a2,l1,l2){var d=dir(a1),e=[x+d[0]*l1,y+d[1]*l1],f=dir(a2);return[e[0],e[1],e[0]+f[0]*l2,e[1]+f[1]*l2]}
/* mano: palma y dedos según el gesto; a = hacia dónde apunta el antebrazo */
function mano(s,x,y,a,t,m,r,sd){r=r||3;sd=sd||1;var d=dir(a),i,q,I={ink:"mn"};
 if(t==="abre"||t==="palma"){E(s,x+d[0]*r*.5,y+d[1]*r*.5,r,r*.98,m,.25,I);for(i=0;i<4;i++){q=dir(a+(i-1.5)*(t==="abre"?21:12));T(s,x+d[0]*r*.7+q[0]*r*.7,y+d[1]*r*.7+q[1]*r*.7,x+d[0]*r*.6+q[0]*r*(i===0||i===3?1.65:1.95),y+d[1]*r*.6+q[1]*r*(i===0||i===3?1.65:1.95),r*.36,r*.3,m,.3,{ink:r<3.2?"mn":"d"+i%2})}q=dir(a+sd*78);T(s,x+d[0]*r*.2,y+d[1]*r*.2,x+q[0]*r*1.45+d[0]*r*.3,y+q[1]*r*1.45+d[1]*r*.3,r*.42,r*.32,m,.3,I);return}
 if(t==="pata"){var X=rd(x+d[0]*r*.5),Y=rd(y+d[1]*r*.4);s.map(X-4,Y-4,["..OOOOO..",".OwwwwbO.","OwwwwbbbO","OwwwbbbbO","ObbObbObO","ObbObbObO",".OO.OO.O."],{O:["skin",0],w:["skin",3],b:["skin",2]});return}
 if(t==="pulgar"){X=rd(x+d[0]*2);Y=rd(y+d[1]*2);s.map(X-5,Y-8,["..OOO.....",".OwwbO....",".OwwbO....",".OwwbOOOO.","OwwwwbbbbO","OwwwbOOOOO","OwwwwbbbbO","OwwwbOOOOO","OwwwwbbbO.","ObwwbOOO..",".OOObbbO..","....OOO..."],{O:"#4a1e34",w:["skin",3],b:["skin",2]});return}
 E(s,x+d[0]*r*.5,y+d[1]*r*.5,r*1.02,r*.98,m,.22,I);
 if(t==="punta"){q=dir(a);T(s,x+q[0]*r*.8-sd*r*.35,y+q[1]*r*.8,x+q[0]*r*2.2-sd*r*.35,y+q[1]*r*2.2,r*.36,r*.28,m,.35,{ink:"dd"})}
 if(t!=="simple")for(i=0;i<3;i++)s.dot(x+d[0]*r*1.05+(i-1)*r*.12*d[1],y+d[1]*r*.6+(i-1)*r*.52,m,1,1)}
/* corazón chico en pixeles */
var CZ=[".##.##.","#######","#######",".#####.","..###..","...#..."];
function cora(s,x,y,c,l){x=rd(x);y=rd(y);for(var j=0;j<6;j++)for(var i=0;i<7;i++)if(CZ[j][i]==="#")s.dot(x+i-3,y+j-3,c,null,0);s.dots([x-2,y-2,x-1,y-2,x-2,y-1],l||"#fff0f8",null,1)}

/* ======================= MIAWHIKINI ======================= */
var mP={ha:"#7a4228",hb:"#54291f",oi:"#b8703c",ro:"#ff9ebc",skin:"#ffc4a8",bl:"#fa9cc2",en:"#ffdcec",co:"#3c2a54",fa:"#4a3270",fn:"#262a6e",me:"#e8d8f0",za:"#3a2850",mo:"#ff5ea8",pl:"#dcd4f6",sa:"#5c5a78",
 dl:"#f4e6d6",au:"#3a3266",hn:"#ff58d8",hc:"#2cc8f0",ha2:"#ffd23c",gp:"#ecd8ee",or:"#ffc02a",cd:"#fff0dc",pc:"#2cd8f5",pm:"#ff58c8",py:"#ffcf3c"};
/* fase 1 «En vivo» · fase 2 «Artista en vivo» (pincel gigante, audífonos de gatito, delantal manchado) · fase 3 «Gata de neón» (guantes de patita, cola con cascabel, falda de estrellas) */
A.mia={w:172,h:138,ox:30,oy:8,dim:{2:[192,156,40,26],3:[180,144,34,14]},cx:55,rim:[null,null,null],cara:[87,40],pal:mP,tx:{pl:"cromo",sa:"cromo"},
 draw:function*(s,p){var ph=p.ph,i,k,q,c=55+p.x,y=p.y,cs=c+p.le,sw=p.sw,a=p.a,f2=ph===2,f3=ph===3,NE=f3?"#ff6ff0":f2?"#2cf5ff":"#ff6fb4",hx=rd(cs+1+p.hx),hy=rd(33+y+p.hy),fn=(p.f||0)/(NM[p.st]||8);
  /* huellitas de luz: orbitan; las de atrás van primero */
  function huellas(z){for(var i=0;i<5;i++){var w=(i+fn)/5*TAU,yy=sin(w);if((yy>0)!==z||ab(cos(w))<.62)continue;huella(s,55+cos(w)*62,66+yy*44+sin(w*2)*3,i%2?"#ff7af0":"#ff7af0","#fff0ff")}}
  if(f3)huellas(false);
  if(f2&&p.bk){var bd=dir(p.bk);pincelG(s,c+2-bd[0]*52,70+y-bd[1]*52,c+2+bd[0]*58,70+y+bd[1]*58,p,fn)}
  /* cola */
  var ct=p.ct;
  if(f3){var CT=[c-4,86+y,3.4,c-20,97+y,5.6,c-38-ct*.3,91+y-ct*.5,7,c-46-ct*.6,72+y-ct*.6,7.6,c-40+ct*.6,53+y,7.2,c-43+ct*1.5,36+y+ct*.3,5.6,c-36+ct*2,24+y+ct*.4,1.2];
   MC(s,CT,"ha",.14,{ink:"cola"},null,1.2);[[.3,.38,"hn"],[.46,.54,"hc"],[.62,.7,"hn"]].forEach(function(z){MC(s,CT,z[2],.25,{ink:"cola",de:z[0],a:z[1]})});MC(s,CT,"cd",.2,{ink:"cola",de:.84});
   /* cascabel con moño */var bx0=c-39+ct*.8,by0=50+y+p.cb;mono(s,bx0,by0-3,4,"mo",ct*.3,0);E(s,bx0,by0+4,5,5,"or",.3,{ink:"cas"});FX(s,bx0-4.4,by0+3.6,9,1,"#8a4a10",{on:1,onm:["or"]});FX(s,bx0-.8,by0+5.6,2,2,"#4a2008",{on:1});P0(s,bx0-2,by0+1,"#fffbe0")}
  else{MC(s,[c-5,84+y,2.2,c-18,91+y,3,c-30,86+y-ct,3.8,c-35-ct*.6,72+y-ct,4.6,c-31+ct*.9,60+y,4.4,c-35+ct*1.4,49+y,1],"ha",.12,{ink:"cola"},null,1.2);MC(s,[c-5,84+y,2.2,c-18,91+y,3,c-30,86+y-ct,3.8,c-35-ct*.6,72+y-ct,4.6,c-31+ct*.9,60+y,4.4,c-35+ct*1.4,49+y,1],f2?"pc":"oi",.1,{ink:"cola",de:f2?.76:.66})}
  yield;
  /* melena de atrás: pocos mechones anchos que llegan bajo la cintura */
  var pe=p.li,MH=[[-6,4,88,7],[7,4,88,7],[-13,10,91,6.4],[14,9,89,6],[-18,15,82,4.8],[18.5,14,80,4.8]],PT=["pc","py","pm","pc","py","pm"];
  for(var mj=0;mj<MH.length;mj++){(function(m,j){var d=m[0]<0?-1:1,o=sin(a-1.1-j*.5)*1.5+sw*1.25,V=[hx+m[0]*.5,hy-7,7,hx+m[0]*1.02,hy+12,m[3]+.8,cs+m[0]*1.12+sw*.35,64+y-pe*.2,m[3],cs+m[0]*1.05+o*.8+(f3?d*3:0),(m[2]+y-pe*.6)*.5+38,m[3]*.8,cs+m[0]*1.12+d*(f2?6:f3?(j>3?13:6):2.5)+o*1.5+p.vi,m[2]+y-pe-(f3?3:0),.8],ne=f3&&j>3;
   MC(s,V,"hb",m[0]<0?.16:-.06,{ink:"mh"+j},null,1.1);if(ne)MC(s,V,j===4?"hn":"hc",m[0]<0?.2:0,{ink:"mh"+j,de:.42});if(f2)MC(s,V,PT[j],m[0]<0?.3:0,{ink:"mh"+j,de:j<2?.76:.7})})(MH[mj],mj);yield}
  yield;
  /* listones neón del corsé: vuelan hacia atrás */
  var LV=ph>1?1.15:1;[[0,0],[1,7]].forEach(function(z){var o=sin(a-z[0]*1.2)*2.4,o2=sin(a-1.4-z[0])*3.4;MC(s,[c-6,75+y,1.7,c-17*LV,74+y+z[1]*.5+o*.5,2.6,c-29*LV-pe*.4,79+y+z[1]+o-pe*.3,2.9,c-40*LV+p.vi-pe*.4,75+y+z[1]*1.3+o2-pe*.5,2.2,c-47*LV+p.vi-pe*.4,78+y+z[1]*1.4+o2-pe*.5,.7],f3&&z[0]?"hc":"mo",z[0]?-.1:.2,{ink:"lv"+z[0]})});
  yield;
  /* piernas: medias y plataformas */
  var L=p.pi;[[1,c+5.5,"pd"],[0,c-5.5,"pi"]].forEach(function(z){var j=z[0],fx=c+L[j*3],fy=L[j*3+1],kx=(z[1]+fx)/2+(L[j*3+2]||0),I={ink:z[2]};T(s,z[1],80+y,kx,97+y*.5+fy*.35,5.4,4.2,"me",j?-.2:.06,I);T(s,kx,97+y*.5+fy*.35,fx,113+fy,4.2,3.2,"me",j?-.2:.06,I);
   LN(s,fx-4,106+fy,fx+4,106+fy,.7,f2&&!j?"#2cd8f5":"#ff8cc0",{on:1,onm:["me"]});
   PL(s,[fx-3.8,119+fy,fx+6,119+fy,fx+7,122+fy,fx+6.6,126+fy,fx-4.2,126+fy,fx-4.4,122+fy],"za",.2,{ink:"su"+j});FX(s,fx-4,122+fy,10.8,2,ph>1?NE:"#8a70ac",{on:1,onm:["za"]});
   E(s,fx+1.2,116.4+fy,5.4,4,"za",.2,{ink:"zp"+j});E(s,fx-.6,114.6+fy,3.9,4.2,"za",.05,{ink:"zp"+j});FX(s,fx+2.4,114+fy,2,1,"#f0dcff",{on:1});
   FX(s,fx-3.4,112+fy,7,2,"#ff6fb4",{on:1})});
  yield;
  /* falda con vuelo: enagua clara y falda en pliegues anchos */
  var sk=p.sk,fz=p.fs,ab2=p.ab||0,F1=[c,78+y,102.5+y-ab2*.5,10,25+ab2,sk*1.2,fz,15,1.8],F2=[c,75.5+y,98+y-ab2*.5,9,24.5+ab2,sk,fz,15,1.6],FM=f3?"fn":"fa";
  vuelo(s,F1,f3?"hn":"en",{ink:"f1"});vuelo(s,F2,FM,{ink:"f2"});orla(s,F2,.5,f3?"#5ff4ff":f2?"#ff8cc8":"#ff86bc",2);
  if(f3)[[2.4,85,0,"#fff0a0"],[13,90,0,"#8ff6ff"],[-6,92,0,"#ffb0f2"],[8.6,80.5,1,"#ffb0f2"],[19.4,84,1,"#fff0a0"],[-16.4,90,1,"#fff0a0"]].forEach(function(z,i){if((rd(fn*8)+i*3)%8===0)return;estre(s,c+z[0]+sk*.7,z[1]+y,z[2],z[3],"fn")});
  if(f2){/* delantal de lona con tres manchas grandes que escurren */
   PG(s,[c-7.6,77+y,c+8.4,77+y,c+12+sk*.5,86+y,c+14.6+sk,95.4+y,c+8+sk,97.4+y,c+sk,98.4+y,c-8+sk,97.4+y,c-14+sk,95.4+y,c-11.6+sk*.5,86+y],"dl",function(X,Y){return X>c+8.4+(Y-77-y)*.22?1:X<c-4-(Y-77-y)*.24?3:2},{ink:"dl"});
   [[1.4,84.4,4.4,3.4,"#1c9cd0","#2cd8f5","#b4f8ff",5.4],[9.4,89.6,3.6,3.2,"#c0349c","#ff58c8","#ffc0f0",4.6],[-.6,93,4.6,2.6,"#d08a1c","#ffcf3c","#fff2b0",3.4]].forEach(function(z){var X=c+z[0]+sk*.7,Y=z[1]+y,O={on:1,onm:["dl"],fx:1,nol:1};function man(dx,dy,c1,op){F(s,X+dx,Y+dy,z[2],z[3],c1,2,op);T(s,X-1.8+dx,Y+dy,X-1.8+dx,Y+z[7]+dy,1.3,1.4,c1,0,op);T(s,X+2.4+dx,Y+dy,X+2.4+dx,Y+z[7]*.66+dy,1,1.1,c1,0,op)}man(0,0,z[5],O);F(s,X-1.4,Y-1,z[2]*.42,z[3]*.36,z[6],2,O)});
   }
  yield;
  /* cuello y blusa */
  T(s,cs+.5,47+y,cs,54+y,3.7,4.4,"skin",-.28);
  PG(s,[cs-10,53.5+y,cs-4,51.6+y,cs+5,51.6+y,cs+11,53.5+y,cs+11.5,61+y,cs+8.6,69+y,cs-8.6,69+y,cs-11,61+y],"bl",sph(cs-1,60+y,13,12,.1));
  /* corsé: varillas y listón cruzado */
  var cy=65+y,cq=(cs+c)/2;PG(s,[cs-9,cy-1,cs-4,cy+1.6,cs+.6,cy-.4,cs+5,cy+1.6,cs+9.4,cy-1,cq+7.6,cy+8,c+9,cy+13,c-8.6,cy+13,cq-7,cy+8],"co",function(X){var u=(X-cq)/9;return u<-.3?3:u>.56?1:2},{ink:"cor"});
  for(i=0;i<3;i++){LN(s,cq-1.6,cy+3+i*3.2,cq+2.6,cy+5.6+i*3.2,.5,"#ff8cc0",{on:1});LN(s,cq+2.6,cy+3+i*3.2,cq-1.6,cy+5.6+i*3.2,.5,f2?"#2cf5ff":f3?"#ff6ff0":"#e8509a",{on:1})}
  /* holanes de la blusa: jabot y escote cerrado */
  PG(s,[cs-3.6,51+y,cs+5,51+y,cs+3.4,55.4+y,cs+.7,56.4+y,cs-2,55.4+y],"skin",function(X,Y){return Y<52.5+y?1:2},{nol:1});
  s.map(rd(cs-4.6),rd(56+y),["..eE.Ee....",".eEWWWWEe..","eEWWWWWWEe.","eWWEWWEWWWe",".sWWWWWWWE.",".eEWWEWWEe.","..sWWWWEs..","..eEWWWe...","...sEWWs...","....ese...."],{e:["en",1],E:["en",2],W:["en",3],s:["en",0]});F(s,cs+.8,57+y,1.6,1.4,"mo",3);
  /* gargantilla con cruz plateada */
  FX(s,cs-3.4,48.4+y,8,2,"#1a1028",{on:1});q=[rd(cs+.6),rd(50.4+y)];s.dots([q[0],q[1],q[0],q[1]+1,q[0],q[1]+2,q[0],q[1]+3,q[0]-1,q[1]+1,q[0]+1,q[1]+1],"#f4f6ff",null,1);s.dots([q[0]+1,q[1]+2,q[0],q[1]+4],"#8c8caa",null,1);
  yield;
  /* brazos: manga globo con holán, antebrazo y muñequera */
  function brazo(j){var sd=j?1:-1,sx=cs+sd*11.4,sy=57+y+(j?p.hr:p.hl),an=j?p.aR:p.aL,z=codo(sx,sy,an[0],an[1],11.5,10.5),g=j?p.gR:p.gL,I={ink:"br"+j},d1=dir(an[0]);
   T(s,sx,sy,z[0],z[1],3.5,3,"skin",.05,I);T(s,z[0],z[1],z[2],z[3],3,2.4,"skin",.08,I);
   var d2=dir(an[1]);if(!f3)T(s,z[2]-d2[0]*3.4,z[3]-d2[1]*3.4,z[2]-d2[0]*1.4,z[3]-d2[1]*1.4,3,3.1,"co",.25,{ink:"mq"+j});
   for(i=-1;i<2;i++)s.ell(sx+d1[0]*7.6+i*d1[1]*2.9,sy+d1[1]*7.6-i*d1[0]*2.9,2.1,2.1,"en",sph(sx+d1[0]*7+i*2.9,sy+d1[1]*7,2.6,2.6,.15),{ink:"ho"+i});
   E(s,sx+d1[0]*2.4,sy+d1[1]*2.2,6.2,6,"bl",.12,{ink:"mg"+j});
   return[z,g,an[1],sd]}
  function mn2(b){var z=b[0],an=b[2];if(f3){pataG(s,z[2],z[3],an,b[1],b[3]);return}mano(s,z[2],z[3],an,b[1]==="pluma"||b[1]==="sarten"?"puno":b[1],"skin",2.9,b[3])}
  function pluma(b){var z=b[0],d=dir(b[2]),x=z[2]+d[0]*1.6,yy=z[3]+d[1]*1.6,pd=dir(p.pa);if(f3){p.tip=[z[2]+d[0]*18,z[3]+d[1]*18];return}
   if(f2){var lu=p.pu||62,lb=p.pl||50;p.tip=pincelG(s,x-pd[0]*lb,yy-pd[1]*lb,x+pd[0]*lu,yy+pd[1]*lu,p,fn);return}
   var x1=x-pd[0]*6,y1=yy-pd[1]*6,x2=x+pd[0]*14,y2=yy+pd[1]*14;T(s,x1,y1,x2,y2,1.9,1.8,"pl",.15,{ink:"pl"});T(s,x+pd[0]*5,yy+pd[1]*5,x+pd[0]*7,yy+pd[1]*7,2.1,2.1,"mo",.2);T(s,x2,y2,x2+pd[0]*4,y2+pd[1]*4,1.9,.5,"pc",.4,{ink:"pn"});P0(s,x2+pd[0]*4.4,y2+pd[1]*4.4,"#ffffff");p.tip=[x2+pd[0]*5,y2+pd[1]*5]}
  function sarten(b){var z=b[0],pd=dir(p.pa),x=z[2]+dir(b[2])[0]*(f3?5:1.6),yy=z[3]+dir(b[2])[1]*(f3?5:1.6);T(s,x-pd[0]*3,yy-pd[1]*3,x+pd[0]*11,yy+pd[1]*11,1.9,1.8,"mo",.1,{ink:"sm"});var X=x+pd[0]*19,Y=yy+pd[1]*19;E(s,X,Y+1,10.4,9,"sa",-.1,{ink:"sa"});F(s,X,Y,8,6.6,"sa",1);F(s,X-.6,Y+.4,6.2,4.8,"#fff4e0",3);F(s,X+.6,Y,2.8,2.4,"#ffb02e",3);P0(s,X-.4,Y-1,"#fff6c8")}
  var BL,BR;if(p.zL!=="f"){BL=brazo(0);if(p.gL)mn2(BL)}if(p.zR==="b"){BR=brazo(1);if(p.gR==="pluma")pluma(BR);mn2(BR)}
  yield;
  /* cabeza */
  E(s,hx-1,hy-1,17.2,16,"hb",.05,{ink:"cab"});
  /* orejas esponjosas con interior rosa; en la fase 3 crecen y se encienden */
  function oreja(sd,e0){var K1=f3?1.18:1,bx=hx+sd*(f3?11.4:10.6)-.5,by=hy-7,hh=19*K1*(1-ab(e0)*.05),q=sd*e0*24*RD,cq=cos(q),sq=sin(q),I={ink:"or"+sd};
   function G(l){var o=[];for(var i=0;i<l.length;i+=2){var X=l[i]*sd,Y=l[i+1];o.push(bx+X*cq-Y*sq,by+X*sq+Y*cq)}return o}
   if(f2){/* orejitas de neón de los audífonos: marco de luz que rodea la oreja */var NC=sd<0?"#ff58c8":"#2cdcf5",NL=sd<0?"#ffb8ec":"#a8f8ff",l1=G([-6.4,-14,2,-hh-5.6,-6.4,-14,-7.6,-6]);PG(s,G([-8.6,-6,-6.6,-15,1.2,-hh-7,7,-hh-8,11.4,-10,11.6,1]),NC,2,{fx:1,nol:0});LN(s,l1[0],l1[1],l1[2],l1[3],.7,NL,{on:1});LN(s,l1[4],l1[5],l1[6],l1[7],.7,NL,{on:1});PG(s,G([-5.2,-3,-3.6,-13,3.2,-hh-2.6,5.8,-hh-3,7.8,-8,7.8,2]),"#07050e",2,{fx:1,nol:1})}
   PL(s,G([-7,-3,-4.4*K1,-8,-.6,-13*K1,3.4*K1,-hh+1,5.4*K1,-hh,6.2*K1,-hh+5,6.6*K1,-7,6.4*K1,-1,5,4,-6,4]),"ha",sd<0?.22:.06,I);
   PG(s,G([-3.8,-1,-1.6,-8,3.6*K1,-hh+5.6,4,-7,4,1]),f3?"hn":"ro",function(X,Y){return Y>by-3?1:(X-bx)*sd<.6?(Y<by-9?3:2):3},{nol:1,nocast:1});
   /* pelusa */PG(s,G([-4,2,-2.6,-5,-.6,-1.4,1,-6.6,2,-1.4,4,-4.6,4,2]),"cd",2,{nol:1,nocast:1})}
  oreja(-1,p.oL);oreja(1,p.oR);
  yield;
  /* mechones que enmarcan la cara, detrás del rostro */
  MC(s,[hx+11,hy-6,3.8,hx+13.6,hy+6,3.4,hx+13.2+sw*.3,hy+18,3,hx+15+sw*.8,hy+30-pe*.3,.8],"ha",-.12,{ink:"ld"},null,1.1);if(f2)MC(s,[hx+11,hy-6,3.8,hx+13.6,hy+6,3.4,hx+13.2+sw*.3,hy+18,3,hx+15+sw*.8,hy+30-pe*.3,.8],"pc",.1,{ink:"ld",de:.76});
  /* rostro */
  s.fill(function(X,Y){var dx=X-hx-.5,dy=Y-hy;if(dy<-9||dy>13.6)return false;var w=dy<4?12:12-pw((dy-4)/9.6,1.7)*8.4;return dx>-w&&dx<w*.97},[hx-14,hy-10,hx+14,hy+14],"skin",function(X,Y){var dx=X-hx,dy=Y-hy;return dy<1&&ab(dx)<12||dx>9.4-mx(0,dy-4)*.7?2:3},{ink:"cara"});
  yield;
  /* flequillo: cúpula en mechones anchos, puntas y anillo de brillo */
  var tp=[[-13.4,7],[-8.6,1.2],[-4.2,2.4],[.2,.8],[4.6,2.2],[8.8,1.2],[13.2,7]],fo=sin(a-.7)*.5+sw*.25;
  function borde(X){var u=X-hx-fo;for(var i=0;i<6;i++){var A0=tp[i],B0=tp[i+1];if(u>=A0[0]&&u<=B0[0]){var k=(u-A0[0])/(B0[0]-A0[0]),v=mn(A0[1],B0[1])-(i===0||i===5?5:3.8),q=k<.62?A0[1]+(v-A0[1])*pw(k/.62,.75):v+(B0[1]-v)*pw((k-.62)/.38,1.3);return hy+q}}return hy+7}
  function cup(X,Y){var dx=(X-hx)/14.4,dy=(Y-hy+2)/16.4;if(Y>hy-2){if(ab(X-hx-fo)>13.4+(Y-hy)*.04)return false}else if(dx*dx+dy*dy>1)return false;return Y<=borde(X)}
  s.fill(cup,[hx-16,hy-18,hx+16,hy+9],"ha",function(X,Y){var dx=X-hx+2,dy=Y-hy+17,an=Math.atan2(dx,dy),d=Math.hypot(dx,dy*1.05),z=an*3.4+.35;z-=Math.floor(z);
   var L=10+ab(an)*1.4+(z<.5?z:1-z)*4;if(z*mx(1,d*.139)<.75&&d>8)return Y>borde(X)-4.5?0:1;if(d>L&&d<L+3)return X>hx+6?3:4;return X-hx>5+(Y-hy+17)*.2?1:2},{ink:"fleq"});
  if(f3)[[-7.4,"#ff7af0","#ffc8fa"],[6.4,"#2ccaf0","#9af4ff"]].forEach(function(z){s.fill(function(X,Y){var u=(Y-hy+17)/18,x0=hx-1+z[0]*u*1.1+fo*u;return ab(X-x0)<.7+u*.9&&u>.12&&cup(X,Y)},[hx-14,hy-18,hx+14,hy+8],z[1],null,{fx:1,on:1,nol:1});s.fill(function(X,Y){var u=(Y-hy+17)/18,x0=hx-1.6+z[0]*u*1.1+fo*u;return ab(X-x0)<.6&&u>.35&&u<.75},[hx-14,hy-18,hx+14,hy+8],z[2],null,{fx:1,on:1,nol:1})});
  cara(s,p,hx,hy);yield;
  if(f3){/* bigotitos de luz */[-1,1].forEach(function(d){LN(s,hx+.5+d*9,hy+9,hx+.5+d*17,hy+7.4-p.ow,.5,"#ffd0fa");LN(s,hx+.5+d*9,hy+11,hx+.5+d*16.4,hy+12-p.ow*.5,.5,"#ffd0fa")})}
  yield;
  /* patilla larga del lado cercano */
  MC(s,[hx-12.6,hy-6,2.8,hx-15.4,hy+3,3,hx-15+sw*.2,hy+13,2.6,hx-14+sw*.4,hy+21,.8],"ha",.16,{ink:"li"},null,1.1);
  /* trenza al frente: seis nudos grandes */
  var n=6,tx=hx-12.4,ty=hy+14.5,X,Y;function tr(k){return[tx+k*4.4+sin(a-.8-k*2)*k*1.6+sw*k*.9,ty+k*35-pe*k*.5]}
  MC(s,[hx-14,hy+6,1.6,tx-1.2,ty,2.8,tr(.1)[0],tr(.1)[1],2.6],"ha",.1,{ink:"t0"});
  for(i=n-1;i>=0;i--){k=i/n;q=tr(k);X=q[0];Y=q[1];var r=3.9-k*.9;MC(s,[X+r*.95,Y-2,r*.5,X+r*.5,Y+1.8,r*.7,X-r*.5,Y+5.2,r*.3],"ha",.02,{ink:"t"+i+"a"});MC(s,[X-r*.95,Y-3.4,r*.5,X-r*.55,Y+.6,r*.74,X+r*.4,Y+4.4,r*.36],"ha",.34,{ink:"t"+i+"b"})}
  q=tr(1);X=q[0];Y=q[1];MC(s,[X,Y-1,2.2,X-.6+sw*.2,Y+4,3,X-1.6+sw*.4,Y+10.5,.6],f2?"pm":f3?"hn":"ha",.12,{ink:"pt"},null,1.2);mono(s,X,Y-.5,3.4,"mo",sw*.2,0);
  yield;
  /* audífonos de la fase 2: diadema y copas con aro de luz */
  if(f2){MC(s,[hx-15,hy+1,1.8,hx-14.6,hy-10,2,hx-7,hy-18.6,2.1,hx+.6,hy-20,2.1,hx+8,hy-18.4,2,hx+15,hy-10,1.8,hx+15,hy+1,1.6],"au",.25,{ink:"dia"});
   E(s,hx-15.4,hy+5,5.4,7,"au",.2,{ink:"cop"});F(s,hx-16,hy+5,3.6,5,"pm",2);F(s,hx-16,hy+5,2,3.2,"au",1);P0(s,hx-17,hy+3,"#ffffff");E(s,hx+15.6,hy+5,3.4,6.2,"au",-.05,{ink:"cop"});F(s,hx+16.4,hy+5,1.7,4.2,"pc",2)}
  mono(s,hx-9.5,hy-11.5,f2?3.2:3.8,"mo",sw*.2,f2?0:1);
  if(p.zL==="f"){BL=brazo(0);if(p.gL)mn2(BL)}
  if(BR){}else if(p.gR==="pluma"){BR=brazo(1);if(!f3)pluma(BR);mn2(BR);if(f3)pluma(BR)}else if(p.gR==="sarten"){BR=brazo(1);sarten(BR);mn2(BR)}else{BR=brazo(1);mn2(BR)}
  if(p.fxm)p.fxm(s,p,BL,BR,hx,hy);
  if(f3)huellas(true)}};
/* pincel digital gigante: mango con anillos de luz, virola cromada y cerdas cargadas que gotean pintura */
function pincelG(s,x1,y1,x2,y2,p,fn){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;var nx=-dy,ny=dx,bx=x2-dx*22,by=y2-dy*22,I={ink:"pin"};
 T(s,x1,y1,bx,by,2,2.7,"pl",.1,I);T(s,x1-dx*2,y1-dy*2,x1+dx*5,y1+dy*5,2.4,2.8,"mo",.1,{ink:"pi2"});
 [[.3,"#2cf5ff"],[.36,"#ff58c8"],[.72,"#2cf5ff"]].forEach(function(z){var X=x1+dx*l*z[0],Y=y1+dy*l*z[0];LN(s,X-nx*3,Y-ny*3,X+nx*3,Y+ny*3,1,z[1],{on:1,onm:["pl"]})});
 T(s,bx-dx*7,by-dy*7,bx+dx*1,by+dy*1,3.4,5.2,"sa",.35,{ink:"vir"});LN(s,bx-dx*3-nx*5,by-dy*3-ny*5,bx-dx*3+nx*5,by-dy*3+ny*5,.6,"#262440",{on:1,onm:["sa"]});
 /* cerdas: gota grande que termina en punta */
 function lz(X,Y){var v=((X-bx)*nx+(Y-by)*ny)*(nx+ny<0?1:-1);return v>2.4?3:v<-3.4?1:2}
 var BB=[mn(bx,x2)-14,mn(by,y2)-14,mx(bx,x2)+14,mx(by,y2)+14];function den(X,Y){var u=((X-bx)*dx+(Y-by)*dy)/24,v=(X-bx)*nx+(Y-by)*ny;if(u<0||u>1)return-1;var w=u<.4?5+u*10.6:9.2*pw(mx(0,1-(u-.4)/.6),.78);v+=pw(mx(0,u-.45),2)*(p.cu||0)*2;return ab(v)<w?u:-1}
 function on(X,Y){return .14+.05*sin(((X-bx)*nx+(Y-by)*ny)*1.5)}
 plano(s,function(X,Y){return den(X,Y)>=0},BB,["#a8887c","#e6cdb4","#fff2de"],lz,{fx:1,nol:0,ink:"cer"});
 plano(s,function(X,Y){return den(X,Y)>on(X,Y)},BB,["#1478b4","#2cd0f0","#a4f6ff"],lz,{fx:1,nol:0,ink:"cer"});
 plano(s,function(X,Y){return den(X,Y)>.6+on(X,Y)*.7-.1},BB,["#b02c9c","#ff58c8","#ffb4ec"],lz,{fx:1,nol:0,ink:"cer"});
 /* gotas de luz: caen siempre hacia el piso */
 if(p.go!==0)for(var i=0;i<3;i++){var u=(fn+i/3)%1,X=bx+dx*(9+i*5)+(i-1)*4.6*(ab(dx)<.5?1:0),Y=by+dy*(9+i*5)+5+u*u*30;if(Y<124)gota(s,X,Y,u<.18?1.3:2,i%2?"pm":"pc")}
 return[x2,y2]}
/* guante de patita: enorme, esponjoso, con cojinetes que brillan cuando enseña la palma */
function pataG(s,x,y,a,g,sd){var d=dir(a),n=[d[1],-d[0]],X=x+d[0]*7,Y=y+d[1]*7,i,q,pal=g==="pata"||g==="abre"||g==="palma"||g==="pluma",I={ink:"pg"+sd};
 for(i=-1;i<2;i++)E(s,x+n[0]*i*4.4-d[0]*(1.6-ab(i)*.6),y+n[1]*i*4.4-d[1]*(1.6-ab(i)*.6),4,4,"cd",.2,{ink:"pu"+sd});
 E(s,X,Y,10,9.4,"gp",.2,I);for(i=-1;i<2;i++){q=dir(a+i*40);E(s,X+q[0]*(8.6+(i?0:.8)),Y+q[1]*(8.6+(i?0:.8)),4.9,4.9,"gp",.34,{ink:"pd"+i+sd})}
 if(pal){pad(X-d[0]*2,Y-d[1]*2,5.8,.84);for(i=-1;i<2;i++){q=dir(a+i*40);pad(X+q[0]*(9+(i?0:.8)),Y+q[1]*(9+(i?0:.8)),2.9,1)}}
 function pad(X,Y,r,k){F(s,X,Y,r,r*k,"#c0349c",0,{fx:1});F(s,X-.3,Y-.3,r-.8,r*k-.8,"#ff62d6",0,{fx:1});F(s,X-r*.3,Y-r*k*.35,r*.4,r*k*.36,"#ffe0fa",0,{fx:1})}}
/* cara de Mia, pixel por pixel */
var CK={K:"#2c1030",k:"#8a3c58",W:"#ffffff",w:"#fff6f4",z:"#e6bcd0",d:"#4a1c22",i:"#93421e",j:"#e88a30",g:"#ffd070",m:"#8c2848",R:"#c02c50",r:"#ff8ea4",c:"#ff8fa6",C:"#ffb0b8",n:"#f0a890",t:"#8ff0ff",T:"#e8fdff",h:"#7d4230"};
function cara(s,p,x,y){var e=p.eye,o=p.mo;function m(a,b,r){s.map(x+a,y+b,r,CK)}
 function cerN(){m(-10,3,["...KKKK...","..KKKKKK..",".KKk..kKK.","KK......KK","K.........","k........."])}
 function cerL(){m(3,3,["..KKK...",".KKKKK..","KKk.kKK.","K.....KK",".......K"])}
 function ojoN(){m(-10,-1,["...KKKKK..","..KKKKKKK.",".KKdddddKK","KKddddddiK",".wdWWWddi.",".wdWWWddiw",".widWdiiiw",".wijjiiWiw",".zijgggji.","..ijgggj..","...kkkkk.."])}
 function ojoL(){m(3,-1,["..KKKK..",".KKKKKK.","KKddddKK","KddddddK","dWWWddiw","dWWWddiw","idWdiiiw","ijjiiWiz","ijgggji.",".jgggj..","..kkkk.."])}
 if(e==="a"){cerN();cerL()}
 else if(e==="b"){m(-9,5,["K.......K","KKKKKKKKK",".k.k.k..."]);m(4,5,["K....K","KKKKKK","..k.k."])}
 else if(e==="t"){m(-9,3,["KK......","..KKK...",".....KK.","..KKK...","KK......"]);m(3,3,["....KK","..KK..","KK....","..KK..","....KK"])}
 else if(e==="w"){cerN();ojoL()}
 else{ojoN();ojoL()}
 /* rubor con rayitas */
 m(-10,9,[".cccc.","ccCcCc",".cccc."]);m(6,9,["cccc","CcCc","ccc."]);
 P0(s,x+1,y+7,"#f0a890");P0(s,x+2,y+7,"#dc8478");
 if(o==="w")m(-3,9,["m..m..m",".mm.mm."]);
 else if(o==="W")m(-3,9,["m.....m","mmmmmmm",".mRRRm.","..mrm.."]);
 else if(o==="O")m(-2,9,["mmmmmm","mRRRRm","mRrrRm",".mmmm."]);
 else if(o==="o")m(-1,9,[".mm.","mRRm",".mm."]);
 else if(o==="t")m(-3,9,[".m..m..","m.mm.mm"]);
 else m(-2,9,["m....m",".mmmm."]);
 if(p.su){var q=p.f%2;s.dots([x-13,y-6+q*2,x-13,y-5+q*2,x-14,y-4+q*2,x-13,y-4+q*2],"#8ff0ff",null,1);P0(s,x-14,y-5+q*2,"#ffffff")}}
/*MIA-FIN*/
/* ---------- poses de Mia ----------
   ata, atb, esp: 0 anticipación · 1 carga · 2 estirón · 3 golpe · 4 y 5 sostenido (pelo, cola y falda llegan tarde) · 6 y 7 regreso */
var NM={idle:8,mira:8,run:8,tele:6,ata:8,atb:8,esp:8,dib:8,can:8,sar:8,tired:4,hit:3,burla:8,ko:4};
/* arcos, chispas y corazón neón que acompañan un gesto */
function arco(s,x,y,r,a0,a1,c,g){for(var i=0;i<24;i++){var q=a0+(a1-a0)*i/24,w=a0+(a1-a0)*(i+1)/24;LN(s,x+cos(q)*r,y+sin(q)*r,x+cos(w)*r,y+sin(w)*r,(g||.8)*(.45+.55*i/24),c)}}
function chispa(s,x,y,r,c){x=rd(x);y=rd(y);for(var i=-r;i<=r;i++){P0(s,x+i,y,ab(i)<2?"#ffffff":c);P0(s,x,y+i,ab(i)<2?"#ffffff":c)}}
function corazon(s,x,y,r,m){s.fill(function(X,Y){var u=(X-x)/r,v=-(Y-y)/r+.18,q=u*u+v*v-.62;return q*q*q-u*u*v*v*v<=0},[x-r-1,y-r-1,x+r+1,y+r+2],m,function(X,Y){return X-x<-r*.1&&Y-y<r*.05?3:X-x>r*.55||Y-y>r*.6?1:2},{ink:"co"});F(s,x-r*.42,y-r*.38,r*.22,r*.18,"#ffffff",4)}
/* pone en p el valor que toca al cuadro f de cada tabla */
function pon(p,f,o){for(var k in o)p[k]=o[k][mn(f,o[k].length-1)];return p}
var MCU={x:[-1,-3,4,5,5,4,3,1],y:[3,6,0,2,2,1,1,0],le:[-3,-6,6,9,8,7,4,2],hx:[0,-1,1,2,2,2,1,.5],sw:[-1,1,2,-5,-7,-5,-3,-2],vi:[-2,2,3,-5,-10,-9,-6,-4],sk:[0,1.5,2,-3,-4.5,-3,-2,-1],ct:[2,5,6,1,-4,-3,0,1],cb:[0,1,2,3,-2,1,0,0],oL:[.3,.9,1.1,.8,.3,.1,0,0],oR:[.3,.9,1.1,.8,.3,.1,0,0]},MLI=[0,-2,2,6,7,5,3,1],
 PI0=[[-6,0,-2,8,0,2],[-8,0,-3,7,0,3],[-9,0,-3,13,-4,6],[-9,0,-3,13,0,5],[-9,0,-3,13,0,5],[-9,0,-3,13,0,5],[-7,0,-2,11,0,3],[-5,0,0,9,-3,4]];
function poseMia(st,f,ph){var n=NM[st],a=f/n*TAU,S=sin(a),c=cos(a),f2=ph===2,f3=ph===3,li=f3?5:f2?1.5:0,k,p={st:st,f:f,ph:ph,a:a,s:S,c:c,x:0,y:rd(.5-.5*c),le:1.5,hx:.5,hy:0,sw:S*1.1-2.4,li:li,vi:-4-(f3?2:0),sk:S*.7-1.4,fs:S*.35,ct:S*2,cb:c,ow:S,oL:0,oR:0,pi:[-4,0,0,9,-9+(c>0?0:1),4.5],aL:[-38,22],aR:[34,128],hl:0,hr:0,gL:"simple",gR:"pluma",pa:158,pu:64,pl:62,bk:0,ab:0,cu:0,go:1,eye:"a",mo:"w"};
 function reposo(){if(f2){p.aR=[42+S*1.4,100+c*2];p.pa=176;p.pu=69;p.pl=58-p.y;p.aL=[-40+S*2,24-c*3]}else if(f3){p.aR=[62+S*3,168+c*5];p.gR="pata";p.aL=[-40+S*2,-14-c*4];p.gL="simple"}else{p.aR=[34+S*2,128+c*3];p.aL=[-38+S*2,20-c*3]}}
 function atras(){if(f2){p.bk=146;p.go=0}}
 reposo();
 if(st==="idle"){p.oL=f===5?1:0}
 else if(st==="mira"){p.oR=f===2||f===3?1:0;p.oL=f===3?1:0;p.hx=f<5?1.6:.8;p.mo=f<4?"w":"W";p.sw-=1;if(f3)p.aR=[62+S*4,150+(f%4<2?20:-6)]}
 else if(st==="run"){p.le=4.5;p.y=-rd(ab(S)*2.6);p.sw=-5+c*1.2;p.vi=-9;p.li=li+4+ab(S)*2;p.sk=-4+S*1.4;p.fs=S*.5;p.ct=-3+c*3;p.cb=-c*2;p.pi=[-1+S*13,-mx(0,c)*11,c>0?5:1,3-S*13,-mx(0,-c)*11,c<0?5:1];p.aL=[-34+S*28,8+S*22];p.aR=[36-S*16,112-S*10];p.pa=140;p.mo="W";p.hy=ab(S)>.8?1:0;
  if(f2){p.aR=[58,98-S*4];p.pa=128+S*3;p.pu=60;p.pl=34;p.cu=5}if(f3){p.aR=[44-S*30,120-S*26];p.gR="simple"}}
 else if(st==="tele"){k=f?1:.5;p.x=f>1?-3+(f%2):-2*k;p.y=rd(4*k);p.le=-4*k;p.hx=0;p.sw=2.4;p.vi=2;p.li=li+7*k+(f>1?f%2*1.5:0);p.sk=2;p.ct=6+(f>1?f%2:0);p.cb=f%2*2;p.oL=p.oR=.9*k;p.pi=[-8,0,-3,7,0,2];p.aL=[-62,-20];p.aR=[112*k+20,168];p.pa=172;p.eye="t";p.mo="o";
  if(f2){p.aR=[60+k*62,120+k*76];p.pa=180+k*20+(f>1?f%2*2:0);p.pu=60;p.pl=46;p.go=0;p.cu=-6*k;p.zR="b"}
  if(f3){p.aR=[60+k*54,150+k*34];p.gR="abre";p.aL=[-60-k*54,-150-k*34];p.gL="abre"}
  p.fxm=function(s,p,L2,R){if(f<1)return;var t=f3?[R[0][2]+dir(R[2])[0]*8,R[0][3]+dir(R[2])[1]*8]:p.tip,u=((f-1)%5)/5,i;if(!t)return;for(i=0;i<6;i++){var q=i/6*TAU+f*.5,r=(f3||f2?20:13)*(1-u*.62);chispa(s,t[0]+cos(q)*r,t[1]+sin(q)*r,i%2?1:0,i%2?"#2cf5ff":"#ff5ea8")}if(!f2&&!f3){F(s,t[0],t[1],1.6+f*.5,1.6+f*.5,"#2cf5ff",4);F(s,t[0],t[1],.8+f*.3,.8+f*.3,"#ffffff",4)}}}
 else if(st==="ata"){pon(p,f,MCU);p.li=li+MLI[f];p.pi=PI0[f];p.mo=f<2?"o":f<6?"O":"W";p.eye=f<2?"t":"a";
  if(f2){p.aR=[[104,176],[132,214],[112,128],[88,84],[84,80],[84,82],[70,96],[54,100]][f];p.pa=[190,214,148,76,70,72,112,150][f];p.pu=[60,60,50,46,46,46,54,62][f];p.pl=[46,42,34,34,34,34,40,52][f];p.aL=[[-40,20],[-20,40],[-70,-50],[-74,-60],[-70,-52],[-66,-44],[-52,-10],[-44,10]][f];p.cu=[0,-7,10,-6,3,0,0,0][f];p.go=f<2||f>5?1:0;if(f<2)p.zR="b"}
  else if(f3){p.gR=f<2?"abre":f<6?"pata":"simple";p.gL="simple";p.aR=[[96,178],[110,194],[104,124],[84,84],[80,78],[80,82],[64,120],[60,152]][f];p.aL=[[-46,40],[-30,80],[-70,-20],[-76,-50],[-72,-46],[-66,-40],[-52,-20],[-44,-14]][f]}
  else{p.gR=p.gL="pata";p.zL="f";p.aR=[[62,168],[56,204],[92,120],[88,92],[86,90],[84,94],[62,116],[42,124]][f];p.aL=[[-50,140],[-52,150],[-40,120],[-44,130],[-46,136],[-48,140],[-46,110],[-40,50]][f];if(f===7)p.gL="simple"}
  p.fxm=function(s,p,L2,R,x,y){var X=cs0(p)+4,Y=60;if(f2){if(f===2)tajo(s,X+4,Y-2,70,26,-2.6,-.7,"#2cc8f0","#8ff6ff","#ffffff");if(f===3)tajo(s,X+4,Y-2,72,17,-1.7,.24,"#ff58c8","#2cd8f5","#ffffff");if(f===4)tajo(s,X+4,Y-2,72,8,-.9,.2,"#2cc8f0","#8ff6ff")}
   else if(f3){if(f===2)[0,1,2].forEach(function(i){tajo(s,X,Y,58-i*11,9,-2.3+i*.12,-.35,"#ff4fd8","#ffc8fa","#ffffff")});if(f===3)[0,1,2].forEach(function(i){tajo(s,X,Y,60-i*11,6,-1.3,.5-i*.06,"#ff4fd8","#ffd8fc","#ffffff")});if(f===4)[0,1,2].forEach(function(i){tajo(s,X,Y,61-i*11,3,-.5,.5-i*.06,"#ff4fd8","#ffc8fa")})}
   else{if(f===2)tajo(s,X,Y-4,42,15,-2.2,-.2,"#ff5ea8","#ffc0de","#ffffff");if(f===3)[0,1,2].forEach(function(i){tajo(s,X,Y-2,43-i*7,5,-1.2,.55,"#ff5ea8","#ffd0e6","#ffffff")});if(f===4)[0,1,2].forEach(function(i){arco(s,X,Y-2,42-i*7,-.3,.5,"#ff9ec8",.8)})}}}
 else if(st==="atb"){pon(p,f,MCU);p.li=li+MLI[f];p.pi=PI0[f];p.mo=f<2?"o":"W";p.eye=f===1||f===2?"t":"a";
  if(f2){/* barrido bajo: del lado izquierdo al derecho, a ras de piso */p.y=[2,5,3,2,2,2,1,0][f];p.aR=[[30,-30],[14,-60],[30,30],[72,62],[70,60],[68,62],[56,84],[46,98]][f];p.pa=[-84,-104,18,72,66,68,120,160][f];p.pu=[46,48,46,50,50,50,56,64][f];p.pl=[34,30,30,34,34,34,42,56][f];p.aL=[[-30,50],[-10,60],[-50,10],[-80,-60],[-78,-58],[-70,-50],[-50,-10],[-42,14]][f];p.cu=[0,-5,10,-8,3,0,0,0][f];p.go=f>5?1:0}
  else if(f3){/* brinco de gata con las dos patas por delante */p.y=[4,7,-4,-7,-7,-6,0,0][f];p.le=[-3,-5,8,9,9,8,4,2][f];p.pi=[[-8,0,-4,7,0,4],[-9,0,-5,7,0,5],[-16,-9,-4,4,-12,6],[-20,-14,-2,-4,-18,5],[-20,-15,-2,-4,-19,5],[-19,-13,-2,-3,-17,5],[-10,0,-3,11,0,5],[-5,0,0,9,-3,4]][f];p.gR=p.gL=f<2?"simple":"pata";p.zL="f";p.aR=[[24,60],[10,30],[92,100],[92,96],[92,94],[90,94],[70,110],[62,150]][f];p.aL=[[-40,30],[-46,10],[58,92],[64,92],[64,90],[62,92],[20,60],[-36,-8]][f];p.li=li+[0,-2,6,12,12,10,4,1][f];p.vi=[-2,2,-8,-15,-14,-13,-7,-5][f];p.ab=[0,-1,2,4,4,3,1,0][f]}
  else{p.aR=[[96,170],[118,196],[108,116],[90,90],[88,88],[86,90],[62,110],[42,124]][f];p.pa=[196,222,130,92,96,98,128,150][f];p.aL=[[-50,-10],[-40,20],[-72,-46],[-76,-54],[-72,-48],[-66,-40],[-50,-6],[-42,14]][f]}
  p.fxm=function(s,p,L2,R,x,y){var t=p.tip,X=cs0(p)+4,Y=60,i;if(f2){if(f===2){var ol=function(k1,c1){s.fill(function(X2,Y2){var u=(X2-56)/66,v=(Y2-106)/20,m=(u+.24)*(u+.24)*1.1+(v+.62)*(v+.62);return u*u+v*v<=1&&m>1&&m<k1},[-12,84,124,128],c1,null,{fx:1,nol:1,nocast:1})};ol(9,"#1c9cd0");ol(1.75,"#2cd8f5");ol(1.28,"#c8fbff")}if(f===2||f===3){var q=f===2?1:0;for(i=0;i<5;i++)gota(s,24+i*24+q*-8,113+(i%2)*5-q*4,3.2-(i%3)*.7,i%2?"pm":"pc")}if(f===3)tajo(s,X-14,Y-30,96,13,1.9,.72,"#ff58c8","#2cd8f5","#ffffff");if(f===4)tajo(s,X-14,Y-30,96,6,1.4,.74,"#2cc8f0","#8ff6ff")}
   else if(f3){if(f===2||f===3)[0,1].forEach(function(i){tajo(s,X+18,Y-3,44-i*12,f===2?10:6,-1.1,.9,"#ff4fd8","#ffd8fc","#ffffff")})}
   else{if(f===2)tajo(s,X,Y,58,20,-2.5,-.5,"#2cb8e8","#8ff6ff","#ffffff");if(f===3)tajo(s,X,Y,58,13,-1.8,-.02,"#ff5ea8","#2cf5ff","#ffffff");if(f===4)tajo(s,X,Y,58,6,-1.1,-.02,"#2cb8e8","#8ff6ff");if(f>2&&f<6&&t)chispa(s,t[0],t[1],f===3?4:2,"#2cf5ff")}}}
 else if(st==="esp"){/* corazón con las manos: junta, lo saca y late */var hx3=[0,0,1,1,1,1,1,0][f];pon(p,f,{y:[3,4,-2,-3,-2,-3,0,0],le:[-1,-1,0,0,0,0,1,1.5],sw:[1,2,-1,1,2,1,-1,-2],vi:[0,3,-4,-2,1,-1,-3,-4],sk:[1,2,-1,0,1.4,0,-1,-1],ct:[2,5,7,5,3,5,3,1],cb:[0,1,2,-1,1,-1,0,0],oL:[0,.6,0,.4,0,.4,0,0],oR:[0,.6,0,.4,0,.4,0,0],ab:[0,-1,2,1,0,1,0,0]});p.li=li+[-1,-2,5,6,4,6,3,1][f];p.hx=1;p.pi=f<2?[-7,0,-2,9,0,2]:[-4,0,0,9,-12,6];p.gR=p.gL=f<7&&(f3||f>1)?"abre":"simple";p.zL="f";p.mo=f<2?"w":"W";atras();
  if(f3){p.aL=[[-60,-20],[-70,-60],[-66,24],[-66,22],[-66,26],[-66,22],[-56,10],[-44,-8]][f];p.aR=[[60,20],[70,60],[66,-24],[66,-22],[66,-26],[66,-22],[60,60],[62,150]][f];if(f>6){p.gL="simple";p.gR="pata"}}
  else{p.aL=[[-60,-30],[-72,-70],[-26,112],[-26,112],[-27,110],[-26,112],[-34,80],[-38,30]][f];p.aR=[[60,30],[72,70],[26,-112],[26,-112],[27,-110],[26,-112],[34,-40],[34,60]][f];p.hl=p.hr=f>1&&f<6?2:0}
  p.fxm=function(s,p,L2,R,x,y){var X=cs0(p)+.6,Y=62+p.y,r=[0,2,f3?13:10,f3?11.4:8.4,f3?12.6:9.6,f3?11.4:8.4,5,0][f],i,q;if(r>4)corazon(s,X,Y,r,"mo");else if(r)chispa(s,X,Y,3,"#ff9ec8");if(f>1&&f<7)for(i=0;i<5;i++){q=-2.75+i*.6;var g=[0,0,25,28,31,34,37][f];cora(s,x+cos(q)*(g+3),y+10+sin(q)*g,i%2?"#ff5ea8":"#ff9ec8")}if(f===2)for(i=0;i<8;i++){q=i/8*TAU+.2;LN(s,X+cos(q)*(r+4),Y+sin(q)*(r+4),X+cos(q)*(r+9),Y+sin(q)*(r+9),.8,"#ffd0e6")}}}
 else if(st==="dib"){p.le=3;p.hx=2;p.sw=-3+S;p.aR=[74+S*14,112+c*30];p.pa=118+c*26;p.mo=f<4?"w":"W";p.oR=f%4===1?1:0;if(f2){p.aR=[70+S*12,96+c*20];p.pa=112+c*20;p.pu=44;p.pl=36;p.cu=c*5;p.go=0}if(f3){p.gR="pata";p.aR=[70+S*16,112+c*30]}
  p.fxm=function(s,p,L2,R){var t=f3?[R[0][2]+dir(R[2])[0]*15,R[0][3]+dir(R[2])[1]*15]:p.tip,X=cs0(p)+(f2?52:f3?48:37),Y=f2?26:33,K2=f2?1.35:1.1,ox=0,oy=0;for(var i=0;i<=f*3+4;i++){var u=i/26*TAU,x=X+12*K2*pw(sin(u),3),y=Y-(9.6*cos(u)-3.8*cos(2*u)-1.4*cos(3*u)-.6*cos(4*u))*K2;if(i)LN(s,ox,oy,x,y,f2?1.8:1.2,i>f*3+1?"#ffffff":i%8<3?"#2cf5ff":"#ff5ea8");ox=x;oy=y}if(!f2)LN(s,t[0],t[1],ox,oy,.4,"#c8fbff");chispa(s,ox,oy,2,"#2cf5ff")}}
 else if(st==="can"){/* canta la votación: micrófono y dedo arriba, a ritmo */k=[0,1,2,1,0,1,2,1][f];p.y=[1,0,-2,-1,1,0,-2,-1][f];p.le=1+S*3;p.hx=S*1.2;p.sw=-c*3;p.vi=-3-c*3;p.ct=c*5;p.cb=S*2;p.gR="abre";p.aR=[128+S*7,170+c*10];p.gL="puno";p.zL="f";p.aL=f3?[-46,104]:[-30,146];p.mo=f%4<2?"W":"O";p.pi=[-6,f<4?-k*2:0,0,8,f<4?0:-k*2,2];atras();
  p.fxm=function(s,p,L2){var z=L2[0],g=f3?5:0;T(s,z[2]+1+g,z[3]-1-g,z[2]+3+g,z[3]-7-g,1.6,1.8,"pl",.2,{ink:"mi"});E(s,z[2]+3.4+g,z[3]-9-g,3.4,3.4,"mo",.35,{ink:"mi"});for(var i=0;i<3;i++){var u=(f/8+i/3)%1,X=cs0(p)+30+i*9,Y=62-u*52;F(s,X,Y,2.4,1.9,i%2?"#ff9ae8":"#2cf5ff",4);FX(s,X+1.4,Y-8,1,8,i%2?"#ff9ae8":"#2cf5ff");FX(s,X+1.4,Y-8,4,2,i%2?"#ff9ae8":"#2cf5ff")}}}
 else if(st==="sar"){pon(p,f,MCU);p.li=li+MLI[f];p.pi=PI0[f];p.gR="sarten";p.aR=[[116,164],[132,186],[108,118],[82,82],[80,80],[80,84],[70,104],[56,120]][f];p.pa=[178,206,136,88,84,88,112,140][f];p.aL=[[-58,-10],[-50,10],[-70,-44],[-76,-54],[-72,-48],[-64,-36],[-50,-6],[-42,14]][f];p.mo=f<2?"o":"O";atras();
  p.fxm=function(s,p){var X=cs0(p)+4,Y=60;if(f===2)tajo(s,X,Y,60,18,-2.4,-.5,"#e8a848","#fff0c0","#ffffff");if(f===3)tajo(s,X,Y,60,10,-1.6,-.05,"#e8a848","#fff0c0","#ffffff")}}
 else if(st==="tired"){p.y=6+rd(.6-.6*c);p.le=5;p.hx=2;p.hy=4;p.sw=1;p.vi=0;p.li=-3;p.sk=1;p.ct=-13;p.cb=2;p.oL=p.oR=2.6;p.pi=[-7,0,-3,8,0,3];p.aL=[-8,12+S*3];p.aR=[22,8-S*3];p.gR="simple";p.eye="t";p.mo="t";p.su=1;if(f2){p.gR="pluma";p.aR=[40,96-S*2];p.pa=172;p.pu=56;p.pl=49;p.go=0}if(f3){p.ct=-6;p.aL=[-20,4+S*3];p.gL="simple"}}
 else if(st==="hit"){/* reacción corta: se encoge, orejas atrás, pelo y falda llegan después */pon(p,f,{x:[-4,-5,-2],y:[1,3,1],le:[-7,-5,-1],hx:[-2,-1,0],hy:[1,2,0],sw:[4,-4,-3],vi:[6,-6,-5],sk:[3,-2,-2],ct:[8,-3,0],cb:[-3,3,1],oL:[1.8,2.2,.8],oR:[1.8,2.2,.8]});p.li=li+[8,3,1][f];p.pi=[[-9,0,-3,6,-7,6],[-9,0,-4,7,0,3],[-6,0,-1,9,-4,4]][f];p.aL=[[-80,-100],[-60,40],[-44,30]][f];p.aR=[[86,120],[70,150],[48,120]][f];p.gL=f3?"abre":"simple";p.gR=f3?"abre":"pluma";if(f2){p.pa=[150,158,170][f];p.pu=58;p.pl=44}p.eye="t";p.mo=f<2?"O":"o";p.fxm=function(s,p,L2,R,x,y){if(f<2)for(var i=0;i<3;i++)LN(s,x+16+i*2,y-10+i*9,x+22+f*3+i*2,y-14+i*10,.8,"#ffffff")}}
 else if(st==="burla"){/* manda corazones con las patitas: una y una, ladeando la cabeza */k=f<4?1:-1;var up=[.5,1,1,.6,.5,1,1,.6][f];p.x=k*up;p.y=[1,-1,-2,0,1,-1,-2,0][f];p.le=1+k*3*up;p.hx=k*2*up;p.sw=-k*3*up;p.vi=-3-k*2;p.sk=-k*2*up;p.ct=k*5*up;p.cb=-k*2;p.oL=k<0?.8:0;p.oR=k>0?.8:0;p.gL=p.gR="pata";p.zL="f";p.aL=k<0?[-74-up*32,-178-up*6]:[-72,f3?168:160];p.aR=k>0?[74+up*32,178+up*6]:[72,f3?186:200];p.pi=k>0?[-6,0,0,8,-7*up,4]:[-6,-7*up,0,8,0,0];p.mo=f%4<2?"w":"W";atras();
  p.fxm=function(s,p,L2,R,x,y){for(var i=0;i<4;i++){var u=(f/8+i/4)%1,d=i%2?1:-1,X=56+d*(30+u*30),Y=46-u*44+sin(u*7)*3;if(u<.12)chispa(s,X,Y,2,"#ff9ec8");else if(u>.3)coram(s,X,Y);else cora(s,X,Y,"#ff5ea8")}}}
 else if(st==="ko"){p.y=1;p.le=-1;p.hx=1;p.sw=S;p.pi=[-5,0,0,7,0,1];p.gR="abre";p.aR=[116,170+S*20];p.aL=[-26,92];p.gL=f3?"simple":"puno";p.zL="f";p.mo="W";p.oL=p.oR=c*.8;atras();p.fxm=function(s,p,L2,R,x,y){s.dots([x-9,y+8,x-9,y+9,x-10,y+9],"#8ff0ff",null,1);cora(s,x+(f3?-22:18),y-14-f%2,"#ff5ea8")}}
 return p}
function cs0(p){return 55+p.x+p.le}
A.mia.pose=poseMia;A.mia.nf=NM;

/* ======================= SAÚL ======================= */
var zP={skin:"#cf8c5e",ha:"#3c325a",gu:"#dedef2",pa:"#c6a67e",cu:"#9e6040",yu:"#d0a860",au:"#3c3560",ne:"#2cdcf5",mq:"#e8a848",qu:"#ffd84a",hb:"#ff7a1f",vd:"#3cc86a",pu:"#f04a5c",
 ch:"#2a3478",c2:"#ff8a2c",jo:"#343a66",gl:"#33305a",ja:"#1fb486",jc:"#4fe0c0",or:"#f4b83a",pi:"#76809e",p1:"#1fa060",p2:"#17a8b4",p3:"#2c6ad0",ag:"#2cc4ea",pn:"#1c8a92"};
/* rizo: bucle con volumen, hueco oscuro en espiral y brillo del lado de la luz */
function rizo(s,x,y,r,g,b){var I={ink:"rz"+rd(x*3+y*7)},i,q;s.fill(function(X,Y){var dx=X-x,dy=Y-y,a=Math.atan2(dy,dx);return dx*dx+dy*dy<=r*r*(1+.12*cos(a*3+g))},[x-r-1,y-r-1,x+r+1,y+r+1],"ha",function(X,Y){return -.55*(X-x)/r-.62*(Y-y)/r+(b||0)>-.25?2:1},I);
 for(i=0;i<9;i++){q=g+.6+i*.36;var d=r*(.6-i*.04);P0(s,x+cos(q)*d+r*.12,y+sin(q)*d+r*.12,"#120c22")}
 if((b||0)>-.15){var n=rd(r*1.5);for(i=0;i<=n;i++){q=-3.05+i/n*1.75;P0(s,x+cos(q)*r*.74,y+sin(q)*r*.74,i<n*.25||i>n*.8?"#6b5c96":"#9a8cc8")}}}
/* flor bordada de 5 pixeles con hojitas */
function borda(s,x,y,c,h){x=rd(x);y=rd(y);if(s.has(x,y)!=="gu")return;s.dots([x-1,y,x+1,y,x,y-1,x,y+1],c,null,1);s.dot(x,y,"#ffe45a",null,1);if(h)s.dots([x+(h>0?2:-2),y+1,x+(h>0?1:-1),y+2],"#1f9a5a",null,1)}
/* pluma de la capa: hoja de dos planos con su raquis */
function pluma3(s,x,y,an,l,w,m,ink){var d=dir(an),n=[d[1],-d[0]];function P(u,v){return[x+d[0]*l*u+n[0]*w*v,y+d[1]*l*u+n[1]*w*v]}
 PG(s,[].concat(P(0,-.4),P(.45,-1),P(.82,-.86),P(1,0),P(.82,.86),P(.45,1),P(0,.4)),m,function(X,Y){return((X-x)*n[0]+(Y-y)*n[1])*(n[0]+n[1]*.6<0?1:-1)>0?3:2},{ink:ink});var a0=P(.1,0),b0=P(.9,0);LN(s,a0[0],a0[1],b0[0],b0[1],.35,m==="p1"?"#0c5a44":m==="p2"?"#0c5a72":"#173a8a",{on:1,onm:[m]})}
/* esfera de agua de cenote con remolino */
function agua(s,x,y,r,g){s.ell(x,y,r,r,"ag",function(X,Y){var u=(X-x)/r,v=(Y-y)/r;return u*.6+v*.7<-.4?3:u*.5+v*.7>.42?1:2},{ink:"agu"});for(var i=0;i<10;i++){var q=g+i*.42,d=r*(.86-i*.075);P0(s,x+cos(q)*d,y+sin(q)*d,i<4?"#ffffff":"#b8fbff")}}
/* hilo de agua: chorro que sube serpenteando, con filo de espuma */
function chorro(s,p,ink){MC(s,p,"ag",.1,{ink:ink||"chr"});var q=p.slice();for(var i=0;i<q.length;i+=3){q[i]-=q[i+2]*.3;q[i+2]*=.36}MC(s,q,"#c8fbff",.3,{fx:1,nol:1})}
/* fase 1 «De Mérida» · fase 2 «Rankeada» (chamarra de jugador, audífonos, visor y guantes) · fase 3 «Guardián del cenote» (pectoral de jade, capa de plumas, brazaletes de piedra y agua) */
A.saul={w:172,h:138,ox:30,oy:8,dim:{1:[172,138,30,8],2:[172,142,30,12],3:[188,154,38,24]},cx:54,rim:[null,null,null],cara:[86,45],pal:zP,tx:{au:"cromo"},
 draw:function*(s,p){var ph=p.ph,f2=ph===2,f3=ph===3,i,k,q,c=54+p.x,y=p.y,cs=c+p.le,a=p.a,vi=p.vi,hx=rd(cs+1.5+p.hx),hy=rd(33+y+p.hy),fn=(p.f||0)/(NS[p.st]||8),lat=(rd(fn*8)%4);
  /* capa corta de plumas: tres hileras que se mecen y llegan tarde */
  if(f3){var cv0=p.cp;[[12,46,6.4,["p3","p2"],54,-1],[10,35,6.4,["p2","p1"],53,0]].forEach(function(R0,r){for(var j=0;j<R0[0];j++){var u=j/(R0[0]-1)*2-1,o=(u<0?-1:1)*pw(ab(u),.9);pluma3(s,cs+o*17,R0[4]+y+ab(u)*2,o*(50+r*6)+vi*(2-r*.5)+cv0*(u<0?-1:1)*(4-r)+sin(a-1-r*.5-ab(u)*1.4)*3,R0[1]-pw(ab(u),3)*8,R0[2],R0[3][j%2],"pl"+r+(j%2))}})}
  yield;
  /* paliacate rojo de jaranero: cuelga de la cintura y vuela hacia atrás */
  if(!f2){var PW=f3?24:30,px0=c-11;var pcy=function(u){return 79+y+u*(4-ab(vi)*.4)+sin(a-u*3.4)*(1+u*3.2)};
   s.fill(function(X,Y){var u=(px0-X)/PW;if(u<0||u>1)return false;var h=1.8+6*pw(u,.7),v=(Y-pcy(u))/h;return ab(v)<1&&u<.8+.2*ab(v)},[px0-PW-1,66+y,px0+1,100+y],"pu",function(X,Y){var u=(px0-X)/PW,h=1.8+6*pw(u,.7),v=(Y-pcy(u))/h;return v>.25+sin(u*6-a)*.3?1:v<-.45?3:2},{ink:"pc"});
   for(i=1;i<5;i++){var uu=i/5.4,hh=1.8+6*pw(uu,.7);FX(s,px0-uu*PW,pcy(uu)+(i%2?-.45:.4)*hh,2,1,"#fff0d0",{on:1,onm:["pu"]})}E(s,c-10.6,78.6+y,3,3,"pu",.3,{ink:"nu"})}
  yield;
  /* piernas */
  var L=p.pi,MP=f2?"jo":"pa";[[1,c+6.6],[0,c-6.2]].forEach(function(z){var j=z[0],fx=c+L[j*3],fy=L[j*3+1],kx=(z[1]+fx)/2+(L[j*3+2]||0),ky=98+y*.5+fy*.4,I={ink:"pp"+j},b=j?-.2:.08;
   T(s,z[1],79+y,kx,ky,7.6,6,MP,b,I);T(s,kx,ky,fx,(f2?112:116)+fy,6,f2?5:4.6,MP,b,I);
   if(f2){/* pants de jugador con raya de luz y tenis altos */LN(s,z[1]+(j?6:-6),82+y,kx+(j?5:-5),ky,.9,"#2cdcf5",{on:1,onm:["jo"]});LN(s,kx+(j?5:-5),ky,fx+(j?4:-4),110+fy,.9,"#2cdcf5",{on:1,onm:["jo"]});RC(s,fx-5.2,109+fy,10.4,3,"jo",.4,{ink:"pn"+j});
    PL(s,[fx-5,111.6+fy,fx+4.4,111.6+fy,fx+5.6,116.6+fy,fx+10,119.6+fy,fx+10,123+fy,fx-5.6,123+fy],"gu",j?-.1:.1,{ink:"te"+j});PG(s,[fx-5.4,118+fy,fx+1,116.8+fy,fx+4,122.6+fy,fx-5.6,122.6+fy],"c2",2,{on:1,onm:["gu"],nol:1});PG(s,[fx-6,122.4+fy,fx+10.6,122.4+fy,fx+10.4,126.4+fy,fx-5.8,126.4+fy],"ch",2,{ink:"sl"+j});FX(s,fx-6,124+fy,16.6,1,"#2cf5ff",{on:1,onm:["ch"]});for(i=0;i<2;i++)LN(s,fx+1,113.4+fy+i*2.4,fx+4.4,113.8+fy+i*2.4,.4,"#2a3478",{on:1,onm:["gu"]})}
   else{LN(s,kx-4.4,ky+1,kx+2.4,ky+3.4,.6,"#8a6e68",{on:1,onm:["pa"]});
    PL(s,[fx-5.2,123+fy,fx+8.6,123+fy,fx+9,126.4+fy,fx-5.6,126.4+fy],"yu",.05,{ink:"yu"+j});
    E(s,fx+1.6,121+fy,6.4,3.8,"skin",.1,{ink:"pie"+j});PG(s,[fx-5,118+fy,fx-1,117.6+fy,fx+1,123.6+fy,fx-5.4,123.6+fy],"cu",2,{ink:"cu"+j});PG(s,[fx+.6,117.8+fy,fx+5,119+fy,fx+8,123.6+fy,fx+4.4,123.6+fy],"cu",3,{ink:"cu"+j});
    if(f3){T(s,fx-3.4,115.4+fy,fx+3.8,115.4+fy,2.9,2.9,"ja",b+.2,{ink:"db"+j});[-2.6,.4,3.4].forEach(function(o){FX(s,fx+o,114+fy,1,3,"#b8ffe8",{on:1,onm:["ja"]})})}else T(s,fx-2.8,115.6+fy,fx+3.2,115.6+fy,2.6,2.6,"pa",b+.1,{ink:"db"+j})}});
  yield;
  /* brazos */
  function brazo(j){var sd=j?1:-1,sx=cs+sd*(f2?18.6:18),sy=55.4+y+(j?p.hr:p.hl),an=j?p.aR:p.aL,z=codo(sx,sy,an[0],an[1],13.5,12.5),d1=dir(an[0]),d2=dir(an[1]),I={ink:"br"+j},b=j?-.02:.08,nx=d1[1],ny=-d1[0],mx2=d2[1],my2=-d2[0];
   /* agua que sube en espiral por el brazo: tres listones que cruzan y van subiendo */
   function esp3(){if(!f3||!j)return;for(var i=0;i<2;i++){var u=((i+(fn*2)%1)/2),lo=u<.3,k=lo?u/.3:(u-.3)/.7,X=lo?sx+d1[0]*(10+4*k):z[0]+d2[0]*12*k,Y=lo?sy+d1[1]*(10+4*k):z[1]+d2[1]*12*k,e=lo?d1:d2,m=[e[1],-e[0]],r=lo?8.4:8.4-k*1.6;MC(s,[X-m[0]*r-e[0]*5,Y-m[1]*r-e[1]*5,1.4,X-m[0]*r*.6-e[0]*1,Y-m[1]*r*.6-e[1]*1,2.5,X+m[0]*r*.2+e[0]*1.4,Y+m[1]*r*.2+e[1]*1.4,2.9,X+m[0]*r+e[0]*2.4,Y+m[1]*r+e[1]*2.4,2,X+m[0]*(r+1.6)+e[0]*6,Y+m[1]*(r+1.6)+e[1]*6,.8],"ag",.1,{ink:"es"+i});MC(s,[X-m[0]*r*.7-e[0]*1,Y-m[1]*r*.7-e[1]*1,.6,X+m[0]*r*.1+e[0]*2,Y+m[1]*r*.1+e[1]*2,.9,X+m[0]*r*.8+e[0]*3,Y+m[1]*r*.8+e[1]*3,.5],"#e4feff",0,{fx:1,on:1,nol:1})}}
   if(f2){/* manga de la chamarra: ancha, con raya de luz, galones y puño */
    T(s,z[0]+d2[0]*4,z[1]+d2[1]*4,z[2],z[3],4.6,3.5,"skin",b,I);T(s,z[0],z[1],z[0]+d2[0]*5,z[1]+d2[1]*5,6.6,6,"ch",b,{ink:"mg"+j});T(s,sx-sd*2,sy-.4,z[0],z[1],8.4,6.8,"ch",b,{ink:"mg"+j});
    T(s,z[0]+d2[0]*6.6-mx2*3.6,z[1]+d2[1]*6.6-my2*3.6,z[0]+d2[0]*6.6+mx2*3.6,z[1]+d2[1]*6.6+my2*3.6,2,2,"c2",.2,{ink:"pu2"+j});
    LN(s,sx+d1[0]*2+nx*sd*4.4,sy+d1[1]*2+ny*sd*4.4,z[0]+nx*sd*3.4,z[1]+ny*sd*3.4,1,"#2cf5ff",{on:1,onm:["ch"]});
    for(i=0;i<2;i++){var gx=sx+d1[0]*(4+i*3.4)-nx*sd*1.4,gy=sy+d1[1]*(4+i*3.4)-ny*sd*1.4;LN(s,gx-nx*3,gy-ny*3,gx+d1[0]*1.8,gy+d1[1]*1.8,.7,"#ffd84a",{on:1,onm:["ch"]});LN(s,gx+nx*3,gy+ny*3,gx+d1[0]*1.8,gy+d1[1]*1.8,.7,"#ffd84a",{on:1,onm:["ch"]})}}
   else{T(s,z[0]-d1[0]*3,z[1]-d1[1]*3,z[0]+d2[0]*3,z[1]+d2[1]*3,5.2,5.4,"skin",b,I);T(s,z[0]+d2[0]*2,z[1]+d2[1]*2,z[2],z[3],5.5,3.5,"skin",b,I);if(!f3)LN(s,z[0]+d2[0]*3+d2[1]*1.2,z[1]+d2[1]*3-d2[0]*1.2,z[0]+d2[0]*8+d2[1]*.8,z[1]+d2[1]*8-d2[0]*.8,.4,"#a05a4a",{on:1,onm:["skin"]});
    /* manga con doblez */
    T(s,sx-sd*2,sy-.6,sx+d1[0]*8.4,sy+d1[1]*8.4,7.9,6.8,"gu",b,{ink:"mg"+j});var ex=sx+d1[0]*9.6,ey=sy+d1[1]*9.6;T(s,ex-nx*4.6,ey-ny*4.6,ex+nx*4.6,ey+ny*4.6,2,2,"gu",.2,{ink:"db"+j});
    borda(s,sx+d1[0]*5+nx*1.5,sy+d1[1]*5+ny*1.5,j?"#ff4f8a":"#ff8a1f",sd);
    if(f3)[[92,11,3.8,"p2"],[62,13,4.2,"p1"],[30,13,4.2,"p2"]].forEach(function(z2,i){pluma3(s,sx-sd*(5.4-i*.2),sy-6+i*.4,sd*z2[0]*.8+an[0]*.32+p.cp*sd*2+sin(a-1.4-i*.4)*2.4,z2[1],z2[2],z2[3],"hp"+j+i%2)});
    if(f3){/* brazalete de piedra con glifos de luz */T(s,z[2]-d2[0]*8,z[3]-d2[1]*8,z[2]-d2[0]*2.6,z[3]-d2[1]*2.6,5.8,5,"pi",b+.1,{ink:"bz"+j});var lz=lat%2?"#e8ffff":"#5ff8e8";for(i=0;i<2;i++){var ux=z[2]-d2[0]*(7.4-i*3.4),uy=z[3]-d2[1]*(7.4-i*3.4);LN(s,ux-mx2*3,uy-my2*3,ux-mx2*1,uy-my2*1,.55,lz,{on:1,onm:["pi"]});LN(s,ux+mx2*1.2,uy+my2*1.2,ux+mx2*3.2,uy+my2*3.2,.55,lz,{on:1,onm:["pi"]})}}
    else if(j){T(s,z[2]-d2[0]*2.4-d2[1]*2.6,z[3]-d2[1]*2.4+d2[0]*2.6,z[2]-d2[0]*2.4+d2[1]*2.6,z[3]-d2[1]*2.4-d2[0]*2.6,1.1,1.1,"pu",.2,{ink:"pul"});P0(s,z[2]-d2[0]*2.4,z[3]-d2[1]*2.4,"#ffe45a")}}
   esp3();
   return[z,j?p.gR:p.gL,an[1],sd]}
  function mn2(b){var z=b[0],g=b[1],d=dir(b[2]),ab1=g==="agua"||g==="orbe"?"palma":g==="mq"||g==="hb"||g==="bol"?"puno":g;mano(s,z[2],z[3],b[2],ab1,"skin",3.6,b[3]);
   if(f2&&g!=="pulgar"){/* guante de medio dedo: cubre la palma, deja los dedos y prende los nudillos */E(s,z[2]+d[0]*1.2,z[3]+d[1]*1.2,3.7,3.6,"gl",.1,{ink:"gt"});var X=z[2]+d[0]*2.6,Y=z[3]+d[1]*2.6;LN(s,X-d[1]*2.2,Y+d[0]*2.2,X+d[1]*2.2,Y-d[0]*2.2,.7,lat%2?"#c8fdff":"#2cf5ff",{on:1,onm:["gl"]})}}
  function trae(b){var z=b[0],d=dir(b[2]),x=z[2]+d[0]*2,yy=z[3]+d[1]*2,pd=dir(p.pa);if(b[1]==="mq")marq(s,x-pd[0]*4,yy-pd[1]*4,p.pa,p);else if(b[1]==="hb")haban(s,x+pd[0]*8,yy+pd[1]*8,p.f,1,f2);else if(b[1]==="agua"){var X=x+pd[0]*13,Y=yy+pd[1]*13;chorro(s,[x+pd[0]*3,yy+pd[1]*3,2.4,x+pd[0]*6+sin(a)*2,yy+pd[1]*6,2,X,Y+3,1.6],"ch2");agua(s,X,Y,p.ro||6.6,a)}}
  var BL,BR;if(p.zL==="b"){BL=brazo(0);if(p.gL&&p.gL!=="bol")mn2(BL)}if(p.zR==="b"){BR=brazo(1);trae(BR);mn2(BR)}
  yield;
  /* cuello de la chamarra por atrás */
  if(f2)PL(s,[cs-12,52+y,cs-10,43+y,cs-3,41+y,cs+6,41+y,cs+12,43+y,cs+14,52+y],"ch",-.3,{ink:"cc"});
  /* cuello y triángulo de piel */
  T(s,cs+1,44+y,cs+.5,52+y,7,8,"skin",-.3);PL(s,[cs-12,53+y,cs-5,46.6+y,cs+7,46.6+y,cs+13,53+y],"skin",-.35,{ink:"trap"});
  /* guayabera: hombros anchos, cintura angosta y faldón con aberturas. Tres planos limpios y un doblez */
  var h1=vi*1.2,ho=82+y,mc=(cs+c)*.5;PG(s,[cs-20,53+y,cs-9,48.4+y,cs+10,48.4+y,cs+20.4,53+y,cs+19,62+y,mc+12.8,71+y,c+13.4+h1*.6,80+y,c+14+h1,ho+1+p.on*.6,c+7+h1,ho+2.4-p.on,c+h1*.6,ho+.8+p.on,c-7+h1*.5,ho+2.4,c-13.6+h1*.3,ho+1-p.on*.5,c-12.8,78+y,mc-11.8,71+y,cs-18.6,62+y],"gu",function(X,Y){var u=(X-cs)/19,w=(Y-50-y)/32;if(u>.46+w*.1)return 1;if(u<-.3-w*.14&&w<.9)return 3;return 2},{ink:"gua"});
  raya(s,cs-11,62+y,cs-4,63.6+y,"#b4b4dc",["gu"]);raya(s,cs+5,63.6+y,cs+11,62+y,"#9a9ac8",["gu"]);raya(s,mc-10,75+y,mc-6,72+y,"#b4b4dc",["gu"]);
  /* escote abierto y cuello de camisa */
  PG(s,[cs-4,48+y,cs+5.4,48+y,cs+1,59+y],"skin",function(X,Y){return Y<51+y?1:X<cs+1?3:2},{ink:"esc"});
  PG(s,[cs-6.4,47+y,cs-3,48+y,cs+.4,57+y,cs-4,56+y,cs-8.4,51+y],"gu",3,{ink:"cl"});PG(s,[cs+7.4,47+y,cs+4.4,48+y,cs+1.4,57+y,cs+5.6,56+y,cs+9.6,51+y],"gu",2,{ink:"cl"});
  /* bordado: una guía de flores por lado y la botonadura */
  var FC=["#ff4f8a","#ff8a1f","#8a4ae8","#ff4f5c","#2c9cf0","#ff4f8a"],BO2=f2?[-4.4,6]:[-7,8];BO2.forEach(function(o,j){for(i=0;i<(f3?3:4);i++){k=(f3?.3:.1)+i*(f3?.24:.28);borda(s,cs+o+(c-cs)*k+vi*k*.7,57+y+k*24,FC[(i+j*2)%6],i%2?1:-1)}});
  for(i=0;i<22;i++)if(i%5!==1)P0(s,cs+1+(c-cs)*i/22,59.5+y+i,"#9a9ac8");
  yield;
  if(f2){/* chamarra abierta de jugador: dos frentes, orilla de luz, resorte naranja e insignia de rango */
   var o1=vi*1.1;[[-1,3],[1,1]].forEach(function(z){var d=z[0],X0=cs+(d<0?0:1);PG(s,[X0+d*6.6,46.6+y,X0+d*12,49.4+y,X0+d*21,53+y,X0+d*20.4,62+y,mc+d*15.6,72+y,c+d*16+o1*(d>0?1:.5),84+y,c+d*(7.4+ab(vi)*.4)+o1,84.6+y+p.on*.5,mc+d*7.4,70+y,X0+d*6.6,58+y],"ch",function(X){return d<0?(X<cs-12?3:2):(X>cs+11?1:2)},{ink:"fr"+d});
    PG(s,[c+d*16.2+o1*(d>0?1:.5),81.4+y,c+d*(7.6+ab(vi)*.4)+o1,82+y,c+d*(7.6+ab(vi)*.4)+o1,86.4+y+p.on*.5,c+d*15.8+o1*(d>0?1:.5),86+y],"c2",d<0?2:1,{ink:"rs"+d});
    LN(s,X0+d*7,47+y,X0+d*7,58+y,1,"#2cf5ff",{on:1,onm:["ch"]});LN(s,X0+d*7,58+y,c+d*(8+ab(vi)*.4)+o1,82+y,1,"#2cf5ff",{on:1,onm:["ch"]});
    PG(s,[X0+d*5,43+y,X0+d*11,45+y,X0+d*13,53+y,X0+d*7,51+y],"ch",d<0?3:2,{ink:"so"+d})});
   var ix=cs-13.4,iy=63+y,pr=lat===0;PG(s,[ix,iy-6,ix+5.4,iy,ix,iy+6,ix-5.4,iy],pr?"#fff6c8":"#ffc83a",2,{fx:1,nol:0,on:1});PG(s,[ix,iy-3.6,ix+3.2,iy,ix,iy+3.6,ix-3.2,iy],"#2a1a4a",2,{fx:1,on:1});s.map(rd(ix)-2,rd(iy)-2,["..w..",".w.w.","w.a.w",".a.a."],{w:"#ffffff",a:"#2cf5ff"})}
  if(f3){/* faja de piedra, paño del frente y pectoral de jade */
   RC(s,c-13.6,80.4+y,27.8,5.4,"pi",.15,{ink:"faj"});for(i=0;i<4;i++){var gx2=c-10.6+i*6.6;FX(s,gx2,82+y,3,1,(i+lat)%4?"#5ff8e8":"#ffffff",{on:1,onm:["pi"]});FX(s,gx2,83.4+y,1,1,"#5ff8e8",{on:1,onm:["pi"]});FX(s,gx2+2,83.4+y,1,1,"#5ff8e8",{on:1,onm:["pi"]})}
   var w3=vi*1.3;PG(s,[c-5,84+y,c+6,84+y,c+7+w3,99+y,c+1+w3*1.3,105+y,c-5.4+w3,99+y],"pn",function(X){return X<c-1+w3*.6?3:2},{ink:"pan"});LN(s,c-5.4+w3,98+y,c+1+w3*1.3,104+y,.9,"#f4c04a",{on:1,onm:["pn"]});LN(s,c+1+w3*1.3,104+y,c+7+w3,98+y,.9,"#c88a2a",{on:1,onm:["pn"]});PG(s,[c+.6+w3*.5,87.6+y,c+3.6+w3*.6,91+y,c+.6+w3*.7,94.4+y,c-2.4+w3*.6,91+y],"#5ff8e8",2,{fx:1,on:1})}
  /* audífonos al cuello (fase 1) */
  if(ph<2)MC(s,[cs-8,50+y,1.8,cs-7.6,45+y,1.8,cs-3,42.6+y,1.6],"au",.3,{ink:"ad"});
  yield;
  /* cabeza: melena de rizos atrás, oreja, rostro */
  if(f3){pluma3(s,hx-10,hy-6,-158+vi*2+sin(a-1)*4,27,4.4,"p2","pq1");pluma3(s,hx-11,hy-5,-134+vi*2+sin(a-1.4)*4,23,4.2,"p1","pq2")}
  var bz=[[13.4,-6.4,3.5],[-13.2,-5.8,3.7],[13.2,-11,4.3],[-13.2,-11,4.5],[9.6,-14.6,4.8],[-8.8,-14.8,4.9],[.6,-17,5.2],[-5.4,-11.6,4.4],[4.8,-12,4.6]];E(s,hx-.2,hy-7,12.2,10.4,"ha",-.6);/* lados al ras */PL(s,[hx-11.6,hy-9,hx-10.2,hy-9,hx-9.4,hy+2.6,hx-11.2,hy+3],"ha",-.5,{ink:"pat"});PL(s,[hx+10.2,hy-8,hx+12,hy-8,hx+11.6,hy+2,hx+10.6,hy+2.6],"ha",-.6,{ink:"pat"});
  bz.forEach(function(z,j){rizo(s,hx+z[0]+sin(a-1-j*.8)*.4+vi*.25*(z[1]<-8?1:.4),hy+z[1]+cos(a-j)*.25,z[2],j*1.7+.6,z[0]<0?.12:-.1)});
  yield;
  E(s,hx-10.6,hy+2.4,2.6,3.6,"skin",.05,{ink:"or"});P0(s,hx-11,hy+2,"#a05a4a");P0(s,hx-10.6,hy+3,"#a05a4a");
  s.fill(function(X,Y){var dx=X-hx-.6,dy=Y-hy;if(dy<-10||dy>13.8)return false;var w=dy<4?10.8:dy<9?10.8-(dy-4)*.14:10-pw((dy-9)/4.8,2.3)*4.2;return dx>-w&&dx<w*.98},[hx-12,hy-11,hx+13,hy+15],"skin",function(X,Y){var dx=X-hx,dy=Y-hy;if(dy<-2.6||dy>11.6)return 2;if(dy>6.4&&(dx<-7.6||dx>7.2)||dy>10.4&&Math.abs(dx-.6)>5.8)return 2;return dx>8.2-mx(0,dy-3)*.5?2:3},{ink:"cara"});
  if(f2&&p.st!=="ko")/* cristal del visor: tiñe la piel, los ojos se siguen viendo */s.fill(function(X,Y){var u=X-hx-.6,v=Y-hy;return ab(u)<10.6&&v>-1&&v<5.4-(ab(u)<1.6?1.4:0)},[hx-12,hy-2,hx+13,hy+7],"#7cc4c8",null,{fx:1,on:1,onm:["skin"],nol:1});
  caraS(s,p,hx,hy);
  if(f2&&p.st!=="ko"){/* armazón de luz: barra arriba, filo abajo y reflejo */s.fill(function(X,Y){var u=X-hx-.6,v=Y-hy+pw(ab(u)/11,2)*.6;return ab(u)<11.6&&v>-2.4&&v<-.4},[hx-12,hy-4,hx+13,hy+2],"#2cf5ff",null,{fx:1,nol:0});FX(s,hx-8,hy-2,7,1,"#e8ffff",{on:1});LN(s,hx-9.6,hy+5.4,hx-2,hy+5.8,.4,"#1a9cc0",{on:1});LN(s,hx+3,hy+5.8,hx+10.4,hy+5.4,.4,"#1a9cc0",{on:1});LN(s,hx+7,hy,hx+4.6,hy+4.6,.4,"#d8ffff",{on:1,onm:["#7cc4c8"]})}
  /* rizos del frente: caen sobre la frente con las puntas enroscadas */
  var fr=[[-9.6,-9.6,3.8],[9.8,-9.6,3.6],[-4.6,-11.4,4.4],[5,-11.6,4.4],[.4,-10.2,3.8]];fr.forEach(function(z,j){rizo(s,hx+z[0]+sin(a-.6-j)*.45+vi*.3,hy+z[1]+cos(a-j*1.3)*.25,z[2],j*2.1+2,z[0]<0?.2:.02)});
  if((p.cj|0)===3){if(f3)s.map(hx+3,hy-5,["..bbbbb.",".bbbbbbb","bbb..bbb"],SK);else s.map(hx+2,hy-8,["..NNNNNN.",".NNbbbbNN","NNbbbbbbN","Nbbb..bbb","NbN....NN"],SK)}
  if(!f3)MC(s,[hx-1,hy-8,2,hx-2.4,hy-5.4,1.6,hx-.6,hy-3.4+sin(a)*.2,1.3,hx+1,hy-4.6,.8],"ha",.1,{ink:"cz1"});
  else{/* diadema de jade con una piedra de agua */s.fill(function(X,Y){var u=(X-hx-.4)/12.4;return ab(u)<=1&&ab(Y-(hy-7+u*u*1.4))<1.9},[hx-13,hy-10,hx+14,hy-3],"ja",function(X){return X<hx-3?3:X>hx+7?1:2},{ink:"dd"});for(i=-3;i<4;i++)if(i)FX(s,hx+i*3.4,hy-7.6+i*i*.1,1,2,"#f4c04a",{on:1,onm:["ja"]});PG(s,[hx+.6,hy-11,hx+4,hy-7,hx+.6,hy-3.4,hx-2.8,hy-7],lat===0?"#c8fff6":"#5ff8e8",2,{fx:1,nol:0});FX(s,hx-.6,hy-8,2,1,"#ffffff",{on:1})}
  yield;
  /* audífonos de la fase 2 */
  if(f2){MC(s,[hx-12.6,hy-1,1.8,hx-14,hy-12,2,hx-7.6,hy-22,2.1,hx+1,hy-24.2,2.1,hx+9.4,hy-21.8,2,hx+15,hy-12,1.8,hx+13.8,hy-1,1.5],"au",.2,{ink:"ad"});MC(s,[hx-13.6,hy-13,.6,hx-7.4,hy-22.4,.8,hx+1,hy-24.6,.8,hx+9,hy-22.2,.7,hx+14.6,hy-13,.5],"#2cf5ff",0,{fx:1,on:1,nol:1});
   E(s,hx-13,hy+2.6,5,6.6,"au",.2,{ink:"ac"});F(s,hx-13.4,hy+2.6,3.4,4.8,"#2cf5ff",2,{fx:1});F(s,hx-13.4,hy+2.6,1.9,3,"#1c1a3c",2,{fx:1});F(s,hx-13.4,hy+2.6,.9,1.6,lat%2?"#ff8a2c":"#ffd84a",2,{fx:1});E(s,hx+13.6,hy+2.4,2.8,5.4,"au",-.05,{ink:"ac"});F(s,hx+14.2,hy+2.4,1.3,3.6,"#2cf5ff",2,{fx:1});MC(s,[hx-12,hy+8,1.1,hx-8,hy+12.4,1,hx-2.6,hy+12.6,1.3],"au",.2,{ink:"mic"});P0(s,hx-2,hy+12,"#2cf5ff")}
  if(!BL&&p.zL!=="f"){BL=brazo(0);if(p.gL&&p.gL!=="bol")mn2(BL)}if(!BR){BR=brazo(1);trae(BR);mn2(BR)}if(f3)pectoral(s,cs+.6,47+y,lat);if(!BL){BL=brazo(0);if(p.gL&&p.gL!=="bol")mn2(BL)}
  if(ph<2)[[-7.4,1],[9,-1]].forEach(function(z){E(s,cs+z[0],53+y,4.4,5,"au",.25,{ink:"ac"});F(s,cs+z[0]+z[1]*.4,53.2+y,2.9,3.4,"#2cf5ff",2);F(s,cs+z[0]+z[1]*.4,53.4+y,1.4,1.9,"au",1);P0(s,cs+z[0]-1.6,51+y,"#ffffff")});
  if(p.fxm)p.fxm(s,p,BL,BR,hx,hy)}};
/* pectoral: tres vueltas de placas de jade que se prenden por turnos y un disco de piedra con glifo */
function pectoral(s,x,y,lat){[[18.8,13.6,9,"jc"],[13.8,11.6,1,"or"],[11.8,7.4,6,"ja"]].forEach(function(r,j){s.fill(function(X,Y){var dx=X-x,dy=(Y-y)*1.08,d=Math.hypot(dx,dy);return d<=r[0]&&d>=r[1]&&dy>2.2+ab(dx)*.22},[x-r[0]-1,y,x+r[0]+1,y+r[0]+2],r[3],function(X,Y){if(j===1)return X-x<0?3:2;var q=Math.atan2(Y-y,X-x)/PI*r[2]+.5,k=q-Math.floor(q),pe=PI*(j?9.6:16)/r[2];if(k*pe<1.05)return 1;PX.lv(null);return(Math.floor(q)+lat+j)%4===0?4:X-x>10?2:3},{ink:"pt"+j,nocast:0})});
 E(s,x,y+17,5.6,5.4,"pi",.2,{ink:"dis"});arco(s,x,y+17,3.1,-2.4+lat*.4,2.2+lat*.4,"#5ff8e8",.9);FX(s,x-1,y+16,2,2,"#ffffff",{on:1})}
/* marquesita: crepa enrollada, queso de bola y papel */
function marq(s,x,y,a,p){var d=dir(a),n=[d[1],-d[0]],X=x+d[0]*20,Y=y+d[1]*20;T(s,x,y,X,Y,3.2,4.8,"mq",.12,{ink:"mq"});E(s,X,Y,4.8,4.5,"mq",.2,{ink:"mq"});F(s,X+d[0]*.6,Y+d[1]*.6,3.3,3.1,"mq",0);for(var i=-1;i<2;i++)T(s,X+n[0]*i*1.7,Y+n[1]*i*1.7,X+n[0]*i*2.6+d[0]*(3+ab(i)),Y+n[1]*i*2.6+d[1]*(3+ab(i))+ab(i),1.2,.8,"qu",.35);for(i=0;i<3;i++)LN(s,x+d[0]*(5+i*4.6)+n[0]*4,y+d[1]*(5+i*4.6)+n[1]*4,x+d[0]*(7.4+i*4.6)-n[0]*4,y+d[1]*(7.4+i*4.6)-n[1]*4,.55,"#b86a2c",{on:1,onm:["mq"]});T(s,x-d[0]*1.4,y-d[1]*1.4,x+d[0]*5,y+d[1]*5,3.6,4.2,"gu",.05,{ink:"pp"});LN(s,x+d[0]*2+n[0]*3.4,y+d[1]*2+n[1]*3.4,x+d[0]*4-n[0]*3.4,y+d[1]*4-n[1]*3.4,.5,"#ff4f5c",{on:1,onm:["gu"]})}
/* habanero encendido; en la rankeada arde en azul */
function haban(s,x,y,f,k,az){for(var i=0;i<5;i++){var u=((f/4+i*.23)%1);s.ell(x-3+i*1.6+sin(i*2+f)*1.2,y-5-u*11*k,3-u*2,3.6-u*2.4,az?"ne":i%2?"hb":"qu",flat(u<.4?3:2),{nocast:1})}
 s.fill(function(X,Y){var dx=X-x,dy=Y-y,w=dy<-1?5.2:5.2*Math.sqrt(mx(0,1-pw((dy+1)/7.4,2)));return dy>-4.6&&dy<6.4&&ab(dx+sin(dy*.7)*.4)<w-(dy<-3?1.4:0)},[x-7,y-6,x+7,y+8],"hb",function(X,Y){var dx=X-x;return dx<-1.6?3:dx>2.4?1:2},{ink:"hb"});FX(s,x-3,y-2.4,2,3,"#fff0c0",{on:1});E(s,x,y-4.6,2.8,1.4,"vd",.2,{ink:"vd"});T(s,x,y-5,x+1.6,y-8.4,1,.8,"vd",.2)}
/* cara de Saúl, pixel por pixel */
var SK={K:"#160c22",k:"#4a2438",b:"#1c1230",B:"#34264c",W:"#ffffff",w:"#fff2ea",z:"#d8a8a0",d:"#2c1420",i:"#6a341c",j:"#b8682c",n:"#a05a4a",N:"#cf8c5e",l:"#ffdcae",m:"#6c2434",M:"#c86058",t:"#8ff0ff"},SK3={};for(var kk in SK)SK3[kk]=SK[kk];SK3.d="#0c5a6a";SK3.i="#17b8c8";SK3.W="#eaffff";
function caraS(s,p,x,y){var e=p.eye,o=p.mo,cj=p.cj||0,TT=p.ph===3?SK3:SK;function m(a,b,r){s.map(x+a,y+b,r,TT)}
 /* cejas marcadas: 0 normal · 1 seria · 2 arriba · 3 una sola ceja levantada */
 if(cj===1){m(-9,-4,["bbbb....","bbbbbbb.",".bbbbbbb","....bbbb"]);m(3,-4,["...bbbb",".bbbbbb","bbbbbbb","bbbb..."])}
 else if(cj===2){m(-9,-5,[".bbbbbb.","bbbbbbbb","bbb..bbb"]);m(3,-5,[".bbbbb.","bbbbbbb","bbb..bb"])}
 else if(cj===3){m(-9,-3,["bbbbbbbb","bbbbbbbb"]);}
 else{m(-9,-4,["..bbbbb.","bbbbbbbb","bbbbbbbb"]);m(3,-4,[".bbbbb.","bbbbbbbb","bbbbbbb."])}
 if(e==="b"){m(-8,2,["K.....K","KKKKKKK"]);m(3,2,["K....K","KKKKKK"])}
 else if(e==="a"){m(-8,0,["..KKK..",".KK.KK.","KK...KK"]);m(3,0,[".KKKK.","KK..KK"])}
 else if(e==="t"){m(-8,1,["KKKKKKK",".zwiiw.","..kkk.."]);m(3,1,["KKKKKK","wiiwz.",".kkk.."])}
 else if(e==="x"){m(-8,1,["KK.....",".KKKK..","....KKK","KKKK..."]);m(3,1,[".....KK","..KKKK.","KKK....","...KKKK"])}
 else if(e==="o"){m(-8,0,["KKKKKK.","wwwwwwK","wwddwwK",".wdWiz.","..nnn.."]);m(4,0,["KKKKKK","wwwwwK","wddwwK",".dWiz.",".nnn.."])}
 else{/* mirada tranquila: párpado a media asta */
  m(-8,1,["KKKKKK.","wwdddwK",".wdWiz.","..nnn.."]);m(4,1,["KKKKKK","wdddwK",".dWiz.",".nnn.."])}
 /* nariz */
 s.dots([x+2,y+3,x+2,y+4,x+3,y+5],"#cf8c5e",null,1);s.dots([x,y+6,x,y+7,x+1,y+7,x+2,y+8,x+3,y+7,x+4,y+7,x+4,y+6],"#a05a4a",null,1);P0(s,x+2,y+5,"#ffdcae");P0(s,x+2,y+6,"#ffdcae");
 /* boca */
 if(o==="g")m(-3,9,["mmmmmmmm","mwwwwwwm",".mmmmmm."]);
 else if(o==="O")m(-2,8,[".mmmmm.","mwwwwwm","mkkkkkm","mkMMMkm",".mmmmm."]);
 else if(o==="u")m(-1,9,[".mmm.","mkkkm",".mmm."]);
 else if(o==="t")m(-2,9,[".mm..m.","m..mm.m"]);
 else if(o==="r")m(-2,9,["......mm","mmmmmmwm",".mwwwwm.","..mmmm.."]);
 else m(-3,10,["........m","mmmmmmmm.",".nnnnn..."]);P0(s,x+1,y+13,"#a05a4a");
 if(p.su){var q=p.f%2;s.dots([x-9,y-3+q*3,x-9,y-2+q*3,x-10,y-1+q*3,x+9,y+1+q*2,x+9,y+2+q*2],"#8ff0ff",null,1)}}
/* ---------- poses de Saúl ----------
   mismo orden que Mia: 0 anticipación · 1 carga · 2 estirón · 3 golpe · 4 y 5 sostenido · 6 y 7 regreso */
var NS={idle:8,mira:8,run:8,tele:6,ata:8,atb:8,esp:8,roca:4,tired:4,hit:3,burla:8,ko:4};
var SCU={x:[-2,-4,5,7,7,6,3,1],y:[2,5,-1,1,2,2,1,0],le:[-4,-7,7,10,9,8,4,2],hx:[0,-1,1,2,2,2,1,.5],hy:[0,1,-1,0,1,1,0,0],vi:[1,3,2,-5,-7,-5,-3,-1.5],cp:[1,3,4,-2,-4,-2,0,0],on:[1,2,3,3,2,2,1,1]},
 PS0=[[-9,0,-2,9,-3,3],[-10,0,-4,8,-8,5],[-11,0,-3,15,-3,7],[-12,0,-3,15,0,6],[-12,0,-3,15,0,6],[-12,0,-3,15,0,6],[-10,0,-2,12,0,4],[-9,0,-1.5,10,-1,2.4]];
function poseSaul(st,f,ph){var n=NS[st],a=f/n*TAU,S=sin(a),c=cos(a),f2=ph===2,f3=ph===3,w=f3?.7:.25,k,p={st:st,f:f,ph:ph,a:a,s:S,c:c,x:0,y:rd(.5-.5*c),le:1.5,hx:.5,hy:0,vi:S*w*2-2*w-1,cp:c,on:.6*c,pi:[-9,0,-1.5,10,-1,2.4],aL:[-24,16],aR:[22,104],hl:0,hr:0,gL:"puno",gR:"mq",pa:152,ro:0,eye:"m",mo:"s",cj:0};
 /* guardia de cada fase: marquesita en mano · puños arriba con el habanero azul · agua de cenote en la palma y la otra mano en la cadera */
 if(f2){p.pi=[-11,0,-2,12,-1,3];p.gR="hb";p.aR=[34+S*1.5,140+c*4];p.pa=180;p.aL=[-34-c*1.5,48+S*4]}
 else if(f3){p.pi=[-11,0,-2,12,-1,3];p.gR="agua";p.aR=[56+S*1.5,128+c*4];p.pa=180;p.aL=[-46-c,42+S*2];p.ro=6.4+S*.5}
 else{p.aR=[22+S*1.5,104+c*3];p.aL=[-24-c*1.2,16+S*2]}
 if(st==="idle"){if(f===5)p.eye="b"}
 else if(st==="mira"){p.cj=f<5?3:0;p.mo=f<5?"r":"s";p.hx=1.4;if(f===6)p.eye="b"}
 else if(st==="run"){p.le=3.5;p.y=-rd(ab(S)*2.4);p.vi=-3-w*3+S;p.cp=-2+c*2;p.on=2*c;p.pi=[-2+S*13,-mx(0,c)*10,c>0?5:1,3-S*13,-mx(0,-c)*10,c<0?5:1];p.aL=[-14+S*32,20+S*26];p.aR=[24-S*14,100-S*8];p.hy=ab(S)>.8?1:0;if(f2)p.aR=[34-S*22,128-S*8];if(f3)p.aR=[50-S*12,126-S*6]}
 else if(st==="tele"){k=f?1:.5;var tb=f>1?f%2:0;p.x=-3*k+tb;p.y=rd(5*k);p.le=-4*k;p.vi=2+w*2;p.cp=3*k+tb*1.5;p.on=2;p.pi=[-11,0,-3,10,0,4];p.cj=1;p.mo="s";p.zL="f";
  if(f3){p.gR="agua";p.aR=[118*k+20,176-tb*3];p.pa=180;p.ro=6+k*2+tb;p.aL=[-46,60];p.gL="abre"}else{p.gR="hb";p.aR=[118*k+14,176];p.pa=180;p.aL=f2?[-40,120]:[-20,74];p.gL=f2?"puno":"abre"}
  p.fxm=function(s,p,L2,R){var z=R[0];if(f<1)return;var u=((f-1)%5)/5,C2=f3?["#2cc4ea","#c8fbff"]:f2?["#2cf5ff","#ffd84a"]:["#ffd84a","#ff7a1f"];for(var i=0;i<6;i++){var q=i/6*TAU+f*.6,r=20*(1-u*.6),X=z[2]+cos(q)*r,Y=z[3]-(f3?15:9)+sin(q)*r;if(f3)gota(s,X,Y,1.6,"ag");else chispa(s,X,Y,i%2,C2[i%2])}}}
 else if(st==="ata"){/* lanzamiento de pítcher: carga atrás, estira y sigue el brazo */pon(p,f,SCU);p.pi=PS0[f];p.gR=f<2?(f2?"hb":f3?"agua":"mq"):f<6?"abre":f3?"palma":"puno";p.pa=[196,210,0,0,0,0,0,0][f];p.ro=6.4;p.aR=[[128,196],[150,222],[116,122],[86,86],[78,70],[72,62],[46,80],[30,100]][f];p.aL=f<2?[[-34,110],[-46,128]][f]:[[-60,-30],[-70,-44],[-66,-36],[-60,-26],[-44,10],[-30,18]][f-2];if(f<2)p.zR="b";p.cj=f<6?1:0;p.mo=f<2?"s":f<5?"O":"s";p.eye=f>1&&f<5?"o":"m";
  p.fxm=function(s,p,L2,R){var X=cs0(p)+8,Y=54,z=R[0],i;if(f3){if(f===2)tajo(s,X,Y,60,24,-2.5,-.5,"#1890c4","#4cdcf4","#ffffff");if(f===3)tajo(s,X,Y,62,15,-1.8,.06,"#1890c4","#4cdcf4","#ffffff");if(f===4)tajo(s,X,Y,62,7,-1,.1,"#1890c4","#c8fbff");if(f===3||f===4)for(i=0;i<4;i++)gota(s,X+44+(i%2)*10,Y-30+i*13+f*2,2.4-(i%2)*.6,"ag")}
   else{var C3=f2?["#1c8ad8","#2cf5ff","#ffffff"]:["#ff7a1f","#ffc85a","#fff6d0"];if(f===2)tajo(s,X,Y,54,20,-2.5,-.5,C3[0],C3[1],C3[2]);if(f===3)tajo(s,X,Y,54,11,-1.8,-.02,C3[0],C3[1],C3[2])}
   if(f===3){var hx2=z[2]+17,hy2=z[3];if(f3)agua(s,hx2,hy2,7.4,1);else haban(s,hx2,hy2,f,1,f2)}if(f===3||f===4)for(i=-1;i<2;i++)LN(s,z[2]+(f===3?27:12),z[3]+i*6,z[2]+(f===3?31:22)-ab(i)*3,z[3]+i*8,.8,f3?"#c8fbff":f2?"#8ff6ff":"#fff0c0")}}
 else if(st==="atb"){/* junta fuerza abajo y revienta con los dos brazos arriba */p.x=0;p.y=[3,7,-5,-3,-2,-3,0,0][f];p.le=[1,2,0,0,.6,0,1,1.5][f];p.hy=[1,3,-1,0,0,0,0,0][f];p.vi=[1,2,-6,-4,-3,-4,-2,-1.5][f];p.cp=[1,2,-6,6,5,6,2,0][f];p.on=3;p.pi=f<2?[-12,0,-5,13,0,6]:f<6?[-14,0,-4,15,0,4]:[-11,0,-2,12,0,3];p.gL=p.gR=f<2?"puno":f<6?(f2?"puno":"abre"):"puno";p.zL="f";p.aL=[[-24,60],[-16,74],[-110,-176],[-126,-164],[-128,-158],[-127,-162],[-70,-90],[-34,20]][f];p.aR=[[24,-60],[16,-74],[110,176],[126,164],[128,158],[127,162],[70,90],[34,90]][f];p.cj=f<6?1:0;p.mo=f<2?"s":f<6?(f%2?"O":"g"):"s";p.eye=f>1&&f<6?"o":f===1?"b":"m";
  p.fxm=function(s,p,L2,R){if(f<2||f>5)return;[L2[0],R[0]].forEach(function(z,j){var d=j?1:-1,X=z[2],Y=z[3],i,u;if(f3){/* columnas de agua que suben enroscadas */var h=[14,26,28,26][f-2],o=sin(f*1.6+j*2)*3;chorro(s,[X,Y-2,3.6,X+d*4+o,Y-h*.4,4.2,X-d*2-o*.6,Y-h*.75,3.6,X+d*3,Y-h,2.6,X+d*8,Y-h-1,1.8,X+d*9,Y-h+4,.8],"ch"+j);for(i=0;i<3;i++)gota(s,X+d*(8+i*4),Y-h+6+((i*7+f*5)%18),1.7,"ag")}
    else if(f2){/* anillos de energía en los puños */for(i=0;i<2;i++)arco(s,X,Y-1,8+i*4+f%2,f*1.4+i*2+j,f*1.4+i*2+j+2.6,i?"#ffd84a":"#2cf5ff",1.2);if(f===2)for(i=0;i<5;i++){u=-2.7+i*.55;LN(s,X+cos(u)*13,Y+sin(u)*13,X+cos(u)*19,Y+sin(u)*19,.9,"#e8ffff")}}
    else for(i=0;i<4;i++){u=((f/4+i/4)%1);s.ell(X+d*(1+i%3)+sin(i*2+f),Y-7-u*12,3.6-u*2.2,4.4-u*2.6,i%2?"qu":"hb",flat(u<.4?3:2),{ink:"fu"+j})}});
   if(f===2)for(var i=0;i<4;i++){var q=PI+.5+i*.72;LN(s,55+cos(q)*46,60+sin(q)*52,55+cos(q)*56,60+sin(q)*62,1,f3?"#c8fbff":f2?"#2cf5ff":"#ffd84a",{under:1})}}}
 else if(st==="esp"){/* jarana: zapateado de ocho tiempos, brazos arriba y tronido de dedos */k=f%2;var g2=f%4<2;p.y=k?1:-3;p.le=S*4;p.hx=S*1.4;p.vi=-S*4;p.cp=-c*4;p.on=2.4*c;p.pi=g2?[-7,0,0,8,k?0:-12,5]:[-7,k?0:-12,-5,8,0,0];p.gL=p.gR=k?"puno":"abre";p.zL="f";p.aL=[-112+S*12,-172+c*14];p.aR=[112+S*12,172+c*14];p.eye=f<6?"a":"m";p.mo="g";p.cj=f>5?3:2;
  p.fxm=function(s,p,L2,R){[L2[0],R[0]].forEach(function(z,j){if((f+j)%2)chispa(s,z[2]+(j?5:-5),z[3]-8,3,f3?"#5ff8e8":f2?"#2cf5ff":j?"#ff4f8a":"#ffd84a")});if(k){var X=54+(g2?8:-7),C2=f3?"#5ff8e8":f2?"#2cf5ff":"#ffd84a";LN(s,X-12,125,X-18,120,.9,C2);LN(s,X+14,125,X+20,120,.9,C2);LN(s,X-15,127,X-23,126,.8,C2);LN(s,X+17,127,X+25,126,.8,C2)}}}
 else if(st==="roca"){k=f/3;p.y=[8,5,2,0][f];p.x=0;p.le=[7,5,2,-2][f];p.hy=f<2?2:0;p.pi=[-13,0,-5,14,0,7];p.gL=p.gR="abre";p.zL="f";p.aR=[[42,78],[62,92],[84,112],[104,136]][f];p.aL=[[44,74],[56,84],[66,88],[74,98]][f];p.hl=1;p.cj=1;p.mo="g";p.eye=f===3?"o":"b";p.su=1;p.vi=0;p.cp=[-1,1,2,3][f]}
 else if(st==="tired"){p.y=8+rd(.7-.7*c);p.le=7;p.hx=3;p.hy=5;p.vi=0;p.cp=-2+c*.6;p.on=0;p.pi=[-10,0,-4,12,0,6];p.aL=[2,30];p.aR=[16,-14];p.hl=1;p.gR="simple";p.gL="simple";p.zL="f";p.eye="t";p.mo="t";p.su=1}
 else if(st==="hit"){/* aguanta el golpe: hombro atrás, brazo que cubre y ropa que llega tarde */pon(p,f,{x:[-3,-4,-2],y:[1,3,1],le:[-7,-5,-1],hx:[-2,-1,0],hy:[1,2,0],vi:[4,-3,-3],cp:[5,-3,0],on:[3,1,0]});p.pi=[[-11,0,-4,8,-6,5],[-11,0,-5,9,0,4],[-10,0,-2,10,0,3]][f];p.zL="f";p.aL=[[-50,120],[-44,130],[-34,60]][f];p.aR=[[64,120],[50,120],[32,110]][f];p.eye=f<2?"x":"m";p.cj=1;p.mo=f<2?"g":"s";p.fxm=function(s,p,L2,R,x,y){if(f<2)for(var i=0;i<3;i++)LN(s,x+18+i*2,y-12+i*9,x+25+f*3+i*2,y-16+i*10,.9,"#ffffff")}}
 else if(st==="burla"){/* ofrece la marquesita y levanta la ceja */var t=[0,.45,1,1.12,1,1,1,.4][f];p.gR="mq";p.x=0;p.y=[1,2,0,0,1,0,0,0][f];p.le=1+t*4;p.hx=.5+t*1.6;p.hy=f===4||f===6?1:0;p.vi=-1-t*1.4;p.cp=[1,2,-2,-1,0,1,0,0][f];p.aR=[22+t*44,104-t*14+(f===4?6:0)];p.pa=[152,150,132,122,134,124,134,146][f];p.aL=f2?[-34,48]:[-46,42];p.gL="puno";p.cj=f<1?0:3;p.mo=f<1?"s":"r";p.pi=[-9,0,-1.5,11,-1,3];
  p.fxm=function(s,p,L2,R){if(f<2||f>6)return;var z=R[0],d=dir(p.pa),X=z[2]+d[0]*22,Y=z[3]+d[1]*22;[[8,-9],[-3,-12],[13,2]].forEach(function(z2,i){var b=(f+i)%3;if(b)chispa(s,X+z2[0],Y+z2[1],b===1?1:3,i===1?"#fff0c0":"#ffd84a")})}}
 else if(st==="ko"){p.y=1;p.le=0;p.gR="pulgar";p.aR=[40,112+c*3];p.aL=[-46,42];p.eye="a";p.mo="g";p.cj=2;p.fxm=function(s,p,L2,R){chispa(s,R[0][2]+6,R[0][3]-12-f%2,2,"#ffd84a")}}
 return p}
A.saul.pose=poseSaul;A.saul.nf=NS;

/* ======================= BADBUNCIO (Kevin): ingeniero en energía con disfraz de caballa ======================= */
var kP={skin:"#cf8d62",ha:"#3b2a34",cr:"#94502e",cb:"#6a3626",cl:"#f0dcb4",oi:"#eab094",vc:"#29324e",rf:"#d2f23a",pt:"#c6cee2",sh:"#5c7fb4",pa:"#322f4a",bt:"#8c5630",ca:"#ffc02a",ne:"#2cf5ff",ro:"#ee3350",na:"#ff8424",cu:"#7a4a34",me:"#5c678a",az:"#29408e",bl:"#eceffa",tq:"#cfdcec",ar:"#dfe5f4",ju:"#262a40",vi:"#a45cff",ve:"#32c860",am:"#ffd23c"};
/* rehilete-aerogenerador: 6 aspas de papel (F1), 3 palas de turbina (F2) o 3 hojas de energía (F3) */
function rehi(s,x,y,R,g,ph,gira){var i,q,n=ph===1?6:3,M6=["ro","na","am","ve","ne","vi"];
 if(gira){for(i=0;i<3;i++)arco(s,x,y,R+2,g+i*TAU/3,g+i*TAU/3+1.1,ph===3?"#2cf5ff":"#e8f4ff",.8)}
 for(i=0;i<n;i++){q=g+i*TAU/n;function P(a,r){return[x+cos(q+a)*r*R,y+sin(q+a)*r*R]}var L;
  if(ph===1){L=[P(0,0),P(-.42,.62),P(-.12,1),P(.3,.78)];PG(s,[].concat.apply([],L),M6[i],2,{ink:"as"+i%2+(i>3)});L=[P(0,0),P(-.12,1),P(.3,.78),P(.36,.4)];PG(s,[].concat.apply([],L),M6[i],1,{ink:"as"+i%2+(i>3)});L=[P(-.36,.56),P(-.12,.98),P(-.16,.6)];PG(s,[].concat.apply([],L),M6[i],3,{nol:1})}
  else{L=[P(-.5,.12),P(-.3,.34),P(-.05,1.22),P(.05,1.22),P(.16,.4),P(.5,.12)];PG(s,[].concat.apply([],L),ph===3?"ne":"bl",ph===3?2:3,{ink:"as"+i});L=[P(.0,.1),P(.02,1.2),P(.05,1.22),P(.16,.4),P(.5,.12)];PG(s,[].concat.apply([],L),ph===3?"bl":"bl",ph===3?3:1,{ink:"as"+i});if(ph===2){L=[P(-.12,.96),P(-.05,1.22),P(.05,1.22),P(.07,.96)];PG(s,[].concat.apply([],L),"ro",2,{nol:1})}}}
 E(s,x,y,3.4,3.4,ph===1?"am":"me",.3,{ink:"cb"});F(s,x,y,1.5,1.5,"#eaffff",4)}
/* llama de energía en puntas (crin y cola del modo bot) */
function energia(s,P,m1,k){MC(s,P,"ne",.05,{ink:m1},null,0);var q=P.slice();for(var i=2;i<q.length;i+=3)q[i]*=.45;MC(s,q,"bl",.6,{nol:1})}
/* hélice carenada: aro de metal, hueco oscuro, tres palas con su barrido y buje de luz */
function helice(s,x,y,r,g){s.ell(x,y,r,r,"ar",function(X,Y){return (X-x)*.6+(Y-y)*.7<-r*.35?3:(X-x)*.6+(Y-y)*.7>r*.4?1:2},{ink:"he"});F(s,x,y,r-2.6,r-2.6,"#0f1630",0,{fx:1,nol:0,ink:"he2"});
 for(var i=0;i<3;i++){var q=g+i*TAU/3,A0=[];s.fill(function(X,Y){var d=Math.hypot(X-x,Y-y),w=Math.atan2(Y-y,X-x)-q;w-=Math.floor(w/TAU)*TAU;return d<r-3&&d>2&&w>TAU-.75},[x-r,y-r,x+r,y+r],"#1c5a8a",null,{fx:1,on:1,nol:1});function P(b,l){A0.push(x+cos(q+b)*l,y+sin(q+b)*l)}P(-.5,2);P(-.22,r-3.4);P(.12,r-3.4);P(.5,2);PG(s,A0,"#8ff6ff",0,{fx:1,on:1})}
 F(s,x,y,3,3,"#2a3050",0,{fx:1});F(s,x,y,1.8,1.8,"#ffb45a",0,{fx:1})}
A.badbuncio={w:192,h:150,ox:42,oy:20,dim:{3:[196,156,44,26]},cx:54,cara:[98,58],pal:kP,tx:{pt:"cromo",me:"cromo"},
 draw:function*(s,p){var ph=p.ph,i,k,q,c=54+p.x,y=p.y,cs=c+p.le,a=p.a,vi=p.vi,hx=rd(cs+1.5+p.hx),hy=rd(35+y+p.hy),b3=ph===3,mc=b3?"ju":"skin";
  /* fase 3: dos hélices carenadas en la espalda, siempre girando */
  if(b3){helice(s,cs-26,60+y,14.4,p.ga*2+p.a);helice(s,cs+27,43+y,14.4,-p.ga*2-p.a-.4)}
  yield;
  /* cola de caballo con moño */
  var cw=p.ct,TL=[c-9,79+y,3,c-19+vi*.3,78+y-cw*.4,5,c-28+vi,88+y-cw,5.6,c-28+vi*1.4,103+y-cw*1.2,4.4,c-34+vi*1.8,113+y-cw*1.6,.7];
  if(p.sit)TL=[c-9,82+y,3,c-20,84+y,4.6,c-32,88+y,4.6,c-42+sin(a),90+y,.8];
  if(b3){energia(s,TL,"co");}else{MC(s,TL,"cr",.12,{ink:"co"},null,1.5);var T2=TL.slice(3);for(i=2;i<T2.length;i+=3)T2[i]*=.34;MC(s,T2,"cl",.1,{ink:"co"});mono(s,c-14,79+y,3,"ro",vi*.2,0)}
  /* crin larga que vuela desde la nuca */
  var o1=sin(a-.8)*1.6,o2=sin(a-1.8)*2.6,CR=[hx-6,hy-13,4.6,hx-17,hy-15+o1*.4,6.2,hx-27+vi,hy-6+o1,6.6,hx-31+vi*1.6,hy+8+o2,5,hx-41+vi*2.2,hy+15+o2*1.4,.8];
  if(p.sit)CR=[hx-6,hy-13,4.6,hx-15,hy-10,6,hx-20,hy+2,6,hx-20,hy+16,4.6,hx-25,hy+26,.8];
  if(b3){for(i=3;i>=0;i--){var e0=sin(a-i*1.2)*3.4,e1=sin(a-i*1.2-1.3)*5,LG=[36,48,46,36][i];energia(s,[hx-1-i*1.8,hy-18+i*5,4.8,hx-13-i,hy-25+i*7+e0*.3,5.8,hx-8-LG*.52+vi*.7,hy-26+i*9.4+e0*.8,5,hx-6-LG*.8+vi*1.2,hy-22+i*10.2+e1*.8,3,hx-4-LG+vi*1.7,hy-28+i*11+e1*1.3,.5],"cr"+i)}}
  else{MC(s,CR,"cr",.12,{ink:"cr"},[.12,.3],1.5);var C2=CR.slice(3);for(i=2;i<C2.length;i+=3)C2[i]*=.3;for(i=1;i<C2.length;i+=3)C2[i]+=2;MC(s,C2,"cl",.05,{ink:"cr"});mono(s,hx-14,hy-14,3.2,"ro",vi*.3,1)}
  yield;
  /* fase 2: tanques de hidrógeno con mangueras */
  if(ph===2){[[18.5,-1],[-18,0]].forEach(function(z,j){var tx=cs+z[0],ty=33+y+z[1];RC(s,tx-2,ty-6,4,6,"me",.2,{ink:"va"});RC(s,tx-4,ty-8,8,2.6,"ro",.2,{ink:"va"});E(s,tx,ty+4,6.6,5.4,"tq",.2,{ink:"tq"+j});RC(s,tx-6.6,ty+3,13.2,33,"tq",.1,{ink:"tq"+j});FX(s,tx-6.4,ty+10,12.8,3,"#2cf5ff",{on:1,onm:["tq"]});FX(s,tx-6.4,ty+24,12.8,2,"#2cf5ff",{on:1,onm:["tq"]});s.map(rd(tx-4),rd(ty+15),["b.b....","b.b.bb.","bbb...b","b.b..b.","b.b.bbb"],{b:"#1c3a6a"})});
   MC(s,[cs-18,26+y,1.3,cs-8,20+y,1.4,cs+8,20+y,1.4,cs+18.5,25+y,1.3],"na",.1,{ink:"mg"})}
  if(b3){PL(s,[cs-18,42+y,cs+16,42+y,cs+12,58+y,cs-14,58+y],"ju",.1)}
  yield;
  /* piernas */
  var L=p.pi,KN=p.kn;[[1,c+6.6],[0,c-6.4]].forEach(function(z){var j=z[0],fx=c+L[j*3],fy=L[j*3+1],hy0=p.sit?80:80,kx=(z[1]+fx)/2+(L[j*3+2]||0),ky=98+y*.5+fy*.4,I={ink:"pp"+j},b=j?-.14:.08,M=ph===1?"pa":"ju";if(KN){kx=c+KN[j*2];ky=KN[j*2+1]}
   T(s,z[1],hy0+y,kx,ky,7.8,6.2,M,b,I);T(s,kx,ky,fx,115+fy,6.2,5,M,b,I);
   if(ph===1){PG(s,[kx-5,ky-10,kx+3,ky-10,kx+3.4,ky-2,kx-5,ky-2],"pa",3,{ink:"bo"+j,on:1});FX(s,kx-4,ky-9,6.6,1.4,"#1a1830",{on:1});LN(s,kx-4,ky+2,kx+3,ky+4,.6,"#1a1830",{on:1,onm:["pa"]});FX(s,fx-6,108+fy,12,2.4,"#d2f23a",{on:1,onm:["pa"]});
    PL(s,[fx-5.4,111+fy,fx+5,111+fy,fx+6,117+fy,fx+10,119.4+fy,fx+10,124+fy,fx-5.8,124+fy],"bt",.12,{ink:"bt"+j});PG(s,[fx-6,123.4+fy,fx+10.4,123.4+fy,fx+10.4,126.6+fy,fx-6,126.6+fy],"ju",2,{ink:"su"+j});for(i=0;i<3;i++)LN(s,fx+1,113+fy+i*2.2,fx+5,113.6+fy+i*2.2,.4,"#ffd9a0",{on:1,onm:["bt"]});PG(s,[fx+6,118.6+fy,fx+10,119.6+fy,fx+10,123+fy,fx+6,123+fy],"pt",2,{on:1,nol:1})}
   else if(ph===2){T(s,z[1],80+y,z[1]+(kx-z[1])*.62,80+y+(ky-80-y)*.62,8.6,8.4,"az",b,{ink:"sh"+j});q=[z[1]+(kx-z[1])*.7,80+y+(ky-80-y)*.7];LN(s,q[0]-7,q[1]+1,q[0]+7,q[1]+1,1,"#ffffff",{on:1,onm:["az"]});LN(s,z[1]+(j?6:-6),80+y,q[0]+(j?6:-6),q[1],1.1,"#ff8424",{on:1,onm:["az"]});LN(s,fx-6,104+fy,fx+6,104+fy,1,"#2cf5ff",{on:1,onm:["ju"]});
    PL(s,[fx-5,113+fy,fx+4,113+fy,fx+6,117+fy,fx+11,120+fy,fx+11,123+fy,fx-5.6,123+fy],"ro",.1,{ink:"bt"+j});PG(s,[fx-6,122.4+fy,fx+11.6,122.4+fy,fx+11,126.4+fy,fx-5.6,126.4+fy],"bl",2,{ink:"su"+j});LN(s,fx-1,120+fy,fx+5,116+fy,.8,"#ffffff",{on:1,onm:["ro"]});LN(s,fx-3,119+fy,fx+2,115.4+fy,.8,"#ffffff",{on:1,onm:["ro"]})}
   else{LN(s,z[1]+(j?4:-4),86+y,kx+(j?4:-4),ky-6,.8,"#2cf5ff",{on:1,onm:["ju"]});E(s,kx+1,ky,5.6,5,"ar",.2,{ink:"ro"+j});F(s,kx+2,ky,2,2,"ne",3);PL(s,[fx-6,103+fy,fx+5.4,103+fy,fx+7,117+fy,fx-7,117+fy],"ar",j?-.1:.14,{ink:"gr"+j});LN(s,fx+1,105+fy,fx+1.6,115+fy,.8,"#2cf5ff",{on:1,onm:["ar"]});PL(s,[fx-7,116+fy,fx+7,116+fy,fx+10.4,126.4+fy,fx+3,126.4+fy,fx+2,122+fy,fx+.6,126.4+fy,fx-8,126.4+fy],"ju",.35,{ink:"ca"+j});FX(s,fx-7,118+fy,14,1.2,"#ff8424",{on:1})}});
  yield;
  /* brazos */
  function brazo(j){var sd=j?1:-1,sx=cs+sd*15,sy=55.4+y+(j?p.hr:p.hl),an=j?p.aR:p.aL,z=codo(sx,sy,an[0],an[1],13,12),d1=dir(an[0]),d2=dir(an[1]),I={ink:"br"+j},b=j?-.02:.08,nx=d1[1],ny=-d1[0];
   if(ph===1){T(s,z[0],z[1],z[2],z[3],4.6,3.1,"skin",b,I);T(s,sx,sy,z[0]+d2[0]*1.4,z[1]+d2[1]*1.4,6.6,5.4,"sh",b,{ink:"mg"+j});T(s,z[0]+d2[0]*2.6-d2[1]*3.6,z[1]+d2[1]*2.6+d2[0]*3.6,z[0]+d2[0]*2.6+d2[1]*3.6,z[1]+d2[1]*2.6-d2[0]*3.6,1.9,1.9,"sh",.35,{ink:"db"+j})}
   else if(ph===2){T(s,z[0]-d1[0]*3,z[1]-d1[1]*3,z[0],z[1],4.6,4.6,"skin",b,I);T(s,z[0],z[1],z[2],z[3],4.6,3.1,"skin",b,I);T(s,sx,sy,sx+d1[0]*8,sy+d1[1]*8,6.8,6.2,"az",b,{ink:"mg"+j});LN(s,sx+d1[0]*9.4-nx*6,sy+d1[1]*9.4-ny*6,sx+d1[0]*9.4+nx*6,sy+d1[1]*9.4+ny*6,1.1,"#ff8424",{on:1,onm:["az"]});LN(s,sx+d1[0]*5-nx*6,sy+d1[1]*5-ny*6,sx+d1[0]*5+nx*6,sy+d1[1]*5+ny*6,.8,"#ffffff",{on:1,onm:["az"]});T(s,z[2]-d2[0]*4.6,z[3]-d2[1]*4.6,z[2]-d2[0]*2.4,z[3]-d2[1]*2.4,3.9,3.8,"ro",.2,{ink:"mu"+j})}
   else{T(s,sx,sy,z[0],z[1],4.8,4.2,"ju",b+.2,I);T(s,z[0],z[1],z[2],z[3],4.2,3.4,"ju",b+.2,I);T(s,z[0]+d2[0]*2.4,z[1]+d2[1]*2.4,z[2]-d2[0]*1.6,z[3]-d2[1]*1.6,5.8,4.6,"ar",b+.1,{ink:"gu"+j});LN(s,z[0]+d2[0]*4,z[1]+d2[1]*4,z[2]-d2[0]*3,z[3]-d2[1]*3,.7,"#2cf5ff",{on:1,onm:["ar"]});
    PL(s,[sx-sd*7,sy-7,sx+sd*5,sy-8.6,sx+sd*11,sy-3,sx+sd*9,sy+4.6,sx-sd*5,sy+5],"ar",j?-.05:.2,{ink:"ho"+j});PG(s,[sx+sd*4,sy-8.4,sx+sd*11,sy-3,sx+sd*9.4,sy+3.6,sx+sd*7,sy-2.6],"na",j?1:2,{on:1,nol:1})}
   return[z,j?p.gR:p.gL,an[1],sd]}
  function mn2(b){if(b[1]==="nada")return;var z=b[0];mano(s,z[2],z[3],b[2],b[1]==="asta"||b[1]==="tab"?"puno":b[1],mc,3.9,b[3])}
  /* asta con el rehilete en la punta */
  function asta(b){var z=b[0],d=dir(b[2]),x=z[2]+d[0]*1.8,yy=z[3]+d[1]*1.8,pd=dir(p.pa),x1=x-pd[0]*p.pl,y1=yy-pd[1]*p.pl,x2=x+pd[0]*p.pu,y2=yy+pd[1]*p.pu;T(s,x1,y1,x2,y2,1.7,1.5,"me",.25,{ink:"as"});for(i=0;i<3;i++)LN(s,x-pd[0]*(5+i*3)-pd[1]*2,yy-pd[1]*(5+i*3)+pd[0]*2,x-pd[0]*(6+i*3)+pd[1]*2,yy-pd[1]*(6+i*3)-pd[0]*2,.6,ph===3?"#2cf5ff":"#ff8424",{on:1,onm:["me"]});
   if(ph===2){MC(s,[cs+19,38+y,1.2,cs+25,46+y,1.4,(cs+22+x)/2,(yy+56+y)/2-5,1.4,x+1,yy-3,1.2],"na",.1,{ink:"mg2"})}
   rehi(s,x2,y2,p.rr||16.5,p.ga,ph,p.gi);p.tip=[x2,y2]}
  var BL,BR;if(p.zL==="b"){BL=brazo(0);mn2(BL)}if(p.zR==="b"){BR=brazo(1);if(p.gR==="asta")asta(BR);mn2(BR)}
  yield;
  /* torso */
  T(s,cs+1,44+y,cs+.5,52+y,5,6,mc,-.3);
  var Q=[cs-15,52.4+y,cs-7,48.6+y,cs+8,48.6+y,cs+15.4,52.4+y,cs+16,62+y,(cs+c)/2+15,72+y,c+14,82+y,c-13.4,82+y,(cs+c)/2-14.4,72+y,cs-15.6,62+y];
  if(ph===1){PG(s,Q,"sh",function(X){return X<cs-9?3:X>cs+9?1:2},{ink:"to"});PG(s,[cs-3,48.6+y,cs+5,48.6+y,cs+1.2,56+y],"skin",1,{nol:1});PG(s,[cs-6.6,47+y,cs-2.6,48.4+y,cs+.6,55.6+y,cs-5,54+y],"sh",3,{ink:"cl"});PG(s,[cs+7.6,47+y,cs+4.4,48.4+y,cs+1.6,55.6+y,cs+6.4,54+y],"sh",2,{ink:"cl"});
   /* chaleco oscuro con cintas reflejantes */
   PG(s,[cs-14.8,52+y,cs-7,49.4+y,cs-4.4,56+y,(cs+c)/2-3,68+y,c-3.4,83+y,c-14.4,83+y,(cs+c)/2-15.4,72+y,cs-16.2,61+y],"vc",function(X){return X<cs-10?3:2},{ink:"ch"});PG(s,[cs+15.2,52+y,cs+8,49.4+y,cs+6,56+y,(cs+c)/2+5,68+y,c+5,83+y,c+15,83+y,(cs+c)/2+16,72+y,cs+16.6,61+y],"vc",function(X){return X>cs+11?1:2},{ink:"ch"});
   LN(s,cs-10,51+y,(cs+c)/2-9.4,67+y,1.5,"#d2f23a",{on:1,onm:["vc"]});LN(s,cs+11.4,51+y,(cs+c)/2+11,67+y,1.5,"#b4d228",{on:1,onm:["vc"]});LN(s,cs-10,52+y,(cs+c)/2-9.4,67+y,.45,"#f4ffd0",{on:1,onm:["#d2f23a"]});
   for(i=0;i<2;i++)LN(s,c-17,70+y+i*2.4,c+18,70+y+i*2.4,i?.5:1.6,i?"#f4f8ff":"#d2f23a",{on:1,onm:["vc","#d2f23a","#b4d228"]});
   /* gafete y radio */
   raya(s,cs-3,52+y,c+.4,65+y,"#ee3350");raya(s,cs+5,52+y,c+1.4,65+y,"#c02444");s.map(rd(c-3),rd(65+y),["OOOOOOOO","OwwwwwwO","OwsswkkO","OwsswwwO","OwwwwkkO","OwwwwwwO","OOOOOOOO"],{O:"#0d0916",w:"#eef2fa",s:"#cf8d62",k:"#5c678a"});RC(s,cs-13,55+y,4.6,8,"ju",.4,{ink:"rd"});LN(s,cs-12,55+y,cs-12,50+y,.6,"#0d0916");P0(s,cs-11,57+y,"#ff3d4d");
   /* cinturón de herramienta */
   RC(s,c-14.6,81+y,29.6,4.4,"cu",.2,{ink:"ct"});RC(s,c-2,80.6+y,5,5,"am",.2,{ink:"hb"});PL(s,[c+7,83+y,c+15,83+y,c+15,92+y,c+8,92+y],"cu",.1,{ink:"bs"});T(s,c+10,83+y,c+9.4,77+y,1.2,1.2,"ro",.2);T(s,c+13,83+y,c+13.4,78+y,1.1,1.1,"pt",.2);RC(s,c-14,84+y,7,8,"am",.1,{ink:"mm"});FX(s,c-13,85.4+y,5,2.6,"#173a3a",{on:1});P0(s,c-12,86+y,"#7dffb0");P0(s,c-10,86+y,"#7dffb0");P0(s,c-11,89.6+y,"#0d0916")}
  else if(ph===2){PG(s,Q,"az",function(X){return X<cs-9?3:X>cs+9?1:2},{ink:"to"});PG(s,[cs-16,57+y,cs-9,50+y,cs-5,50+y,cs-12,66+y,cs-16,70+y],"na",2,{on:1,onm:["az"],nol:1});PG(s,[cs+16.4,57+y,cs+10,50+y,cs+6,50+y,cs+13,66+y,cs+17,70+y],"na",1,{on:1,onm:["az"],nol:1});PG(s,[cs-4.4,48.6+y,cs+6,48.6+y,cs+1,54+y],"skin",1,{nol:1});LN(s,cs-5,49+y,cs+1,54.6+y,.9,"#ffffff",{on:1});LN(s,cs+6.4,49+y,cs+1,54.6+y,.9,"#dfe5f4",{on:1});
   /* tirantes de los tanques y número de carrera */
   LN(s,cs-9,50+y,c-10,80+y,1.4,"#1a1c30",{on:1,onm:["az","na"]});LN(s,cs+11,50+y,c+11,80+y,1.4,"#1a1c30",{on:1,onm:["az","na"]});PG(s,[c-8,58+y,c+10,58+y,c+10.4,75+y,c-8.4,75+y],"bl",function(X,Y){return Y>72+y?1:3},{ink:"nu"});s.map(rd(c-6),rd(60.4+y),["kkkkkk.kkkkkk","kkkkkk.kkkkkk","kk..kk.....kk","kk..kk....kk.","kk..kk....kk.","kk..kk...kk..","kk..kk...kk..","kk..kk..kk...","kkkkkk..kk...","kkkkkk..kk..."],{k:"#1a1c30"});[[c-7,59],[c+9,59],[c-7,73.4],[c+9,73.4]].forEach(function(z){P0(s,z[0],z[1]+y,"#ee3350")});
   RC(s,c-14,80.4+y,28.4,4,"ju",.3,{ink:"ct"});FX(s,c-14,82+y,28,1,"#2cf5ff",{on:1})}
  else{PG(s,Q,"ju",2,{ink:"to"});PG(s,[cs-15,53+y,cs-6,49+y,cs+1,52+y,cs+8,49+y,cs+15.4,53+y,cs+15,64+y,cs+8,70+y,cs+1,72+y,cs-6,70+y,cs-15,64+y],"ar",function(X,Y){return Y>66+y||X>cs+8?1:X<cs-5&&Y<62+y?3:2},{ink:"pe"});PG(s,[c-11,73+y,c+12,73+y,c+9,81+y,c-8,81+y],"ar",1,{ink:"ab"});LN(s,c+.6,73+y,c+.6,81+y,.6,"#262a40",{on:1});LN(s,cs-13,56+y,cs-6,53+y,.7,"#ff8424",{on:1,onm:["ar"]});LN(s,cs+13.6,56+y,cs+8,53+y,.7,"#ff8424",{on:1,onm:["ar"]});
   /* núcleo: buje de turbina */
   var ux=cs+1,uy=61+y;F(s,ux,uy,7.4,7.4,"ju",1);F(s,ux,uy,6,6,"ne",p.f%2?2:3);for(i=0;i<3;i++){q=p.ga*1+i*TAU/3;LN(s,ux,uy,ux+cos(q)*5,uy+sin(q)*5,1,"#ffffff")}F(s,ux,uy,1.6,1.6,"ju",1);RC(s,c-13,81+y,27,4,"ju",.4,{ink:"ct"});PG(s,[c-4,81+y,c+6,81+y,c+3.6,88+y,c-1.6,88+y],"ar",2,{ink:"fa"})}
  yield;
  /* cabeza */
  E(s,hx-10.8,hy+2.6,2.6,3.6,"skin",.05,{ink:"or"});P0(s,hx-11,hy+2,"#8c5040");P0(s,hx-11,hy+3,"#8c5040");
  s.fill(function(X,Y){var dx=X-hx-.6,dy=Y-hy;if(dy<-10||dy>13)return false;var w=dy<4?11.4:11.4-pw((dy-4)/9.2,1.9)*6.6;return dx>-w&&dx<w*.98},[hx-13,hy-11,hx+13,hy+14],"skin",function(X,Y){var dx=X-hx,dy=Y-hy;if(dy<(ph===1?-1.4:-2.6)||dy>11.4)return 2;return dx>9.2-mx(0,dy-4)*.55?2:3},{ink:"cara"});
  if(!b3)caraB(s,p,hx,hy);else caraBot(s,p,hx,hy);
  yield;
  /* orejas de caballo: hoja larga que gira hacia afuera */
  function oreja(sd,e0,yy){var bx=hx+sd*6.4,by=hy+yy,g=sd*(9+e0*30)*RD,cg=cos(g),sg=sin(g),M=b3?"ar":"cr";function G(l){var o=[];for(var i=0;i<l.length;i+=2){var X=l[i]*sd,Y=l[i+1];o.push(bx+X*cg-Y*sg,by+X*sg+Y*cg)}return o}
   PL(s,G([-2.8,2,-3.4,-2,-4.6,-8,-3.4,-13,-.6,-18.4,.6,-18.4,3,-14,4.8,-8.6,3.8,-2,3,2]),M,sd<0?.2:-.05,{ink:"o"+sd});PG(s,G([-1,1,-2,-6,-1.4,-11,0,-14,2,-11,2.8,-7,1.4,1]),b3?"ne":"oi",sd<0?2:1,{nol:1,nocast:1})}
  var ey=ph===1?-16.4:-14;
  if(ph===1){var tl=p.cas||0,SH=function(P){for(var i=0;i<P.length;i+=2){var u=P[i]-hx,v=P[i+1]-hy+6;P[i]+=-v*tl*.55;P[i+1]+=u*tl*.5-(tl?1:0)-(p.cy||0)}return P};oreja(-1,p.oL,ey-(p.cy||0));oreja(1,p.oR,ey-(p.cy||0));
   /* pelo corto que asoma y casco con visera */
   PG(s,[hx-12.6,hy-8,hx-9.4,hy-8,hx-9.6,hy-2,hx-11,hy+1.6,hx-12.8,hy-1],"ha",2,{ink:"pt"});for(i=0;i<5;i++)PG(s,[hx-8+i*4,hy-7,hx-4+i*4,hy-7,hx-6.6+i*4+sin(a-i)*.3,hy-2.6-(i%2)],"ha",i<3?2:1,{ink:"fl"});
   function IV(X,Y){var y2=Y+(tl?1:0)+(p.cy||0),u=X-hx,v=y2-hy+6,v0=v-u*tl*.5;return[hx+u+v0*tl*.55,hy-6+v0]}
   s.fill(function(X,Y){var q=IV(X,Y),dx=(q[0]-hx)/15,dy=(q[1]-hy+7)/13;return dx*dx+dy*dy<=1&&q[1]<hy-5.4},[hx-22,hy-28,hx+22,hy+2],"ca",function(X,Y){var q=IV(X,Y),u=q[0]-hx,v=q[1]-hy+7;return u<-5&&v<-3&&v>-10?3:u>8+v*.3?1:2},{ink:"cs"});for(i=-1;i<2;i++){q=SH([hx+i*4.4+.5,hy-18.4+ab(i)*1.2,hx+i*5.6+.5,hy-9]);raya(s,q[0],q[1],q[2],q[3],i>0?"#8a5410":"#d08a18",["ca"])}
   PG(s,SH([hx-15.6,hy-7,hx+14,hy-7,hx+21,hy-4.6,hx+20,hy-3,hx-15,hy-4]),"ca",function(X,Y){return IV(X,Y)[1]<hy-5.6?3:1},{ink:"vs"});q=SH([hx+2.6,hy-13]);s.map(rd(q[0])-2,rd(q[1])-2,["..kk","..k.",".kkk","..k.",".k.."],{k:"#22325e"})}
  else if(ph===2){oreja(-1,p.oL,ey);oreja(1,p.oR,ey);
   var PK=[-13.4,3,-10.4,-3,-9,0.4,-5.6,-4.4,-3.4,-1,.6,-5,3,-1.4,6.4,-5,8.6,-1,11,-4.4,13.4,2];s.fill(function(X,Y){var dx=(X-hx)/13.8,dy=(Y-hy+5)/14;if(Y<hy-5)return dx*dx+dy*dy<=1;if(ab(X-hx)>13.6)return false;for(var i=0;i<PK.length-2;i+=2)if(X-hx>=PK[i]&&X-hx<=PK[i+2]){var k=(X-hx-PK[i])/(PK[i+2]-PK[i]);return Y-hy<=PK[i+1]+(PK[i+3]-PK[i+1])*k}return false},[hx-15,hy-20,hx+15,hy+4],"ha",function(X,Y){var u=X-hx,v=Y-hy;return u>7+v*.2?1:v<-11&&v>-16&&u<4&&u>-9?3:2},{ink:"pe"});
   for(i=0;i<4;i++)LN(s,hx-1,hy-18,hx-9+i*5.6,hy-7,.5,"#1c1222",{on:1,onm:["ha"]});PG(s,[hx-3,hy-19.4,hx+4,hy-19,hx+6.6,hy-5,hx+4.4,hy-1.6,hx+1.4,hy-5],"cr",function(X){return X<hx+2?3:2},{ink:"me"});
   /* banda con listón que vuela */
   s.fill(function(X,Y){var u=(X-hx)/14.4;return ab(u)<=1&&ab(Y-(hy-9.4+u*u*2.4))<1.9},[hx-15,hy-13,hx+15,hy-4],"ro",function(X){return X<hx-4?3:X>hx+8?1:2},{ink:"bd"});for(i=0;i<3;i++)P0(s,hx-1+i*3,hy-9,"#ffffff");
   [0,1].forEach(function(j){MC(s,[hx-13,hy-7,1.8,hx-21+vi*.5,hy-4+j*4+o1*.5,2,hx-29+vi,hy-6+j*7+o2*.7,2,hx-37+vi*1.4,hy-3+j*8+o2,.7],"ro",j?-.2:.2,{ink:"li"+j})})}
  else{oreja(-1,p.oL*.4,ey);oreja(1,p.oR*.4,ey);
   s.fill(function(X,Y){var dx=(X-hx)/14.6,dy=(Y-hy+4)/15;return dx*dx+dy*dy<=1&&(Y<hy-1.6||ab(X-hx-.6)>9.6&&Y<hy+6)},[hx-16,hy-20,hx+16,hy+7],"ar",function(X,Y){var u=X-hx,v=Y-hy;return u>7+v*.2?1:u<-4&&v<-8?3:2},{ink:"cs"});PG(s,[hx-2.4,hy-21,hx+3.4,hy-21,hx+5,hy-9,hx+.6,hy-5.6,hx-3.4,hy-9],"na",function(X){return X<hx+1?3:2},{ink:"cp"});F(s,hx-12.4,hy+2,3.4,4.2,"ju",3,{nol:0,ink:"au"});F(s,hx-12.4,hy+2,1.6,2.2,"ne",3)
   }
  if(!BL){BL=brazo(0);if(p.gL==="tab")tableta(s,BL,p);mn2(BL)}if(!BR){BR=brazo(1);if(p.gR==="asta")asta(BR);mn2(BR)}
  if(p.fxm)p.fxm(s,p,BL,BR,hx,hy)}};
/* tableta con gráfica de energía en holograma */
function tableta(s,b,p){var z=b[0],x=z[2]+3,y=z[3]-4,i;PG(s,[x-8,y-1,x+9,y-4,x+10,y+7,x-7,y+10],"ju",2,{ink:"tb"});PG(s,[x-6,y+1,x+7.6,y-1.4,x+8.4,y+5.4,x-5.4,y+7.8],"ne",1,{nol:1});var X=x-10,Y=y-6;PG(s,[X-3,Y-34,X+27,Y-38,X+27,Y+1,X-3,Y+3],"ne",1,{ink:"hl"});PG(s,[X-2,Y-33,X+26,Y-36.6,X+26,Y,X-2,Y+2],"#101a34",1,{nol:1,nocast:1});for(i=0;i<5;i++){var h=6+i*4+ab(sin(p.a+i*1.2))*5;FX(s,X+i*5,Y-h,3.4,h,i>2?"#ffd23c":"#2cf5ff");FX(s,X+i*5,Y-h,3.4,1,"#ffffff")}LN(s,X,Y-16,X+9,Y-22,.8,"#7dff6a");LN(s,X+9,Y-22,X+14,Y-20,.8,"#7dff6a");LN(s,X+14,Y-20,X+22,Y-31,.8,"#7dff6a");PG(s,[X+18,Y-31,X+25,Y-34,X+24,Y-27],"#7dff6a",2,{nol:1})}
/* cara de Kevin: párpados pesados, ceja recta, sin barba */
var BK={K:"#160c1c",k:"#5a2c34",b:"#2a1a26",W:"#ffffff",w:"#fff2ea",z:"#dcaea0",d:"#24121c",i:"#5c3020",j:"#9a5a30",n:"#a8623f",N:"#cf8d62",m:"#6c2434",M:"#c85c5c",r:"#e88a74",t:"#8ff0ff"};
function caraB(s,p,x,y){var e=p.eye,o=p.mo,cj=p.cj||0;function m(a,b,r){s.map(x+a,y+b,r,BK)}
 if(cj===1){m(-9,-2,["bb......",".bbbbbb.","....bbbb"]);m(3,-2,["......b",".bbbbbb","bbbb..."])}
 else if(cj===2){m(-9,-3,["..bbbbb.",".bbbbbbb"]);m(3,-3,[".bbbbb.","bbbbbbb"])}
 else{m(-9,-1,["bbbbbbbb",".bbbbbb."]);m(3,-1,["bbbbbbb",".bbbbb."])}
 if(e==="c"){m(-9,5,["K......K",".KKKKKK.","..kkkk.."]);m(3,5,["K.....K",".KKKKK.","..kkk.."])}
 else if(e==="a"){m(-9,3,["..KKKK..",".KK..KK.","KK....KK"]);m(3,3,["..KKK..",".KK.KK.","KK...KK"])}
 else if(e==="g"){m(-9,2,[".kkkkkk.","KKKKKKKK","KwwdddwK",".zwijjz.","..kkkk.."]);m(3,3,["..KKK..",".KK.KK.","KK...KK"])}
 else if(e==="x"){m(-9,2,["KK......",".KKKKK..","....KKKK","KKKKK..."]);m(3,2,[".....KK","..KKKK.","KKK....",".KKKKK."])}
 else if(e==="o"){m(-9,1,[".KKKKKK.","KwwwwwwK","Kwwdddww",".wwdWiww",".wwijjw.","..kkkk.."]);m(3,1,[".KKKKK.","KwwwwwK","wwdddwK","wwdWiw.",".wijjw.","..kkk.."])}
 else if(e==="t"){m(-9,3,["KKKKKKKK",".kkkkkk.",".zwddwz.","..kkkk.."]);m(3,3,["KKKKKKK",".kkkkk.",".wddwz.","..kkk.."])}
 else{/* adormilado y tranquilo: medio párpado */
  m(-9,2,[".kkkkkk.","KKKKKKKK","KwwdddwK",".zwijjz.","..kkkk.."]);m(3,2,[".kkkkk.","KKKKKKK","wwdddwK",".zijjz.","..kkk.."])}
 s.dots([x+2,y+4,x+2,y+5,x+3,y+6],"#cf8d62",null,1);s.dots([x,y+8,x+1,y+8,x+2,y+8,x+3,y+8,x+4,y+7],"#a8623f",null,1);m(-9,8,["rrr"]);m(7,8,["rr"]);
 if(o==="g")m(-3,10,["m......m","mwwwwwwm",".mmmmmm."]);
 else if(o==="O")m(-2,9,[".mmmmm.","mwwwwwm","mkkMMkm",".mmmmm."]);
 else if(o==="z"){m(0,10,[".mm.","mkkm",".mm."])}
 else if(o==="t")m(-2,10,["mmmmmm","..MMM.","..MMM.","...M.."]);
 else if(o==="n")m(-2,11,["mmmmmm"]);
 else m(-2,10,["......mm","mmmmmmm.","..nnn..."]);
 if(p.su){var q=p.f%2;s.dots([x-10,y-1+q*3,x-10,y+q*3,x-11,y+1+q*3,x+10,y+2+q*2,x+10,y+3+q*2],"#8ff0ff",null,1)}}
/* modo bot: visor cian con ojos de barra; la boca sigue siendo la suya */
function caraBot(s,p,x,y){var e=p.eye,i;PG(s,[x-11,y-1,x+12,y-1,x+11,y+6.6,x+4,y+7.6,x+1,y+6,x-2,y+7.6,x-10.6,y+6.6],"ju",1,{ink:"vz"});PG(s,[x-9.6,y+.4,x+10.8,y+.4,x+9.8,y+5.4,x+4,y+6,x+1,y+4.4,x-2,y+6,x-9.4,y+5.4],"#0e6f8e",2,{nol:1});
 function b(a,w,h,yy){FX(s,x+a,y+yy,w,h,"#c8fdff");FX(s,x+a,y+yy+h-1,w,1,"#2cf5ff")}
 if(e==="c"){b(-7,5,1.2,4);b(4,5,1.2,4)}else if(e==="t"){b(-7,5,2,3.4);b(4,5,2,3.4)}else if(e==="x"){s.map(x-7,y+1,["cc..","..cc","cc.."],{c:"#c8fdff"});s.map(x+4,y+1,["..cc","cc..","..cc"],{c:"#c8fdff"})}else if(e==="g"){b(-7,5,3.4,2);s.map(x+4,y+1,[".cc.","c..c"],{c:"#c8fdff"})}else if(e==="a"){s.map(x-7,y+1,[".cc.","c..c"],{c:"#c8fdff"});s.map(x+4,y+1,[".cc.","c..c"],{c:"#c8fdff"})}else if(e==="o"){b(-7,5,5,1);b(4,5,5,1)}else{b(-7,5,3.4,2);b(4,5,3.4,2)}
 s.dots([x+1,y+8,x+2,y+8,x+3,y+8],"#a8623f",null,1);var o=p.mo;function m(a,b,r){s.map(x+a,y+b,r,BK)}if(o==="g"||o==="O")m(-3,9,["m......m","mwwwwwwm","mkkkkkkm",".mmmmmm."]);else if(o==="z")m(0,10,[".mm.","mkkm",".mm."]);else if(o==="t")m(-2,10,["m.mm.m",".m..m."]);else m(-2,10,["......mm","mmmmmmm."])}
/* señal de paz dibujada a mano */
function paz(s,x,y,m){x=rd(x);y=rd(y);s.map(x-6,y-16,["..OO....OO..",".OwwO..OwwO.",".OwwO..OwwO.",".OwwO..OwbO.","..OwwOOwwO..","..OwwOOwbO..","..OwwwwwbO..",".OwwwwwwwbO.","OwwOOOOOwbO.","OwwwwwwbOwbO","OwwOOOOOwbbO",".OwwwwwbbbO.","..OwwwwbbO..","...OwwbbO...","....OOOO...."],{O:"#0d0916",w:[m,3],b:[m,2]})}
/* ---------- poses de Kevin ----------
   mismo orden que los demás: 0 anticipación · 1 carga · 2 estirón · 3 golpe · 4 y 5 sostenido · 6 y 7 regreso */
var NB={idle:8,mira:8,run:8,tele:6,car:6,ata:8,atb:8,nop:4,esp:8,nap:6,tired:4,hit:3,burla:8,ko:4};
var BCU={x:[-2,-4,5,8,8,7,3,1],y:[2,5,0,2,2,2,1,0],le:[-4,-7,8,11,10,9,4,2],hx:[0,-1,2,2,2,2,1,.5],hy:[0,1,0,1,1,1,0,0],vi:[0,4,3,-7,-10,-8,-5,-3.5],ct:[2,5,8,4,-2,-1,1,0],oL:[.3,.9,1.3,1,.6,.3,0,0],oR:[.3,.9,1.3,1,.6,.3,0,0]};
function poseBB(st,f,ph){var n=NB[st],a=f/n*TAU,S=sin(a),c=cos(a),k,f3=ph===3,sy=ph===1?TAU/6:TAU/3,p={st:st,f:f,ph:ph,a:a,s:S,c:c,x:0,y:rd(.5-.5*c),le:1,hx:.5,hy:0,vi:-3+S*1.5-(f3?3:0),ct:S*2,oL:0,oR:0,pi:[-9,0,-1.5,9,-1,2],aL:[-24,16],aR:[34,96],hl:0,hr:0,gL:"puno",gR:"asta",pa:177,pu:41,pl:47,ga:f/n*sy*(ph===1?2:1),gi:0,cas:0,cy:0,eye:"s",mo:"s",cj:0};
 if(f3){p.pi=[-11,0,-2,11,-1,3];p.aL=[-34,24]}
 if(st==="idle"||st==="mira"){p.oL=f===5?.6:0;p.aL=[p.aL[0]-c*1.4,p.aL[1]+S*2.4];if(st==="mira"){p.eye=f===2||f===3?"c":"s";p.mo="n";p.oR=f===5||f===6?.7:0;p.hx=1;p.hy=f===3?1:0}}
 else if(st==="run"){p.le=4.5;p.y=-rd(ab(S)*2.4);p.vi=-6+S-(f3?3:0);p.ct=4+S*2.4;p.pi=[-2+S*14,-mx(0,c)*11,c>0?5:1,3-S*14,-mx(0,-c)*11,c<0?5:1];p.aL=[-12+S*32,20+S*26];p.aR=[36-S*8,92];p.pa=164;p.pl=30;p.ga=f/n*sy*(ph===1?6:3);p.hy=ab(S)>.8?1:0;p.oL=p.oR=.3+c*.2}
 else if(st==="tele"){/* rasca el piso como caballo antes de salir */k=f?1:.5;var tb=f>1?f%2:0;p.x=-3*k-tb;p.y=rd(5*k);p.le=6*k;p.hx=1;p.vi=3;p.ct=7+tb;p.oL=p.oR=.9*k+tb*.15;p.pi=[-13-(f>1?tb*5:0),f>1&&f%2?-4:0,-2,8,0,4];p.aL=[-46,-10];p.aR=[-6+k*10,70];p.pa=128+tb*2;p.pl=26;p.pu=38;p.cj=1;p.eye="o";p.mo="n";p.ga=f*sy*.75;p.gi=f?1:0;p.fxm=function(s,p){if(f<2)return;for(var i=0;i<4;i++)F(s,54+p.x-20-i*5-(f%2)*2,124-i*2-(f%2),3-i*.5,2.4-i*.4,i%2?"#c8bfe0":"#a39ab8",2,{fx:1});if(f3)[-26,27].forEach(function(d){arco(s,cs1(p)+d,(d<0?60:43)+p.y,17+f%2,f*1.2,f*1.2+2.4,"#2cf5ff",1.1)})}}
 else if(st==="car"){p.x=4;p.y=1-rd(ab(S)*4);p.le=13;p.hx=3;p.hy=3;p.vi=-9+S*2;p.ct=9+S*3;p.oL=p.oR=1.4;p.pi=[-4+c*17,-mx(0,S)*11,S>0?6:0,2-c*17,-mx(0,-S)*11,S<0?6:0];p.aL=[-70+S*10,-36];p.aR=[62,86];p.pa=97;p.pl=38;p.pu=9;p.rr=15;p.ga=f*1.1;p.gi=1;p.cj=1;p.eye="o";p.mo="g";p.fxm=function(s,p){for(var i=0;i<5;i++)LN(s,-34+i*3+(f*7+i*5)%9,50+i*14,-14+(f*5+i*7)%12,50+i*14,i%2?1:1.6,i%2?"#ffffff":f3?"#2cf5ff":"#ffd23c",{under:1})}}
 else if(st==="ata"){/* estocada con el rehilete: jala, estira y sostiene mientras giran las aspas */pon(p,f,BCU);p.vi-=f3?2:0;p.pi=[[-9,0,-2,9,-4,4],[-10,0,-4,8,-10,6],[-13,0,-3,17,-4,8],[-14,0,-4,17,0,7],[-14,0,-4,17,0,7],[-14,0,-4,17,0,7],[-11,0,-2,12,0,4],[-9,0,-1.5,9,-2,3]][f];p.aL=[[-10,50],[14,70],[-60,-40],[-72,-48],[-68,-40],[-62,-30],[-40,0],[-26,14]][f];p.aR=[[16,64],[-8,50],[66,92],[84,90],[82,88],[82,90],[56,92],[38,96]][f];p.pa=[104,98,92,91,93,92,130,164][f];p.pl=[36,34,30,24,24,24,34,44][f];p.pu=[22,16,14,17,17,17,28,38][f];p.rr=15.5;p.ga=f*sy*.75;p.gi=f>1&&f<6?1:0;p.cj=1;p.eye=f<6?"o":"s";p.mo=f<2?"n":f<6?"O":"n";
  p.fxm=function(s,p){var t=p.tip,C3=f3?["#1c8ad8","#2cf5ff","#ffffff"]:ph===2?["#2cb8e8","#8ff6ff","#ffffff"]:["#ff9a2c","#ffd23c","#fff8d0"],i;if(f===2)for(i=-1;i<2;i++)PG(s,[t[0]-58+ab(i)*10,t[1]+i*7,t[0]-6,t[1]+i*9-2.6,t[0]-6,t[1]+i*9+2.6],C3[1+(i?0:1)],2,{fx:1,nol:1,under:1});if(f===3||f===4){tajo(s,t[0]-13,t[1],f===3?25:26,f===3?8:4,-1.5,0,C3[0],C3[1],C3[2]);tajo(s,t[0]-13,t[1],f===3?25:26,f===3?8:4,1.5,0,C3[0],C3[1],C3[2])}if(f===5)for(i=-1;i<2;i++)LN(s,t[0]+4,t[1]+i*19,t[0]+9,t[1]+i*22,.9,C3[1])}}
 else if(st==="atb"){/* levanta el rehilete y arma el remolino */var L0=(f-2)/4*TAU,S2=sin(L0),up=[0,.2,1,1,1,1,.6,.2][f];p.y=[3,6,-3,-2,-3,-2,0,0][f];p.le=[2,3,0,0,0,0,1,1][f];p.hy=[1,2,0,0,0,0,0,0][f];p.vi=f<2?2:S2*6-(f3?2:0);p.ct=[3,6,8+S2*3,8+S2*3,8+S2*3,8+S2*3,3,1][f];p.oL=[.2,.6,.3,0,.3,0,0,0][f];p.oR=[.2,.6,0,.3,0,.3,0,0][f];p.pi=f<2?[-12,0,-4,12,0,5]:[-14,0,-3,14,0,3];p.aL=[[-30,40],[-20,60],[-108,-172],[-114,-166],[-108,-172],[-114,-166],[-60,-90],[-30,10]][f];p.gL=f>1&&f<6?"abre":"puno";p.aR=[[50,120],[60,130],[112,174],[114,170],[112,174],[114,170],[70,130],[44,102]][f];p.pa=[166,160,178,174,178,174,172,176][f];p.pl=[34,30,30,30,30,30,38,46][f];p.pu=[34,30,20,20,20,20,30,38][f];p.rr=16.5+up*2;p.ga=f*sy*(ph===1?1.25:.75);p.gi=0;p.cj=f<6?1:0;p.eye=f<6?"o":"s";p.mo=f<2?"n":f<6?"g":"s";
  p.fxm=function(s,p){var t=p.tip,C3=f3?["#1c8ad8","#2cf5ff","#ffffff"]:ph===2?["#2cb8e8","#8ff6ff","#ffffff"]:["#58b8e8","#c8f0ff","#ffffff"];if(f<2||f>5)return;for(var i=0;i<3;i++){var q=L0*1+i*TAU/3;if(cos(q-.7)<-.3)continue;tajo(s,t[0],t[1],f===2?24:27,5,q-1.5,q,C3[0],C3[1],C3[2])}for(i=0;i<2;i++){var u=((f-2)/4+i/2)%1,w=20+u*22;arco(s,t[0],t[1]+18+u*46,w,.25,1.4,C3[1],1);}}}
 else if(st==="nop"){p.le=-3;p.pi=[-11,0,-2,10,0,2];p.aL=[52,96];p.zL="f";p.gL="abre";p.aR=[40,120];p.pa=172;p.pl=40;p.pu=34;p.eye="c";p.mo="n";p.cj=2;p.ga=f*sy*.75;p.gi=1;p.hx=f%2?-2:0;p.oL=f%2?.5:0;p.oR=f%2?0:.5}
 else if(st==="esp"){/* saca la tableta, enseña la gráfica y la guarda */k=[0,.5,1,1,1,1,.6,.2][f];var L1=(f-2)/4*TAU;p.y=[1,2,0,0,1,0,0,0][f];p.le=[2,3,1,.6,1,1.4,1,1][f];p.hx=1;p.pi=[-9,0,-1,10,-2,3];p.gL=f>0&&f<7?"tab":"puno";p.zL="f";p.aL=[[-16,40],[-34,-10],[-54,-88],[-52,-84],[-52,-82],[-52,-86],[-40,-40],[-26,10]][f];p.vi=[1,3,-1,1,0,1,-2,-3][f];p.ct=k*3+sin(L1);p.aR=[46-k*4,104];p.cj=f<4?2:0;p.eye=f===4?"g":"s";p.mo=f>1&&f<6?"g":"s";p.oL=f===3?.6:0;p.oR=f===5?.6:0}
 else if(st==="nap"){p.sit=1;p.y=33;p.le=-3+S*.6;p.hx=2+S*.5;p.hy=4+rd(S);p.vi=0;p.ct=0;p.pi=[24,0,0,34,-1,0];p.kn=[12,104,22,103];p.aL=[-12,58];p.aR=[36,62];p.gL="simple";p.pa=160;p.pl=16;p.pu=44;p.ga=f/n*sy;p.eye="c";p.mo="z";p.cj=2;p.oL=p.oR=1.8;p.fxm=function(s,p,L,R,x,y){var r=2+2.6*(.5-.5*c);E(s,x+7+r,y+7+r*.3,r,r,"#8fe8ff",.4,{ink:"bb"});P0(s,x+6+r,y+5+r*.3,"#ffffff");[0,1,2].forEach(function(i){var u=(f/n+i/3)%1,X=x+16+u*14+i,Y=y-8-u*30,w=3+Math.floor(u*3);LN(s,X,Y,X+w,Y,.7,"#dfe8ff");LN(s,X+w,Y,X,Y+w,.7,"#dfe8ff");LN(s,X,Y+w,X+w,Y+w,.7,"#dfe8ff")})}}
 else if(st==="tired"){p.y=8+rd(.8-.8*c);p.le=7;p.hx=3;p.hy=5;p.vi=1;p.ct=-3;p.oL=p.oR=1.8;p.pi=[-10,0,-4,11,0,6];p.aL=[2,30];p.zL="f";p.gL="simple";p.aR=[30,70];p.pa=168;p.pl=40;p.pu=38;p.eye="t";p.mo="t";p.su=1;p.ga=.2}
 else if(st==="hit"){/* se le brinca el casco, orejas atrás, crin y cola llegan tarde */pon(p,f,{x:[-4,-5,-2],y:[1,3,1],le:[-7,-5,-1],hx:[-2,-1,0],hy:[1,2,0],vi:[6,-5,-4],ct:[9,-2,0],oL:[1.6,2,.7],oR:[1.6,2,.7],cas:[-.22,-.12,0],cy:[5,2,0]});p.pi=[[-11,0,-4,7,-7,6],[-11,0,-5,8,0,4],[-10,0,-2,9,0,3]][f];p.aL=[[-76,-96],[-54,20],[-30,14]][f];p.gL=f?"puno":"abre";p.aR=[[62,110],[50,104],[38,98]][f];p.pa=[158,166,174][f];p.pl=40;p.pu=38;p.eye=f<2?"x":"s";p.cj=1;p.mo=f<2?"O":"n";p.ga=f*.5;p.fxm=function(s,p,L,R,x,y){if(f<2)for(var i=0;i<3;i++)LN(s,x+20+i*2,y-10+i*9,x+27+f*3+i*2,y-14+i*10,.9,"#ffffff")}}
 else if(st==="burla"){/* amor y paz, guiño y el casco ladeado */k=[.2,.7,1,1.1,1,1,.7,.2][f];var bo=f===3||f===5?1:0;p.x=0;p.y=[2,1,-1,0,-1,0,0,0][f];p.le=1-k*4;p.hx=.5-k*1.4;p.hy=bo;p.vi=-3+k*3-(f3?3:0);p.ct=k*5*(f%2?1:.7);p.pi=[-9,0,-1.5,12,-3*k,4];p.cas=.3*k;p.cy=f===2?2:0;p.oL=.2;p.oR=.9*k;p.aL=f<1?[-40,40]:f>6?[-36,30]:[-70-k*4,-154+bo*4];p.gL=f<1||f>6?"puno":"nada";p.eye=f>1&&f<7?"g":"s";p.mo=f<1?"s":"g";p.cj=f>0&&f<7?2:0;p.ga=f/n*sy*(ph===1?2:1);p.zL="f";p.fxm=function(s,p,L){if(f<1||f>6)return;paz(s,L[0][2],L[0][3]+3,f3?"ar":"skin");if(f>1&&f<6){chispa(s,L[0][2]-10,L[0][3]-14-bo,f%2?3:1,"#ffd23c");chispa(s,L[0][2]+9,L[0][3]-18+bo,f%2?1:3,"#ffd23c")}}}
 else if(st==="ko"){p.y=1;p.le=0;p.aR=[30,92];p.aL=[-72,-150+S*6];p.gL="nada";p.vi=0;p.eye="a";p.mo="g";p.cj=2;p.oL=p.oR=c*.5;p.fxm=function(s,p,L){paz(s,L[0][2],L[0][3]+3,f3?"ar":"skin")}}
 return p}
function cs1(p){return 54+p.x+p.le}
A.badbuncio.pose=poseBB;A.badbuncio.nf=NB;A.badbuncio.rim=[null,null,null];
/* ======================= CAPAS DE ATRÁS (cambian la silueta en fase 2 y 3) ======================= */
var FN={mia2:{w:196,h:150,n:6,al:{}},mia3:{w:196,h:158,n:6},saul2:{w:176,h:150,n:6},saul3:{w:210,h:162,n:8},badbuncio3:{w:210,h:186,n:8}};
var fP={gr:"#8a88b0",bl:"#f2effc",mo:"#ff4fd8",ne:"#2cf5ff",pz:"#241a48",ma:"#2e2552",lz:"#fff4fb",ve:"#22c98a",vo:"#0f8a78",am:"#ffd23c",na:"#ff7a1f",ro:"#ff3d5e",mg:"#ff4fd8",mr:"#a050ff",az2:"#8fa2cc"};
/* pantalla de stream: panel inclinado con marco neón y contenido distinto */
function panel(s,x,y,w,h,k,sd,col,f,v){var P=[x,y+(sd<0?k:0),x+w,y+(sd<0?0:k),x+w,y+h+(sd<0?0:k),x,y+h+(sd<0?k:0)];function yy(X,Y){var u=(X-x)/w;return Y+(sd<0?k*(1-u):k*u)}
 PG(s,[P[0]-2,P[1]-2,P[2]+2,P[3]-2,P[4]+2,P[5]+2,P[6]-2,P[7]+2],col,2,{ink:"pn"+x});PG(s,P,"pz",2,{nol:1,nocast:1});PG(s,[P[0],P[1],P[2],P[3],P[2],P[3]+4,P[0],P[1]+4],"ma",3,{nol:1,nocast:1});FX(s,x+2,yy(x+2,y+1),2,2,"#ff3d4d");
 function L(X,Y,l,c){for(var i=0;i<l;i++)if(X+i<x+w-1)FX(s,x+X+i-(0),yy(x+X+i,y+Y),1,2,c)}
 if(v===0){for(var i=0;i<Math.floor((h-8)/4);i++){L(3,7+i*4,2,["#ff5ea8","#2cf5ff","#ffd23c"][(i+(f|0))%3]);L(7,7+i*4,4+((i*7+f*3)%(w-13)),i%2?"#cfc4f4":"#8e80c4")}}
 else if(v===1){for(var hh=0;hh<1;hh++){var X0=x+w/2,Y0=yy(x+w/2,y+h/2+3);if(f%2)s.map(rd(X0)-6,rd(Y0)-5,["..aa...aa..",".abba.abba.","abwwbabbbba","abwbbbbbbbd","abbbbbbbbbd",".abbbbbbbd.","..abbbbbd..","...abbbd...","....abd....",".....d....."],{a:"#ff8cc8",b:"#ff58b0",w:"#ffffff",d:"#b82a80"});else coram(s,X0,Y0)}}
 else{for(i=0;i<w-6;i+=3){var q=3+ab(sin(i*.9+f*1.05))*(h-13);FX(s,x+3+i,yy(x+3+i,y+h-2-q),2,q,i%2?"#2cf5ff":"#ff5ea8")}}}
function colmillo(s,p,m,t,o){return PG(s,p,m,t,o)}
var FD={
 mia2:function*(s,a,f){var cx=98,cy=46,i,b=sin(a);
  yield;/* aro de luz */
  T(s,cx+1,80,cx+1,148,1.8,1.8,"ma",.1);s.fill(function(X,Y){var d=Math.hypot(X-cx,Y-cy);return d>32&&d<39},[cx-40,cy-40,cx+40,cy+40],"lz",function(X,Y){var d=Math.hypot(X-cx,Y-cy);return d>37.4||d<33.4?1:3});
  for(i=0;i<24;i++){var q=i/24*TAU;s.ell(cx+cos(q)*35.5,cy+sin(q)*35.5,1.5,1.5,(i+f*4)%24<8?"ne":"mo",flat(3),{nol:1})}
  yield;/* alas de pantallas */
  [-1,1].forEach(function(d){function X(v,w){return d<0?cx-v-w:cx+v}panel(s,X(44,44),20+b*2,44,30,9,d,"mo",f,0);panel(s,X(38,34),58-b*1.6,34,24,6,d,"ne",f,d<0?1:2);
   LN(s,cx+d*36,48,cx+d*46,40+b*2,.7,"#ff5ea8",{under:1});LN(s,cx+d*30,64,cx+d*40,70-b,.7,"#2cf5ff",{under:1})})},
 mia3:function*(s,a,f){var cx=98,b=sin(a),i,j,op=f===4?0:1,e=rd(b*1.4);
  yield;/* gata de luz gris y blanca: hombros, cola, cabeza y ojos */
  MC(s,[cx+40,150,8,cx+74,140,9,cx+86,112+b*4,9,cx+78+b*5,86,8,cx+88+b*7,66+b*2,3],"gr",.1,{ink:"q"},null,1.4);MC(s,[cx+80+b*5,84,7,cx+82+b*6,74+b,6,cx+88+b*7,64+b*2,2],"bl",0,{ink:"q"});
  PG(s,[cx-34,84+e,cx-54,110,cx-60,140,cx-52,157,cx+52,157,cx+60,140,cx+54,110,cx+34,84+e],"gr",function(X){return X<cx-30?3:X>cx+34?1:2});PG(s,[cx-20,92+e,cx-30,120,cx-22,157,cx+22,157,cx+30,120,cx+20,92+e],"bl",2,{nol:1});
  [-1,1].forEach(function(d){PG(s,[cx+d*52,40+e,cx+d*50,3+e+(d>0?b*1.5:0),cx+d*18,18+e],"gr",d<0?3:2);PG(s,[cx+d*45,34+e,cx+d*44.6,14+e+(d>0?b*1.5:0),cx+d*26,22+e],"mo",2,{nol:1})});
  var H=[-54,46,-50,30,-34,18,-12,14,12,14,34,18,50,30,54,46,60,56,50,60,56,72,42,74,30,90,0,96,-30,90,-42,74,-56,72,-50,60,-60,56],o=[];for(i=0;i<H.length;i+=2)o.push(cx+H[i],H[i+1]+e);PG(s,o,"gr",function(X,Y){var u=(X-cx)/54,v=(Y-54-e)/42;return u*.6+v*.5<-.42?3:u*.6+v*.4>.5?1:2},{ink:"cab"});
  PG(s,[cx-9,14+e,cx+9,14+e,cx+5,40+e,cx+26,66+e,cx+28,88+e,cx,95+e,cx-28,88+e,cx-26,66+e,cx-5,40+e],"bl",2,{nol:1});for(i=-1;i<2;i++)PG(s,[cx+i*9-2,15+e,cx+i*9+2,15+e,cx+i*8,29+e],"gr",0,{nol:1});
  [-1,1].forEach(function(d){for(i=0;i<3;i++)LN(s,cx+d*40,66+i*5+e,cx+d*(66+i),62+i*8+e+b,.6,"#ffffff");if(op){PG(s,[cx+d*22,54+e,cx+d*31,43+e,cx+d*44,45+e,cx+d*42,55+e,cx+d*31,60+e],"ne",3,{ink:"ojo"});PG(s,[cx+d*33,44+e,cx+d*36,51+e,cx+d*33,59+e,cx+d*30.4,51+e],"pz",0,{nol:1});FX(s,cx+d*38-1,46+e,2,2,"#ffffff")}else{LN(s,cx+d*23,53+e,cx+d*33,56+e,1.2,"#2cf5ff");LN(s,cx+d*33,56+e,cx+d*43,51+e,1.2,"#2cf5ff")}
   /* garras al piso */
   PG(s,[cx+d*44,140,cx+d*62,140,cx+d*68,148,cx+d*66,157,cx+d*42,157],"bl",d<0?3:2,{ink:"ga"});for(i=0;i<2;i++)LN(s,cx+d*(50+i*8),149,cx+d*(50+i*8),156,.5,"#6a6890")})},
 saul2:function*(s,a,f){var cx=88,i,d,L=["#ffd23c","#2cf5ff","#ff4fd8"];
  yield;/* barras de rango que suben a los lados, en escalera */
  [-1,1].forEach(function(d){for(i=0;i<5;i++){var h=16+i*13+rd(ab(sin(a+i*1.1))*7),x=cx+d*(36+i*10)-3.5,y0=140-i*7;PG(s,[x,y0-h+3,x+3.5,y0-h,x+7,y0-h+3,x+7,y0,x+3.5,y0+3,x,y0],"pz",2,{ink:"b"+i+d});var n=Math.floor((h-6)/5);for(var j=0;j<n;j++)FX(s,x+1.6,y0-4-j*5,4,3,j===n-1?"#ffffff":j>n-4?"#2cf5ff":"#1688b8")}});
  yield;/* insignia: rombo con galones que laten */
  for(d=0;d<3;d++){var w=17-d*4,y=9+d*0+((f%3===d)?-1:0);if(!d){PG(s,[cx,-1+y,cx+w,8+y,cx,22+y,cx-w,8+y],"pz",2,{ink:"in"});PG(s,[cx,1+y,cx+w-3,8+y,cx,19+y,cx-w+3,8+y],"ne",1,{nol:1})}}
  LN(s,cx-8,14,cx,19,1.1,"#ffffff");LN(s,cx,19,cx+8,14,1.1,"#ffffff");LN(s,cx-6,19,cx,23,1,"#ffd23c");LN(s,cx,23,cx+6,19,1,"#ffd23c");
  PG(s,[cx-20,17,cx-34,10,cx-44,14,cx-32,19,cx-38,24,cx-22,22],"ne",2,{ink:"al"});PG(s,[cx+20,17,cx+34,10,cx+44,14,cx+32,19,cx+38,24,cx+22,22],"ne",1,{ink:"al"});
  yield;/* mirilla en el piso */
  for(i=0;i<20;i++){var q=i/20*TAU+a/6;if(i%5===4)continue;LN(s,cx+cos(q)*44,143+sin(q)*5,cx+cos(q+.2)*44,143+sin(q+.2)*5,.8,i%5<2?"#2cf5ff":"#1688b8",{under:1})}},
 saul3:function*(s,a,f){var cx=104,i,k,b=sin(a),P=[],n=22;
  yield;/* cuerpo en S: sale del piso, pasa por detrás y corona arriba */
  var G=[[34,158],[22,132],[36,110],[72,102],[120,108],[162,102],[184,78],[176,50],[148,34],[126,22]];
  function pt(u){var q=u*(G.length-1),i=mn(G.length-2,Math.floor(q)),t=q-i;function g(j,o){return G[cl(j,0,G.length-1)][o]}var r=[0,1].map(function(o){var A0=g(i-1,o),B0=g(i,o),C0=g(i+1,o),D0=g(i+2,o);return .5*(2*B0+(C0-A0)*t+(2*A0-5*B0+4*C0-D0)*t*t+(3*B0-A0-3*C0+D0)*t*t*t)});r[0]+=sin(a-u*9)*2.2;r[1]+=cos(a-u*8)*2.6;return r}
  for(i=0;i<=n;i++){k=i/n;var q=pt(k);P.push(q[0],q[1],3+6.4*pw(sin(PI*mn(.62,k*.62+.04)),.8))}
  yield;/* plumas en abanico sobre el lomo */
  var X,Y,dx,dy,l,nx,ny,r,m2=46;for(i=2;i<m2;i++){if(i%7===0)yield;k=i/m2;q=pt(k);var q2=pt(mn(1,k+.02));X=q[0];Y=q[1];dx=q2[0]-X;dy=q2[1]-Y;l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;nx=dy;ny=-dx;r=3+6.4*pw(sin(PI*mn(.62,k*.62+.04)),.8);var fl=r+9+sin(a+i*.8)*1.8+(i%3===1?4:0);
   PG(s,[X-dx*3.4,Y-dy*3.4,X+nx*(r+fl*.45)-dx*6,Y+ny*(r+fl*.45)-dy*6,X+nx*(r+fl)-dx*9,Y+ny*(r+fl)-dy*9,X+nx*(r+fl*.5)-dx*1,Y+ny*(r+fl*.5)-dy*1,X+dx*2.6,Y+dy*2.6],["ro","am","mg","na","ne"][i%5],nx+ny<0?3:2,{ink:"pl"+i%4})}
  MC(s,P,"ve",.08,{ink:"cu"},null,0);
  for(i=1;i<n;i++){if(i%6===0)yield;dx=P[i*3+3]-P[i*3-3];dy=P[i*3+4]-P[i*3-2];l=Math.hypot(dx,dy)||1;nx=-dy/l;ny=dx/l;r=P[i*3+2];X=P[i*3];Y=P[i*3+1];LN(s,X+nx*r*.2,Y+ny*r*.2,X+nx*r*.95,Y+ny*r*.95,1.2,(i+f)%n<3?"#ffffff":"#ffe88a",{on:1,onm:["ve"]});PG(s,[X-nx*r*.75,Y-ny*r*.75,X-nx*r*.2+dx/l*2.6,Y-ny*r*.2+dy/l*2.6,X+nx*r*.05,Y+ny*r*.05,X-nx*r*.2-dx/l*2.6,Y-ny*r*.2-dy/l*2.6],"vo",1,{on:1,onm:["ve"],nol:1})}
  yield;/* cabeza de luz con cresta */
  var hx=122+b,hy=20+cos(a)*2;for(i=0;i<7;i++){var an=-.2-i*.33+b*.05,L=22-ab(i-3)*1.4;PG(s,[hx+8+cos(an)*5-sin(an)*3,hy+sin(an)*5+cos(an)*3,hx+8+cos(an)*L*.8-sin(an)*3.4,hy+sin(an)*L*.8+cos(an)*3.4,hx+8+cos(an)*L,hy+sin(an)*L,hx+8+cos(an)*5+sin(an)*3,hy+sin(an)*5-cos(an)*3],["ro","am","ve","mg"][i%4],i<3?2:3,{ink:"cr"+i%2})}
  PG(s,[hx+14,hy-8,hx+2,hy-11,hx-10,hy-6,hx-24,hy-2,hx-27,hy+3,hx-12,hy+5,hx+4,hy+8,hx+14,hy+8],"ve",function(X,Y){return Y<hy-3?3:2},{ink:"cz"});PG(s,[hx+10,hy+6,hx-4,hy+8,hx-20,hy+8+ab(b)*3,hx-14,hy+13+ab(b)*3,hx+4,hy+14,hx+13,hy+11],"ve",1,{ink:"cz"});PG(s,[hx-20,hy+4,hx-17,hy+4,hx-18.4,hy+9],"bl",3,{nol:1});PG(s,[hx-13,hy+5,hx-10,hy+5,hx-11.4,hy+9],"bl",3,{nol:1});
  E(s,hx-3,hy-3,4.2,3.8,"am",.3,{ink:"oj"});FX(s,hx-4,hy-5,2,4,"#0d0916");P0(s,hx-2,hy-5,"#ffffff");LN(s,hx-8,hy-8,hx+2,hy-9.4,1.1,"#0f8a78");LN(s,hx-24,hy,hx-22,hy-.4,.7,"#0d0916")}};
/* fase 3 de Badbuncio: aerogenerador completo a su espalda, tres palas girando */
FD.badbuncio3=function*(s,a,f){var cx=105,cy=76,i,q=f/8*TAU/3;PG(s,[cx-4,cy,cx+4,cy,cx+7,184,cx-7,184],"gr",function(X){return X<cx-1?2:1},{ink:"to"});
  for(i=0;i<3;i++){yield;var g=q+i*TAU/3-PI/2;arco(s,cx,cy,72,g-.62,g-.08,"#2cf5ff",1.6);arco(s,cx,cy,64,g-.5,g-.1,"#c8fdff",.8);var P=function(b,r){return[cx+cos(g+b)*r,cy+sin(g+b)*r]},L=[P(-.6,5),P(-.55,16),P(-.3,34),P(-.05,76),P(.03,76),P(.07,34),P(.3,12),P(.6,5)];PG(s,[].concat.apply([],L),"bl",2,{ink:"pa"+i});L=[P(0,4),P(-.02,34),P(.0,75),P(.03,76),P(.07,34),P(.3,12),P(.6,5)];PG(s,[].concat.apply([],L),"az2",2,{ink:"pa"+i});L=[P(-.085,62),P(-.05,76),P(.03,76),P(.035,62)];PG(s,[].concat.apply([],L),"ro",2,{nol:1});L=[P(-.16,48),P(-.125,54),P(.045,54),P(.055,48)];PG(s,[].concat.apply([],L),"ro",2,{nol:1})}
  E(s,cx,cy,9,9,"gr",.2,{ink:"bu"});F(s,cx,cy,4.6,4.6,"ne",3)};
function hayF(id,ph,f){var k=id+ph,m=FN[k],s=lienzo(m.w,m.h,fP);if(k==="saul2")s.oy=2;return{k:"F"+k+f,s:s,it:FD[k](s,f/m.n*TAU,f),fin:0,F:1,rim:null}}
function fondo(id,ph,f){var k="F"+id+ph+f,q;if(!FN[id+ph])return null;if(C[k])return C[k];if(PD&&PD.k===k){q=PD;PD=null}else q=hayF(id,ph,f);while(!q.fin)if(q.it.next().done)q.fin=1;return saca(q)}
N.amigoFondo=fondo;
/* ---------- cuadros en caché ---------- */
/* cada fase puede pedir un lienzo más grande; el ancla de los pies no cambia */
function dim(m,ph){return m.dim&&m.dim[ph]||[m.w,m.h,m.ox,m.oy]}
/* PD: cuadro a medio dibujar. draw es un generador que descansa entre partes, así el horno nunca se tarda más de unos milisegundos por cuadro de juego */
var PD=null;
function hay(id,st,f,ph){var m=A[id],D=dim(m,ph),s=lienzo(D[0],D[1],m.pal),p=PX.tween(m.pose,st,f,ph,m.nf[st]||1,{quieto:st==="tele"||st==="roca"||st==="ko"});
 s.tx=m.tx||N.TEXJ&&N.TEXJ[id];s.gk=id+ph;s.sub=st==="idle"||st==="run"||st==="tired"||st==="mira"?sin(p.a||0)*.26:0;s.ox=D[2];s.oy=D[3];return{k:id+"|"+st+f+"|"+ph,s:s,it:m.draw(s,p),fin:0,rim:ph>1&&m.rim?m.rim[ph-1]:null}}
/* limpieza de estudio: junta tonos casi iguales en uno solo (la misma tabla para toda la fase, así nada parpadea) y absorbe los pixeles sueltos que no son detalle */
var TB={};
function lejos(a,b){var r=(a&255)-(b&255),g=(a>>8&255)-(b>>8&255),z=(a>>16&255)-(b>>16&255),m=((a&255)+(b&255))/2;return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*z*z)}
function limpia(cv,gk){var w=cv.width,h=cv.height,n=w*h,g=cv.getContext("2d"),I=g.getImageData(0,0,w,h),D=new Uint32Array(I.data.buffer),T=TB[gk],i,c,k,v,u=0,j;
 if(!T){/* tabla: del color más usado al menos usado */T=TB[gk]={m:new Map(),r:[]};var H=new Map();for(i=0;i<n;i++)if(D[i])H.set(D[i],(H.get(D[i])||0)+1);Array.from(H.keys()).sort(function(a,b){return H.get(b)-H.get(a)}).forEach(function(c){tono(T,c)})}
 for(i=0;i<n;i++){c=D[i];if(!c)continue;if(c!==u){u=c;v=T.m.get(c);if(v===undefined)v=tono(T,c)}D[i]=v}
 for(var y=1;y<h-1;y++)for(i=y*w+1,j=(y+1)*w-1;i<j;i++){c=D[i];if(!c||D[i-1]===c||D[i+1]===c||D[i-w]===c||D[i+w]===c)continue;if(D[i-w-1]===c||D[i-w+1]===c||D[i+w-1]===c||D[i+w+1]===c)continue;var bd=1e9,bc=0;for(k=0;k<4;k++){v=D[i+(k===0?-1:k===1?1:k===2?-w:w)];if(!v)continue;var d=lejos(c,v);if(d<bd){bd=d;bc=v}}if(bc&&bd<120)D[i]=bc}
 g.putImageData(I,0,0);return cv}
function tono(T,c){for(var i=0,b=1e9,q=c;i<T.r.length;i++){var d=lejos(c,T.r[i]);if(d<b){b=d;q=T.r[i]}}if(b>46){q=c;T.r.push(c)}T.m.set(c,q);return q}
function saca(q){var cv=limpia(q.s.render({rim:q.rim}),q.F?q.k.slice(0,-1):q.s.gk);cv._rel=1;if(!q.F){cv._ak=q.k;cv._am=1}return C[q.k]=cv}
function mk(id,st,f,ph){var k=id+"|"+st+f+"|"+ph,q;if(C[k])return C[k];if(PD&&PD.k===k){q=PD;PD=null}else q=hay(id,st,f,ph);while(!q.fin)if(q.it.next().done)q.fin=1;return saca(q)}
function empieza(id,st,f,ph){PD=hay(id,st,f,ph)}
function avanza(ms){var t0=performance.now();if(C[PD.k]){PD=null;return}if(PD.fin){var q=PD;PD=null;saca(q);return}do{if(PD.it.next().done){PD.fin=1;return}}while(performance.now()-t0<ms)}
N.amigoCuadro=mk;

/* ======================= CONEXIÓN CON LA PELEA ======================= */
/* pose que pide cada ataque → estado del dibujo; lo que no se conoce descansa */
var MAPA={badbuncio:{atk:"ata",spc:"atb",pose:"esp",moch:"ata",canta:"esp",dibujo:"esp",sarten:"ata",siesta:"nap",run:"run",idle:"idle"},mia:{atk:"ata",spc:"esp",pose:"esp",dibujo:"dib",canta:"can",sarten:"sar",moch:"atb",siesta:"tired",run:"run",idle:"idle"},saul:{atk:"ata",spc:"atb",pose:"esp",canta:"esp",moch:"ata",siesta:"tired",run:"run",idle:"idle"}};
/* una vuelta dura lo mismo que antes: el doble de cuadros va al doble de velocidad */
var FPS={idle:6.5,mira:6.5,run:10,ata:13,atb:16,esp:16,dib:6,can:12,sar:14,tired:3.4,ko:5,car:13,nop:7,nap:3.4,hit:10,burla:7.4},FPE={saul:{esp:8}};
/* poses sostenidas: entra con los cuadros de antes de a, se queda dando vueltas de a hasta b y sale con los que siguen; cps = cuadros por segundo de la vuelta */
var SOS={mia:{esp:[2,6,8]},saul:{atb:[2,6,8]},badbuncio:{atb:[2,6,11],esp:[2,6,8]}};
/* estados con intermedios dibujados (lo lento); los golpes van a cuadro entero */
var MED={idle:1,run:1,tired:1,dib:1,nap:1,car:1,nop:1,roca:1};
function now(){return performance.now()/1000}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function mio(e){return!!(e&&e.boss&&!e.mini&&A[e.bid])}
function jefe(id){var R=N.R,i;if(N.scr!=="game"||!R)return null;if(mio(R.boss)&&R.boss.bid===id&&!R.boss.dead)return R.boss;if(R.E)for(i=0;i<R.E.length;i++)if(mio(R.E[i])&&R.E[i].bid===id&&!R.E[i].dead)return R.E[i];return null}
function gira(st,k,id){var n=A[id].nf[st]||1,v=mx(0,k)*(FPE[id]&&FPE[id][st]||FPS[st]||7);return(MED[st]?PX.paso(v):Math.floor(v))%n}
/* cuadro de una pose de ataque: k segundos desde que empezó, rs segundos que le quedan */
function golpe(id,st,k,rs){var S=SOS[id]&&SOS[id][st],n=A[id].nf[st];if(S){var ti=S[0]/14;if(k<ti)return Math.floor(k*14);if(rs>0&&rs<(n-S[1])/14)return cl(n-1-Math.floor(rs*14),S[1],n-1);return S[0]+Math.floor((k-ti)*S[2])%(S[1]-S[0])}
 if(st==="ata"||st==="atb"||st==="sar")return k<.15?Math.floor(k/.075):(2+Math.floor((k-.15)*FPS[st]))%n;return gira(st,k,id)}
/* solo lee campos simples del jefe, su posición y el reloj */
function reloj(e,t){return e._aF||(e._aF={x:e.x,y:e.y,v:0,tm:t,tl:false,t0:t,hit:0,po:"",pt:t,n:0})}
function cual(e,t){var id=e.bid,ph=cl(e.ph||1,1,3),tl=e.st==="tele",z=reloj(e,t),dt=t-z.tm,k,nf=A[id].nf;
 if(dt>.004){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(mn(v,400)-z.v)*mn(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 var po=e.poseT>0?String(e.pose||""):"";if(po!==z.po){z.po=po;z.pt=t}
 if(tl!==z.tl){if(!tl)z.hit=t+.48;else z.n++;z.tl=tl;z.t0=t}
 if(e.trans>0)return["tele",rm()?1:2+Math.floor(t*14)%4,ph];
 if(nf.nap&&(e.st==="nap"||e.tired>0&&N.R&&e.jNap>N.R.t))return["nap",gira("nap",t,id),ph];
 if(e.tired>0)return["tired",gira("tired",t,id),ph];
 var ro=id==="saul"&&N.JAMIGOS&&N.JAMIGOS.roca;if(ro&&ro.e===e&&N.R&&N.R.t-ro.t0<(ro.d||1)+.35)return["roca",cl(PX.paso((N.R.t-ro.t0)/(ro.d||1)*nf.roca),0,nf.roca-1),ph];
 if(e.dash>0){if(nf.car)return["car",gira("car",t,id),ph];k=Math.floor(t*12)%3;return["atb",3+k,ph]}
 if(nf.nop&&N.R&&e.reflU>N.R.t)return["nop",gira("nop",t,id),ph];
 if(po){var st=MAPA[id][po]||"idle";return[st,st==="idle"||st==="run"?gira(st,t-z.pt,id):golpe(id,st,t-z.pt,e.poseT),ph]}
 if(tl){k=t-z.t0;return["tele",k<.05?0:k<.11?PX.paso(.5):k<.22?1:rm()?1:2+Math.floor(k*14)%4,ph]}
 /* soltó el golpe: la anticipación ya fue el aviso, así que entra directo al estirón. Se turnan los dos ataques */
 if(t<z.hit){k=.48-(z.hit-t);return[z.n%2?"atb":"ata",mn(7,2+Math.floor(k*12.5)),ph]}
 var gs=e._amG;if(gs){k=t-gs.t;if(k>=0&&k<nf[gs.g]/FPS[gs.g])return[gs.g,mn(nf[gs.g]-1,Math.floor(k*FPS[gs.g])),ph];e._amG=null}
 if(z.v>12)return["run",PX.paso(t*(z.v>60?13:9))%8,ph];
 var c=PX.paso(t*FPS.idle);if(Math.floor(c/8)%3===2)return["mira",Math.floor(c)%8,ph];return["idle",c%8,ph]}
/* gestos cortos: "hit" (se duele) y "burla" (celebra). Solo entran si el jefe no está atacando; regresa si quedó puesto */
N.amigoGesto=function(e,g){if(!mio(e)||e.dead||!A[e.bid].nf[g]||!FPS[g])return false;var t=now(),z=reloj(e,t),r=N.R,ro=N.JAMIGOS&&N.JAMIGOS.roca,gs=e._amG;
 if(e.trans>0||e.tired>0||e.dash>0||e.poseT>0||e.st==="tele"||e.st==="nap"||e.hide>0||t<z.hit||r&&e.reflU>r.t||ro&&ro.e===e&&r&&r.t-ro.t0<(ro.d||1)+.35)return false;
 if(gs&&t-gs.t<A[e.bid].nf[gs.g]/FPS[gs.g]+(gs.g==="hit"?.25:0)&&!(g==="burla"&&gs.g==="hit"))return false;
 e._amG={g:g,t:t};return true};
/* horno: un cuadro a la vez, con tiempo de sobra antes de la pelea */
var COOK=[],hT=0,HR=null,hP=0;
var ORD=["idle","tele","run","ata","atb","hit","esp","mira","tired","burla","dib","can","sar","roca","car","nop","nap"];
/* primero el cuadro 0 de cada estado (sirve de hermano a los demás), luego el resto, y al final la despedida de esa fase */
function cocer(id,phs){var nf=A[id].nf;phs.forEach(function(ph){var f;ORD.forEach(function(st){if(nf[st])COOK.push([id,st,0,ph])});["ata","atb","esp","burla"].forEach(function(st){if(nf[st])COOK.push([id,st,3,ph])});if(FN[id+ph])COOK.push([id,"F",0,ph]);ORD.forEach(function(st){for(f=1;f<(nf[st]||0);f++)COOK.push([id,st,f,ph])});if(FN[id+ph])for(f=1;f<FN[id+ph].n;f++)COOK.push([id,"F",f,ph]);for(f=0;f<nf.ko;f++)COOK.push([id,"ko",f,ph])});if(PX.paso(.5)===.5)phs.forEach(function(ph){COOK.push([id,"tele",.5,ph]);ORD.forEach(function(st){if(MED[st])for(var f=.5;f<(nf[st]||0);f++)COOK.push([id,st,f,ph])})})}
function horno(cada){var t=now(),q;if(PD){avanza(2);return}if(t-hT<cada)return;while(q=COOK.shift()){if(q[1]==="F"){if(C["F"+q[0]+q[3]+q[2]])continue;hT=t;PD=hayF(q[0],q[3],q[2]);return}if(C[q[0]+"|"+q[1]+q[2]+"|"+q[3]])continue;hT=t;empieza(q[0],q[1],q[2],q[3]);return}}
/* ritmo del horno: tranquilo antes de la pelea; ya con el jefe enfrente y cuadros de su fase pendientes, seguido (unos 2 a 4 ms por cuadro de juego) */
function ritmo(R){if(!R||!R.boss)return .42;var q=COOK[0],G=N.GFX;return q&&mio(R.boss)&&q[3]===cl(R.boss.ph||1,1,3)&&!(G&&G.q<1)?.02:.16}
/* lo que ya pasó de fase se suelta de la memoria (menos el cuadro del retrato) */
function suelta(id,ph){if(hP===ph)return;hP=ph;for(var k in C)if(k.indexOf(id+"|")===0){var q=+k.split("|")[2];if(q<ph&&k!==id+"|idle0|"+q)delete C[k]}else if(k.indexOf("F"+id)===0&&+k.charAt(id.length+1)<ph)delete C[k];for(var i=COOK.length-1;i>=0;i--)if(COOK[i][3]<ph)COOK.splice(i,1)}
/* si el cuadro exacto no está listo, usa un hermano del mismo estado para no trabar el celular */
function toma(id,st,f,ph){var k=C[id+"|"+st+f+"|"+ph],i,n=A[id].nf[st];if(k)return k;if(!COOK.length||COOK[0][1]!==st||COOK[0][2]!==f)COOK.unshift([id,st,f,ph]);if(f%1){k=C[id+"|"+st+Math.floor(f)+"|"+ph];if(k)return k}for(i=1;i<n;i++){k=C[id+"|"+st+(Math.floor(f)-i+n)%n+"|"+ph];if(k)return k}return mk(id,st,f,ph)}
/* entrada: sube del piso por renglones enteros (sin estirar) */
function brota(src,k){var c=src._br||(src._br={});if(c[k])return c[k];var v=document.createElement("canvas"),h=src.height;v.width=src.width;v.height=h;v.getContext("2d").drawImage(src,0,rd(h*(1-k/8)));v._ak=src._ak+"b"+k;v._am=1;return c[k]=v}
function cuadro(e){var q=cual(e,now()),s=toma(e.bid,q[0],q[1],q[2]),c=N.R&&N.R.cine;if(c&&c.e===e&&c.k==="jefe"&&c.t<.7&&!rm())return brota(s,cl(Math.ceil(c.t/.7*8),1,8));return s}
/* cuadros para menús y cinemáticas: ahí se cuentan los de antes (4 por golpe); aquí se reparten entre los nuevos */
var ANT={ata:4,atb:4,can:4,sar:4,roca:4,nop:4};
function viejo(id,st,f){var n=A[id].nf[st]||1,o=st==="esp"?(id==="saul"?8:4):ANT[st];f=((Math.floor(f||0)%n)+n)%n;return o&&n>o?(f%o)*(n/o):f}
function quieto(id,an,f,ph){var st=MAPA[id][an]||"idle";return mk(id,st,viejo(id,st,f),ph)}
function de(id){return id==="miagato"?"mia":id}
if(N.bossF){var oBF=N.bossF;N.bossF=function(id,an,f){var q=de(id);if(!A[q])return oBF.apply(this,arguments);try{var e=jefe(q);return e?cuadro(e):quieto(q,an,f,id==="miagato"?3:1)}catch(x){if(!N.AMIGOS_ERR){N.AMIGOS_ERR=String(x&&x.stack||x);console.error("arte amigos",x)}return oBF.apply(this,arguments)}}}
if(typeof CH!=="undefined"&&CH.bossF){var oCB=CH.bossF;CH.bossF=function(id,an,f){var q=de(id);if(!A[q])return oCB.apply(this,arguments);try{return quieto(q,an,f,id==="miagato"?3:1)}catch(x){return oCB.apply(this,arguments)}}}
/* siluetas de golpe y estela: viven con su cuadro */
if(N.flashF){var oFF=N.flashF;N.flashF=function(src,key,col){if(src&&src._am){var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._am=1;c[k]._ak=src._ak+k}return c[k]}return oFF.apply(this,arguments)}}
function caja(src){if(src._bx)return src._bx;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return src._bx=[a,b,c+1,e+1]}
var BO=N.BOSS,AN=N.ANIM,F2=N.FX2,DIC=[];
if(BO&&BO.spawn){var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(mio(e)){mk(e.bid,"idle",0,1);if(HR!==N.R){HR=N.R;COOK.length=0;PD=null;hP=0;cocer(e.bid,[1,2,3])}}return e}}
/* sin estirar ni aplastar la imagen: el peso ya está dibujado */
if(AN&&AN.e){var oAE=AN.e;AN.e=function(e,t){if(!mio(e))return oAE.apply(this,arguments);return{sx:1,sy:1,r:0,dx:!rm()&&e.fl>0?(Math.floor(t*40)%2?1:-1):0}}}
if(AN&&AN.draw){var oAD=AN.draw;AN.draw=function(g,t){var R=N.R;if(R&&R!==HR&&R.t>3&&R.S&&A[R.S.boss]){HR=R;COOK.length=0;PD=null;hP=0;Object.keys(C).forEach(function(k){if(k.indexOf(R.S.boss)<0&&k.indexOf("|idle0|1")<0)delete C[k]});cocer(R.S.boss,[1,2,3])}if(COOK.length||PD)horno(ritmo(R));if(R&&mio(R.boss)&&!R.boss.dead)suelta(R.boss.bid,cl(R.boss.ph||1,1,3));if(DIC.length)try{adios(g)}catch(x){DIC.length=0}return oAD.apply(this,arguments)}}
/* acercamiento de cinemática: apunta a la cara, no a la cintura */
if(AN&&AN.post){var oAP=AN.post;AN.post=function(){var R=N.R,e=R&&R.cine&&R.cine.e,h;if(!mio(e)||e._s&&e._s._ho)return oAP.apply(this,arguments);h=e.h;e.h=180;try{return oAP.apply(this,arguments)}finally{e.h=h}}}
if(F2){if(F2.bob){var oB=F2.bob;F2.bob=function(e,t){if(!mio(e))return oB.apply(this,arguments);return e.bid==="mia"&&(e.ph||1)>=3&&!(e.tired>0)?rd(3+2*sin(t*2.2)):0}}
 if(F2.pre){var oPr=F2.pre;F2.pre=function(g,e,src,x,y,w,h,flip,t){if(mio(e)){var ph=cl(e.ph||1,1,3),k=e.bid+ph,m=FN[k];if(m){if(e._fph!==ph){e._fph=ph;e._ft=now()}var fr=rm()?0:Math.floor(t*6.5)%m.n,b=C["F"+k+fr]||C["F"+k+0]||fondo(e.bid,ph,fr),q=cl((now()-e._ft)/.6,0,1),hh=rd(b.height*q),dy=rd(sin(t*1.8)*1.5),al=g.globalAlpha;if(hh>0){g.save();g.globalAlpha=ph===3&&e.bid!=="badbuncio"?.66+.06*sin(t*3):.92;g.translate(x,0);if(flip&&ph===3)g.scale(-1,1);g.drawImage(b,0,b.height-hh,b.width,hh,-rd(b.width/2),y+4-hh+(ph===2?dy:0),b.width,hh);g.restore();g.globalAlpha=al}}}return oPr.apply(this,arguments)}}
 /* el velo rojo de furia taparía el dibujo: la fase 3 ya se nota en la silueta. Chat y corazones quedan pegados al cuerpo */
 if(F2.post){var oPo=F2.post;F2.post=function(g,e,src,x,y,w,h,flip,t){if(!mio(e))return oPo.apply(this,arguments);var ph=e.ph,d=e.dead;e.ph=mn(ph||1,2);try{var st=e.stand>N.R.t;return oPo.call(this,g,e,src,x,y,st?w:92,st?h:124,flip,t)}finally{e.ph=ph}}}
 /* despedida: Mia dice adiós y Saúl levanta el pulgar antes de deshacerse en pixeles */
 if(F2.shatter){var oSh=F2.shatter;F2.shatter=function(e){if(!mio(e)||!N.R)return oSh.apply(this,arguments);if(DIC.length)DIC.shift();A[e.bid].cayo=cl(e.ph||1,1,3);DIC.push({id:e.bid,ph:cl(e.ph||1,1,3),x:rd(e.x),y:rd(e.y),fl:!!(e._fl||e._flip),t0:now()});N.R.slow=.7}}}
function adios(g){var t=now();for(var i=DIC.length-1;i>=0;i--){var q=DIC[i],k=t-q.t0;if(k>9||k<0){DIC.splice(i,1);continue}var f=Math.floor(k*5)%A[q.id].nf.ko,hj=N.HOJAS,s=hj&&hj.derrota?hj.derrota(q.id,q.ph,k):null,gr=!!s,s=s||toma(q.id,"ko",f,q.ph),x0=q.x-rd(s.width/2),y0=q.y+3-s.height+(gr?s._dy:0),on=N.S&&N.S.opts&&N.S.opts.flash!==false;
  if(k>1.7){DIC.splice(i,1);if(oSh)oSh.call(F2,{_src:s,x:q.x,y:q.y,sc:1,boss:1,_flip:q.fl,bid:q.id});continue}
  g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(q.x,q.y,gr?84:30,gr?12:8,0,0,TAU);g.fill();g.save();if(q.fl){g.translate(q.x*2,0);g.scale(-1,1)}g.drawImage(k<.1&&on?N.flashF(s,"ko","#ffffff"):s,x0,y0);g.restore();
  if(k>.35&&typeof ST!=="undefined"&&ST.txt){var tx=q.id==="mia"?"BYE BYE, CHAT":q.id==="saul"?"GG":"OKE. YA ESTUVO",w=tx.length*4+7,bx=q.x-rd(w/2),by=gr?q.y-s._alto-10:y0-6;g.fillStyle="#f4f0ff";g.fillRect(bx,by,w,11);g.fillStyle="#0d0916";g.fillRect(bx+1,by+1,w-2,9);g.fillStyle="#f4f0ff";g.fillRect(q.x-1,by+11,3,2);ST.txt(g,tx,bx+4,by+3,q.id==="mia"?"#ff8fc0":"#ffd23c")}}}
/* globos de texto y estrellas de cansado arriba de la cabeza; e.h solo cambia mientras se dibuja */
if(BO&&BO.draw){var oBD=BO.draw;BO.draw=function(){var R=N.R,e=R&&(R.say&&mio(R.say.e)?R.say.e:R.boss),h;if(!mio(e)||e.dead)return oBD.apply(this,arguments);h=e.h;e.h=e.st==="nap"?98:mx(h,122);try{return oBD.apply(this,arguments)}finally{e.h=h}}}
/* ======================= RETRATOS ======================= */
/* fase en la que cayó (o en la que va, si sigue de pie). El retrato grande (110 px o más) la usa solo; también se puede pedir con el cuarto dato */
N.amigoFase=function(id){id=de(id);var e=jefe(id);return e?cl(e.ph||1,1,3):A[id]&&A[id].cayo||1};
var oRJ=N.retratoJefe;N.retratoJefe=function(id,size,oculto,fase){var q=de(id),m=A[q];if(!m)return oRJ?oRJ.apply(this,arguments):null;size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 try{var ph=id==="miagato"?3:fase?cl(fase,1,3):size>=110&&m.cayo||1,s=mk(q,"idle",0,ph),b=caja(s),h=b[3]-b[1],D=dim(m,ph),fx=m.cara[0]-m.ox+D[2],fy=m.cara[1]-m.oy+D[3],sx=rd(fx-size/2),sy=h<=size-2?b[1]-Math.floor((size-h)/2):cl(rd(fy-size*.5),b[1]-2,b[3]+1-size);g.drawImage(oculto?PX.flash(s,"#2a2058"):s,-sx,-sy);if(ph>1)c._rel=1}catch(e){g.fillStyle="#2a2058";g.fillRect(size/4,size/4,size/2,size/2)}return c};
/* un solo acceso a los cuadros de todos los jefes */
var _k0=N._mk;N._mk=function(id,st,f,ph){return A[id]?mk(id,st,viejo(id,st,f),ph||1):_k0?_k0(id,st,f,ph):null};
})(N);
