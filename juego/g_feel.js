/* NEONIA · Sensación de juego (game feel) para que pegar se sienta bien, como en los mejores del género.
   · Estela de color detrás de cada proyectil (se lee la trayectoria y el movimiento se ve fluido).
   · Destello de impacto: una estrellita de píxel en el punto exacto del golpe (más grande en críticos).
   · Fogonazo en la mano del héroe al disparar.
   · Íconos pixel de verdad para imán, bomba, cofre, semáforo y café de olla (antes eran cuadritos de color).
   · Esos objetos brillan en la oscuridad para que no se pierdan. */
(function(N){"use strict";
var TAU=Math.PI*2;
var WC={estrella:"#ffd23c",sombrero:"#ffd23c",cursor:"#2cf5ff",chancla:"#ff8a1f",papas:"#ffd23c",monedas:"#ffd23c",yoyo:"#ff4fd8",aullido:"#b07aff",rayo:"#8ff0ff",bajo:"#9b5cff"};
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}

/* ---------- estelas de proyectil (capa de atrás) ---------- */
function trails(g,t){var R=N.R;if(!R||!R.B||(N.S.opts&&N.S.opts.soft))return;g.save();g.globalCompositeOperation="lighter";
 for(var i=0,n=0;i<R.B.length&&n<90;i++){var b=R.B[i];if(!b||b.vx==null)continue;var sp=Math.hypot(b.vx,b.vy);if(sp<35)continue;n++;var ux=b.vx/sp,uy=b.vy/sp,c=WC[b.wid]||b.c||"#e8e2ff",L=Math.min(5,2+Math.floor(sp/70));
  for(var k=1;k<=L;k++){g.globalAlpha=.5*(1-k/(L+1));var s=k<2?2:1;px(g,b.x-ux*k*3-s/2,b.y-uy*k*3-s/2,s,s,c)}}
 g.restore();g.globalAlpha=1}

/* ---------- destellos de impacto y fogonazos (capa de arriba) ---------- */
function sparks(g,t){var R=N.R;if(!R)return;var IM=R.IMP,MZ=R.MZ,i,soft=N.S.opts&&N.S.opts.soft;if(soft){MZ=null;IM=IM&&IM.filter(function(q){return q.cr})}
 if(IM)for(i=0;i<IM.length;i++){var p=IM[i],x=Math.round(p.x),y=Math.round(p.y),a=p.cr?3:2;px(g,x-a,y,a*2+1,1,"#ffffff");px(g,x,y-a,1,a*2+1,"#ffffff");if(p.cr){px(g,x-1,y-1,3,3,"#fff7b0");px(g,x-4,y-4,1,1,p.c);px(g,x+4,y-4,1,1,p.c);px(g,x-4,y+4,1,1,p.c);px(g,x+4,y+4,1,1,p.c)}else px(g,x,y,1,1,p.c)}
 if(MZ)for(i=0;i<MZ.length;i++){var m=MZ[i],k=m.t/.07;g.globalAlpha=k;px(g,m.x-1,m.y-1,3,3,m.c);px(g,m.x,m.y,1,1,"#ffffff");g.globalAlpha=1}}
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||R.paused||R.choosing)return;
 [R.IMP,R.MZ].forEach(function(L){if(!L)return;for(var i=L.length-1;i>=0;i--){L[i].t-=dt;if(L[i].t<=0)L.splice(i,1)}})};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)trails(g,t);if(oDA)oDA.apply(this,arguments);if(tp)sparks(g,t)};

/* ---------- íconos pixel de objetos ---------- */
var ICO={
 magnet:{p:{W:"#ffffff",R:"#ff3d4d",r:"#a01828",B:"#3a7bff",b:"#1f3f9a"},m:["WW.....WW","rR.....Bb","rR.....Bb","rR.....Bb","rRR...BBb",".rRRRBBb.","..rRRBb.."]},
 bomb:{p:{k:"#120a20",K:"#2a2240",w:"#8a80b0",o:"#ff8a1f",f:"#ffd23c",x:"#ff3d4d"},m:["......f..",".....o...","..kkko...",".kKKKKk..","kKwKKKKk.","kKKKKKKk.","kxxxxxxk.",".kKKKKk..","..kkkk..."]},
 chest:{p:{k:"#2a1408",Y:"#ffd23c",y:"#c8901c",W:"#ffffff",L:"#fff2a0"},m:[".kkkkkkkkk.","kYYYYWYYYYk","kyyyyyyyyyk","kkkkkLkkkkk","kYYYYLYYYYk","kyyyyyyyyyk","kyyyyyyyyyk",".kkkkkkkkk."]},
 semaforo:{p:{k:"#120a20",R:"#ff3d4d",d:"#5a3a10",g:"#1a4a2a",p:"#6a6a80"},m:["kkkkk","kRRRk","kRRRk","kkkkk","kdddk","kkkkk","kgggk","kkkkk","..p..","..p..",".ppp."]},
 cafe:{p:{k:"#2a1408",C:"#c8743a",c:"#8a4a20",T:"#3a1a0a",w:"#ffd9a0",s:"rgba(230,230,255,.7)"},m:["..s...s...","...s.s....","kkkkkkkk..","kTTTTTTk..","kCCCCCCkk.","kCwCCCCk.k","kCCCCCCkk.",".kcCCck...","..kkkk...."]}};
var IC={};function icon(id,blink){var D=ICO[id],key=id+(blink?1:0);if(IC[key])return IC[key];var m=D.m,w=m[0].length,h=m.length,c=document.createElement("canvas");c.width=w+2;c.height=h+2;var g=c.getContext("2d");
 for(var pass=0;pass<2;pass++)for(var y=0;y<h;y++)for(var x=0;x<w;x++){var ch=m[y][x];if(ch===".")continue;if(pass===0){g.fillStyle="#0a0614";g.fillRect(x,y+1,3,1);g.fillRect(x+1,y,1,3)}else{var col=D.p[ch];if(blink&&(ch==="R"||ch==="f"))col="#ffffff";g.fillStyle=col;g.fillRect(x+1,y+1,1,1)}}
 return IC[key]=c}
N.pickIcon=icon;
var GLOW={magnet:"#3a7bff",bomb:"#ff3d4d",chest:"#ffd23c",semaforo:"#ff3d4d",cafe:"#ff8a1f"};
var oDP=N.SEC.drawPick;N.SEC.drawPick=function(g,q,y){if(!ICO[q.k])return oDP.apply(this,arguments);var t=performance.now()/1000,bl=Math.floor(t*4)%2===0,im=icon(q.k,bl&&(q.k==="semaforo"||q.k==="bomb"));
 var x=Math.round(q.x),yy=Math.round(y);g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.22+.1*Math.sin(t*5+q.x);g.fillStyle=GLOW[q.k];g.fillRect(x-6,yy-1,13,2);g.fillRect(x-4,yy-3,9,1);g.restore();
 g.drawImage(im,x-Math.floor(im.width/2),yy-im.height-1);return true};
N.LITE=function(hole){var R=N.R;if(!R)return;if(R.G)for(var i=0,n=0;i<R.G.length&&n<12;i++){var q=R.G[i];if(GLOW[q.k]){hole(q.x,q.y-4,26,.6);n++}}if(N.CITY&&N.CITY.lights)N.CITY.lights(hole)};
})(N);
