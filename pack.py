import struct,json,glob,os,sys
SRC=sys.argv[2:] or [f'assets/{p}.lod.bin' for p in ('c1','c2','i1','i2','k','mt','nd','a2','b1','e1','e2','e3','e4','e5','e6','e7','e8','e9','e10','b3','b4','b2','a3','r3','r4','s1','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','mn','nt','kc','rc','ky','pp','w1','w2')];DST=sys.argv[1] if len(sys.argv)>1 else 'assets/all.bin'
out={};need=b''; DROP={'cog14','cog18','cog24','cog36','floor','dial','shaft','lift','pawl','cup','sleeve'}   # もう使わない古い広間の部品
for p in SRC:
    b=open(p,'rb').read(); n=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+n]); d=b[4+n:]
    h={k:v for k,v in h.items() if k not in DROP or len(sys.argv)>1}; dup=[k for k in h if k in out]; assert not dup,('同じ名前の部品',p,dup)
    for k,v in h.items():
        for q in v:
            for f,l in(('p',q['nv']*8),('nr',q['nv']*4),('c',q['nv']*4),('i',q['ni']*q['w'])): o=q[f]; q[f]=len(need); need+=d[o:o+l]; need+=b'\0'*((-len(need))%4)
        out[k]=v
import numpy as np
# 差分にして桁ごとに並べ替える（圧縮がよく効く）
def pl(a):
    a=np.asarray(a).astype(np.int64); d=np.diff(a,axis=0,prepend=0); return d
def z16(d): d=((d+32768)&65535)-32768; z=((d<<1)^(d>>15))&65535; return (z&255).astype('u1').T.tobytes()+(z>>8).astype('u1').T.tobytes()
def z8(d): d=((d+128)&255)-128; z=((d<<1)^(d>>7))&255; return z.astype('u1').T.tobytes()
new=b''
for k,v in out.items():
    for q in v:
        n=q['nv']; P=np.frombuffer(need,'<i2',n*4,q['p']).reshape(n,4); N=np.frombuffer(need,'i1',n*4,q['nr']).reshape(n,4); C=np.frombuffer(need,'u1',n*4,q['c']).reshape(n,4); I=np.frombuffer(need,'<u2' if q['w']==2 else '<u4',q['ni'],q['i']).astype(np.int64)
        u,fi=np.unique(I,return_index=True); od=u[np.argsort(fi)]; rm=np.zeros(n,np.int64); rm[od]=np.arange(len(od)); I=rm[I]; P,N,C=P[od],N[od],C[od]; n=len(od); q['nv']=n; d=np.diff(I,prepend=0); z=((d<<1)^(d>>63)); b=z16(pl(P))+z8(pl(N))+z8(pl(C))+b''.join(((z>>(8*s))&255).astype('u1').tobytes() for s in range(3)); q['o']=len(new); new+=b
        for f in('p','nr','c','i','w'): q.pop(f)
need=new
import subprocess,gzip
def pk(o,d): j=json.dumps(o,separators=(',',':')).encode(); j+=b' '*((-(4+len(j)))%4); return struct.pack('<I',len(j))+j+d
if len(sys.argv)<2:
    # 敵は一体ずつ固めて別にする（出てきた時にだけほどく）
    FK=[k for k in json.loads(subprocess.run(['node','-e',"import('./engine.js').then(E=>console.log(JSON.stringify([...Object.keys(E.EN),'tokimori'])))"],capture_output=True,text=True).stdout) if k in out]+[k for k in out if k[1:2]=='_' and k[0] in 'puwymcqjhvg' or k[:1]=='w' and k[2:3]=='_']; K=list(out); pos={}
    ends=sorted(q['o'] for v in out.values() for q in v)+[len(need)]; nx=dict(zip(ends,ends[1:])); hd={}; bl=b''; rest={}; rd=b''
    for k in K:
        o2=[]; d=b''
        for q in out[k]: b_=need[q['o']:nx[q['o']]]; o2.append({**q,'o':len(d) if k in FK else len(rd)}); d+=b_; rd+=b'' if k in FK else b_
        if k in FK: z=gzip.compress(pk({k:o2},d),9,mtime=0); hd[k]=[len(bl),len(z)]; bl+=z
        else: rest[k]=o2
    open('assets/foes.bin','wb').write(pk(hd,bl)); print('敵',len(hd),len(bl)); out,need=rest,rd
j=json.dumps(out,separators=(',',':')).encode(); j+=b' '*((-(4+len(j)))%4); open(DST,'wb').write(struct.pack('<I',len(j))+j+need); print(len(out),'種',len(need))
