/* NEONIA · personajes en pixel art (40×40). Vista 3/4 hacia la derecha ("s") y de espaldas ("b"). */
var CH=(function(){"use strict";
var S=PX.S,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,ramp=PX.ramp,mix=PX.mix,K="#1b1230",W="#ffffff";
var W0=40,H0=40;
/* ---------- poses ---------- */
var RUN_N=[3,2,-1,-3,-2,1],RUN_LN=[0,0,0,0,2,1],RUN_LF=[0,2,1,0,0,0],RUN_B=[0,1,-1,0,1,-1];
function pose(o){var p={bob:0,hb:0,lean:0,lg:[[-1,0],[1,0]],ar:[[-.4,4.4],[.8,4.4]],ey:"o",mo:"s",sw:0,f:0,an:"idle"};for(var k in o)p[k]=o[k];return p}
function idleP(f){f%=8;var b=[0,0,1,1,1,1,0,0][f];return pose({bob:b,ey:f===6?"b":"o",sw:[0,0,1,1,1,0,-1,-1][f]*.5,f:f,an:"idle",ar:[[-.4,4.4-b*.2],[.8,4.4-b*.2]]})}
/* correr a 12 cuadros: los 6 cuadros clave + intermedios calculados (animación a subpíxel, sin escalar) */
function runP(f){var u=((f%6)+6)%6,i=Math.floor(u),k=u-i,j=(i+1)%6;function L(T,a,b){return T[a]+(T[b]-T[a])*k}
 var nd=L(RUN_N,i,j),bb=L(RUN_B,i,j),hb=L(RUN_B,(i+5)%6,(j+5)%6)-bb,ln=L(RUN_LN,i,j),lf=L(RUN_LF,i,j);
 return pose({bob:Math.round(bb*2)/2,hb:Math.round(hb*2)/2,lean:1,lg:[[-nd,lf],[nd,ln]],ar:[[nd*.7-.2,3.8-(nd>0?1:0)],[-nd*.7+.6,3.8-(nd<0?1:0)]],mo:"o",sw:-1.4-(bb>0?.6:0),f:i,an:"run"})}
function backP(f){f%=4;var u=[0,1,0,-1][f];return pose({bob:[0,-1,0,-1][f],lg:[[0,u>0?2:0],[0,u<0?2:0]],ar:[[0,3.6+u*1.2],[0,3.6-u*1.2]],sw:[0,-1,0,1][f],f:f,an:"back"})}
var ATK=[[-3,1],[-5,0],[6,-2],[5,1]];
function atkP(f){f%=4;return pose({an:"atk",f:f,ar:[[-1,4],ATK[f].slice()],lean:[0,-1,1,1][f],mo:f===2?"g":"s",ey:f===2?"f":"o"})}
/* ---------- cara ---------- */
function face(s,p,C){var r=ramp(s.hex("e")),ey=p.ey,y=15;
 if(ey==="o"||ey==="f"){s.dots([23,y,24,y,25,y,18,y,19,y],K);s.dot(26,y-1,K);
  s.dot(23,y+1,W).dot(24,y+1,r[0]).dot(25,y+1,r[1]);s.dots([23,y+2,24,y+2,25,y+2],"e",2);s.dot(23,y+3,r[1]).dot(24,y+3,r[3]).dot(25,y+3,r[3]);
  s.dot(18,y+1,W).dot(19,y+1,r[0]);s.dots([18,y+2,19,y+2],"e",2);s.dot(18,y+3,r[1]).dot(19,y+3,r[3]);
  if(ey==="f")s.dots([22,y-2,23,y-2,24,y-1,19,y-2,18,y-2],K)}
 else if(ey==="b")s.dots([23,y+2,24,y+2,25,y+2,18,y+2,19,y+2,26,y+1],K);
 else if(ey==="h")s.dots([23,y+2,24,y+1,25,y+2,18,y+2,19,y+1],K);
 else if(ey==="c")s.dots([23,y+2,24,y+3,25,y+3,26,y+2,18,y+3,19,y+2],K);
 else if(ey==="x")s.dots([23,y,25,y,24,y+1,23,y+2,25,y+2,18,y,19,y+1,18,y+2],K);
 if(!C.noBlush){var bl=mix(s.hex("skin"),"#ff5c8a",.42);s.dot(17,19,bl).dot(26,19,bl).dot(27,19,bl)}
 var mc="#6b1f3a",m=p.mo;
 if(m==="s")s.dot(21,20,mc).dot(22,21,mc).dot(23,20,mc);
 else if(m==="o")s.dot(22,20,mc).dot(22,21,"#ff7a8a");
 else if(m==="g"){s.dots([21,20,22,20,23,20],mc);s.dots([21,21,22,21,23,21],"#ff8fa0")}
 else if(m==="w")s.dots([21,20,22,21,23,20,24,21],mc);
 else if(m==="f")s.dots([21,21,22,21],mc);
 else if(m==="t")s.dot(21,20,mc).dot(22,20,mc).dot(23,20,W)}
/* ---------- cabello ---------- */
var FR={bang:[23,22,19,13,15,16,13,12,14,15,12,12,13,12,12],side:[23,22,21,14,13,13,12,12,12,13,13,14,14,15,16],short:[22,20,15,12,12,12,11,12,12,11,11,12,12,12,12],part:[23,22,20,12,12,12,11,11,12,13,14,13,13,14,15],spiky:[22,20,15,11,14,12,11,13,11,12,14,11,12,13,12],long:[25,25,21,14,15,13,12,13,14,12,12,13,12,12,13],swept:[23,22,18,12,11,11,11,12,12,12,12,13,13,14,14]};
function hairS(s,p,fr,op){op=op||{};var f=FR[fr]||fr,nape=op.nape||24;s.ell(19.6,14.2,10.2,9.1,"hair",sph(17,9.6,11,10.5,.08),{clip:function(x,y){var i=Math.floor(x)-15;if(i<0)return y<nape;if(i>=f.length)return y<f[f.length-1];return y<f[i]}});
 if(!op.noShine)s.dots([14,10,15,9,16,8,17,8,18,8],"hair",4).dot(19,9,"hair",3)}
function hairB(s,p,op){op=op||{};var nape=op.nape||24;s.ell(20,14.4,10.2,9.2,"hair",sph(18,10,11,10.5,.05));s.rect(11,15,18,nape-15,"hair",sph(18,10,11,13),{clip:function(x,y){return y<nape-Math.abs(x-20)*.18}});if(!op.noShine)s.dots([15,9,16,8,17,8,18,8,19,8],"hair",4)}
function head(s,p,v){if(v==="b")s.ell(20,15.4,9.2,8.2,"skin",sph(18,12,9.6,9.2,.1));else s.ell(20.2,15.4,9.2,8.2,"skin",sph(19.5,13.5,10.5,10,.42))}
function torso(s,p,v,C){if(C.torso)return C.torso(s,p,v);s.ell(20,27.8,5.3,4.4,C.top||"c",cyl(19.2,5.8,23.6,32.2))}
function legPos(p,k,v){var hx=v==="b"?(k?21.6:18.4):(k?21.4:18.2),dx=v==="b"?0:p.lg[k][0]*.9,lift=p.lg[k][1];return[hx,hx+dx,34.4-lift]}
function leg(s,p,k,C,v){var q=legPos(p,k,v),hx=q[0],ax=q[1],ay=q[2],b=(k||v==="b")?0:-.35,ik={ink:"l"+k};
 s.cap(hx,30.6,ax,ay,1.45,C.pants||"d",cyl(ax,1.6,30,35,b),ik);if(C.socks)s.ell(ax+(v==="b"?0:.3),ay-.1,1.6,.9,"sock",flat(3),ik);
 if(v==="b")s.ell(ax,ay+1.3,1.9,1.3,"shoe",sph(ax-.8,ay+.6,2.4,1.8,b+.1),ik);else s.ell(ax+.9,ay+1.35,2.2,1.25,"shoe",sph(ax,ay+.6,2.6,1.8,b+.15),ik);
 if(C.skates){if(v==="b"){s.dot(ax-1,ay+2.6,"wh",2);s.dot(ax+1,ay+2.6,"wh",2)}else{s.dot(ax-.4,ay+2.7,"wh",2);s.dot(ax+2.4,ay+2.7,"wh",3);s.dot(ax+1,ay+2.7,"#2b2140")}}}
function arm(s,p,k,C,v){var sx,sy=25.4,o=p.ar[k];if(v==="b")sx=k?25:15;else sx=k?23.6:16.6;var hx=sx+o[0],hy=sy+o[1],mx=sx+(hx-sx)*.5,my=sy+(hy-sy)*.5,b=(k||v==="b")?0:-.4,ik={ink:"a"+k+v};
 s.cap(sx,sy,mx,my,1.4,C.sleeve||C.top||"c",cyl(sx,1.6,sy-1,sy+4,b),ik);if(C.puff){s.ell(sx+(hx-sx)*.38,sy+(hy-sy)*.38,1.9,1.8,C.top||"c",sph(sx+(hx-sx)*.38-1,sy+(hy-sy)*.38-1,2.6,2.4,b+.1),ik)}
 s.cap(mx,my,hx,hy,1.2,C.ls?(C.sleeve||C.top||"c"):"skin",cyl(mx,1.5,my-1,hy+1,b+.3),ik);
 if(C.puff){s.dots([sx+(hx-sx)*.3,sy+(hy-sy)*.3+.6],"k",1)}
 s.ell(hx,hy,1.45,1.45,C.glove||"skin",sph(hx-.5,hy-.6,1.8,1.8,b+.35),ik);return[hx,hy]}
/* ---------- compositor humano ---------- */
function hum(C,p,v,s0){var s=s0||new S(W0,H0,C.pal),b=p.bob,hb=b+p.hb,ln=v==="b"?0:p.lean;
 s.ox=ln;s.oy=hb;if(C.back)C.back(s,p,v);
 s.ox=0;s.oy=b;
 if(v==="b"){leg(s,p,0,C,v);leg(s,p,1,C,v);torso(s,p,v,C);if(C.body)C.body(s,p,v);arm(s,p,0,C,v);arm(s,p,1,C,v)}
 else{s.ox=ln*.5;var fh=arm(s,p,0,C,v);if(C.farItem)C.farItem(s,p,v,fh);s.ox=0;leg(s,p,0,C,v);leg(s,p,1,C,v);s.ox=ln*.5;torso(s,p,v,C);if(C.body)C.body(s,p,v)}
 s.ox=ln;s.oy=hb;head(s,p,v);if(v!=="b"&&!(C.hiF&&s.sc>1))face(s,p,C);if(C.hair)C.hair(s,p,v);if(C.acc)C.acc(s,p,v);
 if(v!=="b"){s.ox=ln*.5;s.oy=b;var nh=arm(s,p,1,C,v);if(C.item)C.item(s,p,v,nh)}
 s.ox=0;s.oy=0;if(C.fx)C.fx(s,p,v);
 return s}
/* ---------- utilidades ---------- */
function star(s,x,y,m,t){m=m||"#ffd23c";s.dots([x,y-2,x-1,y-1,x,y-1,x+1,y-1,x-2,y,x-1,y,x,y,x+1,y,x+2,y,x-1,y+1,x+1,y+1],m,t);s.dot(x,y-1,m,4)}
function spark(s,x,y,c){c=c||"#fff7b0";s.dot(x,y,c,4,1);s.dot(x-1,y,c,3,1);s.dot(x+1,y,c,3,1);s.dot(x,y-1,c,3,1);s.dot(x,y+1,c,3,1)}
function puff(s,x,y,r,m){s.ell(x,y,r,r*.8,m||"#dff3ff",sph(x-r*.4,y-r*.4,r*1.2,r,.2),{nol:1})}
function heart(s,x,y,c){c=c||"#ff4f8b";s.dots([x-1,y-1,x+1,y-1,x-2,y,x-1,y,x,y,x+1,y,x+2,y,x-1,y+1,x,y+1,x+1,y+1,x,y+2],c,2);s.dot(x-1,y-1,c,4)}
function dissolve(s,a,seed){for(var i=0;i<s.m.length;i++){if(!s.m[i])continue;var h=((i*2654435761+(seed||0)*97)>>>0)%1000/1000;if(h<a)s.m[i]=undefined}}
/* ===================== PERSONAJES HUMANOS ===================== */
var D={};
/* NOVA — corredora estrella */
D.nova={n:"Nova",pal:{skin:"#ffd9c2",hair:"#36d3ee",c:"#2a62ff",d:"#232c5c",shoe:"#f1eeff",e:"#1f8cff",x:"#ffd23c",w:"#eef3ff"},
 back:function(s,p,v){var w=p.sw||0;if(v==="b"){s.cap(12,13,9+w*.6,22,2.3,"hair",sph(10,14,4,9,.1));s.cap(9+w*.6,22,10+w,27,1.6,"hair",sph(10,22,3,6));s.cap(28,13,31+w*.6,22,2.3,"hair",sph(29,14,4,9,.1));s.cap(31+w*.6,22,30+w,27,1.6,"hair",sph(30,22,3,6));return}
  s.cap(14,10,8+w,18,2.4,"hair",sph(10,11,5,8,.1));s.cap(8+w,18,7+w*1.6,25,1.8,"hair",sph(8,18,4,7));s.cap(7+w*1.6,25,8+w*2,28,1.1,"hair",sph(8,25,3,4))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:22});star(s,12,10,"x");star(s,28,10,"x");return}hairS(s,p,"bang",{nape:22});star(s,14,9,"x")},
 body:function(s,p,v){if(v==="b"){s.rect(17,24,6,1,"w",2);star(s,20,28,"x",2);return}s.dots([22,24,22,25,22,26,22,27,22,28,22,29,22,30],"w",3);s.dots([21,24,23,24],"w",2);star(s,18,28,"x",3)},
 item:function(s,p,v,h){if((p.an==="atk"&&p.f>=2)||p.an==="spc")return;star(s,h[0]+1,h[1]-2,"x")},
 fx:function(s,p,v){if(p.an==="atk"&&p.f>=2){var x=29+(p.f-2)*4;star(s,x,20-(p.f-2),"x");s.dots([x-4,21,x-6,22],"x",3,1)}
  if(p.an==="spc"){for(var i=0;i<4;i++)star(s,10-i*3+(p.f%2),30-i*2-(i%2),"x",i>1?2:3);s.dots([3,26,5,25,7,27],"#8ff0ff",3,1)}}};
