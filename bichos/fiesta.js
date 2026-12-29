/* BICHOS DE LA FIESTA (Panteón, Arena, Tortillería, Xochimilco, Estadio, Pirámide, Núcleo y temporada) · calaverita, vela, glifo, luchadorcito, porrista, tortilla, masa, ajolotito, mosco, balon, jaguarcito, chispa, foco, fragmento, monito, dulcito */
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
 [[p,0],[q,1]].forEach(function(z){var X=z[0][0]-w/2,Y=z[0][1]-h/2,g=(o.su?ojop:ojo)(L,X,Y,w,h,{ce:o.ce,mx:o.mx==null?1:o.mx,my:o.my,en:o.en,iz:z[1],pa:pa,pt:pt,pw:o.pw||2,ph:o.ph||(o.su?2:h>5?4:3)});if(o.fl)parpado(L,g,X,Y,w,o.fl,pa,pt)})}
/* hilera de muelas cuadradas, parejas aunque la cara se ladee */
function muelas(L,p,n,an,w,h,Ra,t,op){for(var i=0;i<n;i++)L.rec(rd(p[0])+i*(w+1),rd(p[1]+i*(w+1)*Math.tan(an||0)),w,h,Ra||R.DIE,t==null?2:t,op||{})}
function rayas(L,A,Ra,t){(A||[]).forEach(function(z){L.ln(z,Ra||R.AMA,t==null?4:t,{fx:1})})}
function granos(L,A,Ra,t){(A||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],Ra,t,{fx:1})})}

/* ═════════ CALAVERITA ═════════ calavera de azúcar con corona de betún: brinca primero la cabeza y la quijada le llega tarde */
function flor(L,x,y,r,Ra,n,gi){x=rd(x);y=rd(y);gi=gi||0;function k(X,Y){return ab(cos((Math.atan2(Y-y,X-x)-gi)*n/2))}
 var g=L.f(function(X,Y){return Math.hypot(X-x,Y-y)<=r*(.7+.3*k(X,Y))},[x-r-1,y-r-1,x+r+1,y+r+1],Ra,function(X,Y){var d=Math.hypot(X-x,Y-y);return d>r*.4&&k(X,Y)<.36?2:X-x+Y-y<-r*.3?4:3},{});L.rec(x-1,y-1,2,2,R.AMA,function(X,Y){return Y<y?5:4},{en:g});return g}
function calaverita(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,z=E.q||[0,0,0],jy=mn(0,y0+z[1]),ja=a*.4+(z[2]||0),Q=art(x0,y0,a,sx,sy),J=art(x0+z[0],jy,ja,sx,sy),hu=jy-y0,o=E.oj||{},fo=E.fo||0,g,p,q,X,Y;
 if(hu>1||z[2]){L.poly(pl(Q(-5.6,-8),Q(8.8,-8),J(9,-2.6),J(-5.6,-2.6)),R.BOC,function(x,y){return y>jy-6?2:1},{});if(hu>4.4){q=J(2.4,-5.8);L.ell(q[0],q[1],4.8,2.2,R.LEN,function(x,y){return y<q[1]-.3?3:2},{li:0})}}
 /* quijada con su propio aire */
 p=J(1,-3);L.cur(J.po([-6.8,-5.8,-7.4,-3,-4.8,-.4,1,.1,6.6,-.4,9.9,-2.8,9.8,-5.8,4,-4.8,-2,-4.8]),R.BLA,bola(p[0],p[1],9,4,.1,4),{});
 q=J(1.6,-1.7);L.rec(rd(q[0])-1,rd(q[1])-1,3,2,R.CIA,3,{li:-1});muelas(L,J(-4.6,-6.2),5,ja,2,2,R.BLA,4);
 /* cráneo de azúcar */
 p=Q(-1,-15.4);g=L.cur(Q.po([-6,-6,-9.6,-9.4,-12.2,-13,-12,-19.4,-7.6,-24,0,-25.4,7.8,-24,12.2,-19.4,12.6,-13,10.6,-9.4,8.8,-6,1,-5.4]),R.BLA,bola(p[0],p[1],12.8,10.8,.06,4),{});
 L.poly(Q.po([-11,-20.6,-9,-23.6,9,-23.6,11.4,-20.6]),R.CIA,function(x,y){return md(fl(x)*2+fl(y),5)<2?5:3},{en:g});
 muelas(L,Q(-4.6,-8.2),5,a,2,3,R.BLA,4);
 q=Q(1.8,-10.6);X=rd(q[0]);Y=rd(q[1]);L.pts([X,Y-1,X+1,Y-1,X-1,Y,X,Y,X+1,Y,X+2,Y,X-1,Y+1,X+2,Y+1],R.MAG,0,{en:g});
 /* pétalos de betún alrededor de los ojos */
 p=Q(-3.8,-15.2);q=Q(6,-15.2);[p,q].forEach(function(c){var A=rd(c[0]-3)+3,B=rd(c[1]-3)+3;L.f(function(x,y){return Math.hypot(x-A,y-B)<=4.8+1.2*ab(cos(Math.atan2(y-B,x-A)*4))},[A-7,B-7,A+7,B+7],R.ROS,function(x,y){return x-A+y-B<-3?4:y-B>3?2:3},{en:g})});
 par(L,p,q,6,6,o,R.MAG,2);
 if(E.gr)L.ln(pl(Q(3,-25),Q(1,-22),Q(3.4,-20.4),Q(1.6,-18)),R.BLA,0,{en:g,g:2});
 /* corona de flores: también llega tarde */
 L.poly(Q.po([-4,-22,-13.4+fo*.4,-25.6,-9,-20.4]),R.VER,function(x,y){return y<Q(-9,-23)[1]?4:2},{});L.poly(Q.po([6,-22,14+fo*.4,-25.4,10,-20.2]),R.VER,function(x,y){return y<Q(10,-23)[1]?4:2},{});
 q=Q(-7+fo*.7,-23.6);flor(L,q[0],q[1],3.7,R.MOR,5,.3);q=Q(8.4+fo*.7,-23.4);flor(L,q[0],q[1],3.7,R.ROS,5,.9);q=Q(.8+fo,-25.8);flor(L,q[0],q[1],4.7,R.NAR,6,.2);
 L.an=Q(1,-28);granos(L,E.mi,R.BLA,4);rayas(L,E.ra,R.AMA,4)}
reg("calaverita",68,52,31,47,{run:8,ata:6,hit:2},{run:12,ata:14,hit:10},function(L,st,f,n){var u=f/n,E;
 if(st==="run"){var b=brinco(u,9,.45),v=brinco(u-.17,9,0),k=(u-.22)/.78;E={y:b.y,sx:b.sx,sy:b.sy,a:b.ai?-.15*sin(k*TAU):0,q:[b.ai?-.9*sin(k*PI):0,mx(0,v.y-b.y),b.ai&&k<.5?.1:0],fo:sigue(u,.34,1.3),oj:{my:b.ai?(k<.5?-1:1):0,ce:f===1?.4:0,en:2},mi:f===1?[[-16,-3,2],[17,-3,2]]:f===2?[[-19,-6,2],[20,-7,2],[-15,-1,1]]:f===3?[[-21,-3,1],[22,-4,1]]:[],ra:f===5?[[-16,-19,-19,-19],[17,-17,20,-17]]:[]}}
 else if(st==="ata")E=[{x:-1,sy:.9,sx:1.07,a:-.12,oj:{en:3,ce:.2},fo:.6},{x:-2.4,sy:.85,sx:1.1,a:-.2,oj:{en:3,ce:.35},fo:1},{x:4,y:-9,sy:1.05,sx:.98,a:-.34,q:[1.6,9,.3],oj:{en:3},fo:-1.6},{x:9,y:-2.4,sy:.95,sx:1.05,a:.22,q:[.6,0,0],oj:{en:3,ce:.2},fo:1.4,ra:[[25,-18,29,-21],[26,-10,31,-10],[24,-3,28,-1]]},{x:6,sy:.92,sx:1.05,a:.1,oj:{en:2,ce:.3},fo:1,mi:[[-10,-3,2],[22,-3,2]]},{x:2.4,a:.02,y:-1.2,q:[0,1.2,0],oj:{en:2},fo:-.4}][f];
 else E=[{x:-3,y:-6,a:-.32,q:[2.6,6,.22],oj:{x_:1},gr:1,fo:-2,mi:[[17,-24,2],[-20,-20,2],[21,-16,1],[13,-33,2]]},{x:-1.6,y:-1,a:-.16,q:[1.4,1,.14],oj:{x_:1},gr:1,fo:1,mi:[[21,-10,1],[-20,-8,2]]}][f];
 calaverita(L,E)},{ti:1.9,brinca:1});

/* ═════════ VELA ═════════ viejito de cera en su vaso: la barba le escurre y la flama es su pelo; cuando la avienta se queda pelón */
function flama(L,x,y,h,w,dx,fa){function eje(v){return x+dx*v*v+sin(v*4.4-fa)*w*.24*v}
 function capa(H,W,Ra,t,op){L.f(function(X,Z){var v=(y-Z)/H;if(v<-.08||v>1)return false;v=mx(0,v);return ab(X-eje(v*H/h))<=W*(v<.3?.7+v:1-Math.pow((v-.3)/.7,1.3))},[x-W*1.7-ab(dx)-2,y-H-1,x+W*1.7+ab(dx)+2,y+2],Ra,t,op)}
 var g=++L.n;capa(h,w,R.NAR,function(X,Z){return X>eje((y-Z)/h)+w*.5?2:3},{g:g});
 if(h>7)[[-1,.34,.8,1],[1,.26,.68,2.4]].forEach(function(z){var b=y-h*z[1],X=eje(z[1])+z[0]*w*.72,k=sin(fa+z[3])*w*.24;L.poly([X-z[0]*w*.5,b+h*.1,X+z[0]*w*.36,b+h*.04,X+z[0]*w*.56+dx*.34+k,y-h*z[2]-k*.4,X-z[0]*w*.4,b-h*.16],R.NAR,z[0]<0?3:2,{g:g})});
 capa(h*.74,w*.7,R.AMA,3,{li:-1});capa(h*.46,w*.44,R.AMA,5,{li:-1})}
