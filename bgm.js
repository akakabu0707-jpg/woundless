// どの場面で、どの曲か。曲そのものは music/（作り方は woundless-src の kyoku/）
// n=通常の戦い b=手ごわい相手 f=最後の相手 e=出来事 s=店 r=休憩 t=題
const BOSS={lock:'b4',stoker:'b4',twa:'b5',twb:'b5',clock:'b3',chess:'b2',loom:'b1',king:'f1',drake:'f1',orrery:'f2',prior:'f3'},
  // 場所の番号ごとに、前半の階と後半の階
  PL=[['n5','n1'],['n1','n4'],['n4','n3'],['n4','n4'],['n3','n5'],['n4','n2'],['n2','n3'],['n2','n5'],['n3','n2'],['n1','n3']],
  UNE=new Set(['names','grave','haze','statue','strand','ditch','failing','voices','shade','facing','duel','stage','hands','sleeper']);
/* 名前か null（曲なし）を返す。place=いまの場所の番号 top=題の曲 */
export function pickBgm(M,G,place,top){
  if(M==='title'||M==='asc')return top;if(!G)return null;
  if(M==='end')return G.over==='win'?'t2':null;if(M==='gift')return'e1';
  const t=M==='path'?null:G.cur?.t;
  if(t==='boss')return M==='fight'&&!G.over?BOSS[G.cur.en[0]]||'b4':null;
  if(t==='shop')return's1';if(t==='rest')return'r1';if(t==='event')return UNE.has(G.evk)?'e2':'e1';
  if(!t&&G.nd?.[0]?.t==='boss')return null;                       // 手ごわい相手の手前は、静かに
  return(PL[place]||PL[0])[G.fr>=4?1:0];
}
