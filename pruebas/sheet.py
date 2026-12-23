from PIL import Image
import sys
D='/home/claude/work/menus/'
def sheet(L,suf,cols,w,h,out):
    r=-(-len(L)//cols);o=Image.new('RGB',(cols*(w+6),r*(h+6)),(60,60,60))
    for i,n in enumerate(L):
        im=Image.open(D+n+'_'+suf+'.png').convert('RGB').resize((w,h),Image.LANCZOS);o.paste(im,((i%cols)*(w+6),(i//cols)*(h+6)))
    o.save(D+out)
A=['menu','prep','heroes','taller','logros','amigos','club','opciones','codice','diario','tienda','pase','gacha','objetos','loteria','pruebas']
sheet(A[:8],'p',4,390,844,'s1.png');sheet(A[8:],'p',4,390,844,'s2.png')
sheet(A[1:13],'d',3,640,360,'s3.png');sheet(A[1:13],'l',3,640,296,'s4.png')
