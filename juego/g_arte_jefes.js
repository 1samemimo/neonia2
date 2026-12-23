/* NEONIA · Arte de jefes y minijefes
   Los 18 minijefes tienen arte nativo propio (motor PX, sin escalar ni rotar imágenes) y siete estados:
   reposo (respira y parpadea), avanzar, anticipación, golpe sostenido, cansado, furia de cambio de fase y derrota.
   El dibujo depende solo de e.bid, e.st, e.ph, e.tired, e.dash, la posición y el reloj de pantalla: en multijugador cada celular
   lo calcula solo. No toca daño ni ataques. También trae N.retratoJefe(id,tamaño): busto a 1x para el panel de pruebas y el Códice. */
(function(N){"use strict";
var BO=N.BOSS;if(!BO||!BO.D||typeof PX==="undefined"||typeof EN==="undefined")return;
var TAU=Math.PI*2,K="#1b1230",W="#f4f0ff",sph=PX.sph,cyl=PX.cyl,flat=PX.flat,sin=Math.sin,cos=Math.cos,rd=Math.round,ab=Math.abs;
var M={},C={};N.MINIS=M;
function cl(v,a,b){return v<a?a:v>b?b:v}
/* ---------- pinceles con volumen ---------- */
function E(s,x,y,rx,ry,m,b,op){return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op)}
function RC(s,x,y,w,h,m,b,op){return s.rect(x,y,w,h,m,cyl(x+w/2,w/2,y,y+h,b||0),op)}
function PL(s,p,m,b,op){var a=1e9,c=-1e9,d=1e9,e=-1e9;for(var i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);d=Math.min(d,p[i+1]);e=Math.max(e,p[i+1])}return s.poly(p,m,sph((a+c)/2,(d+e)/2,(c-a)/2*1.1,(e-d)/2*1.1,b||0),op)}
/* miembro cónico: de radio r1 a r2, con luz de cilindro según su propia dirección (la forma reusa la cuenta de la prueba) */
function T(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,R=Math.max(r1,r2),q=sph(0,0,1,1,b||0),nx=0,ny=0,nr=1;
 return s.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;nx=x-x1-dx*t;ny=y-y1-dy*t;nr=r1+(r2-r1)*t;return nx*nx+ny*ny<=nr*nr},[Math.min(x1,x2)-R-1,Math.min(y1,y2)-R-1,Math.max(x1,x2)+R+1,Math.max(y1,y2)+R+1],m,function(){return q(nx/nr,ny/nr)},op)}
/* tubo por varios puntos [x,y,r,...] */
function TB(s,p,m,b,op){for(var i=0;i+5<p.length;i+=3)T(s,p[i],p[i+1],p[i+3],p[i+4],p[i+2],p[i+5],m,b,op);return s}
function LN(s,x1,y1,x2,y2,r,c,op){op=op||{};op.fx=1;if(op.nol==null)op.nol=1;return s.cap(x1,y1,x2,y2,r,c,null,op)}
function FX(s,x,y,w,h,c,op){op=op||{};op.fx=1;op.nol=1;return s.rect(x,y,w,h,c,null,op)}
function rot(cx,cy,a){var c=cos(a),n=sin(a);return function(x,y){return[cx+x*c-y*n,cy+x*n+y*c]}}
function pts(r,l){var o=[];for(var i=0;i<l.length;i+=2){var q=r(l[i],l[i+1]);o.push(q[0],q[1])}return o}
/* ojo que brilla: cuenca oscura, iris de color y centro casi blanco. p.eye: n normal · c cerrado · m furioso · t cansado · x derrotado */
function OJ(s,x,y,r,c,p,d){var e=p.eye;x=rd(x);y=rd(y);
 if(e==="x"){LN(s,x-r+.5,y-r+.5,x+r-.5,y+r-.5,.6,c);LN(s,x+r-.5,y-r+.5,x-r+.5,y+r-.5,.6,c);return}
 if(e==="c"){FX(s,x-r,y,r*2,1,PX.ramp(c)[0]);return}
 s.ell(x,y,r,e==="t"?r*.62:r,c,flat(e==="t"?1:3),{nol:1});
 if(e==="t"){FX(s,x-r,y-r,r*2,r*.9,K,{on:1});FX(s,x-r*.4,y,r*.8,1,PX.ramp(c)[3]);return}
 s.rect(x-1+(p.lk||0),y-(r>2.8?1.5:1),2,r>2.8?3:2,"#fffbe8",null,{fx:1,nol:1});
 if(e==="m"){var q=d||1;s.poly([x-r-1,y-r-1.5,x+r+1,y-r-1.5,x+r+1,q>0?y-r*.1:y-r*1.05,x-r-1,q>0?y-r*1.05:y-r*.1],K,null,{fx:1,nol:1,on:1})}}
/* ---------- poses ---------- */
var NF={idle:8,run:6,tele:4,hit:3,tired:4,ko:1};
function pose(st,f,ph){var n=st==="idle"?6:NF[st],g=st==="idle"?f%6:f,a=g/n*TAU,p={st:st,f:g,ph:ph||1,a:a,s:sin(a),c:cos(a),x:0,y:0,sq:0,eye:"n",sh:0,lk:0,rage:(ph||1)>1};
 if(st==="idle"){p.y=rd(.5-.5*cos(a));p.eye=f>=6?"c":"n"}
 else if(st==="run"){p.y=-rd(ab(sin(a))*1.6);p.x=1;p.lk=1}
 else if(st==="tele"){p.k=[.5,1,1,1][f];p.x=-rd(3*p.k);p.y=rd(4*p.k);p.sq=p.k;p.sh=f>1?(f===2?-1:1):0;p.x+=p.sh;p.eye="m"}
 else if(st==="hit"){p.x=[6,5,4][f];p.y=[-1,0,0][f];p.eye="m";p.k=[1,.8,.6][f];p.lk=1}
 else if(st==="tired"){p.y=3+rd(.8-.8*cos(a));p.eye="t"}
 else if(st==="ko"){p.y=2;p.x=-2;p.eye="x"}
 return p}
/* margen para que ningún golpe salga cortado */
var MX=10,MY=6;
function clave(id){var m=M[id];return id+(m.clave?m.clave():"")}
var PD=null;/* un cuadro nuevo se hace en dos tiempos (dibujo y pincel) para no trabar el celular */
function mk(id,st,f,ph,poco){var m=M[id],k=clave(id)+"|"+st+f+"|"+ph;if(C[k])return C[k];if(m.make)return C[k]=mark(m.make(pose(st,f,ph),st,f,ph),k);
 var s,p;if(PD&&PD.k===k){s=PD.s;p=PD.p;PD=null}else{s=new PX.S(m.w+MX*2,m.h+MY,m.pal||{});p=PX.tween(pose,st,f,ph,st==="idle"?6:NF[st],{fin:st==="hit"?"idle":0});s.tx=N.TEXJ&&N.TEXJ[id];s.gk=id+ph;s.sub=st==="idle"||st==="run"||st==="tired"?sin(p.a||0)*.34:0;s.ox=(m.ox||0)+MX;s.oy=(m.oy||0)+MY;m.draw(s,p);if(poco){PD={k:k,s:s,p:p};return null}}var cv=s.render({rim:ph>1&&m.rim2||m.rim});if(m.al)alfa(s,cv,m.al,p);return C[k]=mark(cv,k)}
function mark(cv,k){cv._ak=k;cv._mj=1;return cv}
/* translucidez por material (humo, gelatina, alas): se aplica pixel por pixel al terminar */
function alfa(s,cv,fn,p){var g=cv.getContext("2d"),im=g.getImageData(0,0,s.w,s.h),d=im.data,i,q;for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){i=y*s.w+x;if(!s.m[i])continue;q=fn(s.m[i],x-s.ox,y-s.oy,p);if(q!=null&&q<1)d[i*4+3]=rd(255*q)}g.putImageData(im,0,0)}

/* ======================= 1 · MINIJEFES ======================= */
/* --- El Mariachi Fantasma --- */
M.mariachi={w:104,h:94,fly:1,face:[50,31],rim:"#2cf5ff",rim2:"#ff4fd8",pal:{hu:"#48c8dc",ch:"#2f6ab0",or:"#ffc030",ma:"#d8661e",mc:"#8a3a18",so:"#482878",ca:"#dcf4ec",mo:"#ff3d6d",bi:"#2a1840",ca2:"#f4f0ff"},
 al:function(m,x,y){return m==="hu"?cl(1-(y-66)/34,.28,.86):null},
 draw:function(s,p){var x=50+p.x,y=p.y,a=p.a,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,k;
  /* cola de humo */
  var pt=[],amp=td?3:6;for(i=0;i<=9;i++){k=i/9;pt.push(x-p.x*k+sin(a-k*4.2)*amp*k-(st==="run"?14:8)*k*k,59+y*(1-k)+k*(td?30:33),15*Math.pow(1-k,.7)+1.2)}TB(s,pt,"hu",.05,{nol:1});
  for(i=0;i<3;i++){k=((p.f/6+i/3)%1);s.ell(x-10-k*10+i*11,74+k*15,3.2-k*2,2.6-k*1.8,"hu",flat(3),{nol:1})}
  for(i=1;i<8;i++){var u=i*3;LN(s,pt[u]-pt[u+2]*.35,pt[u+1],pt[u+3]-pt[u+5]*.35,pt[u+4],.6,"#c8fbff",{on:1})}
  /* saco de charro */
  PL(s,[x-15,42+y,x+15,42+y,x+18,50+y,x+12,68+y,x-12,68+y,x-18,50+y],"ch",.1);
  s.poly([x-5,41+y,x+5,41+y,x+3,66+y,x-3,66+y],"ca2",cyl(x,6,40+y,68+y,-.05),{on:1});
  LN(s,x-6,42+y,x-4,67+y,.8,"#ffc030",{on:1});LN(s,x+6,42+y,x+4,67+y,.8,"#ffc030",{on:1});
  for(i=0;i<4;i++){s.dots([x-9,47+i*5+y,x+9,47+i*5+y],"or",4,1);s.dots([x-10,47+i*5+y,x+10,47+i*5+y],"or",2,1)}
  /* guitarrón: caja de tres círculos, mástil y clavijero */
  var ga=tl?-1.18*p.k-.1:hit?-.28:td?-.36:-.62+p.s*.03,gx=x-3+(hit?5:0)-(tl?3:0),gy=62+y-(tl?2*p.k:0)+(td?2:0),G=rot(gx,gy,ga),q;
  function g2(u,v){return G(u,v)}var A1=g2(-8,0),A2=g2(7,0),A3=g2(-1,0);
  E(s,A1[0]+1,A1[1]+1.5,11.6,11.6,"mc",-.2);E(s,A2[0]+1,A2[1]+1.5,9,9,"mc",-.2);
  E(s,A1[0],A1[1],10.8,10.8,"ma",.12);E(s,A3[0],A3[1],8.6,8.6,"ma",.12);E(s,A2[0],A2[1],8.2,8.2,"ma",.12);
  var N1=g2(14,0),N2=g2(39,0),N3=g2(46,0);T(s,N1[0],N1[1],N2[0],N2[1],2.6,2.2,"mc",.2);T(s,N2[0],N2[1],N3[0],N3[1],3.4,3.8,"so",.3);for(i=0;i<3;i++){q=g2(41+i*2.4,i%2?-5:5);s.ell(q[0],q[1],1.1,1.1,"or",flat(4))}
  var H=g2(2,0);s.ell(H[0],H[1],3.6,3.6,"#2a0f20",flat(1),{nol:1});for(i=0;i<16;i++){q=[H[0]+cos(i/16*TAU)*4.7,H[1]+sin(i/16*TAU)*4.7];s.dot(q[0],q[1],"or",i%2?4:2,1)}
  q=g2(-13,0);var q1=g2(-13,-4),q2=g2(-13,4);LN(s,q1[0],q1[1],q2[0],q2[1],1,"#4a1a14");
  for(i=-1;i<2;i++){var b1=g2(-13,i*1.7),b2=g2(39,i*.9);LN(s,b1[0],b1[1],b2[0],b2[1],.38,hit||tl?(i?"#2cf5ff":"#ffffff"):(i?"#ffe9a8":"#c8b088"),{on:1})}
  /* brazos sobre el guitarrón */
  var h1=g2(st==="idle"||st==="run"?1+p.s*2:0,hit?8:5+p.c),h2=g2(27,3);
  T(s,x-15,47+y,x-23,58+y,5.4,4.6,"ch",.05);T(s,x-23,58+y,h1[0]-3,h1[1]-1,4.6,3.8,"ch",.05);for(i=0;i<4;i++)s.dot(x-19-i*1.6,49+i*3+y,"or",4,1);E(s,h1[0],h1[1],3.6,3,"ca",.25);
  T(s,x+15,47+y,x+22,54+y,5.2,4.4,"ch",.05);T(s,x+22,54+y,h2[0],h2[1]+2,4.4,3.6,"ch",.05);for(i=0;i<3;i++)s.dot(x+17+i*2,49+i*3+y,"or",4,1);E(s,h2[0],h2[1],3.4,3.4,"ca",.25);
  /* moño */
  var mw=p.s;PL(s,[x,43+y,x-10,38.5+y+mw*.6,x-10,48.5+y+mw*.6],"mo",.2);PL(s,[x,43+y,x+10,38.5+y-mw*.6,x+10,48.5+y-mw*.6],"mo",.05);E(s,x,43.5+y,2.6,2.8,"mo",.4);
  /* calavera */
  var hx=x+(hit?3:tl?-2:td?2:0),hy=34+y+(td?3:tl?-1:0);E(s,hx,hy-1,11.4,10.6,"ca",.1);RC(s,hx-6.5,hy+6,13,6,"ca",0);
  s.ell(hx-4.6,hy,4,4.4,"#241046",flat(1),{nol:1});s.ell(hx+4.8,hy,4,4.4,"#241046",flat(1),{nol:1});
  var ec=p.rage?"#ff4fd8":"#ffd23c";OJ(s,hx-4,hy,2.6,ec,p,1);OJ(s,hx+5,hy,2.6,ec,p,-1);s.dots([hx,hy+4,hx-1,hy+5,hx+1,hy+5],"#3a2060");
  if(hit){s.ell(hx+.5,hy+10.5,4,3.6,"#2a0f30",flat(1),{nol:1});FX(s,hx-2,hy+8,5,1,"#ffffff")}else for(i=-2;i<3;i++)FX(s,hx+i*2.4,hy+9.5,1,2.5,"#7a90a0");
  T(s,hx-.5,hy+7.2,hx-7,hy+8.6,2.1,1.7,"bi",.45);T(s,hx-7,hy+8.6,hx-11,hy+5.4+p.s*.5,1.6,.7,"bi",.2);T(s,hx+.5,hy+7.2,hx+7,hy+8.6,2.1,1.7,"bi",.2);T(s,hx+7,hy+8.6,hx+11,hy+5.4+p.s*.5,1.6,.7,"bi",.2);
  /* sombrero enorme de ala volteada */
  var cx=hx+(tl?-3:hit?2:0),cy=hy-12-(ko?8:0)+(td?5:0),tk=tl?-.12:hit?.1:td?.12:ko?-.25:p.s*.015,RR=37;
  s.fill(function(X,Y){var dx=X-cx,u=dx/RR,yy=Y-cy-dx*tk;if(u*u>1)return false;var e=u*u;return yy>-11*e*ab(u)-1.5&&yy<7.6*Math.sqrt(1-e)-9.5*e*ab(u)},[cx-RR,cy-24,cx+RR,cy+18],"so",function(X,Y){var u=(X-cx)/RR,yy=Y-cy-(X-cx)*tk+10*u*u*ab(u);return yy<1.2?(u<.25?4:3):yy<3.8?(u<-.2?3:2):u>.5?0:1});
  for(i=-8;i<9;i++){var u2=i/8.6,e2=u2*u2,yb=cy+RR*u2*tk+7.6*Math.sqrt(1-e2)-9.5*e2*ab(u2)-1.8;s.dot(cx+RR*u2,yb,"or",i%2?4:3,1);if(ab(i)>1&&i%2===0)s.dot(cx+RR*u2,yb+3+(ab(i)>5?rd(p.s):0),"mo",3)}
  s.fill(function(X,Y){var yy=(Y-cy-(X-cx)*tk),v=(yy+21)/22;if(v<0||v>1.06)return false;var hw=5.5+8.5*Math.pow(v,.8)-(v<.22?2*(1-v/.22):0);return ab(X-cx-yy*-tk)<hw},[cx-17,cy-26,cx+17,cy+6],"so",sph(cx-2,cy-9,14,16,.12));
  s.fill(function(X,Y){var yy=(Y-cy-(X-cx)*tk);return yy>-4.4&&yy<-.6&&ab(X-cx)<13.4},[cx-15,cy-9,cx+15,cy+5],"or",cyl(cx,14,cy-5,cy+1,.1),{on:1});
  for(i=-2;i<3;i++)s.dot(cx+i*4.6,cy-2.6+i*4.6*tk,"mo",3,1);
  [[0,-14],[-3,-11],[3,-11],[0,-8],[-1,-11],[1,-11]].forEach(function(z){s.dot(cx+z[0],cy+z[1],"or",z[0]?3:4,1)});
  /* notas al aire cuando ataca */
  if(hit){for(i=0;i<3;i++){var nx=x+30+i*6,ny=30+i*9-p.f*3;s.ell(nx,ny+5,1.8,1.5,"#fff36b",flat(4));FX(s,nx+1,ny-1,1,6,"#fff36b");FX(s,nx+1,ny-1,3,1.5,"#fff36b")}}}};
