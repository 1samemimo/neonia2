/* NEONIA · Tienda, Pase de temporada, Misiones diarias, Estelas, Títulos y Potenciadores (todo se paga con chips del juego) */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR,X=N.X;var SH={};N.SHOP=SH;
function S(){var s=N.S;s.trails=s.trails||{none:1};s.trail=s.trail||"none";s.titles=s.titles||{novato:1};if(s.title===undefined)s.title="novato";s.bag=s.bag||{};s.useB=s.useB||{};s.pass=s.pass||{xp:0,got:{}};s.pass.got=s.pass.got||{};s.passSk=s.passSk||{};s.ms=s.ms||{d:"",list:[],rr:0};return s}
SH.S=S;function n(v){return(+v||0).toLocaleString("es-MX")}

/* ---------- catálogos ---------- */
N.TRAILS=[{id:"none",n:"Sin estela",p:0},{id:"neon",n:"Neón cian",c:["#2cf5ff","#7af9ff"],p:300},{id:"fuego",n:"Fuego",c:["#ff7a1f","#ffd23c","#ff3d4d"],p:400},{id:"flor",n:"Cempasúchil",c:["#ff9f1c","#ffb627","#ff7a1f"],sh:"petal",p:500},{id:"bits",n:"Bits",c:["#3dff7a","#a8ffbf"],sh:"bit",p:450},{id:"arcoiris",n:"Arcoíris",rb:1,p:700},
 {id:"corazones",n:"Corazones",c:["#ff4fd8","#ff8fc0"],sh:"heart",pass:1},{id:"estrellas",n:"Polvo de estrellas",c:["#ffd23c","#ffffff"],sh:"star",pass:1},{id:"glitch",n:"Glitch",gl:1,pass:1},{id:"aurora",n:"Aurora",c:["#3dff7a","#2cf5ff","#b07aff"],sh:"star",pass:1}];
N.TITLES=[{id:"novato",n:"Novato neón"},{id:"cazabugs",n:"Cazabugs"},{id:"noctambulo",n:"Noctámbulo"},{id:"tianguis",n:"Rey del tianguis"},{id:"coleccion",n:"Coleccionista neón"},{id:"domador",n:"Domador de jefes"},{id:"leyenda",n:"Leyenda de Aguascalientes"},{id:"corona",n:"Corona de neón"},
 {id:"apagaluces",n:"Apagaluces",ach:"apagador"},{id:"antisaul",n:"Anti Saúl",ach:"antisaul"},{id:"poeta",n:"Poeta del club",ach:"club"},{id:"constante",n:"Constante",ach:"diario7"}];
N.BOOSTS=[{id:"escudo",ic:"🛡️",n:"Escudo de arranque",d:"Empiezas con un escudo que bloquea el primer golpe.",p:120},{id:"revive",ic:"💖",n:"Revivida extra",d:"Una vida extra en tu próxima partida.",p:300},{id:"iman",ic:"🧲",n:"Imán gigante",d:"Atraes gemas desde el doble de distancia los primeros 3 minutos.",p:100},
 {id:"cofre",ic:"🎁",n:"Cofre de arranque",d:"Abres un cofre de mejora al empezar.",p:250},{id:"xp",ic:"✨",n:"Experiencia +50%",d:"Ganas 50% más experiencia los primeros 2 minutos.",p:150}];
