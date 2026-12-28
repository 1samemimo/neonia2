/* NEONIA · ESBIRROS DE JEFE con ciclo completo: 12 cuadros al moverse, aviso propio y materiales del pincel nuevo.
   Antes tenían 2 o 3 cuadros: cubos de Gelatón, cubo de rompope, piñatas colgadas, notita del Mariachi y cajita del Montacargas. */
(function(N){"use strict";
var E=typeof EN!=="undefined"&&EN.E,AE=N.AE;if(!E||!AE||!AE.fq)return;
var sph=PX.sph,flat=PX.flat,cyl=PX.cyl,TAU=Math.PI*2,K="#0b0714",W="#fffffe",FX={fx:1,nocast:1,nol:1};
var oT=EN.txDe;EN.txDe=function(id,D){return D&&D.txs||(oT?oT(id,D):null)};
function fam(id,f){if(AE.fam)AE.fam[id]=f}
function pon(id,o,d){var D=E[id];if(!D)return;D.pal=o.pal;D.txs=o.tx;fam(id,o.m);D.draw=function(s,f,st){var T=st==="tele"?((f|0)%3?2:1):0,u=((f|0)%6+(T?0:AE.fq()))/6;d(s,u,T,st==="go",f|0)};D.ae=1}
function S(u){return Math.sin(u*TAU)}function C(u){return Math.cos(u*TAU)}
/* salto continuo: aplasta, estira, sube y cae */
function salto(u,T,go){if(T)return T===1?[1.1,.86,0]:[1.2,.7,0];if(go)return[.86,1.18,-3];var a=u<.18?1-u/.18:0,b=u>.88?(u-.88)/.12:0,h=u>.16&&u<.9?Math.sin((u-.16)/.74*Math.PI):0,q=Math.max(a,b);return[1+.16*q-.10*(h>0&&h<.8?1-h:0),1-.2*q+.14*(h>0&&h<.8?1-h:0),-5*h]}
/* ---------- cubos de gelatina ---------- */
function cubo(oro){return function(s,u,T,go){var q=salto(u,T,go),q2=salto((u+.9)%1,T,go),w=8.4*q[0],h=13.6*q[1],b=20+q[2],x=12,t=b-h,li=S(u)*.7,d=3.4*q[1];
 s.poly([x-w,b,x-w+li,t+d,x-w+4+li,t,x+w+li,t,x+w,b-d,x+w-4,b],"j",function(a,c){var v=(a-x)/w,z=(c-t)/h,k=v<-.5&&z<.5?3:z>.75?1:2;PX.lv(k+.4);return k},{ink:"j"});
 s.poly([x+w-4+li*.6,t+d,x+w+li,t,x+w,b-d,x+w-4,b],"j",function(){PX.lv(.9);return 0},{on:1,ink:"j",nocast:1});s.poly([x-w+li,t+d,x-w+4+li,t,x+w+li,t,x+w-4+li,t+d],"j",function(){PX.lv(3.4);return 3},{on:1,ink:"j",nocast:1});
 /* fruta (o huevo) que flota adentro y llega tarde */var fy=(t+b)/2+1.6+(q2[2]-q[2])*.35;s.ell(x+3,fy+2.4,2.2,2,oro?"y":"f",sph(x+2,fy+1.4,2.6,2.4,.2),{on:1,nocast:1});s.dots([x-5,fy+3,x-6,fy+3],"j",4,1);s.dot(x-w+3+li,t+d+2,"j",4,1);s.dot(x-w+3+li,t+d+3,"j",4,1);
 var ey=Math.round(t+d+(T?2.4:3.2)),e=T?4:3,xl=Math.round(x-6+li),xr=Math.round(x-.6+li);s.rect(xl,ey,3,e,K,null,FX);s.rect(xr,ey,3,e,K,null,FX);s.rect(xl,ey,1,1,W,null,FX);s.rect(xr,ey,1,1,W,null,FX);if(T){s.rect(xl+1,ey+2,1,1,"#ff4a5a",null,FX);s.rect(xr+1,ey+2,1,1,"#ff4a5a",null,FX);s.rect(xl+2,ey+e+1,3,2,K,null,FX)}else s.rect(xl+2,ey+e+1,2,1,K,null,FX)}}
pon("gelcubo",{m:"gel",pal:{j:"#2fc498",f:"#e85a7a"},tx:{j:"gel",f:"x"}},cubo(0));
pon("gelrompope",{m:"gel",pal:{j:"#f0b83a",y:"#fff0c0"},tx:{j:"gel",y:"x"}},cubo(1));
/* ---------- piñatas colgadas ---------- */
function pin(ro){return function(s,u,T,go,f){var a0=T?(f%2?.1:-.1):S(u)*.2,x=22,y=23+(T?0:Math.abs(S(u))*-.8),i,a,k;
 s.cap(x,0,x+a0*6,y-10,.7,"#c8c0dc",2,{nol:1});
 for(i=0;i<5;i++){a=-Math.PI/2+i*TAU/5+a0;var tx=x+Math.cos(a)*17.4,ty=y+Math.sin(a)*17.4;/* listones que llegan tarde */var lg=T?0:-C(u)*2.4;for(k=0;k<3;k++)s.cap(tx,ty,tx+Math.cos(a)*3+lg+(k-1)*2,ty+Math.sin(a)*3+3.4+k*.4,.6,["w","b","c"][k],3,{ink:"li",nol:1});
  s.poly([x+Math.cos(a-.6)*9,y+Math.sin(a-.6)*9,tx,ty,x+Math.cos(a+.6)*9,y+Math.sin(a+.6)*9],i%2?"b":"a",sph(x-6,y-7,26,26,.4),{ink:"p"+i%2});
  for(k=0;k<3;k++){var r=9.5+k*2.7,hw=(3-k)*1.35;s.cap(x+Math.cos(a)*r-Math.sin(a)*hw,y+Math.sin(a)*r+Math.cos(a)*hw,x+Math.cos(a)*r+Math.sin(a)*hw,y+Math.sin(a)*r-Math.cos(a)*hw,.55,k%2?"w":"c",3,{on:1,nocast:1})}}
 s.ell(x,y,10,10,"c",sph(x-3,y-4,13.4,13.4,.42),{ink:"ce",tx:"x"});for(i=0;i<3;i++)s.cap(x-9+i,y-5+i*5+a0*3,x+9-i,y-5+i*5-a0*3,.6,i%2?"b":"a",2,{on:1,nocast:1});
 var ex=Math.round(x-6+a0*5),ey=Math.round(y-4),bl=!T&&f===4;if(bl){s.rect(ex,ey+2,4,1,K,null,FX);s.rect(ex+8,ey+2,4,1,K,null,FX)}else{s.rect(ex,ey,4,T?6:5,K,null,FX);s.rect(ex+8,ey,4,T?6:5,K,null,FX);s.rect(ex,ey,2,2,W,null,FX);s.rect(ex+8,ey,2,2,W,null,FX);if(ro||T){s.rect(ex+2,ey+3,1,1,"#ff4a5a",null,FX);s.rect(ex+10,ey+3,1,1,"#ff4a5a",null,FX)}}
 if(T){s.rect(ex+3,ey+8,6,4,K,null,FX);s.rect(ex+4,ey+10,4,2,"#ff7a90",null,FX)}else{s.rect(ex+3,ey+7,1,1,K,null,FX);s.rect(ex+4,ey+8,4,1,K,null,FX);s.rect(ex+8,ey+7,1,1,K,null,FX)}
 if(ro){/* mecha encendida */s.cap(x+7,y-8,x+12,y-14,.8,"#c8c0dc",2,{ink:"me"});var sx=x+12+(f%2),sy=y-15-(f%3===0?1:0);s.rect(sx,sy,2,2,"#fff0a0",null,FX);s.rect(sx-1,sy,1,1,"#ff8a2a",null,FX);s.rect(sx+2,sy+1,1,1,"#ff8a2a",null,FX);s.rect(sx,sy-1,1,1,"#ff8a2a",null,FX)}}}
pon("pestrella",{m:"con",pal:{a:"#e85aa8",b:"#3ac0d8",c:"#ffc62e",w:"#f4ecf4"},tx:{a:"papel",b:"papel",c:"papel",w:"x"}},pin(0));
pon("pcuetes",{m:"con",pal:{a:"#d8404e",b:"#f08a3a",c:"#ffd23c",w:"#fff4dc"},tx:{a:"papel",b:"papel",c:"papel",w:"x"}},pin(1));
/* ---------- notita desafinada: brinca al ritmo y su banderín ondea ---------- */
pon("notita",{m:"fan",pal:{o:"#f0b43a",r:"#e8683a"},tx:{o:"oro",r:"tela"}},function(s,u,T,go,f){var b=T?-1:-Math.abs(S(u*.5))*2.4+1,li=T?(f%2?1:-1)*.6:S(u)*1.2,sq=T?.9:1+.12*S(u+.25),x=5.4,y=14.4+b,w1=S(u+.1)*1.3,w2=S(u-.15)*1.6;
 s.poly([x+3+li,y-11,x+6.4+li,y-9.4+w1*.4,x+9+li*.6,y-6.6+w1,x+8+li*.4,y-2.6+w2,x+6.6,y-5.4+w1*.6,x+3+li*.6,y-6.6],"r",sph(x+4,y-10,7,8,.2),{ink:"b"});
 s.cap(x+3.2,y-1,x+3.2+li,y-11,1,"o",3,{ink:"p"});s.ell(x,y,4.6/sq,3.8*sq,"o",sph(x-1.6,y-1.8,5.2,4.6,.18),{ink:"c"});
 var ey=Math.round(y-1.6);if(!T&&f===5){s.rect(x-2,ey+1,2,1,K,null,FX);s.rect(x+1,ey+1,2,1,K,null,FX)}else{s.rect(x-2,ey,1,2,K,null,FX);s.rect(x+1,ey,1,2,K,null,FX);if(T){s.rect(x-3,ey-1,2,1,K,null,FX);s.rect(x+1,ey-1,2,1,K,null,FX)}}s.rect(x-1,ey+(T?2:3),T?2:1,T?2:1,K,null,FX);
 s.cap(x-2,y+3.4*sq,x-2+(T?0:C(u)*1),17.6,.6,"r",1);s.cap(x+1.6,y+3.4*sq,x+1.6-(T?0:C(u)*1),17.6,.6,"r",1)});
/* ---------- cajita frágil: corre con las tapas abiertas ---------- */
pon("cajita",{m:"pap",pal:{c:"#c08848",t:"#ecd8a8",r:"#d8404e",p:"#6a4630"},tx:{c:"papel",t:"x",r:"x",p:"x"}},function(s,u,T,go,f){var b=T?1:-Math.abs(S(u))*1.8,li=T?-1:S(u)*.5,y=4.4+b,op=T?3.2:1.4+Math.abs(C(u))*2.2;
 [[6,0],[13,.5]].forEach(function(q){var a=T?0:C(u+q[1])*2.6,l=T?0:Math.max(0,-S(u+q[1]))*2.2;s.cap(q[0],y+11,q[0]+a,17-l,1.1,"p",2,{ink:"l"});s.rect(Math.round(q[0]+a-.6),Math.round(16.8-l),3,1.6,"p",1,{ink:"l"})});
 s.poly([3+li,y,16+li,y,16,y+11.6,3,y+11.6],"c",function(a){var k=a<5?3:a>13?1:2;PX.lv(k+.4);return k},{ink:"c"});s.rect(8.2+li*.6,y,2.6,11.6,"t",3,{on:1,nocast:1});s.rect(3,y+8.6,13,1.6,"r",2,{on:1,nocast:1});
 s.poly([3+li,y+.4,8.6+li,y+.4,6.4+li,y-op,.6+li,y-op+1.2],"c",3,{ink:"t1"});s.poly([10.4+li,y+.4,16+li,y+.4,18.6+li,y-op+1.4,12.8+li,y-op],"c",2,{ink:"t2"});
 var ey=Math.round(y+3);s.rect(5,ey,2,T?4:3,K,null,FX);s.rect(12,ey,2,T?4:3,K,null,FX);s.rect(5,ey,1,1,W,null,FX);s.rect(12,ey,1,1,W,null,FX);s.rect(4,ey-1,3,1,K,null,FX);s.rect(12,ey-1,3,1,K,null,FX);if(T){s.rect(7,ey+4,5,2,K,null,FX);s.rect(8,ey+4,1,1,W,null,FX);s.rect(10,ey+4,1,1,W,null,FX)}else s.rect(8,ey+4,3,1,K,null,FX)});
/* la gente chica de los jefes, al mismo tamaño que los demás bugs */
["conito","dulcito","archivito","canastilla","velita","calaquita","rudito","kilito","lirio","charal","abanderado","serpentin","enfermerobot","foquito","memorin","ojito","tuerquita","brasita","palomito","teporingo"].forEach(function(id){if(E[id])E[id].esc=1.5});["satelitin","popupcito"].forEach(function(id){if(E[id])E[id].esc=1.25});
})(N);
