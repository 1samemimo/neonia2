/* NEONIA · SALA 3.0: quién manda, entrar a una partida ya empezada, volver con tu progreso y avisos claros.
   Va después de g_net.js, g_coop2.js y g_shared.js. */
(function(N){"use strict";
var NET=N.NET,U=N.UI;if(!NET||!U)return;var X=NET.X2||(NET.X2={}),SA=N.SALA={};
function cl(v,a,b){v=+v;if(!(v===v))v=a;return Math.max(a,Math.min(b,v))}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function he(p){return p&&p.pr?cl(p.pr.he,0,1e6)|0:0}function jt(p){return+(p&&p.pr&&p.pr.jt)||9e15}
/* ---------- un solo anfitrión ---------- */
NET.toma=function(){var m=X.he|0;NET.list().forEach(function(p){m=Math.max(m,he(p))});X.he=m+1;NET.host=true;NET.push(N.R&&N.R.coop&&N.scr==="game"?{st:"play"}:{st:"lobby",go:null})};
function arbitro(){if(!NET.rj||!NET.host)return;var o=NET.list().filter(function(p){return p.host&&!p.me})[0];if(!o)return;if(o.aw&&NET.web&&he(o)<=(X.he|0)&&NET.AGE&&NET.AGE[o.id]>20000)return;var a=X.he|0,b=he(o);
 if(b>a||b===a&&(jt(o)<(X.jt||9e15)||jt(o)===X.jt&&o.id<NET.me)){if(o.aw&&b===a)return;NET.host=false;X.ep=0;N.toast(o.n+" lleva la sala ahora","Tú sigues dentro como invitado");if(!(N.R&&N.R.coop))NET.push({st:"lobby",go:null});if(N.scr==="amigos"&&N.debug)N.debug.lobby()}}
var oChg=NET.onChange;NET.onChange=function(){try{arbitro()}catch(e){}var r=oChg.apply(NET,arguments);try{lleno()}catch(e){}return r};
/* sala llena: el quinto en llegar se sale solo */
function lleno(){if(!NET.rj||NET.host||N.scr!=="amigos"||Date.now()-(X.join||0)<1200)return;var L=NET.list().filter(function(p){return p.me||!p.aw||!NET.AGE||NET.AGE[p.id]<60000});if(L.length<=4)return;var antes=L.filter(function(p){return!p.me&&jt(p)<(X.jt||0)}).length;if(antes>=4){NET.leave();N.toast("Sala llena","Ya hay 4 jugadores en esa sala");if(N.debug)N.debug.lobby()}}
/* ---------- la partida en curso viaja en la presencia del anfitrión ---------- */
var oCd=NET.countdown;NET.countdown=function(o,go){SA.rm=[o.seed|0,o.stage|0,o.risk|0,(o.pacts||[]).join(",")];return oCd.apply(NET,arguments)};
var oPush=NET.push;NET.push=function(o){o=o||{};var R=N.R;if(R&&R.coop&&o.st==="play"&&SA.rm)o.rm=SA.rm;return oPush.call(NET,o)};
function enCurso(){if(!NET.rj||NET.host&&N.R)return null;var L=NET.list().filter(function(p){var q=p.pr||{};return!p.me&&!p.aw&&q.st==="play"&&Array.isArray(q.rm)&&!q.wn});L.sort(function(a,b){return(b.host-a.host)});return L[0]||null}
SA.enCurso=enCurso;
/* foto de tu partida en equipo cada 5 s: si se recarga la página, vuelves con tus armas */
function guarda(R){if(!SA.rm||!N.RESUME||!N.RESUME.pack||R.over||R.won)return;var s=N.RESUME.pack(R);if(!s)return;s.seed=SA.rm[0];s.t=R.t;N.S.runC=s;try{N.save()}catch(e){}}
function sube(R,nv){var P=R.P,i=0,k=(R.rk&&R.rk.xpK)||1;while(P.lv<nv&&i++<60){P.lv++;P.xpN=Math.floor((10+P.lv*8+P.lv*P.lv*1.2)*k);var c=[];try{c=N.choices().filter(function(q){return q&&(q.k==="w"||q.k==="p")})}catch(e){}if(c.length)try{var w=c.filter(function(q){return q.k==="w"});N.applyChoice(w.length&&Math.random()<.6?w[Math.floor(Math.random()*w.length)]:c[Math.floor(Math.random()*c.length)])}catch(e){}}P.hp=P.max}
SA.entrar=function(){var h=enCurso();if(!h){N.toast("La partida ya terminó","Espera la siguiente");return}var q=h.pr,rm=q.rm,L=NET.list().filter(function(p){return p.pr&&p.pr.st==="play"&&!p.me}),t0=performance.now(),tH=cl(q.t,0,1e5),nv=Math.max(1,Math.round(L.reduce(function(s,p){return s+cl(p.pr.lv,1,99)},0)/Math.max(1,L.length)*.85));
 var o={stage:cl(rm[1],0,N.STAGES.length-1)|0,risk:cl(rm[2],0,N.DIFF.length-1)|0,players:Math.min(4,L.length+1),seed:rm[0]|0,pacts:N.X.pactList(String(rm[3]||"").slice(0,120))};
 var s=N.S.runC&&N.S.runC.seed===o.seed&&Date.now()-N.S.runC.ts<45*60e3?N.S.runC:null;if(s&&s.hero&&CH.D[s.hero])N.S.sel=s.hero;NET.host=false;NET.started=true;NET.goSeen=o.seed;NET.countdown(o,Date.now()+900);
 var n=0,iv=setInterval(function(){var R=N.R;if(++n>120){clearInterval(iv);return}if(!R||!R.P||N.scr!=="game"||!R.coop)return;clearInterval(iv);
  var tN=tH+(performance.now()-t0)/1000;if(s){s=JSON.parse(JSON.stringify(s));s.t=tN;try{N.RESUME.apply(s)}catch(e){console.warn(e)}if(R.P.lv<nv)sube(R,nv)}else sube(R,nv);R.t=tN;R.P.inv=4;
  var F=NET.list().filter(function(p){return!p.me&&p.pr&&p.pr.st==="play"&&!p.pr.dn})[0];if(F){R.P.x=cl(F.pr.x,20,99999);R.P.y=cl(F.pr.y,20,99999);if(R.map){R.P.x=Math.min(R.P.x,R.map.W-20);R.P.y=Math.min(R.P.y,R.map.H-20)}if(N.MAP&&N.MAP.unstick)N.MAP.unstick(R.P);R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-14-N.LH/2}
  N.banner(s?"¡De vuelta con tu equipo!":"¡Llegó refuerzo!",s?"Sigues con tus armas y tu nivel":"Entras en nivel "+R.P.lv)},60)};
/* ---------- reloj en partida ---------- */
var aT=0,gT=0;var oT=NET.tick;NET.tick=function(dt){oT.apply(NET,arguments);var R=N.R;if(!R||!R.coop||!NET.rj)return;aT-=dt;if(aT<=0){aT=.5;try{arbitro()}catch(e){}
  /* la dificultad sigue a cuántos quedan en realidad */if(R.shared&&!R.mirror){var n=NET.list().filter(function(p){return p.me||!p.aw&&p.pr&&p.pr.st==="play"}).length;R.pl=Math.max(1,Math.min(4,n))}}
 gT-=dt;if(gT<=0){gT=5;try{guarda(R)}catch(e){}}};
/* ---------- pantalla de la sala ---------- */
var oAm=U.SCR.amigos;U.SCR.amigos=function(u){var r=oAm.apply(this,arguments);try{var w=u.querySelector(".lobby");if(!w||!NET.rj)return r;
 var P=w.querySelector(".plist"),h=enCurso(),rc=w.querySelector(".rcode");
 if(NET.rj.listo&&!NET.rj.listo()){var b=el("p","sub redst","<i></i><span>Conectando con la sala…</span>");rc.parentNode.insertBefore(b,rc.nextSibling);SA.ver&&clearInterval(SA.ver);SA.t0=Date.now();SA.ver=setInterval(function(){if(!b.isConnected){clearInterval(SA.ver);return}if(NET.rj&&NET.rj.listo()){clearInterval(SA.ver);b.remove();return}if(Date.now()-SA.t0>12000)b.querySelector("span").textContent="Tu internet está lento o bloquea la conexión. Sigo intentando…"},400)}
 if(h&&!NET.host){var bt=U.btn("▶ Entrar a la partida","big prim pulse entra",function(){SA.entrar()},"Van en el minuto "+N.fmt(cl(h.pr.t,0,1e5))+" · "+(N.STAGES[cl(h.pr.rm[1],0,N.STAGES.length-1)|0]||{n:""}).n);P.parentNode.insertBefore(bt,P.nextSibling)}
}catch(e){console.warn(e)}return r};
/* al volver a la sala desde la partida se olvida la foto si la partida acabó */
var oRes=N.results;N.results=function(){if(N.S.runC&&N.R&&N.R.coop&&(N.R.won||N.R.over)){delete N.S.runC}return oRes.apply(this,arguments)};
var st=document.createElement("style");st.textContent=".redst{display:flex;align-items:center;justify-content:center;gap:8px;color:#ffd23c!important}.redst i{width:10px;height:10px;background:#ffd23c;box-shadow:14px 0 0 -2px #ffd23c66,28px 0 0 -4px #ffd23c44;margin-right:26px;animation:redp .9s steps(3) infinite}@keyframes redp{50%{transform:translateX(6px)}}"+
 ".lobby{overflow-wrap:anywhere}.lob2 .pc .pi small,.lob2 .pc .pi b{max-width:100%}.lob2 .chatrow .nav.say{max-width:100%}"+
 /* avisos: abajo, sólidos y sin encimarse con el texto */"body.tb #toast,body.sc-amigos #toast{top:auto!important;bottom:max(18px,env(safe-area-inset-bottom))!important}#toast .tst{background:#140f2c!important;opacity:1}#toast .tst.out{animation:tstx .25s steps(4) both!important}@keyframes tstx{to{opacity:0;transform:translateY(14px)}}";
document.head.appendChild(st);
})(N);
