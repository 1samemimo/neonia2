/* NEONIA · Menús 4.0
   · Barra fija arriba en TODAS las pantallas: Volver siempre visible, ícono, título y chips.
   · Volver también con Esc, con el gesto desde la orilla y (en la versión web) con el botón Atrás del teléfono.
   · Íconos pixel propios en lugar de los emojis de cada teléfono.
   · Pestañas que se deslizan, títulos con guía de color por sección y logros con filtros. */
(function(N){"use strict";
var U=N.UI;if(!U||!U.SCR)return;var h=U.h,SCR=U.SCR,UI=document.getElementById("ui"),OV=document.getElementById("ov");
/* ---------- íconos 12×12 dibujados a mano ---------- */
var PAL={k:"#1b1230",w:"#ffffff",l:"#cfc6ff",g:"#8a82b8",d:"#4a4270",y:"#ffd23c",t:"#c08a10",o:"#ff8a1f",r:"#ff3d5a",u:"#8a1f3c",m:"#ff4fd8",z:"#9a2a86",p:"#b07aff",c:"#2cf5ff",b:"#2a7ae0",e:"#3dff7a",n:"#1f9e5a",s:"#f0b890",h:"#a0643a"};
var D={
lock:["....kkkk....","...kllllk...","..klk..klk..","..klk..klk..",".kkkkkkkkkk.",".kyyyyyyyyk.",".kywykkyyyk.",".kyyykkyyyk.",".kyyyykyyyk.",".kttttttttk.",".kkkkkkkkkk."],
ticket:["","kkkkkkkkkkkk","kmmmmmkmmmmk","kmwwwmkmyymk",".kmmmmkmmmk.",".kmwwmkmmmk.","kmmmmmkmyymk","kzzzzzkzzzzk","kkkkkkkkkkkk"],
flask:["...kkkkk....","....klk.....","....klk.....","....klk.....","...klllk....","..kleeelk...",".kleeeeelk..",".keeweeeek..",".keeeeweek..",".knnnnnnnk..","..kkkkkkk..."],
nocure:["","..kkk..kkk..",".krrrkkrrrk.","krwrrkrrrrrk","krrrrrkrrrrk","krrrrkrrrruk",".krrrrkrruk.","..krrkrruk..","...krrkuk...","....kruk....",".....kk....."],
bug:["..k......k..","...k....k...","....kkkk....","...keeeek...","k..kekkek..k",".kkeeeeeekk.","...knnnnk...",".kkeeeeeekk.","k..knnnnk..k","..kkeeeekk..",".k..kkkk..k."],
fire:[".....kk.....","....kok.....","...kook.k...","..kooyokok..","..koyyyook..",".kooywyyook.",".koyywwyyok.",".koywwwwyok.",".krywwwwyrk.","..krryyrrk..","...kkkkkk..."],
gift:["...kk..kk...","..kyykkyyk..","...kkyykk...",".kkkkkkkkkk.",".kmmmyymmmk.",".kkkkkkkkkk.","..kmmyymmk..","..kmmyymmk..","..kmmyymmk..","..kzzttzzk..","..kkkkkkkk.."],
trail:["","","..cc....cc..",".cwwc..cwwc.","cw..wccw..wc","c....cc....c","","..mm....mm..",".m..m..m..m.","m....mm....m"],
xp:["....c.......","....c.......","...cwc......",".ccwwwcc....","...cwc......","....c...y...","....c...y...",".......ywy..","..m...ywwwy.",".mwm...ywy..","..m.....y..."],
shield:["",".kkkkkkkkkk.",".kccccbbbbk.",".kcwwcbbbbk.",".kcwccbbbbk.",".kccccbbbbk.",".kccccbbbbk.","..kcccbbbk..","..kcccbbbk..","...kccbbk...","....kkkk...."],
revive:["","..kkk..kkk..",".kmmmkkmmmk.","kmwwmmmmmmmk","kmwmmwwmmmmk","kmmmwwwwmmzk",".kmmmwwmmzk.","..kmmmmmzk..","...kmmmzk...","....kmzk....",".....kk....."],
magnet:["","kkkk....kkkk","kwwk....kwwk","kkkk....kkkk","krrk....krrk","krrk....krrk","krrk....krrk","krrrk..krrrk",".krrrkkrrrk.","..kuuuuuuk..","...kkkkkk..."],
brain:["","...kkkkkk...","..kmmkmmmk..",".kmmmkmmkmk.","kmkkmkmkkmmk","kmmmkkkmmkmk","kmkmmkmmkmmk","kmmkkkkkmmzk",".kmmmkmmmzk.","..kzzkzzzk..","...kkkkkk..."],
gem:["","..kkkkkkkk..",".kcwwcccbbk.","kcwwccccbbbk","kkkkkkkkkkkk","kcwccccbbbbk",".kcwcccbbbk.","..kcwccbbk..","...kcwcbk...","....kcbk....",".....kk....."],
wind:["","......www...",".....w...w..","wwwwwwwwww..","","ccccccccccc.","...........c","wwwwwwww..c.","........w...",".......w...."],
crown:["",".k...kk...k.","kyk.kyyk.kyk","kyykkyykkyyk","kyyyyyyyyyyk","kyryyccyyryk","kyyyyyyyyyyk","kttttttttttk","kkkkkkkkkkkk"],
mute:["",".....kk.....","....klk.....","kkkkllk.r..r","klllllk..rr.","klllllk..rr.","klllllk.r..r","kkkkllk.....","....klk.....",".....kk....."],
moon:["....kkkk....","..kkppk.....",".kpwpk......",".kwppk......","kpppk.......","kpppk.......","kppppk....k.",".kppppkkkpk.",".kpppppppzk.","..kkpzzkkk..","....kkk....."],
dagger:["..........kk",".........kwk","........kwlk",".......kwlk.","......kwlk..",".....kwlk...",".kk.kwlk....","..kkylk.....","..kyykk.....",".khhkykk....","khhk.kk.....","kkk........."],
angry:["...kkkkkk...","..krrrrrrk..",".krrrrrrrrk.","krkkrrrrkkrk","krrkkrrkkrrk","krrwkrrkwrrk","krrrrrrrrrrk","krrrkkkkrrrk","kurkrrrrkruk",".kuuuuuuuuk.","..kkkkkkkk.."],
disk:[".kkkkkkkkkk.",".kckllllkck.",".kckllklkck.",".kckllllkck.",".kcckkkkcck.",".kcccccccck.",".kcwwwwwwck.",".kcwddddwck.",".kcwwwwwwck.",".kcwdddwwck.",".kkkkkkkkkk."],
clock:["...kkkkkk...","..kwwwwwwk..",".kwwwkwwwwk.","kwwwwkwwwwwk","kwwwwkwwwwwk","kwwwwkkkkwwk","kwwwwwwwwwwk","kwwwwwwwwwwk",".kwwwwwwwlk.","..kllllllk..","...kkkkkk..."],
coin:["...kkkkkk...","..kyyyyyyk..",".kywwyyyytk.","kywyykkyyytk","kyyykyyyyytk","kyyykyyyyytk","kyyykyyyyytk","kyyyykkyyytk",".kyyyyyyytk.","..kttttttk..","...kkkkkk..."],
tag:["","....kkkkkkkk","...keeeeeeek","..keeeeekkek",".keeeeeekkek","keeweeeeeeek","keeeweeeeenk",".keeeweeenk.","..keeeeenk..","...knnnnk...","....kkkk...."],
paint:["....kkkkk...","..kkssssskk.",".kssrrsccssk","kssrrssccssk","kssssssssssk","ksyysssssmmk","ksyyssskkmmk","kssssskk.kk.",".ksseesk....","..kseessk...","...kkkkk...."],
bolt:["......kkkk..",".....kyyk...","....kyyk....","...kyyk.....","..kyyykkk...","..kyywyyk...","...kkkyyk...","....kyyk....","....kyk.....","...kyk......","...kk......."],
boom:[".k...k...k..",".kok.kk.kok.","..kookokok..","k.kyyyyyokk.","kkoywwwyyok.",".koywwwwyokk","kkoywwwyyok.","..koyywyyok.",".kookyykook.",".kk.kook.kk.","....kk......"],
star:[".....k......","....kyk.....","....kyk.....","kkkkywykkkk.","kyywyyyyyyk.",".kyyyyyyyk..","..kyyyyyk...","..kyyyyyk...",".kyyykyyyk..",".kytk.ktyk..",".kkk...kkk.."],
off:["","..gggggggg..","..g......g..","..g......g..","..g......g..","..g......g..","..g......g..","..g......g..","..g......g..","..gggggggg.."],
ok:["",".........kk.","........keek",".......keek.","......keek..",".kk..keek...","keekkeek....",".keeeek.....","..keek......","...kk......."],
trophy:[".kkkkkkkkkk.",".kyywyyyytk.","kkyywyyyytkk","kykywyyytkyk","kykywyyytkyk",".kkyyyyytkk.","...kyyytk...","....kytk....",".....kk.....","...kkttkk...","...kyyytk...","...kkkkkk..."],
chili:["........kk..",".......knnk.","......knnk..",".....krrrk..","....krwrrk..","....krwrrk..","...krrrruk..","..krrrruk...",".krrrruk....","krrruuk.....","kkkkkk......"],
mail:["","kkkkkkkkkkkk","kwkllllllkwk","kwwkllllkwwk","kwwwkllkwwwk","kwwkwkkwkwwk","kwkwwwwwwkwk","kkwwwwwwwwkk","kkkkkkkkkkkk"],
mic:["....kkkk....","...kmwmmk...","...kmwmmk...","...kmmmmk...","...kkkkkk...",".l.kllllk.l.",".l.klllgk.l.","..l.kkkk.l..","...ll..ll...",".....ll.....","....llll...."],
cloud:["","","....kkkk....","...kwwwwkk..","..kwwwwwwwk.",".kwwwwwwwwwk","kwwwwwwwwwwk","kllllllllllk",".kkkkkkkkkk."],
phone:["..kkkkkkkk..","..kllllllk..","..kbbbbbbk..","..kbcbbmbk..","..kbbcbbbk..","..kbbbccbk..","..kbmbbbbk..","..kbbbbbbk..","..kllkkllk..","..kkkkkkkk.."],
globe:["...kkkkkk...","..kbbebbbk..",".kbeeebbebk.","kbeeebbeeebk","kbbeebbbeebk","kbbbeebbbebk","kbbbeeebbbbk","kbbbeebbbbbk",".kbbebbbeek.","..kbbbbeek..","...kkkkkk..."],
ring:["...kkkkkk...","..krrwwrrk..",".krrkkkkrrk.","krrk....krrk","kwk......kwk","kwk......kwk","krrk....krrk",".krrkkkkrrk.","..krrwwrrk..","...kkkkkk..."],
compass:["...kkkkkk...","..kwwwwwwk..",".kwwwwwrwwk.","kwwwwwrrwwwk","kwwwwrrrwwwk","kwwwwkkwwwwk","kwwwbbbwwwwk","kwwwbbwwwwwk",".kwwbwwwwlk.","..kllllllk..","...kkkkkk..."],
wrench:["........kk..",".......klk.k","......kllkkk","......kllllk","......kllllk",".....kllkkk.","....kllk....","...kllk.....","..kllk......",".kglk.......",".kgk........","..k........."],
camera:["","","...kkkk.....",".kkkllkkkkk.",".kllllllllk.",".klkkkkllrk.",".kkkcckklllk".slice(0,12),".kkcwwckllk.",".kkcwcckllk.",".klkcckklgk.",".kgggkkgggk.",".kkkkkkkkkk."],
skull:["..kkkkkkkk..",".kwwwwwwwwk.",".kwwwwwwwwk.",".kwkkwwkkwk.",".kwkkwwkkwk.",".kwwwkkwwwk.","..kwwwwwwk..","..kwkwkwwk..","..kwkwkwwk..","...kkkkkk..."],
vs:["","kk........kk","kwk......kwk",".kwk....kwk.","..kwk..kwk..","...kwkkwk...","....kwwk....","....kwwk....","...kwkkwk...",".kkyk..kykk.",".khk....khk.","kk........kk"],
clap:["kkkkkkkkkkkk","kwwkkwwkkwwk","kkwwkkwwkkwk","kkkkkkkkkkkk","kllllllllllk","klkkllkkkllk","kllllllllllk","klkkkkllkklk","kllllllllllk","kggggggggggk","kkkkkkkkkkkk"],
vol:["","....kk......","...klk..c...","kkkkllk..c..","klllllk.c.c.","klllllk.c.c.","klllllk.c.c.","kkkkllk.c.c.","...klk...c..","....kk..c..."],
rev:["","...kkkkk....","..keeeeek.kk",".keekkkeekek","keek...keeek","kek...keeeek","kek...kkkkkk","kek.....kk..","keek...keek.",".keekkkeek..","..keeeeek...","...kkkkk...."],
chat:["",".kkkkkkkkkk.","kwwwwwwwwwwk","kwkkwkkwkkwk","kwkkwkkwkkwk","kwwwwwwwwwwk","kllllllllllk",".kklkkkkkkk.","..klk.......","..kk........"],
pin:["...kkkkkk...","..krrrrrrk..",".krrwwwwrrk.",".krwwwwwwrk.",".krwwwwwwrk.",".krrwwwwrrk.","..krrrrrrk..","...krrrrk...","....krrk....",".....kk....."],
mano:["....kkkk....","..kkssksk...",".ksksksksk..",".ksksksksk..",".kssssssskk.",".kssssssksk.","kksssssssk..","ksssssssk...",".ksssssk....","..khhhk.....","...kkk......"],
foco:["...kkkkkk...","..kyyyyyyk..",".kyywyyyytk.",".kywyyyyytk.",".kyyyyyyytk.","..kyyyyytk..","...kyyytk...","...klllgk...","...kgggdk...","....kkkk...."],
chancla:["......kkkk..",".....kmmmmk.","....kmmkkmmk","...kmmkwkmmk","...kmmkwwkmk","..kmmmmkwkmk","..kmmmmmkkmk",".kmmmmmmmmk.",".kzmmmmmmk..",".kzzmmmmk...","..kzzzzk....","...kkkk....."],
jabon:["....cc...c..","...cwwc.....","....cc..cc..","........cc..",".kkkkkkkkkk.","kwwmmmmmmmmk","kwmmmwwmmmzk","kmmmwmmmmmzk","kmmmmwwmmzzk",".kzzzzzzzzk.","..kkkkkkkk.."],
guante:["....kkkkk...","..kkrrrrrkk.",".krrwrrrrrrk",".krwrrrrrrrk","kkrrrrrrrrrk","krkrrrrrrruk","krrkrrrrruuk",".kkrrrrruuk.","...kkkkkkk..","...kwwwwlk..","...kwwwllk..","...kkkkkkk.."],
arena:[".kkkkkkkkkk.",".khhhhhhhhk.","..kwyyyywk..","..kwyyyylk..","...kwyylk...","....kylk....","....kylk....","...kwylwk...","..kwwyylwk..","..kwyyyylk..",".khhhhhhhhk.",".kkkkkkkkkk."],
piedra:["...kkkkkk...","..klllllgk..",".kllkkllkgk.",".klklllklgk.",".kllkllkllgk","klkwkkkwklgk","kllkllllkggk","klllkkklllgk","kglllllllgdk",".kglkkkklgdk","..kggggggdk.","...kkkkkkk.."],
dado:["","..kkkkkkkk..",".kwwwwwwwwk.","kwwrwwwwrwlk","kwwwwwwwwwlk","kwwwwrwwwwlk","kwwwwwwwwwlk","kwwrwwwwrwlk","kwwwwwwwwwlk",".klllllllgk.","..kkkkkkkk.."],
masc:["","kkkk....kkkk","kyyykkkkrrrk","kykykrrkrkrk","kyyyyrrrrrrk","kykkyrrrkkrk",".kyyyrrkrrk.","..kkykrrrk..","....k.kkk..."],
nota:["..kkkkkkkk..",".kffffffffk.".replace(/f/g,"s"),".kskkkkkksk.",".kssssssssk.",".kskkkkkssk.",".kssssssssk.",".kskkkkkksk.",".kssssrrssk.",".kssssrrssk.",".khhhhhhhhk.","..kkkkkkkk.."],
dna:[".cc......mm.","..cc....mm..","...clllm....","....cmm.....","....mcc.....","...mlllc....","..mm....cc..",".mm......cc.",".mlllllllc..","..mm....cc..","...mm..cc..."]};
var MAP={"🔒":"lock","🎟":"ticket","🎫":"ticket","🧪":"flask","🥀":"nocure","🐜":"bug","🔥":"fire","🎁":"gift","〰":"trail","✨":"xp","🛡":"shield","💖":"revive","🧲":"magnet","🧠":"brain","💎":"gem","💨":"wind","👑":"crown","🔇":"mute","🌑":"moon","🗡":"dagger","😡":"angry","💾":"disk","🕛":"clock","🪙":"coin","💰":"coin","◎":"coin","🏷":"tag","🎨":"paint","⚡":"bolt","💥":"boom","💫":"star","⭐":"star","🌟":"star","📸":"camera","💀":"skull","⬜":"off","✅":"ok","🏆":"trophy","🌶":"chili","📨":"mail","🎙":"mic","☁":"cloud","📱":"phone","📲":"phone","🌐":"globe","🛟":"ring","🧬":"dna","🧭":"compass","🛠":"wrench","🎬":"clap","🎥":"clap","🎞":"clap","📷":"camera","🔊":"vol","🎧":"vol","🔁":"rev","💬":"chat","📍":"pin","👋":"mano","🙌":"mano","🤝":"mano","💡":"foco","👡":"chancla","🧼":"jabon","🥊":"guante","⏳":"arena","🗿":"piedra","⚔":"vs","🎲":"dado","🎭":"masc","📜":"nota","🦸":"star","📺":"phone","🍟":"gift","🕹":"disk","💚":"revive","🏟":"trophy"};
var RX=new RegExp("("+Object.keys(MAP).join("|")+")\uFE0F?","gu"),SRC={};
function pix(id){if(SRC[id])return SRC[id];var c=document.createElement("canvas");c.width=c.height=12;var g=c.getContext("2d"),m=D[id];for(var y=0;y<m.length;y++)for(var x=0;x<m[y].length;x++){var q=PAL[m[y][x]];if(q){g.fillStyle=q;g.fillRect(x,y,1,1)}}return SRC[id]=c}
function pxe(id,k,al){var c=document.createElement("canvas");c.className="pxe";c.width=c.height=12;c.getContext("2d").drawImage(pix(id),0,0);c.style.width=c.style.height=12*k+"px";if(al){c.setAttribute("role","img");c.setAttribute("aria-label",al)}else c.setAttribute("aria-hidden","true");return c}
U.pxe=pxe;
var SKIP={SCRIPT:1,STYLE:1,INPUT:1,TEXTAREA:1};
function emojify(root){if(!root||root.nodeType!==1&&root.nodeType!==3)return;var L=[],w;if(root.nodeType===3)L.push(root);else{if(SKIP[root.tagName]||root.closest(".chatl,.nopx"))return;w=document.createTreeWalker(root,4);var t;while(t=w.nextNode())L.push(t)}
 L.forEach(function(t){var v=t.nodeValue;if(!v)return;RX.lastIndex=0;if(!RX.test(v))return;var p=t.parentNode;if(!p||SKIP[p.tagName])return;var fs=parseFloat(getComputedStyle(p).fontSize)||14,k=Math.max(1,Math.round(fs/12)),f=document.createDocumentFragment(),i=0;
  v.replace(RX,function(a,b,at){if(at>i)f.appendChild(document.createTextNode(v.slice(i,at)));f.appendChild(pxe(MAP[b],k));i=at+a.length;return a});if(i<v.length)f.appendChild(document.createTextNode(v.slice(i)));p.replaceChild(f,t)})}
U.emojify=emojify;if(N.TOAST_U)N.TOAST_U.emojify=emojify;
/* ---------- barra de arriba ---------- */
var INFO={prep:["play","#2cf5ff"],estelar:["logros","#ffc62e"],tabla:["logros","#ff4fd8"],posadas:["cal","#ffd23c"],parche:["taller","#3dff7a"],historias:["codice","#ff4fd8"],alhilo:["logros","#ff5a6a"],heroes:["heroe","#2cf5ff"],taller:["taller","#ff9f3c"],logros:["logros","#ffd23c"],amigos:["amigos","#ff4fd8"],club:["club","#ff8fc0"],opciones:["opc","#a59cd0"],perfil:["heroe","#2cf5ff"],creditos:["cred","#ff4f7a"],codice:["codice","#8f84ff"],diario:["cal","#ff4f5e"],tienda:["tienda","#ffd23c"],pase:["pase","#b07aff"],gacha:["gacha","#ff4fd8"],album:["codice","#ffd23c"],dev:["dev","#ff9f3c"],objetos:["objetos","#3dff7a"],loteria:["loteria","#ff8a1f"],pruebas:["dev","#3dff7a"]};
var NAME={perfil:"Perfil",estelar:"Función Estelar",tabla:"Clasificatoria",posadas:"Posadas Neón",parche:"Notas del parche",historias:"Historias",alhilo:"Jefes al hilo",gacha:"Cápsulas",album:"Álbum",creditos:"Créditos",dev:"Taller del desarrollador",amigos:"Con amigos"};
INFO.cartel=["cartel","#ff6b7a"];INFO.mas=["mas","#b9afde"];INFO.contratos=["cartel","#ff6b7a"];NAME.cartel="Cartelera";NAME.mas="Más";NAME.contratos="Contratos";U.BAR={INFO:INFO,NAME:NAME,raiz:{}};
var bar=h("header","tbar");bar.id="tbar";bar.hidden=true;
var bk=h("button","tbk");bk.type="button";bk.setAttribute("aria-label","Volver");
(function(){var c=document.createElement("canvas");c.width=9;c.height=9;c.className="tbc";var g=c.getContext("2d"),m=["....kk...","...kwk...","..kwwkkkk",".kwwwwwwk","kwwwwwwwk",".kwwwwwwk","..kwwkkkk","...kwk...","....kk..."];m.forEach(function(r,y){for(var x=0;x<9;x++){var q=PAL[r[x]];if(q){g.fillStyle=q;g.fillRect(x,y,1,1)}}});bk.appendChild(c)})();
bk.appendChild(h("span",null,"Volver"));var tt=h("div","tbt"),tr=h("div","tbr"),tl=h("i","tbl");bar.appendChild(bk);bar.appendChild(tt);bar.appendChild(tr);bar.appendChild(tl);document.body.appendChild(bar);
function goBack(){var b=UI.querySelector("[data-back]")||UI.querySelector(".back");if(b)b.click();else if(!N.busy){SFX.play("atras");N.go("menu")}}
bk.addEventListener("click",function(){SFX.play("atras");U.goBack()});
U.goBack=goBack;
var up=h("button","tup","");up.type="button";up.setAttribute("aria-label","Subir al inicio");up.hidden=true;up.appendChild(h("b",null,"▲"));document.body.appendChild(up);up.addEventListener("click",function(){SFX.play("mover");UI.scrollTo({top:0,behavior:"smooth"})});
UI.addEventListener("scroll",function(){up.hidden=!(INFO[N.scr]&&UI.scrollTop>UI.clientHeight*1.2)},{passive:true});
var last="";
function decorate(){var s=N.scr,inf=INFO[s],on=!!inf&&!!UI.firstElementChild;document.body.classList.toggle("tb",on);bar.hidden=!on;up.hidden=true;if(!on){last="";document.body.removeAttribute("data-scr");return}
 document.body.dataset.scr=s;document.documentElement.style.setProperty("--ac",inf[1]);
 var t1=UI.querySelector("h1"),sm=t1&&t1.querySelector("small"),nm="";if(t1){var c=t1.cloneNode(true);[].forEach.call(c.querySelectorAll("small"),function(x){x.remove()});nm=c.textContent.trim()}
 tt.innerHTML="";var ic=U.pxIcon(inf[0],40);tt.appendChild(ic);var tx=h("div");tt.appendChild(tx);var b=h("b");b.textContent=NAME[s]||nm||s;b.setAttribute("role","heading");b.setAttribute("aria-level","1");tx.appendChild(b);if(sm){var q=h("small");q.textContent=sm.textContent.trim();tx.appendChild(q)}
 tr.innerHTML="";var tags=UI.querySelectorAll(".shead .chipsTag,.t2head .chipsTag,.heroesS>.chipsTag");[].forEach.call(tags,function(x){tr.appendChild(x)});
 bar.classList.toggle("many",tags.length>1);if(tags.length>1&&innerWidth<=480)[].forEach.call(tags,function(x){if(!x.classList.contains("gtag"))return;x.setAttribute("aria-label",x.textContent.trim());[].forEach.call(x.childNodes,function(q){if(q.nodeType===3)q.nodeValue=q.nodeValue.replace(/\s*(fichas?|estrellitas?)/,"")})});
 bk.hidden=!!U.BAR.raiz[s];bar.classList.toggle("raiz",bk.hidden);
 if(last!==s){last=s;UI.scrollTop=0;bar.classList.remove("in");void bar.offsetWidth;bar.classList.add("in")}
 try{if(s==="logros")logros()}catch(e){console.warn(e)}
 var a=UI.querySelector(".ctabs .on,.worlds .on");if(a&&a.parentNode.scrollWidth>a.parentNode.clientWidth+4)a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.clientWidth/2+a.offsetWidth/2}
/* ---------- logros: resumen y filtros ---------- */
var LF="falta";
function logros(){var g=UI.querySelector(".agrid");if(!g||UI.querySelector(".lgsum"))return;var L=[].slice.call(g.children),got=L.filter(function(x){return x.classList.contains("got")}).length;
 L.forEach(function(x,i){x._i=i;var m=x.textContent.match(/([\d,]+)\s*\/\s*([\d,]+)/);x._p=m?Math.min(1,(+m[1].replace(/,/g,""))/(+m[2].replace(/,/g,"")||1)):0});
 var s=h("div","lgsum","<div><b>"+got+"</b><small>de "+L.length+"</small></div><div class='lgb'><i style='width:"+Math.round(got/L.length*100)+"%'></i></div>"),tabs=h("div","worlds ctabs");
 [["falta","Por lograr",L.length-got],["listo","Logrados",got],["todos","Todos",L.length]].forEach(function(q){var b=U.btn(q[1]+" <small>"+q[2]+"</small>","wt"+(LF===q[0]?" on":""),function(){LF=q[0];[].forEach.call(tabs.children,function(z){z.classList.remove("on")});b.classList.add("on");max=24;fil()});tabs.appendChild(b)});
 var more=U.btn("Ver más","lgm",function(){max+=24;fil()}),none=h("p","lgn"),max=24;
 function fil(){var V=L.filter(function(x){var o=x.classList.contains("got");return LF==="todos"||(LF==="listo")===o});V.sort(function(a,b){return LF==="falta"?b._p-a._p||a._i-b._i:a._i-b._i});g.textContent="";V.slice(0,max).forEach(function(x){g.appendChild(x)});more.hidden=V.length<=max;none.hidden=V.length>0;none.textContent=LF==="listo"?"Todavía no tienes logros. El primero cae en cuanto derrotes a tu primer bug.":"¡Los tienes todos!"}
 g.parentNode.insertBefore(s,g);g.parentNode.insertBefore(tabs,g);g.parentNode.insertBefore(none,g.nextSibling);g.parentNode.insertBefore(more,none.nextSibling);fil()}
/* ---------- observar cambios (también cuando una pantalla se redibuja sola) ---------- */
new MutationObserver(function(M){var root=false;M.forEach(function(m){if(m.target===UI)root=true;[].forEach.call(m.addedNodes,emojify)});if(root)decorate()}).observe(UI,{childList:true,subtree:true});
new MutationObserver(function(M){M.forEach(function(m){[].forEach.call(m.addedNodes,emojify)})}).observe(OV,{childList:true,subtree:true});
/* ---------- gesto desde la orilla izquierda ---------- */
var sx=0,sy=0,sw=0;addEventListener("touchstart",function(e){var t=e.touches[0];sw=!bar.hidden&&t.clientX<26&&e.touches.length===1;sx=t.clientX;sy=t.clientY},{passive:true});
addEventListener("touchend",function(e){if(!sw)return;sw=0;var t=e.changedTouches[0];if(t.clientX-sx>70&&Math.abs(t.clientY-sy)<60&&!OV.firstElementChild){SFX.play("atras");U.goBack()}},{passive:true});
/* ---------- botón Atrás del teléfono (solo en la página propia, no dentro de otra app) ---------- */
var top1=false;try{top1=window.top===window.self}catch(e){}
if(top1&&/^https?:/.test(location.protocol)&&history.pushState){var armed=0,exitT=0;function arm(){if(armed)return;armed=1;try{history.pushState({neo:1},"")}catch(e){}}
 addEventListener("pointerdown",arm,{passive:true});
 addEventListener("popstate",function(){armed=0;if(N.scr==="game"){var R=N.R;if(R&&!R.over&&!R.paused&&!R.choosing&&N.pause)N.pause();arm();return}
  if(!bar.hidden){U.goBack();arm();return}
  if(Date.now()-exitT<2500){history.back();return}exitT=Date.now();N.toast("¿Salir de NEONIA?","Toca Atrás otra vez para salir.");arm()})}
/* ---------- estilos ---------- */
var coin=pix("coin").toDataURL(),chev=(function(){var c=document.createElement("canvas");c.width=5;c.height=7;var g=c.getContext("2d");g.fillStyle="#fff";["w....","ww...","www..","wwww.","www..","ww...","w...."].forEach(function(r,y){for(var x=0;x<5;x++)if(r[x]==="w")g.fillRect(x,y,1,1)});return c.toDataURL()})();
var st=document.createElement("style");st.textContent=[
":root{--ac:#2cf5ff;--tbh:calc(56px + env(safe-area-inset-top,0px))}@media (orientation:landscape) and (max-height:520px){:root{--tbh:calc(46px + env(safe-area-inset-top,0px))}}",
".pxe{image-rendering:pixelated;vertical-align:-.15em;display:inline-block;margin:0 1px;flex:none}",
/* barra */
".tbar{position:fixed;left:0;right:0;top:0;height:var(--tbh);z-index:19;display:flex;align-items:center;gap:12px;padding:env(safe-area-inset-top,0px) max(10px,env(safe-area-inset-right,0px)) 3px max(10px,env(safe-area-inset-left,0px));background:#130c34;box-shadow:0 6px 0 rgba(5,3,20,.55)}.tbar[hidden],.tup[hidden]{display:none}",
".tbk{appearance:none;display:flex;align-items:center;gap:8px;height:40px;padding:0 14px 0 10px;border:0;margin:0;background:#ff4fd8;color:#1b0d2e;font:700 16px var(--px);cursor:pointer;flex:none;box-shadow:inset 0 3px 0 #ffb0ec,inset 0 -4px 0 #a8287f,0 0 0 2px #1b1230;transition:transform .08s steps(2)}",
".tbk:hover,.tbk:focus-visible{background:#ff7ae4;outline:3px solid #fff;outline-offset:2px}.tbk:active{transform:translateY(3px);box-shadow:inset 0 3px 0 #a8287f,0 0 0 2px #1b1230}.tbc{width:18px;height:18px;image-rendering:pixelated}@media (orientation:landscape) and (max-height:520px){.tbk{height:34px}}",
".tbt{display:flex;align-items:center;gap:10px;min-width:0;flex:1}.tbt canvas.ic{width:30px;height:30px;image-rendering:pixelated;flex:none}.tbt>div{min-width:0;line-height:1.05}.tbt b{display:block;font:700 clamp(18px,5vw,26px) var(--px);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 3px 0 #05031a}.tbt small{display:block;font:12px system-ui;color:var(--ac);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}",
".tbr{display:flex;gap:6px;flex:none;align-items:center}.tbar .chipsTag{display:flex;align-items:center;gap:6px;height:32px;margin:0;padding:0 10px 0 8px;font:700 14px var(--px)!important;color:#ffe79a;background:#241a52!important;border:0!important;border-radius:0!important;box-shadow:0 0 0 2px #0b0726,inset 0 -3px 0 #160f38!important;white-space:nowrap}.tbar .chipsTag:not(.gtag)::before{content:\"\";width:24px;height:24px;margin:-2px 0;background:url("+coin+") center/24px 24px no-repeat;image-rendering:pixelated}",
"@media (max-width:480px){.tbar.many .chipsTag{font-size:12px!important;padding:0 6px;height:28px;gap:3px}.tbar.many .tbt canvas.ic{display:none}.tbar{gap:8px}.tbar .chipsTag{font-size:0!important}.tbar .chipsTag b,.tbar .chipsTag.gtag{font:700 14px var(--px)!important}.tbar.many .tbk span{display:none}.tbar.many .tbk{padding:0 12px}}",
".tbl{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--ac)}.tbl::after{content:\"\";position:absolute;top:0;height:3px;width:42px;background:#fff;animation:tbl 3.2s steps(64) infinite}@keyframes tbl{from{left:-42px}to{left:100%}}body.rm .tbl::after{display:none}",
".tbar.in .tbt{animation:tbi .28s steps(5) both}@keyframes tbi{from{transform:translateX(-14px);opacity:0}}",
"body.tb #ui{top:var(--tbh)!important;padding-top:14px!important;scrollbar-color:#4b3d98 #0d0926}body.tb #ui h1,body.tb #ui .back,body.tb #ui [data-back]{display:none!important}",
".tup{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:18;width:46px;height:46px;border:0;background:#2a1f63;color:#fff;font:18px var(--px);box-shadow:0 0 0 2px var(--ac),0 5px 0 #05031a;cursor:pointer}body[data-scr=prep] .tup{display:none}",
/* títulos de sección con guía */
"body.tb #ui h3{display:flex;align-items:center;gap:10px;color:#fff;font-size:18px;margin:20px 0 10px}body.tb #ui h3::before{content:\"\";width:10px;height:14px;background:url("+chev+") center/10px 14px no-repeat;image-rendering:pixelated;flex:none}body.tb #ui h3::after{content:\"\";flex:1;min-width:18px;height:2px;background:var(--ac);opacity:.55}body.tb #ui h3 small{color:#a59cd0}",
"body.tb #ui .sub,body.tb #ui .onote{color:#bdb4e6;line-height:1.45;max-width:70ch}",
/* pestañas */
"body.tb #ui .ctabs,body.tb #ui .worlds{display:flex;flex-wrap:nowrap;gap:0;overflow-x:auto;scrollbar-width:none;margin:0 0 14px;padding:0 0 5px;-webkit-overflow-scrolling:touch}body.tb #ui .ctabs::-webkit-scrollbar,body.tb #ui .worlds::-webkit-scrollbar{display:none}",
"body.tb #ui .ctabs .nav,body.tb #ui .worlds .nav{flex:0 0 auto;width:auto;margin:0!important;padding:10px 14px!important;min-height:44px;font-size:15px;color:#bdb4e6;background:#1a1342!important;box-shadow:inset 0 -3px 0 #0f0a2a!important;transform:none!important;border:0!important;white-space:nowrap}body.tb #ui .ctabs .nav.on,body.tb #ui .worlds .nav.on{background:var(--ac)!important;color:#160d30!important;text-shadow:none;box-shadow:inset 0 3px 0 rgba(255,255,255,.45),inset 0 -3px 0 rgba(0,0,0,.25)!important}body.tb #ui .ctabs .nav:focus-visible,body.tb #ui .worlds .nav:focus-visible{outline:3px solid #fff;outline-offset:-3px}",
"body.tb #ui .ctabs .nav small,body.tb #ui .worlds .nav small{color:inherit;opacity:.75;font-size:12px;margin-left:4px}",
/* logros */
".lgsum{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;margin:0 0 14px}.lgsum b{font:700 40px var(--px);color:#ffd23c;margin-right:6px}.lgsum small{color:#bdb4e6;font-size:14px}.lgb{height:14px;background:#0c0620;box-shadow:0 0 0 2px #3a2f80}.lgb i{display:block;height:100%;background:#ffd23c;box-shadow:inset 0 3px 0 #fff1a8,inset 0 -3px 0 #c08a10;min-width:0}",
"body.tb .agrid{grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:10px}body.tb .ach{opacity:1!important;padding:9px 12px;align-items:center}body.tb .ach:not(.got){--pc:#30276e}body.tb .ach:not(.got) i{filter:grayscale(1) brightness(.75)}body.tb .ach b{font:600 15px var(--px);color:#fff}body.tb .ach em{font:600 13px var(--px)}body.tb .ach.got{background:linear-gradient(180deg,#3a2c12,#1f1740)!important}",
".lgm{max-width:260px;margin:18px auto 8px!important;text-align:center!important;display:block}.lgm[hidden]{display:none}.lgn{text-align:center;color:#bdb4e6;padding:26px 12px}.lgn[hidden]{display:none}",
/* pestañas sin orilla rosa, rejillas que sí se encogen, textos legibles */
"body.tb #ui .ctabs .nav::before,body.tb #ui .worlds .nav::before,body.tb #ui .ctabs .nav::after,body.tb #ui .worlds .nav::after{display:none!important}",
"body.tb .pgrid>*,body.tb .prep,body.tb .words>*,body.tb .hgrid>*{min-width:0}@media (max-width:820px){body.tb .pgrid{grid-template-columns:minmax(0,1fr)!important}}body.tb .stages{grid-template-columns:repeat(auto-fill,minmax(min(150px,46%),1fr))}",
"body.tb .words{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:480px){body.tb .words .nav{font-size:13px!important;padding:10px 2px!important}}",
"#ui h2 small,#ui .ttl,#ui h1 small{text-shadow:none!important}#ui h2 small{color:#bdb4e6!important}",
"@media (min-width:900px){body.tb #ui>*{margin-left:auto;margin-right:auto}}",
/* reto diario: héroe junto al nombre y stage a todo el ancho */
"body.tb .dia .dcard:first-child{display:grid;grid-template-columns:minmax(0,1fr) 120px;align-items:end;column-gap:10px}body.tb .dia .dcard:first-child>h2{grid-column:1;grid-row:1;align-self:center}body.tb .dia .dcard:first-child>canvas.hc{grid-column:2;grid-row:1;float:none}body.tb .dia .dcard:first-child>.st{grid-column:1/-1;width:100%;max-width:none;margin:0 0 8px;box-shadow:0 0 0 2px #0b0726}body.tb .dia .dcard:first-child>ul{grid-column:1/-1;padding-left:0;list-style:none;margin:6px 0 0}",
/* pase: misiones en una línea y botón chico */
"@media (max-width:760px){body.tb .msn{grid-template-columns:minmax(0,1fr) auto!important;gap:8px 10px!important}body.tb .msn>span{grid-column:1/-1}body.tb .msn .mbar{align-self:center}body.tb .msn .nav{width:auto!important;margin:0!important;min-height:36px}}",
/* taller: precio a la derecha, renglones más bajos */
"body.tb .t2n{grid-template-columns:36px minmax(0,1fr) auto!important;background:#1b1444!important;border-color:#3a2f80!important;padding:10px!important;row-gap:6px!important}body.tb .t2n .t2ic{grid-row:1!important;align-self:start}body.tb .t2n .t2t{grid-column:2}body.tb .t2n .nav{grid-column:3!important;grid-row:1!important;min-width:86px!important;min-height:40px!important;text-align:center!important;align-self:center}body.tb .t2n .pips{margin:7px 0 0!important}body.tb .t2n.lock .nav{grid-column:2/4!important;grid-row:2!important;justify-self:start!important;min-height:32px!important;align-self:start!important}body.tb .t2n .pips i{width:14px!important;height:7px!important}body.tb .t2n.lock{opacity:.78!important}",
/* con amigos: panel */
"body.tb .lobby{background:#1b1444;box-shadow:0 0 0 2px #3a2f80,0 8px 0 rgba(5,3,20,.6);padding:18px!important;max-width:min(560px,100%)!important;width:100%;box-sizing:border-box}body.tb .lobby .inp,body.tb .lobby .nav{box-sizing:border-box;min-width:0;max-width:100%}",
"@media (orientation:landscape) and (max-height:520px){.tbt>div{display:flex;align-items:baseline;gap:10px}.tbt small{margin:0}}@media (max-width:480px){.tbar.many .chipsTag:not(.gtag){font-size:0!important}}",
/* tarjetas: más contraste */
"body.tb .cx,body.tb .dcard,body.tb .dsec,body.tb .stt .sr,body.tb .pinfo,body.tb .shi,body.tb .msn,body.tb .pt,body.tb .ptop,body.tb .msw{background:#1b1444!important}body.tb .msn{background:#120c30!important}body.tb .cx.lk{opacity:.85}body.tb .pt.lk{opacity:.8}body.tb .obj{background:#1b1444;border-color:#3a2f80}",
"body.tb #ui:not(.x){background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 9%,rgba(13,8,40,.72)),rgba(11,8,32,.9) 320px)!important}"
].join("\n");document.head.appendChild(st);
decorate();emojify(OV);
})(N);
