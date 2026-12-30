/* 遊んだ記録。旅をまたいで数え続ける。保存は 'karakuri-st'、旅の保存と同時に書く
   s=合計 b=いちばん [数, 何で/誰に] w=武器ごと [使った,与えた傷,一撃,得た,登りきった] r=遺物ごと [得た,登りきった]
   e=敵ごと [会った,倒した,敗れた,受けた傷,受けた一撃] R=終わった旅 c=いまの旅 h=覚えた操作の回数 */
import{IT,EN,alive,FL}from'./engine.js';import{K,top,worth}from'./keys.js';import{W}from'./wear.js';
export const SK='karakuri-st';let D=null,dt0=0,dirty=0;
const nw=()=>({v:1,s:{},b:{},w:{},r:{},e:{},R:[],c:null,h:{},ky:[],ku:0,jg:0,hb:0,kc:[0,0,0,0],wr:{on:{},got:{},nw:[],f:{}}}),day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();};
export function load(){D=null;try{const j=JSON.parse(localStorage.getItem(SK));if(j&&j.v===1)D={...nw(),...j};}catch{}
  // この仕組みが無かった頃の旅は、回数と登りきった数だけ残っている
  if(!D){D=nw();try{const r=JSON.parse(localStorage.getItem('karakuri-rec'));if(r){D.s.run=Math.max(r.n||0,r.w||0);D.s.win=r.w||0;D.s.lose=Math.max(0,(r.n||0)-(r.w||0));}}catch{}}
  // 鍵の数え方が無かった頃の分
  if(D.ky.length&&!D.kc.some(x=>x))for(const q of D.ky){D.kc[q.f.length-1]++;q.f.forEach(fx);}
  // 着替えが無かった頃の分。どの順で戦ったかは残っていないので、2回敗れて一度でも倒していれば満たしたことにする
  if(!D.wr.f.old){D.wr.f.old=1;if(Object.values(D.e).some(a=>a[2]>1&&a[1]>0))D.wr.f.hood=1;/* 前の版から続いている旅は、休んだかどうかが分からない */if(D.c)D.c.rs=1;}wchk();WQ=[];return D;}
