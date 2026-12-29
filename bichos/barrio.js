/* BICHOS DEL BARRIO · bitito, veloz, gelatin, mini, zumbi, embestidor, cono, rata, letrero, traga, conito */
(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,tubT=MB.tubT,luzT=MB.luzT,claves=MB.claves,suma=MB.suma,TAU=MB.TAU,PI=MB.PI,RD=MB.RD,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round;
var R=CB.R,ojo=CB.ojo,pata=CB.pata,paso=CB.paso,brinco=CB.brinco,sigue=CB.sigue,dientes=CB.dientes,bola=CB.bola,nuevo=CB.nuevo;
function reg(id,w,h,ox,oy,nf,cps,f,o){var F={w:w,h:h,ox:ox,oy:oy,nf:nf,cps:cps,dibuja:function(st,k,n){var L=nuevo(w,h,ox,oy);window.__an=null;f(L,st,k,n);if(L.an)window.__an=L.an;return L.sal()}};for(var k in o||{})F[k]=o[k];TALLER[id]={fases:[F]}}

/* ═════════ BITITO ═════════ el bug de a montón: goma rosa, un ojo enorme, antenas de clavija y un cable de cola que arrastra */
function bitito(L,E){
 var cx=E.x||0,by=-5+(E.y||0),sx=E.sx||1,sy=E.sy||1,a=E.a||0,c=cos(a),s=sin(a);
 function B(p){return mv(p,cx,by,a,sx,sy)}/* medidas del cuerpo: 0,0 = panza abajo */
 var q;
 /* cola de cable con clavija */
 q=B([-8,-6]);var co=E.co||[-6,1,-10,0],X2=q[0]+co[2],Y2=mn(-2,q[1]+co[3]);L.tubo([q[0],q[1],1.4,q[0]+co[0],mn(-1.5,q[1]+co[1]),1.1,X2,Y2,1.1],R.MAG,luzT(0));
 L.rec(X2-4,Y2-2,4,4,R.MET,function(x,y){return y<Y2-.5?4:y<Y2+1?3:2});L.pts([X2-6,Y2-1.5,X2-5,Y2-1.5,X2-6,Y2+.8,X2-5,Y2+.8],R.MET,4);
 /* mano de atrás: se estira para agarrarte */
 function mano(x,y,X,Y,t){var u=B([x,y]),v=B([X,Y]);L.tubo([u[0],u[1],1.7,(u[0]+v[0])/2,(u[1]+v[1])/2+1,1.4,v[0],v[1],1.7],R.ROS,t?luzT(0):2);var h=L.ell(v[0]+.8,v[1],2.3,2.1,R.ROS,t?function(xx,yy){return yy<v[1]?4:3}:2);L.pts([v[0]+3.6,v[1]-1.6,v[0]+3.8,v[1]+.4],R.DIE,2);return h}
 mano(8,-10,14+E.br[1],-10.5+(E.by||0),0);
 q=B([3,-2]);pata(L,q[0],q[1],cx+3+E.pf[0]*4.6,-1.6-E.pf[1]*3.6,6,1.7,1.7,R.MAG,1,1);L.ell(cx+4+E.pf[0]*4.6,-1.4-E.pf[1]*3.6,3,1.7,R.MAG,function(x,y){return y<-1.8-E.pf[1]*3.6?2:1});
 /* antenas de clavija: metal con punta encendida */
 [[-5,-17,-7,-23,0],[3,-18,5,-24,1]].forEach(function(z){var u=B([z[0],z[1]]),v=B([z[2],z[3]]),d=E.or[z[4]];v[0]+=d;L.tubo([u[0],u[1],2.2,(u[0]+v[0])/2+d*.2,(u[1]+v[1])/2,2,v[0],v[1],1.5],R.ROS,luzT(0));L.ell(v[0]+d*.15,v[1]-.8,1.7,1.7,R.CIA,function(x,y){return x<v[0]+d*.15&&y<v[1]-.6?5:3})});
 /* cuerpo: cuadrado de goma */
 var cu=B([-10.4,-2.6,-11.6,-9,-9.4,-16.6,-3,-19.4,4.4,-19.2,9.8,-16,11.4,-9.4,10,-2.8,5,0,-5,0]),ce=B([0,-10]),g=L.cur(cu,R.ROS,bola(ce[0]-1,ce[1],12.4*sx,10.8*sy,0,4));
 L.an=B([0,-19]);
 /* brillo de goma y panza clara */
 q=B([-6.6,-15.6]);L.ell(q[0],q[1],2.7,1.5,R.ROS,5,{en:g});q=B([-9,-12]);L.ell(q[0],q[1],1,1.3,R.ROS,5,{en:g});
 q=B([2.4,-1.4]);L.ell(q[0],q[1],6.4,3.2,R.ROS,4,{en:g,cl:function(x,y){return y<by-.6}});
 /* boca */
 var bo=E.bo||0,m=B([2.4,-4.2]);if(bo>.15){var hb=1.4+bo*4.4,g2=L.ell(m[0]+.6,m[1]+hb*.35,5.4,hb,R.BOC,function(x,y){return y>m[1]+hb*.8?2:1},{li:0});dientes(L,m[0]-4.2,m[1]-hb*.42,m[0]+5.4,m[1]-hb*.42,4,2.4,1,g2);if(bo>.5)dientes(L,m[0]-3.4,m[1]+hb*1.16,m[0]+4.6,m[1]+hb*1.16,3,2,-1,g2)}
 else{L.ln([m[0]-4,m[1]-.4,m[0]-1.6,m[1]+.8,m[0]+2,m[1]+.8,m[0]+4.6,m[1]-1],R.ROS,0,{en:g});L.pts([m[0]-2.4,m[1]+1.6,m[0]-1.4,m[1]+1.6,m[0]+2.6,m[1]+1.4],R.DIE,2,{en:g});L.pt(m[0]-1.9,m[1]+2.5,R.DIE,1,{en:g})}
 /* el ojo */
 q=B([3.2,-11.6]);var o=E.oj||{};if(o.x){L.ln([q[0]-3.6,q[1]-2.4,q[0]+1,q[1],q[0]-3.6,q[1]+2.4],R.ROS,0,{en:g,g:2})}else ojo(L,q[0]-5.4,q[1]-5+(o.dy||0),11,10,{ce:o.ce,mx:o.mx==null?2:o.mx,my:o.my||0,en:o.en==null?3:o.en,pa:R.ROS,pt:3,pw:5,ph:6,ir:R.CIA});
 /* pierna y brazo de adelante */
 q=B([-4,-2]);pata(L,q[0],q[1],cx-3+E.pn[0]*4.6,-1.6-E.pn[1]*3.6,6,1.9,1.9,R.ROS,2,1);L.ell(cx-2+E.pn[0]*4.6,-1.5-E.pn[1]*3.6,3.4,1.9,R.ROS,function(x,y){return y<-2-E.pn[1]*3.6?3:2});
 mano(6,-4.6,12.6+E.br[0],-5.4+(E.by||0),1);
 /* pixeles que se le caen: es un error del sistema */
 (E.px||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],z[3]?R.CIA:R.ROS,z[3]?3:4,{fx:1})})}
reg("bitito",68,42,33,39,{run:8,ata:6,hit:2},{run:13,ata:14,hit:10},function(L,st,f,n){
 var u=f/n,E;
 if(st==="run"){var b=ab(sin(u*TAU)),w=sin(u*TAU);E={y:-b*3.2,sy:.92+.12*b,sx:1.06-.09*b,a:.07+w*.05,pn:paso(u),pf:paso(u+.5),or:[-1.6-sigue(u*2,.2,1.5),-1.2-sigue(u*2,.26,1.5)],co:[-5,1.5+sigue(u*2,.2,1.6),-9.5,.5+sigue(u*2,.38,2.8)],br:[w*2.2,-w*2.2],by:-b,oj:{my:b>.6?1:0},px:[[-15-md(f*1.6,7),-14-md(f*2,9),2,0],[-13-md(f*1.6+4,7),-23-md(f*1.3,5),1,1]]}}
 else if(st==="ata")E=[{x:-3,y:1.4,sy:.8,sx:1.14,a:-.12,pn:[-.2,0],pf:[.6,0],or:[1.6,2],co:[-3,1,-7,2],br:[-3,-2],by:2,oj:{ce:.3,en:4}},{x:-3.4,y:1.8,sy:.76,sx:1.17,a:-.16,pn:[-.1,0],pf:[.7,0],or:[2.4,3],co:[-3,0,-7,1],br:[-4,-3],by:2.6,oj:{ce:.4,en:4}},{x:5,y:-3.4,sy:1.1,sx:1.02,a:.24,pn:[-1,.5],pf:[.6,.9],or:[-4,-4],co:[-6,-1,-12,-3],br:[4,4],by:-4,bo:1,oj:{en:2,mx:3}},{x:6.6,y:-1.6,sy:.94,sx:1.12,a:.2,pn:[-.7,0],pf:[1,.1],or:[-3,-3.4],co:[-6,-2,-12,-5],br:[3,3],by:0,bo:.3,oj:{en:4,ce:.2,mx:3}},{x:4,y:.8,sy:.86,sx:1.1,a:.08,pn:[-.5,0],pf:[.8,0],or:[1,1.4],co:[-5,0,-9,-3],br:[1,1],by:1,oj:{en:4,ce:.15}},{x:1.6,y:-.4,sy:.98,sx:1.02,a:.03,pn:[-.2,0],pf:[.4,0],or:[0,.4],co:[-5,1,-9,0],br:[0,0],by:0,oj:{en:3}}][f];
 else E=[{x:-3,y:-1,sy:.82,sx:1.18,a:-.22,pn:[.6,.6],pf:[1.2,.8],or:[3,3.4],co:[-3,-3,-6,-8],br:[4,3],by:-4,bo:.6,oj:{x:1}},{x:-2,y:0,sy:.95,sx:1.06,a:-.12,pn:[.2,0],pf:[.8,.2],or:[1.6,2],co:[-4,-1,-8,-4],br:[2,2],by:-2,bo:.3,oj:{x:1}}][f];
 bitito(L,E)},{cy:18.4});

