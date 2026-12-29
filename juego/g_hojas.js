/* NEONIA · HOJAS: los jefes amigos en grande. Sus cuadros se dibujan aparte (taller) y llegan como hojas ya listas: caben sprites enormes con
   muchos cuadros sin gastar un milisegundo del celular en dibujarlos.
   · N.HOJA (datos.json) dice qué trae cada hoja; las imágenes viven en arte/. Se piden al entrar al reto y solo se guarda la fase que se está peleando.
   · Si una hoja no ha llegado, se usa el reposo; si no hay nada (sin internet, edición de un solo archivo), sale el dibujo anterior.
   · Solo mira al jefe y el reloj: en equipo cada celular lo calcula solo. */
(function(N){"use strict";
var DAT=N.HOJA;if(!DAT||!N.BOSS)return;
var HJ=N.HOJAS={err:null,base:N.HOJA_BASE||"arte/",falla:0},I={},CU={},F=Math.floor,mx=Math.max,mn=Math.min;
function cl(v,a,b){return v<a?a:v>b?b:v}
function warn(x){if(!HJ.err){HJ.err=String(x&&x.stack||x);console.warn("hojas",x)}}
function now(){return performance.now()/1000}
function de(id){return id==="miagato"?"mia":id}
function dat(id,ph){return DAT[id]&&DAT[id][ph]}
function est(id,ph,st){var D=dat(id,ph);return D&&D.e[st]}
function pide(id,ph,st){var k=id+ph+"_"+st,q=I[k];if(q)return q;q=I[k]={ok:0,n:0};if(HJ.falla>3){q.mal=1;return q}var im=new Image();im.decoding="async";im.onload=function(){var f=function(){q.im=im;q.ok=1};if(im.decode)im.decode().then(f,f);else f()};im.onerror=function(){q.mal=1;HJ.falla++;setTimeout(function(){if(HJ.falla<9){delete I[k]}},4000)};im.src=HJ.base+k+".webp?"+(N.HOJA_V||"");return q}
/* pide una fase completa: primero lo que sale al empezar */
var ORD=["idle","tele","ata","run","entra","hit"];
HJ.fase=function(id,ph){var D=dat(id,ph);if(!D)return;ORD.concat(Object.keys(D.e)).forEach(function(st){if(D.e[st])pide(id,ph,st)})};
HJ.lista=function(id,ph){var D=dat(id,ph);return D?Object.keys(D.e).filter(function(s){var q=I[id+ph+"_"+s];return q&&q.ok}).length/Object.keys(D.e).length:0};
/* recorta un cuadro a su lienzo (una vez) */
function cuadro(id,ph,st,f){var E=est(id,ph,st);if(!E)return null;f=((F(f)%E.n)+E.n)%E.n;var k=id+ph+"|"+st+"|"+f,c=CU[k];if(c)return c;var q=pide(id,ph,st);if(q.ok&&!q.im){/* se tiraron los recortes: se vuelve a pedir */delete I[id+ph+"_"+st];pide(id,ph,st);return null}if(!q.ok)return null;var D=dat(id,ph),p=E.f[f];c=document.createElement("canvas");c.width=D.w;c.height=D.h;c.getContext("2d").drawImage(q.im,p[0],p[1],p[2],p[3],p[4],p[5],p[2],p[3]);c._ak=k;c._am=1;c._rel=1;c._dy=D.h-D.oy-3;c._bx=[p[4],p[5],p[4]+p[2],p[5]+p[3]];c._ho=1;c._fijo=D.fijo;if(!D._al){var al=0;D.e.idle.f.forEach(function(q2){al=mx(al,D.oy-q2[5])});D._al=al}c._alto=D._al;CU[k]=c;/* ya recorté todos los de esta hoja: suelto la imagen (ahorra memoria en el celular) */if(++q.n===E.n){q.im.onload=q.im.onerror=null;q.im=null}return c}
HJ.cuadro=function(id,st,f,ph){return cuadro(de(id),ph||1,st,f||0)||cuadro(de(id),ph||1,"idle",0)};
HJ.D=dat;HJ.derrota=function(id,ph,k){var E=est(id,ph||1,"ko");return E?cuadro(id,ph||1,"ko",mn(E.n-1,F(k*E.n/1.5))):null};HJ.exacto=function(id,ph,st,f){return cuadro(id,ph,st,f)};HJ.tiene=function(id,ph,L){return L.every(function(st){var E=est(id,ph,st),q=E&&I[id+ph+"_"+st];return!!(E&&q&&q.ok)})};HJ.limpia=function(){for(var k in CU)delete CU[k];for(k in I)delete I[k]};
function suelta(id,ph){for(var k in CU)if(k.indexOf(id)===0&&+k.charAt(id.length)<ph)delete CU[k];for(k in I)if(k.indexOf(id)===0&&+k.charAt(id.length)<ph)delete I[k]}
/* ================= QUÉ CUADRO TOCA ================= */
var MAPA={badbuncio:{atk:"ata",spc:"atb",pose:"esp",moch:"ata",canta:"esp",run:"run"},mia:{atk:"ata",spc:"esp",pose:"esp",dibujo:"dib",canta:"can",sarten:"atb",moch:"atb",run:"run"},saul:{atk:"ata",spc:"atb",pose:"esp",canta:"esp",moch:"ata",run:"run"}};
/* los que se sostienen: del cuadro a al b dan vueltas mientras dure la pose */
var SOS={esp:[.3,.72],tele:[.4,1],nop:[.3,.8],dib:[.15,.9],can:[0,1]};
var CIC={idle:1,run:1,tired:1};
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function mio(e){return!!(e&&e.boss&&!e.mini&&DAT[e.bid]&&dat(e.bid,1))}
function reloj(e,t){return e._hj||(e._hj={x:e.x,y:e.y,v:0,tm:t,tl:0,t0:t,hit:0,po:"",pt:t,n:0,ph:0,pt0:t})}
function vuelta(E,k){return F(k*E.c)%E.n}
function sostiene(E,st,k,resta){var S=E.v||SOS[st];if(!S)return mn(E.n-1,F(k*E.c));var a=F(S[0]*E.n+.001),b=mx(a+1,F(S[1]*E.n+.001)),f=F(k*E.c);if(f<a)return f;if(resta!=null&&resta<(E.n-b)/E.c)return cl(E.n-1-F(resta*E.c),b,E.n-1);return a+(f-a)%(b-a)}
function toca(e,t){var id=e.bid,ph=cl(e.ph||1,1,3),z=reloj(e,t),dt=t-z.tm,D=dat(id,ph).e,k,A3=N.AMIGOS3,Z=A3&&A3.z&&A3.z(),R=N.R;
 function hay(s){return D[s]}
 if(dt>.004){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(mn(v,400)-z.v)*mn(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 if(z.ph!==ph){z.ph=ph;z.pt0=t}
 var po=e.poseT>0?String(e.pose||""):"";if(po!==z.po){z.po=po;z.pt=t}var tl=e.st==="tele"?1:0;if(tl!==z.tl){if(!tl)z.hit=t+.7;else z.n++;z.tl=tl;z.t0=t}
 if(HJ.zona&&!MAPA[id]){st=HJ.zona(e,t,z,D,ph);if(st)return st}
 /* estreno de fase */if(hay("entra")&&t-z.pt0<D.entra.n/D.entra.c)return["entra",mn(D.entra.n-1,F((t-z.pt0)*D.entra.c))];
 if(e.trans>0&&hay("esp"))return["esp",sostiene(D.esp,"esp",t-z.pt0)];
 if(A3&&A3.cj&&A3.cj.e===e&&hay("caja"))return["caja",vuelta(D.caja,t)];
 if(Z&&Z.e===e){if(Z.k==="laser"){if(Z.m==="salta"&&hay("salto"))return["salto",cl(F((1-Z.mt/Z.md)*D.salto.n),0,D.salto.n-1)];if(hay("caza"))return["caza",vuelta(D.caza,t)]}if(Z.k==="vuelta"&&Z.go)return["run",vuelta(D.run,t*1.25)]}
 var sue=hay("nap")?"nap":hay("siesta")?"siesta":0;if(sue&&(e.st==="nap"||e.tired>0&&R&&e.jNap>R.t))return[sue,vuelta(D[sue],t)];
 if(Z&&Z.e===e&&Z.k==="pelota"&&hay("pelota")){/* pega con la cadera al sacar y al regresarla */if(Z.sq>0||Z.ce>.05){k=Z.sq>0?cl(1-Z.sq/1.2,0,1)*.5:.5+(1-Z.ce/.6)*.5;return["pelota",cl(F(k*D.pelota.n),0,D.pelota.n-1)]}return["idle",vuelta(D.idle,t)]}
 if(Z&&Z.e===e&&Z.k==="dice"&&hay("can"))return["can",vuelta(D.can,t)];
 if(e.tired>0&&hay("tired"))return["tired",vuelta(D.tired,t)];
 if(hay("gira")&&e.jGira>0)return["gira",vuelta(D.gira,t)];
 var ro=id==="saul"&&N.JAMIGOS&&N.JAMIGOS.roca;if(ro&&ro.e===e&&hay("roca")&&R&&R.t-ro.t0<(ro.d||1)+.35)return["roca",cl(F((R.t-ro.t0)/(ro.d||1)*D.roca.n),0,D.roca.n-1)];
 if(e.dash>0)return[hay("dash")?"dash":"run",vuelta(D[hay("dash")?"dash":"run"],t)];
 if(hay("nop")&&R&&e.reflU>R.t)return["nop",sostiene(D.nop,"nop",t-(z.nT=z.nU===e.reflU?z.nT:(z.nU=e.reflU,t)))];
 if(po&&MAPA[id]){var st=MAPA[id][po];if(st&&hay(st)){k=t-z.pt;if(st==="run")return["run",vuelta(D.run,k)];if(st==="ata"||st==="atb"){if(k<D[st].n/D[st].c)return[st,F(k*D[st].c)]}else return[st,sostiene(D[st],st,k,e.poseT)]}}
 if(tl&&hay("tele"))return["tele",rm()?mn(D.tele.n-1,3):sostiene(D.tele,"tele",t-z.t0)];
 /* soltó el golpe: la anticipación ya fue el aviso; entra directo al estirón */
 if(t<z.hit){st=z.n%2&&hay("atb")?"atb":"ata";k=.7-(z.hit-t);var i0=F(D[st].n*.28),f=i0+F(k*D[st].c);if(f<D[st].n)return[st,f]}
 var gs=e._hg;if(gs&&hay(gs.g)){k=t-gs.t;if(k>=0&&k<D[gs.g].n/D[gs.g].c)return[gs.g,F(k*D[gs.g].c)];e._hg=null}
 if(z.v>12&&hay("run"))return["run",vuelta(D.run,t*(z.v>60?1.3:.9))];
 return["idle",vuelta(D.idle,t)]}
/* si la fase nueva todavía viene en camino, se sostiene el último cuadro (nunca parpadea al dibujo de antes) */
function dame(e){var ph=cl(e.ph||1,1,3),t=now(),z=reloj(e,t);if(z.ph&&z.ph!==ph&&e._hl){var E=est(e.bid,ph,"entra")?"entra":"idle",q0=pide(e.bid,ph,E);if(!q0.ok&&!q0.mal&&!CU[e.bid+ph+"|"+E+"|0"]){if(z.es!==ph){z.es=ph;z.et=t}if(t-z.et<9)return e._hl}}
 var q=toca(e,t);
 /* empalme: al volver a un ciclo entra por el cuadro que más se parece al que traía (así el cuerpo no brinca) */
 if(z.us!==q[0]){z.of=0;if(CIC[q[0]]&&z.us&&z.uh===ph){var em=N.EMPALME&&N.EMPALME[e.bid],w=em&&em[ph]&&em[ph][z.us]&&em[ph][z.us][q[0]];if(w)z.of=parseInt(w.charAt(z.uf|0)||"0",36)-q[1]}z.us=q[0];z.uh=ph}
 if(z.of&&CIC[q[0]]){var nq=est(e.bid,ph,q[0]).n;q=[q[0],((q[1]+z.of)%nq+nq)%nq]}z.uf=q[1];
 var c=cuadro(e.bid,ph,q[0],q[1])||cuadro(e.bid,ph,"idle",0);if(c)e._hl=c;else if(e._hl&&t-(z.fa||(z.fa=t))<9)return e._hl;if(c)z.fa=0;return c}
HJ.toca=toca;HJ.dame=dame;HJ.sostiene=sostiene;HJ.mio=mio;HJ.amigo=function(id){return!!MAPA[id]};
/* gestos cortos (golpe fuerte, burla) */
var oGe=N.amigoGesto;N.amigoGesto=function(e,g){if(!mio(e)||!est(e.bid,cl(e.ph||1,1,3),g))return oGe?oGe.apply(this,arguments):false;var t=now(),z=reloj(e,t),gs=e._hg,E=est(e.bid,cl(e.ph||1,1,3),g);if(e.trans>0||e.tired>0||e.dash>0||e.poseT>0||e.st==="tele"||e.st==="nap"||e.hide>0||t<z.hit)return false;if(gs&&t-gs.t<E.n/E.c+.2&&!(g==="hit"&&gs.g==="burla"))return false;if(g==="burla"&&Math.random()<.4&&est(e.bid,cl(e.ph||1,1,3),"come"))g="come";e._hg={g:g,t:t};return true};
/* ================= GANCHOS ================= */
var oUB=N.update;N.update=function(){var r=oUB.apply(this,arguments),b=N.R&&N.R.boss;if(b&&mio(b)&&b._hr!==1&&I[b.bid+"1_idle"]&&I[b.bid+"1_idle"].ok){b._hr=1;b.r=mx(b.r||0,36)}return r};
function jefeDe(id){var R=N.R,i;if(N.scr!=="game"||!R)return null;if(mio(R.boss)&&R.boss.bid===id&&!R.boss.dead)return R.boss;for(i=0;R.E&&i<R.E.length;i++)if(mio(R.E[i])&&R.E[i].bid===id&&!R.E[i].dead)return R.E[i];return null}
if(N.bossF){var oBF=N.bossF;N.bossF=function(id,an,f){var q=de(id),e;if(DAT[q])try{e=jefeDe(q);var c=e?dame(e):cuadro(q,id==="miagato"?3:1,an==="run"?"run":an==="atk"?"ata":an==="pose"||an==="spc"?"esp":"idle",f||0);if(c)return c}catch(x){warn(x)}return oBF.apply(this,arguments)}}
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e;AN.e=function(e,t){if(!(mio(e)&&e._s&&e._s._ho))return oAE.apply(this,arguments);return{sx:1,sy:1,r:0,dx:!rm()&&e.fl>0?(F(t*40)%2?1:-1):0}}}
if(N.flashF){var oFF=N.flashF;N.flashF=function(src,key,col){if(src&&src._ho){var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._dy=src._dy;c[k]._ho=1;c[k]._am=1;c[k]._ak=src._ak+k}return c[k]}return oFF.apply(this,arguments)}}
/* al entrar al reto se piden las hojas; al pasar de fase se suelta lo viejo y se pide lo que sigue */
var vR=null,vP=0,oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments);try{var R=N.R,id=R&&R.S&&R.S.boss;if(R&&(mio(R.boss)?(id=R.boss.bid):DAT[id])){if(vR!==R){vR=R;vP=0}if(!R.boss&&!MAPA[id]&&!R.ll&&R.t<(R.S.bossAt||600)-55)return r;var ph=mio(R.boss)?cl(R.boss.ph||1,1,3):vP||1;if(vP!==ph){vP=ph;HJ.fase(id,ph);(function(R0){setTimeout(function(){if(N.R===R0)suelta(id,ph)},ph>1?6000:0)})(R);setTimeout(function(){if(N.R===R)HJ.fase(id,ph+1)},ph===1?1500:3500)}}else if(R!==vR&&vR){for(var k in CU)delete CU[k];for(k in I)delete I[k];vR=null}}catch(x){warn(x)}return r};
/* acercamiento de la entrada y del cambio de fase: a la cara, donde quiera que la traiga */
var ANI=N.ANIM;if(ANI&&ANI.post){var oAP=ANI.post;ANI.post=function(){var c=N.R&&N.R.cine,e=c&&c.e,D,s;if(!e||!mio(e)||!(s=e._s)||!s._ho||!(D=dat(e.bid,cl(e.ph||1,1,3)))||!D.cara)return oAP.apply(this,arguments);var h=e.h,x=e.x;e.h=(D.oy-D.cara[1])*2;e.x+=(D.cara[0]-D.ox)*(e._fl?-1:1);try{return oAP.apply(this,arguments)}finally{e.h=h;e.x=x}}}
/* retrato para menús, códice y tarjetas */
var oRJ=N.retratoJefe;N.retratoJefe=function(id,size,oculto,fase){var q=de(id),ph=id==="miagato"?3:fase||1,D=dat(q,ph);if(!D)return oRJ?oRJ.apply(this,arguments):null;size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d"),n=0;g.imageSmoothingEnabled=false;
 (function pinta(){var s=cuadro(q,ph,"idle",0);if(!s){if(n++<60)setTimeout(pinta,150);else if(oRJ){var o=oRJ(id,size,oculto,fase);if(o)g.drawImage(o,0,0)}return}var b=s._bx,w=b[2]-b[0],h=b[3]-b[1],fx=D.cara?D.cara[0]:(b[0]+b[2])/2,fy=D.cara?D.cara[1]:b[1]+size*.4,sx=size>=h?Math.round((b[0]+b[2])/2-size/2):Math.round(fx-size/2),sy=size>=h?b[1]-F((size-h)/2):cl(Math.round(fy-size*.48),b[1]-2,b[3]+1-size);g.drawImage(oculto?PX.flash(s,"#2a2058"):s,-sx,-sy)})();return c};
})(N);
