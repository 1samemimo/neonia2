/* NEONIA · SALA 4.0: que nadie se quede fuera.
   - La pantalla no se apaga mientras esperan o juegan.
   - Si te sales a WhatsApp, tu lugar se guarda 15 minutos y se le avisa al equipo con palabras claras (nadie «sale» si no quiso salir).
   - Si la página se recarga (el iPhone lo hace solo), vuelves a tu sala y a tu partida sin tocar nada.
   - Falla conocida de Safari en iPhone: al volver de otra app a veces ya no abre conexiones hasta recargar. Se detecta y se recarga solo.
   - Si te perdiste el arranque, entras solo a la partida que ya empezó.
   - Aviso cuando alguien trae una versión vieja del juego, y botón para mandar un reporte si algo falla.
   Va después de g_web.js y g_red.js (solo en la edición de internet). */
(function(N){"use strict";
var NET=N.NET,RED=N.RED,U=N.UI,SA=N.SALA;if(!NET||!RED||!U||!SA)return;var X=NET.X2||(NET.X2={}),S4=N.SALA2={};
var BV=window.NEO_BUILD||"dev",LK="neonia-sala",nota=RED.nota||function(){};
function lee(k,s){try{return JSON.parse((s||localStorage).getItem(k)||"null")}catch(e){return null}}
function pon(k,v,s){try{v==null?(s||localStorage).removeItem(k):(s||localStorage).setItem(k,JSON.stringify(v))}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* la bitácora sobrevive a la recarga */
try{var B0=JSON.parse(sessionStorage.getItem('neo-bit')||'[]');if(Array.isArray(B0)&&RED.BIT)Array.prototype.unshift.apply(RED.BIT,B0.slice(-60).concat(['—— recargó ——']))}catch(e){}
window.addEventListener('pagehide',function(){try{sessionStorage.setItem('neo-bit',JSON.stringify((RED.BIT||[]).slice(-60)))}catch(e){}});
/* ---------- este aparato (para no verse a uno mismo como fantasma) ---------- */
var DV=(function(){var k="neonia-dv",v=lee(k);if(typeof v!=="string"||v.length<6){v=Math.random().toString(36).slice(2,9);pon(k,v)}return v})();
var oPush=NET.push;NET.push=function(o){o=o||{};o.dv=DV;o.bv=BV;return oPush.call(NET,o)};
/* ---------- pantalla encendida ---------- */
var WL=null,wlP=0;function despierta(){if(!navigator.wakeLock||wlP||WL&&!WL.released||document.visibilityState!=="visible"||!(NET.rj||N.R))return;wlP=1;navigator.wakeLock.request("screen").then(function(w){wlP=0;WL=w;if(!S4.wl){S4.wl=1;nota("pantalla encendida: sí")}},function(){wlP=0;if(!S4.wl){S4.wl=1;nota("pantalla encendida: el aparato no deja")}})}
setInterval(function(){if(NET.rj||N.R)despierta();else if(WL&&!WL.released){try{WL.release()}catch(e){}WL=null}},2000);
/* ---------- recordar la sala ---------- */
function guarda(){if(!NET.rj||!NET.code)return;pon(LK,{c:NET.code,h:NET.host?1:0,he:X.he|0,jt:X.jt||0,t:Date.now(),ju:N.R&&N.R.coop&&!N.R.over&&!N.R.won?1:0});try{sessionStorage.setItem("neo-ensala","1")}catch(e){}}
setInterval(guarda,4000);window.addEventListener("pagehide",guarda);
var oLeave=NET.leave;NET.leave=function(){nota("salí de la sala "+NET.code);pon(LK,null);try{sessionStorage.removeItem("neo-ensala")}catch(e){}VI={};X.vioH=0;return oLeave.apply(NET,arguments)};
var oJoin=NET.join;NET.join=function(code,host,cb){VI={};X.vioH=0;X.noAuto=null;nota((host?"creo":"entro a")+" la sala "+code);return oJoin.call(NET,code,host,function(ok){if(ok){guarda();S4.dentro=Date.now()}else nota("no se pudo entrar");cb&&cb(ok)})};
/* volver solo después de una recarga */
var V0=lee(LK),mismo=0,qs=null;try{mismo=sessionStorage.getItem("neo-ensala")==="1"}catch(e){}try{qs=new URLSearchParams(location.search).get("sala")}catch(e){}
if(V0&&(typeof V0.c!=="string"||!/^[A-Z0-9]{3,6}$/.test(V0.c)||Date.now()-V0.t>(mismo?900e3:180e3)||qs&&qs.toUpperCase()!==V0.c))V0=null;
if(V0){var bt0=setInterval(function(){var b=document.getElementById("bt");if(b){b.textContent="Toca para volver a tu sala";clearInterval(bt0)}else if(N.scr&&N.scr!=="boot")clearInterval(bt0)},80);
 var nV=0,ivV=setInterval(function(){if(++nV>600||NET.rj){clearInterval(ivV);return}if(N.scr!=="title"&&N.scr!=="menu"||N.busy||!NET.room)return;clearInterval(ivV);var v=V0;V0=null;[].forEach.call(document.querySelectorAll("#ov .news,#ov .tut"),function(x){x.remove()});nota("vuelvo a "+v.c+(v.h?" como anfitrión":""));
  NET.name=N.S.nick||"";NET.join(v.c,!!v.h,function(ok){if(!ok)return;if(N.scr!=="amigos")N.go("amigos");N.toast("De vuelta en tu sala",v.ju?"Buscando tu partida…":"Sala "+v.c);if(v.ju)S4.busca=Date.now()+20000});X.he=v.he|0;if(v.jt)X.jt=v.jt},120)}
/* invitación: del enlace directo a la sala, sin pasar por portada ni menú */
var IV=null;if(!V0&&qs)IV=qs.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);
if(IV&&IV.length>=3){IV=NET.limpia?NET.limpia(IV):IV;var bt1=setInterval(function(){var b=document.getElementById("bt");if(b){b.textContent="Entrar a la sala "+IV;clearInterval(bt1)}else if(N.scr&&N.scr!=="boot")clearInterval(bt1)},80);
 var nI=0,ivI=setInterval(function(){if(++nI>900||NET.rj){clearInterval(ivI);return}if(N.scr!=="title"&&N.scr!=="menu"||N.busy||!NET.room)return;clearInterval(ivI);[].forEach.call(document.querySelectorAll("#ov .news,#ov .tut"),function(x){x.remove()});nota("abrí una invitación a "+IV);
  if(N.S.nick&&!(window.CH&&CH.D[N.S.nick])){NET.name=N.S.nick;NET.join(IV,false,function(){N.go("amigos")})}else N.go("amigos")},120)}
/* ---------- iPhone: al volver de otra app la conexión puede quedar colgada; si pasa, se recarga la página ---------- */
var tOc=0,rev=0;
function reinicia(por){var c=lee("neo-rec",sessionStorage)||[];c=c.filter(function(t){return Date.now()-t<240e3});if(c.length>=2){nota("sigue sin conexión; ya recargué 2 veces");return}c.push(Date.now());pon("neo-rec",c,sessionStorage);nota("recargo: "+por);guarda();try{if(N.S)N.save()}catch(e){}var d=el("div","s4rec");d.innerHTML="<b>Reconectando…</b><span>Vuelves a tu sala en un momento</span>";document.body.appendChild(d);setTimeout(function(){location.reload()},350)}
S4.reinicia=reinicia;
function viva(){if(!NET.rj)return true;if(RED.up>0)return true;var e=NET.rj.estado&&NET.rj.estado();return!!(e&&e.gente.some(function(g){return g.dir!=null&&g.dir<4}))}
function vigila(){if(rev)return;rev=1;var n=0,iv=setInterval(function(){n++;if(!NET.rj||document.visibilityState!=="visible"||viva()){if(n>1||viva()){clearInterval(iv);rev=0;if(NET.rj&&viva())nota("reconecté en "+n+" s")}return}
  if(n===4&&NET.rj.revisa)NET.rj.revisa();if(n<9)return;clearInterval(iv);rev=0;fetch(location.pathname.replace(/[^\/]*$/,"")+"version.txt?"+Date.now(),{cache:"no-store"}).then(function(r){if(!viva())reinicia("hay internet pero no abre la conexión")},function(){nota("sin internet");setTimeout(vigila,4000)})},1000)}
document.addEventListener("visibilitychange",function(){if(document.hidden){tOc=Date.now();guarda();nota("salió de la página")}else{nota("volvió a la página ("+(tOc?Math.round((Date.now()-tOc)/1000):0)+" s)");despierta();if(NET.rj&&Date.now()-tOc>2500)vigila()}});
/* también si se cae a media sala sin haber salido */
var mal=0;setInterval(function(){if(!NET.rj||document.hidden||rev){mal=0;return}if(viva()){mal=0;return}if(++mal>7){mal=0;vigila()}},2000);
/* ---------- quién está, quién se fue un momento, quién salió ---------- */
var VI={};function gente(){if(!NET.rj||!NET.rj.estado)return;var L=NET.list(),now={},ju=N.R&&N.R.coop,k;
 L.forEach(function(p){if(p.me)return;now[p.id]=p;if(p.host)X.vioH=1;var v=VI[p.id];if(!v){VI[p.id]={n:p.n,aw:p.aw,t:Date.now()};nota(p.n+" está en la sala"+(p.host?" (anfitrión)":""));return}
  if(p.aw&&!v.aw){v.aw=1;v.ta=Date.now();nota(p.n+" sin señal");if(!ju)N.toast(p.n+" salió un momento","Su lugar está guardado")}
  else if(!p.aw&&v.aw){v.aw=0;nota(p.n+" volvió");N.toast("¡"+p.n+" volvió!",ju?"Otra vez en la partida":"Ya está de regreso en la sala")}v.n=p.n});
 for(k in VI)if(!now[k]){var a=NET.rj.adioses&&NET.rj.adioses(k),h=NET.rj.hace&&NET.rj.hace(k);if(a){nota(VI[k].n+" salió");if(ju)N.toast(VI[k].n+" salió de la partida","Ustedes sigan");delete VI[k]}else if(ju&&!VI[k].aw&&h!=null&&h>7000){VI[k].aw=1;nota(VI[k].n+" sin señal en partida");N.toast(VI[k].n+" perdió la señal","Si vuelve, entra directo con sus armas")}}}
var oChg=NET.onChange;NET.onChange=function(){try{gente()}catch(e){}return oChg.apply(NET,arguments)};
setInterval(function(){try{gente()}catch(e){}},1500);
/* ---------- salir de la partida al menú: se limpia todo para que la siguiente sí arranque ---------- */
var oGo=N.go;N.go=function(scr){var r=oGo.apply(this,arguments);if(scr!=="game"&&NET.rj&&NET.started&&!N.R){NET.started=false;X.noAuto=SA.rm?SA.rm[0]:null;X.res=null;NET.push({st:"lobby",go:null});nota("dejé la partida")}return r};
/* ---------- te perdiste el arranque: entras solo ---------- */
setInterval(function(){if(!NET.rj||NET.started||N.R||N.busy||NET.host&&!S4.busca)return;var h=SA.enCurso&&SA.enCurso();if(!h){if(S4.busca&&Date.now()>S4.busca){S4.busca=0}return}
 var q=h.pr,seed=q.rm[0],t=Math.max(0,+q.t||0),antes=(X.join||0)<Date.now()-t*1000+4000;if(S4.busca||antes&&t<240&&X.noAuto!==seed&&X.join&&Date.now()-X.join>2500){if(["amigos","heroes","menu","prep"].indexOf(N.scr)<0)return;S4.busca=0;nota("entro a la partida en curso (seg "+t+")");N.toast("¡Tu equipo ya empezó!","Entrando a la partida…");SA.entrar()}},900);
/* ---------- versión ---------- */
S4.nueva=function(cb){fetch(location.pathname.replace(/[^\/]*$/,"")+"version.txt?"+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(t){t=(t||"").trim();cb(/^[a-z0-9]{6,20}$/.test(t)&&BV!=="dev"&&t!==BV?t:null)},function(){cb(null)})};
function ponAlDia(){if(N.R||NET.rj||N.scr==="game")return;S4.nueva(function(v){if(!v||N.R||NET.rj)return;var g=null;try{g=sessionStorage.getItem("neo-ver")}catch(e){}if(g===v)return;try{sessionStorage.setItem("neo-ver",v)}catch(e){}nota("versión nueva "+v);N.toast("Hay una versión nueva","Actualizando…");setTimeout(function(){if(!N.R&&!NET.rj)location.reload()},900)})}
if(/^https?:$/.test(location.protocol)&&BV!=="dev"){setTimeout(ponAlDia,1200);document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(ponAlDia,800)})}
/* ---------- reporte ---------- */
window.addEventListener("error",function(e){nota("error: "+String(e.message||"").slice(0,120)+" @"+(e.lineno||0)+":"+(e.colno||0))});
S4.reporte=function(){var e=NET.rj&&NET.rj.estado&&NET.rj.estado(),R=N.R,L=["NEONIA · reporte "+BV,new Date().toLocaleString("es-MX"),navigator.userAgent.replace(/Mozilla\/5\.0 /,"").slice(0,120),innerWidth+"×"+innerHeight+(navigator.onLine?"":" · sin internet")+(navigator.connection&&navigator.connection.effectiveType?" · "+navigator.connection.effectiveType:"")];
 L.push("Sala: "+(NET.rj?NET.code+(NET.host?" (anfitrión)":" (invitado)"):"ninguna")+" · pantalla "+N.scr+(R?" · minuto "+(R.t/60).toFixed(1)+" · bugs "+R.E.filter(function(e){return!e.dead}).length+(R.shared?R.mirror?" · recibe":" · manda":""):""));
 if(e){L.push("Conexión: "+e.puentes.map(function(p,i){return(i+1)+(p.up?" sí"+(p.ms!=null?" "+p.ms+"ms":""):" NO")}).join(" · ")+" · directo con "+e.directos);e.gente.forEach(function(g){L.push("· "+g.n+": "+(g.bye?"salió":g.hace==null?"nunca se oyó":"hace "+g.hace+" s")+(g.dir!=null&&g.dir<5?" · directo":" · puente")+(g.ms!=null?" · "+g.ms+" ms":"")+" · "+g.st)})}
 L.push("Últimos sucesos:");(RED.BIT||[]).slice(-26).forEach(function(b){L.push(b)});return L.join("\n")};