/* ═════════ VELOZ (Chispín) ═════════ zorrito de corriente: orejas y cola de relámpago, galope de verdad (se junta, empuja, vuela y se estira) */
function zorro(L,E){
 var g,q,y0=E.y||0,ru=[-9.5-(E.ex||0)*2.4,-12.6+y0+(E.ru||0)],pe=[8.5+(E.ex||0)*2,-13+y0+(E.pe||0)],me=[(ru[0]+pe[0])/2,(ru[1]+pe[1])/2-(E.ar||0)],P=E.p;/* p: pies [x,alto] traseros lejos/cerca, delanteros lejos/cerca */
 function pt(hx,hy,X,al,t,d,r){pata(L,hx,hy,X,-1.5-al,10,r||1.9,1.1,t?R.AMA:R.AMA,t?luzT(0):1,d);var mx1=mz(hx,X,.62)+d*1.2,my1=mz(hy,-1.5-al,.62);L.tubo([mx1,my1,1.2,X,-1.7-al,1.2,X+1.8,-1.2-al,1.1],R.CAF,t?2:1)}
 /* cola de relámpago, llega tarde */
 var c=E.co,a=ru[0]-1,b=ru[1]-2.4;L.poly([a+2,b+3.4,a-6+c[0]*.3,b-2.4+c[1]*.4,a-4.6+c[0]*.3,b-3.8+c[1]*.4,a-12+c[0]*.7,b-7+c[1]*.8,a-9.4+c[0]*.7,b-3+c[1]*.7,a-20+c[0],b-6+c[1],a-9+c[0]*.5,b+2.2+c[1]*.5,a-9.6+c[0]*.5,b+.2+c[1]*.5,a+1,b+6],R.AMA,function(x,y){return x<a-14+c[0]?5:y<b-2.4+c[1]*.6?4:3},{});
 /* patas lejanas */
 pt(ru[0]+2,ru[1]+2,P[0][0],P[0][1],0,-1,2.4);pt(pe[0]-.5,pe[1]+2.4,P[2][0],P[2][1],0,1,1.8);
 /* cuerpo: lomo flaco de corredor */
 g=L.tubo([ru[0]-1,ru[1],3.4,ru[0]+3,ru[1]-.4,5,me[0],me[1]+.6,4.1,pe[0]-2,pe[1],5.2,pe[0]+2.4,pe[1]-1.4,4],R.AMA,luzT(.12));
 L.f(function(x,y){return y>mz(ru[1],pe[1],cl((x-ru[0])/(pe[0]-ru[0]),0,1))+2-(E.ar||0)*.3},[ru[0]-6,-30,pe[0]+8,0],R.CRE,function(x,y){return x<me[0]?2:3},{en:g});
 /* rayas de rayo en el lomo */
 [[-5,0],[-1,1],[3,0]].forEach(function(z){var X=me[0]+z[0],Y=mz(ru[1],pe[1],cl((X-ru[0])/(pe[0]-ru[0]),0,1))-4.4-(E.ar||0)*.7;L.poly([X-1.4,Y-1,X+1.2,Y-1,X+.2,Y+1.6,X+1.6,Y+1.6,X-1.2,Y+5,X-.4,Y+2.4,X-1.8,Y+2.4],R.CAF,1,{en:g})});
 /* patas de adelante del dibujo */
 pt(ru[0]+3.4,ru[1]+2.4,P[1][0],P[1][1],1,-1,2.8);pt(pe[0]+.6,pe[1]+2.6,P[3][0],P[3][1],1,1,2.1);
 /* pechera erizada */
 var hx=pe[0]+6.4+(E.hx||0),hy=pe[1]-6.4+(E.hy||0);L.poly([pe[0]-1,pe[1]-4,hx-1,hy+1,hx+2.4,hy+4,pe[0]+4.6,pe[1]+1,pe[0]+3.4,pe[1]+4.6,pe[0]+1,pe[1]+2.2,pe[0]-1,pe[1]+4],R.CRE,function(x,y){return x<pe[0]+1.6?4:3},{});
 /* oreja lejana, cabeza, hocico, oreja cercana */
 var e=E.or||[0,0];function oreja(x,y,d,t){L.poly([x-1.6,y+2.6,x-5+d,y-3.4+ab(d)*.2,x-3+d*.8,y-3.6,x-8+d*1.6,y-10.4+ab(d)*.5,x+1.4+d*.5,y-4.6,x+.2+d*.4,y-4,x+3,y+1.4],R.AMA,function(X,Y){return Y<y-7?5:X<x-1.8+d*.6?(t?4:2):(t?3:1)},{});}
 oreja(hx+1.8,hy-2.8,e[1],0);
 var h=L.cur([hx-5.2,hy-1,hx-3,hy-4.6,hx+1.6,hy-4.8,hx+4.8,hy-2,hx+9.4,hy+.6,hx+9.6,hy+2.4,hx+5,hy+3.8,hx-1,hy+4.4,hx-4.8,hy+2.6],R.AMA,bola(hx,hy-.4,7.6,6,.05,4));
 L.poly([hx-6,hy+5,hx+1,hy+1.6,hx+12,hy+1.3,hx+12,hy+6],R.CRE,3,{en:h});L.ell(hx+9.4,hy+.3,1.4,1.2,R.NEG,1,{});
 oreja(hx-1.4,hy-2.8,e[0],1);L.an=[hx+1,hy-5];
 if(E.bo){L.poly([hx+2,hy+2.6,hx+9,hy+2.2,hx+7.4,hy+3+E.bo*3.4,hx+2.6,hy+3.2+E.bo*2.4],R.BOC,2,{li:0});L.poly([hx+7,hy+2.4,hx+8.8,hy+2.2,hx+7.8,hy+4.6],R.DIE,2,{li:-1});L.poly([hx+4,hy+2.6,hx+5.4,hy+2.6,hx+4.6,hy+4.2],R.DIE,1,{li:-1})}else L.ln([hx+3,hy+2.4,hx+8.6,hy+2.2],R.CAF,1,{en:h});
 /* ojo: rendija que alumbra */
 if(E.oj===2)L.ln([hx+.6,hy-1.6,hx+3,hy-.2,hx+.6,hy+1],R.CAF,0,{en:h});else{var u=rd(hx+.8),v=rd(hy-2.4);L.poly([u-1,v-1.4,u+5,v+1,u+4,v+3.2,u,v+2.6],R.OJO,0,{en:h});L.poly([u,v-.2,u+4,v+1.4,u+3.2,v+2.6,u+.4,v+2.2],R.OJO,2,{en:h});L.pt(u+2.4,v+1.4,R.CIA,1,{en:h});L.pt(u+3.2,v+1.4,R.CIA,2,{en:h})}
 /* chisporroteo */
 (E.ch||[]).forEach(function(z){var n=z.length,k;for(k=0;k+3<n;k+=2)L.ln([z[k],z[k+1],z[k+2],z[k+3]],R.CIA,k%4?3:5,{fx:1})})}
function galope(u,k){k=k||1;var c=cos(u*TAU),s=sin(u*TAU);function tr(r,o){var q=md(u+o,1),cc=cos(q*TAU),ss=sin(q*TAU);return[r-cc*8.6*k,mx(0,ss)*5.4*k]}function de(r,o){var q=md(u+o,1),cc=cos(q*TAU),ss=sin(q*TAU);return[r+cc*9*k,mx(0,-ss)*5.6*k]}
 return{ex:c,ar:-c*1.9+.4,y:-1.6-ab(c)*2.2,ru:s*1.1,pe:-s*1.2,p:[tr(-8,.09),tr(-7,0),de(9,.1),de(10,0)]}}
