p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
def block(start,end,new):
    global s
    a=s.index(start);b=s.index(end,a);s=s[:a]+new+s[b:]
block('  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([11,8,13,1+y,17,7]',' enfermerobot:{','''  rc:{2:{"#20c9a6":"#1f7ad0","#0f7a6a":"#123a7a","#b8f4d8":"#a8e0ff"},3:{"#20c9a6":"#e8901a","#0f7a6a":"#8a3a10","#b8f4d8":"#fff3a8","#ff4fd8":"#ff3d4d","#2cf5ff":"#ffd23c"}},
  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([7,12,3,3+y,13,8],"#ff4fd8",sph(6,6,6,6,.2));s.poly([25,12,29,3+y,19,8],"#2cf5ff",sph(24,6,6,6,.2));
   s.ell(16,15,14,8.8,t?"#fff3a8":"#20c9a6",sph(11,10,16,11,.1));for(var j=0;j<3;j++)for(var i=0;i<5;i++){var x=5+i*5+(j%2)*2.5,yy=10+j*3.6;s.poly([x,yy,x+4,yy,x+2,yy+2.6],"#0f7a6a",flat(2),{on:1,nol:1})}s.ell(16,22,9.5,2,"#b8f4d8",flat(3),{on:1,nol:1})}},
''')
rep('gap:37,gap0:54,\n','gap:37,gap0:54,rc:{2:{"#28d8a8":"#1690a8","#127a6a":"#0e4a6a"},3:{"#28d8a8":"#b8283a","#127a6a":"#5a1426","#e8eef8":"#ffd8b0"}},\n')
# recolor por fase con el mismo dibujo (solo depende de t, cuadro, estado y ver)
rep('/* el Códice los nombra bien','''var RC={},oEF=N.enF;N.enF=function(id,f,st,mod,ver){var m=MIN[id];if(!m||!m.rc||!m.rc[ver]||mod)return oEF.call(this,id,f,st,m?"":mod,m?0:ver);var k=id+f+(st||"")+ver;if(RC[k])return RC[k];var s=new PX.S(m.w,m.h,{}),mp=m.rc[ver];s.hex=function(q){return mp[q]||q};m.draw(s,f,st);return RC[k]=s.render({rim:"#ff6fb0"})};
/* el Códice los nombra bien''')
rep('for(var i=have.length;i<n;i++){var s=mspawn(t,e.x-(i+1)*10,e.y,{ji:R.t*10+i});if(s)s.ji=Math.round(R.t*10)+i}}','have.forEach(function(q){q.ver=e.ph||1});for(var i=have.length;i<n;i++)mspawn(t,e.x-(i+1)*10,e.y,{ji:Math.round(R.t*10)+i,ver:e.ph||1})}')
open(p,'w').write(s)
