/* NEONIA 2 · Arte de jefes de stage, segunda mitad
   Tortilladora, Ajolote, Árbitro, Serpiente, Dra. Cuarentena, Apagón, NEONIA.EXE y El Apagador.
   Todo nativo con el motor PX: nada se escala ni se rota. Tres fases por jefe y cada una cambia de silueta.
   Estados: reposo (respira y parpadea), avanzar, anticipación, golpe, cansado, cambio de fase y aparición.
   El cuadro depende solo de e.bid, e.ph, e.st, e.tired, e.dash, e.trans, e.rage, la posición y el reloj: el invitado del
   multijugador lo calcula solo. No toca daño, ataques, e.h ni e.r; la boca o el núcleo de cada jefe queda a la altura del disparo. */
(function(N){"use strict";
var BO=N.BOSS;if(!BO||!BO.D||typeof PX==="undefined"||typeof EN==="undefined")return;
var TAU=Math.PI*2,PI=Math.PI,K="#1b1230",W="#f4f0ff",flat=PX.flat,sin=Math.sin,cos=Math.cos,rd=Math.round,ab=Math.abs,mix=PX.mix;
var M={},C={};N.JEFES4=M;
function cl(v,a,b){return v<a?a:v>b?b:v}
/* ---------- luz de tres tonos planos (sombra, base, brillo) con corte recto, como Nova ---------- */
function t3(v){PX.lv(v>.54?3+(v-.54)/.55:v>-.3?1.5+(v+.3)/.56:Math.max(0,1.5+(v+.3)/.42));return v>.54?3:v>-.3?2:0}
function lz(nx,ny,b){return t3(-.62*nx-.7*ny+(b||0)*1.3)}
function sph(cx,cy,rx,ry,b){return function(x,y){return lz((x-cx)/rx,(y-cy)/ry,b)}}
function cyl(cx,rx,y0,y1,b){return function(x,y){return lz((x-cx)/rx*1.1,((y-y0)/((y1-y0)||1)-.5)*.5,b)}}
/* ---------- pinceles: masas en ocho lados para que la silueta tenga filo ---------- */
function oc(a,b){a=a<0?-a:a;b=b<0?-b:b;return Math.max(a,b,(a+b)*.735)}
function E(s,x,y,rx,ry,m,b,op){if(Math.max(rx,ry)<4.6)return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op);return s.fill(function(X,Y){return oc((X-x)/rx,(Y-y)/ry)<=1},[x-rx-1,y-ry-1,x+rx+1,y+ry+1],m,sph(x,y,rx,ry,b||0),op)}
function ER(s,x,y,rx,ry,m,b,op){return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op)}
function RC(s,x,y,w,h,m,b,op){return s.rect(x,y,w,h,m,cyl(x+w/2,w/2,y,y+h,b||0),op)}
function PL(s,p,m,b,op){var a=1e9,c=-1e9,d=1e9,e=-1e9;for(var i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);d=Math.min(d,p[i+1]);e=Math.max(e,p[i+1])}return s.poly(p,m,sph((a+c)/2,(d+e)/2,(c-a)/2*1.1,(e-d)/2*1.1,b||0),op)}
/* miembro cónico con extremos en ocho lados */
function T(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,R=Math.max(r1,r2),fino=R<3.2,nx=0,ny=0;
 return s.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;var nr=r1+(r2-r1)*t;nx=(x-x1-dx*t)/nr;ny=(y-y1-dy*t)/nr;return fino?nx*nx+ny*ny<=1:oc(nx,ny)<=1},[Math.min(x1,x2)-R-1,Math.min(y1,y2)-R-1,Math.max(x1,x2)+R+1,Math.max(y1,y2)+R+1],m,function(){return lz(nx,ny,b)},op)}
function TB(s,p,m,b,op){for(var i=0;i+5<p.length;i+=3)T(s,p[i],p[i+1],p[i+3],p[i+4],p[i+2],p[i+5],m,b,op);return s}
/* curva suave que pasa por los puntos [x,y,r,...] */
function CV(p,n){var o=[],L=p.length/3;n=n||3;function g(i,k){return p[cl(i,0,L-1)*3+k]}for(var i=0;i<L-1;i++)for(var j=0;j<n;j++){var t=j/n;for(var k=0;k<3;k++){var a=g(i-1,k),b=g(i,k),c=g(i+1,k),d=g(i+2,k);o.push(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t))}}o.push(p[p.length-3],p[p.length-2],p[p.length-1]);return o}
function LN(s,x1,y1,x2,y2,r,c,op){op=op||{};op.fx=1;if(op.nol==null)op.nol=1;return s.cap(x1,y1,x2,y2,r,c,null,op)}
function LS(s,p,r,c,op){for(var i=0;i+3<p.length;i+=2)LN(s,p[i],p[i+1],p[i+2],p[i+3],r,c,op&&{on:op.on,onm:op.onm,nol:op.nol});return s}
function FX(s,x,y,w,h,c,op){op=op||{};op.fx=1;op.nol=1;return s.rect(x,y,w,h,c,null,op)}
function rot(cx,cy,a){var c=cos(a),n=sin(a);return function(x,y){return[cx+x*c-y*n,cy+x*n+y*c]}}
function pts(r,l){var o=[];for(var i=0;i<l.length;i+=2){var q=r(l[i],l[i+1]);o.push(q[0],q[1])}return o}
/* pluma en filo: mitad base, mitad sombra y punta de acento */
function PU(s,x,y,a,L,w,m,m2,b){var c=cos(a),n=sin(a),ls=(-n*-.62+c*-.7)>0,ex=x+c*L,ey=y+n*L,bb=[Math.min(x,ex)-w-1,Math.min(y,ey)-w-1,Math.max(x,ex)+w+1,Math.max(y,ey)+w+1],B=b||0;
 function u(X,Y){return((X-x)*c+(Y-y)*n)/L}function v(X,Y){return-(X-x)*n+(Y-y)*c}
 function in_(X,Y){var q=u(X,Y);if(q<0||q>1)return false;return ab(v(X,Y))<=w*(q<.62?.42+.58*q/.62:(1-q)/.38)}
 function tn(X,Y){return cl(((v(X,Y)>0)===ls?2:0)+B,0,4)}
 s.fill(in_,bb,m,tn);if(m2)s.fill(function(X,Y){return in_(X,Y)&&u(X,Y)>.66+ab(v(X,Y))/w*.16},bb,m2,function(X,Y){return tn(X,Y)?3:1},{on:1,nocast:1});return s}
/* ojo que brilla: cuenca, iris de color, centro casi blanco y párpado que actúa */
function OJ(s,x,y,r,c,p,d,ry){var e=p.eye;x=rd(x);y=rd(y);ry=ry||r;
 if(e==="c"){FX(s,x-r,y,r*2,1,PX.ramp(c)[0]);return}
 s.ell(x,y,r,e==="t"?ry*.6:ry,c,flat(e==="t"?1:3),{nol:1});
 if(e==="t"){FX(s,x-r,y-ry,r*2,ry*.9,K,{on:1});FX(s,x-r*.4,y,r*.8,1,PX.ramp(c)[3]);return}
 s.rect(x-1+(p.lk||0),y-(r>2.8?1.5:1),2,r>2.8?3:2,"#fffbe8",null,{fx:1,nol:1});
 if(e==="m"){var q=d||1;s.poly([x-r-1,y-ry-1.5,x+r+1,y-ry-1.5,x+r+1,q>0?y-ry*.1:y-ry*1.05,x-r-1,q>0?y-ry*1.05:y-ry*.1],K,null,{fx:1,nol:1,on:1})}}
/* rayo quebrado: dos pasadas, color y centro blanco */
function RY(s,x1,y1,x2,y2,k,c,r){var n=Math.max(3,rd(Math.hypot(x2-x1,y2-y1)/7)),px=x1,py=y1,q=[px,py];for(var i=1;i<=n;i++){var u=i/n;px=x1+(x2-x1)*u+(i<n?((i*7+k*5)%9)-4:0);py=y1+(y2-y1)*u+(i<n?((i*5+k*3)%9)-4:0);q.push(px,py)}LS(s,q,r||1.1,c);LS(s,q,.4,"#ffffff")}
/* cambia un material por otro donde fn lo pida, sin perder la luz que ya tenía */
function TELA(s,m,m2,fn){for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){var i=y*s.w+x;if(s.m[i]===m&&!s.c[i]&&fn(x-s.ox,y-s.oy))s.m[i]=m2}}
/* llama de tres tonos */
function FU(s,x,y,h,w,c1,c2,c3,sw){sw=sw||0;s.poly([x-w,y,x-w*.9,y-h*.35,x-w*.35+sw*.4,y-h*.6,x+sw,y-h,x+w*.45+sw*.5,y-h*.55,x+w*.95,y-h*.3,x+w,y],c1,flat(2),{nol:1});s.poly([x-w*.6,y,x-w*.5,y-h*.3,x+sw*.7,y-h*.72,x+w*.5,y-h*.28,x+w*.6,y],c2,flat(3),{nol:1});s.poly([x-w*.3,y,x+sw*.4,y-h*.42,x+w*.3,y],c3,flat(4),{nol:1})}
/* ---------- poses ---------- */
var NF={idle:8,run:6,tele:4,hit:3,tired:4,trans:4};
function pose(st,f,ph){var n=st==="idle"?6:NF[st],g=st==="idle"?f%6:f,a=g/n*TAU,p={st:st,f:g,ph:ph,a:a,s:sin(a),c:cos(a),x:0,y:0,k:0,eye:"n",sh:0,lk:0,roar:0,hit:0,tl:0,td:0,run:0};
 if(st==="idle"){p.y=rd(.9-.9*cos(a));p.eye=f>=6?"c":"n"}
 else if(st==="run"){p.run=1;p.y=-rd(ab(sin(a))*2);p.x=2;p.lk=1}
 else if(st==="tele"){p.tl=1;p.k=[.5,1,1,1][f];p.x=-rd(5*p.k);p.y=rd(3*p.k);p.sh=f>1?(f===2?-1:1):0;p.x+=p.sh;p.eye="m"}
 else if(st==="hit"){p.hit=1;p.x=[8,7,5][f];p.y=[-1,0,0][f];p.eye="m";p.k=[1,.8,.6][f];p.lk=1}
 else if(st==="tired"){p.td=1;p.y=4+rd(1-1*cos(a));p.eye="t"}
 else if(st==="trans"){if(f<2){p.tl=1;p.k=1;p.y=4;p.x=f?1:-1;p.sh=p.x;p.eye=f?"m":"c"}else{p.hit=1;p.roar=1;p.k=1;p.y=-2;p.x=f===2?-1:1;p.eye="m"}}
 return p}
var MX=8,MY=4;
var PD=null;
function mk(id,st,f,ph,poco){var m=M[id],k=id+"|"+st+f+"|"+ph;if(C[k])return C[k];
 var dp=st==="trans"&&f<2?Math.max(1,ph-1):ph,s,p;if(PD&&PD.k===k){s=PD.s;p=PD.p;PD=null}else{s=new PX.S(m.w+MX*2,m.h+MY,m.pal[dp-1]);p=PX.tween(pose,st,f,dp,st==="idle"?6:NF[st],{fin:st==="hit"?"idle":0});s.tx=N.TEXJ&&N.TEXJ[id];s.gk=id+dp;s.sub=st==="idle"||st==="run"||st==="tired"?sin(p.a||0)*.34:0;s.ox=MX+(m.ox||0);s.oy=MY;m.draw(s,p);if(poco){PD={k:k,s:s,p:p};return null}}
 var cv=s.render({rim:m.rim[dp-1]});if(m.al)alfa(s,cv,m.al,p);if(!s.tx)limpia(cv,id+dp);else cv._rel=1;if(st==="trans"&&f<2)quema(cv,m.neo[ph-1],f);return C[k]=mark(cv,k)}
function mark(cv,k){cv._ak="4"+k;cv._j4=1;return cv}
function alfa(s,cv,fn,p){var g=cv.getContext("2d"),im=g.getImageData(0,0,s.w,s.h),d=im.data,i,q;for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){i=y*s.w+x;if(!s.m[i])continue;q=fn(s.m[i],x-s.ox,y-s.oy,p);if(q!=null&&q<1)d[i*4+3]=rd(255*q)}g.putImageData(im,0,0)}
/* paleta corta y estable: cada tono raro se junta con el más parecido que ya usa ese jefe en esa fase (sin parpadeos entre cuadros) */
var PAL={};function limpia(cv,k){var g=cv.getContext("2d"),im=g.getImageData(0,0,cv.width,cv.height),d=im.data,P=PAL[k]||(PAL[k]={L:[],m:{}}),n={},i,c,o;for(i=0;i<d.length;i+=4)if(d[i+3]){c=d[i]<<16|d[i+1]<<8|d[i+2];if(P.m[c]===undefined)n[c]=(n[c]||0)+1}
 Object.keys(n).sort(function(a,b){return n[b]-n[a]||a-b}).forEach(function(q){q=+q;var r=q>>16,e=q>>8&255,b=q&255,bd=1e9,bi=-1;P.L.forEach(function(z){var x=(z>>16)-r,y=(z>>8&255)-e,w=(z&255)-b,s=x*x*.9+y*y*1.5+w*w*.6;if(s<bd){bd=s;bi=z}});if(bd<900)P.m[q]=bi;else{P.L.push(q);P.m[q]=q}});
 for(i=0;i<d.length;i+=4)if(d[i+3]){c=d[i]<<16|d[i+1]<<8|d[i+2];o=P.m[c];if(o!==c){d[i]=o>>16;d[i+1]=o>>8&255;d[i+2]=o&255}}g.putImageData(im,0,0)}
/* cambio de fase: el cuerpo viejo se quiebra en renglones de luz */
function quema(cv,c,f){var w=cv.width,h=cv.height,g=cv.getContext("2d"),im=g.getImageData(0,0,w,h),d=im.data,n=parseInt(c.slice(1),16),r=n>>16&255,gg=n>>8&255,b=n&255;for(var y=0;y<h;y++){var z=((y*37+f*19)%23)/23,on=z<(f?.5:.22);for(var x=0;x<w;x++){var i=(y*w+x)*4;if(d[i+3]<30)continue;var bd=x===0||x===w-1||y===0||y===h-1||d[i-1]<30||d[i+7]<30||d[i-w*4+3]<30||(y<h-1&&d[i+w*4+3]<30);if(bd||on){var u=bd?1:.6;d[i]+=(r-d[i])*u;d[i+1]+=(gg-d[i+1])*u;d[i+2]+=(b-d[i+2])*u}}}g.putImageData(im,0,0)}
/* ======================= EL AJOLOTE KAIJU ======================= */
/* branquia emplumada: tallo curvo con filamentos a los dos lados */
function branquia(s,x,y,a,L,r,cu,m,ml){var n=8,q=[x,y,r],px=x,py=y,an=a,i;for(i=1;i<=n;i++){an+=cu/n;px+=cos(an)*L/n;py+=sin(an)*L/n;q.push(px,py,r*(1-i/n*.72))}
 for(i=1;i<=n;i++){var u=i/n,X=q[i*3],Y=q[i*3+1],ax=a+cu*u,fl=L*.27*(.55+.6*sin(u*PI*.8));[-1,1].forEach(function(d){var b=ax+d*(1.15-u*.5);T(s,X,Y,X+cos(b)*fl,Y+sin(b)*fl,1.7,.75,i%2?ml:m,.2)})}
 TB(s,q,m,.12);return s}
