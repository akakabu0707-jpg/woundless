import subprocess,numpy as np,glob,sys,os
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'moto/'); G=M+'game-sound-effects/'; F=M+'fastmotion-sfx/' # CC0の録音のうち、使った物だけ
def ld(p,sr=44100): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
def m(x,sr=44100):
    e=np.abs(x); pk=e.max()+1e-9; on=np.argmax(e>pk*.1)/sr; w=256; r=np.sqrt(np.convolve(x*x,np.ones(w)/w,'same')); q=np.argmax(r); d=np.argmax(r[q:]<r[q]*.1)/sr if (r[q:]<r[q]*.1).any() else len(x)/sr
    s=np.abs(np.fft.rfft(x))**2; f=np.fft.rfftfreq(len(x),1/sr); c=(s*f).sum()/s.sum(); cs=np.cumsum(s)/s.sum(); hi=f[np.searchsorted(cs,.995)]; b=[s[(f>=a)&(f<z)].sum()/s.sum() for a,z in((0,150),(150,500),(500,2000),(2000,6000),(6000,22050))]
    n=int((r[1:]>pk*.25).astype(int).__sub__(0).__xor__((r[:-1]>pk*.25).astype(int)).sum()/2)
    return len(x)/sr,on,d,c,hi,b,n
if __name__=='__main__':
    P=[]
    for p in sys.argv[1:]: P+=sorted(glob.glob(G+p) or glob.glob(F+p))
    for p in P: a=m(ld(p)); print(f"{'/'.join(p.split('/')[-2:]):46s} 長{a[0]:5.2f} 立{a[1]:.3f} 減{a[2]:.2f} 重心{a[3]:6.0f} 上限{a[4]:6.0f} 帯 {' '.join(f'{v*100:3.0f}' for v in a[5])} 山{a[6]}")
