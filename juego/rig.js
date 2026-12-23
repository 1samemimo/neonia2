/* NEONIA 2 — RIG 2 · motor de personajes
   Parte 1 · Esqueleto y curvas de animación (reposo 8, correr 8, ataque 6 con anticipación/impacto/recuperación,
             especial 6, pose 4, daño 2) con pie siempre apoyado en el piso y aplastar/estirar dibujado en la geometría.
   Parte 2 · Física secundaria: cadenas (colas, mechones, orejas, listones, cables) que ondulan en reposo, aletean al
             correr y se quedan atrás o se pasan de largo según la inercia real (sway con resorte en tiempo real).
   Parte 3 · Caras con nivel de detalle: ojos con esclerótica, iris de 2 tonos, pupila y brillo; cejas y bocas con
             expresiones por acción; parpadeo. Todo a resolución nativa, píxel por píxel.
   Parte 4 · Render nativo a cualquier escala (vector → píxel), sin mixels; caché por cuadro + sway.
   Todo personaje es una "ficha" (paleta, proporciones, partes); el motor hace el resto. */
var RIG=(function(){"use strict";
var S=PX.S,flat=PX.flat,TAU=Math.PI*2,OY=10,SPEC={},CACHE={};
/* cel-shading de pixel art: 3 bandas limpias (sombra, base, luz); el brillo máximo solo se pone a mano con flat(4) */
function CEL(t){return t<=1?1:t>=4?3:2}
function sph(cx,cy,rx,ry,b){var f=PX.sph(cx,cy,rx,ry,(b||0)-.05);return function(x,y){return CEL(f(x,y))}}
function cyl(cx,rx,y0,y1,b){var f=PX.cyl(cx,rx,y0,y1,(b||0)-.1);return function(x,y){return CEL(f(x,y))}}
function cl(v,a,b){return v<a?a:v>b?b:v}
function lerp(a,b,t){return a+(b-a)*t}
var CYC={idle:8,run:8,atk:6,spc:6,pose:4,hurt:2,ko:2,back:8,moch:6};
/* ===== Parte 1 · curvas ===== */
function pose(an,f){var n=CYC[an]||8;f=((f%n)+n)%n;var t=f/n,ph=t*TAU,p={an:an,f:f,n:n,t:t,ph:ph,bob:0,lean:0,sq:0,air:0,legN:.06,legF:-.08,kneeN:.08,kneeF:.08,armN:.14,armF:-.14,elbN:.35,elbF:.3,headT:0,ex:"n",mouth:"s",blink:false,flut:0};
 if(an==="idle"||an==="back"){p.sq=Math.sin(ph)*.7;p.armN=.14+Math.sin(ph)*.05;p.armF=-.12-Math.sin(ph)*.04;p.blink=f===5;p.headT=Math.sin(ph)*.025}
 else if(an==="run"){var s=Math.sin(ph),c=Math.cos(ph);p.legN=s*.85;p.legF=-s*.85;p.kneeN=.2+Math.max(0,-c)*1.25;p.kneeF=.2+Math.max(0,c)*1.25;p.lean=6;p.armN=-s*.95;p.armF=s*.95;p.elbN=1.05;p.elbF=1.05;p.sq=Math.abs(s)>.9?1.2:-.6;p.ex="d";p.mouth="o2";p.flut=1}
 else if(an==="atk"||an==="moch"){var A=[[-.8,.3,-4,1.2,"d","g"],[-1.25,.2,-6,1.8,"d","g"],[1.55,.15,7,-1.6,"a","o"],[1.5,.2,6,-1,"a","o"],[1.15,.4,3,0,"d","g"],[.5,.4,1,0,"n","s"]][f%6];
  p.armN=A[0];p.elbN=A[1];p.lean=A[2];p.sq=A[3];p.ex=A[4];p.mouth=A[5];p.legN=A[2]>0?.5:-.25;p.legF=A[2]>0?-.4:.3;p.kneeN=.35;p.kneeF=.35;p.armF=-A[0]*.35;p.flut=A[2]>0?.7:0}
 else if(an==="spc"){var k2=[0,.55,1,1,1,.5][f%6];p.armN=.2+2.5*k2;p.armF=-.1+2.3*k2;p.elbN=.15;p.elbF=.15;p.sq=[0,2,-2,-1.5,-1,0][f%6];p.air=[0,0,6,5,3,0][f%6];p.ex="h";p.mouth="g";p.legN=.3*k2;p.legF=-.3*k2;p.kneeN=.5*k2;p.kneeF=.6*k2;p.flut=k2}
 else if(an==="pose"){p.armN=2.55;p.elbN=.55;p.ex="h";p.mouth="g";p.headT=.05;p.sq=f%2?.6:0;p.blink=f===3}
 else if(an==="hurt"){p.lean=-6;p.sq=1.6;p.ex="x";p.mouth="o";p.armN=-.7;p.armF=.9}
 else if(an==="ko"){p.lean=-9;p.sq=2.4;p.ex="x";p.mouth="o";p.armN=.9;p.armF=-.9}
 return p}
var DEFB={hipY:64,thigh:15.5,shin:15.5,torso:20,upper:12,fore:11,shW:19,hipW:4,headR:13.5,foot:3,limbR:4.2,armR:3.6};
function skel(p,B){var hip={x:50+p.lean*.12,y:B.hipY},lean=p.lean;
 function leg(side,a,kn){var hx=hip.x+side*B.hipW,hy=hip.y,kx=hx+Math.sin(a)*B.thigh,ky=hy+Math.cos(a)*B.thigh,sa=a-kn,ax=kx+Math.sin(sa)*B.shin,ay=ky+Math.cos(sa)*B.shin;return{h:{x:hx,y:hy},k:{x:kx,y:ky},a:{x:ax,y:ay},sa:sa}}
 var LN=leg(1,p.legN,p.kneeN),LF=leg(-1,p.legF,p.kneeF),low=Math.max(LN.a.y,LF.a.y),dy=(100-B.foot)-low-p.air;
 [LN,LF].forEach(function(L){L.h.y+=dy;L.k.y+=dy;L.a.y+=dy});hip.y+=dy;
 var chest={x:hip.x+lean*.5,y:hip.y-B.torso+p.sq},neck={x:chest.x+lean*.12+.5,y:chest.y-3.5+p.sq*.3},head={x:neck.x+1.5+lean*.08,y:neck.y-B.headR+2.5,t:p.headT};
 function arm(sh,a,e){var ex=sh.x+Math.sin(a)*B.upper,ey=sh.y+Math.cos(a)*B.upper,fa=a+e,hx=ex+Math.sin(fa)*B.fore,hy=ey+Math.cos(fa)*B.fore;return{s:sh,e:{x:ex,y:ey},h:{x:hx,y:hy},fa:fa}}
 var sN={x:chest.x+B.shW*.42,y:chest.y+2.5},sF={x:chest.x-B.shW*.38,y:chest.y+2.5};
 return{hip:hip,chest:chest,neck:neck,head:head,LN:LN,LF:LF,AN:arm(sN,p.armN,p.elbN),AF:arm(sF,p.armF,p.elbF)}}
/* ===== Parte 2 · física secundaria ===== */
/* cadena: base (x,y), ángulo inicial (0 = abajo, + = hacia adelante), n segmentos; ondula con la fase del ciclo,
   aletea al correr y se queda atrás con el sway (inercia real). Devuelve la punta. */
function chain(c,x,y,ang,n,len,r0,r1,mat,o){o=o||{};var s=c.s,p=c.p,a=ang,px=x,py=y,amp=o.amp==null?.12:o.amp,fq=o.fq||1,ph=o.ph||0,swA=o.sw==null?.35:o.sw,fl=o.flut==null?.25:o.flut,pts=[[x,y]];
 for(var i=0;i<n;i++){var k=n>1?i/(n-1):1,w=Math.sin(p.t*TAU*fq+ph+i*.9)*amp*(.45+k)+c.sw*swA*(.35+k*.65)+Math.sin(p.t*TAU*2+i*1.3+ph)*fl*p.flut*(.3+k)*.5;a+=w+(o.bend||0)*(i?1:0);var nx=px+Math.sin(a)*len,ny=py+Math.cos(a)*len,r=lerp(r0,r1,k);
  var mm=typeof mat==="function"?mat(i,k):mat;if(o.ang)quad(s,{x:px,y:py},{x:nx,y:ny},lerp(r0,r1,i/n),lerp(r0,r1,(i+1)/n),mm,SPLIT((px+nx)/2,(py+ny)/2,0));else s.cap(px,py,nx,ny,r,mm,o.form?o.form(px,py,nx,ny,r):sph((px+nx)/2-r*.4,(py+ny)/2-r*.5,r*1.8,len*.8+r,o.b||.15));px=nx;py=ny;pts.push([px,py])}
 return{x:px,y:py,a:a,pts:pts}}
function limb(s,a,b,r,mat,bias){s.cap(a.x,a.y,b.x,b.y,r,mat,sph((a.x+b.x)/2-r*.5,(a.y+b.y)/2-r*.6,r*1.9,Math.hypot(b.x-a.x,b.y-a.y)*.7+r,bias==null?.2:bias))}
function ball(s,x,y,rx,ry,mat,b,op){s.ell(x,y,rx,ry,mat,sph(x-rx*.35,y-ry*.4,rx*1.15,ry*1.15,b==null?.3:b),op)}
/* ===== modo angular (Neón Noir): facetas, cuñas y luz dividida en planos ===== */
function SPLIT(cx,cy,o,dark){o=o||0;return function(x,y){var d=(x-cx)*.62+(y-cy)*.78;return d>o?(dark?0:1):2}}
function quad(s,a,b,r0,r1,mat,form){var dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;s.poly([a.x+nx*r0,a.y+ny*r0,b.x+nx*r1,b.y+ny*r1,b.x-nx*r1,b.y-ny*r1,a.x-nx*r0,a.y-ny*r0],mat,form||SPLIT((a.x+b.x)/2,(a.y+b.y)/2,0))}
function shard(s,x,y,ang,len,w,mat,form){var tx=x+Math.sin(ang)*len,ty=y+Math.cos(ang)*len,nx=Math.cos(ang)*w,ny=-Math.sin(ang)*w;s.poly([x+nx,y+ny,tx,ty,x-nx,y-ny],mat,form||SPLIT(x,y,0))}
/* ===== cuerpo estándar ===== */
function drawLeg(c,L,far){var s=c.s,M=c.M,B=c.B;if(c.sp.ang){quad(s,L.h,L.k,B.limbR+.5,B.limbR-.3,M.thigh||M.bottom,far?flat(1):null);quad(s,L.k,L.a,B.limbR-.3,B.limbR-1,M.shin||M.leg||M.bottom,far?flat(1):null);var fx=L.a.x;s.poly([fx-2.6,L.a.y-2.5,fx+1.5,L.a.y-2.5,fx+6.4,L.a.y+2.6,fx-2.6,L.a.y+2.6],M.shoe,far?flat(1):SPLIT(fx+1,L.a.y,1));return}limb(s,L.h,L.k,B.limbR+.4,M.thigh||M.bottom,far?.05:.2);limb(s,L.k,L.a,B.limbR-.3,M.shin||M.leg||M.bottom,far?.05:.2);
 if(M.boot)limb(s,{x:L.k.x+(L.a.x-L.k.x)*.45,y:L.k.y+(L.a.y-L.k.y)*.45},L.a,B.limbR+.1,M.boot,far?.05:.25);
 var fx=L.a.x+2.6,fy=L.a.y+1.2;ball(s,fx,fy,B.foot+2.4,B.foot,M.shoe,far?.05:.3);if(M.sole)s.rect(fx-B.foot-2.2,fy+B.foot-1.2,B.foot*2+4.4,1.2,M.sole,flat(3))}
function drawArm(c,A,far){var s=c.s,M=c.M,B=c.B;if(c.sp.ang){quad(s,A.s,A.e,B.armR+.6,B.armR-.4,M.sleeve||M.top,far?flat(1):null);quad(s,A.e,A.h,B.armR-.4,B.armR-1,M.fore||M.sleeve||M.top,far?flat(1):null);s.poly([A.h.x-2,A.h.y-1.6,A.h.x+2.2,A.h.y-2,A.h.x+2,A.h.y+2.2,A.h.x-1.6,A.h.y+1.8],M.hand||M.skin,far?flat(1):flat(2));return}limb(s,A.s,A.e,B.armR+.3,M.sleeve||M.top,far?.02:.22);limb(s,A.e,A.h,B.armR-.2,M.fore||M.sleeve||M.top,far?.02:.22);if(M.cuff)s.cap(A.e.x+(A.h.x-A.e.x)*.72,A.e.y+(A.h.y-A.e.y)*.72,A.e.x+(A.h.x-A.e.x)*.86,A.e.y+(A.h.y-A.e.y)*.86,B.armR+.2,M.cuff,flat(3));ball(s,A.h.x,A.h.y,2.9,2.9,M.hand||M.skin,far?.05:.35)}
function drawTorso(c){var s=c.s,M=c.M,K=c.k,ch=c.K.chest,hp=c.K.hip,B=c.B,h=hp.y-ch.y;if(c.sp.ang){var sw=B.shW*.52;s.poly([ch.x-sw*.92,ch.y-.5,ch.x+sw,ch.y-1,hp.x+B.hipW+3.6,hp.y-2,hp.x+B.hipW+2.6,hp.y+2,hp.x-B.hipW-3,hp.y+2,hp.x-B.hipW-3.6,hp.y-2],M.top,SPLIT(ch.x+2,(ch.y+hp.y)/2,1.5));s.poly([hp.x-B.hipW-3.4,hp.y-2.5,hp.x+B.hipW+3.6,hp.y-2.5,hp.x+B.hipW+3.2,hp.y+3,hp.x-B.hipW-3,hp.y+3],M.bottom,SPLIT(hp.x+1,hp.y,1));return}
 s.cap(hp.x,hp.y-2,ch.x,ch.y+3,B.shW*.36,M.top,sph(ch.x-3,ch.y+2,B.shW*.6,h*.9,.28));
 ball(s,hp.x,hp.y-1.5,B.hipW+5.2,4.6,M.bottom,.15)}
function drawHead(c){var s=c.s,M=c.M,H=c.K.head,B=c.B;if(c.sp.ang){var w=B.headR,h=B.headR*1.08;quad(s,c.K.neck,{x:H.x-1,y:H.y+h*.6},2.2,2.2,M.skin,flat(1));s.poly([H.x-w*.85,H.y-h*.7,H.x+w*.55,H.y-h*.95,H.x+w*1.02,H.y-h*.15,H.x+w*.82,H.y+h*.55,H.x+w*.18,H.y+h*.98,H.x-w*.5,H.y+h*.72,H.x-w*.98,H.y+h*.05],M.skin,SPLIT(H.x-1,H.y,4.5));return}s.cap(c.K.neck.x,c.K.neck.y+2,H.x-1,H.y+B.headR-3,2.6,M.skin,flat(1));ball(s,H.x,H.y,B.headR-.6,B.headR,M.skin,.42)}
/* ===== Parte 3 · caras ===== */
function D2(cv,k){var g=cv.getContext("2d");return{g:g,X:function(u){return Math.round(u*k)},Y:function(u){return Math.round((u+OY)*k)},r:function(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}}}
function faceN(c,o){var d=c.d,H=c.K.head,p=c.p,B=c.B,r=d.r,ey=d.Y(H.y+(o.ey==null?.5:o.ey)),x1=d.X(H.x+(o.ex1==null?B.headR*.42:o.ex1)),x2=d.X(H.x+(o.ex2==null?-B.headR*.18:o.ex2)),ec=o.eye||"#1b1230",gl=o.glow;
 if(p.blink||p.ex==="h"){r(x1-1,ey+1,3,1,ec);r(x2-1,ey+1,2,1,ec);return}r(x1-1,ey,3,2,ec);r(x2-1,ey,2,2,ec);if(gl){r(x1,ey,1,1,gl);r(x2,ey,1,1,gl)}if(o.mouth)r(d.X(H.x+B.headR*.35),d.Y(H.y+B.headR*.6),2,1,o.mouth)}
function face(c,o){var d=c.d,H=c.K.head,p=c.p,big=c.k>=.75,ex=o.ex||p.ex,blink=p.blink||o.blink,L=o.lid||"#1b1230",ir=o.iris||"#3a6ad8",il=o.irisL||"#8ab8ff",pu=o.pupil||"#120a1e",wh="#f6f2ff",sk=o.skinS||"#c27a5e";
 var ex1=d.X(H.x+(o.ex1==null?5.5:o.ex1)),ex2=d.X(H.x+(o.ex2==null?-3.5:o.ex2)),ey=d.Y(H.y+(o.ey==null?1:o.ey)),r=d.r,mid=!big&&c.k>=.5,W=big?5:mid?4:3,Hh=big?6:mid?5:4;
 function brow(x,w,far){var by=ey-(big?3:2),sl=ex==="a"?1:ex==="x"?-1:0;if(ex==="h")by--;var bc=o.brow||L;for(var i=0;i<w;i++){var yy=by+(sl?Math.round((far?-(i-w/2):(i-w/2))*sl*.5):0);r(x+i,yy,1,big?2:1,bc)}}
 function eye(x,far){var w=far?W-1:W;if(ex==="h"){r(x,ey+1,1,1,L);r(x+1,ey,w-2,1,L);r(x+w-1,ey+1,1,1,L);return}
  if(blink||ex==="x"&&p.f%2){r(x,ey+Hh-3,w,1,L);return}
  if(ex==="x"){r(x,ey,1,1,L);r(x+w-1,ey,1,1,L);r(x+1,ey+1,w-2,1,L);r(x,ey+2,1,1,L);r(x+w-1,ey+2,1,1,L);return}
  r(x,ey,w,1,L);if(!far)r(x+w,ey-1,1,1,L);
  r(x,ey+1,w,Hh-2,wh);var ix=far?x:x+1,iw=Math.max(2,w-(far?1:2));r(ix,ey+1,iw,Hh-2,ir);r(ix,ey+Hh-(big?3:2),iw,big?2:1,il);r(ix+Math.floor(iw/2)-(big?1:0),ey+(big?2:2),big?2:1,big?2:1,pu);r(ix,ey+1,1,1,"#ffffff");if(big)r(ix+iw-1,ey+Hh-3,1,1,"#ffffff");if(big)r(x,ey+Hh-1,w,1,sk)}
 if(!o.noBrow){brow(ex2-(big?1:0),W,true);brow(ex1,W+1,false)}eye(ex2,true);eye(ex1,false);
 /* rubor */ if(o.blush!==false){r(ex1-(big?1:1),ey+Hh+(big?1:0),big?3:2,1,o.blushC||"#f08a9a");if(big)r(ex2-1,ey+Hh+1,2,1,o.blushC||"#f08a9a")}
 /* boca */ var mx=d.X(H.x+(o.mx==null?4:o.mx)),my=d.Y(H.y+(o.my==null?8:o.my)),m=o.mouth||p.mouth,mc=o.mouthC||"#5a1e2a";
 if(m==="g"){r(mx-(big?2:1),my,big?6:4,1,mc);r(mx-(big?1:1),my+1,big?4:3,1,"#f6f2ff");if(big){r(mx-1,my+2,4,1,mc);r(mx,my+3,2,1,"#e0607a")}}
 else if(m==="o"){r(mx,my,big?3:2,big?3:2,mc);if(big)r(mx+1,my+2,1,1,"#e0607a")}
 else if(m==="o2"){r(mx,my,big?3:2,big?2:1,mc)}
 else if(m==="none"){}else if(m==="c"){r(mx-1,my,1,1,mc);r(mx,my+1,1,1,mc);r(mx+1,my,1,1,mc);r(mx+2,my+1,1,1,mc);r(mx+3,my,1,1,mc)}
 else{r(mx-(big?1:0),my,1,1,mc);r(mx,my+1,big?3:2,1,mc);r(mx+(big?3:2),my,1,1,mc)}}
/* ===== Parte 4 · render ===== */
function frame(id,an,f,sw,bot){var sp=SPEC[id];if(!sp)return null;sw=sw||0;var key=id+"|"+an+"|"+f+"|"+sw+"|"+(bot?1:0);if(CACHE[key])return CACHE[key];
 var k=sp.k,W=Math.round(100*k),Hh=Math.round((100+OY+2)*k),s=new S(W,Hh,sp.pal);s.sc=k;s.oy=OY;var p=pose(an,f);if(sp.mod)sp.mod(p);var B={};for(var q in DEFB)B[q]=DEFB[q];if(sp.B)for(var q2 in sp.B)B[q2]=sp.B[q2];
 var K=skel(p,B),c={s:s,p:p,K:K,B:B,M:sp.M,sw:sw,bot:bot,k:k,sp:sp,an:an,f:f};
 if(sp.quad)sp.draw(c);else{if(sp.back)sp.back(c);drawArm(c,K.AF,true);if(!sp.noLegs){drawLeg(c,K.LF,true);drawLeg(c,K.LN,false)}if(sp.legs)sp.legs(c);(sp.torso||drawTorso)(c);if(sp.body)sp.body(c);(sp.headF||drawHead)(c);if(sp.head)sp.head(c);drawArm(c,K.AN,false);if(sp.front)sp.front(c)}
 var cv=s.render({rim:sp.rim||"#6ff5ff"});c.d=D2(cv,k);if(an!=="back"){if(sp.face)sp.face(c);else if(sp.ang)faceN(c,sp.faceO||{});else face(c,sp.faceO||{})}if(sp.detail)sp.detail(c);if(bot&&sp.bot)sp.bot(c,cv);
 return CACHE[key]=cv}
/* resorte de inercia: velocidad horizontal relativa al frente → sway cuantizado (5 niveles) */
function spring(o,vx,face,dt){var tgt=cl(-(vx*(face<0?-1:1))/90,-1,1);o.rsv=(o.rsv||0)+((tgt-(o.rsw||0))*60-(o.rsv||0)*9)*dt;o.rsw=cl((o.rsw||0)+o.rsv*dt,-1.2,1.2);return Math.round(o.rsw*2)/2}
return{SPLIT:SPLIT,quad:quad,shard:shard,faceN:faceN,sph:sph,cyl:cyl,flat:flat,SPEC:SPEC,frame:frame,pose:pose,skel:skel,chain:chain,limb:limb,ball:ball,face:face,spring:spring,has:function(id){return!!SPEC[id]},OY:OY,TAU:TAU,clear:function(){CACHE={}}}})();