function garra(s,x,y,a,n,L,m,r,sp){r=r||6;sp=sp||.42;for(var i=0;i<n;i++){var b=a+(i-(n-1)/2)*sp,x1=x+cos(b)*r*.7,y1=y+sin(b)*r*.7,x2=x+cos(b)*(r*.7+L),y2=y+sin(b)*(r*.7+L);T(s,x1,y1,x2,y2,r*.42,r*.34,m,.08);T(s,x2,y2,x2+cos(b+.12)*L*.8,y2+sin(b+.12)*L*.8,r*.32,.35,"ga",.25)}E(s,x,y,r,r*.92,m,.15)}
function lirio(s,x,y,k,fl){for(var i=0;i<3;i++)LN(s,x-3+i*3,y+2,x-4+i*4+k,y+8+(i%2)*4,.6,"#1c6a4a");E(s,x-6*fl,y+1,6,3.4,"ve",.05);E(s,x+6*fl,y,7,3.6,"ve",.2);E(s,x,y-1,4,3.2,"ve",.35);for(i=0;i<5;i++){var a=-PI/2+(i-2)*.62;T(s,x,y-4,x+cos(a)*5,y-5+sin(a)*5,1.8,1.3,"fl",i<2?.35:.1)}s.rect(x-1,y-7,2,2,"#ffe14a",null,{fx:1,nol:1})}
M.ajolote={w:170,ox:6,h:134,eh:134,face:[97,56],rim:["#2cf5ff","#ffe14a","#ff4fd8"],neo:["#ff4fa0","#3dffb0","#2cf5ff"],
 pal:[{pi:"#bc4a94",pz:"#ff4f9e",ba:"#e8a89e",gi:"#d81f6e",gl:"#ff5fae",ga:"#fff0d8",bo:"#260a2c",le:"#ff4f7a",ve:"#1f8f56",fl:"#c88cff",ag:"#1f7ad0",av:"#a8286e",pl:"#5a8a86"},
  {pi:"#a04474",pz:"#ff7a3a",ba:"#d8967e",gi:"#e0381f",gl:"#ff9a2f",ga:"#fff0d8",bo:"#260a20",le:"#ff4f5a",ve:"#1f8f56",fl:"#ffcf4a",ag:"#1f7ad0",av:"#a83a2a",pl:"#2a9a80"},
  {pi:"#3c50bc",pz:"#22e0f8",ba:"#3f8ad0",gi:"#12b8e0",gl:"#8ffcff",ga:"#eafcff",bo:"#080c30",le:"#ff4fd8",ve:"#1f6a68",fl:"#ff4fd8",ag:"#1c46b8",av:"#1f9ac8",pl:"#2a2c66"}],
 al:function(m){return m==="ag"?.88:m==="av"?.8:null},
 draw:function(s,p){var x=p.x,y=p.y,ph=p.ph,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,i,k,l=p.run?p.s*6:0,br=p.st==="idle"?p.c*-.8:0,c=70+x*.6;
  var hx=88+x*1.15+(td?3:ro?-4:tl?-3:0),hy=(ph===3?55:52)+y*1.1+(td?13:ro?-9:tl?6:hit?4:0),jw=ro?14:hit?13:td?8:tl?1:6+p.s;
  var gk=ph===3?1.42:ph===2?1.22:1.2,fl=tl?.34*p.k:hit?-.12:td?-.55:0,ng=ph===3?4:3,ts=p.s*3+(tl?-8*p.k:0);
  /* charco del canal: ondas en óvalo */
  function charco(X,Y){var dx=(X-c-2)/62,dy=(Y-126.5)/8,d=Math.sqrt(dx*dx+dy*dy)*3.4-p.f/6;d-=Math.floor(d);return d<.16?4:d<.34?3:d>.8?1:2}
  s.ell(c+2,126.5,62,7.6,"ag",charco);
  /* cresta del lomo */
  var lomo=[[c-20,58,-2.2],[c-29,70,-2.6],[c-33,83,-2.95],[c-33,97,3.1],[c-40,107,-2.7]];
  if(ph===3){s.poly([c-2,46+y,c-14,28+y,c-24,40+y,c-38,34+y,c-40,52+y,c-54,54+y,c-49,72+y,c-60,82+y,c-48,94+y,c-22,104+y,c-14,60+y],"av",function(X,Y){return((rd(X*.8+Y*.35)%6)+6)%6<1?1:X<c-34?3:2});lomo.forEach(function(q,j){LN(s,q[0]+6,q[1]+y+4,q[0]+cos(q[2])*[22,24,20,15,6][j],q[1]+y+sin(q[2])*[22,24,20,15,6][j],.9,"#d8ffff",{on:1})})}
  else lomo.forEach(function(q,j){var L=ph===2?[17,20,19,15,12][j]:8,w=ph===2?6.5:5;q=[q[0]+3,q[1]+y,q[2]];s.poly([q[0]+cos(q[2]-1.57)*w,q[1]+sin(q[2]-1.57)*w,q[0]+cos(q[2]-.2)*L,q[1]+sin(q[2]-.2)*L,q[0]+cos(q[2]+1.57)*w,q[1]+sin(q[2]+1.57)*w],ph===2?"pl":"av",flat(j<3?3:2))});
  /* cola con aleta */
  var up=ph===3?16:0,co=CV([c-14,104+y,16,38,117,13,20,111-up*.3,9,10,96+ts*.6-up,6,13,82+ts-up,3]),ca=co.slice();for(i=0;i<ca.length;i+=3){k=i/ca.length;ca[i]-=2+k*3;ca[i+1]-=3+4*sin(k*PI);ca[i+2]+=3+5*k}
  TB(s,ca,"av",0);for(i=9;i<ca.length-3;i+=6)LN(s,co[i],co[i+1],ca[i]-ca[i+2]*.7,ca[i+1]-ca[i+2]*.6,.6,ph===3?"#eaffff":"#ffc2dc",{onm:["av"]});TB(s,co,"pi",.02);
  for(i=6;i<co.length-6;i+=9)s.ell(co[i],co[i+1]-co[i+2]*.35,3.6,2.4,"pz",flat(ph===3?4:2),{onm:["pi"],nol:1});
  if(ph===2)[[34,106],[21,101]].forEach(function(q){PL(s,[q[0]-8,q[1]+2,q[0]-5,q[1]-9,q[0]+3,q[1]-5,q[0]+8,q[1]+5],"pl",.15)});
  /* branquias: tres por lado, como corona */
  for(i=0;i<ng;i++){k=i-(ng-1)/2;var al=-2.62+k*(ph===3?.5:.46)-fl*(1-i*.2)+p.s*.05*(i+1)*.6;branquia(s,hx-22,hy-2+i*-3+4,al,(34-ab(k)*3)*gk,4.4,-.5-(td?.7:0)+p.c*.09,"gi","gl");
   var ar=-.52-k*(ph===3?.46:.42)+fl*(1-i*.2)-p.s*.05*(i+1)*.6;branquia(s,hx+25,hy-6-i*-1,ar,(27-ab(k)*3)*gk,3.8,.5+(td?.7:0)-p.c*.09,"gi","gl")}
  /* brazo y pierna del otro lado */
  var fx=hit?(ro?c+52:c+56):tl?c+46:td?c+40:c+50+p.s,fy=(ro?44:hit?86:tl?74:td?116:90)+y;T(s,c+20,76+y,c+36,(ro?74:td?98:92)+y,12,9,"pi",-.28);T(s,c+36,(ro?74:td?98:92)+y,fx,fy,8.6,6.4,"pi",-.2);garra(s,fx,fy,ro?-1.1:td?1.2:.1,4,ph===3?7:6,"pi",6.2);
  T(s,c+17,106+y*.5,c+25+l,120,14,10.5,"pi",-.3);T(s,c+23+l,126,c+35+l,127,6,5,"pi",-.15);for(i=0;i<3;i++)T(s,c+36+l,124.5+i*1.8,c+42+l,126+i*1.6,1.8,.6,"ga",.2);
  /* torso ancho: joroba, pecho y panza */
  E(s,c-6,76+y,30+br,25,"pi",.06);E(s,c+1,95+y,33+br,31,"pi",.02);
  s.ell(c+13,97+y,20+br,27,"ba",sph(c+10,94+y,25,31,.02),{onm:["pi"]});
  for(i=0;i<5;i++)LS(s,[c-5,86+i*8+y,c+6,89.5+i*8+y,c+20,89+i*8+y,c+31,85+i*8+y],.55,ph===3?"#8ff4ff":"#6a3450",{onm:["ba"]});
  if(ph===3)for(i=0;i<4;i++)s.ell(c+12,85+i*9+y,3.4-i*.3,2.4,"#d8ffff",flat(4),{on:1,nol:1});
  [[-24,72,5,3.4],[-14,63,4,2.6],[-27,88,3.6,4.4],[-17,83,3,2.4],[-22,104,4.4,3],[-9,74,2.4,2]].forEach(function(q,j){s.ell(c+q[0],q[1]+y,q[2],q[3],"pz",flat(ph===3?4:2),{onm:["pi"],nol:1});if(ph===3)s.ell(c+q[0],q[1]+y,q[2]*.45,q[3]*.45,"#ffffff",flat(4),{on:1,nol:1})});
  LS(s,[c-31,66+y,c-26,59+y,c-19,55+y],.9,ph===3?"#5a7ad8":"#a05a98",{onm:["pi"]});
  /* placas de piedra de chinampa */
  if(ph===2){[[c-16,64,17,11],[c-25,80,14,10],[c-26,95,12,9]].forEach(function(q){var X=q[0],Y=q[1]+y;PL(s,[X-q[2],Y+3,X-q[2]*.7,Y-q[3]*.8,X+q[2]*.1,Y-q[3]*1.15,X+q[2]*.95,Y-q[3]*.2,X+q[2]*.7,Y+q[3]*.75,X-q[2]*.3,Y+q[3]*.9],"pl",.14);LS(s,[X-q[2]*.5,Y-1,X,Y-q[3]*.45,X+q[2]*.45,Y,X,Y+q[3]*.35,X-q[2]*.5,Y-1],.55,"#ffe14a",{on:1})})}
  /* pierna de enfrente */
  E(s,c-13,110+y*.5,18,16,"pi",.12);T(s,c-13,114,c-11-l,121,12.5,11.5,"pi",.06);T(s,c-13-l,126,c+4-l,127,7,5.6,"pi",.12);for(i=0;i<3;i++)T(s,c+5-l,124+i*2,c+12-l,125.6+i*1.8,2,.6,"ga",.25);s.ell(c-19,107+y*.5,4,3,"pz",flat(ph===3?4:2),{onm:["pi"],nol:1});
  /* cabeza ancha: quijada, garganta encendida, dientes y cráneo */
  T(s,c+8,70+y,hx-2,hy+8,22,20,"pi",.02);
  E(s,hx+4,hy+16+jw,27,10.5,"pi",-.05);s.ell(hx+6,hy+19+jw,20,7,"ba",sph(hx+4,hy+17+jw,22,9,-.05),{onm:["pi"]});
  s.ell(hx+5,hy+12+jw*.5,26,4+jw*.72,"bo",flat(1),{nol:1});if(jw>2){s.ell(hx+6,hy+14+jw*.75,17,2+jw*.34,"le",sph(hx+4,hy+12+jw*.7,18,6,.1),{onm:["bo"],nol:1});if(hit)s.ell(hx+6,hy+12+jw*.45,10,jw*.33,ph===3?"#8ffcff":"#9ff0ff",flat(4),{onm:["bo","le"],nol:1})}
  for(i=0;i<7;i++){k=(i-3)/3.4;s.poly([hx+5+k*24-2,hy+15+jw-k*k*4,hx+5+k*24+2,hy+15+jw-k*k*4,hx+5+k*24,hy+10.4+jw-k*k*4],"ga",flat(3),{nol:1})}
  E(s,hx,hy-1,30,19.5,"pi",.12,{ink:"cb"});E(s,hx+5,hy+5,32,11.5,"pi",.08,{ink:"cb"});
  for(i=0;i<9;i++){k=(i-4)/4.3;var tw_=i===2||i===6?5.4:3.4;s.poly([hx+5+k*28-2,hy+14.6-k*k*6,hx+5+k*28+2.2,hy+14.6-k*k*6,hx+5+k*28,hy+14.6-k*k*6+tw_],"ga",flat(4),{nol:1})}
  LS(s,[hx-26,hy+8,hx-14,hy+13.6,hx+5,hy+16,hx+23,hy+13.6,hx+35,hy+7],.6,PX.ramp(s.hex("pi"))[0],{onm:["pi"]});
  s.dots([hx+12,hy+4,hx+13,hy+4,hx+18,hy+4,hx+19,hy+4],"bo",1,1);
  [[-17,-9,4.6,3],[-6,-14,3.6,2.2],[7,-13,3,1.9],[-24,1,2.8,2.4],[19,-10,2.4,1.6]].forEach(function(q){s.ell(hx+q[0],hy+q[1],q[2],q[3],"pz",flat(ph===3?4:2),{onm:["pi"],nol:1})});
  LS(s,[hx-19,hy-13,hx-13,hy-17,hx-5,hy-19],.8,ph===3?"#5a7ad8":"#a05a98",{onm:["pi"]});
  /* ojos chicos, hundidos y con luz bajo el arco de la ceja */
  var ec=["#7dfcff","#ffe14a","#ff4fd8"][ph-1];[[-10,-1,6.2,5.4,1],[21,-2,5,4.8,-1]].forEach(function(q){s.ell(hx+q[0],hy+q[1],q[2]+1,q[3]+1,"bo",flat(0),{nol:1});OJ(s,hx+q[0],hy+q[1],q[2]-1.6,ec,p,q[4],q[3]-1.4)});
  T(s,hx-19,hy-8,hx-3,hy-4.6+(tl||hit?1.4:0),2.6,2.2,"pi",.4);T(s,hx+29,hy-8.4,hx+15,hy-5+(tl||hit?1.4:0),2.2,2,"pi",.2);
  if(ph===2){T(s,hx-10,hy-15,hx-17,hy-31,4.4,.6,"pl",.25);T(s,hx+14,hy-15,hx+23,hy-29,4,.6,"pl",.15);PL(s,[hx-19,hy-12,hx-10,hy-20,hx+4,hy-23,hx+17,hy-18,hx+22,hy-10,hx+9,hy-6,hx+5,hy-1,hx+1,hy-6,hx-9,hy-6],"pl",.2);T(s,hx+4,hy-17,hx+7,hy-38,5,.6,"pl",.3);LS(s,[hx-8,hy-12,hx+4,hy-10,hx+12,hy-13],.55,"#ffe14a",{onm:["pl"]})}
  /* lirios y raíces que trae encima */
  if(ph<3){if(ph===1){lirio(s,hx-3,hy-19,p.s,1);lirio(s,c-21,56+y,p.s,-1)}}
  /* brazo de enfrente */
  var ex=tl?c-36:hit?(ro?c-36:c+10):td?c-24:c-24,ey=(tl?74:ro?68:hit?92:98)+y,gx=tl?c-30:hit?(ro?c-46:c+48):td?c-8:c+2+p.s*1.5,gy=(tl?50:ro?42:hit?100:td?118:104)+y,IK={ink:"br"};
  PU(s,ex+3,ey-2,tl||ro?2.7:2.5,15+ph*3,6,"av","av",0);
  T(s,c-20,77+y,ex,ey,13.5,10.5,"pi",.14,IK);T(s,ex,ey,gx-2,gy,10.5,7,"pi",.12,IK);
  [[.35,3.4,2.6],[.7,2.6,2]].forEach(function(q){s.ell(ex+(gx-ex)*q[0]-2,ey+(gy-ey)*q[0]-3,q[1],q[2],"pz",flat(ph===3?4:2),{onm:["pi"],nol:1})});
  garra(s,gx,gy,tl?-1.2:ro?-2:hit?.05:td?.7:.45,4,ph===3?8:7.4,"pi",7.4,.5);s.ell(c-25,82+y,4.4,3.6,"pz",flat(ph===3?4:2),{onm:["pi"],nol:1});LS(s,[c-31,77+y,c-28,70+y,c-22,65+y],.8,ph===3?"#5a7ad8":"#a05a98",{onm:["pi"]});
  if(ph===2){[[-27,66,-2.5,22],[-19,62,-1.95,24],[-32,74,-2.95,17]].forEach(function(q){T(s,c+q[0],q[1]+y,c+q[0]+cos(q[2])*q[3],q[1]+y+sin(q[2])*q[3],5.4,.6,"pl",.25)});PL(s,[c-37,82+y,c-35,68+y,c-22,60+y,c-8,67+y,c-7,79+y,c-21,85+y],"pl",.22,{ink:"pl"});LS(s,[c-31,77+y,c-22,70+y,c-13,76+y],.6,"#ffe14a",{onm:["pl"]});s.ell(c-22,76+y,2.6,2.6,"#ffe14a",flat(4),{onm:["pl"],nol:1})}
  if(hit&&!ro)for(i=0;i<3;i++)LS(s,[gx-20+i*3,gy-26+i*4,gx+4+i*2,gy-20+i*5,gx+15,gy-4+i*4],.7,i%2?"#ffffff":p.ph===3?"#2cf5ff":"#ffb8d8");
  /* crestas de agua al frente */
  s.fill(function(X,Y){var u=(X-c-2)/54;if(u*u>1)return false;var e=Math.sqrt(1-u*u),top=126.5+sin(X*.33+p.a)*1.4;return Y>top&&Y<126+7*e},[0,118,158,134],"ag",function(X,Y){var top=126.5+sin(X*.33+p.a)*1.4;return Y<top+1.2?4:charco(X,Y)});
  lirio(s,c-38,128,p.s,1);if(ph>1)lirio(s,c+46,130,-p.s,1);
  [[-40,8],[-12,2],[30,5],[52,9]].forEach(function(q,j){var z=((p.f/6+j*.27)%1);s.rect(c+q[0],112+q[1]+z*14,1.2,2.6,ph===3?"#8ff4ff":"#bfeaff",null,{fx:1,nol:1})});
  if(ph===3)for(i=0;i<7;i++){k=((i*.37+p.f/6)%1);s.dot(c-50+i*17,112-k*70+(i%3)*8,i%2?"#d8ffff":"#ff9af0",4,1)}
  if(td)LS(s,[hx+14,hy+18+jw,hx+15,hy+24+jw],1.6,"#ff8aa0")}};


/* ======================= NEONIA.EXE ======================= */
/* resplandor de picos en una sola pasada: mitad con luz, mitad en sombra */
function RSP(s,x,y,R0,L1,L2,n,m,a0,a1,sk,sy){sy=sy||1;var R=Math.max(L1,L2);return s.fill(function(X,Y){var dx=X-x,dy=(Y-y)/sy,r=Math.sqrt(dx*dx+dy*dy);if(r<R0||r>R)return false;var t=(Math.atan2(dy,dx)-a0);t=((t%TAU)+TAU)%TAU;if(t>a1-a0)return false;t=t/(a1-a0)*n;var i=Math.floor(t),q=sk?sk(i):1;if(!q)return false;var u=ab(t-i-.5)*2,z=(i%2?L1:L2)*q-R0;if(z<3)return false;var v=(r-R0)/z;return v<1&&u<(1-v)*.96},[x-R,y-R*sy,x+R,y+R*sy],m,function(X,Y){var dx=X-x,dy=(Y-y)/sy,r=Math.sqrt(dx*dx+dy*dy),t=(((Math.atan2(dy,dx)-a0)%TAU+TAU)%TAU)/(a1-a0)*n,f=t-Math.floor(t);return cl((f<.42?3:f<.6?4:1)+(r<R0+5?-1:0),0,4)})}
/* ventana en perspectiva: marco con bisel, barra de título con botones, fondo con renglones de código */
function VQ(s,q,o){o=o||{};function P(u,v){var ax=q[0]+(q[2]-q[0])*u,ay=q[1]+(q[3]-q[1])*u,bx=q[6]+(q[4]-q[6])*u,by=q[7]+(q[5]-q[7])*u;return[ax+(bx-ax)*v,ay+(by-ay)*v]}
 function Q(a,b,c,d){return P(a,b).concat(P(c,b),P(c,d),P(a,d))}function L(a,b,c,d,r,k){var z=P(a,b),y=P(c,d);LN(s,z[0],z[1],y[0],y[1],r,k,{on:1})}
 var w=Math.hypot(q[2]-q[0],q[3]-q[1]),h=Math.hypot(q[6]-q[0],q[7]-q[1]),b=o.b||2.4,bu=b/w,bv=b/h,th=(o.th||6)/h,mm=o.m||"mr",R=PX.ramp(s.hex(mm)),i;
 s.poly(q,mm,flat(2),{ink:o.ink||"v"});L(0,1,0,0,.8,R[4]);L(0,0,1,0,.8,R[4]);L(1,0,1,1,.8,R[1]);L(1,1,0,1,.8,R[0]);
 var tq=Q(bu,bv,1-bu,th+bv),tx=(tq[0]+tq[2])/2;s.poly(tq,o.t||"ti",function(X){return X<tx-w*.15?3:X<tx+w*.25?2:1},{on:1,nocast:1});
 for(i=0;i<3;i++){var z=P(1-bu*1.4-(i*3.4+1.6)/w,bv+th*.5);FX(s,z[0]-1,z[1]-1,2,2,["#ff4a5a","#f4f0ff","#f4f0ff"][i],{on:1})}L(bu*1.6,bv+th*.5,bu*1.6+.3,bv+th*.5,.5,"#fff0ff");
 s.poly(Q(bu,th+bv*1.6,1-bu,1-bv),o.fd||"fd",function(X,Y){return(rd(Y)%3)===0?0:1},{on:1,nocast:1});
 if(o.c)for(i=0;i<o.n;i++){var v=th+bv*1.6+(i+1)*(1-th-bv*3)/(o.n+1),l=.18+((i*37+(o.k||0)*13)%50)/90;L(.14+(i%3)*.06,v,.14+(i%3)*.06+l,v,.5,i%3===1?o.c2||o.c:o.c)}return P}
/* mano flotante de placas: base, dedos de dos falanges y uñas de luz */
function MANO(s,x,y,a,d,ab_,m,nc,k,rg){k=k||1;for(var i=0;i<4;i++){var b=a+(i-1.5)*(.2+ab_*.24),bx=x+cos(b)*8*k,by=y+sin(b)*8*k,l=(i===0||i===3?8:10)*k,cu=(1-ab_)*.95*d,jx=bx+cos(b)*l,jy=by+sin(b)*l,ex=jx+cos(b+cu)*l*.85,ey=jy+sin(b+cu)*l*.85,ux=ex+cos(b+cu*1.5)*7*k,uy=ey+sin(b+cu*1.5)*7*k,IK={ink:"d"+i};
  T(s,bx,by,jx,jy,3.5*k,3.1*k,m,.05,IK);T(s,jx,jy,ex,ey,3.1*k,2.6*k,m,.16,IK);T(s,ex,ey,ux,uy,2.2*k,.5,rg||"un",.3);s.ell(jx,jy,1.4*k,1.4*k,nc,flat(4),{on:1,nol:1})}
 var t=a-d*1.75,tx=x+cos(t)*7*k,ty=y+sin(t)*7*k,t2=t+d*(.5+(1-ab_)*.5);T(s,tx,ty,tx+cos(t2)*8*k,ty+sin(t2)*8*k,3.4*k,2.6*k,m,.1,{ink:"p"});T(s,tx+cos(t2)*8*k,ty+sin(t2)*8*k,tx+cos(t2+d*.4)*14*k,ty+sin(t2+d*.4)*14*k,2.1*k,.5,rg||"un",.3);
 E(s,x,y,9.6*k,9*k,m,.12,{ink:"pa"});var q=rot(x,y,a);s.poly(pts(q,[-6*k,-6*k,2*k,-7*k,5*k,0,2*k,7*k,-6*k,6*k]),m,flat(3),{on:1,nocast:1});s.ell(x,y,3.6*k,3.6*k,"fd",flat(0),{nol:1});s.ell(x,y,2.3*k,2.3*k,nc,flat(4),{nol:1});
 var w1=q(-9*k,0),w2=q(-15*k,0);T(s,w1[0],w1[1],w2[0],w2[1],5*k,6.4*k,m,-.05,{ink:"mu"});var w3=q(-13*k,-5*k),w4=q(-13*k,5*k);LN(s,w3[0],w3[1],w4[0],w4[1],.8,nc,{on:1})}
/* ojo central: globo, venas de circuito, iris por sectores, pupila en rombo y párpados de cortina */
function OJOTE(s,x,y,r,op,lx,ly,p,o){var i,a;s.ell(x,y,r+2.4,r+1.8,"fd",flat(0),{nol:1});ER(s,x,y,r,r*.94,"es",.1);
 for(i=0;i<9;i++){a=i/9*TAU+.3;var x1=x+cos(a)*r*.97,y1=y+sin(a)*r*.9,x2=x+cos(a)*r*.76,y2=y+sin(a)*r*.7;LS(s,[x1,y1,x2,y2,x2+(i%2?3:-3),y2+(i%3?1:-1)],.5,o.ve,{onm:["es"]})}
 var X=x+lx,Y=y+ly,ri=r*.6;s.ell(X,Y,ri+1.4,ri+1.4,"fd",flat(0),{on:1,nol:1});s.fill(function(u,v){var q=u-X,w=v-Y;return q*q+w*w<=ri*ri},[X-ri,Y-ri,X+ri,Y+ri],"ir",function(u,v){var q=u-X,w=v-Y,d=Math.sqrt(q*q+w*w)/ri,z=Math.floor((Math.atan2(w,q)/TAU+1)*14)%2;return d>.82?1:d>.56?(z?3:2):4},{on:1,nol:1});
 s.poly([X,Y-ri*.62,X+ri*.36,Y,X,Y+ri*.62,X-ri*.36,Y],"#160a24",null,{fx:1,on:1,nol:1});FX(s,X-ri*.55,Y-ri*.6,Math.max(2,r*.16),Math.max(2,r*.16),"#ffffff",{on:1});FX(s,X+ri*.3,Y+ri*.35,1.6,1.6,"#ffffff",{on:1});if(o.br)s.ell(X,Y,ri*.2,ri*.5,"#ffffff",flat(4),{on:1,nol:1});
 var c1=y-r+(1-op)*r*1.02,dv=r*.3;function lid(u){return c1+dv*(1-ab(u-x)/r)}
 s.fill(function(u,v){var q=(u-x)/(r+1.2),w=(v-y)/(r*.94+1.2);return q*q+w*w<=1&&v<lid(u)},[x-r-2,y-r-2,x+r+2,y+r],"li",function(u,v){var z=lid(u)-v;return z<1.6?0:((rd(z)%4)===0?1:u<x-r*.2?3:2)},{on:1,nocast:1});
 s.fill(function(u,v){var q=(u-x)/(r+1.2),w=(v-y)/(r*.94+1.2);return q*q+w*w<=1&&v>y+r*(.94-(1-op)*.92)},[x-r-2,y-2,x+r+2,y+r+2],"li",function(u,v){return(rd(v)%4)===0?0:1},{on:1,nocast:1})}
