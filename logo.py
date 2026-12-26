# 題字 WOUNDLESS を作る → logo.js。字の形は Playfair Display SC（SIL Open Font License）、O は歯の並ぶ環と、まだ鍵の挿さっていない鍵穴
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont('assets/logo.woff2'); gs=f.getGlyphSet(); cm=f.getBestCmap(); g=lambda c:gs[cm[ord(c)]]
bp=BoundsPen(gs); g('D').draw(bp); K=100/bp.bounds[3]
R=52; GAP=dict(WO=9,OU=10,UN=9,ND=10,DL=11,LE=6,ES=10,SS=9)   # 字と字の見た目のすき間
def path(c,x):
    b=BoundsPen(gs); g(c).draw(b); p=SVGPathPen(gs,lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); g(c).draw(TransformPen(p,(K,0,0,-K,x-b.bounds[0]*K,100))); return p.getCommands(),(b.bounds[2]-b.bounds[0])*K
n=30; th=9.2; r0=R-4.4; ri=r0-th; P=[]
for i in range(n):
    for a,r in((-.29,r0),(-.18,R),(.18,R),(.29,r0)): t=(i+a)/n*math.tau-math.pi/2; P.append((math.cos(t)*r,math.sin(t)*r))
ring='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+f'ZM{-ri:.1f} 0a{ri:.1f} {ri:.1f} 0 1 0 {2*ri:.1f} 0a{ri:.1f} {ri:.1f} 0 1 0 {-2*ri:.1f} 0Z'
s=20; key=f'M{-.34*s:.1f} {.80*s:.1f}L{-.16*s:.1f} {.0:.1f}A{.42*s:.1f} {.42*s:.1f} 0 1 1 {.16*s:.1f} 0L{.34*s:.1f} {.80*s:.1f}Z'
x=0; L=''; W='WOUNDLESS'; o=''
for i,c in enumerate(W):
    if c=='O': o=f'<g transform="translate({x+R:.1f} 50)"><path class="o" fill="url(#lgo)" fill-rule="evenodd" d="{ring}"/><path transform="translate(0 -3)" d="{key}"/></g>'; w=2*R
    else: d,w=path(c,x); L+=d
    x+=w+(GAP[W[i:i+2]] if i<len(W)-1 else 0)
svg=f'<svg class="lg" viewBox="-2 -4 {x+4:.0f} 108" fill="#ebe2cd" aria-hidden="true"><defs><linearGradient id="lgo" gradientUnits="userSpaceOnUse" x1="-30" y1="-45" x2="30" y2="45"><stop offset="0" stop-color="#f0cf8e"/><stop offset=".5" stop-color="#c99a4e"/><stop offset="1" stop-color="#8f6630"/></linearGradient></defs><path d="{L}"/>{o}</svg>'
open('logo.js','w').write('// logo.py が作る題字。手で直さない\nexport default '+repr(svg)+';\n'); open('assets/logo.svg','w').write(svg); print(round(x),len(svg))
