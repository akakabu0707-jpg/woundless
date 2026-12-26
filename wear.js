/* 着替え。見た目だけが変わり、性能は付かない。
   s=場所（cog 歯車 / head 頭 / scarf 布 / tail 腰） i=形の名前 n=名前 q=手に入る条件 t=満たしたか v=いまの数 z=条件を伏せる
   形は wear.py と wear2.py が作る（wC_ wR_ wM_ wA_ wB_=歯車 wH_=頭 wN_ wS_=布 wT_=腰） */
import{FL}from'./engine.js';
export const SL=[['cog','歯車','真鍮'],['head','頭','鍵穴'],['scarf','布','赤い布'],['tail','腰','刃の裾']];
const b=(D,k)=>D.b[k]?.[0]||0,s=(D,k)=>D.s[k]||0,f=(D,k)=>!!D.wr.f[k],won=(D,g)=>D.R.some(R=>R.r==='w'&&g(R));
const cnt=(q,v,m,o)=>({q,v,t:D=>v(D)>=m,...o});
export const W=[
  {s:'cog',i:'moon',n:'月',q:'2ステージ目のボスを倒す',t:D=>b(D,'floor')>FL*2||s(D,'win')>0},
  {s:'cog',i:'ao',n:'青焼き',...cnt('鋭さを15まで上げる',D=>b(D,'st'),15)},
  {s:'cog',i:'key',n:'鍵盤',...cnt('1ターンに武器を15回使う',D=>b(D,'most'),15)},
  {s:'cog',i:'tama',n:'薬莢',z:1,q:'',t:D=>(D.e.coal?.[1]||0)>=3},
  {s:'cog',i:'kin',n:'金継ぎ',q:'命が10以下でボスを倒す',t:D=>f(D,'kin')},
  {s:'cog',i:'hone',n:'透かし彫り',q:'武器15個以下で登りきる',t:D=>won(D,R=>R.bag.length<=15)},
  {s:'cog',i:'star',n:'星図',q:'深更Ⅴを登りきる',t:D=>b(D,'asc')>5},
  {s:'head',i:'beak',n:'嘴',...cnt('錆で合わせて300の傷を与える',D=>s(D,'rust'),300)},
  {s:'head',i:'hat',n:'半面',...cnt('ねじを300個持つ',D=>b(D,'au'),300)},
  {s:'head',i:'hood',n:'頭巾',q:'2回敗れた敵を倒す',t:D=>f(D,'hood')},
  {s:'head',i:'helm',n:'兜',q:'傷を受けずに強敵に勝つ',t:D=>f(D,'helm')},
  {s:'head',i:'lantern',n:'角灯',q:'休憩で命を戻さずに登りきる',t:D=>f(D,'lantern')},
  {s:'scarf',i:'cape',n:'片外套',q:'1ステージ目のボスを倒す',t:D=>b(D,'floor')>FL||s(D,'win')>0},
  {s:'scarf',i:'ruff',n:'羽の襟',...cnt('敵を300体倒す',D=>s(D,'kill'),300)},
  {s:'scarf',i:'mail',n:'銀の肩衣',...cnt('防御を60まで上げる',D=>b(D,'gd'),60)},
  {s:'scarf',i:'stole',n:'長い帯',z:1,q:'',t:D=>f(D,'stole')},
  {s:'scarf',i:'coat2',n:'長外套',q:'深更Ⅲを登りきる',t:D=>b(D,'asc')>3},
  {s:'tail',i:'coat',n:'燕尾',...cnt('傷を受けずに10回勝つ',D=>s(D,'clean'),10)},
  {s:'tail',i:'tail',n:'節の尾',...cnt('60種類の武器を使う',D=>Object.values(D.w).filter(a=>a[0]>0).length,60)},
  {s:'tail',i:'belt',n:'剣帯',q:'3ターン以内にボスを倒す',t:D=>b(D,'boss')>0&&b(D,'boss')<=3},
  {s:'tail',i:'plate',n:'草摺',q:'深更Ⅰを登りきる',t:D=>b(D,'asc')>1},
  {s:'tail',i:'sash',n:'腰布',q:'遺物2つ以下で登りきる',t:D=>won(D,R=>R.re.length<=2)}];
export const of=k=>[null,...W.filter(x=>x.s===k)],by=(k,i)=>W.find(x=>x.s===k&&x.i===i);
