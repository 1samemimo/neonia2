/* NEONIA · PELEAS CON FIRMA: cada minijefe gira alrededor de UNA mecánica suya y cada jefe tiene UN momento que solo pasa en su pelea.
   Reglas de lectura (siempre las mismas): ROJO/ÁMBAR = quítate · VERDE = úsalo, písalo o agárralo · texto corto sobre tu cabeza = qué hacer.
   · Minijefes: ciclo fijo de ataques (se aprende), ventana de castigo que se gana jugando la mecánica, y a la mitad de vida la regla se tuerce.
   · Jefes: el momento firma se suma a lo de g_jefes2.js. Mientras dura, el jefe no lanza otros ataques; si lo resuelves queda cansado.
   · Nada se traba: todo control del jefe trae reloj de seguridad y se limpia al morir, al cambiar de fase, al salir o si llega otro jefe.
   · Multijugador: como en g_jefes2, cada celular simula lo que le pega a SU jugador; los esbirros solo los crea el anfitrión y el lugar de los
     objetos sale de una semilla que viaja con el jefe (psd, pcx, pcy). El estado vive en e._pe, que no se manda por la red. */
(function(N){"use strict";
var BO=N&&N.BOSS;if(!BO||!BO.A||!BO.D||!N.MAP||typeof PX==="undefined"||typeof EN==="undefined")return;
var A=BO.A,D=BO.D,TAU=Math.PI*2,K="#07050e",W="#f4f0ff",VD="#3dff7a",RJ="#ff3d4d",AM="#ffb02e",CI="#2cf5ff",flat=PX.flat,MA=Math,rd=Math.round;
var PE=N.PEL={on:1,F:{},B:{},L:[],R:null,vis:{},err:null,n:0};

/* ======================= 1 · UTILERÍAS ======================= */
function R_(){return N.R}function G(){return N.G}
function rnd(a,b){return a+MA.random()*(b-a)}function pick(a){return a[MA.floor(MA.random()*a.length)]}
function cl(v,a,b){return v<a?a:v>b?b:v}function hyp(a,b){return MA.sqrt(a*a+b*b)}
function dif(a,b){return((a-b+MA.PI*5)%TAU)-MA.PI}
function snd(n,o){try{SFX.play(n,o)}catch(x){}}
function say(e,t){if(e&&!e.dead)BO.say(e,t)}
function dado(S){S.sd=(S.sd*48271+11)%2147483647;return S.sd/2147483647}
function pred(t){var R=R_();return N.AI&&R.pm?N.AI.predict(t):[R.P.x,R.P.y]}
function letra(x,y,v,c){var R=R_();if(R.TX.length<60)R.TX.push({x:x,y:y,v:v,t:.95,c:c||W})}
/* aviso grande: solo la primera vez de cada cosa por partida */
function una(k,t,d){if(PE.vis[k])return;PE.vis[k]=1;N.banner(t,d)}
function hitP(d,src){var R=R_(),P=R.P;if(R.won||R.over||P.down||P.inv>0)return 0;G().hurt(d,src);return 1}
function jala(x,y,t){var P=R_().P;P.pull={x:x,y:y,t:t}}
function libre(x,y){var m=N.MAP.cur;if(!m)return[x,y];x=cl(x,30,m.W-30);y=cl(y,44,m.H-30);return m.free(x,y)&&!m.box(x,y,8,5)?[x,y]:m.near(x,y)}
/* punto al que sí se llega caminando derecho desde (cx,cy): se acerca al centro hasta que no haya muros ni vacío en medio */
function alcanza(cx,cy,dx,dy){var m=N.MAP.cur;if(!m)return[cx+dx,cy+dy];for(var k=1;k>.34;k-=.11){var x=cx+dx*k,y=cy+dy*k;if(x>30&&y>44&&x<m.W-30&&y<m.H-30&&m.free(x,y)&&!m.box(x,y,8,5)&&(!N.MAP.clear||N.MAP.clear(cx,cy,x,y)))return[x,y]}return libre(cx+dx*.6,cy+dy*.6)}
/* ¿a cuáles puntos se llega caminando desde (x0,y0)? inundación chica de 12 px, solo al armar una mecánica */
function llega(x0,y0,L){var m=N.MAP.cur;if(!m)return L.map(function(){return 1});var q=[[0,0]],v={"0,0":1},i=0,ok=L.map(function(){return 0});while(i<q.length&&i<1400){var c=q[i++],x=x0+c[0]*12,y=y0+c[1]*12;for(var k=0;k<L.length;k++)if(!ok[k]&&MA.abs(L[k][0]-x)<10&&MA.abs(L[k][1]-y)<10)ok[k]=1;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=c[0]+d[0],b=c[1]+d[1],n=a+","+b;if(v[n]||MA.abs(a)>17||MA.abs(b)>17)return;v[n]=1;if(!m.box(x0+a*12,y0+b*12,5,3))q.push([a,b])})}return ok}
function segD(x,y,a,b,c,d){var dx=c-a,dy=d-b,l=dx*dx+dy*dy||1,q=cl(((x-a)*dx+(y-b)*dy)/l,0,1);return hyp(a+dx*q-x,b+dy*q-y)}
function enE(P,x,y,r){return hyp(P.x-x,(P.y-y)/.6)<r}
/* daño directo por usar bien la mecánica: en equipo se reparte para que no se multiplique */
function golpe(e,f){var R=R_();if(e.dead||!(e.hp>0)||e.trans>0)return;var v=e.max*f/(R.shared?MA.max(1,R.pl):1);e.hp-=v;e.fl=.12;if(R.boss===e)R.bossHit=(R.bossHit||0)+v;if(R.shared&&e.nid&&N.SH)N.SH.dmg(e,v);
 letra(e.x,e.y-(e.h||60)-8,MA.max(1,rd(v)),"#ffd23c");if(e._pe)e._pe.hp=e.hp;if(e.hp<=0)G().kill(e)}
/* ventana de castigo ganada */
function cansa(e,s,t,d){if(e.dead)return;if(e._pe)suelta(e,e._pe);e.tired=MA.max(e.tired||0,s);e.act=null;e.dash=0;e.st="";G().burst(e.x,e.y-(e.h||60)*.5,"#ffd23c",18);G().shake(4);snd("critico",{gap:.1});if(t)una(e.bid+t,t,d);letra(R_().P.x,R_().P.y-44,"BIEN!",VD)}
/* control del jefe con reloj de seguridad */
function manda(e,S,fn,t){S.ctrl=fn;S.ct=t;e.act=null;e.dash=0}
function suelta(e,S){S.ctrl=null;S.c=null;S.fix=null;e.dash=0;if(e.st)e.st="";if(S.esc){S.esc=0;e.hide=0;e.under=0}}
function esconde(e,S){S.esc=1;e.hide=.25;e.under=1}
function aparece(e,S,x,y){S.esc=0;S.fix=null;e.hide=0;e.under=0;if(x!=null){var q=libre(x,y);e.x=q[0];e.y=q[1]}if(e.cdx)e.cdx=e.cdy=0}
function quieto(e){return!(e.trans>0||e.tired>0||e.hide>0||e.dash>0||e.act)&&e.st!=="tele"}
/* esbirro con tema: el anfitrión es el único que crea */
function nace(t,x,y,o){var R=R_();if(R.mirror)return null;var e,b=R.mini&&!R.mini.dead?R.mini:null,L=b&&N.RITMO&&N.RITMO.GENTE&&N.RITMO.GENTE[b.bid],q=libre(x,y),ad=L&&L.indexOf(t)<0;o=o||{};o.force=1;if(ad)L.push(t);try{e=G().spawn(t,q[0],q[1],o)}finally{if(ad)L.pop()}
 if(!e||e.dead||e.stub)return null;e.mod=null;e.ver=0;e.gold=0;e.pm=1;e.role="directo";return e}
function vivos(t){var L=[],E=R_().E;for(var i=0;i<E.length;i++)if(!E[i].dead&&E[i].t===t)L.push(E[i]);return L}

/* ======================= 2 · DIBUJO (pixel plano, sin orillas borrosas) ======================= */
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
function ell(g,x,y,rx,ry,c){x=rd(x);y=rd(y);g.fillStyle=c;var n=rd(ry),q=ry*ry+.01;for(var j=-n;j<=n;j++){var w=rd(rx*MA.sqrt(MA.max(0,1-j*j/q)));if(w>0)g.fillRect(x-w,y+j,w*2,1)}}
/* corona: elipse hueca de r1 a r0 (alto = q del ancho) */
function banda(g,x,y,r0,r1,q,c){x=rd(x);y=rd(y);g.fillStyle=c;var n=rd(r1*q);for(var j=-n;j<=n;j++){var v=j/(r1*q),o=rd(r1*MA.sqrt(MA.max(0,1-v*v)));if(o<=0)continue;var u=r0>0?j/(r0*q):9,i=MA.abs(u)<1?rd(r0*MA.sqrt(1-u*u)):0;if(i<=0)g.fillRect(x-o,y+j,o*2,1);else{g.fillRect(x-o,y+j,o-i,1);g.fillRect(x+i,y+j,o-i,1)}}}
function aro(g,x,y,r,c,w){banda(g,x,y,r-(w||1),r,.6,c)}
function seg(g,a,b,c,d,col,w,gap,ph){w=w||1;var L=hyp(c-a,d-b),n=MA.max(1,rd(L/(w>2?w*.6:1))),h=w/2;if(n>700)n=700;g.fillStyle=col;for(var i=0;i<=n;i++){if(gap&&(((i+(ph||0))%gap)+gap)%gap>=gap/2)continue;g.fillRect(rd(a+(c-a)*i/n-h),rd(b+(d-b)*i/n-h),w,w)}}
function num(a,b){return a-b}
/* relleno de polígono por renglones: filo limpio, sin suavizado */
function pol(g,p,c){var i,n=p.length/2,y0=1e9,y1=-1e9;for(i=1;i<p.length;i+=2){if(p[i]<y0)y0=p[i];if(p[i]>y1)y1=p[i]}y0=rd(y0);y1=rd(y1);var cm=R_().cam;y0=MA.max(y0,rd(cm.y)-4);y1=MA.min(y1,rd(cm.y)+N.LH+4);if(c)g.fillStyle=c;
 for(var y=y0;y<y1;y++){var X=[],yy=y+.5;for(i=0;i<n;i++){var a=i*2,b=(i+1)%n*2;if((p[a+1]>yy)!==(p[b+1]>yy))X.push(p[a]+(yy-p[a+1])/(p[b+1]-p[a+1])*(p[b]-p[a]))}if(X.length>2)X.sort(num);else if(X[0]>X[1]){i=X[0];X[0]=X[1];X[1]=i}for(i=0;i+1<X.length;i+=2){var u=rd(X[i]),v=rd(X[i+1]);if(v>u)g.fillRect(u,y,v-u,1)}}}
function borde(g,p,c,w,gap,ph){for(var i=0;i<p.length;i+=2){var j=(i+2)%p.length;seg(g,p[i],p[i+1],p[j],p[j+1],c,w,gap,ph)}}
function dentro(p,x,y){var ins=false,n=p.length;for(var i=0,j=n-2;i<n;j=i,i+=2)if(((p[i+1]>y)!==(p[j+1]>y))&&(x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i]))ins=!ins;return ins}
function franja(x,y,a,l,w){var c=MA.cos(a),s=MA.sin(a),h=w/2;return[x-s*h,y+c*h,x+c*l-s*h,y+s*l+c*h,x+c*l+s*h,y+s*l-c*h,x+s*h,y-c*h]}
function sector(x,y,r,q,a0,a1,r0){var p=[],n=MA.max(2,MA.ceil(MA.abs(a1-a0)/.22)),i,a;if(!r0)p.push(x,y);for(i=0;i<=n;i++){a=a0+(a1-a0)*i/n;p.push(x+MA.cos(a)*r,y+MA.sin(a)*r*q)}if(r0)for(i=n;i>=0;i--){a=a0+(a1-a0)*i/n;p.push(x+MA.cos(a)*r0,y+MA.sin(a)*r0*q)}return p}
function caja(x,y,w,h){return[x-w/2,y-h/2,x+w/2,y-h/2,x+w/2,y+h/2,x-w/2,y+h/2]}
/* peligro: relleno rojo que se llena y borde de 2 px que destella al final */
function avP(g,p,k,t){var bl=MA.floor(t*12)%2;g.globalAlpha=.17+.27*k;pol(g,p,RJ);g.globalAlpha=1;borde(g,p,k>.72&&bl?"#ffffff":RJ,2)}
function avE(g,x,y,r,k,t){var bl=MA.floor(t*12)%2;g.globalAlpha=.16;ell(g,x,y,r,r*.6,RJ);g.globalAlpha=.3;ell(g,x,y,r*k,r*.6*k,RJ);g.globalAlpha=1;aro(g,x,y,r,k>.72&&bl?"#ffffff":RJ,2)}
/* seguro / úsalo: verde con guiones que caminan */
function okP(g,p,t,a){g.globalAlpha=a||.2;pol(g,p,VD);g.globalAlpha=1;borde(g,p,VD,1,8,MA.floor(t*10))}
function okE(g,x,y,r,t,a){g.globalAlpha=a||.2;ell(g,x,y,r,r*.6,VD);g.globalAlpha=1;var n=MA.max(12,rd(r*1.6));g.fillStyle=VD;for(var i=0;i<n;i++){if((i+MA.floor(t*8))%4>1)continue;var b=i/n*TAU;g.fillRect(rd(x+MA.cos(b)*r),rd(y+MA.sin(b)*r*.6),2,1)}}
/* sprites: contorno de tinta y tres planos por material */
var C=PE.cache={};
function spr(k,w,h,pal,fn){var c=C[k];if(c)return c;var s=new PX.S(w,h,pal);fn(s);PE.n++;return C[k]=s.render({vivo:1})}
function pie(g,c,x,y,fl){x=rd(x);y=rd(y);if(fl){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-(c.width>>1),y-c.height+2);g.restore()}else g.drawImage(c,x-(c.width>>1),y-c.height+2)}
function put(g,c,x,y){g.drawImage(c,rd(x)-(c.width>>1),rd(y)-(c.height>>1))}
function som(g,x,y,r,a){g.globalAlpha=a||.45;ell(g,x,y,r,r*.34,K);g.globalAlpha=1}
function giro(cx,cy,a){var ca=MA.cos(a),sa=MA.sin(a);return function(L){for(var o=[],i=0;i<L.length;i+=2)o.push(cx+L[i]*ca-L[i+1]*sa,cy+L[i]*sa+L[i+1]*ca);return o}}
function dir(a,n){return((rd(a/TAU*n)%n)+n)%n}
/* letrero chico con contorno, en caché */
var RO={},RON=0;
function rotulo(s,c){var k=s+"|"+c,q=RO[k];if(q)return q;if(++RON>260){RO={};RON=0}var cv=document.createElement("canvas");cv.width=s.length*4+2;cv.height=8;var g=cv.getContext("2d");for(var y=0;y<3;y++)for(var x=0;x<3;x++)if(x!==1||y!==1)ST.txt(g,s,x,y,K);ST.txt(g,s,1,1,c);return RO[k]=cv}
function tx(g,s,x,y,c){var q=rotulo(String(s),c||W);g.drawImage(q,rd(x-q.width/2),rd(y))}
/* consigna sobre tu cabeza: placa de tinta con filo del color de la regla */
function tip(g,s,c){var P=R_().P,q=rotulo(s,W),w=q.width+4,x=rd(P.x-w/2),y=rd(P.y-60),cm=R_().cam;x=MA.max(rd(cm.x)+3,MA.min(rd(cm.x+N.LW)-w-3,x));/* si el globo de diálogo del jefe cae encima, la placa baja a tus pies */var q2=R_().say;if(q2&&q2.e&&!q2.e.dead&&MA.abs(q2.e.x-P.x)<125&&MA.abs(q2.e.y-(q2.e.h||60)-34-y)<34)y=rd(P.y+13);px(g,x,y,w,11,K);px(g,x,y+10,w,1,c);px(g,x,y,w,1,c);g.drawImage(q,x+2,y+2)}
function flecha(g,x,y,c,t){put(g,spr("fle"+c,13,14,{c:c},function(s){s.poly([4.6,1,8.4,1,8.4,6,11.6,6,6.5,12,1.4,6,4.6,6],"c",flat(2));s.rect(5,1.4,1.4,5,"c",flat(3),{on:1})}),x,y-6+rd(MA.sin(t*7)*2))}
function punta(d,c){return spr("pun"+d+c,15,15,{c:c},function(s){var P=giro(7.5,7.5,d/8*TAU);s.poly(P([6,0,-3.6,-5,-1.4,0,-3.6,5]),"c",flat(2))})}
/* si lo que importa quedó fuera de pantalla, una punta en la orilla dice por dónde */
function guia(g,x,y,c){var m=R_().cam,cx=m.x+N.LW/2,cy=m.y+N.LH/2,dx=x-cx,dy=y-cy;if(MA.abs(dx)<N.LW/2-6&&MA.abs(dy)<N.LH/2-10)return 0;var k=MA.min((N.LW/2-14)/MA.max(1,MA.abs(dx)),(N.LH/2-64)/MA.max(1,MA.abs(dy)));put(g,punta(dir(MA.atan2(dy,dx),8),c),cx+dx*k,cy+dy*k);return 1}
function barra(g,x,y,w,k,c){px(g,x-w/2-1,y-1,w+2,5,K);px(g,x-w/2,y,w,3,"#2a2440");px(g,x-w/2,y,rd(w*cl(k,0,1)),3,c)}

/* ======================= 3 · ZONAS CON AVISO Y EMBESTIDA ======================= */
/* zona(S,{p:[polígono] | e:[x,y,r], w:aviso, dmg, src, fn, c}) : avisa, pega una vez y deja un destello corto */
function zona(S,o){o.t=0;o.w=o.w||.9;if((S.Z||(S.Z=[])).length>40)S.Z.shift();S.Z.push(o);return o}
function tkZ(S,dt,P){var L=S.Z;if(!L)return;for(var i=L.length-1;i>=0;i--){var z=L[i];z.t+=dt;if(!z.h&&z.t>=z.w){z.h=1;var d=z.p?dentro(z.p,P.x,P.y):enE(P,z.e[0],z.e[1],z.e[2]-1);if(d&&z.dmg)hitP(z.dmg,z.src||"un golpe");if(z.fn)z.fn(z,d);snd(z.s||"explosion",{gap:.1})}if(z.t>z.w+.22)L.splice(i,1)}}
function drZ(g,S,t){var L=S.Z;if(!L)return;for(var i=0;i<L.length;i++){var z=L[i];if(!z.h){if(z.p)avP(g,z.p,cl(z.t/z.w,0,1),t);else avE(g,z.e[0],z.e[1],z.e[2],cl(z.t/z.w,0,1),t)}else{g.globalAlpha=.75*(1-(z.t-z.w)/.22);if(z.p)pol(g,z.p,z.c||"#ffd9a0");else ell(g,z.e[0],z.e[1],z.e[2],z.e[2]*.6,z.c||"#ffd9a0");g.globalAlpha=1}}}
/* embestida en línea: aviso, carrera y qué pasa en el camino (o.paso devuelve 1 para cortar) */
function carga(e,S,o){var q=o.pt||pred(o.ad==null?.4:o.ad),c=S.c={o:o,t:0,a:o.a!=null?o.a:MA.atan2(q[1]-e.y,q[0]-e.x),w:o.w||.85,l:o.len||230,sp:o.sp||330,an:o.an||26,r:0,x:e.x,y:e.y};e.st="tele";snd("aviso",{gap:.1});
 manda(e,S,function(e,S,dt){var c=S.c;if(!c)return suelta(e,S);c.t+=dt;if(c.t<c.w){e.st="tele";c.x=e.x;c.y=e.y;return}if(!c.go){c.go=1;e.st="";snd("woosh")}
  var d=c.sp*dt,x0=e.x,y0=e.y,m=N.MAP.cur;e.dash=.14;e.x+=MA.cos(c.a)*d;e.y+=MA.sin(c.a)*d;c.r+=d;var mu=m&&m.box(e.x,e.y,5,3);if(mu){e.x=x0;e.y=y0}if(MA.random()<.6)G().spark(e.x-MA.cos(c.a)*20,e.y,o.pv||"#a89ac0",1);
  var z=o.paso&&o.paso(e,S,c);if(S.c!==c)return;if(z||mu||c.r>=c.l){suelta(e,S);if(z!==2&&o.fin)o.fin(e,S,mu?1:0)}},c.w+c.l/c.sp+1)}
function drC(g,S,e,t){var c=S.c;if(!c||c.go)return;var k=cl(c.t/c.w,0,1),p=franja(c.x,c.y,c.a,c.l,c.an);avP(g,p,k,t);var ca=MA.cos(c.a),sa=MA.sin(c.a),o=(t*60)%22;g.globalAlpha=.55+.4*k;for(var q=20+o;q<c.l-6;q+=22){var x=c.x+ca*q,y=c.y+sa*q;seg(g,x-ca*5-sa*5,y-sa*5+ca*5,x,y,"#ffd0d4",1);seg(g,x-ca*5+sa*5,y-sa*5-ca*5,x,y,"#ffd0d4",1)}g.globalAlpha=1}

/* ======================= 4 · MINIJEFES ======================= */
var F=PE.F;
function ley(id,line,ph){var d=D[id];if(!d)return;d.line=line;d.ph=ph}
function st(e){return e._pe||(e._pe={sd:7,F:{},L:0})}

/* ---------- MEGA EMBESTIDOR (Barrio): «Un, dos, tres, ¡calabaza!» · el semáforo manda ----------
   Verde: embiste. Ámbar: ve frenando. Rojo: si te mueves te levanta multa (embestida doble); si te quedas quieto se le ahoga el motor.
   Fase 2: el rojo solo cuenta si te paras en el paso de cebra. */
function semaforo(l,b){return spr("sem"+l+b,17,44,{p:"#4a4a68",c:"#2a2844",r:l==="r"?RJ:"#4a1420",a:l==="a"&&b?"#ffc62e":"#4a3412",v:l==="v"?VD:"#12402a",w:W},function(s){s.rect(7,24,3,17,"p",flat(2));s.rect(7,24,1,17,"p",flat(3),{on:1});s.rect(4,40,9,2.4,"p",flat(1));s.rect(3,1,11,24,"c",flat(2));s.rect(3,1,2,24,"c",flat(3),{on:1});[["r",5],["a",12.5],["v",20]].forEach(function(q){s.ell(8.5,q[1],3.2,3.2,q[0],flat(2));if(l===q[0])s.rect(7,q[1]-1.6,2,1.4,"w",flat(4),{on:1})})})}
F.megaEmb={ciclo:1,
 ini:function(e,S){S.lu="v";S.lt=3.4},fase:function(e,S){S.lu="v";S.lt=1.4;S.ze=null},
 tick:function(e,S,dt,R,P){if(e.tired>0)return;S.lt-=dt;var i,q;
  if(S.lu==="v"){if(S.lt<=0&&!S.ctrl&&quieto(e)){S.lu="a";S.lt=S.ph>1?1.6:1.15;manda(e,S,function(e){e.st="tele"},4);snd("trinquete");una("sem","¡Un, dos, tres… calabaza!","En ROJO no te muevas ni tantito");
    if(S.ph>1){var a=dado(S)*TAU;q=alcanza(P.x,P.y,MA.cos(a)*44,MA.sin(a)*32);S.ze={x:q[0],y:q[1]};una("zeb","Paso de cebra","Ahora hay que frenar parado en la cebra")}}}
  else if(S.lu==="a"){if(S.lt<=0){S.lu="r";S.lt=1.75;S.gr=.3;S.mv=0;snd("silbato");say(e,"¡Calabaza!")}}
  else{for(i=0;i<R.E.length;i++){q=R.E[i];if(q!==e&&!q.dead&&!q.boss)q.stun=MA.max(q.stun||0,.15)}
   S.gr-=dt;var mal=P.moving||S.ze&&!F.megaEmb.en(S,P);if(S.gr<=0&&mal)S.mv+=dt;
   if(S.mv>.13){S.lu="v";S.lt=5.2;S.ze=null;letra(P.x,P.y-40,"MULTA!",RJ);say(e,"¡Te pasaste el alto!");snd("silbato");suelta(e,S);var n=S.ph>1?2:1;(function va(k){carga(e,S,{w:.7,len:230,sp:360,fin:function(){if(k<n)BO.later(e,.15,function(){if(!e.dead&&!S.ctrl&&!(e.tired>0))va(k+1)})}})})(1)}
   else if(S.lt<=0){S.lu="v";S.lt=4.4;S.ze=null;cansa(e,2.8,"¡Bien frenado!","Se le ahogó el motor: pégale con todo")}}},
 en:function(S,P){return MA.abs(P.x-S.ze.x)<27&&MA.abs(P.y-S.ze.y)<16},
 piso:function(g,e,S,t){if(S.ze){var z=S.ze,b=S.lu==="r"&&MA.floor(t*8)%2;okP(g,caja(z.x,z.y,58,34),t,.16);for(var i=0;i<5;i++)px(g,z.x-25+i*11,z.y-13,6,26,b?VD:"#e8e4ff")}},
 ents:function(E,e,S,t){if(S.lu!=="v"||S.lt<1.2)E.push({y:e.y-1,vi:{pel:function(g){pie(g,semaforo(S.lu,MA.floor(t*9)%2),e.x+(e.x>R_().P.x?-1:1)*66,e.y+4)}}})},
 alto:function(g,e,S,t){var P=R_().P;if(S.lu==="a"&&!(e.tired>0))tip(g,S.ze?"A LA CEBRA Y QUIETO":"VE FRENANDO...",AM);else if(S.lu==="r")tip(g,"ALTO! NO TE MUEVAS",RJ);if(S.ze)guia(g,S.ze.x,S.ze.y,VD)}};
A.pEmbiste=function(e,o,lv){carga(e,st(e),{len:230});return{t:1.5}};
A.pClaxon=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";zona(S,{p:sector(e.x,e.y-6,132,.75,a-.42,a+.42),w:.9,dmg:e.dmg*.45,src:"el claxonazo",c:"#ffe9b0",s:"silbato",fn:function(z,d){e.st="";if(d)jala(MA.cos(a)*240,MA.sin(a)*200,.32)}});BO.later(e,1,function(){if(e.st==="tele"&&!S.ctrl)e.st=""});say(e,"¡Piii, piiii!");snd("aviso");return{t:2}};
ley("megaEmb",["¡Un, dos, tres… calabaza!","¡Ahora en la cebra, como Dios manda!"],[["pEmbiste","pClaxon"],["pEmbiste","pClaxon","pEmbiste"]]);

/* ---------- TORO MECÁNICO (Feria): corral de postes ----------
   Llévalo a que choque con un poste de madera: se atonta y suelta tuercas. Fase 2: las llantas lo REBOTAN hacia ti; busca la madera. */
function poste(k,r){return spr("pos"+k+r,23,38,k==="l"?{n:"#2a2640",r:"#d8283c",w:W}:{m:"#c07a3a",d:"#7a4426",a:"#ffc62e",w:W},function(s){if(r){if(k==="l"){s.ell(11,33,8,3,"n",flat(1))}else{s.poly([7,36,7,29,9,31,11,27,13,30,15,28,15,36],"d",flat(2))}return}
 if(k==="l"){for(var i=0;i<4;i++){s.ell(11.5,31-i*7,8.6,4.6,i%2?"r":"n",flat(2));s.ell(11.5,29.6-i*7,5.4,2,"n",flat(0),{on:1})}s.rect(4.6,21,2,3,"w",flat(3),{on:1});s.rect(4.6,7,2,3,"w",flat(3),{on:1})}
 else{s.rect(7,5,9,31,"m",flat(2));s.rect(7,5,2.4,31,"m",flat(3),{on:1});s.rect(13,5,3,31,"d",flat(2),{on:1});s.poly([6,6,8,2,15,2,17,6],"m",flat(3));s.rect(6,12,11,4,"a",flat(2));s.rect(6,25,11,4,"a",flat(2));s.rect(10,18,1,5,"d",flat(1),{on:1})}})}
function siembra(S,n,rx,ry,k){S.po=[];for(var i=0;i<n;i++){var a=i/n*TAU+.35+dado(S)*.3,q=alcanza(S.cx,S.cy,MA.cos(a)*rx,MA.sin(a)*ry);S.po.push({x:q[0],y:q[1],k:k&&i%2?"l":"m",ok:1,t:0})}}
F.toro={ciclo:1,ini:function(e,S){siembra(S,5,92,84,0)},fase:function(e,S){siembra(S,6,96,88,1);una("llan","¡Cambió el corral!","Las llantas lo rebotan hacia ti: hazlo chocar con la madera")},mueve:function(e,S){siembra(S,S.ph>1?6:5,94,86,S.ph>1)},
 tick:function(e,S,dt){S.po.forEach(function(p){if(!p.ok&&(p.t-=dt)<=0){p.ok=1;G().burst(p.x,p.y-10,"#c07a3a",6)}})},
 en:function(S,p){var c=S.c;if(!c||!p.ok)return 0;var dx=p.x-c.x,dy=p.y-c.y,al=dx*MA.cos(c.a)+dy*MA.sin(c.a),pe=MA.abs(-dx*MA.sin(c.a)+dy*MA.cos(c.a));return al>10&&al<c.l&&pe<24},
 piso:function(g,e,S,t){drC(g,S,e,t);S.po.forEach(function(p){if(!p.ok)return;som(g,p.x,p.y,10);var h=F.toro.en(S,p);if(h&&p.k==="m")okE(g,p.x,p.y,18,t,.3);else if(p.k==="m")aro(g,p.x,p.y,14,"#1f8a50",1)})},
 ents:function(E,e,S){S.po.forEach(function(p){E.push({y:p.y,vi:{pel:function(g){pie(g,poste(p.k,p.ok?0:1),p.x,p.y)}}})})},
 alto:function(g,e,S,t){S.po.forEach(function(p){if(p.ok&&p.k==="m"&&F.toro.en(S,p))flecha(g,p.x,p.y-42,VD,t)});if(S.c&&!S.c.go)tip(g,S.ph>1?"QUE CHOQUE CON MADERA":"QUE CHOQUE CON EL POSTE",VD)}};
