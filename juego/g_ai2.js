/* NEONIA · IA táctica de escuadras (capa sobre g_ai.js).
   El director ya no solo manda bugs sueltos: arma TÁCTICAS según tu estilo de juego, y siempre avisa antes.
   · Cerco: aparece un anillo de bugs a tu alrededor que gira y se va cerrando. Rómpelo o sal antes de que se cierre.
   · Pinza: dos grupos llegan por los lados de tu rumbo y te cortan el paso.
   · Emboscada: se abren grietas delante de ti y, 1.2 s después, salen bugs del suelo.
   · Manada: un alfa (ojos rojos, aro rojo) guía a su grupo en V. Cada pocos segundos ruge (!) y todos embisten juntos.
     Si matas al alfa, el resto huye.
   Siempre activos:
   · Esquiva: los bugs rápidos leen tus proyectiles y se hacen a un lado (con estela).
   · Los tiradores se mueven de lado para no ser blanco fácil.
   · Los bugs heridos se repliegan hacia el curita más cercano.
   Todo escala con la dificultad adaptativa (R.rk.ai). */
(function(N){"use strict";
var Q={};N.SQUAD=Q;Q.T=null;var TAU=Math.PI*2;
function K(){var R=N.R;return(R&&R.rk&&R.rk.ai)||1}
function F(){return .55+.45*K()}
function rnd(a,b){return a+Math.random()*(b-a)}
var TAC={cerco:["¡Cerco!","Te rodean: rompe el anillo antes de que se cierre"],pinza:["¡Pinza!","Vienen de los dos lados: no te quedes en medio"],emboscada:["¡Emboscada!","Grietas adelante: van a salir del suelo"],manada:["¡Manada!","Mata al alfa y los demás huyen"]};
var PREF={corredor:["emboscada","pinza","manada"],circulos:["pinza","cerco"],campista:["cerco","manada","emboscada"],peleador:["manada","cerco"],zigzag:["cerco","emboscada","pinza"],equilibrado:["cerco","pinza","emboscada","manada"]};
var MELEE={chase:1,swarm:1,rata:1,charger:1,dasher:1,split:1};
function melee(){var G=N.G,L=(G&&G.pool&&G.pool())||[],ok=L.filter(function(t){var s=N.EST[t];return s&&MELEE[s[5]]});return ok.length?ok:["bitito"]}
function heading(){var R=N.R,pm=R.pm;if(pm&&pm.mv>.35&&Math.hypot(pm.vx,pm.vy)>8)return Math.atan2(pm.vy,pm.vx);return Math.random()*TAU}
function fix(x,y){var m=N.R.map;if(!m)return[x,y];x=Math.max(24,Math.min(m.W-24,x));y=Math.max(24,Math.min(m.H-24,y));if(m.free&&!m.free(x,y)){var q=m.near(x,y);return q}return[x,y]}
function boost(e,s,m){if(s.base==null)s.base=e.spd;e.spd=s.base*m}
function drop(e){var s=e.sq;if(s&&s.base!=null)e.spd=s.base;e.sq=null}
function live(k){var R=N.R,n=0;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!e.dead&&e.sq&&e.sq.k===k)n++}return n}

/* ---------------- director de tácticas ---------------- */
Q.reset=function(){var R=N.R;if(R)R.sq={next:rnd(66,86),cur:null,last:"",pend:[],n:0,heal:[],hk:0}};
var T={};
T.cerco=function(){var R=N.R,P=R.P,n=Math.min(18,Math.round((10+R.t/100)*F())),ty=melee(),r0=124,dir=Math.random()<.5?1:-1,a0=Math.random()*TAU;
 R.sq.cur={k:"cerco",t0:R.t+1,dur:9};
 for(var i=0;i<n;i++){var a=a0+i/n*TAU,p=fix(P.x+Math.cos(a)*r0,P.y+Math.sin(a)*r0*.8);R.sq.pend.push({t:1+i*.03,T:1+i*.03,x:p[0],y:p[1],ty:ty[i%ty.length],sq:{k:"cerco",a:a,dir:dir},mk:"pin"})}return 1};
T.pinza=function(){var R=N.R,P=R.P,h=heading(),n=Math.min(8,Math.round(6*F())),ty=melee();
 for(var g=0;g<2;g++){var a=h+(g?1:-1)*Math.PI/2,cx=P.x+Math.cos(a)*160,cy=P.y+Math.sin(a)*120;
  for(var i=0;i<n;i++){var p=fix(cx+rnd(-14,14),cy+rnd(-14,14));R.sq.pend.push({t:.9,T:.9,x:p[0],y:p[1],ty:ty[(i+g)%ty.length],role:"corte",mk:"arrow",ax:Math.cos(a+Math.PI),ay:Math.sin(a+Math.PI)})}}return 1};
