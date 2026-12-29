/* NEONIA · ARTE DE LAS REGLAS DEL LUGAR: los objetos con los que cada zona juega contigo.
   Mismo pincel que las cosas del mundo: luz de arriba a la izquierda, tres planos, tinta alrededor. Todo se pinta una vez y se guarda. */
(function(N){"use strict";
if(typeof PX==="undefined")return;
var A=N.RGA={},C={},M=Math,TAU=M.PI*2,sph=PX.sph,cyl=PX.cyl,F=M.floor,sn=M.sin,cs=M.cos;
function pz(k,w,h,pal,tx,fn,op){if(C[k])return C[k];var s=new PX.S(w,h,pal);if(tx)s.tx=tx;fn(s);return C[k]=s.render(op||{})}
function des(y0,y1){return function(x,y){return y<y0?3:y>y1?1:2}}
function lado(x0,x1){return function(x){return x<x0?3:x>x1?1:2}}

/* ---------- BARRIO: el bache con hambre. 0-2 se abre · 3 espera · 4 parpadea · 5 mastica · 6 lleno ---------- */
A.bache=function(f){return pz("bache"+f,78,50,{a:"#8a83a6",t:"#6a4650",n:"#120a1e",b:"#ff5a8a",y:"#ffcf3a",w:"#fff6e8",g:"#4a4464"},null,function(s){
 var k=[.34,.62,.86,1,1,1,1][f],cx=39,cy=26,rx=28*k,ry=14*k,n=11,i,a,b,c,e,d;
 for(i=0;i<n;i++){a=i/n*TAU+.24;b=a+TAU/n*.84;c=(a+b)/2;e=1.24+((i*7)%5)*.045;d=sn(c)<-.25?3:cs(c)<-.2?2.4:sn(c)>.4?1.2:1.7;
  s.poly([cx+cs(a)*rx*.96,cy+sn(a)*ry*.96,cx+cs(a)*rx*e,cy+sn(a)*ry*e-2*k,cx+cs(c)*rx*(e+.09),cy+sn(c)*ry*(e+.14)-3*k,cx+cs(b)*rx*e,cy+sn(b)*ry*e-1.4*k,cx+cs(b)*rx*.96,cy+sn(b)*ry*.96],"a",d)}
 s.ell(cx,cy,rx,ry,"t",function(x,y){return y<cy-ry*.5?1:2});for(i=0;i<5;i++)s.ell(cx-rx*.6+i*rx*.3,cy-ry*(.62-(i%2)*.1),2.2*k,1.5*k,"g",i%2?3:2);
 s.ell(cx,cy+ry*.24,rx*.93,ry*.76,"n",2);
 if(f<3)return;
 if(f===6){[-9,9].forEach(function(x){s.cap(cx+x-3.4,cy+4,cx+x,cy+.6,1.1,"y",3);s.cap(cx+x,cy+.6,cx+x+3.4,cy+4,1.1,"y",3)});s.ell(cx-16,cy+6,3,1.8,"b",2);s.ell(cx+16,cy+6,3,1.8,"b",2);s.ell(cx,cy+7.4,4.4,2.2,"b",2);return}
 var h=f===4?1:f===5?2.4:4.4;[-9,9].forEach(function(x){s.ell(cx+x,cy+1,5,h,"y",f===4?1:3);if(f!==4){s.ell(cx+x+(f===5?0:1),cy+1.4,1.9,M.min(3,h),"n",2);s.dot(cx+x,cy-(f===5?0:1),"#ffffff")}});
 if(f===5){s.ell(cx,cy+8.4,8,3.4,"b",1);s.ell(cx,cy+9.6,5,1.8,"b",3)}else{s.poly([cx-7,cy+6.4,cx+7,cy+6.4,cx+5,cy+8.6,cx-5,cy+8.6],"w",3);for(i=-2;i<3;i++)s.rect(cx+i*2.8-.5,cy+6.4,1,2.4,"n",2)}
 })};

/* ---------- TIANGUIS: toldos que cuelgan de un mecate ---------- */
var TC=[["#ff3d6e","#fff0d8"],["#22b4e6","#fff0d8"],["#ffb02e","#8a3ad8"],["#25c47a","#fff0d8"]];A.TC=TC;
A.toldo=function(v){v%=4;return pz("toldo"+v,136,98,{a:TC[v][0],b:TC[v][1],m:"#8a5a34"},{a:"tela",b:"tela"},function(s){
 var n=8,x0=22,x1=114,X0=5,X1=131,y0=7,y1=66,i;function sg(t){return sn(t*M.PI)*6}
 for(i=0;i<n;i++){var p=i/n,q=(i+1)/n,m=i%2?"b":"a";s.poly([x0+(x1-x0)*p,y0+sg(p),x0+(x1-x0)*q,y0+sg(q),X0+(X1-X0)*q,y1+sg(q)*.7,X0+(X1-X0)*p,y1+sg(p)*.7],m,function(x,y){return y<y0+12?3:y>y1-10?1.3:x>104?1.6:2.3})}
 for(i=0;i<n;i++){var c=X0+(X1-X0)*(i+.5)/n,y=y1+sg((i+.5)/n)*.7;s.poly([c-7.9,y-2,c+7.9,y-2,c+7.4,y+7,c+3,y+13,c-3,y+13,c-7.4,y+7],i%2?"b":"a",(function(c){return function(x){return x<c-2?2.2:1.2}})(c))}
 s.rect(20,4,96,5,"m",3)})};
A.lona=function(v,f){v%=4;return pz("lona"+v+"_"+f,140,80,{a:TC[v][0],b:TC[v][1]},{a:"tela",b:"tela"},function(s){
 var i,j;function dentro(x,y){var a=(x-70)/65,b=(y-43)/31,r=M.sqrt(a*a+b*b),t=M.atan2(b,a);return r<.93+.055*sn(t*9+v*2)}
 function raya(i){return function(x,y){var q=x+sn(y*.16+v)*3;return q>=2+i*17&&q<19+i*17&&dentro(x,y)}}
 for(i=0;i<9;i++)s.rect(-4,6,150,74,i%2?"b":"a",function(x,y){return y<22?2.7:y>60?1.1:2},{clip:raya(i)});
 [[36,32,15,12],[66,25,14,11],[98,33,16,12],[50,53,14,11],[84,55,15,11],[114,50,10,8]].forEach(function(b,k){var up=(k+f)%2?-2:1;for(j=0;j<9;j++)s.ell(b[0],b[1]+up,b[2],b[3],j%2?"b":"a",sph(b[0]-4,b[1]+up-4,b[2]*1.1,b[3]*1.1,.12),{clip:raya(j)})})})};
A.mecate=function(on){return pz("mec"+(on?1:0),38,66,{m:"#a06a3c",r:"#ecd0a0",k:"#ff3d4d",w:"#fff4e0",g:"#6a5f8a"},{m:"madera"},function(s){var i;
 s.ell(17,60,11,4.4,"g",des(59,62));s.rect(13.6,8,7,52,"m",cyl(17,4.4,8,60));s.ell(17,8,5,3.4,"m",3);for(i=0;i<5;i++)s.cap(12.4,30+i*3.2,21.6,28+i*3.2,1.7,"r",i%2?2:3);
 if(!on){s.cap(21,30,29,40,1.3,"r",3);s.cap(29,40,30,48,1.3,"r",2);s.ell(30,51,3.8,4,"k",sph(29,50,5,5,.2));s.cap(30,54,30,59,1.7,"k",1)}else{s.cap(20,30,8,46,1.3,"r",2);s.cap(8,46,13,55,1.3,"r",2);s.cap(13,55,21,57,1.3,"r",1)}
 s.rect(5,12,24,14,"w",function(x,y){return y<14?3.6:x>25?1.4:2.6});s.rect(15,14,4,6,"k",2);s.poly([17,25,10,18.6,24,18.6],"k",2)})};

/* ---------- AZOTEAS: el papalote ---------- */
A.papalote=function(f){return pz("pap"+f,42,48,{a:"#ff4f9a",b:"#22c8ea",y:"#ffd23c",v:"#8a4ae8",m:"#5a3428",k:"#1a1030"},null,function(s){
 s.poly([21,2,3,19,21,19],"a",3);s.poly([21,2,39,19,21,19],"y",2.4);s.poly([3,19,21,46,21,19],"b",2.2);s.poly([39,19,21,46,21,19],"v",1.6);s.cap(21,3,21,45,.8,"m",2);s.cap(4,19,38,19,.8,"m",3);
 var h=f?1:3;s.ell(15,17-(f?0:1),2,h,"k",2);s.ell(27,17-(f?0:1),2,h,"k",2);s.cap(15,25,21,28,1,"k",2);s.cap(21,28,27,25,1,"k",2);s.dot(14,15,"#ffffff");s.dot(26,15,"#ffffff");s.ell(10,22,2,1.2,"#ff9ac4",3);s.ell(32,22,2,1.2,"#ff9ac4",3)})};
A.mono=function(v){return pz("mono"+v,12,8,{a:["#ff4f9a","#22c8ea","#ffd23c"][v%3]},null,function(s){s.poly([6,4,1,1,1,7],"a",3);s.poly([6,4,11,1,11,7],"a",1);s.ell(6,4,1.6,1.8,"a",3)})};

/* ---------- METRO: el timbre del andén ---------- */
A.timbre=function(on){return pz("tim"+(on?1:0),40,72,{m:"#aeb6d4",k:"#2e2a4a",v:on?"#3dff7a":"#5a5a6a",o:"#ff8a1f",r:"#ff3d4d",w:"#fff6e8"},{m:"metal"},function(s){
 s.ell(20,67,12,4,"k",des(66,69));s.rect(17,30,6,37,"m",cyl(20,3.6,30,67));s.rect(6,20,28,22,"o",function(x,y){return y<23?3.6:x>30?1:x<9?3:2});s.rect(9,23,22,16,"k",1.6);s.ell(20,31,7,6.4,"r",on?sph(18,29,8,7,.25):1);s.ell(18,28.6,2.6,1.8,"w",on?4:2);
 s.ell(20,11,9,8,"m",sph(17,8,10,9,.15));s.rect(10,14,20,4,"m",function(x){return x<14?3:x>26?1:2});s.ell(20,3.4,2.4,2.4,"v",3.4);s.ell(20,19.4,2.4,1.8,"k",2)})};

/* ---------- NUBE: el cursor que corta y pega ---------- */
A.cursor=function(f){return pz("cur"+f,46,58,{w:"#fffffe",v:"#7a4af0",k:"#2a1a5a",c:"#2cf5ff"},null,function(s){
 var P=[7,4,7,41,15,33,22,49,30,45,23,30,35,30],Q=P.map(function(q,i){return q+(i%2?4:4)});s.poly(Q,"v",function(x,y){return x>26?1:2});s.poly(P,"w",function(x,y){return x+y<26?4:x-y>-2?2.2:3});if(f){s.cap(1,1,4,4,1,"c",3);s.cap(16,1,13,5,1,"c",3);s.cap(1,14,4,12,1,"c",3)}})};
A.portapapeles=function(f){return pz("porta"+f,50,54,{t:"#c47a3a",w:"#f4f0ff",m:"#b8c0dc",k:"#1a1030",y:"#ffd23c",l:"#9aa0d8"},{t:"madera"},function(s){var i;
 s.rect(6,8,38,42,"t",function(x,y){return y<11?3:x>40?1:2});s.rect(10,14,30,32,"w",function(x,y){return y<16?4:x>37?2:3});s.rect(16,4,18,9,"m",function(x,y){return y<6?3.6:x>31?1.2:2.4});s.ell(25,5,3,2.6,"k",2);for(i=0;i<3;i++)s.rect(14,19+i*3,22-(i%2)*6,1,"l",2);
 s.rect(12,29,26,15,"k",1.6);[[16,34],[27,37]].forEach(function(q,j){var y=q[1]+((f+j)%2);s.ell(q[0],y,3,3.4,"y",4);s.ell(q[0]+7,y,3,3.4,"y",4);s.rect(q[0]-.2,y-1,2,3,"k",2);s.rect(q[0]+6.8,y-1,2,3,"k",2)})})};

/* ---------- FERIA: cuatro juegos que se pagan con boletos ---------- */
A.boleto=function(f){return pz("bol"+f,20,14,{a:"#ff4f8a",b:"#ffd23c",w:"#fff6e8"},null,function(s){var k=[1,.7,.25,.7][f],c=10,h=8*k;s.rect(c-h,2,h*2,10,"a",function(x,y){return y<4?3:x>c+h-2?1:2});if(k>.5){s.rect(c-h+2,4,h*2-4,6,"b",3);s.poly([c,4,c+1.2,6.4,c+3.4*k,6.6,c+1.6,8,c+2.2*k,10.2,c,9,c-2.2*k,10.2,c-1.6,8,c-3.4*k,6.6,c-1.2,6.4],"a",1.6)}s.del(c-h,7);s.del(c+h-1,7)})};
function puesto(s,on,c1,c2){var i;s.ell(46,80,38,6,"#3a2f5a",2);s.rect(12,52,68,27,"m",function(x,y){return y<56?3:x>68?1:2});s.rect(8,48,76,6,"p",function(x,y){return y<50?3.6:2});for(i=0;i<9;i++)s.ell(14+i*8,57,1.7,1.7,i%2===(on?0:1)?"#fff2a8":"#a8762a",3,{fx:1});
 s.rect(12,22,5,28,"p",lado(14,16));s.rect(75,22,5,28,"p",lado(76,78));s.rect(17,24,58,25,"n",2);for(i=0;i<7;i++)s.poly([10+i*10.3,10,20.3+i*10.3,10,20.3+i*10.3,21,15.1+i*10.3,27,10+i*10.3,21],i%2?c2:c1,function(x,y){return y<14?3:y>21?1.2:2.2});s.rect(8,6,76,6,c1,function(x,y){return y<8?3.6:2.2})}
A.juego=function(k,on){return pz("jue"+k+(on?1:0),92,90,{m:"#9a5a34",p:"#ffcf5a",n:"#1c1036",a:["#ff3d6e","#22b4e6","#7a3ae0","#ff8a1f"][k],b:"#fff0d8",w:"#fffffe",k:"#1a1030",r:"#ff3d4d",v:"#3dff9a",c:"#7ae8ff",y:"#ffd23c",g:"#a8a0c8"},{m:"madera"},function(s){puesto(s,on,"a","b");var i;
 if(k===0){/* martillo */s.cap(34,48,54,30,2.2,"m",3);s.poly([48,22,64,34,58,42,42,30],"r",function(x,y){return x+y<82?3.4:x+y>94?1:2});s.poly([48,22,51,24.4,45,32.4,42,30],"y",3);s.poly([61,31.8,64,34,58,42,55,39.8],"y",2);[[26,34],[68,46],[30,42]].forEach(function(q){s.cap(q[0]-3,q[1],q[0]+3,q[1],.8,"w",4);s.cap(q[0],q[1]-3,q[0],q[1]+3,.8,"w",4)})}
 else if(k===1){/* tazas */s.ell(46,46,17,4,"g",2);s.poly([31,32,61,32,56,46,36,46],"c",function(x){return x<38?3.6:x>54?1:2.2});s.ell(46,32,15,4.4,"w",4);s.ell(46,32.4,12,3,"k",2);s.cap(61,34,67,37,1.8,"c",2);s.cap(67,37,59,42,1.8,"c",1);[-6,0,6].forEach(function(x,j){s.ell(46+x,40,2,2,["y","r","y"][j],3)});s.cap(24,30,30,27,.9,"y",3);s.cap(68,28,72,32,.9,"y",3)}
 else if(k===2){/* susto */s.poly([30,49,30,34,36,27,46,25,56,27,62,34,62,49,56,45,51,49,46,45,41,49,36,45],"w",function(x,y){return x<38?4:x>55?2:3});s.ell(39,35,4,5,"k",2);s.ell(53,35,4,5,"k",2);s.ell(46,43,5,3.4,"r",1);s.dot(38,33,"#7ae8ff");s.dot(52,33,"#7ae8ff");s.cap(24,44,30,39,2,"w",3);s.cap(68,44,62,39,2,"w",2)}
 else{/* tiro */s.ell(60,37,10,10,"r",sph(57,34,12,12,.1));s.ell(60,37,7,7,"w",3);s.ell(60,37,4,4,"r",2);s.ell(31,41,8.4,6,"y",sph(28,38,9,7,.15));s.ell(38,33,5,4.8,"y",3);s.poly([42,32,47,34,42,36],"r",3);s.ell(39,32,1.2,1.6,"k",2);s.ell(29,40,4,2.8,"a",3)}})};
A.martillo=function(f){return pz("mar"+f,72,92,{m:"#a06a3c",r:"#ff3d5a",y:"#ffd23c",w:"#fff6e8"},{m:"madera"},function(s){if(f){/* golpe */s.rect(32,4,8,52,"m",cyl(36,5,4,56));s.rect(8,52,56,30,"r",cyl(36,30,52,82));s.rect(8,52,56,5,"y",3.4);s.rect(8,77,56,5,"y",1.6);s.poly([36,58,39,65,46,65,40.5,69.4,42.6,76,36,72,29.4,76,31.5,69.4,26,65,33,65],"w",3)}
 else{s.cap(10,86,36,40,4,"m",3);s.poly([22,14,58,34,46,56,10,36],"r",function(x,y){return x*.5-y<-14?1.2:x*.5-y>-2?3.2:2.2});s.poly([22,14,28,17.4,16,39.4,10,36],"y",3);s.poly([52,30.6,58,34,46,56,40,52.6],"y",1.8)}})};
A.taza=function(f){return pz("taz"+f,58,34,{c:["#7ae8ff","#ff8ac0","#ffd76a","#8affc0"][0],w:"#fffffe",y:"#ffd23c",r:"#ff4f8a",g:"#8a80b8"},null,function(s){s.ell(29,29,24,4,"g",des(28,30));s.poly([6,6,52,6,45,27,37,30,21,30,13,27],"c",function(x,y){return x<16?3.6:x>42?1:2.3});s.ell(29,6,23,3.6,"w",4);s.ell(29,6.6,19,2.4,"g",1);for(var i=0;i<4;i++){var x=(i*13+f*3.3)%52+3;if(x>9&&x<49)s.ell(x,17,3,3.4,i%2?"y":"r",x<18?3.4:x>38?1.6:2.4)}var a=f/4*TAU,hx=29+cs(a)*27;if(sn(a)>-.3){s.cap(hx,11,hx+cs(a)*3,16,2,"c",2);s.cap(hx+cs(a)*3,16,hx-cs(a)*3,21,2,"c",1)}})};
A.patin=function(f){return pz("pat"+f,18,16,{y:"#ffd23c",o:"#ff7a2a",k:"#1a1030"},null,function(s){s.ell(8,10,6.4,4.4,"y",sph(6,8,7,5,.15));s.ell(12,5,3.6,3.4,"y",3);s.poly([15,4,18,5.4,15,7],"o",3);s.dot(13,4,"#1a1030");s.poly([4,9,f?1:2,f?4:12,8,8],"y",1.6)})};

/* ---------- PANTEÓN: tumbas con velas y las ánimas que las habitan ---------- */
A.tumba=function(v,on){v%=3;return pz("tum"+v+(on?1:0),60,70,{p:["#9a94c4","#b48a9a","#7aa0a8"][v],o:"#ff9a1f",f:"#ffc62e",w:"#fff0d8",k:"#2a1e44",r:"#ff4f8a",c:"#2cd8f0",h:"#3a8a4a"},{p:"piedra"},function(s){var i;
 s.poly([6,60,54,60,58,67,2,67],"p",function(x,y){return y<62?3:1.4});if(v===0){s.poly([14,60,14,24,20,13,30,8,40,13,46,24,46,60],"p",function(x,y){return x<19?3:x>40?1.2:2.2})}else if(v===1){s.poly([12,60,12,28,30,12,48,28,48,60],"p",function(x,y){return x<18?3:x>42?1.2:2.2});s.poly([7,30,30,8,53,30,49,33,30,15,11,33],"p",3.4)}else{s.rect(13,20,34,40,"p",lado(18,41));s.poly([9,21,30,10,51,21,51,25,9,25],"p",3)}
 s.ell(30,31,8.4,8,"w",on?sph(27,28,10,9,.2):1.6);s.ell(26.6,30.6,2.4,2.8,on?"f":"k",on?4:2);s.ell(33.4,30.6,2.4,2.8,on?"f":"k",on?4:2);s.poly([30,33,28.8,35.4,31.2,35.4],"k",2);s.cap(26.4,37.4,33.6,37.4,.7,"k",2);s.ell(30,24.8,1.6,1.4,"r",3);s.dot(24,35,"#ff4f8a");s.dot(35,35,"#ff4f8a");
 for(i=0;i<5;i++)s.poly([15+i*6,42,21+i*6,42,21+i*6,48,18+i*6,46.4,15+i*6,48],["r","c","f","r","c"][i],i<2?3:2);
 [[10,61],[17,63],[24,62],[36,62],[43,63],[50,61]].forEach(function(q,j){s.ell(q[0],q[1],4,3.4,j%2?"o":"f",sph(q[0]-1,q[1]-1.4,4.6,4,.15));s.dot(q[0],q[1]-1,"#d8501a")});s.ell(30,64,3,2,"h",2);
 [[7,52],[53,52]].forEach(function(q){s.rect(q[0]-2.4,q[1],5,10,"w",function(x){return x<q[0]-1?4:x>q[0]+1?2:3});s.rect(q[0]-.4,q[1]-2,1,2,"k",2)})})};
A.anima=function(v,f){v%=4;return pz("ani"+v+"_"+f,34,42,{g:["#8af0ff","#ffc0f0","#c8ffb0","#ffe2a0"][v],w:"#fffffe",k:"#241a4a",h:["#e8a83a","#8a3ad8","#e84a6a","#5a4a8a"][v],r:"#ff7ab0"},null,function(s){var d=f%2?1:-1,y=f%2;
 s.poly([8,18+y,26,18+y,27,30,24+d,40,20,34,17+d,41,13,34,9+d,39,7,30],"g",function(x,yy){return yy>34?1.8:x<13?4:x>24?2:3});s.ell(17,16+y,9.4,8.6,"g",function(x,yy){return x+yy<24+y?4:x>23?2.2:3});
 s.ell(13.4,16+y,2,2.6,"k",2);s.ell(20.6,16+y,2,2.6,"k",2);s.dot(13,15+y,"#ffffff");s.dot(20,15+y,"#ffffff");s.ell(10,20+y,1.8,1.1,"r",3);s.ell(24,20+y,1.8,1.1,"r",3);s.cap(15.4,21.4+y,18.6,21.4+y,.8,"k",2);
 if(v===0){s.ell(17,8.6+y,14,3,"h",des(8+y,10+y));s.poly([11,8+y,13,1.6+y,21,1.6+y,23,8+y],"h",lado(14,20));s.rect(11.6,6+y,10.8,1.6,"r",2);s.cap(14,19.6+y,17,18.8+y,.9,"w",3);s.cap(17,18.8+y,20,19.6+y,.9,"w",3)}
 else if(v===1){s.poly([5,20+y,7,9+y,17,4+y,27,9+y,29,20+y,25,14+y,17,9+y,9,14+y],"h",function(x){return x<12?3.4:x>22?1.4:2.4});s.poly([7,24+y,27,24+y,24,31+y,10,31+y],"h",2)}
 else if(v===2){s.ell(17,7+y,9,4,"w",3);[9,15,21,26].forEach(function(x,i){s.ell(x,8+y-(i%3?2:0),3,2.8,["h","r","h","r"][i],3)})}
 else{s.ell(17,8+y,9,4.6,"h",sph(14,6+y,10,6,.1));s.rect(17,8+y,12,2,"h",1.6);s.cap(8,28,26,22,1.8,"r",3)}},{ol:"#120a2a"})};

/* ---------- ARENA: esquineros, cuerdas y la silla ---------- */
A.esquinero=function(c){return pz("esq"+c,26,62,{m:"#b8c0dc",a:c?"#2a7af0":"#ff3d4d",w:"#fff6e8",k:"#2a2444"},{m:"metal"},function(s){var i;s.ell(13,57,10,4,"k",des(56,59));s.rect(9.6,8,7,49,"m",cyl(13,4.4,8,57));for(i=0;i<3;i++){s.rect(5,13+i*13,16,9,"a",cyl(13,9,13+i*13,22+i*13));s.rect(5,16+i*13,16,2,"w",lado(9,17))}s.ell(13,7,5,4,"a",sph(11,5,6,5,.2))})};
A.silla=function(f){return pz("sil"+f,34,34,{m:"#c8d0e8",a:"#ff8a1f",k:"#2a2444"},null,function(s){var a=f/4*M.PI,c=cs(a),q=sn(a);function P(L){var o=[];for(var i=0;i<L.length;i+=2){var x=L[i]-17,y=L[i+1]-17;o.push(17+x*c-y*q,17+x*q+y*c)}return o}
 var l=P([10,4,8,31]);s.cap(l[0],l[1],l[2],l[3],1.7,"m",3);l=P([24,4,27,31]);s.cap(l[0],l[1],l[2],l[3],1.7,"m",1.6);s.poly(P([9,4,25,4,25,14,9,14]),"a",3);s.poly(P([8,18,26,18,28,24,7,24]),"a",1.8);l=P([9,29,26,29]);s.cap(l[0],l[1],l[2],l[3],1.2,"m",2)})};

/* ---------- TORTILLERÍA: la prensa, el botón y la tortilla gigante ---------- */
A.boton=function(on){return pz("btn"+(on?1:0),40,34,{y:"#ffc62e",k:"#241c3a",r:on?"#3dff7a":"#ff3d4d",m:"#a8b0d0"},null,function(s){var i;s.poly([4,20,36,20,39,30,1,30],"y",function(x,y){return y<22?3.4:2});for(i=0;i<5;i++)s.poly([4+i*7.4,30,8+i*7.4,20.6,11.6+i*7.4,20.6,7.6+i*7.4,30],"k",2);s.ell(20,19,12,5,"m",des(18,21));if(!on)s.rect(11,10,18,9,"r",cyl(20,10,10,19));s.ell(20,on?16:10,9.4,4.4,"r",sph(17,on?14:8,11,6,.2));s.ell(17,on?14.6:8.6,3,1.2,"#fffffe",3)})};
A.tortillon=function(f){return pz("tor"+f,60,42,{t:"#ffe2a0",q:"#d89a4a",k:"#5a3420",r:"#ff8a8a"},null,function(s){s.ell(30,27,27,12.4,"q",2);s.ell(30,24.6,27,12.4,"t",sph(22,18,30,15,.2));[[14,22,4,2],[42,19,5,2.2],[36,31,4,1.8],[20,30,3,1.4],[28,17,3,1.2]].forEach(function(b){s.ell(b[0],b[1],b[2],b[3],"q",2.4)});s.ell(24,24,1.8,f?.8:2.4,"k",2);s.ell(35,24,1.8,f?.8:2.4,"k",2);s.cap(26,28,29.5,29.6,.9,"k",2);s.cap(29.5,29.6,33,28,.9,"k",2);s.ell(20,27,2.4,1.4,"r",3);s.ell(39,27,2.4,1.4,"r",3)})};
A.banda=function(f){return pz("banda"+f,200,44,{m:"#8a92b8",k:"#2e2a48",g:"#4a4670",y:"#ffc62e",l:"#7ae8ff"},null,function(s){var i;[14,100,186].forEach(function(x){s.rect(x-3,30,6,12,"m",lado(x-1,x+1))});s.rect(2,8,196,22,"k",function(x,y){return y<11?3:y>26?1:2});for(i=-1;i<13;i++){var x=i*16+f*4;s.poly([x,12,x+5,12,x+11,19,x+5,26,x,26,x+6,19],"g",3,{clip:function(a){return a>4&&a<196}})}s.rect(0,4,200,5,"m",function(x,y){return y<6?3.6:2});s.rect(0,28,200,6,"m",function(x,y){return y<30?3:1.2});for(i=0;i<8;i++)s.ell(12+i*25,31,1.7,1.7,(i+f)%4===0?"l":"k",3)})};

/* ---------- XOCHIMILCO: los músicos de la trajinera ---------- */
A.musico=function(v,f){v%=3;return pz("mus"+v+"_"+f,34,44,{s:"#c98a5e",n:"#241c44",p:"#ffd23c",h:["#e8a83a","#d84a6a","#5a7ae0"][v],w:"#fff4e0",g:"#b8682a",k:"#120a22",b:"#ff4f8a"},{h:"tela"},function(s){var y=f%2;
 s.rect(12,33,4,9,"n",2);s.rect(18,33,4,9,"n",1);s.poly([9,22+y,25,22+y,24,35,10,35],"n",function(x){return x<13?3:x>21?1:2});s.poly([14,22+y,20,22+y,17,28+y],"w",3);s.poly([13,23+y,21,23+y,17,26+y],"b",3);[25,28,31].forEach(function(q){s.dot(11,q+y,"#ffd23c");s.dot(23,q+y,"#ffd23c")});
 s.ell(17,17+y,6,5.6,"s",sph(15,15+y,7,6,.15));s.cap(14,20+y,20,20+y,1,"k",2);s.cap(13.6,16+y,15.4,16+y,.8,"k",2);s.cap(18.6,16+y,20.4,16+y,.8,"k",2);
 s.ell(17,12+y,15,3.8,"h",des(11.6+y,14+y));s.poly([11,11+y,13,3+y,17,1+y,21,3+y,23,11+y],"h",lado(14,20));s.rect(11.6,9+y,11,1.8,"p",3);
 if(v===0){s.cap(8,34,27,24+y,1.4,"g",3);s.ell(12,32,6.4,5,"g",sph(10,30,7,6,.15));s.ell(13,31.6,2,1.6,"k",2);s.cap(24,26+y,20,30+(f%2)*2,1.8,"n",3);s.ell(19,31+(f%2),1.8,1.6,"s",3)}
 else if(v===1){s.cap(18,21+y,30,17+y,1.5,"p",3);s.poly([28,14+y,33,12+y,33,21+y,28,19+y],"p",3);s.cap(23,26+y,24,20+y,1.8,"n",3);s.ell(24,19+y,1.8,1.6,"s",3)}
 else{s.ell(24,24+y,5,3.4,"g",sph(22,22+y,6,4,.15));s.cap(27,23+y,33,19+y,1,"k",2);s.cap(14+f%2*3,28+y,31,24+y,.8,"w",3);s.cap(10,26+y,15+f%2*3,28+y,1.8,"n",3)}})};
A.nota=function(v){return pz("nota"+v,14,16,{a:["#ffd23c","#ff7ab8","#7ae8ff"][v%3]},null,function(s){s.ell(4,12,3.2,2.6,"a",3);s.cap(6.4,12,6.4,2,1,"a",3);if(v%2){s.ell(11,10,2.6,2.2,"a",2);s.cap(12.6,10,12.6,1.6,1,"a",2);s.cap(6.4,2.4,12.6,1.6,1.2,"a",3)}else s.cap(6.4,2.4,10.6,5.4,1.1,"a",3)})};

/* ---------- ESTADIO: el balón grande (8 vueltas) ---------- */
A.balon=function(f){return pz("balon"+f,44,44,{w:"#fbf7ff",k:"#2a2150",g:"#a89ad8"},null,function(s){s.ell(22,22,20,20,"w",sph(16,15,23,23,.18));
 /* icosaedro que rueda hacia el frente: doce gajos oscuros y las costuras que los unen */var a=f/8*TAU*.5,G=(1+M.sqrt(5))/2,V=[],i,j,n=M.sqrt(1+G*G);[-1,1].forEach(function(p){[-1,1].forEach(function(q){V.push([0,p/n,q*G/n],[p/n,q*G/n,0],[q*G/n,0,p/n])})});
 var P=V.map(function(v){var y=v[1]*cs(a)-v[2]*sn(a),z=v[1]*sn(a)+v[2]*cs(a),x=v[0]*cs(.35)-z*sn(.35);z=v[0]*sn(.35)+z*cs(.35);return[x,y,z]});
 for(i=0;i<12;i++)for(j=i+1;j<12;j++){var A1=P[i],B1=P[j],d=M.hypot(A1[0]-B1[0],A1[1]-B1[1],A1[2]-B1[2]);if(d>1.2||A1[2]+B1[2]<.1)continue;s.cap(22+A1[0]*19,22+A1[1]*19,22+B1[0]*19,22+B1[1]*19,.7,"g",2,{on:1})}
 P.forEach(function(v){if(v[2]<-.05)return;var X=22+v[0]*18.6,Y=22+v[1]*18.6,k=M.max(.25,v[2]),an=M.atan2(v[1],v[0]),q=[];for(var i=0;i<5;i++){var b=i/5*TAU+a,u=cs(b)*6.6*k,w=sn(b)*6.6;q.push(X+cs(an)*u-sn(an)*w,Y+sn(an)*u+cs(an)*w)}s.poly(q,"k",X+Y<38?3:X+Y>54?1:2,{on:1})});s.ell(13,11,3.4,2,"#ffffff",4)})};

/* ---------- PIRÁMIDE: la losa y las cabezas que escupen dardos ---------- */
A.losa=function(on){return pz("losa"+(on?1:0),58,38,{p:"#b89a68",j:"#2ac8a0",o:"#ffe08a",k:"#3a2c3a"},{p:"piedra"},function(s){var y=on?3:0;s.poly([4,14+y,29,4+y,54,14+y,54,24,29,35,4,24],"p",function(x,yy){return yy>24?1:1.6});s.poly([4,14+y,29,4+y,54,14+y,29,25+y],"p",function(x){return x<22?3:2.3});s.poly([14,14+y,29,8+y,44,14+y,29,20.6+y],on?"o":"j",on?4:2);s.poly([21,14+y,29,11+y,37,14+y,29,17.2+y],on?"j":"o",on?1.6:3)})};
A.cabeza=function(on){return pz("cab"+(on?1:0),54,56,{p:"#a88e6a",j:on?"#ff5a3a":"#2ac8a0",k:"#1c1226",w:"#fff0d0",o:"#e8a83a"},{p:"piedra"},function(s){var i;s.poly([8,50,46,50,50,54,4,54],"p",1.2);s.poly([6,18,12,8,30,4,44,9,50,20,50,34,44,50,12,50,6,38],"p",function(x,y){return y<13?3:x<14?2.8:x>42?1.1:2});for(i=0;i<5;i++)s.poly([9+i*8,9-M.abs(i-2)*-1,13+i*8,0+M.abs(i-2)*1.4,17+i*8,9+M.abs(i-2)*1],i%2?"o":"j",i<2?3:2);
 s.ell(19,21,6,5,"k",2);s.ell(37,21,6,5,"k",2);s.ell(19,21,3.8,3,"j",on?4:3);s.ell(37,21,3.8,3,"j",on?4:3);s.cap(12,15,24,17,1.6,"p",3.4);s.cap(44,15,32,17,1.6,"p",3);s.ell(28,28,5,3.4,"p",3);s.ell(28,40,13,7.6,"k",2);[[18,34],[25,33],[32,33],[38,34]].forEach(function(q){s.poly([q[0]-2.4,q[1],q[0]+2.4,q[1],q[0],q[1]+4.4],"w",3)});s.poly([20,47,24,42,28,47],"w",2);s.poly([29,47,33,42,37,47],"w",2)})};
A.dardo=function(){return pz("dardo",28,10,{m:"#e8c878",j:"#7affd8",r:"#ff5a4a"},null,function(s){s.cap(5,5,20,5,1.2,"m",3);s.poly([19,1,28,5,19,9],"j",function(x,y){return y<5?4:2});s.poly([0,1,7,4,7,6,0,9],"r",function(x,y){return y<5?3:1.6})})};

/* ---------- LABORATORIO: el núcleo del cultivo y el anticuerpo ---------- */
A.nucleoDib=function(s,f){var y=f%2,i;for(i=0;i<7;i++){var a=i/7*TAU+f*.12;s.cap(28+cs(a)*15,28+sn(a)*13,28+cs(a)*(23+(i+f)%2*2),28+sn(a)*(20+(i+f)%2*2),2.4,"#2fae5a",cs(a)<0?3:1.6);s.ell(28+cs(a)*(24+(i+f)%2*2),28+sn(a)*(21+(i+f)%2*2),3.2,3,"#8aff6a",3)}
 s.ell(28,28+y*.6,17,15.4-y,"#3fd06a",sph(22,21,20,18,.12));s.ell(28,29,11,9.6,"#1f6a4a",1.6);s.ell(28,29,8.6,7.6,"#c8ff8a",sph(25,26,10,9,.25));s.ell(25,28,1.7,f%4===3?.6:2.4,"#12281e",1);s.ell(31.4,28,1.7,f%4===3?.6:2.4,"#12281e",1);s.cap(26,33,30.6,33,.8,"#12281e",1);s.ell(19,20,3.4,2.2,"#e8ffd8",4)};
A.anticuerpo=function(f){return pz("anti"+f,24,26,{c:"#7af0ff",w:"#fffffe",v:"#3a8af0"},null,function(s){var y=f%2;s.cap(12,24-y,12,13-y,2.4,"c",2);s.cap(12,13-y,4,4-y,2.4,"c",3);s.cap(12,13-y,20,4-y,2.4,"v",3);s.ell(4,4-y,2.6,2.6,"w",4);s.ell(20,4-y,2.6,2.6,"w",3)})};

/* ---------- PLANTA: el borne ---------- */
A.borne=function(on){return pz("borne"+(on?1:0),40,74,{m:"#8a94c0",k:"#2c2848",c:"#e88a3a",b:"#e8f0ff",e:on?"#7affff":"#5a6a9a",y:"#ffd23c"},{m:"metal"},function(s){var i;s.ell(20,69,14,4.4,"k",des(68,71));s.poly([9,69,13,52,27,52,31,69],"m",lado(14,25));for(i=0;i<3;i++)s.poly([11+i*6,66,14+i*6,60,17+i*6,60,14+i*6,66],"y",i<2?3:2);s.rect(17,20,6,33,"k",cyl(20,3.6,20,53));for(i=0;i<4;i++)s.ell(20,24+i*7,8.6-i*.3,3.2,"b",function(x,y){return x<15?4:x>24?1.6:3});s.ell(20,11,8.4,8,"c",sph(17,8,10,9,.2));s.ell(20,11,4,3.8,"e",on?4:2);if(on){s.cap(5,8,9,10,.9,"e",4);s.cap(35,8,31,10,.9,"e",4);s.cap(12,1,14,4,.9,"e",4);s.cap(28,1,26,4,.9,"e",4)}})};
A.todas=function(){var L=[];[0,2,3,4,5,6].forEach(function(f){L.push(["bache"+f,A.bache(f)])});L.push(["toldo",A.toldo(0)],["toldo2",A.toldo(2)],["lona",A.lona(0,0)],["lona2",A.lona(2,1)],["mecate",A.mecate(0)],["mecate1",A.mecate(1)],["papalote",A.papalote(0)],["mono",A.mono(0)],["timbre",A.timbre(1)],["timbre0",A.timbre(0)],["cursor",A.cursor(0)],["cursor1",A.cursor(1)],["porta",A.portapapeles(0)],["boleto",A.boleto(0)],["bol1",A.boleto(1)]);
 [0,1,2,3].forEach(function(k){L.push(["juego"+k,A.juego(k,k%2)])});L.push(["mart0",A.martillo(0)],["mart1",A.martillo(1)],["taza0",A.taza(0)],["taza1",A.taza(1)],["patin",A.patin(0)]);[0,1,2].forEach(function(v){L.push(["tumba"+v,A.tumba(v,v!==1)])});[0,1,2,3].forEach(function(v){L.push(["anima"+v,A.anima(v,v)])});L.push(["esq0",A.esquinero(0)],["esq1",A.esquinero(1)]);[0,1,2,3].forEach(function(f){L.push(["silla"+f,A.silla(f)])});
 L.push(["boton",A.boton(0)],["boton1",A.boton(1)],["tortillon",A.tortillon(0)],["banda",A.banda(0)]);[0,1,2].forEach(function(v){L.push(["musico"+v,A.musico(v,v)])});L.push(["nota",A.nota(0)],["nota1",A.nota(1)]);[0,1,2,3,4,5,6,7].forEach(function(f){L.push(["balon"+f,A.balon(f)])});L.push(["losa",A.losa(0)],["losa1",A.losa(1)],["cabeza",A.cabeza(0)],["cabeza1",A.cabeza(1)],["dardo",A.dardo()],["anti",A.anticuerpo(0)],["borne",A.borne(0)],["borne1",A.borne(1)]);
 L.push(["nucleo",pz("nuDib",56,56,{},null,function(s){A.nucleoDib(s,0)})]);return L};
})(N);