/* pedazos de los jefes que ya venciste */
function FRAG(s,k,x,y,a){var i;x=rd(x);y=rd(y);
 if(k===0){s.poly([x-5,y+5,x+5,y+5,x+1.4,y-6,x-1.4,y-6],"#ff7a1f",cyl(x,5,y-6,y+6,.1));FX(s,x-3,y-1,6,2,"#fff0e0",{on:1});RC(s,x-7,y+4,14,3,"#e0551a",.1)}
 else if(k===1){var q=[];for(i=0;i<14;i++){var b=i/14*TAU+a,r=i%2?3.6:8;q.push(x+cos(b)*r,y+sin(b)*r)}s.poly(q,"#ff4fb0",sph(x,y,9,9,.1));s.ell(x,y,3.6,3.6,"#ffd23c",flat(3),{nol:1})}
 else if(k===2){for(i=0;i<8;i++){b=i/8*TAU+a;T(s,x+cos(b)*4,y+sin(b)*4,x+cos(b)*7,y+sin(b)*7,1.7,1.6,"#a8b4d6",.1)}E(s,x,y,5.6,5.6,"#a8b4d6",.1);s.ell(x,y,2.2,2.2,"#1b1230",flat(0),{nol:1})}
 else if(k===3){PU(s,x-7,y+6,-.75,20,4,"#1fc9a0","#ffd23c",0)}
 else if(k===4){E(s,x,y,6,5.6,"#f2ead6",.1);RC(s,x-3,y+4,6,3,"#f2ead6",0);s.ell(x-2.4,y,1.8,2,"#2a1040",flat(0),{nol:1});s.ell(x+2.4,y,1.8,2,"#2a1040",flat(0),{nol:1});RC(s,x-8,y-6,16,2.4,"#6a35b8",.2);RC(s,x-4,y-11,8,6,"#6a35b8",.2)}
 else{E(s,x,y,6.4,7,"#e8304c",.1);s.poly([x-5,y-1,x-1,y+1,x-2,y+3,x-5,y+2],"#fff36b",flat(4),{nol:1});s.poly([x+5,y-1,x+1,y+1,x+2,y+3,x+5,y+2],"#fff36b",flat(4),{nol:1});s.poly([x-3,y-7,x,y-2,x+3,y-7],"#ffd23c",flat(3),{on:1,nol:1})}}
/* edificio con luces: cara clara, cara oscura, ventanas y antena */
function TORRE(s,x,w,y0,y1,m,t,k){RC(s,x,y0,w,y1-y0,m,.12,{ink:"t"+k});s.rect(x+w*.68,y0,w*.32,y1-y0,m,flat(0),{on:1,nocast:1});FX(s,x,y0,w,1,PX.ramp(s.hex(m))[4],{on:1});for(var j=0;j<Math.floor((y1-y0-3)/4);j++)for(var i=0;i<Math.floor((w-2)/3);i++){var z=(i*7+j*11+k*5+((j+k)%4===0?t:0))%5;if(z<3)FX(s,rd(x+1.6+i*3),rd(y0+3+j*4),1.6,2,z===0?"#ffe08a":z===1?"#7df4ff":"#4a78d8",{on:1})}}
M.neoniaexe={w:176,h:142,eh:142,fly:1,face:[88,72],rim:["#ff4fd8","#ff8a1f","#2cf5ff"],neo:["#ff4fd8","#ff3d4d","#2cf5ff"],
 pal:[{mr:"#6252a4",ti:"#e0389c",fd:"#1c1238",es:"#ece4f8",ir:"#f03aa0",li:"#43357c",or:"#f0b030",al:"#533c94",a2:"#3c2a70",ma:"#51418e",un:"#8ff4ff",ca:"#3a2f5c",ce:"#ff8a1f",cr:"#fff0d8",hu:"#f4f0ff"},
  {mr:"#833a5e",ti:"#ff5a2a",fd:"#24081c",es:"#f8e4d4",ir:"#ff4a1f",li:"#561f3a",or:"#e8342c",al:"#5a1a3a",a2:"#3a1028",ma:"#702a4a",un:"#ffd23c",ca:"#3a1a30",ce:"#ffd23c",cr:"#fff0d8",hu:"#fff0e0"},
  {mr:"#3a5cb8",ti:"#2cc8f0",fd:"#0a1238",es:"#eaf6ff",ir:"#f03aa0",li:"#2a468c",or:"#2cc8f0",al:"#2c4890",a2:"#223674",ma:"#33529e",un:"#8ff8ff",ca:"#20306a",ce:"#ff4fd8",cr:"#e0f0ff",hu:"#eaf6ff",f1:"#3a5eb4",f2:"#2a468c"}],
 draw:function(s,p){var ph=p.ph,x=p.x*.7,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,c=88+x,NC=["#2cf5ff","#ffd23c","#7dfcff"][ph-1],N2=["#ff4fd8","#ff5a2a","#ff4fd8"][ph-1],op=p.eye==="c"?.06:td?.36:tl?.6:hit?1:.84,lx=(p.lk?4:0)+(p.st==="idle"?[0,0,2,2,-2,-2][p.f|0]:0),pu=hit?6:tl?-7*p.k:td?-9:p.s*2,g=p.sh*2;
  /* cables que cuelgan */
  function cab(x0,y0,L,j,dx){var q=[x0,y0,2.6];for(var n=1;n<=4;n++){k=n/4;q.push(x0+dx*k+sin(a+j*1.3-k*2.4)*3.4*k-x*k*.6,y0+L*k,2.6-k*.9)}TB(s,q,"ca",.25);var n0=q.length-3;RC(s,q[n0]-2.6,q[n0+1]-1,5,5,"mr",.2);FX(s,q[n0]-1.8,q[n0+1]+4,1,3,"#dfe6ff");FX(s,q[n0]+.8,q[n0+1]+4,1,3,"#dfe6ff");if((p.f+j)%3===0)FX(s,q[n0]-.6,q[n0+1]+1,1.6,1.6,NC)}
  /* pedazos que giran: los de atrás */
  function orb(front){var n=[3,5,6][ph-1];for(var j=0;j<n;j++){var b=a/n+j*TAU/n+.5,sn=sin(b);if((sn>0)!==front)continue;var X=c+cos(b)*(72+pu*.4),Y=(ph===3?80:78)+y+sn*(front?44:46);FRAG(s,(j+ph-1)%6,cl(X,10,166),cl(Y,13,130),a+j)}}
  var hy=(tl?48-8*p.k:td?98:ro?46:hit?96:92+p.s*2)+y,hx=tl?64:ro?68:hit?56:td?58:62,ha=tl||ro?-1.57:hit?1.2:td?1.9:1.45,ho=tl?.85:ro?1:hit?1:td?.35:.5;
  function manos(kk,m,nc){MANO(s,c-hx,hy-(hit&&!ro?2:0),PI-ha,1,ho,m,nc,kk);MANO(s,c+hx+(hit&&!ro?4:0),hy+(p.c>0?1:0)+(hit&&!ro?4:0),ha,-1,ho,m,nc,kk)}
  if(ph===1){
   RSP(s,c,68+y,44,64+pu,76+pu,30,"or",PI*.86,PI*2.14,null,.92);
   s.fill(function(X,Y){var dx=X-c,dy=(Y-68-y)/.92,r=Math.sqrt(dx*dx+dy*dy);return r>41&&r<47.5&&dy<34},[c-48,20,c+48,104],"al",function(X,Y){var dx=X-c,dy=Y-68-y,t=Math.floor((Math.atan2(dy,dx)+a/6)/TAU*36);return((t%3)+3)%3===0?4:dx<-10?2:1});
   for(i=0;i<18;i++){k=i/18*TAU+a/6;if(sin(k)<.45)FX(s,c+cos(k)*44-1,68+y+sin(k)*40.5-1.5,(i%3?1:3),3,i%2?NC:N2,{on:1})}
   orb(false);for(i=0;i<7;i++)cab(c-36+i*12,120+y,[12,17,14,20,15,18,11][i]-(td?3:0),i,(i-3)*1.6);
   /* alas del tríptico */
   VQ(s,[c-61,58+y-g,c-44,50+y,c-44,104+y,c-61,100+y],{c:"#ff7ad0",c2:NC,n:7,k:p.f,m:"al",ink:"w1"});VQ(s,[c+44,50+y,c+61,58+y+g,c+61,100+y,c+44,104+y],{c:"#ff7ad0",c2:NC,n:7,k:p.f+3,m:"al",ink:"w2"});
   VQ(s,[c-47,46+y,c-27,38+y,c-27,106+y,c-47,102+y],{ink:"w3",c:"#7a5ac8",n:9,k:1});VQ(s,[c+27,38+y,c+47,46+y,c+47,102+y,c+27,106+y],{ink:"w4",c:"#7a5ac8",n:9,k:4});
   [-1,1].forEach(function(d){[62,84].forEach(function(q,j){var X=c+d*37,Y=q+y;s.ell(X,Y,5.4,5,"fd",flat(0),{nol:1});OJ(s,X,Y,3.6,N2,{eye:(p.f+j+(d>0?2:0))%6===0&&!hit?"c":p.eye==="n"?"n":p.eye,lk:p.lk},-d)})});
   /* gradas del altar con papel picado, velas y cempasúchil */
   [[54,113,11],[44,104,10]].forEach(function(q,j){RC(s,c-q[0],q[1]+y,q[0]*2,q[2],j?"al":"a2",.12,{ink:"g"+j});s.rect(c-q[0],q[1]+y,q[0]*2,2,"mr",flat(4),{on:1});for(i=0;i<q[0]/4;i++){var X=c-q[0]+2+i*8;s.poly([X,q[1]+3+y,X+6.6,q[1]+3+y,X+6.6,q[1]+6.4+y,X+3.3,q[1]+9.4+y,X,q[1]+6.4+y],["ti","ce","un"][(i+j)%3],flat(i<q[0]/8?3:2),{on:1,nocast:1});FX(s,X+2.4,q[1]+4.4+y,1.8,1.8,"#2a1040",{on:1})}});
   [[-50,112,9],[-44,103,7],[50,112,9],[44,103,7]].forEach(function(q,j){var X=c+q[0],Y=q[1]+y;RC(s,X-2,Y-q[2],4,q[2],"cr",.2);FU(s,X,Y-q[2],7+(p.f+j)%2,2.4,"#1f6ae0","#2cf5ff","#ffffff",sin(a+j)*1.6)});
   [-36,-29,29,36].forEach(function(q,j){E(s,c+q,112+y,3.8,3.2,"ce",.15);s.dots([c+q-1,111+y,c+q+1,112+y],"ce",4,1)});
   /* ventana mayor con frontón */
   s.poly([c-27,40+y,c-14,27+y,c-7,30+y,c,18+y,c+7,30+y,c+14,27+y,c+27,40+y],"al",function(X){return X<c-6?3:X<c+8?2:1},{ink:"fr"});LS(s,[c-24,39+y,c-14,30+y,c-7,33+y,c,22+y,c+7,33+y,c+14,30+y,c+24,39+y],.6,"#ffd86a",{on:1});s.poly([c,24+y,c+4.4,31+y,c,38+y,c-4.4,31+y],N2,flat(3),{nol:1});FX(s,c-1,29+y,2,3,"#ffffff");
   VQ(s,[c-32,39+y,c+32,39+y,c+32,106+y,c-32,106+y],{b:3.4,th:7,ink:"vm"});
   OJOTE(s,c,77.5+y,24.5,op,lx,hit?1:0,p,{ve:"#e85a9a",br:hit});
   [[-28,52],[28,52],[-28,102],[28,102]].forEach(function(q){s.ell(c+q[0],q[1]+y,2,2,"or",flat(3),{nol:1})});
   manos(1.02,"ma",NC);orb(true)}
  else if(ph===2){var jw=hit?12:tl?0:td?6:3+p.s;
   RSP(s,c,64+y,38,56+pu,68+pu,22,"or",PI*.95,PI*2.05,function(j){return[1,.86,0,1,.74,1,.9,0,.8,1][(j*3+1)%10]},.86);orb(false);
   for(i=0;i<5;i++)cab(c-32+i*16,116+y,[14,20,22,18,15][i],i,(i-2)*4);
   /* cuernos de ventanas rotas */
   [-1,1].forEach(function(d){var z=d*p.s;s.poly([c+d*26,38+y,c+d*50,46+y,c+d*(64+z*.5),6+y,c+d*50,18+y,c+d*44,10+y+z,c+d*37,24+y],"mr",function(X){return(X-c)*d>50?(d<0?3:0):d<0?2:1},{ink:"cu"});LS(s,[c+d*31,37+y,c+d*42,26+y,c+d*49,22+y,c+d*61,10+y],.7,N2,{on:1});LS(s,[c+d*40,38+y,c+d*50,30+y,c+d*56,20+y],.5,NC,{on:1})});
   /* mejillas y sienes */
   VQ(s,[c-64,62+y-g,c-40,56+y,c-36,98+y,c-56,92+y],{ink:"w1",c:"#ff7a3a",c2:NC,n:6,k:p.f});VQ(s,[c+40,56+y,c+64,62+y+g,c+56,92+y,c+36,98+y],{ink:"w2",c:"#ff7a3a",c2:NC,n:6,k:p.f+2});
   /* quijada: ventana que muerde con teclas */
   var jy=102+y+jw;s.poly([c-34,88+y,c+34,88+y,c+27,jy+14,c-27,jy+14],"fd",flat(0),{ink:"bo"});s.ell(c,97+y+jw*.5,24,5+jw*.5,"or",flat(hit?3:1),{on:1,nol:1});if(hit)s.ell(c,97+y+jw*.5,15,2+jw*.4,"#fff0a8",flat(4),{on:1,nol:1});
   VQ(s,[c-33,jy,c+33,jy,c+24,jy+19,c-24,jy+19],{ink:"qj",th:5,c:NC,n:2,k:p.f});for(i=0;i<8;i++){RC(s,c-27+i*7,jy-6+ab(i-3.5)*-.3,6,7,"hu",.15,{ink:"k"+(i%2)});FX(s,c-25.4+i*7,jy-3.6,2.4,1,"#8a6a7a",{on:1})}
   /* cara: frente con el ojo y dos cuencas inclinadas */
   s.poly([c-46,50+y,c-30,30+y,c+30,30+y,c+46,50+y,c+42,84+y,c+30,95+y,c-30,95+y,c-42,84+y],"mr",function(X,Y){var u=X-c;return Y<50+y?(u<-8?4:u<16?3:2):ab(u)<11?(u<2?3:2):u<0?2:1},{ink:"ca"});
   LS(s,[c-42,52+y,c-12,60+y,c,71+y,c+12,60+y,c+42,52+y],.9,PX.ramp(s.hex("mr"))[0],{on:1});
   [-1,1].forEach(function(d){var X=c+d*24,Y=73+y;s.poly([X-d*13,Y+1,X+d*13,Y-10,X+d*15,Y+6,X+d*4,Y+12,X-d*9,Y+10],"fd",flat(0),{nol:1});if(p.eye==="c")LN(s,X-d*8,Y+4,X+d*10,Y+1,.9,N2);else{var e=td?.5:1;s.poly([X-d*8,Y+2,X+d*11,Y-6*e,X+d*11,Y+3,X+d*3,Y+7*e,X-d*5,Y+7*e],"ir",flat(3),{nol:1});s.poly([X-d*3+p.lk,Y+2,X+d*6+p.lk,Y-2*e,X+d*6+p.lk,Y+2,X+p.lk,Y+4.4*e],"#fff6c8",flat(4),{nol:1})}});
   s.poly([c-3.4,90+y,c+3.4,90+y,c,79+y],"fd",flat(0),{nol:1});for(i=0;i<8;i++)RC(s,c-27+i*7,90+y+ab(i-3.5)*.4,6,8,"hu",.2,{ink:"q"+(i%2)});
   VQ(s,[c-21,22+y,c+21,22+y,c+21,60+y,c-21,60+y],{ink:"fr",th:5});OJOTE(s,c,44+y,14,op,lx*.6,0,p,{ve:"#ff5a2a",br:hit});
   /* avisos de error encimados */
   [[-52,40,-1],[46,100,1],[-50,104,0]].forEach(function(q,j){if((p.f+j*2)%6===5)return;var X=c+q[0]+((p.f+j)%4===0?2:0),Y=q[1]+y;VQ(s,[X-9,Y-7,X+9,Y-7,X+9,Y+7,X-9,Y+7],{ink:"e"+j,th:3,b:1.4,t:"or"});s.poly([X-5,Y+5,X+5,Y+5,X,Y-3],"#ffd23c",flat(3),{nol:1});FX(s,X-.5,Y,1.4,2.4,K);FX(s,X-.5,Y+3.4,1.4,1,K)});
   LS(s,[c+20,31+y,c+27,42+y,c+23,50+y,c+34,62+y],.6,K,{on:1});LS(s,[c-30,88+y,c-38,80+y,c-34,72+y],.6,K,{on:1});
   manos(1.16,"ma",NC);orb(true)}
  else{jw=hit?10:tl?0:td?5:2+p.s*.8;
   /* halo de código que gira */
   s.fill(function(X,Y){var dx=X-c,dy=Y-74-y,r=Math.sqrt(dx*dx+dy*dy),t=(Math.atan2(dy,dx)+(r>62?a/8:-a/8))/TAU*(r>62?24:30),z=((Math.floor(t)*7)%5+5)%5;return dy<44&&((r>65+pu*.3&&r<70+pu*.3&&z<4)||(r>57+pu*.3&&r<60+pu*.3&&z>0))&&t-Math.floor(t)<.8},[c-86,0,c+86,116],"or",function(X,Y){var dx=X-c,dy=Y-74-y;return Math.sqrt(dx*dx+dy*dy)>62?(((Math.floor(Math.atan2(dy,dx)*9)%3)+3)%3===0?4:3):2},{nocast:1});
   orb(false);
   /* barba de avenidas con coches */
   for(i=0;i<9;i++){var bx=c-32+i*8,L=[12,17,21,25,28,25,21,16,12][i]-(td?3:0),x2=bx+(i-4)*1.6+sin(a+i*.8)*2.4;T(s,bx,112+y,x2,112+y+L,3.6,2,"a2",i<4?.2:-.1,{ink:"b"+(i%2)});for(k=0;k<3;k++){var u=((k/3+p.f/18+i*.13)%1);FX(s,bx+(x2-bx)*u-.5,112+y+L*u,1.4,2,i%2?"#ffe08a":"#ff4f6a",{on:1})}}
   /* corona: el horizonte de la ciudad */
   [[-51,11,34,58],[-41,12,20,58],[41,11,30,58],[30,12,17,58],[-30,12,28,56],[18,13,26,56],[6,12,33,54],[-19,13,14,52],[-6.5,13,8,50]].forEach(function(q,j){TORRE(s,c+q[0],q[1],q[2]+y,q[3]+y,j%2?"f1":"f2",p.f,j)});
   T(s,c,9+y,c,-1+y,1.4,.5,"mr",.3);FX(s,c-1,-1+y,2,2,p.f%2?"#ff4f6a":"#ffd0d8");T(s,c-12.5,14+y,c-12.5,6+y,1,.5,"mr",.3);T(s,c-35,21+y,c-35,12+y,1,.5,"mr",.3);FX(s,c-36,11+y,2,2,p.f%2?"#ffd0d8":"#ff4f6a");s.poly([c+30,18+y,c+36,8+y,c+42,18+y],"f1",function(X){return X<c+36?3:1});s.poly([c-51,35+y,c-45.5,27+y,c-40,35+y],"f2",function(X){return X<c-45?3:1});
   /* quijada y boca de túnel */
   s.poly([c-30,98+y,c+30,98+y,c+24,113+y+jw,c+12,121+y+jw,c-12,121+y+jw,c-24,113+y+jw],"f2",function(X,Y){return X<c-10?2:X<c+10?(Y>114+y+jw?2:1):0},{ink:"qj"});for(i=0;i<5;i++)FX(s,c-11+i*5,116+y+jw,2,2,(i+p.f)%3?"#7df4ff":"#ffe08a",{on:1});
   /* rostro de fachadas: planos con luz de arriba a la izquierda */
   var FA=[c-44,50+y,c+44,50+y,c+50,72+y,c+41,92+y,c+28,106+y,c-28,106+y,c-41,92+y,c-50,72+y];s.poly(FA,"f1",function(X,Y){var u=X-c,v=Y-y;return v<62-ab(u)*.12?(u<-14?4:u<20?3:2):u<-30?3:u<-10?2:u<12?(u<0?4:2):u<32?2:1},{ink:"ca"});
   s.poly([c-46,82+y,c-24,86+y,c-14,104+y,c-28,106+y,c-41,92+y],"f1",flat(1),{on:1,nocast:1});s.poly([c+46,82+y,c+24,86+y,c+14,104+y,c+28,106+y,c+41,92+y],"f2",flat(0),{on:1,nocast:1});
   for(i=0;i<4;i++)for(k=0;k<3;k++){if((i+k*2+(k===1?p.f:0))%4===0)continue;FX(s,c-41+i*4+k*3,87+k*5+y,2,2.4,(i+k)%3?"#ffe08a":"#7df4ff",{on:1});FX(s,c+38-i*4-k*3,87+k*5+y,2,2.4,(i+k)%3?"#e0a85a":"#3aa8e8",{on:1})}
   /* boca con columnas encendidas */
   s.poly([c-22,97+y,c+22,97+y,c+19,105+y+jw,c+10,110+y+jw,c-10,110+y+jw,c-19,105+y+jw],"fd",flat(0),{nol:1});if(jw>4)s.ell(c,102+y+jw*.5,14,1+jw*.5,hit?"#d8ffff":"#2cc8f0",flat(hit?4:3),{on:1,nol:1});for(i=0;i<9;i++){RC(s,c-20.4+i*4.6,96+y,3.4,5.4-ab(i-4)*.4,"hu",.3);if(i>0&&i<8)RC(s,c-20.4+i*4.6,107+y+jw-ab(i-4)*.8,3.4,4,"hu",.1,{onm:["fd","hu","#2cc8f0","#d8ffff"]})}
   /* nariz: una torre */
   s.poly([c-4,60+y,c+4,60+y,c+9,92+y,c+5,95+y,c-5,95+y,c-9,92+y],"f1",function(X){return X<c-1?4:X<c+3?2:0},{ink:"nz"});for(i=0;i<6;i++)FX(s,c-3.4,66+i*4.4+y,2,2,(i+p.f)%4?"#7df4ff":"#ffe08a",{on:1});
   /* ojos: dos faros */
   [-1,1].forEach(function(d){var X=c+d*26,Y=74+y;s.poly([X-d*17,Y+4,X-d*2,Y-9,X+d*17,Y-13,X+d*19,Y+2,X+d*6,Y+10,X-d*9,Y+10],"fd",flat(0),{nol:1});if(p.eye==="c")LN(s,X-d*10,Y+4,X+d*14,Y-2,1,"#2cc8f0");else{var e=td?.45:hit?1.15:1;s.poly([X-d*13,Y+4,X-d*1,Y-5*e,X+d*15,Y-9*e,X+d*15,Y,X+d*5,Y+6*e,X-d*7,Y+6.6*e],"or",flat(4),{nol:1});s.poly([X-d*7+p.lk,Y+3,X+d*1+p.lk,Y-3*e,X+d*11+p.lk,Y-5*e,X+d*10+p.lk,Y,X+d*3+p.lk,Y+4*e],"#ffffff",flat(4),{nol:1});if(!td)LN(s,X+d*4+p.lk,Y-5,X+d*4+p.lk,Y+5,1.3,"#0a1238",{on:1})}});
   /* cejas: viaducto con luces que corren */
   var CJ=[c-48,56+y,c-22,60+y,c,72+y,c+22,60+y,c+48,56+y];[[2.8,PX.ramp(s.hex("a2"))[1]],[1.5,PX.ramp(s.hex("a2"))[2]]].forEach(function(q){LS(s,CJ,q[0],q[1])});for(i=0;i<10;i++){k=((i/10+p.f/60)%1)*4;var n0=Math.min(3,Math.floor(k)),t0=k-n0;FX(s,CJ[n0*2]+(CJ[n0*2+2]-CJ[n0*2])*t0-1,CJ[n0*2+1]+(CJ[n0*2+3]-CJ[n0*2+1])*t0-1,2,1.4,i%2?"#ffe08a":"#ff5a7a")}
   /* el ojo de siempre, ahora en la frente */
   s.poly([c,42+y,c+14,56+y,c,70+y,c-14,56+y],"mr",function(X,Y){return X<c?(Y<56+y?4:3):(Y<56+y?2:0)},{ink:"ro"});OJOTE(s,c,56+y,8.6,p.eye==="c"?.1:Math.max(.5,op),lx*.4,0,p,{ve:"#e85a9a",br:hit});
   manos(1.24,"ma",NC);orb(true)}
  if(ro)for(i=0;i<6;i++){k=i/6*TAU+p.f;RY(s,c+cos(k)*46,70+y+sin(k)*36,c+cos(k)*74,70+y+sin(k)*56,i+p.f*3,NC,1)}}};