S4.manda=function(){var t=S4.reporte();function copia(){try{navigator.clipboard.writeText(t).then(function(){N.toast("Reporte copiado","Pégalo en WhatsApp")},ver)}catch(e){ver()}}function ver(){var d=el("div","s4rep"),p=el("textarea");p.value=t;p.readOnly=true;d.appendChild(p);d.appendChild(U.btn("Cerrar","",function(){d.remove()}));document.body.appendChild(d);p.select()}if(navigator.share)navigator.share({text:t}).catch(function(e){if(!e||e.name!=="AbortError")copia()});else copia()};
/* …&rep=2: jugador automático para probar dos aparatos de verdad */
if(/[?&]rep=2/.test(location.search)){var au=setInterval(function(){var b=document.getElementById("bt");if(b){b.click();return}if(!NET.rj){if(N.scr==="amigos"&&IV&&!S4.au){S4.au=1;NET.name="Robot"+Math.floor(Math.random()*90+10);NET.join(IV,false,function(){N.go("amigos")})}return}var o=document.getElementById("ov"),q=o&&o.querySelector(".lvl .card,.lotc,.antx button,.tgx button,.chestov .nav");if(q)q.click();if(!N.R&&!NET.started&&NET.host&&NET.count()>1&&Date.now()-(X.join||0)>9000){NET.hostStart({stage:0,risk:0,pacts:[]})}if(N.R&&N.R.P&&N.R.P.hp<60)N.R.P.hp=N.R.P.max},700)}
if(/[?&]rep=[12]/.test(location.search))setInterval(function(){console.error('REP '+S4.reporte().replace(/\n/g,' | ').slice(0,900))},9000);
/* ---------- avisos dentro de la sala (se actualizan solos, sin redibujar todo) ---------- */
function aviso(){var w=document.querySelector("#ui .lobby");if(!w||!NET.rj)return;var L=NET.list(),otros=L.filter(function(p){return!p.me}),h=otros.filter(function(p){return p.host}).sort(function(a,b){return(a.aw?1:0)-(b.aw?1:0)})[0],seg=(Date.now()-(X.join||Date.now()))/1000,tx="",bt=null;
 var vieja=otros.filter(function(p){return!p.aw&&p.pr&&p.pr.bv&&p.pr.bv!==BV})[0],sinv=otros.filter(function(p){return!p.aw&&p.pr&&p.pr.st&&!p.pr.bv})[0];
 if(NET.rj.listo&&!NET.rj.listo())tx="";
 else if(!NET.host&&!otros.length&&seg>7){tx="Todavía no hay nadie en la sala "+NET.code+". Revisa que el código esté bien o dile a tu amigo que abra el juego.";bt="Ser yo el anfitrión"}
 else if(!NET.host&&h&&h.aw){tx=h.n+" salió un momento de la página. En cuanto regrese, siguen.";if(NET.AGE&&NET.AGE[h.id]>15000)bt="Ser yo el anfitrión"}
 else if(vieja||sinv)tx=(vieja||sinv).n+" trae otra versión del juego. Recarguen la página los dos para que todo cuadre.";
 var b=w.querySelector(".s4av");if(!tx){if(b)b.remove()}else{if(!b){b=el("div","s4av");var at=w.querySelector(".plist");w.insertBefore(b,at?at.nextSibling:null)}var k=tx+"|"+bt;if(b._k!==k){b._k=k;b.textContent="";b.appendChild(el("p",null,tx));if(bt)b.appendChild(U.btn(bt,"",function(){NET.toma();nota("tomé la sala");if(N.debug)N.debug.lobby()}))}}
 if(!w.querySelector(".s4rp")){var r=U.btn("¿Falla algo? Mandar reporte","s4rp",S4.manda);w.appendChild(r)}}
