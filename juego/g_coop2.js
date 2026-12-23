/* NEONIA · Multijugador 2.0
   Sala: tarjetas con héroe y Fama, "¡Listo!", chat rápido y anfitrión que se pasa solo si el anterior se va.
   Partida: panel de equipo, flechas hacia tus amigos, ping "¡Aquí!", jefe con vida compartida (todo el daño del equipo cuenta),
   XP de equipo (25 % de lo que juntan tus amigos), "En bola" (+10 % daño pegado a un amigo), rachas de equipo,
   avisos cuando alguien cae y resultados de equipo en vivo con reconocimientos.
   Funciona igual con las salas de claude.ai y con la edición para internet (solo usa la "presencia" de cada jugador). */
(function(N){"use strict";
var NET=N.NET,U=N.UI;if(!NET||!U||!U.SCR)return;
var COL=["#ff4fd8","#ffd23c","#3dff7a","#ff8a3d"],SAY=["👋 ¡Hola!","✅ ¡Listo!","⏳ Un momento","🦸 Cambio héroe","🔥 ¡A darle!","🙌 GG"],
 EM=["¡VAMOS!","¡AYUDA!","✌ PAZ","GG","📍 ¡AQUÍ!"],TS=[300,800,1600,2800,4500,7000,10000];
var X={jt:0,rd:0,ch:null,chN:0,ep:0,pg:null,pgN:0,vc:0,seen:{},noHost:0,join:0,R:null,pm:{},cix:0};NET.X2=X;
function clamp(v,a,b){v=+v;if(!(v===v))v=a;return Math.max(a,Math.min(b,v))}
function fama(){try{return N.GACHA&&N.GACHA.rank?N.GACHA.rank(N.S.sel)|0:0}catch(e){return 0}}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function txt(e,s){e.textContent=s;return e}
function play(id){try{SFX.play(id,{gap:.2})}catch(e){}}

/* ---------- logros nuevos ---------- */
if(N.ACH)[["cuarteto","Cuarteto neón","Juega una partida con 4 en la sala.",300],["salvavidas","Salvavidas","Revive a 3 amigos en una sola partida.",250],["enbola","Siempre en bola","Pasa 60 s pegado a tus amigos en una partida.",150],["rachaeq","Barrio unido","Junten 2,800 bajas entre todo el equipo en una partida.",250],["jefeeq","Golpe en equipo","Derroten a un jefe con la vida compartida.",200]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)});
var oUnl=N.unlock;if(oUnl)N.unlock=function(id){var R=N.R;if(id==="equipo"&&R&&R.coop){R.rvc=(R.rvc|0)+1;if(R.rvc>=3)oUnl.call(N,"salvavidas")}return oUnl.apply(N,arguments)};

/* ---------- presencia: datos extra ---------- */
var oPush=NET.push;
NET.push=function(o){o=o||{};if(!X.jt)X.jt=Date.now();var R=N.R,e={jt:X.jt,fm:fama(),he:X.he|0};if(X.vc)e.vc=1;
 if(R&&R.coop&&(o.st==="play"||o.st==="out")){var P=R.P;e.bd=+Math.min(1.5,X.bd||0).toFixed(3);e.xt=Math.round(R.xpTot||0);if(R.spT)e.sp=+R.spT.toFixed(1);if(X.pg)e.pg=X.pg;e.rc=R.rvc|0;e.dm=Math.round(X.dm||0);
  if(R.won)e.wn=1;if(R.boss&&!R.boss.dead)e.bs=1;if(R.paused||R.choosing)e.pz=1;if(P&&P.down)e.dw=Math.max(0,Math.ceil(R.downT||0))}
 else{if(X.rd)e.rd=1;if(X.ch)e.ch=X.ch;if(X.ep&&NET.host)e.ep=1}
 for(var k in e)if(!(k in o))o[k]=e[k];return oPush.call(NET,o)};
var oJoin=NET.join;NET.join=function(code,host,cb){X.rd=0;X.ch=null;X.ep=0;X.jt=Date.now();X.noHost=0;X.he=0;who={};return oJoin.call(NET,code,host,function(ok){if(ok){X.join=Date.now();X.seen={};try{N.S.lastRoom={c:NET.code,t:Date.now()};N.save()}catch(e){}}cb&&cb(ok)})};
var oLeave=NET.leave;NET.leave=function(){X.rd=0;X.ch=null;X.ep=0;X.noHost=0;if(NET.voice&&NET.voice.active)try{NET.voice.off()}catch(e){}return oLeave.apply(NET,arguments)};

/* ---------- el anfitrión se pasa solo ---------- */
function migrate(){if(!NET.rj||NET.started||NET.host||(N.R&&N.R.coop))return;var L=NET.list(),now=Date.now();if(now-X.join<6000){setTimeout(migrate,6200-(now-X.join));return}
 if(L.some(function(p){return p.host&&!p.me})){X.vioH=1;X.noHost=0;return}
 if(NET.web&&!X.vioH&&L.filter(function(p){return!p.aw}).length<2){X.noHost=0;setTimeout(migrate,2500);return}
 if(!X.noHost){X.noHost=now;setTimeout(migrate,3300);return}if(now-X.noHost<3000)return;if(NET.rj.listo&&(!NET.rj.listo()||now-X.join<9000)){setTimeout(migrate,1500);return}
 var c=L.filter(function(p){return!p.aw}).sort(function(a,b){return((+a.pr.jt||9e15)-(+b.pr.jt||9e15))||(a.id<b.id?-1:1)})[0];
 if(c&&c.me){NET.toma();X.noHost=0;X.rd=0;N.toast("Ahora eres el anfitrión",X.vioH?"El anfitrión anterior salió de la sala":"Tú eliges la zona");play("aviso");if(N.scr==="amigos"&&N.debug)N.debug.lobby()}}
var who={};function roster(){if(!NET.rj)return;var L=NET.list(),now={},inGame=N.R&&N.R.coop;L.forEach(function(p){if(p.me)return;var k=p.id||p.n;now[k]=p.n;if(!who[k]&&X.join&&Date.now()-X.join>1500&&!inGame){N.toast(p.n+" entró a la sala","Ya son "+L.length);play("confirmar")}});for(var k in who)if(!now[k]&&!inGame)N.toast(who[k]+(NET.rj.adioses&&!NET.rj.adioses(k)?" perdió la conexión":" salió de la sala"),"");who=now}
function rematchPull(){var R=N.R;if(!NET.rj||!NET.started||NET.host||!R||!R.coop)return;if(!(R.shown||R.over||R.won))return;var h=NET.list().filter(function(p){return p.host&&!p.me})[0];if(!h)return;var pr=h.pr||{};
 if(pr.st==="go"&&typeof pr.seed==="number"&&pr.seed!==NET.goSeen){X.res=null;X.giveUp=0;var OVv=document.getElementById("ov");if(OVv)OVv.innerHTML="";N.R=null;NET.started=false;N.toast("¡Revancha!",h.n+" arrancó otra partida")}}
