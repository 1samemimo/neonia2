/* NEONIA · COMPAÑEROS y REMATES: lo que ahora sí da ganas de sacar en las Cápsulas.
   · Compañero: un animalito (o cosita) que te sigue en la partida, se ve también en la pantalla de tus amigos y cada cierto rato hace su gracia.
     Los repetidos lo suben de nivel (máximo 5): su gracia sale más seguido.
   · Remate: con qué truenan los bugs cuando los vences. Solo se ve; no pega más.
   Todo dibujado con el mismo pincel que los héroes; el mismo dibujo se rasteriza a 1× en la partida y a 3× en las tarjetas (nunca se estira). */
(function(N){"use strict";
if(typeof PX==="undefined"||!N.G||!N.NET)return;
var M=Math,TAU=M.PI*2,sn=M.sin,cs=M.cos,rd=M.round,fl=M.floor,G=N.G,CO=N.COMPAS={err:null},K="#120a20";
function warn(e){if(!CO.err){CO.err=String(e&&e.stack||e);console.warn("compañeros",e)}}
function rnd(a,b){return a+M.random()*(b-a)}
function S(){var s=N.S.comp;if(!s||typeof s!=="object")s=N.S.comp={};if(!s.lv)s.lv={};if(s.on===undefined)s.on="";if(!s.rm)s.rm={};if(s.r===undefined)s.r="";return s}CO.S=S;

/* ================= DIBUJOS (caja de 32×32, piso en y=29, mirando a la derecha) ================= */
function so(cx,cy,rx,ry,b){return PX.sph(cx-rx*.3,cy-ry*.35,rx*1.2,ry*1.2,b==null?.12:b)}
function E(s,x,y,rx,ry,m,b,o){s.ell(x,y,rx,ry,m,so(x,y,rx,ry,b),o)}
function ojo(s,x,y,c){s.rect(x,y,2,2.6,K,null,{fx:1,nol:1});s.rect(x+.9,y,1,1,c||"#ffffff",null,{fx:1,nol:1})}
function cara(s,x,y,sep){ojo(s,x,y);ojo(s,x+sep,y)}
function lin(s,a,c){for(var i=0;i<a.length;i+=4)s.cap(a[i],a[i+1],a[i+2],a[i+3],.5,c,null,{fx:1,nol:1})}
function est(cx,cy,n,r,r2,a0){var p=[],i,a;for(i=0;i<n*2;i++){a=(a0==null?-M.PI/2:a0)+i/n*M.PI;p.push(cx+cs(a)*(i%2?r2:r),cy+sn(a)*(i%2?r2:r))}return p}
/* o: vaivén -1..1 · p: paso 0..5 · g: haciendo su gracia */
var D={
tlacuache:function(s,o,p,g){var y=g?-2:M.abs(o)*-.8;
 s.cap(7,22+y,3.4,18+o,1.5,"ro",2);s.cap(3.4,18+o,4.6,12.5+o,1.3,"ro",3);s.cap(4.6,12.5+o,8,11.6+o,1.1,"ro",3);
 s.ell(9.4,10.6+o,2.6,2.6,"or",3);s.rect(8.8,9.4+o,1.2,2.4,"#fff3b0",null,{fx:1,nol:1});
 s.cap(9+o*1.6,24+y,9+o*2.4,28.2,1.5,"os",1.6);s.cap(18-o*1.6,24+y,18-o*2.4,28.2,1.5,"os",1.6);
 E(s,13.4,20+y,8,6.2,"gr",.1);s.cap(12-o*1.6,25+y,12-o*2.4,28.4,1.6,"os",2.4);s.cap(20+o*1.6,25+y,20+o*2.4,28.4,1.6,"os",2.4);
 E(s,18.4,8.6+y,2.6,2.8,"os",0);E(s,24,8.2+y,2.6,2.8,"os",0);s.ell(18.6,9+y,1.2,1.4,"ro",3,{nol:1});s.ell(24.1,8.6+y,1.2,1.4,"ro",3,{nol:1});
 E(s,21,14+y,6,5.2,"bl",.25);s.poly([23,12.4+y,30,15.4+y,29.6,17.6+y,22,18.8+y],"bl",3);s.ell(20.2,12.8+y,2.4,2.7,"os",1.6,{nol:1});ojo(s,19.8,11.8+y);s.ell(24.6,12.6+y,1.5,2.2,"os",1.6,{nol:1});ojo(s,24,11.6+y);
 s.ell(30,16+y,1.3,1.2,"ro",3);lin(s,[25,17.6+y,28,17.6+y],"#8a6a90")},
cocuyo:function(s,o,p,g){var y=o*1.6-3,z=g?1.25:1,al=p%2;
 s.ell(8,22+y,6.4*z,5.6*z,"#5a8a10",null,{fx:1,nol:1});E(s,8.6,21.4+y,5.2,4.8,"lz",.5);s.ell(8,20.6+y,2.6,2.2,"#fbffd8",null,{fx:1,nol:1});
 s.poly(al?[13,14+y,3,2+y,9,1+y,16,11+y]:[13,14+y,1,9+y,4,5+y,16,11+y],"al",3);s.poly(al?[16,13+y,12,1+y,18,1+y,19,11+y]:[16,13+y,7,3+y,13,1+y,19,11+y],"al",4);
 s.cap(14,23+y,13,28+y*.4,1,"ne",1);s.cap(18,23+y,18.4,28+y*.4,1,"ne",1);
 E(s,15.4,17.6+y,6.4,5.6,"ca",.1);s.cap(10.4,14.4+y,18.6,22.4+y,.55,"ne",0,{on:1,nol:1});
 E(s,22.4,14.6+y,5,4.8,"ne",.15);s.cap(23,10+y,25.4,5.4+y,.6,"ne",1);s.ell(25.8,4.8+y,1.2,1.2,"lz",4);s.cap(20.6,10+y,20.4,5.6+y,.6,"ne",1);s.ell(20.4,5+y,1.2,1.2,"lz",4);
 s.ell(21.6,14+y,2,2.4,"#f4ffd0",null,{fx:1,nol:1});s.ell(25.6,13.8+y,1.6,2.2,"#f4ffd0",null,{fx:1,nol:1});s.rect(21.6,13+y,1.2,2.2,K,null,{fx:1,nol:1});s.rect(25.6,12.8+y,1.2,2.2,K,null,{fx:1,nol:1})},
nopalito:function(s,o,p,g){var y=-M.abs(o)*1.2,ti=o*.8;
 s.cap(12,26,11-o*1.4,29,1.6,"ta",1);s.cap(19,26,20-o*1.4,29+(o>0?-1:0),1.6,"ta",1);
 s.poly([8.6,20+y,22.4,20+y,20.4,28+y,10.6,28+y],"ta",function(x){return x<13?3:x>19?1:2});s.rect(7.4,18.6+y,16.2,3,"ta",3);lin(s,[10,24.4+y,21,24.4+y],"#2cf5ff");
 E(s,7.6+ti,8.4+y,3.2,4.4,"ve",.15);E(s,24+ti,7+y,3.2,4.6,"ve",-.05);s.cap(8+ti,11+y,12,14.6+y,1.8,"ve",2);s.cap(23.6+ti,10+y,20,14+y,1.8,"ve",1.6);
 E(s,15.8+ti*.6,11.2+y,6.2,8.2,"ve",.15);
 s.poly(est(16+ti,2.4+y,5,g?4.4:3.4,1.5),"ro",3);s.ell(16+ti,2.6+y,1.1,1.1,"#fff0a0",null,{fx:1,nol:1});
 [[11.6,6.8],[20.4,7.4],[11.4,14.8],[20.8,14],[16,5.8],[7,6.4],[24.8,5]].forEach(function(q){s.rect(q[0]+ti*.6,q[1]+y,1,1,"#f4ffd8",null,{fx:1,nol:1})});
 cara(s,13.4+ti*.6,10+y,4.8);lin(s,[15.6+ti*.6,14.4+y,17.4+ti*.6,14.4+y],K);s.rect(11.8+ti*.6,13+y,1.6,1,"#ff8ab0",null,{fx:1,nol:1});s.rect(20+ti*.6,13+y,1.6,1,"#ff8ab0",null,{fx:1,nol:1})},
elotito:function(s,o,p,g){var y=-M.abs(o)*1.4,i,j;
 s.cap(13.4,25+y,12-o*1.6,28.6,1.3,"ve",1.4);s.cap(18.6,25+y,20-o*1.6,28.6,1.3,"ve",1.4);
 s.poly([16,27+y,4+o,15+y,6.6+o,10+y,14,19+y],"ve",1.6);s.poly([16,27+y,28+o,14+y,25+o,9.4+y,18,19+y],"ve",1.2);
 E(s,16,13.6+y,6.8,11.4,"am",.2);for(j=0;j<6;j++)for(i=0;i<4;i++)s.rect(10.8+i*3+(j%2),12.6+j*2.2+y,1,1,"am",1,{on:1,onm:["am"],nol:1});
 s.poly([16,28.6+y,8,21+y,9,17.6+y,16,23+y,23,17.6+y,24,21+y],"ve",2.6);
 s.fill(function(x,Y){return M.pow((x-16)/6.9,2)+M.pow((Y-13.6-y)/11.5,2)<1&&Y<7+y+sn(x*1.7)*1.4},[8,1+y,24,10+y],"cr",3);[[13,4],[17,3.4],[19.4,5.6],[15,6]].forEach(function(q){s.rect(q[0],q[1]+y,1,1,"#ff3a3a",null,{fx:1,nol:1})});
 cara(s,13.4,10.6+y,4.6);s.ell(16.4,15.4+y,1.4,g?1.8:1,"#8a1c30",null,{fx:1,nol:1})},
dronsito:function(s,o,p,g){var y=o*1.4-2,h=p%2;
 s.cap(16,6+y,16,10+y,.8,"me",2);s.cap(8,11+y,5,7+y,1,"me",2);s.cap(24,11+y,27,7+y,1,"me",1.4);
 [[5,5.6],[27,5.6]].forEach(function(q){s.ell(q[0],q[1]+y,h?5:2.6,.9,"#bff4ff",null,{fx:1,nol:1});s.ell(q[0],q[1]+y+.6,1.3,1.1,"ro",3)});
 s.poly([12,20+y,20,20+y,21.4,28.4+y*.5,10.6,28.4+y*.5],"bo",function(x){return fl((x-10)/2.4)%2?3:1.4});s.cap(12.4,20.4+y,14,17.6+y,.7,"ro",2);s.cap(19.6,20.4+y,18,17.6+y,.7,"ro",2);
 s.poly([8,9+y,24,9+y,26,12+y,26,16+y,23,19+y,9,19+y,6,16+y,6,12+y],"me",function(x,Y){return Y<11.4+y?3:Y>16.6+y?1:2});
 s.poly([9.4,10.8+y,23,10.8+y,24,12.4+y,24,15.4+y,22.4,17+y,9.8,17+y,8.6,15.4+y,8.6,12.4+y],"#0c1838",null,{fx:1,nol:1});
 s.rect(12.4,12+y,2,g?1:3,"#5cf4ff",null,{fx:1,nol:1});s.rect(18.6,12+y,2,g?1:3,"#5cf4ff",null,{fx:1,nol:1});s.poly([12,16.2+y,16.5,14.8+y,21,16.2+y,16.5,16+y],"#ffd23c",null,{fx:1,nol:1});
 s.ell(16,5+y,1.3,1.3,h?"#ff4f6a":"#7a1a30",null,{fx:1})},
xolo:function(s,o,p,g){var y=g?-3:M.abs(o)*-.8;
 s.cap(6.6,16+y,3.6,9+o,1.1,"xo",2);s.cap(3.6,9+o,5.4,6.4+o,.9,"xo",3);
 s.cap(8.6,20+y,7+o*2.4,28.4,1.4,"xo",1);s.cap(19,20+y,20.6-o*2.4,28.4,1.4,"xo",1);
 s.poly([5.4,15.6+y,10,13+y,20,13.6+y,22.6,18+y,20,22.4+y,14,20.4+y,7.6,21.4+y],"xo",function(x,Y){return Y<15.4+y?3:Y>19.4+y?1:2});
 s.cap(10.6,20+y,10-o*2.4,28.6,1.5,"xo",2.4);s.cap(20.6,20+y,19.6+o*2.4,28.6,1.5,"xo",2.4);
 s.cap(19.6,16+y,22,10+y,2.7,"xo",2);s.cap(18.6,14.4+y,24.2,13.4+y,1.2,"#2cf5ff",null,{fx:1});s.ell(23,15.4+y,1.2,1.2,"or",3);
 s.poly([19,7+y,17.4,-.4+y,21.6,4.4+y],"xo",2.4);s.poly([22.6,5+y,24.4,-1+y,26,5.6+y],"xo",1.4);s.poly([19.2,5.2+y,18.6,1.8+y,20.8,4.6+y],"#ff7ab8",null,{fx:1,nol:1});
 E(s,22.4,8.4+y,4.4,3.9,"xo",.2);s.poly([23.6,6.6+y,30.6,9+y,30.4,11.2+y,23,12+y],"xo",2);s.rect(29.4,8.6+y,1.8,1.6,K,null,{fx:1,nol:1});
 s.cap(20.4,4+y,23.4,3.6+y,1,"ro",3);ojo(s,23,6.8+y,"#2cf5ff");if(g)lin(s,[26,11.4+y,29,11+y],"#ffffff")},
colibri:function(s,o,p,g){var y=o*1.2-2,u=p%2;
 s.poly([9,18+y,1.4,23+y,3.6,25+y,1,27.4+y,6,27+y,13,21+y],"tu",1);
 s.poly(u?[14,14+y,3,2+y,10,1.6+y,18,12+y]:[13,16+y,1,13+y,3,18+y,14,19+y],"al",3.4);
 E(s,13.4,17+y,6.2,4.8,"ve",.15);s.ell(15.4,18.8+y,3.6,2.8,"cr",3,{nol:1});
 E(s,20.6,11.4+y,4.8,4.5,"ve",.2);s.poly([18,14+y,24.6,12.8+y,22.4,17.6+y,18.6,18+y],"mg",3);s.cap(24.4,11.2+y,31.4,g?14:12.2+y,.7,"ne",1.6);
 s.poly(u?[15,14+y,9,1+y,16,.6+y,20,12+y]:[15,16+y,4,22+y,8,26+y,18,18+y],"tu",3);lin(s,u?[14,4+y,16.6,11+y]:[8,22+y,14,18+y],"#d8fff8");ojo(s,21,9.6+y);
 s.poly([17,8.4+y,15.4,4.6+y,20.6,6.8+y],"mg",3)},
vampi:function(s,o,p,g){var u=p%4,w=[-7,-2,4,-1][u],y=o*1.4-3;
 [[-1,1],[1,-1]].forEach(function(d){var k=d[0];s.poly([16+k*4,14+y,16+k*9,8+w+y,16+k*15,10+w+y,16+k*13.4,14+w*.6+y,16+k*12,19+w*.3+y,16+k*9,16+w*.3+y,16+k*7,20+y,16+k*3,18+y],"mo",k<0?1.6:1);lin(s,[16+k*4,14+y,16+k*9,9+w+y,16+k*9,9+w+y,16+k*12,18+w*.3+y],"#d890ff")});
 s.cap(14,22+y,13.4,25.4+y,.9,"ne",1);s.cap(18,22+y,18.6,25.4+y,.9,"ne",1);
 E(s,16,16.6+y,6,6.4,"pu",.12);s.ell(16.4,19.4+y,3.6,3.2,"cr",2.4,{nol:1});s.poly([11,12+y,9,3+y,15,8.6+y],"pu",2.6);s.poly([17.4,8.6+y,23.4,3+y,21.4,12+y],"pu",1.6);s.poly([11.6,9.6+y,10.6,5.6+y,13.6,8.8+y],"#ff7ab8",null,{fx:1,nol:1});s.poly([19,8.8+y,21.8,5.8+y,20.8,9.8+y],"#ff7ab8",null,{fx:1,nol:1});
 cara(s,13,12.8+y,4.8);s.rect(14.6,17+y,1,g?2:1.4,"#ffffff",null,{fx:1,nol:1});s.rect(18,17+y,1,g?2:1.4,"#ffffff",null,{fx:1,nol:1});s.rect(15.6,16.4+y,2.4,1,K,null,{fx:1,nol:1})},
conejo:function(s,o,p,g){var y=-M.abs(o)*3-(g?2:0),a=o*1.4;
 s.fill(function(x,Y){var d=M.hypot(x-13,Y-15-y*.3);return d<13&&M.hypot(x-17.6,Y-12-y*.3)>11.2},[-1,1,27,30],"#ffe98a",null,{fx:1,nol:1});
 E(s,7.4,21.6+y,2.6,2.6,"bl",.3);s.cap(9,25+y,12-o,28.4,1.9,"bl",1.6);
 E(s,13.6,21+y,6.8,6,"bl",.15);s.cap(18.4,24+y,20.4+o,28.2,1.6,"bl",2.4);
 s.cap(17.4,9+y,13+a,-.4+y,1.7,"bl",2);s.cap(21.4,8.6+y,20.4+a,-1.4+y,1.7,"bl",3);s.cap(17,7.6+y,13.8+a,1.6+y,.6,"#ff9ac8",null,{fx:1,nol:1});s.cap(21.3,7+y,20.6+a,.8+y,.6,"#ff9ac8",null,{fx:1,nol:1});
 E(s,20.4,13.4+y,5.6,5,"bl",.25);ojo(s,19.6,11.6+y,"#8ad8ff");ojo(s,23.6,11.6+y,"#8ad8ff");s.rect(22,15+y,1.6,1,"#ff7aa8",null,{fx:1,nol:1});s.ell(20.8,8.8+y,1.5,1.5,"#ffe98a",null,{fx:1,nol:1});s.ell(21.5,8.4+y,1.1,1.2,"bl",3,{nol:1})},
ajolotin:function(s,o,p,g){var y=o*1.6-2;
 s.poly([10,19+y,1+o,12+y+o,-.4,20+y,2.4+o,26+y,11,22.4+y],"mg",1.8);s.cap(9,20.4+y,3,19+y+o,1.4,"ro",2);
 s.cap(11,23+y,9+o,27.4+y*.4,1.2,"ro",1.6);s.cap(18,23+y,19-o,27.6+y*.4,1.2,"ro",2.4);
 E(s,14,20.4+y,6.6,4.6,"ro",.15);
 [[-7,-4],[-8.4,.4],[-7,4]].forEach(function(q,i){s.cap(17.4,12+y+q[1]*.6,18+q[0]-1.6,11.4+y+q[1]*1.3+o*(i-1),1.2,"mg",3)});
 [[6.6,-5],[7.4,-.6],[6.4,3.6]].forEach(function(q,i){s.cap(23,12+y+q[1]*.6,23.4+q[0]*.7,11.6+y+q[1]*1.2-o*(i-1),1.1,"mg",2)});
 E(s,20,12.4+y,6.8,5.6,"ro",.25);s.rect(16.4,11+y,1.8,2.4,K,null,{fx:1,nol:1});s.rect(23,11+y,1.8,2.4,K,null,{fx:1,nol:1});s.rect(16.4,11+y,.9,.9,"#ffffff",null,{fx:1,nol:1});s.rect(23,11+y,.9,.9,"#ffffff",null,{fx:1,nol:1});
 if(g)s.ell(20.6,15.4+y,1.4,1.4,"#a01848",null,{fx:1,nol:1});else lin(s,[18.6,14.4+y,20.6,15.2+y,20.6,15.2+y,22.6,14.4+y],"#a01848");s.rect(14.6,13.6+y,1.6,1,"#ff5a98",null,{fx:1,nol:1});s.rect(25,13.6+y,1.4,1,"#ff5a98",null,{fx:1,nol:1})},
alebrije:function(s,o,p,g){var y=g?-2:-M.abs(o)*.8,w=o*2.4;
 s.cap(7,19+y,2.6,15+o,1.5,"na",2);s.cap(2.6,15+o,4,9+o,1.3,"mg",3);s.ell(4.8,7.4+o,2.2,2.2,"am",3.4);
 s.poly([13,14+y,2,6+y-w,4,1.4+y-w,11,2.4+y-w*.6,17,11+y],"mo",1.6);
 s.cap(9,21+y,8+o*2,28.4,1.7,"na",1);s.cap(19,21+y,20.6-o*2,28.4,1.7,"na",1);
 s.poly([5.6,16+y,11,13+y,21,13.4+y,23,18.6+y,20,23.4+y,8,23+y],"na",function(x,Y){return Y<15.6+y?3:Y>20.6+y?1:2});
 s.cap(11.4,21+y,11-o*2,28.6,1.8,"na",2.4);s.cap(20.4,21+y,19.6+o*2,28.6,1.8,"na",2.4);
 [[9,17],[13,19.6],[17.6,17.6],[12.4,15]].forEach(function(q,i){s.ell(q[0],q[1]+y,1.4,1.3,["tu","mg","am","tu"][i],3.4,{nol:1,on:1})});
 s.poly([13.4,14.6+y,5,4+y+w,8,-.6+y+w,14.6,1.4+y+w*.6,18.6,12+y],"tu",2.4);s.poly([13.6,12.4+y,7.6,4.4+y+w,9.6,2+y+w,14.4,3.6+y+w*.6,17,11.4+y],"mg",3,{nol:1});s.poly([14,10.6+y,10,5+y+w,11.4,4+y+w,14.4,5.4+y+w*.6,16,10.6+y],"am",3.4,{nol:1});
 s.cap(20,5.6+y,17.4,1+y,1.1,"am",3);s.cap(26,5.6+y,28.4,1+y,1.1,"am",2);s.poly([18.4,8+y,16.8,3.6+y,21,5.6+y],"na",2);s.poly([25,5.6+y,28.4,4+y,27.6,8.6+y],"na",1.4);
 E(s,23,10.6+y,5.4,5,"na",.2);E(s,25.4,13+y,3.2,2.5,"cr",.3);s.rect(26.4,11+y,1.8,1.2,"#d81e70",null,{fx:1,nol:1});ojo(s,21.4,8.4+y,"#aaffee");ojo(s,25.8,8.2+y,"#aaffee");
 s.rect(20,12+y,1.2,1.2,"#2cf5d0",null,{fx:1,nol:1});s.rect(19.4,9.6+y,1.2,1.2,"#ff4fb8",null,{fx:1,nol:1});s.ell(23.6,6.6+y,1.1,1.1,"#ffe066",null,{fx:1,nol:1});if(g)s.poly([27.4,14+y,31.6,12+y,31.4,18+y],"#ffe066",null,{fx:1})},
quetzal:function(s,o,p,g){var y=o*1.2-3,u=[-6,0,5,0][p%4];
 s.cap(10,18+y,5,25+o,1.5,"ve",2);s.cap(5,25+o,1,31+o*.4,1.3,"tu",3);s.cap(11,19+y,8.6,26-o,1.5,"ve",1);s.cap(8.6,26-o,7,31.4,1.3,"tu",2);
 s.poly([14,14+y,5,8+u+y,2.6,13+u+y,8,17+y],"ve",1);
 E(s,14,16+y,6.4,5.2,"ve",.12);s.ell(16.6,18.4+y,4.2,3.1,"rj",2.6,{nol:1});
 E(s,20.6,9.4+y,4.8,4.6,"ve",.2);s.poly([16.6,8+y,14.6,2.6+y,17.8,4+y,18.4,.8+y,20.6,3+y,23,.8+y,23.6,5.4+y],"tu",3);
 s.poly([24.4,8.4+y,29.6,10+y,24.4,12+y],"am",3);ojo(s,21.4,7.6+y);
 s.poly([14,13.4+y,4,5+u*1.4+y,9,1.6+u*1.4+y,18.4,12+y],"tu",2.6);lin(s,[8,5.6+u*1.4+y,15,12+y,6.6,7+u*1.4+y,13,13+y],"#e0fff0");if(g)s.poly(est(16,28,4,2.6,.8),"#ffe98a",null,{fx:1})},
calaquita:function(s,o,p,g){var y=-M.abs(o)*1.2,i;
 s.cap(13,24+y,12-o*1.8,28.6,1.1,"hu",2);s.cap(18.4,24+y,19.4+o*1.8,28.6,1.1,"hu",2.4);
 s.cap(22,18+y,26.4,14+y-(g?4:0),1,"hu",2.4);s.rect(25.2,8+y-(g?4:0),2.4,6,"cr",3);s.ell(26.4,5.6+y-(g?4:0),1.7,2.6,"#ff9a2a",null,{fx:1});s.ell(26.4,6.2+y-(g?4:0),.8,1.4,"#fff3b0",null,{fx:1,nol:1});
 s.poly([10,15.4+y,21,15.4+y,24.4,24+y,16,26.4+y,6.4,24+y],"mg",function(x,Y){return Y<18+y?3:Y>23+y?1:2});s.poly([7.4,21.4+y,23.4,21.4+y,24,23.2+y,6.8,23.2+y],"tu",3,{nol:1,on:1});s.poly([9.2,18+y,21.8,18+y,22.4,19.4+y,8.6,19.4+y],"am",3,{nol:1,on:1});
 E(s,15.4,9.6+y,7,6.2,"hu",.3);s.rect(12,14+y,7.4,2.6,"hu",2.4);lin(s,[13.6,14.6+y,13.6,16+y,15.6,14.6+y,15.6,16+y,17.6,14.6+y,17.6,16+y],"#5a4a68");
 s.ell(12.8,9.8+y,2,2.3,"#2a1238",null,{fx:1,nol:1});s.ell(18.6,9.8+y,2,2.3,"#2a1238",null,{fx:1,nol:1});s.rect(12.6,9.4+y,1.2,1.2,"#ff4fd8",null,{fx:1,nol:1});s.rect(18.4,9.4+y,1.2,1.2,"#ff4fd8",null,{fx:1,nol:1});s.poly([15.6,11.6+y,14.8,13.2+y,16.6,13.2+y],"#2a1238",null,{fx:1,nol:1});
 for(i=0;i<5;i++)E(s,9+i*3.2,4.6+y+M.abs(i-2)*.9,2.1,2,i%2?"am":"na",.3)},
camellito:function(s,o,p,g){var y=-M.abs(o)*.8;
 s.cap(5,17+y,3,22+o,.8,"ta",1.4);s.cap(8,20+y,7+o*2,28.6,1.3,"ta",1);s.cap(18,20+y,19.4-o*2,28.6,1.3,"ta",1);
 E(s,12.4,17.6+y,7.8,5,"ta",.1);E(s,12,11.6+y,4,4.2,"ta",.2);s.cap(10.4,21+y,10-o*2,28.8,1.4,"ta",2.4);s.cap(16.4,21+y,16+o*2,28.8,1.4,"ta",2.4);
 s.poly([7.6,12+y,16.6,12+y,18,20.6+y,6.4,20.6+y],"rj",function(x,Y){return x<9.4?3:x>15?1:2});s.poly([6.6,18.8+y,17.8,18.8+y,18,20.6+y,6.4,20.6+y],"am",3,{nol:1,on:1});for(var i=0;i<4;i++)s.ell(7.6+i*3,21.6+y,.9,1,"am",3);
 s.poly([8.6,4.4+y,15.6,4.4+y,15.6,11.4+y,8.6,11.4+y],"ve",function(x){return x<11?3:2});s.rect(11.4,4.4+y,1.6,7,"#ffe066",null,{fx:1,nol:1});s.rect(8.6,7+y,7,1.4,"#ffe066",null,{fx:1,nol:1});s.ell(10.6,3.4+y,1.6,1.2,"am",3);s.ell(13.8,3.4+y,1.6,1.2,"am",3);
 s.cap(18.4,18+y,22.6,14+y,2.3,"ta",2);s.cap(22.6,14+y,23.4,8+y,2.1,"ta",2.4);E(s,25,7.4+y,3.6,3.2,"ta",.2);s.ell(28.4,9+y,2.3,2,"ta",3);s.poly([22,5.6+y,20.8,2.8+y,23.8,4+y],"ta",1.4);
 s.poly([22,4.6+y,21.8,.6+y,23.6,2.2+y,25,-.2+y,26.4,2.2+y,28.2,.6+y,28,4.6+y],"am",3);s.rect(24.6,2.8+y,1,1,"#ff3a5a",null,{fx:1,nol:1});ojo(s,25,6+y);s.rect(29.6,8.4+y,1,1,K,null,{fx:1,nol:1});s.cap(21.4,12+y,25,12.4+y,.8,"rj",3)},
pinatita:function(s,o,p,g){var y=-M.abs(o)*2-1,a=o*.12,C=["mg","tu","am","ve","na"],i,b,x0=16,y0=14+y;
 for(i=0;i<5;i++){b=-M.PI/2+i/5*TAU+a;var ex=x0+cs(b)*13.6,ey=y0+sn(b)*12.6,nx=-sn(b),ny=cs(b),k;for(k=0;k<3;k++){var u=k/3,v=(k+1)/3,w0=5.4*(1-u),w1=5.4*(1-v),r0=5+u*8.6,r1=5+v*8.6;s.poly([x0+cs(b)*r0+nx*w0,y0+sn(b)*r0*.94+ny*w0,x0+cs(b)*r1+nx*w1,y0+sn(b)*r1*.94+ny*w1,x0+cs(b)*r1-nx*w1,y0+sn(b)*r1*.94-ny*w1,x0+cs(b)*r0-nx*w0,y0+sn(b)*r0*.94-ny*w0],C[(i+k)%5],b>-2&&b<1?2:2.6)}
  s.cap(ex,ey,ex+cs(b)*2+o,ey+sn(b)*2+1.4,.7,C[(i+2)%5],3)}
 E(s,x0,y0,6.6,6.4,"na",.25);s.fill(function(x,Y){var d=M.hypot(x-x0,Y-y0);return d<6.4&&d>5},[8,6+y,24,22+y],"am",3,{nol:1,on:1});cara(s,13.2,12.4+y,4.4);if(g)s.ell(16.4,17.4+y,1.8,1.6,"#8a1438",null,{fx:1,nol:1});else lin(s,[14.8,17+y,17.8,17+y],"#8a1438")}
};
var PA={gr:"#9a94b4",os:"#4a4262",bl:"#f2ecff",ro:"#ff9ab8",or:"#ffc83a",ne:"#3a3454",ca:"#a84a2a",lz:"#c8f43a",al:"#a8e8f8",ve:"#38b45c",ta:"#d08a4a",am:"#ffcf3a",cr:"#fff2dc",me:"#8a9ac0",bo:"#f05a8a",xo:"#6a5a80",tu:"#20c4b4",mg:"#f0409a",mo:"#5a2a9a",pu:"#8a5ac8",na:"#ff8a2a",rj:"#d8283c",hu:"#f4ead8"};
var PALC={nopalito:{ta:"#c86a3a"},ajolotin:{ro:"#ffa0c4",mg:"#e8408c"},colibri:{ve:"#1cb08a",mg:"#f0409a"},calaquita:{mg:"#b83aa0"},conejo:{bl:"#e8f0ff"},elotito:{ve:"#4aa848"},camellito:{ta:"#d89a58"}};

/* ================= CATÁLOGO ================= */
/* cd: segundos entre gracias (nivel 1); cada nivel la acerca 9 % */
CO.L=[
{id:"tlacuache",n:"Tlacuache Mañoso",r:"r",cd:16,d:"Se encuentra chips tirados y te los trae.",vz:0},
{id:"cocuyo",n:"Cocuyo Farolero",r:"r",cd:20,d:"Prende su farol y jala los datos cercanos.",fly:1},
{id:"nopalito",n:"Nopalito en Maceta",r:"r",cd:9,d:"Suelta espinas a los bugs que se le arriman."},
{id:"elotito",n:"Elotito Preparado",r:"r",cd:42,d:"Te convida: cura 6 de vida."},
{id:"dronsito",n:"Dron del Mandado",r:"r",cd:7,d:"Le dispara al bug más cercano.",fly:1},
{id:"xolo",n:"Xolo Guardián",r:"e",cd:6,d:"Brinca y muerde al bug más cercano."},
{id:"colibri",n:"Colibrí Chispa",r:"e",cd:26,d:"Te contagia su prisa: +18 % de velocidad por 5 s.",fly:1},
{id:"vampi",n:"Vampi Goloso",r:"e",cd:30,d:"Muerde a tres bugs y te regresa vida.",fly:1},
{id:"conejo",n:"Conejo de la Luna",r:"e",cd:38,d:"Te cubre de luz: 1.6 s sin que te toquen."},
{id:"ajolotin",n:"Ajolotín",r:"e",cd:24,d:"Hace burbujas que empujan a los bugs.",fly:1},
{id:"pinatita",n:"Piñatita",r:"e",cd:28,d:"Truena en dulces: daña alrededor y suelta un premio.",temp:1},
{id:"alebrije",n:"Alebrije Nahual",r:"l",cd:9,d:"Escupe fuego de colores en abanico."},
{id:"quetzal",n:"Quetzal de Luz",r:"l",cd:34,d:"Junta todos los datos del mapa y deja una pluma que cura.",fly:1},
{id:"calaquita",n:"Calaquita Alegre",r:"l",cd:20,d:"Asusta a todos los bugs cercanos y los deja tiesos."},
{id:"camellito",n:"Camellito de Reyes",r:"l",cd:32,d:"Deja un regalo: vida, imán, chips o bomba.",temp:1}];
var BY=CO.BY={};CO.L.forEach(function(q){BY[q.id]=q});
CO.lv=function(id){return M.min(5,S().lv[id]||0)};
CO.cd=function(id,lv){return BY[id].cd*(1-.09*((lv||1)-1))};
CO.da=function(id,n){var s=S(),a=s.lv[id]||0,b=M.min(5,a+(n||1)),ov=a+(n||1)-b;s.lv[id]=b;if(!s.on)s.on=id;return{nuevo:!a,lv:b,sobra:ov}};
CO.pon=function(id){S().on=S().on===id?"":id;N.save()};

/* ================= CUADROS ================= */
var CA={},CAO=[];
/* CO.ARTE[id]={mini,gran}: dibujo nativo de 36×36 (partida) y de 108×108 (tarjetas). El de 2× es el mini al doble exacto: nada se estira a medias */
CO.ARTE=CO.ARTE||{};
CO.cuadro=function(id,an,f,k){k=k||1;var AR=CO.ARTE[id],key=id+an+f+"x"+k;if(CA[key])return CA[key];
 if(AR&&AR.mini&&AR.gran){if(k===2){var m1=CO.cuadro(id,an,f,1),d=document.createElement("canvas");d.width=d.height=72;var gd=d.getContext("2d");gd.imageSmoothingEnabled=false;gd.drawImage(m1,0,0,72,72);return CA[key]=d}
  var L=k>=3?108:36,q=new PX.S(L,L,{}),c0=k>=3?AR.gran(q,an,f):AR.mini(q,an,f);if(!c0||!c0.width)c0=q.render({vivo:1});if(k>1){CAO.push(key);if(CAO.length>90)delete CA[CAO.shift()]}return CA[key]=c0}
if(!D[id])return null;var pad=2,s=new PX.S(rd((32+pad*2)*k),rd((34+pad)*k),Object.assign({},PA,PALC[id]||{}));s.sc=k;s.ox=pad;s.oy=pad+1;var o=sn(f/6*TAU);D[id](s,an==="idle"?o*.45:o,f,an==="gracia");var c=s.render({vivo:1});if(k>1){CAO.push(key);if(CAO.length>90)delete CA[CAO.shift()]}return CA[key]=c};
/* en el mundo lleva un filo claro: así nadie lo confunde con un bug */
var FI={};function filo(id,an,f){var k=id+an+f;if(FI[k])return FI[k];var a=CO.cuadro(id,an,f,1);if(!a)return null;var w=a.width,q=a.height,c=document.createElement("canvas");c.width=w+2;c.height=q+2;var g=c.getContext("2d");g.drawImage(a,1,1);var im=g.getImageData(0,0,w+2,q+2),d=im.data,o=new Uint8Array((w+2)*(q+2)),i,x,y;for(i=0;i<o.length;i++)o[i]=d[i*4+3]>40?1:0;for(y=1;y<q+1;y++)for(x=1;x<w+1;x++){i=y*(w+2)+x;if(o[i])continue;if(o[i-1]||o[i+1]||o[i-w-2]||o[i+w+2]){d[i*4]=190;d[i*4+1]=246;d[i*4+2]=255;d[i*4+3]=150}}g.putImageData(im,0,0);return FI[k]=c}
/* lienzo vivo para menús: k = tamaño nativo del dibujo; se actualiza solo */
CO.lienzo=function(id,k,z,sombra){var c=document.createElement("canvas");k=k||2;c.width=rd(36*k);c.height=rd(36*k);c.className="cpc";c.dataset.cp=id;c.dataset.k=k;if(sombra)c.dataset.so=1;c.style.width=c.style.height=rd(36*k*(z||1))+"px";c.style.imageRendering="pixelated";pinta(c,performance.now()/1000);return c};
function pinta(c,t){var id=c.dataset.cp,k=+c.dataset.k,g=c.getContext("2d"),f=fl(t*7)%6,gr=fl(t/3.2)%2&&t%3.2<.8;var im=CO.cuadro(id,gr?"gracia":"idle",f,k);if(!im||c._u===im)return;c._u=im;g.clearRect(0,0,c.width,c.height);g.drawImage(im,0,0);if(c.dataset.so){g.globalCompositeOperation="source-atop";g.fillStyle="#1a1038";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="destination-over";g.globalCompositeOperation="source-over"}}
var tU=0;(function lazo(){var t=performance.now()/1000;if(!N.R&&t-tU>.1){tU=t;try{[].forEach.call(document.querySelectorAll("canvas.cpc"),function(c){pinta(c,t)})}catch(e){warn(e)}}requestAnimationFrame(lazo)})();

/* ================= EN LA PARTIDA ================= */
var yo=null;
function nuevo(id,x,y){return{id:id,x:x,y:y,z:BY[id].fly?16:0,f:0,fc:1,an:"idle",gr:0,cd:4,t:0,vx:0,vy:0}}
function sigue(c,P,dt,fc){var ld=c.lado||(c.lado=-1);if(P.moving||M.abs(P.x-(c.px||P.x))>.2){ld=(P.x-(c.px||P.x))>.15?-1:(P.x-(c.px||P.x))<-.15?1:ld;c.lado=ld}c.px=P.x;
 var tx=P.x+(c.triste?(c.x<P.x?-40:40):ld*28),ty=P.y+3,dx=tx-c.x,dy=ty-c.y,d=M.hypot(dx,dy);if(d>190){c.x=tx;c.y=ty;d=0}
 if(c.sal){var u=c.sal;u.t+=dt;var k=M.min(1,u.t/u.d);c.x=u.x0+(u.x1-u.x0)*k;c.y=u.y0+(u.y1-u.y0)*k;c.zz=sn(k*M.PI)*16;if(k>=1){c.sal=null;c.zz=0;u.fn&&u.fn()}}
 else{var v=d<3?0:M.min(260,d*4.4);if(d>0&&v>0){c.x+=dx/d*M.min(d,v*dt);c.y+=dy/d*M.min(d,v*dt)}c.an=v>26?"run":"idle";if(M.abs(dx)>5)c.fc=dx<0?-1:1;else if(!v)c.fc=c.triste?(c.x<P.x?1:-1):-ld}
 c.f+=dt*(c.an==="run"?11:6.5);c.t+=dt;if(c.gr>0){c.gr-=dt;c.an="gracia"}}
function cerca(x,y,r,n){var R=N.R,o=[];R.E.forEach(function(e){if(e.dead||e.under||e.ally>0||e.hide>0)return;var d=M.hypot(e.x-x,(e.y-y)*1.3);if(d<r)o.push([d,e])});o.sort(function(a,b){return a[0]-b[0]});return o.slice(0,n||99).map(function(q){return q[1]})}
function fuerza(R){return 1+(R.P.lv||1)*.16+R.t/200}
function txt(c,v,col){N.R.TX.push({x:c.x,y:c.y-26-c.z,v:v,t:.9,c:col||"#ffe98a"})}
var HA={
tlacuache:function(c,R,P,q){var a=rnd(0,TAU);for(var i=0;i<1+fl(q/2);i++)G.drop("chip",c.x+cs(a+i)*12,c.y+sn(a+i)*6,1);G.spark(c.x,c.y-14,"#ffd23c",8);SFX.play("moneda",{gap:.2,v:.5});return 1},
cocuyo:function(c,R,P,q){var n=0;R.G.forEach(function(g){if((g.k==="gem"||g.k==="chip")&&M.hypot(g.x-P.x,g.y-P.y)<130+q*22){g.fly=1;n++}});if(n<4)return 0;R.FX.push({ring:1,x:c.x,y:c.y-14,r:120,t:.5,T:.5,c:"#d8ff5a",grow:1});return 1},
nopalito:function(c,R,P,q){var L=cerca(c.x,c.y,46);if(!L.length)return 0;L.slice(0,7).forEach(function(e){var a=M.atan2(e.y-c.y,e.x-c.x);G.hitE(e,(9+q*2)*fuerza(R),cs(a)*60,sn(a)*60,"#9cf46a")});for(var i=0;i<10;i++){var b=i/10*TAU;R.FX.push({x:c.x,y:c.y-12,vx:cs(b)*150,vy:sn(b)*100,t:.24,T:.24,c:"#d8ff9a",g:0,sz:2})}return 1},
elotito:function(c,R,P,q){if(P.hp>=P.max-2||P.down)return 0;var v=5+q;P.hp=M.min(P.max,P.hp+v);R.TX.push({x:P.x,y:P.y-40,v:"+"+v,t:.9,c:"#3dff7a"});G.spark(P.x,P.y-20,"#ffcf3a",10);SFX.play("curar",{v:.5});return 1},
dronsito:function(c,R,P,q){var e=cerca(c.x,c.y,170,1)[0];if(!e)return 0;R.FX.push({bolt:1,x1:c.x,y1:c.y-22,x2:e.x,y2:e.y-(e.h||16)*.5,t:.16,T:.16,c:"#7ff4ff"});G.hitE(e,(16+q*4)*fuerza(R),0,0,"#7ff4ff");G.spark(e.x,e.y-10,"#7ff4ff",5);return 1},
xolo:function(c,R,P,q){var e=cerca(P.x,P.y,120,1)[0];if(!e)return 0;c.fc=e.x<c.x?-1:1;c.sal={x0:c.x,y0:c.y,x1:e.x,y1:e.y+1,t:0,d:.26,fn:function(){if(!e.dead){G.hitE(e,(26+q*6)*fuerza(R),c.fc*110,0,"#2cf5ff");G.burst(e.x,e.y-10,"#2cf5ff",6)}}};return 1},
colibri:function(c,R,P,q){if(!N.CITY)return 0;N.CITY.buff("colibri",{n:"Prisa de colibrí",c:"#2cf5c8",t:4.4+q*.6,m:{spd:1.18}});G.spark(P.x,P.y-16,"#2cf5c8",14);return 1},
vampi:function(c,R,P,q){var L=cerca(c.x,c.y,100,3);if(L.length<2||P.hp>=P.max-1)return 0;L.forEach(function(e){R.FX.push({bolt:1,x1:e.x,y1:e.y-10,x2:P.x,y2:P.y-16,t:.2,T:.2,c:"#ff6ab8"});G.hitE(e,(12+q*3)*fuerza(R),0,0,"#ff6ab8")});var v=3+fl(q/2);P.hp=M.min(P.max,P.hp+v);R.TX.push({x:P.x,y:P.y-40,v:"+"+v,t:.9,c:"#3dff7a"});return 1},
conejo:function(c,R,P,q){if(cerca(P.x,P.y,60).length<4)return 0;P.inv=M.max(P.inv,1.4+q*.2);c.luna=1.4+q*.2;R.FX.push({ring:1,x:P.x,y:P.y-10,r:54,t:.5,T:.5,c:"#ffe98a",grow:1,fill:1});return 1},
ajolotin:function(c,R,P,q){var L=cerca(P.x,P.y,74+q*4);if(L.length<3)return 0;L.forEach(function(e){if(e.boss)return;var a=M.atan2(e.y-P.y,e.x-P.x);e.kx=(e.kx||0)+cs(a)*190;e.ky=(e.ky||0)+sn(a)*150;G.hitE(e,(5+q)*fuerza(R),0,0,"#ff9ac8")});R.FX.push({ring:1,x:P.x,y:P.y-8,r:86,t:.45,T:.45,c:"#ff9ac8",grow:1});for(var i=0;i<14;i++){var b=i/14*TAU;c.bu=c.bu||[];c.bu.push({x:P.x,y:P.y-12,vx:cs(b)*rnd(70,120),vy:sn(b)*rnd(50,80),t:rnd(.5,.9),r:1+i%3})}return 1},
pinatita:function(c,R,P,q){var L=cerca(c.x,c.y,70);if(L.length<3)return 0;L.forEach(function(e){G.hitE(e,(20+q*5)*fuerza(R),0,0,"#ffcf3a")});["#f0409a","#20c4b4","#ffcf3a","#38b45c"].forEach(function(k){G.burst(c.x,c.y-14,k,8)});G.shake(1.5);if(M.random()<.45+q*.05)G.drop(M.random()<.6?"heart":"chip",c.x,c.y,1);return 1},
alebrije:function(c,R,P,q){var e=cerca(P.x,P.y,120,1)[0];if(!e)return 0;c.fc=e.x<c.x?-1:1;var a=M.atan2(e.y-c.y,e.x-c.x),C=["#ff4f9a","#ff9a2a","#ffe066","#2cf5d0","#8a6aff"];cerca(c.x,c.y,96).forEach(function(z){var b=M.atan2(z.y-c.y,z.x-c.x),d=M.abs(((b-a+M.PI*3)%TAU)-M.PI);if(d<.6)G.hitE(z,(24+q*6)*fuerza(R),cs(b)*70,sn(b)*70,"#ff9a2a")});for(var i=0;i<34;i++){var b2=a+rnd(-.5,.5),v=rnd(110,260);R.FX.push({x:c.x+c.fc*10,y:c.y-15,vx:cs(b2)*v,vy:sn(b2)*v*.8,t:rnd(.22,.42),T:.42,c:C[i%5],g:0,sz:i%3?3:2})}SFX.play("woosh",{gap:.2});return 1},
quetzal:function(c,R,P,q){var n=0;R.G.forEach(function(g){if(g.k==="gem"||g.k==="chip"){g.fly=1;n++}});if(n<12)return 0;G.drop("heart",c.x,c.y,1);R.FX.push({ring:1,x:P.x,y:P.y-10,r:170,t:.6,T:.6,c:"#3dffb0",grow:1});SFX.play("iman",{gap:.2});return 1},
calaquita:function(c,R,P,q){var L=cerca(P.x,P.y,92+q*6);if(L.length<5)return 0;L.forEach(function(e){if(e.boss)return;e.stun=M.max(e.stun||0,1.1+q*.15);var a=M.atan2(e.y-P.y,e.x-P.x);e.kx=(e.kx||0)+cs(a)*90;e.ky=(e.ky||0)+sn(a)*70});R.FX.push({ring:1,x:c.x,y:c.y-12,r:120,t:.6,T:.6,c:"#ff9a2a",grow:1,fill:1});txt(c,"BU!","#ff9ae0");return 1},
camellito:function(c,R,P,q){var k=P.hp<P.max*.5?"heart":M.random()<.34?"magnet":M.random()<.5?"chip":"bomb";G.drop(k,c.x,c.y+4,1);if(k==="chip")for(var i=0;i<4+q;i++)G.drop("chip",c.x+rnd(-14,14),c.y+rnd(-7,9),1);G.burst(c.x,c.y-14,"#ffe066",12);SFX.play("cofre",{v:.4,gap:.3});return 1}};
CO.HA=HA;
function paso(dt){var R=N.R;if(!R||!R.P){yo=null;return}var P=R.P,id=R.cp;if(id===undefined)id=R.cp=S().on&&BY[S().on]&&S().lv[S().on]?S().on:"";if(!id)return;
 if(!yo||yo.R!==R||yo.id!==id){yo=nuevo(id,P.x-22,P.y+3);yo.R=R;R._cp=yo}
 sigue(yo,P,dt);if(yo.luna>0)yo.luna-=dt;if(yo.bu)yo.bu=yo.bu.filter(function(b){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.97;b.vy*=.97;return b.t>0});
 if(R.won&&!R.over&&!P.down&&!P.moving&&yo.an==="idle"){if(!yo.sal&&Math.floor(yo.t*2)%3===0)yo.sal={x0:yo.x,y0:yo.y,x1:yo.x,y1:yo.y,t:0,d:.4}}if(R.over||R.won||P.down)return;yo.cd-=dt;if(yo.cd<=0){var q=CO.lv(id)||1,ok=0;try{ok=HA[id](yo,R,P,q)}catch(e){warn(e);ok=1}if(ok){yo.gr=.5;yo.cd=CO.cd(id,q)}else yo.cd=.5}}
function dib(g,c,t,al){var im=filo(c.id,c.an,fl(c.f)%6);if(!im)return;var x=rd(c.x),y=rd(c.y),z=rd((c.z||0)+(c.zz||0)+(BY[c.id].fly?sn(t*3)*1.5:0));g.fillStyle="rgba(8,4,20,.42)";g.beginPath();g.ellipse(x,y,z>4?6:8,2.4,0,0,TAU);g.fill();g.save();if(al)g.globalAlpha=al;g.translate(x,y+3-z);if(c.fc<0)g.scale(-1,1);g.drawImage(im,-19,-im.height+4);g.restore();
 if(c.bu)c.bu.forEach(function(b){g.fillStyle="#ffd0e6";var X=rd(b.x),Y=rd(b.y),r=b.r+1;g.fillRect(X-r,Y-r+1,1,r*2-1);g.fillRect(X+r,Y-r+1,1,r*2-1);g.fillRect(X-r+1,Y-r,r*2-1,1);g.fillRect(X-r+1,Y+r,r*2-1,1)});
 if(c.luna>0){var P=N.R.P;g.strokeStyle=c.luna<.5&&fl(t*12)%2?"rgba(255,233,138,.3)":"rgba(255,233,138,.9)";g.beginPath();g.ellipse(rd(P.x),rd(P.y-15),18,23,0,0,TAU);g.stroke()}}
/* se cuelga del dibujo de los amigos: así entra ordenado por profundidad */
var NET=N.NET,oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments);try{if(N.R&&!(N.R.stop>0))paso(M.min(.05,dt||.016));ami(M.min(.05,dt||.016))}catch(e){warn(e)}return r};
var oD=NET.draw;NET.draw=function(g,t,ents){var r=oD.apply(this,arguments);try{if(yo&&N.R&&yo.R===N.R)ents.push({y:yo.y-.5,x:yo.x,fr:{_cp:yo,x:yo.x,y:yo.y}});for(var k in FR){var c=FR[k];if(c.v)ents.push({y:c.y-.5,x:c.x,fr:{_cp:c,x:c.x,y:c.y}})}}catch(e){warn(e)}return r};
var oO=NET.drawOne;NET.drawOne=function(g,o,t){if(o&&o._cp){try{dib(g,o._cp,t,o._cp===yo?0:.94)}catch(e){warn(e)}return}return oO.apply(this,arguments)};
/* los de tus amigos: solo viaja su nombre dentro de su presencia */
var FR={},oP=NET.push;NET.push=function(o){try{if(o&&o.cp===undefined)o.cp=S().on||""}catch(e){}return oP.call(this,o)};
var tA=0;function ami(dt){var R=N.R;if(!R||!R.coop){if(tA)FR={};tA=0;return}tA+=dt;if(tA>.6||tA===dt){tA=.001;(NET.list?NET.list():[]).forEach(function(p){if(p.me)return;var k=p.id||p.n,id=p.pr&&p.pr.cp;if(typeof id!=="string"||!BY[id])id="";if(!id){delete FR[k];return}if(!FR[k]||FR[k].id!==id){var f=NET.fr[k];FR[k]=nuevo(id,f?f.x:R.P.x,f?f.y:R.P.y);FR[k].cd=1e9}})}
 for(var k in FR){var f=NET.fr[k],c=FR[k];c.v=!!(f&&!f.out);if(c.v)sigue(c,f,dt)}}

