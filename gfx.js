// 描画の土台: 環境の映り込み・影・にじみ・ぼけ・色の仕上げ
import * as T from 'three';
const V3=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t);};
export const NOA={blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor},ADD={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,...NOA},NRM={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,...NOA};
export const lin=c=>{const f=x=>Math.pow(Math.max(0,x),2.2);return c.setRGB(f(c.r),f(c.g),f(c.b));};
/* 映り込む世界: 暗い塔の内側。左上に桟の入った高窓、背に冷たい縦の光、足元は盤の照り返し */
const box1=(d,up,w,h,c,k,soft=.05,pane=0)=>{const D=V3(...d).normalize(),X=V3(...up).cross(D).normalize(),Y=D.clone().cross(X);return{D,X,Y,w,h,c,k,soft,pane};};
function boxes(){const B=box1;
  return[B([-.50,.74,.46],[0,1,0],.52,.40,[1,.93,.80],7.5,.03,1),B([.15,.50,-.86],[0,1,0],1.35,.10,[.80,.90,1],5.2,.05),B([-.97,.20,-.12],[0,1,0],.075,.62,[.86,.93,1],4.2,.03),B([.93,.26,.30],[0,1,0],.10,.55,[1,.84,.62],2.2,.05),B([.55,.15,.85],[0,1,0],.055,.40,[1,.9,.76],1.3,.04),B([-.05,.985,-.10],[0,0,1],.34,.34,[1,.95,.88],1.5,.12)];}
export function envTex(q){const W=256,H=128,L=q?q.box.map(a=>box1(...a)):boxes(),K=q?.sky||[.040,.044,.054,.035,.040,.058],G=q?.low||[.085,.058,.034],lv=[],f0=new Float32Array(W*H*3);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const th=(y+.5)/H*Math.PI-Math.PI/2,ph=((x+.5)/W-.5)*2*Math.PI,d=V3(Math.cos(th)*Math.cos(ph),Math.sin(th),Math.cos(th)*Math.sin(ph)),u=d.y;
    let c=u>0?[K[0]+K[3]*u,K[1]+K[4]*u,K[2]+K[5]*u]:[G[0]*.88,G[1]*.96,G[2]*1.17];const hz=Math.exp(-(u*u)*70);c=c.map((v,i)=>v*(1-.55*hz)+(u<-.08?G[i]*ss(-.08,-.5,u):0));
    for(const b of L){const k=d.dot(b.D);if(k<=.05)continue;const a=d.dot(b.X)/k,e=d.dot(b.Y)/k;let m=ss(b.w+b.soft,b.w-b.soft,Math.abs(a))*ss(b.h+b.soft,b.h-b.soft,Math.abs(e));if(b.pane===2)m=ss(b.w+b.soft,b.w-b.soft,Math.hypot(a,e));if(b.pane===1){const gx=Math.abs(((a/b.w*1.5+1.5)%1+1)%1-.5),gy=Math.abs(((e/b.h+1)%1+1)%1-.5);m*=1-.80*Math.max(ss(.42,.47,gx),ss(.43,.47,gy));}for(let i=0;i<3;i++)c[i]+=b.c[i]*b.k*m;}
    f0.set(c,(y*W+x)*3);}
  let w=W,h=H,s=f0;const half=a=>{const o=new Uint16Array(a.length/3*4);for(let i=0;i<a.length/3;i++){for(let k=0;k<3;k++)o[i*4+k]=T.DataUtils.toHalfFloat(Math.min(60,a[i*3+k]));o[i*4+3]=15360;}return o;};
  const blur=(a,w,h,sg)=>{const r=Math.ceil(sg*2.5),K=[];let S=0;for(let i=-r;i<=r;i++){const g=Math.exp(-i*i/(2*sg*sg));K.push(g);S+=g;}const b=new Float32Array(a.length),o=new Float32Array(a.length);
    for(let y=0;y<h;y++){const cs=Math.max(.16,Math.cos((y+.5)/h*Math.PI-Math.PI/2)),st=1/cs;for(let x=0;x<w;x++)for(let i=-r;i<=r;i++){const X=((Math.round(x+i*st)%w)+w)%w,g=K[i+r]/S;for(let k=0;k<3;k++)b[(y*w+x)*3+k]+=a[(y*w+X)*3+k]*g;}}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let i=-r;i<=r;i++){let Y=y+i,X=x;if(Y<0){Y=-1-Y;X=(x+w/2)%w;}else if(Y>=h){Y=2*h-1-Y;X=(x+w/2)%w;}Y=cl(Y,0,h-1);X|=0;const g=K[i+r]/S;for(let k=0;k<3;k++)o[(y*w+x)*3+k]+=b[(Y*w+X)*3+k]*g;}return o;};
  lv.push({data:half(s),width:w,height:h});
  while(w>1||h>1){const nw=Math.max(1,w>>1),nh=Math.max(1,h>>1),o=new Float32Array(nw*nh*3),fx=w/nw,fy=h/nh;for(let y=0;y<nh;y++)for(let x=0;x<nw;x++)for(let j=0;j<fy;j++)for(let i=0;i<fx;i++)for(let k=0;k<3;k++)o[(y*nw+x)*3+k]+=s[((y*fy+j)*w+x*fx+i)*3+k]/(fx*fy);s=nw>=8?blur(o,nw,nh,1.15):o;w=nw;h=nh;lv.push({data:half(s),width:w,height:h});}
  const t=new T.DataTexture(lv[0].data,W,H,T.RGBAFormat,T.HalfFloatType);t.mipmaps=lv;t.generateMipmaps=false;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;t.needsUpdate=true;return t;}
