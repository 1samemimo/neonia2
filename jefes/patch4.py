p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
def block(start,end,new):
    global s
    a=s.index(start);b=s.index(end,a);s=s[:a]+new+s[b:]
# ---------- transformación por fase + accesorios animados
block('/* ---------- cambio visible por fase','/* ---------- arena con tema',r'''/* ---------- cambio visible por fase: el jefe se REDIBUJA en su mismo lienzo nativo (2x) con otra paleta y piezas nuevas.
   u = lo que va detrás del cuerpo, o = lo que va encima. Se cocinan de a uno durante la pelea para no dar tirones. ---------- */
function brow(s,x1,y1,x2,y2,c){s.cap(x1,y1,x2,y2,.9,c||K,2,{nol:1})}
function flames(s,x0,x1,y,h,f,n){for(var i=0;i<n;i++){var x=x0+(x1-x0)*(i+.5)/n,k=h*(.7+.3*Math.sin(f*1.7+i*2.1)),w=(x1-x0)/n*.62;s.poly([x-w,y,x+(f%2?1:-1),y-k,x+w,y],"#ff5a1f",sph(x-1,y-k*.4,w+1,k,.3));s.poly([x-w*.5,y,x,y-k*.55,x+w*.5,y],"#ffd23c",flat(4),{nol:1})}}
function cone(s,x,y,h,c){s.poly([x-h*.42,y,x,y-h,x+h*.42,y],c||"#ff7a1f",sph(x-1,y-h*.6,h*.5,h*.8,.2));s.rect(x-h,y-h*.55,h*2,h*.16,"#f4f0ff",flat(3),{on:1,onm:[c||"#ff7a1f"]})}
function teeth(s,x0,x1,y,n,h,c){for(var i=0;i<n;i++){var w=(x1-x0)/n,x=x0+i*w;s.poly([x,y,x+w/2,y+h,x+w,y],c||"#f4f0ff",flat(3),{nol:1})}}
var VAR={
 bache:{p2:{as:"#5a4a42"},p3:{as:"#4a2426",m:"#ff5a1f",y:"#ff3d4d",cn:"#c8301a"},
  u:function(s,f,ph){cone(s,13,37,16);cone(s,51,37,16)},
  o:function(s,f,st,ph){if(ph===2){s.rect(5,52,54,6,"#f4f0ff",cyl(30,28,52,58));for(var i=0;i<7;i++)s.poly([5+i*8,58,9+i*8,52,13+i*8,52,9+i*8,58],"#ff7a1f",flat(2),{on:1,nol:1});s.ell(12,50,2.4,2.4,f%2?"#ffd23c":"#8a5a1a",flat(f%2?4:1));s.ell(52,50,2.4,2.4,f%2?"#8a5a1a":"#ffd23c",flat(f%2?1:4));brow(s,17,29,26,32);brow(s,47,29,38,32)}
   else{s.ell(32,47,10,3.4,"#ffd23c",flat(3),{on:1,nol:1});[[10,44,17,48,15,53],[54,44,47,48,50,53],[20,52,24,56,31,55],[44,52,40,56,35,55]].forEach(function(q){s.cap(q[0],q[1],q[2],q[3],.7,"#ffb02e",flat(4),{on:1,nol:1});s.cap(q[2],q[3],q[4],q[5],.7,"#ff5a1f",flat(3),{on:1,nol:1})});brow(s,16,28,27,33,"#2a0a10");brow(s,48,28,37,33,"#2a0a10");flames(s,24,40,10,9,f,3)}}},
 pinatota:{p2:{c:"#d8307a",a:"#8a7a72",v:"#6a5a72"},p3:{c:"#2a1244",a:"#ff3d4d",b:"#b13dff",g:"#ff4fd8",o:"#ff3d4d",v:"#2cf5ff",r:"#b13dff"},
  o:function(s,f,st,ph){if(ph===2){s.rect(21,22,12,3,"#e8dcc0",flat(3));s.rect(25,18,3,11,"#e8dcc0",flat(3));s.rect(37,38,10,3,"#e8dcc0",flat(3));s.poly([24,39,41,38,38,49,31,52,26,48],K,flat(1));[[28,43,"#ffd23c"],[33,45,"#2cf5ff"],[37,42,"#3dff7a"],[31,49,"#ff8a1f"]].forEach(function(q){s.ell(q[0],q[1]+f%2,2,2,q[2],sph(q[0]-1,q[1]-1,2,2,.3))})}
   else{s.poly([23,24,30,20,41,24,43,34,38,43,27,43,21,34],"#0a0616",flat(0));for(var j=0;j<8;j++){var w=8+((j*5+f*3)%7);s.rect(32-w/2+((j+f)%3-1),24+j*2.2,w,1.3,j%2?"#2cf5ff":"#ff4fd8",flat(j%3?3:4),{nol:1})}s.ell(27,29,2.6,2.6,"#fff3a8",flat(4),{nol:1});s.ell(37,29,2.6,2.6,"#fff3a8",flat(4),{nol:1});s.rect(26.5,28,1,3,K,0,{nol:1});s.rect(36.5,28,1,3,K,0,{nol:1});s.cap(23,24,18,17,.6,"#fff3a8",flat(4),{on:1,nol:1});s.cap(43,34,49,40,.6,"#fff3a8",flat(4),{on:1,nol:1})}}},
 antenon:{p2:{r:"#ffd23c"},p3:{m:"#8a4a6a",d:"#4a1a34",w:"#ffb8c0",r:"#ff3d4d"},
  u:function(s,f,ph){[-1,1].forEach(function(d){s.cap(32,34,32+d*22,27,1.4,"#5a6280",2);s.ell(32+d*24,24,6.5,4,"#e8eef8",sph(30+d*24,22,7,5,.2));s.ell(32+d*24,24.6,4.4,2.3,"#7f8bb0",flat(1));s.cap(32+d*24,24,32+d*24,19,.6,"#5a6280",2);s.ell(32+d*24,18.6,1.4,1.4,(f+(d>0))%2?"#ff3d4d":"#2cf5ff",flat(4))})},
  o:function(s,f,st,ph){if(ph===2){s.dots([24,47,25,48,26,47,27,48],"#ffd23c",3)}else{s.ell(32,14.5,8,4,"#f4f0ff",sph(30,12,9,5,.3),{nol:1});s.ell(32+(f%2?1:-1),14.8,3.6,3,"#ff3d4d",flat(3),{nol:1});s.rect(31.5+(f%2?1:-1),12.6,1,4.4,K,0,{nol:1});brow(s,18,8,29,11,"#4a1a34");brow(s,46,8,35,11,"#4a1a34");s.rect(26,35,12,3,"#ff3d4d",flat(f%2?4:2));s.poly([22,44,25,50,28,44,31,50,34,44,37,50,40,44],"#ff8a1f",flat(3))}}},
 tren:{p2:{t:"#1690a8",y:"#ff9a1f"},p3:{t:"#b8283a",w:"#ffd8b0",y:"#ff3d4d",g:"#1a0a18"},
  u:function(s,f,ph){if(ph===3)flames(s,12,52,15,12,f,5)},
  o:function(s,f,st,ph){var c=ph===3?"#fff36b":"#ff3d4d";s.poly([18,20,29,25,28,29,19,28],c,flat(4),{nol:1});s.poly([46,20,35,25,36,29,45,28],c,flat(4),{nol:1});s.dots([24,26,40,26],K);
   s.rect(14,45.5,36,8.5,K,flat(0));teeth(s,15,49,45.5,8,4.4,ph===3?"#ffe8c0":"#f4f0ff");for(var i=0;i<8;i++)s.poly([15+i*4.25,54,17.1+i*4.25,50,19.2+i*4.25,54],ph===3?"#ffe8c0":"#f4f0ff",flat(2),{nol:1});
   if(ph===3){s.cap(12,32,20,36,.6,"#ffb02e",flat(4),{on:1,nol:1});s.cap(20,36,17,41,.6,"#ffb02e",flat(4),{on:1,nol:1});s.cap(52,31,46,36,.6,"#ffb02e",flat(4),{on:1,nol:1})}}},
 virus:{p2:{c:"#c8287a",p:"#7a1aa8"},p3:{c:"#1a0e34",p:"#1fb86a",y:"#ff3d4d",g:"#ff3d4d"},
  u:function(s,f,ph){for(var i=0;i<8;i++){var a=i/8*TAU+f*.1,r=ph===3?25:23;s.poly([32+Math.cos(a-.16)*15,37+Math.sin(a-.16)*14,32+Math.cos(a)*r,37+Math.sin(a)*r*.9,32+Math.cos(a+.16)*15,37+Math.sin(a+.16)*14],ph===3?"#3dff7a":"#ff3db8",sph(28,30,22,22,.1))}},
  o:function(s,f,st,ph){s.ell(32,43.5,11,4.6,K,flat(0));teeth(s,22,42,40.5,7,3.4);brow(s,20,28,29,31.5);brow(s,44,28,35,31.5);
   if(ph===3){for(var j=0;j<5;j++)s.rect(19+((j*7+f*3)%12),24+j*5,6+j%3*2,1,"#3dff7a",flat(3),{on:1,nol:1});[[25,33,3.2],[39,33,3.2],[32,26,2.4]].forEach(function(q){s.ell(q[0],q[1],q[2],q[2],"#ff3d4d",flat(3));s.rect(q[0]-.5,q[1]-q[2]+.6,1,q[2]*2-1.2,"#fff3a8",4,{nol:1})})}}},
 rueda:{p2:{y:"#ff8a1f",m:"#a89ac8"},p3:{y:"#ff3d4d",m:"#6a4a7a",h:"#ffd23c"},
  u:function(s,f,ph){var n=ph===3?12:0;for(var i=0;i<n;i++){var a=i/n*TAU+f*.2;s.poly([32+Math.cos(a-.12)*22,28+Math.sin(a-.12)*22,32+Math.cos(a)*28,28+Math.sin(a)*27.5,32+Math.cos(a+.12)*22,28+Math.sin(a+.12)*22],"#ff3d4d",flat(3))}},
  o:function(s,f,st,ph){s.ell(32,28,ph===3?11:9.5,ph===3?11:9.5,ph===3?"#ff3d4d":"#ff8a1f",sph(28,24,11,11,.2));s.ell(28,26.5,2.6,2.8,"#ffffff",flat(4));s.ell(36,26.5,2.6,2.8,"#ffffff",flat(4));s.dots([28,27,36,27],K);brow(s,24.5,22,30.5,25);brow(s,39.5,22,33.5,25);s.ell(32,33,5.6,ph===3?3.4:2.4,K,flat(0),{nol:1});teeth(s,27.5,36.5,31.2,4,2);
   s.cap(18,48,22,52,.8,"#ffd23c",flat(4),{on:1,nol:1});if(ph===3){s.cap(46,50,41,46,.8,"#ffd23c",flat(4),{on:1,nol:1});s.rect(6,58,12,3,"#ff8a1f",flat(3));s.rect(46,58,12,3,"#ff8a1f",flat(3))}}},
 catrina:{p2:{v:"#c8481f",p:"#ffd23c",c:"#ffd23c"},p3:{v:"#3a0f3a",p:"#ff8a1f",k:"#5a0f2a",c:"#ff3d4d"},
  u:function(s,f,ph){if(ph===3)for(var i=0;i<11;i++){var a=Math.PI+(i/10)*Math.PI,r=30+(i+f)%2*2;s.poly([32+Math.cos(a-.09)*14,20+Math.sin(a-.09)*14,32+Math.cos(a)*r,24+Math.sin(a)*24,32+Math.cos(a+.09)*14,20+Math.sin(a+.09)*14],i%2?"#ffd23c":"#ff8a1f",flat(3))}},
  o:function(s,f,st,ph){for(var j=0;j<7;j++){var x=14+j*6,y=11-Math.sin(j/6*Math.PI)*8;s.ell(x,y,3.4,3.2,j%2?"#ffb02e":"#ff7a1f",sph(x-1,y-1,3,3,.2));s.dot(x,y,"#fff3a8",4)}
   if(ph===2){for(var i=0;i<4;i++)s.ell(22+i*6.6,55-(i%2)*4,2.2,2,"#ffd23c",flat(3),{on:1,nol:1})}else{flames(s,16,48,63,16,f,6);s.ell(29,22,2.8,3,"#ff8a1f",flat(4),{nol:1});s.ell(35,22,2.8,3,"#ff8a1f",flat(4),{nol:1});s.dots([29,22,35,22],"#fff3a8")}}},
 enmascarado:{p2:{c:"#7a1f8a",m:"#a8acc4"},p3:{c:"#c81f3a",t:"#1a1a2a",g:"#ff3d4d"},
  u:function(s,f,ph){if(ph===3){s.poly([20,12,32,3,44,12,49,34,44,40,40,30,24,30,20,40,15,34],"#1f1830",sph(26,12,16,18,.2));for(var i=0;i<4;i++)s.cap(17+i*10,30,15+i*11+(f%2),42,1.6,"#1f1830",1)}},
  o:function(s,f,st,ph){if(ph===2){s.poly([33,6,41,11,41,18,35,20,37,14],"#e0b080",flat(2));s.cap(34,8,38,18,.5,K,0,{nol:1});s.ell(36.5,15.5,2,1.6,"#ffffff",flat(4));s.dot(37,15,K);brow(s,24,11,30,14);s.rect(36,33,8,2.4,"#f4f0ff",flat(3),{on:1});s.rect(39,30,2.4,8,"#f4f0ff",flat(3),{on:1})}
   else{s.ell(32,16,9,9.6,"#4ab85a",sph(28,12,10,10,.15));s.ell(27,15,3.8,4.6,"#ff3d4d",sph(26,13,4,5,.3));s.ell(37,15,3.8,4.6,"#ff3d4d",sph(36,13,4,5,.3));s.dots([26,13,36,13],"#ffd0d0");s.dots([28,16,38,16,26,17,36,17],"#8a1020");s.poly([28,22,31,27,30,22],"#e8d8a0",flat(3));s.poly([36,22,33,27,34,22],"#e8d8a0",flat(3));s.cap(28,8,22,1+f%2,.7,"#2f8a44",2);s.cap(36,8,42,1+(f+1)%2,.7,"#2f8a44",2);s.ell(22,1.5+f%2,1.4,1.4,"#ffd23c",flat(4));s.ell(42,1.5+(f+1)%2,1.4,1.4,"#ffd23c",flat(4))}}},
 tortilladora:{p2:{m:"#b8865a",y:"#ff8a1f"},p3:{m:"#c8381f",d:"#4a1418",y:"#fff36b"},
  u:function(s,f,ph){s.cap(3,46,3,26,2.4,"#6a7090",cyl(3,2.4,24,46));s.cap(61,46,61,26,2.4,"#6a7090",cyl(61,2.4,24,46));if(ph===3)flames(s,43,53,5,8,f,2)},
  o:function(s,f,st,ph){brow(s,13,24,26,29);brow(s,51,24,38,29);if(ph===2){for(var i=0;i<5;i++)s.dot(9+i*11,54,"#e8c88a",4)}else{s.rect(12,41,40,10,"#ffb02e",flat(3));s.rect(14,43,36,6,"#fff3a8",flat(4),{nol:1});teeth(s,12,52,41,9,4,"#5a1418");for(var j=0;j<9;j++)s.poly([12+j*4.44,51,14.2+j*4.44,47.5,16.4+j*4.44,51],"#5a1418",flat(2),{nol:1});s.ell(20,32,2.6,2.6,"#ff3d4d",flat(4),{nol:1});s.ell(44,32,2.6,2.6,"#ff3d4d",flat(4),{nol:1})}}},
 ajolote:{p2:{p:"#e8609a",g:"#3dff7a"},p3:{p:"#2a6a9a",g:"#2cf5ff",w:"#1f3a9a"},
  u:function(s,f,ph){var n=ph===3?6:4;for(var i=0;i<n;i++){var x=26+i*(ph===3?6:8),h=(ph===3?14:9)-Math.abs(i-(n-1)/2)*1.6;s.poly([x-4,34,x+3,30-h,x+5,36],ph===3?"#2cf5ff":"#3dff7a",sph(x-1,26,5,12,.1))}},
  o:function(s,f,st,ph){brow(s,18,19.5,26,22.5);brow(s,38,19.5,31,22.5);if(ph===2){s.dots([40,38,44,42,36,46,48,38],"#3dff7a",3)}else{s.ell(28,32,9,4.4,"#0a1030",flat(0));teeth(s,20,36,29.4,7,3.4);s.ell(22,24,2.6,2.6,"#fff36b",flat(4));s.ell(34,24,2.6,2.6,"#fff36b",flat(4));s.rect(21.6,22,1,4,K,0,{nol:1});s.rect(33.6,22,1,4,K,0,{nol:1});[[40,36],[46,40],[36,44],[44,47],[30,46],[51,43]].forEach(function(q){s.ell(q[0],q[1],1.5,1.2,"#2cf5ff",flat(4),{on:1,nol:1})})}}},
 arbitro:{p2:{s:"#e07a58",w:"#fff0c0"},p3:{s:"#8a90a8",w:"#ff4a58",k:"#14101f"},
  o:function(s,f,st,ph){if(ph===2){brow(s,25,14,31,16.5);brow(s,39,14,34,16.5);s.rect(27,21.5,10,3.4,K,0);teeth(s,27.5,36.5,21.6,5,1.8);s.cap(54,40,58,28,2,"#fff0c0",2);s.rect(53,14,9,13,"#ffd23c",flat(3));s.rect(53,14,9,2,"#ffd23c",4,{on:1})}
   else{s.rect(21,14,22,8,"#10183a",flat(1));s.rect(22,15,20,1,"#2cf5ff",flat(4),{nol:1});s.rect(23+(f*4)%14,17,5,3,"#ff3d4d",flat(4),{nol:1});s.rect(26,24,12,2.6,K,0);s.dots([27,24,30,25,33,24,36,25],"#3dff7a");s.rect(1,2,13,18,"#ff3d4d",flat(3));s.rect(1,2,13,3,"#ff3d4d",4,{on:1});s.cap(28,8,26,1,.6,"#9aa6c4",2);s.ell(26,1.4,1.4,1.4,f%2?"#ff3d4d":"#8a1a24",flat(4))}}},
 serpiente:{p2:{g:"#1f7ad0",d:"#123a7a",y:"#2cf5ff"},p3:{g:"#e8901a",d:"#8a3a10",y:"#fff36b",c:"#ff3d4d",p:"#ffd23c"},
  u:function(s,f,ph){if(ph===2){for(var i=0;i<5;i++)s.poly([34,28,14+i*3,6+i*2+(f%2),22+i*3,4+i*2+(f%2)],["#ff4fd8","#ffd23c","#2cf5ff","#ff4fd8","#ffd23c"][i],sph(20,12,14,14,.1))}
   else{for(var j=0;j<12;j++){var a=j/12*TAU+f*.13;s.poly([44+Math.cos(a-.13)*13,22+Math.sin(a-.13)*13,44+Math.cos(a)*20,22+Math.sin(a)*20,44+Math.cos(a+.13)*13,22+Math.sin(a+.13)*13],j%2?"#ffd23c":"#ff5a1f",flat(3))}s.ell(44,22,15,15,"#ffb02e",flat(3))}},
  o:function(s,f,st,ph){brow(s,42,16,50,19.5);if(ph===3){s.ell(46,20,2.6,2.4,"#ff3d4d",flat(4));s.rect(45.6,18.2,1,3.8,"#fff3a8",4,{nol:1})}teeth(s,51,61,26,4,3)}},
 antivirus:{p2:{g:"#ff3d4d",c:"#ffb0b8"},p3:{w:"#2a2438",g:"#ff3d4d",c:"#ffd23c",m:"#6a6488",y:"#ffd23c"},
  o:function(s,f,st,ph){if(ph===2){s.rect(23,34,18,3,"#ff3d4d",flat(3),{on:1});s.rect(30.5,38,3,11,"#ff3d4d",flat(3),{on:1});s.rect(26.5,42,11,3,"#ff3d4d",flat(3),{on:1});s.cap(8,40,1,40,1.4,"#ff3d4d",3);s.ell(32,5,3.4,3,f%2?"#ff3d4d":"#8a1a24",flat(f%2?4:2))}
   else{for(var i=0;i<5;i++)s.poly([15+i*8,56,19+i*8,48,23+i*8,48,19+i*8,56],"#ffd23c",flat(3),{on:1,nol:1});s.cap(26,36,38,46,1,"#ff3d4d",flat(4),{on:1,nol:1});s.cap(38,36,26,46,1,"#ff3d4d",flat(4),{on:1,nol:1});[22,42].forEach(function(x,i){s.rect(x-3,6,6,2,"#4a4468",1);s.ell(x,4.4,3,2.8,(f+i)%2?"#ff3d4d":"#2cf5ff",flat(4))});s.poly([24,16,31,19,30,22,25,21],"#ff3d4d",flat(4),{nol:1});s.poly([40,16,33,19,34,22,39,21],"#ff3d4d",flat(4),{nol:1})}}},
 apagon:{p2:{c:"#4a3a8a",d:"#2a1e5a",b:"#fff36b"},p3:{c:"#120c20",d:"#0a0612",y:"#ff3d4d",b:"#ff3d4d",m:"#4a4468"},
  u:function(s,f,ph){for(var i=0;i<5;i++){var x=12+i*10,h=ph===3?11:8,o=(i+f)%2?1:-1;s.poly([x-3,12,x+o,12-h+Math.abs(i-2)*2,x+1,6+Math.abs(i-2),x+4,12],ph===3?"#ff3d4d":"#fff36b",flat(4))}},
  o:function(s,f,st,ph){s.poly([24,24.5,40,24.5,37,29,34,26.5,32,29.6,30,26.5,27,29],K,0);if(ph===3){s.ell(25,20,4,3,"#ff3d4d",flat(3));s.ell(39,20,4,3,"#ff3d4d",flat(3));s.rect(24.5,17.6,1,4.8,"#fff3a8",4,{nol:1});s.rect(38.5,17.6,1,4.8,"#fff3a8",4,{nol:1});brow(s,18,14,29,18,"#ff8a1f");brow(s,46,14,35,18,"#ff8a1f");s.poly([26,26,38,26,35,29,32,27,29,29],"#ff8a1f",flat(4),{nol:1})}else{s.dots([12,18,16,22,48,17,53,21],"#fff36b",4,1)}}},
 neoniaexe:{p2:{c:"#5a1240",p:"#ff3d4d",b:"#ff8a1f"},p3:{c:"#12309a",p:"#f4f0ff",b:"#f4f0ff",y:"#2cf5ff",g:"#2cf5ff"},
  u:function(s,f,ph){for(var i=0;i<(ph===3?4:2);i++){var x=[8,56,12,52][i],y=[28,28,50,50][i];s.cap(32,34,x,y+(f+i)%2,1.3,ph===3?"#2c5aff":"#8a1a4a",2);s.rect(x-4,y-4+(f+i)%2,8,8,ph===3?"#2c5aff":"#ff3d4d",sph(x-1,y-2,5,5,.2))}},
  o:function(s,f,st,ph){s.ell(32,31,ph===3?11:10,ph===3?9:8.4,"#f4f0ff",sph(29,28,11,10,.3));s.ell(32+(f%2?1:-1),31.5,5.4,5.4,ph===3?"#2c5aff":"#ff3d4d",sph(31,30,6,6,.2),{nol:1});s.rect(31.5+(f%2?1:-1),27,1.4,9,K,0,{nol:1});brow(s,20,21,31,24.5);brow(s,44,21,33,24.5);if(ph===3){for(var j=0;j<3;j++)s.rect(20,38+j*2,8+((j*5+f*2)%12),1,"#f4f0ff",flat(4),{nol:1});s.cap(26,38,25,44+f%2,.8,"#2cf5ff",flat(4),{nol:1})}else{s.cap(44,20,39,27,.5,"#ffd23c",flat(4),{nol:1});s.cap(39,27,43,33,.5,"#ffd23c",flat(4),{nol:1})}}}};
var VC={},COOK=[];
function vspr(id,ph,f,st){var k=id+ph+f+st;if(VC[k])return VC[k];var B0=EN.B[id],v=VAR[id],pal={},c;for(c in B0.pal)pal[c]=B0.pal[c];var q=ph>=3?v.p3:v.p2;for(c in q)pal[c]=q[c];var s=new PX.S(B0.w*2,B0.h*2,pal);s.sc=2;if(v.u)v.u(s,f,ph);B0.draw(s,f,st);if(v.o)v.o(s,f,st,ph);return VC[k]=s.render({rim:ph>=3?"#ff3d6d":"#ff8a1f"})}
var oBS=N.bossSpr;N.bossSpr=function(e){var r=oBS?oBS.apply(this,arguments):null;if(r||!e||e.mini||!VAR[e.bid]||(e.ph||1)<2)return r;return vspr(e.bid,Math.min(3,e.ph),Math.floor(e.f)%4,e.st==="tele"?"tele":"")};
function cook(id){COOK=[];[2,3].forEach(function(ph){["","tele"].forEach(function(st){for(var f=0;f<4;f++)COOK.push([id,ph,f,st])})})}
/* detalles animados (humo, luces, ventanas) */
var PROP={
 bache:function(g,e,x,y,w,h,t,ph){if(ph>=3)for(var i=0;i<4;i++){var q=(t*1.1+i*.27)%1;px(g,x+(i-1.5)*w*.2,y-h*.12+q*9,2,2,q<.6?"#ff5a1f":"#c8301a")}},
 pinatota:function(g,e,x,y,w,h,t,ph){if(ph>=3&&Math.random()<.2)G().spark(x+rnd(-14,14),y-h*.45,pick(CANDY),1)},
 antenon:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var k=0;k<3;k++){var q=(t*1.2+k/3)%1,r=14+q*30;g.globalAlpha=(1-q)*.8;ring(g,x,y-h+28,r,r*.42,ph>=3?"#ff3d4d":"#2cf5ff",1,k);g.globalAlpha=1}},
 tren:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<3;i++){var q=(t*1.4+i*.33)%1;g.globalAlpha=(1-q)*.7;px(g,x-3+Math.sin(q*5+i)*4,y-h+8-q*20,5,4,ph>=3?"#6a5a6a":"#c8c0e0");g.globalAlpha=1}},
 virus:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<ph;i++){var a=t*1.1+i*TAU/ph,wx=Math.round(x+Math.cos(a)*w*.56),wy=Math.round(y-h*.42+Math.sin(a)*20);px(g,wx-9,wy-7,18,14,K);px(g,wx-8,wy-6,16,12,"#d8dcf0");px(g,wx-8,wy-6,16,3,"#3a5aff");px(g,wx+5,wy-6,3,3,"#ff3d4d");px(g,wx-6,wy-1,11,1,"#9aa6c4");px(g,wx-6,wy+2,8,1,"#ff3d4d")}},
 rueda:function(){},
 catrina:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var k=0;k<4+ph;k++){var q=(t*.6+k/(4+ph))%1;px(g,x+Math.sin(k*2.3+t*1.6)*w*.36,y-q*h*.95,3,2,k%2?"#ff8a1f":"#ffd23c")}},
 enmascarado:function(){},
 tortilladora:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<6;i++){var d=i%2?1:-1,q=(t*1.5+i*.17)%1;g.globalAlpha=(1-q)*.75;px(g,x+d*(w*.46+q*10)-3,y-h*.6-q*12,6,5,"#e8e4f4");g.globalAlpha=1}},
 ajolote:function(){},arbitro:function(){},serpiente:function(){},antivirus:function(){},
 apagon:function(g,e,x,y,w,h,t,ph){if(ph>=2&&Math.random()<.4){var d=Math.random()<.5?1:-1;seg(g,x+d*w*.3,y-h*.6,x+d*w*.3+rnd(-10,10),y-h*.6+rnd(12,26),ph>=3?"#ff3d4d":"#fff36b",1)}},
 neoniaexe:function(){}};

''')
rep('if(op)b.jOpen=op;','if(op)b.jOpen=op;b.ver=b.ph>1?10+b.ph:0;')
rep("  banish(R,b);if(R.ev&&EVB","  if(COOK.length&&(J.ck=(J.ck||0)-dt)<=0){J.ck=.2;var ck=COOK.shift();vspr(ck[0],ck[1],ck[2],ck[3])}\n  banish(R,b);if(R.ev&&EVB")
rep('J.dr=7;clearWaves(R);','J.dr=7;cook(id);clearWaves(R);')
# ---------- la frase de recuerdo gana sobre la del ataque prestado
rep('o=o||{};if(o.mem)memo(e,o.mem);return fn(e,o,lv||e.ph||1)}}','o=o||{};var r=fn(e,o,lv||e.ph||1);if(o.mem)memo(e,o.mem);return r}}')
# ---------- cable: aviso claro
rep('if(!live){seg(g,h.x1,h.y1,h.x2,h.y2,"#3a3450",2);seg(g,h.x1,h.y1-1,h.x2,h.y2-1,bl?"#ff3d4d":"#5a5270",1,6);','if(!live){var kw=h.t/h.w;g.globalAlpha=.2+.35*kw;seg(g,h.x1,h.y1,h.x2,h.y2,"#ff2d3d",9);g.globalAlpha=1;seg(g,h.x1,h.y1,h.x2,h.y2,"#1b1230",3);seg(g,h.x1,h.y1,h.x2,h.y2,bl?"#ffffff":"#ff5a64",1,8);')
# ---------- barrido con hueco: franja de salida + corredor verde del hueco
block('  if(!top){if(warn){g.fillStyle=bl?"rgba(255,61,77,.85)"','  if(warn)return;var c=h.c','''  if(!top){var gy0=Math.round(h.y0+4),gy1=Math.round(h.y1-4),kk=warn?h.t/h.w:1;
   /* corredor seguro: se ve todo el tiempo para que alcances a llegar */g.fillStyle="rgba(61,255,122,"+(warn?.1+.1*kk:.09)+")";g.fillRect(g0,gy0,g1-g0,gy1-gy0);g.fillStyle=bl?"#b0ffc8":"#3dff7a";for(var yy=gy0;yy<gy1;yy+=6){g.fillRect(g0,yy,1,3);g.fillRect(g1-1,yy,1,3)}
   if(warn){g.fillStyle="rgba(255,45,61,"+(.3+.4*kk)*(bl?1:.7)+")";g.fillRect(x0,y-4,g0-x0,9);g.fillRect(g1,y-4,x1-g1,9);var cs=bl?"#ffffff":"#ff5a64";for(var a=x0+6;a<x1-6;a+=14){if(a>g0-8&&a<g1+2)continue;for(var q=0;q<3;q++){px(g,a+q,y+h.dy*(8+q),1,2,cs);px(g,a+5-q,y+h.dy*(8+q),1,2,cs)}}}return}
''')
# ---------- prensa propia: zona rellena y placa que cae
rep('/* rastro VAR: repite','''/* prensa: cuadro lleno que avisa y placa de metal que cae de golpe */
HK.press={tick:function(h,dt,R,P){if(!h.hitd&&h.t>=h.w){h.hitd=1;G().shake(3);snd("golpe",{gap:.05});G().burst(h.x,h.y,"#f4ecd6",8);if(Math.abs(P.x-h.x)<h.r+3&&Math.abs(P.y-h.y)<h.r*.7+3)hitP(h.dmg,"la prensa")}return h.t>h.w+.45?1:0},
 draw:function(g,h,t,top){var x=Math.round(h.x),y=Math.round(h.y),r=h.r,q=Math.round(r*.7),k=cl(h.t/h.w,0,1),bl=Math.floor(t*12)%2;if(!top){g.fillStyle="rgba(255,45,61,"+(.22+.35*k)+")";g.fillRect(x-r,y-q,r*2,q*2);g.fillStyle=bl?"#ffffff":"#ff5a64";[[x-r,y-q,r*2,1],[x-r,y+q-1,r*2,1],[x-r,y-q,1,q*2],[x+r-1,y-q,1,q*2]].forEach(function(z){g.fillRect(z[0],z[1],z[2],z[3])});return}
  var z=h.t<h.w?70*(1-Math.pow(k,6)):0;if(h.t<h.w*.55)return;var yy=Math.round(y-z);px(g,x-r,yy-q-9,r*2,q*2+10,K);px(g,x-r+1,yy-q-8,r*2-2,q*2,"#aab4d0");px(g,x-r+1,yy-q-8,r*2-2,2,"#e8eef8");px(g,x-r+1,yy+q-8,r*2-2,8,"#5a6280");for(var i=0;i<4;i++)px(g,x-r+3+i*(r*2-6)/4,yy+q-6,3,3,i%2?"#ffd23c":"#1b1230");px(g,x-3,yy-q-24,6,16,"#5a6280");px(g,x-3,yy-q-24,2,16,"#8a94b8")}};
/* rastro VAR: repite''')
rep('reg("jComal"','''reg("jPrensa",function(e,o,lv){var q0=pred(.5),C=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)C.push([i*32,j*24]);C.sort(function(){return Math.random()-.5});var n=Math.min(8,3+lv*2);for(var c=0;c<n;c++){var q=inAr(q0[0]+C[c][0],q0[1]+C[c][1],16);hz({k:"press",x:q[0],y:q[1],r:14,w:.85+c*.17,dmg:e.dmg*.85,e:e})}say(e,"¡A la prensa!");snd("aviso");return{t:1.7+n*.17,heavy:1}});
reg("jComal"''')
s=s.replace('sig:"prensa"','sig:"jPrensa"').replace('"prensa",','{n:"jPrensa"},').replace('return A.prensa(e,o,lv)','return A.jPrensa(e,o,lv)')
# ---------- serpiente: el cuerpo sale de la punta de la cola y voltea con ella
rep('var L=chain(t),m=MIN[t],lx=e.x,ly=e.y;','var L=chain(t),m=MIN[t],tail=t==="serpiseg",w1=e._fl?42:-42;if(tail)e.jtl=(e.jtl==null?w1:e.jtl)+(w1-(e.jtl==null?w1:e.jtl))*.09;var lx=e.x+(tail?e.jtl:0),ly=e.y-(tail?4:0);')
block('  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([5,10,9,0+y,14,10]',' enfermerobot:{','''  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([11,8,13,1+y,17,7],"#ff4fd8",sph(13,4,4,5,.2));s.poly([16,7,20,0+y,21,8],"#ffd23c",sph(18,4,4,5,.2));
   s.ell(16,15,14,8.6,t?"#7ff0d8":"#20c9a6",sph(11,10,16,11,.1));for(var j=0;j<3;j++)for(var i=0;i<5;i++)s.poly([5+i*5+(j%2)*2.5,10+j*3.6,8+i*5+(j%2)*2.5,10+j*3.6,6.5+i*5+(j%2)*2.5,12+j*3.6],"#0f7a6a",flat(1),{on:1,nol:1});s.rect(13,8,6,14,"#ffd23c",flat(2),{on:1,nol:1});s.rect(15,8,2,14,"#c8901c",flat(2),{on:1,nol:1})}},
''')
rep('gap:21,gap0:26,','gap:19,gap0:12,')
# ---------- en apagón, los peligros brillan por encima de la oscuridad
rep('/* avisos de esbirros (dónde caen','''if(N.ANIM&&N.ANIM.post){var oAP=N.ANIM.post;N.ANIM.post=function(g,t,cx,cy){var r=oAP.apply(this,arguments),R=N.R,b=R&&R.boss;if(b&&!b.dead&&Bx[b.bid]&&R.ev&&R.ev.k==="apagon"){g.save();g.translate(-cx,-cy);try{drawH(g,t,false);drawH(g,t,true);BO.draw(g,t,[]);R.Z.forEach(function(z){if(z.tele&&z.k==="line")seg(g,z.x,z.y,z.x+Math.cos(z.a)*z.len,z.y+Math.sin(z.a)*z.len,Math.floor(t*12)%2?"#ff3d4d":"#ffffff",2,6)});tells(g,t)}catch(x){warn(x)}g.restore()}return r}}
/* avisos de esbirros (dónde caen''')
open(p,'w').write(s)
