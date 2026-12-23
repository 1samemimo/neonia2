p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
def block(start,end,new):
    global s
    a=s.index(start);b=s.index(end,a);s=s[:a]+new+s[b:]
block(' virus:function(g,h,t,r){',' cera:function','''/* bloques de datos rotos: rejilla fija de 4 px que cambia de color, con borde oscuro para separarse del piso */
 virus:function(g,h,t,r){var x=Math.round(h.x),y=Math.round(h.y),f=Math.floor(t*5),n=Math.ceil(r/4),m=Math.ceil(r*.55/4);for(var j=-m;j<m;j++)for(var i=-n;i<n;i++){var u=(i+.5)*4/r,w=(j+.5)*4/(r*.55);if(u*u+w*w>1.08)continue;var v=((i+20)*7+(j+20)*13+((i*j+40)*3)+f*((i+j)&1?1:2))%6;px(g,x+i*4,y+j*4,4,4,v===0?"#ff4fd8":v===1?"#3dff7a":v===2?"#8a2a9a":"#160a2a")}},
''')
block(' estatica:function(g,h,t,r){','function pitCap',''' estatica:function(g,h,t,r){var x=Math.round(h.x),y=Math.round(h.y),f=Math.floor(t*12),n=Math.ceil(r/3),m=Math.ceil(r*.55/3);for(var j=-m;j<m;j++)for(var i=-n;i<n;i++){var u=(i+.5)*3/r,w=(j+.5)*3/(r*.55);if(u*u+w*w>1.08)continue;var v=((i+31)*17+(j+31)*29+f*((i*5+j*3+90)%7+1))%5;px(g,x+i*3,y+j*3,3,3,v===0?"#f4f0ff":v===1?"#9aa6c4":v===2?"#4a4a68":"#14101f")}}};
''')
# canastillas nativas en 4 colores
block(' canastilla:skin("can"',' petalo:skin(','')
rep('/* ======================= 3 · ATAQUES NUEVOS','''["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"].forEach(function(c,i){SK["canastilla"+i]=skin("can"+i,function(){var s=new PX.S(20,21);s.cap(10,0,10,4,.7,"#9aa6c4",2);s.poly([1,8,10,2,19,8],i===2?"#ff3d4d":"#ffd23c",sph(7,4,9,5,.2));s.rect(3,8,14,10,c,cyl(10,7,8,18));s.rect(5,10,10,4,"#1b2a5a",flat(2),{on:1});s.rect(5,10,3,1,"#8ff0ff",flat(3),{on:1});s.rect(3,16,14,1,"#f4f0ff",flat(3),{on:1});s.rect(2,18,16,2,"#3a3450",flat(1));return s})});

/* ======================= 3 · ATAQUES NUEVOS''')
rep('var sp=SK[h.skin]&&SK[h.skin]();g.globalAlpha=al;for(var i=0;i<h.n;i++){if(i<h.gap)continue;var a=','g.globalAlpha=al;for(var i=0;i<h.n;i++){if(i<h.gap)continue;var sk=SK[h.skin+(i%4)]||SK[h.skin],sp=sk&&sk(),a=')
rep('n:10,gap:2,r:10,rr:76,a:0,av:.85,oy:58,skin:"canastilla",dmg:e.dmg*.55,hr:7','n:8,gap:2,r:10,rr:80,a:0,av:.8,oy:56,skin:"canastilla",dmg:e.dmg*.55,hr:9')
s=s.replace('h.rr=76','h.rr=80')
block(' canastilla:{n:"Canastilla Suelta"',' velita:{',''' canastilla:{n:"Canastilla Suelta",d:"Esbirro de la Rueda Loca: se desprende y rueda rebotando en la orilla.",w:20,h:22,b:"j_rollb",st:[22,0,9,10,2,"j_rollb"],
  draw:function(s,f){var c=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"][f%4],y=f%2;s.poly([1,7+y,10,1+y,19,7+y],"#ff3d4d",sph(7,3,9,5,.2));s.rect(3,7+y,14,10,c,cyl(10,7,7,17));s.rect(5,9+y,10,4,"#1b2a5a",flat(2),{on:1});s.dots([6,10+y,7,10+y,11,10+y,12,10+y],"#ffd23c");s.dots([7,11+y,12,11+y],K);s.rect(2,17+y,16,2,"#3a3450",flat(1));s.ell(6,20,1.6,1.6,"#9aa6c4",flat(2));s.ell(14,20,1.6,1.6,"#9aa6c4",flat(2))}},
''')
open(p,'w').write(s)
