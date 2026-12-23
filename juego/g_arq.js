/* NEONIA · edificios: azoteas y fachadas.
   Cada edificio se arma como cuadra de barrio: se parte en lotes, cada lote tiene su estilo de fachada, sus locales y su azotea.
   Todo se pinta en una memoria propia (enteros de 32 bits), sin suavizado, y al final se pasa a un canvas. Igual semilla = igual edificio en todos los teléfonos.
   Lo que se mueve se hornea como cuadritos opacos en una tira por edificio: por cuadro solo se escoge cuál pegar (máximo 24). */
(function(N){"use strict";
var M=N.MAP;if(!M||typeof PX==="undefined")return;
/* ================= LIENZO PROPIO ================= */
var B=null,BW=0,BH=0,c0=0,d0=0,c1=0,d1=0,PILA=[],CC={},RR={};
function C(h){var v=CC[h];if(v===undefined){var n=parseInt(h.slice(1),16);v=CC[h]=0xff000000|(n&255)<<16|(n>>8&255)<<8|n>>16&255}return v}
/* rampa de 5 tonos ya en enteros: 0 profundo · 1 sombra · 2 base · 3 luz · 4 filo */
function RP(h){return RR[h]||(RR[h]=PX.ramp(h).map(C))}
var mix=PX.mix;
function abre(b,w,h){PILA.push([B,BW,BH,c0,d0,c1,d1]);B=b;BW=w;BH=h;c0=d0=0;c1=w;d1=h}
function cierra(){var p=PILA.pop();B=p[0];BW=p[1];BH=p[2];c0=p[3];d0=p[4];c1=p[5];d1=p[6]}
function clip(x,y,w,h){c0=Math.max(0,x);d0=Math.max(0,y);c1=Math.min(BW,x+w);d1=Math.min(BH,y+h)}
function noclip(){c0=d0=0;c1=BW;d1=BH}
function q(x,y,w,h,c){x|=0;y|=0;var x2=x+(w|0),y2=y+(h|0);if(x<c0)x=c0;if(y<d0)y=d0;if(x2>c1)x2=c1;if(y2>d1)y2=d1;var n=x2-x;if(n<=0)return;for(;y<y2;y++){var i=y*BW+x;if(n>14)B.fill(c,i,i+n);else for(var e=i+n;i<e;i++)B[i]=c}}
function p(x,y,c){x|=0;y|=0;if(x>=c0&&x<c1&&y>=d0&&y<d1)B[y*BW+x]=c}
/* sombra: multiplica y gira a violeta (k de 0 a 256) */
function som(x,y,w,h,k){x|=0;y|=0;var x2=x+(w|0),y2=y+(h|0);if(x<c0)x=c0;if(y<d0)y=d0;if(x2>c1)x2=c1;if(y2>d1)y2=d1;var kg=k-6,kb=k+((256-k)*.26|0);for(;y<y2;y++)for(var i=y*BW+x,e=y*BW+x2;i<e;i++){var v=B[i];B[i]=0xff000000|((v>>16&255)*kb>>8)<<16|((v>>8&255)*kg>>8)<<8|(v&255)*k>>8}}
/* luz: aclara hacia un color */
function luz(x,y,w,h,c,a){x|=0;y|=0;var x2=x+(w|0),y2=y+(h|0);if(x<c0)x=c0;if(y<d0)y=d0;if(x2>c1)x2=c1;if(y2>d1)y2=d1;var r=c&255,g=c>>8&255,b=c>>16&255;for(;y<y2;y++)for(var i=y*BW+x,e=y*BW+x2;i<e;i++){var v=B[i],vr=v&255,vg=v>>8&255,vb=v>>16&255;B[i]=0xff000000|(vb+((b-vb)*a>>8))<<16|(vg+((g-vg)*a>>8))<<8|vr+((r-vr)*a>>8)}}
function ell(cx,cy,rx,ry,c){for(var y=Math.ceil(cy-ry-.5);y<=cy+ry;y++){var v=(y-cy)/(ry+.01),h=1-v*v;if(h<0)continue;var k=Math.floor(rx*Math.sqrt(h)+.35);q(Math.round(cx-k),y,2*k+1,1,c)}}
function lin(x0,y0,x1,y1,c){x0|=0;y0|=0;x1|=0;y1|=0;var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(var n=0;n<900;n++){p(x0,y0,c);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
/* cable colgado entre dos puntos */
function cable(x0,y0,x1,y1,f,c){var n=Math.abs(x1-x0)||1,py=null;for(var i=0;i<=n;i++){var t=i/n,y=Math.round(y0+(y1-y0)*t+4*f*t*(1-t)),x=x0+(x1>x0?i:-i);if(py!==null&&Math.abs(y-py)>1)q(x,Math.min(y,py)+1,1,Math.abs(y-py)-1,c);p(x,y,c);py=y}}
/* dibujo por renglones de texto */
function mp(x,y,F,k,fl){for(var j=0;j<F.length;j++){var s=F[j],n=s.length;for(var i=0;i<n;i++){var c=k[s.charAt(i)];if(c!==undefined)p(fl?x+n-1-i:x+i,y+j,c)}}}
/* ---------- letras ---------- */
var GL={},CAP=null,SH={set fillStyle(v){},fillRect:function(x,y,w,h){CAP.push(x|0,y|0)}};
function glifo(ch){var a=GL[ch];if(a)return a;CAP=[];ST.txt(SH,ch,0,0,"#fff");return GL[ch]=CAP}
function tx(s,x,y,c){s=String(s);for(var i=0;i<s.length;i++){var a=glifo(s.charAt(i));for(var j=0;j<a.length;j+=2)p(x+i*4+a[j],y+a[j+1],c)}}
/* letra grande 5×7 para letreros */
var F7={A:"0e11111f111111",B:"1e11111e11111e",C:"0e11101010110e",D:"1e11111111111e",E:"1f10101e10101f",F:"1f10101e101010",G:"0e11101713110f",H:"1111111f111111",I:"0e04040404040e",J:"0702020202120c",K:"11121418141211",L:"1010101010101f",M:"111b1515111111",N:"11191513111111",O:"0e11111111110e",P:"1e11111e101010",Q:"0e11111115120d",R:"1e11111e141211",S:"0f10100e01011e",T:"1f040404040404",U:"1111111111110e",V:"11111111110a04",X:"11110a040a1111",Y:"11110a04040404",Z:"1f01020408101f",W:"11111115151b11","0":"0e11131519110e","1":"040c040404040e","2":"0e11010204081f","4":"02060a121f0202","3":"1e01010e01011e","5":"1f101e0101110e","6":"0608101e11110e","7":"1f010204080808","8":"0e11110e11110e","9":"0e11110f01020c"," ":"00000000000000"};
function tg(s,x,y,c){for(var i=0;i<s.length;i++){var f=F7[s.charAt(i)]||F7[" "];for(var j=0;j<7;j++){var b=parseInt(f.substr(j*2,2),16);for(var k=0;k<5;k++)if(b&16>>k)p(x+i*6+k,y+j,c)}}}
/* ---------- azar con semilla ---------- */
var GS=1,MZ=null;
function rd(){GS=GS+0x6D2B79F5|0;var t=Math.imul(GS^GS>>>15,1|GS);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function ri(a,b){return a+Math.floor(rd()*(b-a+1))}
function de(a){return a[Math.floor(rd()*a.length)]}
function si(k){return rd()<k}
function hs(x,y){var h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return(h>>>8)/16777216}
/* baraja: no repite hasta gastar todas (una por mapa, para que los vecinos no salgan iguales) */
function saca(k,L,ok){var m=MZ[k],u=MZ["u"+k]||(MZ["u"+k]=[]),a=[],i,r;if(!m||!m.length)m=MZ[k]=L.slice();for(i=0;i<m.length;i++)if(!ok||ok(m[i]))a.push(i);if(a.length)r=m.splice(a[Math.floor(rd()*a.length)],1)[0];else{/* nada de lo que queda cabe: toma otro que no haya salido hace poco */for(var v=0;v<2&&!a.length;v++)for(i=0;i<L.length;i++)if((!ok||ok(L[i]))&&(v||u.indexOf(L[i])<0))a.push(L[i]);if(!a.length)return null;r=a[Math.floor(rd()*a.length)]}u.push(r);if(u.length>Math.min(5,L.length>>1))u.shift();return r}
/* ---------- piezas guardadas con contorno de tinta ---------- */
var INK=C("#120c20"),SPC={};
function tinta(c){var w=BW,h=BH,o=new Int32Array(B),i=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++,i++)if(!o[i]&&(x&&o[i-1]||x<w-1&&o[i+1]||y&&o[i-w]||y<h-1&&o[i+w]))B[i]=c||INK}
function spr(k,w,h,fn,sin){var s=SPC[k];if(s)return s;abre(new Int32Array(w*h),w,h);fn(w,h);if(!sin)tinta();s=SPC[k]={w:w,h:h,d:B};cierra();return s}
function pon(s,x,y,fl){x|=0;y|=0;var D=s.d,w=s.w,h=s.h;for(var j=0;j<h;j++){var Y=y+j;if(Y<d0||Y>=d1)continue;for(var i=0;i<w;i++){var c=D[j*w+(fl?w-1-i:i)],X=x+i;if(c&&X>=c0&&X<c1)B[Y*BW+X]=c}}}
/* sombra arrojada de una huella rectangular, abajo a la derecha */
function caeS(x,y,w,h,sx,sy,k){if(sy<1)sy=1;for(var Y=y;Y<y+h+sy;Y++){var a=(Y-y-h+1)/sy,b=(Y-y)/sy;if(a<0)a=0;if(b>1)b=1;if(a>b)continue;var l=x+Math.round(sx*a),r=x+w+Math.round(sx*b);som(l,Y,r-l,1,k||150)}}
function caeE(x,y,rx,ry,k){for(var j=-Math.ceil(ry);j<=ry;j++){var v=j/(ry+.01),h=1-v*v;if(h<0)continue;var n=Math.floor(rx*Math.sqrt(h)+.35);som(Math.round(x-n),Math.round(y)+j,2*n+1,1,k||150)}}
/* ---------- lo que se mueve ---------- */
var AW=512,AH=768,AT=new Int32Array(AW*AH),ax=0,ay=0,af=0,VV=null,LL=null,ZZ=13;
/* tipo: 0 vuelta · 1 ida y vuelta · 2 ventana que cambia · 3 neón con falla · 4 pasa de vez en cuando · 5 tele */
function hueco(w,h){if(ax+w>AW){ax=0;ay+=af;af=0}if(w>AW||ay+h>AH)return null;var r=[ax,ay];ax+=w;if(h>af)af=h;return r}
/* La fachada se pinta dos veces: primero con todo lo que cambia en su OTRO estado (FAS 1) para guardar esos recuadros con sus rejas, cables y plantas encima,
   y luego en el estado normal (FAS 2). Lo que se anima por cuadritos espera en la cola y se hornea al final, ya con toldos y cables puestos. */
var FAS=0,AL=[],QU=[],TOPE=0,FRE=0,TOF=0;
function mf(){FRE=1;mueve.apply(null,arguments);FRE=0}
function cola(){var F=FAS,Q=QU,g=GS;QU=[];Q.forEach(function(e){var y=e[1],h=e[3],t=e[11];if(t>y){h-=t-y;y=t}if(h<1)return;GS=e[10];if(t)clip(0,t,BW,BH);if(F===1)e[9](0);else{FAS=0;mueve(e[0],y,e[2],h,e[4],e[5],e[6],e[7],e[8],e[9]);FAS=F}noclip()});GS=g}
function guarda(){AL.forEach(function(e){var x=Math.max(0,e[0]|0),y=Math.max(0,e[1]|0),w=Math.min(BW,(e[0]|0)+e[2])-x,h=Math.min(BH,(e[1]|0)+e[3])-y;if(w<1||h<1||VV.length>=ZZ*44)return;var ho=hueco(w,h);if(!ho)return;for(var j=0;j<h;j++)for(var i=0;i<w;i++)AT[(ho[1]+j)*AW+ho[0]+i]=B[(y+j)*BW+x+i];VV.push(e[4],ho[0],ho[1],w,h,x,y,1,e[5],e[6],e[7],0,0)});AL=[]}
/* algo se puso encima: lo que cambiaba ahí abajo se queda quieto */
function cubre(x,y,w,h,desde){for(var i=VV.length-ZZ;i>=(desde||0);i-=ZZ)if(VV[i+5]<x+w&&VV[i+5]+VV[i+3]>x&&VV[i+6]<y+h&&VV[i+6]+VV[i+4]>y)VV.splice(i,ZZ)}
function mueve(x,y,w,h,n,tipo,cps,a,b,fn){x|=0;y|=0;var s0=GS;if(FAS){if(tipo===2||tipo===3){if(FAS===1){fn(1);AL.push([x,y,w,h,tipo,cps,a,b])}else fn(0)}else QU.push([x,y,w,h,n,tipo,cps,a,b,fn,GS,FRE?TOF:TOPE]);GS=s0;return true}
 if(x<0){w+=x;x=0}if(y<0){h+=y;y=0}if(x+w>BW)w=BW-x;if(y+h>BH)h=BH-y;if(w<1||h<1||VV.length>=ZZ*44){fn(0);GS=s0;return false}
 var k,j,i,f1=tipo===2||tipo===3?1:0,nn=f1?1:n,ho=hueco(w*nn,h);if(!ho){fn(0);GS=s0;return false}
 var bg=new Int32Array(w*h);for(j=0;j<h;j++)for(i=0;i<w;i++)bg[j*w+i]=B[(y+j)*BW+x+i];
 for(k=n-1;k>=0;k--){if(k<n-1)for(j=0;j<h;j++)for(i=0;i<w;i++)B[(y+j)*BW+x+i]=bg[j*w+i];GS=s0;fn(k);if(f1&&k===0)break;var sx=ho[0]+(f1?0:k*w);for(j=0;j<h;j++){var o=(ho[1]+j)*AW+sx,e=(y+j)*BW+x;for(i=0;i<w;i++)AT[o+i]=B[e+i]}}
 VV.push(tipo,ho[0],ho[1],w,h,x,y,nn,cps,a,b,0,0);GS=s0;return true}
function foco(x,y,r,c,f){if(FAS!==1&&LL.length<10)LL.push(x,y,r,c,f)}
/* ================= MATERIALES ================= */
/* mancha con forma: renglones que crecen y se encogen de a un pixel (racimo, no ruido) */
function racimo(cx,cy,rx,ry,fn){var a=0,b=0;for(var j=-ry;j<=ry;j++){var h=1-j*j/((ry+.6)*(ry+.6)),n=rx*Math.sqrt(Math.max(0,h));if(rd()<.6)a=Math.max(-2,Math.min(2,a+ri(-1,1)));if(rd()<.6)b=Math.max(-2,Math.min(2,b+ri(-1,1)));var l=Math.round(cx-n+a),r=Math.round(cx+n+b);if(r>l)fn(l,cy+j,r-l,j)}}
/* charco seco: interior apenas oscuro y orilla marcada, como deja el agua al evaporarse */
function mancha(cx,cy,rx,ry,k){var u=null;racimo(cx,cy,rx,ry,function(x,y,w,j){som(x,y,w,1,j===ry?k:Math.min(250,k+24));if(j>=0&&j<ry){var a=u?Math.max(1,Math.min(6,Math.abs(x-u[0]))):2,b=u?Math.max(1,Math.min(6,Math.abs(x+w-u[1]))):2;som(x,y,a,1,k+8);som(x+w-b,y,b,1,k+8)}u=[x,x+w]})}
function grieta(x,y,n,c){var dx=si(.5)?1:-1;for(var i=0;i<n;i++){p(x,y,c);if(si(.62))x+=dx;else{y++;if(si(.3))p(x,y-1,c)}if(si(.1))dx=-dx;if(i>4&&si(.08)){var X=x,Y=y;for(var j=0;j<5;j++){p(X,Y,c);X-=dx;if(si(.5))Y++}}}}
/* ladrillo de muro: hiladas de 4, piezas de 8, tono por grupos */
function ladr(x,y,w,h,R){q(x,y,w,h,R[1]);for(var j=0;j*4<h;j++){var Y=y+j*4,hh=Math.min(3,y+h-Y),of=(j+(y>>2)&1)*4;for(var X=x-of-(x&7);X<x+w;X+=8){var a=Math.max(x,X),b=Math.min(x+w,X+7);if(b<=a)continue;var z=hs((X+40)>>4,(Y+9)>>3)*.6+hs(X,Y)*.4;q(a,Y,b-a,hh,z<.3?R[1]:z>.74?R[3]:R[2]);if(z>=.3&&hh>1)q(a,Y+hh-1,b-a,1,z>.74?R[2]:mixI(R[1],R[2]))}}}
var MI={};function mixI(a,b){var k=a+"_"+b,v=MI[k];if(v!==undefined)return v;return MI[k]=0xff000000|(((a>>16&255)+(b>>16&255))>>1)<<16|(((a>>8&255)+(b>>8&255))>>1)<<8|((a&255)+(b&255))>>1}
/* aplanado caído: asoma el ladrillo, con grosor arriba y filo de luz abajo */
function caido(cx,cy,rx,ry,RL,Rm){var U=[];racimo(cx,cy,rx,ry,function(x,y,w){U.push([x,y,w])});if(!U.length)return;U.forEach(function(u){var a=[c0,d0,c1,d1];c0=Math.max(c0,u[0]);c1=Math.min(c1,u[0]+u[2]);d0=Math.max(d0,u[1]);d1=Math.min(d1,u[1]+1);if(c1>c0&&d1>d0)ladr(u[0]-8,(u[1]>>2)*4,u[2]+16,4,RL);c0=a[0];d0=a[1];c1=a[2];d1=a[3]});
 var f=U[0],l=U[U.length-1];q(f[0],f[1],f[2],1,Rm[0]);for(var i=1;i<U.length;i++){var u=U[i],v=U[i-1];if(u[0]<v[0])q(u[0],u[1],v[0]-u[0],1,Rm[0]);if(u[0]+u[2]>v[0]+v[2])q(v[0]+v[2],u[1],u[0]+u[2]-v[0]-v[2],1,Rm[0]);p(u[0],u[1],Rm[1]);if(u[0]>v[0])q(v[0],u[1],u[0]-v[0],1,Rm[3]);if(u[0]+u[2]<v[0]+v[2])q(u[0]+u[2],u[1],v[0]+v[2]-u[0]-u[2],1,Rm[3])}q(l[0],l[1]+1,l[2],1,Rm[3])}
/* escurrimiento: columnas pegadas de distinto largo */
function escurre(x,y,w,L,k){for(var i=0;i<w;){var n=ri(1,2),l=ri(Math.ceil(L*.3),L);som(x+i,y,n,l,k||212);i+=n+(si(.4)?1:0)}}

/* ---------- pisos de azotea ---------- */
var PISO={
 imper:function(x,y,w,h,R){q(x,y,w,h,R[2]);var alt=ri(17,23),m1=mixI(R[1],R[2]),m2=mixI(R[2],R[3]);
  for(var j=0,Y=y+ri(6,alt);Y-alt<y+h;j++,Y+=alt){var t=hs(j,x+w)*3|0;if(t===1)q(x,Y-alt,w,alt,m1);
   /* traslape del rollo: filo abajo, luz arriba, con tramos comidos */for(var X=x;X<x+w;){var n=ri(14,40);q(X,Y-1,n,1,R[1]);if(si(.75))q(X,Y,n-ri(0,6),1,m2);X+=n}
   var cx=x+ri(20,Math.max(21,w-8));q(cx,Y-alt,1,alt-1,R[1]);q(cx+1,Y-alt+1,1,alt-3,m2)}
  /* parches con brochazo disparejo */for(var k=0,n=Math.max(1,Math.round(w*h/5200));k<n;k++){var pw=ri(12,24),ph=ri(8,14),px=x+ri(4,Math.max(5,w-pw-4)),py=y+ri(4,Math.max(5,h-ph-4)),c=si(.5)?mixI(R[0],R[1]):m2;for(var u=0;u<ph;u+=2){var a=ri(0,2),b=ri(0,2);q(px-a,py+u,pw+a+b,2,c)}q(px+2,py+1,pw-6,1,si(.5)?R[1]:R[2])}
  /* mano de pintura en la orilla */for(var X2=x;X2<x+w;){var n2=ri(4,9);q(X2,y+h-ri(2,5),n2,6,m1);X2+=n2}},
 concreto:function(x,y,w,h,R){q(x,y,w,h,R[2]);var a=ri(38,52),b=ri(30,40),m1=mixI(R[1],R[2]),m2=mixI(R[2],R[3]);var ox=ri(8,a),oy=ri(8,b);
  for(var j=-1;oy+j*b<h;j++)for(var i=-1;ox+i*a<w;i++){var z=hs(i+w,j+h*3);if(z<.24)q(Math.max(x,x+ox+i*a),Math.max(y,y+oy+j*b),Math.min(a,w-ox-i*a),Math.min(b,h-oy-j*b),m1);else if(z>.84)q(Math.max(x,x+ox+i*a),Math.max(y,y+oy+j*b),Math.min(a,w-ox-i*a),Math.min(b,h-oy-j*b),m2)}
  for(var X=ox;X<w;X+=a){q(x+X,y,1,h,R[1]);q(x+X+1,y,1,h,m2)}for(var Y=oy;Y<h;Y+=b){q(x,y+Y,w,1,R[1]);q(x,y+Y+1,w,1,m2)}
  for(var k=0,n=Math.max(1,Math.round(w*h/4200));k<n;k++)grieta(x+ri(6,Math.max(7,w-14)),y+ri(4,Math.max(5,h-14)),ri(10,26),R[0]);
  if(si(.6)){/* chapopote en la junta */var tx0=x+ox,ty=y+ri(2,Math.max(3,h-20));for(var t=0;t<ri(10,24);t++)q(tx0-ri(0,1),ty+t,3,1,R[0])}},
 petatillo:function(x,y,w,h,R){q(x,y,w,h,R[1]);var m1=mixI(R[1],R[2]),m2=mixI(R[2],R[3]);
  for(var j=0;j*8<h;j++)for(var i=0;i*8<w;i++){var X=x+i*8,Y=y+j*8,z=hs((i+x)>>2,(j+y)>>1)*.62+hs(i*7+x,j*5+y)*.38,c=z<.36?m1:z>.7?m2:R[2],c2=z<.22?R[1]:c,ww=Math.min(7,x+w-X),hh=Math.min(7,y+h-Y);
   if(i+j&1){q(X,Y,ww,Math.min(3,hh),c);if(hh>4)q(X,Y+4,ww,Math.min(3,hh-4),c2);if(z>.7)q(X,Y,ww,1,R[3])}else{q(X,Y,Math.min(3,ww),hh,c2);if(ww>4)q(X+4,Y,Math.min(3,ww-4),hh,c);if(z>.7)q(X,Y,1,hh,R[3])}}},
 lamina:function(x,y,w,h,R){var ox=RP("#7a4a38");for(var i=0;i<w;i+=5){q(x+i,y,1,h,R[3]);q(x+i+1,y,2,h,R[2]);q(x+i+3,y,1,h,R[1]);q(x+i+4,y,1,h,mixI(R[1],R[2]))}
  var pa=ri(34,46);for(var k=0;k*pa<h+pa;k++){var Y=y+ri(8,14)+k*pa;
   if(Y<y+h){q(x,Y,w,1,R[0]);for(var X=x;X<x+w;X+=5){p(X,Y-1,R[4]);if((X-x)%15===0)p(X+1,Y-3,R[0])}
    /* óxido que baja de la junta, por canales */for(var u=0;u<w/26;u++){var cx=x+Math.floor(rd()*w/5)*5,n=ri(2,4);for(var t=0;t<n;t++){var l=ri(4,16);q(cx+t*5+1,Y+1,2,l,ox[2]);q(cx+t*5+3,Y+1,1,l+ri(1,4),ox[1])}}}
   /* hoja de acrílico amarillento */if(si(.4)){var ax2=x+Math.floor(rd()*Math.max(1,(w-25)/5))*5;for(var s=0;s<4;s++)luz(ax2+s*5,Y+1,3,pa-2,C("#c8b45a"),70)}}},
 teja:function(x,y,w,h,R){var my=y+Math.round(h*.46);q(x,y,w,h,R[1]);
  for(var i=0;i<w;i+=6){var of=(i/6&1)*3;for(var Y=y-of;Y<y+h;Y+=7){var sur=Y>=my,z=hs((i/6)>>1,Y>>4)*.5+hs(i,Y)*.5,c=z<.2?R[1]:z>.82?R[3]:R[2];q(x+i,Y,4,6,sur?(z>.82?R[2]:z<.3?R[1]:mixI(R[1],R[2])):c);q(x+i,Y,1,5,sur?R[2]:R[3]);q(x+i+3,Y,1,6,R[1]);q(x+i,Y+6,4,1,R[0]);q(x+i+4,Y,2,7,sur?R[0]:mixI(R[0],R[1]))}}
 
  /* cumbrera */q(x,my-3,w,1,R[0]);for(var X=x;X<x+w;X+=9){q(X,my-2,8,4,R[2]);q(X,my-2,8,1,R[4]);q(X+8,my-2,1,4,R[0]);q(X,my+1,8,1,R[1])}som(x,my+2,w,2,160)},
 loseta:function(x,y,w,h,R){var m1=mixI(R[1],R[2]),m2=mixI(R[2],R[3]);q(x,y,w,h,R[1]);for(var j=0;j*10<h;j++)for(var i=0;i*10<w;i++){var z=hs((i+x)>>1,(j+y)>>1)*.5+hs(i+x*3,j+y)*.5,X=x+i*10,Y=y+j*10,ww=Math.min(9,x+w-X),hh=Math.min(9,y+h-Y);q(X,Y,ww,hh,z<.3?m1:z>.76?m2:R[2]);q(X,Y,ww,1,m2);if((i+j)%2===0&&ww>6&&hh>6)q(X+3,Y+3,3,3,m1)}},
 placas:function(x,y,w,h,R){var m1=mixI(R[1],R[2]);q(x,y,w,h,R[2]);for(var j=0;j*22<h;j++)for(var i=0;i*34<w;i++){var X=x+i*34,Y=y+j*22,z=hs(i+x,j+y);if(z<.35)q(X,Y,Math.min(34,x+w-X),Math.min(22,y+h-Y),m1);q(X,Y,Math.min(34,x+w-X),1,R[1]);q(X,Y+1,Math.min(34,x+w-X),1,R[3]);q(X,Y,1,Math.min(22,y+h-Y),R[1]);if(X+4<x+w){p(X+3,Y+4,R[0]);p(X+3,Y+18,R[0])}if(z>.8&&X+30<x+w&&Y+18<y+h){q(X+8,Y+6,18,10,R[0]);for(var k=0;k<5;k++)q(X+9,Y+7+k*2,16,1,R[1])}}}};
var PCOL={imper:["#8c4238","#94503c","#7d3a40","#8f8a96","#5f7a6c"],concreto:["#6d6878","#77706f","#625f74"],petatillo:["#935440","#8a5a48","#9a6248"],lamina:["#707a88","#7a7680","#5e7480"],teja:["#a0523a","#964a3c"],loseta:["#93543f","#6f7a80","#8c6a58"],placas:["#4a5068","#525470"]};

/* ================= OBJETOS DE AZOTEA (piezas) ================= */
function sTinaco(v){return spr("tin"+v,20,31,function(){var P=[["#2c2b3a","#3a3a4c","#56566e","#7c7c98","#1c1a28"],["#6e7486","#838a9c","#9aa2b2","#b4bcc8","#565a6e"],["#34507c","#40639a","#5a80b8","#86a8d4","#273a5e"]][v%3].map(C),k=C("#5e5a68"),k2=C("#7d7886"),k3=C("#433f50");
 q(7,1,6,1,P[1]);q(6,2,8,1,P[2]);q(6,3,8,1,P[0]);q(5,4,10,1,P[1]);q(4,5,12,1,P[1]);q(3,6,14,1,P[1]);q(2,7,16,15,P[0]);q(3,22,14,1,P[4]);
 q(4,6,5,1,P[2]);q(3,7,3,15,P[1]);q(4,8,1,13,P[2]);q(4,8,1,4,P[3]);q(13,7,3,15,P[4]);q(16,7,2,15,P[4]);
 [10,15,20].forEach(function(y){q(2,y,16,1,P[4]);q(2,y-1,13,1,P[1]);p(4,y-1,P[3])});
 /* base de tabique con losa */q(1,23,18,2,k2);q(1,25,18,1,k3);q(2,26,4,4,k);q(8,26,4,4,k);q(14,26,4,4,k);q(6,26,2,4,INK);q(12,26,2,4,INK);q(5,26,1,4,k3);q(11,26,1,4,k3);q(17,26,1,4,k3)})}
function sGas(v){return spr("gas"+v,36,21,function(){var P=(v?["#6a6a80","#8c8c9e","#a9a8b4","#c4c2ca","#4c4a60"]:["#7a5a58","#a3948c","#bdb2a4","#d2cabc","#5a4450"]).map(C),f=C("#4a4658"),x=C("#8c3a3a");
 q(15,1,6,3,f);q(16,0,4,1,P[3]);
 q(5,3,26,1,P[2]);q(3,4,30,1,P[3]);q(2,5,32,2,P[3]);q(1,7,34,5,P[2]);q(2,12,32,2,P[1]);q(3,14,30,1,P[0]);q(5,15,26,1,P[4]);
 q(6,5,12,1,C("#e2dccc"));q(31,6,3,7,P[1]);q(33,8,2,4,P[0]);q(1,7,1,4,P[3]);
 q(11,4,1,11,P[1]);q(25,4,1,11,P[1]);tx("GAS",13,8,x);q(28,13,1,3,C("#7a4a38"));
 q(6,15,4,5,f);q(26,15,4,5,f);q(6,15,1,5,P[0]);q(26,15,1,5,P[0]);q(5,19,6,1,f);q(25,19,6,1,f)})}
function sVarilla(v){return spr("var"+v,12,25,function(){var o=C("#8a5140"),o2=C("#5e3840"),k=RP("#7b7684"),i;var L=[[2,3],[4,6],[7,4],[9,7]];for(i=0;i<4;i++){var a=L[(i+v)%4];q(L[i][0],a[1]-2+(v%2),1,16-a[1]+2,i<2?o:o2)}p(1,1+v%2+1,o);p(10,5,o2);
 q(1,9,10,1,o2);q(1,13,10,1,o2);
 if(v===2){/* envase en la punta */q(6,0,3,1,C("#5aa07a"));q(6,1,3,5,C("#3f8a68"));p(6,2,C("#a8dcb8"))}
 q(1,15,10,3,k[3]);q(1,15,10,1,k[4]);q(1,18,10,6,k[1]);q(1,18,3,6,k[2]);q(3,16,1,1,k[0]);q(8,16,1,1,k[0]);q(5,20,3,1,k[0])})}
function sLavadero(){return spr("lava",26,22,function(){var k=RP("#8a8690"),a=RP("#3f8a94");q(1,3,24,6,k[3]);q(1,3,24,1,k[4]);q(2,4,10,4,a[2]);q(2,4,10,1,a[1]);q(4,5,4,1,a[3]);for(var i=0;i<5;i++)q(14,4+i,10,1,i%2?k[2]:k[1]);q(13,3,1,6,k[2]);q(1,9,24,3,k[2]);q(1,12,24,1,k[1]);q(3,13,6,8,k[1]);q(3,13,2,8,k[2]);q(17,13,6,8,k[1]);q(17,13,2,8,k[2]);q(9,13,8,8,C("#2a2436"));
 /* cubeta y jabón */q(10,15,6,6,C("#b0483c"));q(10,15,2,6,C("#d06a50"));q(10,14,6,1,C("#e09a7a"));q(20,2,3,2,C("#c86aa0"));q(7,0,1,4,C("#7c7c98"));q(7,0,3,1,C("#7c7c98"))})}
function sMaceta(v){return spr("mac"+v,14,20,function(){var L=["#b0503c","#4a6aa0","#b8b0a8","#a8803a","#5a8a62","#a04468"][v%6],R=RP(L),h=RP(["#3f8a52","#4f8f4a","#3a7a5c"][v%3]),f=[C("#d8506a"),C("#d880b8"),C("#e0a83c")][v%3];
 var t=v%5;if(t===0){/* geranio */ell(6.5,6,5,4,h[1]);ell(5,5,3,2.4,h[2]);q(3,3,3,1,h[3]);q(3,6,2,2,f);q(7,3,2,2,f);q(9,7,2,2,f);p(3,6,C("#f0a0a0"));p(7,3,C("#f0a0a0"))}
 else if(t===1){/* sábila */lin(6,11,2,4,h[2]);lin(7,11,11,4,h[1]);lin(6,11,6,2,h[3]);lin(7,11,7,2,h[2]);lin(5,11,4,3,h[2]);lin(8,11,9,3,h[2]);lin(5,11,1,7,h[1]);lin(8,11,12,7,h[1])}
 else if(t===2){/* nopal */ell(6.5,8,3,3.6,h[2]);ell(3.5,4,2.2,2.6,h[2]);ell(9.5,3.5,2.2,2.6,h[1]);q(5,6,1,4,h[3]);q(3,3,1,2,h[3]);p(3,1,f);p(9,1,f);p(11,3,f);p(7,8,h[0]);p(9,4,h[0])}
 else if(t===3){/* helecho que cuelga */ell(6.5,6,5,3.6,h[2]);q(2,8,2,5,h[1]);q(10,8,2,6,h[1]);q(4,4,4,1,h[3]);q(6,9,2,4,h[1]);q(8,5,3,2,h[1])}
 else{/* chile / limoncito */ell(6.5,5,4,4,h[1]);ell(5.5,4,2.6,2.4,h[2]);q(4,2,2,1,h[3]);q(8,6,1,2,C("#e0a83c"));q(4,7,1,2,C("#d8503c"));q(6,8,2,4,C("#6a4a3a"))}
 q(3,11,8,1,R[4]);q(3,12,8,2,R[3]);q(3,14,8,5,R[2]);q(9,12,2,7,R[1]);q(3,18,8,1,R[1]);if(v%2)q(4,15,4,2,C("#d8cfc0"))},0)}
function sDomo(v){return spr("domo"+v,18,14,function(){var L=[["#3c5a78","#5a86a4","#88b4c4","#2a3c5a"],["#c07a34","#e8a840","#f0c868","#7a4a34"]][v].map(C),k=RP("#8d8894");q(1,1,16,9,k[3]);q(1,1,16,1,k[4]);q(1,10,16,3,k[1]);q(1,10,16,1,k[2]);q(2,2,14,7,L[0]);for(var i=0;i<3;i++){q(3+i*5,3,3,2,L[2]);q(3+i*5,6,3,2,L[1]);q(3+i*5,3,1,2,v?L[2]:L[2]);p(5+i*5,7,L[3])}q(2,5,14,1,k[1]);q(6,2,1,7,k[1]);q(11,2,1,7,k[1])})}
function aAire(x,y,k){var R=RP("#9a98a8");q(x+1,y+1,20,18,INK);q(x,y+1,22,16,INK);q(x+1,y,20,1,INK);q(x+1,y+1,20,9,R[3]);q(x+1,y+1,20,1,R[4]);q(x+1,y+10,20,6,R[2]);q(x+1,y+16,20,1,R[0]);q(x+18,y+10,3,6,R[1]);for(var i=0;i<4;i++)q(x+3+i*4,y+11,3,4,R[1]);
 ell(x+10.5,y+5,7,3.4,C("#2c2a3c"));var D=[[-5,0,11,1],[-3,-2,3,2,1,1,3,1],[0,-3,1,7],[1,-2,3,1,-3,1,3,2]][k%4];for(var j=0;j<D.length;j+=4)q(x+10+D[j],y+5+D[j+1],D[j+2],D[j+3],R[1]);q(x+10,y+4,2,2,R[3])}
function sAntena(v){return spr("ant"+v,22,34,function(){var a=C("#8f93a8"),b=C("#5e6078"),r=C("#b8bccc");if(v){/* parabólica */var R=RP("#a8a4b0");ell(9,9,8,7.4,R[2]);ell(8,8,6.4,5.8,R[3]);ell(10,10,5,4.6,R[1]);ell(10.5,10.5,3.4,3,R[2]);lin(9,9,15,4,b);q(14,3,3,3,b);q(10,17,3,14,b);q(10,17,1,14,a);q(7,31,9,2,b);q(7,31,9,1,a)}
 else{q(10,2,2,30,b);q(10,2,1,30,a);q(2,4,18,1,a);q(4,8,14,1,a);q(5,12,12,1,a);p(2,3,r);p(19,3,r);p(4,7,r);p(17,7,r);q(7,31,8,2,b);q(7,31,8,1,a);q(11,3,1,1,C("#c84a4a"))}})}
function sPalomar(){return spr("palo",34,34,function(){var w=RP("#8a6248"),t=RP("#6a7484"),i,j;q(3,9,28,20,w[2]);for(i=0;i<28;i+=5)q(3+i,9,1,20,w[1]);q(27,9,4,20,w[1]);q(3,9,28,1,w[0]);
 for(j=0;j<2;j++)for(i=0;i<4;i++){q(5+i*6,12+j*9,4,5,INK);q(6+i*6,11+j*9,2,1,INK);q(4+i*6,17+j*9,6,1,w[3])}
 for(i=0;i<34;i+=4){q(i,3,1,6,t[3]);q(i+1,3,2,6,t[2]);q(i+3,3,1,6,t[1])}q(0,2,34,1,t[4]);q(0,9,34,1,t[0]);q(20,4,5,5,C("#7a4a38"));
 q(5,29,3,4,w[1]);q(26,29,3,4,w[1]);q(8,31,18,1,w[0])})}
function sPaloma(v,f){return spr("pal"+v+f,9,8,function(){var c=RP(["#8a8ea4","#c4c0c8","#6a5a6e"][v]);if(f){mp(1,1,["...a...","..aab..",".aabbb.","baabb..","..k...."],{a:c[3],b:c[2],k:C("#c86a5a")})}else mp(1,1,[".aa....",".kab...","oaabbb.","..abbb.","...k..."],{a:c[3],b:c[2],k:C("#c86a5a"),o:C("#e0a83c")})})}
function sTabiques(){return spr("tab",22,15,function(){var R=RP("#9a5a48");for(var j=0;j<3;j++)for(var i=0;i<3-(j===0?1:0);i++){var x=1+i*7-(j===0?-3:0),y=1+j*4;q(x,y,6,4,R[2]);q(x,y,6,1,R[3]);q(x,y+3,6,1,R[1])}q(1,13,20,1,R[0])})}
function sBulto(){return spr("bul",16,13,function(){var R=RP("#a09a94");q(2,1,12,5,R[3]);q(1,3,14,4,R[2]);q(1,7,14,5,R[2]);q(2,6,12,1,R[1]);q(1,11,14,1,R[1]);q(4,3,6,2,C("#5a7a9a"));q(4,8,6,2,C("#5a7a9a"))})}
function sLlantas(){return spr("lla",18,18,function(){var a=C("#2c2a38"),b=C("#45425a"),c=C("#1a1824");for(var j=2;j>=0;j--){var y=3+j*4;ell(8.5,y+3,7,3,c);ell(8.5,y+2,7,3,a);q(2,y+1,3,1,b);q(5,y,5,1,b)}ell(8.5,5,3.4,1.4,INK)})}
function sTambo(v){return spr("tam"+v,12,17,function(){var R=RP(["#3f6a8a","#9a4a40","#5a7a52"][v]);q(2,3,8,13,R[2]);q(2,3,2,13,R[3]);q(8,3,2,13,R[1]);ell(5.5,3,4,1.6,R[3]);ell(5.5,3,2.6,.8,v===0?C("#2c4a6a"):R[0]);q(2,8,8,1,R[1]);q(2,12,8,1,R[1]);q(4,13,2,3,C("#7a4a38"))})}
function sSilla(v,fl){return spr("sil"+v+(fl||0),11,14,function(){var R=RP(["#b84848","#b8b4b8","#3f7aa0","#c09a3c"][v%4]);var a=fl?1:0;q(1+a*6,1,2,8,R[2]);q(1,2,8,1,R[1]);q(1,1,8,6,R[2]);q(2,3,6,1,R[1]);q(2,5,6,1,R[1]);q(1,1,8,1,R[4]);q(1,7,9,2,R[3]);q(1,9,1,4,R[1]);q(8,9,1,4,R[1]);q(3,9,1,3,R[0]);q(7,9,1,3,R[0])})}
function sMesa(){return spr("mesaq",22,16,function(){var R=RP("#b0a8a4"),r=C("#a8443c");q(1,4,20,6,R[3]);for(var i=0;i<20;i+=4)q(1+i,4+(i/4%2)*3,4,3,r);q(1,10,20,1,R[1]);q(3,11,1,4,INK);q(18,11,1,4,INK);q(5,2,3,4,C("#7a4a30"));q(5,1,3,1,C("#c8b8a8"));q(11,5,5,2,C("#d0c8c0"));q(12,4,3,1,C("#6aa04a"));q(17,2,2,4,C("#3f8a68"))})}
function sAsador(){return spr("asa",18,19,function(){var a=C("#2e2c3a"),b=C("#4a4860"),r=C("#e8602a"),o=C("#f0a030");q(1,3,16,2,b);q(2,3,14,1,C("#6a6880"));q(3,4,3,1,C("#9a4a34"));q(7,4,2,1,C("#c87848"));q(11,4,4,1,C("#8a3c30"));q(2,5,14,1,r);q(4,5,3,1,o);q(10,5,3,1,o);q(1,6,16,3,a);q(2,9,14,2,a);q(4,11,10,1,a);q(2,6,4,1,b);q(3,12,1,6,b);q(14,12,1,6,b);q(5,12,1,4,a);q(12,12,1,4,a)})}
function sHielera(){return spr("hie",14,12,function(){var R=RP("#4a7aa8");q(1,1,12,3,C("#c4c0c8"));q(1,1,12,1,C("#dcd8dc"));q(1,4,12,7,R[2]);q(1,4,2,7,R[3]);q(11,4,2,7,R[1]);q(5,6,4,2,C("#c4c0c8"))})}
function sPorteria(){return spr("por",18,14,function(){var a=C("#b8b4c0"),b=C("#7a7688");q(1,1,16,1,a);q(1,1,1,12,a);q(16,1,1,12,a);for(var y=3;y<12;y+=2)for(var x=2+(y>>1&1);x<16;x+=2)p(x,y,b);q(2,12,14,1,b)},1)}
function sEscalera(h){return spr("esc"+h,9,h,function(){var a=RP("#9a7048");q(1,1,2,h-2,a[3]);q(6,1,2,h-2,a[2]);for(var y=3;y<h-2;y+=4){q(3,y,3,1,a[3]);q(3,y+1,3,1,a[0])}q(2,1,1,h-2,a[1]);q(7,1,1,h-2,a[1])})}
function sGato(v,k){return spr("gat"+v+k,13,13,function(){var c=RP(["#4a4458","#c08a50","#b4b0b4"][v]),n=C("#161020");mp(3,1,["a..a....","aaaa....","anan....","aaaab...",".aaabb..",".aaaabb.","..aaabb.","..aaaab.","..acaab.","..a.aab."],{a:c[2],b:c[1],c:c[0],n:v===0?C("#e8d050"):n});q(9,10,1,1,c[1]);var t=[[10,9,11,8,11,6],[10,9,11,8,11,7],[10,10,11,9,11,8]][k];q(t[0],t[1],1,2,c[1]);q(t[2],t[3],1,2,c[1]);p(t[4],t[5],c[1])})}
/* perro mestizo echado en la orilla; k = posición de la cola */
function sPerro(v,k){return spr("per"+v+k,22,15,function(){var L=[["#7a4a34","#a8703f","#c89058","#e0b888"],["#2a2634","#403a4c","#5c5468","#c8a070"],["#8a7a74","#b4a498","#d0c4b4","#6a4a3c"]][v].map(C),n=C("#161020");
 mp(1,1,["..a..a.......","..aa.ab......","..bbbbb......",".cbkbbb......","nccbbbb......",".cccbbbbbbbb.","..rrrbbbbbbbb","...cbbbbbbbbb","...cbbbbbbbbb","..ccbabbbbaab","..cc.a.cccaa."],{a:L[0],b:L[1],c:L[3],k:n,n:n,r:C("#c8483c")});
 var t=[[14,9,16,7,17,5],[14,9,16,8,18,7],[14,9,17,9,19,9],[14,9,16,8,18,7]][k];q(14,8,2,2,L[1]);q(t[2]-1,t[3],2,2,L[1]);q(t[4]-1,t[5],2,2,L[0]);q(13,7,2,3,L[1])})}
function sCasita(){return spr("cas",22,20,function(){var w=RP("#9a6a44"),t=RP("#a84a40");q(3,9,16,10,w[2]);for(var i=0;i<4;i++)q(3,11+i*3,16,1,w[1]);q(16,9,3,10,w[1]);for(var j=0;j<8;j++){q(10-j-1,1+j,2*j+3,1,t[j<2?3:2]);p(10-j-1,1+j,t[4]);q(11+j,1+j,2,1,t[1])}q(2,9,19,1,t[0]);q(7,11,8,8,INK);q(8,10,6,1,INK);tx("T",10,4,C("#e8d8b8"))})}
function sSolar(){return spr("sol",30,26,function(){var t=RP("#9a98a8");q(2,1,26,6,t[2]);q(2,1,26,1,t[4]);q(2,2,26,2,t[3]);q(2,6,26,1,t[0]);q(1,2,1,4,t[1]);q(28,2,1,4,t[1]);for(var i=0;i<9;i++){q(3+i*3,7,2,15,C("#2c3a5e"));q(3+i*3,7,1,15,C("#4a68a0"));q(3+i*3,9,1,4,C("#8ab0d8"))}q(2,22,26,2,t[1]);q(3,24,2,1,t[0]);q(25,24,2,1,t[0])})}
function sChimenea(){return spr("chi",12,24,function(){var t=RP("#8a8898");q(1,2,10,1,t[3]);q(2,1,8,1,t[4]);q(3,0,6,1,t[3]);q(1,3,10,1,t[0]);q(4,4,4,3,INK);q(3,6,6,17,t[2]);q(3,6,2,17,t[3]);q(8,6,1,17,t[1]);q(3,12,6,1,t[0]);q(3,11,6,1,t[4]);q(5,17,2,5,C("#7a4a38"));q(2,22,8,1,t[1])})}
function sBici(){return spr("bic",26,17,function(){var r=C("#2c2a38"),m=C("#6a687c"),c=C("#b84a5a");function rue(x){ell(x,11,5,5,r);ell(x,11,3.6,3.6,m)}[6,19].forEach(function(x){for(var a=0;a<20;a++){var t=a/20*6.283;p(Math.round(x+Math.cos(t)*4.6),Math.round(11+Math.sin(t)*4.6),C("#4a485e"))}p(x,11,C("#b8b4c0"))});lin(6,11,10,5,c);lin(10,5,17,5,c);lin(17,5,19,11,c);lin(10,5,12,11,c);lin(12,11,17,5,c);lin(6,11,12,11,c);q(8,3,4,1,INK);q(16,2,4,1,m);q(17,3,1,2,m)},0)}
function sHuacal(v){return spr("hua"+v,14,11,function(){var w=RP("#a87a4c"),f=[C("#c84a3c"),C("#d8903a"),C("#6a9a48"),C("#d8b040")][v%4],f2=[C("#e08060"),C("#ecb868"),C("#98c070"),C("#ecd080")][v%4];for(var i=0;i<4;i++){q(2+i*3,1+(i&1),2,3,f);p(2+i*3,1+(i&1),f2)}q(1,4,12,6,w[1]);q(1,4,12,2,w[3]);q(1,7,12,2,w[2]);q(1,4,1,6,w[2]);q(12,4,1,6,w[1]);q(6,4,1,6,w[1])})}
/* ropa tendida: se dibuja por renglones que se corren con el viento */
var TELA=["#b8b0b4","#8a5a7a","#5a7a9a","#b88a50","#7a9a72","#a85a50","#c0a898","#6a5a90"];
function prenda(t,x,y,c,k,fa){var R=RP(c),F;if(t===0){/* sábana */for(var j=0;j<13;j++){var d=Math.round(Math.sin(k*1.571+j*.42+fa)*(j/13)*1.7);q(x+d,y+j,14,1,j===12?R[1]:R[2]);q(x+d+1,y+j,3,1,R[3]);q(x+d+8,y+j,2,1,R[1]);if(j%4===2&&fa>1)q(x+d,y+j,14,1,R[1])}return}
 F=t===1?["aa....bb","aaaccbbb","ab.aab.b","..aaab..","..aaab..","..aaab..","..bbbb.."]:t===2?["aaaab","aaaab","aa.ab","aa.ab","aa.ab","ab.bb","ab.bb"]:t===3?["aabaab","ccbccb","aabaab","aabaab","ccbccb","bbbbbb"]:["aa.aa","aa.aa","ab.ab"];
 for(var i=0;i<F.length;i++){var e=Math.round(Math.sin(k*1.571+i*.5+fa)*(i/F.length)*1.4);mp(x+e,y+i,[F[i]],{a:R[2],b:R[1],c:R[3]})}}
var PW=[14,8,5,6,5];
/* ================= ESCENAS DE AZOTEA =================
   Cada una dice cuánto mide y sabe pintar su sombra y sus piezas. pg:1 = va pegada al muro del norte. */
function tubo(x0,y0,x1,y1){/* tubería en escuadra sobre el piso */var a=C("#8f8a98"),b=C("#5a5668");x0|=0;y0|=0;x1|=0;y1|=0;var l=Math.min(x0,x1),n=Math.abs(x1-x0);som(l+1,y1+2,n+1,1,170);q(x0,Math.min(y0,y1),2,Math.abs(y1-y0)+2,a);q(x0+1,Math.min(y0,y1),1,Math.abs(y1-y0)+1,b);q(l,y1,n+2,1,a);q(l,y1+1,n+2,1,b);for(var i=10;i<n-4;i+=22)q(l+i,y1-1,2,4,b);q(x0-1,y1-1,4,4,b);q(x0-1,y1-1,3,2,a)}
/* cuarto de azotea: techo propio, frente con puerta, foco y ventana que se prende */
function cuarto(x,y,w,d,f,L,te,bo){var R=RP(L),k=RP("#8d8894"),i;caeS(x,y+f,w,d,11,6,140);q(x-1,y-1,w+2,d+f+2,INK);
 if(te==="lamina"){clip(x,y,w,d);PISO.lamina(x,y,w,d+20,RP("#74808c"));noclip();q(x,y,w,1,C("#b8c0c8"));q(x,y+d-1,w,1,C("#4a4e60"));/* piedra y llanta para que no vuele */q(x+w-12,y+3,6,4,C("#5a5668"));q(x+w-12,y+3,5,2,C("#7d7886"));ell(x+8,y+d-6,4,2.4,C("#2c2a38"));ell(x+8,y+d-6,2,1,C("#5a5e70"))}
 else{q(x,y,w,d,k[3]);q(x,y,w,1,k[4]);q(x+2,y+2,w-4,d-3,k[2]);q(x+2,y+2,w-4,1,k[1]);q(x+2,y+2,1,d-3,k[1]);if(d>12){var de0=ri(0,3);if(de0===0){q(x+w-14,y+5,7,4,k[1]);grieta(x+6,y+5,8,k[0])}else if(de0===1){for(i=x+8;i<x+w-6;i+=10)q(i,y+3,1,d-4,k[1]);q(x+3,y+3+(d>>1),w-6,1,k[1])}else if(de0===2){q(x+5,y+6,12,6,C("#3f6a94"));q(x+5,y+6,12,1,C("#6a94b8"));p(x+5,y+12,C("#5a5668"));p(x+16,y+12,C("#5a5668"));q(x+20,y+8,5,3,C("#94584a"))}else mancha(x+(w>>1),y+(d>>1),9,4,205)}}
 var fy=y+d;q(x,fy,w,f,R[2]);q(x,fy,w,1,R[4]);q(x,fy+1,w,1,R[0]);q(x,fy+2,1,f-2,R[3]);q(x+w-1,fy+1,1,f-1,R[0]);q(x,fy+f-4,w,4,R[1]);
 /* puerta a un lado u otro; del otro lado ventana y, si cabe, boiler, maceta o tendedero de pared */
 var dd=si(.5),px=dd?x+4:x+w-14,py=fy+4,extra=w>42?de(["boi","mac","rop","cai","cai"]):null;
 if(extra==="cai"||si(.25))caido(dd?x+w-ri(4,10):x+ri(4,10),fy+f-ri(4,8),ri(3,6),ri(1,3),RP("#94584a"),R);
 q(px-1,py-1,12,f-3,R[0]);var pu=RP(de(["#5a7a86","#8a5a48","#6a7a5a","#7a4a5a","#5f6a8a"]));q(px,py,10,f-4,pu[2]);q(px,py,1,f-4,pu[3]);q(px+9,py,1,f-4,pu[1]);if(si(.5)){q(px+2,py+2,6,4,pu[1]);q(px+2,py+8,6,5,pu[1])}else{q(px+2,py+2,6,3,HI);q(px+2,py+3,6,1,C("#c8843c"));for(i=py+7;i<py+f-6;i+=2)q(px+1,i,8,1,pu[1])}p(dd?px+8:px+1,py+7,C("#d8b060"));
 var lib=w-20-(extra&&extra!=="cai"?12:0),vw=Math.min(12,lib-4),vx=dd?x+19:x+w-19-vw;if(vw>=6){var enc=si(.55),tv=de(["calido","calido","ambar","rosa","cian"]),rj=ri(0,2);mueve(vx-1,fy+4,vw+2,10,2,2,1,ri(16,40),rd()*40,function(k){q(vx-1,fy+4,vw+2,10,R[3]);vidrio(vx,fy+5,vw,8,(k?!enc:enc)?tv:"off",0);reja(vx,fy+5,vw,8,rj)});q(vx-1,fy+13,vw+2,1,R[4]);q(vx-1,fy+14,vw+2,1,R[0])}
 var ex=dd?x+w-11:x+3,by=fy+f-1;if(extra==="boi"){q(ex,by-16,8,15,INK);q(ex+1,by-15,6,13,C("#8c8898"));q(ex+1,by-15,2,13,C("#b0acb8"));q(ex+3,by-4,2,1,C("#4aa8e8"));q(ex+3,by-19,2,4,C("#6c687a"))}else if(extra==="mac")pon(sMaceta(ri(0,29)),ex-3,by-17);else if(extra==="rop"){cable(ex-2,fy+4,ex+9,fy+4,1,C("#b8b0b8"));for(i=0;i<3;i++){var c0r=RP(de(TELA)),hh=ri(4,7);q(ex-1+i*4,fy+5,3,hh,c0r[2]);q(ex-1+i*4,fy+5,1,hh,c0r[3])}}
 mueve(px+2,fy+1,6,4,2,3,1,ri(6,14),rd()*12,function(k){q(px+3,fy+2,4,1,HI);q(px+4,fy+3,2,1,C(k?"#6a5048":"#ffc648"))})}
function escena(t,iw,ih){var a,b,c,o={t:t,w:0,h:0};switch(t){
 case"cuarto":o.pg=1;a=Math.min(iw-8,ri(36,52));b=de(["losa","lamina"]);c=de(["#8a6a4a","#7a5a78","#56758a","#8a5a4a","#6f7c62"]);var tn=ih>58&&si(.55)&&b==="losa";o.w=a;o.h=(tn?54:40);o.fn=function(x,y){var Y=y+(tn?14:0);cuarto(x,Y,a,20,20,c,b);if(tn){caeS(x+a-21,Y+9,16,4,6,3,150);pon(sTinaco(0),x+a-24,Y-16)}};return o;
 case"tinacos":a=iw>70&&si(.6)?2:1;o.w=a*20+2;o.h=31;b=si(.72)?0:ri(1,2);o.pi=function(x,y,ix,iw){tubo(x+9,y+28,x+9<ix+iw/2?ix:ix+iw-2,y+34)};o.fn=function(x,y){caeS(x+1,y+25,a*20-2,5,14,8);for(var i=0;i<a;i++)pon(sTinaco(b),x+i*20,y);if(a>1){q(x+15,y+24,10,2,C("#8f8a98"))}};return o;
 case"tendido":a=Math.min(iw-6,ri(48,84));o.w=a;o.h=24;o.fn=function(x,y){tendedero(x,y,a)};return o;
 case"lavadero":o.pg=1;o.w=30;o.h=24;o.fn=function(x,y){caeS(x+1,y+14,24,8,7,4);mancha(x+15,y+25,11,3,196);pon(sLavadero(),x,y+1)};return o;
 case"gas":a=si(.5)?1:0;b=iw>62;o.w=36+(b?16:0);o.h=22;o.pi=function(x,y,ix,iw){tubo(x+18,y+15,x+18<ix+iw/2?ix:ix+iw-2,y+24)};o.fn=function(x,y){caeS(x+4,y+14,28,6,9,5);pon(sGas(a),x,y);if(b){caeS(x+40,y+16,8,4,6,4);pon(sTambo(1),x+39,y+4)}};return o;
 case"obra":a=iw>66?3:2;b=ih>56&&si(.5)?2:1;o.w=a*20+(iw>90?24:0);o.h=b*21+6;c=ri(0,2);o.fn=function(x,y){var i,j;for(j=0;j<b;j++)for(i=0;i<a;i++){caeS(x+i*20+1,y+j*21+17,10,7,6,3);pon(sVarilla((i+j*2+c)%3),x+i*20,y+j*21+1);/* murete de block a medio levantar */if(j===b-1&&i<a-1&&(i+c)%3!==1){var ky=y+j*21+16-(i&1)*3,kb=y+j*21+24,k=RP("#7f7b8c");som(x+i*20+12,kb,12,3,150);q(x+i*20+11,ky-1,10,kb-ky+2,INK);q(x+i*20+11,ky,10,kb-ky,k[2]);q(x+i*20+11,ky,10,2,k[4]);for(var u=ky+4;u<kb;u+=4)q(x+i*20+11,u,10,1,k[1]);q(x+i*20+15,ky+2,1,2,k[1])}}if(iw>90){caeS(x+a*20+1,y+o.h-11,20,9,5,3);pon(sTabiques(),x+a*20,y+o.h-16);if(b>1)pon(sBulto(),x+a*20+3,y+6)}};return o;
 case"jaula":a=Math.min(iw-8,ri(34,46));o.w=a;o.h=30;o.fn=function(x,y){jaula(x,y,a,30)};return o;
 case"asado":o.w=Math.min(iw-6,62);o.h=34;a=o.w>=56;o.fn=function(x,y){asado(x,y,o.w,a)};return o;
 case"perro":o.w=iw>58?48:24;o.h=20;a=ri(0,2);b=o.w>30;o.fn=function(x,y){caeS(x+2,y+12,16,7,7,4);pon(sCasita(),x,y);var X=b?x+24:x+1,Y=b?y+5:y+6;if(b)caeE(X+10,Y+13,9,2,160);if(b)mueve(X,Y,22,15,4,0,7,ri(0,20),0,function(k){pon(sPerro(a,k),X,Y)});q(x+(b?18:20),y+18,5,2,C("#8c4a5a"));q(x+(b?18:20),y+18,5,1,C("#b86a78"))};return o;
 case"huerto":a=Math.max(2,Math.min(6,Math.floor((iw-8)/14)));a=ri(Math.max(2,a-2),a);o.w=a*13;o.h=20;b=ri(0,20);o.fn=function(x,y){for(var i=0;i<a;i++){caeS(x+i*13+3,y+15,8,4,5,3);pon(sMaceta((b+i*7)%30),x+i*13,y)}};return o;
 case"domos":a=Math.max(2,Math.min(ri(3,5),Math.floor((iw-8)/22)));o.w=a*22-4;o.h=15;b=si(.5)?1:0;o.fn=function(x,y){for(var i=0;i<a;i++)(function(X,e){caeS(X+1,y+5,16,8,4,3);mueve(X,y,18,14,2,2,1,ri(18,50),rd()*50,function(k){pon(sDomo((k?!e:e)?1:0),X,y)})})(x+i*22,si(.5))};return o;
 case"clima":a=iw>86?ri(2,3):iw>60&&si(.6)?2:1;b=si(.6)&&iw>50;o.w=a*25-3+(b?14:0);o.h=b?26:20;o.fn=function(x,y){if(b)codo(x+a*25-6,y+5);for(var i=0;i<a;i++)(function(X){caeS(X+1,y+8,20,10,7,4);mueve(X,y,22,18,4,0,12,ri(0,9),0,function(k){aAire(X,y,k)})})(x+i*25)};return o;
 case"palomar":o.w=36;o.h=36;o.fn=function(x,y){caeS(x+3,y+22,28,11,10,5);pon(sPalomar(),x,y+2);for(var i=0;i<3;i++)(function(X,v,L){mueve(X,y-3,9,8,2,0,1.6,ri(0,9),0,function(k){pon(sPaloma(v,k),X,y-3,L)})})(x+3+i*10,i%3,i===1)};return o;
 case"cancha":o.pl=1;o.w=Math.min(iw-10,ri(80,112));o.h=Math.min(ih-10,46);o.fn=function(x,y){cancha(x,y,o.w,o.h)};return o;
 case"antena":o.w=iw>54?40:20;o.h=34;a=ri(0,1);o.fn=function(x,y){caeS(x+8,y+31,6,2,16,8,165);pon(sAntena(a),x,y);if(o.w>30){caeS(x+28,y+31,6,2,12,6,165);pon(sAntena(1-a),x+20,y)}};return o;
 case"solar":a=iw>72&&si(.5)?2:1;o.w=a*31;o.h=28;o.fn=function(x,y){for(var i=0;i<a;i++){caeS(x+i*31+2,y+10,26,15,6,4);pon(sSolar(),x+i*31,y)}};return o;
 case"humo":o.w=14;o.h=44;o.fn=function(x,y){caeS(x+2,y+38,8,4,14,7);pon(sChimenea(),x,y+20);mueve(x-4,y,20,22,8,0,6,ri(0,8),0,function(k){humo(x+6,y+20,k,C("#a8a4b4"),C("#7e7a90"))})};return o;
 case"cachi":o.w=Math.min(iw-6,58);o.h=22;a=ri(0,2);o.fn=function(x,y){caeS(x+1,y+13,14,7,6,3);pon(sLlantas(),x,y+3);if(o.w>44){caeS(x+22,y+18,20,3,8,3,165);pon(a?sBici():sTambo(0),x+20,y+4);if(!a)pon(sTambo(2),x+33,y+5)}if(o.w>52&&a)pon(sHuacal(a),x+46,y+10)};return o;
 case"dron":o.pl=1;o.w=Math.min(iw-8,56);o.h=Math.min(ih-6,40);o.fn=function(x,y){dron(x,y,o.w,o.h)};return o;
 case"pozo":o.pl=1;o.w=Math.min(iw-14,ri(46,66));o.h=ri(48,60);o.fn=function(x,y){pozo(x,y,o.w,o.h)};return o}
 return null}
function tendedero(x,y,a){var i,z=C("#8a8698"),z2=C("#585468"),n=0,X=x+7,L=[];caeS(x+2,y+20,2,2,6,3);caeS(x+a-4,y+20,2,2,6,3);
 while(X<x+a-14&&n<8){var t=de([0,0,1,2,3,4,1]);if(X+PW[t]>x+a-6)break;L.push([t,X,de(TELA),rd()*6]);X+=PW[t]+ri(1,4);n++}
 /* sombra de la ropa en el piso */L.forEach(function(e){som(e[1]+5,y+22,PW[e[0]],3,178)});
 [x+1,x+a-4].forEach(function(X){q(X-1,y+1,5,22,INK);q(X-2,y+2,7,3,INK);q(X,y+2,1,20,z);q(X+1,y+2,2,20,z2);q(X-1,y+3,5,1,z)});
 mueve(x+5,y+2,a-10,21,4,0,3.2,ri(0,12),0,function(k){cable(x+4,y+3,x+a-5,y+3,2,z);L.forEach(function(e){var yy=y+5;prenda(e[0],e[1],yy,e[2],k,e[3]);p(e[1]+1,yy-1,C("#d8b060"));p(e[1]+PW[e[0]]-2,yy-1,C("#d8b060"))})})}
function jaula(x,y,w,h){var a=C("#8f93a4"),b=C("#5c5f74"),i,j,R=RP("#6f6a7c");caeS(x,y+16,w,h-16,8,5);q(x,y,w,h,INK);q(x+1,y+1,w-2,13,R[1]);q(x+1,y+14,w-2,h-15,C("#352f48"));
 /* ropa adentro */for(i=x+4;i<x+w-9;i+=ri(7,10)){var c=RP(de(TELA));q(i,y+16,6,ri(7,10),c[1]);q(i,y+16,2,7,c[2])}
 for(j=y+15;j<y+h-1;j++)for(i=x+1;i<x+w-1;i++)if((i+j)%4===0||(i-j+400)%4===0)p(i,j,b);for(j=y+2;j<y+13;j++)for(i=x+1;i<x+w-1;i++)if((i+j)%4===0||(i-j+400)%4===0)p(i,j,C("#8a8698"));
 q(x+1,y+1,w-2,1,a);q(x+1,y+13,w-2,2,a);q(x+1,y+h-2,w-2,1,a);for(i=x+1;i<x+w-2;i+=Math.floor((w-3)/3)){q(i,y+1,1,h-2,a)}q(x+w-2,y+1,1,h-2,a);q(x+Math.floor(w/3)+4,y+22,2,3,C("#d8b060"))}
function asado(x,y,w,g){var i;if(g){/* serie de focos de poste a poste */q(x,y,3,32,INK);q(x+1,y+1,1,30,C("#8a6248"));q(x+w-3,y,3,32,INK);q(x+w-2,y+1,1,30,C("#8a6248"))}
 caeS(x+8,y+22,16,4,6,4);pon(sAsador(),x+6,y+10);caeE(x+36,y+30,11,3,165);pon(sSilla(ri(0,3),1),x+(g?48:44),y+15);pon(sMesa(),x+25,y+15);if(g)pon(sSilla(ri(0,3)),x+23,y+21);
 mueve(x+5,y-6,20,19,8,0,6,ri(0,8),0,function(k){humo(x+14,y+12,k,C("#b0aab4"),C("#847e94"))});
 if(g){cable(x+1,y+2,x+w-2,y+2,3,C("#2c2840"));for(i=1;i<8;i++){var X=x+1+Math.round((w-3)*i/8),t=i/8;p(X,Math.round(y+2+12*t*(1-t))+1,C(["#ffc23c","#ff7a4a","#5ad8e8"][i%3]));p(X,Math.round(y+2+12*t*(1-t))+2,C(["#e8a030","#d85a3a","#3aa8c0"][i%3]))}}
 foco(x+14,y+16,18,"#ff8a3a",.12)}
function humo(x,y,k,a,b){/* tres bocanadas que suben y se abren */for(var i=0;i<3;i++){var t=((k/8+i/3)%1),Y=Math.round(y-2-t*18),X=Math.round(x+Math.sin(t*5+i)*2+t*3),r=t<.2?1:t<.6?2:t<.85?3:1;if(t>.92)continue;ell(X,Y,r,r*.8,t<.55?a:b);if(r>2){q(X-1,Y+1,3,1,b)}}}
/* ducto que sale del aire, dobla y se mete al techo por su registro */
function codo(x,y){var R=RP("#7c7e90"),k=RP("#6c687a");caeS(x+8,y+14,14,6,5,3);q(x+6,y+12,17,9,INK);q(x+7,y+13,15,3,k[3]);q(x+7,y+16,15,4,k[2]);q(x+7,y+13,15,1,k[4]);q(x,y-1,20,8,INK);q(x+10,y+3,10,13,INK);q(x,y,19,2,R[4]);q(x,y+2,19,4,R[3]);q(x+11,y+5,8,10,R[2]);q(x+11,y+2,2,13,R[3]);q(x+17,y+2,2,13,R[1]);q(x+5,y,1,6,R[1]);q(x+11,y+7,8,1,R[1]);q(x+11,y+11,8,1,R[1])}
function cancha(x,y,w,h){var L=C("#c8c0b0"),v=mixI(C("#4a7a6a"),C("#3f6a62")),i;q(x,y,w,h,v);for(i=0;i<w;i+=16)q(x+i,y,8,h,C("#47756a"));q(x+3,y+3,w-6,1,L);q(x+3,y+h-4,w-6,1,L);q(x+3,y+3,1,h-6,L);q(x+w-4,y+3,1,h-6,L);q(x+(w>>1),y+3,1,h-6,L);
 var cx=x+(w>>1),cy=y+(h>>1);for(i=0;i<40;i++){var a=i/40*6.283;p(Math.round(cx+Math.cos(a)*9),Math.round(cy+Math.sin(a)*6),L)}
 [x+3,x+w-14].forEach(function(X,k){q(k?X:X+10,cy-8,1,16,L);q(X,cy-8,10,1,L);q(X,cy+7,10,1,L)});
 for(i=0;i<3;i++)q(x+ri(8,w-20),y+ri(6,h-10),ri(5,10),2,C("#5c8a78"));
 caeS(x+1,cy+4,5,3,5,3);caeS(x+w-8,cy+4,5,3,5,3);[x-1,x+w-8].forEach(function(X,k){var a=C("#c4c0c8"),b=C("#7a7688");q(X,cy-9,9,18,INK);q(X+1,cy-8,7,16,C("#3a5a58"));for(var j=cy-7;j<cy+7;j+=2)for(var u=X+1+(j>>1&1);u<X+8;u+=2)p(u,j,b);q(X+(k?0:7),cy-8,2,17,a);q(X+1,cy-8,7,1,a);q(X+1,cy+7,7,1,a)});
 ell(cx+16,cy+5,2,2,INK);ell(cx+16,cy+5,1,1,C("#d8d4d8"));caeS(cx+15,cy+7,3,1,3,1)}
function dron(x,y,w,h){var a=C("#c8a040"),k=RP("#4a4e66"),i,cx=x+(w>>1),cy=y+(h>>1);q(x-1,y-1,w+2,h+6,INK);q(x,y,w,h,k[2]);q(x,y,w,1,k[4]);q(x,y+h,w,4,k[0]);q(x,y+h,w,1,k[1]);for(i=0;i<w;i+=8)q(x+i,y+h+1,4,2,a);
 for(i=0;i<64;i++){var t=i/64*6.283;q(Math.round(cx+Math.cos(t)*(w*.36)),Math.round(cy+Math.sin(t)*(h*.38)),1,1,a);q(Math.round(cx+Math.cos(t)*(w*.36))-1,Math.round(cy+Math.sin(t)*(h*.38)),1,1,a)}
 q(cx-6,cy-6,3,12,C("#c8c4d0"));q(cx+4,cy-6,3,12,C("#c8c4d0"));q(cx-3,cy-1,7,3,C("#c8c4d0"));
 mueve(x+1,y+1,w-2,h-2,4,0,3,0,0,function(f){[[x+3,y+3],[x+w-5,y+3],[x+w-5,y+h-5],[x+3,y+h-5]].forEach(function(o,j){q(o[0],o[1],2,2,j===f?C("#ff5a4a"):C("#6a3a4a"))})})}
/* cubo de luz: patio hondo con ventanas encendidas adentro */
function pozo(x,y,w,h){var k=RP("#8d8894"),R=RP("#6a5a78"),i;q(x-1,y-1,w+2,h+2,INK);q(x,y,w,h,k[3]);q(x,y,w,1,k[4]);q(x+2,y+2,w-4,h-4,INK);var X=x+3,Y=y+3,W=w-6,Z=h-6;q(X,Y,W,26,R[1]);for(i=0;i*13<26;i++)q(X,Y+12+i*13,W,1,R[0]);
 for(var f=0;f<2;f++)for(i=0;i*13+12<W;i++)(function(a,b){var e=si(.5);mueve(a,b,9,8,2,2,1,ri(14,44),rd()*44,function(k){vidrio(a,b,9,8,(k?!e:e)?de(["calido","calido","rosa"]):"off",2)})})(X+4+i*13,Y+3+f*13);
 q(X,Y+26,W,Z-26,C("#3a3450"));for(i=0;i<W;i+=6)q(X+i,Y+26,1,Z-26,C("#2e2942"));som(X,Y,W,4,120);som(X,Y+4,4,Z-4,140);
 pon(sMaceta(3),X+2,Y+Z-20);pon(sMaceta(6),X+W-15,Y+Z-20);q(x,y+h-3,w,1,k[2]);q(x,y+h-2,w,2,k[3])}
/* anuncio visto por detrás */
function anuncio(x,y,w){var a=C("#5a5870"),b=C("#3c3a50"),c=C("#79758c"),i;caeS(x+4,y+24,w-8,3,8,4);for(i=x+6;i<x+w-6;i+=Math.floor((w-14)/2)){q(i-1,y+18,4,12,INK);q(i,y+18,2,11,a);lin(i+2,y+28,i+8,y+20,INK)}
 q(x-1,y-1,w+2,22,INK);var M1=RP("#6e5648"),M2=RP("#5c6478");/* hojas de triplay y lámina, cada una de su tono */for(i=0;i<w;i+=14){var z=hs(i+x,w)*3|0,r=z===0?M2:M1,n=Math.min(13,w-i);q(x+i,y,n,20,z===2?r[1]:r[2]);q(x+i,y,1,20,r[3]);if(z&&n>8){q(x+i+3,y+7,n-6,1,r[1]);q(x+i+5,y+15,n-8,1,r[1])}if(hs(i,x)<.3)q(x+i+3,y+2,5,3,C("#b8a88c"))}
 q(x,y+4,w,2,b);q(x,y+4,w,1,c);q(x,y+16,w,2,b);q(x,y+16,w,1,c);for(i=6;i<w-4;i+=Math.floor((w-14)/2)){q(x+i,y,2,20,a);q(x+i,y,1,20,c)}
 /* la luz del frente se asoma por arriba, y un cuervo de vigía */q(x+1,y-1,w-2,1,C("#ffb84a"));for(i=5;i<w-6;i+=16){q(x+i,y-4,4,3,INK);q(x+i+1,y-3,2,1,C("#ffe08a"))}foco(x+(w>>1),y-4,w*.4,"#ffb84a",.1);if(w>60)pon(sPaloma(2,0),x+w-20,y-9)}

/* ================= AZOTEA COMPLETA ================= */
var MAZO=["cuarto","cuarto","tinacos","tendido","gas","huerto","clima","domos","antena","perro","jaula","obra","palomar","asado","solar","cachi","lavadero","humo","cancha"];
var CABE={cuarto:[46,44],tinacos:[28,34],tendido:[50,26],gas:[42,28],huerto:[32,20],clima:[30,28],domos:[46,18],antena:[26,34],perro:[28,22],jaula:[42,32],obra:[46,30],palomar:[42,38],asado:[56,36],solar:[34,30],cachi:[28,24],lavadero:[34,26],humo:[24,44],cancha:[100,58],dron:[64,44],pozo:[60,64]};
/* lo mismo que tapa, pero solo para las ventanas del muro de atrás (de a hasta b): se marcan, no se quitan */
function tapaE(x,y,w,h,a,b){for(var i=a;i<b;i+=ZZ)if(VV[i+5]<x+w&&VV[i+5]+VV[i+3]>x&&VV[i+6]<y+h&&VV[i+6]+VV[i+4]>y)VV[i]=9}
/* sección: pretil, piso y escenas en x,y,w,h. o: mat, muro, cara (alto de la cara norte), vacio */
function seccion(x,y,w,h,o){var R=RP(o.muro),K=RP(o.tapa||"#85808e"),t=o.t||4,f=o.cara==null?6:o.cara,ix=x+t,iy=y+(o.sinN?0:t)+f,iw=w-2*t,ih=h-(o.sinN?0:t)-f-t,i,j;if(iw<6||ih<4){q(x,y,w,h,K[2]);return}
 clip(ix,iy,iw,ih);PISO[o.mat](ix,iy,iw,ih,RP(o.piso));if(o.vacio&&o.mat==="teja"&&iw>60){racimo(ix+ri(16,iw-16),iy+Math.round(ih*.74),ri(8,12),4,function(X,Y,W){q(X,Y,W,1,Y%4===0?C("#7a5644"):Y%4===1?C("#4a3034"):C("#1c1428"))})}
 /* humedad en racimos: junto a las esquinas por donde baja el agua */
 if(ih>26&&o.mat!=="teja"){var lado=si(.5)?ix+6:ix+iw-7,yb=iy+ih-6;mancha(lado,yb,ri(9,15),ri(4,6),200);mancha(lado+(lado<x+w/2?9:-9),yb-7,ri(5,9),3,218);if(iw*ih>9000)mancha(ix+ri(20,iw-20),iy+ri(18,ih-14),ri(9,16),ri(3,6),214);q(lado-3,yb-1,7,4,INK);for(i=0;i<3;i++)q(lado-2+i*2,yb,1,2,C("#6a6678"))}
 /* sombra del pretil hacia adentro */som(ix,iy,iw,o.cara>10?6:4,132);som(ix,iy+(o.cara>10?6:4),4,ih,150);noclip();
 /* cara interior del norte */
 if(!o.sinN){q(x,y,w,t,K[2]);q(x,y,w,1,K[3]);q(x,y+t-1,w,1,K[0])}
 var fy=y+(o.sinN?0:t),vi=VV.length;
 if(f>0){if(o.cara>10)carita(ix,fy,iw,f,o);else{if(o.ladrillo)ladr(ix,fy,iw,f,RP("#94584a"));else{q(ix,fy,iw,f,R[1]);q(ix,fy+f-2,iw,2,R[0]);if(iw>60){for(i=0;i<Math.floor(iw/90)+1;i++)caido(ix+ri(12,iw-12),fy+2,ri(5,9),2,RP("#94584a"),[R[0],R[0],R[1],R[2]])}}q(ix,fy,iw,1,R[0])}}
 /* laterales y frente */
 var y2=y+(o.sinN?0:0),hh=h;q(x,y2,t,hh,K[2]);q(x,y2,1,hh,K[3]);q(x+t-1,y2+t,1,hh-t,K[0]);q(x+w-t,y2,t,hh,K[2]);q(x+w-t,y2+t,1,hh-t,K[3]);q(x+w-1,y2,1,hh,K[0]);if(!o.sinN){q(x,y,w,1,K[3])}
 q(x,y+h-t,w,t,K[2]);q(x+1,y+h-t,w-2,1,K[3]);q(x+t,y+h-t-1,iw,1,K[1]);
 for(i=x+ri(12,24);i<x+w-6;i+=ri(18,30)){q(i,y+h-t+1,1,t-1,K[1]);if(!o.sinN)q(i+3,y+1,1,t-2,K[1])}for(j=y+ri(14,24);j<y+h-8;j+=ri(20,32)){q(x+1,j,t-2,1,K[1]);q(x+w-t+1,j+4,t-2,1,K[1])}
 if(o.vidrios)for(i=x+3;i<x+w-4;i+=ri(2,5)){var g=hs(i,y+h);p(i,y+h-t+1,C(g<.4?"#6ab08a":g<.75?"#9a6a40":"#a8c8c8"));if(g>.3)p(i,y+h-t,C(g<.6?"#8acaa0":"#c0dcd8"))}
 if(o.vacio||iw<24||ih<20)return;
 /* escenas en renglones: la primera fila se recarga en el muro norte */
 var Y=iy-(o.cara>10?0:9),fila=0,lim=iy+ih-3-(o.sur||0),lados=si(.5),G=[],hd=null;
 while(Y+16<lim&&fila<8){var disp=lim-Y,X=0,F=[],mxh=0,cap=iw-8,meta=cap*(.46+rd()*.3+(iw>170?.12:0));
  if(fila>0&&si(.22)&&disp<90){Y+=ri(18,30);fila++;continue}
  for(var n=0;n<5;n++){var lib=cap-X;if(lib<26||X>meta)break;var k=!fila&&!n&&!o.mazo&&lib>=52&&disp>=46&&si(.55)?"cuarto":o.arma&&o.arma.length?null:saca("azo"+(o.mazo?o.mazo.length:0),o.mazo||MAZO,function(k){var c=CABE[k];return c[0]<=lib&&c[1]<=disp&&!(k==="cancha"&&(n||fila===0&&disp<70))&&!(k==="cuarto"&&fila)&&!(k==="lavadero"&&fila)&&!F.some(function(e){return e.t===k})&&!G.some(function(e){return e[0].t===k})});if(!k)break;var e=escena(k,Math.min(lib,iw),disp);if(!e||e.h>disp||e.w>lib+4)break;e.X=X;F.push(e);X+=e.w+8;mxh=Math.max(mxh,e.h);if(k==="cancha")break}
  if(!F.length){Y+=14;fila++;continue}
  /* reparto: las piezas se juntan contra un muro y dejan libre el otro lado; las filas se alternan */var izq=(fila%2===0)===lados,so=iw-(X-8)-6,ga=ri(5,8),hu=F.length>1&&so>40&&(iw>170||si(.35))?1:0,xx=izq?ix+3+ri(0,Math.min(6,Math.max(0,so))):ix+3+Math.max(0,so-ri(0,Math.min(6,Math.max(0,so))));if(hu)xx=ix+3;
  F.forEach(function(e,i){var yy=e.pg&&fila===0?Y+(o.cara>10?2:3):Y+mxh-e.h-(fila===0?0:ri(0,Math.min(5,mxh-e.h)));if(fila===0&&!e.pg)yy=Math.max(yy,iy+3-Math.min(14,e.h-14));if(e.pl)yy=Math.max(yy,iy+5);if(yy+e.h>lim)yy=lim-e.h;G.push([e,xx,yy]);xx+=e.w+ga+(hu&&i===(F.length>>1)-1?so-10:0)});
  Y+=mxh+ri(8,16);fila++}
 var v0=VV.length;/* piso: tuberías primero, luego de atrás hacia adelante */clip(ix,y,iw,h-t);
 G.forEach(function(a){if(a[0].pi)a[0].pi(a[1],a[2],ix,iw)});G.sort(function(a,b){return a[2]+a[0].h-b[2]-b[0].h});noclip();G.forEach(function(a){var X=Math.max(x+1,Math.min(x+w-a[0].w-1,a[1])),yy=Math.max(0,a[2]);if(v0>vi)tapaE(X-1,yy-1,a[0].w+2,a[0].h+2,vi,v0);a[0].fn(X,yy)});
 /* gato de barda */if(o.gato){var gx=x+ri(8,w-22),gv=ri(0,2),gyy=y+h-t-9;mueve(gx,gyy,13,13,3,1,2.4,ri(0,9),0,function(k){pon(sGato(gv,k),gx,gyy)})}}
/* muro del cuerpo de atrás, que es más alto: ventanas, puerta y cables mirando a la azotea de adelante */
function carita(x,y,w,f,o){var R=RP(o.atras||o.muro),i;q(x,y,w,f,R[2]);q(x,y,w,1,R[4]);q(x,y+1,w,2,R[0]);q(x,y+f-4,w,4,R[1]);caido(x+ri(10,w-10),y+f-6,ri(5,9),3,RP("#94584a"),R);
 var n=Math.max(1,Math.floor((w-14)/24)),pa=(w-n*24)/2|0,pd=ri(0,n-1);for(i=0;i<n;i++)(function(X,k){if(k===pd){var P=RP(de(["#5a7a86","#8a5a48","#4f7a6a"]));q(X+5,y+4,12,f-4,R[0]);q(X+6,y+5,10,f-5,P[2]);q(X+6,y+5,1,f-5,P[3]);q(X+8,y+7,6,3,P[1]);q(X+8,y+12,6,f-14,P[1]);p(X+14,y+12,C("#d8b060"));q(X+4,y+f-1,14,1,R[4]);return}
  if(hs(X,y)<.18)return;var e=si(.5),c=de(["calido","calido","ambar","rosa","cian"]);escurre(X+6,y+15,11,6,214);mueve(X+5,y+4,13,11,2,2,1,ri(14,46),rd()*46,function(k){q(X+5,y+4,13,11,R[4]);vidrio(X+6,y+5,11,9,(k?!e:e)?c:"off",3);if(k===0||1)reja(X+6,y+5,11,9,hs(X,7)*3|0)});q(X+4,y+15,15,1,R[4])})(x+pa+i*24,i);
 cable(x,y+3,x+w,y+3,2,C("#2a2440"));if(w>70&&si(.45)){var ex=x+(si(.5)?2:w-12);caeS(ex+2,y+f+4,6,2,5,3);pon(sEscalera(f+4),ex,y+3)}}
/* ================= PIEZAS DE FACHADA ================= */
var LUZV={calido:["#8a4c2e","#d08434","#f5b546","#ffd676"],ambar:["#7a3a2c","#b8602e","#de8636","#f0a848"],rosa:["#5a2a58","#a03e7c","#dc5c9c","#f48cba"],cian:["#1e4a70","#2c80a8","#48b8d8","#86dcec"],verde:["#24503c","#3c8454","#6cb85c","#a4dc7c"],tele:["#1c2a5c","#2c4c98","#4a80d8","#86b8f4"]},LV={};
for(var kk in LUZV)LV[kk]=LUZV[kk].map(C);
var VO=["#1e1b33","#2a2844","#3a3958","#4c4c6e"].map(C),HI=C("#17132a"),HI2=C("#3d3a58");
/* vidrio con interior: tres planos de luz, cortina, lámpara, planta o alguien */
function vidrio(x,y,w,h,t,m){var z=hs(x*3,y+7),i;
 if(t==="off"){q(x,y,w,h,VO[1]);q(x,y,w,2,VO[0]);q(x,y,1,h,VO[0]);var d=w>>1;for(i=0;i<Math.min(3,w>>2);i++)for(var j=2;j<h-1;j++){var X=x+d+i+((h-j)>>1)-2;if(X>x&&X<x+w)p(X,y+j,VO[2])}if(z>.6){q(x+1,y+1,2,h-1,VO[2]);q(x+w-2,y+1,2,h-1,VO[2]);q(x+1,y+h-3,3,2,VO[2])}}
 else{var L=LV[t]||LV.calido;q(x,y,w,h,L[2]);q(x,y,w,2,L[1]);q(x,y+h-2,w,2,L[1]);if(w>5)q(x+(w>>1)-1,y+2,Math.max(2,w>>2),2,L[3]);
  if(z<.34){var cu=t==="calido"?L[1]:L[1];q(x,y,Math.max(2,w>>2),h,cu);q(x+w-Math.max(2,w>>2),y,Math.max(2,w>>2),h,cu);q(x+Math.max(2,w>>2)-1,y+1,1,h-2,L[0]);q(x+w-Math.max(2,w>>2),y+1,1,h-2,L[0])}
  else if(z<.52&&w>7){/* alguien junto a la ventana */var gx=x+(w>>1)+(z<.43?-3:1);q(gx,y+h-6,3,3,L[0]);q(gx-1,y+h-3,5,3,L[0])}
  else if(z<.68){/* planta */q(x+w-4,y+h-3,3,3,L[0]);q(x+w-5,y+h-5,2,2,L[0]);q(x+w-3,y+h-6,2,3,L[0])}
  else if(z<.84){/* persiana */for(i=y+2;i<y+h-2;i+=2)q(x,i,w,1,L[1])}
  else if(w>7){/* lámpara */q(x+(w>>1),y,1,3,L[0]);q(x+(w>>1)-1,y+3,3,1,L[0]);q(x+(w>>1)-1,y+4,3,1,L[3])}}
 if(m&1&&w>6)q(x+(w>>1),y,1,h,HI);if(m&2&&h>7)q(x,y+Math.floor(h*.38),w,1,HI)}
function reja(x,y,w,h,t){var i,c=HI;if(t===1){for(i=x;i<x+w;i+=3)q(i,y,1,h,c);q(x,y+2,w,1,c);q(x,y+h-3,w,1,c)}else if(t===2){for(var j=y;j<y+h;j++)for(i=x;i<x+w;i++)if((i-x+j-y)%5===0||(i-x-j+y+50)%5===0)p(i,j,c)}else{for(i=x+1;i<x+w;i+=3)q(i,y,1,h,c);q(x,y+(h>>1),w,1,c);for(i=x+2;i<x+w-1;i+=6)p(i+1,y+(h>>1)-1,c)}}
/* barandal de herrería con filo de luna */
function barandal(x,y,w,h){q(x,y,w,1,C("#6a6884"));for(var i=0;i<w;i+=2)q(x+i,y+1,1,h-1,HI);q(x,y+1,1,h-1,HI2);q(x,y+h-1,w,1,HI);for(i=3;i<w-3;i+=6){p(x+i,y+(h>>1),HI);p(x+i,y+(h>>1)+1,HI2)}}
var TE=[["calido",5],["ambar",3],["rosa",1],["cian",1]];
function tono(){var z=rd()*10;return z<5?"calido":z<8?"ambar":z<9?"rosa":"cian"}
/* ventana que puede cambiar: vv(x,y,w,h, función que pinta el módulo con el tono dado) */
function viva(x,y,w,h,pr,fn){var on=rd()<(pr==null?.5:pr),t=tono();if(si(.45))mueve(x,y,w,h,2,2,1,ri(13,48),rd()*48,function(k){fn((k?!on:on)?t:"off")});else fn(on?t:"off");return on?t:null}
function tele(x,y,w,h,post){mueve(x,y,w,h,3,5,7,ri(0,90),0,function(k){vidrio(x,y,w,h,"tele",0);var L=LV.tele;q(x+1,y+h-4,w-2,3,L[0]);if(k===1){q(x+1,y+1,w-2,h-5,L[3])}else if(k===2){q(x+1,y+1,w-2,h-5,L[1]);q(x+2,y+2,2,2,L[2])}q(x+(w>>1)-2,y+h-5,4,3,HI);post&&post()});}
/* alguien cruza: la figura solo se ve dentro del vidrio */
function cruza(x,y,w,h,t,post){var L=LV[t]||LV.calido;q(x,y,w,h,L[2]);q(x,y,w,2,L[1]);q(x,y+h-1,w,1,L[1]);q(x+w-5,y+2,3,2,L[3]);var s0=[c0,d0,c1,d1];mueve(x,y,w,h,9,4,5,ri(9,19),rd()*19,function(k){if(!k){post&&post();return}clip(x,y,w,h);var X=x-6+Math.round((w+8)*k/9),b=k&1;q(X+1,y+h-9,3,3,L[0]);q(X,y+h-6,5,6,L[0]);p(X+(b?-1:5),y+h-4,L[0]);p(X+(b?0:4),y+h-3,L[0]);post&&post();c0=s0[0];d0=s0[1];c1=s0[2];d1=s0[3]})}
function clima(x,y){var R=RP("#a09eac");q(x-1,y-1,13,9,INK);mueve(x,y,11,7,2,0,9,ri(0,9),0,function(k){q(x,y,11,7,R[2]);q(x,y,11,1,R[4]);q(x,y+6,11,1,R[1]);q(x+1,y+1,5,5,C("#34324a"));if(k){q(x+3,y+1,1,5,R[1]);q(x+1,y+3,5,1,R[1])}else{p(x+1,y+1,R[1]);p(x+5,y+1,R[1]);p(x+1,y+5,R[1]);p(x+5,y+5,R[1]);p(x+2,y+2,R[1]);p(x+4,y+2,R[1]);p(x+2,y+4,R[1]);p(x+4,y+4,R[1]);p(x+3,y+3,R[3])}q(x+7,y+2,3,1,R[1]);q(x+7,y+4,3,1,R[1])});q(x+1,y+8,1,2,HI);q(x+9,y+8,1,2,HI);if(si(.6))gota(x+8,y+9,ri(6,9))}
/* gota que cae del clima o de una llave */
function gota(x,y,h){mueve(x,y,1,h,7,4,9,ri(2,5),rd()*5,function(k){if(k)p(x,y+Math.min(h-1,Math.floor(h*(k*k)/36)),C("#8ac8e8"))})}
function mufa(x,y,b){var a=C("#8a8898");q(x,y,1,b-y,a);q(x+1,y,1,b-y,HI);q(x-1,y-1,3,2,a)}
function medidores(x,y,n){for(var i=0;i<n;i++){q(x+i*6,y,6,8,INK);q(x+i*6+1,y+1,4,6,C("#8a8894"));q(x+i*6+1,y+1,4,3,C("#5a7a8a"));p(x+i*6+2,y+2,C("#a8c8d0"));q(x+i*6+1,y+5,4,1,C("#6a6878"))}}
function bajante(x,y0,y1,c){var R=RP(c||"#77758a");q(x,y0,3,y1-y0,R[2]);q(x,y0,1,y1-y0,R[3]);q(x+2,y0,1,y1-y0,R[0]);for(var y=y0+6;y<y1-3;y+=14)q(x-1,y,5,2,R[1]);q(x-1,y0,5,3,R[2]);q(x-1,y0,5,1,R[4]);q(x,y1-2,4,2,R[1])}
/* cornisa de n renglones con dentículos */
function cornisa(x,y,w,R,t){q(x,y,w,1,R[4]);q(x,y+1,w,2,R[3]);q(x,y+3,w,1,R[1]);if(t){for(var i=x+2;i<x+w-2;i+=4)q(i,y+3,2,2,R[3]);som(x,y+5,w,1,150);for(i=x+4;i<x+w-2;i+=4)q(i,y+4,2,1,R[0]);q(x,y+4,2,1,R[0])}else som(x,y+4,w,2,150)}
/* pared base de un lote: color, guardapolvo, luz de un lado, manchas en racimo y ladrillo expuesto */
function pared(x,y0,w,yb,R,o){var h=yb-y0,i;o=o||{};if(o.lad)ladr(x,y0,w,h,R);else{q(x,y0,w,h,R[2]);
  /* repintado: un paño de otro tono */var m=mixI(R[1],R[2]),m2=mixI(R[2],R[3]);if(si(.5)){var a=ri(0,w>>1),b=ri(20,Math.max(21,w>>1)),t=y0+ri(6,14);q(x+a,t,b,yb-t,m);for(i=0;i<b;i+=ri(3,6))q(x+a+i,t-1,ri(2,3),1,m)}
  racimo(x+ri(8,w-8),y0+ri(8,Math.max(9,h-14)),ri(6,12),ri(2,4),function(X,Y,W){q(X,Y,W,1,m2)})}
 q(x,y0,1,h,R[3]);q(x+w-1,y0,1,h,R[0]);
 if(o.gp){var G=RP(o.gp),gh=o.gh||8;q(x,yb-gh,w,gh,G[2]);q(x,yb-gh,w,1,G[3]);q(x,yb-gh,1,gh,G[3]);q(x+w-1,yb-gh,1,gh,G[0]);racimo(x+ri(6,w-6),yb-3,ri(5,9),2,function(X,Y,W){q(X,Y,W,1,G[1])})}
 if(!o.lad&&!o.limpio){var n=Math.max(1,Math.round(w/75));for(i=0;i<n;i++)caido(x+(si(.5)?ri(3,9):w-ri(3,9))+(i?(si(.5)?1:-1)*0:0),i?yb-ri(5,9):y0+ri(8,Math.max(9,h-12)),ri(5,9),ri(2,4),RP("#94584a"),R)}
 q(x,yb-1,w,1,HI)}
/* grafiti pintado sobre cortina o barda: motivo + color */
var GRA=[
 ["..kkkkkkk..",".kaaaaaaak.","kaaaaaaaaak","kakkaaakkak","kakkaaakkak","kaaaakaaaak",".kaaaaaaak.","..kakakak..","..kakakak..","..kkkkkkk.."],
 [".kkk...kkk.","kaabk.kaabk","kaaabkaaabk","kaaaaaaaabk",".kaaaaaabk.","..kaaaabk..","...kaabk...","....kbk....",".....k....."],
 ["k.k.....k.k","kckkkkkkkck",".kaaaaaaak.","ckaaaaaaakc",".kakaaakak.","ckaaaaaaakc",".kaakkkaak.","..kaaaaak..","...kkkkk..."],
 ["....k.k....",".k.kakak.k.","kak.kak.kak","kaakkakkaak",".kaakakaak.",".kaaakaaak.","..kaakaak..","..kaaaaak..","...kkkkk..."],
 ["....kkkk","...kaabk","..kaabk.",".kaabkkk","kaaaaabk",".kkkaabk","..kaabk.",".kaabk..",".kabk...",".kk....."],
 ["..kkk......",".kaaak.kk..","kakaakkabk.","kaaaaaaaabk",".kkaaaaaabk","..kaabaabk.","..kaakkaak.","..kkk..kkk."]];
function grafo(x,y,w,h){/* letras bomba o motivo, con su sombra y su brillo */var P=[["#c8488c","#e88ab8","#5a2458"],["#3a9ab0","#80ccd4","#1e3c60"],["#c89038","#ecc878","#5a3430"],["#5aa05c","#a4d088","#1e4644"],["#8a5cc0","#bc98e0","#342460"]],a=de(P),b=de(P);if(b===a)b=P[(P.indexOf(a)+2)%5];var K={k:C(a[2]),a:C(a[0]),b:C(b[0]),c:C(b[1])};
 if(w<13||h<9)return;var m=GRA[ri(0,5)],mw=m[0].length,my=y+Math.max(0,(h-m.length)>>1);if(w>=34){/* tira de letras */var s=de(["NEO","BRRIO","ZOMO","AKRE","RUIDO","SOL","XOLO","MAIZ","LUNA"]),lw=s.length*7+3;if(lw+2<=w-(w>lw+14?14:0)){var lx=x+((w-lw-(w>lw+14?14:0))>>1),ly=y+((h-9)>>1),i,j;
   for(i=0;i<s.length;i++)for(j=0;j<2;j++){var ch=s.charAt(i),X=lx+1+i*7,Y=ly+(i&1);var c=j?null:K.k;if(c!==null){[[-1,0],[1,0],[0,-1],[0,1],[1,1],[2,1],[1,2],[2,2]].forEach(function(d){tg(ch,X+d[0]+1,Y+d[1]+1,K.k)})}else{tg(ch,X+1,Y+1,K.a)}}
   for(i=0;i<s.length;i++){var X2=lx+2+i*7,Y2=ly+(i&1)+1;for(j=0;j<3;j++)for(var u=0;u<5;u++)if(B[(Y2+j)*BW+X2+u]===K.a&&X2+u>=c0&&X2+u<c1)p(X2+u,Y2+j,j<1?K.c:K.a)}
   if(w>lw+14)mp(lx+lw+2,my,m,K);return}}
 mp(x+((w-mw)>>1),my,m,K)}
function gente(x,y,v,o){/* busto detrás del mostrador: 7×9 */var pi=[["#d09060","#a86844"],["#a8683e","#7c4630"],["#dca880","#b07c5a"]][v%3].map(C),pe=C(["#241a2a","#3a2420","#5a3a2a","#8a8494"][(v>>1)%4]),R=RP(["#4a6a9a","#a84a5a","#5a8a6a","#b88a3a","#7a5aa0","#c4c0c8"][v%6]);
 q(x+1,y,5,2,pe);q(x+1,y+2,1,2,pe);q(x+2,y+2,4,3,pi[0]);q(x+5,y+2,1,3,pi[1]);p(x+3,y+3,HI);p(x+5,y+3,HI);q(x+3,y+5,2,1,pi[1]);q(x,y+6,7,4,R[2]);q(x,y+6,2,4,R[3]);q(x+6,y+6,1,4,R[1]);
 if(o===1){q(x+1,y-1,5,2,C("#d4d0d8"));q(x+1,y+1,5,1,C("#a8a4b8"));q(x+2,y+6,3,4,C("#c4c0c8"))}else if(o===2){q(x,y+1,7,1,C("#b88a4a"));q(x+1,y-1,5,2,C("#d0a868"))}}
/* ================= LOCALES ================= */
function rot(x,y,w,s,a,b,b2){var A=RP(a);q(x,y,w,8,A[2]);q(x,y,w,1,A[3]);q(x,y+7,w,1,A[0]);q(x,y+1,1,6,A[2]);q(x+w-1,y,1,8,A[1]);if(s&&s.length*4+1<=w){var X=x+((w-s.length*4+1)>>1);if(b2)tx(s,X+1,y+2,C(b2));tx(s,X,y+1+(b2?0:1)-(b2?-0:0),C(b))}}
function toldo(x,y,w,c,t){var R=RP(c),W=RP("#a8a0aa"),i;x|=0;if(t===1){/* capota redonda */for(i=0;i<6;i++){var d=[2,1,0,0,0,0][i];q(x+d,y+i,w-2*d,1,i<1?R[3]:i<4?R[2]:R[1])}for(i=5;i<w-2;i+=7)q(x+i,y+1,1,5,R[1]);for(i=0;i<w;i+=4)q(x+i,y+6,3,1,R[1])}
 else if(t===2){/* lámina */for(i=0;i<w;i+=4){q(x+i,y,1,6,R[3]);q(x+i+1,y,2,6,R[2]);q(x+i+3,y,1,6,R[1])}q(x,y,w,1,R[4]);q(x,y+5,w,1,R[0]);var ox=C("#7a4a38");q(x+ri(2,w-8),y+3,4,2,ox);q(x+ri(2,w-6),y+4,3,1,ox)}
 else if(t===3){/* lona tensada con faldón */q(x,y,w,4,R[2]);q(x,y,w,1,R[4]);q(x,y+1,w>>1,1,R[3]);q(x,y+4,w,2,R[1]);for(i=0;i<w;i+=6)q(x+i,y+4,1,2,R[0])}
 else{/* rayas con ondas */for(i=0;i<w;i+=8){var a=Math.min(4,w-i),b=Math.min(4,w-i-4);q(x+i,y,a,6,R[2]);q(x+i,y,a,1,R[3]);q(x+i,y+4,a,2,R[1]);if(a>2)q(x+i+1,y+6,a-2,1,R[1]);if(b>0){q(x+i+4,y,b,6,W[3]);q(x+i+4,y+4,b,2,W[1]);if(b>2)q(x+i+5,y+6,b-2,1,W[1])}}}
 som(x,y+7,w,2,140)}
/* nombre que sí cabe en el tablero */
function nomb(k,w){var A=(NOMB[k]||["LOCAL 3"]).filter(function(s){return s.length*4+3<=w});return A.length?de(A):null}
/* lamparitas de cuello de ganso sobre el rótulo; una titila */
function lamps(x,y,w){var n=w>34?3:2,f=si(.5)?ri(0,n-1):-1;for(var i=0;i<n;i++)(function(X,t){var fn=function(k){q(X,y-3,1,2,HI2);q(X,y-3,3,1,HI2);q(X+1,y-2,3,1,HI);q(X+1,y-1,3,1,C(k?"#7a5a4a":"#ffc648"))};if(t)mueve(X,y-3,4,3,2,3,1,ri(4,9),rd()*9,fn);else fn(0)})(Math.round(x+(w*(i+.5))/n)-2,i===f)}
/* lona con el nombre pintado: hace de rótulo y de toldo */
function lona(x,y,w,s,c){var R=RP(c),i;q(x,y,w,9,R[2]);q(x,y,w,1,R[4]);q(x,y+1,w,1,R[3]);q(x+w-1,y+1,1,8,R[1]);q(x,y+7,w,2,R[1]);for(i=0;i<w;i+=5)q(x+i,y+9,3,1,R[1]);if(s){var X=x+((w-s.length*4+1)>>1);tx(s,X,y+3,R[0]);tx(s,X,y+2,C("#e8dcc4"))}som(x,y+10,w,2,140)}
var INT={cal:["#5a3028","#a05c30","#c98440","#eeb054"],fri:["#2a3a58","#4a7a94","#7ab4c0","#b0dcd8"],ros:["#4a2450","#944a80","#c8709c","#eca0b8"],vio:["#2a1c4a","#4c3484","#7450b0","#a884dc"],ver:["#1e3c3a","#3a6e58","#62a070","#a4cc88"],roj:["#34141e","#6e2430","#a83c38","#dc6a48"],gri:["#2a2838","#504c60","#78748a","#a09cb0"]};
function cuerpo(x,y,w,h,t){var L=INT[t].map(C);q(x,y,w,h,L[1]);q(x+2,y+3,w-4,h-6,L[2]);q(x,y,w,2,L[0]);q(x,y+h-3,w,3,L[0]);q(x+(w>>1)-3,y+2,6,1,L[3]);return L}
function focos(x,y,w,n,c){for(var i=0;i<n;i++){var X=Math.round(x+w*(i+.5)/n);q(X,y,1,2,HI);q(X-1,y+2,3,1,C(c||"#ffc648"));p(X,y+3,C("#ffe08a"))}}
function banquito(x,yb,c){q(x,yb-7,5,2,C(c));q(x,yb-7,4,1,mixI(C(c),C("#ffffff")));q(x+1,yb-5,1,4,HI2);q(x+3,yb-5,1,4,HI2);q(x,yb-2,5,1,HI2)}
function prods(x,y,w,sd){/* anaquel surtido: grupos de 3 a 4 iguales */var P=["#c8483c","#d8a03c","#4a8ab8","#5a9a5a","#b85a94","#c8c0b8","#7a5ab0","#d87a3a"];for(var i=0,k=0;i<w;k++){var n=2+Math.floor(hs(sd+k,y)*2),c=RP(P[Math.floor(hs(k*5+sd,y*3)*8)]),hh=2+Math.floor(hs(k,sd+y)*2);for(var j=0;j<n&&i+1<w;j++,i+=2){q(x+i,y+3-hh,2,hh,c[2]);p(x+i,y+3-hh,c[3])}i+=hs(k,y+sd)<.3?1:0}q(x,y+3,w,1,HI)}
function trompo(x,y,k){var c=["#8a3428","#b84a30","#d8683a","#f09048"].map(C),W=[3,5,7,7,6,5,4,3];q(x+4,y-2,1,14,C("#8a8898"));q(x+2,y-3,5,3,C("#d8a838"));q(x+3,y-3,2,1,C("#f0d060"));q(x+3,y-5,1,2,C("#4a8a4a"));q(x+5,y-5,1,2,C("#4a8a4a"));for(var j=0;j<8;j++){var w=W[j],X=x+4-(w>>1);q(X,y+j,w,1,c[1]);for(var i=0;i<w;i++){var z=(i+j*2+k)%6;if(z===0)p(X+i,y+j,c[0]);else if(z===3)p(X+i,y+j,c[2])}p(X+w-1,y+j,k%2?c[3]:c[2])}q(x+1,y+9,7,1,C("#a8a4b4"));
 /* parrilla de atrás */q(x+9,y-1,2,10,C("#4a2430"));for(var u=0;u<4;u++)q(x+9,y+u*3-1+(k+u)%2,2,1,C(k%3===u%3?"#ffb040":"#e85a28"))}
function vaporcito(x,y,k,a){for(var i=0;i<3;i++){var t=((k/8+i/3)%1),X=x+Math.round(Math.sin(t*6+i*2)*1.4)+i*2-2,Y=y-Math.round(t*13);if(t>.85)continue;q(X,Y,t<.4?1:2,t<.7?2:1,t<.5?a:C("#9a90a0"))}}
function cruz(x,y,c,d){q(x+2,y,3,7,c);q(x,y+2,7,3,c);q(x+3,y+1,1,5,d);q(x+1,y+3,5,1,d)}
var NOMB={abar:["LUPITA","DON BETO","LA ESQUINA","ABARROTES","SUPER ANA","TIENDITA","EL SOL"],pan:["PAN","LA ESPIGA","BIZCOCHO","BOLILLOS"],far:["FARMACIA","SALUD","BOTICA"],est:["ESTETICA","SALON MARY","BARBER","CORTES"],pap:["PAPELERIA","COPIAS","UTILES","PAPEL"],tor:["TORTILLAS","LA MASA","MAIZ"],can:["LA ULTIMA","CANTINA","EL GALLO","CLARITA"],lav:["LAVADO","LAVA YA","LA BURBUJA"],dis:["DISCOS","VINILOS","EL LP"],ref:["LLANTAS","EL TUERCA","REFAX","VULCA"],taq:["TACOS","AL PASTOR","EL PAISA","DON CHUY"],fon:["FONDA","COMIDA","POZOLE","ANTOJOS"],opt:["OPTICA","LENTES"],den:["DENTISTA"],cib:["CIBER","RENTA PC"],caf:["CAFE","CAFECITO"],gym:["GYM","FUERZA"],hot:["HOTEL"],bil:["BILLAR","CARAMBOLA"]};
var LOC={
 taq:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i;for(i=0;i<w-2;i+=3)for(var j=0;j<2;j++)q(x+1+i,b-12+j*3,2,2,j+i&1?L[3]:L[2]);/* menú */if(w>36){q(x+w-11,y+6,9,7,HI);for(i=0;i<3;i++)q(x+w-10,y+7+i*2,5+i%2*2,1,C("#d8c8a8"))}
  gente(x+(w>36?w-20:w-9),b-15,n,1);mueve(x+2,b-19,12,12,6,0,8,ri(0,5),0,function(k){trompo(x+2,b-14,k)});
  /* barra con plancha y salsas */q(x,b-7,w,2,C("#b8b4c0"));q(x,b-7,w,1,C("#dcd8dc"));for(i=0;i<w;i+=4){q(x+i,b-5,2,2,C("#a83a34"));q(x+i+2,b-5,2,2,C("#c8b8a8"));q(x+i,b-3,2,2,C("#c8b8a8"));q(x+i+2,b-3,2,2,C("#a83a34"))}
  q(x+15,b-8,9,1,HI);q(x+16,b-9,3,1,C("#8a4a30"));q(x+20,b-9,3,1,C("#c88848"));if(w>30){q(x+w-6,b-9,2,2,C("#5a9a48"));q(x+w-3,b-9,2,2,C("#c83c2c"))}
  mf(x+13,b-23,12,14,8,0,7,ri(0,7),0,function(k){vaporcito(x+18,b-11,k,C("#e8dcd0"))});for(i=0;i<Math.floor((w-6)/11);i++)banquito(x+4+i*11,b+1,i%2?"#c83c3c":"#c8a03c");foco(x+8,b-6,24,"#ff9a4a",.2)},
 abar:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i,rw=w>32?10:0;for(i=0;i<3;i++)prods(x+1,y+2+i*4,w-2-rw-(rw?1:0),n+i*7);
  if(rw){var X=x+w-rw;q(X-1,y+1,rw+1,h-1,HI);q(X,y+2,rw-1,h-3,C("#c4c8d4"));q(X+1,y+4,rw-3,h-7,C("#3aa8c8"));q(X+1,y+4,1,h-7,C("#8ae0ec"));for(i=0;i<3;i++)for(var j=0;j<3;j++){q(X+2+j*2,y+5+i*4,1,2,C(["#d84a3c","#e8a03c","#5aa85a"][(i+j+n)%3]));}for(i=0;i<3;i++)q(X+1,y+8+i*4,rw-3,1,C("#205070"))}
  gente(x+4+(n%3)*4,b-14,n+2,0);q(x,b-6,w-rw,1,C("#d0a878"));q(x,b-5,w-rw,5,C("#7a4a34"));q(x+1,b-4,w-rw-2,1,C("#94603e"));for(i=0;i<4;i++)q(x+w-rw-5,y+3+i*0,1,1,L[3]);
  /* huacales de fruta en la banqueta */for(i=0;i<Math.min(2,Math.floor(w/22));i++)pon(sHuacal(n+i),x+1+i*14,b-9);if(w>44){q(x+30,b-7,7,7,INK);q(x+31,b-6,5,6,C("#4a7ab0"));q(x+31,b-6,5,1,C("#8ab0d8"))}},
 pan:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i,j,dw=w>34?11:0,W=w-dw-1,A=["#d88a98","#d8b078","#a86a3c","#e0c8a0","#c88a48"].map(C);for(j=0;j<2;j++){q(x+1,y+7+j*5,W-2,1,C("#8a5a3a"));q(x+1,y+8+j*5,W-2,1,L[0]);for(i=0;i<Math.floor((W-3)/4);i++){var c=A[(Math.floor(i/2)+j*2+n)%5];q(x+2+i*4,y+5+j*5,3,2,c);q(x+2+i*4,y+4+j*5+1,2,1,mixI(c,C("#fff0d0")))}}
  q(x,b-5,W,5,C("#8a5238"));q(x,b-5,W,1,C("#c08a58"));q(x+3,b-8,8,3,C("#a87a48"));q(x+4,b-9,6,1,C("#d8a868"));q(x+3,b-8,8,1,C("#d0a060"));if(W>26){q(x+16,b-7,7,2,C("#b8b4c0"));q(x+17,b-8,2,1,A[0]);q(x+20,b-8,2,1,A[1])}
  if(dw)puerta(x+w-dw,y+1,10,h-1,"#8a5a3a",1)},
 far:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"fri"),b=y+h,i,j;for(j=0;j<2;j++){for(i=0;i<w-12;i+=3)q(x+2+i,y+4+j*4,2,2,C(["#d8d4dc","#c85a5a","#5a9ab8","#d8d4dc","#6aa878"][(i/3+j*2+n)%5]));q(x+1,y+6+j*4,w-11,1,L[0])}
  gente(x+w-20,b-14,n,0);q(x+w-19,b-8,5,4,C("#d4d4dc"));q(x,b-6,w-10,6,C("#a8b0bc"));q(x,b-6,w-10,1,C("#dce0e4"));q(x+3,b-4,6,3,C("#3c9a68"));q(x+w-9,y+1,8,h-1,HI);q(x+w-8,y+2,6,h-2,L[2]);q(x+w-8,y+2,1,h-2,L[3]);p(x+w-4,b-8,HI);
  mf(x+2,y+3,9,9,2,0,1.1,ri(0,3),0,function(k){q(x+2,y+3,9,9,HI);cruz(x+3,y+4,k?C("#28584a"):C("#2ce07a"),k?C("#3a7a5c"):C("#b0ffc0"))})},
 est:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"ros"),b=y+h,i,m=Math.max(1,Math.floor((w-14)/14));for(i=0;i<m;i++){var X=x+3+i*14;q(X,y+3,9,8,C("#5a2a50"));q(X+1,y+4,7,6,C("#a8c4d4"));q(X+1,y+4,3,3,C("#d8e4e8"));for(var j=0;j<3;j++)p(X-1+j*5,y+3,C("#ffd060"));gente(X+1,b-13,n+i*3,0);q(X,b-5,9,3,C("#3a3850"));q(X+3,b-2,3,2,C("#8a8898"))}
  /* caramelo de barbería que gira */var P=x+w-8;q(P-1,y+2,7,h-4,INK);q(P,y+3,5,1,C("#c4c0c8"));q(P,b-4,5,1,C("#c4c0c8"));mueve(P,y+4,5,h-8,6,0,8,0,0,function(k){for(var j=0;j<h-8;j++)for(var i=0;i<5;i++){var z=((i+j-k+60)%6);p(P+i,y+4+j,C(z<2?"#c8404a":z<4?"#d4d0d8":"#3f6ab0"))}q(P+4,y+4,1,h-8,C("#5a5478"))})},
 pap:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i,A=["#c84a5a","#4a7ab8","#d8a83c","#5aa06a","#8a5ab0"];for(i=0;i<w-14;i+=5){var c=RP(A[(i/5+n)%5]);q(x+2+i,y+4,4,5,c[2]);q(x+2+i,y+4,1,5,c[1]);q(x+4+i,y+5,1,1,c[4])}q(x+1,y+9,w-13,1,L[0]);
  gente(x+3,b-14,n+1,0);q(x,b-6,w-12,6,C("#8a6a9a"));q(x,b-6,w-12,1,C("#bca0c8"));for(i=0;i<4&&14+i*4<w-14;i++)q(x+12+i*4,b-8,3,2,C(A[(i+n)%5]));
  /* globo y piñatita */q(x+w-9,b-10,6,6,C("#3a7ab0"));q(x+w-8,b-9,2,3,C("#5aa06a"));q(x+w-7,b-4,2,2,HI);q(x+w-9,b-2,6,2,C("#8a5a3a"));q(x+w-7,y+1,1,2,HI);q(x+w-10,y+3,7,4,C("#d85a94"));q(x+w-10,y+4,7,1,C("#e8b03c"));p(x+w-11,y+3,C("#4ab0c0"));p(x+w-3,y+6,C("#4ab0c0"))},
 tor:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i,m=RP("#8a92a4"),W=Math.min(w-12,26);for(i=0;i<w-2;i+=4)q(x+1+i,y+3,3,2,i%8?L[2]:L[3]);q(x+1,b-14,W,9,INK);q(x+2,b-13,W-2,8,m[2]);q(x+2,b-13,W-2,2,m[4]);q(x+2,b-7,W-2,2,m[1]);q(x+4,b-17,7,4,m[1]);q(x+4,b-17,7,1,m[3]);q(x+5,b-10,4,2,HI);
  mueve(x+11,b-11,W-10,3,4,0,6,0,0,function(k){q(x+11,b-11,W-10,3,C("#4a485c"));for(var i=0;i<W-10;i++){if((i-k+40)%4<2)p(x+11+i,b-11,C("#e8d4a0"));if((i-k+40)%4<3)p(x+11+i,b-10,C("#d0b478"))}q(x+11,b-9,W-10,1,m[0])});
  gente(x+w-9,b-14,n,2);q(x,b-5,w,5,C("#5a7a94"));for(i=0;i<w;i+=4)q(x+i,b-4,2,2,C("#7a9ab0"));q(x,b-5,w,1,C("#b8c8d0"));q(x+w-19,b-9,6,4,C("#d8bc84"));for(i=0;i<4;i++)q(x+w-19,b-9+i,6,1,C(i%2?"#c0a068":"#ecd8a4"));mf(x+w-22,b-22,12,13,8,0,6,2,0,function(k){vaporcito(x+w-16,b-11,k,C("#e8dcd0"))})},
 can:function(x,y,w,h,n){var b=y+h,i,V=RP("#4a7a5e"),dx=x+(w>>1)-9;ladr(x,y,w,h,RP("#7a4644"));q(dx-2,y,22,h,C("#6a4030"));q(dx-2,y,1,h,C("#9a6a48"));q(dx,y+1,18,h-1,C("#4a1822"));q(dx+2,y+2,14,4,C("#a83c38"));q(dx+5,y+2,6,2,C("#e87a48"));q(dx,b-5,18,5,C("#2a0e1a"));
  /* puertas de vaivén */mueve(dx,b-15,18,12,4,4,6,ri(6,14),rd()*9,function(k){var d=[0,2,1,-1][k];[0,1].forEach(function(s){var ww=8-Math.abs(d),X=s?dx+18-ww:dx;q(X,b-14,ww,10,V[2]);q(X,b-14,ww,1,V[4]);q(X+(s?0:ww-1),b-13,1,9,V[0]);for(var j=0;j<3;j++)q(X+1,b-12+j*3,ww-2,1,V[1]);q(X+(s?ww-1:0),b-14,1,10,V[1])})});
  if(w>40){[x+3,x+w-12].forEach(function(X,k){if(X<dx-3&&X+9>dx-2)return;q(X,y+5,9,8,C("#6a4030"));vidrio(X+1,y+6,7,6,"ambar",3);if(k)return;q(X,b-5,8,5,C("#5a3a30"));q(X,b-5,8,1,C("#8a5a40"))})}
  /* tarro */q(dx+7,y-6,0,0,HI)},
 lav:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"fri"),b=y+h,i,m=Math.max(1,Math.floor((w-4)/12)),x0=x+((w-m*12)>>1);q(x+1,y+3,w-2,3,L[2]);q(x+3,y+3,7,3,C("#d8a83c"));for(i=0;i<m;i++)(function(X,i){q(X,b-13,11,13,INK);q(X+1,b-12,9,11,C("#b4b8c4"));q(X+1,b-12,9,1,C("#e0e4e8"));q(X+9,b-11,1,10,C("#7a7e92"));q(X+2,b-11,3,1,C("#4a4a64"));p(X+7,b-11,C(i%2?"#ff5a4a":"#4ae07a"));
   var pintaT=function(k){ell(X+5,b-6,3,3,C("#2a3a5c"));var c=C(["#d86a8a","#6ab0d8","#d8b050"][(i+n)%3]),D=[[3,-8],[5,-7],[6,-5],[5,-4],[3,-4],[3,-6]][k%6];q(X+D[0],b+D[1],2,2,c);q(X+8-D[0],b-12-D[1],2,1,C("#a8d8e8"));p(X+3,b-8,C("#8ab8d0"))};if(i<2)mueve(X+2,b-9,7,7,6,0,7+i*2,i*2,0,pintaT);else pintaT(2)})(x0+i*12,i)},
 dis:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"vio"),b=y+h,i,A=["#d84a6a","#e0a83c","#4ac0c8","#8ac04a"];for(i=0;i<Math.floor((w-4)/9);i++){var X=x+6+i*9;ell(X,y+6,3.4,3.4,HI);ell(X,y+6,1,1,C(A[(i+n)%4]));p(X-2,y+4,C("#6a6890"))}
  gente(x+w-11,b-14,n,0);q(x,b-7,w,7,C("#3a2a5a"));q(x,b-7,w,1,C("#8a68c0"));for(i=0;i<w-14;i+=3){var c=C(A[Math.floor(hs(i,n)*4)]);q(x+1+i,b-10,2,4,c);q(x+1+i,b-10,2,1,mixI(c,C("#ffffff")))}q(x+2,b-5,w-4,1,C("#54407c"));
  mueve(x+w-9,b-6,7,5,4,0,6,0,0,function(k){q(x+w-9,b-6,7,5,C("#1a1430"));for(var i=0;i<4;i++){var hh=1+[2,0,3,1,3,2,0,1][(i*3+k*2)%8];q(x+w-9+i*2,b-1-hh,1,hh,C("#3ce0c8"))}})},
 ref:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"gri"),b=y+h,i;/* tablero de herramienta */q(x+2,y+3,w-16,7,C("#5a4a58"));for(i=0;i<Math.floor((w-18)/4);i++){q(x+3+i*4,y+4,1,4,C("#a8a4b4"));q(x+3+i*4,y+4+(i%2?3:0),2,1,C("#c8c4cc"))}
  if(w>32){/* trompa del coche en reparación */var R=RP(["#a84a44","#4a6a94","#b08a3c"][n%3]);q(x+3,b-9,18,7,INK);q(x+4,b-8,16,5,R[2]);q(x+6,b-10,12,2,R[3]);q(x+7,b-13,1,3,R[1]);q(x+7,b-13,10,1,R[3]);q(x+5,b-6,3,2,C("#e8d890"));q(x+16,b-6,3,2,C("#e8d890"));q(x+9,b-6,6,2,HI);q(x+5,b-3,3,3,HI);q(x+16,b-3,3,3,HI)}
  pon(sLlantas(),x+w-17,b-16);gente(x+w-26,b-12,n,0)},
 fon:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,i;/* papel picado adentro */for(i=0;i<w-4;i+=5)q(x+2+i,y+2,4,3,C(["#c84a8a","#3aa0a8","#d89a3a","#6aa04a"][(i/5)%4]));gente(x+w-11,b-15,n,1);/* olla de pozole */q(x+2,b-13,12,8,INK);q(x+3,b-12,10,6,C("#9a4a34"));q(x+3,b-12,10,1,C("#d88a5a"));q(x+4,b-13,8,1,C("#d8543c"));q(x+3,b-10,2,4,C("#c06a48"));q(x,b-6,w,6,C("#4a7a70"));q(x,b-6,w,1,C("#9ac8b4"));for(i=2;i<w-2;i+=6)q(x+i,b-4,3,2,C("#d8a848"));for(i=0;i<Math.floor((w-16)/9);i++){q(x+16+i*9,b-8,5,2,C("#c8c0b8"));q(x+17+i*9,b-8,3,1,C("#b84a34"))}mf(x+2,b-26,12,14,8,0,6,1,0,function(k){vaporcito(x+8,b-14,k,C("#e8dcd0"))});for(i=0;i<Math.floor((w-6)/12);i++)banquito(x+5+i*12,b+1,"#4a8a9a")},
 apar:function(x,y,w,h,n,t){var L=cuerpo(x,y,w,h,t==="gym"?"ver":t==="caf"?"cal":"fri"),b=y+h,i,dw=11,W=w-dw-1;if(t==="opt"){for(var j=0;j<2;j++)for(i=0;i<Math.floor((W-3)/8);i++){var X=x+2+i*8,Y=y+5+j*5;q(X,Y,3,2,HI);q(X+4,Y,3,2,HI);p(X+3,Y,HI);p(X+1,Y,C(["#d85a8a","#d8a83c","#4a8ab8"][(i+j)%3]));p(X+5,Y,C(["#d85a8a","#d8a83c","#4a8ab8"][(i+j)%3]));q(X,Y+3,7,1,L[0])}}
  else if(t==="den"){var X0=x+(W>>1)-5;mp(X0,y+4,[".aaa.aaa.","aabaaaaac","abaaaaaac","aaaaaaaac",".aaaaaac.",".aac.aac.",".aac.aac.","..c...c.."],{a:C("#dcdce4"),b:C("#f4f4f4"),c:C("#8a94b0")})}
  else if(t==="gym"){q(x+2,b-8,W-4,2,C("#b8b4c0"));[x+3,x+W-7].forEach(function(X){q(X,b-13,3,12,HI);q(X+1,b-12,1,10,C("#6a6880"))});gente(x+(W>>1)-3,b-13,n+1,0);q(x+3,y+4,W-6,1,L[0])}
  else{q(x+2,b-13,8,7,C("#8a8898"));q(x+2,b-13,8,1,C("#d0ccd4"));q(x+3,b-10,2,1,C("#d84a3c"));q(x+5,b-8,2,2,HI);gente(x+W-10,b-15,n,0);for(i=0;i<3;i++)q(x+12+i*4,b-8,2,2,C("#d8d0c8"));mf(x+10,b-22,10,14,8,0,6,3,0,function(k){vaporcito(x+14,b-10,k,C("#e8dcd0"))})}
  q(x,b-5,W,5,C(t==="caf"?"#7a4a34":"#4a5a74"));q(x,b-5,W,1,C(t==="caf"?"#c09060":"#94a8bc"));if(t!=="caf"){for(i=0;i<3;i++)lin(x+5+i,b-6,x+12+i,y+3,mixI(L[2],L[3]))}puerta(x+w-dw,y+1,10,h-1,t==="caf"?"#6a4a3a":"#4a5a70",1)},
 cib:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"vio"),b=y+h,i,m=Math.floor((w-4)/12);for(i=0;i<m;i++)(function(X,i){q(X,b-14,10,8,INK);mueve(X+1,b-13,8,4,3,5,5,i*7+n,0,function(k){q(X+1,b-13,8,6,C(["#2a6a9a","#2a8a8a","#6a4ab0"][(i+k)%3]));q(X+2,b-12,3+(k%2)*2,1,C("#8af0f0"));q(X+2,b-10,5-k,1,C("#58c8e0"));if(k)q(X+5,b-12,2,2,C("#ff7ab8"))});q(X+4,b-6,2,2,HI);if((i+n)%2){q(X+2,b-9,5,3,C("#241a2e"));q(X+1,b-6,7,3,C("#2e2440"))}})(x+3+i*12,i);q(x,b-5,w,1,C("#7a5ab0"));q(x,b-4,w,4,C("#33265a"))},
 bil:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"roj"),b=y+h;q(x+4,b-8,w-18,5,C("#2a6a4c"));q(x+4,b-8,w-18,1,C("#6a4030"));q(x+3,b-3,w-16,2,C("#6a4030"));q(x+6,b-1,2,1,HI);q(x+(w>>1)-8,y+2,1,4,HI);q(x+(w>>1)-12,y+5,9,2,C("#4a8a5a"));q(x+(w>>1)-11,y+7,7,1,C("#ffd060"));p(x+9,b-7,C("#f0e0c0"));p(x+13,b-6,C("#e85a3c"));p(x+17,b-7,C("#e8b83c"));gente(x+w-20,b-13,n,0);puerta(x+w-11,y+1,10,h-1,"#5a3a34",0)},
 hot:function(x,y,w,h,n){var L=cuerpo(x,y,w,h,"cal"),b=y+h,c=x+(w>>1);q(x,y,6,h,C("#5a3048"));q(x+w-6,y,6,h,C("#5a3048"));q(x+2,y,1,h,C("#94506a"));q(x+w-4,y,1,h,C("#94506a"));gente(c-3,b-14,n,0);q(c-9,b-7,18,7,C("#7a4a34"));q(c-9,b-7,18,1,C("#d0a060"));q(c-12,y+3,24,4,L[1]);for(var i=0;i<6;i++)q(c-11+i*4,y+4,1,2,L[3]);pon(sMaceta(3),x+6,b-19);pon(sMaceta(13),x+w-20,b-19)},
 cor:function(x,y,w,h,n){cortina(x,y,w,h,n)}};
