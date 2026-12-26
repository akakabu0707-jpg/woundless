// 題・難度選び・起動・道・店・休憩を、景色ごとに撮る: node ttl2.mjs 景色 幅x高さ
import{chromium}from'/opt/npm-tools/node_modules/playwright/index.mjs';import{execSync}from'child_process';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const k=+process.argv[2],[w,h]=(process.argv[3]||'393x852').split('x').map(Number),fl=[];const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,900)));
await p.addInitScript(k=>{if(!localStorage.getItem('karakuri-rec'))localStorage.setItem('karakuri-rec',JSON.stringify({a:0,w:0,vs:[[0,1,2].filter(x=>x!==k),[0,1,2].filter(x=>x!==k),[0,1,2].filter(x=>x!==k)]}));},k);await p.goto('http://127.0.0.1:8154/');await p.evaluate(()=>{window.__man=1;});
const st=t=>p.evaluate(async t=>{for(let x=0;x<t;x+=.04){__step(.04);await new Promise(r=>setTimeout(r,0));}for(let i=0;i<4;i++)__t.S.render(false);},t),sh=async n=>{await p.waitForTimeout(300);await p.screenshot({path:`/tmp/tt_${n}.png`});fl.push(`/tmp/tt_${n}.png`);};
await st(1.2);await sh('a');await p.evaluate(()=>__t.fresh(0));await st(6);await sh('b');console.log(await p.evaluate(()=>JSON.stringify([__t.G.vw,__t.S.sk,JSON.parse(localStorage.getItem('karakuri-rec')).vs,__t.S.st.map(q=>!!q.o)])));
for(const[n,M,cur,ev]of[['d','rest',{t:'rest'}],['e','event',{t:'event'},'grave'],['f','event',{t:'event'},'market']]){await p.evaluate(([M,cur,k,ev])=>{const E=__t.E,G=E.newRun(7);G.vw=[k,0,0];G.fr=4;G.q=[];G.cur=cur;G.nd=null;if(ev)G.evk=ev;localStorage.setItem('karakuri-2',JSON.stringify({G,M}));__t.cont();},[M,cur,k,ev]);await st(2.2);await sh(n);}
await b.close();execSync(`python3 -c "
from PIL import Image;import sys
L=[Image.open(x) for x in sys.argv[1:]];W=sum(i.width for i in L);o=Image.new('RGB',(W,L[0].height));x=0
for i in L: o.paste(i,(x,0));x+=i.width
o.save('w_tt.png')" ${fl.join(' ')}`);