var GOT=[[-5.4,4.4],[-1.8,7.6],[1.9,9.2],[5.6,5.8]];
function vela(L,E){var x0=E.x||0,Q=art(x0,(E.y||0)-3,E.a,E.sx,E.sy),o=E.oj||{},bb=E.bb||0,ba=E.ba||0,F=E.fl,bo=E.bo||0,ce=E.ce||0,su=E.su||0,g,p,q,c;
 function pie(x,P,t){var X=x0+x+P[0]*3.4,Y=-1.6-P[1]*3.2,h=Q(x*.8,-.4);L.tubo([h[0],h[1],2,X,Y,1.7],R.CRE,t?3:2);L.ell(X+.9,Y+.1,3.4,1.8,R.CRE,function(x,y){return y<Y-.1?(t?4:3):2},{})}
 function brazo(hx,M,t){var h=Q(hx,-15.6),m=Q(M[0],M[1]);pata(L,h[0],h[1],m[0],m[1],10.4,1.9,1.5,R.CRE,t?luzT(.1):2,hx<0?-1:1);L.ell(m[0],m[1],2.5,2.4,R.CRE,function(x,y){return y<m[1]-.3&&x<m[0]+1?(t?4:3):(t?3:2)},{})}
 function t3(A,t){var u=[];A.forEach(function(z){var p=Q(z[0],z[1]);u.push(p[0],p[1],z[2])});L.tubo(u,R.CRE,t,{li:1})}
 pie(4,E.pf||[0,0],0);brazo(9.4,E.m2||[14,-8],0);
 /* pelo de lumbre con su pabilo */
 p=Q(0,-24.6);if(F)flama(L,p[0],p[1],F.h,F.w,F.dx||0,F.fa||0);
 if(E.fu){c=E.fu;L.poly([p[0],p[1]-3,c[0],c[1]-c[2],c[0]+1,c[1]+c[2],p[0]+2,p[1]-1],R.NAR,3,{fx:1});L.ell(c[0],c[1],c[2],c[2],R.NAR,3,{fx:1});L.ell(c[0]+.6,c[1],c[2]*.72,c[2]*.72,R.AMA,3,{fx:1});L.ell(c[0]+1.2,c[1]-.3,c[2]*.42,c[2]*.42,R.AMA,5,{fx:1})}
 L.rec(rd(p[0]),rd(p[1])-5,F?1:2,5,R.CAF,F?0:1,{li:-1});if(!F)L.rec(rd(p[0]),rd(p[1])-6,2,2,R.ROJ,4,{li:-1});
 /* boca del vaso por dentro, cabeza de cera y luego el vidrio de enfrente */
 q=Q(0,-16.4);L.ell(q[0],q[1],10.4*(E.sx||1),2.9,R.CIA,1,{});
 c=Q(-.6,-20);g=L.cur(Q.po([-8,-13,-8.8,-19,-6.8,-24.4,-.4,-26.4,6.4,-24.6,8.8,-19,8.2,-13]),R.CRE,bola(c[0],c[1],10,8,.1,4),{});
 function w(y){return 8.3-y*.125}
 L.f(function(x,y){var v=Q.iv(x,y),u=v[0]/w(v[1]);return ab(u)<=1&&v[1]<=0&&v[1]>=-16.6+2.7*Math.sqrt(mx(0,1-u*u))},[q[0]-16,q[1]-7,q[0]+16,q[1]+23],R.CIA,function(x,y){var v=Q.iv(x,y),u=v[0]/w(v[1]);if(v[1]<-15.4+2.7*Math.sqrt(mx(0,1-u*u)))return 5;if(v[1]>-2)return u<-.1?5:4;if(v[1]>-3.2)return 1;return u<-.8?3:u<-.5?5:u<-.36?2:u<-.24?4:u>.84?4:u>.6?1:2},{li:1});
 /* bigote y barba de goterones que se desborda del vaso */
 function dc(x,y){var v=Q.iv(x,y),Y=v[1],X=v[0]-bb*cl((Y+15)/8,0,1),k=null,i,d;if(Y<-17||ab(X)>7.5)return null;for(i=0;i<4&&!k;i++){d=(X-GOT[i][0])/1.95;if(ab(d)<=1)k=[i,d]}if(!k)return null;d=-16.4+GOT[k[0]][1]+ba*(k[0]%2?1:.5)-k[1]*k[1]*1.7;return Y<=d?[X,Y,k[1],d]:null}
 c=Q(0,-10);L.f(function(x,y){return!!dc(x,y)},[c[0]-15,c[1]-11,c[0]+15,c[1]+13],R.CRE,function(x,y){var k=dc(x,y);if(k[1]>k[3]-2)return k[2]<.1?5:3;return k[2]<-.4?4:k[2]<.5?3:2},{li:1});
 if(bo>.1){q=Q(1.4,-13);L.ell(q[0],q[1]+bo*1.4,2.4+bo*1.6,.9+bo*2.6,R.BOC,function(x,y){return y>q[1]+bo*2?2:1},{li:1,lr:R.CRE});if(bo>.4)L.rec(rd(q[0]),rd(q[1]-bo*.8),2,2,R.DIE,2,{li:-1})}
 t3([[.4,-15.4,1.8],[-3.4,-14.2-bo*.4,1.7],[-7.4,-16-bo,.8]],4);t3([[2,-15.4,1.8],[5.8,-14.2-bo*.4,1.7],[9.6,-16-bo,.8]],4);
 par(L,Q(-3.4,-20.4),Q(4.8,-20.4),5,5,o,R.CRE,4);q=Q(1,-17);L.ell(q[0],q[1],2.6,2.2,R.CRE,function(x,y){return x<q[0]&&y<q[1]?5:3},{li:1});
 if(!o.x_){t3([[-7.4,-24-su,1.2],[-4.2,-24.6-su+ce*.4,1.4],[-.8,-23.4-su+ce,1.1]],5);t3([[2.2,-23.4-su+ce,1.1],[5.4,-24.6-su+ce*.4,1.4],[8.8,-24-su,1.2]],5)}
 pie(-3.8,E.pn||[0,0],1);brazo(-9.4,E.m1||[-14,-7],1);L.an=Q(0,-27);nubes(L,E.hu);granos(L,E.br,R.AMA,3);gotas(L,E.go,R.CRE)}
reg("vela",76,66,33,61,{run:8,tele:5,go:4,hit:2},{run:12,tele:10,go:11,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*1.8,a:.04+.06*s,sy:.96+.06*b,sx:1.02-.04*b,pn:paso(u),pf:paso(u+.5),bb:sigue(u,.22,1.6)-1,ce:1.2,m1:[-14.4-s*1.4,-8+cos(u*TAU)*2.6],m2:[14.4-s*1.4,-8-cos(u*TAU)*2.6],fl:{h:13+1.2*sin(u*TAU*2),w:5.6,dx:-6+sigue(u,.25,2.4),fa:u*TAU*2},oj:{en:1}};
 else if(st==="tele")E=[{sy:.96,sx:1.03,ce:0,fl:{h:14,w:6,dx:-1,fa:0},m1:[-15,-13],m2:[15,-13],oj:{my:-1}},{sy:.93,sx:1.05,ce:1,ba:.8,fl:{h:18,w:7,dx:0,fa:2},m1:[-15.6,-20],m2:[15.6,-20],oj:{en:2}},{sy:.9,sx:1.07,ce:2,ba:1.6,fl:{h:22,w:8,dx:0,fa:4},m1:[-14,-26],m2:[14,-26],oj:{en:2},br:[[-13,-38,2],[14,-42,2]]},{x:-1,a:-.08,sy:.88,sx:1.09,ce:2.2,ba:2,bo:.35,fl:{h:26,w:9,dx:2,fa:1},m1:[-13,-29],m2:[13.6,-29],oj:{en:2},br:[[-16,-42,2],[13,-50,2],[16,-37,2]]},{x:0,a:-.06,sy:.91,sx:1.07,ce:2.2,ba:1.6,bo:.35,fl:{h:23,w:9.6,dx:-2,fa:4},m1:[-14,-28],m2:[14,-28],oj:{en:2},br:[[-14,-49,2],[16,-45,2],[-18,-36,2]]}][f];
 else if(st==="go")E=[{x:3,a:.2,sy:1.03,sx:.98,ce:2,bo:1,bb:-1.6,m1:[-14.6,-6],m2:[16,-19],oj:{en:2},fl:null,fu:[29,-36,7]},{x:-3,a:-.16,sy:.93,sx:1.05,ce:-1,su:1.4,bo:.5,bb:1.6,m1:[-15.6,-11],m2:[14,-11],oj:{su:1,my:-2,mx:0},hu:[[-4,-37,2.4],[-2,-42,1.9],[-5,-46,1.3]]},{x:-1.6,a:-.05,su:.8,bb:-1,m1:[-14,-7],m2:[14,-7],oj:{my:-1},fl:{h:6,w:3,fa:0},hu:[[2,-44,1.7],[-1,-49,1.2]]},{ce:.6,bb:.4,oj:{my:-1},fl:{h:10,w:4.6,dx:-1,fa:2},hu:[[2,-51,1.2]]}][f];
 else E=[{x:-3,y:-2,a:-.28,bo:.9,bb:2.4,m1:[-15,-20],m2:[13,-22],pn:[.4,.7],pf:[1.4,1.1],oj:{x_:1},fl:{h:10,w:5,dx:10,fa:1},go:[[18,-28,1.4],[21,-20,1.2],[-22,-16,1.3]]},{x:-1.6,a:-.12,bo:.4,bb:-1.2,m1:[-15,-13],m2:[14,-14],pf:[.5,.2],oj:{x_:1},fl:{h:11,w:5,dx:-5,fa:3},go:[[22,-9,1.2]]}][f];
 vela(L,E)},{cy:13.6});