function cortina(x,y,w,h,n){var c=RP(["#7a7890","#6a7a8c","#8a7a7a","#5f7a74","#7c6a8a"][n%5]),b=y+h,i;q(x,y,w,h,c[2]);for(i=0;i<h;i+=3){q(x,y+i,w,1,c[3]);q(x,y+i+2,w,1,c[1])}q(x,y,w,2,c[0]);if(si(.8))grafo(x+1,y+2,w-2,h-4);q(x,b-2,w,2,c[1]);q(x,b-2,w,1,c[4]);q(x+(w>>1)-2,b-4,4,3,INK);q(x+(w>>1)-1,b-3,2,1,C("#d8b060"));q(x,y,1,h,c[0]);q(x+w-1,y,1,h,c[0]);if(si(.5)){racimo(x+ri(4,w-5),b-3,ri(3,6),1,function(X,Y,W){q(X,Y,W,1,C("#7a4a38"))})}}
function puerta(x,y,w,h,c,vd){var R=RP(c);q(x,y,w,h,HI);q(x+1,y+1,w-2,h-1,R[2]);q(x+1,y+1,1,h-1,R[3]);q(x+w-2,y+1,1,h-1,R[1]);if(vd){vidrio(x+2,y+3,w-4,Math.max(4,h-9),"ambar",0)}else{q(x+3,y+3,w-6,5,R[1]);q(x+3,y+10,w-6,Math.max(1,h-13),R[1]);q(x+3,y+3,w-6,1,R[0])}p(x+w-3,y+(h>>1)+2,C("#e0b868"))}
/* letrero de neón con marco, soportes, ícono y falla ocasional */
var ICO={taq:[["..aaaa..",".abcba.a","acbcbcaa","aaaaaaa."],{a:"#ffc23c",b:"#4ad85a",c:"#ff5a4a"}],far:[["..aa..","..aa..","aaaaaa","aaaaaa","..aa..","..aa.."],{a:"#2cff8a"}],can:[["aaaa.","bbbbc","bbb.c","bbbbc","bbb.."],{a:"#fff0c0",b:"#ffb83c",c:"#ffb83c"}],caf:[[".a.a.",".....","bbbbc","bbb.c","bbbb."],{a:"#ffd8b0",b:"#ff9a5a",c:"#ff9a5a"}],dis:[[".aaa.","aa.aa","a.b.a","aa.aa",".aaa."],{a:"#ff4fd8",b:"#ffe04a"}]};
function neon(x0,w,y,s,c,ic,o){var n=s.length,big=n*6+5<=w-6&&n<=11&&o.hb>=42,tw=big?n*6-1:n*4-1,I=ICO[ic],iw=I&&tw+I[0][0].length+9<=w-4?I[0][0].length+2:0,W=tw+iw+6,H=big?13:11,X=Math.round(x0+(w-W)/2),Y=y;if(big)Y-=1;Y=Math.max(o.y0+1,Y);var on=C(c),me=C(mix(c,"#1a1030",.74)),off=C(mix(c,"#2c2640",.72)),of2=C(mix(c,"#1c182c",.84)),bk=C("#150f24");
 som(X+2,Y+H,W,2,140);q(X+3,Y-2,2,3,INK);q(X+W-5,Y-2,2,3,INK);
 mueve(X-1,Y-1,W+2,H+2,2,3,1,ri(7,15),rd()*15,function(k){var a=k?off:on,b=k?of2:me;q(X-1,Y,W+2,H,INK);q(X,Y-1,W,H+2,INK);q(X,Y,W,H,bk);q(X+1,Y,W-2,1,a);q(X+1,Y+H-1,W-2,1,a);q(X,Y+1,1,H-2,a);q(X+W-1,Y+1,1,H-2,a);q(X+2,Y+H-2,W-4,1,b);if(iw){var K={},j;for(j in I[1])K[j]=k?C(mix(I[1][j],"#2c2640",.72)):C(I[1][j]);mp(X+3,Y+((H-I[0].length)>>1),I[0],K)}
  if(big){tg(s,X+3+iw,Y+4,b);tg(s,X+3+iw,Y+3,a)}else{tx(s,X+3+iw,Y+4,b);tx(s,X+3+iw,Y+3,a)}});
 o._sx=X+W/2;o._sy=Y+4;o._sw=W}
