/* NEONIA · VIVO: todo respira. Animación secundaria para el mundo, los jefes y los héroes, dibujada pixel por pixel.
   · Partículas con forma y cuadros propios: pétalos que giran, luciérnagas, hojas, chispas, notas, corazones, burbujas, vapor, papelitos…
     Cada mundo y cada jefe suelta las suyas.
   · Barrido: el golpe de un jefe pasa de una pose a otra con una media luna enorme (así pegan los de Crawl).
   · Brillo que recorre el metal y el oro de los jefes cada tantos segundos.
   · Inercia de los héroes: se inclinan al correr y se pasan tantito al frenar.
   · La luz también vive: velas y faroles titilan, pasan sombras de nubes y a ratos un taxi volador barre la calle con sus faros. */
(function(N){"use strict";
var V=N.VIVO={on:1,P:[],n:0,err:null},TAU=Math.PI*2,rd=Math.round,sn=Math.sin,cs=Math.cos,ab=Math.abs,R0=null,cd=0,cb=0,tl=0;
function rnd(a,b){return a+Math.random()*(b-a)}function pick(a){return a[Math.random()*a.length|0]}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
/* ---------- dibujos: letras → color ---------- */
var K="#07050e",D={
 petalo:{c:{a:"#ffb02e",b:"#ff7a1f",c:"#ffe08a"},f:[["cca.","aabb",".bb."],[".ca",".ab","ab."],["ca","ab"],["a..","cab",".bb"]]},
 petaloR:{c:{a:"#ff6fa8",b:"#c83a78",c:"#ffd0e4"},f:[["cca.","aabb",".bb."],[".ca",".ab","ab."],["ca","ab"],["a..","cab",".bb"]]},
 hoja:{c:{a:"#4fb85a",b:"#246b48",c:"#b8f09a"},f:[["cca..","aaabb","..bb."],[".ca",".ab","ab.","b.."],["ca","ab","b."],["b....","aac..",".abbb"]]},
 papel:{c:{a:"#ff4fd8",b:"#a82a90"},f:[["aaa","aaa"],["aa","bb"],["b","b","b"],["bb","aa"]]},
 papelC:{c:{a:"#2cf5ff",b:"#1a86b0"},f:[["aaa","aaa"],["aa","bb"],["b","b","b"],["bb","aa"]]},
 papelA:{c:{a:"#ffd23c",b:"#c87a1a"},f:[["aaa","aaa"],["aa","bb"],["b","b","b"],["bb","aa"]]},
 lucier:{c:{a:"#eaff7a",b:"#7ad03a",w:"#ffffff"},f:[["w"],[".b.","bwb",".b."],[".a.","awa",".a."],[".b.","bwb",".b."]]},
 chispa:{c:{a:"#ffd23c",w:"#ffffff"},f:[["w"],[".a.","awa",".a."],["a.a",".w.","a.a"],["a"]]},
 chispaC:{c:{a:"#2cf5ff",w:"#ffffff"},f:[["w"],[".a.","awa",".a."],["a.a",".w.","a.a"],["a"]]},
 brasa:{c:{a:"#ff8a1f",b:"#c83a1a",w:"#ffe9a8"},f:[["wa","ab"],["aw","ba"],["ab"],["b"]]},
 nota:{c:{a:"#ffd23c",b:"#b8701a",k:K},f:[["kkkkk.","kaakak","ka.ka.","ka.ka.","aa.aa.","ab.ab."],["kkkkk","ka.ka","ka.ka","aa.aa","ab.ab"]]},
 corazon:{c:{a:"#ff5ea8",b:"#b82a78",w:"#ffe0f0"},f:[[".a.a.","awaab","aaaab",".aab.","..b.."],["a.a","waa",".a."]]},
 burbuja:{c:{a:"#8ff0ff",b:"#2a86b8",w:"#ffffff"},f:[[".aa.","aw.b","a..b",".bb."],[".aaa.","aw..b","a...b","a...b",".bbb."]]},
 vapor:{c:{a:"#e8e2ff",b:"#a49ac8",c:"#6e6698"},f:[["aa","ab"],[".aa.","aaab","abbb",".bb."],[".aab.","aaabb","abbbc",".bcc."],["b..c.",".c..b","..b.."]]},
 bit:{c:{a:"#ff4fd8",b:"#2cf5ff"},f:[["ab","ba"],["a"],["ba","ab"],["b"]]},
 bitV:{c:{a:"#3dff7a",b:"#1a8a4a"},f:[["aba","a.a","aba"],[".a.","ab.",".ba"],["ab","ba"]]},
 polvo:{c:{a:"#b8a89a",b:"#7a6a70"},f:[["ab"],["aa","bb"],[".ab.","abb."],["b..b"]]},
 gota:{c:{a:"#8fe0ff",b:"#2a78c8"},f:[["a","a","b"],["a","b"],["bab"]]},
 abeja:{c:{a:"#ffd23c",k:K,w:"#dff6ff"},f:[["ww..",".aka"],["....",".aka","ww.."]]},
 pluma:{c:{a:"#2cd8f0",b:"#1a6a9a",c:"#ffd23c"},f:[["a..",".ab","..c"],[".a",".b","c."],["..a","ba.","c.."]]}},C={};
function cua(k,f){var q=k+f,c=C[q];if(c)return c;var d=D[k],r=d.f[f],w=0,i,j;for(i=0;i<r.length;i++)w=Math.max(w,r[i].length);c=document.createElement("canvas");c.width=w;c.height=r.length;var g=c.getContext("2d");for(j=0;j<r.length;j++)for(i=0;i<r[j].length;i++){var z=d.c[r[j][i]];if(z){g.fillStyle=z;g.fillRect(i,j,1,1)}}return C[q]=c}
/* ---------- qué suelta cada mundo: [forma, cada cuántos s, vx, vy, vida, vaivén, cuadros/s, luz] ---------- */
var MU={barrio:[["papel",1.3,16,9,7,10,5],["papelC",1.7,18,8,7,10,5],["lucier",2.2,3,-3,5,9,4,"#eaff7a"]],tianguis:[["papelA",1,14,10,7,10,5],["papel",1.4,15,9,7,10,5],["vapor",1.5,3,-11,2.4,4,3]],
 azoteas:[["hoja",1.2,30,9,6,12,6],["chispaC",2.6,0,16,1,2,9,"#2cf5ff"],["polvo",1.6,26,2,3,3,4]],metro:[["vapor",1.1,5,-10,2.6,5,3],["chispa",2.2,0,22,.9,2,10,"#ffd23c"],["polvo",1.4,18,1,3,3,4]],
 nube:[["bit",.5,0,-16,4,3,4,"#b07aff"],["bitV",1.2,0,-12,4,3,3]],feria:[["papel",.7,8,14,6,12,6],["papelA",.7,6,13,6,12,6],["papelC",.9,9,12,6,12,6]],
 panteon:[["petalo",.42,12,11,8,14,5],["lucier",1.3,2,-3,6,12,4,"#ffd27a"],["vapor",2.4,3,-8,3,6,3]],arena:[["polvo",1,3,-5,4,5,2],["chispa",2.4,0,14,.9,3,9,"#ffd23c"]],
 tortilleria:[["vapor",.6,3,-14,2.6,6,3],["brasa",1.2,4,-14,2.4,5,6,"#ff8a1f"],["polvo",1.3,6,4,4,4,3]],xochimilco:[["lucier",.45,3,-3,7,14,4,"#eaff7a"],["petaloR",1.3,8,9,8,12,5],["hoja",1.6,10,9,7,12,5]],
 estadio:[["papelA",.9,10,13,6,12,6],["papelC",.9,9,13,6,12,6]],piramide:[["brasa",.5,5,-15,3,8,6,"#ff8a1f"],["pluma",2.4,10,10,8,16,4],["polvo",1,20,2,3,3,3]],
 laboratorio:[["burbuja",1,2,-11,3.4,6,3],["bitV",1.2,0,-13,3.6,3,3,"#3dff7a"]],planta:[["chispa",.7,0,26,.8,3,11,"#ffd23c"],["chispaC",1.1,0,22,.8,3,11,"#2cf5ff"],["vapor",1.6,3,-10,2.6,5,3]],nucleo:[["bit",.32,0,-18,4,3,5,"#ff4fd8"],["chispaC",1.2,0,-20,1.4,4,9]]};
/* ---------- qué suelta cada jefe ---------- */
var JE={bache:["polvo","polvo"],pinatota:["papel","papelC","papelA"],antenon:["chispaC"],tren:["chispa","vapor"],virus:["bitV","bit"],rueda:["papelA","chispa"],catrina:["petalo","petaloR"],enmascarado:["polvo","chispa"],tortilladora:["vapor","brasa"],ajolote:["burbuja","gota"],arbitro:["papelC"],serpiente:["pluma","chispaC"],antivirus:["bitV","burbuja"],apagon:["chispa","chispaC"],neoniaexe:["bit","chispaC"],apagador:["bit","vapor"],badbuncio:["burbuja","chispaC"],mia:["corazon","petaloR"],saul:["brasa","lucier"],
 toro:["vapor","papelA"],megaEmb:["vapor","chispa"],gelaton:["gota","burbuja"],reina:["abeja","abeja"],fortaleza:["chispa","vapor"],ventanota:["bit"],alebrije:["petaloR","chispaC"],rudo:["chispa","polvo"],montacargas:["vapor","polvo"],trajinera:["petaloR","gota"],mascota:["papelA","papelC"],jaguar:["pluma","hoja"],dron:["chispaC"],torre:["chispa","chispaC"],eco:["bit"],mariachi:["nota","petalo"],pinatero:["papel","papelA"],rataMetro:["polvo"]};
V.D=D;V.MU=MU;V.JE=JE;
function tope(){var q=N.GFX?N.GFX.ef:2;return q>1?64:q?28:0}
function pon(k,x,y,vx,vy,T,va,fps,luz){if(V.P.length>=tope())return;V.P.push({k:k,x:x,y:y,vx:vx,vy:vy,t:0,T:T,va:va||0,f:fps||5,o:Math.random()*9,luz:luz})}V.pon=pon;
function jefeSuelta(e,n){var L=JE[e.bid];if(!L)return;var w=(e._w||60)*.42,h=e._sh||80;for(var i=0;i<n;i++){var k=pick(L),up=/vapor|burbuja|brasa|corazon|nota|bit|lucier/.test(k);pon(k,e.x+rnd(-w,w),e.y-rnd(up?h*.35:h*.2,h*.95),rnd(-12,12),up?rnd(-20,-9):rnd(5,18),rnd(.9,1.9),6,7)}}
function tick(dt){var R=N.R,P=R.P,c=R.cam,i,p;if(R0!==R){R0=R;V.P.length=0;V.RE={};cd=0;cb=.6;tl=rnd(6,12);V.taxi=null}if(!V.on||rm()||!tope()){V.P.length=0;return}
 var id=R.S&&(R.S.map||R.S.id),L=MU[id];if(L&&!(R.arena&&R.arena.esc))for(i=0;i<L.length;i++){var m=L[i];V.RE[i]=(V.RE[i]==null?rnd(0,m[1]):V.RE[i])-dt;if(V.RE[i]<=0){V.RE[i]=m[1]*rnd(.7,1.3);pon(m[0],c.x+rnd(-20,N.LW),c.y+(m[3]>4?rnd(-10,N.LH*.7):rnd(N.LH*.2,N.LH)),m[2]*rnd(.6,1.3),m[3]*rnd(.7,1.3),m[4]*rnd(.8,1.1),m[5],m[6],m[7])}}
 var b=R.boss&&!R.boss.dead?R.boss:R.mini&&!R.mini.dead?R.mini:null;if(b&&!(b.hide>0)){cb-=dt;if(cb<=0){cb=b.st==="tele"?.09:b.dash>0?.05:rnd(.28,.5);jefeSuelta(b,b.dash>0?2:1)}}
 for(i=V.P.length-1;i>=0;i--){p=V.P[i];p.t+=dt;if(p.t>=p.T){V.P.splice(i,1);continue}p.x+=(p.vx+sn(p.t*2.3+p.o)*p.va)*dt;p.y+=(p.vy+cs(p.t*1.7+p.o)*p.va*.3)*dt}
 /* taxi volador que pasa con los faros prendidos (solo en la calle) */
 if(/barrio|tianguis|azoteas|feria|estadio|badbuncio/.test(id||"")){if(V.taxi){V.taxi.x+=V.taxi.v*dt;if(V.taxi.x>c.x+N.LW+160||V.taxi.x<c.x-160){V.taxi=null;tl=rnd(9,18)}}else if((tl-=dt)<=0&&!R.boss){var d=Math.random()<.5?1:-1;V.taxi={x:d>0?c.x-120:c.x+N.LW+120,y:c.y+rnd(N.LH*.2,N.LH*.8),v:d*rnd(130,190)}}}else V.taxi=null}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments);try{var R=N.R;if(R&&R.P&&!R.paused&&!R.choosing&&R.cam)tick(dt)}catch(x){if(!V.err){V.err=String(x&&x.stack||x);console.warn("vivo",x)}}return r};