/* ================= REMATES ================= */
var RM=CO.RM=[
{id:"confeti",n:"Confeti",r:"r",c:["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"],k:"papel"},
{id:"petalos",n:"Cempasúchil",r:"r",c:["#ff9a1f","#ffc83a","#ff7a1a"],k:"petalo"},
{id:"bits",n:"Ceros y unos",r:"r",c:["#3dff7a","#a8ffc0"],k:"bit"},
{id:"burbujas",n:"Burbujas",r:"r",c:["#aef4ff","#ffc2ec"],k:"burbuja"},
{id:"corazones",n:"Puro corazón",r:"e",c:["#ff4f8b","#ff9ac0"],k:"cora"},
{id:"cohete",n:"Cohetón de feria",r:"e",c:["#ffe066","#ff4f6a","#2cf5ff"],k:"cohete"},
{id:"monedas",n:"Lluvia de monedas",r:"e",c:["#ffd23c","#fff3a8"],k:"moneda"},
{id:"calaveras",n:"Calaveritas",r:"l",c:["#ffffff","#ff4fd8"],k:"cala"},
{id:"azucar",n:"Azúcar de Reyes",r:"e",c:["#ffffff","#ff5a7a","#5ad48a"],k:"papel",temp:1}];
var RB={};RM.forEach(function(q){RB[q.id]=q});CO.RB=RB;
var PF=[],MX=130,uT=0;
function echa(q,x,y,n,esc){for(var i=0;i<n;i++){var a=q.k==="cohete"?i/n*TAU:rnd(-2.7,-.44),v=q.k==="cohete"?rnd(80,96):rnd(50,120);PF.push({k:q.k,c:q.c[i%q.c.length],x:x+rnd(-4,4),y:y-8+rnd(-4,4),vx:cs(a)*v*(esc||1),vy:sn(a)*v*(esc||1),t:0,T:q.k==="cohete"?rnd(.4,.6):rnd(.6,1),s:M.random()*9})}}
CO.echa=echa;CO.PF=PF;
var FM={bit:[["111","101","101","101","111"],["010","110","010","010","111"]],cora:[["01010","11111","11111","01110","00100"]],moneda:[["0110","1111","1111","0110"],["010","010","010","010"]],cala:[["01110","11111","10101","11111","01010"]]};
function parte(g,b,x,y){var u=b.t/b.T;g.fillStyle=b.c;if(u>.72&&fl(b.t*30)%2)return;
 if(b.k==="papel"){var w=fl(b.t*9+b.s)%3;g.fillRect(x,y,w===0?3:w===1?2:1,w===2?3:2)}
 else if(b.k==="petalo"){var z=fl(b.t*6+b.s)%2;g.fillRect(x-1,y,3,z?2:1);g.fillRect(x,y-1,2,1);g.fillStyle="#c8480e";g.fillRect(x,y+(z?2:1),1,1)}
 else if(b.k==="burbuja"){var r=2+fl(b.s)%2;g.fillRect(x-r,y-r+1,1,r*2-1);g.fillRect(x+r,y-r+1,1,r*2-1);g.fillRect(x-r+1,y-r,r*2-1,1);g.fillRect(x-r+1,y+r,r*2-1,1);g.fillStyle="#ffffff";g.fillRect(x-r+1,y-r+1,1,1)}
 else if(b.k==="cohete"){g.fillRect(x,y,2,2);g.globalAlpha=.5;g.fillRect(rd(x-b.vx*.03),rd(y-b.vy*.03),1,1);g.globalAlpha=1}
 else{var m=FM[b.k];m=m[b.k==="moneda"?fl(b.t*8+b.s)%2:fl(b.s)%m.length];if(b.k==="cora"||b.k==="cala"||b.k==="moneda"){g.fillStyle=K;m.forEach(function(l,j){for(var i=0;i<l.length;i++)if(l[i]==="1")g.fillRect(x+i-1,y+j,3,1),g.fillRect(x+i,y+j-1,1,3)});g.fillStyle=b.c}m.forEach(function(l,j){for(var i=0;i<l.length;i++)if(l[i]==="1")g.fillRect(x+i,y+j,1,1)})}}