/* ================= PLANTA BAJA ================= */
var ROT=[["#7a343a","#ecc460"],["#34507c","#dcd0bc"],["#a07c38","#3c1a2a"],["#376a5e","#e0d0a4"],["#948a86","#6a1e30"],["#6a3868","#e8b0c8"],["#9c4e34","#ecd4a4"],["#8c8890","#203a6a"]];
var SGT={TACOS:"taq",TORTAS:"taq",FARMACIA:"far","24H":"abar",ABARROTES:"abar",BILLAR:"bil",KARAOKE:"can",LAVANDERIA:"lav",NEONIA:"dis",PAPELERIA:"pap",ESTETICA:"est",CAFE:"caf",GYM:"gym",OPTICA:"opt",CIBER:"cib",PAN:"pan",POZOLE:"fon",HOTEL:"hot",DENTISTA:"den",DISCOS:"dis",MERCADO:"abar",CASINO:"bil",PALENQUE:"can"};
var LISTA=["taq","abar","pan","far","est","pap","tor","can","lav","dis","ref","cor","cor","fon","cor","caf","zag","zag"],TOL=["#a83c44","#3a7a8a","#b8863a","#4a7a54","#7a4a84","#b05a34","#3f5f94"];
var NOM2={opt:"apar",den:"apar",gym:"apar",caf:"apar"};
function locales(L){var o=L.o,x=L.x+3,W=L.w-6,gy=L.gy,yb=L.yb,h=yb-1-(gy+8),n=Math.max(1,Math.round(W/ri(34,44))),i,T=[],an=[],s=0,sg=L.sign,is=-1;
 if(sg)is=L.cen?n>>1:n<3?ri(0,n-1):ri(1,n-2);
 for(i=0;i<n;i++){var t=i===is?SGT[sg]||"can":saca("loc",LISTA,function(k){return T.indexOf(k)<0||k==="cor"&&T[T.length-1]!=="cor"})||"cor";T.push(t);var a=t==="zag"?18:t==="cor"?ri(26,34):t==="lav"||t==="taq"||t==="hot"||t==="abar"?ri(38,46):ri(32,42);if(i===is)a=Math.max(a,Math.min(56,sg.length*4+18));an.push(a);s+=a}
 /* ajusta a lo ancho: lo que sobra o falta se reparte */var li=W-(n-1)*3;for(var v=0;v<400&&s!==li;v++){i=v%n;var d=s<li?1:-1;if(d>0&&an[i]>=(T[i]==="zag"?22:58)&&v<200)continue;if(d<0&&an[i]<=(T[i]==="zag"?15:26)&&v<200)continue;an[i]+=d;s+=d}
 var X=x;for(i=0;i<n;i++){var w=an[i],k=T[i],P=ROT[Math.floor(rd()*8)],sd=ri(0,99);
  if(i){/* pilastra entre locales */q(X-3,gy,3,yb-gy,L.R[2]);q(X-3,gy,1,yb-gy,L.R[3]);q(X-1,gy,1,yb-gy,L.R[0]);q(X-3,yb-7,3,7,L.R[1])}
  if(k==="zag"||w<24){muroBajo(X,gy,w,yb,L);zaguan(X+((w-14)>>1),yb,14,yb-gy-3);}
  else{var nom=i===is?null:k==="cor"?(si(.5)?nomb(de(["abar","tor","ref","pap"]),w):null):nomb(k,w),va=i===is?0:k==="cor"||k==="can"||k==="lav"?(si(.4)?1:0):rd()<.34?2:rd()<.42?1:0;
   rot(X,gy,w,va===2?null:nom,P[0],P[1],null);q(X,gy+8,w,h+1,HI);clip(X,gy+8,w,h+1);TOPE=va===2?gy+10:va===1||k==="cor"||(k==="can"||k==="lav")&&i!==is?gy+8:gy+14;TOF=i===is?gy+10:0;var f=LOC[NOM2[k]||k];f(X+1,gy+8,w-2,h,sd,k);noclip();TOPE=TOF=0;som(X+1,gy+8,w-2,2,140);
   if(va===2)lona(X-1,gy-1,w+2,nom,k==="far"?"#34707e":k==="taq"?"#8c3434":de(TOL));else if(va===1&&nom){if(gy-L.y0>8)lamps(X,gy,w)}
   else if(k!=="cor"&&k!=="can"&&k!=="lav"||i===is&&k!=="cor"){toldo(X-1,gy+7,w+2,k==="far"?"#3a7a8a":k==="taq"?"#a83c34":de(TOL),k==="pan"||k==="caf"?1:k==="ref"?2:k==="far"||k==="dis"?3:si(.6)?0:de([1,2,3]))}
   else if(k==="cor"&&si(.35))toldo(X,gy+7,w,"#8a8494",2)}
  if(i===is){L.nx=X;L.nw=w;L.nk=k}X+=w+3}
 /* piso de la banqueta */q(L.x,yb-1,L.w,1,HI)}
