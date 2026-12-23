/* NEONIA · MÚSICA 2: la música mira la partida y reacciona.
   · PARTITURAS escritas a mano para cada zona (A, B, puente, riff y contracanto), con sabor de aquí: cumbia rebajada, cumbia de tianguis, vals de feria,
     son oscuro, huapango en Xochimilco, tambores en la pirámide, tecno en el metro, jungla en la planta… y el «tema de NEONIA» que une todo.
   · HORNO: cada instrumento se calcula una vez (en otro hilo) y luego solo se reproduce: suena mejor y pesa mucho menos que armarlo en cada nota.
   · ARREGLO: la misma canción cambia de músicos según la situación (calma, exploración, horda, casi rodeado, previo al jefe, minijefe, fases del jefe,
     última resistencia, eventos, victoria, derrota, caído, infinito y cada menú).
   · DIRECTOR: mira N.R y cambia al siguiente compás, con redoble, barrido o silencio. Con poca vida la música se tapa y se oye el latido.
   Todo compuesto y sintetizado aquí: sin grabaciones ajenas ni licencias. */
(function(){"use strict";
if(typeof SFX==="undefined")return;
var ant=SFX.stop;
function T(s){return s.trim().split(/\s+/).map(function(x){return x==="."?null:x==="-"?"-":+x})}
/* ================= EL HORNO: cada instrumento se calcula UNA vez (en otro hilo si se puede) y luego solo se reproduce =================
   Todo es matemática propia: cuerda pulsada, láminas, metales por modulación, lengüetas y parches. Nada grabado. */
function LAB(){"use strict";
var SR=32000,P2=Math.PI*2,se=7,I={},M=Math,sin=M.sin,exp=M.exp;
function hz(m){return 440*M.pow(2,(m-69)/12)}
function nu(d){return new Float32Array(M.max(8,M.ceil(d*SR)))}
function rn(){se=(se*16807)%2147483647;return se/1073741823.5-1}
function sem(n){se=(n*7919+13)%2147483646+1}
function ruido(d,s){var g=se;sem(s||1);var o=nu(d);for(var i=0;i<o.length;i++)o[i]=rn();se=g;return o}
function suma(a,b,g,t){var k=M.round((t||0)*SR),n=M.min(b.length,a.length-k);for(var i=0;i<n;i++)a[i+k]+=b[i]*g;return a}
/* filtro de estado variable con barrido (f0 → f1) */
function fil(x,ty,f0,q,f1){var n=x.length,o=new Float32Array(n),a=0,b=0,k=1/(q||.7),r=f1?M.pow(f1/f0,16/n):1,f=f0,g=0,a1=0,a2=0,a3=0;for(var i=0;i<n;i++){if((i&15)===0){if(i===0||f1){g=M.tan(M.PI*M.min(f,SR*.46)/SR);a1=1/(1+g*(g+k));a2=g*a1;a3=g*a2;f*=r}}var v0=x[i],v3=v0-b,v1=a1*a+a2*v3,v2=b+a2*a+a3*v3;a=2*v1-a;b=2*v2-b;o[i]=ty==="lp"?v2:ty==="bp"?v1*k:ty==="hp"?v0-k*v1-v2:v0+(q-1)*k*v1}return o}
/* envolvente: ataque a, caída exponencial con constante d */
function env(x,a,d,h){var n=x.length,na=M.max(1,a*SR),nh=na+(h||0)*SR,k=exp(-1/(d*SR)),e=1;for(var i=0;i<n;i++){if(i<na)x[i]*=i/na;else if(i>nh){e*=k;x[i]*=e}}return cola(x)}
function cola(x){var n=x.length,m=M.min(n>>2,200);for(var i=0;i<m;i++)x[n-1-i]*=i/m;return x}
function norma(x,p){var m=0,i;for(i=0;i<x.length;i++){var v=x[i]<0?-x[i]:x[i];if(v>m)m=v}m=m>0?(p||.8)/m:0;for(i=0;i<x.length;i++)x[i]*=m;return x}
function sat(x,k){for(var i=0;i<x.length;i++)x[i]=M.tanh(x[i]*k);return x}
/* oscilador limpio (polyBLEP) con vibrato que entra poco a poco; o: d duración, v profundidad, vr velocidad, vt entrada, f1 destino, tau, det cents, pw ancho */
function osc(ty,f,d,o){o=o||{};var x=nu(d),n=x.length,p=o.ph||0,det=M.pow(2,(o.det||0)/1200),vv=o.v||0,vr=(o.vr||5.4)*P2/SR,vt=(o.vt||.25)*SR,f1=o.f1||0,kt=exp(-1/((o.tau||.03)*SR)),e=1,pw=o.pw||.5,fr=f*det/SR;for(var i=0;i<n;i++){var w=fr;if(f1){e*=kt;w=(f1+(f-f1)*e)*det/SR}if(vv)w*=1+vv*M.min(1,i/vt)*sin(i*vr+(o.vp||0));p+=w;if(p>=1)p-=1;var y;
  if(ty===0)y=sin(p*P2);else if(ty===3)y=p<.5?4*p-1:3-4*p;else{y=ty===1?2*p-1:p<pw?1:-1;var t;if(p<w){t=p/w;t=t+t-t*t-1;y+=ty===1?-t:t}else if(p>1-w){t=(p-1)/w;t=t*t+t+t+1;y+=ty===1?-t:t}if(ty===2){var q=p-pw;if(q<0)q+=1;if(q<w){t=q/w;y-=t+t-t*t-1}else if(q>1-w){t=(q-1)/w;y-=t*t+t+t+1}}}x[i]=ty===2?y-(2*pw-1):y}return x}
/* láminas y campanas: suma de modos que se apagan solos. L=[[razón,volumen,segundos]] */
function modos(f,d,L){var x=nu(d),n=x.length;L.forEach(function(q){var w=f*q[0]*P2/SR;if(w>2.9)return;var r=exp(-1/(q[2]*SR)),c=2*r*M.cos(w),r2=r*r,a=0,b=q[1]*sin(w)/r;for(var i=0;i<n;i++){var y=c*b-r2*a;x[i]+=b;a=b;b=y}});return x}
/* cuerda pulsada: pico = dónde se pulsa, br = brillo 0–1, ap = segundos de resonancia */
function cuerda(f,d,pico,br,ap,s){var x=nu(d),n=x.length,a=.18+.8*br,N=SR/f-(1-a)/a-.98,N0=M.floor(N),fr=N-N0,L=N0+2,z=new Float32Array(L),e=ruido(L/SR+.001,s||3),i,j;e=fil(e,"lp",1800+9000*br,.6);var pk=M.max(1,M.round(N*pico));for(i=0;i<L;i++)z[i]=(e[i]||0)-(i>=pk?e[i-pk]:0);var g=M.pow(.001,1/(f*ap)),lp=0,w=0;for(i=0;i<n;i++){j=w+1;if(j>=L)j-=L;var y0=z[w],y1=z[j],y=y0*fr+y1*(1-fr);x[i]=y;lp+=a*(y-lp);z[w]=lp*g;w=j}return x}
/* costura para que un sonido sostenido dé vueltas sin que se note */
/* f = tono (la vuelta mide periodos enteros y se cruza parejo); sin f es ruido (cruce de potencia igual) */
function vuelta(x,a,b,c,f){var B=M.min(x.length-1,M.floor(b*SR)),A=M.floor(a*SR),C=M.floor(c*SR);if(f){var n=M.round((B-A)/SR*f);A=M.round(B-n*SR/f)}for(var i=0;i<C;i++){var k=i/C,u=f?k:sin(k*M.PI/2),v=f?1-k:M.cos(k*M.PI/2);x[B-C+i]=x[B-C+i]*v+x[A-C+i]*u}return[A/SR,B/SR]}
function RV(x,p,a,b,c,f){var l=vuelta(x,a,b,c,f);return R(norma(x,p),l)}
function ata(x,a){var n=a*SR;for(var i=0;i<n;i++)x[i]*=i/n;return x}
function R(x,l,c2){return{sr:SR,ch:c2?[x,c2]:[x],l:l||null}}
var F={SR:function(v){if(v)SR=v;return SR},hz:hz,nu:nu,rn:rn,sem:sem,ruido:ruido,suma:suma,fil:fil,env:env,cola:cola,norma:norma,sat:sat,osc:osc,modos:modos,cuerda:cuerda,vuelta:vuelta,ata:ata,R:R,I:I};
/* ---------- instrumentos con altura (m = nota MIDI) ---------- */
I.marimba=function(m){var f=hz(m),q=M.pow(330/f,.45),x=modos(f,1.15,[[1,1,.34*q],[3.93,.26,.075*q],[9.6,.07,.025],[2,.05,.2*q]]);suma(x,fil(env(ruido(.02,m),.0005,.004),"lp",2600,.7),.35);return R(cola(norma(ata(x,.0012),.8)))};
I.campana=function(m){var f=hz(m),x=modos(f,2.1,[[1,1,.75],[2.003,.2,.5],[3.01,.24,.34],[5.42,.11,.14],[8.9,.05,.05]]);return R(cola(norma(ata(x,.001),.7)))};
I.caja=function(m){var f=hz(m),x=modos(f,1.9,[[1,1,.62],[1.004,.3,.7],[3.02,.1,.3],[6.27,.2,.13],[10.2,.09,.05]]);suma(x,fil(env(ruido(.012,m+3),.0004,.0025),"hp",3800,.7),.22);return R(cola(norma(ata(x,.0008),.7)))};
I.piano=function(m){var f=hz(m),B=.00035,q=M.pow(262/f,.35),L=[];for(var n=1;n<15;n++){var h=n*M.sqrt(1+B*n*n)/M.sqrt(1+B),v=M.abs(sin(n*M.PI*.13))/M.pow(n,1.05)*exp(-n*.09),t=1.1*q/(1+.34*(n-1));L.push([h,v,t],[h*1.0006,v*.7,t*1.25])}var x=modos(f,2.6,L);suma(x,fil(env(ruido(.05,m),.001,.012),"lp",900,.8),.5);return R(cola(norma(fil(ata(x,.0015),"lp",5200,.6),.75)))};
I.guitarra=function(m){var f=hz(m),x=fil(cuerda(f,1.6,.21,.46,2.2*M.pow(220/f,.25),m),"hp",f*.6,.7),c=fil(x,"bp",196,2.2),c2=fil(x,"bp",410,3);suma(x,c,.6);suma(x,c2,.35);return R(cola(norma(sat(norma(ata(x,.0015),1),2.6),.8)))};
I.vihuela=function(m){var f=hz(m),x=fil(cuerda(f,.62,.14,.66,.9,m+31),"hp",f*.6,.7),c=fil(x,"bp",480,2.4);suma(x,c,.7);return R(norma(env(sat(norma(x,1),2.4),.0008,.16,.05),.8))};
I.guitarron=function(m){var f=hz(m),x=cuerda(f,1.1,.3,.16,.95,m+9);suma(x,osc(0,f,1.1),.55);var c=fil(x,"bp",110,1.6);suma(x,c,.5);return R(norma(env(ata(x,.003),.003,.3,.12),.85))};
/* metal: la modulación abre el brillo con el soplido */
function metal(m,d,br,at,vb,t0){var f=hz(m),x=nu(d),n=x.length,p=0,w=f/SR,vr=5.6*P2/SR,q=M.min(1.25,M.pow(440/f,.4));sem(m);var nz=0;for(var i=0;i<n;i++){var t=i/SR,a=1-exp(-t/at),e=a*(1+.35*exp(-t/.07)),pit=1+.018*exp(-t/.018)*-1,v=vb*M.min(1,M.max(0,(t-.18)/.25))*sin(i*vr);nz+=.2*(rn()-nz);p+=w*(pit+v+nz*.0016);var z=p*P2;x[i]=sin(z+br*q*e*sin(z)+br*.35*e*sin(2*z))*a}return fil(x,"hp",t0||160,.7)}
I.trompeta=function(m){var x=metal(m,2.2,2.7,.016,.0055),y=metal(m+.06,2.2,2.3,.02,.005);suma(x,y,.7);x=fil(x,"lp",6200,.6);return RV(x,.8,1.05,2.1,.35,hz(m))};
I.tuba=function(m){var x=metal(m,1.8,1.35,.02,.002,40);x=fil(x,"lp",1500,.7);return RV(x,.85,.8,1.7,.3,hz(m))};
I.violin=function(m){var f=hz(m),x=osc(1,f,2.4,{v:.0062,vr:5.7,vt:.3,det:-5}),y=osc(1,f,2.4,{v:.0055,vr:6.1,vt:.4,det:6,vp:1.3,ph:.4});suma(x,y,.8);var a=fil(x,"bp",460,1.2),b=fil(x,"bp",1250,1.6),c=fil(x,"bp",2900,1.8),o=fil(x,"lp",2200,.6);for(var i=0;i<o.length;i++)o[i]=o[i]*.55+a[i]*.5+b[i]*.55+c[i]*.4;suma(o,fil(env(ruido(.12,m),.01,.04),"bp",2600,1),.12);o=ata(fil(o,"hp",170,.7),.055);return RV(o,.75,1.1,2.3,.4,hz(m))};
I.cuerdas=function(m){/* sección grande, para colchón y trémolo */var f=hz(m),x=nu(3.2);[-11,-4,5,12].forEach(function(d,k){suma(x,osc(1,f,3.2,{v:.004,vr:4.9+k*.37,vt:.5,det:d,vp:k*1.7,ph:k*.23}),.5)});x=fil(fil(x,"lp",2100,.6),"hp",150,.7);return RV(ata(x,.12),.75,1.4,3.1,.6,hz(m))};
I.flauta=function(m){var f=hz(m),x=osc(0,f,2.2,{v:.006,vr:5,vt:.45}),y=osc(0,f*2,2.2,{v:.006,vr:5,vt:.45}),z=osc(0,f*3,2.2,{v:.006,vr:5,vt:.45});suma(x,y,.24);suma(x,z,.08);var a=fil(ruido(2.2,m),"bp",M.min(7000,f*2),3);suma(x,a,.07);suma(x,env(fil(ruido(.1,m+1),"bp",M.min(8000,f*2.4),1.6),.004,.025),.4);x=ata(x,.04);return RV(x,.75,1,2.1,.35,hz(m))};
I.caracol=function(m){var f=hz(m),x=osc(0,f*.985,2.8,{v:.004,vr:4.2,vt:.8,f1:f,tau:.12}),y=osc(3,f*.985*2,2.8,{v:.004,vr:4.2,vt:.8,f1:f*2,tau:.12});suma(x,y,.3);suma(x,osc(0,f*3,2.8),.1);suma(x,fil(ruido(2.8,m),"bp",f*3,1.4),.1);x=ata(fil(sat(x,1.3),"hp",90,.7),.16);return RV(x,.75,1.3,2.7,.5,hz(m))};
I.acordeon=function(m){var f=hz(m),x=osc(2,f,2,{det:-7,pw:.34}),y=osc(2,f,2,{det:8,pw:.4,ph:.3}),z=osc(1,f*2,2,{det:3});suma(x,y,.9);suma(x,z,.28);x=fil(x,"lp",3600,.7);var b=fil(x,"bp",1100,1.4);suma(x,b,.35);x=ata(fil(x,"hp",190,.7),.028);return RV(x,.7,.9,1.9,.35,hz(m))};
I.organo=function(m){/* organillo de feria: tubos con soplido y un poquito chuecos */var f=hz(m),x=osc(3,f,2,{det:-6,v:.003,vr:6.4,vt:.05}),y=osc(2,f*2,2,{det:9,v:.003,vr:6.1,vt:.05,pw:.3});suma(x,y,.22);suma(x,osc(0,f*3,2,{det:-4}),.2);suma(x,osc(0,f*4,2,{det:5}),.1);suma(x,env(fil(ruido(.06,m),"bp",M.min(9000,f*4),1.5),.002,.014),.35);suma(x,fil(ruido(2,m+5),"bp",M.min(6000,f*2),2),.03);x=ata(fil(x,"lp",5200,.6),.014);return RV(x,.72,.9,1.9,.3,hz(m))};
I.cuadra=function(m){var f=hz(m),x=osc(2,f,.55,{pw:.42});suma(x,osc(1,f,.55,{det:9}),.35);x=fil(x,"lp",5200,1.6,700);return R(norma(env(x,.0025,.11),.75))};
I.lead=function(m){var f=hz(m),x=osc(1,f,2.2,{det:-8,v:.0035,vr:5.4,vt:.35}),y=osc(1,f,2.2,{det:7,v:.0035,vr:5.6,vt:.35,ph:.5}),z=osc(2,f/2,2.2,{pw:.5});suma(x,y,.9);suma(x,z,.45);var a=fil(x,"lp",2700,1.6),b=fil(x,"lp",6000,.7),k=exp(-1/(.08*SR)),e=1;for(var i=0;i<a.length;i++){e*=k;a[i]+=b[i]*e*.8}a=ata(a,.008);return RV(a,.75,1,2.1,.35,hz(m))};
I.coro=function(m){/* voces: fuente con vibratos distintos y formantes de «o» abierta */var f=hz(m),x=nu(3);[-14,-5,6,15].forEach(function(d,k){suma(x,osc(1,f,3,{v:.008,vr:4.7+k*.42,vt:.6,det:d,vp:k*2.1,ph:k*.27}),.5)});x=fil(x,"lp",3400,.6);var a=fil(x,"bp",480,4),b=fil(x,"bp",820,5),c=fil(x,"bp",2500,6),o=nu(3);for(var i=0;i<o.length;i++)o[i]=a[i]*1+b[i]*.8+c[i]*.28+x[i]*.1;suma(o,fil(ruido(3,m),"bp",2600,1.2),.025);o=ata(fil(o,"hp",120,.7),.13);return RV(o,.75,1.3,2.9,.6,hz(m))};
I.pad=function(m){var f=hz(m),x=nu(3.4);[-9,0,8].forEach(function(d,k){suma(x,osc(1,f,3.4,{det:d,ph:k*.31,v:.0016,vr:.7+k*.23,vt:.1}),.5)});suma(x,osc(0,f,3.4),.4);x=fil(x,"lp",1100,.8);return RV(ata(x,.18),.75,1.4,3.3,.7,hz(m))};
I.dron=function(m){var f=hz(m),x=osc(1,f,5,{det:-6}),y=osc(1,f*1.5,5,{det:5,ph:.4});suma(x,y,.35);suma(x,osc(0,f/2,5),.9);suma(x,osc(1,f,5,{det:9,ph:.6}),.8);x=fil(x,"lp",420,1.4);for(var i=0;i<x.length;i++)x[i]*=1+.22*sin(i/SR*P2*.4)+.1*sin(i/SR*P2*1.2);x=ata(x,.5);return RV(x,.8,1,5,.9,hz(m))};
I.bajo=function(m){/* redondo, de barrio */var f=hz(m),x=osc(3,f,1.6,{});suma(x,osc(0,f,1.6),.6);suma(x,osc(2,f,1.6,{pw:.3}),.3);x=fil(sat(x,1.5),"lp",1900,.9,620);suma(x,env(fil(ruido(.02,m),"bp",900,1),.0005,.004),.25);x=ata(x,.004);return RV(x,.85,.8,1.55,.2,hz(m))};
I.sierra=function(m){/* bajo con dientes, para pelear */var f=hz(m),x=osc(1,f,1.6,{det:-6}),y=osc(1,f,1.6,{det:7,ph:.4});suma(x,y,.9);var s=osc(2,f/2,1.6);suma(x,s,.45);var a=fil(x,"lp",3000,2.6,420),b=fil(x,"lp",420,1);suma(a,b,.6);a=sat(a,.9);a=ata(a,.004);return RV(a,.85,.9,1.55,.2,hz(m))};
/* ---------- batería y golpes ---------- */
I.k=function(){var x=env(osc(0,170,.36,{f1:47,tau:.026}),.0008,.085,.03);suma(x,env(fil(ruido(.02,2),"hp",2200,.7),.0003,.003),.3);return R(norma(sat(x,1.5),.95))};
I.K=function(){var x=env(osc(0,230,.5,{f1:39,tau:.034}),.0006,.13,.05);suma(x,env(fil(ruido(.03,3),"bp",3000,.8),.0003,.005),.45);return R(norma(sat(x,2.3),.95))};
I.s=function(){var x=env(fil(ruido(.3,5),"hp",900,.7),.0006,.058);suma(x,env(osc(3,238,.2,{f1:176,tau:.02}),.0006,.045),.75);suma(x,env(fil(ruido(.3,6),"bp",3900,1),.0006,.085),.5);return R(norma(sat(x,1.3),.9))};
I.c=function(){var x=nu(.32);[0,.011,.023].forEach(function(t,k){suma(x,env(fil(ruido(k===2?.28:.02,8+k),"bp",1450,1.3),.0005,k===2?.05:.005),k===2?1:.8,t)});return R(norma(x,.85))};
I.h=function(){return R(norma(env(fil(ruido(.09,11),"hp",7600,.8),.0004,.013),.7))};
I.H=function(){var x=fil(ruido(.45,12),"hp",6400,.8);suma(x,modos(3170,.45,[[1,.3,.09],[1.47,.3,.08],[2.09,.25,.07]]),.5);return R(norma(env(x,.0008,.09),.7))};
I.d=function(){/* platillo de ritmo */var x=modos(2150,1,[[1,.5,.16],[1.53,.4,.2],[2.21,.5,.14],[2.93,.4,.12],[3.61,.3,.1]]);suma(x,env(fil(ruido(1,13),"hp",5200,.8),.0005,.11),.6);return R(cola(norma(ata(x,.0006),.6)))};
I.X=function(){var x=fil(ruido(2.4,14),"hp",2600,.6);suma(x,modos(1470,2.4,[[1,.3,.4],[1.41,.3,.5],[2.13,.3,.36],[3.2,.3,.3],[4.4,.25,.25]]),1);return R(norma(env(x,.001,.42),.8))};
I.g=function(){/* güiro largo */var x=nu(.24);for(var i=0;i<13;i++)suma(x,env(fil(ruido(.02,20+i),"bp",2500+i*95,4),.0004,.0035),.35+.05*i,i*.0145);return R(norma(x,.75))};
I.x=function(){var x=nu(.09);for(var i=0;i<4;i++)suma(x,env(fil(ruido(.02,40+i),"bp",3300+i*160,4),.0004,.003),.8,i*.011);return R(norma(x,.7))};
I.m=function(){return R(norma(env(fil(ruido(.12,50),"bp",5600,1.1),.014,.02),.65))};
function parche(f,f1,d,t,r,s){var x=env(osc(0,f,d,{f1:f1,tau:.02}),.0008,t);suma(x,env(osc(0,f*1.59,d,{f1:f1*1.59,tau:.02}),.0008,t*.45),.35);suma(x,env(fil(ruido(.03,s),"bp",r,1),.0004,.005),.4);return x}
I.o=function(){return R(norma(parche(232,184,.4,.11,900,61),.85))};
I.a=function(){return R(norma(parche(372,308,.3,.062,1700,62),.8))};
I.z=function(){/* slap */return R(norma(env(fil(ruido(.12,63),"bp",2100,1.2),.0004,.018),.8))};
I.w=function(){return R(norma(ata(modos(294,.4,[[1,1,.075],[2.76,.35,.03],[5.1,.12,.012]]),.0006),.8))};
I.W=function(){return R(norma(ata(modos(392,.35,[[1,1,.062],[2.76,.35,.026],[5.1,.12,.01]]),.0006),.8))};
I.t=function(){var x=parche(455,352,.4,.085,2600,64);suma(x,modos(1180,.4,[[1,.2,.05],[1.7,.15,.04]]),1);return R(norma(x,.8))};
I.T1=function(){return R(norma(parche(210,132,.5,.13,1300,65),.9))};
I.T2=function(){return R(norma(parche(158,98,.6,.16,1100,66),.9))};
I.T3=function(){return R(norma(parche(112,68,.8,.22,900,67),.92))};
I.B=function(){/* tambora de banda / tambor grande */var x=env(osc(0,105,1.1,{f1:54,tau:.05}),.002,.24,.03);suma(x,env(fil(ruido(.12,68),"lp",420,.8),.002,.03),.9);return R(norma(sat(x,1.4),.95))};
I.r=function(){/* golpe de redoblante */var x=env(fil(ruido(.13,69),"hp",1500,.7),.0008,.028);suma(x,env(osc(3,250,.1,{f1:210,tau:.02}),.0008,.02),.45);return R(norma(x,.8))};
I.b=function(){/* cencerro */var x=osc(2,587,.35,{});suma(x,osc(2,845,.35,{}),.8);return R(norma(env(fil(x,"bp",1900,1.4),.0005,.055),.7))};
I.y=function(){/* yunque: metal contra metal */var x=modos(1020,.9,[[1,.7,.16],[2.32,.6,.12],[3.9,.5,.09],[5.17,.4,.06],[7.3,.2,.03]]);suma(x,env(fil(ruido(.03,70),"hp",3000,.7),.0003,.003),.6);return R(cola(norma(x,.7)))};
I.Z=function(){/* zapateado: tacón sobre tarima */var x=modos(168,.3,[[1,1,.05],[2.3,.5,.03],[4.4,.3,.015]]);suma(x,env(fil(ruido(.04,71),"bp",1500,1),.0004,.006),.7);return R(norma(x,.88))};
I.P=function(){/* pisotón de gradas */var x=nu(.5);for(var i=0;i<5;i++)suma(x,parche(120+i*9,62,.4,.07,420,80+i),.5,M.abs(rn())*.02);return R(norma(x,.92))};
/* ---------- efectos de transición ---------- */
I.sube=function(){/* barrido que levanta: 2 s */var x=fil(ruido(2,90),"bp",350,1.1,7200),y=osc(1,55,2,{f1:0}),n=x.length;for(var i=0;i<n;i++){var k=i/n;x[i]*=k*k}y=fil(osc(1,70,2,{f1:420,tau:1.1}),"lp",500,1,3800);for(i=0;i<n;i++)y[i]*=M.pow(i/n,2.4);suma(x,y,.3);return R(cola(norma(x,.7)))};
I.baja=function(){var x=fil(ruido(1.6,91),"bp",5200,.9,180);env(x,.01,.45);suma(x,env(osc(0,240,1.6,{f1:34,tau:.25}),.004,.4),.7);return R(norma(x,.8))};
I.rev=function(){var a=I.X().ch[0],n=M.floor(1.5*SR),x=new Float32Array(n);for(var i=0;i<n;i++)x[i]=a[n-1-i];for(i=0;i<200;i++)x[n-1-i]*=i/200;return R(norma(x,.7))};
I.golpe=function(){/* impacto grande con cola */var x=env(osc(0,120,2.6,{f1:31,tau:.12}),.001,.5,.05);suma(x,env(fil(ruido(2.6,92),"lp",2600,.7,120),.001,.35),.9);suma(x,I.X().ch[0],.25);return R(norma(sat(x,1.6),.95))};
I.latido=function(){var x=nu(.62);suma(x,env(osc(0,82,.3,{f1:44,tau:.03}),.004,.06),1);suma(x,env(fil(ruido(.1,93),"lp",210,.8),.004,.02),.6);suma(x,env(osc(0,66,.3,{f1:38,tau:.03}),.004,.07),.72,.235);suma(x,env(fil(ruido(.1,94),"lp",170,.8),.004,.02),.5,.235);return R(norma(x,.95))};
I.apaga=function(){/* se va la luz: transformador que muere */var d=1.7,x=osc(1,118,d,{f1:22,tau:.42}),y=osc(2,236,d,{f1:30,tau:.36});suma(x,y,.4);x=fil(x,"lp",3200,1.4,110);var n=x.length;for(var i=0;i<n;i++)x[i]*=M.pow(1-i/n,1.5);suma(x,env(fil(ruido(.25,95),"hp",1800,.7),.0004,.03),.8);suma(x,env(osc(0,90,1.2,{f1:30,tau:.05}),.001,.22),.9);return R(cola(norma(x,.9)))};
I.vinil=function(){/* disco viejo */SR=22050;var x=fil(ruido(4,96),"bp",1900,.5),n=x.length,i;for(i=0;i<n;i++)x[i]*=.05;sem(97);for(i=0;i<46;i++){var p=M.floor((rn()*.5+.5)*(n-400)),v=.2+.8*M.pow(rn()*.5+.5,3);for(var j=0;j<60;j++)x[p+j]+=rn()*v*exp(-j/9)}vuelta(x,.4,3.9,.35);var o=R(norma(x,.5),[.4,3.9]);SR=32000;return o};
/* todas las notas de todos los instrumentos salen igual de fuertes: la mezcla la decide la partitura */
function nivela(o){var x=o.ch[0],n=M.min(x.length,M.floor(.45*SR)),g=exp(-P2*250/SR),lp=0,s=0,p=0,i,v;for(i=0;i<n;i++){lp=x[i]+(lp-x[i])*g;v=x[i]-lp*.75;s+=v*v}for(i=0;i<x.length;i++){v=x[i]<0?-x[i]:x[i];if(v>p)p=v}g=M.min(.16/M.sqrt(s/n+1e-9),1.6/p);for(i=0;i<x.length;i++)x[i]*=g;return o}
/* cada quien con la resolución que necesita: los graves no gastan memoria de más */
var RES={bajo:16000,sierra:16000,dron:12000,tuba:16000,guitarron:16000,pad:16000,coro:20000,cuerdas:16000,caracol:16000,marimba:24000,flauta:24000,guitarra:24000,violin:24000,acordeon:24000,organo:24000,piano:24000,trompeta:24000,lead:24000};
F.hace=function(k){var p=k.split(":"),f=I[p[0]];SR=RES[p[0]]||32000;return p[1]!=null?nivela(f(+p[1])):f(0)};
return F}
/* ================= PARTITURAS =================
   b tempo · r raíz (MIDI) · oc octava de la melodía · n 16 = compás de 4, 12 = 6/8 o 3/4 (vals:1) · ch cuatro acordes [semitonos, m|M]
   A, B melodías y C el puente (con sus propios acordes cC), en corcheas ("-" sostiene, "." calla) · K contracanto: 2 notas por compás · os riff de pelea
   dr k bombo, s tarola, c palmas, h platillo, g güiro (L largo, x corto), o conga (g grave, a aguda, z palma), w madera (g a), t timbal, m maraca, b cencerro, y yunque, Z tacón, B tambor grande, P pisotón, d platillo de ritmo
   k2 bombo de variación · ba bajo (r raíz, 5 quinta, 8 octava) · bv voz del bajo · v voz A, v2 voz B, vC voz del puente · ac acompañamiento
   fo forma de 16 partes: I entrada, A, B, C puente, D solo ritmo, V valle, X clímax · cl quién canta el clímax · f vuelta de golpe */
var TEMA=T("12 - 15 17 19 - 17 15  20 - 19 15 12 - - .  15 - 17 19 22 - 19 17  19 - - 17 14 - - .");
var TEMAC=T("17 - 20 24 29 - 27 24  26 - 22 17 22 - 26 -  27 - 24 22 19 - 22 27  26 - 23 19 23 - - .");
var AM=[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],AMC=[[5,"m"],[-2,"M"],[3,"M"],[-5,"M"]],KT=[15,19,20,15,19,22,17,14];
var S={
 menu:{b:84,r:45,oc:12,n:16,ch:AM,A:TEMA,B:T(". . 19 17 15 - 12 .  . . 20 19 15 - 12 .  . . 22 19 17 - 15 .  . . 19 17 14 - 12 ."),C:TEMAC,cC:AMC,K:KT,os:T("0 . . 7 . . 12 . 0 . . 7 . 10 . 7"),
  dr:{k:"x.......x.......",g:"L...x.x.L...x.x.",o:"......a.....g.a.",h:"..x...x...x...x.",m:"x.x.x.x.x.x.x.x."},k2:"x.....x.x.......",ba:"r.....5.r...5.8.",bv:"bajo",v:"marimba",v2:"acordeon",vC:"flauta",ac:"upa",fo:"IABACBADAVBCABDC",cl:["trompeta","violin"]},
 barrio:{b:104,r:45,oc:12,n:16,ch:[[0,"m"],[5,"m"],[-4,"M"],[-5,"M"]],A:T("12 . 15 12 . 19 17 .  17 . 15 17 - - 12 .  15 . 17 15 . 20 19 .  19 - 17 15 14 - - ."),B:T("24 - 22 19 - 17 19 -  22 - 20 17 - 15 17 -  20 - 19 15 - 12 15 -  19 - 17 14 11 - . ."),
  C:T("20 - 24 - 27 - 24 20  22 - 26 - 29 - 26 22  27 - 24 22 19 - 22 24  23 - 26 - 23 - 19 ."),cC:[[-4,"M"],[-2,"M"],[3,"M"],[-5,"M"]],K:[15,12,17,20,20,15,14,11],os:T("0 . 0 3 . 0 5 . 0 . 0 3 . 7 5 3"),
  dr:{k:"x.......x.....x.",s:"....x.......x...",g:"L...x.x.L...x.x.",o:"......a...g...a.",h:"..x...x...x...x."},k2:"x..x....x.x.....",ba:"r.....5.r...5.8.",bv:"bajo",v:"marimba",v2:"acordeon",vC:"trompeta",ac:"upa",fo:"IAABDCABVABXDCXB",cl:["trompeta","acordeon"]},
 tianguis:{b:98,r:43,oc:12,n:16,ch:[[0,"m"],[-2,"M"],[-4,"M"],[-5,"M"]],A:T("19 19 17 19 . 15 . 12  17 17 15 17 . 14 . 10  15 15 14 15 . 12 . 8  14 - 17 19 - . . ."),B:T("12 15 19 24 - 22 19 .  10 14 17 22 - 20 17 .  8 12 15 20 - 19 15 .  19 17 15 14 11 - . ."),
  C:T("27 27 . 26 27 - 22 .  26 26 . 24 26 - 22 .  24 24 . 22 20 - 24 .  23 - 26 - 19 - . ."),cC:[[3,"M"],[-2,"M"],[-4,"M"],[-5,"M"]],K:[15,12,14,17,12,15,14,11],os:T("0 . 3 . 0 . 7 . 0 . 3 . 8 7 3 2"),
  dr:{k:"x.......x.......",s:"............x.x.",g:"L...x.x.L...x.x.",o:"..a...a.g.a...a.",t:"..............xx",b:"x...x...x...x..."},k2:"x.....x.x.......",ba:"r...5...r...5.8.",bv:"bajo",v:"acordeon",v2:"trompeta",vC:"marimba",ac:"upa",fo:"DABACBADVABXCADX",cl:["trompeta","trompeta"]},
 azoteas:{b:112,r:42,oc:12,n:16,ch:[[0,"m"],[3,"M"],[-2,"M"],[5,"m"]],A:T("19 - - 17 19 - 22 -  22 - - 19 15 - - .  17 - - 15 14 - 17 -  17 - 20 - 24 - - ."),B:T("24 - 26 27 - 26 24 -  22 - 19 - 15 - 19 -  22 - 21 22 - 17 14 -  20 - 19 17 - - . ."),
  C:T("27 - - 24 27 - 31 -  29 - - 26 29 - 22 -  31 - - 27 22 - 27 -  26 - - 23 19 - - ."),cC:[[-4,"M"],[-2,"M"],[3,"M"],[-5,"M"]],K:[19,15,22,19,17,14,20,17],os:T("0 . 12 . 7 . 12 . 0 . 12 . 10 . 7 ."),
  dr:{k:"x.....x.x.......",s:"....x.......x...",h:"x.x.x.x.x.x.x.xx",m:"..x...x...x...x."},k2:"x..x....x.....x.",ba:"r.r.r.r.r.r.r.8.",bv:"sierra",v:"flauta",v2:"lead",vC:"violin",ac:"arp",fo:"VABIACBADVBXACXB",cl:["lead","violin"]},
 metro:{b:126,r:40,oc:12,n:16,ch:[[0,"m"],[0,"m"],[1,"M"],[-2,"M"]],A:T("12 . . 12 . . 15 .  12 . . 12 . . 10 .  13 . . 13 . . 17 .  14 . 14 . 10 . . ."),B:T("24 . 24 . 22 . 19 .  24 . 24 . 27 . 24 .  25 . 25 . 29 . 20 .  22 - 20 - 17 - . ."),
  C:T("20 . 24 . 27 - 24 .  22 . 26 . 29 - 26 .  24 . 27 . 31 - 27 .  25 - 29 - 32 - 29 ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[1,"M"]],K:[12,19,15,12,13,17,14,10],os:T("0 0 . 0 . 0 1 . 0 0 . 0 . 3 1 0"),
  dr:{k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x.",w:"x..x..x...x..x..",d:"x.x.x.x.x.x.x.x."},k2:"x...x...x..x..x.",ba:"r..r..r.r..r..5.",bv:"sierra",v:"cuadra",v2:"lead",vC:"coro",ac:"stab",fo:"DADABDCAVDABXCDX",cl:["lead","coro"]},
 nube:{b:120,r:47,oc:12,n:16,ch:[[0,"m"],[7,"m"],[-4,"M"],[3,"M"]],A:T("24 . 19 . 15 . 19 .  26 . 22 . 19 . 22 .  20 . 15 . 12 . 15 .  22 . 19 . 15 . . ."),B:T("12 - - - 19 - - 20  22 - - 19 - - . .  15 - - - 20 - - 19  15 - - 14 15 - . ."),
  C:T("29 - 27 24 20 - 24 -  27 - 24 19 15 - 19 -  24 - 27 24 20 - 15 -  22 - 26 - 29 - 26 ."),cC:[[5,"m"],[0,"m"],[-4,"M"],[-2,"M"]],K:[12,15,14,10,12,8,15,10],os:T("0 . 7 . 12 . 7 . 3 . 10 . 7 . 3 ."),
  dr:{k:"x.........x.....",s:"....x..x.....x..",h:"x.xxx.x.x.x.xxx.",m:"....x.......x..."},k2:"x..x......x..x..",ba:"r.....r...r.....",bv:"bajo",v:"campana",v2:"flauta",vC:"lead",ac:"arp",fo:"VIABAVCBADIABXCX",cl:["coro","campana"]},
 feria:{b:164,r:48,oc:12,n:12,vals:1,ch:[[0,"M"],[-3,"m"],[5,"M"],[7,"M"]],A:T("16 - 17 19 - 24  21 - 19 16 - -  17 - 19 21 - 26  23 - 21 19 - ."),B:T("24 - 23 24 - 28  21 - 20 21 - 24  17 - 16 17 - 21  19 - 23 26 - ."),
  C:T("21 - 24 28 - 24  26 - 24 21 - 17  21 - 24 28 - 24  31 - 29 26 - 23"),cC:[[-3,"m"],[2,"m"],[-3,"m"],[7,"M"]],K:[16,19,12,16,17,21,14,11],os:T("0 . . . 7 . . . 4 . 5 ."),
  dr:{k:"x...........",s:"....x...x...",h:"..x...x...x.",m:"x.x.x.x.x.x."},k2:"x.......x...",ba:"r...........",bv:"bajo",v:"organo",v2:"trompeta",vC:"campana",ac:"vals",fo:"IABACBADVCABXCBX",cl:["trompeta","organo"]},
 panteon:{b:92,r:45,oc:12,n:12,ch:[[0,"m"],[5,"m"],[-5,"M"],[0,"m"]],A:T("12 - 15 19 - 17  17 - 20 24 - 20  19 - 17 11 - 14  12 - - . . ."),B:T("24 - 23 24 - 19  20 - 19 20 - 17  14 - 17 19 - 23  24 - - 19 - ."),
  C:T("27 - 24 20 - 24  27 - 22 19 - 22  24 - 20 17 - 20  19 - 23 26 - ."),cC:[[-4,"M"],[3,"M"],[5,"m"],[-5,"M"]],K:[15,12,20,17,14,11,15,12],os:T("0 . 3 . 7 . 8 . 7 . 3 ."),
  dr:{k:"x.....x.....",w:"...a..g..a.a",h:"......x.....",o:"..a..a..a.g."},k2:"x...x.x.....",ba:"r.....5..8..",bv:"guitarron",v:"guitarra",v2:"flauta",vC:"violin",ac:"rasgueo",fo:"VAIABCAVDABCXABX",cl:["violin","coro"]},
 arena:{b:132,r:43,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[-2,"M"],[-5,"M"]],A:T("12 . 12 12 19 - - .  20 - 19 17 15 - - .  17 . 17 17 22 - - .  19 - 17 15 14 - - ."),B:T("24 - 22 24 19 - 15 .  20 - 19 20 15 - 12 .  22 - 20 22 17 - 14 .  19 - 20 19 14 - 19 ."),
  C:T("24 . 24 24 29 - 27 24  27 . 27 27 24 - 19 -  24 . 24 24 27 - 24 20  19 - 23 - 26 - - ."),cC:[[5,"m"],[0,"m"],[-4,"M"],[-5,"M"]],K:[19,15,20,15,17,14,14,11],os:T("0 . 0 0 . 0 3 . 0 . 0 0 7 . 5 3"),
  dr:{k:"x..x..x.x...x...",s:"....x.......x.xx",h:"x.x.x.x.x.x.x.x.",t:"..........x.x...",P:"x...............",c:"....x.......x..."},k2:"x.x...x.x.x.....",ba:"r.r.r.r.r.r.5.8.",bv:"sierra",v:"trompeta",v2:"lead",vC:"trompeta",ac:"stab",fo:"DABADCBAVABXDCXB",cl:["trompeta","coro"]},
 fabrica:{b:118,r:41,oc:12,n:16,ch:[[0,"m"],[0,"m"],[3,"M"],[2,"M"]],A:T("12 12 . 15 . 12 10 .  12 12 . 17 . 15 12 .  15 15 . 19 . 15 14 .  14 14 . 18 . 14 11 ."),B:T("19 - 17 - 15 - 12 -  19 - 20 - 19 - 15 -  22 - 19 - 15 - 19 -  18 - 14 - 18 - 21 ."),
  C:T("24 . 20 24 27 . 24 .  26 . 22 26 29 . 26 .  27 . 24 27 31 . 27 .  26 . 23 26 19 - . ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[-5,"M"]],K:[12,15,19,15,19,22,18,14],os:T("0 0 . 3 . 0 0 . 5 . 3 . 0 . 7 ."),
  dr:{k:"x...x...x...x...",s:"....x.......x...",w:"a.ga..a.a.ga..aa",h:"..x...x...x...x.",y:"......x.......x.",m:"x.xxx.xxx.xxx.xx"},k2:"x...x..xx...x...",ba:"rr..r.5.rr..r.8.",bv:"sierra",v:"marimba",v2:"trompeta",vC:"marimba",ac:"stab",fo:"DADABDCABVDABXCX",cl:["trompeta","marimba"]},
 canales:{b:112,r:50,oc:0,n:12,ch:[[0,"M"],[5,"M"],[7,"M"],[0,"M"]],A:T("16 - 19 24 - 23  21 - 17 14 - 17  19 - 17 14 - 11  12 - 16 19 - ."),B:T("28 - 26 24 - 19  26 - 24 21 - 17  23 - 21 19 - 14  16 - 12 7 - ."),
  C:T("24 - 21 16 - 21  24 - 21 17 - 21  26 - 21 17 - 14  19 - 23 26 - ."),cC:[[9,"m"],[5,"M"],[2,"m"],[7,"M"]],K:[16,12,17,21,19,14,16,19],os:T("0 . 7 . 4 . 0 . 7 9 7 4"),
  dr:{k:"x.......x...",w:"..a.a..g..a.",h:"x..x..x..x..",Z:"x..x..x.x.x."},k2:"x.....x.x...",ba:"r...5...8...",bv:"guitarron",v:"marimba",v2:"violin",vC:"flauta",ac:"rasgueo",fo:"IABVACBABDACBXCX",cl:["violin","violin"]},
 estadio:{b:128,r:45,oc:12,n:16,ch:[[0,"M"],[7,"M"],[9,"m"],[5,"M"]],A:T("12 12 . 12 16 - 19 -  19 19 . 19 14 - 11 -  16 16 . 16 12 - 9 -  17 - 16 14 12 - - ."),B:T("24 - 23 - 19 - 16 -  26 - 23 - 19 - 14 -  21 - 24 - 16 - 21 -  17 - 21 - 24 - - ."),
  C:T("21 . 21 24 28 - 24 .  24 . 21 17 21 - 17 .  19 . 19 24 28 - 24 .  23 - 26 - 19 23 26 ."),cC:[[9,"m"],[5,"M"],[0,"M"],[7,"M"]],K:[16,19,14,11,16,12,17,21],os:T("0 . 0 . 7 . 0 . 9 . 7 . 4 . 2 ."),
  dr:{k:"x...x...x...x...",c:"....x.......x...",t:"x..x..x...x.x...",h:"..x...x...x...x.",B:"......x.......x.",r:"x.xxx.xxx.xxx.xx"},k2:"x..xx...x..xx...",ba:"r..r..5.r..r..8.",bv:"tuba",v:"trompeta",v2:"lead",vC:"coro",ac:"stab",fo:"DABADCBAVDABXCXB",cl:["trompeta","coro"]},
 piramide:{b:96,r:40,oc:12,n:16,ch:[[0,"m"],[-2,"M"],[0,"m"],[-2,"M"]],A:T("12 - 15 - 17 19 - -  17 - 14 - 10 - - .  12 - 15 - 19 22 - -  17 - 14 15 12 - - ."),B:T("24 - - 22 19 - 17 -  22 - - 19 17 - 14 -  24 - 27 - 24 - 22 19  17 - 14 - 10 - - ."),
  C:T("24 - 27 - 20 - 24 -  26 - 22 - 17 - 22 -  26 - 22 - 19 - 14 -  12 - 15 - 19 - - ."),cC:[[-4,"M"],[-2,"M"],[-5,"m"],[0,"m"]],K:[12,19,10,17,12,19,14,10],os:T("0 . . 0 . . 3 . 0 . . 0 . 5 3 ."),
  dr:{k:"x..x....x..x....",w:"g.a.g.aag.a.ga.a",o:"......g.......g.",B:"x.......x..x....",m:"..x...x...x...x."},k2:"x.....x.x.....x.",ba:"r.......r.....5.",bv:"bajo",v:"flauta",v2:"caracol",vC:"coro",ac:"dron",fo:"VDABAVCDABDXACBX",cl:["caracol","coro"]},
 lab:{b:122,r:45,oc:12,n:16,ch:[[0,"m"],[1,"M"],[0,"m"],[-1,"M"]],A:T("12 . 13 . 12 . 7 .  13 . 17 . 13 . 8 .  12 . 15 . 19 . 15 .  11 . 15 . 18 . 15 ."),B:T("24 - - 25 24 - 19 -  25 - - 29 25 - 20 -  24 - - 27 24 - 19 -  23 - 27 - 30 - - ."),
  C:T("24 . 20 . 17 . 20 24  25 . 22 . 18 . 22 25  24 . 20 . 29 . 24 20  23 . 26 . 19 . 23 26"),cC:[[5,"m"],[6,"M"],[5,"m"],[-5,"M"]],K:[15,12,17,13,19,15,15,11],os:T("0 . 0 1 0 . 7 . 0 . 0 1 0 . 6 7"),
  dr:{k:"x...x...x...x...",s:"....x.......x..x",h:"xx.xxx.xxx.xxx.x",m:"..x...x...x...x."},k2:"x...x.x.x...x...",ba:"r...r..rr...r.5.",bv:"sierra",v:"cuadra",v2:"flauta",vC:"campana",ac:"arp",fo:"IADABCADVABXDCXB",cl:["lead","campana"]},
 planta:{b:168,r:41,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[-5,"m"],[-2,"M"]],A:T("12 - - - 19 - - -  20 - - - 15 - - -  14 - - - 19 - - -  17 - - - 14 - . ."),B:T("24 . 24 22 19 . 15 .  27 . 24 20 15 . 20 .  26 . 22 19 14 . 19 .  22 . 17 14 10 . 14 ."),
  C:T("27 - - 24 20 - 24 27  29 - - 26 22 - 26 29  31 - - 27 24 - 27 31  31 - 27 - 22 - 27 ."),cC:[[-4,"M"],[-2,"M"],[0,"m"],[3,"M"]],K:[19,15,15,12,14,10,17,14],os:T("0 . 0 0 . 3 . 0 . 0 7 . 5 . 3 ."),
  dr:{k:"x.........x.....",s:"....x..x.x..x...",h:"x.xxx.xxx.xxx.xx",d:"x...x...x...x...",y:"..............x."},k2:"x.x.......xx....",ba:"r.....r...r...8.",bv:"sierra",v:"lead",v2:"cuadra",vC:"cuerdas",ac:"arp",fo:"DIABADCBVABXDCXB",cl:["lead","trompeta"]},
 nucleo:{b:140,r:45,oc:12,n:16,ch:AM,A:TEMA,B:T("24 - 27 29 31 - 29 27  32 - 31 27 24 - 27 -  27 - 29 31 34 - 31 29  31 - - 29 26 - - ."),
  C:T("29 - 27 24 20 - 24 29  27 - 24 19 15 - 19 24  24 - 20 27 24 - 20 15  19 - 23 26 31 - - ."),cC:[[5,"m"],[0,"m"],[-4,"M"],[-5,"M"]],K:KT,os:T("0 . 0 3 5 . 7 . 0 . 0 3 10 . 7 5"),
  dr:{k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...xx",t:"..............xx",d:"x.x.x.x.x.x.x.x."},k2:"x...x..xx...x.x.",ba:"r.r8r.r8r.r8r.r8",bv:"sierra",v:"lead",v2:"lead",vC:"coro",ac:"arp",fo:"VABDACBAVDABXCXB",cl:["lead","coro"]},
 norte:{b:138,r:47,oc:0,n:16,ch:[[0,"M"],[0,"M"],[7,"M"],[7,"M"]],A:T("12 16 19 16 24 - 19 .  21 19 16 12 16 - . .  14 19 23 19 26 - 23 .  21 19 17 14 11 - . ."),B:T("24 24 23 24 28 - 24 .  21 21 19 21 24 - 19 .  23 23 21 23 26 - 23 .  19 21 23 19 23 - . ."),
  C:T("21 21 . 24 21 - 17 .  19 19 . 24 19 - 16 .  23 23 . 26 23 - 19 .  24 - 19 16 12 - . ."),cC:[[5,"M"],[0,"M"],[7,"M"],[0,"M"]],K:[16,19,12,16,14,11,14,19],os:T("0 . 4 . 7 . 4 . 0 . 4 . 7 9 7 4"),
  dr:{k:"x...x...x...x...",s:"..x...x...x...x.",h:"..x...x...x...x.",r:"......xx......xx",b:"x...x...x...x..."},k2:"x...x..xx...x...",ba:"r...5...r...5...",bv:"tuba",v:"acordeon",v2:"trompeta",vC:"acordeon",ac:"upa",fo:"DABACBADABCXDABX",cl:["trompeta","acordeon"]},
 kawaii:{b:148,r:48,oc:0,n:16,ch:[[5,"M"],[7,"M"],[4,"m"],[9,"m"]],A:T("24 . 28 29 . 28 24 .  26 . 31 35 . 31 26 .  28 . 31 35 . 31 28 .  24 28 33 - 28 - 24 ."),B:T("36 - 33 29 - 28 29 -  35 - 31 26 - 31 35 -  31 - 28 23 - 28 31 -  33 - 36 - 40 - - ."),
  C:T("29 - 28 24 21 - 24 -  31 - 29 26 23 - 26 -  28 - 31 28 24 - 28 -  31 28 24 19 24 - - ."),cC:[[5,"M"],[7,"M"],[0,"M"],[0,"M"]],K:[21,17,23,19,19,16,21,16],os:T("0 . 7 . 12 . 7 . 4 . 7 . 12 . 9 7"),
  dr:{k:"x.....x.x.....x.",c:"....x.......x...",h:"x.xxx.xxx.xxx.xx",s:"....x.......x...",m:"x.x.x.x.x.x.x.x."},k2:"x...x...x...x...",ba:"r..r..8.r..r..8.",bv:"bajo",v:"campana",v2:"cuadra",vC:"flauta",ac:"stab",fo:"IABACBDABVCABXCX",cl:["lead","campana"]},
 jarana:{b:126,r:50,oc:0,n:12,ch:[[0,"M"],[7,"M"],[7,"M"],[0,"M"]],A:T("19 19 16 19 - 24  23 23 19 14 - 19  17 17 14 11 - 14  16 14 12 7 - ."),B:T("24 - 28 26 24 23  26 - 23 19 - 23  21 - 17 14 17 21  19 16 12 24 - ."),
  C:T("21 - 24 21 17 21  19 - 24 19 16 19  23 - 26 23 19 14  16 19 24 24 - ."),cC:[[5,"M"],[0,"M"],[7,"M"],[0,"M"]],K:[16,19,14,19,11,14,16,12],os:T("0 . 4 7 . 4 0 . 7 9 7 4"),
  dr:{k:"x.....x.....",s:"...x..x..x..",t:"......x.x.x.",h:"x.x.x.x.x.x.",Z:"x..x..x.x.x."},k2:"x..x..x.....",ba:"r...5.8...5.",bv:"guitarron",v:"trompeta",v2:"violin",vC:"marimba",ac:"rasgueo",fo:"DABACBADABCXDABX",cl:["trompeta","violin"]},
 /* ---- momentos ---- */
 feliz:{b:108,r:48,oc:0,n:16,ch:[[0,"M"],[-3,"m"],[5,"M"],[7,"M"]],A:T("16 . 19 24 . 21 19 .  16 . 19 21 . 19 16 .  17 . 21 24 . 26 24 .  23 . 19 23 26 - - ."),B:T("24 24 . 28 . 24 19 .  24 24 . 28 . 24 21 .  21 21 . 24 . 21 17 .  19 . 23 . 26 - . ."),
  C:T("28 - 24 19 24 - 28 -  28 - 24 21 24 - 28 -  29 - 24 21 24 - 29 -  26 - 23 - 19 - . ."),cC:[[0,"M"],[-3,"m"],[5,"M"],[7,"M"]],K:[16,19,16,12,21,17,19,14],os:T("0 . 4 . 7 . 9 . 7 . 4 . 0 . 7 ."),
  dr:{k:"x.......x.....x.",c:"....x.......x...",g:"L...x.x.L...x.x.",o:"..a...a...g.a.a.",b:"x...x...x...x...",t:"..............xx"},k2:"x..x....x.......",ba:"r.....5.r...5.8.",bv:"bajo",v:"trompeta",v2:"acordeon",vC:"marimba",ac:"upa",fo:"ABABCABA",cl:["trompeta","acordeon"]},
 mariachi:{b:100,r:48,oc:0,n:12,ch:[[0,"M"],[7,"M"],[7,"M"],[0,"M"]],A:T("19 - 19 24 - 26  26 - 28 26 - 23  23 - 24 26 - 29  28 - 24 19 - ."),B:T("21 - 24 29 - 28  28 - 24 19 - 24  26 - 29 26 - 23  24 - - . 19 ."),C:T("21 - 24 29 - 28  28 - 24 19 - 24  26 - 29 26 - 23  24 - - . 19 ."),cC:[[5,"M"],[0,"M"],[7,"M"],[0,"M"]],K:[16,19,14,19,17,14,16,12],os:T("0 . 7 . 4 . 0 . 7 . 4 ."),
  dr:{k:"x...........",Z:"x...x...x...",c:"........x..."},k2:"x...........",ba:"r.....5.8...",bv:"guitarron",v:"trompeta",v2:"violin",vC:"violin",ac:"rasgueo",fo:"ACACAAAC",cl:["trompeta","violin"]},
 pinata:{b:150,r:50,oc:0,n:12,ch:[[0,"M"],[0,"M"],[7,"M"],[0,"M"]],A:T("12 16 19 24 - 19  21 - 19 16 - 12  14 19 23 26 - 23  24 19 16 12 - ."),B:T("28 - 24 28 - 24  28 24 21 19 - .  23 - 19 23 26 29  28 - 24 . 24 ."),C:T("28 - 24 28 - 24  28 24 21 19 - .  23 - 19 23 26 29  28 - 24 . 24 ."),cC:[[0,"M"],[0,"M"],[7,"M"],[0,"M"]],K:[16,12,16,19,14,19,16,12],os:T("0 . 7 . 4 . 0 . 7 . 4 ."),
  dr:{k:"x.....x.....",c:"...x.....x..",w:"a.ga.ga.ga.g",t:"..........xx"},k2:"x.....x.....",ba:"r.....5.....",bv:"tuba",v:"marimba",v2:"organo",vC:"trompeta",ac:"rasgueo",fo:"ABABABAB",cl:["trompeta","marimba"]},
 /* el tema al revés: lo que en NEONIA sube, en el Apagador baja */
 apagador:{b:146,r:41,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[1,"M"],[-5,"M"]],A:T("24 - 20 19 17 - 19 20  15 - 17 20 24 - - .  20 - 19 17 13 - 17 20  19 - - 17 11 - - ."),B:T("24 . 24 25 24 . 19 .  20 . 20 24 20 . 15 .  25 . 25 24 20 . 17 .  23 - 19 - 26 - 23 ."),C:T("24 . 24 25 24 . 19 .  20 . 20 24 20 . 15 .  25 . 25 24 20 . 17 .  23 - 19 - 26 - 23 ."),cC:[[0,"m"],[-4,"M"],[1,"M"],[-5,"M"]],K:[12,7,15,12,13,8,14,11],os:T("0 . 1 0 . 0 . 6 0 . 1 0 7 . 6 1"),
  dr:{k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x.",B:"x.......x.....x.",y:"......x........."},k2:"x..xx...x..xx...",ba:"r.r.r.r8r.r.r.r8",bv:"sierra",v:"coro",v2:"lead",vC:"tuba",ac:"stab",fo:"ADABDCABXDABDCXB",cl:["coro","lead"]},
 victoria:{b:116,r:45,oc:12,n:16,ch:[[0,"M"],[5,"M"],[7,"M"],[0,"M"]],A:T("12 - 16 17 19 - 21 19  24 - 21 17 21 - - .  23 - 19 23 26 - 28 26  28 - - - 24 - - ."),B:T("12 - 16 17 19 - 17 16  21 - 17 14 17 - - .  19 - 23 21 19 - 17 14  16 - - - 12 - - ."),C:TEMA,cC:AM,K:[16,19,21,17,19,14,19,16],os:T("0 . 4 . 7 . 4 . 0 . 4 . 7 . 4 ."),
  dr:{k:"x...x...x...x...",s:"....x.......x...",r:"x.xxx.xxx.xxx.xx",h:"..x...x...x...x."},k2:"x...x...x...x...",ba:"r...5...r...5...",bv:"tuba",v:"trompeta",v2:"marimba",vC:"flauta",ac:"rasgueo",fo:"AB",cl:["trompeta","violin"]},
 derrota:{b:58,r:45,oc:12,n:16,ch:[[0,"m"],[-4,"M"],[5,"m"],[-5,"M"]],A:T("12 - 15 17 19 - 17 15  20 - 19 15 12 - - .  20 - 17 - 12 - 17 .  14 - - 11 . . . ."),B:T("12 - 15 . 19 - - .  20 - . 15 12 - - .  17 - 20 . . - 17 -  11 - - . . . . ."),C:TEMA,cC:AM,K:[12,7,8,12,5,8,7,2],os:T("0 . . . . . . . 0 . . . . . . ."),
  dr:{},k2:"................",ba:"r...............",bv:"bajo",v:"caja",v2:"piano",vC:"caja",ac:"dron",fo:"AB",cl:["caja","caja"]}
};
var ALIAS={titulo:"menu",xochimilco:"canales",tortilleria:"fabrica",laboratorio:"lab",saul:"jarana",mia:"kawaii",badbuncio:"norte"};
/* ================= HORNO: pide sonidos, los cuece en otro hilo y los guarda ================= */
var H=SFX._horno={B:{},mas:[],n:0,ms:0,w:null,modo:""},COLA=[],coc=0,t0w=0;
function llega(k,sr,ch,l){var q=H.B[k];if(!q||q.b||q.ch)return;q.sr=sr;q.ch=ch;q.l=l;H.n++;coc--;if(H.n>230)limpia()}
function limpia(){/* no guardar para siempre lo que ya no suena */var L=Object.keys(H.B).filter(function(k){return/:/.test(k)&&(H.B[k].b||H.B[k].ch)}).sort(function(a,b){return H.B[a].u-H.B[b].u});L.slice(0,40).forEach(function(k){delete H.B[k];H.n--})}
var F0=null;function local(){if(!COLA.length)return;if(!F0){F0=LAB();H.mas.forEach(function(f){f(F0)})}var k=COLA.shift(),t=performance.now();try{var r=F0.hace(k);llega(k,r.sr,r.ch,r.l)}catch(e){coc--;H.err=k+" "+e}H.ms+=performance.now()-t;if(COLA.length)setTimeout(local,typeof N!=="undefined"&&N.scr==="game"&&N.R&&!N.R.paused?70:12)}
function obrero(){if(H.modo)return;H.modo="hilo";try{var src="var F=("+LAB+")();"+H.mas.map(function(f){return"("+f+")(F);"}).join("")+"onmessage=function(e){var k=e.data;try{var r=F.hace(k);postMessage([k,r.sr,r.ch,r.l],r.ch.map(function(c){return c.buffer}))}catch(x){postMessage([k,0,0,String(x)])}}",u=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));H.w=new Worker(u);H.w.onmessage=function(e){var d=e.data;H.vivo=1;if(!d[1]){H.err=d[0]+" "+d[3];coc--;return}llega(d[0],d[1],d[2],d[3])};H.w.onerror=function(){sinHilo()}}catch(e){sinHilo()}
 setTimeout(function(){if(!H.vivo)sinHilo()},5000)}
function sinHilo(){if(H.modo==="aqui")return;H.modo="aqui";try{H.w&&H.w.terminate()}catch(e){}H.w=null;for(var k in H.B){var q=H.B[k];if(!q.ch&&!q.b&&COLA.indexOf(k)<0)COLA.push(k)}setTimeout(local,10)}
H.pide=function(k){var q=H.B[k];if(q)return q;q=H.B[k]={u:H.t||0};coc++;obrero();if(H.w)H.w.postMessage(k);else{COLA.push(k);if(COLA.length===1)setTimeout(local,10)}return q};
/* da el sonido listo para tocar, o null si todavía se está cociendo */
H.da=function(k,A){var q=H.B[k]||H.pide(k);if(q.b)return q;if(!q.ch)return null;var b=A.createBuffer(q.ch.length,q.ch[0].length,q.sr);for(var c=0;c<q.ch.length;c++)if(b.copyToChannel)b.copyToChannel(q.ch[c],c);else b.getChannelData(c).set(q.ch[c]);q.b=b;q.ch=null;return q};
H.falta=function(){return coc};
/* una nota de un instrumento: hay una muestra cada 4 semitonos y se corrige la velocidad */
function zona(m){return 4*Math.round(m/4)}
function nk(v,m){return v+":"+zona(m)}

/* ================= MESA: canales fijos que se reutilizan (no se crean ni se tiran por nota) ================= */
/* canal: [voces, volumen, lugar en el estéreo, reverberación, eco, por la compresión del bombo] */
var TIRA={k:[3,.56,0,0,0,0],s:[4,.74,-.04,.16,0,0],h:[5,.95,.2,.03,0,0],p1:[7,.6,-.42,.12,0,0],p2:[7,.95,.42,.14,0,0],b:[3,.33,0,0,0,1],a:[10,.74,-.24,.16,0,1],r:[8,.46,.34,.2,.42,1],m:[6,.86,.04,.26,.14,0],m2:[5,.52,-.3,.3,.1,0],c:[4,.56,.34,.36,0,1],p:[8,.7,0,.4,0,1],o:[5,.5,-.12,.08,.14,1],f:[4,.6,0,.35,0,0],l:[2,.8,0,.06,0,-1]};
var ANCHO={a:[.0087,.0151],p:[.0113,.0173],r:[.0061,.0131],c:[.0097,.0149],m2:[.0071,.0127]};
function Tira(G,k){var A=G.A,q=TIRA[k],s={in:A.createGain(),z:[]},p=A.createStereoPanner?A.createStereoPanner():null;s.in.gain.value=q[1];var sal=s.in;if(p){p.pan.value=q[2];s.in.connect(p);sal=p;if(ANCHO[k]){sal=A.createGain();sal.gain.value=1;var ce=A.createGain();ce.gain.value=.62;p.connect(ce);ce.connect(sal);ANCHO[k].forEach(function(t,i){var y=A.createDelay(.05),g=A.createGain(),l=A.createStereoPanner();y.delayTime.value=t;g.gain.value=.6;l.pan.value=i?.95:-.95;s.in.connect(y);y.connect(g);g.connect(l);l.connect(sal)})}}sal.connect(q[5]===1?G.d:q[5]===-1?G.fin:G.o);if(q[3]){var v=A.createGain();v.gain.value=q[3];sal.connect(v);v.connect(G.v)}if(q[4]){var y=A.createGain();y.gain.value=q[4];s.in.connect(y);y.connect(G.y)}for(var i=0;i<q[0];i++){var g=A.createGain();g.gain.value=0;g.connect(s.in);s.z.push({g:g,fin:0,s:null})}return s}
function curvaTope(){var n=2049,c=new Float32Array(n);for(var i=0;i<n;i++){var x=i/(n-1)*2-1,a=Math.abs(x),y=a<.6?a:.6+.29*Math.tanh((a-.6)/.29);c[i]=x<0?-y:y}return c}
function eco1(A,seg,pot,sm){var n=Math.floor(A.sampleRate*seg),b=A.createBuffer(2,n,A.sampleRate);for(var k=0;k<2;k++){var d=b.getChannelData(k),lp=0;for(var i=0;i<n;i++){var u=i/n;lp+=(sm+(1-sm)*(1-u))*((Math.random()*2-1)-lp);d[i]=lp*Math.pow(1-u,pot)*(i<A.sampleRate*.012?i/(A.sampleRate*.012):1)}}return b}
function Mesa(A,dest,q){var G={A:A,S:{}};G.o=A.createGain();G.d=A.createGain();G.d.connect(G.o);G.nv=A.createGain();G.lp=A.createBiquadFilter();G.lp.type="lowpass";G.lp.frequency.value=15800;G.lp.Q.value=.7;G.o.connect(G.nv);G.nv.connect(G.lp);
 G.fin=A.createGain();G.lp.connect(G.fin);/* ecualizador: menos retumbe abajo y más filo arriba, para que en la bocina del celular se oiga todo */var e1=A.createBiquadFilter(),e2=A.createBiquadFilter(),e3=A.createBiquadFilter();e1.type="lowshelf";e1.frequency.value=105;e1.gain.value=-4.5;e2.type="peaking";e2.frequency.value=2100;e2.Q.value=.7;e2.gain.value=2.4;e3.type="highshelf";e3.frequency.value=4200;e3.gain.value=6;e1.connect(e2);e2.connect(e3);var c=A.createDynamicsCompressor();c.threshold.value=-15;c.knee.value=8;c.ratio.value=4;c.attack.value=.006;c.release.value=.18;G.fin.connect(e1);e3.connect(c);G.pre=A.createGain();G.pre.gain.value=.95;c.connect(G.pre);var w=A.createWaveShaper();w.curve=curvaTope();G.pre.connect(w);G.av=A.createGain();w.connect(G.av);G.m=A.createGain();G.m.gain.value=1.1;G.av.connect(G.m);G.m.connect(dest);
 G.v=A.createGain();var rv=A.createConvolver();rv.buffer=eco1(A,q===0?.8:1.9,2.4,.25);G.v.connect(rv);var vr=G.vr=A.createGain();vr.gain.value=.9;rv.connect(vr);vr.connect(G.o);
 G.y=A.createGain();var dl=G.dl=A.createDelay(1.5),fb=A.createGain(),lp=A.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;dl.delayTime.value=.4;fb.gain.value=.36;G.y.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);var yo=A.createGain();yo.gain.value=.8;lp.connect(yo);yo.connect(G.o);for(var k in TIRA)G.S[k]=Tira(G,k);return G}
/* toca un sonido en un canal. d = duración (si se omite, suena completo) */
function toca(G,ti,k,t,v,rate,d,rel){var b=H.da(k,G.A);if(!b)return 0;b.u=t;var S=G.S[ti],z=S.z,x=z[0],i;for(i=0;i<z.length;i++){if(z[i].fin<=t){x=z[i];break}if(z[i].fin<x.fin)x=z[i]}if(x.fin>t&&x.s)try{x.s.stop(t)}catch(e){}
 var s=G.A.createBufferSource(),g=x.g.gain,L,f;rate=rate||1;s.buffer=b.b;if(rate!==1)s.playbackRate.value=rate;L=b.b.duration/rate;rel=rel||.03;g.cancelScheduledValues(t);g.setValueAtTime(v,t);if(d!=null&&(b.l||d<L)){if(b.l){s.loop=true;s.loopStart=b.l[0];s.loopEnd=b.l[1]}g.setTargetAtTime(0,t+d,rel);f=t+d+rel*6}else f=t+L;s.connect(x.g);s.start(t);s.stop(f);x.fin=f;x.s=s;G.no=(G.no||0)+1;return x}
function nota(G,ti,vz,m,t,d,v,rel){if(H.log)H.log.push([t,ti,vz,m,d,v]);var z=zona(m),k=vz+":"+z;if(!H.B[k]||!(H.B[k].b||H.B[k].ch)){/* aún no está lista esa muestra: se usa la vecina */H.pide(k);for(var j=4;j<=12;j+=4){var a=H.B[vz+":"+(z-j)],b=H.B[vz+":"+(z+j)];if(a&&(a.b||a.ch)){z-=j;break}if(b&&(b.b||b.ch)){z+=j;break}if(j===12)return 0}k=vz+":"+z}return toca(G,ti,k,t,v,Math.pow(2,(m-z)/12),PUN[vz]?null:d,rel||SUE[vz]||.04)}
/* instrumentos que se apagan solos y soltado de los demás */
var PUN={marimba:1,campana:1,caja:1,cuadra:1,vihuela:1},SUE={piano:.12,guitarra:.09,cuerdas:.22,coro:.2,pad:.3,dron:.5,flauta:.05,violin:.07,caracol:.14,bajo:.025,sierra:.02,guitarron:.03};
function corta(G,t,f){for(var k in G.S)G.S[k].z.forEach(function(x){if(x.fin>t){try{x.g.gain.cancelScheduledValues(t);x.g.gain.setTargetAtTime(0,t,f/4);x.s.stop(t+f*1.5)}catch(e){}x.fin=t+f*1.5}})}
function pon(p,v,t,tau){p.setTargetAtTime(v,t,tau||.1)}

/* ================= PASO: qué suena en cada dieciseisavo ================= */
function tri(c,r){var a=r+c[0];return[a,a+(c[1]==="M"?4:3),a+7]}
function junta(L,lo,hi){return L.map(function(m){while(m<lo)m+=12;while(m>hi)m-=12;return m})}
function tercera(P,m,c){/* segunda voz: primero una nota del acorde; si no, la escala */var x=tri(c,P.r).map(function(q){return q%12});for(var d=3;d<6;d++)if(x.indexOf((m+d)%12)>=0)return m+d;var E0=P.ch[0][1]==="M"?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10],i=E0.indexOf((((m-P.r)%12)+12)%12);if(i<0)return m+3;return m+((E0[(i+2)%7]-E0[i]+12)%12)}
/* letra de la batería → [sonido, canal, volumen] */
var BA={k:["k","k",.9],K:["K","k",.95],s:["s","s",.62],S:["s","s",.22],c:["c","s",.55],h:["h","h",.36],H:["H","h",.34],d:["d","h",.3],L:["g","p1",.42],x:["x","p1",.4],og:["o","p1",.62],oa:["a","p1",.5],oz:["z","p1",.42],wg:["w","p2",.5],wa:["W","p2",.44],t:["t","p2",.6],m:["m","p2",.3],b:["b","p2",.2],y:["y","p2",.24],Z:["Z","p1",.55],B:["B","k",.75],P:["P","k",.8],r:["r","s",.4],"1":["T1","p1",.8],"2":["T2","p1",.85],"3":["T3","p1",.95],a:["a","p1",.55],o:["o","p1",.62],X:["X","f",.42]};
function bt(G,l,t,v,ra){if(G.nk&&NK[l])l=NK[l];var q=BA[l];if(H.log)H.log.push([t,"BAT",l,0,0,v==null?1:v]);if(q)toca(G,q[1],q[0],t,q[2]*(v==null?1:v)*(.93+Math.random()*.1),ra||1)}
var NK={};
function bombo(G,t,v,duro){bt(G,duro?"K":"k",t,v);var g=G.d.gain,u=G.du||.5;g.setTargetAtTime(u,t,.006);g.setTargetAtTime(1,t+(u<.45?.075:.05),u<.45?.09:.075)}
/* vueltas y redobles: últimos pasos del compás */
var VU={16:[["......ss","....t.tt","......12","....a.oo","......cc","....w.ww"],["..s.ssss","t.tt.ttt","1.1.2.33","r.rrrrrr","a.oaoaoo","s.sSs.ss"],["1.112.22","s...s.s.","t.t.ttt.","1.1.2.2."]],12:[["....ss","..t.tt","...123","Z.Z.ZZ","..a.oo"],["s.ssss","t.tttt","112233","Z.ZZZZ","aoaooo"],["112233","ssssss"]]},FINB=["3.33ssss","ssssrrrr","1.2.3.33","2.223.33"];
function azar(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function paso(r,t){var G=r.G,P=r.P,Q=r.Q,i=r.i,n=P.n,b=r.b16,m4=n/4,c=Q.ch[r.c%4],tr=Q.tr,X=tri(c,P.r+tr),dr=P.dr,kit=D.resp?Math.min(1,Q.kit):Q.kit,q,j,v,med=n/2,fuera=D.trans||0;
 if(i===0){if(Q.cr)bt(G,"X",t,Q.cr);if(Q.sw){toca(G,"f","sube",t,.5*Q.sw,2/(b*n))}if(Q.gp)toca(G,"f","golpe",t,.8*Q.gp)}
 /* ---- batería ---- */
 var vu=Q.fi&&i>=n-Q.fi.length?Q.fi[i-(n-Q.fi.length)]:null;
 if(fuera){/* cambio de fase: solo redoble que crece */if(i%2===0||kit>2)bt(G,"r",t,.5+.5*i/n);if(i%m4===0)bt(G,"3",t,.7)}
 else{
 if(kit>0){var vb=r.vb,k1=(vb===2||vb===4)?P.k2:dr.k;
  if(kit===1){if(i===0&&(r.c%2===0||Q.la)&&dr.k)bombo(G,t,.55);if(dr.m&&dr.m[i]==="x")bt(G,"m",t,.7);if(dr.g&&dr.g[i]!==".")bt(G,dr.g[i],t,.6);if(dr.w&&dr.w[i]!=="."&&(i+r.c)%3!==1)bt(G,"w"+(dr.w[i]==="g"?"g":"a"),t,.55);if(dr.o&&dr.o[i]!=="."&&r.c%4>1)bt(G,"o"+dr.o[i],t,.55);if(!dr.m&&!dr.g&&!dr.w&&dr.h&&dr.h[i]==="x")bt(G,"h",t,.55)}
  else{
   if(k1&&k1[i]==="x"&&!(vb===3&&i>med))bombo(G,t,1,Q.duro);else if(kit>3&&(n===16?i%4===0||i===10&&r.c%2:i%6===0||i===9))bombo(G,t,.85,Q.duro);
   if(!vu||vu==="."){var me=Q.mt2&&n===16;/* a medio tiempo */if(dr.s&&(me?i===8:dr.s[i]==="x"))bt(G,"s",t,kit>2?1:.85);else if((Q.duro||kit>2)&&!dr.s&&(n===16?i===4||i===12:i===6))bt(G,"s",t,.95);if(dr.c&&dr.c[i]==="x")bt(G,"c",t);if(vb===5&&n===16&&(i===4||i===12))bt(G,"c",t,.7);if(kit>2&&n===16&&!me&&(i===7||i===9&&r.c%2||i===15&&vb%2))bt(G,"S",t)}
   if(dr.d&&(kit>2||vb===1)){if(dr.d[i]==="x")bt(G,"d",t)}else if(dr.h&&dr.h[i]==="x")bt(G,vb===5&&i%4===2?"H":"h",t);if(kit>2&&(n===16?i%2===1:i%2===0&&!(dr.h&&dr.h[i]==="x"))&&Q.hh!==0)bt(G,"h",t,.5);if(kit>2&&i===n-2&&r.c%2)bt(G,"H",t);
   if(dr.g&&dr.g[i]!=="."&&vb!==3)bt(G,dr.g[i],t);if(dr.m&&dr.m[i]==="x")bt(G,"m",t);
   if(dr.o&&dr.o[i]!=="."&&(kit>2||vb!==1))bt(G,"o"+dr.o[i],t);else if(vb===3&&i%2===0&&azar(r.c*n+i)>.45)bt(G,azar(i+r.c)>.5?"oa":"oz",t,.7);
   if(dr.w&&dr.w[i]!==".")bt(G,"w"+(dr.w[i]==="g"?"g":"a"),t);if(dr.Z&&dr.Z[i]==="x")bt(G,"Z",t);if(dr.b&&dr.b[i]==="x"&&(kit>2||vb%2))bt(G,"b",t);
   if(kit>2||r.c%4===3){if(dr.t&&dr.t[i]==="x"&&!vu)bt(G,"t",t);if(dr.y&&dr.y[i]==="x")bt(G,"y",t);if(dr.r&&dr.r[i]==="x")bt(G,"r",t,.7)}if(kit>2||dr.B&&i===0){if(dr.B&&dr.B[i]==="x")bt(G,"B",t);if(dr.P&&dr.P[i]==="x")bt(G,"P",t)}}
  if(vu&&vu!==".")bt(G,vu,t,.7+.35*(i/n));}
 if(Q.tam&&(j=Q.tam[i%Q.tam.length])&&j!==".")bt(G,j,t,Q.tamv||1)}
 /* ---- bajo ---- */
 if(!fuera&&!D.resp){if(Q.ba===1){if(i===0)nota(G,"b",Q.bv==="sierra"?"bajo":Q.bv,junta([X[0]],29,43)[0],t,b*n*.96,.62)}
 else if(Q.ba===2){q=P.ba[i];if(q&&q!=="."){j=1;while(i+j<n&&P.ba[i+j]===".")j++;var bm=junta([X[0]],Q.bg?31:29,Q.bg?45:41)[0]+(q==="5"?7:q==="8"?12:0);if(vu&&i>n-3&&P.ba[i]!=="r")bm=junta([tri(Q.ch[(r.c+1)%4],P.r+tr)[0]-1],29,43)[0];nota(G,"b",Q.bv,bm,t,b*Math.min(j,6)*.9,.68)}}
 else if(Q.ba===3){if(i%2===0)nota(G,"b",Q.bv,junta([P.r+tr],29,41)[0]+(Q.sub||0),t,b*1.5,.62*(i%m4===0?1.1:.85))}
 else if(Q.ba===4){nota(G,"b",Q.bv,junta([P.r+tr],29,41)[0]+(i%4===3?12:0)+(Q.sub||0),t,b*.8,.56*(i%m4===0?1.15:.85))}}
 /* ---- colchón ---- */
 if(i===0){if(Q.pa)junta(X,54,69).forEach(function(m,z){nota(G,"p",Q.pv||"pad",m,t,b*n*.98,.34*Q.pa)});if(Q.co)junta([X[0],X[2]],55,68).forEach(function(m){nota(G,"p","coro",m,t,b*n*.96,.4*Q.co)});if(Q.dn&&(r.c%2===0||Q.dn===2))nota(G,"p","dron",junta([P.r+tr],30,42)[0],t,b*n*(Q.dn===2?1:2),.3*(Q.dv||1),.7)}
 if(Q.tre&&i%2===0)junta(Q.tre===2?[X[0],X[0]+1]:[X[0],X[1]],62,75).forEach(function(m){nota(G,"p","violin",m,t,b*1.1,.16*(i%4===0?1.25:.9)*(Q.trv||1),.05)});
 /* ---- acompañamiento ---- */
 if(Q.ac&&!fuera&&!D.resp){var ac=Q.at||P.ac,Y;v=Q.ac;
  if(ac==="upa"){j=["4,12","4,6,12,14","2,6,10,14","4,12,14"][Q.av||0];if((","+j+",").indexOf(","+i+",")>=0)junta(X,57,70).forEach(function(m){nota(G,"a","acordeon",m,t,b*1.35,.36*v)})}
  else if(ac==="vals"){if(i===4||i===8)junta(X,58,71).forEach(function(m){nota(G,"a","organo",m,t,b*2.2,.32*v)})}
  else if(ac==="rasgueo"){j=n===12?[1,0,0,0,.7,0,.9,0,.6,0,.75,0]:[1,0,0,.6,0,0,.8,0,0,0,.9,0,.7,0,.6,0];if(j[i])junta(X.concat(X[0]+12),55,73).forEach(function(m,z){z=i%4===2?3-z:z;nota(G,"a",n===12?"vihuela":"guitarra",m,t+z*.011,b*2,.4*v*j[i])})}
  else if(ac==="stab"){if(i===3||i===6||i===11||Q.av>1&&i===14)junta(X,57,70).forEach(function(m){nota(G,"a",Q.duro?"trompeta":"cuadra",m,t,b*1.1,(Q.duro?.24:.36)*v)})}
  else if(ac==="dron"){if(i===0&&r.c%2===0){nota(G,"a","cuerdas",junta([X[0]],52,63)[0],t,b*n*1.9,.4*v);nota(G,"a","cuerdas",junta([X[2]],52,66)[0],t,b*n*1.9,.32*v)}}
  else if(ac==="arp"){if(i===0||i===6||i===10&&Q.av)junta([X[0],X[2]],57,69).forEach(function(m){nota(G,"a","guitarra",m,t,b*3,.34*v)})}}
 if(D.resp&&!fuera){/* se cansó: se abre el cielo un momento */var rz=junta(tri(P.ch[0][1]==="m"?[3,"M"]:[0,"M"],P.r+tr),67,79),rl=[0,1,2,1];nota(G,"r","campana",rz[rl[i%4]]+(i%8>3?12:0),t,b*2,.42);if(i%med===0)rz.forEach(function(m){nota(G,"p","cuerdas",m-12,t,b*med,.3)})}
 /* ---- arpegio y riff ---- */
 if(Q.ar&&!fuera&&!D.resp&&(Q.ar>1||i%2===0)){j=[[0,1,2,1,0,2,1,2],[0,2,1,2,0,1,2,1],[2,1,0,1,2,0,1,0]][Q.ap||0][(Q.ar>1?i:i/2)%8];nota(G,"r",Q.az||"cuadra",junta([X[j]],69,81)[0]+(i>=med&&Q.ar<3?12:0),t,b*1.6,.34*(Q.arv||1)*(i%4===0?1.15:.9))}
 if(Q.os&&!D.resp&&(q=P.os[i])!=null&&q!=="-"){var or=Q.of?X[0]:P.r+tr;if(Q.of){if(q===3&&c[1]==="M")q=4;if(q===4&&c[1]==="m")q=3}or=junta([or],40,51)[0]+q+(Q.oo||0);nota(G,"o",Q.oz||"cuadra",or,t,b*1.2,.42*Q.os*(i%m4===0?1.2:.9));if(Q.o2)nota(G,"o",Q.o2,or+12,t,b*1.1,.26*Q.os)}
 /* ---- melodía ---- */
 if(!fuera&&!D.resp){
 if(Q.me&&i%2===0&&!(Q.ms===1&&r.c%2)&&!(Q.ms===2&&i>=med)&&!(vu&&Q.kit>2&&i>=n-4)){var L=P[Q.me],L8=n/2,ix=(r.c%4)*L8+i/2,m=L[ix];if(typeof m==="number"&&!(Q.roto&&azar(ix+r.c*.13)<.16)){j=1;while(ix+j<L.length&&L[ix+j]==="-")j++;var nt=P.r+tr+P.oc+m+Q.mo,dd=b*2*j*.94,vz=Q.mv,sg=L[ix+j];if(Q.dos&&i>=med)vz=Q.dos;while(nt>93)nt-=12;while(nt<52)nt+=12;v=.56*Q.mg*(i%m4===0?1.06:.94);if(Q.roto)nt+=(azar(ix*3+r.c)-.5)*.5;
   nota(G,"m",vz,nt,t+(Q.roto?azar(ix+7)*.05:0),dd,v);if(Q.mt)nota(G,"m2",Q.m2v||vz,tercera(P,nt-tr,c)+tr,t,dd,v*.75*Q.mt);if(Q.oct)nota(G,"m2",Q.oct,nt-12>=52?nt-12:nt,t,dd,v*.8);
   if(Q.or&&j>=2&&typeof sg==="number"&&Math.abs(sg-m)>=3&&azar(ix+r.c)>.3){/* adorno: nota de paso antes de la que sigue */var E1=P.ch[0][1]==="M"?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10],pa=sg+(sg>m?-1:1);while(E1.indexOf(((pa%12)+12)%12)<0)pa+=sg>m?-1:1;pa+=P.r+tr+P.oc+Q.mo;while(pa>93)pa-=12;nota(G,"m",vz,pa,t+b*(2*j-1),b*.9,v*.7)}}}
 if(Q.kn&&Q.ch===P.ch){j=P.vals?8:med;if(i===0||i===j){m=P.K[(r.c%4)*2+(i?1:0)];nt=P.r+tr+P.oc+m+(Q.ko||0);while(nt>86)nt-=12;nota(G,"c",Q.kv||"cuerdas",nt,t,b*(i?n-j:j)*.95,.5*Q.kn)}}
 if(Q.ll&&r.c%2&&i%m4===0){/* llamada del coro de barrio */j=[12,19,15,17][(i/m4+r.c)%4];if(P.ch[0][1]==="M"&&j===15)j=16;nota(G,"m2",Q.mv,P.r+tr+P.oc+j,t,b*2,.4*Q.ll)}}
 if(Q.fn)Q.fn(G,r,t,i,X);
 /* ---- latido con poca vida ---- */
 if(D.vida>0&&(i===0||i===med))toca(G,"l","latido",t,.42+.5*D.vida,1.02)}
/* ================= ARREGLO: qué entra en cada compás según lo que está pasando ================= */
var MAPA=[{I:"I",A:"a",B:"V",C:"V",D:"I",V:"V",X:"a"},{X:"B"},{I:"D",V:"C"},{I:"R",A:"R",C:"R",D:"R",V:"D",B:"X"}];
function arma(r){var P=r.P,e=r.e,nv=r.nv,c=r.c,b4=c%4,f,s,k,z,
 Q={kit:2,ba:2,bv:P.bv,ac:1,av:0,ar:0,pa:0,me:null,mv:P.v,mo:0,mt:0,mg:1,ms:0,kn:0,os:0,co:0,cr:0,fi:"",tr:r.tr||0,ch:P.ch,vol:.8,tb:1,tre:0,lp:15800};
 if(b4===0||r.s0==null){r.s0=P.fo[r.fi%P.fo.length];r.fi++;r.pa=Math.floor((r.fi-1)/P.fo.length);r.cn[r.s0]=(r.cn[r.s0]||0)+1}
 r.vb=[0,1,0,2,5,3,2,4,1,5][(Math.floor(c/8)+(r.vb0||0))%10];s=r.s0;var va=(r.cn[s]||1)-1,X4=va%4;Q.av=[0,1,0,3,2,1][(Math.floor(c/4))%6];Q.ap=Math.floor(c/8)%3;
 function mel(q){Q.me=q;if(q==="C"){Q.ch=P.cC;Q.mv=P.vC}else Q.mv=q==="B"?P.v2:P.v;if(X4===1){Q.mt=.8}if(X4===2){Q.or=1;Q.mt=.5;Q.mv=q==="B"?P.v:q==="C"?P.v2:P.vC}if(X4===3){Q.dos=q==="B"?P.v:P.v2;Q.or=1}}
 function seccion(s){r.se=s;
  if(s==="I"){Q.kit=1;Q.ba=1;Q.pa=1;Q.ac=0;Q.ar=P.ac==="arp"||va>0?1:0;Q.arv=.7;Q.az=va%2?"campana":"guitarra";if(b4>1||va){Q.kn=.8;Q.kv="flauta"}}
  else if(s==="a"){Q.kit=1;Q.ba=1;Q.pa=.8;Q.ac=.5;mel("A");Q.mt=0;Q.ms=va%2?0:1;Q.mg=.72;if(/trompeta|lead|cuadra/.test(Q.mv))Q.mv=va%2?"flauta":"campana"}
  else if(s==="V"){Q.kit=1;Q.ba=1;Q.pa=1;Q.ac=.4;mel(va%2?"A":"B");Q.mt=0;Q.or=0;Q.dos=null;Q.mv=va%3===1?"piano":P.vC==="coro"?"flauta":P.vC;Q.mg=.72;Q.mo=0;Q.kn=va%2?.7:0}
  else if(s==="A"){mel("A");Q.kn=va>1?.7:0;Q.ar=P.ac==="arp"?1:0}
  else if(s==="B"){mel("B");Q.kn=.8;Q.ar=P.ac==="arp"?1:0;Q.pa=.4}
  else if(s==="C"){mel("C");Q.pa=.8;Q.ac=.7;Q.ar=1;Q.az="campana";Q.arv=.6}
  else if(s==="D"){Q.kit=Math.max(2,Q.kit);r.vb=[3,2,1,4][va%4];Q.ac=.6;Q.ll=.9;Q.os=va%2?.7:0;Q.of=1}
  else if(s==="X"){Q.kit=Math.max(3,Q.kit);mel("B");Q.dos=null;Q.mv=P.cl[0];Q.mt=.9;Q.m2v=P.cl[0];Q.kn=1;Q.kv=P.cl[1];Q.co=.7;Q.ar=1;Q.cr=b4===0?1:0;Q.vol+=.05}
  else if(s==="R"){/* cerco: te están rodeando */Q.kit=4;Q.ba=3;Q.os=1;Q.of=0;Q.ac=1;Q.at="stab";Q.av=2;Q.tre=b4>1?2:1;Q.cr=b4===0?.8:0;Q.ll=va%2?1:0;Q.fi=b4===3?"":(n12?"":"......ss");if(va%2===0&&b4<2){mel("A");Q.ms=2;Q.mt=.8;Q.ll=0}}}
 var n12=P.n===12;
 switch(e){
 case"zona":Q.kit=nv<2?2:3;Q.vol=[.44,.64,.88,1.02][nv];z=r.inf||0;if(z){Q.kit=Math.min(4,3+(z>1?1:0));Q.vol=1}s=MAPA[nv][s]||s;if(nv===2&&r.hc>44&&r.hc%48>43)s="D";
  if(nv>1){Q.kit=nv>2?4:3}seccion(s);if(nv===2){Q.mt=Math.max(Q.mt,.8);if(s!=="D")Q.kn=Math.max(Q.kn,.9);Q.ar=Math.max(1,Q.ar);if(s==="A"||s==="B")Q.oct=va%2?P.bv==="tuba"?"tuba":0:0}if(nv>1&&Q.bv==="bajo"&&P.b>115)Q.bv="sierra";Q.tb=[.98,1,1.02,1.05][nv];
  if(z){Q.tb*=1+Math.min(.22,z*.018);Q.duro=1;if(z>1)Q.co=Math.max(Q.co,.6);if(z>2){Q.os=Math.max(Q.os,.8);Q.of=1}if(z>4)Q.ar=2;Q.tr+=[0,1,2,3,5,3,2,1][z%8]}else Q.tr+=[0,0,1,2,2,3][Math.min(5,r.pa)];break;
 case"mini":Q.kit=3;Q.bv="sierra";Q.os=.8;Q.of=1;Q.tb=1.07+.03*(nv||0);Q.vol=1;seccion({I:"D",V:"A",C:"C"}[s]||s);Q.os=.8;Q.of=1;Q.mt=Math.max(.7,Q.mt);if(nv)Q.kit=4;Q.tr+=nv?1:0;break;
 case"jefe":/* nv = fase 1..3, 4 = última resistencia */f=Math.min(3,nv);Q.duro=1;Q.kit=f>1?4:3;Q.bv="sierra";Q.vol=[1,1,1.03,1.06,1.1][nv];Q.tb=[1,1.1,1.14,1.18,1.22][nv];seccion({I:f>1?"X":"D",V:"C",D:f>2?"R":"D"}[s]||s);if(P.b>150)Q.tb=1+(Q.tb-1)*.4;
  Q.kit=f>1?4:3;Q.mt=Math.max(.85,Q.mt);Q.os=Math.max(Q.os,f>1?.9:.6);if(s!=="D")Q.of=1;Q.kn=Math.max(.9,Q.kn);if(f>1){Q.co=.9;Q.ar=f>2?2:1;Q.oct=Q.me?"tuba":0}if(f>2){Q.ba=Q.se==="R"?4:Q.ba;Q.tre=1;Q.o2="lead";Q.cr=b4===0||b4===2?.8:0}Q.tr+=[0,0,2,3,4][nv];Q.bv="sierra";
  if(nv===4){/* última resistencia: todo encima, pedal y redoble */Q.me=c%8<4?"B":"A";Q.mv=P.cl[0];Q.mt=1;Q.m2v="trompeta";Q.oct="tuba";Q.ch=P.ch;Q.ba=4;Q.ar=2;Q.os=1;Q.o2="lead";Q.co=1;Q.tre=1;Q.cr=b4%2===0?.9:0;Q.tam=n12?"r.r.r.r.r.r.":"r.rrr.rrr.rrr.rr";Q.tamv=.6}break;
 case"previo":/* nv 0..5: el último minuto sube escalón por escalón */Q.kit=[1,2,2,3,4,4][nv];Q.ac=0;Q.ba=nv<2?1:nv<4?3:4;Q.os=.75+.08*nv;Q.of=0;Q.oo=[0,0,0,12,12,12][nv];Q.oz=nv>2?"lead":"cuadra";Q.o2=nv>3?"trompeta":0;Q.pa=.8;Q.pv=nv>2?"cuerdas":"pad";Q.tr+=nv>=5?3:nv>=4?2:nv>=2?1:0;Q.tre=nv>3?2:nv>1?1:0;Q.trv=.7+.1*nv;Q.vol=.72+.075*nv;Q.tb=1+.012*nv;Q.co=nv>2?.6:0;Q.tam=n12?["3.....3.....","3..3..3..3..","3.3.3.3.33.3"][nv>>1]:["3.......3.......","3..3..3.3..3..3.","3.333.333.33333."][nv>>1];Q.tamv=.6+.08*nv;Q.lp=[1500,2600,4500,9000,15800,15800][nv];if(nv===1&&b4>1){Q.kn=.8;Q.kv="violin"}if(nv===3&&b4===3||nv>3&&b4===1)Q.ll=1;break;
 case"menu":menus(r,Q,c,b4,va,mel,seccion,s);break;
 case"caido":Q.kit=0;Q.ba=0;Q.ac=0;Q.dn=1;Q.pa=.5;Q.me=c%2?null:"A";Q.mv="campana";Q.mg=.5;Q.vol=.56;Q.lp=2600;Q.tr+=[0,0,1,2,3][nv]||0;Q.tre=nv>2?2:0;Q.trv=.7;Q.fn=function(G,r,t,i){if(i===0||i===P.n/2)toca(G,"l","latido",t,.55+.1*nv,1)};break;
 case"victoria":Q.vol=1.02;f=c>3;Q.kit=f?1:3;Q.la=1;Q.me=f?"B":"A";Q.mv=f?"marimba":"trompeta";Q.mt=f?.5:1;Q.m2v=f?"marimba":"trompeta";Q.kn=.9;Q.kv="violin";Q.co=f?0:.9;Q.oct=f?0:"tuba";Q.ac=f?.7:1;Q.ar=1;Q.az="campana";Q.pa=.8;Q.ba=c===7?1:2;Q.cr=c===0||c===3?1:0;Q.gp=c===0?.7:0;Q.fi=c===2?"r.rrrrrr":"";Q.tb=f?[.96,.92,.86,.78][c-4]||.8:1;Q.ms=0;if(c===7){Q.kit=0;Q.ac=0}break;
 case"derrota":Q.kit=0;Q.ba=c>1?1:0;Q.ac=0;Q.dn=c<1?0:1;Q.dv=.5;Q.pa=c>3?.6:.3;Q.pv="cuerdas";Q.me=b4===3&&c%8>4?null:c%8<4?"A":"B";Q.mv=c%16<8?"caja":"piano";Q.mg=.75;Q.roto=1;Q.vol=.74;Q.lp=5200;Q.kn=c>7?.5:0;Q.kv="flauta";Q.tb=1-(b4===3?.06:0);Q.fn=function(G,r,t,i){if(i===0&&r.c%2===0)toca(G,"f","vinil",t,.16,1,r.b16*32,.1);if(r.c<4&&i===0)toca(G,"l","latido",t,.5-.12*r.c,.9)};break;
 case"entrada":Q.kit=0;Q.ba=0;Q.ac=0;Q.dn=2;Q.dv=2;Q.vol=1;Q.gp=c?0:1;Q.tre=c?2:0;Q.fn=function(G,r,t,i){if(i===0)toca(G,"l","latido",t,.8,.9)};break;
 case"evento":evento(r,Q,P,nv,c,b4,mel,seccion,s,va);break;
 case"escena":escenas(r,Q,P,c,b4,mel,seccion,s,va);break;
 case"demo":Q.kit=3;Q.vol=.95;seccion({I:"A",V:"B",D:"B"}[s]||s);break}
 /* el cambio de batería cada 8 compases se anuncia con una vuelta */
 if(!Q.fi&&Q.kit>1&&!Q.nofi){var L=VU[P.n],h=azar(c*3.7+P.r);if(r.cam)Q.fi=n12?L[1][Math.floor(h*L[1].length)]:L[2][Math.floor(h*4)]+FINB[Math.floor(azar(c)*4)];else if(c%16===15)Q.fi=n12?L[2][Math.floor(h*2)]:L[2][Math.floor(h*4)]+FINB[Math.floor(azar(c)*4)];else if(c%8===7)Q.fi=L[1][Math.floor(h*L[1].length)];else if(b4===3)Q.fi=L[0][Math.floor(h*L[0].length)]}
 /* si la melodía se sale por arriba, baja completa una octava: nunca se rompe a media frase */if(Q.me){var mx=-99;P[Q.me].forEach(function(x){if(typeof x==="number"&&x>mx)mx=x});while(mx+P.r+Q.tr+P.oc+Q.mo>91)Q.mo-=12}
 if(!Q.cr&&Q.kit>1&&c%16===0&&c)Q.cr=.8;if(r.gol){Q.cr=Math.max(Q.cr,r.gol);r.gol=0}
 return Q}
/* eventos: cada uno le cambia el ánimo a la canción de la zona, o trae la suya */
function evento(r,Q,P,nv,c,b4,mel,seccion,s,va){var k=r.v,n12=P.n===12;Q.vol=.95;
 if(k==="apagon"){/* se fue la luz: un dron y notas sueltas del tema */Q.kit=0;Q.ba=0;Q.ac=0;Q.dn=2;Q.vol=.72;Q.lp=3600;Q.fn=function(G,r,t,i){var L=[12,15,19,14,20,17,12,11],q=azar(r.c*17+i*3.3);if(i%4===0&&q>.72)nota(G,"m","campana",P.r+P.oc+L[Math.floor(azar(r.c+i*5)*8)],t,2,.34);if(i===0&&r.c%2===1)toca(G,"p1","T3",t,.5,.8);if(i===P.n-2&&r.c%3===2)nota(G,"p","violin",P.r+P.oc+13,t,r.b16*7,.1,.4)}}
 else if(k==="eclipse"){Q.ch=[[0,"m"],[1,"M"],[0,"m"],[1,"M"]];Q.kit=2;Q.mt2=1;Q.hh=0;Q.ba=3;Q.bv="sierra";Q.ac=0;Q.co=1;Q.tre=2;Q.os=.9;Q.of=0;Q.tb=1.02;Q.tam=n12?"B.....B...B.":"B.......B.....B.";Q.kn=0;Q.lp=9000}
 else if(k==="sismo"){Q.kit=0;Q.ba=4;Q.bv="sierra";Q.sub=0;Q.ac=0;Q.tam=n12?"3.33.33.33.3":"3.33.3.33.3.333.";Q.tamv=1;Q.tre=2;Q.trv=.8;Q.dn=1;Q.os=.5;Q.of=0;if(b4===1||b4===3)Q.ll=.9;Q.mv="tuba"}
 else if(k==="tormenta"){Q.kit=2;Q.mt2=1;seccion("B");Q.mv="violin";Q.dos=0;Q.mt=.8;Q.m2v="violin";Q.tre=1;Q.trv=.7;Q.pa=.55;Q.pv="cuerdas";Q.kn=0;Q.vol=.86;Q.lp=7000;Q.tam=n12?"3...........":"3.....3.........";Q.tamv=.9}
 else if(k==="estampida"){Q.kit=0;Q.ac=0;Q.ba=3;Q.bv="sierra";Q.tam=n12?"B.12B.12B.33":"B.12.1B.12.1B.33";Q.fi=" ";Q.fn=function(G,r,t,i){if(i%2)bt(G,"P",t,.35);if(i%4===2)bt(G,"wa",t,.8)};Q.tb=1.06;Q.vol=1.02;if(b4%2){Q.ll=1.1;Q.mv="trompeta"}Q.os=.6}
 else if(k==="meteoros"){Q.kit=3;seccion("A");Q.me=null;Q.ar=2;Q.ap=2;Q.az="campana";Q.ba=3;Q.tre=1;Q.ac=.7;Q.kn=1;Q.kv="violin"}
 else{/* hora feliz, cohetones, elotero, serenata, piñata: traen canción propia */Q.kit=k==="elotero"?2:3;seccion(s);Q.pa=.4;Q.ar=k==="serenata"?0:1;Q.az="campana";Q.kn=.8;Q.kv="violin";Q.mt=.9;if(k==="cohetes"){Q.tam="B.....B.B.....B.";Q.oct="tuba";Q.cr=b4===0?.8:0}if(k==="elotero"){Q.mv="organo";Q.dos=null;Q.kit=2;Q.vol=.85}if(k==="serenata"){Q.mt=1;Q.co=0}}}
/* los menús comparten canción y reloj: al cambiar de pantalla solo cambian los músicos */
function menus(r,Q,c,b4,va,mel,seccion,s){var v=r.v,P=r.P;Q.vol=.7;Q.kit=0;Q.ac=0;
 function M(o){for(var k in o)Q[k]=o[k]}
 if(v==="title"||v==="win"){var w=v==="win";s=["A","A","C","A","B","A"][Math.floor(c/4)%6];Q.me=s;if(s==="C")Q.ch=P.cC;M({mv:c%16<4?"campana":c%16<12?"flauta":"violin",mg:.8,pa:1,ba:c<4?0:1,ar:c>3?1:0,az:"campana",arv:.45,kn:c>7?.8:0,kv:"cuerdas",vol:.72,mt:c>11?.5:0,ac:w?.7:0,at:"rasgueo",kit:w&&c>3?1:0});if(w){Q.vol=.76;Q.mv=c%16<8?"marimba":"flauta"}}
 else if(v==="prep"){/* antes de salir: pulso y aire contenido */M({kit:0,ba:3,ar:1,az:"cuadra",arv:.7,pa:.8,os:.6,of:1,tam:"k.....h.k...h.h.",kn:.8,kv:"cuerdas",vol:.72});if(c%8>3){Q.me="A";Q.mv="guitarra";Q.ms=1;Q.mg=.7}}
 else if(v==="heroes"){M({kit:2,ba:2,ac:.9,at:"rasgueo",tam:"r.rrr.rrr.rrr.rr",tamv:.6,co:c%8>3?.6:0,pa:.4,kn:.9,kv:"violin"});r.vb=1;Q.me=c%8<4?"A":"C";if(Q.me==="C"){Q.ch=P.cC}Q.mv="trompeta";Q.mt=.8;Q.m2v="trompeta";Q.mg=.85;Q.vol=.74}
 else if(v==="tienda"){M({kit:2,ba:2,ac:1,av:1,tam:"....c.......c.c.",tamv:.8,kn:.6,kv:"flauta"});Q.me=c%8<4?"B":"A";Q.mv=c%8<4?"acordeon":"marimba";Q.mt=.7;Q.dos=c%8<4?null:"acordeon";Q.or=1}
 else if(v==="gacha"){M({kit:0,ba:1,pa:1,ar:2,az:"caja",arv:.6,ap:c%3,co:c%8>3?.6:0,tam:"k.......k.....h.",vol:.7});if(c%8>1){Q.me=c%16<8?"A":"C";if(Q.me==="C")Q.ch=P.cC;Q.mv="campana";Q.mg=.7}}
 else if(v==="loteria"){M({kit:2,ba:2,ac:.9,at:"rasgueo",bv:"guitarron",kn:.7,kv:"organo"});r.vb=3;Q.me=c%8<4?"A":"B";Q.mv="organo";Q.mt=.8;Q.or=1;Q.mg=.85}
 else if(v==="codice"){M({kit:0,ba:c>3?1:0,pa:.8,ac:c>3?.7:0,at:"rasgueo",kn:c>7?.7:0,kv:"flauta",vol:.66});Q.me=["A","C","A","B"][Math.floor(c/4)%4];if(Q.me==="C")Q.ch=P.cC;Q.mv="piano";Q.mg=.85;Q.or=1}
 else if(v==="amigos"){M({kit:3,ba:2,ac:1,av:3,tam:"....c.......c...",kn:.8,kv:"violin",vol:.78});Q.me=c%8<4?"A":"B";Q.mv=c%8<4?"trompeta":"acordeon";Q.mt=.8;Q.dos=c%8<4?"marimba":null}
 else if(v==="opciones"){M({kit:1,ba:1,pa:.7,ac:.8,at:"rasgueo",vol:.62});Q.me=c%8<4?"A":null;Q.mv="guitarra";Q.mg=.6}
 else{Q.kit=2;Q.ac=1;seccion({D:"D",X:"B",V:"C",I:"I"}[s]||s);Q.vol=.72;if(c<4&&r.fi<3){Q.kit=1}}}
var ESC={barrio_vivo:"feliz",apagon:"menu",ojo:"apagador",radio:"menu",corre:"nucleo",titulo_golpe:"menu",recuerdo:"menu",amanecer:"victoria"};
function escenas(r,Q,P,c,b4,mel,seccion,s,va){var k=r.v;function M(o){for(var x in o)Q[x]=o[x]}M({kit:0,ba:0,ac:0});
 if(k==="barrio_vivo"){/* fiesta de barrio de noche: cumbia tibia que se oye desde la calle */seccion(["I","A","B","A"][Math.floor(c/4)%4]);M({kit:c<2?1:2,tb:.92,vol:.8,ac:1,av:1,ar:0,pa:.3,ba:2,lp:c<4?3200:7000,tr:-3});if(c<4){Q.me="A";Q.mv="marimba";Q.ch=P.ch;Q.kn=0}else Q.mv=c%8<4?"acordeon":"trompeta"}
 else if(k==="apagon"){M({dn:2,dv:.5,vol:.55,lp:1200});Q.fn=function(G,r,t,i){if(i===0&&r.c%2)toca(G,"l","latido",t,.35,.85);if(i===8&&r.c%3===1)nota(G,"m","campana",P.r+12+[12,15,14][r.c%3],t,2,.14)}}
 else if(k==="ojo"){M({dn:2,dv:1.7,vol:.95,tre:c?2:0,trv:.8,co:c>1?.8:0,tam:"B...........B...",tamv:1,tb:.6,ch:[[0,"m"],[1,"M"],[0,"m"],[1,"M"]]});if(c>1){Q.me="A";Q.mv="tuba";Q.mg=.7;Q.ch=P.ch}}
 else if(k==="radio"){M({me:"A",mv:"caja",mg:.9,vol:.66,lp:c<4?4200:9000,pa:c>3?.5:0,pv:"cuerdas",tb:.9,kn:c>3?.5:0,kv:"flauta"});if(c%8>3){Q.me="C";Q.ch=P.cC}Q.fn=function(G,r,t,i){if(i===0&&r.c%2===0)toca(G,"f","vinil",t,.12,1,r.b16*32,.1)}}
 else if(k==="corre"){M({kit:4,duro:1,ba:2,bv:"sierra",ac:1,at:"stab",vol:1.05,tb:1.09,cr:b4===0?1:0,os:.8,of:1,co:.8,ar:2,kn:.9,kv:"violin"});Q.me=["A","B","C","B"][Math.floor(c/4)%4];if(Q.me==="C")Q.ch=P.cC;Q.mv=Q.me==="C"?"trompeta":"lead";Q.mt=1;Q.m2v="trompeta";Q.oct="tuba"}
 else if(k==="titulo_golpe"){M({vol:1.05,nofi:1});if(c===0)Q.fn=function(G,r,t,i){if(i)return;toca(G,"f","golpe",t,.9);bt(G,"X",t,1.2);bt(G,"K",t,1);bt(G,"B",t,1);var L=[[33,"bajo","b",.7],[45,"tuba","b",.5],[57,"coro","p",.6],[61,"coro","p",.5],[64,"trompeta","m2",.6],[69,"trompeta","m",.6],[73,"trompeta","m2",.6],[76,"violin","c",.6],[81,"campana","r",.7],[85,"campana","r",.6],[88,"campana","r",.6]];L.forEach(function(q){nota(G,q[2],q[1],q[0],t,3.2,q[3],.6)})}}
 else if(k==="recuerdo"){M({me:["A","C","A","B"][Math.floor(c/4)%4],mv:c%8<6?"piano":"marimba",mg:.95,or:1,pa:c>3?.6:.2,pv:"cuerdas",ba:c>3?1:0,vol:.88,tb:.8-(b4===3?.05:0),kn:c>7?.6:0,kv:"flauta"});if(Q.me==="C")Q.ch=P.cC;Q.fn=function(G,r,t,i,X){if(i%4===0)nota(G,"a","piano",junta([X[[0,2,1,2][i/4]]],48,62)[0],t,r.b16*4,.34)}}
 else if(k==="amanecer"){/* el tema completo, ya en mayor y con todos */M({kit:c<2?0:c<4?1:2,la:1,ba:c<1?1:2,ac:c<2?.6:1,at:"rasgueo",pa:1,pv:"cuerdas",co:c>3?.7:0,vol:.8,tb:c<2?.9:.96,ar:c>1?1:0,az:"campana",arv:.7,cr:c===4?1:0});Q.me=c%8<4?"A":"B";Q.mv=c<2?"flauta":c<4?"violin":"trompeta";Q.mt=c>1?.9:0;Q.m2v=c<4?"violin":"trompeta";Q.kn=c>1?.9:0;Q.kv="violin";Q.oct=c>3?"tuba":0;Q.tr=0;Q.tb*=.8}}

/* ================= DIRECTOR ================= */
var D=SFX._dir={nom:null,k:"",vida:0,resp:0,trans:0,ten:0,esc:null,niv:0,bo:null,entro:0,tb:0,dm:0};
function zonaDe(R){var s=R.S||{},id=s.secret&&ALIAS[s.id]||(s.id==="volcan"&&S.volcan?s.id:0)||s.song||s.map||s.id;id=S[id]?id:ALIAS[id];return id||"barrio"}
/* tensión 0–1: cuántos bugs hay, qué tan cerca, por cuántos lados y cómo te va */
function tension(R,dt){var P=R.P,E=R.E,n=0,ce=0,sec=0,i,e,dx,dy;for(i=0;i<E.length;i++){e=E[i];if(e.dead)continue;n++;dx=e.x-P.x;dy=(e.y-P.y)*1.25;if(dx*dx+dy*dy<9200){ce++;sec|=1<<((Math.atan2(dy,dx)/Math.PI*4+8.5|0)%8)}}var q=0;for(i=0;i<8;i++)q+=sec>>i&1;
 var kk=D.kR===R?Math.max(0,R.kills-D.k0):0;D.kR=R;D.k0=R.kills;D.kps=(D.kps||0)*.85+kk/Math.max(.05,dt)*.15;var hp=P.hp/P.max;if(D.hp0!=null&&hp<D.hp0-.01)D.gol=1;D.hp0=hp;D.gol=Math.max(0,(D.gol||0)-dt*.35);D.n=n;D.ce=ce;D.lados=q;
 var x=.38*Math.min(1,n/115)+.44*Math.min(1,ce/24)+.1*Math.min(1,D.kps/9)+.1*D.gol+(q>=7&&ce>13?.14:0);D.ten+=(x-D.ten)*Math.min(1,dt/(x>D.ten?1.6:5));return D.ten}
var SUBE=[.2,.45,.77],BAJA=[.13,.35,.63];
function nivel(R,dt){var T=tension(R,dt),v=D.niv;if(D.nR!==R){D.nR=R;v=0;D.ten=.05;D.nT=0}D.nT+=dt;if(v<3&&T>SUBE[v]&&D.nT>1.2){v++;D.nT=0}else if(v>0&&T<BAJA[v-1]&&D.nT>7){v--;D.nT=0}if(R.inf&&v<2)v=2;return D.niv=v}
var MEN={title:"title",splash:"title",boot:"title",prep:"prep",heroes:"heroes",perfil:"heroes",tienda:"tienda",pase:"tienda",taller:"tienda",gacha:"gacha",loteria:"loteria",codice:"codice",objetos:"codice",logros:"codice",diario:"codice",creditos:"codice",amigos:"amigos",club:"amigos",opciones:"opciones"},PROPIA={hora:"feliz",cohetes:"feliz",elotero:"feliz",serenata:"mariachi",pinata:"pinata"};
/* mira la partida y dice qué toca ahora: {e estado, nv, v, P, ya: cambio inmediato} */
function lee(dt,now,r){var R=typeof N!=="undefined"&&N.R,sc=typeof N!=="undefined"?N.scr:"menu",w,p,h,b,tl;D.resp=0;D.trans=0;D.pz=0;
 if(D.esc){D.vida=0;return{e:"escena",v:D.esc,nv:0,P:S[ESC[D.esc]]||S.menu,ya:1}}
 if(!D.nom&&!(R&&sc==="game"&&(R.over||R.won)))return null;
 if(D.dm>now&&S[D.dn])return{e:"demo",nv:2,v:D.dn,P:S[D.dn]};
 if(sc!=="game"||!R||!R.P){D.vida=0;p=S[D.nom]&&D.nom!=="menu"&&sc!=="game"?D.nom:0;if(p&&sc==="opciones")return{e:"demo",nv:2,v:p,P:S[p]};return{e:"menu",nv:0,v:MEN[sc]||"menu",P:S.menu}}
 p=R.P;h=p.hp/p.max;D.pz=R.paused||R.choosing?1:0;
 if(R.over&&!R.won){D.vida=0;return{e:"derrota",nv:0,P:S.derrota,ya:1}}
 if(R.won){D.vida=0;if(D.vR!==R){D.vR=R;D.vf=0}if(r&&r.e==="victoria"&&r.c>=8)D.vf=1;return D.vf?{e:"menu",nv:0,v:"win",P:S.menu}:{e:"victoria",nv:0,P:S.victoria,ya:1}}D.vR=null;
 if(p.down){D.vida=0;return{e:"caido",nv:Math.max(0,Math.min(4,Math.floor((30-(R.downT||0))/7))),P:S.derrota,ya:1}}
 /* poca vida: entra al 30 % y sale hasta pasar 42 % para que no parpadee */if(D.vida>0?h<.42:h<.3)D.vida=Math.max(.15,Math.min(1,(.42-h)/.36));else D.vida=0;
 b=R.boss&&!R.boss.dead?R.boss:null;if(b!==D.bo){D.bo=b;D.entro=0;D.tb=0}
 if(b){D.tb+=D.pz?0:dt;w=ALIAS[b.bid]||(b.bid==="apagador"?"apagador":zonaDe(R));if(!D.entro&&D.tb<3.4&&!(r&&r.e==="jefe"))return{e:"entrada",nv:0,P:S[b.bid+"1"]||S[w],ya:1};var np=N.BOSS&&N.BOSS.D[b.bid]&&N.BOSS.D[b.bid].ph?N.BOSS.D[b.bid].ph.length:3,f=(b.ph||1)<=1?1:b.ph>=np?3:2;if(b.hp<b.max*.13&&f>1)f=4;if(b.trans>0)D.trans=1;else if(b.tired>0)D.resp=1;return{e:"jefe",nv:f,P:S[b.bid+Math.min(3,f)]||S[w],v:w,ya:r&&r.e==="entrada"?1:0}}
 b=R.mini&&!R.mini.dead?R.mini:null;if(b){if(b.trans>0)D.trans=1;else if(b.tired>0)D.resp=1;return{e:"mini",nv:b.ph>1?1:0,P:b.bid==="mariachi"?S.mariachi:S[zonaDe(R)],v:b.bid==="mariachi"?"m":""}}
 w=nivel(R,D.pz?0:dt);tl=(R.S.bossAt||600)-R.t;var ven=Math.min(60,(R.S.bossAt||600)*.45);
 if(!R.inf&&!R.wonOnce&&!R.bossCalled&&!R.tut&&tl>0&&tl<ven){if(tl<1.7*(N.S.opts.speed||1))return{e:"silencio",ya:1};return{e:"previo",nv:Math.min(5,Math.floor((1-tl/ven)*6)),P:S[zonaDe(R)]}}
 if(R.ev&&R.ev.k){p=PROPIA[R.ev.k];return{e:"evento",v:R.ev.k,nv:w,P:S[p||zonaDe(R)],ya:R.ev.k==="apagon"?1:0}}
 return{e:"zona",nv:w,P:S[zonaDe(R)],inf:R.inf?1+Math.floor(R.inf.t/60):0}}
function clave(w){return w?w.e+":"+(w.nv||0)+":"+(w.v||"")+":"+(w.inf||0):""}
/* el que toca: lleva el reloj, cambia al siguiente compás y rellena antes de cambiar */
function Motor(G){var M={G:G,r:null,w:null};
 function ini(w,t,v){var P=w.P,r=M.r,sig=r&&r.P===P&&!v;if(!sig){r=M.r={G:G,P:P,c:0,fi:0,cn:{},pa:0,t:t,i:0,hc:0,vb0:P.r%5}}pone(r,w);return r}
 function pone(r,w){r.e=w.e;r.nv=w.nv||0;r.v=w.v;r.inf=w.inf||0;r.k=clave(w)}
 M.quiere=function(w,now){var r=M.r;M.w=w;if(!w){return}if(w.e==="silencio"){if(r&&!r.calla){r.calla=1;corta(G,now,.22);toca(G,"f","rev",now+.05,.55)}return}
  if(!r||r.calla||clave(w)!==r.k&&(w.ya&&!(r.e===w.e&&r.v===w.v)||r.e==="escena"||r.e==="derrota"||r.e==="caido"||r.e==="victoria"&&w.e!=="menu"||(r.e==="menu")!==(w.e==="menu")&&r.e!=="victoria"&&w.e!=="demo"&&r.e!=="demo")){var hu={victoria:.4,derrota:.9,entrada:.03,jefe:.03,evento:.55,zona:.45,menu:.4,caido:.4}[w.e]||.06,fa={derrota:.8,victoria:.12,zona:.4,menu:.45,evento:.25,escena:w.v==="apagon"?.12:w.v==="titulo_golpe"?.06:.4,caido:.6}[w.e]||.1;corta(G,now,fa);if(w.e==="evento"&&w.v==="apagon"||w.e==="escena"&&w.v==="apagon")toca(G,"f","apaga",now+.02,.7);if(r&&w.e==="jefe")r.gol=1;ini(w,now+hu,!(r&&w.e==="jefe"&&r.e==="entrada"));r=M.r;r.t=now+hu;r.i=0;r.c=0;r.s0=null;if(w.e==="jefe"){r.gol=1.1;r.gp=1}M.prev=null}};
 function compas(r,t){var w=M.w,cam=0;if(w&&w.P&&clave(w)!==r.k){var P0=r.P,e0=r.e,n0=r.nv;if(w.P!==P0){r=ini(w,t,1);r.t=t;r.i=0;cam=1}else{pone(r,w);cam=1}if(w.e!=="menu"&&!(e0==="zona"&&w.e==="zona"&&w.nv<n0))r.gol=Math.max(r.gol||0,w.e==="zona"?.7:1);r.nueva=1}
  r.cam=0;r.hc=r.nv===2?(r.hc||0)+1:0;r.Q=arma(r);if(SFX._neon)try{SFX._neon(r.Q,r)}catch(x){SFX._neonErr=String(x)}r.nueva=0;var P=r.P,Q=r.Q;if(r.gp){Q.gp=1;r.gp=0}r.b16=60/(P.b*Q.tb)/(P.n===12&&!P.vals?3:4);
  pon(G.nv.gain,Q.vol,t,.25);G.dl.delayTime.setTargetAtTime(Math.min(1.4,r.b16*3),t,.05);M.lp=Q.lp;filtro(t);return r}
 function filtro(t){var r=M.r,f=D.vida>0?(r&&(r.e==="jefe"||r.e==="mini")?2100:1250)-650*D.vida:M.lp||15800;if(D.pz&&!D.esc)f=Math.min(f,1700);f=Math.round(f);if(f!==M.lf){var ab=M.lf&&f>M.lf*2;M.lf=f;G.lp.frequency.setTargetAtTime(f,t,ab?.35:.18);G.fin.gain.setTargetAtTime(D.vida>0?1.25:1,t,.2)}}M.filtro=filtro;
 M.avanza=function(hasta){var r=M.r,g=0;if(!r||r.calla)return;while(r.t<hasta&&g++<400){if(r.i===0)r=compas(r,r.t);var P=r.P,Q=r.Q,med=P.n/2;
   /* a medio compás: si viene un cambio, se arma la vuelta y el barrido */if(r.i===med&&M.w&&M.w.P&&clave(M.w)!==r.k&&M.w.e!=="menu"){var L=VU[P.n],up=M.w.e!=="zona"||M.w.nv>=r.nv;if(up){Q.fi=P.n===12?L[1][r.c%L[1].length]:FINB[r.c%4];if(Q.kit<1)Q.kit=1;toca(G,"f","rev",r.t+r.b16*med-1.46>r.t?r.t+r.b16*med-1.46:r.t,.42,Math.max(1,1.46/(r.b16*med)))}else Q.fi=""}
   paso(r,r.t);r.t+=r.b16;r.i++;if(r.i>=P.n){r.i=0;r.c++}}};
 return M}
/* ================= CONEXIÓN CON EL JUEGO ================= */
var MT=null,AC=null,tm=0,ult=0,dorm=0,ulAv=0,DE="k K s S c h H d g x o a z w W t m b y Z B P r T1 T2 T3 X sube rev golpe latido apaga vinil".split(" ");
function rango(v,a,b){for(var m=zona(a);m<=zona(b);m+=4)H.pide(v+":"+m)}
function deLinea(v,P,L,ex){L.forEach(function(x){if(typeof x==="number"){var m=P.r+P.oc+x+(ex||0);while(m>93)m-=12;while(m<52)m+=12;H.pide(nk(v,m))}})}
/* adelanta los sonidos de una zona para que no falte nada al entrar */
function precarga(id,pelea){var P=S[S[id]?id:ALIAS[id]];if(!P)return;DE.forEach(function(k){if(k!=="S")H.pide(k)});deLinea(P.v,P,P.A);deLinea(P.v2,P,P.B);deLinea(P.vC,P,P.C);rango(P.bv,30,46);rango("pad",56,68);if(P.ac==="upa")rango("acordeon",57,69);if(P.ac==="vals")rango("organo",58,70);if(P.ac==="rasgueo")rango(P.n===12?"vihuela":"guitarra",56,72);if(P.ac==="dron")rango("cuerdas",52,66);rango("cuadra",40,92);rango("campana",68,88);deLinea("flauta",P,P.K);deLinea("cuerdas",P,P.K);deLinea(P.cl[0],P,P.B);deLinea(P.cl[1],P,P.K);
 if(pelea){rango("sierra",30,46);rango("coro",56,68);rango("dron",32,40);rango("lead",40,64);deLinea("trompeta",P,P.B);deLinea("tuba",P,P.B,-12);rango("violin",60,76);rango("cuerdas",56,80)}}
SFX._precarga=precarga;
function motor(){var A=SFX._ctx&&SFX._ctx();if(!A)return null;if(!MT||AC!==A){AC=A;MT=Motor(Mesa(A,SFX._bus(),typeof N!=="undefined"&&N.GFX?N.GFX.q:3));SFX._mot=MT}return A}
function late(){clearTimeout(tm);tm=0;if(dorm||!MT)return;var A=AC,now=A.currentTime,r=MT.r;try{if(now-ult>.18||now<ult){var dt=Math.min(1,Math.max(.01,now-ult));ult=H.t=now;var w=lee(dt,now,r);if(!w){if(r){corta(MT.G,now,.6);MT.r=null}}else{MT.quiere(w,now);MT.filtro(now);if(w.e==="previo"&&!D.pp){D.pp=1;precarga(zonaDe(N.R),1)}if(w.e==="zona")D.pp=0}}
  r=MT.r;if(r&&!r.calla){if(now>r.t+.5)r.t=now+.09;/* venía dormida: no se amontonan notas */MT.avanza(now+.38)}}catch(e){if(!D.err){D.err=String(e&&e.stack||e);console.warn("música",e)}}
 tm=setTimeout(late,55)}
SFX.music=function(n){try{ant(.2)}catch(e){}if(!motor())return;D.nom=n;if(/jefe/.test(n)){D.entro=1}else{var R=typeof N!=="undefined"&&N.R;if(S[n]&&n!=="menu"&&n!=="titulo"&&R&&N.scr==="game"&&R.paused&&R.t>2){D.dm=AC.currentTime+14;D.dn=n}else if(!R||N.scr!=="game"||R.t<2){D.dm=0;if(S[n]||ALIAS[n])precarga(n,0)}}ult=0;late()};
SFX.stop=function(f){var R=typeof N!=="undefined"&&N.R,r=MT&&MT.r;if(R&&N.scr==="game"&&r&&(R.over&&r.e==="derrota"||R.won&&(r.e==="victoria"||r.v==="win")))return;/* el cierre no se corta a sí mismo */try{ant(f)}catch(e){}D.nom=null;D.dm=0;if(MT&&MT.r&&AC){corta(MT.G,AC.currentTime,f||.3);MT.r=null}};
/* los avisos de ataque pasan por encima: la música se hace a un lado un instante */
var AVI={aviso:.6,silbato:.68,jefe:.6,dano:.75,cuenta:.8,ya:.8},pl=SFX.play;SFX.play=function(n,o){var v=AVI[n],Q=typeof N!=="undefined"&&N.R;/* ya caíste: el golpe y la derrota suenan una vez, no en bucle */if(Q&&Q.over&&(n==="derrota"||n==="dano")){if(Q._dS)return;if(n==="derrota")Q._dS=1}if(v&&MT&&AC){var t=AC.currentTime;if(t-ulAv>.14){ulAv=t;var g=MT.G.av.gain;g.setTargetAtTime(v,t,.012);g.setTargetAtTime(1,t+.2,.11);if(SFX._aviso)SFX._aviso(v,t)}}return pl.apply(this,arguments)};
/* cinemáticas (las pide SFX.escena en g_ambiente.js) */
SFX._escMus=function(n){D.esc=n;if(!motor())return;if(!n&&!D.nom&&N.scr!=="game")D.nom="menu";ult=0;late()};
SFX._escPre=function(k){var P=S[ESC[k]];if(!P)return;if(k==="barrio_vivo"){precarga("feliz",0)}else if(k==="ojo"){rango("dron",28,40);deLinea("tuba",P,P.A);rango("coro",56,68);rango("violin",60,76)}else if(k==="radio"){deLinea("caja",P,P.A);deLinea("caja",P,P.C);H.pide("vinil");rango("cuerdas",56,68)}else if(k==="recuerdo"){deLinea("piano",P,P.A);deLinea("piano",P,P.C);rango("piano",48,60)}else if(k==="corre"){precarga("nucleo",1)}else if(k==="amanecer"){precarga("victoria",0);deLinea("violin",P,P.A);rango("tuba",56,68)}else if(k==="titulo_golpe")["bajo:32","tuba:44","coro:56","coro:60","trompeta:64","trompeta:68","trompeta:72","violin:76","campana:80","campana:84","campana:88","golpe","X","K","B"].forEach(H.pide);else rango("dron",32,44)};
/* en segundo plano se calla y no gasta; al volver retoma en el compás */
function fondo(){if(!AC)return;var t=AC.currentTime;if(document.hidden){dorm=1;clearTimeout(tm);if(MT){MT.G.m.gain.setTargetAtTime(0,t,.06);corta(MT.G,t,.3)}SFX._dorm=1;setTimeout(function(){if(dorm&&AC.state==="running"&&!(N.VOZ&&N.VOZ.hablando()))try{AC.suspend()}catch(e){}},700)}else if(dorm){dorm=0;SFX._dorm=0;try{AC.resume()}catch(e){}if(MT)MT.G.m.gain.setTargetAtTime(1.1,t,.2);ult=0;late()}}
document.addEventListener("visibilitychange",fondo);
/* en la pantalla de preparar ya se sabe a dónde vas */
setTimeout(function(){try{if(N.MAP&&N.MAP.prewarm){var o=N.MAP.prewarm;N.MAP.prewarm=function(si){try{var z=N.STAGES[si];if(z&&AC)precarga(zonaDe({S:z}),0)}catch(e){}return o.apply(this,arguments)}}}catch(e){}},0);
setTimeout(function(){precarga("menu",0)},900);
/* para revisar sin oídos: hornea una partida imaginaria. guion(t) devuelve {w: lo que daría lee(), D: {vida,resp,trans}} */
SFX.partituras=S;SFX._S=S;SFX.hornea=async function(seg,guion,o){if(typeof seg==="string"){/* forma anterior: hornea(canción, segundos, energía) */var a0=seg,e0=o|0;return SFX.hornea(guion,function(){return{w:/jefe/.test(a0)?SFX._w("jefe",a0==="jefe2"?3:1,a0.replace(/^jefe_?\d?|\d$/g,"")||"nucleo"):a0==="menu"||a0==="titulo"?SFX._w("menu",0,"menu",a0==="titulo"?"title":"menu"):SFX._w("zona",1+Math.min(2,e0),a0)}})}o=o||{};var sr=o.sr||32000,oc=new OfflineAudioContext(2,Math.ceil(sr*seg),sr),G=Mesa(oc,oc.destination),m=Motor(G),bk={vida:D.vida,resp:D.resp,trans:D.trans,pz:D.pz},reg=[],lk="";if(o.solo)for(var k in G.S)if(o.solo.indexOf(k)<0)G.S[k].in.gain.value=0;
 function corre(t,h){var g=guion(t);D.vida=D.resp=D.trans=D.pz=0;if(g.D)for(var k in g.D)D[k]=g.D[k];m.quiere(g.w,t);m.filtro(t);m.avanza(h);if(m.r&&m.r.Q){var kk=m.r.k+"/"+m.r.se+"/"+m.r.c;if(kk!==lk){lk=kk;reg.push([+(m.r.t-m.r.i*m.r.b16).toFixed(3),kk,+m.r.b16.toFixed(4)])}}}
 /* primera vuelta en seco para pedir los sonidos */for(var pas=0;pas<2;pas++){if(pas)break;var X=new OfflineAudioContext(2,sr,sr),G2=Mesa(X,X.destination),m2=Motor(G2),z=m;m=m2;for(var t=0;t<seg;t+=.1)corre(t,t+.4);m=z;if(o.seco){for(k in bk)D[k]=bk[k];return reg}reg=[];lk="";var es=0;while(H.falta()>0&&es++<900)await new Promise(function(r){setTimeout(r,20)})}
 corre(0,.4);for(t=.1;t<seg-.2;t+=.1)(function(t){oc.suspend(t).then(function(){corre(t,t+.4);oc.resume()})})(Math.round(t*sr/128)*128/sr);var b=await oc.startRendering();for(k in bk)D[k]=bk[k];b.reg=reg;b.no=G.no;return b};
SFX._M3={S:S,ALIAS:ALIAS,BA:BA,NK:NK,PUN:PUN,SUE:SUE,D:D,nota:nota,toca:toca,bt:bt,junta:junta,tri:tri,azar:azar,T:T};SFX._lee=lee;SFX._w=function(e,nv,id,v,inf){return{e:e,nv:nv||0,P:S[S[id]?id:ALIAS[id]]||S.menu,v:v,inf:inf||0,ya:/entrada|derrota|victoria|escena|caido/.test(e)||v==="apagon"?1:0}};
})();
