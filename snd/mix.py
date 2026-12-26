# 音づくり: CC0の録音（当たりの瞬間）× 金属の鳴り方の計算 × 低い胴鳴り。書き出しは assets/snd.mp3 と snd.json
import math,numpy as np,json,subprocess,sys,os,wave
from scipy.signal import fftconvolve,butter,sosfiltfilt,sosfilt,resample_poly,lfilter
sys.path.insert(0,os.path.dirname(__file__)); from an import ld,G,F
SR=44100; rng=np.random.default_rng(11); _c={}
D={'imp':G+'impact-sounds/impact','rpg':G+'rpg-audio/','oga':G+'opengameart/','fs':G+'freesound/','kit':F}
def raw(k):
    if k not in _c: d,n=k.split(':'); _c[k]=ld(D[d]+n+('.flac' if d=='kit' else '.mp3'))
    return _c[k]
def pit(x,st):
    if not st: return x
    r=2**(st/12); n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x) if r<1 else np.interp(np.arange(n)*r,np.arange(len(x)),lp(x,min(18000,SR/2/r*.95)))
def lp(x,f,o=4): return sosfiltfilt(butter(o,min(f,SR*.49)/(SR/2),'low',output='sos'),x) if len(x)>40 else x
def hp(x,f,o=4): return sosfiltfilt(butter(o,f/(SR/2),'high',output='sos'),x) if len(x)>40 else x
def fade(x,a=.0004,b=.02):
    x=x.copy(); n=max(1,int(a*SR)); m=min(len(x)//2,max(1,int(b*SR))); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m)**1.5; return x
def s(k,st=0,g=1,t0=0,t1=None,on=True,dec=None):
    """録音を一つ。st=半音 t0..t1=使う区間 on=頭の無音を詰める dec=減衰を足す"""
    x=raw(k); 
    if on: e=np.abs(x); i=np.argmax(e>e.max()*.08); x=x[max(0,i-20):]
    x=x[int(t0*SR):None if t1 is None else int(t1*SR)]; x=pit(x,st); x=fade(x/(np.abs(x).max()+1e-9)); 
    if dec: x=x*np.exp(-np.arange(len(x))/SR/dec)
    return x*g
def modes(kind,f0,dur,bright=1.,tau=.5,n=26,spread=.012,seed=0):
    """物の鳴り方: plate=鉄板 bar=棒 bell=鐘 cast=鋳物の塊"""
    r=np.random.default_rng(seed); 
    if kind=='bar': R=np.array([1,2.756,5.404,8.933,13.34,18.64,24.8]);A=np.array([1,.75,.55,.38,.25,.16,.1])
    elif kind=='bell': R=np.array([.5,1,1.19,1.5,2,2.51,2.66,3.01,3.33,4.16,5.43,6.79,8.21,9.6]);A=np.array([.55,1,.85,.45,.95,.4,.38,.42,.3,.34,.25,.18,.12,.08])
    elif kind=='plate': R=1+np.cumsum(r.uniform(.12,.62,n));R=np.r_[1,R];A=r.uniform(.35,1,len(R))/np.sqrt(R)
    else: R=np.r_[1,1.58,2.24,2.92,3.61,4.42,5.18,6.3,7.7,9.4];A=np.r_[1,.8,.75,.5,.5,.35,.3,.22,.15,.1]*r.uniform(.6,1.1,10)
    t=np.arange(int(dur*SR))/SR; o=np.zeros(len(t))
    for q,a in zip(R,A):
        f=f0*q*(1+r.normal(0,.004)); 
        if f>16000: continue
        T=tau/(1+(f/2600)**1.15)*r.uniform(.75,1.25); d=f*spread*r.uniform(.2,.5); a=a*bright**(np.log2(max(q,1))); ph=r.uniform(0,6.28); o+=a*(.66*np.exp(-t/(T*.26))+.34*np.exp(-t/T))*(np.sin(6.2832*f*t)*.72+np.sin(6.2832*(f+d)*t+ph)*.28)
    m=int(len(o)*.22); o[-m:]*=(np.linspace(1,0,m)**2)
    if kind in('bar','cast'): # 純音だけにならないよう、細かい共鳴を下に敷く
        w=r.normal(0,1,len(t)); b=sosfilt(butter(2,[max(60,f0*.9)/(SR/2),min(15000,f0*7)/(SR/2)],'band',output='sos'),w); o+=b/(b.std()+1e-9)*np.exp(-t/(tau*.16))*.55
    return o
def ring(ex,m,wet=1.,dry=.35):
    """録音の当たりで物を鳴らす"""
    e=ex[:int(.030*SR)].copy(); e[-200:]*=np.linspace(1,0,200); y=fftconvolve(e,m)[:len(m)]; y=y/(np.abs(y).max()+1e-9)*wet; n=max(len(y),len(ex)); o=np.zeros(n); o[:len(y)]+=y; o[:len(ex)]+=ex*dry; return o
def thump(f,d,g=1,f1=None,drive=2.2):
    t=np.arange(int(d*3.2*SR))/SR; f1=f1 or f*.62; ph=np.cumsum(f1+(f-f1)*np.exp(-t/.028))/SR*6.2832; x=np.sin(ph)*np.exp(-t/d); x=np.tanh(x*drive)/np.tanh(drive); return fade(x,.0012)*g
def nz(d,lo,hi,g=1,a=.002,curve=3.):
    n=int(d*SR); x=rng.normal(0,1,n); x=hp(lp(x,hi),lo); t=np.arange(n)/n; e=np.minimum(1,t*d/a)*np.exp(-t*curve); x=x*e; return fade(x/(np.abs(x).max()+1e-9))*g
def mix(*L):
    """[(時刻,音),...] を重ねる"""
    n=max(int(t*SR)+len(x) for t,x in L); o=np.zeros(n)
    for t,x in L: i=int(t*SR); o[i:i+len(x)]+=x
    return o
def kw(x): y=hp(x,230,2); return y+hp(y,1500,2)*.58
def loud(x,w=.09): y=kw(np.r_[x,np.zeros(int(w*SR))]); n=int(w*SR); r=np.sqrt(np.convolve(y*y,np.ones(n)/n,'valid')); return 20*np.log10(r.max()+1e-9)
def fin(x,db,drive=1.15,dc=28,tail=.03,mx=None):
    x=hp(np.r_[np.zeros(30),x],dc,2)[30:] if len(x)>200 else x; x=x/(np.abs(x).max()+1e-9); x=np.tanh(x*drive)/np.tanh(drive)
    if mx: x=x[:int(mx*SR)]
    e=np.abs(x)[::-1]; k=len(x)-np.argmax(e>10**(-56/20)); x=x[:max(400,k)]
    # 鳴っている途中で長さの上限に届いた音は、余韻ごとゆっくり消す（途切れて聞こえないように）
    n=max(1,int(.03*SR)); z=np.sqrt((x[-2*n:]**2).mean()); pk=max(np.sqrt((x[j:j+n]**2).mean()) for j in range(0,max(1,len(x)-n),n)) if len(x)>2*n else z
    if len(x)>.25*SR and z>pk*10**(-38/20): tail=max(tail,min(1.1,len(x)/SR*.55))
    x=fade(x,.0003,tail); g=10**((db-loud(x))/20); p=np.abs(x).max()*g
    return x*g if p<.97 else np.tanh(x*g*.9)/.9*.97/max(.97,np.abs(np.tanh(x*g*.9)/.9).max())
BD=((40,170),(170,480),(480,1900),(1900,5600),(5600,15000)); TG=dict(b=(.13,.22,.38,.21,.06),h=(.27,.27,.30,.13,.03),m=(.17,.27,.36,.16,.04))
def eq(x,t,lim=10.):
    """帯ごとの配分を目標へ寄せる（なめらかな曲線で、上げ下げは lim dB まで）"""
    n=len(x); X=np.fft.rfft(x,2*n); f=np.fft.rfftfreq(2*n,1/SR); P=np.abs(X)**2; E=np.array([P[(f>=a)&(f<b)].sum() for a,b in BD]); E=E/E.sum(); g=10*np.log10(np.array(TG[t])/(E+1e-6)); g=np.clip(g,-lim-6,lim); c=np.log2([math.sqrt(a*b) for a,b in BD]); G=np.interp(np.log2(np.maximum(f,20)),c,g); return np.fft.irfft(X*10**(G/20))[:n]
C={}
def put(k,xs,db,q=None,**a): C[k]=[fin(eq(eq(x,q),q,5) if q else x,db,**a) for x in xs]
V=range
# ---- 手元の機械
put('tik',[mix((0,s(f'oga:typewriter-{i+1}',-7+i%3,.7,t1=.05)),(0,lp(s('kit:mechanical/mechanical-switch-light',-3+i),3500))) for i in V(4)],-31,mx=.09)
put('rat',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-3+i*.7,1,t1=.045)),(.002,ring(s('oga:hammer-4',-5,.5,t1=.04),modes('cast',620+i*35,.22,.8,.06,seed=i),.5)),(0,s(f'oga:reload-{1+i%3}',-6,.22,t1=.05))) for i in V(4)],-24,mx=.20)
put('lat',[mix((0,s('rpg:metalLatch' if i%2 else 'oga:unlock-4',-6+i,.9,t1=.10)),(.004,ring(s('oga:hammer-3',-8,.6,t1=.03),modes('cast',480+i*40,.25,.8,.07,seed=20+i),.6)),(.018,s('kit:mechanical/mechanical-latch-heavy',-2,.7,t1=.06))) for i in V(4)],-23,mx=.22)
# 武器が止めに当たる: 鋼の芯が受け口の鉄を叩く
put('kan',[mix((0,s(f'imp:Metal_medium_00{i}',-1.5+[0,1,-1,2,.5][i],1.0)),(0,ring(s(f'oga:hammer-{1+i%2}',-3,.9),modes('cast',[392,415,370,440,404][i],.5,.88,.16,seed=30+i),.45)),(0,ring(s(f'imp:Metal_light_00{i}',-5,.6),modes('plate',[210,224,198,236,216][i],.6,.86,.19,38,seed=40+i),.85,.4)),(0,thump(172,.040,.75,96)),(.0,s(f'imp:Tin_medium_00{i}',-3,.45)),(.034,s('kit:mechanical/mechanical-latch-heavy',1+i*.5,.28,t1=.06))) for i in V(5)],-14.5,q='b',mx=.62)
# 歯車が一段納まる: 大きな鋳物どうし
put('gon',[mix((0,s(f'imp:Metal_heavy_00{i}',-5,1.0)),(0,ring(s(f'imp:Plate_heavy_00{i}',-7,.9),modes('cast',[88,94,84][i],1.5,.86,.62,seed=60+i),.95)),(0,ring(s('oga:hammer-1',-9,.8),modes('plate',[146,158,139][i],1.3,.82,.42,34,seed=63+i),.55)),(0,thump(104,.13,1.0,46)),(0,s(f'imp:Mining_00{i}',-3,.55)),(0,nz(.05,900,5200,.25)),(.062,ring(s('imp:Metal_medium_001',-6,.5),modes('cast',212+i*9,.5,.8,.16,seed=66+i),.32)),(.070,s(f'oga:chain-{2+i}',-14,.10)),(.115,s('kit:mechanical/mechanical-lock-heavy',-5,.30))) for i in V(3)],-8.5,q='h',mx=1.5)
put('clunk',[mix((0,s('kit:mechanical/mechanical-lock-heavy',-5+i,.9)),(0,ring(s(f'imp:Plate_medium_00{i}',-6,1),modes('cast',[128,136,121][i],.8,.84,.30,seed=70+i),.9)),(0,thump(128,.075,.9,58)),(0,s(f'oga:lever-{1+i%2}',-7,.45)),(.085,ring(s('imp:Metal_medium_003',-3,.6),modes('cast',250+i*12,.35,.8,.12,seed=74+i),.36))) for i in V(3)],-11,q='m',mx=.85)
put('sel',[mix((0,s('rpg:metalClick',-5+i,.8,t1=.07)),(0,ring(s('oga:hammer-3',-4,.5,t1=.02),modes('plate',720+i*46,.18,.75,.045,20,seed=80+i),.40)),(0,s('kit:interface/click-latch-firm',-6,.6))) for i in V(3)],-25,mx=.18)
put('tap',[mix((0,s('kit:mechanical/mechanical-switch-heavy',i*.8,.9)),(0,ring(s('oga:hammer-4',-6,.4,t1=.03),modes('cast',520+i*30,.2,.75,.06,seed=84+i),.4))) for i in V(2)],-23,mx=.18)
put('load',[mix((0,s('rpg:drawKnife2',-6,.35)),(.12,s('oga:unlock-3',-4,.8)),(.16,ring(s('imp:Metal_medium_000',-3,.9),modes('cast',236,.5,.84,.2,seed=90),.7)),(.16,thump(150,.05,.6,84)))],-15,q='m',mx=.9)
# ぜんまいを巻く
def wind(p,n,d0,d1,g=1):
    L=[];t=0
    for i in range(n): L.append((t,s('kit:mechanical/mechanical-ratchet-light' if i%2 else 'kit:mechanical/mechanical-ratchet-heavy',p+i*.45,.75+.25*i/n,t1=.04))); L.append((t,ring(s('oga:hammer-5',-10,.2,t1=.02),modes('bar',340*2**(i*.45/12),.16,.7,.05,seed=100+i),.22))); t+=d0+(d1-d0)*i/n
    return mix(*L,(0,lp(s('oga:creak' if 0 else 'rpg:creak2',-12,.22),2600)))*g