/* piezas que se repiten */
function flecos(s,x0,x1,y,h,m,ph,op){op=op||{};op.on=op.on===undefined?1:op.on;return s.fill(function(X,Y){if(X<x0||X>=x1)return false;var z=(((X+(ph||0))%5)+5)%5;return Y>=y&&Y<y+h-1.4*ab(z-2.5)},[x0-1,y-1,x1+1,y+h+1],m,function(X,Y){return Y<y+1.2?3:X<(x0+x1)/2?2:Y>y+h-3?1:2},op)}
function boletos(s,x,y,n,sw,c){for(var i=0;i<n;i++){var X=x+sin((sw||0)+i*.7)*i*.9,Y=y+i*5;s.rect(X-3,Y,6,5,i%2?"#ffe28a":(c||"#ffb02e"),flat(i%2?3:2));FX(s,X-1,Y+2,3,1,"#8a3a1a")}}
/* --- La Rata del Metro --- */
M.rataMetro={w:118,h:88,ox:4,face:[78,40],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{pe:"#857ba6",pa:"#cdb6c4",pi:"#f08aa0",bo:"#2c2648",go:"#ff7a1f",ca:"#3a3458",di:"#fff6d8"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",run=st==="run",i,l=run?p.s*5:hit?3:0,hx=x*1.3+(td?-1:0),hy=y*1.2+(tl?3:td?6:hit?-1:0);
  /* cola de cable con clavija */
  var ty=p.s*3;TB(s,[26,72,3,14,80,2.4,5,72+ty*.4,2,7,60+ty,1.8],"ca",.2);for(i=0;i<3;i++)s.dot([18,9,5][i],[78,77,68+ty*.7][i],"#2cf5ff",3,1);RC(s,3.5,51+ty,7,8,"go",.1);FX(s,4.5,47+ty,1.4,4,"#dfe6ff");FX(s,8.2,47+ty,1.4,4,"#dfe6ff");if(tl||hit||p.f===2)s.dots([3,45+ty,7,43+ty,10,45+ty,6,46+ty],"#fff36b",4,1);
  /* pata trasera de atrás */
  T(s,52,68+y*.5,56-l,78,6,4,"pe",-.35);T(s,54-l,81.5,64-l,82,3.2,2.4,"pi",-.3);
  /* mochila bocina */
  var bx=8+x*.6,by=9+y+(p.f%2&&st!=="tired"?0:1);RC(s,bx+11,by-3,12,3,"go",.2);PL(s,[bx+2,by,bx+32,by,bx+35,by+4,bx+35,by+46,bx,by+46,bx,by+3],"bo",.18);
  [[17,14],[17,34]].forEach(function(q,k){var r=9+(p.f%2?0:.6);s.ell(bx+q[0],by+q[1],r+1,r+1,p.rage?"#ff3d6d":"#2cf5ff",flat(k===p.f%2?3:2),{nol:1});E(s,bx+q[0],by+q[1],r-1,r-1,"ca",-.05);E(s,bx+q[0],by+q[1],r-4.4,r-4.4,"bo",.3);s.dot(bx+q[0]-2,by+q[1]-2,"#ffffff")});
  for(i=0;i<4;i++)s.dot(bx+30,by+6+i*4,["#ff4fd8","#ffd23c","#3dff7a","#2cf5ff"][(i+(p.f|0))%4],3,1);
  /* lomo encorvado con mechones */
  for(i=0;i<7;i++){var an=-2.5+i*.32,cx=50+x,cy=50+y;s.poly([cx+cos(an-.2)*18,cy+sin(an-.2)*16,cx-3+cos(an-.05)*30,cy+sin(an-.05)*26,cx+cos(an+.2)*20,cy+sin(an+.2)*18],"pe",flat(an<-1.6?3:2))}
  E(s,48+x,53+y,25,22,"pe",.06);E(s,62+x,50+y,18,17,"pe",.04);E(s,61+x,61+y,13,12,"pa",0);
  LN(s,40+x,31+y,57+x,66+y,2,"#ff7a1f",{on:1});LN(s,39.4+x,32+y,56.4+x,67+y,.6,"#ffc27a",{on:1});
  /* boletos de vagonero */
  boletos(s,48+x,45+y,4,p.a,"#ff4fd8");boletos(s,56+x,62+y,3,p.a+1);
  /* pata trasera de enfrente */
  E(s,36+x*.4,67+y*.6,13.5,11,"pe",.16);T(s,34+l,81.5,49+l,82.5,3.6,2.8,"pi",.1);for(i=0;i<3;i++)s.poly([48+l,79.6+i*1.8,54+l,81+i*1.6,48+l,82+i*1.6],"di",flat(3));
  /* oreja lejana y cabeza */
  E(s,88+hx,24+hy,6,7,"pe",-.1);E(s,88.6+hx,25+hy,3.6,4.6,"pi",-.2);
  E(s,75+hx,41+hy,14.5,13,"pe",.1);T(s,82+hx,45+hy,97+hx,49+hy,8.6,3.6,"pe",.18);
  if(hit||ko){s.poly([80+hx,51+hy,97+hx,52+hy,90+hx,62+hy,78+hx,58+hy],"#3a1030",flat(1),{fx:0});T(s,78+hx,58+hy,91+hx,61+hy,3.4,2,"pa",.1);s.poly([88+hx,60+hy,90+hx,55+hy,92+hx,60.5+hy],"di",flat(3))}else LN(s,82+hx,53+hy,95+hx,52.6+hy,.7,"#3a1a40",{on:1});
  s.rect(90+hx,52+hy,2.6,6,"di",flat(4));s.rect(93+hx,52+hy,2.4,5.4,"di",flat(3));
  E(s,98.6+hx,47.6+hy,3,2.6,"pi",.35);for(i=-1;i<2;i++)LN(s,91+hx,50+hy+i,103+hx+x*.2,52+hy+i*4+p.s,.35,"#e8dcf4");
  E(s,75+hx,50+hy,7,4.6,"pa",.1);
  /* ojos */
  s.ell(80+hx,40+hy,5,5,"#2a1840",flat(1),{nol:1});s.ell(90.4+hx,40+hy,3.4,3.8,"#2a1840",flat(1),{nol:1});var ec=p.rage?"#ff3d4d":"#2cf5ff";OJ(s,80+hx,40+hy,3.6,ec,p,1);OJ(s,90.4+hx,40+hy,2.4,ec,p,-1);
  /* gorra */
  s.ell(78+hx,30+hy,14.5,12,"go",sph(76+hx,28+hy,14,12,.12),{clip:function(X,Y){return Y<31.5+hy-(X-78-hx)*-.05}});s.rect(63.6+hx,29+hy,29,3,"#8a2a10",flat(2),{on:1});PL(s,[86+hx,29.6+hy,102+hx,32+hy,103+hx,34.6+hy,87+hx,34+hy],"go",.05);LN(s,88+hx,34+hy,102+hx,34.6+hy,.5,"#8a2a10",{on:1});s.ell(81+hx,24+hy,4.2,4.2,"#fff1c8",flat(4),{nol:1});FX(s,79+hx,22+hy,4,4,"#2c5aff");FX(s,79+hx,23+hy,4,1,"#c8f4ff");
  /* oreja cercana */
  E(s,63+hx,29+hy+(td?3:0),9.4,10,"pe",.2);E(s,63.6+hx,30+hy+(td?3:0),6.2,7,"pi",.05);s.poly([54+hx,23+hy,58+hx,25+hy,55+hx,27+hy],"#4a3f6e",flat(1),{on:1});
  /* brazo con garras */
  var ax=hit?90:tl?66:td?72:82-l*.6,ay=hit?62-p.f*2:tl?52:td?80:68+p.s;T(s,64+x,54+y,(64+ax)/2+x+(tl?6:0),66+y+(td?4:0),7,5,"pe",.18);T(s,(64+ax)/2+x+(tl?6:0),66+y+(td?4:0),ax,ay,5,3.6,"pe",.18);E(s,ax+1,ay,4.4,4,"pi",.2);
  for(i=0;i<3;i++){var aa=(tl?-1.4:hit?-.5:.2)+i*.5;T(s,ax+2+cos(aa)*3,ay+sin(aa)*3,ax+cos(aa)*(hit?12:9.5),ay+sin(aa)*(hit?12:9),1.5,.5,"di",.3)}
  if(hit)for(i=0;i<3;i++)s.dots([ax+13+x*.3,ay-7+i*6,ax+15+x*.3,ay-8+i*7],i%2?"#ffffff":"#2cf5ff",4,1);
  if(td)s.dots([70+hx,18+hy,72+hx,20+hy],"#8ff0ff",4,1)}};
/* --- El Piñatero --- */
M.pinatero={w:122,h:100,ox:9,face:[46,30],rim:"#ffd23c",rim2:"#ff3d4d",pal:{pi:"#c0763f",pl:"#3b4f9e",je:"#4a3a6a",hu:"#8a4a22",r:"#ff3d6d",y:"#ffc83c",c:"#2cd8e8",g:"#4ae06a",v:"#a050e8",o:"#ff8a1f",ro:"#ff5ab8",b:"#fff4e4"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*5:0,bx=46+x,by=y;
  /* piernas y huaraches */
  T(s,37,74+y,34-l,88,8,6.4,"je",.05);T(s,55,74+y,58+l,88,8,6.4,"je",-.1);T(s,31-l,92,41-l,92.4,3.6,3,"hu",.2);T(s,55+l,92,66+l,92.4,3.6,3,"hu",.1);LN(s,33-l,90,39-l,94,.6,"#ffd23c",{on:1});LN(s,58+l,90,64+l,94,.6,"#ffd23c",{on:1});
  /* palo de piñata: gira con el golpe */
  var hx2=hit?78:tl?70:td?82:78,hy2=(hit?62:tl?40:td?66:62)+y,ga=hit?[.42,.55,.62][p.f|0]:tl?-2.05:td?1.35:-1.12+p.s*.04,L=td?26:hit?35:44,Q=rot(hx2,hy2,ga),cc=["r","b","y","b","c","b","v","b","g","b"];
  function palo(){for(var i=0;i<9;i++){var q=Q(-10+i*(L+10)/9,0),q2=Q(-10+(i+1)*(L+10)/9,0);T(s,q[0],q[1],q2[0],q2[1],2.9,2.9,cc[i],.2)}var e=Q(L+2,0);for(i=0;i<4;i++){var a=ga+1.2+i*.35;T(s,e[0],e[1],e[0]+cos(a)*(8+i),e[1]+sin(a)*8+p.s*2+4,1.2,.5,["r","y","c","g"][i],.3)}}
  if(tl)palo();
  /* brazo de atrás */
  var a2x=td?30:hit?20:tl?22:21,a2y=(td?70:hit?56:tl?64:70)+y+p.s;T(s,30+x,48+y,20+x,60+y,8.4,6.6,"pi",0);T(s,20+x,60+y,a2x+x,a2y,6.4,5,"pi",0);E(s,a2x+x,a2y+2,6,5.6,"pi",.12);
  /* torso ancho */
  E(s,bx,57+y,24,21,"pl",.08);E(s,bx-19,47+y,9,8.6,"pl",.2);E(s,bx+19,47+y,9,8.6,"pl",0);
  /* delantal de papel china */
  s.poly([bx-13,42+y,bx+13,42+y,bx+20,62+y,bx+18,82+y,bx-18,82+y,bx-20,62+y],"b",cyl(bx,20,40+y,84+y,.05));
  ["v","c","g","y","r"].forEach(function(m,k){var yy=74-k*7+y,w=19-Math.max(0,k-1)*1.7;flecos(s,bx-w,bx+w,yy,9.5,m,p.s*1.5+k*2,{on:1})});flecos(s,bx-18,bx+18,80+y,6,"o",p.c*1.5,{on:0});
  LN(s,bx-13,42+y,bx-8,36+y,1.2,"#ff5ab8");LN(s,bx+13,42+y,bx+8,36+y,1.2,"#ff5ab8");
  /* bolsa de dulces */
  E(s,bx-15,74+y,7,6.4,"o",.1);s.dots([bx-18,69+y,bx-15,67+y,bx-12,69+y],"#ff4fd8",3);s.dots([bx-16,69+y,bx-13,67+y],"#2cf5ff",3);
  /* máscara: estrella de siete picos */
  var cx=bx+(hit?5:tl?-2:td?2:0),cy=29+y+(td?6:hit?1:0),tw=(tl?-.16:hit?.16:0)+p.s*.03,cm=["r","y","c","o","g","v","y"],R1=27,R0=11.5;
  for(i=0;i<7;i++){var an=-Math.PI/2+i*TAU/7+tw,d=TAU/14;if(ko&&(i===1||i===4))continue;var tx=cx+cos(an)*R1,tyy=cy+sin(an)*R1;PL(s,[cx+cos(an-d*1.05)*R0,cy+sin(an-d*1.05)*R0,tx,tyy,cx+cos(an+d*1.05)*R0,cy+sin(an+d*1.05)*R0,cx,cy],cm[i],.12);
   for(var k=0;k<2;k++){var rr=15.5+k*5,ww=(R1-rr)/(R1-R0)*5;LN(s,cx+cos(an)*rr-sin(an)*ww,cy+sin(an)*rr+cos(an)*ww,cx+cos(an)*rr+sin(an)*ww,cy+sin(an)*rr-cos(an)*ww,.5,"#fff4e4",{on:1})}
   var a3=an+sin(p.a+i)*.35;for(k=0;k<3;k++)LN(s,tx,tyy,tx+cos(a3+(k-1)*.5)*4.5,tyy+sin(a3+(k-1)*.5)*4.5+1,.4,PX.ramp(s.pal[cm[(i+k)%7]])[3])}
  E(s,cx,cy,12.4,12,"ro",.12);for(i=0;i<14;i++){var a4=i/14*TAU;s.dot(cx+cos(a4)*11,cy+sin(a4)*10.6,"b",4,1)}
  s.ell(cx-5,cy-1.5,4.6,4.8,"#2a0f38",flat(1),{nol:1});s.ell(cx+6,cy-1.5,4.6,4.8,"#2a0f38",flat(1),{nol:1});var ec=p.rage?"#ff5a3c":"#fff36b";OJ(s,cx-5+(hit?1:0),cy-1.5,3,ec,p,1);OJ(s,cx+6+(hit?1:0),cy-1.5,3,ec,p,-1);
  if(hit||tl||ko){s.ell(cx+.5,cy+7,6,hit?4:3,"#2a0f38",flat(1),{nol:1});for(i=-2;i<3;i++)FX(s,cx+i*2.4,cy+4.6,1.4,2,"#fff4e4")}else{s.poly([cx-6,cy+5,cx+7,cy+5,cx+4,cy+9,cx-3,cy+9],"#2a0f38",flat(1),{nol:1});for(i=-2;i<3;i++)FX(s,cx+i*2.4,cy+5,1.2,1.6,"#fff4e4")}
  s.dots([cx-10,cy+4,cx-9,cy+5,cx+11,cy+4,cx+10,cy+5],"r",3,1);
  /* brazo con el palo al frente */
  if(!tl)palo();E(s,68+x,53+y,8.6,8,"pl",.16);T(s,69+x,55+y,(64+hx2)/2+3+x*.5,(52+hy2)/2+(hit?0:5),7.4,6.4,"pi",.12);T(s,(64+hx2)/2+3+x*.5,(52+hy2)/2+(hit?0:5),hx2-1,hy2,6.6,5.2,"pi",.12);E(s,hx2,hy2,6.2,5.8,"pi",.2);LN(s,hx2-1,hy2-4,hx2+2,hy2-1,.4,"#7a3a20",{on:1});LN(s,hx2+1,hy2+3,hx2+4,hy2,.4,"#7a3a20",{on:1});
  if(hit&&p.f===0)for(i=0;i<9;i++){var a5=-1.5+i*.24;s.dot(66+cos(a5)*38,58+sin(a5)*34,"#ffffff",4,1);s.dot(66+cos(a5)*36,58+sin(a5)*32,"#fff36b",3,1)}
  if(ko)for(i=0;i<6;i++)s.ell(cx+18-i*7,cy-20+((i*7)%11),1.8,1.4,["#ff4fd8","#ffd23c","#2cf5ff"][i%3],flat(3))}};
/* --- Gelatón --- */
M.gelaton={w:92,h:92,face:[48,44],rim:"#c8ffe8",rim2:"#ff8ac0",pal:{ge:"#22c890",g2:"#ff4a78",le:"#ffe8dc",va:"#cfe8ff",cr:"#fff2e4",ce:"#ff2a4a",cu:"#f4f0ff"},
 al:function(m,x,y,p){return m==="ge"||m==="g2"?.86:null},
 draw:function(s,p){var st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",x=46,i,w=p.s*2,H=tl?52-4*p.k:hit?64:td||ko?48:60-p.y*1.5,W=tl?33+2*p.k:hit?29:td||ko?34:31+p.y*.6,B=88,gl,lean=hit?p.x*1.6:tl?-3:st==="run"?w:w*.7;
  function off(Y){var v=cl((B-Y)/H,0,1.2);return lean*v*v+sin(v*5+p.a)*.9*v}
  /* cuchara de plástico clavada */
  var sx=x+20+off(B-H),sy=B-H+6;T(s,sx-4,sy+8,sx+10,sy-15,1.5,1.7,"cu",.2);s.ell(sx+12.5,sy-20,4.6,6.4,"cu",sph(sx+14,sy-18,5,7,-.1));
  /* cuerpo de gelatina */
  s.fill(function(X,Y){var v=(B-Y)/H;if(v<0||v>1)return false;var hw=v<.42?W*(.8+.26*v/.42)+0:W*(1.06)*Math.sqrt(Math.max(0,1-Math.pow((v-.42)/.58,2.4)));return ab(X-x-off(Y))<hw},[0,B-H-1,92,B],"ge",gl=sph(x+lean*.5,B-H*.46,W*1.08,H*.62,.1));[[.0,.3,"g2"],[.3,.37,"le"]].forEach(function(q){s.fill(function(X,Y){var v=(B-Y+sin((X+p.f)*.5)*.7)/H;return v>=q[0]&&v<q[1]},[0,B-H-1,92,B],q[2],gl,{on:1,nocast:1})});
  /* frutas adentro */
  var fr=[["#ff3d5a",-17,-20,5],["#8a3ae8",14,-14,4.4],["#ffb02e",19,-31,4.6],["#ff3d5a",13,-40,4],["#a8e84a",-9,-10,5],["#8a3ae8",-20,-34,3.8],["#ffb02e",0,-6,3.6]];fr.forEach(function(q,k){var X=x+q[1]*(W/31)+off(B+q[2]*H/52)*.8,Y=B+q[2]*H/52+sin(p.a+k)*.8,c=PX.mix(q[0],"#22c890",.1);s.ell(X,Y,q[3],q[3]*.9,c,sph(X,Y,q[3],q[3],.15),{on:1,nol:1});if(k===4){s.ell(X,Y,2,1.8,"#f0ffd0",flat(3),{nol:1});s.dots([X-3,Y,X+3,Y,X,Y-3,X,Y+2],"#1a4a2a")}else if(q[0]==="#ff3d5a"){s.dots([X-2,Y-1,X+1,Y+1,X+1,Y-2],"#ffd8a0",3,1)}});
  /* brillo de gelatina */
  s.fill(function(X,Y){var dx=X-(x-W*.6+off(Y)),dy=Y-(B-H*.62);return dx*dx/14+dy*dy/110<1&&dx<1.5-dy*.12},[0,0,92,88],"#d8fff0",null,{fx:1,on:1,nol:1});s.dots([x-W*.66+off(B-14),B-16,x-W*.66+off(B-14),B-15],"#d8fff0",4,1);
  /* vaso de plástico rajado */
  var vt=B-20;s.fill(function(X,Y){var hw=W*.98-(Y-vt)*.2,d=ab(X-x);if(Y<vt||d>hw)return false;return Y<vt+2.2||Y>B-2.4||d>hw-1.8||((X+40)%9)<1},[0,vt-1,92,B+1],"va",function(X,Y){return Y<vt+1.2?4:X>x+W*.4?1:X<x-W*.3?3:2});FX(s,x-W*.74,vt+5,2,10,"#ffffff",{on:1});FX(s,x-W*.62,vt+5,1,6,"#ffffff",{on:1});
  /* brazos que escurren */
  [-1,1].forEach(function(d){var X=x+d*W*.95+off(B-30),Y=B-30+(tl?4:0),ex=X+d*(hit&&d>0?14:7)+(tl?-3:0),ey=hit&&d>0?Y-3:tl?Y-10:Y+9+p.s*d;T(s,X-d*4,Y,ex,ey,5.6,4.4,"ge",.15);E(s,ex,ey,5.4,5,"ge",.25);s.dot(ex-2,ey-3,"#d8fff0",4,1);if(!tl){T(s,ex,ey+3,ex,ey+8+((p.f+(d>0?3:0))%6),1.6,.7,"ge",.2)}});
  /* cara */
  var cx=x+off(B-H*.52)+3+(hit?3:0),cy=B-H*.55;s.ell(cx-10,cy,6.2,6.8,"#0c3a3a",flat(1),{nol:1});s.ell(cx+10,cy,6.2,6.8,"#0c3a3a",flat(1),{nol:1});var ec=p.rage?"#ff4a6a":"#fff36b";OJ(s,cx-10,cy,4.4,ec,p,1);OJ(s,cx+10,cy,4.4,ec,p,-1);
  if(hit){s.ell(cx,cy+13,10,7.6,"#0c3a3a",flat(1),{nol:1});s.ell(cx,cy+17,6,3,"#ff4a78",flat(2),{nol:1});for(i=-2;i<3;i++)s.poly([cx+i*4-1.8,cy+6.6,cx+i*4+1.8,cy+6.6,cx+i*4,cy+10.5],"#eafff4",flat(4),{nol:1})}
  else if(td||ko){s.ell(cx,cy+11,5,3.4,"#0c3a3a",flat(1),{nol:1});s.rect(cx-1,cy+12,4,6,"#ff6a90",flat(3),{nol:1})}
  else{s.poly([cx-11,cy+9,cx+11,cy+9,cx+7,cy+15,cx-7,cy+15],"#0c3a3a",flat(1),{nol:1});for(i=-2;i<3;i++)s.poly([cx+i*4-1.8,cy+9,cx+i*4+1.8,cy+9,cx+i*4,cy+12.6],"#eafff4",flat(4),{nol:1})}
  /* corona de crema con cereza */
  var ty=B-H,ox=x+off(ty)+(ko?-6:0),kb=tl?1:0;for(i=-2;i<3;i++){var X=ox+i*6.4,Y=ty+1+i*i*1.1;E(s,X,Y+2,5,4,"cr",.12);T(s,X,Y,X+i*1.1+p.s*.8,Y-7-(i===0?3:i%2?0:3)+kb*2,3.6,.7,"cr",.3)}T(s,ox-10,ty+6,ox-10,ty+11,2.2,1.4,"cr",0);T(s,ox+8,ty+5,ox+8,ty+8,2,1.4,"cr",0);
  E(s,ox+1,ty-10+kb*2,5,4.8,"ce",.2);FX(s,ox-1,ty-13+kb*2,2,1.4,"#ffffff");LN(s,ox+2,ty-14+kb*2,ox+6+p.s,ty-19+kb*2,.6,"#6ac04a");
  for(i=0;i<5;i++)s.dot(ox-11+i*5.5,ty+2+((i*5)%4),["#ff4fd8","#2cf5ff","#ffd23c"][i%3],3,1)}};