T.emboscada=function(){var R=N.R,P=R.P,h=heading(),n=Math.min(9,Math.round(7*F())),ty=melee(),cx=P.x+Math.cos(h)*96,cy=P.y+Math.sin(h)*72;
 for(var i=0;i<n;i++){var a=i/n*TAU+rnd(-.3,.3),rr=rnd(10,34),p=fix(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.7);R.sq.pend.push({t:1.25,T:1.25,x:p[0],y:p[1],ty:ty[i%ty.length],mk:"crack",pop:1})}return 1};
T.manada=function(){var R=N.R,G=N.G,ty=melee(),p=G.around(165),best=ty[0];ty.forEach(function(t){if(N.EST[t][0]>N.EST[best][0])best=t});
 var a=G.spawn(best,p[0],p[1],{force:1});if(!a)return 0;a.hp*=4;a.max*=4;a.ver=4;a.r=(a.r||8)+3;a.h=Math.round((a.h||16)*1.5);a.mod=null;a.xp=Math.ceil(a.xp*6)+8;a.dmg*=1.3;a.role="directo";a.sq={k:"alfa",cd:2.4,tw:0,ln:0};
 G.burst(a.x,a.y-6,"#ff3d4d",14);var n=Math.min(9,Math.round(7*F()));
 for(var i=0;i<n;i++){var f=G.spawn(ty[i%ty.length],a.x+rnd(-18,18),a.y+rnd(-18,18),{force:1});if(f){f.role="directo";f.mod=null;if(!f.ver)f.ver=2;f.sq={k:"manada",al:a,slot:i}}}return 1};
function launch(){var R=N.R,S=R.sq,pm=R.pm,sty=(pm&&pm.style)||"equilibrado",L=(PREF[sty]||PREF.equilibrado).filter(function(k){return k!==S.last});if(!L.length)L=PREF.equilibrado;
 var k=L[Math.floor(Math.random()*L.length)];S.next=rnd(40,58)*(N.DIF?N.DIF.prisa():1);if(!T[k]()){S.next=6;S.last=k;return}S.last=k;S.n++;N.banner(TAC[k][0],TAC[k][1]);SFX.play("aviso");/* después del minuto 5 a veces llegan dos jugadas juntas */if(R.t>300&&Math.random()<.18+R.t/3000){var k2=k==="emboscada"?"pinza":"emboscada";BO_later(1.6,k2)}}
function BO_later(d,k2){setTimeout(function(){var R=N.R;if(R&&!R.paused&&!R.boss&&!R.over&&!R.won&&T[k2])T[k2]()},d*1000)}
Q.TAC=TAC;Q.PREF=PREF;Q.fix=fix;Q.melee=melee;Q.heading=heading;Q.F=F;Q.mas=function(k,tx,fn,es){T[k]=fn;TAC[k]=tx;es.forEach(function(s){(PREF[s]||(PREF[s]=[])).push(k)})};
Q.force=function(k){var R=N.R;if(!R)return;if(!R.sq)Q.reset();if(T[k]&&T[k]()){R.sq.last=k;N.banner(TAC[k][0],TAC[k][1]);SFX.play("aviso")}};
function spawnAt(p){var R=N.R,G=N.G,e=G.spawn(p.ty,p.x,p.y,{force:1});if(!e)return;e.mod=null;
 if(p.sq){e.sq={k:p.sq.k,a:p.sq.a,dir:p.sq.dir,t0:R.t};e.role="directo"}if(p.role)e.role=p.role;
 if(p.pop){G.burst(e.x,e.y-2,"#7a6a8a",8);G.burst(e.x,e.y-4,"#ff3d4d",3);e.spT=.25}else G.spark(e.x,e.y-6,"#ff8a8a",3)}