var oChg=NET.onChange;NET.onChange=function(){try{migrate();roster();rematchPull()}catch(e){}return oChg.apply(NET,arguments)};

/* ---------- la sala solo se vuelve a dibujar cuando cambia algo que se ve (no 10 veces por segundo) ---------- */
function lobSig(){try{return(NET.rj?NET.code:"-")+"|"+(NET.host?1:0)+"|"+NET.list().map(function(p){var q=p.pr||{};return[p.id,p.n,p.h,p.host?1:0,p.aw?1:0,q.rd,q.ch&&q.ch[1],q.ep,q.st,q.fm,q.vc,q.ti,q.sk,p.me?1:0].join(",")}).sort().join(";")}catch(e){return Math.random()+""}}
if(N.debug&&N.debug.lobby){var oLob=N.debug.lobby,lsig="",lT=0;N.debug.lobby=function(){var sg=lobSig(),now=Date.now();if(sg===lsig&&now-lT<4000&&N.scr==="amigos")return;lsig=sg;lT=now;return oLob.apply(this,arguments)}}
/* ---------- sala 2.0 ---------- */
function bubble(p){var ch=p.pr&&p.pr.ch;if(!ch||!ch[0])return null;var key=(p.id||p.n)+"|"+ch[1];var now=Date.now();if(!X.seen[key])X.seen[key]=now;var age=now-X.seen[key];if(age>4500)return null;var b=el("div","bub"),ic=N.EMO&&String(ch[0]).charAt(0)==="~"?N.EMO.icon(String(ch[0]).slice(1),0):null;if(ic){var cv=document.createElement("canvas");cv.width=cv.height=18;cv.getContext("2d").drawImage(ic,0,0);b.appendChild(cv);b.classList.add("ic")}else txt(b,String(ch[0]).slice(0,22));b.style.animationDelay=(-age/1000)+"s";return b}
function cards(w){var L=w.querySelector(".plist");if(!L)return;L.innerHTML="";var list=NET.list(),i=0;
 list.sort(function(a,b){return(b.host-a.host)||((+a.pr.jt||9e15)-(+b.pr.jt||9e15))});
 list.forEach(function(p){var pr=p.pr||{},c=el("div","pc"+(p.me?" me":"")+(p.host?" host":"")+(p.aw?" aw":"")),cv=document.createElement("canvas");cv.width=cv.height=40;cv.className="hc";cv.dataset.id=p.h;cv.dataset.an="idle";c.appendChild(cv);
  var inf=el("div","pi");inf.appendChild(txt(el("b"),(p.me?"Tú":p.n)));var hero=(CH.D[p.h]||{n:p.h}).n,ti=p.ti&&N.SHOP?" «"+N.SHOP.titleName(p.ti)+"»":"";inf.appendChild(txt(el("small"),hero+ti));
  var fm=clamp(pr.fm,0,10)|0;inf.appendChild(el("small","fm",fm?"★ Fama "+fm:"Fama 0"));c.appendChild(inf);
  var st=el("div","pst");if(p.host)st.innerHTML="<i class='hs'>ANFITRIÓN</i>";else if(pr.rd)st.innerHTML="<i class='ok'>¡LISTO!</i>";else st.innerHTML="<i>…</i>";if(pr.vc)st.appendChild(el("i","vc","🎙"));if(!p.me&&NET.AGE&&pr.id){var ag=NET.AGE[pr.id];var ms=NET.MS&&NET.MS[pr.id],me2=p.aw?["bad","volviendo…"]:ag==null||ag>6000?["mid","▂ buscando"]:ms!=null&&ms>380?["mid","▂▄ "+ms+" ms"]:["ok","▂▄▆"+(ms!=null?" "+ms+" ms":"")];st.appendChild(el("i","sig "+me2[0],me2[1]))}c.appendChild(st);
  var bb=bubble(p);if(bb)c.appendChild(bb);c.style.setProperty("--pc",COL[i++%4]);L.appendChild(c)});
 for(var j=list.length;j<4;j++){var e=el("div","pc empty","<span>Lugar libre</span>");L.appendChild(e)}}
function chatRow(w,at){var r=el("div","chatrow");SAY.forEach(function(s,i){var b=U.btn(s,"say",function(){X.ch=[s,++X.chN];NET.push({st:"lobby",go:null});if(N.debug)N.debug.lobby()});r.appendChild(b)});w.insertBefore(r,at);
 if(N.EMO){var er=el("div","emrow");N.EMO.LIST.forEach(function(q){var b=el("button","nav emb");b.title=q[1];var cv=document.createElement("canvas");cv.width=cv.height=18;var ic=N.EMO.icon(q[0],0);if(ic)cv.getContext("2d").drawImage(ic,0,0);b.appendChild(cv);b.onclick=function(){X.ch=["~"+q[0],++X.chN];try{SFX.play(q[2],{gap:.3})}catch(e){}NET.push({st:"lobby",go:null});if(N.debug)N.debug.lobby()};er.appendChild(b)});w.insertBefore(er,at)}}