/* ═════════ GLIFO ═════════ cara de piedra tallada de perfil: cada bloque flota por su lado y la luz turquesa los amarra */
var PDR=["#231a2c","#4d4154","#7f7277","#ada093","#dccfb2","#fbf3d9"];
function glifo(L,E){var x0=E.x||0,y0=(E.y||0)-5,s=(E.d==null?1:E.d)*2.3,a=E.a||0,fa=E.fa||0,lu=E.lu||3,T=E.t||{},o=E.oj||{},W=art(x0,y0-14,a,1,1),li={li:1,lr:R.CIA},g,p,q,i;
 function pz(k,cx,cy,dx,dy){var z=T[k]||[0,0,0],c=W(cx+dx*s,cy+14+dy*s);return art(c[0]+z[0],c[1]+z[1]+sin(fa+k*1.9)*.8,a+z[2],1,1)}
 function losa(A){return function(x,y){var v=A.iv(x,y);return v}}
 var F=pz(1,0,-14.5,0,0),J=pz(0,1.4,-4.4,.1,1),D=pz(2,-.6,-23.6,0,-1),O=pz(3,-11.8,-13.4,-1,0);
 if(E.co)L.rec(x0-E.co,y0-46,E.co*2,50,R.CIA,function(x,y){return ab(x-x0)<E.co*.5?5:4},{fx:1});
 /* luz que amarra los bloques */
 L.f(function(x,y){var v=W.iv(x,y),X=v[0],Y=v[1];return ab(X-.6)<6.4+sin(Y*1.2+fa*2)*1.1&&Y>-10-s&&Y<11+s||ab(Y-.2)<2.6&&X<0&&X>-12-s},[x0-32,y0-42,x0+32,y0+14],R.CIA,function(x,y){return ab(W.iv(x,y)[0]-.6)<3?mn(5,lu+1):lu},{li:-1});
 /* penacho de losas en abanico */
 [0,4,1,3,2].forEach(function(i){var an=(-165+i*31)*RD+(E.ab||0)*(i-2),c=D(cos(an)*(8+s*.5),2+sin(an)*(8+s*.5)),A=art(c[0],c[1]+sin(fa+i*1.3)*.6,a+an+PI/2+(T[2]?T[2][2]*.5:0),1,1),g=L.poly(A.po([-1,3.8,-2.5,-1.2,-1.3,-4.2,1.3,-4.2,2.5,-1.2,1,3.8]),PDR,function(x,y){var v=A.iv(x,y);return v[0]<-.5?5:v[0]<1?3:2},li);L.ln(A.po([0,1.6,0,-1.8]),R.CIA,lu,{en:g})});
 /* diadema con su piedra */
 g=L.poly(D.po([-10,-1.6,-9,-2.4,9,-2.4,10.6,-.6,9.6,2.2,-10,2.2]),PDR,function(x,y){var v=D.iv(x,y);return v[1]<-1?5:v[1]<1?3:2},li);L.pts(pl(D(-7,0),D(-6,0),D(-3.6,0),D(-2.6,0),D(8,0),D(7.4,0)),PDR,1,{en:g});p=D(2.6,-.2);L.ell(p[0],p[1],2.8,2.6,R.CIA,function(x,y){return x<p[0]&&y<p[1]?5:3},{li:1});
 /* orejera con colgante */
 p=O(0,0);q=O(0,7);L.poly(O.po([-1.8,4.4,1.8,4.4,1.4,8.6,0,9.6,-1.4,8.6]),PDR,function(x,y){return x<q[0]-.2?4:2},li);L.ell(p[0],p[1],4.8,5,PDR,bola(p[0],p[1],5,5.2,.05,5),li);L.ell(p[0],p[1],2.1,2.2,R.CIA,mn(5,lu+1),{li:1,lr:PDR});
 /* quijada */
 g=L.poly(J.po([-7.4,-2.8,9.6,-2.8,10.8,-.8,8.8,2.4,6,3.2,-4.8,3.2,-7.4,1]),PDR,function(x,y){var v=J.iv(x,y);return v[1]<-1.6?4:v[1]>1.6?2:3},li);L.ln(J.po([-4.8,.8,-1.6,.8,-1.6,-.8,1.4,-.8]),PDR,1,{en:g});q=J(4,-4.4);muelas(L,q,2,a,2,2,R.DIE,2);
 /* bloque de la cara: ceja, nariz de gancho y grecas encendidas */
 g=L.poly(F.po([-8,-7.4,6.8,-7.4,8.2,-6,8.2,-3.6,10.6,-2.6,13.8,2,13.8,4.6,9.8,5.2,9.8,7.2,-8,7.2,-9.2,5.8,-9.2,-6]),PDR,function(x,y){var v=F.iv(x,y);return v[1]<-6?5:v[0]<-8?4:v[1]>5.8||v[0]>9.4&&v[1]>3?2:v[0]>8.6&&v[1]<1?4:3},li);
 L.ln(F.po([-3.8,4.6,-6.6,4.6,-6.6,-3.8,-4.6,-3.8]),R.CIA,lu,{en:g});L.ln(F.po([-1.4,5,6.8,5]),PDR,1,{en:g});L.pts(pl(F(10.8,3.2),F(11.8,3.2)),PDR,0,{en:g});
 p=F(2,-1);if(o.x_)nock(L,p[0],p[1],3,1);else ojo(L,p[0]-4,p[1]-3.5,8,7,{ir:R.CIA,pw:4,ph:5,mx:o.mx==null?1.6:o.mx,my:o.my,en:o.en==null?3:o.en,pa:PDR,pt:4,ce:o.ce});
 q=F(4.6,7);muelas(L,q,2,a,2,2,R.DIE,2);
 L.an=D(0,-9);(E.pi||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],PDR,3,{})});rayas(L,E.ra,R.CIA,4);nubes(L,E.po);
 if(E.vo){q=J(13,-3);L.ln([q[0],q[1],q[0]+4,q[1]-.6,q[0]+7.4,q[1]-3.6,q[0]+7,q[1]-7.4,q[0]+3.6,q[1]-7.8,q[0]+3,q[1]-5,q[0]+4.6,q[1]-4.4],R.CIA,4,{sp:1,fx:1,g:2})}}
reg("glifo",72,68,34,60,{run:8,tele:5,go:4,hit:2},{run:10,tele:11,go:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={y:-2.4*s,a:.06*sin(u*TAU-.9),d:1+.4*sin(u*TAU+1),fa:u*TAU,lu:f%4<2?3:4,ab:sigue(u,.3,.07),oj:{ce:f===6?.6:0}};
 else if(st==="tele")E=[{d:.1,y:1,lu:3,ab:-.08,oj:{ce:.5}},{d:1.8,y:-2,lu:4,ab:.05,fa:1,oj:{en:0,my:0}},{d:2.4,y:-3,lu:4,ab:.1,fa:2,t:{0:[1,0,.16],2:[-1,0,-.12],3:[0,-1,0]},oj:{en:0,mx:0}},{x:1,d:3,y:-4,lu:4,ab:.14,fa:3,t:{0:[2,0,.24],2:[-2,0,-.2],3:[-1,-2,0]},oj:{en:0,mx:0},ra:[[-20,-34,-25,-38],[18,-34,23,-38],[20,-12,26,-10],[-18,-4,-23,-1]]},{x:-1,d:2.7,y:-4,lu:3,ab:.1,fa:4.6,t:{0:[-1,0,-.18],2:[2,0,.18],3:[-1,2,0]},oj:{en:0,mx:0},ra:[[-22,-27,-28,-28],[20,-27,26,-28],[17,-5,22,-2],[-21,-10,-27,-9]]}][f];
 else if(st==="go")E=[{d:3.2,y:-4,lu:5,ab:.2,fa:2,co:4,t:{0:[3,0,.5],1:[0,0,-.1],2:[-2,0,-.4],3:[-3,-3,0]},oj:{ce:.7,en:0}},{d:0,y:1.6,lu:5,ab:-.1,oj:{en:3},vo:1,ra:[[-18,-34,-23,-39],[16,-36,21,-41],[-20,-8,-26,-6]],po:[[-15,-3,2.4],[15,-3,2.2],[-20,-5,1.5]]},{d:1.6,y:-2,lu:4,ab:.12,fa:1,oj:{en:3},vo:1},{d:.8,y:-.6,lu:3,fa:.5,oj:{en:3}}][f];
 else E=[{x:-3,y:-2,a:-.24,d:1.8,fa:1,lu:4,ab:.16,t:{0:[5,2,.5],2:[-4,-2,-.4],3:[-4,3,0]},oj:{x_:1},pi:[[17,-36,2],[21,-28,3],[-26,-30,2]]},{x:-1.6,y:-1,a:-.1,d:1.4,fa:3,lu:3,ab:-.08,t:{0:[2,1,.2],2:[-1,-1,-.16]},oj:{x_:1},pi:[[22,-17,2],[-27,-14,2]]}][f];
 glifo(L,E)},{ti:1.1,vuela:1});