const fx=x=>{if(top(x))D.s.ktp=(D.s.ktp||0)+1;if(K[x[0]].c===3)D.s.krr=(D.s.krr||0)+1;};
// 巻き鍵。手に入れた順に並ぶ。u=まだ受け取る所を見ていない
export const addKey=q=>{get();const m=Math.max(0,...D.ky.map(x=>x.t));q.t=Math.max(q.t,m+1);q.u=1;D.ky.push(q);add('key');D.kc[q.f.length-1]++;q.f.forEach(fx);put();return q;},seen=q=>{delete q.u;put();};
// 地金。溶かす・払う・歯を替える
export const gold=n=>{get().jg+=n;if(n>0)add('jg',n);put();},melt=q=>{const n=worth(q);D.ky=D.ky.filter(x=>x!==q);add('kme');gold(n);return n;},pay=n=>{D.jg-=n;put();},refit=(q,i,x)=>{q.f[i]=x;add('kfx');fx(x);put();},made=(q,hit)=>{add('kmk');if(hit!=null)D.hb=hit?0:D.hb+1;return addKey(q);};
export const get=()=>D||load(),put=()=>{if(!D)return;wchk();dirty=0;try{localStorage.setItem(SK,JSON.stringify(D));}catch{}};
// 着替え。条件を満たした物を手に入れる。nw=まだ着替えの画面で見ていない物 WQ=まだ知らせていない物
let WQ=[];const mark=k=>{D.wr.f[k]=1;};
export const wchk=()=>{if(!D)return;const g=D.wr.got;for(const x of W)if(!g[x.i]&&x.t(D)){g[x.i]=day();D.wr.nw.push(x.i);WQ.push(x);(D.c||{}).gw?.push(x.i);}},wtell=()=>{const q=WQ;WQ=[];return q;},wnew=()=>get().wr.nw.length,wsee=i=>{const L=D.wr.nw,j=L.indexOf(i);if(j>=0)L.splice(j,1);},has=i=>!i||!!get().wr.got[i],wset=o=>{Object.assign(get().wr.on,o);put();};
// 着ている物。手に入れていない物は、着ていないことにする
export const worn=()=>{const o=get().wr.on,g=D.wr.got,r={};for(const k of['cog','head','scarf','tail'])r[k]=g[o[k]]?o[k]:null;return r;},rested=()=>{if(D?.c)D.c.rs=1;};
const add=(k,n=1)=>{if(n)D.s[k]=(D.s[k]||0)+n;},best=(k,n,x)=>{if(n>0&&n>(D.b[k]?.[0]||0)){D.b[k]=x==null?[n]:[n,x];if(D.c)D.c.nw[k]=1;}},low=(k,n)=>{if(n>0&&(!D.b[k]||n<D.b[k][0])){D.b[k]=[n];if(D.c)D.c.nw[k]=1;}},at=(o,k,i,n=1,L=5)=>{const a=o[k]??=Array(L).fill(0);a[i]+=n;},mx=(o,k,i,n)=>{const a=o[k]??=Array(5).fill(0);if(n>a[i])a[i]=n;};
// 覚えた操作。二度できたら、もう説明しない
export const did=k=>{get().h[k]=(D.h[k]||0)+1;dirty=1;},knows=k=>(get().h[k]||0)>1;
const snap=G=>({au:G.au,hp:G.hp,mhp:G.mhp,bag:Object.fromEntries(G.bag.map(i=>[i.id,i.lv?1:0])),re:G.re.slice()});
export function begin(G){get();/* 一歩も登らずにやめた旅は、無かったことにする */if(D.c){if(D.c.fl||!D.c.last)end(D.c.last,'q');else{add('run',-1);D.c=null;}}add('run');D.c={t:Date.now(),tm:0,dm:0,tk:0,hit:0,td:0,us:0,fl:0,fdm:0,ftk:0,nw:{},gw:[],...snap(G)};look(G);}
// 旅の途中で開いた時。前の版で始めた旅は、そこから数える
export function resume(G){get();if(!D.c){add('run');D.c={t:Date.now(),tm:0,dm:0,tk:0,hit:0,td:G.top||0,us:0,fl:1,part:1,fdm:0,ftk:0,nw:{},gw:[],...snap(G)};look(G);}}
const floor=G=>G.sg*FL+G.fr+1,look=G=>{D.c.last={sg:G.sg,fr:G.fr,vw:G.vw,asc:G.asc||0,kl:G.kills,tn:G.turns,bag:G.bag.map(i=>i.k+(i.lv?'+':'')),re:G.re.slice(),lw:G.lw?.slice(),kq:G.kq&&{f:G.kq.f,b:G.kq.b}};};
// 保存のたびに、前との差から拾う: ねじ・武器・遺物・命
export function diff(G,inF){if(!D||!D.c||!G)return;const c=D.c,a=G.au-c.au;if(a>0)add('au',a);else if(a<0)add(inF?'lost':'pay',-a);best('au',G.au);
  if(!inF){const h=G.hp-c.hp-Math.max(0,G.mhp-c.mhp);if(h>0)add('heal',h);}
  const B={};for(const i of G.bag){const l=i.lv?1:0;B[i.id]=l;if(!(i.id in c.bag)){at(D.w,i.k,3);add('got');}else if(l>c.bag[i.id])add('up');}for(const k in c.bag)if(!(k in B))add('cut');for(const r of G.re)if(!c.re.includes(r)){at(D.r,r,0,1,2);add('rel');}
  Object.assign(c,{au:G.au,hp:G.hp,mhp:G.mhp,bag:B,re:G.re.slice()});look(G);best('floor',floor(G));best('deck',G.bag.length);if(G.egd)mark('stole');}
