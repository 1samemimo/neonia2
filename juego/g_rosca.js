/* NEONIA · TEMPORADA DE FIESTAS: La Rosca Mayor (12 de diciembre a 6 de enero).
   Una rosca de Reyes viva que cargan cuatro muñequitos. La pelea es encima de la mesa: el mantel, la tabla de cortar y la taza de chocolate.
   Lo que solo existe aquí: la partida de la rosca (cuchillo gigante; si agarras al muñequito dorado, se atraganta) y el cerco de pan
   que se cierra sobre ti y solo tiene salida por donde ya le cortaron rebanada. */
(function(N){"use strict";
var U=N.UI,BO=N.BOSS,EN=window.EN||N.EN,VC=N.VOLCAN,EA=N.ESC;if(!U||!BO||!VC||!VC.JF||typeof PX==="undefined"||!EN||!N.STAGES)return;
var M=Math,TAU=M.PI*2,sn=M.sin,cs=M.cos,rd=M.round,fl=M.floor,ab=M.abs,A=BO.A,G=N.G,TE=N.TEMPORADA={v:1,err:null},K="#1b1230";
function warn(e){if(!TE.err){TE.err=String(e&&e.stack||e);console.warn("temporada",e)}}
function rnd(a,b){return a+M.random()*(b-a)}function cl(v,a,b){return v<a?a:v>b?b:v}function pick(a){return a[fl(M.random()*a.length)]}
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
/* ---------- calendario ---------- */
TE.viva=function(){var d=new Date(),m=d.getMonth(),q=d.getDate();return m===11&&q>=12||m===0&&q<=6};
TE.dias=function(){var d=new Date(),f=new Date(d.getMonth()===11?d.getFullYear()+1:d.getFullYear(),0,7);return M.max(1,M.ceil((f-d)/864e5))};
function S(){var s=N.S.temp;if(!s||typeof s!=="object")s=N.S.temp={n:0,d:"",m:0};return s}

/* ================= DIBUJO DE LA ROSCA ================= */
var W=196,H=180,CX=98;
var PAL=[{pa:"#cf6f2a",mi:"#f6d79a",az:"#ffeef0",ro:"#e8304e",ve:"#2fb45a",na:"#ff8a2a",hu:"#4a1424",ch:"#5a2c1c",go:"#ffc83a",mo:"#f4f0ff",hi:"#5a3068"},0,0];PAL[1]=Object.assign({},PAL[0],{pa:"#c96528"});PAL[2]=Object.assign({},PAL[0],{pa:"#c06a2a",hu:"#7a1018",go:"#ffd84a"});
function luz(v){return v>.42?4:v>.1?3:v>-.24?2:v>-.56?1:0}
/* figurita de plástico: cabeza, panza, brazos arriba */
function monito(s,x,y,k,f,cae,m){m=m||"mo";var b=cae?0:f%2;s.ell(x,y-7*k,5*k,4.6*k,m,PX.sph(x-2*k,y-9*k,6*k,6*k,.15));s.ell(x,y-15*k,4.8*k,4.6*k,m,PX.sph(x-2*k,y-17*k,5.6*k,5.6*k,.2));if(cae){s.cap(x-4*k,y-8*k,x-9*k,y-3*k,1.6*k,m,3);s.cap(x+4*k,y-8*k,x+9*k,y-3*k,1.6*k,m,2)}else{s.cap(x-4*k,y-9*k,x-7*k,y-18*k-b,1.7*k,m,3);s.cap(x+4*k,y-9*k,x+7*k,y-18*k-b,1.7*k,m,2)}
 s.cap(x-2.4*k,y-4*k,x-3*k-(b?1:0),y,1.9*k,m,3);s.cap(x+2.4*k,y-4*k,x+3*k+(b?0:1),y,1.9*k,m,1.6);s.dot(x-1.7*k,y-15.4*k,K);s.dot(x+1.7*k,y-15.4*k,K);if(k>1){s.dot(x-1.7*k,y-14.6*k,K);s.dot(x+1.7*k,y-14.6*k,K)}s.rect(x-1,y-12.6*k,2*k,1,"#ff7a9a",3)}
function dibuja(st,f,ph){var s=new PX.S(W,H,PAL[ph-1]),n={idle:8,run:6,tele:4,hit:3,tired:4,trans:4}[st],q=f/n,o=sn(q*TAU),tl=st==="tele",hit=st==="hit",td=st==="tired",tr=st==="trans",run=st==="run",i,a;
 var cx=CX+(tl?-5+(f%2):hit?[8,11,7][f]:run?o*2:0),cy=96+(td?18:tl?5:hit?1:run?-ab(o)*4:o*2),rx=(td?70:tl?66:hit?60:63)+(tr?f%2*3:0),ry=(td?48:tl?53:hit?62:58)-(run?o:0),hx=(hit?25:tr?25:20),hy=(hit?26:tl?12:td?9:tr?24:15+o*1.2),ti=(run?.05*o:hit?.12:tl?-.1:0);
 /* los que la cargan */
 [-44,-16,16,44].forEach(function(d,j){monito(s,cx+d,174,1,run?f+j:tl?j:fl(f/2)+j,td)});
 /* brazos de ate: rojo y verde, con puño de azúcar */
 function brazo(d,m){var x0=cx+d*(rx-8),y0=cy+2,x1,y1,x2,y2;if(tl){x1=x0+d*16;y1=y0-20;x2=x1-d*2;y2=y1-22+(f%2)}else if(hit){x1=x0+d*13;y1=y0+12;x2=x1+d*(d>0?17:4);y2=y1+(d>0?6:16)}else if(td){x1=x0+d*9;y1=y0+20;x2=x1+d*2;y2=M.min(168,y1+20)}else if(tr){x1=x0+d*15;y1=y0-16;x2=x1+d*8;y2=y1-20}else{x1=x0+d*14;y1=y0+15;x2=x1-d*4;y2=y1+14+o*2*d}
  s.cap(x0,y0,x1,y1,5.4,m,d<0?3:1.6);s.cap(x1,y1,x2,y2,4.8,m,d<0?3:1.7);s.cap(x0-1,y0-3,x1-1,y1-3,1,"az",3.4,{on:1,onm:[m]});s.ell(x2,y2,9,8.4,"az",PX.sph(x2-3,y2-4,10,10,.15));for(var k=0;k<3;k++)s.cap(x2+d*(-3+k*3.4),y2+3,x2+d*(-3+k*3.4),y2+6.4,1,"az",1)}
 brazo(-1,"ro");
 /* rosca: un tubo de pan con luz propia */
 var co=cs(ti),si=sn(ti),cut=ph>1;function L(x,y){var X=x-cx,Y=y-cy;return[X*co+Y*si,-X*si+Y*co]}
 function ang(p){return M.atan2(p[1]/ry,p[0]/rx)}
 function en(x,y){var p=L(x,y),u=p[0]/rx,v=p[1]/ry,g0=ang(p),bu=1+.022*M.cos(g0*9+1);if(u*u+v*v>bu*bu)return false;var z=p[0]/hx,w=(p[1]-3)/hy;if(z*z+w*w<1)return false;if(cut&&g0>.3&&g0<.78)return false;return true}
 function tu(x,y){var p=L(x,y),g0=ang(p),ro=M.hypot(p[0]/rx,p[1]/ry),ri=.5*(hx/rx+hy/ry),u=cl((ro-(1+ri)/2)/((1-ri)/2),-1,1);return luz(-.55*cs(g0)*u-.72*sn(g0)*u+.5*(1-ab(u))-.06-.16*(p[1]/ry))}
 s.fill(en,[cx-rx-4,cy-ry-4,cx+rx+4,cy+ry+4],"pa",tu);
 /* boca: el hoyo */
 s.fill(function(x,y){var p=L(x,y),z=p[0]/(hx-.4),w=(p[1]-3)/(hy-.4);return z*z+w*w<1},[cx-hx-2,cy-hy-2,cx+hx+2,cy+hy+8],"hu",function(x,y){var p=L(x,y);return p[1]>hy*.35?1.6:0});
 if(hy>11)for(i=-2;i<=2;i++){var X=cx+i*7.6,yy=cy+3-hy*M.sqrt(M.max(0,1-(i*7.6/hx)*(i*7.6/hx)));s.poly([X-3.6,yy-1,X+3.6,yy-1,X,yy+(hit||tr?9:6)],"az",i<1?3.6:2.4);if(hit||tr||ph===3){yy=cy+3+hy*M.sqrt(M.max(0,1-(i*7.6/hx)*(i*7.6/hx)));s.poly([X-3,yy+1,X+3,yy+1,X,yy-6],"az",i<1?3:2)}}
 if(hit||tr)s.ell(cx+2,cy+hy*.55+3,hx*.5,hy*.3,"#ff5a7a",3,{on:1,onm:["hu"]});
 /* pasta de azúcar y ate sobre el pan */
 function tira(g0,m,an){s.fill(function(x,y){var p=L(x,y),d=((ang(p)-g0+M.PI*3)%TAU)-M.PI,ro=M.hypot(p[0]/rx,p[1]/ry);return ab(d)<an&&ro<.965&&ro>.5&&en(x,y)},[cx-rx-2,cy-ry-2,cx+rx+2,cy+ry+2],m,function(x,y){return M.min(4,tu(x,y)+.6)},{on:1,onm:["pa"]})}
 [[-2.74,"az",.13],[-2.42,"ro",.085],[-1.02,"az",.12],[-.42,"ve",.09],[-.08,"az",.12],[1.12,"na",.09],[1.5,"az",.13],[1.92,"ve",.09],[2.4,"az",.12],[2.86,"ro",.09]].forEach(function(t){tira(t[0],t[1],t[2])});
 /* higos y ajonjolí */
 [[.02,.72],[1.72,.8],[2.62,.74]].forEach(function(t,j){var X=cx+cs(t[0]+ti)*rx*t[1],Y=cy+sn(t[0]+ti)*ry*t[1];s.ell(X,Y,4.6,3.8,j%2?"ro":"hi",PX.sph(X-1.4,Y-1.6,5,5,.2),{on:1,onm:["pa","az"]})});
 for(i=0;i<34;i++){a=i*2.399;var r0=.62+((i*37)%30)/100,X=cx+cs(a)*rx*r0,Y=cy+sn(a)*ry*r0;s.rect(rd(X),rd(Y),2,1,"mi",3.6,{on:1,onm:["pa"]})}
 /* fase 2: por donde le cortaron se ve la miga, y se asoma un muñequito */
 if(cut){[.3,.78].forEach(function(g0,j){var c0=cs(g0+ti),s0=sn(g0+ti),a0=.42,X0=cx+c0*rx*a0,Y0=cy+s0*ry*a0+2,X1=cx+c0*rx*.99,Y1=cy+s0*ry*.99,mx_=(X0+X1)/2,my=(Y0+Y1)/2;s.fill(function(x,y){var u=((x-X0)*(X1-X0)+(y-Y0)*(Y1-Y0))/((X1-X0)*(X1-X0)+(Y1-Y0)*(Y1-Y0)),v=((x-X0)*(Y1-Y0)-(y-Y0)*(X1-X0))/M.hypot(X1-X0,Y1-Y0);return M.pow((u-.5)*2,2)+M.pow(v/8,2)<1},[mx_-30,my-26,mx_+30,my+26],"mi",function(x,y){return((x*3+y*5)%11)<2?1.6:j?2.4:3.2})});monito(s,cx+rx*.66+(tl?2:0),cy+ry*.6+9+(f%2),.86,f,0,ph===3?"go":"mo")}
 brazo(1,"ve");
 /* fase 3: la bañaron de chocolate */
 if(ph===3){s.fill(function(x,y){if(!en(x,y))return false;var p=L(x,y),dr=[0,7,3,12,5,15,2,9,4,13,6,1][((fl((p[0]+90)/8))%12+12)%12];return p[1]<-ry*.24+dr},[cx-rx-2,cy-ry-2,cx+rx+2,cy+ry],"ch",function(x,y){return M.min(4,tu(x,y)+.2)},{on:1});for(i=0;i<5;i++){X=cx-36+i*19;s.ell(X,cy-ry*.72+ab(i-2)*7,5,4,"mo",PX.sph(X-2,cy-ry*.72-2,6,6,.2),{on:1})}}
 /* ojos */
 var ey=cy-ry*(td?.42:.5),ex=25;[-1,1].forEach(function(d){var X=cx+d*ex+(hit?3:0),Y=ey+d*si*14,z=d<0?1:0;if(td){s.cap(X-6,Y-3,X+6,Y+2,1.3,K,0);s.cap(X-6,Y+3,X+6,Y-2,1.3,K,0);return}var r=tr?10.4:9;s.ell(X,Y,r,r*(tl?.78:.94),"#ffffff",function(x,y){return y<Y-r*.3?3.2:4});var px_=X+(hit?3:run?2:cs(q*TAU)*1.2),py=Y+1;s.ell(px_,py,4.6,tl?4:5,ph===3?"#e01a30":ph===2?"#c84a10":"#6a2a10",3);s.ell(px_,py,2.4,tl?2.4:3,K,0);s.rect(rd(px_-3),rd(py-3),2,2,"#ffffff",4,{fx:1,nol:1});
  /* cejas de higo */var ce=tl||hit?8:tr?-4:ph===3?6.6:ph===2?4.6:2.6,yb=Y-13-(tr?4:0);s.cap(X+d*9,yb,X-d*7,yb+ce,2.7,"hi",d<0?3:2)});
 /* corona de papel dorado */
 var kx=cx+si*60+(td?20:0),ky=cy-ry-(td?-6:2)+(hit?-3:0),kt=td?.4:ti*1.4+(run?.06*o:0),k3=ph===3?1.22:1;function R(x,y){return[kx+(x*cs(kt)-y*sn(kt))*k3,ky+(x*sn(kt)+y*cs(kt))*k3]}var pts=[];[[-25,5],[-29,-15],[-15,-5],[-10,-22],[0,-6],[10,-22],[15,-5],[29,-15],[25,5]].forEach(function(p){var z=R(p[0],p[1]);pts.push(z[0],z[1])});s.poly(pts,"go",function(x){return x<kx-12?3.6:x<kx+9?2.7:1.5});var b0=R(-25,1),b1=R(25,1);s.cap(b0[0],b0[1],b1[0],b1[1],2.6,"go",3.6);[[-29,-15,"ro"],[-10,-22,"ve"],[10,-22,"na"],[29,-15,"ro"]].forEach(function(p){var z=R(p[0],p[1]);s.ell(z[0],z[1],2.8,2.8,p[2],3)});[-14,0,14].forEach(function(x,j){var z=R(x,1);s.ell(z[0],z[1],3,2.4,["ve","ro","ve"][j],3.4,{on:1})});
 var c=s.render({rim:["#ffd08a","#ff9a5a","#ff5a3a"][ph-1]});
 if(ph===3){var g=c.getContext("2d");for(i=0;i<3;i++){var u=((q+i/3)%1),X2=cx-24+i*24+sn(u*6+i)*4,Y2=cy-ry-18-u*20;g.globalAlpha=.5*(1-u);g.fillStyle="#fff0e8";for(var z=0;z<5;z++)g.fillRect(rd(X2+sn(z+u*5)*3),rd(Y2-z*4),3,4)}g.globalAlpha=1}
 return c}
VC.JF.rosca={d:dibuja,w:W,h:H,ph:3,eh:104,top:6,face:[98,72]};
if(!EN.B.rosca)EN.B.rosca={n:"La Rosca Mayor",st:"La Merienda de Reyes",w:W,h:H,pal:{b:"#d8893a"},draw:function(){}};

/* ================= SU GENTE ================= */
if(!EN.E.monito){N.EST.monito=[7,50,6,6,1,"chase"];EN.E.monito={n:"Muñequito",beh:"Camina derechito hacia ti con los brazos arriba. Si te toca, pones los tamales.",tipo:"La Merienda de Reyes",w:26,h:28,pal:{mo:"#f4f0ff"},esc:1.5,draw:function(s,f,st){var t=st==="tele";monito(s,13,26+(t?0:-(f%2)),1.06,f,0)}}}

/* ================= SUS ATAQUES ================= */
function lista(R){return R._rz||(R._rz=[])}function pon(k,o){var R=N.R,L=lista(R);o.k=k;o.t=0;if(L.length>60)L.shift();L.push(o);return o}
function are(){var R=N.R;return R.arena||{x:R.P.x,y:R.P.y,r:170,ry:130}}
function dentro(x,y,m){var Q=are();return M.pow((x-Q.x)/(Q.r-m),2)+M.pow((y-Q.y)/(Q.ry-m),2)<1}
function dano(d,n){var P=N.R.P;if(P.down||P.inv>0||P.roll>0)return;G.hurt(d,n)}
A.rrueda=function(e,o,lv){e._az=1;var r=A.embestida(e,{n:1+lv,spd:315},lv);BO.later(e,(r&&r.t||3),function(){e._az=0});BO.say(e,pick(["¡Con permiso, que voy rodando!","¡Abran cancha!","¡Recién salida del horno!"]));return r};
A.rfruta=function(e,o,lv){var P=N.R.P,n=5+lv*2,C=["#e8304e","#2fb45a","#ff8a2a","#8a4aa8"];e.st="tele";for(var i=0;i<n;i++)(function(i){BO.later(e,i*.17,function(){if(e.dead)return;var x=P.x+(i%3?rnd(-105,105):0),y=P.y+(i%3?rnd(-76,76):0),c=C[i%4];if(i===n-1)e.st="";pon("fruta",{x:x,y:y,d:.95,c:c,a:rnd(0,3)});G.tele({k:"circle",x:x,y:y,r:23,d:.95,fn:function(){G.boom(x,y,24,e.dmg*.55,true);BO.hz({k:"pool",x:x,y:y,r:20,t:3.4,d:3.4,dmg:0,c:c,slow:1,cd:0})}})})})(i);SFX.play("aviso");return{t:1.9+n*.17}};
A.rmonitos=function(e,o,lv){BO.say(e,pick(["¡Muñequitos, a trabajar!","El que lo saque, pone los tamales.","¡Salgan todos!"]));return A.invoca(e,{t:["monito"],n:4+lv*2},lv)};
/* el cuchillo: parte la mesa por donde vas a pasar. Al final, de una rebanada sale el muñequito dorado */
A.rcuchillo=function(e,o,lv){var n=2+lv,R=N.R;e.st="tele";BO.say(e,"¡No me vayan a partir!");for(var i=0;i<n;i++)(function(i){BO.later(e,i*.72,function(){if(e.dead)return;var q=N.AI&&R.pm?N.AI.predict(.55):[R.P.x,R.P.y];pon("corte",{x:q[0],y:q[1],a:rnd(-.9,.9)+(i%2?1.57:0),w:.86,L:.5,dmg:e.dmg*.85});SFX.play("aviso",{gap:.1,pitch:1.2})})})(i);
 BO.later(e,n*.72+.9,function(){if(e.dead)return;e.st="";if(!lista(R).some(function(z){return z.k==="oro"})){var Q=are(),a=rnd(0,TAU),x=Q.x+cs(a)*Q.r*.55,y=Q.y+sn(a)*Q.ry*.55;pon("oro",{x:x,y:y,L:9});N.G.burst(x,y-10,"#ffd23c",18);SFX.play("campana");if(!R._ro){R._ro=1;N.banner("¡Salió el muñequito!","Agárralo y la Rosca se atraganta")}}});return{t:n*.72+1.6}};
/* el cerco: se acuesta, te rodea y se cierra. Solo sales por las rebanadas que faltan */
A.rcerca=function(e,o,lv){var P=N.R.P,T=lv>2?3.3:3.9,Q=are(),x=cl(P.x,Q.x-Q.r*.5,Q.x+Q.r*.5),y=cl(P.y,Q.y-Q.ry*.5,Q.y+Q.ry*.5);e.hide=T+.2;e.act=null;G.burst(e.x,e.y-40,"#d8893a",22);pon("cerca",{e:e,x:x,y:y,r0:148,r1:22,T:T,g:rnd(0,TAU),v:rnd(.35,.6)*(M.random()<.5?-1:1),n:lv>2?2:3,dmg:e.dmg*.8,L:T});SFX.play("explosion",{pitch:.6});if(!N.R._rc){N.R._rc=1;N.banner("¡Te rodeó!","Sal por donde le falta una rebanada")}return{t:T+1.5}};
/* chocolate caliente: se inunda media mesa */
A.rchoco=function(e,o,lv){var a=pick([0,1.57]),s=M.random()<.5?1:-1;e.st="tele";BO.say(e,"¡Está hirviendo!");[0,1].forEach(function(j){BO.later(e,j*2.5,function(){if(e.dead)return;pon("choco",{a:a,s:j?-s:s,w:1.35,L:1.35+.9,dmg:e.dmg*.42,cd:0});SFX.play("aviso",{pitch:.7});if(j)e.st=""})});return{t:5.6,heavy:1}};
BO.D.rosca={n:"La Rosca Mayor",mv:"keep",keep:92,spd:30,hp:.92,th:[.68,.36],sig:"rcerca",line:["¿Quién dijo que ya había merienda?","¿Me cortaste? ¡Ahora sí me esponjé!","¡Traigan el chocolate, que me aviento!"],
 ph:[["rrueda","rfruta",{a:"abanico",c:"#fff4f0",vol:2},"rmonitos"],["rcuchillo","rcerca","rfruta","rrueda","rmonitos"],["rchoco","rcuchillo","rcerca",{a:"espiral",c:"#ffd23c",arms:3,dur:2.6},"rrueda","rfruta"]]};
if(N.GOLPE&&N.GOLPE.pr===undefined)N.GOLPE.pr={};if(N.GOLPE)["rrueda","rfruta","rcuchillo","rcerca","rchoco"].forEach(function(k){N.GOLPE.pr[k]=1});
if(N.GOLPE&&N.GOLPE.tipos)Object.assign(N.GOLPE.tipos,{rrueda:"carga",rfruta:"cielo",rcuchillo:"rayo",rcerca:"jala",rchoco:"area",rmonitos:"gente"});
function cor(q,P){var dx=P.x-q.x,dy=P.y-q.y;return ab(-dx*sn(q.a)+dy*cs(q.a))}
function gaj(q,a){for(var i=0;i<q.n;i++){var g=q.g+q.v*q.t+i*TAU/q.n,d=ab(((a-g+M.PI*5)%TAU)-M.PI);if(d<.34+q.t*.05)return true}return false}
function rad(q){var k=cl((q.t-.7)/(q.T-.7),0,1);return q.r0+(q.r1-q.r0)*k*k*(3-2*k)}
function tick(R,dt){var L=R._rz;if(!L||!L.length)return;var P=R.P,Q=are();for(var i=L.length-1;i>=0;i--){var q=L[i];q.t+=dt;
  if(q.k==="corte"){if(q.t>=q.w&&!q.z){q.z=1;G.shake(5);SFX.play("golpe",{pitch:.6});SFX.play("explosion",{gap:.05,vol:.6});if(cor(q,P)<15)dano(q.dmg,"el cuchillo de la rosca");R.E.forEach(function(e){if(!e.dead&&!e.boss&&cor(q,e)<14)G.hitE(e,80,0,0,"#fff")})}if(q.t>q.w+3.2)L.splice(i,1)}
  else if(q.k==="fruta"){if(q.t>q.d)L.splice(i,1)}
  else if(q.k==="oro"){if(M.hypot(P.x-q.x,P.y-q.y)<24&&!P.down){L.splice(i,1);var b=R.boss;SFX.play("logro");G.burst(q.x,q.y-12,"#ffe27a",26);if(b&&!b.dead&&b.bid==="rosca"){b.act=null;b.av=null;b.hide=0;b.tired=3.6;b.st="";R._rz=L.filter(function(z){return z.k!=="cerca"&&z.k!=="choco"});N.banner("¡Te tocó el muñequito!","Se atragantó: pégale con todo");BO.say(b,"¡Cof, cof! ¡El muñequito!");for(var j=0;j<8;j++)N.G.drop("chip",q.x+rnd(-20,20),q.y+rnd(-14,14),2);S().m++;if(!R.mirror)b.hp-=b.max*.03}return}if(q.t>q.L)L.splice(i,1)}
  else if(q.k==="cerca"){var e=q.e;if(e.dead||e.trans>0){L.splice(i,1);continue}var r=rad(q),dx=P.x-q.x,dy=(P.y-q.y)*1.32,d=M.hypot(dx,dy)||1,a=M.atan2(dy,dx);if(q.t>.7&&ab(d-r)<15&&!gaj(q,a)){dano(q.dmg,"el cerco de pan");var f=d<r?-1:1;N.MAP.move(P,dx/d*f*70*dt,dy/d*f*55*dt,5,3)}if(q.t>=q.T){L.splice(i,1);e.x=q.x;e.y=q.y+10;e.hide=0;e.tired=M.max(e.tired||0,1.5);G.shake(7);G.ring(q.x,q.y,70,"#ffd08a",.5);SFX.play("explosion");if(M.hypot(P.x-q.x,P.y-q.y)<34)dano(q.dmg,"el cerco de pan")}}
  else if(q.k==="choco"){if(q.t>q.w&&q.t<q.w+q.L){if(!q.z){q.z=1;G.shake(5);SFX.play("woosh",{pitch:.5});SFX.play("explosion",{pitch:.5,vol:.7})}q.cd-=dt;if(((P.x-Q.x)*cs(q.a)+(P.y-Q.y)*sn(q.a))*q.s>-4&&q.cd<=0&&!P.down){q.cd=.5;P.slow=M.max(P.slow||0,.3);dano(q.dmg,"el chocolate hirviendo")}}if(q.t>q.w+q.L)L.splice(i,1)}
  else if(q.k==="azucar"){if(q.t>4)L.splice(i,1);else if(M.hypot(P.x-q.x,(P.y-q.y)*1.6)<13)P.slow=M.max(P.slow||0,.2)}}
 var b2=R.boss;if(b2&&b2.bid==="rosca"&&b2._az&&b2.dash>0&&(b2._at0=(b2._at0||0)-dt)<=0){b2._at0=.05;pon("azucar",{x:b2.x+rnd(-8,8),y:b2.y+rnd(-4,8)})}}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;try{if(R&&R.S&&R.S.boss==="rosca"&&!R.paused&&!R.choosing&&!R.over&&!(R.stop>0)){if(!R._rco){R._rco=1;VC.cocer("rosca")}if(R.won)R._rz=[];tick(R,dt*(R.slow>0?.35:1))}}catch(e){warn(e);R._rz=[]}return r};
/* ---------- dibujo de lo que pone en la mesa ---------- */
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(rd(x),rd(y),rd(w),rd(h))}
function elip(g,x,y,a,b,c){g.fillStyle=c;for(var j=-b;j<=b;j+=2){var w=rd(a*M.sqrt(M.max(0,1-j*j/(b*b))));g.fillRect(rd(x)-w,rd(y+j),w*2,2)}}
var CUCH=null;function cuchillo(){if(CUCH)return CUCH;var s=new PX.S(150,40,{m:"#c8d4ec",k:"#6a3a24",o:"#ffc83a"});s.poly([4,14,92,12,96,16,96,27,20,28,8,22],"m",function(x,y){return y<17?3.8:y>25?1.4:2.6});s.cap(10,25,94,25,.8,"#ffffff",4);s.rect(94,11,6,18,"o",3);s.poly([100,13,142,11,147,17,146,25,140,29,100,27],"k",function(x,y){return y<17?3.4:y>24?1.2:2.2});[110,122,134].forEach(function(x){s.ell(x,20,2.2,2.2,"o",3.4)});return CUCH=s.render()}
var PAN=null;/* textura de pan para el cerco: se hornea una vez y se pega por puntos */
function capaB(g,t,arr){var Q=are(),R=N.R,P=R.P;arr.forEach(function(q){var i,a,r,k;
  if(q.k==="azucar"){g.globalAlpha=M.min(.8,(4-q.t)*.6);for(i=0;i<5;i++)R2(g,q.x+cs(i*2.4)*8,q.y+sn(i*2.4)*4,3,2,i%2?"#ffffff":"#ffe4ea");g.globalAlpha=1}
  else if(q.k==="corte"){var c=cs(q.a),s=sn(q.a),l=300;if(q.t<q.w){k=q.t/q.w;for(i=-l;i<l;i+=9){var X=q.x+c*i,Y=q.y+s*i;if(!dentro(X,Y,2))continue;g.globalAlpha=.24;elip(g,X,Y,14,11,"#ff3d4d");g.globalAlpha=1}for(i=-l;i<l;i+=9){X=q.x+c*i;Y=q.y+s*i;if(!dentro(X,Y,2))continue;R2(g,X-s*15*(1-k)-1,Y+c*15*(1-k)-1,3,3,"#ffffff");R2(g,X+s*15*(1-k)-1,Y-c*15*(1-k)-1,3,3,"#ffffff")}}
   else{g.globalAlpha=cl((q.w+3.2-q.t)/1,0,1);for(i=-l;i<l;i+=3){X=q.x+c*i;Y=q.y+s*i;if(!dentro(X,Y,2))continue;R2(g,X-3,Y-2,7,5,"#1b0d18");R2(g,X-2,Y-1,5,3,"#f6d79a")}g.globalAlpha=1}}
  else if(q.k==="choco"){var A0=cs(q.a),B0=sn(q.a),av=q.t<q.w,u=av?q.t/q.w:1,sal=q.t>q.w+q.L-.4?(q.w+q.L-q.t)/.4:1;for(var y=-Q.ry;y<Q.ry;y+=av?10:4)for(var x=-Q.r;x<Q.r;x+=av?10:4){if((x*x)/(Q.r*Q.r)+(y*y)/(Q.ry*Q.ry)>.98)continue;var d=(x*A0+y*B0)*q.s;if(d<0)continue;if(av){if((fl(x/10)+fl(y/10))%2)continue;g.globalAlpha=fl(t*8)%2?.55:.3;R2(g,Q.x+x,Q.y+y,6,5,u>.6?"#ff5a3a":"#a85a2a");continue}var lim=(1-cl((q.t-q.w)*3.4,0,1)*sal)*(q.a?Q.ry:Q.r);if(d<lim+sn(t*6+x*.05+y*.07)*4)continue;var w=sn(x*.07+t*3)+sn(y*.11-t*2.4);g.globalAlpha=.94;R2(g,Q.x+x,Q.y+y,4,4,d<lim+10?"#e0a878":w>1.1?"#9a5a34":w<-1?"#4a2014":"#6a3420")}g.globalAlpha=1}
  else if(q.k==="cerca"){r=rad(q);var li=q.t<.7,n=rd(r*TAU/5);if(li){for(i=0;i<60;i++){a=i/60*TAU;if(gaj(q,a))continue;R2(g,q.x+cs(a)*r-2,q.y+sn(a)*r/1.32-2,4,4,fl(t*10)%2?"#ff3d4d":"#ffffff")}return}
   var pts=[];for(i=0;i<n;i++){a=i/n*TAU;if(!gaj(q,a))pts.push([q.x+cs(a)*r,q.y+sn(a)*r/1.32,a,gaj(q,a-TAU/n*1.5)||gaj(q,a+TAU/n*1.5)])}
   pts.forEach(function(z){elip(g,z[0],z[1]+4,23,18,"#1b0d18")});pts.forEach(function(z){elip(g,z[0],z[1]+3,20,15,"#7a3a16")});pts.forEach(function(z){elip(g,z[0],z[1],20,14,"#b4602a")});pts.forEach(function(z){elip(g,z[0]-1,z[1]-3,17,10,"#dc8c44")});
   pts.forEach(function(z,i){var w=fl(z[2]/TAU*30);if(z[3]){elip(g,z[0],z[1],14,11,"#f6d79a");for(var j=0;j<5;j++)R2(g,z[0]-8+j*4,z[1]-4+(j*5)%8,2,2,"#dcae68");return}if(w%3===0)elip(g,z[0]-1,z[1]-2,15,9,["#ffeef0","#e8304e","#ffeef0","#2fb45a","#ffeef0","#ff8a2a"][fl(w/3)%6]);else if(i%3===0){R2(g,z[0]-3,z[1]-7,3,2,"#fff0c0");R2(g,z[0]+4,z[1]-3,3,2,"#fff0c0")}});
   pts.forEach(function(z,i){if(!z[3])R2(g,z[0]-6,z[1]-11,9,3,"#ffcf90")});
   for(i=0;i<q.n;i++){a=q.g+q.v*q.t+i*TAU/q.n;R2(g,q.x+cs(a)*r-5,q.y+sn(a)*r/1.32-5,10,10,"#0b2a18");R2(g,q.x+cs(a)*r-3,q.y+sn(a)*r/1.32-3,6,6,fl(t*6)%2?"#3dff7a":"#ffffff")}}
  else if(q.k==="oro"){for(i=0;i<24;i++){a=i/24*TAU+t*2;R2(g,q.x+cs(a)*18,q.y+sn(a)*11,2,2,i%3?"#ffd23c":"#ffffff")}}})}