function muroBajo(x,gy,w,yb,L){q(x,gy,w,yb-gy,L.R[2]);q(x,gy,w,1,L.R[3]);if(L.gp){var G=RP(L.gp);q(x,yb-8,w,8,G[2]);q(x,yb-8,w,1,G[3])}}
function zaguan(x,yb,w,h){/* portón con número y luz arriba */var c=RP(de(["#5a4a44","#3f6a70","#7a3f44","#4a5a7a","#6a6a4a"])),T=h,i,y;h=Math.min(22,h);if(T-h<6&&T>21)h=T-6;y=yb-h;var dn=T-h>=6?6:1;q(x-2,y-dn-1,w+4,h+dn+1,C("#8f8388"));q(x-2,y-dn-1,w+4,1,C("#b4a8a4"));q(x+w+1,y-dn,1,h+dn,C("#5a5064"));q(x,y,w,h,HI);if(dn>5){q(x+(w>>1)-5,y-dn,10,6,C("#2c4470"));tx(String(ri(10,98)),x+(w>>1)-3,y-dn+1,C("#d8ccb8"))}
 if(si(.4)){/* vecindad abierta: se ve el patio */q(x+1,y+1,w-2,h-1,C("#4a2c30"));q(x+3,y+3,w-6,h-6,C("#a86a34"));q(x+4,y+4,w-8,h-9,C("#c8843c"));q(x+4,y+6,w-8,1,C("#8a4e30"));q(x+4,y+9,w-8,1,C("#8a4e30"));q(x+(w>>1)-1,y+3,1,3,HI);q(x+(w>>1)-2,y+6,3,2,C("#ffd060"));q(x+5,yb-8,3,5,C("#3f6a44"));q(x+w-6,yb-7,2,4,C("#3f6a44"));q(x+3,yb-3,w-6,2,C("#7a4a34"));q(x+1,y+1,3,h-1,c[2]);q(x+1,y+1,1,h-1,c[3])}
 else{var m=w>>1;for(i=0;i<2;i++){var X=x+1+i*(m-0),W=m-1;q(X,y+1,W,h-1,c[2]);q(X,y+1,1,h-1,c[3]);q(X+W-1,y+1,1,h-1,c[1]);q(X+1,y+3,W-2,4,C("#2c2a44"));for(var j=X+1;j<X+W-1;j+=2)q(j,y+3,1,4,c[1]);q(X+2,y+10,W-4,h-14,c[1]);q(X+2,y+10,W-4,1,c[0])}p(x+m-1,y+(h>>1)+2,C("#e0b868"));p(x+m+1,y+(h>>1)+2,C("#e0b868"))}
 }