/* 金属の表情: r=むら g=細かな粒 b=磨き筋 */
export function noiseTex(){const N=128,o=new Uint8Array(N*N*4);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;const lat=n=>{const g=Array.from({length:n*n},rn);return(x,y)=>{const X=x*n,Y=y*n,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,U=u*u*(3-2*u),W=v*v*(3-2*v),q=(i,j)=>g[((j%n+n)%n)*n+((i%n+n)%n)];return(q(a,b)*(1-U)+q(a+1,b)*U)*(1-W)+(q(a,b+1)*(1-U)+q(a+1,b+1)*U)*W;};};
  const A=[lat(4),lat(8),lat(16),lat(32)],B=lat(64),C=Array.from({length:N},rn),C2=Array.from({length:N},rn);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,f=A[0](u,v)*.5+A[1](u,v)*.27+A[2](u,v)*.15+A[3](u,v)*.08,i=(y*N+x)*4;o[i]=cl((f-.5)*1.7+.5)*255;o[i+1]=(B(u,v)*.6+rn()*.4)*255;o[i+2]=(C[y]*.6+C2[(y*3+(A[1](u,v)*6|0))%N]*.4)*255;o[i+3]=255;}
  const t=new T.DataTexture(o,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}
export const TONE=`vec3 tone(vec3 x){x*=.98;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return clamp(x,0.,1.);}
vec3 grade(vec3 c){c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);c+=vec3(-.006,.001,.012)*(1.-smoothstep(.0,.45,l));c+=vec3(.012,.004,-.012)*smoothstep(.45,1.,l);return c;}`;
const ENV=`uniform sampler2D uEnv;vec3 env(vec3 d,float l){return texture2DLodEXT(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5),l).rgb;}`;
const SHD=`uniform sampler2DShadow uSm;uniform mat4 uSmM;uniform float uSk;float shad(vec3 p,vec3 n){vec4 q=uSmM*vec4(p+n*.022,1.);vec3 s=q.xyz*.5+.5;if(uSk<.5||s.x<.01||s.x>.99||s.y<.01||s.y>.99)return 1.;s.z-=.0016;vec2 e=vec2(1.15/1024.);return(texture(uSm,vec3(s.xy+vec2(-.7,-1.2)*e,s.z))+texture(uSm,vec3(s.xy+vec2(1.2,-.7)*e,s.z))+texture(uSm,vec3(s.xy+vec2(.7,1.2)*e,s.z))+texture(uSm,vec3(s.xy+vec2(-1.2,.7)*e,s.z)))*.25;}`;
export const VS=`attribute vec4 aCol,aG;attribute vec4 position4;varying vec4 vC;varying float vG,vF,vP,vK,vB;varying vec3 vN,vWp,vOp,vNo;uniform float uGl;uniform vec2 uGr;uniform float uTime,uSw,fD,fK,uCh,uFlip,uNs;
void main(){vec3 p=position4.xyz;vK=position4.w;vC=aCol;vG=aG.x;if(uSw!=0.){float S=abs(uSw),k=clamp((uSw>0.?-p.x*1.4:length(p)*1.15-.12)+.02,0.,1.);p.y+=sin(uTime*4.2-k*5.)*k*.13*S;p.z+=cos(uTime*3.1-k*4.)*k*.11*S;}
 vec4 w=modelMatrix*vec4(p,1.);float sc=length(modelMatrix[0].xyz);vOp=p*sc*uNs;vNo=normal;vec3 n=mat3(modelMatrix)*normal;vec4 r=w;r.y*=uFlip;vWp=r.xyz;n.y*=uFlip;vN=n;
 float R=length(r.xz-vec2(.1,-.2));vP=fK>0.?mix(1.10,.085,smoothstep(2.6,6.0,R)):1.;if(fK>0.)vP*=mix(.16,1.,smoothstep(-4.4,-.15,r.y));vP=max(vP,uCh);vB=fK>0.&&uCh<.5?clamp(smoothstep(4.3,7.0,R)*.9+smoothstep(-.45,-2.2,r.y),0.,1.):0.;
 vF=1.-exp(-max(0.,length(w.xyz-cameraPosition)-fD)*fK);if(uGl>0.)vF=1.-(1.-vF)*mix(1.,smoothstep(uGr.x,uGr.y,r.y),uGl);gl_Position=projectionMatrix*viewMatrix*w;}`;
