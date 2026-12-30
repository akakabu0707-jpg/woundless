import*as T from'three';
/* 極夜。塔の色を少し冷やし、盤の奥にだけ細かい雪を落とす。night(1) で入り、night(0) で抜ける */
export function snow(P){
  const N=130,mk=()=>{const g=new T.BufferGeometry(),p=new Float32Array(N*3),a=new Float32Array(N*2);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<N;i++){p.set([(r()-.5)*17,r()*13,-4.7-r()*5.2],i*3);a.set([r()*6.28,.35+r()*.65],i*2);}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('a',new T.BufferAttribute(a,2));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},f:{value:0},h:{value:800},o:{value:0}},vertexShader:'attribute vec2 a;uniform float t,f,h,o;varying float v;void main(){vec3 p=position;p.y=mod(p.y-t*(.26+.30*a.y)-f,13.)-6.5;p.x+=sin(t*.45+a.x)*.34;vec4 q=modelViewMatrix*vec4(p,1.);v=o*a.y*smoothstep(6.5,4.5,abs(p.y));gl_Position=projectionMatrix*q;gl_PointSize=max(1.6,(.030+.034*a.y)*h/-q.z);}',fragmentShader:'varying float v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.56,.66,.84,v*.62*smoothstep(1.,.25,d));}'});const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=1;return o;};
  P.night=function(v){this.nv=v?1:0;};
  P.nightTick=function(dt){const u=this.nu=(this.nu||0)+((this.nv||0)-(this.nu||0))*(1-Math.exp(-dt*2.2));this.post.nt=u<.004?0:u;if(u<.004){if(this.sno)this.sno.visible=false;return;}if(!this.sno)this.s.add(this.sno=mk());const s=this.sno,m=s.material.uniforms;s.visible=true;m.t.value=this.t;m.f.value=this.sfl||0;m.h.value=this.dust.m.uniforms.h.value;m.o.value=u*(.35+.65*(this.lm??1));};
}
