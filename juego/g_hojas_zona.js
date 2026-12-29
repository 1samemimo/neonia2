/* NEONIA · HOJAS DE ZONA: los jefes de cada mundo con sus cuadros grandes (los mismos que hace el taller para Badbuncio, Mia y Saúl).
   Aquí solo vive lo que es distinto en ellos: qué gesto le toca a cada ataque, esconderse y salir, la altura, la derrota y el plan B sin internet.
   Solo se entera del ataque y del reloj; no cambia daño, tiempos ni aciertos. */
(function(N){"use strict";
var HJ=N.HOJAS,DAT=N.HOJA,BO=N.BOSS;if(!HJ||!DAT||!BO)return;
var F=Math.floor,mn=Math.min,mx=Math.max,rd=Math.round,Z=N.HOJAS_Z={err:null};
function warn(x){if(!Z.err){Z.err=String(x&&x.stack||x);console.warn("hojas zona",x)}}
function now(){return performance.now()/1000}
function cl(v,a,b){return v<a?a:v>b?b:v}
function mia(e){return!!(e&&e.boss&&!e.mini&&DAT[e.bid]&&!HJ.amigo(e.bid))}
/* ---------- qué gesto acompaña a cada ataque. Lo que no esté aquí alterna ata y atb al soltar el aviso ---------- */
var GEN={espiral:"esp",abanico:"esp",invoca:"burla",lluvia:"esp",laser:"ata",muro:"atb",ondas:"atb",anillos:"atb",rebote:"ata",dirigidos:"ata",copia:"burla",salto:"ata",embestida:"dash",grietas:"atb",vias:"atb",radar:"esp",prensa:"atb",llave:"ata",burbujas:"esp",tarjeta:"atb",cempasuchil:"esp",cuarentena:"esp"};
Z.GESTO={
 bache:{jHoyos:"ata",jAplanadora:"atb",jConos:"esp",jSumidero:"hunde",abanico:"esp",grietas:"ata"},
 pinatota:{jColacion:"esp",jBarrido:"atb",jDulcitos:"burla",espiral:"ata",abanico:"ata",rebote:"ata",muro:"atb"},
 antenon:{jSatelites:"esp",jEnlace:"esp",jEstatica:"atb",laser:"ata",lluvia:"esp",radar:"atb",ondas:"atb"},
 tren:{jMetro:"esp",jBoletos:"esp",jSuelta:"atb",jSinFrenos:"ata",ondas:"atb"},
 virus:{jDescarga:"esp",jArchivos:"ata",jPopups:"ata",jCorrupto:"atb",espiral:"ata",dirigidos:"ata",muro:"atb"},
 rueda:{jVuelta:"esp",jBoletos:"ata",jTiro:"ata",jCanastillas:"esp",espiral:"esp",rodar:"atb"},
 catrina:{jVelas:"esp",jSendero:"atb",jCalaquitas:"burla",jPapel:"ata",jVals:"esp",espiral:"ata"},
 enmascarado:{jTope:"ata",jPlancha:"atb",jSillas:"atb",jRuditos:"burla",ondas:"esp"},
 tortilladora:{jBanda:"esp",jPrensa:"ata",rebote:"atb",jKilos:"esp",jComal:"esp",jTortillazo:"atb"},
 ajolote:{jOla:"atb",jSumerge:"hunde",jCharales:"burla",jRegenera:"esp",jLirios:"burla",espiral:"esp"},
 arbitro:{jPenal:"ata",jSilbato:"atb",tarjeta:"ata",jAbanderados:"burla",jVAR:"esp",jFuera:"atb",cartas:"ata"},
 serpiente:{jGlifos:"esp",abanico:"atb",jSerpentines:"burla",laser:"ata",grietas:"atb",jBarrido:"atb",espiral:"esp"},
 antivirus:{jEscaneo:"atb",dirigidos:"ata",jProbetas:"ata",jEnfermeros:"esp",laser:"atb",tiles:"burla"},
 apagon:{jCables:"ata",jFoquitos:"burla",lluvia:"esp",tiles:"atb",apagon:"esp",jSobrecarga:"atb"},
 neoniaexe:{jHoyos:"ata",jColacion:"esp",jEstatica:"atb",jMetro:"esp",jCorrupto:"atb",jEcos:"burla",jTiro:"ata",jSendero:"atb",jPlancha:"ata",jBanda:"esp",jOla:"atb",jVAR:"esp",jGlifos:"esp",jEscaneo:"atb",jCables:"ata",jSinFrenos:"ata",jSumidero:"esp",jBarrido:"atb"}};
function gesto(id,nm){return Z.GESTO[id]&&Z.GESTO[id][nm]||GEN[nm]||"ata"}
/* cada ataque deja dicho su gesto; se envuelve una sola vez por nombre */
function envuelve(){var A=BO.A;if(!A)return;Object.keys(A).forEach(function(nm){var f=A[nm];if(typeof f!=="function"||f._hz)return;var w=function(e){if(mia(e)&&nm!=="copia"&&nm!=="nada")e._za={s:gesto(e.bid,nm),t:now(),nm:nm};return f.apply(this,arguments)};w._hz=1;A[nm]=w})}
envuelve();setTimeout(envuelve,0);
/* ---------- cuadro que toca ---------- */
HJ.zona=function(e,t,z,D,ph){var q=e._za,tl=e.st==="tele",S,k,f,i0;
 /* estuvo escondido (drenaje, agua): al volver sale con su propio cuadro */
 if(z.vis&&t-z.vis>.3&&e._oc&&D.sale){z.sa=t;e._oc=0}z.vis=t;if(z.sa){k=(t-z.sa)*D.sale.c;if(k<D.sale.n&&!(e.trans>0))return["sale",F(k)];z.sa=0}
 if(e.trans>0||e.tired>0||t-z.pt0<(D.entra?D.entra.n/D.entra.c:0)||!q)return null;
 k=t-q.t;if(k>6){e._za=null;return null}
 if(q.s==="hunde"){S=D.hunde;if(!S){q.s="ata";return null}if(k<1.4)return["hunde",mn(S.n-1,F(k*S.c))];e._za=null;return null}
 if(e.dash>0)return null;S=D[q.s];if(!S){e._za=null;return null}
 if(q.s==="esp"||q.s==="burla"){/* se sostiene mientras el ataque siga saliendo */
  if(tl||e.act||k<.75){q.f=0;return["esp"===q.s?"esp":"burla",q.s==="esp"?HJ.sostiene(S,"esp",k):F(k*S.c)%S.n]}
  if(!q.f)q.f=t;i0=q.s==="esp"?mx(1,F(.72*S.n)):0;f=q.s==="esp"?i0+F((t-q.f)*S.c):F(k*S.c);if(f<S.n)return[q.s,f];e._za=null;return null}
 if(tl){q.tl=1;return null}
 /* con aviso entra directo al estirón; sin aviso hace la anticipación completa */
 if(!q.r){if(!q.tl&&k<.1)return null;q.r=t;q.i=q.tl?F(S.n*.28):0}
 f=q.i+F((t-q.r)*S.c);if(f<S.n)return[q.s,f];e._za=null;z.hit=0;return null};
/* ---------- el dibujo del jefe pasa por aquí (los amigos van por N.bossF) ---------- */
var oBS=N.bossSpr;N.bossSpr=function(e){if(mia(e))try{var c=HJ.dame(e);if(c){e._hz=1;return c}}catch(x){warn(x)}return oBS?oBS.apply(this,arguments):null};
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(mia(e)){e.h=mx(e.h||0,130)}return e};
var oU=N.update;N.update=function(){var r=oU.apply(this,arguments),b=N.R&&N.R.boss;if(b&&mia(b)&&b.hide>0)b._oc=1;return r};
/* sin flotar de más: el vaivén ya viene en cada cuadro */
var F2=N.FX2;if(F2){if(F2.bob){var oB=F2.bob;F2.bob=function(e){return mia(e)&&e._s&&e._s._ho?0:oB.apply(this,arguments)}}
 if(F2.shatter){var oSh=F2.shatter;F2.shatter=function(e){var ph=cl(e&&e.ph||1,1,3);if(!mia(e)||!N.R||!HJ.derrota(e.bid,ph,0))return oSh.apply(this,arguments);CAE.length=0;CAE.push({id:e.bid,ph:ph,x:rd(e.x),y:rd(e.y),fl:!!(e._fl||e._flip),t0:now()});N.R.slow=.7}}}
/* derrota: su propia caída completa y luego se deshace en pixeles */
var CAE=[];
function caen(g){var t=now();for(var i=CAE.length-1;i>=0;i--){var q=CAE[i],k=t-q.t0,s=k>=0&&k<9?HJ.derrota(q.id,q.ph,k):null;if(!s){CAE.splice(i,1);continue}
 if(k>1.8){CAE.splice(i,1);if(oSh)oSh.call(F2,{_src:s,x:q.x,y:q.y,sc:1,boss:1,_flip:q.fl,bid:q.id});continue}
 var on=N.S&&N.S.opts&&N.S.opts.flash!==false;g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(q.x,q.y,84,12,0,0,Math.PI*2);g.fill();g.save();if(q.fl&&!s._fijo){g.translate(q.x*2,0);g.scale(-1,1)}g.drawImage(k<.1&&on?N.flashF(s,"ko","#ffffff"):s,q.x-rd(s.width/2),q.y+3-s.height+(s._dy||0));g.restore()}}
var AN=N.ANIM;if(AN&&AN.draw){var oAD=AN.draw;AN.draw=function(g){if(CAE.length)try{caen(g)}catch(x){warn(x);CAE.length=0}return oAD.apply(this,arguments)}}
/* ---------- plan B: si faltando poco las hojas no llegaron, se preparan los dibujos de antes ---------- */
var oU2=N.update;N.update=function(){var r=oU2.apply(this,arguments),R=N.R,id=R&&R.S&&R.S.boss;if(R&&!R._pb&&!R.boss&&DAT[id]&&!HJ.amigo(id)&&(R.t>(R.S.bossAt||600)-22||R.ll)){R._pb=1;if(Z.falta(id)&&N.jefeCocer)N.jefeCocer(id)}return r};
Z.falta=function(id){return!DAT[id]||HJ.falla>3||!HJ.tiene(id,1,["idle"])};
/* ---------- pasos que pesan: los gigantes hacen temblar el piso al caminar ---------- */
var PASO={ajolote:[.64,1.5,"#bff4ff",.42],tortilladora:[.52,1.2,"#ffcf8a",.6]},oUP=N.update;
N.update=function(dt){var r=oUP.apply(this,arguments),R=N.R,b=R&&R.boss,q=b&&PASO[b.bid];if(q&&!R.paused&&!b.dead&&!(b.hide>0)&&!(b.dash>0)&&!(b.tired>0)&&!(b.trans>0)&&!(b.bid==="ajolote"&&b.ph===2)){var dx=b.x-(b._px||b.x),dy=b.y-(b._py||b.y),v=Math.hypot(dx,dy)/(dt||.016);b._px=b.x;b._py=b.y;if(v>9&&v<400){b._pt=(b._pt||0)+dt;if(b._pt>=q[0]){b._pt=0;b._pp=-(b._pp||1);var G=N.G,X=b.x+b._pp*26;if(N.S.opts.shake!==0)G.shake(q[1]);G.ring(X,b.y+2,30,q[2],.34);G.burst(X,b.y,q[2],5);try{SFX.play("golpe",{gap:.2,pitch:q[3],vol:.6})}catch(x){}}}}return r};
})(N);
