/* NEONIA — g_spr.js: sprites hechos con SpriteCook (pixel art real) con respaldo al motor procedural.
   Cada personaje: idle (cuadro fijo, respira con el motor) y animaciones en tira horizontal.
   Todo se alinea a un lienzo común con los pies en la base; el motor solo redimensiona a tamaños enteros. */
(function(N){"use strict";
var A=N.SPRA||{},IMG={},CV={};
function load(id,k,src){var im=new Image();im.onload=function(){IMG[id+"|"+k]=im;N.SPR_OK=1};im.src=src}
for(var id in A)for(var k in A[id])if(A[id][k].src)load(id,k,A[id][k].src);
function frame(id,an,f){var d=A[id];if(!d)return null;var key=d[an]&&d[an].src&&an!=="idle"?an:(an==="run"&&d.run?"run":"idle"),im=IMG[id+"|"+key];if(!im)return null;var D=d[key],n=D.n||1,fi=((Math.floor(f)%n)+n)%n,ck=id+"|"+key+"|"+fi;if(CV[ck])return CV[ck];
 var W=d.cw||72,H=d.ch||72,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 if(n>1){var fw=D.fw,fh=D.fh;g.drawImage(im,fi*fw,0,fw,fh,Math.round((W-fw)/2),H-fh,fw,fh)}else g.drawImage(im,Math.round((W-im.width)/2)+(D.ox||0),H-im.height-(D.oy||0));
 return CV[ck]=c}
N.sprFrame=function(id,an,f){return frame(id,an,f)};
N.sprHas=function(id){return!!(A[id]&&IMG[id+"|idle"])};
N.sprAnim=function(id,an){var d=(N.SPR_BIG&&A[id+"@L"])||A[id];if(!d)return null;var D=an==="run"&&d.run?d.run:d.idle;return D?{n:D.n||1,cyc:D.cyc||0}:null};
var oB=N.bossF;N.bossF=function(id,an,f){if(A[id]&&IMG[id+"|idle"]){var c=frame(id,an,f);if(c)return c}return oB.apply(this,arguments)};
var oH=N.heroF;N.heroF=function(id,an,f,sk){if(A[id]&&IMG[id+"|idle"]){var vid=N.SPR_BIG&&A[id+"@L"]&&IMG[id+"@L|idle"]?id+"@L":id,c=frame(vid,an,f);if(c){if(sk==null)sk=N.S&&N.S.skin&&N.S.skin[id];if(sk&&N.X&&N.X.skinF){var k2="sk"+vid+an+f+sk;return CV[k2]||(CV[k2]=N.X.skinF(c,sk))}return c}}return oH.apply(this,arguments)};
})(N);