export const FS=`varying vec4 vC;varying float vG,vF,vP,vK,vB;varying vec3 vN,vWp,vOp,vNo;uniform vec3 uL,uLi,uSh,uTint,uFog,uGa,uGb;uniform vec3 uPp,uPc,uRc;uniform float uNa,uMu,uE,uFl,uEdge,uRim,uMix,uFlip,uOut;uniform sampler2D uNz;${ENV}
${TONE}
#ifndef FAR
${SHD}
#endif
void main(){vec3 N=normalize(vN),E=normalize(cameraPosition*vec3(1.,uFlip,1.)-vWp);if(gl_FrontFacing==false)N=-N;float m=max(0.,-vG),mt=smoothstep(.28,.42,m),em=smoothstep(.3,.75,vG),ao=smoothstep(.02,.97,vC.a);
 vec3 c=pow(vC.rgb,vec3(2.2));c=mix(vec3(dot(c,vec3(.32,.56,.12))),c,1.-.17*mt)*mix(vec3(1.),uGa*2.4,uMix);c=mix(c,mix(uGa,uGb,.55),uMu);
 float ro=mt>.5?(m<.55?.21:mix(.40,.23,smoothstep(.62,.82,m))):mix(.62,.40,smoothstep(.04,.10,m));float ena=smoothstep(.135,.165,m)*(1.-smoothstep(.235,.265,m));ro=mix(ro,.17,ena);
#ifndef FAR
 vec3 nz=texture2D(uNz,vOp.xy+vOp.z*vec2(.73,-.61)).rgb;nz=mix(vec3(.5),nz,uNa);
#else
 vec3 nz=vec3(.5);
#endif
 float cx=vK,ex=smoothstep(.16,.62,cx+(nz.r-.5)*.34),cv=max(smoothstep(.06,.55,-cx),(1.-ao)*.85);cv=clamp(cv*(.7+nz.r*.7),0.,1.);
 // 角は擦れて地金が出る。溝には古い油と緑青が残る
 vec3 raw=min(c*1.70+vec3(.016),vec3(.80,.76,.70));float lu=dot(c,vec3(.3,.59,.11));c=mix(c,c*(.80+.42*nz.r),mix(.55,.9,mt));c=mix(c,raw,ex*mix(.22,.72,mt));c=mix(c,mix(c*.24,vec3(.020,.030,.026)*(.5+lu*3.),.40*mt),cv*mix(.45,.78,mt));
 ro=clamp(ro+(nz.r-.5)*.20*mt+(nz.g-.5)*.10-ex*.10*mt+cv*.26,.13,.95);
 N=normalize(N+(nz.g-.5)*.035*mt*vec3(1.,-.6,.8)+(nz.b-.5)*.020*mt*vec3(-.4,1.,.5));
 float nl=dot(N,uL),ne=clamp(dot(N,E),.02,1.),S=1.;
#ifndef FAR
 S=nl>-.05?shad(vWp,N):0.;
#endif
 vec3 Lk=uLi*2.15;
 // 面の色
 float up=N.y*.5+.5;vec3 amb=mix(vec3(.30,.20,.13),vec3(.43,.47,.55),up)*(uSh*1.0);float wr=clamp((nl+.12)/1.12,0.,1.);
 vec3 df=c*(Lk*wr*S*.62+amb*ao)*(1.-mt);
 // 映り込み
 vec3 R=reflect(-E,N);float mat_=(1.-mt)*(1.-smoothstep(.04,.10,m));vec3 F0=mix(vec3(mix(.042+.024*ena,.016,mat_)),c,mt);float gl=1.-ro,f5=pow(1.-ne,5.);vec3 F=F0+(max(vec3(gl),F0)-F0)*f5;float oc=clamp(ao*1.1+(ne-.5)*.1,0.,1.);oc=mix(oc,1.,.10);
 vec3 ev=env(R,ro*7.4);float ky=max(dot(R,uL),0.);ev*=mix(vec3(1.),vec3(.34+.66*S),smoothstep(.55,.95,ky));vec3 sp=ev*uLi*F*oc*mix(1.,.55+.45*S,.6);
 vec3 H=normalize(uL+E);float nh=max(dot(N,H),0.),a=ro*ro+.012,a2=a*a,dn=nh*nh*(a2-1.)+1.;float D=a2/(3.1416*dn*dn),vs=.25/mix(1.,ne*.5+.5,ro);sp+=Lk*F*min(D*vs,9.)*max(nl,0.)*S*.34;
 // 金属も、広い面が真っ黒に沈まないだけの鈍い明るさを持つ
 df+=c*mt*(Lk*wr*S*.17+amb*ao*.42);
 vec3 o=df+sp;float fr=pow(1.-ne,3.2);o+=uRim*fr*(.10+.90*smoothstep(-.25,.85,N.y-N.z*.45))*uRc*oc;
 o+=uEdge*mt*vec3(1.,.20,.02)*(.12+.40*fr);o*=vP*uTint*uTint;
 // その場の明かり（炉の口など）。近い面を照らし、人形の縁を拾う
 if(uPc.x+uPc.z>0.){vec3 pd=uPp-vWp;float d2=dot(pd,pd);vec3 PL=pd*inversesqrt(d2);float pa=1./(1.+d2*.085),pn=dot(N,PL),q2=max(dot(R,PL),0.);q2*=q2;q2*=q2;float q8=q2*q2;o+=uPc*pa*uTint*uTint*(c*max(pn*.82+.18,0.)*ao*mix(.62,.36,mt)+F*mix(q8*q8,q2,ro)*(.35+.45*ao)+fr*(pn*.5+.5)*.16*oc);}
#ifdef DRUM
 {float q=abs((viewMatrix*vec4(N,0.)).y);o*=mix(1.,.06,smoothstep(.20,.50,q));}
#endif
 vec3 gc=pow(vC.rgb,vec3(2.2))*uTint*uTint;o=mix(o,gc*(.70+.62*uE),em);
 o=mix(o,uFog,vF);o+=uFl*vec3(.42,.27,.13);
 if(!(dot(o,vec3(1.))<1e5))o=vec3(.02);gl_FragColor=uOut>.5?vec4(grade(tone(o)),1.):vec4(clamp(o,vec3(0.),vec3(24.)),vB);}`;