var MO={};function oro(f){if(MO[f])return MO[f];var s=new PX.S(34,40,{go:"#ffc83a"});monito(s,17,37,1.5,f,0,"go");return MO[f]=s.render()}
function capaT(g,t,arr){arr.forEach(function(q){if(q.k==="fruta"){var k=q.t/q.d,y=q.y-150*(1-k*k);if(k<.35)return;g.save();for(var i=0;i<5;i++){var a=q.a+t*7;R2(g,q.x+cs(a)*(i-2)*5-4,y+sn(a)*(i-2)*5-5,9,9,"#1b0d18")}for(i=0;i<5;i++){a=q.a+t*7;R2(g,q.x+cs(a)*(i-2)*5-3,y+sn(a)*(i-2)*5-4,7,7,q.c);R2(g,q.x+cs(a)*(i-2)*5-3,y+sn(a)*(i-2)*5-4,4,2,"#ffffffaa")}g.restore()}
  else if(q.k==="oro"){var im=oro(fl(t*6)%2);if(q.t>q.L-2.2&&fl(t*9)%2)return;g.drawImage(im,rd(q.x-im.width/2),rd(q.y-im.height+3-ab(sn(t*5))*5))}
  else if(q.k==="corte"&&q.t>q.w-.22&&q.t<q.w+.4){var im2=cuchillo(),c=cs(q.a),z=q.t<q.w?(q.w-q.t)/.22:0;g.save();g.translate(rd(q.x),rd(q.y-z*120));g.transform(c<0?-1:1,sn(q.a)*(c<0?-1:1)*.8,0,1,0,0);g.globalAlpha=q.t>q.w+.2?.5:1;g.drawImage(im2,-75,-28);g.restore();g.globalAlpha=1}})}