put('wind',[wind(-4+i*1.2,9,.052,.034) for i in V(3)],-23,mx=.6)
# ---- 武器の動き
put('go',[mix((0,s('oga:spring-4',-5+i,.55,t1=.32)),(0,s(f'rpg:drawKnife{1+i%2}',-4,.40)),(0,thump(190,.030,.5,110)),(.01,s('kit:whooshes/whoosh-fast-hard',-3+i,.85)),(0,s('kit:mechanical/mechanical-shutter-heavy',-2,.6))) for i in V(3)],-18,mx=.42)
put('goh',[mix((0,s('oga:spring-1',-8,.6,t1=.4)),(0,ring(s('imp:Plate_medium_003',-7,.7),modes('cast',118,.5,.8,.18,seed=110+i),.5)),(0,thump(120,.06,.7,62)),(.03,s('kit:whooshes/whoosh-medium-hard',-6+i,1.0))) for i in V(2)],-15.5,q='m',mx=.62)
put('air',[s(['kit:whooshes/whoosh-fast-medium','kit:swishes-and-zips/swish-hard','kit:whooshes/whoosh-fast-hard'][i],-2-i,1) for i in V(3)],-23,mx=.3)
put('fall',[mix((0,s('kit:whooshes/whoosh-medium-hard',-9,1)),(0,lp(s('oga:chain-3',-16,.10),5000)))],-20,mx=.7)
put('saw',[mix(*[(j*.052,s('kit:swishes-and-zips/swish-hard',-3+j*.35,.7,t1=.10)) for j in range(9)],(0,lp(hp(s('oga:drill-3',-7,.34,t0=.3,t1=.85),500),5200)))],-20,mx=.62)
put('chain',[mix((0,lp(s(f'oga:chain-{2+i}',-13,.55),7500)),(0,lp(s('oga:wrench-2',-15,.28,t1=.30),6500)),*[(j*.036+rng.uniform(0,.01),ring(s('imp:Metal_light_002',-7,.4,t1=.06),modes('bar',520*rng.uniform(.85,1.25),.16,.75,.05,seed=120+j+i*9),.30)) for j in range(8)]) for i in V(2)],-19,mx=.62)
put('bow',[mix((0,s('oga:arrow-1',-3,.7,t1=.25)),(0,ring(s('kit:mechanical/mechanical-shutter-heavy',-2,.8),modes('bar',176,.35,.7,.10,seed=130+i),.5)),(.004,s('kit:swishes-and-zips/swish-hard',2,.5))) for i in V(2)],-17,mx=.32)
put('whet',[mix((0,fade(hp(s('oga:drill-3',2+i,.35,t0=.25,t1=.62),900),.03,.10)),(0,fade(hp(s('oga:hiss-2',-7,.45,t1=.5),1400),.03,.2)),(.02,s('rpg:drawKnife1',-3+i,.55)),(.02,ring(s('rpg:drawKnife2',0,.3,t1=.03),modes('bar',1180+i*60,.5,.8,.22,seed=140+i),.20))) for i in V(2)],-20,mx=.5)
# ---- 当たり
put('hit',[mix((0,s(f'imp:Metal_medium_00{i}',1+i*.4,.75)),(0,ring(s(f'oga:hammer-{3+i%3}',-6,.75,t1=.10),modes('plate',[298,318,284,330,306][i],.7,.84,.20,32,seed=150+i),.72)),(0,ring(s(f'imp:Metal_light_00{i}',-3,.7),modes('bar',[610,655,580,690,632][i],.6,.80,.17,seed=156+i),.30)),(0,thump(158,.050,.80,82)),(0,s(f'imp:Tin_medium_00{i}',-2,.6)),(.0,nz(.016,2400,11000,.35)),(.026,s('rpg:drawKnife1',-2+i,.16,t1=.2))) for i in V(5)],-13,q='b',mx=.70)
put('prc',[mix((0,s('rpg:knifeSlice2' if i else 'rpg:knifeSlice',-4,.6)),(0,s(f'imp:Plate_light_00{i}',-3,.8)),(0,ring(s('oga:hammer-3',-5,.6,t1=.06),modes('bar',430+i*24,.6,.8,.18,seed=164+i),.42)),(0,thump(140,.045,.7,76)),(.02,s('rpg:drawKnife2',-1,.3))) for i in V(2)],-13.5,q='b',mx=.62)
put('big',[mix((0,s(f'imp:Metal_heavy_00{i+1}',-3,1)),(0,ring(s(f'imp:Plate_heavy_00{i+1}',-4,1),modes('plate',[118,126,111][i],1.6,.86,.50,40,seed=170+i),.95)),(0,ring(s('oga:hammer-1',-4,.9),modes('cast',[196,208,186][i],1.2,.88,.36,seed=174+i),.55)),(0,thump(118,.16,1.0,42,2.6)),(0,s(f'imp:Mining_00{i}',-2,.7)),(0,nz(.07,700,8200,.42)),(.05,s(f'oga:clang-{1+2*(i%2)}',-2,.30)),(.09,s('fs:porcelain-5',-9,.22)),(.13,lp(s('oga:dishes-1',-11,.16),4200))) for i in V(3)],-7.5,q='h',mx=1.7)
put('guard',[mix(*[(j*.040,ring(s(f'imp:Plate_light_00{j}',-4+j*.6,.8),modes('cast',[262,277,294,311,330][j]*(1+.03*i),.32,.80,.10,seed=180+j),.5)) for j in range(5)],(.20,s('kit:mechanical/mechanical-lock-heavy',-3,.8)),(.20,thump(140,.06,.6,72)),(0,s('kit:whooshes/whoosh-fast-soft',-4,.3))) for i in V(2)],-14,q='b',mx=.72)
put('block',[mix((0,s(f'imp:Plate_heavy_00{i}',-2,1)),(0,s(f'imp:Wood_heavy_00{i+1 if i<2 else 4}',-3,.6)),(0,ring(s('oga:hammer-1',-5,.8),modes('plate',188+i*12,.9,.84,.28,34,seed=190+i),.8)),(0,thump(132,.08,.9,64)),(.03,s(f'imp:Tin_medium_00{i}',-6,.4))) for i in V(3)],-11,q='m',mx=.95)
def scatter(n,d,seed,lo=300,hi=900,g=.5):
    r=np.random.default_rng(seed); L=[]
    for j in range(n): t=d*(j/n)**1.35+r.uniform(0,.02); L.append((t,ring(s(['imp:Metal_light_00%d'%r.integers(5),'imp:Tin_medium_00%d'%r.integers(5),'imp:Metal_medium_00%d'%r.integers(5)][r.integers(3)],r.uniform(-8,2),.6),modes(['bar','cast','plate'][r.integers(3)],r.uniform(lo,hi),.32,.8,r.uniform(.05,.14),seed=int(r.integers(1e6))),.5)*g*r.uniform(.4,1)*(1-.6*j/n)))
    return mix(*L)
