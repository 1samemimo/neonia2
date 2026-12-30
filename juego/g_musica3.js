/* NEONIA · MÚSICA 3 «NEÓN MEXA»: la ciudad ya suena a neón.
   · Instrumentos nuevos: bajo analógico con filtro, bajo ancho para pelear, supersierra, arpegio con eco, metales de sintetizador, 808, voz picada,
     bombo, tarola y palmas de estudio. Todo sigue siendo matemática propia: nada grabado.
   · El arreglo de cada zona se vuelve electrónico (bajo pulsado, arpegio, colchón que respira con el bombo) y lo mexicano se queda cantando la melodía.
   · Badbuncio, Mia y Saúl tienen tres piezas propias cada uno: una por fase. */
(function(){"use strict";
var X=typeof SFX!=="undefined"&&SFX._M3,H=typeof SFX!=="undefined"&&SFX._horno;if(!X||!H)return;
function LAB3(F){"use strict";var I=F.I,M=Math,P2=M.PI*2,hz=F.hz,nu=F.nu,ruido=F.ruido,suma=F.suma,fil=F.fil,env=F.env,cola=F.cola,norma=F.norma,sat=F.sat,osc=F.osc,modos=F.modos,vuelta=F.vuelta,ata=F.ata,R=F.R,exp=M.exp;
function RV(x,p,a,b,c,f){var l=vuelta(x,a,b,c,f);return R(norma(x,p),l)}
/* filtro que se cierra (o se abre) con su propia caída: el gesto de un sintetizador analógico */
function barre(x,fa,fb,tau,q){var S=F.SR(),n=x.length,o=new Float32Array(n),a=0,b=0,k=1/(q||1),g=0,a1=0,a2=0,a3=0,e=1,ke=exp(-16/(tau*S));for(var i=0;i<n;i++){if((i&15)===0){var f=M.min(S*.45,fb+(fa-fb)*e);e*=ke;g=M.tan(M.PI*f/S);a1=1/(1+g*(g+k));a2=g*a1;a3=g*a2}var v3=x[i]-b,v1=a1*a+a2*v3,v2=b+a2*a+a3*v3;a=2*v1-a;b=2*v2-b;o[i]=v2}return o}
function sierras(f,d,L,v){var x=nu(d);L.forEach(function(c,k){suma(x,osc(1,f,d,{det:c,ph:(k*.37)%1,v:v||0,vr:4.6+k*.21,vt:.5,vp:k}),1/M.sqrt(L.length))});return x}
I.neo=function(m){var f=hz(m),x=sierras(f,1.6,[-7,8]);suma(x,osc(2,f/2,1.6,{pw:.5}),.55);var y=barre(x,M.min(8200,f*30),M.max(210,f*3.2),.12,2.1);suma(y,osc(0,f,1.6),.35);y=ata(sat(y,1.25),.003);return RV(y,.85,.85,1.55,.2,f)};
I.reese=function(m){var f=hz(m),d=2.8,x=sierras(f,d,[-17,-5,6,16]);var y=fil(x,"lp",950,1.3),z=fil(x,"bp",1500,1.1),S=F.SR();for(var i=0;i<y.length;i++)y[i]+=z[i]*(.32+.26*M.sin(i/S*P2*1.43));suma(y,osc(0,f,d),.7);y=ata(sat(y,1.35),.006);return RV(y,.85,1.1,2.7,.45,f)};
I.super=function(m){var f=hz(m),x=sierras(f,3.1,[-22,-12,-5,0,6,13,21],.0012);x=fil(fil(x,"hp",M.max(150,f*.7),.7),"lp",M.min(6800,f*13),.7);return RV(ata(x,.02),.75,1.3,3,.6,f)};
I.colcha=function(m){var f=hz(m),x=sierras(f,3.4,[-14,-6,0,7,15],.0014);suma(x,osc(3,f/2,3.4),.4);x=barre(x,420,1500,.9,1);return RV(ata(x,.16),.75,1.6,3.3,.7,f)};
I.pluck=function(m){var f=hz(m),x=sierras(f,.75,[-6,7]);suma(x,osc(2,f,.75,{pw:.28}),.5);x=barre(x,M.min(9500,f*16),M.max(320,f*1.4),.055,1.7);return R(norma(env(x,.0015,.15),.75))};
I.bronce=function(m){var f=hz(m),x=sierras(f,2.6,[-9,0,9],.0028);x=barre(x,M.max(260,f*.9),M.min(5200,f*8),.07,1.1);x=ata(x,.022);return RV(x,.8,1.1,2.5,.45,f)};
I.ocho=function(m){var f=hz(m),x=osc(0,f*3.4,1.5,{f1:f,tau:.018});env(x,.002,.42,.16);x=sat(x,2.1);suma(x,env(fil(ruido(.02,m),"hp",1800,.7),.0004,.003),.2);return R(norma(cola(x),.9))};
I.vox=function(m){/* sílaba picada, sin palabras */var f=hz(m),d=.46,x=osc(1,f*.94,d,{f1:f,tau:.03,v:.006,vr:6,vt:.12});suma(x,osc(1,f*.94,d,{f1:f,tau:.03,det:9,ph:.4}),.7);var a=fil(x,"bp",820,5),b=fil(x,"bp",1260,6),c=fil(x,"bp",2900,6),o=nu(d);for(var i=0;i<o.length;i++)o[i]=a[i]*.9+b[i]*.8+c[i]*.45+x[i]*.06;suma(o,env(fil(ruido(.05,m),"hp",4200,.8),.002,.012),.16);return R(norma(env(o,.006,.13,.07),.75))};
I.cristal=function(m){/* cajita de cristal: el lado tierno */var f=hz(m),x=modos(f,1.8,[[1,1,.5],[2.004,.3,.3],[3.98,.16,.12],[6.2,.06,.05]]);suma(x,env(osc(3,f*2,.4),.001,.05),.12);return R(cola(norma(ata(x,.0012),.7)))};
/* ---------- batería de estudio ---------- */
I.kn=function(){var x=env(osc(0,310,.42,{f1:49,tau:.019}),.0005,.105,.045);suma(x,env(fil(ruido(.02,2),"bp",3600,.8),.0002,.0028),.5);return R(norma(sat(x,2.5),.96))};
I.sn=function(){var S=F.SR(),x=env(fil(ruido(.36,5),"hp",820,.7),.0005,.05),g=fil(ruido(.36,7),"bp",2300,.6),n=g.length,c=M.floor(.19*S);for(var i=0;i<n;i++)g[i]*=i<c?1:exp(-(i-c)/(.012*S));suma(x,g,.55);suma(x,env(osc(3,262,.2,{f1:186,tau:.016}),.0005,.05),.85);return R(norma(sat(x,1.6),.92))};
I.cn=function(){var x=nu(.5);[0,.009,.019,.031].forEach(function(t,k){suma(x,env(fil(ruido(k===3?.45:.02,8+k),"bp",1650,1),.0004,k===3?.085:.005),k===3?1:.8,t)});return R(norma(sat(x,1.3),.86))};
I.gl=function(){/* tropiezo digital */var S=F.SR(),x=nu(.34),p=0,n=x.length;F.sem(77);for(var i=0;i<n;i++){var b=M.floor(i/S/.028),h=[880,220,1760,440,3520,110,1320,660,2640,330,990,55][b%12];p+=h/S;x[i]=(M.floor(p*2)%2?1:-1)*((b*7)%3?.6:0)*(1-i/n)}return R(norma(fil(x,"lp",5200,.8),.6))};
I.cas=function(){/* casco sobre pista */var x=modos(520,.16,[[1,1,.02],[2.2,.6,.012],[4.1,.3,.006]]);suma(x,env(fil(ruido(.04,73),"bp",2400,1.2),.0004,.006),.7);suma(x,env(osc(0,150,.12,{f1:84,tau:.02}),.0006,.025),.7);return R(norma(x,.85))};
I.ron=function(){/* ronroneo */var S=F.SR(),d=1.8,x=fil(ruido(d,74),"lp",420,.9),n=x.length;for(var i=0;i<n;i++){var t=i/S;x[i]*=M.pow(M.max(0,M.sin(t*P2*24)),2)*M.min(1,t/.2)*M.min(1,(d-t)/.4)}return R(norma(x,.7))}}
H.mas.push(LAB3);
var PUN=X.PUN,SUE=X.SUE,BA=X.BA,NK=X.NK,S=X.S,T=X.T,nota=X.nota,toca=X.toca,bt=X.bt,junta=X.junta,tri=X.tri,azar=X.azar;
["pluck","ocho","vox","cristal"].forEach(function(k){PUN[k]=1});SUE.neo=.02;SUE.reese=.03;SUE.super=.06;SUE.colcha=.3;SUE.bronce=.08;
BA.kn=["kn","k",.98];BA.sn=["sn","s",.66];BA.cn=["cn","s",.52];BA.gl=["gl","f",.3];BA.cas=["cas","p2",.5];NK.k="kn";NK.K="kn";NK.s="sn";NK.c="cn";

/* ================= PIEZAS DE LOS AMIGOS ================= */
/* BADBUNCIO 1 · «Novela visual»: cajita de cristal y piano; cada tanto la cinta se traba */
S.badbuncio1={b:108,r:50,oc:0,n:16,ch:[[0,"M"],[-3,"m"],[5,"M"],[7,"M"]],A:T("16 - 14 12 14 - 19 -  16 - 12 9 12 - - .  17 - 16 14 12 - 17 -  19 - 17 14 11 - 14 ."),B:T("24 - 23 19 21 - 19 16  21 - 19 16 14 - 16 -  17 - 21 24 26 - 24 21  23 - 19 - 14 - . ."),
 C:T("21 - 24 - 29 - 28 24  23 - 19 - 28 - 26 23  26 - 21 - 17 - 21 26  23 - 26 - 31 - - ."),cC:[[5,"M"],[4,"m"],[2,"m"],[7,"M"]],K:[16,19,16,21,17,21,14,19],os:T("0 . 7 . 4 . 7 . 0 . 9 . 7 . 4 ."),
 dr:{k:"x......x..x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",m:"..x...x...x...x."},k2:"x.....x...x.....",ba:"r.....5.r...8.5.",bv:"bajo",v:"cristal",v2:"piano",vC:"flauta",ac:"arp",fo:"ABACBADABCXB",cl:["cristal","violin"],nx:{suave:1,ba:"bajo",du:.62,fn:"novela"}};
/* BADBUNCIO 2 · «Gran Premio»: corrido al galope con sintetizador */
S.badbuncio2={b:150,r:40,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[-2,"M"],[-5,"M"]],A:T("12 - 12 15 19 - 17 15  20 - 20 19 15 - 12 .  17 - 17 19 22 - 19 17  19 - 23 - 26 - - ."),B:T("24 . 24 27 31 - 27 24  32 - 31 27 24 - 27 -  29 . 29 31 34 - 31 29  31 - 35 - 31 - 26 ."),
 C:T("20 - 24 - 27 - 24 20  22 - 26 - 29 - 26 22  24 - 27 - 31 - 27 24  31 - - - 26 - - ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[-5,"M"]],K:[15,19,12,15,17,14,14,11],os:T("0 . 0 0 7 . 0 0 3 . 0 0 7 . 5 3"),
 dr:{k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x.",r:"x.xxx.xxx.xxx.xx"},k2:"x...x..xx...x.x.",ba:"r.rrr.rrr.rrr.88",bv:"neo",v:"trompeta",v2:"bronce",vC:"coro",ac:"stab",fo:"DABACBADABXCDXBX",cl:["trompeta","bronce"],nx:{ba:"neo",bj:"neo",du:.4,fn:"galope"}};
/* BADBUNCIO 3 · «Archivo dañado»: la canción tierna de la fase 1, en menor, rápida y rota */
S.badbuncio3={b:172,r:38,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[5,"m"],[-5,"M"]],A:T("15 - 14 12 14 - 19 -  15 - 12 8 12 - - .  17 - 15 14 12 - 17 -  19 - 17 14 11 - 14 ."),B:T("24 - 22 19 20 - 19 15  20 - 19 15 14 - 15 -  17 - 20 24 26 - 24 20  23 - 19 - 14 - . ."),
 C:T("20 - 24 - 27 - 32 -  22 - 26 - 29 - 34 -  25 - 29 - 32 - 29 25  23 - 26 - 31 - - ."),cC:[[-4,"M"],[-2,"M"],[1,"M"],[-5,"M"]],K:[15,19,15,20,17,20,14,19],os:T("0 . 0 1 0 . 7 . 0 . 0 1 0 . 6 7"),
 dr:{k:"x.x.......xx....",s:"....x..x.x..x..x",h:"x.x.x.x.x.x.x.x."},k2:"x.........xx..x.",ba:"r...r...r..5r.8.",bv:"reese",v:"cristal",v2:"cuadra",vC:"coro",ac:"stab",fo:"XABDXCBXADXCRXBX",cl:["super","coro"],nx:{ba:"reese",bj:"reese",du:.42,fn:"roto"}};
/* MIA 1 · «En vivo»: ritmo de cuarto con luces, campanitas y ronroneo */
S.mia1={b:98,r:43,oc:12,n:16,ch:[[0,"M"],[4,"m"],[-3,"m"],[7,"M"]],A:T("16 . 19 24 - 23 19 .  14 . 19 23 - 19 16 .  12 . 16 21 - 19 16 .  14 - 17 19 23 - - ."),B:T("28 - 26 24 26 - 24 19  23 - 19 16 19 - 23 -  24 - 21 16 21 - 24 28  26 - 23 - 19 - . ."),
 C:T("21 - 24 29 28 - 24 -  23 - 26 31 29 - 26 -  28 - 24 19 24 - 28 -  24 - 21 16 21 - - ."),cC:[[5,"M"],[7,"M"],[0,"M"],[-3,"m"]],K:[16,19,16,23,12,21,14,19],os:T("0 . 7 . 12 . 7 . 4 . 7 . 12 . 9 7"),
 dr:{k:"x..x......x.....",c:"....x.......x...",h:"x.xxx.x.x.xxx.x."},k2:"x......x..x.....",ba:"r..r....5.r...8.",bv:"bajo",v:"cristal",v2:"vox",vC:"flauta",ac:"arp",fo:"ABACBADBCXAB",cl:["cristal","vox"],nx:{suave:1,ba:"ocho",du:.45,fn:"ronroneo"}};
/* MIA 2 · «Artista en vivo»: acordes gigantes que laten y voces picadas */
S.mia2={b:152,r:48,oc:0,n:16,ch:[[5,"M"],[7,"M"],[-3,"m"],[0,"M"]],A:T("21 . 24 29 . 28 24 .  23 . 26 31 . 29 26 .  24 . 28 33 . 31 28 .  31 - 28 24 19 - - ."),B:T("33 - 31 29 - 28 29 -  35 - 31 29 - 26 31 -  33 - 31 28 - 24 28 -  31 - 28 - 36 - - ."),
 C:T("29 29 . 28 29 - 24 .  31 31 . 29 31 - 26 .  33 33 . 31 33 - 28 .  36 - 35 31 28 - - ."),cC:[[5,"M"],[7,"M"],[-3,"m"],[0,"M"]],K:[21,17,23,19,21,16,19,24],os:T("0 . 7 . 12 . 7 . 4 . 7 . 12 . 9 7"),
 dr:{k:"x.....x...x.....",c:"........x.......",h:"x.x.x.x.x.xxx.x."},k2:"x..x......x..x..",ba:"r.....r...r.....",bv:"ocho",v:"cuadra",v2:"super",vC:"vox",ac:"stab",fo:"DXABXCBXADXCBXCX",cl:["super","vox"],nx:{ba:"ocho",bj:"ocho",du:.3,fn:"latido"}};
/* MIA 3 · «Gata de neón»: la campanita de la fase 1 perseguida por un bajo ancho */
S.mia3={b:174,r:45,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],A:T("15 . 19 24 - 22 19 .  20 . 24 27 - 24 20 .  22 . 27 31 - 27 22 .  22 - 26 29 26 - - ."),B:T("31 - 27 24 27 - 31 34  32 - 27 24 27 - 32 -  34 - 31 27 31 - 34 -  34 - 29 26 22 - . ."),
 C:T("29 - 32 24 20 - 29 -  27 - 32 24 20 - 27 -  29 - 34 26 22 - 29 -  31 - 26 - 23 - - ."),cC:[[5,"m"],[-4,"M"],[-2,"M"],[-5,"M"]],K:[15,19,20,15,19,22,17,14],os:T("0 . 0 12 . 0 10 . 0 . 0 7 . 3 5 ."),
 dr:{k:"x.........x.....",s:"....x.......x...",h:"x.xxx.xxx.xxx.xx",d:"x...x...x...x..."},k2:"x.x.......x..x..",ba:"r.....r...r...8.",bv:"reese",v:"lead",v2:"vox",vC:"coro",ac:"arp",fo:"XABXDCBXADXCRXBX",cl:["super","lead"],nx:{ba:"reese",bj:"reese",du:.36,fn:"caza"}};
/* SAÚL 1 · «De Mérida»: trova de hamaca, bongó, clave y mucho calor */
S.saul1={b:92,r:50,oc:0,n:16,ch:[[0,"M"],[-3,"m"],[2,"m"],[7,"M"]],A:T("16 - 19 21 19 - 16 -  21 - 19 16 12 - - .  17 - 21 24 21 - 17 -  19 - 17 14 11 - - ."),B:T("24 - - 23 21 - 19 -  16 - 21 - 24 - - .  26 - - 24 21 - 17 -  19 - 23 - 26 - - ."),
 C:T("21 - 24 29 - 24 21 -  20 - 24 29 - 24 20 -  19 - 24 28 - 24 19 -  23 - 26 - 19 - - ."),cC:[[5,"M"],[5,"m"],[0,"M"],[7,"M"]],K:[16,19,21,16,17,21,14,19],os:T("0 . 7 . 4 . 7 . 0 . 7 . 9 . 7 ."),
 dr:{k:"x......x..x.....",s:"............x...",o:"a.z.a.g.a.z.a.gg",m:"x.x.x.x.x.x.x.x.",w:"a..a..a...a.a..."},k2:"x.....x...x.....",ba:"r.....5.r...5.8.",bv:"bajo",v:"guitarra",v2:"flauta",vC:"violin",ac:"rasgueo",fo:"ABACBADABCXB",cl:["trompeta","violin"],nx:{suave:1,ba:"bajo",du:.6,fn:"hamaca"}};
/* SAÚL 2 · «Rankeada»: tribal con bajo de arcade */
S.saul2={b:142,r:43,oc:12,n:12,ch:[[0,"m"],[0,"m"],[-2,"M"],[-5,"M"]],A:T("12 . 15 19 - 15  12 . 15 19 22 19  10 . 14 17 - 14  11 . 14 19 - ."),B:T("24 - 22 19 . 15  24 27 24 22 19 -  22 - 19 17 . 14  23 - 19 14 19 ."),
 C:T("20 - 24 27 - 24  22 - 26 29 - 26  24 - 27 31 - 27  26 - 23 19 - ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[-5,"M"]],K:[15,12,19,15,17,14,14,11],os:T("0 . 0 3 . 0 5 . 0 7 5 3"),
 dr:{k:"x..x..x..x..",c:"...x.....x..",h:"..x..x..x..x",w:"a.ga.aa.ga.a",o:"g.a..a.g.a..",t:"..........xx"},k2:"x..x..x..x.x",ba:"r.rr.r5.rr.8",bv:"neo",v:"flauta",v2:"cuadra",vC:"bronce",ac:"stab",fo:"DABXCBADXCBXDABX",cl:["bronce","flauta"],nx:{ba:"neo",bj:"neo",du:.36,fn:"tribal"}};
/* SAÚL 3 · «Guardián del cenote»: tambores, caracol y coro sobre un bajo que tiembla */
S.saul3={b:134,r:38,oc:12,n:16,ch:[[0,"m"],[1,"M"],[0,"m"],[-2,"M"]],A:T("12 - - 15 17 - 19 -  20 - 17 13 17 - - .  19 - 15 12 15 - 19 22  22 - 17 14 10 - - ."),B:T("24 - - 27 24 - 19 -  25 - 29 - 32 - 29 25  27 - 24 19 24 - 27 31  29 - 26 22 26 - - ."),
 C:T("20 - 24 27 32 - 27 24  22 - 26 29 34 - 29 26  24 - 27 31 36 - 31 27  25 - 29 32 29 - 25 ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[1,"M"]],K:[15,19,17,20,15,19,14,17],os:T("0 . . 0 . . 1 . 0 . . 0 . 5 3 1"),
 dr:{k:"x..x..x.x..x..x.",s:"....x.......x...",B:"x.......x..x....",w:"g.a.g.aag.a.ga.a",o:"......g.g.a.g.g."},k2:"x..x..x.x.x.x.x.",ba:"r..r..r.r..r..8.",bv:"reese",v:"caracol",v2:"bronce",vC:"coro",ac:"dron",fo:"DXABXCBRADXCBXCX",cl:["coro","bronce"],nx:{ba:"reese",bj:"reese",du:.42,fn:"cenote"}};

/* CINE DE MEDIANOCHE · «Función continua»: danzón de película en blanco y negro, trompeta con sordina y un bajo que acecha */
S.cine={b:104,r:45,oc:12,n:16,ch:[[0,"m"],[5,"m"],[7,"M"],[0,"m"]],A:T("12 - 15 14 12 - 7 -  17 - 15 14 12 - 8 -  11 - 14 17 - 14 11 -  12 - - 7 15 - 12 ."),B:T("19 - 24 23 19 - 15 -  20 - 24 20 17 - 15 -  19 - 17 14 11 - 14 17  15 - 12 - 7 - - ."),
 C:T("20 - 24 27 - 24 20 -  19 - 22 27 - 22 19 -  17 - 20 24 - 20 17 -  19 - 23 26 - 23 19 -"),cC:[[-4,"M"],[3,"M"],[5,"m"],[7,"M"]],K:[15,12,17,20,14,17,15,12],os:T("0 . 7 . 3 . 7 . 0 . 8 . 7 . 3 ."),
 dr:{k:"x.......x.....x.",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",w:"a..aa.a.a..aa.a.",m:"x.xxx.xxx.xxx.xx"},k2:"x.....x.x.....x.",ba:"r.....5.r...8.5.",bv:"bajo",v:"trompeta",v2:"piano",vC:"violin",ac:"arp",fo:"IABACBADABCXB",cl:["trompeta","piano"]};
/* LAS FALDAS DE DON GOYO · «Son de la lumbre»: huapango lento, violín y caracol sobre un suelo que respira */
S.volcan={b:120,r:40,oc:12,n:12,ch:[[0,"m"],[1,"M"],[-2,"M"],[0,"m"]],A:T("12 - 15 19 - 15  13 - 17 20 - 17  10 - 14 17 19 17  12 - - 19 - ."),B:T("24 - 22 19 - 15  25 - 24 20 - 17  22 - 19 17 14 17  19 - 15 12 - ."),
 C:T("20 - 24 27 - 24  22 - 26 29 - 26  24 27 31 - 27 24  25 - 29 32 - 29"),cC:[[-4,"M"],[-2,"M"],[0,"m"],[1,"M"]],K:[15,19,17,20,14,17,15,12],os:T("0 . 0 1 . 0 3 . 1 0 . 7"),
 dr:{k:"x.....x..x..",s:"...x.....x..",w:"a.ga.aa.ga.a",B:"x.....x.....",m:"x.xx.xx.xx.x"},k2:"x..x..x..x.x",ba:"r..r.5r..8..",bv:"guitarron",v:"violin",v2:"caracol",vC:"coro",ac:"rasgueo",fo:"IABACBDABXCB",cl:["violin","coro"]};

/* LA CENTRAL · «La Madrugada»: cumbia de carga y descarga, acordeón apurado y un tic-tac de madera que no perdona */
S.central={b:108,r:45,oc:12,n:16,ch:[[0,"m"],[5,"m"],[-5,"M"],[0,"m"]],A:T("12 . 12 15 . 12 19 .  17 . 17 20 . 17 24 .  23 . 23 19 . 14 11 .  12 15 19 15 12 - . ."),B:T("24 - 23 24 19 - 15 .  20 - 19 20 17 - 12 .  19 17 14 11 14 17 19 23  24 - 19 - 12 - . ."),
 C:T("27 . 27 26 24 . 22 .  26 . 26 24 22 . 19 .  24 . 24 22 20 . 17 .  19 23 26 23 19 - . ."),cC:[[3,"M"],[-2,"M"],[-4,"M"],[-5,"M"]],K:[15,19,20,17,14,11,15,12],os:T("0 . 0 3 . 0 7 . 0 . 0 3 . 8 7 ."),
 dr:{k:"x...x...x...x...",s:"......x.......x.",g:"L.xxL.xxL.xxL.xx",o:"..a...ag..a...ag",w:"g...a...g...a...",t:"..............xx"},k2:"x...x..xx...x.x.",ba:"r...5.r.r...5.8.",bv:"bajo",v:"acordeon",v2:"marimba",vC:"trompeta",ac:"upa",fo:"IABACBVADABXCADX",cl:["trompeta","acordeon"]};

/* ================= EL TOQUE NEÓN ================= */
/* por zona: ba bajo, bj bajo en pelea, bp dibujo del bajo, ar volumen del arpegio, pa colchón, du qué tanto se agacha todo con el bombo, gt acordes a contratiempo */
var Z={menu:{ba:"neo",ar:.55,pa:.5,du:.5,gt:.5,bp:"r.r.r.r.r.r.r.8."},barrio:{ba:"neo",ar:.7,pa:.45,du:.4,gt:.8,bp:"r.rr..r.r.rr.5r8"},tianguis:{ba:"neo",ar:.55,pa:.35,du:.42,gt:.9,bp:"r..r5.r.r..r5.8."},azoteas:{ba:"neo",ar:.9,pa:.55,du:.36,gt:0,bp:"rrrrrrrrrrrrrr88"},metro:{ba:"reese",ar:.7,pa:.35,du:.3,gt:0,bp:"..r...r...r...r."},nube:{ba:"ocho",ar:.9,pa:.65,du:.34,gt:.5},feria:{ba:"bajo",ar:.5,pa:.3,du:.5,gt:0},panteon:{ba:"neo",ar:.55,pa:.5,du:.46,gt:0,bp:"r..r.rr..r.8"},arena:{ba:"neo",ar:.55,pa:.35,du:.36,gt:.7,bp:"r.rrr.rrr.rrr.58"},fabrica:{ba:"neo",ar:.6,pa:.3,du:.32,gt:.6,bp:"rr.rr.rrrr.rr.8r"},canales:{ba:"neo",ar:.6,pa:.4,du:.46,gt:0,bp:"r..5..r..8.."},estadio:{ba:"neo",ar:.5,pa:.4,du:.38,gt:.9,bp:"r.r.r.r5r.r.r.r8"},piramide:{ba:"reese",ar:.6,pa:.55,du:.42,gt:0},lab:{ba:"neo",ar:1,pa:.45,du:.32,gt:.5,bp:"r.r.rr.r.r.rr.r8"},planta:{ba:"reese",ar:.8,pa:.4,du:.36,gt:.5},cine:{ba:"neo",ar:.6,pa:.5,du:.46,gt:0,bp:"r..r..5.r..r..8."},central:{ba:"bajo",ar:.5,pa:.3,du:.46,gt:.8,bp:"r..r5.r.r..r5.8."},volcan:{ba:"reese",ar:.45,pa:.55,du:.42,gt:0,bp:"r..r.5r..8.."},nucleo:{ba:"neo",ar:.9,pa:.5,du:.32,gt:.7,bp:"r.r8r.r8r.r8r.r8"},victoria:{ba:"neo",ar:.7,pa:.5,du:.45,gt:.6},apagador:{ba:"reese",ar:.7,pa:.4,du:.34,gt:0},feliz:{ba:"neo",ar:.5,pa:.35,du:.42,gt:.8},norte:{ba:"neo",ar:.4,pa:.3,du:.4,gt:.7}};
Object.keys(Z).forEach(function(k){if(S[k]){S[k].nx=Z[k];if(Z[k].bp){S[k].ba0=S[k].ba;S[k].bn=Z[k].bp}}});
function acordes(G,L,t,d,v,vz){L.forEach(function(m){nota(G,"a",vz||"super",m,t,d,v)})}
/* extras por pieza: se llaman en cada dieciseisavo */
var FN={
 novela:function(G,r,t,i,C){if(i%4===2)acordes(G,junta(C,60,73),t,r.b16*1.4,.12,"cristal");if(r.c%8===7&&i>=12){bt(G,"gl",t,.35+.12*(i-12),.8+.1*(i%3))}},
 galope:function(G,r,t,i,C){if("x.xxx.xxx.xxx.xx"[i]==="x")bt(G,"cas",t,i%4===0?1:.62,i%4===0?1:1.12+(i%3)*.05);if(r.Q.kit>2&&(i===3||i===6||i===11||i===14))acordes(G,junta(C,57,71),t,r.b16*1.1,.17)},
 roto:function(G,r,t,i,C){var a=azar(r.c*3.1+Math.floor(i/4));if(r.c%4===3&&i>=8&&a>.35)bt(G,"gl",t,.5,.6+a);if(a>.8&&i%2===0)bt(G,"s",t,.3,1.4);if(i%8===0)acordes(G,junta(C,57,70),t,r.b16*(azar(r.c+i)>.5?1.2:5),.18)},
 ronroneo:function(G,r,t,i,C){if(i===0&&r.c%4===0)toca(G,"l","ron",t,.32);if(i===4||i===12)acordes(G,junta(C,60,74),t,r.b16*2.6,.13);if(r.c%4===3&&(i===10||i===13))nota(G,"m2","vox",junta([C[i===10?1:2]],72,84)[0],t,.3,.34)},
 latido:function(G,r,t,i,C){if(r.Q.kit<2)return;var p="x..x..x.x..x..x.";if(p[i]==="x")acordes(G,junta(C.concat(C[0]+12),58,75),t,r.b16*(i%8===0?2.6:1.7),.21*(i%8===0?1.1:.85));if("..x...x.....x.x."[i]==="x"&&r.c%2)nota(G,"m2","vox",junta([C[(i+r.c)%3]],74,86)[0],t,.3,.4)},
 caza:function(G,r,t,i,C){if(i%8===0&&r.Q.kit>2)acordes(G,junta(C,57,71),t,r.b16*(i?2:5),.16);if(r.c%4===1&&i%4===2)nota(G,"m2","cristal",junta([C[i%3]],79,91)[0],t,.4,.3);if(i===0&&r.c%8===0)toca(G,"l","ron",t,.4,1.4)},
 hamaca:function(G,r,t,i,C){if(i===0&&r.c%2===0)junta(C,55,68).forEach(function(m){nota(G,"p","colcha",m,t,r.b16*30,.12)})},
 tribal:function(G,r,t,i,C){if(i%3===2)acordes(G,junta(C,58,71),t,r.b16*.9,.18);if(r.Q.kit>2&&r.c%2&&(i===1||i===4||i===7||i===10))bt(G,"wa",t,.8,1.25)},
 cenote:function(G,r,t,i,C){if(i===0&&r.c%4===0)nota(G,"m2","caracol",junta([C[0]],52,64)[0],t,r.b16*14,.3);var p=r.c%4===3?"3.2.3.223.2.3322":"3..23..23.2.3.2.";if(p[i]!==".")bt(G,p[i],t,.5+.2*(i%4===0));if(i%8===0&&r.Q.kit>2)acordes(G,junta(C,55,68),t,r.b16*6,.13,"bronce")}
};
SFX._neon=function(Q,r){var P=r.P,n=P.nx,G=r.G,e=r.e;G.nk=0;G.du=0;if(!n||e==="escena"&&!n||e==="derrota"||e==="caido"||e==="entrada"||e==="silencio")return;
 var baja=e==="menu"&&/prep|codice|opciones|win/.test(r.v||"")?.7:1,calma=Q.kit<2,pelea=e==="jefe"||e==="mini"||Q.kit>3;
 G.nk=n.suave?0:1;G.du=n.du;
 if(n.suave){/* primera fase de los amigos: bonita, sin gritos */Q.duro=0;Q.kit=Math.min(2,Q.kit);Q.bv=n.ba;if(n.ba==="ocho")Q.ba=Q.ba?2:0;Q.tb=1;Q.tr=0;Q.o2=0;Q.tre=0;Q.oct=0;Q.co=0;Q.os=0;Q.ar=1;Q.az="pluck";Q.arv=.42;Q.vol=.92;Q.mt=Math.min(.55,Q.mt);if(!/^(cristal|piano|vox|flauta|guitarra|violin)$/.test(Q.mv))Q.mv=P.v;Q.m2v=null;Q.kv="colcha";Q.ac=.7;if(n.fn==="novela"&&r.c%8===7){Q.roto=1}}
 else{if(Q.ba&&!/tuba|guitarron/.test(Q.bv||"")||Q.ba&&pelea)Q.bv=pelea?n.bj||(n.ba==="ocho"?"reese":n.ba):n.ba;if(Q.ba&&!pelea&&/tuba|guitarron/.test(Q.bv)&&!calma)Q.bv=n.ba;
  if(P.bn&&Q.ba===2&&!calma){P.ba=P.bn}else if(P.ba0)P.ba=P.ba0;
  if(Q.pa){Q.pa=Math.max(.3,Q.pa*.6);if(!Q.pv)Q.pv="colcha"}else if(!calma&&n.pa){Q.pa=n.pa*.7;Q.pv="colcha"}
  if(n.ar){if(Q.ar){Q.az=calma&&Q.az!=="cuadra"?"pluck":"pluck";Q.arv=Math.max(Q.arv||1,.8)*n.ar*baja}else if(!calma&&r.se!=="D"){Q.ar=pelea?2:1;Q.az="pluck";Q.arv=.72*n.ar}}
  if(n.fn==="roto")Q.roto=r.c%4===3?1:0;if(P.b>145&&e==="jefe")Q.tb=1+(Q.tb-1)*.25;if(n.fn){Q.tr=Math.min(Q.tr,r.nv>3?2:0)}}
 if(n.gt&&!calma&&!Q.fn&&!n.fn){var at=Q.at||P.ac;if(at==="upa"||at==="stab"||at==="arp"){if(at==="upa")Q.ac*=.55;var gv=.15*n.gt*baja,n12=P.n===12;Q.fn=function(G,r,t,i,C){if(n12?i%3===2:i%4===2)acordes(G,junta(C,57,71),t,r.b16*1.25,gv*(i%8===6?1.15:1))}}}
 if(pelea&&!n.suave)Q.vol*=r.nv>2?.78:.88;
 if(n.fn&&FN[n.fn]){var f=FN[n.fn];Q.fn=function(G,r,t,i,C){if(SFX._M3.D.resp||SFX._M3.D.trans)return;f(G,r,t,i,C)}}};
SFX.piezas3=["badbuncio1","badbuncio2","badbuncio3","mia1","mia2","mia3","saul1","saul2","saul3"];
})();