A.pToro=function(e,o,lv){var S=st(e);function va(k,w){carga(e,S,{w:w,len:280,sp:350,ad:.25,paso:function(e,S,c){for(var i=0;i<S.po.length;i++){var p=S.po[i];if(!p.ok||hyp(p.x-e.x,(p.y-e.y)*1.2)>25)continue;if(p.k==="l"){if(k>2){p.ok=0;p.t=8;return 0}p.ok=0;p.t=9;snd("rebote");G().burst(p.x,p.y-12,"#d8283c",12);letra(p.x,p.y-40,"BOING!",AM);va(k+1,.62);return 1}
   p.ok=0;p.t=10;G().burst(p.x,p.y-14,"#c07a3a",22);snd("rompe");golpe(e,.05);if(e.dead)return 2;for(var j=0;j<5;j++)G().drop("chip",p.x+rnd(-26,26),p.y+rnd(-16,16),1);cansa(e,3.1,"¡Se estrelló!","Quedó mareado y tiró tuercas: pégale");return 2}return 0},fin:function(e,S,mu){if(mu){golpe(e,.03);cansa(e,2.4,"¡Contra la pared!","También sirve: pégale")}else if(k===1&&lv>1)BO.later(e,.12,function(){if(!e.dead&&!S.ctrl&&!(e.tired>0))va(2,.6)})}})}
 va(1,1);una("toro","¡Al corral!","Ponte de modo que el toro choque con un poste");say(e,"¡Muuuu-ecánico!");return{t:1.8}};
A.pCoces=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x),n=lv>1?3:2;e.st="tele";for(var i=0;i<n;i++)zona(S,{e:[e.x+MA.cos(a)*(38+i*36),e.y+MA.sin(a)*(32+i*30),20],w:.85+i*.28,dmg:e.dmg*.8,src:"una coz",s:"golpe",fn:function(z){G().shake(3);G().burst(z.e[0],z.e[1],"#c89a6a",8)}});BO.later(e,1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.8+n*.2}};
ley("toro",["¡Muuuu-ecánico!","¡Ahora sí, rodeo de a de veras!"],[["pToro","pCoces"],["pToro",{a:"espiral",s:"tuerca",c:"#c8d0e8",arms:2,dur:2},"pToro","pCoces"]]);

/* ---------- GELATÓN (Tianguis): se rebana ----------
   Se parte en cubos que corren sueltos; revienta los que puedas antes de que se vuelvan a cuajar. Sus charcos te hacen rebotar (te salvan).
   Fase 2: un cubo es de rompope: si regresa, lo cura; si lo truenas, queda batido. */
function gelcubo(s,f,tl,oro){var q=[0,1,2,1][f%4];s.poly([3-q*.4,20,4,7+q,9,4+q,18,4+q,21,8+q,22+q*.4,20],oro?"#ffc62e":"#22c890",flat(2));s.poly([15,5+q,18,4+q,21,8+q,22,20,16,20],oro?"#c8761a":"#0f7a62",flat(2),{on:1});s.poly([5,9+q,8,6+q,13,6+q,8,9+q],"#ffffff",flat(3),{on:1});s.rect(8,11+q*.5,2,3,K,null,{fx:1});s.rect(14,11+q*.5,2,3,K,null,{fx:1});s.rect(8,11+q*.5,1,1,W,null,{fx:1});s.rect(14,11+q*.5,1,1,W,null,{fx:1});if(tl)s.rect(10,15,4,2,K,null,{fx:1});else s.rect(10,16,4,1,K,null,{fx:1})}
function alta(id,n,d,w,h,es,dr){N.EST[id]=es;EN.E[id]={n:n,beh:d,tipo:"Esbirro",w:w,h:h,pal:{},draw:dr}}
alta("gelcubo","Cubo de gelatina","Un pedazo de Gelatón: truénalo antes de que se vuelva a cuajar.",25,22,[30,34,8,10,1,"p_cubo"],function(s,f,tl){gelcubo(s,f,tl==="tele",0)});
alta("gelrompope","Cubo de rompope","El pedazo dorado de Gelatón: si regresa, lo cura.",25,22,[30,40,8,10,2,"p_cubo"],function(s,f,tl){gelcubo(s,f,tl==="tele",1)});
F.gelaton={ciclo:1,ini:function(e,S){S.pa=[]},fase:function(e,S){S.par=null;F.gelaton.cubos().forEach(function(c){c.dead=1;G().burst(c.x,c.y-8,"#22c890",6)})},
 cubos:function(){return vivos("gelcubo").concat(vivos("gelrompope"))},
 parte:function(e,S,t0){S.par={t:t0||0,v:0,x:e.x,y:e.y,sal:0};S.esc=1;
  manda(e,S,function(e,S,dt){var q=S.par,R=R_();if(!q)return suelta(e,S);q.t+=dt;if(q.t<.7){e.st="tele";return}
   if(!q.sal){q.sal=1;e.st="";snd("rompe");G().burst(e.x,e.y-24,"#22c890",26);if(!R.mirror){var n=S.ph>1?5:4,hp=e.max*.021;for(var i=0;i<n;i++){var a=i/n*TAU+.5,oro=S.ph>1&&i===0;nace(oro?"gelrompope":"gelcubo",e.x+MA.cos(a)*46,e.y+MA.sin(a)*36,{hp:hp*(oro?1.4:1),max:hp*(oro?1.4:1)})}}q.v=F.gelaton.cubos().length;q.oro=vivos("gelrompope").length}
   esconde(e,S);S.fix=[q.x,q.y];var L=F.gelaton.cubos(),o=vivos("gelrompope").length;
   if(L.length<q.v&&q.t<7){golpe(e,.022*(q.v-L.length));if(e.dead)return}if(q.oro&&!o){q.oro=0;q.tr=1;letra(q.x,q.y-30,"ROMPOPE BATIDO!","#ffd23c")}q.v=L.length;
   if(q.t>5.9)L.forEach(function(c){var dx=q.x-c.x,dy=q.y-c.y,l=hyp(dx,dy)||1;c.x+=dx/l*MA.min(l,120*dt);c.y+=dy/l*MA.min(l,120*dt)});
   if(q.t>7.1||q.t>1.3&&!L.length){var k=L.length,cu=0;L.forEach(function(c){cu+=c.t==="gelrompope"?.06:.012;c.dead=1;G().burst(c.x,c.y-8,"#22c890",6)});S.par=null;aparece(e,S,q.x,q.y);suelta(e,S);snd("sube");if(k){if(!R.mirror){e.hp=MA.min(e.max,e.hp+e.max*cu);S.hp=e.hp}letra(q.x,q.y-70,"SE CUAJO",RJ);G().boom(q.x,q.y,40,e.dmg*.8,true)}if(!k||q.tr)cansa(e,3.2,"¡Gelatina batida!","No pudo cuajar: pégale")}},10)},
 tick:function(e,S,dt,R,P){if(R.mirror&&!S.ctrl&&!S.par&&F.gelaton.cubos().length>=3&&!(e.tired>0))F.gelaton.parte(e,S,.65);
  for(var i=S.pa.length-1;i>=0;i--){var a=S.pa[i];a.t-=dt;a.b=MA.max(0,(a.b||0)-dt);if(a.t<=0){S.pa.splice(i,1);continue}if(!(S.boT>0)&&!P.pull&&enE(P,a.x,a.y,a.r)&&P.moving){S.boT=.7;a.b=.3;P.inv=MA.max(P.inv,.34);jala(P.mx*250,P.my*210,.34);letra(P.x,P.y-36,"BOING!",CI);snd("rebote")}}S.boT=(S.boT||0)-dt},
 piso:function(g,e,S,t){S.pa.forEach(function(a){var z=a.b>0?2:0,k=a.t<1&&MA.floor(t*10)%2?.4:1;g.globalAlpha=k;ell(g,a.x,a.y+1,a.r+1+z,(a.r+1)*.6-z,K);ell(g,a.x,a.y,a.r+z,a.r*.6-z,"#0f7a62");ell(g,a.x,a.y-1,a.r-3,a.r*.6-3,"#22c890");px(g,a.x-a.r*.5,a.y-a.r*.3,7,1,"#c8ffe8");aro(g,a.x,a.y,a.r*(.3+.5*((t*1.2)%1)),"#7affd0",1);g.globalAlpha=1});
  var q=S.par;if(q&&q.t>5.9)avE(g,q.x,q.y,40,(q.t-5.9)/1.2,t)},
 alto:function(g,e,S,t){var q=S.par;if(!q||!q.sal)return;tip(g,"TRUENA LOS CUBOS "+MA.max(0,MA.ceil(7-q.t)),VD);F.gelaton.cubos().forEach(function(c){var o=c.t==="gelrompope";if(!guia(g,c.x,c.y-10,o?"#ffc62e":VD))flecha(g,c.x,c.y-28,o?"#ffc62e":VD,t+c.x)})}};
A.pParte=function(e,o,lv){var S=st(e);if(R_().mirror)return{t:.6};S.par=null;F.gelaton.parte(e,S,0);S.esc=0;una("gel","¡Se rebanó!","Truena los cubos antes de que se vuelva a cuajar");say(e,"¡Glorp, glorp, glorp!");snd("aviso");return{t:1.6}};
A.pBrinco=function(e,o,lv){var S=st(e),q=pred(.8),z=libre(q[0],q[1]);e.st="tele";zona(S,{e:[z[0],z[1],42],w:1.05,dmg:e.dmg,src:"el sentón",c:"#c8ffe8",fn:function(){if(e.dead||S.par)return;e.st="";e.hide=0;e.x=z[0];e.y=z[1];G().shake(4);G().burst(z[0],z[1],"#22c890",20);S.pa.push({x:z[0]-34,y:z[1]+6,r:17,t:11},{x:z[0]+34,y:z[1]+6,r:17,t:11});while(S.pa.length>5)S.pa.shift();una("boing","Gelatina en el piso","Písala corriendo: te avienta y te salva")}});BO.later(e,.42,function(){if(!S.par&&!(e.tired>0))e.hide=.6});BO.later(e,1.5,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:2.2}};
ley("gelaton",["¡Glorp!","¡Con rompope sabe mejor!"],[["pBrinco","pParte",{a:"rebote",s:"burbuja",c:"#3dffb0",n:4}],["pParte","pBrinco","pBrinco",{a:"rebote",s:"burbuja",c:"#3dffb0",n:6}]]);

/* ---------- REINA ZUMBI (Azoteas): el enjambre es su escudo y siempre voltea hacia ti ----------
   Gira más rápido que las abejas y pégale por donde quedó pelona. Cuando avienta el enjambre como lanza, se queda sin escudo.
   Fase 2: las abejas hacen corona con un solo hueco que da vueltas. */
function abeja(f){return spr("abj"+f%2,13,11,{a:"#ffc62e",k:"#241a30",w:"#d8f4ff"},function(s){s.ell(6.5,6.6,4,2.6,"a",flat(2));s.rect(5.6,4,1.4,5,"k",flat(1),{on:1});s.rect(8.4,4.6,1.2,4,"k",flat(1),{on:1});if(f%2)s.poly([5,4.4,3,1,7,2.4],"w",flat(3));else s.poly([5,4.4,7.6,.8,8,3.4],"w",flat(3))})}
F.reina={ciclo:1,ini:function(e,S){S.a=0;S.va=.95},fase:function(e,S){S.cor=1;S.lan=null;una("coro","¡Corona de abejas!","Solo hay un hueco y da vueltas: pégale por ahí")},
 cubre:function(e,S,a){if(S.lan&&S.lan.t>S.lan.w)return 0;return S.cor?MA.abs(dif(a,S.a))>.62:MA.abs(dif(a,S.a))<1.12},
 esc:function(e,S,v){var P=R_().P,a=MA.atan2((P.y-e.y+8)*1.4,P.x-e.x);if(e.tired>0)return v;if(!F.reina.cubre(e,S,a))return v*1.45;if(!(S.no>0)){S.no=.5;G().spark(e.x+MA.cos(a)*30,e.y-24+MA.sin(a)*22,"#ffc62e",4)}return v*.22},
 tick:function(e,S,dt,R,P){S.no=(S.no||0)-dt;if(S.cor){S.vt=(S.vt||4)-dt;if(S.vt<=0){S.vt=4.5;S.va*=-1}S.a+=S.va*dt}else{var a=MA.atan2((P.y-e.y+8)*1.4,P.x-e.x),d=dif(a,S.a);S.a+=cl(d,-1.25*dt,1.25*dt)}
  var l=S.lan;if(l){l.t+=dt;var k=(l.t-l.w)/l.d;if(k>=1){S.lan=null;return}if(k>0){if(e.st==="tele")e.st="";var r=MA.sin(k*MA.PI)*l.l;l.r=r;l.a.forEach(function(a){var x=l.x+MA.cos(a)*r,y=l.y+MA.sin(a)*r;if(hyp(P.x-x,P.y-8-y)<15)hitP(e.dmg*.8,"el enjambre")})}}},
 piso:function(g,e,S,t){if(e.tired>0)return;var l=S.lan,i;if(l&&l.t<l.w){l.a.forEach(function(a){avP(g,franja(l.x,l.y,a,l.l+12,28),l.t/l.w,t)});return}if(l)return;var a0=S.cor?S.a-.62:S.a+1.12,a1=S.cor?S.a+.62:S.a+TAU-1.12;g.globalAlpha=.3;pol(g,sector(e.x,e.y+2,62,.7,a0,a1,30),VD);g.globalAlpha=1;borde(g,sector(e.x,e.y+2,62,.7,a0,a1,30),VD,1,6,MA.floor(t*8))},
 alto:function(g,e,S,t){if(e.tired>0||e.dead)return;var l=S.lan,i,a,x,y,n=20;if(l&&l.t>l.w){l.a.forEach(function(b,j){for(i=0;i<n/l.a.length;i++){a=i*2.4+t*9;put(g,abeja(MA.floor(t*18+i)),l.x+MA.cos(b)*l.r+MA.cos(a)*(4+i%4*3),l.y+MA.sin(b)*l.r+MA.sin(a*1.3)*(3+i%3*3))}});tip(g,"QUEDO SIN ESCUDO!",VD);return}
  for(i=0;i<n;i++){var u=(i+.5)/n;a=S.cor?S.a+.7+u*(TAU-1.4):S.a-1.05+u*2.1;var r=46+(i%3)*5+MA.sin(t*7+i)*2;x=e.x+MA.cos(a)*r;y=e.y-20+MA.sin(a)*r*.72;put(g,abeja(MA.floor(t*18+i)),x,y)}}};
A.pLanza=function(e,o,lv){var S=st(e),P=R_().P,y=e.y-12,a=MA.atan2(P.y-8-y,P.x-e.x);e.st="tele";S.lan={t:0,w:.95,d:lv>1?2.1:1.9,l:175,x:e.x,y:y,r:0,a:lv>1?[a-.34,a+.34]:[a]};una("lanza","¡Ahí va el enjambre!","Esquívalo: la reina se queda sin escudo hasta que regrese");say(e,"¡Mis hijos, a él!");snd("aviso");return{t:3.2}};
A.pMiel=function(e,o,lv){return A.zonas(e,{n:2+lv,r:24,c:"#e8901a",dmg:0,slow:1,dur:6},lv)};
ley("reina",["¡Mis hijos me cuidan!","¡Coronen a su reina!"],[["pLanza","pMiel",{a:"abanico",c:"#ffc62e",n:5,vol:2}],["pLanza",{a:"espiral",c:"#ffc62e",arms:2,dur:2},"pMiel"]]);

/* ---------- CUBO FORTALEZA (Metro): inserte boleto ----------
   Blindado: casi no le entra nada. Junta boletos del piso y mételos en su ranura para que abra. Fase 2: hay boletos falsos (parpadean) y le salen torniquetes. */
function boleto(f,fa){return spr("bol"+f+fa,19,15,{o:fa?"#d83a5a":"#ffb02e",w:"#fff2d0",k:"#5a2a14"},function(s){var P=giro(9.5,7.5,[-.2,0,.2,0][f%4]);s.poly(P([-7,-4,7,-4,7,4,-7,4]),"o",flat(2));s.poly(P([-5.4,-2.6,5.4,-2.6,5.4,2.6,-5.4,2.6]),"w",flat(3),{on:1});s.poly(P([-3.4,-1,3.4,-1,3.4,1,-3.4,1]),fa?"o":"k",flat(2),{on:1})})}
F.fortaleza={ciclo:1,nec:function(S){return S.ph>1?3:2},
 ini:function(e,S){S.n=0;S.trae=0;S.br=0;F.fortaleza.rep(e,S)},fase:function(e,S){S.n=0;S.trae=0;S.brT=1.4;F.fortaleza.rep(e,S);una("falso","¡Ojo: boletos falsos!","Los falsos parpadean en rojo. Y cuida los torniquetes")},mueve:function(e,S){F.fortaleza.rep(e,S)},
 rep:function(e,S){S.bo=[];var n=S.ph>1?6:4,o=dado(S)*TAU;for(var i=0;i<n;i++){var a=o+i/n*TAU,q=alcanza(S.cx,S.cy,MA.cos(a)*88,MA.sin(a)*92);S.bo.push({x:q[0],y:q[1],fa:S.ph>1&&i%2?1:0,i:i})}},
 esc:function(e,S,v){if(e.tired>0)return v*1.1;if(!(S.no>0)){S.no=1.1;letra(e.x+rnd(-10,10),e.y-e.h+4,"BLINDADO","#8ff0ff")}return v*.18},
 tick:function(e,S,dt,R,P){S.no=(S.no||0)-dt;if(e.tired>0){S.ab=1;return}if(S.ab){S.ab=0;S.n=0;F.fortaleza.rep(e,S);say(e,"Servicio cerrado.")}
  if(!S.trae)for(var i=0;i<S.bo.length;i++){var b=S.bo[i];if(hyp(P.x-b.x,P.y-b.y)<15){S.trae=b.fa?2:1;S.bo.splice(i,1);snd("moneda");letra(P.x,P.y-40,"BOLETO!",VD);break}}
  else if(hyp(P.x-e.x,(P.y-e.y-38)*1.1)<21){if(S.trae===2){letra(P.x,P.y-40,"FALSO!",RJ);snd("no");jala(0,220,.3);hitP(e.dmg*.4,"un boleto falso")}else{S.n++;snd("confirmar");G().burst(e.x,e.y+4,VD,14);letra(e.x,e.y-e.h-4,S.n+"/"+F.fortaleza.nec(S),VD);if(S.n>=F.fortaleza.nec(S)){S.trae=0;golpe(e,.03);cansa(e,4.6,"¡Pase usted!","Se abrió la fortaleza: pégale")}}S.trae=0;if(!S.bo.some(function(q){return!q.fa})&&S.n<F.fortaleza.nec(S))F.fortaleza.rep(e,S)}
  if(S.ph>1){if(S.brT>0)S.brT-=dt;else{S.br+=.8*dt;S.bc=(S.bc||0)-dt;for(var k=0;k<2;k++){var a=S.br+k*MA.PI;if(S.bc<=0&&segD(P.x,P.y,e.x,e.y,e.x+MA.cos(a)*84,e.y+MA.sin(a)*60)<7){S.bc=1;if(hitP(e.dmg*.5,"el torniquete"))jala((P.x-e.x)*3,(P.y-e.y)*3,.25)}}}}},
 piso:function(g,e,S,t){if(e.tired>0||e.dead)return;if(S.trae)okE(g,e.x,e.y+38,19,t,.4);if(S.ph>1)for(var k=0;k<2;k++){var a=S.br+k*MA.PI,x=e.x+MA.cos(a)*84,y=e.y+MA.sin(a)*60;if(S.brT>0)seg(g,e.x,e.y,x,y,MA.floor(t*10)%2?RJ:"#ffffff",2,8);else{seg(g,e.x,e.y+1,x,y+1,K,8);seg(g,e.x,e.y,x,y,"#8a94b8",6);seg(g,e.x,e.y-1,x,y-1,RJ,2,12)}}
  S.bo.forEach(function(b){if(!b.fa)okE(g,b.x,b.y+2,13,t+b.i,.22)})},
 ents:function(E,e,S,t){S.bo.forEach(function(b){E.push({y:b.y,vi:{pel:function(g){var gl=b.fa&&MA.floor(t*8+b.i)%5===0;put(g,boleto(MA.floor(t*5+b.i)%4,gl?1:0),b.x+(gl?1:0),b.y-6+rd(MA.sin(t*4+b.i)*2))}}})})},
 alto:function(g,e,S,t){if(e.tired>0||e.dead)return;var P=R_().P,n=F.fortaleza.nec(S),i;for(i=0;i<n;i++){px(g,e.x-n*4+i*8,e.y-e.h-12,6,6,K);px(g,e.x-n*4+1+i*8,e.y-e.h-11,4,4,i<S.n?VD:"#8a1a2a")}
  if(S.trae){put(g,boleto(1,0),P.x,P.y-46);flecha(g,e.x,e.y+22,VD,t);tip(g,"METELO EN LA RANURA",VD);guia(g,e.x,e.y+38,VD)}else{if(S.t<14)tip(g,"JUNTA UN BOLETO",VD);S.bo.forEach(function(b){if(!b.fa)guia(g,b.x,b.y,VD)})}}};
A.pSello=function(e,o,lv){var S=st(e),P=R_().P;e.st="tele";for(var i=0;i<2+lv;i++)zona(S,{e:[P.x+(i?rnd(-60,60):0),P.y+(i?rnd(-46,46):0),21],w:.9+i*.3,dmg:e.dmg*.8,src:"un sello",s:"golpe",fn:function(z){G().shake(2);letra(z.e[0],z.e[1]-6,"CANCELADO",RJ)}});BO.later(e,1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:2+lv*.3}};
ley("fortaleza",["Inserte boleto.","Boleto no válido. Torniquetes activos."],[[{a:"abanico",s:"boleto",c:"#ffb02e",n:5,vol:2},"pSello"],["pSello",{a:"abanico",s:"boleto",c:"#ffb02e",n:7,vol:2},{a:"anillos",s:"boleto",c:"#ffb02e",c2:"#ffb02e",n:12,w:1}]]);

/* ---------- VENTANOTA DE ERROR (La Nube): ciérralas pisando la X ----------
   Cada ventana que se queda abierta truena. Cerrar todas la traba. Fase 2: pregunta «¿SEGURO?»; SÍ la cierra, NO abre otra y las opciones se cambian de lado. */
F.ventanota={ciclo:1,ini:function(e,S){S.ve=[]},fase:function(e,S){S.ve=[];una("seg","¿Seguro que quieres cerrar?","Ahora pisa SÍ. Si pisas NO, se abre otra")},
 /* la X y las opciones siempre quedan donde se puede llegar caminando */
 cabe:function(x,y){var m=N.MAP.cur,P=R_().P;return!m||m.free(x+27,y-19)&&m.free(x-18,y+14)&&m.free(x+18,y+14)&&(!N.MAP.clear||N.MAP.clear(P.x,P.y,x+27,y-19)&&N.MAP.clear(P.x,P.y,x-18,y+14))&&!S0ve(x,y)},
 abre:function(S,x,y){if(S.ve.length>5)return;var R=R_(),m=R.cam,P=R.P,q=[x,y],i,a;for(i=0;i<16&&!F.ventanota.cabe(q[0],q[1]);i++){a=i*2.4;q=[P.x+MA.cos(a)*(48+i*3),P.y+MA.sin(a)*(46+i*3)]}if(i>15&&S.ve.length)return;q[0]=cl(q[0],m.x+40,m.x+N.LW-40);S.ve.push({x:rd(q[0]),y:rd(q[1]),t:0,d:8,w:72,h:52,no:dado(S)<.5?1:0,cd:.8})},
 tick:function(e,S,dt,R,P){for(var i=S.ve.length-1;i>=0;i--){var v=S.ve[i];v.t+=dt;v.cd-=dt;var bot=v.y+v.h/2,xx=v.x+v.w/2-9,xy=v.y-v.h/2+7;
   if(v.t>=v.d){S.ve.splice(i,1);S.tr=1;G().shake(3);snd("ekisde",{gap:.1});G().burst(v.x,v.y,RJ,14);if(dentro(caja(v.x,v.y,v.w,v.h),P.x,P.y))hitP(e.dmg*.9,"una ventana de error");for(var j=0;j<6;j++)BO.bul(v.x,v.y,j/6*TAU,54,{c:"#3a7bff",s:"data",dmg:e.dmg*.4,life:2});continue}
   if(v.t<.6||v.cd>0)continue;
   if(!v.co&&hyp(P.x-xx,P.y-xy)<13){if(S.ph>1){v.co=1;v.cd=.55;v.t=MA.min(v.t,v.d-2.6);snd("mover");continue}F.ventanota.cierra(e,S,i);continue}
   if(v.co){var s=P.y>v.y+4&&P.y<bot+5?(P.x<v.x-4&&P.x>v.x-v.w/2-3?0:P.x>v.x+4&&P.x<v.x+v.w/2+3?1:-1):-1;if(s<0)continue;if(s===(v.no?1:0)){F.ventanota.cierra(e,S,i)}else{v.cd=.9;v.no=v.no?0:1;v.t=MA.min(v.t,v.d-2.6);letra(P.x,P.y-40,"DUPLICADA!",RJ);snd("no");F.ventanota.abre(S,v.x+(v.x>P.x?-1:1)*66,v.y+40)}}}
  if(S.lote&&!S.ve.length){S.lote=0;if(!S.tr)cansa(e,3.2,"¡Se trabó el sistema!","Cerraste todas: pégale")}},
 cierra:function(e,S,i){var v=S.ve[i];S.ve.splice(i,1);snd("confirmar");G().burst(v.x,v.y,CI,14);letra(v.x,v.y-10,"CERRADA",VD);golpe(e,.022)},
 piso:function(g,e,S,t){S.ve.forEach(function(v){var k=cl(v.t/.45,0,1),w=rd(v.w*k/2)*2,h=rd(v.h*k/2)*2,x=v.x-w/2,y=v.y-h/2,ur=v.t>v.d-1.6,bl=ur&&MA.floor(t*10)%2;px(g,x-2,y-2,w+4,h+4,K);px(g,x,y,w,h,bl?"#5a1420":"#1a2450");px(g,x,y,w,13,ur?RJ:"#3a62ff");px(g,x,y,w,1,ur?"#ffb0b8":"#a8c0ff");if(k<1)return;
   if(ur)borde(g,caja(v.x,v.y,v.w+2,v.h+2),bl?"#ffffff":RJ,2);ST.txt(g,"ERROR",x+4,y+4,W);var xx=v.x+v.w/2-15;if(!v.co){px(g,xx,y+1,14,12,bl?W:VD);seg(g,xx+4,y+4,xx+10,y+10,K,2);seg(g,xx+10,y+4,xx+4,y+10,K,2)}
   if(v.co){ST.txt(g,"SEGURO?",v.x-14,y+17,"#ffd23c");[-1,1].forEach(function(s){var si=(s>0)===!!v.no,bx=v.x+(s<0?-33:3);px(g,bx,v.y+4,30,19,K);px(g,bx+1,v.y+5,28,17,si?"#1f8a50":"#8a1a2a");px(g,bx+1,v.y+5,28,2,si?VD:RJ);ST.txt(g,si?"SI":"NO",bx+11,v.y+12,W)})}
   else{var bw=v.w-16;px(g,v.x-bw/2,v.y+15,bw,4,K);px(g,v.x-bw/2,v.y+15,rd(bw*cl(v.t/v.d,0,1)),4,ur?RJ:"#ffb02e");g.fillStyle="#ffd23c";for(var j=0;j<9;j++)g.fillRect(rd(v.x)-20-MA.floor(j/2),y+18+j,1+MA.floor(j/2)*2,1);px(g,v.x-20,y+21,1,3,K);px(g,v.x-20,y+25,1,1,K);px(g,v.x-10,y+19,28,1,"#8a9ad8");px(g,v.x-10,y+23,22,1,"#8a9ad8")}})},
 alto:function(g,e,S,t){if(!S.ve.length)return;var c=S.ve.some(function(v){return v.co});tip(g,c?"PISA EL SI":"CIERRALAS: PISA LA X",VD);S.ve.forEach(function(v){if(v.t<.5)return;if(!guia(g,v.x,v.y,VD)&&!v.co)flecha(g,v.x+v.w/2-9,v.y-v.h/2-6,VD,t)})}};
