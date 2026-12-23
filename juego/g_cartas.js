/* NEONIA · CARTAS SENCILLAS: dibujo grande, nombre y una línea corta. La recomendada va primero.
   El texto completo sigue ahí: toca la «i». Va después de g_prog.js y de los íconos. */
(function(N){"use strict";
var G=N.PROG;if(!G||!G.mark)return;
var W={estrella:"Va y regresa",llave:"Golpe en arco",niebla:"Nube que frena",cursor:"Busca bugs solo",yoyo:"Gira a tu alrededor",monedas:"Rebotan entre bugs",nitro:"Dejas fuego al correr",error:"Borra una zona",bajo:"Ondas que empujan",aerosol:"Pintura de frente",chancla:"Persigue y regresa",aullido:"Ondas en abanico",zarpazo:"Arañazo rápido",papas:"Abanico de papas",rayo:"Salta entre bugs",disco:"Gira y corta",dron:"Paquetes que persiguen",petardo:"Explota y quema",sombrero:"Vuela y regresa",lazo:"Latigazo de frente",maraca:"Onda a tu alrededor",chile:"Nube picante"},
 P={dmg:"+10 % daño",hp:"+20 vida",spd:"Corres más rápido",mag:"Juntas de más lejos",cd:"Disparas más rápido",area:"Ataques más grandes",poema:"Más daño y velocidad",reg:"Te curas poco a poco",arm:"Te pegan menos",tele:"Balas más rápidas",usb:"Disparas y juntas más",para:"+8 % daño",vela:"Más daño y te curas",trompo:"Corres más rápido",abanico:"Ataques más grandes",esten:"Ataques más grandes",firma:"Mejora tu arma y tu especial"};
function largo(b){var s=b.querySelector("span.dsc");return s?s.textContent:""}
var oM=G.mark;G.mark=function(row,list){oM.apply(this,arguments);var R=N.R;if(!R||!list)return;var cs=[].slice.call(row.querySelectorAll(".card"));if(cs.length!==list.length)return;
 cs.forEach(function(b,i){var c=list[i],em=b.querySelector("em"),sp=b.querySelector("span:not(.aiRec span)");if(!em||!sp||b._cs)return;b._cs=1;b.classList.add("cs");sp.className="dsc";
  var evo=null;if(c.k==="p"){R.P.w.some(function(w){var E=N.EVO[w.id];if(E&&E.p===c.id&&!w.ev){evo=N.WEAP[w.id].n;return true}return false})}
  var nv=c.k==="w"?(c.nw?0:c.lv):c.k==="p"?(c.lv>1?c.lv:0):-1,lin=document.createElement("small");lin.className="lin";
  lin.textContent=c.k==="w"?(c.nw?W[c.id]||"Arma nueva":c.lv>=8?"¡Al máximo!":"Más daño y más grande"):c.k==="p"?(P[c.id]||""):c.k==="heal"?"Toda tu vida de vuelta":"+30 chips";
  em.textContent=nv<0?"":nv===0?"NUEVA":"Nv "+nv;em.className=nv===0?"nw":"";b.insertBefore(lin,sp);
  if(evo){var ev=document.createElement("small");ev.className="evo";ev.textContent="★ Evoluciona "+evo;b.insertBefore(ev,sp)}
  else if(c.k==="w"&&!c.nw&&N.EVO[c.id]&&R.P.pas[N.EVO[c.id].p]){var ev2=document.createElement("small");ev2.className="evo";ev2.textContent=c.lv>=8?"★ ¡Lista para evolucionar!":"★ Evoluciona en Nv 8";b.insertBefore(ev2,sp)}
  var fa=b.querySelector(".famc"),fm=fa&&/(\d)\s*\/\s*(\d)/.exec(fa.textContent);if(fm&&+fm[1]>=+fm[2])fa.classList.add("lista");
  var ii=document.createElement("i");ii.className="inf";ii.textContent="i";ii.setAttribute("aria-label","Más información");function abre(e){e.preventDefault();e.stopPropagation();if(e.type==="click")b.classList.toggle("ab")}ii.addEventListener("pointerdown",function(e){e.stopPropagation()});ii.addEventListener("click",abre);b.appendChild(ii);
  var rc=b.querySelector(".aiRec");if(rc){rc.innerHTML="★ Recomendada";b.insertBefore(rc,b.querySelector("b"))}});
 var r=row.querySelector(".card.rec");if(r&&row.firstChild!==r)row.insertBefore(r,row.firstChild);[].forEach.call(row.querySelectorAll(".card"),function(b,i){var k=b.querySelector("kbd");if(k)k.textContent=i+1;b.style.animationDelay=i*70+"ms"})};
var st=document.createElement("style");st.textContent=
"#ov .lvl .card.cs{display:grid!important;grid-template-columns:72px 1fr!important;grid-template-rows:auto auto auto!important;column-gap:12px!important;row-gap:2px!important;align-items:center!important;align-content:center!important;text-align:left!important;min-height:92px!important;padding:12px 40px 12px 12px!important;position:relative}"+
"#ov .lvl .card.cs>canvas{grid-column:1!important;grid-row:1/span 5!important;width:64px!important;height:64px!important;justify-self:center;align-self:center;margin:0!important}"+
"#ov .lvl .card.cs>b{grid-column:2!important;grid-row:auto!important;font-size:19px!important;line-height:1.1!important;margin:0!important}"+
"#ov .lvl .card.cs>em{position:absolute;right:10px;bottom:9px;font-style:normal!important;font-size:12px!important;color:#b9b0e6!important;margin:0!important;grid-column:auto!important}#ov .lvl .card.cs>em.nw{color:#0b0726!important;background:#3dff7a;padding:1px 6px}"+
"#ov .lvl .card.cs>.lin{grid-column:2!important;font-size:15px!important;color:#e6e0ff!important;line-height:1.2}#ov .lvl .card.cs>.evo{grid-column:2!important;font-size:13px!important;color:#ffd23c!important;line-height:1.2}"+
"#ov .lvl .card.cs>.dsc{display:none!important;grid-column:1/-1!important;font-size:13px!important;line-height:1.3!important;color:#cfc6ff!important;margin-top:6px!important}#ov .lvl .card.cs.ab>.dsc{display:block!important}"+
"#ov .lvl .card.cs>.inf{position:absolute;right:0;top:0;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:15px;color:#8f84c8}#ov .lvl .card.cs>kbd{display:none!important}"+
"@media(hover:hover) and (pointer:fine){#ov .lvl .card.cs>kbd{display:block!important;position:absolute;left:4px;top:4px}}"+
"#ov .lvl .card.cs.rec{outline:3px solid #ffd23c;outline-offset:-3px}#ov .lvl .card.cs .aiRec{position:static!important;width:auto!important;justify-self:start!important;margin:0 0 4px!important;background:#ffd23c!important;color:#140d2b!important;font-size:12px!important;line-height:1!important;padding:4px 7px!important;border:0!important;display:block!important;grid-column:2!important;grid-row:auto!important}"+
"#ov .lvl .card.cs:not(.ab) .famc:not(.lista){display:none!important}#ov .lvl>p{display:none!important}";
document.head.appendChild(st);
/* lotería: dibujo, nombre y qué hace; lo demás estorba al elegir con prisa */
var s2=document.createElement("style");s2.textContent="#ov .lotc .lott em,#ov .lotc .lottag,#ov .lotx .sub,#ov .lotc>small{display:none!important}#ov .lotc .lotfal{font-size:12px!important;opacity:.8}#ov .lotc .aiRec{order:-1;display:block!important;width:max-content!important;background:#ffd23c!important;color:#140d2b!important;font:12px/1 var(--px)!important;padding:4px 7px!important;border:0!important;margin:0 0 4px!important}#ov .lotc .lott{display:flex!important;flex-direction:column;align-items:flex-start;gap:3px}#ov .lotc .lott b{font-size:20px!important}#ov .lotc .lott span{font:15px/1.3 Inter,system-ui,sans-serif!important}.arcT{width:max-content}";document.head.appendChild(s2);
})(N);