Q.tick=function(dt){var R=N.R;if(!R||!R.P||!R.E)return;if(!R.sq)Q.reset();var S=R.sq,i;
 for(i=S.pend.length-1;i>=0;i--){var p=S.pend[i];p.t-=dt;if(p.t<=0){S.pend.splice(i,1);if(!R.won&&!R.over)spawnAt(p)}}
 if(S.cur&&R.t>S.cur.t0+S.cur.dur)S.cur=null;
 S.hk-=dt;if(S.hk<=0){S.hk=.5;S.heal=R.E.filter(function(e){return!e.dead&&e.beh==="healer"})}
 if(R.won||R.over||R.boss||(R.mini&&!R.mini.dead)||R.arena||R.ev||R.tut||R.S&&R.S.noTac)return;
 S.next-=dt*(.7+.3*K());if(S.next<=0&&R.t>62){if(N.banT&&Date.now()-N.banT<3500||N.RITMO&&!N.RITMO.libre(R,16)){S.next=2;return}launch()}};

/* ---------------- conducta de escuadra (se monta sobre AI.steer) ---------------- */
var SQ={};
SQ.cerco=function(e,s,dt,ux,uy,d,R,P){var age=R.t-s.t0;if(age>8||d<18){drop(e);return null}
 s.a+=s.dir*.5*dt;var rr=Math.max(16,112-age*15),tx=P.x+Math.cos(s.a)*rr-e.x,ty=P.y+Math.sin(s.a)*rr*.8-e.y,tl=Math.hypot(tx,ty)||1;
 boost(e,s,tl>24?1.35:1);if(tl<6)return[-Math.sin(s.a)*s.dir*.6+tx/tl*.4,Math.cos(s.a)*s.dir*.6+ty/tl*.4];return[tx/tl,ty/tl]};
SQ.alfa=function(e,s,dt,ux,uy,d,R,P){
 if(s.ln>0){s.ln-=dt;boost(e,s,2.4);if(Math.random()<.6)R.FX.push({x:e.x+Math.random()*6-3,y:e.y-3,vx:-s.lx*20,vy:-s.ly*20,t:.22,T:.22,c:"#ff3d4d",g:0,sz:1});return[s.lx,s.ly]}
 if(s.tw>0){s.tw-=dt;boost(e,s,.1);if(s.tw<=0){s.ln=.7;s.lx=ux;s.ly=uy;N.G.shake(2);SFX.play("swing")}return[ux,uy]}
 boost(e,s,1);s.cd-=dt;if(s.cd<=0&&d<175&&d>30){s.tw=.85;s.cd=rnd(4,5.5)/Math.max(.7,K())}return null};
SQ.manada=function(e,s,dt,ux,uy,d,R,P){var a=s.al,as=a&&a.sq;
 if(!a||a.dead||!as){drop(e);e.fear=1.3+Math.random()*.7;return null}
 if(as.ln>0){if(!s.lk){s.lk=1;s.lx=ux;s.ly=uy}boost(e,s,2.1);return[s.lx,s.ly]}
 s.lk=0;if(as.tw>0){boost(e,s,.15);return[ux,uy]}
 var hx=P.x-a.x,hy=P.y-a.y,hl=Math.hypot(hx,hy)||1;hx/=hl;hy/=hl;var row=Math.floor(s.slot/2)+1,side=s.slot%2?1:-1,
  fx=a.x-hx*row*13-hy*side*row*11,fy=a.y-hy*row*13+hx*side*row*11,tx=fx-e.x,ty=fy-e.y,tl=Math.hypot(tx,ty)||1;
 if(d<26)return null;boost(e,s,tl>18?1.45:1);var k=Math.min(1,tl/10);return[tx/tl*k,ty/tl*k]};