/* ═════════ LUCHADORCITO ═════════ chaparrito panzón de máscara y capa: presume, se echa para atrás y se avienta de panzazo */
var PIEL=["#3a1420","#7d3a2c","#bb6a3e","#e39c5e","#fac98e","#ffe9c4"];
function lucha(L,E){var x0=E.x||0,y0=(E.y||0)-11.4,Q=art(x0,y0,E.a,1,1),pb=(E.pb||1)*1.06,h=Q(1.8+(E.hx||0),-12.4+(E.hy||0)),H=art(h[0],h[1],E.ha||0,1,1),o=E.oj||{},bo=E.bo||0,c=E.ca||[-9,12,-6,14],s1=Q(-7,-4.6),s2=Q(4,-7.4),g,p,q;
 var t1=[s1[0]+c[0],s1[1]+c[1]],t2=[s2[0]+c[2],s2[1]+c[3]],m=[(t1[0]+t2[0])/2,(t1[1]+t2[1])/2+(c[4]||0)];
 /* capa con vivo dorado: el viento la alcanza tarde */
 L.cur([s2[0],s2[1],s1[0],s1[1],(s1[0]+t1[0])/2-1,(s1[1]+t1[1])/2-1.6,t1[0],t1[1],m[0],m[1],t2[0],t2[1],(s2[0]+t2[0])/2,(s2[1]+t2[1])/2],R.ROJ,function(x,y){var k=sin((x-t1[0])*.62+(y-t1[1])*.34);return k>.55?4:k>-.5?3:2},{});L.tubo([t1[0],t1[1],1,m[0],m[1],1,t2[0],t2[1],1],R.AMA,3,{});
 function brazo(x,y,M,t,d){var h=Q(x,y),m=Q(M[0],M[1]);pata(L,h[0],h[1],m[0],m[1],11,2.7,2,PIEL,t?luzT(.3):2,d);L.ell(m[0],m[1],3.1,2.9,R.BLA,function(x,y){return y<m[1]-.4&&x<m[0]+1?(t?4:3):y>m[1]+1.2?1:(t?3:2)},{})}
 function pierna(hx,P,t){var h=Q(hx,5),A,B,C;if(E.vu){A=Q(hx*1.1+P[0],12.4);C=Q(hx*1.1+P[0]*1.3,14.6);B=Q(hx*1.1+P[0]*1.6+.8,17)}else{var X=x0+hx+P[0]*4,Y=-P[1]*3.8;A=[X,-4.8+Y];C=[X,-2.4+Y];B=[X+3.2,-1.8+Y]}
  L.tubo([h[0],h[1],3.2,A[0],A[1],2.5],PIEL,t?luzT(0):2);L.tubo([A[0],A[1],2.5,C[0],C[1],2.4,B[0],B[1],1.8],R.MOR,t?luzT(.1):1);L.ell(A[0],A[1]-.6,2.9,1.2,R.AMA,t?3:2,{})}
 brazo(6,-4.6,E.m2,0,E.d2||1);pierna(4,E.pf||[0,0],0);
 /* cuerpo: puro pecho caído y panza */
 p=Q(0,0);g=L.cur(Q.po([-6.6,-6,0,-7.6,6,-6.2,9.6*pb,-1.6,10.4*pb,2.6,7.4,7,0,8,-6.4,7,-8.8,2.4,-8.8,-2.4]),PIEL,bola(p[0],p[1],11*pb,8.8,.08,4),{});
 var B0=[p[0]-14,p[1]-14,p[0]+14,p[1]+14];L.f(function(x,y){var v=Q.iv(x,y);return v[1]>3.2+cl(v[0]+2,0,9)*.2},B0,R.AMA,3,{en:g});L.f(function(x,y){var v=Q.iv(x,y);return v[1]>4.8+cl(v[0]+2,0,9)*.2},B0,R.MOR,function(x,y){return Q.iv(x,y)[0]<0?3:2},{en:g});
 L.ln(Q.po([-3.4,-2.6,-1,-1.6,1.6,-2.2,2.4,-3,3.4,-2.2,6,-1.6,7.6,-2.6]),PIEL,2,{en:g});q=Q(4.4*pb,.4);L.ell(q[0],q[1],4,2.6,PIEL,4,{en:g});q=Q(6.6*pb,1.6);L.rec(rd(q[0]),rd(q[1]),2,2,PIEL,1,{en:g});
 pierna(-3.8,E.pn||[0,0],1);
 /* máscara inventada: cresta, antifaz de lumbre dorada y agujetas sueltas */
 var ag=E.ag||[-6,3];p=H(-8.2,1.6);[[0,0],[1.4,2.2]].forEach(function(z){L.tubo([p[0]+z[0],p[1]+z[1],.9,p[0]+ag[0]*.5,p[1]+ag[1]*.3-1+z[1],.8,p[0]+ag[0]+z[0]*2,p[1]+ag[1]+z[1]*1.4,.7],R.BLA,3,{})});
 L.poly(H.po([-7.6,-4.4,-10.6,-9.8,-4.6,-8.2,-3.8,-13,.6,-9,4,-12.4,5.6,-6]),R.AMA,function(x,y){var v=H.iv(x,y);return v[1]<-9.6?5:v[0]<-1?4:3},{});
 g=L.cur(H.po([-8.8,1,-8,-4.6,-3.6,-8,2.4,-8.4,7.6,-6.4,10.2,-1.6,9.6,3.4,5.6,7.2,-1,7.6,-6.4,5.4]),R.CIA,bola(h[0],h[1],10,8.6,.02,4),{});
 L.poly(H.po([-9,-7.4,-3.4,-5,2.6,-3.2,7.6,-5,12,-7,10.6,1.8,7,3.4,2.6,1.6,-1.8,3.6,-6,2.4]),R.AMA,function(x,y){return y<h[1]-2?4:3},{en:g});L.poly(H.po([2.6,-8.8,4.6,-5.8,2.6,-3,.6,-5.8]),R.ROJ,3,{en:g});
 par(L,H(-1.4,-1),H(6.2,-1),5,5,o,R.AMA,3);
 p=H(3.2,4.8);L.ell(p[0],p[1],4,1.9+bo*1.9,R.BOC,function(x,y){return y>p[1]+bo?2:1},{li:4,lr:R.AMA});muelas(L,[p[0]-3,p[1]-1.4-bo*1.2],3,E.ha,1,2,R.DIE,2,{li:-1});if(bo<.3)muelas(L,[p[0]-2,p[1]-1.4],3,E.ha,1,2,R.DIE,1,{li:-1});
 brazo(E.h1?E.h1[0]:-6,E.h1?E.h1[1]:-4.4,E.m1,1,E.d1||-1);L.an=H(0,-9);nubes(L,E.va,R.BLA);nubes(L,E.po);rayas(L,E.ra,R.AMA,4);(E.es||[]).forEach(function(z){estre(L,z[0],z[1],z[2])})}
reg("luchadorcito",92,58,46,53,{run:8,tele:5,go:6,hit:2},{run:14,tele:10,go:15,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),c=cos(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*2,a:.1+.04*s,ha:.04*s,pn:paso(u),pf:paso(u+.5),m1:[-4-7*c,-.4-1.6*ab(c)],m2:[8+6*c,-2-1.4*ab(c)],ca:[-16+sigue(u*2,.25,1.8),4+sigue(u*2,.35,2.6),-18,14.6+sigue(u*2,.45,1.6),sigue(u*2,.5,2)],ag:[-6.6,1+sigue(u*2,.3,2)],hy:sigue(u*2,.15,.7),oj:{en:2}};
 else if(st==="tele")E=[{a:-.04,m1:[-12.6,-14],m2:[13.6,-14],d1:1,d2:-1,ca:[-8,13,-4,15],bo:0,oj:{en:2}},{y:.8,a:-.12,pb:1.1,m1:[5,1],m2:[14,-13],d2:-1,ca:[-9,12,-6,14],oj:{en:3},ra:[[13,-12,17,-14],[13,-7,18,-7]]},{x:-2,y:.6,a:-.26,ha:-.1,pb:1.14,m1:[-13,-6],m2:[4,-16],pf:[1.4,.9],d2:-1,ca:[-5,12,-2,15],oj:{en:3}},{x:-4,y:1,a:-.36,ha:-.08,pb:1.24,m1:[-14.6,-8],m2:[3,-17],pf:[2,1.5],d2:-1,ca:[-3,13,0,15],bo:0,oj:{en:3},va:[[-12,-36,2],[-16,-40,1.4],[8,-41,1.8]]},{x:-3,y:1.4,a:-.32,ha:-.04,pb:1.16,m1:[-15,-6],m2:[4,-16.6],pf:[1.8,.9],d2:-1,ca:[-4,12,-1,15],bo:0,oj:{en:3},va:[[-15,-39,2.2],[-20,-43,1.2],[12,-44,1.4]]}][f];
 else if(st==="go")E={vu:1,x:2,y:-5.4-1.4*s,a:1.12+.05*s,ha:.14+.05*s,pb:1.18+.05*c,h1:[2,-5.6],m1:[12.6+s,-13],m2:[-9,-17+s],d1:-1,d2:1,pn:[1.6*s,0],pf:[-1.6*s,0],ca:[-23,-3+sigue(u,.2,2.6),-28,-3+sigue(u,.36,3),sigue(u,.5,3.4)],ag:[-8,-2+sigue(u,.3,2)],bo:.8,oj:{en:2},ra:[[-40+f%3*3,-24,-30+f%3*3,-24],[-42+f%2*5,-9,-33+f%2*5,-9]]};
 else E=[{x:-3,y:-4,a:-.42,ha:-.3,m1:[-13,-11],m2:[11,-13],d1:1,d2:-1,pn:[1.4,1.2],pf:[2.6,1.8],ca:[2,12,4,15],ag:[8,-3],bo:1,oj:{x_:1},es:[[19,-38,3],[-19,-37,2]]},{x:-1.6,y:-1,a:-.18,ha:-.12,m1:[-12,-6],m2:[12,-8],pn:[0,0],pf:[1.2,.6],ca:[-3,13,-1,15],ag:[2,4],bo:.5,oj:{x_:1},es:[[21,-31,2]]}][f];
 lucha(L,E)},{cy:16});

