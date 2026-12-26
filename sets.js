// 出来事・店・休憩の置物。盤の上に灯りを立て、その下に物を置く。形は手持ちの造形と props.py の家具を組み合わせる
// 一つの置物: [形, 右, 手前, 高さ(家具は倍率), 向き, {y:浮かせる高さ, r:[傾き], a:動き, mu:石や鋳物に見せる, pt:{部品:隠す}}]
// 人形は {n:敵の名, x,z, s:大きさ, ry:向き, f:1=止まっている, dk:影だけ}
import * as T from 'three';
const PI=Math.PI,lp=(x,z,r=0)=>['p_lamp',x,z,1.1,r,{lit:1}];
const S0={
doll:[lp(2.15,-1.35,2.6),['p_plinth',1.05,-.35,1.15,0],{n:'pup',x:1.05,z:-.35,s:1.35,y:.42,f:1}],
oil:[lp(2.0,-1.2,2.6),['*pool',.95,.0,1.15,0],['r_oilcan',1.85,.45,.55,-.6,{r:[0,0,1.35]}],['r_coin',.80,.06,.16,.4,{r:[-1.35,0,0],y:.02,a:'glint'}]],
grind:[lp(2.45,.9,2.9),['grindw',.55,.35,1.05,-.35,{a:'roll'}],{n:'smith',x:1.55,z:-.55,s:1.12}],
hole:[['p_arch',1.35,-1.15,1.0,-.30,{pt:{d0:0,d1:0}}],['*hearth',1.35,-1.15,1,0]],
scale:[lp(2.35,-1.0,2.6),['p_plinth',1.15,-.25,1.10,0],['scale',1.15,-.25,1.20,-.25,{y:.40,a:'tip'}]],
dice:[lp(2.25,-1.0,2.6),['p_table',1.15,-.25,1.1,-.12],['box',1.05,-.22,.46,.3,{y:.80,a:'rattle'}],['r_ticket',1.62,-.10,.20,-.5,{y:.80,r:[-1.25,0,0]}]],
arm:[lp(2.45,.55,2.9),['p_rack',1.15,-.75,1.2,-.18],['great',.60,-.62,1.55,-.18,{y:.10,r:[-.10,0,0]}],['axe',.98,-.62,1.42,-.18,{y:.10,r:[-.10,0,0]}],['spear',1.36,-.68,1.95,-.18,{y:.06,r:[-.10,0,0]}],['sword',1.72,-.72,1.35,-.18,{y:.10,r:[-.10,0,0]}]],
glass:[lp(2.35,.2,2.9),{n:'mirror',x:1.15,z:-.55,s:1.12,f:1}],
desk:[['p_desk',1.30,-.45,1.12,-.10],['lantern',1.95,-.55,.62,.3,{y:.85,lit:1}],['p_chair',.95,.45,1.12,2.75],['r_watch',.85,-.40,.30,.4,{y:.86,r:[-1.2,0,0]}],['p_roll',1.42,-.42,.55,.12,{y:.85}]],
tube:[lp(2.15,.35,2.9),['p_tube',1.10,-.55,1.25,.10,{a:'hum'}]],
altar:[lp(2.25,.10,2.9),['p_plinth',1.10,-.45,1.35,0],['hero',1.10,-.45,1.75,-.75,{y:.49,mu:1,pt:{arm:0,bag:0,cog:0,scarf:0}}]],
stage:[lp(-.15,-1.75,.4),lp(2.45,-.55,2.7),['p_plinth',1.15,-.75,1.75,0],{n:'pup',x:.80,z:-.70,s:1.0,y:.64,trn:-.9},{n:'pup',x:1.50,z:-.78,s:1.0,y:.64,trn:.9}],
cold:[lp(2.25,-.95,2.6),['p_plinth',1.10,-.20,1.05,0],['anvil',1.10,-.20,.82,-.35,{y:.38}],['hammer',1.62,.42,.95,.9,{r:[0,0,1.25]}]],
names:[lp(2.35,-.60,2.7),['p_shelf',.75,-1.55,1.05,.05],['p_table',1.25,-.05,1.05,-.15],['r_ledger',1.15,-.02,.52,-.15,{y:.78,r:[-1.05,0,0]}],['ink',1.70,-.10,.32,0,{y:.78}]],
cards:[lp(2.35,-.75,2.7),['p_table',1.10,-.10,1.08,-.08],['p_chair',1.55,-.95,1.08,.1],...[-.42,0,.42].map((d,i)=>['p_card',1.08+d,.02+i*.02,1,.08-i*.10,{y:.82}]),['r_pipe',1.72,-.32,.24,.6,{y:.80,a:'smoke'}]],
tailor:[lp(2.35,.60,2.9),{n:'spool',x:1.25,z:-.35,s:1.18},['needle',.45,-.85,.80,.3,{r:[0,0,.5]}]],
sleeper:[lp(2.45,.35,2.9),{n:'bear',x:1.35,z:-.50,s:1.30,sl:1},['r_pillow',.62,.30,.30,.3]],
heap:[lp(2.40,-1.05,2.6),['p_heap',1.10,-.15,1.35,.2]],
oilman:[lp(2.45,.55,2.9),{n:'jug',x:1.30,z:-.45,s:1.25},['pot',.55,-.95,.62,.2],['r_oilcan',2.05,-1.05,.55,-.4]],
grave:[lp(2.35,-1.0,2.6),['p_hands',1.05,-.10,1.35,-.15]],
stairs:[lp(2.55,.45,2.9),['p_stair',1.15,-.70,1.05,.35]],
music:[lp(2.30,-.90,2.6),['p_table',1.12,-.20,1.08,-.12],['box',1.02,-.18,.50,-.25,{y:.79}],['r_comb',1.55,-.05,.26,.4,{y:.79,r:[-1.2,0,0]}]],
market:[['p_stall',1.20,-.45,1.10,-.08],['lantern',.48,-.55,.55,.2,{y:.83,lit:1}],['r_wallet',.92,-.42,.30,.2,{y:.83}],['r_crown',1.32,-.42,.30,0,{y:.83}],['r_compass',1.72,-.42,.28,-.2,{y:.83,r:[-.5,0,0]}],{n:'purse',x:2.05,z:.60,s:.95,f:1},{n:'tea',x:1.30,z:-1.45,s:1.05,f:1}],
facing:[lp(.55,-1.75,.3),{n:'mirror',x:.55,z:-.95,s:1.0,f:1,ry:.75},{n:'mirror',x:2.05,z:.25,s:1.0,f:1,ry:-1.35}],
cradle:[lp(2.25,-.95,2.6),['p_cradle',1.10,-.15,1.25,-.30,{a:'rock'}]],
dressing:[lp(2.40,-.35,2.8),['p_table',1.15,-.40,1.10,-.10],['mask',1.05,-.34,.52,-.10,{y:.81,r:[-.18,0,0]}],['p_chair',.60,.52,1.05,2.6],['r_bcandle',1.72,-.40,.38,0,{y:.81,lit:.6}]],
tally:[lp(2.45,.55,2.9),{n:'judge',x:1.30,z:-.55,s:1.15},['r_ledger',.50,-.05,.55,.35,{r:[-1.15,0,0]}],['r_abacus',2.00,.40,.42,-.4,{r:[-1.0,0,0]}]],
hands:[lp(2.55,.25,2.9),['p_shelf',1.20,-.85,1.12,-.05],...[[-.42,.66],[.02,.66],[.44,.66],[-.40,1.24],[.42,1.24]].map(([x,y],i)=>['r_whand',1.20+x,-.80,.44,-.1+i*.13,{y}]),['r_whand',1.22,-.78,.46,0,{y:1.24,a:'beckon'}]],
haze:[{n:'copy',x:1.30,z:-.65,s:1.35,dk:.16},['r_pipe',.72,-.10,.34,.4,{y:.92,a:'smoke',big:1}]],
supper:[lp(2.55,-.95,2.6),['p_desk',1.25,-.25,1.10,-.06],['p_chair',.70,-1.10,1.0,.1],['p_chair',1.70,-1.10,1.0,-.1],{n:'twa',x:.70,z:-1.02,s:1.02,f:1,trn:.5},{n:'twb',x:1.72,z:-1.02,s:1.02,f:1,trn:.3},['r_cup',.75,-.10,.20,0,{y:.83}],['r_bowl',1.20,-.15,.18,0,{y:.83}],['r_spoon',1.52,.02,.24,.6,{y:.83,r:[-1.4,0,0]}],['r_cup',1.82,-.15,.20,0,{y:.83}]],
statue:[lp(2.30,.25,2.9),['p_plinth',1.15,-.50,1.35,0],{n:'knight',x:1.15,z:-.50,s:1.02,y:.49,f:1,mu:1},...[[.55,.45,.3],[.82,.62,-.6],[1.15,.55,1.1]].map(([x,z,r])=>['r_coin',x,z,.16,r,{r:[-1.35,0,0],y:.03}])],
strand:[lp(2.30,-.95,2.6),['r_redstring',.95,.10,.42,.3],['*thread',.95,.10,1,0]],
levers:[lp(2.45,-.55,2.7),['p_lever',1.12,-.10,1.30,-.12]],
lift:[lp(2.55,.35,2.9),['p_cage',1.15,-.50,1.15,.2,{a:'sway'}]],
duel:[['p_arch',1.30,-.95,1.0,-.28],['knife',1.10,-.42,.62,-.28,{y:.92,r:[1.25,0,0]}],['p_card',1.12,-.60,1.5,-.28,{y:.80,r:[1.35,0,0]}],lp(2.55,-.10,2.8)],
ditch:[['p_ditch',1.05,-.10,1.05,1.05,{a:'molten'}],['sword',1.95,-.95,1.05,.4,{r:[.5,0,.35],y:.05}]],
failing:[lp(2.25,-.85,2.6),['p_plinth',1.12,-.25,1.10,0],['p_case',1.12,-.25,1.25,0,{y:.40}],['r_heart',1.12,-.25,.56,-.3,{y:.52,a:'beat'}]],
plans:[lp(2.55,.15,2.9),['p_shelf',1.05,-1.00,1.12,0],['p_roll',.75,-.92,.72,0,{y:.66}],['p_roll',1.42,-.92,.70,.03,{y:.66}],['p_roll',1.05,-.92,.72,0,{y:1.26}],['p_roll',1.95,.35,.95,.5],{n:'pup',x:.38,z:.05,s:1.0}],
leak:[lp(2.35,-.85,2.6),['basin',1.05,-.10,.52,0],['basin',1.85,.45,.36,.4],['r_bowl',.45,.55,.24,0],['*drip',1.05,-.10,1,0]],
child:[lp(2.35,.35,2.9),{n:'matryb',x:1.35,z:-.70,s:.85,trn:2.5}],
parent:[lp(2.35,.45,2.9),{n:'umb',x:1.30,z:-.45,s:1.25}],
toll:[['p_arch',1.75,-1.25,.98,-.45],{n:'judge',x:.95,z:.00,s:1.05},lp(2.55,.35,2.9)],
voices:[lp(2.35,-.85,2.6),['p_well',1.10,-.20,1.15,.25,{a:'echo'}]],
shade:[['p_shelf',.95,-1.30,1.05,.05],{n:'master',x:1.45,z:-.30,s:1.12,dk:.045,eye:1},['r_bcandle',.55,-1.22,.30,0,{y:.62,lit:.5}]],
lesson:[lp(2.55,-.75,2.7),{n:'pup',x:1.95,z:-.05,s:1.25,f:1,ry:-2.0},{n:'copy',x:.90,z:-.60,s:1.25,ry:1.15}],
'@shop':[['p_stall',1.25,-.55,1.12,-.08],['lantern',.50,-.60,.55,.2,{y:.85,lit:1}],['r_abacus',1.25,-.45,.34,-.05,{y:.85,r:[-.9,0,0]}],['box',1.85,-.60,.42,-.3,{y:.85}],['satchel',2.20,.40,.62,-.5],['p_heap',.35,-1.75,.62,.6]],
'@rest':[['p_brazier',.10,.20,1.30,0],['*flame',.10,.20,1,0],['p_chair',1.35,-.95,1.05,-.35],['anvil',2.05,.05,.70,-.5],['r_oilcan',.62,-1.25,.46,.3],['satchel',2.15,-.85,.55,-.6]]};
export const hasSet=k=>!!S0[k];
export default function sets(Scene,{V,TAU,LT,time,fireMat,cl,mix,R,E,ss,mat,build,MOD,rattle,mdl,WM}){const P=Scene.prototype,bx=new T.Box3(),v=V();
  // 傾けたあとの形の、足もとと高さを測る
  const fitB=o=>{bx.makeEmpty();o.updateMatrixWorld(true);o.traverse(q=>{if(q.isMesh&&q.visible){const p=q.geometry.attributes.position,s=Math.max(1,p.count>4000?5:2);for(let i=0;i<p.count;i+=s){v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld);bx.expandByPoint(v);}}});return bx;},BC={};
