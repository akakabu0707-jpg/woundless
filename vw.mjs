// 場所の見え方: node vw.mjs 場所 階,階.. [敵/敵,..] [幅x高さ] [切り取り高さ] [秒] → w_vw.png（横に並べる）
import{chromium}from'/opt/npm-tools/node_modules/playwright/index.mjs';import{execSync}from'child_process';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const A=process.argv,k=+A[2],fs=(A[3]||'1,2').split(',').map(Number),EN=(A[4]||'umb/drum,smith,moth/moth,rat').split(',').map(x=>x.split('/')),[w,h]=(A[5]||'393x760').split('x').map(Number),ch=+(A[6]||450),sec=+(A[7]||1.6),dp=+(A[8]||1.5);
const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dp})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,900)));p.on('console',m=>/error/i.test(m.type())&&!/ERR_|403|404|Failed to load/.test(m.text())&&console.log('CON',m.text().slice(0,900)));await p.goto('http://127.0.0.1:8154/');await p.evaluate(()=>{window.__man=1;});if(process.env.NB)await p.evaluate(v=>{window.__nb=v;},+process.env.NB);const fl=[];
for(let i=0;i<fs.length;i++){await p.evaluate(async([k,f,en,sec])=>{const E=__t.E,S=__t.S,G=E.newRun(5);G.sg=0;G.fr=Math.max(0,f);G.cur={t:'fight',en};G.nd=null;E.startFight(G);localStorage.setItem('karakuri-2',JSON.stringify({G,M:'fight'}));__t.cont();if(window.__nb!=null)S.st[k].d.blur=window.__nb;S.mood(k,Math.floor(Math.max(0,f)/3),f);for(let x=0;x<sec;x+=.04){__step(.04);await new Promise(r=>setTimeout(r,0));}for(let j=0;j<4;j++)S.render(false);},[k,fs[i],EN[i%EN.length],sec]);await p.waitForTimeout(60);await p.screenshot({path:`/tmp/vw_${i}.png`,clip:{x:0,y:0,width:w,height:ch}});fl.push(`/tmp/vw_${i}.png`);}await b.close();
execSync(`python3 -c "
from PIL import Image;import sys
L=[Image.open(x) for x in sys.argv[1:]];W=sum(i.width for i in L);o=Image.new('RGB',(W,L[0].height));x=0
for i in L: o.paste(i,(x,0));x+=i.width
o.save('w_vw.png')" ${fl.join(' ')}`);
