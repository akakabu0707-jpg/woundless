// 強い遊び手。受け取る物を、これから会う相手との試し斬りで選ぶ: node pro.mjs 段 旅の数 考える量 [鍵 none|good|top] [種] [上乗せ%]
import fs from'fs';import*as E from'./engine.js';import{K,cast,eff}from'./keys.js';const[,,asc,n,N,key='none',sd='0',up='0']=process.argv;const{IT}=E;
let s=fs.readFileSync('bot.js','utf8').split('\n').filter(l=>!l.startsWith("if(process.argv[1]")&&!l.startsWith('console.log(pol')).join('\n')+'\nexport{wt,worst,best};';const f=`_pr${process.pid}.js`;fs.writeFileSync(f,s);const B=await import('./'+f);fs.unlinkSync(f);
const R=Math.random,cp=G=>structuredClone(G),val=q=>q.f.reduce((a,[k,g])=>a+[1,2.2,4,8][K[k].c]*(1+g/K[k].v.length),0),bestOf=m=>{let b=null;for(let i=0;i<m;i++){const q=cast('kb',Math.max(1,+asc));if(!b||val(q)>val(b))b=q;}return b;};
const U={acts:0,tn:0};
// これから会う相手: いまの場所の強敵・手ごわい敵・ボス、次の場所の敵
const foes=G=>{const o=[],get=(sg,t)=>{for(let i=0;i<14;i++){const H={s:(R()*2**32)>>>0,sg,fr:3+(R()*4|0),ls:9,asc:G.asc,re:[],ky:null,bn:['lock']};const x=E.nodes(H).find(n=>n.t===t);if(x)return[sg,H.fr,{t,en:x.en}];}return null;};
 o.push(get(G.sg,'elite'),get(G.sg,'fight'),[G.sg,8,{t:'boss',en:G.bn||E.STG[G.sg].b[0]}]);if(G.sg<2)o.push(get(G.sg+1,'fight'));else o.push(get(2,'elite'));return o.filter(Boolean);};
let SC=null,SK='';const scen=G=>{const k=G.sg+'_'+G.fr;if(SK!==k){SK=k;SC=foes(G);}return SC;};
const worth=(G,m)=>{let t=0;for(const[sg,fr,nd]of scen(G)){for(let r=0;r<m;r++){const H=cp({...G,q:[],nd:null,trk:[]});H.sg=sg;H.fr=fr;H.half=0;H.s=(sg*7919+fr*104729+r*31337+nd.en.length*17)>>>0;H.hp=Math.max(1,Math.round(H.mhp*.85));H.over=null;H.cur=nd;const h0=H.hp;E.startFight(H,nd);let q=0;const V={acts:0,tn:0};B.battle(H,'自',V,14);t+=H.over==='win'?(H.hp-h0)*1.2+8:-70-H.en.reduce((s,e)=>s+Math.max(0,e.hp),0)*.25;}}return t/(scen(G).length*m);};
const pickBy=(G,L,m,pr)=>{let b=0,bs=-1e9;L.forEach((x,i)=>{const H=cp({...G,q:[]});if(x.go)x.go(H);const v=worth(H,m)+(pr?pr(x,i):0);if(v>bs){bs=v;b=i;}});return L[b];};
const dq=G=>{let z=0;while(G.q.length&&z++<60){const q=G.q.shift();if(q.t==='kit'){const c=pickBy(G,q.o.map(x=>({x,go:H=>H.bag.push(...cp(x.w))})),1);G.bag.push(...c.x.w);}
 else if(q.t==='relic'){const c=pickBy(G,q.o.map(k=>({k,go:H=>{H.q=[];E.gain(H,k);H.q=[];}})),2);E.gain(G,c.k);}
 else if(q.t==='pick'){const L=q.o.map(i=>({i,go:H=>H.bag.push(cp(i))}));L.push({i:null});const c=pickBy(G,L,2,x=>x.i?IT[x.i.k].r*.6:G.bag.length>16?1:0);if(c.i)G.bag.push(c.i);else E.skipPick(G);}
 else if(q.t==='up'||q.t==='copy'){const L=[],seen=new Set();for(const i of G.bag.slice().sort((a,b)=>B.wt(b,'',G)-B.wt(a,'',G)))if((q.t==='copy'||!i.lv)&&i.k!=='junk'&&!seen.has(i.k)&&L.length<5){seen.add(i.k);L.push({i,go:H=>{if(q.t==='up')H.bag.find(x=>x.id===i.id).lv=1;else H.bag.push({...i,id:++H.id});}});}if(L.length){const c=pickBy(G,L,2);if(q.t==='up')c.i.lv=1;else G.bag.push({...c.i,id:++G.id});}}
 else if(q.t==='rm')rm(G);}};
