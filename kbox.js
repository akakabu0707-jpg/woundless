import*as T from'three';
/* 鍵箱。上の空いた所に、六つの掛け具のある浅い木箱を出し、持っている鍵を一本ずつ吊る
   keys({L:[{id,k}],out,y0,y1}) 箱を出す（同じ箱なら、鍵だけ入れ替える）。out=入りきらない鍵の id。底の棚に置く
   keys(null) しまう / keySel(id) 選んだ鍵を手前へ / keyAt(x,y) その位置の鍵 */
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,DX=.285,HY=.334,HZ=.082,KS=.77,W=2.03,H=1.36,BZ=-.088,D=2.2*1.0;
export function kbox(P,{build,mat,mdl,PI}){
  const top={},topOf=n=>top[n]??=(()=>{const b=build(n,new T.MeshBasicMaterial(),{noshadow:1}).root,v=V();b.updateMatrixWorld(true);let hi=-9,lo=9;b.traverse(q=>{if(!q.isMesh)return;const p=q.geometry.attributes.position;for(let i=0;i<p.count;i+=2){v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld);hi=Math.max(hi,v.y);lo=Math.min(lo,v.y);}});return[hi,lo];})();
  // 布に落ちる影。形をそのまま奥の板へ押しつけて描く
  const shM=S=>S.kshM??=new T.ShaderMaterial({transparent:true,depthWrite:true,depthFunc:T.LessDepth,uniforms:{z:{value:-1},s:{value:1},o:{value:.5}},vertexShader:'uniform float z,s;void main(){vec4 v=modelViewMatrix*vec4(position,1.);float d=max(0.,v.z-z);v.xy+=d*vec2(.34,-.52);v.z=z+.002*s;gl_Position=projectionMatrix*v;}',fragmentShader:'uniform float o;void main(){gl_FragColor=vec4(0.,0.,0.,o);}'});
  P.keys=function(o){let b=this.kb;if(!o){if(b)b.on=0;return;}
    if(!b){b=this.kb={g:new T.Group(),K:new Map(),u:0,on:0,sel:null};b.m=mat({near:1,rim:.30});b.box=build('kc_box',b.m,{noshadow:1}).root;b.g.add(b.box);this.cam.add(b.g);b.g.visible=false;}
    b.on=1;b.o=o;const ids=new Set(o.L.map(a=>a.id));for(const[id,q]of b.K)if(!ids.has(id)){b.g.remove(q.g);b.K.delete(id);}
    let j=0;for(const a of o.L){const out=a.id===o.out,s=out?-1:j++;let q=b.K.get(a.id);if(q&&q.k!==a.k){b.g.remove(q.g);b.K.delete(a.id);q=null;}
      if(!q){const n=mdl(a.k),m=mat({near:1,rim:.45}),r=build(n,m,{noshadow:1}).root,sw=new T.Group(),g=new T.Group(),[hi]=topOf(n),rg=build('kc_ring',m,{noshadow:1}).root,sh=[];r.scale.setScalar(KS);r.position.y=-hi*KS-.022;sw.add(r,rg);g.add(sw);r.traverse(x=>{if(x.isMesh){const c=new T.Mesh(x.geometry,shM(this));c.frustumCulled=false;c.renderOrder=2;sh.push([x,c]);}});for(const[x,c]of sh)x.add(c);q={id:a.id,k:a.k,g,sw,r,rg,m,u:m.userData.u,s:null,a:0,v:0,l:0,p:V(),ph:Math.random()*6,out};b.g.add(g);b.K.set(a.id,q);}
      q.to=out?V(-.30,-.392,.165):V((s-2.5)*DX,HY,HZ);if(q.s==null)q.p.copy(q.to);else if(q.s!==s)q.v+=2.2;q.s=s;q.out=out;}
    b.n=j;};
  P.keySel=function(id){const b=this.kb;if(!b||b.sel===id)return;const q=b.K.get(id),p=b.K.get(b.sel);if(q)q.v+=1.5;if(p)p.v-=1.1;b.sel=id;};
  P.keyAt=function(x,y){const b=this.kb;if(!b?.on||!b.s)return null;const X=(x-b.x)/b.s,Y=(b.y-y)/b.s;let m=null,d0=.24;for(const q of b.K.values()){const d=q.out?Math.max(0,Math.abs(X-q.to.x-.27)-.34)+Math.abs(Y-q.to.y)*1.2:Math.abs(X-q.to.x)+Math.max(0,Math.abs(Y-.02)-.52);if(d<d0){d0=d;m=q.id;}}return m;};
  P.keyTick=function(dt){const b=this.kb;if(!b)return;b.u=cl(b.u+dt*(b.on?4.2:-6.5));b.g.visible=b.u>0;if(!b.u){if(b.K.size){for(const q of b.K.values())b.g.remove(q.g);b.K.clear();b.sel=null;}return;}
    const o=b.o,u=b.u*b.u*(3-2*b.u),s=b.s=Math.min((this.w-22)/W,(o.y1-o.y0)/H);b.x=this.w/2;b.y=o.y1-H/2*s;b.g.position.copy(this.px(b.x,b.y+(1-u)*16,D));const k=s*this.pxw*D/2.2;b.g.scale.setScalar(k);const U=shM(this).uniforms;U.z.value=-D+BZ*k;U.s.value=k;U.o.value=.50*u;
    b.m.userData.u.uTint.value.setScalar(mix(.10,.92,u));const some=b.sel!=null&&b.K.has(b.sel);
    for(const q of b.K.values()){const on=q.id===b.sel;q.l+=((on?1:0)-q.l)*(1-Math.exp(-dt*13));q.p.lerp(q.to,1-Math.exp(-dt*9));const rest=q.out?PI/2-.06:.012*Math.sin(this.t*1.1+q.ph);for(let i=0;i<2;i++){const d=dt/2;q.v+=((rest-q.a)*(q.out?160:46)-q.v*(q.out?18:3.1))*d;q.a+=q.v*d;}
      q.sw.rotation.set(0,q.out?0:.16*Math.sin(this.t*.8+q.ph)*.4,q.a);q.g.position.set(q.p.x,q.p.y+(q.out?.05:0)*q.l,q.p.z+.10*q.l);q.g.scale.setScalar(1+.10*q.l);q.rg.visible=!q.out;q.u.uTint.value.setScalar(mix(.10,some?mix(q.out?.88:.58,1.06,q.l):.92,u));q.u.uRim.value=.35+.35*q.l;}};}
