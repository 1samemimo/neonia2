/* NEONIA · GOLPE (28 dic 2026). «No se sabe cuándo van a atacar ni siento que se sienta realmente como una pelea.»
   Todos los jefes, minijefes y élites siguen el mismo lenguaje, para que se aprenda una vez y sirva siempre:
   1. AVISO: se planta, toma vuelo hacia atrás, su contorno parpadea en rojo, un aro se cierra a sus pies y sale una señal que dice QUÉ viene.
   2. GOLPE: se suelta hacia ti con polvo, sacudida y un cuadro congelado.
   3. HUECO: después de un ataque fuerte queda abierto (eso ya existía: «AHORA»).
   4. TÚ: si le pegas duro mientras toma vuelo le cortas el ataque; si te quitas en el último momento, tu siguiente golpe pega más. */
(function(N){"use strict";
var BO=N.BOSS,G=N.G;if(!BO||!G)return;var GO=N.GOLPE={on:1,err:null,n:0,cortes:0,libres:0},TAU=Math.PI*2,mn=Math.min,mx=Math.max,rd=Math.round;
function R_(){return N.R}function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function warn(x){if(!GO.err){GO.err=String(x&&x.stack||x);console.warn("golpe",x)}}
function snd(n,o){try{SFX.play(n,o)}catch(x){}}
function nom(s){return typeof s==="string"?s:s&&(s.a||s.n)||""}
/* ---------- qué clase de ataque es: color y dibujo de la señal ---------- */
var TIPO={embestida:"carga",salto:"salto",pisoton:"area",anillos:"balas",abanico:"balas",espiral:"balas",rebote:"balas",dirigidos:"balas",lluvia:"cielo",invoca:"gente",copia:"balas",laser:"rayo",ondas:"area",zonas:"area",tiles:"area",muro:"balas",teleport:"salto",jalon:"jala",ventanas:"gente",apagon:"cielo",grietas:"area",vias:"carga",radar:"rayo",prensa:"cielo",burbujas:"balas",fuga:"area",mimir:"cielo",raid:"gente"};
var DEG={ata:"carga",atb:"area",esp:"balas",burla:"gente",hunde:"salto"};
function tipo(e,nm){if(TIPO[nm])return TIPO[nm];var Z=N.HOJAS_Z,q=Z&&Z.GESTO&&Z.GESTO[e.bid];return q&&DEG[q[nm]]||(/lluv|cae|ciel|bomb/i.test(nm)?"cielo":/laser|rayo|luz/i.test(nm)?"rayo":/salt|brinc|tele/i.test(nm)?"salto":/invoc|gente|esbir|hij|raid/i.test(nm)?"gente":/corr|carg|embi|tren|freno|dash/i.test(nm)?"carga":"area")}
var COL={carga:"#ff3d4d",salto:"#ff3d4d",area:"#ff8a1f",balas:"#ffd23c",cielo:"#b07aff",rayo:"#2cf5ff",gente:"#3dff7a",jala:"#ff4fd8"};
/* dibujos de 11x11: # tinta clara */
var DIB={carga:["...........",".....#.....",".....##....",".#######...",".########..",".#########.",".########..",".#######...",".....##....",".....#.....","..........."],
 salto:["....###....","...#####...","..#..#..#..",".....#.....",".....#.....","..#..#..#..","...#.#.#...","....###....",".....#.....",".#########.","..........."],
 area:["...........","...#####...","..#.....#..",".#..###..#.",".#.#...#.#.",".#.#.#.#.#.",".#.#...#.#.",".#..###..#.","..#.....#..","...#####...","..........."],
 balas:["....###....","....###....","....###....","...........","##.......##","###.....###","##.......##","...........","....###....","....###....","....###...."],
 cielo:[".#...#...#.",".#...#...#.","...........","...#...#...","...#...#...","...........",".#...#...#.","###.###.###",".#...#...#.","...........","###########"],
 rayo:["......##...",".....##....","....##.....","...######..","......##...",".....##....","....##.....","...##......","..##.......","..#........","..........."],
 gente:["...........","..##...##..","..##...##..",".####.####.","...........",".....#.....","....###....","..#######..","...#####...","....###....",".....#....."],
 jala:["#.........#",".#.......#.","..#.....#..","...#.#.#...","....###....","...#####...","....###....","...#.#.#...","..#.....#..",".#.......#.","#.........#"]};
var SE={};function senal(k){if(SE[k])return SE[k];var c=document.createElement("canvas");c.width=c.height=21;var g=c.getContext("2d"),i,j;for(j=0;j<21;j++){var w=10-Math.abs(j-10);g.fillStyle="#120a26";g.fillRect(10-w,j,w*2+1,1);if(w>1){g.fillStyle=COL[k];g.fillRect(10-w+1,j,w*2-1,1)}if(w>3){g.fillStyle="#1f1238";g.fillRect(10-w+3,j,w*2-5,1)}}DIB[k].forEach(function(f,j){for(i=0;i<11;i++)if(f[i]==="#"){g.fillStyle="#ffffff";g.fillRect(5+i,5+j,1,1)}});return SE[k]=c}
/* ---------- 1 · aviso ---------- */
var PROPIO={embestida:1,salto:1,pisoton:1,laser:1,jalon:1,nada:1};/* estos ya traen su zona marcada: solo un respiro antes */
GO.aviso=function(e,spec){if(!GO.on||e.stub)return 0;var R=R_(),nm=nom(spec),T=[.62,.54,.46][mn(2,(e.ph||1)-1)]*(e.mini?.92:1)*(1-.05*(R.risk||0));if(PROPIO[nm]||GO.pr&&GO.pr[nm])T=.2;if(e.combo>0)T*=.62;pon(e,nm,T);return T};
function pon(e,nm,T){var k=tipo(e,nm);e._gv={t0:R_().t,T:T,k:k,nm:nm};if(T>.3)snd("aviso",{gap:.12})}
/* ---------- 2 · golpe ---------- */
GO.suelta=function(e,spec){var R=R_(),P=R.P,z=e._gv,a=Math.atan2(P.y-e.y,P.x-e.x),k=z?z.k:"area";e._gs=R.t;if(rm())return;
 e._lun={x:Math.cos(a)*(e.mini?9:12),y:Math.sin(a)*(e.mini?5:7),t0:R.t,T:.26};GO.n++;
 var W=(e._w||e.w||60)*.34,i;for(i=0;i<(e.mini?10:16);i++){var s=i%2?1:-1;R.FX.push({x:e.x+s*W*(.6+Math.random()*.5),y:e.y+2-Math.random()*4,vx:s*(40+Math.random()*70),vy:-18-Math.random()*26,t:.42,T:.42,c:i%3?"#cbbfe6":"#8a7cb0",g:70,sz:i%4?2:3})}
 G.ring(e.x,e.y-4,W*1.9,COL[k],.28);G.shake(e.mini?1.6:2.6);R.stop=mx(R.stop||0,e.mini?1:2);snd("woosh",{gap:.1})};
GO.sale=function(e,spec,r){var R=R_(),nm=nom(spec);if(e.st==="tele")(GO.pr||(GO.pr={}))[nm]=1;
 /* encadena: en fases altas a veces suelta otro golpe enseguida, así no se queda parado */
 if(!e.mini&&e.ph>=2||e.mini&&e.ph>=2){if(!r.heavy&&!(e.combo>0)&&Math.random()<.2+.1*e.ph){e.combo=1;e.pt=mn(e.pt,.75)}else e.combo=0}else e.combo=0;e.pt*=.86};
/* ---------- 4 · tu golpe ---------- */
GO.pega=function(e,v){var R=R_();if(!GO.on||!R||R.mirror)return v;if(R.rip>0&&!e._ri){v*=1.35}
 if(!(e._acT>R.t)){e._acT=R.t+.5;e._ac=0}e._ac+=v;var q=e._ac/(e.max||1);
 if(q>(e.mini?.03:.016)&&!(e._fN>R.t)&&!rm()){e._fN=R.t+.55;var P=R.P,a=Math.atan2(e.y-P.y,e.x-P.x),h=e._sh||e.h||60,i;if(!e._lun||R.t-e._lun.t0>e._lun.T)e._lun={x:Math.cos(a)*6,y:Math.sin(a)*3,t0:R.t,T:.16};for(i=0;i<7;i++)R.FX.push({x:e.x+(Math.random()-.5)*h*.4,y:e.y-h*(.3+Math.random()*.4),vx:Math.cos(a)*60+(Math.random()-.5)*90,vy:-40-Math.random()*60,t:.5,T:.5,c:["#ffffff","#ffd23c","#ff8a1f"][i%3],g:190,sz:i%2?2:3})}
 /* cortarle el vuelo: mucho daño mientras avisa */
 if(e.av&&q>(e.mini?.075:.042)&&!(e._coN>R.t)){e._coN=R.t+11;e.av=null;e.st="";e.pt=1.5;e._gv=null;e.tired=mx(e.tired||0,.95);GO.cortes++;R.TX.push({x:e.x,y:e.y-(e._sh||e.h||60)*.7,v:"LO CORTASTE!",t:1,c:"#3dff7a"});G.ring(e.x,e.y-20,60,"#3dff7a",.35);G.shake(4);R.stop=mx(R.stop||0,3);snd("golpe",{gap:.05});if(!R._co){R._co=1;N.banner("¡Le cortaste el ataque!","Pégale fuerte mientras toma vuelo")}}
 return v};
/* quitarse en el último momento */
function dentro(z,P){var x=P.x-z.x,y=P.y-z.y;if(z.k==="circle")return x*x+y*y<Math.pow(z.r*.96,2);if(z.k==="line"){var c=Math.cos(z.a),s=Math.sin(z.a),u=x*c+y*s;return u>0&&u<z.len&&Math.abs(-x*s+y*c)<z.w*.55}if(z.k==="square")return Math.abs(x)<z.r&&Math.abs(y)<z.r;if(z.k==="band")return P.y>z.y0&&P.y<z.y1;return false}
var oU=N.update;N.update=function(dt){var R=N.R,L=null,P=R&&R.P,hp0=P?P.hp:0;if(R&&GO.on&&(R.boss||R.mini)&&R.Z&&!R.paused){for(var i=0;i<R.Z.length;i++){var z=R.Z[i];if(!z.tele)continue;if(dentro(z,P))z._en=R.t;if(z.d-z.t<.05)(L||(L=[])).push(z)}}
 var r=oU.apply(this,arguments);R=N.R;if(!R||!GO.on)return r;try{if(R.rip>0)R.rip-=dt;if(L&&P&&!P.down&&P.hp>=hp0&&!(R._liN>R.t))for(i=0;i<L.length;i++){z=L[i];if(R.Z.indexOf(z)<0&&z._en!=null&&R.t-z._en<.34&&R.t-z._en>.02&&!dentro(z,P)){libra(R,P);break}}}catch(x){warn(x)}return r};
function libra(R,P){R._liN=R.t+1.6;R.rip=2.4;GO.libres++;if(!rm())R.slow=mx(R.slow||0,.12);R.TX.push({x:P.x,y:P.y-34,v:"LIBRASTE!",t:.9,c:"#2cf5ff"});G.ring(P.x,P.y-8,30,"#2cf5ff",.3);snd("sube",{gap:.1});if(!R._li){R._li=1;N.banner("¡Libraste por nada!","Tus golpes pegan 35 % más por un momento")}}
/* ---------- dibujo ---------- */
/* si un ataque trae su propio aviso (sin pasar por aquí), se detecta por el estado y se le pone la misma señal */
function vigila(e){var R=R_(),tl=e.st==="tele"&&!(e.trans>0);if(tl&&!e._tl){e._tl=1;if(!e.av&&!(e._gv&&R.t-e._gv.t0<.05)){var d=0;(R.Z||[]).forEach(function(z){if(z.tele&&z.t<.12&&z.d>d)d=z.d});(R.HZ||[]).forEach(function(h){if(h.src===e&&h.warm>d)d=h.warm});var nm=e._za&&performance.now()/1000-e._za.t<.3?e._za.nm:e._gv&&R.t-e._gv.t0<1.2?e._gv.nm:"";e._gv={t0:R.t,T:d||.7,k:nm?tipo(e,nm):"carga",nm:nm,p:1}}}
 else if(!tl&&e._tl){e._tl=0;if(e._gv&&e._gv.p&&!e.dead&&!(e.tired>0)&&R.t-(e._gs||-9)>.4)GO.suelta(e,e._gv.nm);e._gv=null}}
function viva(e){var z=e._gv;return z&&e.st==="tele"&&!(e.trans>0)?mn(1,(R_().t-z.t0)/z.T):-1}
var F=N.FX2;
if(F&&F.pre){var oP=F.pre;F.pre=function(g,e,src,x,y,w,h,flip,t){var r=oP.apply(this,arguments);if(GO.on&&!e.dead)try{vigila(e);var q=viva(e);if(q>=0){var z=e._gv,c=COL[z.k],a=g.globalAlpha,k=1-q;
  /* aro que se cierra a los pies */var rx=w*(.34+.5*k),ry=rx*.42,n=44,i;g.fillStyle=c;for(i=0;i<n;i++){if((i+Math.floor(t*10))%4===3)continue;var an=i/n*TAU;g.fillRect(rd(x+Math.cos(an)*rx)-1,rd(y+Math.sin(an)*ry),3,2)}
  /* contorno que parpadea cada vez más rápido */var v=5+q*q*22,on=Math.sin(t*v)>-.1||q>.86;if(on&&!rm()){var f=N.flashF(src,src._es?src._ak:e._k||e.bid+(e.st||"")+(e.ph||1),q>.86?"#ffffff":c),X=x+(N.ANIM&&e._gdx||0),Y=y+3-h+(src._dy||0);g.globalAlpha=.9;[[2,0],[-2,0],[0,2],[0,-2]].forEach(function(d){if(flip){g.save();g.translate(X+d[0],Y+d[1]);g.scale(-1,1);g.drawImage(f,-rd(w/2),0,w,h);g.restore()}else g.drawImage(f,X-rd(w/2)+d[0],Y+d[1],w,h)});g.globalAlpha=a}}}catch(x2){warn(x2)}return r};
 var oQ=F.post;F.post=function(g,e,src,x,y,w,h,flip,t){var r=oQ.apply(this,arguments);if(GO.on&&!e.dead)try{var q=viva(e);if(q>=0){var z=e._gv,im=senal(z.k),K2=N.TXK&&N.TXK()>1?2:1,P=N.R.P,s=P.x<x?-1:1,W=21*K2,X=rd(x+s*(w*.36+W*.4)-W/2),Y=rd(y-h*.72-W/2),c=N.R.cam,pop=mn(1,q*7);if(pop<1)Y+=rd((1-pop)*10);X=mx(rd(c.x)+4,mn(rd(c.x)+N.LW-W-4,X));Y=mx(rd(c.y)+rd(96*N.LH/innerHeight),Y);if(q>.84&&Math.floor(t*22)%2)X+=K2;g.drawImage(im,X,Y,W,W);
  /* tiempo que falta: barra bajo la señal */var bw=W-4*K2;g.fillStyle="#120a26";g.fillRect(X+2*K2,Y+W+K2,bw,3*K2);g.fillStyle=q>.84?"#ffffff":COL[z.k];g.fillRect(X+2*K2+1,Y+W+K2+1,rd((bw-2)*(1-q)),3*K2-2)}}catch(x3){warn(x3)}return r}}
/* cuerpo: toma vuelo hacia atrás, tiembla y se suelta */
var AN=N.ANIM;if(AN&&AN.e){var oE=AN.e;AN.e=function(e,t){var o=oE.apply(this,arguments);if(!GO.on||!o||!e||e.dead||rm()||!(e.boss||e.mini||e.elite))return o;var R=N.R,q=viva(e),dx=0,dy=0;if(q>=0){var P=R.P,s=P.x<e.x?1:-1,am=e.boss?9:7;dx=s*am*(1-Math.pow(1-q,2));if(q>.7)dx+=Math.floor(t*30)%2?1:-1}var l=e._lun;if(l){var k=(R.t-l.t0)/l.T;if(k<1&&k>=0){var w=Math.sin(mn(1,k*1.6)*Math.PI*.5)*(k<.6?1:1-(k-.6)/.4);dx+=l.x*w;dy+=l.y*w}else e._lun=null}if(dx||dy){o.dx=(o.dx||0)+dx;o.dy=(o.dy||0)+dy}e._gdx=rd(dx);return o}}
/* aro dorado del héroe mientras pega más */
var oD=AN&&AN.draw;if(oD)AN.draw=function(g,t){var r=oD.apply(this,arguments),R=N.R;if(R&&R.rip>0&&!R.P.down){var P=R.P,n=20,i;g.fillStyle="#2cf5ff";for(i=0;i<n*mn(1,R.rip/2.4);i++){var a=i/n*TAU-TAU/4;g.fillRect(rd(P.x+Math.cos(a)*15)-1,rd(P.y+Math.sin(a)*7),2,2)}}return r};
})(N);