/* ═════════ PORRISTA ═════════ matraca porrista: su boca ES la matraca (tabla contra tabla) y el engrane es su chongo */
function pompon(L,x,y,r,Ra,fa){x=rd(x);y=rd(y);function q(X,Y){return Math.atan2(Y-y,X-x)*9+fa}L.f(function(X,Y){return Math.hypot(X-x,Y-y)<=r*(.84+.2*cos(q(X,Y)))},[x-r-2,y-r-2,x+r+2,y+r+2],Ra,function(X,Y){var d=Math.hypot(X-x,Y-y)/r,k=cos(q(X,Y)+d*4);return k<-.4?2:X-x+Y-y<-r*.3?(k>.2?5:4):k>.55?4:3},{})}
function engrane(L,x,y,r,n,gi,Ra){x=rd(x);y=rd(y);var g=L.f(function(X,Y){return Math.hypot(X-x,Y-y)<=r*(cos((Math.atan2(Y-y,X-x)-gi)*n)>-.1?1:.72)},[x-r-1,y-r-1,x+r+1,y+r+1],Ra,function(X,Y){return X-x+Y-y<-r*.5?4:X-x+Y-y>r*.7?2:3},{});L.ell(x,y,r*.36,r*.36,R.CAF,1,{en:g});return g}
function porrista(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,B=art(x0,y0,a,E.sx,E.sy),o=E.oj||{},bo=E.bo||0,fa=E.fa||0,fs=E.fs||0,hq=B(2.6,-24.6),an=a+(E.ha||0),H=art(hq[0],hq[1],an,1,1),k=H(-7,3),W=art(k[0],k[1],an+bo*.36,1,1),g,p,q;
 function pierna(hx,P,t){var h=B(hx,-7),X=x0+hx*1.3+P[0]*3.6,Y=-P[1]*4.4+(E.py||0);L.tubo([h[0],h[1],1.5,X,Y-3.6,1.4],R.CAF,t?4:2);L.poly([X-2,Y-5,X+2,Y-5,X+2,Y-2.8,X+4.6,Y-2,X+4.6,Y,X-2,Y],R.BLA,function(x,y){return y>Y-1?1:x<X?(t?4:3):(t?3:2)},{})}
 function brazo(hx,M,t){var h=B(hx,-16.4),m=B(M[0],M[1]);pata(L,h[0],h[1],m[0],m[1],13,1.4,1.3,R.CAF,t?4:2,hx<0?-1:1);pompon(L,m[0],m[1],6,R.CIA,fa+(t?0:1.4))}
 brazo(2,E.m2,0);pierna(2.4,E.pf||[0,0],0);pierna(-2.4,E.pn||[0,0],1);
 /* mango torneado y falda de tablones */
 p=B(0,-9);q=B(0,-20);g=L.tubo([p[0],p[1],2.7,q[0],q[1],2.5],R.CAF,luzT(.05),{});L.f(function(x,y){return ab(B.iv(x,y)[1]+15)<1.1},[p[0]-9,q[1]-3,p[0]+9,p[1]+3],R.ROS,3,{en:g});
 function ta(x,y){var v=B.iv(x,y),d=v[1]+12.8;return fl(((v[0]-fs*cl(d/6,0,1))/(3+mx(0,d)*.94)+1)*3.5)}
 L.poly(B.po([-3,-12.8,3,-12.8,9+fs,-6.6,6+fs,-5.2,3+fs,-6.2,fs,-5,-3+fs,-6.2,-6+fs,-5.2,-9+fs,-6.6]),function(x,y){return ta(x,y)%2?R.AMA:R.ROS},function(x,y){return ta(x,y)<2?4:ta(x,y)<5?3:2},{});
 /* boca de matraca */
 L.poly(pl(H(-6,0),H(11.6,0),W(18.4,1.4),W(1,1.4)),R.BOC,1,{});if(bo>.55){q=W(9,-1);L.ell(q[0],q[1],5,2.2,R.LEN,2,{li:0})}
 g=L.poly(W.po([-2,.2,18,.2,19.2,1.4,18.4,4.2,-2,4.2]),R.CAF,function(x,y){var v=W.iv(x,y);return v[1]<1.4?5:v[1]<3?3:2},{});
 g=L.poly(H.po([-9,-7.6,11.6,-7.6,12.8,-6.2,12.8,1.4,11.8,2.4,-9,2.4]),R.CAF,function(x,y){var v=H.iv(x,y);return v[1]<-6.4?5:v[0]>11.6||v[1]>1.2?2:md(v[0]*.4+v[1]*2.4,8)<1?2:3},{});
 q=H(-5.4,.2);L.ell(q[0],q[1],1.9,1.5,R.ROS,3,{en:g});muelas(L,H(-1.4,2.2),4,an,2,2,R.DIE,2);
 par(L,H(.2,-2.8),H(8.2,-2.8),6,6,o,R.CAF,4);
 p=H(-10.6,-1.8);engrane(L,p[0],p[1],5.8,8,E.gi||0,R.AMA);
 /* moño */
 var M=art(H(-1.4,-9)[0],H(-1.4,-9)[1],an-.1+(E.mo||0)*.1,1,1);L.poly(M.po([0,.4,-7.6,-4.8,-8.6,.4,-7,3.4]),R.ROS,function(x,y){var v=M.iv(x,y);return v[1]<-1.4?4:v[0]>-3?2:3},{});L.poly(M.po([0,.4,7.6,-4.8,8.6,.4,7,3.4]),R.ROS,function(x,y){var v=M.iv(x,y);return v[1]<-2.4?4:v[0]<3?1:3},{});q=M(0,0);L.ell(q[0],q[1],2.1,2.2,R.ROS,function(x,y){return y<q[1]&&x<q[0]+.6?5:3},{});
 brazo(-2,E.m1,1);L.an=H(4,-9);rayas(L,E.ra,R.AMA,4);(E.es||[]).forEach(function(z){estre(L,z[0],z[1],z[2])})}
reg("porrista",84,64,40,59,{run:8,go:4,hit:2},{run:13,go:9,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),c=cos(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*4.4,py:-b*2.4,sy:.95+.07*b,sx:1.03-.05*b,a:.05*s,ha:.13*sin(u*TAU*2-1),bo:.2+.5*mx(0,sin(u*TAU*2-.6)),gi:u*TAU/4,fa:f%2*2.4+u*TAU,fs:-1+sigue(u,.2,1.8),mo:sigue(u*2,.3,1.6),pn:[c,mx(0,s)],pf:[-c,mx(0,-s)],m1:[-12-s,-15-sigue(u,.08,7)],m2:[15-s,-15+sigue(u,.08,7)],oj:{su:0,mx:1}};
 else if(st==="go")E=[{y:1.4,sy:.88,sx:1.08,ha:.08,bo:0,fa:0,m1:[-3,-13],m2:[7,-11],mo:1.4,oj:{ce:.5}},{y:-8,py:-8,sy:1.06,ha:-.14,bo:1,fa:2.4,gi:.4,m1:[-13,-32],m2:[18,-32],pn:[-1.8,.4],pf:[1.8,.4],mo:-1.6,oj:{su:1,mx:0},ra:[[24,-24,29,-26],[24,-19,30,-19],[-20,-19,-25,-21]],es:[[-22,-44,3],[27,-43,3]]},{y:-6,py:-5,sy:1.02,ha:.16,bo:.3,fa:4.8,gi:.8,m1:[-15,-27],m2:[20,-27],pn:[-1.4,.2],pf:[1.4,.2],mo:1,oj:{ce:0},ra:[[25,-16,31,-14],[26,-11,31,-8],[-19,-13,-25,-11]],es:[[-26,-36,2],[31,-37,2]]},{y:.8,sy:.91,sx:1.06,ha:-.06,bo:.9,fa:1.4,gi:1.2,fs:.6,m1:[-14,-10],m2:[16,-10],mo:-1,oj:{}}][f];
 else E=[{x:-3,y:-3,py:0,a:-.26,ha:-.2,bo:1,fa:1,gi:.3,fs:2.4,m1:[-13,-24],m2:[13,-24],pn:[.4,0],pf:[1.8,1.2],mo:2.4,oj:{x_:1},ra:[[22,-38,26,-42],[25,-32,30,-33]]},{x:-1.6,y:-.6,a:-.1,ha:-.1,bo:.5,fa:3,gi:.1,fs:-1,m1:[-13,-15],m2:[14,-15],pn:[0,0],pf:[.8,.2],mo:-1,oj:{x_:1}}][f];
 porrista(L,E)},{cy:15});

/* ═════════ TORTILLA ═════════ se infló en el comal y salió volando: gira como platillo y la cara se le queda en el canto */
var TOR=["#4a2416","#a05c28","#dc9e48","#f5cf7e","#ffecb4","#fffbe4"],TOS=["#2e120e","#6a3018","#a86234"];
function tortilla(L,E){var A=art(E.x||0,-18+(E.y||0),E.a||0,E.sx,E.sy),rx=15.4,ry=5.2,th=9.4,am=E.am==null?1.4:E.am,fa=E.fa||0,gi=E.gi||0,dz=E.dz||0,o=E.oj||{},T=[],F=[],i,t,q,g,h,k=E.inf||1;
 function zo(t){return am*sin(2*t-fa)-dz*cos(t)*cos(t)}function P(t,r){return A(rx*r*cos(t),ry*r*sin(t)+zo(t)*r*r)}
 for(i=0;i<28;i++){q=P(i/28*TAU,1);T.push(q[0],q[1])}for(i=0;i<=14;i++){t=i/28*TAU;q=A(rx*cos(t),ry*sin(t)+zo(t)-.4);F.push(q[0],q[1])}for(i=14;i>=0;i--){t=i/28*TAU;q=A(rx*cos(t)*.96,ry*sin(t)+zo(t)+th*(.4+.6*sin(t)));F.push(q[0],q[1])}
 /* canto con quemaduras que van pasando */
 h=L.poly(F,TOR,function(x,y){var v=A.iv(x,y),s=Math.sqrt(mx(0,1-v[0]*v[0]/rx/rx)),r=(v[1]-ry*s+dz*(1-s*s))/(th*(.4+.6*s));return r<.2?4:r<.68?3:2},{});
 for(i=0;i<4;i++){t=gi+i*TAU/4+.5;if(sin(t)>.05){q=A(rx*cos(t)*.97,ry*sin(t)+zo(t)+th*.62);L.ell(q[0],q[1],2.6*sin(t)+.6,1.9,TOS,2,{en:h})}}
 /* cara de arriba con manchas de comal que dan la vuelta */
 g=L.poly(T,TOR,function(x,y){var v=A.iv(x,y);return v[0]*.3+v[1]<-2.4?5:4},{li:1});
 [[0,.66,3],[1.3,.74,2.2],[2.5,.62,3],[3.8,.76,2.4],[5,.66,2.6]].forEach(function(z){q=P(z[0]+gi,z[1]);L.ell(q[0],q[1],z[2],z[2]*.46,TOS,2,{en:g});L.ell(q[0]+.4,q[1]+.2,z[2]*.5,z[2]*.24,TOS,1,{en:g})});
 /* ampolla de aire: por eso vuela */
 q=A(-1.6,-1.6);L.f(function(x,y){var v=A.iv(x,y),a=(v[0]+1.6)/(7.4*k),b=(v[1]+1.6)/(7*k);return b<.16&&a*a+b*b<=1},[q[0]-10,q[1]-10,q[0]+10,q[1]+4],TOR,bola(q[0],q[1]-1,7.6*k,7*k,.16,5),{li:1});h=L.capa(q[0],q[1]-4);t=cos(gi+.6)*4.4;if(h>0)L.ell(q[0]+t,q[1]-3.4*k,2.4-ab(t)*.2,1.5,TOS,2,{en:h});
 /* cara enojada */
 par(L,A(-1.8,5.4),A(6.4,5.4),5,5,o,TOR,3);q=A(2.6,11);if(o.x_)L.ell(q[0],q[1],3.4,2,R.BOC,1,{li:0});else{g=L.poly(A.po([-3.6,9.8,8.8,9.8,7.2,13,-1.8,13]),R.BOC,1,{li:0});i=A(-2.6,9.8);t=A(8,9.8);dientes(L,i[0],i[1],t[0],t[1],4,2.4,1)}
 L.an=A(-1.6,-9*k);rayas(L,E.ra,R.CRE,4);granos(L,E.mi,TOR,3)}