setInterval(aviso,1000);var oAm=U.SCR.amigos;U.SCR.amigos=function(u){var r=oAm.apply(this,arguments);try{aviso();if(IV&&!NET.rj)invitado(u);else if(NET.rj)IV=null;else if(!NET.rj){var ps=u.querySelector('.lobby p.sub');if(ps)ps.textContent='Juegan la misma partida, de 2 a 4. Crea la sala y manda el enlace: tus amigos caen directo contigo.';var n0=u.querySelector('.lobby input.inp');if(n0&&Object.keys(CH.D).some(function(k){return CH.D[k].n===n0.value})){n0.value='';n0.placeholder='Escribe tu nombre'}}if(!NET.rj&&S4.otra){var q=u.querySelector('.invb');if(q)q.remove();var c=u.querySelector('.jrow input');if(c)c.value=''}}catch(e){}return r};
/* con invitación solo hay un camino: tu nombre y un botón (antes el botón grande era «Crear sala» y mandaba a otra) */
function invitado(u){var w=u.querySelector(".lobby"),jr=w&&w.querySelector(".jrow");if(!jr)return;var ci=jr.querySelector("input"),jb=jr.querySelector("button"),nm=w.querySelector("input.inp");if(!ci||!jb||!nm)return;ci.value=IV;w.classList.add("s4inv");
 [].forEach.call(w.children,function(c){if(c.classList.contains("invb")||c===nm||c.classList.contains("back")||c.classList.contains("msg")||c.tagName==="H1"||c.classList.contains("lbl")&&c.nextSibling===nm)return;c.style.display="none"});
 var ib=w.querySelector(".invb");if(ib)ib.innerHTML="Te invitaron a la sala <b>"+IV+"</b>";
 var b=U.btn("Entrar a la sala","big prim",function(){if(b._x)return;b._x=1;b.querySelector("b,span")||0;var t0=b.innerHTML;b.innerHTML="Entrando…";jb.click();setTimeout(function(){if(b.isConnected){b._x=0;b.innerHTML=t0}},6000)});w.insertBefore(b,nm.nextSibling);
 var o=U.btn("Mejor crear otra sala","s4rp",function(){IV=null;S4.otra=1;try{history.replaceState(null,"",location.pathname)}catch(e){}N.go("amigos")});w.insertBefore(o,b.nextSibling);if(CH.D[nm.value]||["Nova"].indexOf(nm.value)>=0){nm.value="";nm.placeholder="Escribe tu nombre"}}