function ventanaB(x,y,w,h,L,rj){viva(x-2,y-2,w+4,h+5,.5,function(t){q(x-1,y-1,w+2,h+2,L.R[4]);vidrio(x,y,w,h,t,1);reja(x,y,w,h,rj);q(x-2,y+h,w+4,1,L.R[4]);q(x-2,y+h+1,w+4,1,L.R[0])});escurre(x,y+h+2,w,5,212)}
/* casa sin negocio: zaguán, ventanas con protección, cochera, nicho o barda pintada */
function habitado(L){var x=L.x+4,W=L.w-8,gy=L.gy,yb=L.yb,G=yb-gy,h=Math.min(28,G-2),K=[],s=0,z=0;
 while(W-s>=16&&K.length<14){var lib=W-s,k=!z&&(lib<60||si(.3))?"zag":de(["ven","ven","coch","mural","nicho","ven","poste"]);if(K.length&&K[K.length-1][0]===k)k=k==="ven"?"poste":"ven";var a={zag:20,ven:22,coch:34,mural:Math.min(ri(40,60),lib),nicho:16,poste:14}[k];if(k==="mural"&&a<36||a>lib){k=lib>=20&&!z?"zag":"ven";a=lib>=20?20:lib;if(a<18)break}if(k==="zag")z=1;K.push([k,a]);s+=a}
 var ex=K.length?Math.floor((W-s)/K.length):0,X=x+((W-s-ex*K.length)>>1);K.forEach(function(e){var c=X+((e[1]+ex)>>1),k=e[0];
  if(k==="zag")zaguan(c-7,yb,14,h);
  else if(k==="ven")ventanaB(c-7,gy+4,14,Math.min(11,G-13),L,ri(0,2));
  else if(k==="coch"){var H=Math.min(20,h-2),y=yb-H;q(c-15,y-2,30,H+2,L.R[0]);q(c-14,y-1,28,H+1,HI);cortina(c-13,y,26,H,ri(0,9))}
  else if(k==="mural"){var ww=e[1]-6,yy=yb-Math.min(20,G-4);q(c-(ww>>1),yy,ww,yb-yy-2,mixI(L.R[1],L.R[2]));grafo(c-(ww>>1)+1,yy+1,ww-2,yb-yy-4)}
  else if(k==="nicho"){var ny=gy+4;q(c-5,ny,11,13,L.R[4]);q(c-4,ny+1,9,11,C("#3a2a4a"));p(c-5,ny,L.R[2]);p(c+5,ny,L.R[2]);q(c-1,ny+3,3,7,C("#3f7a8a"));q(c,ny+2,1,3,C("#d8a878"));q(c-2,ny+4,1,5,C("#e0b04a"));q(c+2,ny+4,1,5,C("#e0b04a"));q(c-3,ny+10,1,2,C("#ffc84a"));q(c+3,ny+10,1,2,C("#ffc84a"));q(c-6,ny+13,13,1,L.R[4]);foco(c,ny+8,12,"#ffb84a",.1)}
  else{medidores(c-6,gy+6,2);mufa(c-6,gy-3,gy+6);q(c-5,gy+14,1,yb-gy-15,C("#5a5668"))}
  X+=e[1]+ex})}