/* ======================= LA SERPIENTE DE DATOS ======================= */
/* cuerpo con escamas: la textura sigue el largo del tubo. lado: panza clara del lado -1/1 */
function ESC(s,p,m,bm,lado,b,ink,l0){var L=l0||0,i;for(i=0;i+5<p.length;i+=3)(function(x1,y1,r1,x2,y2,r2,L0){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1e-6,ux=dx/l,uy=dy/l,R=Math.max(r1,r2),bb=[Math.min(x1,x2)-R-1,Math.min(y1,y2)-R-1,Math.max(x1,x2)+R+1,Math.max(y1,y2)+R+1],al=0,lt=0,nx=0,ny=0;
  function in_(X,Y){var t=((X-x1)*dx+(Y-y1)*dy)/(l*l);al=t*l;t=t<0?0:t>1?1:t;var r=r1+(r2-r1)*t;nx=(X-x1-dx*t)/r;ny=(Y-y1-dy*t)/r;lt=nx*-uy+ny*ux;return nx*nx+ny*ny<=1}
  s.fill(in_,bb,m,function(){var t=lz(nx,ny,b),a=(L0+al)/9,fa=a-Math.floor(a),v=ab(lt);return fa+v*.42>1.02&&fa+v*.42<1.2?0:t},{ink:ink});
  if(bm)s.fill(function(X,Y){return in_(X,Y)&&lt*lado>.38&&al>-1.5&&al<l+1.5},bb,bm,function(){var a=(L0+al)/6;return a-Math.floor(a)<.22?0:lz(nx,ny,b)>1?2:1},{on:1,nocast:1})
 })(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5],L),L+=Math.hypot(p[i+3]-p[i],p[i+4]-p[i+1]);return L}
var GLI=["01110100011011101110","11111100011010111111","00100011101110100100","11011110110111111011","10101111110111010101"];
function GLIF(s,x,y,k,c,d){x=rd(x)-2;y=rd(y)-2;FX(s,x-1,y-1,7,6,d,{on:1});for(var j=0;j<4;j++)for(var i=0;i<5;i++)if(GLI[k%5].charAt(j*5+i)==="1")FX(s,x+i,y+j,1,1,c,{on:1})}
/* abanico de plumas */
function ABAN(s,x,y,a0,a1,n,L,w,ms,tip,sw,r0,b){for(var i=0;i<n;i++){var u=n>1?i/(n-1):.5,k=(i%2?n-1-(i>>1):(i>>1));k=i;var a=a0+(a1-a0)*u+sin((sw||0)+i*.8)*.045,l=L*(.8+.2*sin(PI*(.15+u*.7)))*(i%2?.94:1);PU(s,x+cos(a)*(r0||4),y+sin(a)*(r0||4),a,l,w,ms[i%ms.length],tip,b||0)}}
M.serpiente={w:176,ox:5,h:138,eh:140,face:[112,60],face96:[92,56],rim:["#2cf5ff","#d07aff","#fff36b"],neo:["#2cf5ff","#7a9aff","#ffd23c"],
 pal:[{es:"#22858a",be:"#e8c878",p1:"#1a5a7c",p2:"#0f8a72",p3:"#c81f44",or:"#ffb82a",ti:"#2cf5ff",bo:"#3a0a28",le:"#ff4f8a",di:"#fff4dc",ja:"#2cf5c8",so:"#e0a030"},
  {es:"#3452c4",be:"#b8ccf4",p1:"#3c2a94",p2:"#2f5ad8",p3:"#8a2fe0",or:"#ffb82a",ti:"#5ff4ff",bo:"#1c0a38",le:"#ff4fd0",di:"#fff4ec",ja:"#ff5ad8",so:"#e0a030"},
  {es:"#b03c2a",be:"#f0b85a",p1:"#7a1e3a",p2:"#d8451f",p3:"#c81f3a",or:"#ffc832",ti:"#ffe45a",bo:"#3a0a14",le:"#ff5a3c",di:"#fffbe8",ja:"#2ce8f5",so:"#8a3a1f"}],
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,NC=["#5ffcff","#c8a8ff","#fff8b0"][ph-1],GD=["#0c4a54","#1c2478","#7a1c1c"][ph-1];
  var hx=104+x*1.7+(td?4:ro?-6:tl?-10:p.s*1.2),hy=(td?84:ro?46:tl?50:hit?64:57)+y,jw=ro?1:hit?.95:td?.35:tl?.12:.3+p.s*.06,fl=tl||ro?1.12:td?.74:1,cs=tl||ro?.12:hit?-.28:td?-.35:0;
  var nx=hx-20,ny=hy+4;
  /* fase 3: disco del sol con anillo de glifos */
  if(ph===3){var X0=nx+6,Y0=Math.max(56,ny-4);RSP(s,X0,Y0,40,51+(hit?3:0)-(td?4:0),60+(hit?3:0)-(td?5:0),24,"or",-PI,PI,null,1);ER(s,X0,Y0,46,46,"so",.1);s.fill(function(X,Y){var r=Math.hypot(X-X0,Y-Y0);return r>32&&r<44.5},[X0-46,Y0-46,X0+46,Y0+46],"so",function(X,Y){var r=Math.hypot(X-X0,Y-Y0),t=(Math.atan2(Y-Y0,X-X0)+a/12)/TAU*16,f=t-Math.floor(t);return r<33.6||r>43?0:f<.14?0:(f>.35&&f<.7&&r>36&&r<40.6)?4:(X<X0?3:2)},{on:1,nocast:1});for(i=0;i<16;i++){k=i/16*TAU-a/12+.2;if((i+p.f)%3===0)FX(s,X0+cos(k)*38.4-1.5,Y0+sin(k)*38.4-1.5,3,3,"#ff5a3c",{on:1})}}
  /* alas de la fase 2 */
  if(ph===2){var wf=tl||ro?-.16:hit?.2:td?.62:p.s*.07;[[50,84,-1,28,36],[78,80,1,38,43]].forEach(function(q,j){var d=q[2],A=function(v){return d>0?v:PI-v},bx=q[0],by=q[1]+y,ex=bx+cos(A(-.92+wf))*q[3]*1.1,ey=by+sin(A(-.92+wf))*q[3]*1.1;
    ABAN(s,ex,ey,A(-1.5+wf),A(.5+wf),6,q[4],7.4,["p1","p2"],"ti",a+j,0);ABAN(s,(bx+ex)/2,(by+ey)/2,A(-.95+wf),A(.75+wf),4,32,6.6,["p3"],"or",a+j+1,0);T(s,bx,by,ex,ey,7,4.6,"es",.1,{ink:"al"});s.poly([ex-5,ey+3,ex+5,ey+3,ex+d*3,ey-13],"or",function(X){return X<ex?3:1},{ink:"al"})})}
  /* cola con cascabel y plumas */
  var ty=p.s*3+(tl?-6:0),CO=CV([44,121,11.5,22,122,9.5,11,112,7,12,98+ty*.5,5.2,17,88+ty,3.8],4);
  ABAN(s,18,85+ty,-2.5,-.7,5,17,3.2,["p3","p2"],"or",a,2);ESC(s,CO,"es",null,-1,0,"co");for(i=0;i<3;i++)E(s,17.4+i*.7,87-i*3.6+ty,4.6-i*.8,2.6,"or",.15,{ink:"cs"+i%2});
  /* anillos del cuerpo */
  function aro(cx,cy,rx,ry,r,a0,a1,nn,ink,l0){var q=[];for(var j=0;j<=nn;j++){var b=a0+(a1-a0)*j/nn;q.push(cx+cos(b)*rx,cy+sin(b)*ry,r*(1+sin(b)*.1))}ESC(s,q,"es",null,1,sin((a0+a1)/2)<0?-.25:.06,ink,l0);return q}
  var g=p.st==="idle"?p.c*.6:0;aro(80,115,48,10,11,PI,TAU,9,"a1",0);aro(80,101+g*.5,33,8,10.5,PI,TAU,7,"a2",0);
  var f2=aro(80,101+g*.5+y*.4,33,9,12,0,PI,9,"a3",0),f1=aro(80,116,48,10.5,13,0,PI,11,"a4",0);
  for(i=2;i<10;i+=3)GLIF(s,f1[i*3],f1[i*3+1]-3,i+1,(i/2+p.f)%4===0?"#ffffff":NC,GD);
  /* cuello en S */
  var CU=CV([64,103+y*.4,13,43+(td?8:0)+x*.3,90+y*.6,13.5,41+(td?12:0)+x*.6-(tl?4:0),(td?84:70)+y,13,(nx+38)/2-4,(td?80:54)+y*1.1-(tl?4:0),12.5,nx,ny,12.5],4);
  /* collar trasero: capa larga */
  ABAN(s,nx+2,ny,-1.0-cs*.4,-4.95-cs-(td?-.3:0),11,(ph===3?42:50)*fl,8,["p1","p2"],ph===1?"ti":"or",a,6);
  ESC(s,CU,"es","be",-1,.04,"cu",0);for(i=4;i<14;i+=3)GLIF(s,CU[i*3]-3,CU[i*3+1]-1,i,(i+p.f)%4===0?"#ffffff":NC,GD);
  ABAN(s,nx+3,ny,-1.2-cs*.4,-4.7-cs,9,31*fl,7,["p3"],"or",a+1,5);
  /* gargantilla de oro con piedras */
  for(i=0;i<9;i++){k=-1.35-i*.4;var gx=nx+7+cos(k)*13,gy=ny+1+sin(k)*14;E(s,gx,gy,3.1,3.1,"or",.2,{ink:"g"+i%2});s.ell(gx,gy,1.5,1.5,"ja",flat(4),{nol:1})}
  /* quijada de abajo: se abre girando desde la bisagra */
  var ja=.18+jw*.62,J=rot(hx-2,hy+9,ja),JQ=function(l){return pts(J,l)},A1=J(4,3),A2=J(29,1.5);
  s.poly([hx-8,hy+4,hx+28,hy+4].concat(JQ([30,-1,18,2,2,3])),"bo",flat(1),{nol:1});
  if(jw>.2){var t1=J(6,-2),t2=J(22,-3),L=hit?20:12+p.s*3;TB(s,CV([t1[0],t1[1],2.6,t2[0],t2[1]-1,2,t2[0]+L*.6,t2[1]-2+p.c*2,1.5],3),"le",.2);var t3=[t2[0]+L*.6,t2[1]-2+p.c*2];LN(s,t3[0],t3[1],t3[0]+7,t3[1]-4,.7,PX.ramp(s.hex("le"))[3]);LN(s,t3[0],t3[1],t3[0]+7,t3[1]+3,.7,PX.ramp(s.hex("le"))[2]);if(hit)s.ell((t1[0]+hx+18)/2,hy+9,9,3.4,NC,flat(4),{onm:["bo"],nol:1})}
  T(s,A1[0],A1[1],A2[0],A2[1],7.6,4.6,"es",.02,{ink:"qj"});var B1=J(4,7),B2=J(27,4.6);T(s,B1[0],B1[1],B2[0],B2[1],4,2.4,"be",.1,{onm:["es"]});
  for(i=0;i<5;i++)s.poly(JQ([10+i*4.4,-1.5,13.4+i*4.4,-1.8,11.8+i*4.4,-6]),"di",flat(3),{nol:1});
  /* cráneo y hocico con voluta en la nariz */
  E(s,hx-2,hy-2,20,14.5,"es",.12,{ink:"cb"});T(s,hx+4,hy-1,hx+27,hy+1,12.5,8,"es",.1,{ink:"cb"});
  T(s,hx+26,hy-3,hx+31,hy-12,7,4.6,"es",.15,{ink:"cb"});E(s,hx+27,hy-15,4.4,4,"es",.25,{ink:"cb"});s.ell(hx+29,hy-5,2.6,2,"bo",flat(0),{nol:1});
  LS(s,[hx-14,hy+8,hx+2,hy+9.6,hx+20,hy+8,hx+32,hy+5],1.3,PX.ramp(s.hex("be"))[3],{onm:["es"]});LS(s,[hx-14,hy+10,hx+2,hy+11.4,hx+20,hy+9.6,hx+33,hy+6.4],.7,PX.ramp(s.hex("bo"))[1],{on:1});
  /* escamas de la cara */
  [[2,3],[7,4.4],[12,3.6],[17,4.2],[-4,5],[22,2]].forEach(function(q,j){s.ell(hx+q[0],hy+q[1],2.4,1.9,"es",flat(j%2?1:3),{on:1,nol:1})});s.dots([hx-9,hy+4,hx-12,hy+1,hx-7,hy+7,hx+14,hy-8,hx+19,hy-7,hx+23,hy-5],"es",4,1);
  /* colmillos */
  T(s,hx+24,hy+7,hx+22.6,hy+19,2.5,.5,"di",.35);T(s,hx+16,hy+8.6,hx+14.8,hy+17,2.1,.5,"di",.2);for(i=0;i<4;i++)s.poly([hx-6+i*5,hy+10,hx-2.6+i*5,hy+10,hx-4.6+i*5,hy+13.6],"di",flat(3),{nol:1});s.poly([hx+28,hy+6,hx+32,hy+5,hx+30.6,hy+11],"di",flat(4),{nol:1});
  /* ojo con aro de oro y ceja en voluta */
  s.ell(hx+4,hy-4,9,7.6,"or",sph(hx+3,hy-6,9,8,.1),{nol:1});s.ell(hx+4.4,hy-3.8,7.4,6.2,K,flat(0),{nol:1});
  if(p.eye==="c")FX(s,hx-1,hy-4,11,1,NC);else{var ec=["#ffe14a","#ff6ad8","#ff3d3d"][ph-1];s.ell(hx+4.6,hy-3.4,6,p.eye==="t"?2:5,ec,flat(p.eye==="t"?2:3),{nol:1});if(p.eye!=="t"){s.ell(hx+5+p.lk,hy-4,1.3,3.8,"#160a24",flat(0),{on:1,nol:1});FX(s,hx+2,hy-6.4,2,2,"#ffffff",{on:1})}}
  TB(s,CV([hx-12,hy-7,2.4,hx-3,hy-(tl||hit?9.4:11.4),3.2,hx+9,hy-(tl||hit?7.6:10),2.8,hx+17,hy-(tl||hit?6:9),2.2],3),"or",.2,{ink:"ce"});E(s,hx+18,hy-(tl||hit?8.4:11.4),3,3,"or",.25);s.dot(hx+18,hy-(tl||hit?8.4:11.4),"or",0,1);
  /* orejera de jade y copete */
  ABAN(s,hx-8,hy-10,-2.5-cs*.4,-1.25-cs*.4+(hit?-.3:0),4,(ph===3?24:27)*fl,5,["p2","p3"],ph===1?"ti":"or",a,1);E(s,hx-14,hy+1,6.4,6.4,"or",.15,{ink:"or"});E(s,hx-14,hy+1,4.2,4.2,"ja",.2);s.ell(hx-14,hy+1,1.6,1.6,K,flat(0),{nol:1});T(s,hx-14,hy+7,hx-14+p.s,hy+13,1.4,1,"ja",.3);E(s,hx-14+p.s,hy+15,2.2,2.4,"or",.3);
  if(hit)for(i=0;i<6;i++){k=-.45+i*.2;var q0=38+p.f*5;s.dot(hx+cos(k)*q0,hy+6+sin(k)*q0,NC,3,1);s.dot(hx+cos(k)*(q0+3),hy+6+sin(k)*(q0+3),"#ffffff",4,1)}
  if(ro)for(i=0;i<4;i++)RY(s,nx+cos(-2-i*.5)*30,ny+sin(-2-i*.5)*26,nx+cos(-2-i*.5)*54,ny+sin(-2-i*.5)*44,i+p.f*3,NC,.9)}};