/* --- Reina Zumbi --- */
function hexa(s,x,y,r,m,b,op){var q=[];for(var i=0;i<6;i++)q.push(x+cos(i*TAU/6+.52)*r,y+sin(i*TAU/6+.52)*r);return PL(s,q,m,b,op)}
function ala(s,x,y,L,an,w,hol){var c=cos(an),n=sin(an),o=[];[[0,0],[.3,-w],[.62,-w*1.15],[.72,-w*.7],[.86,-w*.98],[1,-w*.42],[.9,-w*.16],[1,w*.16],[.78,w*.3],[.7,w*.72],[.5,w*.55],[.3,w*.6]].forEach(function(q){var u=q[0]*L,v=q[1];o.push(x+u*c-v*n,y+u*n+v*c)});s.poly(o,"al",function(X,Y){var u=(X-x)*c+(Y-y)*n;return u<L*.4?3:u<L*.75?2:3});
 [-.7,-.2,.3].forEach(function(v){LN(s,x,y,x+L*.86*c-v*w*n,y+L*.86*n+v*w*c,.45,"#e8fff8",{on:1})});s.ell(x+L*.6*c+w*.3*n,y+L*.6*n-w*.3*c,hol,hol,"al",null,{fx:0,nol:1});[[.58,-.35],[.4,.25]].forEach(function(q){var X=x+q[0]*L*c-q[1]*w*n,Y=y+q[0]*L*n+q[1]*w*c;for(var i=-2;i<3;i++)for(var j=-2;j<3;j++)if(i*i+j*j<hol*hol)s.del(X+i,Y+j)})}
M.reina={w:114,h:100,ox:1,oy:4,fly:1,face:[72,30],rim:"#ffd23c",rim2:"#ff3d6d",pal:{al:"#8ff0dc",pa:"#e8a02c",co:"#d8842a",ne:"#2c2040",am:"#ffc83c",ve:"#7ab85a",vo:"#4a7a48",pe:"#f4e4b0",ba:"#a8ff5a"},
 al:function(m){return m==="al"?.74:null},
 draw:function(s,p){var x=p.x,y=p.y-(p.st==="run"?1:0),st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,fl=td||ko?.55:(p.f%2?.34:-.16);
  /* alas rotas de atrás y colmena a cuestas */
  ala(s,58+x,46+y,54,-.72-fl*.6,14,2.6);ala(s,60+x,50+y,46,-.12-fl*.5,10,2.2);ala(s,42+x,46+y,50,-2.42+fl*.6,13,2.4);
  var kx=30+x*.6,ky=42+y;[[0,-21,8],[0,-14,14],[0,-5.5,18],[0,4,19.6],[0,13,17],[0,20.5,11]].forEach(function(q,k){E(s,kx+q[0],ky+q[1],q[2],6.4,"co",.2);s.rect(kx-q[2],ky+q[1]+4.4,q[2]*2,1,"#7a3a1a",flat(1),{onm:["co"]})});
  s.ell(kx-2,ky+4,6.4,6.4,"#2a1020",flat(1),{nol:1});s.ell(kx-2,ky+5,4,3.6,p.rage?"#ff3d4d":"#ffb02e",flat(3),{nol:1});s.ell(kx-2,ky+5.6,2,1.6,"#fff3a8",flat(4),{nol:1});
  T(s,kx+9,ky+16,kx+9,ky+25+p.s*2,2,1,"am",.3);T(s,kx-9,ky+19,kx-9,ky+25-p.s*2,1.7,.9,"am",.3);
  for(i=0;i<3;i++){var ba=p.a+i*2.1,qx=kx-3+cos(ba)*24,qy=ky+sin(ba)*15;s.rect(qx-1.5,qy-1,3,2,"am",flat(3));s.dot(qx,qy,"ne",1);s.dot(qx,qy-2,"#ffffff")}
  /* abdomen rayado con aguijón */
  var gx=54+x*.6-(hit?2:0),gy=70+y,bz=hit?.55:tl?-.3:.12+p.s*.06,Q=rot(gx,gy-8,bz);[[0,0,13.6,"am"],[0,5.5,14,"ne"],[-.5,10.5,13,"am"],[-1,15,11,"ne"],[-1.6,18.6,8.4,"am"],[-2.4,22,5.6,"ne"]].forEach(function(q){var z=Q(q[0],q[1]);E(s,z[0],z[1],q[2],q[2]*.72,q[3],.12)});var z1=Q(-3,25),z2=Q(-4,33);T(s,z1[0],z1[1],z2[0],z2[1],2,.5,"pe",.3);s.dot(z2[0],z2[1]+1,"ba",4,1);
  /* patas */
  [[50,60,42,68,46,76],[66,60,78,64,78,73]].forEach(function(q,k){T(s,q[0]+x,q[1]+y,q[2]+x,q[3]+y+p.s,2,1.6,"ne",.3);T(s,q[2]+x,q[3]+y+p.s,q[4]+x,q[5]+y,1.6,.7,"ne",.3)});
  /* tórax con cuello de pelusa y costuras */
  E(s,60+x,52+y,13,12,"ne",.12);for(i=0;i<11;i++){var a=i/10*Math.PI*1.1-.15,X=62+x+cos(a)*11,Y=43+y+sin(a)*5.4;E(s,X,Y,3.8,4.2,"pe",.1+(i%2)*.12)}LN(s,54+x,54+y,64+x,60+y,.5,"#a8ff5a",{on:1});s.dots([56+x,53+y,58+x,57+y,61+x,56+y,62+x,60+y],"ba",3,1);
  /* brazos con garras */
  var ax=hit?98:tl?80:88,ay=(hit?50:tl?38:td?70:58)+y+p.s;T(s,70+x,50+y,82+x,58+y-(tl?6:0),3.4,2.8,"ve",.1);T(s,82+x,58+y-(tl?6:0),ax,ay,2.8,2.2,"ve",.1);for(i=0;i<3;i++){a=(hit?-.5:tl?-1.7:.3)+i*.5;T(s,ax,ay,ax+cos(a)*8,ay+sin(a)*8,1.4,.4,"pe",.3)}
  /* cabeza zombi */
  var hx=70+x*1.4,hy=32+y+(td?5:tl?1:0);E(s,hx,hy,14.5,13,"ve",.1);E(s,hx+2,hy+8,9.5,6.4,"ve",-.05);s.ell(hx-10,hy+5,3,2.4,"vo",flat(1),{on:1,nol:1});s.dots([hx-3,hy-9,hx-1,hy-8,hx+1,hy-9],"vo",1,1);
  /* ojos compuestos: uno encendido grande, otro caído */
  s.ell(hx+7.5,hy-1,7,7.6,"#4a1020",flat(1),{nol:1});s.ell(hx-5,hy-1,6.2,7,"#4a1020",flat(1),{nol:1});var ec=p.rage?"#ff5a3c":"#ff3d6d";OJ(s,hx+7.5,hy-1,5,ec,p,-1);OJ(s,hx-5,hy-1,4.2,ec,p,1);
  if(p.eye==="n"||p.eye==="m")s.dots([hx+4,hy+2,hx+7,hy+4,hx+10,hy+2,hx-7,hy+2,hx-4,hy+3],"#ff9ab8",4,1);
  /* boca con mandíbulas */
  s.ell(hx+3,hy+10,hit?6:5,hit?4.6:2.4,"#241030",flat(1),{nol:1});s.poly([hx-3,hy+8,hx+1,hy+8,hx-1,hy+13],"pe",flat(4),{nol:1});s.poly([hx+5,hy+8,hx+9,hy+8,hx+7,hy+13],"pe",flat(3),{nol:1});T(s,hx+4,hy+13,hx+4,hy+16+(p.f%3),1.2,.7,"ba",.4);
  /* antenas */
  T(s,hx-6,hy-10,hx-14-x*.4,hy-18+p.s*1.5,1.2,.9,"ne",.4);E(s,hx-15-x*.4,hy-19+p.s*1.5,2.2,2.2,"am",.3);T(s,hx+9,hy-10,hx+20-x*.4,hy-16-p.s*1.5,1.2,.9,"ne",.4);E(s,hx+21-x*.4,hy-17-p.s*1.5,2.2,2.2,"am",.3);
  /* corona de panal */
  var cy=hy-13-(ko?5:0),cx=hx+(ko?-4:1);[[-9,1,4],[-4.6,-1.5,4.4],[0,-3,4.8],[4.6,-1.5,4.4],[9,1,4],[-7,-6.4,3.4],[7,-6.4,3.4],[0,-9.6,4.2]].forEach(function(q,k){hexa(s,cx+q[0],cy+q[1],q[2],"am",.2);s.ell(cx+q[0],cy+q[1],q[2]*.42,q[2]*.42,k===7?"#ff3d6d":"#b0501a",flat(k===7?4:2),{nol:1})})}};
/* lámina acanalada: costillas verticales con óxido */
function lam(cx,cy,rx,ry,b){var q=sph(cx,cy,rx,ry,b||0);return function(X,Y){var z=((rd(X-.5)%5)+5)%5,t=q(X,Y);return cl(t+(z===0?-1:z===2?1:0),0,4)}}
function faro(s,x,y,on,c){RC(s,x-4,y,8,3,"#4a4468",.1);s.ell(x,y-2,3.6,4.4,c,flat(on?4:1),{clip:function(X,Y){return Y<y}});if(on){s.dot(x-1,y-4,"#ffffff");s.dots([x-7,y-4,x+6,y-4,x,y-10,x-5,y-8,x+5,y-8],c,4,1)}}
function rayas(s,x,y,w,h,ph){return s.rect(x,y,w,h,"#ffc83c",function(X,Y){return 2},{on:1}).fill(function(X,Y){return X>=x&&X<x+w&&Y>=y&&Y<y+h&&((X+Y+(ph||0))%8+8)%8<4},[x,y,x+w,y+h],"#2a1c3a",flat(1),{on:1,nocast:1})}
/* --- Mega Embestidor --- */
M.megaEmb={w:134,h:86,ox:4,face:[90,44],rim:"#ffb02e",rim2:"#ff3d4d",pal:{pe:"#96283e",la:"#7484aa",ox:"#c8642a",va:"#d88a4c",hu:"#e8dcc8",ne:"#2a1c3a",am:"#ffb02e"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*6:hit?[7,-6,4][p.f]:0;
  /* cadena de cola */
  for(i=0;i<5;i++)s.ell(17-i*3+x*.5,40+i*5+y+sin(p.a-i*.8)*2*(i/4),2.4,2.8,"la",flat(i%2?3:1));E(s,4+x*.5,64+y+p.s*2,4,4,"ox",.2);
  /* patas de atrás */
  function pata(px,d,b){T(s,px+x*.5,56+y,px+d,72,8.4,6.4,"pe",b);RC(s,px+d-7,68,14,6,"la",b);T(s,px+d-2,79.5,px+d+3,79.5,4.6,4.6,"ne",.3+b);s.dots([px+d-4,70,px+d+3,70],"am",3,1)}
  pata(38,-l,-.35);pata(76,l+(tl?p.k*5:0),-.35);
  /* cuerpo */
  E(s,38+x,45+y,27,20,"pe",.05);E(s,66+x,41+y,23,23,"pe",.08);
  /* tres placas de lámina con remaches */
  [[22,46,17,21],[43,40,19,23],[66,35,21,23]].forEach(function(q,k){var cx=q[0]+x,cy=q[1]+y;s.fill(function(X,Y){var a=(X-cx)/q[2],b=(Y-cy)/q[3];return a*a+b*b<=1&&Y<cy+6+a*3},[cx-q[2],cy-q[3],cx+q[2],cy+q[3]],"la",lam(cx,cy,q[2]*1.05,q[3],.12));
   s.fill(function(X,Y){var a=(X-cx)/q[2],yy=cy+6+a*3;return Y>yy-3.4&&Y<yy&&a*a<.8},[cx-q[2],cy,cx+q[2],cy+12],"am",function(X,Y){return(((X+Y)%8)+8)%8<4?0:3},{on:1});s.dots([cx-q[2]*.6,cy-2,cx+q[2]*.55,cy-1,cx-2,cy-q[3]+5],W,3,1);s.ell(cx+q[2]*.3,cy-q[3]*.45,3,2.2,"ox",flat(2),{on:1,nol:1});s.dots([cx+q[2]*.3+3,cy-q[3]*.45+2,cx+q[2]*.3,cy-q[3]*.45+3],"ox",1,1)});
  /* luces de obra */
  var b=(p.f>>1)%2,al=tl||hit||p.rage;faro(s,30+x,24+y,al?p.f%2===0:b===0,p.rage?"#ff3d4d":"#ffb02e");faro(s,56+x,12+y,al?p.f%2===1:b===1,p.rage?"#ff3d4d":"#ffb02e");
  pata(28,l,.1);pata(64,-l+(tl?-p.k*3+p.sh*2:0),.1);
  /* cabeza baja */
  var hx=91+x*1.2+(tl?-3:0),hy=47+y+(tl?7:hit?4:td?9:0);
  /* cuernos de toro */
  TB(s,[hx-10,hy-9,4,hx-15,hy-20,3.2,hx-8,hy-29,1],"hu",.15);
  T(s,72+x,42+y,hx-3,hy,15,13,"pe",.05);E(s,hx,hy,15,13.6,"pe",.12);E(s,hx+10,hy+7,10.5,9.4,"pe",.06);
  PL(s,[hx-10,hy-13,hx+6,hy-15,hx+13,hy-6,hx+4,hy-1,hx-9,hy-2],"la",.2);s.dots([hx-7,hy-10,hx+4,hy-12,hx+9,hy-6],W,3,1);LN(s,hx-9,hy-2.6,hx+4,hy-1.6,.6,"#ffb02e",{on:1});
  /* cuerno de varilla corrugada */
  var h0=[hx+13,hy-1],ha=hit?-.32:tl?-.75:-1.02,HL=30;for(i=0;i<10;i++){var u=i/9,aa=ha-u*(hit?.2:.55),q2=[h0[0]+cos(aa)*HL*u,h0[1]+sin(aa)*HL*u],r=5.4*(1-u)+.9;s.ell(q2[0],q2[1],r,r,"va",flat(i%2?3:1+(i<3?1:0)));if(i%2)s.dot(q2[0]-r*.4,q2[1]-r*.4,"va",4,1)}
  if(tl||hit){s.dot(h0[0]+cos(ha-.4)*HL+1,h0[1]+sin(ha-.4)*HL-1,"#ffffff",4,1)}
  TB(s,[hx-3,hy-11,4.4,hx-2,hy-23,3.4,hx+7,hy-31,1],"hu",.2);RC(s,hx-7,hy-14,8,3.6,"am",.1);
  T(s,hx-12,hy-4,hx-20,hy-1+p.s,3.6,1.6,"pe",.2);
  /* ojo, nariz, hocico */
  s.ell(hx+4,hy+1,5,4.4,K,flat(0),{nol:1});OJ(s,hx+4,hy+1,3.2,p.rage?"#ff3d4d":"#ffd23c",p,1);
  s.ell(hx+17,hy+6,2,1.8,K,flat(0),{nol:1});LN(s,hx+5,hy+13,hx+18,hy+12,.7,"#3a1024",{on:1});if(hit||ko){s.poly([hx+4,hy+11,hx+19,hy+10,hx+15,hy+17,hx+6,hy+17],"#3a1024",flat(1),{nol:1});for(i=0;i<4;i++)FX(s,hx+6+i*3,hy+11,2,2,"#f4ecd8")}
  s.ell(hx+19,hy+11,2.6,2.8,"am",flat(3),{nol:1});s.ell(hx+19,hy+10.6,1.2,1.4,"pe",flat(1),{nol:1});
  /* resoplido y polvo */
  if(tl||td||(st==="idle"&&p.f<3))for(i=0;i<3;i++)s.ell(hx+22+i*3+(p.f%3)*2,hy+8-i*(td?-1:2),2.6-i*.6,2-i*.4,"#d8d0e8",flat(3-i%2),{nol:1});
  if(tl||hit||st==="run")for(i=0;i<4;i++)s.ell((hit?6:52)+i*7-(p.f%3)*2,82-((i*3+p.f)%4),3-(i%2),2,"#8a7a9a",flat(2),{nol:1,under:1})}};