put('break',[mix((0,s('imp:Wood_heavy_001',-2,1)),(0,s('imp:Plate_heavy_002',-1,.9)),(0,thump(120,.10,.8,50)),(0,nz(.09,500,6000,.35)),(.02,scatter(16,.75,5,g=.8)))],-9.5,q='m',mx=1.4)
put('hurt',[mix((0,s(f'imp:Tin_medium_00{i}',-5,.9)),(0,ring(s(f'imp:Plate_medium_00{i}',-5,.9),modes('plate',164+i*11,.6,.8,.17,28,seed=200+i),.75)),(0,thump(126,.09,1,56)),(0,s(f'imp:Punch_heavy_00{i}',0,.5)),(.03,scatter(6,.32,30+i,260,620,.35))) for i in V(3)],-11,q='m',mx=.85)
# 人形が止まって崩れる
put('die',[mix((0,ring(s('imp:Plate_heavy_004',-6,1),modes('cast',142,.9,.84,.3,seed=210+i),.8)),(0,thump(108,.12,.9,44)),(0,s('oga:spring-5',-9+i,.35)),(.03,scatter(22,1.15,50+i,240,1000,.85)),(.18,lp(s('oga:chain-3',-13,.22),7000)),(.55,s('kit:money/money-coin-spin',-9,.20)),(.42,ring(s('oga:hammer-2',-8,.6),modes('cast',176,.6,.8,.2,seed=213+i),.4))) for i in V(2)],-10,q='m',mx=2.2)
put('psn',[mix((0,s('oga:hiss-3',-6+i,.6,t1=.7)),(0,s(f'oga:bubbles-{1+i}',-5,.5,t1=.5)),(0,lp(s('fs:frying_sizzle-2',-3,.35,t1=.6),7000))) for i in V(2)],-20,mx=.7)
put('pot',[mix((0,s('imp:Glass_heavy_001',-4,1)),(0,s('fs:porcelain-3',-6,.7)),(0,thump(130,.05,.6,70)),(.02,s('kit:everyday-props/props-splash',-4,.8)),(.05,s('oga:hiss-2',-5,.35)))],-13,mx=1.1)
put('gong',[mix((0,ring(s('oga:hammer-1',-7,.8),modes('bell',[131,139][i],3.2,.92,1.7,spread=.010,seed=220+i),1.,.25)),(0,ring(s('imp:Plate_medium_001',-6,.6),modes('plate',196,2.0,.86,.8,40,seed=224+i),.35)),(0,thump(96,.10,.6,60)),(0,s('kit:impacts/impact-medium-firm',-5,.6))) for i in V(2)],-11,q='m',mx=2.6,tail=.5)
# ---- 敵の声
put('f_candle',[mix((0,s('kit:whooshes/whoosh-fast-medium',-4,.5)),(.03,s('oga:hammer-2',-4,.9)),(.03,ring(s('oga:hammer-4',-4,.6),modes('bar',318,.6,.82,.2,seed=230),.5)),(.05,lp(s('oga:chain-2',-9,.35),8000)),(.03,thump(150,.05,.7,80)))],-14,q='b',mx=.8)
put('f_umb',[mix(*[(j*.055,s('kit:swishes-and-zips/swish-hard',-1+j,.8)) for j in range(4)],(.10,ring(s('rpg:drawKnife1',2,.4,t1=.04),modes('plate',760,.7,.85,.16,28,seed=231),.30)),(.16,s('kit:everyday-props/props-scissors',-4,.6)))],-15,mx=.95)
put('f_shears',[mix((0,s('oga:wing_flap-2',-3,1)),(.10,s('oga:wing_flap-2',0,.7)),(.13,s('oga:scissors-2',-5,.8,t1=.3)),(.13,ring(s('oga:hammer-3',0,.4,t1=.03),modes('plate',900,.4,.8,.09,24,seed=232),.25)))],-14,mx=.85)
put('f_drum',[mix((0,ring(s('oga:hammer-1',-4,1),modes('bell',208,3.0,.95,1.5,spread=.008,seed=233),1.,.35)),(0,s('imp:Bell_heavy_001',-3,.5)),(0,thump(140,.07,.8,72)))],-10.5,q='m',mx=2.4,tail=.5)
put('f_purse',[mix((0,s('rpg:creak3',-9,.6)),(.05,ring(s('rpg:doorClose_2',-2,.9,t1=.2),modes('cast',228,.35,.8,.10,seed=234),.6)),(.05,s('oga:wood_chop-2',-3,.7)),(.11,ring(s('imp:Metal_light_001',-3,.6),modes('cast',336,.3,.8,.09,seed=235),.4)),(.05,thump(150,.05,.8,80)))],-13,q='b',mx=.7)
put('f_door',[mix((0,s('rpg:doorClose_4',-7,1)),(.02,ring(s('imp:Plate_heavy_002',-7,1),modes('plate',104,1.2,.84,.4,36,seed=236),.9)),(.02,thump(104,.13,1,44)),(.10,s('oga:unlock-3',-7,.4)))],-10,q='h',mx=1.4)
put('f_mirror',[mix((0,s('kit:foley/foley-glass-touch',-7,.6)),(0,ring(s('oga:ding-3',-5,.5,t1=.05),modes('bell',415,2.2,.92,.95,spread=.014,seed=237),.8,.15)),(.05,ring(s('oga:ding-4',-2,.4,t1=.05),modes('bell',622,1.8,.9,.7,spread=.014,seed=238),.4,.1)),(.02,s('kit:shimmers/shimmer-short-soft' if 0 else 'kit:whooshes/whoosh-medium-soft',-4,.5)),(.10,s('imp:Glass_medium_002',-5,.4)))],-14,mx=1.9,tail=.4)
put('f_clock',[mix((0,s('kit:whooshes/whoosh-slow-hard',-5,.8,t0=.08)),(.20,ring(s('imp:Metal_heavy_003',-4,1),modes('plate',132,1.4,.85,.46,38,seed=239),.9)),(.20,thump(110,.13,1,44)),(.20,s('oga:clang-1',-4,.35)),(.0,s('kit:time/time-clock',-9,.6,t1=.08)))],-10,q='h',mx=1.6)
put('f_knight',[mix(*[(j*.024,s('kit:mechanical/mechanical-ratchet-heavy',-6+j*.35,.30+.05*j,t1=.03)) for j in range(9)],(.0,lp(s('oga:drill-1',-14,.4,t0=.2,t1=.5),1800)),(.19,s('rpg:drawKnife1',-5,.6)),(.21,ring(s('imp:Metal_heavy_000',-2,1),modes('bar',262,.9,.86,.30,seed=240),.7)),(.21,thump(138,.08,.9,62)))],-12,q='m',mx=1.1)
put('f_stoker',[mix((0,s('kit:whooshes/whoosh-slow-hard',-7,.6,t0=.10)),(.12,ring(s('imp:Plate_heavy_002',-9,1),modes('cast',88,1.3,.84,.5,seed=801),1.)),(.12,thump(88,.15,1,38)),(.12,s('oga:clang-1',-8,.35)),(.20,lp(s('oga:chain-3',-10,.4),5200)))],-9,q='h',mx=1.6)
put('blow',[mix((0,ring(s('oga:unlock-3',-9,.8),modes('cast',120,.9,.8,.3,seed=803),.7)),(.02,s('kit:mechanical/mechanical-ratchet-heavy',-7,.6,t1=.06)),(.12,(lambda x,u:lp(hp(x,140),1500)*np.minimum(1,u/.30)**2*np.exp(-np.maximum(0,u-.36)*3.2))(rng.normal(0,1,int(1.5*SR)),np.arange(int(1.5*SR))/SR)*.85),(.36,lp(s('oga:campfire-3',-6,1.1),3600)),(.38,thump(64,.30,1.,30)),(.38,ring(s('imp:Plate_heavy_000',-12,.7),modes('cast',70,1.6,.8,.7,seed=804),.8)))],-9,q='h',mx=2.2,tail=.6)
put('f_twa',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',0,.35,t1=.06)),(.03,s('kit:whooshes/whoosh-fast-medium',-2,.6)),(.06,ring(s('imp:Metal_medium_002',0,.9),modes('bar',392,.8,.84,.22,seed=806),.8)),(.06,thump(170,.05,.6,90)),(.11,s('oga:unlock-2',1,.3)))],-13,q='b',mx=1.0)
put('f_twb',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-3,.35,t1=.06)),(.03,s('kit:whooshes/whoosh-fast-medium',-4,.6)),(.06,ring(s('imp:Metal_medium_002',-4,.9),modes('bar',294,.9,.84,.26,seed=807),.8)),(.06,thump(140,.06,.7,72)),(.11,s('oga:unlock-2',-2,.3)))],-13,q='b',mx=1.0)
put('f_lock',[mix((0,lp(s('oga:chain-3',-12,.35),7000)),(.06,s('oga:unlock-2',-8,.4)),(.10,ring(s('imp:Plate_heavy_000',-8,1),modes('cast',98,1.3,.84,.46,seed=241),1.)),(.10,thump(98,.16,1,40)),(.10,s('imp:Mining_002',-3,.6)),(.19,scatter(6,.35,77,240,520,.3)))],-9,q='h',mx=1.6)
# 足した人形の声。main の当たりは scene.js の FST と同じ秒に置く
put('f_coal',[mix((0,s('kit:whooshes/whoosh-fast-medium',-6,.5)),(.04,s('oga:wood_chop-2',-5,.9)),(.04,ring(s('imp:Metal_medium_002',-5,.5),modes('cast',196,.5,.8,.14,seed=901),.6)),(.04,thump(120,.07,.8,64)),(.09,scatter(5,.25,90,300,900,.25)))],-13,q='b',mx=.8)
put('f_rat',[mix((0,s('rpg:creak3',6,.35,t1=.12)),(.0,s('kit:swishes-and-zips/swish-hard',4,.6)),(.06,s('oga:scissors-2',2,.7,t1=.25)),(.06,ring(s('oga:hammer-3',5,.4,t1=.03),modes('bar',610,.35,.82,.08,seed=902),.35)),(.11,s('oga:scissors-2',4,.5,t1=.2)))],-14.5,mx=.7)
put('f_smith',[mix((0,s('kit:whooshes/whoosh-slow-hard',-8,.7,t0=.08)),(.16,ring(s('oga:hammer-1',-7,1),modes('bar',174,1.5,.88,.55,seed=903),1.)),(.16,ring(s('imp:Metal_heavy_003',-6,.7),modes('cast',92,1.0,.84,.4,seed=904),.7)),(.16,thump(98,.16,1,40)),(.24,s('oga:clang-1',-3,.25)))],-9,q='h',mx=1.8)
put('f_spool',[mix((0,lp(s('oga:drill-1',3,.25,t1=.18),5200)),(.03,s('kit:swishes-and-zips/swish-hard',2,.6)),(.08,s('kit:everyday-props/props-scissors',-1,.9)),(.08,ring(s('rpg:drawKnife1',4,.35,t1=.04),modes('bar',742,.5,.85,.13,seed=905),.35)),(.14,s('kit:everyday-props/props-scissors',2,.5)))],-14,mx=.9)
put('f_jug',[mix((0,s('oga:wood_chop-2',2,.5)),(.03,s('kit:whooshes/whoosh-fast-medium',2,.6)),(.10,ring(s('imp:Metal_light_001',2,.9),modes('bell',523,1.3,.9,.5,spread=.01,seed=906),.55)),(.10,s('oga:wood_chop-2',-3,.7)),(.10,thump(176,.05,.6,92)),(.19,ring(s('imp:Metal_light_001',5,.4),modes('bell',784,.9,.9,.35,spread=.01,seed=907),.4)))],-13.5,mx=1.4,tail=.3)
put('f_tea',[mix((0,s('kit:foley/foley-glass-touch',-3,.8)),(.04,ring(s('oga:ding-3',-2,.4,t1=.05),modes('plate',330,.8,.82,.22,24,seed=908),.55)),(.04,s('oga:wood_chop-2',0,.5)),(.04,thump(165,.045,.5,90)))],-15,mx=.9)
put('f_jack',[mix((0,s('oga:unlock-3',-1,.6)),(.02,ring(s('kit:mechanical/mechanical-ratchet-heavy',5,.4,t1=.05),modes('bar',156,1.1,.92,.5,spread=.05,seed=909),.8)),(.10,s('rpg:doorClose_2',2,.8,t1=.2)),(.10,ring(s('imp:Metal_light_001',-1,.6),modes('bell',466,1.0,.9,.4,spread=.02,seed=910),.4)),(.10,thump(150,.06,.7,80)))],-12.5,q='b',mx=1.3)
put('f_judge',[mix((0,lp(s('oga:chain-2',-7,.4),7000)),(.04,s('kit:whooshes/whoosh-slow-hard',-3,.6,t0=.08)),(.14,ring(s('imp:Metal_heavy_000',0,.9),modes('bar',330,1.4,.88,.5,seed=911),.8)),(.14,ring(s('oga:ding-4',-7,.5,t1=.05),modes('bell',277,2.2,.92,.9,spread=.01,seed=912),.45)),(.14,thump(124,.09,.8,60)))],-12,q='m',mx=1.9,tail=.4)
put('f_garg',[mix((0,lp(s('oga:roar-2',-3,.55,dec=.45),3400)),(0,s('oga:wing_flap-2',-8,.7)),(.10,s('imp:Mining_002',-6,1)),(.10,ring(s('imp:Plate_heavy_000',-5,.7),modes('cast',122,.8,.8,.28,seed=913),.6)),(.10,thump(112,.11,1,48)),(.17,scatter(6,.35,60,220,520,.3)))],-10.5,q='h',mx=1.3)
put('f_pend',[mix((0,lp(s('rpg:creak3',-10,.7),4200)),(.05,s('kit:whooshes/whoosh-slow-hard',-9,1,t0=.04)),(.18,ring(s('rpg:drawKnife1',-7,.8),modes('plate',148,1.6,.88,.6,34,seed=914),.8)),(.18,ring(s('imp:Metal_heavy_003',-3,.7),modes('bar',220,1.2,.86,.45,seed=915),.6)),(.18,thump(104,.14,1,44)))],-10,q='h',mx=1.9)
put('f_organ',[mix((0,s('kit:whooshes/whoosh-medium-soft',-5,.5)),(.0,lp(sum(np.pad(np.sin(6.2832*f*np.arange(int(1.1*SR))/SR+.3*np.sin(6.2832*5.1*np.arange(int(1.1*SR))/SR))*a*np.exp(-np.arange(int(1.1*SR))/SR/.38),(0,0)) for f,a in((110,.5),(130.8,.4),(164.8,.35),(220,.35),(329.6,.18),(440,.12),(659,.06)))*.55,3200)),(.05,s('oga:wood_chop-2',-4,.6)),(.05,ring(s('imp:Metal_medium_002',-6,.5),modes('cast',165,.8,.8,.25,seed=916),.5)),(.05,thump(110,.08,.6,64)))],-12.5,mx=1.5,tail=.5)
put('f_copy',[mix((0,s('kit:foley/foley-glass-touch',2,.6)),(.02,s('kit:whooshes/whoosh-fast-medium',0,.5)),(.08,ring(s('imp:Glass_medium_002',-3,.8),modes('plate',470,1.4,.92,.5,30,spread=.016,seed=917),.6)),(.08,ring(s('imp:Metal_light_001',0,.5),modes('bar',523,.9,.86,.3,seed=918),.4)),(.08,thump(150,.05,.6,84)))],-13.5,mx=1.3,tail=.3)
put('f_sentry',[mix((0,s('oga:chain-2',-5,.35,t1=.2)),(.03,s('kit:whooshes/whoosh-slow-hard',1,.7,t0=.10)),(.12,ring(s('rpg:drawKnife1',-3,.7),modes('bar',294,1.0,.87,.34,seed=919),.7)),(.12,ring(s('oga:hammer-1',-2,.5),modes('bell',247,1.8,.9,.7,spread=.008,seed=920),.4)),(.12,thump(132,.08,.9,62)))],-11.5,q='m',mx=1.5)
put('f_matry',[mix((0,lp(s('rpg:creak3',-8,.5),4000)),(.10,s('rpg:doorClose_4',-4,1)),(.10,s('oga:wood_chop-2',-8,.9)),(.10,ring(s('imp:Plate_heavy_002',-10,.6),modes('cast',108,.8,.8,.26,seed=921),.6)),(.10,thump(96,.13,1,42)),(.20,s('oga:wood_chop-2',-4,.35)))],-10,q='h',mx=1.2)
put('f_matryb',[mix((0,s('rpg:creak3',-2,.4,t1=.15)),(.06,s('oga:wood_chop-2',-2,1)),(.06,ring(s('imp:Metal_medium_002',-3,.5),modes('cast',210,.5,.8,.16,seed=922),.5)),(.06,thump(140,.07,.8,72)))],-13,q='b',mx=.8)
put('f_master',[mix((0,s('kit:swishes-and-zips/swish-hard',-4,.5)),(.0,lp(s('rpg:creak3',3,.3),5000)),(.05,s('oga:wood_chop-2',5,.6)),(.05,ring(s('rpg:drawKnife1',6,.4,t1=.04),modes('bar',830,1.1,.92,.4,spread=.03,seed=923),.45)),(.09,s('oga:wood_chop-2',2,.5)),(.05,thump(120,.07,.6,66)))],-13,mx=1.3)
put('f_pup',[mix((0,s('oga:wood_chop-2',7,.8)),(.03,s('oga:wood_chop-2',4,.9)),(.03,ring(s('oga:hammer-4',4,.4),modes('bar',560,.35,.8,.09,seed=924),.35)),(.07,s('oga:wood_chop-2',9,.5)))],-15,mx=.5)
put('f_chess',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-4,.45,t1=.08)),(.03,s('kit:whooshes/whoosh-medium-soft',-6,.6)),(.10,s('oga:wood_chop-2',-10,1)),(.10,ring(s('imp:Plate_heavy_002',-6,.8),modes('cast',116,1.3,.84,.5,seed=925),.9)),(.10,thump(98,.15,1,42)),(.10,ring(s('oga:ding-4',-10,.4,t1=.05),modes('bell',233,2.0,.9,.8,spread=.008,seed=926),.35)),(.21,s('oga:unlock-3',-4,.4)))],-9.5,q='h',mx=1.8,tail=.3)
put('f_loom',[mix((0,s('rpg:doorClose_2',-5,.6,t1=.15)),(.02,lp(s('oga:drill-1',-6,.35,t1=.3),2600)),(.09,ring(s('rpg:doorClose_4',-2,.9),modes('cast',138,1.1,.82,.36,seed=927),.8)),(.09,s('kit:everyday-props/props-scissors',-6,.6)),(.09,thump(108,.12,1,48)),(.17,s('rpg:doorClose_2',-1,.5,t1=.15)),(.24,s('kit:everyday-props/props-scissors',-2,.35)))],-10,q='h',mx=1.5)
put('f_crab',[mix((0,s('kit:everyday-props/props-scissors',-7,.7)),(.02,s('kit:whooshes/whoosh-fast-medium',-4,.5)),(.08,ring(s('oga:clang-1',-5,.8),modes('cast',176,.8,.82,.24,seed=931),.7)),(.08,thump(122,.09,1,54)),(.14,s('kit:everyday-props/props-scissors',-9,.35)))],-12,q='h',mx=1.1)
put('f_moth',[mix((0,s('oga:wing_flap-2',3,.8)),(.05,ring(s('imp:Metal_light_002',3,.5),modes('plate',610,.6,.88,.16,24,spread=.02,seed=932),.4)),(.05,s('oga:hiss-2',4,.35,dec=.14)),(.06,thump(170,.05,.5,96)))],-15,mx=.8)
put('f_spintop',[mix((0,s('kit:money/money-coin-spin',-9,.55,t1=.35)),(.0,lp(s('oga:drill-3',-8,.35,t1=.28),3200)),(.04,ring(s('rpg:drawKnife2',-2,.7),modes('bar',370,.9,.86,.3,seed=933),.6)),(.04,thump(134,.07,.8,64)))],-12.5,q='m',mx=1.1)
put('f_pavise',[mix((0,s('kit:mechanical/mechanical-latch-heavy',-4,.5,t1=.08)),(.06,ring(s('imp:Plate_heavy_001',-4,.9),modes('plate',132,1.1,.84,.34,28,seed=934),.8)),(.06,thump(110,.12,1,46)),(.13,s('oga:chain-3',-4,.3,t1=.2)))],-10.5,q='h',mx=1.4)
put('f_kettle',[mix((0,s('oga:hiss-3',-4,.45,dec=.22)),(.03,s('imp:Metal_light_001',5,.4)),(.08,ring(s('oga:dishes-1',-9,.6,t1=.05),modes('cast',204,1.0,.86,.34,seed=935),.8)),(.08,thump(126,.10,.9,56)),(.14,s('oga:hiss-2',-2,.4,dec=.3)))],-11.5,q='h',mx=1.3)
put('f_bear',[mix((0,lp(s('oga:roar-2',-7,.75,dec=.7),2800)),(.06,s('kit:whooshes/whoosh-slow-hard',-7,.8,t0=.06)),(.14,s('kit:everyday-props/props-scissors',-10,.5)),(.14,ring(s('imp:Plate_heavy_000',-7,.8),modes('cast',98,1.1,.82,.38,seed=936),.7)),(.14,thump(98,.17,1.1,40)))],-9.5,q='h',mx=1.7)
put('f_monkey',[mix((0,s('kit:mechanical/mechanical-ratchet-light',3,.5,t1=.09)),(.05,s('oga:chain-3',5,.45,t1=.15)),(.10,ring(s('imp:Metal_light_001',2,.6),modes('bell',698,.8,.9,.24,spread=.02,seed=937),.45)),(.10,s('oga:wood_chop-2',2,.7)),(.10,thump(150,.05,.7,80)),(.17,s('rpg:metalClick',4,.4)))],-13.5,mx=.9)
put('f_lnka',[mix((0,s('oga:chain-2',-9,.6,t1=.30)),(.10,ring(s('imp:Metal_heavy_003',-7,1),modes('cast',92,1.2,.82,.42,seed=938),.9)),(.10,thump(94,.17,1.1,40)))],-10,q='h',mx=1.7)
put('f_lnkb',[mix((0,s('oga:chain-3',-1,.55,t1=.22)),(.07,ring(s('imp:Metal_medium_003',-2,.9),modes('cast',168,.8,.84,.26,seed=939),.8)),(.07,thump(136,.08,.9,64)))],-12,q='m',mx=1.1)
put('f_tort',[mix((0,s('kit:time/time-clock',-7,.6,t1=.09)),(.03,lp(s('rpg:creak2',-9,.4,t1=.3),3400)),(.08,ring(s('imp:Plate_heavy_004',-6,.8),modes('cast',118,1.0,.82,.32,seed=940),.8)),(.08,thump(104,.13,1,46)),(.18,s('kit:time/time-clock',-9,.35,t1=.09)))],-11,q='h',mx=1.4)
put('f_bug',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',4,.6,t1=.16)),(.09,s('oga:scissors-2',-3,.7)),(.09,ring(s('oga:spring-4',-5,.6),modes('bar',262,.8,.86,.26,seed=941),.55)),(.09,thump(138,.06,.8,70)))],-13,q='m',mx=1.0)
put('f_pyro',[mix((0,s('oga:campfire-3',2,.45,t1=.35)),(.02,s('kit:whooshes/whoosh-medium-hard',-2,.6)),(.06,ring(s('imp:Metal_medium_001',-4,.8),modes('cast',188,.7,.82,.22,seed=942),.6)),(.06,thump(118,.10,1,50)),(.10,s('oga:hiss-1',3,.35,dec=.2)))],-12,q='h',mx=1.2)
put('f_cuckoo',[mix((0,s('rpg:doorClose_2',4,.7,t1=.12)),(.05,s('oga:wood_chop-2',-5,1)),(.05,ring(s('oga:ding-3',-5,.4,t1=.05),modes('bell',392,1.4,.9,.5,spread=.008,seed=943),.4)),(.05,ring(s('imp:Wood_heavy_001',-3,.8),modes('cast',142,.7,.8,.2,seed=944),.6)),(.05,thump(112,.11,1,48)),(.13,s('rpg:doorClose_2',7,.4,t1=.12)))],-11.5,q='m',mx=1.5)
put('f_dove',[mix((0,s('oga:wing_flap-2',5,.8)),(.05,ring(s('fs:porcelain-5',2,.5),modes('bell',932,.5,.88,.14,spread=.02,seed=945),.35)),(.05,s('oga:wood_chop-2',8,.4)),(.05,thump(180,.04,.4,100)))],-16,mx=.6)
put('f_phantom',[mix((0,s('kit:whooshes/whoosh-slow-hard',2,.8)),(.0,lp(s('oga:breath-2',-6,.35,dec=.4),2600)),(.09,ring(s('rpg:drawKnife1',4,.7),modes('bar',622,1.2,.92,.42,spread=.02,seed=946),.6)),(.09,s('kit:shimmers/shimmer-short-soft',-8,.25)),(.09,thump(126,.06,.6,62)))],-13,q='m',mx=1.4)
put('f_mosq',[mix((0,lp(hp(s('oga:drill-3',7,.40,t1=.26),420),5200)),(.07,s('rpg:knifeSlice2',5,.7)),(.07,ring(s('oga:arrow-1',2,.4),modes('bar',784,.5,.9,.14,seed=947),.35)),(.07,thump(158,.05,.6,84)))],-14,mx=.8)
put('f_wrecker',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-7,.6,t1=.15)),(.04,s('kit:whooshes/whoosh-slow-hard',-6,.7,t0=.06)),(.12,ring(s('oga:clang-3',-8,.9),modes('cast',104,1.3,.84,.46,seed=948),.9)),(.12,ring(s('oga:wrench-2',-5,.6),modes('plate',156,.9,.84,.26,26,seed=949),.5)),(.12,thump(98,.17,1.1,40)))],-9.8,q='h',mx=1.8)
put('f_mourner',[mix((0,lp(s('rpg:creak1',-3,.35,t1=.4),3200)),(.05,s('oga:wood_chop-2',-7,.9)),(.05,ring(s('imp:Bell_heavy_001',-9,.4,t1=.05),modes('bell',146.8,2.2,.92,1.0,spread=.006,seed=950),.7)),(.05,thump(104,.13,.9,44)),(.10,s('oga:chain-3',3,.25,t1=.22)))],-11.5,q='h',mx=2.4)
put('f_sandglass',[mix((0,hp(nz(.34,1800,7000,.30,a=.05,curve=2.2),1200)),(.03,s('kit:whooshes/whoosh-slow-hard',-1,.7,t0=.08)),(.10,ring(s('imp:Glass_heavy_001',-4,.6),modes('plate',330,1.2,.9,.4,28,spread=.016,seed=951),.6)),(.10,ring(s('oga:hammer-3',-4,.6),modes('bar',220,1.0,.86,.36,seed=952),.5)),(.10,thump(116,.10,.9,52)))],-11.5,q='m',mx=1.5)
put('f_hydra',[mix((0,s('oga:hiss-4',-5,.6,dec=.45)),(.0,lp(s('oga:roar-2',2,.40,dec=.4),3600)),(.10,s('kit:everyday-props/props-scissors',-5,.7)),(.10,ring(s('imp:Metal_heavy_000',-4,.8),modes('cast',128,.9,.84,.3,seed=953),.7)),(.10,thump(110,.12,1,48)))],-10.5,q='h',mx=1.5)
# 四回目に足した敵
put('f_snail',[mix((0,lp(s('oga:sawing-2',-14,.45,t1=.30),1500)),(.03,s('kit:whooshes/whoosh-slow-hard',-8,.6,t0=.06)),(.10,ring(s('oga:hammer-1',-8,.9),modes('cast',112,1.0,.82,.34,seed=970),.9)),(.10,ring(s('imp:Metal_heavy_001',-7,.5),modes('plate',148,.7,.8,.2,24,seed=971),.4)),(.10,thump(96,.17,1.1,38)),(.16,ring(s('oga:ding-4',2,.2,t1=.04),modes('bell',740,.9,.88,.3,seed=972),.18)))],-10.5,q='h',mx=1.5)
put('f_angler',[mix((0,lp(s('oga:splash-3',-9,.35,dec=.35),1500)),(.02,s('kit:whooshes/whoosh-slow-hard',-3,.5,t0=.08)),(.06,ring(s('oga:clang-1',-6,.7,t1=.10),modes('cast',176,.7,.84,.22,seed=973),.7)),(.06,s('oga:chop_food-2',-6,.7)),(.075,s('kit:everyday-props/props-scissors',-8,.45)),(.06,thump(112,.10,.9,48)))],-12,q='m',mx=1.1)
put('f_patch',[mix((0,s('oga:arrow-2',-2,.5,t1=.2)),(.02,lp(s('oga:paper-3',-8,.40,t1=.25),2600)),(.06,ring(s('rpg:drawKnife1',7,.45,t1=.06),modes('bar',1046,.7,.92,.20,spread=.014,seed=974),.45)),(.06,s('imp:Punch_heavy_002',-3,.6)),(.06,thump(128,.07,.34,60)))],-14.5,mx=.9)
put('f_tin',[mix((0,s('oga:reload-2',-4,.5,t1=.12)),(.04,ring(s('imp:Tin_medium_002',-1,.9),modes('bar',587,.5,.88,.14,seed=975),.55)),(.04,ring(s('oga:hammer-4',2,.4,t1=.04),modes('cast',830,.3,.84,.08,seed=976),.4)),(.04,thump(142,.05,.28,74)))],-15.5,mx=.7)
put('f_toad',[mix((0,lp(s('oga:frog-3',-13,.8,dec=.5),1900)),(0,lp(hp(s('oga:hiss-2',-7,.35,dec=.35),300),2600)),(.10,ring(s('oga:hammer-5',-9,.9),modes('cast',92,1.0,.82,.36,seed=977),.8)),(.10,s('imp:Plate_heavy_001',-7,.5)),(.10,thump(92,.18,1.15,36)))],-9.5,q='h',mx=1.5)
put('f_metro',[mix((0,s('oga:clock_tick-2',-6,.9,t1=.06)),(.03,ring(s('imp:Wood_heavy_002',-2,.9),modes('bar',330,.8,.84,.22,spread=.01,seed=978),.6)),(.03,s('oga:wood_chop-3',-4,.6)),(.03,ring(s('oga:ding-3',-9,.25,t1=.05),modes('bell',494,1.1,.9,.4,spread=.006,seed=979),.25)),(.03,thump(118,.10,.9,52)))],-12.5,q='m',mx=1.3)
put('f_cat',[mix((0,lp(s('oga:hiss-3',-3,.40,dec=.22),5200)),(.05,s('oga:scissors-3',-2,.6,t1=.18)),(.05,ring(s('rpg:knifeSlice2',2,.7),modes('bar',698,.6,.92,.18,spread=.018,seed=980),.45)),(.10,s('rpg:knifeSlice2',6,.4)),(.05,thump(148,.05,.32,80)))],-14,mx=.8)
put('f_hedge',[mix((0,lp(s('oga:drill-2',-14,.30,t1=.16),1700)),(.05,scatter(9,.16,981,1100,2400,.42)),(.05,s('imp:Punch_heavy_003',-4,.8)),(.05,ring(s('oga:hammer-2',3,.35,t1=.04),modes('bar',1244,.5,.9,.14,spread=.03,seed=982),.3)),(.05,thump(116,.10,.9,50)))],-12.5,q='m',mx=1.0)
put('f_gramo',[mix((0,hp(nz(.30,1400,5200,.22,a=.03,curve=2.),900)),(.0,lp(hp(ring(s('oga:breath-3',-9,.3,t1=.05),modes('bar',233,.9,.55,.34,spread=.02,seed=983),.7,.1),220),1900)),(.08,ring(s('imp:Bell_heavy_002',-6,.5,t1=.05),modes('bell',311,1.5,.9,.55,spread=.008,seed=984),.5)),(.08,ring(s('oga:clang-4',-7,.4,t1=.08),modes('plate',208,.8,.84,.22,24,seed=985),.35)),(.08,thump(108,.11,.9,48)))],-12,q='m',mx=1.6)
put('f_horse',[mix((0,s('oga:chain-4',-5,.30,t1=.18)),(.02,s('oga:wood_chop-4',-3,.55)),(.06,s('oga:wood_chop-4',-5,.6)),(.10,s('oga:wood_chop-1',-7,.9)),(.10,ring(s('imp:Wood_heavy_003',-6,.8),modes('cast',118,.9,.82,.3,seed=986),.7)),(.10,ring(s('oga:chime-3',-7,.25,t1=.05),modes('bell',415.3,1.9,.9,.8,spread=.005,seed=987),.28)),(.10,ring(s('oga:chime-3',-7,.2,t1=.05),modes('bell',622.3,1.6,.9,.7,spread=.005,seed=988),.2)),(.10,thump(100,.15,1.05,42)))],-10.5,q='h',mx=1.9)
put('f_owl',[mix((0,lp(s('oga:wing_flap-1',-7,.45),1500)),(.05,lp(s('kit:whooshes/whoosh-slow-hard',-9,.35,t0=.10),1300)),(.05,ring(s('rpg:drawKnife1',-2,.5,t1=.08),modes('bar',440,.8,.88,.24,spread=.012,seed=989),.4)),(.05,s('imp:Punch_heavy_001',-6,.7)),(.05,thump(106,.12,.95,46)))],-14,q='m',mx=1.1)
put('f_gale',[mix((0,lp(s('oga:wind-2',-7,.45,t1=.40,dec=.35),1800)),(0,s('kit:whooshes/whoosh-slow-hard',-10,.7,t0=.04)),(.12,ring(s('oga:hammer-5',-10,.9),modes('cast',84,1.2,.8,.42,seed=990),.8)),(.12,lp(s('oga:ground_slam-3',-5,.6,dec=.35),2600)),(.14,lp(s('oga:sawing-1',-16,.35,t1=.30),1200)),(.12,thump(90,.18,1.15,36)))],-9.5,q='h',mx=1.7)
put('f_crow',[mix((0,s('oga:wing_flap-2',1,.45)),(0,lp(s('oga:crow-1',-7,.28,t1=.22,dec=.16),3200)),(.04,s('oga:scissors-4',-3,.7,t1=.14)),(.04,ring(s('rpg:knifeSlice2',4,.6),modes('bar',880,.6,.92,.18,spread=.02,seed=991),.45)),(.04,thump(154,.05,.28,84)))],-14.5,mx=.8)
put('f_angel',[mix((0,lp(s('oga:ice-3',-12,.40,t1=.30),1700)),(.04,lp(s('kit:whooshes/whoosh-slow-hard',-6,.5,t0=.08),3000)),(.08,ring(s('imp:Bell_heavy_003',-3,.5,t1=.05),modes('bell',261.6,2.2,.9,.95,spread=.005,seed=992),.55)),(.08,s('oga:ground_slam-1',-3,.6,dec=.18)),(.08,ring(s('oga:hammer-3',-6,.5),modes('plate',196,.8,.82,.24,24,seed=993),.4)),(.08,thump(104,.13,1,44)))],-11.5,q='h',mx=2.2)
put('f_rhino',[mix((0,lp(s('oga:roar-3',-9,.35,dec=.4),2200)),(.0,s('kit:mechanical/mechanical-ratchet-heavy',-12,.4,t1=.12)),(.05,s('kit:whooshes/whoosh-slow-hard',-9,.7,t0=.06)),(.14,ring(s('oga:clang-3',-10,1),modes('cast',78,1.5,.84,.52,seed=994),1.)),(.14,ring(s('imp:Plate_heavy_002',-8,.8),modes('plate',112,1.1,.82,.34,28,seed=995),.6)),(.14,thump(88,.20,1.2,34)))],-8.8,q='h',mx=2.1)
put('f_orrery',[mix((0,s('kit:whooshes/whoosh-slow-hard',-6,.7)),(.0,lp(s('oga:drill-1',-12,.35,t1=.5),1800)),(.10,ring(s('imp:Metal_heavy_000',-5,.8,t1=.05),modes('bell',174.6,2.6,.93,1.2,spread=.006,seed=960),.8)),(.10,ring(s('oga:ding-3',-2,.4,t1=.05),modes('bell',523.3,1.8,.92,.8,spread=.01,seed=961),.35)),(.10,thump(98,.16,1,40)),(.20,s('kit:shimmers/shimmer-short-soft',-10,.3)))],-10,q='h',mx=2.6,tail=.8)
put('f_drake',[mix((0,lp(s('oga:roar-2',-6,1,dec=1.0),3000)),(0,s('oga:hiss-4',-9,.35,dec=.6)),(.06,s('kit:whooshes/whoosh-slow-hard',-10,.8,t0=.05)),(.14,ring(s('imp:Plate_heavy_003',-7,1),modes('cast',86,1.6,.85,.6,seed=962),.9)),(.14,thump(90,.20,1.1,36)),(.20,s('oga:chain-2',-9,.4,t1=.4)))],-8.5,q='h',mx=2.6,tail=1.2)
put('f_prior',[mix((0,s('kit:whooshes/whoosh-slow-hard',-3,.8,t0=.06)),(.0,s('oga:chain-3',-6,.3,t1=.2)),(.12,ring(s('rpg:drawKnife1',-5,.8),modes('bar',196,1.8,.9,.7,spread=.012,seed=963),.8)),(.12,ring(s('imp:Metal_heavy_003',-4,.8),modes('plate',118,1.4,.86,.5,30,seed=964),.6)),(.12,thump(102,.14,1.1,44)))],-10,q='h',mx=2.0,tail=.6)
put('f_king',[mix((0,s('oga:hiss-4',-12,.40,dec=.9)),(0,lp(s('oga:roar-2',-9,.75,dec=1.0),2600)),(.04,lp(s('oga:drill-1',-19,.5,t1=.7),900)),(.16,ring(s('imp:Plate_heavy_003',-9,1),modes('cast',74,1.8,.86,.7,seed=242),1.)),(.16,thump(92,.20,1,36)),(.22,s('oga:clang-3',-7,.4)))],-8,q='h',mx=3.0,tail=1.4)
put('pow',[mix((0,s('oga:hiss-1',-9,.5)),(0,wind(-6,7,.06,.04,.6)),(.05,ring(s('oga:hammer-2',-8,.5),modes('cast',150,.6,.8,.2,seed=243),.5)))],-17,mx=.9)
# ---- 塔
put('toll',[mix((0,ring(s('oga:hammer-1',-12,.7),modes('bell',98,6.0,.96,3.4,spread=.006,seed=250),1.,.12)),(0,ring(s('imp:Bell_heavy_000',-9,.4),modes('bell',49.2,5.5,.7,3.0,spread=.006,seed=251),.35,0)),(0,thump(70,.12,.4,48)))],-15,q='m',mx=4.6,tail=1.6)
def stone(d=2.4):
    """塔の響き: 石の壁の早い返りと、高い音から先に消える残響"""
    out=[]
    for ch in(0,1):
        r=np.random.default_rng(300+ch); n=int(d*SR); t=np.arange(n)/SR; x=np.zeros(n)
        for lo,hi,rt,g in((90,300,2.3,.75),(300,900,2.1,1.0),(900,2400,1.6,.92),(2400,6000,1.0,.62),(6000,14000,.55,.34)): b=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),r.normal(0,1,n)); x+=b/b.std()*g*10**(-3*t/rt)
        x*=np.minimum(1,(t/.045)**1.4); x*=.055
        for k in range(26): q=.007+.085*r.uniform()**1.1; a=.42*np.exp(-q/.040)*r.choice([-1,1]); i=int(q*SR); w=int(r.uniform(3,14)); x[i:i+w]+=a*np.hanning(w+2)[1:-1]
        out.append(fade(x,.0002,.5))
    return np.stack(out,1)
