/* NEONIA · Edición para internet: salas en línea de persona a persona (WebRTC con Trystero, sin servidor propio).
   Imita la misma API de salas que usa g_net.js (join → presence / onPeers / peers / leave), así el resto del juego no cambia.
   Solo se incluye en neonia2_web.html (la versión que se sube a itch.io, GitHub Pages o Netlify). */
(function(N){"use strict";
if(!N.RED)return;
var T=window.TRYST&&window.TRYST.joinRoom?window.TRYST:null,APP="neonia2-barrio-neon-2026";
var CUR=null,V={stream:null,els:{},tapW:0,failT:0},AGE={};
function attach(stream,uid){var a=V.els[uid];if(!a){a=document.createElement("audio");a.autoplay=true;a.setAttribute("playsinline","");a.style.display="none";document.body.appendChild(a);V.els[uid]=a}a.srcObject=stream;try{var p=a.play();if(p&&p.catch)p.catch(needTap)}catch(e){needTap()}}
function needTap(){if(V.tapW)return;V.tapW=1;N.toast("Toca la pantalla","para escuchar a tus amigos");var f=function(){V.tapW=0;for(var k in V.els)try{V.els[k].play()}catch(e){}document.removeEventListener("pointerdown",f,true)};document.addEventListener("pointerdown",f,true)}
function dropAudio(uid){var a=V.els[uid];if(a){try{a.srcObject=null;a.remove()}catch(e){}delete V.els[uid]}}
/* la red nueva (g_red.js) lleva la sala por dos caminos; aquí solo se conecta con la voz */
function trystRoom(){return{join:function(name){return N.RED.sala(name,{T:T,app:APP,onStream:attach,onDrop:dropAudio,stream:function(){return V.stream},onRoom:function(r){if(r)CUR=r;else{if(N.NET&&N.NET.voice&&N.NET.voice.active)N.NET.voice.off();for(var k in V.els)dropAudio(k);CUR=null}}})}}}
var NET=N.NET;if(!NET)return;
var oInit=NET.init;NET.init=function(){NET.room=trystRoom();NET.web=1;if(N.scr==="menu"&&N.debug)N.debug.show("menu")};
if(!NET.room){NET.room=trystRoom();NET.web=1}
N.WEB=1;NET.AGE=AGE;NET.VIA={};NET.MS={};
/* voz con tus amigos (micrófono opcional) */
NET.voice={active:false,muted:false,
 on:function(cb){if(!CUR||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){N.toast("Sin voz","Tu navegador no deja usar el micrófono aquí");cb&&cb(false);return}
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false}).then(function(s){V.stream=s;NET.voice.active=true;NET.voice.muted=false;try{CUR.addStream(s,{metadata:{type:"voz"}})}catch(e){}for(var k in V.els)try{V.els[k].play()}catch(e){}N.toast("Voz encendida","Mejor con audífonos para que no haya eco");cb&&cb(true)})
  .catch(function(){N.toast("Sin micrófono","Dale permiso al navegador para usar el micrófono");cb&&cb(false)})},
 off:function(){if(V.stream){try{CUR&&CUR.removeStream&&CUR.removeStream(V.stream)}catch(e){}try{V.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}V.stream=null}NET.voice.active=false;NET.voice.muted=false},
 mute:function(m){NET.voice.muted=!!m;if(V.stream)V.stream.getAudioTracks().forEach(function(t){t.enabled=!m})}};

/* textos: aquí ya no hace falta claude.ai */
var U=N.UI;if(U&&U.SCR&&U.SCR.amigos){var oA=U.SCR.amigos;U.SCR.amigos=function(u){var r=oA.apply(this,arguments);try{[].forEach.call(u.querySelectorAll("p.sub"),function(p){p.textContent=p.textContent.replace("Tus amigos tienen que abrir este mismo enlace en claude.ai.","Tus amigos abren este mismo enlace desde su celular o compu y escriben el código. Se conectan directo entre ustedes (de 2 a 4).")})}catch(e){}return r}}
if(U&&U.SCR&&U.SCR.menu){var oM=U.SCR.menu;U.SCR.menu=function(u){var r=oM.apply(this,arguments);try{[].forEach.call(u.querySelectorAll(".tl small"),function(s){if(s.textContent==="Dentro de claude.ai")s.textContent="Salas en línea"})}catch(e){}return r}}