/* --- Cubo Fortaleza --- */
M.fortaleza={w:122,h:101,ox:3,oy:1,face:[52,46],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{na:"#ef7a26",la:"#8f9cba",os:"#3a3458",am:"#ffc83c",ci:"#2cf5ff",ro:"#ff3d4d",bl:"#f4f0ff"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*2.5:0,cx=52+x,t0=27+y,ec=p.rage?"#ff3d4d":"#2cf5ff";
  /* botas de oruga */
  [[34,l,.05],[70,-l,-.15]].forEach(function(q){RC(s,q[0]-9,84-ab(q[1]),18,12,"os",.2+q[2]);for(i=0;i<4;i++)s.rect(q[0]-8+i*5+(st==="run"?p.f%3:0),93-ab(q[1]),2.4,3,"la",flat(2),{on:1});T(s,q[0]-5,88-ab(q[1]),q[0]+5,88-ab(q[1]),2.4,2.4,"la",.1)});
  /* brazos torniquete: tres barras que giran */
  function torn(hx,hy,d,b){var g0=(st==="run"||hit?p.f/(hit?3:6)*TAU/3:p.f/6*TAU/3*(st==="idle"?1:0))*d+(tl?-.5*d:0)+.35;RC(s,Math.min(hx,hx-d*12),hy-5,13,10,"os",.2);
   for(i=0;i<3;i++){var a=g0+i*TAU/3,L=hit?21:19,ex=hx+cos(a)*L,ey=hy+sin(a)*L;T(s,hx,hy,ex,ey,3.2,2.8,"la",.2);T(s,hx+cos(a)*(L-5),hy+sin(a)*(L-5),ex,ey,3.2,3.2,"ro",.2)}
   E(s,hx,hy,8,8,"am",.15);s.ell(hx,hy,4.6,4.6,"os",flat(1),{nol:1});s.ell(hx,hy,2.4,2.4,ec,flat(td||ko?1:4),{nol:1});
   if(hit)for(i=0;i<8;i++){a=g0+1+i*.3;s.dot(hx+cos(a)*24,hy+sin(a)*24,"#ffffff",4,1)}}
  torn(16+x+(hit?-1:0),56+y+(td?4:0),-1);
  /* cuerpo: caja con costado */
  s.poly([cx+24,t0+4,cx+33,t0+9,cx+33,t0+60,cx+24,t0+64],"na",flat(0));RC(s,cx-26,t0+2,51,62,"na",.12);
  s.rect(cx-26,t0+2,3,62,"la",flat(3),{on:1});s.rect(cx+21,t0+2,4,62,"la",flat(1),{on:1});rayas(s,cx-23,t0+56,44,6,0);
  for(i=0;i<5;i++)s.dots([cx-25,t0+8+i*11,cx+23,t0+8+i*11],W,3,1);
  /* techo blindado y torreta de sirena */
  PL(s,[cx-31,t0+4,cx-26,t0-5,cx+28,t0-5,cx+36,t0+4,cx+36,t0+8,cx-31,t0+8],"la",.1);for(i=0;i<7;i++)s.dot(cx-26+i*9,t0+6,"os",1,1);
  faro(s,cx-18,t0-8,(p.f>>(tl||hit?0:1))%2===0&&!td&&!ko,"#ff3d4d");
  /* cañón de boletos */
  var kx=cx+8,ky=t0-9,ka=tl?-.5:hit?-.1:td?.42:-.24+p.s*.03,rk=hit&&p.f===0?-4:0;RC(s,kx-9,ky,18,6,"os",.2);E(s,kx,ky-1,10,8.6,"am",.12);s.ell(kx-1,ky-1,5.4,4.8,"os",flat(1),{nol:1});s.ell(kx-1,ky-1,3,2.6,"am",flat(3),{nol:1});
  T(s,kx+(6+rk)*cos(ka),ky-1+(6+rk)*sin(ka),kx+(30+rk)*cos(ka),ky-1+(30+rk)*sin(ka),5.4,5,"la",.18);T(s,kx+(28+rk)*cos(ka),ky-1+(28+rk)*sin(ka),kx+(33+rk)*cos(ka),ky-1+(33+rk)*sin(ka),6.6,6.6,"ro",.15);s.ell(kx+(35+rk)*cos(ka),ky-1+(35+rk)*sin(ka),3.4,4.6,tl||hit?"#fff36b":"#1b1230",flat(tl||hit?4:0),{nol:1});
  if(hit)for(i=0;i<4;i++){var bx=kx+42+i*4+p.f*3,by=ky-6+((i*7+p.f*3)%14);s.rect(bx,by,6,4,i%2?"#ffe28a":"#ff4fd8",flat(3));FX(s,bx+2,by+1,2,1,"#8a3a1a")}
  /* tira de boletos que alimenta */
  for(i=0;i<5;i++){var ux=kx-12-i*.8+sin(p.a+i)*.8,uy=ky+1+i*4;if(uy<t0+6||i<2){s.rect(ux,uy,5,4,i%2?"#ffe28a":"#ffb02e",flat(i%2?3:2))}}
  /* ventanilla: cortina de acero, rendija luminosa y ojos */
  RC(s,cx-20,t0+11,39,26,"la",.1);s.rect(cx-17,t0+14,33,20,"#150f2a",flat(1),{on:1});for(i=0;i<3;i++)s.rect(cx-17,t0+14+i*2.6-(tl?0:p.eye==="c"?0:1),33,1.8,"la",flat(i%2?1:2),{on:1});
  var sl=t0+(p.eye==="c"?26:24),sh2=p.eye==="c"?1:td?3:hit?9:8;s.rect(cx-17,sl,33,sh2,ec,flat(td||ko?0:1),{on:1,nol:1});s.rect(cx-17,sl+sh2/2-.5,33,1,ec,flat(td||ko?1:3),{on:1,nol:1});
  if(p.eye!=="c"){OJ(s,cx-7+(p.lk||0),sl+4,3.6,td||ko?ec:"#fff36b",p,1);OJ(s,cx+8+(p.lk||0),sl+4,3.6,td||ko?ec:"#fff36b",p,-1)}
  /* boca: bandeja de cambio con dientes de rejilla */
  var mh=hit?10:tl?8:6;s.rect(cx-14,t0+42,28,mh+2,"la",flat(3),{on:1});s.rect(cx-12,t0+43,24,mh,"#150f2a",flat(1),{on:1});for(i=0;i<5;i++){s.poly([cx-12+i*5,t0+43,cx-7+i*5,t0+43,cx-9.5+i*5,t0+46.4],"bl",flat(4),{nol:1});if(hit)s.poly([cx-12+i*5,t0+43+mh,cx-7+i*5,t0+43+mh,cx-9.5+i*5,t0+43+mh-3],"bl",flat(3),{nol:1})}
  if(!hit&&!tl)boletos(s,cx+5,t0+47,2,p.a);
  s.dots([cx-20,t0+50,cx-20,t0+47],"#3dff7a",p.f%2?4:1,1);s.ell(cx-15,t0+30-19,0,0,"la");
  torn(94+x+(hit?3:0),57+y+(td?4:0),1);
  if(ko||p.rage){LN(s,cx+10,t0+11,cx+16,t0+20,.5,"#2a1030",{on:1});LN(s,cx+16,t0+20,cx+12,t0+28,.5,"#2a1030",{on:1})}}};
/* --- El Eco: silueta del héroe hecha de estática --- */
function hz2(a,b,c){var v=sin(a*127.1+b*311.7+c*74.7)*43758.5;return v-Math.floor(v)}
/* duplica la silueta suavizando esquinas (EPX): el contorno queda a resolución nativa, sin bloques */
function epx(m,w,h){var o=new Uint8Array(w*h*4),W2=w*2;function q(x,y){return x<0||y<0||x>=w||y>=h?0:m[y*w+x]}for(var y=0;y<h;y++)for(var x=0;x<w;x++){var P0=q(x,y),A=q(x,y-1),B=q(x+1,y),C2=q(x-1,y),D=q(x,y+1),i=y*2*W2+x*2;o[i]=C2===A&&C2!==D&&A!==B?A:P0;o[i+1]=A===B&&A!==C2&&B!==D?B:P0;o[i+W2]=D===C2&&D!==B&&C2!==A?C2:P0;o[i+W2+1]=B===D&&B!==A&&D!==C2?D:P0}return o}
M.eco={w:112,h:96,face:null,rim:"#2cf5ff",clave:function(){return N.R&&N.R.P&&N.R.P.id||N.S&&N.S.sel||"nova"},
 make:function(p,st,f,ph){f=Math.floor(f);var id=this.clave(),an={idle:["idle",f%4],run:["run",f%6],tele:["spc",1],hit:["atk",1],tired:["hit",0],ko:["hit",0]}[st],src=null;try{src=N.heroF(id,an[0],an[1],0)}catch(x){}if(!src||!src.width)src=N.heroF("nova","idle",0,0);
  var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,m=new Uint8Array(w*h),i,x,y,y0=h,y1=0,x0=w,x1=0;for(i=0;i<w*h;i++)if(d[i*4+3]>110){var lu=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11);m[i]=lu>165?4:lu>95?3:lu>48?2:1;x=i%w;y=(i-x)/w;y0=Math.min(y0,y);y1=Math.max(y1,y);x0=Math.min(x0,x);x1=Math.max(x1,x)}
  if(y1-y0<56){m=epx(m,w,h);w*=2;h*=2;y0*=2;y1=y1*2+1;x0*=2;x1=x1*2+1}
  var CW=132,CH2=100,c=document.createElement("canvas");c.width=CW;c.height=CH2;var g=c.getContext("2d"),im=g.createImageData(CW,CH2),D=im.data,ox=rd(CW/2-(x0+x1)/2)+p.x,oy=CH2-3-y1+(st==="tired"?3:0),HH=y1-y0;
  function lab(X,Y){X-=ox;Y-=oy;return X<0||Y<0||X>=w||Y>=h?0:m[Y*w+X]}
  function set(X,Y,r,gg,b,a){if(X<0||Y<0||X>=CW||Y>=CH2)return;var k=(Y*CW+X)*4;D[k]=r;D[k+1]=gg;D[k+2]=b;D[k+3]=a}
  var off=st==="tele"?5:st==="hit"?6:st==="tired"?2:3,LV=ph>1?[[0,0,0],[34,8,34],[58,14,50],[92,22,70],[134,36,92]]:[[0,0,0],[16,10,36],[30,20,66],[50,34,104],[78,56,146]],sd=f+(st.charCodeAt(0)%7)*3;
  var bad=[];for(y=0;y<CH2;y++){var bn=Math.floor(y/4),q=hz2(bn,sd,1);bad[y]=q>(st==="hit"||st==="tele"?.8:.9)?rd((hz2(bn,sd,2)-.5)*14):0}
  for(y=0;y<CH2;y++)for(x=0;x<CW;x++){var X=x-bad[y],L=lab(X,y);
   if(!L){var jc=off+(hz2(Math.floor(y/3),sd,5)>.7?2:0);if(lab(X+jc,y)){set(x,y,44,245,255,y%3===2?90:190);continue}if(lab(X-jc,y)){set(x,y,255,79,216,y%3===2?90:190);continue}continue}
   var e=!lab(X-1,y)||!lab(X+1,y)||!lab(X,y-1)||!lab(X,y+1),n=hz2(x,y,sd),V=LV[L];if(e){set(x,y,12,6,28,255);continue}if(y%4===3)V=LV[Math.max(1,L-1)];if(n>.965)V=[143,240,255];else if(n>.935)V=[214,140,240];else if(n>.8)V=LV[Math.min(4,L+1)];else if(n<.12)V=LV[1];set(x,y,V[0],V[1],V[2],255)}
  /* pedazos que se despegan */
  for(i=0;i<16;i++){var yy=rd(oy+y0+hz2(i,3,1)*HH),dr=((sd*.17+hz2(i,1,2))%1)*20,xx=null;for(x=0;x<CW;x++)if(lab(x,yy)){xx=x;break}if(xx==null)continue;var sz=1+(i%3);for(var a=0;a<sz;a++)for(var b2=0;b2<sz;b2++)set(rd(xx-4-dr)+a,yy+b2,i%2?44:255,i%2?245:79,i%2?255:216,230-dr*7)}
  g.putImageData(im,0,0);
  /* cara: solo dos ojos encendidos (y la boca cuando ataca) */
  var sx=0,sn=0,fy=rd(oy+y0+HH*.27);for(y=fy-5;y<fy+6;y++)for(x=0;x<CW;x++)if(lab(x,y)){sx+=x;sn++}var fx=rd(sn?sx/sn:CW/2)+4,col=ph>1?"#ff3d4d":"#2cf5ff";
  M.eco.face=M.eco.face||[fx,fy];
  [[-6,1],[6,-1]].forEach(function(q){var ex=fx+q[0],y2=fy;g.fillStyle="#0c061c";g.fillRect(ex-3,y2-4,7,9);g.fillStyle=col;if(p.eye==="c"){g.fillRect(ex-2,y2,5,1);return}if(p.eye==="x"){for(var k=-3;k<3;k++){g.fillRect(ex+k,y2+k,1,1);g.fillRect(ex+k,y2-1-k,1,1)}return}if(p.eye==="t"){g.fillRect(ex-3,y2+1,6,2);return}
   g.fillRect(ex-1,y2-3,3,7);g.fillRect(ex-2,y2-2,5,5);g.fillStyle="#ffffff";g.fillRect(ex-1,y2-1,3,3);g.globalAlpha=.3;g.fillStyle=col;g.fillRect(ex-3,y2-4,7,9);g.fillRect(ex-5,y2,11,1);g.globalAlpha=1;if(p.eye==="m"){g.fillStyle="#0c061c";for(k=0;k<8;k++)g.fillRect(ex-4+k,y2-5,1,q[1]>0?rd(k*.6)+1:rd((7-k)*.6)+1)}});
  if(st==="hit"||st==="tele"){g.fillStyle=col;for(i=-7;i<8;i++){var my=fy+10+rd(sin(i*1.9+f)*2);g.fillRect(fx+i,my,1,2)}}
  return c}};
/* --- Toro Mecánico --- */
M.toro={w:124,h:102,ox:3,oy:4,face:[84,38],rim:"#ffd23c",rim2:"#ff4fd8",pal:{ro:"#d8283c",me:"#9aa8c8",ne:"#2c2444",cu:"#7a3426",hu:"#fff0d4",am:"#ffc83c",az:"#2c5aff",cr:"#f4d8c0"},
 draw:function(s,p){var st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,ti=hit?.26-p.f*.04:tl?-.26*p.k+p.sh*.02:td?.14+p.s*.02:ko?.3:st==="run"?p.s*.13:p.s*.035,cx=50+(hit?6:tl?-4:0),cy=48+(td?6:ko?8:tl?2:0)-(st==="run"?ab(p.s)*2:0)+(st==="idle"?p.y:0),R=rot(cx,cy,ti),q;
  /* base con foquitos y colchoneta */
  E(s,50,90,40,7,"az",.05);E(s,50,87.5,34,5.4,"am",.1);E(s,50,85.5,24,4,"me",.1);for(i=0;i<9;i++){var a=i/9*Math.PI;s.ell(50-cos(a)*37,90+sin(a)*4.6,1.6,1.5,(i+p.f)%3===0?"#ffffff":["#ff4fd8","#3dff7a","#ffd23c"][i%3],flat((i+p.f)%3===0?4:2),{nol:1})}
  /* pistón de fuelle */
  T(s,50,84,cx,cy+16,7.6,7.6,"me",.1);for(i=0;i<5;i++){var u=i/5,yy=82-u*(82-cy-20);s.rect(50+(cx-50)*u-10,yy-3,20,3.4,"ne",cyl(50+(cx-50)*u,10,yy-3,yy+1,.15))}
  /* cola de mecate */
  var c0=R(-32,-2);TB(s,[c0[0],c0[1],2.4,c0[0]-9,c0[1]-4+p.s*3,2,c0[0]-13,c0[1]+9+p.s*5,1.7],"cu",.25);for(i=0;i<3;i++)T(s,c0[0]-13,c0[1]+9+p.s*5,c0[0]-17+i*3,c0[1]+18+p.s*6,1.6,.6,"am",.2);
  /* muñones de pata con tornillo */
  [[-22,12],[-10,15],[10,15],[21,11]].forEach(function(z,k){var a1=R(z[0],z[1]),a2=R(z[0]+(k<2?-3:3),z[1]+10);T(s,a1[0],a1[1],a2[0],a2[1],7,5.4,"ro",k%2?.1:-.25);E(s,a2[0],a2[1]+1,5,3.6,"me",.1);s.dot(a2[0],a2[1]+1,"ne",1,1)});
  /* cuerpo de barril */
  var b1=R(-22,0),b2=R(16,-3);T(s,b1[0],b1[1],b2[0],b2[1],16.5,19,"ro",.12);
  q=R(-23,2);s.ell(q[0],q[1],9,10,"me",sph(q[0],q[1],9,10,.05),{on:1});s.ell(q[0],q[1],6,7,"ne",flat(1),{on:1,nol:1});for(i=0;i<6;i++){a=i/6*TAU+p.a/6;T(s,q[0],q[1],q[0]+cos(a)*5.4,q[1]+sin(a)*5.6,1.2,1.4,"am",.1)}s.ell(q[0],q[1],2,2,"me",flat(4),{nol:1});
  /* silla de montar con flecos */
  q=pts(R,[-14,-22,-9,-15,4,-15,10,-24,15,-20,13,3,-2,9,-15,2]);PL(s,q,"cu",.2);var f1=R(-15,2),f2=R(13,3);for(i=0;i<8;i++){u=i/7;T(s,f1[0]+(f2[0]-f1[0])*u,f1[1]+(f2[1]-f1[1])*u+sin(u*3.14)*4,f1[0]+(f2[0]-f1[0])*u-p.s*1.5,f1[1]+(f2[1]-f1[1])*u+sin(u*3.14)*4+7,1.3,.7,"am",i%2?.2:-.1)}
  q=R(-1,-6);s.ell(q[0],q[1],3.4,3.4,"am",flat(3),{nol:1});s.ell(q[0],q[1],1.5,1.5,"ro",flat(3),{nol:1});q=R(12,-26);E(s,q[0],q[1],3,3.6,"cu",.3);
  /* tira de luces en el pecho */
  for(i=0;i<5;i++){q=R(25-ab(i-2)*1.4,-12+i*6);s.ell(q[0],q[1],1.7,1.7,(i+p.f)%2?"#fff36b":"#ff8a1f",flat((i+p.f)%2?4:1),{nol:1})}
  /* cuello y cabeza */
  var h=R(35,-9+(tl?-2:0)),hx=h[0],hy=h[1],n=R(16,-6);T(s,n[0],n[1],hx,hy,15,13,"ro",.08);
  TB(s,[hx+5,hy-9,3.8,hx+16,hy-15,3.4,hx+18,hy-27,1],"hu",.05);
  E(s,hx,hy,13.6,13,"ro",.14);T(s,hx+5,hy+4,hx+14,hy+8,9.4,7.6,"ro",.1);E(s,hx+17,hy+9,7,6.6,"cr",.1);
  TB(s,[hx-5,hy-9,4.6,hx-14,hy-17,4,hx-9,hy-31,1],"hu",.2);RC(s,hx-9,hy-13,8,3.4,"me",.2);
  T(s,hx-10,hy-3,hx-18,hy+1+p.s,3.8,1.6,"ro",.2);
  s.ell(hx+4,hy-1,5.2,5,K,flat(0),{nol:1});OJ(s,hx+4,hy-1,3.8,p.rage?"#ff4fd8":"#fff36b",p,1);s.ell(hx+13.6,hy-1,2.8,3.6,K,flat(0),{nol:1});OJ(s,hx+13.6,hy-1,2.2,p.rage?"#ff4fd8":"#fff36b",p,-1);
  s.ell(hx+15,hy+8,1.7,1.7,K,flat(0),{nol:1});s.ell(hx+20.6,hy+8,1.4,1.7,K,flat(0),{nol:1});s.fill(function(X,Y){var dx=X-hx-18,dy=Y-hy-13,r=Math.sqrt(dx*dx+dy*dy);return r<4.6&&r>2.6},[hx+12,hy+7,hx+24,hy+19],"am",flat(3));
  if(hit||tl){for(i=0;i<3;i++)s.ell(hx+25+i*2+p.f,hy+6-i*3,2.6-i*.6,2-i*.4,"#f4f0ff",flat(3),{nol:1})}LN(s,hx+4,hy+12,hx+13,hy+15,.7,"#5a1024",{on:1});
  if(td||ko)for(i=0;i<3;i++)s.ell(20-i*3,38-i*7-(p.f%3)*2,3+i*.8,2.6+i*.5,"#a8a4c0",flat(3),{nol:1,under:1})}};
