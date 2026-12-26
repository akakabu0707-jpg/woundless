// 下の余白（ホームへ戻る線）がある端末での見え方
import{chromium}from'/opt/npm-tools/node_modules/playwright/index.mjs';import{execSync}from'child_process';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const fl=[];
for(const[w,h,t,bt]of[[393,793,0,34],[393,852,59,34],[393,660,0,0]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));const s=await c.newCDPSession(p);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:t,bottom:bt}}).catch(e=>console.log(String(e).slice(0,120)));await p.goto('http://localhost:8170/woundless/');await p.waitForFunction(()=>{const s=document.querySelector('#ld0');if(s&&/触れる/.test(s.textContent))s.click();return window.__t&&!s;},null,{timeout:60000});await p.evaluate(()=>{window.__man=1;});const st=t=>p.evaluate(async t=>{for(let x=0;x<t;x+=.04){__step(.04);await new Promise(r=>setTimeout(r,0));}__t.S.render();},t);
 console.log(w,h,await p.evaluate(()=>[document.querySelector('#sb').offsetHeight,document.querySelector('#app').offsetHeight].join()));
 await st(1);await p.waitForTimeout(400);await p.screenshot({path:`/tmp/sf${fl.length}.png`});fl.push(`/tmp/sf${fl.length}.png`);
 await p.evaluate(()=>{const E=__t.E,G=E.newRun(77);G.fr=4;G.q=[];G.cur={t:'fight',en:['umb','drum']};G.nd=null;E.startFight(G);localStorage.setItem('karakuri-2',JSON.stringify({G,M:'fight'}));__t.cont();});await st(2);await p.waitForTimeout(200);await p.screenshot({path:`/tmp/sf${fl.length}.png`});fl.push(`/tmp/sf${fl.length}.png`);
 await p.evaluate(()=>{const E=__t.E,G=E.newRun(77);G.fr=4;G.re=['egg'];G.q=[{t:'relic',src:'強敵の報酬',o:['nest','vial','drawer']}];G.cur={t:'elite',en:['umb']};G.nd=null;localStorage.setItem('karakuri-2',JSON.stringify({G,M:'q'}));__t.cont();});await st(2);await p.waitForTimeout(200);await p.screenshot({path:`/tmp/sf${fl.length}.png`});fl.push(`/tmp/sf${fl.length}.png`);await c.close();}
await b.close();execSync(`python3 -c "
from PIL import Image,ImageDraw;import sys
L=[Image.open(x) for x in sys.argv[1:]];o=Image.new('RGB',(sum(i.width for i in L),max(i.height for i in L)));x=0
for i in L: o.paste(i,(x,0));x+=i.width
o.save('w_c.png')" ${fl.join(' ')}`);
