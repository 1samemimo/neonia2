/* NEONIA · LA LLAMADA: al jefe ya no lo trae el reloj, lo haces salir tú.
   Cerca del minuto 8 cada zona pide algo distinto: tapar hoyos, meter dos goles, seguir la luz de una dresina, pisar glifos…
   Si lo logras, el jefe sale antes y llega tocado. Si no, sale solo al minuto 10, entero.
   En equipo decide el anfitrión y cualquiera puede ayudar. Estado: R.ll={z,k,st,t,tl,n,pts,ex}. st: 1 en curso · 2 lograda. */
(function(N){"use strict";
var HI=N.HISTORIAS,GN=N.GENTE;if(!HI||!GN||!HI.C0)return;var F=Math.floor,M=Math,TAU=M.PI*2,U=N.UI,EN=N.EN||window.EN,LL=N.LLAMADA={v:1,on:1,err:null};
function warn(e){if(!LL.err){LL.err=String(e&&e.stack||e);console.warn("llamada",e)}}
function rnd(a,b){return a+M.random()*(b-a)}function rd(v){return M.round(v)}function hy(a,b){return M.sqrt(a*a+b*b)}
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x|0,y|0,w,h)}
function snd(k,o){SFX.play(k,o)}

/* ================= COSAS NUEVAS (mismo pincel que las demás) ================= */
var C0=HI.C0,sp=PX.sph;
C0.l_bache=[56,34,{p:"#6a6480",n:"#120a1e",g:"#c8c2d8",y:"#ffd23c",m:"#ff4fd8"},function(s,on){var i,a;s.ell(28,19,26,13,"p",function(x,y){return y<14?3:y>25?1:2});
 if(on){s.ell(28,18,21,9.6,"g",function(x,y){return y<14?3.4:x<24?2.6:1.9});for(i=0;i<5;i++)s.cap(12+i*7,15+(i%2)*3,16+i*7,14+(i%2)*3,.6,"g",1);s.cap(34,20,40,23,.7,"g",1);return}
 s.ell(28,18.6,21,9.4,"n",1.4);s.ell(28,20.4,18,7,"n",.6);for(i=0;i<9;i++){a=i/9*TAU+.2;s.poly([28+M.cos(a)*24,19+M.sin(a)*11.6,28+M.cos(a+.24)*20,19+M.sin(a+.24)*8.6,28+M.cos(a-.2)*19,19+M.sin(a-.2)*8.4],"p",i<5?1.4:3.2)}
 s.ell(21,18,2.4,1.8,"m",3.4);s.ell(34,18,2.4,1.8,"m",3.4);s.dot(21,18,"#fff");s.dot(34,18,"#fff")}];
C0.l_parab=[40,56,{m:"#b8c0dc",k:"#3a3a58",r:"#ff4d6a",v:"#2cf5ff"},function(s,on){s.cap(20,54,20,30,1.8,"k",3);s.cap(20,48,11,55,1.1,"k",2);s.cap(20,48,29,55,1.1,"k",1);s.rect(14,40,12,8,"k",function(x){return x<18?3.4:2});
 var a=on?-1:1;s.ell(20-a*2,20,15,14,"m",function(x,y){return a*(x-20)<-4?3.4:y>26?1:2});s.ell(20+a,20,11,10.6,"m",function(x,y){return y<16?1:1.8});s.cap(20+a,20,20+a*13,11,1,"m",3);s.ell(20+a*14,10,2.4,2.4,on?"v":"r",3.4)}];
C0.l_dres=[60,48,{y:"#ffb02e",k:"#2e2a44",m:"#a8b0d0",r:"#ff4d4a",v:"#6af0e0",l:"#fff6c8"},function(s){s.rect(4,30,52,8,"y",function(x,y){return y<32?3.6:x>46?1.4:2.4});for(var i=0;i<6;i++)s.poly([8+i*9,38,12+i*9,30,15+i*9,30,11+i*9,38],"k",2);
 [14,45].forEach(function(x){s.ell(x,40,6.4,6.4,"k",2.4);s.ell(x,40,3.4,3.4,"m",3)});s.rect(9,12,3,19,"m",2.6);s.rect(44,12,3,19,"m",1.4);s.rect(5,8,46,5,"r",function(x,y){return y<10?3.4:2});s.rect(14,20,14,11,"k",3);s.rect(16,16,11,5,"v",3);s.ell(52,26,5,5.6,"m",2);s.ell(54,26,3.4,4.4,"l",3.6)}];
C0.l_rodi=[84,64,{m:"#a8b2cc",k:"#2c2a42",y:"#ffd23c",r:"#ff4d4a",w:"#fff0d0"},function(s,on){var i,o=on?1:0;s.rect(6,14,72,40,"k",function(x,y){return y<17?3.8:x<14?3:x>70?1:2});for(i=0;i<9;i++)s.poly([8+i*8,54,12+i*8,48,16+i*8,48,12+i*8,54],"y",3);
 [27,57].forEach(function(x,j){s.ell(x,34,14,13,"m",sp(x-5,28,15,14,.1));for(var q=0;q<6;q++){var a=(q+o*.5)/6*TAU*(j?1:-1);s.cap(x+M.cos(a)*5,34+M.sin(a)*5,x+M.cos(a)*11.6,34+M.sin(a)*11,.9,"k",2)}s.ell(x,34,3.6,3.6,"k",3.6)});
 s.rect(24,4,36,11,"m",function(x,y){return y<6?3.8:2.2});s.rect(28,7,28,4,"k",1);for(i=0;i<4;i++)s.ell(32+i*7,9,2,1.6,i%2===o?"r":"y",3.2);s.ell(42,55,18,4,"w",3);s.ell(34,54,5,2,"w",2);s.ell(50,55.4,5,2,"w",2)}];
C0.l_balon=[22,22,{w:"#f6f2ff",k:"#2a2448"},function(s,on){s.ell(11,11,9.6,9.6,"w",sp(8,8,11,11,.15));var o=on?2:0;s.poly([11,6.4,15,9.4,13.4,14,8.6,14,7,9.4],"k",2.4);[[2.8+o,8],[18.6,7+o],[11-o,19.4],[17,17.6],[4,15.6]].forEach(function(q){s.ell(q[0],q[1],1.9,1.9,"k",2.2)})}];
C0.l_porte=[84,62,{w:"#fff6ff",r:"#c8d4ff",v:"#3dff7a"},function(s,on){var i;for(i=0;i<13;i++)s.cap(8+i*5.7,10,14+i*4.7,48,.42,"r",1.6);for(i=0;i<7;i++)s.cap(8+i*.9,12+i*6,76-i*.9,12+i*6,.42,"r",1.6);s.cap(6,7,6,58,2.4,"w",3.4);s.cap(78,7,78,58,2.4,"w",2.2);s.cap(5,7,79,7,2.4,"w",3.8);if(on)s.cap(8,58,76,58,1.4,"v",3.4)}];
function glifo(q){return[46,32,{p:["#e8902a","#5a78e8","#2ac8a0","#e84a78"][q],b:"#6a5c48",o:"#ffe9a8"},function(s,on){s.ell(23,17,22,13.6,"b",function(x,y){return y<11?3:y>24?1:2});s.ell(23,15.4,20,11.6,on?"o":"p",function(x,y){return on?3.8:y<11?2.8:1.8});var c=on?"p":"o",t=on?1.6:3;
 if(q===0){s.ell(23,15.4,5,3.6,c,t);for(var i=0;i<8;i++){var a=i/8*TAU;s.cap(23+M.cos(a)*8,15.4+M.sin(a)*5,23+M.cos(a)*12.4,15.4+M.sin(a)*7.6,.9,c,t)}}
 else if(q===1){s.ell(23,15.4,8.6,6.6,c,t);s.ell(27,13.6,7,5.4,on?"o":"p",on?3.8:2.2)}
 else if(q===2){[11,15.4,20].forEach(function(y,j){for(var x=12;x<34;x+=.7)s.dot(x+j,y+M.sin(x*.8+j)*1.6,c,t)})}
 else{s.ell(23,15.4,11,5.6,c,t);s.ell(23,15.4,7.6,3.4,on?"o":"p",on?3.8:1.4);s.ell(23,15.4,3,2.8,c,t)}}]}
