/* NEONIA · Talentos de héroe: en nivel 6 y 12 eliges 1 de 2 que SOLO tiene ese héroe.
   Cambian cómo pelea (su arma y su especial), no solo números. 14 héroes × 4 talentos. */
(function(N){"use strict";
var TAU=Math.PI*2,TL={},busy=false,LV=[6,12];N.TAL=TL;
function R_(){return N.R}function P_(){return N.R.P}
function near(x,y,r,fn){var R=R_();for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.under||e.ally>0)continue;var dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d<r+(e.r||6))fn(e,d||1,dx,dy)}}
function hit(e,v,kx,ky,col){var R=R_(),cw=R.cw,b=busy;busy=true;R.cw="talento";try{N.G.hitE(e,v*(1+.05*(R.P.lv||1)),kx||0,ky||0,col)}finally{R.cw=cw;busy=b}}
function big(e){return e.boss||e.mini}
function stun(e,s){e.stun=Math.max(e.stun||0,big(e)?s*.25:s)}
function wave(x,y,r,v,col,kb){N.G.ring(x,y-6,r,col,.35);N.G.burst(x,y-8,col,16);SFX.play("golpe",{gap:.08});near(x,y,r,function(e,d,dx,dy){hit(e,v,dx/d*(kb||140),dy/d*(kb||140),col)})}
function fire(x,y,r,d,v,col,star){var Z=R_().Z;if(Z.length>140)return;Z.push({k:"fire",x:x,y:y,r:r,t:0,d:d,dmg:v,tick:0,c:col,star:star?1:0})}
function bolt(x1,y1,x2,y2,col){R_().FX.push({bolt:1,x1:x1,y1:y1,x2:x2,y2:y2,t:.15,T:.15,c:col})}
function chain(e,n,v,col,rad){var seen=[e],c=e;for(var i=0;i<n;i++){var b=null,bd=(rad||80);near(c.x,c.y,rad||80,function(q,d){if(seen.indexOf(q)<0&&d<bd){bd=d;b=q}});if(!b)break;bolt(c.x,c.y-8,b.x,b.y-8,col);hit(b,v,0,0,col);seen.push(b);c=b}}
function heal(v){var R=R_(),P=R.P;if(P.hp<=0||R.pk&&R.pk.sed)return;P.hp=Math.min(P.max,P.hp+v);N.G.burst(P.x,P.y-16,"#3dff7a",5)}
function gems(){R_().G.forEach(function(q){if(q.k==="gem")q.fly=1})}
function later(s,fn){var R=R_();R.tlQ=R.tlQ||[];R.tlQ.push([R.t+s,fn])}
function every(S,k,s,dt,fn){S[k]=(S[k]==null?s:S[k])-dt;if(S[k]<=0){S[k]=s;fn()}}
function cnt(S,k,n){S[k]=(S[k]||0)+1;if(S[k]>=n){S[k]=0;return true}return false}
function cd(f){return function(){P_().spcCD*=f}}
var ch=Math.random;
/* w: solo cuenta cuando pega el arma insignia */
var T=TL.T={
nova:[[{n:"Constelación",d:"Cada 6 golpes de tu estrella, los bugs cercanos se conectan con una línea que los quema.",hit:function(e,S){if(cnt(S,"a",6))chain(e,4,11,"#ffe066",95)}},
 {n:"Cola de cometa",d:"Donde pega tu estrella queda polvo encendido por 1.5 s.",hit:function(e){if(ch()<.3)fire(e.x,e.y,9,1.5,5,"#ffd23c",1)}}],
 [{n:"Doble estela",d:"Estela estelar se recarga 30 % más rápido y te cura 4.",on:cd(.7),sp:function(){heal(4)}},
 {n:"Choque estelar",d:"Al terminar tu estela, estalla una onda que avienta todo.",sp:function(){later(.28,function(){var P=P_();wave(P.x,P.y,64,30,"#ffd23c",220)})}}]],
volt:[[{n:"Cortocircuito",d:"1 de cada 5 golpes de tu llave deja al bug paralizado 1 s.",hit:function(e){if(ch()<.2)stun(e,1)}},
 {n:"Cable pelón",d:"Los bugs que truena tu llave sueltan un rayo que salta a 3 más.",kill:function(e){chain(e,3,12,"#fff36b",85)}}],
 [{n:"Torreta con ruedas",d:"Tu Torreta Tesla te sigue a todos lados.",tick:function(dt){var P=P_(),q=P.turret;if(q&&q.t>0){var k=Math.min(1,dt*3.2);q.x+=(P.x-P.face*18-q.x)*k;q.y+=(P.y+2-q.y)*k}}},
 {n:"Doble voltaje",d:"La torreta dura 4 s más y al ponerla electrocuta todo alrededor.",sp:function(){var P=P_();if(P.turret)P.turret.t+=4;wave(P.x,P.y,62,26,"#fff36b",60);near(P.x,P.y,62,function(e){stun(e,.8)})}}]],
kumo:[[{n:"Rocío helado",d:"Tu niebla congela a algunos bugs por 1.2 s.",hit:function(e){if(ch()<.06){stun(e,1.2);e.frz=1.2}}},
 {n:"Niebla ácida",d:"Mientras más tiempo pasa un bug en tu niebla, más le duele (hasta +50 %).",hit:function(e,S,d){e.tac=Math.min(6,(e.tac||0)+1);if(e.tac>1)hit(e,d*.085*(e.tac-1),0,0,"#c8ffb0")}}],
 [{n:"Nube de tormenta",d:"En forma de niebla te caen rayos alrededor.",tick:function(dt,S){if(P_().mist>0)every(S,"b",.28,dt,function(){var P=P_(),L=[];near(P.x,P.y,120,function(e){L.push(e)});if(L.length){var e=L[Math.floor(ch()*L.length)];bolt(e.x,e.y-110,e.x,e.y-4,"#cfe6ff");hit(e,22,0,0,"#cfe6ff");SFX.play("chip",{gap:.08})}})}},
 {n:"Nube acolchada",d:"Si te pegan, una ráfaga helada empuja y frena a todos (cada 8 s).",hurt:function(S){if(R_().t<(S.c||0))return;S.c=R_().t+8;var P=P_();wave(P.x,P.y,60,10,"#dff6ff",240);near(P.x,P.y,60,function(e){stun(e,1.2)})}}]],
pixa:[[{n:"Copiar y pegar",d:"1 de cada 4 golpes de tu cursor se copia y le pega a otro bug.",hit:function(e,S,d){if(ch()<.25)chain(e,1,Math.max(6,d*.6),"#3dff7a",110)}},
 {n:"Papelera de reciclaje",d:"Tu cursor borra de un clic a los bugs con menos de 18 % de vida.",hit:function(e){if(!big(e)&&!e.elite&&e.hp>0&&e.hp<e.max*.18){N.G.burst(e.x,e.y-8,"#2cf5ff",8);hit(e,e.max,0,0,"#2cf5ff")}}}],
 [{n:"Puerta trasera",d:"Los bugs que hackeas explotan cuando se acaba el hackeo.",sp:function(){var L=R_().E.filter(function(e){return e.ally>0&&!e.dead});later(6.7,function(){L.forEach(function(e){if(!e.dead){e.ally=0;wave(e.x,e.y,38,24,"#3dff7a",120);hit(e,e.max*2,0,0,"#3dff7a")}})})}},
 {n:"Botnet",d:"Hackeo convierte a 5 bugs más.",sp:function(){var P=P_(),n=0;near(P.x,P.y,190,function(e){if(n<5&&!big(e)&&!e.elite){e.ally=7;n++;bolt(P.x,P.y-14,e.x,e.y-8,"#3dff7a")}})}}]],
brinco:[[{n:"El perrito",d:"Cada 5 golpes, tu yo-yo se queda girando y aturde a los de alrededor.",hit:function(e,S){if(cnt(S,"a",5)){N.G.ring(e.x,e.y-6,26,"#ff6b3d",.3);near(e.x,e.y,26,function(q){stun(q,.7);hit(q,6,0,0,"#ff6b3d")})}}},
 {n:"Vuelta al mundo",d:"Cada 7 s tu yo-yo da una vuelta enorme alrededor de ti.",tick:function(dt,S){every(S,"b",7,dt,function(){var P=P_();wave(P.x,P.y,84,24,"#ff6b3d",190)})}}],
 [{n:"Triple salto",d:"Mortal se recarga 35 % más rápido.",on:cd(.65)},
 {n:"Aterrizaje en llamas",d:"Donde caes con el Mortal queda un anillo de fuego.",sp:function(){later(.72,function(){var P=P_();for(var i=0;i<10;i++){var a=i/10*TAU;fire(P.x+Math.cos(a)*40,P.y+Math.sin(a)*27,9,2.4,8,"#ff7a1f")}})}}]],
zafira:[[{n:"Cambio exacto",d:"Tus monedas a veces sueltan un chip al pegar.",hit:function(e,S){if(ch()<.07&&R_().t>(S.c||0)){S.c=R_().t+.5;N.G.drop("chip",e.x,e.y,1)}}},
 {n:"Moneda de canto",d:"Tus monedas rebotan a un bug más.",hit:function(e,S,d){if(ch()<.45)chain(e,1,Math.max(5,d*.55),"#ffd23c",90)}}],
 [{n:"Aguinaldo",d:"Lluvia de monedas también te da 8 chips y jala todas las gemas.",sp:function(){R_().chips+=8;gems()}},
 {n:"Inversión",d:"+1 % de daño por cada 20 chips que lleves en la partida (hasta +30 %).",mul:function(o){o.dmg*=1+Math.min(.3,(R_().chips||0)/2000)}}]],
turbo:[[{n:"Llantas calientes",d:"Los bugs que quemas prenden fuego a los que tienen cerca.",hit:function(e){if(ch()<.14)fire(e.x+ch()*16-8,e.y+ch()*10-5,9,1.6,6,"#ff7a1f")}},
 {n:"Escape abierto",d:"Si corres 1.5 s sin parar, tu escape avienta llamas hacia atrás.",tick:function(dt,S){var P=P_();S.r=P.moving?(S.r||0)+dt:0;if(S.r>1.5)every(S,"b",.35,dt,function(){fire(P.x-P.mx*20,P.y-P.my*14,11,1.3,8,"#ffb02e")})}}],
 [{n:"Nitro sin fin",d:"Tu Nitro deja una estela de fuego y cada bug que cae lo alarga (hasta 3 s más).",sp:function(S){S.x=0},tick:function(dt,S){if(P_().nitro>0)every(S,"b",.1,dt,function(){var P=P_();fire(P.x,P.y,12,1.4,10,"#2cf5ff")})},kill:function(e,S){var P=P_();if(P.nitro>0&&(S.x||0)<3){P.nitro+=.1;P.inv=Math.max(P.inv,.3);S.x+=.1}},any:1},
 {n:"Frenón",d:"Cuando se acaba el Nitro, frenas con una explosión enorme.",tick:function(dt,S){var P=P_(),on=P.nitro>0;if(S.o&&!on)wave(P.x,P.y,92,38,"#ff7a1f",260);S.o=on}}]],
glitchy:[[{n:"Fuga de memoria",d:"Tu error se contagia: le pega también a otros bugs de la misma especie.",hit:function(e,S,d){if(ch()<.2){var n=0,R=R_();for(var i=0;i<R.E.length&&n<4;i++){var q=R.E[i];if(q!==e&&!q.dead&&!(q.ally>0)&&q.t===e.t&&Math.abs(q.x-e.x)<200&&Math.abs(q.y-e.y)<200){hit(q,Math.max(5,d*.5),0,0,"#ff4fd8");n++}}}}},
 {n:"Error 404",d:"A veces el bug simplemente deja de existir.",hit:function(e){if(ch()<.04&&!big(e)&&!e.elite){R_().TX.push({x:e.x,y:e.y-20,v:"404",t:.7,c:"#2cf5ff"});hit(e,e.max*3,0,0,"#2cf5ff")}}}],
 [{n:"Señuelo explosivo",d:"Tu señuelo truena cuando desaparece.",sp:function(){var P=P_(),q=P.decoy;if(q){var x=q.x,y=q.y;later(3.3,function(){wave(x,y,70,40,"#3dff7a",200)})}}},
 {n:"Doble clic",d:"Teletransporte se recarga 40 % más rápido.",on:cd(.6)}]],
bombo:[[{n:"Cuatro por cuatro",d:"Cada 45 golpes de tu bajo sueltas un compás que pega a todos los cercanos.",hit:function(e,S){if(cnt(S,"a",45)){var P=P_();wave(P.x,P.y,76,14,"#2cf5ff",120)}}},
 {n:"Subwoofer",d:"Tu bajo hace temblar: aturde a 1 de cada 6 bugs.",hit:function(e){if(ch()<.16)stun(e,.6)}}],
 [{n:"Pista llena",d:"Drop te cura 1 por cada bug alrededor (hasta 20).",sp:function(){var P=P_(),n=0;near(P.x,P.y,130,function(){n++});heal(Math.min(20,n))}},
 {n:"Remix",d:"Drop se recarga 35 % más rápido.",on:cd(.65)}]],
grafi:[[{n:"Arcoíris",d:"Los bugs que mueren pintados salpican pintura de colores.",kill:function(e){var c=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"][Math.floor(ch()*4)];fire(e.x,e.y,13,2.2,6,c)}},
 {n:"Pintura fresca",d:"Se resbalan: 1 de cada 7 bugs que pintas se queda patinando.",hit:function(e){if(ch()<.14)stun(e,.7)}}],
 [{n:"Mural vivo",d:"Tu Muro de pintura dispara rayos de color a quien se acerque.",tick:function(dt,S){var R=R_();if(R.pwall)every(S,"b",.32,dt,function(){var w=R.Z.filter(function(z){return z.wall});if(!w.length)return;var z=w[Math.floor(ch()*w.length)],b=null,bd=90;near(z.x,z.y,90,function(e,d){if(d<bd){bd=d;b=e}});if(b){bolt(z.x,z.y-6,b.x,b.y-6,"#ff4fd8");hit(b,14,0,0,"#ff4fd8")}})}},
 {n:"Bote de repuesto",d:"Muro de pintura se recarga 35 % más rápido.",on:cd(.65)}]],
lupe:[[{n:"Chancla con efecto",d:"1 de cada 3 chanclazos rebota y le pega a otro.",hit:function(e,S,d){if(ch()<.33)chain(e,1,Math.max(8,d*.7),"#ff8fc0",110)}},
 {n:"Regaño",d:"Tus chanclazos asustan: algunos bugs salen corriendo.",hit:function(e){if(ch()<.25&&!big(e))e.fear=Math.max(e.fear||0,1.4)}}],
 [{n:"Caldito de pollo",d:"Después de tu especial te tomas un caldito: +22 de vida.",sp:function(){heal(22)}},
 {n:"Nombre completo",d:"Les hablas con nombre y apellido: tu especial también aturde y golpea a jefes.",sp:function(){var P=P_();near(P.x,P.y,170,function(e){if(big(e)||e.elite){e.stun=Math.max(e.stun||0,.9);hit(e,70,0,0,"#ff8fc0")}})}}]],
xolo:[[{n:"Luna llena",d:"Cada 9 s aúllas a la luna: los bugs cercanos huyen y pegas 20 % más por 4 s.",tick:function(dt,S){S.l=(S.l||0)-dt;every(S,"b",9,dt,function(){var P=P_();S.l=4;N.G.ring(P.x,P.y-8,90,"#cfe6ff",.5);SFX.play("aviso",{pitch:.7});near(P.x,P.y,90,function(e){if(!big(e))e.fear=Math.max(e.fear||0,1.2)})})},mul:function(o,S){if(S.l>0)o.dmg*=1.2}},
 {n:"Olfato",d:"Hueles a los heridos: doble daño a bugs con menos de 30 % de vida.",hit:function(e,S,d){if(e.hp>0&&e.hp<e.max*.3)hit(e,big(e)?d*.4:d,0,0,"#ffb02e")}}],
 [{n:"Almas guardianas",d:"Mientras tus perritos cazan, recuperas 2 de vida por segundo.",sp:function(S){S.g=8},tick:function(dt,S){if(S.g>0){S.g-=dt;every(S,"b",1,dt,function(){heal(2)})}}},
 {n:"Flor de muerto",d:"Por 8 s después de tu especial, cada bug que cae deja cempasúchil encendido.",sp:function(S){S.g=8},tick:function(dt,S){if(S.g>0)S.g-=dt},kill:function(e,S){if(S.g>0&&ch()<.6)fire(e.x,e.y,10,1.8,5,"#ff9f1c")},any:1}]],
pomeo:[[{n:"Garras afiladas",d:"Tus zarpazos dejan rasguños que siguen doliendo 3 s.",hit:function(e,S,d){var L=S.L||(S.L=[]);if(L.length<50)L.push({e:e,n:3,t:R_().t+1,v:Math.max(2,d*.18)})},tick:function(dt,S){var L=S.L;if(!L)return;for(var i=L.length-1;i>=0;i--){var q=L[i];if(q.e.dead){L.splice(i,1);continue}if(R_().t>=q.t){q.t+=1;hit(q.e,q.v,0,0,"#ff5a6a");if(--q.n<=0)L.splice(i,1)}}}},
 {n:"Zarpazo triple",d:"Cada 7 zarpazos sueltas tres seguidos.",hit:function(e,S,d){if(cnt(S,"a",7))for(var i=1;i<4;i++)later(i*.08,function(){if(!e.dead){hit(e,d,0,0,"#ffffff");N.G.burst(e.x,e.y-8,"#ffffff",4)}})}}],
 [{n:"Siesta al sol",d:"Ronroneo te cura 15 más y te hace intocable 1.5 s.",sp:function(){heal(15);P_().inv=Math.max(P_().inv,1.5)}},
 {n:"Zoomies de las 3 a. m.",d:"Después de Ronroneo corres y atacas mucho más rápido por 5 s.",sp:function(S){S.z=5},tick:function(dt,S){if(S.z>0)S.z-=dt},mul:function(o,S){if(S.z>0){o.spd*=1.35;o.cd*=.72}}}]],
papitas:[[{n:"Papas con chile",d:"Algunas papas dejan el piso picoso y encendido.",hit:function(e){if(ch()<.1)fire(e.x,e.y,10,1.5,4,"#ff5a2a")}},
 {n:"Combo familiar",d:"1 de cada 10 papas truena y le pega a todos los de junto.",hit:function(e){if(ch()<.1)wave(e.x,e.y,26,7,"#ffd23c",90)}}],
 [{n:"Nube de algodón",d:"Mientras llueven papas, tu nube te cura 2 por segundo.",sp:function(S){S.g=6},tick:function(dt,S){if(S.g>0){S.g-=dt;every(S,"b",1,dt,function(){heal(2)})}}},
 {n:"Extra queso",d:"Tu lluvia de papas pega los pies al piso: aturde a todos 1 s y te acerca las gemas.",sp:function(){var P=P_();near(P.x,P.y,200,function(e){stun(e,1)});gems()}}]]};
/* ---------- estado de la partida ---------- */
function st(){var R=R_();return R.tal||(R.tal=[null,null])}
function act(fn){var R=R_();if(!R||!R.P||!R.tal)return;for(var i=0;i<2;i++){var q=R.tal[i];if(q)fn(T[R.P.id][i][q.i],q.S)}}
TL.take=function(tier,i){var R=R_(),P=R.P,q=T[P.id]&&T[P.id][tier]&&T[P.id][tier][i];if(!q)return;st()[tier]={i:i,S:{}};if(q.on)q.on();SFX.play("logro");N.G.burst(P.x,P.y-16,"#ffd23c",26);N.G.ring(P.x,P.y-6,44,"#ffd23c",.45)};
TL.list=function(){var R=R_();if(!R||!R.tal)return[];return R.tal.map(function(q,i){return q?T[R.P.id][i][q.i]:null}).filter(Boolean)};
var oFH=N.fusHit;N.fusHit=function(e,d){if(oFH)oFH.apply(this,arguments);if(busy)return;var R=R_();if(!R||!R.tal||e.dead||R.cw==="talento")return;if(R.cw!==R.P.h.w)return;busy=true;try{act(function(q,S){if(q.hit)q.hit(e,S,d)})}finally{busy=false}};
var oAN=N.ANIM&&N.ANIM.die;if(oAN)N.ANIM.die=function(e){var r=oAN.apply(this,arguments);var R=R_();if(R&&R.tal&&R.P&&!R.over&&!(R.tkN>6)){var sg=R.cw===R.P.h.w;R.tkN=(R.tkN||0)+1;var b=busy;busy=true;try{act(function(q,S){if(q.kill&&(sg||q.any))q.kill(e,S)})}finally{busy=b}}return r};
var oSp=N.special;N.special=function(){var r=oSp.apply(this,arguments);if(r)act(function(q,S){if(q.sp)q.sp(S)});return r};
var oM=N.pasMul;N.pasMul=function(P,o){if(oM)oM.apply(this,arguments);var R=R_();if(R&&R.tal&&T[P.id])for(var i=0;i<2;i++){var q=R.tal[i];if(q){var t=T[P.id][i][q.i];if(t.mul)t.mul(o,q.S)}}};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=R_();if(!R||!R.P||N.scr!=="game"||R.paused||R.choosing)return;R.tkN=0;if(R.tlQ)for(var i=R.tlQ.length-1;i>=0;i--)if(R.t>=R.tlQ[i][0]){var f=R.tlQ[i][1];R.tlQ.splice(i,1);if(!R.over)f()}
 if(!R.tal)return;if(R.thP!=null&&R.P.hp<R.thP-.5)act(function(q,S){if(q.hurt)q.hurt(S)});R.thP=R.P.hp;act(function(q,S){if(q.tick)q.tick(dt,S)})};
/* ---------- elegir (sustituye a la subida de nivel 6 y 12: no agrega pausas) ---------- */
TL.due=function(){var R=R_(),P=R&&R.P;if(!P||!T[P.id])return-1;for(var i=0;i<2;i++)if(P.lv>=LV[i]&&!st()[i])return i;return-1};
var oL=N.levelUp;N.levelUp=function(list,chest){var ti=chest?-1:TL.due();if(ti<0)return oL.apply(this,arguments);var U=N.UI,h=U.h,R=R_(),P=R.P,OV=U.OV,L=T[P.id][ti],d=h("div","lvl talv"),t0=performance.now();
 d.appendChild(h("h2",null,"Talento de "+(CH.D[P.id]?CH.D[P.id].n:P.id)));d.appendChild(h("p",null,ti?"Tu especial aprende algo nuevo. Elige uno.":"Tu arma insignia aprende algo nuevo. Elige uno."));var row=h("div","talr");d.appendChild(row);
 function take(i){if(d.dataset.done||performance.now()-t0<300)return;d.dataset.done=1;TL.take(ti,i);R.choosing=false;P.inv=Math.max(P.inv,.8);SFX.duck(false);d.classList.add("out");setTimeout(function(){d.remove()},250);N.onLvlKey=null}
 L.forEach(function(q,i){var b=U.btn("","talc nav",function(){take(i)});b.style.animationDelay=i*110+"ms";b.appendChild(U.heroCanvas(P.id,88,i?"run":"idle"));b.appendChild(h("b",null,q.n));b.appendChild(h("span",null,q.d));b.appendChild(h("kbd",null,String(i+1)));row.appendChild(b)});
 OV.appendChild(d);SFX.play("cofre");N.onLvlKey=function(k){if(k==="1"||k==="2"){take(+k-1);return true}return false};var f=row.querySelector("button");if(f)f.focus({preventScroll:true})};
/* ---------- verlos en Héroes y en Pausa ---------- */
function card(q,lv,on){return"<div class='tali"+(on?" on":"")+"'><small>Nv "+lv+"</small><b>"+q.n+"</b><span>"+q.d+"</span></div>"}
new MutationObserver(function(){if(N.scr!=="heroes")return;var r=document.querySelector("#ui .hdet .hrows");if(!r||r.dataset.tal)return;var c=document.querySelector("#ui .hshow canvas.hc"),id=c&&c.dataset.id;if(!id||!T[id])return;r.dataset.tal=1;var d=document.createElement("div");d.className="talh";d.innerHTML="<h3>Talentos <small>eliges 1 de 2 en cada nivel</small></h3>"+T[id].map(function(L,i){return"<div class='talp'>"+card(L[0],LV[i])+card(L[1],LV[i])+"</div>"}).join("");r.parentNode.insertBefore(d,r.nextSibling)}).observe(document.getElementById("ui"),{childList:true,subtree:true});
var oP=N.pause;N.pause=function(){var r=oP.apply(this,arguments);try{var L=TL.list(),box=document.querySelector("#ov .pause .pbuild");if(L.length&&box&&!box.querySelector(".talb")){var d=document.createElement("div");d.className="talb";d.innerHTML="<h3>Talentos</h3>"+L.map(function(q){return"<div class='tali on'><b>"+q.n+"</b><span>"+q.d+"</span></div>"}).join("");box.appendChild(d)}}catch(e){}return r};
var s=document.createElement("style");s.textContent=[
".talv h2{color:#ffd23c!important}.talr{display:grid;grid-template-columns:repeat(2,minmax(0,280px));gap:14px;justify-content:center;width:min(620px,94vw);margin:10px auto}",
".talc{display:flex!important;flex-direction:column;align-items:center;text-align:center!important;gap:8px;padding:14px 12px 16px!important;margin:0!important;background:#1d1548!important;border:0!important;box-shadow:0 0 0 3px #ffd23c,0 8px 0 #05031a!important;min-height:230px;animation:gpop .35s steps(5) both;white-space:normal!important}.talc:hover,.talc:focus-visible{background:#2a1f63!important;box-shadow:0 0 0 3px #fff,0 8px 0 #05031a!important}",
".talc canvas.hc{width:88px;height:88px;image-rendering:pixelated;background:#0c0620;box-shadow:0 0 0 2px #3a2f80}.talc b{font:700 18px var(--px);color:#ffe066;line-height:1.15}.talc span{font-size:14px;line-height:1.4;color:#efeaff}.talc kbd{opacity:.6;font-size:12px;margin-top:auto}",
"@media (max-width:480px){.talr{gap:10px}.talc{padding:12px 8px 14px!important}.talc b{font-size:16px}.talc span{font-size:13px}.talc kbd{display:none}}@media (max-height:480px){.talc{display:grid!important;grid-template-columns:88px 1fr;min-height:0;text-align:left!important;gap:4px 12px}.talc canvas.hc{grid-row:1/4}.talc kbd{display:none}}",
".talh{text-align:left;margin:14px 0 4px}.talp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}.tali{background:#1b1444;padding:9px 10px;box-shadow:0 0 0 2px #3a2f80;text-align:left}.tali small{display:block;color:#a59cd0;font-size:11px}.tali b{display:block;font:600 14px var(--px);color:#ffe066;margin:1px 0 3px}.tali span{font-size:12.5px;line-height:1.35;color:#d9d2ff}.tali.on{box-shadow:0 0 0 2px #ffd23c}.talb{display:grid;gap:8px;margin-top:10px}.talb h3{margin:0!important}"
].join("\n");document.head.appendChild(s);
})(N);