/* ======================= EL ÁRBITRO ======================= */
function TARJ(s,x,y,a,w,h,m,ink){var R=rot(x,y,a);s.poly(pts(R,[-w/2,-h/2,w/2,-h/2,w/2,h/2,-w/2,h/2]),m,function(X,Y){var q=(X-x)*cos(a)+(Y-y)*sin(a);return q<w*.12?3:2},{ink:ink||"tj"});LS(s,pts(R,[-w/2+2,h/2-2,-w/2+2,-h/2+2,w/2-2,-h/2+2]),.45,"#fffbe0",{on:1})}
/* lente de cámara: aro, vidrio y destello */
function LENTE(s,x,y,r,c,p){E(s,x,y,r+2,r+2,"mt",.1,{ink:"le"});s.ell(x,y,r,r,K,flat(0),{nol:1});if(p.eye==="c"){FX(s,x-r*.7,y-.5,r*1.4,1,c);return}s.ell(x+(p.lk||0),y,r*.66,p.eye==="t"?r*.28:r*.66,c,flat(p.eye==="t"?2:3),{nol:1});if(p.eye!=="t"){s.ell(x+(p.lk||0),y,r*.28,r*.28,"#ffffff",flat(4),{nol:1});FX(s,x-r*.5,y-r*.55,1.6,1.6,"#ffffff",{on:1})}}
M.arbitro={w:166,h:138,eh:122,face:[78,40],face96:[80,52],rim:["#ffd23c","#ff3d55","#2cf5ff"],neo:["#ffd23c","#ff3d55","#2cf5ff"],
 pal:[{sk:"#c97a4c",ne:"#434a7c",je:"#3f4676",bl:"#e6eaf6",ac:"#ffd23c",ro:"#ff3d55",mt:"#7c86ac",ta:"#ffd23c",pa:"#152a30",cu:"#5a4668"},
  {sk:"#cf5e44",ne:"#3c3a66",je:"#3c3a66",bl:"#ffc24a",ac:"#ff3d55",ro:"#ff3d55",mt:"#7c80a8",ta:"#ff3d55",pa:"#2c1020",cu:"#5a3a58"},
  {sk:"#5c6898",ne:"#34305c",je:"#34305c",bl:"#ff3d55",ac:"#2cf5ff",ro:"#ff3d55",mt:"#5c6898",ta:"#ff3d55",pa:"#0c1c38",cu:"#40386a"}],
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,l=p.run?p.s*7:hit&&!ro?6:0,c=74+x*.8,NC=["#ffd23c","#ff3d55","#2cf5ff"][ph-1],by=y+(tl?2:0);
  /* fase 3: abanico de tarjetas que lo rodea */
  if(ph===3)for(i=0;i<11;i++){k=-PI-.32+(i+(p.f%6)/6*.5)*(PI+.64)/10.5;var rr=(i%2?54:61)+(hit?4:td?-10:tl?-4:p.s*1.5);TARJ(s,c+4+cos(k)*rr,64+by+sin(k)*rr*.86,k+PI/2+(hit?.3:0),11,16,i%3===1?"#ffd23c":"ta","t"+i%2)}
  /* fase 2: banderines cruzados en la espalda */
  if(ph===2)[-1,1].forEach(function(d){var x1=c-d*12,x2=c+d*46,y2=12+by+(td?10:0);LN(s,x1,82+by,x2,y2,1.5,"#8a90b8",{nol:0});var w=p.s*2;s.poly([x2,y2,x2-d*5,y2+17,x2+d*(18+w),y2+4+w],d<0?"ro":"#ffd23c",function(X,Y){return Y<y2+7?3:2},{ink:"bd"});E(s,x2,y2-1,2,2,"bl",.2)});
  /* piernas: muslo, calceta y tacos */
  [[1,-l,-.18],[-1,l,.08]].forEach(function(q){var d=q[0],kx=c+d*17+q[1]*.6,fx=c+d*20+q[1],IK={ink:"pr"+d};T(s,c+d*11,94+by*.6,kx,108+by*.3,11.5,9,"sk",q[2],IK);T(s,kx,107+by*.3,fx,124,8.6,6.6,"ne",q[2],IK);s.rect(fx-9,111,18,2.6,"bl",flat(d<0?3:2),{onm:["ne"]});s.rect(fx-9,115.4,18,1.6,"ac",flat(3),{onm:["ne"]});
   s.poly([fx-7,121,fx+6,121,fx+8,126,fx+17,128,fx+18,132,fx-8,132],"cu",function(X,Y){return Y<125?3:2},{ink:"zp"+d});FX(s,fx-7,130.4,24,1.4,NC,{on:1});for(i=0;i<4;i++)s.rect(fx-6+i*6.4,132,3,3,"mt",flat(1))});
  /* short */
  s.poly([c-17,82+by,c+17,82+by,c+24,102+by*.6,c+4,103+by*.6,c,95+by,c-4,103+by*.6,c-24,102+by*.6],"ne",sph(c-4,88+by,24,16,.05),{ink:"sh"});LS(s,[c-21,86+by,c-22.6,101+by*.6],.8,NC,{on:1});LS(s,[c+20,86+by,c+22,101+by*.6],.8,NC,{on:1});
  function raya(){TELA(s,"je","bl",function(X,Y){var q=((X-c+(ph===2&&(rd(Y)%14)<3?4:0))%10+10)%10;return ph===3?q>=1&&q<3:q>=1&&q<6})}
  /* brazo derecho del árbitro (lejano): puño en la cintura o al frente */
  function brazo(d,p1,p2,b,ink){var sx=c+d*27,sy=55+by;T(s,sx,sy,p1[0],p1[1],11.5,9.4,"sk",b,{ink:ink});T(s,p1[0],p1[1],p2[0],p2[1],9.2,6,"sk",b+.04,{ink:ink});T(s,sx-d*1,sy-2,sx+(p1[0]-sx)*.42,sy+(p1[1]-sy)*.42,13,11.4,"je",b,{ink:ink+"m"});var ux=p2[0]-p1[0],uy=p2[1]-p1[1],L=Math.hypot(ux,uy)||1;ux/=L;uy/=L;var m1=[sx+(p1[0]-sx)*.42,sy+(p1[1]-sy)*.42];raya();
   T(s,p2[0]-ux*5,p2[1]-uy*5,p2[0]-ux*2.4,p2[1]-uy*2.4,6.8,6.8,"ne",b,{ink:ink+"p"});E(s,p2[0]+ux*3,p2[1]+uy*3,7,7,"sk",b+.12,{ink:ink+"q"});for(i=0;i<3;i++)LN(s,p2[0]+ux*(5)-uy*(i*3-3),p2[1]+uy*5+ux*(i*3-3),p2[0]+ux*8.6-uy*(i*3-3),p2[1]+uy*8.6+ux*(i*3-3),.45,PX.ramp(s.hex("sk"))[0],{on:1})}
  var A1,A2,CA=.12;
  if(tl){A1=[c+45,46+by];A2=[c+42,24+by]}else if(ro){A1=[c+48,46+by];A2=[c+52,26+by]}else if(hit){A1=[c+44,58+by];A2=[c+62,56+by];CA=1.5}else if(td){A1=[c+38,78+by];A2=[c+26,100+by];CA=2.4}else{A1=[c+45,62+by];A2=[c+47,38+by+p.s];CA=.14+p.s*.04}
  if(!td)TARJ(s,A2[0]+(hit&&!ro?12:2),A2[1]-(hit&&!ro?1:15),CA,15,21,ph===1?"ta":"ro","tm");
  brazo(1,A1,A2,-.04,"bd1");if(td)TARJ(s,A2[0]+7,A2[1]+12,2.2,12,17,"ta","tm");
  /* torso en V con rayas que siguen el pecho */
  function hw(Y){var v=(Y-44-by)/42;return v<.16?20+v*56:29-(v-.16)*15.6}
  s.fill(function(X,Y){return Y>44+by&&Y<86+by&&ab(X-c)<hw(Y)},[c-31,43+by,c+31,87+by],"je",function(X,Y){return Y>60+by&&Y<64.5+by-ab(X-c)*.06&&ab(X-c)>2?0:lz((X-c)/30,(Y-62-by)/30,.06)},{ink:"to"});raya();
  if(ph===2)LS(s,[c+10,47+by,c+17,56+by,c+12,62+by],1.6,PX.ramp(s.hex("sk"))[2],{on:1});
  /* cuello y arnés con el monitor del VAR */
  LS(s,[c-15,46+by,c-9,71+by],1.7,"#1b1a30",{on:1});LS(s,[c+16,46+by,c+10,71+by],1.7,"#1b1a30",{on:1});
  var vy=79+by;PL(s,[c-15,vy-9,c+15,vy-9,c+18,vy-6,c+18,vy+7,c+15,vy+10,c-15,vy+10,c-18,vy+7,c-18,vy-6],"mt",.05,{ink:"va"});s.rect(c-14,vy-6,28,13,"pa",flat(1),{nol:1});
  if(p.eye==="c"){FX(s,c-13,vy,26,1,NC)}else{for(i=0;i<3;i++)FX(s,c-14,vy-5+i*5+(p.f%3),28,.8,PX.mix(s.hex("pa"),NC,.22),{on:1});s.ell(c+(p.lk?2:0),vy+.5,hit?7:5.6,hit?6.4:5,NC,flat(3),{onm:["pa",NC],nol:1});s.ell(c+(p.lk?2:0),vy+.5,hit?3.6:3,hit?3.4:3,hit?"#ffffff":"#120a1c",flat(hit?4:0),{nol:1});[[-12,-4,1,1],[12,-4,-1,1],[-12,5,1,-1],[12,5,-1,-1]].forEach(function(q){FX(s,c+q[0]-(q[2]<0?3:0),vy+q[1],4,1,"#ffffff");FX(s,c+q[0]-(q[2]<0?0:0),vy+q[1]-(q[3]<0?2:0),1,3,"#ffffff")})}
  FX(s,c+12,vy+7.8,2,1.4,p.f%2?"#ff3d55":"#5a1428");
  /* cabeza */
  var hx=c+3+(hit?5:tl?-3:td?5:0),hy=27+by+(td?12:hit?3:ro?-2:0);
  if(ph<3){T(s,c+1,48+by,hx,hy+8,10.5,9.4,"sk",-.2,{ink:"cu"});s.poly([c-13,46+by,c-5,42+by,c+1,48+by,c+8,42+by,c+15,46+by,c+9,49+by,c+1,51+by,c-7,49+by],"ne",flat(2),{ink:"cl"});
   E(s,hx-11,hy+1,3,4.4,"sk",0,{ink:"or"});
   s.poly([hx-11,hy-9,hx+11,hy-9,hx+13,hy+2,hx+12,hy+9,hx+7,hy+15,hx-3,hy+15,hx-9,hy+10,hx-11,hy+2],"sk",function(X,Y){return Y>hy+9-(X-hx)*.1||X>hx+10.4?0:X<hx-5&&Y<hy+4?3:2},{ink:"cz"});
   /* corte militar y diadema con micrófono */
   s.poly([hx-13,hy-3,hx-12,hy-13,hx-7,hy-17,hx+9,hy-17,hx+14,hy-12,hx+13,hy-6,hx+3,hy-8,hx-7,hy-7,hx-9,hy+1],"cu",function(X,Y){return Y<hy-13?3:2},{ink:"pe"});
   LS(s,[hx-11,hy+2,hx-13,hy-6,hx-9,hy-15],1.1,NC,{nol:0});E(s,hx-11,hy+3,4,5,"mt",.1,{ink:"au"});s.ell(hx-11,hy+3,1.8,2.4,NC,flat(3),{nol:1});
   /* cejas juntas, ojos con luz, nariz y quijada apretada con silbato */
   [[-2.6,1],[7.4,-1]].forEach(function(q){s.ell(hx+q[0],hy+.6,4.2,3.4,K,flat(0),{nol:1});OJ(s,hx+q[0]+.6,hy+1,2.6,ph===1?"#ffe14a":"#ff3d3d",p,q[1])});
   s.poly([hx-8,hy-6,hx+3,hy-1.6,hx+12.6,hy-6.4,hx+12,hy-2.6,hx+3.4,hy+1.4,hx-7.4,hy-2.6],"cu",flat(0),{nol:1});s.poly([hx+3,hy,hx+7,hy+6.6,hx+1.4,hy+6.6],"sk",function(X){return X<hx+3.6?3:0},{nol:1});
   if(hit||ro)s.poly([hx-3,hy+8.6,hx+9,hy+8.6,hx+7,hy+14,hx-1,hy+14],"#2a0a18",flat(0),{nol:1}),FX(s,hx-2,hy+8.6,10,1.6,"#fff4e0");
   else{LN(s,hx-4,hy+10.4,hx+9,hy+10,.9,"#3a1420",{on:1});s.poly([hx+6,hy+8,hx+18,hy+7.4,hx+18,hy+11,hx+14,hy+11,hx+13,hy+14.6,hx+8,hy+14.6,hx+6,hy+11.6],"mt",function(X,Y){return Y<hy+9.4?3:2},{ink:"si"});s.ell(hx+10.4,hy+11.6,1.6,1.6,NC,flat(3),{nol:1})}
   if(tl||hit)for(i=0;i<3;i++)LN(s,hx+20,hy+8+(i-1)*3,hx+25+(i===1?2:0),hy+7+(i-1)*6,.7,NC);
   /* cámaras al hombro en la fase 2 */
   if(ph===2)[[-31,44,-1],[33,44,1]].forEach(function(q){var X=c+q[0],Y=q[1]+by-(tl?3:0);RC(s,X-8,Y-9,16,12,"mt",.1,{ink:"cm"});LENTE(s,X+(q[2]>0?6:4),Y-3,4.2,NC,p);FX(s,X-7,Y-12,3,3,p.f%2?"#ff3d55":"#5a1428",{nol:0})})}
  else{/* fase 3: la cabeza es el monitor, con tres ojos de cámara */
   T(s,c+1,48+by,hx,hy+10,8,7,"mt",-.2,{ink:"cu"});for(i=0;i<3;i++)LS(s,[c-6+i*6,48+by,hx-7+i*7,hy+13],1.1,i%2?NC:"#ff3d55",{nol:0});
   LS(s,[hx-7,hy-16,hx-15,hy-24],1.2,"#8a92bc",{nol:0});LS(s,[hx+7,hy-16,hx+16,hy-22],1.2,"#8a92bc",{nol:0});E(s,hx-15,hy-25,2.4,2.4,"ro",.2);E(s,hx+16,hy-23,2.4,2.4,"ro",.2);
   PL(s,[hx-20,hy-13,hx-15,hy-17,hx+17,hy-17,hx+22,hy-12,hx+21,hy+9,hx+15,hy+15,hx-13,hy+15,hx-20,hy+9],"mt",.05,{ink:"cz"});s.poly([hx-17,hy-12,hx+18,hy-12,hx+17,hy+8,hx+13,hy+11,hx-11,hy+11,hx-17,hy+7],"pa",flat(1),{nol:1});
   for(i=0;i<4;i++)FX(s,hx-16,hy-10+i*5+(p.f%3),33,.8,"#1c4a6a",{on:1});LENTE(s,hx-8,hy-3,6,"#2cf5ff",p);LENTE(s,hx+10,hy-3,6,"#2cf5ff",p);LENTE(s,hx+1,hy-12,3.6,"#ff3d55",p);
   if(p.eye==="m"){s.poly([hx-19,hy-13,hx-1,hy-5,hx-1,hy-8.6,hx-17,hy-16],"mt",flat(0),{nol:1});s.poly([hx+21,hy-13,hx+3,hy-5,hx+3,hy-8.6,hx+19,hy-16],"mt",flat(0),{nol:1})}
   for(i=0;i<8;i++)FX(s,hx-12+i*3.4,hy+7-(hit?2:0),2,hit?4:2,"#ff3d55",{on:1})}
  /* brazo cercano */
  if(tl)brazo(-1,[c-44,68+by],[c-34,88+by],.12,"bi1");else if(ro)brazo(-1,[c-48,42+by],[c-52,16+by],.12,"bi1");else if(hit)brazo(-1,[c-40,72+by],[c-52,54+by],.12,"bi1");else if(td)brazo(-1,[c-38,78+by],[c-24,101+by],.12,"bi1");else brazo(-1,[c-42,74+by],[c-33,94+by+p.s],.12,"bi1");
  if(ph===3&&!ro&&!td)TARJ(s,(tl?c-34:hit?c-56:c-32),(tl?98:hit?42:104)+by,hit?-.3:.5,12,17,"#ffd23c","tn");
  if(hit&&!ro)for(i=0;i<3;i++)LS(s,[c+34+i*4,28+i*3+by,c+56,30+i*4+by,c+70-i*2,38+i*3+by],.8,i%2?"#ffffff":NC)}};

/* ======================= DRA. CUARENTENA ======================= */
function BURB(s,x,y,r,nc,p,k){s.fill(function(X,Y){var d=Math.hypot(X-x,Y-y);return d<=r},[x-r,y-r,x+r,y+r],"bu",function(X,Y){var d=Math.hypot(X-x,Y-y);return d>r-1.6?4:d>r-3.4?1:0},{nocast:1});
 var vx=x+sin(p.a+k)*r*.16,vy=y+cos(p.a+k)*r*.14,q=r*.4;for(var i=0;i<8;i++){var b=i/8*TAU+p.a/6;T(s,vx,vy,vx+cos(b)*q*1.45,vy+sin(b)*q*1.45,1,1,"vi",0,{nocast:1});s.ell(vx+cos(b)*q*1.5,vy+sin(b)*q*1.5,1.5,1.5,"vi",flat(3),{nocast:1})}E(s,vx,vy,q,q,"vi",.1,{ink:"vr"});FX(s,vx-q*.55,vy-1.6,2,2.6,K);FX(s,vx+q*.2,vy-1.6,2,2.6,K);FX(s,vx-q*.4,vy+q*.42,q*.8,1,K);
 LS(s,[x-r*.62,y-r*.3,x-r*.42,y-r*.6,x-r*.1,y-r*.74],1,"#ffffff",{on:1});FX(s,x+r*.45,y+r*.45,2,2,"#ffffff",{on:1})}
/* brazo quirúrgico: dos tramos con pistón y herramienta */
function CIRU(s,x0,y0,x1,y1,x2,y2,h,nc,p,ink){T(s,x0,y0,x1,y1,3.6,3,"mt",0,{ink:ink});T(s,x1,y1,x2,y2,3,2.4,"mt",.1,{ink:ink});E(s,x1,y1,4.6,4.6,"m2",.1,{ink:ink+"c"});s.ell(x1,y1,1.8,1.8,nc,flat(3),{nol:1});
 var an=Math.atan2(y2-y1,x2-x1),R=rot(x2,y2,an);if(h===0){/* jeringa */s.poly(pts(R,[-2,-4,13,-4,13,4,-2,4]),"bl",function(X,Y){return lz((X-R(6,0)[0])/9,(Y-R(6,0)[1])/9,.1)},{ink:ink+"h"});s.poly(pts(R,[3,-2.4,12,-2.4,12,2.4,3,2.4]),nc,flat(3),{on:1,nol:1});var a1=R(13,0),a2=R(24,0);T(s,a1[0],a1[1],a2[0],a2[1],1.5,.5,"bl",.3);var b1=R(-4,-5),b2=R(-4,5);LN(s,b1[0],b1[1],b2[0],b2[1],1.2,"#c8d0ea",{nol:0});if(p.hit||p.f%3===0){a2=R(26,0);s.dot(a2[0],a2[1],nc,3)}}
 else if(h===1){/* bisturí */s.poly(pts(R,[0,-2.6,8,-3.4,24,3.4,8,3.4,0,2.6]),"bl",function(X,Y){var q=R(9,0);return(X-q[0])*sin(an)-(Y-q[1])*cos(an)>-.4?3:0},{ink:ink+"h"});var c1=R(3,-3),c2=R(3,3);LN(s,c1[0],c1[1],c2[0],c2[1],1,nc)}
 else{/* pinza */[-1,1].forEach(function(d){var o=p.hit?.2:.55+p.s*.12,q=R(1,d*2),w=R(9,d*(3+o*8)),e=R(18,d*(p.hit?0:2));T(s,q[0],q[1],w[0],w[1],2.4,2,"m2",.1,{ink:ink+"h"+d});T(s,w[0],w[1],e[0],e[1],2,.6,"m2",.2,{ink:ink+"h"+d})});s.ell(x2,y2,2,2,nc,flat(4),{nol:1})}}
