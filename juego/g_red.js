/* NEONIA · RED 3.0 (edición para internet): salas que no se caen.
   Doble camino al mismo tiempo:
   1) DIRECTO: de celular a celular (WebRTC). Es el más rápido y el único que lleva la voz.
   2) PUENTE: por servicios públicos y gratuitos de mensajes (MQTT sobre WebSocket seguro). Entra en menos de un segundo y funciona con
      datos móviles, redes de escuela y módems que no dejan pasar lo directo. Todo va cifrado con el código de la sala.
   Cada mensaje lleva remitente y número: si llega por los dos caminos se usa una sola vez. En partida, cuando todos están en DIRECTO,
   el puente descansa. Si te sales a WhatsApp y vuelves (iPhone congela la página), tu lugar se guarda y te reconectas solo.
   Misma API de siempre: join → presence / onPeers / peers / chan / leave. */
(function(N){"use strict";
var RED=N.RED={v:3,up:0,puente:0,stats:{tx:0,rx:0,dup:0,bad:0,txb:0}};
var BR=window.__NEO_BROKERS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://public:public@public.cloud.shiftr.io","wss://test.mosquitto.org:8081/mqtt"];
var AWAY=8000,FUERA=900000,CARD=1200000,BIT=[];RED.nota=function(t){var d=new Date();BIT.push(("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+":"+("0"+d.getSeconds()).slice(-2)+" "+t);if(BIT.length>160)BIT.splice(0,40)};RED.BIT=BIT;RED.AWAY=AWAY;RED.FUERA=FUERA;
var enc=new TextEncoder(),dec=new TextDecoder();
function ahora(){return Date.now()}
function utf(s){var b=enc.encode(s),o=new Uint8Array(b.length+2);o[0]=b.length>>8;o[1]=b.length&255;o.set(b,2);return o}
function junta(a){var n=0,i;for(i=0;i<a.length;i++)n+=a[i].length;var o=new Uint8Array(n);n=0;for(i=0;i<a.length;i++){o.set(a[i],n);n+=a[i].length}return o}
function pack(h,partes){var b=junta(partes),n=b.length,L=[h];do{var d=n%128;n=Math.floor(n/128);L.push(n>0?d|128:d)}while(n>0);return junta([new Uint8Array(L),b])}
/* ---------- cliente MQTT 3.1.1 mínimo (solo QoS 0) ---------- */
function Puente(url,ix,topics,onMsg,onUp){var us=/^wss:\/\/([^:@\/]+):([^@\/]+)@(.+)$/.exec(url);if(us)url="wss://"+us[3];var S={ix:ix,url:url,up:0,rx:0,tries:0,cuelga:0,oido:{},on:1},ws=null,buf=new Uint8Array(0),tOpen=0,tRe=0,tPing=0,lastIn=0,sinPong=0;
 function limpia(){clearTimeout(tOpen);clearInterval(tPing);if(ws){var w=ws;ws=null;w.onopen=w.onmessage=w.onclose=w.onerror=null;try{w.close()}catch(e){}}if(S.up){S.up=0;onUp(S)}}
 function otra(ms){clearTimeout(tRe);if(!S.on)return;tRe=setTimeout(abre,ms==null?Math.min(S.tries>8&&!S.fue?30000:9000,500*Math.pow(1.8,S.tries))+Math.random()*400:ms)}
 function abre(){if(!S.on)return;limpia();buf=new Uint8Array(0);S.tries++;var w;try{w=ws=new WebSocket(url,"mqtt")}catch(e){otra();return}w.binaryType="arraybuffer";
  /* Safari a veces deja el enchufe "conectando" para siempre al volver de otra app: se corta y se intenta de nuevo */
  tOpen=setTimeout(function(){if(ws===w&&!S.up){if(w.readyState===0)S.cuelga++;limpia();otra()}},S.tries<3?4500:8000);
  w.onopen=function(){if(ws!==w)return;var id="neo"+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,6);w.send(pack(0x10,[utf("MQTT"),new Uint8Array([4,us?0xC2:2,0,40]),utf(id)].concat(us?[utf(us[1]),utf(us[2])]:[])))};
  w.onclose=w.onerror=function(){if(ws!==w)return;limpia();otra()};
  w.onmessage=function(ev){if(ws!==w)return;lastIn=ahora();buf=buf.length?junta([buf,new Uint8Array(ev.data)]):new Uint8Array(ev.data);lee()}}
 function lee(){for(;;){if(buf.length<2)return;var m=1,n=0,i=1,b;do{if(i>=buf.length)return;b=buf[i++];n+=(b&127)*m;m*=128}while(b&128&&i<6);var ti=buf[0]>>4;if(n>1500000||(ti!==2&&ti!==3&&ti!==9&&ti!==13)){limpia();otra(300);return}if(buf.length<i+n)return;var h=buf[0],q=buf.subarray(i,i+n);buf=buf.slice(i+n);var ty=h>>4;
  if(ty===2){if(q[1]!==0){limpia();otra(15000);return}var su=[new Uint8Array([0,1])];topics.forEach(function(t){su.push(utf(t),new Uint8Array([0]))});ws.send(pack(0x82,su))}
  else if(ty===9){if(!S.up){S.up=1;S.fue=1;S.tries=0;S.cuelga=0;sinPong=0;clearTimeout(tOpen);clearInterval(tPing);lastIn=ahora();tPing=setInterval(latido,12000);setTimeout(latido,400);onUp(S)}}
  else if(ty===13){sinPong=0;if(S._tp){S.ms=S.ms==null?performance.now()-S._tp:S.ms*.6+(performance.now()-S._tp)*.4;S._tp=0}}
  else if(ty===3){var tl=q[0]<<8|q[1],tp=dec.decode(q.subarray(2,2+tl));S.rx++;onMsg(S,tp,q.slice(2+tl+((h>>1&3)?2:0)),h&1)}}}
 function latido(){if(!ws||!S.up)return;if(ahora()-lastIn>30000||sinPong>=2){limpia();otra(300);return}sinPong++;try{S._tp=performance.now();ws.send(new Uint8Array([0xC0,0]))}catch(e){limpia();otra()}}
 S.pub=function(tp,data,ret){if(!ws||!S.up||ws.readyState!==1)return false;if(ws.bufferedAmount>262144)return false;try{ws.send(pack(0x30|(ret?1:0),[utf(tp),data]));return true}catch(e){return false}};
 S.revisa=function(){if(!S.on)return;if(!S.up){S.tries=0;otra(700);return}var t0=lastIn;try{ws.send(new Uint8Array([0xC0,0]))}catch(e){limpia();otra(700);return}setTimeout(function(){if(S.on&&S.up&&lastIn===t0){limpia();S.tries=0;otra(200)}},2200)};
 S.cierra=function(){S.on=0;clearTimeout(tRe);limpia()};abre();return S}
/* ---------- cifrado con el código de la sala ---------- */
function llave(sala){var sb=window.crypto&&crypto.subtle;if(!sb)return Promise.resolve({t:"x"+sala.replace(/[^a-z0-9]/gi,""),k:null});
 return Promise.all([sb.digest("SHA-256",enc.encode("neonia-tema|"+sala)),sb.digest("SHA-256",enc.encode("neonia-llave|"+sala))]).then(function(r){var t=Array.prototype.map.call(new Uint8Array(r[0]).slice(0,12),function(b){return("0"+b.toString(16)).slice(-2)}).join("");return sb.importKey("raw",r[1],"AES-GCM",false,["encrypt","decrypt"]).then(function(k){return{t:t,k:k}})})}
function cifra(K,o){var b=enc.encode(JSON.stringify(o));if(!K.k)return Promise.resolve(b);var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.encrypt({name:"AES-GCM",iv:iv},K.k,b).then(function(c){return junta([iv,new Uint8Array(c)])})}
function abreMsg(K,b){if(!K.k)return Promise.resolve(JSON.parse(dec.decode(b)));return crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},K.k,b.slice(12)).then(function(c){return JSON.parse(dec.decode(c))})}

/* ---------- sala ---------- */
/* H: {T: Trystero o null, app, onStream(stream,uid), onDrop(uid), onRoom(room|null), stream(): MediaStream|null} */
RED.sala=function(name,H){var NET=N.NET,yo=NET.me;return llave(name).then(function(K){
 var tema="neonia/3/"+K.t+"/m",tarj="neonia/3/"+K.t+"/h",G={},subs=[],chs={},mine=null,mineJ="",seq=ahora()*4,vivo=1,cola=[],tF=0,emQ=0,cache=null,cacheT=0,cardAt=0,tryst=null,act=null,ligas={},Bs=[],t0=ahora();
 RED.G=G;
 function g(uid){return G[uid]||(G[uid]={p:null,pn:0,at:0,dir:0,red:0,vis:{},ord:[],br:{},ms:null})}
 function nuevo(q,n){if(q.vis[n])return false;q.vis[n]=1;q.ord.push(n);if(q.ord.length>500)delete q.vis[q.ord.shift()];return true}
 function recibe(m,via,bi){if(!vivo||!m||typeof m.f!=="string"||m.f===yo||!Array.isArray(m.e))return;var q=g(m.f),now=ahora(),antes=q.at;q.at=now;if(via==="d")q.dir=now;else{q.red=now;q.br[bi]=now}RED.stats.rx++;
  for(var i=0;i<m.e.length;i++){var e=m.e[i];if(!Array.isArray(e)||typeof e[0]!=="number")continue;if(!nuevo(q,e[0])){RED.stats.dup++;continue}var c=e[1],d=e[2];
   if(c==="p"){if(e[0]>q.pn&&d&&typeof d==="object"&&d.id===m.f){q.pn=e[0];q.p=d;q.bye=0;emite()}}
   else if(c==="?"){if(mine){mineJ="";manda(mine)}}
   else if(c==="adios"){RED.nota((q.p&&q.p.n||m.f)+" dijo adiós");q.bye=now;q.at=0;q.p=null;emite()}
   else if(c==="t"){if(d&&d.a===yo&&typeof d.t==="number")q.ms=q.ms==null?now-d.t:Math.round(q.ms*.6+(now-d.t)*.4);else if(d&&d.q)pon("t",{a:m.f,t:d.q})}
   else if(chs[c])chs[c].forEach(function(f){try{f(d,m.f)}catch(x){console.warn(x)}})}
  if(antes===0||now-antes>AWAY)emite()}
 /* gente con señal reciente a la que NO llegamos en directo */
 function faltan(){var now=ahora(),L=[];for(var u in G){var q=G[u];if(q.p&&now-q.at<AWAY&&now-q.dir>1600)L.push(u)}return L}
 function mejor(L){/* el que oye a más amigos; si empatan, el más rápido */var now=ahora(),b=null,bn=-1;Bs.forEach(function(s){if(!s.up)return;var n=0;L.forEach(function(u){if(now-(G[u].br[s.ix]||0)<7000)n++});if(n>bn||n===bn&&b&&(s.ms||999)<(b.ms||999)-15){bn=n;b=s}});return b}
 function cubren(L){var now=ahora(),R=[],falta=L.slice(),V=Bs.filter(function(s){return s.up}).sort(function(a,b){return(a.ms||999)-(b.ms||999)});while(falta.length&&V.length){var b=null,bn=0;V.forEach(function(s){var n=0;falta.forEach(function(u){if(now-(G[u].br[s.ix]||0)<7000)n++});if(n>bn){bn=n;b=s}});if(!b)break;R.push(b);V.splice(V.indexOf(b),1);falta=falta.filter(function(u){return!(now-(G[u].br[b.ix]||0)<7000)})}if(falta.length||!R.length)return null;return R}
 /* todo sale en paquetes: hasta 20 por segundo en directo, 9 por segundo por el puente */
 function pon(c,d){var n=++seq,i;if(c==="p")for(i=0;i<cola.length;i++)if(cola[i][1]==="p"){cola.splice(i,1);break}cola.push([n,c,d]);if(cola.length>400)cola.splice(0,cola.length-400);if(!tF)tF=setTimeout(vacia,jugando()?(RED.puente?105:45):25)}
 function jugando(){return mine&&(mine.st==="play")}
 function vacia(){tF=0;if(!vivo||!cola.length)return;var e=cola;cola=[];var m={f:yo,e:e},j=jugando(),L=faltan(),now=ahora();
  if(act&&Object.keys(ligas).length)try{var pr=act.send(m);if(pr&&pr.catch)pr.catch(function(){})}catch(x){}
  RED.puente=j&&L.length?1:0;NET.relay=RED.puente;
  if(!j||L.length||!Object.keys(G).length){cifra(K,m).then(function(b){if(!vivo)return;RED.stats.tx++;RED.stats.txb+=b.length;if(j){var C2=cubren(L);if(C2){var bien=C2.filter(function(s){return s.pub(tema,b)}).length;if(bien===C2.length)return}}Bs.forEach(function(s){s.pub(tema,b)})}).catch(function(){})}}
 /* presencia por todos los puentes cada 2.5 s: así sabemos quién nos oye y por dónde */
 function pulso(){if(!vivo||!mine)return;var now=ahora();cifra(K,{f:yo,e:[[++seq,"p",mine],[++seq,"t",{q:now}]]}).then(function(b){if(vivo)Bs.forEach(function(s){s.pub(tema,b)})}).catch(function(){});if(act&&Object.keys(ligas).length)try{var p=act.send({f:yo,e:[[++seq,"p",mine],[++seq,"t",{q:now}]]});if(p&&p.catch)p.catch(function(){})}catch(x){}
  if(mine.host&&now-cardAt>25000)tarjeta();if(cambio())emite()}
 var firma="";function cambio(){var now=ahora(),s="";for(var u in G){var q=G[u];s+=u+(q.p?(now-q.at>AWAY?"a":now-q.dir<1600?"d":"r"):"-")}if(s!==firma){firma=s;return true}return false}
 /* tarjeta de la sala: se queda guardada en el puente para que quien llegue vea al anfitrión aunque esté en WhatsApp */
 function tarjeta(){if(!mine||!mine.host)return;cardAt=ahora();var c={};["id","n","h","sk","ti","fm","jt","he","host","dv","bv"].forEach(function(k){if(mine[k]!=null)c[k]=mine[k]});c.st="lobby";cifra(K,{f:yo,t:ahora(),p:c}).then(function(b){if(vivo)Bs.forEach(function(s){s.pub(tarj,b,1)})}).catch(function(){})}
 function borraTarjeta(){Bs.forEach(function(s){s.pub(tarj,new Uint8Array(0),1)})}
 function doble(u,now){var q=G[u],dv=q.p.dv;if(!q.pn&&q.p.host&&now-q.at>AWAY){if(mine&&mine.host)return true;for(var w in G)if(w!==u&&G[w].p&&G[w].p.host&&now-G[w].at<AWAY)return true}if(!dv||now-q.at<=AWAY)return false;if(mine&&mine.dv===dv)return true;for(var v in G)if(v!==u&&G[v].p&&G[v].p.dv===dv&&G[v].at>q.at)return true;return false}
 function lista(){var now=ahora();if(cache&&now-cacheT<30)return cache;var L=[],j=jugando();if(mine)L.push({peer:yo,isMe:true,presence:mine,kind:"human",away:false});
  for(var u in G){var q=G[u];if(!q.p)continue;var ed=now-q.at;if(ed>(j?AWAY:FUERA)||doble(u,now))continue;L.push({peer:u,isMe:false,presence:q.p,kind:"human",away:ed>AWAY});if(NET.AGE)NET.AGE[u]=ed;NET.VIA[u]=now-q.dir<2500?"directo":"puente";NET.MS[u]=q.ms}
  cache=L;cacheT=now;return L}
 function emite(){cache=null;if(emQ)return;emQ=1;setTimeout(function(){emQ=0;if(!vivo)return;cache=null;var L=lista();subs.forEach(function(f){try{f(L)}catch(e){console.warn(e)}})},0)}
 function manda(o){mine=o;cache=null;var j;try{j=JSON.stringify(o)}catch(e){return}if(j===mineJ)return;mineJ=j;pon("p",o)}
 /* puentes */
 Bs=BR.map(function(u,i){return Puente(u,i,[tema,tarj],function(s,tp,b,ret){if(tp===tarj){if(b.length<8)return;abreMsg(K,b).then(function(c){if(!vivo||!c||!c.p||c.f===yo||typeof c.t!=="number"||Math.abs(ahora()-c.t)>CARD)return;var q=g(c.f);if(q.p||q.bye)return;q.p=c.p;q.at=ahora()-AWAY-1;q.pn=0;emite()}).catch(function(){RED.stats.bad++});return}
   abreMsg(K,b).then(function(m){recibe(m,"r",s.ix)}).catch(function(){RED.stats.bad++})},function(s){RED.up=Bs.filter?Bs.filter(function(q){return q.up}).length:s.up;RED.nota("puente "+(s.ix+1)+(s.up?" conectado":" caído"));if(s.up){cifra(K,{f:yo,e:[[++seq,"?",1]].concat(mine?[[++seq,"p",mine]]:[])}).then(function(b){s.pub(tema,b)}).catch(function(){});if(mine&&mine.host)tarjeta()}emite()})});
 /* directo */
 if(H.T&&!window.__NO_DIRECTO)try{tryst=H.T.joinRoom({appId:H.app,password:"neonia2-"+name,maxUsers:4},name);act=tryst.makeAction("m");
  act.onMessage(function(d,ctx){var uid=ctx&&ctx.userId;if(d&&typeof d.f==="string"&&uid){if(ligas[uid]!==d.f){ligas[uid]=d.f}}recibe(d,"d")});
  tryst.onUserJoin&&tryst.onUserJoin(function(u){var uid=u&&u.userId||u;ligas[uid]=ligas[uid]||1;if(mine){mineJ="";manda(mine)}var st=H.stream&&H.stream();if(st&&uid)try{tryst.addStream(st,{target:uid,metadata:{type:"voz"}})}catch(e){}});
  tryst.onUserLeave&&tryst.onUserLeave(function(u){var uid=u&&u.userId||u,f=ligas[uid];delete ligas[uid];if(G[f])G[f].dir=0;H.onDrop&&H.onDrop(uid);emite()});
  tryst.onPeerStream&&tryst.onPeerStream(function(stream,info){H.onStream&&H.onStream(stream,(info&&info.userId)||String(Math.random()))});
  tryst.onError&&tryst.onError(function(err){RED.errDir=err&&err.code||"error"});H.onRoom&&H.onRoom(tryst)}catch(e){tryst=null;act=null}
 function vis(){if(document.visibilityState!=="visible"||!vivo)return;setTimeout(function(){if(!vivo)return;Bs.forEach(function(s){s.revisa()});if(mine){mineJ="";manda(mine)}cardAt=0},650)}
 function linea(){RED.nota("volvió el internet");if(vivo)Bs.forEach(function(s){s.revisa()})}
 document.addEventListener("visibilitychange",vis);window.addEventListener("pageshow",vis);window.addEventListener("online",linea);
 var iv=setInterval(pulso,2500);
 return{red:3,desde:t0,
  presence:manda,onPeers:function(f){subs.push(f);setTimeout(function(){if(vivo)f(lista())},0);return function(){subs=subs.filter(function(x){return x!==f})}},peers:lista,
  chan:function(ns){var L=chs[ns]||(chs[ns]=[]);return{send:function(d){pon(ns,d)},on:function(f){L.push(f)}}},
  estado:function(){var now=ahora();return{puentes:Bs.map(function(s){return{u:s.url.replace("wss://","").split(/[:\/]/)[0],up:s.up,ms:s.ms==null?null:Math.round(s.ms),tries:s.tries,cuelga:s.cuelga}}),directos:Object.keys(ligas).length,gente:Object.keys(G).map(function(u){var q=G[u];return{n:q.p&&q.p.n||u,hace:q.at?Math.round((now-q.at)/1000):null,dir:q.dir?Math.round((now-q.dir)/1000):null,ms:q.ms,bye:q.bye?1:0,st:q.p&&q.p.st||"-"}})}},adioses:function(u){return!!(G[u]&&G[u].bye)},hace:function(u){return G[u]&&G[u].at?ahora()-G[u].at:null},revisa:function(){Bs.forEach(function(s){s.revisa()})},
  listo:function(){return Bs.some(function(s){return s.up})||Object.keys(ligas).length>0},
  leave:function(){if(!vivo)return;var h=mine&&mine.host;var m={f:yo,e:[[++seq,"adios",1]]};try{if(act&&Object.keys(ligas).length)act.send(m)}catch(e){}
   cifra(K,m).then(function(b){Bs.forEach(function(s){s.pub(tema,b)});if(h)borraTarjeta()}).catch(function(){}).then(function(){setTimeout(function(){Bs.forEach(function(s){s.cierra()});try{tryst&&tryst.leave()}catch(e){}},250)});
   vivo=0;subs=[];clearInterval(iv);clearTimeout(tF);document.removeEventListener("visibilitychange",vis);window.removeEventListener("pageshow",vis);window.removeEventListener("online",linea);H.onRoom&&H.onRoom(null);NET.relay=0;RED.up=0}}})};
/* ---------- diagnóstico: …/neonia2/?diag=1 (prueba los puentes de verdad desde este aparato) ---------- */
RED.puentes=BR;
if(/[?&]diag=1/.test(location.search))setTimeout(function(){var d=document.createElement("pre");d.id="diag";d.style.cssText="position:fixed;inset:0;z-index:99999;background:#07050e;color:#9ff6ff;font:12px/1.45 monospace;padding:10px;margin:0;overflow:auto;white-space:pre-wrap";document.body.appendChild(d);var L={};RED.diag=function(k,v){L[k]=v;pinta()};function pinta(){d.textContent="NEONIA · diagnóstico de red\n"+Object.keys(L).map(function(k){return k+": "+L[k]}).join("\n")}
 var t0=performance.now();function ms(){return Math.round(performance.now()-t0)+" ms"}L.navegador=navigator.userAgent.slice(0,90);L.cifrado=window.crypto&&crypto.subtle?"sí":"no";pinta();
 BR.forEach(function(u,i){var k="puente "+(i+1)+" "+u.replace("wss://","").split(":")[0];L[k]="conectando…";var tp="neonia/diag/"+Math.random().toString(36).slice(2),s=Puente(u,i,[tp],function(S,t,b){L[k]="FUNCIONA · conectó en "+c+" · ida y vuelta "+Math.round(performance.now()-t1)+" ms";pinta()},function(S){if(S.up){c=ms();L[k]="conectó en "+c;t1=performance.now();S.pub(tp,enc.encode("hola"))}pinta()}),c="",t1=0;setTimeout(function(){if(!s.up)L[k]+=" · SIN RESPUESTA";pinta();s.cierra()},14000)});
 /* resumen legible para revisores automáticos */setTimeout(function(){Object.keys(L).forEach(function(k){if(k!=="navegador")console.error("DIAG "+k+": "+L[k])})},16500);
 var NET=N.NET,yo=NET.me,sala="diag"+Math.random().toString(36).slice(2,8);NET.VIA=NET.VIA||{};NET.MS=NET.MS||{};NET.me="diagaaaa";RED.sala(sala,{T:null}).then(function(A){A.presence({id:"diagaaaa",n:"A",host:1,st:"lobby"});NET.me="diagbbbb";var t2=performance.now();L["sala entre dos"]="buscando…";RED.sala(sala,{T:null}).then(function(B){NET.me=yo;B.presence({id:"diagbbbb",n:"B",st:"lobby"});B.onPeers(function(l){if(l.some(function(p){return p.peer==="diagaaaa"&&!p.away})&&!B.ok){B.ok=1;L["sala entre dos"]="FUNCIONA · se vieron en "+Math.round(performance.now()-t2)+" ms";pinta()}});
  var n=0,ch=B.chan("x"),ca=A.chan("x");ca.on(function(d){n++;L["mensajes de partida"]=n+" de 60 llegaron";pinta()});ch.on(function(){});setTimeout(function(){var k=0,iv=setInterval(function(){ch.send({k:k});if(++k>=60)clearInterval(iv)},100)},3500)})});
 },600);
})(N);