reg("veloz",76,46,38,42,{run:8,ata:6,hit:2},{run:16,ata:15,hit:10},function(L,st,f,n){var u=f/n,E;
 if(st==="run"){E=galope(u);E.co=[sigue(u,.2,1.6),sigue(u,.32,3.4)-1];E.or=[-1.4+sigue(u,.18,1.6),-1.2+sigue(u,.24,1.6)];E.hy=sin(u*TAU)*.9;E.bo=f%4<2?.35:0;E.ch=f%3===0?[[-6,-24,-3,-27,-2,-23,1,-26]]:f%3===1?[[-24,-26,-21,-29,-20,-25]]:[]}
 else if(st==="ata")E=[{ex:-1,ar:2.6,y:2,ru:-1,pe:3,p:[[-5,0],[-4,0],[6,0],[8,0]],co:[1,-5],or:[-3,-3],hy:3,hx:-2,bo:.2},{ex:-1.2,ar:3,y:2.6,ru:-1.6,pe:3.4,p:[[-5,0],[-4,0],[6,0],[8,0]],co:[2,-7],or:[-3.6,-3.4],hy:3.4,hx:-3,bo:.3,ch:[[-4,-26,-1,-30,0,-25,4,-29]]},{ex:1.5,ar:-1.4,y:-5,ru:1,pe:-2,p:[[-19,1],[-17,3],[19,8],[21,6]],co:[-3,4],or:[-4,-4],hy:-1,hx:2,bo:1,ch:[[12,-30,17,-33,18,-28],[-14,-6,-19,-8]]},{ex:1.2,ar:-.6,y:-3,ru:-1,pe:1,p:[[-17,4],[-15,5],[17,1],[19,0]],co:[-3,1],or:[-2,-2],hy:1,hx:2,bo:.1,ch:[[22,-20,26,-23,26,-18]]},{ex:0,ar:1,y:.6,ru:-1.6,pe:1.4,p:[[-9,2],[-7,0],[8,0],[11,0]],co:[1,-3],or:[1,1],hy:1.6,bo:0},{ex:-.2,ar:.6,y:0,p:[[-9,0],[-7,0],[7,0],[9,0]],co:[0,-1],or:[0,0],bo:0}][f];
 else E=[{ex:-.8,ar:3,y:-3,ru:-2,pe:2,p:[[-10,5],[-6,6],[4,4],[8,6]],co:[2,6],or:[4,3.6],hy:-3,hx:-3,bo:.9,oj:2},{ex:-.3,ar:1.6,y:-1,p:[[-9,0],[-6,1],[5,0],[9,1]],co:[1,3],or:[2,2],hy:-1.4,hx:-1.4,bo:.4,oj:2}][f];
 zorro(L,E)},{cy:40});

/* ═════════ GELATÍN y GELATINITA ═════════ gelatina de molde con la fruta adentro; se aplasta, tiembla y brinca */
function gela(L,E,k){var H=22*k*(E.sy||1),W=(E.sx||1)*k,y0=E.y||0,va=E.va||0,te=E.te||0,x0=E.x||0;
 function pe(v){/* perfil del molde: base ancha, cintura y domo */return v<.12?12.4+v*8:v<.55?13.2-(v-.12)*6.4:v<.86?10.4-(v-.55)*8:7.9*Math.sqrt(mx(0,1-Math.pow((v-.86)/.16,2)))}
 function ej(v){return x0+va*v*v*k+te*sin(v*7+(E.fa||0))*k*v}
 var RA=R.MEN,uu=0,vv=0;function den(x,y){vv=(y0-y)/H;if(vv<-.02||vv>1.02)return false;var w=pe(cl(vv,0,1))*W;uu=(x-ej(vv))/w;/* orilla de abajo en gajos */if(vv<.1&&y>y0-1.4*k+ab(sin(uu*7))*1.1*k)return false;return ab(uu)<=1}
 var g=L.f(den,[x0-18*W-6,y0-H-3,x0+18*W+6,y0+1],RA,function(x,y){den(x,y);var u=uu,v=vv,q=md(asn(u)*3+.5,1),t=u<-.8?2:u<.6?3:2;if(v>.82)t=u<.1?4:3;if(v<.16)t=u>.1?4:2;if(k>.7&&v<.84){if(q<.16)t--;else if(q<.36&&u<.4)t=4}/* luz que atraviesa: se enciende del lado contrario */if(u>.56&&u<.86&&v>.16&&v<.66)t=4;return t});
 function asn(u){return Math.asin(cl(u,-1,1))}
 if(k>.7){/* fruta suspendida: cereza y gajo de durazno */var fx1=ej(.3)-6*W,fy1=y0-H*.32;L.ell(fx1,fy1,2.6,2.5,R.ROJ,function(x,y){return x<fx1&&y<fy1?4:2},{en:g});L.ln([fx1+1,fy1-2.4,fx1+2,fy1-4.6],R.VER,1,{en:g});var gx=ej(.2)+7.6*W,gy=y0-H*.2;L.ell(gx,gy,3,1.9,R.NAR,function(x,y){return y<gy-.4?4:3},{en:g})}
 /* brillo de vitrina */
 var bx=ej(.82)-3.6*W,b1=y0-H*.86;L.ell(bx,b1,2.6*k,1.3*k,RA,5,{en:g});if(k>.7)L.poly([ej(.6)-7.8*W,y0-H*.64,ej(.6)-6.6*W,y0-H*.66,ej(.38)-8.4*W,y0-H*.4,ej(.38)-9.6*W,y0-H*.38],RA,5,{en:g});
 /* cara */
 var o=E.oj||{},ex=ej(.56)+.8*W,ey=y0-H*.6;if(k>.7){if(o.x){L.ln([ex-5.4,ey-2,ex-2.4,ey,ex-5.4,ey+2],RA,0,{en:g});L.ln([ex+5.6,ey-2,ex+2.6,ey,ex+5.6,ey+2],RA,0,{en:g})}else{ojo(L,ex-7,ey-3,6,6,{ce:o.ce,mx:1,my:o.my,en:o.en==null?1:o.en-1,pa:RA,pt:3,pw:2,ph:3});ojo(L,ex+1,ey-3,6,6,{ce:o.ce,mx:1,my:o.my,en:o.en==null?1:o.en-1,iz:1,pa:RA,pt:3,pw:2,ph:3})}
  var my=ey+4.6,bo=E.bo||0;if(bo>.15){var g2=L.ell(ex+.2,my+bo*1.6,4.6,.8+bo*3.4,R.BOC,function(x,y){return y>my+bo*3?2:1},{li:0});dientes(L,ex-3.8,my-bo*1.5,ex+4.2,my-bo*1.5,3,2,1,g2)}else{L.ln([ex-3,my-.2,ex-1,my+1.2,ex+2,my+1.2,ex+4,my-.4],RA,0,{en:g});L.pt(ex+2,my+2,R.DIE,2,{en:g})}
  L.pts([ex-7,ey+3.6,ex-6,ey+3.6,ex+6.4,ey+3.6,ex+7.2,ey+3.6],R.ROS,3,{en:g})}
 else{if(o.x){L.pts([ex-3,ey,ex-2,ey,ex+1,ey,ex+2,ey],RA,0,{en:g})}else{L.rec(rd(ex)-3,rd(ey)-1.6,2,3,R.OJO,function(x,y){return y<ey-.4?2:0},{en:g});L.rec(rd(ex)+1,rd(ey)-1.6,2,3,R.OJO,function(x,y){return y<ey-.4?2:0},{en:g})}L.pts([ex-.6,ey+2.6,ex+.4,ey+2.6],RA,0,{en:g})}
 L.an=[ej(1),y0-H];
 /* gotitas que avienta al caer */
 (E.go||[]).forEach(function(z){L.ell(x0+z[0]*k,y0+z[1]*k,z[2]*k,z[2]*k,RA,z[2]>1.1?4:3,{fx:1})})}
function gelaE(st,f,n){var u=f/n,E,b;
 if(st==="run"){b=brinco(u,9,1);E={sx:b.sx,sy:b.sy,y:b.y,va:-1.4+sigue(u,.5,2.4),te:b.ai?1.1:.4,fa:u*TAU*2,oj:{my:b.ai&&u<.6?-1:1,ce:u<.2?.35:0},bo:b.ai&&u>.3&&u<.8?.45:0,go:f===0?[[-15,-2,1.4],[15,-3,1.2],[-18,-5,.8]]:f===1?[[-18,-6,1],[18,-5,.9]]:[]}}
 else if(st==="ata")E=[{sx:1.12,sy:.8,va:-4,oj:{ce:.3,en:3}},{sx:1.18,sy:.72,va:-6,te:.6,oj:{ce:.4,en:3}},{sx:.94,sy:1.14,y:-5,x:4,va:9,bo:1,oj:{en:3}},{sx:1.14,sy:.82,x:6,va:7,bo:.6,oj:{en:3},go:[[16,-4,1.4],[20,-8,1]]},{sx:.96,sy:1.06,x:3,va:-3,te:1.4,fa:1,oj:{en:2}},{sx:1.02,sy:.98,x:1,va:1,te:.8,fa:3,oj:{en:2}}][f];
 else E=[{sx:1.2,sy:.74,va:-9,te:2,fa:1,oj:{x:1},bo:.7,go:[[-14,-10,1.6],[-18,-14,1],[10,-18,1.2]]},{sx:.94,sy:1.08,va:4,te:2,fa:4,oj:{x:1},bo:.3,go:[[-20,-8,1.2]]}][f];return E}
reg("gelatin",56,44,27,41,{run:8,ata:6,hit:2},{run:12,ata:13,hit:10},function(L,st,f,n){gela(L,gelaE(st,f,n),1)},{ti:1.7,brinca:1});
reg("mini",32,26,15,23,{run:8,ata:6,hit:2},{run:15,ata:15,hit:10},function(L,st,f,n){var E=gelaE(st,f,n);E.y=(E.y||0)*.8;E.x=(E.x||0)*.6;gela(L,E,.56)},{ti:2.3,brinca:1});

