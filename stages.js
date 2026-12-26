// 場所。二戦ごとに塔を一つ登る。背景・盤・光・環境音をひとまとめに持ち、切り替えは climb が受け持つ
// 新しい場所は STAGES に足す: env=映り込む世界 / mood=戦ごとの色 / pt=その場の明かり / make=形 / tick=動き
import * as T from 'three';import{ADD,NRM}from'./gfx.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),R=(a=1,b=0)=>b+Math.random()*(a-b),tk=x=>{const u=x*1.7,f=u-Math.floor(u),k=cl(f*4.2);return(Math.floor(u)+k*k*(3-2*k))/1.7;};
const far=o=>{o.traverse(q=>q.layers.set(2));return o;};
/* 火: 下の熾火から、ゆっくり舌が上がる */
export const fireMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec2 u;varying float gw;uniform float uGl;void main(){gw=mix(1.,smoothstep(-7.,-2.6,(modelMatrix*vec4(position,1.)).y),uGl);u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;void main(){float t=uTime,r=length(u);vec2 p=u;p.x+=(texture2D(uNz,u*.22+vec2(t*.02,-t*.10)).r-.5)*.5;
 float a=texture2D(uNz,vec2(p.x*.34,p.y*.17-t*.115)).r,b=texture2D(uNz,vec2(p.x*.71+.3,p.y*.33-t*.21)).r,f=a*.62+b*.38;
 float k=.86-(u.y+.62)*.56-abs(u.x)*.16+(f-.5)*2.1;float bed=smoothstep(-.42,-.72,u.y+(b-.5)*.22),cr=smoothstep(.30,.72,texture2D(uNz,u*.62+vec2(.1,t*.006)).r);k=mix(k,.55+cr*.75,bed);k*=.62+.38*h;k*=1.-.35*smoothstep(.72,1.,r);
 vec3 c=vec3(.16,.010,.002)*smoothstep(-.1,.40,k)+vec3(.62,.072,.008)*smoothstep(.25,.85,k)+vec3(.85,.26,.030)*smoothstep(.72,1.25,k)+vec3(.9,.62,.22)*smoothstep(1.18,1.65,k);gl_FragColor=vec4(mix(uFg,c*(.62+.72*h),gw),0.);}`});
/* 鐘楼の硝子: 菱形の鉛線と、向こうを流れる雲。形の数字は stage2.py の LAN と同じ */
const LAN=[[0,.84,1.62,.98],[-1.80,.70,1.02,.80],[1.80,.70,1.02,.80]],WX=-1.55;
const lancet=(o,w,t,h)=>{const s=new T.Shape(),r=(w*w+h*h)/(2*w),A=Math.asin(Math.min(1,h/r));s.moveTo(WX+o-w,-3.4);for(let i=0;i<=10;i++){const a=i/10*A;s.lineTo(WX+o-w+r-r*Math.cos(a),t-h+r*Math.sin(a));}for(let i=10;i>=0;i--){const a=i/10*A;s.lineTo(WX+o+w-r+r*Math.cos(a),t-h+r*Math.sin(a));}s.lineTo(WX+o+w,-3.4);return s;};
const glassMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec2 u;varying float gw;uniform float uGl;void main(){gw=mix(1.,smoothstep(-7.,-2.6,(modelMatrix*vec4(position,1.)).y),uGl);u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;void main(){vec2 q=vec2(u.x+u.y*.62,u.x-u.y*.62)*4.3,f=abs(fract(q)-.5),id=floor(q);float ld=1.-smoothstep(.40,.47,max(f.x,f.y)),r=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);
 float a=texture2D(uNz,u*.035+vec2(uTime*.0042,.1)).r,b=texture2D(uNz,u*.083+vec2(uTime*.0075,.4)).r,cl=smoothstep(.28,.78,a*.65+b*.35),g=smoothstep(-2.6,1.7,u.y);
 vec3 c=mix(vec3(.060,.080,.120),vec3(.36,.46,.60),g*g)*(.45+.95*cl)+vec3(.42,.45,.46)*pow(g,4.)*cl;c*=(.80+.32*r)*(.14+.86*ld)*(.55+.60*h);gl_FragColor=vec4(mix(uFg,c,gw),0.);}`});
/* 高い窓から盤へ落ちる三本の光。四隅を直に置いた一枚 */
const shaftMesh=A=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-6.4,7.2,-7.6,-3.3,7.2,-7.6,-1.75,.02,-1.1,.85,.02,-1.9],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,0,0,1,0],2));g.setIndex([0,2,1,1,2,3]);
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,h:{value:1}},transparent:true,depthWrite:false,side:T.DoubleSide,...ADD,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D uNz;uniform float uTime,h;void main(){float x=u.x*3.,i=floor(x),f=abs(fract(x)-.5)*2.,e=1.-smoothstep(.25,.95,f),n=texture2D(uNz,vec2(u.x*.55+uTime*.006,u.y*.10+uTime*.010)).r,d=texture2D(uNz,vec2(u.x*1.7-uTime*.004,u.y*.16)).g;float a=e*(.72+.28*step(.5,i)*step(i,1.5))*smoothstep(0.,.30,u.y)*(1.-smoothstep(.55,1.,u.y)*.55)*(.45+.75*n)*(.75+.4*d);gl_FragColor=vec4(vec3(.62,.75,.95),a*.075*h);}`}));m.frustumCulled=false;m.renderOrder=6;return m;};
/* 文字盤の硝子。外の光と、外側の針が落とす影（裏から見るので左右が逆）。dc=中心と半径は stage3.py の DC,DR と同じ */
const DC=[-1.5,-1.30,-9.0],DR=3.5;
const dialMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1},hd:{value:new T.Vector2()}},vertexShader:'varying vec2 u;varying float gw;uniform float uGl;void main(){gw=mix(1.,smoothstep(-7.,-2.6,(modelMatrix*vec4(position,1.)).y),uGl);u=vec2(-position.x,position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;uniform vec2 hd;
float sg(vec2 p,float A,float a0,float a1,float w0,float w1,float e){vec2 d=vec2(sin(A),cos(A));float a=dot(p,d),b=abs(dot(p,vec2(d.y,-d.x))),w=mix(w0,w1,clamp((a-a0)/(a1-a0),0.,1.));return(1.-smoothstep(w-e,w+e,b))*smoothstep(a0-e,a0+e,a)*(1.-smoothstep(a1-e,a1+e,a));}
float rg(vec2 p,float A,float r,float q,float w,float e){return 1.-smoothstep(w-e,w+e,abs(length(p-vec2(sin(A),cos(A))*r)-q));}
void main(){float r=length(u),A=atan(u.x,u.y),k=floor(A*1.9098593+(r<2.16?0.:.5)),R=r<1.12?0.:r<2.16?1.:2.,q=fract(sin(k*17.3+R*7.1)*437.5);float a=texture2D(uNz,u*.045+vec2(-uTime*.0036,.2)).r,b=texture2D(uNz,u*.11+vec2(-uTime*.0062,.6)).g,cl=smoothstep(.25,.80,a*.62+b*.38);
 float g=exp(-dot(u-vec2(.9,.4),u-vec2(.9,.4))*.085);vec3 c=mix(vec3(.070,.050,.032),vec3(.66,.455,.245),g*(.28+.78*cl))+vec3(.26,.215,.15)*g*g*cl;c*=.82+.28*q;c*=1.-.46*smoothstep(2.2,3.5,r)-.16*texture2D(uNz,u*.42).r;
 float e=.040,s=max(max(sg(u,hd.x,-.60,3.05,.10,.030,e),rg(u,hd.x,2.25,.17,.050,e)),max(sg(u,hd.y,-.45,2.05,.13,.040,e),rg(u,hd.y,1.38,.22,.065,e)));s=max(s,1.-smoothstep(.20,.32,r));c*=1.-.93*s;gl_FragColor=vec4(mix(uFg,c*(.42+.46*h),gw),0.);}`});