const rm=G=>{if(G.bag.length<7)return;const L=[],seen=new Set();for(const i of G.bag.slice().sort((a,b)=>(b.k==='junk')-(a.k==='junk')||IT[a.k].r-IT[b.k].r||a.lv-b.lv)){if(seen.has(i.k)||L.length>2)continue;seen.add(i.k);if(i.k==='junk'){G.bag=G.bag.filter(x=>x!==i);return;}L.push({i,go:H=>{H.bag=H.bag.filter(x=>x.id!==i.id);}});}const c=pickBy(G,L,2);G.bag=G.bag.filter(x=>x!==c.i);};
const LOG=[];
// 道: 元気なら強敵を選んで遺物を集め、減ったら休む
const rd=G=>{const h=G.hp/G.mhp,v=n=>n.t==='elite'?(h>.6&&G.fr>1?7:h>.45?3:0):n.t==='rest'?(h<.5?9:h<.7?5:G.fr===7?4.5:3):n.t==='shop'?(G.au>=150?6.5:G.au>=90?4.2:1):n.t==='event'?(h<.45?4.4:4):h<.4?1.5:4.1-n.en.length*.1;return G.nd.map((n,i)=>[v(n)+R()*.5,i]).sort((a,b)=>b[0]-a[0])[0][1];};
function run(seed){const G=E.newRun(seed,+asc,null);const h=+up;G.ky=[...(h?[['hf',h*.6],['pc',h*.5]]:[]),...(key==='good'?eff(bestOf(4)):key==='top'?eff(bestOf(30)):[])];if(!G.ky.length)G.ky=null;SK='';
 if(G.gift){const c=pickBy(G,G.gift.map(z=>({z,go:H=>{E.take(H,H.gift.find(x=>x.k===z.k&&x.x===z.x));dqF(H);}})),1);E.take(G,c.z);}dq(G);
 for(;;){const ri=rd(G);const m=E.enter(G,ri);const fight=()=>{const h0=G.hp;const ok=B.battle(G,'自',U,+N);LOG.push([G.sg,G.cur.t,h0-G.hp,G.hp/G.mhp]);if(!ok)return 0;if(G.cur.t==='boss'&&G.sg===2){if(!E.more(G))return 2;E.second(G);E.enter(G,0);return fight();}E.afterFight(G);dq(G);return 1;};
  if(m==='fight'){const r=fight();if(r!==1)return{win:r===2,G};}
  else if(m==='rest'){if(G.hp<G.mhp*.62)G.hp+=E.healN(G);else{G.q.unshift({t:'up'},{t:'up'});dq(G);}E.rested(G);dq(G);}
  else if(m==='shop'){const s=G.shop;if(G.au>=s.rm&&G.bag.length>8){G.au-=s.rm;G.rmn++;rm(G);}for(let g=0;g<5;g++){const L=[{go:null}];s.r.forEach((x,i)=>x.p<=G.au&&L.push({r:i,go:H=>{H.q=[];E.gain(H,x.k);H.q=[];}}));s.w.forEach((x,i)=>x.p<=G.au&&B.wt(x.i,'',G)>=2&&L.push({w:i,go:H=>H.bag.push(cp(x.i))}));if(L.length<2)break;const c=pickBy(G,L,2,x=>x.go?0:1);if(!c.go)break;E.buy(G,c.r!=null?'r':'w',c.r??c.w);dq(G);}}
  else if(m==='event'){const ev=E.EV[G.evk],o=ev.o.filter(x=>!x.if||x.if(G)),L=o.map(c=>({c,go:H=>{try{const r=c.go(H);if(r?.fight)H.fz=1;dqF(H);}catch(e){}}}));const c=pickBy(G,L,1,()=>0).c;if(!(G.hp<22&&/命を/.test(c.d))){const r=c.go(G);if(r&&r.fight){E.enter(G,0);const z=fight();if(z!==1)return{win:0,G};}dq(G);if(G.hp<=0)return{win:0,G};}}
  E.next(G);}}
// 試す時だけの、手早い受け取り
function dqF(G){let z=0;while(G.q.length&&z++<40){const q=G.q.shift();if(q.t==='relic')E.gain(G,q.o[0]);else if(q.t==='pick')G.bag.push(q.o.slice().sort((a,b)=>B.wt(b,'',G)-B.wt(a,'',G))[0]);else if(q.t==='up'){const i=B.best(G,'');if(i)i.lv=1;}else if(q.t==='rm'){const i=B.worst(G,'');G.bag=G.bag.filter(x=>x!==i);}else if(q.t==='kit')G.bag.push(...q.o[0].w);}}
let w=0,s1=0,s2=0,hp=0,re=0,bg=0;const d={},T0=Date.now();for(let i=0;i<+n;i++){const r=run(+sd+i*13+1),G=r.G;w+=r.win?1:0;if(r.win){hp+=G.hp/G.mhp;re+=G.re.length;bg+=G.bag.length;}else{const k=(G.sg+1)+'-'+(G.cur?.t==='boss'?'ボス'+(G.two?'2':''):G.cur?.t==='elite'?'強敵':G.cur?.t==='event'?'出来事':'敵');d[k]=(d[k]||0)+1;}s1+=G.sg>0||r.win?1:0;s2+=G.sg>1||r.win?1:0;}
console.log(JSON.stringify({asc:+asc,key,up:+up,n:+n,w,s1,s2,hp:w?Math.round(hp/w*100):0,re:w?+(re/w).toFixed(1):0,bg:w?+(bg/w).toFixed(1):0,d,sec:(Date.now()-T0)/1000|0}));
