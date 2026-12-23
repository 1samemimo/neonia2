/* NEONIA · Familias de armas (sinergias visibles, como las etiquetas de Brotato y Halls of Torment).
   Cada arma pertenece a una familia según cómo ataca:
   · Lanzables (bumerán, teledirigidas, rebotes, abanico, cadena)
   · Zona (auras, áreas, pulsos, rastros)
   · Mano a mano (arcos, órbitas, conos)
   2 armas de la misma familia: +12 % de daño a esa familia. 3 o más: +25 % de daño y +15 % de tamaño.
   Las fusiones cuentan las dos armas. Las cartas de nivel muestran el avance y la IA lo toma en cuenta. */
(function(N){"use strict";
var FAM={lan:{n:"Lanzables",c:"#ffd23c",k:["boomerang","homing","ricochet","fan","chain"]},zon:{n:"Zona",c:"#ff4fd8",k:["aura","area","pulse","trail"]},man:{n:"Mano a mano",c:"#3dff7a",k:["arc","orbit","cone"]}};
N.FAM=FAM;
function famOf(id){var W=N.WEAP[id];if(!W)return null;for(var f in FAM)if(FAM[f].k.indexOf(W.k)>=0)return f;return null}
N.famOf=famOf;
function counts(P){var c={lan:0,zon:0,man:0};(P.w||[]).forEach(function(w){var f=famOf(w.id);if(f)c[f]++;if(w.fb){var f2=famOf(w.fb.id);if(f2)c[f2]++}});return c}
N.famCounts=counts;
var cache={t:-1,c:null};
function cur(){var R=N.R;if(!R||!R.P)return null;if(cache.r!==R||cache.t!==R.t||cache.n!==R.P.w.length){cache.r=R;cache.t=R.t;cache.n=R.P.w.length;cache.c=counts(R.P)}return cache.c}
N.famMul=function(id,kind){var c=cur(),f=famOf(id);if(!c||!f)return 1;var n=c[f];if(kind===0)return n>=3?1.25:n>=2?1.12:1;return n>=3?1.15:1};
function tierTxt(n){return n>=3?"+25 % daño · +15 % tamaño":n>=2?"+12 % daño":"—"}
/* chips en las cartas de nivel */
var oMark=N.PROG&&N.PROG.mark;
function chips(row,list){var R=N.R;if(!R||!R.P||!list)return;var c=counts(R.P),cards=row.querySelectorAll(".card");list.forEach(function(ch,i){var el=cards[i];if(!el||ch.k!=="w")return;var f=famOf(ch.id);if(!f)return;var o=el.querySelector(".famc");if(o)o.remove();
 var has=R.P.w.some(function(w){return w.id===ch.id||(w.fb&&w.fb.id===ch.id)}),n=c[f]+(has?0:1),F=FAM[f],t=document.createElement("i");t.className="famc";t.style.setProperty("--c",F.c);
 t.innerHTML=F.n+" <b>"+Math.min(n,3)+"/3</b>"+(n>=2&&!has&&n<=3?" <u>"+tierTxt(n)+"</u>":"");el.appendChild(t)})}
if(oMark)N.PROG.mark=function(row,list){var r=oMark.apply(this,arguments);try{chips(row,list)}catch(e){}return r};
/* la IA valora completar familia */
var oScore=N.PROG&&N.PROG.score;if(oScore)N.PROG.score=function(c){var r=oScore.apply(this,arguments),R=N.R;try{if(R&&R.P&&c&&c.k==="w"&&c.nw){var f=famOf(c.id),n=counts(R.P)[f]+1;if(n===2){r.s+=1.6;r.why="Activa la familia "+FAM[f].n+" (2/3)"}else if(n===3){r.s+=3;r.why="Completa la familia "+FAM[f].n+" (3/3)"}}}catch(e){}return r};
/* HUD: aviso al activar una familia */
var last={};var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||!R.P||N.scr!=="game")return;if(last.r!==R){last={r:R,c:{lan:0,zon:0,man:0}}}var c=counts(R.P);for(var f in c){var a=last.c[f],b=c[f];if(b>a&&(b===2||b===3)){N.toast("Familia "+FAM[f].n+" "+b+"/3",tierTxt(b)+" a tus armas de "+FAM[f].n.toLowerCase())}}last.c=c};
/* biblia: pestaña en la biblia de objetos (texto) */
N.FAM_TXT="Cada arma pertenece a una familia: Lanzables, Zona o Mano a mano. Con 2 de la misma familia ganan +12 % de daño; con 3, +25 % de daño y +15 % de tamaño. Las fusiones cuentan las dos armas.";
})(N);