N.SKINS.push({n:"Holograma",c:0,f:"holo",pass:1},{n:"Glitch",c:0,f:"glitch",pass:1},{n:"Prisma",c:0,f:"prism",pass:1});
function trail(id){for(var i=0;i<N.TRAILS.length;i++)if(N.TRAILS[i].id===id)return N.TRAILS[i];return N.TRAILS[0]}
function title(id){for(var i=0;i<N.TITLES.length;i++)if(N.TITLES[i].id===id)return N.TITLES[i];return null}
function boost(id){for(var i=0;i<N.BOOSTS.length;i++)if(N.BOOSTS[i].id===id)return N.BOOSTS[i];return null}
SH.titleName=function(id){var t=title(id);return t?t.n:""};
SH.hasTitle=function(id){var t=title(id);if(!t)return false;return!!(S().titles[id]||(t.ach&&N.S.ach[t.ach]))};
/* aspectos del pase: se desbloquean para todos los héroes */
var oldOwned=X.skinOwned;X.skinOwned=function(id,k){var K=N.SKINS[k];if(K&&K.pass)return!!S().passSk[k];return oldOwned(id,k)};
var oldSkinF=X.skinF;X.skinF=function(src,k){var K=N.SKINS[k];if(!K||!K.pass)return oldSkinF(src,k);var c=document.createElement("canvas");c.width=src.width;c.height=src.height;var g=c.getContext("2d");g.drawImage(src,0,0);var im=g.getImageData(0,0,c.width,c.height),d=im.data,w=c.width;
 for(var i=0;i<d.length;i+=4){if(d[i+3]<10)continue;var x=(i>>2)%w,y=Math.floor((i>>2)/w),r=d[i],gg=d[i+1],b=d[i+2],l=(r*.3+gg*.59+b*.11)/255;if(l<.1)continue;var o;
  if(K.f==="holo"){var v=Math.min(1,.25+l*.95)*(y%2?.78:1);o=[40*v,240*v,255*v];d[i+3]=Math.min(d[i+3],225)}
  else if(K.f==="glitch"){var band=Math.floor(y/3)%3;o=band===0?[255*l+30,60*l,220*l+30]:band===1?[50*l,255*l,200*l+20]:[r,gg,b]}
  else{var hh=((x*14+y*7)%360)/60,cc=.8*Math.min(1,.3+l),xx=cc*(1-Math.abs(hh%2-1)),m=Math.min(1,l*.6+.25)-cc/2;m=Math.max(0,m);var rgb=hh<1?[cc,xx,0]:hh<2?[xx,cc,0]:hh<3?[0,cc,xx]:hh<4?[0,xx,cc]:hh<5?[xx,0,cc]:[cc,0,xx];o=[(rgb[0]+m)*255,(rgb[1]+m)*255,(rgb[2]+m)*255]}
  d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}
 g.putImageData(im,0,0);return c};

/* ---------- pase de temporada ---------- */
N.SPASS={TIERS:30,XP:1000,name:"Temporada 1 · Luces de la ciudad",R:[
 ["chips",150],["trail","corazones"],["boost","iman",2],["title","cazabugs"],["chips",300],["boost","escudo",2],["trail","estrellas"],["chips",300],["title","noctambulo"],["skin",5],
 ["chips",400],["boost","cofre",1],["boost","xp",2],["title","tianguis"],["trail","glitch"],["chips",500],["boost","revive",1],["title","coleccion"],["chips",500],["skin",6],
 ["boost","cofre",2],["chips",600],["title","domador"],["boost","revive",2],["chips",800],["title","leyenda"],["boost","xp",3],["chips",1000],["trail","aurora"],["skin",7]]};
