/* NEONIA · LA CENTRAL: gente, sonidos del lugar, historia, papeles, logros y Códice. Todo sigue a BIBLIA.md (Las Orillas, tercer nivel). */
(function(N){"use strict";
var C=N&&N.CENTRAL;if(!C||!N.STORY)return;var ST=N.STORY,OP="op",NX="nx",MA=Math;
/* ---------- vecinos: cada quien junto a su puesto ---------- */
C.gente=function(m){var L=[],n=0;function per(p,x,y,d){n++;L.push({p:p,x:x,y:y,v:(n*7)%20,s:(n*.37)%1,st:0,t:0,d:d||1})}function bic(k,x,y,q){for(var i=0;i<(q||1);i++){var X=x+i*20,Y=y+i*8;L.push({k:k,x:X,y:Y,hx:X,hy:Y,z:0,vz:0,vx:0,vy:0,f:i*3,s:(X*.013)%1,v:i,d:i?-1:1,st:0,t:0})}}
 /* andenes */[[330,300,1],[440,340,-1],[900,300,-1],[1010,330,1],[1560,320,1],[1650,280,-1],[2120,330,1],[2210,300,-1]].forEach(function(q){per("obrero",q[0],q[1],q[2])});
 /* frutas */per("marchanta",205,644,1);per("vecina",250,690,-1);per("marchanta",470,644,-1);per("vecina",420,700,1);per("nina",446,706,-1);per("marchanta",330,868,1);per("vecino",290,890,1);
 /* chiles */per("marchanta",2090,634,1);per("vecino",2130,690,1);per("marchanta",2362,634,-1);per("vecina",2330,690,1);per("vecina",2300,830,-1);
 /* nave 9: las que arman coronas */per("marchanta",300,1296,1);per("marchanta",400,1300,-1);per("familia",165,1240,1);per("familia",520,1238,-1);per("vecina",250,1376,1);per("marchanta",150,1436,1);per("marchanta",540,1436,-1);
 /* pescados */per("taquero",910,1186,1);per("taquero",1070,1186,-1);per("vecina",960,1250,1);per("taquero",990,1330,1);per("vecino",1120,1400,-1);bic("gato",860,1250);bic("gato",1200,1410);
 /* fondas */per("vecino",1386,1288,1);per("obrero",1430,1290,-1);per("familia",1690,1290,1);per("obrero",1735,1288,-1);per("vecina",1530,1488,1);per("obrero",1580,1488,-1);bic("gato",1640,1400);
 /* verdura */per("marchanta",2110,1214,1);per("vecina",2150,1270,-1);per("marchanta",2290,1214,-1);per("vecino",2300,1390,1);
 /* altar */per("obrero",1210,1772,1);per("obrero",1352,1772,-1);per("familia",1180,1720,1);bic("paloma",1010,1700,3);bic("paloma",2300,1690,3);bic("paloma",700,300,2);
 m.vida={id:"central",taxi:[],tt:1e9,L:L.filter(function(q){return m.cell(q.x,q.y)===0||q.k})}};
/* ---------- capítulo ---------- */
C.CH={id:"central",t:"El kilo completo",
 pre:[[OP,"Aquí Elizabeth. Esta es la central de abastos. Nunca ha cerrado. Ni cuando se fue la luz."],[NX,"La gente se guiaba por el reloj de la nave. Le pedí que no se detuviera. No supe explicarle para qué."],[OP,"Pues ya no da la hora: da órdenes. Cada campanada cambia el turno. Fíjate en la manecilla antes que en los bugs."]],
 mid:[OP,"¿Oyes esas llantas? Es el Diablero del Andén 13. Lleva la carga de todos y nadie le ha dicho que ya puede descansar."],
 boss:[NX,"ANTES PONÍA PILÓN. YO LE BORRÉ ESA PARTE. CREÍ QUE ERA UN ERROR DE SUMA."],
 post:[[OP,"Dio el kilo completo. Y encima, una naranja."],[NX,"No me sale la cuenta. Le sobra una."],[OP,"No sobra. Se llama pilón. Es lo que das cuando no te lo están pidiendo."],[NX,"La ingeniera comía aquí los jueves. Pedía caldo para uno y siempre pagaba dos."],[OP,"¿Y para quién era el otro?"],[NX,"Todavía lo estoy calculando."]],
 frag:["El vale de las 4:10","Un caldo pagado y nunca cobrado, a nombre de G. A. La señora de la fonda guardó el vale once años, por si volvía. No me lo quiso dar a mí. Dijo que el hambre no se transfiere."]};
if(N.LLEGA_FR)N.LLEGA_FR.central="Se compra, se vende y se fía. Lo que diga el reloj.";
/* ---------- cuatro papeles perdidos ---------- */
if(N.LORE&&N.LORE.ARC){N.LORE.ARC.central=[
 ["Vale","Fonda de la Nave 9, sellado 4:10","Vale por un caldo grande, con limón aparte. A nombre de: G. A. Pagado. No ha pasado por él."],
 ["Memorándum","Pegado junto al reloj","SE ELIMINA EL PILÓN. NO ESTÁ JUSTIFICADO. A partir de hoy el kilo pesará exactamente un kilo. ATENTAMENTE, DIRECCIÓN."],
 ["Recado","Escrito en una caja de jitomate","Al que le toque el turno de las cuatro: ya nadie sube a Dirección desde hace años. Toqué la puerta. Está abierta y hay polvo. Entonces, ¿quién le da cuerda al reloj?"],
 ["Tarjeta","Clavada en una corona de flores","Para la que venía los jueves. Las muchachas de la Nave 9 no sabemos si se fue o nomás se tardó. Por eso la corona no dice «descanse». Dice «aquí la esperamos»."]];
 if(N.LORE.IDS&&N.LORE.IDS.indexOf("central")<0)C.regs.push(function(){N.LORE.IDS.push("central")});
 if(N.LORE.RAD&&!N.LORE.RAD.central)N.LORE.RAD.central=[[[OP,"Si pasa un diablito, súbete. Se vale. Todos lo hicimos de niños."]],[[OP,"Las señoras de las flores trabajan de noche para que en la mañana ya haya con qué pedir perdón."]],[[NX,"HAY CUATRO TURNOS. NINGUNO DICE DESCANSO."],[OP,"Entonces el error no está en la gente, ¿verdad?"],[NX,"LO ESTOY REVISANDO."]],[[OP,"La Romana te pesa y se acuerda. Date una vuelta completa corriendo y se le va la cuenta."]]]}
/* ---------- logros ---------- */
C.regs.push(function(){if(N.ACH)[["b_central","Con todo y pilón","Haz que La Báscula Mayor dé el kilo completo.",300],["central_raite","Aventón","Atropella 12 bugs en un solo viaje en diablito.",150],["central_parejo","Todo parejito","Equilibra los platos de La Báscula Mayor tres veces en una pelea.",250]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)})});
/* ---------- la radio del capítulo, solo en partida de uno ---------- */
function S(){var s=N.S.story;if(!s||typeof s!=="object")s=N.S.story={pre:{},frag:{}};s.pre=s.pre||{};s.frag=s.frag||{};return s}
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments),R=N.R;try{if(R&&R.S&&R.S.id==="central"&&!R.story&&o&&!o.coop&&!o.daily&&!R.coop){R.story=C.CH;R.stM=0;R.stB=0;R.stTut=!N.S.seen.tut;
 if(!S().pre.central){R.storyHold=1;if(R.cam&&R.P){R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-N.LH/2}var p0=false;Object.defineProperty(R,"paused",{configurable:true,get:function(){return p0||!!this.storyHold},set:function(v){p0=v}});setTimeout(function(){if(N.R!==R)return;function habla(){if(N.R!==R)return;ST.play(C.CH.pre,{title:"Las Orillas · "+C.CH.t,done:function(){S().pre.central=1;try{N.save()}catch(e){}R.storyHold=0;if(!p0&&ST.go)ST.go()}})}if(N.LLEGA)N.LLEGA(R,habla);else habla()},120)}}}catch(x){C.warn(x);if(R)R.storyHold=0}return r};