M.antivirus={w:170,h:138,eh:124,face:[86,34],face96:[86,48],rim:["#3dff7a","#ff3d55","#ffd23c"],neo:["#3dff7a","#ff3d55","#ffd23c"],
 pal:[{bl:"#dfe6f8",cu:"#39406e",ca:"#eadff0",pe:"#403468",mt:"#6a74a0",m2:"#8a96c4",vi:"#38d86a",bu:"#2fa860",re:"#4a5080",in:"#2a2f58"},
  {bl:"#e6dcee",cu:"#4a2c56",ca:"#ecdce4",pe:"#552a5a",mt:"#7a6490",m2:"#a084b0",vi:"#ff4a6a",bu:"#c02a4a",re:"#5a3a60",in:"#5a1430"},
  {bl:"#433a78",cu:"#2c2850",ca:"#e4dcee",pe:"#34285c",mt:"#5c4c80",m2:"#e8a82c",vi:"#ff4a5a",bu:"#d08a1f",re:"#4a3f70",in:"#ff3d55"}],
 al:function(m){return m==="bu"?.62:null},
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,NC=["#3dff7a","#ff3d55","#ffd23c"][ph-1],c=82+x*.8,by=y-(ph===3?6:0),w=p.s*1.6+(p.run?-4:0)+(hit?-3:0)+(tl?3:0),up=tl||ro?1:0;
  /* fase 3: halo de tres arcos y cúpula de contención */
  if(ph===3){s.fill(function(X,Y){var dx=X-c-2,dy=Y-42-by,r=Math.sqrt(dx*dx+dy*dy),t=(Math.atan2(dy,dx)+a/9+.5)/TAU*3;t-=Math.floor(t);return r>25&&r<31&&t<.72&&(t>.08||r<29)},[c-34,0,c+38,80],"m2",function(X,Y){return X<c-8?3:X<c+16?2:0});for(i=0;i<3;i++){k=i/3*TAU-a/9+1.2;s.ell(c+2+cos(k)*28,42+by+sin(k)*28,2.8,2.6,"#ff3d55",flat(3))}}
  /* brazos de la espalda */
  var AR=ph===1?[[-34,34,-52,14,0],[36,30,56,14,1],[-42,62,-60,50,2],[44,58,63,48,0]]:ph===2?[[-36,26,-54,4,0],[38,24,60,6,0],[-48,50,-68,34,1],[50,48,72,36,1],[-46,72,-68,76,2],[46,70,66,78,2]]:[[-30,20,-40,-2,1],[36,18,50,-2,1],[-46,38,-68,22,0],[52,36,74,24,0],[-50,60,-72,62,1],[54,60,76,66,1]];
  AR.forEach(function(q,j){var d=q[0]<0?-1:1,z=sin(a+j*1.1)*1.6,dx=hit&&!ro?(d>0?8:12):tl?-d*8:0,dy=td?22:hit&&!ro?14:tl?-6:0;CIRU(s,c+d*6,58+by,c+q[0]+(td?-d*6:0),q[1]+by+(td?14:0)+z*.5,cl(c+q[2]+dx,18,152),Math.max(16,q[3]+by+dy+z),q[4],NC,p,"q"+j)});
  if(ph<3){
   /* piernas largas con bota de tacón */
   [[5,-1],[-4,1]].forEach(function(q){var d=q[1],l=p.run?p.s*4*d:0,X=c+q[0];T(s,X,80+by,X+d*-2+l,106+by*.4,6.4,4.6,"cu",d>0?.1:-.15,{ink:"pi"+d});T(s,X+d*-2+l,106+by*.4,X+d*-3+l,125,4.4,3,"cu",d>0?.1:-.15,{ink:"pi"+d});s.poly([X-d*3+l-3,122,X-d*3+l+3,122,X-d*3+l+12,131,X-d*3+l+11,134,X-d*3+l+3,131.4,X-d*3+l-1,129,X-d*3+l-1.6,134,X-d*3+l-3.6,134],"cu",flat(2),{ink:"bt"+d});FX(s,X-d*3+l-3,121,6,1.6,NC)});
   /* interior de la bata y faldones en punta */
   s.poly([c-12,72+by,c+13,72+by,c+30+w,120+by*.5,c+12+w,112+by,c-8+w,112+by,c-28+w,121+by*.5],"in",flat(ph===2?2:1),{ink:"in",under:1});
   s.poly([c-9,72+by,c-2,78+by,c-9+w*.6,106+by,c-10+w,128,c-19+w,121,c-28+w,133,c-34+w,118,c-45+w,120,c-26+w*.4,92+by],"bl",function(X,Y){var u=(X-c+9-(Y-72)*-.0)/((Y-68)*.62+1);return u<-.72?3:u<-.1?2:0},{ink:"f1"});
   s.poly([c+9,72+by,c+3,78+by,c+9+w*.6,106+by,c+12+w,129,c+21+w,121,c+31+w,133,c+36+w,117,c+46+w,118,c+27+w*.4,90+by],"bl",function(X,Y){var u=(X-c-9)/((Y-68)*.62+1);return u<.3?3:u<.62?2:0},{ink:"f2"});
   LS(s,[c-3,79+by,c-10+w*.6,106+by,c-11+w,126],.9,NC,{on:1});LS(s,[c+4,79+by,c+10+w*.6,106+by,c+13+w,127],.9,NC,{on:1})}
  else{/* cúpula: la doctora injertada en su propia burbuja */
   [-1,1].forEach(function(d){for(i=0;i<3;i++){k=i;var X1=c+d*(20+k*13)+w,Y1=[132,126,114][i];s.poly([c+d*7,70+by,c+d*(13+k*4),76+by+k*2,X1+d*8,Y1-14,X1,Y1,X1-d*8,Y1-20,c+d*(6+k*3),96+by],"bl",function(X,Y){return d<0?(X<X1+4?3:2):(X>X1-2?0:2)},{ink:"tl"+d+i})}});
   BURB(s,c+1,106+by*.4,25,NC,p,0);s.fill(function(X,Y){var u=(X-c-1)/30,v=(Y-124)/7;return u*u+v*v<=1},[c-30,116,c+32,132],"mt",function(X,Y){return Y<121?3:X<c+4?2:0},{ink:"bs"});for(i=0;i<5;i++)FX(s,c-19+i*9,125+(ab(i-2)<1.5?1.5:0),4,2,(i+p.f)%3?"#ff3d55":"#fff36b",{on:1});for(i=0;i<3;i++)T(s,c-16+i*17,129,c-18+i*19,135,2.4,1.4,"mt",0);T(s,c-12,83+by,c+14,83+by,4,4,"mt",.2,{ink:"an"})}
  /* torso: traje oscuro, bata ceñida con solapas y cuello alto en punta */
  s.poly([c-9,52+by,c+11,52+by,c+8,76+by,c-6,76+by],"cu",sph(c,62+by,12,16,.05),{ink:"tr"});
  s.poly([c-17,54+by,c-6,50+by,c-3,64+by,c-5,78+by,c-11,77+by,c-12,68+by],"bl",function(X){return X<c-9?3:2},{ink:"t1"});s.poly([c+18,54+by,c+8,50+by,c+5,64+by,c+6,78+by,c+12,77+by,c+13,68+by],"bl",function(X){return X<c+10?2:0},{ink:"t2"});
  LS(s,[c-4,52+by,c,62+by,c+1,74+by],.7,NC,{on:1});LS(s,[c+6,52+by,c+2,62+by],.7,NC,{on:1});RC(s,c-12,75+by,25,4,"re",.1,{ink:"ci"});FX(s,c-2,75.6+by,5,3,NC);
  /* cabeza */
  var hx=c+2+(hit?5:tl?-3:td?4:0),hy=32+by+(td?8:hit?2:0);T(s,c+1,52+by,hx,hy+8,4,4,"cu",0);
  s.poly([hx-15,hy-6,hx-11,hy-14,hx-3,hy-18,hx+7,hy-17,hx+13,hy-12,hx+15,hy-2,hx+14,hy+14,hx+8,hy+7,hx-6,hy+7,hx-13,hy+17,hx-16,hy+6],"pe",function(X,Y){return X<hx-2&&Y<hy-4?3:X<hx+8?2:0},{ink:"pl"});
  E(s,hx-11,hy-17,6.6,6.6,"pe",.1,{ink:"mo"});T(s,hx-20,hy-25,hx-3,hy-10,1.3,1,"m2",.3);E(s,hx-20,hy-25,2.2,2.2,NC,.4);
  s.poly([hx-10,hy-11,hx+11,hy-11,hx+13,hy+1,hx+11,hy+9,hx+3,hy+17,hx-1,hy+17,hx-9,hy+9,hx-11,hy],"ca",function(X,Y){return X<hx+4?3:X<hx+9?2:0},{ink:"cr"});
  s.poly([hx-11,hy-1,hx-12,hy-14,hx+3,hy-17,hx+14,hy-13,hx+14,hy-1,hx+10,hy-10,hx+1,hy-13,hx-6,hy-10],"pe",function(X,Y){return Y<hy-12?3:2},{ink:"fl"});LS(s,[hx+5,hy-15,hx+10,hy-9,hx+11.4,hy-3],.9,NC,{onm:["pe"]});
  /* cubrebocas con dos filtros */
  s.poly([hx-6,hy+8,hx+8.4,hy+8,hx+8,hy+12,hx+3,hy+18,hx-1,hy+18,hx-6,hy+12],"re",function(X){return X<hx?3:X<hx+6?2:0},{ink:"mk"});E(s,hx-6,hy+13,4,4,"mt",.1,{ink:"fa"});E(s,hx+8,hy+13,3.6,4,"mt",0,{ink:"fb"});s.ell(hx-6,hy+13,1.6,1.6,NC,flat(3),{nol:1});s.ell(hx+8,hy+13,1.6,1.6,NC,flat(3),{nol:1});
  /* visor escáner con puntas */
  s.poly([hx-14,hy-5,hx-2,hy-5,hx+2,hy-3.6,hx+6,hy-5,hx+16,hy-6,hx+13,hy+3.4,hx+4,hy+3.4,hx+1.4,hy+1.6,hx-2,hy+3.4,hx-11,hy+3.4],"cu",flat(0),{ink:"vs"});
  if(p.eye==="c")FX(s,hx-10,hy-1,22,1,NC);else if(ph===2){[[-6,1],[7.4,-1]].forEach(function(q){var o=q[1];s.poly([hx+q[0]-5*o,hy-4+(td?2:0),hx+q[0]+4*o,hy-.6,hx+q[0]+3*o,hy+2.4,hx+q[0]-4*o,hy+2.4],NC,flat(3),{nol:1});FX(s,hx+q[0]-1+p.lk,hy-.4,2,2,"#ffffff")})}
  else{var vv=td?1:hit?3.4:2.4;s.poly([hx-11,hy-1-vv*.6,hx+1,hy-vv*.4,hx+13.6,hy-1.4-vv*.6,hx+12,hy+vv*.7,hx+1.4,hy+vv*.3,hx-9.6,hy+vv*.7],NC,flat(3),{nol:1});k=td?.5:(p.st==="idle"?.5+.5*sin(a):hit?.8:.5);FX(s,hx-8+k*16,hy-2,3,4,"#ffffff",{on:1});if(ph===3)LS(s,[hx-10,hy-5,hx+1,hy-1.8,hx+13,hy-6],.8,"#ff3d55")}
  /* cruz en la frente y cuello alto */
  FX(s,hx+1,hy-12.6,1.6,4.6,NC,{on:1});FX(s,hx-.6,hy-11,4.8,1.6,NC,{on:1});
  s.poly([c-14,56+by,c-6,50+by,c-7,40+by,c-19,31+by,c-21,47+by],"bl",function(X){return X<c-12?3:2},{ink:"c1"});s.poly([c+17,56+by,c+9,50+by,c+10,40+by,c+22,30+by,c+24,46+by],"bl",function(X){return X<c+16?2:0},{ink:"c2"});
  /* mano que sostiene la burbuja y mano que señala */
  var bx=c+(hit&&!ro?50:up?44:td?32:40),byy=(hit&&!ro?70:up?34:td?100:76)+by+p.s,br=ph===3?11:hit?17:15;
  T(s,c+16,57+by,c+27,(up?54:71)+by+(td?6:0),5.6,4.6,"bl",0,{ink:"b1"});T(s,c+27,(up?54:71)+by+(td?6:0),bx-6,byy+br*.72,4.6,3.6,"bl",.05,{ink:"b1"});if(ph<3||!td)BURB(s,bx,byy,br,NC,p,2);for(i=0;i<3;i++)T(s,bx-7,byy+br*.8,bx-3+i*5,byy+br*(.96-(i-1)*(i-1)*.12),1.7,1.1,"ca",.1);
  var mx=c+(up?-33:hit?-34:td?-22:-25),my=(up?36:hit?62:td?96:88)+by-p.s;T(s,c-15,57+by,c-27,(up?58:72)+by,5.8,4.8,"bl",.12,{ink:"b2"});T(s,c-27,(up?58:72)+by,mx,my,4.8,3.8,"bl",.12,{ink:"b2"});RC(s,mx-4,my-2,8,3.4,"re",.1);
  var am=up?-1.5:hit?-2.6:td?1.6:1.9;for(i=0;i<4;i++){k=am+(i-1.5)*.34;T(s,mx,my+1,mx+cos(k)*7,my+1+sin(k)*7,1.9,1.5,"cu",.2,{ink:"dd"+i%2});T(s,mx+cos(k)*7,my+1+sin(k)*7,mx+cos(k+.2)*13,my+1+sin(k+.2)*13,1.4,.5,NC,.2)}
  if(ro||tl)LS(s,[hx+14,hy,hx+30,hy-3+p.sh*2],.7,NC)}};

/* ======================= LA TORTILLADORA 3000 ======================= */
/* rodillo con dientes: tambor de tres bandas y cuñas que avanzan */
function RODI(s,x0,x1,y,r,d,ph,m,dm){var w=x1-x0;for(var X=x0-10+((ph%10)+10)%10;X<x1;X+=10)if(X>=x0-2&&X+9<=x1+2)s.poly([X,y+d*r*.6,X+9.4,y+d*r*.6,X+4.7,y+d*(r+9)],dm,function(a){return a<X+4.6?3:1},{nocast:1});s.rect(x0,y-r,w,r*2,m,function(a,b){return b<y-r*.35?3:b<y+r*.35?2:0},{ink:"ro"+d});for(X=x0+((ph%8)+8)%8;X<x1;X+=8)s.rect(X,y-r,1.4,r*2,m,flat(0),{on:1,nocast:1});E(s,x0,y,r*.7,r*1.15,m,.1,{ink:"re"});E(s,x1,y,r*.7,r*1.15,m,-.1,{ink:"re"})}
/* prensa de mano: dos platos con bisagra */
function PRENSA(s,x,y,d,ab_,m,m2,nc){E(s,x+d*1,y+3+ab_*5,15,4.6,m,-.05,{ink:"p1"});s.ell(x+d*1,y+1.6+ab_*5,12,2.6,"ma",flat(3),{nol:1});E(s,x,y-3-ab_*4,15,5,m,.15,{ink:"p2"});s.rect(x-14,y-3-ab_*4,28,1.6,nc,flat(3),{onm:[m],nocast:1});RC(s,x-4,y-10-ab_*4,8,6,m2,.15,{ink:"p3"})}
M.tortilladora={w:172,h:138,eh:104,face:[82,64],face96:[82,72],rim:["#ffb02e","#ff7a1f","#ff3d1f"],neo:["#ffb02e","#ff7a1f","#ff4a1f"],
 pal:[{mt:"#65709c",m2:"#434c78",or:"#ffb02e",ma:"#ffe9b4",di:"#dfe6f4",bo:"#2c1420",hu:"#564e78",be:"#3a3f62",ca:"#ff8a2a",vp:"#c8c4e0"},
  {mt:"#92749e",m2:"#644c78",or:"#ff7a1f",ma:"#ffd890",di:"#f0e0d0",bo:"#3c1420",hu:"#6a5478",be:"#43385a",ca:"#ff5a1f",vp:"#d8c8dc"},
  {mt:"#80566e",m2:"#583a52",or:"#ff4a1f",ma:"#ffb83a",di:"#ffb060",bo:"#7a1a14",hu:"#4a3450",be:"#33263e",ca:"#ff3a14",vp:"#a87a78"}],
 al:function(m){return m==="vp"?.55:m==="hu"?.85:null},
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,NC=["#ffb02e","#ff7a1f","#ff4a1f"][ph-1],c=80+x*.7,sq=tl?4*p.k:hit?-3:td?4:rd(p.s),T0=(ph===3?51:46)+sq+y*.4,ab_=hit?9:tl?-1:td?4:1.5+p.s*.8,rl=p.run||hit?p.f*3:p.f*1.34;
  /* chimeneas con humo */
  var CH_=ph===1?[[-36,12]]:ph===2?[[-40,8],[-28,18]]:[[-42,6],[-31,14],[44,10]];CH_.forEach(function(q,j){var X=c+q[0],Y=q[1]+sq;for(i=0;i<4;i++){k=((i/4+p.f/ (NF[p.st]>6?6:NF[p.st])/4+j*.1)%1);var r=3.5+k*6;if(Y-k*16>-2||1)E(s,X-3+sin(k*5+j)*4-k*8,Math.max(8,Y-3-k*14),r,r*.8,"hu",.05-k*.1)}RC(s,X-5.5,Y+2,11,50,"m2",.1,{ink:"ch"+j});RC(s,X-7.5,Y,15,5,"mt",.15,{ink:"cp"+j});FX(s,X-5,Y+10,10,2,NC,{on:1});if(ph===3||hit)FU(s,X,Y+1,ph===3?13+(p.f+j)%2*3:8,5,"#e0301a","#ff8a1f","#fff0a0",sin(a+j)*2)});
  /* tolva con masa que se desborda (o fuego en la fase 3) */
  if(ph===3){for(i=0;i<5;i++)FU(s,c-15+i*9,T0-25,20-ab(i-2)*4+((p.f+i)%3)*2.5+(hit?4:0)-(td?12:0),7.5,"#d8281a","#ff8a1f","#fff0a0",sin(a+i*1.3)*3)}
  else{E(s,c+3,T0-26,18,7.5,"ma",.15);E(s,c-5,T0-31-(tl?3:0),9,6.6,"ma",.25);E(s,c+9,T0-32-(tl?2:0)-p.c,7.6,6,"ma",.1);if(ph===2)[-9,3,13].forEach(function(q,j){k=((p.f/6+j*.37)%1);E(s,c+q,T0-33-k*4,1.5+k*3.2,1.5+k*3.2,"ma",.3)})}
  s.poly([c-23,T0-26,c+29,T0-26,c+17,T0+1,c-11,T0+1],"mt",function(X){return X<c-9?3:X<c+12?2:0},{ink:"to"});s.poly([c-26,T0-29,c+32,T0-29,c+30,T0-23,c-24,T0-23],"mt",function(X,Y){return Y<T0-27?3:X<c+10?2:0},{ink:"tb"});FX(s,c-22,T0-24.4,50,1.4,NC,{on:1});
  if(ph<3)[[-20,9],[-8,5],[22,12]].forEach(function(q,j){T(s,c+q[0],T0-27,c+q[0]+1,T0-24+q[1]+p.s*(j%2?1:-1),3.4,2.6,"ma",.1,{ink:"go"})});
  /* patas: zancas con ruedas de hule */
  [[-36,-1],[34,1],[-16,1],[16,-1]].forEach(function(q,j){var X=c+q[0]+(p.run?p.s*3*q[1]:0),at=j<2;T(s,c+q[0]*.92,112,X,122,6.5,5,"m2",at?-.2:.1,{ink:"pt"+j});E(s,X+2,128,at?6.6:8,at?6:7,"be",.05,{ink:"ru"+j});E(s,X+2,128,3,3,"mt",.2);FX(s,X+1.4,127.4,1.6,1.6,NC)});
  /* brazo del otro lado */
  var up=tl||ro?1:0,L1=[c+56,(up?46:hit?66:td?94:72)+y],P1=[c+(up?60:hit?72:td?60:66),(up?24:hit?98:td?122:96)+y+p.s],L2=[c-54,(up?46:hit?70:td?94:74)+y],P2=[c-(up?58:hit?54:td?58:62),(up?24:hit?102:td?122:98)+y-p.s];
  function braz(l,q,d,ink){T(s,c+d*40,64+sq,l[0],l[1],6.5,5.4,"m2",d<0?.1:-.1,{ink:ink});T(s,l[0],l[1],q[0],q[1]-8,5,4,"mt",d<0?.1:-.1,{ink:ink});LN(s,l[0]-d*4,l[1],q[0]-d*4,q[1]-10,1,"#c8d0ea",{on:0});E(s,l[0],l[1],6.4,6.4,"mt",.1,{ink:ink+"c"});s.ell(l[0],l[1],2.6,2.6,NC,flat(3),{nol:1});PRENSA(s,q[0],q[1],d,up?1:hit?0:.5+p.s*.12,"mt","m2",NC)}
  braz(L1,P1,1,"b1");
  /* aletas de calor abiertas en la fase 3 */
  if(ph===3)[-1,1].forEach(function(d){for(i=0;i<3;i++){var Y=T0+12+i*17;s.poly([c+d*36,Y,c+d*36,Y+13,c+d*(58-i*3),Y+4-(hit?4:0),c+d*(62-i*3),Y-9-(hit?5:0)],"mt",function(X){return d<0?(X<c-48?3:2):(X>c+48?0:2)},{ink:"al"+d+i});LS(s,[c+d*37,Y+10,c+d*(57-i*3),Y+2-(hit?4:0)],1.1,"#ff6a1f",{on:1})}});
  if(ph>1){E(s,c+44,T0+3,12,15,"mt",.05,{ink:"kd"});s.rect(c+31,T0+1,26,2.4,"or",flat(3),{onm:["mt"]});E(s,c+46,T0-14,3.4,4,"or",.1);T(s,c+36,T0-6,c+30,T0-20,2,2,"m2",.2)}
  /* cuerpo: costado, frente y tapa */
  s.poly([c+30,T0,c+46,T0-5,c+48,108,c+34,118],"m2",function(X,Y){return Y<T0+10?2:0},{ink:"co"});for(i=0;i<4;i++)LN(s,c+36,T0+14+i*11,c+44,T0+11+i*11,1,ph===3?"#ff6a1f":"#161226",{on:1});
  s.poly([c-40,T0,c+31,T0,c+35,118,c-44,118],"mt",function(X,Y){return Y<T0+3?3:(X-c)*.5+(Y-T0)*.55<-6?3:(X-c)*.5+(Y-T0)*.55<40?2:0},{ink:"fr"});
  if(ph===2){s.poly([c+17,T0+3,c+29,T0+3,c+30,T0+24,c+24,T0+20],"bo",flat(1),{nol:1});LS(s,[c+20,T0+5,c+27,T0+9,c+21,T0+13,c+28,T0+17],1,"#ff8a1f",{onm:["bo"]})}
  if(ph===3)[[-36,8,-28,22,-33,34,-26,44],[27,6,22,18,29,30,25,44],[-6,4,0,14,-4,22]].forEach(function(q){var z=[];for(i=0;i<q.length;i+=2)z.push(c+q[i],T0+q[i+1]);LS(s,z,1.5,"#ff3a14",{onm:["mt"]});LS(s,z,.6,"#ffd85a",{on:1})});
  s.rect(c-43,111,77,6,"or",function(X){return X<c-20?3:2},{on:1});s.fill(function(X,Y){return Y>=111&&Y<117&&(((X+Y)%10)+10)%10<5},[c-43,111,c+35,117],"be",flat(0),{onm:["or"],nocast:1});
  /* boca: hoyo con brasa, dos rodillos que muelen */
  var my=89+sq*.5,mo=10.5+ab_;s.poly([c-37,my-mo-3,c+29,my-mo-3,c+32,my+mo+4,c-40,my+mo+4],"bo",flat(ph===3?2:0),{nol:1});s.rect(c-30,my-(hit||ph===3?mo*.5:1.4),54,hit||ph===3?mo:2.8,NC,flat(hit||ph===3?3:1),{onm:["bo"],nol:1});if(hit)s.rect(c-26,my-3,46,6,"#fff3b0",null,{fx:1,nol:1});
  /* banda-lengua con tortillas */
  var LL=hit&&!ro?1:tl?.45:td?1.05:.78+p.s*.04,bx=c-3+(hit?8:4),y1=my+3,y2=my+8+LL*34;s.poly([c-17,y1,c+12,y1,bx+17,y2,bx-19,y2],"be",function(X,Y){return(rd(Y+p.f*3)%6)<1.5?0:2},{ink:"le"});LN(s,c-17,y1,bx-19,y2,1.2,NC,{on:1});LN(s,c+12,y1,bx+17,y2,1.2,PX.ramp(NC)[1],{on:1});
  for(i=0;i<3;i++){k=((i/3+p.f/18*(hit?2:1))%1);if(k<.12||k>.94)continue;var tx=c-3+(bx-c+2)*k,ty=y1+(y2-y1)*k;E(s,tx,ty,8+k*4,2.6+k*1.6,"ma",.2,{on:1,ink:"tt"+i});s.dots([tx-3,ty,tx+2,ty+1],"#b8702a",2,1)}
  E(s,bx-1,y2,19,4.4,"mt",.05,{ink:"rl"});FX(s,bx-15,y2-.6,28,1.4,NC,{on:1});
  RODI(s,c-36,c+28,my-mo-1,5.6,1,rl,"mt","di");s.rect(c-17,my+mo-9,30,1,"be",flat(0),{on:1});RODI(s,c-38,c-18,my+mo+1,5,-1,-rl,"mt","di");RODI(s,c+13,c+30,my+mo+1,5,-1,-rl,"mt","di");
  /* manómetros por ojos con la aguja de pupila */
  [[-20,14,1],[13,12.4,-1]].forEach(function(q){var X=c+q[0],Y=T0+15,r=q[1],e=p.eye;E(s,X,Y,r,r,"or",.05,{ink:"mn"});s.ell(X,Y,r-2.6,r-2.6,"#fff4d0",flat(e==="c"?0:3),{nol:1});if(e==="c"||e==="t"){s.rect(X-r,Y-r,r*2,e==="c"?r*2:r+1,"m2",function(u,v){return v>Y+(e==="c"?r-5:-1.6)?0:2},{onm:["#fff4d0"],nocast:1,nol:1});if(e==="c")return}
   for(i=0;i<7;i++){k=-PI-.35+i*(PI+.7)/6;FX(s,X+cos(k)*(r-4.6)-.6,Y+sin(k)*(r-4.6)-.6,1.4,1.4,i>4?"#ff3d2a":"#5a4a60",{on:1})}
   k=(e==="m"?-.35:e==="t"?-PI+.2:-1.25+p.s*.3)+(p.sh||0)*.2;s.ell(X+(p.lk?1.4:0),Y+1,3.4,3.4,K,flat(0),{on:1,nol:1});LN(s,X,Y+1,X+cos(k)*(r-4),Y+1+sin(k)*(r-4),1.1,"#ff2a1f",{on:1});FX(s,X-1,Y,2,2,"#ffffff",{on:1});
   var m1=e==="m"?1:0;s.poly([X-q[2]*(r+2),Y-r-3+m1,X+q[2]*(r+1),Y-r+4+m1*3,X+q[2]*(r+1),Y-r+8.4+m1*3,X-q[2]*(r+2),Y-r+1.6+m1],"m2",function(u,v){return 2},{ink:"cj"})});
  /* placa de modelo y franja de peligro */
  s.rect(c-9,T0+28,14,3.6,"or",flat(3),{on:1});for(i=0;i<4;i++)FX(s,c-7+i*3,T0+29,1.6,1.6,(i+p.f)%4?"#3a1a14":"#ffffff",{on:1});
  [[-37,T0+4],[26,T0+4]].forEach(function(q){s.ell(c+q[0],q[1],1.6,1.6,"di",flat(3),{on:1,nol:1})});
  braz(L2,P2,-1,"b2");
  /* chorros de vapor */
  if(ph===2||tl){[-1,1].forEach(function(d){for(i=0;i<3;i++){k=(i/3+p.f/6)%1;E(s,c+d*(44+k*18),T0+4-k*14,2.4+k*4.6,2+k*3.8,"vp",.2,{nocast:1})}})}
  if(hit&&!ro)for(i=0;i<5;i++)FX(s,P1[0]-16+i*8,P1[1]+12+(i%2)*3,3,2,i%2?"#ffffff":NC)}};

