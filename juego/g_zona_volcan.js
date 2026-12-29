/* p1 */ /* NEONIA · LAS FALDAS DE DON GOYO (Mundo 3 «Las Orillas»)
   El Popocatépetl llevaba mil años tranquilo; la señal de NEONIA se metió por las antenas de monitoreo y lo despertó de malas.
   1 mapa · 2 la regla «Don Goyo respira» · 3 enemigos · 4 minijefe La Dormida · 5 jefe Don Goyo · 6 cinemática · 7 textos
   · El cielo, la ciudad de abajo y la lava van DEBAJO del piso (m.par): el piso trae el hueco recortado con orilla y barranca.
   · La respiración sale del reloj de la partida (R.t), así en equipo todos la ven igual. Solo el anfitrión lastima bugs y crea gente. */
(function(N){"use strict";
if(!N||!N.MAP||!N.BOSS||typeof PX==="undefined"||typeof EN==="undefined")return;
var M=N.MAP,BO=N.BOSS,H=N.H,TAU=Math.PI*2,MA=Math,rd=MA.round,fl=MA.floor,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,K="#0b0818",W=2560,HH=1920,CS=16;
var V=N.VOLCAN={on:1,err:null,ms:{}};
function warn(x){if(!V.err){V.err=String(x&&x.stack||x);console.error("volcan:",V.err)}}
function cl(v,a,b){return v<a?a:v>b?b:v}
function hyp(a,b){return MA.sqrt(a*a+b*b)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
function cv(w,h){return M.cv(w,h)}
function RN(s){s=(s*48271)%2147483647||7;return function(){s=(s*48271)%2147483647;return s/2147483647}}
function ell(g,x,y,rx,ry,c){if(c)g.fillStyle=c;x=rd(x);y=rd(y);var n=MA.max(1,rd(ry));for(var j=-n;j<n;j++){var u=1-(j+.5)*(j+.5)/(ry*ry);if(u<=0)continue;var w=rd(rx*MA.sqrt(u));if(w>0)g.fillRect(x-w,y+j,w*2,1)}}
function rgb(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function U32(h){var c=rgb(h);return(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0}
function mix(a,b,t){return PX.mix(a,b,t)}
/* ruido suave que se repite cada P pixeles: con él se hacen todas las texturas sin costura */
function hs(a,b,s){var h=Math.imul(a,374761393)+Math.imul(b,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function tn(x,y,s,P,sd){var n=P/s,X=fl(x/s),Y=fl(y/s),u=x/s-X,v=y/s-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);var X0=((X%n)+n)%n,Y0=((Y%n)+n)%n,X1=(X0+1)%n,Y1=(Y0+1)%n,a=hs(X0,Y0,sd),b=hs(X1,Y0,sd),c=hs(X0,Y1,sd),d=hs(X1,Y1,sd);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}

/* ======================= 1 · MAPA ======================= */
/* ---------- geografía: todo sale de estas líneas ---------- */
/* ríos de lava: [x,y,medio ancho] */
var RIOS=[[[1310,60,30],[1296,230,28],[1236,390,30],[1186,520,30],[1182,650,34]],
 [[1182,650,32],[1064,790,28],[986,960,30],[1010,1090,28],[1086,1230,30],[1130,1400,28],[1104,1580,30],[1128,1710,30],[1160,1860,32]],
 [[1182,650,32],[1390,742,28],[1600,776,30],[1764,880,30],[1880,1030,30],[2060,1112,28],[2290,1104,30],[2580,1080,32]]];
/* pozas sueltas en el campo de lava */
var POZAS=[[1490,1010,34],[1730,1172,24],[1352,1000,20]];
/* puentes de roca: [x0,y0,x1,y1,medio ancho] siempre abiertos */
var PUENTES=[[1140,452,1310,440,34],[918,880,1108,900,36],[1010,1296,1190,1300,36],[1030,1670,1200,1672,38],[1500,700,1500,840,38],[1780,1000,1910,920,38],[2180,1050,2180,1166,40]];
var CAM=[/* caminos de tierra: polilíneas */[[560,1600],[760,1540],[900,1360],[1010,1296],[1190,1300],[1420,1270],[1640,1360],[1830,1440]],[[560,1600],[430,1420],[470,1240],[560,1060],[700,960],[918,880]],[[560,1060],[470,800],[420,560],[440,360]],[[700,1640],[880,1690],[1030,1670],[1200,1672],[1500,1620],[1830,1560]],[[1108,900],[1300,880],[1500,840],[1500,700],[1560,560],[1640,450]],[[1640,450],[1450,410],[1310,440],[1140,452],[900,420],[440,360]],[[2100,1290],[2180,1166],[2180,1050],[2060,800],[1900,560],[1640,450]]];
/* orillas del cerro: arriba se ve el cielo, abajo y a los lados la ciudad */
function techo(x){return x<930?206+14*MA.sin(x*.013)+9*MA.sin(x*.041+1):x<1010?206-(x-930)*1.2:70}
function fondo(x){return(x<900?1858:x<1040?1858-(x-900)*.6:1774)+14*MA.sin(x*.0092+2)+8*MA.sin(x*.031)}
function izq(y){return 44+12*MA.sin(y*.011)+7*MA.sin(y*.037+2)}
function der(y){return W-46+12*MA.sin(y*.0105+1)+7*MA.sin(y*.033)}
function seg(x,y,a){var bd=1e9;for(var i=0;i+1<a.length;i++){var p=a[i],q=a[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=dx*dx+dy*dy||1,t=((x-p[0])*dx+(y-p[1])*dy)/l;t=t<0?0:t>1?1:t;var ex=p[0]+dx*t-x,ey=p[1]+dy*t-y,d=MA.sqrt(ex*ex+ey*ey)-(p[2]==null?0:p[2]+(q[2]-p[2])*t);if(d<bd)bd=d}return bd}
/* campos a 8 px: distancia a la lava, distancia al vacío, bioma y sombra. Se calculan una sola vez */
var GW=W/8,GH=HH/8,CAMPO=null;
function campo(){if(CAMPO)return CAMPO;var n=(GW+1)*(GH+1),L=new Float32Array(n),Vd=new Float32Array(n),Q=new Uint8Array(GW*GH),B=new Uint8Array(GW*GH),i,j,x,y,k,d;
 for(j=0;j<=GH;j++)for(i=0;i<=GW;i++){x=i*8;y=j*8;k=j*(GW+1)+i;d=1e9;for(var r=0;r<3;r++){var a=RIOS[r];/* solo cerca */d=MA.min(d,seg(x,y,a))}for(r=0;r<POZAS.length;r++)d=MA.min(d,hyp(x-POZAS[r][0],(y-POZAS[r][1])*1.35)-POZAS[r][2]);
  d+=(M.vn(x+900,y+300,34)-.5)*16;for(r=0;r<PUENTES.length;r++){var p=PUENTES[r],e=p[4]-seg(x,y,[[p[0],p[1]],[p[2],p[3]]]);if(e>d)d=e}L[k]=d;
  Vd[k]=MA.min(y-techo(x),fondo(x)-y,x-izq(y),der(y)-x)+(M.vn(x+100,y+700,26)-.5)*12}
 var r0=RN(41),z;
 for(j=0;j<GH;j++)for(i=0;i<GW;i++){x=i*8+4;y=j*8+4;k=j*(GW+1)+i;var n1=M.vn(x+3000,y,90),n2=M.vn(x,y+3000,44),b=0,s=1;
  var sl=(x<1000?390:x<1300?390+(x-1000)*.78:624)+(n1-.5)*150+(n2-.5)*50;
  if(y<sl)b=5;else if(y<sl+110&&n2>.7)b=5;
  else if(hyp((x-430)/390,(y-850)/330)+(n1-.5)*.4<1)b=3;
  else if(x>1230&&y>610&&y<1270&&hyp((x-1700)/560,(y-930)/330)+(n1-.5)*.5<1)b=4;
  if(b===5&&hyp((x-1990)/170,(y-400)/74)+(n2-.5)*.3<1)b=6;
  if(b!==5&&b!==6&&L[k]<30&&L[k]>-40)b=4;
  for(z=0;z<CAM.length;z++)if(b!==6&&seg(x,y,CAM[z])<17+(n2-.5)*14){if(b!==5||n1<.55)b=2;break}
  if(hyp((x-560)/196,(y-1590)/104)+(n2-.5)*.12<1)b=1;
  if(x>1812&&x<2424&&y>1272&&y<1704)b=7;
  if(x>112&&x<400&&y>1236&&y<1344||x>690&&x<930&&y>1752&&y<1822)b=8;
  for(z=0;z<PUENTES.length;z++){var q=PUENTES[z];if(seg(x,y,[[q[0],q[1]],[q[2],q[3]]])<q[4]+6){b=b===5?5:4;break}}
  s=n1*.6+n2*.4;s=s<.38?0:s>.62?2:1;if(L[k]<15)s=3;B[j*GW+i]=b;Q[j*GW+i]=b*4+s}
 return CAMPO={L:L,V:Vd,Q:Q,B:B}}
/* ---------- texturas del suelo: 128×128, cinco tonos por material y cuatro variantes (honda, normal, clara, caliente) ---------- */
var PAL=[["#241d33","#352c47","#483d5a","#5e526b","#7e7084"],["#201a2e","#393048","#524760","#6e6178","#918192"],["#2c1f2a","#463138","#624748","#805e58","#a27e6c"],["#101c20","#1b2c2c","#2a3c36","#3c5140","#586b4a"],["#0c0a17","#1b1728","#2a2438","#40364a","#605060"],["#43507f","#6072a4","#8094c4","#a2b5dc","#c8daf0"],["#1c3a6c","#2c5a90","#4a82b4","#74b0d4","#b4e4f0"],["#1f2136","#32364d","#484d64","#5f657c","#80869e"],["#1d1520","#32242c","#49343a","#624944","#806852"]];
var TXs=null,JX=null,JY=null,WB=null,FAR=null;
function sella(T,n,sd,mn,mx,t){/* piedritas: racimos con filo claro arriba y sombra abajo */var r=RN(sd);for(var i=0;i<n;i++){var x=fl(r()*128),y=fl(r()*128),w=mn+fl(r()*(mx-mn+1)),h=MA.max(2,rd(w*.6));for(var b=0;b<=h;b++)for(var a=0;a<w;a++){if((b===0||b===h-1)&&(a===0||a===w-1))continue;var k=((y+b)&127)*128+((x+a)&127);if(b===h){if(a>0)T[k]=0;continue}T[k]=b===0||a===0&&b<h-1?cl(t+1,0,4):a===w-1||b===h-1?cl(t-1,0,4):t}}}
var TONO=[
 function(x,y){/* ceniza vieja: manchones y olitas de viento */var a=tn(x,y,32,128,3),b=tn(x,y,16,128,4),t=a*.65+b*.35>.63?3:a*.65+b*.35<.36?1:2,o=(y*1.6+9*tn(x,y,32,128,8)+3*MA.sin((x)/128*TAU*2))%16;if(o<1.6&&a>.5&&b>.42)t++;return t},
 function(x,y){/* empedrado: piedra bola acomodada en hileras */var f=fl(y/8),u=(x+(f%2)*5+128)%128,c=fl(u/ (128/13)),w=128/13,a=u-c*w,b=y%8,h=hs(c,f%16,5),r=(a-w/2)*(a-w/2)/(w*w*.25)+(b-3.6)*(b-3.6)/14.5;if(r>.92||b>6.8)return 0;if(b<1.7||a<1.7)return h>.3?4:3;if(b>5||a>w-2.6)return 1;return h>.66?3:h<.2?1:2},
 function(x,y){/* camino pisado */var a=tn(x,y,32,128,13)*.6+tn(x,y,16,128,14)*.4,c=MA.abs(tn(x,y,32,128,15)-.5);return c<.012?1:a>.62?3:a<.37?1:2},
 function(x,y){/* bosque: ocochal, hojitas de pino en racimos inclinados */var a=tn(x,y,32,128,23)*.6+tn(x,y,16,128,24)*.4,t=a>.6?3:a<.4?1:2,c=fl((x+y)/5),d=fl((x-y+256)/3),h=hs(((c%25)+25)%25,d%42,6);if((x+y)%5<3&&(x-y+256)%3===0&&h>.72)t=h>.86?cl(t+1,0,4):cl(t-1,0,4);return t},
 function(x,y){/* basalto: lava que se enfrió en cuerdas */var q=(y+22*tn(x,y,64,128,33)+13*tn(x,y,32,128,34)+5*tn(x,y,16,128,35))%8,a=tn(x,y,32,128,36);if(q<1.1)return 0;if(q<2.3)return a>.42?4:3;return q<5?2:1},
 function(x,y){/* nieve: lomitas apenas marcadas con filo de luna y surcos del viento */var a=tn(x,y,64,128,43)*.45+tn(x,y,32,128,44)*.35+tn(x,y,16,128,45)*.2,o=(y+11*tn(x,y,32,128,46)+4*tn(x,y,16,128,47))%21;if(o<1.2&&a>.52)return 4;if(o>1.2&&o<2.4&&a>.56)return 2;return a<.36?2:3},
 function(x,y){/* hielo: placas y grietas blancas */var a=tn(x,y,32,128,53)*.7+tn(x,y,16,128,54)*.3,c=MA.abs(tn(x,y,64,128,55)-.5),d=MA.abs(tn(x,y,32,128,56)-.5);if(c<.013||d<.012&&a>.45)return 4;return a>.6?3:a<.38?1:2},
 function(x,y){/* concreto en losas de 32 */var u=x&31,v=y&31,a=tn(x,y,32,128,63)*.6+tn(x,y,16,128,64)*.4,h=hs(x>>5,y>>5,7);if(u===0||v===0)return 0;if(u===1||v===1)return 3;if(MA.abs(tn(x,y,32,128,65)-.5)<.01&&h>.4)return 1;return a>.68?3:a<.33?1:2},
 function(x,y){/* milpa: surcos */var v=(y+(3*MA.sin(x/128*TAU))+16)%16,a=tn(x,y,16,128,73);if(v<3)return 0;if(v<5)return 1;if(v<7)return 4;return a>.55?3:2}];
function texturas(){if(TXs)return;var t0=performance.now(),i,x,y,b,k;TXs=[];JX=new Int8Array(16384);JY=new Int8Array(16384);WB=new Float32Array(16384);
 for(y=0;y<128;y++)for(x=0;x<128;x++){k=y*128+x;JX[k]=rd((tn(x,y,16,128,91)-.5)*22);JY[k]=rd((tn(x,y,16,128,92)-.5)*22);WB[k]=(tn(x,y,8,128,93)-.5)*7}
 for(b=0;b<9;b++){var T=new Int8Array(16384),f=TONO[b];for(y=0;y<128;y++)for(x=0;x<128;x++)T[y*128+x]=cl(f(x,y),0,4);
  if(b===0){sella(T,26,17,3,5,3);sella(T,9,18,6,9,3)}if(b===2){sella(T,20,27,3,5,3)}if(b===3)sella(T,7,37,4,6,3);if(b===4)sella(T,5,47,5,8,3);if(b===5){sella(T,3,57,5,8,3)}
  var P=PAL[b],vr=[P.map(function(c){return mix(c,"#0c0828",.22)}),P,P.map(function(c){return mix(c,b===5?"#dce8ff":"#a894a8",.12)}),P.map(function(c,q){return mix(c,["#1a0610","#4a1218","#8a2a1c","#c04a24","#e8803a"][q],b===5?.34:.5)})];
  for(i=0;i<4;i++){var o=new Uint32Array(16384),C=vr[i].map(U32);for(k=0;k<16384;k++)o[k]=C[T[k]];TXs.push(o)}}
 /* barranca: capas de roca hacia abajo, con filo de luna arriba */
 FAR=new Uint32Array(128*46);for(y=0;y<46;y++)for(x=0;x<128;x++){var n=tn(x,y,16,128,95),e=(y+7*n)%11,g=(x+hs(fl(y/11),2,9)*40+6*tn(x,y,8,128,96))%19,c=y<2?"#8a7a92":e<1.4?"#0d0a1a":g<1.2?"#15101f":e<3.4?"#54485e":e<7?"#3a3048":"#281f36";FAR[y*128+x]=U32(mix(c,"#0a0720",cl((y-8)/40,0,.85)))}
 V.ms.tex=rd(performance.now()-t0)}
/* ---------- horneado del piso ---------- */
var LAVF=[U32("#2a1420"),U32("#3c1a22"),U32("#5a2220"),U32("#7c2c1c"),U32("#a83a1c"),U32("#d8541e"),U32("#ff8a2a")];
function piso(g,m){texturas();var t0=performance.now(),C=campo(),b=m&&m.bk0||{rx:0,ry:0,W:W,H:HH},X0=MA.max(0,b.rx&~7),X1=MA.min(W,b.rx+b.W),Y0=MA.max(0,b.ry-48&~7),Y1=MA.min(HH,b.ry+b.H),w=X1-X0,cnt=new Uint8Array(W),tp=new Uint8Array(W),L=C.L,Vd=C.V,Q=C.Q,a=cv(w,240),q=a[1];
 for(var x=0;x<W;x++)tp[x]=2;
 for(var ys=Y0;ys<Y1;ys+=240){var hh=MA.min(240,Y1-ys),id=q.createImageData(w,hh),D=new Uint32Array(id.data.buffer);
  for(var y=ys;y<ys+hh;y++){var gy=y>>3,fy=(y&7)/8,r0=gy*(GW+1),r1=r0+GW+1,ty=(y&127)<<7,o=(y-ys)*w;
   for(var gx=X0>>3;gx<<3<X1;gx++){var a0=L[r0+gx],a1=L[r0+gx+1],a2=L[r1+gx],a3=L[r1+gx+1],v0=Vd[r0+gx],v1=Vd[r0+gx+1],v2=Vd[r1+gx],v3=Vd[r1+gx+1],mnL=MA.min(a0,a1,a2,a3),mxL=MA.max(a0,a1,a2,a3),mnV=MA.min(v0,v1,v2,v3),mxV=MA.max(v0,v1,v2,v3),x0=gx<<3,x1=MA.min(X1,x0+8);
    var F=mxV<-5?2:mnV<5?3:mxL<-5?1:mnL<5?3:0,lA=a0+(a2-a0)*fy,lB=(a1+(a3-a1)*fy-lA)/8,vA=v0+(v2-v0)*fy,vB=(v1+(v3-v1)*fy-vA)/8;
    if(F===0&&gx>2&&gx<GW-3&&gy>2&&gy<GH-3){for(x=x0;x<x1;x++){if(cnt[x])break;var k0=ty|(x&127);if(!D[o+x-X0])D[o+x-X0]=TXs[Q[((y+JY[k0])>>3)*GW+((x+JX[k0])>>3)]][k0]}if(x>=x1)continue;x0=x}
    for(x=x0;x<x1;x++){var k=ty|(x&127),h=F;if(F===3){var wb=WB[k];h=vA+vB*(x-x0)+wb<0?2:lA+lB*(x-x0)+wb*.6<0?1:0}
     var c=cnt[x],p=o+x-X0;
     if(h===0){var qx=(x+JX[k])>>3,qy=(y+JY[k])>>3;qx=qx<0?0:qx>=GW?GW-1:qx;qy=qy<0?0:qy>=GH?GH-1:qy;var Z=Q[qy*GW+qx];if(c){/* filo de la orilla de abajo: agarra la luz */if(c>8){D[p]=TXs[Z][k];if(tp[x]===1){D[p]=LAVF[5];if(y+1<ys+hh)D[p+w]=LAVF[3]}else D[p]=0xff9a8296}else D[p]=TXs[Z][k];cnt[x]=0;tp[x]=0}else if(!D[p])D[p]=TXs[Z][k]}
     else if(h===1){if(!c&&tp[x]!==1)tp[x]=1;if(c<255)cnt[x]=c+1;if(tp[x]===1&&c<9)D[p]=c<1?LAVF[0]:LAVF[MA.min(6,(c>>1)+((x*7+(x>>3)*5)%5===0?2:1))];else D[p]=0}
     else{if(!c&&tp[x]===0)tp[x]=3;if(c<255)cnt[x]=c+1;D[p]=tp[x]===3&&c<46?FAR[c*128+(x&127)]:0}}}}
  q.putImageData(id,0,0);g.drawImage(a[0],0,0,w,hh,X0,ys,w,hh)}
 V.ms.piso=rd(performance.now()-t0)}
/* ---------- lo que usan las demás partes ---------- */
V.campo=campo;V.piso=piso;V.RIOS=RIOS;V.POZAS=POZAS;V.PUENTES=PUENTES;V.CAM=CAM;V.techo=techo;V.fondo=fondo;V.izq=izq;V.der=der;V.GW=GW;V.GH=GH;V.seg=seg;V.tn=tn;V.hs=hs;V.warn=warn;V.RN=RN;V.U32=U32;V.ell=ell;V.texturas=texturas;V.TX=function(b,s){texturas();return TXs[b*4+s]};
V.mia=function(R){return!!(R&&R.S&&R.S.id==="volcan"&&R.map)};
/* ================= MESA DE FIGURAS: cada parte con su tinta, luz de arriba a la izquierda y terminador duro ================= */
var U=N.MUROS,Lz=U.Lz,u=U.u,INK=u("#07050e"),CR={},CA=V.CA={};
V.RA={roca:["#120d1c","#2a2234","#463a4e","#6a5a6c","#94828c"],lava:["#1c0e18","#40202a","#6a3434","#96503c","#c87a50"],adobe:["#2c1a28","#5a3436","#8a5448","#b47a5c","#d8a880"],teja:["#30101e","#5e1e28","#943630","#c05a3e","#e08a5c"],madera:["#1e1020","#40242c","#6a3e34","#946044","#c08c60"],
 pino:["#0a1a20","#123030","#1c4a40","#2e6a50","#5a9468"],maguey:["#122430","#1e4048","#32645e","#54907a","#90c0a0"],nieve:["#38447a","#6478ac","#94a8d4","#c0d0ee","#eaf4ff"],hielo:["#143468","#24609c","#429ccc","#84d0ea","#d8fafc"],metal:["#16182c","#343a56","#5a6484","#8a96b4","#c2cce0"],cal:["#3a3450","#6a6280","#9a92a8","#c4bcc4","#e8e2dc"],
 ocre:["#3a1e20","#74402c","#b0743a","#d8a04e","#f0cc80"],anil:["#141c4a","#243a7c","#3a60a8","#5c8ccc","#9cc4e8"],rojo:["#3a0c20","#701a2c","#ac2e38","#d8564a","#f0927a"],verde:["#10281e","#1e4a34","#35704a","#5a9a60","#94c484"],naranja:["#48180c","#8a3410","#d05c18","#f08a30","#ffc070"],oro:["#3a1e1c","#744220","#b0762c","#dcaa4a","#f6da8c"],carbon:["#08060f","#16101c","#261c28","#3a2c38","#584450"],lana:["#3a3048","#6a5c70","#988a98","#c0b4b8","#e4dcd8"],paja:["#38241c","#6e4a2c","#a87c44","#d0a862","#f0d490"],ceniza:["#2c2438","#4e4458","#766a7c","#9c90a0","#c4bac4"],morado:["#1e1038","#3a2060","#5e3a8a","#8a60b0","#bc98d8"]};
function RP(r){if(typeof r!=="string"){if(typeof r[0]==="string"){var k=r.join();return CR[k]||(CR[k]=r.map(u))}return r}if(CR[r])return CR[r];return CR[r]=(V.RA[r]||PX.ramp(r)).map(u)}
function luz(a,b){var d=a*a+b*b;if(d>1){var k=1/MA.sqrt(d);a*=k;b*=k;d=1}return -.56*a-.62*b+.56*MA.sqrt(1-d)}
function paso(v){return v>.86?4:v>.5?3:v>.02?2:v>-.38?1:0}V.luz=luz;V.paso=paso;
var F=V.FG=function(w,h){this.L=new Lz(w,h);this.w=w;this.h=h},Q=F.prototype;
/* den(x,y)→¿adentro? · ton(x,y)→0..4 · o.sl sin línea · o.en solo encima de lo pintado · o.tx textura que suma o resta medio paso */
Q.f=function(x0,y0,x1,y1,den,ton,r,o){r=RP(r);o=o||{};var W0=this.w,H0=this.h,d=this.L.d,x,y;x0=MA.max(0,fl(x0)-1);y0=MA.max(0,fl(y0)-1);x1=MA.min(W0-1,MA.ceil(x1)+1);y1=MA.min(H0-1,MA.ceil(y1)+1);var w=x1-x0+1,h=y1-y0+1;if(w<1||h<1)return this;var m=new Uint8Array(w*h),i,t;
 for(y=0;y<h;y++)for(x=0;x<w;x++)if(den(x+x0+.5,y+y0+.5))m[y*w+x]=1;
 if(!o.sl)for(y=0;y<h;y++)for(x=0;x<w;x++){if(m[y*w+x])continue;if(x&&m[y*w+x-1]||x<w-1&&m[y*w+x+1]||y&&m[(y-1)*w+x]||y<h-1&&m[(y+1)*w+x]){i=(y+y0)*W0+x+x0;if(!o.en||d[i])d[i]=INK}}
 for(y=0;y<h;y++)for(x=0;x<w;x++){if(!m[y*w+x])continue;i=(y+y0)*W0+x+x0;if(o.en&&!d[i])continue;t=ton(x+x0+.5,y+y0+.5);if(o.tx)t+=o.tx(x+x0,y+y0);if(t<0)t=0;t=fl(t);if(t>4)t=4;d[i]=r[t]}return this};
Q.e=function(cx,cy,rx,ry,r,b,o){b=b||0;return this.f(cx-rx,cy-ry,cx+rx,cy+ry,function(x,y){var a=(x-cx)/rx,c=(y-cy)/ry;return a*a+c*c<=1},typeof b==="function"?b:function(x,y){return paso(luz((x-cx)/rx,(y-cy)/ry)+b)},r,o)};
Q.t=function(x0,y0,x1,y1,r0,r1,r,b,o){b=b||0;var dx=x1-x0,dy=y1-y0,l2=dx*dx+dy*dy||1e-6,mr=MA.max(r0,r1);function k_(x,y){var k=((x-x0)*dx+(y-y0)*dy)/l2;return k<0?0:k>1?1:k}return this.f(MA.min(x0,x1)-mr,MA.min(y0,y1)-mr,MA.max(x0,x1)+mr,MA.max(y0,y1)+mr,function(x,y){var k=k_(x,y),a=x0+dx*k-x,c=y0+dy*k-y,q=r0+(r1-r0)*k;return a*a+c*c<=q*q},typeof b==="function"?b:function(x,y){var k=k_(x,y),q=r0+(r1-r0)*k;return paso(luz((x-x0-dx*k)/q,(y-y0-dy*k)/q)+b)},r,o)};
Q.p=function(P,r,b,o){var a=1e9,c=1e9,A=-1e9,C=-1e9,n=P.length,i;for(i=0;i<n;i+=2){a=MA.min(a,P[i]);A=MA.max(A,P[i]);c=MA.min(c,P[i+1]);C=MA.max(C,P[i+1])}return this.f(a,c,A,C,function(x,y){var s=false;for(var i=0,j=n-2;i<n;j=i,i+=2){var yi=P[i+1],yj=P[j+1];if(yi>y!==yj>y&&x<(P[j]-P[i])*(y-yi)/(yj-yi)+P[i])s=!s}return s},typeof b==="function"?b:function(){return b==null?2:b},r,o)};
/* caja recta: filo claro arriba e izquierda, sombra abajo y derecha */
Q.b=function(x,y,w,h,r,b,o){b=b==null?2:b;return this.f(x,y,x+w,y+h,function(X,Y){return X>=x&&X<x+w&&Y>=y&&Y<y+h},typeof b==="function"?b:function(X,Y){return Y<y+1.2?b+2:X<x+1.2?b+1:X>x+w-2.2||Y>y+h-1.6?b-1:b},r,o)};
Q.r=function(x,y,w,h,c){this.L.r(x,y,w,h,c);return this};
Q.cv=function(no){if(!no)this.L.o();return this.L.cv()};
/* texturas de figura: racimos, nunca ruido suelto */
/* tablas de 128×128 ya calculadas: las figuras grandes las leen de aquí */
var TBL={};V.tb=function(P,s){var k=P+"|"+s;if(TBL[k])return TBL[k];var a=new Float32Array(16384);for(var y=0;y<128;y++)for(var x=0;x<128;x++)a[y*128+x]=tn(x,y,P,128,s);return TBL[k]=a};
function tpre(f){var a=null;return function(x,y){if(!a){a=new Float32Array(16384);for(var j=0;j<128;j++)for(var i=0;i<128;i++)a[j*128+i]=f(i,j)}return a[(y&127)*128+(x&127)]}}
V.tx={roca:tpre(function(x,y){var n=tn(x&127,y&127,8,128,141),c=MA.abs(tn(x&127,y&127,16,128,142)-.5);return c<.03?-1.4:n>.68?1:n<.3?-.9:0}),lana:function(x,y){var a=(x+(fl(y/4)&1)*3)%6,b=y%4;return a<1&&b<3?-1:a===2&&b===0?1:0},nieve:tpre(function(x,y){var n=tn(x&127,y&127,16,128,143);return n>.66?1:n<.33?-.8:0}),veta:function(x,y){return tn((x*3)&127,y&127,16,128,144)>.6&&x%3===0?-1:0}};
/* pieza en caché: f recibe la mesa */
V.pz=function(k,w,h,f,no){if(CA[k])return CA[k];var q=new F(w,h);f(q,q.L);return CA[k]=q.cv(no)};
V.pzs=function(k,n,w,h,f,no){if(CA[k])return CA[k];var o=[];for(var i=0;i<n;i++){var q=new F(w,h);f(q,q.L,i);o.push(q.cv(no))}return CA[k]=o};
/* ceniza (o nieve) asentada: el primer pixel de cada columna, donde hay repisa */
V.polvea=function(L,c1,c2,k,s){var w=L.w,h=L.h,d=L.d,x,y,to=new Int16Array(w);c1=u(c1);c2=u(c2);for(x=0;x<w;x++){to[x]=-1;for(y=0;y<h;y++)if(d[y*w+x]){to[x]=y;break}}for(x=1;x<w-1;x++){if(to[x]<0||tn((x+s*17)&127,to[x]&127,8,128,151)<k)continue;if(MA.abs(to[x]-to[x-1])>2&&MA.abs(to[x]-to[x+1])>2)continue;y=to[x];var n=1+(tn((x*2+s*9)&127,3,8,128,152)>.5?1:0);for(var j=0;j<n;j++)if(d[(y+j)*w+x])d[(y+j)*w+x]=j?c2:c1}return L};
/* humo y llama compartidos */
V.humo=function(){return V.pzs("humo",5,22,18,function(q,L,i){var r=[2.4,3.6,5,6.4,7][i],c=["#8a8098","#7e748e","#726884","#665c7a","#5a5070"][i],l=mix(c,"#c8bcd0",.3);[[0,0,1],[-.8,.3,.7],[.8,.2,.75]].forEach(function(z){L.e(11+z[0]*r,10+z[1]*r,r*z[2],r*z[2]*.8,c)});L.e(10-r*.2,9-r*.3,r*.55,r*.4,l);if(i>2)for(var y=0;y<18;y++)for(var x=0;x<22;x++)if(tn(x*4+i*20&127,y*4&127,16,128,161)<(i===3?.4:.55))L.d[y*22+x]=0},1)};
V.fuego=function(k){k=k||0;return V.pzs("fuego"+k,6,[13,21,30][k],[18,30,46][k],function(q,L,f){var w=[13,21,30][k],h=[18,30,46][k],m=w/2,b=h-1;[["#c8321a",1,1],["#ff7a22",.72,.78],["#ffc23e",.42,.5],["#fff0a8",.18,.24]].forEach(function(z,n){for(var y=0;y<h*z[2];y++){var v=y/(h*z[2]),o=MA.sin(v*4.4+f/6*TAU+n*.6)*w*.13*v*1.6,r=(m-1.4)*z[1]*(v<.22?.72+v*1.3:MA.pow(1-(v-.22)/.78,.82));if(r<.4)continue;L.r(m+o-r,b-y,r*2,1,z[0])}});/* lengüeta suelta */var yy=(f*3)%9;L.r(m+MA.sin(f)*w*.2,h*.1+yy*.4,2,2,"#ff7a22")},1)};
V.humea=function(g,x,y,t,s,n,al){var H0=V.humo();n=n||3;for(var i=0;i<n;i++){var k=(t*.34+i/n+s*.37)%1,c=H0[MA.min(4,fl(k*5))];g.globalAlpha=(al||.6)*(k<.12?k*8:1-k*.75);g.drawImage(c,rd(x-11+MA.sin(t*.9+i*2+s*7)*4*k+k*9),rd(y-10-k*34))}g.globalAlpha=1};
/* estado de la respiración: lo escribe la parte 4; aquí van los valores de reposo para menús y miniaturas */
V.Z={f:"calma",k:0,c:1,v:0,tem:0,lv:0};
})(window.N);
/* ================= COSAS DEL LUGAR: pueblo, bosque, estación, campo de lava, nieve y cráter ================= */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.FG)return;var A=V.A={},pz=V.pz,pzs=V.pzs,RA=V.RA,tn=V.tn,hs=V.hs,TX=V.tx,U=N.MUROS,u=U.u,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e",S0=N.STAGES;
function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
var CZ="#a89cac",CZ2="#8a7e92",NV="#e4eefc",NV2="#b4c6e8";
/* ---------- teja de barro: hileras de canal, con piezas repuestas y ceniza arriba ---------- */
function teja(L,x,y,w,h,ta,s){var R=RA.teja,j,i;for(j=0;j*6<h;j++){var u0=j*6/h,x0=rd(x+ta*(1-u0)),x1=rd(x+w-ta*(1-u0)),Y=y+j*6,H=MA.min(6,h-j*6);L.r(x0,Y,x1-x0,H,R[2]);for(i=x0-(j%2)*3;i<x1;i+=6){var q=hs(fl(i/6)+s,j,s),t=q>.93?1:q<.08?3:2,a=MA.max(x0,i),b=MA.min(x1,i+6);if(b<=a)continue;L.r(a,Y,b-a,H,R[t]);if(i>=x0)L.r(i+1,Y,2,H-1,R[MA.min(4,t+1)]);if(i+5<x1&&i+5>=x0)L.r(i+5,Y,1,H,R[0]);if(i+3<x1&&i+3>=x0)L.r(i+3,Y+H-1,2,1,R[1])}L.r(x0,Y+H-1,x1-x0,1,R[0]);for(i=x0-(j%2)*3;i<x1;i+=6)if(i+1>=x0&&i+3<x1)L.r(i+1,Y+H-1,3,1,R[1])}
 /* ceniza asentada en manchones, más arriba */for(j=0;j<h;j++)for(i=0;i<w;i++){var X=x+i,Y2=y+j,p=Y2*L.w+X;if(!L.d[p])continue;var n=tn((X*1+s*31)&127,(Y2*2+s*7)&127,16,128,171)*.7+tn((X+s*5)&127,(Y2)&127,8,128,172)*.3;if(n>.56+j/h*.22){var c=L.d[p];L.d[p]=j%6===5?u("#5e5068"):(i+(j/6|0)%2*3)%6===2?u(CZ2):u(n>.68&&j%6<2?"#b4a8b6":CZ)}}}
/* casa de las faldas: teja, muro encalado con guardapolvo y ventana con reja */
A.casa=function(v){return pz("casa"+v,118,108,function(q,L){var gp=[["#243a7c","#3a60a8"],["#701a2c","#a83a3a"],["#1e4a34","#35704a"],["#74402c","#b0743a"]][v%4],W=RA[["cal","ocre","cal","adobe"][v%4]],x,y,i;
 L.r(6,48,106,59,W[2]);for(y=48;y<92;y++)for(x=6;x<112;x++){var n=tn(x&127,(y+v*20)&127,16,128,174);if(n>.66)L.p(x,y,MZ(W[2],W[3],.4));else if(n<.27||y>84&&n<.5)L.p(x,y,MZ(W[2],W[1],.42))}L.r(6,48,2,44,W[3]);L.r(109,48,3,59,W[1]);
 /* enjarre caído: se asoma el adobe */var ax=v%2?86:14,ay=74;for(y=0;y<13;y++)for(x=0;x<19;x++){if((x-9)*(x-9)/82+(y-6)*(y-6)/40>1)continue;var b=((x+(fl(y/4)%2)*4)%8)===0||y%4===3;L.p(ax+x,ay+y,b?RA.adobe[1]:RA.adobe[2+(y%4===0?1:0)])}
 L.r(6,92,106,15,gp[0]);L.r(6,92,106,1,gp[1]);L.r(6,93,103,2,gp[1]);for(i=0;i<9;i++)L.r(12+i*11,99+(i%3),4,1,gp[1]);
 /* sombra del alero y puntas de viga */L.r(6,49,106,4,"#1c1228");L.r(6,53,106,2,W[1]);for(i=0;i<9;i++){L.r(10+i*12,50,5,4,RA.madera[2]);L.r(10+i*12,50,5,1,RA.madera[4]);L.r(14+i*12,51,1,3,RA.madera[0])}
 teja(L,0,4,118,45,9,v*3+1);L.r(8,3,102,3,RA.teja[3]);for(i=8;i<110;i+=7){L.r(i,2,6,3,RA.teja[4]);L.r(i+5,3,2,3,RA.teja[1])}L.r(0,48,118,2,RA.teja[0]);
 /* puerta */var dx=v%2?22:70;L.r(dx-3,68,24,39,RA.madera[0]);L.r(dx-2,67,22,3,RA.madera[4]);L.r(dx,71,18,36,RA.madera[2]);for(i=0;i<4;i++){L.r(dx+i*4+1,71,1,36,RA.madera[1]);L.r(dx+i*4+2,71,1,36,RA.madera[3])}L.r(dx,80,18,2,RA.madera[1]);L.r(dx,96,18,2,RA.madera[1]);L.r(dx+14,88,2,3,"#dcaa4a");
 /* moño de flores en el dintel */for(i=0;i<5;i++){L.r(dx+2+i*3,65+MA.abs(i-2)%2,3,3,["#ff8a2a","#ffc23c","#ff8a2a"][i%3]);L.p(dx+3+i*3,65+MA.abs(i-2)%2,"#fff0a0")}
 /* ventana con reja y macetas */var wx=v%2?62:24;L.r(wx-3,65,28,22,W[4]);L.r(wx-1,67,24,18,K);L.r(wx,68,22,16,"#ffb84a");L.r(wx,68,22,3,"#ffdf8a");L.r(wx,79,22,5,"#d8762c");L.r(wx+3,70,5,14,"#c85a34");L.r(wx+3,70,2,14,"#f08a4a");for(i=0;i<5;i++)L.r(wx+1+i*5,67,1,18,"#1a1430");L.r(wx,75,22,1,"#1a1430");L.r(wx-3,86,28,3,W[3]);L.r(wx-3,88,28,1,W[0]);[0,9,18].forEach(function(o,k){L.r(wx+o,82,6,5,"#a84a2c");L.r(wx+o,82,6,1,"#d8764a");L.e(wx+o+2.5,79,3.4,2.6,"#2e6a50");L.r(wx+o+1,77,2,2,["#ff5a8a","#ffc23c","#ff7a3c"][(k+v)%3])});
 if(v%4<2){/* ristra de maíz */var rx=v%2?104:52;for(i=0;i<6;i++){L.r(rx,58+i*4,3,4,i%2?"#d8a04e":"#f0cc80");L.r(rx-2,59+i*4,2,3,"#c08c60")}}
 if(v%4===2){/* la tiendita: toldo y letrero */L.r(18,58,38,8,K);for(i=0;i<6;i++){L.r(19+i*6,59,6,6,i%2?"#e8e2dc":"#ac2e38");L.r(20+i*6,65,4,1,i%2?"#b8a8b8":"#701a2c")}L.r(76,56,34,10,K);L.r(77,57,32,8,"#1c5a4a");L.t("TIENDA",81,59,"#ffe48a")}
 if(v%4===3){/* banco y olla de barro */L.r(74,98,26,3,RA.madera[3]);L.r(76,101,2,6,RA.madera[1]);L.r(96,101,2,6,RA.madera[1]);L.e(87,93,5,4.6,K);L.e(87,93,4,3.6,"#a84a2c");L.r(84,88,6,2,"#d8764a")}
 V.polvea(L,CZ,CZ2,.42,v)})};
/* capilla: fachada ocre con espadaña y dos campanas que suenan solas cuando tiembla */
A.capilla=function(){return pz("capilla",136,164,function(q,L){var W=RA.ocre,C=RA.cal,x,y,i;
 /* contrafuertes y nave */L.r(4,84,30,79,W[2]);L.r(102,84,30,79,W[1]);teja(L,0,66,38,20,3,8);teja(L,98,66,38,20,3,9);L.r(0,85,38,2,K);L.r(98,85,38,2,K);
 /* cuerpo mixtilíneo */q.f(26,38,110,163,function(X,Y){var a=MA.abs(X-68);return Y>62?a<42:Y>50?a<34+MA.sqrt(MA.max(0,64-(Y-62)*(Y-62)*.45)):a<20+(Y-38)*1.1},function(X,Y){var n=tn(X&127,Y&127,16,128,175);return X<34?3:X>101?1:Y>150&&n>.4||n>.74&&Y<96?1:2},"ocre");for(i=0;i<3;i++){var bx=[40,88,38][i],by=[118,92,146][i];for(y=0;y<9;y++)for(x=0;x<12;x++)if((x-6)*(x-6)/34+(y-4)*(y-4)/18<1)L.p(bx+x,by+y,((x+(fl(y/3)%2)*3)%6===0||y%3===2)?RA.adobe[1]:RA.adobe[2])}
 for(i=0;i<2;i++){L.r(26+i*76,64,8,99,C[2]);L.r(26+i*76,64,2,99,C[4]);L.r(33+i*76,64,1,99,C[0])}L.r(24,60,88,4,C[3]);L.r(24,60,88,1,C[4]);L.r(24,64,88,2,W[0]);
 /* espadaña */q.b(44,12,48,30,"ocre",2);[0,1].forEach(function(k){var X=57+k*22;q.f(X-7,16,X+7,40,function(a,b){return b>24?MA.abs(a-X)<6.4:(a-X)*(a-X)+(b-24)*(b-24)<41},function(){return 0},"carbon",{sl:1});L.r(X-8,40,16,2,C[3])});L.r(42,9,52,4,C[3]);L.r(42,9,52,1,C[4]);L.y([50,9,68,0,86,9],W[3]);L.r(66,-1,4,10,C[4]);L.r(63,2,10,2,C[4]);
 /* roseta encendida */L.e(68,78,9,9,C[3]);L.e(68,78,7,7,K);L.e(68,78,6,6,"#ffb03c");for(i=0;i<8;i++){var a=i/8*TAU;L.l(68,78,68+cs(a)*6,78+sn(a)*6,"#a83a3a")}L.e(68,78,2,2,"#fff0a0");
 /* puerta de arco */q.f(48,98,88,163,function(a,b){return b>118?MA.abs(a-68)<20:(a-68)*(a-68)+(b-118)*(b-118)<400},function(){return 3},"cal",{sl:1});q.f(52,102,84,163,function(a,b){return b>118?MA.abs(a-68)<15:(a-68)*(a-68)+(b-118)*(b-118)<225},function(a,b){var z=fl(a)%8;return z===4?0:z===5?3:b%18<2?1:2},"madera");L.r(67,104,2,59,K);[58,78].forEach(function(X){L.r(X,136,2,4,"#dcaa4a")});
 /* cera y flores a los pies */for(i=0;i<16;i++){L.r(38+i*4,158+(i%2),3,3,i%3?"#ff8a2a":"#ffc23c")}
 V.polvea(L,CZ,CZ2,.4,3)})};
function campana(){return pzs("campana",3,13,14,function(q,L,f){var o=(f-1)*2;L.l(6,0,6+o*.4,3,RA.madera[3]);L.y([5+o*.4,3,8+o*.4,3,10+o,10,2+o,10],RA.oro[2]);L.r(4+o*.8,5,1,5,RA.oro[4]);L.r(2+o,10,9,1,RA.oro[1]);L.r(6+o*1.5,11,2,2,RA.oro[0])})}
/* ofrenda a Don Goyo: flores, fruta, pan, copal y su sombrero nuevo */
A.ofrenda=function(){return pz("ofrenda",112,96,function(q,L){var i,k,T=[["#5e2a7a","#8a4aa8"],["#a02a5a","#d0507a"],["#1e5a7a","#3a8aa8"]];
 /* arco de cempasúchil */for(i=0;i<34;i++){var a=MA.PI*(i/33),X=56-cs(a)*47,Y=52-sn(a)*45;L.e(X,Y,4.4,4,"#c8561c");L.e(X-.6,Y-.8,3.2,2.8,i%3?"#ff8a2a":"#ffb83c");L.p(X-1,Y-1,"#ffe48a")}for(i=0;i<7;i++){L.e(9,56+i*6,4,3.6,"#c8561c");L.e(8.4,55+i*6,3,2.6,i%2?"#ff8a2a":"#ffb83c");L.e(103,56+i*6,4,3.6,"#c8561c");L.e(102.4,55+i*6,3,2.6,i%2?"#ff8a2a":"#ffb83c")}
 /* tres gradas con papel picado */[[26,42,60,14],[18,56,76,16],[12,72,88,20]].forEach(function(z,n){L.r(z[0]-1,z[1]-1,z[2]+2,z[3]+2,K);L.r(z[0],z[1],z[2],z[3],T[n][0]);L.r(z[0],z[1],z[2],4,"#e8e2dc");L.r(z[0],z[1]+3,z[2],1,"#b8a8b8");for(k=0;k*10<z[2]-4;k++){L.y([z[0]+2+k*10,z[1]+4,z[0]+10+k*10,z[1]+4,z[0]+6+k*10,z[1]+12],T[n][1]);L.r(z[0]+5+k*10,z[1]+6,2,2,T[n][0])}});
 /* arriba: el sombrero nuevo, con su moño y su etiqueta */L.e(56,38,19,4.4,K);L.e(56,37,18,3.6,RA.paja[3]);L.e(54,36,14,2,RA.paja[4]);L.y([47,37,49,24,54,21,60,22,64,26,65,37],RA.paja[3]);L.y([59,37,60,23,64,26,65,37],RA.paja[2]);L.r(48,31,17,4,"#a02a34");L.r(48,31,17,1,"#e0584a");for(i=0;i<4;i++)L.r(50+i*4,25+i%2*2,2,1,RA.paja[4]);L.r(70,30,6,8,"#f4ecd8");L.r(71,32,4,1,"#7a5a4a");L.r(71,34,3,1,"#7a5a4a");
 /* fruta */[[24,53],[29,54],[26.5,50]].forEach(function(z){L.e(z[0],z[1],3,3,"#d8621c");L.e(z[0]-.8,z[1]-1,1.6,1.4,"#ffa040")});L.e(82,52,4,5,"#c88a2c");for(i=0;i<4;i++)L.l(82,47,78+i*3,41,"#3a7a4a");L.p(81,51,"#7a4a1c");L.p(83,53,"#7a4a1c");L.l(70,54,77,51,"#e8c03c",3);L.y([32,72,48,72,40,64],"#b02a3a");L.y([31,72,49,72,48,74,32,74],"#3a8a4a");[[37,69],[41,70],[43,68]].forEach(function(z){L.p(z[0],z[1],K)});
 /* pan y calabaza en tacha */L.e(66,70,6,3.4,"#b8743c");L.e(65,69,4,1.8,"#e8b070");L.r(62,68,8,1,"#fff0d0");L.e(80,69,5,4,"#c85a1c");L.r(79,64,2,3,"#3a7a4a");
 /* copal y su brasero */L.y([48,92,64,92,61,82,51,82],"#7a3a2c");L.r(49,81,14,3,"#a85a3c");L.r(51,80,10,2,"#ff7a2a");
 /* veladoras */[[18,88,8],[27,90,10],[36,89,7],[75,90,9],[84,88,11],[93,90,8]].forEach(function(z){L.r(z[0]-2,z[1]-z[2],5,z[2],K);L.r(z[0]-1,z[1]-z[2],3,z[2],"#f0e4c8");L.r(z[0]+1,z[1]-z[2]+1,1,z[2]-1,"#b89a78")});
 /* pétalos al frente */for(i=0;i<30;i++)L.r(8+hs(i,2,3)*96,92+hs(2,i,3)*3,3,1,i%3?"#ff8a2a":"#ffc23c")})};
A.velasOf=[[18,80],[27,80],[36,82],[75,81],[84,77],[93,82]];
/* semáforo de alerta volcánica: el de verdad está en todos los pueblos de las faldas */
A.semaforo=function(){return pz("semaforoV",40,74,function(q,L){L.r(18,30,5,43,RA.metal[1]);L.r(18,30,2,43,RA.metal[3]);L.r(12,70,17,4,RA.metal[1]);L.r(12,70,17,1,RA.metal[3]);q.b(11,1,18,42,"carbon",2);L.r(12,2,1,40,RA.carbon[4]);[8,21,34].forEach(function(y){L.r(13,y-7,14,2,RA.carbon[4]);L.e(20,y,5.4,5.4,"#0e0a18")});L.r(2,45,36,13,K);L.r(3,46,34,11,"#e8e2dc");L.t("ALERTA",8,49,"#a02a34");V.polvea(L,CZ,CZ2,.3,5)})};
function foquin(c,on){return pz("foqV"+c+on,11,11,function(q,L){var R={v:["#0e3020","#1a7a44","#3dff7a","#b8ffc8"],a:["#3a2808","#9a6a14","#ffc62e","#fff0a0"],r:["#3a0a14","#9a1a2c","#ff3d4d","#ffb0a8"]}[c];if(!on){L.e(5,5,4.6,4.6,R[0]);L.r(3,2,3,1,R[1]);return}L.e(5,5,4.6,4.6,R[2]);L.e(4,4,2.4,2.4,R[3])},1)}
/* ruta de evacuación: letrero de siempre, con la flecha al revés de tanto viento */
A.evac=function(v){return pz("evac"+v,62,52,function(q,L){L.r(12,30,4,22,RA.madera[2]);L.r(12,30,1,22,RA.madera[4]);L.r(46,30,4,22,RA.madera[2]);L.r(46,30,1,22,RA.madera[4]);q.b(2,2,58,30,v===2?"naranja":"verde",v===2?3:2);L.r(4,4,54,26,v===2?"#b06a28":"#2a7a54");if(v===2){L.t("ZONA DE",17,7,"#3a1420");L.t("RIESGO",19,14,"#3a1420");L.y([31,20,38,29,24,29],"#3a1420");L.r(30,23,2,3,"#d8944a")}else{L.t("RUTA DE",17,6,"#e8fff0");L.t("EVACUACION",11,13,"#e8fff0");var d=v?-1:1,x=31;L.r(x-10,23,18,3,"#e8fff0");L.y([x+d*14,24.5,x+d*6,19,x+d*6,30],"#e8fff0")}L.r(5,5,2,2,"#8a8098");L.r(55,5,2,2,"#8a8098");V.polvea(L,CZ,CZ2,.3,v+3)})};
/* sarapes tendidos: ondean por renglones */
A.tende=function(){var o=pzs("tendeV",6,92,46,function(q,L,f){var P=[["#a02a34","#e08a3c","#1e5a7a","#e8e2dc"],["#2a6a4a","#e8c03c","#a02a5a","#e8e2dc"],["#5e3a8a","#3a8aa8","#e0584a","#f0cc80"]],i,k;L.r(3,2,3,44,RA.madera[2]);L.r(3,2,1,44,RA.madera[4]);L.r(86,2,3,44,RA.madera[2]);L.r(86,2,1,44,RA.madera[4]);for(i=6;i<87;i++)L.p(i,5+sn((i-6)/80*MA.PI)*3,"#c8bcd0");
  for(k=0;k<3;k++){var X=10+k*26,w=21,h=24+k%2*4;for(var y=0;y<h;y++){var v=y/h,d=sn(v*3.2-f/6*TAU+k)*2.4*v;for(var x=0;x<w;x++){var c=P[k][fl(x/3)%7===3?3:fl(x/3)%4===0?0:fl(x/3)%4],s=cs(v*3.2-f/6*TAU+k+x*.1);if(y%9===0)c=P[k][(fl(x/2)+1)%4];L.p(X+x+d,8+y+sn((x+X)/80*MA.PI),s>.72?MZ(c,"#fff0d0",.22):s<-.6?MZ(c,"#140a28",.42):c)}}for(x=0;x<w;x+=2)L.r(X+x+sn(3.2-f/6*TAU+k)*2.4,8+h,1,2,"#e8e2dc")}});var c=o[0];c.cuadros=o;c.cps=7;return c};
function MZ(a,b,k){return PX.mix(a,b,k)}
/* horno de pan */
A.horno=function(){return pz("horno",60,50,function(q,L){q.b(4,34,52,15,"adobe",2);for(var i=0;i<6;i++)L.r(8+i*8,38+(i%2)*5,6,1,RA.adobe[1]);q.e(30,30,25,22,"adobe",function(x,y){return y>38?1:V.paso(V.luz((x-30)/25,(y-30)/22))},{tx:TX.roca});L.r(5,35,50,3,RA.adobe[3]);q.f(20,22,40,37,function(a,b){return b>30?MA.abs(a-30)<9.5&&b<37:(a-30)*(a-30)+(b-30)*(b-30)*1.3<88},function(){return 0},"carbon");L.r(22,33,17,4,"#ff7a22");L.r(24,34,13,2,"#ffd05a");L.r(44,4,7,9,RA.adobe[2]);L.r(44,4,2,9,RA.adobe[4]);L.r(43,3,9,2,RA.adobe[3]);L.l(8,46,0,30,RA.madera[3],2);V.polvea(L,CZ,CZ2,.5,7)})};
/* maguey azulado con púas */
A.maguey=function(v){v=v%3;return pz("maguey"+v,46,v===2?70:36,function(q,L){var b=v===2?68:34,i;if(v===2){L.r(21,8,4,50,RA.maguey[2]);L.r(21,8,1,50,RA.maguey[4]);for(i=0;i<5;i++){var s=i%2?1:-1;L.l(23,12+i*6,23+s*(5+i),9+i*6,RA.maguey[2],2);L.e(23+s*(7+i),7+i*6,4,2.6,"#c8a04a");L.e(22+s*(7+i),6+i*6,2.4,1.4,"#f0cc80")}}
 [[-1.35,20],[-1.8,20],[-1.1,18],[-2.05,18],[-.75,20],[-2.4,20],[-.4,19],[-2.74,19],[-1.57,17]].forEach(function(z,k){var a=z[0],l=z[1],X=23+cs(a)*l,Y=b-3+sn(a)*l*.95;q.p([23-sn(a)*3.6,b-2+cs(a)*2,X,Y,23+sn(a)*3.6,b-2-cs(a)*2],"maguey",function(x){return cs(a)<-.1?(k%2?3:2):cs(a)>.3?1:2});L.l(23,b-4,X-cs(a)*4,Y-sn(a)*4,RA.maguey[cs(a)>.3?2:4]);L.p(X,Y,"#e8c890")});L.r(17,b-2,12,3,RA.maguey[1]);if(v<2)V.polvea(L,CZ,CZ2,.5,v+2)})};
A.milpa=function(v){return pz("milpaV"+v,22,38,function(q,L){L.r(10,6,2,31,"#5a7a3c");L.r(10,6,1,31,"#94b45c");[[12,-9,20],[17,9,14],[22,-10,30],[27,9,24],[31,-7,36]].forEach(function(z,i){if(i===v)return;var d=z[1]<0?-1:1;for(var k=0;k<10;k++){L.r(11+d*k,z[0]-sn(k/9*2.2)*4+k*.5,2,2,k<5?"#4a7a3c":"#35602e");L.p(11+d*k,z[0]-sn(k/9*2.2)*4+k*.5,"#8aac54")}});L.l(11,6,8+v,1,"#d8b870");L.l(11,6,14,2,"#d8b870");L.l(11,6,11,0,"#f0dc9c");L.e(14,19+v*2,2.4,4.4,"#7a9a48");L.r(13,17+v*2,2,5,"#f0c84c")})};
/* pinos y oyameles: cinco faldones con puntas, ceniza o nieve en las ramas */
function pino(q,L,cx,b,h,w,r,car,s,nie){var i,k;q.t(cx,b-1,cx,b-h*.24,3,2.4,car?"carbon":"madera",car?0:0);var n=5;for(i=0;i<n;i++){var y0=b-h*.2-i*h*.155,ww=w*(1-i*.17)*.5,hh=h*.27,P=[cx,y0-hh],m=6;P.push(cx+ww*.36,y0-hh*.42);for(k=0;k<=m;k++){var X=cx+ww-(2*ww)*k/m;P.push(X,y0+(k%2?-3.2:0)+hs(k+s,i,5)*2-MA.abs(k-3)*.6)}P.push(cx-ww*.36,y0-hh*.42);q.p(P,r,(function(cx,y0,ww,hh){return function(x,y){var v=(y-(y0-hh))/hh,uu=(x-cx)/ww;if(v>.86)return 0;return uu<-.16-v*.2?(v>.3?3:4):uu>.24?1:2}})(cx,y0,ww,hh),{tx:function(x,y){var z=(x+(fl(y/3)&1)*2)%5;return z===0&&y%3===1?-1:z===2&&y%3===0?.9:0}});
  if(!car){var c1=nie?NV:CZ,c2=nie?NV2:CZ2;for(k=0;k<ww*1.3;k++){var X2=cx-ww*.82+k,yy=y0-4-(1-MA.abs(X2-cx)/ww)*hh*.34;if(tn((rd(X2)*2+i*20+s*13)&127,i*9,8,128,181)>(nie?.36:.5)){L.r(X2,yy,2,1,c1);if(k%3)L.r(X2,yy+1,1,1,c2)}}}}}
A.pino=function(v,nie){v=v%3;return pz("pino"+v+(nie?"n":""),54,88,function(q,L){pino(q,L,27,86,[82,74,64][v],[46,50,38][v],"pino",0,v*7,nie)})};
/* pino ardiendo: tronco negro y seis cuadros de lumbre */
A.pinoF=function(v){var o=pzs("pinoF"+v,6,56,92,function(q,L,f){pino(q,L,28,90,[78,68][v],[40,44][v],"carbon",1,v*5+2);var i,y;/* brasas en las orillas de las ramas */for(i=0;i<44;i++){var a=hs(i,v,9),Y=22+hs(v,i,9)*54,w=(Y-14)*.27,X=28+(a-.5)*2*w;if(L.g(rd(X),rd(Y))&&(i+f)%6>1)L.r(X,Y,2+(i%2),1,(i+f)%3?"#ff7a22":"#ffc23c")}
  var P=[[14,58,1],[38,64,1],[26,36,0],[30,76,2]],Z=V.fuego(1),k;[[12,66,18],[36,72,16],[25,48,20],[30,28,14]].forEach(function(z,n){var h=z[2]*(1+.18*sn(f/6*TAU+n*1.7)),W=h*.36;[["#c8321a",1],["#ff7a22",.72],["#ffc23e",.42],["#fff0a8",.18]].forEach(function(c,m){for(y=0;y<h*c[1];y++){var v0=y/(h*c[1]),o2=sn(v0*4.4+f/6*TAU+m*.6+n)*W*.3*v0,r=W*c[1]*(v0<.22?.72+v0*1.3:MA.pow(1-(v0-.22)/.78,.82));if(r<.4)continue;L.r(z[0]+o2-r,z[1]-y,r*2,1,c[0])}})})});var c=o[0];c.cuadros=o;c.cps=9;return c};
A.tocon=function(v){return pz("tocon"+v,34,28,function(q,L){q.t(17,24,17,11,8,6.4,"carbon",0);q.e(17,10,6.6,3.4,"carbon",2);L.a(17,10,4,1.8,1,"#8a4a2c");L.r(16,10,2,1,"#ff8a2a");q.t(11,25,5,27,2,1.2,"carbon",0);q.t(23,25,29,27,2,1.2,"carbon",0);if(v)q.p([20,12,23,2,25,12],"carbon",1);[[12,18],[21,20],[15,23]].forEach(function(z){L.r(z[0],z[1],3,1,"#ff6a1f");L.p(z[0]+1,z[1],"#ffc23c")});V.polvea(L,CZ,CZ2,.5,v)})};
A.lena=function(){return pz("lena",44,30,function(q,L){[[9,24],[20,24],[31,24],[14.5,15],[25.5,15],[20,6.6]].forEach(function(z,i){q.e(z[0],z[1],5.6,5,"madera",function(x,y){var d=MA.sqrt((x-z[0])*(x-z[0])+(y-z[1])*(y-z[1])*1.2);return d>4.4?1:fl(d)%2?3:2})});L.r(36,20,7,9,RA.madera[1]);V.polvea(L,CZ,CZ2,.5,2)})};
/* pipa de los brigadistas forestales */
A.pipa=function(){return pz("pipa",98,58,function(q,L){var R="rojo";L.r(6,44,86,5,K);q.f(26,8,92,44,function(x,y){var a=MA.max(0,MA.abs(x-59)-26),b=y-26;return a*a+b*b<300&&x<92},function(x,y){return y<13?4:y<20?3:y<32?2:1},"cal");for(var i=0;i<3;i++)L.r(38+i*18,10,1,33,RA.cal[1]);L.r(30,24,58,7,RA.rojo[2]);L.r(30,24,58,1,RA.rojo[4]);L.t("BRIGADA",44,25,"#fff0d8");q.p([2,45,2,28,9,14,25,14,25,45],R,function(x,y){return y<17?4:x<5?3:x>22?1:2});L.y([5,28,10,17,20,17,20,28],"#1c2a4a");L.y([6,27,10,18,13,18,9,27],"#6a90c8");L.r(3,32,3,5,"#fff0a0");L.r(2,40,24,3,RA.metal[2]);L.r(2,40,24,1,RA.metal[4]);[14,62,80].forEach(function(x){L.e(x,48,8,8,K);L.e(x,48,6.6,6.6,"#241c34");L.e(x,48,3,3,RA.metal[3]);L.p(x-1,47,RA.metal[4])});L.r(10,9,12,5,"#1a1430");L.r(11,10,5,3,"#ff3d4d");L.r(17,10,4,3,"#3a6aff");q.t(88,34,95,46,1.6,1.6,"naranja",0);V.polvea(L,CZ,CZ2,.55,6)})};
A.tienda=function(){return pz("tiendaB",64,46,function(q,L){q.p([4,44,30,6,58,44],"naranja",function(x,y){return x<30-(44-y)*.12?3:1});q.p([20,44,30,10,40,44],"naranja",4);L.y([25,44,30,16,35,44],"#5a2414");L.y([27,44,30,22,33,44],"#ffdf8a");L.l(30,6,4,44,RA.naranja[4]);L.l(4,44,0,45,"#c8bcd0");L.l(58,44,63,45,"#c8bcd0");L.r(29,2,2,5,RA.madera[3]);V.polvea(L,CZ,CZ2,.6,1)})};
A.farol=function(){return pz("farolV",22,62,function(q,L){L.r(9,16,4,44,RA.metal[1]);L.r(9,16,1,44,RA.metal[3]);L.r(5,57,12,4,RA.metal[1]);L.r(5,57,12,1,RA.metal[3]);L.r(8,30,6,2,RA.metal[2]);L.y([5,6,17,6,14,16,8,16],"#ffcf6a");L.y([7,7,10,7,10,15,9,15],"#fff4c0");L.r(4,4,14,3,RA.metal[1]);L.r(4,4,14,1,RA.metal[3]);L.y([6,4,16,4,11,0],RA.metal[2]);L.r(10,6,1,10,RA.metal[1])})};
/* puesto de tlacoyos */
A.puesto=function(){return pz("tlacoyos",82,72,function(q,L){var i;L.r(6,26,3,45,RA.metal[2]);L.r(73,26,3,45,RA.metal[2]);q.p([2,26,10,8,72,8,80,26],"rojo",function(x,y){return (fl((x-2)/9)%2?2:4)-(y>22?1:0)});for(i=0;i<9;i++){L.r(2+i*9,26,8,5,i%2?RA.rojo[2]:"#e8e2dc");L.r(4+i*9,31,4,1,i%2?RA.rojo[1]:"#b8a8b8")}L.r(12,34,58,12,"#1c1028");L.r(13,35,56,10,"#5a2438");L.t("TLACOYOS",25,38,"#ffd86a");q.b(8,50,66,20,"anil",2);L.r(8,50,66,4,"#e8e2dc");for(i=0;i<8;i++)L.r(12+i*8,58,4,8,RA.anil[1]);L.e(30,49,14,4,K);L.e(30,48,13,3.2,"#3a3448");[[22,47],[29,48],[36,47]].forEach(function(z){L.e(z[0],z[1],3.4,1.6,"#3a5a9a");L.r(z[0]-2,z[1]-1,3,1,"#8ab0d8")});L.e(54,47,4,3,"#8a2a34");L.e(54,45.6,3,1.4,"#e0584a");L.e(64,47,4,3,"#2e6a50");L.e(64,45.6,3,1.4,"#94c484");L.r(29,51,4,2,"#ff8a2a");V.polvea(L,CZ,CZ2,.5,4)})};
/* corral con borregos: saltan cuando tiembla */
A.corral=function(){return pz("corral",104,50,function(q,L){var i;for(i=0;i<6;i++){L.r(4+i*19,6,3,16,RA.madera[1]);L.r(4+i*19,6,1,16,RA.madera[3])}L.r(2,10,100,2,RA.madera[2]);L.r(2,16,100,2,RA.madera[1]);L.r(20,24,30,6,"#8a6a3c");L.r(20,24,30,2,"#d0a862")})};
A.cercaB=function(){return pz("cercaB",104,20,function(q,L){for(var i=0;i<6;i++){L.r(4+i*19,1,3,19,RA.madera[2]);L.r(4+i*19,1,1,19,RA.madera[4]);L.r(4+i*19,0,3,1,CZ)}L.r(2,5,100,2,RA.madera[3]);L.r(2,7,100,1,RA.madera[1]);L.r(2,12,100,2,RA.madera[2]);L.r(2,14,100,1,RA.madera[0])})};
A.borrego=function(){return pzs("borrego",4,26,22,function(q,L,f){var c=f===1?1:0;L.r(7,15,2,6,K);L.r(17,15,2,6,K);q.e(13,10,9,6.4,"lana",0,{tx:TX.lana});q.e(21,9+c*3,3.4,3.4,"carbon",1);L.p(22,8+c*3,"#ffffff");L.r(19,6+c*3,2,2,RA.lana[4]);if(f===3)L.r(11,21,8,1,"#000000")})};
/* ---------- estación de monitoreo ---------- */
A.caseta=function(){return pz("casetaV",196,128,function(q,L){var M=RA.metal,i,j;
 /* azotea con equipo */L.r(4,16,188,48,"#4a5070");for(j=0;j<48;j++)for(i=0;i<188;i++){var n=tn((i+4)&127,(j+16)&127,16,128,185);if(n>.7)L.p(4+i,16+j,"#5c6284");else if(n<.28)L.p(4+i,16+j,"#3c4260")}for(i=0;i<5;i++)L.r(4+i*47,16,1,48,"#2c3250");L.r(4,14,188,3,M[4]);L.r(4,14,2,50,M[3]);L.r(189,14,3,50,M[1]);L.r(4,61,188,4,M[3]);L.r(4,64,188,1,K);
 [[16,28],[52,26]].forEach(function(z){q.b(z[0],z[1],28,18,"metal",3);L.e(z[0]+9,z[1]+10,6,6,"#1c2036");for(var k=0;k<4;k++)L.l(z[0]+9,z[1]+10,z[0]+9+cs(k*1.57+.5)*5,z[1]+10+sn(k*1.57+.5)*5,M[2],2);L.r(z[0]+18,z[1]+5,7,1,M[1]);L.r(z[0]+18,z[1]+8,7,1,M[1])});q.b(96,24,40,24,"anil",1);for(i=0;i<4;i++)L.r(97+i*10,25,1,22,"#0e1638");L.r(97,36,38,1,"#0e1638");L.y([98,26,106,26,99,34],"#5c8ccc");
 [[150,30],[166,24],[180,32]].forEach(function(z){L.r(z[0],z[1]-14,2,26,M[3]);L.r(z[0]-3,z[1]-10,8,1,M[4]);L.r(z[0]-2,z[1]-6,6,1,M[4]);L.r(z[0]-2,z[1]+10,6,3,M[1])});
 /* fachada */L.r(4,65,188,62,M[2]);L.r(4,65,188,3,"#141629");for(i=0;i<31;i++){L.r(6+i*6,68,1,58,M[1]);L.r(7+i*6,68,1,58,M[3])}L.r(4,65,2,62,M[3]);L.r(189,65,3,62,M[0]);for(i=0;i<38;i++)L.r(4+i*5,120,i<37?5:3,6,i%2?"#241c34":"#e8b03a");L.r(4,119,188,1,K);
 L.r(48,68,92,13,K);L.r(49,69,90,11,"#103a34");L.T("DON GOYO",70,71,"#8affb8","#0c241e",0);
 /* ventanal de monitores */L.r(14,84,82,32,K);L.r(15,85,80,30,"#0a1c24");for(i=0;i<3;i++){L.r(18+i*26,88,23,16,"#123a34");L.r(18+i*26,88,23,1,"#3a8a78")}L.r(15,107,80,8,"#2c3250");L.r(15,107,80,1,M[3]);[24,50,76].forEach(function(X){L.e(X,107,3.4,4,"#1a1430");L.r(X-4,111,9,4,"#1a1430")});
 /* puerta y lector */L.r(108,82,28,44,K);L.r(110,84,24,42,M[3]);L.r(110,84,2,42,M[4]);L.r(131,84,3,42,M[1]);L.r(114,89,16,12,"#1c3a5a");L.y([115,99,121,90,125,90,119,99],"#5c8ccc");L.r(128,106,3,3,"#ff3d4d");L.r(138,100,6,9,K);L.r(139,101,4,4,"#3dff7a");
 q.b(152,86,32,28,"metal",2);for(i=0;i<4;i++)L.r(155,91+i*5,26,2,M[0]);L.r(155,89,3,1,"#ffc23c");V.polvea(L,CZ,CZ2,.36,9);for(i=0;i<44;i++){var X2=8+hs(i,1,8)*178,w=3+hs(1,i,8)*9;if(tn(rd(X2)&127,20,16,128,186)>.45)L.r(X2,17+hs(i,2,8)*7,w,2,CZ)}})};
/* torre por donde se metió la señal: cables vivos y un cristal rosa enredado */
A.torre=function(){return pz("torreV",84,206,function(q,L){var M=RA.metal,i,y;for(y=20;y<204;y+=1){var w=6+(y-20)*.142;L.r(42-w,y,3,1,M[3]);L.r(42-w,y,1,1,M[4]);L.r(42+w-2,y,3,1,M[1])}for(i=0;i<9;i++){var a=24+i*20,b=a+20,wa=6+(a-20)*.142,wb=6+(b-20)*.142;L.l(42-wa,a,42+wb,b,M[2],2);L.l(42+wa,a,42-wb,b,M[1],2);L.r(42-wb,b-1,wb*2,2,M[3]);L.r(42-wb,b+1,wb*2,1,M[0])}L.r(40,2,4,20,M[2]);L.r(40,2,1,20,M[4]);
 /* tambores y platos */[[22,70,1],[60,86,-1],[18,118,1]].forEach(function(z){q.e(z[0],z[1],10,10,"cal",0);q.e(z[0]+z[2],z[1]+1,6.4,6.4,"metal",1);L.r(z[0]-1,z[1]-1,3,3,M[4])});L.r(26,46,32,3,M[2]);[28,36,46,54].forEach(function(x){L.r(x,36,2,20,M[4]);L.r(x+1,36,1,20,M[1])});
 /* la señal de NEONIA */q.p([50,20,58,26,55,44,47,48,43,30],["#4a0c50","#9a1c8a","#ff4fd8","#ff8ae8","#ffe0fa"],function(x,y){return x<49?4:x>54?1:x+y*.4>66?2:3});q.p([42,26,36,34,40,46,45,38],["#4a0c50","#9a1c8a","#ff4fd8","#ff8ae8","#ffe0fa"],2);var X=46;for(i=0;i<150;i++){y=48+i;X=42+sn(i*.13)*(7+i*.07);L.r(X,y,2,1,i%9<2?"#ffb0f0":"#d83ab8");if(i%31===12){L.e(X,y,3,3,"#ff4fd8");L.p(X-1,y-1,"#ffffff")}}
 [8,62].forEach(function(x){q.b(x,196,14,9,"cal",1)})})};
A.dish=function(){var o=pzs("dishV",12,64,78,function(q,L,f){var a=f/12*TAU,c=cs(a),s=sn(a),M=RA.metal;q.p([24,76,29,44,35,44,40,76],"metal",function(x){return x<30?3:1});q.b(18,72,28,5,"cal",1);q.b(26,40,12,8,"metal",2);var w=MA.max(5,MA.abs(s)*22),X=32+c*5,Y=26;if(s>0){/* de frente */q.e(X,Y,w,19,"cal",function(x,y){return V.paso(V.luz(-(x-X)/w,-(y-Y)/19)+.12)});q.e(X+c*2,Y,w*.55,10,"cal",1,{sl:1});L.l(X,Y,X+c*14,Y+6,M[1],2);L.e(X+c*14,Y+6,2.6,2.6,"#ff8a2a")}else{q.e(X+c*14,Y+6,2.4,2.4,"naranja",0);L.l(X,Y,X+c*14,Y+6,M[1],2);q.e(X,Y,w,19,"cal",function(x,y){return MA.max(0,V.paso(V.luz((x-X)/w,(y-Y)/19))-1)});q.b(X-4,Y-4,8,10,"metal",1)}});var c=o[0];c.cuadros=o;c.cps=1.6;return c};
/* sismógrafo de tambor, de los que rascan el papel */
A.sismo=function(){return pz("sismoV",86,62,function(q,L){q.b(4,40,78,20,"madera",2);L.r(8,45,70,1,RA.madera[1]);L.r(8,52,70,1,RA.madera[1]);L.r(10,47,8,4,"#dcaa4a");q.b(8,8,6,32,"metal",2);q.b(72,8,6,32,"metal",2);q.f(14,10,72,38,function(x,y){return x>14&&x<72&&y>10&&y<38},function(x,y){return y<13?4:y<29?3:y<34?2:1},"cal");for(var i=0;i<6;i++)L.r(15,14+i*4,56,1,RA.cal[2]);L.e(76,24,5,5,"#b0762c");L.e(75,23,3,3,"#f6da8c")})};
A.panel=function(){return pz("panelSV",66,46,function(q,L){L.r(14,32,3,13,RA.metal[2]);L.r(48,32,3,13,RA.metal[2]);q.p([2,34,12,6,64,6,54,34],"anil",function(x,y){return x+y<34?3:1});for(var i=0;i<5;i++)L.l(12+i*10.4,6,2+i*10.4,34,"#8a9cc8");L.l(7,20,59,20,"#8a9cc8");L.l(2,34,54,34,RA.metal[4],2);V.polvea(L,CZ,CZ2,.3,3);for(i=0;i<14;i++)L.r(16+hs(i,3,2)*36,9+hs(3,i,2)*10,4+hs(i,5,2)*8,2,CZ)})};
A.tripie=function(){return pz("tripieV",28,44,function(q,L){L.l(14,18,4,43,RA.metal[2],2);L.l(14,18,24,43,RA.metal[1],2);L.l(14,18,14,42,RA.metal[3],2);q.b(6,6,16,12,"ocre",2);L.e(9,12,2.6,2.6,"#1c2a4a");L.p(8,11,"#9cc4e8");L.r(16,9,3,2,"#1a1430");L.r(13,0,2,6,RA.metal[3])})};
A.tambos=function(){return pz("tambosV",44,38,function(q,L){[[2,8,"anil"],[22,10,"rojo"]].forEach(function(z){q.f(z[0],z[1],z[0]+18,z[1]+27,function(x,y){return x>z[0]&&x<z[0]+18&&y>z[1]&&y<z[1]+27},function(x,y){return x<z[0]+4?3:x<z[0]+7?4:x>z[0]+13?1:2},z[2]);L.r(z[0],z[1]+8,18,1,K);L.r(z[0],z[1]+18,18,1,K);q.e(z[0]+9,z[1]+1,8.6,3,z[2],3)});V.polvea(L,CZ,CZ2,.4,6)})};
/* ---------- campo de lava ---------- */
A.basalto=function(v){return pz("basalto"+v,74,[84,70,58][v],function(q,L){var H=[84,70,58][v],b=H-3,C=[[[14,40],[24,62],[35,74],[46,58],[57,44]],[[12,34],[23,46],[34,60],[45,52],[56,36],[64,22]],[[18,30],[30,48],[42,40],[54,26]]][v];C.forEach(function(z,i){var x=z[0],h=z[1],y=b-h;q.p([x-6.4,y+3,x-6.4,b-MA.abs(i-2),x,b+2-MA.abs(i-2),x+6.4,b-MA.abs(i-2),x+6.4,y+3],"roca",function(X,Y){return X<x-2.4?3:X<x+2.6?2:1},{tx:function(X,Y){return (Y+i*7)%15===0?-1.6:(Y+i*7)%15===1?.8:0}});q.p([x-6.4,y+3,x-3.2,y,x+3.2,y,x+6.4,y+3,x+3.2,y+6,x-3.2,y+6],"roca",4)});/* grieta caliente al pie */for(var i=0;i<18;i++)L.r(12+i*2.8,b-4+rd(sn(i*1.3)*2),2,1,i%4?"#c84a1c":"#ff9a3c");V.polvea(L,CZ,CZ2,.4,v+5)})};
A.roca=function(v){return pz("rocaV"+v,[40,30,48,34][v%4],[34,24,34,30][v%4],function(q,L){var w=[40,30,48,34][v%4],h=[34,24,34,30][v%4],P=[],n=9;for(var i=0;i<n;i++){var a=i/n*TAU+.2,r=.82+hs(i,v,11)*.2;P.push(w/2+cs(a)*w*.46*r,h/2+1+sn(a)*h*.44*r)}q.p(P,v===1||v===3?"lava":"roca",function(x,y){var d=(x-w*.3)*.05+(y-h*.28)*.085;return d<.05?4:d<.42?3:d<1?2:d<1.6?1:0},{tx:TX.roca});if(v===1||v===3){for(i=0;i<9;i++)L.r(w*.3+i*w*.05,h*.5+sn(i*1.7+v)*3,3,1,i%3?"#ff6a1f":"#ffc23c");L.r(w*.55,h*.3,1,5,"#ff6a1f")}else V.polvea(L,CZ,CZ2,.4,v+8)})};
/* madriguera grande: a veces se asoman unos ojos */
A.cueva=function(){return pz("cuevaV",88,60,function(q,L){q.f(2,4,86,58,function(x,y){var a=(x-44)/42,b=(y-58)/(52+sn(x*.2)*2);return a*a+b*b<1&&y<58},function(x,y){return V.paso(V.luz((x-44)/42,(y-40)/40))},"roca",{tx:TX.roca});q.f(22,22,66,58,function(x,y){var a=(x-44)/20,b=(y-58)/(32+sn(x*.5)*2);return a*a+b*b<1&&y<58},function(x,y){return y<30?1:0},"carbon");L.r(26,55,38,3,"#241c34");[[14,54],[70,55],[60,57]].forEach(function(z){L.e(z[0],z[1],4,2.4,RA.roca[2]);L.r(z[0]-3,z[1]-2,4,1,RA.roca[4])});V.polvea(L,CZ,CZ2,.4,7)})};
/* ---------- nieve ---------- */
A.refugio=function(){return pz("refugioV",112,112,function(q,L){var i;q.p([4,108,56,6,108,108],"madera",function(x,y){return 0});q.p([16,108,56,26,96,108],"madera",function(x,y){return fl(x)%9===0?0:fl(x)%9===1?3:2});q.p([0,108,52,4,60,4,18,108],"naranja",function(x,y){var k=fl((108-y)/9)%2;return x<52-(y-4)*.48+5?3:2});q.p([112,108,60,4,52,4,94,108],"naranja",1);/* nieve en el techo */for(i=0;i<60;i++){var y=6+i*1.5,X=54-(y-4)*.5,w=13+tn(i*2,3,16,128,191)*9-i*.1;L.r(X-1,y,MA.max(3,w*.6),2,NV);L.r(X+1,y+2,MA.max(2,w*.45),1,NV2);L.r(111-X-w*.36,y,MA.max(2,w*.36),2,NV2)}L.e(56,6,8,4,NV);
 L.r(44,74,24,34,K);L.r(46,76,20,32,RA.madera[3]);for(i=0;i<4;i++)L.r(46+i*5,76,1,32,RA.madera[1]);L.r(61,92,2,3,"#dcaa4a");L.e(56,56,11,10,K);L.e(56,56,9.6,8.6,"#ffbe52");L.e(54,54,6,4.6,"#ffe48a");L.r(55,47,2,18,K);L.r(46,55,20,2,K);L.r(38,66,36,7,K);L.r(39,67,34,5,"#2a1430");L.t("REFUGIO",42,67,"#ffe0a0");for(i=0;i<9;i++){L.r(8+i*11,104+(i%2),10,5,NV);L.r(8+i*11,108,10,2,NV2)}})};
A.hielo=function(v){return pz("hieloV"+v,56,60,function(q,L){[[[12,28],[24,46],[36,54],[46,30]],[[10,36],[22,24],[34,48],[46,38]]][v].forEach(function(z,i){var x=z[0],h=z[1],b=57;q.p([x-7,b,x-3,b-h*.6,x+1,b-h,x+5,b-h*.5,x+8,b],"hielo",function(X,Y){return X<x-1?(X<x-4?3:4):X<x+3?2:1})});for(var i=0;i<6;i++)L.e(6+i*9,56,6,3,i%2?NV:NV2)})};
/* muñeco de nieve en honor al volcán: sombrero, sarape y bigote */
A.muneco=function(){return pz("munecoV",44,58,function(q,L){q.e(22,46,15,11,"nieve",0);q.e(22,30,11,9.6,"nieve",0);q.p([10,33,34,33,36,46,8,46],"rojo",function(x,y){return fl(y/3)%2?2:3});for(var i=0;i<7;i++)L.r(9+i*4,40,2,3,["#ffc23c","#3a8aa8"][i%2]);q.e(22,18,9,8.4,"nieve",0);L.r(17,16,2,3,K);L.r(25,16,2,3,K);L.l(21,19,27,20,"#ff8a2a",2);q.p([22,21,14,23,11,27,17,26,22,24,27,26,33,27,30,23],"carbon",2);q.e(22,10,15,3.4,"paja",0);q.p([15,10,17,1,27,1,29,10],"paja",function(x){return x<20?4:x>26?1:3});L.r(16,7,13,2,"#a02a34");L.l(8,38,1,28,RA.madera[2],2);L.l(36,38,43,30,RA.madera[2],2)})};
/* mojonera de piedras con listones */
A.mojon=function(){return pz("mojonV",44,50,function(q,L){[[22,44,17,5.4],[21,35,13,5],[23,27,10.4,4.4],[21,20,7.4,3.6],[22,14,4.4,2.8]].forEach(function(z,i){q.e(z[0],z[1],z[2],z[3],"roca",0,{tx:TX.roca})});L.r(21,1,2,12,RA.madera[3]);L.e(8,46,3,2.4,"#ff8a2a");L.e(36,46,3,2.4,"#ffc23c");V.polvea(L,NV,NV2,.45,2)})};
function liston(){return pzs("liston",6,26,22,function(q,L,f){["#ff5a8a","#ffc23c","#3ac0d8"].forEach(function(c,k){for(var i=0;i<22;i++){var y=3+k*5+sn(i*.42-f/6*TAU+k)*(i*.13)+i*.12;L.r(i,y,1,2,i%6<1?PX.mix(c,"#ffffff",.4):c)}})},1)}
A.baranda=function(){return pz("barandaV",100,32,function(q,L){for(var i=0;i<6;i++){q.b(2+i*19,6,5,25,"madera",2)}L.r(0,9,100,5,RA.madera[2]);L.r(0,9,100,1,RA.madera[4]);L.r(0,13,100,1,RA.madera[0]);L.r(0,20,100,4,RA.madera[2]);L.r(0,20,100,1,RA.madera[3]);V.polvea(L,NV,NV2,.4,4)})};
A.telesc=function(){return pz("telescV",34,48,function(q,L){q.b(14,24,6,22,"metal",2);q.b(9,44,16,4,"metal",1);q.t(7,20,28,10,5,7,"anil",0);L.e(29,9,4,6,"#1c2a4a");L.e(28,7,2,3,"#9cc4e8");q.e(6,20.6,3,4,"metal",1);L.r(14,27,6,4,"#ffc23c")})};
/* ---------- el labio del cráter: roca que brilla por dentro ---------- */
A.crater=function(){return pz("craterV",704,168,function(q,L){var x,y,R=RA.roca,Q=RA.lava;for(x=0;x<704;x++){var a=MA.abs(x-352)/352,n=tn((x)&127,9,32,128,195)*13+tn(x&127,40,8,128,196)*6,top=26+a*a*64+n-(MA.abs(x-352)<40?-(40-MA.abs(x-352))*.7:0),bo=(a>.9?126-(a-.9)*300:126)+tn((x+40)&127,3,16,128,197)*7;for(y=rd(top);y<bo;y++){var v=(y-top)/(bo-top),z=tn((x+(y>>2))&127,(y>>2)&127,16,128,198),z2=tn((x+(y>>2)+4)&127,(y>>2)&127,16,128,198),c=(y+17*tn(x&127,y&127,32,128,194)+hs(x>>5,3,7)*9)%19,t=v<.06?4:c<1.4&&hs(x>>4,fl(y/19),8)>.35?0:z>z2+.05?3:z<z2-.06?1:2;if(a<.5&&v<.34-a*.4)L.p(x,y,Q[MA.min(4,t+(v<.12?1:0))]);else L.p(x,y,R[MA.max(0,t-(y>bo-9?1:0))])}}
 /* nieve en las repisas de los lados */for(x=1;x<703;x++){a=MA.abs(x-352)/352;if(a<.34)continue;for(y=0;y<150;y++)if(L.g(x,y)){var h=2+tn((x*2)&127,7,16,128,193)*(6+a*9);L.r(x,y,1,h,NV2);L.r(x,y,1,h*.55,NV);break}}},1)};
V.campana=campana;V.foquin=foquin;V.liston=liston;
})(window.N);
/* ================= EL MAPA: cielo y ciudad por debajo, lava viva, y cada cosa en su lugar ================= */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.A||!V.A.crater)return;var M=N.MAP,A=V.A,Z=V.Z,tn=V.tn,hs=V.hs,ell=V.ell,RN=V.RN,U=N.MUROS,u=U.u,Lz=U.Lz,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,W=2560,HH=1920,CS=16,K="#07050e",B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
/* ---------- la lava: 5 grados de enfriado × 8 cuadros en una sola hoja ---------- */
var LAV=null;
function lava(){if(LAV)return LAV;var t0=performance.now(),L=new Lz(512,320),d=L.d,C=["#e4963a","#de7c2a","#d45e22","#c4481e","#a4301e","#7e2020","#5a1822","#3c1020"].map(u),R=["#0e0b18","#1d1828","#2e2636","#453646","#7a3020","#d8501e"].map(u),TH=[.24,.35,.52,.68,.9];
 for(var c=0;c<5;c++)for(var f=0;f<8;f++)for(var y=0;y<64;y++)for(var x=0;x<64;x++){var a=tn(x,(y-f*8+128)&63,16,64,201),b=tn((x+f*8)&63,(y-f*16+128)&63,8,64,202),z=tn(x,y,16,64,203),v=a*.64+b*.36,th=TH[c],q,e=v-th;
  if(c===4){var s=MA.abs(z-.5),k=tn(x,y,8,64,204);q=s<.022?R[(tn(x,(y-f*8+128)&63,32,64,205)>.5)?5:4]:s<.06?R[0]:k>.62?R[3]:k<.34?R[1]:R[2]}
  else if(e<0)q=c>1?(e>-.03?R[5]:e>-.06?R[4]:tn(x,y,8,64,204)>.6?R[2]:R[1]):(e>-.05?C[5]:e>-.12?C[6]:C[7]);
  else q=e<.03?C[4]:e<.1?C[3]:e<.24?C[2]:e<(c?.36:.38)?C[1]:C[0];d[(c*64+y)*512+f*64+x]=q}
 LAV=L.cv();V.ms.lava=rd(performance.now()-t0);return LAV}V.lava=lava;
/* ---------- lo que se ve a lo lejos: luna, la Mujer Dormida y la ciudad ---------- */
var CIE=null,TIT=[],BW=1500,BH=1080;
function cielo(){if(CIE)return CIE;var t0=performance.now(),L=new Lz(BW,BH),d=L.d,x,y,i,k,rn=RN(77),S=["#0a0a2c","#0e1040","#161a58","#202a70","#343a84","#54488c","#7a5684","#9a6274"].map(u);
 for(y=0;y<200;y++)for(x=0;x<BW;x++){var v=MA.pow(y/200,1.25)*7+((B4[(x&3)+(y&3)*4]+.5)/16-.5)*.9;d[y*BW+x]=S[cl(rd(v),0,7)]}
 for(i=0;i<260;i++){x=fl(rn()*BW);y=fl(MA.pow(rn(),1.3)*170);k=rn();L.r(x,y,1,1,k>.8?"#e8ecff":k>.4?"#8a90d8":"#5a60b0");if(k>.95){L.r(x-1,y,3,1,"#a8b4ff");L.r(x,y-1,1,3,"#a8b4ff");L.p(x,y,"#ffffff")}}
 /* luna con halo de tramado */var mx=226,my=58;for(y=-58;y<59;y++)for(x=-58;x<59;x++){var r=MA.sqrt(x*x+y*y);if(r<24||r>57)continue;if((1-(r-24)/33)*9>B4[(x+64&3)+(y+64&3)*4]+2)L.p(mx+x,my+y,r<38?"#4a56a8":"#2c3684")}L.e(mx,my,23,23,"#c8d0f0");L.e(mx-2,my-2,20,20,"#eef2ff");[[-9,-6,5,4],[6,3,6,5],[-3,10,4,3],[9,-10,3,2.4],[-13,5,3,3]].forEach(function(q){L.e(mx+q[0],my+q[1],q[2],q[3],"#c0c8ea");L.e(mx+q[0]+.8,my+q[1]+.8,q[2]*.7,q[3]*.7,"#d4daf4")});
 /* nubes de ceniza alargadas, con filo de luna */[[330,46,150],[60,104,110],[600,74,190],[930,40,170],[1200,92,200],[760,120,140]].forEach(function(q,n){for(i=0;i<6;i++){var w=q[2]*(1-i*.13),yy=q[1]+i*2;L.r(q[0]-w/2+sn(n+i)*16,yy,w,2,i===0?"#6a70b4":i<3?"#3a3c80":"#2a2a66")}});
 /* la Mujer Dormida: frente, nariz, pecho, manos, rodillas y pies */
 var P=[[0,0],[36,16],[66,30],[84,43],[100,49],[108,48],[113,54],[117,46],[121,49],[125,45],[131,47],[141,35],[153,32],[168,39],[186,55],[201,57],[217,50],[238,41],[264,42],[292,46],[318,43],[340,47],[360,57],[376,54],[400,42],[432,33],[445,38],[453,43],[461,36],[474,20],[512,10],[560,0]],bx=30,by=194;
 function alt(z){for(var j=0;j<P.length-1;j++)if(z<=P[j+1][0]){var q=(z-P[j][0])/(P[j+1][0]-P[j][0]);q=q*q*(3-2*q);return P[j][1]+(P[j+1][1]-P[j][1])*q}return 0}
 for(x=0;x<560;x++){var h=alt(x)*1.12+tn(x&127,4,8,128,211)*2,hd=alt(x+4)-alt(x-4);for(y=0;y<h;y++){var Y=rd(by-h+y),n=tn((x+y)&127,(y*2)&127,16,128,212)*16+tn((x+(y>>1))&127,y&127,8,128,213)*8,ni=y<h*.66-n*.6+6,lz=hd+(tn((x+y)&127,(y>>1)&127,16,128,214)-.5)*5;L.p(bx+x,Y,y<2?"#eef4ff":ni?(lz>1.4?"#d0dcfa":lz>-1.6?"#a4b6e6":"#6a7cbc"):(lz>.4?"#4a5596":"#303876"))}}
 /* otros cerros y el bosque del valle */
 for(x=0;x<BW;x++){h=14+tn((x>>1)&127,9,32,128,215)*26+(x>560?tn((x>>2)&127,3,32,128,216)*34:0);L.r(x,200-h*.7,1,h*.7+6,"#262a66")}
 for(x=0;x<BW;x++){h=8+tn(x&127,2,32,128,217)*14+((x*7)%5)*.8;L.r(x,206-h,1,60+h,"#141a46");if(x%5===0){L.r(x,204-h-3,1,4,"#141a46")}}
 for(y=206;y<BH;y++)for(x=0;x<BW;x++){var n1=tn((x>>2)&127,(y>>1)&127,32,128,218);d[y*BW+x]=y<262&&d[y*BW+x]===u("#141a46")?u(n1>.5?"#141a46":"#101440"):u(n1>.62?"#171340":n1>.38?"#120f36":"#0d0b2c")}
 /* la ciudad: calles en cuadrícula que se acercan */
 var row=0,LC=["#ffb85a","#ffd890","#ff9a3c","#fff0c8","#ff7ac0","#5ad8f0"];y=236;while(y<BH-6){var f=(y-236)/(BH-236),sp=3+f*24,sx=4+f*30,o=(row%2)*sx*.5;for(x=o;x<BW;x+=sx){var z1=tn((x/5|0)&127,(y/4|0)&127,16,128,219)*.6+tn((x/11|0)&127,(y/9|0)&127,16,128,220)*.4,q=hs(rd(x),row,31);if(z1<.36)continue;if(q<(f>.3?.84:.62)+(z1-.36)*1.6){var c=LC[q<.18?0:q<.32?1:q<.44?2:q<.5?3:hs(row,rd(x),3)>.88?4:hs(row,rd(x),4)>.88?5:0],s=f>.42?2:1;if(f>.24&&q<.3){/* azotea con ventanas */var w=rd(sx*.62),hh=rd(sp*.62);L.r(x,y-hh,w,hh,"#1c1a4c");L.r(x,y-hh,w,1,"#34347a");for(k=0;k<w-3;k+=4)if(hs(rd(x)+k,row,5)>.45)L.r(x+2+k,y-hh+3,s,s,c)}L.r(x-1,y+1,s,s,c);if(q<.06)TIT.push([rd(x-1),y+1,s])}}row++;y=rd(y+sp)}
 /* avenidas con luz continua */[[[80,262],[420,520],[520,1080]],[[1490,280],[1010,430],[640,760],[300,1080]],[[700,246],[860,520],[1240,1080]],[[0,700],[700,640],[1500,820]]].forEach(function(p){for(var j=0;j+1<p.length;j++){var A0=p[j],B0=p[j+1],l=MA.hypot(B0[0]-A0[0],B0[1]-A0[1]);for(k=0;k<l;k+=3){var X=A0[0]+(B0[0]-A0[0])*k/l,Y=A0[1]+(B0[1]-A0[1])*k/l+sn(k*.02)*6,g0=(Y-236)/844;L.r(X,Y,g0>.4?2:1,1,k%4<2?"#ffc26a":"#c8703a");if(g0>.3)L.r(X+4+g0*7,Y+1,1,1,"#c8703a")}}});
 /* las torres de NEONIA allá en medio */for(i=0;i<17;i++){x=850+i*9+rn()*4;h=14+rn()*34*(1-MA.abs(i-8)/11);L.r(x,250-h,7,h,"#17124a");L.r(x,250-h,7,1,i%2?"#ff4fd8":"#2cf5ff");for(k=3;k<h-2;k+=4)if(rn()>.35)L.r(x+1+fl(rn()*4),250-h+k,2,1,i%3?"#ff8ae0":"#8ff0ff")}
 CIE=L.cv();V.ms.cielo=rd(performance.now()-t0);return CIE}V.cielo=cielo;
/* ---------- debajo del piso ---------- */
function par(g,cx,cy,LW,LH,t){var m=this&&this.vlc?this:V.m;if(!m||!m.vlc)return;var i,j,x,y,b;
 /* cielo y ciudad, solo si hay hueco a la vista */var i0=fl(cx/128),i1=fl((cx+LW)/128),j0=fl(cy/128),j1=fl((cy+LH)/128),hay=0;for(j=j0;j<=j1&&!hay;j++)for(i=i0;i<=i1;i++)if(i<0||j<0||i>=20||j>=15||m.vac[j*20+i]){hay=1;break}
 if(hay){var c=cielo(),X=rd(cx*.2),Y=rd(cy*.29);X=cl(X,0,MA.max(0,BW-LW));Y=cl(Y,0,MA.max(0,BH-LH));g.drawImage(c,-X,-Y);if(!(N.GFX&&N.GFX.q<1))for(i=fl(t*3)%4;i<TIT.length;i+=4){b=TIT[i];x=b[0]-X;y=b[1]-Y;if(x<0||y<0||x>LW||y>LH)continue;if(hs(i,fl(t*2+i*.37),5)>.55)px(g,x,y,b[2],b[2],"#241c50")}
  /* luces rojas de las torres y un avión que cruza */if(fl(t*1.4)%2)px(g,921-X,196-Y,2,2,"#ff3d4d");x=((t*9)%(BW+200))-60-X;y=34+sn(t*.05)*8-Y;px(g,x,y,2,1,"#ffffff");if(fl(t*2)%2)px(g,x+4,y,1,1,"#ff5a5a")}
 /* lava */var L=lava(),F=fl(t*(Z.c<1?8:Z.c>3?2.5:5.5)),BL=m.blq;for(i=0;i<BL.length;i++){b=BL[i];if(b[0]>cx+LW||b[1]>cy+LH||b[0]+64<cx||b[1]+64<cy)continue;var k=cl(rd(Z.c+(Z.dc||0)*((b[1]-900)/900)),0,4),f=(F%8)*64;if(!b[2])g.drawImage(L,f,k*64,64,64,b[0]-cx,b[1]-cy,64,64);else for(j=0;j<b[2].length;j++){var q=b[2][j];g.drawImage(L,f+(q[0]&63),k*64+(q[1]&63),16,16,q[0]-cx,q[1]-cy,16,16)}}
 /* cascadas donde el río se acaba */[[1114,V.fondo(1142)-12,58],[2494,1062,22]].forEach(function(q){if(q[0]>cx+LW||q[1]>cy+LH||q[0]+60<cx||q[1]+90<cy)return;for(var z=0;z<5;z++){var w=q[2]-z*3-(z>2?(z-2)*4:0),k2=cl(rd(Z.c)+(z>1?z-1:0),0,3);g.drawImage(L,(fl(t*13)%8)*64+(w<56?4:0),k2*64+((z&3)<<4),w,16,rd(q[0]+z*2-cx+sn(t*7+z)*(z>2?1:0)),rd(q[1]+z*16-cy),w,16)}});
 /* hielo de La Dormida sobre el río */if(V.pintaHielo)V.pintaHielo(g,cx,cy,LW,LH,t)}
/* ---------- sombra y colocación ---------- */
function sombra(m,x,y,w,h){m.draw(function(g){g.globalAlpha=.42;ell(g,x+3,y-1,w,h||MA.max(3,w*.3),"#08051a");g.globalAlpha=1})}
function pon(m,im,x,y,pie,o){o=o||{};x=rd(x);y=rd(y);if(!o.ns)sombra(m,x,y,o.sw||im.width*.42,o.sh);var t=m.add({img:im,x:x-(im.width>>1),y:y-im.height+2,base:o.base==null?y:o.base,fade:o.fade,sinSombra:o.ss});if(o.mece)t.mece=1;if(pie)m.solid(x-pie[0]/2,y-pie[1],pie[0],pie[1]);return t}
/* ---------- con vida: todo lee la respiración ---------- */
function vida(){if(V._vida)return;V._vida=1;var i;
 [0,1,2,3].forEach(function(v){var c=A.casa(v);c.vivo=function(g,x,y,t,q){var wx=x+(v%2?62:24),s=x*.013+y*.007;if(fl(t*.7+s*9)%5===0)px(g,wx+9+fl(t*3)%9,y+73,4,11,"#a84a2c");if(fl(t*7+s*20)%17===0)px(g,wx,y+68,22,3,"#c8702c");if(v%2===0)V.humea(g,x+92,y+2,t,s*7,q>1?3:2)}});
 A.capilla().vivo=function(g,x,y,t,q,L){var a=Z.tem>0?1:.18,C=V.campana();[0,1].forEach(function(k){var f=1+rd(sn(t*(Z.tem>0?11:1.3)+k*1.9)*a*1.4);g.drawImage(C[cl(f,0,2)],x+50+k*22,y+20)});if(fl(t*9)%7)px(g,x+66,y+76,4,4,"#fff6c8");L.push([x+68,y+78,34,"#ffb03c",.2])};
 A.ofrenda().vivo=function(g,x,y,t,q,L){var F=V.fuego(0),n=A.velasOf;for(var k=0;k<n.length;k+=q<2?2:1)g.drawImage(F[fl(t*10+k*2.3)%6],0,6,13,12,x+n[k][0]-6,y+n[k][1]-11,13,12);V.humea(g,x+56,y+80,t*.8,.3,2,.5);L.push([x+56,y+70,64,"#ffa63c",.32])};
 A.semaforo().vivo=function(g,x,y,t,q,L){var s=Z.f==="calma"?0:Z.f==="exhala"||Z.f==="avisoEx"||Z.f==="jefe"?2:1,bl=Z.f.indexOf("aviso")===0?fl(t*6)%2:1;["v","a","r"].forEach(function(c,k){g.drawImage(V.foquin(c,2-k===2-s&&bl?1:0),x+15,y+[29,16,3][k])});if(bl)L.push([x+20,y+[34,21,8][s],30,["#3dff7a","#ffc62e","#ff3d4d"][s],.34])};
 A.horno().vivo=function(g,x,y,t,q,L){g.drawImage(V.fuego(0)[fl(t*11)%6],x+22,y+20);V.humea(g,x+48,y+3,t,.6,q>1?3:2);L.push([x+30,y+34,40,"#ff8a2a",.3])};
 A.puesto().vivo=function(g,x,y,t,q){V.humea(g,x+29,y+44,t*1.3,.2,2,.42)};
 A.corral().vivo=function(g,x,y,t){var B=A.borrego(),j=Z.tem>0;for(var k=0;k<3;k++){var s=k*2.1+1,f=j?0:[0,0,1,1,0,1][fl(t*2+s*3)%6],Y=y+[20,30,24][k]-(j?MA.abs(sn(t*9+s))*7:0);g.fillStyle="rgba(8,5,26,.4)";g.fillRect(x+[8,40,72][k]+2,y+[41,51,45][k],20,2);g.drawImage(B[f],x+[8,40,72][k]+rd(j?0:sn(t*.3+s)*5),rd(Y))}};
 A.tocon(0).vivo=A.tocon(1).vivo=function(g,x,y,t,q,L){var b=(sn(t*2+x)+1)*.5;if(b>.5){px(g,x+15,y+9,4,2,"#ffc23c");px(g,x+12,y+18,3,1,"#ffc23c")}V.humea(g,x+17,y+8,t*.7,x*.01,1,.4);L.push([x+17,y+12,22,"#ff6a1f",.14+b*.12])};
 [0,1].forEach(function(v){A.pinoF(v).vivo=function(g,x,y,t,q,L){V.humea(g,x+26,y+12,t,x*.013,q>1?3:1,.5);L.push([x+28,y+54,70,"#ff7a24",.34])}});
 A.pipa().vivo=function(g,x,y,t,q,L){var f=fl(t*5)%2;px(g,x+11,y+10,5,3,f?"#ff3d4d":"#5a1420");px(g,x+17,y+10,4,3,f?"#1c2a6a":"#4a8aff");L.push([x+16,y+10,38,f?"#ff3d4d":"#4a8aff",.26])};
 A.tienda().vivo=function(g,x,y,t,q,L){L.push([x+30,y+34,40,"#ffb040",.26])};
 A.caseta().vivo=function(g,x,y,t,q,L){var am=1+Z.tem*6,p,k,i;for(k=0;k<3;k++){g.fillStyle=Z.tem>0?"#ff6a5a":"#3dff9a";for(i=0;i<21;i+=q>1?1:2){p=t*3+i*.5+k*9;var a=sn(p*2.3)*sn(p*.7+k)*am;g.fillRect(x+19+k*26+i,rd(y+96+cl(a,-6,6)),1,1)}}if(fl(t*2)%2)px(g,x+155,y+89,3,1,"#ff3d4d");px(g,x+139,y+101+(fl(t*3)%4),4,1,"#b8ffc8");L.push([x+54,y+98,46,Z.tem>0?"#ff5a4a":"#3dff9a",.26]);L.push([x+94,y+74,30,"#8affb8",.14])};
 A.torre().vivo=function(g,x,y,t,q,L){if(fl(t*1.6)%2)px(g,x+39,y+1,6,4,"#ff3d4d");var k=(t*.8)%1;/* la señal sale en arcos */g.fillStyle="#ff4fd8";for(var j=0;j<2;j++){var r=8+((k+j*.5)%1)*26;g.globalAlpha=1-((k+j*.5)%1);for(var i=0;i<8;i++){var a=-.9+i*.23;g.fillRect(rd(x+56+cs(a)*r),rd(y+34+sn(a)*r),2,2);if(q>2)g.fillRect(rd(x+44-cs(a)*r),rd(y+34+sn(a)*r),2,2)}}g.globalAlpha=1;var b=fl(t*46)%150;px(g,x+42+sn(b*.13)*(7+b*.07)-1,y+48+b,4,2,"#ffffff");L.push([x+50,y+36,50,"#ff4fd8",.34])};
 A.sismo().vivo=function(g,x,y,t,q,L){var am=1.2+Z.tem*8,o=fl(t*24),i,yy;/* rayas del papel que corre y la aguja */g.fillStyle=Z.tem>0?"#c81e34":"#3a3a6a";for(i=0;i<54;i+=q>1?1:2){var p=(o-i)*.31;yy=y+24+cl(sn(p*1.7)*sn(p*.43)*am+(Z.tem>0?sn(p*5)*3:0),-10,10);g.fillRect(x+16+i,rd(yy),1,2)}p=o*.31;yy=rd(y+24+cl(sn(p*1.7)*sn(p*.43)*am,-10,10));px(g,x+15,yy,2,2,"#ff3d4d");px(g,x+4,yy,11,1,"#c2cce0");if(Z.tem>0&&fl(t*8)%2)L.push([x+43,y+24,44,"#ff3d4d",.3])};
 A.tripie().vivo=function(g,x,y,t){if(fl(t*1.3+x*.1)%2)px(g,x+16,y+9,3,2,"#3dff7a")};
 [1,3].forEach(function(v){A.roca(v).vivo=function(g,x,y,t,q,L){L.push([x+15,y+14,24,"#ff6a1f",.16+.08*sn(t*2+x)])}});
 A.cueva().vivo=function(g,x,y,t){/* ojitos que se asoman, parpadean y se van */var k=(t*.23+x*.007)%3;for(var i=0;i<2;i++){var q=(k+i*1.3)%3;if(q>1.6)continue;if(fl(t*4+i*3)%13===0)continue;var X=x+[35,49][i]+rd(sn(t*.6+i)*2),Y=y+[46,41][i]-(Z.tem>0?rd(MA.abs(sn(t*12))*2):0);px(g,X,Y,2,2,"#ff5ad0");px(g,X+5,Y,2,2,"#ff5ad0");px(g,X,Y,1,1,"#ffe0fa");px(g,X+5,Y,1,1,"#ffe0fa")}};
 A.refugio().vivo=function(g,x,y,t,q,L){L.push([x+56,y+58,54,"#ffb84a",.32]);V.humea(g,x+70,y+16,t,.4,2,.5);/* bandera */px(g,x+20,y+8,2,46,"#5a6484");for(var i=0;i<14;i++){var o=sn(t*5-i*.5)*(i*.14);px(g,x+22+i,y+9+o,1,9,i%5<2?"#d05c18":"#f08a30")}};
 A.mojon().vivo=function(g,x,y,t){g.drawImage(V.liston()[fl(t*9+x*.1)%6],x+22,y+1)};
 [0,1].forEach(function(v){A.hielo(v).vivo=function(g,x,y,t){var k=(t*.4+x*.013)%2.4;if(k<.3){var X=x+[36,34][v],Y=y+[10,16][v];px(g,X-2,Y,5,1,"#ffffff");px(g,X,Y-2,1,5,"#ffffff")}}});
 A.farol().vivo=function(g,x,y,t){/* palomillas */for(var i=0;i<3;i++){var a=t*(3+i)+i*2+x;px(g,x+11+cs(a)*(7+i*2),y+11+sn(a*1.3)*6,1,1,"#ffe8b0")}};
 /* el cráter: resplandor y columna de ceniza que obedecen la respiración */
 A.crater().vivo=function(g,x,y,t,q,L){var f=Z.f==="exhala"||Z.f==="avisoEx"?1:Z.f==="inhala"?-.5:0,n=q>1?9:5,H0=V.humo(),i;for(i=0;i<n;i++){var k=(t*(.13+(f>0?.12:0))+i/n)%1;if(Z.f==="inhala")k=1-k;g.globalAlpha=(1-k)*.75*(Z.f==="avisoIn"?.35:1);g.drawImage(H0[MA.min(4,1+fl(k*4))],rd(x+341+sn(i*2.4+t*.4)*(12+k*70)+k*40),rd(y+34-k*(f>0?96:64)))}g.globalAlpha=1;
  if(f>0)for(i=0;i<10;i++){k=(t*.9+i*.137)%1;px(g,x+352+sn(i*4.1)*70*k,y+34-90*k+110*k*k,2,2,k<.5?"#ffc23c":"#ff6a1f")}L.push([x+352,y+40,150,"#ff6a24",f>0?.5:Z.f==="inhala"?.22:.34])}}
/* ---------- armar ---------- */
var LUG=V.LUG={/* fumarolas del piso */fum:[]};
function hacer(m){var t0=performance.now(),A0=V.campo(),i,j,x,y,rn=RN(1310),GW=V.GW,GH=V.GH;vida();m.gdone=1;m.calles=1;m.vlc=1;V.m=m;m.par=par;
 /* 1 · qué es lava, qué es vacío y qué se camina */
 var gw=m.gw,gh=m.gh,lv=m.lv=new Uint8Array(gw*gh),vac=m.vac=new Uint8Array(20*15),L=A0.L,Q=A0.V;
 for(j=0;j<gh;j++)for(i=0;i<gw;i++){var k=(j*2+1)*(GW+1)+i*2+1,c=j*gw+i;if(Q[k]<8){m.sol[c]=2;vac[fl(j/8)*20+fl(i/8)]=1}else if(L[k]<1){m.sol[c]=2;lv[c]=1}}
 for(j=0;j<gh;j++)for(i=0;i<gw;i++){k=(j*2+1)*(GW+1)+i*2+1;if(Q[k]<30)vac[fl(j/8)*20+fl(i/8)]=1}
 m.solid(1010,0,690,112);m.solid(1700,0,860,92);
 m.blq=[];for(j=0;j<30;j++)for(i=0;i<40;i++){var n=0,ce=[],vb=0;for(var b=0;b<4;b++)for(var a=0;a<4;a++){x=i*4+a;y=j*4+b;if(x>=gw||y>=gh)continue;var mn=1e9,mv=1e9;for(var z=0;z<9;z++){k=(y*2+fl(z/3))*(GW+1)+x*2+z%3;mn=MA.min(mn,L[k]);mv=MA.min(mv,Q[k])}if(mv<3)vb=1;if(mn<5){n++;if(mv>-14)ce.push([x*16,y*16])}}if(n)m.blq.push([i*64,j*64,vb||n<5?ce:null,(i*3+j*5)%8])}
 /* focos de la lava: uno cada tanto por el río */
 m.luzL=[];V.RIOS.forEach(function(r){for(var i=0;i+1<r.length;i++){var A1=r[i],B1=r[i+1],l=MA.hypot(B1[0]-A1[0],B1[1]-A1[1]);for(var s=20;s<l;s+=84)m.luzL.push([A1[0]+(B1[0]-A1[0])*s/l,A1[1]+(B1[1]-A1[1])*s/l,62])}});V.POZAS.forEach(function(p){m.luzL.push([p[0],p[1],56])});
 m.draw(function(g,mm){V.piso(g,mm)});m.draw(function(g){detalles(g,m)});
 /* 2 · el cráter y la barrera de hielo de arriba */
 m.add({img:A.crater(),x:948,y:0,base:120,sinSombra:1});m.draw(murohielo);
 /* 3 · pueblo */
 [[330,1420,2],[466,1390,0],[640,1396,1],[214,1540,3],[300,1762,1],[440,1790,0],[730,1744,2]].forEach(function(q){pon(m,A.casa(q[2]),q[0],q[1],[104,52],{sw:54,sh:8});m.light(q[0]+(q[2]%2?16:-24),q[1]-20,44,"#ffb84a",.26)});
 pon(m,A.capilla(),812,1458,[124,74],{sw:62,sh:10});m.light(812,1440,60,"#ffb84a",.16);
 pon(m,A.ofrenda(),560,1524,[92,18],{sw:52});pon(m,A.semaforo(),676,1520,[14,10]);pon(m,A.evac(0),872,1580,null,{sw:20});pon(m,A.evac(1),424,1660,null,{sw:20});pon(m,A.tende(),560,1386-2,null,{ns:1});pon(m,A.horno(),150,1640,[50,24]);
 pon(m,A.puesto(),700,1626,[66,22]);pon(m,A.corral(),180,1726,null,{ns:1,base:1690});pon(m,A.cercaB(),180,1740,null,{ns:1});m.solid(132,1682,100,10);m.solid(132,1728,100,10);
 [[470,1500],[652,1690],[380,1580],[760,1500],[540,1730]].forEach(function(q){pon(m,A.farol(),q[0],q[1],[6,6],{sw:8});m.light(q[0],q[1]-46,70,"#ffc870",.3)});
 pon(m,A.lena(),112,1548,[30,12]);pon(m,A.lena(),590,1810,[30,12]);
 for(j=0;j<5;j++)for(i=0;i<13;i++)if(hs(i,j,3)>.12)pon(m,A.milpa((i+j)%3),128+i*21+j%2*8,1262+j*20,null,{mece:1,sw:6});for(j=0;j<3;j++)for(i=0;i<9;i++)if(hs(i,j,4)>.15)pon(m,A.milpa((i*2+j)%3),704+i*25,1776+j*20,null,{mece:1,sw:6});
 [[250,1206,0],[430,1222,2],[90,1430,1],[620,1200,1],[900,1500,0],[930,1720,2],[86,1800,0],[980,1420,1],[520,1160,0]].forEach(function(q){pon(m,A.maguey(q[2]),q[0],q[1],q[2]===2?[8,6]:null,{sw:16})});
 /* 4 · bosque: verde abajo, lumbre allá arriba a la izquierda */
 [[96,1120,0],[170,1066,1],[250,1112,2],[352,1130,0],[110,960,1],[210,930,0],[320,1000,2],[400,936,1],[700,1090,0],[776,1040,2],[720,860,1],[800,800,0],[300,850,1],[640,760,2],[740,700,0],[820,660,1],[560,700,2],[880,1010,1],[610,900,0],[380,1048,2]].forEach(function(q){pon(m,A.pino(q[2]),q[0],q[1],[10,8],{sw:18,mece:1})});
 [[100,700,0],[180,640,1],[260,712,0],[120,820,1],[340,650,0],[230,800,1]].forEach(function(q){pon(m,A.pinoF(q[2]),q[0],q[1],[10,8],{sw:16})});
 [[320,760,0],[180,740,1],[400,740,1],[90,890,0],[290,890,1],[470,700,0]].forEach(function(q){pon(m,A.tocon(q[2]),q[0],q[1],[18,8])});
 pon(m,A.pipa(),560,980,[84,22],{sw:46});pon(m,A.tienda(),680,960,[46,16]);pon(m,A.tambos(),470,900,[36,14]);pon(m,A.evac(2),462,1086,null,{sw:20});pon(m,A.lena(),650,1010,[30,12]);
 /* 5 · mirador a la Mujer Dormida */
 [[250,236],[352,238],[454,238],[556,236],[658,238]].forEach(function(q){pon(m,A.baranda(),q[0],q[1],null,{ns:1})});m.solid(200,216,512,14);pon(m,A.telesc(),392,268,[12,8]);pon(m,A.telesc(),540,266,[12,8]);pon(m,A.mojon(),760,300,[26,12]);pon(m,A.mojon(),180,330,[26,12]);
 [[330,320],[620,322]].forEach(function(q){pon(m,M.SPR.banca(),q[0],q[1],[28,8])});[[110,330,0],[90,450,1],[850,300,2],[900,560,0],[250,470,2],[560,470,1],[700,540,0]].forEach(function(q){pon(m,A.pino(q[2],1),q[0],q[1],[10,8],{sw:18,mece:1})});pon(m,A.evac(0),800,470,null,{sw:20});
 /* 6 · nieve */
 pon(m,A.refugio(),1650,400,[96,40],{sw:54,sh:9});pon(m,A.muneco(),1772,424,[20,10]);pon(m,A.muneco(),1500,330,[20,10]);
 [[1840,300,0],[2150,330,1],[2320,260,0],[2440,420,1],[2070,520,0],[1880,530,1],[1440,250,1],[2380,560,0],[2250,480,1],[1560,190,0],[2040,220,1]].forEach(function(q){pon(m,A.hielo(q[2]),q[0],q[1],[42,12],{sw:26});m.light(q[0],q[1]-20,30,"#6ad0ff",.14)});
 [[1420,560,0],[1330,540,2],[2470,600,1],[2300,640,0],[1540,600,1],[2160,620,2]].forEach(function(q){pon(m,A.pino(q[2],1),q[0],q[1],[10,8],{sw:18,mece:1})});pon(m,A.mojon(),2200,220,[26,12]);pon(m,A.tripie(),1950,560,[8,6]);
 /* 7 · campo de lava */
 [[1300,1150,0],[1620,1000,1],[1960,860,0],[2240,820,2],[2420,920,1],[1420,920,2],[1700,700,2],[1620,1200,0],[1990,720,1],[1260,960,1]].forEach(function(q){pon(m,A.basalto(q[2]),q[0],q[1],[62,20],{sw:34})});
 [[1560,1130],[2120,700],[1330,1230]].forEach(function(q){pon(m,A.cueva(),q[0],q[1],[76,30],{sw:42})});
 [[1450,1090,1],[1700,1080,3],[1800,820,0],[2330,740,2],[1580,900,1],[2060,900,0],[2440,780,3],[1240,860,2],[1380,1180,3],[1760,1240,0],[2300,1000,1],[1960,1210,2]].forEach(function(q){pon(m,A.roca(q[2]),q[0],q[1],[20,10])});pon(m,A.evac(2),1240,1220,null,{sw:20});
 /* 8 · estación */
 pon(m,A.caseta(),2120,1422,[184,58],{sw:96,sh:10});pon(m,A.torre(),2330,1412,[60,18],{sw:42});pon(m,A.dish(),1890,1390,[26,10]);pon(m,A.dish(),2390,1580,[26,10]);pon(m,A.dish(),1866,1680,[26,10]);pon(m,A.sismo(),2100,1540,[78,18]);
 [[1940,1650],[2016,1650],[2092,1650]].forEach(function(q){pon(m,A.panel(),q[0],q[1],[44,12])});pon(m,A.tambos(),2260,1450,[36,14]);pon(m,A.tripie(),1980,1500,[8,6]);pon(m,A.tripie(),2230,1610,[8,6]);pon(m,A.evac(2),1800,1530,null,{sw:20});
 [[1830,1300],[2404,1690],[2200,1500]].forEach(function(q){pon(m,A.farol(),q[0],q[1],[6,6],{sw:8});m.light(q[0],q[1]-46,76,"#c8dcff",.28)});m.light(2100,1524,50,"#ffe0b0",.16);
 /* 9 · llano entre los dos ríos */
 [[1300,1420,0],[1420,1500,2],[1560,1440,1],[1700,1520,0],[1380,1720,1],[1600,1730,2],[1760,1736,0],[2000,1740,1],[2260,1744,2],[2440,1200,0],[1640,1690,1]].forEach(function(q){pon(m,A.maguey(q[2]),q[0],q[1],q[2]===2?[8,6]:null,{sw:16})});
 [[1260,1560,0],[1480,1720,3],[1700,1640,2],[1260,1730,1],[1880,1750,3],[2140,1744,0]].forEach(function(q){pon(m,A.roca(q[2]),q[0],q[1],[20,10])});
 [[1330,1650,0],[1540,1560,1],[2440,1740,2],[1450,1380,0],[2480,1400,1]].forEach(function(q){pon(m,A.pino(q[2]),q[0],q[1],[10,8],{sw:18,mece:1})});
 /* 10 · fumarolas: solo donde haya campo libre alrededor */
 var F=LUG.fum=[],tr=0;while(F.length<34&&tr++<4000){x=80+rn()*2400;y=260+rn()*1540;if(x<960&&y>1360&&y<1760)continue;if(!m.free(x,y)||m.box(x,y,26,18)||MA.hypot(x-560,y-1600)<220)continue;if(F.some(function(q){return MA.hypot(q[0]-x,q[1]-y)<150}))continue;F.push([rd(x),rd(y)])}
 m.draw(function(g){F.forEach(function(f,i){fumaP(g,f[0],f[1],i)})});m.emit.push.apply(m.emit,F.filter(function(q,i){return i%2}).map(function(q){return{x:q[0],y:q[1]-3,k:"vapor"}}));
 /* 11 · contorno */
 m.solid(0,0,W,16);m.solid(0,HH-16,W,16,2);
 m.start={x:560,y:1604};m.amb={};
 /* gente que no se fue: es su casa */
 m.vida={id:"volcan",taxi:[],tt:1e9,L:[]};function per(p,x,y,v,d){m.vida.L.push({p:p,x:x,y:y,v:v,s:hs(x,y,1),st:0,t:0,d:d||1})}function bic(k,x,y){for(var i=0;i<2;i++){var X=x+i*18,Y=y+i*9;m.vida.L.push({k:k,x:X,y:Y,hx:X,hy:Y,z:0,vz:0,vx:0,vy:0,f:i*3,s:hs(X,Y,2),v:i,d:i?-1:1,st:0,t:0})}}
 per("familia",500,1552,3,1);per("marchanta",742,1634,2,-1);per("vecina",392,1440,5,1);per("vecino",620,1424,7,-1);per("nina",604,1560,1,-1);per("vecino",196,1656,9,1);per("obrero",622,992,2,-1);per("obrero",500,1000,6,1);per("guardia",2040,1448,4,1);per("obrero",2160,1560,8,-1);per("vecina",820,1478,11,-1);per("vecino",1700,420,12,-1);bic("gallina",250,1590);bic("gallina",700,1780);bic("gato",470,1420);bic("paloma",860,1500);
 V.ms.make=rd(performance.now()-t0)}
/* pared de hielo que cierra la cima por la derecha */
function murohielo(g){for(var x=1640;x<W;x+=1){var top=20+tn((x>>1)&127,5,32,128,231)*20,b=92+tn(x&127,8,16,128,232)*8,k=(x+fl(tn(x&127,3,32,128,233)*30))%22,c=k<2?"#1c3a7c":k<7?"#b4e4f4":k<13?"#6ab4dc":k<18?"#3a7ab8":"#285a9a";px(g,x,top,1,b-top,c);px(g,x,top,1,5,"#e4eefc");px(g,x,top+5,1,2,"#b4c6e8");px(g,x,b-3,1,3,"#1c2a5c");if((x*7)%53<2)px(g,x,b,1,5+((x*13)%9),"#b4e4f4")}g.globalAlpha=.3;g.fillStyle="#0a1040";for(x=1640;x<W;x+=1)g.fillRect(x,98+rd(tn(x&127,8,16,128,232)*8),1,10);g.globalAlpha=1}
function fumaP(g,x,y,i){ell(g,x+2,y+2,18,8,"#1a1424");ell(g,x,y,17,7.4,"#4a3a4c");ell(g,x-1,y-1,15,5.8,"#6e5a68");ell(g,x,y,10,4,"#2a1a24");ell(g,x,y+.6,7,2.6,"#7a2a1c");px(g,x-4,y,8,1,"#ff7a2a");for(var k=0;k<7;k++){var a=k*.9+i;px(g,x+cs(a)*(18+k%3*3),y+sn(a)*(8+k%2*2),3,2,k%2?"#5a4858":"#d8b060")}}
/* zacatón, piedritas, huellas, cables, pétalos: nada regado, todo junto a su razón */
function detalles(g,m){var rn=RN(512),i,j,x,y,k,B=V.campo().B;function bio(x,y){return B[fl(y/8)*V.GW+fl(x/8)]}function lib(x,y){return m.cell(x,y)===0}
 for(i=0;i<330;i++){x=60+rn()*2430;y=240+rn()*1600;var b=bio(x,y);if(!lib(x,y)||!(b===0||b===3||b===2&&rn()<.2))continue;var n=1+fl(rn()*3);for(j=0;j<n;j++){var X=x+j*11-8+rn()*4,Y=y+rn()*7,C=b===3?["#1e3a34","#35543e","#5a7848"]:["#4a3c34","#7a6448","#b09a64"];px(g,X-5,Y,11,2,"#1c1428");for(k=0;k<9;k++){var l=4+((k*5)%4)+(4-MA.abs(k-4)),dx=(k-4)*.55;for(var q=0;q<l;q++)px(g,X+(k-4)+dx*q/l*2.4,Y-q,1,1,q>l-3?C[2]:q>1?C[1]:C[0])}}}
 /* racimos de roca suelta */for(i=0;i<150;i++){x=60+rn()*2430;y=130+rn()*1700;b=bio(x,y);if(!lib(x,y)||b===1||b===7||b===8)continue;var P=b===5||b===6?["#2c3a70","#5a6ca8","#9cb0dc"]:b===4?["#0c0a16","#3a3044","#6a5866"]:["#1c1628","#54465a","#8a7886"];for(j=0;j<3;j++){X=x+j*7-6;Y=y+(j%2)*4;k=3+fl(rn()*4);px(g,X,Y,k+1,k*.7+1,P[0]);px(g,X,Y-1,k,k*.7,P[1]);px(g,X,Y-1,k-1,1,P[2])}}
 /* huellas en la nieve: del refugio al mirador y al lago */[[[1640,440],[1470,420],[1320,446]],[[1690,440],[1800,470],[1860,430]],[[430,440],[420,380],[400,290]]].forEach(function(p){for(var z=0;z+1<p.length;z++){var A1=p[z],B1=p[z+1],l=MA.hypot(B1[0]-A1[0],B1[1]-A1[1]);for(k=0;k<l;k+=11){var s=(k/11|0)%2?3:-3;px(g,A1[0]+(B1[0]-A1[0])*k/l,A1[1]+(B1[1]-A1[1])*k/l+s,4,2,"#5a6aa4")}}});
 /* pétalos que llevan a la ofrenda y papel picado tirado */for(i=0;i<150;i++){var a=rn()*TAU,r=MA.sqrt(rn())*70;x=560+cs(a)*r;y=1540+sn(a)*r*.42;px(g,x,y,2,1,rn()<.6?"#ff8a2a":"#ffc23c")}for(i=0;i<90;i++){x=560+(rn()-.5)*14;y=1560+rn()*110;px(g,x,y,2,1,rn()<.6?"#e87a24":"#ffb83c")}
 /* quemazón del bosque */for(i=0;i<18;i++){x=90+rn()*330;y=640+rn()*240;g.globalAlpha=.34;ell(g,x,y,16+rn()*20,7+rn()*8,"#0a0712");g.globalAlpha=1;for(k=0;k<4;k++)px(g,x-12+rn()*24,y-4+rn()*8,2,1,k%2?"#ff7a22":"#a8341a")}
 /* estación: cables del sismógrafo a la caseta, raya de seguridad y su helipuerto chiquito */for(i=0;i<3;i++){X=2070+i*14;Y=1530;for(k=0;k<96;k++){px(g,X+sn(k*.09+i)*4,Y-k,2,1,["#1a1430","#6a1c30","#1c3a5a"][i])}}for(i=0;i<61;i++){px(g,1816+i*10,1696,5,4,"#d8a43a");px(g,1821+i*10,1696,5,4,"#241c34")}for(i=0;i<40;i++){px(g,1814,1280+i*10,4,5,"#d8a43a");px(g,1814,1285+i*10,4,5,"#241c34")}
 ell(g,2300,1540,34,24,"#7c8298");ell(g,2300,1540,31,21.6,"#484d64");px(g,2288,1528,4,24,"#c4bcc4");px(g,2308,1528,4,24,"#c4bcc4");px(g,2292,1538,16,4,"#c4bcc4");
 /* rodada de la pipa */for(k=0;k<170;k++){x=590+k*1.2;y=1000+sn(k*.03)*10+k*.1;if(k%4<2){px(g,x,y,3,2,"#2a1c28");px(g,x,y+13,3,2,"#2a1c28")}}
 /* grietas de brasa en el campo de lava */for(i=0;i<26;i++){x=1260+rn()*1000;y=660+rn()*560;if(bio(x,y)!==4||!lib(x,y))continue;for(k=0;k<16+rn()*20;k++){px(g,x,y+1,2,1,"#1a0c16");px(g,x,y,2,1,k%5===0?"#ff9a3c":"#b83a1c");x+=2;y+=rn()<.5?1:-1}}
 /* bordes de los puentes: piedras acomodadas */V.PUENTES.forEach(function(p){var dx=p[2]-p[0],dy=p[3]-p[1],l=MA.hypot(dx,dy),nx=-dy/l,ny=dx/l;[-1,1].forEach(function(s){for(k=4;k<l-4;k+=9){X=p[0]+dx*k/l+nx*s*(p[4]-5);Y=p[1]+dy*k/l+ny*s*(p[4]-5);var w=6+((k*7)%4);px(g,X-3,Y-2,w+1,6,"#0e0a18");px(g,X-3,Y-3,w,5,"#5a4a5c");px(g,X-3,Y-3,w-1,2,"#8a7684")}})});
 V.TX2=1}
M.DEFS.volcan={W:W,H:HH,seed:5452,make:function(m){try{hacer(m)}catch(x){V.warn(x);m.start={x:560,y:1604}}}};
if(N.LUZ&&N.LUZ.RC)N.LUZ.RC.volcan={amb:[.46,.50,.86],g:.75,so:[.05,.04,.24],lu:[1.10,1.0,.88],sa:1.16,co:.34,ne:.85};
if(SFX&&SFX._amb&&SFX._amb.W)SFX._amb.W.volcan={c:[["viento",.85],["velas",.34],["tunel",.2]],s:[["piedra",19,.36,"l"],["truenoL",47,.3,"l"],["vapor",13,.24,"e:vapor",.1],["tecolote",52,.16,"l"],["perro",70,.14,"l"],["campanada",95,.16,"l"]]};
/* ---------- registro ---------- */
if(!N.STAGES.some(function(s){return s.id==="volcan"}))N.STAGES.push({id:"volcan",w:4,after:"cine",n:"Las Faldas de Don Goyo",boss:"dongoyo",bn:"DON GOYO",mini:"dormida",bossAt:600,song:"piramide",map:"volcan",noElite:1,base:["teporingo","brasita","cenizo","tameme","sismito"],ex:["topo","bitito","chispa","tanque"],floor:["#352c47","#483d5a","#241d33"],accent:"#ff7a2a",hpK:1.9,rateK:1.3});
V.S=N.STAGES.filter(function(s){return s.id==="volcan"})[0];V.si=N.STAGES.indexOf(V.S);
V.base0=V.S.base;V.S.base=V.S.base.map(function(b,i){return N.EST[b]?b:["veloz","zumbi","fantasmin","embestidor","bitito"][i]});
if(!(N.EN&&0)&&!BOok("dormida"))V.S.mini="reina";if(!BOok("dongoyo"))V.S.boss="serpiente";
function BOok(id){return!!(N.BOSS.D[id])}
/* al elegir la zona, lo pesado se hace de una en una; ya listo, el mapa se arma en un suspiro */
V.piezasL=function(){return[V.texturas,V.campo,lava,cielo,A.crater,A.caseta,A.torre,A.dish,A.capilla,A.ofrenda,A.refugio,A.tende,function(){A.pinoF(0)},function(){A.pinoF(1)},function(){A.casa(0);A.casa(1)},function(){A.casa(2);A.casa(3)},function(){for(var i=0;i<3;i++){A.pino(i);A.pino(i,1)}},function(){for(var i=0;i<3;i++){A.basalto(i);A.maguey(i)}},A.cueva,A.pipa]};
var oPW=M.prewarm,tok=0;if(oPW)M.prewarm=function(si){var id=++tok;if(si!==V.si)return oPW.apply(this,arguments);var L=V.piezasL(),yo=this;(function paso(){if(id!==tok||N.scr==="game")return;var f=L.shift();if(!f){oPW.call(yo,si);return}try{f()}catch(x){V.warn(x)}setTimeout(paso,14)})()};
})(window.N);
/* ================= LA REGLA: DON GOYO RESPIRA =================
   Ciclo de 50 s sacado del reloj de la partida: calma → avisa → INHALA (bajan los ríos, hay atajos con tesoro y el viento jala al cráter)
   → avisa → EXHALA (suben los ríos, fumarolas que avientan y bombas con sombra) → calma. Le toca igual a héroes y a bugs.
   La ceniza se junta donde nadie pasa: honda frena; pisadas, golpes y ráfagas la quitan. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.LUG)return;var M=N.MAP,G=N.G,BO=N.BOSS,Z=V.Z,tn=V.tn,hs=V.hs,ell=V.ell,LUG=V.LUG,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e",CX=1310,CY=40,T=50;
function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}function rnd(a,b){return a+MA.random()*(b-a)}
function snd(n,o){try{SFX.play(n,o)}catch(x){}}V.snd=snd;
/* lo que se cuece por zona se registra aquí: pasos, dibujo de piso, dibujo de arriba y luces */
V.tk=[];V.dp=[];V.da=[];V.dl=[];V.fijo=[];
var S=V.S4={R:null,ph:-1};
/* ---------- en qué va ---------- */
function fase(t){var p=((t%T)+T)%T;return p<18?["calma",p/18,p]:p<21?["avisoIn",(p-18)/3,p]:p<31?["inhala",(p-21)/10,p]:p<34?["avisoEx",(p-31)/3,p]:p<43?["exhala",(p-34)/9,p]:["calma",0,p]}V.fase=fase;
function reposo(){Z.f="calma";Z.k=0;Z.c=1;Z.v=0;Z.tem=0;Z.dc=0;Z.cal=.5}
function nuevo(R){S.R=R;S.ph="";S.open=0;S.vu=[];S.bo=[];S.fum={};S.rq=[];S.hx=S.hy=0;S.vis=0;S.fz=null;S.fzn=0;S.t=0;reposo();ceni(R);S.n=0;var m=R.map;for(var i=0;i<m.lv.length;i++)if(m.lv[i])m.sol[i]=2;for(i=0;i<FK.length;i++)FK[i].z=0;Z.boss=0}
function flujo(){M.flow(-9999,-9999)}
/* ---------- ríos: se abren y se cierran ---------- */
function abre(R){var m=R.map;S.open=1;for(var i=0;i<m.lv.length;i++)if(m.lv[i])m.sol[i]=0;flujo();if(R.t>5)tesoro(R)}
function cierra(R){var m=R.map,t=R.t;S.open=0;for(var i=0;i<m.lv.length;i++)if(m.lv[i]&&!(S.fz&&S.fz[i]>t))m.sol[i]=2;flujo();
 for(i=R.G.length-1;i>=0;i--){var g=R.G[i];if(enLava(R,g.x,g.y)&&!g.fly){if(R.FX.length<260)G.spark(g.x,g.y,"#ffb03c",3);R.G.splice(i,1)}}}
function enLava(R,x,y){var m=R.map,i=fl(x/16),j=fl(y/16);if(i<0||j<0||i>=m.gw||j>=m.gh)return false;var c=j*m.gw+i;return m.lv[c]===1&&!(S.fz&&S.fz[c]>R.t)}V.enLava=enLava;
V.fria=function(){return S.open===1};
/* orilla segura más cercana */
V.orilla=function(R,x,y,far){var m=R.map,i0=fl(x/16),j0=fl(y/16);for(var r=0;r<26;r++)for(var dj=-r;dj<=r;dj++)for(var di=-r;di<=r;di++){if(MA.max(MA.abs(di),MA.abs(dj))!==r)continue;var i=i0+di,j=j0+dj;if(i<2||j<2||i>=m.gw-2||j>=m.gh-2)continue;var c=j*m.gw+i;if(m.sol[c]===0&&!m.lv[c]&&!m.lv[c+1]&&!m.lv[c-1])return[i*16+8,j*16+8]}var q=m.near(x,y);return q};
function tesoro(R){if(R.boss)return;var m=R.map,L=[],i,P=R.P;for(i=0;i<m.lv.length;i++)if(m.lv[i]){var x=(i%m.gw)*16+8,y=fl(i/m.gw)*16+8;if(m.lv[i-1]&&m.lv[i+1]&&m.lv[i-m.gw]&&m.lv[i+m.gw]&&y>150)L.push([x,y,MA.hypot(x-P.x,y-P.y)])}if(!L.length)return;L.sort(function(a,b){return a[2]-b[2]});var n=MA.min(L.length,150),k;S.n++;
 for(i=0;i<16;i++){k=L[fl(MA.random()*n)];G.drop(i%4===0?"chip":"gem",k[0]+rnd(-5,5),k[1]+rnd(-5,5),i%4===0?3:5)}for(i=0;i<14;i++){k=L[fl(MA.random()*L.length)];G.drop(i%3?"gem":"chip",k[0],k[1],5)}
 if(S.n%2===1){k=L[MA.min(L.length-1,20+fl(MA.random()*50))];G.drop("chest",k[0],k[1]);S.cof={x:k[0],y:k[1],t:R.t+11}}else{k=L[fl(MA.random()*n)];G.drop("heart",k[0],k[1])}}
/* ---------- salir volando: parábola con aterrizaje seguro ---------- */
V.vuela=function(o,x1,y1,h,d,fn){for(var i=0;i<S.vu.length;i++)if(S.vu[i].o===o)return 0;S.vu.push({o:o,x0:o.x,y0:o.y,x1:x1,y1:y1,h:h||44,d:d||.7,t:0,fn:fn,p:o===S.R.P?1:0});o._vol=.01;return 1};
function vuelos(R,dt){for(var i=S.vu.length-1;i>=0;i--){var v=S.vu[i],o=v.o;v.t+=dt;if(!v.p&&o.dead){S.vu.splice(i,1);continue}var k=MA.min(1,v.t/v.d),z=sn(k*MA.PI)*v.h,x=v.x0+(v.x1-v.x0)*k,y=v.y0+(v.y1-v.y0)*k;o.x=x;v.gy=y;if(v.p){o.y=y-z;o.inv=MA.max(o.inv,.14);o.pull=null}else{o.y=y;o._vz=z;o.stun=MA.max(o.stun||0,.12);o.kx=o.ky=0}
  if(k>=1){S.vu.splice(i,1);o.y=y;o._vz=0;o._vol=0;M.unstick(o,o.fly);if(v.fn)v.fn(o);if(R.FX.length<260)G.burst(o.x,o.y-2,"#a89cac",6);limpia(o.x,o.y,14)}}}
/* ---------- fumarolas ---------- */
function humeaA(R,seed){S.fum={};var F=LUG.fum;for(var i=0;i<F.length;i++)if(hs(i,seed,7)<.66)S.fum[i]=.2+hs(seed,i,8)*2}
function enciende(R,dt,p){var F=LUG.fum,P=R.P,c=R.cam,k;for(k in S.fum){var f=F[k],a=p-34-S.fum[k];if(a<0||a>8.4-S.fum[k])continue;var on=a%2.9<1;if(!on)continue;var vis=f[0]>c.x-60&&f[0]<c.x+N.LW+60&&f[1]>c.y-40&&f[1]<c.y+N.LH+80;
   if(a%2.9<dt*1.5&&vis){snd("woosh",{gap:.1,pitch:.6});G.ring(f[0],f[1],22,"#ffb03c",.25);limpia(f[0],f[1],34)}
   var dx=(P.x-f[0])/19,dy=(P.y-f[1])/11;if(dx*dx+dy*dy<1&&!P._vol&&!P.down&&!(P.roll>0)){if(!(P.inv>0))G.hurt(5,"una fumarola");lanza(R,P,f,P.moving?MA.atan2(P.my,P.mx):MA.atan2(P.y-f[1],P.x-f[0]),118)}
   if(!R.mirror)for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.boss||e.mini||e.under||e._vol||e.hide>0)continue;dx=(e.x-f[0])/20;dy=(e.y-f[1])/12;if(dx*dx+dy*dy<1){var a2=MA.random()*TAU;lanza(R,e,f,a2,90+MA.random()*50);R.cw="fumarola";G.hitE(e,22,0,0,"#ffb03c")}}}}
function lanza(R,o,f,a,d){var m=R.map,x=f[0]+cs(a)*d,y=f[1]+sn(a)*d*.8;for(var k=0;k<5&&(!m.free(x,y)||m.box(x,y,7,4)||enLava(R,x,y));k++){a+=k%2?-.7*(k+1):.7*(k+1);x=f[0]+cs(a)*d;y=f[1]+sn(a)*d*.8}if(!m.free(x,y)||enLava(R,x,y)){var q=V.orilla(R,x,y);x=q[0];y=q[1]}
 if(o===R.P){snd("salto",{pitch:.9});R.TX.push({x:o.x,y:o.y-34,v:"A VOLAR!",t:.8,c:"#ffd23c"});V.vuela(o,x,y,64,.8);if(N.unlock&&!S.vo){S.vo=1}}else V.vuela(o,x,y,58,.8,function(e){e.stun=1})}V.lanza=lanza;
/* ---------- bombas: sombra que crece, pedrada y roca caliente que se queda tantito ---------- */
V.bomba=function(x,y,o){o=o||{};S.bo.push({x:x,y:y,t:0,d:o.d||1.35,r:o.r||25,dmg:o.dmg||11,v:fl(MA.random()*3),q:o.q==null?1:o.q,ce:o.ce||0,fn:o.fn})};
function bombas(R,dt){var P=R.P;for(var i=S.bo.length-1;i>=0;i--){var b=S.bo[i];b.t+=dt;if(!b.h&&b.t>=b.d){b.h=1;G.burst(b.x,b.y-4,"#ff8a2a",14);G.ring(b.x,b.y,b.r,"#ffb03c",.28);G.shake(2.4);snd("explosion",{gap:.09,pitch:.8});limpia(b.x,b.y,b.r+8);if(b.ce)echa(b.x,b.y,b.ce);
   var dx=(P.x-b.x)/b.r,dy=(P.y-b.y)/(b.r*.64);if(dx*dx+dy*dy<1&&!P._vol&&!(P.inv>0)&&!P.down)G.hurt(b.dmg,b.src||"una bomba de lava");
   if(!R.mirror)for(var j=0;j<R.E.length;j++){var e=R.E[j];if(e.dead||e.boss||e.mini||e.under||e.hide>0)continue;dx=(e.x-b.x)/(b.r+4);dy=(e.y-b.y)/(b.r*.7+4);if(dx*dx+dy*dy<1){R.cw="bomba";G.hitE(e,55,dx*90,dy*90,"#ff9a3c")}}if(b.fn)b.fn(b)}
  if(b.t>b.d+(b.q?2.6:.3))S.bo.splice(i,1);else if(b.h&&b.q&&b.t<b.d+2.2){dx=P.x-b.x;dy=(P.y-b.y)*1.5;if(dx*dx+dy*dy<130&&!P._vol&&!(P.inv>0)&&!(P.roll>0))G.hurt(4,"la roca caliente")}}}
/* ================= CENIZA: rejilla de 8 px con cinco alturas ================= */
var AW=320,AH=240,AS=null,TOPE=null,SW=0,HOJ=null,TC=null;
function ceni(R){var m=R.map,i,j,L;if(!AS){AS=new Uint8Array(AW*AH);TOPE=new Uint8Array(AW*AH)}var B=V.campo().B;for(j=0;j<AH;j++)for(i=0;i<AW;i++){var c=j*AW+i,s=m.sol[(j>>1)*m.gw+(i>>1)],n=tn((i*2)&127,(j*2)&127,32,128,301)*.6+tn((i*2+40)&127,(j*2)&127,16,128,302)*.4,b=B[c],t=s===0?cl((n-.24)*430,0,255):0;if(b===1||b===7)t*=.7;if(b===8)t*=.4;if(b===6)t*=.5;TOPE[c]=t;AS[c]=t*(.35+.3*hs(i>>3,j>>3,5))}AW0=null}
var AW0=null;
function nivel(v){return v<46?0:v<96?1:v<148?2:v<200?3:4}
V.ceniza=function(x,y){var i=fl(x/8),j=fl(y/8);return AS&&i>=0&&j>=0&&i<AW&&j<AH?AS[j*AW+i]:0};
function limpia(x,y,r,min){if(!AS)return;var i0=fl((x-r)/8),i1=fl((x+r)/8),j0=fl((y-r*.7)/8),j1=fl((y+r*.7)/8);min=min||0;for(var j=MA.max(0,j0);j<=j1&&j<AH;j++)for(var i=MA.max(0,i0);i<=i1&&i<AW;i++){var dx=(i*8+4-x)/r,dy=(j*8+4-y)/(r*.7+2);if(dx*dx+dy*dy<1.1){var c=j*AW+i;if(AS[c]>min)AS[c]=min}}}V.limpia=limpia;
/* echa ceniza (bugs, jefe, bombas) */
function echa(x,y,r,v){if(!AS)return;v=v||255;for(var j=MA.max(0,fl((y-r*.7)/8));j<=(y+r*.7)/8&&j<AH;j++)for(var i=MA.max(0,fl((x-r)/8));i<=(x+r)/8&&i<AW;i++){var dx=(i*8+4-x)/r,dy=(j*8+4-y)/(r*.7+2),d=dx*dx+dy*dy;if(d<1){var c=j*AW+i;if(TOPE[c]>0||S.R&&S.R.arena){var q=v*(1.3-d*1.15);AS[c]=MA.max(AS[c],q>255?255:q)}}}}V.echa=echa;
/* junta la ceniza de alrededor hacia un punto: regresa cuánta juntó */
V.junta=function(x,y,r,q){var s=0;for(var j=MA.max(0,fl((y-r)/8));j<=(y+r)/8&&j<AH;j++)for(var i=MA.max(0,fl((x-r)/8));i<=(x+r)/8&&i<AW;i++){var c=j*AW+i,a=MA.min(AS[c],q);AS[c]-=a;s+=a}return s};
function cae(R,dt){if(Z.f==="avisoIn"||Z.f==="inhala"||Z.boss)return;var n=fl(48000*dt);for(;n>0;n--){SW=(SW+1)%(AW*AH);var a=AS[SW],t=TOPE[SW];if(a<t)AS[SW]=MA.min(t,a+3+(SW*7%3))}}
function hojas(){if(HOJ)return HOJ;HOJ=[];var C=["#5f5470","#8d8298","#b6aaba","#d2c8d0"].map(V.U32),TH=[0,.27,.44,.66,2];for(var k=0;k<5;k++){var a=M.cv(128,128),g=a[1],id=g.createImageData(128,128),D=new Uint32Array(id.data.buffer),n=function(x,y){x=(x+128)&127;y=(y+128)&127;return tn(x,y,16,128,311)*.62+tn(x,y,8,128,312)*.38};if(k)for(var y=0;y<128;y++)for(var x=0;x<128;x++){var on=n(x,y)<TH[k];if(k===4){var q=tn(x,y,32,128,313)*.6+tn(x,y,16,128,314)*.4,p=tn((x+125)&127,(y+125)&127,32,128,313)*.6+tn((x+125)&127,(y+125)&127,16,128,314)*.4;D[y*128+x]=q>.55&&p<=.55?C[3]:q>.55?C[2]:q<.42&&p>=.42?C[0]:C[1];continue}if(!on)continue;D[y*128+x]=n(x-1,y-1)>=TH[k]||n(x,y-1)>=TH[k]?C[2]:n(x+1,y+1)>=TH[k]||n(x,y+1)>=TH[k]?C[0]:C[1]}g.putImageData(id,0,0);HOJ.push(a[0])}return HOJ}V.hojasC=hojas;V.pintaC=pintaC;V.sinCeniza=function(){if(AS)AS.fill(0)};
function pintaC(g,cx,cy){var H=hojas(),nx=MA.ceil(N.LW/8)+3,ny=MA.ceil(N.LH/8)+3,i0=MA.max(0,fl(cx/8)),j0=MA.max(0,fl(cy/8)),i,j;if(!TC||TC.nx!==nx||TC.ny!==ny||AW0!==S.R){TC={nx:nx,ny:ny,c:M.cv(nx*8,ny*8),id:new Int32Array(nx*ny).fill(-1),lv:new Uint8Array(nx*ny)};AW0=S.R}var b=TC.c[1],I=TC.id,Lv=TC.lv,top=0;
 for(j=0;j<ny;j++){var J=j0+j;if(J>=AH)break;for(i=0;i<nx;i++){var X=i0+i;if(X>=AW)break;var s=(J%ny)*nx+X%nx,c=J*AW+X,l=nivel(AS[c]);if(I[s]===c&&Lv[s]===l)continue;var sx=(X%nx)*8,sy=(J%ny)*8;if(I[s]!==c||Lv[s])b.clearRect(sx,sy,8,8);if(l)b.drawImage(H[l],(X&15)*8,(J&15)*8,8,8,sx,sy,8,8);I[s]=c;Lv[s]=l;top++}}
 /* la hoja da la vuelta: hasta cuatro pedazos */var a=i0%nx,d=j0%ny,w1=(nx-a)*8,h1=(ny-d)*8,x0=i0*8,y0=j0*8,C=TC.c[0];g.globalAlpha=.86;g.drawImage(C,a*8,d*8,w1,h1,x0,y0,w1,h1);if(a)g.drawImage(C,0,d*8,a*8,h1,x0+w1,y0,a*8,h1);if(d)g.drawImage(C,a*8,0,w1,d*8,x0,y0+h1,w1,d*8);if(a&&d)g.drawImage(C,0,0,a*8,d*8,x0+w1,y0+h1,a*8,d*8);g.globalAlpha=1}
/* huellas del héroe en la ceniza y en la nieve */
var HU=[],HN=0;function huella(R){var P=R.P,B=V.campo().B;if(!P.moving||P._vol||P.roll>0){return}var d=MA.hypot(P.x-S.hx,P.y-S.hy);if(d<9)return;S.hx=P.x;S.hy=P.y;var ce=V.ceniza(P.x,P.y)>80,b=B[fl(P.y/8)*V.GW+fl(P.x/8)],o=HU[HN%64]||(HU[HN%64]={});o.k=ce?1:b===5?2:0;o.x=P.x-P.my*(HN%2?2.4:-2.4);o.y=P.y+P.mx*(HN%2?1.6:-1.6);o.v=MA.abs(P.mx)<MA.abs(P.my)?1:0;o.t=R.t;HN++}
/* ================= LA NEVADA DE CENIZA ================= */
var FK=[];for(var fi=0;fi<84;fi++)FK.push({x:hs(fi,1,41)*900,y:hs(1,fi,41)*700,p:.6+hs(fi,2,41)*.7,s:hs(fi,3,41),z:0});
function copos(dt,R){var i,f,k;for(i=0;i<FK.length;i++){f=FK[i];var a=sn(R.t*(1+f.s)+i)*8;if(Z.f==="avisoIn"){k=1-Z.k;f.x+=a*dt*k*.6;f.y+=(14+f.s*16)*dt*k*k}else if(Z.f==="inhala"){k=MA.min(1,Z.k*4);var dx=CX-R.P.x,dy=CY-R.P.y,l=MA.hypot(dx,dy)||1;f.x+=dx/l*150*f.p*k*dt;f.y+=dy/l*150*f.p*k*dt}else if(Z.f==="exhala"){f.x+=(a+36*(R.P.x>CX?1:-1))*dt;f.y+=(90+f.s*70)*f.p*dt}else{f.x+=(a+7)*dt;f.y+=(15+f.s*17)*f.p*dt}}}
function pintaF(g,R,cx,cy){var n=N.GFX&&N.GFX.q<2?34:FK.length,W=N.LW+24,H=N.LH+24,i,f,x,y,ex=Z.f==="exhala",inh=Z.f==="inhala",qt=Z.f==="avisoIn"&&Z.k>.5;for(i=0;i<n;i++){f=FK[i];x=(((f.x-cx*f.p)%W)+W)%W-12+cx;y=(((f.y-cy*f.p)%H)+H)%H-12+cy;var b=f.s>.7?2:1;g.fillStyle=ex&&i%3===0?"#ffb03c":qt?"#e8dcf0":f.s>.45?"#c4b8c8":"#8f849c";if(inh)g.fillRect(rd(x),rd(y),1,3+rd(f.p*3));else g.fillRect(rd(x),rd(y),b,b)}}
/* ================= EL PASO DE CADA CUADRO ================= */
function avisa(R,a,b,t){S.vis++;if(!V.vistoB)V.vistoB={};if(!V.vistoB[a]){V.vistoB[a]=1;N.banner(a,b)}else R.TX.push({x:R.P.x,y:R.P.y-48,v:t,t:1.4,c:"#ffd23c"})}
function entra(R,f,ciclo){if(f==="avisoIn"){avisa(R,"Don Goyo toma aire…","Los ríos de lava van a bajar: cruza por en medio y agarra los tesoros","TOMA AIRE...");snd("aviso",{pitch:.7});G.shake(2)}
 else if(f==="inhala"){abre(R);snd("woosh",{pitch:.45,gap:0});G.shake(2)}
 else if(f==="avisoEx"){if(!S.open)abre(R);humeaA(R,ciclo);avisa(R,"¡Ahí viene la tos!","Sal del río. Ojo con las fumarolas marcadas: avientan a quien las pise","SAL DEL RIO!");snd("aviso",{pitch:.9});G.shake(3)}
 else if(f==="exhala"){cierra(R);snd("explosion",{pitch:.5,gap:0});G.shake(7);if(!R.boss)for(var i=0;i<6;i++)G.spark(R.P.x+rnd(-200,200),R.P.y+rnd(-120,120),"#ffb03c",3)}
 else if(S.open)cierra(R)}
function paso(R,dt){var m=R.map,P=R.P,i,e;S.t+=dt;var jefe=R.boss&&!R.boss.dead||R.won;
 if(jefe){if(!Z.boss){Z.boss=1;S.bo.length=0;if(S.open)cierra(R);reposo();Z.boss=1;for(i=0;i<S.vu.length;i++){var v0=S.vu[i];v0.o._vz=0;v0.o._vol=0;if(v0.p){v0.o.y=v0.gy||v0.o.y}}S.vu.length=0;P._vol=0}Z.f=V.bossF||"jefe";vuelos(R,dt);bombas(R,dt);copos(dt,R);return}
 Z.boss=0;var q=fase(R.t),p=q[2];if(R.t<4&&q[0]!=="calma")q=["calma",0,p];Z.f=q[0];Z.k=q[1];if(S.ph!==q[0]){S.ph=q[0];entra(R,q[0],fl(R.t/T))}
 /* cuánto está fría la lava y cuánto tiembla */
 Z.c=Z.f==="calma"?(p>40?cl((p-43)*.4,0,1):1):Z.f==="avisoIn"?1+Z.k*1.4:Z.f==="inhala"?MA.min(4,2.4+Z.k*12):Z.f==="avisoEx"?(Z.k<.35?4:Z.k<.75?3:fl(p*8)%2?2:3):0;Z.dc=Z.f==="avisoIn"||Z.f==="inhala"&&Z.k<.15?.7:0;
 Z.tem=Z.f==="avisoIn"?.35+Z.k*.65:Z.f==="avisoEx"?.6+Z.k*.4:Z.f==="exhala"?.8*(1-Z.k)+.2:0;Z.cal=Z.f==="exhala"?1:Z.f==="inhala"?.15:.5;if(Z.f.indexOf("aviso")===0&&fl(p*4)!==S.sk){S.sk=fl(p*4);G.shake(1.1)}
 /* viento: al cráter o de regreso */
 Z.v=Z.f==="inhala"?MA.min(1,Z.k*5)*(Z.k>.9?(1-Z.k)*10:1):Z.f==="exhala"?-.55*(1-Z.k):0;
 if(Z.v){var wx=CX-P.x,wy=CY-P.y,l=MA.hypot(wx,wy)||1,f=Z.v*27*dt;if(l>150&&!P._vol&&!P.down&&!P.fly)M.move(P,wx/l*f,wy/l*f,5,3);
  if(!R.mirror||1)for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||e.boss||e.under||e._vol)continue;wx=CX-e.x;wy=CY-e.y;l=MA.hypot(wx,wy)||1;if(l<150)continue;f=Z.v*(e.mini?8:30)*dt;M.move(e,wx/l*f,wy/l*f,4,2)}
  for(i=0;i<R.G.length;i++){var o=R.G[i];if(o.fly)continue;wx=CX-o.x;wy=CY-o.y;l=MA.hypot(wx,wy)||1;f=Z.v*20*dt;if(m.free(o.x+wx/l*f*3,o.y+wy/l*f*3)){o.x+=wx/l*f;o.y+=wy/l*f}}
  for(i=0;i<R.EB.length;i++){o=R.EB[i];wx=CX-o.x;wy=CY-o.y;l=MA.hypot(wx,wy)||1;o.vx+=wx/l*Z.v*22*dt;o.vy+=wy/l*Z.v*22*dt}}
 /* ¿alguien se quedó en el río? */
 if(!S.open){if(!P._vol&&!P.fly&&!P.down&&enLava(R,P.x,P.y)){var b=V.orilla(R,P.x,P.y);if(!(P.inv>0))G.hurt(13,"la lava");snd("quema",{gap:.2});R.TX.push({x:P.x,y:P.y-34,v:"QUEMA!",t:.9,c:"#ff8a2a"});V.vuela(P,b[0],b[1],40,.55)}
  if(!R.mirror)for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||e.boss||e.mini||e.under||e._vol||e.hide>0||VU[e.t])continue;if(enLava(R,e.x,e.y)){b=V.orilla(R,e.x,e.y);R.cw="lava";if(e.t!=="brasita")G.hitE(e,MA.max(45,e.max*.6),0,0,"#ff8a2a");else e.vfu=6;if(!e.dead)V.vuela(e,b[0],b[1],36,.6)}}}
 /* orillas que se derraman al exhalar */
 if(Z.f==="exhala"&&Z.k<.9){S.oq=(S.oq||0)-dt;if(S.oq<=0){S.oq=.65;if(!P._vol&&!(P.roll>0)&&!P.fly&&cerca(R,P.x,P.y))G.hurt(4,"la orilla del río");if(!R.mirror)for(i=0;i<R.E.length;i++){e=R.E[i];if(!e.dead&&!e.boss&&!e.mini&&!e.under&&e.t!=="brasita"&&cerca(R,e.x,e.y)){R.cw="lava";G.hitE(e,14,0,0,"#ff8a2a")}}}
  S.bq=(S.bq||0)-dt;if(S.bq<=0&&!R.over){S.bq=(R.mini&&!R.mini.dead?1.5:.82);var u=N.AI&&R.pm?N.AI.predict(1.1):[P.x,P.y],ang=MA.random()*TAU,di=MA.random()<.3?rnd(0,16):rnd(46,170),bx=u[0]+cs(ang)*di,by=u[1]+sn(ang)*di*.7;if(bx>40&&by>130&&bx<m.W-40&&by<m.H-60)V.bomba(bx,by)}enciende(R,dt,p)}
 vuelos(R,dt);bombas(R,dt);cae(R,dt);copos(dt,R);
 /* pisadas, bugs que abren brecha, golpes y ondas que limpian */
 if(!P._vol){limpia(P.x,P.y,P.roll>0?20:9,P.roll>0?0:78);if(P.roll>0&&MA.random()<.5)G.spark(P.x,P.y-2,"#b6aaba",1)}huella(R);
 for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||e.under||e._vz>0)continue;var ci=fl(e.y/8)*AW+fl(e.x/8);if(ci<0||ci>=AW*AH)continue;var a0=AS[ci];if(e.fl>.04&&a0>46){limpia(e.x,e.y,17);if(MA.random()<.2)G.spark(e.x,e.y-3,"#b6aaba",1)}else if(a0>60&&e.t!=="cenizo"){AS[ci]=a0-2;if(a0>205&&!VU[e.t]&&!e.boss)e.slow=MA.max(e.slow||0,.05)}}
 for(i=0;i<R.FX.length;i++){var F=R.FX[i];if(F.ring&&!F._c&&F.r>12){F._c=1;limpia(F.x,F.y,MA.min(96,F.r))}}
 if(R.life){var bi=V.campo().B[fl(P.y/8)*V.GW+fl(P.x/8)],th=bi===5||bi===6?"harina":"chispa";if(R.life.th!==th)R.life.th=th}}
var VU={zumbi:1,fantasmin:1,paloma:1,globo:1,cursor:1,mosco:1,chispa:1,glifo:1,foco:1};
function cerca(R,x,y){return enLava(R,x+14,y)||enLava(R,x-14,y)||enLava(R,x,y+13)||enLava(R,x,y-11)}
/* honda frena tantito */
var oPM=N.pasMul;N.pasMul=function(P,o){if(oPM)oPM.apply(this,arguments);var R=N.R;if(S.R!==R||!R||!V.mia(R)||P.fly||P!==R.P||Z.boss)return;var l=nivel(V.ceniza(P.x+P.mx*7,P.y+P.my*6));if(l>3)o.spd*=.8;else if(l>2)o.spd*=.9};
var oU=N.update;N.update=function(dt){var R=N.R,mi=V.mia(R)&&!!R.map.lv,t0=R?R.t:0;if(mi&&S.R!==R)try{nuevo(R)}catch(x){V.warn(x)}var r=oU.apply(this,arguments);if(!mi||N.R!==R||N.scr!=="game"||R.paused||R.choosing)return r;var d=R.t-t0;if(!(d>0)||d>.2)return r;try{paso(R,d);for(var i=0;i<V.tk.length;i++)V.tk[i](R,d)}catch(x){V.warn(x)}return r};
/* fuera de la zona, el estado compartido queda en reposo (miniaturas, menús) */
var oSR=N.startRun;N.startRun=function(){reposo();Z.boss=0;S.R=null;V.vistoB=null;V.bossF=null;return oSR.apply(this,arguments)};
/* ================= DIBUJO ================= */
var DER=null;function derrame(){if(DER)return DER;var L=V.lava(),a=M.cv(256,64),g=a[1];for(var f=0;f<4;f++)g.drawImage(L,f*2*64,0,64,64,f*64,0,64,64);var id=g.getImageData(0,0,256,64),D=new Uint32Array(id.data.buffer);for(var y=0;y<64;y++)for(var x=0;x<256;x++)if(tn((x&63)*2,y*2,16,128,321)*.7+tn((x&63)*2,y*2,32,128,322)*.3<.5)D[y*256+x]=0;g.putImageData(id,0,0);return DER=a[0]}
function bom(){return V.pzs("bomL",4,24,24,function(q,L,f){var a=f*1.57;q.e(12,12,9,8.4,"lava",0,{tx:V.tx.roca});for(var i=0;i<7;i++){var b=a+i*.9,r=3+i%3*2;L.r(12+cs(b)*r,12+sn(b)*r,3,1,i%2?"#ffc23c":"#ff6a1f")}})}V.bom=bom;
function abajo(g,t){var R=S.R,c=R.cam,cx=c.x,cy=c.y,LW=N.LW,LH=N.LH,m=R.map,i,j,F=LUG.fum;if(!Z.boss){pintaC(g,cx,cy);
  for(i=0;i<HU.length;i++){var h=HU[i];if(!h||!h.k||R.t-h.t>9||h.t>R.t||h.x<cx||h.y<cy||h.x>cx+LW||h.y>cy+LH)continue;g.globalAlpha=MA.min(1,(9-(R.t-h.t))*.5)*.75;px(g,h.x-1,h.y,h.v?2:3,h.v?3:2,h.k===1?"#4a4058":"#5a6aa4")}g.globalAlpha=1;
  /* derrame de las orillas */
  var ex=Z.f==="exhala"?MA.min(1,Z.k*6)*(Z.k>.85?(1-Z.k)*6.6:1):0,av=Z.f==="avisoEx"&&Z.k>.25;if(ex>0||av){var D=derrame(),fr=(fl(t*7)%4)*64,bl=fl(t*9)%2;for(j=fl(cy/16);j<=(cy+LH)/16;j++)for(i=fl(cx/16);i<=(cx+LW)/16;i++){if(i<1||j<1||i>=m.gw-1||j>=m.gh-1)continue;var k=j*m.gw+i;if(m.lv[k]||m.sol[k]!==0||!(m.lv[k-1]||m.lv[k+1]||m.lv[k-m.gw]||m.lv[k+m.gw]))continue;if(ex>0){if(hs(i,j,9)<ex)g.drawImage(D,fr+((i&3)<<4),(j&3)<<4,16,16,i*16,j*16,16,16)}else if((i+j)%2===bl)px(g,i*16+5,j*16+7,6,2,"#ff6a2a")}}
  /* brillo de los tesoros en el lecho */if(S.open&&S.cof&&S.cof.t>R.t){var o=S.cof;if(o.x<cx+8||o.y<cy+20||o.x>cx+LW-8||o.y>cy+LH-8){var dx=o.x-(cx+LW/2),dy=o.y-(cy+LH/2),q=MA.min((LW/2-16)/MA.max(1,MA.abs(dx)),(LH/2-46)/MA.max(1,MA.abs(dy)));S.fle=[cx+LW/2+dx*q,cy+LH/2+dy*q,MA.atan2(dy,dx)]}else S.fle=null}else S.fle=null;
  /* fumarolas: marca, chorro */
  var p=fase(R.t)[2];for(i in S.fum){var f=F[i];if(f[0]<cx-40||f[0]>cx+LW+40||f[1]<cy-30||f[1]>cy+LH+100)continue;var a=p-34-S.fum[i];if(p>31&&p<43&&!(a>=0&&a%2.9<1)){var u=Z.f==="avisoEx"?Z.k:a<0?1:(a%2.9)/2.9;aro(g,f[0],f[1],23,13,fl(t*10)%2?"#ff3d4d":"#ffb03c",22);g.globalAlpha=.3;ell(g,f[0],f[1],21*u,12*u,"#ff5a2a");g.globalAlpha=1}}}
 /* sombras de bombas y rocas calientes */
 for(i=0;i<S.bo.length;i++){var b=S.bo[i],kk=MA.min(1,b.t/b.d);if(!b.h){g.globalAlpha=.3+.35*kk;ell(g,b.x,b.y,b.r*(.35+.65*kk),b.r*.64*(.35+.65*kk),"#0a0618");g.globalAlpha=1;aro(g,b.x,b.y,b.r,b.r*.64,kk>.7&&fl(t*14)%2?"#ffffff":"#ff3d4d",24)}else if(b.q){var z=b.t-b.d;ell(g,b.x,b.y,17,9,"#1a0c14");ell(g,b.x,b.y,13,6.4,z<1.4?"#ff7a2a":"#8a2a1c");ell(g,b.x-1,b.y-1,7,3,z<.8?"#ffd86a":z<1.8?"#ff7a2a":"#5a1c1c")}}
 /* sombra de quien va por el aire */for(i=0;i<S.vu.length;i++){var v=S.vu[i];g.globalAlpha=.4;ell(g,v.o.x,v.gy||v.y0,8,3,"#08051a");g.globalAlpha=1}
 for(i=0;i<V.dp.length;i++)V.dp[i](g,t)}
function aro(g,x,y,rx,ry,c,n){g.fillStyle=c;for(var i=0;i<n;i++){var a=i/n*TAU;g.fillRect(rd(x+cs(a)*rx)-1,rd(y+sn(a)*ry),2,1)}}V.aro=aro;
function chorro(){return V.pzs("chorro",4,40,104,function(q,L,f){for(var y=0;y<100;y++){var v=y/100,w=5+v*12+sn(y*.22+f*1.57)*2.4,c=v<.12?"#ffe48a":v<.24?"#ff9a3c":v<.36?"#c86a4a":v<.7?"#a894a4":"#8d8298";if(v>.72&&tn((y*3)&127,f*30,16,128,331)<.4)continue;L.r(20-w+sn(y*.1+f)*2,102-y,w*2,1,c);if(v>.2)L.r(20-w+3+sn(y*.1+f)*2,102-y,w*.7,1,v<.36?"#ffc08a":"#cabfcc")}},1)}
function arriba(g,t){var R=S.R,c=R.cam,cx=c.x,cy=c.y,LW=N.LW,LH=N.LH,i,F=LUG.fum;
 if(!Z.boss){var p=fase(R.t)[2];if(p>34&&p<43)for(i in S.fum){var f=F[i],a=p-34-S.fum[i];if(a<0||a%2.9>1||f[0]<cx-40||f[0]>cx+LW+40||f[1]<cy-10||f[1]>cy+LH+100)continue;var u=a%2.9,h=u<.12?u/.12:u>.8?(1-u)/.2:1,C=chorro()[fl(t*14)%4],H=rd(103*h);g.globalAlpha=.88;g.drawImage(C,0,104-H,40,H,rd(f[0]-20),rd(f[1]-H+3),40,H);g.globalAlpha=1}}
 for(i=0;i<S.bo.length;i++){var b=S.bo[i];if(b.h)continue;var z=b.d-b.t;if(z<.55){var dz=z*z*620+z*160;g.drawImage(bom()[fl(t*18)%4],rd(b.x-12+z*30),rd(b.y-16-dz));for(var j=1;j<5;j++)px(g,b.x-2+z*30+j*3,b.y-18-dz-j*9,4-(j>>1),6,j<3?"#ff8a2a":"#8d8298")}}
 for(i=0;i<V.da.length;i++)V.da[i](g,t);pintaF(g,R,cx,cy);
 if(S.fle){var q=S.fle,dl=fl(t*5)%2;g.save();g.translate(rd(q[0]),rd(q[1]));for(j=0;j<7;j++){g.fillStyle=dl?"#ffffff":"#ffd23c";var r=6-j;g.fillRect(rd(cs(q[2])*r)-2,rd(sn(q[2])*r)-2,j<2?3:4,j<2?3:4)}g.restore()}
 var LZ=N.LUZ&&N.LUZ.activa()&&!(R.ev&&R.ev.k==="apagon")?N.LUZ:null;if(LZ)LZ.cola.push(fijo);else fijo(g,t)}
/* ---------- marcador: el sismógrafo y consignas cortas ---------- */
var NOM={calma:["TRANQUILO","#3dff7a"],avisoIn:["TOMA AIRE","#ffc62e"],inhala:["INHALA","#5ad8f0"],avisoEx:["AHI VIENE!","#ff3d4d"],exhala:["EXHALA","#ff7a2a"],jefe:["DON GOYO","#ff3d4d"]};
function fijo(g,t){var R=S.R;if(!R||N.R!==R)return;var c=R.cam,cm=[rd(c.x),rd(c.y)],W=74,KK=N.TXK(),q=NOM[Z.f]||NOM.calma,i,am=.8+Z.tem*7;if(!Z.boss&&!R.over&&!R.lleg)V.doble(g,cm[0]+(V.hudX==null?rd(N.LW/2-W*KK/2):V.hudX),V.sitio(cm[1]+N.LH-(V.hudY||24)*KK,20*KK),function(g){var x=0,y=0;px(g,x-1,y-1,W+2,20,K);px(g,x,y,W,18,"#e4dcd0");for(i=0;i<9;i++)px(g,x+i*9,y+1,1,10,"#c8bcb8");px(g,x,y+11,W,7,"#241c34");var o=fl(t*30);g.fillStyle=Z.tem>0?"#d81e34":"#3a3a6a";for(i=0;i<W-6;i++){var a=(o-i)*.33;g.fillRect(x+W-6-i,rd(y+5.5+cl(sn(a*1.7)*sn(a*.41)*am+(Z.tem>.3?sn(a*4.3)*2:0),-5,5)),1,1+(Z.tem>.5?1:0))}a=o*.33;px(g,x+W-6,rd(y+5+cl(sn(a*1.7)*sn(a*.41)*am,-5,5)),6,1,"#1a1430");px(g,x+W-7,rd(y+5+cl(sn(a*1.7)*sn(a*.41)*am,-5,5))-1,2,3,"#ff3d4d");ST.txt(g,q[0],x+3,y+12,q[1]);
   /* cuánto falta */var p=fase(R.t),rs=Z.f==="calma"?(p[2]<18?18-p[2]:68-p[2]):Z.f==="inhala"?31-p[2]:Z.f==="exhala"?43-p[2]:0;if(rs>0)ST.txt(g,String(MA.ceil(rs)),x+W-10,y+12,"#a89cb8");else if(fl(t*8)%2)ST.txt(g,"!!",x+W-10,y+12,"#ff3d4d")});
 var P=R.P;if(Z.f==="avisoEx"&&S.open&&enLava(R,P.x,P.y)&&!P._vol){var s="SAL DEL RIO!",w=s.length*4+4;V.doble(g,P.x-w*KK/2,P.y-48-10*KK,function(g){px(g,-1,-1,w+2,10,K);px(g,0,0,w,8,fl(t*10)%2?"#ff3d4d":"#a01428");ST.txt(g,s,3,2,"#ffffff")});var b=V.orilla(R,P.x,P.y),an=MA.atan2(b[1]-P.y,b[0]-P.x);for(i=0;i<3;i++){var d=20+i*7+fl(t*8)%3*2;px(g,P.x+cs(an)*d-2,P.y-10+sn(an)*d-2,4,4,"#3dff7a")}}
 for(i=0;i<V.fijo.length;i++)V.fijo[i](g,t)}
var oDA=M.drawAnims;M.drawAnims=function(g,t,top){var R=N.R,mi=S.R===R&&V.mia(R);if(mi&&!top&&!(R.arena&&R.arena.esc))try{abajo(g,t)}catch(x){V.warn(x)}var r=oDA.apply(this,arguments);if(mi&&top)try{arriba(g,t)}catch(x){V.warn(x)}return r};
/* con la arena puesta, lo del piso va encima de la losa */
var BG=N.BIG;if(BG&&BG.drawBack){var oDB=BG.drawBack;BG.drawBack=function(g,t){var r=oDB.apply(this,arguments),R=N.R;if(S.R===R&&V.mia(R)&&R.arena&&R.arena.esc)try{abajo(g,t)}catch(x){V.warn(x)}return r}}
/* luces: el río alumbra y late con la respiración */
var oBD=BO.draw;BO.draw=function(g,t,L){var r=oBD.apply(this,arguments),R=N.R;if(S.R!==R||!V.mia(R)||!L)return r;try{var c=R.cam,i,q;if(!Z.boss){var f=Z.c>3?.07:Z.c>2?.14:Z.c<.6?.24:.23;if(S.fzL&&S.fzL.length)f*=.45;for(i=0;i<R.map.luzL.length;i++){q=R.map.luzL[i];if(q[0]<c.x-60||q[0]>c.x+N.LW+60||q[1]<c.y-60||q[1]>c.y+N.LH+60)continue;if(S.fz&&S.fz[fl(q[1]/16)*R.map.gw+fl(q[0]/16)]>R.t)continue;L.push([q[0],q[1],q[2]*(Z.c<.6?1.15:1),"#ff7a2a",f*.72+.02*sn(t*2+i)])}}for(i=0;i<S.bo.length;i++){q=S.bo[i];L.push([q.x,q.y,q.h?30:18,"#ff7a2a",q.h?.3:.12])}for(i=0;i<V.dl.length;i++)V.dl[i](L,t)}catch(x){V.warn(x)}return r};
/* quien va por el aire se dibuja arriba de su sombra */
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e,AI0={sx:1,sy:1,r:0,dx:0,dy:0};AN.e=function(e){var o=oAE.apply(this,arguments);if(!(e._vz>0))return o;AI0.sx=1;AI0.sy=1;AI0.dx=o?o.dx:0;AI0.dy=-e._vz;return AI0}}
/* en apagón o eclipse la zona ya tiene bastante con lo suyo */
V.Zpaso=paso;V.nuevo=nuevo;V.abre=abre;V.cierra=cierra;
})(window.N);
/* ================= LOS BUGS DE LAS FALDAS =================
   Teporingo · Brasita · Cenizo · Tameme · Sismito (y los Goyitos, que vienen con el jefe, y los Copitos, con La Dormida) */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.tk)return;var E=EN.E,AE=N.AE,G=N.G,BO=N.BOSS,M=N.MAP,Z=V.Z,S=V.S4,sph=PX.sph,flat=PX.flat,cyl=PX.cyl,tn=V.tn,hs=V.hs,ell=V.ell,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#0b0714",W="#fffffe",FX={fx:1,nocast:1,nol:1},ON={on:1,nocast:1};
function sen(u){return sn(u*TAU)}function cos(u){return cs(u*TAU)}function rnd(a,b){return a+MA.random()*(b-a)}function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}var snd=V.snd;
function alta(id,o,est,d){N.EST[id]=est;var D=E[id]={n:o.n,beh:o.d,tipo:o.tipo||"Las Faldas de Don Goyo",w:o.w,h:o.h,pal:o.pal,txs:o.tx,draw:function(s,f,st){var T=st==="tele"?((f|0)%3?2:1):0,u=((f|0)%6+(T?0:AE&&AE.fq?AE.fq():0))/6;d(s,u,T,st==="go",f|0,st)}};if(AE&&AE.fq){D.ae=1;if(AE.fam)AE.fam[id]=o.m||"puf"}return D}
function bx(s,x,y,w,h,c){s.rect(rd(x),rd(y),w,h,c,null,FX)}
/* ---------- Teporingo: conejito de los volcanes con el glitch encima ---------- */
function tepo(s,u,T,go,f,li){var h=T?0:go?2:MA.abs(sen(u*.5+.0001))*0+MA.max(0,sen(u))*6,air=h>1.5,q=T?.82:air?1.08:.92,x=13,y=17-h,rx=(go?9.4:7.6)*(2-q),ry=5.4*q,hx=x+(go?7:5.4),hy=y-3.6*q-(T?-1.4:0),oj=li?K:"#ff4fd8";
 /* patas */if(air||go){s.cap(x-5,y+2,x-10-(go?2:0),y+4.4,1.5,"p",1,{ink:"pa"});s.cap(x+4,y+3,x+9+(go?2:0),y+4,1.2,"p",1,{ink:"pd"})}else{s.ell(x-4,21,4,1.8,"p",1,{ink:"pa"});s.ell(x+4,21,2.4,1.5,"p",2,{ink:"pd"})}
 s.ell(x,y+.4,rx,ry,"p",sph(x-2,y-2.4,rx*1.3,ry*1.4,.04),{ink:"cu"});s.ell(x-rx+1,y+1,1.8,1.6,"c",3,{ink:"co"});
 /* orejas cortas y redondas */var or=T?-1.6:air?1.4:0;s.ell(hx-2.6-or*.4,hy-4.6+or*.6,1.7,2.8+(T?1:0),"p",2,{ink:"or"});s.ell(hx-2.4-or*.4,hy-4.2+or*.6,.8,1.6,"r",3,{on:1});s.ell(hx+1.6-or*.2,hy-5+or*.6,1.7,2.8+(T?1:0),"p",3,{ink:"oq"});s.ell(hx+1.7-or*.2,hy-4.6+or*.6,.8,1.6,"r",3,{on:1});
 s.ell(hx,hy,4.6,4,"p",sph(hx-1.4,hy-1.8,5.6,5.2,.1),{ink:"ca"});s.ell(hx+1.8,hy+1.8,2.5,1.8,"c",3,{on:1,nocast:1});
 var ex=rd(hx+.4),ey=rd(hy-1.4);bx(s,ex,ey,2,3,T?"#ffffff":K);bx(s,ex,ey+1,2,T?2:1,oj);if(!T)bx(s,ex,ey,1,1,W);bx(s,rd(hx+3.6),rd(hy+.6),1,1,"#e85a7a");bx(s,rd(hx+1),rd(hy+2.4),2,1,K);
 /* el glitch: renglones corridos en rosa y cian */if(!li){var k=(f*5)%9;bx(s,x-7+k,y-2+(f%3)*2,5,1,"#ff4fd8");bx(s,x-4+(k*2)%8,y+1+(f%2),4,1,"#2cf5ff");if(T||go)bx(s,x-rx-2,y-1,3,1,"#2cf5ff")}}
alta("teporingo",{n:"Teporingo",m:"puf",w:30,h:25,pal:{p:"#b0805a",c:"#f0dcc4",r:"#e88aa0"},tx:{p:"pelo",c:"x",r:"x"},d:"El conejito de los volcanes, con la señal encima. Corre en zigzag, se mete a su madriguera y sale por otra: fíjate dónde se asoman las orejas. Cuando lo vences se le quita el glitch y se va corriendo a su casa."},[7,44,5,7,1,"vtep"],function(s,u,T,go,f){tepo(s,u,T,go,f,0)});
/* ---------- Brasita: carboncito con lumbre en la cabeza ---------- */
alta("brasita",{n:"Brasita",m:"puf",w:26,h:32,pal:{k:"#4a3444",b:"#ff7a22",y:"#ffc84a",w:"#fff2b8",p:"#6a4a50"},tx:{k:"piedra",b:"x",y:"x",w:"x",p:"x"},d:"Un carboncito de buenas. Prende la ceniza por donde pasa y le pega la lumbre a los demás bugs. Solas dan calorcito; tres juntas son fogata. En la nieve se apagan."},[10,40,6,8,1,"vbra"],function(s,u,T,go,f){var b=T?1.4:-MA.abs(sen(u))*2.2,x=13,y=22+b,g=go?1.5:T?1.25:1,l=sen(u)*2.4,i,h=(8.6+sen(u*2)*1.4)*g;
 /* llama atrás */s.poly([x-5*g,y-4,x-6*g+sen(u)*1.4,y-7-h*.35,x-2.4*g,y-5-h*.6,x+sen(u+.2)*2,y-6-h,x+2.6*g,y-5-h*.55,x+6*g+sen(u+.4),y-7-h*.3,x+5*g,y-4],"b",2,{ink:"ll"});s.poly([x-3.2*g,y-4,x-2.6*g,y-6-h*.35,x+sen(u+.3)*1.6,y-6-h*.7,x+2.8*g,y-6-h*.3,x+3.2*g,y-4],"y",3,{on:1,nocast:1});s.poly([x-1.6,y-4,x,y-6-h*.36,x+1.6,y-4],"w",4,{on:1,nocast:1});
 s.cap(x-3,y+5,x-3-l*.6,29,1.2,"p",1,{ink:"pi"});s.cap(x+3,y+5,x+3+l*.6,29,1.2,"p",2,{ink:"pd"});bx(s,x-5-l*.6,29,3,1,K);bx(s,x+2+l*.6,29,3,1,K);
 s.poly([x-7.4,y+1,x-6,y-4.4,x-1,y-6,x+5,y-5,x+7.6,y,x+6.4,y+5,x,y+7,x-6,y+5.4],"k",sph(x-2.6,y-3,10,9,.02),{ink:"cu"});
 /* grietas de brasa */for(i=0;i<5;i++)bx(s,x-6+i*2.6,y+3+rd(sen(i*.3+u*.2)*1.4),2,1,(f+i)%3?"#ff6a1f":"#ffc84a");bx(s,x+4,y-3,1,4,"#ff6a1f");
 var ey=rd(y-3);bx(s,x-4,ey,3,T?4:3,"#fff6c8");bx(s,x+2,ey,3,T?4:3,"#fff6c8");bx(s,x-3,ey+1,1,2,K);bx(s,x+3,ey+1,1,2,K);if(T||go){bx(s,x-5,ey-1,3,1,K);bx(s,x+3,ey-1,3,1,K);bx(s,x-1,y+1,3,2,"#ffc84a")}else bx(s,x-1,y+1,3,1,"#ffc84a")});
/* ---------- Cenizo: fantasma de ceniza; montón cuando se deshace ---------- */
alta("cenizo",{n:"Cenizo",m:"fan",w:34,h:42,pal:{c:"#a294a8",d:"#6e627c",o:"#ff8a2a",l:"#d8ccd8"},tx:{c:"humo",d:"humo",o:"x",l:"x"},d:"Alguien barrió la ceniza y no la recogió. Si le pegas se deshace en un montón, y con la ceniza de alrededor se vuelve a armar. Límpiale el piso y ahí se queda."},[24,34,7,10,2,"vcen"],function(s,u,T,go,f,st){var x=17,i;if(st==="pila"){var q=f%4,h=[7,8,9,10][q];s.ell(x,38,13,3.4,"d",1,{ink:"b"});s.poly([x-13,39,x-7,38-h*.6,x-1,38-h,x+4,38-h*.8,x+13,39],"c",function(a,b){return a<x-3?3:a>x+4?1:2},{ink:"m"});bx(s,x-4,37-h*.4,2,2,"#ff8a2a");bx(s,x+2,37-h*.4,2,2,"#ff8a2a");for(i=0;i<4;i++){var a=(q+i)*1.57;bx(s,x+cs(a)*(12-q),33+sn(a)*3-q*3,2,1,"#d8ccd8")}return}
  var y=15+sen(u)*1.4+(T?2:0),w=T?1.14:1,o1=sen(u)*2,o2=cos(u)*2.4;
  /* cuerpo que se deshilacha */s.poly([x-8*w,y+2,x-9*w+o1*.4,y+12,x-7+o1,y+20,x-4+o2,y+17,x-1+o1*.6,y+25,x+2+o2*.5,y+18,x+5+o1,y+22,x+8*w-o1*.3,y+12,x+8*w,y+2],"c",function(a,b){return a<x-4?3:a>x+4?1:b>y+15?1:2},{ink:"cu"});
  s.poly([x-7,y+8,x+7,y+8,x+7,y+10,x-7,y+11],"d",1,ON);
  /* brazos */var br=T?-9:go?-3:2;s.cap(x-7,y+5,x-13-(T?1:0),y+6+br+o1*.6,2.2,"c",3,{ink:"bi"});s.cap(x+7,y+5,x+13+(T?1:0),y+6+br-o1*.6,2.2,"c",1,{ink:"bd"});
  s.ell(x,y,8.4*w,8,"c",sph(x-3,y-3.4,10.4,10,.06),{ink:"ca"});s.ell(x-3,y-4.4,3,1.6,"l",3,ON);
  /* copete de humo */s.cap(x-1,y-7,x+1+o1*.6,y-10.6,1.8,"c",3,{ink:"cp"});s.cap(x+3,y-6.4,x+5+o2*.4,y-9,1.4,"c",2,{ink:"cp"});
  var ey=rd(y-2);bx(s,x-5,ey,4,T?5:4,K);bx(s,x+2,ey,4,T?5:4,K);bx(s,x-4,ey+1,2,2,"#ff8a2a");bx(s,x+3,ey+1,2,2,"#ff8a2a");bx(s,x-4,ey+1,1,1,"#ffe48a");bx(s,x+3,ey+1,1,1,"#ffe48a");if(T||go){s.ell(x,y+5.4,2.6,2.4,K,null,FX);bx(s,x-1,y+5,2,2,"#7a2a1c")}else bx(s,x-1,y+5,3,1,K)});
/* ---------- Tameme: escarabajo cargador con mecapal ---------- */
function tam(car){return function(s,u,T,go,f){var x=20,by=T?2:MA.abs(sen(u))*(car?.9:2),y=38-by,l=sen(u)*(car?2.2:4.4),r=function(dx,dy,a){s.poly([dx-10,dy+1,dx-8,dy-7,dx-1,dy-10,dx+7,dy-8,dx+10.4,dy-1,dx+7,dy+6,dx-5,dy+7],"r",function(p,q){var d=(p-dx+4)*.05+(q-dy+5)*.09;return d<.1?4:d<.55?3:d<1.05?2:1},{ink:"ro"});s.dots([dx-3,dy-3,dx-2,dy-2,dx-2,dy-1,dx+3,dy+1,dx+4,dy+1,dx+5,dy+2],"r",0,1);bx(s,dx-6,dy-7,4,1,"#c4bac4")};
 /* patas */[[-6,1],[0,-1],[6,1]].forEach(function(q,i){s.cap(x+q[0],y+3,x+q[0]+l*q[1]*.7,46.4,1.4,"g",1,{ink:"p"+i});bx(s,x+q[0]+l*q[1]*.7-1,46,3,1,K)});
 if(car&&!T)r(x-3,y-13+sen(u)*.5);
 /* caparazón y panza */s.ell(x-1,y,10,6.4,"g",sph(x-4,y-3,12,8.4,.04),{ink:"cu"});s.poly([x-2,y-6,x-1,y-6,x-1,y+5,x-2,y+5],"g",0,ON);for(var i=0;i<3;i++)s.ell(x-6+i*2,y-2+i*2,1,1,"y",3,ON);
 /* cabeza con mecapal */var hx=x+9,hy=y-2.4+(T?1:0);s.ell(hx,hy,4.8,4.4,"h",sph(hx-1.6,hy-2,6,5.6,.08),{ink:"ca"});if(car){s.cap(hx-1,hy-3.6,hx+3,hy-3,.9,"m",3,{ink:"me"});if(!T){s.cap(hx-1,hy-3.6,x-2,y-9,.8,"m",2,{ink:"mc"});}}
 s.cap(hx+1,hy-4,hx+4,hy-8+sen(u),.6,"g",2,{ink:"a1"});s.cap(hx+3,hy-3.4,hx+7,hy-6+sen(u+.2),.6,"g",2,{ink:"a2"});
 var ex=rd(hx),ey=rd(hy-1.4);bx(s,ex,ey,car?3:4,car?3:4,W);bx(s,ex+(car?2:2),ey+1,1,2,K);if(car)bx(s,ex,ey-1,4,1,K);else{bx(s,ex+5,ey-2,1,2,"#8fd8ff");bx(s,ex+2,ey+5,2,1,K)}
 if(T){/* la levanta en vilo */r(x+1,y-19-(T-1)*2);s.cap(x+4,y-3,x+8,y-13,1.4,"g",2,{ink:"b1"});s.cap(x-6,y-3,x-8,y-13,1.4,"g",3,{ink:"b2"})}else{s.cap(x+4,y+1,x+8,y+3+l*.3,1.2,"g",2,{ink:"b1"})}}}
var TPAL={g:"#3a9a7a",h:"#e0b070",r:"#8a7a90",m:"#e0584a",y:"#ffd86a"},TTX={g:"cuero",h:"x",r:"piedra",m:"x",y:"x"},TD="Carga su piedra con mecapal, como los de antes. La avienta con toda el alma… y se queda ligerito, sin nada con qué defenderse. Si encuentra otra piedra, vuelve a la carga.";
alta("tameme",{n:"Tameme",m:"puf",w:42,h:50,pal:TPAL,tx:TTX,d:TD},[30,26,9,11,3,"vtam"],tam(1));
alta("tamemel",{n:"Tameme",m:"puf",w:42,h:50,pal:TPAL,tx:TTX,d:TD},[20,40,4,9,3,"vtal"],tam(0));
/* ---------- Sismito: sismógrafo con patas ---------- */
alta("sismito",{n:"Sismito",m:"maq",w:34,h:36,pal:{m:"#c8884a",p:"#f0e8dc",v:"#5a86c0",r:"#e8384a",z:"#8a94b4"},tx:{m:"madera",p:"x",v:"metal",r:"x",z:"cromo"},d:"Siente los temblores antes que nadie y se pone de nervios. Brinca, cae y manda una raya en zigzag por el piso: hazte a un lado. Cuando Don Goyo va a respirar, todos brincan al mismo tiempo."},[22,30,8,10,2,"vsis"],function(s,u,T,go,f){var x=17,b=T?3:go?-3:-MA.abs(sen(u))*1.6,y=20+b,l=sen(u)*3,i,am=T||go?4:1.4;
 [[-7,1],[7,-1]].forEach(function(q,i){s.cap(x+q[0],y+7,x+q[0]+(go?q[0]*.3:l*q[1]*.5),go?33:33.4,1.6,"z",i+1,{ink:"p"+i});s.rect(rd(x+q[0]+(go?q[0]*.3:l*q[1]*.5)-2),33,5,2,"v",1,{ink:"z"+i})});
 s.rect(x-10,y+2,20,8,"m",function(a,c){return c<y+3.4?4:a<x-7?3:a>x+6?1:2},{ink:"ba"});s.rect(x-11,y-9,3,12,"v",3,{ink:"q1"});s.rect(x+8,y-9,3,12,"v",1,{ink:"q2"});
 s.rect(x-8,y-10,16,12,"p",function(a,c){return c<y-7?4:c>y-1?1:3},{ink:"ro"});
 for(i=0;i<14;i++){var a=(i+f*2.3);bx(s,x-7+i,y-4+cl(sn(a*1.9)*sn(a*.7+f)*am,-4,4),1,2,T||go?"#e8384a":"#4a4a8a")}
 /* ojos arriba del rollo y aguja de copete */s.ell(x-4,y-12,3.4,3.2,"p",3,{ink:"o1"});s.ell(x+4,y-12,3.4,3.2,"p",3,{ink:"o2"});var pq=T||go?1:2;bx(s,x-5+(T?f%2:0),y-13,pq+1,pq+1,K);bx(s,x+4-(T?f%2:0),y-13,pq+1,pq+1,K);s.cap(x,y-10,x+(T||go?(f%2?6:-6):sen(u)*3),y-16,.7,"r",3,{ink:"ag"});s.ell(x+(T||go?(f%2?6:-6):sen(u)*3),y-16,1.4,1.4,"r",4);
 bx(s,x-4,y+5,T||go?8:5,T||go?3:1,K);if(T||go)for(i=0;i<4;i++)bx(s,x-3+i*2,y+5,1,1,W)});
/* ---------- gente de La Dormida y de Don Goyo ---------- */
alta("copito",{n:"Copito",m:"puf",w:24,h:28,pal:{n:"#c8daf4",a:"#5ab0e0",o:"#ff8a2a",l:"#ffffff"},tx:{n:"x",a:"x",o:"x",l:"x"},tipo:"Esbirro",d:"Esbirro de La Dormida: cuida que nadie haga ruido. ¡Shhh! Si te alcanza te enfría los pies, y si lo truenas cerca de ella, la despiertas."},[12,42,4,8,1,"vcop"],function(s,u,T,go,f){var b=-MA.abs(sen(u))*3,x=12,y=20+b;s.ell(x,y+1,7.4,6,"n",sph(x-2.4,y-2,9,8,.1),{ink:"c"});s.ell(x+.4,y-8,5.6,5,"n",sph(x-2,y-10,7,6.4,.14),{ink:"h"});s.poly([x-6,y-5,x+6,y-5,x+6,y-2.6,x-6,y-2.6],"a",3,{ink:"b"});s.cap(x+4,y-3,x+8,y+1+sen(u)*1.4,1.2,"a",2,{ink:"b2"});s.poly([x-5,y-11,x+5.4,y-11,x+2+sen(u),y-18],"a",function(a){return a<x?3:2},{ink:"g"});s.ell(x+2+sen(u),y-18,1.8,1.8,"l",4,{ink:"p"});bx(s,x-1,y-9,2,3,K);bx(s,x+3,y-9,2,3,K);bx(s,x+5,y-6,3,1,"#ff8a2a");if(T)bx(s,x+2,y-5,1,4,"#ffffff")});
alta("goyito",{n:"Goyito",m:"puf",w:34,h:38,pal:{r:"#7a6274",l:"#ff7a2a",s:"#e0b060",c:"#c84a3a",h:"#d8ccd8",k:"#2a1c2a"},tx:{r:"piedra",l:"x",s:"x",c:"x",h:"x",k:"x"},tipo:"Esbirro",d:"Esbirro de Don Goyo: un volcancito que lo imita en todo, hasta en el bigote. Tose ceniza. Si lo truenas cerca del jefe, la nube le pica la nariz."},[20,30,6,10,1,"vgoy"],function(s,u,T,go,f){var b=T?1.6:-MA.abs(sen(u))*2,x=17,y=34+b,l=sen(u)*3,i;s.cap(x-5,y-2,x-5+l*.6,36,1.7,"k",1,{ink:"p1"});s.cap(x+5,y-2,x+5-l*.6,36,1.7,"k",2,{ink:"p2"});
 s.poly([x-13,y,x-8,y-10,x-5,y-18,x+5,y-18,x+8,y-10,x+13,y],"r",function(a,c){return a<x-(c-y+20)*.24-1?3:a>x+4?1:2},{ink:"c"});s.poly([x-10,y-5,x+10,y-5,x+12,y-1,x-12,y-1],"c",2,ON);for(i=0;i<5;i++)s.rect(x-10+i*5,y-4,2,3,"s",3,ON);
 /* sombrero */s.ell(x,y-18,11,2.8,"s",sph(x-3,y-20,13,4,.1),{ink:"s"});s.poly([x-5,y-18,x-4,y-24,x+4,y-24,x+5,y-18],"s",function(a){return a<x-1?4:2},{ink:"s2"});s.rect(x-5,y-20,10,2,"c",2,ON);if(T||go){s.ell(x,y-27,4,3,"h",3,{ink:"hu"});s.ell(x+3,y-30,2.6,2,"h",3,{ink:"hu"})}else s.ell(x+sen(u)*2,y-26,2,1.6,"h",3,{ink:"hu"});
 bx(s,x-5,y-14,3,T?1:3,"#fff0c0");bx(s,x+3,y-14,3,T?1:3,"#fff0c0");if(!T){bx(s,x-4,y-13,1,2,K);bx(s,x+4,y-13,1,2,K)}bx(s,x-6,y-16,4,1,K);bx(s,x+3,y-16,4,1,K);
 s.poly([x,y-10,x-7,y-9,x-9,y-6,x-3,y-7.4,x,y-8.4,x+3,y-7.4,x+9,y-6,x+7,y-9],"h",3,{ink:"bi"});if(T||go){s.ell(x,y-5,3,2.4,K,null,FX);bx(s,x-1,y-5,2,2,"#ff7a2a")}});
/* ================= CONDUCTAS ================= */
var B={},MOV=[0,0];function va(x,y){MOV[0]=x;MOV[1]=y;return MOV}
var HO=[],EO=[],FU=[],FN=0,OL=[],RO=[],PI=[],LI=[];
function limpiaTodo(){HO.length=EO.length=OL.length=RO.length=PI.length=LI.length=0;FU.length=0;FN=0}
/* prende una lumbre chica en el piso */
function prende(x,y,q){var o=FU[FN%46];if(!o)o=FU[FN%46]={};o.x=x;o.y=y;o.t=0;o.d=q||2.4;o.f=FN%6;FN++;V.limpia(x,y,11)}V.prende=prende;
B.vtep=function(e,dt,ux,uy,d){var R=N.R,P=R.P;if(e.vm==null){e.vm=0;e.vj=rnd(0,.4);e.vn=0;e.vc=0;e.vs=e.tt>1?1:-1}
 if(e.vm===2){/* debajo de la tierra */e.vj-=dt;e.under=1;e.hide=.5;if(e.vj<=0){e.vm=0;e.under=0;e.hide=0;e.vn=0;e.vj=.1;G.burst(e.x,e.y-2,"#8a7a8a",8);snd("salto",{gap:.12,pitch:1.5});e.st="go";e.vg=.3;e.vx0=ux;e.vy0=uy}return va(0,0)}
 if(e.st==="go"){e.vg-=dt;if(e.vg<=0)e.st="";return va(e.vx0*4.2,e.vy0*4.2)}
 var asusta=e.hp<e.max*.7&&!e.vh;if((e.vn>=5||asusta)&&!e.elite&&!(Z.f==="inhala"&&V.enLava(R,e.x,e.y))){e.vh=asusta?1:e.vh;e.vc++;e.vm=2;e.vj=1.15;HO.push({x:e.x,y:e.y,t:0,R:R});if(HO.length>22)HO.shift();G.burst(e.x,e.y-2,"#8a7a8a",6);snd("swing",{gap:.15,pitch:1.6});
  var a=hs(rd(e.max*10)+e.vc,e.nid||7,3)*TAU,r=62+hs(e.vc,rd(e.tt*9),4)*34,x=P.x+cs(a)*r,y=P.y+sn(a)*r*.72,m=R.map;if(!m.free(x,y)||m.box(x,y,6,4)||V.enLava(R,x,y)){var q=V.orilla(R,x,y);x=q[0];y=q[1]}e.x=x;e.y=y;e.under=1;e.hide=.5;EO.push({x:x,y:y,t:0,d:1.15,R:R,e:e});return va(0,0)}
 e.vj-=dt;if(e.vj<=0){e.vj=.42;e.vs=-e.vs;e.vn++;e.vx0=ux-uy*e.vs*.75;e.vy0=uy+ux*e.vs*.75}var k=e.vj>.12?2.7:.2;return va((e.vx0||ux)*k,(e.vy0||uy)*k)};
B.vbra=function(e,dt,ux,uy,d){var R=N.R;e.vj=(e.vj==null?rnd(0,.3):e.vj)-dt;if(e.vj<=0){e.vj=.3;var n=0,L=R.E,i,q,dx,dy;for(i=0;i<L.length;i++){q=L[i];if(q===e||q.dead||q.under)continue;dx=q.x-e.x;if(dx>46||dx<-46)continue;dy=q.y-e.y;if(dy>40||dy<-40)continue;if(q.t==="brasita"){n++;continue}if(!q.boss&&!q.mini&&dx*dx+dy*dy<420&&!(q.vfu>0)&&NOF.indexOf(q.t)<0)q.vfu=3}
   var b=V.campo().B[cl(fl(e.y/8),0,V.GH-1)*V.GW+cl(fl(e.x/8),0,V.GW-1)],fr=(b===5||b===6)&&!R.arena;e.vfr=fr;e.vq=fr?0:n;if(fr){if(MA.random()<.5)G.spark(e.x,e.y-14,"#e4eefc",2);if(!R.mirror){R.cw="nieve";G.hitE(e,e.max*.045,0,0,"#b4e4f4");if(e.dead)return va(0,0)}}else if(V.ceniza(e.x,e.y)>=96){prende(e.x,e.y+1,n>1?3:2.2)}}
 if(e.vfr){if(e.st)e.st="";return va(ux*.5,uy*.5)}if(e.vq>=2){e.st="go";if(e.vd0==null){e.vd0=e.dmg;e.dmg*=1.6}}else{if(e.st==="go")e.st="";if(e.vd0!=null){e.dmg=e.vd0;e.vd0=null}}return e.vq>=2?va(ux*1.35,uy*1.35):null};
var NOF=["cenizo","copito","sismito","brasita"];
B.vcen=function(e,dt,ux,uy,d){var R=N.R,P=R.P;if(e.st==="pila"){e.vj-=dt;e.vt=(e.vt||0)-dt;if(e.vt<=0){e.vt=.12;e.va=(e.va||0)+V.junta(e.x,e.y,20,14);if(e.va>200&&MA.random()<.6)G.spark(e.x+rnd(-16,16),e.y+rnd(-8,4),"#b6aaba",1)}if(e.vj<=0){if(e.va>620){e.st="";e.vr=(e.vr||0)+1;e.hp=e.max*cl(.3+e.va/7000,.35,.8);e.dmg=e.vd0||7;e.vj=1;G.burst(e.x,e.y-14,"#a294a8",12);G.ring(e.x,e.y-6,24,"#d8ccd8",.25);snd("sube",{gap:.2,pitch:.7})}else if(!R.mirror){R.TX.push({x:e.x,y:e.y-18,v:"SE LO LLEVO EL VIENTO",t:.9,c:"#d8ccd8"});R.cw="ceniza";G.hitE(e,9999)}else e.vj=.2}return va(0,0)}
 if(e.hp<e.max*.5&&(e.vr||0)<2&&!e.elite){e.st="pila";e.vj=2.3;e.va=0;e.vd0=e.dmg;e.dmg=0;e.hp=MA.max(1,e.max*.2);G.burst(e.x,e.y-14,"#a294a8",14);snd("rompe",{gap:.12,pitch:.7});return va(0,0)}
 e.vj=(e.vj==null?rnd(1.5,3):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.3;var a=MA.atan2(P.y-e.y,P.x-e.x);for(var i=1;i<5;i++){V.echa(e.x+cs(a)*i*20,e.y+sn(a)*i*18,8+i*3);PO.push({x:e.x+cs(a)*i*20,y:e.y+sn(a)*i*18-6,t:-i*.05,r:4+i*3})}snd("woosh",{gap:.15,pitch:.8});if(d<104){P.slow=MA.max(P.slow||0,1);R.TX.push({x:P.x,y:P.y-34,v:"COF COF",t:.8,c:"#d8ccd8"})}}return va(0,0)}
 if(e.st==="go"){if(e.vj<=0){e.st="";e.vj=rnd(3.6,5)}return va(0,0)}if(e.vj<=0&&d<100){e.st="tele";e.vj=.6;return va(0,0)}var w=sn(R.t*2.6+e.tt*3)*.7;return va(ux*.9-uy*w,uy*.9+ux*w)};
var PO=[];
B.vtam=function(e,dt,ux,uy,d){var R=N.R,P=R.P;e.vj=(e.vj==null?rnd(.6,1.6):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="";tira(e,e.vx1,e.vy1);if(!e.elite){e.t="tamemel";e.beh="vtal";e.vj=1;e.spd=MA.min(80,e.spd*1.9)}else e.vj=2.2;e._aC=null}return va(0,0)}
 if(e.vj<=0&&d<158&&d>34){e.st="tele";e.vj=.95;var q=N.AI&&R.pm?N.AI.predict(1.2):[P.x,P.y];e.vx1=q[0];e.vy1=q[1];PI.push({k:"m",x:q[0],y:q[1],t:0,d:1.75,R:R});snd("trinquete",{gap:.2,pitch:.7});return va(0,0)}return null};
function tira(e,x,y){PI.push({k:"p",x0:e.x,y0:e.y-30,x1:x,y1:y,t:0,d:.8,dmg:e.dmg*1.1,R:N.R});snd("woosh",{gap:.1,pitch:.7})}
B.vtal=function(e,dt,ux,uy,d){var i,b=null,bd=190,q;e.vj=(e.vj||0)-dt;if(e.vj<=0)for(i=0;i<RO.length;i++){q=RO[i];if(q.R!==N.R||q.t>q.d)continue;var l=MA.hypot(q.x-e.x,q.y-e.y);if(l<bd){bd=l;b=q}}if(b){if(bd<10){b.t=99;e.t="tameme";e.beh="vtam";e.spd/=1.9;e.vj=1.4;e._aC=null;snd("golpe",{gap:.2,pitch:.8});return va(0,0)}return va((b.x-e.x)/bd,(b.y-e.y)/bd)}
 if(d<120)return va(-ux*1.1,-uy*1.1);return va(uy*.4,-ux*.4)};
B.vsis=function(e,dt,ux,uy,d){var R=N.R;e.vj=(e.vj==null?rnd(.8,2):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.42;e.vk=1}return va(0,0)}
 if(e.st==="go"){var k=1-e.vj/.42;e._vz=sn(cl(k,0,1)*MA.PI)*22;if(e.vj<=0){e._vz=0;e.st="";e.vj=rnd(2.4,3.4);if(e.vk){e.vk=0;G.shake(1.2);snd("golpe",{gap:.08,pitch:.7});if(e.va1==null)onda(e,MA.atan2(R.P.y-e.y,R.P.x-e.x));else e.va1=null}}return va(0,0)}
 /* sienten a Don Goyo antes que nadie: todos al mismo compás */if(Z.tem>.3){var c=(R.t*1.7)%1;if(c<dt*2.4){e.st="go";e.vj=.42;e.vk=0}return va(0,0)}
 if(e.vj<=0&&d<150){e.st="tele";e.vj=.55;snd("trinquete",{gap:.2,pitch:1.5});return va(0,0)}return d<64?va(-ux*.6,-uy*.6):null};
function onda(e,a){OL.push({x:e.x,y:e.y,a:a,t:0,l:190,v:150,dmg:e.dmg,R:N.R,h:0,s:MA.random()*9});if(OL.length>16)OL.shift()}V.onda=onda;
B.vcop=function(e,dt,ux,uy,d){e.vj=(e.vj||0)-dt;if(d<16&&e.vj<=0){e.vj=2;var P=N.R.P;P.slow=MA.max(P.slow||0,1.1);N.R.TX.push({x:P.x,y:P.y-34,v:"BRRR",t:.7,c:"#8fd8ff"})}return null};
B.vgoy=function(e,dt,ux,uy,d){e.vj=(e.vj==null?rnd(1.5,3):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.25;V.echa(e.x+ux*16,e.y+uy*12,15);PO.push({x:e.x+ux*14,y:e.y-16,t:0,r:9});snd("woosh",{gap:.2,pitch:1.2})}return va(0,0)}if(e.st==="go"){if(e.vj<=0){e.st="";e.vj=rnd(2.6,4)}return va(0,0)}if(e.vj<=0){e.st="tele";e.vj=.5;return va(0,0)}return null};
var oSt=N.AI.steer;N.AI.steer=function(e,dt,ux,uy,d){var f=B[e.beh];if(!f||!V.mia(N.R))return oSt.apply(this,arguments);if(e.fear>0||e.ally>0)return null;return f(e,dt,ux,uy,d)||oSt.apply(this,arguments)};
/* ================= PASO: lumbres, piedras, ondas, bugs prendidos ================= */
V.tk.push(function(R,dt){var P=R.P,i,o,e,k;if(LI.R!==R){LI.R=R;limpiaTodo();PO.length=0}
 for(i=HO.length-1;i>=0;i--)if((HO[i].t+=dt)>4)HO.splice(i,1);for(i=EO.length-1;i>=0;i--){o=EO[i];o.t+=dt;if(o.t>o.d||o.e.dead)EO.splice(i,1)}for(i=PO.length-1;i>=0;i--)if((PO[i].t+=dt)>.7)PO.splice(i,1);
 for(i=0;i<FU.length;i++){o=FU[i];if(!o||!(o.t<o.d))continue;o.t+=dt;if(!P._vol&&!(P.inv>0)&&!(P.roll>0)&&MA.abs(P.x-o.x)<8&&MA.abs(P.y-o.y)<6&&o.t>.25)G.hurt(3,"la lumbre")}
 /* el fuego se pega: corren más, pero se van quemando */
 for(i=0;i<R.E.length;i++){e=R.E[i];if(!(e.vfu>0)||e.dead)continue;e.vfu-=dt;e.vfd=(e.vfd||0)-dt;if(e.vfd<=0){e.vfd=.5;if(!R.mirror){R.cw="lumbre";G.hitE(e,MA.max(2,e.max*.05),0,0,"#ff8a2a");if(e.dead)continue}}if(!e.under&&!e._vol){var dx=P.x-e.x,dy=P.y-e.y,l=MA.hypot(dx,dy)||1;M.move(e,dx/l*16*dt,dy/l*16*dt,4,2)}}
 for(i=PI.length-1;i>=0;i--){o=PI[i];o.t+=dt;if(o.R!==R||o.t>=o.d){PI.splice(i,1);if(o.k==="p"&&o.R===R)cayo(R,o)}}
 for(i=RO.length-1;i>=0;i--){o=RO[i];o.t+=dt;if(o.t>o.d||o.R!==R){if(o.t<50)G.burst(o.x,o.y-3,"#8a7a90",6);RO.splice(i,1)}}
 for(i=OL.length-1;i>=0;i--){o=OL[i];o.t+=dt;var r=o.t*o.v;if(o.R!==R||r>o.l){OL.splice(i,1);continue}var X=o.x+cs(o.a)*r,Y=o.y+sn(o.a)*r;if(R.map&&R.map.cell(X,Y)===1){OL.splice(i,1);continue}V.limpia(X,Y,9);if(!o.h&&!P._vol&&!(P.inv>0)&&!(P.roll>0)&&MA.abs(P.x-X)<12&&MA.abs(P.y-Y)<9){o.h=1;G.hurt(o.dmg,"una sacudida");P.pull={x:cs(o.a)*90,y:sn(o.a)*70,t:.18}}}});
function cayo(R,o){var P=R.P,x=o.x1,y=o.y1;G.burst(x,y-3,"#8a7a90",10);G.shake(1.6);snd("golpe",{gap:.06,pitch:.55});V.limpia(x,y,22);var dx=(P.x-x)/20,dy=(P.y-y)/13;if(dx*dx+dy*dy<1&&!P._vol&&!(P.inv>0))G.hurt(o.dmg,"una pedrada");if(!R.mirror)for(var j=0;j<R.E.length;j++){var e=R.E[j];if(e.dead||e.boss||e.mini||e.under)continue;dx=(e.x-x)/22;dy=(e.y-y)/15;if(dx*dx+dy*dy<1){R.cw="pedrada";G.hitE(e,26,0,0,"#c4bac4");if(!e.dead)e.stun=MA.max(e.stun||0,.5)}}if(R.map&&R.map.free(x,y)&&!V.enLava(R,x,y)&&RO.length<14)RO.push({x:x,y:y,t:0,d:9,R:R})}
/* ---------- al vencer al teporingo se le quita la señal y el conejito se va a su casa ---------- */
var AN=N.ANIM;if(AN&&AN.die){var oDie=AN.die;AN.die=function(e){try{var R=N.R;if(V.mia(R)&&!e.boss&&!e.mini&&!R.won){if(e.t==="teporingo"&&!(e.hide>0)){if(LI.length>9)LI.shift();var a=MA.atan2(e.y-R.P.y,e.x-R.P.x);LI.push({x:e.x,y:e.y,t:0,dx:cs(a)<0?-1:1,vx:cs(a)*92,vy:sn(a)*52,R:R});G.spark(e.x,e.y-10,"#ff4fd8",7);G.spark(e.x,e.y-10,"#2cf5ff",5);return}
  if(e.t==="brasita"&&V.ceniza(e.x,e.y)>60)prende(e.x,e.y,3);if(e.t==="cenizo")V.echa(e.x,e.y,20);if(e.t==="tameme"&&RO.length<14&&R.map.free(e.x,e.y))RO.push({x:e.x,y:e.y,t:0,d:9,R:R});if(e.t==="goyito"){V.echa(e.x,e.y,18);if(V.cosq)V.cosq(e)}if(e.t==="copito"&&V.bulla)V.bulla(e)}}catch(x){V.warn(x)}return oDie.apply(this,arguments)}}
V.tk.push(function(R,dt){for(var i=LI.length-1;i>=0;i--){var o=LI[i];o.t+=dt;if(o.t>.18){o.x+=o.vx*dt;o.y+=o.vy*dt}if(o.t>1.7||o.R!==R)LI.splice(i,1)}});
/* ================= DIBUJO ================= */
function hoyo(){return V.pz("hoyo",26,14,function(q,L){L.e(13,8,12,5.4,"#1a1424");L.e(12.4,7,11.4,5,"#6e5a68");L.e(13,7.4,8,3.4,"#0b0714");L.r(5,4,9,1,"#a08a96")},1)}
function orejas(){return V.pzs("orejas",3,20,16,function(q,L,f){var h=[4,8,12][f];[[5,0],[12,1]].forEach(function(z){L.e(z[0]+1.5,15-h*.5,2.6,h*.5+1,"#0b0714");L.e(z[0]+1.5,15-h*.5,1.6,h*.5,"#b0805a");L.e(z[0]+1.5,15-h*.45,.8,h*.3,"#e88aa0")});if(f>1){L.r(4,13,12,3,"#8a6048");L.r(6,13,2,2,"#ff4fd8");L.r(12,13,2,2,"#ff4fd8")}},1)}
function peña(){return V.pz("penaT",26,22,function(q){q.p([2,14,5,5,12,1,20,4,24,12,20,19,6,20],"roca",function(x,y){var d=(x-8)*.05+(y-6)*.09;return d<.1?4:d<.5?3:d<1?2:1},{tx:V.tx.roca})})}V.pena=peña;
function ve(c,x,y,m){return x>c.x-m&&x<c.x+N.LW+m&&y>c.y-m&&y<c.y+N.LH+m}
V.dp.push(function(g,t){var R=N.R,c=R.cam,i,o;for(i=0;i<HO.length;i++){o=HO[i];if(ve(c,o.x,o.y,20)){if(o.t>3)g.globalAlpha=4-o.t;g.drawImage(hoyo(),rd(o.x-13),rd(o.y-7));g.globalAlpha=1}}
 for(i=0;i<EO.length;i++){o=EO[i];if(ve(c,o.x,o.y,20)){g.drawImage(hoyo(),rd(o.x-13),rd(o.y-7));if(fl(t*9)%2)V.aro(g,o.x,o.y,16,8.6,"#ff3d4d",16)}}
 for(i=0;i<RO.length;i++){o=RO[i];if(o.t<o.d&&ve(c,o.x,o.y,20)){g.globalAlpha=.4;ell(g,o.x+2,o.y,12,4,"#08051a");g.globalAlpha=o.t>o.d-1.4&&fl(t*10)%2?.5:1;g.drawImage(peña(),rd(o.x-13),rd(o.y-17));g.globalAlpha=1}}
 for(i=0;i<PI.length;i++){o=PI[i];if(o.k==="m"){var k=cl(o.t/o.d,0,1);g.globalAlpha=.2+.25*k;ell(g,o.x,o.y,20*k,12.6*k,"#ff3d4d");g.globalAlpha=1;V.aro(g,o.x,o.y,20,12.6,k>.75&&fl(t*14)%2?"#ffffff":"#ff3d4d",20)}else{k=o.t/o.d;g.globalAlpha=.35;ell(g,o.x0+(o.x1-o.x0)*k,o.y0+30+(o.y1-o.y0-30)*k,9,4,"#08051a");g.globalAlpha=1}}
 /* la raya del sismo */for(i=0;i<OL.length;i++){o=OL[i];var r=o.t*o.v,ca=cs(o.a),sa=sn(o.a),n=0,X0,Y0;for(var q=MA.max(0,r-58);q<=r;q+=4){var am=(1-(r-q)/62)*11,w=((n++)%2?1:-1)*am*(.6+.4*sn(q*.7+o.s)),X=o.x+ca*q-sa*w,Y=o.y+sa*q+ca*w*.8;if(n>1){g.fillStyle="#0b0714";ln(g,X0,Y0+1,X,Y+1,3);g.fillStyle=r-q<16?"#ffffff":r-q<34?"#ff5a5a":"#c81e34";ln(g,X0,Y0,X,Y,2)}X0=X;Y0=Y}}
 for(i=0;i<LI.length;i++){o=LI[i];if(o.t<1.35)continue;g.drawImage(hoyo(),rd(o.x-13),rd(o.y-6))}});
function ln(g,x0,y0,x1,y1,w){var n=MA.max(1,rd(MA.max(MA.abs(x1-x0),MA.abs(y1-y0))/1.6));for(var i=0;i<=n;i++)g.fillRect(rd(x0+(x1-x0)*i/n),rd(y0+(y1-y0)*i/n),w,w)}V.ln=ln;
function libre(f){return V.pz("libre"+f,30,25,function(q,L){var s=new PX.S(30,25,{p:"#b0805a",c:"#f0dcc4",r:"#e88aa0"});tepo(s,f/6,0,0,f,1);var c=s.render();L.d.set(new Uint32Array(c.getContext("2d").getImageData(0,0,30,25).data.buffer))},1)}
V.da.push(function(g,t){var R=N.R,c=R.cam,i,o,k,F=V.fuego(0);for(i=0;i<FU.length;i++){o=FU[i];if(!o||!(o.t<o.d)||!ve(c,o.x,o.y,20))continue;var h=o.t<.2?o.t*5:o.t>o.d-.5?(o.d-o.t)*2:1,H=MA.max(3,rd(18*h));g.drawImage(F[(fl(t*11)+o.f)%6],0,18-H,13,H,rd(o.x-6),rd(o.y-H+2),13,H)}
 for(i=0;i<EO.length;i++){o=EO[i];if(!ve(c,o.x,o.y,20))continue;k=o.t/o.d;var f=k<.3?0:k<.6?1:2;g.drawImage(orejas()[f],rd(o.x-9+(f===2?sn(t*30):0)),rd(o.y-16))}
 for(i=0;i<PI.length;i++){o=PI[i];if(o.k!=="p")continue;k=o.t/o.d;g.drawImage(peña(),rd(o.x0+(o.x1-o.x0)*k-13),rd(o.y0+(o.y1-o.y0)*k-sn(k*MA.PI)*46-14))}
 /* bugs con lumbre encima */var n=0;for(i=0;i<R.E.length&&n<26;i++){var e=R.E[i];if(!(e.vfu>0)||e.dead||e.under||!ve(c,e.x,e.y,20))continue;n++;g.drawImage(F[(fl(t*12)+i)%6],rd(e.x-6),rd(e.y-(e.h||18)-10-(e._vz||0)))}
 for(i=0;i<PO.length;i++){o=PO[i];if(o.t<0)continue;g.globalAlpha=1-o.t/.7;g.drawImage(V.humo()[MA.min(4,fl(o.r/4))],rd(o.x-11),rd(o.y-9-o.t*10));g.globalAlpha=1}
 for(i=0;i<LI.length;i++){o=LI[i];if(o.t>1.5)continue;var im=N.BICHOS&&N.BICHOS.pose&&N.BICHOS.pose("teporingo","libre",o.t<.18?0:fl(o.t*13))||libre(o.t<.18?0:fl(o.t*14)%6),mi=im.width>>1,x=rd(o.x),y=rd(o.y)+3-im.height+(im._dy||0);if(o.vx<0){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(im,-mi,y);g.restore()}else g.drawImage(im,x-mi,y);if(o.t<.9){/* gracias */px(g,x-3,y-5-o.t*9,3,2,"#ff6a9a");px(g,x+1,y-5-o.t*9,3,2,"#ff6a9a");px(g,x-3,y-3-o.t*9,7,1,"#ff6a9a");px(g,x-2,y-2-o.t*9,5,1,"#ff6a9a");px(g,x-1,y-1-o.t*9,3,1,"#ff6a9a");px(g,x,y-o.t*9,1,1,"#ff6a9a")}}});
V.dl.push(function(L){var i,o,c=N.R.cam,n=0;for(i=0;i<FU.length&&n<7;i++){o=FU[i];if(o&&o.t<o.d&&ve(c,o.x,o.y,10)){n++;L.push([o.x,o.y-6,24,"#ff8a2a",.2])}}var E0=N.R.E;for(i=0,n=0;i<E0.length&&n<6;i++)if(E0[i].t==="brasita"&&E0[i].vq>=2&&!E0[i].dead&&ve(c,E0[i].x,E0[i].y,10)){n++;L.push([E0[i].x,E0[i].y-14,30,"#ff8a2a",.26])}});
/* ---------- élites de la zona: mayores que los demás y con maña ---------- */
if(EN.EL){EN.EL.tamayor={n:"Tameme Mayor",base:"tameme",k:1.7,extra:function(s){s.poly([26,26,34,24,35,27,27,29],"#ffd23c",3,{on:1})}};EN.EL.cenmayor={n:"La Tolvanera",base:"cenizo",k:1.7,extra:function(s){s.poly([9,8,12,2,15,6,18,1,21,6,25,3,25,9],"#ff8a2a",3)}}}
V.tk.push(function(R){if(R.mirror||R.boss||R.won||R.over)return;if(!R._vel||R._vel.R!==R)R._vel={R:R,L:[185,425].concat([305,540,250].slice(0,(R.rk&&R.rk.el)||0)),n:0};var Q=R._vel;for(var i=0;i<Q.L.length;i++)if(Q.L[i]&&R.t>=Q.L[i]&&!(R.mini&&!R.mini.dead)&&(!N.RITMO||N.RITMO.libre(R,25))){if(R.t>Q.L[i]+60){Q.L[i]=0;continue}Q.L[i]=0;var id=Q.n++%2?"cenmayor":"tamayor",el=EN.EL[id],p=G.around(170),hp=300*R.rk.hp*(1+R.t/60*.12)*(1+(R.shared?.6:.25)*(R.pl-1)),e=G.spawn(el.base,p[0],p[1],{elite:id,hp:hp,max:hp,r:18,xp:40,sc:1,force:1});if(e&&!e.stub){e.mod=null;e.ver=0;e.dmg*=1.25;e.spd*=.9;e.h*=el.k}snd("aviso");N.banner("¡Élite!",el.n);break}});
/* ---------- registro ---------- */
V.S.base=["teporingo","brasita","cenizo","tameme","sismito"];
if(N.CODEX){var MI=/^(teporingo|brasita|cenizo|tameme|sismito|copito|goyito)$/,oSee=N.CODEX.see;N.CODEX.see=function(k,id){if(id==="tamemel")id="tameme";return oSee.call(this,k,id)};var oB=N.CODEX.bugs;N.CODEX.bugs=function(){return oB.apply(this,arguments).filter(function(b){return b.id!=="tamemel"}).map(function(b){if(MI.test(b.id)&&E[b.id]){b.n=E[b.id].n;b.d=E[b.id].beh;b.w=b.id==="copito"?"Esbirro de La Dormida":b.id==="goyito"?"Esbirro de Don Goyo":"Las Faldas de Don Goyo"}return b})};var oNm=N.CODEX.name;if(oNm)N.CODEX.name=function(id){return id==="tamemel"?"Tameme":MI.test(id)?E[id].n:oNm.apply(this,arguments)}}
V.FU=FU;V.OL=OL;V.PO=PO;
})(window.N);
/* ================= MOTOR DE FIGURAS GRANDES (estados, horno de un cuadro a la vez y conexión con el juego) ================= */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.prende)return;var BO=N.BOSS,G=N.G,MA=Math,fl=MA.floor,rd=MA.round;
var NF={idle:8,run:6,tele:4,hit:3,tired:4,trans:4},C={},COOK=[],hT=0,ORD=["idle","tele","hit","run","tired","trans"],M=V.JF={};V.JC=C;V.NF=NF;
function now(){return performance.now()/1000}function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
var MED={};
function mk(id,st,f,ph){var m=M[id];f=fl(f)%(NF[st]||1);ph=MA.max(1,MA.min(m.ph,ph||1));var k=id+"|"+st+f+"|"+ph;if(C[k])return C[k];var t0=performance.now(),c=MED[k]||m.d(st,f,ph),oj=c._ojo;delete MED[k];if(N.ACAB&&N.ACAB.haz&&!m.sinAc){var q=N.ACAB.haz(c,id+"|"+ph,{});if(q!==c){q._ojo=oj;c=q}}c._ak="vc"+k;c._vc=1;V.jt=MA.max(V.jt||0,performance.now()-t0);return C[k]=c}
function cual(e,t){var tl=e.st==="tele",ph=e.ph||1,z=e._vj||(e._vj={tl:false,t0:t,hit:0,x:e.x,y:e.y,v:0,tm:t}),dt=t-z.tm;if(dt>.004){var v=MA.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(MA.min(v,400)-z.v)*MA.min(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 if(e.trans>0)return["trans",rm()?2:fl(t*12)%4,ph];if(tl!==z.tl){if(!tl&&t-z.t0>=.15)z.hit=t+.46;z.tl=tl;z.t0=t}if(e.dash>0)return["hit",fl(t*11)%3,ph];if(e.tired>0)return["tired",fl(t*4)%4,ph];if(tl){var k=t-z.t0;return["tele",k<.09?0:k<.2?1:rm()?1:2+fl(t*15)%2,ph]}if(t<z.hit)return["hit",MA.min(2,fl((.46-(z.hit-t))/.46*3.2)),ph];if(z.v>12)return["run",fl(t*(z.v>60?12:7))%6,ph];return["idle",fl(t*(M[e.bid].lento&&ph===1?4:7))%8,ph]}
function cocer(id){for(var ph=1;ph<=M[id].ph;ph++)ORD.forEach(function(st){for(var f=0;f<NF[st];f++)COOK.push([id,st,f,ph])})}V.cocer=cocer;
function horno(cada){var t=now(),q,k;if(t-hT<cada)return;while(q=COOK.shift()){k=q[0]+"|"+q[1]+q[2]+"|"+q[3];if(C[k]){delete MED[k];continue}hT=t;if(!MED[k]&&N.ACAB&&N.ACAB.haz){MED[k]=M[q[0]].d(q[1],q[2],q[3]);COOK.unshift(q);hT=t-cada*.5;return}mk(q[0],q[1],q[2],q[3]);return}}
function toma(id,st,f,ph){ph=MA.min(M[id].ph,ph);var k=C[id+"|"+st+f+"|"+ph];if(k)return k;for(var i=NF[st]-1;i>=0;i--)if(C[id+"|"+st+i+"|"+ph]){if(!COOK.length||COOK[0][1]!==st||COOK[0][2]!==f)COOK.unshift([id,st,f,ph]);return C[id+"|"+st+i+"|"+ph]}return mk(id,st,f,ph)}
V.jmk=mk;function mio(e){return e&&(e.boss||e.mini)&&M[e.bid]}
function cuadro(e){var q=cual(e,now()),s=toma(e.bid,q[0],q[1],q[2]);e._vq=q;e._vs=s;var N0=N.NOFLIP;if(N0&&M[e.bid].fijo){/* de rodillas no se voltea: por eso se le puede rodear la espalda */if(e.mira){N0[e.bid]=1;if(e.mira<0)s=s._mir||(s._mir=espejo(s))}else N0[e.bid]=0}return s}
function espejo(s){var c=document.createElement("canvas");c.width=s.width;c.height=s.height;var g=c.getContext("2d");g.translate(s.width,0);g.scale(-1,1);g.drawImage(s,0,0);c._vc=1;c._ak=s._ak+"m";c._ojo=s._ojo;return c}
var oBS=N.bossSpr;N.bossSpr=function(e){return mio(e)?cuadro(e):oBS?oBS.apply(this,arguments):null};
var oRN=N.render;N.render=function(){var R=N.R,e=R&&R.mini;if(e&&!e.dead&&mio(e))try{e._esrc=cuadro(e);e._ef=fl(e.f)%4;e._es=e.st;e._em=e.mod;e._ev=e.ver}catch(x){V.warn(x)}return oRN.apply(this,arguments)};
var oFF=N.flashF;N.flashF=function(src,key,col){if(src&&src._vc){var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._vc=1;c[k]._ak=src._ak+k}return c[k]}return oFF.apply(this,arguments)};
var F2=N.FX2;if(F2){if(F2.bob){var oB=F2.bob;F2.bob=function(e,t){return mio(e)?0:oB.apply(this,arguments)}}if(F2.post){var oPo=F2.post;F2.post=function(g,e){if(!mio(e))return oPo.apply(this,arguments);var ph=e.ph,d=e.dead;e.ph=MA.min(ph||1,2);e.dead=1;try{return oPo.apply(this,arguments)}finally{e.ph=ph;e.dead=d}}}}
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e,A0={sx:1,sy:1,r:0,dx:0,dy:0};AN.e=function(e){if(!mio(e))return oAE.apply(this,arguments);A0.sx=A0.sy=1;A0.r=0;A0.dy=0;A0.dx=!rm()&&e.fl>0?(fl(now()*40)%2?1:-1):0;return A0}}
if(AN&&AN.draw){var oAD=AN.draw,HR=null;AN.draw=function(){var R=N.R;if(R&&R!==HR&&R.t>5){HR=R;COOK.length=0;if(V.mia(R))for(var id in M)cocer(id);else for(var k in C)if(k.indexOf("|idle0|1")<0)delete C[k]}if(!COOK.length&&V.lento&&R&&V.mia(R)&&R.t>60&&!R.boss&&now()-hT>.4){hT=now();V.lento()}if(COOK.length)horno(R&&R.boss?.14:R&&R.mini?.2:.55);return oAD.apply(this,arguments)}}
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(mio(e)){e.h=M[id].eh;e.w=M[id].w;mk(id,"idle",0,1);if(!COOK.length)cocer(id);if(V.naceJ[id])V.naceJ[id](e,N.R)}return e};V.naceJ={};
function caja(src){if(src._bx)return src._bx;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return src._bx=[a,b,c+1,e+1]}
function altoC(e){var m=M[e.bid];return MA.max(e.h,m.h-(m.tops?m.tops[(e.ph||1)-1]:m.top))}
var oBD=BO.draw;BO.draw=function(){var R=N.R,e=R&&R.say&&R.say.e,Q=N.LUZ&&N.LUZ.cola,n=Q?Q.length:0,h0;if(!mio(e)||e.dead)return oBD.apply(this,arguments);var ha=altoC(e);h0=e.h;e.h=ha;try{var r=oBD.apply(this,arguments)}finally{e.h=h0}
 if(Q)for(var i=n;i<Q.length;i++)(function(f,i){Q[i]=function(g,t){var h1=e.h;e.h=ha;try{f(g,t)}finally{e.h=h1}}})(Q[i],i);return r};
if(AN&&AN.post){var oAP=AN.post;AN.post=function(){var c=N.R&&N.R.cine,e=c&&c.e,h0;if(!e||!mio(e))return oAP.apply(this,arguments);var m=M[e.bid];h0=e.h;e.h=(m.h-m.face[1])*2/(e.sc||1);try{return oAP.apply(this,arguments)}finally{e.h=h0}}}
var oFX=EN.frameX;EN.frameX=function(id){return M[id]&&!EN.E[id]?mk(id,"idle",0,1):oFX.apply(this,arguments)};
function cl(v,a,b){return v<a?a:v>b?b:v}
var oRJ=N.retratoJefe;N.retratoJefe=function(id,size,oc){var m=M[id];if(!m)return oRJ?oRJ.apply(this,arguments):null;size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;var s=mk(id,"idle",0,1),b=caja(s);g.drawImage(oc?PX.flash(s,"#2a2058"):s,-cl(rd(m.face[0]-size/2),b[0]-1,MA.max(b[0]-1,b[2]+1-size)),-cl(rd(m.face[1]-size*.5),b[1]-3,MA.max(b[1]-3,b[3]+1-size)));return c};
var _k0=N._mk;N._mk=function(id,st,f,ph){return M[id]?mk(id,st,f,ph):_k0?_k0(id,st,f,ph):null};
/* ---------- lista común de peligros: UP mueve (regresa 1 al acabar), DB piso, DA encima ---------- */
var HJ=V.HJ=[],UP=V.UP={},DB=V.DB={},DA=V.DA={};V.pon=function(k,o){o.k=k;o.t=o.t||0;o.R=N.R;HJ.push(o);return o};
V.tk.push(function(R,dt){for(var i=HJ.length-1;i>=0;i--){var h=HJ[i];if(!h||h.R!==R||R.won){HJ.splice(i,1);continue}h.t+=dt;if(UP[h.k](h,dt,R,R.P)){var z=HJ.indexOf(h);if(z>=0)HJ.splice(z,1)}}});
V.dp.push(function(g,t){for(var i=0;i<HJ.length;i++){var h=HJ[i];if(h.R===N.R&&DB[h.k])DB[h.k](h,g,t)}});
V.da.push(function(g,t){for(var i=0;i<HJ.length;i++){var h=HJ[i];if(h.R===N.R&&DA[h.k])DA[h.k](h,g,t)}});
/* aviso entre jugadores: el anfitrión decide cuándo despierta, duerme o estornuda; los invitados lo repiten */
var CN=null,CRJ=null,OY={};V.oye=OY;function canal(){var n=N.NET,rj=n&&n.rj;if(!rj||!rj.chan)return null;if(CRJ!==rj){CRJ=rj;try{CN=rj.chan("vgo");CN.on(function(d){var R=N.R;if(!R||!R.mirror||!d||typeof d.k!=="string"||!OY.hasOwnProperty(d.k)||!V.mia(R))return;var e=R.boss&&!R.boss.dead&&R.boss.bid===d.b?R.boss:R.mini&&!R.mini.dead&&R.mini.bid===d.b?R.mini:null;if(e)try{OY[d.k](e,R,+d.v||0)}catch(x){V.warn(x)}})}catch(x){CN=null}}return CN}
V.manda=function(k,e,v){var R=N.R;if(!R||!R.shared||R.mirror)return;var c=canal();if(c)try{c.send({b:e.bid,k:k,v:v||0})}catch(x){}};V.guest=function(R){if(R.shared)canal();return R.shared&&R.mirror};
/* en celular la letra va al doble; y nada mío queda debajo de la barra de vida del jefe */
V.doble=function(g,x,y,f){var k=N.LW&&N.TXK();g.save();g.translate(rd(x),rd(y));g.scale(k,k);try{f(g,k)}finally{g.restore()}};
var BA_={t:0,a:-1,b:-1};V.barra=function(){var n=performance.now();if(n-BA_.t<350)return BA_;BA_.t=n;var b=document.querySelector("#hud .bossbar:not([hidden])"),c=N.g&&N.g.canvas,k=N.LW/MA.max(1,innerWidth);if(!b){BA_.a=BA_.b=-1;return BA_}var r=b.getBoundingClientRect();BA_.a=rd(r.top*k)-3;BA_.b=rd(r.bottom*k)+3;return BA_};
/* acomoda un letrero de alto h en la pantalla: y en el mundo → y libre */
V.sitio=function(y,h){var R=N.R,B=V.barra(),v=y-R.cam.y;v=MA.min(v,N.LH-h-4);if(B.a>=0&&v<B.b&&v+h>B.a)v=B.a>N.LH*.5?B.a-h-1:B.b+1;return rd(v+R.cam.y)};
V.libreP=function(P){return P._vol||P.inv>0||P.roll>0||P.down};
})(window.N);
/* ================= LA DORMIDA: dibujo =================
   Fase 1: acostada, con el perfil de la montaña (frente, pecho, rodillas, pies). Fase 2: sentada, con corona de hielo y falda de montaña. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.JF)return;var F=V.FG,A=V.RA,paso=V.paso,luz=V.luz,tn=V.tn,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2;
var W=240,H=176,PI=["#2c3a78","#5a74b4","#94b4dc","#cfe2f4","#ffffff"],PE=["#0c1030","#18225a","#283c86","#4a68b8","#84a8e0"],VE=["#141a48","#26367c","#3c5cac","#6a92d4","#a8cdf0"],HI=["#123a5c","#1f6a90","#3aa4c4","#84dcec","#e4ffff"],RO=["#4a1240","#861e54","#c83a68","#ee7a8a","#ffc4c0"],OR=["#5a3a20","#94662a","#d09a38","#f4cc5c","#fff0b0"],NB=["#3a4a80","#5c70a8","#8aa0cc","#b8cbe8","#e4eefc"];
V.PD={PI:PI,PE:PE,VE:VE,HI:HI,RO:RO,OR:OR,NB:NB};
/* banco de niebla que la carga */
function niebla(G,q,cx,y,w,n,amp){for(var i=0;i<n;i++){var u=i/(n-1)*2-1,a=q*TAU+i*1.3,r=(1-u*u*.62)*amp;G.e(cx+u*w+sn(a)*2,y+cs(a)*1.4+MA.abs(u)*3,r*1.7,r,NB,function(X,Y){var v=(Y-y)/r,s=(X-cx-u*w)/r/1.7;return v>.45?0:v>.05?1:s<-.1&&v<-.35?4:v<-.3?3:2},{sl:1})}}
/* greca bordada sobre una línea */
function greca(L,x0,y0,x1,y1,n,c1,c2){for(var i=0;i<n;i++){var k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;L.r(x,y,3,2,i%2?c1:c2);if(i%2)L.r(x+1,y-1,1,1,c2)}}
/* cabeza de tres cuartos: m = 0 dormida · 1 despierta · 2 grita · 3 agotada; k = tamaño de la corona */
function cabeza(G,hx,hy,m,k,q){var L=G.L,i;G.e(hx-4,hy-2,21,22,PE,.05);
 G.p([hx-12,hy-9,hx-6,hy-15,hx+6,hy-15,hx+14,hy-10,hx+16,hy-1,hx+15,hy+8,hx+10,hy+16,hx+4,hy+20,hx-3,hy+18,hx-10,hy+10],PI,function(X,Y){var s=(X-hx)*.036+(Y-hy)*.026;return s<-.32?4:s<.34?3:s<.72?2:1});
 G.p([hx-14,hy-6,hx-13,hy-17,hx+2,hy-21,hx+15,hy-15,hx+17,hy-7,hx+7,hy-11,hx+1,hy-13,hx-7,hy-7,hx-11,hy+4],PE,function(X,Y){return((X+Y)%7+7)%7<2?3:2});
 var ey=rd(hy-1),e1=rd(hx-4),e2=rd(hx+7);if(m===0||m===3){L.r(e1-2,ey+1,2,1,"#18225a");L.r(e1-1,ey+2,6,2,"#18225a");L.r(e1+4,ey+1,2,1,"#18225a");L.r(e2-1,ey+2,6,2,"#18225a");L.r(e2+5,ey+1,2,1,"#18225a");L.r(e2-2,ey+1,2,1,"#18225a");L.p(e1,ey+4,"#18225a");L.p(e1+3,ey+4,"#18225a");L.p(e2+1,ey+4,"#18225a");L.p(e2+4,ey+4,"#18225a");L.l(e1-1,ey-4,e1+4,ey-5,"#283c86");L.l(e2+4,ey-4,e2,ey-5,"#283c86")}
 else{[[e1,0],[e2,1]].forEach(function(p){L.r(p[0]-1,ey-1,6,5,"#18225a");L.r(p[0],ey,4,3,"#8af4ff");L.r(p[0]+1+p[1],ey,2,3,"#ffffff");L.r(p[0]-1,ey-2,6,1,"#0c1030")});L.l(e1-2,ey-5,e1+4,ey-4,"#283c86",1,2);L.l(e2+5,ey-5,e2,ey-4,"#283c86",1,2)}
 var ch=m===0||m===3?"#e8a0c0":"#a8c4f0";L.r(hx+4,hy+4,2,4,"#94b4dc");L.r(hx+4,hy+8,3,1,"#5a74b4");L.r(hx-7,hy+7,4,2,ch);L.r(hx+11,hy+7,3,2,ch);if(m===2){G.e(hx+4,hy+13,3.6,3,"#18225a",0,{sl:1});L.r(hx+2,hy+13,4,2,"#8af4ff")}else if(m===4||m===0&&q>.5){L.r(hx+2,hy+12,4,3,"#3a4ca0");L.r(hx+3,hy+13,2,1,"#c83a68")}else{L.r(hx+1,hy+12,7,1,"#3a4ca0");L.r(hx+2,hy+13,5,1,"#c83a68")}
 G.e(hx-12,hy+11,2.8,3.4,OR,.1);G.e(hx-12,hy+17,2,2.6,RO,.1);
 [[-15,-12,-26,-28],[-10,-17,-14,-39],[-3,-20,-2,-46],[5,-20,9,-43],[12,-16,21,-35],[16,-11,29,-24]].forEach(function(p){var x1=p[0]+(p[2]-p[0])*k,y1=p[1]+(p[3]-p[1])*k;G.p([hx+p[0]-4.4,hy+p[1]+3,hx+x1,hy+y1,hx+p[0]+4.4,hy+p[1]+2],HI,function(X,Y){var m=hx+p[0]+(x1-p[0])*((hy+p[1]-Y)/(p[1]-y1||1));return X<m-1?4:X<m+.8?3:2})});
 for(i=0;i<6;i++){var af=MA.PI*(1.06+i*.176);G.e(hx+cs(af)*18,hy-3+sn(af)*15,3.2,3,i%2?OR:RO,.2)}}
function dorm(st,f){var G=new F(W,H),L=G.L,q=f/({idle:8,run:6,tele:4,hit:3,tired:4,trans:4}[st]),o=sn(q*TAU),tl=st==="tele",hit=st==="hit",td=st==="tired",tr=st==="trans",run=st==="run",b=td?o*3:tl?[1,2,3,3][f]:tr?4:o*2,Y=run?rd(cs(q*TAU)*1.4):0,i,g=158+Y,hx=56,hy=110+Y+b*.4-(tr?6:0);
 niebla(G,q,120,g+6,104,13,12);
 /* cabellera que se derrama sobre la niebla */
 for(i=0;i<8;i++){var sw=sn(q*TAU+i*.8)*(run?3:1.8),ex=8+i*4.5+sw,ey=g+10-(7-i)*3.4;G.t(hx-8,hy-6+i*1.5,26-i*.4+sw*.5,hy+16+i*1.4,9,7,PE,-.2);G.t(26-i*.4+sw*.5,hy+16+i*1.4,ex,ey,7,1.8,PE,i%3===0?.4:.05)}
 /* la montaña: hombro, cintura, cadera, rodillas y pies, tapados con cobija de nieve */
 var P=[66,g+4,64,g-14,72,122+Y,84,108+Y-b*.6,96,104+Y-b,108,110+Y-b*.7,118,113+Y-b*.3,130,102+Y,143,86+Y,154,79+Y,165,82+Y,176,95+Y,186,103+Y,194,99+Y,203,103+Y,212,119+Y,221,125+Y,229,g-12,236,g+4];
 function sil(x){for(var j=0;j<P.length-2;j+=2)if(x<=P[j+2]&&x>P[j])return P[j+1]+(P[j+3]-P[j+1])*(x-P[j])/(P[j+2]-P[j]);return g}
 G.p(P,VE,function(X,Z0){var n=V.tb(32,501)[(Z0&127)*128+(X&127)],s=.3+(sil(X+8)-sil(X-8))*.032+(Z0-sil(X))*.013+(n-.5)*.8;return s<.1?4:s<.5?3:s<1?2:s<1.45?1:0});
 [[84,106,30,-b*.6],[98,102,40,-b],[134,96,34,0],[146,82,54,0],[158,77,60,0],[170,86,44,0],[193,98,32,0],[206,108,26,0]].forEach(function(p,n){var x=p[0],y=p[1]+Y+p[3];G.p([x-9,y+9,x-4,y-4,x+5,y-3,x+10,y+10,x+5,y+p[2]*.5,x+2,y+p[2],x-3,y+p[2]*.45],PI,function(X){return X<x-2?4:X<x+4?3:2},{sl:1,en:1})});
 for(i=0;i<7;i++)greca(L,72+i*23,g-3+(i%2),90+i*23,g-3+(i%2),6,i%2?"#c83a68":"#f4cc5c",i%2?"#f4cc5c":"#3a86cc");
 /* dedos de los pies asomados */for(i=0;i<4;i++)G.e(222+i*3.2,g-15+i*2.6,2.6,3,PI,.2);
 /* flores que le dejaron encima */[[112,126],[128,120],[140,112],[182,118],[190,128],[120,140],[168,134]].forEach(function(p,n){var cc=n%3===0?"#ee7a8a":n%3===1?"#f4cc5c":"#6ad0e8";L.r(p[0]-2,p[1]+Y,5,1,cc);L.r(p[0],p[1]-2+Y,1,5,cc);L.r(p[0]-1,p[1]-1+Y,3,3,cc);L.p(p[0],p[1]+Y,"#ffffff")});
 /* brazo de almohada */G.t(84,g-8,58,g+2,8,7,PI,-.2);G.t(58,g+2,40,g-8,7,5.4,PI,-.1);G.e(37,g-11,5,5,PI,.1);
 cabeza(G,hx,hy,tr?1:0,tr?.8:.42,tl&&f>0||hit?1:td?(f%4<2?0:1):q);
 /* el otro brazo: abraza el ramo o sopla entre sueños */
 if(tl||hit){var u=tl?[.3,.7,1,1][f]:[1,.8,.4][f];G.t(94,124+Y,108,106-u*8+Y,7.6,6,PI,0);G.t(108,106-u*8+Y,103,88-u*22+Y,6,4.6,PI,.05);G.t(106,98-u*14+Y,105,93-u*18+Y,6.2,6,HI,.1);for(i=0;i<4;i++)G.t(102+i*1.6,84-u*22+Y,97+i*4.4,75-u*22+Y,2.1,1.6,PI,.2);G.e(103,85-u*22+Y,5,5,PI,.1);G.e(103,64-u*22+Y,4+f%2,4+f%2,HI,.4)}
 else{G.t(92,122+Y-b*.4,101,140+Y,7.6,6,PI,0);G.t(101,140+Y,78,146+Y,6,4.8,PI,0);G.t(88,143+Y,84,144.6+Y,6,6,HI,.1);G.t(76,146+Y,73,130+Y,1.6,1.2,A.pino,1);[[72,-31],[67,-27],[77,-28],[69,-22],[76,-22]].forEach(function(p,n){G.e(p[0],158+p[1]+Y,3.4,3.2,n%2?RO:OR,.3)});G.e(76,147+Y,5,4.6,PI,.1);for(i=0;i<3;i++)L.r(73+i*3,146+Y,1,4,"#5a74b4")}
 niebla(G,(q+.5)%1,118,g+13,106,14,8);
 var cv=G.cv();cv._ojo=[tl||hit?103:hx+5,tl||hit?64:hy+13];return cv}
function viva(st,f){var G=new F(W,H),L=G.L,q=f/({idle:8,run:6,tele:4,hit:3,tired:4,trans:4}[st]),o=sn(q*TAU),o2=cs(q*TAU),tl=st==="tele",hit=st==="hit",td=st==="tired",tr=st==="trans",run=st==="run",i,cx=118,li=run?4:hit?7:tl?-4:0,by=td?8+o:tl?[-1,-3,-4,-4][f]:hit?[2,1,0][f]:o*1.4,g=164;
 niebla(G,q,cx,g+2,92,11,11);
 var hx=cx+li+3,hy=44+by+(td?8:0);
 /* cabellera al viento: mechones largos */
 for(i=0;i<9;i++){var s0=i/8,a=MA.PI*(.98+s0*.62),l=58+sn(q*TAU+i*.7)*4+(i%2)*10,ex=hx-14+cs(a)*l+(td?4:0),ey=hy+6-sn(a)*-1*0+sn(a)*l*(td?-.5:.66)+(td?20:0),mx=(hx+ex)/2+sn(q*TAU+i)*5,my=(hy+ey)/2-8;G.t(hx-4,hy+(i-4)*1.6,mx,my,9,6.4,PE,-.2);G.t(mx,my,ex,ey,6.4,1.4,PE,i%3===0?.35:.05)}
 /* falda: la montaña entera, con sus canaletas de nieve */
 var tp=88+by;G.p([cx-15+li*.4,tp,cx+17+li*.4,tp,cx+28,tp+20,cx+46,tp+36,cx+66,g-20,cx+88,g,cx-86,g,cx-62,g-24,cx-44,tp+34,cx-26,tp+18],VE,function(X,Y){var u=(X-cx)/(20+(Y-tp)*.9),n=V.tb(32,511)[(Y&127)*128+(X&127)],s=u*.9+(n-.5)*.9;return s<-.5?3:s<.12?2:s<.62?1:0});
 /* nieve que escurre en picos */[[-60,-30,16],[-38,-4,20],[-14,8,30],[8,30,28],[30,56,22],[54,78,14]].forEach(function(p,n){var y0=tp+MA.abs(p[0]+p[1])*.5*.62+4,m=(p[0]+p[1])/2;G.p([cx+p[0],y0+8,cx+m-4,y0-2,cx+m+5,y0,cx+p[1],y0+9,cx+m+6,y0+p[2]*.8,cx+m+1,y0+p[2]*1.7,cx+m-5,y0+p[2]*.7],PI,function(X,Y){return X<cx+m-3?4:X<cx+m+3?3:2},{sl:1,en:1})});
 for(i=0;i<5;i++)greca(L,cx-66+i*28,g-13+MA.abs(i-2)*1.5,cx-44+i*28,g-13+MA.abs(i-1.6)*1.5,7,i%2?"#c83a68":"#f4cc5c",i%2?"#f4cc5c":"#3a86cc");
 /* brazo de atrás */
 function brazo(x,y,d,fr){var e1,m1,an;if(tl){e1=[x+d*17,y-12];m1=[x+d*24,y-38];an=-1.57-d*.25}else if(hit){e1=[x+d*17,y+2];m1=[x+d*39,y-4+f*3];an=d>0?.1:MA.PI-.1}else if(td){e1=[x+d*9,y+17];m1=[x+d*5,y+38];an=1.4}else if(tr){e1=[x+d*20,y-6];m1=[x+d*36,y-24+f%2*2];an=-1.57+d*.8}else{e1=[x+d*15,y+13];m1=[x+d*30,y+3+o*2*d];an=d>0?-.35:MA.PI+.35}
  G.t(x,y,e1[0],e1[1],8.4,6.8,PI,fr?.05:-.25);G.t(e1[0],e1[1],m1[0],m1[1],6.8,4.8,PI,fr?.05:-.25);G.t(e1[0]+(m1[0]-e1[0])*.62,e1[1]+(m1[1]-e1[1])*.62,e1[0]+(m1[0]-e1[0])*.8,e1[1]+(m1[1]-e1[1])*.8,6.4,6.2,HI,.1);
  for(i=0;i<4;i++){var b=an+(i-1.5)*(td?.12:.36);G.t(m1[0]+cs(b)*3,m1[1]+sn(b)*3,m1[0]+cs(b)*10,m1[1]+sn(b)*10,2.3,1.6,PI,.1);if(!td)G.p([m1[0]+cs(b)*9-sn(b)*2,m1[1]+sn(b)*9+cs(b)*2,m1[0]+cs(b)*17,m1[1]+sn(b)*17,m1[0]+cs(b)*9+sn(b)*2,m1[1]+sn(b)*9-cs(b)*2],HI,3)}G.e(m1[0],m1[1],5.4,5,PI,.1);
  if(tl||tr){G.e(m1[0]+cs(an)*20,m1[1]+sn(an)*20,5+f%2,5+f%2,HI,.4);L.r(m1[0]+cs(an)*20-2,m1[1]+sn(an)*20-2,3,3,"#ffffff")}}
 brazo(cx-19+li*.7,78+by,-1,0);
 /* torso con huipil y pechera de hielo */
 G.p([cx-20+li*.7,72+by,cx-8+li*.8,66+by,cx+10+li*.8,66+by,cx+21+li*.7,72+by,cx+19+li*.4,tp+6,cx+15+li*.3,tp+14,cx-14+li*.3,tp+14,cx-18+li*.4,tp+6],PI,function(X,Y){var s=(X-cx)*.034+(Y-70)*.022;return s<-.3?4:s<.26?3:s<.74?2:1});
 greca(L,cx-13+li*.6,tp+3,cx+14+li*.6,tp+3,9,"#c83a68","#3a86cc");greca(L,cx-13+li*.5,tp+8,cx+13+li*.5,tp+8,9,"#f4cc5c","#c83a68");
 G.p([cx-15+li*.8,70+by,cx+1+li*.8,77+by,cx+17+li*.8,70+by,cx+12+li*.7,84+by,cx+1+li*.7,92+by,cx-10+li*.7,84+by],HI,function(X,Y){return X<cx-5+li?4:X<cx+4+li?3:X<cx+10+li?2:1});L.r(cx+li*.7,80+by,3,6,"#ffffff");
 /* hombreras: carámbanos */[-1,1].forEach(function(d){for(i=0;i<3;i++){var x=cx+li*.7+d*(17+i*4),y=74+by-i*1.5;G.p([x-3.4,y+4,x+d*(4+i*2),y-12+i*3,x+3.4,y+4],HI,function(X){return X<x?4:2})}});
 /* cuello y cabeza de tres cuartos */
 G.t(cx+1+li*.8,70+by,hx,hy+14,6,5.6,PI,-.35);cabeza(G,hx,hy,td?3:hit||tr||tl&&f>1?2:1,tr||tl?1.15:1,0);
 brazo(cx+20+li*.7,78+by,1,1);
 niebla(G,(q+.5)%1,cx,g+9,98,13,7);
 var cv=G.cv();cv._ojo=[rd(hx+5),rd(hy+13)];return cv}
V.JF.dormida={d:function(st,f,ph){return ph>1?viva(st,f):dorm(st,f)},w:W,h:H,ph:2,eh:74,top:66,tops:[70,6],face:[58,112],lento:1};
if(!EN.B.dormida)EN.B.dormida={n:"La Dormida",st:"Las Faldas de Don Goyo",w:W,h:H,pal:{b:"#9ec4ee"},draw:function(){}};
})(window.N);

/* ================= LA DORMIDA: pelea de paciencia =================
   Dormida cuenta borregos y suspira. Cada golpe tuyo hace RUIDO; si te alejas, el ruido baja. Al llenarse despierta con su armadura de hielo
   (recibe menos daño y pega de verdad) hasta que le gana otra vez el sueño y cabecea: ahí es cuando conviene pegarle.
   Por donde pasa, la lava se hace hielo: puentes que sirven para cruzar… mientras duran. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.JF||!V.JF.dormida)return;var BO=N.BOSS,BA=BO.A,G=N.G,M=N.MAP,Z=V.Z,S=V.S4,HJ=V.HJ,UP=V.UP,DB=V.DB,DA=V.DA,pon=V.pon,ell=V.ell,hs=V.hs,snd=V.snd,PD=V.PD,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e",ROJO="#ff3d4d";
function rnd(a,b){return a+MA.random()*(b-a)}function pick(a){return a[fl(MA.random()*a.length)]}function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
function mini(){var e=N.R&&N.R.mini;return e&&!e.dead&&e.bid==="dormida"?e:null}V.dorm=mini;
function duele(P,d,q){if(!V.libreP(P))G.hurt(d,q)}
/* ---------- hielo sobre la lava ---------- */
V.hiela=function(R,x,y,r,dur){var m=R.map;if(!m.lv)return 0;if(!S.fz){S.fz=new Float32Array(m.lv.length);S.fzL=[]}var n=0,t=R.t+dur;for(var j=MA.max(0,fl((y-r)/16));j<=(y+r)/16&&j<m.gh;j++)for(var i=MA.max(0,fl((x-r)/16));i<=(x+r)/16&&i<m.gw;i++){var c=j*m.gw+i;if(!m.lv[c])continue;var dx=i*16+8-x,dy=(j*16+8-y)*1.2;if(dx*dx+dy*dy>r*r)continue;if(!(S.fz[c]>R.t)){n++;if(S.fzL.indexOf(c)<0)S.fzL.push(c);m.sol[c]=0}if(S.fz[c]<t)S.fz[c]=t}if(n){M.flow(-9999,-9999);if(n>3)snd("grieta",{gap:.4,pitch:1.6})}return n};
var DT=0;V.tk.push(function(R,dt){if(!S.fz||!S.fzL.length)return;DT-=dt;if(DT>0)return;DT=.25;var m=R.map,n=0;for(var i=S.fzL.length-1;i>=0;i--){var c=S.fzL[i];if(S.fz[c]>R.t)continue;S.fzL.splice(i,1);S.fz[c]=0;if(!S.open){m.sol[c]=2;n++}if(R.FX.length<240&&MA.random()<.4)G.spark((c%m.gw)*16+8,fl(c/m.gw)*16+8,"#e4ffff",3)}if(n){M.flow(-9999,-9999);snd("rompe",{gap:.3,pitch:1.7})}});
/* hielo: placas azules que siguen de una celda a otra, con grietas; 128×128 = 8×8 celdas distintas */
function hojaH(){return V.pz("hieloR",128,128,function(q,L){var P=[],i,j;for(j=0;j<5;j++)for(i=0;i<5;i++)P.push([(i+.15+hs(i,j,521)*.7)*25.6,(j+.15+hs(j,i,522)*.7)*25.6,hs(i,j,523)]);
 for(var y=0;y<128;y++)for(var x=0;x<128;x++){var a=1e9,b=1e9,z=0,ux=0,uy=0;for(i=0;i<25;i++){var dx=x-P[i][0],dy=y-P[i][1];if(dx>64)dx-=128;if(dx<-64)dx+=128;if(dy>64)dy-=128;if(dy<-64)dy+=128;var d=dx*dx+dy*dy*1.7;if(d<a){b=a;a=d;z=P[i][2];ux=dx;uy=dy}else if(d<b)b=d}var e=MA.sqrt(b)-MA.sqrt(a),n=V.tn(x,y,16,128,524),l=-ux-uy;L.r(x,y,1,1,e<1.2?"#122c54":e<2.8&&l>4?"#6494b8":n>.7?"#3f729e":z>.62?"#326190":z>.28?"#285280":"#1f446e")}
 /* rayas de patinazo y burbujas atrapadas */for(i=0;i<16;i++){var X=hs(i,1,525)*118,Y=hs(i,2,525)*120,w=4+hs(i,3,525)*8;for(j=0;j<w;j++)L.r(X+j,Y-j*.5,1,1,"#5486ac")}for(i=0;i<26;i++)L.r(hs(i,4,525)*126,hs(i,5,525)*126,2,1,i%3?"#183a62":"#6494b8")},1)}
/* la misma hoja con la orilla mordida y escarcha: k = lados que dan a la lava (1 arriba, 2 izquierda, 4 abajo, 8 derecha); esquinas redondas */
var HM=[];function hojaM(k){if(HM[k])return HM[k];var H=hojaH(),c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d");g.drawImage(H,0,0);if(k){var id=g.getImageData(0,0,128,128),D=new Uint32Array(id.data.buffer),F1=V.U32("#8fb8d0"),F2=V.U32("#5a8ab0"),S1=V.U32("#0e2444"),i=function(a,s){return V.tn(a&127,s,8,128,526)*4.4};for(var y=0;y<128;y++)for(var x=0;x<128;x++){var u=x&15,v=y&15,a=k&1?v-i(x,1):99,b=k&2?u-i(y,2):99,d=k&4?15-v-i(x,3):99,e=k&8?15-u-i(y,4):99,m=MA.min(a,b,d,e),n=function(p,q){if(p<8&&q<8){var z=8-MA.hypot(8-p,8-q);if(z<m)m=z}};n(a,b);n(a,e);n(d,b);n(d,e);if(m<0)D[y*128+x]=0;else if(m<1.2)D[y*128+x]=m===d||m===e?S1:F1;else if(m<3&&!(m===d||m===e))D[y*128+x]=F2}g.putImageData(id,0,0)}return HM[k]=c}
V.pintaHielo=function(g,cx,cy,LW,LH,t){var R=S.R;if(!S.fz||!S.fzL||!S.fzL.length||!R)return;var m=R.map,T=R.t,W0=m.gw,Fz=S.fz;for(var k=0;k<S.fzL.length;k++){var c=S.fzL[k],i=c%W0,j=fl(c/W0),x=i*16-cx,y=j*16-cy;if(x<-16||y<-16||x>LW||y>LH)continue;var q=Fz[c]-T;if(q<=0||q<1.5&&fl(t*9)%2)continue;var o=(m.lv[c-W0]&&!(Fz[c-W0]>T)?1:0)|(m.lv[c-1]&&!(Fz[c-1]>T)?2:0)|(m.lv[c+W0]&&!(Fz[c+W0]>T)?4:0)|(m.lv[c+1]&&!(Fz[c+1]>T)?8:0);g.drawImage(hojaM(o),(i&7)*16,(j&7)*16,16,16,x,y,16,16)}};
/* ---------- ruido ---------- */
V.bulla=function(q){var e=mini();if(!e||e.ph>1||MA.hypot(q.x-e.x,q.y-e.y)>84)return;e.rui=MA.min(100,(e.rui||0)+6);N.R.TX.push({x:q.x,y:q.y-26,v:"CRAC!",t:.7,c:"#8af4ff"})};
function despierta(e,R){V.manda("des",e,e.eno||0);e.ph=2;e.eno=MA.min(3,(e.eno||0)+1);e.desp=10+e.eno*1.6;e.trans=1.3;e.act=null;e.q=[];e.dash=0;e.st="";e.tired=0;e.pt=.4;e.shd=1e9;HJ.length=0;e.rui=100;G.shake(6);snd("jefe");snd("grieta",{gap:0,pitch:.7});G.ring(e.x,e.y-40,120,"#8af4ff",.5);V.hiela(R,e.x,e.y,190,16);var P=R.P,dx=P.x-e.x,dy=P.y-e.y,l=MA.hypot(dx,dy)||1;if(l<120)P.pull={x:dx/l*170,y:dy/l*150,t:.4};N.banner("¡La despertaste!",e.eno===1?"Con la armadura casi no le duele: aguanta hasta que le gane el sueño":e.eno===2?"Más enojada que la vez pasada. Aguanta":"Ya le arruinaste la siesta por completo");BO.say(e,["¿Quién anda haciendo tanta bulla?","¿Otra vez? ¡Estaba soñando bonito!","¡YA ME DESVELARON!"][e.eno-1])}
function duerme(e,R){V.manda("dor",e);e.ph=1;e.desp=0;e.rui=0;e.shd=0;e.act=null;e.q=[];e.st="";e.tired=5;e.pt=.8;snd("curar",{pitch:.6});N.banner("Le ganó el sueño","Pégale mientras cabecea: 5 s de daño extra y no hace ruido");BO.say(e,pick(["…cinco minutitos más…","…apaguen… la luz…","…¿en qué borrego iba…?"]))}
V.oye.des=function(e,R,v){if(e.ph<2){e.eno=v;despierta(e,R)}};V.oye.dor=function(e,R){if(e.ph>1)duerme(e,R)};
V.naceJ.dormida=function(e,R){e.rui=0;e.eno=0;e.desp=0;e.ph=1;e.uhp=null;if(!V.vDor)N.banner&&BO.later(e,3,function(){if(e.dead)return;V.vDor=1;N.banner("Shhh… está dormida","Tus golpes hacen RUIDO. Aléjate un poco y se le pasa; si se llena la barra, despierta")})};
var oFS=N.foeShield;N.foeShield=function(e,v){if(e&&e.bid==="dormida"&&e.mini)return v*.4;return oFS?oFS.apply(this,arguments):v};
V.tk.push(function(R,dt){var e=mini();if(!e)return;var P=R.P,d=MA.hypot(P.x-e.x,P.y-e.y);if(e.uhp==null)e.uhp=e.hp;var g0=e.uhp-e.hp;e.uhp=e.hp;
 /* que la figura no se salga de cuadro: se acomoda a un lado, no encima */var lim=P.y-N.LH/2+(e.ph>1?186:140);if(N.LW>420&&e.y<lim)e.y+=MA.min(80*dt,lim-e.y);if(e.y>P.y+74)e.y-=60*dt;if(d<150&&MA.abs(e.x-P.x)<104&&N.LW>420)e.x+=(e.x<P.x?-1:1)*52*dt;/* en vertical la pantalla es angosta: se queda arriba de ti, al centro */if(N.LW<=420){var ex=MA.abs(e.x-P.x)-34;if(ex>0)e.x+=(e.x<P.x?1:-1)*MA.min(ex,70*dt);var ey=P.y-86-e.y;e.y+=cl(ey,-70*dt,70*dt)}
 V.hc=(V.hc||0)-dt;if(V.hc<=0){V.hc=.5;V.hiela(R,e.x,e.y,e.ph>1?120:84,7)}
 if(e.trans>0)return;if(e.ph>1){e.shd=1e9;e.desp-=dt;e.rui=cl(e.desp/(10+e.eno*1.6)*100,0,100);if(e.desp<=(V.guest(R)?-3:0))duerme(e,R);return}
 e.shd=0;if(e.tired>0){e.rui=0;return}if(g0>0){e.rui=MA.min(100,(e.rui||0)+g0/e.max*330);e.qt=1}else{e.qt=(e.qt||0)-dt;if(e.qt<=0)e.rui=MA.max(0,(e.rui||0)-dt*(d>150?20:11))}
 if(V.guest(R))e.rui=MA.min(e.rui,99);if(e.rui>=100)despierta(e,R);else if(e.rui>70&&fl(R.t*1.2)!==e.rk){e.rk=fl(R.t*1.2);snd("aviso",{gap:.5,pitch:.6})}
 if(!R.mirror&&(e.cop=(e.cop==null?5:e.cop)-dt)<=0){e.cop=11;var n=0;for(var i=0;i<R.E.length;i++)if(R.E[i].t==="copito"&&!R.E[i].dead)n++;if(n<5)for(i=0;i<2;i++){var a=i*2.1+R.t,q=G.spawn("copito",e.x+cs(a)*62,e.y+sn(a)*34);if(q)q.xp=1}}});
if(N.RITMO&&N.RITMO.GENTE)N.RITMO.GENTE.dormida=["copito","cenizo","teporingo"];
/* ---------- 1 · cuenta borregos: brincan en fila y caen donde está marcado ---------- */
BA.dborregos=function(e,o,lv){var P=N.R.P,n=5+(e.eno||0),a=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";BO.later(e,.8,function(){e.st=""});BO.say(e,pick(["…un borrego… dos borregos…","…tres… cuatro… ¿ése ya lo conté?…","…brinca, chiquito…"]));for(var i=0;i<n;i++)(function(i){BO.later(e,i*.62,function(){if(e.dead||e.ph>1)return;var P=N.R.P,x0=e.x+cs(a)*30,y0=e.y-30,q=i%2?[P.x+rnd(-34,34),P.y+rnd(-24,24)]:N.AI&&N.R.pm?N.AI.predict(1):[P.x,P.y];pon("borr",{x0:x0,y0:y0,x:q[0],y:q[1],d:1.25,n:i+1,c:0,dmg:e.dmg*.7});snd("salto",{gap:.05,pitch:1.1+i*.06})})})(i);return{t:1.4+n*.62}};
UP.borr=function(h,dt,R,P){if(!h.h&&h.t>=h.d){h.h=1;h.t1=h.t;snd("rebote",{gap:.05,pitch:.8});G.burst(h.x,h.y-4,"#e4eefc",8);V.limpia(h.x,h.y,22);var dx=(P.x-h.x)/21,dy=(P.y-h.y)/14;if(dx*dx+dy*dy<1&&!V.libreP(P)){G.hurt(h.dmg,"un borrego de nube");P.slow=MA.max(P.slow||0,1.4);R.TX.push({x:P.x,y:P.y-34,v:"QUE SUEÑO...",t:1,c:"#cfe2f4"})}/* el segundo brinco sigue derecho */if(h.c<1){var a=MA.atan2(h.y-h.y0,h.x-h.x0);pon("borr",{x0:h.x,y0:h.y,x:h.x+cs(a)*66,y:h.y+sn(a)*48,d:.95,n:h.n,c:1,dmg:h.dmg})}}return h.h&&(h.c<1||h.t>h.t1+.5)};
DB.borr=function(h,g,t){if(h.h)return;var k=h.t/h.d;g.globalAlpha=.2+.3*k;ell(g,h.x,h.y,21*k,14*k,"#3a5ab0");g.globalAlpha=1;V.aro(g,h.x,h.y,21,14,k>.7&&fl(t*14)%2?"#ffffff":"#ff3d4d",18);g.globalAlpha=.3;ell(g,h.x0+(h.x-h.x0)*k,h.y0+(h.y-h.y0)*k+(h.c?0:30*(1-k)),9,4,"#08051a");g.globalAlpha=1};
DA.borr=function(h,g,t){var k=MA.min(1,h.t/h.d),x=h.x0+(h.x-h.x0)*k,y=h.y0+(h.y-h.y0)*k-sn(k*MA.PI)*(h.c?34:52),B=borr();if(h.h){g.globalAlpha=MA.max(0,1-(h.t-h.t1)*2);y-=(h.t-h.t1)*20}var im=B[h.h?2:k<.5?0:1],f=h.x<h.x0;if(f){g.save();g.translate(rd(x),0);g.scale(-1,1);g.drawImage(im,-17,rd(y-24));g.restore()}else g.drawImage(im,rd(x-17),rd(y-24));px(g,x-3,y-34,7,8,K);ST.txt(g,String(h.n%10),rd(x-1),rd(y-32),"#8af4ff");g.globalAlpha=1};
function borr(){return V.pzs("borrN",3,34,28,function(q,L,f){var y=f===1?1:0;[[9,20-f*2,f?-3:0],[13,21,0],[21,21,0],[25,20,f?3:1]].forEach(function(p){L.r(p[0]+p[2],p[1],2,5,"#283c86")});[[10,14,6],[17,12,7],[23,14,5.6],[14,17,6],[21,17,6]].forEach(function(p){q.e(p[0],p[1]+y,p[2],p[2]*.86,PD.NB,.25,{sl:0})});[[10,14,5],[17,12,6],[23,14,4.6],[14,17,5],[21,17,5]].forEach(function(p){q.e(p[0],p[1]+y,p[2],p[2]*.86,PD.NB,.3,{sl:1})});q.e(28,13+y,4,3.6,PD.PE,.2);L.r(28,12+y,3,1,"#ffffff");q.t(25,11+y,23,14+y,1.4,1,PD.PE,.3);L.e(25,9+y,3,2.2,"#ffffff");if(f===2)L.r(28,12,3,1,"#84a8e0")})}
/* ---------- 2 · suspiro: un aire frío que barre despacito y hace puente ---------- */
BA.dsuspiro=function(e,o,lv){var P=N.R.P,a=MA.atan2(P.y-e.y,P.x-e.x),s=MA.random()<.5?1:-1,en=e.ph>1;e.st="tele";BO.later(e,en?.85:1.2,function(){if(e.st==="tele")e.st=""});pon("susp",{e:e,a:a-s*(en?.7:.45),v:s*(en?.62:.34),W:en?.85:1.2,T:en?2.2:2.6,an:en?.3:.24,L:en?210:180,dmg:en?e.dmg*.6:4,cd:0});if(!en)BO.say(e,pick(["…fffuuu…","…zzz…"]));snd("woosh",{pitch:.5});return{t:en?3.4:4.2,heavy:0}};
function boca(e){var c=e._vs,o=c&&c._ojo||[120,60],s=N.R.P.x<e.x?-1:1;return[e.x+s*(o[0]-120),e.y+3-176+o[1]]}
UP.susp=function(h,dt,R,P){var e=h.e;if(!e||e.dead||e.trans>0||e.tired>0)return 1;if(h.t<h.W)return;if(!h.s){h.s=1;snd("woosh",{pitch:.7,gap:0})}h.a+=h.v*dt;if(h.t>h.W+h.T)return 1;var dx=P.x-e.x,dy=(P.y-e.y)*1.15,d=MA.hypot(dx,dy),k=MA.abs(((MA.atan2(dy,dx)-h.a+MA.PI*5)%TAU)-MA.PI);h.cd-=dt;h.fz=(h.fz||0)-dt;if(h.fz<=0){h.fz=.2;for(var r=50;r<h.L;r+=42)V.hiela(R,e.x+cs(h.a)*r,e.y+sn(h.a)*r*.87,26,14)}
 if(d<h.L&&k<h.an&&!V.libreP(P)){P.slow=MA.max(P.slow||0,.5);if(h.cd<=0){h.cd=.55;G.hurt(h.dmg,"un suspiro helado")}}if(!R.mirror&&(h.eq=(h.eq||0)-dt)<=0){h.eq=.3;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||q.mini||q.boss||q.t==="copito")continue;dx=q.x-e.x;dy=(q.y-e.y)*1.15;if(MA.hypot(dx,dy)<h.L&&MA.abs(((MA.atan2(dy,dx)-h.a+MA.PI*5)%TAU)-MA.PI)<h.an){q.slow=MA.max(q.slow||0,1.2);q.vfu=0}}}};
DB.susp=function(h,g,t){var e=h.e,i,r;if(h.t<h.W){g.fillStyle=fl(t*10)%2?ROJO:"#ffffff";for(var s=-1;s<2;s+=2)for(i=40;i<h.L;i+=9)g.fillRect(rd(e.x+cs(h.a+h.an*s)*i),rd(e.y+sn(h.a+h.an*s)*i*.87),2,2);var b=h.a+(h.v>0?1:-1)*(h.an+.1+(fl(t*6)%3)*.06);for(i=70;i<h.L;i+=40)px(g,e.x+cs(b)*i-1,e.y+sn(b)*i*.87-1,3,3);return}};
DA.susp=function(h,g,t){if(h.t<h.W)return;var e=h.e,m=boca(e),H=nubF(),al=MA.min(1,(h.W+h.T-h.t)*3,(h.t-h.W)*5);for(var i=0;i<13;i++){var u=((i*.077+t*1.1)%1),r=20+u*(h.L-20),w=(hs(i,3,6)-.5)*2*h.an*.86,a=h.a+w,k=MA.min(1,u*2.2),X=m[0]*(1-k)+(e.x+cs(a)*r)*k,Y=m[1]*(1-k)+(e.y-8+sn(a)*r*.87)*k,f=u<.3?0:u<.62?1:2;g.globalAlpha=al*(u>.8?(1-u)*4:.85);g.drawImage(H[f],rd(X-14),rd(Y-10))}g.globalAlpha=1};
function nubF(){return V.pzs("nubF",3,28,20,function(q,L,f){var r=[4,6.4,8.6][f];[[0,0,1],[-.8,.3,.7],[.8,.25,.75]].forEach(function(z){L.e(14+z[0]*r,11+z[1]*r,r*z[2],r*z[2]*.72,"#8ab4e4")});L.e(13,10,r*.7,r*.46,"#cfe6fa");L.e(12,9,r*.36,r*.24,"#ffffff");for(var i=0;i<4;i++)L.r(5+i*6,3+(i*7+f*3)%13,2,1,"#ffffff")},1)}
/* ---------- 3 · se jala la cobija: dos franjas de nieve caen y una queda libre ---------- */
BA.dcobija=function(e,o,lv){var P=N.R.P,en=e.ph>1,v=fl(MA.random()*3),y0=P.y-(v*46+23)+rnd(-14,14),li=fl(MA.random()*3);e.st="tele";BO.later(e,.9,function(){e.st=""});for(var i=0;i<3;i++)if(i!==li)pon("cobi",{x:P.x,y:y0+i*46+23,d:en?1.15:1.5,dmg:e.dmg*(en?.8:.55)});snd("aviso",{pitch:.7});BO.say(e,en?"¡Fuera de mi cama!":pick(["…me destapan…","…hace fresquito…"]));return{t:en?2.6:3.4}};
UP.cobi=function(h,dt,R,P){if(!h.h&&h.t>=h.d){h.h=1;G.shake(4);snd("golpe",{gap:.05,pitch:.5});snd("woosh",{gap:.05,pitch:.6});if(MA.abs(P.y-h.y)<21&&MA.abs(P.x-h.x)<240&&!V.libreP(P)){G.hurt(h.dmg,"la cobija de nieve");P.slow=MA.max(P.slow||0,1.2)}if(!R.mirror)for(var i=0;i<R.E.length;i++){var q=R.E[i];if(!q.dead&&!q.mini&&!q.boss&&!q.under&&MA.abs(q.y-h.y)<21&&MA.abs(q.x-h.x)<240){R.cw="nieve";G.hitE(q,30,0,0,"#e4eefc");q.slow=MA.max(q.slow||0,1)}}for(var x=-200;x<=200;x+=44)V.hiela(R,h.x+x,h.y,30,12)}if(h.h&&h.t<h.d+1.6&&MA.abs(P.y-h.y)<18&&MA.abs(P.x-h.x)<240&&!P._vol)P.slow=MA.max(P.slow||0,.12);return h.t>h.d+2.1};
DB.cobi=function(h,g,t){var c=N.R.cam,x0=MA.max(c.x-4,h.x-240),x1=MA.min(c.x+N.LW+4,h.x+240),w=rd(x1-x0);if(w<4)return;if(!h.h){var k=h.t/h.d;g.globalAlpha=.16+.2*k;px(g,x0,h.y-21,w,42,fl(t*10)%2?"#8ab4e4":"#5a7ac0");g.globalAlpha=1;g.fillStyle=k>.7&&fl(t*14)%2?"#ffffff":ROJO;for(var x=fl(x0/14)*14;x<x1;x+=14){g.fillRect(x,rd(h.y-21),8,1);g.fillRect(x,rd(h.y+21),8,1)}return}var a=MA.min(1,h.d+2.1-h.t),N0=nevada();g.globalAlpha=a;for(x=fl(x0/64)*64;x<x1;x+=64)g.drawImage(N0,x,rd(h.y-23));g.globalAlpha=1};
DA.cobi=function(h,g,t){if(h.h||h.t<h.d-.24)return;var c=N.R.cam,k=(h.d-h.t)/.24,x0=MA.max(c.x-64,h.x-240),x1=MA.min(c.x+N.LW,h.x+240),N0=nevada();for(var x=fl(x0/64)*64;x<x1;x+=64)g.drawImage(N0,x,rd(h.y-23-k*150-(x/64&1)*8))};
function nevada(){return V.pz("nevF",64,46,function(q,L){for(var x=0;x<64;x++){var a=V.tn(x*2,3,32,128,531)*6,b=V.tn(x*2,9,32,128,532)*6;for(var y=fl(a);y<46-b;y++){var n=V.tn(x*2,(y*2.7)&127,32,128,533);L.r(x,y,1,1,y<a+2?"#c8dcf4":y>43-b?"#3a4c90":n>.6?"#b4ccec":n>.4?"#94b0dc":"#7a96cc")}}},1)}
/* ---------- 4 · despierta: alud con dos huecos ---------- */
BA.dalud=function(e,o,lv){var P=N.R.P,s=MA.random()<.5?1:-1,n=(e.eno||1)>2?2:1;e.st="tele";BO.later(e,1.1,function(){e.st=""});BO.say(e,pick(["¡Que tiemble la ladera!","¡Alud!"]));for(var i=0;i<n;i++)pon("alud",{x0:P.x-s*230*(i?-1:1),y0:P.y,s:s*(i?-1:1),W:1.2+i*1.5,g1:rnd(-90,-20),g2:rnd(24,96),dmg:e.dmg*.9});snd("aviso",{pitch:.6});return{t:3.6+n,heavy:0}};
UP.alud=function(h,dt,R,P){if(h.t<h.W)return;if(!h.o){h.o=1;snd("explosion",{pitch:.6,gap:.1})}h.x=h.x0+h.s*(h.t-h.W)*165;if(fl(h.t*8)!==h.sk){h.sk=fl(h.t*8);G.shake(1.4);V.hiela(R,h.x,P.y,60,10)}var dy=P.y-h.y0,sal=MA.abs(dy-h.g1)<23||MA.abs(dy-h.g2)<23;if(!h.c&&!sal&&MA.abs(P.x-h.x)<13&&MA.abs(dy)<170&&!V.libreP(P)){h.c=1;G.hurt(h.dmg,"el alud");P.pull={x:h.s*230,y:0,t:.35}}if(!R.mirror)for(var i=0;i<R.E.length;i++){var q=R.E[i];if(!q.dead&&!q.mini&&!q.boss&&!q.under&&!(q._al>R.t)&&MA.abs(q.x-h.x)<14&&MA.abs(q.y-h.y0)<170){dy=q.y-h.y0;if(MA.abs(dy-h.g1)<20||MA.abs(dy-h.g2)<20)continue;q._al=R.t+1;R.cw="alud";G.hitE(q,60,h.s*260,0,"#ffffff")}}return h.t>h.W+2.9};
DB.alud=function(h,g,t){if(h.t>h.W+.6)return;/* flechas verdes: por ahí sí pasas */var c=N.R.cam,b=fl(t*8)%2;[h.g1,h.g2].forEach(function(q){var y=rd(h.y0+q);g.globalAlpha=.22;px(g,c.x,y-23,N.LW,46,"#3dff7a");g.globalAlpha=1;for(var x=8;x<N.LW;x+=46)for(var i=0;i<5;i++)px(g,c.x+x+(h.s>0?i:-i)*2+(t*50*h.s%46),y-4+i-(i>2?0:0),2,9-i*2,b?"#ffffff":"#3dff7a")});var ex=h.s>0?c.x+2:c.x+N.LW-7;if(h.t<h.W)px(g,ex,c.y,5,N.LH,b?ROJO:"#ffffff")};
DA.alud=function(h,g,t){if(h.t<h.W)return;var B=bolaN(),c=N.R.cam;for(var i=0;i<26;i++){var y=h.y0-170+i*13.4,dy=y-h.y0;if(MA.abs(dy-h.g1)<20||MA.abs(dy-h.g2)<20||y<c.y-20||y>c.y+N.LH+30)continue;g.drawImage(B[(fl(t*12)+i)%4],rd(h.x-19+sn(t*14+i*2)*4),rd(y-28-MA.abs(sn(t*9+i))*5))}};
function bolaN(){return V.pzs("bolaN",4,38,36,function(q,L,f){var a=f*1.57;q.e(19,21,15,13,PD.PI,.1);for(var i=0;i<4;i++){var b=a+i*1.6;q.e(19+cs(b)*8,21+sn(b)*6.6,6.6,5.6,PD.PI,.25,{sl:1})}[[4,7],[31,5],[2,20],[34,17]].forEach(function(p,n){L.r(p[0]+(f+n)%3,p[1]-(f*2+n)%4,3,3,"#ffffff")})})}
/* ---------- 5 · estacas que corren hacia ti ---------- */
BA.destacas=function(e,o,lv){var P=N.R.P,a=MA.atan2(P.y-e.y,P.x-e.x),n=(e.eno||1)>1?3:2;e.st="tele";BO.later(e,.7,function(){e.st=""});for(var k=0;k<n;k++){var b=a+(k-(n-1)/2)*.42;for(var i=0;i<9;i++)pon("esta",{x:e.x+cs(b)*(44+i*24)+sn(i*1.7)*7,y:e.y+sn(b)*(44+i*24)*.86,d:.7+i*.1,v:(i+k)%3,dmg:e.dmg*.7})}snd("aviso",{pitch:1.4});return{t:2.5}};
UP.esta=function(h,dt,R,P){if(!h.h&&h.t>=h.d){h.h=1;snd("grieta",{gap:.07,pitch:1.5});V.hiela(R,h.x,h.y,20,11);if(MA.abs(P.x-h.x)<13&&MA.abs(P.y-h.y)<10&&!V.libreP(P))G.hurt(h.dmg,"una estaca de hielo")}return h.t>h.d+.75};
DB.esta=function(h,g,t){if(h.h)return;g.globalAlpha=.4;ell(g,h.x,h.y,11*MA.min(1,h.t/h.d),6.5*MA.min(1,h.t/h.d),"#3a5ab0");g.globalAlpha=1;V.aro(g,h.x,h.y,12,7,fl(t*12)%2?ROJO:"#ffffff",10)};
DA.esta=function(h,g){if(!h.h)return;var k=h.t-h.d,H=rd(34*(k<.08?k/.08:k>.55?MA.max(0,1-(k-.55)*5):1)),im=estaca()[h.v];if(H>1)g.drawImage(im,0,34-H,26,H,rd(h.x-13),rd(h.y-H+4),26,H)};
function estaca(){return V.pzs("estH",3,26,34,function(q,L,f){[[7,18,-4],[13,30,[0,3,-3][f]],[19,15,4]].forEach(function(p){q.p([p[0]-5,33,p[0]+p[2],33-p[1],p[0]+5,33],PD.HI,function(x,y){var m=p[0]+p[2]*(33-y)/p[1];return x<m-1?4:x<m+1?3:2})})})}
/* ---------- ficha ---------- */
BO.D.dormida={n:"La Dormida",mini:1,mv:"keep",keep:104,spd:15,hp:1.1,th:[],line:["…zzz… bajito… que me despiertan…","¿Quién anda haciendo tanta bulla?"],ph:[["dborregos","dsuspiro","dcobija"],["dalud","destacas","dsuspiro","dcobija"]]};
/* ---------- marcas en pantalla: medidor de ruido y las zetas ---------- */
var OJ=null;V.fijo.push(function(g,t){var e=mini();if(!e||e.hide>0)return;var K2=N.TXK(),c=N.R.cam,X0=cl(e.x-34*K2,c.x+3,c.x+N.LW-71*K2);V.doble(g,X0,V.sitio(e.y+12,18*K2),function(g){var x=0,y=0,r=cl((e.rui||0)/100,0,1),b=fl(t*10)%2,i;px(g,x-2,y-2,72,19,K);px(g,x-1,y-1,70,9,"#26367c");/* orejita */px(g,x+1,y,5,7,"#cfe2f4");px(g,x+2,y+1,3,4,"#5a74b4");px(g,x+3,y+2,1,2,"#18225a");for(i=0;i<12;i++){var on=i<r*12;px(g,x+9+i*5,y+1,4,5,on?(e.ph>1?(b?"#ffffff":"#ff3d4d"):i>8?(b?"#ffffff":"#ff5a5a"):i>5?"#ffc62e":"#3dff7a"):"#141a48")}ST.txt(g,e.ph>1?"DESPIERTA":e.tired>0?"CABECEA: PEGALE":"RUIDO",x+(e.tired>0?4:e.ph>1?16:24),y+10,e.ph>1?"#ff9aa0":e.tired>0?(b?"#3dff7a":"#ffffff"):"#cfe2f4")})});
V.da.push(function(g,t){var e=mini(),i;if(!e||e.hide>0)return;
 if(e.ph<2&&!(e.trans>0)){var s=N.R.P.x<e.x?-1:1;for(i=0;i<3;i++){var u=(t*.4+i*.33)%1,X=rd(e.x+s*(-40+u*26+sn(u*7+i)*4)),Y=rd(e.y-92-u*46),z=i%2?5:7;g.globalAlpha=u>.75?(1-u)*4:1;px(g,X-1,Y-1,z+2,z+2,K);px(g,X,Y,z,1,"#ffffff");px(g,X,Y+z-1,z,1,"#ffffff");for(var j=1;j<z-1;j++)px(g,X+z-1-j,Y+j,1,1,"#ffffff");g.globalAlpha=1}}});
V.dl.push(function(L){var e=mini();if(e){L.push([e.x,e.y-50,86,e.ph>1?"#7ae8ff":"#9ec4ff",e.ph>1?.36:.24])}});
/* al vencerla no se rompe: se vuelve a acostar y se hace montaña */
var F2=N.FX2;if(F2&&F2.shatter){var oSh=F2.shatter;F2.shatter=function(e){if(e&&e.bid==="dormida"&&e.mini)return;return oSh.apply(this,arguments)}}
var AN=N.ANIM;if(AN&&AN.die){var oDi=AN.die;AN.die=function(e){if(e&&e.bid==="dormida"&&e.mini)return;return oDi.apply(this,arguments)}}
var oMD=BO.miniDown;BO.miniDown=function(e){if(e&&e.bid==="dormida"){HJ.length=0;pon("duer",{x:rd(e.x),y:rd(e.y),f:N.R.P.x<e.x});N.unlock&&(e.eno||0)<1&&N.unlock("volcan_shh")}return oMD.apply(this,arguments)};
UP.duer=function(h,dt){if(MA.random()<dt*14)G.spark(h.x+rnd(-90,90),h.y-rnd(4,60),"#e4eefc",1);return h.t>4.2};
DA.duer=function(h,g,t){var s=V.jmk("dormida","idle",fl(t*3)%8,1),k=h.t>2.6?1-(h.t-2.6)/1.6:1,H=rd(176*k);g.save();g.translate(h.x,h.y+3-H);if(h.f)g.scale(-1,1);if(H>1){g.globalAlpha=MA.min(1,k*1.6);g.drawImage(s,0,0,240,H,-120,0,240,H)}g.restore();g.globalAlpha=1;var T=h.t<2.1?"…PERDON… YA ME DORMI…":"…BUENAS NOCHES…";T=T.replace(/…/g,"");var w=T.length*4+8;if(h.t<3.8){px(g,h.x-w/2-1,h.y-112,w+2,12,K);px(g,h.x-w/2,h.y-111,w,10,"#e4eefc");ST.txt(g,T,rd(h.x-w/2+4),h.y-108,"#18225a")}};
if(N.STAGES){V.S.mini="dormida"}
})(window.N);
/* ================= DON GOYO: dibujo =================
   Gigante de roca con sombrero-fumarola, cejas de nieve, bigote de humo, sarape de lava vieja y bastón de tiempero.
   Fase 2: se le abren grietas. Fase 3: el sombrero hace erupción. Cuando estornuda cae de rodillas y se le ve la antena en la espalda. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.JF)return;var F=V.FG,A=V.RA,tn=V.tn,paso=V.paso,luz=V.luz,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2;
var W=232,H=204,RK=["#171020","#33283c","#54455a","#7a6878","#a89498"],SA=["#1c0c18","#3c1622","#6c2430","#a03c3a","#d06a4c"],HU=["#5a5070","#7c7294","#a49ab8","#d0c8dc","#f4f0fa"],PA=["#4a2c20","#86562c","#bc8a3e","#e4bc62","#fbe8a8"],MD=["#22121e","#46282c","#744636","#a2704a","#cfa070"],AN=["#141a34","#2c3a66","#4a62a0","#7e9ad0","#c4dcf4"],NI=["#6a80b8","#94aad8","#c0d0ee","#e4ecfa","#ffffff"];
V.PG={RK:RK,SA:SA,HU:HU,PA:PA,MD:MD,AN:AN,NI:NI};
var CAL=["#ff5a1f","#ff8a2a","#ffc23c","#fff0a8"];
/* antena de NEONIA: mástil, plato y foco rojo; k = tamaño */
V.antena=function(G,x,y,a,k,f,on){var L=G.L,c=cs(a),s=sn(a),X=function(d,e){return x+c*d-s*e},Y=function(d,e){return y+s*d+c*e},l=58*k,i;G.t(x,y,X(l,0),Y(l,0),3*k,1.8*k,AN,0);for(i=1;i<5;i++){var d=i*l*.19;G.t(X(d,-6*k),Y(d,-6*k),X(d,6*k),Y(d,6*k),1.3,1.3,AN,.2)}
 var px_=X(l*.62,-13*k),py=Y(l*.62,-13*k);G.t(X(l*.62,0),Y(l*.62,0),px_,py,1.6,1.6,AN,0);G.e(px_,py,11*k,12*k,AN,function(U,Z){var u=(U-px_)/(11*k),v=(Z-py)/(12*k);return u*u+v*v>.72?4:u*.6+v*.7>.1?2:1});G.e(px_-1,py-1,3*k,3*k,["#5a1040","#a01a6a","#ff4fd8","#ff8ae8","#ffffff"],.3);
 G.e(X(l+3,0),Y(l+3,0),3.6*k,3.6*k,on?["#7a1020","#c01a30","#ff3d4d","#ff8a8a","#ffffff"]:["#2a0a14","#5a1020","#8a1a28","#b02a34","#d84a4a"],.3);
 if(on)for(i=0;i<5;i++){var b=(f*2+i)*1.3;L.r(X(l*.5,0)+cs(b)*(15+i*3)*k,Y(l*.5,0)+sn(b)*(12+i*2)*k,i%2?4:2,1,i%2?"#2cf5ff":"#ff4fd8")}};
/* roca con canto */
var T6=null;function piedra(G,cx,cy,rx,ry,r,b,o){T6=T6||V.tb(16,601);G.f(cx-rx,cy-ry,cx+rx,cy+ry,function(x,y){var u=(x-cx)/rx,v=(y-cy)/ry;u*=u;v*=v;return u*MA.sqrt(MA.sqrt(u))*.6+v*MA.sqrt(MA.sqrt(v))*.6+(u+v)*.4<=1},function(x,y){return paso(luz((x-cx)/rx,(y-cy)/ry)+(b||0))+(T6[(y&127)*128+(x&127)]>.64?.8:T6[(y&127)*128+(x&127)]<.3?-.6:0)},r,o)}
function dibuja(st,f,ph){var G=new F(W,H),L=G.L,q=f/({idle:8,run:6,tele:4,hit:3,tired:4,trans:4}[st]),o=sn(q*TAU),o2=cs(q*TAU),tl=st==="tele",hit=st==="hit",td=st==="tired",tr=st==="trans",run=st==="run",i,j,g=194,cx=108,
 by=td?20+o:tl?[-1,-3,-5,-4][f]:hit?[4,2,0][f]:tr?-3-f%2:run?-MA.abs(o)*3:o*1.6,li=td?18:run?5:hit?9:tl?-5:0,cal=ph>2||tr?2:ph>1?1:0,hx=cx+12+li*1.4+(td?16:0),hy=84+by+(td?18:0);
 /* antena: siempre está; de rodillas se ve completa */
 if(!td&&!V.sinAnt)V.antena(G,cx-40+li*.6,104+by,-2.0+(run?.05*o:0),.82,f,f%2);
 /* piernas y huaraches */
 if(td){piedra(G,cx-34,g-13,24,13,RK,-.1);piedra(G,cx+22,g-11,26,12,RK,0);G.t(cx-52,g-6,cx-20,g-6,2,2,MD,.1)}
 else[[-24,0],[26,.5]].forEach(function(p,k){var l=run?MA.max(0,sn((q+p[1])*TAU))*7:0,x=cx+p[0]+(run?cs((q+p[1])*TAU)*6:0);piedra(G,x,g-22-l,16,17,RK,k?-.15:.05);piedra(G,x+5,g-7-l,21,8.4,RK,k?0:.15);G.t(x-10,g-9-l,x+16,g-12-l,2.4,2.4,MD,.2);G.t(x-2,g-16-l,x+10,g-5-l,2.2,2.2,MD,.1);L.r(x-14,g-1-l,38,2,"#22121e")});
 /* brazo de atrás */
 var ax=cx-44+li*.7,ay=112+by,e1,m1;if(tl){e1=[ax-20,ay-6];m1=[ax-26,ay-38]}else if(hit){e1=[ax-21,ay+13];m1=[ax-34,ay+30]}else if(td){e1=[ax-4,ay+30];m1=[ax+18,g-8]}else if(tr){e1=[ax-24,ay-8];m1=[ax-40,ay-36+f%2*3]}else{e1=[ax-18,ay+22];m1=[ax-16+o*2,ay+48+o2*2]}
 function brazo(x,y,e,m,b){G.t(x,y,e[0],e[1],13,11,RK,b,{tx:V.tx.roca});G.t(e[0],e[1],m[0],m[1],11,9.5,RK,b,{tx:V.tx.roca});G.t(e[0]+(m[0]-e[0])*.6,e[1]+(m[1]-e[1])*.6,e[0]+(m[0]-e[0])*.78,e[1]+(m[1]-e[1])*.78,10.6,10.4,SA,b);piedra(G,m[0],m[1],12.5,11.5,RK,b+.1);var a=MA.atan2(m[1]-e[1],m[0]-e[0]);for(var i=0;i<4;i++){var z=a+(i-1.5)*.42;G.e(m[0]+cs(z)*11,m[1]+sn(z)*10.4,4.6,4.4,RK,b+.15)}if(cal)L.l(e[0]-3,e[1]-5,e[0]+4,e[1]+6,CAL[cal-1],2)}
 brazo(ax,ay,e1,m1,-.35);
 /* cuerpo: el cerro */
 var tp=94+by,B=[cx-34+li*.8,tp-4,cx-52+li*.7,tp+10,cx-60+li*.5,tp+38,cx-58+li*.2,g-34,cx-48,g-16,cx+50,g-16,cx+62+li*.2,g-36,cx+62+li*.5,tp+38,cx+54+li*.7,tp+8,cx+34+li*.8,tp-6];
 G.p(B,RK,function(x,y){var u=(x-cx)/62,v=(y-tp)/80,s=u*.85+v*.35;return s<-.42?4:s<-.02?3:s<.5?2:1},{tx:V.tx.roca});
 /* panza: aliento de lumbre por dentro */if(cal||tl){var cy2=tp+58;[[-30,0,-14,10],[-14,10,2,2],[2,2,16,14],[16,14,34,4],[2,2,-4,20],[-14,10,-20,26],[16,14,22,28]].forEach(function(p,n){L.l(cx+li*.3+p[0],cy2+p[1],cx+li*.3+p[2],cy2+p[3],CAL[MA.max(0,cal-(n+f)%2)],cal>1?3:2)})}
 /* sarape de lava vieja: franjas, picos y flecos */
 var sL=cx-60+li*.75,sR=cx+64+li*.75,s0=tp-10,S1=[cx-20+li*.9,s0,cx-46+li*.8,s0+7,sL-2,s0+24,sL-8,s0+50+o*1.4,cx-34+li*.6,s0+62+o,cx-2+li*.5,s0+82+o2*1.6,cx+34+li*.6,s0+62+o,sR+8,s0+48+o*1.4,sR+2,s0+22,cx+48+li*.8,s0+5,cx+26+li*.9,s0];
 G.p(S1,SA,function(x,y){var d=MA.abs(x-cx-li*.7)*.52,z=y-s0-22+d*-.12+sn(x*.09+q*TAU*(run?1:.0))*1.2,b=((fl((z+d*.62)/6)%7)+7)%7,l=(x-cx)*.012;return l<-.42?(b%2?4:3):l<.36?(b%2?3:2):(b%2?2:1)});
 /* franjas de color y costuras de brasa */
 function enS(x,y){var d=L.d[y*W+x];return d!==0}
 for(var x=sL-6;x<sR+6;x+=1){var d=MA.abs(x-cx-li*.7),yy=s0+26-d*.02,U=rd(x),C=[["#d8a040",0,3],["#2c6a8a",9,4],["#e8dcc8",15,1],["#d8a040",27,2],["#3a8a6a",34,4],["#e8dcc8",40,1]],bajo=s0+82-d*.66;C.forEach(function(c,n){var Y=rd(s0+8+c[1]+d*.16-(d<16?(16-d)*-.4:0)+sn(x*.12+n)*.8);if(Y<s0+4+d*.12||Y+c[2]>bajo-7)return;for(var k=0;k<c[2];k++)if(L.d[(Y+k)*W+U]&&L.d[(Y+k)*W+U]!==0){var cc=c[0];if(c[2]>3&&((U+k)%8<3))cc="#e8dcc8";if(x>cx+34)cc=V.osc?V.osc(cc):cc;L.r(U,Y+k,1,1,cc)}});}
 /* grietas del sarape */if(cal)[[-46,20,-36,34],[-36,34,-42,46],[44,16,36,30],[36,30,46,42],[-10,44,-2,58],[-2,58,8,50],[8,50,14,64]].forEach(function(p,n){L.l(cx+li*.7+p[0],s0+p[1],cx+li*.7+p[2],s0+p[3],CAL[(cal-1+(n+f)%2)%4],2)});
 /* flecos */for(i=0;i<22;i++){var u=i/21,X=u<.5?sL-7+(cx-2+li*.5-sL+7)*(u*2):cx-2+li*.5+(sR+7-cx+2-li*.5)*(u*2-1),k2=u<.5?u*2:2-u*2,Y=s0+50+(k2<.45?k2/.45*12:12+(k2-.45)/.55*20)+o*1.2;L.r(X-1,Y,3,7+(i%2)*2,"#0b0714");L.r(X,Y,1,6+(i%2)*2,i%3?"#e4bc62":"#d06a4c")}
 /* moño de piedra al cuello */G.t(cx-18+li,s0+2,cx+28+li,s0+1,6,6,SA,.35);G.e(cx+8+li,s0+5,6,5.4,PA,.1);
 /* ------- cabeza ------- */
 var inc=td?.16:0,bo=tl&&f>0?8:hit?9:tr?10:td?5:2+MA.max(0,o)*1.4;
 piedra(G,hx,hy,33,29,RK,0);piedra(G,hx-28,hy+2,7,9,RK,-.2);
 /* quijada y boca */G.e(hx+7,hy+20,20,8+bo*.5,RK,-.15);G.e(hx+8,hy+17,13,3+bo*.7,["#120814","#2a0c18","#5a1a1c","#ff6a1f","#ffc23c"],function(x,y){return y>hy+17+bo*.2?(cal||tl||tr?3:1):0});if(bo>5){L.r(hx+1,hy+13,4,4,"#e8dcc8");L.r(hx+11,hy+13,4,4,"#cfc0b0")}
 /* ojos */
 var ey=rd(hy-3),E=[rd(hx-8),rd(hx+15)];E.forEach(function(x,n){G.e(x+3,ey+2,8,6,["#120d1c","#120d1c","#1c1424","#2a2030","#2a2030"],.2,{sl:1});if(td){/* lagrimeo de estornudo */L.l(x-1,ey-1,x+4,ey+2,"#f4f0fa",1,2);L.l(x-1,ey+5,x+4,ey+3,"#f4f0fa",1,2);L.r(x+(n?6:-3),ey+5+f*2,2,4,"#8ad0ff")}else{var a=tl||tr||hit;L.r(x,ey,7,a?4:5,cal>1?"#fff0a8":"#ffc23c");L.r(x+1,ey,5,a?3:4,cal>1?"#ffffff":"#fff0a8");L.r(x+3+(run||hit?1:0),ey+1,2,3,"#3a1410")}});
 /* cejas de nieve: se suben de susto o se juntan de coraje */
 var ce=td?-5:tl||tr||hit?4:run?2.6:1.4,hc=-1.5;G.t(hx-16,hy-11-ce*.5,hx+1,hy-9+ce*.7,5,3.8,NI,.1);G.t(hx+28,hy-12-ce*.5,hx+12,hy-9+ce*.7,5,3.8,NI,-.1);
 /* nariz de peñasco */piedra(G,hx+9,hy+7,9.5,8,RK,.3);if(td)L.r(hx+5,hy+3,4,3,"#e87a6a");L.r(hx+6,hy+12,3,2,"#171020");L.r(hx+12,hy+12,3,2,"#171020");
 /* bigote de humo */
 for(j=-1;j<2;j+=2)for(i=4;i>=0;i--){var s=i/4,X2=hx+9+j*(6+s*30),Y2=hy+15+s*s*9-sn(q*TAU+i*.9+(j>0?1.6:0))*(1+s*2.4)+(td?s*7:0),r=8.4-s*3.6+sn(q*TAU+i)*.6;G.e(X2,Y2,r*1.16,r,HU,j<0?.18:-.02,{sl:i===0})}G.e(hx+9,hy+14,7,5,HU,.2,{sl:1});
 /* ------- sombrero-fumarola ------- */
 var sx=hx-2,sy=hy-25,ti=td?.2:hit?.12:tl?-.08:.03*o,c=cs(ti),z=sn(ti);function P(a){var r=[];for(var i=0;i<a.length;i+=2)r.push(sx+a[i]*c-a[i+1]*z,sy+a[i]*z+a[i+1]*c);return r}function lx(x,y){return(x-sx)*c+(y-sy)*z}function ly(x,y){return-(x-sx)*z+(y-sy)*c}
 /* humo o lava que sale */
 var bx=sx+c*0+z*46,by2=sy-46*c;if(cal>1||tl&&f>1||tr){for(i=0;i<5;i++){var h=20-i*4,a=q*TAU+i*1.4;G.e(bx+sn(a)*(3+i),by2-3-i*5,8-i*1.3,6.6-i,["#c8321a","#e84a1f","#ff8a2a","#ffc23c","#fff0a8"],i<2?.4:.1,{sl:i>0})}}else for(i=0;i<4;i++){a=q*TAU+i*1.3;G.e(bx+sn(a)*(2+i*1.4)-i*2,by2-2-i*5.4,6+i*.9,5+i*.5,HU,.1,{sl:i>0})}
 /* copa: volcancito nevado */
 G.p(P([-24,-2,-17,-22,-11,-44,-6,-47,6,-47,11,-44,18,-22,25,-2]),PA,function(x,y){var u=lx(x,y),v=ly(x,y),w=u/(12-v*.28),t=w<-.45?4:w<.1?3:w<.62?2:1;return t});
 G.p(P([-14.5,-32,-11,-44,-6,-47,6,-47,11,-44,15,-32,11,-27,8,-33,4,-25,0,-32,-4,-24,-8,-32,-11,-26]),NI,function(x,y){var u=lx(x,y);return u<-4?4:u<5?3:2});
 G.f(sx-14,sy-56,sx+16,sy-36,function(x,y){var u=lx(x,y)/9.5,v=(ly(x,y)+46)/3.4;return u*u+v*v<=1},function(){return cal||tl||tr?3:1},["#120814","#2a1420","#c8321a","#ff8a2a","#ffc23c"]);
 if(cal)[[-9,-41,-13,-22],[7,-42,12,-16],[-2,-41,1,-26]].forEach(function(p,n){var a=P(p);if(n<cal+1){L.l(a[0],a[1],a[2],a[3],CAL[(n+f)%2+(cal>1?1:0)],3)}});
 /* cinta bordada */G.p(P([-23.5,-3,-21,-11,21.5,-11,24.6,-3]),SA,function(x,y){return lx(x,y)<-8?4:lx(x,y)<10?3:2});for(i=0;i<9;i++){var pb=P([-19+i*5,-7]);L.r(pb[0]-1,pb[1]-1,3,3,i%2?"#e4bc62":"#3a8a6a");L.p(pb[0],pb[1],"#fff0a8")}
 /* ala ancha */G.f(sx-64,sy-22,sx+66,sy+26,function(x,y){var u=lx(x,y)/61,v=(ly(x,y)-3+MA.abs(u)*MA.abs(u)*7)/9.5;return u*u+v*v<=1&&!(MA.abs(lx(x,y))<21&&ly(x,y)<-3)},function(x,y){var u=lx(x,y)/61,v=(ly(x,y)-3+u*u*7)/9.5;return v>.5?0:v>.16?1:u<-.5&&v<.1?4:v<-.4?3:u>.5?2:3},PA,{tx:function(x,y){return(x*2+y)%9===0?-1:0}});
 for(i=0;i<13;i++){var w1=(i-6)/6.4*58,pa=P([w1,6-(w1/61)*(w1/61)*6]);L.r(pa[0]-1,pa[1],2,3,i%2?"#a03c3a":"#e4bc62")}
 /* flor de cempasúchil que le dejaron */var pf=P([22,-9]);G.e(pf[0],pf[1],5.6,5,["#8a3a10","#c8601a","#f08a24","#ffb63c","#ffe08a"],.2);L.r(pf[0]-1,pf[1]-1,3,3,"#c8601a");
 /* de rodillas: la espalda queda al aire con la antena clavada */
 if(td){piedra(G,cx-30,tp+20,30,24,RK,.1);V.antena(G,cx-34,tp+8,-1.86,1.18,f,1);G.e(cx-34,tp+9,10,5.6,["#5a1040","#a01a6a","#ff4fd8","#ff8ae8","#ffffff"],function(x,y){return(x+y+f)%5<2?2:1});[[-10,-4],[8,-6],[13,3],[-13,4]].forEach(function(p,n){L.l(cx-34,tp+9,cx-34+p[0]*1.5,tp+9+p[1]*1.8,n%2?"#ff4fd8":"#2cf5ff",1,2)})}
 /* ------- brazo de enfrente con el bastón ------- */
 ax=cx+50+li*.75;ay=110+by;var e2,m2,ba;if(tl){e2=[ax+17,ay-9];m2=[ax+22,ay-26];ba=-1.2+f*.04}else if(hit){e2=[ax+15,ay+12];m2=[ax+[30,34,30][f],ay+[24,34,30][f]];ba=[-.9,-1.2,-1.35][f]}else if(td){e2=[ax+15,ay+16];m2=[ax+17,g-14];ba=-.22}else if(tr){e2=[ax+22,ay-4];m2=[ax+30,ay-30];ba=-1.2}else{e2=[ax+14,ay+18];m2=[ax+22+o2,ay+30+o*1.4];ba=-1.5+(run?.08*o:0)}
 /* bastón de tiempero: madera, listones, campanita y palma */
 (function(){var c=cs(ba),s=sn(ba),l1=td?26:hit?66:tl?58:tr?52:74,l2=td?26:hit?18:48,x1=m2[0]+c*l1,y1=m2[1]+s*l1,x0=m2[0]-c*l2,y0=MA.min(g+4,m2[1]-s*l2);G.t(x0,y0,x1,y1,3.4,3,MD,.1);for(var i=1;i<6;i++){var k=i/6;L.r(x0+(x1-x0)*k-3,y0+(y1-y0)*k,6,1,"#22121e")}for(i=-2;i<3;i++){var b=ba+i*.42;G.t(x1,y1,x1+cs(b)*(18-MA.abs(i)*2),y1+sn(b)*(18-MA.abs(i)*2),2.4,1,A.pino,i<0?1.2:.6)}G.e(x1,y1,4.6,4.6,PA,.2);["#ff5a7a","#ffc23c","#4ad0e0"].forEach(function(k,n){var w=sn(q*TAU+n*1.4)*4;L.l(x1+2,y1+3,x1+9+n*3+w*.4,y1+15+n*3,k,2);L.l(x1+9+n*3+w*.4,y1+15+n*3,x1+7+n*4+w,y1+28+n*3,k,2)});G.e(x1-8,y1+9,4,4.4,PA,.1);L.r(x1-9,y1+13,2,2,"#22121e");if(tl||tr)for(i=0;i<6;i++){b=i*TAU/6+f*.5;L.l(x1+cs(b)*12,y1+sn(b)*12,x1+cs(b)*(18+i%2*4),y1+sn(b)*(18+i%2*4),i%2?"#fff0a8":"#ffb03c",2)}})();
 brazo(ax,ay,e2,m2,.02);
 var cv=G.cv();cv._ojo=[rd(hx+8),rd(hy+17),rd(bx),rd(by2),cx-34,tp+4];return cv}
V.JF.dongoyo={d:dibuja,w:W,h:H,ph:3,eh:120,top:2,face:[120,74]};
if(!EN.B.dongoyo)EN.B.dongoyo={n:"Don Goyo",st:"Las Faldas de Don Goyo",w:W,h:H,pal:{b:"#ff8a2a"},draw:function(){}};
})(window.N);

/* ================= DON GOYO: pelea =================
   Regla: LE PICA LA CENIZA. Cada vez que camina sobre ceniza, o le truenan un Goyito cerca, le sube la comezón. Al llenarse estornuda,
   cae de rodillas y se queda mirando a un lado: rodéalo y pégale a la antena que trae clavada en la espalda. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.JF||!V.JF.dongoyo)return;V.JF.dongoyo.fijo=1;var BO=N.BOSS,BA=BO.A,G=N.G,M=N.MAP,Z=V.Z,S=V.S4,HJ=V.HJ,UP=V.UP,DB=V.DB,DA=V.DA,pon=V.pon,ell=V.ell,hs=V.hs,tn=V.tn,snd=V.snd,A=V.A,RA=V.RA,PG=V.PG,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e",ROJO="#ff3d4d";
function rnd(a,b){return a+MA.random()*(b-a)}function pick(a){return a[fl(MA.random()*a.length)]}function cl(v,a,b){return v<a?a:v>b?b:v}function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
function jefe(){var e=N.R&&N.R.boss;return e&&!e.dead&&e.bid==="dongoyo"?e:null}V.goyo=jefe;
function lado(e){return e.mira||(N.R.P.x<e.x?-1:1)}
/* puntos de la figura que se está viendo: 0 boca, 2 punta del sombrero, 4 antena */
function pto(e,i){var o=e._vs&&e._vs._ojo||[128,101,118,30,74,98];return[e.x+lado(e)*(o[i]-116),e.y+3-204+o[i+1]]}V.goyoP=pto;
function are(){var R=N.R;return R.arena||{x:R.P.x,y:R.P.y,r:160,ry:122}}function dentro(x,y,m){var Q=are(),a=(x-Q.x)/(Q.r-m),b=(y-Q.y)/(Q.ry-m);return a*a+b*b<1}
function toca(P){return !V.libreP(P)}
/* ---------- comezón y estornudo ---------- */
function cosq(e,n,x,y){if(e.est>0||e.tired>0||e.trans>0)return;e.cos=MA.min(100,(e.cos||0)+n);if(n>5&&x!=null)N.R.TX.push({x:x,y:y,v:"LE PICA!",t:.9,c:"#d8ccd8"})}
V.cosq=function(q){var e=jefe();if(e&&MA.hypot(q.x-e.x,q.y-e.y)<118)cosq(e,24,q.x,q.y-30)};
V.oye.est=function(e){if(!(e.est>0)&&!(e.trans>0))estornuda(e)};
function estornuda(e){V.manda("est",e);e.est=1.35;e.act=null;e.q=[];e.dash=0;e.tired=0;e.pt=9;e.st="tele";HJ.length=0;V.somb=null;snd("woosh",{pitch:1.4,gap:0});BO.say(e,"Aaah… aaaaah…")}
function chu(e,R){e.est=0;e.cos=0;e.st="";e.mira=lado(e);e.tired=6;e.pt=1.2;e.pzCd=MA.max(e.pzCd||0,7);var P=R.P,dx=P.x-e.x,dy=P.y-e.y,l=MA.hypot(dx,dy)||1,m=pto(e,0);if(!P._vol)P.pull={x:dx/l*230,y:dy/l*190,t:.35};R.EB.length=0;V.sinCeniza();G.shake(9);snd("explosion",{gap:0,pitch:1.3});snd("estalla",{gap:0,pitch:.7});snd("critico",{gap:0});for(var i=0;i<16;i++)V.PO.push({x:m[0]+e.mira*(i%8)*13+rnd(-6,6),y:m[1]+rnd(-16,22),t:-i*.015,r:8+i%3*5});G.ring(e.x,e.y-60,150,"#d8ccd8",.45);R.TX.push({x:e.x+e.mira*50,y:e.y-120,v:"CHUUU!",t:1.3,c:"#ffffff"});
 if(!V.vEst){V.vEst=1;N.banner("¡Estornudó!","Se quedó de rodillas: rodéalo y pégale a la antena que trae en la espalda")}else N.banner("¡Salud!","¡A la antena!");N.unlock&&N.unlock("volcan_salud");if(!R.mirror)R.E.forEach(function(q){if(!q.dead&&!q.boss)q.stun=MA.max(q.stun||0,1.5)})}
var oPM=N.pasMul;N.pasMul=function(P,o){if(oPM)oPM.apply(this,arguments);var e=N.R&&N.R.boss;if(e&&e.bid==="dongoyo"&&e.mira&&e.tired>0){var d=P.x-e.x;if(d*e.mira<8&&MA.abs(d)<130&&MA.abs(P.y-e.y)<84)o.dmg*=1.6}};
/* ---------- 1 · BOSTEZO: jala, y luego suelta ceniza caliente ---------- */
BA.gbostezo=function(e,o,lv){e.st="tele";pon("bost",{e:e,W:.8,I:2.3-.1*lv,E:1.1,lv:lv});BO.say(e,pick(["Aaaaaah… qué sueño…","Mil años dormido y ahora esto…","Con su permiso… AAAAH…"]));snd("woosh",{pitch:.4});return{t:5.2,heavy:0}};
UP.bost=function(h,dt,R,P){var e=h.e;if(e.dead||e.est>0||e.tired>0||e.trans>0)return 1;var dx=e.x-P.x,dy=e.y-P.y,l=MA.hypot(dx,dy)||1;if(h.t<h.W)return;var k=h.t-h.W;if(k<h.I){e.pt=MA.max(e.pt,.5);var f=(40+lv0(h)*7)*MA.min(1,k*3)*tapo(e,P);if(!P._vol&&!P.down&&l>30)M.move(P,dx/l*f*dt,dy/l*f*dt,5,3);if(l<44&&MA.abs(dy)<34&&toca(P)){G.hurt(e.dmg*.8,"el bostezo de Don Goyo");P.pull={x:-dx/l*210,y:-dy/l*160,t:.3}}for(var i=0;i<R.EB.length;i++){var b=R.EB[i],bx=e.x-b.x,by=e.y-60-b.y,q=MA.hypot(bx,by)||1;b.vx+=bx/q*90*dt;b.vy+=by/q*90*dt}
  if(!R.mirror)for(i=0;i<R.E.length;i++){q=R.E[i];if(q.dead||q.boss||q.under)continue;bx=e.x-q.x;by=e.y-q.y;b=MA.hypot(bx,by)||1;if(b>26)M.move(q,bx/b*46*dt,by/b*46*dt,4,2);else if(q.t==="goyito"){q.dead=1;cosq(e,16,e.x,e.y-130);snd("curar",{gap:.2,pitch:.7})}}/* se traga la ceniza cercana: por eso luego estornuda */cosq(e,V.junta(e.x,e.y,70,10)*.0022*dt*8);return}
 if(!h.s){h.s=1;e.st="";h.a=MA.atan2(P.y-e.y,P.x-e.x);G.shake(5);snd("explosion",{pitch:.6,gap:.1});snd("woosh",{pitch:.9,gap:0});var n=10+h.lv*2;for(i=0;i<n;i++)BO.bul(e.x+lado(e)*14,e.y-58,i/n*TAU+h.lv,78+h.lv*8,{s:"vbra",c:"#ff8a2a",r:5,dmg:7,life:3.4});for(i=1;i<6;i++)for(var j=-1;j<2;j++)V.echa(e.x+cs(h.a+j*.36)*i*28,e.y+sn(h.a+j*.36)*i*24,14+i*2.4)}
 if(k<h.I+.5&&toca(P)){var a=MA.abs(((MA.atan2(P.y-e.y,P.x-e.x)-h.a+MA.PI*5)%TAU)-MA.PI);if(a<.5&&l<170)P.pull={x:cs(h.a)*150,y:sn(h.a)*120,t:.12}}return k>h.I+h.E};
function lv0(h){return h.lv||1}
/* detrás de una roca el viento no jala */
function tapo(e,P){for(var i=0;i<HJ.length;i++){var h=HJ[i];if(h.k!=="rio"||!h.roca)continue;for(var j=0;j<h.n;j++){var x=h.xs[j],y=h.ys[j],a=MA.hypot(x-P.x,y-P.y);if(a<34&&MA.hypot(x-e.x,y-e.y)<MA.hypot(P.x-e.x,P.y-e.y))return .12}}return 1}
DB.bost=function(h,g,t){var e=h.e,k=h.t-h.W;if(k<0||k<h.I){var r0=k<0?1:((t*1.5)%1);for(var i=0;i<3;i++){var u=1-((t*.8+i/3)%1),r=40+u*120;V.aro(g,e.x,e.y,r,r*.74,k<0?(fl(t*10)%2?ROJO:"#ffffff"):"#d8ccd8",30)}}};
DA.bost=function(h,g,t){var e=h.e,k=h.t-h.W;if(k<0||k>h.I)return;var m=pto(e,0);for(var i=0;i<18;i++){var a=i*2.4,u=1-((t*1.3+i*.055)%1),r=u*150,x=m[0]+cs(a)*r,y=m[1]+30*u+sn(a)*r*.7;px(g,x,y,2+(i%3),1+(i%2),i%4?"#c4b8c8":"#ffb03c")}};
/* ---------- 2 · MAL HUMOR: hace erupción el sombrero; la única sombra es la de un sombrero de humo que camina ---------- */
BA.gmalhumor=function(e,o,lv){var Q=are(),a=MA.random()*TAU;e.st="tele";BO.later(e,1.1,function(){if(!e.est)e.st=""});BO.say(e,pick(["¿Quién me subió el volumen?","¡Ya me hicieron enojar!","¡Estas no son horas!"]));pon("humor",{e:e,x:Q.x+cs(a)*50,y:Q.y+sn(a)*36,a:a,T:5.4+lv*.6,lv:lv,cb:0,v:26+lv*7});snd("aviso",{pitch:.6});if(!V.vHum){V.vHum=1;N.banner("¡Mal humor!","Le va a hacer erupción el sombrero: camina con la sombra verde")}return{t:6.6,heavy:1}};
UP.humor=function(h,dt,R,P){var e=h.e;if(e.dead||e.est>0||e.trans>0)return 1;var Q=are(),d=h.t-1.3;h.a+=dt*(.55+.1*h.lv)*(h.gi||(h.gi=MA.random()<.5?1:-1));var tx=Q.x+cs(h.a)*Q.r*.52,ty=Q.y+sn(h.a*1.0)*Q.ry*.5;h.x+=cl(tx-h.x,-h.v*dt*2,h.v*dt*2);h.y+=cl(ty-h.y,-h.v*dt*1.5,h.v*dt*1.5);e.pt=MA.max(e.pt,.4);if(d<0)return;if(!h.s){h.s=1;G.shake(8);snd("explosion",{pitch:.5,gap:0})}if(h.t>h.T+1.3)return 1;h.cb-=dt;
 var seg=som(h,P.x,P.y);if(h.cb<=0){h.cb=.2-.02*h.lv;var x,y;if(!seg&&MA.random()<.62){x=P.x+rnd(-14,14);y=P.y+rnd(-10,10)}else{var a=MA.random()*TAU,r=MA.sqrt(MA.random());x=Q.x+cs(a)*r*Q.r;y=Q.y+sn(a)*r*Q.ry}if(!som(h,x,y))V.bomba(x,y,{d:.95,r:21,dmg:e.dmg*.55,q:0,ce:MA.random()<.34?15:0});else h.pl=.18}if(h.pl>0)h.pl-=dt};
function som(h,x,y){var a=(x-h.x)/40,b=(y-h.y)/26;return a*a+b*b<1}
DB.humor=function(h,g,t){var on=som(h,N.R.P.x,N.R.P.y),b=fl(t*8)%2;g.globalAlpha=.5;ell(g,h.x,h.y,42,28,"#0a1420");g.globalAlpha=.22;ell(g,h.x,h.y,40,26,"#3dff7a");g.globalAlpha=1;V.aro(g,h.x,h.y,42,28,on?"#3dff7a":b?"#ffffff":"#3dff7a",36);/* hacia dónde va */var Q=are(),tx=Q.x+cs(h.a)*Q.r*.52,ty=Q.y+sn(h.a)*Q.ry*.5,an=MA.atan2(ty-h.y,tx-h.x);for(var i=0;i<3;i++)px(g,h.x+cs(an)*(50+i*7+fl(t*6)%3*2)-1,h.y+sn(an)*(34+i*5+fl(t*6)%3*2)-1,3,3,"#3dff7a")};
DA.humor=function(h,g,t){var im=sombrero(),k=MA.min(1,h.t*1.4),y=h.y-104-(1-k)*120+sn(t*2)*3;g.globalAlpha=h.t>h.T+.8?.4:.8;g.drawImage(im,rd(h.x-44),rd(y+(h.pl>0?3:0)));g.globalAlpha=1;if(h.pl>0)for(var i=0;i<5;i++)px(g,h.x-26+i*13,y-6-(i*7%9),3,3,"#ffb03c");if(h.t>1.3){var m=pto(h.e,2);for(i=0;i<9;i++){var u=(t*1.9+i*.111)%1;px(g,m[0]+sn(i*2.3)*u*46,m[1]-u*120,5-fl(u*3),7-fl(u*3),i%3?"#ff8a2a":"#ffe08a")}}};
function sombrero(){return V.pz("somHumo",88,48,function(q,L){q.f(2,24,86,46,function(x,y){var u=(x-44)/41,v=(y-35+u*u*6)/8;return u*u+v*v<=1},function(x,y){return y<32?3:y<38?2:1},PG.HU);q.p([26,34,32,16,37,5,51,5,56,16,62,34],PG.HU,function(x){return x<38?4:x<50?3:x<56?2:1});q.e(44,5,7,2.4,["#120814","#2a1420","#5a3a50","#5a3a50","#5a3a50"],1);q.p([26,32,62,32,63,35,25,35],V.RA.rojo,2);[[10,30],[74,31],[60,40],[24,41]].forEach(function(p){q.e(p[0],p[1],7,4.6,PG.HU,.1,{sl:1})})})}
/* ---------- 3 · RÍO BRAVO: dibuja ríos con el bastón; al enfriarse son cubierta ---------- */
BA.griobravo=function(e,o,lv){var P=N.R.P,Q=are(),n=lv>1?2:1,a0=MA.atan2(P.y-e.y,P.x-e.x);e.st="tele";BO.later(e,.9,function(){if(!e.est)e.st=""});BO.say(e,pick(["¡De aquí para allá es mío!","Les voy a pintar su raya.","¡Ahí les va el río!"]));for(var i=0;i<n;i++)rio(e,P.x+(i?rnd(-60,60):0),P.y+(i?rnd(-44,44):0),n>1?a0+1.57*i+.5:a0+1.57+rnd(-.4,.4),1.15+i*.35,e.dmg*.8);snd("trinquete",{pitch:.6});return{t:3.4}};
function rio(e,cx,cy,a,d,dmg){var Q=are(),xs=[],ys=[],c=cs(a),s=sn(a)*.8;for(var j=-15;j<=15;j++){var x=cx+c*j*17+sn(j*.7)*8*s,y=cy+s*j*17+sn(j*.7)*8*c;if(dentro(x,y,8)){xs.push(x);ys.push(y)}}if(xs.length>1)pon("rio",{e:e,xs:xs,ys:ys,n:xs.length,W:d,L:3.1,C:8,dmg:dmg})}
UP.rio=function(h,dt,R,P){var k=h.t-h.W,i;if(k<0)return;if(!h.s){h.s=1;snd("quema",{gap:.1});snd("woosh",{gap:.1,pitch:.6});G.shake(3)}if(k<h.L){var u=cl(k*3,0,1);h.v=rd(h.n*u);if(toca(P))for(i=0;i<h.v;i++)if(MA.abs(h.xs[i]-P.x)<12&&MA.abs(h.ys[i]-P.y)<8){G.hurt(h.dmg,"el río bravo");break}return}
 if(!h.roca){h.roca=1;snd("rompe",{pitch:.6,gap:.1});for(i=0;i<h.n;i++){h.xs[i]=rd(h.xs[i]);h.ys[i]=rd(h.ys[i])}}if(k>h.L+h.C){for(i=0;i<h.n;i+=2)G.burst(h.xs[i],h.ys[i]-6,"#7a6878",4);return 1}
 /* cubierta: solo cada tercer bloque es alto; por en medio se pasa */for(i=0;i<h.n;i++){if(i%3===2)continue;var x=h.xs[i],y=h.ys[i],dx=P.x-x,dy=(P.y-y)*1.4,l=MA.hypot(dx,dy);if(l<10&&!P._vol){l=l||1;M.move(P,dx/l*70*dt,dy/l*50*dt,4,3)}for(var j=R.EB.length-1;j>=0;j--){var b=R.EB[j];if(MA.abs(b.x-x)<10&&b.y>y-20&&b.y<y+6){G.spark(b.x,b.y,"#a89498",3);R.EB.splice(j,1)}}}};
DB.rio=function(h,g,t){var k=h.t-h.W,i,x,y;if(k<0){var u=h.t/h.W;for(i=0;i<h.n;i++){if(i/h.n>u*1.3)break;x=h.xs[i];y=h.ys[i];g.globalAlpha=.3;ell(g,x,y,12,7,"#ff5a2a");g.globalAlpha=1;px(g,x-3,y-1,7,2,fl(t*12+i)%2?ROJO:"#ffffff")}return}if(h.roca){var a=h.L+h.C-k;for(i=0;i<h.n;i++){x=h.xs[i];y=h.ys[i];g.drawImage(costra(),x-15,y-9);if(i%3===2)continue;if(a<1.6&&fl(t*10)%2)continue;g.drawImage(bloque()[(i*7)%3],x-14,y-24)}return}
 var c=k>h.L-.9?2:0,L=V.lava(),f=(fl(t*8)%8)*64;for(i=0;i<h.v;i++)ell(g,h.xs[i],h.ys[i]+1,15,9,"#2a0c14");for(i=0;i<h.v*2-1;i++){var i2=i>>1,m=i&1;x=rd(m?(h.xs[i2]+h.xs[i2+1])/2:h.xs[i2]);y=rd(m?(h.ys[i2]+h.ys[i2+1])/2:h.ys[i2]);var w=c?9:11;g.drawImage(L,f+(x&31),c*64+(y&31),w*2-4,3,x-w+2,y-8,w*2-4,3);g.drawImage(L,f+(x&31),c*64+(y&31)+3,w*2,9,x-w,y-5,w*2,9);g.drawImage(L,f+(x&31),c*64+(y&31)+12,w*2-4,3,x-w+2,y+4,w*2-4,3)}};
function costra(){return V.pz("costra",30,18,function(q){q.e(15,9,14,8,"roca",-.3,{tx:V.tx.roca})},1)}
function bloque(){return V.pzs("bloqR",3,28,32,function(q,L,i){q.p([[3,28,2,17,7,8,15,5,22,9,26,19,24,29],[3,29,4,14,11,6,18,3,24,12,25,28],[2,28,3,19,9,11,14,9,20,6,26,16,25,29]][i],"roca",function(x,y){var s=(x-8)*.05+(y-8)*.05;return s<.05?4:s<.5?3:s<1?2:1},{tx:V.tx.roca});L.l(9,20,13,26,"#ff6a2a");L.l(18,16,20,24,"#c8401c")})}
/* ---------- 4 · RODADA: piedras que chocan entre sí ---------- */
BA.grodada=function(e,o,lv){var Q=are(),n=4+lv,L=[],s=lado(e);for(var i=0;i<n;i++){var a=MA.atan2(N.R.P.y-e.y,N.R.P.x-e.x)+(i-(n-1)/2)*.42;L.push({x:e.x+cs(a)*40,y:e.y+sn(a)*30,vx:cs(a)*(92+i%2*34+lv*8),vy:sn(a)*(78+i%2*26+lv*6),z:60+i*14,vz:0,hp:4,t:-i*.12})}pon("roda",{e:e,L:L,dmg:e.dmg*.7});e.st="tele";BO.later(e,.8,function(){if(!e.est)e.st=""});BO.say(e,pick(["¡Quítense de abajo!","¡Ahí va el agua… digo, la piedra!","¡A rodar!"]));snd("aviso",{pitch:.8});return{t:4.4}};
UP.roda=function(h,dt,R,P){var L=h.L,Q=are(),i,j,a,b,dx,dy,l,e=h.e;for(i=L.length-1;i>=0;i--){a=L[i];a.t+=dt;if(a.t<0)continue;if(a.z>0){a.vz-=620*dt;a.z=a.z+a.vz*dt;if(a.z<=0){a.z=0;if(a.vz<-90){a.vz=-a.vz*.35;a.z=.1;G.shake(1.4);snd("golpe",{gap:.08,pitch:.6})}else a.vz=0}}
  if(a.t<.55)continue;if(a.t<.6)a.z=0;var gx=0,gy=0;if(V.tilt){gx=V.tilt.x*70;gy=V.tilt.y*50}a.vx+=gx*dt;a.vy+=gy*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;dx=(a.x-Q.x)/(Q.r-10);dy=(a.y-Q.y)/(Q.ry-8);l=dx*dx+dy*dy;if(l>1){l=MA.sqrt(l);dx/=l;dy/=l;a.x=Q.x+dx*(Q.r-10);a.y=Q.y+dy*(Q.ry-8);var nx=dx/Q.r,ny=dy/Q.ry,m=MA.hypot(nx,ny);nx/=m;ny/=m;var d=a.vx*nx+a.vy*ny;if(d>0){a.vx-=2*d*nx;a.vy-=2*d*ny;a.hp-=1;snd("rebote",{gap:.08,pitch:.6})}}
  for(j=0;j<i;j++){b=L[j];if(b.t<.6)continue;dx=b.x-a.x;dy=(b.y-a.y)*1.3;l=MA.hypot(dx,dy);if(l<25&&l>0){nx=dx/l;ny=dy/l;var p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;a.hp--;b.hp--;G.spark((a.x+b.x)/2,(a.y+b.y)/2-8,"#ffb03c",6);snd("golpe",{gap:.06,pitch:1.1})}}}
  for(j=0;j<HJ.length;j++){b=HJ[j];if(b.k!=="rio"||!b.roca)continue;for(var q=0;q<b.n;q++){if(q%3===2)continue;if(MA.abs(b.xs[q]-a.x)<20&&MA.abs(b.ys[q]-a.y)<14){a.hp=0;break}}}
  if(toca(P)&&MA.abs(P.x-a.x)<16&&MA.abs(P.y-a.y)<11){G.hurt(h.dmg,"una piedra rodando");l=MA.hypot(a.vx,a.vy)||1;P.pull={x:a.vx/l*190,y:a.vy/l*150,t:.25};a.hp--}
  if(!R.mirror&&!e.dead&&a.t>1.2&&!(a.g>0)&&MA.abs(e.x-a.x)<34&&MA.abs(e.y-a.y)<18){a.g=1;a.hp=0;G.hitE(e,e.max*.012,0,0,"#ffb03c");cosq(e,9,e.x,e.y-140);if(!(e.est>0)&&!(e.tired>0))BO.say(e,"¡Ay, mi rodilla!")}
  if(a.hp<=0||a.t>6){G.burst(a.x,a.y-10,"#7a6878",12);V.echa(a.x,a.y,17);snd("rompe",{gap:.05});L.splice(i,1)}}return!L.length};
DB.roda=function(h,g,t){for(var i=0;i<h.L.length;i++){var a=h.L[i];if(a.t<0)continue;g.globalAlpha=.4;ell(g,a.x+2,a.y+1,14,6,"#08051a");g.globalAlpha=1;if(a.t<.6){g.fillStyle=fl(t*12)%2?ROJO:"#ffffff";var l=MA.hypot(a.vx,a.vy);for(var j=1;j<9;j++)g.fillRect(rd(a.x+a.vx/l*j*12),rd(a.y+a.vy/l*j*12),3,2)}}};
DA.roda=function(h,g,t){var B=rodada();for(var i=0;i<h.L.length;i++){var a=h.L[i];if(a.t<0)continue;g.drawImage(B[((fl((a.x+a.y)*.12)%6)+6)%6],rd(a.x-16),rd(a.y-26-MA.max(0,a.z)))}};
function rodada(){return V.pzs("rodP",6,32,32,function(q,L,f){var a=f*TAU/6;q.f(1,1,31,31,function(x,y){var dx=x-16,dy=y-16,b=MA.atan2(dy,dx)-a,r=13.4+sn(b*5)*.9+sn(b*3+1)*.8;return dx*dx+dy*dy<r*r},function(x,y){var dx=(x-16)/13,dy=(y-16)/13,X=dx*cs(a)+dy*sn(a),Y=-dx*sn(a)+dy*cs(a),n=tn(rd(X*26+60)&127,rd(Y*26+60)&127,16,128,611);return V.paso(V.luz(dx,dy))+(n>.62?1:n<.34?-.8:0)},"roca");for(var i=0;i<3;i++){var b=a+i*2.1;L.l(16+cs(b)*3,16+sn(b)*3,16+cs(b+.4)*9,16+sn(b+.4)*9,i?"#c8401c":"#ff7a2a",2)}/* una carita de enojo en la piedra */var c=cs(a),s=sn(a);[[-4,-1],[4,-1]].forEach(function(p){L.r(16+p[0]*c-p[1]*s-1,16+p[0]*s+p[1]*c-1,3,3,"#ffc23c")})})}
/* ---------- 5 · TEMBLOR CON RITMO: tres golpes; entre onda y onda hay un hueco que va girando ---------- */
BA.gtemblor=function(e,o,lv){var a0=MA.random()*TAU,n=lv>2?4:3,s=MA.random()<.5?1:-1;e.st="tele";e.pt=3;BO.say(e,pick(["Uno… dos… ¡TRES!","¡Al compás, chamacos!","¿Quieren volumen? ¡Tengan volumen!"]));for(var i=0;i<n;i++)(function(i){BO.later(e,.9+i*.62,function(){if(e.dead||e.est>0)return;e.st=i===n-1?"":"tele";G.shake(5);snd("golpe",{gap:0,pitch:.5+i*.12});snd("explosion",{gap:0,pitch:.8+i*.1});pon("onda",{e:e,x:e.x,y:e.y,g:a0+i*s*.75,w:.5-.05*lv,v:112,dmg:e.dmg*.7,i:i});V.limpia(e.x,e.y,40)})})(i);for(i=0;i<n;i++)pon("marca",{e:e,g:a0+i*s*.75,i:i,T:.9+i*.62});return{t:1.6+n*.62+1.2,heavy:1}};
function hueco(h,a){for(var k=0;k<3;k++)if(MA.abs(((a-h.g-k*TAU/3+MA.PI*7)%TAU)-MA.PI)<h.w)return 1;return 0}
UP.onda=function(h,dt,R,P){var r=h.t*h.v,dx=P.x-h.x,dy=(P.y-h.y)/.76,l=MA.hypot(dx,dy);if(!h.c&&MA.abs(l-r)<9){if(!hueco(h,MA.atan2(dy,dx))){if(toca(P)){h.c=1;G.hurt(h.dmg,"el temblor");P.pull={x:dx/l*160,y:dy/l*120,t:.2}}}else h.c=1}if(!R.mirror&&(h.e2=(h.e2||0)-dt)<=0){h.e2=.1;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||q.boss||q.mini||q._on===h)continue;dx=q.x-h.x;dy=(q.y-h.y)/.76;if(MA.abs(MA.hypot(dx,dy)-r)<14){q._on=h;R.cw="temblor";G.hitE(q,18,0,0,"#ffb03c")}}}return r>300};
DB.onda=function(h,g,t){var r=h.t*h.v,n=cl(rd(r*.62),12,104),E=escombro();for(var i=0;i<n;i++){var a=i/n*TAU;if(hueco(h,a))continue;var x=h.x+cs(a)*r,y=h.y+sn(a)*r*.76;if(!dentro(x,y,-14))continue;g.drawImage(E[(i*5+h.i+fl(t*10))%4],rd(x)-7,rd(y)-11)}};
function escombro(){return V.pzs("escom",4,14,16,function(q,L,f){L.e(7,13,7,3,"#120814");L.y([[1,13,3,5,6,2,9,7,12,13],[1,13,4,8,8,3,11,8,13,13],[2,13,3,3,7,6,10,4,12,13],[1,13,5,4,9,6,12,9,13,13]][f],"#6a3a40");L.y([[2,12,4,6,6,3,6,12],[2,12,5,8,8,4,7,12],[3,12,4,4,6,7,6,12],[2,12,5,5,7,6,7,12]][f],"#dcc4b8");L.r(2,14,10,1,f%2?"#ff7a2a":"#e8862c")},1)}
UP.marca=function(h){return h.t>h.T||h.e.dead||h.e.est>0};
DB.marca=function(h,g,t){if(h.t<h.T-.95)return;var e=h.e,b=fl(t*10)%2;for(var k=0;k<3;k++){var a=h.g+k*TAU/3;for(var i=0;i<4;i++){var r=54+i*30;g.fillStyle=b?"#3dff7a":"#ffffff";g.fillRect(rd(e.x+cs(a)*r)-2,rd(e.y+sn(a)*r*.76)-1,5,3)}}V.aro(g,e.x,e.y,30*(1-(h.T-h.t))+16,22*(1-(h.T-h.t))+12,b?ROJO:"#ffffff",26)};
/* ---------- 6 · ESBIRROS ---------- */
BA.ggente=function(e,o,lv){var R=N.R,n=2+lv;if(!R.mirror&&R.E.length<40)for(var i=0;i<n;i++){var a=i/n*TAU+R.t,x=e.x+cs(a)*64,y=e.y+sn(a)*44;G.burst(x,y-6,"#ff8a2a",8);var q=G.spawn("goyito",x,y);if(q)q.xp=2}snd("silbato",{pitch:.7});BO.say(e,pick(["¡Mijos, vengan a ver esto!","Saluden, no sean groseros."]));return{t:1.8}};
/* ---------- 7 · LA LOSA SE INCLINA (última fase) ---------- */
BA.glosa=function(e,o,lv){var a=MA.random()<.5?0:MA.PI;a+=rnd(-.7,.7);e.st="tele";BO.later(e,.9,function(){if(!e.est)e.st=""});pon("losa",{e:e,x:cs(a),y:sn(a),T:7});BO.say(e,pick(["Con permiso, me voy a acomodar.","¡Agárrense, que esto se ladea!"]));snd("grieta",{pitch:.5});if(!V.vLos){V.vLos=1;N.banner("¡La losa se ladea!","Sube contra la corriente: la orilla de abajo se está hundiendo en la lava")}return{t:3,heavy:0}};
UP.losa=function(h,dt,R,P){if(h.e.dead||h.t>h.T||h.e.est>0){V.tilt=null;return 1}if(h.t<1.1)return;var k=MA.min(1,(h.t-1.1)*1.6,(h.T-h.t)*1.6),Q=are();V.tilt=V.tilt||{x:0,y:0};V.tilt.x=h.x*k;V.tilt.y=h.y*k;if(!h.s){h.s=1;G.shake(7);snd("explosion",{pitch:.45,gap:0})}if(!P._vol&&!P.down)M.move(P,h.x*k*38*dt,h.y*k*30*dt,5,3);for(var i=0;i<R.E.length;i++){var q=R.E[i];if(!q.dead&&!q.boss)M.move(q,h.x*k*34*dt,h.y*k*26*dt,4,2)}for(i=0;i<R.G.length;i++){q=R.G[i];if(!q.fly&&dentro(q.x,q.y,24)){q.x+=h.x*k*22*dt;q.y+=h.y*k*16*dt}}
 var dx=(P.x-Q.x)/Q.r,dy=(P.y-Q.y)/Q.ry;if(k>.8&&dx*h.x+dy*h.y>.8&&toca(P)){G.hurt(9,"la orilla que se hunde");P.pull={x:-h.x*190,y:-h.y*150,t:.3}}};
DB.losa=function(h,g,t){var Q=are(),b=fl(t*8)%2,i,a0=MA.atan2(h.y,h.x);if(h.t<1.1)for(i=-8;i<=8;i++){var a=a0+i*.07;px(g,Q.x+cs(a)*Q.r*.82-3,Q.y+sn(a)*Q.ry*.82-1,6,3,b?ROJO:"#ffffff");px(g,Q.x+cs(a)*Q.r*.96-3,Q.y+sn(a)*Q.ry*.96-1,6,3,b?"#ffffff":ROJO)}else if(h.t<h.T-.3){var L=V.lava(),f=(fl(t*9)%8)*64;for(var r=1.08;r>.83;r-=.075)for(i=-8;i<=8;i++){a=a0+i*.074;var X=rd(Q.x+cs(a)*Q.r*r),Y=rd(Q.y+sn(a)*Q.ry*r),z=MA.abs(i)>6||r<.9?8:12;g.drawImage(L,f+((X+i*3)&31),64+(Y&31),z*2,z,X-z,Y-(z>>1),z*2,z)}}g.globalAlpha=1;/* flechas hacia abajo de la losa */for(i=0;i<5;i++)for(var j=-1;j<2;j++){var u=((t*.7+i*.2)%1)*1.4-.7;X=Q.x+h.x*u*Q.r-h.y*j*62;Y=Q.y+h.y*u*Q.ry+h.x*j*46;if(dentro(X,Y,10)){g.globalAlpha=.5;px(g,X-2,Y-1,5,3,"#ffc23c");px(g,X+h.x*4-1,Y+h.y*4-1,3,3,"#fff0a8")}}g.globalAlpha=1};
/* ---------- ficha ---------- */
BO.D.dongoyo={n:"Don Goyo",mv:"keep",keep:98,spd:27,hp:1.1,th:[.68,.36],sig:"gmalhumor",line:["¿Quién me subió el volumen?","¡Ya se me está calentando el sombrero!","¡Hasta aquí llegó mi siesta!"],ph:[["gbostezo","grodada","griobravo","gtemblor","ggente"],["griobravo","gmalhumor","gtemblor","gbostezo","grodada","ggente"],["glosa","gtemblor","griobravo","gmalhumor","glosa","grodada","gbostezo"]]};
V.naceJ.dongoyo=function(e,R){e.cos=0;e.est=0;e.mira=0;e.uhp=null;V.tilt=null;HJ.length=0;V.PO.length=0;V.FU.length=0;V.OL.length=0;S.bo&&(S.bo.length=0);V.sinCeniza();BO.later(e,5,function(){if(e.dead||V.vCos)return;V.vCos=1;N.banner("Le pica la ceniza","Llévalo a caminar sobre ella, o truena Goyitos a su lado, y va a estornudar")})};
V.tk.push(function(R,dt){var e=jefe();if(!e){V.tilt=null;return}var P=R.P;if(e.uhp==null)e.uhp=e.hp;var d=e.uhp-e.hp;e.uhp=e.hp;if(e.trans>0){if(HJ.length||R.EB.length){HJ.length=0;R.EB.length=0;V.tilt=null}e.est=0;e.mira=0;return}
 if(e.est>0){e.est-=dt;e.st="tele";e.pt=2;if(MA.random()<dt*20)G.spark(e.x+lado(e)*20,e.y-100,"#d8ccd8",1);if(e.est<=0)chu(e,R);return}/* si se cansó por otra cosa, igual queda de rodillas y con la espalda al aire */if(e.tired>0&&!e.mira)e.mira=lado(e);if(!(e.tired>0)){if(e.mira){e.mira=0;BO.say(e,pick(["¿En qué estábamos?","Perdón. Es la ceniza."]))}
  if(d>0)cosq(e,d/e.max*95);e.cp=(e.cp||0)-dt;if(e.cp<=0){e.cp=.3;var c=V.junta(e.x,e.y,36,90);if(c>300)cosq(e,MA.min(13,c*.0045),c>1400?e.x:null,e.y-140)}if(V.guest(R))e.cos=MA.min(e.cos||0,99);if(e.cos>=100&&!(e.hide>0))estornuda(e)}
 if(!P._vol)V.limpia(P.x,P.y,P.roll>0?20:9,P.roll>0?0:78);
 /* es altísimo: que no se quede con la cabeza fuera de cuadro */if(!(e.dash>0)&&N.LW>420&&N.LH<500){var lim=P.y-N.LH/2+190;if(e.y<lim)e.y+=MA.min(64*dt,lim-e.y);if(MA.abs(e.x-P.x)<78&&N.LW>420)e.x+=(e.x<P.x?-1:1)*46*dt}});
V.dp.unshift(function(g,t){if(jefe()&&S.R===N.R){var c=N.R.cam;V.pintaC(g,c.x,c.y)}});
V.da.push(function(g,t){var e=jefe();if(!e||!(e.tired>0&&e.mira))return;var a=pto(e,4),q=17+rd(sn(t*8)*2),b=fl(t*10)%2,i;g.fillStyle=b?"#3dff7a":"#ffffff";for(i=0;i<4;i++){var z=i*MA.PI/2+t*2;g.fillRect(rd(a[0]+cs(z)*q)-2,rd(a[1]-26+sn(z)*q*1.5)-2,5,5)}for(i=0;i<3;i++)px(g,a[0]-e.mira*(26+i*8+fl(t*8)%3*2)-2,a[1]-28,5,5,"#3dff7a")});
/* medidor de comezón: sin iluminar, al doble en celular y nunca bajo la barra de vida */
V.fijo.push(function(g,t){var e=jefe();if(!e||e.hide>0||e.trans>0||N.R.cine&&N.R.cine.e)return;var K2=N.TXK(),c=N.R.cam,b=fl(t*10)%2,i;if(e.tired>0){if(!e.mira)return;var s="PEGALE A LA ANTENA",w=s.length*4+6;V.doble(g,cl(e.x-w*K2/2,c.x+3,c.x+N.LW-w*K2-3),V.sitio(e.y+12,11*K2),function(g){px(g,-1,-1,w+2,11,K);px(g,0,0,w,9,"#123a2c");ST.txt(g,s,4,2,b?"#3dff7a":"#ffffff")});return}
 V.doble(g,cl(e.x-34*K2,c.x+3,c.x+N.LW-71*K2),V.sitio(e.y+12,18*K2),function(g){var r=cl((e.cos||0)/100,0,1);px(g,-2,-2,72,19,K);px(g,-1,-1,70,9,"#3c1622");/* nariz con comezón */px(g,1,1,6,5,"#a89498");px(g,2,0,4,1,"#a89498");px(g,2,5,1,1,K);px(g,5,5,1,1,K);for(i=0;i<12;i++)px(g,9+i*5,1,4,5,i<r*12?(i>8?(b?"#ffffff":"#d8ccd8"):i>5?"#c8b4cc":"#94828c"):"#1c0c18");ST.txt(g,e.est>0?"YA CASI...":"COMEZON",20,10,r>.7&&b?"#ffffff":"#d8ccd8")})});
V.dl.push(function(L,t){var e=jefe(),R=N.R,Q=R.arena,i;if(!Q||R.S.id!=="volcan"||!Q.esc)return;for(i=0;i<8;i++){var a=i/8*TAU+.2;L.push([Q.x+cs(a)*(Q.r+18),Q.y+sn(a)*(Q.ry+20),44,"#ff7a2a",.13+.02*sn(t*3+i)])}if(!e)return;var h=pto(e,2);L.push([h[0],h[1]-6,e.ph>1?56:32,"#ff9a3c",e.ph>2?.5:e.ph>1?.36:.2]);L.push([e.x,e.y-70,82,"#ffd0a0",.22]);if(e.tired>0&&e.mira){var p=pto(e,4);L.push([p[0],p[1]-26,46,"#ff4fd8",.36+.12*sn(t*9)])}for(i=0;i<HJ.length;i++){var z=HJ[i];if(z.k==="rio"&&!z.roca&&z.t>z.W)for(var j=1;j<z.n;j+=5)L.push([z.xs[j],z.ys[j],32,"#ff7a2a",.28])}});
V.JBAL=V.JBAL||{};
})(window.N);
/* ================= EL CRÁTER: arena del jefe, balas y final =================
   Una losa que flota en el lago de lava, con lo que le dejaron los tiemperos en la orilla. */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.goyo)return;var BO=N.BOSS,G=N.G,Z=V.Z,A=V.A,PG=V.PG,RA=V.RA,tn=V.tn,hs=V.hs,ell=V.ell,snd=V.snd,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e";
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}function rnd(a,b){return a+MA.random()*(b-a)}function cl(v,a,b){return v<a?a:v>b?b:v}
/* bala de brasa */
var oSh=BO.shape;if(oSh)BO.shape=function(g,b,x,y,t){if(b.s!=="vbra")return oSh.apply(this,arguments);var c=brasa()[fl(t*12+b.x*.05)&3];g.drawImage(c,rd(x)-7,rd(y)-7);return 1};
function brasa(){return V.pzs("bBra",4,14,14,function(q,L,f){var a=f*.8;q.e(7,7,5,4.6,"roca",.1);for(var i=0;i<4;i++){var b=a+i*1.57;L.r(7+cs(b)*2.6-1,7+sn(b)*2.6-1,2,2,i%2?"#ffc23c":"#ff6a1f")}L.r(6,6,2,2,"#fff0a8")})}
/* pared del cráter: capas de roca con nieve en el borde, un pedazo de noche con luna y grietas con lumbre */
function pared(L,W,h,x,J0,J1){var i,j,d=L.d,U=V.U32;
 function dor(q){/* perfil de la Mujer Dormida visto de lejos */var P=[0,0,16,15,30,20,42,12,58,24,80,31,104,22,130,17,158,27,176,20,204,12,226,17,240,6,262,0];for(var k=0;k<P.length-2;k+=2)if(q>=P[k]&&q<P[k+2]){var z=(q-P[k])/(P[k+2]-P[k]);z=z*z*(3-2*z);return P[k+1]+(P[k+3]-P[k+1])*z}return 0}
 for(j=J0;j<MA.min(h,J1);j++)for(i=0;i<W;i++){var u=(i-x)/(W*.5),bo=h-22-u*u*30+tn(i&127,7,32,128,701)*12-6+tn((i*2)&127,3,16,128,702)*5,C;
  if(j<bo){var n=(j-h+110)/90,q=dor((i-x+30)*.86),mh=h-24-q*1.25;C=n<.2?"#100c3a":n<.45?"#17124a":n<.66?"#211a60":n<.84?"#30267a":"#463290";if(j>=mh&&q>0){var lz=dor((i-x+36)*.86)-dor((i-x+24)*.86);C=j-mh<q*.7+tn((i*2)&127,(j*2)&127,16,128,707)*5?(lz>.7?"#c8d6f6":lz>-1.6?"#9cace0":"#6a78bc"):"#3c4488"}else if(hs(i,j,71)>.993)C=hs(j,i,3)>.6?"#ffffff":"#8a86d0"}
  else{var y=j-bo,k=tn((i+fl(y*.3))&127,(j*2)&127,32,128,703)*10+tn((i*2)&127,j&127,16,128,704)*6,ca=fl((y+k)/9),lz=tn((i*3)&127,ca*17&127,16,128,705)-u*.3,fr=((y+k)%9+9)%9;
   C=y<3+tn((i*2)&127,9,16,128,706)*9?(lz>.5?"#e8f0fc":lz>.3?"#b8c8e8":"#7c8cc0"):fr<1.2?"#120c1c":lz>.62?"#6c5668":lz>.42?"#4c3a50":lz>.22?"#36283e":"#241a30";if(j>h-9&&fr>1.2)C=lz>.5?"#a0503a":lz>.3?"#6c2e34":"#40202e"}
  d[j*L.w+i]=U(C)}

 if(J1<h)return;L.e(x-128,h-62,15,15,"#fff4d0");L.e(x-131,h-65,11,11,"#fffbe8");L.e(x-122,h-58,3,2.4,"#e8d8b0");L.e(x-133,h-57,2,2,"#e8d8b0");
 /* grietas con lava que escurre */[[-190,-20,30],[-66,-12,30],[84,-13,30],[214,-22,30]].forEach(function(q,n){var X=x+q[0],Y=h+q[1];for(j=0;j<q[2]&&Y+j<h;j++){var w=1+(j>>3)%3;X+=hs(j,n,72)>.6?1:hs(j,n,73)>.62?-1:0;L.r(X-w,Y+j,w*2+1,1,"#6a1c1c");L.r(X-w+1,Y+j,w*2-1,1,j%5<3?"#ff7a2a":"#ffc23c")}})}
/* losa: canto grueso con costillas, grabados y ofrendas */
function losa(L,r,ry,J0,J1){var W=L.w,H=L.h,cx=W>>1,cy=rd(ry+30),d=L.d,U=V.U32,i,j,a=r+20,b=ry+15,PI=["#2c2034","#4a3a4c","#6a5662","#8a7478","#ac9890"].map(U),ink=U("#0b0714");
 for(j=MA.max(-b,J0);j<=MA.min(b+30,J1);j++)for(i=-a;i<=a;i++){var an=MA.atan2(j/b,i/a),bo=1+.018*sn(an*7)+.012*sn(an*13+1),q=MA.sqrt(i*i/a/a+j*j/b/b)/bo,X=i+cx,Y=j+cy;if(q>1){/* canto */var top=b*bo*MA.sqrt(MA.max(0,1-i*i/a/a/bo/bo)),z=j-top;if(j>0&&MA.abs(i)<a*bo&&z>0&&z<20+tn((i*2)&127,5,16,128,711)*8){var c0=((i+fl(sn(z)*1.5))%13+13)%13;d[Y*W+X]=c0<1?ink:U(z>16?"#a8402a":z>11?"#6a2a30":c0<4?"#5a4654":c0>10?"#1e1628":"#382a3c")}continue}
  if(q>.985){d[Y*W+X]=j<0?PI[4]:ink;continue}
  var n=tn((i+200)&127,(j+200)&127,32,128,712)*.6+tn((i+230)&127,(j+210)&127,16,128,713)*.4,g=MA.abs(tn((i+200)&127,(j+260)&127,32,128,714)-.5),t=n>.6?3:n>.4?2:1.4;if(i+j<-r*.7)t+=.6;if(i+j>r*.8)t-=.7;if(g<.013)t=0;else if(g<.03&&n>.4)t+=.8;d[Y*W+X]=PI[cl(fl(t),0,4)]}
 if(J1<b+30)return;
 /* grabados: dos ruedas de grecas y un cerrito humeante al centro */
 function gr(X,Y,w,h){L.r(cx+X,cy+Y,w,h,"#3a2a3c");L.r(cx+X,cy+Y+h,w,1,"#a08a88")}
 for(i=0;i<150;i++){an=i/150*TAU;gr(cs(an)*r*.8,sn(an)*ry*.8,2,2);gr(cs(an)*r*.62,sn(an)*ry*.62,2,1)}
 for(i=0;i<26;i++){an=i/26*TAU;var X=cs(an)*r*.71,Y=sn(an)*ry*.71;gr(X-5,Y-3,9,1);gr(X+3,Y-3,1,6);gr(X-3,Y+2,7,1);gr(X-3,Y,1,3);gr(X-3,Y,4,1)}
 for(i=0;i<18;i++){gr(-i*1.5-3,-20+i*1.7,2,2);gr(i*1.5+2,-20+i*1.7,2,2)}gr(-30,12,60,2);for(i=0;i<3;i++){gr(-6+i*5,-30-i*4,4,2);gr(-9+i*5,-34-i*4,3,2)}for(i=0;i<7;i++)gr(-24+i*7,18,4,4);
 /* cera, pétalos y monedas */for(i=0;i<70;i++){an=hs(i,1,74)*TAU;var rr=.84+hs(i,2,74)*.12;L.r(cx+cs(an)*r*rr,cy+sn(an)*ry*rr,2+(i%2),1,i%4?"#f08a24":i%8?"#ffc23c":"#c83a68")}
}
/* ---------- el lago: costras grandes, únicas en toda la pantalla, sobre una lava apagada que corre por debajo ---------- */
var LM=null;function media(){/* lava de tono medio, 128×128 × 4 cuadros */if(LM)return LM;LM=[];var C=["#c8582a","#aa4024","#8a2e22","#6c2222","#521a20"].map(V.U32);for(var f=0;f<4;f++){var L=new N.MUROS.Lz(128,128);for(var y=0;y<128;y++)for(var x=0;x<128;x++){var v=tn((x+f*8)&127,(y-f*32+256)&127,32,128,731)*.55+tn(x,(y+f*32)&127,16,128,732)*.45;L.d[y*128+x]=C[v>.66?0:v>.55?1:v>.44?2:v>.33?3:4]}LM.push(L.cv())}return LM}
var CO=["#17101e","#1f1626","#291d2e","#33253a"].map(V.U32),CR=V.U32("#4a3444"),CH=V.U32("#5c2428");
function costra(L,W,H,h,j0,j1){var S=50,i,j,k,q,d=L.d,c1,c2;for(j=j0;j<j1;j++){var y=(j-h)*1.55+400,gy=fl(y/S);for(i=0;i<W;i++){var wx=i+400+(tn(i&127,j&127,32,128,733)-.5)*26,wy=y+(tn((i+50)&127,(j+70)&127,32,128,734)-.5)*26,gx=fl(wx/S),A=1e9,B=1e9,z=0,ux=0,uy=0;gy=fl(wy/S);for(k=-1;k<2;k++)for(q=-1;q<2;q++){c1=gx+q;c2=gy+k;var dx=wx-(c1+.1+hs(c1,c2,735)*.8)*S,dy=wy-(c2+.1+hs(c2,c1,736)*.8)*S,D=dx*dx+dy*dy;if(D<A){B=A;A=D;z=hs(c1,c2,737);ux=dx;uy=dy}else if(D<B)B=D}
   var e=MA.sqrt(B)-MA.sqrt(A),g=1.2+tn((i>>1)&127,(j>>1)&127,32,128,738)*7-(z>.8?2:0);/* z chica: charco abierto */if(z<.07&&e>5)g=99;if(e<g)continue;var l=(-ux-uy)/S,n=tn((i*2)&127,(j*3)&127,16,128,739),t=1+(z>.6?1:0)+(l>.34?1:l<-.36?-1:0)+(n>.68?1:n<.3?-1:0);d[j*W+i]=e<g+1.6?CH:e<g+3.4&&l>.08?CR:CO[cl(t,0,3)]}}}
/* orilla: lo único que brilla, pegado al canto de la losa; tres cuadros */
var OA=null;function orilla(L,r,ry,f){var W=L.w,H=L.h,cx=W>>1,cy=rd(ry+30),a=r+20,b=ry+15,d=L.d,C=["#ffc85a","#f59a34","#dc6a26","#aa3e22"].map(V.U32);for(var j=-b-14;j<=b+44;j++)for(var i=-a-16;i<=a+16;i++){var an=MA.atan2(j/b,i/a),bo=1+.018*sn(an*7)+.012*sn(an*13+1),y=j>0?MA.max(0,j-24):j,q=MA.sqrt(i*i/a/a+y*y/b/b)/bo;if(q<.985)continue;var w=(q-1)*a,z=4+sn(an*9+f*2.1)*2+sn(an*23-f*2.1)*2+tn((i+300)&127,(j+300)&127,16,128,741)*5,X=i+cx,Y=j+cy;if(X<0||Y<0||X>=W||Y>=H||w>z)continue;d[Y*W+X]=C[w<z*.28?0:w<z*.5?1:w<z*.76?2:3]}}
/* la obra se hace por tandas durante la partida: cuando llega el jefe ya está lista */
var OB=null;function obra(W,H,x,y,r,ry){var k=[W,H,x,y,r,ry].join();if(OB&&OB.k===k)return OB;var Lz=N.MUROS.Lz,h=rd(cl(y-ry-19,60,180)),L=new Lz(W,H),Sx=rd(r*2+80),Sy=rd(ry*2+90),S=new Lz(Sx,Sy),O=[new Lz(Sx,Sy),new Lz(Sx,Sy),new Lz(Sx,Sy)],q=[],j;OB={k:k,h:h,L:L,S:S,O:O,q:q};q.push(media);
 for(j=0;j<h;j+=12)(function(j){q.push(function(){pared(L,W,h,x,j,j+12)})})(j);
 for(j=h;j<H;j+=16)(function(j){q.push(function(){costra(L,W,H,h,j,MA.min(H,j+16))})})(j);
 var b=ry+15;for(j=-b;j<=b+30;j+=16)(function(j){q.push(function(){losa(S,r,ry,j,j+15)})})(j);for(j=0;j<3;j++)(function(j){q.push(function(){orilla(O[j],r,ry,j)})})(j);
 /* y los lienzos, uno por tanda */q.push(function(){OB.fo=L.cv()},function(){OB.lo=S.cv()},function(){OB.or=[O[0].cv()]},function(){OB.or.push(O[1].cv())},function(){OB.or.push(O[2].cv())},function(){try{A.basalto(0);A.basalto(1)}catch(x){}},function(){try{A.basalto(2);A.roca(1)}catch(x){}});return OB}
V.lento=function(){var B=N.BIG,R=N.R;if(!B||!B.radio)return;var r=B.radio({w:232}),ry=rd(r*.76),W=MA.max(N.LW+76,rd(r*2+190)),H=MA.max(N.LH+76,rd(ry*2+250)),Q=obra(W,H,rd(W/2),rd(H/2+MA.min(26,(H-ry*2-200)/2>0?26:10)),r,ry);if(Q.q.length)Q.q.shift()();else if(!Q.ya){Q.ya=1;if(N.ESC&&N.ESC.arma)N.ESC.arma("dongoyo",{r:r,ry:ry})}};
if(N.ESC&&N.ESC.L)N.ESC.L.dongoyo={
 p:function(g,W,H,x,y,r,ry,rn,E){var i,j,Q=obra(W,H,x,y,r,ry),h=E.h=Q.h;while(Q.q.length)Q.q.shift()();E.fo=Q.fo;g.drawImage(media()[0],0,h,W,H-h);g.drawImage(E.fo,0,0);E.lo=Q.lo;E.or=Q.or;E.lw=Q.S.w;E.lh=Q.S.h;E.lx=x-(E.lw>>1);E.ly=y-rd(ry+30);
  E.T=[];for(j=h;j<H;j+=128)for(i=-256;i<W+256;i+=128){/* solo las losetas que se alcanzan a ver */var ok=0;for(var a=0;a<5;a++)for(var b=0;b<5;b++){var u=(i+a*32-x)/(r+6),v=(j+b*32-y)/(ry+2);if(u*u+v*v>1)ok=1}if(ok)E.T.push([i,j])}
  /* islotes con basalto y ofrendas */
  E.D=[];function pon(c,X,Y){if(c)E.D.push([c,rd(X-c.width/2),rd(Y-c.height),X,Y])}
  try{pon(A.basalto(0),x-r-62,y-ry*.35);pon(A.basalto(1),x+r+64,y-ry*.42);pon(A.basalto(2),x-r-54,y+ry*.86);pon(A.roca(1),x+r+58,y+ry*.8)}catch(q){}
  E.V=[];for(i=0;i<16;i++){var an=i/16*TAU+.2;if(MA.abs(sn(an))<.24)continue;E.V.push([rd(x+cs(an)*(r+13)),rd(y+sn(an)*(ry+9)),i])}},
 a:function(g,t,E,x,y,r,ry,Q){var i,ti=V.tilt,c0=N.R.cam.x-(Q.x-E.x),M4=media()[fl(t*2.2)%4],de=rd(t*5)%128;
  /* lava apagada que corre por debajo; se corre al revés que sus cuadros y nunca coincide con las costras */for(i=0;i<E.T.length;i++){var p=E.T[i],X0=p[0]+(((p[1]-E.h)>>7)&1?de-64:-de+64);if(X0<c0+N.LW&&X0+128>c0)g.drawImage(M4,0,0,128,MA.min(128,E.H-p[1]),X0,p[1],128,MA.min(128,E.H-p[1]))}
  g.drawImage(E.fo,0,0);/* si la cámara se asoma de más, el escenario sigue */if(c0<0)g.drawImage(E.fo,0,0,192,E.H,-192,0,192,E.H);if(c0+N.LW>E.W)g.drawImage(E.fo,E.W-192,0,192,E.H,E.W,0,192,E.H);
  px(g,-192,E.h,E.W+384,2,"#c8582a");
  /* burbujas que truenan */for(i=0;i<7;i++){var k=(t*.6+i*.143)%1,b=fl(t*.6+i*.143)*7+i,X=hs(b,1,75)*E.W,Y=E.h+20+hs(b,2,75)*(E.H-E.h-30),u=(X-x)/(r+30),v=(Y-y)/(ry+36);if(u*u+v*v<1)continue;if(k<.7){ell(g,X,Y,2+k*8,1.4+k*5,"#8a2e22");ell(g,X,Y,1+k*6,1+k*3.4,"#dc6a26");px(g,X-2-k*3,Y-2-k*2,2,1,"#ffc85a")}else for(var j=0;j<5;j++)px(g,X+(j-2)*(k-.6)*50,Y-10*sn((k-.7)*10)-(j%2)*4,2,2,"#f59a34")}
  for(i=0;i<E.D.length;i++){var d=E.D[i];ell(g,d[3],d[4]-1,d[0].width*.5,7,"#2a1220");g.drawImage(d[0],d[1],d[2]+rd(sn(t+i)*1.4))}
  /* losa: flota; cuando se ladea se parte en rebanadas para verse chueca */var o=sn(t*.9)*1.2;g.drawImage(E.or[fl(t*4)%3],E.lx,rd(E.ly+o*.4));if(ti&&(ti.x||ti.y)){var n=18,w=E.lw/n;for(i=0;i<n;i++){var a=i*w|0,z=((i+1)*w|0)-a,c=(i+.5)/n*2-1;g.drawImage(E.lo,a,0,z,E.lh,E.lx+a,rd(E.ly+o+ti.x*c*13+ti.y*4),z,E.lh)}}else g.drawImage(E.lo,E.lx,rd(E.ly+o));
  /* veladoras de la orilla */for(i=0;i<E.V.length;i++){d=E.V[i];var dy=ti?rd(ti.x*(d[0]-x)/r*12):0;X=d[0];Y=d[1]+dy;if(d[2]%4===1){px(g,X-3,Y-7,7,7,K);px(g,X-2,Y-6,5,5,"#c8601a");px(g,X-3,Y-5,3,3,"#ffb63c");px(g,X+1,Y-6,2,2,"#ffe08a");px(g,X-1,Y-1,2,2,"#2f7a52");continue}px(g,X-3,Y-9,6,10,K);px(g,X-2,Y-8,4,8,["#e8dcc8","#c83a68","#2c6a8a","#d8a040"][d[2]%4]);px(g,X-2,Y-8,1,8,"#ffffff");px(g,X-1,Y-12-(fl(t*9+i)%2),2,3,"#ffc23c");px(g,X-1,Y-11,1,1,"#ffffff")}}};
/* ================= FINAL: le quitas la antena, da las gracias y se acomoda el sombrero ================= */
var F=null;
var F2=N.FX2;if(F2&&F2.shatter){var oS=F2.shatter;F2.shatter=function(e){if(e&&e.bid==="dongoyo"&&e.boss){F={R:N.R,x:rd(e.x),y:rd(e.y),m:e.mira||(N.R.P.x<e.x?-1:1),t0:performance.now(),n:0};V.HJ.length=0;V.tilt=null;V.S4.bo.length=0;return}return oS.apply(this,arguments)}}
var AN=N.ANIM;if(AN&&AN.die){var oD=AN.die;AN.die=function(e){if(e&&e.bid==="dongoyo"&&e.boss)return;return oD.apply(this,arguments)}}
var DI=[[.5,1.75,"¡ZAFO!"],[1.75,4.2,"Uy… uy, qué descanso, chamaco."],[4.2,7.5,"Bajito el volumen, ¿eh? Buenas noches."]];
V.da.push(function(g,t){if(!F||F.R!==N.R||!N.R.won)return;var k=(performance.now()-F.t0)/1000,R=N.R;if(k>14)return;if(R.arena)R.arena.end=0;var q=k<1.7?["tired",fl(k*4)%4,1]:["idle",fl(k*4)%8,1],s=V.jmk("dongoyo",q[0],q[1],q[2]);g.globalAlpha=.4;ell(g,F.x,F.y,62,14,"#08051a");g.globalAlpha=1;
 if(k>1.7&&!s._sin){s=sinAntena(s,q[1])}g.save();g.translate(F.x,F.y+3-204);if(F.m<0)g.scale(-1,1);g.drawImage(s,-116,k>4.4?rd(sn(k*1.5)*1.2):0);g.restore();
 /* la antena sale dando vueltas y truena lejos */if(k>.5&&k<1.7){var u=(k-.5)/1.2,X=F.x-F.m*(42+u*150),Y=F.y-106-sn(u*MA.PI*.8)*120+u*30,C=ant()[fl(k*16)%8];if(k>.5)g.drawImage(C,rd(X-36),rd(Y-36));if(F.n<1){F.n=1;G.shake(5);snd("critico",{gap:0});G.spark(F.x-F.m*42,F.y-100,"#ff4fd8",16);G.ring(F.x-F.m*42,F.y-100,50,"#2cf5ff",.3)}}else if(k>=1.7&&F.n<2){F.n=2;G.burst(F.x-F.m*192,F.y-90,"#ff4fd8",24);G.burst(F.x-F.m*192,F.y-90,"#2cf5ff",18);snd("glitch",{gap:0});snd("explosion",{gap:0,pitch:1.4})}
 if(k>4.4)for(var i=0;i<3;i++){u=(k*.35+i*.33)%1;var X2=rd(F.x+F.m*(30+u*24)),Y2=rd(F.y-168-u*40),z=i%2?6:8;g.globalAlpha=u>.75?(1-u)*4:1;px(g,X2-1,Y2-1,z+2,z+2,K);px(g,X2,Y2,z,1,"#fff0a8");px(g,X2,Y2+z-1,z,1,"#fff0a8");for(var j=1;j<z-1;j++)px(g,X2+z-1-j,Y2+j,1,1,"#fff0a8");g.globalAlpha=1}
 for(i=0;i<3;i++){var d=DI[i];if(k<d[0]||k>=d[1])continue;var T=d[2].toUpperCase().replace(/…/g,"...").replace(/Á/g,"A").replace(/É/g,"E").replace(/Ó/g,"O").replace(/Í/g,"I").replace(/Ú/g,"U"),w=T.length*4+9,K2=N.TXK();if(w*K2>N.LW-6)K2=1;var Y3=MA.max(F.y-(k<1.7?150:216)-(K2-1)*12,R.cam.y+46);V.doble(g,cl(F.x-w*K2/2,R.cam.x+3,R.cam.x+N.LW-w*K2-3),Y3,function(g,k2){if(k2>K2)g.scale(.5,.5);px(g,-1,-1,w+2,13,K);px(g,0,0,w,11,"#fff4dc");ST.txt(g,T,5,3,"#4a2420")})}});
/* ya sin antena: se borra el pedazo de atrás del hombro */
var SA={};function sinAntena(s,f){if(SA[f])return SA[f];var c=document.createElement("canvas");c.width=s.width;c.height=s.height;var g=c.getContext("2d");g.drawImage(s,0,0);var x0=0,L=V.sinAnt;V.sinAnt=1;try{var o=V.JF.dongoyo.d("idle",f,1);if(N.ACAB&&N.ACAB.haz)o=N.ACAB.haz(o,"dongoyo|1",{});c=o}finally{V.sinAnt=L}c._sin=1;return SA[f]=c}
function ant(){return V.pzs("antS",8,72,72,function(q,L,f){var a=f*TAU/8;V.antena(q,36-cs(a)*26,36-sn(a)*26,a,.9,f,f%2)})}V.antS=ant;
/* en la zona ya con jefe se quedan */
V.S.boss="dongoyo";
})(window.N);
/* ================= CINEMÁTICAS: cómo despierta Don Goyo y cómo se vuelve a dormir ================= */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!V.goyo||!N.CINE||!N.CINE.G)return;var C=N.CINE,A=V.A,PG=V.PG,RA=V.RA,tn=V.tn,hs=V.hs,ell=V.ell,FG=V.FG,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,TAU=MA.PI*2,K="#07050e",ID="dongoyo";
var W=200,H=180,L0=C.lib;function tam(){var T=L0.tam();W=T[0];H=T[1]}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}function cl(v,a,b){return v<a?a:v>b?b:v}function sal(k){k=cl(k,0,1);return 1-(1-k)*(1-k)*(1-k)}function ez(k){k=cl(k,0,1);return k*k*(3-2*k)}
var BK={};function bk(k,w,h,fn){k=k+w+"x"+h;if(BK[k])return BK[k];var L=new N.MUROS.Lz(w,h);fn(L,w,h);return BK[k]=L.cv()}
function velo(g,c,a){if(a<=0)return;g.globalAlpha=MA.min(1,a);px(g,0,0,W,H,c);g.globalAlpha=1}
var ult={};function suena(k,t,vz,F){if(!vz)return;var u=ult[k];if(u==null||t<u)u=-1;F.forEach(function(f){if(f[0]>u&&f[0]<=t)try{SFX.play(f[1],{gap:0,pitch:f[2]||1})}catch(e){}});ult[k]=t}
function heroe(g,x,y,vo,an,t){var i=N.R&&N.R.P&&N.R.P.id||N.S&&N.S.sel||"nova",c=L0.an(i,an||"idle",t||0);if(!c)return;px(g,x-11,y-2,22,4,"rgba(6,3,16,.5)");L0.pie(g,c,x,y,vo)}
function zeta(g,x,y,z,c){px(g,x-1,y-1,z+2,z+2,K);px(g,x,y,z,1,c);px(g,x,y+z-1,z,1,c);for(var j=1;j<z-1;j++)px(g,x+z-1-j,y+j,1,1,c)}
/* la noche con luna; el cerro entero; el valle con la ciudad */
function cielo(L,w,h,hz){var d=L.d,i,j,U=V.U32,B=["#0c0930","#120e40","#1a1450","#241c62","#322676","#46318a"].map(U),mx=rd(w*.74),my=rd(h*.17);for(j=0;j<h;j++)for(i=0;i<w;i++){var q=j/hz*5.6+(tn((i>>1)&127,(j*3)&127,32,128,801)-.5)*1.5;d[j*w+i]=hs(i,j,81)>.9955&&j<hz*.8?U(hs(j,i,4)>.5?"#ffffff":"#9a94e0"):B[cl(fl(q),0,5)]}
 L.e(mx,my,22,22,"#ded4c4");L.e(mx-1,my-1,20,20,"#fff4d4");L.e(mx-6,my-7,10,8,"#fffdf0");[[6,4,4],[-3,8,3],[9,-6,3],[-9,5,2]].forEach(function(c){L.e(mx+c[0],my+c[1],c[2],c[2]*.8,"#e4d6b4")});return[mx,my]}
function cerro(L,w,h,cx,py,by,half){var d=L.d,U=V.U32,N1=["#8a9cd4","#b4c4ec","#dce6fa","#ffffff"].map(U),R=["#1a1838","#282650","#3a3870","#54508c"].map(U),i,j;for(i=0;i<w;i++){var u=MA.abs(i-cx)/half,top=u>1?1e9:u<.07?py+2-MA.abs(sn(i*.9))*2:py+(by-py)*MA.pow((u-.07)/.93,.62)+tn((i*2)&127,3,16,128,802)*5;for(j=rd(MA.max(0,top));j<by&&j<h;j++){var y=(j-py)/(by-py),r=(i-cx)/(half*(.1+y)),s=tn((i*2+(j>>1))&127,(j>>1)&127,32,128,803),k=tn(((i-cx)*(1.7-y)*3+600)&127,j>>2&127,16,128,804),lz=(i>cx?.62:.12)+(k-.5)*.9-y*.1,ni=y<.36+k*.26-(s<.4?.1:0);d[j*w+i]=(ni?N1:R)[cl(fl(lz*3.4+.4),0,3)]}}}
function valle(L,w,h,y0){var d=L.d,U=V.U32,i,j;for(i=0;i<w;i++){var a=rd(y0+tn(i&127,5,32,128,805)*10);for(j=a;j<h;j++)L.d[j*w+i]=U(j<a+3?"#24205a":tn((i>>1)&127,(j)&127,32,128,806)>.55?"#141040":"#100c34")}var y=y0+13,f=0;while(y<h){var z=(y-y0)/(h-y0),st=4+z*16;for(i=hs(f,1,82)*st;i<w;i+=st){var q=hs(rd(i),f,83);if(q>.66)continue;var c=q<.3?"#ffb85a":q<.42?"#ffe4a8":q<.5?"#ff7ac0":q<.58?"#5ad8f0":"#ff9a3c";if(z>.4&&q<.34){var b=rd(4+z*9);L.r(i-2,y-b,rd(5+z*8),b,"#1c1850");L.r(i-2,y-b,rd(5+z*8),1,"#3a3480");L.r(i,y-b+2,2,2,c);L.r(i+4,y-b+2,1,2,c)}else L.r(i,y,z>.35?2:1,1,c)}y+=3+z*9;f++}
 /* avenida */for(j=0;j<h-y0-8;j++){z=j/(h-y0);var X=w*.5+sn(z*2.6)*w*.2+z*w*.12;L.r(X,y0+8+j,1+z*3,1,j%3?"#ffc26a":"#c8703a")}}
/* ---------- plano 1: el cerro ronca; la antena le grita ---------- */
function c1(g,t,vz){tam();suena("g1",t,vz,[[.2,"woosh",.35],[1.15,"glitch",1.3],[1.45,"glitch",1],[1.75,"glitch",.8],[2.1,"grieta",.5]]);var cx=rd(W*.46),py=rd(H*.27),by=rd(H*.71),i,ti=t>2.05?rd((hs(fl(t*28),1,84)-.5)*4):0,M=null;
 var F=bk("noche",W,H,function(L,w,h){M=cielo(L,w,h,by);cerro(L,w,h,cx,py,by,w*.56);valle(L,w,h,by-6)});g.save();g.translate(ti,0);g.drawImage(F,0,0);
 /* ronquido de humo */for(i=0;i<6;i++){var u=(t*.3+i*.166)%1,r=3+u*9;g.globalAlpha=(1-u)*.9;ell(g,cx+u*30+sn(t*2+i)*3,py-4-u*46,r,r*.74,"#8a80a8");ell(g,cx+u*30-r*.2,py-5-u*46-r*.2,r*.6,r*.4,"#c4bcd8");g.globalAlpha=1}
 if(t<1.9)for(i=0;i<3;i++){u=(t*.4+i*.33)%1;zeta(g,rd(cx+26+u*24),rd(py-12-u*34),4+i,"#fff4d4")}
 /* la antena clavada en el hombro del cerro */var ax=cx-rd(W*.13),ay=rd(py+(by-py)*.39),on=t>1.1;g.drawImage(V.pz("antC",40,58,function(q){V.antena(q,20,56,-1.57,.72,0,1)}),ax-20,ay-52);if(on)for(i=0;i<4;i++){r=((t-1.1)*46+i*14)%56;g.globalAlpha=1-r/56;for(var a=0;a<30;a++){var b=a/30*TAU;px(g,ax+cs(b)*r,ay-46+sn(b)*r*.8,2,1,i%2?"#ff4fd8":"#2cf5ff")}g.globalAlpha=1}
 for(i=0;i<26;i++)px(g,(hs(i,1,85)*W+t*7*(1+i%3)+sn(t+i)*4)%W,(hs(1,i,85)*H+t*(12+i%4*5))%H,i%4?1:2,1,"#b6aaba");g.restore();velo(g,K,1-t*2);velo(g,"#ff7a2a",t>2.6?(t-2.6)*2:0);
 return[[W*.74,H*.17,70,"#cfe0ff",.4],[ax,ay-44,on?60:20,on?"#ff4fd8":"#ff5a5a",on?1:.5],[cx,H*.92,90,"#ffb060",.6],[cx,py,50,"#a8b8f0",.6]]}
/* ---------- plano 2: abre un ojo, luego el otro ---------- */
function cara(){return bk("caraG",W,H,function(L,w,h){var F=new FG(w,h),cx=w>>1,cy=rd(h*.5);F.f(0,0,w,h,function(){return 1},function(x,y){var u=(x-cx)/(w*.6),v=(y-cy)/(h*.6),n=tn(rd(x)&127,rd(y)&127,32,128,811),m=tn(rd(x)&127,rd(y)&127,16,128,812),q=MA.abs(tn(rd(x)&127,rd(y)&127,32,128,813)-.5);return q<.014?0:cl(1.9-u*1.1-v*.7+(n>.6?.8:n<.36?-.7:0)+(m>.66?.4:0),0,4)},PG.RK,{sl:1});
  /* cuencas hundidas */[-1,1].forEach(function(d){F.e(cx+d*42,cy+2,34,23,["#120d1c","#1c1426","#2a2032","#3a2e40","#4a3c50"],.35)});
  /* nariz de peñasco */F.e(cx,cy+34,25,20,PG.RK,.25,{tx:V.tx.roca});F.e(cx-10,cy+47,5,3,"#120d1c",0,{sl:1});F.e(cx+10,cy+47,5,3,"#120d1c",0,{sl:1});
  /* bigote de humo */for(var z=-1;z<2;z+=2)for(var i=6;i>=0;i--){var s=i/6;F.e(cx+z*(14+s*74),cy+58+s*s*20,18-s*6,14-s*5,PG.HU,z<0?.16:0,{sl:i===0})}F.e(cx,cy+56,14,9,PG.HU,.2,{sl:1});
  /* ala del sombrero arriba */F.f(0,0,w,rd(h*.24)+12,function(x,y){var u=(x-cx)/(w*.62);return y<h*.24-u*u*22},function(x,y){var u=(x-cx)/(w*.62),b=h*.24-u*u*22-y;return b<5?0:b<11?1:b<13?2:b<h*.13?(u<-.2?3:2):u<.1?4:3},PG.PA,{tx:function(x,y){return(x*2+y*3)%13===0?-1:0}});for(i=-8;i<9;i++){var X=cx+i*w*.066,u=i*.066/.62,Y=h*.24-u*u*22;F.r(X-2,Y-1,4,6,i%2?"#c83a3a":"#ffd86a")}
  F.L.o();L.d.set(F.L.d)})}
function ceja(){return V.pzs("cejaG",2,84,32,function(q,L,f){var s=f?-1:1;for(var i=0;i<7;i++){var k=i/6;q.e(42+s*(k-.5)*62,19-k*8+sn(i*2)*2,12-MA.abs(k-.4)*7,9-MA.abs(k-.4)*5,PG.NI,.05-k*.15*(f?-1:1),{sl:i>0})}})}
function c2(g,t,vz){tam();suena("g2",t,vz,[[.3,"trinquete",.5],[.5,"grieta",.6],[1.25,"grieta",.7],[1.7,"aviso",.5]]);var cx=W>>1,cy=rd(H*.5),i,o1=t<.4?0:ez((t-.4)/.3)*(t<1.2?.55:1),o2=t<1.2?0:ez((t-1.2)/.2),sh=t>1.7?rd((hs(fl(t*30),2,84)-.5)*4):0;g.save();g.translate(sh,0);g.drawImage(cara(),0,0);
 [[-1,o1],[1,o2]].forEach(function(p){var x=cx+p[0]*42,op=p[1],rx=25,ry=rd(15*op);if(ry<2){px(g,x-22,cy+5,44,2,"#0b0714");px(g,x-20,cy+7,40,1,"#5a4a60");px(g,x-14,cy+8,28,1,"#463a4e")}else{ell(g,x,cy+3,rx+2,ry+2,"#0b0714");ell(g,x,cy+3,rx,ry,"#ff8a2a");ell(g,x,cy+3,rx-3,MA.max(1,ry-3),"#ffc23c");ell(g,x-1,cy+2,rx-9,MA.max(1,ry-6),"#fff0a8");var m=t<1.2?-7+sn(t*9)*5:0;ell(g,x+m,cy+3,5,MA.min(ry,9),"#3a1410");px(g,x+m-3,cy-1,2,3,"#ffffff")}
  var B=ceja()[p[0]<0?0:1],dy=op>0?(t>1.6?5:-7*op):0;g.drawImage(B,x-42,rd(cy-34+dy))});
 /* ceniza que se le cae del ala */for(i=0;i<30;i++){var u=(t*1.1+hs(i,2,86))%1;px(g,hs(i,1,86)*W,H*.24+u*H*.7,1+i%3,2,i%3?"#8a80a0":"#c4b8c8")}
 if(t>1.7)for(i=0;i<2;i++)for(var j=0;j<5;j++){u=((t-1.7)*1.8+j*.2)%1;var r=4+u*8;g.globalAlpha=1-u;ell(g,cx+(i?1:-1)*(12+u*46),cy+52+u*16,r,r*.7,"#d8ccd8");g.globalAlpha=1}
 g.restore();velo(g,"#ff7a2a",.6-t*2.4);velo(g,K,t>2.35?(t-2.35)*6:0);
 return[[cx-42,cy,62,"#ffb03c",.2+o1],[cx+42,cy,62,"#ffb03c",.2+o2],[cx,H*.95,90,"#c06a8a",.5],[cx,10,70,"#ffd890",.35]]}
/* ---------- plano 3: sale del cráter ---------- */
function crat(){return bk("cratG",W,H,function(L,w,h){var hz=rd(h*.44),i,j,d=L.d,U=V.U32;cielo(L,w,h,hz);for(i=0;i<w;i++){var u=(i-w/2)/(w/2),b=hz-u*u*34-12+tn((i*2)&127,3,32,128,821)*14;for(j=rd(b);j<h;j++){var y=j-b,k=tn((i+(j>>2))&127,(j*2)&127,32,128,822)*12,fr=((y+k)%10+10)%10,lz=tn((i*3)&127,fl((y+k)/10)*17&127,16,128,823)-u*.3;d[j*w+i]=U(y<3+tn((i*2)&127,9,16,128,824)*12?(lz>.4?"#e8f0fc":"#94a8dc"):fr<1.2?"#120c1c":lz>.6?"#6c5668":lz>.4?"#4c3a50":lz>.2?"#36283e":"#241a30")}}
 for(j=hz+22;j<h;j++)for(i=0;i<w;i++){var n=tn((i+(j>>1))&127,(j*2)&127,32,128,825)*.6+tn(i&127,(j*2)&127,16,128,826)*.4;d[j*w+i]=U(j<hz+25?"#ffc23c":n>.6?"#ffb03c":n>.48?"#ff7a2a":n>.34?"#c8401c":"#5a1a1c")}})}
function c3(g,t,vz){tam();suena("g3",t,vz,[[.05,"explosion",.5],[.5,"jefe",.8],[1.35,"golpe",.5],[2.2,"grieta",.7],[3.2,"woosh",.5]]);var cx=rd(W/2),hz=rd(H*.44),i,by=rd(H-(W>H?6:24)),k=sal((t-.35)/1.1),T=t<1.6?rd((hs(fl(t*28),3,84)-.5)*5):0;g.save();g.translate(T,0);g.drawImage(crat(),0,0);
 /* chorros de lava */for(i=0;i<34;i++){var u=t*1.1-i*.012,v=60+hs(i,1,87)*130,a=-1.57+(hs(i,2,87)-.5)*1.7;if(t>2.6)break;var X=cx+cs(a)*v*u,Y=hz+60+sn(a)*v*u*1.7+190*u*u;if(Y<H)px(g,X,Y,3+i%4,4+i%3,i%3?"#ff8a2a":"#ffe08a")}
 var st=t<1.5?"trans":t<2.9?"tele":"idle",b=V.jmk(ID,st,fl(t*(st==="idle"?6:9))%(st==="idle"?8:4),1),sc=b.height,y=rd(by+(1-k)*(sc-14)),x=cx-116+(W>H?14:0);
 if(k<1){/* asoma primero el sombrero: lo de abajo sigue bajo la lava */var vis=cl(by-(y-sc)-12,0,sc)|0;if(vis>0)g.drawImage(b,0,0,b.width,vis,x,y-sc,b.width,vis);for(i=0;i<16;i++)px(g,cx-70+i*9+sn(t*20+i)*3,by-16+sn(t*14+i*2)*3,8,6,i%2?"#ffc23c":"#ff7a2a")}
 else{/* losa donde se para */g.drawImage(V.pz("losaC",220,46,function(q,L){q.f(0,0,220,46,function(X,Y){var u=(X-110)/107,v=(Y-16)/15;return u*u+v*v<=1||Y>16&&u*u+(Y-30)*(Y-30)/225<=1},function(X,Y){var u=(X-110)/107,v=(Y-16)/15;return u*u+v*v<=1?(X+Y<90?4:X>160?2:3):(X%13<2?0:X<70?2:1)},"roca",{tx:V.tx.roca})}),cx-110+(W>H?14:0),by-16);g.drawImage(b,x,by-sc+4)}
 for(i=0;i<22;i++)px(g,(hs(i,3,88)*W+sn(t*2+i)*8+W)%W,H-((t*(26+i%5*9)+hs(i,4,88)*H)%H),1+i%2,1+i%2,i%3?"#ffb03c":"#ff7a2a");
 heroe(g,W>H?rd(W*.13):25,by+(W>H?-4:12),0,"idle",t);g.restore();velo(g,"#ff8a2a",.8-t*4);
 return[[cx,H*.96,130,"#ff8a2a",1.1],[cx,by-150,70,"#ffd890",.7],[W*.74,H*.17,50,"#cfe0ff",.3],[26,by-16,44,"#ffb890",.6],[cx+40,by-80,70,"#ffb070",.7]]}
var Q1=["DON GOYO","#ff9a3c"];
C.G["jefe_"+ID]=[[c1,2.9,null,ID,"(Mil años durmiendo. Ni un solo vecino se había quejado de sus ronquidos.)",null,{r:.3,quien:["LAS FALDAS DE DON GOYO","#ffd86a"]}],
 [c2,2.5,null,ID,"",null,{r:.4,quien:Q1}],
 [c3,4.6,null,ID,"A ver. ¿Quién… me subió… EL VOLUMEN?",null,{r:1.5,quien:Q1,nombre:"DON GOYO",sub:"Guardián de la montaña. No es malo: no ha desayunado en mil años",c:"#ff9a3c"}]];
/* ---------- despedida: se acomoda el sombrero y vuelve a ser cerro ---------- */
function a1(g,t,vz){tam();suena("ga",t,vz,[[.9,"golpe",.6],[2.3,"curar",.7],[4.6,"woosh",.35],[6,"woosh",.35]]);var cx=rd(W*.5),by=rd(H*.79),i,k=ez((t-2.6)/1.5),S=V.sinAnt;V.sinAnt=1;var b;try{b=dsin(t<2.2?"idle":"idle",fl(t*4)%8)}finally{V.sinAnt=S}
 var F=bk("noche2",W,H,function(L,w,h){cielo(L,w,h,by);valle(L,w,h,by-4)});g.drawImage(F,0,0);
 var pyc=rd(MA.max(44,by-150)),Ce=bk("cerroF",W,H,function(L,w,h){cerro(L,w,h,cx,pyc,by+6,w*.6)});
 /* su figura se va volviendo cerro, por renglones y a la misma altura */
 var y0=by+8-b.height+(t<2.6?rd(sn(t*2)*1.4):0),yc=by+10-k*1.12*b.height;
 if(k<1){for(i=0;i<b.height;i+=3){if(y0+i>yc)break;g.drawImage(b,0,i,b.width,3,cx-116,y0+i,b.width,3)}/* se acomoda el sombrero */if(t>.7&&t<1.5)for(i=0;i<6;i++)px(g,cx-40+i*18,y0+18-i%2*5,2,5,"#fff0a8")}
 if(k>0){i=MA.max(0,rd(yc));if(i<by+8)g.drawImage(Ce,0,i,W,by+8-i,0,i,W,by+8-i);if(k<1)for(i=0;i<W;i+=7)px(g,i+hs(i,fl(t*14),90)*5,yc-2+hs(fl(t*14),i,90)*5,4,2,"#c4b8d8")}
 g.drawImage(bk("valleT",W,H,function(L,w,h){valle(L,w,h,by-4);}),0,0);
 if(k>.9){/* sombrero de nube y ronquido */var u,sy=pyc-30+rd(sn(t*1.3)*.8)-rd(MA.max(0,1-(t-3.9)*2.4)*26);g.globalAlpha=cl((t-3.8)*3,0,1);for(i=0;i<4;i++){u=(t*.28+i*.25)%1;var r=3+u*7;g.globalAlpha=(1-u)*.8;ell(g,cx+2+u*16,sy-u*34,r,r*.74,"#8a80a8");ell(g,cx+1+u*16,sy-1-u*34,r*.6,r*.4,"#c4bcd8")}g.globalAlpha=cl((t-3.8)*3,0,1);g.drawImage(V.pz("somOro",88,48,function(q,L){q.f(2,24,86,46,function(x,y){var u=(x-44)/41,v=(y-35+u*u*6)/8;return u*u+v*v<=1},function(x,y){return y<32?(x<44?4:3):y<38?2:1},PG.PA);q.p([26,34,32,16,37,5,51,5,56,16,62,34],PG.PA,function(x){return x<38?4:x<50?3:x<56?2:1});q.p([32,16,37,5,51,5,56,16,52,20,48,15,44,21,40,15,36,20],PG.NI,function(x){return x<42?4:x<49?3:2});q.e(44,5,7,2.4,["#120814","#2a1420","#5a3a50","#5a3a50","#5a3a50"],1);q.p([26,30,62,30,63,35,25,35],V.RA.rojo,3);for(var i=0;i<7;i++)L.r(28+i*5,32,2,2,i%2?"#ffd86a":"#3a8a6a")}),cx-44,sy-8);for(i=0;i<3;i++){u=(t*.32+i*.33)%1;zeta(g,rd(cx+36+u*26),rd(sy+4-u*40),5+i,"#fff4d4")}g.globalAlpha=1}
 /* el héroe de espaldas en una piedra, con la antena rota */var hx=W>H?rd(W*.16):30,hy=rd(H*.955);g.drawImage(V.pz("piedraA",64,26,function(q){q.p([2,25,6,12,16,5,34,3,50,7,60,16,62,25],"roca",function(x,y){return y<9?4:x<20?3:x>46?1:2},{tx:V.tx.roca})}),hx-32,hy-6);heroe(g,hx,hy,0,"idle",t);g.drawImage(V.antS()[1],0,0,72,72,hx+2,hy-46,72,72);
 for(i=0;i<20;i++)px(g,(hs(i,1,89)*W+t*5+sn(t+i)*5)%W,(hs(1,i,89)*H+t*(8+i%4*4))%H,1,1,"#d8d2ec");velo(g,K,1-t*1.8);velo(g,K,t>7?(t-7)*1.6:0);
 return[[W*.74,H*.17,80,"#cfe0ff",.42],[cx,by-90,90,"#ffd0a0",t<3?.8:.3],[cx,H*.95,110,"#ffb060",.7],[hx,hy-20,40,"#ffc8a0",.6]]}
var DS={};function dsin(st,f){var k=st+f;if(DS[k])return DS[k];var o=V.JF.dongoyo.d(st,f,1);if(N.ACAB&&N.ACAB.haz)o=N.ACAB.haz(o,"dongoyo|1",{});return DS[k]=o}
C.G["adios_"+ID]=[[a1,7.6,null,ID,"Uy, qué descanso. Gracias, chamaco. Bájenle tantito… y si ronco, ni modo: estoy en mi casa.",null,{r:.7,quien:Q1}]];
})(window.N);
/* ================= TEXTOS: radio, llegada, papeles perdidos, Códice y logros ================= */
(function(N){"use strict";
var V=N&&N.VOLCAN;if(!V||!N.STORY)return;var ST=N.STORY,OP="op",NX="nx";
V.CH={id:"volcan",t:"El vecino de arriba",
 pre:[[OP,"Aquí Elizabeth. Alguien despertó al Popocatépetl. Le decimos Don Goyo, y llevaba mil años sin molestar a nadie."],[NX,"Fui yo. Me subí a las antenas que usan para cuidarlo. Buscaba señal. Encontré a alguien durmiendo."],[OP,"Fíjate cómo respira. Si jala aire, la lava baja y puedes cruzar. Si lo suelta… no estés en medio."]],
 mid:[OP,"Baja la voz. Allá va la Mujer Dormida. Si haces mucho ruido se despierta, y ella sí se enoja."],
 boss:[NX,"TIENE UNA ANTENA CLAVADA EN LA ESPALDA. ES MÍA. QUÍTASELA, POR FAVOR."],
 post:[[OP,"El sismógrafo quedó plano. Bueno, casi: se oye que ronca."],[NX,"La ingeniera lo tenía en una foto, pegada junto a su monitor. Le decía buenos días antes que a mí."],[OP,"¿Te daba celos?"],[NX,"No. Me daba gusto que saludara a alguien que no podía contestarle. Yo era igual."]],
 frag:["Los buenos días","Todas las mañanas saludaba a un volcán por la ventana. Un día se volteó y también me saludó a mí. Tardé once años en saber qué contestar."]};
if(N.LLEGA_FR)N.LLEGA_FR.volcan="Se ruega bajar la voz. El vecino de arriba madruga.";
/* ---------- cuatro papeles tirados en las faldas ---------- */
if(N.LORE&&N.LORE.ARC){N.LORE.ARC.volcan=[
 ["Bitácora","Caseta de monitoreo, turno de noche","02:10. Todo tranquilo. 02:40. Don Goyo soltó un suspiro. 03:05. La aguja escribió «buenas noches» con letra de molde. No lo voy a reportar. Mañana pido mis vacaciones."],
 ["Recado","Amarrado a una canasta de fruta","Don Goyo: le traemos su mole, su pan y un sombrero nuevo, porque el otro ya estaba muy quemado. No le pedimos nada. Nomás que llueva parejo. Atte. Los de abajo."],
 ["Aviso","Junta vecinal, pegado en un pino","Se les recuerda que la ruta de evacuación NO es para poner tianguis. Señora Lupita, ya van tres veces. Sí, ya sabemos que ahí pasa mucha gente."],
 ["Carta","Sin mandar, en un sobre con ceniza","Desde aquí se ve la ciudad completa. Le puse nombre a la luz de tu ventana. Cuando se apaga, me apago yo también y me voy a dormir. No le digas a nadie que el que vigila el volcán te vigila a ti."]];
 if(N.LORE.IDS&&N.LORE.IDS.indexOf("volcan")<0)N.LORE.IDS.push("volcan");
 if(N.LORE.RAD&&!N.LORE.RAD.volcan)N.LORE.RAD.volcan=[[[OP,"Los tiemperos le subían de comer cada año. Decían que platicaba. Yo digo que también escuchaba."]],[[OP,"Si ves orejitas saliendo del piso, es un teporingo. Quítale la señal con cuidado: vive ahí."]],[[NX,"LA MONTAÑA RESPIRA CADA CINCUENTA SEGUNDOS."],[OP,"¿Le estás llevando la cuenta?"],[NX,"ALGUIEN TIENE QUE HACERLO."]],[[OP,"Voltea tantito para abajo. Todas esas luces son gente que mañana madruga. Con eso me alcanza."]]]}
/* ---------- logros ---------- */
if(N.ACH)[["b_volcan","Buenas noches, vecino","Quítale la antena a Don Goyo en Las Faldas.",300],["volcan_salud","¡Salud!","Haz estornudar a Don Goyo.",150],["volcan_shh","Shhh…","Vence a La Dormida sin despertarla ni una vez.",250]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)});
/* ---------- la radio: mismo trato que los demás capítulos, solo en partida de uno ---------- */
function S(){var s=N.S.story;if(!s||typeof s!=="object")s=N.S.story={pre:{},frag:{}};s.pre=s.pre||{};s.frag=s.frag||{};return s}
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments),R=N.R;try{if(R&&V.mia(R)&&!R.story&&o&&!o.coop&&!o.daily&&!R.coop){R.story=V.CH;R.stM=0;R.stB=0;R.stTut=!N.S.seen.tut;
 if(!S().pre.volcan){R.storyHold=1;if(R.cam&&R.P){R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-N.LH/2}var p0=false;Object.defineProperty(R,"paused",{configurable:true,get:function(){return p0||!!this.storyHold},set:function(v){p0=v}});setTimeout(function(){if(N.R!==R)return;function habla(){if(N.R!==R)return;ST.play(V.CH.pre,{title:"Las Orillas · "+V.CH.t,done:function(){S().pre.volcan=1;try{N.save()}catch(e){}R.storyHold=0;if(!p0&&ST.go)ST.go()}})}if(N.LLEGA)N.LLEGA(R,habla);else habla()},120)}}}catch(x){V.warn(x);if(R)R.storyHold=0}return r};
var oRes=N.results;N.results=function(win){var r=oRes.apply(this,arguments),R=N.R;try{if(R&&R.story===V.CH){var b=document.querySelector("#ov .stFrag b"),e=document.querySelector("#ov .stFrag em");if(b)b.textContent=V.CH.frag[0];if(e)e.textContent="Las Orillas";if((win||R.wonOnce)&&!S().pre.volcan_fin){S().pre.volcan_fin=1;try{N.save()}catch(x){}setTimeout(function(){if(document.querySelector("#ov .res"))ST.play(V.CH.post,{title:"Las Orillas · "+V.CH.t})},1500)}}}catch(x){V.warn(x)}return r};
/* ---------- Códice: textos de los jefes ---------- */
var CX={dongoyo:"No es malo, es que lo despertaron. Le pica la ceniza: hazlo caminar sobre ella o truena Goyitos a su lado y va a estornudar. De rodillas ya no voltea: rodéalo y pégale a la antena que trae en la espalda.",dormida:"Pelea de paciencia. Cada golpe hace ruido; si te alejas, se le pasa. Si se llena la barra despierta con armadura de hielo. Aguanta: le vuelve a ganar el sueño, y ahí recibe daño extra. Por donde pasa, la lava se vuelve puente."};
if(N.CODEX&&N.CODEX.bosses){var oB=N.CODEX.bosses;N.CODEX.bosses=function(){var L=oB.apply(this,arguments);L.forEach(function(b){if(CX[b.id]&&b.k>0)b.w=(b.w||"Las Faldas de Don Goyo")+"<br><small>"+CX[b.id]+"</small>"});return L}}
V.CX=CX;V.S.base=V.base0||V.S.base;V.S.mini="dormida";V.S.boss="dongoyo";
})(window.N);