/* Instalar como app (Android/compu: botón; iPhone: instrucciones) */
var BIP=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();BIP=e});
function standalone(){return(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||(window.matchMedia&&matchMedia("(display-mode: fullscreen)").matches)||navigator.standalone}
if(U&&U.SCR&&U.SCR.menu){var oM2=U.SCR.menu;U.SCR.menu=function(u){var r=oM2.apply(this,arguments);try{if(standalone())return r;var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(!BIP&&!ios)return r;var foot=u.querySelector(".m3foot"),host=foot?foot.parentNode:u;
 var b=U.btn(ios?"📲 Ponlo en tu inicio":"📲 Instalar NEONIA","instb",function(){if(BIP){BIP.prompt();BIP.userChoice.then(function(){BIP=null;b.remove()}).catch(function(){})}else N.toast("En iPhone","Toca Compartir y luego «Agregar a inicio»")});b.classList.add("instb");if(foot&&foot.nextSibling)host.insertBefore(b,foot.nextSibling);else host.appendChild(b)}catch(e){}return r}}
var st=document.createElement("style");st.textContent=".nav.instb{display:block;width:calc(100% - 6px);box-sizing:border-box;margin:0 3px 12px!important;padding:8px 10px!important;font-size:14px;text-align:center;opacity:.92}";document.head.appendChild(st);

/* Invitación con enlace: …/neonia2/?sala=CODIGO abre el juego directo en la sala */
var INV=null,wentInv=0;try{var q0=new URLSearchParams(location.search).get("sala");if(q0)INV=q0.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)||null}catch(e){}
function invUrl(c){return location.origin+location.pathname+"?sala="+c}
function clearInv(){INV=null;try{history.replaceState(null,"",location.pathname)}catch(e){}}
function shareInv(c,box){var url=invUrl(c),txt="¡Jálate a NEONIA! Sala "+c+":";
 function show(){if(box){box.textContent=url;box.classList.add("on")}}
 if(navigator.share){navigator.share({title:"NEONIA",text:txt,url:url}).catch(function(){show()});return}
 try{navigator.clipboard.writeText(url).then(function(){N.toast("Enlace copiado","Pégaselo a tus amigos por WhatsApp o donde quieras");show()},show)}catch(e){show()}}
if(U&&U.SCR&&U.SCR.amigos){var oA2=U.SCR.amigos;U.SCR.amigos=function(u){var r=oA2.apply(this,arguments);try{
 if(!NET.rj&&INV){var ci=u.querySelector(".jrow input"),jb=u.querySelector(".jrow button");if(ci)ci.value=INV;var lb=u.querySelector(".lobby h1");
  var bn=document.createElement("div");bn.className="invb";bn.innerHTML="Te invitaron a la sala <b>"+INV+"</b><small>Escribe tu nombre y toca <b>Unirme</b></small>";if(lb&&lb.nextSibling)lb.parentNode.insertBefore(bn,lb.nextSibling);
  if(jb){jb.classList.add("prim","pulse");setTimeout(function(){try{jb.focus({preventScroll:true})}catch(e){}},60)}}
 if(NET.rj){if(INV&&NET.code===INV)clearInv();var rc=u.querySelector(".rcode");if(rc){var box=document.createElement("p");box.className="invurl";
  var b=U.btn("📨 Invitar con enlace","invbtn",function(){shareInv(NET.code,box)},"Tus amigos lo abren y caen directo aquí");var sub=rc.nextSibling;var at=sub&&sub.nextSibling||null;rc.parentNode.insertBefore(b,at);rc.parentNode.insertBefore(box,at);
  if(NET.list().length<2){var hint=document.createElement("p");hint.className="sub wait";hint.textContent=NET.host?"Manda el enlace. Si te sales a WhatsApp, tu lugar se guarda y te reconectas solo.":"Buscando a tus amigos…";rc.parentNode.insertBefore(hint,box.nextSibling)}}}
}catch(e){}return r}}
if(U&&U.SCR&&U.SCR.menu){var oM3=U.SCR.menu;U.SCR.menu=function(u){var r=oM3.apply(this,arguments);if(INV&&!NET.rj&&!wentInv){wentInv=1;setTimeout(function(){if(N.scr==="menu"&&!document.querySelector("#ov .news, #ov .tut"))N.go("amigos")},450)}return r}}
st.textContent+=".invb{margin:6px 3px 12px;padding:10px 12px;border:2px solid #ffd23f;background:#2a2140;color:#fff;text-align:center;font-size:16px}.invb small{display:block;margin-top:4px;color:#cfc6ff;font-size:12px}"+
 ".nav.invbtn{display:block;width:calc(100% - 6px);box-sizing:border-box;margin:6px 3px 4px!important}.invurl{display:none;margin:4px 3px 8px;padding:6px 8px;background:#120d22;border:1px dashed #6e5ca8;color:#9ff;font-size:12px;word-break:break-all;user-select:all;-webkit-user-select:all}.invurl.on{display:block}"+
 ".nav.pulse{animation:invp 1.1s steps(2) infinite}@keyframes invp{50%{box-shadow:0 0 0 3px #ffd23f}}.lobby .wait{opacity:.8;font-size:12px}";
})(N);