P.layOut=function(k){this.clearSet(1);if(this.old_){this.s.remove(this.old_.g);if(this.old_.fl)this.s.remove(this.old_.fl.w);for(const q of this.old_.L)if(q.gl)this.s.remove(q.gl);this.old_=null;}const D=S0[k];if(!D)return false;const st=this.sets={k,L:[],t:0,m:mat({rim:.95,ch:1,e:2.3}),mu:mat({rim:.8,ch:1,mu:.82,e:.2}),tw:[]},foes=[];st.m.userData.u.uTint.value.setScalar(.0001);st.mu.userData.u.uTint.value.setScalar(.0001);st.g=new T.Group();this.s.add(st.g);
  for(const d of D){if(!Array.isArray(d)){foes.push(d);continue;}const[key,x,z,h,ry=0,o={}]=d;if(key[0]==='*'){this['set_'+key.slice(1)](st,x,z,h);continue;}if(!MOD[key]&&!MOD[mdl(key)])continue;const n=MOD[key]?key:mdl(key),b=build(n,o.mu?st.mu:st.m),g=new T.Group(),r=new T.Group();if(o.pt)for(const p in o.pt)if(b.P[p])b.P[p].visible=!!o.pt[p];r.add(b.root);if(o.r)r.rotation.set(...o.r);let sc=h,oy=0;if(!n.startsWith('p_')){const id=n+(o.r||'')+h,c=BC[id]??=(()=>{const B=fitB(r);return[B.max.y-B.min.y,B.min.y,Math.max(B.max.x-B.min.x,B.max.z-B.min.z)];})();sc=h/Math.max(c[0],c[2]*.55);oy=-c[1]*sc;}
    r.scale.setScalar(sc);r.position.y=oy;g.add(r);g.position.set(x,o.y||0,z);g.rotation.y=ry;st.g.add(g);const q={k:key,b,g,r,o,x,z,y:o.y||0,ry,sc,oy,ph:Math.random()*6,ao:o.y?0:(n.startsWith('p_')?{p_lamp:.22,p_chair:.30,p_plinth:.62,p_table:.62,p_desk:.70,p_stall:.66,p_shelf:.62,p_well:.66,p_heap:.70,p_hands:.5}[n]??.42:.26*Math.min(1.6,h+.4))};if(o.lit){const w=q.gl=this.glow(1,.66,.32,0);w.scale.setScalar(1.15*(o.lit===1?1:.8));}st.L.push(q);}
  this.addFoes(foes.map(f=>f.n));this.en.forEach((e,i)=>{const f=foes[i];e.x=f.x;e.z=f.z;e.sc=e.f.sc*f.s/1.15;e.b.root.scale.setScalar(e.sc);e.oy=f.y||0;e.frz=f.f?1:0;e.trn=f.trn||0;if(f.ry!=null)e.fry=f.ry;e.npc=f;e.gt=R(4,2);if(f.mu){e.u.uMu.value=.82;}if(f.f){e.u.uE.value=-.6;}e.bow=f.bow||0;if(f.sl){e.zz=1;e.g_={zz:1};}e.ar=0;e.u.uTint.value.setScalar(.0001);e.b.root.position.set(e.x,f.y||0,e.z);e.st_=f.dk??1;});return true;};