/* 盤: 放射状に磨いた文字盤。光は筋になって広がる。影は足元ほど濃く、離れるほど柔らかい */
export const GF=`varying vec4 vC;varying float vG,vF,vP,vK,vB;varying vec3 vN,vWp;uniform vec3 uGa,uGb,uFog,uSh,uLi,uL,uPp,uPc,uBd,uBc;uniform vec4 uWi;uniform vec3 uDi;uniform float uSe;uniform sampler2D uS,uRf,uNz;uniform vec4 uB,uCo[6];uniform vec2 uRs;uniform vec4 uKy;uniform float uRk,uOut;${ENV}
${TONE}
void main(){vec2 w=vWp.xz;float rr=length(w),ph=atan(w.y,w.x);vec3 E=normalize(cameraPosition-vWp),N=vec3(0.,1.,0.);float ink=smoothstep(.35,.65,vC.r);
 vec2 u=(w-uB.xy)/uB.zw*.5+.5;float hb=texture2DLodEXT(uS,u,4.5).g/max(.02,texture2DLodEXT(uS,u,4.5).r);hb=clamp(1.-hb,0.,1.);float lo=mix(.6,3.4,smoothstep(.0,.8,hb)),q=.0011+.0075*hb,s=0.;
 for(int i=0;i<6;i++){float a=float(i)*2.399+1.3,r=sqrt((float(i)+.5)/6.);s+=texture2DLodEXT(uS,u+vec2(cos(a),sin(a)*1.22)*r*q*1.6,lo).r;}s=smoothstep(.10,.92,s/6.);
 float ca=1.;for(int i=0;i<6;i++){vec2 d=w-uCo[i].xy;float r=uCo[i].z;if(r>0.)ca*=1.-uCo[i].w*exp(-dot(d,d)/(r*r));}
 float br=texture2D(uNz,vec2(ph*1.2732,rr*.045)).g,b2=texture2D(uNz,vec2(ph*3.8197,rr*.02+.3)).r;vec3 T_=vec3(w.x,0.,w.y)/max(rr,.02);
 vec3 H=normalize(uL+E),H2=normalize(uBd+E);float t1=dot(T_,H),t2=dot(T_,H2),an=pow(max(0.,1.-t1*t1),26.),a2=pow(max(0.,1.-t2*t2),40.);
 vec3 c=mix(uGa,uGb,vC.r)*(.90+.20*(br-.5)+.16*(b2-.5));vec3 k=uLi*2.0;float sh=1.-s;
 vec3 o=c*(k*uL.y*.60*sh+uSh*vec3(.43,.47,.55)*1.0*ca);o+=mix(vec3(.050,.050,.056),uGb*1.3,ink)*(an*k*sh*.31*(.65+.7*br)+a2*uBc*ca);
 if(uSe>2.5){float x=fract((w.x*.80+w.y*.60)/.46);o*=1.+.085*(x-.5)-.10*smoothstep(.93,1.,x);}else if(uSe>0.){float q=.0085+.006*length(cameraPosition-vWp)/18.,sa=abs(fract(ph*1.9098593+.5)-.5)*.5235988*rr,l=max((1.-smoothstep(q*.5,q*1.6,sa))*step(.575,rr)*step(rr,3.10),max(1.-smoothstep(q*.5,q*1.6,abs(rr-1.72)),1.-smoothstep(q*.5,q*1.6,abs(rr-3.09))));o*=1.-.36*l*uSe;}
 // 高い窓が落とす三つの明かり。先の尖った形だけ、ごく薄く
 if(uWi.w>0.){vec2 d=w-uWi.xy,F=vec2(sin(uWi.z),cos(uWi.z));float a=dot(d,F),b=dot(d,vec2(F.y,-F.x)),id=clamp(floor(b/.80+.5),-1.,1.),x=abs(b-id*.80),L=1.75-abs(id)*.34,e=.055+.030*(a+1.5),k2=clamp((a-L+.70)/.70,0.,1.),hw=.29*(1.-k2*k2*(.55+.45*k2)),m=(1.-smoothstep(hw-e,hw+e,x))*smoothstep(-1.5,-.8,a)*(1.-smoothstep(L-.12,L+.10,a));m*=1.-.40*smoothstep(.38,.47,abs(fract(a/.46)-.5));o+=(c*2.2+.004)*m*uWi.w*ca*vec3(.62,.82,1.12);}
 // 大きな文字盤が床に落とす光。骨組みと針だけが、ぼけた影になる
 if(uDi.x>0.){vec2 q=vec2(-(w.x+.25),-(w.y-.10)*.92);float r=length(q),A=atan(q.x,q.y),e=.05+.018*(w.y+3.2),li=(1.-smoothstep(2.75-e,2.95+e,r))*mix(1.,.35,smoothstep(-2.6,2.8,w.y)),b=abs(fract(A*1.9098593)-.5)*.5235988*r;
  float dk=max((1.-smoothstep(.015,.015+e*1.7,b))*smoothstep(1.0,1.2,r)*.75,max(1.-smoothstep(.02,.02+e*1.5,abs(r-2.05)),1.-smoothstep(.02,.02+e*1.5,abs(r-1.08))));
  for(int i=0;i<2;i++){float an=i==0?uDi.y:uDi.z,l=i==0?2.45:1.65,wd=i==0?.055:.080;vec2 d=vec2(sin(an),cos(an));float a=dot(q,d),x=abs(dot(q,vec2(d.y,-d.x)));dk=max(dk,1.35*(1.-smoothstep(wd-e*.6,wd+e*1.3,x))*smoothstep(-.45,-.30,a)*(1.-smoothstep(l-.15,l+.10,a)));}
  o+=(c*2.0+.004)*li*(1.-dk*.72)*uDi.x*ca*vec3(1.08,.88,.62);}
 if(uPc.x>0.){vec3 pd=uPp+vec3(0.,1.7,0.)-vWp;float d2=dot(pd,pd),pa=1./(1.+d2*.085);vec3 PL=pd*inversesqrt(d2);float qr=max(dot(vec3(-E.x,E.y,-E.z),PL),0.);qr*=qr;qr*=qr*qr;o+=uPc*pa*ca*(c*max(PL.y,0.)*.22+qr*(.016+.040*br));}
 if(ink>0.){vec3 R=reflect(-E,normalize(N+vec3(br-.5,0.,b2-.5)*.06));o=mix(o,uGb*(env(R,2.6)*1.6+k*.16*sh),ink*.75*ca);}
 {vec2 d=w-uKy.xy,F=vec2(sin(uKy.z),cos(uKy.z));float a=dot(d,F),b=dot(d,vec2(F.y,-F.x));float e=.055+.05*max(a,0.),q1=1.-smoothstep(.19-e,.19+e,length(vec2(b,a-1.30))),q2=(1.-smoothstep(-e*.8,e*.8,abs(b)-mix(.20,.085,smoothstep(.45,1.2,a))))*smoothstep(.50-e,.50+e,a)*(1.-smoothstep(1.2,1.3,a));o+=(c*7.+.030)*max(q1,q2)*step(.2,a)*uKy.w*vec3(.92,.98,1.);}
 float ne=E.y,f=.045+.55*pow(1.-ne,4.);if(uRk>0.){vec4 r=texture2DLodEXT(uRf,gl_FragCoord.xy*uRs+vec2((br-.5)*.004,(b2-.5)*.010),1.6);o=mix(o,r.rgb,clamp(r.a*(f+.17)*uRk,0.,1.)*(1.-.5*ink));}
 o*=ca*vP;gl_FragColor=uOut>.5?vec4(grade(tone(mix(o,uFog,vF))),1.):vec4(mix(o,uFog,vF),0.);}`;