def ambient(d=22.):
    """止まらない時計の腹の中。遠い歯車の唸り、風、ゆっくりした刻み"""
    ex=2.5; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(2.4); o=np.zeros((n,2)); r=np.random.default_rng(400)
    for ch in(0,1):
        w=r.normal(0,1,n); lo=sosfilt(butter(2,[45/(SR/2),150/(SR/2)],'band',output='sos'),w); lo=lo/lo.std()*(.62+.38*np.sin(6.2832*t/d*3+ch)); md=sosfilt(butter(2,[180/(SR/2),620/(SR/2)],'band',output='sos'),r.normal(0,1,n)); md=md/md.std()*(.30+.22*np.sin(6.2832*t/d*2+1.3+ch*.9)); o[:,ch]+=lo*.050+md*.014
    dr=lp(raw('oga:drill-3')[int(.2*SR):int(1.6*SR)],2500); dr=pit(dr,-20); dr=dr/np.abs(dr).max(); L=len(dr)-4000; g=np.zeros(n); p=0
    while p<n: k=min(len(dr),n-p); w=np.ones(len(dr)); w[:4000]=np.linspace(0,1,4000); w[-4000:]=np.linspace(1,0,4000); g[p:p+k]+=(dr*w)[:k]; p+=L
    dry=np.zeros((n,2)); dry+=g[:,None]*.020; bt=d/22
    tk=mix((0,s('kit:time/time-clock',-13,.8,t1=.10)),(0,ring(s('oga:hammer-2',-12,.6),modes('cast',118,.7,.8,.22,seed=410),.6))); tc=mix((0,s('kit:time/time-clock',-15,.7,t1=.10)),(0,ring(s('oga:hammer-2',-14,.6),modes('cast',104,.7,.8,.22,seed=411),.6))); wet=np.zeros((n,2))
    for i in range(int((d+ex)/bt)):
        q=tk if i%2==0 else tc; a=int(i*bt*SR); k=min(len(q),n-a)
        if k>0: wet[a:a+k,0]+=q[:k]*.30;wet[a:a+k,1]+=q[:k]*.22
    for q,at,g0,pn in((lp(s('oga:chain-3',-12,1),4500),6.4,.10,.8),(lp(s('rpg:creak1',-14,1),1500),12.6,.16,.25),(ring(s('imp:Plate_heavy_001',-10,.8),modes('cast',86,1.6,.8,.6,seed=412),1.),17.2,.12,.6)): a=int(at*SR); k=min(len(q),n-a); wet[a:a+k,0]+=q[:k]*g0*(1-pn);wet[a:a+k,1]+=q[:k]*g0*pn
    dry+=wet*.20; m=wet.sum(1); W=np.stack([fftconvolve(wet[:,c]*.7+m*.3,ir[:,c])[:n] for c in(0,1)],1); y=o+dry+W*1.0; N=int(d*SR); X=int(ex*SR); f=np.linspace(0,1,X)[:,None]; z=y[:N].copy(); z[:X]=y[:X]*np.sqrt(f)+y[N:N+X]*np.sqrt(1-f); return z/np.abs(z).max()*.42