/* VOLT — mecánico eléctrico */
D.volt={n:"Volt",pal:{skin:"#c98757",hair:"#ffd23c",c:"#f08a1c",d:"#f08a1c",shoe:"#3a2a33",e:"#3a7bff",g:"#6a4a3a",lens:"#8ff0ff",m:"#b9c3dc",belt:"#4a2f22",t:"#3b4a6b"},
 hair:function(s,p,v){var sp=[[12,9,8,4,15,6],[15,7,13,1,19,6],[19,6,19,1,23,7],[23,7,26,3,26,9],[11,14,6,11,12,11]];
  if(v==="b"){hairB(s,p,{nape:21});s.poly([11,11,9,3,16,8],"hair",sph(14,8,6,6));s.poly([15,8,17,1,22,7],"hair",sph(18,6,6,6));s.poly([21,7,24,1,27,9],"hair",sph(22,6,6,6));s.poly([26,10,31,5,29,13],"hair",sph(27,9,6,6));return}
  for(var i=0;i<sp.length;i++){var q=sp[i];s.poly([q[0],q[1]+1,q[2],q[3],q[4],q[5]+1],"hair",sph(q[2]+2,q[3]+3,6,7))}
  hairS(s,p,"spiky",{nape:21})},
 acc:function(s,p,v){if(v==="b"){s.rect(10,12,20,1,"g",flat(2));return}s.rect(13,11,15,1,"g",flat(2),{clip:function(x,y){return x<19||x>23.5}});s.ell(21.5,10.5,2.3,2,"lens",sph(21,9.8,2.4,2.2));s.ell(26.3,10.8,1.8,1.9,"lens",sph(26,10,2,2));s.dot(21,9,W).dot(26,10,W)},
 body:function(s,p,v){s.rect(15,29,11,1,"belt",1);if(v==="b")return;s.dots([22,24,22,25,22,26,22,27],"c",1);s.dot(24,29,"#ffd23c",3)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="spc")return;
  if(p.an==="atk"){var a=[3.0,-2.95,.2,1.2][p.f%4],ex=x+Math.cos(a)*9,ey=y+Math.sin(a)*9;s.cap(x,y,ex,ey,.9,"m",flat(3));s.ell(ex,ey,2.2,2.2,"m",sph(ex-1,ey-1,2.5,2.5));s.dot(ex+Math.cos(a)*.9,ey+Math.sin(a)*.9,"#2a2140");return}
  if(p.an==="idle"&&p.f>=4){var b2=[1.4,.6,-.2,.6][p.f-4],ex2=x+Math.cos(b2)*8,ey2=y+Math.sin(b2)*8;s.cap(x,y,ex2,ey2,.9,"m",flat(3));s.ell(ex2,ey2,2.2,2.2,"m",sph(ex2-1,ey2-1,2.5,2.5));s.dot(ex2,ey2,"#2a2140");return}
  s.cap(x,y,x+1,y+6,.9,"m",flat(3));s.ell(x+1.2,y+7.4,2.2,2,"m",sph(x,y+6.6,2.5,2.5));s.dot(x+1,y+8,"#2a2140")},
 fx:function(s,p,v){if(p.an==="atk"&&p.f===2){s.dots([32,18,33,17,34,19,35,18,36,19],"#fff36b",3,1);s.dots([31,25,33,26,35,25],"#8ff0ff",3,1)}
  if(p.an==="idle"&&(p.f===5||p.f===7))spark(s,19,4,"#fff36b");
  if(p.an==="spc"){var y=36-Math.min(p.f,2)*2;s.rect(30,y-5,6,5,"t",cyl(32,3,y-5,y));s.rect(32,y-9,2,4,"m",flat(3));s.ell(33,y-10,2,2,"lens",sph(32,y-11,2,2,.3));if(p.f>=2){spark(s,33,y-13,"#fff36b");s.dots([29,y-12,37,y-11,31,y-15,36,y-14],"#8ff0ff",4,1)}}}};
/* KUMO — guardián de la niebla */
D.kumo={n:"Kumo",sleeve:"c",ls:1,pal:{skin:"#fff0e4",hair:"#e6ebff",c:"#14b8a6",d:"#164e63",shoe:"#203a4a",e:"#5fe1d0",sc:"#2ee6c8",mist:"#dff6ff"},
 back:function(s,p,v){var w=p.sw||0;if(v==="b"){s.cap(15,16,14+w,30,3.2,"hair",sph(16,18,6,12));s.cap(25,16,26+w,30,3.2,"hair",sph(24,18,6,12));s.rect(14,17,12,12,"hair",sph(20,16,8,14));return}
  s.cap(13,14,10+w,30,3.6,"hair",sph(12,16,6,14,.05));s.cap(16,25,4+w*2,22+w,1.6,"sc",sph(10,22,8,4,.1));s.cap(4+w*2,22+w,0+w*3,25+w*1.5,1.2,"sc",sph(4,23,5,3))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:24});return}hairS(s,p,"long",{nape:26})},
 body:function(s,p,v){s.ell(20,24.4,5.6,1.8,"sc",cyl(19,6,23,26));s.dots([17,25,19,25,21,25,23,25],"sc",3);if(v!=="b")s.rect(19,27,1,5,"d",1)},
 fx:function(s,p,v){var f=p.f;if(p.an==="idle"){puff(s,12-(f%4)*.5,35,2.6,"mist");puff(s,29+(f%3)*.5,35.5,2.2,"mist")}
  if(p.an==="atk"&&f>=2){for(var i=0;i<4;i++)puff(s,30+i*2+(f-2)*2,22+(i%2)*3-i,2.6-i*.4,"mist")}
  if(p.an==="spc"){dissolve(s,.2+f*.2,f);for(var j=0;j<3;j++)puff(s,14+j*6,26-j*3+f,3,"mist")}}};
/* PIXA — hacker de visor */
D.pixa={n:"Pixa",noBlush:1,pal:{skin:"#f6c9a5",hair:"#ff4fd8",c:"#8b5cf6",d:"#3b2a6e",shoe:"#ff8adf",e:"#2cf5ff",vz:"#2cf5ff",holo:"#2cf5ff",cord:"#f4ecff"},
 back:function(s,p,v){if(v==="b"){s.ell(20,6,4,3.4,"hair",sph(19,5,4,4));return}s.ell(15,6.2,4,3.6,"hair",sph(14,5,4.4,4.2))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:21});s.rect(13,21,14,2,"c",cyl(20,8,21,23));return}hairS(s,p,"swept",{nape:21})},
 acc:function(s,p,v){if(v==="b"){s.rect(11,14,18,2,"d",flat(1));return}
  s.rect(15,14,15,4,"vz",function(x,y){return y<15.5?3:y<16.5?2:1},{clip:function(x,y){return x<29.6}});var sl=(p.f*3)%12;s.dots([16+sl,15,17+sl,15],"#ffffff");s.dots([23,16,24,16,18,16],"#0a4a66")},
 body:function(s,p,v){if(v==="b"){s.ell(20,24,4,1.6,"c",cyl(20,4,23,26,.2));return}s.dots([18,24,18,25,18,26,18,27],"cord",2);s.dots([22,26,23,26],"d",1);s.dot(22,28,"#ff4fd8",3)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="spc")return;s.rect(x-1,y-4,5,4,"holo",function(xx,yy){return yy<y-3?3:2},{nol:1});s.dots([x,y-3,x+2,y-3,x,y-2],"#ffffff")},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){var x=30+(f-2)*3,y=22;s.dots([x,y,x,y+1,x,y+2,x,y+3,x+1,y+1,x+1,y+2,x+2,y+2],"holo",3);s.dot(x+1,y+3,"holo",2)}
  if(p.an==="spc"){s.rect(14,2,14,8,"holo",function(x,y){return y<3?4:2},{nol:1});for(var i=0;i<3;i++)s.rect(16,4+i*2,4+((i+f)%3)*3,1,"#0a3a55");s.dots([28,6,30,5,31,8],"holo",4,1)}}};