SH.tier=function(){var p=S().pass;return Math.min(N.SPASS.TIERS,Math.floor(p.xp/N.SPASS.XP))};
function rdesc(r){if(r[0]==="chips")return{ic:"🪙",t:n(r[1])+" chips"};if(r[0]==="trail")return{ic:"〰️",t:"Estela "+trail(r[1]).n};if(r[0]==="title")return{ic:"🏷️",t:"Título «"+title(r[1]).n+"»"};if(r[0]==="boost"){var b=boost(r[1]);return{ic:b.ic,t:b.n+" ×"+r[2]}}if(r[0]==="skin")return{ic:"🎨",t:"Aspecto "+N.SKINS[r[1]].n+" (todos los héroes)"};return{ic:"?",t:""}}
SH.rdesc=rdesc;
function grant(r){var s=S();if(r[0]==="chips"){s.chips+=r[1];s.earned+=r[1]}else if(r[0]==="trail")s.trails[r[1]]=1;else if(r[0]==="title")s.titles[r[1]]=1;else if(r[0]==="boost")s.bag[r[1]]=(s.bag[r[1]]||0)+r[2];else if(r[0]==="skin")s.passSk[r[1]]=1}
SH.claim=function(i){var s=S();if(i>=SH.tier()||s.pass.got[i])return false;s.pass.got[i]=1;grant(N.SPASS.R[i]);if(i>=9)N.unlock("pase10");if(i>=29)N.unlock("pase30");N.save();return true};
SH.pending=function(){var s=S(),c=0,t=SH.tier();for(var i=0;i<t;i++)if(!s.pass.got[i])c++;return c};
SH.addXP=function(v){var s=S(),t0=SH.tier(),full=N.SPASS.TIERS*N.SPASS.XP,before=s.pass.xp;s.pass.xp+=Math.round(v);var extra=0;if(s.pass.xp>full){/* después del 30: cada 1000 XP dan 300 chips */var a=Math.floor(Math.max(0,before-full)/N.SPASS.XP),b=Math.floor((s.pass.xp-full)/N.SPASS.XP);extra=(b-a)*300;if(extra>0){s.chips+=extra;s.earned+=extra}}return{up:SH.tier()-t0,extra:extra}};

/* ---------- misiones diarias ---------- */
var MP=[{id:"kills",n:"Derrota {t} bugs",t:[300,500,800]},{id:"time",n:"Sobrevive {t} minutos en total",t:[8,12,18],k:60},{id:"mini",n:"Vence a {t} minijefe(s)",t:[1,2]},{id:"boss",n:"Vence a {t} jefe(s) de zona",t:[1]},{id:"elites",n:"Derrota {t} élites",t:[3,6]},
 {id:"chests",n:"Abre {t} cofres",t:[2,4]},{id:"spec",n:"Usa tu especial {t} veces",t:[15,30]},{id:"pact",n:"Termina {t} partida(s) con un pacto",t:[1,2]},{id:"daily",n:"Juega el reto diario",t:[1]},{id:"hard",n:"Termina {t} partida(s) en Difícil o más",t:[1,2]},
 {id:"evo",n:"Evoluciona {t} arma(s)",t:[1]},{id:"heroes",n:"Juega con {t} héroes distintos",t:[2,3]},{id:"chips",n:"Recoge {t} chips en partidas",t:[60,120]},{id:"pinata",n:"Rompe {t} piñatines",t:[2,4]}];
function mdef(id){for(var i=0;i<MP.length;i++)if(MP[i].id===id)return MP[i];return MP[0]}
function hash(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return x>>>0}
function mkMission(seed,avoid){var pool=MP.filter(function(m){return avoid.indexOf(m.id)<0}),m=pool[seed%pool.length],tg=m.t[(seed>>>4)%m.t.length];return{id:m.id,t:tg,p:0,done:0,hs:[]}}
SH.missions=function(){var s=S(),k=X.today();if(s.ms.d!==k||!(s.ms.list||[]).length||s.ms.list.some(function(q){return!(q.t>0)})){var h0=hash("mis·"+k),L=[];for(var i=0;i<3;i++)L.push(mkMission(hash(h0+":"+i),L.map(function(q){return q.id})));s.ms={d:k,list:L,rr:0};N.save()}return s.ms.list};
SH.mText=function(m){var d=mdef(m.id);return d.n.replace("{t}",n(m.t)).replace(/\((e?s)\)/g,m.t===1?"":"$1")};
SH.reroll=function(i){var s=S();SH.missions();if(s.ms.rr||s.ms.list[i].done)return false;s.ms.rr=1;s.ms.list[i]=mkMission(hash(X.today()+"rr"+Date.now()),s.ms.list.map(function(q){return q.id}));N.save();return true};