def furnace(d=24.):
    """地下の炉。低い唸り、火のはぜる音、遠くの槌と鎖"""
    ex=2.5; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(2.0); r=np.random.default_rng(500); o=np.zeros((n,2)); br=.72+.28*np.sin(6.2832*t/d*4-.6)
    for ch in(0,1):
        w=r.normal(0,1,n); B=lambda lo,hi:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),w)); fl=lp(r.normal(0,1,n),3.2,2); fl=1+.42*fl/fl.std()*.5
        o[:,ch]+=B(38,120)*.052*br+B(120,420)*.021*br*fl+B(420,1500)*.0052*fl*(br**2)
    def bed(k,st,cut):
        x=pit(raw(k),st); x=lp(hp(x,240),cut); x=x/np.sqrt(np.mean(x*x)); m=int(.5*SR); L=len(x)-m; g=np.zeros(n+len(x)); w=np.ones(len(x)); w[:m]=np.sqrt(np.linspace(0,1,m)); w[-m:]=np.sqrt(np.linspace(1,0,m)); p=-int(r.uniform(0,L))
        while p<n:
            a=max(0,p); q=(x*w)[a-p:]; g[a:a+len(q)]+=q[:len(g)-a]; p+=L
        return g[:n]
    cf=[bed(f'oga:campfire-{i}',s_,c) for i,s_,c in((1,-7,4200),(2,-10,3200),(3,-5,5200))]; cf=[np.tanh(x*.5)/.5 for x in cf]; dry=np.stack([cf[0]*.030+cf[1]*.022,cf[2]*.024+cf[1]*.022],1); wet=np.zeros((n,2))
    hm=lambda f,sd:mix((0,ring(s('oga:hammer-1',-7,.8),modes('bar',f,1.3,.84,.40,seed=sd),.8)),(0,ring(s('imp:Metal_medium_002',-6,.6),modes('plate',f*.62,.9,.8,.25,seed=sd+1),.35)))
    for q,at_,g0,pn in((hm(330,520),3.1,.085,.8),(hm(318,522),4.35,.065,.8),(hm(330,520),14.2,.075,.2),(lp(s('oga:chain-3',-13,1),4200),9.0,.080,.25),(lp(s('rpg:creak1',-15,1),1400),18.6,.13,.7),(ring(s('imp:Plate_heavy_001',-11,.8),modes('cast',78,1.8,.8,.7,seed=524),1.),20.9,.11,.4)): a=int(at_*SR); k=min(len(q),n-a); q=lp(q,3600); wet[a:a+k,0]+=q[:k]*g0*.5*(1-pn); wet[a:a+k,1]+=q[:k]*g0*.5*pn
    m=wet.sum(1); W=np.stack([fftconvolve(wet[:,c]*.7+m*.3,ir[:,c])[:n] for c in(0,1)],1); y=o+dry+wet*.12+W; N=int(d*SR); X=int(ex*SR); f=np.linspace(0,1,X)[:,None]; z=y[:N].copy(); z[:X]=y[:X]*np.sqrt(f)+y[N:N+X]*np.sqrt(1-f); return z/np.abs(z).max()*.42
