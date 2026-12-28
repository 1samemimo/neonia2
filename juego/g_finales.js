/* NEONIA · FINALES: caer y ganar con actuación.
   · Al perder: el golpe se congela un instante, el héroe sale volando, rebota, queda tirado y se deshace en pixeles; el compañero se le acerca. Luego se cierra el telón.
   · Al ganar: una ola sale del jefe y revienta a los bugs uno por uno; el héroe brinca y festeja con su propio gesto, y su compañero con él.
   Todo con giros de pixel exacto (N.MOT); nada se estira ni se suaviza. Respeta «Reducir movimiento». */
(function(N){"use strict";
var F=N.FINAL={err:null},M=Math,rd=M.round,fl=M.floor,sn=M.sin,PI=M.PI;if(!N.MOT||!N.MOT.gira)return;
function now(){return performance.now()/1000}function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function cl(v,a,b){return v<a?a:v>b?b:v}function sal(k){return 1-M.pow(1-k,3)}
function warn(e){if(!F.err){F.err=String(e&&e.stack||e);console.warn("finales",e)}}
function hh(i,s){var x=M.imul(i+1,374761393)+M.imul(s+7,668265263)|0;x=M.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296}
var ACC={nova:"#ffb04a",volt:"#8fe8ff",kumo:"#d8e4ff",pixa:"#9dff5c",brinco:"#ff8a5a",zafira:"#ffd23c",turbo:"#ff5a5a",glitchy:"#ff4fd8",bombo:"#ff7ad0",grafi:"#b07aff",lupe:"#5cf0c0",xolo:"#7ae0ff",pomeo:"#ffb8d8",papitas:"#ffe27a"};
/* acostado: girado 90° exactos y recortado a su dibujo */
var AC=new WeakMap();function acostado(src){var o=AC.get(src);if(o)return o;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,m=0,n=0,i,j,px=[];for(j=0;j<h;j++)for(i=0;i<w;i++)if(d[(j*w+i)*4+3]>60){if(i<a)a=i;if(i>m)m=i;if(j<b)b=j;if(j>n)n=j}
 var W=n-b+1,H=m-a+1,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");g.translate(0,H);g.rotate(-PI/2);g.drawImage(src,-a,-b);
 var q=g.getImageData(0,0,W,H).data;for(j=0;j<H;j+=2)for(i=0;i<W;i+=2){var k=(j*W+i)*4;if(q[k+3]>60&&q[k]+q[k+1]+q[k+2]>120)px.push([i,j,"rgb("+q[k]+","+q[k+1]+","+q[k+2]+")"])}
 AC.set(src,o={c:c,px:px});return o}
function polvo(g,x,y,u,n,s){if(u<0||u>.5)return;for(var i=0;i<n;i++){var a=(i/(n-1)-.5)*2,k=u/.5,r=M.max(1,rd((1-k)*3.4));g.fillStyle=i%2?"#cfc4ec":"#8a7ab4";g.fillRect(rd(x+a*(9+k*17)-r/2),rd(y-2-hh(i,s)*7*k-r/2),r,r)}}
function sombra(g,x,y,w){g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y,w,3,0,0,PI*2);g.fill()}
/* ---------- caer ---------- */
F.T=2150;
F.cae=function(g,t,P,R){var z=F.z;if(!z||z.R!==R){z=F.z={R:R,t0:now(),x:P.x,y:P.y,fc:P.face<0?-1:1};var c0=R._cp;if(c0)c0.triste=1}
 var u=now()-z.t0,d=-z.fc,sk=(N.S.skin&&N.S.skin[P.id])|0,hit=N.heroF(P.id,"hit",0,sk),k=sal(cl((u-.1)/.75,0,1)),x=rd(z.x+d*30*k),y=rd(z.y),alt=0,gi=0,col=ACC[P.id]||"#8ff0ff";P.x=z.x+d*30*k;
 if(rm()){k=1;u=u<.3?.02:u+.9}
 if(u<.1)alt=0;else if(u<.56){var q=(u-.1)/.46;alt=sn(q*PI)*24;gi=q<.28?0:q<.62?1:2}else if(u<.8){alt=sn((u-.56)/.24*PI)*7;gi=2}else if(u<.94){alt=sn((u-.8)/.14*PI)*2;gi=2}else gi=2;
 sombra(g,x,y,gi===2?15-alt*.2:9);
 if(u<.1){var f0=N.S.opts.flash&&fl(u*40)%2?N.flashF(hit,"fin"+P.id+sk,"#ffffff"):hit;g.save();g.translate(x+(fl(u*60)%2?1:-1),y+3);if(z.fc<0)g.scale(-1,1);g.drawImage(f0,-(hit.width>>1),-hit.height);g.restore();
  for(var i=0;i<10;i++){var a=i/10*PI*2+.3,r0=12+u*90;g.fillStyle=i%2?"#ffffff":"#ff5a6a";g.fillRect(rd(x+M.cos(a)*r0)-1,rd(y-18+sn(a)*r0*.8)-1,3,3)}return}
 if(gi<2){var im=gi?N.MOT.gira(hit,7):hit;g.save();g.translate(x,rd(y-alt));if(z.fc<0)g.scale(-1,1);if(gi)g.drawImage(im,-(im.width>>1),-20-(im.height>>1));else g.drawImage(im,-(im.width>>1),3-im.height);g.restore();return}
 var A=acostado(hit),w=A.c.width,H=A.c.height,ds=u-1.05,x0=-(w>>1),y0=rd(3-H-alt);g.save();g.translate(x,y);if(z.fc<0)g.scale(-1,1);
 if(ds<=0)g.drawImage(A.c,x0,y0);else{/* se deshace por renglones, de arriba a abajo, y sus pixeles suben */var lim=fl(cl(ds/.95,0,1)*H*.92);if(lim<H)g.drawImage(A.c,0,lim,w,H-lim,x0,y0+lim,w,H-lim);if(lim<H-1&&lim>0){g.fillStyle=col;for(i=0;i<w;i+=2)if(hh(i,lim)>.45)g.fillRect(x0+i,y0+lim,2,1)}
  A.px.forEach(function(p,n){var s=ds-p[1]/H*.95/.92;if(s<0||s>.9)return;var r=hh(n,3);if(r>.62)return;var k2=s/.9,yy=y0+p[1]-k2*k2*46-r*10*k2,xx=x0+p[0]+sn(s*7+n)*3*k2;if(k2>.6&&fl(t*24+n)%2)return;g.fillStyle=n%3?p[2]:col;g.fillRect(rd(xx),rd(yy),k2<.5?2:1,k2<.5?2:1)})}
 g.restore();polvo(g,x,y,u-.56,9,1);polvo(g,x,y,u-.8,5,2);
 /* estrellitas dando vueltas mientras está tirado */
 if(u>.66&&ds<.15)for(i=0;i<3;i++){var b=t*5+i*2.1;g.fillStyle="#ffe066";g.fillRect(rd(x+d*w*.3+M.cos(b)*8),rd(y-H-5+sn(b)*2.4),2,2)}};
/* ---------- ganar ---------- */
var GE={nova:["atk",0],volt:["atk",0],kumo:["spc",2],pixa:["spc",2],brinco:["spc",1],zafira:["spc",2],turbo:["atk",0],glitchy:["atk",0],bombo:["spc",2],grafi:["spc",3],lupe:["spc",2],xolo:["spc",3],pomeo:["spc",3],papitas:["spc",3]};
F.gana=function(g,t,P,R){var z=F.w;if(!z||z.R!==R)z=F.w={R:R,t0:now(),q:0,c:0};if(P.moving){z.q=now();return false}var u=now()-M.max(z.q+.15,z.t0+.35);if(u<0)return false;
 var ge=GE[P.id]||["idle",0],sk=(N.S.skin&&N.S.skin[P.id])|0,per=.52,n=fl(u/per),k=(u%per)/per,sal2=n<4&&!rm(),alt=0,sx=1,sy=1,arr=1;
 if(sal2){if(k<.16){sy=.9;sx=1.08;arr=0}else if(k<.82){alt=sn((k-.16)/.66*PI)*(n%2?9:14);sy=k<.4?1.06:1;sx=k<.4?.96:1}else{sy=.92;sx=1.06;arr=n%2?0:1}}
 var im=N.heroF(P.id,arr?ge[0]:"idle",arr?ge[1]:0,sk),x=rd(P.x),y=rd(P.y),w=rd(im.width*sx),H=rd(im.height*sy),fi=(sx!==1||sy!==1)&&N.MOT.fit(im,w,H)||im;sombra(g,x,y,9-alt*.18);
 g.save();g.translate(x,rd(y+3-alt));if(P.face<0)g.scale(-1,1);g.drawImage(fi,-rd(fi.width/2),-fi.height);g.restore();if(sal2&&k>.82)polvo(g,x,y,(k-.82)*1.2,5,n);
 for(var i=0;i<7;i++){var v=(t*.8+i/7)%1,a=i*2.4;g.fillStyle=i%2?"#ffffff":ACC[P.id]||"#ffd23c";var X=rd(x+M.cos(a)*20),Y=rd(y-10-v*44);if(v<.85){g.fillRect(X,Y,1,3);g.fillRect(X-1,Y+1,3,1)}}
 return true};
/* se dibuja hasta el final, encima del mundo ya sin color y del jefe caído: es lo único que importa en ese momento */
F.hero=function(g,t,P,R){if(R.over&&P.hp<=0&&!P.down)return true;if(R.won&&!R.inf&&!P.down&&!R.over){if(P.moving){if(F.w)F.w.q=now();return false}return !!(F.w&&F.w.R===R&&F.w.pose)}return false};
F.encima=function(g,t,cx,cy){var R=N.R,P=R&&R.P;if(!P||P.down)return;g.save();g.translate(-cx,-cy);try{if(R.over&&P.hp<=0)F.cae(g,t,P,R);else if(R.won&&!R.inf&&!R.over)F.w={R:R,t0:F.w&&F.w.R===R?F.w.t0:now(),q:F.w&&F.w.R===R?F.w.q:0,pose:0},F.w.pose=F.gana(g,t,P,R)?1:0}catch(e){warn(e)}g.restore()};
/* la ola que limpia la calle: sale del jefe y truena a los que se ven */
F.barre=function(e,R){var L=[],n=0;R.E.forEach(function(q){if(q.dead)return;var d=M.hypot(q.x-e.x,q.y-e.y),c=R.cam||{x:0,y:0},ve=q.x>c.x-20&&q.x<c.x+N.LW+20&&q.y>c.y-20&&q.y<c.y+N.LH+50;if(R.coop||!ve||rm()||n>70||q.boss||q.mini){q.dead=1;return}n++;q.stun=9;q.kx=q.ky=0;L.push([d,q])});
 L.forEach(function(z){setTimeout(function(){var q=z[1];if(q.dead)return;q.dead=1;try{if(N.R===R&&N.ANIM)N.ANIM.die(q)}catch(x){warn(x)}},120+z[0]*2.6)});if(!rm())R.FX.push({ring:1,x:e.x,y:e.y,r:420,t:1.1,T:1.1,c:"#ffe066",grow:1})};
/* confeti en pantalla mientras festejas (en tu remate, si tienes) */
var tC=0,oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments);try{var R=N.R,C=N.COMPAS;if(R&&R.won&&!R.inf&&!R.over&&C&&C.echa&&!rm()&&F.w&&F.w.R===R&&now()-F.w.t0<3.4){tC-=dt||.016;if(tC<=0&&C.PF.length<110){tC=.16;var q=C.RB[C.S().r]||C.RB.confeti,x=R.cam.x+M.random()*N.LW,y=R.cam.y+M.random()*N.LH*.35;C.echa(q,x,y,q.k==="papel"||q.k==="petalo"||q.k==="bit"?7:3,1)}}}catch(e){warn(e)}return r};
})(N);