/* --- Ventanota de Error --- */
function mano(s,x,y,a,d){var R=rot(x,y,a),q;[[ -2,3,5],[2,3,5]].forEach(function(z){q=R(z[0],z[1]);E(s,q[0],q[1],z[2],z[2],"bl",.1)});q=R(-1,-2);var t=R(-1,-13);T(s,q[0],q[1],t[0],t[1],2.6,2.2,"bl",.2);[[3,-2,3,-5],[6,0,6.4,-3]].forEach(function(z){var a1=R(z[0],z[1]),b1=R(z[2],z[3]);T(s,a1[0],a1[1],b1[0],b1[1],2.2,2,"bl",.1)});q=R(-6,3);t=R(-8,-1);T(s,q[0],q[1],t[0],t[1],2.2,1.8,"bl",.1);var c1=R(-5,9),c2=R(6,9);T(s,c1[0],c1[1],c2[0],c2[1],2.4,2.4,"az",.2)}
function ventana(s,x,y,w,h,c,m,k){RC(s,x,y,w,h,m,k||0);s.rect(x,y,w,1.4,"#ffffff",flat(4),{on:1});s.rect(x,y,1.4,h,"#ffffff",flat(3),{on:1});s.rect(x+w-1.6,y,1.6,h,m,flat(0),{on:1});s.rect(x,y+h-1.6,w,1.6,m,flat(0),{on:1});s.rect(x+2,y+2,w-4,9,c,function(X){return X<x+w*.3?3:X<x+w*.75?2:1},{on:1});}
M.ventanota={w:124,h:96,ox:3,fly:1,face:[58,46],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{ma:"#b8c2e2",co:"#eef1ff",az:"#2c62ff",ro:"#ff3550",bl:"#f6f4ff",am:"#ffc83c",vi:"#8a5af0"},
 draw:function(s,p){var x=p.x,y=p.y+2,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,k=hit?4:2+ab(p.s),al=(tl&&p.f%2)||p.rage;
  /* manos de cursor */
  if(!hit)mano(s,102+x,(tl?34:td?76:58)+y+p.s*2,tl?.1:td?2.6:.5,1);mano(s,14+x*.6,(tl?34:td?76:60)+y-p.s*2,tl?-.2:td?-2.6:-.6,-1);
  /* ventanas fantasma en cascada */
  ventana(s,16+x-k*2.4,4+y+(ko?6:0),66,54,"vi","ma",-.3);ventana(s,20+x-k,9+y+(ko?3:0),68,56,"ro","ma",-.15);
  /* ventana principal */
  var X=25+x,Y=15+y+(td?3:0),w=70,h=62;ventana(s,X,Y,w,h,"az","ma",.05);
  for(i=0;i<5;i++)FX(s,X+5+[0,6,10,17,21][i],Y+5.5,[4,2,5,2,6][i],2,"#e8f4ff");
  [["ma",0],["ma",9],["ro",18]].forEach(function(q){s.rect(X+w-30+q[1],Y+3,8,7,q[0],flat(3),{on:1});s.rect(X+w-30+q[1],Y+9,8,1,q[0],flat(0),{on:1})});FX(s,X+w-28,Y+7.6,4,1.2,K);FX(s,X+w-19,Y+4.6,4,3.4,K);FX(s,X+w-18,Y+5.8,2,1.4,"#d8dcf0");LN(s,X+w-10.2,Y+4.4,X+w-6.4,Y+8.2,.6,"#ffffff");LN(s,X+w-6.4,Y+4.4,X+w-10.2,Y+8.2,.6,"#ffffff");
  s.rect(X+4,Y+13,w-8,h-18,al?"#ff5a6a":"co",sph(X+24,Y+28,58,44,.12),{on:1});s.rect(X+4,Y+13,w-8,1,"#5a6496",flat(1),{on:1,nol:1});s.rect(X+4,Y+13,1,h-18,"#5a6496",flat(1),{on:1,nol:1});
  /* renglones de error al fondo */
  for(i=0;i<4;i++)s.rect(X+8,Y+17+i*3,[10,7,12,6][i],1,al?"#c8203a":"#b8c0e4",flat(2),{on:1});for(i=0;i<3;i++)s.rect(X+w-18+i,Y+17+i*3,9-i,1,al?"#c8203a":"#b8c0e4",flat(2),{on:1});
  /* triángulo de alerta como entrecejo */
  var ax=X+35,ay=Y+16;PL(s,[ax,ay,ax+9,ay+14,ax-9,ay+14],"am",.2);FX(s,ax-1,ay+5,2,5,K);FX(s,ax-1,ay+11,2,1.6,K);
  /* ojos enormes con párpado de ventana */
  [[-16,1],[16,-1]].forEach(function(q){var ex=X+35+q[0],ey=Y+31;s.ell(ex,ey,10,p.eye==="c"?1.6:p.eye==="t"?6:10,K,flat(0),{nol:1});if(p.eye==="c")return;s.ell(ex,ey,8.6,p.eye==="t"?4.6:8.6,"bl",sph(ex-1,ey-1,9,9,.15),{nol:1});if(p.eye==="x"){LN(s,ex-5,ey-5,ex+5,ey+5,1.2,"#ff3550");LN(s,ex+5,ey-5,ex-5,ey+5,1.2,"#ff3550");return}
   var lx=ex+2+(p.lk||0)*1.5+(tl?p.sh:p.c*1.2),ly=ey+(p.eye==="t"?2:.5);s.ell(lx,ly,4.6,p.eye==="t"?2.6:5,"ro",flat(3),{nol:1});s.ell(lx,ly,2.4,p.eye==="t"?1.6:2.8,K,flat(0),{nol:1});FX(s,lx-3,ly-3,2,2,"#ffffff");
   if(p.eye==="m")s.poly([ex-11,ey-11,ex+11,ey-11,ex+11,q[1]>0?ey-2:ey-8,ex-11,q[1]>0?ey-8:ey-2],al?"#c8203a":"#3a4a9a",flat(2),{nol:1})});
  /* boca: teclas como dientes, barra de carga como lengua */
  var mh=hit?14:tl?10:td?6:8,my=Y+(hit?43:45);s.rect(X+14,my,42,mh,K,flat(0),{on:1});for(i=0;i<7;i++){s.rect(X+15+i*5.8,my,4.6,i%2?4:3,"bl",flat(4),{on:1,nol:1});if(hit||tl)s.rect(X+15+i*5.8,my+mh-3,4.6,3,"bl",flat(3),{on:1,nol:1})}if(!hit&&!tl){s.rect(X+18,my+mh-3,34,2,"#3a3458",flat(1),{on:1});s.rect(X+18,my+mh-3,6+p.f*5,2,"#3dff7a",flat(3),{on:1})}
  if(p.rage){LN(s,X+w-6,Y+13,X+w-16,Y+24,.6,K,{on:1});LN(s,X+w-16,Y+24,X+w-9,Y+30,.6,K,{on:1})}
  /* pedazos de imagen que gotean */
  for(i=0;i<9;i++){var gy=(p.f*2+i*5)%14;s.rect(X+4+i*7.4,Y+h+gy*.7-(i%3),3+i%2,3,["az","ma","ro","vi"][i%4],flat(gy>8?1:2))}
  if(hit)mano(s,108+x-p.f*2,50+y,1.45,1);
  if(ko)for(i=0;i<5;i++)s.rect(X-3+((i*17)%9),Y+12+i*11,w+4,3,["az","ro","vi","co","am"][i],flat(2),{on:1})}};
/* --- Alebrije --- */
M.alebrije={w:128,h:104,ox:4,oy:4,face:[86,36],rim:"#2cf5ff",rim2:"#ffd23c",pal:{mg:"#ec2f9c",ci:"#1fc4e0",am:"#ffc42e",na:"#ff7a24",vd:"#3ddc7a",mo:"#7a3ae0",cr:"#fff2dc"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*5:hit?4:0,fl=td||ko?-.55:tl?.45:hit?-.2:p.s*.28;
  function alaM(bx,by,d,b){ /* ala de mariposa: dos lóbulos con celdas */
   var R=rot(bx,by,fl*d*.8);[[pts(R,[0,0,-6,-20,-16*d-8,-42,-30*d-6,-44,-34*d-4,-32,-24*d,-12]),"ci"],[pts(R,[0,2,-22*d,-10,-38*d,-12,-40*d,2,-26*d,12,-8*d,10]),"mo"]].forEach(function(q,k){PL(s,q[0],q[1],b)});
   [[-18,-31,5,"am"],[-25,-34,3,"mg"],[-14,-18,4,"na"],[-27,-3,4.4,"vd"],[-16,1,3,"am"]].forEach(function(z){var c=R(z[0]*d-(d>0?0:4),z[1]);s.ell(c[0],c[1],z[2],z[2],z[3],flat(3),{on:1,nol:1});s.ell(c[0],c[1],z[2]*.45,z[2]*.45,"cr",flat(4),{on:1,nol:1})});
   [[-8,-20,-24,-40],[-6,-10,-31,-22],[-8,0,-36,-6],[-8,5,-30,7]].forEach(function(z){var a=R(z[0]*d,z[1]),c=R(z[2]*d-(z[3]<-20?5:0),z[3]);LN(s,a[0],a[1],c[0],c[1],.45,"#fff2dc",{on:1})})}
  alaM(62+x,46+y,-.72,-.25);
  /* cola en espiral a rayas */
  var pt=[],n=11;for(i=0;i<n;i++){var u=i/(n-1),a=2.7+u*5.2+p.s*.12,rr=15*(1-u*.72);pt.push(20+x*.5+cos(a)*rr+4*(1-u),58+y+sin(a)*rr,5.4*(1-u*.62))}T(s,36+x,66+y,pt[0],pt[1],6.4,5.4,"mg",.05);for(i=0;i<n-1;i++)T(s,pt[i*3],pt[i*3+1],pt[i*3+3],pt[i*3+4],pt[i*3+2],pt[i*3+5],["am","mg","ci","na"][i%4],.15);
  /* patas */
  function pata(px,d,b,m){T(s,px+x,66+y,px+d,80,6.4,5,"mg",b);T(s,px+d,79,px+d,89,5,4.6,m,b);T(s,px+d-1,93,px+d+6,93,4.4,3.6,"am",b);for(var j=0;j<3;j++)s.dot(px+d+4+j*2,95,K);s.dots([px+d-2,80,px+d,80,px+d+2,80],"cr",4,1);s.dots([px+d-2,85,px+d+1,85],"mg",3,1)}
  pata(46,-l,-.3,"mo");pata(74,l+(tl?3:0),-.3,"mo");
  /* cuerpo con grecas */
  E(s,50+x,62+y,21,15.5,"mg",.08);E(s,68+x,58+y,16,16,"mg",.12);s.ell(64+x,71+y,18,6,"am",flat(2),{on:1,nol:1});
  for(i=0;i<7;i++){var gx=36+i*6+x,gy=52+y+ab(i-3)*1.3;s.poly([gx-3,gy+5,gx,gy,gx+3,gy+5],["ci","am","vd"][i%3],flat(3),{on:1,nol:1});s.dot(gx,gy+7,"cr",4,1)}for(i=0;i<6;i++){s.ell(38+i*6+x,64+y+(i%2)*2,1.7,1.7,["am","ci","vd"][i%3],flat(3),{on:1,nol:1});s.dot(41+i*6+x,67+y,"cr",4,1)}
  pata(38,l,.08,"ci");pata(66,-l+(tl?p.k*4:0),.08,"ci");
  alaM(50+x,48+y,1,.12);
  /* cuello y cabeza de coyote-dragón */
  var hx=88+x*1.3,hy=36+y+(tl?4:td?14:hit?3:0);T(s,70+x,52+y,hx-4,hy+3,11,9,"mg",.1);for(i=0;i<4;i++){u=i/3;s.poly([64+x+(hx-74-x)*u,46+y+(hy-52-y)*u,58+x+(hx-74-x)*u-p.s,37+y+(hy-52-y)*u,70+x+(hx-74-x)*u,42+y+(hy-52-y)*u],["am","ci","vd","na"][i],flat(3))}
  /* astas */
  [[hx-3,-1,.05],[hx+6,1,-.15]].forEach(function(q){var X=q[0],d=q[1];TB(s,[X,hy-8,3,X+d*4-3,hy-18,2.4,X+d*9-3,hy-30+(ko?6:0),1],"am",.15+q[2]);T(s,X+d*4-3,hy-18,X+d*13-2,hy-20,2,.9,"am",.2);T(s,X+d*6-3,hy-24,X+d*1-7,hy-29,1.8,.8,"am",.2);s.dots([X+d*2-2,hy-12,X+d*4-3,hy-17],"mg",3,1)});
  /* orejas, cara, hocico */
  PL(s,[hx-11,hy-3,hx-17,hy-17+(td?8:0),hx-4,hy-10],"na",.15);PL(s,[hx-11,hy-5,hx-14.5,hy-13+(td?7:0),hx-6,hy-9],"mo",.1);
  E(s,hx,hy,12.6,12,"na",.12);if(hit||ko){T(s,hx+3,hy+11,hx+15,hy+13,4,2.6,"na",-.1);s.poly([hx+2,hy+6,hx+21,hy+5,hx+16,hy+12,hx+4,hy+12],"#4a0f2a",flat(1),{nol:1})}T(s,hx+5,hy+3,hx+18,hy+5,7.4,4.6,"na",.15);
  for(i=0;i<4;i++)s.poly([hx+7+i*4,hy+8,hx+10+i*4,hy+8,hx+8.5+i*4,hy+(hit?13:11.4)],"cr",flat(4),{nol:1});s.ell(hx+21.6,hy+2,2.8,2.6,"mo",flat(2));s.dot(hx+21,hy+1,"cr",4,1);
  s.ell(hx-5,hy+6,3,2.6,"vd",flat(3),{on:1,nol:1});s.dots([hx-5,hy+6],"cr",4,1);s.dots([hx+8,hy-1,hx+11,hy,hx+14,hy+1,hx+9,hy+4,hx+13,hy+5],"ci",3,1);s.dots([hx-2,hy-9,hx+1,hy-10,hx+4,hy-9],"cr",4,1);
  s.ell(hx+3,hy-1.5,5,5,"mo",flat(1),{nol:1});OJ(s,hx+3,hy-1.5,3.8,p.rage?"#ff3d4d":"#c8ff4a",p,1);
  /* lengua de papel picado */
  if(!td)TB(s,[hx+17,hy+10,1.6,hx+22,hy+13+p.s,1.4,hx+27,hy+11-p.s*2,.8],"#ff3d6d",.3);
  if(hit||tl)for(i=0;i<8;i++){a=i/8*TAU+p.f;s.dot(hx+24+cos(a)*(6+p.f*2),hy+8+sin(a)*(6+p.f*2),["am","ci","mg","vd"][i%4],4,1)}}};
/* --- El Rudo --- */
function silla(s,x,y,a,k){var R=rot(x,y,a),z=1.32,L=function(a1,b1,c1,d1,r,m,b){var u=R(a1*z,b1*z),v=R(c1*z,d1*z);T(s,u[0],u[1],v[0],v[1],r,r,m,b)},Q=function(l){return pts(R,l.map(function(v){return v*z}))};L(-9,-18,8,17,2,"la",-.25);L(9,-18,-8,17,2,"la",.15);L(-9,-19,9,-19,2.2,"la",.3);PL(s,Q([-9,-18,9,-18,8,-8,-8,-8]),"la",.2);PL(s,Q([-10,-2,10,-2,11,5,-11,5]),"ro",.1);L(-11,5,11,5,1.4,"la",.2);L(-9,17,-5,17,2.2,"go",0);L(9,17,5,17,2.2,"go",0);var u=R(-5*z,-15*z),v=R(4*z,-13*z);LN(s,u[0],u[1],v[0],v[1],.7,"#f4f8ff",{on:1});if(k)for(var i=0;i<4;i++){var q=R((-12+((i*7+k*5)%24))*z,(-22+((i*11+k*7)%40))*z),w=R((-14+((i*9+k*3)%28))*z,(-18+((i*13+k*11)%36))*z),mx=(q[0]+w[0])/2+3,my=(q[1]+w[1])/2-4;LN(s,q[0],q[1],mx,my,.6,"#fff36b");LN(s,mx,my,w[0],w[1],.6,"#c8fbff")}}
M.rudo={w:134,h:114,ox:6,oy:16,face:[46,24],rim:"#ff3d4d",rim2:"#ffd23c",pal:{pi:"#c47a48",ne:"#2e2646",ro:"#e02440",am:"#ffc83c",la:"#a4b2d4",go:"#3a3458",hu:"#fff0dc"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*5:hit?4:0,c=46+x,el=tl||hit?p.f+1:p.f===3?1:0;
  /* tiras de la máscara */
  for(i=0;i<2;i++)TB(s,[c-9,24+y,2,c-18-x*.5,28+y+i*5+p.s*2,1.8,c-26-x,26+y+i*8-p.s*3,1.1],"ro",.1);
  /* piernas con botas */
  T(s,37,70+y,34-l,82,8.6,6.6,"pi",.05);T(s,55,70+y,58+l,82,8.6,6.6,"pi",-.1);RC(s,27-l,79,14,14,"ne",.1);RC(s,51+l,79,14,14,"ne",0);T(s,31-l,93.4,40-l,93.4,4,3.4,"ne",.2);T(s,55+l,93.4,65+l,93.4,4,3.4,"ne",.1);for(i=0;i<3;i++){FX(s,32-l,81+i*4,5,1,"#ff4a60");FX(s,56+l,81+i*4,5,1,"#ff4a60")}
  /* silla detrás de la cabeza al levantarla */
  if(tl)silla(s,c+2,-1+y,1.57+p.sh*.04,el);
  /* brazo de atrás */
  if(tl){T(s,30+x,44+y,24+x,28+y,9,7,"pi",0);T(s,24+x,28+y,34+x,8+y,7,5.4,"pi",0);E(s,34+x,5+y,5.6,5.4,"pi",.1)}else{var by=td?70:60;T(s,28+x,44+y,18+x,56+y,9.4,7.6,"pi",0);T(s,18+x,56+y,hit?16+x:25+x,by+8+y+p.s,7.4,6,"pi",0);E(s,hit?15+x:26+x,by+10+y+p.s,6.2,6,"pi",.15);RC(s,(hit?10:20)+x,by+2+y+p.s,11,4,"ne",.1)}
  /* torso en V, calzón y cinturón */
  PL(s,[c-15,66+y,c+15,66+y,c+13,80+y,c+4,80+y,c,74+y,c-4,80+y,c-13,80+y],"ne",.1);s.poly([c-13,42+y,c+15,42+y,c+14,68+y,c-14,68+y],"pi",cyl(c,17,40+y,70+y));E(s,c-8,47+y,14.5,11.5,"pi",.12);E(s,c+10,47+y,13.6,11.5,"pi",.02);
  LN(s,c+1,41+y,c+1,64+y,.5,"#7a3c28",{on:1});LN(s,c-11,56+y,c-1,57+y,.5,"#7a3c28",{on:1});LN(s,c+3,57+y,c+12,56+y,.5,"#7a3c28",{on:1});for(i=0;i<2;i++)LN(s,c-6,60+i*4+y,c+8,60+i*4+y,.4,"#8a4a30",{on:1});LN(s,c+6,43+y,c+13,51+y,.6,"#ffc8a0",{on:1});LN(s,c+8,49+y,c+12,45+y,.5,"#ffc8a0",{on:1});
  RC(s,c-15,65+y,31,5.4,"am",.1);E(s,c,67.6+y,6,5,"am",.3);s.ell(c,67.6+y,3,2.6,"ro",flat(3),{nol:1});
  /* cabeza: máscara negra con llamas y cuernos */
  var hx=c+(hit?5:tl?-1:td?3:1),hy=26+y+(td?6:hit?2:0);T(s,c,40+y,hx,hy+6,9,8,"ne",0);
  TB(s,[hx-8,hy-8,3.8,hx-15,hy-14,3,hx-13,hy-23,.9],"hu",.2);TB(s,[hx+9,hy-8,3.8,hx+16,hy-14,3,hx+15,hy-23,.9],"hu",.05);
  E(s,hx,hy,13,14,"ne",.14);s.poly([hx-10,hy-8,hx-5,hy-13,hx,hy-7,hx+5,hy-13,hx+11,hy-8,hx+8,hy-4,hx+1,hy-2,hx-7,hy-4],"ro",flat(3),{on:1,nol:1});s.poly([hx-3,hy-12.5,hx+1,hy-6,hx+4,hy-12.5],"am",flat(3),{on:1,nol:1});
  [[-5.4,1],[6.4,-1]].forEach(function(q){s.poly([hx+q[0]-6*q[1],hy-3,hx+q[0]+5*q[1],hy+1,hx+q[0]+3*q[1],hy+5,hx+q[0]-5*q[1],hy+4],"hu",flat(3),{nol:1});s.ell(hx+q[0],hy+1.4,3.8,3.4,K,flat(0),{nol:1});OJ(s,hx+q[0],hy+1.4,2.8,p.rage?"#fff36b":"#ff4a50",p,q[1])});
  s.ell(hx+1,hy+9,5.6,hit||ko?4.4:2.8,"ro",flat(3),{nol:1});s.ell(hx+1,hy+9,4,hit||ko?3:1.4,"#3a0f24",flat(1),{nol:1});FX(s,hx-2,hy+(hit?6:8),6,1.4,"#fff0dc");
  /* brazo con la silla al frente */
  if(tl){T(s,62+x,44+y,68+x,28+y,9,7,"pi",.1);T(s,68+x,28+y,58+x,8+y,7,5.4,"pi",.1);E(s,58+x,5+y,5.6,5.4,"pi",.2)}
  else{var sx=hit?97-p.f*2:td?84:83,sy=hit?54+p.f*3:td?70:44,sa=hit?1.2+p.f*.12:td?.12:.32+p.s*.03;silla(s,sx,sy+(td?2:y),sa,el);T(s,64+x,44+y,72+x,54+y,9.4,7.6,"pi",.1);T(s,72+x,54+y,sx-6,sy+4+(td?-10:y),7.4,6,"pi",.12);RC(s,sx-14,sy+(td?-9:1)+y,8,9,"ne",.2);E(s,sx-4,sy+4+(td?-10:y),6,5.6,"pi",.2)}}};
