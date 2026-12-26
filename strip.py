import sys
from PIL import Image
n=int(sys.argv[2]);x0,y0,x1,y1=map(int,(sys.argv[3] if len(sys.argv)>3 else '0,380,393,760').split(','));im=[Image.open(f'v_{i:02d}.png').convert('RGB').crop((x0,y0,x1,y1)) for i in range(n)]
c=min(int(sys.argv[4]) if len(sys.argv)>4 else 5,n);r=-(-n//c);W,H=im[0].size;o=Image.new('RGB',(W*c,H*r))
for i,m in enumerate(im):o.paste(m,(i%c*W,i//c*H))
o.save(sys.argv[1])
