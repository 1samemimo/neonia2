/* NEONIA · ACABADO NOVA: último pase de arte para jefes, minijefes y bugs. Nova, Volt y los demás héroes NO pasan por aquí (son la referencia).
   Todo sale con las mismas reglas medidas en Nova: contorno de tinta parejo, línea más gruesa del lado de la sombra, paleta corta,
   masas hondas, luz solo donde pega, sin píxeles sueltos ni transparencias. La receta de color se calcula UNA vez por personaje
   (con su primer cuadro) y se usa en todos los demás: así nada parpadea al animarse. */
(function(N){"use strict";
if(!N)return;
var A=N.ACAB={on:1,filo:1,n:0,ms:0,max:0},TI=0x07050e,HE=new WeakMap(),RE={};
function lum(k){return((k>>16&255)*.2126+(k>>8&255)*.7152+(k&255)*.0722)/255}
function sat(k){var r=k>>16&255,g=k>>8&255,b=k&255,M=Math.max(r,g,b);return M?(M-Math.min(r,g,b))/M:0}
function dist(a,b){var r=(a>>16&255)-(b>>16&255),g=(a>>8&255)-(b>>8&255),z=(a&255)-(b&255);return r*r*.9+g*g*1.4+z*z*.7}
function esc(k,L){var l=lum(k)||.001,f=L/l,r=(k>>16&255)*f,g=(k>>8&255)*f,b=(k&255)*f;if(f<1)b=Math.min(255,b*1.1);return Math.min(255,Math.round(r))<<16|Math.min(255,Math.round(g))<<8|Math.min(255,Math.round(b))}
/* receta: C = colores finales (0 = tinta), L = su luz, m = color de origen → índice */
function receta(cu,tot,big,o){var L=[],R={C:[TI],L:[0],m:new Map(),o0:new Set(),luz:-1,med:-1,hondo:-1,sep:.24,tope:.24,big:big,o:o},max=big?17:15,tope=big?22:20,P=[],a={};
 cu.forEach(function(n,k){L.push([k,n,lum(k)])});L.sort(function(p,q){return q[1]-p[1]});
 L.forEach(function(q){var k=q[0];if(q[2]<.075&&!((k>>16&255)>(k&255)*1.5&&q[2]>.035)){a[k]=TI;return}var b=null,bd=1e9;P.forEach(function(z){var D=dist(z,k);if(D<bd){bd=D;b=z}});var tol=P.length>=tope?1e9:P.length>=max?(q[1]/tot>.0022?3200:12000):P.length>12?1100:big?560:280;if(b!=null&&bd<tol)a[k]=b;else{P.push(k);a[k]=k}});
 var sh={},G={},osc=0,cla=0;L.forEach(function(q){var z=a[q[0]];sh[z]=(sh[z]||0)+q[1]/tot});
 var K=Object.keys(sh).map(Number).sort(function(p,q){return lum(p)-lum(q)});K.forEach(function(k){var l=lum(k);if(l<.22)osc+=sh[k];if(l>.7)cla+=sh[k]});
 /* masas hondas: los tonos medios-oscuros grandes bajan; los acentos vivos no se tocan */
 var falta=(big?.42:.41)-osc;K.forEach(function(k){var l=lum(k);if(l>=.22&&l<(big?.42:.36)&&falta>0&&!(l>.25&&sat(k)>.62&&sh[k]<.09)){G[k]=esc(k,.17+.04*Math.min(1,(l-.22)/.2));falta-=sh[k]}});
 /* bichos muy oscuros: su tono principal sube tantito para que se lean en la noche */
 if(osc>(big?.76:.66)){var so=osc-(big?.745:.6);K.slice().reverse().forEach(function(k){var l=lum(k);if(l<.22&&l>=.075&&so>0){G[k]=esc(k,big?.236:.275);so-=sh[k]}})}
 var luz=null;if(cla>.28){var s2=cla-.25;K.forEach(function(k){if(lum(k)>.7&&s2>0){if(sh[k]<=s2*.6){G[k]=esc(k,.69);s2-=sh[k]}else if(luz==null){luz=k;s2=0}}})}
 var ix={};ix[TI]=0;P.forEach(function(k){var f=G[k]!=null?G[k]:k;ix[k]=R.C.length;R.C.push(f);R.L.push(lum(f))});
 L.forEach(function(q){R.m.set(q[0],ix[a[q[0]]])});if(luz!=null){R.luz=ix[luz];R.med=R.C.length;var md=esc(luz,.692);R.C.push(md);R.L.push(lum(md))}
 var dom=null;K.forEach(function(k){if(lum(k)>.09&&(dom==null||sh[k]>sh[dom]))dom=k});if(dom!=null){R.hondo=R.C.length;var hd=esc(dom,.098);R.C.push(hd);R.L.push(lum(hd))}
 /* pocos tonos: se le dan planos de luz y sombra al color principal */
 if(!big&&P.length<7&&dom!=null){var f0=G[dom]!=null?G[dom]:dom,l0=lum(f0);R.dom=ix[dom];R.dl=R.C.length;var c1=esc(f0,Math.min(.68,l0*1.35+.05));R.C.push(c1);R.L.push(lum(c1));R.ds=R.C.length;var c2=esc(f0,Math.max(.09,l0*.62));R.C.push(c2);R.L.push(lum(c2))}
 R.gl=-1;if(!big&&cla<.022&&dom!=null){R.gl=R.C.length;var g1=esc(G[dom]!=null?G[dom]:dom,.76);if(lum(g1)<.72)g1=0xd8d0f0;R.C.push(g1);R.L.push(lum(g1))}
 return R}
function ind(R,k){var v=R.m.get(k);if(v!=null)return v;var b=0,bd=1e9,i;if(lum(k)>=.075){for(i=1;i<R.C.length;i++){var D=dist(R.C[i],k);if(D<bd){bd=D;b=i}}if(bd>9000&&R.C.length<27){b=R.C.length;R.C.push(k);R.L.push(lum(k))}}R.m.set(k,b);return b}
var NO=255;
A.haz=function(src,quien,o){if(!A.on||!src||!src.width||src._rel)return src;var h=HE.get(src);if(h)return h;var t0=performance.now();o=o||{};
 var pd=o.borde===0?0:1,w=src.width+pd*2,H=src.height+pd*2,c=document.createElement("canvas");c.width=w;c.height=H;var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(src,pd,pd);
 var im;try{im=g.getImageData(0,0,w,H)}catch(e){return src}var d=im.data,n=w*H,raw=new Int32Array(n),q=new Uint8Array(n),i,x,y,p,a,tot=0,x0=w,x1=0,y0=H,y1=0,cu=new Map();
 for(i=0,p=0;p<n;i+=4,p++){a=d[i+3];if(a<120){raw[p]=-1;continue}var f=a>235?1:.35+.65*a/255,kk=(d[i]*f|0)<<16|(d[i+1]*f|0)<<8|(d[i+2]*f|0);raw[p]=kk;tot++;x=p%w;y=(p-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(!tot)return src;for(p=0;p<n;p++)if(raw[p]>=0)cu.set(raw[p],(cu.get(raw[p])||0)+1);
 /* si el cuadro trae otra ropa u otros colores, usa (o crea) otra receta en vez de forzar la primera */
 var R=RE[quien],pr=!R,vr=0;while(R&&vr<8){var nu=0;cu.forEach(function(c,k){if(!R.o0.has(k)&&lum(k)>=.075)nu+=c});if(nu/tot<.3)break;vr++;var q2=quien.split("~")[0]+"~"+vr;quien=q2;R=RE[quien];pr=!R}
 if(pr){R=RE[quien]=receta(cu,tot,Math.max(x1-x0,y1-y0)>58,o)}
 var ua=-2,ub=0;for(p=0;p<n;p++){var r0=raw[p];if(r0<0)q[p]=NO;else{if(r0!==ua){ua=r0;ub=ind(R,r0)}q[p]=ub}}
 cu.forEach(function(c,k){R.o0.add(k)});var big=R.big,L=R.L,s,k,X0=Math.max(1,x0-1),X1=Math.min(w-2,x1+1),Y0=Math.max(1,y0-1),Y1=Math.min(H-2,y1+1),bw=x1-x0+1,bh=y1-y0+1;
 /* luz en un plano diagonal (arriba-izquierda); lo demás del blanco baja un paso */
 if(R.luz>=0){if(pr){R.corte=.92;for(;R.corte>.3;R.corte-=.06){var lz=0;for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){k=q[y*w+x];if(k!==NO&&L[k]>.7&&(k!==R.luz||(x-x0)/bw+(y-y0)/bh<=R.corte))lz++}if(lz/tot<.25)break}}for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){p=y*w+x;if(q[p]===R.luz&&(x-x0)/bw+(y-y0)/bh>R.corte)q[p]=R.med}}
 if(R.dl){s=q.slice();for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){p=y*w+x;if(s[p]!==R.dom)continue;var ar=s[p-w],ab=s[p+w],de=s[p+1];if((ar===0||ar===NO)&&ab===R.dom)q[p]=R.dl;else if((ab===0||ab===NO)&&ar===R.dom||(de===0||de===NO)&&s[p-1]===R.dom&&ar===R.dom)q[p]=R.ds}}
 /* contorno parejo por fuera: no se come antenas ni filos */
 s=q.slice();for(y=Math.max(0,y0-1);y<=Math.min(H-1,y1+1);y++)for(x=Math.max(0,x0-1);x<=Math.min(w-1,x1+1);x++){p=y*w+x;if(s[p]!==NO)continue;var v1=x>0?s[p-1]:NO,v2=x<w-1?s[p+1]:NO,v3=y>0?s[p-w]:NO,v4=y<H-1?s[p+w]:NO;if(v1!==NO&&v1||v2!==NO&&v2||v3!==NO&&v3||v4!==NO&&v4)q[p]=0}
 if(big&&!o.piel){var base=q.slice(),vez=0;for(;;){s=base;q=base.slice();for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){p=y*w+x;k=s[p];if(k===NO||!k)continue;var l=L[k];
   /* línea gruesa del lado de la sombra */
   if(l<.5&&(!s[p+1]&&(x+2>=w||s[p+2]===NO)||!s[p+w]&&(y+2>=H||s[p+w*2]===NO))){q[p]=0;continue}
   /* sombra de contacto: donde una forma clara tapa a una oscura */
   if(l<R.tope){var iz=s[p-1],av=s[p-w];if(iz!==NO&&L[iz]-l>R.sep||av!==NO&&L[av]-l>R.sep)q[p]=0}}
  if(!pr||vez++>5)break;var ti=0;for(p=0;p<n;p++)if(!q[p])ti++;if(ti/tot>.275)break;R.sep-=.03;R.tope+=.035}}
 if(!big&&!o.piel){if(pr){var t5=0,t6=0;for(p=0;p<n;p++){if(!q[p])t5++;if(q[p]!==NO)t6++}R.peso=t5/t6<.262}
  if(R.peso){s=q.slice();for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){p=y*w+x;k=s[p];if(k===NO||!k)continue;if(!s[p+w]&&(y+2>=H||s[p+w*2]===NO)&&s[p-w]===k)q[p]=0}}
  if(R.gl>=0){var bp=-1,bb=1e9;for(y=Y0;y<=y0+bh*.6;y++)for(x=X0;x<=X1;x++){p=y*w+x;k=q[p];if(k===NO||!k||L[k]<.12||q[p+1]!==k||q[p-w]!==0&&q[p-1]!==0)continue;var co=(x-x0)+(y-y0)*1.3;if(co<bb){bb=co;bp=p}}if(bp>=0){q[bp]=q[bp+1]=R.gl;if(q[bp+w]!==NO&&q[bp+w])q[bp+w]=R.gl}}}
 /* tinta de más en el cuerpo: por dentro pasa a un tono hondo del personaje, el contorno se queda */
 if(R.hondo>=0){if(pr){var t2=0,t3=0;for(p=0;p<n;p++){if(!q[p])t2++;if(q[p]!==NO)t3++}R.alza=t2/t3>.505}
  if(R.alza){s=q.slice();for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){p=y*w+x;if(s[p])continue;if(big?(!s[p-1]&&!s[p+1]&&!s[p-w]&&!s[p+w]&&!s[p-w-1]&&!s[p-w+1]&&!s[p+w-1]&&!s[p+w+1]):(s[p-1]!==NO&&s[p+1]!==NO&&s[p-w]!==NO&&s[p+w]!==NO&&(!s[p-1]||!s[p+1])&&(!s[p-w]||!s[p+w])))q[p]=R.hondo}}}
 /* píxeles sueltos: el ruido se va; ojos y brillos (mucho contraste) se quedan */
 var C=R.C;for(var v=0;v<2;v++){s=q.slice();for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){p=y*w+x;k=s[p];if(k===NO||s[p+1]===k||s[p-1]===k||s[p+w]===k||s[p-w]===k||s[p-w-1]===k||s[p-w+1]===k||s[p+w-1]===k||s[p+w+1]===k)continue;var be=-1,bd=1e9,ve=[p-1,p+1,p-w,p+w];for(i=0;i<4;i++){var e=s[ve[i]];if(e!==NO){var D=dist(C[e],C[k]);if(D<bd){bd=D;be=e}}}if(be>=0&&bd<(o.suelto||(big?26000:9000)))q[p]=be;else if(!big&&v===1&&!o.piel&&o.ojo!==0&&y-y0<bh*.62){var bj=s[p+w],bk=s[p+w*2],sb=s[p-w];if(bj!==NO&&bj&&bk!==NO&&bk&&q[p+w]===bj)q[p+w]=k;else if(sb!==NO&&sb&&s[p-w*2]!==NO&&s[p-w*2]&&q[p-w]===sb)q[p-w]=k;else if(s[p+1]!==NO&&s[p+1]&&s[p+2]!==NO&&q[p+1]===s[p+1])q[p+1]=k}}}
 /* filo de luna (solo los bugs de la horda): la línea de arriba y de la izquierda toma un tono claro del propio bug; así la silueta se despega del piso oscuro */
 if(o.filo&&A.filo&&!big){if(R.fi==null){var fk=-1,fs=-1;for(k=1;k<C.length;k++){if(k===R.gl)continue;var nn=0;for(p=0;p<n;p+=2)if(q[p]===k)nn++;var va=nn*(.35+sat(C[k]))*(L[k]>.1?1:.2);if(va>fs){fs=va;fk=k}}R.fi=C.length;var fc=esc(fk>0?C[fk]:0xb8a8e8,.52);C.push(fc);L.push(lum(fc))}
  s=q.slice();for(y=Math.max(1,y0-1);y<=Math.min(H-2,y1+1);y++)for(x=Math.max(1,x0-1);x<=Math.min(w-2,x1+1);x++){p=y*w+x;if(s[p])continue;var so=s[p-w]===NO,si=s[p-1]===NO;if((so&&s[p+w]!==NO&&s[p+w]!==0||si&&s[p+1]!==NO&&s[p+1]!==0&&(y-y0)<bh*.72)||so&&si&&s[p+w+1]!==NO&&s[p+w+1]!==0)q[p]=R.fi}}
 for(i=0,p=0;p<n;i+=4,p++){k=q[p];if(k===NO)d[i]=d[i+1]=d[i+2]=d[i+3]=0;else{var r=C[k];d[i]=r>>16&255;d[i+1]=r>>8&255;d[i+2]=r&255;d[i+3]=255}}
 g.putImageData(im,0,0);for(var z in src)if(z.charAt(0)==="_")try{c[z]=src[z]}catch(e){}
 HE.set(src,c);HE.set(c,c);var T=performance.now()-t0;A.n++;A.ms+=T;if(T>A.max)A.max=T;return c};