/* --- Montacargas Loco --- */
M.montacargas={w:134,h:102,ox:2,oy:6,face:[48,54],rim:"#ffd23c",rim2:"#ff3d4d",pal:{am:"#ffb820",ne:"#2c2444",la:"#8c9abc",ro:"#ff3d4d",mg:"#ff4fb0",ma:"#b8783c",bl:"#fff2dc"},
 draw:function(s,p){var x=p.x,y=(st0(p)==="run"?-(p.f%2):p.y*.6),st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,ti=tl?-.07*p.k:hit?.05:0,R=rot(46+x,80,ti),q,fk=(tl?26:hit?70:td?82:58+p.s*4)+y;
  function J(l){var o=[];for(var i=0;i<l.length;i+=2)o.push(l[i]-46,l[i+1]-80);return pts(R,o)}
  /* humo del escape */
  for(i=0;i<3;i++){var u=((p.f/6+i/3)%1);s.ell(6+x-u*4,26-u*16+(td?6:0),2.4+u*3,2+u*2.4,"#a098b8",flat(u<.5?2:3),{nol:1})}var e1=J([10,48+y,10,30+y]);T(s,e1[0],e1[1],e1[2],e1[3],2.6,2.6,"la",0);
  /* poste y techo de jaula */
  [[26,16,22,46],[62,16,66,48]].forEach(function(z){q=J([z[0],z[1]+y,z[2],z[3]+y]);T(s,q[0],q[1],q[2],q[3],2.4,2.4,"ne",.3)});
  /* chofer: bicho rosa con casco */
  var cx=46+x+(hit?4:tl?-3:0),cy=38+y+(td?4:0)-(tl?1:0);E(s,cx,cy+9,9,8,"mg",0);E(s,cx,cy,9,8.4,"mg",.15);s.ell(cx,cy-2,10,8,"ro",sph(cx-1,cy-4,10,8,.2),{clip:function(X,Y){return Y<cy-2}});s.rect(cx-10,cy-3,22,2,"ro",flat(1));s.ell(cx-2,cy+2,2.4,2.6,"#fff6ff",flat(4),{nol:1});s.ell(cx+5,cy+2,2.4,2.6,"#fff6ff",flat(4),{nol:1});if(ko||td)FX(s,cx-4,cy+2,11,1,K);else{FX(s,cx-1.6,cy+1.6,1.6,2,K);FX(s,cx+5,cy+1.6,1.6,2,K)}T(s,cx+4,cy+9,62+x,46+y,2.4,2,"mg",.1);LN(s,60+x,50+y,65+x,42+y,1,"#5a5480");
  PL(s,J([20,10+y,68,10+y,72,16+y,18,16+y]),"am",.15);for(i=0;i<5;i++){q=J([24+i*10,11+y]);s.rect(q[0],q[1],5,4,"ne",flat(1),{on:1})}q=J([44,10+y]);faro(s,q[0],q[1],td||ko?0:p.f%2===0,"#ff8a1f");
  /* chasis y contrapeso */
  PL(s,J([5,54+y,14,46+y,34,44+y,38,50+y,70,50+y,78,56+y,80,80+y,8,80+y,3,68+y]),"am",.1);q=J([4,66+y,80,66+y]);s.poly(J([4,72+y,80,72+y,80,80+y,8,80+y]),"ne",flat(1),{on:1});for(i=0;i<8;i++){var z0=6+i*10;s.poly(J([z0,80+y,z0+5,72+y,z0+10,72+y,z0+5,80+y]),"am",flat(2),{on:1,nol:1})}
  /* cara: faros como ojos y parrilla con dientes */
  [[34,1],[58,-1]].forEach(function(z){q=J([z[0],59+y]);s.ell(q[0],q[1],8,7.4,"la",sph(q[0]-1,q[1]-1,8,8,.1));s.ell(q[0],q[1],6.4,6,K,flat(0),{nol:1});OJ(s,q[0]+1,q[1],4.8,p.rage?"#ff3d4d":"#fff6a8",p,z[1])});
  var mh=hit?11:tl?8:td?4:6;q=J([46,67+y]);s.rect(q[0]-15,q[1],31,mh,K,flat(0),{on:1});for(i=0;i<6;i++){s.poly([q[0]-15+i*5.2,q[1],q[0]-10+i*5.2,q[1],q[0]-12.4+i*5.2,q[1]+4],"bl",flat(4),{nol:1});if(hit||tl)s.poly([q[0]-15+i*5.2,q[1]+mh,q[0]-10+i*5.2,q[1]+mh,q[0]-12.4+i*5.2,q[1]+mh-4],"bl",flat(3),{nol:1})}
  /* mástil, cadena y uñas */
  q=J([84,86+y,84,14+y,90,86+y,90,14+y]);T(s,q[0],q[1],q[2],q[3],2.4,2.4,"la",-.1);T(s,q[4],q[5],q[6],q[7],2.6,2.6,"la",.2);for(i=0;i<9;i++){z0=J([87,20+i*7+((p.f)%2)*3+y]);s.dot(z0[0],z0[1],"ne",1);s.dot(z0[0],z0[1]+1,"ne",3)}for(i=0;i<3;i++){z0=J([83,18+i*30+y,91,18+i*30+y]);T(s,z0[0],z0[1],z0[2],z0[3],1.8,1.8,"la",.1)}
  q=J([82,fk-10,94,fk+2]);RC(s,q[0],q[1],12,14,"ro",.1);z0=J([94,fk+2,120+(hit?4:0),fk+2]);T(s,z0[0],z0[1]-10,z0[0],z0[1],2.6,2.8,"la",.2);T(s,z0[0],z0[1],z0[2],z0[3],3,1.6,"la",.25);T(s,z0[0]+1,z0[1]+4,z0[2]-4,z0[3]+4,2.2,1.4,"la",-.2);
  /* caja de tortillas en las uñas */
  if(!hit&&!ko){var kx=z0[0]+13,ky=z0[1]-3;RC(s,kx-9,ky-17,20,16,"ma",.1);s.rect(kx-9,ky-10,20,2,"ma",flat(0),{on:1});s.rect(kx-2,ky-17,5,16,"ma",flat(3),{on:1});s.dots([kx-7,ky-15,kx+8,ky-15,kx-7,ky-4,kx+8,ky-4],"ne",1,1)}
  if(hit)for(i=0;i<4;i++)LN(s,2-i,36+i*11,14-i*2+p.f*3,36+i*11,.6,"#fff6c8",{under:1});
  /* ruedas */
  [[22,9.4],[66,11]].forEach(function(z){var wx=z[0]+x*.5,wy=95-z[1];E(s,wx,wy,z[1],z[1],"ne",.12);E(s,wx,wy,z[1]*.56,z[1]*.56,"am",.1);for(i=0;i<4;i++){var a=i*TAU/4+(st==="run"||hit?p.f*.26:0);s.ell(wx+cos(a)*z[1]*.36,wy+sin(a)*z[1]*.36,1.2,1.2,"ne",flat(1),{on:1,nol:1})}for(i=0;i<8;i++){a=i*TAU/8+(st==="run"||hit?p.f*.13:0);s.dot(wx+cos(a)*(z[1]-1.4),wy+sin(a)*(z[1]-1.4),"ne",4,1)}});
  if(st==="run"||hit)for(i=0;i<3;i++)s.ell(8-i*4,94-((i+p.f)%3)*2,2.6-i*.5,2,"#8a7a9a",flat(3),{nol:1,under:1})}};
function st0(p){return p.st}
/* flor de cempasúchil o de colores */
function flor(s,x,y,r,m,c){for(var i=0;i<6;i++){var a=i*TAU/6;s.ell(x+cos(a)*r*.62,y+sin(a)*r*.62,r*.52,r*.52,m,flat(i>3||i===0?3:i===1||i===2?1:2),{nol:0})}s.ell(x,y,r*.42,r*.42,c||"#fff36b",flat(4),{nol:1})}
/* --- Trajinera Pirata --- */
M.trajinera={w:142,h:108,ox:4,oy:6,face:[58,40],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{ro:"#f0355c",am:"#ffc42e",vd:"#22b06a",az:"#2b6cf0",ma:"#8a4a2c",ne:"#2a2040",ba:"#d4703c",cr:"#fff4e0",na:"#ff8a24",mg:"#ff52b0",ag:"#3ac8f0",la:"#8090b4",in:"#7a62c8",cb:"#3a2c5c"},
 draw:function(s,p){var st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,x=p.x,ti=ko?.1:hit?-.07:tl?.05*p.k:p.s*.022,y=(td?5:0)+(st==="idle"?p.y:p.y*.6),R=rot(60+x,70+y,ti),q;
  function J(l){var o=[];for(var i=0;i<l.length;i+=2)o.push(l[i]-60,l[i+1]-70);return pts(R,o)}function P1(a,b){return J([a,b])}
  /* espuma de atrás y remo */
  s.ell(60,94,54,6,"ag",flat(1),{nol:1});
  var rm2=st==="run"?p.s*8:p.s*3;q=J([18,46,4+rm2,88]);T(s,q[0],q[1],q[2],q[3],1.8,1.8,"ma",.2);E(s,q[2]-1,q[3],3.6,6,"ma",.1);
  /* bandera con calavera */
  q=J([24,56,20,6]);T(s,q[0],q[1],q[2],q[3],1.6,1.4,"ma",.1);var f=[];for(i=0;i<=6;i++)f.push(q[2]-i*3,q[3]+sin(p.a-i*.7)*1.6*(i/4)+i*.3);for(i=6;i>=0;i--)f.push(q[2]-i*3+(i===6?3:0),q[3]+13+sin(p.a-i*.7)*1.6*(i/4)-(i===5?3:0));s.poly(f,"ne",function(X){return X>q[2]-7?2:X>q[2]-13?3:2});s.ell(q[2]-8.5,q[3]+6+sin(p.a-2)*.8,3.4,3,"cr",flat(4),{nol:1});s.dots([q[2]-10,q[3]+6+sin(p.a-2)*.8,q[2]-7,q[3]+6+sin(p.a-2)*.8],K);FX(s,q[2]-10,q[3]+9+sin(p.a-2)*.8,3,1,"#fff4e0");
  /* postes traseros y sombra interior */
  s.poly(J([30,26,86,26,88,62,28,62]),"in",function(X,Y){return Y<34+y?0:Y<48+y?1:2});[[32,62,34,26],[84,62,82,26]].forEach(function(z){var a=J(z);T(s,a[0],a[1],a[2],a[3],2.2,2.2,"am",-.1)});
  /* capitán jarrito pirata */
  var c=P1(57,46),cx=c[0]+(hit?3:tl?-2:0),cy=c[1]+(td?5:tl?2:0);T(s,cx+10,cy+4,cx+(hit?24:20),cy+(hit?2:tl?-8:8),3,2.6,"ba",.1);T(s,cx-10,cy+4,cx-17,cy+(tl?-6:10)+p.s,3,2.6,"ba",0);E(s,cx,cy+6,14,13,"ba",.12);RC(s,cx-8,cy-10,17,6,"ba",.2);s.rect(cx-13,cy+11,27,2,"am",flat(3),{on:1});for(i=0;i<5;i++)s.poly([cx-12+i*5.4,cy+17,cx-9.4+i*5.4,cy+13.4,cx-6.8+i*5.4,cy+17],["am","ag","mg"][i%3],flat(3),{on:1,nol:1});
  s.ell(cx+6,cy+1,4.4,4.6,K,flat(0),{nol:1});OJ(s,cx+6,cy+1,3.4,p.rage?"#ff3d4d":"#fff36b",p,-1);s.ell(cx-4,cy+1,4.4,4.2,"ne",flat(1),{nol:1});LN(s,cx-12,cy-4,cx+12,cy-3,.7,K,{on:1});if(hit||ko){s.ell(cx+2,cy+9,5.6,3.4,K,flat(0),{nol:1});FX(s,cx-2,cy+6.4,3,1.6,"#fff4e0");FX(s,cx+3,cy+6.4,2,1.6,"#ffc42e")}else{s.poly([cx-4,cy+7,cx+8,cy+6.4,cx+5,cy+10,cx-2,cy+10],K,flat(0),{nol:1});FX(s,cx-1,cy+7,2,1.4,"#fff4e0");FX(s,cx+3,cy+7,2,1.4,"#ffc42e")}
  var hy=cy-9-(ko?8:0);s.poly([cx-17,hy+1,cx-13,hy-6,cx-6,hy-6,cx+1,hy-13,cx+8,hy-6,cx+15,hy-6,cx+18,hy+1,cx+9,hy+1,cx-8,hy+1],"cb",sph(cx-2,hy-8,18,11,.2));LN(s,cx-8,hy-.4,cx+9,hy-.4,1,"#f0355c",{on:1});LN(s,cx-15,hy-1,cx-7,hy-3,.5,"#ffc42e",{on:1});LN(s,cx+16,hy-1,cx+9,hy-3,.5,"#ffc42e",{on:1});s.ell(cx+1,hy-6,3,2.6,"cr",flat(4),{nol:1});s.dots([cx,hy-6,cx+2,hy-6],K);
  /* casco con franjas y proa levantada */
  s.poly(J([5,58,14,62,98,62,112,54,124,42,122,58,112,78,98,90,22,90,10,78]),"ro",sph(56,64,70,30,.1));s.poly(J([7,68,118,66,113,76,10,77]),"am",flat(2),{on:1});s.poly(J([10,77,113,76,104,84,15,84]),"vd",flat(1),{on:1});s.poly(J([15,84,104,84,98,90,22,90]),"az",flat(1),{on:1});s.poly(J([7,68,60,67,60,68.4,8,69.4]),"cr",flat(4),{on:1,nol:1});
  q=J([4,59,98,61]);T(s,q[0],q[1],q[2],q[3],2.6,2.6,"cr",.1);var q2=J([98,61,113,53,124,40]);TB(s,[q2[0],q2[1],2.6,q2[2],q2[3],2.6,q2[4],q2[5],2.2],"cr",.1);q=P1(125,38);flor(s,q[0],q[1],6,"na");
  for(i=0;i<5;i++){q=P1(18+i*13,72.6);flor(s,q[0],q[1],3.8,["mg","cr","ro","cr","mg"][i],"#ff8a24")}
  /* cara de la proa */
  q=P1(98,66);s.ell(q[0],q[1],6,5.4,K,flat(0),{nol:1});OJ(s,q[0],q[1],4.4,p.rage?"#ff3d4d":"#2cf5ff",p,1);q=J([84,78,114,72,107,81,90,84]);s.poly(q,K,flat(0),{nol:1});for(i=0;i<5;i++){var t=J([85+i*5.6,78-i*1.1,90+i*5.6,77-i*1.1,88+i*5.6,81.6-i*1.1]);s.poly(t,"cr",flat(4),{nol:1})}
  /* cañón */
  var ka=hit?-.1:tl?-.5:td?.25:-.22,rk=hit&&p.f===0?-5:0;q=P1(84+rk,54);T(s,q[0],q[1],q[0]+cos(ka)*22,q[1]+sin(ka)*22,6.4,5.4,"ne",.3);T(s,q[0]+cos(ka)*20,q[1]+sin(ka)*20,q[0]+cos(ka)*24,q[1]+sin(ka)*24,6.6,6.6,"ne",.35);s.ell(q[0]+cos(ka)*27,q[1]+sin(ka)*27,3,4.4,tl?"#ff8a1f":K,flat(tl?4:0),{nol:1});s.ell(q[0]-2,q[1]+4,5.6,5.6,"ma",sph(q[0]-3,q[1]+3,6,6,.2));s.ell(q[0]-2,q[1]+4,2,2,"am",flat(3),{nol:1});if(tl)for(i=0;i<4;i++)s.dot(q[0]-6-(i%2)*2,q[1]-8-i*2,["#fff36b","#ff8a1f"][i%2],4,1);
  if(hit){var mx=q[0]+cos(ka)*33,my=q[1]+sin(ka)*33;if(p.f===0){E(s,mx,my,8,7,"na",.4);s.ell(mx-1,my,4.4,4,"#fff36b",flat(4),{nol:1})}else for(i=0;i<4;i++)s.ell(mx+i*3-2,my-4+((i*5)%9)-p.f*2,4.4-p.f,3.6-p.f*.6,"#c8c0dc",flat(3-i%2),{nol:1})}
  /* techo curvo con portada de flores */
  q=J([24,28,30,18,58,12,86,18,92,28,58,22]);PL(s,[q[0],q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8],q[9],q[10],q[11]],"mg",.15);[[27,62,27,27],[89,62,89,27]].forEach(function(z){var a=J(z);T(s,a[0],a[1],a[2],a[3],2.4,2.4,"am",.2)});
  for(i=0;i<9;i++){var u=(i-4)/4;q=P1(58+u*33,17+u*u*10);if(i===4)continue;flor(s,q[0],q[1]+(i%2),4.6,["na","mg","am","ro"][i%4],i%2?"#fff4e0":"#fff36b")}
  q=P1(58,11);flor(s,q[0],q[1],9.4,"na");s.ell(q[0],q[1]-.6,5,4.6,"cr",flat(4),{nol:1});FX(s,q[0]-2.4,q[1]+3,5,2,"#fff4e0");s.ell(q[0]-2,q[1]-.6,1.3,1.5,K,flat(0),{nol:1});s.ell(q[0]+2,q[1]-.6,1.3,1.5,K,flat(0),{nol:1});
  for(i=0;i<8;i++){q=P1(31+i*7.6,26-Math.pow((i-3.5)/3.5,2)*-2);s.poly([q[0]-3.4,q[1],q[0]+3.4,q[1],q[0]+(sin(p.a+i)*1.2),q[1]+6.4],["ag","am","vd","ro"][i%4],flat(i%2?2:3))}
  /* agua al frente */
  for(i=0;i<9;i++){var wx=6+i*13.4+((p.f*2)%6),wy=93+sin(i*1.7+p.a)*1.4;s.ell(wx,wy,8,3,"ag",flat(i%2?2:3),{nol:1});FX(s,wx-3,wy-2,5,1,"#e8fbff",{on:1})}}};
