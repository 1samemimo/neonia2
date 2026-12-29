import sys
from PIL import Image
o=sys.argv[1];c=int(sys.argv[2]);w=int(sys.argv[3]);fs=sys.argv[4:]
ims=[Image.open(f).convert('RGB') for f in fs];hs=[round(i.height*w/i.width) for i in ims]
rows=[(ims[k:k+c],hs[k:k+c]) for k in range(0,len(ims),c)]
H=sum(max(h) for _,h in rows)+10*len(rows);S=Image.new('RGB',(c*(w+10),H),(60,60,70));y=0
for r,h in rows:
    for i,(im,q) in enumerate(zip(r,h)):S.paste(im.resize((w,q),Image.LANCZOS),(i*(w+10),y))
    y+=max(h)+10
S.save(o);print(S.size)
