/* NEONIA · BICHOS EN HOJA: los enemigos nuevos. Se dibujan aparte (taller) y llegan ya listos en una sola imagen (arte/bichos.webp): en partida no se
   gasta tiempo en dibujarlos y cada quien trae 8 cuadros al correr, mordida, aviso, ataque y golpe.
   · Los pies no patinan: el paso avanza con la distancia que de verdad recorrieron.
   · Si la imagen no ha llegado (o es la edición de un solo archivo) sale el dibujo anterior. Solo mira al bicho y el reloj: no viaja por la red. */
(function(N){"use strict";
var DAT=N.BICHO,AE=N.AE;if(!DAT||!AE)return;
var BI=N.BICHOS={on:1,err:null,ok:0,n:0},IM=null,F=Math.floor,rd=Math.round,mn=Math.min,mx=Math.max,OF={};
function warn(x){if(!BI.err){BI.err=String(x&&x.stack||x);console.warn("bichos",x)}}
/* numeración corrida de cuadros: run 0.., ata.., tele.., go.., hit.. */
Object.keys(DAT).forEach(function(id){var D=DAT[id],o={},k=0;D.L=[];for(var st in D.e){o[st]=[k,D.e[st][1].length,D.e[st][0]];D.e[st][1].forEach(function(q){D.L.push(q)});k+=D.e[st][1].length}/* quien no corre (nidos, tinacos) usa su reposo como carrera */if(!o.run)o.run=o.idle||o[Object.keys(o)[0]];OF[id]=o});
function carga(i){var im=new Image();im.decoding="async";im.onload=function(){var f=function(){IM=im;BI.ok=1};if(im.decode)im.decode().then(f,f);else f()};im.onerror=function(){if(i<3)setTimeout(function(){carga(i+1)},2500*(i+1))};im.src=(N.HOJA_BASE||"arte/")+"bichos.webp?"+(N.BICHO_V||"")}
carga(0);
BI.tiene=function(id){return BI.on&&BI.ok&&!!DAT[id]};
/* recorte: lienzo parejo por bicho, con los pies siempre en el mismo lugar */
function corta(id,k){var D=DAT[id],q=D.L[k%D.L.length],m=D.m,c=document.createElement("canvas");c.width=m[0]*2;c.height=m[1]+m[2];var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(IM,q[0],q[1],q[2],q[3],m[0]+q[4],m[1]+q[5],q[2],q[3]);pon(c,D,q);return c}
function pon(c,D,q){c._dy=D.m[2]-3;c._bw=D.bw;c._bh=D.bh;c._bi=1;if(D.fijo)c._fijo=1;if(q&&q.length>6)c._cab=[D.m[0]+q[6],D.m[1]+q[7]]}
/* 2.0 y 3.0: otro color de pies a cabeza; los ojos y la tinta se quedan */
function vira(c,gr){var g=c.getContext("2d",{willReadFrequently:true}),I=g.getImageData(0,0,c.width,c.height),d=I.data,M={},i,k,r;for(i=0;i<d.length;i+=4){if(!d[i+3])continue;k=d[i]<<16|d[i+1]<<8|d[i+2];if(k===0xfffffe||d[i]+d[i+1]+d[i+2]<60)continue;r=M[k];if(!r)r=M[k]=giro(d[i],d[i+1],d[i+2],gr);d[i]=r[0];d[i+1]=r[1];d[i+2]=r[2]}g.putImageData(I,0,0);return c}
function giro(r,g,b,gr){var M=mx(r,g,b),m=mn(r,g,b),d=M-m,h=0,s,v=M;if(d<14)return[r,g,b];if(M===r)h=((g-b)/d+6)%6;else if(M===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=(h*60+gr)%360;s=mn(1,d/M+.06);var c=v*s,x=c*(1-Math.abs(h/60%2-1)),q=v-c,t=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return[rd(t[0]+q),rd(t[1]+q),rd(t[2]+q)]}
/* al doble sin cuadros gordos: cada esquina se decide con sus vecinas (Scale2x), así un gigante se ve dibujado a su tamaño */
function doble(c){var w=c.width,h=c.height,s=new Uint32Array(c.getContext("2d").getImageData(0,0,w,h).data.buffer),o=document.createElement("canvas");o.width=w*2;o.height=h*2;var g=o.getContext("2d"),I=g.createImageData(w*2,h*2),d=new Uint32Array(I.data.buffer),x,y;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var i=y*w+x,p=s[i],a=y?s[i-w]:0,b=x<w-1?s[i+1]:0,l=x?s[i-1]:0,e=y<h-1?s[i+w]:0,q=(y*2)*w*2+x*2;d[q]=l===a&&l!==e&&a!==b?a:p;d[q+1]=a===b&&a!==l&&b!==e?b:p;d[q+w*2]=e===l&&e!==b&&l!==a?l:p;d[q+w*2+1]=b===e&&b!==a&&e!==l?e:p}g.putImageData(I,0,0);return o}
function orilla(c,col,n){var o=document.createElement("canvas"),z=n+1;o.width=c.width+z*2;o.height=c.height+z*2;var g=o.getContext("2d"),t=PX.flash(c,col),x,y;for(x=-n;x<=n;x++)for(y=-n;y<=n;y++)if(x||y)g.drawImage(t,z+x,z+y);g.drawImage(c,z,z);t.width=0;o._z=z;return o}
var NF=0;
/* cuadro terminado: base → versión → rareza. Con caché en AE.fr */
BI.crea=function(id,k,mod,ver){var D=DAT[id],q=D.L[k],c=corta(id,k),z=0;if(ver===2)vira(c,55);else if(ver===3)vira(c,110);var o=c;c=AE.tono(o,ver>=3?AE.TN[2]:ver===2?AE.TN[1]:AE.TN[0]);pon(c,D,q);o.width=0;/* lienzos de paso: se sueltan al momento, el teléfono no espera a que se junten */
 if(mod){var M=EN.MODS[mod],col=M?M[1]:"#ffffff";if(mod==="gigante"){var c2=doble(c);var c1=c;c2._bw=D.bw*2;c2._bh=D.bh*2;c2._fijo=c._fijo;c2._dy=D.m[2]*2-3;c1.width=0;c=c2}o=orilla(c,col,mod==="blindado"?2:1);z=o._z;o._dy=(c._dy||0)+z;o._bw=c._bw;o._bh=c._bh;o._fijo=c._fijo;var g=o.getContext("2d");
  if(mod==="dorado"){g.globalAlpha=.36;g.drawImage(PX.flash(c,"#ffd23c"),z,z);g.globalAlpha=1}
  if(mod==="veloz"){g.fillStyle=col;var y0=o.height-D.m[2]-z;for(var i=0;i<3;i++)g.fillRect(rd(o.width/2-D.bw/2-7-i%2*3),rd(y0-D.bh*(.25+i*.22)),5+i%2*3,1)}
  c.width=0;c=o}
 c._bi=1;c._ak="bi"+(++NF);BI.n++;return c};
/* índice para quien pide «cuadro 0 a 14» a la antigua (menús, avisos) */
BI.de=function(id,ix){var o=OF[id],s,f;if(ix>=100)ix-=100;if(ix<6){s="run";f=ix*o.run[1]/6}else if(ix<9){s=o.tele?"tele":o.ata?"ata":"run";f=ix-6}else{s=o.go?"go":o.ata?"ata":"run";f=ix-9}var q=o[s];return q[0]+F(f)%q[1]};
/* qué cuadro toca. e: bicho · t: reloj · P: héroe */
var GO={charger:1,dasher:1,swoop:1,roller:1};
BI.cual=function(e,t){var D=DAT[e.t],o=OF[e.t],z=e._bz,R=N.R,P=R&&R.P,q,k;if(!z||z.id!==e.t)z=e._bz={id:e.t,x:e.x,y:e.y,f:Math.random(),t:t,fl:0,ht:-9,at:-9,ac:0,tl:-1,go:-1};
 var dt=t-z.t;z.t=t;if(!(dt>0))dt=0;if(dt>.08)dt=.08;var dx=e.x-z.x,dy=e.y-z.y,d=Math.sqrt(dx*dx+dy*dy);z.x=e.x;z.y=e.y;if(d>14)d=0;
 if(!(e.stun>0))z.f+=D.cy?mx(d/D.cy,dt*.45):dt*(D.ti||1.6);
 var go=e.dash>0||e.roll>0||e.st==="go"||e.lpv&&e.lpv.st===2||e.jst===2,te=!go&&(e.st==="tele"||e.lpv&&e.lpv.st===1||e.snp&&e.snp.aim>0);
 if(te&&(o.tele||o.ata)){if(z.tl<0)z.tl=t;q=o.tele||o.ata;k=(t-z.tl)*q[2];if(o.tele)return q[0]+(k<q[1]?F(k):q[1]-2+F(k)%2);return q[0]+F(k)%2}
 /* tiradores, magos y curanderos: al acabar el aviso sueltan su golpe una sola vez */
 if(z.tl>=0&&!go&&o.go&&o.tele)z.su=t;z.tl=-1;if(!go&&o.go&&z.su!=null){k=F((t-z.su)*o.go[2]);if(k<o.go[1])return o.go[0]+k;z.su=null}
 /* curandero: cada que manda su cura */
 if(o.go&&!o.tele&&e.tt!=null){if(z.tt!=null&&e.tt>z.tt+1)z.su=t;z.tt=e.tt}
 /* los que giran en su lugar van con su propia vuelta */
 if(D.gira&&!(e.fl>0)){q=o.run;k=(e.spin||e.sa||t*2)/6.2832*1.9;/* el dibujo da casi dos vueltas por cada una real: así gira parejo y no a tirones */return q[0]+F((k-F(k))*q[1])%q[1]}

 if(go&&(o.go||o.ata)){if(z.go<0)z.go=t;q=o.go||o.ata;k=F((t-z.go)*q[2]);return q[0]+(o.go?k%q[1]:mn(q[1]-1,2+k%2))}z.go=-1;
 if(e.fl>0){if(!z.fl&&t-z.ht>.34)z.ht=t;z.fl=1}else z.fl=0;
 if(o.hit&&t-z.ht<.17)return o.hit[0]+(t-z.ht<.085?0:o.hit[1]-1);
 /* mordida: cuando ya te tiene a un paso */
 if(o.ata&&!o.tele){if(z.at>0){k=F((t-z.at)*o.ata[2]);if(k<o.ata[1])return o.ata[0]+k;z.at=-9;z.ac=t+.55+Math.random()*.5}else if(P&&!P.down&&t>z.ac&&e.dmg>0){dx=P.x-e.x;dy=(P.y-e.y)*1.3;k=(e.r||8)+17;if(dx*dx+dy*dy<k*k){z.at=t;return o.ata[0]}}}
 /* el que se hace el muerto: quieto y parpadeando hasta que te acercas */
 if(o.idle&&d<.06&&!(e.stun>0)){q=o.idle;return q[0]+F(t*q[2]+(z.ph||(z.ph=Math.random()*9)))%q[1]}
 q=o.run;return q[0]+F((z.f%1)*q[1])%q[1]};
/* calentamiento: en el primer minuto deja listos, de uno en uno, los cuadros de la gente de la zona; así nadie sale a medias la primera vez */
var CW={R:null,L:[],n:0};function cola(R){var S=R.S,L=[],v={};["base","ex"].forEach(function(k){if(Array.isArray(S[k]))S[k].forEach(function(id){if(typeof id==="string"&&DAT[id]&&!v[id]){v[id]=1;for(var i=0;i<DAT[id].L.length;i++)L.push([id,200+i])}})});CW.R=R;CW.L=L;CW.n=0}
var oCU=N.update;N.update=function(){var r=oCU.apply(this,arguments),R=N.R;if(R&&N.scr==="game"&&IM&&OF){if(CW.R!==R)cola(R);if(CW.L.length&&(++CW.n&1)){var q=CW.L.shift();try{AE.fr(q[0],q[1],"",0)}catch(e){CW.L.length=0}}}return r};
/* estados sueltos que cada zona pide por su nombre (la escena del extra, el montón de ceniza…) */
BI.pose=function(id,st,f,mod,ver){if(!BI.tiene(id)||!OF[id][st])return null;var q=OF[id][st];return AE.fr(id,200+q[0]+F(Math.abs(f||0))%q[1],mod||"",ver||0)};
var oEn=N.enF;N.enF=function(id,f,st,mod,ver){if(st&&st!=="tele"&&st!=="go"){var c=BI.pose(id,st,f,mod,ver);if(c)return c}return oEn.apply(this,arguments)};
BI.vuela=function(id){return!!(DAT[id]&&(DAT[id].vu))};BI.OF=OF;BI.D=DAT;
AE.hj=BI})(N);
