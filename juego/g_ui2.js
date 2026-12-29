/* NEONIA · pantallas nuevas: Códice y estadísticas, Reto diario, Modo infinito y Aspectos */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR,X=N.X;

/* ---------- sprites para el Códice ---------- */
N.UI.cxSpr=function(){return spr.apply(this,arguments)};
function spr(kind,id,known,size){size=size||48;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;var src=null;
 if(kind==="boss"&&N.retratoJefe){try{var rj=N.retratoJefe(id,size>=96?96:size>=72?72:56);if(rj){c.width=c.height=rj.width;c.style.width=c.style.height=rj.width+"px";g=c.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(known?rj:N.flashF(rj,"cxr"+id+rj.width,"#2a2058"),0,0);return c}}catch(e){}}
 try{if(kind==="bug")src=N.enF(id,0);else{var d=N.BOSS.D[id]||{},aid=d.art||id;if(id==="eco")src=N.heroF("nova","idle",0,0);else if(EN.B[aid])src=EN.frame(aid,0,"");else if(EN.EL&&EN.EL[aid])src=N.eliteF(aid,0);else if(CH.D[aid])src=N.bossF(aid,"idle",0);else src=EN.frame(aid,0,"");if(id==="apagador")src=X.shadowF(src,"ap00");if(id==="eco")src=N.flashF(src,"ecoCx","#3a1a6a")}}catch(e){src=null}
 if(src&&!known)src=N.flashF(src,"cxk"+kind+id,"#2a2058");
 if(src&&kind==="bug"&&size===48){/* todos los bugs en un cuadro de 72×56, sin orillas vacías y siempre a pixel entero */var q=orillas(src),W=72,H=56,k2=Math.max(1,Math.min(2,Math.floor(W/q[2]),Math.floor(H/q[3])));c.width=W;c.height=H;c.style.width=W+"px";c.style.height=H+"px";g=c.getContext("2d");g.imageSmoothingEnabled=false;var aw=Math.min(q[2],W),ah=Math.min(q[3],H),qx=q[0]+Math.round((q[2]-aw)*(q[2]>W?.7:.5)),qy=q[1]+Math.round((q[3]-ah)*.4);g.drawImage(src,qx,qy,aw,ah,Math.round((W-aw*k2)/2),H-ah*k2,aw*k2,ah*k2);return c}
 if(src){var k=Math.min(size/src.width,size/src.height);if(k>=1){k=Math.floor(k);var w=src.width*k,hh=src.height*k;g.drawImage(src,Math.round((size-w)/2),size-hh,w,hh)}else{/* más grande que el cuadro: se recorta a 1x (nunca se encoge a medias), centrado en la cara */var sx=Math.max(0,Math.round((src.width-size)/2)),sy=src.height>size?Math.round((src.height-size)*.3):0;g.drawImage(src,sx,sy,Math.min(size,src.width),Math.min(size,src.height),src.width<size?Math.round((size-src.width)/2):0,src.height<size?size-src.height:0,Math.min(size,src.width),Math.min(size,src.height))}}
 else{g.fillStyle="#2a2058";g.fillRect(size/4,size/4,size/2,size/2)}
 return c}
