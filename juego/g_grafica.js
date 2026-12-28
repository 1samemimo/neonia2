/* NEONIA · GRÁFICOS: niveles de calidad para que corra bien en cualquier celular.
   Automático mide los cuadros por segundo reales y baja un nivel solo si hace falta. Lo que se quita primero es lo que menos se nota
   (brillos y luces finas); lo que avisa peligro nunca se quita. */
(function(N){"use strict";
var U=N.UI,GX=N.GFX={q:3,ef:2,auto:1,ms:16,n:0};
var NOM=["Mínima","Baja","Media","Alta"];GX.NOM=NOM;
function O(){return N.S.opts}
GX.aplica=function(){var o=O(),g=o.gfx;GX.auto=g==null||g==="auto"?1:0;GX.q=GX.auto?(o.gfxA==null?3:Math.max(0,Math.min(3,o.gfxA|0))):Math.max(0,Math.min(3,g|0));GX.ef=o.efx==null||o.efx<0?(GX.q<1?0:GX.q<2?1:2):o.efx|0;
 var q=GX.q;if(N.VIDA)N.VIDA.on=q>=1?1:0;if(N.ATMO){N.ATMO.cada=q>=3?2:q===2?3:5;N.ATMO.simple=q<=1?1:0}GX.cam=o.cam2==null?2:o.cam2|0;if(q<=1&&GX.cam===2)GX.cam=1;GX.cap=[110,240,650][GX.ef];GX.fps30=o.fps===30||q===0?1:0;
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
/* reloj real: intervalo entre cuadros mientras se juega */
function reloj(now){requestAnimationFrame(reloj);var d=now-lt;lt=now;var R=N.R;if(!R||N.scr!=="game"||R.paused||R.choosing||R.t<4||document.hidden||d>400||d<=0){sum=cu=0;return}sum+=d;cu++;if(cu<100)return;var m=sum/cu;sum=cu=0;GX.ms=m;if(!GX.auto)return;
 if(m>(GX.fps30?40:23.5)){if(++malos>=2){malos=0;var o=O(),q=GX.q;/* primero se apaga la luz por GPU; si ni así, baja la calidad */if(N.LUZ&&N.LUZ.ok&&!o.luzA0&&(o.luz==null||o.luz<0)&&q>=2){o.luzA0=1;try{N.save()}catch(e){}return}if(q>0&&!(q===1&&m<34)){o.gfxA=q-1;GX.aplica();try{N.save()}catch(e){}if(!GX.dicho){GX.dicho=1;if((N.S.st.runs||0)>2&&N.scr!=="game")N.toast("Gráficos: "+NOM[GX.q],"Los ajusté para que corra fluido. Puedes cambiarlo en Opciones")}}}}else malos=0}
requestAnimationFrame(reloj);
var oS=N.startRun;N.startRun=function(){GX.aplica();if(GX.pend){GX.pend=0;try{N.resize()}catch(e){}}return oS.apply(this,arguments)};
if(N.X&&N.X.applyOpts){var oA=N.X.applyOpts;N.X.applyOpts=function(){var r=oA.apply(this,arguments);try{GX.aplica()}catch(e){}return r}}
GX.aplica();
var st=document.createElement("style");st.textContent=".optabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;position:sticky;top:0;z-index:3;padding:4px 0 8px;background:#120d2a}.optabs .nav{margin:0!important;padding:9px 2px!important;font-size:14px!important;text-align:center;min-width:0}.optabs .nav.on{box-shadow:inset 0 -4px 0 #2cf5ff,0 0 0 2px #2cf5ff!important;color:#fff}.optp[hidden]{display:none}.optp .rrow{flex-wrap:wrap}.mudo.on{background:#5a1c34!important}.gfxst{border-left:3px solid #3dff7a;padding-left:8px}.gfxst b{color:#3dff7a}.vwall .m3foot{grid-template-columns:repeat(auto-fit,minmax(90px,1fr))!important}.m3foot .tperf b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}@media(max-width:380px){.optabs .nav{font-size:12px!important}}";document.head.appendChild(st);
})(N);