/* ═════════ ZUMBI ═════════ mosca con foco en lugar de panza: por eso zumba como poste viejo */
var FOC=["#3a4a10","#8aa82a","#d8e84a","#fbff9c","#ffffff"],OJR=["#3a0420","#8e0f3a","#e0284e","#ff7a7a","#ffe0d0"];
function zumbi(L,E){var x0=E.x||0,y0=-14+(E.y||0),a=E.a||0;function Q(x,y){return mv([x,y],x0,y0,a,1,1)}
 function ala(g,cer){/* g: 1 arriba .. -1 abajo */var u=Q(.5,-3),lx=-7.5-(1-ab(g))*4,ly=-11.5*g-1.5,m=Q(lx,-3+ly),p=[u[0]-1.4,u[1]+1,(u[0]+m[0])/2-3.4,(u[1]+m[1])/2-(g>0?1.5:-1.5),m[0]-1.5,m[1],m[0]+2.4,m[1]-(g>0?1.8:-1.8),(u[0]+m[0])/2+3.6,(u[1]+m[1])/2,u[0]+1.8,u[1]];L.cur(p,R.CIA,function(x,y){return cer?(x<(u[0]+m[0])/2-1?5:4):3},{});if(cer)L.ln([u[0],u[1],(u[0]+m[0])/2,(u[1]+m[1])/2,m[0]+.6,m[1]],R.CIA,3,{})}
 ala(E.w2,0);
 /* patas colgando */
 [[-1,3,-3],[1.6,3.6,-1],[4,3,1.4]].forEach(function(z,i){var u=Q(z[0],z[1]),d=E.pa||0;L.ln([u[0],u[1],u[0]+z[2]*.4+d*.5,u[1]+3.4,u[0]+z[2]-1+d,u[1]+6-i%2],R.VER,0,{})});
 /* foco: vidrio con filamento, rosca de metal */
 var b=E.b||0,f1=Q(-9,1.4+b),r=Q(-3.4,.4+b*.4);L.ell(f1[0],f1[1],5.2,4.8,FOC,function(x,y){var d=Math.hypot(x-f1[0]+1.4,y-f1[1]+1.4);return E.luz?(d<2?4:3):(d<1.4?4:d<3.6?2:1)},{g:301});L.ln([f1[0]-1.6,f1[1]+1,f1[0]-.4,f1[1]-1.2,f1[0]+.8,f1[1]+1,f1[0]+2.2,f1[1]-.6],FOC,E.luz?4:0,{en:301});
 L.poly([r[0]-2.8,r[1]-3.2,r[0]+1.4,r[1]-3.4,r[0]+1.4,r[1]+3.2,r[0]-2.8,r[1]+3],R.MET,function(x,y){return md(fl(x-r[0]+9),2)?(y<r[1]-.6?4:2):(y<r[1]-.6?5:3)},{});
 /* tórax peludo y cabeza */
 var t=Q(1,-.4);L.ell(t[0],t[1],4.6,4.5,R.VER,bola(t[0],t[1],4.8,4.6,.05,4),{});L.pts([t[0]-1.6,t[1]-4.6,t[0]+.6,t[1]-5,t[0]+2.4,t[1]-4.4],R.VER,4,{});
 var c=Q(7.4+(E.cx||0),-.8+(E.cy||0)),g=L.ell(c[0],c[1],4.5,4.3,R.VER,bola(c[0],c[1],4.6,4.4,0,4),{});
 /* antenas y aguja */
 L.ln([c[0]+.4,c[1]-3.8,c[0]+1.6,c[1]-6.6,c[0]+3.6,c[1]-7.4],R.VER,0,{});L.ln([c[0]-1.6,c[1]-3.8,c[0]-1.8,c[1]-6.6,c[0]-.4,c[1]-8],R.VER,0,{});
 var pi=E.pi==null?4.6:E.pi;L.poly([c[0]+2.2,c[1]+1.8,c[0]+4.4,c[1]+1.4,c[0]+4.4+pi,c[1]+2.6+pi*.36,c[0]+3,c[1]+3.6],R.MET,function(x,y){return y<c[1]+2.4+(x-c[0]-3)*.3?5:3},{});
 /* ojo compuesto */
 if(E.x_)L.ln([c[0]-1,c[1]-2.4,c[0]+1.6,c[1]-.6,c[0]-1,c[1]+1.2],R.VER,0,{en:g,g:3});else{L.ell(c[0]+1.4,c[1]-1,3.1,3.2,OJR,function(x,y){return y<c[1]-2.4?3:md(fl(x)+fl(y),2)?2:y>c[1]+.6?1:2},{});L.pts([c[0]+.4,c[1]-2.4,c[0]+1.4,c[1]-2.8],R.OJO,2,{});L.pt(c[0]+.4,c[1]-1.6,R.OJO,2,{})}
 ala(E.w,1);L.an=[c[0]-.6,c[1]-4]}
reg("zumbi",56,48,24,43,{run:8,ata:6,hit:2},{run:18,ata:15,hit:10},function(L,st,f,n){var u=f/n,E,W=[1,.35,-.55,.2];
 if(st==="run")E={y:-1.6*sin(u*TAU),a:.08+.07*sin(u*TAU+1),w:W[f%4],w2:W[(f+1)%4],b:sigue(u,.25,1.4),pa:-1.6+sigue(u,.3,1.2),luz:f%4<2,cy:sigue(u,.1,.6)};
 else if(st==="ata")E=[{x:-3,y:-3,a:-.34,w:1,w2:.4,b:2,pa:1.4,pi:3.4,luz:1},{x:-4,y:-4,a:-.42,w:-.5,w2:.3,b:2.6,pa:2,pi:3,luz:0},{x:6,y:1.6,a:.42,w:.8,w2:1,b:-2.4,pa:-4,pi:8,luz:1},{x:7,y:2.2,a:.46,w:-.6,w2:-.2,b:-3,pa:-4,pi:7,luz:1},{x:3,y:0,a:.16,w:.9,w2:.4,b:-1,pa:-2,pi:5},{x:1,y:-1,a:.04,w:-.5,w2:.2,b:.4,pa:-1,luz:1}][f];
 else E=[{x:-3,y:-3,a:-.7,w:.2,w2:-.6,b:3,pa:4,pi:4,x_:1},{x:-1.6,y:-1,a:-.4,w:1,w2:.3,b:1.6,pa:2,pi:4,x_:1,luz:1}][f];
 zumbi(L,E)},{ti:2.4,vuela:1});

/* ═════════ RATA NEÓN ═════════ ratera de banqueta: antifaz, cola larguísima y una ficha robada en los dientes */
var PEL=["#1a1030","#382a54","#5f4f7e","#8f7eae","#c2b2d6","#efe6f8"],PIE=["#4a1438","#96305e","#e2668e","#ffa8c0","#ffdbe4"],ORO=["#5c2a10","#b8701c","#ffc93a","#fff0a0","#ffffff"];
function rata(L,E){var y0=E.y||0,ex=E.ex||0,P=E.p;
 function pt(x,y,X,al,t,r){pata(L,x,y,X,-1.2-al,7,r,1.2,PEL,t?luzT(0):1,t<0?-1:1);L.ell(X+1.2,-.9-al,2.3,1.1,PIE,t?3:1,{})}
 /* cola: látigo rosa que llega tarde */
 var c=E.co,rx=-12-ex*1.6,ry=-7.4+y0;L.tubo([rx,ry,2,rx-6,ry-1+c[0]*.5,1.6,rx-12,ry-2.6+c[1],1.3,rx-18,ry-4+c[2],.9,rx-22,ry-7+c[3],.6],PIE,luzT(0));
 pt(-7-ex,-5.4+y0,P[0][0],P[0][1],0,2.4);pt(6+ex,-5+y0,P[2][0],P[2][1],0,1.7);
 /* lomo de joroba */
 var g=L.cur([-13.6-ex*1.6,-6+y0,-12-ex*1.4,-12.6+y0-(E.ar||0),-4,-16.4+y0-(E.ar||0)*1.4,5+ex,-14+y0-(E.ar||0)*.4,10+ex*1.2,-9.4+y0,8+ex,-3.6+y0,-1,-2.6+y0-(E.ar||0)*.4,-11-ex,-2.8+y0],PEL,bola(-3,-9.4+y0,12.6+ex,7.4,.05,4),{});
 L.f(function(x,y){return y>-5.4+y0},[-14,-8+y0,12,0],PEL,function(x,y){return x<0?3:4},{en:g});
 /* tubito de neón a lo largo del lomo */
 var N1=[-11.6-ex,-10+y0-(E.ar||0),-4,-13+y0-(E.ar||0)*1.3,4+ex,-11.4+y0-(E.ar||0)*.4];L.tubo([N1[0],N1[1],1,N1[2],N1[3],1,N1[4],N1[5],1],R.CIA,function(x,y){return md(fl(x+(E.ne||0)*3),9)<3?5:3},{en:g});
 pt(-8-ex,-5+y0,P[1][0],P[1][1],1,3);pt(7+ex,-4.6+y0,P[3][0],P[3][1],1,2);
 /* cabeza */
 var hx=12+ex*1.4+(E.hx||0),hy=-9.4+y0+(E.hy||0),o=E.or||0;
 L.ell(hx-.4+o*.4,hy-5.6,3.2,3.6,PEL,1,{});L.ell(hx+.2+o*.4,hy-5.4,1.9,2.3,PIE,1,{li:-1});
 var h=L.cur([hx-5.4,hy-1,hx-3,hy-4.6,hx+1.6,hy-4.4,hx+6,hy-1.4,hx+10.4,hy+1.4,hx+9.6,hy+3.2,hx+4,hy+4,hx-3,hy+3.8],PEL,bola(hx+1,hy,8.4,5,.1,4),{});
 L.f(function(x,y){return y>hy+1.4},[hx-6,hy,hx+12,hy+5],PEL,4,{en:h});
 /* antifaz y ojo */
 L.poly([hx-4,hy-2.8,hx+3,hy-3,hx+6,hy-.4,hx+2.4,hy+1.2,hx-4.4,hy+.6],R.NEG,1,{en:h});
 if(E.x_)L.ln([hx,hy-2.4,hx+2.4,hy-1,hx,hy+.4],R.BLA,3,{en:h});else{L.rec(rd(hx+.4),rd(hy-2.2),3,2.6,R.OJO,2,{en:h});L.pts([hx+2.6,hy-1.6,hx+2.6,hy-.6],OJR,2,{en:h})}
 L.ell(hx-3.2+o,hy-5,3.8,4.1,PEL,function(x,y){return x<hx-4.4+o?4:3},{});L.ell(hx-2.7+o,hy-4.6,2.2,2.6,PIE,function(x,y){return y<hy-5?2:3},{li:0});
 L.ell(hx+10.6,hy+1.6,1.4,1.3,PIE,3,{});L.ln([hx+7,hy+2,hx+11,hy-.4],R.BLA,3,{fx:1});L.ln([hx+7,hy+2.8,hx+11.6,hy+4],R.BLA,3,{fx:1});
 var bo=E.bo||0;if(bo){L.poly([hx+2,hy+3,hx+9.4,hy+2.8,hx+7.6,hy+3.4+bo*4,hx+2.6,hy+3.2+bo*3],R.BOC,2,{li:0});L.poly([hx+7.2,hy+2.8,hx+9,hy+2.8,hx+8.2,hy+6],R.DIE,2,{li:-1})}
 else if(E.fi!==0){/* ficha robada */var fx=hx+8.6,fy=hy+5.6;L.ell(fx,fy,3,3,ORO,function(x,y){return x<fx-.6&&y<fy?3:2},{});L.pts([fx-.4,fy-1.4,fx+.8,fy-1.4,fx-1.2,fy-.2,fx-1.2,fy+.6,fx-.4,fy+1.6,fx+.8,fy+1.6],ORO,1,{});L.poly([hx+7,hy+2.8,hx+8.6,hy+2.8,hx+7.9,hy+5],R.DIE,2,{li:-1})}
 L.an=[hx-1,hy-5]}