if(U.SCR.opciones){var oOp=U.SCR.opciones;U.SCR.opciones=function(u){var r=oOp.apply(this,arguments);try{var b=U.btn("¿Falla algo? Mandar reporte","s4rp",S4.manda);(u.querySelector(".optS,.opts,.opt")||u.firstElementChild||u).appendChild(b)}catch(e){}return r}}
var st=document.createElement("style");st.textContent="#ui .optS .seg .nav{padding-left:6px!important;padding-right:6px!important;text-align:center}.s4av{margin:8px 3px;padding:10px 12px;background:#2a2140;border-left:4px solid #ffd23c;color:#fff;font-size:14px;line-height:1.35}.s4av p{margin:0 0 6px}.s4av p:last-child{margin:0}.s4av .nav{margin:4px 0 0!important}.nav.s4rp{display:block;margin:14px auto 6px!important;font-size:12px!important;opacity:.75;width:auto!important;padding:6px 12px!important}"+
 ".s4rec{position:fixed;inset:0;z-index:99998;background:#07050eee;color:#2cf5ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}.s4rec b{font-size:24px}.s4rec span{color:#cfc6ff}.s4rep{position:fixed;inset:0;z-index:99998;background:#07050e;padding:14px;display:flex;flex-direction:column;gap:10px}.s4rep textarea{flex:1;background:#120d22;color:#9ff6ff;border:1px solid #6e5ca8;font:12px/1.4 monospace;padding:8px}";document.head.appendChild(st);
})(N);
