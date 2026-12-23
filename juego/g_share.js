/* NEONIA · Comparte tu partida: tarjeta en pixel art (240×135 nativo, ×3 sin suavizado) con tu héroe, la zona,
   tu tiempo, nivel, bajas, armas, cartas de Lotería y quién te tumbó. Para mandarla al grupo de los cuates. */
(function(N){"use strict";
var U=N.UI,btn=U.btn,h=U.h;
function px(g,x,y,w,hh,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,hh)}
function T(g,s,x,y,c,sh){if(typeof ST==="undefined")return;if(sh)ST.txt(g,s,x+1,y+1,sh);ST.txt(g,s,x,y,c)}
function card(d){var W=240,H=135,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 /* fondo: noche neón con rejilla y estrellas */
 for(var y=0;y<H;y++){var k=y/H;px(g,0,y,W,1,k<.5?"#160a30":k<.8?"#1d0d3a":"#2a1048")}
 for(var gx=0;gx<W;gx+=12)px(g,gx,96,1,H-96,"#3a1a5a");for(var gy=96;gy<H;gy+=6)px(g,0,gy,W,1,"#3a1a5a");
 for(var s=0;s<40;s++)px(g,(s*53)%W,(s*29)%80,1,1,s%5?"#5a4a8a":"#cfc6ff");
 /* marco */px(g,0,0,W,2,"#ff4fd8");px(g,0,H-2,W,2,"#2cf5ff");px(g,0,0,2,H,"#ff4fd8");px(g,W-2,0,2,H,"#2cf5ff");
 /* logo */T(g,"NEONIA",8,7,"#2cf5ff","#05031a");px(g,8,14,38,1,"#ff4fd8");
 /* héroe */var hc=null;try{var big=N.SPR_BIG;N.SPR_BIG=0;hc=N.heroF(d.hero,"idle",0);N.SPR_BIG=big}catch(e){}
 px(g,14,104,56,4,"rgba(0,0,0,.5)");px(g,18,104,48,1,"#2cf5ff");
 if(hc){var sc=Math.max(1,Math.floor(Math.min(80/hc.width,84/hc.height)));var hw=hc.width*sc,hh=hc.height*sc;g.drawImage(hc,Math.round(42-hw/2),Math.round(106-hh),hw,hh)}
 /* texto principal */var col=d.win?"#3dff7a":"#ff6a7a";T(g,d.win?"STAGE COMPLETADO!":"ME TUMBARON",86,20,col,"#05031a");
 T(g,d.stage,86,30,"#ffd23c","#05031a");
 var rows=[["TIEMPO",d.time],["NIVEL",String(d.lv)],["BAJAS",String(d.kills)]];rows.forEach(function(r,i){T(g,r[0],86,44+i*10,"#a59cd0");T(g,r[1],136,44+i*10,"#ffffff","#05031a")});
 if(d.by)T(g,"ME TUMBO: "+d.by,86,76,"#ff8fc0","#05031a");else if(d.boss)T(g,"VENCI A "+d.boss,86,76,"#ffd23c","#05031a");
 /* armas */var x=86;(d.w||[]).slice(0,5).forEach(function(id){try{var ic=N.icon("w",id);px(g,x-1,86,18,18,"#05031a");g.drawImage(ic,x,87);}catch(e){}x+=20});
 /* cartas de lotería (mini) */var lx=W-14;(d.lot||[]).slice(0,5).forEach(function(id){try{var m=N.LOT.mini(id);lx-=13;g.drawImage(m,lx,110)}catch(e){}});
 /* firma */T(g,(d.name||"").slice(0,18),86,112,"#cfc6ff");T(g,d.date,8,124,"#5a4a8a");
 return c}
function big(c,k){var o=document.createElement("canvas");o.width=c.width*k;o.height=c.height*k;var g=o.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(c,0,0,o.width,o.height);return o}
function snap(R,win){var P=R.P,bn=R.S&&R.S.bn?R.S.bn:"";return{hero:P.id,name:typeof CH!=="undefined"&&CH.D[P.id]?CH.D[P.id].n:P.id,win:!!win,stage:(R.S?R.S.n:""),time:N.fmt(R.t),lv:P.lv,kills:R.kills||0,by:!win&&R.lastBy?String(R.lastBy).slice(0,16):"",boss:win?bn:"",w:P.w.map(function(w){return w.id}),lot:R.lot?R.lot.has.slice():[],date:new Date().toLocaleDateString("es-MX")}}
function show(d){var c=big(card(d),3),url=c.toDataURL("image/png"),ov=document.createElement("div");ov.className="shareov";
 var im=document.createElement("img");im.src=url;im.alt="Tarjeta de tu partida de NEONIA";ov.appendChild(im);ov.appendChild(h("p","onote","En el celular, mantén presionada la imagen para guardarla o compartirla."));var row=h("div","rrow");
 if(navigator.share&&navigator.canShare){c.toBlob(function(b){try{var f=new File([b],"neonia.png",{type:"image/png"});if(navigator.canShare({files:[f]}))row.insertBefore(btn("Compartir","big prim",function(){navigator.share({files:[f],title:"NEONIA",text:d.win?"¡Completé "+d.stage+" en NEONIA!":"Aguanté "+d.time+" en "+d.stage+" (NEONIA)"}).catch(function(){})}),row.firstChild)}catch(e){}})}
 row.appendChild(btn("Cerrar","",function(){ov.remove()}));ov.appendChild(row);
 if(window.claude&&typeof claude.use==="function"){claude.use("downloads").then(function(dl){if(!dl||!ov.isConnected)return;var sb=btn("Guardar imagen","",function(){c.toBlob(function(bl){if(!bl)return;dl.save({filename:"neonia-partida.png",data:bl}).then(function(){N.toast&&N.toast("Imagen guardada","neonia2-partida.png")},function(e){var cd=e&&e.code;if(cd==="declined")return;if(cd==="rate_limited"){N.toast&&N.toast("Un momento","Vuelve a intentarlo en unos segundos");return}sb.remove()})},"image/png")});row.insertBefore(sb,row.lastChild)}).catch(function(){})}
 ov.addEventListener("click",function(e){if(e.target===ov)ov.remove()});document.body.appendChild(ov)}
N.SHARE={card:card,show:show};
var oR=N.results;N.results=function(win){var R=N.R,d=null;try{if(R&&R.P&&!R.shown)d=snap(R,win||R.wonOnce)}catch(e){}var r=oR.apply(this,arguments);
 if(d){try{var res=document.querySelector("#ov .res.win .rrow,#ov .res.lose .rrow");if(res&&!res.querySelector(".shr")){var b=btn("📸 Compartir","shr",function(){show(d)});res.appendChild(b)}}catch(e){}}return r};
})(N);