reg("rata",82,43,42,37,{run:8,ata:6,hit:2},{run:18,ata:15,hit:10},function(L,st,f,n){var u=f/n,E,c=cos(u*TAU),s=sin(u*TAU);
 if(st==="run"){function tr(r,o){var q=md(u+o,1);return[r-cos(q*TAU)*5.6,mx(0,sin(q*TAU))*3.4]}function de(r,o){var q=md(u+o,1);return[r+cos(q*TAU)*5.6,mx(0,-sin(q*TAU))*3.6]}
  E={ex:c*.9,ar:-c*1.5,y:-.8-ab(c)*1.3,p:[tr(-6,.1),tr(-6,0),de(7,.1),de(8,0)],co:[sigue(u,.1,1.6),sigue(u,.25,2.6),sigue(u,.42,3.4),sigue(u,.58,4)],or:sigue(u,.2,.9)-.6,hy:s*.8,ne:f}}
 else if(st==="ata")E=[{ex:-1.2,ar:2.6,y:1.4,p:[[-5,0],[-5,0],[6,0],[8,0]],co:[-1,-3,-5,-6],or:-2,hy:2,hx:-2},{ex:-1.4,ar:3,y:1.8,p:[[-5,0],[-5,0],[6,0],[8,0]],co:[-1.6,-4,-6,-8],or:-2.4,hy:2.2,hx:-2.6},{ex:1.6,ar:-1.4,y:-3.4,p:[[-14,2],[-12,3],[14,5],[16,4]],co:[1,3,5,7],or:-3,hy:-2,hx:3,bo:1},{ex:1.4,ar:-.6,y:-2,p:[[-12,2],[-11,2],[14,1],[16,0]],co:[1,2,3,4],or:-2,hy:.6,hx:3,bo:.35},{ex:.2,ar:.8,y:.4,p:[[-7,0],[-6,0],[8,0],[9,0]],co:[0,-1,-2,-3],or:0,hy:1,fi:0},{ex:0,ar:.3,y:0,p:[[-6,0],[-6,0],[7,0],[8,0]],co:[0,0,-1,-1],or:0}][f];
 else E=[{ex:-.8,ar:2.6,y:-3,p:[[-7,5],[-5,6],[4,5],[8,7]],co:[-2,-5,-7,-6],or:3,hy:-3,hx:-2,bo:1,x_:1},{ex:-.2,ar:1,y:-.6,p:[[-7,0],[-6,1],[6,0],[8,2]],co:[-1,-2,-4,-4],or:1.6,hy:-1.4,bo:.5,x_:1}][f];
 rata(L,E)},{cy:24});

/* ═════════ CONO LOCO y CONITO ═════════ no es el cono: es lo que vive abajo. Se asoma, corre de puntitas y brinca encima */
function cono(L,E,k){var x0=E.x||0,ga=(E.ga==null?5:E.ga)*k,sy=E.sy||1,sx=E.sx||1,be=(E.be||0)*k,a=E.a||0,H=26*k*sy,yb=-ga+(E.y||0),i;
 /* lo de abajo: bulto oscuro con ojos que alumbran */
 if(ga>1.6){var by=mn(-1,yb+1);L.ell(x0,(by+(-1.6)+(E.y||0)*.5)/2-1,10*k*sx,mx(2.4,ga*.62+1),R.NEG,function(x,y){return y<yb+2?0:1},{li:0})}
 (E.p||[]).forEach(function(z,q){var X=x0+(-7+q*4.6)*k+z[0]*k,Y=-1.2-z[1]*k+(E.py||0);L.tubo([x0+(-6+q*4)*k,yb+1,1.6*k,X,Y,1.5*k],R.MOR,q%2?1:2);L.ell(X+1*k,Y+.2,2.2*k,1.2*k,R.MOR,q%2?2:3,{})});
 if(ga>3){var ey=yb+mn(ga*.5,3.6*k),o=E.oj||{};[[-3.6,0],[3.4,1]].forEach(function(z){var X=x0+z[0]*k*1.1+(k>.7?1.2:.6);if(E.x_)L.ln([X-1.4,ey-1.4,X+1.4,ey+1.2],R.AMA,4,{});else{L.ell(X,ey,2.9*k*(o.g||1),2.5*k*(o.g||1),R.AMA,function(x,y){return y<ey-.5?5:3},{li:0});L.rec(rd(X+.4*k),rd(ey-1),k>.7?2:1,k>.7?3:2,R.NEG,0,{})}})}
 if(E.bo){var my=yb+ga*.62;L.ell(x0+1,my+E.bo*1.4,6*k,E.bo*3.4*k,R.BOC,1,{li:0});dientes(L,x0-4*k,my-E.bo*1.2,x0+6*k,my-E.bo*1.2,4,2.4*k,1)}
 /* cono de lado a lado con doblez */
 var ca=cos(a),sa=sin(a);function loc(x,y){var X=x-x0,Y=y-yb;return[X*ca+Y*sa,-(-X*sa+Y*ca)]}
 function an(t){return(1-t)*9.4*sx*k+1.9*k}
 var u=0,t=0;function te(x,y){var q=loc(x,y);t=(q[1]-2.6*k)/H;if(t<-.06||t>1)return false;var w=an(cl(t,0,1));u=(q[0]-be*t*t)/w;return ab(u)<=1}
 var bb=[x0-20*k-ab(be),yb-H-8*k,x0+20*k+ab(be),yb+8*k];
 /* tapete de hule */
 L.f(function(x,y){var q=loc(x,y);return ab(q[0])<=13.4*sx*k&&q[1]>=-.6*k&&q[1]<=3*k&&!(ab(q[0])>12.4*sx*k&&(q[1]<0||q[1]>2.2*k))},bb,R.NAR,function(x,y){var q=loc(x,y);return q[1]>1.5*k?(q[0]<2?4:3):(q[0]<5*k?2:1)},{});
 var g=L.f(te,bb,R.NAR,function(x,y){te(x,y);return u<-.5?4:u<.24?3:u<.66?2:1},{});
 [[.2,.4],[.58,.74]].forEach(function(b){L.f(function(x,y){return te(x,y)&&t+u*u*.03>b[0]&&t+u*u*.03<b[1]},bb,R.BLA,function(x,y){te(x,y);return u<-.4?4:u<.3?3:u<.7?2:1},{en:g})});
 L.f(function(x,y){return te(x,y)&&t>.95},bb,R.NAR,1,{en:g});
 /* raspones de coche */
 if(k>.7){L.pts([x0+4,yb-8,x0+5,yb-9,x0-3,yb-15,x0-2,yb-15],R.NAR,1,{en:g});L.f(function(x,y){return te(x,y)&&t>.42&&t<.56&&u>-.62&&u<-.5},bb,R.NAR,5,{en:g})}
 var pu=[x0+(be*ca-(H+2.6*k)*-sa*-1),0];L.an=[x0+be*ca+sa*(H+2*k),yb-ca*(H+1*k)+be*sa];
 (E.po||[]).forEach(function(z){L.ell(x0+z[0]*k,z[1]*k,z[2]*k,z[2]*k,R.HUM,z[2]>1.6?4:3,{fx:1})})}
