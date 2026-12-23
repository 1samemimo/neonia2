/* TALLER: corre dentro del navegador del horno. Cada jefe se registra: TALLER.badbuncio={fases:[{w,h,ox,oy,nf:{idle:12,…},cps:{idle:9,…},dibuja:function(st,f,n){…return canvas o PX.S}},…]} */
var TALLER={};
(function(){"use strict";
var TB={};
function lejos(a,b){var r=(a&255)-(b&255),g=(a>>8&255)-(b>>8&255),z=(a>>16&255)-(b>>16&255),m=((a&255)+(b&255))/2;return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*z*z)}
function tono(T,c){for(var i=0,b=1e9,q=c;i<T.r.length;i++){var d=lejos(c,T.r[i]);if(d<b){b=d;q=T.r[i]}}if(b>T.u){q=c;T.r.push(c)}T.m.set(c,q);return q}
/* junta tonos casi iguales (misma tabla para toda la fase) y absorbe pixeles sueltos */
TALLER.limpia=function(cv,key,u){var w=cv.width,h=cv.height,n=w*h,g=cv.getContext("2d"),I=g.getImageData(0,0,w,h),D=new Uint32Array(I.data.buffer),T=TB[key]||(TB[key]={m:new Map(),r:[],u:u||34}),i,c,k,v,x,y,su=0;
 for(i=0;i<n;i++){c=D[i];if(!c)continue;if((c>>>24)<128){D[i]=0;continue}c=(c|0xff000000)>>>0;v=T.m.get(c);D[i]=v===undefined?tono(T,c):v}
 for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;c=D[i];if(!c)continue;var ig=0;for(k=0;k<8;k++)if(D[i+[-1,1,-w,w,-w-1,-w+1,w-1,w+1][k]]===c){ig=1;break}if(ig)continue;su++;var bd=1e9,bc=0;for(k=0;k<4;k++){v=D[i+[-1,1,-w,w][k]];if(!v)continue;var d=lejos(c,v);if(d<bd){bd=d;bc=v}}if(bc&&bd<110)D[i]=bc}
 g.putImageData(I,0,0);cv._su=su;return cv};
TALLER.colores=function(key){return TB[key]?TB[key].r.length:0};
TALLER.cuadro=function(id,ph,st,f){var J=TALLER[id],P=J.fases[ph-1],n=P.nf[st]||1,c=P.dibuja(st,f,n);if(c&&c.render)c=c.render(P.render||{});return P.sucio?c:TALLER.limpia(c,id+ph,P.u)};
TALLER.caja=function(cv){var w=cv.width,h=cv.height,d=cv.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return[a,b,c+1,e+1]};
})();
