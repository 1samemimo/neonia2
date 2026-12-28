import sys,os
from PIL import Image
Z=sys.argv[1].split(',')
W=Image.new('RGB',(len(Z)*393,740))
for i,z in enumerate(Z):
    if os.path.exists(f'/tmp/ll_{z}.png'):W.paste(Image.open(f'/tmp/ll_{z}.png').convert('RGB').resize((393,740)),(i*393,0))
W.save(sys.argv[2])
