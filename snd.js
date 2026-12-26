// 音: 焼き込んだ一本の音声から切り出して鳴らす。同じ音は続けない。響きは塔の残響を一つ共有する
let c,out,lim,dry,wet,amb,ak='_amb',buf,off=0,on=true,J,raw,ready;const last={},live=[];
/* 大きさは三つ。m=曲 s=効果音 a=環境音、どれも 0〜9（歯車の「巻」の数字に出る）。はじめは 6・7・6。前の版で「曲 なし」「音 なし」にしていた人は、それを引き継ぐ */
export const VD={m:6,s:7,a:6};let vol={...VD};try{const j=JSON.parse(localStorage.getItem('kaban-v')),o=localStorage.getItem('kaban-s');if(j)for(const k in VD)vol[k]=Math.max(0,Math.min(9,Math.round(+j[k])))||0;else if(o==='1')vol.m=0;else if(o==='0')vol={m:0,s:0,a:0};}catch(e){}
const cv=(v,o,p)=>v?Math.pow(v/o,p):0,vS=()=>.98*cv(vol.s,7,1.5),vA=()=>.34*cv(vol.a,6,1.5),vM=k=>(LV[k[0]]||1)*cv(vol.m,9,1.5);
on=vol.s>0;let sv=null;export const vols=()=>({...vol});
export function setVol(k,v){v=Math.max(0,Math.min(9,Math.round(v)));if(vol[k]===v)return;const was=vol.m>0;vol[k]=v;on=vol.s>0;try{localStorage.setItem('kaban-v',JSON.stringify(vol));localStorage.setItem('kaban-s',vol.m?'2':vol.s||vol.a?'1':'0');}catch(e){}
  if(!c)return;const t=c.currentTime;if(k==='s')sv.gain.setTargetAtTime(vS(),t,.03);if(k==='a')ambG(.08);if(k==='m'){if(was!==vol.m>0)mgo();else if(mu)mu.g.gain.setTargetAtTime(vM(mu.k),t,.06);}}
const ambG=tc=>{if(amb)amb.g.gain.setTargetAtTime(vA()*(mu?.5:1),c.currentTime,tc);};
/* 曲。場面が替わると、ゆっくり入れ替わる。前に鳴らした曲は、止めた所の続きから */
let mk=null,mu=null,mls=null,mg=0;const pos={},LV={t:1.72,n:1.08,b:1.29,f:1.37,e:1.16,s:1.08,r:1.25};   // 大きさ9の時の値
export const setMusic=o=>{mls=o;};
export const music=k=>{if(k===mk)return;mk=k;mgo();};
function mstop(tc){if(!mu)return;const o=mu;mu=null;pos[o.k]=(o.p+(c.currentTime-o.t))%o.d;o.g.gain.cancelScheduledValues(c.currentTime);o.g.gain.setTargetAtTime(0,c.currentTime,tc);o.s.stop(c.currentTime+tc*6);}
const mdec=b=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,go=r=>{const o=new O(2,1,r);return new Promise((y,x)=>{const p=o.decodeAudioData(b.slice(0),y,x);p?.then?.(y,x);});};let p;try{p=go(32000);}catch(e){p=Promise.reject(e);}return p.catch(()=>go(44100));};
async function mgo(){if(!c||!mls)return;const k=vol.m?mk:null;if(mu?.k===k)return;const id=++mg;mstop(k?.75:1.1);ambG(.9);if(!k||!mls.d[k])return;
  try{const b=await mdec(await mls.get(k));if(id!==mg||!vol.m)return;const s=c.createBufferSource(),g=c.createGain(),d=mls.d[k],i=.25+lead(b),p=k[0]==='b'||k[0]==='f'?0:pos[k]||0;s.buffer=b;s.loop=true;s.loopStart=i;s.loopEnd=i+d;g.gain.value=0;s.connect(g).connect(lim);s.start(0,i+p);g.gain.setTargetAtTime(vM(k),c.currentTime,k[0]==='b'||k[0]==='f'?.12:.8);mu={k,s,g,d,p,t:c.currentTime};ambG(1.2);}catch(e){console.warn("music",e);}}
export const nowMusic=()=>mu&&mu.k;
// 場所ごとの環境音。0=地下 1=広間 2=鐘楼 3=文字盤の裏 4=水車の間 5=人形塚 6=糸繰りの間 7=譜の間 8=星見の間 9=風車の間。替わる時はゆっくり重ねる
export const ambient=k=>{const n=['_ambF','_amb','_ambB','_ambC','_ambM','_ambT','_ambS','_ambR','_ambA','_ambW'][k]||'_amb';if(n===ak)return;ak=n;if(amb){const o=amb;o.g.gain.setTargetAtTime(0,c.currentTime,.7);o.s.stop(c.currentTime+5);amb=null;loopA(1.1);}};
const dec=b=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(2,1,44100);return new Promise((r,x)=>{const p=o.decodeAudioData(b,r,x);p?.then?.(r,x);});},
  // 圧縮の都合で頭に足される無音の長さは端末で違う。目印の一打ちを探してずれを測る
  lead=b=>{const d=b.getChannelData(0);let m=0,k=0;for(let i=0;i<b.sampleRate*.24;i++){const a=Math.abs(d[i]);if(a>m){m=a;k=i;}}return k/b.sampleRate-.05;};
