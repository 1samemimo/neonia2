/* NEONIA · de qué está hecho cada jefe: material → textura del pincel RELIEVE (px.js) */
(function(N){"use strict";
N.TEXJ={
mariachi:{hu:"humo",ch:"tela",or:"oro",ma:"madera",mc:"madera",so:"tela",ca:"hueso",mo:"tela",bi:"cabello",ca2:"tela"},
rataMetro:{pe:"pelo",pa:"pelo",pi:"piel",bo:"cuero",go:"tela",ca:"mezclilla",di:"hueso"},
pinatero:{pi:"piel",pl:"mezclilla",je:"mezclilla",hu:"cuero",r:"papel",y:"papel",c:"papel",g:"papel",v:"papel",o:"papel",ro:"papel",b:"papel"},
gelaton:{ge:"gel",g2:"gel",le:"masa",va:"vidrio",cr:"masa",ce:"chicle",cu:"cromo"},
reina:{al:"vidrio",pa:"escama",co:"madera",ne:"pelo",am:"pelo",ve:"piel",vo:"piel",pe:"lana",ba:"x"},
megaEmb:{pe:"cuero",la:"metal",ox:"metal",va:"cuero",hu:"hueso",ne:"goma",am:"metal"},
fortaleza:{na:"metal",la:"metal",os:"metal",am:"metal",ci:"pantalla",ro:"metal",bl:"metal"},
toro:{ro:"cuero",me:"metal",ne:"goma",cu:"cuero",hu:"hueso",am:"oro",az:"metal",cr:"cuero"},
ventanota:{ma:"metal",co:"pantalla",az:"vidrio",ro:"vidrio",bl:"tela",am:"oro",vi:"vidrio"},
alebrije:{mg:"escama",ci:"pluma",am:"escama",na:"pelo",vd:"escama",mo:"pluma",cr:"hueso"},
rudo:{pi:"piel",ne:"cuero",ro:"cuero",am:"oro",la:"cromo",go:"goma",hu:"hueso"},
montacargas:{am:"metal",ne:"goma",la:"cromo",ro:"metal",mg:"piel",ma:"madera",bl:"hueso"},
trajinera:{ro:"madera",am:"madera",vd:"madera",az:"madera",ma:"madera",ne:"tela",ba:"piel",cr:"madera",na:"flor",mg:"flor",ag:"x",la:"metal",in:"tela",cb:"metal"},
mascota:{mo:"pelo",cr:"hueso",am:"tela",ci:"goma",ro:"cuero",ne:"cuero",bl:"cromo",ma:"piel"},
jaguar:{am:"pelo",cr:"pelo",pi:"piel",ma:"madera",ob:"vidrio",ro:"tela",vd:"pluma",ci:"pluma",or:"oro",mo:"tela"},
dron:{la:"metal",ne:"metal",ci:"vidrio",am:"metal",ro:"metal",bl:"metal",hz:"x",hr:"x"},
torre:{la:"metal",os:"metal",ce:"cromo",am:"metal",ro:"metal",ne:"metal",na:"metal"},
catrina:{ve:"tela",vi:"tela",en:"tela",co:"tela",hu:"hueso",so:"tela",pl:"pluma",p2:"pluma",ce:"flor",cr:"masa",oo:"oro",hm:"tela",nm:"cabello",pe:"cabello",gl:"tela"},
bache:{as:"piedra",cp:"piedra",co:"piedra",cn:"metal",cd:"metal",bl:"metal",am:"piedra",ng:"piedra",va:"metal",tu:"metal",la:"metal",bo:"x",ag:"x",hm:"humo"},
enmascarado:{pi:"piel",ma:"tela",mb:"tela",ca:"tela",li:"tela",tr:"tela",bo:"cuero",oo:"oro",vn:"tela",qu:"escama",hu:"hueso",oj:"x",al:"vidrio",lu:"x",el:"escama"},
pinatota:{r:"papel",y:"papel",c:"papel",g:"papel",o:"papel",v:"papel",b:"papel",ca:"madera",cb:"madera",cu:"madera",ba:"piel",nk:"x",dv:"papel",pa:"madera",ne:"papel"},
antenon:{ro:"metal",bl:"metal",tz:"metal",ac:"cromo",pt:"metal",ng:"metal",ma:"madera",bs:"metal",pz:"pantalla",cy:"x",ca:"metal",cb:"cromo",am:"metal",ce:"metal"},
rueda:{st:"metal",ac:"cromo",so:"oro",ra:"oro",rb:"cuero",da:"x",t1:"tela",t2:"tela",cr:"hueso",fo:"x",fa:"tela",r:"tela",c:"tela",g:"tela",o:"tela",v:"tela",oj:"x"},
tren:{ne:"metal",fu:"metal",te:"metal",am:"metal",ve:"vidrio",da:"x",ac:"metal",cr:"cromo",oj:"x",ro:"piel",bo:"x"},
virus:{me:"virus",mf:"virus",cp:"piedra",ce:"x",es:"cuero",ep:"piel",cb:"metal",ac:"x",mt:"metal",vn:"metal",am:"oro",oo:"oro",da:"x",bo:"hueso",ir:"x",or:"x"},
ajolote:{pi:"piel",pz:"x",ba:"piel",gi:"pluma",gl:"pluma",ga:"hueso",bo:"x",le:"piel",ve:"tela",fl:"flor",ag:"x",av:"x",pl:"tela"},
neoniaexe:{mr:"metal",ti:"vidrio",fd:"pantalla",es:"piel",ir:"x",li:"metal",or:"oro",al:"pluma",a2:"pluma",ma:"metal",un:"vidrio",ca:"metal",ce:"flor",cr:"masa",hu:"hueso"},
serpiente:{es:"escama",be:"hueso",p1:"pluma",p2:"pluma",p3:"pluma",or:"oro",ti:"x",bo:"x",le:"piel",di:"hueso",ja:"vidrio",so:"oro"},
arbitro:{sk:"piel",ne:"tela",je:"tela",bl:"tela",ac:"x",ro:"tela",mt:"cromo",ta:"x",pa:"pantalla",cu:"tela"},
antivirus:{bl:"tela",cu:"tela",ca:"piel",pe:"cabello",mt:"metal",m2:"cromo",vi:"vidrio",bu:"vidrio",re:"tela",in:"tela"},
tortilladora:{mt:"metal",m2:"metal",or:"metal",ma:"masa",di:"hueso",bo:"x",hu:"humo",be:"goma",ca:"x",vp:"humo"},
apagon:{hu:"humo",h2:"humo",mt:"metal",vd:"cromo",ca:"goma",c2:"goma",ce:"cromo",cu:"cromo",ne:"x",co:"metal"},
mia:{ha:"cabello",hb:"cabello",oi:"pelo",ro:"tela",bl:"tela",en:"tela",co:"tela",fa:"tela",me:"tela",za:"cuero",mo:"tela",pl:"cromo",sa:"cromo"},
saul:{ha:"x",gu:"tela",pa:"mezclilla",cu:"cuero",yu:"madera",au:"cromo",mq:"madera",qu:"masa",hb:"x",pu:"tela"},
badbuncio:{ha:"cabello",cr:"cabello",cb:"cabello",cl:"cabello",oi:"pelo",vc:"tela",rf:"x",pt:"cromo",sh:"tela",pa:"mezclilla",bt:"cuero",ca:"chicle",cu:"cuero",me:"cromo",az:"tela",bl:"metal",ju:"goma",na:"chicle"},
apagador:{ca:"tela",c2:"tela",va:"x",ma:"hueso",un:"hueso",pl:"metal",ro:"x",vd:"tela",mt:"metal"}};
/* bugs: solo los que ganan con el pincel nuevo a su tamaño (los demás se quedan con el suyo, revisados uno por uno) */
if(typeof EN!=="undefined"){var FM={maq:"metal",gel:"gel",con:"piedra",bar:"cuero",pap:"papel",vid:"vidrio",plu:"pelo",puf:"pelo",fan:"humo",mas:"masa"},SI={},TC={};
"bitito zumbi tanque escupin embestidor bomba gelatin mini fantasmin antenita pulpo pinatin iman mmod msub cono globo letrero sabana torniquete vagon disco traga algodon patito masa ajolotito jaguarcito probeta chispa foco fragmento mariachi rataMetro pinatero foquito canastilla serpiseg".split(" ").forEach(function(k){SI[k]=1});
EN.txDe=function(id,D){if(!SI[id]||PX.LOOK.bugs===0)return null;var o=TC[id];if(o)return o;var m=FM[N.AE&&N.AE.fam&&N.AE.fam[id]]||"x";o=TC[id]={};Object.keys(D.pal).forEach(function(k){o[k]=k==="e"||k==="skin"||PX.toHsv(D.pal[k])[2]<20?"x":m});return o}}
})(N);