/* BRINCO — acróbata callejero (orejas de zorro, yo-yo) */
D.brinco={n:"Brinco",pal:{skin:"#e3a979",hair:"#ff8a3d",c:"#1fc8a0",d:"#2f3f8f",shoe:"#ff3d6e",e:"#5a3a1a",yo:"#ff3d8b",ear:"#ffe2c4",band:"#f5f0ff"},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:20});s.poly([11,10,10,1,17,7],"hair",sph(13,5,5,6));s.poly([23,7,29,1,29,10],"hair",sph(27,5,5,6));return}
  s.poly([12,9,11.5,2,18,6.5],"hair",sph(13,5,5,6));s.poly([20,6.5,24,1.5,26,8.5],"hair",sph(23,4,5,6));s.dots([13,5,14,6,22,4,22,5,23,6],"ear",2);
  hairS(s,p,"spiky",{nape:20})},
 acc:function(s,p,v){if(v==="b")return;s.dots([26,17,27,17,26,18],"band",3)},
 body:function(s,p,v){if(v==="b")return;s.rect(21,23,1,4,"c",1);s.dots([19,30,20,30,21,30,22,30],"d",2)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="atk"&&p.f>=2)return;s.ell(x,y+4,1.8,1.8,"yo",sph(x-.6,y+3.4,2,2));s.dot(x,y+2,"band",3)},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){var x=30+(f-2)*5;s.cap(26,24,x,24-(f-2),.4,"band",3,{nol:1});s.ell(x,24-(f-2),2,2,"yo",sph(x-.6,23,2,2))}
  if(p.an==="spc"&&f===3)s.dots([8,37,11,37,29,37,32,37,6,36,34,36],"#fff7b0",3,1)}};
/* ZAFIRA — coleccionista de chips (corona y monedas) */
D.zafira={n:"Zafira",pal:{skin:"#8d5a3a",hair:"#22307a",c:"#2f6bff",d:"#18245e",shoe:"#ffc93c",e:"#b04dff",au:"#ffc93c",gem:"#ff4fd8",coin:"#ffd23c"},
 back:function(s,p,v){var w=p.sw||0;if(v==="b")return;s.cap(13,15,11+w,29,3.4,"hair",sph(12,17,6,13,.05))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:29});return}hairS(s,p,"part",{nape:28})},
 acc:function(s,p,v){var y=6;if(v==="b"){s.rect(14,y+1,12,2,"au",cyl(20,6,y,y+3));return}
  s.poly([14,y+3,15,y-1,17,y+1,19,y-2,21,y+1,23,y-1,24,y+3],"au",sph(17,y-1,6,4));s.dot(19,y,"gem",3).dot(19,y+1,"gem",2);s.dot(15,y+1,"gem",2).dot(23,y+1,"gem",2)},
 body:function(s,p,v){s.rect(15,30,11,1,"au",3);if(v==="b")return;s.dots([20,24,21,25,22,24],"au",3)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="atk"&&p.f>=2)return;if(p.an==="idle"&&p.f>=3&&p.f<=5){var yy=y-3-[4,6,4][p.f-3];s.ell(x,yy,1.6,p.f===4?.6:1.6,"coin",sph(x-.5,yy-.5,2,2));return}s.ell(x+.5,y-1,1.6,1.6,"coin",sph(x,y-1.5,2,2))},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){for(var i=0;i<3;i++){var x=29+i*3+(f-2)*2,y=20+i*3-(f-2)*2;s.ell(x,y,1.5,1.5,"coin",sph(x-.5,y-.5,2,2))}}
  if(p.an==="spc"){for(var j=0;j<6;j++){var cx=8+j*5,cy=6+((j*7+f*3)%14);s.ell(cx,cy,1.5,f%2?.7:1.5,"coin",sph(cx-.5,cy-.5,2,2))}}}};
/* TURBO — piloto (casco y mochila nitro) */
D.turbo={n:"Turbo",pal:{skin:"#ffe0c8",hair:"#ff2e4d",c:"#ff2e4d",d:"#2b2140",shoe:"#f4f0ff",e:"#ffd36b",vz:"#3ad7ff",st:"#f4f0ff",m:"#9aa6c4",fire:"#ffb02e"},
 back:function(s,p,v){var y=24;if(v==="b"){s.rect(15,23,10,8,"m",cyl(20,5,23,31));s.rect(16,30,3,2,"d",1);s.rect(21,30,3,2,"d",1);if(p.an==="back"){s.ell(17.5,33.5+(p.f%2),1.4,2,"fire",flat(3),{nol:1});s.ell(22.5,33.5+((p.f+1)%2),1.4,2,"fire",flat(3),{nol:1})}return}
  s.rect(10,y-1,6,8,"m",cyl(12,3,y-1,y+7));s.rect(9,y+6,3,2,"d",1);
  if(p.an==="run"||p.an==="spc"){var L=p.an==="spc"?4:2+(p.f%2);s.ell(10-L/2,y+8,L,1.4,"fire",function(x){return x<9-L/2?2:3},{nol:1})}},
 hair:function(s,p,v){if(v==="b"){s.ell(20,13.6,10.6,9.6,"hair",sph(17,9,11,10,.1));s.rect(10,13,21,2,"st",flat(3),{on:1,onm:["hair"]});return}
  s.ell(19.6,13.6,10.6,9.6,"hair",sph(16,9,11,10.5,.1),{clip:function(x,y){return!(x>16&&y>12.5&&y<22)}});s.dots([14,12,13,13,14,13,15,13,14,14,13,15],"#ffd23c",3);s.dots([14,8,15,7,16,7],"hair",4)},
 acc:function(s,p,v){if(v==="b")return;s.rect(16,12,14,2,"vz",function(x,y){return y<13?3:2});s.dots([27,12,28,12],"#ffffff")},
 body:function(s,p,v){s.rect(15,26,11,2,"st",3,{on:1});if(v==="b")return;s.dots([23,24,23,25],"st",2)},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"){for(var i=0;i<4;i++){var x=4+i*3-f,yy=35-(i%2);s.ell(x,yy,1.6+(i===f%4?.6:0),1.2,"fire",function(xx){return xx<x?2:3},{nol:1})}}
  if(p.an==="spc"){puff(s,4,33,2.4,"#c9c2e8");puff(s,8,35,1.8,"#c9c2e8")}}};
/* GLITCHY — ex virus reformado */
D.glitchy={n:"Glitchy",glitch:1,pal:{skin:"#b8f7c6",hair:"#7a3cff",c:"#3b2a6e",d:"#241a45",shoe:"#3dff7a",e:"#3dff7a",horn:"#3dff7a",px:"#ff3db8"},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:21});return}hairS(s,p,"spiky",{nape:21});s.dots([12,14,11,15,12,16],"px",2)},
 acc:function(s,p,v){var hx=v==="b"?[13,27]:[14,24];s.poly([hx[0]-1,9,hx[0]-4,1,hx[0]+2,7],"horn",sph(hx[0]-2,5,3,5,.2));s.poly([hx[1]-1,7,hx[1]+3,0,hx[1]+3,8],"horn",sph(hx[1]+1,4,3,5,.2))},
 body:function(s,p,v){if(v==="b"){s.rect(17,26,6,1,"e",3);return}s.dots([18,26,19,27,20,26,21,27],"e",3);s.dots([16,29,17,29],"px",2)},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){var x=29+(f-2)*3;s.rect(x,18,5,5,"e",function(xx,yy){return(xx+yy)%2<1?3:1},{nol:1});s.dots([x+1,20,x+3,20],"#0d2a1a")}
  if(p.an==="spc")dissolve(s,.15+f*.22,f*3)}};
/* BOMBO — DJ (afro, audífonos gigantes, bocina) */
D.bombo={n:"Bombo",pal:{skin:"#7a4a2e",hair:"#2a1d22",c:"#ffd23c",d:"#2a2a4a",shoe:"#f4f0ff",e:"#5a2a1a",hp:"#ff3db8",band:"#2cf5ff",box:"#3b3f66",spk:"#ff3db8"},
 hair:function(s,p,v){if(v==="b"){s.ell(20,11.6,12,10.4,"hair",sph(16,6,12,11,.1));return}s.ell(18.6,11.4,12.2,10.4,"hair",sph(14.5,6,12,11,.1),{clip:function(x,y){return!(x>16&&y>12.6)}});s.dots([9,8,12,4,17,2,22,3,10,14],"hair",3)},
 acc:function(s,p,v){if(v==="b"){s.cap(9,13,31,13,.9,"band",flat(2));s.ell(9,16,2.6,3.6,"hp",sph(8,15,3,4));s.ell(31,16,2.6,3.6,"hp",sph(30,15,3,4));return}
  s.cap(12,4,24,3,.9,"band",flat(3));s.ell(12.5,13.5,3.2,4.2,"hp",sph(11.5,12,3.6,4.6,.1));s.ell(12.8,13.6,1.6,2.4,"band",flat(2),{nol:1});s.ell(27.6,12.6,1.6,3,"hp",sph(27,11.4,2,3.4))},
 body:function(s,p,v){if(v==="b")return;s.dots([19,26,20,26,21,26,20,27,20,28],"hp",2)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="spc")return;var u=p.an==="atk"&&p.f>=2?-1:0;s.rect(x-3,y-1+u,8,5,"box",cyl(x+1,4,y-1,y+4));s.ell(x-.5,y+1.5+u,1.3,1.3,"spk",flat(2),{nol:1});s.ell(x+2.6,y+1.5+u,1.3,1.3,"spk",flat(2),{nol:1});s.rect(x-1,y-3+u,4,1,"box",1)},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){var r=4+(f-2)*4;for(var a=0;a<18;a++){var t=a/18*Math.PI*2,x=24+Math.cos(t)*r,y=30+Math.sin(t)*r*.6;if(x>0&&x<40)s.dot(x,y,"band",3,1)}}
  if(p.an==="spc"){s.dots([6,6,8,4,32,5,34,8],"hp",3,1);var r2=6+f*4;for(var b=0;b<24;b++){var u=b/24*Math.PI*2;s.dot(20+Math.cos(u)*r2,20+Math.sin(u)*r2*.8,"band",3,1)}}
  if(p.an==="idle"&&p.f%4===0)s.dots([33,6,34,5,35,6],"band",4,1)}};