A.pVentanas=function(e,o,lv){var S=st(e),P=R_().P,m=[[-62,-52],[60,-14],[-34,58]];S.ve=[];m.forEach(function(q){F.ventanota.abre(S,P.x+q[0]+(dado(S)-.5)*16,P.y+q[1]+(dado(S)-.5)*14)});S.lote=1;S.tr=0;una("ven","¡Ventanas de error!","Pisa la X de cada una antes de que truenen");say(e,"¿Seguro que quieres salir?");snd("aviso");return{t:5.4}};
function S0ve(x,y){return PE.L.some(function(q){return q.S.ve&&q.S.ve.some&&q.S.ve.some(function(v){return MA.abs(v.x-x)<74&&MA.abs(v.y-y)<56})})}
function manita(){return spr("cursor",19,25,{w:"#f4f8ff",g:"#8a94c0"},function(s){s.poly([2,1.4,2,19,6.4,15.4,9.4,22.4,13,21,10,14.2,15.6,14.2],"w",flat(2));s.poly([10,14.2,15.6,14.2,2,1.4,9,11.4],"g",flat(2),{on:1})})}
A.pClic=function(e,o,lv){var S=st(e),n=2+lv;e.st="tele";for(var i=0;i<n;i++)(function(i){BO.later(e,i*.5,function(){if(e.dead||e.tired>0)return;var q=pred(.55);zona(S,{e:[q[0],q[1],23],cu:1,w:.85,dmg:e.dmg*.8,src:"un clic",s:"boton",c:"#c8e0ff",fn:function(z){letra(z.e[0],z.e[1]-8,"CLIC","#8ff0ff");G().shake(2)}})})})(i);BO.later(e,.8,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.6+n*.5}};
ley("ventanota",["¿Seguro que quieres salir?","¿Seguro, seguro que quieres cerrar?"],[["pVentanas","pClic",{a:"abanico",s:"data",c:"#3a7bff",n:5,vol:2}],["pVentanas","pClic",{a:"espiral",s:"data",c:"#3a7bff",arms:2,dur:2}]]);

/* ---------- ALEBRIJE (Panteón): párate en SU color ----------
   Pinta el piso de tres colores y él se pone de uno: los otros dos truenan. Cada color trae su dibujo, por si no los distingues.
   Fase 2: te enseña la secuencia una sola vez y luego hay que recordarla. */
var CO=[["#ff4fd8","#7a1a68"],["#2cd8f0","#125a7a"],["#ffc62e","#7a4a12"]];
function glifo(i){return spr("gl"+i,17,17,{c:CO[i][0],w:W},function(s){if(i===0){for(var j=0;j<5;j++)s.ell(8.5+MA.cos(j/5*TAU-1.57)*4.2,8.5+MA.sin(j/5*TAU-1.57)*4.2,2.5,2.5,"c",flat(2));s.ell(8.5,8.5,2,2,"w",flat(3),{on:1})}else if(i===1){s.poly([8.5,1.6,14,9,11.8,14.4,5.2,14.4,3,9],"c",flat(2));s.rect(6,9,2,3,"w",flat(3),{on:1})}else{s.poly([8.5,1,10.6,6,15.6,6.4,11.8,9.8,13,15,8.5,12.2,4,15,5.2,9.8,1.4,6.4,6.4,6],"c",flat(2));s.rect(7.4,6,2,2,"w",flat(3),{on:1})}})}
var CW=44,CH2=34;
F.alebrije={ciclo:1,fase:function(e,S){S.co=null;una("mem","¡De memoria!","Te enseña tres colores una vez: apréndetelos"),0},
 col:function(i,j){return((i+2*j)%3+3)%3},
 pinta:function(e,S,lv){var P=R_().P,R=R_(),n=3,q=S.co={t:0,i:0,s:[],me:lv>1,ok:1,x0:rd(P.x)-CW*3.5,y0:rd(P.y)-CH2*3.5,u:0};for(var i=0;i<n;i++){var c=MA.floor(dado(S)*3);if(i&&c===q.s[i-1])c=(c+1)%3;q.s.push(c)}q.f=q.me?"ver":"ya";q.d=q.me?.8:1.75;
  manda(e,S,function(e,S,dt){var q=S.co,P=R_().P;if(!q)return suelta(e,S);q.t+=dt;e.st=q.f==="ya"?"tele":"";if(q.t<q.d)return;q.t=0;
   if(q.f==="ver"){q.i++;snd("chip",{pitch:1+q.i*.2,gap:0});if(q.i>=q.s.length){q.i=0;q.f="ya";q.d=1.5;letra(e.x,e.y-e.h,"AHORA TU",W)}return}
   if(q.f==="ya"){var i=MA.floor((P.x-q.x0)/CW),j=MA.floor((P.y-q.y0)/CH2),fu=i<0||j<0||i>6||j>6;q.f="bum";q.d=.3;G().shake(4);snd("explosion");if(fu||F.alebrije.col(i,j)!==q.s[q.i]){if(hitP(e.dmg*.9,"los colores"))q.ok=0;else q.ok=0;letra(P.x,P.y-42,"COLOR EQUIVOCADO",RJ)}else{letra(P.x,P.y-42,"BIEN!",VD);snd("gema")}return}
   q.i++;if(q.i<q.s.length){q.f="ya";q.d=q.me?1.4:1.6;return}S.co=null;suelta(e,S);if(q.ok)cansa(e,3.2,"¡Se despintó!","Acertaste todos los colores: pégale");else e.pt=1.4},14)},
 tick:function(e,S){if(e.tired>0)S.co=null},
 piso:function(g,e,S,t){var q=S.co;if(!q||e.trans>0)return;var c=R_().cam,ya=q.f==="ya",bum=q.f==="bum",me=q.s[q.i],k=q.t/q.d,fl=MA.floor(t*12)%2,ro=ya&&(!q.me||k>.72);
  for(var i=0;i<7;i++)for(var j=0;j<7;j++){var x=q.x0+i*CW,y=q.y0+j*CH2;if(x>c.x+N.LW||y>c.y+N.LH||x+CW<c.x||y+CH2<c.y)continue;var o=F.alebrije.col(i,j),b=o===me;px(g,x+1,y+1,CW-2,CH2-2,K);g.globalAlpha=bum&&!b?1:.8;px(g,x+2,y+2,CW-4,CH2-4,bum&&!b?(q.t<.12?"#fff0d0":RJ):CO[o][1]);g.globalAlpha=1;px(g,x+2,y+2,CW-4,2,CO[o][0]);put(g,glifo(o),x+CW/2,y+CH2/2+1);
   if(ro&&!b){g.globalAlpha=.2+.4*k;px(g,x+2,y+2,CW-4,CH2-4,RJ);g.globalAlpha=1;var B=fl&&k>.7?W:RJ;px(g,x+2,y+2,CW-4,2,B);px(g,x+2,y+CH2-4,CW-4,2,B);px(g,x+2,y+2,2,CH2-4,B);px(g,x+CW-4,y+2,2,CH2-4,B)}
   else if(ro&&b){px(g,x+2,y+2,CW-4,1,W);px(g,x+2,y+CH2-3,CW-4,1,W);px(g,x+2,y+2,1,CH2-4,W);px(g,x+CW-3,y+2,1,CH2-4,W)}}},
 alto:function(g,e,S,t){var q=S.co;if(!q)return;var P=R_().P,c=q.s[q.i],v=q.f==="ver"&&q.t>.1||q.f==="ya"&&!q.me;function globo(x,y){px(g,x-12,y-12,24,24,K);px(g,x-11,y-11,22,22,CO[c][1]);px(g,x-11,y-11,22,2,CO[c][0]);put(g,glifo(c),x,y+1)}
  if(v){globo(e.x,e.y-e.h-18);globo(P.x,P.y-74)}else if(q.f==="ya"){px(g,P.x-12,P.y-86,24,24,K);px(g,P.x-11,P.y-85,22,22,"#2a2440");tx(g,(q.i+1)+"?",P.x,P.y-78,"#ffd23c")}
  tip(g,q.f==="ver"?"MEMORIZA "+(q.i+1)+" DE 3":q.me?"CUAL TOCABA?":"PARATE EN SU COLOR",q.f==="ver"?"#ffd23c":CO[q.me?2:c][0])}};
A.pColores=function(e,o,lv){var S=st(e);F.alebrije.pinta(e,S,lv);una("col","¡Piso de colores!","Párate en el color que él traiga: lo demás truena");say(e,lv>1?"¡A ver si te acuerdas!":"¡Colores!");snd("aviso");return{t:1.2}};
A.pAleteo=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";[-.5,0,.5].forEach(function(d,i){zona(S,{p:franja(e.x,e.y-4,a+d,170,17),w:.85+i*.22,dmg:e.dmg*.7,src:"un aletazo",c:CO[i][0],s:"woosh"})});BO.later(e,1.1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:2.2}};
ley("alebrije",["¡Colores!","¡Ahora de memoria, artista!"],[["pColores","pAleteo",{a:"abanico",s:"petalo",c:"#ff4fd8",n:5,vol:2}],["pColores","pAleteo",{a:"espiral",s:"petalo",c:"#2cf5ff",arms:2,dur:2},"teleport"]]);

/* ---------- EL RUDO (Arena de Lucha): lucha de correas ----------
   Te amarra con su correa. Regla de verdad: gana quien toque los cuatro esquineros. Si jalas, él también se arrastra.
   Fase 2: los esquineros van en orden y la correa da toques cuando está tensa: aflójala. */
function esquinero(n,l){return spr("esq"+n+l,21,42,{p:"#5a5a7a",c:l===1?"#1fb85a":l===2?"#ffb02e":"#c82038",w:W},function(s){s.rect(8,4,5,35,"p",flat(2));s.rect(8,4,1.6,35,"p",flat(3),{on:1});s.rect(4,7,13,18,"c",flat(2));s.rect(4,7,13,2,"c",flat(3),{on:1});s.rect(14,9,3,16,"c",flat(1),{on:1});s.rect(6.6,2,8,3,"p",flat(3));if(n){var L={1:[[9,11,3,11]],2:[[7,11,7,2],[12,11,2,6],[7,15,7,2],[7,15,2,6],[7,20,7,2]],3:[[7,11,7,2],[12,11,2,11],[8,15,6,2],[7,20,7,2]],4:[[7,11,2,6],[7,15,7,2],[12,11,2,11]]}[n];L.forEach(function(q){s.rect(q[0],q[1],q[2],q[3],"w",null,{fx:1})})}else{s.rect(8,14,5,4,"w",flat(3),{on:1})}})}
F.rudo={ciclo:1,fase:function(e,S){S.cor=null;S.z=0;una("orden","¡En orden!","Toca los esquineros 1, 2, 3 y 4. Si la correa chispea, acércate")},
 tick:function(e,S,dt,R,P){var c=S.cor;if(!c){return}if(e.tired>0||P.down){S.cor=null;return}c.t+=dt;var dx=P.x-e.x,dy=P.y-e.y,d=hyp(dx,dy)||1;c.d=d;
  if(d>96){var ex=d-96;N.MAP.move(P,-dx/d*ex*.2,-dy/d*ex*.2,5,3);e.x+=dx/d*ex*.8;e.y+=dy/d*ex*.8;/* si se atora con algo, brinca tras de ti: la correa nunca te deja clavado */c.at=ex>4?(c.at||0)+dt:0;if(c.at>.35){c.at=0;var z=libre(P.x-dx/d*58,P.y-dy/d*58);e.x=z[0];e.y=z[1];G().burst(e.x,e.y,"#a89ac0",8);snd("woosh",{gap:.2})}}
  for(var i=0;i<4;i++){var q=c.q[i];if(q.ok||hyp(P.x-q.x,P.y-q.y)>20||c.or&&i!==c.n)continue;q.ok=1;c.n++;snd("confirmar",{pitch:1+c.n*.12});G().burst(q.x,q.y-16,VD,14);letra(q.x,q.y-46,c.n+"/4",VD)}
  if(c.n>=4){S.cor=null;golpe(e,.06);cansa(e,3.6,"¡Cuatro esquineros!","Ganaste la lucha de correas: pégale");return}
  c.j=(c.j==null?2.4:c.j)-dt;if(c.j<.65&&!c.av){c.av=1;e.st="tele";snd("aviso",{gap:.2})}if(c.j<=0){c.j=3.1;c.av=0;e.st="";jala(-dx/d*150,-dy/d*150,.3);snd("woosh")}
  if(c.or){c.el=(c.el==null?2.6:c.el)-dt;if(c.el<=0&&c.el>-.7&&d>70&&!(c.hc>0)){c.hc=1.2;hitP(e.dmg*.5,"los toques")}c.hc=(c.hc||0)-dt;if(c.el<-.7)c.el=3}
  if(c.t>15){S.cor=null;letra(P.x,P.y-40,"TIEMPO!",RJ);zona(S,{e:[P.x,P.y,34],w:.95,dmg:e.dmg*1.1,src:"el azotón",fn:function(z){if(!e.dead&&!(e.tired>0)){e.hide=0;e.x=z.e[0];e.y=z.e[1]-6;G().shake(5)}}})}},
 piso:function(g,e,S,t){drC(g,S,e,t);var c=S.cor;if(!c)return;c.q.forEach(function(q,i){som(g,q.x,q.y,9);if(!q.ok&&(!c.or||i===c.n))okE(g,q.x,q.y,19,t,.32)});if(c.or&&c.el<.8&&c.el>-.7)aro(g,e.x,e.y,70,MA.floor(t*10)%2?"#fff36b":AM,1)},
 ents:function(E,e,S,t){var c=S.cor;if(!c)return;c.q.forEach(function(q,i){E.push({y:q.y,vi:{pel:function(g){pie(g,esquinero(c.or?i+1:0,q.ok?1:(!c.or||i===c.n)&&MA.floor(t*4)%2?2:0),q.x,q.y)}}})})},
 alto:function(g,e,S,t){var c=S.cor,P=R_().P,i;if(!c)return;var x1=e.x,y1=e.y-34,x2=P.x,y2=P.y-15,sg=MA.max(0,(96-c.d)*.35),L=[],n=14,el=c.or&&c.el<.8,vi=c.or&&c.el<=0&&c.el>-.7;for(i=0;i<=n;i++){var k=i/n;L.push(x1+(x2-x1)*k,y1+(y2-y1)*k+MA.sin(k*MA.PI)*sg)}
  for(i=0;i<n*2;i+=2){seg(g,L[i],L[i+1],L[i+2],L[i+3],K,5);}for(i=0;i<n*2;i+=2){seg(g,L[i],L[i+1],L[i+2],L[i+3],vi?"#fff36b":el&&MA.floor(t*12)%2?AM:c.av?"#ff8a5a":"#a85a2c",3);if(i%4===0)px(g,L[i],L[i+1],1,1,"#ffd9a0")}
  if(vi)for(i=0;i<5;i++)px(g,L[(i*5%n)*2]+rnd(-5,5),L[(i*5%n)*2+1]+rnd(-5,5),2,2,"#ffffff");
  tip(g,el?"ACERCATE: DA TOQUES!":c.or?"TOCA EL ESQUINERO "+(c.n+1):"TOCA LOS 4 ESQUINEROS",el?AM:VD);c.q.forEach(function(q,i){if(!q.ok&&(!c.or||i===c.n)&&!guia(g,q.x,q.y,VD))flecha(g,q.x,q.y-46,VD,t)})}};
A.pCorrea=function(e,o,lv){var S=st(e),P=R_().P;if(S.cor)return{t:.5};var a=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";una("cor","¡Lucha de correas!","Si te amarra, toca los cuatro esquineros y pierde él");say(e,"¡Ven pa' acá, compadre!");
 zona(S,{p:franja(e.x,e.y-2,a,170,20),w:.95,s:"woosh",c:"#e8b080",fn:function(z,d){e.st="";if(e.dead||e.tired>0)return;if(!d){cansa(e,1.3);return}var q=[[-80,-64],[80,-64],[80,64],[-80,64]].map(function(o){var m=alcanza(P.x,P.y,o[0],o[1]);return{x:m[0],y:m[1],ok:0}});if(lv>1){var r=MA.floor(dado(S)*3);q=[[0,2,1,3],[1,3,0,2],[2,0,3,1]][r].map(function(i){return q[i]})}S.cor={t:0,n:0,q:q,d:0,or:lv>1?1:0};snd("golpe");G().shake(3)}});snd("aviso");return{t:3}};
A.pSillazo=function(e,o,lv){return A.jSillas?A.jSillas(e,o,lv):A.abanico(e,o,lv)};
A.pQuebradora=function(e,o,lv){var S=st(e),q=pred(.7),z=libre(q[0],q[1]);e.st="tele";zona(S,{e:[z[0],z[1],38+lv*4],w:1.05,dmg:e.dmg,src:"la quebradora",fn:function(){if(e.dead||e.tired>0)return;e.hide=0;e.st="";e.x=z[0];e.y=z[1];G().shake(5);G().burst(z[0],z[1],"#ffd9a0",16)}});BO.later(e,.45,function(){if(!(e.tired>0))e.hide=.55});snd("aviso");return{t:2}};
ley("rudo",["¡Rudo, rudo, rudo!","¡Con corriente, pa' que amarre!"],[["pCorrea","pQuebradora","pSillazo"],["pCorrea","pSillazo","pQuebradora","pQuebradora"]]);

/* ---------- MONTACARGAS LOCO (Tortillería): la tarima es tu refugio… hasta que la aplasta ----------
   Baja tarimas. Cuando suelta el vapor, solo te salva estar DETRÁS de una; luego va y la aplasta, y se queda atorado.
   Fase 2: camina mientras carga presión, así que la sombra segura se va moviendo contigo. */
function tarima(d){return spr("tar"+d,47,44,{m:"#b06a34",o:"#6a3a20",c:"#d8a05a",r:"#ff4a5a",w:"#fff2d0"},function(s){if(d){s.poly([4,40,8,34,20,36,26,31,34,36,43,35,44,41,4,41],"o",flat(2));s.poly([10,35,16,28,19,35],"m",flat(2));s.poly([30,35,37,29,38,36],"c",flat(2));return}s.rect(3,37,41,4,"o",flat(2));s.rect(5,40,5,3,"o",flat(1));s.rect(21,40,5,3,"o",flat(1));s.rect(37,40,5,3,"o",flat(1));
 [[4,21,19,16],[24,21,19,16],[13,5,21,16]].forEach(function(q,i){s.rect(q[0],q[1],q[2],q[3],i===2?"c":"m",flat(2),{ink:"b"+i});s.rect(q[0],q[1],q[2],3,i===2?"w":"c",flat(3),{on:1});s.rect(q[0]+q[2]-4,q[1]+3,4,q[3]-3,"o",flat(2),{on:1});s.rect(q[0]+q[2]/2-2,q[1]+3,3,q[3]-3,"w",flat(2),{on:1})});s.rect(18,12,5,4,"r",flat(3),{on:1})})}
F.montacargas={ciclo:1,ini:function(e,S){S.ta=[]},fase:function(e,S){S.va=null;una("mov","¡Se mueve mientras carga!","La sombra segura cambia de lugar: camina con ella")},
 pone:function(e,S,x,y){var q=alcanza(S.cx,S.cy,x-S.cx,y-S.cy);zona(S,{e:[q[0],q[1],22],w:.85,dmg:e.dmg*.7,src:"una tarima",s:"golpe",c:"#d8a05a",fn:function(z){if(S.ta.length>2)S.ta.shift();S.ta.push({x:z.e[0],y:z.e[1]});G().shake(2);G().burst(z.e[0],z.e[1],"#d8a05a",8)}})},
 sombra:function(e,a){var an=MA.atan2(a.y-e.y,a.x-e.x),s=MA.sin(an),c=MA.cos(an);return[a.x-s*20-c*4,a.y+c*18-s*4,a.x-s*30+c*92,a.y+c*28+s*84,a.x+s*30+c*92,a.y-c*28+s*84,a.x+s*20-c*4,a.y-c*18-s*4]},
 salvo:function(e,S,P){return S.ta.some(function(a){return dentro(F.montacargas.sombra(e,a),P.x,P.y)})},
 vapor:function(e,S,lv){S.va={t:0,w:lv>1?2.9:2.3,a:MA.atan2(e.y-S.cy,e.x-S.cx),s:dado(S)<.5?1:-1};S.va.x=e.x;S.va.y=e.y;
  manda(e,S,function(e,S,dt){var v=S.va,P=R_().P;if(!v)return suelta(e,S);v.t+=dt;e.st="tele";if(lv>1&&v.t>.4){v.a+=v.s*.42*dt;var r=MA.max(70,hyp(v.x-S.cx,v.y-S.cy)),m=N.MAP.cur,nx=S.cx+MA.cos(v.a)*r,ny=S.cy+MA.sin(v.a)*r*.85;if(!m||!m.box(nx,ny,8,4)){e.x+=(nx-e.x)*MA.min(1,dt*3);e.y+=(ny-e.y)*MA.min(1,dt*3)}}
   if(v.t<v.w)return;S.va=null;v.x=e.x;v.y=e.y;S.on={x:e.x,y:e.y-20,t:0};G().shake(6);snd("explosion");e.st="";var ok=F.montacargas.salvo(e,S,P);if(ok)letra(P.x,P.y-42,"CUBIERTO!",VD);else if(hyp(P.x-e.x,P.y-e.y)<330&&hitP(e.dmg*1.15,"el vapor"))jala((P.x-e.x)*1.6,(P.y-e.y)*1.6,.3);
   var b=null,bd=1e9;S.ta.forEach(function(a){var d=hyp(a.x-P.x,a.y-P.y);if(d<bd){bd=d;b=a}});if(!b)return suelta(e,S);carga(e,S,{a:MA.atan2(b.y-e.y,b.x-e.x),w:1,len:hyp(b.x-e.x,b.y-e.y)+34,sp:300,an:34,pv:"#d8a05a",paso:function(e,S){if(hyp(b.x-e.x,(b.y-e.y)*1.2)>27)return 0;S.ta.splice(S.ta.indexOf(b),1);(S.ro||(S.ro=[])).push({x:b.x,y:b.y,t:6});snd("rompe");G().burst(b.x,b.y-12,"#d8a05a",24);golpe(e,.03);if(!e.dead)cansa(e,2.9,"¡Se atoró en la tarima!","Pégale antes de que la saque");return 2}})},lv>1?9:8)},
 tick:function(e,S,dt){if(S.on&&(S.on.t+=dt)>.5)S.on=null;if(S.ro){S.ro=S.ro.filter(function(r){return(r.t-=dt)>0})}},
 piso:function(g,e,S,t){drC(g,S,e,t);(S.ro||[]).forEach(function(r){if(r.t<1&&MA.floor(t*10)%2)return;pie(g,tarima(1),r.x,r.y)});var v=S.va,i;if(v){var k=v.t/v.w,r=60+k*270;avE(g,e.x,e.y,MA.min(330,r),k*.6,t);for(i=0;i<S.ta.length;i++){var p=F.montacargas.sombra(e,S.ta[i]);pol(g,p,"#0c1a26");okP(g,p,t,.38)}}
  var o=S.on;if(o){var q=o.t/.5;g.globalAlpha=.8*(1-q);banda(g,o.x,o.y+20,330*q*.8,330*q,.6,"#f4ecff");g.globalAlpha=1}},
 ents:function(E,e,S){S.ta.forEach(function(a){E.push({y:a.y+4,vi:{pel:function(g){som(g,a.x,a.y,20);pie(g,tarima(0),a.x,a.y+6)}}})})},
 alto:function(g,e,S,t){var v=S.va;if(v){tip(g,"DETRAS DE UNA TARIMA "+MA.max(1,MA.ceil(v.w-v.t)),VD);S.ta.forEach(function(a){if(!guia(g,a.x,a.y,VD))flecha(g,a.x,a.y-44,VD,t)});for(var i=0;i<5;i++){var q=(t*1.6+i*.2)%1;g.globalAlpha=1-q;px(g,e.x-20+i*9,e.y-e.h*.6-q*22,5,5,"#e8e0ff");g.globalAlpha=1}}}};
A.pTarima=function(e,o,lv){var S=st(e),n=S.ta.length?1:2;for(var i=0;i<n;i++){var a=dado(S)*TAU;F.montacargas.pone(e,S,S.cx+MA.cos(a+i*2.6)*56,S.cy+MA.sin(a+i*2.6)*48)}e.st="tele";BO.later(e,.8,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.7}};
A.pVapor=function(e,o,lv){var S=st(e);if(!S.ta.length)return A.pTarima(e,o,lv);F.montacargas.vapor(e,S,lv);una("vap","¡Suelta el vapor!","Métete a la sombra verde, atrás de una tarima");say(e,"¡Bip, bip! ¡Presión al máximo!");snd("aviso");return{t:1.4}};
ley("montacargas",["¡Bip, bip, bip!","¡Con carga y sin frenos!"],[["pTarima","pVapor","pEmbiste"],["pTarima","pVapor","pTarima","pEmbiste","pVapor"]]);

/* ---------- TRAJINERA PIRATA (Xochimilco): súbete ----------
   Cruza por un carril dejando olas. La proa atropella; por la popa (verde) te puedes subir: arriba le pegas doble y no hay cañones.
   Fase 2: viene con su reflejo; solo la de verdad trae popa para subir. */
F.trajinera={ciclo:1,ini:function(e,S){S.ol=[]},fase:function(e,S){S.cr=null;S.sub=null;una("refl","¡Trae su reflejo!","El reflejo no tiene popa verde: súbete a la de verdad")},
 popa:function(e,S){return[e.x-S.cr.d*46,e.y+4]},
 cruza:function(e,S,lv,k){var P=R_().P,m=N.MAP.cur,x0=P.x,y=cl(P.y+rnd(-8,8),60,m?m.H-50:1e9),d=k?-S.cr.d:(e.x<P.x?1:-1);S.cr={t:0,w:1.25,x:x0-d*215,y:y,d:d,x0:x0,k:k||0,ol:0,re:lv>1?y+(dado(S)<.5?-62:62):0};S.sub=null;
  manda(e,S,function(e,S,dt){var c=S.cr,P=R_().P;if(!c)return suelta(e,S);c.t+=dt;if(c.t<c.w){if(c.t>.3){esconde(e,S);S.fix=[c.x,c.y]}else e.st="tele";return}
   if(c.t-dt<c.w){aparece(e,S);e.st="";snd("woosh");S.esc=1}e.hide=0;e.under=0;e.dash=.1;c.x+=c.d*(S.sub?62:112)*dt;S.fix=[c.x,c.y];e.x=c.x;e.y=c.y;
   if((c.x-c.x0)*c.d>-120+c.ol*95&&c.ol<3){c.ol++;[-1,1].forEach(function(s){S.ol.push({x:c.x,y:c.y+s*20,s:s,t:0,h:0})})}
   if(!S.sub){var q=F.trajinera.popa(e,S);if(MA.abs(P.x-q[0])<21&&MA.abs(P.y-q[1])<17){S.sub={t:0};snd("elegir");letra(P.x,P.y-44,"ARRIBA!",VD);una("sub","¡Te subiste!","Aquí arriba le pegas doble")}}
   if((c.x-c.x0)*c.d>215){var sb=S.sub;S.sub=null;if(lv>1&&!c.k&&!sb)return F.trajinera.cruza(e,S,lv,1);var z=libre(c.x-c.d*70,c.y);S.cr=null;aparece(e,S,z[0],z[1]);suelta(e,S);if(sb)cansa(e,1.8)}},12)},
 esc:function(e,S,v){return S.sub?v*2:v},
 tick:function(e,S,dt,R,P){var u=S.sub,i;if(u&&S.cr){u.t+=dt;var q=F.trajinera.popa(e,S);P.x=q[0]+S.cr.d*16;P.y=q[1]-15;P.inv=MA.max(P.inv,.12);P.pull=null;if(u.t>3.1){S.sub=null;var z=libre(P.x-S.cr.d*30,P.y+40);P.x=z[0];P.y=z[1];P.inv=MA.max(P.inv,.6);letra(P.x,P.y-40,"AL AGUA!",CI);G().burst(P.x,P.y,"#8ff0ff",14);S.cr.x0-=S.cr.d*400}}
  for(i=S.ol.length-1;i>=0;i--){var o=S.ol[i];o.t+=dt;if(o.t>.7)o.y+=o.s*50*dt;if(o.t>3.4){S.ol.splice(i,1);continue}if(!o.h&&o.t>.7&&MA.abs(P.y-o.y)<6&&MA.abs(P.x-o.x)<30&&!u){o.h=1;if(hitP(e.dmg*.5,"una ola"))jala(0,o.s*170,.25)}}
  var c=S.cr;if(c&&c.re&&c.t>c.w&&!u&&!(c.hr>0)&&MA.abs(P.x-c.x)<40&&MA.abs(P.y-c.re)<15){c.hr=1;hitP(e.dmg*.8,"el reflejo")}if(c)c.hr=(c.hr||0)-dt},
 piso:function(g,e,S,t){var c=S.cr,i;if(c&&c.t<c.w){var k=c.t/c.w;[c.y,c.re].forEach(function(y,j){if(!y)return;avP(g,caja(c.x0,y,400,34),k,t);for(var q=0;q<9;q++){var x=c.x0-190+((q*44+t*60*c.d)%396+396)%396;seg(g,x,y-6,x+6*c.d,y,"#ffd0d4",1);seg(g,x,y+6,x+6*c.d,y,"#ffd0d4",1)}})}
  if(c&&c.t>=c.w&&!S.sub){var p=F.trajinera.popa(e,S);okE(g,p[0],p[1]+3,20,t,.5)}
  for(i=0;i<S.ol.length;i++){var o=S.ol[i],w=o.t<.7?rd(30*o.t/.7):30,a=o.t>3?.5:1;g.globalAlpha=a;for(var x2=-w;x2<w;x2+=4){var h=3+rd(MA.sin(t*9+x2*.3)*1.5);px(g,o.x+x2,o.y-h-1,4,h+4,K);px(g,o.x+x2,o.y-h,4,h+2,o.t<.7?"#8a3a4a":"#2c8aff");px(g,o.x+x2,o.y-h,4,1,o.t<.7?RJ:"#e8fbff")}if(o.t<.7&&MA.floor(t*12)%2)px(g,o.x-30,o.y+5,60,1,RJ);g.globalAlpha=1}},
 alto:function(g,e,S,t){var c=S.cr,P=R_().P;if(!c)return;if(c.t<c.w){tip(g,"DEJALA PASAR Y SUBETE ATRAS",AM);return}
  if(c.re){var s=e._esrc;if(s){g.save();g.globalAlpha=.55;g.translate(rd(c.x),rd(c.re+4));g.scale(P.x<e.x?-1:1,1);g.drawImage(N.flashF(s,"refl","#1e6ab8"),-(s.width>>1),-s.height);g.restore();g.globalAlpha=1;for(var i=0;i<5;i++)px(g,c.x-50+((t*30+i*24)%100),c.re-14-i*12,12,1,"#8ff0ff")}}
  if(S.sub){N.heroTop&&0;var sp=N.heroF(P.id,"atk",MA.floor(t*8)%4);g.save();g.translate(rd(P.x),rd(P.y+3));if(P.face<0)g.scale(-1,1);g.drawImage(sp,-(sp.width>>1),-sp.height);g.restore();tip(g,"PEGALE DOBLE! "+MA.max(1,MA.ceil(3.1-S.sub.t)),VD)}else{var p=F.trajinera.popa(e,S);flecha(g,p[0],p[1]-30,VD,t);tip(g,"SUBETE POR LA POPA",VD);guia(g,p[0],p[1],VD)}}};