/* ================= ESTILOS DE FACHADA =================
   L = {x,w,y0,gy,yb,R,o}: y0 cornisa, gy donde empieza la planta baja, yb banqueta */
function modulos(L,mw,mg){var W=L.w-2*(mg||4),n=Math.max(1,Math.floor(W/mw)),pa=W/n,A=[];for(var i=0;i<n;i++)A.push(Math.round(L.x+(mg||4)+pa*(i+.5)));return A}
function flores(x,y,w,v){var h=RP("#4a8a50"),f=C(["#d85a7a","#e0863c","#c85ab0","#e8c04a"][v&3]);for(var i=0;i<w;i+=5){var z=hs(x+i,y);q(x+i,y-2,4,2,h[z<.5?1:2]);q(x+i+1,y-3,2,1,h[2]);if(z>.3)q(x+i+(z>.6?2:0),y-3,2,1,f);q(x+i,y,4,2,C("#a05a40"));if(z>.7)q(x+i+1,y+1,1,3,h[1])}}
var EST={
 /* vecindad: balcones de herrería, contraventanas, macetas y ropa */
 vecindad:function(L){var R=L.R,up=L.gy-L.y0;pared(L.x,L.y0,L.w,L.yb,R,{gp:L.gp});cornisa(L.x,L.y0,L.w,R,1);var f=up>=40?2:1,fh=Math.floor((up-5)/f),A=modulos(L,ri(22,26),4),cc=RP(de(["#3f7a70","#7a4a3a","#4a5f94","#8a7a44"])),T=RP("#a8968a");
  for(var j=0;j<f;j++){var y=L.y0+6+j*fh,vh=fh-7;if(j)q(L.x,y-2,L.w,1,R[3]);
   A.forEach(function(cx,i){if(vh<9){viva(cx-6,y-1,12,vh+5,.5,function(t){q(cx-6,y-1,12,vh+3,T[3]);vidrio(cx-5,y,10,vh,t,1);reja(cx-5,y,10,vh,1);q(cx-7,y+vh+1,14,1,T[4])});return}
    var fl=ri(0,9),ab=si(.6);som(cx-7,y+vh+3,17,2,150);
    viva(cx-8,y-2,17,vh+5,.5,function(t){q(cx-7,y-2,14,1,T[4]);q(cx-6,y-1,12,vh+1,T[2]);q(cx+5,y-1,1,vh+1,T[1]);vidrio(cx-5,y,10,vh,t,3);if(ab){q(cx-8,y,3,vh,cc[2]);q(cx-8,y,1,vh,cc[3]);q(cx+5,y,3,vh,cc[1]);for(var u=y+1;u<y+vh;u+=2){q(cx-7,u,2,1,cc[1]);q(cx+6,u,1,1,cc[0])}}
     q(cx-8,y+vh,17,2,T[3]);q(cx-8,y+vh,17,1,T[4]);barandal(cx-8,y+vh-6,16,6);if(fl<5)flores(cx-7,y+vh-6,fl<2?14:9,fl)});escurre(cx-5,y+vh+3,9,6,206)});
   /* tendedero de balcón a balcón */if(A.length>2&&vh>=9){var a=ri(0,A.length-2),x0=A[a]+9,x1=A[a+1]-8;if(x1-x0>5){cable(x0-1,y+3,x1,y+3,1,C("#c8c0c8"));for(var u=x0;u<x1-3;u+=5){var c=RP(de(TELA));q(u,y+4,4,ri(4,6),c[2]);q(u,y+4,1,4,c[3])}}}}
  if(L.w>90)mufa(L.x+L.w-9,L.y0-2,L.gy)},
 /* colonial: cantera, arcos, faroles */
 colonial:function(L){var R=L.R,up=L.gy-L.y0,K=RP(L.cantera||"#a89684"),x=L.x,w=L.w,i;pared(x,L.y0,w,L.yb,R,{gp:L.gp});cornisa(x,L.y0,w,K,1);
  for(i=L.y0+6;i<L.yb-6;i+=5){var a=((i-L.y0)/5&1)?6:4;q(x,i,a,4,K[2]);q(x,i,a,1,K[3]);q(x+a-1,i,1,4,K[1]);q(x+w-a,i,a,4,K[1]);q(x+w-a,i,a,1,K[2])}
  var f=up>=42?2:1,fh=Math.floor((up-6)/f),A=modulos(L,ri(24,28),7);for(var j=0;j<f;j++){var y=L.y0+7+j*fh,vh=fh-6;A.forEach(function(cx,n){var bal=A.length>4&&n%3===1;viva(cx-(bal?9:7),y-1,bal?18:14,vh+4,.55,function(t){q(cx-6,y+1,12,vh,K[3]);q(cx-4,y-1,8,2,K[3]);q(cx-5,y,10,1,K[3]);q(cx+5,y+1,1,vh,K[1]);q(cx-1,y-1,2,2,K[4]);vidrio(cx-4,y+2,8,vh-2,t,3);q(cx-3,y+1,6,1,t==="off"?VO[0]:LV[t][1]);q(cx-7,y+vh,14,2,K[3]);q(cx-7,y+vh,14,1,K[4]);q(cx-7,y+vh+2,14,1,K[0]);if(bal){q(cx-8,y+vh,17,2,K[3]);q(cx-8,y+vh,17,1,K[4]);barandal(cx-8,y+vh-6,17,6);flores(cx-6,y+vh-6,9,n)}});
    if(n<A.length-1&&vh>9){var fx=(cx+A[n+1])>>1;farol(fx,y+3)}else if(n<A.length-1&&n%2)q((cx+A[n+1])>>1,y+2,1,4,R[1])});if(j)q(x+6,y-3,w-12,1,K[2])}
  q(x+4,L.gy-2,w-8,2,K[3]);q(x+4,L.gy-2,w-8,1,K[4]);som(x+4,L.gy,w-8,1,150)},
 /* departamentos de los setenta: balcón corrido, celosía y cubo de escalera */
 depto:function(L){var R=L.R,up=L.gy-L.y0,x=L.x,w=L.w,A=RP(L.acento),j,i;pared(x,L.y0,w,L.yb,R,{limpio:1});q(x,L.y0,w,1,R[4]);q(x,L.y0+1,w,3,R[3]);q(x,L.y0+4,w,1,R[0]);
  var esc=w>104,ex=si(.5)?x+5:x+w-19,xx=esc&&ex<x+20?x+21:x+2,ww=esc?w-23:w-4,f=up>=30?2:1,fh=Math.floor((up-4)/f);
  if(esc){/* cubo con celosía: prende por entrepisos */q(ex-1,L.y0+4,16,up-4,R[3]);q(ex+14,L.y0+4,1,up-4,R[0]);for(j=0;j<f;j++)(function(y,h){viva(ex,y,14,h,.6,function(t){var c=t==="off"?VO[1]:LV.ambar[2],c2=t==="off"?VO[0]:LV.ambar[1];q(ex,y,14,h,R[2]);for(var u=0;u+4<=h;u+=5)for(var v=0;v<14;v+=5){q(ex+v,y+u,4,4,c);p(ex+v,y+u,R[1]);p(ex+v+3,y+u,R[1]);p(ex+v,y+u+3,R[1]);p(ex+v+3,y+u+3,R[1]);q(ex+v+1,y+u+1,2,1,c2)}})})(L.y0+6+j*fh,fh-3)}
  for(j=0;j<f;j++){var y=L.y0+5+j*fh,ph=Math.min(7,Math.max(5,fh>>1)),vh=fh-ph;q(xx,y,ww,vh,R[0]);var n=Math.max(1,Math.round(ww/25)),pa=ww/n;for(i=0;i<n;i++)(function(a,b){var W=b-a-3,h2=vh-1;if(W>14&&h2>7&&(i+j*2+(L.x>>4))%5===1){q(a+2,y+1,W-1,h2,R[1]);cruza(a+3,y+2,W-3,h2-1,tono(),function(){q(a+3+Math.floor((W-3)*.5),y+2,1,h2-1,C("#8a8898"))})}else if(W>12&&h2>5)viva(a+2,y+1,W-1,h2,.5,function(t){q(a+2,y+1,W-1,h2,R[1]);vidrio(a+3,y+2,W-3,h2-1,t,1);q(a+3+Math.floor((W-3)*.5),y+2,1,h2-1,C("#8a8898"))});q(a,y,2,vh,R[3]);q(a,y,1,vh,R[4])})(Math.round(xx+pa*i),Math.round(xx+pa*(i+1)));q(xx+ww-1,y,1,vh,R[0]);som(xx,y,ww,2,130);
   /* antepecho corrido con bloque calado */var py=y+vh;q(xx-1,py,ww+2,ph,A[2]);q(xx-1,py,ww+2,1,A[4]);q(xx-1,py+ph-1,ww+2,1,A[0]);for(i=0;i<n;i++){var a=Math.round(xx+pa*i),b=Math.round(xx+pa*(i+1));if((i+j)%2===(L.x>>3&1)){for(var u=a+2;u+3<b;u+=4){q(u,py+2,3,ph-4,A[0]);p(u+1,py+2,A[3])}}else{q(a+2,py+2,b-a-4,1,A[3])}q(b-1,py+1,1,ph-2,A[1])}som(xx-1,py+ph,ww+2,1,140);
   if(si(.7)){var hx=xx+ri(4,Math.max(5,ww-22));for(u=0;u<ri(2,4);u++){var c=RP(de(TELA));q(hx+u*5,py-1,4,ri(4,6),c[2]);q(hx+u*5,py-1,4,1,c[3])}}
   if(fh>13&&si(.6)){var kx=xx+ri(6,Math.max(7,ww-20));flores(kx,py-1,9,ri(0,3))}}
  if(w>70){var ay=L.y0+5+fh-9;clima(esc&&ex<x+20?x+w-15:x+w-(esc?34:15),Math.max(L.y0+7,ay))}},
 /* bodega: ladrillo aparente, ventana de retícula y letrero pintado viejo */
 bodega:function(L){var R=L.R,up=L.gy-L.y0,x=L.x,w=L.w,k=RP("#8d8490"),i;pared(x,L.y0,w,L.yb,R,{lad:1});q(x,L.y0,w,3,k[3]);q(x,L.y0,w,1,k[4]);q(x,L.y0+3,w,1,k[0]);som(x,L.y0+4,w,1,150);
  var A=modulos(L,ri(38,46),5),mw=A.length>1?A[1]-A[0]:w-8,vw=Math.min(30,mw-10),vh=up-13,anun=A.length>2?ri(0,A.length-1):-1;
  A.forEach(function(cx,n){if(n){q(cx-(mw>>1)-2,L.y0+4,4,L.yb-L.y0-5,R[3]);for(var u=L.y0+4;u<L.yb-3;u+=4)q(cx-(mw>>1)-2,u+3,4,1,R[1]);q(cx-(mw>>1)+1,L.y0+4,1,L.yb-L.y0-5,R[0])}
   if(n===anun&&vh>=8){var s=de(["HARINAS","HILOS","JABON","SODA","TABACO","MUEBLES"]);while(s.length*4+3>mw-8)s=s.slice(0,-1);var ww=s.length*4+5;luz(cx-(ww>>1),L.y0+7,ww,vh+1,C("#c8b8a0"),74);tx(s,cx-(ww>>1)+3,L.y0+9+((vh-8)>>1),C("#6a3a40"));q(cx-(ww>>1)+2,L.y0+8+vh-3,ww-5,1,C("#a88a78"));return}
   if(vh<6)return;var y=L.y0+7,m=Math.floor(vw/5),X=cx-((m*5)>>1);viva(X-1,y-1,m*5+2,vh+3,.45,function(t){q(X-1,y-2,m*5+2,2,k[2]);q(X-1,y,m*5+2,vh+1,HI);for(var a=0;a<m;a++)for(var b=0;b*4+3<=vh;b++){var z=hs(X+a*3,y+b*5),c=t==="off"?VO[z<.25?0:z>.8?3:z>.6?2:1]:LV[t][z<.16?0:z<.4?1:z>.86?3:2];q(X+a*5,y+b*4,4,3,c);if(z>.9)p(X+a*5+1,y+b*4+1,HI)}q(X-2,y+vh,m*5+4,1,k[4]);q(X-2,y+vh+1,m*5+4,1,k[1])});escurre(X,y+vh+2,m*5,7,200)});
  q(x,L.gy-3,w,2,k[2]);q(x,L.gy-3,w,1,k[3]);som(x,L.gy-1,w,1,150);bajante(x+w-6,L.y0+3,L.yb-1,"#6a7a7a")},
 /* casa de barrio: color parejo, ventana grande con protección, azulejo y segundo piso a medio terminar */
 casa:function(L){var R=L.R,up=L.gy-L.y0,x=L.x,w=L.w,ob=L.obra&&up>12;pared(x,L.y0,w,L.yb,R,{gp:L.gp});
  if(ob){/* block gris sin aplanar */var k=RP("#8a8690");q(x,L.y0,w,up-2,k[1]);for(var j=0;j*5<up-2;j++)for(var i=-(j&1)*5;i<w;i+=10){var a=Math.max(0,i),b=Math.min(w,i+9);q(x+a,L.y0+j*5,b-a,Math.min(4,up-2-j*5),k[hs(i+x,j)<.3?1:2]);if(hs(i+x,j)>=.3)q(x+a,L.y0+j*5,b-a,1,k[3])}q(x,L.y0,4,up,k[3]);q(x+3,L.y0,1,up,k[0]);q(x+w-4,L.y0,4,up,k[2]);q(x+w-4,L.y0,1,up,k[0]);q(x,L.gy-3,w,2,k[4]);q(x,L.gy-1,w,1,k[0]);q(x+w-1,L.y0,1,up,k[0])}else{q(x,L.y0,w,1,R[4]);q(x,L.y0+1,w,2,R[3]);q(x,L.y0+3,w,1,R[0]);var fr=RP(L.friso);q(x,L.gy-3,w,3,fr[2]);q(x,L.gy-3,w,1,fr[3]);som(x,L.gy,w,1,150)}
  var f=up>=40?2:1,fh=Math.floor((up-5)/f),A=modulos(L,ri(27,34),3);for(var g=0;g<f;g++){var y=L.y0+6+g*fh,vh=Math.min(12,fh-7),z0=ri(0,2);var pas=si(.7)?ri(0,A.length-1):-1;A.forEach(function(cx,i){var ty=(i+z0)%3,W=ty===1?8:16,X=cx-(W>>1);if(vh<5)return;
    if(ob&&ty===1){/* hueco sin ventana, con lona azul */q(X,y,W,vh+1,HI);q(X+1,y+1,W-2,vh-1,C("#3f6a94"));q(X+1,y+1,2,vh-1,C("#5a8ab4"));q(X+4,y+3,1,vh-4,C("#2c4a70"));return}
    var tr=ob?RP("#8a8690"):RP(L.friso);if(ty===2&&!ob&&vh>8){tele(X+1,y,W-2,vh-1,function(){reja(X+1,y,W-2,vh-1,0)});q(X,y-1,W,1,tr[4]);q(X,y,1,vh,tr[3]);q(X+W-1,y,1,vh,tr[1]);q(X-1,y+vh-1,W+2,2,tr[3])}
    else if(ty===0&&vh>8&&i===pas){q(X-1,y-2,W+2,vh+3,tr[3]);q(X+W,y-1,1,vh+2,tr[1]);cruza(X,y,W,vh-1,"calido",function(){reja(X,y,W,vh-1,1)});q(X-1,y+vh-1,W+2,2,tr[4]);q(X-1,y+vh+1,W+2,1,tr[0])}
    else viva(X-1,y-2,W+2,vh+5,.5,function(t){q(X-1,y-2,W+2,vh+3,tr[3]);q(X+W,y-1,1,vh+2,tr[1]);vidrio(X,y,W,vh-1,t,W>10?1:0);reja(X,y,W,vh-1,(i+z0)%3);q(X-1,y+vh-1,W+2,2,tr[4]);q(X-1,y+vh+1,W+2,1,tr[0])});
    escurre(X+1,y+vh+3,W-2,5,208);if(ty===1&&w>60)clima(X-1,y+vh-(vh>8?0:3)-0)})}
  if(!ob&&si(.5)){var py=L.gy+1;}mufa(x+w-6,L.y0-3,L.gy+2)},
 /* vidrio: muro cortina, ductos, franja de luz y pantalla */
 vidrio:function(L){var R=L.R,up=L.gy-L.y0,x=L.x,w=L.w,nc=L.neon,i,j;q(x,L.y0,w,L.yb-L.y0,R[2]);q(x,L.y0,w,3,R[3]);q(x,L.y0,w,1,R[4]);q(x,L.y0+3,w,1,HI);
  var y=L.y0+4,h=up-6,pw=7,ph=Math.max(5,Math.floor(h/Math.max(1,Math.round(h/8)))),pant=w>84&&h>=14,sw=pant?ri(30,38):0,sx=si(.5)?x+9:x+w-sw-9,n=Math.floor((w-12)/pw),x0=x+((w-n*pw)>>1);
  q(x0-1,y,n*pw+1,h,HI);for(j=0;j*ph<h-2;j++)for(i=0;i<n;i++){var X=x0+i*pw,Y=y+j*ph,z=hs((i+x)>>2,j+x)*.65+hs(i+x,j*3)*.35,hh=Math.min(ph-1,h-j*ph);if(pant&&X+pw>sx-2&&X<sx+sw+2)continue;var t=z<.24?"cian":z>.8?"ambar":null;q(X,Y,pw-1,hh,t?LV[t][z<.12||z>.88?2:1]:VO[(i+j*2)%7<2?2:1]);if(t){q(X,Y,pw-1,1,LV[t][1]);q(X,Y+hh-2,3,2,LV[t][0])}else if((i+j*2)%7<2)q(X,Y,2,hh,VO[3])}
  for(var v=0;v<3;v++){var a=x0+ri(0,n-1)*pw,b=y+ri(0,Math.max(0,Math.floor(h/ph)-1))*ph;if(pant&&a+pw>sx-2&&a<sx+sw+2)continue;var o2=si(.5);mueve(a,b,pw-1,ph-1,2,2,1,ri(9,30),rd()*30,function(k){var e=k?!o2:o2;q(a,b,pw-1,ph-1,e?LV.cian[2]:VO[1]);if(e)q(a,b,pw-1,1,LV.cian[3]);else q(a,b,1,ph-1,VO[2])})}
  /* franja de luz */q(x,L.gy-3,w,3,HI);q(x+3,L.gy-2,w-6,1,C(nc));q(x+3,L.gy-1,w-6,1,C(mix(nc,"#181430",.5)));
  if(pant){pantalla(sx,y,sw,h-1,nc)}
  /* ductos por fuera */var D=RP("#6c7088"),dx=sx>x+w/2?x+2:x+w-7;q(dx-1,L.y0+2,7,L.yb-L.y0-3,INK);q(dx,L.y0+2,5,L.yb-L.y0-3,D[2]);q(dx,L.y0+2,1,L.yb-L.y0-3,D[4]);q(dx+4,L.y0+2,1,L.yb-L.y0-3,D[0]);for(i=L.y0+9;i<L.yb-4;i+=11){q(dx-1,i,7,2,D[1]);q(dx-1,i,7,1,D[3])}},
 /* deco: pilastras escalonadas, ojos de buey y marquesina de focos */
 deco:function(L){var R=L.R,up=L.gy-L.y0,x=L.x,w=L.w,c=x+(w>>1),T=RP(L.friso),i;pared(x,L.y0,w,L.yb,R,{gp:L.gp,limpio:1});q(x,L.y0,w,1,R[4]);q(x,L.y0+1,w,2,R[3]);q(x,L.y0+3,w,1,R[0]);q(x+4,L.y0+6,w-8,1,T[3]);q(x+4,L.y0+8,w-8,1,T[2]);
  var cw=Math.min(w-20,Math.max(40,(L.sign||"").length*6+20));L.cx=c;L.cw=cw;for(i=0;i<3;i++){q(c-(cw>>1)-i*4-1,L.y0+2,3,up-2,R[3]);q(c-(cw>>1)-i*4-1,L.y0+2,1,up-2,R[4]);q(c-(cw>>1)-i*4+1,L.y0+2,1,up-2,R[0]);q(c+(cw>>1)+i*4-1,L.y0+2,3,up-2,R[2]);q(c+(cw>>1)+i*4-1,L.y0+2,1,up-2,R[4]);q(c+(cw>>1)+i*4+1,L.y0+2,1,up-2,R[0])}
  var lado=(w-cw)/2-14;if(lado>14)[x+4,c+(cw>>1)+11].forEach(function(a){var n=Math.floor((lado+4)/17);for(var k=0;k<n;k++){var X=a+k*17+2,y=L.y0+12,h=Math.min(up-22,16);if(h>=8){if(k%3===2){/* tablero en relieve entre pares de ventanas */q(X+2,y,8,h,R[1]);q(X+2,y,8,1,R[0]);q(X+3,y+1,6,h-1,T[2]);q(X+3,y+1,1,h-1,T[3]);for(var u=0;u<3;u++)q(X+5,y+2+u*Math.floor((h-3)/3),2,2,R[1]);continue}viva(X,y,12,h,.55,function(t){q(X,y,12,h,T[3]);vidrio(X+1,y+1,10,h-2,t,2);q(X+11,y,1,h,T[1]);p(X,y,R[2]);p(X+11,y,R[2]);q(X+4,y+1,1,h-2,HI);q(X+7,y+1,1,h-2,HI)})}}});
  /* marquesina */var my=L.gy-8;som(c-(cw>>1)-10,my+7,cw+22,3,130);q(c-(cw>>1)-11,my-1,cw+22,8,INK);q(c-(cw>>1)-10,my,cw+20,6,T[2]);q(c-(cw>>1)-10,my,cw+20,1,T[4]);q(c-(cw>>1)-10,my+5,cw+20,1,T[0]);mueve(c-(cw>>1)-9,my+2,cw+18,2,3,0,5,0,0,function(k){for(var i=0;i<cw+17;i+=4){var e=((i>>2)+k)%3===0;q(c-(cw>>1)-9+i,my+2,2,2,C(e?"#ffe07a":"#a8703a"))}})}};
