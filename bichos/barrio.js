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
})();
