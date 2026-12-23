/* NEONIA · Pausa con tus números (UX: el lado derecho estaba vacío). Daño, cadencia, área, velocidad, imán, crítico,
   familias activas, cartas de Lotería de la partida y Fama del héroe. */
(function(N){"use strict";
function pct(v){var d=Math.round((v-1)*100);return(d>=0?"+":"")+d+" %"}
var oP=N.pause;N.pause=function(){var r=oP.apply(this,arguments);try{var R=N.R,box=document.querySelector("#ov .pause .pbuild");if(!R||!R.P||!box||box.querySelector(".pmore"))return r;var P=R.P,p=P.pas||{},up=N.S.up||{},bf=R.bf||{};
 var dmg=(1+.1*(p.dmg||0))*(1+.05*(up.dmg||0))*(bf.dmg||1),cd=1/((1-.07*(p.cd||0))*(bf.cd||1)),area=(1+.12*(p.area||0))*(bf.area||1),spd=(1+.08*(p.spd||0))*(1+.03*(up.spd||0))*(bf.spd||1),mag=(1+.3*(p.mag||0))*(1+.1*(up.mag||0))*(bf.mag||1),crit=(P.id==="pomeo"?18:8)+Math.round(((R.lot&&R.lot.crit)||0)*100);
 var m=document.createElement("div");m.className="pmore";var rows=[["Daño",pct(dmg)],["Cadencia",pct(cd)],["Área",pct(area)],["Velocidad",pct(spd)],["Imán",pct(mag)],["Crítico",crit+" %"]];if(bf.reg)rows.push(["Curación",bf.reg.toFixed(1)+"/s"]);
 m.innerHTML="<b class='pmh'>Tus números</b><div class='pmg'>"+rows.map(function(q){return"<span><i>"+q[0]+"</i><b>"+q[1]+"</b></span>"}).join("")+"</div>";
 if(N.famCounts&&N.FAM){var c=N.famCounts(P),f=Object.keys(c).filter(function(k){return c[k]>=2});if(f.length)m.innerHTML+="<p class='pmf'>"+f.map(function(k){return"<em style='--c:"+N.FAM[k].c+"'>"+N.FAM[k].n+" "+Math.min(3,c[k])+"/3</em>"}).join(" ")+"</p>"}
 if(N.GACHA&&N.GACHA.rank){var k=N.GACHA.rank(P.id);if(k)m.innerHTML+="<p class='pmfa'>★ Fama "+k+"/10 de "+(CH.D[P.id]?CH.D[P.id].n:P.id)+"</p>"}
 if(R.calle&&N.CALLE){var ru=N.CALLE.rule();m.innerHTML+="<p class='pmc'>Regla de la semana: <b>"+ru.n+"</b></p>"}
 if(R.lot&&R.lot.has.length&&N.LOT){var lc=document.createElement("div");lc.className="pml";R.lot.has.forEach(function(id){var e=N.LOT.cardEl(id,2);e.title=N.LOT.card(id).n+": "+N.LOT.card(id).d;lc.appendChild(e)});m.appendChild(lc)}
 box.appendChild(m)}catch(e){}return r};
})(N);