# 盤がせり上がる: 鎖を巻く爪と、石を擦る低い音
def rise(sd):
    L=[(0,ring(s('imp:Plate_heavy_002',-9,.9),modes('cast',92,1.2,.84,.5,seed=sd),.9)),(0,thump(92,.14,.9,40))]; t=.16; i=0
    while t<2.35: L.append((t,s('kit:mechanical/mechanical-ratchet-heavy',-8+rng.uniform(-.6,.6),.42+.10*math.sin(t*1.3),t1=.06))); L.append((t,ring(s('oga:hammer-5',-12,.3,t1=.03),modes('cast',168*(1+.02*(i%3)),.30,.75,.07,seed=sd+i%5),.30))); t+=.118+.05*max(0,1-t*3)+.08*max(0,t-1.9); i+=1
    n=int(2.6*SR); u=np.arange(n)/SR; g=lp(hp(rng.normal(0,1,n),45),210); g=g/g.std()*.11*np.minimum(1,u/.35)*np.minimum(1,(2.6-u)/.7); return mix(*L,(0,g),(.1,lp(s('oga:chain-3',-13,.36),4200)),(1.1,lp(s('oga:chain-2',-14,.32),4200)),(.3,lp(s('rpg:creak2',-14,.26),1800)))
put('rise',[rise(540)],-15,q='h',mx=2.8,tail=.4)
# ふいごの一押し
put('puf',[mix((0,(lambda x,u:lp(hp(x,170),1150)*np.sin(np.pi*np.minimum(1,u/1.25))**1.4)(rng.normal(0,1,int(1.25*SR)),np.arange(int(1.25*SR))/SR)*1.),(0,lp(s('oga:breath-2',-12,.30),1400)),(0,lp(s('rpg:creak3',-13+i,.16),1500))) for i in V(2)],-31,mx=1.3,tail=.3)
def belfry(d=26.):
    """鐘楼。鎧窓を抜ける風、梁と綱のきしみ、ずっと下で刻む歯車"""
    ex=2.5; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(2.6); r=np.random.default_rng(620); o=np.zeros((n,2))
    def slow(f,sd):
        g=np.random.default_rng(sd); K=int(n/SR*f*2)+4; T_=np.cumsum(g.uniform(.5,1.7,K)); T_=(T_-T_[0])/(T_[-1]-T_[0])*n/SR; x=np.interp(t,T_,g.normal(0,1,K)); x=lp(x,max(.5,f*2.5),1); return (x-x.mean())/x.std()
    gust=np.exp(.62*slow(.16,31)).clip(.22,2.6); air=[(lambda x:x/x.std())(sosfilt(butter(1,[180/(SR/2),620/(SR/2)],'band',output='sos'),r.normal(0,1,n))) for _ in(0,1)]; bp=lambda lo,h_:[(lambda x:x/x.std())(sosfilt(butter(1,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))) for _ in(0,1)]; low=bp(60,150); hi=bp(1100,3200)
    for ch in(0,1): o[:,ch]+=air[ch]*.027*gust**1.35+low[ch]*.016*gust+hi[ch]*.0042*gust**2
    # 隙間で細く鳴る風。高さがゆっくり揺れる三本
    w0=r.normal(0,1,n)
    for f0,g0,pn,sd in((392,.0062,.25,41),(523,.0040,.75,42),(294,.0068,.5,43)):
        f=f0*2**(slow(.22,sd)*.075); ph=np.cumsum(f)/SR*6.2832; b=lp(r.normal(0,1,n),26,2); b2=lp(r.normal(0,1,n),26,2); q=(b/b.std()*np.cos(ph)+b2/b2.std()*np.sin(ph))*(gust**2.0)*np.clip(.5+slow(.12,sd+9)*.8,0,1.6); q=lp(q,2400,2); o[:,0]+=q*g0*(1-pn)*1.4; o[:,1]+=q*g0*pn*1.4
    wet=np.zeros((n,2)); L=[(lp(s('rpg:creak1',-11,1),1300),2.6,.050,.3),(lp(s('rpg:creak2',-13,1),1200),8.8,.044,.75),(lp(s('rpg:creak3',-12,1),1200),17.9,.046,.55),(lp(s('oga:chain-3',-13,1),3000),13.1,.05,.2)]
    for i in range(int(d/1.3)): L.append((lp(s('imp:Metal_medium_002',-13,.5,t1=.09),900),.4+i*1.3,.042 if i%2 else .030,.62))
    for q,at_,g0,pn in L: a=int(at_*SR); k=min(len(q),n-a); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    m=wet.sum(1); Z=np.stack([fftconvolve(wet[:,c]*.7+m*.3,ir[:,c])[:n] for c in(0,1)],1); y=o+wet*.10+Z; N=int(d*SR); X=int(ex*SR); f=np.linspace(0,1,X)[:,None]; z=y[:N].copy(); z[:X]=y[:X]*np.sqrt(f)+y[N:N+X]*np.sqrt(1-f); return z/np.abs(z).max()*.36
# 遠くで鳴る大鐘。打つ瞬間は柔らかく、胴の唸りが長い
put('bell2',[lp(mix((0,ring(s('oga:hammer-1',-16,.35),modes('bell',73.4,6.5,.80,3.6,spread=.007,seed=640),1.,.05)),(0,ring(s('imp:Bell_heavy_000',-13,.25),modes('bell',36.7,6.,.6,3.0,spread=.007,seed=641),.30,0)),(0,thump(62,.16,.30,44))),2100,2)],-25,q='m',mx=5.6,tail=2.2)
def dialamb(d=25.):
    """文字盤の裏。硝子の向こうの風、低く回る機械、ときどき遠くで動く歯車。大きな刻みは入れない（振り子に合わせて tok を鳴らす）"""
    ex=2.5; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(3.0); r=np.random.default_rng(720); bp=lambda lo,h_:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n)))
    K=int(n/SR/3)+4; T_=np.linspace(0,n/SR,K); g=np.exp(.45*np.interp(t,T_,r.normal(0,1,K))); g=lp(g,.8,1); o=np.zeros((n,2))
    for ch in(0,1): o[:,ch]+=bp(150,460)*.0105*g+bp(60,130)*.020+bp(600,1400)*.0018*g**2
    # 低く回る機械: 一秒に数回の、ごく弱いうねり
    hum=bp(88,112)*(.6+.4*np.sin(6.2832*t*1.04))*.022+bp(176,214)*(.6+.4*np.sin(6.2832*t*2.08+1))*.010; o+=hum[:,None]
    wet=np.zeros((n,2)); L=[]
    for at_,m_,pn in((3.2,7,.72),(11.6,9,.25),(19.4,6,.6)):  # 小さな歯車がひとしきり回って止まる
        for i in range(m_): L.append((lp(s('imp:Metal_medium_002',-6+(i%3)*.6,.5,t1=.05),2600),at_+i*.115*(1+.035*i),.040*(1-.05*i),pn))
    L+=[(lp(s('rpg:creak2',-12,1),1200),7.6,.030,.35),(ring(s('imp:Plate_heavy_001',-12,.6),modes('cast',74,1.8,.7,.8,seed=724),1.),15.8,.075,.5),(ring(s('oga:hammer-5',-14,.3,t1=.03),modes('bar',262,1.6,.6,.7,seed=725),.6),22.6,.030,.3)]
    for q,at_,g0,pn in L: a=int(at_*SR); k=min(len(q),n-a); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    m=wet.sum(1); Z=np.stack([fftconvolve(wet[:,c]*.7+m*.3,ir[:,c])[:n] for c in(0,1)],1); y=o+wet*.15+Z; N=int(d*SR); X=int(ex*SR); f=np.linspace(0,1,X)[:,None]; z=y[:N].copy(); z[:X]=y[:X]*np.sqrt(f)+y[N:N+X]*np.sqrt(1-f); return z/np.sqrt(np.mean(z**2))*.026
TAU_=6.283185307
def bedof(k,st,n,r,lo,hi,m=.6):
    """録音を高さを変えて切れ目なく敷く"""
    x=pit(raw(k),st); x=lp(hp(x,lo),hi); x=x/np.sqrt(np.mean(x*x)); m=min(int(m*SR),len(x)//3); L=len(x)-m; g=np.zeros(n+len(x)); w=np.ones(len(x)); w[:m]=np.sqrt(np.linspace(0,1,m)); w[-m:]=np.sqrt(np.linspace(1,0,m)); p=-int(r.uniform(0,L))
    while p<n:
        a=max(0,p); q=(x*w)[a-p:]; g[a:a+len(q)]+=q[:len(g)-a]; p+=L
    return g[:n]
def closing(y,wet,ir,n,d,ex,dryk,rms):
    m=wet.sum(1); Z=np.stack([fftconvolve(wet[:,c]*.7+m*.3,ir[:,c])[:n] for c in(0,1)],1); y=y+wet*dryk+Z; N=int(d*SR); X=int(ex*SR); f=np.linspace(0,1,X)[:,None]; z=y[:N].copy(); z[:X]=y[:X]*np.sqrt(f)+y[N:N+X]*np.sqrt(1-f); return z/np.sqrt(np.mean(z**2))*rms
def millamb(d=25.13):
    """水車の間。石の奥で落ち続ける水、板が水を受ける音、軸のきしみ、天井からの滴"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(3.2); r=np.random.default_rng(820); bp=lambda lo,h_:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    A=[bedof('oga:water_flow-1',-8,n,r,120,2600),bedof('oga:water_flow-2',-11,n,r,120,2000),bedof('oga:rain-2',-9,n,r,260,3800),bedof('oga:water_flow-3',-6,n,r,160,2400)]; A=[np.tanh(x*.45)/.45 for x in A]
    sw=1+.16*np.sin(6.2832*t/d*2)+.10*np.sin(6.2832*t/d*5+1)
    o[:,0]+=(A[0]*.0125+A[2]*.0085+A[1]*.008)*sw+bp(42,130)*.024; o[:,1]+=(A[3]*.0065+A[2]*.0050+A[1]*.0085)*sw+bp(42,130)*.020
    wet=np.zeros((n,2)); L=[]; bt=TAU_/24/.30   # 板が一枚まわるごとの間（stages.js の回りと同じ）
    for i in range(int((d+ex)/bt)):
        a=i*bt+r.uniform(-.02,.02); L.append((lp(s(f'oga:splash-{1+i%4}',-9+r.uniform(-1,1),.8,t1=.45),1700),a,.030*r.uniform(.6,1.15),.32)); L.append((lp(s('imp:Wood_heavy_00%d'%(i%5),-9+r.uniform(-.7,.7),.7,t1=.16),850),a+.05,.026*r.uniform(.7,1.1),.34))
    for a,k,p,g,pn in((2.2,'rpg:creak1',-13,.040,.4),(9.4,'rpg:creak3',-14,.034,.45),(15.1,'rpg:creak1',-12,.034,.35),(21.3,'rpg:creak2',-14,.040,.4)): L.append((lp(s(k,p,1),1300),a,g,pn))
    for i in range(15):   # 滴。落ちる所で高さが違う
        a=r.uniform(.3,d+ex-1); f=r.choice([620,740,880,990,1180])*r.uniform(.97,1.03); u=np.arange(int(.16*SR))/SR; q=np.sin(6.2832*(f*u+f*1.1*u*u))*np.exp(-u/.022)*(1-np.exp(-u/.0012)); L.append((q,a,.011*r.uniform(.4,1.2),r.uniform(.15,.9))); L.append((lp(s('kit:foley/props-drip' if 0 else 'kit:everyday-props/props-drip',-4+r.uniform(-3,3),.6),2600),a,.010*r.uniform(.4,1.),r.uniform(.2,.8)))
    for a,g in((6.3,.03),(18.4,.03)): L.append((ring(s('imp:Plate_heavy_001',-13,.6),modes('cast',68,2.0,.7,.8,seed=825),1.),a,g,.7))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.25,.026)
def tombamb(d=26.):
    """人形塚。ほとんど無音。低い空気、天井の鎖がゆっくり送られる音、木の割れる音、遅れて刻む一歯"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(3.6); r=np.random.default_rng(920); bp=lambda lo,h_:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    K=int(n/SR/3.5)+4; g=np.exp(.42*np.interp(t,np.linspace(0,n/SR,K),r.normal(0,1,K))); g=lp(g,.7,1)
    for ch in(0,1): o[:,ch]+=bp(48,140)*.024*(.8+.2*g)+bp(170,420)*.0070*g+bp(700,1700)*.0011*g**2
    fl=bedof('oga:campfire-2',-3,n,r,500,3800); fl=np.tanh(fl*.6)/.6; o[:,0]+=fl*.0030; o[:,1]+=fl*.0016   # 灯の、かすかなはぜ
    wet=np.zeros((n,2)); L=[]
    for i in range(int((d+ex)/1.625)):   # 送り鎖。一目ずつ
        a=i*1.625+r.uniform(-.03,.03); L.append((lp(s('kit:mechanical/mechanical-ratchet-heavy',-10+r.uniform(-.5,.5),.7,t1=.06),2100),a,.030*r.uniform(.75,1.1),.62+.2*math.sin(i*.8))); L.append((lp(s(f'oga:chain-{2+i%2}',-14,.6,t1=.5),2300),a+.04,.014*r.uniform(.5,1.1),.62+.2*math.sin(i*.8)))
    for i in range(6): a=i*5.; L.append((mix((0,ring(s('oga:hammer-5',-9,.4,t1=.03),modes('cast',172,.7,.7,.16,seed=930),.8)),(0,s('kit:mechanical/mechanical-ratchet-heavy',-7,.4,t1=.05))),a+.30,.036,.36))
    for a,k,p,g0,pn in((3.7,'rpg:creak2',-11,.050,.75),(12.2,'rpg:creak1',-13,.055,.25),(19.5,'rpg:creak3',-12,.040,.6)): L.append((lp(s(k,p,1),1500),a,g0,pn))
    for a,j,g0,pn in((8.1,0,.060,.8),(16.0,3,.045,.2),(23.4,1,.050,.55)): L.append((lp(s(f'imp:Wood_medium_00{j}',-8,.9),1700),a,g0,pn)); L.append((lp(s(f'imp:Wood_light_00{j}',-6,.6),2200),a+.13,g0*.4,pn))
    L.append((ring(s('imp:Plate_heavy_001',-14,.6),modes('cast',58,2.4,.7,1.0,seed=935),1.),14.3,.055,.5))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.22,.023)