for(var gq=0;gq<4;gq++)C0["l_glifo"+gq]=glifo(gq);
C0.l_tubo=[16,30,{g:"#c8f4ff",v:"#3dff7a",k:"#4a5478"},function(s){s.rect(4,1,8,5,"k",function(x){return x<7?3.6:2});s.rect(3.4,6,9.2,15,"g",function(x){return x<6?3.8:2.4});s.ell(8,21,4.6,5,"g",2.4);s.rect(4.6,13,7,8,"v",function(x){return x<7?3.6:2});s.ell(8,21,3.6,4,"v",2.4);s.dot(7,15,"#e8ffee");s.dot(9,18,"#e8ffee");s.dot(6,10,"#fff");s.dot(6,11,"#fff")}];
C0.l_caps=[56,70,{m:"#c8d0e8",k:"#3a4468",g:"#8af0ff",v:"#3dff7a",r:"#ff5a7a"},function(s,on){s.rect(8,54,40,13,"k",function(x,y){return y<57?3.6:x>40?1:2});s.rect(12,48,32,8,"m",function(x){return x<18?3.6:x>38?1.4:2.4});s.rect(13,14,30,36,"g",function(x){return x<18?3.4:x>38?1:1.7});s.ell(28,14,15,9,"g",function(x,y){return y<10?3.4:2});for(var i=0;i<3;i++)s.rect(15,24+i*8,26,1.4,"g",3.4);
 s.rect(18,28,20,20,on?"v":"g",on?2.6:1);s.ell(28,28,10,3,on?"v":"g",on?3.6:1.4);s.rect(10,3,36,6,"m",function(x,y){return y<5?3.8:2});[16,24,32,40].forEach(function(x,j){s.ell(x,61,2,2,on||j%2?"v":"r",3.2)})}];
C0.l_fusi=[36,52,{k:"#4a5070",m:"#a8b2d0",r:"#ff3d4d",v:"#3dff7a",y:"#ffd23c",d:"#161426"},function(s,on){s.rect(4,4,28,42,"k",function(x,y){return y<7?3.8:x<8?3:x>27?1:2});s.rect(8,8,20,34,"d",1.6);s.rect(11,12,3,8,"m",3);s.rect(22,12,3,8,"m",2);s.rect(11,31,3,8,"m",3);s.rect(22,31,3,8,"m",2);if(on){s.cap(12,33,24,33,1.8,"m",3);s.cap(18,33,18,41,2.2,"r",3)}else{s.cap(12,17,24,17,1.8,"m",3);s.cap(18,17,18,7,2.2,"r",3)}s.poly([4,46,32,46,30,51,6,51],"y",function(x){return F(x/4)%2?3.2:.4})}];
C0.l_clap=[42,38,{k:"#26223a",w:"#fff6ff",r:"#ff4d6a"},function(s,on){s.rect(4,15,34,21,"k",function(x,y){return y<18?3.4:2.2});for(var i=0;i<3;i++)s.cap(8,21+i*5,[33,26,30][i],21+i*5,.8,"w",i?2:3.4);var a=on?0:-9;s.poly([4,14,38,14+a,38,8+a,4,8],"w",3.4);for(i=0;i<4;i++){var x=8+i*8.4,k=a*(x-4)/34;s.poly([x,14+k,x+4,14+k,x+7,8+k,x+3,8+k],"k",2)}s.ell(6,12,2,2,"r",3.4)}];
C0.l_techo=[96,66,{l:"#9aa6c4",o:"#c8683a",m:"#7a5a48",y:"#ffd23c"},function(s,on){[10,86].forEach(function(x){s.cap(x,62,x,24,2,"m",x<40?3:1.6)});s.cap(48,20,48,30,1.6,"m",2);if(on){s.poly([2,30,40,12,46,30,20,38],"l",2);s.poly([56,34,94,20,90,34,64,44],"o",1.6);return}
 s.poly([0,26,14,8,82,8,96,26],"l",function(x,y){return(F(x/4)%2?2.9:1.7)+(y<12?.7:0)});s.poly([54,8,72,8,80,26,58,26],"o",function(x){return F(x/4)%2?2.8:1.8});s.rect(0,25,96,3,"l",1);s.cap(20,30,76,30,.6,"y",2);for(var i=0;i<6;i++)s.ell(22+i*10.4,32,1.8,2,"y",3.4)}];

C0.l_vela=[30,50,{w:"#fff2dc",r:"#d83a62",o:"#ffc62e",k:"#5a3a7a"},function(s,on){s.ell(15,45,13,4.4,"k",function(x,y){return y<45?3.2:1.6});s.ell(15,43,10,3,"o",3);s.rect(6,18,18,25,"r",function(x){return x<11?3.4:x>19?1.2:2.2});s.rect(6,18,18,4,"o",function(x){return x<11?3.6:2.2});s.rect(6,38,18,4,"o",function(x){return x<11?3.6:2});s.ell(15,30,5.4,5.4,"w",3.2);s.ell(13,29.4,1.2,1.5,"k",1);s.ell(17,29.4,1.2,1.5,"k",1);s.cap(12.6,33,17.4,33,.5,"k",1);s.ell(15,17.4,9,2.6,"w",on?3.8:2.6);s.rect(14,12,2,5,"k",1)}];
/* ================= BLANCOS: bichos quietos a los que sí les pegan tus armas ================= */
function alta(id,n,d,w,h,es,dr){if(EN.E[id])return;N.EST[id]=es;EN.E[id]={n:n,beh:d,tipo:"Llamada",w:w,h:h,pal:{},oculto:1,draw:dr}}
alta("llpin","Piñata de mecate","Sostiene a la Piñatota.",56,78,[1,0,0,16,8,"quieto"],function(s,f){var i,a,w=f%2?1:-1,cx=28+w,cy=46;s.cap(28,2,cx,30,1.4,"#d8a868",2.6);for(i=0;i<5;i++)s.dot(28+w*i/5,5+i*5,"#8a5a2a");
 for(i=0;i<7;i++){a=i/7*TAU-1.57+w*.05;s.poly([cx+M.cos(a-.34)*12,cy+M.sin(a-.34)*12,cx+M.cos(a)*23,cy+M.sin(a)*23,cx+M.cos(a+.34)*12,cy+M.sin(a+.34)*12],["#ff4fd8","#2cd8f0","#ffc62e","#3dd87a"][i%4],function(x,y){return y<cy-4?3:x>cx+8?1.4:2.2});s.cap(cx+M.cos(a)*23,cy+M.sin(a)*23,cx+M.cos(a)*24,cy+M.sin(a)*23+6,.9,i%2?"#ffc62e":"#ff4fd8",3)}
 s.ell(cx,cy,13,13,"#ff8a2a",PX.sph(cx-5,cy-5,14,14,.15));for(i=-1;i<2;i++)s.cap(cx-11,cy+i*7,cx+11,cy+i*7,.9,"#ffe27a",i<0?3.4:2)});
alta("llpato","Pato de feria","Dale para ganarte el premio.",50,46,[1,0,0,13,6,"quieto"],function(s,f){var b=f%2;s.cap(25,44,25,34,1.6,"#8a90b0",2);s.ell(23,27+b,16,10,"#ffd23c",PX.sph(18,22,17,11,.15));s.ell(20,26+b,8,5,"#ff9a2a",function(x,y){return y<25?3:1.8});s.ell(35,14+b,8.4,8,"#ffd23c",PX.sph(32,11,9,9,.2));s.poly([42,13+b,49,16+b,42,18+b],"#ff6a2a",2.8);s.ell(37,12+b,2,2.4,"#1a1020",1);s.dot(37,11+b,"#fff");s.poly([8,24+b,3,17+b,11,20+b],"#ffd23c",2.4);s.ell(23,28+b,4.6,4.4,"#ff3d5a",3);s.ell(23,28+b,2.4,2.2,"#ffffff",3.6)});
alta("llsello","Sello del Núcleo","Truénalo para llamar a NEONIA.",56,70,[1,0,0,17,8,"quieto"],function(s,f){var b=f%2;s.poly([28,4+b,48,22+b,48,46+b,28,64+b,8,46+b,8,22+b],"#5a2ad8",function(x,y){return x<20?3:x>40?1:2});s.poly([28,12+b,41,25+b,41,43+b,28,56+b,15,43+b,15,25+b],"#1a0a3a",1.6);s.ell(28,34+b,9,9,"#ff4fd8",PX.sph(24,30,10,10,.2));s.ell(28,34+b,4,5.4,"#ffffff",3.6);s.ell(28,34+b,1.8,4,"#1a0a3a",1);[[28,4],[48,22],[48,46],[28,64],[8,46],[8,22]].forEach(function(q){s.ell(q[0],q[1]+b,2.6,2.6,"#2cf5ff",3.2)})});

