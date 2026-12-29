/* NEONIA · PORTADA, BARRA DE ABAJO, CARTELERA Y MÁS (Interfaz 2.0)
   Una cosa grande por pantalla. Abajo, cinco lugares fijos: Tienda · Héroes · Jugar · Cartelera · Taller.
   Todo lo que antes era una lista de botones en la portada vive en la Cartelera (formas de jugar) o en Más (colecciones y ajustes). */
(function(N){"use strict";
var U=N.UI,IN=N.INTERFAZ;if(!U||!U.SCR||!IN)return;var h=U.h,btn=U.btn,SCR=U.SCR,D=document,M=Math,F=M.floor,rd=M.round,TAU=M.PI*2,PO=N.PORTADA={err:null};
function warn(e){if(!PO.err){PO.err=String(e&&e.stack||e);console.warn("portada",e)}}
function ico(k,s){return U.pxIcon(k,s||40)}
function cv(w,hh){var c=D.createElement("canvas");c.width=w;c.height=hh;return c}
function seen(){return N.S.seen=N.S.seen||{}}
var viejoM=SCR.menu;
/* la portada anterior sigue armándose fuera de la vista: trae los avisos, los premios de nivel y el texto de avance de cada modo */
function viejo(){var d=h("div");try{viejoM.call(SCR,d)}catch(e){warn(e)}return d}
function dice(V,s){var e=V.querySelector(s+" small");return e?e.textContent.trim():""}
function hoy(){return N.X&&N.X.today?N.X.today():""}
function num(n){return(+n||0).toLocaleString("es-MX")}
/* lo que está listo para recogerse: sale como globito en la barra y en los costados */
function listo(){var S=N.S,sh=N.SHOP,G=N.GACHA&&N.GACHA.S(),o={};try{o.regalo=!!(sh&&S.gift!==hoy());o.cap=!!(G&&G.day!==hoy());o.pase=sh?sh.pending():0;var dy=N.X.daily();o.reto=N.X.S().dlog[dy.key]==null;o.fichas=G?G.f:0}catch(e){warn(e)}return o}
PO.listo=listo;
function globo(n,c){return h("i","glb"+(c?" "+c:""),n===true?"":String(n))}

/* ================= BARRA DE ABAJO ================= */
var pie=h("nav");pie.id="pie";pie.setAttribute("aria-label","Principal");pie.hidden=true;
var TAB=[["tienda","Tienda","tienda",["tienda","gacha","pase"]],["heroes","Héroes","heroe",["heroes"]],["menu","Jugar","casa",["menu"]],["cartel","Cartelera","cartel",["cartel"]],["taller","Taller","taller",["taller"]]],BT={};
["tienda","gacha","pase","heroes","cartel","taller"].forEach(function(k){U.BAR.raiz[k]=1});
TAB.forEach(function(q){var b=h("button","tabp"+(q[0]==="menu"?" ce":""));b.type="button";b.appendChild(ico(q[2]));b.appendChild(h("span",null,q[1]));b.onclick=function(){if(N.busy)return;if(q[3].indexOf(N.scr)>=0){D.getElementById("ui").scrollTo({top:0,behavior:"smooth"});return}var d=q[0];if(d==="tienda"){var L=listo();d=PO.ut||"gacha";if(!PO.ut)d=L.cap||L.fichas?"gacha":"tienda"}N.go(d)};BT[q[0]]=b;pie.appendChild(b)});
D.body.appendChild(pie);
function pinta(){var s=N.scr,t=null;TAB.forEach(function(q){if(q[3].indexOf(s)>=0)t=q[0]});var on=!!t&&!(N.NUEVO&&N.NUEVO());pie.hidden=!on;D.body.classList.toggle("conpie",on);if(!on)return;var L=listo();
 TAB.forEach(function(q){var b=BT[q[0]],a=q[0]===t;b.classList.toggle("on",a);if(a)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");var g=b.querySelector(".glb");if(g)g.remove();var n=0;
  if(q[0]==="tienda")n=(L.regalo?1:0)+(L.cap?1:0)+(L.pase||0);if(q[0]==="cartel")n=L.reto&&N.S.st.runs?1:0;if(q[0]==="taller"&&!a)n=mejora()?true:0;if(n&&!a)b.appendChild(globo(n))})}
/* ¿ya te alcanza para algo del Taller? */
function mejora(){try{var T=N.TALLER,U0=N.S.up||{},R={};T.forEach(function(q){R[q.b]=(R[q.b]||0)+(U0[q.id]||0)});return T.some(function(q){var l=U0[q.id]||0;return l<q.max&&!(q.req&&R[q.b]-l<q.req)&&N.S.chips>=q.c[l]})}catch(e){return false}}
PO.pinta=pinta;
new MutationObserver(pinta).observe(D.getElementById("ui"),{attributes:true,attributeFilter:["class"],childList:true});

/* ================= PORTADA ================= */
function moneda(ic,n,t,go){var b=h("button","mon");b.type="button";b.appendChild(U.pxe?U.pxe(ic,2):h("i"));b.appendChild(h("b",null,num(n)));b.setAttribute("aria-label",num(n)+" "+t);b.onclick=function(){SFX.play("elegir");N.go(go)};return b}
function lado(ic,t,fn,gl,cl){var b=h("button","ev");b.type="button";var p=h("span","evp");b.appendChild(p);p.appendChild(typeof ic==="string"?ico(ic):ic);if(gl)p.appendChild(globo(gl,cl));b.appendChild(h("em",null,t));b.onclick=function(){SFX.play("elegir");fn()};return b}
function mini(im,w){var c=cv(20,20),g=c.getContext("2d");c.className="ic";g.imageSmoothingEnabled=false;var k=M.min(20/im.width,20/im.height);g.drawImage(im,(20-im.width*k)/2,(20-im.height*k)/2,im.width*k,im.height*k);return c}
/* piñata de siete picos a 20 puntos */
function icPin(){var c=cv(20,20),g=c.getContext("2d");c.className="ic";function r(x,y,w,q,k){g.fillStyle=k;g.fillRect(x,y,w,q)}r(9,0,2,4,"#7a5a3a");var C=["#ff5cc4","#ffd05a","#4fe6f7","#58e695","#ff8a3a"];for(var i=0;i<7;i++){var a=-M.PI/2+i*TAU/7;for(var z=0;z<9;z++){var v=M.max(1,3-z*.3);r(rd(10+M.cos(a)*z-v/2),rd(11.5+M.sin(a)*z-v/2),M.ceil(v),M.ceil(v),"#07050e")}for(z=0;z<8;z++)r(rd(10+M.cos(a)*z-.5),rd(11.5+M.sin(a)*z-.5),z<5?2:1,z<5?2:1,C[i%5])}for(var y=-4;y<=4;y++){var w=rd(M.sqrt(17-y*y));r(10-w,rd(11.5+y),w*2,1,C[(y+8)%4])}r(7,9,2,1,"#fff");return c}
SCR.menu=function(u){var V=viejo(),S=N.S,st=S.st,L=listo(),nuevo=!st.runs,w=h("div","hm");u.appendChild(w);
 /* arriba: quién eres y qué traes */
 var T=h("div","hmT");w.appendChild(T);var pf=V.querySelector(".ctaM");if(pf)T.appendChild(pf);var mo=h("div","hmC");T.appendChild(mo);mo.appendChild(moneda("coin",S.chips,"chips","tienda"));if(N.GACHA&&!nuevo)mo.appendChild(moneda("ticket",L.fichas,"fichas de cápsula","gacha"));
 var ma=h("button","hmM");ma.type="button";ma.appendChild(h("i"));ma.setAttribute("aria-label","Más: perfil, colecciones y opciones");ma.onclick=function(){SFX.play("elegir");N.go("mas")};if(S.parV!==(N.PARCHE&&N.PARCHE.v)&&!nuevo)ma.appendChild(globo(true));T.appendChild(ma);
 /* costados: solo lo que hoy tiene algo para ti */
 var A=h("div","hmL"),B=h("div","hmR");w.appendChild(A);w.appendChild(B);
 if(!nuevo){var pe=0;try{var ps=V.querySelector(".posaB:not(.hiM)");if(ps){var z=/(\d+) aguinaldo/.exec(ps.textContent);pe=z?+z[1]:0;A.appendChild(lado(icPin(),"Posadas",function(){N.go("posadas")},pe||0))}}catch(e){warn(e)}
  if(N.TEMPORADA&&N.TEMPORADA.texto&&N.TEMPORADA.texto())A.appendChild(lado("rosca","La Rosca",function(){N.go("estelar")},0));
  A.appendChild(lado("cal","Reto",function(){N.go("diario")},L.reto?"HOY":0,"am"));
  if(L.cap)B.appendChild(lado("gacha","Gratis",function(){PO.ut="gacha";N.go("gacha")},1,"ve"));if(L.regalo)B.appendChild(lado("regalo","Regalo",function(){PO.ut="tienda";N.go("tienda")},1,"ve"));B.appendChild(lado("pase","Pase",function(){PO.ut="pase";N.go("pase")},L.pase||0))}
 /* en medio: tu héroe en la azotea */
 var sp=h("button","hmS");sp.type="button";sp.appendChild(h("span","vspot"));sp.setAttribute("aria-label","Tu héroe: "+CH.D[S.sel].n+". Toca para cambiarlo");sp.onclick=function(){SFX.play("elegir");N.go("heroes")};w.appendChild(sp);
 var tt="";try{tt=N.SHOP&&S.title?N.SHOP.titleName(S.title):""}catch(e){}var nm=h("div","hmN");nm.appendChild(h("b",null,CH.D[S.sel].n));nm.appendChild(h("span",null,tt?"«"+tt+"»":N.hero(S.sel).r));w.appendChild(nm);
 /* abajo: jugar */
 var P=h("div","hmP vwall");w.appendChild(P);var co=V.querySelector(".tl.cont"),dx=V.querySelector(".contx"),sala=N.NET&&N.NET.rj,i=M.min(S.lastStage||0,N.STAGES.length-1),s0=N.STAGES[i],ga=S.beat[s0.id];
 var zo=btn("","zona",function(){if(co)return;N.go(sala?"amigos":"prep")}),th=co&&S.run&&N.STAGES[S.run.stage]?S.run.stage:i;try{zo.appendChild(U.stageThumb(th,96))}catch(e){warn(e)}var zt=h("span","zt");zo.appendChild(zt);
 if(co){zt.appendChild(h("small",null,"Partida a medias"));zt.appendChild(h("b",null,N.STAGES[th].n));zt.appendChild(h("em",null,dice(V,".tl.cont").split(" · ").filter(function(q,k){return k!==1}).join(" · ")))}
 else{zt.appendChild(h("small",null,sala?"Sala "+N.NET.code:s0.secret?"Invitado":"Zona "+N.NUM(i)+(ga?" · ganada":"")));zt.appendChild(h("b",null,s0.n));zt.appendChild(h("em",null,"Jefe: "+N.NOM(s0.bn)));zo.appendChild(h("span","zc","Cambiar"))}
 if(co){var ds=h("span","zc zx","Descartar");ds.setAttribute("role","button");ds.tabIndex=0;ds.onclick=function(e){e.stopPropagation();dx&&dx.click();setTimeout(function(){if(N.scr==="menu")U.show("menu")},60)};zo.appendChild(ds)}
 P.appendChild(zo);
 var J=btn("<b>"+(co?"CONTINUAR":sala?"IR A LA SALA":"JUGAR")+"</b>","jugar",function(){if(co)co.click();else N.PULE?N.PULE.jugar():N.go("prep")});P.appendChild(J);
 if(!nuevo||sala){var d2=h("div","hm2");P.appendChild(d2);var am=btn("","hmb am",function(){N.go("amigos")});am.appendChild(ico("amigos"));am.appendChild(h("span",null,"Con amigos"));d2.appendChild(am);var cl=btn("","hmb",function(){N.go("tabla")});cl.appendChild(ico("logros"));cl.appendChild(h("span",null,"Clasificatoria"));d2.appendChild(cl)}
 pinta();pista(w)};
/* después de las primeras partidas: una sola seña a la vez */
function pista(w){try{var s=seen(),st=N.S.st;if(!st.runs||st.runs>12)return;var q=!s.m_taller&&(N.S.chips||0)>=60?["m_taller",BT.taller,"Gasta aquí tus chips: te hacen más fuerte para siempre"]:!s.m_amigos&&st.runs>=2?["m_amigos",w.querySelector(".hmb.am"),"Juega con tus cuates: les mandas el enlace y listo"]:null;if(!q||!q[1])return;s[q[0]]=1;N.save();
 setTimeout(function(){if(N.scr!=="menu"||D.querySelector(".newsov"))return;q[1].classList.add("mira");var g=h("div","guiaM",q[2]);q[1].appendChild(g);setTimeout(function(){q[1].classList.remove("mira");g.remove()},9000)},900)}catch(e){warn(e)}}

/* ================= CARTELERA: cada forma de jugar es un cartel pegado en la barda ================= */
var RY={};function u32(c){var n=parseInt(c.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0}
/* rayos que giran: el ángulo de cada punto se calcula una vez y después solo se pinta */
function rayos(g,W,H,a,b,cx,cy,t,n){n=n||9;var k=W+"|"+H+"|"+rd(cx)+"|"+rd(cy)+"|"+n,r=RY[k];if(!r){r=RY[k]={A:new Float32Array(W*H),im:g.createImageData(W,H)};for(var y=0,i=0;y<H;y++)for(var x=0;x<W;x++,i++)r.A[i]=(M.atan2(y-cy,x-cx)/TAU+1)*n*2;r.p=new Uint32Array(r.im.data.buffer)}var A=r.A,p=r.p,c1=u32(a),c2=u32(b),q=((t%2)+2)%2;for(var z=A.length;z--;)p[z]=(A[z]+q|0)&1?c2:c1;g.putImageData(r.im,0,0)}
var BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function trama(g,x0,y0,w,q,c,sube){g.fillStyle=c;for(var y=0;y<q;y++)for(var x=0;x<w;x++)if((sube?y/q:1-y/q)*16>BAY[(x&3)+(y&3)*4]+.5)g.fillRect(x0+x,y0+y,1,1)}
function piso(g,W,H,y,c1,c2){g.fillStyle=c1;g.fillRect(0,y,W,H-y);g.fillStyle=c2;g.fillRect(0,y,W,1)}
function heroeEn(g,id,an,x,y,t,vol){N.SPR_BIG=1;var im=null;try{var q=N.sprAnim&&N.sprHas&&N.sprHas(id)&&N.sprAnim(id,an),f=q&&q.cyc?F(t*q.n/q.cyc)%q.n:F(t*8)%8;im=N.heroF(id,an,f)}catch(e){warn(e)}finally{N.SPR_BIG=0}if(!im)return;g.fillStyle="rgba(7,5,14,.45)";g.fillRect(x-14,y-1,28,3);g.fillRect(x-10,y+2,20,1);if(vol){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(im,-rd(im.width/2),y+1-im.height);g.restore()}else g.drawImage(im,rd(x-im.width/2),y+1-im.height)}
var RJ={};function jefeEn(g,id,s,x,y,osc){var k=id+s+(osc||"");if(!RJ[k]){try{RJ[k]=N.retratoJefe(id,s)||cv(1,1);if(osc)RJ[k]=N.flashF(RJ[k],"ct"+k,osc)}catch(e){warn(e);RJ[k]=cv(1,1)}}var c=RJ[k];g.drawImage(c,rd(x-c.width/2),rd(y-c.height))}
function icoEn(g,k,x,y){var c=N.icoM&&N.icoM(k);if(c)g.drawImage(c,rd(x),rd(y))}
function mapa(g,i,W,H,c){try{var t=N.MAP.thumb(i,160);g.imageSmoothingEnabled=false;var k=M.max(W/t.width,H/t.height);g.drawImage(t,rd((W-t.width*k)/2),rd((H-t.height*k)/2),rd(t.width*k),rd(t.height*k))}catch(e){}if(c){g.fillStyle=c;g.fillRect(0,0,W,H)}}
function carteles(V){var S=N.S,L=listo(),dy=N.X.daily(),d=new Date(),J=[],TE=N.TEMPORADA&&N.TEMPORADA.texto?N.TEMPORADA.texto():"";
 J.push({id:"diario",go:"diario",n:"Reto diario",d:CH.D[dy.hero].n+" en "+N.STAGES[dy.stage].n,s:L.reto?"Hoy":"Hecho",sc:L.reto?"am":"ve",c:"#d93a4c",f:function(g,W,H,t){mapa(g,dy.stage,W,H,"rgba(120,20,60,.42)");trama(g,0,H-34,W,34,"#2a0a26",1);heroeEn(g,dy.hero,"idle",W*.42,H-8,t);var x=W-30,y=H-34;g.fillStyle="#07050e";g.fillRect(x-1,y-1,26,28);g.fillStyle="#fff2d8";g.fillRect(x,y,24,26);g.fillStyle="#d93a4c";g.fillRect(x,y,24,8);g.fillStyle="#ffd9b0";g.fillRect(x+4,y-3,2,5);g.fillRect(x+18,y-3,2,5);if(typeof ST!=="undefined")try{var q=String(d.getDate());g.save();g.translate(x+(q.length>1?5:9),y+11);g.scale(2,2);ST.txt(g,q,0,0,"#2a0a26");g.restore()}catch(e){}}});
 J.push({id:"historias",go:"historias",n:"Historias",d:"Tres capítulos por héroe",s:dice(V,".posaB.hiM:not(.ctM):not(.esM)").replace(/^Llevas /,"").replace("Vive 3 capítulos con cada héroe","Nuevo").replace(" capítulos",""),c:"#8d57d6",f:function(g,W,H,t){g.fillStyle="#1d1140";g.fillRect(0,0,W,H);var a=["nova","kumo","lupe"],k=N.HISTORIAS&&N.HISTORIAS.retrato||null,p=[[4,4,W*.56,H*.55,"#5a2a9a"],[W*.62,4,W*.34,H*.38,"#a03a8a"],[W*.62,H*.45,W*.34,H*.5,"#2a6a9a"],[4,H*.62,W*.56,H*.33,"#c4602a"]];p.forEach(function(q,i){var x=rd(q[0]),y=rd(q[1]),w=rd(q[2]),z=rd(q[3]);g.fillStyle="#07050e";g.fillRect(x-1,y-1,w+2,z+2);g.fillStyle="#fff2d8";g.fillRect(x,y,w,z);g.save();g.beginPath();g.rect(x+1,y+1,w-2,z-2);g.clip();g.fillStyle=q[4];g.fillRect(x,y,w,z);trama(g,x,y,w,F(z*.6),"rgba(255,255,255,.14)");if(i<3)heroeEn(g,a[i],i===1?"idle":"idle",x+w/2,y+z+[18,26,12][i],t+i);else{g.fillStyle="#07050e";g.fillRect(x+6,y+6,w-12,1);g.fillRect(x+6,y+10,w-20,1);g.fillRect(x+6,y+14,w-14,1)}g.restore()})}});
 J.push({id:"contratos",go:"contratos",n:"Contratos",d:"Dos minutos y una regla rara",s:dice(V,".ctM").replace(/^Hoy paga doble.*/,"Paga doble").replace(" estrellas"," ★"),sc:/doble/.test(dice(V,".ctM"))?"am":"",c:"#1f8fae",f:function(g,W,H,t){rayos(g,W,H,"#14506e","#1b6586",W/2,H*.55,t*.12,10);trama(g,0,H-26,W,26,"#0a2236",1);var x=rd(W/2-21),y=10+rd(M.sin(t*1.3));g.fillStyle="#07050e";g.fillRect(x-1,y-1,44,58);g.fillStyle="#fff2d8";g.fillRect(x,y,42,56);g.fillStyle="#d8bf94";g.fillRect(x,y+53,42,3);g.fillStyle="#8a7a94";[8,13,18,28,33].forEach(function(q,i){g.fillRect(x+6,y+q,i%2?26:30,1)});g.fillStyle="#d93a4c";g.fillRect(x+6,y+4,18,2);var sx=x+27,sy=y+42;for(var r=0;r<20;r++){var a=r/20*TAU;g.fillStyle="#d93a4c";g.fillRect(rd(sx+M.cos(a)*8),rd(sy+M.sin(a)*8),2,2)}g.fillRect(sx-4,sy,10,2);g.fillStyle="#1b1542";g.fillRect(x+6,y+44,12,1);g.fillRect(x+8,y+42,3,3);icoEn(g,"club",x+34,y+30)}});
 J.push({id:"estelar",go:"estelar",n:TE?"La Rosca Mayor":"Función Estelar",d:TE?"Jefe de temporada y estrellas":"Tres estrellas invitadas",s:TE?(/Quedan [^:]*/.exec(TE)||["Temporada"])[0]:dice(V,".esM").replace(/ te esperan$/,""),sc:TE?"am":"",c:"#d99a1e",f:function(g,W,H,t){rayos(g,W,H,"#c4303c","#e8543a",W/2,H*.52,-t*.16,11);jefeEn(g,TE?"rosca":"badbuncio",72,W/2,H-6+rd(M.sin(t*2)));for(var x=2;x<W;x+=7){g.fillStyle=(F(t*4)+F(x/7))%2?"#fff1a8":"#a8501e";g.fillRect(x,3,3,3);g.fillRect(x,H-6,3,3)}}});
 if(V.querySelector(".posaB:not(.hiM)"))J.push({id:"posadas",go:"posadas",n:"Posadas Neón",d:"Rompe la piñata · hasta el 6",s:dice(V,".posaB:not(.hiM)").replace(/^Llevas (\d) de 9.*/,"$1 de 9").replace(/¡Tienes (\d+) aguinaldos?.*/,"$1 por recoger").replace("¡Novena completa!","Completa"),c:"#2f9a62",f:function(g,W,H,t){g.fillStyle="#122a44";g.fillRect(0,0,W,H);trama(g,0,0,W,H*.7,"#0a1830");for(var i=0;i<16;i++)if(M.sin(t*2+i*2)>-.3){g.fillStyle="#dff3ff";g.fillRect((i*37)%W,(i*23)%rd(H*.6),1,1)}var s=M.sin(t*1.5)*6;g.strokeStyle="#c9a26a";g.lineWidth=1;g.beginPath();g.moveTo(rd(W/2)+.5,0);g.lineTo(rd(W/2+s)+.5,16);g.stroke();try{var p=N.POSADAS._pin?N.POSADAS._pin(7,F(t*5)%8):null;if(p)g.drawImage(p,rd(W/2-p.width/2+s),-6);else icoEn(g,"loteria",W/2-10,20)}catch(e){}piso(g,W,H,H-9,"#1a1236","#5a4aa0");for(i=0;i<5;i++){var x=8+i*((W-16)/4)|0;g.fillStyle="#fff2d8";g.fillRect(x-1,H-15,3,7);g.fillStyle=F(t*9+i)%3?"#ffd05a":"#ff8a3a";g.fillRect(x,H-18-(F(t*7+i)%2),1,3)}}});
 J.push({id:"alhilo",go:"alhilo",n:"Jefes al hilo",d:"Todos los jefes, sin descanso",s:(/· (.*)$/.exec((V.querySelector(".hlM")||{}).textContent||"")||["","Récord: —"])[1],c:"#b8324a",f:function(g,W,H,t){g.fillStyle="#2a0f24";g.fillRect(0,0,W,H);trama(g,0,H*.35,W,H*.65,"#5a1636",1);jefeEn(g,"catrina",56,W*.2,H-14,"#4a1a3a");jefeEn(g,"axolote",56,W*.8,H-14,"#4a1a3a");jefeEn(g,"bache",72,W/2,H-8+rd(M.sin(t*2)));piso(g,W,H,H-6,"#140818","#8a2a4a");for(var x=3;x<W;x+=9){g.fillStyle="#fff2d8";g.fillRect(x-(F(t*8)%9),1,5,4);g.fillRect(x-(F(t*8)%9),H-5,5,4)}}});
 J.push({id:"tabla",go:"tabla",n:"Clasificatoria",d:"Misma zona y reglas para todos",s:dice(V,".tabB").replace("Clasificatoria","Esta semana"),c:"#c4358f",f:function(g,W,H,t){rayos(g,W,H,"#4a1450","#5e1c62",W/2,H*.4,t*.1,12);var b=H-6;[[W*.5-13,34,"#ffd05a","#b8791c"],[W*.5-39,22,"#cfd6ee","#7a83a8"],[W*.5+13,16,"#e0935a","#8a4a24"]].forEach(function(q){g.fillStyle="#07050e";g.fillRect(rd(q[0])-1,b-q[1]-1,28,q[1]+2);g.fillStyle=q[3];g.fillRect(rd(q[0]),b-q[1],26,q[1]);g.fillStyle=q[2];g.fillRect(rd(q[0]),b-q[1],26,5)});var c=N.icoM&&N.icoM("logros");if(c){g.save();g.imageSmoothingEnabled=false;g.drawImage(c,rd(W/2-20),b-34-42+rd(M.sin(t*2)*1),40,40);g.restore()}}});
 J.push({id:"amigos",go:"amigos",n:"Con amigos",d:"La misma partida, de 2 a 4",s:N.NET&&N.NET.rj?"Sala "+N.NET.code:"En línea",sc:N.NET&&N.NET.rj?"ve":"",c:"#1fa0b8",f:function(g,W,H,t){g.fillStyle="#1a1248";g.fillRect(0,0,W,H);trama(g,0,0,W,H*.8,"#3a1a6a",1);for(var i=0;i<9;i++){g.fillStyle="#0e0a2a";var a=8+((i*13)%17);g.fillRect(i*(W/8)-4,H-24-a,rd(W/8)-1,a+20);g.fillStyle=(i+F(t))%3?"#ffd05a":"#4fe6f7";g.fillRect(i*(W/8),H-20-a,2,2)}piso(g,W,H,H-9,"#241a52","#6a56b8");heroeEn(g,"nova","idle",W*.32,H-6,t);heroeEn(g,"volt","idle",W*.7,H-6,t+.6,1)}});
 return J}
SCR.cartel=function(u){SFX.music("menu");var V=viejo(),w=h("div","ctl");u.appendChild(w);w.appendChild(h("h1",null,"Cartelera"));var G=h("div","ctlG");w.appendChild(G);var A=[];
 carteles(V).forEach(function(q,i){var b=btn("","poster",function(){N.go(q.go)});b.style.setProperty("--pc",q.c);b.style.setProperty("--gi",[-.5,.4,.3,-.4][i%4]+"deg");var c=cv(10,10);b.appendChild(c);var t=h("span","poT");t.appendChild(h("b",null,q.n));t.appendChild(h("em",null,q.d));b.appendChild(t);if(q.s){var e=h("i","poS"+(q.sc?" "+q.sc:""));e.textContent=q.s;b.appendChild(e)}b.setAttribute("aria-label",q.n+". "+q.d+(q.s?". "+q.s:""));G.appendChild(b);A.push([c,q])});
 function mide(){A.forEach(function(a){var c=a[0],W=F(c.parentNode.clientWidth/2)-6,H=rd(W*.86);if(W>20&&(c.width!==W||c.height!==H)){c.width=W;c.height=H;c.style.width=W*2+"px";c.style.height=H*2+"px"}})}
 var fr=0;(function dib(){if(!w.isConnected)return;requestAnimationFrame(dib);if(fr++%6)return;if(fr%60===1)mide();var t=performance.now()/1000,a=A[F(fr/6)%A.length],ui=D.getElementById("ui"),vh=innerHeight;/* cada vuelta se repintan solo los carteles que se ven */A.forEach(function(q,i){if((F(fr/6)+i)%2&&q[2])return;var r=q[0].getBoundingClientRect();if(r.bottom<0||r.top>vh)return;q[2]=1;var g=q[0].getContext("2d");g.imageSmoothingEnabled=false;try{q[1].f(g,q[0].width,q[0].height,t)}catch(e){warn(e)}})})();
 var bk=U.back("menu");w.appendChild(bk)};

/* ================= MÁS ================= */
SCR.mas=function(u){SFX.music("menu");var V=viejo(),S=N.S,w=h("div","mas");u.appendChild(w);w.appendChild(h("h1",null,"Más"));
 function gr(t,L){L=L.filter(Boolean);if(!L.length)return;w.appendChild(h("h3",null,t));var g=h("div","masG");w.appendChild(g);L.forEach(function(q){var b=btn("","masB",q[3]);b.appendChild(typeof q[0]==="string"?ico(q[0]):q[0]);var s=h("span");s.appendChild(h("b",null,q[1]));if(q[2])s.appendChild(h("em",null,q[2]));b.appendChild(s);if(q[4])b.appendChild(globo(q[4],q[5]));b.appendChild(h("i","fle"));g.appendChild(b)})}
 function ir(s){return function(){N.go(s)}}var cc=N.CODEX.count(),lt=N.LOT?N.LOT.S():null,ins=V.querySelector(".instb"),pa=N.PARCHE&&N.PARCHE.v;
 gr("Lo tuyo",[["heroe","Perfil","Tu tarjeta y tu avance guardado",ir("perfil")],["logros","Logros",Object.keys(S.ach).length+" de "+N.ACH.length,ir("logros")],["codice","Álbum","Colecciones con premio",ir("album")]]);
 gr("El barrio",[["codice","Códice",cc.a+" de "+cc.t+" descubiertos",ir("codice")],["objetos","Biblia de objetos","Armas, evoluciones y pasivas",ir("objetos")],["loteria","Lotería",lt?Object.keys(lt.mk).length+" de 16 en tu tabla":"Tu tabla",ir("loteria")],N.SEC.secrets()>=3?["club","Club de Poesía","Algo cambió aquí…",ir("club")]:null]);
 gr("El juego",[["opc","Opciones","Sonido, gráficos y controles",ir("opciones")],["taller","Notas del parche",pa?"Parche "+pa:"",function(){S.parV=pa;N.save();N.go("parche")},S.parV!==pa?"nuevo":0,"am"],["aviso","Novedades","Lo último que llegó",function(){N.novedades?N.novedades():N.go("parche")}],ins?["instala","Ponlo en tu inicio","Ábrelo como cualquier app",function(){ins.click()}]:null,["cred","Créditos","Quién lo hizo",ir("creditos")],N.CLOUD&&N.CLOUD.isDev()?["dev","Taller del desarrollador",N.sandbox?"Prueba encendida":"Solo tú",ir("dev")]:null,N.PRUEBAS?["dev","Panel de pruebas","Todo abierto",ir("pruebas")]:null]);
 w.appendChild(U.back("menu"))};

/* ================= CRÉDITOS ================= */
SCR.creditos=function(u){var w=h("div","cre");u.appendChild(w);w.appendChild(h("h1",null,"Créditos"));var c=cv(150,64),t0=performance.now();c.className="creL";w.appendChild(c);
 [["Idea y dirección","Samuel Prado"],["Dibujo, animación, música y código","Hecho punto por punto, con su propio motor"],["Personajes inspirados en","Pomeo, el gato de Samuel. Badbuncio y MiaWhikini, con permiso de quienes los inspiran"],["Pruebas","Saúl y los amigos de siempre"],["Letra","Basada en Jersey, de The Soft Type Project (licencia libre OFL)"],["Gracias por jugar","Mi hogar es tu hogar ✦"]].forEach(function(q){var d=h("div","creI");d.appendChild(h("small",null,q[0]));d.appendChild(h("b",null,q[1]));w.appendChild(d)});w.appendChild(U.back("mas"));
 (function pi(){if(!c.isConnected)return;requestAnimationFrame(pi);var g=c.getContext("2d");g.clearRect(0,0,150,64);if(N.LETRERO)N.LETRERO(g,75,24,1,null,performance.now()/1000,(performance.now()-t0)/1200)})()};

/* ================= VOLVER: regresa a donde estabas, no siempre a la portada ================= */
var PILA=[],VUELVE=0,FUERA={game:1,boot:1,splash:1,title:1},oGo=N.go;
N.go=function(scr,fn){if(N.busy)return oGo.apply(this,arguments);var de=N.scr;if(VUELVE){VUELVE=0;var d=PILA.pop();while(d&&(d===de||FUERA[d]))d=PILA.pop();if(scr==="menu"&&d)scr=d}else if(scr==="menu"||U.BAR.raiz[scr]||FUERA[scr])PILA=[];else if(!FUERA[de]&&de!==scr){var i=PILA.indexOf(scr);if(i>=0)PILA=PILA.slice(0,i);else PILA.push(de);if(PILA.length>8)PILA.shift()}return oGo.call(this,scr,fn)};
var oGB=U.goBack;U.goBack=function(){VUELVE=1;try{oGB()}finally{setTimeout(function(){VUELVE=0},0)}};

/* ================= TIENDA: tres mostradores juntos ================= */
["gacha","tienda","pase"].forEach(function(k){var o=SCR[k];if(!o)return;SCR[k]=function(u){PO.ut=k;var r=o.apply(this,arguments);try{if(!u.querySelector(".mostr")){var L=listo(),s=h("div","seg mostr");[["gacha","Cápsulas",L.cap],["tienda","Tienda",L.regalo],["pase","Pase",L.pase]].forEach(function(q){var b=btn(q[1],k===q[0]?"on":"",function(){if(k!==q[0])N.go(q[0])});if(q[2]&&k!==q[0])b.appendChild(globo(q[2]===true?true:q[2]));s.appendChild(b)});var ro=u.firstElementChild;ro.insertBefore(s,ro.firstChild)}}catch(e){warn(e)}return r};for(var z in o)SCR[k][z]=o[z]});
})(N);