A.pCruce=function(e,o,lv){var S=st(e);S.cr={d:1};F.trajinera.cruza(e,S,lv,0);una("cru","¡Ahí viene la trajinera!","La proa atropella; por atrás te puedes subir");say(e,"¡Al abordaje!");snd("silbato");return{t:1.3}};
A.pCanon=function(e,o,lv){var S=st(e),n=3+lv;e.st="tele";for(var i=0;i<n;i++)(function(i){BO.later(e,i*.28,function(){if(e.dead||S.ctrl)return;var q=pred(.5);zona(S,{e:[q[0]+(i?rnd(-40,40):0),q[1]+(i?rnd(-34,34):0),22],w:.95,dmg:e.dmg*.8,src:"un cañonazo",c:"#8ff0ff",fn:function(z){G().burst(z.e[0],z.e[1],"#8ff0ff",12);G().shake(2)}})})})(i);BO.later(e,1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.7+n*.28}};
ley("trajinera",["¡Al abordaje!","¡Que venga mi reflejo!"],[["pCruce","pCanon",{a:"abanico",s:"burbuja",c:"#8ff0ff",n:5,vol:2}],["pCruce","pCanon","pCruce",{a:"rebote",s:"burbuja",n:5}]]);

/* ---------- LA MASCOTA (Estadio): la porra ----------
   «A la bio, a la bao, a la bim bom ba»: cada sílaba truena una franja alrededor de ella. Muévete al compás.
   Fase 2: entre sílabas pasa la ola de la tribuna, por mitades. */
var BD=[[0,46],[46,88],[88,134]],PORRA=["A LA BIO","A LA BAO","A LA BIM","BOM","BA!"];
F.mascota={ciclo:1,fase:function(e,S){S.po=null;una("ola","¡La ola!","Ahora también truena media cancha")},
 canta:function(e,S,lv){var L=lv>1?[[0],["i"],[1],["d"],[0,2],["s"],[1]]:[[0],[1],[2,0],[1],[0,2]];if(dado(S)<.5)L=L.map(function(q){return q.map(function(v){return v==="i"?"d":v==="d"?"i":v})});S.po={i:0,t:0,d:lv>1?1.12:1.2,L:L,x:e.x,y:e.y,ok:1};
  manda(e,S,function(e,S,dt){var q=S.po,P=R_().P;if(!q)return suelta(e,S);e.x=q.x;e.y=q.y;q.t+=dt;e.st=q.t>q.d*.55?"tele":"";if(q.t<q.d)return;q.t=0;var h=0;q.L[q.i].forEach(function(z){if(F.mascota.en(q,z,P))h=1});q.fx={L:q.L[q.i],t:.24};G().shake(3);snd(q.i%2?"golpe":"explosion",{gap:.05});snd("silbato",{gap:.4});if(h){q.ok=0;hitP(e.dmg*.85,"la porra")}q.i++;if(q.i>=q.L.length){var ok=q.ok;S.po=null;suelta(e,S);if(ok)cansa(e,3.4,"¡Le dio calor a la botarga!","Seguiste la porra completa: pégale");else e.pt=1.3}},14)},
 en:function(q,z,P){var d=hyp(P.x-q.x,(P.y-q.y)/.72);if(z==="i")return P.x<q.x-3&&d<146;if(z==="d")return P.x>q.x+3&&d<146;if(z==="s")return P.y<q.y-3&&d<146;return d>=(z?BD[z][0]+4:0)&&d<BD[z][1]-4},
 figura:function(g,q,z,c,a){g.globalAlpha=a;if(z==="i")pol(g,sector(q.x,q.y,150,.72,MA.PI/2,MA.PI*1.5),c);else if(z==="d")pol(g,sector(q.x,q.y,150,.72,-MA.PI/2,MA.PI/2),c);else if(z==="s")pol(g,sector(q.x,q.y,150,.72,MA.PI,TAU),c);else banda(g,q.x,q.y,BD[z][0],BD[z][1],.72,c);g.globalAlpha=1},
 tick:function(e,S,dt){var q=S.po;if(q&&q.fx&&(q.fx.t-=dt)<=0)q.fx=null;if(e.tired>0)S.po=null},
 piso:function(g,e,S,t){var q=S.po;if(!q)return;var k=q.t/q.d,fl=MA.floor(t*12)%2;q.L[q.i].forEach(function(z){F.mascota.figura(g,q,z,RJ,.2+.35*k)});BD.forEach(function(b){aro2(g,q,b[1],"#8a84b8")});q.L[q.i].forEach(function(z){if(typeof z==="number"){if(z)aro2(g,q,BD[z][0]+2,k>.7&&fl?W:RJ,2);aro2(g,q,BD[z][1],k>.7&&fl?W:RJ,2)}else{var p=z==="s"?sector(q.x,q.y,150,.72,MA.PI,TAU):sector(q.x,q.y,150,.72,z==="i"?MA.PI/2:-MA.PI/2,z==="i"?MA.PI*1.5:MA.PI/2);borde(g,p,k>.7&&fl?W:RJ,2)}});
  if(q.fx)q.fx.L.forEach(function(z){F.mascota.figura(g,q,z,"#ffe9b0",q.fx.t*3)})},
 alto:function(g,e,S,t){var q=S.po;if(!q)return;var s=S.ph>1?["A LA BIO","OLA!","A LA BAO","OLA!","BIM BOM","OLA!","BA!"]:PORRA;tip(g,"SAL DE LO ROJO",AM);var y=e.y-e.h-22;px(g,e.x-24,y-3,48,13,K);px(g,e.x-23,y-2,46,11,"#8446e0");px(g,e.x-23,y+8,rd(46*q.t/q.d),1,"#ffd23c");tx(g,s[q.i]||"",e.x,y,W)}};
function aro2(g,q,r,c,w){banda(g,q.x,q.y,r-(w||1),r,.72,c)}
A.pPorra=function(e,o,lv){var S=st(e);F.mascota.canta(e,S,lv);una("por","¡Échale porra!","Cada sílaba truena una franja: muévete al compás");say(e,"¡A la bio, a la bao…!");return{t:1.4}};
A.pMaroma=function(e,o,lv){var S=st(e),q=pred(.6),z=libre(q[0],q[1]);e.st="tele";zona(S,{e:[z[0],z[1],36],w:1,dmg:e.dmg,src:"la maroma",fn:function(){if(e.dead||e.tired>0)return;e.hide=0;e.st="";e.x=z[0];e.y=z[1];G().shake(4);for(var i=0;i<8;i++)G().spark(z[0],z[1]-10,pick([VD,CI,"#ffd23c"]),3)}});BO.later(e,.4,function(){if(!(e.tired>0))e.hide=.55});snd("aviso");return{t:1.9}};
ley("mascota",["¡A la bio, a la bao…!","¡Y ahora la ola, afición!"],[["pPorra","pMaroma",{a:"rebote",s:"balon",c:"#f4f4ff",n:4}],["pPorra","pMaroma","pMaroma",{a:"rebote",s:"balon",c:"#f4f4ff",n:6}]]);

/* ---------- GUERRERO JAGUAR (Pirámide): solo se ven sus huellas ----------
   Desaparece y te ronda; síguele las huellas, y cuando brillen los ojos, quítate de la línea. Si falla el último salto se resbala.
   Fase 2: hay rastros falsos; las huellas de verdad traen garras rojas. */
function huella(d,r){return spr("hue"+d+r,15,15,{a:"#ffb02e",r:RJ},function(s){var P=giro(7.5,7.5,d/8*TAU);var c=P([-1.4,0]);s.ell(c[0],c[1],2.7,2.5,"a",flat(2));[[2.4,-3.2],[3.8,-1.1],[3.8,1.1],[2.4,3.2]].forEach(function(q){var p=P(q);s.rect(p[0]-.8,p[1]-.8,1.7,1.7,"a",flat(3));if(r){p=P([q[0]+2,q[1]*1.15]);s.rect(p[0]-.6,p[1]-.6,1.3,1.3,"r",flat(3))}})})}
F.jaguar={ciclo:1,fase:function(e,S){S.ac=null;una("rast","¡Rastros falsos!","Las huellas de verdad traen garras rojas")},
 acecha:function(e,S,lv){var P=R_().P;S.ac={f:"a",t:0,n:0,m:lv>1?3:2,p:[],hu:[]};F.jaguar.ronda(e,S,lv);G().burst(e.x,e.y-30,"#3dff7a",20);
  manda(e,S,function(e,S,dt){var q=S.ac,P=R_().P;if(!q)return suelta(e,S);q.t+=dt;var i,o,m=q.p[0];
   if(q.f==="a"){esconde(e,S);var k=cl(q.t/2.5,0,1);for(i=0;i<q.p.length;i++){o=q.p[i];o.a+=o.v*dt;var r=140-k*66,tx=P.x+MA.cos(o.a)*r,ty=P.y+MA.sin(o.a)*r*.74,dx=tx-o.x,dy=ty-o.y,l=hyp(dx,dy)||1,s=MA.min(l,150*dt);o.x+=dx/l*s;o.y+=dy/l*s;o.r+=s;if(o.r>14){o.r=0;o.z=!o.z;var an=MA.atan2(dy,dx);q.hu.push({x:o.x-MA.sin(an)*(o.z?4:-4),y:o.y+MA.cos(an)*(o.z?3:-3),d:dir(an,8),r:i?0:1,t:2.2});if(q.hu.length>70)q.hu.shift()}}
    S.fix=[m.x,m.y];if(q.t>2.5){q.f="o";q.t=0;q.g=pred(.3);q.an=MA.atan2(q.g[1]-m.y,q.g[0]-m.x);snd("grieta");snd("aviso",{gap:.1})}return}
   if(q.f==="o"){esconde(e,S);S.fix=[m.x,m.y];if(q.t>.8){aparece(e,S,m.x,m.y);S.esc=0;q.f="s";q.t=0;q.r=0;snd("woosh");G().burst(e.x,e.y-24,"#ffb02e",14)}return}
   if(q.f==="s"){var d=430*dt,x0=e.x,y0=e.y,mp=N.MAP.cur;e.dash=.12;e.x+=MA.cos(q.an)*d;e.y+=MA.sin(q.an)*d;q.r+=d;if(mp&&mp.box(e.x,e.y,5,3)){e.x=x0;e.y=y0;q.r=999}if(q.r>=190){e.dash=0;q.n++;if(q.n>=q.m){S.ac=null;suelta(e,S);cansa(e,2.6,"¡Se resbaló!","Falló el último salto: pégale");return}q.f="d";q.t=0}return}
   if(q.t>.45){q.f="a";q.t=0;F.jaguar.ronda(e,S,lv);G().burst(e.x,e.y-24,"#3dff7a",12)}},18)},
 ronda:function(e,S,lv){var P=R_().P,a=MA.atan2(e.y-P.y,e.x-P.x),n=lv>1?3:1,i,s=dado(S)<.5?1:-1;S.ac.p=[];for(i=0;i<n;i++)S.ac.p.push({x:e.x,y:e.y,a:a+i*2.1,v:s*(.95+i*.1),r:0,z:0})},
 tick:function(e,S,dt){var q=S.ac;if(!q)return;if(e.tired>0||!S.ctrl){S.ac=null;return}for(var i=q.hu.length-1;i>=0;i--)if((q.hu[i].t-=dt)<=0)q.hu.splice(i,1)},
 piso:function(g,e,S,t){var q=S.ac;if(!q)return;q.hu.forEach(function(h){if(h.t<.5&&MA.floor(t*12)%2)return;put(g,huella(h.d,h.r),h.x,h.y)});if(q.f==="o"){var m=q.p[0];avP(g,franja(m.x,m.y,q.an,200,28),q.t/.8,t)}},
 alto:function(g,e,S,t){var q=S.ac;if(!q)return;var m=q.p[0];if(q.f==="o"||q.f==="a"&&MA.floor(t*1.6)%3===0){var x=rd(m.x),y=rd(m.y-26),c=q.f==="o"?(MA.floor(t*14)%2?W:RJ):"#3dff7a",z=q.f==="o"?4:3;px(g,x-9,y-1,z+4,z+2,K);px(g,x+4,y-1,z+4,z+2,K);px(g,x-8,y,z+2,z,c);px(g,x+5,y,z+2,z,c);px(g,x-7,y,1,z,K);px(g,x+7,y,1,z,K)}
  if(q.f==="o")tip(g,"QUITATE DE LA LINEA!",RJ);else if(q.f==="a"){tip(g,q.p.length>1?"SIGUE LAS DE GARRA ROJA":"SIGUE SUS HUELLAS",AM);guia(g,m.x,m.y,AM)}}};
A.pAcecho=function(e,o,lv){var S=st(e);F.jaguar.acecha(e,S,lv);una("ace","¿Dónde quedó?","Solo se ven sus huellas; cuando brillen los ojos, quítate");say(e,"Ni me vas a ver venir.");snd("woosh");return{t:1.3}};
A.pGarra=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x),c=MA.cos(a),s=MA.sin(a);e.st="tele";[-22,0,22].forEach(function(d,i){zona(S,{p:franja(e.x-s*d+c*14,e.y+c*d*.8+s*14,a,150,12),w:.85+(lv>1?i*.16:0),dmg:e.dmg*.8,src:"un zarpazo",c:"#ffe9b0",s:"swing"})});BO.later(e,1.05,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.9}};
ley("jaguar",["Ni me vas a ver venir.","Sígueme el rastro… si puedes."],[["pAcecho","pGarra",{a:"abanico",s:"pluma",c:"#ffb02e",n:5,vol:2}],["pAcecho","pGarra","pGarra",{a:"espiral",s:"pluma",c:"#ffb02e",arms:2,dur:2}]]);

/* ---------- DRON ESCÁNER (Laboratorio): que no te lea ----------
   Barre el piso con su cono. Si te lee completo, te fija y suelta un misil terco: pon al dron en medio y se lo come él.
   Fase 2: dos conos en tijera y dos misiles. */
function misil(d,f){return spr("mis"+d+"|"+f%2,25,25,{r:"#ff3d4d",w:"#e8eef8",g:"#5a6488",y:"#ffc62e"},function(s){var P=giro(12.5,12.5,d/16*TAU);s.poly(P([-6,0,-10-f%2*2,-2,-10-f%2*2,2]),"y",flat(3),{nol:1});s.poly(P([-6,-3.4,-3,-2.6,-6.6,-6]),"g",flat(2));s.poly(P([-6,3.4,-3,2.6,-6.6,6]),"g",flat(1));s.poly(P([-6.4,-2.8,3,-2.8,3,2.8,-6.4,2.8]),"w",flat(2));s.poly(P([3,-2.8,8.6,0,3,2.8]),"r",flat(2));s.poly(P([-6.4,.6,3,.6,3,2.8,-6.4,2.8]),"g",flat(3),{on:1})})}
F.dron={ciclo:1,R:132,H:.36,ini:function(e,S){S.det=0;S.b=0;S.mi=[];S.cd=2},fase:function(e,S){S.det=0;S.mk=0;una("tij","¡Dos conos!","Se cruzan como tijera. Ahora suelta dos misiles")},
 conos:function(S){var o=MA.sin(S.t*1.05)*.95;return S.ph>1?[S.b+o,S.b-o]:[S.b+o]},
 tick:function(e,S,dt,R,P){var i,m,a,d;if(e.tired>0){S.det=0;S.mk=0}else{a=MA.atan2((P.y-e.y)/.7,P.x-e.x);S.b+=cl(dif(a,S.b),-.42*dt,.42*dt);S.cd-=dt;
   if(!S.mk&&S.cd<=0&&!(e.dash>0)&&!S.mi.length){d=hyp(P.x-e.x,(P.y-e.y)/.7);S.ve=d<F.dron.R&&d>16&&F.dron.conos(S).some(function(c){return MA.abs(dif(a,c))<F.dron.H-.03});S.det=cl(S.det+(S.ve?1.35:-.7)*dt,0,1);if(S.ve&&MA.floor(S.t*8)%2)snd("hover",{gap:.12});
    if(S.det>=1){S.det=0;S.mk=.8;snd("aviso");letra(P.x,P.y-48,"FIJADO!",RJ);una("fij","¡Te fijó!","Lleva el misil contra el propio dron")}}else S.ve=0;
   if(S.mk>0&&(S.mk-=dt)<=0){S.mk=0;S.cd=2.6;snd("woosh");var n=S.ph>1?2:1;for(i=0;i<n;i++)S.mi.push({x:e.x+(i?18:-18),y:e.y-46,a:-MA.PI/2+(i?.7:-.7),t:0,v:62})}}
  for(i=S.mi.length-1;i>=0;i--){m=S.mi[i];m.t+=dt;m.v=MA.min(116,m.v+34*dt);a=MA.atan2(P.y-12-m.y,P.x-m.x);m.a+=cl(dif(a,m.a),-1.95*dt,1.95*dt);m.x+=MA.cos(m.a)*m.v*dt;m.y+=MA.sin(m.a)*m.v*dt;if(MA.random()<.5)G().spark(m.x-MA.cos(m.a)*8,m.y-MA.sin(m.a)*8,"#ffc62e",1);
   if(m.t>1&&hyp(m.x-e.x,m.y-(e.y-36))<30&&!(e.trans>0)){S.mi.splice(i,1);G().boom(e.x,e.y-30,24,0,false);golpe(e,.07);if(e.dead)return;S.mi=[];cansa(e,3.6,"¡Se tiró solo!","Se comió su propio misil: pégale");return}
   if(hyp(m.x-P.x,m.y-(P.y-12))<11){S.mi.splice(i,1);G().boom(m.x,m.y,18,0,false);hitP(e.dmg,"un misil");continue}
   if(m.t>5.2){S.mi.splice(i,1);G().burst(m.x,m.y,"#ffc62e",12);snd("explosion",{gap:.1})}}},
 piso:function(g,e,S,t){if(e.tired>0||e.dead)return;if(!S.mk&&S.cd<=.6&&!S.mi.length)F.dron.conos(S).forEach(function(a){var p=sector(e.x,e.y,F.dron.R,.7,a-F.dron.H,a+F.dron.H),c=S.ve?RJ:AM;g.globalAlpha=S.ve?.34:.2;pol(g,p,c);g.globalAlpha=1;borde(g,p,c,S.ve?2:1);var r=((t*70)%F.dron.R);seg(g,e.x+MA.cos(a-F.dron.H)*r,e.y+MA.sin(a-F.dron.H)*r*.7,e.x+MA.cos(a+F.dron.H)*r,e.y+MA.sin(a+F.dron.H)*r*.7,W,1,4)});
  S.mi.forEach(function(m){som(g,m.x,m.y+12,5)})},
 alto:function(g,e,S,t){var P=R_().P,f=MA.floor(t*12);if(S.det>.02){barra(g,P.x,P.y-47,30,S.det,S.det>.6?RJ:AM);tip(g,"SAL DEL CONO",AM)}if(S.mk>0||S.mi.length){var r=17+(S.mk>0?S.mk*20:0),c=f%2?W:RJ,x=P.x,y=P.y-14;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){px(g,x+q[0]*r-(q[0]>0?6:0),y+q[1]*r,6,2,c);px(g,x+q[0]*r-(q[0]>0?0:0),y+q[1]*r-(q[1]>0?6:0),2,6,c)});tip(g,"PON AL DRON EN MEDIO",VD);if(!guia(g,e.x,e.y-30,VD))flecha(g,e.x,e.y-e.h-6,VD,t)}
  S.mi.forEach(function(m){put(g,misil(dir(m.a,16),f),m.x,m.y);guia(g,m.x,m.y,RJ)})}};
A.pRafaga=function(e,o,lv){return A.abanico(e,{n:3+lv*2,vol:2,s:"dardo",c:"#2cf5ff",spread:.7},lv)};
A.pLaserPiso=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x),n=lv>1?2:1;e.st="tele";for(var i=0;i<n;i++)zona(S,{p:franja(e.x-MA.cos(a+i*1.57)*(i?150:0),e.y-MA.sin(a+i*1.57)*(i?150:0),a+i*1.57,i?300:230,16),w:.95+i*.3,dmg:e.dmg*.9,src:"el láser",c:"#c8fbff",s:"woosh"});BO.later(e,1.1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:2}};
ley("dron",["Escaneando. No se mueva.","Duplicando sensores."],[["pRafaga","pLaserPiso"],["pLaserPiso","pRafaga",{a:"rebote",s:"data",c:"#2cf5ff",n:4}]]);

/* ---------- TORRE DE ALTA TENSIÓN (Planta): corta el circuito ----------
   Cuatro bobinas con cables que se encienden por turnos y la cuidan. Párate en una bobina para bajarle la palanca; con tres abajo, truena la torre.
   Fase 2: la corriente corre en bolas por el circuito y las bobinas se vuelven a prender. */
function bobina(on,f){return spr("bob"+on+f%2,27,42,{p:"#5a5a7a",c:"#c8742c",y:on?"#fff36b":"#4a4a5a",v:VD,w:W},function(s){s.poly([6,40,8,34,19,34,21,40],"p",flat(2));s.rect(11,12,5,23,"p",flat(1));for(var i=0;i<4;i++)s.ell(13.5,31-i*5,6.6-i*.7,2.3,"c",flat(i%2?3:2));s.ell(13.5,8,5.4,5.4,"y",flat(2));s.rect(10.6,5,2.4,2.4,"w",flat(4),{on:1});if(on&&f%2)s.dots([4,4,3,6,22,3,23,6],"#fff36b");if(!on)s.rect(11.5,36,4,2,"v",flat(3),{on:1})})}
F.torre={ciclo:1,ini:function(e,S){S.ci=0;S.pu=0;F.torre.pon(S)},fase:function(e,S){F.torre.pon(S);una("bol","¡Corriente suelta!","Ahora corre en bolas y las bobinas se vuelven a prender")},mueve:function(e,S){F.torre.pon(S)},
 pon:function(S){S.no=[[-82,-60],[82,-60],[82,64],[-82,64]].map(function(o){var q=alcanza(S.cx,S.cy,o[0],o[1]);return{x:q[0],y:q[1],on:1,p:0,rt:0}})},
 off:function(S){return S.no.filter(function(n){return!n.on}).length},
 vivo:function(S){return S.ph<2&&S.ci>2.9},
 esc:function(e,S,v){return e.tired>0?v:v*(.38+.2*F.torre.off(S))},
 tick:function(e,S,dt,R,P){if(e.tired>0){S.rep=1;return}if(S.rep){S.rep=0;F.torre.pon(S);S.ci=0}var i,n,a,b,L=S.no;S.ci+=dt;if(S.ci>4.1)S.ci=0;S.hc=(S.hc||0)-dt;S.pu+=dt*.62;
  for(i=0;i<4;i++){n=L[i];if(!n.on){if(S.ph>1&&(n.rt-=dt)<=0){n.on=1;n.p=0;snd("trinquete")}continue}var c=hyp(P.x-n.x,(P.y-n.y-3)*1.2)<19;n.p=cl(n.p+(c?1.15:-.5)*dt,0,1);if(n.p>=1){n.on=0;n.rt=11;G().burst(n.x,n.y-26,"#fff36b",18);snd("rompe");var k=F.torre.off(S);letra(n.x,n.y-44,k+"/3",VD);golpe(e,.015);if(e.dead)return;if(k>=3){golpe(e,.04);if(!e.dead)cansa(e,4,"¡Cortocircuito!","Se quedó sin corriente: pégale");return}}}
  if(S.hc<=0){if(F.torre.vivo(S)){for(i=0;i<4;i++){a=L[i];b=L[(i+1)%4];if(a.on&&b.on&&segD(P.x,P.y,a.x,a.y,b.x,b.y)<6){S.hc=1;hitP(e.dmg*.7,"un cable");break}}}
   else if(S.ph>1)F.torre.bolas(S).forEach(function(q){if(S.hc<=0&&hyp(P.x-q[0],P.y-q[1])<11){S.hc=1;hitP(e.dmg*.7,"una descarga")}})}},
 bolas:function(S){var o=[];for(var k=0;k<3;k++){var u=(S.pu+k*4/3)%4,i=MA.floor(u),a=S.no[i],b=S.no[(i+1)%4];u-=i;if(a.on&&b.on)o.push([a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u])}return o},
 piso:function(g,e,S,t){if(e.dead)return;var i,a,b,L=S.no,fl=MA.floor(t*14);for(i=0;i<4;i++){a=L[i];b=L[(i+1)%4];if(!a.on||!b.on){seg(g,a.x,a.y,b.x,b.y,"#241e38",1,10);continue}if(e.tired>0)continue;var av=S.ph<2&&S.ci>1.9&&S.ci<=2.9,vi=F.torre.vivo(S);if(av){g.globalAlpha=.25+.3*(S.ci-1.9);seg(g,a.x,a.y,b.x,b.y,RJ,9);g.globalAlpha=1}seg(g,a.x,a.y,b.x,b.y,K,4);
   if(vi){var n=9,lx=a.x,ly=a.y;for(var k=1;k<=n;k++){var x=a.x+(b.x-a.x)*k/n+(k<n?rnd(-4,4):0),y=a.y+(b.y-a.y)*k/n+(k<n?rnd(-4,4):0);seg(g,lx,ly,x,y,"#fff36b",3);seg(g,lx,ly,x,y,W,1);lx=x;ly=y}}else seg(g,a.x,a.y,b.x,b.y,av?(fl%2?W:RJ):S.ph>1?AM:"#8a7a3a",av?2:1,av?0:6)}
  if(S.ph>1&&!(e.tired>0))F.torre.bolas(S).forEach(function(q){ell(g,q[0],q[1],8,8,K);ell(g,q[0],q[1],7,7,AM);ell(g,q[0],q[1],4,4,"#fff36b");ell(g,q[0]-1,q[1]-1,2,2,W);for(var j=0;j<3;j++)px(g,q[0]+rnd(-11,11),q[1]+rnd(-10,10),2,1,"#fff36b")});
  if(!(e.tired>0))L.forEach(function(n){if(n.on)okE(g,n.x,n.y+3,19,t,.3)})},
 ents:function(E,e,S,t){S.no.forEach(function(n,i){E.push({y:n.y,vi:{pel:function(g){pie(g,bobina(n.on&&!(e.tired>0)?1:0,MA.floor(t*7+i)),n.x,n.y);if(n.on&&n.p>0)barra(g,n.x,n.y-46,24,n.p,VD)}}})})},
 alto:function(g,e,S,t){if(e.tired>0)return;var P=R_().P,c=S.no.some(function(n){return n.on&&n.p>0});if(S.t<16||c)tip(g,c?"AGUANTA AHI...":"PARATE EN LAS BOBINAS",VD);S.no.forEach(function(n){if(n.on&&!guia(g,n.x,n.y,VD))flecha(g,n.x,n.y-44,VD,t)})}};
A.pRayos=function(e,o,lv){var S=st(e),P=R_().P,n=3+lv;e.st="tele";for(var i=0;i<n;i++)(function(i){BO.later(e,i*.3,function(){if(e.dead||e.tired>0)return;var q=pred(.6);zona(S,{e:[q[0]+(i?rnd(-46,46):0),q[1]+(i?rnd(-36,36):0),20],w:.9,dmg:e.dmg*.8,src:"un rayo",c:"#fff36b",fn:function(z){R_().FX.push({bolt:1,x1:z.e[0],y1:z.e[1]-150,x2:z.e[0],y2:z.e[1],t:.18,T:.18,c:"#fff36b"})}})})})(i);BO.later(e,1,function(){e.st=""});snd("aviso");return{t:1.7+n*.3}};
ley("torre",["Bzzzt. Circuito cerrado.","¡Corriente libre!"],[["pRayos",{a:"anillos",s:"chispa",c:"#fff36b",c2:"#fff36b",n:12,w:1}],["pRayos",{a:"espiral",s:"chispa",c:"#fff36b",arms:2,dur:2},"pRayos"]]);

/* ---------- EL ECO (Núcleo): repite lo que hiciste hace 3 segundos ----------
   Camina exacto por donde pasaste. Cruza una grieta: cuando él la cruce tres segundos después, paradoja.
   Fase 2: a ratos ya no te sigue, te refleja; y cuando te sigue, trae un segundo eco más atrás. */
