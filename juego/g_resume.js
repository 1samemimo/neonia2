/* NEONIA · Continuar partida (queja típica en web y celular: una llamada o cerrar la pestaña te hacía perder la run).
   Cada 10 s, al pausar y al ocultar la pestaña se guarda lo esencial de la partida (héroe, stage, tiempo, nivel, armas,
   fusiones, pasivas, vida, chips, cartas de Lotería). En el menú aparece "Continuar partida".
   Al terminar la partida (ganar o perder) o al salir a propósito desde la pausa, el guardado se borra.
   No se guarda en modo en línea, reto diario ni modo infinito. */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,SCR=U.SCR,RES=null;
function ok(R){return R&&R.P&&N.scr==="game"&&!R.won&&!R.over&&!R.coop&&!R.daily&&!R.inf&&!(N.NET&&N.NET.rj)&&R.t>5&&!R.his&&!R.hilo&&!R.clasif}
function pack(R){var P=R.P,i=N.STAGES.indexOf(R.S);if(i<0)i=R.si;if(!(i>=0)||R.ll&&R.ll.st===2)return null;
 return{v:1,ts:Date.now(),stage:i,hero:P.id,risk:R.risk,pacts:(R.pacts||[]).slice(),t:R.t,lv:P.lv,xp:P.xp,xpN:P.xpN,hp:P.hp,max:P.max,
  w:P.w.map(function(w){return{id:w.id,lv:w.lv,ev:!!w.ev,fb:w.fb?{id:w.fb.id,lv:w.fb.lv,ev:!!w.fb.ev}:null}}),pas:JSON.parse(JSON.stringify(P.pas||{})),
  chips:R.chips||0,kills:R.kills||0,rer:R.rer,banN:R.banN,ban:R.ban||null,lot:R.lot?R.lot.has.slice():[],mini:!!R.miniCalled,rev:P.rev}}
function snap(){var R=N.R;if(!ok(R))return;var s=pack(R);if(!s)return;N.S.run=s;try{N.save()}catch(e){}}
N.RESUME={snap:snap,pack:pack,apply:function(s){return apply(s)},clear:function(){if(N.S.run){delete N.S.run;try{N.save()}catch(e){}}}};
var acc=0;var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!ok(R)||R.paused||RES)return;acc+=dt;if(acc>=10){acc=0;snap()}};
document.addEventListener("visibilitychange",function(){if(document.hidden)snap()});
window.addEventListener("pagehide",snap);
var oP=N.pause;N.pause=function(){var R=N.R;if(R&&!R.paused)snap();return oP.apply(this,arguments)};
var oRes=N.results;N.results=function(){N.RESUME.clear();return oRes.apply(this,arguments)};
var oGo=N.go;N.go=function(scr){if(scr==="menu"&&N.scr==="game"&&!N.R)N.RESUME.clear();return oGo.apply(this,arguments)};
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments);if(!RES)N.RESUME.clear();return r};
function apply(s){var R=N.R,P=R.P;R.t=s.t;if(s.mini||s.t>=300)R.miniCalled=1;P.lv=s.lv;P.xp=s.xp;P.xpN=s.xpN;P.max=s.max;P.hp=Math.max(1,Math.min(s.hp,s.max));if(s.rev!=null)P.rev=s.rev;
 P.w=s.w.map(function(q){var w={id:q.id,lv:q.lv,t:.4,a:0,t0:R.t,ev:q.ev||undefined};if(q.fb){w.fb={id:q.fb.id,lv:q.fb.lv,t:.4,a:0,t0:R.t,ev:q.fb.ev||undefined};try{var inf=N.fusInfo(q.id,q.fb.id);w.fx=inf.fx;w.fusN=inf.n;R.fxw=R.fxw||{};R.fxw[q.id]=inf.fx;R.fxw[q.fb.id]=inf.fx}catch(e){}}return w});
 P.pas=s.pas||{};R.chips=s.chips;R.kills=s.kills;if(s.rer!=null)R.rer=s.rer;if(s.banN!=null)R.banN=s.banN;if(s.ban)R.ban=s.ban;
 if(N.LOT&&s.lot&&s.lot.length){if(!R.lot)N.update(0);(s.lot||[]).forEach(function(id){N.LOT.take(id,true)});if(R.lot){R.lot.n=Math.max(R.lot.n,s.lot.length);if(R.lot.n>=1&&s.t>=300)R.lot.miniSeen=s.t}}
 if(R.lot)R.lot.hp=P.hp;if(!R.hilo)N.banner("Partida recuperada","Sigues donde te quedaste: "+N.fmt(s.t))}
function resume(){var s=N.S.run;if(!s)return;RES=s;var o={stage:s.stage,hero:s.hero,risk:s.risk,players:1,pacts:s.pacts};U.startCount(o);var tries=0,iv=setInterval(function(){var R=N.R;tries++;if(tries>80){clearInterval(iv);RES=null;return}if(R&&R.P&&N.scr==="game"){clearInterval(iv);try{apply(s)}catch(e){}RES=null;setTimeout(snap,800)}},100)}
N.RESUME.go=resume;
/* menú: botón Continuar arriba de JUGAR */
var oM=SCR.menu;SCR.menu=function(u){var r=oM.apply(this,arguments),s=N.S.run;if(!s)return r;if(Date.now()-s.ts>7*864e5){N.RESUME.clear();return r}
 var L=u.querySelector(".m3l"),play=L&&L.querySelector(".tl.play");if(!L||!play)return r;var st=N.STAGES[s.stage],nm=typeof CH!=="undefined"&&CH.D[s.hero]?CH.D[s.hero].n:s.hero;
 var b=btn("","tl big cont",function(){resume()});if(U.pxIcon)b.appendChild(U.pxIcon("play"));b.appendChild(h("b",null,"CONTINUAR"));b.appendChild(h("small",null,nm+" · "+(st?st.n:"")+" · "+N.fmt(s.t)+" · Nv "+s.lv));
 b.setAttribute("aria-label","Continuar partida: "+nm+", "+(st?st.n:"")+", minuto "+N.fmt(s.t));var x=btn("Descartar","contx",function(){N.RESUME.clear();b.remove();x.remove();N.toast("Partida descartada","Empiezas de cero la próxima vez")});
 L.insertBefore(b,play);L.insertBefore(x,play);play.classList.remove("prim");return r};
})(N);
