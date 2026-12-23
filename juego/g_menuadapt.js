/* NEONIA · Menú adaptativo
   Cinco acomodos según la pantalla: celular vertical (normal y chico), celular acostado, tableta vertical, compu y pantallas grandes.
   El pixel art siempre se escala en múltiplos enteros: el héroe se dibuja nativo al tamaño de cada acomodo (88, 132, 176, 220, 264 o 352 px)
   y los íconos (10 px) se muestran a 20, 30, 40 o 50 px. Nada de píxeles disparejos. */
(function(N){"use strict";
var U=N.UI;if(!U||!U.SCR||!U.SCR.menu)return;
function mq(q){return window.matchMedia&&matchMedia(q).matches}
function layout(){if(mq("(orientation:landscape) and (max-height:520px)"))return"land";
 if(mq("(max-width:760px)")){return mq("(max-width:359px), (max-height:700px)")?"pxs":"port"}
 if(mq("(min-width:700px) and (orientation:portrait) and (min-height:900px)"))return"tab";
 if(mq("(min-width:2300px) and (min-height:1250px)"))return"xl";if(mq("(min-width:1600px) and (min-height:900px)"))return"big";return"desk"}
var HS={land:88,pxs:88,port:132,tab:176,desk:220,big:264,xl:352};
function apply(){var w=document.querySelector("#ui .menu3");if(!w)return;var L=layout();document.body.dataset.lay=L;var hs=HS[L],c=w.querySelector(".ped canvas.hc");
 if(c&&c.width!==hs){c.width=c.height=hs;c.style.width=c.style.height=hs+"px"}w.style.setProperty("--hs",hs+"px")}
var oM=U.SCR.menu;U.SCR.menu=function(u){var r=oM.apply(this,arguments);try{apply()}catch(e){}return r};
var rT=0;window.addEventListener("resize",function(){clearTimeout(rT);rT=setTimeout(function(){if(N.scr==="menu")try{apply()}catch(e){}},120)});
var css=document.createElement("style");css.textContent=[
/* base: íconos en múltiplos enteros de 10 px */
".m3grid .tl canvas.ic{width:30px;height:30px}.tl.play canvas.ic{width:40px;height:40px}.m3row .tl canvas.ic{width:30px;height:30px}",
"html,body{overscroll-behavior:none}#ui,#ov,#ui *,#ov *{overscroll-behavior-y:none}#ui{overflow-x:hidden!important}#ui>*{max-width:100%}"+"\n"+".menu3{max-width:100%;box-sizing:border-box}.m3r .mstats{flex-wrap:wrap}",
".ped canvas.hc{width:var(--hs,220px)!important;height:var(--hs,220px)!important}",
/* nunca más ancho que la pantalla: columnas que se pueden encoger y textos con "…" */
".m3row{grid-template-columns:repeat(2,minmax(0,1fr))!important}.m3grid{grid-template-columns:repeat(3,minmax(0,1fr))}.m3grid .tl,.m3row .tl,.tl.play{min-width:0}.m3grid .tl small,.m3row .tl small,.tl.play small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.m3grid .tl>b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
"body[data-lay=port] .ped,body[data-lay=pxs] .ped{grid-row:2/6!important}body[data-lay=port] .m3r .chg,body[data-lay=pxs] .m3r .chg,body[data-lay=tab] .m3r .chg{justify-self:start;width:auto!important}",
"body[data-lay=port] .m3foot .nav{padding:6px 10px!important;font-size:14px}body[data-lay=port] .m3foot .tl canvas.ic,body[data-lay=pxs] .m3foot .tl canvas.ic{width:20px;height:20px}",
"body[data-lay=land] .m3foot .tl canvas.ic{width:20px;height:20px}body[data-lay=land] .m3foot .nav.tl{grid-template-columns:20px 1fr;padding:4px 8px!important}body[data-lay=land] .tl.play{padding:6px 12px!important}",
"body[data-lay=land] .menu3 .m3l{display:grid!important;grid-template-columns:1fr auto;column-gap:8px}body[data-lay=land] .m3l>*{grid-column:1/-1}body[data-lay=land] .m3l>.m3foot{grid-column:1}body[data-lay=land] .m3l>.nav.instb{grid-column:2;align-self:start;margin-top:4px!important;width:auto}",
"body[data-lay=pxs] .menu3,body[data-lay=port] .menu3,body[data-lay=tab] .menu3{overflow-x:hidden;grid-template-columns:minmax(0,1fr)!important}body[data-lay=pxs] .m3r .m3top,body[data-lay=port] .m3r .m3top{flex-wrap:wrap;min-width:0}body[data-lay=pxs] .mpass i{width:60px}body[data-lay=pxs] .m3r>*{min-width:0}",
/* celular vertical */
"body[data-lay=port] .menu3,body[data-lay=pxs] .menu3{width:100%;padding:2px 8px 10px;gap:2px}",
"body[data-lay=port] .logo3{font-size:40px;margin:2px 0 4px}",
"body[data-lay=port] .m3r,body[data-lay=pxs] .m3r{grid-template-columns:calc(var(--hs) + 10px) 1fr!important;gap:0 10px}",
"body[data-lay=port] .ped,body[data-lay=pxs] .ped{width:calc(var(--hs) + 10px)!important;height:calc(var(--hs) + 6px)!important}",
"body[data-lay=port] .ped canvas.hc,body[data-lay=pxs] .ped canvas.hc{bottom:6px!important}",
"body[data-lay=port] .ped::after{width:118px;height:22px;bottom:0}body[data-lay=port] .ped::before{width:92px;height:12px;bottom:6px}",
"body[data-lay=port] .tl.play{padding:12px 14px!important;margin:4px 3px 10px!important}body[data-lay=port] .m3grid .tl{padding:8px 4px!important;margin:3px 2px 5px!important}",
/* celular chico */
"body[data-lay=pxs] .logo3{font-size:30px;margin:2px 0 2px}body[data-lay=pxs] .m3r .hname{font-size:18px}body[data-lay=pxs] .m3r .mstats{font-size:11px;gap:6px}",
"body[data-lay=pxs] .ped::after{width:80px;height:16px;bottom:0}body[data-lay=pxs] .ped::before{width:62px;height:10px;bottom:4px}",
"body[data-lay=pxs] .tl.play{padding:8px 12px!important;margin:2px 3px 6px!important}body[data-lay=pxs] .tl.play>b{font-size:22px}body[data-lay=pxs] .tl.play canvas.ic{width:30px;height:30px}",
"body[data-lay=pxs] .m3row .nav{padding:6px 8px!important;margin:2px 2px 6px!important}body[data-lay=pxs] .m3row .tl b{font-size:14px}",
"body[data-lay=pxs] .m3grid{gap:5px}body[data-lay=pxs] .m3grid .tl{padding:6px 2px!important;margin:2px 1px 4px!important}body[data-lay=pxs] .m3grid .tl canvas.ic{width:20px;height:20px}body[data-lay=pxs] .m3grid .tl>b{font-size:13px}body[data-lay=pxs] .m3grid .tl small{font-size:10px}",
"body[data-lay=pxs] .m3foot .nav{padding:6px 8px!important;font-size:13px}",
/* celular acostado: héroe a la izquierda, todo el menú a la derecha en una sola pantalla */
"body[data-lay=land] .menu3{grid-template-columns:150px 1fr!important;gap:12px!important;align-items:start!important;width:min(1000px,100%)!important;padding:6px 12px!important}",
"body[data-lay=land] .m3l{display:block!important}body[data-lay=land] .m3r{order:-1;display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:0;padding-top:4px}",
"body[data-lay=land] .m3r .m3top{flex-direction:column;gap:4px;margin:0}body[data-lay=land] .mpass i{width:60px}",
"body[data-lay=land] .ped{width:100px!important;height:96px!important;margin:2px auto 0!important}body[data-lay=land] .ped canvas.hc{bottom:6px!important}body[data-lay=land] .ped::after{width:80px;height:16px;bottom:0}body[data-lay=land] .ped::before{width:62px;height:10px;bottom:4px}",
"body[data-lay=land] .m3r .hname{font-size:18px}body[data-lay=land] .m3r .ttl{font-size:10px}body[data-lay=land] .m3r .mstats{font-size:10px;gap:6px;margin-top:2px;justify-content:center}body[data-lay=land] .m3r .chg{font-size:12px;padding:4px 10px!important;margin-top:4px!important}",
"body[data-lay=land] .logo3{font-size:28px!important;margin:0 0 4px 2px!important;text-align:left!important}",
"body[data-lay=land] .tl.play{padding:8px 14px!important;margin:2px 3px 6px!important}body[data-lay=land] .tl.play>b{font-size:22px}body[data-lay=land] .tl.play canvas.ic{width:30px;height:30px}",
"body[data-lay=land] .m3row{gap:6px}body[data-lay=land] .m3row .nav{padding:6px 10px!important;margin:2px 3px 4px!important}body[data-lay=land] .m3row .tl b{font-size:14px}body[data-lay=land] .m3row .tl canvas.ic{width:20px;height:20px}",
"body[data-lay=land] .m3grid{grid-template-columns:repeat(5,1fr)!important;gap:5px!important;margin-top:2px}body[data-lay=land] .m3grid .tl{padding:5px 2px!important;margin:2px 1px 3px!important;gap:2px}",
"body[data-lay=land] .m3grid .tl canvas.ic{width:20px;height:20px}body[data-lay=land] .m3grid .tl>b{font-size:12px}body[data-lay=land] .m3grid .tl small{font-size:9px}",
"body[data-lay=land] .m3foot{margin-top:2px}body[data-lay=land] .m3foot .nav{padding:5px 8px!important;font-size:12px}body[data-lay=land] .nav.instb{margin:2px 3px 4px!important;padding:5px 8px!important;font-size:12px}",
/* tableta vertical: una columna centrada y más grande */
"body[data-lay=tab] .menu3{grid-template-columns:1fr!important;width:min(660px,100%)!important;gap:6px!important}",
"body[data-lay=tab] .m3l{display:contents}body[data-lay=tab] .logo3{order:-2;font-size:72px;text-align:center;margin:0 0 6px}",
"body[data-lay=tab] .m3r{order:-1;display:grid!important;grid-template-columns:calc(var(--hs) + 12px) 1fr;align-items:center;text-align:left;gap:0 16px}",
"body[data-lay=tab] .m3r .m3top{grid-column:1/-1;justify-content:flex-start;margin-bottom:6px}body[data-lay=tab] .ped{width:calc(var(--hs) + 12px);height:calc(var(--hs) + 10px);margin:0;grid-row:2/6}body[data-lay=tab] .ped canvas.hc{bottom:8px}",
"body[data-lay=tab] .m3r .mstats{justify-content:flex-start;font-size:15px}body[data-lay=tab] .m3r .hname{font-size:30px}body[data-lay=tab] .m3r .chg{margin:8px 0 0!important}",
"body[data-lay=tab] .tl.play>b{font-size:34px}body[data-lay=tab] .tl.play small{font-size:15px}body[data-lay=tab] .m3row .tl b{font-size:20px}body[data-lay=tab] .m3row .tl small{font-size:13px}",
"body[data-lay=tab] .m3grid .tl{padding:14px 6px!important}body[data-lay=tab] .m3grid .tl canvas.ic{width:40px;height:40px}body[data-lay=tab] .m3grid .tl>b{font-size:19px}body[data-lay=tab] .m3grid .tl small{font-size:13px}body[data-lay=tab] .m3foot .nav{font-size:17px;padding:10px 12px!important}",
/* pantallas grandes: todo crece parejo */
"body[data-lay=big] .menu3{grid-template-columns:minmax(440px,620px) minmax(320px,480px);gap:64px;width:min(1180px,100%)}",
"body[data-lay=big] .logo3{font-size:96px}body[data-lay=big] .tl.play{padding:22px 24px!important}body[data-lay=big] .tl.play canvas.ic{width:50px;height:50px}body[data-lay=big] .tl.play>b{font-size:40px}body[data-lay=big] .tl.play small{font-size:17px}",
"body[data-lay=big] .m3row .tl canvas.ic{width:40px;height:40px}body[data-lay=big] .m3row .tl b{font-size:22px}body[data-lay=big] .m3row .tl small{font-size:14px}",
"body[data-lay=big] .m3grid{gap:14px}body[data-lay=big] .m3grid .tl{padding:16px 8px!important}body[data-lay=big] .m3grid .tl canvas.ic{width:40px;height:40px}body[data-lay=big] .m3grid .tl>b{font-size:20px}body[data-lay=big] .m3grid .tl small{font-size:14px}",
"body[data-lay=big] .m3foot .nav{font-size:19px;padding:12px 14px!important}body[data-lay=big] .ped{width:300px;height:310px}body[data-lay=big] .ped::after{width:240px;height:44px}body[data-lay=big] .ped::before{width:190px;height:24px}",
"body[data-lay=big] .m3r .hname{font-size:34px}body[data-lay=big] .m3r .ttl{font-size:16px}body[data-lay=big] .m3r .mstats{font-size:17px}body[data-lay=big] .m3r .chg{font-size:18px;padding:10px 18px!important}body[data-lay=big] .mpass{font-size:16px}body[data-lay=big] .mpass i{width:130px;height:10px}",
"body[data-lay=xl] .menu3{grid-template-columns:minmax(560px,820px) minmax(420px,640px);gap:90px;width:min(1560px,100%)}",
"body[data-lay=xl] .logo3{font-size:128px}body[data-lay=xl] .tl.play{padding:28px 30px!important}body[data-lay=xl] .tl.play canvas.ic{width:60px;height:60px}body[data-lay=xl] .tl.play>b{font-size:52px}body[data-lay=xl] .tl.play small{font-size:22px}",
"body[data-lay=xl] .m3row .tl canvas.ic{width:50px;height:50px}body[data-lay=xl] .m3row .tl b{font-size:28px}body[data-lay=xl] .m3row .tl small{font-size:18px}",
"body[data-lay=xl] .m3grid{gap:18px}body[data-lay=xl] .m3grid .tl{padding:22px 10px!important}body[data-lay=xl] .m3grid .tl canvas.ic{width:50px;height:50px}body[data-lay=xl] .m3grid .tl>b{font-size:26px}body[data-lay=xl] .m3grid .tl small{font-size:18px}",
"body[data-lay=xl] .m3foot .nav{font-size:24px;padding:16px!important}body[data-lay=xl] .ped{width:390px;height:400px}body[data-lay=xl] .ped::after{width:320px;height:56px}body[data-lay=xl] .ped::before{width:250px;height:30px}",
"body[data-lay=xl] .m3r .hname{font-size:44px}body[data-lay=xl] .m3r .ttl{font-size:20px}body[data-lay=xl] .m3r .mstats{font-size:22px}body[data-lay=xl] .m3r .chg{font-size:22px;padding:12px 22px!important}body[data-lay=xl] .chipsTag{font-size:22px}"
].join("\n");document.head.appendChild(css);
})(N);