var oAm=U.SCR.amigos;U.SCR.amigos=function(u){var r=oAm.apply(this,arguments);try{var w=u.querySelector(".lobby");if(w&&!NET.rj)[].forEach.call(w.querySelectorAll("p.sub"),function(p){p.textContent=p.textContent.replace("Juegan la misma zona al mismo tiempo: se ven en el mapa, se reviven entre ustedes y la dificultad sube según cuántos sean.",N.WEB?"Juegan la MISMA partida: mismos bichos, mismo jefe, se ven y se reviven entre ustedes. Pegados pegan más fuerte.":"Juegan la misma zona al mismo tiempo: se ven en el mapa, se reviven, comparten la vida del jefe y se pasan XP. Pegados pegan más fuerte.")});if(w&&!NET.rj){var lr=N.S.lastRoom;if(lr&&lr.c&&Date.now()-(lr.t||0)<8*3600e3){var jr=w.querySelector(".jrow");var rb=U.btn("↩ Volver a la sala "+String(lr.c).replace(/[^A-Z0-9]/g,""),"lastr",function(){var inp=w.querySelector("input.inp");NET.name=inp?inp.value:N.S.nick;NET.join(lr.c,false,function(ok){if(ok&&N.debug)N.debug.lobby();else N.toast("No se pudo entrar","Esa sala ya no existe")})},"Si se te cortó, regresa con tus amigos");if(Date.now()-(lr.t||0)<15*60e3)rb.classList.add("pulse");if(jr&&jr.parentNode){var lb2=jr.previousSibling;jr.parentNode.insertBefore(rb,lb2||jr)}}}if(w&&!NET.rj){var cu=N.S.cuates||{},ks=Object.keys(cu).sort(function(a,b){return cu[b].t-cu[a].t}).slice(0,8);if(ks.length){var cb=el("div","cuates");cb.appendChild(el("h3",null,"Tus cuates"));ks.forEach(function(k){var c=cu[k],r2=el("div","cq");var cv=document.createElement("canvas");cv.width=cv.height=40;cv.className="hc";cv.dataset.id=CH.D[c.h]?c.h:"nova";cv.dataset.an="idle";r2.appendChild(cv);r2.appendChild(txt(el("b"),k));r2.appendChild(txt(el("small"),c.n+" partida"+(c.n>1?"s":"")+" juntos"));cb.appendChild(r2)});var bk=w.querySelector(".nav:last-child");w.insertBefore(cb,bk||null)}}if(!w||!NET.rj)return r;
 if(NET.host&&X.ep){X.ep=0;NET.push({st:"lobby",go:null})}
 w.classList.add("lob2");cards(w);var L=w.querySelector(".plist"),list=NET.list(),guests=list.filter(function(p){return!p.host}),ready=guests.filter(function(p){return p.pr&&p.pr.rd}).length;
 var after=L.nextSibling,dvn=variety();var vt=el("p","sub vari",dvn>1?"🎭 Equipo variado: <b>+"+(4*(dvn-1))+" % de daño</b> para todos ("+dvn+" héroes distintos)":list.length>1?"🎭 Si eligen héroes distintos, todos ganan +4 % de daño por cada uno":"");if(vt.textContent)w.insertBefore(vt,after);
 if(!NET.host){var rb=U.btn(X.rd?"✅ ¡Estoy listo!":"Marcar «¡Listo!»","rdy"+(X.rd?" on":""),function(){X.rd=X.rd?0:1;NET.push({st:"lobby",go:null});if(N.debug)N.debug.lobby()},X.rd?"Toca para quitarlo":"Avísale al anfitrión que ya estás");w.insertBefore(rb,after);
  var host=list.filter(function(p){return p.host})[0],wt=[].filter.call(w.querySelectorAll("p.sub"),function(p){return/Esperando a que el anfitrión/.test(p.textContent)})[0];
  var playing=list.some(function(p){return!p.me&&p.pr&&p.pr.st==="play"});if(wt)wt.textContent=playing?"Tu equipo está jugando ahora mismo. ¡Puedes entrar!":host&&host.pr&&host.pr.ep?"El anfitrión está eligiendo la zona… ¡prepárate!":host?"Esperando a que "+host.n+" elija la zona y empiece…":"Buscando al anfitrión…"}
 else{var sb=[].filter.call(w.querySelectorAll("button"),function(b){return/Elegir stage y empezar/.test(b.textContent)})[0];if(sb){var sm=sb.querySelector("small");if(sm)sm.textContent=NET.count()+" jugador"+(NET.count()>1?"es":"")+(guests.length?" · listos "+ready+"/"+guests.length:" · invita a alguien o juega solo")+" · la dificultad sube con cada uno"}}
 chatRow(w,after);
 if(NET.voice){var vb=U.btn(NET.voice.active?"🎙 Voz encendida":"🎙 Hablar por voz","vbtn"+(NET.voice.active?" on":""),function(){if(NET.voice.active){NET.voice.off();X.vc=0;NET.push({st:"lobby",go:null});N.debug.lobby()}else NET.voice.on(function(ok){X.vc=ok?1:0;NET.push({st:"lobby",go:null});N.debug.lobby()})},NET.voice.active?"Toca para apagar tu micrófono":"Mejor con audífonos · se activa tu micrófono");w.insertBefore(vb,after)}
}catch(e){}return r};
if(U.SCR.prep){var oPrep=U.SCR.prep;U.SCR.prep=function(){if(N.coopPrep&&NET.host&&NET.rj&&!X.ep){X.ep=1;NET.push({st:"lobby",go:null})}return oPrep.apply(this,arguments)}}

function variety(){var hs={};NET.list().forEach(function(p){var q=p.pr||{};if(q.st!=="out")hs[p.h]=1});return Object.keys(hs).length}
/* ---------- en partida ---------- */
function resetRun(R){X.R=R;X.pm={};X.bd=0;X.applied=0;X.dm=0;X.pg=null;X.pings=[];X.xpAcc=0;X.xpT=0;X.tsI=0;X.bolaT=0;X.lastBoss=null;X.bolaCd=0;X.hudT=0;X.anyWon=0;X.wonT=0;X.anyBoss=0;X.rd=0;X.cix=0;R.rvc=0;R.xpTeam=0;
 X.res=null;X.giveUp=0;var dv=variety();if(R.pl>=2&&N.CITY&&N.CITY.buff)setTimeout(function(){if(N.R!==R)return;N.CITY.buff("eqchips",{n:"Bono de equipo",c:"#2cf5ff",t:1e9,m:{chips:1+.1*(R.pl-1)}});if(dv>1)N.CITY.buff("variado",{n:"Equipo variado",c:"#ff4fd8",t:1e9,m:{dmg:1+.04*(dv-1)}})},300);
 try{var cu=N.S.cuates||(N.S.cuates={});NET.list().forEach(function(p){if(p.me||!p.n)return;var k=String(p.n).slice(0,14);var c=cu[k]||(cu[k]={n:0,t:0,h:p.h});c.n++;c.t=Date.now();c.h=p.h});var ks=Object.keys(cu);if(ks.length>24){ks.sort(function(a,b){return cu[a].t-cu[b].t});ks.slice(0,ks.length-24).forEach(function(k){delete cu[k]})}N.save()}catch(e){}
 if(R.pl>=4)N.unlock("cuarteto");if(!X.tip){X.tip=1;var tch=window.matchMedia&&matchMedia("(pointer:coarse)").matches;setTimeout(function(){if(N.R===R)N.toast("Juega en equipo",tch?"Toca 💬 para mandar emotes o marcar ¡Aquí! en el mapa":"Teclas 1–9 y 0: emotes · G: ¡Aquí! en el mapa · T: ver todos")},4500)}var H=document.getElementById("hud");if(H){var o=H.querySelector(".tmhud");if(o)o.remove();var d=H.querySelector(".downov");if(d)d.remove()}}
function addPing(x,y,n,c){(X.pings||(X.pings=[])).push({x:x,y:y,n:n,c:c,t:6});if(X.pings.length>6)X.pings.shift();play("aviso")}
function ping(){var R=N.R;if(!R||!R.coop||R.over)return;var P=R.P;X.pg=[Math.round(P.x),Math.round(P.y),++X.pgN];addPing(P.x,P.y,"Tú","#2cf5ff")}
NET.ping=ping;
var oSpc=N.special;if(oSpc)N.special=function(){var r=oSpc.apply(this,arguments);if(r&&N.R)N.R.spT=N.R.t;return r};

