/* NEONIA 2 — RIG 2 · elenco: jefes secretos
   Kevin "Badbuncio": disfraz de chica caballo de carreras (orejas con listón, cola larga, seda de jockey con rombos,
   dorsal 7, botas altas), rizos propios, sin barba; arma de ingeniero en energías: báculo-turbina eólica.
   MiaWhikini: streamer gamer cocinera — bob corto con puntas lila, audífonos con orejas de gato LED, sudadera
   enorme con pata, calcetas a rayas, cola de gato, micrófono-batidor. Fase final: gatita calicó con audífonos. */
(function(){"use strict";
var R=RIG,sph=RIG.sph,cyl=RIG.cyl,flat=RIG.flat,TAU=Math.PI*2,chain=R.chain,ball=R.ball,limb=R.limb;
/* ====================== KEVIN (fiel a sus fotos + disfraz de chica caballo) ====================== */
R.SPEC.badbuncio={k:.92,rim:"#ffb04f",
 pal:{skin:"#e6a984",hair:"#2e211c",ear:"#7a4e32",earIn:"#f4e8dc",tail:"#4a2e22",blouse:"#f4f0ff",red:"#e8303e",skirt:"#2a2238",bow:"#ffc23c",stock:"#f4f0ff",str:"#2a2238",shoe:"#3a2a2a",metal:"#9aa6c4",p1:"#e8303e",p2:"#ffc23c",p3:"#20c9a6",p4:"#ff8a1f",hub:"#ffd23c"},
 M:{skin:"skin",top:"blouse",sleeve:"blouse",fore:"blouse",cuff:"red",bottom:"skirt",thigh:"stock",shin:"stock",shoe:"shoe",sole:"red",hand:"skin"},
 B:{shW:26,hipW:4.6,headR:14.6,limbR:5.4,armR:4.6,torso:19,hipY:63},
 mod:function(p){if(p.an==="idle"||p.an==="run"||p.an==="hurt"){p.armN=(p.an==="run"?p.armN*.35:0)+.6;p.elbN=.95}if(p.an==="idle")p.mouth="g"},
 back:function(c){var K=c.K,H=K.head,hp=K.hip,s=c.s;
  chain(c,hp.x-8,hp.y-6,-1.15,7,5.4,5,2.2,"tail",{amp:.12,sw:.55,flut:.6,bend:.1,b:.15});chain(c,hp.x-8.5,hp.y-6.5,-1.05,6,5.2,2.4,1,"ear",{amp:.14,sw:.6,flut:.6,ph:1.4,bend:.11,b:.5});
  /* moño amarillo grande atrás */
  var bx=hp.x-9,by=hp.y-10;ball(s,bx-4,by-2,5,3.4,"bow",.3);ball(s,bx-3,by+3,4.4,3,"bow",.3);chain(c,bx,by,-.7,3,4,2.2,1.4,"bow",{amp:.15,sw:.6,flut:.7,b:.3});chain(c,bx,by+1,-.25,3,4,2,1.2,"bow",{amp:.15,sw:.6,flut:.7,ph:1,b:.3});
  ball(s,H.x-3,H.y+.5,14.4,13.6,"hair",.12)},
 torso:function(c){var s=c.s,K=c.K,ch=K.chest,hp=K.hip,B=c.B;
  /* falda oscura con orilla roja */
  s.poly([hp.x-10,hp.y-3,hp.x+10.5,hp.y-3,hp.x+13.5,hp.y+6,hp.x-13,hp.y+6],"skirt",sph(hp.x-3,hp.y-2,14,8,.25));s.cap(hp.x-12.6,hp.y+6,hp.x+13,hp.y+6,1.3,"red",flat(2));
  /* blusa blanca amplia (complexión grande) y faja roja */
  s.cap(hp.x,hp.y-10,ch.x,ch.y+4,11,"blouse",sph(ch.x-3,ch.y+3,15,15,.3));s.rect(hp.x-11,hp.y-10,22.5,6,"red",flat(2));s.cap(hp.x-11,hp.y-10,hp.x+11.5,hp.y-10,.8,"bow",flat(3))},
 body:function(c){var s=c.s,K=c.K,ch=K.chest,N=K.neck;s.poly([N.x-5,N.y+2,N.x+5,N.y+2,N.x,N.y+9],"red",flat(2));s.cap(N.x-5,N.y+2,N.x,N.y+9,.7,"blouse",flat(3));s.cap(N.x+5,N.y+2,N.x,N.y+9,.7,"blouse",flat(3))},
 legs:function(c){var s=c.s;[c.K.LF,c.K.LN].forEach(function(L){for(var i=0;i<4;i++){var t=.2+i*.2,x=L.k.x+(L.a.x-L.k.x)*t,y=L.k.y+(L.a.y-L.k.y)*t;s.cap(x-4.6,y,x+4.6,y,1,"str",flat(2))}})},
 head:function(c){var s=c.s,H=c.K.head,p=c.p,t=p.t;
  /* pelo oscuro corto y ondulado, pegado a la cabeza */
  ball(s,H.x+.5,H.y-5,15.2,10.5,"hair",.3,{clip:function(x,y){return y<H.y-3||x<H.x-7}});
  var bo=Math.sin(t*TAU-.8)*.4;[[-8,-11,3.4],[-3,-13.4,3.6],[2.5,-13.6,3.4],[7.5,-11.6,3.2],[11,-7.5,2.8],[-11.5,-6,3]].forEach(function(q,i){ball(s,H.x+q[0],H.y+q[1]+bo*(i%2?1:.5),q[2],q[2]*.9,"hair",.35)});
  for(var i=0;i<3;i++)chain(c,H.x+3+i*3.4,H.y-8.6,.05+i*.08,2,2.6,2.2,1.3,"hair",{amp:.05,sw:.25,flut:.35,ph:i,b:.35});
  /* orejas de caballo con listón rojo */
  var tw=p.f===3||p.f===7?.22:0;
  [[-6,-14,Math.PI+.3,0],[5,-15,Math.PI-.14,1]].forEach(function(e){var ex=H.x+e[0],ey=H.y+e[1],a=e[2]+(e[3]?tw:-tw*.5);chain(c,ex,ey,a,2,4.6,3.2,1.2,"ear",{amp:.06,sw:.3,flut:.3,ph:e[3]*2,b:.3});chain(c,ex+.4,ey-1,a,2,3.4,1.5,.6,"earIn",{amp:.06,sw:.3,flut:.3,ph:e[3]*2,b:.5})});
  var rx=H.x+7,ry=H.y-15;ball(s,rx-2.2,ry,2.4,1.8,"red",.3);ball(s,rx+2.2,ry+.4,2.4,1.8,"red",.3);ball(s,rx,ry+.2,1.2,1.2,"bow",.45);chain(c,rx,ry+1,-.3,2,2.6,1,.7,"red",{amp:.2,sw:.5,flut:.5})},
 front:function(c){var s=c.s,A=c.K.AN,p=c.p,hx=A.h.x+.6,hy=A.h.y;
  /* rehilete-turbina gigante: energía eólica */
  s.cap(hx,hy+14,hx,hy-38,1.4,"metal",cyl(hx,1.5,hy-38,hy+14,.2));ball(s,hx,hy+14.5,1.9,1.9,"hub",.3);
  var spin=p.t*TAU*(p.an==="run"?2:p.an==="atk"||p.an==="spc"?3:1)+(p.an==="atk"?p.f*.7:0),cx=hx,cy=hy-40,cols=["p1","p2","p3","p4"];
  for(var i=0;i<4;i++){var a=spin+i*TAU/4,a2=a+.9,L=12.5;s.poly([cx,cy,cx+Math.cos(a)*L,cy+Math.sin(a)*L,cx+Math.cos(a2)*L*.62,cy+Math.sin(a2)*L*.62],cols[i],flat(i%2?3:2))}
  ball(s,cx,cy,2.2,2.2,"hub",.45)},
 face:function(c){R.face(c,{iris:"#4a2a1a",irisL:"#8a5a36",brow:"#2e211c",blushC:"#ec8f86",ex1:5.4,ex2:-3.8,ey:.8,mx:4.6,my:8})},
 detail:function(c){var d=c.d,K=c.K,p=c.p;
  if(p.an==="atk"&&p.f>=2&&p.f<=3||p.an==="spc"&&p.f>=2){var A=K.AN,cx=d.X(A.h.x+.6),cy=d.Y(A.h.y-40);for(var i=0;i<8;i++){var a=i/8*TAU+p.f;d.r(cx+Math.round(Math.cos(a)*16),cy+Math.round(Math.sin(a)*15),2,2,i%2?"#2cf5ff":"#ffd23c")}}},
 bot:function(c,cv){var d=c.d,H=c.K.head;d.r(d.X(H.x+5.4),d.Y(H.y+1.5),4,3,"#ff3d4d");d.r(d.X(H.x+6.4),d.Y(H.y+2),1,1,"#ffffff");d.r(d.X(H.x+9),d.Y(H.y+3),4,1,"#2cf5ff")}};
/* ====================== MIA (fiel a su modelo) ====================== */
R.SPEC.mia={k:.92,rim:"#ff9ad8",
 pal:{skin:"#f8dcd0",hair:"#5a3426",hairL:"#8a5a40",earIn:"#f6e0cc",clip:"#f4f0ff",blouse:"#f2c0d2",frill:"#fde6f0",belt:"#221a30",metal:"#c8c4d6",skirt:"#2a2238",stock:"#2a2238",shoe:"#1b1230",mic:"#b07aff",micH:"#3a3450",tail:"#5a3426"},
 M:{skin:"skin",top:"blouse",sleeve:"blouse",fore:"blouse",cuff:"frill",bottom:"skirt",thigh:"stock",shin:"stock",shoe:"shoe",sole:"metal"},
 B:{shW:18,hipW:3.4,headR:15,limbR:3.7,armR:3.6,hipY:64},
 mod:function(p){if(p.an==="idle"||p.an==="run"||p.an==="pose")p.ex="h";if(p.an==="idle")p.mouth="s"},
 back:function(c){var K=c.K,H=K.head,hp=K.hip,s=c.s;
  chain(c,hp.x-5,hp.y-3,-1.25,8,4,2.6,1.8,"tail",{amp:.16,sw:.5,flut:.4,bend:.13,b:.2});
  /* melena larga hasta la cintura: varios mechones con inercia */
  for(var i=0;i<4;i++)chain(c,H.x-11+i*3,H.y-2+i*.5,-.18-i*.06,5,6,5.2-i*.4,3.2,"hair",{amp:.08,sw:.5,flut:.5,ph:i*1.1,b:.15});
  ball(s,H.x-2.5,H.y+.5,15.6,14.6,"hair",.12)},
 torso:function(c){var s=c.s,K=c.K,ch=K.chest,hp=K.hip,B=c.B;
  /* falda negra con olán */
  s.poly([hp.x-8,hp.y-3,hp.x+8.5,hp.y-3,hp.x+11.5,hp.y+5,hp.x-11,hp.y+5],"skirt",sph(hp.x-3,hp.y-2,12,7,.25));for(var i=0;i<5;i++)ball(s,hp.x-9+i*5,hp.y+5,2.6,1.4,"skirt",.35);
  /* blusa rosa y corsé negro con hebillas */
  s.cap(hp.x,hp.y-6,ch.x,ch.y+4,8,"blouse",sph(ch.x-3,ch.y+3,12,14,.3));s.rect(hp.x-7,hp.y-9.5,14.5,6.5,"belt",flat(1));
  /* mangas abombadas */
  ball(s,K.AF.s.x-.5,K.AF.s.y+2,5,5.4,"blouse",.2)},
 body:function(c){var s=c.s,K=c.K,ch=K.chest,N=K.neck;
  /* olanes del cuello */
  for(var i=0;i<4;i++)ball(s,N.x-3+i*2.4,N.y+5+Math.abs(i-1.5)*.6,1.9,1.5,"frill",.5);s.cap(ch.x+1,ch.y+6,ch.x+1,ch.y+11,1.3,"frill",flat(3));
  s.cap(N.x-3,N.y+2.2,N.x+3.6,N.y+2.2,1.1,"belt",flat(1))},
 head:function(c){var s=c.s,H=c.K.head,p=c.p;
  ball(s,H.x+1,H.y-4.5,15.6,11.5,"hair",.3,{clip:function(x,y){return y<H.y-1.5||x<H.x-6}});
  for(var i=0;i<5;i++)chain(c,H.x-1+i*3.2,H.y-9.5,-.12+i*.06,2,3.6,2.6,1.4,"hair",{amp:.05,sw:.25,flut:.3,ph:i,b:.3});
  /* mechón largo del frente y trencita */
  chain(c,H.x+12,H.y-4,.06,5,4,2.6,1.6,"hair",{amp:.07,sw:.45,flut:.45,ph:1,b:.35});
  chain(c,H.x-11,H.y+2,-.08,6,3.2,2,1.4,function(i){return i%2?"hair":"hairL"},{amp:.07,sw:.45,flut:.45,ph:2,b:.25});
  /* orejas de gato esponjosas */
  var tw=p.f===2||p.f===6?.25:0;[[-7,-14,Math.PI+.42,0],[6,-15,Math.PI-.25,1]].forEach(function(e){chain(c,H.x+e[0],H.y+e[1],e[2]+(e[3]?tw:-tw*.4),2,4,4.2,1,"hair",{amp:.05,sw:.3,flut:.3,ph:e[3]*2,b:.3});chain(c,H.x+e[0]+.3,H.y+e[1]-.8,e[2]+(e[3]?tw:-tw*.4),2,3,2.2,.6,"earIn",{amp:.05,sw:.3,flut:.3,ph:e[3]*2,b:.55})});
  /* broche blanco */
  s.cap(H.x+3,H.y-9.4,H.x+7.5,H.y-10.2,.8,"clip",flat(4))},
 front:function(c){var s=c.s,A=c.K.AN,hx=A.h.x,hy=A.h.y;s.cap(hx,hy+1,hx+3,hy-7,1.2,"micH",flat(2));ball(s,hx+3.6,hy-10,3.2,3.6,"mic",.4)},
 face:function(c){R.face(c,{iris:"#7a4a3a",irisL:"#c08a70",brow:"#5a3426",ex1:5.6,ex2:-3.4,ey:.8,mx:4.4,my:7.8,blushC:"#ff8aa8"})},
 detail:function(c){var d=c.d,K=c.K,ch=K.chest,hp=K.hip,N=K.neck;
  /* cruz plateada en la gargantilla, hebillas del corsé y cintas negras en los brazos */
  var cx=d.X(N.x+.6),cy=d.Y(N.y+3.2);d.r(cx,cy,1,4,"#c8c4d6");d.r(cx-1,cy+1,3,1,"#c8c4d6");
  [hp.y-8.6,hp.y-5.6].forEach(function(y){d.r(d.X(hp.x+1),d.Y(y),4,2,"#c8c4d6");d.r(d.X(hp.x+2),d.Y(y),2,1,"#221a30")});
  [K.AN,K.AF].forEach(function(A){var x=A.s.x+(A.e.x-A.s.x)*.6,y=A.s.y+(A.e.y-A.s.y)*.6;d.r(d.X(x)-3,d.Y(y),7,2,"#221a30");d.r(d.X(x),d.Y(y),1,1,"#c8c4d6")})}};
/* ====================== MIA GATITA (fase final) ====================== */
R.SPEC.miagato={k:.92,rim:"#ff6fd8",quad:1,
 pal:{fur:"#f4f2fa",ora:"#9a98b0",dark:"#6a6884",phone:"#2a2440",led:"#ff4fd8",pink:"#ff8aa8"},
 draw:function(c){var s=c.s,p=c.p,t=p.t,run=p.an==="run",ph=p.ph,bob=run?-Math.abs(Math.sin(ph))*3:Math.sin(ph)*.8,bx=48,by=72+bob,hx=66,hy=52+bob*.7+(p.an==="spc"?-4:0);
  /* cola enroscada */
  chain(c,bx-17,by-2,-2.2,8,4.4,3.4,2.2,function(i,k){return i%3===2?"ora":k>.8?"dark":"fur"},{amp:.18,sw:.55,flut:.5,bend:.16,b:.25});
  /* patas traseras/delanteras con ciclo */
  [[bx-12,1],[bx+10,-1],[bx-8,-1],[bx+14,1]].forEach(function(q,i){var sw=run?Math.sin(ph+(q[1]>0?0:Math.PI))*.6:0,x0=q[0],y0=by+6,len=11;var x1=x0+Math.sin(sw)*len,y1=y0+Math.cos(sw)*len;limb(s,{x:x0,y:y0},{x:x1,y:Math.min(98,y1)},i<2?4.2:4.6,i%2?"fur":"fur",i<2?.05:.25);ball(s,x1+1.5,Math.min(98,y1)+.4,4.4,2.6,"fur",.3)});
  /* cuerpo redondito con manchas */
  ball(s,bx,by,20,15,"fur",.3);ball(s,bx-8,by-7,7,6,"ora",.25,{clip:function(x,y){return(x-bx)*(x-bx)/400+(y-by)*(y-by)/225<1}});ball(s,bx+4,by-10,6,4,"dark",.25,{clip:function(x,y){return(x-bx)*(x-bx)/400+(y-by)*(y-by)/225<1}});ball(s,bx+8,by+6,10,6,"fur",.55);
  /* cabeza */
  ball(s,hx,hy,15,13,"fur",.35);ball(s,hx+7,hy-7,5,4.5,"dark",.3,{clip:function(x,y){return(x-hx)*(x-hx)/225+(y-hy)*(y-hy)/169<1}});
  var tw=p.f===2||p.f===6?.3:0;[[hx-8,hy-10,Math.PI+.45],[hx+8,hy-10.5,Math.PI-.4]].forEach(function(e,i){chain(c,e[0],e[1],e[2]+(i?tw:-tw*.4),2,4.4,4.6,1,i?"dark":"ora",{amp:.06,sw:.3,flut:.3,ph:i*2,b:.3});chain(c,e[0]+(i?-.6:.6),e[1]-.5,e[2]+(i?tw:-tw*.4),2,3,2,.5,"pink",{amp:.06,sw:.3,flut:.3,ph:i*2,b:.5})});
  for(var a=3.5;a<=5.95;a+=.27){var px=hx+Math.cos(a)*15.5,py=hy-1+Math.sin(a)*13.5;s.cap(px,py,px+.5,py,1.8,"phone",flat(1))}
  ball(s,hx-14,hy+1,3.6,5,"phone",.3);ball(s,hx-14.2,hy+1,2,3.2,"led",.6);
  ball(s,hx+1,hy+6,6,4,"fur",.6)},
 face:function(c){var d=c.d,p=c.p,run=p.an==="run",bob=run?-Math.abs(Math.sin(p.ph))*3:Math.sin(p.ph)*.8,hx=66,hy=52+bob*.7+(p.an==="spc"?-4:0),bl=p.f===5;
  [[hx-6,hy-1],[hx+5,hy-1]].forEach(function(e){var x=d.X(e[0])-3,y=d.Y(e[1])-3;if(bl){d.r(x,y+4,7,1,"#1b1230");return}d.r(x+1,y,5,1,"#1b1230");d.r(x,y+1,7,6,"#1b1230");d.r(x+1,y+1,5,5,"#3a1a5a");d.r(x+1,y+4,5,2,"#8a4ad8");d.r(x+1,y+1,2,2,"#ffffff");d.r(x+4,y+4,1,1,"#ffffff");d.r(x+1,y+7,5,1,"#1b1230")});
  var mx=d.X(hx+1),my=d.Y(hy+5);d.r(mx-1,my-2,3,2,"#ff6fb0");d.r(mx-3,my,1,1,"#1b1230");d.r(mx-2,my+1,2,1,"#1b1230");d.r(mx,my,1,1,"#1b1230");d.r(mx+1,my+1,2,1,"#1b1230");d.r(mx+3,my,1,1,"#1b1230");
  [[-1,0],[1,1]].forEach(function(q){d.r(d.X(hx-13),my-2+q[0]*2,6,1,"#c8bcd0");d.r(d.X(hx+9),my-2+q[0]*2,6,1,"#c8bcd0")});
  d.r(d.X(hx-11),d.Y(hy+3),3,1,"#ff8aa8");d.r(d.X(hx+8),d.Y(hy+3),3,1,"#ff8aa8")}};
})();