/* ================= QUÉ PIDE CADA ZONA ================= */
var Z=LL.Z={
 barrio:{k:"sella",n:3,t:"Tapa los hoyos",d:"Quédate junto a cada bache hasta que cuaje el cemento",u:"Baches",g:"¡Se quedó sin salida!",h:"El Rey Bache va a tener que salir por arriba"},
 tianguis:{k:"rompe",n:3,ic:"llpin",t:"Corta los mecates",d:"Truena las tres piñatas que la sostienen",u:"Piñatas",g:"¡Se soltó!",h:"La Piñatota viene cayendo"},
 azoteas:{k:"orden",n:4,t:"Sintoniza las antenas",d:"Tócalas en orden: de una rayita a cuatro",u:"Antenas",g:"¡Le quitaste la señal!",h:"Antenón viene a ver quién fue"},
 metro:{k:"alcanza",n:100,ic:"l_dres",seg:11,t:"Sigue la dresina",d:"No te salgas de su luz: va rumbo al Gusano",u:"Recorrido",g:"¡Última estación!",h:"Algo muy largo viene por la vía"},
 nube:{k:"elige",n:4,t:"No aceptes nada",d:"Párate en el tache antes de que se acabe el tiempo",u:"Cancelados",g:"¡Instalación cancelada!",h:"El Virus Rey viene a reclamar"},
 feria:{k:"patos",n:5,ic:"llpato",t:"Tiro al blanco",d:"Tira los cinco patos",u:"Patos",g:"¡Premio mayor!",h:"La Rueda Loca se zafó de la base"},
 panteon:{k:"velas",n:5,t:"El camino de velas",d:"Ten las cinco prendidas al mismo tiempo: solas se apagan",u:"Velas",g:"Ya sabe por dónde venir",h:"La Catrina se está arreglando"},
 arena:{k:"reto",n:3,q:["Kilo y Medio","El Hijo del Bug","Doble Rostro"],t:"La eliminatoria",d:"Véncelos uno por uno",u:"Retadores",g:"¡Ya eres el retador!",h:"El Enmascarado sube al ring"},
 tortilleria:{k:"traga",n:35,t:"Al rodillo",d:"Llévate a los bugs hasta las máquinas prendidas",u:"Molidos",g:"¡Se atascó la línea!",h:"La Tortilladora se arrancó del piso"},
 xochimilco:{k:"rastro",n:6,t:"Las burbujas",d:"Síguelas antes de que revienten",u:"Burbujas",g:"Algo enorme viene subiendo",h:"El canal se está quedando sin agua"},
 estadio:{k:"gol",n:2,t:"Dos goles",d:"Empuja el balón hasta la portería",u:"Goles",g:"¡Dos a cero!",h:"El Árbitro no lo puede creer"},
 piramide:{k:"memoria",n:2,t:"Los glifos",d:"Mira cuáles brillan y písalos en ese orden",u:"Rezos",g:"La pirámide te contestó",h:"La Serpiente está bajando"},
 laboratorio:{k:"acarrea",n:4,t:"Muestras sueltas",d:"Lleva los tubos a la cápsula, de uno en uno",u:"Tubos",g:"¡Vacuna lista!",h:"La Dra. Cuarentena viene furiosa"},
 planta:{k:"fusible",n:4,t:"Baja los fusibles",d:"Tócalos solo cuando estén en verde",u:"Fusibles",g:"¡Se fue la luz!",h:"El Apagón quiere saber quién fue"},
 nucleo:{k:"sella",n:3,sub:[{k:"memoria",n:1,u:"Primer sello: glifos",d:"Pisa los glifos en el orden en que brillaron"},{k:"velas",n:4,u:"Segundo sello: velas",d:"Cuatro velas prendidas al mismo tiempo"},{k:"rompe",n:2,ic:"llsello",u:"Último sello",d:"Truena los dos sellos"}],t:"Tres sellos",d:"Todo lo que aprendiste en el camino",u:"Sellos",g:"El Núcleo está abierto",h:"NEONIA ya sabe tu nombre"},
 cine:{k:"marca",n:4,t:"¡Silencio, se graba!",d:"Llega a tu marca antes de que truene la claqueta",u:"Tomas",g:"¡Queda!",h:"El Proyeccionista baja de su cabina"},
 volcan:{k:"refugio",n:4,t:"Lluvia de ceniza",d:"Métete bajo un techo. Cada uno aguanta una sola vez",u:"Lluvias",g:"El volcán se calló",h:"Mala señal: Don Goyo despertó"},
 central:{k:"sella",n:3,t:"Firma los vales",d:"Quédate junto a cada marca hasta que el checador firme",u:"Vales",g:"¡Pedido completo!",h:"La Báscula Mayor quiere pesarlo todo otra vez"}};

/* ================= AYUDAS ================= */
function pos(R){var L=[],P=R.P;if(!(R.over||P.down))L.push([P.x,P.y,"yo"]);if(R.coop&&N.NET&&N.NET.fr)for(var k in N.NET.fr){var o=N.NET.fr[k];if(o&&!o.dn&&!o.out&&o.x!=null)L.push([o.x,o.y,k])}return L}
function alguno(R,x,y,r){var L=pos(R);for(var i=0;i<L.length;i++){var a=L[i][0]-x,b=(L[i][1]-y)*1.25;if(a*a+b*b<r*r)return L[i]}return null}
function sit(R,n,a,b,o){var L=HI.sitios(R,n,a,b,o||{});if(L.length<n){L=HI.sitios(R,n,M.max(3,a-4),b+10,{sep:60,x:o&&o.x,y:o&&o.y})}return L.map(function(p,i){return{x:p[0],y:p[1],i:i,on:0,p:0,a:0}})}
function chispas(p,c,n){N.G.burst(p.x,p.y-12,c||"#ffe27a",n||12)}
function punto(R,E,p,cs){p.on=1;E.n++;snd("cofre");chispas(p);N.G.ring&&N.G.ring(p.x,p.y-4,26,"#ffe27a");if(!cs)for(var i=0;i<3;i++)N.G.drop("gem",p.x+rnd(-16,16),p.y+rnd(2,16),4)}
function mal(p){snd("error",{gap:.3});chispas(p,"#ff3d5a",8);N.G.shake(1.4)}
function blanco(R,t,p,hp,o){var e=N.G.spawn(t,p.x,p.y,Object.assign({force:1,spd:0,dmg:0},o||{}));if(!e)return null;e.hp=e.max=hp*(R.rk&&R.rk.hp||1)*(1+.5*(R.pl-1));e.mod=null;e.ver=0;e.quieto=1;return e}
function bicho(R,p,t){var L=R.S.base||["bitito"];if(R.E.length<170)N.G.spawn(t||L[F(M.random()*L.length)],p.x+rnd(-10,10),p.y+rnd(-4,8),{force:1})}

