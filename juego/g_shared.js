/* NEONIA · Mundo compartido (edición para internet)
   Todos juegan la MISMA partida contra los MISMOS bichos.
   - El anfitrión decide qué aparece y dónde (alrededor de cualquiera del equipo) y lo anuncia una vez.
   - Cada celular mueve a esos bichos con la misma IA (persiguen al jugador más cercano), así tu control nunca espera a internet.
   - El anfitrión manda correcciones de posición y vida 5 veces por segundo; los demás las mezclan suavecito.
   - El daño de cada quien viaja a todos; quien deja a un bicho en 0 lo tumba al instante y avisa. El botín es de cada quien.
   Es la misma idea que usó Vampire Survivors en línea (predicción local + correcciones) y el modelo de "anfitrión que genera enemigos".
   Si no hay canales de datos (salas de claude.ai), el juego sigue en el modo de mundos paralelos. */
(function(N){"use strict";
var NET=N.NET;if(!NET)return;
var SH={allow:0,rx:0,stats:{tx:0,rx:0}};N.SH=SH;
var NID=0,byId={},newQ=[],dmgQ={},dmgN=0,killQ=[],C={},cRj=null,lastC=0,lastD=0,lastN=0,needQ={},needT={},R0=null,noHostT=0,sweepT=0;
function chan(ns){var rj=NET.rj;if(!rj||!rj.chan)return null;if(cRj!==rj){cRj=rj;C={};listen()}return C[ns]||(C[ns]=rj.chan(ns))}
function clamp(v,a,b){v=+v;if(!(v===v))v=a;return Math.max(a,Math.min(b,v))}
function ghosts(){var L=[];for(var k in NET.fr){var o=NET.fr[k];if(o&&!o.dn&&!o.out)L.push(o)}return L}
/* objetivo: el jugador vivo más cercano (tú o un amigo). Se recalcula cada 0.35 s por bicho. */
SH.tgt=function(e,tx,ty){var R=N.R;if(!R)return null;var G=ghosts();if(!G.length)return null;
 if(e._tgT>R.t&&e._tgO){var o=e._tgO;if(o.me){if(!(R.over||R.P.down))return null}else if(!o.dn&&!o.out)return[o.x,o.y]}
 var P=R.P,best=null,bd=1e18;if(!(R.over||P.down))bd=(tx-e.x)*(tx-e.x)+(ty-e.y)*(ty-e.y);
 for(var i=0;i<G.length;i++){var g=G[i],d=(g.x-e.x)*(g.x-e.x)+(g.y-e.y)*(g.y-e.y);if(d<bd){bd=d;best=g}}
 e._tgT=R.t+.35;e._tgG=!!best;e._tgO=best||{me:1};return best?[best.x,best.y]:null};
/* centro para hacer aparecer bichos: cualquiera del equipo, al azar */
SH.center=function(){var R=N.R;if(!R)return null;var L=ghosts().map(function(o){return[o.x,o.y]});if(!(R.over||R.P.down))L.push([R.P.x,R.P.y]);if(!L.length)return null;return L[Math.floor(Math.random()*L.length)]};
/* campos que dependen del reloj o de la animación de cada celular: no se copian */
var LOCAL={bn:1,px:1,py:1,vs:1,sps:1,ph0:1,seen:1,cdx:1,cdy:1,alt:1,lhp:1,hT:1};
function ser(e){var f={};for(var k in e){var v=e[k],ty=typeof v;if(k==="dead"||k.charAt(0)==="_"||LOCAL[k])continue;if(v===null||ty==="string"||ty==="boolean")f[k]=v;else if(ty==="number"&&isFinite(v))f[k]=Math.round(v*100)/100}f.nid=e.nid;return f}
SH.onSpawn=function(e){var R=N.R;if(!R||R.mirror||SH.allow)return;if(!e.nid){e.nid=++NID;byId[e.nid]=e;newQ.push(e)}};
SH.dmg=function(e,v){if(SH.rx||!e.nid||!(v>0))return;dmgQ[e.nid]=(dmgQ[e.nid]||0)+v;dmgN++};
SH.onKill=function(e){if(SH.rx||!e.nid)return;killQ.push(e.nid)};
function remoteKill(e){var R=N.R;if(!R||e.dead)return;SH.rx=1;var k0=R.kills,s0=N.S.st.kills;try{N.G.kill(e)}catch(x){}R.kills=k0;N.S.st.kills=s0;SH.rx=0}
/* el invitado crea el bicho que anunció el anfitrión */
function create(f){var R=N.R;if(!R||!f||!f.nid)return null;var old=byId[f.nid];if(old&&!old.dead)return old;var e=null,alive=R.E.filter(function(q){return!q.dead});SH.allow=1;
 try{if((f.boss||f.mini)&&f.bid&&N.BOSS&&N.BOSS.spawn)e=N.BOSS.spawn(f.bid,!!f.mini);else e=N.G.spawn(f.t,f.x,f.y,{force:1})}catch(x){e=null}SH.allow=0;
 alive.forEach(function(q){if(q.dead&&q!==e)q.dead=0});/* el jefe no borra bichos compartidos */
 if(!e)return null;for(var k in f)if(!LOCAL[k])e[k]=f[k];delete e.bn;delete e.px;delete e.py;if(f.arx!=null&&R.arena&&R.arena.e===e){R.arena.x=f.arx;R.arena.y=f.ary}e.dead=0;e.cdx=0;e.cdy=0;e.seen=performance.now();byId[f.nid]=e;return e}
function listen(){var sw=C.sw=NET.rj.chan("sw"),sc=C.sc=NET.rj.chan("sc"),sd=C.sd=NET.rj.chan("sd"),sn=C.sn=NET.rj.chan("sn");
 sw.on(function(d){var R=N.R;if(!R||!R.mirror||!d||!Array.isArray(d.a))return;SH.stats.rx++;d.a.forEach(function(f){if(f&&typeof f.nid==="number"&&typeof f.t==="string"&&N.EST[f.t]){delete needQ[f.nid];create(f)}})});
 sc.on(function(d){var R=N.R;if(!R||!R.mirror||!d||!Array.isArray(d.e))return;SH.stats.rx++;var now=performance.now(),a=d.e;SH.lastSc=now;if(!SH.fuera)noHostT=0;if(typeof d.t==="number"&&Math.abs(d.t-R.t)>2)R.t=d.t;
  if(Array.isArray(d.ev)&&typeof d.ev[0]==="string"&&!R.ev&&!R.boss){var k0=d.ev[0];R.ev={k:k0,t:clamp(d.ev[1],1,70)};if(Array.isArray(d.ev[2])&&d.ev[2].length===5&&d.ev[2].every(function(v){return typeof v==="number"&&isFinite(v)&&v>=0&&v<6000}))R.ev.d=d.ev[2];try{if(k0==="pinata")N.banner("¡Piñata gigante!","Rómpanla entre todos antes de que se escape");else if(N.EVX&&N.EVX[k0]&&N.EVX[k0].start)N.EVX[k0].start(R);else N.banner({apagon:"¡Apagón!",hora:"¡Hora feliz!",estampida:"¡Estampida!",meteoros:"¡Lluvia de meteoritos!"}[k0]||"¡Evento!","Le pasa a todo el equipo");if(k0==="apagon"&&N.SEC)N.SEC.ev("apagonStart")}catch(x){}}
  var hp0=!!d.p;
  for(var i=0;i+3<a.length;i+=4){var id=a[i],e=byId[id];if(!e||e.dead){if(!e&&!(needT[id]>now))needQ[id]=1;continue}var x=+a[i+1],y=+a[i+2],hp=+a[i+3];if(!hp0){e.cdx=x-e.x;e.cdy=y-e.y;if(Math.abs(e.cdx)+Math.abs(e.cdy)>170){e.x=x;e.y=y;e.cdx=e.cdy=0}}if(hp<e.hp)e.hp=hp;e.seen=now}});
 sd.on(function(d){var R=N.R;if(!R||!R.shared||!d)return;SH.stats.rx++;var a=Array.isArray(d.d)?d.d:[];for(var i=0;i+1<a.length;i+=2){var e=byId[a[i]];if(!e||e.dead)continue;var v=clamp(a[i+1],0,1e7);e.hp-=v;e.fl=.06;if(R.boss===e)R.bossHitT=(R.bossHitT||0)+v;if(e.hp<=0)remoteKill(e)}
  (Array.isArray(d.k)?d.k:[]).forEach(function(id){var e=byId[id];if(e&&!e.dead)remoteKill(e)})});
 sn.on(function(d){var R=N.R;if(!R||!R.shared||R.mirror||!d||!Array.isArray(d.n))return;var out=[];d.n.slice(0,80).forEach(function(id){var e=byId[id];if(e&&!e.dead)out.push(ser(e))});if(out.length)C.sw.send({a:out})})}
function start(R){R0=R;SH.evS=null;byId={};newQ=[];dmgQ={};dmgN=0;killQ=[];needQ={};needT={};noHostT=0;SH.stats={tx:0,rx:0};
 if(!(R.coop&&NET.rj&&NET.rj.chan&&chan("sw")))return;R.shared=1;
 if(NET.host){NID=0;R.E.forEach(function(e){if(!e.dead)SH.onSpawn(e)})}
 else{espejo(R);R.E.forEach(function(e){e.dead=1})}}
/* ---------- relevo de anfitrión en plena partida ----------
   Si el anfitrión se congela o se va, el jugador con más tiempo en la sala toma el mando con los MISMOS bichos en pantalla.
   Cuando el anterior vuelve, ve que ya hay otro (número de relevo mayor) y sigue como invitado. */
function espejo(R){if(!R._g)R._g={ev:(R.evAt||[]).slice(),el:(R.eliteAt||[]).slice()};R.mirror=1;R.bossCalled=1;R.miniCalled=1;R.evAt=[];R.evN=0;R.eliteAt=[]}
SH.manda=function(R){var mx=0;for(var id in byId)mx=Math.max(mx,+id||0);NID=mx+5000;R.mirror=0;var g=R._g||{ev:[],el:[]};R.evAt=g.ev.filter(function(t){return t>R.t+4});R.evN=0;R.eliteAt=g.el.filter(function(t){return t>R.t+4});R.miniCalled=R.t>300||R.mini?1:0;R.bossCalled=R.boss||R.won||R.wonOnce?1:0;newQ=[];killQ=[];lastC=0;var now=performance.now();R.E.forEach(function(e){e.seen=now;e.cdx=e.cdy=0;if(!e.dead&&!e.nid)SH.onSpawn(e)})};
SH.cede=function(R){espejo(R);newQ=[];SH.lastSc=0;var now=performance.now();R.E.forEach(function(e){e.seen=now;e.cdx=e.cdy=0})};
function flush(R,now){
 if(!R.mirror){if(newQ.length){var a=newQ.splice(0,60).filter(function(e){return!e.dead}).map(ser);if(a.length){C.sw.send({a:a});SH.stats.tx++}}
  if(now-lastC>(NET.relay?300:200)){lastC=now;var arr=[];for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||!e.nid)continue;arr.push(e.nid,Math.round(e.x),Math.round(e.y),Math.round(e.hp))}var ek=R.ev&&R.ev.k||null;C.sc.send({t:+R.t.toFixed(1),e:arr,p:R.paused||R.choosing?1:0,ev:ek&&ek!==SH.evS?(R.ev.d?[ek,+(R.ev.t||0).toFixed(1),R.ev.d]:[ek,+(R.ev.t||0).toFixed(1)]):null});if(ek!==SH.evS)SH.evS=ek;SH.stats.tx++}}
 if(now-lastD>60&&(dmgN||killQ.length)){lastD=now;var d=[];for(var k in dmgQ)d.push(+k,Math.round(dmgQ[k]*10)/10);dmgQ={};dmgN=0;C.sd.send({d:d,k:killQ.splice(0)});SH.stats.tx++}
 if(R.mirror&&now-lastN>300){lastN=now;var ks=Object.keys(needQ);if(ks.length){needQ={};ks.slice(0,80).forEach(function(k){needT[k]=now+1500});C.sn.send({n:ks.slice(0,80).map(Number)})}}}
