/* NEONIA · GRÁFICOS: niveles de calidad para que corra bien en cualquier celular.
   Automático mide los cuadros por segundo reales y baja un nivel solo si hace falta. Lo que se quita primero es lo que menos se nota
   (brillos y luces finas); lo que avisa peligro nunca se quita. */
(function(N){"use strict";
var U=N.UI,GX=N.GFX={q:3,ef:2,auto:1,ms:16,n:0};
var NOM=["Mínima","Baja","Media","Alta"];GX.NOM=NOM;
function O(){return N.S.opts}
GX.aplica=function(){var o=O(),g=o.gfx;GX.auto=g==null||g==="auto"?1:0;GX.q=GX.auto?(o.gfxA==null?3:Math.max(0,Math.min(3,o.gfxA|0))):Math.max(0,Math.min(3,g|0));GX.ef=o.efx==null||o.efx<0?(GX.q<1?0:GX.q<2?1:2):o.efx|0;
 var q=GX.q;if(N.VIDA)N.VIDA.on=q>=1?1:0;if(N.ATMO){N.ATMO.cada=q>=3?2:q===2?3:5;N.ATMO.simple=q<=1?1:0}GX.cam=o.cam2==null?2:o.cam2|0;/* la cámara la escoges tú: la calidad ya no la acerca (28 dic, captura de iPhone) */GX.cap=[110,240,650][GX.ef];GX.fps30=o.fps===30||q===0?1:0;
 if(GX._c!==GX.cam){GX._c=GX.cam;if(!N.R||N.scr!=="game")try{N.resize()}catch(e){}else GX.pend=1}};
/* brillo neón: se calcula en cuadros alternados y se reutiliza */
if(N.LIFE&&N.LIFE.bloom){var fr=0,bc=document.createElement("canvas"),bg=bc.getContext("2d");N.LIFE.bloom=function(g,LW,LH){if(!O().glow||GX.q<2)return;var d=GX.q>=3?5:8,w=Math.max(1,Math.floor(LW/d)),h=Math.max(1,Math.floor(LH/d)),nu=bc.width!==w||bc.height!==h;if(nu){bc.width=w;bc.height=h}
 if(nu||(fr++&1)===0){bg.imageSmoothingEnabled=true;bg.globalCompositeOperation="copy";bg.drawImage(g.canvas,0,0,w,h);bg.globalCompositeOperation="multiply";bg.drawImage(bc,0,0);bg.globalCompositeOperation="source-over"}
 var sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.globalCompositeOperation="lighter";g.globalAlpha=.17;g.drawImage(bc,0,0,LW,LH);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.imageSmoothingEnabled=sm}}
/* niebla solo en media o alta */
if(N.LIFE&&N.LIFE.fog){var oFog=N.LIFE.fog;N.LIFE.fog=function(){if(GX.q<2)return;return oFog.apply(this,arguments)}}
/* menos chispas: tope de partículas (los avisos y las balas no cuentan) */
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;if(R&&R.FX&&R.FX.length>GX.cap){var L=R.FX,k=L.length-GX.cap;for(var i=0;i<L.length&&k>0;i++){var f=L[i];if(f&&!f.ring&&!f.bolt&&!f.boom&&!f.fn){L.splice(i,1);i--;k--}}}return r};
/* 30 cuadros: la partida se calcula igual, solo se dibuja uno sí y uno no */
var oR=N.render,par=0,lt=0,sum=0,cu=0,malos=0;N.render=function(t){if(GX.fps30&&N.scr==="game"&&(par^=1))return;return oR.apply(this,arguments)};
/* reloj real: intervalo entre cuadros mientras se juega, y cuánto de eso fue trabajo del juego (cpu) */
var c0=0,cpu=0,cc=0;GX.cpu=0;GX.tope=0;var oU2=N.update;N.update=function(){if(!c0)c0=performance.now();return oU2.apply(this,arguments)};
var oP=N.present;N.present=function(){var r=oP.apply(this,arguments);if(c0){cpu+=performance.now()-c0;cc++;c0=0}return r};
/* AUTOMÁTICO. Antes solo bajaba y nunca volvía a subir: un tropiezo al cargar dejaba el juego en baja para siempre.
   Ahora baja un nivel, comprueba si de verdad ayudó y, si no ayudó (pantalla a 30 por ahorro de pila), lo regresa.
   Y cada partida que corre holgada sube un nivel para la siguiente. */
var PR=null,bien=0,vent=0;
function guarda(){try{N.save()}catch(e){}}
function reloj(now){requestAnimationFrame(reloj);var d=now-lt;lt=now;var R=N.R;if(!R||N.scr!=="game"||R.paused||R.choosing||R.t<6||document.hidden||d>400||d<=0){sum=cu=0;cpu=cc=0;return}sum+=d;cu++;if(cu<100)return;var m=sum/cu;GX.cpu=cc?cpu/cc:0;sum=cu=0;cpu=cc=0;GX.ms=m;vent++;if(!GX.auto)return;var o=O(),q=GX.q;
 if(PR&&++PR.n>=2){/* ¿sirvió bajar? */if(m>PR.m*.9){if(PR.luz)o.luzA0=0;else{o.gfxA=PR.q;GX.aplica()}GX.tope=1}guarda();PR=null;malos=0;return}
 if(PR)return;
 if(m>(GX.fps30?40:23.5)&&!GX.tope){bien=0;if(++malos>=3){malos=0;/* primero se apaga la luz por GPU; si ni así, baja la calidad */if(N.LUZ&&N.LUZ.ok&&!o.luzA0&&(o.luz==null||o.luz<0)&&q>=2){PR={q:q,m:m,n:0,luz:1};o.luzA0=1;return}if(q>0&&!(q===1&&m<34)){PR={q:q,m:m,n:0};o.gfxF=o.gfxF||{};o.gfxF[q]=(o.gfxF[q]||0)+1;o.gfxA=q-1;GX.aplica()}}}
 else{malos=0;if(m<18.5)bien++}}
requestAnimationFrame(reloj);
/* una partida holgada sube un nivel (o prende la luz) para la siguiente; si ese nivel ya falló dos veces, lo deja en paz */
function sube(){var o=O();if(GX.auto&&vent>=6&&bien>=vent*.8){var q=GX.q;if(q<3&&!((o.gfxF||{})[q+1]>=2))o.gfxA=q+1;else if(o.luzA0&&q>=2&&!(o.luzF>=2)){o.luzA0=0;o.luzF=(o.luzF||0)+1}}vent=bien=malos=0;PR=null;GX.tope=0}
/* al llegar esta versión, borrón y cuenta nueva: los que se quedaron en baja vuelven a empezar en alta */
if(N.S&&N.S.opts&&O().gfxV!==45){var o0=O();o0.gfxV=45;o0.gfxA=null;o0.gfxF=null;o0.luzA0=0;o0.luzF=0;if(o0.cam2===1)o0.cam2=2}
/* medidor: Opciones → Imagen → Medidor. Sirve para saber cómo corre en un aparato que no tenemos */
var MD=null,mt=0;function medidor(){var on=O().medidor&&N.scr==="game"&&N.R;if(!on){if(MD){MD.remove();MD=null}return}if(!MD){MD=document.createElement("div");MD.className="medi";document.body.appendChild(MD)}var R=N.R;MD.textContent=Math.round(1000/(GX.ms||16))+" fps · juego "+(GX.cpu||0).toFixed(1)+" ms · "+NOM[GX.q]+(N.LUZ&&N.LUZ.activa&&N.LUZ.activa()?" + luz":"")+" · "+N.LW+"×"+N.LH+" · "+R.E.length+" bugs"}
setInterval(function(){try{medidor()}catch(e){}},700);
var oS=N.startRun;N.startRun=function(){sube();GX.aplica();if(GX.pend){GX.pend=0;try{N.resize()}catch(e){}}return oS.apply(this,arguments)};
if(N.X&&N.X.applyOpts){var oA=N.X.applyOpts;N.X.applyOpts=function(){var r=oA.apply(this,arguments);try{GX.aplica()}catch(e){}return r}}
GX.aplica();
var st=document.createElement("style");st.textContent=".medi{position:fixed;left:50%;bottom:calc(4px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;background:#07050ecc;color:#8ff0ff;font:12px/1.2 monospace;padding:3px 8px;pointer-events:none;white-space:nowrap}.optabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;position:sticky;top:0;z-index:3;padding:4px 0 8px;background:#120d2a}.optabs .nav{margin:0!important;padding:9px 2px!important;font-size:14px!important;text-align:center;min-width:0}.optabs .nav.on{box-shadow:inset 0 -4px 0 #2cf5ff,0 0 0 2px #2cf5ff!important;color:#fff}.optp[hidden]{display:none}.optp .rrow{flex-wrap:wrap}.mudo.on{background:#5a1c34!important}.gfxst{border-left:3px solid #3dff7a;padding-left:8px}.gfxst b{color:#3dff7a}.vwall .m3foot{grid-template-columns:repeat(auto-fit,minmax(90px,1fr))!important}.m3foot .tperf b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}@media(max-width:380px){.optabs .nav{font-size:12px!important}}";document.head.appendChild(st);
})(N);