/* GRAFI — grafitera (gorro, coleta de lado, overol manchado, aerosol) */
D.grafi={n:"Grafi",pal:{skin:"#f3c29b",hair:"#9b5cff",c:"#3d5bd6",d:"#3d5bd6",shoe:"#ff3d6e",e:"#2a9d5a",bn:"#2fd27a",can:"#2cf5ff",pk:"#ff4fd8",yl:"#ffd23c",tee:"#f4f0ff"},
 back:function(s,p,v){var w=p.sw||0;if(v==="b"){s.cap(26,16,30+w,26,2.2,"hair",sph(28,18,4,9));return}s.cap(12,14,7+w,22,2.4,"hair",sph(10,15,5,8));s.cap(7+w,22,6+w*1.5,27,1.6,"hair",sph(7,22,4,6))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:21});s.ell(20,9.8,10.6,6.6,"bn",sph(17,6,11,8,.1),{clip:function(x,y){return y<13}});s.rect(9,11,22,2,"bn",flat(1));return}
  hairS(s,p,"side",{nape:21,noShine:1});s.ell(19.8,9.4,10.6,6.8,"bn",sph(16,6,11,8,.1),{clip:function(x,y){return y<12.4}});s.rect(9,11,21,2,"bn",flat(1),{clip:function(x,y){return x<29.6}});s.ell(13,4,2,2,"bn",sph(12,3,2,2,.2));s.dots([16,7,17,7,22,8],"bn",3)},
 body:function(s,p,v){s.rect(16,23,8,3,"tee",sph(19,22,6,5,.2),{on:1});if(v==="b"){s.dots([17,28,23,29],"pk",2);return}s.dots([16,28,17,29,23,30],"pk",2);s.dots([21,27,24,28],"yl",3);s.dots([17,24,22,24],"c",1)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="spc"&&p.f<2)return;s.rect(x-1,y-4,3,5,"can",cyl(x,2,y-4,y+1));s.rect(x-1,y-5,3,1,"tee",3);s.dot(x+1,y-6,"#2b2140")},
 fx:function(s,p,v){var f=p.f;if(p.an==="idle"&&(f===2||f===3))s.dots([31,26,32,27,31,28],"tee",3,1);
  if(p.an==="atk"&&f>=1){for(var i=0;i<7;i++){var x=29+i*1.4,y=19+((i*5+f*3)%7)-i*.3;s.dot(x,y,i%2?"pk":"yl",3,1)}if(f>=2)s.ell(33,35,4,1.2,"pk",flat(2),{nol:1})}
  if(p.an==="spc"){for(var j=0;j<=f;j++)s.cap(6+j*8,8+(j%2)*4,12+j*8,5+(j%2)*5,1.1,j%2?"yl":"pk",2,{nol:1})}}};
/* DOÑA LUPE — abuela patinadora (chongo con tubos, lentes, rebozo, chancla) */
D.lupe={n:"Doña Lupe",skates:1,pal:{skin:"#e9b58f",hair:"#dcd6ee",c:"#9c7bff",d:"#5a3aa8",shoe:"#f4f0ff",e:"#7a4a2a",rb:"#18c6b8",ro:"#ff7ab8",gl:"#ffc93c",wh:"#ff4fd8",ch:"#2fe07a"},
 back:function(s,p,v){if(v==="b")return;s.ell(12.5,8.8,4.2,3.8,"hair",sph(11.5,7.5,4.5,4.5,.1))},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:21});s.ell(20,7.4,4.6,3.8,"hair",sph(19,6,4.8,4.6,.1));s.rect(16,10,8,1,"ro",2);return}
  hairS(s,p,"part",{nape:21});for(var i=0;i<3;i++){var x=17+i*4;s.ell(x,6.8+(i===1?-.6:0),1.9,1.6,"ro",sph(x-.6,6,2.2,2))}},
 acc:function(s,p,v){if(v==="b")return;s.dots([23,15,24,15,25,15,22,16,26,16,22,17,26,17,23,18,24,18,25,18],"gl",3,1);s.dots([18,15,19,15,17,16,20,16,17,17,20,17,18,18,19,18],"gl",2,1);s.dot(21,16,"gl",2,1)},
 body:function(s,p,v){if(v==="b"){s.ell(20,27,6,3.4,"rb",cyl(20,6,24,30));s.dots([15,29,17,30,19,30,21,30,23,30,25,29],"rb",1);s.dots([16,26,18,26,20,26,22,26,24,26],"#ffd23c",3);return}
  s.poly([14,24,26,24,25,28,20,30,15,28],"rb",cyl(19,6,24,30));s.dots([15,28,17,29,19,30,21,29,23,28],"rb",1);s.dots([16,26,18,27,20,26,22,27,24,26],"#ffd23c",3);s.dots([13,28,13,30,14,31],"rb",1)},
 item:function(s,p,v,h){if(p.an==="atk"&&p.f>=2)return;var x=h[0],y=h[1];s.poly([x-1,y-4,x+2,y-4,x+3,y+2,x,y+2],"ch",sph(x,y-3,4,6));s.dots([x-1,y-1,x+3,y-1],"ch",0);s.dots([x,y-2,x+1,y-2,x+2,y-2],"ch",3)},
 fx:function(s,p,v){var f=p.f;if(p.an==="atk"&&f>=2){var x=27+(f-2)*5,y=17+(f-2);s.poly([x-2,y-2,x+3,y-1,x+3,y+2,x-2,y+1],"ch",sph(x,y-1,4,3));s.dots([x,y-1,x+1,y-1],"ch",4);s.dots([x-5,y,x-7,y+1,x-9,y],"#ffffff",3,1)}
  if(p.an==="spc"){s.rect(31,3,3,7,"#ff3d6e",flat(2));s.rect(31,11,3,2,"#ff3d6e",flat(2));if(f>=1)s.dots([28,4,27,2,36,4,37,2,29,12,36,12],"#fff7b0",3,1)}}};
/* ===================== CUADRÚPEDOS Y FLOTANTES ===================== */
function legsQ(s,p,paw,m,y0){var f=p.f||0,run=p.an==="run",sets=[[13,0],[16,1],[23,1],[26,0]];
 for(var i=0;i<4;i++){var x=sets[i][0],ph=sets[i][1],dx=run?[2,0,-2,0][(f+ph*2)%4]:0,lift=run&&((f+ph*2)%4===1)?1.4:0,b=(i===0||i===2)?-.4:0;
  s.cap(x,y0,x+dx,35-lift,1.3,m,cyl(x,1.5,y0,36,b),{ink:"q"+i});s.ell(x+dx+.4,35.4-lift,1.6,1.1,paw||m,sph(x+dx,34.8-lift,2,1.6,.3),{ink:"q"+i})}}
/* POMEO — gato gris y blanco (basado en el gato de Samuel) */
D.pomeo={n:"Pomeo",quad:1,pal:{fur:"#8d90a3",wh:"#f4f2fa",e:"#b8d84a",nose:"#ff9fb6",in:"#ffb8c9",str:"#6a6d82"},
 draw:function(s,p,v){var b=p.bob,f=p.f,w=p.sw||0,tail=p.an==="idle"?[0,1,2,1,0,-1,-2,-1][f%8]:w;
  if(v==="b"){s.oy=b;s.cap(20,28,20+tail,14,1.8,"fur",sph(19,18,3,8,.1));s.ell(20,29,8.6,6.6,"fur",sph(17,25,9,8,.15));s.ell(16.4,34.4,2.4,1.6,"wh",sph(16,34,3,2,.2));s.ell(23.6,34.4-(p.an==="back"&&f%2?1:0),2.4,1.6,"wh",sph(23,34,3,2,.2));
   s.ell(20,19.6,7.2,6.2,"fur",sph(18,17,8,7,.1));s.poly([13,17,13.5,9,18,14],"fur",sph(15,13,4,5,.1));s.poly([27,17,26.5,9,22,14],"fur",sph(25,13,4,5,.1));s.dots([18,15,19,14,20,14,21,14,22,15],"str",1);return}
  var hy=p.an==="spc"?-2:0;s.oy=b;
  s.cap(11,27,7+tail*.6,20,1.8,"fur",sph(9,22,4,6,.1));s.cap(7+tail*.6,20,8+tail,15,1.6,"fur",sph(8,17,3,4,.1));s.dots([7+tail*.6,19,8+tail*.8,17],"str",1);
  legsQ(s,p,"wh","fur",29);
  s.ell(19.5,28.6,9.2,5.6,"fur",sph(16,25,10,7,.1));s.ell(23,31,5.4,3,"wh",sph(22,29,6,4,.3),{on:1});s.dots([14,25,15,24,17,24,18,25],"str",1);
  s.oy=b+(p.hb||0)+hy;s.ell(27.4,21.4,7,6,"fur",sph(25.6,19,7.5,7,.15));s.poly([21.5,18,22,10.5,26,15.5],"fur",sph(23,14,4,5,.1));s.poly([28.5,15.5,32,10,33.2,18],"fur",sph(31,14,4,5,.1));s.dots([23,14,23,15,31,14,31,15],"in",2);
  s.ell(29.6,24,4,2.8,"wh",sph(29,23,5,4,.4),{on:1});s.dots([24,17,25,16,26,17],"str",1);
  var ey=p.ey;if(ey==="o"){s.dots([26,20,26,21,26,22,31,20,31,21,31,22],"e",2);s.dot(26,20,W).dot(31,20,W);s.dots([27,21,27,22,32,21,32,22],K)}else if(ey==="h")s.dots([25,21,26,20,27,21,30,21,31,20,32,21],K);else s.dots([25,21,26,21,27,21,30,21,31,21,32,21],K);
  s.dot(29,23,"nose",2);s.dots([28,24,29,25,30,24],"#5a3a4a");s.dots([34,23,35,22,34,25,35,25],"#c8c6d8",3,1);
  if(p.an==="atk"&&f>=1){var x=34+f;s.dots([x,16,x+1,17,x+1,18,x+2,19,x+3,16,x+4,17,x+4,18,x+5,19],"#ffffff",3,1)}
  if(p.an==="spc"){heart(s,9,8-f,"#ff4f8b");heart(s,33,6-(f%2),"#ff8fc0")}}};
