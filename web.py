# GitHub Pages に置く一式を作る → web/。データは元の形のまま（文字に直さない）置き、名前に中身の印を付ける。変わった物だけ読み直される
import gzip,hashlib,json,os,shutil,re,sys
V=re.search(r'class="vr">ver ([\d.]+)<',open('ui.js').read()).group(1); rd=lambda p,m='rb':open(p,m).read()
shutil.rmtree('web',ignore_errors=True); os.makedirs('web/f')
def put(name,ext,data):
    n=f'f/{name}.{hashlib.sha256(data).hexdigest()[:10]}.{ext}'; open('web/'+n,'wb').write(data); return n
js=rd('o.js')
F=dict(app=put('app','js',js),pack=put('pack','bin',gzip.compress(rd('assets/all.bin'),9,mtime=0)),foes=put('foes','bin',rd('assets/foes.bin')),snd=put('snd','bin',rd('assets/snd.mp3')),ico=put('icons','webp',rd('assets/icons.webp')))
SZ={k:os.path.getsize('web/'+v) for k,v in F.items()}
os.makedirs('web/m'); MD=json.load(open('music/music.json')); MF={}
for k in MD: d_=rd(f'music/{k}.mp3'); MF[k]=f'm/{k}.{hashlib.sha256(d_).hexdigest()[:10]}.mp3'; open('web/'+MF[k],'wb').write(d_)
p=rd('page.html','r'); a='<script>const PACK="/*PACK*/",FOES="/*FOES*/",SND="/*SND*/",SMAP=/*SMAP*/,ICO=/*ICL*/;</script><script>/*JS*/</script>'; assert a in p
head='''<meta name="robots" content="noindex"><meta name="theme-color" content="#111014"><meta name="description" content="からくり人形が塔を登る、一人用のローグライク"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="WOUNDLESS">'''
assert '<title>WOUNDLESS</title>' in p; p=p.replace('<title>WOUNDLESS</title>','<title>WOUNDLESS</title>'+head)
assert 'url(/*ICONS*/)' in p; p=p.replace('url(/*ICONS*/)',f'url({F["ico"]})')
ld='''<div id="ld0"><b>/*LOGO*/</b><i><u></u></i><span>部品を運んでいる</span></div><style>#ld0{position:fixed;inset:0;z-index:9;display:grid;place-content:center;justify-items:center;gap:14px;background:#111014;color:#ebe2cd;transition:opacity .5s}#ld0 b{width:236px;margin-bottom:4px}#ld0 .o{animation:ldo 5s steps(30) infinite}@keyframes ldo{to{transform:rotate(360deg)}}#ld0 i{width:180px;height:3px;background:#2a2620;border-radius:2px;overflow:hidden}#ld0 u{display:block;height:100%;width:3%;background:#d0a55c;transition:width .25s}#ld0 span{font-size:12px;color:#aaa28f;text-align:center;line-height:1.8}#ld0 button{font-size:14px;padding:12px 22px;border:1px solid #a77d3f99;border-radius:4px}</style>
<script>var PACK,FOES,SND,SMAP=/*SMAP*/,ICO=/*ICL*/;
window.MUS={d:/*MD*/,f:/*MF*/,get:async function(k){var f=this.f[k],b=null,r=null;try{b=await caches.open('woundless');r=await b.match(f);}catch(e){}if(r)return r.arrayBuffer();r=await fetch(f);if(!r.ok)throw r.status;var a=await r.arrayBuffer();if(b)try{await b.put(f,new Response(a.slice(0),{headers:{'content-type':'audio/mpeg'}}));}catch(e){}return a;}};
(async function(){var F=/*F*/,Z=/*Z*/,N='woundless',q=document.getElementById('ld0'),s=q.querySelector('span'),u=q.querySelector('u'),K=Object.keys(F),T=K.reduce(function(a,k){return a+Z[k];},0),got={},box=null,keep=true;
try{box=await caches.open(N);}catch(e){}
function bar(){var n=0;for(var k in got)n+=Math.min(got[k],Z[k]);u.style.width=3+94*n/T+'%';}
async function get(k,t){var f=F[k],r=null;try{r=box&&await box.match(f);}catch(e){}
 if(r){var a=new Uint8Array(await r.arrayBuffer());if(a.length===Z[k]){got[k]=Z[k];bar();return a;}try{await box.delete(f);}catch(e){}}
 try{r=await fetch(f);if(!r.ok)throw r.status;var o=new Uint8Array(Z[k]),n=0;if(r.body&&r.body.getReader){var d=r.body.getReader();for(;;){var x=await d.read();if(x.done)break;if(n+x.value.length>o.length)throw'size';o.set(x.value,n);n+=x.value.length;got[k]=n;bar();}}else{var w=new Uint8Array(await r.arrayBuffer());n=w.length;if(n===o.length)o=w;}
  if(n!==Z[k])throw'size';if(box)try{await box.put(f,new Response(o.slice(),{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream'}}));}catch(e){keep=false;}got[k]=Z[k];bar();return o;}
 catch(e){got[k]=0;if((t||0)>=4)throw e;await new Promise(function(z){setTimeout(z,900*((t||0)+1));});return get(k,(t||0)+1);}}
try{var R=await Promise.all(K.map(function(k){return get(k);})),D={};K.forEach(function(k,i){D[k]=R[i];});}
catch(e){s.innerHTML='読み込めませんでした。電波のある所で、もう一度開いてください。';var b=document.createElement('button');b.textContent='もう一度';b.onclick=function(){location.reload();};q.append(b);return;}
s.textContent='組み立てている';PACK=D.pack;FOES=D.foes;SND=D.snd;await new Promise(function(z){setTimeout(z,60);});
var e=document.createElement('script'),l=URL.createObjectURL(new Blob([D.app],{type:'text/javascript'}));e.src=l;e.onload=function(){URL.revokeObjectURL(l);PACK=FOES=SND=null;D=R=null;var go=function(){u.style.width='100%';q.style.opacity=0;setTimeout(function(){q.remove();},500);},m='2';try{m=localStorage.getItem('kaban-s')||'2';}catch(e){}if(m!=='2')go();else{u.style.width='100%';s.textContent='画面に触れると、始まります';q.style.cursor='pointer';q.addEventListener('click',go,{once:true});}};document.body.append(e);
// 前の版の部品を片づけて、圏外でも開けるようにしておく
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
// ページそのものは、部品が全部そろってから手元に残す（途中で電波が切れても、前の版で開ける）
var kept=false;if(box&&keep)try{for(var w=0;w<2&&!kept;w++){var h=w?await fetch('./',{cache:'no-cache'}):await box.match('__next');if(!h||!h.ok)continue;var x=await h.text();if(x.indexOf(F.app)>=0&&x.indexOf(F.foes)>=0){await box.put('./',new Response(x,{headers:{'content-type':'text/html; charset=utf-8'}}));kept=true;}}box.delete('__next');}catch(e){}
if(kept)try{var L=K.map(function(k){return new URL(F[k],location.href).href;}),P=new URL('f/',location.href).href,PM=new URL('m/',location.href).href;for(var y in MUS.f)L.push(new URL(MUS.f[y],location.href).href);(await box.keys()).forEach(function(r){if((r.url.indexOf(P)===0||r.url.indexOf(PM)===0)&&L.indexOf(r.url)<0)box.delete(r);});}catch(e){}
// 曲の残りを、遊んでいる裏で一つずつ手元へ（曲を切っている時は読まない）
setTimeout(async function(){for(var k in MUS.f){try{if((localStorage.getItem('kaban-s')||'2')!=='2')return;if(!box||await box.match(MUS.f[k]))continue;await MUS.get(k);await new Promise(function(z){setTimeout(z,1500);});}catch(e){return;}}},9000);})();</script>'''
for k,v in(('/*LOGO*/',rd('assets/logo.svg','r').replace('lgo','lgl')),('/*SMAP*/',rd('assets/snd.json','r')),('/*ICL*/',rd('assets/icons.json','r')),('/*MD*/',json.dumps(MD)),('/*MF*/',json.dumps(MF)),('/*F*/',json.dumps(F)),('/*Z*/',json.dumps(SZ))): ld=ld.replace(k,v)
html=p.replace(a,ld); open('web/index.html','w').write(html); H=hashlib.sha256(html.encode()).hexdigest()[:10]
# 開く時は、まず新しい版を見に行く。電波が弱い・ない時は、手元の版をすぐ開く
open('web/sw.js','w').write('''// WOUNDLESS %s %s
const N='woundless',BASE=new URL('./',self.location).href,S=['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>Promise.all(S.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url.split('#')[0].split('?')[0];if(q.method!=='GET'||!u.startsWith(BASE))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(N),old=await c.match(BASE),net=fetch(BASE,{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;c.put(BASE+'__next',r.clone());return r;});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(z=>setTimeout(()=>z(old),3000))]);})());return;}
 e.respondWith(caches.open(N).then(async c=>{const h=await c.match(q);if(h)return h;return fetch(q);}));});
'''%(V,H))
json.dump(dict(name='WOUNDLESS',short_name='WOUNDLESS',description='からくり人形が塔を登る、一人用のローグライク',lang='ja',start_url='./',scope='./',id='./',display='standalone',orientation='portrait',background_color='#111014',theme_color='#111014',icons=[dict(src='icon-192.png',sizes='192x192',type='image/png'),dict(src='icon-512.png',sizes='512x512',type='image/png'),dict(src='icon-mask.png',sizes='512x512',type='image/png',purpose='maskable')]),open('web/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
for n in('icon-180','icon-192','icon-512','icon-mask'): shutil.copy(f'assets/{n}.png',f'web/{n}.png')
open('web/.nojekyll','w').close()
open('web/README.md','w').write(f'''# WOUNDLESS

からくり人形が塔を登る、一人用のローグライク。スマホを縦に持って、右手の親指だけで遊べます。

**遊ぶ:** https://akakabu0707-jpg.github.io/woundless/

- iPhone は Safari で開いて「共有」→「ホーム画面に追加」、Android は Chrome のメニューから「ホーム画面に追加」で、アプリのように開けます。
- 一度読み込めば、電波がなくても遊べます。
- 記録は端末の中に残ります。題の画面の「記録を移す」で、別の端末へ移せます。

使っているものと、その利用条件は [LICENSES.md](LICENSES.md) にあります。
''')
mit=lambda who:f'''MIT License

{who}

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
'''
cp=lambda d:next(l.strip() for l in rd(f'node_modules/{d}/LICENSE','r').splitlines() if 'opyright' in l)
open('web/LICENSES.md','w').write(f'''# 使っているもの

## three.js

{mit(cp('three'))}
## fflate

{mit(cp('fflate'))}
## 音

環境音と効果音は、次の CC0 1.0（著作権を放棄した素材）の録音に、計算で作った音を重ねたものです。

- Kenney (https://kenney.nl)
- OpenGameArt (https://opengameart.org) の CC0 の録音
- Freesound (https://freesound.org) の CC0 の録音（FSD50K 経由）
- Fastmotion SFX の音（CC0 1.0）

## 曲

曲はこのゲームのために作ったもので、楽器の音には次の CC0 1.0 の録音を使っています。

- VSCO 2: Community Edition（Versilian Studios / Sam Gossner、Ivy Audio / Simon Dalzell）https://github.com/sgossner/VSCO-2-CE
- VCSL（Versilian Studios）https://github.com/sgossner/VCSL

一曲の鐘の節は、中世の聖歌「怒りの日」から取りました。

## 題字

Playfair Display SC（SIL Open Font License 1.1）の字の形をもとに描いた絵です。書体そのものは含みません。
''')
t=0
for r,_,fs in os.walk('web'):
    for n in sorted(fs): s=os.path.getsize(os.path.join(r,n)); t+=s; print(f'{s:>10} {os.path.join(r,n)}')
print('合計',round(t/1e6,1),'MB',V)