var oD=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){var r=oD?oD.apply(this,arguments):undefined,R=N.R,L=R&&R._rz;if(L&&L.length)try{(tp?capaT:capaB)(g,t,L)}catch(e){warn(e)}return r};

/* ================= LA MESA ================= */
var E2=EA&&EA.U2,E1=EA&&EA.U;if(E2&&E1&&EA.L){(function(){var L=EA.L,px=E1.px,pie=E1.pie,aro=E1.aro,mota=E1.mota,el=E1.elip,V=E2,capa=V.capa,delante=V.delante,borde=V.borde,base=V.base,den=V.dentro,lienzo=V.lienzo,mir=V.pintaMi,mirones=V.mirones;
 /* comedor gigante: la gente se asoma a la mesa */
 function comedor(g,W,H,yb,rn){var i,k;px(g,0,0,W,yb,"#4a2454");for(i=0;i<W;i+=26){px(g,i,0,24,yb,(i/26)%2?"#552a60":"#4e2658");for(k=10;k<yb-30;k+=30)el(g,i+12,k,4,6,"#6a3a78")}px(g,0,yb-32,W,34,"#2c1438");px(g,0,yb-32,W,3,"#8a5a9a");/* cuadros y ventana con noche */[[.12,30,"#2a1a5a"],[.88,30,"#2a1a5a"]].forEach(function(q){var X=W*q[0];px(g,X-34,q[1]-22,68,62,K);px(g,X-31,q[1]-19,62,56,"#e0b060");px(g,X-27,q[1]-15,54,48,q[2]);for(i=0;i<14;i++)px(g,X-26+rn()*50,q[1]-14+rn()*30,1,1,"#fff");el(g,X+10,q[1],6,6,"#fff0c8");px(g,X-2,q[1]-15,3,48,"#e0b060")});/* serie de foquitos */for(i=0;i<W/11;i++)px(g,i*11,6+sn(i*.5)*5,4,5,["#ff4f86","#ffd23c","#3dff7a","#5ad0ff"][i%4])}
 function platoG(v){return lienzo("plaR"+v,96,56,function(g){el(g,48,30,46,24,K);el(g,48,28,45,23,"#f4f0ff");el(g,48,28,38,19,["#2c78c8","#2f9a5a","#c83a5a"][v%3]);el(g,48,28,33,16,"#fff6ea");for(var i=0;i<14;i++){var a=i/14*TAU;el(g,48+cs(a)*35.5,28+sn(a)*17.5,2.4,1.8,i%2?"#ffd23c":"#ffffff")}if(v%3===0){for(i=0;i<4;i++){el(g,32+i*11,27+(i%2)*4,9,6,K);el(g,32+i*11,26+(i%2)*4,8,5,["#e8c070","#d89a4a"][i%2]);px(g,28+i*11,23+(i%2)*4,7,2,"#fff0c0")}}else if(v%3===1){[[34,30],[50,24],[60,32]].forEach(function(p){el(g,p[0],p[1],10,8,K);el(g,p[0],p[1]-1,9,7,"#ff9a2a");px(g,p[0]-4,p[1]-5,4,2,"#ffd08a")})}else{el(g,48,26,20,11,K);el(g,48,25,19,10,"#c86a2a");for(i=0;i<9;i++)px(g,34+i*3.4,19+(i*7)%10,2,2,"#ffeef0")}})}
 function tazaG(v){return lienzo("tazR"+v,64,62,function(g){el(g,31,54,29,7,K);el(g,31,53,28,6,"#f4f0ff");px(g,48,20,12,24,K);px(g,50,23,7,17,"#4a2454");px(g,10,14,42,38,K);px(g,12,16,38,34,["#e8455a","#2c98b8","#f0a83a"][v%3]);px(g,12,16,7,34,"#ffffff55");px(g,42,16,8,34,"#00000033");for(var i=0;i<4;i++)px(g,15+i*9,32,6,6,"#fff6e0");el(g,31,15,20,6,K);el(g,31,15,18,5,"#6a3420");px(g,22,13,9,2,"#a8683c")})}
 function velon(v){return lienzo("vlR"+v,22,52,function(g){el(g,11,47,10,4,K);el(g,11,46,9,3,"#ffc83a");px(g,5,14,13,32,K);px(g,6,15,11,30,["#fff0d8","#ffb8c8","#b8e0ff"][v%3]);px(g,6,15,3,30,"#ffffff");px(g,14,15,3,30,"#00000022");px(g,10,9,2,6,K)})}
 function llama(g,X,Y,t,i){var q=[8,10,7,9][fl(t*9+i)%4];px(g,X-3,Y-q+3,6,q-2,"#ff8a2a");px(g,X-2,Y-q+1,3,q,"#ffe08a");g.globalAlpha=.16;el(g,X,Y-4,20,16,"#ffb84a");g.globalAlpha=1}
 function resto(g,rn,W,H,yb,C){px(g,0,yb,W,H,C[0]);var i,k;for(k=yb;k<H;k+=26)for(i=((k-yb)/26%2)*26;i<W;i+=52)px(g,i,k,26,26,C[1]);for(i=0;i<W*H/2600;i++)px(g,rn()*W,yb+rn()*(H-yb),3,2,C[2])}
 function cosas(E,g,fg,x,y,r,ry,n,f){E.ve=[];borde(x,y,r+30,ry+24,n,function(A0,B0,i,a,fr){var G0=fr?fg:g,q=f[i%f.length];if(q==="v"){pie(G0,velon(i),A0,B0+10);E.ve.push([A0,B0-34,fr,i])}else if(q==="p")pie(G0,platoG(i),A0,B0+22);else if(q==="t")pie(G0,tazaG(i),A0,B0+16)})}
 function anima(E,g,t,fr){E.ve.forEach(function(q){if(!!q[2]===!!fr)llama(g,q[0],q[1],t,q[3])})}
 L.rosca1={p:function(g,W,H,x,y,r,ry,rn,E){var yb=rd(y-ry-46),i,k;comedor(g,W,H,yb,rn);resto(g,rn,W,H,yb,["#7a1a34","#86223c","#b8506a"]);px(g,0,yb,W,5,"#ffd8a0");for(i=0;i<W;i+=14)el(g,i+7,yb+7,6,5,"#fff0e0");
   base(g,x,y,r,ry,5,{c1:"#7a1830",c2:"#ffd8a0",filo:"#fff0d8",piso:"#8a2040"});den(g,x,y,r,ry,function(){px(g,x-r-30,y-ry-30,r*2+60,ry*2+60,"#7e2440");for(k=-ry-20;k<ry+20;k+=24)for(i=-r-24;i<r+24;i+=32){var z=(fl(i/32+90)+fl(k/24+90))%2;px(g,x+i,y+k,32,24,z?"#8a2a48":"#742038");px(g,x+i,y+k,32,1,"#a04460")}/* nochebuena bordada al centro */for(k=0;k<2;k++)for(i=0;i<8;i++){var a=i/8*TAU+k*.39,q=k?.58:1;for(var j=0;j<10;j++){var u=j/10;el(g,x+cs(a)*(12+u*64*q),y+sn(a)*(9+u*47*q),(k?8:11)*sn(M.PI*(.15+u*.8))+2,(k?6:8)*sn(M.PI*(.15+u*.8))+2,k?"#e84460":j%3===0?"#4a9a5a":"#3a8248")}}el(g,x,y,11,8,"#ffd23c");for(i=0;i<7;i++)px(g,x-6+i*2,y-3+(i*5)%7,2,2,"#fff6c0");aro(g,x,y,r*.92,ry*.92,rd(r*1.2),function(a,b,i){if(i%6<3)px(g,a-2,b-1,4,3,"#ffd8a0")});for(i=0;i<40;i++){var a=rn()*TAU,d=rn();px(g,x+cs(a)*r*d,y+sn(a)*ry*d,3,2,"#e8b070")}});
   var fg=capa(E);cosas(E,g,fg,x,y,r,ry,14,["v","p","t","v","t","p"])},a:function(g,t,E,x,y,r,ry,A){anima(E,g,t,0)},f:function(g,t,E,x,y,r,ry,A){delante(g,E);anima(E,g,t,1)}};
 L.rosca2={p:function(g,W,H,x,y,r,ry,rn,E){var yb=rd(y-ry-46),i,k;comedor(g,W,H,yb,rn);resto(g,rn,W,H,yb,["#17483f","#1c544a","#3f8a74"]);px(g,0,yb,W,5,"#ffe8b0");
   base(g,x,y,r,ry,12,{c1:"#6a3a20",c2:"#c88a4a",filo:"#ffd89a",piso:"#a8703c"});den(g,x,y,r,ry,function(){px(g,x-r-40,y-ry-40,r*2+80,ry*2+80,"#96603a");for(k=-ry-30;k<ry+30;k+=22){px(g,x-r-40,y+k,r*2+80,22,["#96603a","#8c5834","#a06a42"][(fl(k/22)+99)%3]);px(g,x-r-40,y+k,r*2+80,1,"#b8845a");for(i=0;i<16;i++)px(g,x-r-30+rn()*(r*2+60),y+k+4+rn()*15,10+rn()*26,1,"#7c4a2c")}/* cortes viejos del cuchillo */for(i=0;i<11;i++){var a=rn()*3,X=x+rnd2(rn)*r*.7,Y=y+rnd2(rn)*ry*.7;for(k=-14;k<14;k++)px(g,X+cs(a)*k*2,Y+sn(a)*k*2,2,1,"#5a3018")}for(i=0;i<70;i++){a=rn()*TAU;var d=rn();el(g,x+cs(a)*r*d,y+sn(a)*ry*d,2+rn()*3,1.6+rn()*2,rn()<.5?"#f6d79a":"#d8a060")}for(i=0;i<9;i++){a=rn()*TAU;d=.3+rn()*.6;px(g,x+cs(a)*r*d,y+sn(a)*ry*d,12,5,"#1b0d18");px(g,x+cs(a)*r*d+1,y+sn(a)*ry*d+1,10,3,["#e8304e","#2fb45a","#ff8a2a"][i%3])}});
   var fg=capa(E);cosas(E,g,fg,x,y,r,ry,14,["t","v","p","v","p","t"])},a:function(g,t,E){anima(E,g,t,0)},f:function(g,t,E){delante(g,E);anima(E,g,t,1)}};
 L.rosca3={p:function(g,W,H,x,y,r,ry,rn,E){var yb=rd(y-ry-46),i,k;comedor(g,W,H,yb,rn);resto(g,rn,W,H,yb,["#2a1e58","#322468","#6a5ab0"]);px(g,0,yb,W,5,"#ffe8b0");/* la taza vista desde arriba: el chocolate rodea la galleta donde peleas */
   el(g,x,y+10,r+62,ry+52,K);el(g,x,y+4,r+59,ry+49,"#e8455a");el(g,x-3,y,r+55,ry+45,"#ff8a9a");el(g,x,y+3,r+48,ry+39,"#2a100c");el(g,x,y+5,r+46,ry+37,"#6a3420");base(g,x,y,r,ry,8,{c1:"#8a5a2c",c2:"#e8b46a",filo:"#ffe0a0",piso:"#c08a4a"});
   den(g,x,y,r,ry,function(){px(g,x-r-40,y-ry-40,r*2+80,ry*2+80,"#b07c44");mota(g,rn,x-r,y-ry,x+r,y+ry,rd(r*ry/30),["#bc8850","#a4703a","#c4925c"]);for(i=0;i<4;i++){var q=.2+i*.2;aro(g,x,y,r*q,ry*q,rd(r*q*1.4),function(a,b,j){if(j%5<3)px(g,a-2,b-1,4,2,"#96642f")})}for(i=0;i<26;i++){var a=rn()*TAU,d=.2+rn()*.7;el(g,x+cs(a)*r*d,y+sn(a)*ry*d,4,3,"#7a4a20");px(g,x+cs(a)*r*d-2,y+sn(a)*ry*d-2,3,1,"#d8a868")}/* corona en relieve */var C=[[-46,18],[-52,-24],[-26,-4],[-16,-36],[0,-8],[16,-36],[26,-4],[52,-24],[46,18]];g.fillStyle="#8a5826";g.beginPath();C.forEach(function(p,j){g[j?"lineTo":"moveTo"](x+p[0]+2,y+p[1]*.8+4)});g.fill();g.fillStyle="#dca860";g.beginPath();C.forEach(function(p,j){g[j?"lineTo":"moveTo"](x+p[0],y+p[1]*.8)});g.fill();[[-52,-24],[-16,-36],[16,-36],[52,-24]].forEach(function(p,j){el(g,x+p[0],y+p[1]*.8,5,4,["#e8304e","#2fb45a","#ff8a2a","#e8304e"][j])})});
   var fg=capa(E);cosas(E,g,fg,x,y,r+44,ry+36,12,["v","t","v","p"]);E.bo=[];for(i=0;i<11;i++)E.bo.push([rn()*TAU,rn()])},
  a:function(g,t,E,x,y,r,ry){var i;/* bombones flotando y remolino */for(i=0;i<70;i++){var a=i/70*TAU+t*.14,q=1+.055*sn(i*1.7+t);px(g,x+cs(a)*(r+28)*q,y+4+sn(a)*(ry+22)*q,8,2,i%3?"#8a4c2c":"#a8683c")}E.bo.forEach(function(q,i){var a=q[0]+t*(.12+q[1]*.05),X=x+cs(a)*(r+27),Y=y+4+sn(a)*(ry+22)+sn(t*2+i)*1.5;el(g,X,Y+1,9,6,"#2a100c");el(g,X,Y,8,5,i%2?"#fff6fa":"#ffd0e0");px(g,X-4,Y-3,4,2,"#ffffff")});for(i=0;i<8;i++){var k=(t*.4+i*.3)%1;g.globalAlpha=(1-k)*.3;el(g,x+sn(i*2.4)*(r+20)+sn(t+i)*6,y-ry-14-k*50,8+k*12,6+k*8,"#fff0e8");g.globalAlpha=1}anima(E,g,t,0)},f:function(g,t,E){delante(g,E);anima(E,g,t,1)}};
 function rnd2(rn){return rn()*2-1}
 if(N.FORMA&&N.FORMA.T){/* mantel cuadrado, tabla con mango, galleta de orilla ondulada */function tab(f){var o=[],n=(N.FORMA.T.mia3||[]).length||72;for(var i=0;i<n;i++)o.push(f(i/n*TAU));return o}
  N.FORMA.T.rosca1=tab(function(a){var c=ab(cs(a)),s=ab(sn(a));return M.min(1.34,1/M.pow(M.pow(c/1.16,5)+M.pow(s/1.02,5),.2))});N.FORMA.T.rosca2=tab(function(a){var c=ab(cs(a)),s=ab(sn(a));return M.min(1.42,1/M.pow(M.pow(c/1.26,11)+M.pow(s/.88,11),1/11))});N.FORMA.T.rosca3=tab(function(a){return 1.02+.045*cs(a*14)})}
})()}