reg("tortilla",54,44,27,40,{run:8,hit:2},{run:16,hit:10},function(L,st,f,n){var u=f/n,E;
 if(st==="run")E={y:-1.6*sin(u*TAU),a:.12*sin(u*TAU+.8),fa:u*TAU,gi:u*TAU,inf:1+.07*sin(u*TAU*2),oj:{en:2},ra:f%2?[[-18,-22,-21,-19,-21,-16],[18,-9,21,-12,21,-15]]:[[-19,-9,-21,-12],[17,-22,20,-20]]};
 else E=[{x:-1,y:-4,a:-.3,am:.4,fa:1,gi:1,dz:9,inf:.8,oj:{x_:1},mi:[[-20,-10,2],[17,-6,2],[20,-20,1]]},{y:-1,a:-.12,am:2.6,fa:3,gi:2.6,dz:3,inf:.9,oj:{x_:1},mi:[[-19,-4,2],[20,-4,1]]}][f];
 tortilla(L,E)},{ti:2.2,vuela:1});

/* ═════════ MASA ═════════ bola de masa con mandil: alguien la amasó de más y ya le está saliendo otro brazo */
var MAS=["#4f3a4c","#9a8088","#cfb5a6","#efdfc2","#fcf5e0","#ffffff"];
function manota(L,x,y,an,r,t,ap){var g=++L.n;[-1,0,1].forEach(function(k){var a=an+k*(ap||.7);L.tubo([x,y,1.6,x+cos(a)*(r+2.4),y+sin(a)*(r+2.4),1.4],MAS,t?3:2,{g:g})});L.ell(x,y,r,r,MAS,t?function(X,Y){return X-x+Y-y<-.6?4:3}:2,{g:g})}
function masa(L,E){var x0=E.x||0,Q=art(x0,E.y||0,E.a||0,E.sx,E.sy),va=E.va||0,o=E.oj||{},bo=E.bo||0,fs=E.fs||0,g,p,q,c,b=E.b3;
 function P(x,y){var k=y/28;return Q(x+va*k*k,y)}function po(A){for(var o=[],i=0;i<A.length;i+=2)o=o.concat(P(A[i],A[i+1]));return o}
 function brazo(h,M,r,t,an,ap){L.tubo([h[0],h[1],r,(h[0]+M[0])/2,(h[1]+M[1])/2+(E.cu==null?2:E.cu),r*.86,M[0],M[1],r*.72],MAS,t?luzT(.1):2,{});manota(L,M[0],M[1],an,r*.92,t,ap)}
 (E.ra||[]).forEach(function(z){if(z[2]>.8)L.ell(z[0],-z[2]*.44,z[2],z[2]*.5,MAS,function(x,y){return y<-z[2]*.5?4:2},{})});
 brazo(P(9,-13.4),E.m2,3,0,E.a2||0,.6);if(b)brazo(P(-4,-23),b,2.7,1,b[2],b[3]);
 /* cuerpo que se escurre */
 c=P(-1,-14);g=L.cur(po([-13.6,0,-15.6,-3.6,-12.8,-10,-13.2,-17,-9.4,-24.4,-1.6,-28,6.6,-26.8,11.6,-21,11.6,-14,14.2,-8,15.8,-3,14,0,5,.6,-5,.6]),MAS,bola(c[0],c[1],15,15,.1,4),{});
 L.ln(po([-12.4,-10.4,-9,-8.6,-6,-9]),MAS,2,{en:g});
 /* huellas de los dedos que la amasaron */
 [[-9.4,-19.6],[-10.6,-15.4],[-3.6,-25]].forEach(function(z){var p=P(z[0],z[1]);L.ell(p[0],p[1],1.8,2,MAS,2,{en:g});L.pts([p[0]+1,p[1]+1.4,p[0],p[1]+1.6],MAS,5,{en:g})});
 /* mandil de cuadritos */
 function cu(x,y){var v=Q.iv(x,y),k=v[1]/28;return[fl((v[0]-va*k*k-fs*cl((v[1]+9)/8,0,1)+30)/3),fl((v[1]+40)/3),v[0]]}
 L.tubo([].concat(P(-4.4,-12.6),.9,P(-7.6,-15.4),.9,P(-12.4,-15.8),.9),R.AZU,2,{});L.tubo([].concat(P(9,-12.6),.9,P(11.6,-14.4),.9),R.AZU,2,{});
 q=P(-13,-7.6);L.poly([q[0]+1,q[1],q[0]-5+fs,q[1]-3.6,q[0]-6+fs,q[1]+.6],R.AZU,3,{});L.poly([q[0]+1,q[1],q[0]-3.4+fs,q[1]+5,q[0]+.4+fs,q[1]+5],R.AZU,2,{});
 L.poly(po([-4.8,-13,9.4,-13,10,-9.4,14,-7,14.8+fs,-2.6,8+fs,-1.4,2+fs,-2.4,-4+fs,-1.4,-9.6+fs,-2.8,-13,-7.6,-6,-9]),function(x,y){var k=cu(x,y);return(k[0]+k[1])%2?R.AZU:R.BLA},function(x,y){var k=cu(x,y);return k[2]>8?2:3},{});
 /* cara chueca */
 p=P(-1,-20.2);q=P(8,-19.2);if(o.x_){nock(L,p[0],p[1],2,1);nock(L,q[0],q[1],2,-1)}else{ojo(L,p[0]-3,p[1]-3,6,6,{mx:o.mx==null?1:o.mx,my:o.my,pw:2,ph:4,ce:o.ce,en:o.en,pa:MAS,pt:3});ojo(L,q[0]-2.5,q[1]-2.5,5,5,{mx:o.mx==null?1:o.mx,my:o.my,pw:2,ph:3,ce:o.ce,en:o.en,iz:1,pa:MAS,pt:3})}
 q=P(3.6,-14.6);if(bo>.2){c=L.ell(q[0],q[1]+bo,4.2+bo*1.6,1.2+bo*2.8,R.BOC,1,{li:1,lr:MAS});L.rec(rd(q[0]-2.4),q[1]-5,1,12,MAS,3,{en:c});L.rec(rd(q[0]+1.6),q[1]-5,2,12,MAS,3,{en:c})}else L.ln([q[0]-4,q[1]-.6,q[0]-1.6,q[1]+.6,q[0]+1,q[1]-.4,q[0]+3.6,q[1]+.6],MAS,0,{en:g});
 brazo(P(-10.6,-13.6),E.m1,3.3,1,E.a1==null?PI*.6:E.a1,.6);L.an=P(-1,-28);granos(L,E.mi,MAS,4)}
reg("masa",92,60,42,55,{run:8,ata:6,hit:2},{run:10,ata:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),c=cos(u*TAU);
 if(st==="run"){var e=.5+.5*sin(u*TAU-1.4);E={sy:1-.07*c,sx:1+.07*c,va:-1+4.4*s,fs:sigue(u,.3,1.6),m1:[-17-2*s,-7-2.4*c],a1:PI*.62,m2:[19+3*s,-13-2*c],a2:.1+.3*s,b3:[-9+2*s-e*2,-29-e*7,-PI/2-.3+.4*s,.4+.4*e],oj:{en:1,ce:f===6?.5:0},ra:[[-19-u*9,0,3.4-u*3],[-19-md(u+.5,1)*9,0,3.4-md(u+.5,1)*3]]}}
 else if(st==="ata")E=[{sy:.92,sx:1.06,va:-3,fs:.6,m1:[-18,-17],a1:-2.2,m2:[14,-22],a2:-1.2,b3:[-12,-32,-1.9,.5],oj:{en:2}},{x:-1,sy:.86,sx:1.1,va:-7,fs:1.4,bo:.3,m1:[-20,-23],a1:-2,m2:[9,-31],a2:-1.4,b3:[-17,-32,-2,.7],oj:{en:2}},{x:4,sy:1.1,sx:.97,va:9,fs:-3,cu:-2,bo:1,m1:[17,-24],a1:-.2,m2:[29,-17],a2:.1,b3:[22,-36,-.3,.8],oj:{en:2}},{x:6,sy:.78,sx:1.18,va:6,fs:2,cu:0,bo:.5,m1:[21,-5],a1:.3,m2:[31,-7],a2:.3,b3:[27,-20,.4,.8],oj:{en:3},mi:[[37,-12,2],[34,-24,2],[38,-3,1]]},{x:4,sy:.94,sx:1.06,va:1,fs:-1,m1:[-8,-5],a1:1.6,m2:[23,-9],a2:.6,b3:[-2,-31,-1.4,.5],oj:{en:1,ce:.3}},{x:1.6,sy:1.03,sx:.98,va:-1.6,m1:[-16,-7],m2:[19,-12],b3:[-10,-31,-1.8,.4],oj:{en:1}}][f];
 else E=[{x:-3,sy:.9,sx:1.08,va:-9,fs:3,bo:.8,cu:-1,m1:[-23,-19],a1:-2.6,m2:[10,-27],a2:-1,b3:[-23,-31,-2.4,.8],oj:{x_:1},mi:[[18,-26,2],[21,-18,2],[-29,-26,1]]},{x:-1.6,va:-3,fs:-1,bo:.4,m1:[-19,-11],a1:2.6,m2:[16,-17],a2:-.4,b3:[-14,-32,-2,.5],oj:{x_:1},mi:[[23,-9,1]]}][f];
 masa(L,E)},{cy:18});