/* ================= CÓMO SE JUEGA CADA UNA ================= */
var K={
sella:{ini:function(R,E){E.pts=sit(R,E.q.n,6,16,{sep:130})},tick:function(R,E,dt){E.pts.forEach(function(p){if(p.on)return;if(alguno(R,p.x,p.y+2,36)){p.p+=dt/2.9;p.a=1;if((p.s=(p.s||0)-dt)<=0){p.s=.3;snd("mover",{gap:.1,pitch:.7+p.p*.6});N.G.burst(p.x+rnd(-14,14),p.y-4,"#c8c2d8",3)}if((p.b=(p.b==null?.9:p.b)-dt)<=0){p.b=1.25;bicho(R,p)}if(p.p>=1){punto(R,E,p);N.G.shake(2)}}else{p.a=0;p.p=M.max(0,p.p-dt*.1)}})},
 meta:function(E){return E.pts.filter(function(p){return!p.on})}},
rompe:{ini:function(R,E){E.pts=sit(R,E.q.n,7,17,{sep:140});E.pts.forEach(function(p){p.e=blanco(R,E.q.ic,p,620)})},tick:function(R,E){E.pts.forEach(function(p){if(p.on)return;if(!p.e||p.e.dead||R.E.indexOf(p.e)<0){punto(R,E,p);N.G.shake(3);snd("explosion",{gap:.2});N.G.drop("chip",p.x,p.y,4)}else{p.x=p.e.x;p.y=p.e.y;p.p=1-p.e.hp/p.e.max}})},
 meta:function(E){return E.pts.filter(function(p){return!p.on})}},
patos:{ini:function(R,E){var c=sit(R,1,8,14)[0]||{x:R.P.x,y:R.P.y-120};E.ex={x:c.x,y:c.y};E.pts=[];for(var i=0;i<E.q.n;i++){var p={x:c.x,y:c.y,i:i,on:0,p:0,a:0};p.e=blanco(R,"llpato",p,250);E.pts.push(p)}},
 tick:function(R,E,dt){var x=E.ex;E.pts.forEach(function(p,i){if(p.on)return;var e=p.e;if(!e||e.dead||R.E.indexOf(e)<0){punto(R,E,p);return}var a=E.t*(1.1+E.n*.16)+i/E.q.n*TAU,nx=x.x+M.cos(a)*84,ny=x.y+M.sin(a)*46;e.fl=nx<e.x?1:0;e.x=p.x=nx;e.y=p.y=ny;e.kx=e.ky=0})},
 meta:function(E){return E.n>=E.q.n?[]:[E.ex]}},
orden:{ini:function(R,E){E.pts=sit(R,4,6,16,{sep:120});var o=[1,2,3,4].sort(function(){return M.random()-.5});E.pts.forEach(function(p,i){p.a=o[i]})},
 tick:function(R,E){E.pts.forEach(function(p){var c=!!alguno(R,p.x,p.y+2,26);if(c&&!p.z&&!p.on){if(p.a===E.n+1){punto(R,E,p);snd("mover",{pitch:.8+p.a*.25})}else{mal(p);if(E.n)N.toast("Se perdió la señal","Empieza otra vez por la de una rayita");E.n=0;E.pts.forEach(function(q){q.on=0});for(var i=0;i<3;i++)bicho(R,p)}}p.z=c})},
 meta:function(E){return E.n===0&&E.t<14?E.pts.filter(function(p){return p.a===1}):[]}},
alcanza:{ini:function(R,E){var p=sit(R,1,5,9)[0]||{x:R.P.x+60,y:R.P.y};E.ex={x:p.x,y:p.y,f:0,m:0};E.pts=[];E.ca=null},
 tick:function(R,E,dt){var x=E.ex,CS=N.MAP.CS||16,m=R.map;if(!E.ca){var d=sit(R,1,16,30,{x:x.x,y:x.y})[0];if(!d)return;E.ca=GN.camino(m,d.x,d.y)}
  var C=E.ca,c=F(x.y/CS)*C.gw+F(x.x/CS),dd=C.D[c],bd=dd,tx=x.x,ty=x.y;[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]].forEach(function(v){var k=c+v[1]*C.gw+v[0],z=C.D[k];if(z<0||z==null||v[0]&&v[1]&&(C.D[c+v[0]]<0||C.D[c+v[1]*C.gw]<0))return;if(z<bd){bd=z;tx=(k%C.gw)*CS+8;ty=F(k/C.gw)*CS+8}});
  if(bd===dd||dd<=1)E.ca=null;else{var vx=tx-x.x,vy=ty-x.y,D=hy(vx,vy)||1,s=M.min(D,54*dt);x.x+=vx/D*s;x.y+=vy/D*s;if(M.abs(vx)>2)x.f=vx<0?1:0}
  var j=alguno(R,x.x,x.y,62);x.m=j?1:0;E.pc=M.max(0,(E.pc||0)+(j?dt/E.q.seg:-dt*.03));E.n=M.min(100,F(E.pc*100));if(j&&(E.sn=(E.sn||0)-dt)<=0){E.sn=.7;snd("mover",{gap:.3,pitch:.7+E.pc*.7})}},
 meta:function(E){return[E.ex]}},
elige:{ini:function(R,E){E.ex={f:0,t:1.2,c:0};E.pts=[]},
 tick:function(R,E,dt){var x=E.ex;x.t-=dt;if(x.f===0&&x.t<=0){var P=R.P,o=[1,2,3].sort(function(){return M.random()-.5}),L=[[-74,14],[0,-44],[74,14]];E.pts=L.map(function(v,i){var q=[P.x+v[0],P.y+v[1]];if(R.map&&!R.map.free(q[0],q[1]))q=R.map.near(q[0],q[1]);return{x:q[0],y:q[1],i:i,on:0,p:0,a:o[i]}});x.f=1;x.t=x.d=M.max(2.1,3.1-E.n*.25);snd("aviso",{gap:.3})}
  else if(x.f===1&&x.t<=0){var ok=E.pts.filter(function(p){return p.a===1})[0],b=ok&&alguno(R,ok.x,ok.y,30);if(b)punto(R,E,ok);else if(ok){mal(R.P);E.pts.forEach(function(p){if(p.a>1)for(var i=0;i<3;i++)bicho(R,p,"spam")})}x.f=2;x.t=.7}
  else if(x.f===2&&x.t<=0){x.f=0;x.t=.5;E.pts=[]}},
 meta:function(){return[]}},
velas:{ini:function(R,E){E.pts=sit(R,E.q.n,5,13,{sep:84})},tick:function(R,E,dt){var n=0;E.pts.forEach(function(p){if(alguno(R,p.x,p.y+2,28)){if(p.p<.9){snd("mover",{gap:.1,pitch:1.1});chispas(p,"#ffb84a",6)}p.p=1;p.on=1}else if(p.on){p.p-=dt/(R.coop?18:25);if(p.p<=0){p.on=0;p.p=0;snd("woosh",{gap:.2})}}if(p.on)n++});E.n=n},
 meta:function(E){return E.pts.filter(function(p){return!p.on}).concat(E.pts.filter(function(p){return p.on&&p.p<.3}))}},
reto:{ini:function(R,E){E.pts=[];E.ex={x:0,y:0,t:.6,v:0}},tick:function(R,E,dt){var x=E.ex,e=E.e;if(e){if(e.dead||R.E.indexOf(e)<0){E.e=null;x.v=0;E.n++;x.t=1.4;snd("logro");N.G.drop("heart",x.x,x.y);for(var i=0;i<6;i++)N.G.drop("gem",x.x+rnd(-24,24),x.y+rnd(-14,14),6)}else{x.x=e.x;x.y=e.y;x.v=1}return}
  if(E.n<E.q.n&&(x.t-=dt)<=0){var t=["embestidor","luchadorcito","tanque"][E.n]||"luchadorcito",p=N.G.around(130),k=1+E.n*.35,q=N.G.spawn(t,p[0],p[1],{force:1});if(!q){x.t=.5;return}q.hp=q.max=520*k*(R.rk&&R.rk.hp||1)*(1+.5*(R.pl-1));q.mod=null;q.ver=5;q.r=(q.r||8)+7;q.h=rd((q.h||16)*2);q.dmg=(q.dmg||8)*1.15;q.gr=1;E.e=q;snd("silbato");N.banner(E.q.q[E.n],"Retador "+(E.n+1)+" de "+E.q.n)}},
 meta:function(E){return E.ex.v?[E.ex]:[]}},
traga:{ini:function(R,E){E.pts=sit(R,2,5,12,{sep:190})},tick:function(R,E,dt){E.pts.forEach(function(p){p.s=(p.s||0)-dt;p.a=M.max(0,(p.a||0)-dt*3);if(p.s>0)return;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.boss||e.mini||e.elite||e.under||e.quieto||e.ally>0)continue;var a=e.x-p.x,b=(e.y-p.y)*1.3;if(a*a+b*b<44*44){N.G.burst(e.x,e.y-6,e.col||"#ffd23c",7);N.G.kill(e);E.n=M.min(E.q.n,E.n+1);p.s=.1;p.a=1;snd("golpe",{gap:.09,pitch:.6});break}}})},
 meta:function(E){return E.t<20?E.pts:[]}},
rastro:{ini:function(R,E){E.pts=[];E.ex={}},tick:function(R,E,dt){var p=E.pts[E.pts.length-1];if(!p||p.on||p.p<=0){var o=p&&p.on?{x:p.x,y:p.y}:{};if(p&&!p.on){chispas(p,"#8df6f2",8);snd("woosh",{gap:.2})}if(E.n>=E.q.n)return;var q=sit(R,1,E.pts.length?9:5,E.pts.length?17:10,o)[0];if(!q)return;q.p=1;E.pts=E.pts.filter(function(z){return z.on}).slice(-5);E.pts.push(q);return}p.p-=dt/13;if(alguno(R,p.x,p.y,28)){punto(R,E,p);snd("mover",{pitch:.7+E.n*.12})}},
 meta:function(E){return E.pts.filter(function(p){return!p.on})}},