CO.parte=parte;
CO.mueve=function(dt){for(var i=PF.length-1;i>=0;i--){var b=PF[i];b.t+=dt;if(b.t>=b.T){PF.splice(i,1);continue}b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.k==="burbuja"){b.vy=b.vy*.94-26*dt;b.vx*=.95}else if(b.k==="cohete"){b.vx*=.93;b.vy=b.vy*.93+20*dt}else{b.vx*=.97;b.vy+=(b.k==="papel"||b.k==="petalo"?130:230)*dt;if((b.k==="papel"||b.k==="petalo")&&b.vy>34)b.vy=34}}};
var AN=N.ANIM;if(AN&&AN.die){var oDi=AN.die;AN.die=function(e){try{var q=RB[S().r],R=N.R;if(q&&R&&e&&!N.S.opts.soft&&PF.length<MX&&S().rm[q.id]){var t=R.t,g=e.boss||e.mini||e.elite;if(g||t-uT>.05||t<uT){uT=t;echa(q,e.x,e.y,g?26:q.k==="cohete"?9:q.k==="papel"||q.k==="petalo"||q.k==="bit"?6:3,g?1.7:1)}}}catch(x){warn(x)}return oDi.apply(this,arguments)}}
if(N.MAP&&N.MAP.drawAnims){var oA=N.MAP.drawAnims,uD=0;N.MAP.drawAnims=function(g,t,tp){var r=oA.apply(this,arguments);if(tp&&PF.length){try{var n=performance.now()/1000,dt=M.min(.05,n-uD);uD=n;CO.mueve(dt);PF.forEach(function(b){parte(g,b,rd(b.x),rd(b.y))})}catch(e){warn(e)}}return r}}
CO.daRemate=function(id){var s=S(),n=!s.rm[id];s.rm[id]=1;if(!s.r)s.r=id;return n};
/* lienzo con el remate en acción, para las tarjetas */
CO.muestra=function(id,W,H){var c=document.createElement("canvas"),q=RB[id];c.width=W||40;c.height=H||40;c.className="cprm";c.dataset.rm=id;c.style.imageRendering="pixelated";var L=[],u=W>60?.7:.15+M.random()*1.5,t0=0,g=c.getContext("2d"),cx=c.width/2,py=rd(c.height*.72),es=M.min(1.5,c.width/60),fr=0;
 function bicho(){try{return N.enF("gelatin",fl(fr*7)%4,"",null,null)}catch(e){return null}}
 (function f(){var n=performance.now()/1000;if(c._on&&!c.isConnected)return;if(c.isConnected)c._on=1;if((!N.R||N.R.paused)&&n-t0>.045){var dt=M.min(.08,n-(t0||n));t0=n;u-=dt;fr+=dt;if(u<=0){u=2;var a=PF.length;echa(q,cx,py-4,q.k==="cala"||q.k==="moneda"||q.k==="cora"?9:20,es);L=L.concat(PF.splice(a))}var gu=PF.splice(0);PF.push.apply(PF,L);CO.mueve(dt);L=PF.splice(0);PF.push.apply(PF,gu);g.clearRect(0,0,c.width,c.height);
  if(u<1){var im=bicho(),k=c.width<60?1:1;if(im){var al=M.min(1,(1-u)*5);if(u<.1){g.fillStyle="#ffffff";g.fillRect(rd(cx-7),py-14,14,12)}else{g.globalAlpha=al;g.drawImage(im,rd(cx-im.width/2),py-im.height+2+(fl(fr*7)%2));g.globalAlpha=1}}}
  L.forEach(function(b){parte(g,b,rd(b.x),rd(b.y))})}requestAnimationFrame(f)})();return c};
})(N);