/* 灯りがともって、置物が浮かび上がる */
P.showSet=async function(){const st=this.sets;if(!st)return;st.on=1;this.sfx('lamp',V(1.5,1,0));await this.tween(.9,(_,u)=>{const k=ss(0,1,u);st.kk=k;st.m.userData.u.uTint.value.setScalar(Math.max(.0001,Math.sqrt(k)));st.mu.userData.u.uTint.value.setScalar(Math.max(.0001,.80*Math.sqrt(k)));for(const e of this.en)if(e.npc){const a=k*e.st_;e.ar=a;e.u.uTint.value.setScalar(Math.max(.0001,Math.sqrt(a)*(e.npc.mu?.8:1)));e.u.uRim.value=1.25*Math.max(a,e.st_<1?k*.35:0);if(e.npc.eye)e.eye=k*.6;}},E.lin);};
P.clearSet=function(now){const st=this.sets;if(!st)return;this.sets=null;this.old_=now?null:st;const L=this.en.filter(e=>e.npc);this.en=this.en.filter(e=>!e.npc);const end=()=>{if(this.old_===st)this.old_=null;st.g.children.forEach(c=>{if(c.isMesh){c.geometry.dispose();c.material.dispose();}});this.s.remove(st.g);if(st.fl)this.s.remove(st.fl.w);for(const q of st.L)if(q.gl)this.s.remove(q.gl);for(const e of L){this.s.remove(e.b.root);if(e.gl)this.s.remove(e.gl);}st.m.dispose();st.mu.dispose();};if(now)return end();for(const e of L)if(e.gl)e.gl.visible=false;this.tween(.45,(_,u)=>{const k=Math.max(.0001,1-u);st.m.userData.u.uTint.value.setScalar(k);st.mu.userData.u.uTint.value.setScalar(k*.9);for(const e of L){e.u.uTint.value.setScalar(k*Math.sqrt(e.st_));e.u.uRim.value=k;}st.kk=1-u;},E.lin).then(end);};
/* 足もとの黒い油だまり */
P.set_pool=function(st,x,z,h){const m=new T.Mesh(new T.CircleGeometry(1,40),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t,k;void main(){float a=atan(u.y,u.x),r=length(u)/(.80+.07*sin(a*3.+1.)+.05*sin(a*5.+2.4));float e=smoothstep(1.,.96,r);if(e<=0.)discard;vec2 p=u*3.;float w=sin(p.x*2.1+sin(p.y*1.7+t*.4)*1.2+t*.3)*sin(p.y*2.6-p.x*.7-t*.22);float s=smoothstep(.72,.98,w)*.10+smoothstep(.90,.985,r)*smoothstep(-.2,.9,u.y-u.x*.4)*.35;gl_FragColor=vec4(vec3(.0016,.0014,.0018)+vec3(.75,.62,.46)*s,e*k);}'}));m.rotation.x=-PI/2;m.position.set(x,.012,z);m.scale.set(h,h*.80,1);m.renderOrder=1;st.g.add(m);st.pool=m.material.uniforms;};
P.set_flame=function(st,x,z){const m=new T.Mesh(new T.PlaneGeometry(1.05,1.45),new T.ShaderMaterial({uniforms:{uNz:LT.nz,uTime:time,h:{value:0}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,vertexShader:'varying vec2 u;void main(){u=vec2(uv.x*2.-1.,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D uNz;uniform float uTime,h;void main(){float t=uTime;vec2 p=u;p.x+=(texture2D(uNz,vec2(u.x*.10+.2,u.y*.22-t*.23)).r-.5)*1.0*u.y;float a=texture2D(uNz,vec2(p.x*.20,p.y*.24-t*.42)).r,b=texture2D(uNz,vec2(p.x*.43+.4,p.y*.52-t*.70)).r,f=a*.6+b*.4;
 float w=.74*pow(max(0.,1.-u.y),.62)*smoothstep(-.02,.16,u.y)+.04;float k=(1.-smoothstep(.0,1.,abs(p.x)/w))*1.30+(f-.52)*2.7-u.y*.62-smoothstep(1.,1.5,abs(p.x)/w)*3.;k*=h;
 vec3 c=vec3(.34,.030,.004)*smoothstep(.02,.40,k)+vec3(.95,.20,.018)*smoothstep(.30,.80,k)+vec3(.95,.52,.10)*smoothstep(.70,1.25,k)+vec3(.8,.65,.35)*smoothstep(1.15,1.8,k);gl_FragColor=vec4(c*1.15,0.);}`}));m.renderOrder=3;m.frustumCulled=false;m.position.set(x,1.42,z+.02);st.g.add(m);st.fl={m,x,z};const w=this.glow(1,.48,.16,0);w.scale.setScalar(3.4);w.position.set(x,1.1,z);st.fl.w=w;};
P.set_hearth=function(st,x,z){const m=new T.Mesh(new T.PlaneGeometry(1.50,2.14),fireMat({LT,time}));m.position.set(x,1.08,z-.04);m.rotation.y=-.30;m.material.uniforms.h.value=0;st.g.add(m);st.fire={m,x,z};};
P.set_thread=function(st,x,z){const c=new T.CatmullRomCurve3([[x+.10,.10,z],[x+.35,.04,z-.10],[x+.55,.10,z-.35],[x+.50,1.2,z-.55],[x+.62,3.2,z-.75],[x+.55,6.5,z-.95]].map(a=>V(...a)));const m=new T.Mesh(new T.TubeGeometry(c,60,.010,5),new T.MeshBasicMaterial({color:new T.Color(.42,.035,.03)}));m.layers.enable(1);st.g.add(m);st.th=m;};
P.set_drip=function(st,x,z){st.dr={x,z,t:.4};};
P.setTick=function(dt){const st=this.sets||this.old_;if(!st)return;const t=st.t+=dt,k=st.kk||0,hit=st.hit=(st.hit||0)*Math.exp(-dt*2.2);if(st.pool){st.pool.t.value=t;st.pool.k.value=k;}if(st.th)st.th.material.color.setRGB(.42*k*k,.035*k*k,.03*k*k);
  if(st.dr&&k>.6){const d=st.dr;d.t-=dt;if(d.t<0){d.t=R(1.15,.75);const L=[[d.x,d.z,.30],[1.85,.45,.2],[.45,.55,.14]][Math.random()*2.99|0];this.tween(.52,(_,u)=>{},E.in);this.spark.put(V(L[0],5.2,L[1]),V(0,-1,0),.62,.026,[.8,.95,1.1],{g:24,d:0,al:.8});this.wait(.60).then(()=>{if(this.sets!==st)return;this.wave(V(L[0],L[2],L[1]),.30,.5);this.sfx('lat',V(L[0],0,L[1]),{g:.35,r:1.9});for(let i=0;i<3;i++)this.spark.put(V(L[0],L[2],L[1]),V(R(.5,-.5),R(1.4,.7),R(.5,-.5)),.35,.014,[.8,.95,1.1],{g:7,al:.7});});}}
  if(st.fl){const f=st.fl,z=.95+.10*Math.sin(t*5.3)+.07*Math.sin(t*9.1);f.m.material.uniforms.h.value=k*z;f.m.quaternion.copy(this.cam.quaternion);f.w.material.opacity=k*(.20+.05*z);if(R()<dt*5*k)this.spark.put(V(f.x+R(.3,-.3),R(1.2,.9),f.z+R(.2,-.2)),V(R(.25,-.25),R(1.5,.6),R(.2,-.2)),R(2.2,1),R(.024,.010),[2.6,.9,.2],{g:-.2,d:.4});}
  if(st.fire){const f=st.fire;f.m.material.uniforms.h.value=k*(.95+.12*Math.sin(t*5.1)+.08*Math.sin(t*8.7)+hit*1.1);f.m.scale.setScalar(Math.max(.001,k));if(R()<dt*(7+hit*60))this.spark.put(V(f.x+R(.4,-.4),R(.5,.1),f.z+.2),V(R(.25,-.45),R(1.7,.6),R(1.1,.3)),R(1.7,.8),R(.026,.011),[2.6,.9,.2],{g:-.25,d:.5});}
  for(const q of st.L){const o=q.o,g=q.g,r=q.r,u=t+q.ph,B=q.b.P,a=o.a;if(q.gl){const w=q.k==='p_lamp'?V(.28,1.18,0).multiplyScalar(q.sc).applyAxisAngle(V(0,1,0),q.ry).add(V(q.x,q.y,q.z)):V(q.x,q.y+(q.k==='r_bcandle'?.36:.28),q.z);q.gl.position.copy(w);q.gl.material.opacity=k*(.34*(o.lit===1?1:.8)+.03*Math.sin(u*7.1)+.02*Math.sin(u*13)+hit*.25);}
    if(!a)continue;if(a==='roll')r.children[0].rotation.z=0,B.wheel?B.wheel.rotation.z=u*3.2:g.children[0].children[0].rotation.x=0;else if(a==='rattle'){const p=u%2.6,z=p<.7?Math.sin(p/.7*PI):0;r.rotation.z=(z+hit)*Math.sin(u*61)*.05;g.position.y=q.y+Math.abs(Math.sin(u*31))*.02*(z+hit*2);if(z>.2&&!q.sd){q.sd=1;this.sfx('rat',g.position,{g:.5});}if(!z)q.sd=0;}
    else if(a==='tip')g.rotation.z=Math.sin(u*.9)*.035+hit*Math.sin(u*9)*.12;else if(a==='rock')B.rock.rotation.x=Math.sin(u*1.75)*(.17+hit*.12);else if(a==='sway'){const y=6.2;g.rotation.z=Math.sin(u*.8)*.018;g.rotation.x=Math.sin(u*.63+1)*.014;}else if(a==='hum'){const z=.5+.5*Math.sin(u*2.3);r.scale.setScalar(q.sc*(1+(.004*z+.02*hit)*Math.sin(u*47)));}
    else if(a==='beat'){const T0=1.25+.10*Math.min(8,t),p=(u%T0)/T0,z=Math.exp(-p*9)+.6*Math.exp(-Math.abs(p-.20)*26);r.scale.setScalar(q.sc*(1+.075*z+hit*.10));if(p<.1&&!q.sd){q.sd=1;this.sfx('f_drum',g.position,{g:.16,r:.72});}if(p>.5)q.sd=0;}
    else if(a==='beckon'){const p=u%3.4,z=p<1.3?Math.sin(p/1.3*PI):0;r.rotation.x=-z*.22*(1+Math.sin(u*9))-hit*.3;r.position.z=z*.05;}else if(a==='flame'){r.scale.set(q.sc*(1+.04*Math.sin(u*9)),q.sc*(1+.08*Math.sin(u*7.3)+hit*.5),q.sc);if(R()<dt*(10+hit*60))this.spark.put(V(q.x+R(.3,-.3),R(.7,.2),q.z+R(.3)),V(R(.3,-.3),R(1.9,.7),R(.5)),R(1.6,.7),R(.03,.012),[2.6,.9,.2],{g:-.3,d:.3});}
    else if(a==='glint'){q.nx=(q.nx??.8)-dt;if(q.nx<0&&k>.7){q.nx=R(3,1.8);this.sparks(V(q.x,.08,q.z),V(0,1,0),3,.7,{sd:.4});}}else if(a==='smoke'){if(R()<dt*(o.big?9:4)*k)this.dust.put(V(q.x+R(.05,-.05),q.y+.18,q.z),V(R(.10,-.16),R(.42,.22),R(.06,-.06)),R(3.4,2),R(o.big?.34:.14,.07),[.62,.60,.58],{d:.3,gr:3.2,al:o.big?.13:.10});if(o.big&&R()<dt*3)this.dust.put(V(R(2.8,-.4),R(1.6,.4),R(.6,-1.4)),V(R(.12,-.12),.05,0),R(4,2.6),R(1.2,.7),[.40,.39,.38],{d:.2,gr:.6,al:.10});}
    else if(a==='molten'){if(R()<dt*(5+hit*70)){const s=R(1.7,-1.7)*q.sc;this.spark.put(V(q.x+Math.cos(q.ry)*s,.10,q.z-Math.sin(q.ry)*s),V(R(.4,-.4),R(1.6,.5),R(.4,-.4)),R(1.1,.5),R(.028,.012),[2.8,1.0,.22],{g:1.6,d:.3});}}
    else if(a==='echo'){const p=u%2.8;if(p<.05&&!q.sd){q.sd=1;this.wave(V(q.x,.66*q.sc/1.15,q.z),.62,1.1);}if(p>.5)q.sd=0;}}};
/* 選んだあとの、場の返事。i=何番目を選んだか */
P.answer=async function(i,o={}){const st=this.sets;if(!st)return;st.hit=1;const L=st.L,f=n=>L.find(q=>q.k===n),c=L.filter(q=>q.k!=='p_lamp')[0],m=this.en.find(e=>e.npc),p=c?V(c.x,.7,c.z):m?V(m.x,.9,m.z):V(1.1,.7,-.2),k=st.k;for(const e of this.en)if(e.npc&&!e.frz)e.gt=-.01;this.act('focus',.8);
  if(k==='levers'){const q=f('p_lever');if(q){const g=q.b.P['l'+'ABC'[i]];this.sfx('clunk',p);await this.tween(.34,(_,u)=>{g.rotation.x=1.15*ss(0,1,u);},E.lin);this.sfx('gon',p,{g:.6});this.shk=Math.max(this.shk,.03);}}
  else if(k==='lift'&&i===0){const q=f('p_cage');this.sfx('lift',p,{g:.7,r:1.1});await this.tween(1.0,(_,u)=>{q.g.position.y=5.5*u*u;},E.lin);}
  else if(k==='doll'&&i===0){const e=m;this.sfx('wake',p,{g:.5,r:1.2});await this.wait(.5);if(e){e.frz=0;this.tween(.6,(_,u)=>{e.u.uE.value=mix(-.6,2.4,u);},E.lin);}}
  else if(k==='child'&&m){this.tween(.8,(_,u)=>{m.trn=mix(2.5,i?2.5:0,ss(0,1,u));},E.lin);}
  else if(k==='duel'&&i===0){const q=f('p_arch');this.sfx('f_door',p,{g:.7});this.tween(.9,(_,u)=>{const a=1.25*ss(0,1,u);q.b.P.d0.rotation.y=a;q.b.P.d1.rotation.y=-a;},E.lin);}
  else if(k==='sleeper'&&m&&o.fight){m.g_.zz=0;this.sfx('f_bear',p,{g:.7});await this.wait(.6);}
  else if(k==='haze'&&i===1){this.sfx('air',p);for(let j=0;j<16;j++)this.dust.put(V(R(2.4,0),R(1.4,.3),R(.4,-1.2)),V(R(4,2.5),R(.6),R(-.5,-1.5)),R(1.2,.7),R(.6,.3),[.55,.53,.5],{d:.6,gr:1.4,al:.16});}
  this.sfx('lat',p,{g:.6});this.sparks(p,V(-.3,.8,.2),12,3.4,{sd:.9});if(o.hurt){this.sfx('hurt',this.at_?.()||V(-1.9,1,1.2),{g:.7});this.h.hurt=.8;rattle(this.h.b.P,9);this.h.b.m.userData.u.uFl.value=.45;this.shk=Math.max(this.shk,.04);}else if(o.heal){this.burst(V(this.h.x,.9,this.h.z),12,[1.6,1.5,1.1],1.6,{g:-1.4});this.h.b.m.userData.u.uFl.value=.25;}await this.wait(.42);};
}
