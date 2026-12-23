p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep('s.rect(23,34,18,3,"#ff3d4d",flat(3),{on:1});s.rect(30.5,38,3,11,"#ff3d4d",flat(3),{on:1});s.rect(26.5,42,11,3,"#ff3d4d",flat(3),{on:1});','s.rect(22,33,20,2.4,"#ff3d4d",flat(3),{on:1});[[19,44,26,44],[26,44,29,38],[29,38,33,50],[33,50,36,42],[36,42,38,44],[38,44,46,44]].forEach(function(q){s.cap(q[0],q[1],q[2],q[3],.8,"#ff3d4d",flat(3),{on:1,nol:1})});')
rep('teeth(s,51,61,26,4,3)','teeth(s,51,59,25,3,2.6)')
rep('for(var i=0;i<11;i++){var a=Math.PI+(i/10)*Math.PI,r=30+(i+f)%2*2;s.poly([32+Math.cos(a-.09)*14,20+Math.sin(a-.09)*14,32+Math.cos(a)*r,24+Math.sin(a)*24,32+Math.cos(a+.09)*14,20+Math.sin(a+.09)*14]','for(var i=0;i<18;i++){var a=i/18*TAU+.17,r=27+(i+f)%2*4;s.poly([32+Math.cos(a-.1)*12,27+Math.sin(a-.1)*12,32+Math.cos(a)*r,27+Math.sin(a)*r*.86,32+Math.cos(a+.1)*12,27+Math.sin(a+.1)*12]')
open(p,'w').write(s)