function move(e,dx,dy,R){if(R.map&&N.MAP.move)N.MAP.move(e,dx,dy,4,3);else{e.x+=dx;e.y+=dy}}
function extra(e,dt,ux,uy,d,R,P){
 /* esquiva de proyectiles */
 if(e.dgT>0){e.dgT-=dt;move(e,e.dgx*dt,e.dgy*dt,R);if(Math.random()<.55)R.FX.push({x:e.x,y:e.y-5,vx:0,vy:0,t:.16,T:.16,c:"#d9f6ff",g:0,sz:1})}
 else if(e.spd>=55&&MELEE[e.beh]&&d<170&&!e.elite){e.dgc=(e.dgc==null?Math.random()*.3:e.dgc)-dt;if(e.dgc<=0){e.dgc=.22;var B=R.B,hit=null;
   for(var i=0;i<B.length;i++){var b=B[i];if(b.vx==null||b.vy==null)continue;var bx=e.x-b.x,by=e.y-6-b.y;if(bx*bx+by*by>36*36)continue;if(bx*b.vx+by*b.vy>0){hit=b;break}}
   if(hit){if(Math.random()<.26*K()){var vl=Math.hypot(hit.vx,hit.vy)||1,px=-hit.vy/vl,py=hit.vx/vl,sd=((e.x-hit.x)*px+(e.y-hit.y)*py)>=0?1:-1;e.dgx=px*sd*170;e.dgy=py*sd*170;e.dgT=.16;e.dgc=1.8/K()}else e.dgc=.7}}}
 /* tiradores: se mueven de lado mientras disparan */
 if(e.beh==="shooter"&&d>52&&d<98){e.sfT=(e.sfT==null?rnd(1,2.5):e.sfT)-dt;if(e.sfT<=0){e.sfT=rnd(1.2,2.6);e.side=-(e.side||1)}var sd2=e.side||1;move(e,-uy*sd2*e.spd*.45*dt,ux*sd2*e.spd*.45*dt,R)}
 /* heridos: se repliegan con el curita */
 var S=R.sq;if(S&&S.heal&&S.heal.length&&e.beh!=="healer"&&e.hp<e.max*.3){var hb=null,hd=220*220;for(var j=0;j<S.heal.length;j++){var h=S.heal[j];if(h.dead)continue;var q=(h.x-e.x)*(h.x-e.x)+(h.y-e.y)*(h.y-e.y);if(q<hd){hd=q;hb=h}}
  if(hb&&hd>22*22){var l=Math.sqrt(hd);return[(hb.x-e.x)/l,(hb.y-e.y)/l]}}
 return undefined}
var st0=N.AI.steer;
N.AI.steer=function(e,dt,ux,uy,d){var R=N.R,P=R.P,s=e.sq;
 if(s&&SQ[s.k]){var r=SQ[s.k](e,s,dt,ux,uy,d,R,P);if(e.sq)return r}
 var x=extra(e,dt,ux,uy,d,R,P);if(x)return x;
 return st0.apply(this,arguments)};
var u0=N.update;N.update=function(dt){u0.apply(this,arguments);var R=N.R;if(R&&!R.paused&&!R.choosing&&N.scr==="game")Q.tick(dt)};