def silkamb(d=25.):
    """糸繰りの間。縒りをかける芯の低い回転、糸の擦れる細い音、木の糸巻きが当たる音、張った糸がたまに鳴る"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(2.6); r=np.random.default_rng(1020); bp=lambda lo,h_:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    sl=.80+.20*np.sin(6.2832*t/d*2+.4); w1=.5+.5*np.sin(6.2832*t*(83/d)); w2=.5+.5*np.sin(6.2832*t*(83/d)+2.2)   # 芯の回り。一秒に三度あまり
    for ch,w,pn in((0,w1,1.),(1,w2,.66)): o[:,ch]+=(bp(120,260)*.021*(.55+.45*w)+bp(300,760)*.0060*(.35+.65*w**2)+bp(1500,3600)*.0013*(.3+.7*w**2)*sl)*sl*pn+bp(44,120)*.018
    wet=np.zeros((n,2)); L=[]; a=.7; i=0
    while a<d+ex-1:   # 糸巻き。二つ続けて軽く当たる
        p=r.uniform(.2,.85); k=r.integers(5); L+=[(lp(s(f'imp:Wood_light_00{k}',-7+r.uniform(-1,1),.8),2000),a,.026*r.uniform(.6,1.1),p),(lp(s(f'imp:Wood_light_00{(k+2)%5}',-8+r.uniform(-1,1),.7),1700),a+.16+r.uniform(0,.05),.018*r.uniform(.6,1.1),p)]; a+=2.05+r.uniform(-.35,.75); i+=1
    def pluck(f,T):   # 張った糸を弾いた時の振動を、輪にした遅れで計算する
        N=int(SR/f); b=lp(r.normal(0,1,N*3),1500)[N:2*N]; m=int(T*SR); y=np.zeros(m+N); y[:N]=b/np.abs(b).max()
        for q in range(N,m+N,N): e=min(q+N,m+N); z=y[q-N:e-N]; y[q:e]=.991*(.5*z+.5*np.roll(z,1))
        u=np.arange(len(y))/SR; return fade((lp(y,380)+lp(y,1300)*np.exp(-u/.13)*.55)*np.exp(-u/.75),.004,.4)
    for a,f,g,p in((4.6,98.,.050,.3),(4.95,147.,.030,.35),(13.4,110.,.045,.7),(20.2,87.3,.050,.4),(20.5,130.8,.028,.45)): L.append((pluck(f,2.4),a,g*.42,p))
    for a,k,p,g,pn in((8.8,'rpg:creak3',-10,.030,.25),(17.0,'rpg:creak1',-9,.032,.75),(23.1,'rpg:creak2',-12,.030,.5)): L.append((lp(s(k,p,1),1700),a,g,pn))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.22,.024)
def hallamb(d=25.):
    """歯車の広間。広い硝子張りの間にこもる低い回転、綱と鉄骨のきしみ、遠い鎖。刻みは入れない（輪が進む時に gok を鳴らす）"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(3.2); r=np.random.default_rng(1130); bp=lambda lo,h_:(lambda x:x/x.std())(sosfilt(butter(2,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    sl=.78+.22*np.sin(6.2832*t/d*2+.9); w=.5+.5*np.sin(6.2832*t*(20/d))
    for ch,pn in((0,1.),(1,.86)): o[:,ch]+=bp(46,120)*.026*sl+bp(130,330)*.0135*(.55+.45*w)*sl*pn+bp(380,900)*.0036*(.4+.6*np.sin(6.2832*t/d*3+1.7*ch)**2)
    wet=np.zeros((n,2)); L=[]
    for a,k,p,g,pn in((3.1,'rpg:creak1',-13,.036,.22),(9.7,'oga:chain-3',-11,.020,.80),(14.9,'rpg:creak3',-12,.032,.70),(21.4,'rpg:creak2',-14,.034,.35)): L.append((lp(s(k,p,1),1700),a,g,pn))
    for a,f,g,pn in((6.2,86,.030,.7),(12.3,74,.034,.3),(18.6,92,.028,.55)): L.append((lp(ring(s('imp:Plate_heavy_001',-10,.8),modes('cast',f,1.7,.75,.6,seed=int(f)+900),1.),900),a,g,pn))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.22,.024)