function grieta(f,ar){return spr("gri"+f%4+ar,25,38,{a:ar?"#ffb02e":"#3dff7a",b:ar?"#8a3a10":"#0f5a4a",w:W},function(s){var j=[0,1,0,-1][f%4];s.poly([12+j,1,17,9,15+j,16,21,22,16,28,17-j,36,10,30,8+j,24,3,18,9,12],"a",flat(2));s.poly([12+j,5,14.6,10,12.6+j,17,17,22,13,28,14-j,33,11,28,10.6+j,23,7,18.6,11,13],"b",flat(1),{on:1});s.rect(11.4,14+j,1.6,6,"w",flat(4),{on:1})})}
F.eco={ciclo:1,ini:function(e,S){S.tr=[];S.ta=0;F.eco.gris(e,S)},fase:function(e,S){una("esp","¡Ahora te refleja!","Cuando brille morado, hace todo al revés que tú")},mueve:function(e,S){F.eco.gris(e,S)},
 gris:function(e,S){var a=dado(S)*TAU;S.gr=[0,1,2].map(function(i){var q=alcanza(S.cx,S.cy,MA.cos(a+i*TAU/3)*72,MA.sin(a+i*TAU/3)*62);return{x:q[0],y:q[1],ar:0}})},
 hace:function(S,s){var i=S.tr.length-1-MA.round(s/.05);return S.tr[MA.max(0,i)]},
 copia:function(e,S,lv,mir){S.co={t:0,m:mir?1:0,d:mir?7:10};S.gr.forEach(function(q){q.ar=0});if(mir){S.co.cx=S.cx;S.co.cy=S.cy}
  manda(e,S,function(e,S,dt){var c=S.co,P=R_().P;if(!c)return suelta(e,S);c.t+=dt;var q=c.m?[2*c.cx-P.x,2*c.cy-P.y]:F.eco.hace(S,3);if(!q)return;if(c.t<.9){esconde(e,S);S.fix=[q[0],q[1]];return}if(!c.v){c.v=1;aparece(e,S);G().burst(q[0],q[1]-16,CI,14);snd("glitch",{gap:.2})}
   S.fix=[q[0],q[1]];e.x=q[0];e.y=q[1];for(var i=0;i<S.gr.length;i++){var r=S.gr[i];if((c.m||r.ar)&&hyp(r.x-q[0],(r.y-q[1])*1.2)<15){G().burst(r.x,r.y-18,VD,26);S.co=null;suelta(e,S);golpe(e,.06);if(!e.dead)cansa(e,3.8,"¡Paradoja!","Se topó con su propio pasado: pégale");F.eco.gris(e,S);return}}
   if(c.t>c.d){S.co=null;suelta(e,S)}},14)},
 tick:function(e,S,dt,R,P){S.ta-=dt;while(S.ta<=0){S.ta+=.05;S.tr.push([P.x,P.y]);if(S.tr.length>130)S.tr.shift()}var c=S.co;if(c&&(e.tired>0||!S.ctrl))S.co=c=null;
  S.gr.forEach(function(r){if(c&&!c.m&&!r.ar&&hyp(P.x-r.x,(P.y-r.y)*1.2)<14){r.ar=R.t+3;snd("sube",{gap:.3});letra(P.x,P.y-44,"SEMBRADA",VD)}if(r.ar&&R.t>r.ar+.8)r.ar=0});
  if(c&&!c.m&&S.ph>1&&c.t>1){var q=F.eco.hace(S,5.2);if(q&&!(S.hc>0)&&hyp(P.x-q[0],P.y-q[1])<11){S.hc=1;hitP(e.dmg*.7,"otro eco")}S.hc=(S.hc||0)-dt}},
 piso:function(g,e,S,t){var c=S.co,i,R=R_();if(c&&!c.m){for(i=S.tr.length-2,j=0;i>=0&&j<60;i-=2,j+=2){var q=S.tr[i],j;if((i+MA.floor(t*20))%4<2)px(g,q[0]-1,q[1],3,2,AM)}var h=F.eco.hace(S,3);if(h&&c.t<.9)avE(g,h[0],h[1],18,c.t/.9,t)}
  if(c&&c.m){seg(g,c.cx,c.cy-110,c.cx,c.cy+110,"#b07aff",1,8,MA.floor(t*12));seg(g,c.cx-120,c.cy,c.cx+120,c.cy,"#b07aff",1,8,MA.floor(t*12));if(c.t<.9)avE(g,2*c.cx-R.P.x,2*c.cy-R.P.y,18,c.t/.9,t)}S.gr.forEach(function(r){if(!r.ar)okE(g,r.x,r.y+1,14,t,.24);else aro(g,r.x,r.y+1,14,AM,2)})},
 ents:function(E,e,S,t){S.gr.forEach(function(r,i){E.push({y:r.y,vi:{pel:function(g){pie(g,grieta(MA.floor(t*8)+i,r.ar?1:0),r.x,r.y+2)}}})});var c=S.co;if(c&&!c.m&&S.ph>1&&c.t>.5){var q=F.eco.hace(S,5.2);if(q)E.push({y:q[1],vi:{pel:function(g){var P=R_().P,f=MA.floor(t*10)%6,s=N.heroF(P.id,"run",f);g.globalAlpha=c.t<1?.4:.85;pie(g,N.flashF(s,"eco2"+P.id+f,"#b03a7a"),q[0],q[1]+3);g.globalAlpha=1}}})}},
 alto:function(g,e,S,t){var c=S.co,R=R_();if(!c)return;tip(g,c.m?"TE REFLEJA: LLEVALO A UNA GRIETA":"CRUZA UNA GRIETA Y NO REGRESES",c.m?"#b07aff":VD);S.gr.forEach(function(r){if(r.ar)tx(g,MA.max(0,MA.ceil(r.ar-R.t))+"...",r.x,r.y-44,AM);else if(!guia(g,r.x,r.y,VD))flecha(g,r.x,r.y-38,VD,t)})}};
A.pCopia=function(e,o,lv){var S=st(e);F.eco.copia(e,S,lv,0);una("eco","¡Repite tus pasos!","Va por donde pasaste hace 3 s. Cruza una grieta y espera");say(e,"Ya hiciste eso. Yo lo hago mejor.");snd("tiempo");return{t:1.2}};
A.pEspejo=function(e,o,lv){var S=st(e);F.eco.copia(e,S,lv,1);say(e,"Mírate al espejo.");snd("tiempo");return{t:1.2}};
ley("eco",["Soy tú… pero tres segundos tarde.","¿Y si mejor te reflejo?"],[["pCopia",{a:"abanico",s:"data",c:"#2cf5ff",n:5,vol:2}],["pEspejo",{a:"abanico",s:"data",c:"#b07aff",n:7,vol:2},"pCopia",{a:"espiral",s:"data",c:"#2cf5ff",arms:2,dur:2}]]);

/* ---------- MARIACHI FANTASMA: la serenata ----------
   Tiende cinco cuerdas y por ellas corren notas: agarra las doradas, saca la vuelta a las moradas y no pises la cuerda que va a sonar.
   Fase 2: a media canción grita y todo se voltea: cambia el sentido y las notas malas se vuelven buenas. */
function nota(b,f){return spr("nta"+b+f%2,17,19,b?{c:"#ffc62e",w:"#fff6c8"}:{c:"#a83af0",w:"#ffd0f4"},function(s){var y=f%2;s.ell(5.4,14-y,3.4,2.8,"c",flat(2));s.rect(7.4,3-y,1.8,11,"c",flat(2));s.poly([7.4,3-y,14,5-y,14,9-y,7.4,7-y],"c",flat(3));s.rect(4,12.6-y,1.6,1.4,"w",flat(4),{on:1});if(!b)s.dots([13,13,15,15,13,15,15,13],"#ff3d4d")})}
F.mariachi={ciclo:1,fase:function(e,S){S.se=null;una("fals","¡Ay, ay, ay!","Cuando grite, las notas buenas y malas se cambian")},
 canta:function(e,S,lv){var P=R_().P;S.se={t:0,d:lv>1?10.5:9.5,x:rd(P.x),y:rd(P.y),h:27,no:[],cu:[],n:0,ns:.9,cs:1.6,dir:-1,inv:0,ne:lv>1?6:5};
  manda(e,S,function(e,S,dt){var q=S.se,P=R_().P,i,o;if(!q)return suelta(e,S);q.t+=dt;var tx0=q.x+(e.x>q.x?1:-1)*70,ty0=q.y-q.h*2-34;e.x+=(tx0-e.x)*MA.min(1,dt*2);e.y+=(ty0-e.y)*MA.min(1,dt*2);e.st=q.cu.some(function(c){return c.t<.8})?"tele":"";
   if(lv>1&&!q.gr&&q.t>4.4){q.gr=q.t;snd("silbato");say(e,"¡Ay, ay, ay, ayyy!");letra(P.x,P.y-46,"TODO AL REVES!","#ff4fd8")}if(q.gr&&!q.inv&&q.t>q.gr+.9){q.inv=1;q.dir=1}
   if((q.ns-=dt)<=0&&q.t<q.d-2){q.ns=.52;var l=MA.floor(rnd(0,5));if(l===q.ul)l=(l+2)%5;q.ul=l;var b=MA.random()<.6?1:0;q.no.push({x:q.x-q.dir*134,l:l,b:b})}
   if((q.cs-=dt)<=0&&q.t<q.d-1.2){q.cs=lv>1?1.7:1.9;var c1=cl(rd((P.y-q.y)/q.h)+2,0,4);q.cu.push({l:c1,t:0,h:0});if(lv>1)q.cu.push({l:(c1+2+MA.floor(rnd(0,2)))%5,t:0,h:0});snd("aviso",{gap:.2,pitch:1.3})}
   for(i=q.no.length-1;i>=0;i--){o=q.no[i];o.x+=q.dir*(66+q.t*2.4)*dt;var y=q.y+(o.l-2)*q.h;if(MA.abs(o.x-q.x)>142){q.no.splice(i,1);continue}if(MA.abs(P.x-o.x)<14&&MA.abs(P.y-y)<12){q.no.splice(i,1);if(!!o.b!==!!q.inv){q.n++;snd("gema",{gap:0,pitch:1+q.n*.12});G().spark(o.x,y-6,"#ffc62e",8);letra(P.x,P.y-42,q.n+"/"+q.ne,"#ffc62e");golpe(e,.006);if(e.dead)return;if(q.n>=q.ne){S.se=null;suelta(e,S);golpe(e,.03);if(!e.dead)cansa(e,4,"¡Se le quebró la voz!","Le acompañaste la canción: pégale");return}}else hitP(e.dmg*.5,"una nota falsa")}}
   for(i=q.cu.length-1;i>=0;i--){o=q.cu[i];o.t+=dt;if(o.t>.85&&!o.s){o.s=1;snd("rebote",{gap:0,pitch:.8+o.l*.15})}if(o.t>.85&&!o.h&&MA.abs(P.y-(q.y+(o.l-2)*q.h))<7&&MA.abs(P.x-q.x)<134){o.h=1;hitP(e.dmg*.7,"una cuerda")}if(o.t>1.2)q.cu.splice(i,1)}
   if(q.t>q.d){S.se=null;suelta(e,S);e.pt=1.2}},13)},
 tick:function(e,S){if(e.tired>0)S.se=null},
 piso:function(g,e,S,t){var q=S.se;if(!q)return;var i,k=cl(q.t/.5,0,1),w=rd(136*k);g.globalAlpha=.42;px(g,q.x-w,q.y-q.h*2-13,w*2,q.h*4+26,"#120a28");g.globalAlpha=1;borde(g,caja(q.x,q.y,w*2,q.h*4+26),q.gr&&!q.inv&&MA.floor(t*12)%2?"#ff4fd8":"#6a4aa8",1);
  for(i=0;i<5;i++){var y=q.y+(i-2)*q.h,c=null;q.cu.forEach(function(o){if(o.l===i)c=o});if(c&&c.t<=.85){g.globalAlpha=.2+.35*c.t;px(g,q.x-w,y-7,w*2,14,RJ);g.globalAlpha=1;px(g,q.x-w,y-7,w*2,1,RJ);px(g,q.x-w,y+6,w*2,1,RJ);px(g,q.x-w,y,w*2,1,MA.floor(t*14)%2?W:AM)}else if(c){for(var x=-w;x<w;x+=5)px(g,q.x+x,y+MA.sin(x*.5+t*60)*5,5,2,x%10?"#fff36b":W)}else{px(g,q.x-w,y+1,w*2,1,K);px(g,q.x-w,y,w*2,1,"#8a80b8")}}
  q.no.forEach(function(o){var y=q.y+(o.l-2)*q.h,b=!!o.b!==!!q.inv;if(b)okE(g,o.x,y+2,10,t,.28);put(g,nota(b?1:0,MA.floor(t*6+o.l)),o.x,y-5)})},
 alto:function(g,e,S,t){var q=S.se;if(!q)return;tip(g,q.gr&&!q.inv?"SE VOLTEA!":"AGARRA LAS DORADAS "+q.n+"/"+q.ne,q.gr&&!q.inv?"#ff4fd8":"#ffc62e")}};
A.pSerenata=function(e,o,lv){var S=st(e);F.mariachi.canta(e,S,lv);una("ser","¡Serenata!","Agarra las notas doradas y no pises la cuerda que va a sonar");say(e,"¡Esta va pa'l desvelado!");snd("aviso");return{t:1.3}};
A.pGrito=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";for(var i=0;i<2+lv;i++)zona(S,{p:sector(e.x,e.y-4,50+i*34,.78,a-.6,a+.6,18+i*34),w:.8+i*.22,dmg:e.dmg*.7,src:"el grito",c:"#ffd0f4",s:"silbato"});BO.later(e,1.1,function(){if(!S.ctrl)e.st=""});say(e,"¡Ajúa!");snd("aviso");return{t:2.1}};
ley("mariachi",["¡Ay, ay, ay, ay!","¡Canta y no llores!"],[["pSerenata","pGrito",{a:"abanico",s:"nota",c:"#ffc62e",n:5,vol:2}],["pSerenata","pGrito",{a:"espiral",s:"nota",c:"#ffc62e",arms:2,dur:2}]]);

/* ---------- LA RATA DEL METRO: te robó ----------
   Si te alcanza se lleva parte de tus chips y ahora la que huye es ella: córretela o ármale una ratonera con queso. Nada se pierde: al vencerla te los regresa.
   Fase 2: se mete por las coladeras; la tapa que tiembla es por donde va a salir. */
function coladera(f){return spr("cola"+f,33,19,{p:"#4a4a68",d:"#1a1630"},function(s){var x=f?1:0;s.ell(16.5,10,13.6,7,"p",flat(2));s.ell(16.5+x,9-f,11,5.2,"d",flat(f?0:1),{on:1});for(var i=0;i<4;i++)s.rect(9+i*4.4+x,6-f,1.8,7,"p",flat(3),{on:1})})}
function ratonera(ar,f){return spr("rtn"+ar+f,37,25,{m:"#b06a34",o:"#6a3a20",a:"#c8d0e8",q:"#ffc62e",r:RJ},function(s){s.poly([3,12,28,9,34,17,8,22],"m",flat(2));s.poly([8,22,34,17,34,20,8,24.4],"o",flat(2));if(ar===2){s.cap(8,14,30,14,1.2,"a",flat(3));s.cap(8,20,30,17,1.2,"a",flat(2))}else{s.cap(6,12,4,5,1,"a",flat(2));s.cap(4,5,24,2.6,1,"a",flat(3));s.cap(24,2.6,27,9.4,1,"a",flat(2))}if(ar===1){s.poly([14,16-f,23,13-f,23,17.6-f,14,19.6-f],"q",flat(2));s.poly([14,16-f,20,11.6-f,23,13-f],"q",flat(3));s.rect(17,16-f,1.6,1.4,"o",flat(2),{on:1})}else if(!ar)s.ell(18,16,2,1.2,"r",flat(3),{on:1})})}
F.rataMetro={ciclo:1,ini:function(e,S){S.deb=0;F.rataMetro.pon(S)},mueve:function(e,S){F.rataMetro.pon(S)},fase:function(e,S){una("col","¡Se mete a las coladeras!","La tapa que tiembla es por donde sale")},
 pon:function(S){var a=dado(S);S.co=[0,1,2,3].map(function(i){var q=alcanza(S.cx,S.cy,MA.cos(a+i*TAU/4+.7)*98,MA.sin(a+i*TAU/4+.7)*86);return{x:q[0],y:q[1]}});S.tp=[0,1].map(function(i){var q=alcanza(S.cx,S.cy,(i?52:-52),(i?26:-26));return{x:q[0],y:q[1],ar:0,t:0}})},
 devuelve:function(e,S,b){var n=S.bot|0;if(!n)return;S.bot=0;S.deb=MA.max(0,S.deb-n);R_().chips+=n+b;letra(R_().P.x,R_().P.y-46,"+"+(n+b)+" CHIPS","#ffd23c");snd("moneda")},
 huye:function(e,S,lv){S.c=null;S.hu={t:0,d:lv>1?10:9,i:-1,pa:0,dm:0,lv:lv};
  manda(e,S,function(e,S,dt){var h=S.hu,P=R_().P;if(!h)return suelta(e,S);h.t+=dt;
   if(hyp(P.x-e.x,P.y-e.y)<40&&h.t>1.3&&!h.ab||h.dm>e.max*.055){P.inv=MA.max(P.inv,.5);S.hu=null;suelta(e,S);F.rataMetro.devuelve(e,S,5);golpe(e,.04);if(!e.dead)cansa(e,3,"¡La alcanzaste!","Soltó el botín: pégale");return}
   if(h.t>h.d&&!h.ab){S.hu=null;suelta(e,S);letra(e.x,e.y-e.h,"SE ESCAPO",RJ);if(!R_().mirror){e.hp=MA.min(e.max,e.hp+e.max*.03);S.hp=e.hp}say(e,"¡Con esto ceno!");return}
   if(h.ab){h.ab-=dt;esconde(e,S);var o=S.co[h.i];S.fix=[o.x,o.y];if(h.ab<=0){h.ab=0;aparece(e,S,o.x,o.y);h.pa=.35;G().burst(o.x,o.y,"#8a84a8",10);snd("woosh",{gap:.1})}return}
   if(h.pa>0){h.pa-=dt;return}
   if(h.i<0){var b=-1,bd=-1;S.co.forEach(function(c,i){var d=hyp(c.x-P.x,c.y-P.y)-(i===h.u?999:0);if(d>bd){bd=d;b=i}});h.i=b}
   var g0=S.co[h.i],q=null;S.tp.forEach(function(p){if(p.ar===1&&(segD(p.x,p.y,e.x,e.y,g0.x,g0.y)<74||hyp(p.x-e.x,p.y-e.y)<80))q=p});var tg=q||g0,dx=tg.x-e.x,dy=tg.y-e.y,l=hyp(dx,dy)||1,v=(h.t<1.1?170:q?84:98)*dt;if(l>v){e.x+=dx/l*v;e.y+=dy/l*v;h.st=(h.st||0)+(hyp(e.x-(h.lx||0),e.y-(h.ly||0))<.4?dt:0);h.lx=e.x;h.ly=e.y;e.dash=.1;if(h.st>.4){h.st=0;h.u=h.i;h.i=-1}return}
   e.dash=0;if(q){q.ar=2;q.t=6;S.hu=null;suelta(e,S);snd("golpe");snd("critico");G().shake(5);letra(q.x,q.y-34,"ZAS!","#ffd23c");F.rataMetro.devuelve(e,S,10);golpe(e,.06);if(!e.dead)cansa(e,4,"¡Cayó en la ratonera!","El queso nunca falla: pégale");return}
   h.u=h.i;if(lv>1){var j=(h.i+1+MA.floor(rnd(0,3)))%4;h.i=j;h.ab=.95;G().burst(e.x,e.y,"#8a84a8",8);snd("trinquete");h.u=j;BO.later(e,1,function(){if(S.hu===h)h.i=-1})}else{h.i=-1;h.pa=.7}},14)},
 tick:function(e,S,dt,R,P,dmg){if(S.hu){S.hu.dm+=dmg;if(e.tired>0){S.hu=null;F.rataMetro.devuelve(e,S,5)}else if(!S.ctrl)S.hu=null}S.tp.forEach(function(p){if(p.ar===2){if((p.t-=dt)<=0)p.ar=0}else if(!p.ar&&hyp(P.x-p.x,P.y-p.y)<17){p.ar=1;snd("trinquete");letra(P.x,P.y-42,"QUESO PUESTO","#ffc62e")}})},
 fin:function(e,S){if(S.deb>0){var n=S.deb;S.deb=S.bot=0;var R=R_();if(R){R.chips+=n;letra(R.P.x,R.P.y-50,"+"+n+" RECUPERADOS","#ffd23c")}}},
 piso:function(g,e,S,t){drC(g,S,e,t);var h=S.hu;S.co.forEach(function(c,i){var ab=h&&h.ab&&h.i===i,j=ab&&MA.floor(t*18)%2;put(g,coladera(ab?1:0),c.x+(j?1:0),c.y);if(ab)avE(g,c.x,c.y,19,1-h.ab/.95,t)});if(h&&!h.ab&&h.i>=0)seg(g,e.x,e.y,S.co[h.i].x,S.co[h.i].y,AM,2,10,MA.floor(-t*14));S.tp.forEach(function(p){if(!p.ar)okE(g,p.x,p.y,19,t,.26);else if(p.ar===1)aro(g,p.x,p.y,74,"#6a5a2a",1)})},
 ents:function(E,e,S,t){S.tp.forEach(function(p){E.push({y:p.y-6,vi:{pel:function(g){put(g,ratonera(p.ar,p.ar===1?MA.floor(t*4)%2:0),p.x,p.y-4)}}})})},
 alto:function(g,e,S,t){var h=S.hu;if(h){if(!guia(g,e.x,e.y-20,"#ffd23c")&&!h.ab){var y=e.y-e.h-4;px(g,e.x-7,y-9,15,12,K);px(g,e.x-6,y-8,13,10,"#c8944a");px(g,e.x-6,y-8,13,2,"#ffd9a0");tx(g,"$",e.x+1,y-7,"#ffd23c")}tip(g,"AGARRALA! "+MA.max(0,MA.ceil(h.d-h.t)),"#ffd23c")}else if(!(e.tired>0)&&S.t<12&&!S.tp.some(function(p){return p.ar===1}))tip(g,"PISA LA RATONERA PARA ARMARLA",VD)}};
A.pRobo=function(e,o,lv){var S=st(e);carga(e,S,{w:.85,len:220,sp:320,an:28,paso:function(e,S){var R=R_(),P=R.P;if(P.inv>.71||P.roll>0||P.down||hyp(P.x-e.x,P.y-e.y)>38)return 0;var n=MA.min(40,MA.ceil((R.chips||0)*.15));if(n>0){R.chips-=n;S.bot=n;S.deb+=n;letra(P.x,P.y-46,"-"+n+" CHIPS",RJ)}hitP(e.dmg*.35,"la rata");P.inv=MA.max(P.inv,.8);snd("no");una("rob","¡Te robó!","Alcánzala o ármale la ratonera: se los tienes que quitar");say(e,"¡Con permisito!");F.rataMetro.huye(e,S,lv);return 2},fin:function(e){cansa(e,1.7)}});return{t:1.2}};
ley("rataMetro",["¡Próxima estación: tu cartera!","¡Me voy por la coladera!"],[["pRobo",{a:"invoca",t:["rata"],n:4},"pRobo",{a:"vias"}],["pRobo",{a:"vias"},"pRobo","grietas"]]);

/* ---------- EL PIÑATERO: la piñata colgada ----------
   Cuelga una piñata que se columpia sobre ti. Pégale tú: cuando truena suelta dulces, y si le cae encima al piñatero lo deja noqueado.
   Fase 2: cuelga dos, y la roja viene llena de cuetes. */
function pestrella(s,f,tl,ro){var c=ro?["#ff3d4d","#ffc62e","#ffffff"]:["#ff4fd8","#2cd8f0","#ffc62e"],i,a;for(i=0;i<5;i++){a=i/5*TAU-1.57+(f%2?.06:-.06);s.poly([22+MA.cos(a-.42)*10,22+MA.sin(a-.42)*10,22+MA.cos(a)*19,22+MA.sin(a)*19,22+MA.cos(a+.42)*10,22+MA.sin(a+.42)*10],c[i%2],flat(2));s.rect(22+MA.cos(a)*15-1,22+MA.sin(a)*15-1,3,2,c[2],flat(3),{on:1})}s.ell(22,22,10.6,10.6,c[2],flat(2));for(i=0;i<3;i++)s.rect(12,17+i*4,20,1.6,c[i%2],flat(2),{on:1});s.rect(17,18,3,4,K,null,{fx:1});s.rect(24,18,3,4,K,null,{fx:1});s.rect(18,18,1,1,W,null,{fx:1});s.rect(25,18,1,1,W,null,{fx:1});if(tl)s.rect(19,25,6,3,K,null,{fx:1});else s.rect(19,25,6,1,K,null,{fx:1})}
alta("pestrella","Piñata colgada","Se columpia sobre ti. Truénala encima del Piñatero.",45,45,[60,0,9,13,2,"p_pin"],function(s,f,tl){pestrella(s,f,tl==="tele",0)});
alta("pcuetes","Piñata de cuetes","La roja trae cuetes: truénala y aléjate.",45,45,[60,0,9,13,2,"p_pin"],function(s,f,tl){pestrella(s,f,tl==="tele",1)});
F.pinatero={ciclo:1,ini:function(e,S){S.pi=[]},fase:function(e,S){una("cue","¡Ahora con cuetes!","La piñata roja truena en pedazos: rómpela y aléjate")},
 tick:function(e,S,dt,R,P){var L=vivos("pestrella").concat(vivos("pcuetes")),i,q,o;
  for(i=0;i<L.length;i++){q=L[i];o=q._pp||(q._pp={f:rnd(0,6),ax:P.x,ay:P.y-4,h:0});if(S.pi.indexOf(q)<0)S.pi.push(q);o.h=MA.min(1,o.h+dt);o.f+=dt*(q.t==="pcuetes"?2.15:1.9);var dx=P.x-o.ax,dy=P.y-o.ay,l=hyp(dx,dy)||1;if(l>3){o.ax+=dx/l*22*dt;o.ay+=dy/l*22*dt}var s=MA.sin(o.f),v=q.t==="pcuetes",A2=v?58:76;o.gx=o.ax+(v?s*22:s*A2);o.gy=o.ay+(v?s*A2:0);o.z=s*s*26+(1-o.h)*150;q.x=o.gx;q.y=o.gy-o.z*.5;q.cdx=q.cdy=0;q.dmg=o.z>17?0:9;q.kx=q.ky=0;q.stun=0;q.slow=0}
  for(i=S.pi.length-1;i>=0;i--){q=S.pi[i];if(!q.dead)continue;S.pi.splice(i,1);o=q._pp||{gx:q.x,gy:q.y};if(!(q.hp<=0))continue;snd("cofre");for(var j=0;j<5;j++)G().drop("chip",o.gx+rnd(-24,24),o.gy+rnd(-14,14),1);if(MA.random()<.35&&!R.pk.sed)G().drop("heart",o.gx,o.gy);G().burst(o.gx,o.gy-14,"#ff4fd8",16);G().burst(o.gx,o.gy-14,"#ffc62e",16);
   if(q.t==="pcuetes")for(j=0;j<5;j++)zona(S,{e:[o.gx+MA.cos(j/5*TAU)*44,o.gy+MA.sin(j/5*TAU)*34,20],w:1+j*.1,dmg:e.dmg*.8,src:"un cuete"});
   if(hyp(o.gx-e.x,(o.gy-e.y)*1.2)<82){golpe(e,.08);if(!e.dead)cansa(e,3.8,"¡Le cayó encima!","Quedó noqueado con su propia piñata")}else cansa(e,1.9,"¡Se rompió!","Se puso a llorar por su piñata")}},
 piso:function(g,e,S,t){S.pi.forEach(function(q){var o=q._pp;if(!o||q.dead)return;var v=q.t==="pcuetes",i;for(i=-10;i<=10;i++){var s=MA.sin(i/10*1.57),x=o.ax+(v?s*22:s*76),y=o.ay+(v?s*58:0),pe=s*s*26<17;px(g,x-1,y,3,2,pe?RJ:"#7a3a4a")}som(g,o.gx,o.gy,14-o.z*.2,.5);if(o.z<=17)aro(g,o.gx,o.gy,17,MA.floor(t*10)%2?W:RJ,1)})},
 alto:function(g,e,S,t){S.pi.forEach(function(q){var o=q._pp;if(!o||q.dead)return;var x0=o.ax,y0=o.ay-190,x1=q.x,y1=q.y-44;seg(g,x0,y0,x1,y1,K,3);seg(g,x0,y0,x1,y1,"#c8944a",1);barra(g,q.x,q.y-52,26,q.hp/q.max,"#ff4fd8");if(guia(g,q.x,q.y-20,VD))return});if(S.pi.length&&(S.t<20||MA.floor(t*.4)%2))tip(g,hyp(e.x-R_().P.x,e.y-R_().P.y)<90?"TRUENALA AQUI!":"TRUENALA ENCIMA DE EL",VD)}};
A.pCuelga=function(e,o,lv){var S=st(e);if(R_().mirror)return{t:1};var a=vivos("pestrella").length,b=vivos("pcuetes").length,hp=e.max*.045;if(a&&(lv<2||b))return{t:.4};if(!a)nace("pestrella",R_().P.x,R_().P.y-10,{hp:hp,max:hp});if(lv>1&&!b)nace("pcuetes",R_().P.x,R_().P.y+10,{hp:hp*.8,max:hp*.8});una("pin","¡Dale, dale, dale!","Pégale a la piñata cuando ande cerca de él");say(e,"¡Dale, dale, dale!");snd("silbato");return{t:1.8}};
A.pPalazo=function(e,o,lv){var S=st(e),P=R_().P,a=MA.atan2(P.y-e.y,P.x-e.x),n=lv>1?2:1;e.st="tele";for(var i=0;i<n;i++)zona(S,{p:sector(e.x,e.y-4,92,.78,a-1+(i?.6:0),a+.8+(i?.6:0)),w:.85+i*.45,dmg:e.dmg,src:"el palo",c:"#ffd9a0",s:"swing"});BO.later(e,1,function(){if(!S.ctrl)e.st=""});snd("aviso");return{t:1.8+n*.3}};
A.pDulceria=function(e,o,lv){var S=st(e),n=4+lv*2;for(var i=0;i<n;i++)(function(i){BO.later(e,i*.16,function(){if(e.dead||e.tired>0)return;var P=R_().P,x=P.x+(i?rnd(-80,80):0),y=P.y+(i?rnd(-60,60):0);zona(S,{e:[x,y,18],w:.95,dmg:e.dmg*.6,src:"la colación",c:pick(["#ff4fd8","#2cf5ff","#ffd23c"]),s:"golpe"})})})(i);snd("aviso");return{t:1.7+n*.16}};
ley("pinatero",["¡Dale, dale, dale!","¡No pierdas el tino!"],[["pCuelga","pPalazo","pDulceria"],["pCuelga","pPalazo","pDulceria","pPalazo"]]);