function colOf(k){var m=X.pm[k];return m?m.col:"#2cf5ff"}
function tick(R,dt){var P=R.P,now=performance.now(),list=NET.list(),fr=NET.fr,others=0,teamK=R.kills|0,near=null,nPl=0;X.anyWon=0;X.anyBoss=0;
 if(R.dmgW){var s=0;for(var kw in R.dmgW)s+=R.dmgW[kw];X.dm=s}
 list.forEach(function(p){if(p.me)return;var pr=p.pr||{};if(pr.st!=="play"&&pr.st!=="out")return;var k=p.id||p.n;nPl++;
  var m=X.pm[k];if(!m){m=X.pm[k]={xt:null,sp:null,pgN:null,dn:0,st:pr.st,sig:"",seenT:now,col:COL[X.cix++%4],n:p.n,h:p.h}}m.n=p.n;m.h=p.h;m.pr=pr;
  var sig=[pr.x,pr.y,pr.t,pr.hp,pr.k,pr.pz,pr.dw].join(",");if(sig!==m.sig){m.sig=sig;m.seenT=now}
  others+=clamp(pr.bd,0,1.5);if(pr.wn)X.anyWon=1;if(pr.bs)X.anyBoss=1;teamK+=clamp(pr.k,0,1e6)|0;
  var xt=clamp(pr.xt,0,1e9);if(m.xt==null||xt<m.xt)m.xt=xt;else if(xt>m.xt){var d=Math.min(1500,xt-m.xt);m.xt=xt;if(!R.over&&!P.down&&!R.won&&!R.shared){var g=d*.25;P.xp+=g;R.xpTeam+=g;X.xpAcc+=g}}
  var o=fr[k];var kk=clamp(pr.k,0,1e6)|0;if(m.k0==null||kk<m.k0)m.k0=kk;else if(kk>m.k0){var dk=Math.min(3,kk-m.k0);m.k0=kk;if(o&&!o.out&&!R.shared&&N.G&&N.G.spark&&Math.abs(o.x-P.x)<N.LW&&Math.abs(o.y-P.y)<N.LH)for(var si=0;si<dk;si++)N.G.spark(o.x+(Math.random()*44-22),o.y-12+(Math.random()*30-15),m.col,3)}
  if(pr.sp!=null&&m.sp!==pr.sp){if(m.sp!=null&&o)R.FX.push({ring:1,x:o.x,y:o.y-10,r:34,t:.6,T:.6,c:m.col,grow:1});m.sp=pr.sp}
  if(pr.pg&&pr.pg[2]!==m.pgN){m.pgN=pr.pg[2];addPing(clamp(pr.pg[0],0,99999),clamp(pr.pg[1],0,99999),p.n,m.col)}
  var dn=!!pr.dn;if(dn&&!m.dn&&!R.over){var fx=NET.fr[p.id||p.n],rb=fx&&N.RESCATE?N.RESCATE.rumbo(fx.x-R.P.x,fx.y-R.P.y):"",mt=fx?Math.round(Math.hypot(fx.x-R.P.x,fx.y-R.P.y)/16):0;(N.bannerYa||N.banner)("¡"+p.n+" cayó!",mt>4&&rb?"Está "+rb+", a "+mt+" metros. Sigue los galones rojos y entra a su círculo":"Entra a su círculo para revivirlo");play("aviso")}else if(!dn&&m.dn&&pr.st!=="out"&&!R.over)N.toast(p.n+" volvió","¡De vuelta a la pelea!");m.dn=dn;
  if(pr.st==="out"&&m.st!=="out"&&!R.over)N.toast(p.n+" quedó fuera","Ustedes sigan, ¡ganen por él!");m.st=pr.st;
  if(o&&!o.dn&&pr.st==="play"&&Math.hypot(o.x-P.x,o.y-P.y)<110)near=o});
 /* jefe con vida compartida */
 var b=R.boss;
 if(b&&b.max)X.lastBoss=b;var lb=X.lastBoss;if(lb&&lb.max)X.bd=Math.max(X.bd,(R.bossHit||0)/lb.max);
 if(b&&!b.dead&&b.max&&!R.shared){
  if(!R.paused&&!R.choosing&&!R.over){var dd=others-X.applied;if(dd>.0005&&!(b.trans>0)){X.applied=others;var v=dd*b.max;b.hp-=v;b.fl=.08;if(R.TX.length<40&&v>=1)R.TX.push({x:b.x+(Math.random()*16-8),y:b.y-b.h*.75,v:Math.round(v),t:.6,c:"#9ff6ff"});if(b.hp<=0){R.coopKill=1;N.G.kill(b)}}
   if(X.anyWon&&!b.dead){X.wonT+=dt;if(X.wonT>.8){N.banner("¡Tu equipo lo derrotó!","Todo el daño contó");b.hp=0;R.coopKill=1;N.G.kill(b)}}}}
 else if(!b&&!R.shared&&X.anyBoss&&!R.bossCalled&&!R.won&&!R.over&&R.t>=(R.S.bossAt||600)-60&&N.BOSS&&N.BOSS.spawn){R.bossCalled=1;N.banner("¡Tu equipo encontró al jefe!","Llegó a tu lado también");N.BOSS.spawn(R.S.boss,false)}
 if(R.won&&R.coopKill!==2&&nPl){R.coopKill=2;N.unlock("jefeeq")}
 /* XP de equipo: aviso flotante */
 X.xpT+=dt;if(X.xpT>2.4&&X.xpAcc>=1){X.xpT=0;if(R.TX.length<40)R.TX.push({x:P.x,y:P.y-40,v:"+"+Math.round(X.xpAcc)+" XP EQUIPO",t:1.1,c:"#2cf5ff"});X.xpAcc=0}
 /* en bola */
 X.bolaCd-=dt;if(near&&!R.over&&!P.down){X.bolaT+=dt;if(X.bolaT>=60)N.unlock("enbola");if(X.bolaCd<=0&&N.CITY&&N.CITY.buff){X.bolaCd=.3;N.CITY.buff("bola",{n:"En bola",c:"#2cf5ff",t:.7,m:{dmg:1.1}})}}
 X.near=near;
 /* racha de equipo */
 if(nPl&&X.tsI<TS.length&&teamK>=TS[X.tsI]&&!R.over){var th=TS[X.tsI];X.tsI++;N.banner("¡Racha de equipo!",th.toLocaleString("es-MX")+" bajas entre todos · +15 % daño por 20 s");play("nivel");if(N.CITY&&N.CITY.buff)N.CITY.buff("rachaeq",{n:"Racha de equipo",c:"#ffd23c",t:20,m:{dmg:1.15}});if(th>=2800)N.unlock("rachaeq")}
 X.teamK=teamK;
 if(X.pings)X.pings=X.pings.filter(function(q){q.t-=dt;return q.t>0});
 X.hudT-=dt;if(X.hudT<=0){X.hudT=.25;hud(R)}
 fixEmo()}
