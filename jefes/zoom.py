import sys;from PIL import Image
im=Image.open(sys.argv[1]);b=tuple(int(x) for x in sys.argv[2].split(','));k=int(sys.argv[3]);im.crop(b).resize(((b[2]-b[0])*k,(b[3]-b[1])*k),0).save(sys.argv[4])
