// 面を減らす: 焼いた形から「手元用・舞台用・影用」の三種の面の並びを作る。頂点は使い回すので、色や陰はそのまま
// 使い方: node lod.mjs 入力.bin 出力.bin … / 許す誤差は、いちばん大きく映る時の画素から決める
import fs from'fs';import{MeshoptSimplifier as M}from'meshoptimizer';await M.ready;
const PX=130,NEAR=+(process.env.NEAR||.0011),MAIN=+(process.env.MAIN||.0028),COARSE=+(process.env.COARSE||.016),NW=+(process.env.NW||.0045);
// 人形（head を持つもの）は手元に来ないので、手元用は作らない。主人公だけは、着替えで大きく映るので作る
const args=process.argv.slice(2);let T0=0,T1=0,T2=0;const rep=[];
for(let a=0;a<args.length;a+=2){const b=fs.readFileSync(args[a]),n=b.readUInt32LE(0),h=JSON.parse(b.subarray(4,4+n)),d=b.subarray(4+n),out=[];let off=0;const put=u=>{const o=off;out.push(Buffer.from(u.buffer,u.byteOffset,u.byteLength));off+=u.byteLength;const p=(4-off%4)%4;if(p){out.push(Buffer.alloc(p));off+=p;}return o;};
  // 奥のぼけた層にしか出ない物は、もっと粗くてよい
  const FARM=new Set(['u_back','u_under','u_wheel','u_bell','u_ladle','u_rod','u_grill','w_back','w_under','w_bell','w_small','w_rope','y_back','y_under','y_esc','y_anc','y_pend','t_u','t_w','t_y','m_back','m_under','m_wheel','m_pump','m_ecc','c_back','c_under','c_great','c_rail','c_arm','c_leg','c_doll','q_back','q_under','q_ring','q_spin','q_drum','j_back','j_under','j_drum','j_roll','h_back','h_under','h_sph','h_scope','h_mount','v_back','v_under','v_sail','v_hub','v_cog','v_pin','g_back','g_under','g_big','g_mid','g_sml','g_col','g_wt']);
  const KEEP=new Set(['floor','drumA','drumB','drumF','u_floor','w_floor','y_floor','m_floor','c_floor','q_floor','j_floor','h_floor','v_floor','g_floor']);
  for(const k in h){const fig=k!=='hero'&&h[k].some(p=>p.n==='head');let s0=0,s1=0,s2=0;for(const p of h[k]){const cp=(o,l)=>d.buffer.slice(d.byteOffset+o,d.byteOffset+o+l),P=new Int16Array(cp(p.p,p.nv*8)),N=new Int8Array(cp(p.nr,p.nv*4)),C=new Uint8Array(cp(p.c,p.nv*4)),I0=p.w===2?new Uint16Array(cp(p.i,p.ni*2)):new Uint32Array(cp(p.i,p.ni*4)),I=new Uint32Array(I0),V=new Float32Array(p.nv*3),A=new Float32Array(p.nv*7);
      for(let i=0;i<p.nv;i++){for(let c=0;c<3;c++){V[i*3+c]=P[i*4+c]/32767*p.q;A[i*7+c]=N[i*4+c]/127;A[i*7+3+c]=C[i*4+c]/255;}A[i*7+6]=N[i*4+3]/127;}
      const sim=(ix,e,fl=[])=>{if(ix.length<36)return ix;const[r]=M.simplifyWithAttributes(ix,V,3,A,7,[NW,NW,NW,NW*1.2,NW*1.2,NW*1.2,NW*3],null,0,e,['ErrorAbsolute','Permissive','Prune',...fl]);return r.length>=3?r:ix;};
      const L=[];if(KEEP.has(k)){p.lod=[[0,p.ni]];const J=I0;s0+=p.ni/3;s1+=p.ni/3;delete p.ns;p.p=put(new Uint8Array(P.buffer));p.nr=put(new Uint8Array(N.buffer));p.c=put(new Uint8Array(C.buffer));p.i=put(new Uint8Array(J.buffer));continue;}if(!fig)L.push(sim(I,NEAR));L.push(sim(L[0]||I,FARM.has(k)?.011:k==='u_rim'?.0042:k==='g_idl'?.0075:/^([wymcqjhvg]_rim|g_ring)$/.test(k)?.0044:MAIN));const pos=(ix,e)=>{if(ix.length<36)return ix;const[r]=M.simplify(ix,V,3,0,e,['ErrorAbsolute','Permissive','Prune']);return r.length>=3?r:ix;};L.push(pos(p.ns<p.ni?I.subarray(0,p.ns):I,COARSE));
      let o=0;p.lod=L.map(x=>{const r=[o,x.length];o+=x.length;return r;});const J=new(p.nv<65536?Uint16Array:Uint32Array)(o);o=0;for(const x of L){J.set(x,o);o+=x.length;}
      s0+=p.ni/3;s1+=L[L.length-2].length/3;s2+=L[L.length-1].length/3;p.ni=J.length;delete p.ns;p.p=put(new Uint8Array(P.buffer));p.nr=put(new Uint8Array(N.buffer));p.c=put(new Uint8Array(C.buffer));p.i=put(new Uint8Array(J.buffer));}
    T0+=s0;T1+=s1;T2+=s2;rep.push([k,s0|0,s1|0,s2|0]);}
  let j=Buffer.from(JSON.stringify(h));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const l=Buffer.alloc(4);l.writeUInt32LE(j.length);fs.writeFileSync(args[a+1],Buffer.concat([l,j,...out]));}
rep.sort((a,b)=>b[1]-a[1]);console.log(rep.slice(0,+(process.env.TOP||26)).map(r=>r.join(' ')).join('\n'));console.log('合計',T0|0,'→ 舞台',T1|0,'影',T2|0);