gol:{ini:function(R,E){var b=sit(R,1,3,6)[0]||{x:R.P.x+40,y:R.P.y};E.ex={x:b.x,y:b.y,vx:0,vy:0,r:0,f:0};E.pts=sit(R,1,9,14,{x:b.x,y:b.y})},
 tick:function(R,E,dt){var x=E.ex,m=R.map,p=E.pts[0];if(!p)return;if(x.f>0){x.f-=dt;if(x.f<=0&&E.n<E.q.n){var b=sit(R,1,3,6)[0];if(b){x.x=b.x;x.y=b.y}x.vx=x.vy=0;E.pts=sit(R,1,9,15,{x:x.x,y:x.y})}return}
  pos(R).forEach(function(q){var a=x.x-q[0],b=x.y-q[1],d=hy(a,b);if(d<19){d=d||1;var v=205;x.vx=a/d*v;x.vy=b/d*v;x.x=q[0]+a/d*20;x.y=q[1]+b/d*20;snd("golpe",{gap:.12,pitch:1.3})}});
  var k=M.exp(-1.25*dt),nx=x.x+x.vx*dt,ny=x.y+x.vy*dt;x.vx*=k;x.vy*=k;if(m){if(!m.free(nx,x.y)||nx<40||nx>m.W-40){x.vx*=-.8;nx=x.x}if(!m.free(nx,ny)||ny<50||ny>m.H-40){x.vy*=-.8;ny=x.y}}x.r+=hy(nx-x.x,ny-x.y)/9;x.x=nx;x.y=ny;
  /* la portería jala tantito para que no sea de milímetro */var a=p.x-x.x,b=p.y-x.y,d=hy(a,b);if(d<70&&d>1){x.vx+=a/d*120*dt;x.vy+=b/d*120*dt}if(M.abs(a)<30&&M.abs(b)<17){punto(R,E,p);snd("logro");N.banner("¡GOOOL!",E.n+" de "+E.q.n);N.G.shake(4);for(var i=0;i<3;i++)N.G.burst(p.x+rnd(-30,30),p.y-rnd(10,50),["#3dff7a","#ffffff","#ff4d6a"][i],14);x.f=1.3;x.x=p.x;x.y=p.y-4}},
 meta:function(E){var x=E.ex,P=N.R.P;return x.f>0?[]:hy(P.x-x.x,P.y-x.y)>70?[x]:E.pts}},
memoria:{ini:function(R,E){var c=sit(R,1,4,9)[0]||{x:R.P.x,y:R.P.y};E.pts=[[0,-42],[62,0],[0,42],[-62,0]].map(function(v,i){return{x:c.x+v[0],y:c.y+v[1],i:i,on:0,p:0,a:0}});E.ex={x:c.x,y:c.y,f:0,t:1.4,i:0,s:""};this.nueva(E)},nueva:function(E){var n=3+E.n+(E.q.n===1?1:0),s="",u=-1;while(s.length<n){var q=F(M.random()*4);if(q!==u){s+=q;u=q}}E.ex.s=s;E.ex.i=0;E.ex.f=0;E.ex.t=1.1},
 tick:function(R,E,dt){var x=E.ex,L=E.pts;L.forEach(function(p){p.p=M.max(0,p.p-dt*2.2)});if(!alguno(R,x.x,x.y,150)){if(x.f===0){x.i=0;x.t=.8}return}
  if(x.f===0){x.t-=dt;if(x.t<=0){if(x.i>=x.s.length){x.f=1;x.i=0;snd("campana");L.forEach(function(p){p.z=!!alguno(R,p.x,p.y,24)});return}var p=L[+x.s[x.i]];p.p=1;snd("mover",{pitch:.7+p.i*.25});x.i++;x.t=.62}return}
  L.forEach(function(p){var c=!!alguno(R,p.x,p.y,24);if(c&&!p.z&&x.f===1){p.p=1;if(+x.s[x.i]===p.i){x.i++;snd("mover",{pitch:.7+p.i*.25});if(x.i>=x.s.length){L.forEach(function(q){q.p=1.4});E.n++;snd("logro");chispas(x,"#ffe9a8",20);if(E.n<E.q.n)K.memoria.nueva(E);else x.f=2}}else{mal(p);bicho(R,p);bicho(R,p);x.f=0;x.i=0;x.t=1.2}}p.z=c})},
 meta:function(E){return[E.ex]}},
acarrea:{ini:function(R,E){var c=sit(R,1,3,8)[0]||{x:R.P.x,y:R.P.y};E.ex={x:c.x,y:c.y,c:-1,w:""};E.pts=sit(R,E.q.n,7,17,{sep:110,x:c.x,y:c.y})},
 tick:function(R,E){var x=E.ex;if(x.c>=0){var p=E.pts[x.c],q=pos(R).filter(function(o){return o[2]===x.w})[0];if(!q){x.c=-1;return}p.x=q[0];p.y=q[1];if(hy(p.x-x.x,p.y-x.y)<42){p.x=x.x;p.y=x.y;punto(R,E,p);x.c=-1}return}
  E.pts.forEach(function(p,i){if(p.on||x.c>=0)return;var q=alguno(R,p.x,p.y,24);if(q){x.c=i;x.w=q[2];p.a=1;snd("cofre")}})},
 meta:function(E){return E.ex.c>=0?[E.ex]:E.pts.filter(function(p){return!p.on})}},
fusible:{ini:function(R,E){E.pts=sit(R,E.q.n,6,16,{sep:120});E.pts.forEach(function(p,i){p.a=i*.8})},verde:function(E,p){return(E.t+p.a)%2.8<1.35},
 tick:function(R,E){E.pts.forEach(function(p){var q=alguno(R,p.x,p.y+4,26);if(q&&!p.z&&!p.on){if(K.fusible.verde(E,p)){punto(R,E,p);snd("apagador",{gap:.5})}else{mal(p);p.p=1;if(q[2]==="yo"&&N.G.hurt)N.G.hurt(9,"un fusible");R.FX.push({bolt:1,x1:p.x,y1:p.y-24,x2:q[0],y2:q[1]-14,t:0,d:.2,c:"#ffe27a"})}}p.z=!!q})},
 meta:function(E){return E.pts.filter(function(p){return!p.on})}},
marca:{ini:function(R,E){E.ex={t:0,d:1,f:0};E.pts=[]},tick:function(R,E,dt){var x=E.ex;x.t-=dt;if(x.f===0&&x.t<=0){var p=sit(R,1,5+E.n,8+E.n*2)[0];if(!p)return;E.pts=[p];x.f=1;x.t=x.d=4.6;snd("aviso",{gap:.3})}else if(x.f===1&&x.t<=0){var q=E.pts[0];snd("golpe",{pitch:1.5});N.G.shake(2);if(alguno(R,q.x,q.y,32)){punto(R,E,q);N.R.TX&&N.G.burst(q.x,q.y-20,"#ffffff",12)}else{mal(q);N.toast("¡Corte!","Otra vez, desde el principio");for(var i=0;i<4;i++)bicho(R,q)}x.f=2;x.t=.7}else if(x.f===2&&x.t<=0){x.f=0;x.t=.2}},
 meta:function(E){return E.ex.f===1?E.pts:[]}},
refugio:{ini:function(R,E){E.ex={t:9,d:9,w:0};E.pts=sit(R,3,4,12,{sep:120})},tick:function(R,E,dt){var x=E.ex;x.t-=dt;if(x.t<=0){x.w++;x.t=x.d=M.max(6.4,8.6-x.w*.5);E.n++;var L=pos(R);cae(R,E);E.pts.forEach(function(p){if(p.on)return;for(var i=0;i<L.length;i++)if(hy(L[i][0]-p.x,(L[i][1]-p.y)*1.25)<46){p.on=1;chispas(p,"#c8683a",16);break}});var q=E.pts.filter(function(p){return!p.on});if(E.n<E.q.n){var f=3-q.length;E.pts=q.concat(sit(R,f,5,13,{sep:90}).slice(0,f))}}},
 meta:function(E){return E.pts.filter(function(p){return!p.on})}}};LL.K=K;
