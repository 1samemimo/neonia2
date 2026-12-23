/* ESBIRROS de los jefes amigos, dibujados en el taller al nivel de sus jefes. Miran a la derecha. Origen: piso, centro.
   Estados: run (8, vuelta) · tele (4: se carga) · go (6: suelta) */
(function(){"use strict";
var E=B.E,F=B.F,PL=B.PL,PG=B.PG,T=B.T,MC=B.MC,RC=B.RC,cl=B.cl,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,mx=Math.max,mn=Math.min,ab=Math.abs,rd=Math.round,PI=Math.PI;
var L=[];
/* escala nativa: el dibujo se rasteriza ya chico (no se encoge la imagen) y los detalles de un punto caen en punto entero */
var KS=1,TAM={tecnico:.72,poni1:.66,poni2:.66,poni3:.66,potra1:.76,potra2:.76,potra3:.76,tanqueh:.72,turbinita:.74,viewer:.66,garabato:.76,mmod:.74,msub:.72,mlurk:.76,dona:.72,alux:.72,habanerito:.7,iguana:.74,marquesitero:.72};
function lz(w,h,pal){var W=Math.ceil(w*KS/2)*2,H=Math.ceil(h*KS),s=B.lienzo(W,H,pal);s.sc=KS;s.ox=W/2/KS;s.oy=(H-5)/KS;return s}
function FX(s,x,y,w,h,c,op){var k=s.sc;if(k===1)return B.FX(s,x,y,w,h,c,op);var X=Math.round((x+s.ox)*k-.01),Y=Math.round((y+s.oy)*k-.01),W=mx(1,Math.round(w*k)),H=mx(1,Math.round(h*k));return B.FX(s,(X+.02)/k-s.ox,(Y+.02)/k-s.oy,(W-.04)/k,(H-.04)/k,c,op)}
function P0(s,x,y,c){return FX(s,rd(x),rd(y),1,1,c)}
/* un punto exacto de la hoja, contado desde un punto del dibujo */
function PX1(s,x,y,i,j,c,w,h){var k=s.sc,X=Math.round((x+s.ox)*k)+i,Y=Math.round((y+s.oy)*k)+j;B.FX(s,(X+.02)/k-s.ox,(Y+.02)/k-s.oy,((w||1)-.04)/k,((h||1)-.04)/k,c)}
function LN(s,x1,y1,x2,y2,r,c,op){return B.LN(s,x1,y1,x2,y2,mx(r,.5/s.sc),c,op)}
function mueve(s,x,y,f){var a=s.ox,b=s.oy;s.ox+=x;s.oy+=y;f();s.ox=a;s.oy=b}
/* gira y acomoda una lista de puntos */
function gp(p,a,x,y,k,kx){var c=cos(a),n=sin(a),o=[];k=k||1;for(var i=0;i<p.length;i+=2){var u=p[i]*k*(kx||1),v=p[i+1]*k;o.push(x+u*c-v*n,y+u*n+v*c)}return o}
/* pierna de dos huesos: cadera, pie, rodilla hacia delante */
function pata(s,hx,hy,fx,fy,l,r1,r2,m,b,d){var dx=fx-hx,dy=fy-hy,D=mn(l*1.98,Math.hypot(dx,dy)||1),h=Math.sqrt(mx(0,l*l-D*D/4)),ux=dx/D,uy=dy/D,kx=(hx+fx)/2+uy*h*(d||1),ky=(hy+fy)/2-ux*h*(d||1);T(s,hx,hy,kx,ky,r1,(r1+r2)/2,m,b);T(s,kx,ky,fx,fy,(r1+r2)/2,r2,m,b);return[kx,ky]}
function brazo(s,x1,y1,x2,y2,x3,y3,r1,r2,m,b){T(s,x1,y1,x2,y2,r1,(r1+r2)/2,m,b);T(s,x2,y2,x3,y3,(r1+r2)/2,r2,m,b)}
/* ojo con carácter: blanco, iris de dos tonos, brillo y ceja */
function ojo(s,x,y,w,h,c,c2,ce,ang){var k=s.sc,W=mx(3,Math.round(w*k)),H=mx(3,Math.round(h*k)),X=Math.round((x+s.ox)*k-.01),Y=Math.round((y+s.oy)*k-.01),I=W>3?2:2;
 function r(a,b,p,q,m){B.FX(s,(a+.02)/k-s.ox,(b+.02)/k-s.oy,(p-.04)/k,(q-.04)/k,m)}
 r(X,Y,W,H,"#ffffff");r(X+W-I,Y+(H>3?1:0),I,H-(H>3?1:0),c);r(X+W-1,Y+H-2,1,2,c2||"#140a1e");if(H>3)r(X+W-I,Y+1,1,1,"#ffffff");
 if(ce){r(X-(ang<0?0:1),Y-1-(ang<0?1:0),mx(2,W-1),1,ce);r(X+W-2,Y-1,2,1,ce)}}
function reg(id,w,h,nf,dib,o){o=o||{};var k=TAM[id]||1,W=Math.ceil(w*k/2)*2,H=Math.ceil(h*k);L.push({id:id,w:W,h:H,ox:W/2,oy:H-5,k:k,u:o.u||14,nf:nf||{run:8,tele:4,go:6},cps:{run:o.r||13,tele:9,go:14},dibuja:function(st,f,n){KS=k;try{return dib(st,f,n)}finally{KS=1}}})}
function marcha(p,o){return[cos(p)*o.z+(o.x||0),-mx(0,sin(p))*o.a]}

/* ================= BADBUNCIO ================= */
/* BECARIO: casco, visor en la frente, chaleco y una llave inglesa más grande que él */
reg("tecnico",92,66,null,function(st,f,n){
 var s=lz(92,66,{y:"#ffc531",o:"#ff7434",p:"#c98757",j:"#41528e",b:"#5b3a34",m:"#b9c7e2",w:"#f4f0e8",g:"#8a93b4"}),p=f/n*TAU,run=st==="run",tel=st==="tele",go=st==="go",k=go?[0,.35,1,1,.7,.3][f]:0,c=tel?[.4,.8,1,.92][f]:go?mx(0,1-f*.7):0;
 var bob=run?-ab(sin(p))*2.4:tel?c*2:go?-k*1.5:0,lean=run?2.2:tel?-3*c:go?4.5*k:0,hx=0,hy=-13+bob;
 var a=run?marcha(p,{z:7,a:6}):[tel?-6:go?-7:-4,0],b=run?marcha(p+PI,{z:7,a:6}):[tel?5:go?8:4,0];
 /* llave: ángulo del mango (0 = derecha). En carrera va al hombro */
 var an=run?-2.35+sin(p*2)*.07:tel?-2.5-c*.45:-2.6+[.1,1.2,2.75,2.95,2.8,2.2][f],mxh=run?5+lean:tel?-1+lean:lean+3+k*3,myh=run?-20+bob:tel?-27+bob:-21+bob+k*4,LG=23;
 function llave(){var ex=mxh+cos(an)*LG,ey=myh+sin(an)*LG,ux=cos(an),uy=sin(an);T(s,mxh-ux*6,myh-uy*6,ex,ey,2.1,2.6,"m",.12);PG(s,gp([-2,-5.6,3,-7,9,-6.4,9.4,-2.4,4.6,-1.9,3.4,0,4.6,1.9,9.4,2.4,9,6.4,3,7,-2,5.6],an,ex,ey),"m",function(x,y){return (x-ex)*-uy+(y-ey)*ux<-1.5?3:2});LN(s,mxh+ux*2,myh+uy*2-.6,ex-ux*4,ey-uy*4-.6,.5,"#f2f7ff");LN(s,mxh-ux*5,myh-uy*5,mxh-ux*1,myh-uy*1,1.4,"#d8432f")}
 if(run||tel)llave();
 /* brazo y pierna de atrás */
 brazo(s,-3+lean,-24+bob,run?-6-cos(p)*3+lean:-6+lean,-19+bob,run?-5+cos(p)*-7+lean:mxh-3,run?-16+bob:myh+2,2.6,2.3,"o",-.55);if(run)E(s,-5+cos(p)*-7+lean,-15+bob,2.4,2.3,"w",-.4);
 pata(s,hx-1,hy,b[0]-1,b[1]-3,7.2,3.4,2.8,"j",-.6);E(s,b[0]+.6,b[1]-1.7,4,2.4,"b",-.4);
 pata(s,hx+1,hy,a[0]+1,a[1]-3,7.2,3.6,3,"j",.05);E(s,a[0]+2.4,a[1]-1.9,4.4,2.6,"b",.05);FX(s,a[0]-1.5,a[1]-.6,8,1,"#c9b9a8");
 /* cuerpo con chaleco */
 PL(s,[-6.4+lean*.3,-14+bob,6+lean*.3,-14+bob,7.4+lean,-26+bob,-5.6+lean,-27+bob],"o",.08);PG(s,[1.6+lean*.4,-14+bob,4.4+lean*.4,-14+bob,5.4+lean,-26+bob,3+lean,-26+bob],"w",2);
 FX(s,-6+lean*.5,-19+bob,8,1.6,"#eaff63");FX(s,4.6+lean*.6,-19+bob,2.4,1.6,"#eaff63");LN(s,-2.6+lean*.8,-26+bob,-3+lean*.4,-15+bob,.8,"#eaff63");FX(s,-6.4+lean*.3,-15+bob,12.6,1.8,"#2a1d3a");FX(s,2+lean*.3,-15+bob,2.4,1.8,"#ffd23c");
 /* cabeza */var X=2+lean*1.35,Y=-32+bob+(run?sin(p*2+.8)*.8:0);
 E(s,X,Y,7.6,7,"p",.06);E(s,X-3.2,Y+.6,1.9,2.2,"p",-.3);E(s,X+7,Y+1.6,1.7,1.5,"p",.3);
 var fu=tel||go;ojo(s,rd(X+2),rd(Y-1),4,5,"#5b3a22","#1a0f14","#3a1f16",fu?-1:0);if(go&&f>1&&f<5){E(s,X+4.6,Y+4.4,2.4,1.7,"#5a1626",0,{nol:1});FX(s,X+3,Y+3.2,3.4,1,"#ffffff")}else LN(s,X+3,Y+4.4,X+6,Y+(fu?4.8:4.1),.5,"#6a3520");
 FX(s,X+.4,Y+2.6,2,1,"#e09a70");
 /* casco: cúpula, nervio, ala y visor de repuesto */
 PG(s,[X-8.6,Y-3,X-8.4,Y-7,X-5.4,Y-11.4,X,Y-13,X+5.4,Y-11.6,X+8,Y-7.6,X+8.4,Y-3.8,X+11.6,Y-2.6,X+11,Y-1.6,X-8,Y-1.6],"y",B.sph(X-1,Y-6,11,9,.18));LN(s,X-1.6,Y-12.4,X+1,Y-6.6,.9,"#ffe98a");LN(s,X-8,Y-2.2,X+11,Y-2,.6,"#c9801c");
 RC(s,X-8.4,Y-6.6,17,2,"#4a3550",-.2);PG(s,[X+1.6,Y-9.4,X+8,Y-9,X+8.8,Y-4.6,X+2,Y-4.4],"#2ad0ea",flat2(X+4));LN(s,X+3.2,Y-8.4,X+4.6,Y-5.4,.6,"#d8fbff");
 /* brazo de adelante con la llave */
 if(go)llave();brazo(s,2.6+lean,-24+bob,go?6+lean+k*2:tel?4+lean:7.4+lean,go?-22+bob+k*2:tel?-27+bob:-18+bob,mxh,myh,2.9,2.5,"o",.1);E(s,mxh,myh,2.9,2.7,"w",.15);
 if(go&&f>=1&&f<=3)B.tajo(s,lean+3,-20+bob,31,f===2?11:7,-2.2+(f===1?0:.4),f===1?-1.1:.5,"#ffd23c","#fff3b0","#ffffff");
 if(tel)for(var i=0;i<3;i++)P0(s,X+9+i*2,Y-9+i*3-f%2,"#8fe9ff");
 return s},{r:14});
function flat2(cx){return function(x){return x<cx?3:2}}

/* CABALLAS: ponis de carreras con moño, número y crin al viento. Tres cuadras */
var CB=[{c:"#f3e4da",d:"#ff7fb6",m:"#ff9ccf",e:"#ffd9ea",n:"1",o:"#8a4bd0"},{c:"#8a5a44",d:"#3fd6ff",m:"#38c6f0",e:"#c9f6ff",n:"2",o:"#1a7f9a"},{c:"#45406a",d:"#ffc531",m:"#ffb52e",e:"#fff0a8",n:"3",o:"#c23a4a"}];
var NU={"1":[".#.","##.",".#.","###"],"2":["##.","..#",".#.","###"],"3":["###",".##","..#","##."]};
/* galope: cada pata con su momento (transversal), cuerpo que sube y baja y cuello que compensa */
CB.forEach(function(C,ci){reg("poni"+(ci+1),88,64,{run:8},function(st,f,n){
 var s=lz(88,64,{c:C.c,d:C.d,m:C.m,k:"#2a2036",o:C.o,w:"#fff6ee",r:"#e8436a"}),run=st!=="tele",go=st==="go",p=f/n*TAU,te=st==="tele"?[.5,1,.8,1][f]:0,A=go?1.3:1,by=run?-sin(p+.6)*2.6*A-1:-te*2,pit=run?sin(p-.5)*.1*A:-.34*te,X0=-3,Y0=-24+by;
 function pt(x,y){var c=cos(pit),q=sin(pit);return[X0+x*c-y*q,Y0+x*q+y*c]}
 function pie(ph,x,ad){if(!run){return ad?[x+9-te*1+(f%2),-12-te*9+(ad===2?3:0)]:[x-2,0]}var q=p+ph,u=cos(q),v=sin(q);return[x+u*11*A,-mx(0,v)*9*A]}
 var ga=pt(-11,3),gd=pt(10,4),q,i;
 /* cola */var cw=run?sin(p-1.2)*3:sin(f*1.5)*2,co=pt(-15,-5);MC(s,[co[0],co[1],2.6,co[0]-7,co[1]-3+cw*.4,4.2,co[0]-14,co[1]+1+cw,3.8,co[0]-20-(go?3:0),co[1]+3-cw,.4],"m",.05,null,[.3,.55],3);E(s,co[0]-1.6,co[1]-1,2.4,2.2,"r",.2);
 function pata4(h,ft,b,del){var kx=(h[0]+ft[0])/2+(del?2.4:-1.4)*(ft[1]<-2?1.5:.6),ky=(h[1]+ft[1])/2-(ft[1]<-2?2:0);T(s,h[0],h[1],kx,ky,del?3.6:4.8,2.4,"c",b);T(s,kx,ky,ft[0],ft[1]-3.6,2.2,1.9,"c",b);T(s,ft[0]-.3,ft[1]-4.2,ft[0],ft[1]-2.6,2.7,2.5,"w",b);PG(s,[ft[0]-2.4,ft[1]-2.4,ft[0]+2.2,ft[1]-2.4,ft[0]+3.2,ft[1],ft[0]-2.6,ft[1]],"k",b<0?1:2)}
 pata4(ga,pie(PI*.9,-9,0),-.6,0);pata4(gd,pie(PI*.18,9,2),-.6,1);
 /* cuerpo */var a1=pt(-10,0),a2=pt(9,-1);T(s,a1[0],a1[1],a2[0],a2[1],8.2,8.4,"c",.02);var pa=pt(0,6.6);F(s,pa[0],pa[1],9,2.4,"c",1,{on:1});
 pata4(ga,pie(PI*1.12,-9,0),.05,0);pata4(gd,pie(0,9,1),.05,1);E(s,ga[0],ga[1]-3.4,6.4,6.6,"c",.1,{nol:1});
 /* sudadero con número y vivos */var q1=pt(-7,-8.6),q2=pt(5,-8.9),q3=pt(6,1.6),q4=pt(-7.4,2);PG(s,[q1[0],q1[1],q2[0],q2[1],q3[0],q3[1],q4[0],q4[1]],"d",function(x,y){return x<X0-3&&y<Y0-1?3:2});LN(s,q4[0],q4[1],q3[0],q3[1],.8,C.o);LN(s,q3[0],q3[1],q2[0],q2[1],.6,C.o);
 var ce=pt(-3.4,-2.6);F(s,ce[0],ce[1],3.9,3.9,"w",3);NU[C.n].forEach(function(r,j){for(var x=0;x<3;x++)if(r[x]==="#")PX1(s,ce[0],ce[1],x-1,j-2,"#241a3a")});
 /* cuello y cabeza */var nk=run?sin(p+1.1)*1.6*A:te*3,b0=pt(12,-4),hd=[X0+21+(go?3:0)-te*4,Y0-17+nk*.8-te*3],an=(run?.42+sin(p+1.1)*.09-(go?.16:0):.1+te*.1);
 PL(s,[b0[0]-7,b0[1]-3,b0[0]+4,b0[1]+6,hd[0]+1,hd[1]+5,hd[0]-6,hd[1]-3],"c",.02);
 PL(s,gp([-6.5,-5.4,1,-6,8.4,-3.4,12.4,-1.4,13,2.2,9.4,4.4,2.4,5.2,-5,5.6],an,hd[0],hd[1]),"c",.08);var ho=gp([10.6,.6],an,hd[0],hd[1]);E(s,ho[0],ho[1],3.2,3,"w",.1,{nol:1});q=gp([12,.2],an,hd[0],hd[1]);P0(s,q[0],q[1],"#7a4a5a");
 if(st==="tele"||go&&f%4<2){q=gp([8.4,5],an,hd[0],hd[1]);E(s,q[0],q[1],3.2,1.9,"c",-.1);LN(s,q[0]-1.6,q[1]-1.4,q[0]+2.4,q[1]-1.2,.9,"#ffffff")}
 q=gp([1.6,-2],an,hd[0],hd[1]);ojo(s,rd(q[0]),rd(q[1])-1,4,4,C.o,"#1a0f24","#2a1838",go||te?-1:0);q=gp([3,3],an,hd[0],hd[1]);FX(s,q[0]-1,q[1],3,1.4,"#ff8fb0");
 /* brida */var r1=gp([6.6,-4],an,hd[0],hd[1]),r2=gp([6,4.8],an,hd[0],hd[1]),r3=gp([-3.6,4.6],an,hd[0],hd[1]);LN(s,r1[0],r1[1],r2[0],r2[1],.6,C.o);LN(s,r2[0],r2[1],r3[0],r3[1],.6,C.o);P0(s,r2[0],r2[1],"#fff0a8");
 /* orejas */[[-3.4,-1],[-.2,0]].forEach(function(e,j){var o=gp([e[0],-5],an,hd[0],hd[1]),fl=run?sin(p*1+j)*.18:-.3*te;PG(s,gp([-2.4,1.4,-1.8,-6.6,2.6,.8],an-.35+fl,o[0],o[1]),"c",j?3:1);if(j)LN(s,o[0]-.4,o[1]-.4,o[0]-1.2,o[1]-3.4,.6,"#ff9cb8")});
 /* crin: mechones que se quedan atrás */for(i=0;i<5;i++){var k=i/4,mxx=hd[0]-3-(hd[0]-3-b0[0]+4)*k,my=hd[1]-5+(b0[1]-3-hd[1]+4)*k,w=run?sin(p-.9-k*1.1)*2.4:sin(f*1.6+i)*1.4;MC(s,[mxx,my,2.6,mxx-5-(go?2:0),my-2.4+w*.5,2.9,mxx-10-(go?3:0),my+1+w,1.9,mxx-13-(go?4:0),my+3-w*.6,.3],i%2?"m":"d",.08+(i===1?.12:0),null,[.25,.5],0)}
 var fr=gp([-1,-6.6],an,hd[0],hd[1]);MC(s,[fr[0]-3,fr[1],2.4,fr[0]+1,fr[1]-1.6,2.6,fr[0]+5,fr[1]+2,.4],"m",.2);
 /* moño */var mo=gp([-6.4,-7],an,hd[0],hd[1]);PG(s,[mo[0],mo[1],mo[0]-5,mo[1]-4,mo[0]-5.4,mo[1]+2.6],"r",3);PG(s,[mo[0],mo[1],mo[0]+4.6,mo[1]-4.6,mo[0]+5,mo[1]+1.6],"r",2);E(s,mo[0],mo[1],1.7,1.7,"r",.3);
 if(st==="tele")for(i=0;i<2;i++){q=gp([15+i*3,-1+i*3],an,hd[0],hd[1]);E(s,q[0]+f%2,q[1],2.2-i*.5,1.7,"#ffffff",0,{nol:1})}
 if(go)for(i=0;i<4;i++){var ly=-30+i*8+(f*5%7);LN(s,-34,ly,-25+((f+i)%3)*2,ly,.6,i%2?C.d:"#ffffff")}
 return s},{r:15})});

/* TANQUECITO: lleno de hidrógeno y de nervios */
reg("tanqueh",52,60,{run:8,tele:4,go:6,qui:8},function(st,f,n){
 var s=lz(52,60,{a:"#2f9fd0",b:"#1d5f96",w:"#f2f6ff",m:"#aeb9d6",r:"#ff4a5e",k:"#2a2440",y:"#ffd23c"}),p=f/n*TAU,qu=st==="qui",run=st==="run",h=run?-ab(sin(p))*5:0,sq=qu?1+sin(p)*.035:run?1+cos(p*2)*.07:st==="tele"?1+[.06,.14,.2,.24][f]:[1.28,1.4,1.5,1.3,1.1,1][f],hx=run||qu?1/sq:sq,wx=10.4*(run?hx:mn(1.45,hx)),top=-34*(run||qu?sq:1+(sq-1)*.35)+h,bot=-8+h,ti=qu?sin(p)*.03:run?sin(p)*.1:(f%2?.05:-.05),jt=st==="tele"&&f%2?1:0,al=st!=="run"&&!qu;
 function q(x,y){var c=cos(ti),z=sin(ti),yy=y+8;return[x*c-yy*z+jt,-8+h+x*z+yy*c-h*0]}
 /* patitas de resorte */[[-4.6,0],[4.6,PI]].forEach(function(l,i){var fx=l[0]+(run?cos(p+l[1])*4:0),fy=run?-mx(0,sin(p+l[1]))*5:0;T(s,l[0],bot+1,fx,fy-2.4,2,1.9,"m",i?-.1:-.5);LN(s,l[0]-1.6,(bot+fy)/2,l[0]+1.8+fx*.1,(bot+fy)/2-1,.5,"#5b6690");E(s,fx+1.4,fy-1.8,4,2.4,"k",i?.2:-.2)});
 /* cuerpo */var yT=top,yB=bot;s.fill(function(x,y){var c=cos(-ti),z=sin(-ti),u=x-jt,v=y-yB,X=u*c-v*z,Y=u*z+v*c+yB,r=1;if(Y<yT||Y>yB+2)return false;if(Y<yT+7)r=Math.sqrt(mx(0,1-Math.pow((yT+7-Y)/7.4,2)));if(Y>yB-2)r=Math.sqrt(mx(0,1-Math.pow((Y-yB+2)/5,2)));return ab(X)<=wx*r},[-wx-6,yT-3,wx+6,yB+4],"a",B.cyl(0,wx,yT,yB,.1));
 F(s,-wx*.55,(yT+yB)/2-5,1.5,7,"a",4,{on:1});FX(s,-wx+1,yB-4,wx*2-2,2,"#15406e",{on:1});FX(s,-wx+1,yT+7,wx*2-2,1.6,al?"#ff4a5e":"#ffd23c",{on:1});
 /* válvula y manómetro */T(s,q(0,yT-h)[0],yT+1,q(0,yT-h)[0]-ti*8,yT-4,2.6,2,"m",.1);RC(s,q(0,0)[0]-5-ti*10,yT-6.6,10,2.6,"r",.2);var mx0=wx*.72,my0=yT+3;E(s,mx0,my0,3.6,3.6,"w",.2);LN(s,mx0,my0,mx0+(al?2.2:-1.6),my0+(al?1:-1.6),.5,"#ff2f48");
 /* cara */var cy=(yT+yB)/2+1,ex=al?1.6:0;[[-4.4],[3.2]].forEach(function(e){var x=rd(e[0]+1.4+jt),y=rd(cy-3-ex);FX(s,x,y,4,al?6:5,"#ffffff");FX(s,x+(al?1:2),y+(al?2:1),2,al?2:3,"#1a1030")});if(al){E(s,1.6+jt,cy+6,3.4,2.6,"#5a1230",0,{nol:1});FX(s,-1+jt,cy+4,5,1,"#ffffff")}else{LN(s,0,cy+4.4,3.6,cy+4.4,.6,"#143a60");P0(s,-1,cy+3.6,"#143a60");P0(s,4.6,cy+3.6,"#143a60")}
 FX(s,-7,cy+3,2,1,"#ff8fb0",{on:1});FX(s,8,cy+3,2,1,"#ff8fb0",{on:1});
 /* bracitos */[[-1],[1]].forEach(function(d){d=d[0];var ax=d*wx*.92,ay=cy,bx=ax+d*(al?6:5),by=ay+(al?-7:2+(run?sin(p+d)*3:qu?sin(p)*1:0));T(s,ax,ay,bx,by,1.7,1.6,"m",d<0?-.4:0);E(s,bx,by,2.4,2.3,"w",d<0?-.3:.1)});
 /* fuga */if(run||qu){if(f%4<2)LN(s,-4,yT-6,-9-f%2*2,yT-9,1.1,"#dff6ff")}else{for(var i=0;i<5;i++){var a=i/5*TAU+f*.7,r=wx+5+((f*3+i*2)%5);LN(s,cos(a)*r,cy+sin(a)*r*1.1,cos(a)*(r+3),cy+sin(a)*(r+3)*1.1,.7,i%2?"#ffd23c":"#8fe9ff")}}
 return s},{r:12});

/* TURBINITA: aerogenerador con patas de araña y un solo ojo en el buje */
reg("turbinita",72,80,{run:8,tele:4,go:6,qui:8},function(st,f,n){
 var s=lz(72,80,{w:"#eef2ff",g:"#8f9cc4",k:"#3a3560",c:"#2ad0ea",r:"#ff4a5e",y:"#ffd23c"}),p=f/n*TAU,run=st==="run",qu=st==="qui",te=st==="tele"?[.4,.7,1,1][f]:0,go=st==="go",bob=run?-ab(sin(p*1))*2:-te*1,cx=go?3:0,ti=run?sin(p)*.07:go?.2:-.12*te,by=-15+bob,hx=cx+sin(ti)*30+1,hy=by-27+te*2,i;
 function pt2(k,m){var a=[-13,-5,7,14][k],q=p+[0,PI,PI*.5,PI*1.5][k],fx=a+(run?cos(q)*4:0),fy=run?-mx(0,sin(q))*5:0,kx=a*.75+(a<0?-3:3),ky=by-6;T(s,cx+a*.3,by+1,kx,ky,2.2,1.8,"g",m);T(s,kx,ky,fx,fy-1,1.7,1.1,"g",m);E(s,kx,ky,2,2,"k",m);PG(s,[fx-1.8,fy-1.6,fx+1.8,fy-1.6,fx+.4,fy+1],"k",2)}
 pt2(1,-.6);pt2(2,-.6);
 /* caja */PL(s,[cx-9,by-5,cx+9,by-6,cx+7.4,by+4,cx-7.4,by+4],"k",.15);FX(s,cx-5,by-3,10,3,"#0e2a44");for(i=0;i<4;i++)FX(s,cx-4+i*2.4,by-2.2,1.4,1.6,i<=(run||qu?f%4:3)?(te||go?"#ff4a5e":"#4af4ff"):"#1d4a66");
 pt2(0,.05);pt2(3,.05);
 /* mástil */PL(s,[cx-3.4,by-5,cx+3.4,by-5,hx+1.8,hy,hx-1.8,hy],"w",.05);FX(s,(cx+hx)/2-3,by-13,6,2,"#ff4a5e",{on:1});FX(s,(cx+hx)/2-3,by-19,5,2,"#ff4a5e",{on:1});
 /* góndola */T(s,hx-7,hy-.6,hx+2,hy,3.4,4,"g",.05);P0(s,hx-10,hy-4,f%2?"#ff4a5e":"#7a2036");
 /* aspas: a baja velocidad se dibujan; a tope, son un disco con estelas */
 var a0=run||qu?p/3*(qu?2:1):te?f*.5:f*.9,R=20;if(go){for(i=0;i<3;i++){var b=a0+i*TAU/3;s.fill(function(x,y){var u=x-hx-3,v=y-hy,r=Math.hypot(u*1.25,v);if(r>R+1||r<4)return false;var k=((Math.atan2(v,u*1.25)-b)%TAU+TAU)%TAU;return k<1.25*(r/R)},[hx-R-3,hy-R-3,hx+R+6,hy+R+3],i===0?"#ffffff":"#bfe9ff",null,{fx:1,nol:1,nocast:1})}for(i=0;i<40;i++){var z=i/40*TAU;if((i+f)%5)P0(s,hx+3+cos(z)*R*.82,hy+sin(z)*R,"#4af4ff")}}
 for(i=0;i<3;i++){var g=a0+i*TAU/3-PI/2,l=R*(go?.96:1),c=cos(g)*.84,z=sin(g);PG(s,[hx+3-z*2,hy+c*2,hx+3+c*l*.36-z*4.4,hy+z*l*.36+c*4.4,hx+3+c*l-z*1,hy+z*l+c*1,hx+3+c*l+z*1,hy+z*l-c*1,hx+3+c*l*.3+z*2.2,hy+z*l*.3-c*2.2],"w",function(x,y){return(x-hx-3)*-z+(y-hy)*c>.6?3:2});LN(s,hx+3+c*l*.78,hy+z*l*.78,hx+3+c*l*.9,hy+z*l*.9,.9,"#ff4a5e")}
 /* ojo */E(s,hx+3,hy,5.4,5.4,"k",.2);F(s,hx+3.4,hy,3.9,te||go?3.1:3.9,"#ffffff",3);E(s,hx+4.6,hy+.2,2.2,2.4,te||go?"r":"c",.2,{nol:1});FX(s,hx+4,hy-.6,2,2,"#140a1e");P0(s,hx+3,hy-1.6,"#ffffff");if(te||go)LN(s,hx-1,hy-4,hx+7,hy-2.2,1.1,"#2a2548");
 return s},{r:13});

/* CORREDORAS CABALLA: orejas, crin larga, cola y chamarra de carreras con número. Tres escuderías */
var CO=[{p:"#f3c9a4",h:"#ff7fb6",h2:"#d8488e",j:"#fff2f6",a:"#ff4f8f",q:"#5a3470",e:"#e0409a",b:"#ffd6e8",n:"1"},{p:"#c98a5c",h:"#35d0f4",h2:"#1a86c0",j:"#2b4fa8",a:"#ffd23c",q:"#22335e",e:"#1a9fd8",b:"#c8f8ff",n:"2"},{p:"#99643f",h:"#ffc23a",h2:"#c97a1c",j:"#d63a4c",a:"#fff0c0",q:"#33264e",e:"#e88a1a",b:"#fff2b0",n:"3"}];
CO.forEach(function(C,ci){reg("potra"+(ci+1),88,66,{run:8,tele:4,go:8},function(st,f,n){
 var s=lz(88,66,{p:C.p,h:C.h,d:C.h2,j:C.j,a:C.a,q:C.q,w:"#fff8f0",k:"#3a2a3e",o:"#ffb8cc"}),p=f/n*TAU+ci*.7,run=st==="run",te=st==="tele",go=st==="go",mv=run||go,c=te?[.5,.85,1,.92][f]:0,z=go?10:7.6,al=go?9:7,b=mv?-ab(sin(p))*(go?4:3.4)-1:c*5,ln=go?8:run?3.4:c*7,i;
 var hx=te?-4:go?-3:-1,hy=-15+b,sx=hx+ln,sy=-27+b+(go?2.4:0)+c*3.4,X=sx+(go?4.4:run?2.4:c*4)+1,Y=sy-9+(mv?sin(p*2+.7)*.7:0)+c*2;
 /* cola larga con retraso */MC(s,[hx-3,hy-1,2.4,hx-10-(go?3:0),hy-3+sin(p-.6)*2-c*2,3.6,hx-17-(go?6:0),hy+(go?-2:1)+sin(p-1.4)*3.4,3.4,hx-23-(go?8:0),hy+(go?-1:5)+sin(p-2.2)*4.6,.5],"d",.05,null,[.3,.5],2);
 /* crin suelta por detrás */for(i=0;i<3;i++)MC(s,[X-5,Y-3+i*3,5.4-i*.6,X-12-(mv?ln*.5:0),Y-1+i*4.4+sin(p-.8-i*.5)*2,4.8-i*.5,X-19-(mv?ln:0),Y+3+i*5.6+sin(p-1.6-i*.5)*3.2,3.2,X-25-(mv?ln*1.2:0),Y+(mv?5:10)+i*5.4+sin(p-2.4-i*.5)*4,.5],i%2?"d":"h",i===0?.12:-.02,null,[.3,.4],2);
 /* brazo y pierna de atrás */
 var A=mv?marcha(p,{z:z,a:al,x:hx+1}):[hx-9,0],D=mv?marcha(p+PI,{z:z,a:al,x:hx+1}):[hx+9,0];
 if(te)brazo(s,sx-1,sy+3,sx+3,sy+9,sx+5,-3,2.1,1.9,"j",-.5);else if(go)brazo(s,sx-2,sy+2,sx-8,sy+4+sin(p)*1.4,sx-14,sy+2+sin(p)*2,2.1,1.8,"j",-.5);else brazo(s,sx-1,sy+3,sx-3-cos(p)*4,sy+8,sx+1-cos(p)*8,sy+6+cos(p)*2,2.1,1.9,"j",-.5);
 pata(s,hx-1,hy,D[0],D[1]-3.4,8.4,3,2.2,"q",-.55);T(s,D[0]-.4,D[1]-6,D[0],D[1]-2.6,2.7,2.8,"a",-.5);E(s,D[0]+1.6,D[1]-1.7,3.6,2.1,"k",-.2);
 pata(s,hx+1,hy,A[0]+1,A[1]-3.4,8.4,3.2,2.4,"q",.05);T(s,A[0]+.6,A[1]-6,A[0]+1,A[1]-2.6,2.9,3,"a",.08);E(s,A[0]+2.8,A[1]-1.8,3.9,2.3,"k",.1);LN(s,A[0]-.4,A[1]-.4,A[0]+5.6,A[1]-.4,.5,"#cfd6ea");
 /* chamarra de carreras con número */PL(s,[hx-5,hy+1.4,hx+5,hy+1.4,sx+5.4,sy+1,sx-4.6,sy],"j",.08);FX(s,hx-4.6,hy,9.6,1.8,C.q,{on:1});PG(s,[hx+2.6,hy,hx+5,hy,sx+5.4,sy+1,sx+3.6,sy+1],"a",2);PG(s,[sx-4.6,sy,sx-1,sy,hx+4.8,hy-3,hx+4.8,hy,hx+2,hy],"w",3);
 /* cabeza */E(s,X,Y,8.4,7.8,"p",.12);
 /* orejas de caballo: largas, con punta y forro */[[-3.4,-.5],[2.6,.2]].forEach(function(o,k){var tw=(k?.12:-.18)-(mv?.34:0)-c*.5+sin(p-1)*.08,q=gp([-2.4,1,-2.9,-4,-.4,-10,2.4,-4.4,2.2,1],tw,X+o[0],Y-6);PG(s,q,"h",k?3:2);q=gp([-.8,0,-1.2,-3.6,-.2,-7,1.1,-3.8,1,0],tw,X+o[0]+.2,Y-6);PG(s,q,"o",2)});
 /* fleco y mechón */PG(s,[X-8.8,Y+1,X-8.8,Y-5,X-4,Y-9,X+3,Y-9,X+7.6,Y-5.4,X+8.6,Y-1.8,X+5.4,Y-3.6,X+3.4,Y-.6,X+1,Y-3.4,X-2.4,Y+.4,X-4.4,Y-1.6,X-5.6,Y+4.6],"h",B.sph(X-2,Y-5,11,9,.18));LN(s,X-3,Y-6.6,X+1.4,Y-7,.6,C.b);PG(s,[X-7,Y-7.6,X-10.6,Y-10.6,X-7.4,Y-11,X-5.4,Y-8.6],"a",3);PG(s,[X-7,Y-7,X-11,Y-5.4,X-9,Y-3.6,X-6,Y-6],"a",2);
 /* cara: decidida */ojo(s,X-1.6,Y-.8,4.2,5.4,C.e,"#2a1030");(function(){PX1(s,X+4.4,Y-.8,0,0,"#ffffff",2,4);PX1(s,X+4.4,Y-.8,1,1,C.e,1,3);PX1(s,X+4.4,Y-.8,1,2,"#2a1030",1,2)})();if(te||go){LN(s,X-1,Y-2.6,X+3,Y-1.4,.6,"#5a2a3a");LN(s,X+8.4,Y-2.6,X+5.4,Y-1.4,.6,"#5a2a3a")}FX(s,X-2,Y+4,2,1,"#ff8a9a");if(go){E(s,X+4,Y+5.2,2.3,1.6,"#7a1f3a",0,{nol:1});PX1(s,X+3.4,Y+4.4,0,0,"#ffffff",2,1)}else LN(s,X+3,Y+5,X+5.4,Y+(te?5:4.6),.5,"#8a3a44");
 /* brazo de adelante */if(te){brazo(s,sx+2,sy+3,sx+8,sy+8,sx+9,-3,2.3,2,"j",.15);E(s,sx+9.4,-2.4,2.2,1.9,"p",.2)}else if(go){brazo(s,sx+1,sy+3,sx-6,sy+6-sin(p)*1.4,sx-13,sy+7-sin(p)*2,2.3,2,"j",.12);E(s,sx-14,sy+7-sin(p)*2,2,1.9,"p",.2)}else{brazo(s,sx+2,sy+3,sx+cos(p)*5,sy+9,sx+5+cos(p)*7,sy+6-cos(p)*2,2.3,2,"j",.12);E(s,sx+5.6+cos(p)*7,sy+5.4-cos(p)*2,2.1,2,"p",.2)}
 if(te)for(i=0;i<3;i++)E(s,hx-13-i*4-f,-2-i%2*2-f*.6,2.6-i*.5,2-i*.3,"w",-.1);
 if(go)for(i=0;i<4;i++){var ly=-34+i*9+f%2*2;LN(s,-42+((f*3+i*5)%7),ly,-31+((f*3+i*5)%7),ly,.6,i%2?C.h:"#ffffff")}
 return s},{r:15});L[L.length-1].render={vivo:1}});

/* ================= MIA ================= */
function orejas(s,X,Y,a,m,d,fl){[[-1],[1]].forEach(function(q){q=q[0];PG(s,[X+q*a-2.6,Y,X+q*(a+.8)+(fl||0)*.6,Y-6.4,X+q*a+2.6,Y+.4],m,q<0?3:2);LN(s,X+q*a,Y-1,X+q*(a+.4)+(fl||0)*.4,Y-3.6,.8,d)})}
/* FAN: sudadera con orejas, brinca con dos barritas de luz */
reg("viewer",60,60,null,function(st,f,n){
 var s=lz(60,60,{h:"#7b54dc",i:"#5a3aa8",p:"#f0c39a",j:"#33305e",w:"#f6f2ff",r:"#ff6fc0",c:"#2cf5ff"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*6:te?1.6:go?[-2,-7,-9,-6,-2,0][f]:0,sq=run?1+cos(p*2)*.05:1,X=1+(run?sin(p)*.8:0),i;
 function luz(x,y,a,c,d){var ex=x+cos(a)*11,ey=y+sin(a)*11;T(s,x-cos(a)*2,y-sin(a)*2,x+cos(a)*2,y+sin(a)*2,1.5,1.5,"w",-.2);T(s,x+cos(a)*3,y+sin(a)*3,ex,ey,2,2,c,.5);LN(s,x+cos(a)*4,y+sin(a)*4,ex,ey,.8,"#ffffff");if(d)for(var k=1;k<4;k++)LN(s,ex-cos(a+d*k*.22)*2,ey-sin(a+d*k*.22)*2,x+cos(a+d*k*.22)*(11-k),y+sin(a+d*k*.22)*(11-k),.5,c==="r"?"#ff9ad6":"#9afaff",{under:1})}
 var L1=run?-2.1+sin(p)*.6:te?-1.9:go?-1.2-f*.2:-2,L2=run?-1+sin(p+1)*.6:te?-1.2:go?-1.9+f*.2:-1;
 /* brazo de atrás y piernas */brazo(s,X-5,-19+b,X-9,-23+b,X-10,-28+b,2.6,2.3,"i",-.3);luz(X-10,-29+b,L1,"c",run?cos(p)>0?-1:1:0);
 [[-3,0],[3.4,PI]].forEach(function(l,k){var fx=l[0]+(run?cos(p+l[1])*3:0),fy=run?mn(0,b*.8+mx(0,cos(p))*1):go?b*.7:0;T(s,l[0]*.8,-9+b,fx,fy-2.4,2.8,2.4,"j",k?.05:-.5);E(s,fx+1.2,fy-1.5,3.2,2.1,"w",k?.1:-.4);FX(s,fx-1,fy-1,4,1,"#ff6fc0",{on:1})});
 /* sudadera */PL(s,[X-7.4,-8+b,X+7.4,-8+b,X+6,-20+b,X-6,-20+b],"h",.05);FX(s,X-7,-9.4+b,14,1.6,"#4a2e92",{on:1});PG(s,[X-3.6,-13+b,X+4.4,-13+b,X+5.4,-9.6+b,X-4.6,-9.6+b],"i",2);PG(s,[X-.4,-17.6+b,X+1.2,-16+b,X+3.2,-17.8+b,X+4,-16.2+b,X+1.6,-13.6+b,X-.8,-16+b],"r",3);
 /* capucha */var Y=-27+b;E(s,X,Y,10,9.4*sq,"h",.1);orejas(s,X+.4,Y-6.6,5.6,"h","#ff9cc8",run?sin(p-1)*2:0);E(s,X+2,Y+1.4,7,6.4,"p",.12);F(s,X-1,Y-3.4,6,2.2,"#5a3a2a",2,{on:1});FX(s,X+3,Y-4.6,3,2,"#5a3a2a",{on:1});
 /* cara: estrellas en los ojos */if(te||go){[X-1.6,X+4.6].forEach(function(x){PX1(s,x,Y+.6,-1,0,"#2a1838",1,2);PX1(s,x,Y+.6,0,-1,"#2a1838",1,1);PX1(s,x,Y+.6,1,0,"#2a1838",1,2)});E(s,X+2,Y+5.4,2.4,1.8,"#7a1f3e",0,{nol:1})}else{ojo(s,rd(X-2),rd(Y-1),3,4,"#7b3fe0","#1a0f2a");ojo(s,rd(X+4),rd(Y-1),3,4,"#7b3fe0","#1a0f2a");LN(s,X+1,Y+5.2,X+3,Y+5.4,.6,"#9a3a4e")}FX(s,X-3.4,Y+3.4,2,1,"#ff9aa8");FX(s,X+6.4,Y+3.4,2,1,"#ff9aa8");
 /* brazo de adelante */brazo(s,X+5,-19+b,X+10,-22+b,X+11,-27+b,2.7,2.4,"h",.15);luz(X+11.4,-28+b,L2,"r",run?cos(p+1)>0?-1:1:0);
 if(go)for(i=0;i<3;i++){var hx=X-14+i*14,hy=-40-f*2+i%2*4;PG(s,[hx-2.6,hy-1,hx-1.2,hy-2.6,hx,hy-1.4,hx+1.2,hy-2.6,hx+2.6,hy-1,hx,hy+2.6],i%2?"c":"r",3)}
 return s},{r:14});

/* GARABATO: gato de crayola en papel recortado; la línea hierve porque está dibujado a mano */
reg("garabato",60,52,null,function(st,f,n){
 var s=lz(60,52,{w:"#fffaf4",g:"#e6dcf2",r:"#ff4fa8",c:"#19c8e8",y:"#ffc52e"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*4.4:0,z=f%3,k=te?[.86,.7,.62,.66][f]:go?[1.1,1.3,1.36,1.2,1.05,1][f]:1,i;
 function j(a){return((z*7+a*13)%5-2)*.42}
 var pts=[],N0=18,cx=0,cy=-17+b;for(i=0;i<N0;i++){var a=i/N0*TAU,r=11.6*(1+.06*sin(a*3+z*2))*(te?1+.16*((i*5+f)%3-1):1);pts.push(cx+cos(a)*r*(2-k)*1.02+j(i),cy+sin(a)*r*k*.96+j(i+3))}
 /* patas de palito */[[-6,0,0],[-2.4,PI,1],[3.4,.4,0],[7,PI+.4,1]].forEach(function(l,q){var fx=l[0]*1.15+(run?cos(p+l[1])*4:j(q)),fy=run?-mx(0,sin(p+l[1]))*4:0;LN(s,l[0],cy+8*k,fx,fy-1.4,1.7,l[2]?"#cfc4e0":"#fffaf4",{nol:0});LN(s,fx-1.4,fy-1,fx+2,fy-1,1,"#ff4fa8")});
 /* cola de resorte */var tx=-10*(2-k),ty=cy+2;for(i=0;i<14;i++){var u=i/13,xx=tx-u*12,yy=ty-u*10+sin(u*11+f*1.4)*3.4,x2=tx-(u+.08)*12,y2=ty-(u+.08)*10+sin((u+.08)*11+f*1.4)*3.4;LN(s,xx,yy,x2,y2,1.1,"#ff4fa8",{nol:0})}
 PG(s,pts,"w",3);PG(s,pts,"g",3,{on:1,nol:1,clip:function(x,y){return x-y*.6>cx-cy*.6+8}});
 [[-1],[1]].forEach(function(e){e=e[0];var ex=e*6.6*(2-k),ey=cy-8*k;PG(s,[ex-4+j(1),ey+1,ex+e*1.6+j(2),ey-8*k,ex+4+j(4),ey+1],"w",e<0?3:2);PG(s,[ex-1.6,ey,ex+e*1.2,ey-4*k,ex+1.8,ey],"r",3)});
 /* rayones de crayola */for(i=0;i<5;i++)LN(s,-9+i*2.2+j(i),cy+8*k-i*.4,-5+i*2.2+j(i+1),cy+2.6*k,.5,i%2?"#7fe3f4":"#19c8e8",{on:1});for(i=0;i<9;i++){var aa=i*.8+z,rr=.6+i*.42;LN(s,4+cos(aa)*rr,cy+5*k+sin(aa)*rr,4+cos(aa+.8)*(rr+.42),cy+5*k+sin(aa+.8)*(rr+.42),.45,"#ffc52e",{on:1})}
 /* cara chueca: un ojo de botón y uno de tache */var ey=rd(cy-2*k);E(s,-3.4,ey,3,3.2,"#2a1838",.1,{nol:1});P0(s,-4,ey-1,"#ffffff");P0(s,-3,ey-1,"#ffffff");P0(s,-4,ey-2,"#ffffff");if(go){E(s,5,ey,3,3.2,"#2a1838",.1,{nol:1});P0(s,4,ey-1,"#ffffff")}else{LN(s,3,ey-2,7,ey+2,.8,"#2a1838");LN(s,7,ey-2,3,ey+2,.8,"#2a1838")}
 if(go||te){E(s,.8,cy+4.4*k,4.4,te?1.6:3.4,"#ff4fa8",0,{nol:1});for(i=0;i<3;i++)PG(s,[-2+i*2.4,cy+(te?3.4:1.8),-.4+i*2.4,cy+(te?3.4:1.8),-1.2+i*2.4,cy+(te?5:4)],"#ffffff",3)}else{LN(s,-1,cy+2.6,1,cy+4.2,.7,"#ff4fa8");LN(s,1,cy+4.2,3,cy+2.6,.7,"#ff4fa8")}
 [[-1],[1]].forEach(function(e){e=e[0];for(i=0;i<2;i++)LN(s,e*9,cy+1+i*2.4,e*15+j(i),cy+i*3.4-.6+j(i+2),.45,"#ff4fa8")});
 if(go)for(i=0;i<8;i++){var a2=i/8*TAU+.3,r2=15+f*2.4;E(s,cos(a2)*r2,cy+sin(a2)*r2*.8,2.4-f*.3,2.4-f*.3,i%2?"c":"r",.2)}
 return s},{r:14,u:10});L[L.length-1].render={ol:"#b01f74"};

/* MODERADOR: gato en armadura con un mazo de expulsar más grande que él */
reg("mmod",92,70,null,function(st,f,n){
 var s=lz(92,70,{a:"#3ecf86",d:"#1f7f62",g:"#ffd23c",f:"#f0e6da",k:"#2c2748",m:"#aeb9d6",r:"#ff4a5e",w:"#ffffff"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*2.6:0,k=go?[0,.5,1,1,.75,.35][f]:0,c=te?[.4,.8,1,.94][f]:0,ln=run?2:te?-3*c:go?5*k:0,i;
 var an=run?2.86+sin(p*2)*.05:te?-1.9-c*.35:[-2.2,-1.1,.42,.5,.42,-.6][f]||0,hx=run?-3+ln:te?-6+ln:4+ln+k*3,hy=run?-14+b:te?-27:-20+k*6,LG=run?17:21;
 function mazo(){var ex=hx+cos(an)*LG,ey=hy+sin(an)*LG,u=cos(an),v=sin(an);T(s,hx-u*7,hy-v*7,ex,ey,1.7,1.7,"#8a5a3a",.1);T(s,hx-u*8,hy-v*8,hx-u*6,hy-v*6,2.3,2.3,"g",.2);PG(s,gp([-6,-10,6,-10,6,10,-6,10],an,ex,ey),"r",function(x,y){var q=(x-ex)*-v+(y-ey)*u;return q<-4?3:q>5?1:2});PG(s,gp([-7,-11.4,7,-11.4,7,-7.6,-7,-7.6],an,ex,ey),"m",3);PG(s,gp([-7,7.6,7,7.6,7,11.4,-7,11.4],an,ex,ey),"m",1);var q=gp([-3,-3.6,3,3.6,3,-3.6,-3,3.6],an,ex,ey);LN(s,q[0],q[1],q[2],q[3],1,"#ffffff");LN(s,q[4],q[5],q[6],q[7],1,"#ffffff")}
 if(te||go&&f<2)mazo();
 var A=run?marcha(p,{z:6.4,a:5}):[te?-6:go?-7:-4,0],C=run?marcha(p+PI,{z:6.4,a:5}):[te?5:go?8:4,0];
 /* cola */MC(s,run?[-5+ln*.5,-10+b,2,-9,-4+b*.5,2,-14,-3+sin(p-1)*1.4,1.7,-18,-6+sin(p-1.6)*2,.5]:[-6+ln*.5,-11+b,2.2,-12,-9+b+sin(p)*1.4,2.2,-17,-14+b+sin(p-1)*2.4,1.9,-18,-20+b+sin(p-1.6)*3,.6],"f",0,null,null,0);if(run)mazo();
 brazo(s,-3+ln,-22+b,-7+ln,-18+b,hx-2,hy+1,2.8,2.5,"d",-.3);
 pata(s,-1,-11+b,C[0]-1,C[1]-3,6,3.4,3,"d",-.4);E(s,C[0]+1,C[1]-1.8,4,2.5,"a",-.5);pata(s,2,-11+b,A[0]+1,A[1]-3,6,3.6,3.2,"a",0);E(s,A[0]+2.6,A[1]-2,4.4,2.7,"a",.1);FX(s,A[0]-1,A[1]-.8,8,1,"#ffd23c");
 PL(s,[-7+ln*.4,-11+b,7+ln*.4,-11+b,8+ln,-23+b,-7+ln,-24+b],"a",.06);PG(s,[-1+ln*.5,-13+b,4+ln*.5,-13+b,6+ln,-21+b,-1.6+ln,-21.6+b],"d",2);PG(s,[2+ln*.7,-21+b,4.6+ln*.7,-18+b,2+ln*.7,-14+b,-.6+ln*.7,-18+b],"g",3);FX(s,-7+ln*.4,-12.6+b,14,1.8,"#2c2748",{on:1});
 E(s,-6.4+ln,-22.4+b,3.9,3.4,"a",-.1);
 /* cabeza con yelmo abierto */var X=3+ln*1.35,Y=-32.6+b;E(s,X,Y,8.6,7.8,"f",.1);PG(s,[X-9,Y+2,X-9,Y-4,X-6,Y-8.6,X,Y-10,X+6,Y-8.6,X+9,Y-3.6,X+9,Y-1.6,X+1,Y-3,X-3.4,Y-1,X-4,Y+5],"a",B.sph(X-2,Y-3,11,10,.12));orejas(s,X,Y-7,5.4,"a","#ffd23c",run?sin(p-1)*1.4:0);PG(s,[X-1,Y-10,X+1.4,Y-10,X+1.8,Y-3.2,X,Y-3],"g",3);MC(s,[X,Y-10,2,X-5,Y-14+sin(p)*1,2.6,X-11,Y-12+sin(p-1)*2,2,X-15,Y-8+sin(p-1.6)*2.4,.4],"r",.1,null,[.2,.5],0);
 ojo(s,rd(X-1),rd(Y-1),3,4,"#2f9f5e","#0f2a1c","#1a3a2c",te||go?-1:0);ojo(s,rd(X+5),rd(Y-1),3,4,"#2f9f5e","#0f2a1c","#1a3a2c",te||go?1:0);P0(s,X+3,Y+3,"#ff8fa8");P0(s,X+4,Y+3,"#ff8fa8");if(te||go){E(s,X+3.6,Y+5.2,2.4,1.5,"#5a1230",0,{nol:1});P0(s,X+2,Y+4.6,"#ffffff");P0(s,X+5,Y+4.6,"#ffffff")}else LN(s,X+2,Y+5,X+5,Y+5,.5,"#8a5a4a");
 if(go&&f>1)mazo();brazo(s,3+ln,-20+b,run?3+ln:te?-2+ln:7+ln+k*2,run?-15+b:te?-24:-19+k*4,hx,hy,2.4,2.2,"a",.12);E(s,hx,hy,2.6,2.4,"f",.1);E(s,2.6+ln,-20.6+b,3.4,2.9,"a",.25);
 if(go&&f>=1&&f<=3)B.tajo(s,6+ln,-22,33,f===2?13:8,-2.4+(f===3?.8:0),f===1?-1:.5,"#ff4a5e","#ffb0b8","#ffffff");if(go&&f>=2&&f<5)for(i=0;i<6;i++){var ix=30+(i-2.5)*4.6*(f-1);LN(s,ix,-1-ab(3-ab(i-2.5))*(5-f),ix+(i-2.5)*.8,-4-ab(3-ab(i-2.5))*(5-f)*1.6,.8,i%2?"#ffd23c":"#ffffff")}
 return s},{r:13});

/* SUSCRIPTORA: hada gatuna en su nube de regalo; cura y consiente */
reg("msub",60,66,null,function(st,f,n){
 var s=lz(60,66,{v:"#a86ff2",d:"#6f3fc4",w:"#fdf6ff",g:"#ffd23c",r:"#ff6fb0",c:"#8fe9ff"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=sin(p)*2.2-7,X=1,i;
 /* nube */[[-9,0,6],[-3,1.4,7],[5,1,6.6],[11,-.4,5]].forEach(function(q,k){E(s,q[0]+sin(p+k)*.6,b+q[1]+1,q[2],q[2]*.72,"w",k<2?.1:-.1)});F(s,0,b+4,11,1.8,"#d9b8ff",2,{on:1});
 /* alitas */[[-1],[1]].forEach(function(e){e=e[0];var fl=sin(p*2)*4;PG(s,[X+e*4,b-13,X+e*17,b-24-fl,X+e*19,b-16-fl*.6,X+e*13,b-11],"c",e<0?3:2,{under:e>0?1:0});LN(s,X+e*6,b-14,X+e*16,b-21-fl*.8,.5,"#ffffff",{on:1})});
 /* cola y cuerpo sentado */MC(s,[X-6,b-5,2.2,X-13,b-5+sin(p)*1,2.3,X-17,b-11+sin(p-1)*2,2,X-14,b-16+sin(p-1.6)*2,.7],"v",0);PL(s,[X-7,b-2,X+8,b-2,X+6,b-14,X-5,b-14],"v",.05);E(s,X+4,b-2,4,2.6,"v",.1);PG(s,[X-2,b-13,X+4,b-13,X+5,b-4,X-1,b-4],"w",3);
 /* cabeza */var Y=b-22;E(s,X,Y,9.4,8.2,"v",.1);orejas(s,X,Y-6,5.8,"v","#ffb8dc",run?sin(p-1):0);E(s,X+2.4,Y+3,5.6,3.6,"w",.15);[[-3],[4]].forEach(function(e){var x=rd(X+e[0]),y=rd(Y-3);FX(s,x,y,3,5,"#2a0f3e");FX(s,x,y,2,2,"#ffffff");FX(s,x+1,y+3,2,1,"#ff7ab8");LN(s,x-1,y,x-2,y-1,.5,"#2a0f3e")});P0(s,X+2,Y+2.6,"#ff6fb0");P0(s,X+3,Y+2.6,"#ff6fb0");LN(s,X+1,Y+4.6,X+4,Y+4.6,.5,"#b0507a");FX(s,X-5,Y+2.6,2,1,"#ff9cc8");FX(s,X+8,Y+2.6,2,1,"#ff9cc8");
 PG(s,[X-4.6,Y-7,X-5.4,Y-12,X-2,Y-9.6,X+.4,Y-13.4,X+2.6,Y-9.6,X+6,Y-12,X+5,Y-7],"g",function(x){return x<X?3:2});P0(s,X,Y-9,"#ff4a7e");P0(s,X+1,Y-9,"#ff4a7e");
 /* varita de corazón */var wa=te?-1.5+sin(f*2)*.1:go?-1.2+f*.24:-1.1+sin(p)*.2,wx=X+9,wy=b-12,ex=wx+cos(wa)*13,ey=wy+sin(wa)*13;brazo(s,X+5,b-12,X+8,b-10,wx,wy,2.2,2,"v",.1);T(s,wx-cos(wa)*2,wy-sin(wa)*2,ex,ey,1,1,"g",.2);PG(s,[ex-4.6,ey-1.6,ex-2.4,ey-4.6,ex,ey-2.6,ex+2.4,ey-4.6,ex+4.6,ey-1.6,ex,ey+4.4],"r",function(x,y){return x+y<ex+ey?3:2});brazo(s,X-5,b-12,X-7,b-9,X-3,b-7,2.2,2,"v",-.2);
 if(te||go)for(i=0;i<6;i++){var a=i/6*TAU+f*.5,r=te?14-f*2:8+f*4;P0(s,ex+cos(a)*r,ey+sin(a)*r,i%2?"#fff0a8":"#ff9ad6");P0(s,ex+cos(a)*r+1,ey+sin(a)*r,i%2?"#fff0a8":"#ff9ad6")}
 return s},{r:10});

/* SILENCIOSO: gato de sombra que casi es charco; solo se le ven los ojos */
reg("mlurk",80,50,null,function(st,f,n){
 var s=lz(80,50,{k:"#2b2350",d:"#1c1638",y:"#ffd23c",v:"#6a4fc0"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",al=run?1+sin(p*2)*.08:te?[.7,.45,.34,.38][f]:[.8,1.05,1.1,1,1,1][f],es=go?[0,8,14,12,6,0][f]:0,X=go?[0,4,10,12,8,4][f]:0,Y=go?[0,-7,-11,-7,-2,0][f]:0,i;
 /* charco */s.fill(function(x,y){var u=x/(17+es*.6+sin(x*.6+p)*1.4),v=(y+1.2)/2.8;return u*u+v*v<1},[-34,-6,34,4],"d",B.PG?function(){return 2}:null,{nocast:1});for(i=0;i<4;i++)E(s,-14+i*9+sin(p+i)*1.4,-2.4-mx(0,sin(p+i*1.7))*2.4,1.9,1.7,"k",.1);
 /* cola de humo */MC(s,[X-9-es,Y-9*al,3,X-17-es,Y-13*al+sin(p)*2,3,X-23-es,Y-20*al+sin(p-1)*3,2.4,X-21-es,Y-28*al+sin(p-1.8)*3,.6],"k",0,null,[.3,.5],3);
 /* cuerpo agazapado */PL(s,[X-13-es,Y-1,X-13-es,Y-9*al,X-7-es*.6,Y-15*al,X+3,Y-13*al,X+11,Y-9*al,X+12,Y-1],"k",.05);for(i=0;i<3;i++)LN(s,X-9+i*5-es*.6,Y-13*al+i,X-10+i*5-es*.6,Y-7*al,.7,"#4a3a86",{on:1});
 /* patas */[[6,0],[12,PI]].forEach(function(l,q){var fx=X+l[0]+(run?cos(p+l[1])*4:0)+es*.5,fy=run?-mx(0,sin(p+l[1]))*4:go?Y*.6+(f<4?-2:0):0;T(s,X+l[0]-2,Y-7*al,fx,fy-2,3.2,2.8,"k",q?.1:-.3);E(s,fx+1.4,fy-1.8,3.4,2.2,"k",q?.25:-.2);if(go)for(i=0;i<3;i++)LN(s,fx+3.6,fy-3+i*1.4,fx+6.4,fy-3.4+i*1.6,.5,"#e8e4ff")});
 /* cabeza */var hx=X+9+es*.35,hy=Y-17*al+(run?sin(p*2)*.8:0);E(s,hx,hy,8.4,7.2*mx(.7,al),"k",.1);orejas(s,hx,hy-5*al,5,"k","#8a5fd8",run?sin(p-1):te?-2:1);
 var ow=te?[4,5,6,6][f]:4,oh=te?[5,6,7,7][f]:go?3:mx(1,f===6&&run?1:4);[[-3.6],[3.6]].forEach(function(e){var x=rd(hx+1+e[0]-ow/2),y=rd(hy-oh/2+.4);FX(s,x,y,ow,oh,"#ffd23c");if(oh>2){FX(s,x+rd(ow/2)-(te?1:0),y,te?2:1,oh,"#1a1030");P0(s,x,y,"#fff6c8")}});if(go){E(s,hx+2,hy+4,3.6,1.9,"#ff4f8a",0,{nol:1});P0(s,hx,hy+3,"#ffffff");P0(s,hx+4,hy+3,"#ffffff")}
 LN(s,hx-4,hy+3,hx-10,hy+4,.4,"#8a7fd0");LN(s,hx+6,hy+3,hx+12,hy+4,.4,"#8a7fd0");
 return s},{r:12});L[L.length-1].render={ol:"#4a3a86"};

/* DONACIÓN: moneda de la suerte con cara de gato y alas; suelta destellos */
reg("dona",64,60,null,function(st,f,n){
 var s=lz(64,60,{g:"#ffc02e",o:"#e07a1c",w:"#ffffff",b:"#cfe0ff",r:"#ff4a7e",k:"#5a2a1a"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=-20+sin(p)*2.6+(te?(f%2?1:-1):0),fl=run?sin(p*2):te?.8:cos(f*1.7),X=0,gx=run?1-.16*(1+cos(p))*.5:1,R=12.4*(go?[1.05,1.16,1.12,1.04,1,1][f]:1),i;
 [[-1],[1]].forEach(function(e){e=e[0];for(i=2;i>=0;i--){var a=-.5-fl*.7+i*.36,l=17-i*3;T(s,X+e*8*gx,b-3+i*2,X+e*(8+cos(a)*l),b-3+sin(a)*l+i*2.6,3.2-i*.3,1.6,i?"b":"w",e<0?.2:0)}});
 E(s,X,b,R*gx,R,"o",-.1);E(s,X-.6,b-.6,R*gx-1.2,R-1.2,"g",.12);s.fill(function(x,y){var u=(x-X)/(R*gx-3),v=(y-b)/(R-3),q=u*u+v*v;return q<1&&q>.76},[X-R,b-R,X+R,b+R],"o",B.PG&&function(){return 2},{on:1,nol:1});F(s,X-.4,b-.4,R*gx-4.4,R-4.4,"g",3,{on:1});
 orejas(s,X,b-R+2.6,6.4*gx,"g","#ff7aa0",fl*.8);
 var ey=rd(b-2);if(te||go){[[-4.4],[4.4]].forEach(function(e){LN(s,X+e[0]*gx-2,ey,X+e[0]*gx,ey-2,.9,"#5a2a1a");LN(s,X+e[0]*gx,ey-2,X+e[0]*gx+2,ey,.9,"#5a2a1a")})}else[[-4.4],[4.4]].forEach(function(e){FX(s,rd(X+e[0]*gx)-1,ey-2,3,4,"#5a2a1a");P0(s,rd(X+e[0]*gx)-1,ey-2,"#ffffff")});P0(s,X,ey+2,"#ff4a7e");LN(s,X-2.4,ey+3,X,ey+4.6,.6,"#5a2a1a");LN(s,X,ey+4.6,X+2.4,ey+3,.6,"#5a2a1a");FX(s,X-8*gx,ey+2,2,1,"#ff8a5a",{on:1});FX(s,X+7*gx,ey+2,2,1,"#ff8a5a",{on:1});
 if(run&&f%4===1||go){LN(s,X-8*gx,b-7,X-4*gx,b-10,.9,"#fff8d8",{on:1})}
 E(s,X,b+R-1,2.6,2.6,"r",.3);LN(s,X,b+R-1,X,b+R+1,.4,"#7a1030");
 for(i=0;i<(go?7:3);i++){var a=i*2.4+f*.8,r=(go?14+f*2.4:17+((f*2+i*5)%6)),x=X+cos(a)*r,y=b+4+sin(a)*r*.7;P0(s,x,y,"#fff6c8");if(go){P0(s,x+1,y,"#ffd23c");P0(s,x,y+1,"#ffd23c")}}
 return s},{r:13});L[L.length-1].render={vivo:1};

/* ================= SAÚL ================= */
/* ALUX: guardián chiquito del monte, sombrero de palma y tirahule */
reg("alux",66,60,null,function(st,f,n){
 var s=lz(66,60,{h:"#e8c67a",p:"#8a5638",w:"#fbf4e6",r:"#e8455a",g:"#22b894",b:"#6a4028",j:"#c9b08a",c:"#2ad8c0"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*4.4:te?1:0,ln=run?1.6:te?-2.6:go?[2,3,2,1,0,0][f]:0,X=ln,i;
 var A=run?marcha(p,{z:6,a:7}):[-4,0],C=run?marcha(p+PI,{z:6,a:7}):[5,0];
 pata(s,-1.6,-9+b,C[0]-1,C[1]-2,5,2.4,2,"p",-.5);E(s,C[0]+.8,C[1]-1.3,3,1.8,"b",-.3);pata(s,1.6,-9+b,A[0],A[1]-2,5,2.5,2.1,"p",.1);E(s,A[0]+1.6,A[1]-1.4,3.2,1.9,"b",.1);
 /* morral */E(s,X-6,-12+b+(run?cos(p*2)*1:0),3.6,3.8,"g",-.1);LN(s,X-6,-15+b,X+4,-21+b,.7,"#147a66");
 brazo(s,X-3,-18+b,X-7,-16+b+(run?sin(p)*2:0),te?X-6:go?X-4:X-7-(run?cos(p)*3:0),te?-20:-13+b,2,1.8,"p",-.4);
 /* hipil bordado */PL(s,[X-6.6,-7.4+b,X+6.6,-7.4+b,X+4.8,-19+b,X-4.4,-19+b],"w",.08);for(i=0;i<6;i++){FX(s,X-5.6+i*2,-9.6+b,1.2,1.4,["#e8455a","#22b894","#ffb52e"][i%3],{on:1})}FX(s,X-6,-8+b,12.4,.9,"#e8455a",{on:1});for(i=0;i<4;i++)FX(s,X-2.6+i*1.8,-18.4+b+(i%3?1:0),1.2,1.2,["#e8455a","#ffb52e","#22b894"][i%3],{on:1});
 /* cabeza */var Y=-24.4+b;E(s,X+.6,Y,7.4,6.6,"p",.12);E(s,X-6,Y+1,1.8,2.4,"p",-.2);E(s,X-6.2,Y+3.8,1.3,1.3,"c",.4);E(s,X+7,Y+1.4,1.5,1.3,"p",.4);
 var al=te||go;ojo(s,rd(X),rd(Y-1.4),4,al?3:4,"#ffb52e","#2a1008","#3a1c10",al?-1:0);ojo(s,rd(X+5),rd(Y-1.4),3,al?3:4,"#ffb52e","#2a1008");LN(s,X+1,Y+4.2,X+6,Y+(al?3.4:3.8),.6,"#3a1c10");P0(s,X+3,Y+4,"#ffffff");P0(s,X+4,Y+4,"#ffffff");
 /* sombrero que rebota */var sy=Y-4-(run?mx(0,-cos(p*2))*2:go&&f<2?2:0),sr=run?sin(p*2)*.06:0;PG(s,gp([-14,1.4,-10,-1.6,0,-3,10,-1.6,14,1.4,7,3.4,-7,3.4],sr,X+.6,sy),"h",function(x,y){return y<sy-.4?3:x>X+5?1:2});PG(s,gp([-6,-1.4,-5,-7.6,-2,-9.4,3,-9.4,5.4,-7,6.2,-1.2],sr,X+.6,sy),"h",B.sph(X-1,sy-5,8,6,.15));var ci=gp([-5.8,-2.4,6,-2.2],sr,X+.6,sy);LN(s,ci[0],ci[1],ci[2],ci[3],.9,"#e8455a");MC(s,[X-4,sy-3,1,X-8,sy-7+sin(p)*1,1.6,X-12,sy-9+sin(p-1)*2,.4],"g",.2);
 /* tirahule */if(al){var hx=X+13,hy=-21,q=te?[4,8,11,10][f]:0,vib=go?[5,-3,2,-1,0,0][f]:0;brazo(s,X+3,-17,X+8,-18,hx-1,hy+3,2.1,1.9,"p",.15);T(s,hx,hy+4,hx,hy-1,1.3,1.2,"b",.1);T(s,hx,hy-1,hx-1.6,hy-6,1.2,1,"b",.1);T(s,hx,hy-1,hx+2.4,hy-6,1.2,1,"b",.1);var px=te?hx-4-q:hx+vib,py=te?hy-3+q*.1:hy-5;LN(s,hx-1.6,hy-6,px,py,.5,"#ff8a9a");LN(s,hx+2.4,hy-6,px,py,.5,"#ff8a9a");if(te){E(s,px,py,2.2,2.2,"c",.3);E(s,px-1.6,py+1,1.9,1.8,"p",.1)}if(go&&f<4){var bx=hx+4+f*5;E(s,bx,hy-4,2.4,2.2,"c",.4);LN(s,bx-3,hy-4,bx-9,hy-4,.7,"#9affee")}}
 else{brazo(s,X+3,-17+b,X+7,-14+b,X+8+cos(p)*3,-12+b-sin(p)*2,2.1,1.9,"p",.15);var tx=X+9+cos(p)*3,ty=-13+b-sin(p)*2;T(s,tx,ty+2,tx+1,ty-3,1.2,1.1,"b",.1);T(s,tx+1,ty-3,tx-1,ty-7,1,.9,"b",.1);T(s,tx+1,ty-3,tx+4,ty-6.4,1,.9,"b",.1)}
 return s},{r:14});

/* HABANERITO: chile con puños y la cabeza prendida */
reg("habanerito",70,66,null,function(st,f,n){
 var s=lz(70,66,{o:"#ff8a1f",d:"#d8451c",g:"#4fae4a",v:"#2f7a3e",y:"#ffe27a",r:"#ff4a2a",w:"#fff4e0",k:"#5a1f1a"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*4:te?1.5:0,sx=te?[1.06,1.14,1.18,1.16][f]:go?[1.1,.94,.96,1,1,1][f]:1+(run?cos(p*2)*.05:0),sy=2-sx,X=run?1:te?-2:go?[2,4,4,3,1,0][f]:0,i,cy=-19+b;
 var A=run?marcha(p,{z:6,a:6}):[-5,0],C=run?marcha(p+PI,{z:6,a:6}):[5,0];
 pata(s,X-2,cy+9,C[0],C[1]-2,4.6,1.9,1.7,"d",-.4);E(s,C[0]+1.2,C[1]-1.6,3.4,2.1,"k",-.1);pata(s,X+2,cy+9,A[0],A[1]-2,4.6,2,1.8,"d",.1);E(s,A[0]+1.8,A[1]-1.7,3.6,2.2,"k",.2);
 var g1=te?-1:0;brazo(s,X-9*sx,cy+1,X-13*sx,cy+3,X-12*sx+(go?-2:cos(p)*2),cy-3+(run?sin(p)*2:-g1*2),1.8,1.7,"d",-.4);E(s,X-12*sx+(go?-2:cos(p)*2),cy-4+(run?sin(p)*2:0),3.2,3,"w",-.2);
 /* llama */var hf=te?[1.2,1.5,1.8,1.7][f]:go?1.3:1;for(i=0;i<4;i++){var fx=X-6+i*4,w=sin(p*2+i*2)*2;MC(s,[fx,cy-9*sy,4,fx-2-(run?2:0)+w*.4,cy-15*sy*hf-i%2*2,3.2,fx-4-(run?4:0)+w,cy-21*sy*hf-i%2*3,.4],"r",.1)}for(i=0;i<3;i++){fx=X-4+i*4;w=sin(p*2+i*2+1)*1.6;MC(s,[fx,cy-9*sy,2.4,fx-1-(run?2:0)+w*.4,cy-13*sy*hf,2,fx-3-(run?3:0)+w,cy-17*sy*hf,.3],"y",.4,{fx:0})}
 /* cuerpo de farolito con gajos */var R=11*sx,H=12*sy;s.fill(function(x,y){var v=(y-cy)/H;if(v<-1||v>1)return false;var r=v<0?Math.sqrt(1-v*v*.86):Math.pow(1-v*v,.62)*(1-.16*v);r*=1+.05*cos((x-X)/R*9);return ab(x-X)<=R*r},[X-R-2,cy-H-1,X+R+2,cy+H+1],"o",B.sph(X,cy,R,H,.1));LN(s,X-4.6*sx,cy-H*.75,X-5.4*sx,cy+H*.5,.6,"#d8561c",{on:1});LN(s,X+4.8*sx,cy-H*.75,X+5.4*sx,cy+H*.5,.6,"#c23f18",{on:1});F(s,X-6.4*sx,cy-5*sy,1.8,3,"#ffd08a",3,{on:1});
 /* tallo */T(s,X,cy-H+1,X+1,cy-H-3,2.4,1.8,"g",.1);[[-1],[1],[0]].forEach(function(e,k){PG(s,[X,cy-H,X+e[0]*7-(k===2?2:0),cy-H+(k===2?4:2),X+e[0]*3+2,cy-H+2.4],k===1?"v":"g",k===0?3:2)});
 /* cara brava */var ey=rd(cy-1);ojo(s,rd(X-4),ey-2,4,te||go?4:5,"#7a1f10","#2a0a08");ojo(s,rd(X+3),ey-2,4,te||go?4:5,"#7a1f10","#2a0a08");LN(s,X-6,ey-5,X-1,ey-2.6,1.1,"#5a1a10");LN(s,X+8,ey-5,X+3,ey-2.6,1.1,"#5a1a10");if(te){E(s,X-6,ey+4,3.4,2.8,"r",.3);E(s,X+8,ey+4,3.4,2.8,"r",.3);LN(s,X-1,ey+5.6,X+3,ey+5.6,.9,"#5a1a10")}else if(go){E(s,X+3,ey+5.4,4,3,"#4a0f10",0,{nol:1})}else{LN(s,X-2,ey+5.6,X+4,ey+5.6,.8,"#5a1a10");FX(s,X-1,ey+4.6,1.4,1.4,"#ffffff");FX(s,X+2,ey+4.6,1.4,1.4,"#ffffff")}
 var gx=X+13*sx+(run?-cos(p)*3:te?-3:0),gy=cy-1+(run?-sin(p)*3:te?-5:2);brazo(s,X+9*sx,cy+1,X+12*sx,cy+4,gx,gy,1.9,1.8,"d",.1);E(s,gx,gy-1,3.6,3.3,"w",.15);LN(s,gx-1,gy-2,gx+2.4,gy-2,.5,"#d8b8a0");
 if(go&&f<5){var L0=[6,14,20,18,10][f];for(i=0;i<4;i++){var w2=sin(f*2+i*1.7)*2;MC(s,[X+6,ey+5.4,1.6,X+6+L0*.5,ey+4+(i-1.5)*3+w2,3.4,X+8+L0,ey+3+(i-1.5)*5.4-w2,.4],i%2?"y":"r",.3)}}
 return s},{r:14});

/* IGUANA: larga, con cresta y papada; corre en ese */
reg("iguana",104,56,{run:8,tele:4,go:8},function(st,f,n){
 var s=lz(104,56,{g:"#6fae3c",d:"#3f7a3a",y:"#d9d06a",o:"#ff9a2e",k:"#24402a",r:"#ff4a5e",c:"#2ad8a8"}),p=f/n*TAU,run=st!=="tele",go=st==="go",te=st==="tele"?[.4,.8,1,.9][f]:0,b=run?-ab(sin(p))*1.2*(go?2:1):0,i;
 var hx=17+(go?3:0)-te*5,hy=-13+b-te*11+(run?sin(p*2)*.8:0),ax=9,ay=-9+b-te*4,cx=-9,cy=-9.4+b;
 /* cola que latiguea */MC(s,[cx-3,cy,6,cx-13,cy+1+sin(p-.6)*2,4.6,cx-23,cy+2.4+sin(p-1.4)*4,3,cx-32,cy+2+sin(p-2.2)*6-te*6,1.8,cx-39,cy-1+sin(p-3)*7-te*9,.4],"g",.02,null,[.1,.3],0);for(i=0;i<5;i++){var u=i/5,tx=cx-9-u*20,tw=sin(p-.6-u*1.4)*(1.6+u*4);LN(s,tx,cy-3+tw+u*2-te*u*5,tx-1.4,cy+4.6+tw-u*1.6-te*u*5,1.1,"#3f7a3a",{on:1})}
 function pata3(x,y,q,m,del){var fx=x+(run?cos(p*1+q)*(go?8:6):del?2:0)+(del?2:-2),fy=run?-mx(0,sin(p+q))*4.4:del&&te?-te*3*(f%2):0,kx=(x+fx)/2+(del?-4:4),ky=(y+fy)/2-3;T(s,x,y,kx,ky,3.2,2.4,"g",m);T(s,kx,ky,fx,fy-1.4,2.2,1.6,"g",m);for(var j=0;j<3;j++)LN(s,fx,fy-1,fx+3.4-j*.6,fy-1.6+j*.8,.6,m<0?"#2f5a30":"#a8d86a")}
 pata3(ax-2,ay+3,PI*1.1,-.55,1);pata3(cx+1,cy+3,.2,-.55,0);
 /* cuerpo */T(s,cx,cy,ax,ay,6.6,6.2,"g",.04);T(s,ax,ay,hx-3,hy+2,5.8,4.4,"g",.02);F(s,0,cy+4.6,11,2.2,"y",2,{on:1});for(i=0;i<4;i++)LN(s,-9+i*6,cy-5+(ay-cy)*(i/4),-10.4+i*6,cy+2+(ay-cy)*(i/4),1.2,"#3f7a3a",{on:1});for(i=0;i<5;i++)P0(s,-7+i*5,cy-1+(i%2),"#a8d86a");
 pata3(ax+1,ay+3,.1,.08,1);pata3(cx-2,cy+3,PI*1.2,.08,0);
 /* papada */var pw=2+te*5+(go?2:0);PG(s,[hx-4,hy+3,hx+5,hy+4,hx+2,hy+5+pw*1.4,hx-3,hy+4+pw],"o",function(x){return x<hx?3:2});if(te)for(i=0;i<3;i++)LN(s,hx-2+i*2,hy+5,hx-1+i*1.4,hy+4+pw,.4,"#ffd23c",{on:1});
 /* cabeza */PL(s,[hx-6,hy-3.4,hx-1,hy-6,hx+6,hy-4.4,hx+12,hy-1,hx+12.4,hy+1.6,hx+5,hy+3.4,hx-5,hy+4.4],"g",.12);if(te>.5||go){PG(s,[hx+2,hy+2.4,hx+12,hy+1.2,hx+11,hy+5.6,hx+3,hy+5.4],"#5a1230",2);PG(s,[hx+1,hy+5,hx+11.4,hy+5.4,hx+9,hy+7.4,hx,hy+6.6],"g",2);for(i=0;i<4;i++)P0(s,hx+5+i*2,hy+2.4,"#ffffff");if(go&&f%4<2){LN(s,hx+10,hy+4,hx+18,hy+2.4,.8,"#ff4a5e");LN(s,hx+18,hy+2.4,hx+21,hy+.6,.5,"#ff4a5e");LN(s,hx+18,hy+2.4,hx+21,hy+3.6,.5,"#ff4a5e")}}else LN(s,hx+4,hy+2,hx+12,hy+1.4,.6,"#24402a");
 E(s,hx-2.6,hy+1.6,2.4,2.2,"c",.2);ojo(s,rd(hx+1),rd(hy-4),4,3,"#ffb52e","#1a0f0a","#24402a",te||go?-1:0);P0(s,hx+10.6,hy-.8,"#24402a");
 /* cresta de cuero que ondula */for(i=0;i<11;i++){u=i/10;var qx=hx-3-(hx-3-cx+3)*u,qy=(hy-5)+(cy-6-hy+5)*Math.pow(u,.7)-(u>0&&u<1?0:0),h=(5.6-ab(u-.25)*4)*(1+te*.4),w=sin(p-1-u*2)*1.4;PG(s,[qx-1.8,qy+1.4,qx-2.4+w-1,qy-h,qx+1.8,qy+1],i%2?"o":"y",i%2?2:3)}
 if(go)for(i=0;i<4;i++){var ly=-22+i*6+(f*5%5);LN(s,-46,ly,-37+((f+i)%3)*3,ly,.6,i%2?"#a8d86a":"#ffffff")}
 return s},{r:15});

/* MARQUESITERO: empuja su carrito con plancha encendida */
reg("marquesitero",96,72,null,function(st,f,n){
 var s=lz(96,72,{r:"#e8394e",w:"#fff6ea",h:"#e6c480",p:"#a86a44",j:"#4a4468",m:"#aeb9d6",k:"#3a2a2a",g:"#ffd23c",b:"#8a5232",c:"#2ad8c0"}),p=f/n*TAU,run=st==="run",te=st==="tele",go=st==="go",b=run?-ab(sin(p))*1.6:0,cb=run?-((f%4)===1?1:0):0,X=-23,cx=12,i,ro=run?p*.5:0;
 var A=run?marcha(p,{z:6.4,a:5}):[-4,0],C=run?marcha(p+PI,{z:6.4,a:5}):[4,0];
 pata(s,X-1,-13+b,X+C[0]-1,C[1]-3,7,2.9,2.5,"j",-.5);E(s,X+C[0]+1,C[1]-1.6,3.6,2.2,"k",-.1);pata(s,X+1,-13+b,X+A[0]+1,A[1]-3,7,3,2.6,"j",.05);E(s,X+A[0]+2.4,A[1]-1.7,3.8,2.3,"k",.2);
 var ln=run?3:go?4:0;
 /* guayabera */PL(s,[X-5.6,-11+b,X+6,-11+b,X+6+ln,-26+b,X-5+ln,-26+b],"w",.05);LN(s,X-1+ln*.6,-25+b,X-1.6,-12+b,.5,"#cbb9b0",{on:1});LN(s,X+3+ln*.6,-25+b,X+2.6,-12+b,.5,"#cbb9b0",{on:1});E(s,X+1.4+ln,-22+b,1,1,"#2ad8c0",.2,{nol:1});
 var hx=X+2+ln*1.3,hy=-31+b;E(s,hx,hy,6.8,6.4,"p",.1);E(s,hx+6.6,hy+1,1.7,1.6,"p",.3);ojo(s,rd(hx+1.6),rd(hy-2),3,4,"#5a3322","#1a0f0a","#2a1812",te||go?-1:0);PG(s,[hx+1,hy+3,hx+4,hy+1.6,hx+7.6,hy+2.8,hx+7,hy+4.4,hx+4,hy+3.6,hx+1.4,hy+4.8],"k",2);PG(s,[hx-11,hy-3,hx-7,hy-5,hx+8,hy-5.4,hx+12,hy-3.6,hx+9,hy-2.2,hx-8,hy-1.6],"h",function(x,y){return y<hy-3.6?3:2});PG(s,[hx-5.6,hy-4.4,hx-5,hy-9.4,hx-1,hy-11,hx+4.6,hy-10.4,hx+6,hy-4.8],"h",B.sph(hx-1,hy-7,8,6,.15));LN(s,hx-5.4,hy-5.4,hx+6,hy-5.8,.9,"#e8394e");
 /* carrito */var y0=cb;PL(s,[cx-18,-26+y0,cx+19,-26+y0,cx+17,-9+y0,cx-16,-9+y0],"r",.08);FX(s,cx-17.6,-23+y0,36,2,"#ffd23c",{on:1});for(i=0;i<5;i++)PG(s,[cx-13+i*6.4,-20+y0,cx-8.6+i*6.4,-20+y0,cx-8.8+i*6.4,-12+y0,cx-12.6+i*6.4,-12+y0],i%2?"w":"g",i%2?3:2);
 /* rollito pintado */T(s,cx-3,-15+y0,cx+6,-17+y0,2.3,1.9,"b",.3);LN(s,cx-2,-15.6+y0,cx+5,-17.4+y0,.5,"#ffd9a0");
 T(s,X+8+ln*.4,-17+b,cx-17,-21+y0,1.3,1.3,"m",0);RC(s,cx-19,-29+y0,40,3.4,"m",.1);
 /* plancha con brasa y vapor */E(s,cx-6,-30+y0,7.4,2.4,"k",.2);E(s,cx-6,-31+y0,5.8,1.7,te||go?"#ffb52e":"#e8a85a",.2);FX(s,cx-11,-28.4+y0,10,1,f%2?"#ff7a2e":"#ffd23c");for(i=0;i<3;i++){var vy=((f*2+i*5)%14);MC(s,[cx-9+i*3,-33-vy+y0,1.4,cx-10+i*3+sin(p+i)*2,-37-vy+y0,1.7,cx-8+i*3,-41-vy+y0,.3],"#d9d4ea",.2,{under:1})}E(s,cx+8,-32+y0,3,3.2,"g",.1);E(s,cx+14,-31.4+y0,2.4,2.8,"c",.1);FX(s,cx+6,-35.6+y0,4,1.2,"#e8394e");
 /* postes y toldo con olanes */T(s,cx-17,-29+y0,cx-17,-50+y0,1,1,"b",0);T(s,cx+19,-29+y0,cx+19,-50+y0,1,1,"b",0);var on=run?sin(p-1)*1.4:sin(f)*.6;for(i=0;i<8;i++){var x0=cx-23+i*6;PG(s,[x0+3.4,-60+y0,x0+7.6-(i===7?2:0),-60+y0,x0+6,-50+y0,x0,-50+y0],i%2?"w":"r",i<3?3:2);E(s,x0+3,-49.6+y0+(i%2?on:-on)*.5,3,2.6,i%2?"w":"r",i<4?.15:-.1)}LN(s,cx-19,-60+y0,cx+30-4,-60+y0,.8,"#ff9aa8");
 for(i=0;i<5;i++)E(s,cx-14+i*8,-45+y0+(i%2),1.4,1.4,(i+f)%3?"g":"#fff6c8",.4);
 /* ruedas con rayos */[[-10,0],[12,1]].forEach(function(r){var rx=cx+r[0],ry=-6;E(s,rx,ry,6.2,6.2,"k",.1);s.fill(function(x,y){var d=Math.hypot(x-rx,y-ry);return d<4.4},[rx-5,ry-5,rx+5,ry+5],"b",function(){return 1},{on:1,nol:1});for(var j=0;j<3;j++){var a=ro+j*PI/3+r[1];LN(s,rx-cos(a)*4.4,ry-sin(a)*4.4,rx+cos(a)*4.4,ry+sin(a)*4.4,.7,"#e0a878",{on:1})}E(s,rx,ry,1.7,1.7,"g",.3)});
 /* brazos */if(te||go){var ta=te?[-2.6,-2.9,-3.1,-3][f]:[-1.4,-.5,0,.2,0,-.6][f],mx1=te?X-12+cos(ta)*2:X+6+ln+cos(ta)*10,my1=te?-24+sin(ta)*8:-25+sin(ta)*10;brazo(s,te?X-3:X+3+ln,-24,te?X-9:X+5+ln+cos(ta)*5,te?-20:-24+sin(ta)*5,mx1,my1,2.6,2.3,"w",.1);E(s,mx1,my1,2.3,2.2,"p",.2);if(te||f===0){T(s,mx1-3,my1-2,mx1+7,my1-4,2.4,2,"b",.35);LN(s,mx1-2,my1-3,mx1+6,my1-5,.5,"#ffe0b0")}else if(f<5){var vx=mx1+4+f*7;T(s,vx-5,my1-6,vx+4,my1-6+(f%2?3:-3),2.4,2,"b",.35);LN(s,vx-8,my1-6,vx-14,my1-6,.7,"#ffe0b0")}}
 else{brazo(s,X+3+ln,-23+b,X+8+ln*.6,-19+b,X+11,-18+b,2.6,2.3,"w",.1);E(s,X+11.4,-18+b,2.3,2.2,"p",.2)}
 return s},{r:12});

TALLER.esb={fases:L};TALLER.esbId=L.map(function(q){return q.id});
})();