def scoreamb(d=26.):
    """譜の間。吹子がゆっくり息をする音、帯が送られて擦れる音、櫛の爪、遠い笛の息だけの低い音"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(3.4); r=np.random.default_rng(1120); bp=lambda lo,h_,o_=2:(lambda x:x/x.std())(sosfilt(butter(o_,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    P=5.2; u=(t%P)/P; br=np.where(u<.46,np.sin(np.pi*u/.46)**1.3,.72*np.sin(np.pi*np.clip((u-.50)/.48,0,1))**1.5)   # 吸って、吐く
    for ch in(0,1): o[:,ch]+=bp(130,520)*.0165*(.16+.84*br)+bp(520,1500)*.0032*(.08+.92*br**1.5)+bp(44,115)*.020
    pp=.5+.5*np.sin(6.2832*t*37/d); o+=(bp(900,2700)*.0019*(.35+.65*pp**2))[:,None]*np.array([[1.,.6]])
    b0=lambda f,at_,T:(lambda e:lp(sum(bp(f*k*.985,f*k*1.015,1)*g for k,g in((1,1.),(2,.38),(3,.16))),1400)*e)(np.clip((t-at_)/1.1,0,1)**1.5*np.clip((at_+T-t)/1.6,0,1)**1.5)
    for f,a,T,g,pn in((82.4,3.0,6.0,.0125,.62),(110.,14.8,5.4,.0100,.70)): q=b0(f,a,T); o[:,0]+=q*g*(1-pn)*1.5; o[:,1]+=q*g*pn*1.5
    wet=np.zeros((n,2)); L=[]
    for i in range(int((d+ex)/.7027)):   # 送りの爪
        a=i*.7027+r.uniform(-.012,.012); L.append((lp(s('kit:mechanical/mechanical-ratchet-light',-8+r.uniform(-.6,.6),.6,t1=.05),1900),a,.0155*r.uniform(.6,1.1),.34))
    for a,f,g in((1.6,146.8,1.),(2.3,220.,.7),(3.7,174.6,.8),(9.5,130.8,1.),(10.2,196.,.7),(11.6,146.8,.7),(18.0,110.,1.),(18.7,164.8,.75),(20.1,220.,.6),(21.5,146.8,.8)): L.append((lp(ring(s('oga:hammer-5',-8,.4,t1=.02),modes('bar',f,2.6,.52,.95,seed=int(1130+f)),1.,.05),1500),a*1.0,.021*g*r.uniform(.8,1.1),.36))
    for a,g in((7.4,.040),(16.9,.034)): L.append((lp(s('rpg:creak1',-14,1),1200),a,g,.6))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.20,.024)
def astralamb(d=26.):
    """星見の間。高い天井の静かな空気、歯車で送られる望遠鏡、天球儀の軸、硝子の触れるような遠い音"""
    ex=3.4; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(4.2); r=np.random.default_rng(1220); bp=lambda lo,h_,o_=2:(lambda x:x/x.std())(sosfilt(butter(o_,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    K=int(n/SR/4)+4; g=np.exp(.40*np.interp(t,np.linspace(0,n/SR,K),r.normal(0,1,K))); g=lp(g,.6,1)
    for ch in(0,1): o[:,ch]+=bp(48,130)*.021+bp(200,560)*.0072*g+bp(1200,2800)*.0010*g**2
    # 天井の丸みで、低く長く残る響き。息だけの音で、はっきりした高さは持たせない
    for f,a0,T,gg,pn in((110.,2.,8.,.0085,.4),(164.8,11.,7.,.0052,.65),(98.,18.5,6.5,.0080,.35)): e=np.clip((t-a0)/2.4,0,1)**1.5*np.clip((a0+T-t)/3.,0,1)**1.5; q=lp(bp(f*.97,f*1.03,1)+bp(f*1.94,f*2.06,1)*.30,900)*e; o[:,0]+=q*gg*(1-pn)*1.6; o[:,1]+=q*gg*pn*1.6
    wet=np.zeros((n,2)); L=[]
    for i in range(int((d+ex)/1.3)):   # 時計仕掛けの送り。軽くて、乾いた一歯
        a=i*1.3+r.uniform(-.01,.01); L.append((lp(mix((0,s('kit:mechanical/mechanical-ratchet-light',-5+(i%2)*.8,.6,t1=.05)),(0,ring(s('oga:hammer-5',-6,.25,t1=.02),modes('cast',(286,262)[i%2],.35,.7,.09,seed=1221+i%2),.5))),2600),a,.0175*r.uniform(.75,1.1),.72))
    for a,m_,pn in((6.4,6,.70),(19.8,5,.74)):   # 望遠鏡がひと目ぶん動く
        for i in range(m_): L.append((lp(s('imp:Metal_medium_002',-5+(i%2)*.7,.5,t1=.05),2200),a+i*.14*(1+.05*i),.024*(1-.08*i),pn))
    for a,f,g0,pn in((4.1,523.3,.0078,.25),(12.6,392.,.0088,.32),(13.4,587.3,.0058,.28),(22.9,440.,.0072,.24)): L.append((lp(ring(s('oga:hammer-5',-3,.3,t1=.015),modes('bell',f,3.2,.45,1.3,spread=.006,seed=int(1230+f)),1.,.03),2400),a,g0,pn))
    for a,k,p,g0,pn in((9.6,'rpg:creak2',-12,.030,.4),(16.4,'rpg:creak1',-13,.034,.62)): L.append((lp(s(k,p,1),1300),a,g0,pn))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.20,.023)
def sailamb(d=27.):
    """風車の間。吹き抜ける風、羽根が通り過ぎるたびのうなり、木の大歯車の歯が当たる音、帆布のはためき"""
    ex=3.; n=int((d+ex)*SR); t=np.arange(n)/SR; ir=stone(1.7); r=np.random.default_rng(1320); bp=lambda lo,h_,o_=1:(lambda x:x/x.std())(sosfilt(butter(o_,[lo/(SR/2),h_/(SR/2)],'band',output='sos'),r.normal(0,1,n))); o=np.zeros((n,2))
    gu=np.exp(.42*(np.sin(6.2832*t/d*2+.5)*.7+np.sin(6.2832*t/d*5+2.)*.45+np.sin(6.2832*t/d*7+4.)*.3)); P=d/4; ph=(t%P)/P; sw=np.exp(-((ph-.5)/.155)**2)   # 羽根一枚が通る間
    for ch in(0,1): dl=.10*(1 if ch else -1); w=np.exp(-((ph-.5-dl*.5)/.155)**2); o[:,ch]+=bp(150,520)*.0190*gu**1.3+bp(50,130)*.018*gu+bp(700,2200)*.0040*gu**2+bp(70,260,2)*.040*w*gu+bp(420,1100)*.0085*w**1.5*gu
    fl=np.abs(lp(r.normal(0,1,n),9,2)); fl=fl/fl.std(); o+=(bp(260,1500)*fl*.0032*(.25+sw)*gu)[:,None]*np.array([[1.,.7]])   # 帆布
    wet=np.zeros((n,2)); L=[]; a=.2; i=0
    while a<d+ex-.6:   # 木の歯。風の強さで間が変わる
        q=float(np.interp(a,t,gu)); L.append((lp(mix((0,s('imp:Wood_medium_00%d'%(i%5),-7+r.uniform(-.8,.8),.8,t1=.18)),(.01,ring(s('oga:wood_chop-2',-10,.4,t1=.04),modes('cast',118,.35,.7,.08,seed=1321),.4))),1500),a,.027*r.uniform(.7,1.1),.70)); a+=.92/(.72+.30*q)+r.uniform(-.03,.03); i+=1
    for a,k,p,g0,pn in((3.3,'rpg:creak1',-11,.044,.35),(8.7,'rpg:creak3',-12,.034,.6),(14.9,'rpg:creak1',-13,.046,.4),(21.6,'rpg:creak2',-11,.040,.55)): L.append((lp(s(k,p,1),1600),a,g0,pn))
    for a,g0 in((11.2,.030),(24.3,.026)): L.append((lp(s('oga:chain-3',-12,1),3000),a,g0,.25))
    for q,a,g0,pn in L: a=max(0,int(a*SR)); k=max(0,min(len(q),n-a)); wet[a:a+k,0]+=q[:k]*g0*(1-pn); wet[a:a+k,1]+=q[:k]*g0*pn
    return closing(o,wet,ir,n,d,ex,.30,.0265)
# 大時計の刻み。爪が歯を受けて止まる重い音。二つで一組
put('tok',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-9+i*1.5,.5,t1=.05)),(0,ring(s('oga:hammer-5',-10+i*1.2,.4,t1=.03),modes('cast',(150,134)[i],.55,.72,.12,seed=730+i),.9)),(.012,ring(s('imp:Metal_medium_002',-10,.3,t1=.05),modes('bar',(410,372)[i],.4,.6,.10,seed=735+i),.35)),(0,thump((88,80)[i],.09,.5,46))) for i in(0,1)],-30,q='m',mx=.9,tail=.35)
# 盤が一階ぶん登る: 鎖の爪がゆっくり噛み始め、速くなり、また遅くなって止まる
def lift_(sd,T,dn):
    """T=長さ dn=越える床の数。音の山は、床の輪が通り過ぎる時に合わせる"""
    r=np.random.default_rng(sd); L=[(0,ring(s('imp:Plate_heavy_002',-8,.8),modes('cast',98,1.0,.84,.4,seed=sd),.8)),(0,thump(88,.12,.7,42))]; t=.12; i=0; a,b=.22*T,.36*T
    while t<T-.10:
        v=min(1,t/a)*min(1,(T-t)/b)**.8; g=.24+.26*v; L.append((t,s('kit:mechanical/mechanical-ratchet-heavy',-9+r.uniform(-.5,.5)+1.6*v,g,t1=.06))); L.append((t,ring(s('oga:hammer-5',-12,.3,t1=.03),modes('cast',(176,164,184)[i%3],.26,.75,.06,seed=sd+i%5),.22*(.6+.4*v)))); t+=.070+.085*(1-v)**1.6; i+=1
    n=int(T*SR); u=np.arange(n)/SR; e=np.minimum(1,u/a)*np.minimum(1,(T-u)/b); g=lp(hp(r.normal(0,1,n),45),240); g=g/g.std()*.12*e; w=sosfilt(butter(1,[260/(SR/2),900/(SR/2)],'band',output='sos'),r.normal(0,1,n)); w=w/w.std()*.045*e**2
    L+=[(0,g),(0,w),(.05,lp(s('oga:chain-3',-12,.30),4200)*1.)]
    for k in range(dn): c=T*(.49 if dn==1 else (.345,.575,.795)[k]); L.append((c-.20,lp(s('kit:whooshes/whoosh-slow-medium',-9,.62),1500))); L.append((c,lp(ring(s('imp:Metal_heavy_001',-12,.35),modes('cast',72,.9,.7,.3,seed=sd+40+k),.35),900)))
    return mix(*L)
put('lift',[lift_(560+i*20,1.98,1) for i in V(2)],-17,q='h',mx=2.3,tail=.25)
put('climb',[lift_(620,4.24,3)],-16,q='h',mx=4.5,tail=.4)
# 人形の足音。軽い木の芯に、小さな金具
put('step',[mix((0,s(f'imp:Wood_light_00{i}' if 0 else 'oga:chop_food-1',-7+i*.9,.35,t1=.05)),(0,ring(s('oga:hammer-5',-7,.35,t1=.02),modes('cast',(214,236,204,226)[i],.20,.8,.07,seed=650+i),.75)),(0,thump((132,140,126,136)[i],.030,.5,80)),(.016,s('kit:mechanical/mechanical-latch-light',-5+i,.20))) for i in V(4)],-24,mx=.32,tail=.05)
# 重い物が盤に落ちる
put('thud',[mix((0,s(f'imp:Plate_heavy_00{i+1}',-9,.9)),(0,ring(s('imp:Metal_heavy_002',-9,.7),modes('cast',(78,86)[i],1.4,.8,.55,seed=660+i),1.)),(0,thump(78,.17,1.15,34)),(.05,s('kit:mechanical/mechanical-latch-heavy',-6,.30)),(.08,lp(s('oga:chain-3',-12,.22,t1=.6),3500))) for i in V(2)],-10.5,q='h',mx=1.6,tail=.5)
# ぜんまいが切れる: 刻みが間延びして、最後の一つで止まる
def stop_():
    L=[]; t=0; d=.085; i=0
    while t<2.9: L.append((t,mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-6-i*.28,.50,t1=.05)),(0,ring(s('oga:hammer-5',-8-i*.25,.35,t1=.02),modes('cast',196*2**(-i*.022),.30,.72,.09,seed=670+i%4),.55))))); t+=d; d*=1.165; i+=1
    return mix(*L,(t+.10,ring(s('imp:Metal_medium_002',-9,.5,t1=.06),modes('cast',118,.9,.7,.30,seed=679),.8)),(0,lp(s('rpg:creak2',-12,.24),1500)),(1.5,lp(s('rpg:creak1',-13,.30),1300)))
put('stop',[stop_()],-22,q='h',mx=4.4,tail=.3)
# 人形が崩れる
put('slump',[mix((0,s('imp:Metal_medium_001',-7,.7)),(0,ring(s('oga:hammer-5',-9,.6,t1=.03),modes('cast',142,.8,.8,.24,seed=680),.8)),(0,thump(92,.09,.9,44)),(.11,ring(s('imp:Metal_medium_002',-6,.5,t1=.08),modes('cast',204,.5,.8,.14,seed=681),.5)),(.20,s('oga:chain-2',-7,.22,t1=.35)),(.30,ring(s('oga:hammer-5',-4,.3,t1=.02),modes('bar',392,.6,.7,.16,seed=682),.28)))],-15,mx=1.4,tail=.3)
# ぜんまいを巻く: 三度巻いて、噛み合う
def wake_():
    L=[]; t=.0
    for k in range(3):
        for i in range(8): L.append((t,mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-5+k*1.1+i*.12,.42,t1=.05)),(0,ring(s('oga:hammer-5',-6+k,.3,t1=.02),modes('cast',206*2**((k*1.4+i*.10)/12),.22,.8,.07,seed=690+i%3),.45))))); t+=.040
        L.append((t,s('kit:mechanical/mechanical-latch-heavy',-6+k,.34))); t+=.12
    return mix(*L,(t,ring(s('imp:Metal_medium_001',-5,.7),modes('cast',168,.9,.85,.24,seed=695),.9)),(t,thump(104,.08,.7,56)),(t+.05,lp(s('oga:hiss-1',-8,.20),5000)))
put('wake',[wake_()],-17,q='h',mx=2.6,tail=.3)
# 暗がりから大きなものが現れる時の、低いうねり
put('dark',[mix((0,(lambda x,u:lp(hp(x,42),190)*np.sin(np.pi*np.minimum(1,u/2.4))**1.3)(rng.normal(0,1,int(2.4*SR)),np.arange(int(2.4*SR))/SR)*1.),(.10,ring(s('imp:Plate_heavy_001',-14,.6),modes('cast',56,2.2,.7,.9,seed=700),.55)),(.9,lp(s('rpg:creak1',-16,.30),1100)))],-19,q='m',mx=2.8,tail=.8)
# 灯りがともる
put('lamp',[mix((0,s('kit:mechanical/mechanical-switch-light',-6,.30)),(.03,lp(s('oga:hiss-1',-3,.20,dec=.25),6500)),(.03,ring(s('oga:hammer-5',-2,.25,t1=.02),modes('bell',523,1.1,.55,.42,seed=710),.18)))],-27,mx=1.1,tail=.4)
# 卵にひびが入る音と、割れる音
put('crk',[mix((0,s(f'fs:porcelain-{1+i}',2+i,.7,t1=.10)),(0,s('kit:foley/foley-glass-touch',-3+i,.25,t1=.08)),(.03,s('oga:wood_chop-2',10+i,.20,t1=.05))) for i in V(3)],-23,mx=.30,tail=.06)
put('htc',[mix((0,s('fs:porcelain-5',-1,.9)),(.01,s('fs:porcelain-3',3,.6)),(0,thump(150,.05,.5,80)),(.05,s('fs:porcelain-2',6,.35)),(.13,s('fs:porcelain-4',8,.22)),(.02,ring(s('oga:hammer-5',-2,.25,t1=.02),modes('bell',392,1.8,.55,.7,seed=715),.30)))],-16,mx=1.7,tail=.4)
# 広間の輪が、そろって歯一枚ぶん進む。重い鉄が遠くで噛み、すぐ後に止まる
put('gok',[mix((0,s('kit:mechanical/mechanical-ratchet-heavy',-13+i*1.4,.34,t1=.07)),(0,ring(s('oga:hammer-2',-13+i,.5,t1=.05),modes('cast',(96,88)[i],.85,.70,.20,seed=760+i),.9)),(.30,ring(s('oga:hammer-4',-12+i,.32,t1=.04),modes('cast',(124,114)[i],.55,.68,.13,seed=764+i),.8)),(.30,s('kit:mechanical/mechanical-latch-heavy',-9+i,.20,t1=.06)),(0,thump((76,70)[i],.12,.5,42))) for i in(0,1)],-29,q='m',mx=1.2,tail=.4)
if __name__=='__main__':
    gap=int(.06*SR); O=[np.zeros((int(.25*SR),2))]; O[0][int(.05*SR)]=.95; pos=len(O[0]); J={}
    def app(x):
        global pos
        if x.ndim==1: x=np.stack([x,x],1)
        a=pos/SR; O.append(x); O.append(np.zeros((gap,2))); pos+=len(x)+gap; return [round(a,4),round(len(x)/SR,4)]
    for k,v in C.items(): J[k]=[app(x) for x in v]
    ir=stone(); J['_ir']=app(ir/np.abs(ir).max()*.9); 
    Y=np.concatenate(O); os.makedirs('assets',exist_ok=True); w=wave.open('assets/snd.wav','wb'); w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR); w.writeframes((np.clip(Y+rng.uniform(-.5,.5,Y.shape)/32768,-1,1)*32767).astype('<i2').tobytes()); w.close()
    enc=lambda a,b,q=3:subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-c:a','libmp3lame','-q:a',str(q),b]); enc('assets/snd.wav','assets/snd.mp3'); B=open('assets/snd.mp3','rb').read(); J['_cut']=len(B); J['_loop']={}
    # 環境音は場所ごとに別々に圧縮して後ろへつなぐ。端末では、いまいる場所の分だけを開く
    for k,f in(('_ambF',furnace),('_amb',hallamb),('_ambB',belfry),('_ambC',dialamb),('_ambM',millamb),('_ambT',tombamb),('_ambS',silkamb),('_ambR',scoreamb),('_ambA',astralamb),('_ambW',sailamb)):
        y=f(); h=np.zeros((int(.25*SR),2)); h[int(.05*SR)]=.95; z=np.concatenate([h,y,y[:int(.1*SR)]]); w=wave.open(f'assets/{k}.wav','wb'); w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR); w.writeframes((np.clip(z,-1,1)*32767).astype('<i2').tobytes()); w.close(); enc(f'assets/{k}.wav','/tmp/_a.mp3',6); q=open('/tmp/_a.mp3','rb').read(); J['_loop'][k]=[len(B),len(q),round(len(y)/SR,4)]; B+=q
    open('assets/snd.mp3','wb').write(B); json.dump(J,open('assets/snd.json','w'),separators=(',',':')); print(len(C),'種',sum(map(len,C.values())),'本',round(len(Y)/SR,1),'秒',os.path.getsize('assets/snd.mp3')//1024,'KB')
    from an import m
    for k,v in C.items(): a=m(v[0]); print(f"{k:9s} 長{a[0]:4.2f} 減{a[2]:.2f} 重心{a[3]:5.0f} 帯 {' '.join(f'{q*100:3.0f}' for q in a[5])} 峰{np.abs(v[0]).max():.2f} 音量{loud(v[0]):.1f}")