/* 盤を吊る四本の鎖 */
const chains=(st,M,A,pl,o)=>{st.ch=[[38,.34],[142,.34],[218,.36],[322,.36]].map(([a,e],i)=>{const f=a*PI/180,q=new T.Group(),c=A.build('u_chain',M,o).root;q.position.set(Math.cos(f)*4.08,.02,-Math.sin(f)*4.08);q.rotation.set(0,f,e,'YXZ');q.add(c);pl.add(q);return{q,e,i};});},swayCh=(S,st,t)=>{for(const q of st.ch)q.q.rotation.z=q.e+Math.sin(t*.7+q.i*1.9)*.007+(S.shk||0)*.10*Math.sin(t*43+q.i);};
const lamps=S=>({noshadow:1,pm:{d0:S.dl[0],d1:S.dl[1],d2:S.dl[2],d3:S.dl[3]}});
const GWV='varying float gw;uniform float uGl;',GWM='gw=mix(1.,smoothstep(-7.,-2.6,(modelMatrix*vec4(position,1.)).y),uGl);';
/* 落ちる水の幕。向こうに灯りがあり、筋の濃いところほど白い。形の数字は stage5.py の CX,CY,RI と同じ */
const MC=[-1.35,-.35],MR=2.05;
const fallMat=(A,o={})=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},...(o.add?{transparent:true,depthWrite:false,side:T.DoubleSide,...ADD}:{}),vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u='+(o.add?'uv':'position.xy')+';gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;void main(){float t=uTime;
 ${o.add?`float a=texture2D(uNz,vec2(u.x*.34,u.y*.10+t*.42)).r,b=texture2D(uNz,vec2(u.x*.9+.3,u.y*.16+t*.66)).g,w=smoothstep(.22,.72,a*.6+b*.4),e=smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x)*smoothstep(0.,.10,u.y);gl_FragColor=vec4(vec3(.40,.86,.76)*(.25+w),e*w*.62*h*gw);`:
 `float wx=(texture2D(uNz,vec2(u.x*.10,u.y*.06+t*.05)).r-.5)*.30,x=u.x+wx*smoothstep(1.2,-2.,u.y),a=texture2D(uNz,vec2(x*.30,u.y*.050+t*.26)).r,b=texture2D(uNz,vec2(x*.83+.3,u.y*.085+t*.42)).r,c0=texture2D(uNz,vec2(x*2.1+.6,u.y*.12+t*.60)).g;
 float w=smoothstep(.34,.68,a*.46+b*.36+c0*.18),gp=smoothstep(.24,.40,texture2D(uNz,vec2(x*.115+.42,t*.004)).r),lp=smoothstep(1.34,1.12,u.y+(b-.5)*.06),g=exp(-dot((u-vec2(.10,.30))*vec2(.52,.46),(u-vec2(.10,.30))*vec2(.52,.46))),ed=1.-smoothstep(1.20,2.05,abs(u.x));
 vec3 c=mix(vec3(.004,.020,.018),vec3(.030,.230,.190),g*(.16+.95*w))+vec3(.26,.60,.50)*pow(w,2.2)*g*g;c*=mix(.22,1.,gp)*(.30+.70*ed);
 c=mix(vec3(.018,.070,.060)*(.4+g*1.3),c,lp);c+=vec3(.35,.62,.54)*g*.55*smoothstep(.10,.0,abs(u.y-1.17+(b-.5)*.05))*gp;
 float ms=smoothstep(-.9,-2.5,u.y)*(.55+.6*texture2D(uNz,vec2(u.x*.12-t*.010,u.y*.12+t*.022)).r);c=mix(c,vec3(.085,.225,.195),ms*.75);gl_FragColor=vec4(mix(uFg,c*(.55+.62*h),gw),0.);`}}`});
/* ずっと下の水面。幕の光だけを拾って、ゆっくり揺れる */
const poolMat=A=>new T.ShaderMaterial({transparent:true,depthWrite:false,...NRM,uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec3 w;'+GWV+'void main(){'+GWM+'w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 w;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;void main(){vec2 p=w.xz;float t=uTime,a=texture2D(uNz,p*vec2(.10,.26)+vec2(t*.010,t*.030)).r,b=texture2D(uNz,p*vec2(.17,.41)+vec2(-t*.014,t*.021)).r,r=1.-abs(a+b-1.)*3.2;vec2 d=(p-vec2(${MC[0]},-8.6))*vec2(.30,.24);float g=exp(-dot(d,d));vec3 c=uFg*.8+vec3(.012,.036,.031)*g+vec3(.16,.42,.36)*g*pow(max(0.,r),5.)*h;gl_FragColor=vec4(mix(uFg,c,gw),smoothstep(-4.7,-6.2,w.z)*smoothstep(9.,6.5,abs(w.x)));}`});
/* 供えられた灯。位置の式は stage6.py の cand() と同じ。一枚の描画で全部を揺らす */
const SX=-1.55,HS=(i,s)=>{const v=Math.sin(i*12.9898+s*78.233)*43758.5453;return v-Math.floor(v);},STEP=[[-1.62,-6.55,11,.27],[-1.40,-6.90,9,.29],[-1.17,-7.25,7,.32]],SCN=[[.98,-.52,-8.12],[3.26,.96,-8.12],[4.40,-.52,-8.12],[-4.08,.96,-8.12],[-5.22,-.52,-8.12]];
const flames=A=>{const L=[];STEP.forEach(([y,z,n,d],s)=>{for(let i=0;i<n;i++)L.push([SX+(i-(n-1)/2)*d+(HS(i+3,s+5)-.5)*.07,y+.10+.26*HS(i+1,s+1),z+(HS(i+7,s+2)-.5)*.10,.80+.35*HS(i,s+9)]);});for(const[x,y,z]of SCN)L.push([x,y+.03,z,1.0]);
  const p=[],u=[],a=[],ix=[],c=Math.cos(.55),n=Math.sin(.55);L.forEach(([x,y,z,k],i)=>{const r=.52*k,b=p.length/3;for(const[q,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x+q*r,y+.05*k+w*r*c,z+.06-w*r*n);u.push(q,w);a.push(i*2.399);}ix.push(b,b+1,b+2,b,b+2,b+3);});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('ph',new T.Float32BufferAttribute(a,1));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uTime:A.time,uGl:A.LT.gl,h:{value:1}},transparent:true,depthWrite:false,...ADD,vertexShader:'attribute float ph;varying vec2 u;varying float f,p;'+GWV+'uniform float uTime;void main(){'+GWM+'p=ph;f=.80+.12*sin(uTime*(5.1+fract(ph)*2.)+ph)+.08*sin(uTime*11.3+ph*3.);u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw,f,p;uniform float uTime,h;void main(){vec2 q=u*vec2(1.,1.);float sw=.05*sin(uTime*2.1+p)+.03*sin(uTime*4.7+p*2.);q.x-=sw*smoothstep(-.1,.45,q.y);float y=(q.y+.10)/(.42*f),w=.085*sqrt(max(0.,y))*(1.-smoothstep(.35,1.05,y))*2.2,k=(1.-smoothstep(w*.45,w+.012,abs(q.x)))*step(0.,y)*step(y,1.05);float r=length(u),g=pow(max(0.,1.-r),2.6);vec3 c=vec3(1.,.74,.38)*k*1.15+vec3(1.,.44,.13)*g*.34*f;gl_FragColor=vec4(c*h,gw);}`}));m.frustumCulled=false;m.renderOrder=5;return m;};
/* 歯車の広間。輪の位置と歯の数。GT.w=[形,歯の数,噛む相手,噛む向き(度),奥行き]。数字は stage11.py と同じ */
const GID=[38,142,218,322],GRD=3.945*(1+9/72),GT={m:.0975,p:[-1.95,-2.62,-7.0],ry:.26,w:[['g_big',72,-1,0,0],['g_mid',24,0,50,-.02],['g_sml',16,0,114,.02]]};
/* 相手の歯に噛み合う回し始めの角度。f=噛む向き pa=相手の角度 np,n=歯の数 */
const gph=(f,pa,np,n)=>{const x=(f-pa)*np/TAU,g=x-Math.floor(x);return f+PI-(.5-g)*TAU/n;};
/* 曇り硝子の壁。向こうの明かりと、向こうで回っている輪の影 */
const paneMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1},a:{value:0}},vertexShader:'varying vec2 uu;'+GWV+'void main(){'+GWM+'uu=vec2((modelMatrix*vec4(position,1.)).x,position.y+.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 uu;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h,a;
 float wh(vec2 p,float R,float n,float k,float s,float w){float r=length(p),t=atan(p.y,p.x)+w,e=R+.075*clamp(sin(t*n)*2.2,-1.,1.),o=(1.-smoothstep(e-s,e+s,r))*smoothstep(R*.74-s,R*.74+s,r),d=abs(fract(t*k/6.28318+.5)-.5)*6.28318/k*r;o=max(o,(1.-smoothstep(R*.035,R*.035+s*1.4,d))*(1.-smoothstep(R*.8,R*.82,r)));return max(o,1.-smoothstep(R*.18-s,R*.18+s,r));}
 void main(){vec2 u=uu;float bx=(u.x+1.45)/1.9,bi=floor(bx),cx=(fract(bx)-.5)*1.9,y=u.y-.50;vec2 id,f;if(y<0.||y>1.17){id=vec2(floor((u.x+1.45)/.6333),y<0.?floor((y-.04)/1.29):7.);f=vec2(abs(fract((u.x+1.45)/.6333)-.5),abs(fract((y-.04)/1.29)-.5));}else{float r=length(vec2(cx,y)),t=atan(y,cx)*1.27324;id=vec2(bi*9.+(r<.32?8.:floor(t)),3.);f=vec2(r<.32?0.:abs(fract(t)-.5)*min(1.,.62+r*.4),0.);}
 float rn=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5),n=texture2D(uNz,u*.045+vec2(uTime*.0035,.1)).r,m=texture2D(uNz,u*.30).g,g=1.-.34*smoothstep(.34,.50,f.x)-.26*smoothstep(.43,.50,f.y);u+=(vec2(rn,fract(rn*57.))-.5)*.06;
 vec2 c=u-vec2(-1.55,.75);float L=exp(-(c.x*c.x*.150+c.y*c.y*.15));float o=.70*wh(u-vec2(-3.05,1.05),1.75,30.,5.,.07,-a*2.4);o=max(o,.56*wh(u-vec2(-.62,2.02),1.02,17.,5.,.11,a*4.2352+.1));o=max(o,.50*wh(u-vec2(3.0,.55),1.95,34.,6.,.09,-a*2.1));
 float v=L*(.55+.75*n)*(.80+.36*rn)*(.84+.30*m)*g*(1.-o);vec3 k=mix(vec3(.024,.022,.014),vec3(.60,.42,.135),v)+vec3(.50,.38,.15)*pow(v,2.4);k*=(1.-smoothstep(2.9,4.4,u.y))*(.52+.54*h);gl_FragColor=vec4(mix(uFg,k,gw),0.);}`});
/* 天井の輪から芯へ集まる糸の幕。輪と芯の角度をずらしてあるので、腰のくびれた形になる。数字は stage7.py と同じ */
const QC=[-1.45,-7.35],QT=1.72,QB=-1.28,QR=1.42,QS=.17;
const threadMat=(A,n,o=1)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,...ADD,uniforms:{uTime:A.time,uGl:A.LT.gl,h:{value:1}},vertexShader:'varying vec2 u;varying float y;'+GWV+'void main(){'+GWM+'u=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw,y;uniform float uTime,h;float hs(float x){return fract(sin(x*127.1)*43758.5);}void main(){float s=u.x*${n}.,i=floor(s),d=abs(fract(s)-.5),f=fwidth(s),w=max(.15,f*.9),a=(1.-smoothstep(w*.40,w,d))*.15/w*1.25,r=hs(i+3.);
 float g=exp(-(y-.35)*(y-.35)*.3265),p=fract(uTime*(.10+.05*r)-u.y*.55+r*7.),q=smoothstep(.0,.03,p)*exp(-p*13.)*step(.72,hs(i+9.));vec3 c=mix(mix(vec3(.15,.12,.27),vec3(.60,.56,.80),g*(.35+.65*r)),vec3(.36,.05,.085),step(.86,hs(i+17.))*.9)*(.42+.58*h)+vec3(.80,.74,1.)*q*1.5;gl_FragColor=vec4(c,a*gw*(1.-smoothstep(2.3,4.4,y))*${o.toFixed(2)});}`});
