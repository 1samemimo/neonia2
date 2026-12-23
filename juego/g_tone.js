/* NEONIA — g_tone.js: tono más serio y amenazante
   - Versiones 2.0: ojos ámbar que brillan y cuerpo un poco más oscuro.
   - Versiones 3.0 y élites: ojos rojos incandescentes, cuerpo ensombrecido y borde rojo: se ven peligrosos.
   - Bugs base: ojos con brillo frío, sin cambiar su forma.
   Se procesa una vez por cuadro y se guarda en caché. */
(function(N){"use strict";
var C={};
function hx(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function grade(src,o){var c=document.createElement("canvas");c.width=src.width;c.height=src.height;var g=c.getContext("2d");g.drawImage(src,0,0);var id=g.getImageData(0,0,c.width,c.height),d=id.data,w=c.width,h=c.height,E=hx(o.eye),D=hx("#1b1230"),Rr=o.rim?hx(o.rim):null;
 for(var i=0;i<d.length;i+=4){if(!d[i+3])continue;var r=d[i],gg=d[i+1],b=d[i+2];
  if(r>225&&gg>225&&b>225){d[i]=E[0];d[i+1]=E[1];d[i+2]=E[2];continue}
  if(r+gg+b<70)continue;var k=o.dark;d[i]=r+(D[0]-r)*k;d[i+1]=gg+(D[1]-gg)*k;d[i+2]=b+(D[2]-b)*k}
 if(Rr){for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var j=(y*w+x)*4;if(!d[j+3])continue;if(!d[j+4+3]||!d[j+w*4+3]){if(d[j]+d[j+1]+d[j+2]<70)continue;var m=.55;d[j]=d[j]+(Rr[0]-d[j])*m;d[j+1]=d[j+1]+(Rr[1]-d[j+1])*m;d[j+2]=d[j+2]+(Rr[2]-d[j+2])*m}}}
 g.putImageData(id,0,0);return c}
N.TONE={grade:grade};var oE=N.enF;N.enF=function(id,f,st,mod,ver){var src=oE.apply(this,arguments);var key=id+"|"+f+"|"+(st||"")+"|"+(mod||"")+"|"+(ver||0);if(C[key])return C[key];
 var o=ver>=3?{eye:"#ff2d3d",dark:.28,rim:"#ff3d4d"}:ver===2?{eye:"#ffb02e",dark:.14}:{eye:"#e8f4ff",dark:.05};return C[key]=grade(src,o)};
var oL=N.eliteF;if(oL)N.eliteF=function(id,f){var src=oL.apply(this,arguments),key="EL"+id+"|"+f;return C[key]||(C[key]=grade(src,{eye:"#ff2d3d",dark:.22,rim:"#ff3d4d"}))};
})(N);