/* ================= SU LUGAR EN EL JUEGO ================= */
if(!N.STAGES.some(function(s){return s.id==="temporada"}))N.STAGES.push({id:"temporada",w:3,secret:"rosca",n:"La Merienda de Reyes",boss:"rosca",bn:"LA ROSCA MAYOR",bossAt:22,song:"feria",map:"barrio",noElite:1,base:["monito"],ex:["dulcito"],floor:["#1b1930","#232040","#15132a"],accent:"#ffc83a",hpK:.8});
var oFO=N.friendOpen;N.friendOpen=function(s){return s&&s.secret==="rosca"?TE.viva():oFO?oFO.apply(this,arguments):false};
var oFR=N.friendReq;N.friendReq=function(s){return s&&s.secret==="rosca"?"🔒 Vuelve el 12 de diciembre":oFR?oFR.apply(this,arguments):"🔒"};
/* ---------- premios ---------- */
if(N.TRAILS)N.TRAILS.push({id:"azucar",n:"Azúcar glas",c:["#ffffff","#ffd0dc","#ffe9a8"],sh:"star",gacha:1});
if(N.TITLES)N.TITLES.push({id:"tamales",n:"Pone los tamales"},{id:"reyes",n:"Cuarto Rey"});
if(N.ACH)N.ACH.push(["rosca1","Me tocó","Vence a La Rosca Mayor.",300],["roscaM","Doce tamales","Saca 12 muñequitos dorados.",600]);
var PR=TE.PR=[[1,"600 chips","chips"],[2,"Título «Pone los tamales»","t1"],[4,"5 fichas de cápsula","fichas"],[6,"Estela Azúcar glas","estela"],[10,"Título «Cuarto Rey» y 2,500 chips","t2"]];
function da(k){try{var SS=N.SHOP&&N.SHOP.S?N.SHOP.S():null;if(k==="chips")N.S.chips+=600;else if(k==="t1"&&SS)SS.titles.tamales=1;else if(k==="fichas"&&N.GACHA)N.GACHA.S().f+=5;else if(k==="estela"&&SS)SS.trails.azucar=1;else if(k==="t2"){if(SS)SS.titles.reyes=1;N.S.chips+=2500}}catch(e){warn(e)}}
var oR=N.results;N.results=function(win){var R=N.R,ex=null;try{if(win&&R&&R.S&&R.S.id==="temporada"&&!R._tp){R._tp=1;var s=S();s.n++;ex=PR.filter(function(q){return q[0]===s.n})[0]||null;if(ex)da(ex[2]);N.unlock&&N.unlock("rosca1");if(s.m>=12)N.unlock("roscaM");N.save()}}catch(e){warn(e)}var r=oR.apply(this,arguments);try{if(win&&R&&R.S&&R.S.id==="temporada"){var d=document.querySelector("#ov .res");if(d){var sg=PR.filter(function(q){return q[0]>S().n})[0],b=U.h("div","teR","<b>"+(ex?"¡Premio de temporada! "+ex[1]:"Merienda "+S().n)+"</b><span>"+(sg?"A las "+sg[0]+" victorias: "+sg[1]+". Llevas "+S().n+".":"Ya tienes todos los premios de la temporada.")+"</span>");d.insertBefore(b,d.children[2]||null)}}}catch(e){warn(e)}return r};
/* ---------- cartel en Función Estelar ---------- */
TE.cartel=function(g,C){if(!TE.viva()&&!N.PRUEBAS)return;var i=-1;N.STAGES.forEach(function(s,k){if(s.id==="temporada")i=k});if(i<0)return;var h=U.h,s=S(),di=TE.dias(),d=h("article","estC teC");d.style.setProperty("--k","#ffc83a");d.style.setProperty("--k2","#4a1428");var c=cv(232,164);d.appendChild(c);C.push([c,{id:"rosca",c:["#ff5a4a","#b8243c","#4a1428","#ffe9a8"]},true]);d.appendChild(h("b","estV teV",TE.viva()?(di>1?"Quedan "+di+" días":"¡Último día!"):"Fuera de temporada"));
 var t=h("div","estT");d.appendChild(t);t.appendChild(h("em",null,"Jefe de temporada"));t.appendChild(h("h2",null,"La Rosca Mayor"));t.appendChild(h("p",null,"Nadie quiso partirla y se esponjó. Pelea encima de la mesa, sal del cerco por la rebanada que falta y agarra al muñequito dorado."));
 t.appendChild(h("div","teP",PR.map(function(q){return"<span class='"+(s.n>=q[0]?"ok":"")+"'><b>"+q[0]+"</b>"+q[1]+"</span>"}).join("")));t.appendChild(U.btn(s.n?"Otra rebanada":"Partir la rosca","big prim",function(){N.S.lastStage=i;N.save();N.go("prep")}));g.appendChild(d)};
