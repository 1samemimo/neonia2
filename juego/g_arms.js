/* NEONIA · Armas: cada héroe tiene su arma insignia exclusiva; las armas compartidas ahora son propias (temática mexicana) */
(function(N){"use strict";
var W=N.WEAP;
W.disco={n:"Disco de vinilo",d:"Un disco que gira a tu alrededor y corta todo lo que toca.",k:"orbit",cd:0,dmg:7,range:26,spd:3.9,col:"#b07aff"};
W.dron={n:"Dron mensajero",d:"Dispara paquetes que persiguen al bug más cercano.",k:"homing",cd:.95,dmg:10,spd:170,col:"#3dff7a"};
W.petardo={n:"Petardo",d:"Explota en el bug más cercano y quema el área.",k:"area",cd:1.7,dmg:18,range:16,col:"#ff8a1f"};
W.sombrero={n:"Sombrero volador",d:"Sale girando y regresa a tu mano.",k:"boomerang",cd:1.4,dmg:12,spd:170,col:"#f4ecd6"};
W.lazo={n:"Lazo charro",d:"Latigazo en arco frente a ti.",k:"arc",cd:1,dmg:14,range:40,col:"#d8945a"};
W.maraca={n:"Maracas",d:"Cada sacudida suelta una onda a tu alrededor.",k:"pulse",cd:1.9,dmg:11,range:54,col:"#ffd23c"};
W.chile={n:"Chile en polvo",d:"Nube picante en cono hacia donde miras.",k:"cone",cd:.9,dmg:8,range:44,col:"#ff3d4d"};
N.EXTRA_W=["rayo","disco","dron","petardo","sombrero","lazo","maraca","chile"];
var E=N.EVO;
E.disco={p:"spd",n:"Disco de oro",d:"Tres discos dorados y más rápidos."};E.dron={p:"mag",n:"Enjambre de drones",d:"Una ráfaga de drones a la vez."};E.petardo={p:"area",n:"Castillo de fuegos",d:"Explosiones enormes en cadena."};
E.sombrero={p:"arm",n:"Sombrero de mariachi",d:"Sombreros gigantes que vuelven dos veces."};E.lazo={p:"dmg",n:"Lazo del charro mayor",d:"Un latigazo que rodea al héroe."};E.maraca={p:"cd",n:"Mariachi total",d:"Ondas seguidas al ritmo."};E.chile={p:"area",n:"Habanero",d:"Cono enorme que hace arder."};
/* íconos pixel para las armas nuevas */
N.ICW={disco:function(s,sph){s.ell(8,8,6,6,"#2a2140",sph(6,6,6,6,.1));s.ell(8,8,2,2,"#b07aff",3);s.dots([5,5,6,4],"#8a84a8",4)},
 dron:function(s,sph){s.rect(4,7,8,4,"#3dff7a",sph(6,7,6,3,.2));s.rect(2,5,4,1,"#c8c6d8",3);s.rect(10,5,4,1,"#c8c6d8",3);s.dot(8,9,"#1b1230")},
 petardo:function(s,sph,cyl){s.rect(5,5,6,9,"#ff3d4d",cyl(8,3,5,14));s.rect(5,7,6,1,"#ffd23c",3);s.cap(8,5,10,2,.6,"#c8a878",2);s.dot(11,1,"#ffd23c",4)},
 sombrero:function(s,sph){s.ell(8,11,7,2.4,"#f4ecd6",sph(6,10,7,3,.2));s.ell(8,7,3.4,3.6,"#f4ecd6",sph(7,5,4,4,.2));s.rect(5,9,6,1,"#ff3d4d",3)},
 lazo:function(s){for(var i=0;i<12;i++){var a=i/12*6.28;s.dot(8+Math.cos(a)*5,8+Math.sin(a)*4,"#d8945a",i%3?2:3)}s.cap(12,10,15,15,.6,"#d8945a",2)},
 maraca:function(s,sph){s.ell(6,6,3.6,3.6,"#ffd23c",sph(5,5,4,4,.2));s.ell(10,10,3.6,3.6,"#3dff7a",sph(9,9,4,4,.2));s.cap(4,9,2,14,.6,"#c86a3a",2);s.cap(13,8,15,4,.6,"#c86a3a",2)},
 chile:function(s,sph){s.cap(4,12,11,5,2,"#ff3d4d",sph(7,8,5,5,.2));s.cap(11,5,13,2,.7,"#3dff7a",2);s.dots([6,9,8,7],"#ff8a8a",4)}};
N.isSig=function(R,id){return R&&R.P&&R.P.h&&R.P.h.w===id};
})(N);