/* la ceniza cae para todos; cada quien revisa si estaba bajo techo */
function cae(R,E){var P=R.P,ok=E.pts.some(function(p){return!p.on&&hy(P.x-p.x,(P.y-p.y)*1.25)<46});E.ce=performance.now()/1000;N.G.shake(7);snd("explosion");if(!ok&&!P.down&&N.G.hurt){P.inv=0;N.G.hurt(M.max(14,P.max*.2),"la lluvia de ceniza")}R.E.forEach(function(e){if(!e.boss&&!e.mini&&!e.elite&&M.abs(e.x-P.x)<240&&M.abs(e.y-P.y)<260&&M.random()<.5)N.G.hitE(e,90,0,0,"#ff8a2a")})}

/* ================= PARTIDA ================= */
function hasta(R){return R.S.bossAt||600}
function zona(R){return R.S.id}
function puede(R){return LL.on&&R.map&&!R.his&&!R.hilo&&!R.clasif&&!R.daily&&!R.inf&&!R.S.secret&&!R.sandbox&&!R.ctr&&!R.tut&&!R.noLL&&Z[zona(R)]&&hasta(R)>=300&&!(R.coop&&!R.shared)}
function abre(R,id){var z=Z[id],E=R.ll={z:id,q:z,k:z.k,st:1,t:0,n:0,pts:[],ex:{},s:0,tm:0};if(z.sub){E.q=z.sub[0];E.k=E.q.k}K[E.k].ini(R,E);presenta(R,E);return E}
function presenta(R,E){var z=Z[E.z],q=E.q;snd("campana");N.banner(z.sub&&E.s?q.u:z.t,z.sub?q.d:z.d);if(!E.s&&!R._llt){R._llt=1;if(!(N.S.seen&&N.S.seen.ll)){N.S.seen=N.S.seen||{};N.S.seen.ll=1;setTimeout(function(){if(N.R===R&&!R.boss)N.toast("Haz salir al jefe","Si lo logras antes del minuto 10, llega con menos vida")},2600)}}}
function logra(R){var E=R.ll,z=Z[E.z];if(z.sub&&E.s<z.sub.length-1){E.s++;E.q=z.sub[E.s];E.k=E.q.k;E.n=0;E.ex={};E.e=null;K[E.k].ini(R,E);presenta(R,E);return}
 E.st=2;E.tb=7;R.S=Object.create(R.S);R.S.bossAt=R.t+7;R.sinBugs=1;fiesta(R,E)}
function fiesta(R,E){var z=Z[E.z],P=R.P;snd("victoria");N.banner(z.g,z.h);N.G.shake(4);P.hp=M.min(P.max,P.hp+P.max*.25);N.G.drop("chest",P.x+34,P.y+4,1);for(var i=0;i<10;i++)N.G.drop("gem",P.x+rnd(-50,50),P.y+rnd(-30,40),6);var s=N.S.ll;if(!s||typeof s!=="object")s=N.S.ll={v:{},n:0};s.v[E.z]=1;s.n++;try{N.unlock("ll1");if(Object.keys(s.v).length>=Object.keys(Z).length)N.unlock("llT")}catch(e){}N.save();
 R.E.forEach(function(e){if(!e.dead&&!e.boss&&!e.mini&&!e.elite&&hy(e.x-P.x,e.y-P.y)<150){var a=M.atan2(e.y-P.y,e.x-P.x);e.kx=M.cos(a)*260;e.ky=M.sin(a)*260}})}
function limpia(R){R.E.forEach(function(e){if(e.quieto&&!e.dead){e.dead=1;N.G.burst(e.x,e.y-14,"#8a84b8",8)}})}
function tick(R,dt){var E=R.ll;if(R.mirror){if(E)E.t+=dt;return}
 if(!E){if(R._llh||R.boss||R.bossCalled||R.won||!puede(R))return;if(!R._ll0)R._ll0=hasta(R)-rnd(118,136);if(R.t>=R._ll0){if(hasta(R)-R.t<48){R._llh=1;return}if(R.mini&&!R.mini.dead||R.ev&&R.t<R._ll0+12||R.enc&&R.enc.st===1&&R.t<R._ll0+20)return;R._llh=1;R.enc=null;abre(R,zona(R))}return}
 if(R.boss||R.won){if(E.st===1){limpia(R)}R.ll=null;R.sinBugs=0;return}E.t+=dt;if(E.st===2){E.tb-=dt;if((E.tm-=dt)<=0){E.tm=.55;N.G.shake(1.6+(7-E.tb)*.5);snd("explosion",{gap:.4,vol:.25,pitch:.5})}return}
 E.tl=hasta(R)-R.t;K[E.k].tick(R,E,dt);if(E.st===1&&E.n>=E.q.n)logra(R)}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;try{if(R&&R.P&&N.scr==="game"&&!R.paused&&!R.choosing&&!R.over&&!(R.stop>0)){tick(R,dt);if(R.shared)red(R)}}catch(e){warn(e);if(R){R.ll=null;R.sinBugs=0}}return r};
/* al salir el jefe: si lo hiciste salir tú, llega tocado */
var BO=N.BOSS,oS=BO.spawn;BO.spawn=function(id,mini){var R=N.R,E=R&&R.ll,ok=E&&E.st===2&&!mini;if(E&&!mini){limpia(R);R.sinBugs=0;R.ll=null}var e=oS.apply(this,arguments);if(ok&&e&&!R.mirror){e.hp*=.88;e._toc=1;setTimeout(function(){if(N.R===R&&!R.over)N.toast("Llegó tocado","Lo hiciste salir antes: trae menos vida")},5200)}return e};


/* ================= EN EQUIPO: el anfitrión cuenta y los demás ven lo mismo ================= */
var cR=null,cH=null,lt=0,ult="";
function red(R){var j=N.NET&&N.NET.rj;if(!j||!j.chan)return;if(cR!==j){cR=j;cH=j.chan("ll");cH.on(function(d){try{llega(d)}catch(e){warn(e)}})}if(R.mirror)return;var now=performance.now();if(now-lt<220)return;lt=now;var E=R.ll;if(!E){if(ult!=="x"){ult="x";cH.send({x:1})}return}ult="";
 var ex={};for(var k in E.ex){var v=E.ex[k];ex[k]=typeof v==="number"?rd(v*100)/100:v}if(ex.w==="yo")ex.w="host";cH.send({z:E.z,s:E.s,st:E.st,n:E.n,t:rd(E.t*10)/10,l:rd(E.tl||0),ex:ex,p:E.pts.map(function(p){return[rd(p.x),rd(p.y),p.on?1:0,rd((p.p||0)*100)/100,rd((p.a||0)*10)/10,p.i||0]})})}
function llega(d){var R=N.R;if(!R||!R.mirror||!d)return;if(d.x){if(R.ll){R.ll=null;R.sinBugs=0}return}var z=Z[d.z];if(!z||!Array.isArray(d.p))return;var E=R.ll,nu=!E||E.z!==d.z,s0=E?E.s:0,n0=E?E.n:0,w0=E&&E.ex.w,st0=E?E.st:0;if(nu)E=R.ll={z:d.z,t:d.t,s:0,st:1,n:0,ex:{},pts:[]};E.s=M.max(0,M.min(z.sub?z.sub.length-1:0,d.s|0));E.q=z.sub?z.sub[E.s]:z;E.k=E.q.k;E.st=d.st===2?2:1;E.n=+d.n||0;E.tl=+d.l||0;E.ex=d.ex&&typeof d.ex==="object"?d.ex:{};if(M.abs(E.t-d.t)>.6)E.t=+d.t||0;
 E.pts=d.p.slice(0,12).map(function(q){return{x:+q[0]||0,y:+q[1]||0,on:q[2],p:+q[3]||0,a:+q[4]||0,i:q[5]|0}});if(nu||E.s!==s0)presenta(R,E);if(E.n>n0&&E.k!=="alcanza"&&E.k!=="traga")snd("cofre");if(E.k==="refugio"&&w0!=null&&E.ex.w>w0)cae(R,E);if(E.st===2&&st0!==2)fiesta(R,E)}

