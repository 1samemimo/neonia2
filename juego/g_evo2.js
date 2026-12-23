/* NEONIA · Evoluciones con lógica: cada arma evoluciona con una pasiva que tiene que ver con ella */
(function(N){"use strict";
var PS=N.PASS,E=N.EVO;
/* pasivas nuevas, cada una con un motivo para existir */
PS.tele={n:"Telescopio",d:"+12 % de velocidad de proyectiles y +5 % de daño.",ic:"#8fb8ff"};
PS.usb={n:"Memoria USB",d:"Armas 6 % más rápidas y +15 % de alcance para recoger.",ic:"#3dff7a"};
PS.para={n:"Pararrayos",d:"+8 % de daño y +6 % de tamaño de ataques.",ic:"#fff36b"};
PS.vela={n:"Veladora",d:"+6 % de daño y recuperas 0.08 de vida por segundo.",ic:"#ffb02e"};
PS.trompo={n:"Trompo",d:"+7 % de velocidad y +6 % de tamaño de ataques.",ic:"#ff6b3d"};
PS.abanico={n:"Abanico",d:"+9 % de tamaño de ataques y armas 3 % más rápidas.",ic:"#ff4fd8"};
PS.esten={n:"Esténcil",d:"+10 % de tamaño de ataques y +4 % de daño.",ic:"#2cf5ff"};
N.pasMul=function(P,o){var p=P.pas||{};if(p.tele){o.ps*=1+.12*p.tele;o.dmg*=1+.05*p.tele}if(p.usb){o.cd*=1-.06*p.usb;o.mag*=1+.15*p.usb}if(p.para){o.dmg*=1+.08*p.para;o.area*=1+.06*p.para}
 if(p.vela)o.dmg*=1+.06*p.vela;if(p.trompo){o.spd*=1+.07*p.trompo;o.area*=1+.06*p.trompo}if(p.abanico){o.area*=1+.09*p.abanico;o.cd*=1-.03*p.abanico}if(p.esten){o.area*=1+.1*p.esten;o.dmg*=1+.04*p.esten}};
/* la veladora cura poquito */
var U0=N.update;N.update=function(dt){U0.apply(this,arguments);var R=N.R;if(!R||!R.P||R.over||R.paused)return;var P=R.P,v=P.pas&&P.pas.vela;if(v&&P.hp>0&&P.hp<P.max&&!(R.pk&&R.pk.sed))P.hp=Math.min(P.max,P.hp+.08*v*(R.rk&&R.rk.heal||1)*(dt||0))};
/* cada evolución: pasiva que tiene sentido + por qué */
function ev(id,p,n,d,why){if(!E[id])E[id]={};E[id].p=p;if(n)E[id].n=n;if(d)E[id].d=d;E[id].why=why}
ev("estrella","tele",null,null,"Con el telescopio, Nova apunta a las estrellas lejanas: regresan gigantes y estallan.");
ev("llave","cd",null,null,"La batería sobrecarga la llave voltaica y cada golpe suelta una tormenta de rayos.");
ev("niebla","abanico",null,null,"El abanico revuelve la niebla hasta volverla un tifón que jala a los bugs.");
ev("cursor","usb",null,null,"Con la USB guardas una copia: los cursores pueden deshacer bugs.");
ev("yoyo","trompo",null,null,"Juguetes de barrio: el trompo le enseña al yo-yo a girar como ciclón.");
ev("monedas","mag",null,null,"El imán junta las monedas: rebotan más y sueltan chips.");
ev("nitro","spd",null,null,"Con tenis nuevos corres tanto que el fuego te sigue aunque te detengas.");
ev("error","usb",null,null,"La USB trae un virus: los cuadros de error truenan todo con pantallazo azul.");
ev("bajo","area",null,null,"El altavoz amplifica el bajo hasta el drop.");
ev("aerosol","esten",null,null,"Con el esténcil, los rayones del aerosol se vuelven un mural que dura.");
ev("chancla","arm",null,null,"La chancla y el rebozo de mamá: nadie se le escapa.");
ev("aullido","vela",null,null,"Xolo guía a las almas: con la veladora su aullido deja un camino de cempasúchil.");
ev("zarpazo","hp",null,null,"Más corazón, más vidas: Pomeo saca sus siete vidas.");
ev("papas","reg",null,null,"Papas con taquito: el combo agrandado.");
ev("rayo","para",null,null,"El pararrayos atrae la tormenta: caen tres rayos a la vez.");
ev("disco","area",null,null,"El altavoz pone el vinilo a todo volumen: disco de oro.");
ev("dron","cd",null,null,"Con más batería, el dron llama a todo el enjambre.");
ev("petardo","vela",null,null,"La veladora prende la mecha: castillo de fuegos artificiales.");
ev("sombrero","arm",null,null,"Sombrero y rebozo: traje completo de mariachi.");
ev("lazo","dmg",null,null,"Con fuerza de charro, el lazo da la vuelta completa.");
ev("maraca","area",null,null,"El altavoz pone a todo el mariachi a sonar al ritmo de las maracas.");
ev("chile","abanico",null,null,"El abanico avienta el polvo de chile mucho más lejos: habanero.");
N.evoWhy=function(id){return E[id]&&E[id].why||""};
/* íconos pixel nativos 16×16 */
N.ICP={
 tele:function(s,sph,cyl,flat){s.cap(3,12,12,5,1.6,"#3a4a8a",flat(3));s.cap(10,6,13,4,2,"#8fb8ff",sph(11,4,3,3,.2));s.cap(6,11,5,15,.6,"#c8c6d8",2);s.cap(7,11,9,15,.6,"#c8c6d8",2);s.dot(13,3,"#ffffff");s.dot(2,2,"#ffd23c");s.dot(14,9,"#ffd23c")},
 usb:function(s,sph,cyl,flat){s.rect(3,6,8,6,"#3dff7a",sph(6,7,5,4,.2));s.rect(11,7,4,4,"#d8dce8",flat(3));s.rect(12,8,1,1,"#1b1230",3);s.rect(13,9,1,1,"#1b1230",3);s.rect(5,8,3,2,"#1f9e5a",3)},
 para:function(s,sph,cyl,flat){s.cap(8,4,8,15,.7,"#c8c6d8",flat(3));s.poly([8,0,10,4,6,4],"#c8c6d8",sph(7,2,3,3,.2));s.poly([12,3,9,8,11,8,8,13,14,6,11,6,13,3],"#fff36b",sph(11,6,3,4,.2))},
 vela:function(s,sph,cyl,flat){s.rect(5,7,6,8,"#f4ecd6",cyl(8,7,3,15));s.rect(5,10,6,2,"#ff4fd8",3);s.ell(8,4,1.8,3,"#ffb02e",sph(8,3,2,3,.3));s.dot(8,4,"#fff1a8");s.dot(8,6,"#1b1230")},
 trompo:function(s,sph,cyl,flat){s.poly([2,6,14,6,8,15],"#ff6b3d",sph(6,7,6,5,.2));s.rect(2,6,12,1,"#ffd23c",3);s.rect(2,8,12,1,"#3dff7a",3);s.cap(8,2,8,5,.8,"#d8945a",2)},
 abanico:function(s,sph,cyl,flat){for(var i=0;i<7;i++){var a=Math.PI*(1.05+i*.15);s.cap(8,13,8+Math.cos(a)*7,13+Math.sin(a)*8,1.1,i%2?"#ff4fd8":"#ffb0ec",2)}s.ell(8,13,1.6,1.6,"#d8945a",2)},
 esten:function(s,sph,cyl,flat){s.rect(2,2,12,11,"#2cf5ff",flat(3));s.poly([8,4,9,7,12,7,10,9,11,12,8,10,5,12,6,9,4,7,7,7],"#1b1230",3);s.rect(3,13,2,2,"#ff4fd8",3);s.rect(11,13,1,3,"#ff4fd8",3);s.rect(7,13,1,2,"#ff4fd8",3)},
 poema:function(s,sph,cyl,flat){s.rect(3,2,10,12,"#f4ecd6",flat(3));s.rect(5,4,6,1,"#8a84a8",3);s.rect(5,6,5,1,"#8a84a8",3);s.rect(5,8,6,1,"#8a84a8",3);s.ell(10,11,2,1.6,"#ff8fc0",sph(9,10,2,2,.2))}};
/* firma: mejora exclusiva de cada héroe (su arma insignia y su especial) */
var FIR={nova:"Polvo de estrellas",volt:"Bobina Tesla",kumo:"Nube cerrada",pixa:"Código fuente",brinco:"Cuerda de competencia",zafira:"Alcancía de oro",turbo:"Turbina",glitchy:"Bucle infinito",bombo:"Bocinas de sonidero",grafi:"Firma de la crew",lupe:"Chancla bendita",xolo:"Collar de cempasúchil",pomeo:"Cascabel de la azotea",papitas:"Nube esponjosa"};
function hero(){var R=N.R;return R&&R.P&&R.P.h}
PS.firma={ic:"#ffd23c"};
Object.defineProperty(PS.firma,"n",{get:function(){var H=hero();return H&&FIR[H.id]?FIR[H.id]:"Firma del héroe"}});
Object.defineProperty(PS.firma,"d",{get:function(){var H=hero();if(!H)return"Tu arma insignia pega 10 % más y tu especial se recarga 8 % más rápido.";var W=N.WEAP[H.w],sp=(H.esp||"").split(":")[0];return"Solo para ti: "+(W?W.n:"tu arma")+" pega 10 % más y «"+sp+"» se recarga 8 % más rápido."}});
var AC=N.applyChoice;N.applyChoice=function(c){var r=AC.apply(this,arguments);try{if(c&&c.k==="p"&&c.id==="firma"&&N.R&&N.R.P)N.R.P.spcCD*=.92}catch(e){}return r};
N.ICP.firma=function(s,sph,cyl,flat){s.ell(8,8,6.5,6.5,"#ffd23c",sph(6,6,7,7,.2));s.ell(8,8,4.5,4.5,"#c08a10",2);s.poly([8,4,9,7,12,7,9.5,9,10.5,12,8,10.5,5.5,12,6.5,9,4,7,7,7],"#fff1a8",3)};
})(N);
