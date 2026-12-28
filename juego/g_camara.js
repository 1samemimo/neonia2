/* NEONIA · CÁMARA DE PELEA (28 dic 2026)
   En el teléfono parado solo cabían 393 pixeles de ancho y el ruedo mide 504: no se veían los lados y el jefe tapaba todo.
   Al llegar un jefe la cámara se aleja UN paso entero (de 3 a 2 en iPhone) y cabe el ruedo completo; al terminar regresa.
   El cambio se ve como un movimiento de cámara: se dibuja recortado al centro y se abre poco a poco. */
(function(N){"use strict";
var CA=N.CAMARA={on:1,t0:0,k:1,m:0};
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function toca(){var R=N.R,A=R&&R.arena;return!!(CA.on&&N.scr==="game"&&A&&A.e&&!A.e.dead&&!A.end&&!R.over&&(!N.GFX||N.GFX.q>=0))}
function pon(v){var a=N.LW;N.lejos=v;N.resize();return N.LW/a}
/* 0 cerca · 1 alejándose · 2 lejos · 3 regresando */
CA.tick=function(){var q=toca(),n=performance.now();
 if(CA.m===0&&q){var k=pon(1);if(k>1.02){CA.k=k;CA.t0=n;CA.m=rm()?2:1;N.acerca=rm()?1:k}else{N.lejos=0;CA.m=9}}
 else if(CA.m===9&&!q)CA.m=0;
 else if(CA.m===1){var p=Math.min(1,(n-CA.t0)/900),e=1-Math.pow(1-p,3);N.acerca=CA.k+(1-CA.k)*e;if(p>=1){N.acerca=1;CA.m=2}if(!q){CA.m=3;CA.t0=n}}
 else if(CA.m===2&&!q){CA.m=3;CA.t0=n}
 else if(CA.m===3){var p2=rm()||N.scr!=="game"?1:Math.min(1,(n-CA.t0-700)/700);if(p2>0){N.acerca=1+(CA.k-1)*p2*p2*(3-2*p2);if(p2>=1){N.acerca=1;pon(0);CA.m=0}}}};
var oP=N.present;N.present=function(){var r=oP.apply(this,arguments);try{CA.tick()}catch(x){CA.on=0;N.lejos=0;N.acerca=1;console.error("camara",x)}return r}
})(N);
