/* NEONIA · Progresión con IA.
   1) La IA te recomienda una mejora al subir de nivel (con su razón), pero tú eliges.
      Piensa como jugador experto: subir el arma principal, completar evoluciones, cubrir daño en área o a distancia,
      más aguante si te están pegando, imán al principio, velocidad si juegas corriendo.
   2) Ofertas con "piedad": si tienes un arma por subir y no te la ofrecen, a veces la mete; si un arma ya va alta y le falta
      su pasiva para evolucionar, procura ofrecértela.
   3) Ritmo de niveles controlado por la IA: hay una curva objetivo de nivel por minuto. Si vas atrás o te están dando una
      paliza, las gemas valen un poco más; si vas sobrado, un poco menos (entre -15 % y +35 %).
   4) Biblia de objetos: pantalla en el menú con todo lo que hace cada arma, evolución, pasiva, fusión, objeto, frecuencia y evento. */
(function(N){"use strict";
var G={};N.PROG=G;if(N.S&&N.S.opts&&N.S.opts.aiRec==null)N.S.opts.aiRec=1;
var AOE={aura:1,area:1,pulse:1,cone:1,orbit:1,trail:1,chain:1};
function R_(){return N.R}
function hits30(){var R=R_(),L=R.pgH||[];return L.filter(function(t){return R.t-t<30}).length}
function struggle(){var R=R_(),P=R.P;return P.hp/P.max<.45||hits30()>=6}
G.target=function(t){return 1+18*Math.pow(Math.min(1.2,t/600),.9)};

/* ---------- recomendación ---------- */
G.score=function(c){var R=R_(),P=R.P,s=0,why="";
 if(c.k==="w"){var W=N.WEAP[c.id],E=N.EVO[c.id],own=null;P.w.forEach(function(w){if(w.id===c.id)own=w});
  if(own){s=55+own.lv*3;why="Sube tu "+W.n;if(E&&P.pas[E.p]){s+=18;why="Te acerca a la evolución: "+E.n}if(own.lv>=6)s+=8;if(N.isSig&&N.isSig(R,c.id))s+=6}
  else{var nW=P.w.length;s=nW<=1?62:nW===2?50:38;if(P.lv>18)s-=12;var aoeOwn=P.w.some(function(w){return AOE[N.WEAP[w.id].k]}),isA=AOE[W.k];
   if(isA&&!aoeOwn){s+=14;why="Te falta daño en área"}else if(!isA&&P.w.length&&P.w.every(function(w){return AOE[N.WEAP[w.id].k]})){s+=10;why="Te falta un ataque a distancia"}else why="Arma nueva para tu build";if(E&&P.pas[E.p])s+=6}}
 else if(c.k==="p"){var l=P.pas[c.id]||0,evoFor=P.w.filter(function(w){return!w.ev&&N.EVO[w.id]&&N.EVO[w.id].p===c.id});s=30+(l>0?6:0);
  if(evoFor.length&&!l){var mx=0;evoFor.forEach(function(w){mx=Math.max(mx,w.lv)});s+=30+mx*2;why="Con esto evoluciona "+N.WEAP[evoFor[0].id].n+(N.EVO[evoFor[0].id]&&N.EVO[evoFor[0].id].why?". "+N.EVO[evoFor[0].id].why:"")}
  if((c.id==="hp"||c.id==="arm"||c.id==="reg")&&struggle()){s+=26;why=why||"Te están pegando mucho: más aguante"}
  if(c.id==="dmg"||c.id==="cd"){s+=14;why=why||(c.id==="dmg"?"Más daño para todas tus armas":"Todas tus armas disparan más rápido")}
  if(c.id==="area"&&P.w.some(function(w){return AOE[N.WEAP[w.id].k]})){s+=10;why=why||"Tus ataques de área crecen"}
  if(c.id==="mag"){s+=P.lv<10?10:-6;why=why||"Juntas gemas desde más lejos"}
  if(c.id==="spd"){var st=R.pm&&R.pm.style;if(st==="corredor"||st==="zigzag"){s+=10;why=why||"Juegas corriendo: te conviene"}else why=why||"Corres más rápido"}
  if(c.id==="poema"){s+=12;why=why||"Daño y velocidad a la vez"}}
 else if(c.k==="heal"){s=P.hp<P.max*.5?40:5;why="Recuperas toda la vida"}else{s=4;why="Chips para la tienda"}
 return{s:s,why:why||"Buena opción"}};
G.best=function(list){var bi=-1,bs=-1,bw="";list.forEach(function(c,i){var r=G.score(c);if(r.s>bs){bs=r.s;bi=i;bw=r.why}});return{i:bi,why:bw}};
G.mark=function(row,list){var R=R_();if(!R||!list||!list.length||N.S.opts.aiRec===0)return;var b=G.best(list),cards=row.querySelectorAll(".card");cards.forEach(function(c){c.classList.remove("rec");var o=c.querySelector(".aiRec");if(o)o.remove()});
 var c=cards[b.i];if(!c)return;c.classList.add("rec");var d=document.createElement("div");d.className="aiRec";d.innerHTML="<i>IA</i><span>"+b.why+"</span>";c.appendChild(d)};

/* ---------- ofertas con piedad ---------- */
var oCh=N.choices;N.choices=function(){var out=oCh.apply(this,arguments),R=R_(),P=R&&R.P;if(!P||!out.length||out[0].k==="heal")return out;
 function has(k,id){return out.some(function(c){return c.k===k&&c.id===id})}function banned(k,id){return R.ban&&R.ban[k+id]}
 var ups=P.w.filter(function(w){return w.lv<8&&!banned("w",w.id)});
 if(ups.length&&!out.some(function(c){return c.k==="w"&&!c.nw})&&Math.random()<.6){var w=ups[Math.floor(Math.random()*ups.length)];out[out.length-1]={k:"w",id:w.id,lv:w.lv+1}}
 var np=Object.keys(P.pas).length,need=P.w.filter(function(w){var E=N.EVO[w.id];return!w.ev&&w.lv>=5&&E&&!P.pas[E.p]&&!(E.p==="reg"&&!R.rk.heal)&&!banned("p",E.p)});
 if(need.length&&np<6){var pid=N.EVO[need[0].id].p;if(!has("p",pid)&&Math.random()<.75){var j=out.length>1?out.length-2:0;out[j]={k:"p",id:pid,lv:1}}}
 var seen={};return out.filter(function(c){var k=c.k+(c.id||"");if(seen[k])return false;seen[k]=1;return true})};

/* ---------- balance de héroes (medido con simulaciones de 7 min, 3 partidas por héroe) ----------
   Los de cuerpo a cuerpo o de daño lento morían antes del minuto 2; reciben más vida o daño para que todos sirvan. */
G.BAL={brinco:{dmg:1.4,hp:25,area:1.3},turbo:{dmg:1.9,hp:40,area:1.2},glitchy:{cd:.8,dmg:1.15},volt:{dmg:1.08,hp:15},kumo:{hp:15},zafira:{hp:15},bombo:{dmg:1.08,hp:10},pixa:{hp:10}};
function bal(){var R=R_(),P=R.P,b=G.BAL[P.id];R.balOk=1;if(!b)return;if(b.hp){P.max+=b.hp;P.hp+=b.hp}var m={};if(b.dmg)m.dmg=b.dmg;if(b.cd)m.cd=b.cd;if(b.area)m.area=b.area;if((m.dmg||m.cd||m.area)&&N.CITY)N.CITY.buff("heroe",{n:"Ajuste de héroe",c:"#ffffff",t:1e9,m:m})}
/* ---------- ritmo de niveles con IA ---------- */
G.tick=function(dt){var R=R_();if(!R||!R.P||R.paused||R.choosing)return;var P=R.P;if(!R.balOk)bal();
 if(R.pgHp!=null&&P.hp<R.pgHp-.01){(R.pgH||(R.pgH=[])).push(R.t);if(R.pgH.length>40)R.pgH.shift()}R.pgHp=P.hp;
 R.pgT=(R.pgT||0)-dt;if(R.pgT>0)return;R.pgT=3;
 var gap=G.target(R.t)-P.lv,dom=hits30()===0&&R.t>60&&P.hp>P.max*.8,m=1+.08*gap+(struggle()?.12:0)-(dom?.06:0);m=Math.max(.7,Math.min(1.45,m));
 R.xpAI=R.xpAI==null?m:R.xpAI+(m-R.xpAI)*.5;
 if(R.xpAI>1.15&&!R.pgSaid&&R.t>45&&!R.his&&!R.ctr&&!(R.boss&&!R.boss.dead)){R.pgSaid=1;if(N.STORY&&N.STORY.toast)N.STORY.toast(["op","Te veo en apuros. Te mando experiencia extra mientras te recuperas."])}};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);if(N.scr==="game")G.tick(dt)};

