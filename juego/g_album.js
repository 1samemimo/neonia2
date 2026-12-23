/* NEONIA · Álbum de colección + aspecto Leyenda + Regla de calle de la semana.
   · Álbum: juegos de piezas con premio (tener a todo el barrio, cartas doradas, Fama, tiradas…). Se cobran en Cápsulas → Tu colección.
   · Leyenda: aspecto holográfico exclusivo para cada héroe que llegue a Fama 10.
   · Regla de calle: cada semana una regla distinta para todas las partidas normales (tianguis extra, Lotería extra,
     paquetes más seguido, café para todos, quincena). Variedad sin pedirle nada al jugador. */
(function(N){"use strict";
var G=N.GACHA,X=N.X,SH=N.SHOP,U=N.UI,h=U.h,btn=U.btn;if(!G||!X)return;
function hn(id){return typeof CH!=="undefined"&&CH.D[id]?CH.D[id].n:id}
/* ---------- aspecto Leyenda (holográfico) ---------- */
N.SKINS.push({n:"Leyenda",c:0,f:"holo",fama:10});var LEG=N.SKINS.length-1;
var oOwn=X.skinOwned;X.skinOwned=function(id,k){var K=N.SKINS[k];if(K&&K.fama)return G.rank(id)>=K.fama;return oOwn.apply(this,arguments)};
function hsv(hh,s,v){var c=v*s,x=c*(1-Math.abs((hh/60)%2-1)),m=v-c,r=0,g=0,b=0;if(hh<60){r=c;g=x}else if(hh<120){r=x;g=c}else if(hh<180){g=c;b=x}else if(hh<240){g=x;b=c}else if(hh<300){r=x;b=c}else{r=c;b=x}return[(r+m)*255,(g+m)*255,(b+m)*255]}
var oF=X.skinF;X.skinF=function(src,k){var K=N.SKINS[k];if(!K||K.f!=="holo")return oF.apply(this,arguments);var c=document.createElement("canvas");c.width=src.width;c.height=src.height;var g=c.getContext("2d");g.drawImage(src,0,0);var im=g.getImageData(0,0,c.width,c.height),d=im.data,w=c.width;
 for(var i=0;i<d.length;i+=4){if(d[i+3]<10)continue;var x=(i>>2)%w,y=Math.floor((i>>2)/w),l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;if(l<.12)continue;var hh=((x+y)*9+200)%360,o=hsv(hh,.45+(1-l)*.3,Math.min(1,.38+l*.7));d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}g.putImageData(im,0,0);return c};
/* ---------- álbum ---------- */
N.TITLES.push({id:"delbarrio",n:"Del barrio"},{id:"gritonoro",n:"Gritón de oro"},{id:"leyenda",n:"Leyenda del barrio"},{id:"capsulero2",n:"Capsulero mayor"});
function pool(){return N.HEROES.filter(function(H){return H.price!==-2})}
var SETS=[
 {id:"barrio",n:"Todo el barrio",d:"Ten a todos los héroes de las Cápsulas.",p:function(){var L=pool();return[L.filter(function(H){return N.S.owned[H.id]}).length,L.length]},rw:"10 fichas y título «Del barrio»",go:function(){G.S().f+=10;SH.S().titles.delbarrio=1}},
 {id:"fama5",n:"Famosos",d:"Lleva a 3 héroes a Fama 5.",p:function(){return[Math.min(3,pool().filter(function(H){return G.rank(H.id)>=5}).length),3]},rw:"8 fichas",go:function(){G.S().f+=8}},
 {id:"leyenda",n:"Leyenda",d:"Lleva a un héroe a Fama 10.",p:function(){return[pool().some(function(H){return G.rank(H.id)>=10})?1:0,1]},rw:"Título «Leyenda del barrio» y 5 fichas (además, su aspecto Leyenda)",go:function(){SH.S().titles.leyenda=1;G.S().f+=5}},
 {id:"oro",n:"Lotería de oro",d:"Junta las 20 cartas doradas.",p:function(){var g=N.S.gold||{};return[N.LOT?N.LOT.CARDS.filter(function(c){return g[c.id]}).length:0,N.LOT?N.LOT.CARDS.length:20]},rw:"Título «Gritón de oro» y 2,000 chips",go:function(){SH.S().titles.gritonoro=1;N.S.chips+=2000;N.S.earned=(N.S.earned||0)+2000}},
 {id:"oro5",n:"Primeras doradas",d:"Junta 5 cartas doradas.",p:function(){var g=N.S.gold||{};return[Math.min(5,Object.keys(g).length),5]},rw:"4 fichas",go:function(){G.S().f+=4}},
 {id:"tiradas",n:"Capsulero mayor",d:"Haz 100 tiradas.",p:function(){return[Math.min(100,G.S().n||0),100]},rw:"Título «Capsulero mayor» y 10 fichas",go:function(){SH.S().titles.capsulero2=1;G.S().f+=10}},
 {id:"estelas",n:"Rastro completo",d:"Ten todas las estelas.",p:function(){var T=N.TRAILS.filter(function(t){return t.id!=="none"}),S0=SH.S();return[T.filter(function(t){return S0.trails[t.id]}).length,T.length]},rw:"1,500 chips",go:function(){N.S.chips+=1500;N.S.earned=(N.S.earned||0)+1500}}];
function AL(){return N.S.album||(N.S.album={})}
N.ALBUM={SETS:SETS,ready:function(){return SETS.filter(function(s){var p=s.p();return p[0]>=p[1]&&!AL()[s.id]}).length}};
function albumBox(){var box=h("div","alb");box.appendChild(h("h3",null,"Álbum de colección"));SETS.forEach(function(s){var p=s.p(),got=AL()[s.id],ok=p[0]>=p[1],r=h("div","albr"+(got?" got":ok?" ok":""));
  r.appendChild(h("div","albt","<b>"+s.n+"</b><span>"+s.d+"</span><em>Premio: "+s.rw+"</em>"));var bar=h("i","albb");bar.appendChild(h("u"));bar.firstChild.style.width=Math.round(Math.min(1,p[0]/p[1])*100)+"%";r.appendChild(bar);r.appendChild(h("small",null,p[0]+"/"+p[1]));
  if(got)r.appendChild(h("span","albok","✓ Cobrado"));else if(ok)r.appendChild(btn("Cobrar","prim albc",function(){if(AL()[s.id])return;AL()[s.id]=Date.now();s.go();N.save();SFX.play("logro");N.toast("¡Álbum: "+s.n+"!",s.rw);var nb=albumBox();box.replaceWith(nb)}));box.appendChild(r)});return box}
/* inyectamos el álbum en Cápsulas → Tu colección */
var SCR=U.SCR,oG=SCR.gacha;SCR.gacha=function(u){var r=oG.apply(this,arguments);if((G._tab||"barrio")==="col"){var b=u.querySelector(".g3body");if(b)b.insertBefore(albumBox(),b.firstChild)}
 var tb=u.querySelector('.g3tabs .wt[data-t="col"]');if(tb&&N.ALBUM.ready())tb.innerHTML="Tu colección <span class='albdot'>"+N.ALBUM.ready()+"</span>";return r};
SCR.gacha.re=function(u){u.innerHTML="";SCR.gacha(u)};
/* ---------- Regla de calle de la semana ---------- */
var RULES=[{id:"tianguis",n:"Día de tianguis",d:"El tianguis de Doña Chela se pone 3 veces (2:30, 5:00 y 7:30) y todo cuesta 20 % menos."},
 {id:"loteria",n:"Noche de Lotería",d:"El gritón canta una carta extra a los 7:00."},
 {id:"paquetes",n:"Radio Faro generosa",d:"Los paquetes de suministros caen más seguido."},
 {id:"cafe",n:"Café para todos",d:"Los semáforos y el café de olla aparecen el doble en la calle."},
 {id:"quincena",n:"Quincena",d:"+30 % de chips en todas las partidas."}];
function week(){return Math.floor((Date.now()/864e5+3)/7)}
N.CALLE={rule:function(){return RULES[week()%RULES.length]},RULES:RULES};
function normal(R){return R&&R.P&&!R.daily&&!R.inf&&!R.coop&&!(R.S&&(R.S.id==="badbuncio"||R.S.id==="mia"||R.S.id==="saul"))}
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments),R=N.R;try{if(normal(R)){var ru=N.CALLE.rule();R.calle=ru.id;if(ru.id==="quincena"&&N.CITY)N.CITY.buff("quincena",{n:"Quincena",c:"#ffd23c",t:1e9,m:{chips:1.3}});}}catch(e){}return r};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||!R.calle||N.scr!=="game"||R.paused)return;
 if(R.calle==="tianguis"&&R.tg&&!R.tg._c){R.tg._c=1;R.tg.at=[150,300,450].filter(function(t){return t>R.t})}
 if(R.calle==="paquetes"&&R.cy&&R.cy.nd>110)R.cy.nd=Math.min(R.cy.nd,rnd(95,120));
 if(R.calle==="cafe"&&R.cy&&R.cy.ni>45)R.cy.ni=Math.min(R.cy.ni,rnd(35,55));
 if(R.calle==="loteria"&&R.lot&&!R.lot._c&&R.t>=420&&!R.boss&&R.lot.n<3){R.lot._c=1;R.lot.pend=1}};
function rnd(a,b){return a+Math.random()*(b-a)}
/* precio con descuento en el día de tianguis */
if(N.TIANG){var I=N.TIANG.ITEMS;Object.keys(I).forEach(function(k){var p0=I[k].p;Object.defineProperty(I[k],"p",{get:function(){var R=N.R;return R&&R.calle==="tianguis"?Math.round(p0*.8):p0},configurable:true})})}
/* la regla también se ve en Preparar partida */
var oPrep=SCR.prep;SCR.prep=function(u){var r=oPrep.apply(this,arguments);try{var pi=u.querySelector(".pinfo");var ru=N.CALLE.rule();var p=h("div","calle","<b>Regla de la semana · "+ru.n+"</b><span>"+ru.d+"</span>");if(pi)pi.parentNode.insertBefore(p,pi);else u.appendChild(p)}catch(e){}return r};
})(N);