/* ======================= EL GRAN APAGÓN ======================= */
/* foco: fundido casi siempre; solo brilla cuando va a doler */
function FOCO(s,x,y,r,on,nc,d){d=d||1;RC(s,x-r*.55,d>0?y-r*1.75:y+r*.8,r*1.1,r,"mt",0,{ink:"fb"});if(on){s.ell(x,y,r+1.6,r+1.6,nc,flat(1),{nol:1});s.ell(x,y,r,r,nc,flat(3),{nol:1});s.ell(x,y,r*.5,r*.5,"#ffffff",flat(4),{nol:1})}else{E(s,x,y,r,r,"vd",0,{ink:"fv"});LS(s,[x-r*.4,y+r*.3,x-r*.1,y-r*.3,x+r*.2,y+r*.2,x+r*.5,y-r*.3],.45,"#1a1428",{on:1});FX(s,x-r*.55,y-r*.6,1.6,1.6,"#b8b4dc",{on:1})}}
/* haz de cables que remata en garra de clavijas */
function CABLES(s,x0,y0,x1,y1,x2,y2,r,ink,a){var j;for(j=0;j<3;j++){var o=(j-1)*r*.85,w=sin(a+j*2)*1.6;TB(s,CV([x0+o*.6,y0-o,r,x1+o+w,y1-o*.6,r*.92,x2+o*.5,y2-o*.3,r*.72],4),j===1?"ca":"c2",.06-j*.04,{ink:ink+j})}}
function CLAVIJA(s,x,y,a,k,nc,on,ink){E(s,x,y,8*k,8*k,"mt",.05,{ink:ink});for(var i=0;i<4;i++){var b=a+(i-1.5)*.44,x1=x+cos(b)*7*k,y1=y+sin(b)*7*k,x2=x+cos(b)*13*k,y2=y+sin(b)*13*k;T(s,x1,y1,x2,y2,2.8*k,2.3*k,"mt",.05,{ink:ink+i%2});T(s,x2,y2,x2+cos(b+.12)*10*k,y2+sin(b+.12)*10*k,2*k,.6,on?"ne":"cu",.2,{ink:ink+i%2})}s.ell(x,y,2.8*k,2.8*k,on?nc:"#1a1428",flat(on?4:0),{nol:1})}
M.apagon={w:176,h:138,eh:116,fly:1,face:[92,42],rim:["#9a86ea","#a894ff","#ff6a2a"],neo:["#fff36b","#fff36b","#ff5a2a"],
 pal:[{hu:"#524690",h2:"#3a3268",mt:"#5a5a84",vd:"#6a6a94",ca:"#3a365e",c2:"#2c2848",ce:"#a8a0c8",cu:"#b0703a",ne:"#ffe93a",co:"#1c1630"},
  {hu:"#4c3ea0",h2:"#362c78",mt:"#5a5a90",vd:"#6a6aa0",ca:"#3c3470",c2:"#2a2454",ce:"#b0a4d8",cu:"#b0703a",ne:"#ffe93a",co:"#1c1638"},
  {hu:"#5a3c74",h2:"#402a54",mt:"#54486c",vd:"#6a5a80",ca:"#3a2a4c",c2:"#2a1e38",ce:"#9a88a8",cu:"#a85a30",ne:"#ff6a1f",co:"#3a0a18"}],
 al:function(m,x,y){return(m==="hu"||m==="h2")&&y>112?cl(1-(y-112)/30,.4,1):null},
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,NC=["#ffe93a","#ffe93a","#ff6a1f"][ph-1],on=hit||tl&&p.f%2===1,c=88+x*.8,by=y+(td?4:0),hx=c+4+(hit?6:tl?-4:td?4:p.s),hy=(ph===3?41:36)+by+(td?12:hit?3:ro?-3:tl?3:0);
  /* fase 2 y 3: crucetas de alta tensión a la espalda */
  if(ph>1){[[24,56],[42,68]].forEach(function(q,j){var Y=q[0]+by+(td?6:0),L=q[1]-(ph===3?8:0);T(s,c-L,Y+(ph===3?j*6-6:0),c+L,Y-(ph===3?j*8-4:0),2.6,2.6,"mt",.1,{ink:"cz"});for(i=0;i<8;i++)LN(s,c-L+i*L/4,Y+2,c-L+(i+.5)*L/4,Y+8,.8,"#4a4878",{nol:0});[-1,1].forEach(function(d){for(i=0;i<3;i++)E(s,c+d*(L-1),Y+6+i*3.6,4.4-i*.5,2,"ce",.1);if(hit||(p.f+j)%4===0&&!td)RY(s,c+d*(L-1),Y+17,c+d*(L-6),Y+34,p.f+j*3+d,NC,.9)})});T(s,c-8,14+by,c-20,92+by,2.6,3,"mt",.1);T(s,c+8,14+by,c+20,92+by,2.6,3,"mt",-.1)}
  /* humo: masas con filo y jirones que se deshacen */
  for(i=0;i<9;i++){k=(i-4)/4;var q0=sin(a+i*1.4)*4,X=c+k*34,L=[18,30,24,36,30,38,24,32,16][i];TB(s,CV([X,92+by,11-ab(k)*3,X+k*9+q0*.5,106+by*.5,8,X+k*16+q0-(p.run?10:0),108+L*.75,1],3),i%2?"h2":"hu",.02)}
  E(s,c-26,68+by,25,22,"h2",0);E(s,c+28,68+by,25,22,"h2",-.1);E(s,c,82+by,34,27,"hu",.02);E(s,c-20,58+by,21,17,"hu",.12);E(s,c+22,59+by,20,17,"hu",0);
  [[-44,60,-2.7,20],[-40,50,-2.2,18],[46,60,-.45,20],[42,50,-.95,18],[-48,76,2.9,15],[50,76,.25,15]].forEach(function(q,j){var z=q[2]+sin(a+j)*.12,l=q[3]*(ph===3?1.35:1);T(s,c+q[0]*.8,q[1]+by+4,c+q[0]*.8+cos(z)*l*1.4,q[1]+by+sin(z)*l*1.2,9,.6,j%2?"hu":"h2",.05)});
  /* brazos de cable: dos, o cuatro desde la fase 2 */
  var up=tl||ro;function brz(d,lo){var H=up?[c+d*(lo?62:52),(lo?52:24)+by]:hit?[c+d*(lo?60:56)+8,(lo?112:86)+by]:td?[c+d*(lo?58:44),124]:[c+d*(lo?64:58),(lo?70:100)+by+p.s*d*1.6],J=[c+d*(lo?58:56),(up?(lo?70:52):lo?82:66)+by];CABLES(s,c+d*26,(lo?74:62)+by,J[0],J[1],H[0],H[1],lo?3.2:4.4,"ar"+d+(lo?"l":""),a);CLAVIJA(s,H[0],H[1]+3,up?-1.57+d*.15:hit?PI/2-d*.5:td?1.57:1.57-d*.25,lo?.78:1,NC,on||ph===3&&p.f%3===0,"cl"+d+lo);if(on)RY(s,H[0],H[1]+(up?-8:12),H[0]+d*(up?-22:6),H[1]+(up?-14:30),p.f+d+3,NC,.9)}
  if(ph>1){brz(-1,1);brz(1,1)}brz(1,0);
  /* transformador: tambor con aletas, tapa y aisladores */
  var tw=20,t0=62+by,t1=108+by*.6;for(i=0;i<3;i++)[-1,1].forEach(function(d){s.rect(c+d*(tw+2+i*3)-1.2,t0+8+i*2,2.4,t1-t0-14-i*4,"mt",flat(d<0?2:0),{ink:"al"+i%2})});
  RC(s,c-tw,t0,tw*2,t1-t0,"mt",.08,{ink:"tr"});s.ell(c,t1,tw,4.4,"mt",flat(0),{ink:"tr"});E(s,c,t0,tw+2,5,"mt",.25,{ink:"ta"});[t0+9,t1-6].forEach(function(Y){s.rect(c-tw,Y,tw*2,2,"mt",flat(0),{on:1,nocast:1})});
  var ny=82+by*.8;
  if(ph<3){s.poly([c-13,ny-10,c+13,ny-10,c+15,ny,c+13,ny+11,c-13,ny+11,c-15,ny],"co",flat(1),{ink:"nu"});s.poly([c+3,ny-8,c-7,ny+2,c-1,ny+2,c-4,ny+10,c+7,ny-1.6,c+1,ny-1.6],on?NC:"ne",flat(on?4:td?0:2),{nol:1});if(on)LS(s,[c+1,ny-5,c-3,ny+1,c+1,ny+1,c-1,ny+6],.8,"#ffffff")}
  else{/* fase 3: el tambor reventado es una boca al rojo */
   var ab_=hit?4:tl?-2:p.s;s.poly([c-19,ny-13-ab_,c-8,ny-9-ab_,c,ny-14-ab_,c+9,ny-9-ab_,c+19,ny-13-ab_,c+21,ny+3,c+14,ny+14+ab_,c+4,ny+11+ab_,c-6,ny+15+ab_,c-16,ny+11+ab_,c-21,ny+2],"co",flat(2),{ink:"nu"});s.ell(c,ny+1,13,8+ab_*.7,"ne",flat(hit?3:1),{onm:["co"],nol:1});s.ell(c,ny+1,8,4.4+ab_*.7,hit?"#ffffff":"#ffb02e",flat(4),{onm:["ne"],nol:1});for(i=0;i<5;i++){s.poly([c-17+i*7,ny-14-ab_,c-11+i*7,ny-14-ab_,c-14+i*7,ny-5-ab_],"mt",flat(i<2?3:2),{ink:"d1"});s.poly([c-17+i*7,ny+15+ab_,c-11+i*7,ny+15+ab_,c-14+i*7,ny+6+ab_],"mt",flat(i<2?2:0),{ink:"d2"})}}
  /* cabeza de sombra con cuernos de aislador */
  [[-1,-13,-2.0],[1,13,-1.14]].forEach(function(q){var X=hx+q[1],Y=hy-9,l=ph===3?1.12:1;for(i=0;i<4;i++)E(s,X+cos(q[2])*(3+i*5.4*l),Y+sin(q[2])*(3+i*5.4*l),6.6-i*1.2,3.2,"ce",q[0]<0?.15:0,{ink:"is"+i%2});var ex=X+cos(q[2])*25*l,ey=Y+sin(q[2])*25*l;E(s,ex,ey,2.8,2.8,on?NC:"mt",.3);if(on)RY(s,ex,ey,ex+q[0]*14,ey-6+p.f*3,p.f+q[0]+2,NC,.8)});
  if(on||p.f===3&&ph>1)RY(s,hx-22,hy-31,hx+24,hy-31,p.f+5,NC,.9);
  s.poly([hx-22,hy+4,hx-20,hy-10,hx-10,hy-18,hx-3,hy-15,hx+5,hy-20,hx+13,hy-15,hx+21,hy-9,hx+24,hy+6,hx+18,hy+18,hx+8,hy+25,hx-6,hy+25,hx-17,hy+17],"hu",sph(hx-2,hy,24,24,-.05),{ink:"cb"});
  s.poly([hx-17,hy-3,hx+19,hy-3,hx+18,hy+12,hx+8,hy+20,hx-6,hy+20,hx-15,hy+11],"h2",flat(0),{on:1,nocast:1});
  /* ojos: lo único que siempre se ve */
  [[-8,1],[11,-1]].forEach(function(q){var d=q[1],X=hx+q[0]+p.lk,Y=hy+3;if(p.eye==="c"){LN(s,X-6,Y+1,X+6,Y+1,.8,NC);return}var e=p.eye==="t"?.35:hit?1.25:1;s.poly([X-d*8,Y-7*e,X+d*7,Y-.4,X+d*6,Y+4*e,X-d*3,Y+5*e,X-d*8,Y+1],"ne",flat(p.eye==="t"?1:3),{nol:1});if(p.eye!=="t")s.poly([X-d*5,Y-3*e,X+d*3,Y+.4,X+d*2,Y+2.6,X-d*3,Y+3],"#ffffff",flat(4),{nol:1})});
  if(ph>1||hit)LS(s,[hx-9,hy+14,hx-5,hy+(hit?18:16),hx-2,hy+13,hx+2,hy+(hit?19:16),hx+6,hy+13,hx+9,hy+(hit?18:16),hx+13,hy+13],hit?1.3:.8,NC);
  brz(-1,0);
  /* focos fundidos clavados en el humo */
  [[-30,56,5.4],[31,54,5],[-37,76,4.4],[38,75,4.6],[-24,92,4]].forEach(function(q,j){FOCO(s,c+q[0]+sin(a+j)*.8,q[1]+by,q[2],on&&(p.f+j)%2===0||ph===3&&!td&&(p.f+j)%5===0,NC)})}};

/* ======================= EL APAGADOR (secreto) ======================= */
/* placa de apagador: palanca y foco testigo; ab 0 arriba (vivo) · 1 abajo (apagado) */
function PLACA(s,x,y,a,k,ab_,nc,ink){var R=rot(x,y,a),q;s.poly(pts(R,[-13*k,-18*k,11*k,-18*k,13*k,-16*k,13*k,18*k,-11*k,18*k,-13*k,16*k]),"pl",function(X,Y){var u=(X-x)*cos(a)+(Y-y)*sin(a),v=-(X-x)*sin(a)+(Y-y)*cos(a);return u<-9*k||v<-14*k?3:u>9*k||v>14*k?0:2},{ink:ink});
 s.poly(pts(R,[-6*k,-10*k,6*k,-10*k,6*k,10*k,-6*k,10*k]),"va",flat(0),{on:1,nocast:1});
 q=ab_>.5?[-4*k,0,4*k,0,4.6*k,11*k,-4.6*k,11*k]:[-4.6*k,-11*k,4.6*k,-11*k,4*k,1*k,-4*k,1*k];s.poly(pts(R,q),"ro",function(X,Y){var v=-(X-x)*sin(a)+(Y-y)*cos(a);return ab_>.5?(v>7*k?3:1):(v<-7*k?3:2)},{ink:ink+"t"});
 [-14.4,14.4].forEach(function(v){q=R(0,v*k);s.ell(q[0],q[1],1.7*k,1.7*k,"va",flat(1),{on:1,nol:1});FX(s,q[0]-1,q[1]-.4,2,1,"#f0ecff",{on:1})});q=R(8.6*k,-13*k);FX(s,q[0]-1,q[1]-1,2,2,ab_>.5?"#ffffff":nc,{on:1})}
