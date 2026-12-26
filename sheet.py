import sys
from PIL import Image
w=int(sys.argv[1]);h=int(sys.argv[2]);n=sys.argv[3].split(',')
for q in range(0,len(n),4):
    c=Image.new('RGB',(w*4,h)); [c.paste(Image.open(f'u_{w}_{k}.png').convert('RGB').resize((w,h),Image.LANCZOS),(w*i,0)) for i,k in enumerate(n[q:q+4])]; c.save(f'uc_{q//4}.png')