/* ---------- partida: potenciadores, contadores, estela ---------- */
SH.start=function(R,o){var s=S();R.cnt={mini:0,chests:0,spec:0,evo:0,pin:0};R.trl=[];R.trT=0;R.trailId=s.trail;R.boosts=[];if(o.daily||o.coop)return;var P=R.P;
 for(var id in s.useB){if(!s.useB[id])continue;if(!(s.bag[id]>0)){delete s.useB[id];continue}s.bag[id]--;if(!s.bag[id])delete s.useB[id];R.boosts.push(id);
  if(id==="escudo")P.shield=1;else if(id==="revive")P.rev=(P.rev||0)+1;else if(id==="iman")R.magB=1;else if(id==="xp")R.xpB=1;else if(id==="cofre")setTimeout(function(){if(N.R===R)(R.chestQ||(R.chestQ=[])).push(1)},2500)}
 if(R.boosts.length){N.save();setTimeout(function(){if(N.R===R)N.banner("Potenciadores",R.boosts.map(function(b){var q=boost(b);return q.ic+" "+q.n}).join(" · "))},3600)}};
SH.trailTick=function(R,dt){var tr=trail(R.trailId);if(!R.trl)return;for(var i=R.trl.length-1;i>=0;i--){var q=R.trl[i];q.t-=dt;q.y+=q.vy*dt;if(q.t<=0)R.trl.splice(i,1)}
 if(tr.id==="none")return;var P=R.P;if(!(P.mvx||P.mvy)&&!(P.mx||P.my))return;R.trT-=dt;if(R.trT>0)return;R.trT=.045;var c=tr.rb?"hsl("+Math.floor(R.t*240%360)+",95%,65%)":tr.gl?(Math.random()<.5?"#ff4fd8":"#2cf5ff"):tr.c[Math.floor(Math.random()*tr.c.length)];
 R.trl.push({x:P.x+(Math.random()*6-3)+(tr.gl?(Math.random()<.3?Math.random()*8-4:0):0),y:P.y-2+(Math.random()*4-2),t:.55,T:.55,c:c,s:tr.sh||"px",vy:tr.sh==="petal"?6:tr.sh==="star"?-8:0})};
SH.trailDraw=function(g,R){if(!R.trl||!R.trl.length)return;for(var i=0;i<R.trl.length;i++){var q=R.trl[i],a=q.t/q.T,x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=Math.max(0,a);g.fillStyle=q.c;
 if(q.s==="heart"){g.fillRect(x-1,y,1,1);g.fillRect(x+1,y,1,1);g.fillRect(x-1,y+1,3,1);g.fillRect(x,y+2,1,1)}else if(q.s==="star"){g.fillRect(x,y-1,1,3);g.fillRect(x-1,y,3,1)}else if(q.s==="petal"){g.fillRect(x,y,2,1);g.fillRect(x+1,y+1,1,1)}else if(q.s==="bit"){g.fillRect(x,y,1,2)}else g.fillRect(x,y,2,2)}g.globalAlpha=1};
/* XP del pase y misiones al terminar la partida */
SH.end=function(R,win,daily){var s=S(),c=R.cnt||{},L=SH.missions(),done=[];var xp=Math.floor(R.t)+R.kills*.2+(R.elites||0)*15+(win?300:0)+(daily?150:0)+(R.inf?Math.floor(R.inf.t)*.5:0);
 var add={kills:R.kills,time:R.t/60,mini:c.mini||0,boss:win?1:0,elites:R.elites||0,chests:c.chests||0,spec:c.spec||0,pact:R.pacts&&R.pacts.length?1:0,daily:daily?1:0,hard:R.risk>=1?1:0,evo:c.evo||0,chips:R.chips||0,pinata:c.pin||0};
 L.forEach(function(m){if(m.done)return;if(m.id==="heroes"){m.hs=m.hs||[];if(m.hs.indexOf(R.P.id)<0)m.hs.push(R.P.id);m.p=m.hs.length}else m.p+=add[m.id]||0;if(m.p>=m.t){m.p=m.t;m.done=1;xp+=250;done.push(SH.mText(m));N.unlock("mision");setTimeout(function(){SFX.play("mision")},900)}});
 var r=SH.addXP(xp);N.save();return{xp:Math.round(xp),up:r.up,extra:r.extra,done:done,tier:SH.tier()}};

