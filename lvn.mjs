// 時守の去り方をコマで見る: node lvn.mjs [幅x高さ 間隔 コマ数 景色]
import{chromium}from'/opt/npm-tools/node_modules/playwright/index.mjs';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const[w,h]=(process.argv[2]||'393x793').split('x').map(Number),DT=+(process.argv[3]||.08),N=+(process.argv[4]||32),vw=+(process.argv[5]||0);const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1.5})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));await p.goto('http://127.0.0.1:8154/');await p.waitForFunction(()=>window.__t?.S);await p.evaluate(()=>{window.__man=1;});
const st=t=>p.evaluate(async t=>{for(let x=0;x<t-1e-6;x+=1/50){__step(1/50);await new Promise(r=>setTimeout(r,0));}},t);
await p.evaluate(vw=>{const E=__t.E,G=E.newRun(5,2);G.vw=[vw,0,0];G.gift=null;G.q=[];localStorage.setItem('karakuri-2',JSON.stringify({G,M:'path'}));__t.cont();},vw);await st(1);await p.evaluate(()=>__t.S.reset(['tokimori']));await st(2.3);await p.evaluate(()=>{__t.S.leaveNpc();});
for(let i=0;i<N;i++){await st(DT);await p.evaluate(()=>__t.S.render());await p.screenshot({path:`/tmp/pd/n_${String(i).padStart(3,'0')}.png`});}
console.log(await p.evaluate(()=>[__t.S.en.length,__t.S.nch.m.visible,__t.busy,__t.M]));await b.close();