/* 仕上げ */
const Q=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post{
  constructor(r){this.r=r;this.c=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.s=new T.Scene();this.s.add(this.q);const M=(f,u)=>new T.ShaderMaterial({vertexShader:Q,fragmentShader:'varying vec2 u;uniform sampler2D a;uniform vec2 p;'+f,uniforms:{a:{value:null},p:{value:new T.Vector2()},...u},depthTest:false,depthWrite:false,blending:T.NoBlending});
    this.mD=M('void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec4 t=texture2D(a,u+p*(vec2(float(i-(i/2)*2),float(i/2))*2.-1.));s+=vec4(min(t.rgb,vec3(3.))*t.a,t.a);}gl_FragColor=s*.25;}');
    this.mB=M('void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec3 t=texture2D(a,u+p*(vec2(float(i-(i/2)*2),float(i/2))*2.-1.)).rgb;float l=max(t.r,max(t.g,t.b));t*=clamp((l-1.05)/max(l,.001),0.,1.);float k=1./(1.+max(t.r,max(t.g,t.b)));s+=t*k;w+=k;}gl_FragColor=vec4(s/w,1.);}');
    this.mG=M('uniform vec2 d;void main(){vec4 s=texture2D(a,u)*.2270;s+=(texture2D(a,u+d*1.3846)+texture2D(a,u-d*1.3846))*.3162;s+=(texture2D(a,u+d*3.2308)+texture2D(a,u-d*3.2308))*.0703;gl_FragColor=s;}',{d:{value:new T.Vector2()}});
    this.mC=M(`uniform sampler2D b,g,h;uniform float t,bh,df,dk,nt;${TONE}
void main(){vec4 s=texture2D(a,u);vec3 c=s.rgb;vec4 f=texture2D(b,u);if(df>.5)c=mix(c,f.rgb/max(f.a,.02),smoothstep(.02,.75,s.a)*step(.03,f.a));c+=texture2D(g,u).rgb*.34+texture2D(h,u).rgb*.42;
 vec2 v=vec2(u.x-.5,(1.-u.y)/bh-.44);float d=dot(v*vec2(1.,.86),v*vec2(1.,.86));c*=mix(1.,.52,smoothstep(.12,.62,d)*smoothstep(bh*1.25,bh*.85,1.-u.y));c=grade(tone(c*(1.-dk)));
 if(nt>0.){float l=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(l),c,.74)*vec3(.90,.975,1.09)*.96,nt*smoothstep(bh*1.22,bh*.92,1.-u.y));}
 vec2 q=gl_FragCoord.xy;float n=fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715)))),n2=fract(52.9829189*fract(dot(q+47.3,vec2(.00583715,.06711056))));c+=(n+n2-1.)/255.;gl_FragColor=vec4(c,1.);}`,{b:{value:null},g:{value:null},h:{value:null},t:{value:0},bh:{value:1},df:{value:1},dk:{value:0},nt:{value:0}});}
  size(w,h,bh){w=Math.max(2,w|0);h=Math.max(2,h|0);this.bh=bh;if(this.w===w&&this.h===h)return;this.w=w;this.h=h;for(const k of['m','d1','d2','b1','b2','w1','w2'])this[k]?.dispose();const o={type:this.ty??T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter},n=(k)=>new T.WebGLRenderTarget(Math.max(1,w/k|0),Math.max(1,h/k|0),o);const gl=this.r.getContext();if(this.ty==null){let k=4;try{const L=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);k=L&&L.length?Math.min(4,Math.max(...L)):0;}catch(e){k=0;}this.ty=T.HalfFloatType;this.sa=k;for(const[t,s]of[[T.HalfFloatType,k],[T.HalfFloatType,0],[T.UnsignedByteType,4],[T.UnsignedByteType,0]]){const q=new T.WebGLRenderTarget(16,16,{type:t,samples:s,depthBuffer:true});this.r.setRenderTarget(q);const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;this.r.setRenderTarget(null);q.dispose();if(ok){this.ty=t;this.sa=s;break;}}o.type=this.ty;}o.type=this.ty;this.m=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:true,resolveDepthBuffer:false,samples:Math.min(this.sa,this.cap||4)});this.d1=n(4);this.d2=n(4);this.b1=n(5);this.b2=n(5);this.w1=n(14);this.w2=n(14);}
  run(m,a,to){m.uniforms.a.value=a.texture;m.uniforms.p.value.set(1/a.width,1/a.height);this.q.material=m;this.r.setRenderTarget(to);this.r.render(this.s,this.c);}
  blur(a,b,k=1){const d=this.mG.uniforms.d.value;d.set(k/a.width,0);this.run(this.mG,a,b);d.set(0,k/a.height);this.run(this.mG,b,a);}
  draw(t,df){const u=this.mC.uniforms;if(df){this.run(this.mD,this.m,this.d1);this.blur(this.d1,this.d2);}this.run(this.mB,this.m,this.b1);this.blur(this.b1,this.b2);this.run(this.mG,this.b1,this.w1);this.blur(this.w1,this.w2,1.2);u.b.value=this.d1.texture;u.g.value=this.b1.texture;u.h.value=this.w1.texture;u.t.value=t%7*13.7;u.bh.value=this.bh;u.df.value=df?1:0;u.dk.value=this.dk||0;u.nt.value=this.nt||0;this.run(this.mC,this.m,null);}
}
