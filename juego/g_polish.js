/* NEONIA · Pulido general (auditoría QA/UX del 16 dic):
   - Anillo de piso bajo el héroe: siempre sabes dónde estás aunque haya 300 bugs (pixel nativo, tramado).
   - Topes de partículas y textos flotantes para que el celular no se ahogue en el late game.
   (Las oleadas ya nacen fuera de pantalla; las emboscadas siempre se avisan antes.) */
(function(N){"use strict";
var TAU=Math.PI*2;
try{if(N.S&&N.S.opts&&N.S.opts.soft==null)N.S.opts.soft=0}catch(e){}
/* anillo bajo el héroe (capa de atrás, debajo de los sprites) */
function ring(g,t){var R=N.R;if(!R||!R.P||N.scr!=="game")return;var Ps=R.PS&&R.PS.length?R.PS:[R.P];
 Ps.forEach(function(P,pi){if(!P||P.dead||P.hp<=0)return;var x=Math.round(P.x),y=Math.round(P.y)+1,rx=11,ry=4,col=pi===0?"#2cf5ff":["#ff4fd8","#ffd23c","#3dff7a"][(pi-1)%3],n=34,ph=Math.floor(t*10);
  g.save();g.globalAlpha=.55;g.fillStyle=col;for(var i=0;i<n;i++){if((i+ph)%6===0)continue;var a=i/n*TAU;g.fillRect(x+Math.round(Math.cos(a)*rx),y+Math.round(Math.sin(a)*ry),1,1)}
  /* marca de dirección: 3 píxeles hacia donde miras */
  var mx=P.mx||P.face||1,my=P.my||0,l=Math.hypot(mx,my)||1;mx/=l;my/=l;g.globalAlpha=.8;for(var k=0;k<3;k++)g.fillRect(x+Math.round(mx*(rx+2+k)),y+Math.round(my*(ry+1+k*.5)),1,1);
  g.restore()})}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)ring(g,t);if(oDA)return oDA.apply(this,arguments)};
/* topes */
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R)return;
 var fxc=N.S.opts&&N.S.opts.soft?220:650;if(R.FX&&R.FX.length>fxc)R.FX.splice(0,R.FX.length-fxc);
 if(R.TX&&R.TX.length>90)R.TX.splice(0,R.TX.length-90);
 if(R.IMP&&R.IMP.length>40)R.IMP.splice(0,R.IMP.length-40)};
})(N);