const threadGeo=(r0,y0,r1,y1,tw,n=96,m=14)=>{const p=[],u=[],ix=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=j/m,a=i/n*TAU;p.push(Math.cos(a)*r0*(1-v)+Math.cos(a+tw)*r1*v,y0*(1-v)+y1*v,Math.sin(a)*r0*(1-v)+Math.sin(a+tw)*r1*v);u.push(i/n,v);if(i<n&&j<m){const q=j*(n+1)+i;ix.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g;};
/* 芯の奥の凹みへ、上から落ちてくる光 */
const wellMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;void main(){float n=texture2D(uNz,vec2(u.x*.16,u.y*.05+uTime*.012)).r,m=texture2D(uNz,vec2(u.x*.07-uTime*.004,u.y*.09)).g,v=smoothstep(-3.2,3.4,u.y),x=exp(-u.x*u.x*.95);vec3 c=mix(vec3(.018,.015,.028),vec3(.20,.17,.36),v*x*(.40+.75*n))+vec3(.22,.20,.27)*pow(v,2.6)*x*(.55+.6*m);c*=1.-smoothstep(2.7,4.4,u.y);gl_FragColor=vec4(mix(uFg,c*(.46+.56*h),gw),0.);}`});
/* 細い糸を何本か、一枚の描画で張る。L=[[点,点,…],…] */
const strands=(A,L,w)=>{const p=[],u=[],ix=[];for(const K of L)for(let i=0;i<K.length-1;i++){const a=V(...K[i]),b=V(...K[i+1]),d=b.clone().sub(a),n=V(d.y,-d.x,0).normalize().multiplyScalar(w),k=p.length/3;for(const[q,s]of[[a,-1],[a,1],[b,-1],[b,1]]){p.push(q.x+n.x*s,q.y+n.y*s,q.z);u.push(s,0);}ix.push(k,k+1,k+2,k+1,k+3,k+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,...ADD,uniforms:{uGl:A.LT.gl,h:{value:1}},vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;varying float gw;uniform float h;void main(){gl_FragColor=vec4(.42,.34,.78,max(0.,1.-u.x*u.x)*max(0.,1.-u.x*u.x)*.22*h*gw);}'}));m.frustumCulled=false;m.renderOrder=3;return m;};
/* 穴のあいた帯。向こうの白い光が、送られてくる穴の形にだけ漏れる。数字は stage8.py と同じ */
const JX=-1.45,JZ=-8.10,JW=1.18,JT=1.92,JB=-3.2;
const rollMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uGl:A.LT.gl,uFg:A.LT.fgc,o:{value:0},h:{value:1}},vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float o,h;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float slot(vec2 q,float c){float y=q.y/.50+hs(vec2(c,3.))*5.,r=floor(y),f=y-r,on=step(.63,hs(vec2(c,r))),a=.10+.18*hs(vec2(r,c+11.)),b=a+.10+.58*pow(hs(vec2(r+5.,c)),2.);float dy=max(max(a-f,f-b),0.)*.50;return on>.5?length(vec2(q.x-c*.10,dy))-.027:9.;}
void main(){vec2 q=vec2(u.x,u.y+o);float c=floor(u.x/.10+.5),d=9.;for(int i=-1;i<=1;i++){float k=c+float(i);if(abs(k)<11.5)d=min(d,slot(q,k));}float e=abs(fract(q.y/.105)-.5)*.105;float s=length(vec2(abs(u.x)-1.125,.0525-e))-.016;
 float g=.50+.62*exp(-dot((u-vec2(.05,.35))*vec2(.80,.62),(u-vec2(.05,.35))*vec2(.80,.62))),n=texture2D(uNz,vec2(u.x*.5,q.y*.11)).r,k=smoothstep(.007,-.007,d)+.55*smoothstep(.005,-.005,s);vec3 m=vec3(.026,.023,.020)*(.6+.8*n)*(1.-.35*smoothstep(.95,1.18,abs(u.x)));
 vec3 w=vec3(.94,.98,1.02);m+=w*(k*1.02*g+exp(-max(d,0.)*30.)*.085*g+exp(-max(d,0.)*9.)*.022*g)*(.60+.48*h);gl_FragColor=vec4(mix(uFg,m,gw),0.);}`});
/* 天井の切れ目から見える夜。薄い雲の向こうに月。数字は stage9.py と同じ */
const NX=-1.45,NW=1.24;
const moonMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){float t=uTime;vec2 m=u-vec2(-.06,.40);float r=length(m),R=.90;
 float a=texture2D(uNz,u*vec2(.050,.110)+vec2(t*.0032,.3)).r,b=texture2D(uNz,u*vec2(.12,.26)+vec2(t*.0055,.7)).r,cl=smoothstep(.40,.78,a*.62+b*.38),gl=exp(-max(0.,r-R)*1.5);
 vec3 c=vec3(.010,.020,.017)+vec3(.064,.122,.092)*gl+vec3(.15,.235,.175)*cl*gl*.9;
 vec2 g=u*7.,i=floor(g),f=fract(g)-.5,o=vec2(hs(i),hs(i+7.))*.7-.35;float s=step(.86,hs(i+3.))*smoothstep(.16,.02,length(f-o))*(.7+.3*sin(t*(1.+2.*hs(i+5.))+hs(i)*40.));c+=vec3(.55,.75,.62)*s*(1.-gl*.8)*(1.-cl);
 float k=smoothstep(R+.012,R-.012,r),ma=texture2D(uNz,m*.20+vec2(.13,.42)).r*.6+texture2D(uNz,m*.46+.2).r*.4,li=sqrt(max(0.,1.-r*r/(R*R)));vec3 mo=mix(vec3(.30,.44,.34),vec3(.66,.82,.68),smoothstep(.30,.66,ma))*(.62+.38*li);c=mix(c,mo*(1.-.55*cl),k);
 gl_FragColor=vec4(mix(uFg,c*(.58+.50*h),gw),0.);}`});
/* 夕焼けの空と、遠い町の影。風で雲が流れる */
const duskMat=A=>new T.ShaderMaterial({uniforms:{uNz:A.LT.nz,uTime:A.time,uGl:A.LT.gl,uFg:A.LT.fgc,h:{value:1}},vertexShader:'varying vec2 u;'+GWV+'void main(){'+GWM+'u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float gw;uniform vec3 uFg;uniform sampler2D uNz;uniform float uTime,h;float hs(float p){return fract(sin(p*91.7)*43758.5);}
float tw(vec2 p,float n,float w0){float x=p.x*n,i=floor(x),f=fract(x)-.5,q=hs(i+n),w=w0*(.5+.5*hs(i+9.)),H=-2.62+.95*q*q*step(.42,q);float b=step(abs(f)/n,w)*step(p.y,H),rf=step(abs(f)/n,w*1.18*(1.-clamp((p.y-H)/(w*3.6),0.,1.)))*step(H,p.y)*step(p.y,H+w*3.6)*step(.42,q);return max(b,rf);}
void main(){float t=uTime,y=u.y+2.3;float a=texture2D(uNz,vec2(u.x*.030+t*.0060,u.y*.16)).r,b=texture2D(uNz,vec2(u.x*.075+t*.0110,u.y*.33+.4)).r,d=texture2D(uNz,vec2(u.x*.19+t*.017,u.y*.70+.1)).r,cl=smoothstep(.36,.72,a*.52+b*.33+d*.15);
 float e=exp(-max(0.,y)*.62),e2=exp(-abs(y)*2.1);vec3 sk=mix(vec3(.024,.015,.028),vec3(.205,.050,.050),e)+vec3(.46,.17,.095)*e2;vec3 cc=mix(vec3(.030,.016,.024),vec3(.33,.082,.064),e*(.35+.65*smoothstep(.25,.75,b)))+vec3(.34,.13,.075)*e2*b;vec3 c=mix(sk,cc,cl*.86);
 float hl=-2.72+.30*texture2D(uNz,vec2(u.x*.035,.3)).r+.10*texture2D(uNz,vec2(u.x*.13,.7)).r,g=max(step(u.y,hl),max(tw(u,1.7,.085),tw(u+vec2(3.3,.12),.9,.13)));c=mix(c,vec3(.036,.017,.021)+vec3(.075,.026,.020)*e2,g);c*=1.-smoothstep(1.4,3.4,u.y);gl_FragColor=vec4(mix(uFg,c*(.60+.46*h),gw),0.);}`});