var oTick=NET.tick;NET.tick=function(dt){try{oTick.apply(NET,arguments)}catch(e){if(!X.err0){X.err0=1;console.warn("net",e)}}var R=N.R;if(!R||!R.coop||!NET.rj)return;if(X.R!==R)resetRun(R);try{tick(R,dt);if(X.res){X.rT=(X.rT||0)-dt;if(X.rT<=0){X.rT=.3;rescueTick(R)}}}catch(e){if(!X.err){X.err=1;console.warn("coop2",e)}}};

/* panel de equipo (DOM) */
/* retrato: busca dónde está la cabeza en el cuadro del héroe (sirve para sprites de cualquier tamaño) y recorta 24×24 sin escalar */
var BOX={};function bbox(f,key){if(BOX[key])return BOX[key];var w=f.width,h=f.height,d=null;try{d=f.getContext?f.getContext("2d").getImageData(0,0,w,h).data:null}catch(e){}
 if(!d){var tc=document.createElement("canvas");tc.width=w;tc.height=h;var tg=tc.getContext("2d");tg.drawImage(f,0,0);d=tg.getImageData(0,0,w,h).data}
 var x0=w,y0=h,x1=-1,y1=-1;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return BOX[key]=[0,0,w,h];
 /* centro de la cabeza: promedio de las columnas con tinta en el tercio de arriba */
 var hy=y0+Math.max(6,Math.round((y1-y0)*.38)),sx=0,n=0;for(var y2=y0;y2<hy;y2++)for(var x2=x0;x2<=x1;x2++)if(d[(y2*w+x2)*4+3]>24){sx+=x2;n++}
 return BOX[key]=[x0,y0,x1,y1,n?Math.round(sx/n):Math.round((x0+x1)/2)]}
function head(c,h,sk){var g=c.getContext("2d"),S=c.width;g.imageSmoothingEnabled=false;g.clearRect(0,0,S,S);try{var f=N.heroF(h,"idle",0,sk|0),b=bbox(f,h+"|"+(sk|0)+"|"+f.width),cx=b[4],sx=Math.round(cx-S/2),sy=Math.max(0,b[1]-1);g.drawImage(f,sx,sy,S,S,0,0,S,S)}catch(e){}}
X.headTest=head;
function hud(R){var H=document.getElementById("hud");if(!H)return;var box=H.querySelector(".tmhud");if(!box){box=el("div","tmhud");H.appendChild(box)}
 var keys=Object.keys(X.pm),now=performance.now();box.hidden=!keys.length;
 keys.forEach(function(k){var m=X.pm[k],pr=m.pr||{},row=box.querySelector('[data-k="'+CSS.escape(k)+'"]');
  if(!row){row=el("div","tr");row.dataset.k=k;var c=document.createElement("canvas");c.width=c.height=24;row.appendChild(c);var i=el("div","ti");i.appendChild(el("b"));i.appendChild(el("div","hb","<u></u>"));row.appendChild(i);row.appendChild(el("em"));box.appendChild(row);row.style.setProperty("--pc",m.col)}
  if(row._h!==m.h+"|"+pr.sk){row._h=m.h+"|"+pr.sk;head(row.querySelector("canvas"),m.h,pr.sk)}
  row.querySelector("b").textContent=m.n+" · Nv "+(clamp(pr.lv,1,99)|0)+(pr.vc?" 🎙":"");var hp=clamp(pr.hp,0,1e5)/Math.max(1,clamp(pr.mx,1,1e5));row.querySelector("u").style.width=Math.round(hp*100)+"%";
  var s="",cls="";if(pr.st==="out"){s="FUERA";cls="out"}else if(pr.dn){s="CAÍDO "+(pr.dw|0)+"s";cls="dn"}else if(pr.pz){s="ELIGIENDO";cls="pz"}else if(now-m.seenT>4500){s="SIN SEÑAL";cls="lag"}else if(X.near&&NET.fr[k]===X.near){s="EN BOLA";cls="near"}
  var em=row.querySelector("em");if(em.textContent!==s)em.textContent=s;row.className="tr "+cls});
 [].forEach.call(box.querySelectorAll(".tr"),function(r){if(!X.pm[r.dataset.k])r.remove()});
 /* tú, caído */
 var P=R.P,dv=H.querySelector(".downov");if(P.down&&!R.over){if(!dv){dv=el("div","downov");H.appendChild(dv)}var helper=null;for(var k2 in NET.fr){var q=NET.fr[k2];if(q.rv===NET.me&&q.rvp>0)helper=q}
  dv.innerHTML="<b>¡ESTÁS CAÍDO!</b><span>"+(helper?"Te está reviviendo "+helper.n.replace(/[<>&]/g,"")+"… "+Math.round((NET.rvMe||0)*100)+"%":"Un amigo puede revivirte · "+Math.max(0,Math.ceil(R.downT||0))+" s")+"</span>"}else if(dv)dv.remove()}

/* botón de emotes en celular: abre una fila con todos, incluido el ping */
function fixEmo(){var H=document.getElementById("hud");if(!H)return;var b=H.querySelector(".emo");if(!b||b._v2)return;var nb=b.cloneNode(true);nb._v2=1;b.parentNode.replaceChild(nb,b);
 var row=el("div","emorow");row.hidden=true;var E=N.EMO;
 if(E){E.LIST.forEach(function(q,i){var x=el("button","ei");x.setAttribute("tabindex","-1");x.title=q[1]+(i<10?" · tecla "+(i===9?0:i+1):"");var cv=document.createElement("canvas");cv.width=cv.height=18;var ic=E.icon(q[0],0);if(ic)cv.getContext("2d").drawImage(ic,0,0);x.appendChild(cv);x.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();E.send(q[0]);row.hidden=true});row.appendChild(x)})}
 var pg=el("button","ping");pg.setAttribute("tabindex","-1");txt(pg,"📍 ¡Aquí!");pg.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();ping();row.hidden=true});row.appendChild(pg);
 if(NET.voice&&NET.voice.active){var mv=el("button","mic");mv.setAttribute("tabindex","-1");var lab=function(){txt(mv,NET.voice.muted?"🔇 Prender mic":"🎙 Silenciar")};lab();mv.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();NET.voice.mute(!NET.voice.muted);lab()});row.appendChild(mv)}H.appendChild(row);
 nb.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();row.hidden=!row.hidden})}