/* ---------- logros nuevos ---------- */
[["tienda","De compras","Compra algo en la tienda.",50],["mision","Encargo cumplido","Completa una misión diaria.",50],["pase10","Temporada en marcha","Llega al nivel 10 del pase.",200],["pase30","Pase completo","Llega al nivel 30 del pase.",800]].forEach(function(a){N.ACH.push(a)});

/* ---------- destacados del día ---------- */
SH.deals=function(){var k=X.today(),r=hash("tienda·"+k),s=S(),out=[];
 var own=N.HEROES.filter(function(H0){return s.owned[H0.id]}),sk=[];own.forEach(function(H0){for(var j=1;j<=3;j++)if(!X.skinOwned(H0.id,j))sk.push([H0.id,j])});if(sk.length){var a=sk[r%sk.length],K=N.SKINS[a[1]];out.push({k:"skin",h:a[0],j:a[1],p:Math.round(K.c*.7),o:K.c,t:CH.D[a[0]].n+" · "+K.n})}
 var tr=N.TRAILS.filter(function(t){return t.p&&!s.trails[t.id]});if(tr.length){var t=tr[(r>>>5)%tr.length];out.push({k:"trail",id:t.id,p:Math.round(t.p*.75),o:t.p,t:"Estela "+t.n})}
 var b=N.BOOSTS[(r>>>9)%N.BOOSTS.length];out.push({k:"boost",id:b.id,q:3,p:Math.round(b.p*3*.7),o:b.p*3,t:b.n+" ×3"});
 var hs=N.HEROES.filter(function(H0){return!s.owned[H0.id]&&H0.price>0});if(hs.length){var H1=hs[(r>>>13)%hs.length];out.push({k:"hero",id:H1.id,p:Math.round(H1.price*.75),o:H1.price,t:CH.D[H1.id].n})}
 out.push({k:"fichas",q:5,p:600,o:750,t:"Paquete de 5 fichas de cápsula"});return out};
function buy(price,fn){var s=S();if(s.chips<price){N.toast("Te faltan chips","Necesitas "+n(price-s.chips)+" más");SFX.play("aviso");return false}s.chips-=price;fn();N.unlock("tienda");N.save();SFX.play("compra");return true}
function untilMidnight(){var d=new Date(),m=new Date(d);m.setHours(24,0,0,0);var s=Math.floor((m-d)/1000);return Math.floor(s/3600)+" h "+Math.floor(s%3600/60)+" min"}