function tick(R,dt){if(R.shared&&!R.mirror&&!NET.host&&R0===R)SH.cede(R);var now=performance.now();if(R0!==R)start(R);if(!R.shared)return;
 /* invitado: mezclar las correcciones y soltar bichos que el anfitrión ya no tiene */
 if(R.mirror){var k=Math.min(1,dt*7);for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead)continue;if(e.cdx||e.cdy){var kb=e.boss||e.mini?Math.min(1,dt*10):k;e.x+=e.cdx*kb;e.y+=e.cdy*kb;e.cdx-=e.cdx*kb;e.cdy-=e.cdy*kb}if(e.nid&&SH.lastSc&&now-SH.lastSc<700&&now-(e.seen||now)>2600)e.dead=1}
  /* si el anfitrión se fue, sigues por tu cuenta */
  var L=NET.list(),host=L.some(function(p){var s=p.pr&&p.pr.st;return p.host&&!p.me&&!p.aw&&s!=="lobby"&&s!=="out"});SH.fuera=!host&&L.some(function(p){return p.host&&!p.me&&!p.aw});if(host)noHostT=0;else{noHostT+=dt;if(noHostT>(NET.web?2.2:5)){noHostT=0;
   if(!NET.web){R.mirror=0;R.shared=0;if(!R.boss&&!R.won)R.bossCalled=0;R.miniCalled=R.t>300?1:0;N.toast("El anfitrión salió","Sigues la partida por tu cuenta");return}
   var c=L.filter(function(p){return !p.aw&&(p.me?!R.over:p.pr&&p.pr.st==="play")}).sort(function(a,b){return((+a.pr.jt||9e15)-(+b.pr.jt||9e15))||(a.id<b.id?-1:1)})[0];
   if(c&&c.me&&NET.toma){NET.toma();SH.manda(R);N.toast("Ahora tú llevas la partida","Siguen los mismos bugs, no se pierde nada")}}}}
 sweepT-=dt;if(sweepT<=0){sweepT=2;for(var id in byId)if(byId[id].dead)delete byId[id]}
 flush(R,now)}
var oT=NET.tick;NET.tick=function(dt){oT.apply(NET,arguments);var R=N.R;if(!R||!R.coop||!NET.rj)return;try{tick(R,dt)}catch(e){if(!SH.err){SH.err=1;console.warn("shared",e)}}};
})(N);