/* ═════════ AJOLOTITO ═════════ ajolote de canal con branquias de fibra óptica: la luz viaja por las ramas y todo él ondea */
var AJO=["#4a1438","#b03f7c","#ee7fae","#ffb0cc","#ffd8e4","#fff4f6"];
function ajolote(L,E){var x0=E.x||0,y0=-14+(E.y||0),a=E.a||0,Q=art(x0,y0,a,1,1),o=E.oj||{},bo=E.bo||0,c=E.co||[0,0,0,0],fa=E.fa||0,or=E.or||0,ca=E.ca||0,k=Q(7.6+(E.hx||0),-1.6+(E.hy||0)),H=art(k[0],k[1],a+(E.ha||0),1+ca*.07,1+ca*.05),pt=E.p||[0,0,0,0],g,p,q,i;
 function rama(x,y,an,l,t,j){an+=or*(1+j*.2)+.2*sin(fa-j*.9);var b=H(x,y),m=[b[0]+cos(an)*l*.6,b[1]+sin(an)*l*.6],an2=an+.34*sin(fa-1.2-j*.9)+or*.5,e=[m[0]+cos(an2)*l*.5,m[1]+sin(an2)*l*.5];
  [[m,-.9],[m,.9],[e,-.6],[e,.6],[e,0]].forEach(function(z,i){var h=an2+z[1],r=i<2?4.4:4.6,X=z[0][0]+cos(h)*r,Y=z[0][1]+sin(h)*r;L.ln([z[0][0],z[0][1],X,Y],R.CIA,t?3:2,{fx:1});L.rec(rd(X-.5),rd(Y-.5),2,2,R.CIA,md(fa/TAU*4+i+j,4)<2?5:(t?4:3),{fx:1})});
  L.tubo([b[0],b[1],2,m[0],m[1],1.7,e[0],e[1],1.2],R.ROS,function(x,y,A){return md(A.u*1.6-fa/TAU+j*.3,1)<.3?(t?5:4):t?3:2},{})}
 /* cola con vela transparente */
 var S=[[-6,2,3.2],[-12,2+c[0],5],[-18,1.6+c[1],5.6],[-24,1+c[2],4],[-29,c[3],.4]],U=[],V=[];S.forEach(function(z){p=Q(z[0],z[1]-z[2]);U.push(p[0],p[1]);p=Q(z[0],z[1]+z[2]*.8);V.unshift(p[0],p[1])});
 g=L.cur(U.concat(V),R.CIA,function(x,y){return md(x+y*.4,5)<1.4?5:4},{});p=[];S.slice(0,4).forEach(function(z,i){q=Q(z[0],z[1]);p.push(q[0],q[1],[4,3,2.1,1][i])});L.tubo(p,AJO,luzT(.05),{li:1});
 function pata2(x,y,d,t){var h=Q(x,y),X=h[0]-1.6+d*3,Y=h[1]+5.4-ab(d)*1.2;L.tubo([h[0],h[1],2,X,Y,1.4],AJO,t?3:1);L.ell(X+.8,Y+.5,2.3,1.3,AJO,t?4:2,{})}
 pata2(-4,4.6,pt[0],0);pata2(5,5,pt[1],0);
 [[-4,-6.4,-2.1,6.4],[2,-7.4,-1.5,6.6],[7.6,-6,-.95,6]].forEach(function(z,i){rama(z[0],z[1],z[2],z[3],0,i)});
 /* cuerpo y cabeza ancha */
 p=Q(-9,1.8);q=Q(0,1.6);k=Q(6,1);L.tubo([p[0],p[1],4.4,q[0],q[1],6,k[0],k[1],6],AJO,luzT(.05),{});
 pata2(-6,5,pt[2],1);pata2(2.6,5.6,pt[3],1);
 k=H(0,0);g=L.cur(H.po([-9.8,.6,-8.6,-5.4,-3,-8.2,4,-8,9.6,-5.2,11.6,0,9.8,4.4,3,6.6,-4,6.2,-8.8,4.2]),AJO,bola(k[0],k[1],11,8.2,.1,4),{});
 L.f(function(x,y){return H.iv(x,y)[1]>2.6},[k[0]-14,k[1],k[0]+14,k[1]+11],AJO,4,{en:g});
 p=H(-6.4,2);L.ell(p[0],p[1],2.1,1.5,R.ROS,3,{en:g});p=H(10,1.8);L.ell(p[0],p[1],1.6,1.4,R.ROS,3,{en:g});
 if(bo>.15){q=H(3,2.4+bo*1.4);i=L.ell(q[0],q[1],4.8+bo*1.6,1+bo*4,R.BOC,function(x,y){return y>q[1]?2:1},{li:0});L.ell(q[0]+.4,q[1]+bo*3.2,3.6,1.8*bo+.4,R.LEN,2,{en:i})}else{L.ln(H.po([-3.6,1.8,-1.6,3.6,2,4,6,3.6,8.4,1.6]),AJO,0,{en:g})}
 par(L,H(-3.2,-2.6),H(6.8,-2.6),6,6,o,AJO,3);
 [[-7.8,-4.4,-2.75,9],[-9,-.4,-3.2,9.6],[-7.8,3.4,2.72,8.4]].forEach(function(z,i){rama(z[0],z[1],z[2],z[3],1,i)});L.an=H(1,-8.4);
 (E.bu||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2],R.CIA,function(x,y){return x<z[0]&&y<z[1]?5:3},{fx:1})});rayas(L,E.ra,R.CIA,4)}
reg("ajolotito",80,48,45,43,{run:8,ata:6,hit:2},{run:12,ata:13,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="run")E={y:-1.8*s,a:.07*sin(u*TAU+.9),fa:u*TAU,or:-.06+.1*sin(u*TAU-.6),co:[sigue(u,.12,1.6),sigue(u,.26,3),sigue(u,.4,4.2),sigue(u,.54,5)],hy:sigue(u,.05,.6),p:[s,-s,-s,s],oj:{my:rd(s*.8),ce:f===5?.7:0},bu:[[20+md(f,4)*.8,-22-md(f*2,16),1.4],[23,-14-md(f*2+8,16),1]]};
 else if(st==="ata")E=[{x:-2,y:0,a:-.08,ca:1,fa:.5,or:.16,co:[-1,-1,1,3],hx:-1.4,p:[.4,.4,-.4,.4],oj:{en:1}},{x:-4,y:.6,a:-.14,ca:1.6,fa:1.2,or:.3,co:[-2,-3,-1,3],hx:-2.4,p:[.8,.8,-.8,.8],oj:{en:2}},{x:5,y:-1,a:.06,fa:3,or:-.3,co:[1,2,2,1],hx:3,ha:-.12,bo:1,p:[-1,-1,-1,-1],oj:{en:1},ra:[[30,-19,27,-18],[31,-12,28,-12],[30,-5,27,-6]]},{x:7,y:0,a:.1,ca:1.4,fa:4,or:.14,co:[1,2,3,4],hx:2,p:[-.6,-.6,-.6,-.6],oj:{ce:.7}},{x:4,y:.4,a:.02,ca:.8,fa:5,co:[0,-1,-2,-1],p:[.3,.3,-.3,.3],oj:{ce:.3}},{x:1.6,fa:6,co:[0,-.6,-1.4,-2],oj:{}}][f];
 else E=[{x:-3,y:-3,a:-.3,ha:-.14,fa:2,or:-.5,co:[-2,-3,-5,-8],bo:.7,p:[1,1,1,1],oj:{x_:1},bu:[[20,-30,2],[24,-24,1.4],[17,-36,1.2]]},{x:-1.6,y:-1,a:-.12,fa:3.4,or:.2,co:[1,0,-2,-4],bo:.3,oj:{x_:1},bu:[[24,-33,1.6]]}][f];
 ajolote(L,E)},{ti:1.3,vuela:1});

