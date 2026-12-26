// 敵を全員並べて見る: node cast.mjs → /tmp/cast_0.png …
import{chromium}from'/opt/npm-tools/node_modules/playwright/index.mjs';import{execSync}from'child_process';import*as E from'./engine.js';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const K=(process.argv[2]?process.argv[2].split(','):Object.keys(E.EN)),p=await(await b.newContext({viewport:{width:393,height:793},deviceScaleFactor:1.6})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.goto('http://127.0.0.1:8154/');await p.waitForFunction(()=>window.__t,null,{timeout:90000});await p.evaluate(()=>{window.__man=1;});const fl=[];
for(const k of K){const r=await p.evaluate(async k=>{const E=__t.E,S=__t.S,G=E.newRun(5);G.vw=[0,0,0];G.sg=0;G.fr=3;G.q=[];G.cur={t:'fight',en:[k]};G.nd=null;E.startFight(G);localStorage.setItem('karakuri-2',JSON.stringify({G,M:'fight'}));__t.cont();for(let x=0;x<1.2;x+=.05){__step(.05);await new Promise(r=>setTimeout(r,0));}for(let j=0;j<3;j++)S.render(false);document.querySelector('#ui').style.display='none';document.querySelector('#tags').style.display='none';const e=S.proj(S.at(0,.5));return e;},k);await p.waitForTimeout(60);const f=`/tmp/ca_${k}.png`;await p.screenshot({path:f,clip:{x:Math.max(0,Math.min(393-190,r[0]-95)),y:Math.max(0,r[1]-115),width:190,height:200}});fl.push([k,f]);}
execSync(`python3 - <<'P'
import cv2,numpy as np,json
L=json.loads('''${JSON.stringify(fl)}''');W=8;t=[]
for k,f in L:
    i=cv2.imread(f); i=cv2.resize(i,(240,253)); cv2.putText(i,k,(6,20),0,.6,(255,255,255),2); t.append(i)
while len(t)%W: t.append(np.zeros_like(t[0]))
R=[np.hstack(t[i:i+W]) for i in range(0,len(t),W)]
for j in range(0,len(R),4): cv2.imwrite(f'/tmp/cast_{j//4}.png',np.vstack(R[j:j+4]))
P`);await b.close();
