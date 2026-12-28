/* NEONIA · PULIDO DE PRINCIPIO A FIN: lo que ve alguien que no conoce el juego.
   Portada única · JUGAR empieza de verdad · botones siempre a la mano · qué te tumbó y cómo evitarlo · primeras partidas más amables · ritmo rápido. */
(function(N){"use strict";
var U=N.UI;if(!U||!U.SCR)return;var h=U.h,btn=U.btn,PU=N.PULE={v:1,err:null},M=Math;
function warn(e){if(!PU.err){PU.err=String(e&&e.stack||e);console.warn("pulido",e)}}
function toca(){try{return matchMedia("(hover:none)").matches}catch(e){return false}}
var ver="Parche "+(N.PARCHE&&N.PARCHE.v||"1");

/* ================= PORTADA: una sola, la bonita. El primer toque enciende el sonido ================= */
function firma(d){var v=d.querySelector(".ver");if(v)v.textContent=ver+" · Hecho en Aguascalientes, México";return v}
function voz(){var o=N.S.opts;SFX.unlock();SFX.setVol("master",o.master);SFX.setVol("music",o.music);SFX.setVol("sfx",o.sfx);SFX.setVol("ui",o.ui==null?.8:o.ui);SFX.afina&&SFX.afina();SFX.play("confirmar")}
U.SCR.boot=function(u){var d=h("div","title","<div class='logo'><span>N</span><span>E</span><span>O</span><span>N</span><span>I</span><span>A</span></div><div class='tag'>Sobrevive a los bugs de la ciudad neón</div><button type='button' class='press ptP' id='bt'>Toca para empezar</button><div class='ptA'>Con audífonos se disfruta más</div><div class='ver'></div>");u.appendChild(d);firma(d);var ya=0;
 d.onclick=function(){if(ya)return;ya=1;voz();var nu=N.NUEVO&&N.NUEVO(),cine=!(N.S.seen&&N.S.seen.cine);N.go(nu||cine?"title":"menu")}};
if(N.scr==="boot"){try{var u0=document.getElementById("ui");u0.innerHTML="";U.SCR.boot(u0)}catch(e){warn(e)}}
var oT=U.SCR.title;U.SCR.title=function(u){var r=oT.apply(this,arguments);try{var d=u.querySelector(".title");if(d){firma(d);var p=d.querySelector(".press");if(p)p.textContent=toca()?"Toca para seguir":"Presiona Enter o haz clic"}}catch(e){warn(e)}return r};

/* ================= JUGAR: un toque y ya estás en la calle ================= */
function abierta(i){var S=N.STAGES[i];if(!S||S.w===3)return false;if(N.PRUEBAS)return true;return S.after?!!N.S.beat[S.after]:i===0||!!N.S.beat[N.STAGES[i-1].id]}
/* la zona que sigue: la última que jugaste; si ya la ganaste, la primera abierta que te falte */
PU.prox=function(){var l=M.min(N.S.lastStage||0,N.STAGES.length-1);if(!abierta(l))l=0;if(!N.S.beat[N.STAGES[l].id])return l;for(var i=0;i<N.STAGES.length;i++)if(abierta(i)&&!N.S.beat[N.STAGES[i].id])return i;return l};
PU.jugar=function(){if(N.NET&&N.NET.rj){N.go("amigos");return}var i=PU.prox();N.S.lastStage=i;N.save();U.startCount({stage:i,hero:N.S.sel,risk:N.S.lastRisk!=null&&N.DIFF[N.S.lastRisk]?N.S.lastRisk:4,players:1,pacts:[]})};
var oM=U.SCR.menu;U.SCR.menu=function(u){try{N.S.lastStage=PU.prox()}catch(e){warn(e)}var r=oM.apply(this,arguments);try{var pl=u.querySelector(".tl.play");if(pl){var i=N.S.lastStage,s=N.STAGES[i],g=N.S.beat[s.id],sm=pl.querySelector("small");if(sm)sm.textContent=(N.S.st.runs?(g?"Otra vuelta a ":"Sigue en "):"Empieza en ")+s.n+(g?"":" · jefe: "+N.NOM(s.bn));
  var b=btn("Elegir zona, héroe y pactos","ptE",function(){N.go("prep")});pl.insertAdjacentElement("afterend",b)}}catch(e){warn(e)}return r};

/* ================= RITMO: para quien ya la sabe ================= */
var RI=[[1,"Normal"],[1.25,"Rápido"],[1.5,"Relámpago"]];
function puedeR(){return!!(N.S.st&&N.S.st.wins)}
var oP=U.SCR.prep;U.SCR.prep=function(u){var r=oP.apply(this,arguments);try{var pr=u.querySelector(".risks");if(pr&&!(N.NET&&N.NET.rj)){var w=h("div","ptR"),t=h("h3",null,"Ritmo <small class='opt'>"+(puedeR()?"la misma partida en menos tiempo":"se abre cuando ganes una zona")+"</small>"),sg=h("div","seg");w.appendChild(t);w.appendChild(sg);RI.forEach(function(q){var on=(N.S.opts.ritmo||1)===q[0]&&puedeR()||!puedeR()&&q[0]===1,b=btn(q[1]+(q[0]>1?" <small>"+M.round(10/q[0]*10)/10+" min</small>":" <small>10 min</small>"),(on?"on":"")+(!puedeR()&&q[0]>1?" locked":""),function(){if(!puedeR()&&q[0]>1)return;N.S.opts.ritmo=q[0];N.save();[].forEach.call(sg.children,function(z){z.classList.remove("on")});b.classList.add("on")});sg.appendChild(b)});pr.insertAdjacentElement("afterend",w)}}catch(e){warn(e)}return r};
var oS=N.startRun;N.startRun=function(o){var r=oS.apply(this,arguments),R=N.R;try{if(R){R.rit=1;if(!R.coop&&!R.daily&&!R.clasif&&!R.his&&!R.ctr&&!R.hilo&&puedeR())R.rit=N.S.opts.ritmo||1;
  /* las primeras partidas perdonan más y dan más nivel: que se vea pronto lo que puedes llegar a hacer */
  var n=N.S.st.runs||0;R.nov=!R.coop&&!R.daily&&!R.clasif&&!R.S.secret&&n<4?[.62,.72,.82,.92][n]:0}}catch(e){warn(e)}return r};
var oU=N.update;N.update=function(){var r=oU.apply(this,arguments),R=N.R;if(R&&R.nov&&R.P&&R._nl!==R.P.lv){R._nl=R.P.lv;if(R.P.lv<12)R.P.xpN=M.max(2,M.round(R.P.xpN*(.35+R.nov*.6)))}return r};
/* en la primera partida, las dos primeras subidas siempre traen un arma nueva: es lo que más se nota */
var oC=N.choices;N.choices=function(){var L=oC.apply(this,arguments),R=N.R;try{if(R&&R.nov&&R.P.lv<=3&&R.P.w.length<3&&L[0]&&L[0].k!=="heal"){var ar=["chancla","petardo","rayo","altavoz","elote"].filter(function(id){return N.WEAP[id]&&N.EXTRA_W.indexOf(id)>=0&&!R.P.w.some(function(w){return w.id===id})&&!L.some(function(c){return c.k==="w"&&c.id===id})}),ya=L.some(function(c){return c.k==="w"&&!R.P.w.some(function(w){return w.id===c.id})});if(!ya&&ar.length)L[0]={k:"w",id:ar[M.floor(M.random()*M.min(3,ar.length))],lv:1}}}catch(e){warn(e)}return L};

/* ================= RESULTADO: qué te tumbó y cómo se evita ================= */
var NB={caza:"un disparo a tu lugar",bala:"una bala","explosión":"una explosión",tren:"el tren",jefe:"el jefe"};
var CON={/* golpes que no son de un bug en particular */caza:"Cae donde te quedas quieto. No dejes de moverte.",tren:"La vía parpadea antes de que pase.",jefe:"Fíjate en la señal que le sale junto a la cabeza: te dice qué ataque viene.","bala":"Las balas brillan: muévete de lado, no hacia atrás.","explosión":"El círculo en el piso avisa. Sal antes de que se llene.","una cuerda":"La cuerda que va a sonar se enciende primero.","la lluvia de ceniza":"Corre a un techo en cuanto empiece a caer ceniza."};
var MODO={chase:"Camina directo a ti. Rodéalo en curva y no te quedes contra la pared.",swarm:"Llegan en bola. Rompe la bola por un lado antes de que cierre.",tank:"Aguanta mucho y es lento. Déjalo para el final.",shooter:"Se detiene antes de disparar. Pásate de lado en ese momento.",charger:"Se agacha antes de embestir. Quítate hacia un costado.",dasher:"Marca una línea antes de cortar. Sal de la línea.",bomber:"Se enciende antes de tronar. Aléjate o truénalo de lejos.",split:"Al morir se parte en dos. Ten espacio atrás.",teleport:"Aparece cerca de ti. No te quedes en el mismo lugar.",slasher:"Pega en arco. Mantente a dos pasos.",ambush:"Parece parte del mapa hasta que te acercas.",swoop:"Su sombra sale en el piso antes de que caiga.",roller:"Rueda derecho y rebota. Crúzalo de lado.",bouncer:"Rebota en las paredes. Quédate en lo abierto.",spinner:"Gira con los brazos abiertos. No te arrimes.",patrol:"Va y viene por la misma línea.",turret:"No se mueve: es tuyo si te sales de su tiro.",sapper:"Te jala. Gira alrededor en vez de huir derecho.",spawner:"No para de sacar bugs. Acábalo primero.",eater:"Crece si se come a otros. Que no llegue a cinco.",replicator:"Se copia solo. Mientras más tardes, más hay."};
var oH=N.AI&&N.AI.hurt;if(oH)N.AI.hurt=function(s){var R=N.R;if(R)R._src=s&&typeof s==="object"&&s.t?{t:s.t,b:s.boss||s.mini?s.bid:null,el:s.elite}:null;return oH.apply(this,arguments)};
function tarjeta(R,by){var s=R._src,E=s&&EN.E[s.t],tx="",c=null;if(s&&s.b){tx="Fíjate en la señal que le sale junto a la cabeza: te dice qué ataque viene.";try{c=N.retratoJefe(s.b,64)}catch(e){}}else if(E){var be=N.EST[s.t]&&N.EST[s.t][5];tx=MODO[be]||E.av||(typeof E.beh==="string"&&E.beh.length>12?E.beh:"")||"No dejes que te toque: siempre muévete.";try{c=N.AE?N.AE.fr(s.t,1,"",1):N.enF(s.t,0,"")}catch(e){}}else tx=CON[by]||"Todo lo que pega se marca antes en el piso.";
 var d=h("div","ptD");if(c){var k=document.createElement("canvas");k.width=k.height=64;var g=k.getContext("2d"),z=M.min(1,62/M.max(c.width,c.height));g.imageSmoothingEnabled=false;g.drawImage(c,M.round(32-c.width*z/2),M.round(62-c.height*z),M.round(c.width*z),M.round(c.height*z));d.appendChild(k)}
 d.appendChild(h("p",null,"<b>Te tumbó "+String(by==="jefe"&&R.boss?N.NOM(R.S.bn):NB[by]||by||"el barrio").replace(/[<>&]/g,"")+"</b>"+tx));return d}
var oR=N.results;N.results=function(win){var R=N.R,by=R&&R.lastBy,r=oR.apply(this,arguments);try{var d=document.querySelector("#ov .res.win,#ov .res.lose");if(d&&R){d.classList.add("ptF");if(d.classList.contains("lose")&&!R.inf){var c=d.querySelector(":scope>canvas");var t=tarjeta(R,by);if(c)c.replaceWith(t);else d.insertBefore(t,d.children[2]||null);var q=d.querySelector(".rby");if(q)q.remove()}[].forEach.call(d.querySelectorAll(".rst b"),function(b){if(/^IA · /.test(b.textContent))b.textContent=b.textContent.replace("IA · ","")})}}catch(e){warn(e)}return r};

var st=document.createElement("style");st.textContent=[
"#ui .title .ptP{appearance:none;background:none;border:0;box-shadow:none;color:#fff;font:600 22px var(--px);padding:14px 22px;cursor:pointer}.title .ptA{font:13px system-ui;color:#e8c8f0;margin-top:2px;text-shadow:0 1px 0 #1b0d2e}.title .ver{left:0;right:0!important;text-align:center;opacity:.85}",
/* menú: el botón chico de elegir */
"#ui button.ptE{width:100%;box-sizing:border-box;margin:-2px 0 8px!important;padding:9px 12px!important;min-height:42px;text-align:center;font-size:15px;background:#241552!important;color:#ffd6f4;border:0!important;box-shadow:0 0 0 3px #0b0726,inset 0 -3px 0 #160c38!important}",
".ptR{margin:0 0 8px}.ptR .seg .nav small{display:block;font-size:12px;opacity:.75}",
/* preparar: el botón de jugar siempre a la vista en el teléfono */
"@media (max-width:820px){#ui .prep .nav.play{position:fixed;left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));width:auto!important;margin:0!important;z-index:17;box-shadow:0 0 0 3px #0b0726,0 -26px 30px 26px rgba(9,5,28,.9)!important}#ui .prep{padding-bottom:110px}}",
/* resultado: los botones no se pierden abajo */
"#ov .res.ptF{padding-bottom:0!important}#ov .res.ptF .rrow{position:sticky;bottom:0;z-index:4;margin:14px -8px 0!important;padding:14px 8px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(13,7,36,0),#0d0724 26%);display:flex;gap:10px;justify-content:center}#ov .res.ptF .rrow .nav{margin:0!important}#ov .res.ptF .rrow .prim{flex:1 1 60%;max-width:340px}#ov .res.ptF .rrow .nav:not(.prim){flex:0 1 120px}",
".ptD{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;max-width:460px;margin:10px auto 14px;padding:10px 14px;background:#1d1038;box-shadow:0 0 0 2px #ff5a7a,0 0 0 5px #0b0726;text-align:left}.ptD canvas{width:80px;height:80px;image-rendering:pixelated;background:#2a1650}.ptD p{margin:0;color:#e6def8;font-size:15px;line-height:1.4}.ptD b{display:block;font:700 18px var(--px);color:#ff9ab0;margin-bottom:3px}",
/* los globos de guía no se enciman con las cartas ni con los avisos */
"#ov:has(.lvl) .guia,#ov:has(.lotx) .guia,#ov:has(.chestov) .guia,#ov:has(.res) .guia{display:none!important}"].join("");document.head.appendChild(st);
})(N);