/* ================= DIBUJO ================= */
function flama(g,x,y,t,k){var f=F(t*9+x)%3,h=rd(7*k)+f;R2(g,x-3,y-h+2,6,h,"#ff8a2a");R2(g,x-2,y-h-1,4,h,"#ffc62e");R2(g,x-1,y-h+3,2,M.max(2,h-4),"#fff6d0")}
function elip(g,x,y,a,b,c){g.fillStyle=c;for(var j=-b;j<=b;j+=2){var w=rd(a*M.sqrt(M.max(0,1-j*j/(b*b))));g.fillRect(rd(x)-w,rd(y)+j,w*2,2)}}
function reloj(g,x,y,k,c){var w=34;R2(g,x-w/2-1,y-1,w+2,6,"#07050e");R2(g,x-w/2,y,w,4,"#2a2344");R2(g,x-w/2,y,rd(w*k),4,c)}
var V={/* piso: se dibuja debajo de todos */
 sella:function(g,E,t){E.pts.forEach(function(p){if(!p.on)HI.aro(g,p.x,p.y,40,p.p,"#3dff7a",t)})},
 rompe:function(g,E,t){E.pts.forEach(function(p){if(!p.on)HI.aro(g,p.x,p.y+2,24,p.p,"#ffd23c",t)})},
 patos:function(g,E,t){for(var i=0;i<26;i++){var a=i/26*TAU;R2(g,rd(E.ex.x+M.cos(a)*84)-1,rd(E.ex.y+2+M.sin(a)*46),3,2,(i+F(t*6))%3?"#5a5480":"#ffd23c")}},
 orden:function(g,E,t){E.pts.forEach(function(p){HI.aro(g,p.x,p.y+2,26,p.on?1:0,"#2cf5ff",t)})},
 alcanza:function(g,E,t){var x=E.ex;g.globalAlpha=x.m?.3:.2;elip(g,x.x,x.y+4,62,38,x.m?"#a8ffd0":"#ffe9a0");g.globalAlpha=1;HI.aro(g,x.x,x.y+4,62,E.n/100,"#3dff7a",t)},
 elige:function(g,E,t){var x=E.ex;E.pts.forEach(function(p){var ok=p.a===1,fin=x.f===2,c=ok?["#ff3d5a","#ff8a9a"]:p.a===2?["#2a9a5a","#6af0a0"]:["#2a6ac8","#7ac0ff"],X=rd(p.x)-27,Y=rd(p.y)-17;g.globalAlpha=fin&&!ok?.35:1;R2(g,X-2,Y-2,58,38,"#07050e");R2(g,X,Y,54,34,"#e8ecff");R2(g,X,Y,54,7,c[0]);R2(g,X+48,Y+2,3,3,"#fff");R2(g,X+43,Y+2,3,3,"#fff");R2(g,X+1,Y+33,53,1,"#9aa0c8");R2(g,X+11,Y+11,32,18,c[0]);R2(g,X+11,Y+11,32,2,c[1]);
  var i,m=X+27,n=Y+20;if(ok)for(i=-5;i<=5;i++){R2(g,m+i-1,n+i-1,3,2,"#fff");R2(g,m+i-1,n-i-1,3,2,"#fff")}else if(p.a===2){for(i=0;i<4;i++)R2(g,m-6+i,n-1+i,3,3,"#fff");for(i=0;i<8;i++)R2(g,m-3+i,n+3-i,3,3,"#fff")}else{R2(g,m-6,n-6,12,2,"#fff");R2(g,m-6,n+5,12,2,"#fff");for(i=0;i<5;i++){R2(g,m-5+i,n-4+i,10-i*2,1,"#fff");R2(g,m-1-i,n+i,2+i*2,1,"#fff")}}g.globalAlpha=1})},
 velas:function(g,E,t){E.pts.forEach(function(p){HI.aro(g,p.x,p.y+2,22,p.p,p.p<.3?"#ff5a3a":"#ffb84a",t);if(p.on){g.globalAlpha=.16;elip(g,p.x,p.y,30,18,"#ffb84a");g.globalAlpha=1}})},
 reto:function(g,E,t){if(E.ex.v)HI.aro(g,E.ex.x,E.ex.y+2,30,1,"#ff4d6a",t)},
 traga:function(g,E,t){E.pts.forEach(function(p){HI.aro(g,p.x,p.y+2,46,E.n/E.q.n,"#ffd23c",t)})},
 rastro:function(g,E,t){for(var i=0;i<E.pts.length-1;i++){var a=E.pts[i],b=E.pts[i+1];for(var k=0;k<6;k++)R2(g,rd(a.x+(b.x-a.x)*(k+(t%1))/6),rd(a.y+(b.y-a.y)*(k+(t%1))/6),2,2,"#8df6f2")}E.pts.forEach(function(p){if(!p.on){g.globalAlpha=.3;elip(g,p.x,p.y+3,22+M.sin(t*4)*2|0,12,"#0a3a4a");g.globalAlpha=1;HI.aro(g,p.x,p.y+3,28,p.p,"#8df6f2",t)}})},
 gol:function(g,E,t){var p=E.pts[0],x=E.ex;if(p){g.globalAlpha=.25;elip(g,p.x,p.y+2,40,20,"#3dff7a");g.globalAlpha=1;HI.aro(g,p.x,p.y+2,44,0,"#3dff7a",t)}if(!(x.f>0)){g.globalAlpha=.4;elip(g,x.x,x.y+2,9,4,"#07050e");g.globalAlpha=1;HI.aro(g,x.x,x.y,15,0,"#fff",t)}},
 memoria:function(g,E,t){var x=E.ex;E.pts.forEach(function(p){var im=HI.cosa("l_glifo"+p.i,p.p>.15?1:0);if(p.p>.15){g.globalAlpha=.35;elip(g,p.x,p.y,32,20,"#ffe9a8");g.globalAlpha=1}g.drawImage(im,rd(p.x-im.width/2),rd(p.y-im.height/2))});for(var i=0;i<x.s.length;i++)R2(g,rd(x.x-x.s.length*4+i*8),rd(x.y-2),5,5,x.f===1&&i<x.i?"#3dff7a":x.f===0?"#ffe9a8":"#5a5480")},
 acarrea:function(g,E,t){HI.aro(g,E.ex.x,E.ex.y+2,40,E.n/E.q.n,"#3dff7a",t);E.pts.forEach(function(p,i){if(!p.on&&E.ex.c!==i)HI.aro(g,p.x,p.y+2,14,0,"#3dff7a",t)})},
 fusible:function(g,E,t){E.pts.forEach(function(p){if(!p.on){var v=K.fusible.verde(E,p);g.globalAlpha=.24;elip(g,p.x,p.y+3,28,16,v?"#3dff7a":"#ff3d4d");g.globalAlpha=1;HI.aro(g,p.x,p.y+3,28,1,v?"#3dff7a":"#ff3d4d",t)}})},
 marca:function(g,E,t){var x=E.ex;E.pts.forEach(function(p){var c=p.on?"#3dff7a":x.f===2?"#5a5480":"#ff4d6a";HI.aro(g,p.x,p.y,34,x.f===1?x.t/x.d:p.on?1:0,c,t);R2(g,p.x-13,p.y-6,26,5,c);R2(g,p.x-3,p.y-6,6,15,c);R2(g,p.x-13,p.y-6,26,1,"#fff")})},
 refugio:function(g,E,t){var x=E.ex,u=x.t<2.4;E.pts.forEach(function(p){if(!p.on){g.globalAlpha=.22;elip(g,p.x,p.y+2,46,34,"#3dff7a");g.globalAlpha=1;HI.aro(g,p.x,p.y+2,46,x.t/x.d,u?"#ff5a3a":"#3dff7a",t)}})}};
var Y={/* cosas con cuerpo: se ordenan con la gente */
 sella:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_bache",p.on),p.x,p.y+15,p.y-12)})},
 orden:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_parab",p.on),p.x,p.y,p.y)})},
 alcanza:function(E,t,q){var im=HI.cosa("l_dres",F(t*8)%2);q(E.ex.f?volt(im,"l_dres"+(F(t*8)%2)):im,E.ex.x,E.ex.y+6+(F(t*8)%2),E.ex.y+4)},
 velas:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_vela",p.on),p.x,p.y+3,p.y)})},
 traga:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_rodi",F(t*7)%2),p.x+(p.a>0?F(t*30)%2:0),p.y+14,p.y+8)})},
 gol:function(E,t,q){var p=E.pts[0],x=E.ex;if(p)q(HI.cosa("l_porte",p.on),p.x,p.y+8,p.y-8);q(HI.cosa("l_balon",F(x.r)%2),x.x,x.y+4,x.y)},
 acarrea:function(E,t,q){q(HI.cosa("l_caps",E.n>=E.q.n),E.ex.x,E.ex.y,E.ex.y);E.pts.forEach(function(p,i){if(p.on)return;var c=E.ex.c===i;q(HI.cosa("l_tubo"),p.x,p.y-(c?44:3+M.round(M.sin(t*3+i)*2)),p.y+(c?2:0))})},
 fusible:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_fusi",p.on),p.x,p.y,p.y)})},
 marca:function(E,t,q){var x=E.ex,p=E.pts[0];if(p)q(HI.cosa("l_clap",x.f===2),p.x,p.y-40+(x.f===1?rd(M.sin(t*5)*2):0),p.y-2)},
 refugio:function(E,t,q){E.pts.forEach(function(p){q(HI.cosa("l_techo",p.on),p.x,p.y+6,p.y-14)})}};
