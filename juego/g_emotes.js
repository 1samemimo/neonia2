/* NEONIA · Emotes en pixel art
   12 emotes animados (2 cuadros, 18×18, dibujados nativos con el motor PX: sombreado con tono desplazado y contorno selectivo).
   Salen en un globo arriba de tu héroe y en el mapa de tus amigos; también se mandan en la sala.
   En la red viajan como ["~id", marca] dentro de la presencia, así que no pesan nada. */
(function(N){"use strict";
var NET=N.NET;if(!NET||typeof PX==="undefined")return;
var O="#1b1230",W="#f4f0ff";
function C(){return new PX.S(18,18)}
function dots(s,a,c){for(var i=0;i<a.length;i+=2)s.dot(a[i],a[i+1],c);return s}
function face(s,col,dx,dy){s.ell(9+dx,9+dy,6.6,6.6,col,PX.sph(8+dx,8+dy,7.2,7.2));return s}
var ART={
 jaja:function(f){var s=C(),d=f?-1:0;face(s,"#ffd23c",0,d);dots(s,[5,8+d,6,7+d,7,8+d,10,8+d,11,7+d,12,8+d],O);
  dots(s,[6,11+d,7,11+d,8,11+d,9,11+d,10,11+d,11,11+d,6,12+d,11,12+d,7,13+d,8,13+d,9,13+d,10,13+d],O);dots(s,[7,12+d,10,12+d],"#b01040");dots(s,[8,12+d,9,12+d],"#ff8fb8");
  dots(s,f?[2,9,15,9,2,10,15,10]:[3,8,14,8],"#5ad8ff");return s},
 love:function(f){var s=C(),k=f?1:0,c="#ff3d4d",sh=PX.sph(7,6,8,8);s.ell(6,7,3+k*.7,3+k*.7,c,sh);s.ell(12,7,3+k*.7,3+k*.7,c,sh);s.poly([2.6-k*.7,8,15.4+k*.7,8,9,15.6+k*.9],c,sh);dots(s,[5,5,4,6],"#ffd0dc");if(f)dots(s,[15,2,14,3,16,3,15,4],"#ffd23c");return s},
 grr:function(f){var s=C(),x=f?1:0;face(s,"#ff5a4d",x,0);dots(s,[5+x,5,6+x,6,7+x,7,13+x,5,12+x,6,11+x,7],O);dots(s,[6+x,8,6+x,9,12+x,8,12+x,9],O);dots(s,[8+x,11,9+x,11,10+x,11,7+x,12,11+x,12],O);
  dots(s,f?[2,2,3,1,15,2,14,1,1,3]:[2,3,3,2,15,3,14,2],"#e8e4ff");return s},
 buu:function(f){var s=C();face(s,"#ffd23c",0,0);dots(s,[5,7,7,7,6,8,11,7,13,7,12,8],O);dots(s,[7,12,8,11,9,11,10,11,11,12],O);dots(s,[8,12,9,12,10,12],"#b01040");
  dots(s,f?[6,9,6,11,6,12,12,9,12,11,12,12,6,14,12,14]:[6,9,6,10,6,12,12,9,12,10,12,12,6,13,12,13],"#5ad8ff");return s},
 bien:function(f){var s=C(),d=f?-1:0,sk="#f2b07a",k="#c0743f";s.rect(1,9,4,7,"#2cf5ff",PX.cyl(3,2,9,16));s.rect(5,8.5,9,7.5,sk,PX.sph(8,10,7,6));s.ell(13.2,12.2,1.6,3.6,sk,PX.sph(12,11,3,4));
  s.cap(7.2,9+d,6.6,3.2+d,2.3,sk,PX.sph(6,5+d,3,5));dots(s,[10,11,11,11,12,11,13,11,10,13,11,13,12,13,13,13],k);dots(s,[8,9+d,8,10],k);
  if(f)dots(s,[15,2,14,3,16,3,15,4,15,3],"#fff3a8");else dots(s,[15,3],"#fff3a8");return s},
 elote:function(f){var s=C(),d=f?-1:0;s.cap(2.5,16,5.5,12.5,1,"#c08a5a",PX.flat(2));s.cap(6.5,11.5+d,13,4.5+d,3.3,"#ffd23c",PX.sph(8,6+d,6,6));
  for(var y=0;y<18;y++)for(var x=0;x<18;x++){var m=s.has(x,y);if(m==="#ffd23c"&&(x+y)%2===0&&x%2===0)s.dot(x,y,"#e8a020")}
  dots(s,[8,6+d,10,7+d,9,9+d,11,9+d,12,6+d,7,10+d],"#fff7e0");dots(s,[9,5+d,12,8+d,8,11+d,11,4+d],"#ff3d4d");
  s.poly([3,14,4,8,8,12.5],"#3dff7a",PX.sph(5,10,4,4));s.poly([4,15,10,13,6,11],"#1fb86a",PX.sph(6,12,4,3));if(f)dots(s,[15,13,16,12,14,14],"#ffd23c");return s},
 valio:function(f){var s=C(),j=f?1:0;s.ell(9,8,6.2,5.6,W,PX.sph(8,7,6.5,6));s.rect(5,11,8,3+j,W,PX.flat(2));var a=f?"#ffd23c":"#2cf5ff";
  dots(s,[6,7,5,8,7,8,6,9,12,7,11,8,13,8,12,9],"#ff4fd8");dots(s,[6,8,12,8],a);dots(s,[9,4],"#ffd23c");dots(s,[8,4,10,4],"#ff8a3d");dots(s,[9,10,9,11],O);dots(s,[6,13+j,8,13+j,10,13+j,12,13+j],O);if(j)dots(s,[7,12,8,12,9,12,10,12,11,12],"#3a2a5a");return s},
 arde:function(f){var s=C(),t=f?1:0;s.poly([9+t,1,13.6,8,14.4,12.5,9,16.4,3.6,12.5,4.4,8],"#ff3d4d",PX.flat(2),{fx:1});s.poly([5.6-t,6,7,9,4.6,9],"#ff3d4d",PX.flat(2),{fx:1});
  s.ell(9,11.5,4,4.4,"#ff8a1f",PX.flat(2),{fx:1});s.poly([9-t,5.5,11.5,10,6.5,10],"#ff8a1f",PX.flat(2),{fx:1});s.ell(9,13,2.3,2.6,"#ffd23c",PX.flat(2),{fx:1});dots(s,[9,13,9,14],"#fff7d0");return s},
 miau:function(f){var s=C(),g="#8d8fa8";s.ell(9,10.5,6.4,5.4,g,PX.sph(8,9,7,6));s.poly([3,9,3.6,2.4,8,6],g,PX.sph(5,5,4,4));s.poly(f?[15,9,15.4,3.4,10,6]:[15,9,14.4,2.4,10,6],g,PX.sph(13,5,4,4));
  s.ell(9,12.6,3.4,2.4,W,PX.sph(8.5,12,3.5,2.5));dots(s,[9,6,9,7,9,8],W);dots(s,[5,4,13,f?5:4],"#ff8fb8");dots(s,[5,10,6,9,7,10,11,10,12,9,13,10],O);dots(s,[9,11],"#ff8fb8");dots(s,[8,13,9,12,10,13],O);dots(s,[2,11,1,12,16,11,17,12],"#e8e4ff");
  if(f)dots(s,[15,1,16,1,14,2,15,2,16,2,17,2,15,3,16,3],"#ff4fd8");return s},
 gg:function(f){var s=C(),c=f?"#fff3a8":"#ffd23c",G=[".###.","#...#","#....","#.###","#...#","#...#",".###."];
  [2,11].forEach(function(x0){for(var y=0;y<7;y++)for(var x=0;x<5;x++)if(G[y][x]==="#")s.dot(x0+x,6+y,y<2?c:"#ffb02e")});if(f)dots(s,[15,2,14,3,16,3,15,4,15,3,3,3],"#ffffff");return s},
 ayuda:function(f){var s=C();s.ell(9,9,6.6,6.6,f?"#ff6a5a":"#ff3d4d",PX.sph(8,8,7.2,7.2));s.rect(8,4,2,6,W,null,{fx:1});s.rect(8,12,2,2,W,null,{fx:1});if(f)dots(s,[9,0,9,17,0,9,17,9,2,2,15,2,2,15,15,15],"#ffd23c");return s},
 zzz:function(f){var s=C();face(s,"#ffd23c",-1,1);dots(s,[4,9,5,9,6,9,10,9,11,9,12,9],O);dots(s,[8,13,9,13],O);var Z=function(x,y,c){dots(s,[x,y,x+1,y,x+2,y,x+1,y+1,x,y+2,x+1,y+2,x+2,y+2],c)};Z(13,4,"#cfc6ff");if(f)Z(14,0,W);return s}
};
var LIST=[["jaja","JAJAJA","rebote"],["love","Te quiero","estrella"],["bien","¡Bien!","confirmar"],["gg","GG","estrella"],["grr","¡Grr!","golpe"],["buu","Buuu","woosh"],
 ["elote","¡Elote!","chip"],["arde","¡Está que arde!","woosh"],["valio","¡Ya valió!","silbato"],["miau","Miau","miau"],["ayuda","¡Ayuda!","aviso"],["zzz","Ahorita vuelvo","hover"]];
var CACHE={};
function icon(id,f){f=f?1:0;var k=id+f;if(CACHE[k])return CACHE[k];var fn=ART[id];if(!fn)return null;var cv;try{cv=fn(f).render({rim:null})}catch(e){cv=null}return CACHE[k]=cv}
function byId(id){for(var i=0;i<LIST.length;i++)if(LIST[i][0]===id)return LIST[i];return null}
/* globo en el mundo (coordenadas de mundo, sin escalar) */
function bubble(g,x,y,id,age,t){if(age>2.8)return;var cv=icon(id,Math.floor(t*4)%2);if(!cv)return;var rise=age<.12?2:age<.2?1:0,bx=Math.round(x-11),by=Math.round(y-73+rise);
 if(age>2.5&&Math.floor(t*20)%2)return;g.fillStyle=O;g.fillRect(bx+1,by,20,22);g.fillRect(bx,by+1,22,20);g.fillStyle=W;g.fillRect(bx+2,by+1,18,20);g.fillRect(bx+1,by+2,20,18);
 g.fillStyle=O;g.fillRect(bx+9,by+22,4,1);g.fillRect(bx+10,by+23,2,1);g.fillStyle=W;g.fillRect(bx+10,by+21,2,1);g.drawImage(cv,bx+2,by+2)}
function isIcon(em){return em&&typeof em[0]==="string"&&em[0].charAt(0)==="~"}
var LOC={};/* marca del emisor → hora local en que lo vimos (los relojes de cada celular no coinciden) */
function ageOf(key,em){var mk=key+"|"+em[0]+"|"+em[1];if(!LOC[mk])LOC[mk]=performance.now();return(performance.now()-LOC[mk])/1000}
var EMO={LIST:LIST,icon:icon,isIcon:isIcon,
 send:function(id){var R=N.R,e=byId(id);if(!e)return;var now=performance.now();if(EMO.last&&now-EMO.last<700)return;EMO.last=now;
  if(R&&R.coop){R.em=["~"+id,Date.now()];R.emT=2.8;R.emL=now}try{SFX.play(e[2],{gap:.3})}catch(x){}}};
N.EMO=EMO;
/* teclas 1–9 y 0 = emotes; G = ¡Aquí!; T = abrir el panel */
NET.emote=function(i){var e=LIST[i];if(e)EMO.send(e[0])};
var oKey=N.onKey;N.onKey=function(k,e){var R=N.R;if(N.scr==="game"&&R&&R.coop&&!R.choosing&&!R.paused&&!R.over){if(k>="0"&&k<="9"&&!document.querySelector("#ov .lotx,#ov .antx,#ov .tgx")){NET.emote(k==="0"?9:+k-1);return}if(k==="g"&&NET.ping){NET.ping();return}if(k==="t"){var row=document.querySelector("#hud .emorow");if(row)row.hidden=!row.hidden;return}}return oKey?oKey.apply(this,arguments):undefined};
/* dibujo: el tuyo en la capa de arriba y el de tus amigos junto a su héroe */
if(N.MAP){var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;var R=N.R;if(top&&R&&R.coop&&isIcon(R.em)&&R.emL)try{bubble(g,R.P.x,R.P.y,R.em[0].slice(1),(performance.now()-R.emL)/1000,t)}catch(e){}return r}}
var oOne=NET.drawOne;NET.drawOne=function(g,o,t){oOne.apply(NET,arguments);try{if(isIcon(o.em)&&!o.dn)bubble(g,o.x,o.y,o.em[0].slice(1),ageOf(o.n,o.em),t)}catch(e){}};
})(N);
