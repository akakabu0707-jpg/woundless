// 階の移り変わりと、登場・始まり・倒れる動き。盤は鎖で吊られた昇り台で、動くのは塔のほう（景色が下へ流れる）
import * as T from 'three';
const far=o=>{o.traverse(q=>q.layers.set(2));return o;},
  // 階ごとの見え方。同じ場所でも、見える高さと左右が変わる。麓（-1）とボスの階（8）と最後の間は素のまま
  VY=[.40,-.30,.52,-.14,.34,-.36,.20,.44,0],vary=(k,f)=>{const b=f<0||f>7||k===3;return{k,f,y:b?0:VY[f],m:b?1:f%2?1:-1};},
  H=9.2,DK=['t_u','t_y','t_w','t_y','t_w','t_u','t_w','t_y','t_y','t_w'],sin=Math.sin;
export{vary};
export default function lift(Scene,{V,PI,TAU,cl,mix,R,E,ss,mat,build,LT,rattle}){const P=Scene.prototype;
P.loc=function(k,f){return this.sk===k&&this.lf===f;};
/* 景色を一つ、決めた高さと向きに置く。盤を支える骨組み（un）は盤の一部なので、景色が流れても動かさない */
P.put=function(v,y){this.st.forEach((q,j)=>{q.bg.visible=j===v.k;});const q=this.need(v.k),m=v.m,d=q.d,mb=this.ps?this.mb:m;q.bg.position.y=v.y+y;q.bg.scale.x=m;for(const u of q.o.un||[]){u.visible=!this.ps||v===this.pn?.v;u.position.y=(u.userData.y0??=u.position.y)-v.y-y;u.scale.x=m;}const f=this.pf=Math.exp(-((y/3.4)**2));LT.pp.value.set(d.pt.p[0]*m,d.pt.p[1]+v.y+y,d.pt.p[2]);LT.bd.value.set(d.back[0]*mb,d.back[1],d.back[2]).normalize();if(d.win){LT.wi.value.x=d.win[0]*m;LT.wi.value.z=d.win[2]*m;}return f;};
/* 階と階のあいだの床。奥は景色の層、手前の縁は盤と同じ層。床だけは、盤の陰に入ると早めに闇へ沈む（GR） */
const GR={value:new T.Vector2(-4.6,-1.2)};
P.decks=function(k,n){const D=(this.dks??=[])[k]??=[],F=(this.dkF??=mat({far:1,gr2:GR})); while(D.length<n){const a=far(build(DK[k],F,{noshadow:1}).root),M=mat({rim:.5,na:.35,ch:.3}),h=build('t_ring',M,{noshadow:1}).root,hb=far(build('t_ringb',(this.dkB??=mat({rim:.5,na:.35,gl:1,gr2:GR})),{noshadow:1}).root),g=[this.glow(1,.62,.26,.5,true),this.glow(1,.62,.26,.5,true),this.glow(1,.62,.26,.5,true)];g.forEach((q,i)=>{const t=[.36+(PI-.72)*.25,PI/2,.36+(PI-.72)*.75][i];q.position.set(Math.cos(t)*5.54,1.12,-Math.sin(t)*5.54);q.scale.setScalar(1.5);q.layers.set(2);a.add(q);});a.visible=h.visible=hb.visible=false;this.s.add(a,h,hb);D.push({a,h,hb,g,ch:M.userData.u.uCh,tt:M.userData.u.uTint,rm:M.userData.u.uRim});}return D.slice(0,n);};
/* 画面の上の端より上にあって、まだ見えない高さ。z=手前ほど高くなる。画面の縦横で変わるので、そのつど測る */
P.above=function(z){const e=.62,D=this.cd||22;return .5+Math.sin(e)*D-(-.42+Math.cos(e)*D-z)*Math.tan(e-this.cam.fov*PI/360);};
/* 画面の下の端より下へ抜けて、もう見えない高さ。z=奥ほど低くなる */
P.beneath=function(z){const e=.62,D=this.cd||22,t=Math.tan(this.cam.fov*PI/360),b=Math.atan((this.H/(this.bh/2)-1)*t);return .5+Math.sin(e)*D-(-.42+Math.cos(e)*D-z)*Math.tan(Math.min(1.45,e+b));};
/* 手前の縁を置く奥行きと大きさ、画面へ入る直前の高さ、手元の暗がりに沈みきった高さ。塔と同じ速さのまま、登るあいだに外から外へ抜けきる所を画面の形から選ぶ（W=使える高さ） */
P.lip=function(W){const D=this.cd||22,K=[D,this.w,this.H,this.bh,W].join();if(this.lpK===K)return this.lpV;this.lpK=K;const e=.62,cy=.5+Math.sin(e)*D,cz=-.42+Math.cos(e)*D,t=Math.tan(this.cam.fov*PI/360),tx=t*this.w/this.bh*1.06,s0=this.bh*.80,tb=t*((s0+.56*(this.H-s0))/(this.bh/2)-1);
  const inn=(y,z,k)=>{for(let i=0;i<=14;i++)for(const q of[-.27,.27])for(const r of[15.58,16.06]){const a=i/14*.70,X=Math.sin(a)*r*k,Z=z+(Math.cos(a)*r-16)*k-cz,Y=y+q*k-cy,d=-Y*Math.sin(e)-Z*Math.cos(e);if(d<.5)continue;const v=(Y*Math.cos(e)-Z*Math.sin(e))/d;if(v<t&&v>-tb&&X/d<tx)return true;}return false;};
  let v;for(let z=4.6;z<cz-4.4;z+=.2){const k=cl((cz-z)/12.4,.55,1.1);let a=cy-1,b=-26;while(a>-20&&!inn(a,z,k))a-=.1;while(b<a&&!inn(b,z,k))b+=.1;v={z,k,yi:a+.35,yo:b-.35};if(v.yi-v.yo<=W)break;}return this.lpV=v;};
/* 登る。k,f=着く場所と階 n=越える階の数 mid=暗がりで景色が入れ替わる時に呼ぶ
   床も縁も塔の一部で、最初から最後まで塔と同じ速さで動く。画面の外から入り、闇（手前は手元の暗がり、奥は盤の陰）へ抜ける */
P.rise=async function(k,mn,f,o={}){const n=o.n||1,A=vary(this.sk,this.lf??-1),B=vary(k,f),cr=k!==A.k,L=[{v:A,y:0}],dks=[],yr=Math.max(7.2,this.above(-5.25)+3.1),yg=Math.max(5.6,this.above(-3.6)+1.75),H1=Math.max(yr+6.0,14.4),H2=9.4,tot=H1+H2*(n-1),Td=o.T||(n>1?4.4:2.15),{z,k:zk,yi,yo}=this.lip(H1-1.6);
  for(let i=1;i<n;i++)L.push({v:i<n/2?vary(A.k,(i*2+A.f+1)%7):vary(k,(i*2+1)%7),y:H1+H2*(i-1)});L.push({v:B,y:tot});const Y=[[yg,null],[yr,(yi+yo)/2+H1/2]];for(let i=1;i<n;i++){const y=H1+H2*(i-1)+3.9;Y.push([y,i===n-1?Math.min(y,tot+yo):y]);}const cnt={};this.decks(A.k,n+1);if(cr)this.decks(k,n+1);Y.forEach(([y,h])=>{const q=n>1&&y>tot*.5?k:A.k,j=cnt[q]=(cnt[q]??-1)+1;dks.push({d:this.dks[q][j],y,h});});
  // 盤ごと替わる時は、景色が替わる瞬間に一度だけ暗がりを抜ける
  let sx=null;for(let i=1;i<L.length;i++)if(L[i].v.k!==L[i-1].v.k)sx=(L[i].y+L[i-1].y)/2;
  this.mv=1;this.mb=A.m;this.ps=L;let sw=0;this.sfx(n>1?'climb':'lift',V(0,0,0),{});if(cr)this.amb?.(k);if(this.h.b.P)rattle(this.h.b.P,3);this.shk=Math.max(this.shk,.016);
  const a=.20,b=n>1?.24:.36,vm=1/(1-a/2-b/2),S=u=>u<a?vm*u*u/(2*a):u<1-b?vm*(u-a/2):1-vm*(1-u)**2/(2*b),step=u=>{const s=tot*S(u);let dm=0,nr=null;for(const q of L){q.c=q.y-s;if(!nr||Math.abs(q.c)<Math.abs(nr.c))nr=q;}
    for(const q of dks){const y=q.y-s,on=y>-10&&y<15,r=q.h!=null;q.d.a.visible=on;q.d.hb.visible=on&&r;q.d.h.visible=r;q.d.a.position.y=q.d.hb.position.y=y;if(r){const h=q.h-s;q.d.h.position.set(0,h,z);q.d.h.scale.setScalar(zk);const f=ss(yo,yo+3.2,h);q.d.ch.value=.30*mix(.10,1,f);q.d.tt.value.setScalar(Math.max(.0001,f));q.d.rm.value=.5*f;}for(const g of q.d.g)g.material.opacity=.5*ss(GR.value.x,GR.value.y,y+1);if(on)dm=Math.max(dm,Math.exp(-(((y-1.7)/1.75)**2)));}
    LT.gl.value=ss(0,.14,u);
    this.mb=mix(A.m,B.m,ss(.30,.70,s/tot));if(!sw&&nr.v!==A&&nr.v.k===k&&(n===1||nr.y>=tot/2)){sw=1;this.mood(k,mn,f);this.ps=L;o.mid?.();}this.pn=nr;this.put(nr.v,nr.c);this.lum=1-(n>1?.80:.66)*dm;this.dk=sx==null?0:Math.max(.40*ss(0,.25,u)*(1-ss(.70,.95,u)),.985*Math.exp(-(((s-sx)/2.6)**4)));this.el=.62-.13*ss(0,.25,u)*(1-ss(.72,.99,u));return s;};
  let ps=0,tk=0;step(0);await this.tween(Td,(_,u)=>{const s=step(u),v=s-ps;ps=s;this.sfl=(this.sfl||0)+v;this.h.up=ss(0,.16,u)*(1-ss(1-b,.98,u));this.shk=Math.max(this.shk,.0045+.014*Math.max(0,v));tk+=v;while(tk>.42){tk-=.42;const x=R(3,-3);this.spark.put(V(x,this.above(1)+R(1),R(1.4,-4)),V(0,-R(10,7),0),1.3,R(.018,.009),[.9,.72,.46],{d:0,g:0,al:.5});}},E.lin);
  // 重く止まる。鎖が伸びて、一度だけ沈む
  this.sfx('gon',V(0,0,0),{g:.62});this.shk=Math.max(this.shk,.045);this.h.dn=1;rattle(this.h.b.P,6);for(const a of[38,142,218,322,270]){const t=a*PI/180;this.puff(V(Math.cos(t)*3.8,.1,-Math.sin(t)*3.8),2,.30,.10);}this.el=undefined;this.lum=1;this.dk=0;this.h.up=0;this.ps=null;for(const q of dks)q.d.a.visible=q.d.h.visible=q.d.hb.visible=false;const j=t=>{LT.gl.value=1-ss(0,.9,t);const y=-.13*sin(t*PI*1.5)*Math.exp(-t*3.2);this.put(B,-y*1.0);};this.bo=1;this.tween(.55,j,E.lin).then(()=>{this.bo=0;if(!this.ps){LT.gl.value=0;this.put(B,0);}});await this.wait(.06);this.mv=0;};
/* 登場。体つきに合った入り方で、暗がりから盤に上がる。跳ねる物は跳ね、浮く物は降り、据え置きは落ちてくる */
const kindOf=e=>e.f.fl!=null&&e.f.fl>-.12&&e.f.fl<=0&&!e.f.jp?'fl':e.f.fx?'drop':(e.f.jp||0)>=.20?'hop':'walk';
P.hide=function(){for(const e of this.en){e.ar=0;e.ox=e.oy=e.oz=e.orz=0;e.u.uTint.value.setScalar(.0001);e.u.uRim.value=0;e.b.root.visible=false;e.b.root.position.set(e.x,e.f.fl||0,e.z);}};
const tint=(e,k)=>{e.ar=k;e.b.root.visible=true;e.u.uTint.value.setScalar(Math.max(.0001,Math.sqrt(k)));e.u.uRim.value=1.25*k;};
P.arrive=async function(o={}){const L=this.en;if(!L.length)return;this.hide();if(o.boss)return this.reveal(o);const J=L.map((e,i)=>this.wait(i*.16).then(()=>this.come(e,i)));await Promise.all(J);await this.wait(.10);this.act('guard',.55);};
P.come=async function(e,i){const kd=kindOf(e),w=cl(e.sc*e.h/2.4,.5,1.5),ft=()=>V(e.x+(e.ox||0),.03,e.z+(e.oz||0));
  if(kd==='drop'){const T0=.40,H0=7.4;e.oy=H0;e.b.root.position.y=H0;tint(e,1);await this.tween(T0,(_,u)=>{e.oy=H0*(1-u*u);},E.lin);e.oy=0;this.sfx('thud',ft(),{g:.55+.35*w,r:1.12-.10*w});rattle(e.b.P,9);if(e.rs){e.rs.a+=2.2;}this.wave(ft(),1.5*w,.45);this.puff(ft(),9,.40,.13);this.shk=Math.max(this.shk,.055*w);rattle(this.h.b.P,2.5);await this.wait(.26);return;}
  if(kd==='fl'){const x0=1.7,z0=-1.5,y0=3.1;this.sfx('air',ft(),{g:.6,r:.7});await this.tween(.95,(_,u)=>{const k=E.out(u),a=(1-k)*2.4;tint(e,ss(0,.5,u));e.ox=x0*(1-k)+Math.sin(a)*.35*(1-u);e.oz=z0*(1-k);e.oy=y0*(1-k)*(1-.25*Math.sin(u*PI));e.orz=Math.sin(a*1.5)*.20*(1-u);},E.lin);e.ox=e.oy=e.oz=e.orz=0;this.sfx('lat',ft(),{g:.5});return;}
  // 右の奥、盤の縁の外から
  const dx=.88,dz=-.47,q=e.x*dx+e.z*dz,D=-q+Math.sqrt(Math.max(0,q*q+4.55*4.55-e.x*e.x-e.z*e.z)),n=kd==='hop'?3:Math.max(5,Math.round(D*2.1)),T1=kd==='hop'?.27*n:.155*n*(.9+.15*w);let c=0;
  await this.tween(T1,(_,u)=>{const f=u*n,j=Math.floor(Math.min(f,n-.001)),g=Math.min(1,f-j),s=kd==='hop'?(j+g)/n:(j+ss(.08,.92,g))/n;tint(e,ss(.02,.55,u));e.ox=dx*D*(1-s);e.oz=dz*D*(1-s);if(kd==='hop'){e.oy=Math.sin(g*PI)*(.42+.18*(n-1-j));e.orz=Math.sin(g*PI)*(j%2?.10:-.10);}else{const d=j%2?1:-1;e.oy=Math.sin(g*PI)*.060;e.orz=Math.sin(g*PI)*.125*d;}
   if(j>=c&&g>=.92){c=j+1;this.sfx('step',ft(),{g:(.55+.45*w)*(j===n-1?1.25:.85),r:1.25-.30*w});rattle(e.b.P,kd==='hop'?3.2:1.3);if(kd==='hop'||w>1.1)this.puff(ft(),3,.24,.10);if(w>1.05)this.shk=Math.max(this.shk,.012*w);}},E.lin);e.ox=e.oy=e.oz=e.orz=0;if(e.rs)e.rs.a-=1.4;await this.wait(.08);};
/* ボスは、灯りの落ちた盤の上に、はじめから立っている */
P.reveal=async function(o){const L=this.en;this.lmk=5;this.lum=.07;this.sfx('dark',V(1,1,0),{});for(const e of L)tint(e,0);await this.wait(.75);for(const e of L)e.eye=1;this.sfx('tok',V(1,1,0),{g:.9,r:.8});o.name?.();await this.wait(.95);this.sfx('toll',null,{g:.55});this.lmk=2.6;this.lum=1;this.shk=Math.max(this.shk,.04);await this.tween(.85,(_,u)=>{for(const e of L)tint(e,ss(0,1,u));},E.lin);for(const e of L){e.eye=0;e.gt=-.01;}rattle(this.h.b.P,3);await this.wait(.45);this.act('guard',.7);this.lmk=0;};
/* 主人公: 止まっている（1）か、動いている（0）か */
P.rest_=function(k){const h=this.h;h.sl=k;h.vt=1-k;h.lp=1-k;};
P.fade=function(k,d=.35){const a=this.dk;return this.tween(d,(_,u)=>{this.dk=mix(a,k,u);},E.lin);};
/* 巻かれて、灯がともり、立ち上がる */
P.wakeUp=async function(){const h=this.h;if(!h.sl)return;this.sfx('wake',V(-1,1,0));for(let k=0;k<3;k++){rattle(h.b.P,2.2+k);this.tween(.30,(_,u)=>{h.lp=(.16+.17*k)*(.6+.4*Math.sin(u*PI));h.jk=Math.sin(u*PI)*(.10+.05*k);},E.lin);await this.wait(.44);}await this.rise_();await this.wait(.22);};
P.rise_=async function(){const h=this.h;if(!h.sl)return;this.lmk=3;this.lum=1;this.sfx('lamp',V(-1,1,0));await this.tween(.62,(_,u)=>{const s=ss(0,1,u);h.sl=1-s;h.vt=s;h.lp=.5+.5*s;h.jk=0;},E.lin);this.rest_(0);this.lmk=0;rattle(h.b.P,4);this.sfx('step',V(-1,0,0),{g:.9});this.puff(V(h.x,.03,h.z),4,.3,.10);};
/* 塔のふもと。止まったままの人形が、薄暗がりに座っている */
P.below=function(k=0){this.mood(k,0,-1);this.reset([]);this.cz={x:0,y:0,z:0,k:0};this.pk2=1;this.h.up=0;this.h.dr=0;this.rest_(1);this.lmk=0;this.lum=this.lm=.62;};
P.awake=function(){if(this.h.sl||this.h.vt<1){this.rest_(0);}this.cz={x:0,y:0,z:0,k:0};this.pk2=1;this.h.up=this.h.dr=0;this.lmk=0;this.lum=this.lm=1;};
/* ぜんまいが切れて、崩れる */
P.fallen=async function(){const h=this.h;h.act=null;this.sfx('stop',V(-1,1,0));this.lmk=.9;this.lum=.50;this.camTo(.12,-.62,-.34,2.6);for(const e of this.en)if(e.alive)e.chgT=0;
  let t=0,d=.085;const T=2.55;this.tween(T,(_,u)=>{h.vt=Math.max(0,1-u*1.35);h.lp=(1-u)*(.72+.28*Math.sin(u*46*(1-u*.6)));h.dr=ss(.15,1,u)*.75;},E.lin);while(t<T-.2){await this.wait(d);t+=d;d*=1.165;rattle(h.b.P,2.6*(1-t/T)+.8);}
  h.lp=0;h.vt=0;await this.wait(.42);this.tween(.40,(_,u)=>{const k=u*u;h.sl=k;h.dr=.75*(1-k);},E.lin).then(()=>{h.sl=1;h.dr=0;this.sfx('slump',V(-1,.4,0));rattle(h.b.P,7);this.puff(V(h.x,.03,h.z),8,.34,.13);this.shk=Math.max(this.shk,.03);});await this.wait(1.25);};
/* 冷たい卵が孵る。三度揺れて、ひびから灯が漏れ、割れる */
P.hatch=async function(go){const M=mat({rim:1.0,ch:1}),b=build('r_egg',M).root,g=new T.Group(),s=2.3,p=V(.52,.33*s,.30),L=this.glow(1,.88,.58,0),U=M.userData.u;b.scale.setScalar(s);g.add(b);g.position.copy(p);this.s.add(g);L.position.copy(p).add(V(0,.10,.35));L.scale.setScalar(1.9);this.sfx('step',p,{g:.8,r:1.2});await this.tween(.45,(_,u)=>{U.uTint.value.setScalar(Math.max(.0001,ss(0,.7,u)));g.position.y=p.y+.22*(1-u)**2;},E.lin);await this.wait(.25);
  for(let k=0;k<3;k++){this.sfx('crk',p,{g:.6+.22*k,r:1+.06*k});this.burst(p,3+k*2,[1.9,1.6,1.0],1.2);await this.tween(.30,(_,u)=>{g.rotation.z=Math.sin(u*PI*4)*(.07+.05*k)*(1-u);L.material.opacity=(.10+.13*k)+.10*Math.sin(u*PI);},E.lin);g.rotation.z=0;await this.wait(.26-.06*k);}
  this.sfx('htc',p,{});go?.();g.visible=false;this.burst(p,30,[1.9,1.85,1.7],3.0);this.burst(p,12,[2.4,1.6,.7],1.8,{g:1});this.puff(p,7,.34,.16,[.85,.86,.90]);this.wave(V(p.x,.03,p.z),1.5,.5);this.shk=Math.max(this.shk,.03);rattle(this.h.b.P,2.5);await this.tween(.75,(_,u)=>{L.material.opacity=.85*(1-u)**1.6;L.scale.setScalar(1.9+1.6*u);},E.lin);await this.wait(.75);this.s.remove(g,L);};
/* 登りきった */
P.crown=async function(){const h=this.h;this.lmk=.8;this.lum=1.75;this.camTo(-.03,-.05,.30,3.0);this.sfx('bell2',V(-1,1,0),{g:2.2,r:1.12});this.tween(3.0,(_,u)=>{h.up=ss(0,.35,u);this.pk2=1+1.7*ss(0,1,u);if(R()<.35)this.spark.put(V(R(3,-3.4),R(.3,0),R(1.6,-3)),V(R(.05,-.05),R(.55,.2),0),R(4,2.4),R(.024,.010),[2.2,1.7,1.0],{d:.05,g:-.03,al:.8});},E.lin);await this.wait(1.5);this.sfx('toll',null,{g:.7});await this.wait(1.7);};
}