function conoE(st,f,n){var u=f/n;
 if(st==="run"){var b=ab(sin(u*TAU));return{ga:7.6+b*2.2,sy:1.02-.08*b,a:.07*sin(u*TAU),be:-2.4+sigue(u*2,.25,2.2),p:[0,.5,.25,.75].map(function(o){return paso(u*2+o)}).map(function(z){return[z[0]*2,z[1]*2.4]}),oj:{}}}
 if(st==="ata")return[{ga:0,sy:.82,sx:1.12,be:1,p:[]},{ga:0,sy:.74,sx:1.18,be:2,p:[]},{ga:11,y:-7,sy:1.12,sx:.94,a:.2,be:-5,x:4,bo:1,oj:{g:1.2},p:[[0,8],[1,9],[2,8],[3,9]]},{ga:1,sy:.78,sx:1.2,a:.06,be:5,x:7,p:[],po:[[-16,-2,2.2],[16,-2,2],[-19,-5,1.4],[20,-4,1.3]]},{ga:3,sy:.96,sx:1.04,be:-2.4,x:5,p:[[0,0],[0,0],[0,0],[0,0]],po:[[-20,-5,1.3],[21,-5,1.2]]},{ga:4.6,sy:1.02,be:.8,x:2,p:[[0,0],[0,0],[0,0],[0,0]]}][f];
 return[{ga:9,y:-3,a:-.34,be:-6,x:-2,sy:.92,x_:1,p:[[1,2],[2,4],[2,3],[3,5]]},{ga:6,a:-.16,be:3,x:-1,x_:1,p:[[0,0],[1,1],[1,0],[2,1]]}][f]}
reg("cono",62,62,29,57,{run:8,ata:6,hit:2},{run:13,ata:13,hit:10},function(L,st,f,n){cono(L,conoE(st,f,n),1)},{ti:2});
reg("conito",40,40,19,36,{run:8,ata:6,hit:2},{run:15,ata:14,hit:10},function(L,st,f,n){cono(L,conoE(st,f,n),.6)},{ti:2.6});

/* ═════════ EMBESTIDOR ═════════ jabalí hecho de fierro de deshuesadero: defensas, escapes con lumbre y placa vencida */
var OXI=["#2a0a18","#651a26","#a8302c","#dc5434","#ff9450","#ffd292"],MAR=["#5a3a40","#a88a78","#e2cfa8","#fff6dc","#ffffff"];
function embiste(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,P=E.p;function Q(x,y){return mv([x,y],x0,-14+y0,a,1,1)}
 function pt(x,y,X,al,t,r,d){var h=Q(x,y);X+=x0;pata(L,h[0],h[1],X,-3.4-al,11,r,2.4,OXI,t?luzT(0):1,d);L.poly([X-2.8,-3.6-al,X+2.4,-3.8-al,X+3.8,0-al,X-3.2,0-al],R.MET,function(x,y){return t?(x<X-.4?3:2):1},{});}
 /* colita y escapes */
 var q=Q(-19,-3),c=E.co||[0,0];L.tubo([q[0]+1,q[1],1.5,q[0]-3,q[1]-1+c[0]*.5,1.2,q[0]-6,q[1]+1+c[1],1],OXI,2);L.ell(q[0]-6.6,q[1]+1.6+c[1],1.8,2,R.NEG,2,{});
 pt(-9,4,P[0][0]-8,P[0][1],0,3.2,-1);pt(9,5,P[2][0]+9,P[2][1],0,3,1);
 [[-15,-8,-20,-14],[-11.6,-10,-16,-17]].forEach(function(z,i){var u=Q(z[0],z[1]),v=Q(z[2],z[3]);L.tubo([u[0],u[1],2,v[0],v[1],2.2],R.MET,luzT(.1));L.ell(v[0]-.3,v[1]-.4,1.5,1.3,R.NEG,1,{li:-1});if(E.lu){var l=E.lu*(i?.8:1);L.poly([v[0]+1.6,v[1]-1.6,v[0]-1.4,v[1]+1,v[0]-3-l,v[1]-1-l*.4,v[0]-1.4,v[1]-2.6-l*.3],R.AMA,function(x,y){return x>v[0]-2?5:x>v[0]-1-l*.6?3:2},{fx:1})}});
 /* cuerpo: joroba de fierro */
 var ar=E.ar||0,pt0=[-18,4,-19.6,-4,-14,-11.4-ar*.4,-4,-14-ar,5,-13-ar*.8,13,-7,15,1,11,7,0,8.6,-12,8],pp=[],i;for(i=0;i<pt0.length;i+=2){q=Q(pt0[i],pt0[i+1]);pp.push(q[0],q[1])}var ce=Q(-3,-3),g=L.cur(pp,OXI,bola(ce[0],ce[1],19,12.4,0,4),{});
 /* púas de llanta */
 [-13,-7.4,-1.6,4].forEach(function(X,i){var Y=-11.6-ar*(i===0?.5:1)-(i===1||i===2?1.6:0),u=Q(X-2.4,Y+2.4),v=Q(X-2.6,Y-4.4),w=Q(X+2.4,Y+1.6);L.poly([u[0],u[1],v[0],v[1],w[0],w[1]],R.MET,function(x,y){return x<v[0]+1?4:2},{})});
 /* defensa atornillada, placa y soldadura */
 q=Q(4,-1);var d=L.cur([q[0]-7,q[1]-3,q[0]-1,q[1]-7.6,q[0]+5.6,q[1]-5.4,q[0]+7,q[1]+2,q[0]+3,q[1]+7,q[0]-4.6,q[1]+5],R.MET,bola(q[0],q[1]-1,8,7.6,-.05,4),{});L.pts([q[0]-4,q[1]-1.6,q[0]+1,q[1]-5,q[0]+4.6,q[1],q[0]-1,q[1]+3.6],R.MET,1,{en:d});
 q=Q(-11.6,-1);L.rec(rd(q[0]-4),rd(q[1]-2),8,5,R.BLA,function(x,y){return y<q[1]-1?2:3},{});L.pts([q[0]-2.4,q[1]+.4,q[0]-1.4,q[1]+.4,q[0]+.4,q[1]+.4,q[0]+2.2,q[1]+.4,q[0]-2.4,q[1]+1.4,q[0]+.4,q[1]+1.4,q[0]+1.4,q[1]+1.4],R.AZU,1,{});
 pt(-11,4,P[1][0]-10,P[1][1],1,3.7,-1);pt(7,5,P[3][0]+7,P[3][1],1,3.4,1);
 /* cabeza */
 var h=Q(16+(E.hx||0),-2+(E.hy||0)),b=a+(E.ha||0);function H(x,y){return mv([x,y],h[0],h[1],b,1,1)}function po(A){var o=[],i,q;for(i=0;i<A.length;i+=2){q=H(A[i],A[i+1]);o.push(q[0],q[1])}return o}
 function cuerno(o,t){var u=[H(-1+o,-5),H(4+o,-11),H(11+o,-11.6),H(17+o,-8)];L.tubo([u[0][0],u[0][1],2.7,u[1][0],u[1][1],2.4,u[2][0],u[2][1],1.7,u[3][0],u[3][1],.6],MAR,t?luzT(.1):1)}
 cuerno(-3.4,0);
 var hh1=L.cur(po([-7,-5,-1,-8,6,-6,11,-1,12.4,4,8,7.6,0,7.4,-6,4]),OXI,bola(h[0]+1,h[1]-1,10,8.6,.05,4),{});
 var tr=H(9.6,2.6);L.ell(tr[0],tr[1],4.4,4.2,OXI,function(x,y){return y<tr[1]-1.6?5:x<tr[0]?4:3},{});L.pts([tr[0]-.4,tr[1]-.6,tr[0]-.4,tr[1]+.4,tr[0]+2.2,tr[1]-.6,tr[0]+2.2,tr[1]+.4],R.NEG,0,{});
 L.ell(tr[0]+1,tr[1]+3.6,2.2,2,ORO,function(x,y){return x<tr[0]+1?3:1},{});L.ell(tr[0]+1,tr[1]+3.4,.8,.8,R.NEG,1,{li:-1});
 var co=[H(5,4.4),H(9.6,-2.4)];L.poly([co[0][0]-1.8,co[0][1]+1.6,co[0][0]+1.8,co[0][1]+1.8,co[1][0]-1.4,co[1][1]+.8],MAR,3,{});
 var oj=H(1.6,-1.6);if(E.x_)L.ln([oj[0]-1.4,oj[1]-1.8,oj[0]+1.4,oj[1],oj[0]-1.4,oj[1]+1.8],OXI,0,{en:hh1,g:2});else{L.poly([oj[0]-2.4,oj[1]-1.8,oj[0]+2.8,oj[1]+.4,oj[0]+2,oj[1]+2.2,oj[0]-1.6,oj[1]+1.6],R.OJO,2,{en:hh1});L.rec(rd(oj[0]),rd(oj[1]),2,2,E.ca?R.ROJ:R.OJO,E.ca?3:0,{en:hh1});var c1=H(-2.4,-5),c2=H(6,-1.6);L.tubo([c1[0],c1[1],1.4,c2[0],c2[1],1.2],R.MET,3)}
 var or=H(-6,-6);L.poly([or[0]+2.4,or[1]+2,or[0]-4,or[1]-1.6-(E.or||0),or[0]-1,or[1]-3-(E.or||0),or[0]+4,or[1]-1],OXI,2,{});
 cuerno(0,1);L.an=[H(0,-8)[0],H(0,-8)[1]];
 (E.va||[]).forEach(function(z){L.ell(tr[0]+z[0],tr[1]+z[1],z[2],z[2]*.8,R.BLA,z[2]>1.6?3:2,{fx:1})});(E.po||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.8,R.HUM,z[2]>1.6?4:3,{fx:1})});(E.ra||[]).forEach(function(z){L.ln(z,R.AMA,4,{fx:1})})}