/* ---------- pantalla: Tienda ---------- */
SCR.tienda=function(u){var s=S(),w=h("div","shopS");u.appendChild(w);var head=h("div","shead");head.appendChild(h("h1",null,"Tienda"));var ct=U.chipsTag();head.appendChild(ct);w.appendChild(head);
 w.appendChild(h("p","sub","Todo se paga con los chips que ganas jugando. Nada cuesta dinero real."));
 var tabs=h("div","worlds ctabs");w.appendChild(tabs);var box=h("div","shbox");w.appendChild(box);var cur=SH.tab||"dest";
 [["dest","Destacados"],["heroes","Héroes"],["skins","Aspectos"],["trails","Estelas"],["boosts","Potenciadores"],["armario","Armario"]].forEach(function(q){var b=btn(q[1],"wt"+(q[0]===cur?" on":""),function(){cur=q[0];SH.tab=cur;tabs.querySelectorAll(".wt").forEach(function(z){z.classList.toggle("on",z.dataset.t===cur)});draw()});b.dataset.t=q[0];tabs.appendChild(b)});
 function refresh(){var nt=U.chipsTag();ct.replaceWith(nt);ct=nt;draw()}
 function item(ic,t,d,price,old,can,label,fn,cls){var c=h("div","shi"+(cls?" "+cls:""));if(typeof ic==="string")c.appendChild(h("i",null,ic));else c.appendChild(ic);var tx=h("div","sht");tx.appendChild(h("b",null,t));if(d)tx.appendChild(h("span",null,d));c.appendChild(tx);
  var bt=btn(label||(price?n(price)+" chips"+(old?" <s>"+n(old)+"</s>":""):"Gratis"),can?"prim":"locked",function(){if(can)fn()});bt.setAttribute("aria-label",t+": "+(label||n(price)+" chips"));c.appendChild(bt);return c}
 function draw(){box.innerHTML="";box.className="shbox "+cur;
  if(cur==="dest"){box.appendChild(h("p","cxh","🕛 La tienda cambia cada 24 horas · nuevas ofertas en <b>"+untilMidnight()+"</b>"));var g=h("div","shg");box.appendChild(g);
   var gk=X.today();g.appendChild(item(N.icoUI?N.icoUI({k:"o",id:"gift"},64):"🎁","Regalo del día","50 chips y 1 ficha de cápsula por pasar a saludar.",0,0,s.gift!==gk,s.gift===gk?"✓ Recogido":"Recoger",function(){s.gift=gk;s.chips+=50;s.earned+=50;if(N.GACHA)N.GACHA.give(1);N.save();SFX.play("cofre");refresh()},"gift"));
   SH.deals().forEach(function(D){if(D.k==="skin"){var cv=U.heroCanvas(D.h,56,"idle");cv.dataset.sk=D.j;g.appendChild(item(cv,"Aspecto "+D.t,"−30% hoy",D.p,D.o,true,null,function(){buy(D.p,function(){s.skins[D.h+":"+D.j]=1;s.skin[D.h]=D.j;N.unlock("skin1")})&&refresh()}))}
    else if(D.k==="trail")g.appendChild(item(N.icoUI?N.icoUI({k:"o",id:"estela"},64):"〰️",D.t,"−25% hoy",D.p,D.o,true,null,function(){buy(D.p,function(){s.trails[D.id]=1;s.trail=D.id})&&refresh()}));
    else if(D.k==="hero"){var hc=U.heroCanvas(D.id,56,"idle");g.appendChild(item(hc,"Héroe "+D.t,"−25% solo hoy",D.p,D.o,true,null,function(){buy(D.p,function(){s.owned[D.id]=1;N.toast("¡Nuevo héroe!",D.t+" se une")})&&refresh()}))}
    else if(D.k==="fichas"){g.appendChild(item("🎟",D.t,"Para las Cápsulas NEONIA",D.p,D.o,true,null,function(){buy(D.p,function(){if(N.GACHA)N.GACHA.give(5)})&&refresh()}))}
    else{var b=boost(D.id);g.appendChild(item(N.icoUI?N.icoUI({k:"o",id:b.id},64):b.ic,"Paquete "+D.t,b.d+" · −30%",D.p,D.o,true,null,function(){buy(D.p,function(){s.bag[D.id]=(s.bag[D.id]||0)+3})&&refresh()}))}})}
  else if(cur==="heroes"){var g2=h("div","shg");box.appendChild(g2);var any=0;N.HEROES.forEach(function(H0){if(s.owned[H0.id]||H0.price<0)return;any=1;var cv=U.heroCanvas(H0.id,56,"idle");g2.appendChild(item(cv,CH.D[H0.id].n,H0.r+" · "+N.WEAP[H0.w].n,H0.price,0,true,null,function(){buy(H0.price,function(){s.owned[H0.id]=1;N.toast("¡Nuevo héroe!",CH.D[H0.id].n+" se une")})&&refresh()}))});if(!any)box.appendChild(h("p","cxh","Ya tienes a todos los héroes que se venden. Los secretos se ganan jugando…"))}
  else if(cur==="skins"){box.appendChild(h("p","cxh","Elige un héroe y cómprale aspectos. El dorado se gana en Pesadilla o más; Holograma, Glitch y Prisma salen en el pase."));var hr=h("div","shh");box.appendChild(hr);var pick=SH.skH&&s.owned[SH.skH]?SH.skH:N.S.sel,area=h("div");box.appendChild(area);
   N.HEROES.forEach(function(H0){if(!s.owned[H0.id])return;var b=btn("","hb"+(H0.id===pick?" on":""),function(){SH.skH=H0.id;draw()});b.appendChild(U.heroCanvas(H0.id,48,"idle"));b.title=CH.D[H0.id].n;b.setAttribute("aria-label",CH.D[H0.id].n);hr.appendChild(b)});
   area.appendChild(h("h3",null,CH.D[pick].n));area.appendChild(X.skinRow(pick,refresh))}
  else if(cur==="trails"){var g3=h("div","shg");box.appendChild(g3);N.TRAILS.forEach(function(t){if(t.id==="none")return;var own=!!s.trails[t.id],sw=h("i","tsw");sw.style.background=t.rb?"linear-gradient(90deg,#ff3d4d,#ffd23c,#3dff7a,#2cf5ff,#b07aff)":t.gl?"repeating-linear-gradient(90deg,#ff4fd8 0 4px,#2cf5ff 4px 8px)":"linear-gradient(90deg,"+t.c.join(",")+")";
    g3.appendChild(item(sw,t.n,own?(s.trail===t.id?"En uso":"Tuya"):t.pass?"Sale en el pase":"",own?0:t.p,0,own?s.trail!==t.id:!t.pass,own?(s.trail===t.id?"✓ En uso":"Usar"):t.pass?"Pase":null,function(){if(own){s.trail=t.id;N.save();refresh()}else buy(t.p,function(){s.trails[t.id]=1;s.trail=t.id})&&refresh()}))})}
  else if(cur==="boosts"){box.appendChild(h("p","cxh","Se gastan al empezar tu próxima partida (no aplican en el reto diario ni con amigos). Activa los que quieras llevar."));var g4=h("div","shg");box.appendChild(g4);
   N.BOOSTS.forEach(function(b){var c=s.bag[b.id]||0,on=!!s.useB[b.id];var it=item(N.icoUI?N.icoUI({k:"o",id:b.id},64):b.ic,b.n+(c?" · tienes "+c:""),b.d,b.p,0,true,null,function(){buy(b.p,function(){s.bag[b.id]=(s.bag[b.id]||0)+1})&&refresh()});if(c){var tg=btn(on?"✓ Lo llevo":"Llevar en la próxima",on?"on tgl":"tgl",function(){if(s.useB[b.id])delete s.useB[b.id];else s.useB[b.id]=1;N.save();draw()});it.appendChild(tg)}g4.appendChild(it)})}
  else{box.appendChild(h("h3",null,"Título"));var tt=h("div","seg wrap");box.appendChild(tt);N.TITLES.forEach(function(t){var own=SH.hasTitle(t.id);var b=btn(t.n+(own?"":" 🔒"),(s.title===t.id?"on":"")+(own?"":" locked"),function(){if(!own){N.toast("Título bloqueado",t.ach?"Se gana con un logro":"Sale en el pase");return}s.title=t.id;N.save();draw()});tt.appendChild(b)});
   box.appendChild(h("h3",null,"Estela"));var tl=h("div","seg wrap");box.appendChild(tl);N.TRAILS.forEach(function(t){if(!s.trails[t.id])return;tl.appendChild(btn(t.n,s.trail===t.id?"on":"",function(){s.trail=t.id;N.save();draw()}))});
   box.appendChild(h("p","onote","Tu título se ve en el menú y en la sala con amigos. La estela te sigue al correr."))}}
 draw();w.appendChild(back("menu"))};