/* esbirros propios para tres minijefes que usaban bugs prestados */
alta("tuerquita","Tuerquita","Gente del Toro Mecánico: una tuerca que se le zafó y anda brava.",17,17,[12,46,6,7,1,"chase"],function(s,f){var L=[],a0=f%4*.26,y=f%2?-1:0;for(var i=0;i<6;i++)L.push(8.5+MA.cos(a0+i/6*TAU)*6,7.6+y+MA.sin(a0+i/6*TAU)*5.6);s.cap(6,12+y,5.6-f%2,15.4,1,"#5a6488",1);s.cap(11,12+y,11.4+f%2,15.4,1,"#5a6488",1);s.poly(L,"#b8c2e0",flat(2));s.ell(8.5,7.6+y,3.4,3.2,"#2a2440",flat(1),{on:1});s.rect(6.6,6.4+y,1.4,2,"#ffc62e",null,{fx:1});s.rect(9.4,6.4+y,1.4,2,"#ffc62e",null,{fx:1})});
alta("notita","Notita Desafinada","Gente del Mariachi Fantasma: flota y chilla.",15,19,[9,52,6,6,1,"swarm"],function(s,f){var y=[0,1,2,1][f%4];s.ell(5.6,13+y*.5,4.2,3.6,"#ffc62e",flat(2));s.rect(8.2,2+y*.5,1.8,11,"#ffc62e",flat(3));s.poly([8.2,2+y*.5,13.6,4+y*.5,12.6,8.4+y*.5,10,6+y*.5],"#ff7a24",flat(2));s.rect(3.6,11.6+y*.5,1.4,2,K,null,{fx:1});s.rect(6.6,11.6+y*.5,1.4,2,K,null,{fx:1})});
alta("cajita","Cajita Frágil","Gente del Montacargas Loco: embiste con todo y etiqueta.",19,19,[20,34,8,8,1,"charger"],function(s,f,tl){var y=f%2?-1:0,t=tl==="tele";s.cap(6,14+y,5-f%2,17.2,1,"#6a3a20",1);s.cap(13,14+y,14+f%2,17.2,1,"#6a3a20",1);s.rect(3,4+y,13,11,t?"#ff7a5a":"#c8803c",flat(2));s.rect(3,4+y,13,2.4,"#e8b070",flat(3),{on:1});s.rect(13,6+y,3,9,"#7a4426",flat(2),{on:1});s.rect(8.4,4+y,2,11,"#fff2d0",flat(2),{on:1});s.rect(5,8+y,1.6,t?3:2,K,null,{fx:1});s.rect(11,8+y,1.6,t?3:2,K,null,{fx:1});s.rect(6.6,12+y,4,1,K,null,{fx:1})});
PE.GENTE={toro:["tuerquita","tuerquita","globo"],mariachi:["notita","notita","calaverita"],montacargas:["cajita","cajita","tortilla"]};

/* ======================= 5 · MOMENTO FIRMA DE CADA JEFE DE NIVEL ======================= */
var B=PE.B;
/* TODO sale de R.arena (x, y, r = medio ancho, ry = medio alto): si la arena se cierra, los momentos se acomodan solos */
function ruedo(){var R=R_(),Q=R&&R.arena;return Q&&!Q.end?Q:PE.Q}
function qa(Q){return Q.ry/Q.r}function za(Q){return cl(Q.r/175,.6,1.25)}function RD(Q){return MA.min(108,Q.r*.64)}
function posa(e,x,y,dt,v){e.x+=(x-e.x)*MA.min(1,dt*(v||2.4));e.y+=(y-e.y)*MA.min(1,dt*(v||2.4))}
function arriba(e,S,M,dt,Q){posa(e,Q.x,Q.y-Q.ry*.62,dt)}
function gana(e,s,f,t,d){golpe(e,f);if(!e.dead)cansa(e,s,t,d);return 1}
/* mientras dura el momento, rozar al jefe no pega: solo pega lo que se avisa */
function sinToque(e){if(e.beh!=="healer"){e._be=e.beh;e.beh="healer"}}
function conToque(e){if(e.beh==="healer"&&e._be)e.beh=e._be}
function arena(g,Q,c,a){g.globalAlpha=a;ell(g,Q.x,Q.y,Q.r*.97,Q.ry*.97,c);g.globalAlpha=1}

/* EL REY BACHE · el socavón: jala todo; si se traga tres conitos, se tapa */
B.bache={max:9,go:function(e,S,M,R,P,Q){M.x=Q.x;M.y=Q.y+8;M.n=0;M.r=0;for(var i=0;i<4;i++)nace("conito",Q.x+MA.cos(i*1.57+.6)*Q.r*.78,Q.y+MA.sin(i*1.57+.6)*Q.ry*.78);una("soc","¡Se abrió un socavón!","Ponte del otro lado del hoyo: los conitos brincan hacia ti y se lo tragan");say(e,"¡Se va a tragar la calle entera!");snd("grieta");snd("aviso")},
 lugar:arriba,
 tick:function(e,S,M,dt,R,P,Q){if(M.t<1.3)return 0;if(!M.a){M.a=1;snd("explosion");G().shake(6)}M.r=M.t>7.6?MA.max(0,58-(M.t-7.6)*60):MA.min(58,16+(M.t-1.3)*42);var dx=M.x-P.x,dy=(M.y-P.y)/.62,d=hyp(dx,dy)||1,L=M.r*2.5;
  if(d<L){var v=(12+42*(1-d/L))*dt;N.MAP.move(P,dx/d*v,dy/d*v*.62,5,3,0);if(d<M.r*.62&&!(M.hc>0)){M.hc=1;hitP(e.dmg*.9,"el socavón");jala(-dx/d*290,-dy/d*220,.34)}}M.hc=(M.hc||0)-dt;M.gc=(M.gc||0)-dt;/* tus armas también tumban conitos: siguen llegando del lado contrario al tuyo para que el hoyo quede en medio */if((M.sp=(M.sp==null?.6:M.sp)-dt)<=0&&M.t<6.8){M.sp=1.05;if(vivos("conito").length<6){var ba=MA.atan2(M.y-P.y,M.x-P.x)+rnd(-.5,.5),co=nace("conito",M.x+MA.cos(ba)*96*za(Q),M.y+MA.sin(ba)*66*za(Q));if(co)co.jc=.5}}
  for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||q.boss||q.t!=="conito")continue;dx=M.x-q.x;dy=(M.y-q.y)/.62;d=hyp(dx,dy)||1;if(d<150){var u=d<M.r*1.3?72:18;q.x+=dx/d*u*dt;q.y+=dy/d*u*.65*dt}if(d<M.r*.55&&M.r>40&&!(M.gc>0)){M.gc=.45;q.dead=1;M.n++;G().burst(M.x,M.y,"#ff7a1f",12);letra(M.x,M.y-24,"TAPA "+M.n+"/3",VD);snd("golpe");if(M.n>=3)return gana(e,3.4,.04,"¡Se tapó el socavón!","Los conitos lo rellenaron: pégale")}}return M.t>8.5},
 piso:function(g,e,S,t,M){if(!M)return;if(M.t<1.3){avE(g,M.x,M.y,58,M.t/1.3,t);for(var i=0;i<7;i++){var a=i*.9+.3;seg(g,M.x,M.y,M.x+MA.cos(a)*(20+M.t*34),M.y+MA.sin(a)*(20+M.t*34)*.6,K,2)}return}var r=M.r;if(r<3)return;ell(g,M.x,M.y,r+4,(r+4)*.62,"#6a5a72");ell(g,M.x,M.y+1,r+1,(r+1)*.62,"#3a2e48");ell(g,M.x,M.y+3,r-4,r*.62-5,"#191226");ell(g,M.x,M.y+5,r*.62,r*.36,K);aro(g,M.x,M.y,r*.62,RJ,1);for(var j=0;j<12;j++){var b=j/12*TAU+t*.7,q=1-((t*.7+j*.31)%1),z=r*(.5+q*1.5);px(g,M.x+MA.cos(b)*z,M.y+MA.sin(b)*z*.62,3,2,j%2?"#8a7a92":"#5a4a62")}},
 alto:function(g,e,S,t,M){tip(g,M.t<1.3?"SE ABRE EL PISO!":"QUE BRINQUEN AL HOYO "+M.n+"/3",M.t<1.3?RJ:VD)}};

/* LA PIÑATOTA · ¡bolo!: avienta dulces y los dulcitos te los ganan; junta cinco buenos */
function bolo(m,f){return spr("blo"+m+f%2,19,15,{c:m?"#7a1f9a":"#ffc62e",d:m?"#3dff7a":"#ff4fd8",w:W},function(s){var y=f%2;s.poly([5,7+y,1,3+y,1.6,11+y],"d",flat(2));s.poly([14,7+y,18,3+y,17.4,11+y],"d",flat(2));s.ell(9.5,7+y,4.8,4.2,"c",flat(2));s.rect(7,4+y,2,1.6,"w",flat(4),{on:1});if(m)s.dots([8,7+y,11,7+y,8,9+y,9,10+y,10,10+y,11,9+y],K)})}
B.pinatota={max:10,go:function(e,S,M,R,P,Q){M.c=[];M.n=0;for(var i=0;i<11;i++){var a=i*2.4+dado(S),r=(34+dado(S)*84)*za(Q),q=alcanza(Q.x,Q.y,MA.cos(a)*r,MA.sin(a)*r*.68);M.c.push({x:q[0],y:q[1],m:i%4===3?1:0,a:.5+i*.1})}for(i=0;i<3;i++)nace("dulcito",e.x+(i-1)*40,e.y+20);una("bolo","¡Bolo, padrino!","Junta 5 dulces dorados antes que los dulcitos. Los morados pican");say(e,"¡Bolo, padrino, bolo!");snd("cofre")},
 lugar:arriba,
 tick:function(e,S,M,dt,R,P){var i,j,c,q,d;for(i=M.c.length-1;i>=0;i--){c=M.c[i];if(M.t<c.a+.8)continue;if(hyp(P.x-c.x,P.y-c.y)<14){M.c.splice(i,1);if(c.m){letra(P.x,P.y-42,"PICA!",RJ);hitP(e.dmg*.5,"un dulce picoso");P.slow=MA.max(P.slow||0,1)}else{M.n++;R.chips+=2;snd("gema",{gap:0,pitch:1+M.n*.13});letra(P.x,P.y-42,M.n+"/5","#ffc62e");if(M.n>=5)return gana(e,3.4,.04,"¡Se quedó sin dulces!","Le ganaste el bolo: pégale")}continue}}
  for(j=0;j<R.E.length;j++){q=R.E[j];if(q.dead||q.t!=="dulcito"||q.jst===1)continue;var b=null,bd=1e9;for(i=0;i<M.c.length;i++){c=M.c[i];if(c.m||M.t<c.a+.8)continue;d=hyp(c.x-q.x,c.y-q.y);if(d<bd){bd=d;b=c}}if(!b)continue;q.x+=(b.x-q.x)/bd*46*dt;q.y+=(b.y-q.y)/bd*46*dt;if(bd<9){M.c.splice(M.c.indexOf(b),1);letra(q.x,q.y-20,"MIO!","#ff4fd8");snd("mover")}}
  return M.t>9||M.t>2&&!M.c.some(function(c){return!c.m})},
 piso:function(g,e,S,t,M){if(!M)return;M.c.forEach(function(c,i){var k=cl((M.t-c.a)/.8,0,1);if(k<=0)return;som(g,c.x,c.y+3,3+4*k);if(k>=1&&!c.m)okE(g,c.x,c.y+2,11,t+i,.26);var x=e.x+(c.x-e.x)*k,y=(e.y-60)+(c.y-e.y+60)*k-MA.sin(k*MA.PI)*60;put(g,bolo(c.m,MA.floor(t*6+i)),x,y-3)})},
 alto:function(g,e,S,t,M){tip(g,"JUNTA LOS DORADOS "+M.n+"/5","#ffc62e")}};

/* ANTENÓN · sintonía: solo la rebanada con señal es segura y va girando */
var EST=null;function estatica(){if(EST)return EST;EST=[];for(var k=0;k<3;k++){var c=document.createElement("canvas");c.width=420;c.height=40;var g=c.getContext("2d");for(var y=0;y<40;y+=2)for(var x=0;x<420;x+=3){var v=MA.random();g.fillStyle=v<.3?"#c8d0e8":v<.55?"#6a7290":v<.8?"#2a2844":"#0c0a18";g.fillRect(x,y,3,2)}EST.push(c)}return EST}
B.antenon={max:9.5,go:function(e,S,M,R,P,Q){M.a=MA.atan2((P.y-Q.y)/qa(Q),P.x-Q.x);M.v=(dado(S)<.5?1:-1)*.62;M.h=0;una("sin","¡Se fue la señal!","Camina con la rebanada limpia: afuera, la estática pega");say(e,"BUSCANDO SEÑAL…");snd("aviso")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x,Q.y,dt,3)},
 tick:function(e,S,M,dt,R,P,Q){if(M.t<1.8)return 0;if(M.t>4.8&&!M.vu){M.vu=1;M.va=.8;snd("trinquete");letra(P.x,P.y-46,"CAMBIO DE CANAL",AM)}if(M.va>0){M.va-=dt;if(M.va<=0)M.v*=-1}else M.a+=M.v*dt;M.hc=(M.hc||0)-dt;var d=hyp(P.x-Q.x,(P.y-Q.y)/qa(Q));if(d>22&&MA.abs(dif(MA.atan2((P.y-Q.y)/qa(Q),P.x-Q.x),M.a))>.56){M.fu=(M.fu||0)+dt;if(M.fu>.35&&M.hc<=0){M.hc=.95;hitP(e.dmg*.45,"la estática");M.h++}}else M.fu=0;if(M.t>8.6){if(M.h<2)gana(e,3.4,.05,"¡Señal perdida!","Nunca te sacó de sintonía: pégale");return 1}return 0},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var on=M.t>=1.8,p=sector(Q.x,Q.y,Q.r*.98,qa(Q),M.a-.6,M.a+.6);if(!on){arena(g,Q,RJ,.1+.14*M.t/1.8)}else{var im=estatica()[MA.floor(t*14)%3],ry=rd(Q.ry*.98),rx=Q.r*.98,ca=M.a,cm=R_().cam;g.globalAlpha=.55;
   for(var y=-ry;y<ry;y+=2){var Y=rd(Q.y+y);if(Y<cm.y-2||Y>cm.y+N.LH)continue;var w=rx*MA.sqrt(MA.max(0,1-(y/ry)*(y/ry))),a=1e9,b=-1e9,X=[];for(var i=0;i<p.length;i+=2){var j=(i+2)%p.length,yy=Y+1;if((p[i+1]>yy)!==(p[j+1]>yy))X.push(p[i]+(yy-p[i+1])/(p[j+1]-p[i+1])*(p[j]-p[i]))}if(X.length>1){a=MA.min(X[0],X[1]);b=MA.max(X[0],X[1])}var x0=rd(Q.x-w),x1=rd(Q.x+w),sy=((y+ry)*3+MA.floor(t*30)*2)%38;function tira(u,v){if(v-u>0)g.drawImage(im,(u-x0+ry)%40,sy,MA.min(380,v-u),2,u,Y,MA.min(380,v-u),2)}if(b>a){tira(x0,MA.max(x0,rd(a)));tira(MA.min(x1,rd(b)),x1)}else tira(x0,x1)}g.globalAlpha=1}
  okP(g,p,t,.18);var c=MA.cos(M.a),s=MA.sin(M.a)*qa(Q);for(var k=1;k<4;k++){var r=30+k*24+((t*20)%24);seg(g,Q.x+MA.cos(M.a-.3)*r,Q.y+MA.sin(M.a-.3)*r*qa(Q),Q.x+MA.cos(M.a+.3)*r,Q.y+MA.sin(M.a+.3)*r*qa(Q),"#c8ffd8",1)}},
 alto:function(g,e,S,t,M){tip(g,M.va>0?"OJO: SE REGRESA!":"SIGUE LA SEÑAL",M.va>0?AM:VD);var Q=ruedo();if(Q)guia(g,Q.x+MA.cos(M.a)*70,Q.y+MA.sin(M.a)*50,VD)}};

/* EL GUSANO TREN · cambio de vía: jala la palanca y el metro se le va encima a él */
function metro(){return spr("metro",75,41,{o:"#ff7a24",w:"#f4ecd6",v:"#1b2a5a",g:"#3a3656",y:"#fff3a8",c:"#8ff0ff"},function(s){s.poly([2,4,64,4,72,14,73,32,2,32],"o",flat(2));s.rect(2,5,66,5,"w",flat(3),{on:1});s.rect(2,25,71,3,"g",flat(1),{on:1});for(var i=0;i<4;i++){s.rect(7+i*13,12,9,9,"v",flat(2),{on:1});s.rect(7+i*13,12,9,2,"c",flat(3),{on:1})}s.poly([61,11,67,11,71,17,71,21,61,21],"v",flat(2),{on:1});s.rect(69,24,4,4,"y",flat(4),{on:1});[12,28,48,62].forEach(function(x){s.ell(x,35,4,4,"g",flat(2));s.rect(x-1,34,2,2,"w",flat(3),{on:1})})})}
function palanca(l){return spr("pal"+l,25,29,{p:"#5a5a7a",r:RJ,v:VD,w:W},function(s){s.poly([4,27,6,21,19,21,21,27],"p",flat(2));if(l){s.cap(12.5,22,19,8,1.4,"p",flat(3));s.ell(19.4,6.6,3.8,3.8,"v",flat(2))}else{s.cap(12.5,22,6,8,1.4,"p",flat(3));s.ell(5.6,6.6,3.8,3.8,"r",flat(2))}})}
B.tren={max:10,go:function(e,S,M,R,P,Q){M.s=dado(S)<.5?-1:1;M.l=-M.s;M.w=5.2;M.p=0;M.x=Q.x-Q.r-60;M.pl=llega(P.x,P.y,[[Q.x-22,Q.y]])[0]?[Q.x-22,Q.y]:alcanza(P.x,P.y,(Q.x-22-P.x)*.6,(Q.y-P.y)*.6);una("via","¡Viene el metro!","Párate en la palanca: cambia la vía y se lo mandas a él");say(e,"¡Paso, que ahí viene mi compadre!");snd("silbato")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x+Q.r*.45,Q.y+M.s*Q.ry*.45,dt,3)},
 banda:function(Q,s){return s<0?sector(Q.x,Q.y,Q.r*.97,qa(Q),MA.PI,TAU):sector(Q.x,Q.y,Q.r*.97,qa(Q),0,MA.PI)},
 tick:function(e,S,M,dt,R,P,Q){var y=Q.y+M.l*Q.ry*.45;if(M.l!==M.s&&M.t<M.w){var c=hyp(P.x-M.pl[0],(P.y-M.pl[1])*1.2)<20;M.p=cl(M.p+(c?1.05:-.5)*dt,0,1);if(M.p>=1){M.l=M.s;M.w=MA.max(M.w,M.t+1.15);snd("trinquete");snd("confirmar");letra(P.x,P.y-44,"VIA CAMBIADA!",VD)}}
  if(M.t<M.w)return 0;if(!M.go){M.go=1;snd("jefe");G().shake(5)}M.x+=560*dt;if(!M.h&&MA.abs(P.x-M.x+60)<120&&(P.y-Q.y)*M.l>4){M.h=1;if(hitP(e.dmg*1.2,"el metro"))jala(220,-M.l*150,.3)}
  if(M.l===M.s&&!M.c&&M.x>e.x-30){M.c=1;G().boom(e.x-20,e.y-24,40,0,false);return gana(e,4,.07,"¡Choque de trenes!","Le cayó su propio compadre: pégale")}return M.x>Q.x+Q.r+190},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var x0=Q.x-Q.r-30,xs=Q.x-60;if(M.t<M.w)avP(g,B.tren.banda(Q,M.l),cl(M.t/M.w,0,1),t);[-1,1].forEach(function(s){var y=Q.y+s*Q.ry*.45,on=s===M.l;function riel(a,b,c,d){var L=hyp(c-a,d-b),n=rd(L/9),i,ux=(c-a)/L,uy=(d-b)/L;for(i=0;i<n;i++){var X=a+(c-a)*i/n,Y=b+(d-b)*i/n;seg(g,X-uy*8,Y+ux*8,X+uy*8,Y-ux*8,"#3a2a2a",2)}seg(g,a-uy*5,b+ux*5,c-uy*5,d+ux*5,on?AM:"#5a5a72",2);seg(g,a+uy*5,b-ux*5,c+uy*5,d-ux*5,on?AM:"#5a5a72",2)}riel(xs,Q.y,xs+46,y);riel(xs+46,y,Q.x+Q.r*.9,y)});for(var i=0;i<12;i++)px(g,x0+i*9,Q.y-8,2,16,"#3a2a2a");px(g,x0,Q.y-6,xs-x0,2,AM);px(g,x0,Q.y+5,xs-x0,2,AM);if(M.l!==M.s)okE(g,M.pl[0],M.pl[1]+2,21,t,.42)},
 ents:function(E,e,S,t,M){var Q=ruedo();if(!Q)return;E.push({y:M.pl[1],vi:{pel:function(g){pie(g,palanca(M.l===M.s?1:0),M.pl[0],M.pl[1]+4);if(M.p>0&&M.l!==M.s)barra(g,M.pl[0],M.pl[1]-32,26,M.p,VD)}}});if(M.go)E.push({y:Q.y+M.l*Q.ry*.45+12,vi:{pel:function(g){for(var i=0;i<3;i++){var x=M.x-i*72,k=cl((x-(Q.x-60))/46,0,1);pie(g,metro(),x-36,Q.y+M.l*Q.ry*.45*k+14)}}}})},
 alto:function(g,e,S,t,M){var Q=ruedo();if(!Q||M.go)return;if(M.l!==M.s){tip(g,"JALA LA PALANCA "+MA.max(1,MA.ceil(M.w-M.t)),VD);if(!guia(g,M.pl[0],M.pl[1],VD))flecha(g,M.pl[0],M.pl[1]-34,VD,t)}else tip(g,"HAZTE PARA EL OTRO LADO!",AM)}};

/* EL VIRUS REY · captcha: demuestra que no eres robot */
var CI2=["taco","gato","cono","foco"],CIP=["LOS TACOS","LOS GATOS","LOS CONOS","LOS FOCOS"];
function dibu(k){return spr("cap"+k,25,23,{m:"#e8c07a",d:"#a8682c",v:"#3dbf5a",r:"#ff3d4d",w:W,n:"#3a3454",o:"#ff7a1f",y:"#ffe45a",g:"#9aa6c4"},function(s){if(k===0){s.poly([3,16,6,8,12.5,5,19,8,22,16],"d",flat(2));s.poly([6,13,9,6.6,16,6.6,19,13],"v",flat(2));s.rect(8,8,3,3,"r",flat(2),{on:1});s.rect(14,8,3,3,"r",flat(2),{on:1});s.poly([2.4,19,5,11,12.5,8.4,20,11,22.6,19],"m",flat(2));s.rect(8,14,2,1.4,"d",flat(2),{on:1});s.rect(15,16,2,1.4,"d",flat(2),{on:1})}else if(k===1){s.poly([4,20,4,6,8,10,17,10,21,6,21,20,17,22,8,22],"n",flat(3));s.rect(8,13,3,3,"y",flat(3),{on:1});s.rect(14,13,3,3,"y",flat(3),{on:1});s.rect(9,13,1,3,K,null,{fx:1});s.rect(15,13,1,3,K,null,{fx:1});s.rect(11.6,17.4,2,1.4,"r",flat(3),{on:1})}else if(k===2){s.poly([12.5,2,18.6,18,6.4,18],"o",flat(2));s.poly([10.4,8,14.6,8,16,12,9,12],"w",flat(3),{on:1});s.rect(3,18,19,3,"o",flat(1))}else{s.ell(12.5,9.4,7,7,"y",flat(2));s.rect(9.6,6,2.4,2.6,"w",flat(4),{on:1});s.rect(9.4,16,6.4,4.4,"g",flat(2));s.rect(9.4,18,6.4,1,"n",flat(1),{on:1})}})}
B.virus={max:11,go:function(e,S,M,R,P,Q){M.k=MA.floor(dado(S)*4);M.w=8.4;M.c=[];M.n=0;var L=[1,1,1,0,0,0,0,0,0],i,j,z;for(i=8;i>0;i--){j=MA.floor(dado(S)*(i+1));z=L[i];L[i]=L[j];L[j]=z}/* los tres correctos siempre quedan en cuadros a los que sí se puede llegar */var pt=[];for(i=0;i<9;i++)pt.push([Q.x+(i%3-1)*58,Q.y+(MA.floor(i/3)-1)*44+6]);var va=llega(P.x,P.y,pt),li=[];for(i=0;i<9;i++)if(va[i]&&!L[i])li.push(i);for(i=0;i<9;i++)if(L[i]&&!va[i]&&li.length){L[li.shift()]=1;L[i]=0}
 for(i=0;i<9;i++)M.c.push({x:pt[i][0],y:pt[i][1],b:L[i],k:L[i]?M.k:(M.k+1+MA.floor(dado(S)*3))%4,o:0,z:0});una("capt","¿No eres un robot?","Pisa solo los cuadros que te pide");say(e,"Demuestra que no eres un robot.");snd("ekisde")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x,Q.y-Q.ry*.86,dt)},
 tick:function(e,S,M,dt,R,P,Q){var i,c;for(i=0;i<9;i++){c=M.c[i];if(M.t<1||c.o)continue;if(MA.abs(P.x-c.x)<21&&MA.abs(P.y-c.y)<15){c.z+=dt;if(c.z>.26){c.o=1;if(c.b){M.n++;snd("confirmar",{pitch:1+M.n*.15});letra(c.x,c.y-14,M.n+"/3",VD);if(M.n>=3)return gana(e,3.8,.06,"Verificado: eres humano","Se le cayó el sistema: pégale")}else{snd("no");letra(c.x,c.y-14,"ERROR",RJ);hitP(e.dmg*.55,"un cuadro equivocado")}}}else c.z=0}
  if(M.t>M.w){for(i=0;i<9;i++){c=M.c[i];if(!c.o)zona(S,{p:caja(c.x,c.y,54,40),w:.9,dmg:e.dmg*.8,src:"el captcha",c:"#c8ffd8"})}say(e,"ACCESO DENEGADO.");return 1}return 0},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var k=cl(M.t/.5,0,1),w=rd(180*k),h=rd(166*k),x=rd(Q.x-w/2),y=rd(Q.y-h/2-6);px(g,x-2,y-2,w+4,h+4,K);px(g,x,y,w,h,"#e8ecfa");if(k<1)return;px(g,x,y,w,24,"#2c5aff");ST.txt(g,"SELECCIONA TODOS",x+6,y+4,"#c8d8ff");ST.txt(g,CIP[M.k],x+6,y+13,W);put(g,dibu(M.k),x+w-18,y+13);
  px(g,x+4,y+h-7,w-8,4,"#9aa6c4");px(g,x+4,y+h-7,rd((w-8)*cl(1-M.t/M.w,0,1)),4,M.t>M.w-2.5?RJ:VD);
  M.c.forEach(function(c){px(g,c.x-27,c.y-20,54,40,K);px(g,c.x-26,c.y-19,52,38,c.o?(c.b?"#1f8a50":"#8a1a2a"):"#b8c2e0");px(g,c.x-26,c.y-19,52,2,c.o?(c.b?VD:RJ):W);if(!c.o&&c.z>0)px(g,c.x-26,c.y+16,rd(52*c.z/.26),3,"#ffd23c");put(g,dibu(c.k),c.x,c.y)})},
 alto:function(g,e,S,t,M){tip(g,"PISA "+CIP[M.k]+" "+M.n+"/3",VD)}};