reg("embestidor",96,56,42,52,{run:8,tele:5,go:6,hit:2},{run:11,tele:10,go:17,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),c=cos(u*TAU);
 if(st==="run"){function k(o){var z=paso(u+o);return[z[0]*4.4,z[1]*3.6]}var b=ab(s);E={y:-b*1.4,a:.03*s,p:[k(.5),k(0),k(0),k(.5)],ar:b,hy:sigue(u*2,.2,.9),ha:.05*sin(u*TAU*2-1),co:[sigue(u,.2,1.6),sigue(u,.4,2.6)],or:sigue(u*2,.3,1)}}
 else if(st==="tele")E=[{x:-1,y:1,a:.04,p:[[0,0],[0,0],[0,0],[0,0]],ar:1,hy:2,ha:.12,ca:0},{x:-3,y:2,a:.1,p:[[1,0],[1,0],[1,0],[3,4]],ar:2.4,hy:1.2,ha:.22,ca:1,va:[[7,1,2],[10,-1,1.4]],lu:2},{x:-4,y:2.4,a:.12,p:[[1,0],[1,0],[2,0],[6,6]],ar:3,hy:1.2,ha:.24,ca:1,va:[[8,-1,2.4],[12,-4,1.8],[14,-7,1]],lu:4,or:2},{x:-4,y:2.4,a:.12,p:[[1,0],[1,0],[2,0],[-4,0]],ar:3,hy:1.2,ha:.24,ca:1,va:[[7,2,2],[11,0,1.4]],lu:3,or:2,po:[[-8,-2,2.2],[-12,-4,1.6]]},{x:-5,y:2.6,a:.13,p:[[1,0],[1,0],[2,0],[7,5]],ar:3,hy:1.2,ha:.25,ca:1,va:[[8,-1,2.6],[13,-3,1.6]],lu:5,or:2,po:[[-14,-3,2],[-19,-6,1.4]]}][f];
 else if(st==="go"){E={x:2,y:-1.6-ab(c)*2,a:.05+.05*s,ex:c,p:[[-c*9,mx(0,s)*5],[-c*9+1.4,mx(0,sin(u*TAU+.5))*5],[c*9,mx(0,-s)*5],[c*9+2,mx(0,-sin(u*TAU+.5))*5]],ar:-c*1.2+.6,hx:3,hy:5+s*.8,ha:.34,ca:1,lu:5+f%2*3,co:[-2,-3+s*2],or:3,po:[[-26-f%3*4,-3,2.4-f%3*.6],[-32,-6-f%2*2,1.4]],ra:[[-34,-22+f%3*4,-26,-22+f%3*4],[-38,-12+f%2*3,-30,-12+f%2*3]]}}
 else E=[{x:-2,y:-1.4,a:-.16,p:[[0,2],[0,0],[3,5],[4,7]],ar:1,hy:-4,ha:-.4,co:[-2,-4],or:-2,x_:1,va:[[6,-4,1.6],[10,-7,1.2]]},{x:-1,y:0,a:-.06,p:[[0,0],[0,0],[1,1],[2,2]],hy:-1.4,ha:-.16,co:[-1,-2],x_:1}][f];
 embiste(L,E)},{cy:22});

/* ═════════ LETRERO MORDELÓN ═════════ anuncio de TACOS que se hace el muerto; de cerca abre los focos y la quijada. Siempre de frente: el texto no se voltea */
var LTA={T:"111010010010010",A:"010101111101101",C:"111100100100111",O:"111101101101111",S:"111100111001111"},NEO=["#5a0f2c","#c81e4c","#ff4f78","#ffd0da","#ffffff"];
function letrero(L,E){var x0=E.x||0,yb=-13+(E.y||0),a=E.a||0,ab1=E.ab||0;function Q(x,y){return mv([x,y],x0,yb,a,E.sx||1,E.sy||1)}function po(A){var o=[],i,q;for(i=0;i<A.length;i+=2){q=Q(A[i],A[i+1]);o.push(q[0],q[1])}return o}
 var P=E.p||[[0,0],[0,0]],i,j,q;
 /* patas de tubo */
 [[-10,0],[10,1]].forEach(function(z){var u=Q(z[0],1),X=z[0]*1.05+x0+P[z[1]][0],Y=-2.4-P[z[1]][1];pata(L,u[0],u[1],X,Y,12,1.9,1.7,R.MET,luzT(0),z[1]?1:-1);L.poly([X-3.4,Y+2.4,X-2.6,Y-.4,X+2.6,Y-.4,X+3.4,Y+2.4],R.NEG,function(x,y){return y<Y+1?3:2},{})});
 /* quijada de abajo */
 var dq=ab1*8;if(ab1>.08){L.poly(po([-17,-6,17,-6,16.4,1+dq*.6,-16.4,1+dq*.6]),R.BOC,1,{li:0});if(ab1>.45)L.ell(Q(1,0)[0],Q(1,dq*.6)[1],7,2.6,LEN2,2,{li:0})}
 var q0=[-18,-3+dq,18,-3+dq,18,3+dq,14,5+dq,-14,5+dq,-18,3+dq],g=L.poly(po(q0),R.AZU,function(x,y){return y<yb-1+dq?3:x<x0-6?2:1},{});
 for(i=0;i<5;i++){var u=Q(-14.6+i*5.9,-2.6+dq),v=Q(-11.7+i*5.9,-8.4+dq),w=Q(-8.7+i*5.9,-2.6+dq);if(ab1>.08)L.poly([u[0],u[1],v[0],v[1],w[0],w[1]],R.DIE,function(x,y){return x<v[0]?2:1},{})}
 /* caja del anuncio */
 var g2=L.poly(po([-20,-24,20,-24,20,-5,-20,-5]),R.AZU,function(x,y){var q=y-yb;return q<-21?4:x<x0-17?3:2},{}),g3=L.poly(po([-17.8,-21.4,17.8,-21.4,17.8,-7.8,-17.8,-7.8]),R.NEG,0,{li:0});
 if(ab1>.08)for(i=0;i<6;i++){u=Q(-17.6+i*5.9,-5.4);v=Q(-14.6+i*5.9,.6);w=Q(-11.7+i*5.9,-5.4);L.poly([u[0],u[1],v[0],v[1],w[0],w[1]],R.DIE,function(x,y){return x<v[0]?2:1},{})}
 /* TACOS de tubo de neón */
 "TACOS".split("").forEach(function(ch,k){var m=LTA[ch],on=E.ne==null?1:E.ne===2?(k%2):E.ne;for(j=0;j<5;j++)for(i=0;i<3;i++)if(m[j*3+i]==="1"){var q=Q(-16+k*6.6+i*2,-20+j*2);L.rec(rd(q[0]),rd(q[1]),2,2,NEO,on?(j<2?4:3):1,{en:g3})}});
 /* foquitos de la orilla */
 for(i=0;i<10;i++){q=Q(-18+i*4,-23.4);L.rec(rd(q[0]),rd(q[1]),2,2,R.LUZ,(i+(E.fo||0))%2?3:1,{en:g2});q=Q(-18+i*4,-7);L.rec(rd(q[0]),rd(q[1]),2,1,R.LUZ,(i+(E.fo||0))%2?1:3,{en:g2})}
 /* focos que son ojos */
 [[-8,0],[8,1]].forEach(function(z){var s=E.oj==null?1:E.oj,u=Q(z[0],-24),v=Q(z[0],-28-s*1.4);L.poly([u[0]-2.6,u[1]+1,u[0]-2.2,u[1]-2.4,u[0]+2.2,u[1]-2.4,u[0]+2.6,u[1]+1],R.MET,function(x,y){return x<u[0]?4:2},{});
  if(E.x_)L.ell(v[0],v[1],4.4,4.2,R.NEG,2,{}),L.ln([v[0]-2,v[1]-2,v[0]+2,v[1]+2],R.OJO,2,{}),L.ln([v[0]+2,v[1]-2,v[0]-2,v[1]+2],R.OJO,2,{});
  else if(!s)L.ell(v[0],v[1]+.4,3.4,3.4,R.LUZ,function(x,y){return x<v[0]&&y<v[1]?3:1},{});
  else ojo(L,v[0]-4.4,v[1]-4.4,9,9,{mx:E.mx||0,my:.6,pw:3,ph:5,en:E.en==null?3:E.en,iz:z[1],pa:R.AZU,pt:3})});L.an=[Q(0,-25)[0],Q(0,-25)[1]];
 (E.ch||[]).forEach(function(z){L.ln(z,R.AMA,4,{fx:1})})}