/* dibujo en el mundo: líneas "en bola", pings y flechas hacia amigos fuera de pantalla */
var ARW={};
function arrowSpr(dir,c){var key=dir+c;if(ARW[key])return ARW[key];var cv=document.createElement("canvas");cv.width=cv.height=11;var g=cv.getContext("2d"),base=[],px=[];
 /* dir 0=derecha y luego cada 45° en sentido horario; se gira de 90 en 90 sin suavizado */
 if(dir%2===0){for(var y=-3;y<=3;y++){var w=7-2*Math.abs(y);for(var x=0;x<w;x++)base.push([1+x,4+y])}}else{for(var y2=2;y2<=7;y2++)for(var x2=9-y2;x2<=7;x2++)base.push([x2,y2])}
 function rot(p,q){var x=p[0],y=p[1];for(var i=0;i<q;i++){var t=x;x=8-y;y=t}return[x,y]}
 var q=Math.floor(dir/2);base.forEach(function(p){px.push(rot(p,q))});
 g.fillStyle="#1b1230";px.forEach(function(p){g.fillRect(p[0],p[1]+1,3,1);g.fillRect(p[0]+1,p[1],1,3)});g.fillStyle=c;px.forEach(function(p){g.fillRect(p[0]+1,p[1]+1,1,1)});
 return ARW[key]=cv}
function edge(g,t,cam,LW,LH,x,y,c,lab,blink){var cx0=cam.x+LW/2,cy0=cam.y+LH/2,dx=x-cx0,dy=y-cy0;if(Math.abs(dx)<LW/2-6&&Math.abs(dy)<LH/2-6)return false;
 var s=Math.min((LW/2-(dx>0?22:14))/Math.max(1,Math.abs(dx)),(LH/2-(dy>0?30:22))/Math.max(1,Math.abs(dy))),ax=Math.round(cx0+dx*s),ay=Math.round(cy0+dy*s),a=Math.atan2(dy,dx),dir=((Math.round(a/(Math.PI/4))%8)+8)%8;
 if(blink&&Math.floor(t*4)%2)c="#ff3d4d";g.drawImage(arrowSpr(dir,c),ax-5,ay-5);var m=Math.round(Math.hypot(dx,dy)/16)+"M",tx=Math.round(ax-Math.cos(a)*12),ty=Math.round(ay-Math.sin(a)*10);
 if(lab){ST.txt(g,lab,tx-lab.length*2+1,ty-6,"#1b1230");ST.txt(g,lab,tx-lab.length*2,ty-7,c)}ST.txt(g,m,tx-m.length*2+1,ty+1,"#1b1230");ST.txt(g,m,tx-m.length*2,ty,"#e8e4ff");return true}
function draw(g,t,R){var cam=R.cam,LW=N.LW,LH=N.LH,P=R.P;
 if(X.near&&!P.down){var o=X.near,dx=o.x-P.x,dy=o.y-P.y,L=Math.hypot(dx,dy),n=Math.floor(L/5);g.fillStyle="rgba(44,245,255,.45)";for(var i=1;i<n;i++){if((i+Math.floor(t*10))%3)continue;g.fillRect(Math.round(P.x+dx*i/n),Math.round(P.y-8+dy*i/n),1,1)}}
 (X.pings||[]).forEach(function(q){if(edge(g,t,cam,LW,LH,q.x,q.y,q.c,"AQUI",false))return;var x=Math.round(q.x),y=Math.round(q.y),bob=Math.round(Math.sin(t*6)*2),k=Math.floor(t*6)%2;
  g.fillStyle="#1b1230";g.fillRect(x-4,y-30+bob,9,9);g.fillStyle=q.c;for(var r=0;r<4;r++)g.fillRect(x-r,y-29+r+bob,r*2+1,1);for(var r2=0;r2<3;r2++)g.fillRect(x-2+r2,y-25+r2+bob,5-r2*2,1);
  g.fillStyle=q.c;g.globalAlpha=k?.5:.25;for(var a=0;a<16;a++){var an=a/16*Math.PI*2;g.fillRect(Math.round(x+Math.cos(an)*10),Math.round(y+Math.sin(an)*5),1,1)}g.globalAlpha=1;
  var nm=String(q.n||"").toUpperCase().slice(0,10);ST.txt(g,nm,x-nm.length*2+1,y-38+bob,"#1b1230");ST.txt(g,nm,x-nm.length*2,y-39+bob,q.c)});
 for(var k in NET.fr){var f=NET.fr[k],m=X.pm[k];if(!f||f.out||!m||f.dn&&N.RESCATE)continue;edge(g,t,cam,LW,LH,f.x,f.y-14,m.col,String(m.n||"").toUpperCase().slice(0,6),!!f.dn)}}