/* LA RUEDA LOCA · la ruleta: el piso gira contigo encima; cuando pare, que no te toque calavera */
function ico(k){return spr("ico"+k,17,17,{w:"#f4f0ff",r:"#ff3d6d",y:"#ffc62e",v:VD},function(s){if(k===0){s.ell(8.5,7.4,5.4,5,"w",flat(2));s.rect(6,11,5.4,3.4,"w",flat(2));s.ell(6.4,7.6,1.6,1.7,K,null,{fx:1});s.ell(10.8,7.6,1.6,1.7,K,null,{fx:1});s.dots([7,13,9,13,11,13],K)}else if(k===1){s.poly([2.6,8.6,5,6.4,7.6,9,12.4,3.6,14.6,6,7.6,13.4],"v",flat(2))}else{s.rect(3,7,11,7.6,"r",flat(2));s.rect(2,5,13,3,"r",flat(3));s.rect(7.4,5,2.4,9.6,"y",flat(3),{on:1});s.ell(6,3.6,2.2,1.5,"y",flat(2));s.ell(11,3.6,2.2,1.5,"y",flat(2))}})}
var SE=[0,1,0,1,0,2,0,1];
B.rueda={max:13,go:function(e,S,M,R,P,Q){M.a=dado(S)*TAU;M.v=(dado(S)<.5?1:-1)*1.5;M.g=0;M.u=0;M.ok=1;una("rul","¡La ruleta!","El piso gira: cuando pare, no te quedes en calavera");say(e,"¡Gire la rueda y pruebe su suerte!");snd("silbato")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x,Q.y,dt,4)},
 en:function(M,Q,P){var d=hyp(P.x-Q.x,(P.y-Q.y)/qa(Q));if(d>RD(Q))return 0;var a=((MA.atan2((P.y-Q.y)/qa(Q),P.x-Q.x)-M.a)%TAU+TAU)%TAU;return SE[MA.floor(a/TAU*8)%8]},
 tick:function(e,S,M,dt,R,P,Q){var r=e._ring;if(r){r.rr=Q.r*.86;r.cd=1}M.u+=dt;var gi=M.u<3.3,v=gi?M.v*(1-M.u/3.3*.96):0;if(M.t>.7){M.a+=v*dt;var dx=P.x-Q.x,dy=(P.y-Q.y)/qa(Q),d=hyp(dx,dy);if(gi&&d<RD(Q)&&d>8){var n=v*dt;N.MAP.move(P,dx*MA.cos(n)-dy*MA.sin(n)-dx,(dx*MA.sin(n)+dy*MA.cos(n)-dy)*qa(Q),5,3,1)}if(gi&&MA.floor(M.a*4)!==M.tk){M.tk=MA.floor(M.a*4);snd("trinquete",{gap:.05})}}
  if(M.u>4.5&&!M.h){M.h=1;var k=B.rueda.en(M,Q,P);G().shake(5);snd("explosion");if(k===0){M.ok=0;hitP(e.dmg,"la calavera")}else if(k===2){letra(P.x,P.y-44,"PREMIO!","#ffc62e");for(var i=0;i<6;i++)G().drop("chip",P.x+rnd(-14,14),P.y+rnd(-10,10),2);snd("cofre")}else letra(P.x,P.y-44,"SALVADO",VD)}
  if(M.u>5){M.g++;M.u=0;M.h=0;M.v=-M.v;if(M.g>=2){if(M.ok)gana(e,3.4,.05,"¡Se mareó!","No te tocó calavera: pégale");return 1}}return 0},
 fin:function(e,S,M){if(e._ring)e._ring.rr=80},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var i,a,k=cl(M.t/.6,0,1),r=RD(Q)*k,pa=M.u>=3.3,bl=MA.floor(t*12)%2;g.globalAlpha=pa&&!M.h?.24+.2*(M.u-3.3):.12;banda(g,Q.x,Q.y,RD(Q),Q.r*.97,qa(Q),RJ);g.globalAlpha=1;ell(g,Q.x,Q.y,r+5,(r+5)*qa(Q),K);ell(g,Q.x,Q.y,r+3,(r+3)*qa(Q),"#ffc62e");
  for(i=0;i<8;i++){a=M.a+i/8*TAU;var p=sector(Q.x,Q.y,r,qa(Q),a,a+TAU/8),c=SE[i]===0?"#5a1226":SE[i]===2?"#6a4a12":"#14523a";pol(g,p,c)}
  for(i=0;i<8;i++){a=M.a+i/8*TAU;seg(g,Q.x,Q.y,Q.x+MA.cos(a)*r,Q.y+MA.sin(a)*r*qa(Q),K,2);if(k<1)continue;a+=TAU/16;put(g,ico(SE[i]===0?0:SE[i]===2?2:1),Q.x+MA.cos(a)*RD(Q)*.72,Q.y+MA.sin(a)*RD(Q)*.72*qa(Q));if(pa&&SE[i]===0){var z=sector(Q.x,Q.y,r-1,qa(Q),a-TAU/16,a+TAU/16);g.globalAlpha=M.h?.8:.3+.25*(M.u-3.3);pol(g,z,M.h?"#ffe9b0":RJ);g.globalAlpha=1;borde(g,z,bl?W:RJ,1)}}},
 alto:function(g,e,S,t,M){tip(g,M.u<3.3?"BUSCA LO VERDE":"QUE NO SEA CALAVERA!",M.u<3.3?VD:RJ)}};

/* LA CATRINA NEÓN · el vals: sigue los pasos dorados al compás */
B.catrina={max:13,go:function(e,S,M,R,P,Q){M.p=[];M.i=0;M.u=0;M.ok=0;M.bt=1.9;var x=P.x,y=P.y,a=dado(S)*TAU;for(var i=0;i<7;i++){for(var k=0;k<10;k++){a+=(dado(S)-.35)*1.5;var nx=x+MA.cos(a)*54,ny=y+MA.sin(a)*42;if(hyp((nx-Q.x)/Q.r,(ny-Q.y)/Q.ry)<.7&&hyp(nx-Q.x,ny-Q.y+Q.ry*.6)>46){break}a+=.7}x=cl(nx,Q.x-Q.r*.68,Q.x+Q.r*.68);y=cl(ny,Q.y-Q.ry*.45,Q.y+Q.ry*.7);var q=libre(x,y);M.p.push([q[0],q[1]])}una("vals","¿Bailamos?","Llega a cada paso dorado antes de que se cierre el aro");say(e,"Uno, dos, tres… uno, dos, tres…");snd("aviso")},
 lugar:function(e,S,M,dt,Q){var s=MA.sin(M.t*2.2);posa(e,Q.x+s*46*za(Q),Q.y-Q.ry*.6+MA.abs(s)*8,dt,4)},
 tick:function(e,S,M,dt,R,P,Q){M.u+=dt;if(M.u<M.bt)return 0;M.u=0;M.bt=1.18;var q=M.p[M.i];if(enE(P,q[0],q[1],24)){M.ok++;snd("chip",{gap:0,pitch:1+(M.i%3)*.25});letra(P.x,P.y-42,["UNO","DOS","TRES"][M.i%3],"#ffc62e");G().burst(q[0],q[1]-4,"#ff8a1f",10)}else{G().burst(P.x,P.y,"#ff4fd8",12);snd("explosion",{gap:.1});M.mal=(M.mal||0)+1;/* perder el paso duele, pero no decide la pelea: de la tercera en adelante solo raspa */hitP(e.dmg*(M.mal>2?.16:.4),"las espinas del cempasúchil")}M.i++;if(M.i<M.p.length)return 0;if(M.ok>=5)gana(e,3.6,.05,"¡Qué bonito bailas!","La Catrina hizo una reverencia: pégale");return 1},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q||M.i>=M.p.length)return;var k=M.u/M.bt,q=M.p[M.i],n=M.p[M.i+1];arena(g,Q,"#ff4fd8",k>.55?.1+.3*(k-.55):.07);if(k>.6&&MA.floor(t*12)%2)banda(g,Q.x,Q.y,Q.r*.95,Q.r*.97,Q.ry/Q.r,RJ);if(n){seg(g,q[0],q[1],n[0],n[1],"#8a5a1a",1,8);florp(g,n[0],n[1],13,"#7a4a1a","#5a3412");}florp(g,q[0],q[1],20,"#ff8a1f","#ffc62e");okE(g,q[0],q[1],24,t,.1);aro(g,q[0],q[1],24+34*(1-k),k>.7?W:"#ffc62e",2);px(g,q[0]-6,q[1]-4,4,7,K);px(g,q[0]+2,q[1]-2,4,7,K);px(g,q[0]-5,q[1]-3,2,5,"#fff6d8");px(g,q[0]+3,q[1]-1,2,5,"#fff6d8")},
 alto:function(g,e,S,t,M){tip(g,"SIGUE EL PASO "+MA.min(7,M.i+1)+"/7","#ffc62e");var q=M.p[M.i];if(q)guia(g,q[0],q[1],"#ffc62e")}};
function florp(g,x,y,r,c,d){for(var i=0;i<8;i++){var a=i/8*TAU;ell(g,x+MA.cos(a)*r*.68,y+MA.sin(a)*r*.41,r*.36+1,r*.24+1,K)}for(i=0;i<8;i++){a=i/8*TAU;ell(g,x+MA.cos(a)*r*.68,y+MA.sin(a)*r*.41,r*.36,r*.24,i%2?c:d)}ell(g,x,y,r*.55,r*.34,d)}

/* EL ENMASCARADO · cuenta de tres: esquiva la plancha y párate junto a él para ponerle la espalda en la lona */
function nume(n){return spr("num"+n,23,29,{c:"#ffc62e",d:"#d8761a"},function(s){var L={1:[[9,3,6,22],[5,6,5,5],[5,21,14,5]],2:[[4,3,15,5],[14,5,5,10],[4,12,15,5],[4,14,5,9],[4,21,15,5]],3:[[4,3,15,5],[14,5,5,18],[7,12,10,5],[4,21,15,5]]}[n];L.forEach(function(q){s.rect(q[0],q[1],q[2],q[3],"c",flat(2),{ink:"n"})});s.rect(4,24,15,2,"d",flat(2),{on:1})})}
B.enmascarado={max:12,go:function(e,S,M,R,P,Q){M.f="s";M.x=P.x;M.y=P.y;M.k=0;una("cta","¡Se fue a las alturas!","Quítate de la sombra y luego cuéntale los tres segundos");say(e,"¡Desde la tercera cuerda!");snd("aviso")},
 lugar:function(){},
 tick:function(e,S,M,dt,R,P,Q){var b=N.J2&&N.J2.ring;if(M.f==="s"){if(M.t<.45){e.st="tele";return 0}e.st="";esconde(e,S);S.fix=[M.x,M.y];if(M.t<2){var dx=P.x-M.x,dy=P.y-M.y,l=hyp(dx,dy)||1,v=MA.min(l,104*dt);M.x+=dx/l*v;M.y+=dy/l*v}else if(!M.fj){M.fj=1;snd("woosh")}
   if(M.t>2.85){aparece(e,S,M.x,M.y);G().shake(8);snd("explosion");G().burst(M.x,M.y,"#ffd23c",24);if(enE(P,M.x,M.y,44)){hitP(e.dmg*1.2,"la plancha");jala((P.x-M.x)*5,(P.y-M.y)*5,.3);letra(e.x,e.y-e.h,"PLANCHA!",RJ);return 1}M.f="l";M.u=0;cansa(e,5.4);letra(e.x,e.y-e.h,"FALLO!",VD)}return 0}
  M.u+=dt;var c=enE(P,e.x,e.y,62),k0=MA.floor(M.k);M.k=cl(M.k+(c?.95:-.7)*dt,0,3);if(MA.floor(M.k)>k0){snd("golpe",{gap:0});G().shake(3);letra(e.x+34,e.y-20,["","UNO!","DOS!","TRES!"][MA.floor(M.k)],"#ffc62e")}if(M.k>=2.99){snd("silbato");golpe(e,.08);una("tres","¡UNO, DOS, TRES!","Espaldas planas: le contaste completo");return 1}return M.u>5.3||!(e.tired>0)},
 piso:function(g,e,S,t,M){if(!M)return;if(M.f==="s"&&M.t>.45){var k=cl((M.t-.45)/2.4,0,1);if(M.fj)avE(g,M.x,M.y,46,k,t);else aro(g,M.x,M.y,46,AM,1);som(g,M.x,M.y,14+k*24,.55)}else if(M.f==="l"){okE(g,e.x,e.y,62,t,.2);g.globalAlpha=.4;ell(g,e.x,e.y,62*M.k/3,62*.6*M.k/3,"#ffc62e");g.globalAlpha=1}},
 alto:function(g,e,S,t,M){if(M.f==="s"){if(M.t>.45)tip(g,M.fj?"QUITATE!":"TE VIENE SIGUIENDO...",M.fj?RJ:AM)}else{tip(g,"QUEDATE JUNTO: CUENTA DE TRES",VD);var n=MA.min(3,MA.floor(M.k)+1);put(g,nume(n),e.x,e.y-e.h-24);barra(g,e.x,e.y-e.h-6,44,M.k/3,"#ffc62e")}}};

/* LA TORTILLADORA 3000 · la tortilla gigante: media tortilla se quema, y luego la voltea */
B.tortilladora={max:13,go:function(e,S,M,R,P,Q){M.a=dado(S)*TAU;M.i=0;M.u=0;M.h=0;M.ok=1;una("tor","¡Tortilla gigante!","La mitad roja se quema: pásate al lado blanco antes de que la voltee");say(e,"¡Se me quema, se me quema!");snd("aviso")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x,Q.y-Q.ry*.95,dt)},
 tick:function(e,S,M,dt,R,P,Q){M.u+=dt;var d=M.i?1.75:2.3;if(M.f>0){M.f-=dt;return 0}if(M.u<d)return 0;M.u=0;M.i++;M.f=.4;M.fa=M.a;G().shake(4);snd("woosh");snd("explosion",{gap:.1});var a=MA.atan2((P.y-Q.y)/qa(Q),P.x-Q.x),df=dif(a,M.a+MA.PI/2);if(MA.abs(df)<MA.PI/2-.07&&hyp(P.x-Q.x,P.y-Q.y)>5){M.ok=0;hitP(e.dmg*.85,"el comal")}else letra(P.x,P.y-42,"DORADITA",VD);M.a+=MA.PI+(dado(S)-.5)*1.5;if(M.i>=5){if(M.ok)gana(e,3.4,.05,"¡Se le quemó la tanda!","A ti no te tocó ni una: pégale");return 1}return 0},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var k=cl(M.t/.5,0,1),r=Q.r*.93*k,q=qa(Q),d=M.i?1.75:2.3,u=cl(M.u/d,0,1),fl=M.f>0,s=fl?MA.abs(MA.cos((.4-M.f)/.4*MA.PI)):1,qy=q*MA.max(.12,s);ell(g,Q.x,Q.y+3,r+3,(r+3)*qy,K);ell(g,Q.x,Q.y+2,r+1,(r+1)*qy,"#8a5a2a");ell(g,Q.x,Q.y,r,r*qy,"#d8b070");if(k<1)return;for(var i=0;i<22;i++){var a=i*2.4,z=r*(.18+.76*((i*.37)%1));ell(g,Q.x+MA.cos(a)*z,Q.y+MA.sin(a)*z*qy,4+i%3*2,(3+i%3)*s,i%2?"#a8702f":"#b98544")}if(fl)return;
  var p=sector(Q.x,Q.y,r,q,M.a,M.a+MA.PI);g.globalAlpha=.3+.5*u;pol(g,p,u>.6?"#e8361f":"#c8561f");g.globalAlpha=1;borde(g,p,u>.7&&MA.floor(t*12)%2?W:RJ,2);for(i=0;i<9;i++){var b=M.a+.25+i*.33,w=r*(.35+.5*((i*.41)%1)),im=N.VFX&&N.VFX.llama?N.VFX.llama(MA.floor(t*12+i),"#ff8a1f",u<.5?1:0):null;if(im)put(g,im,Q.x+MA.cos(b)*w,Q.y+MA.sin(b)*w*q-6)}var c=MA.cos(M.a+MA.PI/2),n=MA.sin(M.a+MA.PI/2);seg(g,Q.x-c*14,Q.y-n*10,Q.x-c*40,Q.y-n*28,VD,3);var ax=Q.x-c*40,ay=Q.y-n*28;seg(g,ax,ay,ax+c*8-n*8,ay+n*6+c*6,VD,3);seg(g,ax,ay,ax+c*8+n*8,ay+n*6-c*6,VD,3)},
 alto:function(g,e,S,t,M){tip(g,M.f>0?"VOLTEALA!":"PASATE AL LADO CRUDO",M.f>0?AM:VD)}};

/* EL AJOLOTE KAIJU · la marea: se inunda todo y solo te salvan los lirios, que se hunden si te quedas */
function lirio(k){return spr("lir"+k,45,31,{g:"#2fae5a",d:"#156a3e",l:"#7ae89a",f:"#ff8fc0",y:"#ffc62e"},function(s){s.ell(22.5,17,19,11,"d",flat(2));s.ell(22.5,15,19,11,"g",flat(2));s.poly([22.5,15,40,5,44,13],K,null,{fx:1,on:1});for(var i=0;i<5;i++){var a=i/5*TAU+.9;s.cap(22.5,15,22.5+MA.cos(a)*13,15+MA.sin(a)*7,.6,"l",flat(2),{on:1})}if(k){s.ell(12,9,4,3,"f",flat(2));s.ell(12,8.4,1.6,1.2,"y",flat(3),{on:1})}})}
B.ajolote={max:11.5,go:function(e,S,M,R,P,Q){M.h=0;var z=za(Q);M.p=[[0,4],[-54,-32],[54,-32],[-54,40],[54,40],[0,76],[0,-68],[-104,4],[104,4]].map(function(o){var q=libre(Q.x+o[0]*z,Q.y+o[1]*z);return{x:q[0],y:q[1],s:0,h:0}});una("mar","¡Sube la marea!","Brinca de lirio en lirio: se hunden si te quedas");say(e,"¡BLUB! ¡Todos al agua!");snd("aviso")},
 lugar:function(e,S,M,dt,Q){if(M.t>1.2&&M.t<9.6){esconde(e,S);var a=M.t*.9;S.fix=[Q.x+MA.cos(a)*Q.r*.72,Q.y+MA.sin(a)*Q.ry*.72]}},
 tick:function(e,S,M,dt,R,P,Q){var i,o,on=0;for(i=0;i<M.p.length;i++){o=M.p[i];if(o.h>0){o.h-=dt;continue}if(hyp(P.x-o.x,(P.y-o.y)*1.45)<21){on=1;if(M.t>2){o.s+=dt;if(o.s>1.5){o.h=2.8;o.s=0;G().burst(o.x,o.y,"#8ff0ff",10);snd("rebote",{gap:.1})}}}else o.s=MA.max(0,o.s-dt*.7)}
  M.hc=(M.hc||0)-dt;if(M.t>2&&M.t<9.4&&!on&&!(P.fly||P.cloud>0)){M.mo=(M.mo||0)+dt;if(M.mo>.45&&M.hc<=0){M.hc=1;hitP(e.dmg*.45,"la marea");M.h++;G().burst(P.x,P.y,"#8ff0ff",8)}}else M.mo=0;
  if(M.t>9.8){aparece(e,S,Q.x,Q.y-Q.ry*.5);snd("woosh");if(M.h<3)gana(e,3.6,.05,"¡Se quedó varado!","Bajó la marea y lo dejó en seco: pégale");return 1}return 0},
 fin:function(e,S){if(!e.dead)aparece(e,S)},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var k=M.t<2?cl(M.t/2,0,1):M.t>9.2?cl((9.8-M.t)/.6,0,1):1,ry=rd(Q.ry*.96),rx=Q.r*.96,cm=R_().cam,y;if(M.t<2){g.globalAlpha=.3;banda(g,Q.x,Q.y,rx*(1-k),rx,Q.ry/Q.r,"#1e5ab8");g.globalAlpha=1;aro2b(g,Q,rx,MA.floor(t*10)%2?W:RJ)}else{g.globalAlpha=.78*k;ell(g,Q.x,Q.y,rx,ry,"#12356e");g.globalAlpha=k;g.fillStyle="#2f7ad8";for(y=-ry+6;y<ry-3;y+=9){var Y=Q.y+y;if(Y<cm.y||Y>cm.y+N.LH)continue;var w=rx*MA.sqrt(1-(y/ry)*(y/ry));for(var x=-w+8+((y*7+t*16)%34+34)%34;x<w-14;x+=34)g.fillRect(rd(Q.x+x),rd(Y+MA.sin(t*2+x*.05)*2),12,1)}g.globalAlpha=1;aro2b(g,Q,rx,"#8ff0ff")
   if(e.hide>0){som(g,e.x,e.y,40,.5);aro(g,e.x,e.y,20+((t*26)%26),"#8ff0ff",1)}}
  M.p.forEach(function(o,i){if(o.h>0){if(o.h<.7)aro(g,o.x,o.y,18,"#7ae89a",1);return}var tm=o.s>.9&&MA.floor(t*16)%2;if(M.t<2||o.s>0)okE(g,o.x,o.y+1,23,t,.12);put(g,lirio(i%2),o.x+(tm?1:0),o.y+(o.s>.9?2:rd(MA.sin(t*2+i)*1)));if(o.s>.9)aro(g,o.x,o.y,21,AM,1)})},
 alto:function(g,e,S,t,M){tip(g,M.t<2?"SUBETE A UN LIRIO!":"BRINCA: SE HUNDEN!",M.t<2?VD:AM)}};
function aro2b(g,Q,r,c){banda(g,Q.x,Q.y,r-2,r,Q.ry/Q.r,c)}

/* EL ÁRBITRO GLITCH · tarjeta: te quita el especial, pero te deja un balón. Cóbraselo tú */
function pelota(f){return spr("pel"+f%4,21,21,{w:"#f4f8ff",k:"#1c2238"},function(s){s.ell(10.5,10.5,8.4,8.4,"w",flat(2));var P=giro(10.5,10.5,f%4/4*TAU/5);for(var i=0;i<5;i++){var a=i/5*TAU,p=P([MA.cos(a)*7,MA.sin(a)*7]);s.ell(p[0],p[1],2,2,"k",flat(2),{on:1})}var c=P([0,0]);s.ell(c[0],c[1],2.7,2.7,"k",flat(2),{on:1})})}
function tarjeta(){return spr("tarj",17,23,{r:RJ,w:W},function(s){s.poly([3,2,14,2,14,20,3,20],"r",flat(2));s.rect(3,2,11,2,"r",flat(4),{on:1});s.rect(5,5,2,12,"w",flat(3),{on:1})})}
B.arbitro={max:12,go:function(e,S,M,R,P,Q){M.s0=P.spc;var q=alcanza(P.x,P.y,P.x>Q.x?-34:34,10);M.b={x:q[0],y:q[1],vx:0,vy:0,a:0};M.ti=1.6;una("tarj","¡Tarjeta!","Te quedaste sin especial. Empuja el balón y métele gol a él");say(e,"¡Tarjeta! ¡Sin especial, por reclamar!");snd("silbato")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x+MA.sin(M.t*1.15)*76*za(Q),Q.y-Q.ry*.5,dt,4)},
 tick:function(e,S,M,dt,R,P,Q){P.spc=MA.max(P.spc,.35);var b=M.b,dx=b.x-P.x,dy=b.y-P.y,d=hyp(dx,dy)||1;if(d<17&&M.t>.5&&!(M.kc>0)){var ux=dx/d*.55+(P.moving?P.mx:0)*.75,uy=dy/d*.55+(P.moving?P.my:0)*.75,l=hyp(ux,uy)||1;b.vx=ux/l*235;b.vy=uy/l*235;M.kc=.3;snd("golpe",{gap:.05});G().spark(b.x,b.y,W,4)}M.kc=(M.kc||0)-dt;
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=hyp(b.vx,b.vy)*dt*.08;var f=MA.pow(.42,dt);b.vx*=f;b.vy*=f;var nx=(b.x-Q.x)/(Q.r-16),ny=(b.y-Q.y)/(Q.ry-12),n=hyp(nx,ny),kf=N.FORMA&&Q.esc?N.FORMA.k(Q,b.x,b.y,16):1;if(n>kf){nx/=n;ny/=n;b.x=Q.x+nx*kf*(Q.r-16);b.y=Q.y+ny*kf*(Q.ry-12);var dt2=b.vx*nx+b.vy*ny;if(dt2>0){b.vx-=1.8*dt2*nx;b.vy-=1.8*dt2*ny}snd("rebote",{gap:.2})}
  if(hyp(b.vx,b.vy)>70&&MA.abs(b.x-e.x)<30&&b.y<e.y+10&&b.y>e.y-52){letra(e.x,e.y-e.h-4,"GOOOL!","#ffc62e");snd("fanfarria");G().burst(b.x,b.y,"#ffd23c",26);return gana(e,3.8,.07,"¡Gol, gol, gol!","Se tragó el silbato y te regresó el especial")}
  if((M.ti-=dt)<=0&&M.t<9.6){M.ti=2.2;var q=pred(.3),a=MA.atan2(q[1]-e.y,q[0]-e.x);zona(S,{p:franja(e.x,e.y-6,a,230,18),w:.95,dmg:e.dmg*.7,src:"un tiro libre",c:W,s:"golpe"})}return M.t>10.5},
 fin:function(e,S,M){var P=R_()&&R_().P;if(P)P.spc=MA.max(0,(M.s0||0)-M.t)},
 piso:function(g,e,S,t,M){if(!M)return;var b=M.b;som(g,b.x,b.y+7,8);okE(g,b.x,b.y+5,16,t,.24);var P=R_().P,d=hyp(b.x-P.x,b.y-P.y);if(d<70){var ux=(b.x-P.x)/d,uy=(b.y-P.y)/d;seg(g,b.x+ux*14,b.y+uy*14,b.x+ux*54,b.y+uy*54,W,1,8,MA.floor(-t*14))}},
 ents:function(E,e,S,t,M){var b=M.b;E.push({y:b.y,vi:{pel:function(g){put(g,pelota(MA.floor(b.a)),b.x,b.y-3)}}})},
 alto:function(g,e,S,t,M){var P=R_().P,b=M.b;put(g,tarjeta(),P.x-22,P.y-34+rd(MA.sin(t*6)));tip(g,"SIN ESPECIAL: METELE GOL",VD);if(!guia(g,b.x,b.y,VD))flecha(g,b.x,b.y-18,VD,t);guia(g,e.x,e.y,AM)}};

/* LA SERPIENTE DE DATOS · equinoccio: el sol gira y solo la sombra de las estelas te cubre */
function estela(){return spr("est",31,52,{p:"#8a7a52",d:"#4a3e2c",y:"#ffb02e",c:CI},function(s){s.poly([5,49,7,8,11,3,20,3,24,8,26,49],"p",flat(2));s.poly([20,3,24,8,26,49,20,49],"d",flat(3),{on:1});s.rect(9,11,10,8,"d",flat(2),{on:1});s.rect(11,13,2,2,"c",flat(4),{on:1});s.rect(15,13,2,2,"c",flat(4),{on:1});s.rect(11,17,6,1.2,"y",flat(3),{on:1});for(var i=0;i<3;i++){s.rect(9,23+i*8,10,5,"d",flat(2),{on:1});s.rect(11+i%2*3,24.4+i*8,4,2,"y",flat(3),{on:1})}s.rect(2,48,27,3,"d",flat(2))})}
function sol(f){return spr("sol"+f%2,41,41,{y:"#ffc62e",o:"#ff7a1f",w:"#fff6d0"},function(s){for(var i=0;i<12;i++){var P=giro(20.5,20.5,i/12*TAU+f%2*.13);s.poly(P([10,-3,18,0,10,3]),i%2?"y":"o",flat(2))}s.ell(20.5,20.5,11,11,"y",flat(2));s.ell(19,19,7,7,"w",flat(3),{on:1});s.rect(16,19,2,3,K,null,{fx:1});s.rect(23,19,2,3,K,null,{fx:1});s.rect(18,25,5,1,K,null,{fx:1})})}
B.serpiente={max:12,go:function(e,S,M,R,P,Q){M.a=dado(S)*TAU;M.v=(dado(S)<.5?1:-1)*.36;M.u=0;M.i=0;M.h=0;M.w=2.9;var o=dado(S)*TAU;M.p=[0,1,2].map(function(i){var q=alcanza(Q.x,Q.y,MA.cos(o+i*TAU/3)*66*za(Q),MA.sin(o+i*TAU/3)*46*za(Q));return{x:q[0],y:q[1]}});una("equi","¡Equinoccio!","Métete a la sombra de una estela antes de cada destello");say(e,"Que baje el sol.");snd("sube")},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x+MA.cos(M.a)*Q.r*.78,Q.y+MA.sin(M.a)*Q.ry*.74,dt,2)},
 som:function(M,o){var a=M.a+MA.PI,c=MA.cos(a),s=MA.sin(a);return[o.x-s*13,o.y+c*9,o.x-s*21+c*88,o.y+c*17+s*62,o.x+s*21+c*88,o.y-c*17+s*62,o.x+s*13,o.y-c*9]},
 tick:function(e,S,M,dt,R,P,Q){M.a+=M.v*dt;M.u+=dt;M.fl=(M.fl||0)-dt;if(M.u<M.w)return 0;M.u=0;M.w=2.35;M.i++;M.fl=.25;G().shake(3);snd("explosion",{gap:.1});if(M.p.some(function(o){return dentro(B.serpiente.som(M,o),P.x,P.y)}))letra(P.x,P.y-42,"A LA SOMBRA",VD);else{hitP(e.dmg*.42,"el sol");M.h++}if(M.i>=4){if(M.h<2)gana(e,3.6,.05,"¡Se puso el sol!","Te cuidaste bien: pégale");return 1}return 0},
 piso:function(g,e,S,t,M){if(!M)return;var Q=ruedo();if(!Q)return;var k=M.u/M.w,f=k>.6;arena(g,Q,M.fl>0?"#fff3c0":f?"#ff5a1f":"#ffb02e",M.fl>0?.7:f?.22+.5*(k-.6):.1+.08*k);if(f)banda(g,Q.x,Q.y,Q.r*.95,Q.r*.97,Q.ry/Q.r,MA.floor(t*12)%2?W:RJ);M.p.forEach(function(o){var p=B.serpiente.som(M,o);pol(g,p,"#141a44");okP(g,p,t,.16)})},
 ents:function(E,e,S,t,M){M.p.forEach(function(o){E.push({y:o.y,vi:{pel:function(g){pie(g,estela(),o.x,o.y+3)}}})})},
 alto:function(g,e,S,t,M){var Q=ruedo();if(!Q)return;var x=Q.x+MA.cos(M.a)*Q.r*.9,y=Q.y+MA.sin(M.a)*Q.ry*.9-34,m=R_().cam;put(g,sol(MA.floor(t*5)),cl(x,m.x+24,m.x+N.LW-24),cl(y,m.y+90,m.y+N.LH-60));tip(g,M.u/M.w>.6?"A LA SOMBRA YA!":"LA SOMBRA SE MUEVE",M.u/M.w>.6?RJ:VD)}};

