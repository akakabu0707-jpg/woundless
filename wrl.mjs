// 着替えの条件を一つずつ確かめる: 満たす一歩手前では手に入らず、満たすと手に入る
const M={};globalThis.localStorage={getItem:k=>M[k]??null,setItem:(k,v)=>{M[k]=''+v;},removeItem:k=>{delete M[k];}};
const E=await import('./engine.js'),ST=await import('./stat.js'),WR=await import('./wear.js');let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'○':'×',n,x);};
const has=i=>!!ST.get().wr.got[i],base=(o={})=>{M['karakuri-st']=JSON.stringify({v:1,s:{},b:{},w:{},r:{},e:{},R:[],c:null,...o});ST.load();};
const pair=(i,a,z)=>{base(a);const p=has(i);base(z);ok(WR.W.find(x=>x.i===i).n,!p&&has(i),p?'手前で手に入った':has(i)?'':'手に入らない');};
pair('moon',{b:{floor:[18]}},{b:{floor:[19]}});pair('cape',{b:{floor:[9]}},{b:{floor:[10]}});pair('ao',{b:{st:[14]}},{b:{st:[15]}});pair('key',{b:{most:[14]}},{b:{most:[15]}});pair('tama',{e:{coal:[3,2,0,0,0]}},{e:{coal:[3,3,0,0,0]}});pair('star',{b:{asc:[5]}},{b:{asc:[6]}});pair('coat2',{b:{asc:[3]}},{b:{asc:[4]}});pair('plate',{b:{asc:[1]}},{b:{asc:[2]}});
pair('beak',{s:{rust:299}},{s:{rust:300}});pair('hat',{b:{au:[299]}},{b:{au:[300]}});pair('ruff',{s:{kill:299}},{s:{kill:300}});pair('mail',{b:{gd:[59]}},{b:{gd:[60]}});pair('coat',{s:{clean:9}},{s:{clean:10}});pair('belt',{b:{boss:[4]}},{b:{boss:[3]}});
const w=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['w'+i,[1,0,0,0,0]]));pair('tail',{w:w(59)},{w:w(60)});const R=(r,b,e)=>[{d:0,r,bag:Array(b).fill('sword'),re:Array(e).fill('egg')}];pair('hone',{R:R('w',16,5)},{R:R('w',15,5)});pair('sash',{R:R('w',20,3)},{R:R('w',20,2)});base({R:R('d',10,0)});ok('倒れた旅では手に入らない',!has('hone')&&!has('sash'));
pair('hood',{e:{umb:[3,0,2,0,0]}},{e:{umb:[3,1,2,0,0]}});
// 旅の中で満たす物
const run=(o={})=>{base();const G=E.newRun(5);ST.begin(G);Object.assign(G,o);return G;},fight=(G,t,en)=>{G.cur={t,en};E.startFight(G);ST.room(G);return G;};
{const G=fight(run({hp:11}),'boss',['lock']);G.hp=11;ST.won(G);ok('金継ぎ: 命11では手に入らない',!has('kin'));}{const G=fight(run(),'boss',['lock']);G.hp=10;ST.won(G);ok('金継ぎ: 命10',has('kin'));}{const G=fight(run(),'fight',['umb']);G.hp=3;ST.won(G);ok('金継ぎ: ボスでなければ手に入らない',!has('kin'));}
{const G=fight(run(),'elite',['umb']);ST.get().c.ftk=1;ST.won(G);ok('兜: 傷を受けていたら手に入らない',!has('helm'));}{const G=fight(run(),'elite',['umb']);ST.won(G);ok('兜',has('helm'));}
{const G=run();ST.end(ST.get().c.last,'w',null);ok('角灯: 休まずに',has('lantern'));}{const G=run();ST.rested();ST.end(ST.get().c.last,'w',null);ok('角灯: 休んだら手に入らない',!has('lantern'));}{const G=run();ST.end(ST.get().c.last,'d','umb');ok('角灯: 倒れたら手に入らない',!has('lantern'));}
{const G=run();ST.diff(G,false);ST.put();ok('長い帯: 孵る前',!has('stole'));G.egd=1;ST.diff(G,false);ST.put();ok('長い帯',has('stole'));const q=ST.wtell();ok('知らせは一度だけ',q.some(x=>x.i==='stole')&&!ST.wtell().length);const nw=ST.end(ST.get().c.last,'d','umb');ok('旅の終わりにまとめて出る',nw.w.includes('stole'),JSON.stringify(nw.w));}
// 2回敗れた敵を、そのあと倒す
{base({e:{umb:[2,0,2,0,0]}});const G=E.newRun(5);ST.begin(G);fight(G,'fight',['umb']);ok('頭巾: まだ',!has('hood'));const K=ST.kinds(G);ST.freed(G,[{t:'die',e:G.en[0].id}],0,K);ST.won(G);ok('頭巾: 倒した',has('hood'));}
// 前の版から続いている旅
{base({c:{t:1,tm:0,dm:0,tk:0,hit:0,td:0,us:0,fl:3,fdm:0,ftk:0,nw:{},au:0,hp:70,mhp:70,bag:{},re:[],last:{sg:2,fr:8,asc:0,bag:Array(20).fill('sword'),re:['a','b','c']}}});ST.end(ST.get().c.last,'w',null);ok('前の版から続く旅では、休んだか分からないので角灯は出ない',!has('lantern'));ok('勝てば月と片外套は手に入る',has('moon')&&has('cape'));}
// 着る
base({b:{floor:[19]}});ok('着る前は元の姿',Object.values(ST.worn()).every(x=>x===null));ST.wset({cog:'moon',head:'beak'});ok('手に入れた物だけ着る',ST.worn().cog==='moon'&&ST.worn().head===null);ST.load();ok('開き直しても残る',ST.worn().cog==='moon');ok('新しい物の数',ST.wnew()===2,ST.wnew());ST.wsee('moon');ok('見ると減る',ST.wnew()===1);
ok('名前の重なりなし',new Set(WR.W.map(x=>x.n)).size===WR.W.length&&new Set(WR.W.map(x=>x.i)).size===WR.W.length,WR.W.length);console.log(bad?'問題 '+bad:'問題 0');