/* ═════════ MOSCO ═════════ zancudo de servilleta al cuello: la panza es un vaso con hielo y el pico un popote */
var SAN=["#3a0618","#8a1030","#d8243f","#ff6262","#ffbdb4","#fff2ee"];
function mosco(L,E){var x0=E.x||0,y0=-18+(E.y||0),a=E.a||0,Q=art(x0,y0,a,1,1),o=E.oj||{},b=E.b||[0,0],pz=E.pz||1,ni=E.ni==null?.5:E.ni,pa=E.pa||0,g,p,q,c,T;
 function ala(w,t){var u=Q(-1,-3.4),X=u[0]-10-(1-ab(w))*4,Y=u[1]-12.4*w-1,dx=X-u[0],dy=Y-u[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*2.9,ny=dx/l*2.9;L.cur([u[0]+1,u[1],u[0]+dx*.45+nx,u[1]+dy*.45+ny,u[0]+dx*.86+nx*.9,u[1]+dy*.86+ny*.9,X,Y,u[0]+dx*.86-nx*.9,u[1]+dy*.86-ny*.9,u[0]+dx*.4-nx*.6,u[1]+dy*.4-ny*.6],R.CIA,t?function(x,y){return(x-u[0])*ny*-1+(y-u[1])*nx>0?5:4}:3,{});if(t)L.ln([u[0]+dx*.1,u[1]+dy*.1,u[0]+dx*.8,u[1]+dy*.8],R.CIA,3,{})}
 function zanca(A,t){var h=Q(A[0],A[1]),k=Q(A[2]+pa*.4,A[3]),f=Q(A[4]+pa,A[5]);L.ln([h[0],h[1],k[0],k[1],f[0],f[1],f[0]+1.6,f[1]+.4],R.AZU,function(u,i){return md(i,7)<2?5:t?3:2},{})}
 ala(E.w2||0,0);zanca([2,2,10,2,13,14],0);zanca([1,3,5,8,7,17],0);
 /* panza de vidrio: el líquido se queda a nivel aunque él se ladee */
 p=Q(-3,1);c=[Q(-9.6,5.6)[0]+b[0],Q(-9.6,5.6)[1]+b[1]];L.tubo([p[0],p[1],2.4,(p[0]+c[0])/2,(p[1]+c[1])/2-1,2.6,c[0]+3,c[1]-2,3],R.AZU,luzT(.05),{});
 var rx=6.8*pz,ry=6.2*pz,su=c[1]+ry*(1-2*ni);g=L.ell(c[0],c[1],rx,ry,SAN,function(x,y){var u=(x-c[0])/rx,v=(y-c[1])/ry;return y<su?(u+v<-.7?5:4):y<su+1?5:u<-.5&&v<.4?3:u+v>.9?1:2},{});
 [-.34,.3].forEach(function(k){L.f(function(x,y){var v=(y-c[1])/ry;return ab((x-c[0])/rx-k*Math.sqrt(mx(0,1-v*v))-.02)<.075},[c[0]-9,c[1]-9,c[0]+9,c[1]+9],SAN,1,{en:g})});
 q=art(c[0]+1.6,su+.6,.4+(E.hi||0),1,1);L.poly(q.po([-2,-2,2,-2,2,2,-2,2]),R.CIA,function(x,y){return y<su?5:4},{en:g});L.rec(rd(c[0]-rx*.62),rd(c[1]-ry*.5),2,2,SAN,5,{en:g});
 zanca([-2,-1,-9,-9,-17,2],1);zanca([0,3,-1,9,-4,17],1);
 p=Q(0,0);L.ell(p[0],p[1],4.6,4.4,R.AZU,bola(p[0],p[1],4.8,4.6,.05,4),{});L.pts([p[0]-1.6,p[1]-4.6,p[0]+.6,p[1]-5],R.AZU,4,{});
 /* popote rayado */
 var h=Q(6.4+(E.hx||0),-4.4+(E.hy||0)),H=art(h[0],h[1],a+(E.ha||0),1,1),pi=E.pi||[9.6,13.4];p=H(3,2.6);q=H(6.8,4.4);c=H(pi[0],pi[1]);T=tubT([p[0],p[1],1.5,q[0],q[1],1.6,c[0],c[1],1.4],6);
 g=L.poly(Q.po([.6,-1.4,10,-1,8,3,4.6+(E.se||0),8]),R.BLA,function(x,y){return Q.iv(x,y)[0]<4?4:2},{});
 g=L.f(T.te,T.bb,R.BLA,luzT(.3),{});L.f(T.te,T.bb,R.ROJ,function(x,y,A){return md(A.s,4.4)<2.2?(A.w<0?4:3):null},{en:g});
 /* cabeza y antenas plumosas */
 p=H(-1,-4);q=H(-2.6+(E.an||0),-10);L.ln([p[0],p[1],p[0]-1,p[1]-3,q[0],q[1],q[0]-1.6,q[1]-1],R.AZU,4,{});p=H(2,-4);q=H(3.6+(E.an||0),-10.4);L.ln([p[0],p[1],p[0]+.6,p[1]-3,q[0],q[1],q[0]+1.8,q[1]-.6],R.AZU,4,{});
 g=L.ell(h[0],h[1],5.2,4.9,R.AZU,bola(h[0],h[1],5.4,5,.05,4),{});par(L,H(-1.4,-1.4),H(5.6,-1.4),5,5,o,R.AZU,3);
 ala(E.w||0,1);L.an=H(1,-5);rayas(L,E.ra,R.ROJ,4);gotas(L,E.go,SAN)}
reg("mosco",68,52,36,46,{run:8,ata:6,hit:2},{run:18,ata:14,hit:10},function(L,st,f,n){var u=f/n,E,W=[1,.35,-.5,.2],s=sin(u*TAU);
 if(st==="run")E={y:-2*s,a:.05+.07*sin(u*TAU+1),w:W[f%4],w2:W[(f+1)%4],b:[sigue(u,.3,1),sigue(u,.22,1.6)],pa:-1.6+sigue(u,.34,2),hi:.4*sin(u*TAU-1),hy:sigue(u,.1,.6),se:sigue(u,.3,.8),an:sigue(u,.25,.8),oj:{fl:1}};
 else if(st==="ata")E=[{x:-2,y:-3,a:-.28,w:1,w2:.4,b:[1,1],pa:2,pi:[11,9],oj:{en:1}},{x:-4,y:-4.4,a:-.4,w:-.5,w2:.3,b:[2,1.6],pa:3,ha:-.1,pi:[12.6,7],oj:{en:2}},{x:6,y:2.4,a:.36,w:.8,w2:1,b:[-2.4,-1.6],pa:-5,ha:-.1,pi:[12,11],oj:{en:2},ra:[[27,-1,31,1],[28,-6,32,-7]]},{x:6.6,y:3,a:.32,w:-.6,w2:-.2,b:[-1,0],pa:-4,pz:1.22,ni:.92,ha:-.1,pi:[11.4,11],oj:{ce:.6}},{x:3,y:0,a:.08,w:.9,w2:.4,b:[0,2],pa:-1,pz:1.14,ni:.78,oj:{fl:2}},{x:1,y:-1,a:0,w:-.5,w2:.2,b:[0,1],pz:1.06,ni:.62,oj:{fl:2}}][f];
 else E=[{x:-3,y:-3,a:-.6,w:.2,w2:-.6,b:[3,2],pa:6,ni:.4,hi:1,pi:[12,8],oj:{x_:1},go:[[18,-30,1.6],[22,-23,1.2],[-26,-12,1.4]]},{x:-1.6,y:-1,a:-.3,w:1,w2:.3,b:[1.4,1],pa:3,ni:.44,oj:{x_:1},go:[[23,-14,1.2]]}][f];
 mosco(L,E)},{ti:2.2,vuela:1});

/* ═════════ BALÓN ═════════ balón neón harto de los puntapiés: cinta en la frente, curita y dientes apretados; los gajos ruedan detrás de la cara */
function balon(L,E){var rr=13.4,sx=E.sx||1,sy=E.sy||1,x0=E.x||0,y0=(E.y||0)-rr*sy,A=art(x0,y0,E.a||0,sx,sy),ro=E.ro||0,o=E.oj||{},bo=E.bo||0,ci=E.ci||[-7,0],de=E.de||0,bb=[x0-19,y0-19,x0+19,y0+19],g,p,q,i;
 p=A(-12.4,-6);[[0,0],[1.6,4]].forEach(function(z,i){L.poly([p[0]+1,p[1]-1.6,p[0]+ci[0]*.5,p[1]+ci[1]*.4-2.6+z[1],p[0]+ci[0]-z[0],p[1]+ci[1]-1.4+z[1],p[0]+ci[0]+1-z[0],p[1]+ci[1]+2+z[1],p[0]+ci[0]*.5,p[1]+ci[1]*.4+1.4+z[1],p[0]+1,p[1]+1.6],R.ROS,i?2:3,{})});
 function te(x,y){var v=A.iv(x,y),d=Math.hypot(v[0],v[1]);return d<=rr-(de?de*Math.pow(mx(0,(v[0]*.9-v[1]*.44)/(d||1)),8):0)}
 function gajo(x,y){var v=A.iv(x,y),c=cos(ro),s=sin(ro),X=(v[0]*c+v[1]*s)/rr,Y=(v[1]*c-v[0]*s)/rr,m=9,k,j,d,t;for(k=0;k<5;k++){t=k*TAU/5;d=-9;for(j=0;j<5;j++)d=mx(d,(X-.9*cos(t))*cos(t+j*TAU/5)+(Y-.9*sin(t))*sin(t+j*TAU/5));m=mn(m,d)}return m}
 function costura(x,y){var v=A.iv(x,y),t=md(Math.atan2(v[1],v[0])-ro-PI/5,TAU/5),r=Math.hypot(v[0],v[1]);return r>rr*.6&&mn(t,TAU/5-t)*r<.7}
 g=L.f(te,bb,R.BLA,bola(x0,y0,rr*sx,rr*sy,.16,4),{});L.f(costura,bb,R.BLA,1,{en:g});L.f(function(x,y){return gajo(x,y)<.36},bb,R.CIA,3,{en:g});L.f(function(x,y){return gajo(x,y)<.26},bb,R.AZU,function(x,y){return x+y<x0+y0?1:0},{en:g});
 /* cinta y curita */
 L.f(function(x,y){var v=A.iv(x,y),c=-8.6+v[0]*v[0]*.012;return v[1]>c-2&&v[1]<c+1.8},bb,R.ROS,function(x,y){var v=A.iv(x,y);return v[0]<-5?4:v[0]<7?3:2},{en:g});p=A(-12.2,-6);L.ell(p[0],p[1],2.4,2.6,R.ROS,function(x,y){return y<p[1]?4:2},{});
 q=A(-7,5.4);i=art(q[0],q[1],(E.a||0)-.6,1,1);L.poly(i.po([-4,-1.6,4,-1.6,4,1.6,-4,1.6]),R.CRE,3,{en:g});L.poly(i.po([-1.4,-1.6,1.4,-1.6,1.4,1.6,-1.4,1.6]),R.CRE,5,{en:g});
 par(L,A(-1.6,-1.6),A(8,-1.6),6,6,o,R.BLA,2);q=A(4,6.4);
 if(bo>.3){i=L.ell(q[0],q[1],4.8,1.6+bo*2,R.BOC,1,{li:0});muelas(L,[q[0]-3,q[1]-1.4-bo*1.4],3,E.a,2,2,R.DIE,2,{en:i})}else{L.rec(rd(q[0])-5,rd(q[1])-2,10,4,R.BOC,1,{li:0});muelas(L,[q[0]-4,q[1]-1],3,E.a,2,2,R.DIE,2,{li:-1})}
 L.an=A(0,-rr);nubes(L,E.po);rayas(L,E.ra,R.CIA,4)}
reg("balon",68,58,35,53,{run:8,hit:2},{run:13,hit:10},function(L,st,f,n){var u=f/n,E;
 if(st==="run"){var b=brinco(u,15,1.1),k=(u-.22)/.78;E={y:b.y,sx:b.sx,sy:b.sy,a:b.ai?.14*sin(k*TAU):0,ro:u*TAU*2/5,ci:[-8.6+sigue(u,.2,1.4),sigue(u,.1,4.6)],oj:{en:3,my:b.ai?(k<.5?-1:1):0,ce:f===1?.35:0},bo:b.ai&&k>.55?.6:0,po:f===1?[[-17,-2,2.4],[17,-2,2.4]]:f===2?[[-20,-3,1.8],[20,-3,1.8]]:f===3?[[-23,-4,1.1],[23,-4,1.1]]:[]}}
 else E=[{x:-3,y:-6,sx:1.05,sy:.95,a:-.3,de:7,ro:.4,ci:[-3,-8],bo:1,oj:{x_:1},ra:[[17,-31,21,-35],[20,-26,26,-28]],po:[[-20,-10,2],[-24,-8,1.4]]},{x:-1.6,y:-2,sx:.98,sy:1.03,a:-.12,de:3,ro:.2,ci:[-7,3],bo:.5,oj:{x_:1},po:[[-25,-12,1.2]]}][f];
 balon(L,E)},{ti:1.6,brinca:1});
})();