/* いまの場所の環境音だけを開く。前の場所の分は捨てる */
function loopA(tc){const id=ak,[p,n,d]=J._loop[id];dec(raw.slice(p,p+n)).then(b=>{if(id!==ak||amb)return;const s=c.createBufferSource(),g=c.createGain(),r=b.sampleRate,m=d*r|0,o=c.createBuffer(2,m,r),i=(.25+lead(b))*r|0;for(let k=0;k<2;k++)o.copyToChannel(b.getChannelData(k).subarray(i,i+m),k);s.buffer=o;s.loop=true;g.gain.value=0;s.connect(g).connect(lim);s.start();amb={s,g};ambG(tc);}).catch(()=>{});}
export function init(map,bytes){J=map;raw=bytes;try{ready=dec(raw.slice(0,J._cut)).then(b=>{buf=b;off=lead(b);if(c)start();}).catch(()=>{});}catch(e){}}
const cutb=([a,d])=>{const s=buf.sampleRate,n=d*s|0,o=c.createBuffer(2,n,s),i=(a+off)*s|0;for(let k=0;k<2;k++)o.copyToChannel(buf.getChannelData(k).subarray(i,i+n),k);return o;};
function start(){if(wet||!buf||!c)return;const v=c.createConvolver();v.normalize=true;v.buffer=cutb(J._ir);wet=c.createGain();wet.gain.value=.62;const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=140;wet.connect(h).connect(v).connect(out);loopA(1.6);}
// 電車などで別のアプリの音楽を流していても、止めずに一緒に鳴らす（iPhone の Safari 16.4 から）
export function unlock(){if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient';}catch(e){}c=new A();out=c.createDynamicsCompressor();out.threshold.value=-12;out.knee.value=8;out.ratio.value=6;out.attack.value=.003;out.release.value=.16;const g=sv=c.createGain();g.gain.value=vS();const l=c.createDynamicsCompressor();l.threshold.value=-3;l.knee.value=0;l.ratio.value=20;l.attack.value=.001;l.release.value=.08;out.connect(g).connect(l).connect(c.destination);lim=l;start();mgo();document.addEventListener('visibilitychange',()=>{if(document.hidden)c.suspend();else c.resume();});}if(c.state!=='running')c.resume();}
// 響きへ送る量。手元の小さな音は乾いたまま、舞台の音ほど塔に響く
const SEND={tik:.05,rat:.10,lat:.12,sel:.05,tap:.05,kan:.26,gon:.38,clunk:.24,load:.25,wind:.3,toll:.9,bell2:1.1,tok:.8,rise:.6,lift:.5,climb:.6,step:.22,thud:.55,stop:.8,slump:.5,wake:.4,dark:.9,lamp:.45,puf:.5,big:.5,die:.5,gong:.55,f_king:.6,f_lock:.5,f_clock:.5,f_drum:.5,f_mirror:.55},cap={hit:4,tik:3,rat:3,kan:6};
export const combo=()=>{};
/* k=名前 n=何番目(連打の強弱) o={p:左右-1..1, g:音量, r:速さ, w:遅らせる秒} */
export function play(k,n=0,o={}){if(!c||!on||!buf||c.state!=='running')return;const V=J[k];if(!V)return;const t=c.currentTime+(o.w||0);
  for(let i=live.length-1;i>=0;i--)if(live[i].e<t)live.splice(i,1);const L=live.filter(x=>x.k===k);if(L.length>=(cap[k]||4)){const x=L[0];x.g.gain.setTargetAtTime(0,t,.015);x.e=0;}
  let i=Math.random()*V.length|0;if(V.length>1&&i===last[k])i=(i+1)%V.length;last[k]=i;const[a,d]=V[i],r=(o.r||1)*(.975+Math.random()*.05),s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.playbackRate.value=r;g.gain.value=(o.g??1)*(.90+Math.random()*.16)*(mu&&(k==='tok'||k==='gok')?.35:1);s.connect(g);let z=g;if(o.p&&c.createStereoPanner){z=c.createStereoPanner();z.pan.value=o.p;g.connect(z);}z.connect(out);if(wet){const q=c.createGain();q.gain.value=SEND[k]??.34;z.connect(q).connect(wet);}s.start(t,a+off,d);live.push({k,g,e:t+d/r});}
