/* NEONIA · CLARIDAD (28 dic 2026). «En teléfono se ve todo muy compacto y no se entiende.»
   Regla de tres planos, igual en todas las zonas:
   1. El lugar (piso, puestos, letreros, papel picado) baja de color y de luz: acompaña, no compite.
   2. Los enemigos llevan un filo rojizo de un pixel: rojo afuera = te pega. Se distinguen de cualquier adorno.
   3. Letreros y radio ocupan una franja chica y nunca tapan el centro. */
(function(N){"use strict";
var CL=N.CLARO={on:1,sat:.34,luz:.62,n:0},TM=new WeakMap();
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function apaga(g,w,h,k){g.globalCompositeOperation="saturation";g.globalAlpha=CL.sat*k;g.fillStyle="#808080";g.fillRect(0,0,w,h);g.globalCompositeOperation="multiply";g.globalAlpha=CL.luz*k;g.fillStyle="#7a70b0";g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation="source-over"}
/* adorno apagado: se calcula una vez por dibujo */
CL.im=function(im,o){if(!CL.on||!im||!im.width||im.noApaga||o&&(o.use||o.usa||o.fn))return im;var q=TM.get(im);if(q)return q;var w=im.width,h=im.height,c=cv(w,h),g=c.getContext("2d");g.drawImage(im,0,0);apaga(g,w,h,1);g.globalCompositeOperation="destination-in";g.drawImage(im,0,0);g.globalCompositeOperation="source-over";["cuadros","cps","vivo"].forEach(function(k){if(im[k]!=null&&k!=="cuadros")c[k]=im[k]});TM.set(im,c);CL.n++;return c};
/* lo que cuelga arriba se ve a media tinta, y casi nada cuando pasas debajo */
CL.techo=function(o,x,y,P){if(!CL.on)return 1;var w=o.img.width,h=o.img.height,d=P.x>x-20&&P.x<x+w+20&&P.y>y-10&&P.y<y+h+46;o._ta=(o._ta==null?.62:o._ta)+((d?.2:.62)-(o._ta==null?.62:o._ta))*.12;return o._ta};
/* el piso, una sola vez por mapa */
CL.mapa=function(m){if(!CL.on||!m||!m.floor||m._cl)return;m._cl=1;try{var g=m.floor.getContext("2d");g.save();g.setTransform(1,0,0,1,0,0);apaga(g,m.floor.width,m.floor.height,.55);g.restore()}catch(x){console.warn("claro",x)}};
/* filo del enemigo */
var COL={n:"#ff5f7e",e:"#ffd23c",a:"#2cf5ff"};
/* 28 dic: antes se guardaba por nombre de cuadro y dos cuadros distintos compartían nombre, así que se volvía a dibujar SIEMPRE
   (miles de lienzos por segundo: eso ponía lento al teléfono). Ahora cada dibujo guarda su propio contorno. */
var HW=new WeakMap(),TC=null,TG=null;
CL.halo=function(s,k,e){if(!CL.on||!s||!s.width||e.ally>0)return s;var c0=e._zt>0?"#ffffff":e.elite?COL.e:COL.n,q=HW.get(s);if(!q)HW.set(s,q={});if(q[c0])return q[c0];var w=s.width,h=s.height,c=cv(w,h),g=c.getContext("2d");
 if(!TC){TC=cv(64,64);TG=TC.getContext("2d")}if(TC.width<w||TC.height<h){TC.width=Math.max(TC.width,w);TC.height=Math.max(TC.height,h)}else TG.clearRect(0,0,w,h);TG.globalCompositeOperation="source-over";TG.drawImage(s,0,0);TG.globalCompositeOperation="source-in";TG.fillStyle=c0;TG.fillRect(0,0,w,h);
 g.globalAlpha=.85;g.drawImage(TC,0,0,w,h,1,0,w,h);g.drawImage(TC,0,0,w,h,-1,0,w,h);g.drawImage(TC,0,0,w,h,0,1,w,h);g.drawImage(TC,0,0,w,h,0,-1,w,h);g.globalAlpha=1;g.drawImage(s,0,0);
 ["_dy","_es","_ak","_ho","_oj"].forEach(function(z){if(s[z]!=null)c[z]=s[z]});CL.nh=(CL.nh||0)+1;return q[c0]=c};
/* el héroe lleva un filo claro: siempre sabes dónde estás */
var HE=new WeakMap();CL.heroe=function(s){if(!CL.on||!s||!s.width||!s.getContext)return s;var q=HE.get(s);if(q)return q;var w=s.width,h=s.height,c=cv(w,h),g=c.getContext("2d"),t=cv(w,h),u=t.getContext("2d");u.drawImage(s,0,0);u.globalCompositeOperation="source-in";u.fillStyle="#d8fbff";u.fillRect(0,0,w,h);g.globalAlpha=.8;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){g.drawImage(t,d[0],d[1])});g.globalAlpha=1;g.drawImage(s,0,0);["_dy","_es","_ak"].forEach(function(z){if(s[z]!=null)c[z]=s[z]});HE.set(s,c);return c};
var oS=N.startRun;N.startRun=function(){var r=oS.apply(this,arguments);if(N.R)CL.mapa(N.R.map);return r};
/* franjas chicas en el teléfono parado */
var st=document.createElement("style");st.textContent="@media(max-width:620px) and (orientation:portrait){"+
"#ov .ban{top:calc(92px + env(safe-area-inset-top,0px))!important;width:auto!important;min-width:0!important;max-width:94vw!important;padding:4px 14px 5px!important}#ov .ban b{font-size:15px!important;line-height:1.15!important;white-space:nowrap}#ov .ban span{font-size:12px!important;line-height:1.25!important;display:block}"+
"#ov .stToast{padding:6px 10px!important;gap:8px!important;max-width:66vw!important;width:auto!important;align-items:center}#ov .stToast canvas{width:28px!important;height:28px!important;flex:none}#ov .stToast b{font-size:10px!important;line-height:1.1!important}#ov .stToast p{font-size:12.5px!important;line-height:1.28!important;margin:1px 0 0!important}"+
"body.enJefe #ov .stToast{top:auto!important;bottom:calc(98px + env(safe-area-inset-bottom,0px))!important;max-width:64vw!important}}";document.head.appendChild(st);
})(N);
