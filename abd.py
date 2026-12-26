import sys;from PIL import Image,ImageChops;import numpy as np
n=sys.argv[1];x0,y0,x1,y1=[int(v) for v in sys.argv[2].split(',')];z=float(sys.argv[3]);a=Image.open(f'ab_{n}_前.png').convert('RGB');b=Image.open(f'ab_{n}_今.png').convert('RGB')
d=np.abs(np.asarray(a,int)-np.asarray(b,int)).max(2);print('差の平均',round(d.mean(),2),'20超の割合',round((d>20).mean()*100,2),'%','60超',round((d>60).mean()*100,3),'%')
A,B=[m.crop((x0,y0,x1,y1)) for m in(a,b)];w,h=int((x1-x0)*z),int((y1-y0)*z);S=Image.new('RGB',(w*2+6,h));S.paste(A.resize((w,h),Image.LANCZOS),(0,0));S.paste(B.resize((w,h),Image.LANCZOS),(w+6,0));S.save('AB.png')
