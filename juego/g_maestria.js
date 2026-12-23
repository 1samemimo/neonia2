/* NEONIA · Maestría por héroe (como los retos por personaje de Brotato y VS): 4 retos con premio para cada héroe,
   así todos valen la pena. Se ven en la pantalla de Héroes y avisan en la partida cuando cumples uno. */
(function(N){"use strict";
var GOALS=[{id:"win",n:"Gana una zona",c:150},{id:"lv",n:"Llega a nivel 15 en una partida",c:150},{id:"evo",n:"Evoluciona un arma",c:200},{id:"limpio",n:"Vence a un jefe final sin recibir daño en la pelea",c:400}];
N.MAST={GOALS:GOALS};
function S(){return N.S.mast||(N.S.mast={})}
function hn(id){return typeof CH!=="undefined"&&CH.D[id]?CH.D[id].n:id}
function done(hero,g){var s=S();return !!(s[hero]&&s[hero][g])}
N.MAST.count=function(hero){var s=S()[hero]||{};return GOALS.filter(function(g){return s[g.id]}).length};
function give(hero,gid,live){var s=S();s[hero]=s[hero]||{};if(s[hero][gid])return false;s[hero][gid]=Date.now();var G0=GOALS.filter(function(g){return g.id===gid})[0];N.S.chips+=G0.c;N.S.earned=(N.S.earned||0)+G0.c;
 var n=N.MAST.count(hero);if(N.unlock){N.unlock("reto1");if(n>=GOALS.length)N.unlock("maestro");if(N.HEROES.every(function(h){return N.MAST.count(h.id)>=GOALS.length}))N.unlock("granmaestro")}
 try{N.save()}catch(e){}if(live&&N.toast)N.toast("Maestría de "+hn(hero)+" "+n+"/"+GOALS.length,G0.n+" · +"+G0.c+" chips");return true}
/* en la partida */
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||!R.P||N.scr!=="game"||R.coop)return;var P=R.P;
 if(P.lv>=15)give(P.id,"lv",true);if(!R._mEvo&&P.w.some(function(w){return w.ev||(w.fb&&w.fb.ev)})){R._mEvo=1;give(P.id,"evo",true)}};
var oR=N.results;N.results=function(win){var R=N.R,got=[];if(R&&R.P&&!R.coop&&!R.shown){var h=R.P.id,w=win||R.wonOnce;if(w&&give(h,"win"))got.push("win");if(w&&R.bossNoDmg&&!R.inf&&give(h,"limpio"))got.push("limpio")}
 var r=oR.apply(this,arguments);if(got.length){try{var d=document.querySelector("#ov .res.win,#ov .res.lose");if(d){var x=document.createElement("div");x.className="rmast";x.innerHTML="★ Maestría de "+hn(R.P.id)+": "+got.map(function(g){var G0=GOALS.filter(function(q){return q.id===g})[0];return G0.n+" (+"+G0.c+")"}).join(" · ");var row=d.querySelector(".rrow");if(row)d.insertBefore(x,row);else d.appendChild(x)}}catch(e){}}return r};
/* pantalla de héroes: retos del héroe elegido y estrellas en la lista */
var SCR=N.UI.SCR,oH=SCR.heroes;SCR.heroes=function(u){var r=oH.apply(this,arguments);var D=u.querySelector(".hdet"),L=u.querySelector(".hlist");
 function stars(){(u.querySelectorAll(".hb")||[]).forEach(function(b){var id=b.dataset.h,n=N.MAST.count(id),o=b.querySelector(".hmst");if(!N.S.owned[id]){if(o)o.remove();return}if(!o){o=document.createElement("i");o.className="hmst";b.appendChild(o)}o.textContent=n>=GOALS.length?"★★★★":"★".repeat(n)+"☆".repeat(GOALS.length-n);o.classList.toggle("full",n>=GOALS.length)})}
 function inject(){if(!D||D.querySelector(".mast"))return;var on=u.querySelector(".hb.on"),id=on&&on.dataset.h;if(!id||!N.S.owned[id])return;var s=S()[id]||{},box=document.createElement("div");box.className="mast";
  box.innerHTML="<b>Maestría de "+hn(id)+" · "+N.MAST.count(id)+"/"+GOALS.length+"</b>"+GOALS.map(function(g){return"<span class='"+(s[g.id]?"ok":"")+"'><em>"+(s[g.id]?"✓":"·")+"</em>"+g.n+"<small>+"+g.c+" chips</small></span>"}).join("");
  if(N.GACHA&&N.GACHA.famaTxt){var fm=document.createElement("p");fm.className="mfama";fm.textContent="★ "+N.GACHA.famaTxt(id);box.appendChild(fm)}D.appendChild(box)}
 if(D){var mo=new MutationObserver(function(){mo.disconnect();try{inject();stars()}catch(e){}mo.observe(D,{childList:true})});mo.observe(D,{childList:true});setTimeout(function(){inject();stars()},0)}return r};
if(N.ACH)[["reto1","Primer reto","Cumple un reto de maestría de cualquier héroe.",100],["maestro","Maestro del barrio","Cumple los 4 retos de maestría de un héroe.",800],["granmaestro","Gran maestro","Cumple todos los retos de maestría de todos los héroes.",5000]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)});
})(N);