/* --- La Mascota --- */
M.mascota={w:134,h:104,ox:10,oy:4,face:[52,42],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{mo:"#8446e0",cr:"#fff2e0",am:"#ffc42e",ci:"#25d4ee",ro:"#ff3d6d",ne:"#2a2040",bl:"#f6f4ff",ma:"#ff8a24"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*5:hit?3:0,j=st==="run"?-ab(p.s)*2:0,c=52+x,cy=48+y+j,sq=tl?2.5*p.k:td?2:0;
  /* cola */
  TB(s,[c-22,66+y,6,c-33,68+y-p.s*2,5,c-39,60+y-p.s*4,3.4],"mo",0);E(s,c-40,57+y-p.s*4.4,4.6,4.6,"ro",.2);
  /* tenis */
  [[38-l,0],[66+l,-.1]].forEach(function(q){T(s,q[0],80+y*.5,q[0],88,6.6,6.4,"mo",q[1]);T(s,q[0]-3,93,q[0]+7,93.4,5.4,4.6,"ro",.15+q[1]);s.rect(q[0]-8,96,21,2,"bl",flat(3),{on:1});FX(s,q[0]+1,90,4,1,"#ffffff");FX(s,q[0]+2,92,4,1,"#ffffff")});
  /* mano gigante de porra (atrás al reposo, enorme al golpear) */
  var gx=(hit?92-p.f*2:tl?13:td?14:16)+x,gy=(hit?48:tl?26:td?70:32)+y+(st==="idle"||st==="run"?p.s*3:0),ga=hit?1.45:tl?-.35:td?-2.4:-.22+p.s*.12;
  function mano2(){var R=rot(gx,gy,ga),L=function(a,b,c1,d,r1,r2,bb){var u=R(a,b),v=R(c1,d);T(s,u[0],u[1],v[0],v[1],r1,r2,"ci",bb)};L(0,11,0,2,8,10,.1);L(-5,0,-5.4,-19,5.2,4.6,.2);[[1.6,-7],[6.4,-6],[10.4,-3.4]].forEach(function(z,k){var e=R(z[0],z[1]);E(s,e[0],e[1],3.9-k*.3,4.4-k*.4,"ci",.15)});L(-1,3,9,1,3.6,3.2,.22);var a1=R(-7,9),a2=R(7,9);LN(s,a1[0],a1[1],a2[0],a2[1],1,"#ff3d6d",{on:1});var e=R(-5.4,-19),q=R(-5,-13);LN(s,q[0]-1.4,q[1],e[0]-1.4,e[1]+1,.7,"#e8fdff",{on:1})}
  if(!hit){T(s,c-22,54+y+j,gx,gy+10,6.4,5.6,"mo",0);mano2()}
  /* cuernitos y copete */
  [[-15,-1],[15,1]].forEach(function(q){TB(s,[c+q[0],cy-24+sq,4.6,c+q[0]*1.35,cy-33+sq,3.8,c+q[0]*1.2,cy-42+sq,1.3],"am",q[1]<0?.2:0)});
  /* cuerpo peludo: contorno de mechones */
  for(i=0;i<22;i++){var a=i/22*TAU,rx=30+sq*.7,ry=30-sq,wv=sin(p.a+i)*1,bx=c+cos(a)*(rx-3),by=cy+4+sin(a)*(ry-3);s.poly([bx-sin(a)*5,by+cos(a)*5,c+cos(a+.08)*(rx+4.4)+wv*.6,cy+5+sin(a+.08)*(ry+4.4),bx+sin(a)*5,by-cos(a)*5],"mo",flat(a>3.3&&a<5.4?3:a<2?1:2))}
  E(s,c,cy+4,30+sq*.7,30-sq,"mo",.08);
  /* playera a rayas con estrella */
  s.fill(function(X,Y){var dx=(X-c)/(30.4+sq*.7),dy=(Y-cy-4)/(30.4-sq);return dx*dx+dy*dy<=1&&Y>cy+15+dx*dx*-3},[c-34,cy+8,c+34,cy+36],"am",sph(c,cy+6,31,31,.05),{on:1});[-20,20].forEach(function(o){s.rect(c+o-2.5,cy+8,5,30,"ne",flat(1),{onm:["am"]})});s.rect(c-32,cy+30,64,2.4,"ro",flat(2),{onm:["am","ne"]});
  var sp=[];for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;var r=i%2?3.2:7.4;sp.push(c+cos(a)*r,cy+25+sin(a)*r)}s.poly(sp,"bl",flat(4),{on:1,nol:1});
  /* panza de la cara y copete */
  s.ell(c+2,cy+2,21,14,"mo",flat(3),{on:1,nol:1});for(i=0;i<3;i++)T(s,c-4+i*4,cy-24+sq,c-9+i*8+p.s*1.5,cy-34+sq-(i===1?4:0),3.4,1,"ro",.2);
  /* ojos saltones */
  [[-9,1,8.6],[12,-1,8.6]].forEach(function(q){var ex=c+q[0]+(hit?2:0),ey=cy-6+sq;s.ell(ex,ey,q[2]+1.2,(p.eye==="c"?1.4:p.eye==="t"?6:q[2]+1.4),"ne",flat(0),{nol:1});if(p.eye==="c")return;s.ell(ex,ey,q[2],p.eye==="t"?4.6:q[2]+.2,"bl",sph(ex-1,ey-1,9,9,.2),{nol:1});if(p.eye==="x"){LN(s,ex-4,ey-4,ex+4,ey+4,1.1,"#ff3d6d");LN(s,ex+4,ey-4,ex-4,ey+4,1.1,"#ff3d6d");return}
   var lx=ex+2+(p.lk||0)+(tl?p.sh:p.c),ly=ey+(p.eye==="t"?2:.6);s.ell(lx,ly,4,p.eye==="t"?2.4:4.6,p.rage?"#ff3d4d":"#1fb8d8",flat(3),{nol:1});s.ell(lx,ly,2.2,p.eye==="t"?1.6:2.8,K,flat(0),{nol:1});FX(s,lx-3,ly-3,2,2,"#ffffff");if(p.eye==="m")s.poly([ex-10,ey-11,ex+10,ey-11,ex+10,q[1]>0?ey-2:ey-8,ex-10,q[1]>0?ey-8:ey-2],"mo",flat(1),{on:1,nol:1})});
  E(s,c+3,cy+2+sq,4,3,"ma",.3);
  /* sonrisota */
  var mh=hit||ko?13:tl?7:td?5:9;s.fill(function(X,Y){var u=(X-c-2)/17;if(u*u>1)return false;var t=cy+7+u*u*-3;return Y>t&&Y<t+mh*(1-u*u)+1},[c-17,cy+2,c+21,cy+24],"#3a0f34",flat(1),{on:1,nol:1});for(i=-3;i<4;i++)s.poly([c+2+i*4.4-2.2,cy+7-i*i*.18,c+2+i*4.4+2.2,cy+7-i*i*.18,c+2+i*4.4,cy+11-i*i*.18],"bl",flat(4),{nol:1});if(hit)s.ell(c+4,cy+17,6,3,"ro",flat(3),{on:1,nol:1});
  s.dots([c-19,cy+5,c-18,cy+6,c-17,cy+5,c+22,cy+5,c+23,cy+6,c+24,cy+5],"ro",3,1);
  /* brazo derecho con megáfono, o la manota al frente */
  if(hit){T(s,c+22,54+y,gx-8,gy+2,6.6,6,"mo",.1);mano2();for(i=0;i<5;i++){a=-1+i*.5;LN(s,gx+22+cos(a)*2,gy+sin(a)*13,gx+26+cos(a)*3-p.f,gy+sin(a)*17,.7,"#fff36b",{under:1})}}
  else{var mx=(tl?84:td?86:90)+x,my=(tl?64:td?78:54)+y+p.s*1.4,ma=tl?.5:td?.9:-.28;T(s,c+24,56+y+j,mx-4,my+4,6.4,5.4,"mo",.08);T(s,mx,my,mx+cos(ma)*14,my+sin(ma)*14,3.4,8.4,"bl",.05);var ex2=mx+cos(ma)*17,ey2=my+sin(ma)*17;s.ell(ex2,ey2,4,8.6,"ro",flat(3));s.ell(ex2+.6,ey2,2.4,6.2,"ne",flat(1),{nol:1});E(s,mx-1,my+4,5.4,5,"mo",.2);if(p.f===2&&st==="idle")for(i=-1;i<2;i++)LN(s,ex2+6,ey2+i*5,ex2+9,ey2+i*7,.6,"#fff36b")}}};
/* --- Guerrero Jaguar --- */
function rosetas(s,l,m){for(var i=0;i<l.length;i+=2){s.ell(l[i],l[i+1],2.3,2.1,"#4a1f2a",flat(1),{onm:m,nol:1});s.ell(l[i]+.3,l[i+1]+.2,.9,.9,"#c8641e",flat(2),{on:1,nol:1})}}
M.jaguar={w:134,h:112,ox:6,oy:12,face:[52,24],rim:"#3dff7a",rim2:"#ff3d4d",pal:{am:"#f0a428",cr:"#ffeccc",pi:"#a8603a",ma:"#9a5a30",ob:"#5c62b4",ro:"#e8304c",vd:"#1fbf7a",ci:"#22c8e8",or:"#ffd84a",mo:"#6a3ad0"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,l=st==="run"?p.s*6:hit?5:0,c=48+x;
  /* penacho de plumas */
  var hx=c+(hit?6:tl?-2:td?3:2),hy=26+y+(td?7:tl?1:hit?2:0);for(i=0;i<9;i++){var a=-2.75+i*.2+p.s*.03*(i%2?1:-1),L=26-ab(i-4)*1.2,fx=hx-7,fy=hy-1;T(s,fx,fy,fx+cos(a)*L,fy+sin(a)*L,2,3.4,["vd","ci","ro"][i%3],.1);T(s,fx+cos(a)*(L+1),fy+sin(a)*(L+1),fx+cos(a)*(L+4),fy+sin(a)*(L+4),3,1.4,"or",.2)}
  /* cola */
  TB(s,[c-13,66+y,4.4,c-25,70+y+p.s,4,c-33,62+y+p.s*3,3.6,c-34,52+y+p.s*4,3],"am",.05);rosetas(s,[c-20,68+y,c-28,66+y+p.s*2],["am"]);E(s,c-34,49+y+p.s*4,3.4,3.6,"#3a2a48",.3);
  /* chimalli atrás o al frente */
  function chim(){var sx=(hit?26:tl?28:22)+x,sy=(td?74:tl?52:56)+y+p.s;T(s,c-13,46+y,sx+4,sy-2,6.4,5,"am",0);for(i=0;i<6;i++){var u=(i-2.5)*4.4;T(s,sx+u*.8,sy+11,sx+u+p.s*1.6,sy+24-ab(i-2.5)*1.6,2.4,1.4,["vd","ro","ci"][i%3],.15)}E(s,sx,sy,15,15,"ma",.1);s.ell(sx,sy,13,13,"or",sph(sx,sy,14,14,.1),{nol:1});s.ell(sx,sy,9.6,9.6,"ro",sph(sx,sy,11,11,.1),{nol:1});for(i=0;i<8;i++){a=i/8*TAU;s.ell(sx+cos(a)*11.2,sy+sin(a)*11.2,1.3,1.3,"ci",flat(3),{on:1,nol:1})}var g=[];for(i=0;i<12;i++){a=i/12*TAU-.26;var r=i%3===1?8:4;g.push(sx+cos(a)*r,sy+sin(a)*r)}s.poly(g,"cr",flat(4),{on:1,nol:1});s.ell(sx,sy,2.8,2.8,"vd",flat(3),{on:1,nol:1})}
  /* piernas */
  T(s,40,68+y,38-l,84,8,6.2,"am",-.1);T(s,57,68+y,60+l,84,8,6.2,"am",.05);rosetas(s,[38,73+y,37-l*.6,81,58,73+y,61+l*.6,81],["am"]);T(s,36-l,92,44-l,92.6,4.4,3.6,"pi",.1);T(s,58+l,92,67+l,92.6,4.4,3.6,"pi",.15);[[38-l],[60+l]].forEach(function(q){RC(s,q[0]-6.5,84,13,4,"or",.1);T(s,q[0],87,q[0],91,4.4,4,"pi",0);s.dots([q[0]+7,94,q[0]+9,94],"cr",4,1)});
  /* torso y peto */
  s.poly([c-14,40+y,c+15,40+y,c+13,70+y,c-12,70+y],"am",cyl(c,17,38+y,72+y,.05));E(s,c+2,54+y,8.6,13,"cr",.05);rosetas(s,[c-10,48+y,c-9,57+y,c-10,65+y,c+13,50+y,c+12,60+y],["am"]);RC(s,c-14,39+y,30,6,"or",.15);for(i=0;i<7;i++)s.poly([c-14+i*4.2,45+y,c-10+i*4.2,45+y,c-12+i*4.2,50+y],i%2?"ci":"ro",flat(3),{nol:1});
  /* maxtlatl */
  RC(s,c-14,65+y,28,5,"ro",.15);s.poly([c-5,68+y,c+7,68+y,c+8+p.s*2,86+y*.5,c-4+p.s*2,86+y*.5],"cr",cyl(c+1,8,66+y,88+y));s.rect(c-6,77+y,16,2.4,"ro",flat(2),{onm:["cr"]});s.rect(c-6,81+y,16,1.4,"vd",flat(2),{onm:["cr"]});flecos(s,c-4+p.s*2,c+8+p.s*2,85+y*.5,5,"ro",0,{on:0});
  if(!tl)chim();
  /* yelmo de jaguar: la cara del guerrero entre los colmillos */
  T(s,c,42+y,hx,hy+8,9,9,"pi",-.1);E(s,hx-10,hy-12,5.4,5.6,"am",.1);E(s,hx-9.6,hy-11.4,2.8,3,"ro",0);
  E(s,hx,hy,14,13.6,"am",.12);T(s,hx+3,hy-3,hx+15,hy-2,8,5.8,"am",.2);E(s,hx+7,hy-14,5,5,"am",.15);E(s,hx+7.2,hy-13.4,2.6,2.8,"ro",0);rosetas(s,[hx-9,hy-3,hx-7,hy+5,hx-1,hy-9,hx+4,hy-8,hx-11,hy+2],["am"]);
  E(s,hx+15,hy+.4,5,3,"cr",.2);E(s,hx+19,hy-4.4,2.8,2.2,"#3a2a48",.35);s.ell(hx+7,hy-5.4,4.6,4,K,flat(0),{nol:1});if(p.eye!=="c"&&p.eye!=="t")FX(s,hx+8,hy-7,2,2,"#ffffff");LN(s,hx+4,hy-3.4,hx+10,hy-3,.6,p.rage?"#ff3d4d":"#c8641e",{on:1});
  s.ell(hx+4.6,hy+7.6,11,8.4,"#1a0f24",flat(0),{nol:1});s.ell(hx+4.6,hy+9,8.6,7,"pi",sph(hx+3,hy+7,9,9,0),{nol:1});s.rect(hx-4,hy+10.6,17.4,2,"ro",flat(3),{onm:["pi"],nol:1});
  [[0,1],[8.6,-1]].forEach(function(q){s.ell(hx+q[0],hy+7,3.4,3,"#1a0f24",flat(0),{nol:1});OJ(s,hx+q[0],hy+7,2.4,p.rage?"#ff3d4d":"#3dff7a",p,q[1])});if(hit||ko){s.ell(hx+5,hy+12.4,3.4,1.8,"#1a0f24",flat(0),{nol:1})}
  s.poly([hx+11,hy+1,hx+15,hy+1,hx+13.4,hy+9],"cr",flat(4),{nol:1});s.poly([hx+3,hy+.6,hx+6.4,hy+.6,hx+4.6,hy+4.6],"cr",flat(4),{nol:1});s.poly([hx-3,hy+1,hx,hy+1,hx-2,hy+5],"cr",flat(3),{nol:1});T(s,hx-6,hy+12,hx+10,hy+15,3.4,2.6,"am",.1);s.poly([hx+7,hy+13,hx+10,hy+13,hx+9,hy+8.4],"cr",flat(4),{nol:1});
  /* macuahuitl con filos de obsidiana */
  var mx=(hit?78:tl?70:td?76:78)+x*.6,my=(hit?56:tl?30:td?64:54)+y,ma=hit?.35+p.f*.14:tl?-1.95:td?.62:-1.02+p.s*.04,R=rot(mx,my,ma);
  function mac(){var q=pts(R,[-8,0,10,0]);T(s,q[0],q[1],q[2],q[3],2.4,2.4,"ma",.1);for(i=0;i<5;i++){s.poly(pts(R,[11+i*6.4,-4,16.6+i*6.4,-4,14+i*6.4,-9.4]),"ob",flat(3));s.poly(pts(R,[11+i*6.4,4,16.6+i*6.4,4,14+i*6.4,9.4]),"ob",flat(1))}var a1=R(12,0),a2=R(41,0);T(s,a1[0],a1[1],a2[0],a2[1],4.8,5.6,"ma",.15);for(i=0;i<4;i++){q=R(16+i*7,0);s.ell(q[0],q[1],1.7,1.7,i%2?"ci":"or",flat(3),{on:1,nol:1})}for(i=0;i<5;i++){q=R(14+i*6.4,-7.6);s.dot(q[0],q[1],"#c8f0ff",4,1)}}
  T(s,c+15,46+y,(c+15+mx)/2+(tl?8:2),(46+y+my)/2+(tl?2:6),7.4,6.2,"am",.1);T(s,(c+15+mx)/2+(tl?8:2),(46+y+my)/2+(tl?2:6),mx,my,6.2,5,"am",.12);rosetas(s,[(c+15+mx)/2+(tl?8:2),(46+y+my)/2+(tl?2:5),c+17,47+y],["am"]);mac();E(s,mx,my,5.4,5.2,"pi",.2);
  if(tl)chim();
  if(hit&&p.f<2)for(i=0;i<12;i++){a=-1.3+i*.15;s.dot(64+cos(a)*56,56+sin(a)*50,"#ffffff",4,1);s.dot(64+cos(a)*53,56+sin(a)*47,"#3dff7a",3,1)}}};
/* --- Dron Escáner --- */
M.dron={w:124,h:88,ox:4,fly:1,face:[58,46],rim:"#2cf5ff",rim2:"#ff3d4d",pal:{la:"#a4b0d0",ne:"#2e2a50",ci:"#2cd8f0",am:"#ffc42e",ro:"#ff3550",bl:"#f4f6ff",hz:"#2cf5ff",hr:"#ff3d4d"},
 draw:function(s,p){var x=p.x,y=p.y+(p.st==="tired"?6:0),st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,ti=hit?.12:tl?-.12*p.k:st==="run"?.07:ko?.3:p.s*.025,R=rot(58+x,44+y,ti),q,ec=p.rage?"#ff3550":tl?"#ff3d4d":"#2cf5ff",vel=td?1:3;
  function brazo(ax,ay,b,atras){q=R(ax*.46,ay*.5);var e=R(ax,ay);T(s,q[0],q[1],e[0],e[1],4.4,3.4,"la",b);RC(s,e[0]-4.6,e[1]-6,10,10,"ne",.15+b);RC(s,e[0]-2,e[1]-9,4,4,"am",.2);
   /* hélice: tres dibujos distintos según el cuadro */
   var ph2=(p.f*vel+(atras?1:0))%3,w=[23,17,8][ko?2:ph2];s.ell(e[0],e[1]-10,w,ph2===2?1.4:2.2,ec,flat(ko?1:ph2===1?3:2),{nol:1});FX(s,e[0]-w*.8,e[1]-11,w*(ph2===0?1.1:.7),1,"#e8fdff",{on:1});if(ph2===0&&!ko)s.fill(function(X,Y){var a=(X-e[0])/25,b2=(Y-e[1]+10)/3.4,d=a*a+b2*b2;return d<1&&d>.82},[e[0]-26,e[1]-15,e[0]+26,e[1]-5],ec,flat(1),{nol:1,under:1});
   s.ell(e[0]+5,e[1]-1,1.6,1.6,(p.f+(ax>0?1:0))%2?"#ff3d4d":"#3dff7a",flat(4),{nol:1})}
  brazo(-33,-18,-.2,1);brazo(33,-18,-.3,1);
  /* garras colgantes */
  [[-13,-1],[13,1]].forEach(function(z){var a=R(z[0],13),k=hit?6:tl?2:0;T(s,a[0],a[1],a[0]+z[1]*(4+k),a[1]+11,2.6,2.2,"la",0);T(s,a[0]+z[1]*(4+k),a[1]+11,a[0]+z[1]*(k-1),a[1]+20+p.s,2.2,.8,"ro",.2);s.dot(a[0]+z[1]*(4+k),a[1]+11,"am",4,1)});
  /* antenas */
  q=R(-10,-16);T(s,q[0],q[1],q[0]-6-x*.4,q[1]-15+p.s,1.2,.9,"la",.2);s.ell(q[0]-6-x*.4,q[1]-16+p.s,2.2,2.2,ec,flat(p.f%2?4:2));
  /* casco blindado */
  q=R(0,0);E(s,q[0],q[1],27,18.6,"la",.12);s.fill(function(X,Y){var dx=(X-q[0])/27,dy=(Y-q[1])/18.6;return dx*dx+dy*dy<=1&&Y>q[1]+7+dx*3},[q[0]-28,q[1],q[0]+28,q[1]+20],"ne",sph(q[0],q[1]+4,27,18,.1),{on:1});var t=pts(R,[-17,-15,17,-15,23,-7,-23,-7]);s.poly(t,"ro",sph(q[0]-4,q[1]-14,26,12,.2),{on:1});t=pts(R,[-3,-18,3,-18,4,-8,-4,-8]);s.poly(t,"bl",flat(3),{on:1});
  t=pts(R,[-22,2,-19,9,22,2,19,9]);s.dots([t[0],t[1],t[4],t[5]],"ne",0,1);for(i=0;i<4;i++){var v=R(-20+i*13.4,13);s.ell(v[0],v[1],1.5,1.5,(i+p.f)%4===0?"#fff36b":"#8a5a1a",flat((i+p.f)%4===0?4:1),{on:1,nol:1})}
  /* ojo gigante con iris de diafragma */
  var e0=R(4+(hit?2:0),1);E(s,e0[0],e0[1],15,14.6,"ne",.2);s.ell(e0[0],e0[1],12.4,12,"bl",sph(e0[0]-1,e0[1]-2,13,13,.1),{nol:1});
  if(p.eye==="x"){OJ(s,e0[0],e0[1],7,"#ff3550",p,1)}else if(p.eye==="c"){s.ell(e0[0],e0[1],12.4,12,"la",sph(e0[0],e0[1],13,13,0),{nol:1});FX(s,e0[0]-11,e0[1],23,1.4,K)}
  else{var lx=e0[0]+(tl?0:p.c*2.4)+(p.lk||0)*2,ly=e0[1]+(td?3:p.s*.8),r1=tl?6+p.f%2:hit?9:8;s.ell(lx,ly,r1,r1,ec,flat(2),{nol:1});for(i=0;i<8;i++){var a=i/8*TAU+p.a*.25;LN(s,lx+cos(a)*r1*.5,ly+sin(a)*r1*.5,lx+cos(a+.5)*r1*.95,ly+sin(a+.5)*r1*.95,.35,PX.ramp(ec)[0],{on:1})}s.ell(lx,ly,r1*.5,r1*.5,K,flat(0),{nol:1});s.ell(lx,ly,tl||hit?2.2:1.4,tl||hit?2.2:1.4,tl||hit?"#ffffff":ec,flat(4),{nol:1});FX(s,lx-r1*.7,ly-r1*.7,3,2,"#ffffff");
   if(td||p.eye==="m"){s.fill(function(X,Y){var dx=(X-e0[0])/12.6,dy=(Y-e0[1])/12.2;return dx*dx+dy*dy<=1&&Y<e0[1]+(td?0:-6.4)+(X-e0[0])*(td?0:.24)},[e0[0]-13,e0[1]-13,e0[0]+13,e0[1]+6],"ro",sph(e0[0],e0[1]-6,13,9,.1),{nol:1})}}
  /* haz de escáner */
  if(hit||(st==="idle"&&p.f===4)){var bw=hit?16:8;s.poly([e0[0]-5,e0[1]+19,e0[0]+5,e0[1]+19,e0[0]+bw,86,e0[0]-bw,86],p.rage?"hr":"hz",flat(3),{nol:1,under:1})}
  brazo(-40,2,.05,0);brazo(42,2,-.05,0);if(ko||td)for(i=0;i<3;i++)s.ell(38-i*2,28-i*6-(p.f%3),3.4-i*.6,2.8-i*.4,"#8a86a8",flat(2),{nol:1,under:1})},
 al:function(m,x,y){return m==="hz"||m==="hr"?cl(.62-(y-62)*.018,.16,.6):null}};