function farol(x,y){q(x-1,y-2,3,1,HI);q(x-2,y-1,5,1,HI);q(x-1,y,3,4,C("#ffc85a"));q(x-1,y,1,4,C("#e09a3c"));q(x-2,y+4,5,1,HI);q(x,y+5,1,2,HI)}
/* pantalla publicitaria: barras, ajolote, precios (se turnan) */
function pantalla(x,y,w,h,nc){q(x-2,y-1,w+4,h+2,INK);q(x-1,y,w+2,h,C("#4a4c64"));q(x-1,y,w+2,1,C("#8a8ca8"));var v=ri(0,2),s=de(["2X1","HOY","NEO","SOL"]);mueve(x,y+1,w,h-2,6,0,3,ri(0,9),0,function(k){var a=C("#1c1a4a"),b=C(nc),c=C(mix(nc,"#1c1a4a",.55));q(x,y+1,w,h-2,a);for(var i=y+1;i<y+h-1;i+=2)q(x,i,w,1,C("#241f58"));
  if(v===0){for(i=0;i<w-2;i+=4){var hh=2+Math.floor(hs(i*3,k*7+1)*(h-6));q(x+1+i,y+h-2-hh,3,hh,i%8?c:b);q(x+1+i,y+h-2-hh,3,1,C("#ffe07a"))}}
  else if(v===1){var X=x+((w-11)>>1)+[0,1,2,2,1,0][k],m=GRA[2];mp(X,y+Math.max(1,(h-9)>>1)+(k%3===1?1:0),m,{k:C("#5a1c58"),a:C("#ff8ac0"),c:C("#ff4f94")});p(x+3+k,y+3,C("#6ae0f0"));p(x+w-5,y+h-4-k,C("#6ae0f0"));q(x+w-4,y+h-3-k,1,1,C("#6ae0f0"))}
  else{var W=s.length*6-1,X2=x+((w-W)>>1);if(k<3){tg(s,X2+1,y+((h-7)>>1)+1,c);tg(s,X2,y+((h-7)>>1),C("#ffe04a"))}else{q(x+k*4-10,y+1,6,h-2,b);tg(s,X2,y+((h-7)>>1),b)}}});foco(x+(w>>1),y+(h>>1),30,nc,.14)}
/* nave industrial: lámina o block, y módulos que cuentan qué se hace adentro */
EST.nave=function(L){var R=L.R,x=L.x,w=L.w,H=L.yb-L.y0,i,j,k=RP("#777a8c"),bl=si(.4);
 if(bl){q(x,L.y0,w,H,R[1]);for(j=0;j*6<H;j++)for(i=-(j&1)*6;i<w;i+=12){var a0=Math.max(0,i),b0=Math.min(w,i+11),z=hs(i+x,j*3+w)*.4+hs((i+x)>>5,j>>1)*.6;q(x+a0,L.y0+j*6,b0-a0,5,z<.3?mixI(R[1],R[2]):z>.74?mixI(R[2],R[3]):R[2]);q(x+a0,L.y0+j*6,b0-a0,1,z<.3?R[2]:R[3])}}
 else{q(x,L.y0,w,H,R[2]);for(i=0;i<w;i+=6){q(x+i,L.y0,1,H,R[3]);q(x+i+4,L.y0,2,H,R[1])}for(i=0;i<w/40;i++){var cx0=x+Math.floor(rd()*w/6)*6;for(j=0;j<ri(2,4);j++)q(cx0+j*6+1,L.y0+4,3,ri(4,14),RP("#7a4a38")[j&1?1:2])}}
 q(x,L.y0,w,3,k[2]);q(x,L.y0,w,1,k[4]);q(x,L.y0+3,w,1,HI);q(x,L.gy-2,w,2,k[2]);q(x,L.gy-2,w,1,k[3]);q(x,L.gy,w,1,R[0]);
 for(i=0;i<w;i++)for(j=0;j<4;j++)p(x+i,L.yb-6+j,(i+j)%8<4?C("#b0863a"):C("#2c2638"));q(x,L.yb-7,w,1,R[0]);q(x,L.yb-2,w,2,HI);
 var n=Math.max(1,Math.floor((w-8)/38)),pa=(w-8)/n,ar=["ven","ext","tub","ven","letra"],ab=["pta","cor","tab","tar","silo","cor"],A1=[],A2=[];for(i=0;i<n;i++){A1.push(ar[(i+(x>>3)+w)%5]);var u;do{u=saca("nav",ab)}while(i&&u===A2[i-1]);A2.push(u)}
 A1.forEach(function(t,i){var cx=Math.round(x+4+pa*(i+.5)),y=L.y0+8,gy=L.gy+3,h=L.yb-7-gy;
  if(t==="ven")viva(cx-15,y-1,30,14,.6,function(e){q(cx-14,y-1,28,1,k[1]);q(cx-14,y,28,12,HI);for(var a=0;a<4;a++)for(var b=0;b<2;b++){var z=hs(cx+a*3,b+y);q(cx-13+a*7,y+1+b*5+b,6,5,e==="off"?VO[z<.3?1:2]:LV.ambar[z<.25?1:z>.8?3:2]);if(e==="off"&&z>.3)q(cx-13+a*7,y+1+b*5+b,2,3,VO[3])}q(cx-15,y+12,30,1,k[4])});
  else if(t==="ext")[-10,1].forEach(function(d){q(cx+d-1,y-1,12,12,INK);q(cx+d,y,10,1,k[4]);mueve(cx+d,y+1,10,9,4,0,10,ri(0,8),0,function(f){q(cx+d,y+1,10,9,k[1]);ell(cx+d+4.5,y+5,4,4,HI);if(f%2){lin(cx+d+2,y+2,cx+d+7,y+8,k[3]);lin(cx+d+7,y+2,cx+d+2,y+8,k[2])}else{q(cx+d+4,y+1,2,9,k[3]);q(cx+d+1,y+5,8,1,k[2])}q(cx+d+4,y+5,2,1,k[4])})});
  else if(t==="tub")[-10,-4,2].forEach(function(d,u){var T=RP(["#7c7f92","#8a5a44","#5f7f88"][u]),yb=L.yb-7;q(cx+d-1,L.y0+4,6,yb-L.y0-4,INK);q(cx+d,L.y0+4,4,yb-L.y0-4,T[2]);q(cx+d,L.y0+4,1,yb-L.y0-4,T[4]);q(cx+d+3,L.y0+4,1,yb-L.y0-4,T[0]);q(cx+d-1,y+2+u*7,6,3,T[1]);q(cx+d-1,y+2+u*7,6,1,T[3]);q(cx+d-1,gy+6-u*2,6,3,T[1]);q(cx+d-1,gy+6-u*2,6,1,T[3])});
  else{var s=de(["B1","A7","C3","N4"]);q(cx-10,y-1,20,13,mixI(R[1],R[0]));tg(s,cx-6,y+2,C("#a89a8c"));q(cx+12,y+1,5,5,INK);q(cx+13,y+2,3,3,C("#c8c4c0"));p(cx+14,y+3,C("#c83c3c"))}
  t=t==="tub"?"na":A2[i];if(h<=10)return;
  if(t==="cor"){q(cx-13,gy,26,h,INK);cortina(cx-12,gy+1,24,h-1,ri(0,9))}
  else if(t==="pta"){puerta(cx-6,gy,12,h,"#5a6a70",0);q(cx-7,gy-2,14,1,C("#ffb84a"));q(cx+9,gy+2,7,8,INK);q(cx+10,gy+3,5,6,C("#c89838"));q(cx+12,gy+4,1,2,INK);p(cx+12,gy+7,INK)}
  else if(t==="tab"){/* transformador con foquitos */q(cx-11,gy+1,22,h-1,INK);[-10,0].forEach(function(d,u){q(cx+d,gy+2,9+u,h-2,k[2]);q(cx+d,gy+2,9+u,1,k[4]);q(cx+d,gy+2,1,h-2,k[3]);for(var b=0;b<3;b++)q(cx+d+2,gy+h-8+b*2,5,1,k[0]);q(cx+d+2,gy+4,5,4,C("#2a2844"));q(cx+d+3,gy+5,3,1,C(u?"#e8a83c":"#4ac8d0"))});mueve(cx-9,gy+h-3,19,2,4,0,2.5,ri(0,9),0,function(f){q(cx-8,gy+h-3,2,1,C(f<2?"#4ae07a":"#2c5a48"));q(cx+3,gy+h-3,2,1,C(f%2?"#ff5a4a":"#6a2c3c"))})}
  else if(t==="tar"){/* tarimas con cajas */[[-14,0],[0,1]].forEach(function(e,u){var c=RP(u?"#8a6a48":"#9a7850"),X=cx+e[0],hh=u?9:13;q(X-1,L.yb-9-hh,14,hh+3,INK);for(var b=0;b*4<hh;b++){q(X,L.yb-8-hh+b*4,12,Math.min(4,hh-b*4),c[2]);q(X,L.yb-8-hh+b*4,12,1,c[3]);q(X+5+(b&1)*2,L.yb-8-hh+b*4,2,Math.min(4,hh-b*4),c[1])}q(X-1,L.yb-7,14,2,C("#5e4636"))})}
  else if(t==="silo"){/* tanque con escalerilla */q(cx-9,gy-1,18,h+1,INK);q(cx-8,gy,16,h,k[2]);q(cx-8,gy,4,h,k[3]);q(cx-7,gy+1,1,h-2,k[4]);q(cx+4,gy,4,h,k[1]);q(cx-8,gy+5,16,1,k[1]);q(cx-8,gy+11,16,1,k[1]);q(cx-2,gy,1,h,k[0]);q(cx+2,gy,1,h,k[0]);for(var b2=1;b2<h;b2+=3)q(cx-2,gy+b2,5,1,k[0]);q(cx+4,gy+7,3,3,C("#c89838"))}})};
/* cuartos de azotea en grande: lámina con piedras, lavadero, boiler, ropa y puertas sin número */
EST.cuartos=function(L){var R=L.R,x=L.x,w=L.w,y=L.y0,yb=L.yb,H=yb-y,i;pared(x,y,w,yb,R,{});q(x,y,w,1,R[4]);q(x,y+1,w,1,R[3]);q(x,y+2,w,1,R[0]);som(x,y+3,w,1,160);q(x,yb-5,w,4,R[1]);
 var K=["pta","ven"],m=Math.floor((w-8)/20),ex=["lav","boi","rop","ven","esc","mac","pta"];while(K.length<m)K.push(saca("cua",ex,function(e){return K.indexOf(e)<0||e==="ven"})||"ven");for(i=K.length-1;i>0;i--){var j=ri(0,i),t=K[i];K[i]=K[j];K[j]=t}
 var pa=(w-8)/K.length;K.forEach(function(k,i){var c=Math.round(x+4+pa*(i+.5)),b=yb-1;
  if(k==="pta"){var P=RP(de(["#5a7a86","#8a5a48","#5f7a5a","#7a4a5a"]));q(c-7,b-20,14,20,R[0]);q(c-6,b-19,12,19,P[2]);q(c-6,b-19,1,19,P[3]);q(c+5,b-19,1,19,P[1]);q(c-4,b-17,8,6,P[1]);q(c-4,b-8,8,6,P[1]);q(c-4,b-17,8,1,P[0]);p(c+3,b-9,C("#e0b868"));mueve(c-2,b-24,5,4,2,3,1,ri(5,11),rd()*9,function(f){q(c-1,b-24,3,1,HI);q(c-1,b-23,3,2,C(f?"#7a5a4a":"#ffc648"))})}
  else if(k==="ven")ventanaB(c-7,y+7,14,9,L,ri(0,2));
  else if(k==="lav"){pon(sLavadero(),c-12,b-21);gota(c-4,b-19,5)}
  else if(k==="boi"){var a=RP("#a09ca8");q(c-5,b-19,10,18,INK);q(c-4,b-18,8,15,a[2]);q(c-4,b-18,2,15,a[3]);q(c+2,b-18,2,15,a[1]);q(c-4,b-18,8,1,a[4]);q(c-1,b-23,2,5,a[1]);q(c-1,b-23,8,2,a[1]);q(c-2,b-6,4,2,HI);q(c-1,b-5,2,1,C("#4aa8e8"));q(c+4,b-14,4,1,C("#a0603c"));q(c+7,b-14,1,13,C("#a0603c"))}
  else if(k==="rop"){cable(c-9,y+7,c+9,y+7,2,C("#c8c0c8"));for(var u=0;u<4;u++){var q0=RP(de(TELA)),h=ri(5,8);q(c-8+u*4,y+8+(u&&u<3?1:0),3,h,q0[2]);q(c-8+u*4,y+8+(u&&u<3?1:0),1,h,q0[3])}q(c-4,b-6,8,5,INK);q(c-3,b-5,6,4,C("#4a7aa8"));q(c-3,b-5,6,1,C("#8ab0d0"))}
  else if(k==="esc")pon(sEscalera(H-3),c-4,y+2);
  else{pon(sMaceta(ri(0,29)),c-13,b-19);pon(sMaceta(ri(0,29)),c-1,b-19)}})};