/* PAPITAS — gatito original que come papas sobre su nube (secreto) */
D.papitas={n:"Papitas",quad:1,pal:{wg:"#f6f2ff",fur:"#fff1dc",or:"#ff9a4d",br:"#7a4a3a",e:"#2a1d3a",nose:"#ff8fb0",in:"#ffb8c9",cl:"#eef4ff",box:"#ff3b5c",fry:"#ffd23c"},
 draw:function(s,p,v){var f=p.f,fl=[0,-1,-1,0][f%4],mun=p.an==="idle"&&(f%4===1||f%4===2),run=p.an==="run";
  s.oy=fl;var cy=33,cl=function(){s.ell(20,cy,11,3.6,"cl",sph(17,31,12,5,.35));s.ell(13,cy-2,4.6,3.6,"cl",sph(12,cy-4,5,4,.4));s.ell(20.5,cy-3,5.4,4.2,"cl",sph(19,cy-6,6,5,.4));s.ell(28,cy-2,4.4,3.4,"cl",sph(27,cy-4,5,4,.4))};
  if(run)s.dots([2,30,4,30,1,33,3,33,5,36],"cl",3,1);
  var wf=[0,-2,-3,-1][f%4]*(run?1.4:1),halo=function(){s.dots([18,5,19,4,20,4,21,4,22,4,23,4,24,5,23,6,22,6,21,6,20,6,19,6],"#ffd23c",3,1);s.dots([20,4,21,4],"#fff7c0",4,1)};
  /* alas de ángel: plumas en capas que aletean */
  var wing=function(sx,dk){var bx=sx<0?15.5:24.5,m=sx,T=[[9.6,10.6+wf,1.7],[11.2,13.6+wf,1.6],[11,17+wf*.6,1.5],[9,20+wf*.3,1.4],[6.4,22.4,1.3]];
   for(var k=0;k<T.length;k++)s.cap(bx+m*2.5,20,bx+m*T[k][0],T[k][1],T[k][2],"wg",sph(bx+m*7,14+wf,9,8,dk-k*.06),{under:1});s.ell(bx+m*3.6,18.6+wf*.3,3.4,2.8,"wg",sph(bx+m*3,17,4,3,dk+.15),{under:1});
   s.dots([bx+m*9,11+wf,bx+m*10.6,14+wf,bx+m*10.4,17.4+wf*.6],"wg",4)};
  if(v==="b"){cl();wing(-1,.1);wing(1,.1);s.ell(20,24,7,6,"fur",sph(18,21,8,7,.2));s.ell(22,22,2.4,2.4,"or",sph(21,21,3,3,.2),{on:1});s.cap(20,28,24+(f%2),24,1.2,"fur",sph(22,25,3,3,.2));
   s.ell(20,15,6.4,5.6,"fur",sph(18,12,7,6,.2));s.ell(17,13,2.6,2.4,"or",sph(16,12,3,3,.2),{on:1});s.poly([14,13,14,6,19,10],"fur",sph(16,9,4,4,.2));s.poly([26,13,26,6,21,10],"or",sph(24,9,4,4,.2));halo();return}
  s.cap(12,27,8,23+(f%2),1.2,"or",sph(10,24,3,3,.2));
  cl();wing(-1,.15);
  s.ell(19.5,24.6,6.6,5.4,"fur",sph(17,22,7,6,.25));s.ell(16,23,2.6,2.2,"or",sph(15,22,3,3,.2),{on:1});s.dots([23,29,24,29,16,29,17,29],"fur",3);
  s.ell(21,15.6,6.6,5.8,"fur",sph(19,13,7,6.5,.25));s.ell(17.4,13.4,2.8,2.6,"or",sph(16,12,3,3,.2),{on:1});s.ell(25.6,13,1.6,1.4,"br",sph(25,12,2,2,.2),{on:1});
  s.poly([15,13.5,15,6.5,20,10.5],"or",sph(16,9,4,4,.2));s.poly([23.5,10.5,27.5,6.5,27.4,14],"fur",sph(26,9,4,4,.2));s.dots([16,10,16,11,26,10,26,11],"in",2);
  if(mun||p.ey==="h")s.dots([20,16,21,15,22,16,24,16,25,15,26,16],K);else{s.dots([21,15,21,16,25,15,25,16],"e");s.dot(21,15,W).dot(25,15,W)}
  s.dot(23,17,"nose",2);s.dots([22,18,23,19,24,18],"#5a3a4a");if(mun)s.dots([23,19,22,19],"#ff7a8a");
  s.dots([29,17,30,16,29,19,30,19],"#c8c6d8",3,1);
  var bx=p.an==="spc"?22:26,by=p.an==="spc"?6:21;s.poly([bx,by+2,bx+5,by+2,bx+4.4,by+7,bx+.6,by+7],"box",sph(bx+1,by+3,4,5,.1));s.dots([bx+1,by+1,bx+2,by,bx+3,by+1,bx+4,by,bx+2,by+1,bx+3,by-1],"fry",3);s.dot(bx+2,by+4,"#ffd23c",3);
  s.ell(bx,by+4,1.4,1.2,"fur",sph(bx-.5,by+3.5,2,2,.3));
  if(mun)s.dots([24,17,24,16],"fry",3);if(p.an!=="spc")halo();
  if(p.an==="atk"&&f>=1){for(var i=0;i<3;i++){var x=31+i*2+f,y=12+i*3-f;s.cap(x,y,x+2,y-1,.5,"fry",3)}}
  if(p.an==="spc"){for(var j=0;j<6;j++){var fx=5+j*6,fy=2+((j*5+f*4)%12);s.cap(fx,fy,fx+1,fy+2,.5,"fry",3)}}}};
/* XOLO — perrito xoloitzcuintle con collar de cempasúchil */
D.xolo={n:"Xolo",quad:1,pal:{fur:"#4a5878",tuft:"#f4efe6",e:"#ffb02e",nose:"#1b1230",fl:"#ff9a1f",lf:"#2fbf6a",in:"#8a6f8f"},
 draw:function(s,p,v){var b=p.bob,f=p.f,w=p.sw||0,tail=p.an==="idle"?[0,2,0,2,0,2,0,2][f%8]:w;
  if(v==="b"){s.oy=b;s.cap(20,27,20+tail,16,1.1,"fur",sph(19,20,2,6,.1));s.ell(20,28.5,7.6,6,"fur",sph(17,25,8,7,.15));s.ell(16.6,34.2,2,1.4,"fur",sph(16,34,3,2,.1));s.ell(23.4,34.2-(f%2),2,1.4,"fur",sph(23,34,3,2,.1));
   s.ell(20,19,6.4,5.4,"fur",sph(18,16,7,6,.15));s.poly([13,17,11,4,18,13],"fur",sph(14,10,4,7,.1));s.poly([27,17,29,4,22,13],"fur",sph(26,10,4,7,.1));s.ell(20,13.6,3,2,"tuft",sph(19,13,3,2,.3));for(var i=0;i<5;i++)s.ell(14+i*3,24,1.5,1.4,"fl",sph(13.5+i*3,23.5,2,2,.3));return}
  s.oy=b;var hy=p.an==="spc"?-3:0;
  s.cap(11,26,7,20+tail,1.1,"fur",sph(9,22,3,5,.1));
  legsQ(s,p,"fur","fur",28);
  s.ell(19,27.6,8.6,4.8,"fur",sph(16,24,9,6,.15));
  s.oy=b+(p.hb||0)+hy;s.ell(27.6,20,5.6,5,"fur",sph(26,18,6,6,.15));s.ell(32,22.4,3.4,2.4,"fur",sph(31,21.5,3.6,3,.2));
  s.poly([22,18,21,5,27,15],"fur",sph(23,11,4,7,.1));s.poly([27.5,15,31,5,31.5,17],"fur",sph(30,10,3,7,.1));s.dots([23,10,23,11,23,12,30,9,30,10,30,11],"in",2);
  s.ell(25,14.6,2.6,1.8,"tuft",sph(24,14,3,2,.3));
  if(p.ey==="h")s.dots([27,19,28,18,29,19],K);else{s.dots([28,18,28,19,29,18,29,19],"e",2);s.dot(28,18,W);s.dot(29,19,K)}
  s.dot(35,21,"nose");s.dots([33,24,34,24],"#2a1d3a");if(p.an==="spc"||p.an==="atk")s.dots([33,24,34,25,35,24],"#ff7a8a");
  for(var j=0;j<4;j++)s.ell(22+j*2.2,25.4-j*.3,1.4,1.3,j%2?"fl":"#ffc21f",sph(21.5+j*2.2,25,2,2,.3));s.dot(21,26,"lf",2);
  if(p.an==="atk"&&f>=1){var r=3+f*3;for(var a=-4;a<=4;a++){var t=a*.22;s.dot(34+Math.cos(t)*r,22+Math.sin(t)*r,"#ffd9a0",3,1)}}
  if(p.an==="spc"){for(var k=0;k<7;k++){var px=4+k*5,py=6+((k*7+f*5)%14);s.dots([px,py,px+1,py,px,py+1],k%2?"fl":"#ffc21f",3,1)}}}};

/* ===================== JEFE SECRETO: BADBUNCIO y sus esbirras ===================== */
D.badbuncio={n:"Badbuncio",socks:1,pants:"skin",ls:1,pal:{skin:"#e6a984",hair:"#2e211c",bd:"#4a3226",c:"#f4f0ff",tee:"#e8303e",sh:"#2a2238",shoe:"#3a2a2a",sock:"#f4f2fa",e:"#7a4a2c",bp:"#2a2632",red:"#e8303e",bow:"#ffc23c",ear:"#7a4e32",earIn:"#f4e8dc",tl:"#4a2e22",mt:"#9aa6c4",p3:"#20c9a6",p4:"#ff8a1f"},
 torso:function(s,p,v){s.ell(20,28.2,6.6,5,"c",cyl(19,7,23,33.4))},
 back:function(s,p,v){var w=Math.sin((p.f||0)*1.4)*1.1+(p.sw||0)*.6;s.cap(14,29,10+w*.3,32.5,2.3,"tl",cyl(12,2.5,28,34,.15));s.cap(10+w*.3,32.5,7+w,36.5,1.9,"tl",cyl(9,2.2,32,37,.1));s.cap(7+w,36.5,5.6+w*1.5,39,1.2,"tl",flat(1));s.cap(10.6+w*.3,32,8+w,35.4,.5,"earIn",flat(2));
  if(v==="b")return;s.ell(13.2,26.2,2.4,1.6,"bow",sph(12.6,25.6,2.6,2,.3));s.ell(13.4,28.6,2.2,1.5,"bow",sph(12.8,28,2.4,1.8,.3));s.ell(14.6,27.3,1,1,"bow",flat(3))},
 hair:function(s,p,v){var cur=[[13,9.6],[16,7.8],[19,7],[22,7.2],[25,8.2],[26.8,9.8],[11.8,13]],sw=(p.sw||0)*.3;
  if(v==="b"){hairB(s,p,{nape:21});for(var j=0;j<cur.length;j++)s.ell(cur[j][0]+.6,cur[j][1],2,1.9,"hair",sph(cur[j][0]-.6,cur[j][1]-.8,2.4,2.4,.12));return}
  hairS(s,p,[22,21,18,14,13,13,12,12,12,12,12,12,13,14,15],{nape:21,noShine:1});for(var i=0;i<cur.length;i++)s.ell(cur[i][0]+(i<3?sw:0),cur[i][1],2,1.9,"hair",sph(cur[i][0]-.8,cur[i][1]-.8,2.4,2.4,.14));
  /* rizos: brillos en "C" para que se lean como chinos */
  if(s.sc>1)return;s.dots([12,9,15,7,18,6,21,6,24,7,26,9],"hair",3);s.dots([13,8,16,6,19,5,22,6],"hair",4);s.dots([14,11,17,9,20,9,23,9,25,10],"hair",0);s.dots([19,11,23,11],"hair",2)},
 acc:function(s,p,v){var tw=p.f===3||p.f===7?.6:0;s.poly([12.6,9.4,13.8-tw*.4,1.8,17.2,7.6],"ear",sph(14,5,3,5,.3));s.poly([13.6,8.4,14.2-tw*.4,4,16.2,7.6],"earIn",flat(2));s.poly([21.4,7,24.6+tw,.8,26.4,7.8],"ear",sph(24,4,3,5,.3));s.poly([22.4,6.8,24.6+tw,3,25.4,7.2],"earIn",flat(2));
  if(v==="b")return;s.ell(24.2,7.4,1.8,1.2,"red",sph(23.6,7,2,1.5,.3));s.ell(27.4,7.8,1.8,1.2,"red",sph(26.8,7.4,2,1.5,.3));s.ell(25.8,7.6,.9,.9,"bow",flat(3));
  if(v==="b"){s.dots([11,20,12,21,28,20,27,21],"bd",2);return}
  if(p.an==="spc"){s.rect(23,20.6,4,1.4,"#ffd23c",flat(3));s.dot(27,21,"#ffd23c",2)}
  if(p.bot){s.dots([23,15,24,15,25,15,23,16,24,16,25,16,23,17,24,17,25,17],"#ff3d4d",3);s.dot(24,16,"#fff3f3");s.dots([26,14,27,15,27,16,28,17,26,18,27,19],"#2cf5ff",3,1);s.dots([25,20,26,21,28,21],"#2cf5ff",4,1)}},
 body:function(s,p,v){s.rect(14,30.4,12,3.4,"sh",cyl(20,6.5,30,34));if(v==="b"){s.rect(14,23,12,9,"bp",cyl(20,6,23,32));s.dots([15,25,18,24,22,26,24,25,16,29,20,30,23,29],"#ff9a4d",3);s.dots([17,27,21,28,25,27],"#2cf5ff",3);s.dots([19,25,24,30],"#ffd23c",3);return}
  s.rect(13.6,27.4,12.8,2.2,"red",flat(2),{on:1});s.rect(13.6,27.2,12.8,.6,"bow",flat(3),{on:1});s.poly([18.6,23,22.4,23,20.5,25.6],"red",flat(2),{on:1});s.rect(14,30.4,12,1,"red",flat(2),{on:1})},
 farItem:function(s,p,v,h){if(p.an==="pose")vee(s,h[0],h[1],1)},
 item:function(s,p,v,h){var x=h[0],y=h[1];if(p.an==="moch"){if(p.f<2){s.rect(x-3,y-4,7,8,"bp",cyl(x,4,y-4,y+4));s.dots([x-2,y-2,x,y-3,x+2,y-1,x-1,y+1,x+2,y+2],"#ff9a4d",3);s.dots([x+1,y,x-2,y+2],"#2cf5ff",3)}return}
  if(p.an==="spc")return;if(p.an==="pose"||p.an==="ko"){vee(s,x,y,1);return}s.cap(x-.6,y+3.5,x+5,y-13.4,.55,"mt",cyl(x+2,.6,y-13,y+3.5,.3));var cx=x+5.3,cy=y-14,sp=(p.f||0)*.8+(p.an==="atk"?p.f*.9:0),cl=["red","bow","p3","p4"];for(var i=0;i<4;i++){var a=sp+i*Math.PI/2,a2=a+.9;s.poly([cx,cy,cx+Math.cos(a)*4.6,cy+Math.sin(a)*4.6,cx+Math.cos(a2)*2.9,cy+Math.sin(a2)*2.9],cl[i],flat(i%2?3:2))}s.ell(cx,cy,.8,.8,"bow",flat(3))},
 fx:function(s,p,v){var f=p.f;
  if(p.an==="atk"&&f===1){s.dots([25,19,27,19,26,18],"#ffd23c",4,1)}
  if(p.an==="atk"&&f>=2){var x=30+(f-2)*3;s.dots([x,14,x+1,16,x+2,18,x+3,20,x+4,18,x+5,16,x+6,14],"#ffd23c",3,1);s.dots([x+1,14,x+5,14,x+3,21],"#ff4fd8",3,1)}
  if(p.an==="moch"&&f>=2){var bx=30+(f-2)*3,by=12+(f-2)*2;s.rect(bx,by,6,7,"bp",cyl(bx+3,3,by,by+7));s.dots([bx+1,by+1,bx+4,by+2,bx+2,by+4,bx+4,by+5],"#ff9a4d",3);s.dots([bx-2,by+3,bx-4,by+4,bx-6,by+6,bx-8,by+8],"#ffffff",3,1)}
  if(p.an==="spc"){s.dots([26,17,28,16,30,15,28,18,30,18],"#2cf5ff",3,1);for(var i=0;i<3;i++){var hx=3+i*6,hy=6+((i*5+f*3)%8);s.dots([hx,hy,hx,hy+1,hx+1,hy+2,hx+2,hy+2,hx+3,hy+1,hx+3,hy],"#c8c0e0",3,1)}}
  if(p.an==="pose"){var r=3+f*2;for(var k=0;k<10;k++){var t=k/10*Math.PI*2;s.dot(20+Math.cos(t)*(r+6),12+Math.sin(t)*(r+2),"#ffd23c",3,1)}if(f>=2)s.dots([12,2,14,1,26,1,28,2],"#ff4fd8",4,1)}
  if(p.an==="ko"&&f%2)s.dots([30,8,31,7,32,8,31,9],"#ff4f8b",3,1)}};