var LEN2=["#5c1230","#b02a4c","#ee5a72","#ff9aa2"];
reg("letrero",64,64,31,59,{idle:4,run:8,tele:3,go:8,hit:2},{idle:4,run:12,tele:12,go:15,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU);
 if(st==="idle")E={oj:0,ne:f===2?2:1,fo:f%2,y:.4};
 else if(st==="run"||st==="go"){var z=st==="go",b=ab(s),p=paso(u),q=paso(u+.5);E={y:-b*2,a:.07*s,p:[[p[0]*3,p[1]*4],[q[0]*3,q[1]*4]],ab:z?[.1,.5,1,.7,.05,.5,1,.6][f]:.12+b*.14,fo:f%2,mx:1,en:z?4:3}}
 else if(st==="tele")E=[{oj:.4,ne:0,fo:0,y:1,sy:.96,en:0,mx:0},{oj:1.4,ne:1,fo:1,y:-1,sy:1.04,en:-2,mx:0,ab:.2,ch:[[-26,-36,-23,-32],[26,-36,23,-32]]},{oj:1.2,ne:2,fo:0,y:1.6,sy:.94,sx:1.04,en:4,mx:1,ab:.06}][f];
 else E=[{x:-2,y:-1.4,a:-.2,p:[[0,2],[2,5]],ab:.8,ne:0,x_:1,ch:[[-24,-30,-28,-34],[22,-34,26,-38],[24,-20,28,-20]]},{x:-1,y:0,a:-.08,p:[[0,0],[1,1]],ab:.3,ne:2,x_:1}][f];
 letrero(L,E)},{cy:18,fijo:1});

/* ═════════ TRAGABITS ═════════ una boca con patas. En la panza se le ve lo que se comió */
function traga(L,E){var x0=E.x||0,by=-4+(E.y||0),sx=E.sx||1,sy=E.sy||1,a=E.a||0;function B(x,y){return mv([x,y],x0,by,a,sx,sy)}var q,bo=E.bo||0,c=B(0,-14),r=14.6;
 /* cuernitos y pata de atrás */
 q=B(5,-3);pata(L,q[0],q[1],x0+5+E.pf[0]*4.6,-1.8-E.pf[1]*3.4,6,2.2,2.2,R.MOR,1,1);L.ell(x0+6.4+E.pf[0]*4.6,-1.5-E.pf[1]*3.4,3.6,1.9,R.MOR,1,{});
 [[-7,-25,-10,-31],[4,-27,6,-33]].forEach(function(z,i){var u=B(z[0],z[1]),v=B(z[2]+(E.cu||0),z[3]);L.tubo([u[0],u[1]+1.4,2.7,(u[0]+v[0])/2-.6,(u[1]+v[1])/2,2,v[0],v[1],.7],MAR,luzT(0))});
 var pts=[],i;for(i=0;i<12;i++){var an=i/12*TAU,k=1+(i===0||i===11?.06*bo:0);q=B(cos(an)*r*1.02*k,-13.4+sin(an)*13.2*(sin(an)>0?.96:1));pts.push(q[0],q[1])}
 var g=L.cur(pts,R.MOR,bola(c[0]-1,c[1],r*sx,13.4*sy,0,4),{});
 /* panza de vidrio con bits adentro */
 q=B(-6.4,-7.6);L.ell(q[0],q[1],5.2,4.4,R.CIA,function(x,y){return y<q[1]-1.6?1:0},{en:g});[[-8.6,-8,0],[-5.4,-6,1],[-6.6,-10,2],[-3.6,-8.6,3]].forEach(function(z){var u=B(z[0],z[1]+(((E.bi||0)+z[2])%4<2?0:1));L.rec(rd(u[0]),rd(u[1]),2,2,z[2]%2?R.ROS:R.CIA,z[2]%2?4:3,{en:g})});
 q=B(-8.4,-21);L.ell(q[0],q[1],3,1.8,R.MOR,5,{en:g});L.pts([B(-11.4,-15)[0],B(-11.4,-15)[1],B(-11,-13.6)[0],B(-11,-13.6)[1]],R.MOR,4,{en:g});
 /* boca de lado a lado: se abre hacia adelante */
 var m0=B(-2.6,-9.4),al=2+bo*9;function mb(t){return m0[1]+t}var Mx=B(14,-11);
 var gm=L.poly([m0[0],m0[1],B(4,-12-bo*5)[0],B(4,-12-bo*5)[1],B(13,-13-bo*5.6)[0],B(13,-13-bo*5.6)[1],B(16+bo*2,-11)[0],B(16+bo*2,-11-bo*2)[1],B(14.4+bo,-7+bo*3)[0],B(14.4+bo,-7+bo*3)[1],B(6,-5+bo*3)[0],B(6,-5+bo*3)[1]],R.BOC,function(x,y){return y>m0[1]+bo*2.6?2:1},{li:0});
 if(bo>.35){q=B(8,-6+bo*2.4);L.ell(q[0],q[1],5.4,2.3,LEN2,function(x,y){return y<q[1]-.4?3:2},{en:gm,li:0});}
 var d1=B(1,-11.4-bo*4),d2=B(14.6,-13.4-bo*5.2);dientes(L,d1[0],d1[1],d2[0],d2[1],5,[3.4,4.6,3.6,4.4,3],1);d1=B(1.6,-6.8+bo*1.6);d2=B(14.4,-7+bo*3);dientes(L,d1[0],d1[1],d2[0],d2[1],5,[3,3.8,3,4,2.6],-1);
 /* ficha atorada */
 if(E.fi){q=B(7,-9);L.ell(q[0],q[1],3,3,ORO,function(x,y){return x<q[0]&&y<q[1]?3:2},{});L.pts([q[0]-.6,q[1]-1,q[0]+.4,q[1]-1,q[0]-1,q[1],q[0]-.6,q[1]+1,q[0]+.4,q[1]+1],ORO,1,{})}
 /* ojos chiquitos y muy juntos */
 var o=E.oj||{};q=B(4,-20.4-bo*2);if(E.x_){L.ln([q[0]-3.6,q[1]-1.6,q[0]-1,q[1],q[0]-3.6,q[1]+1.6],R.MOR,0,{en:g});L.ln([q[0]+5.4,q[1]-1.6,q[0]+2.8,q[1],q[0]+5.4,q[1]+1.6],R.MOR,0,{en:g})}else{ojo(L,q[0]-4.4,q[1]-3,5,5,{mx:1,my:o.my,pw:2,ph:3,en:o.en==null?2:o.en,pa:R.MOR,pt:3,ce:o.ce});ojo(L,q[0]+2,q[1]-3,5,5,{mx:1,my:o.my,pw:2,ph:3,en:o.en==null?2:o.en,iz:1,pa:R.MOR,pt:3,ce:o.ce})}
 q=B(-5,-3);pata(L,q[0],q[1],x0-4+E.pn[0]*4.6,-1.8-E.pn[1]*3.4,6,2.6,2.4,R.MOR,2,1);L.ell(x0-2.6+E.pn[0]*4.6,-1.6-E.pn[1]*3.4,4,2.1,R.MOR,function(x,y){return y<-2-E.pn[1]*3.4?4:3},{});L.an=B(-1,-26.6);
 (E.as||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],z[3]?R.ROS:R.CIA,z[3]?4:3,{fx:1})})}
reg("traga",64,54,29,50,{run:8,ata:7,hit:2},{run:11,ata:12,hit:10},function(L,st,f,n){var u=f/n,E,s=sin(u*TAU),b=ab(s);
 if(st==="run")E={y:-b*2.4,sy:.95+.08*b,sx:1.03-.06*b,a:.05*s,pn:paso(u),pf:paso(u+.5),bo:.16+.5*mx(0,sin(u*TAU*2-.6)),bi:f>>1,cu:-sigue(u*2,.2,1)};
 else if(st==="ata")E=[{y:1,sy:.88,sx:1.08,a:-.1,pn:[0,0],pf:[0,0],bo:0,oj:{ce:.3,en:3}},{x:-1,y:-1,sy:1.08,sx:.98,a:-.2,pn:[0,0],pf:[0,0],bo:1,oj:{en:1},as:[[26,-20,2,0],[30,-9,2,1],[25,-4,1,0]]},{x:1,y:-1,sy:1.1,sx:1,a:-.16,pn:[0,0],pf:[0,0],bo:1.15,oj:{en:1},as:[[21,-18,2,0],[23,-9,2,1],[29,-14,1,0]]},{x:5,y:-2,sy:1,sx:1.05,a:.16,pn:[-.6,0],pf:[.8,.4],bo:.9,oj:{en:3}},{x:6,y:.6,sy:.88,sx:1.12,a:.12,pn:[-.4,0],pf:[.8,0],bo:.02,fi:1,oj:{ce:.5,en:3}},{x:3,y:0,sy:.94,sx:1.08,a:.02,pn:[-.2,0],pf:[.4,0],bo:.12,oj:{ce:.35},bi:1},{x:1,y:-.6,sy:1.04,sx:.98,pn:[0,0],pf:[0,0],bo:.1,bi:2}][f];
 else E=[{x:-2,y:-1,sy:.84,sx:1.14,a:-.24,pn:[.6,.5],pf:[1.2,1],bo:.8,cu:2.4,x_:1},{x:-1,y:0,sy:.96,sx:1.05,a:-.1,pn:[0,0],pf:[.6,.3],bo:.35,cu:1,x_:1}][f];
 traga(L,E)},{cy:20});
})();
