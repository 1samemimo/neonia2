/* NEONIA · INTERFAZ 2.0 · un solo sistema para todo el menú
   Una letra propia (Neonia Texto / Botón / Título), un solo juego de botones y paneles dibujados a pixel (1 punto = 2 px de pantalla),
   un color por función: magenta = jugar o confirmar · oro = pagar con chips · verde = recoger gratis · cian = lo elegido · lo demás, neutro.
   La portada, la barra de abajo, la Cartelera y Más viven en g_portada.js. */
(function(N){"use strict";
var U=N.UI;if(!U||!U.SCR)return;var h=U.h,M=Math,D=document,IN=N.INTERFAZ={v:2};
/* ================= PIEZAS DE 9 PARTES ================= */
var DP=M.max(1,M.round((window.devicePixelRatio||1)*2));
function url(m,pal){var w=m[0].length,c=D.createElement("canvas");c.width=w*DP;c.height=m.length*DP;var g=c.getContext("2d");m.forEach(function(r,y){for(var x=0;x<w;x++){var q=pal[r[x]];if(q){g.fillStyle=q;g.fillRect(x*DP,y*DP,DP,DP)}}});return"url("+c.toDataURL()+")"}
IN.url=url;IN.DP=DP;
var B_=["..kkkkkkk..",".kLLLLLLLk.","kLfffffffLk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","keeeeeeeeek","kdddddddddk",".kdddddddk.","..kkkkkkk.."],
 Bp=["..kkkkkkk..",".kdddddddk.","keeeeeeeeek","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk",".kfffffffk.","..kkkkkkk..","..........."],
 P_=["..kkkkkkk..",".kBBBBBBBk.","kBfffffffBk","kbfffffffbk","kbfffffffbk","kbfffffffbk","kbfffffffbk","kbfffffffbk","kdfffffffdk",".kdddddddk.","..kkkkkkk.."],
 I_=[".kkkkkkkkk.","kddddddddDk","kdfffffffffk".slice(0,11),"kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk",".hhhhhhhhh."],
 T_=["..kkkkkkk..",".kLLLLLLLk.","kLfffffffLk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","kfffffffffk","keeeeeeeeek",".keeeeeeek.","..kkkkkkk.."];
var K="#07050e";
var BOT={n:["#7566c4","#372c6e","#2f2560","#1b1542"],p:["#ffb0e2","#ee3dac","#d92e98","#8d1767"],o:["#fff0b4","#ffc53a","#f3ae22","#9c5b0c"],v:["#c0ffd6","#3ed883","#2cc06f","#12693c"],r:["#ff9aa4","#d93a4c","#bd2b3d","#6d1322"],x:["#2a2350","#1b1638","#181333","#110d26"],c:["#a8f6ff","#1f7fa0","#1a6d8c","#0d3f56"]};
var css=[":root{"];
Object.keys(BOT).forEach(function(k){var q=BOT[k],pal={k:K,L:q[0],f:q[1],e:q[2],d:q[3]};css.push("--b-"+k+":"+url(B_,pal)+";--b-"+k+"p:"+url(Bp,pal)+";")});
var PAN={n:["#4d4190","#3a3074","#1d1740","#2a2258"],e:["#3b3170","#2c2458","#130e2b","#211a46"],c:["#7ff3ff","#35c9de","#15304a","#1c7f97"],o:["#ffe08a","#d99a1e","#2b1d33","#8f5e0c"],v:["#8df5b4","#2fae68","#12302f","#176a3f"],r:["#ff8d98","#c43648","#321228","#7a1c2c"],m:["#ff9be0","#c4358f","#2e1440","#7d1c62"],l:["#d3a6ff","#8d57d6","#24164a","#56309a"]};
Object.keys(PAN).forEach(function(k){var q=PAN[k];css.push("--p-"+k+":"+url(P_,{k:K,B:q[0],b:q[1],f:q[2],d:q[3]})+";")});
css.push("--i-n:"+url(I_,{k:K,d:"#05030b",D:"#05030b",f:"#0d0920",h:"#3a3074"})+";--t-n:"+url(T_,{k:K,L:"#8576d6",f:"#463a8a",e:"#3a2f78"})+";");
/* marquesina de feria: focos que corren alrededor de JUGAR */
(function(){function mq(fase){var S=36,g=[];for(var y=0;y<S;y++){g.push([]);for(var x=0;x<S;x++){var a=M.min(x,S-1-x),b=M.min(y,S-1-y),d=M.min(a,b),ab=S-1-y,c="w";if(a+b<2)c=".";else if(d===0||a+b===2)c="k";else if(d<6)c=d===1?"W":d===5?"u":"w";else if(d===6)c="k";else if(y===7)c="L";else if(ab<9)c="d";else if(ab===9)c="e";else c="f";g[y].push(c)}}
 function foco(cx,cy,on){for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++)g[cy+j][cx+i]=on?(i===0&&j===0||i===-1&&j===-1?"3":"2"):(i===-1&&j===-1?"1":"0")}
 [[3,3,0],[S-4,3,1],[3,S-4,1],[S-4,S-4,0],[13,3,1],[21,3,0],[13,S-4,0],[21,S-4,1],[3,13,1],[3,21,0],[S-4,13,0],[S-4,21,1]].forEach(function(q){foco(q[0],q[1],q[2]===fase)});
 return url(g.map(function(r){return r.join("")}),{k:K,W:"#8a2a6c",w:"#4a1244",u:"#2c0a2c",f:"#ee3dac",L:"#ffb0e2",e:"#d92e98",d:"#a51f78",0:"#7a4a2a",1:"#a86c3a",2:"#ffd35a",3:"#fffbe0"})}
 css.push("--mq0:"+mq(0)+";--mq1:"+mq(1)+";")})();
css.push("--sl:"+5*DP+";--slm:"+10*DP+";--ink:"+K+";--n0:#0d0920;--n1:#130e2b;--n2:#1d1740;--n3:#2f2560;--n4:#4d4190;--n5:#8576d6;--tx:#f7f2ff;--mu:#b9afde;--dim:#8378ad;--mag:#ff5cc4;--cya:#4fe6f7;--oro:#ffd05a;--ver:#58e695;--roj:#ff6b7a;--cy:#4fe6f7;--mg:#ff5cc4;--yl:#ffd05a;--gr:#58e695;--rd:#ff6b7a;--px:\"Neonia Boton\",system-ui,sans-serif;--tt:\"Neonia Titulo\",\"Neonia Boton\",system-ui,sans-serif;--tf:\"Neonia Texto\",system-ui,sans-serif}");
css.push("body.letraF{--tf:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}");
IN.css=css;
/* sin costuras: detrás de cada pieza de 9 partes va su mismo color; en pantallas de densidad rara (2.6, 2.75…) ya no asoma una rayita entre parte y parte */
var FL={"i-n":"#0d0920","t-n":"#463a8a"};Object.keys(BOT).forEach(function(k){FL["b-"+k]=BOT[k][1]});Object.keys(PAN).forEach(function(k){FL["p-"+k]=PAN[k][2]});IN.FL=FL;
function fondo(c,i){return";background:linear-gradient("+c+","+c+") center/calc(100% - 8px) calc(100% - 8px) no-repeat"+(i||"")}
function liso(t){return t.replace(/--m:var\(--([bp]-[a-z])\)(!important)?/g,function(m,k,i){return m+";--fc:"+(FL[k]||"transparent")+(i||"")}).replace(/--m:none(!important)?/g,function(m,i){return m+";--fc:transparent"+(i||"")}).replace(/--mr:var\(--(p-[a-z])\)/g,function(m,k){return m+";--fr:"+FL[k]})
 .replace(/border-image:var\(--([bpit]-[a-z])\) var\(--sl\) fill\/\d+px\/0 stretch(!important)?/g,function(m,k,i){return FL[k]?m+fondo(FL[k],i):m}).replace(/border-image:var\(--(m|mr)\) var\(--sl\) fill\/\d+px\/0 stretch(!important)?/g,function(m,k,i){return m+fondo(k==="m"?"var(--fc)":"var(--fr)",i)})}
/* #neo#neo: gana a los estilos viejos sin tener que tocarlos uno por uno */
IN.estilo=function(t){var s=D.createElement("style");s.textContent=liso(t).replace(/#neo(?=[ :.,>])/g,"#neo#neo");D.head.appendChild(s);return s};
D.documentElement.id="neo";IN.estilo(css.join("\n"));
/* anillo de enfoque: solo con teclado o control, nunca al tocar */
addEventListener("keydown",function(e){if(/^(Tab|Arrow|Enter| )/.test(e.key))D.body.classList.add("kbd")},true);addEventListener("pointerdown",function(){D.body.classList.remove("kbd")},true);
N.letra=function(){D.body.classList.toggle("letraF",!!(N.S&&N.S.opts&&N.S.opts.letraF))};try{N.letra()}catch(e){}
if(N.X&&N.X.applyOpts){var oAp=N.X.applyOpts;N.X.applyOpts=function(){var r=oAp.apply(this,arguments);try{N.letra()}catch(e){}return r}}
})(N);