var oV=TE.viva;TE.texto=function(){return oV()?"La Rosca Mayor: quedan "+TE.dias()+" días":""};
var st=document.createElement("style");st.textContent=".teC{grid-column:1/-1}.teV{background:#ffc83a!important;color:#4a1428!important}.teP{display:grid;gap:5px;margin:0 0 12px}.teP span{display:flex;gap:10px;align-items:center;font-size:14px;color:#ffe9d0}.teP b{font:700 14px var(--px);width:26px;height:22px;display:grid;place-items:center;background:#7a2038;color:#ffd8a0;flex:none}.teP .ok{color:#8affb0}.teP .ok b{background:#2f9a5a;color:#fff}.teR{max-width:460px;margin:8px auto;padding:12px 14px;background:#4a1428;box-shadow:0 0 0 2px #ffc83a,0 0 0 5px #0b0726;text-align:center}.teR b{display:block;font:700 19px var(--px);color:#ffd23c}.teR span{display:block;color:#ffe9d0;font-size:14px;margin-top:4px}@media (min-width:820px){.teC{display:grid!important;grid-template-columns:1fr 1fr}.teC canvas{height:100%;object-fit:cover}}";document.head.appendChild(st);
TE.dibuja=dibuja;var PF={};TE.cuadro=function(f){f=((f%8)+8)%8;return PF[f]||(PF[f]=dibuja("idle",f,1))};
})(N);
