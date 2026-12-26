// 画質の自動調整。一瞬の引っかかりでは動かず、重い状態が続いた時だけ一段下げる。余裕が続けば一段上げてみる
// 段は 0 が最高。端末は60コマで頭打ちなので「余裕」は測れない。だから上げてみて、だめなら戻し、次に試すまでの間を伸ばす
export class Auto{
  constructor(n,apply,o={}){this.n=n;this.apply=apply;this.q=Math.max(0,Math.min(n-1,o.start||0));this.save=o.save||(()=>{});this.f=[];this.bad=0;this.good=0;this.skip=60;this.wait=o.start?12:20;this.t=0;this.up=0;this.last=0;this.cap=0;this.lock=0;}
  // 場面の切り替わりや復帰の直後は数えない
  rest(k=45){this.skip=Math.max(this.skip,k);this.f.length=0;this.bad=0;}
  set(q){this.q=q;this.apply(q);this.save(q);this.rest(40);this.good=0;}
  frame(d,calm=true){if(d>.35||d<=0){this.rest(30);return;}if(this.skip>0){this.skip--;return;}this.t+=d;this.f.push(d*1000);if(this.f.length<60)return;
    const s=this.f.slice().sort((a,b)=>a-b),m=s[30],hi=s[47];this.f.length=0;this.m=m;
    const heavy=m>18.8||hi>24.5;
    if(heavy){this.good=0;this.bad++;
      if(this.up){this.up=0;this.wait=Math.min(600,this.wait*3);this.cap=this.q+1;this.set(this.q+1);return;} // 上げたら重くなった
      if(this.bad>=3&&this.q<this.n-1&&!this.lock){if(this.last&&m>this.last*.95&&this.dn>=2){this.lock=1;this.set(Math.max(0,this.q-this.dn));this.dn=0;return;} // 下げても変わらない: 省電力などで上限が低い端末。画質は戻しておく
        if(this.t-(this.tu??-99)<60)this.wait=Math.min(900,this.wait*2.5);this.last=this.dn?this.last:m;this.dn=(this.dn||0)+1;this.set(this.q+1);}
      return;}
    this.bad=0;this.last=0;this.dn=0;this.good+=60*m/1000;if(this.up&&this.good>6){this.up=0;}
    if(this.q>0&&calm&&!this.up&&!this.lock&&this.good>this.wait){this.up=1;this.tu=this.t;this.set(this.q-1);}}
}