// 部屋に入った
export function room(G){if(!D?.c)return;const f=floor(G);if(D.c.ff!==f){D.c.ff=f;D.c.fl++;add('fl');}add('n_'+G.cur.t);if(G.cur.en){D.c.fdm=D.c.ftk=0;D.c.fk=[];for(const k of G.cur.en)at(D.e,k,0);}}
const DEV=Object.fromEntries(Object.keys(IT).filter(k=>IT[k].fl).map(k=>[IT[k].fl,k]));
// 戦いの出来事を数える。src=使った武器
function read(G,ev,src,K){const c=D.c;let last={};for(const v of ev){const k=v.e!=null?K[v.e]:null;
    if(v.t==='spawn'){K[v.e]=v.k;at(D.e,v.k,0);}
    else if(v.t==='loose')src=v.k;
    else if(v.t==='hit'){last[v.e]=v.hp;if(v.n>0){add('dm',v.n);c.dm+=v.n;c.fdm+=v.n;const s=v.src==='錆'?null:v.src?.startsWith('f:')?DEV[v.src.slice(2)]:src;if(v.src==='錆')add('rust',v.n);if(s&&IT[s]){at(D.w,s,1,v.n);mx(D.w,s,2,v.n);best('hit',v.n,s);if(v.n>c.hit){c.hit=v.n;c.hk=s;}}}}
    else if(v.t==='die'&&!v.boom&&!(k==='sandglass'&&last[v.e]!==0)){add('kill');if(k){at(D.e,k,1);c.fk?.push(k);}}
    else if(v.t==='guard'){add('gd',v.n);best('gd',v.b);}
    else if(v.t==='psn')best('rust',v.n);
    else if(v.t==='st')best('st',v.n);
    
    if(['phit','burst','bomb','back'].includes(v.t)){if(v.bl)add('bl',v.bl);if(v.n>0){add('tk',v.n);c.tk+=v.n;c.ftk+=v.n;if(k){at(D.e,k,3,v.n);mx(D.e,k,4,v.n);best('took',v.n,k);}}}
    if(v.t==='php'&&v.bu){add('tk',v.n);c.tk+=v.n;c.ftk+=v.n;}}
  best('fight',c.fdm);}
export const kinds=G=>G.en.map(e=>e.k);
export function used(G,k,ev,step,K){if(!D?.c)return;add('us');add('step',step);D.c.us++;at(D.w,k,0);if(IT[k].fl)add('set');read(G,ev,k,K);best('turn',G.td);D.c.td=Math.max(D.c.td,G.td);best('most',G.used);}
export function freed(G,ev,step,K){if(!D?.c)return;add('free');add('step',step);read(G,ev,null,K);best('turn',G.td);D.c.td=Math.max(D.c.td,G.td);}
export function turned(G,ev,left,K){if(!D?.c)return;add('tn');add('step',left);read(G,ev,null,K);}
export function won(G){if(!D?.c)return;add('fw');if(!D.c.ftk)add('clean');if(G.cur.t==='boss'){low('boss',G.t+1);if(G.hp<=10)mark('kin');}if(G.cur.t==='elite'&&!D.c.ftk)mark('helm');if(D.c.fk?.some(k=>D.e[k]?.[2]>1))mark('hood');wchk();}
export function end(L,r,k){const c=D?.c;if(!c||!L)return D&&(D.c=null);const w=r==='w';add(w?'win':r==='d'?'lose':'quit');if(w){D.s.now=(D.s.now||0)+1;best('row',D.s.now);best('asc',L.asc+1);if(!c.part){low('fast',Math.round(c.tm));if(!c.rs)mark('lantern');}for(const x of new Set(L.bag.map(x=>x.replace('+',''))))at(D.w,x,4);for(const x of L.re)at(D.r,x,1,1,2);}else D.s.now=0;if(k)at(D.e,k,2);best('long',Math.round(c.tm));
  D.R.unshift({d:Date.now(),r,sg:L.sg,fr:L.fr,vw:L.vw,a:L.asc,tm:Math.round(c.tm),k,hit:c.hit,hk:c.hk,td:c.td,kl:L.kl,tn:L.tn,bag:L.bag,re:L.re,...(L.lw?{lw:L.lw}:{}),...(L.kq?{kq:L.kq}:{})});D.R.length=Math.min(D.R.length,60);wchk();const nw=c.nw;nw.w=c.gw;D.c=null;put();return nw;}
// 遊んだ時間。触らずに二分たったら止める
let act=0;export const touch=()=>{act=performance.now();};export function tick(d,run){if(!D||d>1||performance.now()-act>120000)return;D.s.tm=(D.s.tm||0)+d;if(run&&D.c)D.c.tm+=d;const t=day();if(D.s.ld!==t){D.s.ld=t;add('days');}dt0+=d;dirty=1;if(dt0>8){dt0=0;put();}}
export const flush=()=>{if(dirty)put();};
