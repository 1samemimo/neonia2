/* NEONIA · Modo pruebas (para probar con los amigos)
   Con PRUEBAS encendido todos los héroes y zonas salen abiertos.
   Lo que se regala queda anotado en N.S.pruebaH; si luego se apaga (PRUEBAS = false), se quita solo lo regalado. */
(function(N){"use strict";
/* red de seguridad: un degradado con números rotos ya no tumba el cuadro completo */
(function(){var P=CanvasRenderingContext2D.prototype,oR=P.createRadialGradient,oL=P.createLinearGradient;function f(v){return isFinite(v)?v:0}
 P.createRadialGradient=function(a,b,c,d,e,g){return oR.call(this,f(a),f(b),Math.max(0,f(c)),f(d),f(e),Math.max(0,f(g)))};P.createLinearGradient=function(a,b,c,d){return oL.call(this,f(a),f(b),f(c),f(d))}})();
/* quien llega por primera vez juega el juego de verdad: abre zonas y héroes jugando.
   El modo pruebas queda para quien ya lo traía (tus amigos) y para quien abra el enlace con ?pruebas=1; con ?pruebas=0 se quita. */
var PRUEBAS=(function(){try{var q=/[?&#]pruebas=([01])/.exec(location.search+location.hash),S=N.S;if(q){S.modoP=+q[1];N.save()}if(S.modoP!=null)return!!S.modoP;return!!(S.pruebaH&&S.pruebaH.length)}catch(e){return false}})();N.PRUEBAS=PRUEBAS;
function grant(){var S=N.S;if(!S||!N.HEROES)return;S.owned=S.owned||{};var g=S.pruebaH||(S.pruebaH=[]),ch=0;
 N.HEROES.forEach(function(H){if(!S.owned[H.id]){S.owned[H.id]=1;if(g.indexOf(H.id)<0)g.push(H.id);ch=1}});if(ch)try{N.save()}catch(e){}}
function revoke(){var S=N.S;if(!S||!S.pruebaH||!S.pruebaH.length)return;S.pruebaH.forEach(function(id){if(S.owned&&id!=="nova")delete S.owned[id]});if(S.owned&&!S.owned[S.sel])S.sel="nova";S.pruebaH=[];try{N.save()}catch(e){}}
function run(){if(PRUEBAS)grant();else revoke()}
try{run()}catch(e){}

/* ---------- Panel de pruebas ---------- */
var PT=N.PT={god:0,lv:12};
function startAt(i,boss,lvl){var S0=N.STAGES[i];if(!S0)return;try{N.R=null;N.debug.show("game");N.startRun({stage:i,hero:N.S.sel,risk:4,players:1})}catch(e){N.toast("No se pudo",String(e).slice(0,60));return}
 var R=N.R;if(!R)return;if(boss||lvl){if(boss)R.t=Math.max(0,(R.S.bossAt||600)-5);var oL=N.levelUp;N.levelUp=function(ch){N.applyChoice(ch[0])};var n=0,iv=setInterval(function(){if(N.R!==R||++n>140||R.P.lv>=PT.lv){clearInterval(iv);R.P.xp=0;setTimeout(function(){N.levelUp=oL;if(N.TAL&&N.R===R)[0,1].forEach(function(k){if(R.P.lv>=[6,12][k]&&!(R.tal&&R.tal[k]))N.TAL.take(k,Math.random()<.5?0:1)});if(R.choosing&&N.R===R){R.P.xp=0}},700);return}R.P.xp+=Math.max(1,(R.P.xpN||40))},60)}
 N.toast(boss?"Prueba de jefe":"Prueba de zona",(S0.bn||"Jefe")+" · "+S0.n)}
var oU=N.update;N.update=function(dt){var R=N.R;if(PT.god&&R&&R.P&&!R.over){R.P.hp=R.P.max;R.P.down=false}return oU.apply(this,arguments)};
var U=N.UI,TAB="jefes",BN={badbuncio:"Badbuncio",mia:"Mia",saul:"Saúl"};
/* minijefe: arranca a mitad de su stage y lo suelta enseguida */
function startMini(id){var i=0;N.STAGES.forEach(function(s,k){if(s.mini===id)i=k});if(id==="rataMetro")i=3;if(id==="mariachi")i=6;if(id==="pinatero")i=5;startAt(i,false,1);var R=N.R;if(!R)return;R.t=200;R.miniCalled=1;R.errDone=1;R.evN=R.evAt.length;var n=0,iv=setInterval(function(){if(N.R!==R||++n>120){clearInterval(iv);return}if(R.paused||R.choosing||n<45)return;clearInterval(iv);N.BOSS.spawn(id,true)},100)}
if(U&&U.SCR){U.SCR.pruebas=function(u){var h=U.h,w=h("div","ptest");u.appendChild(w);w.appendChild(h("h1",null,"Panel de pruebas"));
 w.appendChild(h("p","sub","Todo está abierto para probar con tus amigos. Elige héroe y nivel, y toca a quién quieres enfrentar: empiezas justo antes de que salga."));
 var hs=h("div","ptH");w.appendChild(hs);N.HEROES.forEach(function(H){var b=U.btn("","ptHb"+(N.S.sel===H.id?" on":""),function(){N.S.sel=H.id;N.save();[].forEach.call(hs.children,function(x){x.classList.remove("on")});b.classList.add("on")});b.setAttribute("aria-label",CH.D[H.id].n);b.appendChild(U.heroCanvas(H.id,48));hs.appendChild(b)});
 var lv=h("div","seg ptL");w.appendChild(lv);[[5,"Nivel 5"],[12,"Nivel 12"],[20,"Nivel 20"]].forEach(function(q){var b=U.btn(q[1],PT.lv===q[0]?"on":"",function(){PT.lv=q[0];[].forEach.call(lv.children,function(x){x.classList.remove("on")});b.classList.add("on")});lv.appendChild(b)});
 var tg=h("div","ptog");w.appendChild(tg);var gb=U.btn("","ptb",function(){PT.god=PT.god?0:1;god()},"Nunca bajas de vida, para ver los ataques con calma");function god(){gb.firstChild.nodeType===3?gb.firstChild.nodeValue="Inmortal: "+(PT.god?"sí":"no"):0;gb.classList.toggle("on",!!PT.god)}gb.insertBefore(document.createTextNode(""),gb.firstChild);god();tg.appendChild(gb);
 tg.appendChild(U.btn("+10,000 chips","ptb",function(){N.S.chips=(N.S.chips||0)+10000;N.save();N.toast("Listo","+10,000 chips para la tienda, el taller y las cápsulas")},"Para la tienda y el taller"));
 tg.appendChild(U.btn("+50 tiradas","ptb",function(){try{var G=N.GACHA.S();G.f=(G.f||0)+50;N.save();N.toast("Listo","+50 fichas de cápsula")}catch(e){}},"Fichas para las Cápsulas"));
 var tabs=h("div","worlds ctabs");w.appendChild(tabs);var g=h("div","pboss");w.appendChild(g);
 function pb(id,n,sub,fn,cls){var b=U.btn("","pbb"+(cls||""),fn);var c=null;try{c=id?(N.retratoJefe?N.retratoJefe(id,56):U.cxSpr?U.cxSpr("boss",id,true,56):null):null}catch(e){}if(c)b.appendChild(c);var t=h("div");t.appendChild(h("b",null,n));t.appendChild(h("small",null,sub));b.appendChild(t);g.appendChild(b)}
 function draw(){g.innerHTML="";var D=N.BOSS.D;if(TAB==="amigos"||TAB==="jefes")N.STAGES.forEach(function(S0,i){var am=!!BN[S0.boss];if(am!==(TAB==="amigos"))return;pb(S0.boss,D[S0.boss]?D[S0.boss].n:S0.bn,S0.n,function(){startAt(i,true)},am?" sec":"")});
  else if(TAB==="mini")Object.keys(D).filter(function(k){return D[k].mini}).forEach(function(k){var s=N.STAGES.filter(function(q){return q.mini===k})[0];pb(k,D[k].n,s?s.n:"Errante",function(){startMini(k)})});
  else N.STAGES.forEach(function(S0,i){pb(null,S0.n,S0.secret?"Función Estelar":"Mundo "+(S0.w||1),function(){startAt(i,false)})})}
 [["amigos","Estrellas ★"],["jefes","Jefes"],["mini","Minijefes"],["stages","Stages"]].forEach(function(q){var b=U.btn(q[1],"wt"+(TAB===q[0]?" on":""),function(){TAB=q[0];[].forEach.call(tabs.children,function(x){x.classList.remove("on")});b.classList.add("on");draw()});tabs.appendChild(b)});draw();
 w.appendChild(U.back("menu"))}}
var U=N.UI;if(U&&U.SCR&&U.SCR.menu){var oM=U.SCR.menu;U.SCR.menu=function(u){try{run()}catch(e){}var r=oM.apply(this,arguments);
 if(PRUEBAS)try{var w=u.querySelector(".menu3");if(w&&!u.querySelector(".prueba")){var b=document.createElement("button");b.className="prueba";b.textContent="🧪 Panel de pruebas";b.onclick=function(){try{SFX.play("confirmar")}catch(e){}N.go("pruebas")};u.appendChild(b)}}catch(e){}return r}}
if(U&&U.SCR&&U.SCR.heroes){var oH=U.SCR.heroes;U.SCR.heroes=function(){try{run()}catch(e){}return oH.apply(this,arguments)}}
var css=document.createElement("style");css.textContent=".prueba{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + env(safe-area-inset-bottom));z-index:6;pointer-events:auto;cursor:pointer;border:0;font:12px var(--px);color:#1b1230;background:#3dff7a;padding:5px 10px;border-radius:6px;box-shadow:0 2px 0 #1f9e5a;white-space:nowrap}"+".ptest{max-width:760px;margin:0 auto;padding:10px 12px 30px}.ptest .ptog{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:8px 0 14px}.ptest .nav.ptb{margin:0!important}.ptest .nav.ptb.on{border-color:#3dff7a!important}.ptest .pboss{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;margin:6px 0 14px}.ptest .nav.pbb{margin:0!important;text-align:left}.ptest .nav.pbb.sec{border-color:#ffd23c!important}.ptest .nav.pbb{display:flex!important;align-items:center;gap:10px;min-height:72px;padding:8px 10px!important}.ptest .pbb canvas{width:56px;height:56px;image-rendering:pixelated;flex:none}.ptest .pbb b{display:block;font:600 15px var(--px);line-height:1.15}.ptest .pbb small{font-size:12px;opacity:.8}.ptest .pbb>div{min-width:0;overflow-wrap:anywhere}@media (max-width:480px){.ptest .pbb{gap:7px!important;padding:8px 6px!important}.ptest .pbb b{font-size:13px!important}.ptest .pbb small{font-size:11px}}.ptH{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:5px;margin:6px 0 12px}.ptH .nav{margin:0!important;padding:2px!important;display:grid!important;place-items:center;min-height:54px}.ptH canvas{width:48px;height:48px;image-rendering:pixelated}.ptL .nav{flex:1;text-align:center!important}";document.head.appendChild(css);
})(N);
