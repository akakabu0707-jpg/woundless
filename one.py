# 一枚のページ dist/index.html を作る（手元で確かめる用。曲だけは隣の music/ から読む）
import gzip,base64,os,shutil
j=open('o.js').read().replace('</script','<\\/script'); b=lambda p:base64.b64encode(p).decode(); rd=lambda p:open(p,'rb').read()
os.makedirs('dist',exist_ok=True); shutil.copytree('music','dist/music',dirs_exist_ok=True)
MU='<script>window.MUS={d:'+open('music/music.json').read()+',get:k=>fetch("music/"+k+".mp3").then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer();})};</script>'
p=open('page.html').read().replace('<script>const PACK=',MU+'<script>const PACK=')
for k,v in(('/*ICONS*/','data:image/webp;base64,'+b(rd('assets/icons.webp'))),('/*ICL*/',open('assets/icons.json').read()),('/*PACK*/',b(gzip.compress(rd('assets/all.bin'),9))),('/*FOES*/',b(rd('assets/foes.bin'))),('/*SND*/',b(rd('assets/snd.mp3'))),('/*SMAP*/',open('assets/snd.json').read()),('/*JS*/',j)): p=p.replace(k,v)
open('dist/index.html','w').write(p)