/* mausoleo: columnas, reja, cruz, veladoras y cempasúchil */
EST.mausoleo=function(L){var K=L.R,x=L.x,w=L.w,y=L.y0,yb=L.yb,c=x+(w>>1),i,H=yb-y;q(x,y,w,H,K[2]);for(i=0;i*7<H;i++){q(x,y+i*7,w,1,K[1]);for(var u=(i&1)*8;u<w;u+=16)q(x+u,y+i*7,1,7,K[1]);if(i%2)q(x+ri(0,w-20),y+i*7+1,15,5,mixI(K[1],K[2]))}
 q(x,y,w,2,K[4]);q(x,y+2,w,3,K[3]);q(x,y+5,w,1,K[0]);som(x,y+6,w,2,150);/* frontón */for(i=0;i<11;i++){q(c-30+i*3-(i?0:0),y+17-i,60-i*6,1,i===10?K[4]:K[3]);p(c-30+i*3,y+17-i,K[4]);p(c-30+i*3+1,y+17-i,K[4])}q(c-31,y+18,62,2,K[4]);q(c-31,y+20,62,1,K[0]);q(c-1,y+9,3,7,K[1]);q(c-3,y+11,7,2,K[1]);
 [c-28,c-18,c+13,c+23].forEach(function(X){q(X,y+21,6,yb-y-25,K[3]);q(X,y+21,1,yb-y-25,K[4]);q(X+4,y+21,2,yb-y-25,K[1]);q(X-1,y+21,8,2,K[3]);q(X-1,yb-5,8,3,K[3]);q(X-1,yb-5,8,1,K[4])});
 q(c-10,y+23,21,yb-y-26,HI);q(c-8,y+25,17,yb-y-28,C("#4a2a34"));q(c-6,yb-16,13,12,C("#8a4a2c"));mueve(c-8,yb-14,17,11,3,5,7,ri(0,50),0,function(k){for(var j=0;j<5;j++){var X=c-7+j*3,h=2+(j*7%3);q(X,yb-4-h,2,h,C("#d8cdb0"));q(X,yb-6-h-(k+j)%2,1,2,C("#ffc84a"));p(X,yb-5-h,C("#ff8a3a"))}});for(i=c-10;i<c+11;i+=3)q(i,y+23,1,yb-y-26,HI2);q(c-10,y+34,21,1,HI2);
 q(x,yb-3,w,3,K[1]);q(x,yb-3,w,1,K[3]);for(var X=x+4;X<x+w-4;X+=ri(4,7))if(X<c-12||X>c+9){q(X,yb-5,4,3,C("#c8702c"));q(X+1,yb-6,2,2,C("#e89a3c"));p(X+3,yb-3,C("#4a7a44"))}
 foco(c,yb-8,26,"#ffa040",.2);[x+9,x+w-20].forEach(function(X){q(X,y+24,11,14,K[1]);q(X,y+24,11,1,K[0]);q(X+1,y+25,9,12,K[3]);q(X+3,y+28,5,1,K[1]);q(X+2,y+30,7,1,K[1]);q(X+3,y+32,5,1,K[1]);farol(X+5,y+12)})};
/* casa del terror: tablas chuecas, ventanas verdes y entrada en forma de calavera */
EST.terror=function(L){var R=L.R,x=L.x,w=L.w,y=L.y0,yb=L.yb,c=x+(w>>1),i,H=yb-y,T=RP("#6a4a5c");for(i=0;i<w;i+=7){var z=hs(i,w);q(x+i,y,7,H,z<.3?R[1]:z>.8?R[3]:R[2]);q(x+i,y,1,H,R[0]);q(x+i+1,y,1,H,z>.3?R[3]:R[2]);if(z>.5)q(x+i+3,y+Math.floor(z*H*.8),2,3,R[0])}
 q(x,y,w,4,T[3]);q(x,y,w,1,T[4]);q(x,y+4,w,2,HI);for(i=0;i<w;i+=ri(9,16)){var l=ri(3,8);q(x+i,y+4,3,l,T[1]);q(x+i+1,y+4+l,1,2,T[1])}
 var n=Math.floor((w/2-46)/38);for(var s=0;s<2;s++)for(i=0;i<n;i++)(function(cx){viva(cx-9,y+12,20,22,.6,function(t){q(cx-8,y+13,17,19,T[2]);q(cx-8,y+13,17,1,T[4]);q(cx-6,y+15,13,15,HI);if(t!=="off"){q(cx-5,y+16,11,13,LV.verde[1]);q(cx-4,y+17,8,9,LV.verde[2]);if(hs(cx,3)<.5){q(cx-2,y+20,5,4,LV.verde[0]);q(cx-3,y+24,7,5,LV.verde[0])}}q(cx-1,y+15,2,15,HI);lin(cx-9,y+28,cx+9,y+22,T[3]);lin(cx-9,y+29,cx+9,y+23,T[2]);lin(cx-9,y+30,cx+9,y+24,T[1])})})(s?c+66+i*38:c-66-i*38);
 /* boca: la calavera es la puerta, con contorno de tinta */var K=RP("#94868c");ell(c,yb-27,29,23,INK);q(c-21,yb-16,43,16,INK);ell(c,yb-27,27,21,K[1]);ell(c-2,yb-29,24,18,K[2]);ell(c-7,yb-37,13,7,K[3]);q(c-19,yb-14,39,14,K[2]);q(c-19,yb-14,2,14,K[3]);q(c+16,yb-14,4,14,K[1]);q(c-22,yb-22,3,5,K[1]);q(c+20,yb-22,3,5,K[0]);
 /* grietas del cráneo */lin(c+6,yb-47,c+3,yb-42,K[0]);lin(c+3,yb-42,c+7,yb-38,K[0]);lin(c+3,yb-42,c-1,yb-40,K[0]);
 [c-11,c+11].forEach(function(X){ell(X,yb-27,8,7,INK)});q(c-2,yb-20,2,5,INK);q(c+1,yb-20,2,5,INK);
 mueve(c-19,yb-34,39,14,3,5,4,3,0,function(k){[c-11,c+11].forEach(function(X){ell(X,yb-27,8,7,INK);if(k<2){ell(X+(k?1:0),yb-27,3,2.6,C("#c8283c"));q(X-1+(k?1:0),yb-28,2,2,C("#ff6a4a"))}else q(X-3,yb-27,7,1,C("#c8283c"))})});
 q(c-15,yb-13,31,13,C("#1c1026"));q(c-13,yb-9,27,9,C("#3a1430"));q(c-10,yb-5,21,5,C("#6a2034"));q(c-10,yb-5,21,1,C("#a83848"));for(i=0;i<6;i++){q(c-15+i*5+(i>2?1:0),yb-14,4,5,K[3]);q(c-15+i*5+(i>2?1:0),yb-10,4,1,K[1])}q(c-15,yb-3,3,3,K[2]);q(c+13,yb-3,3,3,K[2]);
 /* antorchas verdes a los lados */[c-38,c+37].forEach(function(X,u){q(X-1,yb-24,3,16,INK);q(X,yb-23,1,14,C("#7a5a48"));q(X-3,yb-27,7,4,INK);q(X-2,yb-26,5,2,C("#6a687e"));mueve(X-4,yb-39,9,13,4,0,8,u*2+1,0,function(k){var a=C("#3aa858"),b=C("#8af070"),d=[0,1,0,-1][k];q(X-2,yb-31,5,4,a);q(X-1+d,yb-34,3,3,a);p(X+d,yb-36+(k&1),a);q(X-1,yb-30,3,3,b);p(X+d,yb-32,b);if(k===2)p(X-2,yb-35,a)});foco(X,yb-30,20,"#5af07a",.14)});
 /* taquilla */if(w>220){var tx0=x+Math.round(w*.13);q(tx0-1,yb-29,44,28,INK);for(i=0;i<42;i+=6){q(tx0+i,yb-28,3,6,C("#8c3044"));q(tx0+i+3,yb-28,3,6,C("#a89c98"))}q(tx0,yb-22,42,2,C("#2a1a34"));q(tx0,yb-20,42,20,T[1]);q(tx0+11,yb-19,20,10,HI);q(tx0+12,yb-18,18,8,LV.ambar[1]);gente(tx0+18,yb-19,3,0);q(tx0+8,yb-10,26,1,T[4]);q(tx0+4,yb-9,34,7,C("#3a1c3c"));tx("BOLETOS",tx0+7,yb-8,C("#e0b868"));
  /* fantasma pintado en las tablas */mp(x+w-Math.round(w*.13)-26,yb-27,["....aaaaaaaa....","..aaaaaaaaaaaa..",".aaaaaaaaaaaaaa.",".aaakkaaaakkaaa.","aaaakkaaaakkaaaa","aaaaaaaaaaaaaaaa","aaaaaakkkkaaaaaa","aaaaaaakkaaaaaaa",".aaaaaaaaaaaaaaa",".aaaaaaaaaaaaaa.","..aaaaaaaaaaaaa.","...aaaaaaaaaaaa.",".....aaaaaaaaaaa",".......aaa..aaaa","............aa.."],{a:C("#8f8aa8"),k:C("#1c1026")})}
 q(x,yb-2,w,2,HI);foco(c,yb-24,34,"#ff4a5a",.16)};
var VEN={CASINO:"deco",PALENQUE:"deco",MERCADO:"colonial",MAUSOLEO:"mausoleo",FAMILIA:"mausoleo","CASA DEL TERROR":"terror","PELIGRO ALTO VOLTAJE":"nave"};
var COLOR={vecindad:["#9c6a48","#8c5068","#4f6e96","#8f7c46","#437a76"],colonial:["#9a5a48","#a08a5c","#66789a","#a07a5a"],depto:["#8a8694","#76897f","#9c8c7c","#7f7a94"],bodega:["#8c5448","#84504e","#966050"],casa:["#a85474","#48868c","#b48448","#68844c","#7666a0","#b06650","#4a6aa0"],vidrio:["#36405e","#40385c","#304a58"],deco:["#86587a","#4f6a8a","#9c6e52","#587a70"],nave:["#5a6078","#6e6268","#566a6c"],cuartos:["#9a7a64","#6f86a0","#a07a8a","#8a8a62","#8e7ea0"],mausoleo:["#7a748a"],terror:["#4a3a5a"]};
var ACEN=["#3f7c86","#a85e42","#76588c","#a08044","#4f7c5a"],GUAR=["#6a3a40","#4a4a6a","#5a4a3c","#3f5a5c","#7a4a38"],FRI=["#b8a890","#a8a4b0","#c0a07a","#90a8a0"];
var AZAR=["#4a3a6a","#3a4a6a","#5a3a5a","#4a4466","#3e3a5e","#5a4060"],NEO=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff7a3d"];
/* caseta de estacionamiento: velador, tarifa y pluma levadiza */
function caseta(L){var x=L.x,w=L.w,y=L.y0,yb=L.yb,R=L.R,i;pared(x,y,w,yb,R,{limpio:1,gp:"#4a4a66"});cornisa(x,y,w,R,0);L.gy=y+13;q(x+5,y+15,24,yb-y-22,HI);q(x+6,y+16,22,yb-y-24,LV.calido[2]);q(x+6,y+16,22,1,LV.calido[1]);gente(x+13,yb-13,4,2);q(x+5,yb-7,24,1,R[4]);q(x+17,y+16,1,4,HI);
 q(x+36,y+14,22,yb-y-15,HI);for(i=0;i<yb-y-16;i+=3){q(x+37,y+15+i,20,2,C("#6a687e"));q(x+37,y+15+i,20,1,C("#7e7c92"))}for(i=0;i<w-8;i+=8){q(x+4+i,yb-5,4,3,C("#d8cfc8"));q(x+8+i,yb-5,4,3,C("#b8443c"))}q(x+4,yb-6,w-8,1,HI);q(x+4,yb-2,w-8,1,HI)}
/* cubierta y muebles de cocina gigante (mundo de los pusheens): sin azotea ni ventanas */
function mueble(o){var w=o.w,h=o.h,hb=o.hb,rh=h-hb,R=RP("#b0a4b0"),T=RP("#a89aa8"),i;q(0,0,w,rh,T[3]);for(var k=0;k<w;k+=ri(90,150)){for(i=0;i<rh-8;i++){q(k+rh-i,4+i,14,1,mixI(T[3],T[4]));q(k+rh-i+18,4+i,3,1,mixI(T[3],T[4]))}}q(0,0,w,2,T[4]);q(0,rh-3,w,3,T[4]);q(0,rh,w,2,T[0]);q(0,rh+2,w,hb-2,R[2]);
 var n=Math.max(1,Math.round(w/60)),pa=w/n;for(i=0;i<n;i++){var a=Math.round(pa*i),b=Math.round(pa*(i+1))-a;q(a,rh+2,1,hb-2,R[0]);q(a+1,rh+2,1,hb-2,R[4]);q(a+6,rh+6,b-12,hb-14,R[3]);q(a+6,rh+6,b-12,1,R[1]);q(a+6,rh+6,1,hb-14,R[1]);q(a+7,rh+hb-9,b-13,1,R[4]);q(a+(b>>1)-5,rh+9,10,2,C("#7a7488"));q(a+(b>>1)-5,rh+9,10,1,C("#d8d0d8"))}q(0,h-4,w,4,R[0]);q(0,h-1,w,1,HI)}

/* ================= EDIFICIO COMPLETO ================= */
function parte(w,min,max){/* lotes de anchos distintos */var A=[],x=0;while(w-x>max){var n=ri(min,max);if(w-x-n<min)n=Math.max(min,w-x-min);A.push(n);x+=n}A.push(w-x);return A}
var MATS={vecindad:["imper","petatillo","concreto","loseta"],colonial:["teja","petatillo","loseta"],depto:["concreto","imper"],bodega:["lamina","concreto","lamina"],casa:["imper","concreto","petatillo"],vidrio:["placas","placas","concreto"],deco:["imper","loseta"],nave:["lamina","placas"],cuartos:["lamina","concreto","lamina","imper"],mausoleo:["loseta"],terror:["teja","lamina"]};
var MZT=["humo","antena","domos","humo"],MZI=["humo","clima","domos","gas","cachi","antena","clima","tinacos"],MZC=["clima","dron","antena","solar","domos","tinacos","gas","clima"],MZF=MAZO.concat(["pozo","pozo"]);
function arma(o,r){var w=o.w|0,h=o.h|0,hb=Math.max(12,o.hb|0),rh=h-hb;GS=Math.floor(r()*2147483647)|0;MZ=r._arq||(r._arq={});
 if(o.items===false&&o.shop===false&&o.sign==null&&o.roofSet&&w>150){mueble(o);return}
 var sg=o.sign?String(o.sign).toUpperCase():null,ve=sg?VEN[sg]:null,fijo=AZAR.indexOf(o.wall)<0,tienda=o.shop!==false&&hb>=30,lotes,i,x=0;
 if(fijo&&!sg&&o.shop===false&&w>130&&hb>=56)ve="nave";
 lotes=ve||w<150?[w]:parte(w,76,w>280?150:128);
 var sl=-1;if(sg){for(i=0;i<lotes.length;i++)if(sl<0||Math.abs(i-(lotes.length-1)/2)<Math.abs(sl-(lotes.length-1)/2)&&lotes[i]>=sg.length*4+24)sl=i}
 var nuevo=[];lotes.forEach(function(lw,k){var es=ve||saca("est",["vecindad","colonial","depto","bodega","casa","vidrio","casa","vecindad","deco"],function(e){return !(e==="deco"&&(lw<110||!tienda))&&!(e==="colonial"&&lw<84)&&!(e==="depto"&&(lw<80||hb<40))&&!(e==="bodega"&&lw<88)&&!(e==="vidrio"&&hb<40)});
  if(o.items===false&&!sg&&!tienda&&hb<36)es="cuartos";else if(rh<34&&o.items===false)es="casa";
  var baja=lotes.length>1&&k!==sl&&hb>=48&&rh>60&&si(.45)?ri(4,9):0;nuevo.push({x:x,w:lw,es:es,ba:baja});x+=lw});
 nuevo.forEach(function(n,k){var es=n.es,c=saca("c_"+es,COLOR[es]);if(fijo&&!/vidrio|colonial/.test(es))c=es==="nave"||es==="cuartos"?mix(o.wall,c,.75):mix(o.wall,c,ve?.3:.55);if(ve==="terror")c="#4a3c5c";if(ve==="mausoleo")c=mix(o.wall,"#8a8494",.4);
  var y0=rh+n.ba,yb=h,H=yb-y0,gf=Math.min(28,Math.max(22,Math.round(H*.48))),gy=H-gf<9?y0+Math.min(6,Math.max(3,H-26)):yb-gf,cas=sg&&w<80&&!tienda&&hb<36,OS={y0:y0,hb:hb},g0=GS,m0={},j;if(hb<30)gy=y0+4;for(j in MZ)m0[j]=MZ[j].slice();
  function pinta(){var L={x:n.x,w:n.w,y0:y0,gy:gy,yb:yb,R:RP(c),c:c,o:o,gp:de(GUAR),friso:de(FRI),acento:de(ACEN),neon:de(NEO),obra:si(.4),sign:k===sl?sg:null,cen:es==="deco"};clip(n.x,0,n.w,h);
   if(cas)caseta(L);else if(gy-y0<9&&es!=="cuartos"){pared(L.x,y0,L.w,yb,L.R,{gp:L.gp});cornisa(L.x,y0,L.w,L.R,0)}else EST[es](L);noclip();
   if(!/nave|mausoleo|terror|cuartos/.test(es)&&!cas){if(tienda)locales(L);else habitado(L)}
   /* cables de la calle */if(!/vidrio|nave|mausoleo|terror/.test(es)&&!cas&&gy-y0>12&&si(.7))cable(n.x,gy-3-ri(0,2),n.x+n.w-1,gy-3-ri(0,2),2,HI);
   /* junta entre casas */if(k){q(n.x-1,Math.max(y0,rh),1,h-rh,HI);som(n.x,y0,2,H,176)}
   if(L.sign){if(L.cx)neon(L.cx-(L.cw>>1),L.cw,y0+Math.max(7,((gy-8-y0)>>1)-4),sg,o.signC||"#ff4fd8",null,OS);else if(L.nx!=null)neon(L.nx,L.nw,gy-3,sg,o.signC||"#ff4fd8",L.nk,OS);else neon(n.x,n.w,es==="mausoleo"?y0+6:es==="terror"?y0+7:es==="deco"?gy-15:es==="nave"?gy-12:gy-6,sg,o.signC||"#ff4fd8",null,OS);o._sx=OS._sx;o._sy=OS._sy;o._sw=OS._sw}
   if(tienda&&!cas&&w>150)foco(n.x+(n.w>>1),yb+3,24,"#ffb45a",.1);cola();return L}
  FAS=1;AL=[];QU=[];pinta();guarda();GS=g0;for(j in MZ)delete MZ[j];for(j in m0)MZ[j]=m0[j];FAS=2;var L=pinta();FAS=0;
  /* azotea */azotea(n,L,o,rh+n.ba,k,nuevo)})}
function azotea(n,L,o,D,k,V){var es=n.es,tapa=mix(L.c,"#908a98",.55),mats=MATS[es],cuts=[D],nv=[],y=0,i,mazo=es==="vidrio"?MZC:es==="nave"?MZI:null,vac=o.items===false;
 if(D>168&&!vac){cuts=[];var m=Math.max(2,Math.round(D/ri(104,128))),res=D;for(i=0;i<m-1;i++){var a=Math.round(res/(m-i))+ri(-14,14);cuts.push(a);res-=a}cuts.push(res)}
 var anu=!vac&&(es==="deco"||es==="bodega")&&n.w>84&&D>76&&si(.75);var prev=null;cuts.forEach(function(H,i){var mat=saca("m_"+es,mats),pi=o.roofSet&&vac?mix(o.roof,"#7a7488",.4):de(PCOL[mat]),cara=i===0?null:(si(.62)?ri(18,22):5),mu=i===0?L.c:mix(L.c,de(["#8a6a5a","#6a7a8a","#8a7a94","#7a8a6a"]),.6);
  if(vac&&mat==="teja")mat="concreto";
  seccion(n.x,y,n.w,H,{mat:mat,piso:pi,muro:mu,atras:prev,tapa:tapa,cara:H<34?3:cara,t:n.w<70?3:4,ladrillo:es==="bodega"||si(.25),vidrios:si(.3),vacio:vac||mat==="teja"&&H<70&&si(.4),mazo:mat==="teja"?MZT:mazo||(D>200&&i<cuts.length-1?MZF:null),sur:i<cuts.length-1?0:anu?34:es==="colonial"&&n.w>84?13:0,gato:!vac&&i===cuts.length-1&&!anu&&n.w>70&&es!=="vecindad"&&si(.2)});prev=mu;y+=H});
 /* remates sobre la cornisa */var yb=D;if(es==="mausoleo"){/* cruz labrada en la losa y pétalos que llevan a la puerta */var mx=n.x+(n.w>>1),mr=RP("#8d8798"),my=(yb>>1)+2,a=yb>50?1:0;if(a){[[mx-4,my-17,8,38],[mx-13,my-8,26,8]].forEach(function(e){q(e[0]-1,e[1]-1,e[2]+2,e[3]+2,mr[0])});[[mx-4,my-17,8,38],[mx-13,my-8,26,8]].forEach(function(e){q(e[0],e[1],e[2],e[3],mr[2])});q(mx-4,my-17,8,1,mr[4]);q(mx-4,my-17,1,38,mr[3]);q(mx-13,my-8,9,1,mr[4]);q(mx+4,my-8,9,1,mr[4]);q(mx-13,my-8,1,8,mr[3]);for(i=0;i<7;i++){var fx=mx-12+(i*11)%25,fy=my+16+(i*5)%9;q(fx,fy,3,2,C("#b8662c"));p(fx+1,fy,C("#e0963c"))}}}
 if(es==="cuartos"){var px=n.x+ri(12,20);ell(px,yb-14,6,3.4,INK);ell(px,yb-15,5,3,C("#3a384c"));ell(px,yb-15,2.4,1.2,C("#5e5a70"));for(i=0;i<3;i++){var bx0=px+16+i*ri(15,20),by=yb-ri(12,20);if(bx0>n.x+n.w-14)break;caeS(bx0,by+1,6,4,3,2);q(bx0-1,by-1,8,6,INK);q(bx0,by,6,4,C("#6e6a7a"));q(bx0,by,6,2,C("#8e8a98"))}}
 if(!vac&&es==="casa"&&L.obra&&n.w>60){[n.x+2,n.x+n.w-13].forEach(function(X,j){cubre(X,yb-23,12,25);pon(sVarilla(j*2),X,yb-23)})}
 else if(!vac&&es==="vecindad"&&si(.6)){/* bugambilia que se descuelga */var bx=n.x+(si(.5)?ri(4,12):n.w-ri(24,34)),g=RP("#4a7a4a"),f=RP("#b04a8c");cubre(bx-4,yb-8,30,16);racimo(bx+10,yb-3,11,3,function(X,Y,W){q(X,Y,W,1,g[1])});racimo(bx+9,yb-4,9,2,function(X,Y,W){q(X,Y,W,1,g[2])});for(i=0;i<5;i++){var a=bx+i*4+ri(0,2),l=ri(2,6);q(a,yb-1,3,l,g[1]);q(a,yb-1+l-2,3,2,f[2]);p(a,yb-1+l-2,f[3])}for(i=0;i<4;i++){a=bx+2+i*5;q(a,yb-6+(i&1),3,2,f[2]);p(a,yb-6+(i&1),f[4])}}
 else if(!vac&&es==="colonial"&&n.w>84){for(i=0;i<3;i++){var X=n.x+8+Math.round((n.w-22)*i/2);cubre(X-3,yb-17,14,20);pon(sMaceta(i*5+(n.w%5)),X-3,yb-17)}}
 else if(anu){var aw=Math.min(98,Math.round(n.w*.62));anuncio(n.x+(si(.5)?8:n.w-aw-10),yb-33,aw)}}

/* ================= LO QUE PASA CADA CUADRO ================= */
function late(at,V,I,w,h){var n=V.length,z=ZZ;
 return function(g,x,y,t,q3,L){var c=0,cam=N.R&&N.R.cam,a0=-1e9,a1=1e9,b0=-1e9,b1=1e9,i,k;if(cam){a0=cam.x-70-x;a1=cam.x+N.LW+70-x;b0=cam.y-70-y;b1=cam.y+N.LH+70-y}
  for(i=0;i<n&&c<24;i+=z){if(q3<2&&(i/z&1))continue;var dx=V[i+5],dy=V[i+6],W=V[i+3],H=V[i+4];if(dx>a1||dy>b1||dx+W<a0||dy+H<b0)continue;
   var ty=V[i];if(ty>8)continue;var m=V[i+7],cps=V[i+8],A=V[i+9],P=V[i+10],u;
   if(ty===0)k=Math.floor(t*cps+A)%m;
   else if(ty===2){u=(t+P)/A;k=u-Math.floor(u)<.36?0:-1}
   else if(ty===3){u=(t+P)/A;u=(u-Math.floor(u))*A;k=u<.9&&(Math.floor(u*22)*7%5<2)?0:-1}
   else if(ty===4){u=(t+P)%A;k=Math.floor(u*cps);if(k>=m)k=-1}
   else{u=Math.floor(t*cps+A);k=(Math.imul(u,1103515245)>>>16)%m}
   if(k<=0&&ty!==2&&ty!==3)continue;if(k<0)continue;
   g.drawImage(at,V[i+1]+k*W,V[i+2],W,H,x+dx,y+dy,W,H);c++}
  if(q3>1)for(i=0;i<I.length;i+=5)L.push([x+I[i],y+I[i+1],I[i+2],I[i+3],I[i+4]*(.88+.12*Math.sin(t*9+I[i]))])}}
M.ARQ=function(o,r){var w=Math.max(1,o.w|0),h=Math.max(1,o.h|0),a=M.cv(w,h);VV=[];LL=[];if(ay+af>0)AT.fill(0,0,AW*Math.min(AH,ay+af));ax=ay=af=0;PILA.length=0;
 abre(new Int32Array(w*h),w,h);arma(o,r);var id=a[1].createImageData(w,h);new Int32Array(id.data.buffer).set(B);a[1].putImageData(id,0,0);cierra();
 if(o.roofFn)o.roofFn(a[1],w,h-o.hb,r);
 if(VV.length||LL.length){var H=Math.max(1,ay+af),W=ay?AW:Math.max(1,ax),b=M.cv(W,H),jd=b[1].createImageData(W,H),D=new Int32Array(jd.data.buffer);for(var y=0;y<H;y++)D.set(AT.subarray(y*AW,y*AW+W),y*W);b[1].putImageData(jd,0,0);
  a[0].vivo=late(b[0],new Float64Array(VV),LL.slice(0,10),w,h);a[0].__at=b[0];a[0].__nv=VV.length/ZZ}
 return a[0]};
})(N);
