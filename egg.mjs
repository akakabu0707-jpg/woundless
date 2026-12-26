// 冷たい卵: いつ拾っても、そのあと四回勝てば孵るか。勝ち方・報酬の受け取り方を変えて確かめる
import*as E from'./engine.js';const T=['fight','elite','boss'];let bad=0,n=0;const hist={};
for(let s=1;s<=400;s++){const G=E.newRun(s*7919);G.sg=s%3;let w=0,got=0;E.gain(G,'egg');for(let i=0;i<8;i++){const t=T[(s+i)%5===0?1:(s+i)%7===0?2:0];G.cur={t,en:['umb']};G.nd=null;G.q=[];E.startFight(G);for(const e of G.en)e.hp=0;G.over='win';E.afterFight(G);w++;const h=G.q.some(q=>/卵/.test(q.src));if(h&&!got){got=w;}while(G.q.length){const q=G.q.shift();if(q.t==='relic'&&s%2&&q.o.length)E.gain(G,q.o[0]);}}n++;hist[got]=(hist[got]||0)+1;if(got!==4)bad++;}
console.log('試した回数',n,'四回目で孵らなかった',bad,JSON.stringify(hist));