/* --- Torre de Alta Tensión --- */
M.torre={w:116,h:110,ox:5,oy:6,face:[53,38],rim:"#fff36b",rim2:"#ff3d4d",pal:{la:"#8e9cc2",os:"#3a3460",ce:"#e8f0ff",am:"#ffd23c",ro:"#ff3d4d",ne:"#2a2448",na:"#ff8a24"},
 draw:function(s,p){var x=p.x,y=p.y,st=p.st,hit=st==="hit",tl=st==="tele",td=st==="tired",ko=st==="ko",i,c=53+x,sw=p.s*(td?1.5:.6),l=st==="run"?p.s*4:0,hot=tl||hit,ec=p.rage?"#ff3d4d":"#fff36b";
  function rayo(x1,y1,x2,y2,k){var px=x1,py=y1,n=4;for(var i=1;i<=n;i++){var u=i/n,qx=x1+(x2-x1)*u+(i<n?(((i*7+k*5+p.f*3)%9)-4):0),qy=y1+(y2-y1)*u+(i<n?(((i*5+k*3+p.f*7)%9)-4):0);LN(s,px,py,qx,qy,1.1,ec);LN(s,px,py,qx,qy,.4,"#ffffff");px=qx;py=qy}}
  /* patas de celosía con zapatas de concreto */
  [[-1,l],[1,-l]].forEach(function(q){var d=q[0],fx=53+d*24+q[1],top=c+d*9;T(s,top-d*6,58+y,53+d*9+q[1]*.6,96,2,2.2,"la",-.35);T(s,top,56+y,fx,96,3.2,3.4,"la",d<0?.15:-.05);for(i=0;i<4;i++){var u=i/4,u2=(i+1)/4,ax=top+(fx-top)*u,ay=56+y+(40-y)*u,bx=top-d*6+(53+d*9+q[1]*.6-top+d*6)*u2,by=58+y+(38-y)*u2;LN(s,ax,ay,bx,by,.9,"#5a6694",{under:0});LN(s,ax+(fx-top)*.25,56+y+(40-y)*u2,top-d*6+(53+d*9+q[1]*.6-top+d*6)*u,58+y+(38-y)*u,.7,"#a8b6da")}RC(s,fx-9,94,18,9,"os",.35);s.rect(fx-9,94,18,2,"la",flat(3),{on:1});s.rect(53+d*9+q[1]*.6-3,95,6,6,"os",flat(2))});
  /* cintura con transformador */
  T(s,c-15,58+y,c+15,58+y,2.8,2.8,"la",.2);RC(s,c-9,56+y,18,17,"os",.3);for(i=0;i<4;i++)s.rect(c-7+i*4,59+y,2,11,"la",flat(i%2?1:3),{on:1});s.ell(c,75+y,3.4,3,hot?ec:"na",flat(hot?4:2),{nol:1});
  /* crucetas-brazo con aisladores y cables */
  [[24,40,9],[44,33,0]].forEach(function(q,k){var yy=q[0]+y+(td?5:0),L=q[1],up=hit?-7:tl?-10*p.k:td?8:sw*2;[-1,1].forEach(function(d){var ex=c+d*L,ey=yy+up*(k?.7:1);T(s,c+d*7,yy-3,ex,ey,2.6,1.6,"la",d<0?.2:0);T(s,c+d*7,yy+5,ex,ey+1,2.2,1.4,"la",-.25);for(i=1;i<4;i++){var u=i/4;LN(s,c+d*7+(ex-c-d*7)*u,yy-3+(ey-yy+3)*u,c+d*7+(ex-c-d*7)*(u-.12),yy+5+(ey+1-yy-5)*(u-.12),.7,"#5a6694")}
    for(i=0;i<3;i++)E(s,ex+sin(p.a+k)*i*.6,ey+4+i*3.4,3.8-i*.4,1.9,"ce",.15);var tx=ex+sin(p.a+k)*2,ty=ey+13.5;s.ell(tx,ty,2.4,2.4,hot||p.f%3===k?ec:"na",flat(hot||p.f%3===k?4:2),{nol:1});if(k===0){for(i=0;i<6;i++){u=i/5;s.dot(tx+d*u*8,ty+1+u*u*14+p.s*u*2,"ne",3,1);s.dot(tx+d*u*8,ty+2+u*u*14+p.s*u*2,"ne",1,1)}}
    if(hot)rayo(tx,ty,tx+d*(hit?9:4),ty+(hit?20:9),k*2+d);else if(p.f===2&&k===0&&!td&&!ko)rayo(tx,ty,tx+d*5,ty+9,d)})});
  /* torso de celosía */
  s.poly([c-7,20+y,c+7,20+y,c+12,58+y,c-12,58+y],"ne",flat(1));T(s,c-6,18+y,c-12,58+y,2.6,2.8,"la",.2);T(s,c+6,18+y,c+12,58+y,2.6,2.8,"la",-.05);for(i=0;i<2;i++){LN(s,c-9-i*1.5,46+i*6+y,c+9+i*1.5,52+i*6+y,.9,"#a8b6da",{on:1});LN(s,c+9+i*1.5,46+i*6+y,c-9-i*1.5,52+i*6+y,.9,"#5a6694",{on:1})}
  /* cabeza: caja de peligro con cara */
  var hy=34+y+(td?5:tl?1:0),hx=c+(hit?3:0);s.poly([hx-15,hy-11,hx+15,hy-11,hx+17,hy+11,hx-17,hy+11],"am",sph(hx-2,hy-2,19,15,.1));s.rect(hx-17,hy-13,34,4,"os",cyl(hx,17,hy-13,hy-9,.4));for(i=0;i<5;i++)s.poly([hx-17+i*8,hy+11,hx-13+i*8,hy+7,hx-9+i*8,hy+7,hx-13+i*8,hy+11],"ne",flat(1),{on:1});s.dots([hx-14,hy-7,hx+14,hy-7,hx-15,hy+5,hx+15,hy+5],"ne",1,1);
  [[-7,1],[7.4,-1]].forEach(function(q){s.ell(hx+q[0],hy-2,6,5.6,"ne",flat(0),{nol:1});OJ(s,hx+q[0],hy-2,4.2,p.rage?"#ff3d4d":"#2cf5ff",p,q[1])});
  s.poly([hx-9,hy+5,hx-5,hy+(hit?3:4),hx-3,hy+6,hx,hy+(hit?3:4),hx+3,hy+6,hx+6,hy+(hit?3:4),hx+10,hy+5,hx+7,hy+(hit?11:8),hx+3,hy+(hit?9:7),hx,hy+(hit?12:8.6),hx-3,hy+(hit?9:7),hx-6,hy+(hit?11:8)],"ne",flat(0),{nol:1});
  /* punta con bobina */
  T(s,hx-8,hy-13,hx-2,hy-25,2,1.8,"la",.2);T(s,hx+8,hy-13,hx+2,hy-25,2,1.8,"la",-.1);for(i=0;i<3;i++)E(s,hx,hy-16-i*4,6.4-i*1.2,2,"na",.25);E(s,hx,hy-29,5,5,hot?ec:"ce",hot?.6:.15);if(hot||p.f===3&&!td){rayo(hx-3,hy-31,hx-15,hy-34+(p.f%2)*4,1);rayo(hx+3,hy-31,hx+15,hy-32-(p.f%2)*3,4)}
  if(td||ko)for(i=0;i<3;i++)s.ell(hx+10+i*3,hy-18-i*6-(p.f%3)*1.5,2.6+i*.6,2.2+i*.4,"#9a96b4",flat(2),{nol:1,under:1})}};
/*MAS*/

/* ======================= 2 · MOTOR DE ANIMACIÓN ======================= */
function now(){return performance.now()/1000}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
/* qué cuadro toca: solo mira st, dash, tired, ph y cuánto se movió en pantalla */
function cual(e,t){var tl=e.st==="tele",z=e._aA||(e._aA={tl:false,t0:t,hit:0,rage:0,x:e.x,y:e.y,v:0,tm:t}),dt=t-z.tm;
 if(dt>.004){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(Math.min(v,400)-z.v)*Math.min(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 if(tl!==z.tl){if(!tl){if(t-z.t0<.2)z.rage=t+.22;else z.hit=t+.42}z.tl=tl;z.t0=t}
 if(e.dash>0)return["hit",Math.floor(t*11)%3];
 if(e.tired>0)return["tired",PX.paso(t*3.2)%4];
 if(t<z.rage)return["hit",Math.floor(t*14)%3];
 if(tl){var k=t-z.t0;return["tele",k<.05?0:k<.1?PX.paso(.5):k<.2?1:rm()?1:2+Math.floor(t*15)%2]}
 if(t<z.hit){var q=.42-(z.hit-t);return["hit",Math.min(PX.paso(2.5),PX.paso(q/.42*3.2))]}
 if(z.v>9)return["run",PX.paso(t*(z.v>60?13:9))%6];
 var c=PX.paso(t*6.5),f=c%6;return["idle",Math.floor(c/6)%3===2&&f<1?6+f:f]}
var COOK=[];
function cook(id,ph){[0,.5].forEach(function(m2){if(m2&&PX.paso(.5)!==.5)return;Object.keys(NF).forEach(function(st){if(m2&&(st==="ko"||st==="tele"&&0))return;for(var f=m2;f<(st==="idle"?m2?7:7:st==="tele"&&m2?1:NF[st]);f++)if(!C[clave(id)+"|"+st+f+"|"+ph])COOK.push([id,st,f,ph])})})}
/* los cuadros se preparan de a poquito para que el teléfono no se trabe */
var hT=0,HR=null;function horno(cada){var t=now(),q;if(t-hT<cada)return;while(q=COOK.shift()){if(C[clave(q[0])+"|"+q[1]+q[2]+"|"+q[3]])continue;hT=t;if(!mk(q[0],q[1],q[2],q[3],1)){COOK.unshift(q);hT=t-cada}return}}
function cuadro(e){var q=cual(e,now()),ph=(e.ph||1)>1?2:1;if(C[clave(e.bid)+"|"+q[0]+q[1]+"|"+ph])horno(.06);var K0=clave(e.bid)+"|"+q[0],kf=C[K0+q[1]+"|"+ph];if(!kf){kf=C[K0+Math.floor(q[1])+"|"+ph];if(kf){if(!COOK.length||COOK[0][1]!==q[0]||COOK[0][2]!==q[1])COOK.unshift([e.bid,q[0],q[1],ph]);return kf}}return kf||mk(e.bid,q[0],q[1],ph)}
N.miniCuadro=mk;N.miniCuantos=NF;
var oBS=N.bossSpr;N.bossSpr=function(e){if(e&&e.mini&&M[e.bid])return e._esrc&&e._esrc._mj?e._esrc:cuadro(e);return oBS?oBS.apply(this,arguments):null};
/* silueta de golpe y estelas: cada cuadro nuevo usa la suya */
var VACIO=document.createElement("canvas");VACIO.width=VACIO.height=1;
var oFF=N.flashF;N.flashF=function(src,key,col){
 if(src&&src._ak&&src._mj)return oFF.call(this,src,String(key).slice(0,2)+src._ak,col);
 /* el Eco viejo pintaba una copia chiquita del héroe detrás: ya no hace falta */
 if(typeof key==="string"&&key.slice(0,4)==="ecoc"&&N.R&&N.R.P&&key.indexOf("ecoc"+N.R.P.id)===0)return VACIO;return oFF.apply(this,arguments)};
/* En partida, drawE (g_play.js) calcula el cuadro del minijefe pero su última rama lo cambia por el de e.t ("bitito"): por eso
   todos salían como bititos. Esa rama respeta e._esrc cuando sus marcas coinciden, así que aquí se deja listo antes de cada render. */
function listo(){var R=N.R,L=R&&R.E;if(!L)return;for(var i=0;i<L.length;i++){var e=L[i];if(!e.mini||e.dead||e.boss||!M[e.bid])continue;e._esrc=cuadro(e);e._ef=Math.floor(e.f)%4;e._es=e.st;e._em=e.mod;e._ev=e.ver}}
var oRN=N.render;N.render=function(){try{listo()}catch(x){if(!N.MINIS_ERR){N.MINIS_ERR=1;console.warn("minijefes",x)}}return oRN.apply(this,arguments)};
/* aparición: se conserva el radio de choque de antes y la altura sigue al cuerpo visible */
var VIEJO_EL={megaEmb:1,gelaton:1,reina:1,fortaleza:1};
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(e&&e.mini&&M[id]){if(VIEJO_EL[id]){e.art="B";e.h=72}cook(id,1);cook(id,2)}return e};
/* sin estirar la imagen: el peso ya está dibujado en cada cuadro */
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e;AN.e=function(e,t){if(!e||!e.mini||!M[e.bid])return oAE.apply(this,arguments);var dx=0;if(!rm()&&e.fl>0)dx=(Math.floor(t*40)%2?1:-1)*1;return{sx:1,sy:1,r:0,dx:dx}}}
var F2=N.FX2;if(F2&&F2.bob){var oB=F2.bob;F2.bob=function(e,t){var m=e&&e.mini&&M[e.bid];if(!m)return oB.apply(this,arguments);return m.fly&&!(e.tired>0)?rd(3+2.4*sin(t*2.6)):0}}
function caja(src){if(src._bx)return src._bx;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return src._bx=[a,b,c+1,e+1]}
var oBD=BO.draw;BO.draw=function(){var R=N.R,L=[];if(R&&R.E)for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.mini&&!e.dead&&M[e.bid]){var s0=mk(e.bid,"idle",0,1);L.push(e,e.h);e.h=Math.max(e.h,s0.height-caja(s0)[1]-3)}}try{return oBD.apply(this,arguments)}finally{for(i=0;i<L.length;i+=2)L[i].h=L[i+1]}};
/* ---------- derrota: destello, sacudida y se apaga por renglones ---------- */
var CAE=[];
var oMD=BO.miniDown;BO.miniDown=function(e){if(e&&M[e.bid]){if(CAE.length>3)CAE.shift();CAE.push({id:e.bid,ph:(e.ph||1)>1?2:1,x:rd(e.x),y:rd(e.y),fl:!!(e._fl||e._flip),t0:now()})}return oMD.apply(this,arguments)};
function caen(g){var t=now();for(var i=CAE.length-1;i>=0;i--){var q=CAE[i],k=t-q.t0;if(k>1.25||k<0){CAE.splice(i,1);continue}
 var src=mk(q.id,"ko",0,q.ph),w=src.width,h=src.height,x0=q.x-rd(w/2),y0=q.y+3-h,on=N.S&&N.S.opts&&N.S.opts.flash!==false;
 g.save();if(q.fl){g.translate(q.x*2,0);g.scale(-1,1)}
 if(k<.1&&on)g.drawImage(N.flashF(src,"ko","#ffffff"),x0,y0);
 else if(k<.5){var d=rm()?0:(Math.floor(k*30)%2?1:-1)*(k<.3?2:1);g.drawImage(src,x0+d,y0);if(on&&k<.34&&Math.floor(k*18)%3===0){g.globalAlpha=.6;g.drawImage(N.flashF(src,"ko","#ffffff"),x0+d,y0);g.globalAlpha=1}}
 else{var z=(k-.5)/.75;for(var r=0;r<h;r+=2){var hs=((r*73+31)%97)/97;if(hs<z*1.15)continue;var sf=rd(sin(r*.7+k*26)*z*9);g.globalAlpha=1-z*.5;g.drawImage(hs<z*1.15+.16?N.flashF(src,"kc",M[q.id].rim||"#2cf5ff"):src,0,r,w,2,x0+sf,y0+r-rd(z*z*10*(1-r/h)),w,2)}g.globalAlpha=1}
 g.restore()}}
if(AN&&AN.draw){var oAD=AN.draw;AN.draw=function(g,t){var R=N.R;if(R&&R!==HR&&R.t>4&&R.S){HR=R;COOK.length=0;Object.keys(C).forEach(function(k){if(k.indexOf("|idle0|1")<0)delete C[k]});if(M[R.S.mini]&&!R.miniCalled){cook(R.S.mini,1);cook(R.S.mini,2)}}if(COOK.length)horno(R&&R.mini?.12:.45);if(CAE.length)try{caen(g)}catch(x){CAE.length=0}return oAD.apply(this,arguments)}}

/* ======================= 3 · RETRATOS ======================= */
/* N.retratoJefe(id,tamaño[,oculto]) → lienzo cuadrado con el busto o la cara a 1x (nunca encoge ni estira). Sirve a 56, 72 y 96. */
var CARA={bache:[64,76],pinatota:[64,58],antenon:[62,46],tren:[64,66],virus:[64,64],rueda:[64,58],catrina:[64,40],enmascarado:[64,34],tortilladora:[64,60],ajolote:[56,48],arbitro:[64,36],serpiente:[92,42],antivirus:[64,34],apagon:[64,38],neoniaexe:[64,64],apagador:[64,38]};
var RT={};
function fuente(id){if(RT[id]&&id!=="eco")return RT[id];var d=BO.D[id]||{},a=d.art||id,m=M[id],r;
 if(m){var s0=mk(id,"idle",0,1),f=m.face||[56,30];r=m.make?[s0,f[0],f[1]]:[s0,f[0]+(m.ox||0)+MX,f[1]+(m.oy||0)+MY]}
 else if(EN.B[a]){var b=EN.frameX(a,0,"",2);if(id==="apagador"&&N.X&&N.X.shadowF)b=N.X.shadowF(b,"rtap");var c=CARA[id]||[b.width/2,b.height*.4];r=[b,c[0],c[1]]}
 else if(typeof CH!=="undefined"&&CH.D[a]){b=N.bossF(a,"idle",0);var x=caja(b);r=[b,(x[0]+x[2])/2,x[1]+(x[3]-x[1])*.32]}
 else{b=EN.frame(a,0,"");r=[b,b.width/2,b.height/2]}
 return RT[id]=r}
N.retratoJefe=function(id,size,oculto){size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 try{var q=fuente(id),s=q[0],b=caja(s),w=b[2]-b[0],h=b[3]-b[1],sx,sy;
  if(id==="tren"&&size<72)q=[s,42,66];sx=w<=size-2?b[0]-Math.floor((size-w)/2):cl(rd(q[1]-size/2),b[0]-1,b[2]+1-size);sy=h<=size-2?b[1]-Math.floor((size-h)/2):cl(rd(q[2]-size*.48),b[1]-1,b[3]+1-size);
  g.drawImage(oculto?PX.flash(s,"#2a2058"):s,-sx,-sy)}catch(e){g.fillStyle="#2a2058";g.fillRect(size/4,size/4,size/2,size/2)}
 return c};
/* un solo acceso a los cuadros de todos los jefes */
var _k0=N._mk;N._mk=function(id,st,f,ph){return M[id]?mk(id,st,f,ph):_k0?_k0(id,st,f,ph):null};
})(N);