function vee(s,x,y,up){if(up){s.cap(x-.4,y-.6,x-1.2,y-3.4,.55,"skin",cyl(x,1,y-4,y,.3));s.cap(x+.4,y-.6,x+1,y-3.4,.55,"skin",cyl(x,1,y-4,y,.3));return}s.cap(x+.6,y-.4,x+3.2,y-1.6,.55,"skin",cyl(x+2,1.5,y-2,y,.3),{ink:"v"});s.cap(x+.6,y+.4,x+3.2,y+1,.55,"skin",cyl(x+2,1.5,y,y+2,.3),{ink:"v"})}
function potra(n,hair,c,blaze){return{n:n,pal:{skin:"#ffd9c2",hair:hair,c:c,d:"#2a2240",shoe:"#f4f0ff",e:"#7a3cff",in:"#ffb8c9",w:"#f4f0ff"},
 back:function(s,p,v){var w=p.sw||0;if(v==="b"){s.cap(20,29,21+w,34,1.4,"hair",sph(19,30,3,5,.1));s.dot(21+w,35,"hair",3);return}s.cap(13.5,13,12+w*.4,25,2.6,"hair",sph(12,15,5,10,.08));
  s.cap(15,29,11+w,30.5,1.3,"hair",sph(12,29,3,2,.15));s.cap(11+w,30.5,7.5+w*1.6,33,1.1,"hair",sph(9,31,3,2,.15));s.cap(7.5+w*1.6,33,5.5+w*2,35,.8,"hair",3)},
 hair:function(s,p,v){if(v==="b"){hairB(s,p,{nape:24})}else{hairS(s,p,"bang",{nape:24});if(blaze)s.dots([21,9,21,10,22,11,22,12,21,8],"w",3)}
  var ex=v==="b"?[13,27]:[15,24];s.poly([ex[0]-2,9,ex[0]-1,1,ex[0]+2,7],"hair",sph(ex[0]-1,4,3,5,.15));s.poly([ex[1]-1,7,ex[1]+2,0,ex[1]+3,8],"hair",sph(ex[1]+1,3,3,5,.15));s.dots([ex[0]-1,4,ex[0]-1,5,ex[1]+1,3,ex[1]+1,4],"in",2)},
 body:function(s,p,v){if(v==="b")return;s.dots([21,24,21,25,21,26,21,27],"w",3);s.rect(15,30,11,1,"w",3,{on:1})},
 fx:function(s,p,v){if(p.an==="atk"){var f=p.f;s.ell(10-(f%2),35,2.6,1.6,"#c9b8a0",sph(9,34,3,2,.3),{nol:1});s.ell(6-(f%2),34,1.8,1.2,"#c9b8a0",sph(5,33,2,2,.3),{nol:1});if(f>=2){s.rect(30,4,2,4,"#ff3d4d",flat(3));s.rect(30,9,2,2,"#ff3d4d",flat(3))}}}}}
D.potra1=potra("Potra Castaña","#8a4a2a","#ff4fd8",1);D.potra2=potra("Potra Plateada","#b8bccc","#2cf5ff",0);D.potra3=potra("Potra Azabache","#2a2030","#3dff7a",1);

/* ===================== JEFA SECRETA: MIAWHIKINI (la mishi streamer) ===================== */
function note(s,x,y,c){s.dots([x,y,x,y+1,x,y+2,x-1,y+3,x,y+3,x+1,y,x+2,y+1],c||"#ff6fa8",3,1)}
function zz(s,x,y,c){s.dots([x,y,x+1,y,x+2,y,x+1,y+1,x,y+2,x+1,y+2,x+2,y+2],c||"#c8d4ff",3,1)}
D.miagato={n:"Gatita Mia",quad:1,pal:{fur:"#9a98b0",fl:"#f6f4fc",in:"#ffb8c9",e:"#2a1d3a",hs:"#9b6bff",cu:"#2a2230",nose:"#ff8fb0"},
 draw:function(s,p,v){var f=p.f||0,b=[0,0,1,1][f%4],w=p.sw||0,atk=p.an==="atk",hap=p.an==="spc"||p.ey==="h";s.oy=b;
  s.cap(30,31,35+w*.6,26,1.6,"fur",sph(33,27,3,4,.1));s.cap(35+w*.6,26,33.5+w,20,1.5,"fur",sph(34,22,3,4,.1));s.dots([33+w,19,34+w,19],"fl",3);
  s.ell(20.5,28,10.5,8,"fur",sph(17,24,11,9,.22));s.ell(20.5,30,6,5.4,"fl",sph(19,28,6,5,.25),{on:1});
  s.ell(21,16.5,9.6,7.8,"fur",sph(18,13,10,8,.24));s.ell(14,19.5,3,2.4,"fur",sph(13,18,3,3,.2));s.ell(28,19.5,3,2.4,"fur",sph(27,18,3,3,.2));s.ell(21,20.6,4.6,2.6,"fl",sph(20,19.5,5,3,.25),{on:1});
  s.poly([12.5,13,13,3.5,19,9],"fur",sph(15,7,4,5,.15));s.poly([23,9,29,3.5,29.6,13],"fur",sph(27,7,4,5,.15));s.poly([14.2,11,14.6,6,17.4,9.4],"in",3);s.poly([24.6,9.4,27.6,6,27.8,11],"in",3);
  if(hap){s.dots([16,16,17,15,18,16,23,16,24,15,25,16],"e")}else{s.ell(17.4,15.8,1.7,2.1,"e",flat(1));s.ell(24.6,15.8,1.7,2.1,"e",flat(1));s.dots([17,15,24,15],"#ffffff");s.dots([18,17,25,17],"#c9a6ff")}
  s.dot(20.5,18.6,"nose",2);s.dots([19,19.6,20,20.3,21,20.3,22,19.6],"#5a3a4a");if(p.mo==="o"||hap)s.dots([20,20.8,21,20.8],"#ff7a8a");s.dots([14,18.6,15,18.6,26,18.6,27,18.6],"#ff8fb0");
  /* audífonos de streamer con micrófono */
  s.cap(12.6,15,14.6,8,1,"hs",flat(2));s.cap(14.6,8,27.4,8,1,"hs",flat(3));s.cap(27.4,8,29.4,15,1,"hs",flat(2));s.ell(12.2,16,2,2.6,"cu",sph(11,15,2,3,.1));s.ell(29.8,16,2,2.6,"cu",sph(29,15,2,3,.1));s.dots([12,15,29.6,15],"hs",4);
  s.cap(29.4,18,25.6,22.4,.6,"cu",2);s.ell(25,22.6,1.3,1.1,"hs",sph(24.6,22,2,2,.3));
  var py=atk?26:33.4;s.ell(16.6,33.4,2.6,1.8,"fl",sph(16,32.6,3,2,.3));s.ell(24.4,py,2.6,1.8,"fl",sph(24,py-.8,3,2,.3));s.dots([15.6,34,17,34,23.6,py+.6,25,py+.6],"in",2)}};
