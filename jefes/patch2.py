import re
p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)
def block(start,end,new):
    global s
    a=s.index(start);b=s.index(end,a);s=s[:a]+new+s[b:]
block(' satelitin:{',' vagoncito:{',''' satelitin:{n:"Satelitín",d:"Esbirro de Antenón: gira a su alrededor y le hace escudo. Tíralo.",w:32,h:22,b:"j_orbit",st:[38,0,0,11,3,"j_orbit"],fly:1,
  draw:function(s,f,st){var t=st==="tele";[0,21].forEach(function(x){s.rect(x+.5,8,10,8,"#2c5aff",flat(2));s.rect(x+.5,8,10,2,"#7aa0ff",flat(3),{on:1});for(var i=0;i<3;i++)s.rect(x+3+i*3,8,1,8,"#16247a",flat(1),{on:1});s.rect(x+.5,12,10,1,"#16247a",flat(1),{on:1})});
   s.rect(11,7,10,11,"#c0c8e0",cyl(15,5.5,6,19));s.rect(11,15,10,1,"#5a6280",flat(1),{on:1});s.ell(16,5,6,2.6,"#e8eef8",sph(14,4,6,3,.2));s.ell(16,5,3.4,1.2,"#7a84a8",flat(1),{nol:1});s.cap(16,5,16,1,.6,"#9aa6c4",2);s.ell(16,1.4,1.4,1.4,t?"#ff3d4d":(f%2?"#3dff7a":"#1fb86a"),flat(3));
   s.rect(13,10,6,3,t?"#ff3d4d":"#1b2a5a",flat(2),{on:1});s.dots(t?[14,11,17,11]:[14,10,15,10,17,11],t?"#ffffff":"#2cf5ff");s.dots([13,20,16,21,19,20],f%2?"#2cf5ff":"#ff8a1f")}},
''')
block(' vagoncito:{',' archivito:{',''' vagoncito:{n:"Vagoncito",d:"Esbirro del Gusano Tren: va enganchado; si se suelta, embiste en línea recta.",w:42,h:31,b:"j_seg",st:[55,0,10,15,3,"j_seg"],gap:37,gap0:54,
  draw:function(s,f,st){var t=st==="tele",b=f%2;s.rect(0,18,42,3,"#5a6280",flat(1));s.rect(2,3,38,20,"#28d8a8",cyl(21,20,2,24));s.rect(2,2,38,4,"#e8eef8",cyl(18,20,2,6));s.rect(2,16,38,2,"#f4f6ff",flat(3),{on:1});s.rect(2,21,38,2,"#127a6a",flat(1),{on:1});
   for(var i=0;i<3;i++){var x=5+i*12;s.rect(x,8,8,6,t?"#8a1a2a":"#16244a",flat(2),{on:1});s.rect(x,8,3,1,t?"#ffd0d0":"#8ff0ff",flat(3),{on:1});s.rect(x,9,1,2,t?"#ff8a8a":"#5ac8e8",flat(3),{on:1})}
   if(t){s.rect(7,10,4,3,"#ff3d4d",flat(3),{on:1});s.rect(31,10,4,3,"#ff3d4d",flat(3),{on:1})}else{s.dots([18,11,22,11],"#ffd23c");s.dots([19,13,20,13,21,13],"#5ac8e8")}
   [9,33].forEach(function(x){s.ell(x,26,4,4,"#3a3450",sph(x-1,25,4,4));s.ell(x,26,1.6,1.6,"#9aa6c4",flat(3),{nol:1});s.dot(x+(b?1:-1),26,K)})}},
''')
rep('function follow(e,t){var L=chain(t),gap=MIN[t].gap||18,lx=e.x,ly=e.y;for(var i=0;i<L.length;i++){var s=L[i],','function follow(e,t){var L=chain(t),m=MIN[t],lx=e.x,ly=e.y;for(var i=0;i<L.length;i++){var s=L[i],gap=i?m.gap:m.gap0||m.gap,')
rep('w:20,h:16,b:"j_seg",st:[60,0,10,10,3,"j_seg"],gap:15,','w:32,h:25,b:"j_seg",st:[60,0,10,12,3,"j_seg"],gap:21,gap0:26,')
block('  draw:function(s,f,st){var t=st==="tele";s.poly([4,6,7,0,9,6]',' enfermerobot:{','''  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([5,10,9,0+y,14,10],"#ff4fd8",sph(9,5,5,6,.1));s.poly([13,9,16.5,1-y+1,20,9],"#ffd23c",sph(16,5,5,6,.1));s.poly([19,10,24,0+y,27,10],"#2cf5ff",sph(23,5,5,6,.1));
   s.ell(16,16,13.5,8,t?"#7ff0d8":"#1fc0a0",sph(12,12,15,10,.1));for(var j=0;j<3;j++)for(var i=0;i<5;i++)s.rect(5+i*5+(j%2)*2.5,11+j*3.4,2,1,"#0f6a5e",flat(1),{on:1});s.ell(16,21.5,9,2,"#b8f4d8",flat(3),{on:1})}},
''')
# la aplanadora está dibujada viendo a la izquierda
rep('g.translate(Math.round(ex),Math.round(h.y+h.hw*.6-ic.height));if(h.dir<0)g.scale(-1,1);g.drawImage(ic,0,0);','var fx=h.dir*(h.skin==="aplanadora"?-1:1),dx0=h.dir>0?ex:ex-ic.width;g.translate(Math.round(dx0)+(fx<0?ic.width:0),Math.round(h.y+h.hw*.6-ic.height));if(fx<0)g.scale(-1,1);g.drawImage(ic,0,0);')
rep('g.translate(cx2+(h.dir<0?sp.width:0),Math.round(h.y+h.hw*.6-sp.height));if(h.dir<0)g.scale(-1,1);','var fl=h.dir*(h.skin==="aplanadora"?-1:1)<0;g.translate(cx2+(fl?sp.width:0),Math.round(h.y+h.hw*.6-sp.height));if(fl)g.scale(-1,1);')
# avisos con más contraste: relleno más fuerte y borde de 2 px con base oscura
rep('g.globalAlpha=.16+.24*k;ell(g,x,y,r,r*.55,"#ff3d4d");g.globalAlpha=1;ring(g,x,y,r,r*.55,bl?"#ffffff":"#ff3d4d");','g.globalAlpha=.24+.3*k;ell(g,x,y,r,r*.55,"#ff2d3d");g.globalAlpha=1;ring(g,x,y+1,r,r*.55,"#2a0614");ring(g,x,y,r,r*.55,bl?"#ffffff":"#ff5a64");')
rep('"rgba(255,61,77,"+(.1+.18*k)*(bl?1:.7)+")"','"rgba(255,45,61,"+(.2+.22*k)*(bl?1:.75)+")"')
open(p,'w').write(s)