/* luces que aporta: partículas encendidas y los faros del taxi */
V.luces=function(L){var i,p,n=0;for(i=0;i<V.P.length&&n<14;i++){p=V.P[i];if(p.luz){L.push([p.x,p.y,16,p.luz,.16*(p.t<.4?p.t/.4:Math.min(1,(p.T-p.t)*2))]);n++}}if(V.taxi){L.push([V.taxi.x,V.taxi.y,74,"#dff2ff",.24]);L.push([V.taxi.x+(V.taxi.v>0?64:-64),V.taxi.y+8,60,"#fff0c0",.2])}};
function pinta(g){for(var i=0;i<V.P.length;i++){var p=V.P[i],d=D[p.k],n=d.f.length,f=/vapor|polvo|gota/.test(p.k)?Math.min(n-1,p.t/p.T*n|0):((p.t*p.f+p.o)|0)%n,c=cua(p.k,f),k=p.T-p.t;if(k<.3&&((p.t*24)|0)%2)continue;g.drawImage(c,rd(p.x-c.width/2),rd(p.y-c.height/2))}}
/* sobre el mundo, antes de la luz */
if(N.MAP&&N.MAP.drawAnims){var oD=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oD.apply(this,arguments);if(top)try{pinta(g)}catch(x){if(!V.err)V.err=String(x&&x.stack||x)}return r}}
/* ---------- barrido del golpe ---------- */
V.golpe=function(g,e,t,w,h,flip){var z=e._vv||(e._vv={tl:0,t0:-9,d:1,n:0}),q=e.st==="tele"?1:0;if(z.tl&&!q&&!(e.trans>0)&&t-z.ta>.12){z.t0=t;z.d=flip?-1:1;z.n++;jefeSuelta(e,5)}if(q&&!z.tl)z.ta=t;z.tl=q;var k=(t-z.t0)/.05|0;if(k<0||k>5||!N.VFX||!N.VFX.tajo||rm())return;var R=Math.max(22,Math.min(58,rd(h*.42/4)*4)),c=N.LUZ_J&&N.LUZ_J[e.bid]||"#ffd0e8",im=N.VFX.tajo(z.d>0?0:8,R,c,k,0,z.n%2);g.drawImage(im,rd(e.x+z.d*w*.24-im.width/2),rd(e.y-h*.44-im.height/2))};
/* ---------- brillo que recorre el cuerpo ---------- */
var bc=null,bg=null;
V.brillo=function(g,s,e,t,w,h){var P0=e._vb==null?(e._vb=rnd(0,4)):e._vb,u=(t+P0)%5.2;if(u>.62||s.width!==w||s.height!==h||rm()||N.GFX&&N.GFX.q<2)return;if(!bc){bc=document.createElement("canvas");bg=bc.getContext("2d")}if(bc.width<w||bc.height<h){bc.width=Math.max(bc.width,w);bc.height=Math.max(bc.height,h)}bg.globalCompositeOperation="source-over";bg.clearRect(0,0,bc.width,bc.height);bg.fillStyle="#ffffff";var x0=rd(-h*.5+(w+h*.6)*(u/.62));for(var y=0;y<h;y+=2){var x=x0+rd((h-y)*.5);bg.fillRect(x,y,5,2);bg.fillRect(x+8,y,2,2)}bg.globalCompositeOperation="destination-in";bg.drawImage(s,0,0);g.globalAlpha=.34;g.drawImage(bc,0,0,w,h,-rd(w/2),-h,w,h);g.globalAlpha=1};
/* ---------- inercia del héroe ---------- */
V.inclina=function(P,t){var z=P._vi||(P._vi={i:0,v:0,t:t});var dt=Math.min(.05,Math.max(0,t-z.t));z.t=t;if(rm()||P.down){z.i=z.v=0;return 0}var me=P.moving?(P.mx||0)*2.1:0;if(P.hT>0)me-=P.face*2;z.v+=((me-z.i)*230-z.v*13)*dt;z.i+=z.v*dt;if(z.i>3)z.i=3;else if(z.i<-3)z.i=-3;return rd(z.i)};
/* color del golpe de cada jefe */
N.LUZ_J={bache:"#ff9a3a",pinatota:"#ff5ab8",antenon:"#2cf5ff",tren:"#2cf5c8",virus:"#ff5ae0",rueda:"#ffb02e",catrina:"#ff8a3c",enmascarado:"#5aff8a",tortilladora:"#ffb02e",ajolote:"#ff6fb8",arbitro:"#ffd23c",serpiente:"#2cf5ff",antivirus:"#3dff7a",apagon:"#fff36b",neoniaexe:"#ff4fd8",apagador:"#ff2d4a",badbuncio:"#2cf5ff",mia:"#ff6fd0",saul:"#ffb04f",megaEmb:"#ffb02e",gelaton:"#4affb0",reina:"#ffd23c",fortaleza:"#2cf5ff",ventanota:"#5a8aff",toro:"#ff5a4a",alebrije:"#ff4fd8",rudo:"#ff5a4a",montacargas:"#ffd23c",trajinera:"#ff6fb8",mascota:"#b07aff",jaguar:"#ffc83c",dron:"#2cf5ff",torre:"#fff36b",eco:"#2cf5ff",mariachi:"#ffd23c",pinatero:"#ff5ab8",rataMetro:"#ff8a3c"};
})(N);