/* DRA. CUARENTENA · papa caliente: te contagia; pégaselo a ella antes de que truene */
function bicho(f){return spr("bic"+f%2,21,21,{v:"#3dff7a",d:"#0f7a4a"},function(s){for(var i=0;i<8;i++){var a=i/8*TAU+f%2*.2;s.cap(10.5,10.5,10.5+MA.cos(a)*7.6,10.5+MA.sin(a)*7.6,.8,"v",flat(2));s.rect(10+MA.cos(a)*8,10+MA.sin(a)*8,1.8,1.8,"v",flat(3))}s.ell(10.5,10.5,5.4,5.4,"v",flat(2));s.ell(11.6,11.6,3.4,3.4,"d",flat(2),{on:1});s.rect(7.6,8,2,2,K,null,{fx:1});s.rect(12,8,2,2,K,null,{fx:1})})}
function gel(){return spr("gel",23,37,{w:"#e8f4ff",c:CI,g:"#7a86a8"},function(s){s.rect(6,14,12,20,"w",flat(2));s.rect(6,14,3,20,"w",flat(3),{on:1});s.rect(9,20,6,8,"c",flat(2),{on:1});s.rect(9,8,5,6,"g",flat(2));s.poly([4,5,15,5,15,9,8,9,4,11],"g",flat(3));s.rect(11,22,2,4,"w",flat(4),{on:1});s.rect(10,23,4,2,"w",flat(4),{on:1})})}
B.antivirus={max:12,go:function(e,S,M,R,P,Q){M.w=9.4;M.c=0;M.tp=2;var q=alcanza(Q.x,Q.y,(P.x>Q.x?-1:1)*Q.r*.6,Q.ry*.45);M.g={x:q[0],y:q[1]};una("papa","¡Te contagió!","Tócala y pégaselo a ella. Si no llegas, lávate con el gel");var ox=Q.x-P.x,oy=(Q.y-P.y)/qa(Q),ol=hyp(ox,oy)||1;G().burst(e.x,e.y-30,VD,18);aparece(e,S,Q.x+ox/ol*Q.r*.6,Q.y+oy/ol*Q.ry*.6);G().burst(e.x,e.y-30,VD,18);say(e,"Paciente cero: tú.");snd("glitch");snd("aviso")},
 lugar:function(e,S,M,dt,Q){var P=R_().P,dx=e.x-P.x,dy=e.y-P.y,l=hyp(dx,dy)||1,ax=dx/l,ay=dy/l,qx=(e.x-Q.x)/Q.r,qy=(e.y-Q.y)/Q.ry,b=hyp(qx,qy);if(b>.55){ax=ax*.5-qy/b*(M.gi||(M.gi=dado(S)<.5?1:-1));ay=ay*.5+qx/b*M.gi;ax-=qx/b*.5;ay-=qy/b*.5}var n=hyp(ax,ay)||1,v=46;e.x+=ax/n*v*dt;e.y+=ay/n*v*dt},
 tick:function(e,S,M,dt,R,P,Q){var r=M.w-M.t;if(r<3&&MA.floor(r*(r<1.4?6:3))!==M.bp){M.bp=MA.floor(r*(r<1.4?6:3));snd("cuenta",{gap:.05})}/* se te escapa dos veces; a la tercera ya no le queda energía */if(M.tp>0&&M.t>.8&&hyp(P.x-e.x,(P.y-e.y)*1.15)<62){M.tp--;var ox=Q.x-P.x,oy=(Q.y-P.y)/qa(Q),a=MA.atan2(oy,ox)+(dado(S)-.5)*1.3;G().burst(e.x,e.y-30,VD,18);letra(e.x,e.y-e.h*.8,M.tp?"SE ESCAPO!":"YA NO PUEDE!",AM);aparece(e,S,Q.x+MA.cos(a)*Q.r*.62,Q.y+MA.sin(a)*Q.ry*.62);G().burst(e.x,e.y-30,VD,18);snd("woosh");return 0}
  if(M.tp<1&&M.t>1.2&&hyp(P.x-e.x,(P.y-e.y)*1.15)<48){snd("rebote");G().burst(e.x,e.y-30,VD,30);letra(e.x,e.y-e.h,"CONTAGIADA!",VD);return gana(e,4,.07,"¡Se contagió ella!","La doctora se puso sola en cuarentena: pégale")}
  if(hyp(P.x-M.g.x,(P.y-M.g.y)*1.2)<19){M.c+=dt;if(M.c>.9){letra(P.x,P.y-42,"LIMPIO",CI);snd("curar");return 1}}else M.c=MA.max(0,M.c-dt);
  if(r<=0){G().boom(P.x,P.y,34,0,false);P.inv=MA.min(P.inv,0);hitP(e.dmg*1.1,"el contagio");return 1}return 0},
 piso:function(g,e,S,t,M){if(!M)return;var P=R_().P,r=M.w-M.t;okE(g,e.x,e.y+2,46,t,.22);okE(g,M.g.x,M.g.y+2,19,t,.34);if(r<2.4)avE(g,P.x,P.y,34,1-r/2.4,t);else aro(g,P.x,P.y,20,VD,1)},
 ents:function(E,e,S,t,M){E.push({y:M.g.y,vi:{pel:function(g){pie(g,gel(),M.g.x,M.g.y);if(M.c>0)barra(g,M.g.x,M.g.y-42,24,M.c/.9,CI)}}})},
 alto:function(g,e,S,t,M){var P=R_().P,r=MA.max(0,M.w-M.t);put(g,bicho(MA.floor(t*8)),P.x,P.y-76);tip(g,"PEGASELO A ELLA "+MA.ceil(r),r<2.5?RJ:VD);if(!guia(g,e.x,e.y-20,VD))flecha(g,e.x,e.y-e.h-4,VD,t);guia(g,M.g.x,M.g.y,CI)}};

/* EL GRAN APAGÓN · se fue la luz: solo tu linterna y sus ojos. Prende los tres fusibles */
function fusible(on){return spr("fus"+on,25,37,{g:"#5a6080",d:"#2e3048",v:on?VD:"#8a2030",y:"#ffc62e",w:W},function(s){s.rect(3,4,19,29,"g",flat(2));s.rect(3,4,19,3,"g",flat(3),{on:1});s.rect(6,9,13,15,"d",flat(2),{on:1});s.rect(10,on?10:16,5,7,"v",flat(3),{on:1});s.poly([13,25,9.6,29,12,29,11,32,15,28,12.8,28],"y",flat(3),{on:1});s.rect(5,33,4,3,"d",flat(2));s.rect(16,33,4,3,"d",flat(2))})}
B.apagon={max:16,go:function(e,S,M,R,P,Q){var o=dado(S)*TAU;M.p=[0,1,2].map(function(i){var q=alcanza(Q.x,Q.y,MA.cos(o+i*TAU/3)*94*za(Q),MA.sin(o+i*TAU/3)*66*za(Q));return{x:q[0],y:q[1],k:0,on:0}});M.at=1.6;R.ev={k:"apagon",t:15};M.ev=R.ev;una("luz","¡Se fue la luz!","Prende los tres fusibles. Donde brillen sus ojos, por ahí ataca");say(e,"Ahora sí… a oscuras.");snd("apagador")},
 lugar:function(e,S,M){if(M.q){esconde(e,S);S.fix=M.q}else esconde(e,S)},
 tick:function(e,S,M,dt,R,P,Q){var n=0;M.p.forEach(function(o){if(o.on){n++;return}var c=hyp(P.x-o.x,(P.y-o.y)*1.2)<21;o.k=cl(o.k+(c?1.5:-.4)*dt,0,1);if(o.k>=1){o.on=1;snd("confirmar");G().burst(o.x,o.y-16,"#fff36b",16);letra(o.x,o.y-40,"FUSIBLE!",VD)}});
  if(n>=3){if(R.ev===M.ev)R.ev.t=MA.min(R.ev.t,.05);aparece(e,S,M.q?M.q[0]:Q.x,M.q?M.q[1]:Q.y);R.flash=N.S.opts.flash?.25:0;return gana(e,4,.06,"¡Volvió la luz!","Lo encandilaste: pégale")}
  if((M.at-=dt)<=0){M.at=2.5;var a=rnd(0,TAU),q=[P.x+MA.cos(a)*112,P.y+MA.sin(a)*78],d=hyp((q[0]-Q.x)/Q.r,(q[1]-Q.y)/Q.ry);if(N.FORMA&&Q.esc)d/=N.FORMA.k(Q,q[0],q[1]);if(d>.92){q[0]=Q.x+(q[0]-Q.x)/d*.92;q[1]=Q.y+(q[1]-Q.y)/d*.92}M.q=q;M.oj=1.25;a=MA.atan2(P.y-q[1],P.x-q[0]);snd("grieta",{gap:.2});zona(S,{p:franja(q[0],q[1],a,210,24),w:1.15,dmg:e.dmg*.85,src:"una descarga a oscuras",c:"#fff36b",fn:function(){R.FX.push({bolt:1,x1:q[0],y1:q[1]-20,x2:q[0]+MA.cos(a)*200,y2:q[1]+MA.sin(a)*200,t:.2,T:.2,c:"#fff36b"})}})}M.oj=(M.oj||0)-dt;return M.t>14.6},
 fin:function(e,S,M){var R=R_();if(R&&R.ev&&R.ev===M.ev)R.ev.t=MA.min(R.ev.t,.05);if(!e.dead)aparece(e,S,M.q?M.q[0]:null,M.q?M.q[1]:0)},
 piso:function(g,e,S,t,M){if(!M)return;M.p.forEach(function(o){if(!o.on)okE(g,o.x,o.y+2,21,t,.4)})},
 ents:function(E,e,S,t,M){M.p.forEach(function(o){E.push({y:o.y,vi:{pel:function(g){pie(g,fusible(o.on),o.x,o.y);if(!o.on){if(o.k>0)barra(g,o.x,o.y-42,26,o.k,VD);if(MA.random()<.12)px(g,o.x+rnd(-10,10),o.y-rnd(6,30),2,2,"#fff36b")}}}})})},
 alto:function(g,e,S,t,M){tip(g,"PRENDE LOS FUSIBLES "+M.p.filter(function(o){return o.on}).length+"/3",VD);M.p.forEach(function(o){if(!o.on&&!guia(g,o.x,o.y,VD))flecha(g,o.x,o.y-40,VD,t)});if(M.oj>0&&M.q){var x=rd(M.q[0]),y=rd(M.q[1]-46),c=MA.floor(t*14)%2?"#fff36b":RJ;[[-1,-15],[1,5]].forEach(function(s){px(g,x+s[1]-1,y-1,12,8,K);px(g,x+s[1],y,10,6,c);px(g,x+s[1]+(s[0]<0?6:2),y,2,6,K)});guia(g,M.q[0],M.q[1],RJ)}}};

/* NEONIA.EXE · seleccionar y borrar: te encierra en un recuadro y borra el mundo. Que se borre a ella misma */
function flechon(f){return spr("flx"+f,31,43,{w:"#f4f8ff",g:"#9aa6d8",r:RJ},function(s){s.poly([3,2,3,32,10,26,15,39,21,36.6,16,24,25,24],f?"r":"w",flat(2));s.poly([16,24,25,24,3,2,14,19],f?"r":"g",flat(f?1:2),{on:1})})}
B.neoniaexe={max:14,go:function(e,S,M,R,P,Q){M.i=0;M.u=0;M.v=[];M.f="m";B.neoniaexe.ancla(S,M,Q,P,e);una("sup","¡Seleccionar y borrar!","Sal del recuadro. Si ella queda adentro, se borra sola");say(e,"Seleccionar todo… suprimir.");snd("tiempo")},
 ancla:function(S,M,Q,P,e){var a=MA.atan2(e.y-P.y,e.x-P.x)+(dado(S)-.5)*1.4;M.ax=cl(P.x+MA.cos(a)*150,Q.x-Q.r*.9,Q.x+Q.r*.9);M.ay=cl(P.y+MA.sin(a)*104,Q.y-Q.ry*.9,Q.y+Q.ry*.9);M.bx=P.x;M.by=P.y},
 lugar:function(e,S,M,dt,Q){posa(e,Q.x+MA.sin(M.t*.8)*34,Q.y-Q.ry*.22,dt,1.6)},
 rec:function(M){var x0=MA.min(M.ax,M.bx),x1=MA.max(M.ax,M.bx),y0=MA.min(M.ay,M.by),y1=MA.max(M.ay,M.by);if(x1-x0<56){var c=(x0+x1)/2;x0=c-28;x1=c+28}if(y1-y0<42){c=(y0+y1)/2;y0=c-21;y1=c+21}return[x0-8,y0-6,x1+8,y1+6]},
 tick:function(e,S,M,dt,R,P,Q){var i,v;M.u+=dt;M.hc=(M.hc||0)-dt;for(i=M.v.length-1;i>=0;i--){v=M.v[i];v.t-=dt;if(v.t<=0){M.v.splice(i,1);continue}if(M.hc<=0&&P.x>v.r[0]+4&&P.x<v.r[2]-4&&P.y>v.r[1]+3&&P.y<v.r[3]-3){M.hc=.9;hitP(e.dmg*.45,"el vacío")}}
  if(M.f==="m"){var l=hyp(P.x-M.bx,P.y-M.by)||1,s=MA.min(l,150*dt);M.bx+=(P.x-M.bx)/l*s;M.by+=(P.y-M.by)/l*s;if(M.u>1.5){M.f="f";M.u=0;snd("aviso")}return 0}
  if(M.f==="f"){if(M.u<.9)return 0;var r=B.neoniaexe.rec(M);M.f="b";M.u=0;G().shake(5);snd("glitch");snd("explosion",{gap:.1});if(P.x>r[0]&&P.x<r[2]&&P.y>r[1]&&P.y<r[3])hitP(e.dmg*.9,"suprimir");for(i=0;i<R.E.length;i++){v=R.E[i];if(!v.dead&&!v.boss&&v.x>r[0]&&v.x<r[2]&&v.y>r[1]&&v.y<r[3]&&!R.mirror){v.dead=1;G().burst(v.x,v.y-8,"#ff3d6d",6)}}M.v.push({r:r,t:2.6});if(M.v.length>3)M.v.shift();
   if(e.x>r[0]&&e.x<r[2]&&e.y-6>r[1]&&e.y-6<r[3]){letra(e.x,e.y-e.h,"ARCHIVO EN USO",RJ);return gana(e,3.8,.07,"¡Se seleccionó sola!","Archivo en uso: pégale")}return 0}
  if(M.u>.7){M.i++;if(M.i>=4)return 1;M.f="m";M.u=0;B.neoniaexe.ancla(S,M,Q,P,e)}return 0},
 piso:function(g,e,S,t,M){if(!M)return;M.v.forEach(function(v){var r=v.r,x0=rd(r[0]),y0=rd(r[1]),x1=rd(r[2]),y1=rd(r[3]),k=v.t<.5?v.t/.5:1;g.globalAlpha=k;px(g,x0-1,y0-1,x1-x0+2,y1-y0+2,K);for(var y=y0;y<y1;y+=8)for(var x=x0;x<x1;x+=8){g.fillStyle=((x-x0)/8+(y-y0)/8)%2?"#3a3654":"#1c1a30";g.fillRect(x,y,MA.min(8,x1-x),MA.min(8,y1-y))}borde(g,[x0,y0,x1,y0,x1,y1,x0,y1],RJ,1);g.globalAlpha=1});
  if(M.f==="b")return;var r=B.neoniaexe.rec(M),p=[r[0],r[1],r[2],r[1],r[2],r[3],r[0],r[3]];if(M.f==="f")avP(g,p,M.u/.9,t);else{g.globalAlpha=.22;pol(g,p,"#3a7bff");g.globalAlpha=1;borde(g,p,W,1,8,MA.floor(t*16))}},
 alto:function(g,e,S,t,M){if(M.f!=="b"){put(g,flechon(M.f==="f"?1:0),M.bx+12,M.by+14);var r=B.neoniaexe.rec(M);[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]].forEach(function(q){px(g,q[0]-3,q[1]-3,6,6,K);px(g,q[0]-2,q[1]-2,4,4,M.f==="f"?RJ:W)})}tip(g,M.f==="f"?"SAL DEL RECUADRO!":"QUE ELLA QUEDE ADENTRO",M.f==="f"?RJ:VD)}};

/* ======================= 6 · GANCHOS ======================= */
PE.GENTE=PE.GENTE||{};
function warn(x){if(!PE.err){PE.err=String(x&&x.stack||x);console.error("peleas:",PE.err)}}
/* gente propia de tres minijefes que traían esbirros prestados */
function gente(){var g=N.RITMO&&N.RITMO.GENTE;if(!g||g._pel)return;g._pel=1;for(var k in PE.GENTE)g[k]=PE.GENTE[k]}
/* la semilla y el centro viajan con el jefe para que en equipo todos vean los objetos en el mismo lugar */
var oSp=BO.spawn;BO.spawn=function(id,mini){gente();var e=oSp.apply(this,arguments),R=R_();if(e&&R&&!R.mirror){var q=libre((R.P.x+e.x)/2,(R.P.y+e.y)/2);e.psd=1+MA.floor(MA.random()*2e9);e.pcx=q[0];e.pcy=q[1]}return e};
function ata(e){var fn=e.mini?F[e.bid]:PE.B[e.bid];if(!fn)return;var c=e.pcx!=null?[e.pcx,e.pcy]:libre((R_().P.x+e.x)/2,(R_().P.y+e.y)/2),S=e._pe={id:e.bid,F:fn,t:0,k:0,ph:e.ph||1,hp:e.hp,sd:(e.psd||77)%2147483647||7,cx:c[0],cy:c[1],mt:9};
 PE.L.push({e:e,S:S});if(fn.esc){e.shd=1;e.shdM=-1}if(fn.ini)fn.ini(e,S);if(S.ph>1&&fn.fase)fn.fase(e,S)}
function fin(e,S){try{conToque(e);if(S.M&&S.F.fin)S.F.fin(e,S,S.M);if(e.mini&&S.F.fin)S.F.fin(e,S)}catch(x){warn(x)}S.M=null;S.ctrl=null;S.fix=null;S.Z=null;var R=R_();if(R)for(var i=0;i<R.E.length;i++)if(R.E[i].pm&&!R.E[i].dead){R.E[i].dead=1;G().burst(R.E[i].x,R.E[i].y-8,"#d9c8ff",5)}}
/* en el invitado el jefe puede llegar por red sin quedar anotado en R.boss o R.mini: se busca entre los enemigos */
function busca(R,mini){var q=mini?R.mini:R.boss;if(q||!R.mirror)return q;for(var i=0;i<R.E.length;i++){q=R.E[i];if(!q.dead&&(mini?q.mini&&!q.boss:q.boss)&&q.bid)return q}return null}
/* si no hay arena dibujada (invitado que entró tarde), se usa una fija del mismo tamaño alrededor del centro de la pelea */
function plaza(R,S){var Q=R.arena;PE.Q=Q&&!Q.end?Q:S.Qf||(S.Qf={x:S.cx,y:S.cy,r:175,ry:122,t:9});return PE.Q}
/* el anfitrión avisa qué momento empieza y con qué semilla: el invitado abre el MISMO, con los objetos en el mismo lugar */
var CN=null,CRJ=null;
function canal(){var n=N.NET,rj=n&&n.rj;if(!rj||!rj.chan)return null;if(CRJ!==rj){CRJ=rj;try{CN=rj.chan("pel");CN.on(function(d){var R=R_();if(!R||!R.mirror||!d||typeof d.b!=="string"||!isFinite(+d.s))return;PE.rx={b:d.b,s:MA.abs(MA.floor(+d.s))%2147483647||7,x:+d.x,y:+d.y,h:performance.now()}})}catch(x){CN=null}}return CN}
/* cambio de fase o último aliento a medio momento: se corta limpio */
function corta(e,S){var M=S.M;S.M=null;conToque(e);try{if(S.F.fin)S.F.fin(e,S,M)}catch(x){warn(x)}S.Z=null;S.mt=MA.max(S.mt,9)}
function paso(R,dt){var P=R.P,i;if(PE.R!==R){PE.R=R;PE.L=[];PE.vis={};PE.rx=null;gente()}if(R.shared)canal();
 var mi=busca(R,1),bo=busca(R,0);if(mi&&!mi.dead&&!mi._pe)ata(mi);if(bo&&!bo.dead&&!bo._pe&&PE.B[bo.bid])ata(bo);
 for(i=PE.L.length-1;i>=0;i--){var q=PE.L[i],e=q.e,S=q.S,fn=S.F;if(e.dead||R.won){PE.L.splice(i,1);fin(e,S);continue}
  var dmg=MA.max(0,S.hp-e.hp);S.hp=e.hp;if(e.trans>0){if(S.M)corta(e,S);if(S.ctrl||S.esc)suelta(e,S);S.Z=null;S.par=null;continue}
  S.t+=dt;if(S.ph!==(e.ph||1)){S.ph=e.ph||1;S.k=0;if(S.M)corta(e,S);suelta(e,S);if(fn.fase)fn.fase(e,S)}
  if(fn.esc)e.shd=1;if(S.ctrl&&(S.ct-=dt)<=0)suelta(e,S);
  /* si te fuiste lejos, la pelea se muda contigo */
  if(e.mini&&!S.ctrl&&hyp(P.x-S.cx,P.y-S.cy)>200){S.cx=rd(P.x);S.cy=rd(P.y);if(fn.mueve)fn.mueve(e,S)}
  if(e.mini){if(fn.tick)fn.tick(e,S,dt,R,P,dmg)}else momento(e,S,dt,R,P,dmg);
  if(!e.dead){tkZ(S,dt,P);if(S.fix){e.x=S.fix[0];e.y=S.fix[1]}}}}
/* momento firma de los jefes de nivel: el primero llega solo, luego cada 24 s y siempre al empezar fase */
function momento(e,S,dt,R,P,dmg){var fn=S.F,Q=plaza(R,S),M=S.M;
 if(M){M.t+=dt;var r=!Q||e.rage&&!M.ra||fn.tick(e,S,M,dt,R,P,Q,dmg);if(r||M.t>M.max){if(S.M!==M&&S.M)return;S.M=null;conToque(e);if(fn.fin)fn.fin(e,S,M);if(!e.dead&&(S.ctrl||S.esc))suelta(e,S);S.mt=24;e.pt=MA.max(e.pt||0,1.1)}return}
 if(S.mph!==S.ph){S.mph=S.ph;if(S.ph>1)S.mt=MA.min(S.mt,7)}
 if(R.mirror&&CN){var x=PE.rx;if(!x||x.b!==e.bid||e.trans>0)return;PE.rx=null;if(performance.now()-x.h>2500)return;if(S.ctrl)suelta(e,S);S.sd=x.s;if(isFinite(x.x)&&isFinite(x.y)&&hyp(x.x-Q.x,x.y-Q.y)<260&&Q===S.Qf){Q.x=x.x;Q.y=x.y}PE.arranca(e,S,R,P,Q);return}
 S.mt-=dt;if(S.mt>0||Q.t<2||S.ctrl)return;
 var j=N.J2,oc=e.jLoop>0||e.jLoopW||e.jrg>0||e.jdl>0||e.grab>0||e.jOpen||j&&S.mt>-7&&j.H.some(function(h){return h.k!=="pit"&&h.k!=="orbit"&&(!h.e||h.e===e)});if(oc||!quieto(e))return;
 if(R.shared&&CN)try{CN.send({b:e.bid,s:S.sd,x:rd(Q.x),y:rd(Q.y)})}catch(x){}
 PE.arranca(e,S,R,P,Q)}
PE.arranca=function(e,S,R,P,Q){var fn=S.F;Q=Q||plaza(R,S);if(!fn||!fn.go)return 0;var M=S.M={t:0,max:fn.max||10,ra:e.rage?1:0};sinToque(e);fn.go(e,S,M,R,P,Q);if(S.M&&!M.lib)manda(e,S,function(e,S,dt){var o=S.M;if(!o)return suelta(e,S);if(fn.lugar)fn.lugar(e,S,o,dt,plaza(R_(),S))},M.max+.5);PE.log=(PE.log||0)+1;return 1};
/* para pruebas: lanza ya la mecánica del minijefe o el momento del jefe en pantalla */
PE.forzar=function(nm){var R=R_(),e=R&&(R.boss&&!R.boss.dead?R.boss:R.mini||busca(R,0)||busca(R,1));if(!e||e.dead)return 0;if(!e._pe)ata(e);var S=e._pe;if(!S)return 0;if(S.M&&S.F.fin)S.F.fin(e,S,S.M);S.M=null;conToque(e);suelta(e,S);e.act=null;e.tired=0;e.q=[];if(e.mini){if(!A[nm])return 0;var r=A[nm](e,{},e.ph||1);e.pt=(r&&r.t)||2;return 1}return PE.arranca(e,S,R,R.P,R.arena)};
/* cerebro: mientras la mecánica manda, la IA normal espera */
var oAI=BO.ai;BO.ai=function(e,dt){var S=e._pe;if(!S||!PE.on)return oAI.apply(this,arguments);if(S.ctrl&&!(e.trans>0)&&!(e.tired>0)){if(e.q){var R=R_();for(var i=e.q.length-1;i>=0;i--)if(R.t>=e.q[i][0]){var fn=e.q[i][1];e.q.splice(i,1);try{fn()}catch(x){warn(x)}}}if(!S.ctrl||e.dead)return;try{S.ctrl(e,S,dt)}catch(x){warn(x);suelta(e,S)}return}return oAI.apply(this,arguments)};
/* ciclo fijo de ataques en los minijefes: se puede aprender */
if(N.AI&&N.AI.choose){var oCh=N.AI.choose;N.AI.choose=function(e,l){var S=e&&e._pe;if(S&&e.mini&&S.F.ciclo&&l.length){e.lastP=S.k%l.length;return l[S.k++%l.length]}return oCh.apply(this,arguments)}}
/* escudos con dirección: usan el gancho de escudo que ya trae g_foes.js */
var oFS=N.foeShield;N.foeShield=function(e,v){var S=e._pe;if(S&&S.F&&S.F.esc){try{return MA.max(0,S.F.esc(e,S,v))}catch(x){warn(x);return v}}return oFS?oFS.apply(this,arguments):v};
var oMD=BO.miniDown;BO.miniDown=function(e){if(e&&e._pe){suelta(e,e._pe);for(var i=PE.L.length-1;i>=0;i--)if(PE.L[i].e===e){PE.L.splice(i,1);fin(e,e._pe)}}return oMD.apply(this,arguments)};
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0;oU.apply(this,arguments);R=N.R;if(!R||!PE.on||R.paused||R.choosing||N.scr!=="game"||!R.P)return;var d=R.t-t0;if(!(d>0)||d>.1)return;try{paso(R,d)}catch(x){warn(x)}};
/* dibujo: piso, capa ordenada por profundidad y capa de arriba */
function dib(g,t,c){var R=R_();for(var i=0;i<PE.L.length;i++){var e=PE.L[i].e,S=PE.L[i].S,fn=S.F;if(e.dead)continue;if(S.M)plaza(R,S);if(e.mini||S.M){if(c===0){drZ(g,S,t);if(fn.piso)fn.piso(g,e,S,t,S.M)}else if(fn.alto)fn.alto(g,e,S,t,S.M)}else if(c===0)drZ(g,S,t)}}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined,R=N.R;if(R&&PE.on&&PE.R===R&&PE.L.length&&N.scr==="game"&&!R.won)try{dib(g,t,top?1:0)}catch(x){warn(x)}g.globalAlpha=1;return r};
if(N.VIDA&&N.VIDA.ents){var oE=N.VIDA.ents,oD=N.VIDA.draw;N.VIDA.ents=function(E,cx,cy,W2,H,t){oE.apply(this,arguments);if(!PE.on||PE.R!==N.R)return;for(var i=0;i<PE.L.length;i++){var q=PE.L[i];if(!q.e.dead&&q.S.F.ents&&(q.e.mini||q.S.M))try{q.S.F.ents(E,q.e,q.S,t,q.S.M)}catch(x){warn(x)}}};
 N.VIDA.draw=function(g,a,t){if(a&&a.pel){try{a.pel(g,t)}catch(x){warn(x)}return}return oD.apply(this,arguments)}}
/* en la oscuridad lo que avisa también se ve */
if(N.ANIM&&N.ANIM.post){var oAP=N.ANIM.post;N.ANIM.post=function(g,t,cx,cy){var r=oAP.apply(this,arguments),R=N.R;if(R&&R.ev&&R.ev.k==="apagon"&&PE.R===R&&PE.L.length){g.save();g.translate(-cx,-cy);try{dib(g,t,0);var E=[];PE.L.forEach(function(q){if(!q.e.dead&&q.S.F.ents&&(q.e.mini||q.S.M))q.S.F.ents(E,q.e,q.S,t,q.S.M)});E.forEach(function(o){o.vi.pel(g,t)});dib(g,t,1)}catch(x){warn(x)}g.restore()}return r}}
/* balas nuevas */
var oSh=BO.shape;BO.shape=function(g,b,x,y,t){if(b.s==="tuerca"){put(g,spr("btu"+MA.floor(t*10)%2,11,11,{m:"#c8d0e8",d:"#5a6488"},function(s){var P=giro(5.5,5.5,MA.floor(t*10)%2*.5),L=[];for(var i=0;i<6;i++)L.push(MA.cos(i/6*TAU)*4.4,MA.sin(i/6*TAU)*4.4);s.poly(P(L),"m",flat(2));s.ell(5.5,5.5,1.8,1.8,"d",flat(0),{on:1})}),x,y);return 1}return oSh.apply(this,arguments)};
})(typeof N!=="undefined"?N:null);