/* ---------- biblia de objetos ---------- */
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR,icon=U.icon;
var KIND={boomerang:"Va y regresa",arc:"Golpe en arco",aura:"Aura alrededor",homing:"Persigue",orbit:"Gira alrededor",ricochet:"Rebota",trail:"Deja rastro",area:"Zona",pulse:"Onda expansiva",cone:"Cono al frente",fan:"Abanico",chain:"Cadena"};
var PICK=[["gem","Gema de experiencia","Azul vale 1, verde 5 y rosa 25. Llena tu barra para subir de nivel."],["chip","Chip","Moneda del juego. Se guarda al terminar para la tienda y el taller."],["heart","Corazón","Recupera vida."],["magnet","Imán","Todas las gemas del mapa vuelan hacia ti."],["bomb","Bomba","Destruye a los bugs normales en pantalla."],["chest","Cofre","Mejora al azar con ruleta. Si un arma está lista, sale su evolución o una fusión."],["semaforo","Semáforo en rojo","Congela 4 s a los bugs en pantalla (a jefes solo un instante)."],["cafe","Café de olla","Durante 12 s corres 30 % más y tus armas disparan 25 % más rápido."],["paquete","Paquete de Radio Faro","Cae cada ~3 min. Párate encima 2.5 s para abrirlo. El primero trae cofre; los siguientes, una gema grande, imán, chips y a veces vida. El ruido atrae bugs."],["antena","Antena pirata","Dos por partida. Quédate en su círculo 3.5 s y elige una frecuencia."],["tianguis","Tianguis de Doña Chela","A los 3:20 y a los 6:40 se pone un puesto. Métete al toldo y gasta los chips de la partida en tacos, horchata, mejoras o un billete de Lotería."],["racha","Racha","Bajas seguidas sin que te peguen. A las 50, 100, 200, 400 y 800 te premia; los cofres llegan desde las 400."],["loteria","Cartas de Lotería","A los 35 s y al vencer al minijefe el gritón canta 3 cartas: eliges una y cambia las reglas de tu partida."]];
var EVT=[["Apagón","Oscuridad casi total: más bugs y más rápidos. Busca sus ojos rojos."],["Hora feliz","Bugs dorados que sueltan chips."],["Estampida","Una oleada cruza la pantalla."],["Meteoritos","Caen rocas en círculos marcados."],["Sismo","Tiembla y caen escombros en círculos marcados."],["Cohetones","Fuegos artificiales les caen a los bugs."],["Tormenta eléctrica","Rayos con aviso que dañan a todos."],["El elotero","Un carrito suelta elotes (vida) y chips."],["Serenata","Armas 30 % más rápidas, pero vienen más bugs."],["Eclipse","Los bugs se aceleran, pero sus gemas valen doble."],["Piñata gigante","Rómpela antes de que escape y suelta premios."]];
function card(cls,ic,title,tag,desc,extra){var d=h("div","obj "+(cls||""));if(ic)d.appendChild(ic);var t=h("div","objT","<b>"+title+"</b>"+(tag?"<em>"+tag+"</em>":"")+"<p>"+desc+"</p>"+(extra||""));d.appendChild(t);return d}
function pickIc(k){if(N.icoRec){var cr=N.icoRec(k);if(cr)return cr}if(N.pickIcon&&{magnet:1,bomb:1,chest:1,semaforo:1,cafe:1}[k]){var c=N.pickIcon(k,0),cv=document.createElement("canvas");cv.width=cv.height=36;cv.className="ic";var g=cv.getContext("2d");g.imageSmoothingEnabled=false;var s=Math.floor(30/Math.max(c.width,c.height));g.drawImage(c,Math.round((36-c.width*s)/2),Math.round((36-c.height*s)/2),c.width*s,c.height*s);return cv}
 var cv2=document.createElement("canvas");cv2.width=cv2.height=12;cv2.className="ic";var g2=cv2.getContext("2d"),col={gem:"#2cf5ff",chip:"#ffd23c",heart:"#ff8fc0",paquete:"#2cf5ff",antena:"#ff4fd8"}[k]||"#fff";g2.fillStyle="#0a0614";g2.fillRect(2,2,8,8);g2.fillStyle=col;g2.fillRect(3,3,6,6);g2.fillStyle="#fff";g2.fillRect(4,4,2,1);return cv2}