var ORI={};function orillas(c){var k=c._ak||c._fk;if(k&&ORI[k])return ORI[k];var w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data,x0=w,y0=h,x1=-1,y1=-1,x,y;for(y=0;y<h;y++)for(x=0;x<w;x++)if(d[(y*w+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}var r=x1<0?[0,0,w,h]:[x0,y0,x1-x0+1,y1-y0+1];if(k)ORI[k]=r;return r}
function card(cv,title,lines,cls){var d=h("div","cx"+(cls?" "+cls:""));d.appendChild(cv);var t=h("div","cxt");t.appendChild(h("b",null,title));lines.forEach(function(l){if(l)t.appendChild(h("span",null,l))});d.appendChild(t);return d}
function fmtLong(s){s=Math.floor(s||0);var hh=Math.floor(s/3600),m=Math.floor(s%3600/60);return hh?hh+" h "+m+" min":m+" min"}
function n(v){return(+v||0).toLocaleString("es-MX")}

SCR.codice=function(u){var w=h("div","codS");u.appendChild(w);var cc=N.CODEX.count();w.appendChild(h("h1",null,"Códice <small>"+cc.a+" de "+cc.t+"</small>"));
 var tabs=h("div","worlds ctabs");w.appendChild(tabs);var box=h("div","cxg");w.appendChild(box);var cur=N.cxTab||"bugs";
 var T=[["bugs","Bugs"],["jefes","Jefes"],["armas","Armas"],["numeros","Números"]];
 T.forEach(function(q){var b=btn(q[1],"wt"+(q[0]===cur?" on":""),function(){cur=q[0];N.cxTab=cur;tabs.querySelectorAll(".wt").forEach(function(z){z.classList.toggle("on",z.dataset.t===cur)});draw()});b.dataset.t=q[0];tabs.appendChild(b)});
 function draw(){box.innerHTML="";box.className="cxg "+cur;
  if(cur==="bugs"){var L=N.CODEX.bugs(),got=L.filter(function(b){return b.k}).length;box.appendChild(h("p","cxh",got+" de "+L.length+" bugs descubiertos. Derrota uno para registrarlo."));
   L.forEach(function(b){box.appendChild(card(spr("bug",b.id,b.k>0),b.k?b.n:"???",b.k?[b.d,"Derrotados: <b>"+n(b.k)+"</b> · "+b.w]:["Aparece en: "+b.w],b.k?"":"lk"))})}
  else if(cur==="jefes"){var B=N.CODEX.bosses();[["Jefes",function(b){return!b.mini&&!b.sec}],["Minijefes",function(b){return b.mini&&!b.sec}],["Secretos ★",function(b){return b.sec}]].forEach(function(grp){var G=B.filter(grp[1]);box.appendChild(h("h3","cxsub",grp[0]+" <small>"+G.filter(function(b){return b.k}).length+"/"+G.length+"</small>"));
    G.forEach(function(b){var hide=b.sec&&!b.k;box.appendChild(card(hide?spr("x","",false):spr("boss",b.id,b.k>0,56),b.k?b.n:"???",b.k?["“"+b.line+"”","Vencido"+(b.k>1?"s: ":": ")+"<b>"+n(b.k)+"</b> · "+b.w]:[hide?"Un secreto… sigue explorando":"Lo encuentras en: "+b.w],(b.k?"":"lk")+(b.mini?"":" big")))})})}
  else if(cur==="armas"){var Wp=N.CODEX.weapons();box.appendChild(h("p","cxh","Cada arma evoluciona al nivel 8 si tienes su pasiva. Abre un cofre y sale la evolución."));
   Wp.forEach(function(q){var cv=U.icon({k:"w",id:q.id},44);if(!q.seen)cv.style.filter="brightness(0) opacity(.4)";var lines=q.seen?[q.d]:["Consíguela subiendo de nivel o con otro héroe."];
    if(q.ev){lines.push(q.ev.got?"★ <b class='gold'>"+N.EVO[q.id].n+"</b> · con "+q.ev.p:"★ Evolución: ??? · con "+q.ev.p);if(q.ev.got&&N.EVO[q.id].why)lines.push("<i>"+N.EVO[q.id].why+"</i>")}box.appendChild(card(cv,q.seen?q.n:"???",lines,(q.seen?"":"lk")+(q.ev&&q.ev.got?" ev":"")))})}
  else{var st=N.S.st,S=X.S(),hr=st.hr||{},fav=null,fv=0;for(var k in hr)if(hr[k]>fv){fv=hr[k];fav=k}var wr=st.wr||[0,0,0,0],dl=S.dlog,db=0;for(var dk in dl)db=Math.max(db,dl[dk]);var ib=0,is="";for(var ik in S.inf)if(S.inf[ik]>ib){ib=S.inf[ik];is=ik}var isn="";N.STAGES.forEach(function(s0){if(s0.id===is)isn=s0.n});
   var R=[["Partidas",n(st.runs)],["Victorias",n(st.wins)+"<small>"+N.DIFF.slice(0,4).map(function(d,i){return d.n+" "+(wr[i]||0)}).join(" · ")+"</small>"],["Caídas",n(st.deaths)],["Tiempo jugado",fmtLong(st.time)],
    ["Bajas totales",n(st.kills)],["Más bajas en una partida",n(st.maxK)],["Nivel más alto",n(st.maxLv)],["Daño total",n(st.dmg)],["Jefes vencidos",n(st.bosses)],["Élites derrotadas",n(st.elites||0)],["Piñatines rotos",n(st.pinatas)],
    ["Héroe favorito",fav?CH.D[fav].n+"<small>"+fv+" partidas</small>":"—"],["Chips ganados en total",n(N.S.earned)],["Evoluciones descubiertas",Object.keys(N.S.evo||{}).length+" / "+Object.keys(N.EVO).length],
    ["Logros",Object.keys(N.S.ach).length+" / "+N.ACH.length],["Secretos encontrados",N.SEC.secrets?N.SEC.secrets():0],["Mejor reto diario",db?n(db)+"<small>racha de "+X.streak()+(X.streak()===1?" día":" días")+"</small>":"—"],["Récord en modo infinito",ib?N.fmt(ib)+"<small>"+isn+"</small>":"—"]];
   var tb=h("div","stt");R.forEach(function(r){tb.appendChild(h("div","sr","<span>"+r[0]+"</span><b>"+r[1]+"</b>"))});box.appendChild(tb)}}
 draw();w.appendChild(back("menu"))};

/* ---------- Reto diario ---------- */
SCR.diario=function(u){var dy=X.daily(),S=X.S(),w=h("div","dia");u.appendChild(w);var fecha=new Date().toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"});
 w.appendChild(h("h1",null,"Reto diario"));w.appendChild(h("p","sub","Hoy, "+fecha+". Todos juegan lo mismo: mismo héroe, stage, dificultad y pactos. Cambia a medianoche."));
 var gr=h("div","dgrid");w.appendChild(gr);var A=h("div","dcard"),B=h("div","dcard");gr.appendChild(A);gr.appendChild(B);
 var H0=N.hero(dy.hero),S0=N.STAGES[dy.stage],r=N.DIFF[dy.risk];var hc=U.heroCanvas(dy.hero,120,"run");hc.dataset.sk=0;A.appendChild(hc);
 A.appendChild(h("h2",null,CH.D[dy.hero].n+"<small>"+H0.r+(N.S.owned[dy.hero]?"":" · lo juegas aunque no lo tengas")+"</small>"));var th=U.stageThumb(dy.stage,220);A.appendChild(th);
 A.appendChild(h("ul","kv","<li><b>Zona:</b> "+S0.n+"</li><li><b>Dificultad:</b> "+"🌶".repeat(r.ch)+" "+r.n+"</li>"+dy.pacts.map(function(id){var q=X.pact(id);return"<li><b>"+q.ic+" "+q.n+":</b> "+q.d+"</li>"}).join("")));
 var best=S.dlog[dy.key];B.appendChild(h("h3",null,"Tu marca"));B.appendChild(h("div","dbest",best!=null?"<b>"+n(best)+"</b><span>tu mejor puntaje de hoy</span>":"<b>—</b><span>Aún no lo juegas hoy · +150 chips la primera vez</span>"));
 var sk=X.streak();B.appendChild(h("p","dstk","🔥 Racha: <b>"+sk+"</b> "+(sk===1?"día":"días")));
 var bars=h("div","dbars"),L=X.lastDays(7).reverse(),mx=1;L.forEach(function(q){if(q.v>mx)mx=q.v});L.forEach(function(q){var d0=new Date(q.k+"T12:00:00"),lab=d0.toLocaleDateString("es-MX",{weekday:"short"}).replace(".","");var col=h("div","db"+(q.k===dy.key?" hoy":""),"<i style='height:"+(q.v?Math.max(6,Math.round(q.v/mx*70)):2)+"px'></i><small>"+lab+"</small>");col.title=q.v?n(q.v)+" puntos":"Sin jugar";bars.appendChild(col)});B.appendChild(bars);
 B.appendChild(h("p","dhow","<b>Puntaje:</b> bajas + 2 por segundo + 20 por nivel + 80 por élite + 2,500 si vences al jefe. En modo infinito cada segundo extra vale 4."));
 B.appendChild(btn("Jugar el reto","big prim",function(){U.startCount({stage:dy.stage,hero:dy.hero,risk:dy.risk,players:1,pacts:dy.pacts,daily:dy.key})},best!=null?"Puedes intentarlo las veces que quieras":"Tu primera vez de hoy"));
 w.appendChild(back("menu"))};

/* ---------- Modo infinito: pregunta al vencer al jefe ---------- */
N.infAsk=function(){var R=N.R;if(!R)return;R.paused=true;var S=X.S(),rec=S.inf[R.S.id];var d=h("div","res win infask");d.appendChild(h("h2",null,"¡Zona completada!"));
 d.appendChild(h("p","sub",N.NOM(R.S.bn)+" cayó. ¿Te quedas a jugar en modo infinito?"));
 d.appendChild(h("ul","infl","<li>Lo que ya ganaste es tuyo: la victoria cuenta.</li><li>Los bugs no dejan de crecer y cada 100 s llega un minijefe con cofre.</li><li>Algo te está buscando en la oscuridad…</li>"+(rec?"<li>Tu récord aquí: <b>"+N.fmt(rec)+"</b></li>":"")));
 var row=h("div","rrow");row.appendChild(btn("Seguir ∞","big prim",function(){d.remove();N.infGo()}));row.appendChild(btn("Ver resultados","",function(){d.remove();R.paused=false;N.results(true)}));d.appendChild(row);U.OV.appendChild(d);U.focusIn(d)};

/* ---------- Aspectos de héroe ---------- */
X.skinRow=function(id,redraw){var w=h("div","skins");w.appendChild(h("h4",null,"Aspectos"));var row=h("div","skr");w.appendChild(row);var act=h("div","ska");w.appendChild(act);var cur=(N.S.skin&&N.S.skin[id])|0;
 N.SKINS.forEach(function(K,k){if(K.h)return;/* los trajes van en su propia tarjeta */var own=X.skinOwned(id,k),b=btn("","sk"+(k===cur?" on":"")+(own?"":" lk"),function(){row.querySelectorAll(".sk").forEach(function(z){z.classList.remove("pick")});b.classList.add("pick");act.innerHTML="";
   if(own){N.S.skin[id]=k;N.save();SFX.play("elegir");redraw();return}
   if(K.req!=null){act.appendChild(h("p","cond","🔒 "+K.n+": gana una zona en "+N.DIFF[K.req].n+" o más con este héroe."));return}
   if(K.fama){act.appendChild(h("p","cond","🔒 "+K.n+": llega a Fama "+K.fama+" con este héroe (estampas de las Cápsulas)."));return}
   if(K.pass){act.appendChild(h("p","cond","🔒 "+K.n+": es premio del Pase del barrio."));return}
   if(K.gacha){act.appendChild(h("p","cond","🔒 "+K.n+": sale como premio legendario en las Cápsulas."));return}
   var can=N.S.chips>=K.c;act.appendChild(btn("Comprar "+K.n+" · "+K.c+" chips",can?"prim":"locked",function(){if(N.S.chips<K.c)return;N.S.chips-=K.c;N.S.skins[id+":"+k]=1;N.S.skin[id]=k;N.save();N.unlock("skin1");SFX.play("cofre");N.toast("¡Nuevo aspecto!",CH.D[id].n+" · "+K.n);redraw()}))});
  var c=U.heroCanvas(id,56,"idle");c.dataset.sk=k;b.appendChild(c);b.appendChild(h("span",null,K.n+(own?"":(K.req!=null||K.fama||K.gacha||K.pass)?" 🔒":"<small>"+K.c+"</small>")));b.title=K.n;row.appendChild(b)});
 if(cur&&!N.S.ach.skin1)N.unlock("skin1");return w};
})(N);