/* mano enorme de huesos largos: la palma va detrás de la placa y los dedos la abrazan */
function MANAZA(s,x,y,a,k,d,m,ink,cb){var R=rot(x,y,a),q,i,p1,p2,p3;q=R(-6*k*d,10*k);E(s,q[0],q[1],13*k,14*k,m,.05,{ink:ink});if(cb)cb();for(i=0;i<4;i++){p1=R(-14*k*d,(-10+i*7.6)*k);p2=R(-20*k*d,(-15+i*8.6)*k);p3=R((1-i*.6)*k*d,(-13+i*7.8)*k);T(s,p1[0],p1[1],p2[0],p2[1],3.2*k,3.4*k,m,.1,{ink:ink+i});T(s,p2[0],p2[1],p3[0]-9*k*d*cos(a),p3[1]-9*k*d*sin(a),3.4*k,2.6*k,m,.1,{ink:ink+i});var e=R((-1-i*.6)*k*d,(-12+i*7.6)*k);T(s,p3[0]-9*k*d*cos(a),p3[1]-9*k*d*sin(a),e[0],e[1],2.4*k,.5,"un",.2,{ink:ink+i})}}
M.apagador={w:166,h:140,eh:118,face:[76,34],face96:[84,48],rim:["#ff2d4a","#ff2d4a","#ff5a3c"],neo:["#ff2d4a","#ff2d4a","#ff5a3c"],
 pal:[{ca:"#4c3e74",c2:"#362a5a",va:"#120c1e",ma:"#6a5c80",un:"#d8cce0",pl:"#b8b2cc",ro:"#ff2d4a",vd:"#5c5474",mt:"#5a5270"},
  {ca:"#523a70",c2:"#3a2652",va:"#160a18",ma:"#70587c",un:"#e8ccd8",pl:"#c0b0c4",ro:"#ff2d4a",vd:"#5c4c68",mt:"#5e4e68"},
  {ca:"#542e62",c2:"#381c46",va:"#1c0612",ma:"#6c4a68",un:"#ffb8b0",pl:"#c8aab4",ro:"#ff3a2c",vd:"#58405c",mt:"#5c4460"}],
 al:function(m,x,y,p){return p.ph===3&&(m==="ca"||m==="c2")&&y>112?cl(1-(y-112)/34,.35,1):null},
 draw:function(s,p){var ph=p.ph,x=p.x,y=p.y,hit=p.hit,tl=p.tl,td=p.td,ro=p.roar,a=p.a,i,k,NC="#ff2d4a",c=76+x*.7,by=y+(td?3:0),w=p.s*2+(p.run?-7:0)+(hit?-4:0)+(tl?4:0),off_=hit||p.eye==="c"?1:0;
  /* fase 3: alas de oscuridad en filos */
  if(ph===3)[-1,1].forEach(function(d){for(i=0;i<5;i++){k=-1.32+i*.42+(tl||ro?-.14:hit?.1:td?.4:p.s*.03);var L=[62,70,68,58,44][i],X=c+d*10,Y=58+by,ex=X+d*cos(k)*L,ey=Math.max(3,Y+sin(k)*L),nx=sin(k)*7,ny=cos(k)*7;s.poly([X+d*nx,Y-ny,X+d*cos(k)*L*.55+d*nx*1.3,Y+sin(k)*L*.55-ny*1.3,ex,ey,X+d*cos(k)*L*.5-d*nx*1.2,Y+sin(k)*L*.5+ny*1.2,X-d*nx,Y+ny],i%2?"ca":"c2",function(u,v){return((u-X)*-sin(k)*d+(v-Y)*cos(k))<0?2:0},{ink:"al"+i%2+d})}});
  /* capa: planos verticales con orilla deshecha */
  var hem=ph===3?126:134,wd=ph===2?46:ph===3?36:38,n=ph===3?7:9,z=[c-20,50+by,c+22,50+by,c+28,74+by];z.push(c+wd+w*.7,hem-14);for(i=n;i>=0;i--){k=i/n;z.push(c-wd+w+k*wd*2,hem-(i%2?0:15)+sin(a+i*1.2)*2+ab(k-.5)*-4)}z.push(c-wd+w*.7,hem-14,c-26,74+by);
  s.poly(z,"ca",function(X,Y){var v=(Y-50-by)/84,u=(X-c-w*v*v)/(20+v*(wd-18)),f=u*4.2+sin(v*3+u*5)*.25;f-=Math.floor(f);return u<-.86?3:f<.2?0:f<.62?2:u<0?2:0},{ink:"cp"});
  s.poly([c+5,60+by,c+16,60+by,c+wd*.86+w,hem-10,c+wd*.3+w,hem-6],"c2",flat(0),{onm:["ca"],nocast:1});
  if(ph>1){/* capa abierta: adentro solo hay focos muertos, y ojos */var oA=ph===2?17:13;s.poly([c-4,56+by,c+8,56+by,c+oA+4,84+by,c+oA+w,hem-12,c+w,hem-4,c-oA+w,hem-12,c-oA+2,84+by],"va",flat(0),{ink:"ab"});LS(s,[c-4,56+by,c-oA+2,84+by,c-oA+w,hem-12],.8,"#7a1a38",{on:1});LS(s,[c+8,56+by,c+oA+4,84+by,c+oA+w,hem-12],.8,"#7a1a38",{on:1});
   [[-5,76,0],[8,84,1],[-3,96,2],[9,104,3],[1,113,4]].forEach(function(q,j){if((p.f+j*2)%7===0&&!hit)return;var X=c+q[0]+w*(q[1]-60)/80,Y=q[1]+by*.7,e=hit?1.4:1;s.poly([X-3.4*e,Y-1.4*e,X+3.4*e,Y+.4,X+2*e,Y+2*e,X-2.6*e,Y+1.6*e],"ro",flat(j%2?3:2),{on:1,nol:1});FX(s,X-.6,Y-.2,1.4,1.4,"#ffd8d0",{on:1})})}
  /* rosario de focos fundidos */
  if(ph===1)for(i=0;i<7;i++){k=(i-3)/3;var fx=c+1+k*17,fy=60+by+(1-k*k)*17+p.c*.4;if(i<6)LN(s,fx,fy,c+1+(k+1/3)*17,60+by+(1-(k+1/3)*(k+1/3))*17,.6,"#6a5c80");E(s,fx,fy+3,3.2,3.6,"vd",.05,{ink:"rs"+i%2});RC(s,fx-1.6,fy-1.6,3.2,2.4,"mt",.1)}
  /* hombreras en punta */
  [[-1,.1],[1,-.1]].forEach(function(q){var d=q[0];s.poly([c+d*6,50+by,c+d*18,45+by,c+d*(ph===1?33:38),(ph===1?44:36)+by,c+d*30,62+by,c+d*24,72+by,c+d*12,62+by],"ca",function(X,Y){return d<0?(Y<54+by?3:2):(Y<50+by?2:0)},{ink:"ho"+d})});
  /* capucha alta con la punta vencida hacia atrás */
  var hx=c+2+(hit?6:tl?-4:td?4:p.s*.6),hy=(ph===3?42:36)+by+(td?11:hit?3:tl?2:ro?-3:0);
  if(ph===3)for(i=0;i<5;i++){k=-PI/2+(i-2)*.42;var X1=hx+cos(k)*20,Y1=hy-6+sin(k)*18,X2=hx+cos(k)*30,Y2=Math.max(9,hy-6+sin(k)*28);T(s,X1,Y1,X2,Y2,2,1.4,"mt",.1);var enc=hit||(p.f+i)%5===0;E(s,X2,Y2,4.8,5.2,enc?"ro":"vd",.1,{ink:"cr"+i%2});if(enc)FX(s,X2-1,Y2-1,2,2,"#ffffff")}
  s.poly([hx-17,hy+20,hx-18,hy+2,hx-14,hy-12,hx-(ph===3?9:24),hy-(ph===3?18:30)+p.s,hx-4,hy-22,hx+10,hy-14,hx+18,hy,hx+19,hy+12,hx+15,hy+22,hx+1,hy+27],"ca",function(X,Y){var u=X-hx+(Y-hy)*.3;return u<-10?3:u<8?2:0},{ink:"cb"});
  s.poly([hx-10,hy+13,hx-10,hy+1,hx-5,hy-8,hx+5,hy-10,hx+13,hy-3,hx+14,hy+10,hx+9,hy+19,hx+2,hy+23,hx-6,hy+19],"va",flat(0),{ink:"vc"});LS(s,[hx-10,hy+12,hx-10,hy+1,hx-5,hy-8,hx+5,hy-10],.6,"#8a7aa8",{onm:["ca"]});
  [[-3,1],[8.4,-1]].forEach(function(q){var d=q[1],X=hx+q[0]+p.lk,Y=hy+2;if(p.eye==="c"){LN(s,X-4,Y+1,X+4,Y+1,.7,NC);return}var e=p.eye==="t"?.35:hit?1.35:1;s.poly([X-d*5.6,Y-5*e,X+d*5,Y-.6,X+d*4,Y+3*e,X-d*3,Y+3.4*e],"ro",flat(p.eye==="t"?1:3),{nol:1});if(p.eye!=="t")s.poly([X-d*3,Y-2*e,X+d*2,Y+.2,X+d*1,Y+2,X-d*2,Y+1.8],"#fff0e0",flat(4),{nol:1})});
  if(ph===3||hit){var g=hit?5:2.6;s.poly([hx-6,hy+9,hx+2,hy+11,hx+11,hy+8,hx+8,hy+11+g,hx+2,hy+13+g,hx-3,hy+11+g],"ro",flat(hit?3:1),{onm:["va"],nol:1});for(i=0;i<5;i++)s.poly([hx-5+i*3.2,hy+9.4,hx-2.2+i*3.2,hy+9.6,hx-3.6+i*3.2,hy+13],"va",flat(0),{onm:["ro"],nol:1})}
  /* mano izquierda: garra vacía en la fase 1, segunda placa después */
  var up=tl||ro;
  if(ph===1){var mx=c-(up?46:hit?44:td?26:36)+w*.3,my=(up?52:hit?70:td?116:92)+by+p.s;s.poly([c-24,56+by,c-12,62+by,mx+7,my-2,mx-6,my-1,c-(up?46:38),(up?70:72)+by],"c2",function(X,Y){return X<c-28?3:2},{ink:"mg"});k=up?-1.4:hit?2.4:1.75;for(i=0;i<4;i++){var b=k+(i-1.5)*.3,x1=mx+cos(b)*11,y1=my+sin(b)*11;T(s,mx,my,x1,y1,2.8,2.4,"ma",.1,{ink:"g"+i%2});T(s,x1,y1,x1+cos(b+.2)*13,y1+sin(b+.2)*13,2.2,.5,"un",.2,{ink:"g"+i%2})}E(s,mx,my,5.4,5,"ma",.1,{ink:"gp"})}
  else{var kx=c-(up?50:hit?46:td?36:48),ky=(up?40:hit?82:td?112:80)+by-p.s,kk=ph===3?1:.86;s.poly([c-26,50+by,c-12,62+by,kx+10,ky+18,kx-8,ky+20,c-46,70+by],"c2",function(X){return X<c-34?3:2},{ink:"mg"});MANAZA(s,kx,ky,-.14,kk,-1,"ma","mb",function(){PLACA(s,kx,ky,-.14,kk,off_,NC,"pb")})}
  /* la mano enorme con el interruptor */
  var K1=[1.16,1.16,1.34][ph-1],px=c+(up?(ph===1?47:50):hit?(ph===1?30:48):td?30:(ph===1?26:44)),py=(up?52:hit?86:td?108:84)+by+p.s,an=up?-.12:hit?.2:td?.3:.08;
  s.poly([c+14,58+by,c+28,48+by,c+(ph===1?52:60),68+by,px+20,py+20,px-4,py+24,c+18,84+by],"c2",function(X,Y){return Y<66+by?2:0},{ink:"mh"});s.poly([px-8,py+18,px+18,py+16,px+22,py+27,px+8,py+24,px+2,py+31,px-6,py+25],"c2",flat(2),{ink:"pu"});
  MANAZA(s,px,py,an,K1,1,"ma","md",function(){PLACA(s,px,py,an,K1,off_,NC,"pd")});
  /* pulgar sobre la palanca */
  k=off_?5:tl?-20:-14;T(s,px+17*K1,py+12*K1,px+15*K1,py+(k+8)*K1*.8,3.4*K1,2.9*K1,"ma",.05,{ink:"pg"});T(s,px+15*K1,py+(k+8)*K1*.8,px+4*K1,py+k*K1*.9,2.8*K1,2*K1,"ma",.1,{ink:"pg"});T(s,px+4*K1,py+k*K1*.9,px-1*K1,py+(k+1)*K1*.9,1.8*K1,.5,"un",.2,{ink:"pg"});
  if(hit){for(i=0;i<8;i++){k=i/8*TAU+p.f*.3;var r0=24+p.f*5;LN(s,px+cos(k)*r0,py+sin(k)*r0,px+cos(k)*(r0+6),py+sin(k)*(r0+6),.9,i%2?"#ffffff":NC)}}
  if(tl)FX(s,px-1,py-14*K1,3,3,p.f%2?"#ffffff":NC,{on:1})}};
/* ======================= MOTOR DE ANIMACIÓN ======================= */
function now(){return performance.now()/1000}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function mio(e){return e&&e.boss&&!e.mini&&M[e.bid]}
/* qué cuadro toca: solo mira campos que también le llegan al invitado */
function cual(e,t){var tl=e.st==="tele",ph=cl(e.ph||1,1,3),z=e._a4||(e._a4={tl:false,t0:t,hit:0,x:e.x,y:e.y,v:0,tm:t}),dt=t-z.tm;
 if(dt>.004){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(Math.min(v,400)-z.v)*Math.min(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 if(e.trans>0){z.tl=false;z.hit=0;var q=e.trans;return["trans",!e.rage&&ph>1&&q>.8?(q>1.15?0:rm()?1:Math.floor(t*12)%2):rm()?2:2+Math.floor(t*12)%2,ph]}
 if(tl!==z.tl){if(!tl&&t-z.t0>=.15)z.hit=t+.48;z.tl=tl;z.t0=t}
 if(e.dash>0)return["hit",Math.floor(t*11)%3,ph];
 if(e.tired>0)return["tired",PX.paso(t*3.3)%4,ph];
 if(tl){var k=t-z.t0;return["tele",k<.05?0:k<.1?PX.paso(.5):k<.2?1:rm()?1:2+Math.floor(t*15)%2,ph]}
 if(t<z.hit){var u=.48-(z.hit-t);return["hit",Math.min(PX.paso(2.5),PX.paso(u/.48*3.2)),ph]}
 if(z.v>12)return["run",PX.paso(t*(z.v>60?12:8))%6,ph];
 var c=PX.paso(t*6.2),f=c%6;return["idle",Math.floor(c/6)%3===2&&f<1?6+f:f,ph]}
/* horno: un cuadro a la vez para que el teléfono no se trabe */
var COOK=[],hT=0,HR=null,ORD=["idle","tele","hit","run","tired","trans"];
function cocer(id){COOK.length=0;[1,2,3].forEach(function(ph){[0,.5].forEach(function(m2){if(m2&&PX.paso(.5)!==.5)return;ORD.forEach(function(st){if(m2&&st==="trans")return;for(var f=m2;f<(st==="idle"?7:st==="tele"&&m2?1:NF[st]);f++)COOK.push([id,st,f,ph])})})})}
function horno(cada){var t=now(),q;if(t-hT<cada)return;while(q=COOK.shift()){if(C[q[0]+"|"+q[1]+q[2]+"|"+q[3]])continue;hT=t;if(!mk(q[0],q[1],q[2],q[3],1)){COOK.unshift(q);hT=t-cada}return}}
/* si el cuadro exacto no está listo usa un hermano del mismo estado, y ese pasa al frente de la fila */
function toma(id,st,f,ph){var k=C[id+"|"+st+f+"|"+ph];if(k)return k;if(f%1){k=C[id+"|"+st+Math.floor(f)+"|"+ph];if(k){if(!COOK.length||COOK[0][1]!==st||COOK[0][2]!==f||COOK[0][3]!==ph)COOK.unshift([id,st,f,ph]);return k}}for(var i=NF[st]-1;i>=0;i--)if(C[id+"|"+st+i+"|"+ph]){if(!COOK.length||COOK[0][1]!==st||COOK[0][2]!==f)COOK.unshift([id,st,f,ph]);return C[id+"|"+st+i+"|"+ph]}return mk(id,st,f,ph)}
/* entrada: sube del piso por renglones enteros con el frente encendido */
function brota(a,k,n){var L=a._br||(a._br=[]);if(L[k])return L[k];var w=a.width,h=a.height,c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d"),y0=rd(h*(1-k/8)),sil=PX.flash(a,n);for(var y=0;y<h;y++){var j=((y*29)%7)-3;if(y>y0+10)g.drawImage(a,0,y,w,1,0,y,w,1);else if(y>y0+j)g.drawImage(y%3?sil:a,0,y,w,1,((y*13)%5)-2,y,w,1)}c._ak=a._ak+"b"+k;c._j4=1;return L[k]=c}
function cuadro(e){var q=cual(e,now()),s=toma(e.bid,q[0],q[1],q[2]),c=N.R&&N.R.cine;if(c&&c.e===e&&c.k==="jefe"&&c.t<.7&&!rm())return brota(s,cl(Math.ceil(c.t/.7*8),1,8),M[e.bid].neo[0]);return s}
N.jefe4=mk;var oJC=N.jefeCocer;N.jefeCocer=function(id){if(M[id])cocer(id);else if(oJC)oJC(id)};N.jefe4N=NF;
var oBS=N.bossSpr;N.bossSpr=function(e){if(mio(e)){try{return cuadro(e)}catch(x){if(!N.J4_ERR){N.J4_ERR=String(x&&x.stack||x);console.error("jefes4",x)}}}return oBS?oBS.apply(this,arguments):null};
/* la versión sombría del Apagador ya viene dibujada */
if(N.X&&N.X.shadowF){var oSF=N.X.shadowF;N.X.shadowF=function(src){return src&&src._j4?src:oSF.apply(this,arguments)}}
/* siluetas de golpe: viven con su cuadro */
var oFF=N.flashF;N.flashF=function(src,key,col){if(src&&src._j4){var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._j4=1;c[k]._ak=src._ak+k}return c[k]}return oFF.apply(this,arguments)};
/* los accesorios y el velo rojo de antes iban sobre el dibujo viejo: aquí ya están dentro de cada cuadro */
var F2=N.FX2;if(F2){if(F2.bob){var oB=F2.bob;F2.bob=function(e,t){var m=mio(e);if(!m)return oB.apply(this,arguments);return m.fly&&!(e.tired>0)?rd(2+1.7*sin(t*2.2)):0}}
 if(F2.post){var oPo=F2.post;F2.post=function(g,e){if(!mio(e))return oPo.apply(this,arguments);var ph=e.ph,d=e.dead;e.ph=Math.min(ph||1,2);e.dead=1;try{return oPo.apply(this,arguments)}finally{e.ph=ph;e.dead=d}}}}
/* la boca del disparo sale de e.h: cada jefe ajusta la suya; e.r no cambia */
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(mio(e)){if(M[e.bid].eh)e.h=M[e.bid].eh;mk(e.bid,"idle",0,1);if(!N.HOJAS_Z||N.HOJAS_Z.falta(e.bid))cocer(e.bid)}return e};
/* sin estirar la imagen: el peso ya está dibujado en cada cuadro */
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e;AN.e=function(e){if(!mio(e))return oAE.apply(this,arguments);var dx=0;if(!rm()&&e.fl>0)dx=Math.floor(now()*40)%2?1:-1;return{sx:1,sy:1,r:0,dx:dx}}}
if(AN&&AN.draw){var oAD=AN.draw;AN.draw=function(){var R=N.R;if(R&&R!==HR&&R.t>5&&R.S){HR=R;COOK.length=0;var b=R.S.boss;Object.keys(C).forEach(function(k){if(k.indexOf("|idle0|1")<0&&k.indexOf(b+"|")!==0)delete C[k]});if(M[b]&&!(N.HOJA&&N.HOJA[b]))cocer(b)}if(R&&R.inf&&!R._j4i&&!R.boss){R._j4i=1;cocer("apagador")}if(COOK.length)horno(R&&R.boss?.16:1);return oAD.apply(this,arguments)}}
/* el acercamiento de cambio de fase apunta a la cara de cada jefe */
if(AN&&AN.post){var oAP=AN.post;AN.post=function(){var c=N.R&&N.R.cine,e=c&&c.e,h0;if(!e||!mio(e))return oAP.apply(this,arguments);var m=M[e.bid];h0=e.h;e.h=(m.h-m.face[1])*2/(e.sc||1);try{return oAP.apply(this,arguments)}finally{e.h=h0}}}
function caja(src){if(src._bx)return src._bx;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return src._bx=[a,b,c+1,e+1]}
/* el globo de diálogo y las estrellas van sobre la cabeza real */
var oBD=BO.draw;BO.draw=function(){var b=N.R&&N.R.boss,h0=null;if(mio(b)&&!b.dead){h0=b.h;var s0=mk(b.bid,"idle",0,1);b.h=Math.max(h0,s0.height-caja(s0)[1]-4)}try{return oBD.apply(this,arguments)}finally{if(h0!=null)b.h=h0}};

/* ======================= RETRATOS ======================= */
var oFX=EN.frameX;EN.frameX=function(id){return M[id]&&!EN.E[id]?mk(id,"idle",0,1):oFX.apply(this,arguments)};
var oRJ=N.retratoJefe;N.retratoJefe=function(id,size,oculto){var m=M[id];if(!m)return oRJ?oRJ.apply(this,arguments):null;size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 try{var s=mk(id,"idle",0,1),b=caja(s),f=m["face"+size]||m.face,w=b[2]-b[0],h=b[3]-b[1],
  sx=w<=size-2?b[0]-Math.floor((size-w)/2):cl(rd(f[0]+MX-size/2),b[0]-1,b[2]+1-size),sy=h<=size-2?b[1]-Math.floor((size-h)/2):cl(rd(f[1]+MY-size*.5),b[1]-1,b[3]+1-size);
  g.drawImage(oculto?PX.flash(s,"#2a2058"):s,-sx,-sy)}catch(x){g.fillStyle="#2a2058";g.fillRect(size/4,size/4,size/2,size/2)}
 return c};
/* un solo acceso a los cuadros de todos los jefes */
var _k0=N._mk;N._mk=function(id,st,f,ph){return M[id]?mk(id,st,f,ph):_k0?_k0(id,st,f,ph):null};
})(N);