if(N.MAP){var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;var R=N.R;if(top&&R&&R.coop&&NET.rj)try{draw(g,t,R)}catch(e){}return r}}
/* el nombre de cada amigo con su color */
var oOne=NET.drawOne;NET.drawOne=function(g,o,t){try{oOne.apply(NET,arguments)}catch(e){}try{var k=null;for(var q in NET.fr)if(NET.fr[q]===o){k=q;break}var m=k&&X.pm[k];if(!m)return;var x=Math.round(o.x),y=Math.round(o.y),nm=String(o.n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();ST.txt(g,nm,x-nm.length*2-1,y-47,m.col)}catch(e){}};

/* ---------- resultados de equipo en vivo ---------- */
NET.team=function(){return NET.list().filter(function(p){return p.pr&&(p.pr.st==="play"||p.pr.st==="out")}).map(function(p){var pr=p.pr,k=p.id||p.n;return{n:p.me?"Tú":p.n,me:p.me,lv:clamp(pr.lv,1,99)|0,k:clamp(pr.k,0,1e6)|0,t:clamp(pr.t,0,1e5)|0,out:pr.st==="out",bd:clamp(pr.bd,0,1.5),rc:clamp(pr.rc,0,99)|0,dm:clamp(pr.dm,0,1e9),xt:clamp(pr.xt,0,1e9),wn:!!pr.wn,col:p.me?"#2cf5ff":(X.pm[k]?X.pm[k].col:"#e8e4ff")}}).sort(function(a,b){return b.k-a.k})};
function teamBox(d,R){var tm=d.querySelector(".team");if(!tm){tm=el("div","team");d.appendChild(tm)}var T=NET.team();if(!T.length)return;
 var best=function(f){var m=null;T.forEach(function(q){if(f(q)>0&&(!m||f(q)>f(m)))m=q});return m},mk=best(function(q){return q.k}),mb=best(function(q){return q.bd}),mr=best(function(q){return q.rc}),md=best(function(q){return q.dm});
 var tot=T.reduce(function(s,q){return s+q.bd},0)||1,live=T.some(function(q){return!q.out&&!q.me&&!q.wn});
 var html="<h3>Equipo · "+(X.teamK||T.reduce(function(s,q){return s+q.k},0)).toLocaleString("es-MX")+" bajas juntos</h3>";
 T.forEach(function(q){var tags=[];if(q===mk)tags.push("Más bajas");if(q===mb)tags.push("Rompejefes");if(q===mr)tags.push("Salvavidas");if(q===md&&q!==mk)tags.push("Más daño");
  html+="<div class='tq"+(q.me?" me":"")+"' style='--pc:"+q.col+"'><b>"+String(q.n).replace(/[<>&]/g,"")+"</b><span>Nv "+q.lv+" · "+q.k.toLocaleString("es-MX")+" bajas"+(q.bd>0?" · jefe "+Math.round(q.bd/tot*100)+"%":"")+(q.rc?" · revivió "+q.rc:"")+(q.out?" · fuera":q.wn?" · ¡ganó!":"")+"</span>"+(tags.length?"<em>"+tags.join(" · ")+"</em>":"")+"</div>"});
 if(R.xpTeam>=1)html+="<p class='txp'>Tus amigos te pasaron <b>"+Math.round(R.xpTeam).toLocaleString("es-MX")+" XP</b> de equipo</p>";
 if(live)html+="<p class='twait'>Tu equipo sigue peleando… esto se actualiza solo.</p>";
 tm.className="team t2";tm.innerHTML=html}
/* ---------- rescate: si quedas fuera, tu equipo te puede traer de vuelta juntando bajas ---------- */
function friendsK(){var s=0;NET.list().forEach(function(p){if(p.me)return;var pr=p.pr||{};if(pr.st==="play"||pr.st==="out")s+=clamp(pr.k,0,1e6)|0});return s}
function aliveFriends(){return NET.list().some(function(p){var pr=p.pr||{};return!p.me&&pr.st==="play"&&!pr.dn&&!pr.wn})}
function outOv(R){var OVv=document.getElementById("ov");if(!OVv)return;var o=OVv.querySelector(".outov");if(!o){o=el("div","outov");OVv.appendChild(o)}var q=X.res,got=Math.max(0,friendsK()-q.base),pc=Math.min(100,Math.round(got/q.need*100));
 o.innerHTML="<b>Quedaste fuera</b><span>Tu equipo te puede rescatar: entre ellos junten <i>"+q.need+" bajas</i></span><div class='obar'><u style='width:"+pc+"%'></u></div><small>"+Math.min(got,q.need)+" / "+q.need+"</small>";
 var bt=U.btn("Ver resultados","",function(){X.res=null;X.giveUp=1;o.remove();N.results(false)});o.appendChild(bt)}
function rescueTick(R){var q=X.res;if(!q)return;if(N.R!==R){X.res=null;return}
 if(!aliveFriends()){X.res=null;var o=document.querySelector("#ov .outov");if(o)o.remove();X.giveUp=1;N.results(false);return}
 if(friendsK()-q.base>=q.need){X.res=null;var o2=document.querySelector("#ov .outov");if(o2)o2.remove();var P=R.P;R.over=false;P.down=false;R.downT=0;P.hp=Math.round(P.max*.6);P.inv=3;R.rescN=(R.rescN|0)+1;
  N.banner("¡Tu equipo te rescató!","De vuelta a la pelea");try{SFX.play("curar");SFX.music(R.boss?"jefe":(R.S.song||R.S.id))}catch(e){}if(N.G&&N.G.burst)N.G.burst(P.x,P.y-16,"#3dff7a",30);NET.push({st:"play"})}else outOv(R)}
function rematchBtn(d,R){if(!NET.rj||!NET.host)return;var row=d.querySelector(".rrow");if(!row)return;var b=row.querySelector(".remb"),busy=NET.list().some(function(p){var q=p.pr||{};return!p.me&&q.st==="play"&&!q.wn});
 if(!b){b=U.btn("🔁 Revancha","remb prim",function(){if(b.classList.contains("locked"))return;var o={stage:R.si,risk:R.rk&&R.rk.adapt?4:R.risk,pacts:(R.pacts||[]).slice()};var OVv=document.getElementById("ov");if(OVv)OVv.innerHTML="";N.R=null;NET.started=false;NET.hostStart(o)},"Misma zona con todo el equipo");row.insertBefore(b,row.firstChild)}
 b.classList.toggle("locked",busy);var sm=b.querySelector("small");if(sm)sm.textContent=busy?"Espera a que tu equipo termine":"Misma zona con todo el equipo"}
var oRes=N.results;N.results=function(win){var R=N.R;
 if(R&&R.coop&&!win&&!R.shown&&!X.giveUp&&!R.won&&(R.rescN|0)<2&&NET.rj&&aliveFriends()){if(!X.res)X.res={base:friendsK(),need:R.rescN?120:60};outOv(R);return}
 X.giveUp=0;var wasShown=R&&R.shown,r=oRes.apply(this,arguments);try{if(R&&R.coop&&!wasShown){var OVv=document.getElementById("ov"),d=OVv&&OVv.querySelector(".res");if(d){teamBox(d,R);rematchBtn(d,R);var iv=setInterval(function(){if(N.R!==R||!d.isConnected){clearInterval(iv);return}teamBox(d,R);rematchBtn(d,R)},1000)}}}catch(e){}return r};

/* ---------- estilos ---------- */
var css=document.createElement("style");css.textContent=
".lob2 .plist{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,232px),1fr));gap:8px;margin:8px 0;width:100%;box-sizing:border-box}.lob2 .pc{min-width:0;box-sizing:border-box;overflow:visible}.lob2 .pc.aw{opacity:.6}.lob2 .pc.aw canvas{filter:grayscale(1)}.lob2 .pc{position:relative;display:flex;align-items:center;gap:8px;background:#1a1438;border:2px solid #2a2150;border-left:4px solid var(--pc,#2cf5ff);border-radius:8px;padding:6px 8px;min-height:56px;text-align:left}"+
".lob2 .pc.me{background:#221a48}.lob2 .pc canvas{width:40px;height:40px;image-rendering:pixelated;flex:none}.lob2 .pi{display:flex;flex-direction:column;min-width:0;flex:1}.lob2 .pi b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lob2 .pi small{font-size:11px;color:#b9b0e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lob2 .pi .fm{color:#ffd23c}"+
".lob2 .pst .sig{font-size:9px;white-space:nowrap}.lob2 .pst .sig.ok{color:#3dff7a}.lob2 .pst .sig.mid{color:#ffb02e}.lob2 .pst .sig.bad{color:#ff3d4d}"+".nav.pulse{animation:invp 1.1s steps(2) infinite}@keyframes invp{50%{box-shadow:0 0 0 3px #ffd23c}}"+".lob2 .pst{display:flex;flex-direction:column;align-items:flex-end;gap:2px;font-size:10px}.lob2 .pst i{font-style:normal;color:#8d84b8}.lob2 .pst .ok{color:#3dff7a}.lob2 .pst .hs{color:#ffd23c}.lob2 .pc.empty{justify-content:center;color:#5d5488;border-style:dashed;border-left-width:2px;font-size:12px}"+
".lob2 .bub{position:absolute;left:46px;top:-12px;background:#f4f0ff;color:#1b1230;padding:2px 7px;border-radius:6px;font-size:12px;white-space:nowrap;z-index:2;animation:bubf 4.5s steps(18) forwards}.lob2 .bub:after{content:'';position:absolute;left:8px;bottom:-4px;border:4px solid transparent;border-top-color:#f4f0ff;border-bottom:0}"+
"@keyframes bubf{0%{opacity:0;transform:translateY(4px)}6%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}"+
".lob2 .vari{font-size:12px;margin:2px 0 8px;color:#ffb0e8}.lob2 .vari b{color:#ff4fd8}"+".lob2 .chatrow{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 10px;justify-content:center}.lob2 .chatrow .nav.say{width:auto;display:inline-block;margin:0!important;padding:6px 10px!important;font-size:13px;flex:0 0 auto;box-shadow:0 2px 0 #0e0a24}"+".lob2 .pc.empty{min-height:34px;padding:4px}"+
".lob2 .emrow{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin:0 0 10px}.lob2 .emrow .nav.emb{margin:0!important;padding:3px!important;display:flex;justify-content:center;box-shadow:0 2px 0 #0e0a24}.lob2 .emrow canvas{width:36px;height:36px;image-rendering:pixelated}.lob2 .bub.ic{padding:2px 3px;top:-26px}.lob2 .bub.ic canvas{width:36px;height:36px;image-rendering:pixelated;display:block}"+".lob2 .nav.rdy.on,.lob2 .nav.vbtn.on{border-color:#3dff7a!important;box-shadow:0 0 0 2px #3dff7a55}"+

"#hud .tmhud{position:absolute;top:104px;right:max(10px,env(safe-area-inset-right));display:flex;flex-direction:column;gap:4px;width:158px}#hud .tmhud .tr{display:flex;align-items:center;gap:6px;background:#120c2acc;border:1px solid #2a2150;border-left:3px solid var(--pc);border-radius:6px;padding:3px 6px 3px 4px}"+
"#hud .tmhud canvas{width:48px;height:48px;image-rendering:pixelated;flex:none;margin:-10px -6px -12px -6px;background:radial-gradient(circle at 50% 60%,#2a2058 0 55%,transparent 56%)}#hud .tmhud .ti{flex:1;min-width:0}#hud .tmhud b{display:block;font-size:11px;color:var(--pc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 0 #000}"+
"#hud .tmhud .hb{height:5px;background:#1b1230;border:1px solid #000;margin-top:2px}#hud .tmhud .hb u{display:block;height:100%;background:#3dff7a;text-decoration:none}#hud .tmhud em{font-style:normal;font-size:9px;color:#b9b0e6;white-space:nowrap}"+
"#hud .tmhud .tr.dn{border-color:#ff3d4d;animation:pulse .6s infinite}#hud .tmhud .tr.dn em{color:#ff3d4d}#hud .tmhud .tr.out{opacity:.5}#hud .tmhud .tr.lag em{color:#ffb02e}#hud .tmhud .tr.near em{color:#2cf5ff}#hud .tmhud .tr.dn .hb u{background:#ff3d4d}"+
"#hud .downov{position:absolute;left:50%;top:70%;transform:translate(-50%,-50%);text-align:center;background:#1b1230dd;border:2px solid #ff3d4d;border-radius:10px;padding:8px 16px;pointer-events:none}#hud .downov b{display:block;font-size:20px;color:#ff3d4d}#hud .downov span{font-size:13px;color:#fff}"+
"#hud .emorow{pointer-events:auto;position:absolute;bottom:max(156px,calc(env(safe-area-inset-bottom) + 156px));right:max(12px,env(safe-area-inset-right));display:grid;grid-template-columns:repeat(4,44px);gap:5px;background:#120c2ae6;border:2px solid var(--ln);border-radius:12px;padding:7px}#hud .emorow[hidden]{display:none}"+"#hud .emorow button{font:12px var(--px);background:#2a2058;color:#fff;border:2px solid #3a2f70;border-radius:8px;touch-action:none;padding:0;height:44px;cursor:pointer}#hud .emorow button.ei canvas{width:36px;height:36px;image-rendering:pixelated;display:block;margin:auto}#hud .emorow button:hover{border-color:#2cf5ff}#hud .emorow .ping,#hud .emorow .mic{grid-column:span 2;padding:0 6px}"+
".team.t2 .tq{display:block;border-left:3px solid var(--pc)}.team.t2 .tq b{color:var(--pc)}.team.t2 .tq span{float:right;font-size:12px;color:#cfc6ff}.team.t2 .tq em{display:block;clear:both;font-style:normal;font-size:11px;color:#ffd23c}.team.t2 .txp{font-size:12px;color:#9ff6ff;margin:4px 0}.team.t2 .twait{font-size:12px;color:#b9b0e6;animation:pulse 1.2s infinite;margin:4px 0}"+
".res .rrow{flex-wrap:wrap}.res .rrow .nav{white-space:normal;line-height:1.1}"+"#ov .outov{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(340px,88vw);background:#140f2cf2;border:2px solid #ff3d4d;border-radius:12px;padding:14px;text-align:center;z-index:40}#ov .outov b{display:block;font-size:22px;color:#ff3d4d;margin-bottom:4px}#ov .outov span{display:block;font-size:14px;color:#e8e4ff}#ov .outov i{font-style:normal;color:#ffd23c}#ov .outov .obar{height:10px;background:#1b1230;border:2px solid #000;margin:10px 0 4px}#ov .outov .obar u{display:block;height:100%;background:linear-gradient(90deg,#3dff7a,#2cf5ff);text-decoration:none;transition:width .3s}#ov .outov small{display:block;font-size:12px;color:#b9b0e6;margin-bottom:6px}"+".cuates{margin:14px 0 6px}.cuates h3{font-size:16px;margin:0 0 6px;color:#ffd23c}.cuates .cq{display:grid;grid-template-columns:40px 1fr;grid-template-rows:auto auto;column-gap:8px;align-items:center;background:#1a1438;border-radius:8px;padding:2px 8px;margin:4px 0}.cuates .cq canvas{grid-row:span 2;width:40px;height:40px;image-rendering:pixelated}.cuates .cq b{font-size:14px}.cuates .cq small{font-size:11px;color:#b9b0e6}"+"@media(max-width:600px){.res .rrow .nav{min-width:140px;font-size:17px}#hud .tmhud{top:118px;width:132px}#hud .tmhud b{font-size:10px}}";
document.head.appendChild(css);
})(N);