D.mia={n:"MiaWhikini",ls:1,puff:1,pants:"d",noBlush:1,pal:{skin:"#ffe4e4",hair:"#4a2c22",fl:"#fff1e0",in:"#ffb8c9",c:"#f6c0cc",rf:"#ffe6ec",d:"#2a2230",k:"#2a2230",ag:"#dfe3ee",shoe:"#2a2230",e:"#6a3a4a",mic:"#9b6bff",pan:"#5a5a70",clip:"#ffffff",yarn:"#ff9ac0",sun:"#ffc21f"},
 back:function(s,p,v){var w=p.sw||0;
  if(v==="b"){s.cap(20,30,25+w,24,1.3,"hair",sph(22,26,3,4,.1));s.cap(25+w,24,27+w*1.4,18,1.2,"hair",sph(26,20,3,4,.1));return}
  s.cap(15,29,10+w*.5,28,1.2,"hair",sph(12,28,4,3,.1));s.cap(10+w*.5,28,7+w,23,1.1,"hair",sph(8,25,3,4,.1));s.cap(7+w,23,8.5+w*1.3,18,1,"hair",sph(8,20,3,4,.1));s.dot(8+w*1.3,17,"fl",3);
  s.cap(13.5,14,12.4+w*.4,26,3,"hair",sph(12,16,5,12,.05));s.cap(12.4+w*.4,25,13+w*.7,28.5,1.6,"hair",sph(12,27,3,4,.05));s.dots([12,20,13,24],"hair",3)},
 hair:function(s,p,v){
  if(v==="b"){hairB(s,p,{nape:25});s.ell(20,27,8.4,8,"hair",sph(18,22,9,10,.05),{clip:function(x,y){return y>20}});
   s.poly([11.5,10,12.5,1.5,17,7],"hair",sph(14,5,4,5,.1));s.poly([23,7,27.5,1.5,28.5,10],"hair",sph(26,5,4,5,.1));return}
  hairS(s,p,[24,24,23,15,16,17,17,16,15,16,17,15,15,16,17],{nape:25,noShine:1});s.dots([15,10,16,9,17,9,18,9],"hair",3);s.cap(27.8,12,28.4,26,1.3,"hair",sph(27,16,3,10,.1));
  s.poly([12.5,10,13.5,1.5,18,7],"hair",sph(14,5,4,5,.12));s.poly([22,7,26.5,.5,27.6,9.6],"hair",sph(25,4,4,5,.12));
  s.poly([14,8,14.4,4,16.6,7.2],"fl",3);s.poly([23.6,7,26,3,26.4,8.6],"fl",3);s.dots([15,7,24.6,7.4],"in",2);
  s.dots([17,12.6,18,12,19,11.4],"clip",3)},
 acc:function(s,p,v){if(v==="b")return;
  s.rect(17.6,23.4,6.2,1.1,"k",flat(2));s.dot(21,24.4,"ag",3);
  for(var i=0;i<5;i++)s.ell(15.8+(i%2?.6:0),19.4+i*2.1,1.4,1.25,"hair",sph(15.2,18.6+i*2.1,2,2,.15));s.dot(16,30.2,"k",2);
  var bl=mix(s.hex("skin"),"#ff5c8a",.5);s.dot(16,19,bl).dot(17,19,bl).dot(25,19,bl).dot(26,19,bl).dot(27,19,bl).dot(26,20,bl);s.dots([27,16,17,17],K)},
 body:function(s,p,v){s.poly([14.8,30.4,25.2,30.4,27.4,34,12.6,34],"d",cyl(20,8,30,34));for(var x=13;x<27;x+=2)s.dot(x,34,"d",3);
  s.rect(15.2,28.4,9.8,2.2,"k",cyl(20,5,28,31),{on:1});if(v==="b")return;s.rect(19.6,28.6,2,1.6,"ag",flat(3));
  s.dots([18,23.8,19,24.6,23,23.8,22,24.6],"rf",3);s.dots([21,25,21,26,21,27,20,26,22,26],"ag",3)},
 item:function(s,p,v,h){var x=h[0],y=h[1],a=p.an;
  if(a==="idle"||a==="run"||a==="canta"){s.cap(x,y,x+.4,y+2.6,.6,"k",2);s.ell(x+.5,y-1.4,1.5,1.5,"mic",sph(x,y-2,1.8,1.8,.2));s.dot(x,y-2,"#ffffff");return}
  if(a==="sarten"){var t=p.f%4;s.cap(x,y,x+3,y-1,.6,"k",2);s.ell(x+6,y-1.6,3.2,1.4,"pan",sph(x+5,y-2.4,3.4,2,.1));return}
  if(a==="dibujo"){s.cap(x,y,x+2.4,y-3,.5,"#c8a070",3);s.dot(x+2.8,y-3.6,"mic",3);return}
  if(a==="atk"&&p.f<2){s.ell(x,y-.6,2,2,"yarn",sph(x-.6,y-1.2,2.4,2.4,.2));s.dots([x-1,y-1,x+1,y],"yarn",1)}},
 fx:function(s,p,v){var f=p.f,a=p.an;
  if(a==="idle"&&f%4===1)note(s,30,8-(f%3),"#ff6fa8");
  if(a==="atk"&&f>=2){var bx=30+(f-2)*3,by=20-(f-2);s.ell(bx,by,2.2,2.2,"yarn",sph(bx-.8,by-.8,2.6,2.6,.2));s.dots([bx-1,by-1,bx+1,by,bx,by+1],"yarn",1);s.cap(24,26,bx-2,by+1,.3,"yarn",3,{nol:1})}
  if(a==="canta"){for(var i=0;i<3;i++)note(s,28+i*3+(f%2),14-i*3-(f%2)*2,["#ff6fa8","#ffd23c","#2cf5ff"][i])}
  if(a==="sarten"&&f>=1){var cols=["#ffd23c","#3dff7a","#ff9a4d"];for(var j=0;j<3;j++){var ix=30+j*2,iy=16-f*2+j*2;s.dot(ix,iy,cols[j],3,1);s.dot(ix+1,iy,cols[j],2,1)}}
  if(a==="dibujo"){var d=[[30,10],[31,9],[32,10],[34,10],[35,9],[36,10],[30,11],[36,11],[30,12],[36,12],[31,13],[35,13],[32,14],[33,14],[34,14]];for(var k=0;k<Math.min(d.length,(f+1)*4);k++)s.dot(d[k][0],d[k][1],"#ff6fa8",3,1)}
  if(a==="siesta"){zz(s,29,9-(f%2));zz(s,33,5-(f%2));s.ell(20,36.6,10,2.6,"#eef2ff",sph(18,35,10,3,.35),{nol:1});s.ell(13,35.4,4,2,"#eef2ff",sph(12,34,4,2,.4),{nol:1});s.ell(27,35.4,4,2,"#eef2ff",sph(26,34,4,2,.4),{nol:1})}
  if(a==="ko"){heart(s,31,8-(f%2),"#ff6fa8");if(f%2)heart(s,8,10,"#ffb8c9")}}};
function miaPose(an,f){var q=f%4,b=f%8,p;
 if(an==="run"){p=runP(f);p.ar=[[2.4,2.6],[1.2,1.8+(p.bob>0?.6:0)]];p.ey="c";p.mo="s";return p}
 if(an==="back")return backP(f);
 if(an==="atk")return pose({an:"atk",f:q,ar:[[2.4,2.6],[[-3,2],[-4,1],[6,1.5],[5,2]][q]],lean:[0,-1,1,1][q],ey:"c",mo:q>=2?"g":"s"});
 if(an==="canta")return pose({an:"canta",f:q,ar:[[-5,-3],[1.2,1.2]],ey:"c",mo:q%2?"g":"o",bob:q%2?-1:0,sw:q%2?1:-1});
 if(an==="sarten")return pose({an:"sarten",f:q,ar:[[2.4,2.6],[[3,2],[4,1],[5,-2],[4,0]][q]],ey:"c",mo:"g"});
 if(an==="dibujo")return pose({an:"dibujo",f:q,ar:[[2.4,2.6],[[5,-1],[6,-3],[6,-2],[5,-3]][q]],ey:"c",mo:"s"});
 if(an==="siesta")return pose({an:"siesta",f:q,ar:[[1.6,3],[.6,3]],ey:"c",mo:"o",bob:q<2?0:1,hb:1});
 if(an==="ko")return pose({an:"ko",f:q,ar:[[2.4,2.6],[[7,-5],[7,-6]][q%2]],ey:"h",mo:"g",bob:q%2});
 p=idleP(f);p.ar=[[2.4,2.6],[1.2,1.6]];p.ey="c";p.mo="s";p.sw=[0,1,1,0,0,-1,-1,0][b];return p}
/* ---------- animaciones por personaje ---------- */
function special(id,f){f%=4;
 switch(id){
  case"nova":return pose({an:"spc",f:f,lean:2,bob:-1,lg:[[-4,1],[3,0]],ar:[[-4,1],[-3,2]],mo:"g",ey:"f",sw:-2});
  case"volt":return pose({an:"spc",f:f,bob:f<2?1:0,ar:[[-1,4],[4,2+(f<2?1:-1)]],mo:"g",ey:f>=2?"h":"f"});
  case"kumo":return pose({an:"spc",f:f,bob:-Math.floor(f/2),ar:[[-2,2],[3,0]],ey:"c",mo:"s"});
  case"pixa":return pose({an:"spc",f:f,ar:[[-5,-6],[6,-6]],mo:"g",ey:"v"});
  case"brinco":return pose({an:"spc",f:f,bob:[2,-3,-2,1][f],lg:f===1||f===2?[[-2,4],[2,4]]:[[-2,0],[2,0]],ar:f===1||f===2?[[-5,-5],[6,-5]]:[[-2,3],[3,3]],mo:f===3?"g":"o",ey:f===3?"h":"f"});
  case"zafira":return pose({an:"spc",f:f,ar:[[-5,-6],[6,-6]],mo:"g",ey:"h",bob:f%2?-1:0});
  case"turbo":return pose({an:"spc",f:f,lean:-1,bob:1,lg:[[-3,0],[4,0]],ar:[[1,2],[4,1]],ey:"f",mo:"t",sw:-2});
  case"glitchy":return pose({an:"spc",f:f,ar:[[-2,2],[4,-2]],ey:"f",mo:"t"});
  case"bombo":return pose({an:"spc",f:f,ar:[[-5,-6],[6,-6]],mo:"g",ey:"h",bob:f%2});
  case"grafi":var g=[[6,-5],[7,-3],[7,0],[6,3]][f];return pose({an:"spc",f:f,ar:[[-1,4],g],mo:"g",ey:"f"});
  case"lupe":return pose({an:"spc",f:f,ar:[[-2,3],[6,-6]],mo:"g",ey:"f",bob:f===1?-1:0})}
 return pose({an:"spc",f:f,ey:"h",mo:"g"})}
function bossPose(an,f){var p,q=f%4,b=f%8,H=[1,2];
 if(an==="run"){p=runP(f);p.ar=[[2.4,2.6+(p.bob>0?.6:0)],[1,2+(p.bob>0?.6:0)]];p.mo="s";return p}
 if(an==="back")return backP(f);
 if(an==="atk")return pose({an:"atk",f:q,ar:[[2.4,2.6],[[-1,2],[-3,1],[5,0],[4,2]][q]],lean:[0,-1,1,1][q],mo:q>=2?"g":"s",ey:q>=2?"f":"o"});
 if(an==="moch")return pose({an:"moch",f:q,ar:[[2.4,2.6],[[-3,3],[2,3],[6,-1],[5,2]][q]],lean:[0,-1,1,1][q],mo:q===2?"g":"s",ey:q===1?"f":"o"});
 if(an==="spc")return pose({an:"spc",f:q,ar:[[2.4,2.6],[1.4,3]],ey:"c",mo:"n",bob:q%2});
 if(an==="pose")return pose({an:"pose",f:q,ar:[[-6,-6],[7,-6]],ey:"f",mo:"g",bob:q%2?-1:0});
 if(an==="ko")return pose({an:"ko",f:q,ar:[[2.4,2.6],[7,-5]],ey:"h",mo:"g",bob:q%2});
 p=idleP(f);p.ar=[[2.4,2.6],[1,2+(b<4?0:-.4)]];p.mo="s";return p}