/* ---------- pantalla: Pase ---------- */
SCR.pase=function(u){var s=S(),w=h("div","passS");u.appendChild(w);var t=SH.tier(),xp=s.pass.xp,full=N.SPASS.TIERS*N.SPASS.XP;
 w.appendChild(h("h1",null,"Pase NEONIA <small>"+N.SPASS.name+"</small>"));
 var top=h("div","ptop");w.appendChild(top);top.appendChild(h("div","plv","<small>Nivel</small><b>"+t+"</b><small>de "+N.SPASS.TIERS+"</small>"));
 var into=t>=N.SPASS.TIERS?N.SPASS.XP:xp-t*N.SPASS.XP,bar=h("div","pbar","<i style='width:"+Math.round(into/N.SPASS.XP*100)+"%'></i><span>"+(t>=N.SPASS.TIERS?"¡Completo! Cada 1,000 XP extra te dan 300 chips":n(into)+" / "+n(N.SPASS.XP)+" XP")+"</span>");top.appendChild(bar);
 top.appendChild(h("p","onote","Ganas XP jugando: 1 por segundo, bonos por bajas, élites, victorias, reto diario y 250 por cada misión. Es gratis: se gana solo jugando."));
 var pend=SH.pending();if(pend)top.appendChild(btn("Reclamar todo ("+pend+")","prim",function(){for(var i=0;i<N.SPASS.TIERS;i++)SH.claim(i);SFX.play("pase");N.busy=0;U.show("pase")}));
 /* misiones */
 var mw=h("div","msw");w.appendChild(mw);mw.appendChild(h("h3",null,"Misiones de hoy <small>+250 XP cada una · cambian en "+untilMidnight()+"</small>"));
 SH.missions().forEach(function(m,i){var r=h("div","msn"+(m.done?" done":""));r.appendChild(h("span",null,(m.done?"✓ ":"")+SH.mText(m)));r.appendChild(h("div","mbar","<i style='width:"+Math.round(Math.min(1,m.p/m.t)*100)+"%'></i><small>"+n(Math.floor(m.p))+" / "+n(m.t)+"</small>"));
  if(!m.done&&!s.ms.rr)r.appendChild(btn("Cambiar","sm",function(){if(SH.reroll(i)){N.busy=0;U.show("pase")}},"1 vez al día"));mw.appendChild(r)});
 /* recompensas */
 var tr=h("div","ptrack");w.appendChild(tr);N.SPASS.R.forEach(function(r,i){var d=rdesc(r),got=!!s.pass.got[i],can=i<t&&!got;var c=h("div","pt"+(got?" got":can?" can":i<t?"":" lk")+(r[0]==="skin"?" big":""));c.appendChild(h("small",null,"Nv "+(i+1)));c.appendChild(N.icoPase&&N.icoPase(r)||h("i",null,d.ic));c.appendChild(h("span",null,d.t));
  if(can)c.appendChild(btn("Reclamar","prim sm",function(){if(SH.claim(i)){SFX.play("pase");N.toast("Recompensa",d.t);N.busy=0;U.show("pase")}}));else if(got)c.appendChild(h("em",null,"✓ Tuya"));tr.appendChild(c)});
 setTimeout(function(){var f=tr.querySelector(".can")||tr.children[Math.max(0,t-1)];if(f&&f.scrollIntoView)tr.scrollLeft=Math.max(0,f.offsetLeft-tr.clientWidth/2)},50);
 w.appendChild(back("menu"))};
})(N);