export const STAGES=[
{id:'furnace',name:'炉のある地下',use:['u_floor','u_rim','u_back','u_under','u_grill','u_bell','u_wheel','u_rod','u_ladle','u_chain'],
  // 吊り灯りが左上に一つ。奥は炉の赤。高い通気口から、ほんの少し冷たい光
  env:{sky:[.026,.021,.020,.020,.016,.018],low:[.085,.036,.018],box:[[[-.50,.74,.46],[0,1,0],.40,.36,[1,.86,.64],8.4,.04,0],[[-.20,.03,-.98],[0,1,0],.30,.30,[1,.24,.05],8.5,.05,2],[[.93,.26,.30],[0,1,0],.05,.60,[1,.46,.18],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.42,.07,[.62,.78,1],3.4,.05,0],[[-.97,.12,.10],[0,1,0],.05,.50,[1,.40,.14],2.2,.04,0],[[-.05,.985,-.10],[0,0,1],.26,.26,[1,.84,.62],1.1,.12,0]]},
  mood:[[[1.04,.93,.78],[.27,.235,.225],'#0a0605','#34322f','#6e4830'],[[1.0,.91,.80],[.255,.225,.225],'#090505','#302e2d','#684026']],
  pt:{p:[-1.55,.10,-6.5],c:[1,.235,.045],k:[5.0,6.0]},rim:[1,.52,.26,.36],back:[-1.55,2.4,-6.6],bc:[1,.27,.06,.62],seam:1,blur:.62,ember:[[2.4,.75,.16],7],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F};pl.add(build('u_floor',mat({gr:1}),o).root);
    const rim=build('u_rim',M,{noshadow:1,pm:{d0:S.dl[0],d1:S.dl[1],d2:S.dl[2],d3:S.dl[3]}}).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);
    st.back=far(build('u_back',F,o).root);bg.add(st.back,(st.un=[far(build('u_under',mat({far:1,gl:0}),o).root)])[0]);
    st.fm=fireMat(A);const fd=far(new T.Mesh(new T.CircleGeometry(1.72,48),st.fm));fd.position.set(-1.55,-.02,-7.98);fd.frustumCulled=false;bg.add(fd);
    st.gr=far(build('u_grill',F,o).root);{const q=new T.Group();q.position.set(-1.55,-.02,-7.62);q.add(st.gr);bg.add(q);}
    // ふいごと、はずみ車
    st.bl=build('u_bell',F,o);far(st.bl.root);st.bl.root.position.set(2.0,-1.45,-6.9);st.bl.root.scale.setScalar(1.05);bg.add(st.bl.root);
    st.wh=far(build('u_wheel',F,o).root);{const q=new T.Group();q.position.set(5.05,-.45,-7.5);q.add(st.wh);bg.add(q);}
    st.rd=far(build('u_rod',F,o).root);bg.add(st.rd);st.ld=far(build('u_ladle',F,o).root);{const q=st.lg=new T.Group();q.position.set(-4.55,4.6,-6.0);st.ld.position.y=-4.75;q.add(st.ld);bg.add(q);}
    // 盤を吊る鎖
    st.ch=[[38,.34],[142,.34],[218,.36],[322,.36]].map(([a,e],i)=>{const f=a*PI/180,q=new T.Group(),c=build('u_chain',M,o).root;q.position.set(Math.cos(f)*4.08,.02,-Math.sin(f)*4.08);q.rotation.set(0,f,e,'YXZ');q.add(c);pl.add(q);return{q,e,i};});
    st.gl=S.glow(1,.26,.06,.10,true);st.gl.position.set(-1.55,.1,-6.9);st.gl.scale.set(8.5,6.2,1);st.gl.layers.set(2);bg.add(st.gl);st.gls=[st.gl];return st;},
  // ふいごが一押しするたび、火がゆっくり明るむ
  tick(S,st,dt,t,A){const ph=t*1.05,s=Math.sin(ph),op=.20+.17*(.5+.5*s),bl=st.bl.P;bl.top.rotation.z=op;for(let i=0;i<6;i++)bl['p'+i].rotation.z=op*(i+.5)/6.4;st.wh.rotation.z=-ph;
    const a=-ph+PI/2+.52,c=V(5.05+Math.cos(a)*.62,-.45+Math.sin(a)*.62,-7.2),r=st.bl.root.position,L=2.07,b=V(r.x+Math.cos(op)*L,r.y+.24+Math.sin(op)*L,-6.5),d=c.clone().sub(b);st.rd.position.copy(b);st.rd.scale.set(1,d.length(),1);st.rd.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());
    if(Math.cos(ph)<-.25){if(!st.pf){st.pf=1;S.snd?.('puf',0,{p:.35});}}else st.pf=0;const push=Math.max(0,-Math.cos(ph)),h=st.h=(st.h??.6)+((.52+.48*push)-(st.h??.6))*(1-Math.exp(-dt*1.6)),fl=1+Math.sin(t*9.1)*.022+Math.sin(t*5.3+1)*.030;st.fm.uniforms.h.value=h;st.lit=(.66+.42*h)*fl;st.F.userData.u.uE.value=.10+h*.75;st.gl.material.opacity=.030+.050*h;
    st.gr.rotation.z=-tk(t*.16)*PI/6*1.02;st.lg.rotation.z=Math.sin(t*.42)*.022;st.lg.rotation.x=Math.sin(t*.31+1)*.014;for(const q of st.ch)q.q.rotation.z=q.e+Math.sin(t*.7+q.i*1.9)*.007+(S.shk||0)*.10*Math.sin(t*43+q.i);
    if(R()<dt*2.2)S.spark.put(V(-1.55+R(1.2,-1.2),R(.4,-1),-4.7),V(R(.35,-.10),R(.75,.3),R(.35,.1)),R(4.2,2),R(.030,.013),[2.6,.80,.16],{d:.05,g:-.05,al:.9});}},
{id:'hall',name:'歯車の広間',use:['g_floor','g_rim','g_ring','g_idl','g_back','g_big','g_mid','g_sml','g_col','g_wt','g_under'],
  // 曇り硝子の壁の向こうに、くすんだ真鍮色の明かり。輪はその前に、黒い影になって立つ
  env:{sky:[.028,.027,.024,.026,.025,.028],low:[.052,.043,.026],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.97,.88],8.6,.05,0],[[-.24,.14,-.96],[0,1,0],.46,.46,[1,.84,.46],5.4,.05,1],[[.93,.26,.30],[0,1,0],.05,.60,[1,.72,.40],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.44,.08,[1,.90,.62],3.6,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[.92,.84,.58],2.6,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[1,.96,.86],1.2,.12,0]]},
  mood:[[[1.05,1.01,.90],[.268,.262,.258],'#080806','#37352f','#7a7052'],[[1.03,1.0,.88],[.258,.255,.255],'#070705','#33312c','#72694c'],[[1.03,.99,.90],[.250,.248,.258],'#060605','#31302c','#6e654a']],
  pt:{p:[-1.6,.7,-8.2],c:[1,.78,.34],k:[3.6,3.2,3.8]},rim:[1,.90,.62,.42],back:[-1.6,2.4,-6.6],bc:[1,.86,.50,.28],seam:0,blur:.40,ember:[[1.3,1.05,.55],6],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};pl.add(build('g_floor',mat({gr:1}),o).root);
    const g=st.pg=new T.Group();g.rotation.x=-PI/2;pl.add(g);g.add(build('g_rim',M,lamps(S)).root);st.rg=build('g_ring',M,o).root;g.add(st.rg);
    // 歯の輪を四つの提灯歯車が支え、一緒に回る。位相は噛み合う所から逆に求める
    st.id=GID.map(a=>{const f=a*PI/180,b=build('g_idl',M,o).root,q=new T.Group();q.position.set(Math.cos(f)*GRD,Math.sin(f)*GRD,-.055);q.add(b);g.add(q);return{b,a0:gph(f,0,72,9)};});
    bg.add(far(build('g_back',F,o).root),(st.un=[far(build('g_under',mat({far:1,gl:0}),o).root)])[0]);
    st.pm=paneMat(A);{const m=far(new T.Mesh(new T.PlaneGeometry(17,8.4),st.pm));m.position.set(0,.5,-9.10);m.frustumCulled=false;bg.add(m);}
    // 奥の輪列。大きい輪から順に噛み合う。面を少しだけ斜めに振って、厚みを見せる
    st.tr=new T.Group();st.tr.position.set(...GT.p);st.tr.rotation.y=GT.ry;bg.add(st.tr);st.gw=[];GT.w.forEach(([k,n,pi,d,z],i)=>{const p=st.gw[pi],f=d*PI/180,L=p?(p.n+n)*GT.m/2:0,q=new T.Group(),b=far(build(k,mat({far:1,ch:.24}),o).root);q.position.set(p?p.x+Math.cos(f)*L:0,p?p.y+Math.sin(f)*L:0,z);q.add(b);st.tr.add(q);st.gw.push({b,n,x:q.position.x,y:q.position.y,r:p?-p.r*p.n/n:1,a0:p?gph(f,p.a0,p.n,n):0});});
    {const c=st.gw[1],b=far(build('g_col',F,o).root);b.position.set(c.x,c.y-.96,.42);st.tr.add(b);}
    st.wt=[[2.55,-6.9,0,.86],[3.45,-7.3,1.7,.72]].map(([x,z,p,s])=>{const b=far(build('g_wt',F,o).root);b.scale.setScalar(s);b.position.set(x,0,z);bg.add(b);return{b,p};});
    for(const[p,s]of[[[-1.7,.7,-8.6],[7.4,6.4]],[[-1.2,-1.4,-5.6],[5.4,2.6]]]){const q=S.glow(1,.80,.40,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 二秒に一度、全部の輪が歯一枚ぶんだけ進む
  tick(S,st,dt,t){const P=2,u=t/P,k=Math.floor(u),x=cl((u-k)*4.6),e=x*x*(3-2*x)+.055*Math.sin(x*PI*2.2)*(1-x)*x*4,c=(k%720+e)*TAU/72;if(k!==st.k){st.k=k;S.snd?.('gok',0,{p:.36,g:k%2?.8:1});}
    st.rg.rotation.z=c;for(const q of st.id)q.b.rotation.z=q.a0-c*8;for(const q of st.gw)q.b.rotation.z=q.a0-c*q.r;st.wt.forEach(q=>{q.b.position.y=.35+1.15*Math.sin(t*.045+q.p);});
    const h=.64+.36*(.5+.33*Math.sin(t*.23)+.17*Math.sin(t*.61+2));st.pm.uniforms.h.value=h;st.pm.uniforms.a.value=c;st.lit=.68+.40*h;st.gls[0].material.opacity=.022+.036*h;st.gls[1].material.opacity=.016+.022*h;}},
{id:'belfry',name:'鐘楼',use:['w_floor','w_rim','w_back','w_under','w_bell','w_small','w_rope','w_beam'],
  // 冷たい光は奥の窓と左上から。右の低い所に、小さな灯りの暖かさを一つだけ残す（真鍮が灰色に沈まないように）
  env:{sky:[.024,.030,.042,.030,.040,.060],low:[.040,.036,.036],box:[[[-.50,.74,.46],[0,1,0],.44,.40,[.90,.96,1],8.6,.05,0],[[-.28,.12,-.95],[0,1,0],.32,.52,[.50,.70,1],5.2,.05,1],[[.93,.26,.30],[0,1,0],.05,.62,[1,.66,.34],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.46,.08,[.62,.80,1],4.2,.05,0],[[-.97,.12,.10],[0,1,0],.06,.55,[.55,.74,1],3.0,.04,0],[[-.05,.985,-.10],[0,0,1],.30,.30,[.80,.90,1],1.3,.12,0]]},
  mood:[[[1.0,1.02,1.03],[.26,.285,.335],'#06090e','#3b3e42','#6f7270'],[[.98,1.0,1.03],[.255,.275,.322],'#05080e','#373a40','#6b6e72'],[[1.0,1.0,1.0],[.25,.28,.34],'#07090d','#3e3f41','#74726a'],[[1.0,1.0,1.02],[.255,.27,.315],'#05070b','#35373b','#706f6b']],
  pt:{p:[-1.55,.5,-8.3],c:[.55,.72,1],k:[3.8,3.4,4.1,3.6]},rim:[.66,.82,1,.48],back:[-1.55,2.6,-6.6],bc:[.62,.78,1,.26],seam:0,win:[-.10,-1.05,.42,.62],blur:.42,ember:null,
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,ph:3};pl.add(build('w_floor',mat({gr:1}),o).root);
    const rim=build('w_rim',M,{noshadow:1,pm:{d0:S.dl[0],d1:S.dl[1],d2:S.dl[2],d3:S.dl[3]}}).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);
    for(const a of[38,142,218,322]){const f=a*PI/180,b=build('w_beam',M,o).root;b.position.set(Math.cos(f)*3.95,-.30,-Math.sin(f)*3.95);b.rotation.y=f;pl.add(b);}
    bg.add(far(build('w_back',F,o).root),(st.un=[far(build('w_under',mat({far:1,gl:0}),o).root)])[0]);
    st.gm=glassMat(A);for(const[ox,w,t,h]of LAN){const m=far(new T.Mesh(new T.ShapeGeometry(lancet(ox,w,t,h)),st.gm));m.position.z=-9.06;bg.add(m);}
    st.bl=build('w_bell',mat({far:1,ch:.40}),o);far(st.bl.root);st.bl.root.position.set(-1.55,1.92,-7.0);bg.add(st.bl.root);
    st.sm=[[2.35,1.0],[3.12,.86],[3.80,.74],[4.40,.63],[4.92,.54]].map(([x,k],i)=>{const b=far(build('w_small',F,o).root);b.position.set(x,1.40,-7.5);b.scale.setScalar(k*1.25);bg.add(b);return{b,i};});
    st.rp=[[.62,-6.2,0],[1.02,-6.35,1.7],[-4.15,-6.1,3.1]].map(([x,z,p])=>{const b=far(build('w_rope',F,o).root);b.position.set(x,2.3,z);bg.add(b);return{b,p};});
    // 時を打つ仕掛けの歯車。鐘のわきで、ゆっくり刻む
    st.cg=[['far28',2.55,-.75,1.25,28,1],['far16',3.86,-.42,1.25,16,-1.75]].map(([k,x,y,s,n,r])=>{const b=far(build(k,F,o).root),q=new T.Group();q.position.set(x,y,-8.3);q.scale.setScalar(s);q.add(b);bg.add(q);return{b,r,n};});
    st.sh=shaftMesh(A);bg.add(st.sh);st.gl=S.glow(.58,.72,.95,.10,true);st.gl.position.set(-1.55,.2,-8.4);st.gl.scale.set(9.5,7,1);st.gl.layers.set(2);bg.add(st.gl);st.gls=[st.gl];return st;},
  // 雲が流れて、光がゆっくり満ち引きする。大鐘は二十七秒に一度だけ大きく振れて、遠く二つ鳴る
  tick(S,st,dt,t){const h=.62+.38*(.5+.5*Math.sin(t*.23)*.7+.5*.3*Math.sin(t*.61+2));st.gm.uniforms.h.value=h;st.sh.material.uniforms.h.value=h*1.15*(S.pf??1);st.lit=.62+.5*h;S.win=.55+.6*h;st.gl.material.opacity=.030+.045*h;
    st.ph+=dt;const P=27,u=st.ph%P,am=.008+.135*Math.min(1,u/2.2)*Math.exp(-Math.max(0,u-2.2)/5.2),w=2.0;st.bl.root.rotation.z=am*Math.sin(u*w);st.bl.P.clap.rotation.z=Math.max(-.17,Math.min(.17,am*1.35*Math.sin(u*w-.9)))-am*Math.sin(u*w)*.4;
    for(const[i,s]of[[1,2.75],[2,5.9]]){if(u>=s&&u<s+.5){if(st.tl!==i){st.tl=i;S.snd?.('bell2',0,{p:.36,g:i===1?1:.6});}}else if(st.tl===i)st.tl=0;}
    for(const q of st.sm)q.b.rotation.z=Math.sin(t*(1.1+q.i*.13)+q.i*1.7)*.022;for(const q of st.rp){q.b.rotation.z=Math.sin(t*.52+q.p)*.012;q.b.rotation.x=Math.sin(t*.41+q.p)*.012;}const c=tk(t*.33)*.55;for(const q of st.cg)q.b.rotation.z=c*q.r*PI/14*1.0+(q.n===16?.12:0);
    // 窓から舞い込む細かな雪
    if(R()<dt*7)S.spark.put(V(R(3.4,-5),R(4.2,2.6),R(1.6,-5)),V(R(.30,.06),R(-.30,-.52),R(.16,0)),R(8,5),R(.021,.010),[.66,.82,1.05],{d:0,g:0,al:.8});}},
{id:'dial',name:'文字盤の裏',use:['y_floor','y_rim','y_back','y_under','y_arm','y_esc','y_anc','y_pend'],
  // 象牙色の光が奥の大きな円から。左上の主な灯りは少し冷たくして、金がぼやけないように締める
  env:{sky:[.032,.029,.026,.026,.024,.026],low:[.050,.040,.032],box:[[[-.50,.74,.46],[0,1,0],.40,.38,[.96,.96,1],8.2,.05,0],[[-.20,.04,-.98],[0,1,0],.46,.46,[1,.82,.55],5.4,.06,2],[[.93,.26,.30],[0,1,0],.05,.62,[.66,.76,.92],2.4,.05,0],[[.30,.80,-.52],[0,1,0],.44,.07,[1,.90,.72],3.6,.05,0],[[-.97,.12,.10],[0,1,0],.05,.55,[1,.84,.60],3.0,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[1,.94,.84],1.2,.12,0]]},
  mood:[[[1.02,1.0,.96],[.27,.265,.28],'#0a0806','#3a3835','#a08a62'],[[1.02,.98,.92],[.25,.24,.265],'#080605','#33312f','#a08458']],
  pt:{p:[-1.5,-.2,-7.9],c:[1,.80,.52],k:[4.0,3.6]},rim:[1,.86,.62,.46],back:[-1.5,2.4,-6.6],bc:[1,.82,.55,.40],seam:3,dial:[.46,.42],blur:.40,ember:[[1.5,1.2,.72],6],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},G=mat({far:1}),st={F,cg:[]};G.userData.u.uTint.value.setScalar(.62);pl.add(build('y_floor',mat({gr:1}),o).root);
    const rim=build('y_rim',M,{noshadow:1,pm:{d0:S.dl[0],d1:S.dl[1],d2:S.dl[2],d3:S.dl[3]}}).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);
    for(const a of[38,142,218,322]){const f=a*PI/180,b=build('y_arm',M,o).root;b.position.set(Math.cos(f)*3.90,-.16,-Math.sin(f)*3.90);b.rotation.y=f;pl.add(b);}
    bg.add(far(build('y_back',F,o).root),(st.un=[far(build('y_under',mat({far:1,gl:0}),o).root)])[0]);
    st.gm=dialMat(A);{const m=far(new T.Mesh(new T.CircleGeometry(DR+.06,72),st.gm));m.position.set(DC[0],DC[1],DC[2]-.14);bg.add(m);}
    // 右の機械。噛み合う位置と位相を計算して並べる（文字盤の光を背に、黒い影になる）
    const fr=x=>x-Math.floor(x),sc=.62,put=(k,n,x,y,z,a0,r)=>{const b=far(build(k,G,o).root),q=new T.Group();q.position.set(x,y,z);q.scale.setScalar(sc);q.add(b);bg.add(q);const c={b,n,x,y,z,a0,r,R:n/24*.95*sc};st.cg.push(c);return c;},on=(p,k,n,deg)=>{const f=deg*PI/180,R_=n/24*.95*sc,d=p.R+R_,pg=fr(.5-fr((f-p.a0)*p.n/TAU));return put(k,n,p.x+Math.cos(f)*d,p.y+Math.sin(f)*d,p.z,f+PI-pg*TAU/n,-p.r*p.n/n);};
    const w1=put('far64',64,3.55,-.75,-8.2,0,1),w2=on(w1,'far28',28,128),w3=on(w1,'far44',44,42);on(w3,'far16',16,120);put('far16',16,DC[0],DC[1],-8.45,0,-1);
    // がんぎ車とアンクル
    st.es=far(build('y_esc',G,o).root);st.an=far(build('y_anc',G,o).root);for(const[b,y]of[[st.es,.62],[st.an,1.70]]){const q=new T.Group();q.position.set(.78,y,-7.95);q.scale.setScalar(.72);q.add(b);bg.add(q);}
    st.pd=far(build('y_pend',mat({far:1,ch:.10,gl:0}),o).root);{const q=new T.Group();q.position.set(-.75,-.6,-.4);q.add(st.pd);bg.add(q);st.un.push(q);}
    st.gl=S.glow(1,.80,.52,.10,true);st.gl.position.set(-1.7,-.2,-8.3);st.gl.scale.set(11,8,1);st.gl.layers.set(2);bg.add(st.gl);st.gls=[st.gl];return st;},
  // 二秒ごとの拍に全部が従う。針は一拍に少しずつ進み、王との戦いでは十二時の手前で止まって待つ
  tick(S,st,dt,t){if(st.mi!==S.mi){st.mi=S.mi;st.m=S.mi===7?11*60+46:9*60+18;st.t0=t;st.m0=st.m;}const P=2,u=t/P,k=Math.floor(u),f=u-k,s=k%2?1:-1,z=x=>{x=cl(x);return x*x*(3-2*x);},e=z(f*9);
    st.pd.rotation.z=.115*Math.cos(u*PI);if(k!==st.k){st.k=k;const win=st.mi===7&&S.en.length&&S.en.every(q=>!q.alive);st.m0=st.m;st.m=win?720:Math.min(st.m+.25,st.mi===7?718.6:719);S.snd?.('tok',0,{p:.38,g:k%2?1:.8});}
    const m=st.m0+(st.m-st.m0)*z(f*6),ma=m%60/60*TAU,ha=m%720/720*TAU;st.gm.uniforms.hd.value.set(ma,ha);st.an.rotation.z=s*.075*(1-2*e)*-1;st.es.rotation.z=-(k-1+z(f*7))*TAU/60;const c=(k-1+z(f*5))*TAU/64*.5;for(const q of st.cg)q.b.rotation.z=q.a0+c*q.r;
    const h=.66+.34*(.5+.35*Math.sin(t*.19)+.15*Math.sin(t*.47+1));st.gm.uniforms.h.value=h*(S.pk2||1);st.lit=.62+.48*h;S.dial=[.6+.5*h,ma,ha];st.gl.material.opacity=.022+.036*h;}},
{id:'mill',name:'水車の間',use:['m_floor','m_rim','m_back','m_under','m_wheel','m_pump','m_ecc','u_rod','u_chain'],
  // 灯りは左上に一つ。奥は落ちる水ごしの光。右の低い所だけ、わずかに暖かい
  env:{sky:[.022,.028,.028,.020,.030,.030],low:[.026,.044,.038],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.97,.88],8.5,.05,0],[[-.20,.06,-.98],[0,1,0],.42,.44,[.34,.94,.80],5.4,.06,2],[[.93,.26,.30],[0,1,0],.05,.60,[1,.70,.38],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.44,.08,[.62,1,.92],3.8,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[.44,.94,.82],2.6,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[.90,1,.94],1.2,.12,0]]},
  mood:[[[1.02,1.01,.95],[.245,.280,.270],'#050a09','#363b38','#5f7f72'],[[1.0,1.0,.94],[.24,.27,.265],'#040908','#323735','#5a766a'],[[1.0,.99,.94],[.235,.265,.265],'#040808','#2f3433','#577066']],
  pt:{p:[-1.35,.0,-6.9],c:[.34,.92,.78],k:[4.4,4.0,4.6]},rim:[.50,.98,.86,.42],back:[-1.35,2.4,-6.6],bc:[.44,.92,.78,.34],seam:0,blur:.62,ember:[[.55,1.15,1.0],6],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};pl.add(build('m_floor',mat({gr:1}),o).root);
    const rim=build('m_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('m_back',F,o).root),(st.un=[far(build('m_under',mat({far:1,gl:0}),o).root)])[0]);
    st.fm=fallMat(A);{const s=new T.Shape();s.moveTo(-MR,-3.4);s.lineTo(-MR,0);s.absarc(0,0,MR,PI,0,true);s.lineTo(MR,-3.4);const m=far(new T.Mesh(new T.ShapeGeometry(s,24),st.fm));m.position.set(MC[0],MC[1],-9.42);m.frustumCulled=false;bg.add(m);}
    {const m=far(new T.Mesh(new T.PlaneGeometry(18,4.9),st.pm=poolMat(A)));m.rotation.x=-PI/2;m.renderOrder=2;m.position.set(0,-3.9,-7.05);bg.add(m);}
    // 水車は斜めに立ち、軸は右奥の柱へ通る
    st.wh=far(build('m_wheel',mat({far:1,ch:.16}),o).root);{const q=new T.Group();q.position.set(-1.72,-.62,-7.35);q.rotation.y=-66*PI/180;q.add(st.wh);bg.add(q);}
    st.wf=fallMat(A,{add:1});{const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute([-2.62,1.86,-7.2,-2.50,1.86,-6.66,-2.30,1.50,-7.22,-2.20,1.50,-6.70,-2.08,.96,-7.24,-2.00,.96,-6.76],3));g2.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,0,.5,1,.5,0,0,1,0],2));g2.setIndex([0,2,1,1,2,3,2,4,3,3,4,5]);const m=far(new T.Mesh(g2,st.wf));m.frustumCulled=false;m.renderOrder=4;bg.add(m);}
    st.pu=[2.45,3.40,4.35].map((x,i)=>{const e=far(build('m_ecc',F,o).root),p=far(build('m_pump',F,o).root),r=far(build('u_rod',F,o).root),q=new T.Group();q.position.set(x,1.42,-8.16);q.scale.setScalar(1.5);q.add(e);bg.add(q,p,r);p.position.set(x,0,-8.45);return{e,p,r,x,a:i*TAU/3};});
    for(const[p,s,k]of[[[-1.35,-.1,-8.6],[8.0,6.0],0],[[-1.5,-2.0,-6.9],[7.5,2.6],1]]){const q=S.glow(.34,.86,.74,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 水車は止まらない。一枚ごとに水を受けて、わずかに息をつく
  tick(S,st,dt,t){const w=TAU/24,u=t*.30,v=u+.035*Math.sin(u/w*TAU);st.wh.rotation.z=v;for(const q of st.pu){const a=-v*1.6+q.a,x=q.x+Math.cos(a)*.195,y=1.42+Math.sin(a)*.195,L=.68,yc=y-Math.sqrt(L*L-(x-q.x)**2);q.e.rotation.z=a;q.p.position.y=yc-.72;const b=V(q.x,yc,-7.98),d=V(x,y,-7.98).sub(b);q.r.position.copy(b);q.r.scale.set(.8,d.length(),.8);q.r.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
    const h=.62+.38*(.5+.32*Math.sin(t*.37)+.18*Math.sin(t*.93+1));st.fm.uniforms.h.value=st.pm.uniforms.h.value=h;st.wf.uniforms.h.value=.7+.3*h;st.lit=.68+.40*h;st.gls[0].material.opacity=.022+.032*h;st.gls[1].material.opacity=.030+.030*h;swayCh(S,st,t);
    // 水車の縁から落ちる滴
    if(R()<dt*5)S.spark.put(V(-1.7+R(.9,-1.1),R(.9,-.4),-5.6),V(R(.10,-.10),R(-.2,-.7),0),R(1.0,.6),R(.020,.010),[.70,1.25,1.10],{d:0,g:3.6,al:.7});}},
{id:'tomb',name:'人形塚',use:['c_floor','c_rim','c_back','c_under','c_great','c_rail','c_arm','c_leg','c_doll','u_chain'],
  // 灯りは供えられた蝋燭だけ。下から照らす。左上の主な灯りは、少し冷たくして金を締める
  env:{sky:[.022,.020,.022,.018,.017,.021],low:[.058,.036,.020],box:[[[-.50,.74,.46],[0,1,0],.38,.36,[1,.95,.86],8.4,.05,0],[[-.20,-.10,-.97],[0,1,0],.50,.13,[1,.62,.28],8.0,.05,0],[[.93,.26,.30],[0,1,0],.05,.58,[.70,.74,.90],2.2,.05,0],[[.30,.80,-.52],[0,1,0],.42,.07,[1,.86,.64],2.9,.05,0],[[-.97,.12,.10],[0,1,0],.05,.50,[1,.70,.38],2.4,.04,0],[[-.05,.985,-.10],[0,0,1],.26,.26,[1,.92,.80],1.1,.12,0]]},
  mood:[[[1.03,.97,.88],[.262,.245,.262],'#0a0706','#38322d','#7a6343'],[[1.0,.95,.87],[.252,.235,.258],'#090606','#342e2b','#74603f'],[[.98,.95,.90],[.242,.230,.262],'#080607','#302b2b','#6d5b44']],
  pt:{p:[-1.55,-.95,-6.7],c:[1,.58,.25],k:[4.6,4.2,4.8]},rim:[1,.72,.44,.38],back:[-1.55,2.2,-6.6],bc:[1,.60,.28,.42],seam:0,blur:.55,ember:[[1.7,1.05,.45],5],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};pl.add(build('c_floor',mat({gr:1}),o).root);
    const rim=build('c_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('c_back',F,o).root),far(build('c_rail',F,o).root),(st.un=[far(build('c_under',mat({far:1,gl:0}),o).root)])[0]);
    // 灯を供えられた大きな一体。もう動かない。背の文字盤だけが、まだ遅れて刻む
    st.gt=build('c_great',mat({far:1,ch:.30}),o);far(st.gt.root);st.gt.root.position.set(SX,-.50,-8.32);st.gt.root.scale.setScalar(.92);bg.add(st.gt.root);
    // 天井の鎖が、直されるはずだった部品を運び続ける
    st.hg=['c_doll','c_arm','c_leg','c_doll','c_leg','c_arm','c_arm'].map((k,i)=>{const q=new T.Group();q.add(far(build(k,F,o).root));q.position.set(0,2.36,-6.75);q.scale.setScalar(.92);bg.add(q);return{q,i};});
    st.fl=far(flames(A));bg.add(st.fl);
    for(const[p,s]of[[[SX,-.95,-7.0],[7.0,3.6]],[[SX,.2,-8.3],[6.4,6.0]]]){const q=S.glow(1,.52,.20,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 灯が揺れる。人形たちは揺れない
  tick(S,st,dt,t){const fl=1+.030*Math.sin(t*7.3)+.022*Math.sin(t*11.9+1)+.05*Math.sin(t*.53),L=16.1;st.lit=.92*fl;st.fl.material.uniforms.h.value=fl;st.gls[0].material.opacity=.075*fl;st.gls[1].material.opacity=.034*fl;
    for(const{q,i}of st.hg){const x=((i*2.3+t*.085)%L);q.position.x=x-8.05;q.rotation.z=Math.sin(t*.83+i*2.1)*.032;q.rotation.y=Math.sin(t*.21+i*1.7)*.8+i;}
    const P=5,k=Math.floor(t/P),f=t/P-k,z=cl(f*16),e=z*z*(3-2*z);st.gt.P.halo.rotation.z=-(k+e+.10*Math.sin(cl((f-.0625)*14)*PI)*(f>.0625?1:0))*TAU/48;const n=t%37,h=n<30?0:Math.sin(cl((n-30)/7)*PI)**2;st.gt.P.head.rotation.x=.43-.17*h;st.gt.P.head.rotation.z=.055-.03*h;swayCh(S,st,t);
    if(R()<dt*1.6)S.spark.put(V(SX+R(1.3,-1.3),R(-.5,-1),-5.2),V(R(.10,-.10),R(.55,.25),R(.10,0)),R(2.6,1.4),R(.018,.009),[2.2,1.15,.40],{d:.1,g:-.05,al:.7});}},
{id:'silk',name:'糸繰りの間',use:['q_floor','q_rim','q_back','q_under','q_ring','q_spin','q_drum','u_chain'],
  // 灯りは左上に一つ。奥は、高い所から落ちてくる藤色の光
  env:{sky:[.026,.023,.036,.026,.022,.042],low:[.044,.034,.044],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.96,.92],8.5,.05,0],[[-.20,.16,-.97],[0,1,0],.22,.62,[.78,.71,1],5.6,.06,0],[[.93,.26,.30],[0,1,0],.05,.60,[1,.68,.40],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.44,.08,[.82,.74,1],3.8,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[.76,.70,1],2.7,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[.96,.92,1],1.2,.12,0]]},
  mood:[[[1.03,1.0,.97],[.262,.252,.295],'#08070b','#38363d','#6f6780'],[[1.02,.98,.95],[.252,.240,.288],'#070609','#343238','#686076'],[[1.0,.98,.97],[.245,.238,.292],'#06060a','#323036','#645c74']],
  pt:{p:[-1.45,.35,-6.6],c:[.70,.61,.96],k:[4.0,3.6,4.2]},rim:[.84,.80,1,.42],back:[-1.45,2.6,-6.6],bc:[.76,.70,1,.30],seam:0,blur:.40,ember:[[1.0,.88,1.35],6],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};pl.add(build('q_floor',mat({gr:1}),o).root);
    const rim=build('q_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('q_back',F,o).root),(st.un=[far(build('q_under',mat({far:1,gl:0}),o).root)])[0]);
    st.wm=wellMat(A);{const m=far(new T.Mesh(new T.PlaneGeometry(2.6,9.4),st.wm));m.position.set(QC[0],-.4,-9.02);m.frustumCulled=false;bg.add(m);}
    // 輪と糸の幕は一緒にゆっくり回り、芯は速く回って糸を縒る
    st.tq=new T.Group();st.tq.position.set(QC[0],0,QC[1]);bg.add(st.tq);const r=far(build('q_ring',F,o).root);r.position.y=QT;st.tq.add(r);st.tm=threadMat(A,44,1);st.tu=threadMat(A,28,.45);for(const[m,gg]of[[st.tm,threadGeo(QR,QT-.10,QS,QB+.02,1.75,132,18)],[st.tu,threadGeo(QR,QT+.02,.75,5.2,-.35,72,6)]]){const q=far(new T.Mesh(gg,m));q.frustumCulled=false;q.renderOrder=4;st.tq.add(q);}
    st.sp=far(build('q_spin',F,o).root);{const q=new T.Group();q.position.set(QC[0],QB,QC[1]);q.add(st.sp);bg.add(q);}
    st.dr=far(build('q_drum',F,o).root);{const q=new T.Group();q.position.set(3.05,-.30,-6.95);q.add(st.dr);bg.add(q);}
    const L=[];[[1.0,[1.45,2.0,2.55]],[2.1,[1.72,2.28,3.1]],[3.2,[2.83,3.4,3.94]],[4.3,[3.66,4.2,4.77]],[-4.2,[-4.55,-4.05,-3.55]]].forEach(([x,E],i)=>{E.forEach((e,j)=>L.push([[QC[0]+(x>0?1:-1)*(.30+.10*j),2.52+.02*i,-7.2],[x+(j-1)*.03,2.31,-7.12],[e,[1.35,.48,-.40][(i+j)%3],-8.22]]));});st.ln=far(strands(A,L,.028));bg.add(st.ln);
    for(const[p,s]of[[[-1.45,1.1,-8.4],[5.6,8.0]],[[-1.45,-1.2,-6.9],[4.2,2.6]]]){const q=S.glow(.66,.58,.94,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 糸は絶えず縒られていく。時おり、一本だけが引かれて光る
  tick(S,st,dt,t){const a=t*.10;st.tq.rotation.y=a;st.sp.rotation.y=t*1.15;st.dr.rotation.y=-t*.17;const h=.62+.38*(.5+.33*Math.sin(t*.29)+.17*Math.sin(t*.71+2));st.wm.uniforms.h.value=st.tm.uniforms.h.value=st.tu.uniforms.h.value=st.ln.material.uniforms.h.value=h;st.lit=.66+.42*h;st.gls[0].material.opacity=.030+.040*h;st.gls[1].material.opacity=.030+.030*h;swayCh(S,st,t);}},
{id:'score',name:'譜の間',use:['j_floor','j_rim','j_back','j_under','j_drum','j_roll','u_chain'],
  // 黒い鉄と青銅に、白い光だけ。左上の主な灯りは、少しだけ暖かい
  env:{sky:[.024,.026,.030,.024,.027,.032],low:[.040,.038,.036],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.95,.86],8.5,.05,0],[[-.20,.05,-.98],[0,1,0],.36,.46,[.95,.98,1],5.6,.05,1],[[.93,.26,.30],[0,1,0],.05,.60,[1,.76,.50],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.46,.07,[.94,.98,1],4.0,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[.90,.95,1],3.0,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[1,.98,.94],1.2,.12,0]]},
  mood:[[[1.03,1.0,.94],[.255,.262,.282],'#07080a','#393a3d','#8c8472'],[[1.0,1.0,.97],[.245,.255,.280],'#060709','#35363a','#827c6e'],[[1.02,.98,.92],[.240,.245,.268],'#060608','#323234','#7c7464']],
  pt:{p:[-1.45,.2,-6.7],c:[.90,.95,1],k:[4.0,3.7,4.3]},rim:[.88,.94,1,.44],back:[-1.45,2.5,-6.6],bc:[.86,.92,1,.32],seam:0,blur:.46,ember:[[1.05,1.05,1.0],5],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};pl.add(build('j_floor',mat({gr:1}),o).root);
    const rim=build('j_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('j_back',F,o).root),(st.un=[far(build('j_under',mat({far:1,gl:0}),o).root)])[0]);
    st.rm=rollMat(A);{const m=far(new T.Mesh(new T.PlaneGeometry(JW*2,JT-JB),st.rm));m.geometry.translate(0,(JT+JB)/2,0);m.position.set(JX,0,JZ);m.frustumCulled=false;bg.add(m);}
    st.ro=far(build('j_roll',F,o).root);{const q=new T.Group();q.position.set(JX,JT-.02,JZ-.17);q.add(st.ro);bg.add(q);}
    st.dm=far(build('j_drum',mat({far:1,ch:.20}),o).root);{const q=new T.Group();q.position.set(JX,-1.74,-6.55);q.add(st.dm);bg.add(q);}
    for(const[p,s]of[[[JX,.2,-7.7],[6.2,6.4]],[[JX,-1.2,-6.9],[5.2,2.2]]]){const q=S.glow(.88,.94,1,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 帯と筒は同じ速さで送られる。一目ごとに、わずかにためらう
  tick(S,st,dt,t){const v=t*.15,u=v/.105,k=(u+.32*Math.sin(u*TAU)/TAU*1.6)*.105;st.rm.uniforms.o.value=k%500;st.ro.rotation.x=k/.185;st.dm.rotation.x=k/.52;const h=.66+.34*(.5+.30*Math.sin(t*.33)+.20*Math.sin(t*.83+1));st.rm.uniforms.h.value=h;st.lit=.68+.38*h;st.gls[0].material.opacity=.020+.030*h;st.gls[1].material.opacity=.018+.018*h;swayCh(S,st,t);}},
{id:'astral',name:'星見の間',use:['h_floor','h_rim','h_back','h_under','h_sph','h_scope','h_mount','u_chain'],
  // 灯りは左上に一つ。奥は、天井の切れ目から差す翡翠色の月明かり
  env:{sky:[.022,.030,.026,.022,.034,.028],low:[.032,.040,.034],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.97,.88],8.4,.05,0],[[-.20,.12,-.97],[0,1,0],.30,.56,[.80,1,.86],5.4,.05,0],[[.93,.26,.30],[0,1,0],.05,.60,[1,.70,.40],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.44,.08,[.78,1,.84],3.8,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[.80,.98,.86],2.7,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[.94,1,.92],1.2,.12,0]]},
  mood:[[[1.03,1.01,.94],[.248,.270,.262],'#060908','#383a37','#85836c'],[[1.01,1.0,.94],[.240,.262,.256],'#050807','#343633','#7c7a64'],[[1.0,.98,.93],[.236,.255,.254],'#050707','#313331','#747260']],
  pt:{p:[-1.45,.5,-6.3],c:[.78,1,.84],k:[3.8,3.5,4.1]},rim:[.86,1,.88,.42],back:[-1.45,2.6,-6.6],bc:[.78,1,.84,.30],seam:0,blur:.42,ember:[[.80,1.15,.88],5],
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),G=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};G.userData.u.uTint.value.setScalar(.78);pl.add(build('h_floor',mat({gr:1}),o).root);
    const rim=build('h_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('h_back',F,o).root),(st.un=[far(build('h_under',mat({far:1,gl:0}),o).root)])[0]);
    st.mm=moonMat(A);{const m=far(new T.Mesh(new T.PlaneGeometry(NW*2+.5,9.4),st.mm));m.position.set(NX,.2,-9.75);m.frustumCulled=false;bg.add(m);}
    // 天球儀は月の前に黒い影で立つ。望遠鏡は切れ目へ向く
    st.sp=build('h_sph',G,o);far(st.sp.root);st.sp.root.position.set(NX,.02,-6.95);st.sp.P.sky.rotation.order='ZYX';bg.add(st.sp.root);
    const d=V(-.80,.56,-.22).normalize(),q=new T.Group();st.tq0=new T.Quaternion().setFromUnitVectors(V(1,0,0),d);st.sc=q;q.add(far(build('h_scope',G,o).root));q.position.set(3.25,-.20,-7.35);bg.add(q);const mo=far(build('h_mount',G,o).root);mo.position.copy(q.position);mo.rotation.y=PI-.27;bg.add(mo);
    for(const[p,s]of[[[NX,.7,-8.6],[7.0,7.4]],[[NX,-1.3,-6.6],[4.8,2.4]]]){const q=S.glow(.68,1,.76,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 天はゆっくり回る。望遠鏡は、少し遅れて一目ずつ追いかける
  tick(S,st,dt,t){const P=st.sp.P,a=t*.11;P.sky.rotation.set(0,a,.62);P.star.rotation.y=-a*2.7;const k=tk(t*.20)*.35,w=.045*Math.sin(k);st.sc.quaternion.setFromAxisAngle(V(0,0,1),w).multiply(st.tq0);const h=.62+.38*(.5+.32*Math.sin(t*.21)+.18*Math.sin(t*.57+1.4));st.mm.uniforms.h.value=h;st.lit=.68+.38*h;st.gls[0].material.opacity=.024+.034*h;st.gls[1].material.opacity=.018+.018*h;swayCh(S,st,t);}},
{id:'sails',name:'風車の間',use:['v_floor','v_rim','v_back','v_under','v_sail','v_hub','v_cog','v_pin','u_chain'],
  // 吹きさらし。奥は沈みきる前の赤い空。上からは、もう夜の冷たい光
  env:{sky:[.026,.022,.030,.022,.020,.036],low:[.060,.032,.028],box:[[[-.50,.74,.46],[0,1,0],.42,.38,[1,.95,.88],8.4,.05,0],[[-.10,-.02,-1],[0,1,0],1.10,.13,[1,.44,.34],5.6,.06,0],[[.93,.26,.30],[0,1,0],.05,.60,[1,.62,.44],2.6,.05,0],[[.30,.80,-.52],[0,1,0],.44,.07,[.74,.80,1],3.0,.05,0],[[-.97,.12,.10],[0,1,0],.05,.52,[1,.56,.46],2.7,.04,0],[[-.05,.985,-.10],[0,0,1],.28,.28,[.92,.92,1],1.2,.12,0]]},
  mood:[[[1.04,.98,.93],[.262,.248,.278],'#0a0607','#3a3433','#8a685c'],[[1.02,.96,.92],[.252,.238,.272],'#090506','#36302f','#806055'],[[.99,.95,.94],[.244,.236,.278],'#070507','#332f30','#775a52']],
  pt:{p:[-1.45,-.5,-6.6],c:[1,.42,.33],k:[4.2,3.8,4.0]},rim:[1,.64,.56,.42],back:[-1.0,1.9,-6.6],bc:[1,.52,.42,.36],seam:0,blur:.42,ember:null,
  make(S,A,bg,pl){const{build,mat}=A,F=mat({far:1}),G=mat({far:1}),M=mat({rim:.4,na:.35}),o={noshadow:1},st={F,gls:[]};G.userData.u.uTint.value.setScalar(.34);pl.add(build('v_floor',mat({gr:1}),o).root);
    const rim=build('v_rim',M,lamps(S)).root,g=new T.Group();g.rotation.x=-PI/2;g.add(rim);pl.add(g);chains(st,M,A,pl,o);
    bg.add(far(build('v_back',F,o).root),(st.un=[far(build('v_under',mat({far:1,gl:0}),o).root)])[0]);
    st.dm=duskMat(A);{const m=far(new T.Mesh(new T.PlaneGeometry(26,11),st.dm));m.position.set(0,0,-12.6);m.frustumCulled=false;bg.add(m);}
    // 羽根は回廊の外。軸は天井より上にあり、下を向いた時だけ見える
    st.hb=new T.Group();st.hb.position.set(-1.0,4.1,-10.6);st.hb.add(far(build('v_hub',G,o).root));for(let i=0;i<4;i++){const q=new T.Group();q.rotation.z=i*PI/2;q.add(far(build('v_sail',G,o).root));st.hb.add(q);}bg.add(st.hb);
    st.cg=far(build('v_cog',F,o).root);{const q=new T.Group();q.position.set(3.35,-.22,-6.95);q.scale.setScalar(.94);q.add(st.cg);bg.add(q);}st.pn=far(build('v_pin',F,o).root);st.pn.position.set(3.35,.90,-6.40);bg.add(st.pn);
    for(const[p,s]of[[[-1.45,-.8,-9.2],[9.5,4.6]],[[-1.2,-1.6,-6.8],[7.0,2.2]]]){const q=S.glow(1,.40,.30,.08,true);q.position.set(...p);q.scale.set(...s,1);q.layers.set(2);bg.add(q);st.gls.push(q);}return st;},
  // 風が強まると羽根が少し速くなり、弱まると遅くなる。大歯車は羽根と同じ軸
  tick(S,st,dt,t){const gu=.5+.32*Math.sin(t*.27)+.18*Math.sin(t*.71+1.2);st.an=(st.an??.9)+dt*(.15+.13*gu);st.hb.rotation.z=-st.an;st.cg.rotation.z=-st.an;st.pn.rotation.y=st.an*3.6;const h=.70+.30*(.5+.5*Math.sin(t*.13+.6));st.dm.uniforms.h.value=h;st.lit=.70+.34*h;st.gls[0].material.opacity=.026+.030*h;st.gls[1].material.opacity=.022+.022*h;swayCh(S,st,t*(1+.0));
    // 風に乗って流れる灰
    if(R()<dt*(3+7*gu))S.spark.put(V(4.6,R(2.6,.1),R(1.8,-4.6)),V(-R(2.6,1.5)*(.7+.6*gu),R(.22,-.20),R(.12,-.12)),R(5,3),R(.020,.009),[1.25,.82,.74],{d:.02,g:.02,al:.7});}}];