function getPose(id,an,f){var C=D[id],p;if(id==="badbuncio")return bossPose(an,f);if(id==="mia")return miaPose(an,f);
 if(C.quad){if(an==="run"){f%=4;return pose({an:"run",f:f,bob:[0,-1,0,-1][f],hb:[0,0,1,0][f],sw:[-2,-1,-2,-3][f]})}
  if(an==="back"){f%=4;return pose({an:"back",f:f,bob:[0,-1,0,-1][f],sw:[0,-1,0,1][f]})}
  if(an==="atk"){f%=4;return pose({an:"atk",f:f,ey:f>=1?"o":"h",hb:f===1?-1:0})}
  if(an==="spc")return pose({an:"spc",f:f%4,ey:"h",bob:f%2});
  p=idleP(f);if(id==="pomeo"&&(f%8>=4))p.ey="h";return p}
 if(an==="run"){if(id==="lupe"){f%=4;var P=pose({an:"run",f:f,bob:[0,-1,0,-1][f],lean:1,ar:[[2,2.5],[3.5,1.5]],mo:"g",ey:"h",sw:-1.5});P.lg=f<2?[[-3,f===0?1:0],[2,0]]:[[2,0],[-3,f===2?1:0]];return P}
  p=runP(f);if(/potra/.test(id))p.ey="f";if(id==="badbuncio"){p.ar=[[2,-1.6+(p.bob>0?.6:0)],[-1.4,-2+(p.bob>0?.6:0)]];p.mo="s"}if(id==="kumo")p.ey="c";if(id==="pixa")p.ey="v";return p}
 if(an==="back")return backP(f);
 if(an==="atk"&&/potra/.test(id)){p=pose({an:"atk",f:f%4,bob:f%2,lg:[[-1,0],[2,f%2?2:0]],lean:-1,ey:"f",mo:"t"});return p}
 if(an==="spc"&&id==="badbuncio"){f%=4;return pose({an:"spc",f:f,ar:[[2,-1.6],[-2.6,-5]],ey:"h",mo:"o",bob:f%2})}
 if(an==="atk"){p=atkP(f);f%=4;if(id==="volt")p.ar[1]=[[-3,2],[-4,0],[5,-1],[4,1]][f];if(id==="lupe")p.ar[1]=[[-3,1],[-5,-1],[6,-3],[5,0]][f];if(id==="kumo"){p.ar[1]=[[-1,2],[-2,1],[6,-1],[6,0]][f];p.ey="c"}if(id==="turbo"){p.lean=2;p.lg=[[-3,0],[3,0]];p.ar=[[-3,2],[-2,2]];p.bob=1}if(id==="pixa")p.ey="v";if(id==="bombo")p.ar[1]=[[3,1],[4,0],[5,-1],[4,0]][f];if(id==="glitchy")p.ar[1]=[[2,0],[3,-2],[6,-3],[5,0]][f];return p}
 if(an==="spc")return special(id,f);
 p=idleP(f);f%=8;
 if(id==="volt"&&f>=4){p.ar[1]=[1.2,3.2];p.mo="g"}if(id==="lupe")p.ey="h";if(id==="nova"&&f>=4){p.ar[1]=[2.4,1.6];p.mo="g"}if(id==="kumo")p.ey="c";if(id==="pixa"){p.ey="v";p.ar[1]=[2,1]}
 if(id==="bombo"){p.hb=[0,1,0,1,0,1,0,1][f];p.ey="h";p.mo="w"}if(id==="zafira"&&f>=3&&f<=5){p.ar[1]=[6,1];p.mo="w"}if(id==="grafi"&&(f===2||f===3))p.ar[1]=[3,[-1,1][f-2]];if(id==="brinco")p.bob=[0,-1,0,-1,0,-1,0,-1][f];
 return p}
function glitchCanvas(cv,f){var c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;var g=c.getContext("2d");g.drawImage(cv,0,0);if(f%8!==3)return c;var y=24+(f*5)%8,h=2;g.clearRect(0,y,c.width,h);g.drawImage(cv,0,y,c.width,h,1,y,c.width,h);return c}
function frame(id,an,f,v){if(typeof RIG!=="undefined"&&RIG.has(id)&&!(v&&v!=="s"&&an!=="back"))return RIG.frame(id,v==="b"?"back":an,f,(typeof N!=="undefined"&&N.RIGSW)||0);var C=D[id];v=v||(an==="back"?"b":"s");var p=getPose(id,an,f),s;
 if(C.quad){s=new S(W0,H0,C.pal);C.draw.call(C,s,p,v)}else s=hum(C,p,v);
 var cv=s.render();if(C.glitch&&an==="idle")cv=glitchCanvas(cv,f);return cv}

/* ===== Kevin (Badbuncio) · detalle fino a resolución nativa: cejas, ojos con esclerótica e iris, nariz, rubor,
   bigote, sonrisa con dientes, textura de barba estable y rizos en "C" sobre el pelo. Sin bloques gruesos. ===== */
D.badbuncio.hiF=1;
D.badbuncio.hd=function(cv,p,k){var g=cv.getContext("2d"),W=cv.width,H=cv.height,ln=p.lean||0,hb=(p.bob||0)+(p.hb||0),cx=Math.round((20.2+ln)*k),cy=Math.round((15.4+hb)*k);
 var id=g.getImageData(0,0,W,H),d=id.data;function at(x,y){x=cx+x;y=cy+y;if(x<0||y<0||x>=W||y>=H)return null;var i=(y*W+x)*4;return d[i+3]?[d[i],d[i+1],d[i+2]]:null}
 function P(x,y,c){x=cx+x;y=cy+y;if(x<0||y<0||x>=W||y>=H)return;var i=(y*W+x)*4;if(!d[i+3])return;var n=parseInt(c.slice(1),16);d[i]=n>>16&255;d[i+1]=n>>8&255;d[i+2]=n&255}
 function row(y,x0,x1,c){for(var x=x0;x<=x1;x++)P(x,y,c)}
 function isHair(c){return c&&c[0]<120&&c[1]<95&&c[2]<85&&c[0]>=c[2]-6&&c[0]+c[1]+c[2]<260}
 /* rizos: textura de "C" con luz arriba y sombra abajo, solo sobre píxeles de pelo */
 for(var yy=-40;yy<-9;yy+=4)for(var xx=-32;xx<30;xx+=5){var ox=xx+((yy/4)&1?2:0);if(yy>-14&&ox>-12&&ox<16)continue;
  var ok=true;for(var a=-1;a<=4;a++)for(var b=-1;b<=3;b++)if(!isHair(at(ox+a,yy+b)))ok=false;if(!ok)continue;
  P(ox+1,yy,"#6e5040");P(ox+2,yy,"#7a5a48");P(ox,yy+1,"#5a3e30");P(ox+3,yy+1,"#5a3e30");P(ox,yy+2,"#4a3226");P(ox+1,yy+3,"#1a110d");P(ox+2,yy+3,"#1a110d")}
  if(p.bot)return(g.putImageData(id,0,0),cv);
 cy+=Math.round(1.6*k);
 /* cejas gruesas con arco */
 var ang=p.mo==="o"?-1:0;row(-12+ang,6,10,"#1e140f");row(-11+ang,4,12,"#2a1c14");P(3,-10+ang,"#2a1c14");row(-11+ang,-10,-6,"#2a1c14");row(-12+ang,-9,-7,"#1e140f");
 /* ojos grandes: párpado, esclerótica, iris de dos tonos, pupila y brillo */
 var blink=p.ey==="c"||p.ey==="h";
 if(blink){row(-6,5,11,"#2a1c14");row(-5,6,10,"#2a1c14");row(-6,-10,-6,"#2a1c14")}
 else{row(-9,4,11,"#1e140f");P(12,-10,"#1e140f");P(12,-9,"#1e140f");
  row(-8,5,11,"#f4f0ff");row(-8,7,10,"#3a2216");row(-7,5,11,"#f4f0ff");P(7,-7,"#6a4028");row(-7,8,9,"#120a08");P(10,-7,"#6a4028");row(-6,5,11,"#e6e0f0");P(7,-6,"#8a5a34");row(-6,8,9,"#2a1810");P(10,-6,"#8a5a34");P(8,-8,"#ffffff");P(9,-7,"#ffffff");row(-5,5,11,"#c27a5e");
  row(-9,-10,-6,"#1e140f");row(-8,-9,-6,"#f4f0ff");row(-8,-8,-7,"#3a2216");row(-7,-9,-6,"#e6e0f0");P(-8,-7,"#120a08");P(-7,-7,"#8a5a34");P(-8,-8,"#ffffff");row(-6,-9,-6,"#c27a5e")}
 /* nariz y rubor */
 P(14,-3,"#f2c09c");P(14,-2,"#c4785a");P(15,-1,"#c4785a");P(15,0,"#a85e48");P(14,1,"#a85e48");P(13,1,"#d68e70");
 row(-1,2,5,"#ec9488");row(0,3,4,"#ec9488");row(-1,-12,-10,"#ec9488");
/* bigote */

 /* boca: sonrisa con dientes; abierta para gritos */
 if(p.mo==="o"||p.mo==="g"){row(6,7,14,"#f4f0ff");row(7,7,14,"#3a0e18");row(8,8,13,"#3a0e18");row(9,9,12,"#e0607a");row(8,10,11,"#e0607a");row(10,9,12,"#c06070")}
 else{P(6,5,"#4a1420");P(15,5,"#4a1420");row(6,7,14,"#f4f0ff");P(7,6,"#4a1420");P(14,6,"#4a1420");row(7,8,13,"#5a1e2a");row(8,9,12,"#d0707a")}
 g.putImageData(id,0,0);return cv};
function bossF(id,an,f,v,bot,sw){if(typeof RIG!=="undefined"&&RIG.has(id))return RIG.frame(id,an,f,sw||0,bot);var C=D[id];v=v||(an==="back"?"b":"s");var s=new S(100,100,C.pal);s.sc=2.5;var p=getPose(id,an,f);p.bot=bot;if(C.quad)C.draw.call(C,s,p,v);else hum(C,p,v,s);var cv=s.render({rim:bot?"#ff4fd8":"#6ff5ff"});if(C.hd&&v!=="b")C.hd(cv,p,s.sc);return bot?rgbSplit(cv,f):cv}
function rgbSplit(cv,f){var c=document.createElement("canvas");c.width=cv.width+2;c.height=cv.height;var g=c.getContext("2d");[["#2cf5ff",0],["#ff3db8",2]].forEach(function(q){var t=PX.flash(cv,q[0]);g.globalAlpha=.55;g.drawImage(t,q[1],0)});g.globalAlpha=1;g.drawImage(cv,1,0);if(f%3===1){var y=18+(f*5)%24;g.clearRect(0,y,c.width,2);g.drawImage(cv,0,y,cv.width,2,3,y,cv.width,2)}return c}
var ORDER=["nova","volt","kumo","pixa","brinco","zafira","turbo","glitchy","bombo","grafi","lupe","xolo","pomeo","papitas"];
return{D:D,ORDER:ORDER,frame:frame,bossF:bossF,getPose:getPose,hum:hum,pose:pose,star:star,heart:heart,spark:spark,puff:puff}})();
