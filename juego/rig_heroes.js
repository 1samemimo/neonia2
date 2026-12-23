/* NEONIA 2 — RIG 2 · los 14 héroes (chibi pulido ~2.5 cabezas, cel-shading, física secundaria en todo apéndice) */
(function(){"use strict";
var R=RIG,sph=R.sph,cyl=R.cyl,flat=R.flat,TAU=Math.PI*2,chain=R.chain,ball=R.ball,limb=R.limb,K="#1b1230";
var HB={hipY:73,thigh:12,shin:11.5,torso:16,upper:9.6,fore:9,shW:18,hipW:3.8,headR:17,foot:3,limbR:4,armR:3.4};
function hero(id,o){o.k=o.k||.56;o.B=o.B||{};for(var q in HB)if(o.B[q]==null)o.B[q]=HB[q];R.SPEC[id]=o}
/* ---- piezas comunes ---- */
function hairTop(c,mat,o){o=o||{};var H=c.K.head,s=c.s;ball(s,H.x+(o.dx||0),H.y-(o.up||4),H.x?(o.rx||16):16,o.ry||12,mat,.3,{clip:function(x,y){return y<H.y+(o.cut==null?-1:o.cut)||x<H.x-(o.side||7)}})}
function bangs(c,mat,n,o){o=o||{};var H=c.K.head;for(var i=0;i<n;i++)chain(c,H.x+(o.x0==null?1:o.x0)+i*(o.dx||3.4),H.y-(o.y0||9),(o.a||-.05)+i*.07,2,o.len||3.4,o.r0||2.7,o.r1||1.6,mat,{amp:.05,sw:.25,flut:.35,ph:i,b:.3})}
function backHair(c,mat,rx,ry,dy){var H=c.K.head;ball(c.s,H.x-2.6,H.y+(dy||1),rx||15.6,ry||14.6,mat,.1)}
function eyesO(iris,irisL,o){o=o||{};o.iris=iris;o.irisL=irisL;o.ex1=o.ex1==null?5.6:o.ex1;o.ex2=o.ex2==null?-3:o.ex2;o.ey=o.ey==null?1.5:o.ey;o.mx=o.mx==null?4.6:o.mx;o.my=o.my==null?8.6:o.my;return o}
/* ===== NOVA · corredora estrella: pixie plateado, broche de estrella, chamarra marino, bufanda-cometa ===== */
hero("nova",{rim:"#2cf5ff",pal:{skin:"#ffd9c2",hair:"#e8ecff",star:"#ffd23c",jk:"#2c3e94",top:"#f4f0ff",short:"#1b1e3a",shoe:"#ffd23c",scarf:"#ffb02e",scarf2:"#ff6a3a"},
 M:{skin:"skin",top:"jk",sleeve:"jk",cuff:"star",bottom:"short",thigh:"short",shin:"skin",shoe:"shoe",sole:"top"},
 back:function(c){var N=c.K.neck;chain(c,N.x-2,N.y+2,-1.35,7,4.2,2.8,1.4,function(i,k){return k>.6?"scarf2":"scarf"},{amp:.14,sw:.6,flut:.8,bend:.04,b:.3});backHair(c,"hair",15.4,14)},
 body:function(c){var s=c.s,ch=c.K.chest;s.cap(ch.x-1,ch.y+2,ch.x-1,ch.y+13,1.6,"top",flat(3));s.cap(c.K.neck.x-4,c.K.neck.y+2.5,c.K.neck.x+4,c.K.neck.y+2.5,2.4,"scarf",flat(2))},
 head:function(c){var s=c.s,H=c.K.head;hairTop(c,"hair",{ry:11,cut:-2});bangs(c,"hair",4,{x0:-1,dx:3.8});chain(c,H.x-9,H.y-3,-.15,2,3.6,3,1.8,"hair",{amp:.06,sw:.35,flut:.4,b:.25});
  var sx=H.x+8,sy=H.y-11;s.poly([sx,sy-4,sx+1.3,sy-1.3,sx+4,sy-1,sx+1.8,sy+1,sx+2.5,sy+4,sx,sy+2.2,sx-2.5,sy+4,sx-1.8,sy+1,sx-4,sy-1,sx-1.3,sy-1.3],"star",flat(3))},
 faceO:eyesO("#3a6ad8","#8ab8ff")});
/* ===== VOLT · mecánico eléctrico: goggles de soldar, mechón eléctrico, overol naranja, llave gigante a la espalda ===== */
hero("volt",{rim:"#ffd23c",pal:{skin:"#c98757",hair:"#1b1a24",streak:"#2cf5ff",over:"#ff8a1f",shirt:"#2a2440",gog:"#5a4a3a",lens:"#2cf5ff",boot:"#5a3a2a",wr:"#9aa6c4",belt:"#3a2a1a"},
 M:{skin:"skin",top:"shirt",sleeve:"shirt",fore:"skin",bottom:"over",thigh:"over",shin:"over",boot:"boot",shoe:"boot",sole:"wr"},
 back:function(c){var s=c.s,ch=c.K.chest;s.cap(ch.x-10,ch.y-6,ch.x+2,ch.y+16,1.8,"wr",flat(2));ball(s,ch.x-10,ch.y-7,3.6,3,"wr",.3);s.rect(ch.x-12,ch.y-9.5,4,2.4,"wr",flat(1));backHair(c,"hair",15,14)},
 body:function(c){var s=c.s,ch=c.K.chest,hp=c.K.hip;s.rect(ch.x-5,ch.y+3,11,10,"over",flat(2));s.cap(ch.x-4,ch.y+3,ch.x-6,ch.y-1,1.1,"over",flat(2));s.cap(ch.x+5,ch.y+3,ch.x+6,ch.y-1,1.1,"over",flat(2));s.cap(hp.x-7,hp.y-3,hp.x+7,hp.y-3,1.3,"belt",flat(1));s.rect(hp.x+3,hp.y-4,3,4,"belt",flat(2))},
 head:function(c){var s=c.s,H=c.K.head,p=c.p;hairTop(c,"hair",{ry:10,cut:-3});
  [[-8,-10,Math.PI+.6],[-3,-13,Math.PI+.2],[3,-13.5,Math.PI-.1],[8,-11,Math.PI-.45],[11,-6,Math.PI-.9]].forEach(function(q,i){chain(c,H.x+q[0],H.y+q[1],q[2],2,3.4,2.8,1,i===2?"streak":"hair",{amp:.08,sw:.3,flut:.5,ph:i,b:.3})});
  s.cap(H.x-12,H.y-6.5,H.x+12,H.y-7.5,1.6,"gog",flat(1));ball(s,H.x+2,H.y-8,3.4,3,"gog",.3);ball(s,H.x+8.5,H.y-8.5,3.2,2.8,"gog",.3);ball(s,H.x+2,H.y-8,2.2,1.9,"lens",.6);ball(s,H.x+8.5,H.y-8.5,2,1.8,"lens",.6)},
 faceO:eyesO("#a8642c","#f0b070",{ey:2})});
/* ===== KUMO · guardián de la niebla: sombrero cónico, poncho de niebla, cubrebocas, pelo blanco ===== */
hero("kumo",{rim:"#bfe8ff",pal:{skin:"#f0d0c0",hat:"#c8b07a",hatB:"#8a6a3a",pon:"#5a6a8a",ponL:"#8aa0c8",mask:"#5a6a8a",hair:"#eef4ff",pants:"#2a2440",shoe:"#3a3450",mist:"#bfe8ff"},
 M:{skin:"skin",top:"pon",sleeve:"pon",bottom:"pants",thigh:"pants",shin:"pants",shoe:"shoe",sole:"ponL"},
 back:function(c){var ch=c.K.chest;for(var i=0;i<3;i++)chain(c,ch.x-6+i*2,ch.y-1,-.5-i*.15,4,4,4.6,3.2,i===1?"ponL":"pon",{amp:.1,sw:.55,flut:.6,ph:i*1.3,b:.2});backHair(c,"hair",15,15,2)},
 body:function(c){var s=c.s,ch=c.K.chest;s.poly([ch.x-11,ch.y,ch.x+11,ch.y,ch.x+13,ch.y+12,ch.x-12,ch.y+12],"pon",sph(ch.x-3,ch.y+2,14,12,.25));for(var i=0;i<5;i++)s.rect(ch.x-10+i*5,ch.y+11,2,2,"mist",flat(3))},
 head:function(c){var s=c.s,H=c.K.head;chain(c,H.x-8,H.y,-.2,3,3.6,3,1.8,"hair",{amp:.08,sw:.4,flut:.5,b:.3});bangs(c,"hair",3,{x0:1,dx:4,y0:6});
  s.poly([H.x-22,H.y-6,H.x+22,H.y-7,H.x+2,H.y-22],"hat",sph(H.x-3,H.y-14,20,10,.3));s.cap(H.x-21,H.y-6.4,H.x+21,H.y-7.2,1.3,"hatB",flat(1));
  s.ell(H.x+5,H.y+9,8,4.6,"mask",sph(H.x+3,H.y+7,8,4.6,.35),{clip:function(x,y){return y>H.y+5.5}})},
 faceO:eyesO("#3a8aa8","#9ae8ff",{mouth:"none",blushC:"#e0a8c0"})});
/* ===== PIXA · hacker de visor: chongos dobles, visor verde, gabardina negra, dron que orbita ===== */
hero("pixa",{rim:"#3dff7a",pal:{skin:"#ffe0d0",hair:"#4a1a6a",coat:"#1e2a2a",trim:"#3dff7a",visor:"#3dff7a",boot:"#1b1230",dr:"#9aa6c4",drL:"#ff4fd8",shirt:"#2a2440"},
 M:{skin:"skin",top:"coat",sleeve:"coat",cuff:"trim",bottom:"shirt",thigh:"shirt",shin:"boot",shoe:"boot",sole:"trim"},
 back:function(c){var hp=c.K.hip;chain(c,hp.x-6,hp.y-6,-.4,4,4.2,4,3,"coat",{amp:.08,sw:.55,flut:.6,b:.2});chain(c,hp.x-2,hp.y-5,-.2,4,4.2,3.6,2.6,"coat",{amp:.08,sw:.55,flut:.6,ph:1,b:.2});backHair(c,"hair",15.2,14)},
 body:function(c){var s=c.s,ch=c.K.chest;s.cap(ch.x+4,ch.y,ch.x+4,ch.y+15,1,"trim",flat(3))},
 head:function(c){var s=c.s,H=c.K.head,p=c.p,b=Math.sin(p.t*TAU-1)*.6;hairTop(c,"hair",{ry:11});bangs(c,"hair",4,{x0:-1,dx:3.6});ball(s,H.x-10,H.y-11+b,5.6,5.2,"hair",.3);ball(s,H.x+5,H.y-15+b,5.4,5,"hair",.3);
  chain(c,H.x-12,H.y-9,-.3,3,3.2,2,1.2,"hair",{amp:.12,sw:.45,flut:.6,b:.3});
  s.cap(H.x-6,H.y+.5,H.x+14,H.y-.2,2.4,"visor",flat(3));s.cap(H.x-7,H.y+.4,H.x-10,H.y-2,1,"boot",flat(1))},
 front:function(c){var s=c.s,H=c.K.head,p=c.p,a=p.t*TAU,dx=H.x+18+Math.cos(a)*3,dy=H.y-16+Math.sin(a*2)*2;ball(s,dx,dy,3.6,2.6,"dr",.35);var pr=Math.floor(p.f)%2?5:3;s.cap(dx-pr,dy-3.4,dx+pr,dy-3.4,.6,"dr",flat(3));ball(s,dx+1.4,dy+.4,1.2,1.2,"drL",.6)},
 faceO:eyesO("#3dff7a","#c8ffd8",{noBrow:true,ex:"v"}),
 face:function(c){var d=c.d,H=c.K.head,p=c.p;var y=d.Y(H.y+.2),x0=d.X(H.x-4),x1=d.X(H.x+13);for(var x=x0;x<x1;x+=2)if((x+p.f)%6<2)d.r(x,y,1,1,"#ffffff");var mx=d.X(H.x+4.6),my=d.Y(H.y+8.4);d.r(mx,my,2,1,"#5a1e2a");d.r(d.X(H.x+5),d.Y(H.y+5),2,1,"#f08a9a")}});
/* ===== BRINCO · acróbata: trenza larga que rebota, paliacate con colas, tank naranja, jogger ===== */
hero("brinco",{rim:"#ff8a1f",pal:{skin:"#e3a979",hair:"#2a1a14",band:"#ff3d4d",tank:"#ff8a1f",jog:"#2a2440",shoe:"#f4f0ff",str:"#ffd23c"},
 M:{skin:"skin",top:"tank",sleeve:"skin",bottom:"jog",thigh:"jog",shin:"jog",shoe:"shoe",sole:"band",cuff:"band"},
 back:function(c){var H=c.K.head;chain(c,H.x-9,H.y-6,-1.1,7,3.6,3,1.4,function(i,k){return i===6?"band":"hair"},{amp:.15,sw:.65,flut:.9,bend:.05,b:.3});backHair(c,"hair",15,13.6)},
 body:function(c){var s=c.s,hp=c.K.hip;s.cap(hp.x-2,hp.y+2,hp.x-2,hp.y+20,.7,"str",flat(3))},
 head:function(c){var s=c.s,H=c.K.head;hairTop(c,"hair",{ry:11});bangs(c,"hair",3,{x0:2,dx:4});s.cap(H.x-13,H.y-6,H.x+13,H.y-8,2,"band",flat(2));
  chain(c,H.x-13,H.y-6,-1.4,3,3,1.6,1,"band",{amp:.2,sw:.7,flut:1,b:.3});chain(c,H.x-13,H.y-5,-1.1,3,3,1.6,1,"band",{amp:.2,sw:.7,flut:1,ph:1,b:.3})},
 faceO:eyesO("#7a4a2c","#c89060",{mouth:"g"})});
/* ===== ZAFIRA · coleccionista: sombrero de copa con banda de monedas, melena ondulada, levita morada con faldones ===== */
hero("zafira",{rim:"#ffd23c",pal:{skin:"#8d5a3a",hair:"#1a2a4a",hat:"#2a1a3a",band:"#ffd23c",coat:"#6a2a8a",gold:"#ffd23c",shirt:"#f4f0ff",pants:"#2a2440",shoe:"#1b1230"},
 M:{skin:"skin",top:"coat",sleeve:"coat",cuff:"gold",bottom:"pants",thigh:"pants",shin:"pants",shoe:"shoe",sole:"gold"},
 back:function(c){var H=c.K.head,hp=c.K.hip;for(var i=0;i<3;i++)chain(c,H.x-10+i*2,H.y-2+i,-.25-i*.1,4,4,4,2.2,"hair",{amp:.12,sw:.5,flut:.5,ph:i,b:.2});chain(c,hp.x-6,hp.y-5,-.45,3,4.6,3.6,2.6,"coat",{amp:.1,sw:.6,flut:.7,b:.2});chain(c,hp.x-3,hp.y-4,-.3,3,4.6,3.2,2.4,"coat",{amp:.1,sw:.6,flut:.7,ph:1,b:.2})},
 body:function(c){var s=c.s,ch=c.K.chest;s.poly([ch.x-1,ch.y-1,ch.x+6,ch.y-1,ch.x+2,ch.y+12],"shirt",flat(3));for(var i=0;i<3;i++)ball(s,ch.x+3,ch.y+3+i*3.4,.9,.9,"gold",.5)},
 head:function(c){var s=c.s,H=c.K.head;hairTop(c,"hair",{ry:11,side:9});bangs(c,"hair",3,{x0:3,dx:3.6,a:.15});
  s.rect(H.x-8,H.y-27,17,13,"hat",cyl(H.x,9,H.y-27,H.y-14,.2));s.cap(H.x-14,H.y-13,H.x+15,H.y-14,1.6,"hat",flat(1));s.rect(H.x-8,H.y-18,17,2.6,"band",flat(3));for(var i=0;i<4;i++)ball(s,H.x-6+i*4.4,H.y-16.7,1.1,1.1,"gold",.6)},
 faceO:eyesO("#c89a2a","#ffe27a"),
 detail:function(c){var d=c.d,H=c.K.head;d.r(d.X(H.x-6),d.Y(H.y+5),2,3,"#ffd23c")}});
/* ===== TURBO · piloto: gorro de aviador con orejeras, goggles, chamarra bomber con cuello de borrego, bufanda roja larga ===== */
hero("turbo",{rim:"#ff8a1f",pal:{skin:"#ffe0c8",hair:"#a8442a",cap:"#6a4a2a",gog:"#ffd23c",lens:"#ff8a1f",jk:"#7a4a2a",fur:"#f4e8d0",scarf:"#ff3d4d",pants:"#3a3450",boot:"#2a1a14"},
 M:{skin:"skin",top:"jk",sleeve:"jk",cuff:"fur",bottom:"pants",thigh:"pants",shin:"pants",boot:"boot",shoe:"boot",sole:"fur"},
 back:function(c){var N=c.K.neck;chain(c,N.x-3,N.y+2,-1.45,7,4.3,2.6,1.6,"scarf",{amp:.12,sw:.65,flut:1,bend:.03,b:.3});backHair(c,"hair",15,14)},
 body:function(c){var s=c.s,N=c.K.neck;ball(s,N.x,N.y+3.5,9,3.6,"fur",.4);s.cap(N.x-2,N.y+4,N.x+5,N.y+5,2,"scarf",flat(2))},
 head:function(c){var s=c.s,H=c.K.head;ball(s,H.x,H.y-3,16,13,"cap",.3,{clip:function(x,y){return y<H.y-2}});bangs(c,"hair",3,{x0:4,dx:3.6,y0:5});
  chain(c,H.x-9,H.y-2,-.05,2,4,3.2,2.6,"cap",{amp:.1,sw:.4,flut:.7,b:.3});ball(s,H.x+3,H.y-9,4,3.2,"gog",.3);ball(s,H.x+10,H.y-8,3.6,3,"gog",.3);ball(s,H.x+3,H.y-9,2.6,2,"lens",.6);ball(s,H.x+10,H.y-8,2.3,1.9,"lens",.6)},
 faceO:eyesO("#3a8a5a","#8ae0a8",{mouth:"g"})});
/* ===== GLITCHY · criatura glitch: capucha gigante con antenas, piel menta, cubos de píxel que flotan ===== */
hero("glitchy",{rim:"#ff4fd8",pal:{skin:"#b8ffd8",hood:"#2a1a4a",hoodL:"#ff4fd8",ant:"#3dff7a",pants:"#1b1230",shoe:"#ff4fd8",cube:"#2cf5ff"},
 M:{skin:"skin",top:"hood",sleeve:"hood",cuff:"hoodL",bottom:"pants",thigh:"pants",shin:"pants",shoe:"shoe",sole:"ant"},
 back:function(c){var H=c.K.head;ball(c.s,H.x-2,H.y,18,17,"hood",.15)},
 head:function(c){var s=c.s,H=c.K.head,p=c.p;ball(s,H.x+1,H.y-5,18.5,13,"hood",.3,{clip:function(x,y){return y<H.y-4||x<H.x-8}});s.cap(H.x-6,H.y-4,H.x+15,H.y-5,1.2,"hoodL",flat(3));
  [[-5,-16,Math.PI+.4],[5,-17,Math.PI-.3]].forEach(function(q,i){var t=chain(c,H.x+q[0],H.y+q[1],q[2],3,3,1.1,.8,"ant",{amp:.14,sw:.5,flut:.8,ph:i*2,b:.4});ball(s,t.x,t.y,2,2,i?"cube":"hoodL",.6)})},
 front:function(c){var s=c.s,H=c.K.head,p=c.p;for(var i=0;i<3;i++){var a=p.t*TAU+i*2.1;s.rect(H.x+15+Math.cos(a)*6-1.4,H.y-4+Math.sin(a)*9-1.4,2.8,2.8,i%2?"cube":"hoodL",flat(3))}},
 faceO:eyesO("#ff4fd8","#ffb8f0",{mouth:"c",iris:"#ff4fd8"}),
 detail:function(c){if(c.p.f%8!==3)return;var g=c.d.g,cv=g.canvas,y=Math.round(cv.height*.45);g.drawImage(cv,0,y,cv.width,3,2,y,cv.width,3)}});
/* ===== BOMBO · DJ del barrio: gorro de pescador, jersey con número, cadena dorada, bocina al hombro que late ===== */
hero("bombo",{rim:"#ffd23c",pal:{skin:"#7a4a2e",hat:"#ffd23c",jer:"#ffd23c",jerN:"#1b1230",shorts:"#2a2440",shoe:"#f4f0ff",box:"#2a2440",spk:"#9aa6c4",chain:"#ffd23c",led:"#ff4fd8"},
 M:{skin:"skin",top:"jer",sleeve:"jer",fore:"skin",bottom:"shorts",thigh:"shorts",shin:"skin",shoe:"shoe",sole:"led"},
 B:{shW:20,limbR:4.4},
 back:function(c){backHair(c,"box",14.6,13.6)},
 head:function(c){var s=c.s,H=c.K.head;ball(s,H.x+1,H.y-7,15,8,"hat",.3,{clip:function(x,y){return y<H.y-4}});s.ell(H.x+1,H.y-4.5,19,3,"hat",sph(H.x-2,H.y-5,19,3,.25))},
 front:function(c){var s=c.s,A=c.K.AN,p=c.p,bx=A.h.x+2,by=A.h.y-12,pu=p.f%2?.8:0;s.rect(bx-8,by-6,17,11,"box",flat(1));ball(s,bx-3.5,by,3.4+pu,3.4+pu,"spk",.4);ball(s,bx+4.5,by,3.4+pu,3.4+pu,"spk",.4);s.cap(bx-6,by-7.5,bx+7,by-7.5,1,"spk",flat(3))},
 faceO:eyesO("#5a3418","#a8703c",{mouth:"g"}),
 detail:function(c){var d=c.d,ch=c.K.chest;d.r(d.X(ch.x+1),d.Y(ch.y+5),3,5,"#1b1230");for(var i=0;i<5;i++)d.r(d.X(ch.x-4+i*2),d.Y(ch.y+1+Math.abs(i-2)*.6),1,1,"#ffd23c")}});
/* ===== GRAFI · grafitera: gorra al revés, trenza rosa lateral, overol blanco salpicado, aerosol ===== */
hero("grafi",{rim:"#3dff7a",pal:{skin:"#f3c29b",hair:"#ff6fb0",cap:"#2cf5ff",over:"#eeeaf6",shirt:"#2a2440",shoe:"#ff8a1f",can:"#3dff7a",p1:"#ff4fd8",p2:"#ffd23c",p3:"#2cf5ff"},
 M:{skin:"skin",top:"shirt",sleeve:"shirt",fore:"skin",bottom:"over",thigh:"over",shin:"over",shoe:"shoe",sole:"can"},
 back:function(c){backHair(c,"hair",15,14)},
 body:function(c){var s=c.s,ch=c.K.chest;s.rect(ch.x-5,ch.y+3,11,10,"over",flat(2))},
 head:function(c){var s=c.s,H=c.K.head;hairTop(c,"hair",{ry:10,cut:-3});ball(s,H.x-2,H.y-8,14.5,7.5,"cap",.3,{clip:function(x,y){return y<H.y-5}});s.cap(H.x-14,H.y-6,H.x-21,H.y-5,1.4,"cap",flat(1));
  chain(c,H.x+8,H.y-2,.15,6,3.2,2.6,1.4,function(i,k){return i===5?"can":"hair"},{amp:.12,sw:.55,flut:.8,b:.3});bangs(c,"hair",2,{x0:3,dx:4,y0:7})},
 front:function(c){var s=c.s,A=c.K.AN,p=c.p;s.rect(A.h.x-1.6,A.h.y-7,3.4,7,"can",cyl(A.h.x,1.7,A.h.y-7,A.h.y,.3));s.rect(A.h.x-.6,A.h.y-8.6,1.4,1.8,"over",flat(3))},
 faceO:eyesO("#2a8a6a","#7ae0c0"),
 detail:function(c){var d=c.d,K=c.K,hp=K.hip,p=c.p;[[-3,-2,"#ff4fd8"],[3,1,"#ffd23c"],[0,-7,"#2cf5ff"],[-5,4,"#3dff7a"]].forEach(function(q){d.r(d.X(hp.x+q[0]),d.Y(hp.y+q[1]),2,1,q[2]);d.r(d.X(hp.x+q[0]),d.Y(hp.y+q[1])+1,1,1,q[2])});
  if(p.an==="atk"&&p.f>=2&&p.f<=4){var A=K.AN;for(var i=0;i<6;i++)d.r(d.X(A.h.x+3+i*2),d.Y(A.h.y-8)+((i*7+p.f)%5)-2,2,2,["#ff4fd8","#ffd23c","#2cf5ff"][i%3])}}});
/* ===== DOÑA LUPE · abuelita patinadora: chongo con cempasúchil, lentes, rebozo con flecos, vestido turquesa, patines ===== */
hero("lupe",{rim:"#ff6fb0",pal:{skin:"#e8b89a",hair:"#d0ccde",flower:"#ff9a1f",reb:"#8a3aa8",rebL:"#ff6fb0",dress:"#20c9a6",apron:"#f4f0ff",skate:"#ff3d4d",wheel:"#ffd23c"},
 M:{skin:"skin",top:"dress",sleeve:"dress",bottom:"dress",thigh:"dress",shin:"skin",shoe:"skate",sole:"wheel"},
 mod:function(p){if(p.an==="run"){p.legN*=.45;p.legF*=.45;p.kneeN=.3;p.kneeF=.3;p.lean=8;p.armF=-1.1;p.armN=.9}},
 back:function(c){var ch=c.K.chest;for(var i=0;i<3;i++)chain(c,ch.x-9+i*3,ch.y,-.35-i*.12,3,4.4,4.4,3.4,i%2?"rebL":"reb",{amp:.1,sw:.6,flut:.7,ph:i,b:.2});var H=c.K.head;ball(c.s,H.x-4,H.y-2,15,14,"hair",.15)},
 body:function(c){var s=c.s,ch=c.K.chest,hp=c.K.hip;s.poly([hp.x-7,hp.y-6,hp.x+8,hp.y-6,hp.x+11,hp.y+5,hp.x-9,hp.y+5],"dress",sph(hp.x,hp.y-2,12,8,.25));s.rect(hp.x-1,hp.y-8,9,11,"apron",flat(3));s.cap(ch.x-10,ch.y+1,ch.x+9,ch.y+3,2.6,"reb",flat(2))},
 head:function(c){var s=c.s,H=c.K.head;hairTop(c,"hair",{ry:10,cut:-4});ball(s,H.x-6,H.y-14,6,5.4,"hair",.35);ball(s,H.x-2,H.y-17,3,3,"flower",.5);ball(s,H.x-9,H.y-17,2.4,2.4,"flower",.5)},
 legs:function(c){[c.K.LF,c.K.LN].forEach(function(L){c.s.cap(L.a.x-1,L.a.y+4.6,L.a.x+6,L.a.y+4.6,.8,"skate",flat(1))})},
 faceO:eyesO("#5a3a2a","#a87a5a",{mouth:"g"}),
 detail:function(c){var d=c.d,H=c.K.head,K2=c.K,ex1=d.X(H.x+5.6),ex2=d.X(H.x-3),ey=d.Y(H.y+1.5);var gl="#7a6a9a";d.r(ex1-1,ey-1,6,1,gl);d.r(ex1-1,ey+5,6,1,gl);d.r(ex2-1,ey-1,5,1,gl);d.r(ex2-1,ey+5,5,1,gl);d.r(ex2+4,ey,ex1-ex2-4,1,gl);
  [K2.LF,K2.LN].forEach(function(L){d.r(d.X(L.a.x),d.Y(L.a.y+5.4),2,2,"#ffd23c");d.r(d.X(L.a.x+4.6),d.Y(L.a.y+5.4),2,2,"#ffd23c")})}});
/* ===== cuadrúpedos: Xolo, Pomeo, Papitas ===== */
function pet(c,o){var s=c.s,p=c.p,t=p.t,ph=p.ph,run=p.an==="run",bob=run?-Math.abs(Math.sin(ph))*2.6:Math.sin(ph)*.7,bx=46,by=(o.by||82)+bob,hx=o.hx||64,hy=(o.hy||66)+bob*.7+(p.an==="spc"?-4:0);c.pp={bx:bx,by:by,hx:hx,hy:hy};
 if(o.pre)o.pre(c,bx,by,hx,hy);
 chain(c,bx-(o.bw||14),by-2,o.ta||-2,o.tn||6,o.tl||4,o.tr0||3,o.tr1||1.8,o.tmat||o.fur,{amp:.18,sw:.55,flut:.6,bend:o.tb==null?.14:o.tb,b:.25});
 [[bx-9,1,1],[bx+8,-1,1],[bx-5,-1,0],[bx+11,1,0]].forEach(function(q){var sw=run?Math.sin(ph+(q[1]>0?0:Math.PI))*.65:0,x0=q[0],y0=by+4,len=o.leg||9,x1=x0+Math.sin(sw)*len,y1=Math.min(99,y0+Math.cos(sw)*len);limb(s,{x:x0,y:y0},{x:x1,y:y1},3.4,q[2]?(o.legB||o.fur):(o.legF||o.fur),q[2]?.05:.25);ball(s,x1+1.2,y1,3.6,2.2,q[2]?(o.pawB||o.legB||o.fur):(o.paw||o.legF||o.fur),.3)});
 ball(s,bx,by,o.bw||14,o.bh||10.5,o.fur,.3);if(o.belly)ball(s,bx+5,by+4,8,5,o.belly,.5);if(o.body)o.body(c,bx,by,hx,hy);
 ball(s,hx,hy,o.hw||12,o.hh||10.5,o.fur,.35);if(o.muz)ball(s,hx+5,hy+4,6,4,o.muz,.55);
 var tw=p.f===2||p.f===6?.3:0;(o.ears||[[-6,-8,Math.PI+.4],[6,-9,Math.PI-.35]]).forEach(function(e,i){chain(c,hx+e[0],hy+e[1],e[2]+(i?tw:-tw*.4),2,o.el||4,o.ew||3.8,.9,o.earC||o.fur,{amp:.06,sw:.3,flut:.3,ph:i*2,b:.3});if(o.earIn)chain(c,hx+e[0]+(i?-.5:.5),hy+e[1]-.4,e[2]+(i?tw:-tw*.4),2,(o.el||4)*.7,1.6,.5,o.earIn,{amp:.06,sw:.3,flut:.3,ph:i*2,b:.5})});
 if(o.head)o.head(c,bx,by,hx,hy)}
function petFace(c,o){var d=c.d,p=c.p,P=c.pp,hx=P.hx,hy=P.hy,bl=p.f===5;[[hx-4.5,hy-1],[hx+4.5,hy-1.4]].forEach(function(e,i){var x=d.X(e[0])-1,y=d.Y(e[1])-2;if(bl||p.ex==="h"){d.r(x,y+2,3,1,K);return}d.r(x,y,3,4,K);d.r(x,y+1,3,2,o.iris);d.r(x+1,y+2,1,1,K);d.r(x,y,1,1,"#ffffff")});
 var mx=d.X(hx+5),my=d.Y(hy+3.6);d.r(mx,my-1,2,1,o.nose||"#ff8aa8");d.r(mx-1,my+1,1,1,K);d.r(mx+2,my+1,1,1,K);d.r(mx,my+2,2,1,K);if(o.whisk){d.r(mx+4,my,4,1,o.whisk);d.r(mx+4,my+2,4,1,o.whisk)}}
hero("xolo",{rim:"#2cf5ff",k:.56,quad:1,pal:{fur:"#2a2234",mark:"#2cf5ff",mark2:"#ff4fd8",flame:"#2cf5ff",flame2:"#b07aff",col:"#ff9a1f"},
 draw:function(c){pet(c,{fur:"fur",tmat:function(i,k){return k>.6?"flame2":"flame"},tn:6,tr0:2.6,tr1:2.6,tb:.2,ta:-2.4,ears:[[-5,-8,Math.PI+.25],[5,-9,Math.PI-.15]],el:5.4,ew:3.6,earIn:"mark2",muz:"fur",bw:15,bh:9.5,leg:10,
  body:function(c,bx,by){c.s.cap(bx+8,by-8,bx+14,by-5,1.4,"col",flat(3))}})},
 face:function(c){petFace(c,{iris:"#2cf5ff"});var d=c.d,P=c.pp,p=c.p;[[-8,-3],[-3,-5],[3,-3],[-10,2]].forEach(function(q,i){var on=(i+p.f)%4<3;d.r(d.X(P.bx+q[0]),d.Y(P.by+q[1]),3,1,on?(i%2?"#ff4fd8":"#2cf5ff"):"#3a3050");d.r(d.X(P.bx+q[0])+1,d.Y(P.by+q[1])+1,1,1,on?"#ffffff":"#3a3050")})}});
hero("pomeo",{rim:"#bfe8ff",k:.56,quad:1,pal:{fur:"#8a8aa0",white:"#f4f2fa",stripe:"#5a5a72",pink:"#ff9aae"},
 draw:function(c){pet(c,{fur:"fur",belly:"white",muz:"white",paw:"white",pawB:"white",earIn:"pink",tmat:function(i,k){return i%2?"stripe":"fur"},tr0:3.4,tr1:2.6,tn:6,bw:15,bh:11,hw:12.5,hh:11,
  head:function(c,bx,by,hx,hy){c.s.ell(hx+2,hy+5,8,5,"white",sph(hx+1,hy+4,8,5,.5),{clip:function(x,y){return y>hy+1.5}})}})},
 face:function(c){petFace(c,{iris:"#7ad04a",whisk:"#d8d8e8"});var d=c.d,P=c.pp;for(var i=0;i<3;i++)d.r(d.X(P.bx-8+i*5),d.Y(P.by-9),1,3,"#5a5a72");d.r(d.X(P.hx-2),d.Y(P.hy-8),1,2,"#5a5a72");d.r(d.X(P.hx+1),d.Y(P.hy-9),1,2,"#5a5a72")}});
hero("papitas",{rim:"#ffd23c",k:.56,quad:1,pal:{fur:"#ffd8a8",ora:"#ff9a4f",cloud:"#f4f2ff",wing:"#f6f2ff",halo:"#ffd23c",pink:"#ff9aae"},
 draw:function(c){var s=c.s,p=c.p,t=p.t,fl=Math.sin(t*TAU*2);pet(c,{fur:"fur",earIn:"pink",tmat:function(i,k){return i%2?"ora":"fur"},by:72,hy:57,muz:"fur",bw:13,bh:9.5,hw:11.5,hh:10,leg:6,
  pre:function(c,bx,by){for(var i=0;i<5;i++){var a=i/5*TAU+t*TAU*.5;ball(s,bx-2+Math.cos(a)*14,by+12+Math.sin(a)*3,7,5,"cloud",.45)}
   [[-7,-2],[1,0]].forEach(function(q,i){for(var j=0;j<5;j++){var a=Math.PI+1.15+j*.28-fl*.3*(1+j*.2)+(i?.2:0);chain(c,bx+q[0],by-7+q[1],a,3,3.8,3.2-j*.25,1.4,"wing",{amp:.05,sw:.3,flut:.2,ph:j,b:.45})}})},
  head:function(c,bx,by,hx,hy){c.s.ell(hx,hy-15+fl*.6,8,2.2,"halo",flat(3));c.s.ell(hx,hy-15+fl*.6,5.4,1,"wing",flat(4))}})},
 face:function(c){petFace(c,{iris:"#3a2a5a",whisk:"#c8a888"})}});
})();
