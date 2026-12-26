// 同じ名前の関数が二つ書かれていないか（後ろの方だけが使われ、前の方が黙って消える）: node dup.mjs
import fs from'fs';import*as acorn from'acorn';let bad=0;const own=Object.create(null);
for(const f of['scene.js','lift.js','sets.js','fly.js','gfx.js','snd.js','bgm.js','auto.js']){const t=acorn.parse(fs.readFileSync(f,'utf8'),{ecmaVersion:'latest',sourceType:'module'});
 let cn='';const walk=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(walk);if(n.type==='ClassDeclaration')cn=n.id?.name;if(n.type==='ClassBody'){const s=new Set();for(const m of n.body){const k=m.key?.name;if(!k||m.kind==='get'||m.kind==='set')continue;if(s.has(k)){bad++;console.log('×',f,k);}s.add(k);if(cn==='Scene')(own[k]??=[]).push(f);}}
  if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&n.left.object.name==='P'&&n.right.type.includes('Function'))(own[n.left.property.name]??=[]).push(f);
  if(n.type==='CallExpression'&&n.callee.property?.name==='assign'&&n.arguments[1]?.type==='ObjectExpression')for(const p of n.arguments[1].properties)if(p.method)(own[p.key?.name]??=[]).push(f);
  for(const k in n)if(k!=='type')walk(n[k]);};walk(t);}
for(const[k,v]of Object.entries(own))if(v.length>1){bad++;console.log('× 重なり',k,v.join(' '));}console.log(bad?'問題 '+bad:'問題 0');