var AM={mia:1,saul:1,badbuncio:1,miagato:1},OP={eco:{suelto:90000},letrero:{ojo:0},tanqueh:{ojo:0},carta:{ojo:0},patito:{ojo:0},popupcito:{ojo:0},turista:{ojo:0},marquesitero:{ojo:0}},REF={nova:1,volt:1,papitas:1,pomeo:1,mia:1,miagato:1,saul:1,pixa:1};
function op(id,x){var o={piel:AM[id]},y=OP[id];for(var j in y)o[j]=y[j];for(var k in x)o[k]=x[k];return o}
if(N.bossSpr){var oB=N.bossSpr;N.bossSpr=function(e){var c=oB.apply(this,arguments);if(!c||!e||!A.on)return c;var id=e.bid||e.boss||e.t;return HE.get(c)||A.haz(c,id+"|"+(e.ph||1),op(id))}}
if(N.bossF){var oF=N.bossF;N.bossF=function(id,an,f,bot){var c=oF.apply(this,arguments);if(!c||!A.on)return c;var h=HE.get(c);if(h)return h;var ph=c._ak?String(c._ak).split("|").pop().split("b")[0]:(bot||0);return A.haz(c,id+"|F"+ph,op(id))}}
if(N.retratoJefe){var oR=N.retratoJefe;N.retratoJefe=function(id,size,oc){var c=oR.apply(this,arguments);return c&&A.on&&!oc?A.haz(c,id+"|r"+(size||72),op(id,{borde:0})):c}}
var oN=N.enF;N.enF=function(id,f,st,mod,ver){var c=oN.apply(this,arguments);return c&&A.on?HE.get(c)||A.haz(c,id+"|"+(mod||"")+(ver||0),op(id,{filo:1})):c};
var oH=N.heroF;N.heroF=function(id,an,f,sk){var c=oH.apply(this,arguments);if(!c||!A.on||REF[id])return c;return HE.get(c)||A.haz(c,"H"+id+"|"+String(sk==null?N.S&&N.S.skin&&N.S.skin[id]:sk),{borde:0,piel:1,suelto:5200})};
if(N.eliteF){var oL=N.eliteF;N.eliteF=function(id,f){var c=oL.apply(this,arguments);return c&&A.on?HE.get(c)||A.haz(c,"EL"+id):c}}
})(N);