SCR.objetos=function(u){var w=h("div","objS");u.appendChild(w);w.appendChild(h("h1",null,"Biblia de objetos"));w.appendChild(h("p","sub","Todo lo que puedes encontrar en una partida y qué hace."));
 var T=[["armas","Armas"],["evo","Evoluciones"],["pas","Pasivas"],["fus","Fusiones"],["calle","En la calle"],["freq","Frecuencias"],["ev","Eventos"]],cur=N.objTab||"armas",tabs=h("div","ctabs objtabs"),box=h("div","objG");w.appendChild(tabs);w.appendChild(box);
 T.forEach(function(q){var b=btn(q[1],"wt",function(){cur=q[0];N.objTab=cur;SFX.play("boton");draw()});b.dataset.t=q[0];tabs.appendChild(b)});
 function draw(){tabs.querySelectorAll(".wt").forEach(function(z){z.classList.toggle("on",z.dataset.t===cur)});box.innerHTML="";
  if(cur==="armas"&&N.FAM_TXT)box.appendChild(h("p","objh",N.FAM_TXT));if(cur==="armas"){var uno=function(id){var W=N.WEAP[id],E=N.EVO[id],sig=N.HEROES.filter(function(x){return x.w===id}).map(function(x){return typeof CH!=="undefined"&&CH.D[x.id]?CH.D[x.id].n:x.id});
   box.appendChild(card("",icon({k:"w",id:id},64),W.n,(KIND[W.k]||"")+(N.famOf&&N.famOf(id)?" · "+N.FAM[N.famOf(id)].n:"")+" · daño "+W.dmg+(W.cd?" · cada "+W.cd+" s":" · continuo"),W.d,(E?"<small>★ Evoluciona con <b>"+N.PASS[E.p].n+"</b> → "+E.n+"</small>":"")+(sig.length?"<small>Arma insignia de "+sig.join(", ")+"</small>":W.de&&N.ARMAS2?"<small>"+(N.ARMAS2.abre(W.de,id)?"Solo la usa ":"🔒 Se gana con ")+N.ARMAS2.nombre(W.de)+"</small>":"")))};var AR=Object.keys(N.WEAP);AR.filter(function(id){return!N.WEAP[id].de}).forEach(uno);N.HEROES.forEach(function(H9){var L9=AR.filter(function(id){return N.WEAP[id].de===H9.id});if(!L9.length)return;box.appendChild(h("h3","objt","Armas de "+N.ARMAS2.nombre(H9.id)));L9.forEach(uno)})}
  else if(cur==="evo"){box.appendChild(h("p","objh","Sube el arma a nivel 8, ten su pasiva (cualquier nivel) y abre un cofre."));Object.keys(N.EVO).forEach(function(id){var E=N.EVO[id];if(!N.WEAP[id])return;box.appendChild(card("evo",icon({k:"e",id:id},64),E.n,N.WEAP[id].n+" nv 8 + "+N.PASS[E.p].n,E.d||"Versión evolucionada: más daño, más grande y con efecto extra."))})}
  else if(cur==="pas")Object.keys(N.PASS).forEach(function(id){var Pp=N.PASS[id],evs=Object.keys(N.EVO).filter(function(k){return N.EVO[k].p===id&&N.WEAP[k]}).map(function(k){return N.WEAP[k].n});box.appendChild(card("",icon({k:"p",id:id},64),Pp.n,"Hasta nivel 5",Pp.d,evs.length?"<small>★ Evoluciona: "+evs.join(", ")+"</small>":""))});
  else if(cur==="fus"){box.appendChild(h("p","objh","Dos armas en nivel 6 o más se funden en un cofre. Liberan un espacio, disparan las dos y ganan un efecto según el tipo de la segunda."));var F=N.FUSFX||{};Object.keys(F).forEach(function(k){box.appendChild(card("",icon({k:"fx",id:k},64),F[k][0]+" "+({chain:"Eléctrica",boom:"Explosiva",burn:"Ardiente",stun:"Aturdidora"}[k]||k),"",F[k][1]))})}
  else if(cur==="calle")PICK.forEach(function(p){box.appendChild(card("",pickIc(p[0]),p[1],"",p[2]))});
  else if(cur==="freq"){box.appendChild(h("p","objh","Hackea una antena pirata y Elizabeth te deja elegir una de tres."));var FQ=N.CITY&&N.CITY.FREQ||{};Object.keys(FQ).forEach(function(k){var d=card("freq",N.icoFreq&&N.icoFreq(k,FQ[k].c),FQ[k].n,FQ[k].t+" s",FQ[k].d);d.style.setProperty("--c",FQ[k].c);box.appendChild(d)})}
  else if(cur==="ev")EVT.forEach(function(e){box.appendChild(card("",N.icoEv&&N.icoEv(e[0]),e[0],"Evento",e[1]))})}
 draw();w.appendChild(back("menu"))};
})(N);