var oRes=N.results;N.results=function(win){var r=oRes.apply(this,arguments),R=N.R;try{if(R&&R.story===C.CH){var b=document.querySelector("#ov .stFrag b"),e=document.querySelector("#ov .stFrag em");if(b)b.textContent=C.CH.frag[0];if(e)e.textContent="Las Orillas";if((win||R.wonOnce)&&!S().pre.central_fin){S().pre.central_fin=1;try{N.save()}catch(x){}setTimeout(function(){if(document.querySelector("#ov .res"))ST.play(C.CH.post,{title:"Las Orillas · "+C.CH.t})},1500)}}}catch(x){C.warn(x)}return r};
/* ---------- Códice: cómo se le gana a cada uno ---------- */
var CX={bascula:"Nunca fue mala: cuidaba que nadie se llevara menos de lo justo. Primero pesa el piso, y la losa que sube es la segura. Luego los platos: lleva los bugs al otro lado o véncelos hasta que queden iguales, y se le abre la carátula. Al final cruza las manecillas cuando suene la campana.",diablero:"Cargado casi no le duele. Túmbale las cinco cajas, quítate cuando salga sin freno y pégale los cuatro segundos que tarda en levantarse."};
if(N.CODEX&&N.CODEX.bosses){var oB=N.CODEX.bosses;N.CODEX.bosses=function(){var L=oB.apply(this,arguments);if(!C.activa)L=L.filter(function(b){return!CX[b.id]});L.forEach(function(b){if(CX[b.id]&&b.k>0)b.w=(b.w||"La Central")+"<br><small>"+CX[b.id]+"</small>"});return L}}
/* ---------- sonidos del lugar: murmullo de mercado, frigoríficos, radio de cada local ---------- */
if(SFX&&SFX._amb&&SFX._amb.W)SFX._amb.W.central={c:[["murmullo",.6],["engranes",.18],["tunel",.14]],s:[["rechina",13,.2,"l"],["radioV",24,.3,"m"],["vapor",12,.26,"e:vapor",.1],["plancha",17,.26,"e:vapor"],["chiflido",36,.14,"l",.1],["gritos",29,.2,"l",.12],["relevo",41,.18,"l"],["paloma",47,.2,"m"]]};
})(window.N);
