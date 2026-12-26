# 大きなデータを別ファイルに分けた公開用の一式を作る → pub/（index.html と d0.js…）
import gzip,base64,os,shutil,re
b=lambda p:base64.b64encode(p).decode()
shutil.rmtree('pub',ignore_errors=True); os.makedirs('pub')
j=open('o.js').read().replace('</script','<\\/script'); p=open('page.html').read()
pk=b(gzip.compress(open('assets/all.bin','rb').read(),9)); fk=b(open('assets/foes.bin','rb').read()); sn=b(open('assets/snd.mp3','rb').read()); N=2; cut=lambda t:(lambda q:[t[i*q:(i+1)*q] for i in range(N)])((len(t)+N-1)//N+(-((len(t)+N-1)//N))%4)
F=[('d%d.js'%i,'D[%d]="%s";'%(i,t)) for i,t in enumerate(cut(pk)+cut(fk))]+[('s0.js','D[%d]="%s";'%(2*N,sn))]
for n,t in F: open('pub/'+n,'w').write(t)
p=p.replace('/*ICONS*/','data:image/webp;base64,'+b(open('assets/icons.webp','rb').read()))
a='<script>const PACK="/*PACK*/",FOES="/*FOES*/",SND="/*SND*/",SMAP=/*SMAP*/,ICO=/*ICL*/;</script><script>/*JS*/</script>'; assert a in p
ld='''<div id="ld0"><b>/*LOGO*/</b><i><u></u></i><span>部品を運んでいる</span></div><style>#ld0{position:fixed;inset:0;z-index:9;display:grid;place-content:center;justify-items:center;gap:14px;background:#111014;color:#ebe2cd;transition:opacity .5s}#ld0 b{width:236px;margin-bottom:4px}#ld0 .o{animation:ldo 5s steps(30) infinite}@keyframes ldo{to{transform:rotate(360deg)}}#ld0 i{width:180px;height:3px;background:#2a2620;border-radius:2px;overflow:hidden}#ld0 u{display:block;height:100%;width:4%;background:#d0a55c;transition:width .3s}#ld0 span{font-size:12px;color:#aaa28f}</style>
<script>var D=[],PACK,FOES,SND,SMAP=/*SMAP*/,ICO=/*ICL*/;function boot(){PACK=D.slice(0,/*N*/).join('');FOES=D.slice(/*N*/,2*/*N*/).join('');SND=D[2*/*N*/];D=null;/*JS*/
PACK=FOES=SND=null;}
(function(){var F=/*F*/,n=0,q=document.getElementById('ld0'),s=q.querySelector('span'),u=q.querySelector('u'),get=function(f,t){var e=document.createElement('script');e.src=f;e.onload=function(){n++;u.style.width=4+92*n/F.length+'%';if(n===F.length){s.textContent='組み立てている';setTimeout(function(){boot();var go=function(){u.style.width='100%';q.style.opacity=0;setTimeout(function(){q.remove();},500);},m='2';try{m=localStorage.getItem('kaban-s')||'2';}catch(e){}if(m!=='2')go();else{u.style.width='100%';s.textContent='画面に触れると、始まります';q.style.cursor='pointer';q.addEventListener('click',go,{once:true});}},60);}};e.onerror=function(){e.remove();if(t<4)setTimeout(function(){get(f,t+1);},900*(t+1));else s.textContent='読み込めませんでした。開き直してください。';};document.head.append(e);};F.forEach(function(f){get(f,0);});})();</script>'''
import json
ld=ld.replace('/*LOGO*/',open('assets/logo.svg').read().replace('lgo','lgl')).replace('/*SMAP*/',open('assets/snd.json').read()).replace('/*ICL*/',open('assets/icons.json').read()).replace('/*N*/',str(N)).replace('/*F*/',json.dumps([n for n,_ in F])).replace('/*JS*/',j)
shutil.copytree('music','pub/m',ignore=shutil.ignore_patterns('*.json')); MU='<script>window.MUS={d:'+open('music/music.json').read()+',get:k=>fetch("m/"+k+".mp3").then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer();})};</script>'
open('pub/index.html','w').write(p.replace(a,MU+ld))
for n in sorted(os.listdir('pub')): print(n,os.path.getsize('pub/'+n)) if os.path.isfile('pub/'+n) else print(n,sum(os.path.getsize('pub/'+n+'/'+q) for q in os.listdir('pub/'+n)))
