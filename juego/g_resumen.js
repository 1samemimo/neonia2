/* NEONIA · Resumen que motiva (técnica de "casi lo logras" que usan VS y Brotato):
   en la pantalla final se ve quién te tumbó y cuál es tu siguiente meta concreta (la mejora de taller más cercana). */
(function(N){"use strict";
function nm(src){if(!src)return null;if(typeof src==="string")return null;if(src.boss||src.mini){var D=N.BOSS&&N.BOSS.D&&N.BOSS.D[src.bid];return D?D.n:"un jefe"}var E=typeof EN!=="undefined"&&EN.E&&EN.E[src.t];return E&&E.n?(src.elite?E.n+" élite":E.n):null}
var oH=N.AI&&N.AI.hurt;if(oH)N.AI.hurt=function(src){var R=N.R;if(R){var n=nm(src);if(n)R.lastBy=n;else if(typeof src==="string")R.lastBy=src}return oH.apply(this,arguments)};
function goal(){var S=N.S,best=null;(N.TALLER||[]).forEach(function(u){var lv=(S.up&&S.up[u.id])||0;if(lv>=u.max||!u.c||u.c[lv]==null)return;var cost=u.c[lv],falta=cost-S.chips;if(!best||falta<best.falta)best={u:u,lv:lv,cost:cost,falta:falta}});return best}
var oR=N.results;N.results=function(win){var R=N.R,by=R&&R.lastBy,r=oR.apply(this,arguments);try{var d=document.querySelector("#ov .res.win,#ov .res.lose");if(!d||d.querySelector(".rnext"))return r;var row=d.querySelector(".rrow");
 var box=document.createElement("div");box.className="rnext";var html="";if(d.classList.contains("lose")&&by)html+="<span class='rby'>Te tumbó: <b>"+by+"</b></span>";
 var g=goal();if(g){html+=g.falta<=0?"<span class='rgo ok'>¡Ya te alcanza! <b>"+g.u.n+" nv "+(g.lv+1)+"</b> en el Taller ("+g.cost+" chips)</span>":"<span class='rgo'>Siguiente meta: <b>"+g.u.n+" nv "+(g.lv+1)+"</b> · te faltan "+g.falta.toLocaleString("es-MX")+" chips</span><i><u style='width:"+Math.max(4,Math.min(100,Math.round(N.S.chips/g.cost*100)))+"%'></u></i>"}
 if(!html)return r;box.innerHTML=html;if(row)d.insertBefore(box,row);else d.appendChild(box)}catch(e){}return r};
})(N);
