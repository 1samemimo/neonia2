/* NEONIA · enemigos "Los Bugs" en pixel art. Cada uno: tamaño, comportamiento, dibujo por cuadro y estado (mov / aviso). */
var EN_EXTRA;var EN=(function(){"use strict";
var S=PX.S,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,K="#1b1230",W="#ffffff";
function eye(s,x,y,r,lk,col){s.ell(x,y,r,r*1.05,col||"#f4f2ff",sph(x-r*.3,y-r*.4,r*1.3,r*1.3,.35));s.ell(x+(lk||0),y+.4,r*.55,r*.62,K,flat(2),{nol:1});s.dot(x+(lk||0)-r*.3,y-r*.2,W)}
function angry(s,x1,y1,x2,y2){s.dots([x1,y1,x1+1,y1+1,x2,y2,x2-1,y2+1],K)}
function bang(s,x,y){s.rect(x,y,2,4,"#ff3d4d",flat(3));s.rect(x,y+5,2,2,"#ff3d4d",flat(3))}
var E={};
/* 1 · Bitito: perseguidor básico que avanza a saltitos */
E.bitito={n:"Bitito",beh:"Perseguidor: avanza a saltitos hacia ti.",tipo:"Común",w:20,h:20,pal:{b:"#ff3db8",g:"#2cf5ff"},
 draw:function(s,f){var q=[[7.4,4.8,1.6],[6.6,5.6,.4],[5.8,6.6,-2],[6.6,5.6,.4]][f%4],y=12+q[2];
  if(f%4!==2)s.dots([6,17,7,17,12,17,13,17],"b",1);s.ell(10,y,q[0],q[1],"b",sph(8,y-3,q[0]*1.3,q[1]*1.3,.1));eye(s,11,y-1,2.7,1);s.dots([5,y-4,4,y-3,15,y+2],"g",3,1);s.dots([9,y+3,10,y+3],K)}};
/* 2 · Bitito veloz: pequeño, rapidísimo y frágil */
E.veloz={n:"Chispín",beh:"Rápido y frágil: llega en grupitos.",tipo:"Común",w:18,h:16,pal:{b:"#ffd23c",t:"#fff7b0"},
 draw:function(s,f){var y=8+(f%2?-1:0);s.dots([1,y,2,y,0,y+2,1,y+2,3,y+4],"t",3,1);s.ell(9,y,5.2,4.4,"b",sph(7,y-2,6,5,.1));angry(s,8,y-3,13,y-3);s.dots([9,y-1,12,y-1,9,y,12,y],K);s.dot(9,y-1,W).dot(12,y-1,W);
  var l=f%2;s.cap(7,y+4,6-l,14,.8,"b",1);s.cap(11,y+4,12+l,14,.8,"b",1)}};
/* 3 · Zumbi: dron insecto que llega en enjambres en ondas */
E.zumbi={n:"Zumbi",beh:"Enjambre: cruza la pantalla en ondas.",tipo:"Común",w:22,h:18,pal:{b:"#59e05a",s:"#1f6b3a",wg:"#d8f4ff"},
 draw:function(s,f){var up=f%2===0;if(up){s.ell(8,4,3.4,2.4,"wg",sph(7,3,4,3,.4),{nol:1});s.ell(12,4,3,2.2,"wg",sph(11,3,4,3,.4),{nol:1})}
  s.ell(9,10,5,3.8,"b",sph(7,8,6,5,.1));s.dots([7,8,7,9,7,10,7,11,10,8,10,9,10,10,10,11],"s",2);s.ell(15,9,3,2.8,"b",sph(14,8,3.4,3.4,.2));s.dot(16,8,"#ff3d4d",3).dot(17,8,"#ff3d4d",2);s.dots([3,11,2,12],"#ffd23c",3);s.cap(16,6,18,2,.4,"s",2);
  if(!up){s.ell(8,8,3.6,1.6,"wg",sph(7,7,4,2,.4),{nol:1})}}};
/* 4 · Cubo tanque: lento, blindado por delante */
E.tanque={n:"Cubo Tanque",beh:"Blindado: el escudo frontal bloquea; pégale por los lados.",tipo:"Pesado",w:28,h:28,pal:{m:"#7f8bb0",sh:"#2cf5ff",r:"#ff3d4d",d:"#3a4060"},
 draw:function(s,f){var y=f%2;s.cap(9,22,8+(f%2?1:-1),26,1.4,"d",1);s.cap(17,22,18+(f%2?-1:1),26,1.4,"d",1);
  s.rect(4,5+y,18,17,"m",cyl(12,10,5,22));s.rect(4,5+y,18,2,"m",3,{on:1});s.dots([6,8+y,19,8+y,6,19+y,19,19+y],"m",4);s.rect(12,11+y,8,2,"r",function(x){return x>17?4:3});s.dot(16,11+y,W);
  s.rect(23,6+y,3,15,"sh",function(x,yy){return(yy+f)%3<1?4:3},{nol:1})}};
/* 5 · Escupín: se detiene, avisa brillando y escupe */
E.escupin={n:"Escupín",beh:"Tirador: se detiene, brilla y escupe una bola lenta.",tipo:"Tirador",w:24,h:22,pal:{sh:"#ff9a4d",b:"#9b5cff",gl:"#d6ff3d"},
 draw:function(s,f,st){s.ell(12,17,9,3.2,"b",sph(10,15,9,4,.1));s.ell(9,11,6.4,6.4,"sh",sph(7,8,7,7,.1));s.dots([9,9,10,10,10,11,9,12,8,11,8,10,11,8,12,9],"sh",0);
  s.ell(19,13,3.2,3.4,"b",sph(18,12,3.6,3.6,.2));s.cap(20,10,20,6,.6,"b",2);s.dot(20,5,"gl",3);var t=st==="tele";s.ell(22.5,13,1.6,1.8,t?"gl":"b",t?flat(4):flat(1));s.dot(18,12,K).dot(17,12,W);
  if(t){bang(s,2,0);s.dots([23,10,24,16],"gl",4,1)}}};
/* 6 · Embestidor: rasca el suelo, marca su línea y embiste */
E.embestidor={n:"Embestidor",beh:"Embiste: rasca el suelo, marca una línea roja y carga.",tipo:"Cargador",w:28,h:22,pal:{r:"#ff4f5e",d:"#7a1f3a",h:"#f4f0ff"},
 draw:function(s,f,st){var t=st==="tele",l=t?0:f%2;s.cap(8,16,7+l,20,1.3,"d",1);s.cap(12,16,13-l,20,1.3,"d",1);s.cap(16,16,15+l,20,1.3,"d",1);s.cap(19,16,20-l,20,1.3,"d",1);
  s.ell(13,12,8.4,5.6,"r",sph(11,9,9,7,.1));s.ell(21,11,4.6,4.2,"r",sph(20,9,5,5,.15));s.poly([23,8,27,3,25,11],"h",sph(25,6,3,4,.2));s.rect(9,8,6,1,"r",4,{on:1});
  s.dot(21,10,t?"#fff36b":"#ffd23c",t?4:3).dot(22,10,K);angry(s,20,8,23,8);if(t){s.ell(3,18,2.4,1.8,"#c9c2e8",sph(2,17,3,2,.3),{nol:1});s.ell(6,19,1.6,1.2,"#c9c2e8",sph(5,18,2,2,.3),{nol:1});bang(s,13,0)}}};
/* 7 · Bomba chillona: corre hacia ti, parpadea y explota */
E.bomba={n:"Bomba Chillona",beh:"Explota cerca de ti: parpadea rojo y marca un círculo.",tipo:"Explosivo",w:20,h:22,pal:{k:"#3b3557",r:"#ff3d4d",fz:"#c8a070"},
 draw:function(s,f,st){var t=st==="tele"&&f%2===1,y=f%2;s.cap(7,18,6,21-y,.9,"k",1);s.cap(13,18,14,20+y,.9,"k",1);s.ell(10,13,7,7,t?"r":"k",sph(8,10,8,8,.15));s.dots([6,9,7,8],t?"r":"k",4);
  s.cap(11,6,13,2,.6,"fz",2);s.dot(14,1,"#ffd23c",4,1).dot(13,0,"#ff9a1f",3,1).dot(15,1,"#ff9a1f",3,1);angry(s,7,11,14,11);s.dots([8,13,13,13],W);s.dots([9,16,10,16,11,16,12,16],W);s.dots([9,17,12,17],"#ff8fa0")}};
/* 8 · Gelatín: al morir se divide en dos */
E.gelatin={n:"Gelatín",beh:"Se divide: al morir suelta dos gelatinitas.",tipo:"Divisor",w:22,h:20,pal:{j:"#2ee6c8",c:"#118a8a"},
 draw:function(s,f){var q=[[8,5,1],[7.2,6,0],[6.6,6.8,-1],[7.2,6,0]][f%4],y=12+q[2];s.ell(11,y,q[0],q[1],"j",sph(9,y-3,q[0]*1.3,q[1]*1.3,.25));s.rect(9,y-1,4,3,"c",2,{on:1});s.dots([6,y-3,7,y-4,8,y-4],"j",4);s.dots([8,y-2,14,y-2],K);s.dots([10,y+2,11,y+3,12,y+2],K)}};
E.mini={n:"Gelatinita",beh:"Mitad de un Gelatín.",tipo:"Divisor",w:12,h:12,pal:{j:"#2ee6c8"},
 draw:function(s,f){var y=7+(f%2?-1:0);s.ell(6,y,4.2,3.4,"j",sph(5,y-2,5,4,.25));s.dots([4,y-1,8,y-1],K)}};
/* 9 · Fantasmín: se teletransporta; solo se le pega cuando es visible */
E.fantasmin={n:"Fantasmín",beh:"Se teletransporta cerca de ti; solo le pegas cuando es visible.",tipo:"Escurridizo",w:20,h:22,pal:{g:"#d9c8ff",p:"#ff3db8"},
 draw:function(s,f,st){var w=f%2;s.ell(10,9,6.4,6.4,"g",sph(8,6,7,7,.25));s.rect(4,9,13,7,"g",sph(8,6,7,10,.25));for(var i=0;i<4;i++)s.ell(5.5+i*3+(w?1:0),16,1.6,1.6,"g",sph(5+i*3,15,2,2,.25));
  s.ell(8,9,1.3,2,K,flat(2),{nol:1});s.ell(13,9,1.3,2,K,flat(2),{nol:1});s.dots([8,8,13,8],"#ff8fe0");s.dots([3,6,16,12,2,13],"p",3,1);
  if(st==="tele"){for(var j=0;j<s.m.length;j++)if(s.m[j]&&(j+f)%2)s.m[j]=undefined}}};
/* 10 · Curita: dron médico que cura a los demás y huye de ti */
E.curita={n:"Curita",beh:"Apoyo: cura a los bugs cercanos y huye. Va primero.",tipo:"Apoyo",w:22,h:22,pal:{w:"#f4f0ff",x:"#ff4f8b",pr:"#8ff0ff"},
 draw:function(s,f){var y=f%2;s.cap(11,5,11,8,.6,"pr",2);var a=f%2?[5,4,17,4]:[7,4,15,4];s.cap(a[0],a[1],a[2],a[3],.7,"pr",3,{nol:1});
  s.ell(11,13+y,6.6,6,"w",sph(9,10+y,7,7,.25));s.rect(10,9+y,2,7,"x",3);s.rect(8,11+y,6,2,"x",3);s.dots([8,15+y,14,15+y],K);s.ell(11,19.5+y,2,.8,"pr",flat(3),{nol:1})}};
/* 11 · Nido: fijo, suelta Bititos hasta que lo rompes */
E.nido={n:"Nido",beh:"Generador: fijo, suelta Bititos hasta que lo rompes.",tipo:"Generador",w:30,h:30,pal:{n:"#4a2a6e",cr:"#ff3db8",b:"#2a1d3a"},
 draw:function(s,f){s.ell(15,26,11,3,"b",flat(1));s.ell(15,15,9,11,"n",sph(12,10,10,12,.1));var gl=f%2?4:3;s.dots([12,8,13,9,13,10,14,11,15,12,16,13,17,12,18,11,11,16,12,17,13,18,18,18,19,19],"cr",gl,1);s.ell(15,16,2.6,2.6,"cr",flat(gl),{nol:1});s.dot(14,15,W)}};
/* 12 · Antenita: da escudo a los bugs cercanos */
E.antenita={n:"Antenita",beh:"Apoyo: pone escudo a los bugs cercanos.",tipo:"Apoyo",w:22,h:24,pal:{a:"#3a7bff",y:"#ffd23c",r:"#8ff0ff"},
 draw:function(s,f){var y=f%2;s.cap(9,20,8,23,1,"a",1);s.cap(13,20,14,23,1,"a",1);s.ell(11,16,6,5.6,"a",sph(9,13,6.6,6.6,.15));s.cap(11,11,11,4,.6,"a",1);s.ell(11,3.6,2.2,2.2,"y",sph(10,3,2.4,2.4,.3));
  var r=2+(f%3)*2.4;for(var i=0;i<12;i++){var t=i/12*Math.PI*2;s.dot(11+Math.cos(t)*(r+2),3.6+Math.sin(t)*(r+2)*.7,"r",3,1)}eye(s,11,16,2.2)}};
/* 13 · Topo cable: viaja bajo tierra y sale de golpe */
E.topo={n:"Topo Cable",beh:"Excavador: viaja bajo el suelo y sale de golpe bajo tus pies.",tipo:"Emboscada",w:24,h:20,pal:{m:"#6b5a8a",n:"#ff8fb0",g:"#2cf5ff",d:"#2a1d33",c:"#ff9a1f"},
 draw:function(s,f,st){var h=[0,4,8,4][f%4];s.ell(12,16,9,2.6,"d",flat(2));if(h){s.ell(12,16-h*.7,5.4,Math.min(5.4,h*.8),"m",sph(10,13-h*.6,6,6,.15),{clip:function(x,y){return y<16}});
  if(h>4){s.ell(12,10,3.2,1.6,"g",flat(3));s.dot(11,10,W);s.ell(15.5,12.6,1.6,1.2,"n",flat(2));s.dots([7,12,8,13,17,11],"c",3)}}
  else{s.dots([8,14,10,13,14,13,16,14],"#8a7a6a",2)}}};
/* 14 · Pulpo wifi: lanza manotazos en arco a media distancia */
E.pulpo={n:"Pulpo Wifi",beh:"Cuerpo a cuerpo: lanza un manotazo en arco que avisa con ondas.",tipo:"Luchador",w:26,h:24,pal:{p:"#9b5cff",i:"#ff8fe0",w:"#2cf5ff"},
 draw:function(s,f,st){var sw=[0,1,0,-1][f%4];for(var i=0;i<4;i++){var x=6+i*4.6;s.cap(x,16,x+sw*(i%2?1:-1)-1+i*.4,22,1.3,"p",cyl(x,1.6,16,23,-.1))}
  s.ell(13,11,7.4,6.6,"p",sph(11,8,8,7.5,.15));s.dots([9,13,17,13],"i",3);s.ell(10,11,1.2,1.6,K,flat(2),{nol:1});s.ell(15,11,1.2,1.6,K,flat(2),{nol:1});s.dots([10,10,15,10],W);
  var n=st==="tele"?3:1+f%3;for(var a=0;a<n;a++){var r=2+a*2;for(var k=-2;k<=2;k++){var t=-Math.PI/2+k*.35;s.dot(13+Math.cos(t)*r,3+Math.sin(t)*r+2,"w",3,1)}}}};
/* 15 · Piñatín: huye con premios; si lo alcanzas suelta dulces */
E.pinatin={n:"Piñatín",beh:"Premio: huye de ti; si lo rompes suelta dulces y chips.",tipo:"Tesoro",w:24,h:24,pal:{c:"#ff4fd8",a:"#ffd23c",b:"#2cf5ff",g:"#3dff7a",o:"#ff9a1f",v:"#9b5cff"},
 draw:function(s,f){var c=["a","b","g","o","v"],cx=12,cy=11;for(var i=0;i<5;i++){var t=-Math.PI/2+i*Math.PI*2/5+(f%2)*.08,x=cx+Math.cos(t)*9,y=cy+Math.sin(t)*9,px=-Math.sin(t)*2.4,py=Math.cos(t)*2.4;
   s.poly([cx+Math.cos(t)*3+px,cy+Math.sin(t)*3+py,x,y,cx+Math.cos(t)*3-px,cy+Math.sin(t)*3-py],c[i],sph(cx-3,cy-3,12,12,.2));s.dot(x+Math.cos(t),y+Math.sin(t),c[(i+2)%5],3,1)}
  s.ell(cx,cy,4.6,4.6,"c",sph(cx-1.5,cy-1.5,5,5,.2));s.dots([10,10,14,10],K);s.dots([11,13,12,13,13,13],K);var l=f%2;s.cap(9,15,8-l,22,.8,"v",1);s.cap(15,15,16+l,22,.8,"v",1)}};
/* 16 · Imán malo: roba tus gemas de experiencia */
E.iman={n:"Imán Malo",beh:"Ladrón: jala tus gemas de experiencia y se las come.",tipo:"Ladrón",w:22,h:22,pal:{r:"#ff3d4d",m:"#d8dff0",y:"#ffd23c"},
 draw:function(s,f){var y=f%2;s.cap(6,5,6,13,2.2,"r",cyl(6,2.4,5,13));s.cap(16,5,16,13,2.2,"r",cyl(16,2.4,5,13));s.ell(11,14,7.2,5.4,"r",sph(9,12,8,6,.1),{clip:function(x,yy){return yy>12||Math.abs(x-11)>3}});
  s.rect(4,3,5,3,"m",3);s.rect(14,3,5,3,"m",3);eye(s,9,15,1.6,1);eye(s,13.5,15,1.6,1);if(f%2){s.dots([10,4,11,3,12,5],"y",4,1)}s.cap(8,19,7,21+y,.8,"r",1);s.cap(14,19,15,21-y,.8,"r",1)}};

/* ---------- Mishis del chat (esbirros de MiaWhikini) ---------- */
function mishi(s,f,body,eyeC){var y=12+(f%2?-1:0);s.ell(10,y,6.6,5.6,body,sph(8,y-3,7,6.5,.15));s.poly([4.5,y-3,5,y-10,9,y-5],body,sph(6,y-7,3,4,.15));s.poly([11,y-5,15,y-10,15.5,y-3],body,sph(14,y-7,3,4,.15));s.dots([6,y-7,14,y-7],"#ffb8c9",2);
 s.dots([7,y,7,y+1,13,y,13,y+1],eyeC||K);s.dots([9,y+2,10,y+3,11,y+2],K);s.dots([2,y+1,3,y+2,17,y+1,16,y+2],"#c8c6d8",3,1);s.cap(15,y+3,19,y-1+(f%2),1,body,sph(17,y,2,3,.1));s.ell(7,17.6,1.6,1,body,1);s.ell(13,17.6,1.6,1,body,1)}
E.mmod={n:"Mishi Mod",beh:"Moderador: levanta su martillo (aviso) y te «banea»: te aturde 1 s si te pega.",tipo:"Esbirro",w:22,h:20,pal:{b:"#59e08a",h:"#8a8fb0",w:"#c8a070"},
 draw:function(s,f,st){var t=st==="tele";mishi(s,f,"b");if(t){s.cap(18,10,19,2,.6,"w",2);s.rect(16,0,6,3,"h",cyl(19,3,0,3));s.rect(1,1,2,4,"#ff3d4d",flat(3));s.rect(1,6,2,2,"#ff3d4d",flat(3))}else{s.cap(17,12,20,7,.6,"w",2);s.rect(18,4,6,3,"h",cyl(21,3,4,7))}}};
E.msub={n:"Mishi Sub",beh:"Suscriptor: le pone escudo de corazones a MiaWhikini mientras viva.",tipo:"Esbirro",w:20,h:20,pal:{b:"#b28cff",st:"#ffd23c"},
 draw:function(s,f){mishi(s,f,"b");var y=12+(f%2?-1:0);s.dots([10,y-4,9,y-3,10,y-3,11,y-3,10,y-2],"st",3);if(f%2)s.dots([17,2,18,1,19,2,18,3],"#ff6fa8",3,1)}};
E.mlurk={n:"Mishi Lurker",beh:"Mirón: invisible; solo se ven sus ojos hasta que está junto a ti.",tipo:"Esbirro",w:20,h:20,pal:{b:"#3a3450"},
 draw:function(s,f,st){mishi(s,f,"b","#ffd23c");if(st!=="tele"){for(var j=0;j<s.m.length;j++)if(s.m[j]&&s.c[j]!=="#ffd23c"&&(j+f)%3)s.m[j]=undefined}}};

/* ========== NUEVOS BUGS EXCLUSIVOS POR STAGE ========== */
/* Barrio Neón */
E.cono={n:"Cono Loco",st:"Barrio Neón",beh:"Rebotador: rebota en diagonal por toda la pantalla y nunca se detiene.",av:"Deja una estela naranja que marca su rumbo.",tipo:"Rebotador",w:18,h:22,pal:{o:"#ff7a1f",w:"#f4f0ff",k:"#3a2a33"},
 draw:function(s,f){var y=f%2;s.rect(2,18-y,14,3,"k",cyl(9,7,18,21));s.poly([5,18-y,9,2-y,13,18-y],"o",sph(8,8,6,10,.15));s.rect(6,8-y,6,2,"w",3,{on:1});s.rect(5,13-y,8,2,"w",3,{on:1});s.dots([7,11-y,10,11-y],K);angry(s,6,10-y,11,10-y)}};
E.rata={n:"Rata Neón",st:"Barrio Neón",beh:"Carroñera: roba chips y corazones del piso y huye; si la atrapas, suelta el doble.",av:"Chilla y voltea a ver el objeto antes de ir por él.",tipo:"Ladrona",w:26,h:16,pal:{r:"#8a7aa8",t:"#ff4fd8",n:"#ffb8c9",c:"#ffd23c"},
 draw:function(s,f){var l=f%2;s.cap(2,10,8,11,.7,"t",3,{nol:1});s.ell(13,10,7,4,"r",sph(11,8,8,5,.1));s.ell(20,9,3.6,3,"r",sph(19,8,4,3,.15));s.ell(17,6,1.8,1.8,"r",sph(16.5,5.5,2,2,.2));s.dot(17,6,"n",2);s.dot(23.6,9,"n",3);s.dot(21,8,K);s.dots([22,11,24,11],"#ffffff",3);
  s.cap(10,13,9-l,15,.7,"r",1);s.cap(16,13,17+l,15,.7,"r",1);if(f%4<2){s.ell(25,11,1.4,1.4,"c",sph(24.6,10.6,2,2,.3))}}};
E.letrero={n:"Letrero Mordelón",st:"Barrio Neón",beh:"Imitador: parece un letrero del escenario y muerde cuando pasas cerca.",av:"Sus letras parpadean un instante antes de morder.",tipo:"Emboscada",w:28,h:24,pal:{b:"#1b1630",n:"#ff4fd8",t:"#f4f0ff",c:"#2cf5ff"},
 draw:function(s,f,st){var o=st==="tele"?(f%2?5:3):0;s.rect(4,2,20,10-o/2,"b",flat(2));s.rect(4,2,20,1,"n",flat(3));s.rect(4,11-o/2,20,1,"n",flat(3));s.rect(4,2,1,10-o/2,"n",flat(3));s.rect(23,2,1,10-o/2,"n",flat(3));
  if(!o){s.dots([7,5,7,6,7,7,8,5,9,5,9,6,9,7,11,5,11,6,11,7,12,6,13,5,13,6,13,7,15,5,16,5,17,5,16,6,16,7,19,5,19,6,19,7,20,6,21,5,21,6,21,7],"c",3,1)}
  else{s.rect(4,12,20,o+2,"b",flat(1));for(var i=0;i<5;i++){s.poly([6+i*4,12-o/2,8+i*4,12-o/2,7+i*4,15-o/2],"t",3);s.poly([6+i*4,14+o/2,8+i*4,14+o/2,7+i*4,11+o/2],"t",3)}s.dots([8,5,19,5],"#ff3d4d",4,1)}
  s.rect(9,16+o/2,2,6-o/2,"#4a4a6e",2);s.rect(17,16+o/2,2,6-o/2,"#4a4a6e",2)}};
/* Tianguis Nocturno */
E.globo={n:"Globo Pícaro",st:"Tianguis Nocturno",beh:"Flota hacia ti; al reventar suelta 8 dulces en estrella.",av:"Se infla y se pone rojo un segundo antes de reventar.",tipo:"Explosivo",w:18,h:26,pal:{g:"#ff4fd8",r:"#ff3d4d",s:"#c8c0e0"},
 draw:function(s,f,st){var t=st==="tele",r=t?7:6,y=9+(f%2?-1:0);s.cap(9,y+r,8+(f%2),25,.4,"s",2,{nol:1});s.ell(9,y,r,r+1,t?"r":"g",sph(7,y-3,r+1,r+2,.2));s.dots([6,y-4,7,y-5],t?"r":"g",4);s.dots([7,y,11,y],K);s.dots([8,y+3,9,y+3,10,y+3],K);s.poly([8,y+r+1,10,y+r+1,9,y+r+2],t?"r":"g",1)}};
E.carta={n:"Carta Brava",st:"Tianguis Nocturno",beh:"Cambiante: cada 3 s se voltea y cambia de ataque según su dibujo (sol dispara, luna se esconde, corazón cura a los demás).",av:"Gira sobre sí misma antes de cambiar.",tipo:"Cambiante",w:22,h:28,pal:{p:"#f4ecd6",b:"#c0407a",y:"#ffd23c",m:"#9b5cff",h:"#ff4f5e"},
 draw:function(s,f){var k=f%4,w=k===3?3:9;s.rect(11-w,3,w*2,22,"p",sph(8,8,10,14,.3));s.rect(11-w,3,w*2,1,"b",2);s.rect(11-w,24,w*2,1,"b",2);s.rect(11-w,3,1,22,"b",2);s.rect(10+w,3,1,22,"b",2);if(k===3)return;
  if(k===0){s.ell(11,12,4,4,"y",sph(10,11,4,4,.2));for(var i=0;i<8;i++){var a=i/8*Math.PI*2;s.dot(11+Math.cos(a)*6,12+Math.sin(a)*6,"y",3)}}else if(k===1){s.ell(11,12,5,5,"m",sph(10,11,5,5,.1));s.ell(13,10.6,4.4,4.4,"p",flat(2))}else{heart(s,11,11,"#ff4f5e")}
  s.dots([8,19,14,19],K);angry(s,7,18,14,18);s.dots([10,21,11,21,12,21],K)}};
function heart(s,x,y,c){s.dots([x-1,y-1,x+1,y-1,x-2,y,x-1,y,x,y,x+1,y,x+2,y,x-1,y+1,x,y+1,x+1,y+1,x,y+2],c,2);s.dot(x-1,y-1,c,4)}
E.jarrito={n:"Jarrito Loco",st:"Tianguis Nocturno",beh:"Rocía agua de jamaica en cono; deja charcos resbalosos.",av:"Se inclina y burbujea antes de rociar.",tipo:"Tirador",w:24,h:22,pal:{j:"#c8683a",d:"#8a3a2a",a:"#c0306a",w:"#f4f0ff"},
 draw:function(s,f,st){var t=st==="tele",tl=t?-2:0;s.ell(10,14,7,6.6,"j",sph(8,11,8,8,.1));s.rect(7,4+tl*.5,6,4,"j",cyl(10,3,4,8));s.cap(17,10,19,7,1.2,"j",2);s.dots([6,14,8,15,10,14,12,15,14,14],"w",3);s.dots([8,11,12,11],K);s.dots([9,13,10,13,11,13],"d",1);
  if(t){s.dots([8,2,10,1,12,2],"a",3,1)}if(f%2&&!t){for(var i=0;i<4;i++)s.dot(20+i,6-i*.5,"a",3,1)}}};
/* Azoteas */
E.paloma={n:"Paloma Glitch",st:"Azoteas",beh:"Llegan en V y se lanzan en picada sobre ti.",av:"Su sombra aparece en el piso antes de caer.",tipo:"En picada",w:24,h:18,pal:{g:"#9aa0b8",n:"#3dff7a",p:"#ff4fd8",o:"#ff9a4d"},
 draw:function(s,f){var up=f%2===0;s.ell(11,10,6,4,"g",sph(9,8,7,5,.15));s.ell(17,8,3,2.8,"g",sph(16,7,3,3,.2));s.dots([16,10,17,10,15,9],"n",3);s.dots([16,11,17,11],"p",3);s.dot(18,7,K);s.poly([20,8,22.6,8.6,20,9.4],"o",3);s.cap(5,11,1,12,1,"g",1);
  if(up)s.poly([8,8,12,1,14,8],"g",sph(11,4,4,5,.2));else s.poly([7,10,12,15,14,10],"g",sph(11,12,4,4,0))}};
E.tinacoE={n:"Tinaco Gruñón",st:"Azoteas",beh:"Se queda quieto hasta que te pones en línea con él; entonces rueda a toda velocidad.",av:"Se inclina y gruñe; marca una franja en el piso.",tipo:"Rodador",w:22,h:28,pal:{t:"#2a2a3a",l:"#3a3a52",b:"#5a5a7a"},
 draw:function(s,f,st){var t=st==="tele";s.ell(11,15,8.4,10,"t",cyl(9,9,5,25,.1));s.ell(11,6,7,2.6,"l",sph(9,5,8,3,.2));for(var i=0;i<3;i++)s.rect(3,10+i*5,16,1,"t",3,{on:1});s.ell(8,15,2,2,t?"#ff3d4d":"#ffd23c",flat(3));s.ell(14,15,2,2,t?"#ff3d4d":"#ffd23c",flat(3));s.dots([8,15,14,15],K);s.rect(7,20,8,1,"#8a8fb0",3);if(t){s.dots([1,22,0,24,21,22,22,24],"#c9c2e8",3,1)}}};
E.sabana={n:"Sábana Traviesa",st:"Azoteas",beh:"Atrapadora: te envuelve y te deja quieto 2 s (machaca botones para zafarte).",av:"Se estira hacia ti y su sombra se agranda.",tipo:"Atrapadora",w:24,h:26,pal:{w:"#eef2ff",p:"#ff9ac0",c:"#c8a070"},
 draw:function(s,f,st){var w=f%2,t=st==="tele";s.poly([4,6,20,6,22+(t?2:0),22,18,20+w,14,23,10,20+w,6,23,2-(t?2:0),22],"w",sph(9,9,12,14,.3));s.rect(10,3,4,4,"c",cyl(12,2,3,7));s.dots([7,9,9,9,7,12,9,12,15,10,17,10,15,13,17,13],"p",2);s.ell(9,14,1.2,1.6,K,flat(2),{nol:1});s.ell(15,14,1.2,1.6,K,flat(2),{nol:1})}};
/* Metro Glitch */
E.torniquete={n:"Torniquete",st:"Metro Glitch",beh:"Fijo: sus brazos giran y golpean; cada golpe que le das lo hace girar más rápido.",av:"Las flechas de su base cambian a rojo cuando acelera.",tipo:"Obstáculo",w:28,h:28,pal:{m:"#9aa6c4",b:"#3a4468",g:"#3dff7a",r:"#ff3d4d"},
 draw:function(s,f,st){s.rect(9,16,10,11,"b",cyl(14,5,16,27));s.ell(14,14,3,3,"m",sph(13,13,3,3,.2));for(var i=0;i<3;i++){var a=f*.5+i*Math.PI*2/3,ex=14+Math.cos(a)*11,ey=14+Math.sin(a)*3;s.cap(14,14,ex,ey,1.1,"m",Math.sin(a)>0?flat(3):flat(1))}s.dots([12,20,13,21,12,22,16,20,15,21,16,22],st==="tele"?"r":"g",3,1)}};
E.boleto={n:"Boleto Filoso",st:"Metro Glitch",beh:"Cortador: se lanza en línea recta muy rápido, se detiene, apunta y repite.",av:"Una línea blanca marca hacia dónde va a cortar.",tipo:"Cortador",w:22,h:14,pal:{p:"#ff9a4d",w:"#fff3c8"},
 draw:function(s,f,st){s.poly([2,4,20,2,21,10,3,12],"p",sph(8,5,12,8,.25));s.rect(5,5,12,1,"w",3,{on:1});s.dots([14,7,15,7,16,7],"#7a3a2a");angry(s,7,7,12,7);s.dots([8,8,11,8],K);if(st==="tele"){for(var x=0;x<22;x+=3)s.dot(x,13,"#ffffff",4,1)}}};
E.vagon={n:"Vagoncito",st:"Metro Glitch",beh:"Patrullero: recorre un circuito y deja vías; si te cruzas en su camino, te atropella.",av:"Sus faros se prenden y suena el silbato.",tipo:"Patrullero",w:30,h:20,pal:{t:"#20c9a6",o:"#ff9a4d",g:"#1c2a44",y:"#ffd23c",k:"#3a3a52"},
 draw:function(s,f,st){s.rect(3,4,24,12,"t",cyl(15,12,4,16));s.rect(3,9,24,2,"o",3,{on:1});s.rect(6,5,6,4,"g",2);s.rect(14,5,6,4,"g",2);s.rect(22,5,4,4,"g",2);s.dots([7,6,15,6],"#8ab8ff",4);s.ell(27,12,1.4,1.4,"y",flat(st==="tele"||f%2?4:2));s.ell(8,17,2.2,2.2,"k",sph(7,16,2.5,2.5));s.ell(22,17,2.2,2.2,"k",sph(21,16,2.5,2.5));s.dots([8,17,22,17],"#9aa6c4",3)}};
/* La Nube */
E.cursor={n:"Cursor Rebelde",st:"La Nube",beh:"Hace clic y te arrastra hacia él mientras lo mantiene.",av:"Hace doble clic (dos destellos) antes de jalarte.",tipo:"Arrastrador",w:18,h:22,pal:{w:"#f4f0ff",c:"#2cf5ff"},
 draw:function(s,f,st){var d=st==="tele"&&f%2?1:0;s.poly([3,2,3,17,7,13,10,20,13,19,10,12,15,12],"w",sph(5,6,8,10,.3));s.dots([5,8,7,10],K);s.dots([5,11,6,12,7,11],K);if(d){s.dots([14,3,16,1,16,5,1,1],"c",4,1)}}};
E.popup={n:"Pop-up",st:"La Nube",beh:"Estorbo: aparece frente a ti y te tapa la vista; ciérralo pegándole en la X.",av:"Suena un «ding» y parpadea antes de abrirse.",tipo:"Estorbo",w:30,h:24,pal:{w:"#e8e4ff",b:"#3a7bff",r:"#ff3d4d"},
 draw:function(s,f){s.rect(2,3,26,19,"w",flat(3));s.rect(2,3,26,4,"b",flat(2));s.rect(23,4,4,2,"r",flat(3));s.dots([6,10,7,11,8,10],K);s.dots([21,10,22,11,23,10],K);s.rect(9,14,12,2,"#c9c2e8",2);s.dots([12,15,13,15,14,15,15,15,16,15,17,15],f%2?"r":"#5a5070",3)}};
E.spam={n:"Spam",st:"La Nube",beh:"Replicador: cada 4 s hace una copia de sí mismo; si no lo paras, llena la pantalla.",av:"Tiembla y le sale un «+1» antes de copiarse.",tipo:"Replicador",w:16,h:14,pal:{w:"#f4f0ff",y:"#ffd23c"},
 draw:function(s,f,st){var y=f%2;s.rect(2,3-y,12,9,"w",sph(6,4,8,8,.3));s.poly([2,3-y,8,8-y,14,3-y],"#c9c2e8",2);s.dots([6,9-y,10,9-y],K);if(st==="tele"){s.dots([12,0,13,0,14,0,13,-1,13,1],"y",4,1)}}};
E.disco={n:"Disco Rayado",st:"La Nube",beh:"Torreta: gira y dispara rayos arcoíris en espiral.",av:"Brilla en el color del rayo que viene.",tipo:"Torreta",w:24,h:24,pal:{c:"#d8dce8"},
 draw:function(s,f){var cols=["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a"];s.ell(12,12,10,10,"c",sph(9,9,11,11,.2));for(var i=0;i<4;i++){var a=f*.6+i*Math.PI/2;s.cap(12,12,12+Math.cos(a)*9,12+Math.sin(a)*9,1,cols[i],3,{on:1,nocast:1})}s.ell(12,12,2.6,2.6,"#2a2140",flat(2));s.dot(12,12,"#d8dce8")}};
/* Cualquier stage después del minuto 6 */
E.traga={n:"Tragabits",st:"Todos (min 6+)",beh:"Se come a otros bugs y crece; con 5 bocados se vuelve élite. Mátalo antes de que coma.",av:"Abre la boca y jala a los bugs cercanos.",tipo:"Devorador",w:28,h:26,pal:{p:"#7a3cff",m:"#ff4f8b",t:"#f4f0ff"},
 draw:function(s,f,st){var o=f%2?4:1;s.ell(14,14,11,9.6,"p",sph(11,10,12,11,.1));s.ell(16,17,7,o,"#2a1030",flat(2),{nol:1});for(var i=0;i<4;i++){s.dot(11+i*2.4,17-o+1,"t",3);s.dot(12+i*2.4,17+o-1,"t",3)}s.ell(16,17.6,3,Math.max(.6,o-1.6),"m",flat(2),{nol:1});s.ell(11,9,2.2,2.2,"#f4f0ff",flat(3));s.ell(18,8,2.2,2.2,"#f4f0ff",flat(3));s.dots([11,9,18,8],K);
  if(st==="tele"){s.dots([2,14,4,12,3,18,26,8,27,12],"#c8a0ff",3,1)}}};
EN_EXTRA=["cono","rata","letrero","globo","carta","jarrito","paloma","tinacoE","sabana","torniquete","boleto","vagon","cursor","popup","spam","disco","traga"];
/* ---------- ÉLITES (más grandes, con mutaciones) ---------- */
var EL={};
EL.megaEmb={n:"Mega Embestidor",base:"embestidor",k:1.6,beh:"Élite: embiste 3 veces seguidas y suelta púas a los lados. Al 50 % se pone rojo y acelera.",extra:function(s,f){s.rect(9,9,6,2,"#c9c2e8",3);s.dots([7,8,11,7,15,8],"#ffd23c",4)}};
EL.reina={n:"Reina Zumbi",base:"zumbi",k:1.7,beh:"Élite: invoca enjambres en círculo y dispara aguijones en abanico.",extra:function(s,f){s.dots([14,3,15,2,16,3,17,2,18,3],"#ffd23c",3);s.dot(16,2,"#ff4fd8",3)}};
EL.fortaleza={n:"Cubo Fortaleza",base:"tanque",k:1.5,beh:"Élite: escudo que gira contigo y torretas que disparan en espiral.",extra:function(s,f){s.rect(10,1,6,4,"#5a6488",2);s.rect(15,2,5,1,"#5a6488",3);s.dot(20,2,"#ff3d4d",4)}};
EL.gelaton={n:"Gelatón",base:"gelatin",k:1.8,beh:"Élite: al morir se divide en 4 Gelatines que se vuelven a dividir.",extra:function(s,f){s.ell(8,11,1.6,1.4,"#118a8a",2,{on:1});s.ell(14,13,1.4,1.2,"#118a8a",2,{on:1})}};
/* ---------- JEFES (64×64) ---------- */
var B={};
B.bache={n:"El Rey Bache",st:"Barrio Neón",beh:"Salta y cae donde estabas (sombra de aviso); deja baches que frenan. Fase 2: escupe conos en abanico.",w:64,h:64,pal:{as:"#4a4a5e",y:"#ffd23c",cn:"#ff7a1f",w:"#f4f0ff",m:"#1b1230",t:"#e8e4f4"},
 draw:function(s,f,st){var up=st==="tele"?-6:0,o=f%2;s.oy=up;
  s.ell(32,44,26,13,"as",sph(26,38,28,16,.05));for(var i=0;i<5;i++)s.rect(10+i*10,44,5,1,"y",3,{on:1});
  s.ell(32,46,15,6+o*1.5,"m",flat(2));for(var j=0;j<6;j++){s.poly([20+j*4.6,41+(o?-1:0),22.3+j*4.6,45,24.6+j*4.6,41+(o?-1:0)],"t",sph(22,40,4,4,.3))}
  s.ell(22,34,4,4,"y",sph(21,33,4,4,.2));s.ell(42,34,4,4,"y",sph(41,33,4,4,.2));s.dots([23,34,43,34],K);s.dots([22,33,42,33],W);
  s.poly([26,26,38,26,32,8],"cn",sph(30,14,8,12,.15));s.rect(27,15,10,2,"w",3,{on:1});s.rect(29,21,6,2,"w",3,{on:1});s.rect(24,26,16,3,"cn",1);
  s.dots([6,50,8,52,56,50,58,52,10,54],"#6a6a80",2)}};
B.pinatota={n:"Piñatota Glitch",st:"Tianguis Nocturno",beh:"Gira y lanza dulces en espiral. Al romper cada pico, ese color deja de disparar.",w:64,h:64,pal:{c:"#ff4fd8",a:"#ffd23c",b:"#2cf5ff",g:"#3dff7a",o:"#ff9a1f",v:"#9b5cff",r:"#ff3d4d"},
 draw:function(s,f){var c=["a","b","g","o","v","r","b"],cx=32,cy=32,rot=f*.12;for(var i=0;i<7;i++){var t=rot-Math.PI/2+i*Math.PI*2/7,x=cx+Math.cos(t)*28,y=cy+Math.sin(t)*28,px=-Math.sin(t)*6,py=Math.cos(t)*6;
   s.poly([cx+Math.cos(t)*9+px,cy+Math.sin(t)*9+py,x,y,cx+Math.cos(t)*9-px,cy+Math.sin(t)*9-py],c[i],sph(cx-8,cy-8,34,34,.2));
   for(var k=0;k<3;k++)s.dot(x+Math.cos(t)*(1+k)+Math.sin(t)*(k-1),y+Math.sin(t)*(1+k)-Math.cos(t)*(k-1),c[(i+3)%7],3,1)}
  s.ell(cx,cy,12,12,"c",sph(cx-4,cy-4,13,13,.2));s.dots([26,28,27,29,28,30,28,28,26,30,36,28,37,29,38,30,38,28,36,30],K);s.rect(26,35,13,3,K,flat(2));s.dots([27,35,29,35,31,35,33,35,35,35,37,35],W);
  if(f%3===1){s.rect(18,31,28,2,"b",4,{on:1,nocast:1})}}};
B.antenon={n:"Antenón",st:"Azoteas",beh:"Barre el piso con un rayo de radar (línea de aviso 1 s antes). Llama rayos a donde estás parado.",w:64,h:64,pal:{m:"#7f8bb0",d:"#3a4060",r:"#ff3d4d",w:"#e8eeff",gl:"#8ff0ff"},
 draw:function(s,f,st){s.cap(32,40,18,60,2,"d",cyl(25,3,40,60,-.2));s.cap(32,40,46,60,2,"d",cyl(39,3,40,60));s.cap(32,40,32,62,2,"d",1);
  s.rect(22,30,20,14,"m",cyl(32,10,30,44));s.rect(26,35,12,3,"r",function(x){return x>34?4:3});s.dots([24,32,39,32,24,41,39,41],"m",4);
  s.cap(32,30,32,22,1.6,"m",2);s.ell(32,14,20,8,"w",sph(26,10,20,10,.15));s.ell(32,15,15,5.2,"m",sph(30,13,16,7,-.05));s.cap(32,15,32,4,.8,"d",2);s.ell(32,3,2.2,2.2,"r",flat(st==="tele"?4:3));
  if(st==="tele"){for(var x=0;x<64;x+=2)s.dot(x,52,"r",3,1)}}};
B.tren={n:"Gusano Tren",st:"Metro Glitch",beh:"Recorre el andén; cada vagón es un segmento. Rompe los vagones de atrás para frenarlo; sus faros avisan antes de cada embestida.",w:64,h:64,pal:{t:"#20c9a6",w:"#f4f0ff",g:"#1c2a44",y:"#ffd23c",r:"#ff3d4d"},
 draw:function(s,f,st){s.rect(10,12,44,42,"t",cyl(30,24,12,54));s.rect(10,12,44,4,"w",3,{on:1});s.rect(10,38,44,3,"w",3,{on:1});
  s.rect(15,17,34,14,"g",function(x,y){return y<19?3:x<24?2:1});s.dots([17,19,18,19,19,19,18,20],"g",4);s.cap(16,18,22,29,.6,"#5a7aa8",3,{nol:1});
  var on=st==="tele"||f%2;s.ell(18,45,4,3.4,"y",flat(on?4:2));s.ell(46,45,4,3.4,"y",flat(on?4:2));s.dots([17,44,45,44],W);
  for(var i=0;i<6;i++)s.rect(22+i*3.6,47,2,5,"g",2);s.rect(20,52,24,2,"#9aa6c4",3);s.rect(29,6,6,6,"#9aa6c4",cyl(32,3,6,12));s.dot(32,5,"r",4)}};
B.virus={n:"Virus Rey",st:"La Nube",beh:"Jefe final. Fase 1: copia los ataques de los jefes anteriores. Fase 2: invierte tus controles 3 s (con aviso). Fase 3: llena la pantalla de ventanas de error que hay que cerrar.",w:64,h:64,pal:{c:"#b13dff",p:"#ff3db8",y:"#ffd23c",g:"#3dff7a"},
 draw:function(s,f){for(var i=0;i<6;i++){var t=i/6*Math.PI*2+f*.2,x=32+Math.cos(t)*22,y=38+Math.sin(t)*14;s.cap(32,38,x,y,2.2-((i+f)%2)*.6,"p",sph(x-2,y-2,5,5,.1))}
  s.ell(32,36,17,16,"c",sph(27,30,18,18,.1));for(var j=0;j<4;j++){var tx=18+j*9,ty=16-(j%2?3:0);s.poly([tx,ty,tx+4,ty-8,tx+8,ty],"y",sph(tx+3,ty-5,5,6,.2));s.rect(tx+3.6,ty-5,1,3,K,flat(2));s.dot(tx+3.6,ty-1,K)}
  eye(s,25,33,3.6,1,"#d6ffe0");eye(s,39,33,3.6,1,"#d6ffe0");eye(s,32,26,2.6,0,"#ffd6f0");s.rect(24,42,17,3,K,flat(2));s.dots([25,42,28,43,31,42,34,43,37,42,40,43],"g",3);
  if(f%3===1)s.rect(14,30,36,2,"g",4,{on:1})}};

/* ---------- MODIFICADORES (afijos) y VERSIONES ---------- */
var MODS={veloz:["Veloz","#ffd23c","+60 % de velocidad; deja estela."],blindado:["Blindado","#9aa6c4","Recibe 40 % menos daño."],gigante:["Gigante","#ff9a4d","Doble de tamaño y vida, más lento."],explosivo:["Explosivo","#ff3d4d","Explota al morir (círculo de aviso)."],vampiro:["Vampiro","#b13dff","Se cura cuando te pega."],espejo:["Espejo","#e8eeff","Rebota 1 de cada 3 proyectiles."],fantasmal:["Fantasmal","#8ff0ff","Atraviesa obstáculos y es semitransparente."],dorado:["Dorado","#ffc21f","Suelta 5 veces más chips, pero huye."],gemelo:["Gemelo","#3dff7a","Al morir se parte en dos copias chiquitas."],magnetico:["Magnético","#3a7bff","Jala tus gemas de experiencia."]};
function outline(c,col,w){var o=document.createElement("canvas");o.width=c.width+8;o.height=c.height+8;var g=o.getContext("2d"),t=PX.flash(c,col);for(var dx=-w;dx<=w;dx++)for(var dy=-w;dy<=w;dy++)if(dx||dy)g.drawImage(t,4+dx,4+dy);g.drawImage(c,4,4);return o}
function mod(id,f,m,st){var D=E[id],c;if(m==="gigante"){var s=new S(Math.ceil(D.w*1.6)+2,Math.ceil(D.h*1.6)+2,D.pal);s.sc=1.6;D.draw(s,f||0,st);c=s.render({rim:"#ff6fb0"})}else c=frame(id,f,st);
 var col=MODS[m][1],o=outline(c,col,m==="blindado"?2:1),g=o.getContext("2d");
 if(m==="fantasmal"){var q=document.createElement("canvas");q.width=o.width;q.height=o.height;var h=q.getContext("2d");h.globalAlpha=.55;h.drawImage(o,0,0);o=q;g=h;h.globalAlpha=1}
 if(m==="dorado"){g.globalAlpha=.4;g.drawImage(PX.flash(c,"#ffd23c"),4,4);g.globalAlpha=1}
 if(m==="veloz"){g.fillStyle=col;for(var i=0;i<3;i++)g.fillRect(0,8+i*4,3,1)}
 if(m==="espejo"){g.fillStyle="#ffffff";g.fillRect(o.width-6,5,1,3);g.fillRect(o.width-7,6,3,1)}
 return o}
/* los bugs se dibujan nativos a 1.5: en el teléfono medían menos de medio centímetro y no se entendía qué eran */
function ek(D){return D.esc||(D.ae&&!D.min&&!D.hero?1.5:1)}
function ver(id,f,v,st){var D=E[id],pal={},sh=v===2?55:110;for(var k in D.pal){var q=PX.toHsv(D.pal[k]);pal[k]=PX.hsv(q[0]+sh,Math.min(100,q[1]+8),q[2])}var k0=ek(D),s=new S(Math.ceil(D.w*k0)+(k0>1?2:0),Math.ceil(D.h*k0)+(k0>1?2:0),pal);s.sc=k0;if(EN.txDe)s.tx=EN.txDe(id,D);s.gk="e"+id+"v"+v;D.draw(s,f||0,st);return s.render({rim:s.tx?null:"#ff6fb0"})}
/* ---------- render ---------- */
function frame(id,f,st){var D=E[id]||B[id];var k0=E[id]?ek(D):1,s=new S(Math.ceil(D.w*k0)+(k0>1?2:0),Math.ceil(D.h*k0)+(k0>1?2:0),D.pal);s.sc=k0;if(EN.txDe)s.tx=EN.txDe(id,D);s.gk="e"+id;D.draw(s,f||0,st);return s.render({rim:s.tx?null:EN.B&&EN.B[id]?"#ffb04f":"#ff6fb0"})}
function elite(id,f,st){var e=EL[id],D=E[e.base],k=e.k,s=new S(Math.ceil(D.w*k)+2,Math.ceil(D.h*k)+2,D.pal);s.sc=k;if(EN.txDe)s.tx=EN.txDe(e.base,D);s.gk="el"+id;D.draw(s,f||0,st);e.extra(s,f||0);return s.render({rim:"#ffd23c"})}
return{E:E,EL:EL,B:B,MODS:MODS,mod:mod,ver:ver,EXTRA:EN_EXTRA,frame:frame,ek:ek,elite:elite,ORDER:["bitito","veloz","zumbi","tanque","escupin","embestidor","bomba","gelatin","fantasmin","curita","nido","antenita","topo","pulpo","pinatin","iman"]}})();
