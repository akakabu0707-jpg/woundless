# 環境音をならべて比べる（音量・帯域・揺れ・細かい高さの図）: python3 snd/loops.py → au.png
import wave,numpy as np
from scipy.signal import butter,sosfilt,spectrogram
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig,ax=plt.subplots(10,1,figsize=(15,27))
for i,k in enumerate(('_ambF','_amb','_ambB','_ambC','_ambM','_ambT','_ambS','_ambR','_ambA','_ambW')):
    w=wave.open(f'assets/{k}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768; x=x[int(.25*44100):]; m=x.mean(1)
    kw=sosfilt(butter(2,230/22050,'high',output='sos'),m); X=np.abs(np.fft.rfft(m))**2; f=np.fft.rfftfreq(len(m),1/44100); b=[X[(f>=a)&(f<z)].sum()/X.sum()*100 for a,z in((0,150),(150,500),(500,2000),(2000,6000),(6000,22050))]
    n=4410; r=np.sqrt((kw[:len(kw)//n*n].reshape(-1,n)**2).mean(1)); print(k,'秒',round(len(m)/44100,1),'rms',round(20*np.log10(m.std()),1),'耳',round(20*np.log10(kw.std()),1),'峰',round(np.abs(x).max(),2),'帯',[round(v) for v in b],'揺れ',round(20*np.log10(np.percentile(r,95)/np.percentile(r,10)),1))
    F,Tt,Sx=spectrogram(m,44100,nperseg=4096,noverlap=2048); ax[i].pcolormesh(Tt,F,10*np.log10(Sx+1e-14),vmin=-120,vmax=-55,cmap='magma'); ax[i].set_yscale('log'); ax[i].set_ylim(40,12000); ax[i].set_title(k)
plt.tight_layout(); plt.savefig('au.png',dpi=60)