/* ---------------- dibujo de avisos (pixel nativo, sin rotaciones) ---------------- */
function px(g,x,y,w,h){g.fillRect(Math.round(x),Math.round(y),w,h)}
function back(g,t){var R=N.R;if(!R||!R.sq)return;var S=R.sq,P=R.P,bl=Math.floor(t*10)%2,i;
 /* anillo del cerco que se cierra: guiones gruesos que giran + brillo */
 if(S.cur&&S.cur.k==="cerco"&&R.t>S.cur.t0-1&&live("cerco")>=3){var age=Math.max(0,R.t-S.cur.t0),rr=Math.max(16,112-age*15),cx=P.x,cy=P.y-4,NS=Math.round(rr*1.4),off=Math.floor(t*10);
  g.globalCompositeOperation="lighter";g.strokeStyle="rgba(255,40,60,"+(bl?.22:.14)+")";g.lineWidth=5;g.beginPath();g.ellipse(cx,cy,rr,rr*.8,0,0,TAU);g.stroke();g.lineWidth=1;g.globalCompositeOperation="source-over";
  for(var j=0;j<NS;j++){if((j+off)%9>5)continue;var a=j/NS*TAU,hx=cx+Math.cos(a)*rr,hy=cy+Math.sin(a)*rr*.8;g.fillStyle="#1b1230";px(g,hx-1,hy,3,2);g.fillStyle=bl?"#ff3d4d":"#ff9a9a";px(g,hx-1,hy,2,1)}}
 /* marcas de aparición: brillo rojo en el piso + grieta/pin/flechas, siempre legibles */
 var GL=[];for(i=0;i<S.pend.length;i++){var p=S.pend[i],k=1-p.t/p.T,x=Math.round(p.x),y=Math.round(p.y);GL.push([x,y,k,p.mk])}
 g.globalCompositeOperation="lighter";for(i=0;i<GL.length;i++){var q=GL[i],gr=q[3]==="crack"?9+q[2]*5:6,al=(.18+.22*q[2])*(bl?1:.75);g.fillStyle="rgba(255,40,60,"+al+")";g.beginPath();g.ellipse(q[0],q[1],gr,gr*.5,0,0,TAU);g.fill();g.fillStyle="rgba(255,90,90,"+al*.8+")";g.beginPath();g.ellipse(q[0],q[1],gr*.5,gr*.25,0,0,TAU);g.fill()}g.globalCompositeOperation="source-over";
 for(i=0;i<GL.length;i++){var x=GL[i][0],y=GL[i][1],k=GL[i][2],mk=GL[i][3];
  if(mk==="crack"){var n=4+Math.floor(k*5);g.fillStyle="#0c0616";px(g,x-n,y,n*2+1,1);px(g,x-2,y-1,5,3);px(g,x-n,y-1,3,1);px(g,x+n-2,y+1,3,1);px(g,x-Math.floor(n/2),y+1,2,1);px(g,x+Math.floor(n/2),y-1,2,1);px(g,x-1,y-2,2,1);px(g,x+1,y+2,1,1);
   g.fillStyle=bl?"#ff3d4d":"#ffb03d";px(g,x-1,y,3,1);if(k>.35){px(g,x-n+2,y,3,1);px(g,x+n-4,y,3,1)}if(k>.7){g.fillStyle="#fff2d0";px(g,x,y,1,1)}
   for(var dd=0;dd<5;dd++){var ph=(t*1.8+dd*.29+x*.013)%1;g.fillStyle=dd%2?"rgba(170,150,190,.85)":"rgba(255,120,110,.7)";px(g,x-5+dd*2+Math.round(Math.sin(ph*6+dd)),y-2-ph*12*(.4+k),1,1)}}
  else if(mk==="pin"){var bob=bl?0:1;g.fillStyle="#1b1230";px(g,x-3,y-11+bob,7,9);g.fillStyle=bl?"#ff3d4d":"#ff8a8a";px(g,x,y-10+bob,1,1);px(g,x-1,y-9+bob,3,1);px(g,x-2,y-8+bob,5,2);px(g,x-1,y-6+bob,3,1);px(g,x,y-5+bob,1,1);g.fillStyle="#fff2f2";px(g,x,y-8+bob,1,1);g.fillStyle="rgba(255,61,77,.8)";px(g,x,y-3,1,3)}
  else if(mk==="arrow"){var P2=S.pend[i],sx=P2.ax>.3?1:P2.ax<-.3?-1:0,sy=P2.ay>.3?1:P2.ay<-.3?-1:0;if(!sx&&!sy)sx=1;
   for(var ch=0;ch<2;ch++){var o=Math.round(((t*14+ch*7)%14)),ax=x+sx*o,ay=y+sy*o;g.fillStyle=ch?(bl?"#ffd23c":"#ff8a3d"):(bl?"#ff3d4d":"#ffd23c");
    for(var c=0;c<4;c++){px(g,ax-sx*c-sy*c,ay-sy*c+sx*c,2,1);px(g,ax-sx*c+sy*c,ay-sy*c-sx*c,2,1)}}}}
 /* aro del alfa */
 for(i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||!e.sq||e.sq.k!=="alfa")continue;var rx=(e.r||8)+5,ry=Math.round(rx*.5),hot=e.sq.tw>0||e.sq.ln>0;g.fillStyle=hot?(bl?"#ffffff":"#ff3d4d"):"rgba(255,61,77,.7)";
  for(var m=0;m<24;m++){if(!hot&&m%2)continue;var b=m/24*TAU;px(g,e.x+Math.cos(b)*rx,e.y+Math.sin(b)*ry,1,1)}}}
function top(g,t){var R=N.R;if(!R||!R.sq)return;var bl=Math.floor(t*12)%2;
 for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||!e.sq||e.sq.k!=="alfa"||!(e.sq.tw>0))continue;var x=Math.round(e.x),y=Math.round(e.y-(e.h||16)-9-(bl?1:0));
  y-=4;g.fillStyle="#1b1230";px(g,x-3,y-1,7,14);g.fillStyle=bl?"#ffffff":"#ff3d4d";px(g,x-2,y,5,7);px(g,x-1,y+7,3,1);px(g,x-2,y+9,5,3);g.fillStyle=bl?"#ff3d4d":"#ffffff";px(g,x-2,y,1,7)}}
/* el alfa se dibuja nativo a 1.5x (sin estirar píxeles) con ojos rojos y borde rojo */
var AC={},oEF=N.enF;N.enF=function(id,f,st,mod,ver){if(ver!==4||!EN.frameX||!N.TONE)return oEF.apply(this,arguments);var key=id+"|"+f+"|"+(st||"");return AC[key]||(AC[key]=N.TONE.grade(EN.frameX(id,f,st,1.5),{eye:"#ff2d3d",dark:.3,rim:"#ff3d4d"}))};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)back(g,t);if(oDA)oDA.apply(this,arguments);if(tp)top(g,t)};
})(N);