/* filo dorado que late: lo que hay que tocar se distingue de lo que solo adorna */
var BR=new WeakMap();function filo(im,c){var o=BR.get(im);if(!o)BR.set(im,o={});if(o[c])return o[c];var w=im.width,h=im.height,s=document.createElement("canvas");s.width=w;s.height=h;var a=s.getContext("2d");a.drawImage(im,0,0);a.globalCompositeOperation="source-in";a.fillStyle=c;a.fillRect(0,0,w,h);var k=document.createElement("canvas");k.width=w+4;k.height=h+4;var g=k.getContext("2d");[[0,2],[4,2],[2,0],[2,4],[1,1],[3,1],[1,3],[3,3]].forEach(function(v){g.drawImage(s,v[0],v[1])});g.drawImage(im,2,2);return o[c]=k}
function marca(g,x,y,t){x=rd(x);y=rd(y)+(F(t*4)%2);for(var i=-7;i<=7;i++){var w=7-M.abs(i);R2(g,x-w-1,y+i,w*2+3,1,"#07050e")}for(i=-6;i<=6;i++){w=6-M.abs(i);R2(g,x-w,y+i,w*2+1,1,i<-1?"#fff2b0":i<3?"#ffd23c":"#e8902a")}R2(g,x-1,y-3,3,4,"#5a2a08");R2(g,x-1,y+2,3,2,"#5a2a08")}
var VO={};function volt(im,id){if(VO[id])return VO[id];var c=document.createElement("canvas");c.width=im.width;c.height=im.height;var g=c.getContext("2d");g.translate(im.width,0);g.scale(-1,1);g.drawImage(im,0,0);return VO[id]=c}
var A={/* encima de todos */
 orden:function(g,E,t){E.pts.forEach(function(p){for(var i=0;i<4;i++)R2(g,rd(p.x)-10+i*5,rd(p.y)-62-i*3,4,5+i*3,i<p.a?(p.on?"#3dff7a":F(t*5+i)%5?"#2cf5ff":"#fff"):"#2a2344")})},
 velas:function(g,E,t){E.pts.forEach(function(p){if(p.on)flama(g,rd(p.x),rd(p.y)-34,t,.8+p.p*1.1)})},
 rastro:function(g,E,t){E.pts.forEach(function(p){if(p.on)return;var r=11+rd(M.sin(t*5)*1.4),y=p.y-14-M.sin(t*3)*3;g.globalAlpha=.35;elip(g,p.x,y,r,r,"#8df6f2");g.globalAlpha=1;for(var i=0;i<22;i++){var a=i/22*TAU;R2(g,rd(p.x+M.cos(a)*r),rd(y+M.sin(a)*r),2,2,i>12&&i<18?"#fff":"#5ad8f0")}R2(g,rd(p.x)-6,rd(y)-7,4,3,"#fff");R2(g,rd(p.x)+4,rd(y)+4,2,2,"#d0ffff")})},
 fusible:function(g,E,t){E.pts.forEach(function(p){if(p.on)return;var v=K.fusible.verde(E,p),c=v?"#3dff7a":"#ff3d4d",x=rd(p.x),y=rd(p.y)-62;R2(g,x-6,y-6,12,12,"#07050e");R2(g,x-5,y-5,10,10,c);R2(g,x-3,y-4,3,3,"#fff")})},
 refugio:function(g,E,t){var x=E.ex,d=t-(E.ce||-9),R=N.R,L=N.LW||400,H=N.LH||700,n=d<.9?90:x.t<2.4?24:0;if(!n)return;for(var i=0;i<n;i++){var k=(i*.618+t*(d<.9?2.6:1.1))%1,px=R.P.x-L/2+((i*97.3)%L),py=R.P.y-H/2+k*H;R2(g,rd(px),rd(py),d<.9?4:2,d<.9?9:4,i%4?"#6a5a62":"#ff8a3a")}}};
var ALT={sella:34,rompe:86,patos:20,orden:86,alcanza:62,velas:62,traga:66,rastro:46,gol:70,acarrea:42,fusible:78,refugio:78};
var AN=N.MAP,oD=AN.drawAnims;AN.drawAnims=function(g,t,tp){if(oD)oD.apply(this,arguments);var R=N.R,E=R&&R.ll;if(!E||E.st!==1)return;try{if(!tp){V[E.k]&&V[E.k](g,E,t);return}A[E.k]&&A[E.k](g,E,t);var L=K[E.k].meta(E)||[],P=R.P,b=null,bd=1e9;L.forEach(function(p){var d=hy(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}});L.slice(0,8).forEach(function(p){if(E.k!=="memoria"&&E.k!=="reto"&&E.k!=="marca")marca(g,p.x,p.y-(ALT[E.k]||40),t)});if(b)HI.flecha(g,P,b.x,b.y,t,"#ffd23c");
 if(E.ex.d&&(E.k==="elige"&&E.ex.f===1||E.k==="marca"&&E.ex.f===1||E.k==="refugio"))reloj(g,rd(P.x),rd(P.y)+10,M.max(0,E.ex.t/E.ex.d),E.ex.t/E.ex.d<.35?"#ff3d4d":"#ffd23c")}catch(e){warn(e)}};
if(N.VIDA&&N.VIDA.ents){var oV=N.VIDA.ents;N.VIDA.ents=function(ents){oV.apply(this,arguments);var R=N.R,E=R&&R.ll;if(!E||E.st!==1||!Y[E.k])return;try{var t=performance.now()/1000;Y[E.k](E,t,function(im,x,y,b){im=filo(im,F(t*3)%2?"#ffd23c":"#fff0a8");y+=2;ents.push({y:b,o:{img:im,x:rd(x-im.width/2),y:rd(y-im.height+1),base:b}})})}catch(e){warn(e)}}}
if(N.LUZ&&N.LUZ.post){var oP=N.LUZ.post;N.LUZ.post=function(g,t,cx,cy,LW,LH,Q){var E=N.R&&N.R.ll;if(E&&E.st===1){E.pts.forEach(function(p){Q.push([p.x,p.y-12,E.k==="velas"&&p.on?70:56,E.k==="velas"?"#ffb84a":"#ffe9b0",p.on?.2:.34])});if(E.ex.x&&E.k==="alcanza")Q.push([E.ex.x,E.ex.y-10,80,"#ffe9a0",.24])}return oP.apply(this,arguments)}}
/* letrero chico: qué falta y cuánto tiempo */
var oH=N.hud;if(oH)N.hud=function(){var r=oH.apply(this,arguments),R=N.R,E=R&&R.ll,e=document.querySelector("#hud .llH");if(!E||E.st!==1){if(e)e.hidden=true;return r}if(!e){e=U.h("div","hisH llH");document.getElementById("hud").appendChild(e)}e.hidden=false;var x=E.q.u+(E.k==="alcanza"?" "+E.n+" %":" "+E.n+"/"+E.q.n)+" · "+M.max(0,M.ceil(E.tl||0))+" s";if(e._x!==x){e._x=x;e.textContent=x}return r};
if(N.ACH)N.ACH.push(["ll1","Yo lo llamé","Haz salir a un jefe antes de tiempo.",150],["llT","Con permiso","Haz salir antes de tiempo al jefe de cada zona.",1500]);
var st=document.createElement("style");st.textContent="#hud .hisH.llH{top:calc(124px + env(safe-area-inset-top));border-color:#ffd23c;color:#ffe9a8}";document.head.appendChild(st);
LL.abre=function(id){var R=N.R;R._llh=1;return abre(R,id||zona(R))};
})(N);
