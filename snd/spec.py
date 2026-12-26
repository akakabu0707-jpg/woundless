import numpy as np,json,wave,sys
from PIL import Image,ImageDraw
w=wave.open('assets/snd.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).mean(1)/32768;J=json.load(open('assets/snd.json'));K=sys.argv[1].split(',');W=300;R=[]
for k in K:
    a,d=J[k] if k[0]=='_' else J[k][0];y=x[int(a*44100):int((a+d)*44100)];n=1024;h=max(64,len(y)//W);y=np.r_[y,np.zeros(n)];F=np.abs(np.array([np.fft.rfft(y[i:i+n]*np.hanning(n)) for i in range(0,len(y)-n,h)])).T;f=np.geomspace(60,15000,110);G=20*np.log10(F[(f/44100*n).astype(int)]+1e-4);G=np.clip((G+50)/80,0,1)[::-1];I=Image.fromarray((G*255).astype('u1')).resize((W,110));ImageDraw.Draw(I).text((3,3),f'{k} {d:.2f}s',fill=255);R.append(I)
c=6;S=Image.new('L',(c*(W+4),114*((len(R)+c-1)//c)))
for i,I in enumerate(R): S.paste(I,((i%c)*(W+4),i//c*114))
S.save('au.png')
