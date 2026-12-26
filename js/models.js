'use strict';
/* 입체 모형 : 모두 코드로 빚는다. 표면 무늬는 한 장의 큰 그림(아틀라스)에 그려 두고 나눠 쓴다
   모형 좌표는 게임과 같다 : +x 오른쪽, +y 위, -z 앞 */
const ATLAS=(()=>{const w=2048,h=4096,mk=k=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k;return c},c=mk(1),m=mk(.5),x=c.getContext('2d'),y=m.getContext('2d');y.scale(.5,.5);x.fillStyle='#888';x.fillRect(0,0,w,h);y.fillStyle='#400000';y.fillRect(0,0,w,h);
  // 가장 낮은 빈자리부터 채운다 (16픽셀 단위)
  const top=new Array(w/16).fill(0),place=(tw,th)=>{const n=Math.ceil(tw/16);let b=[1e9,0];for(let i=0;i+n<=top.length;i++){const t=Math.max(...top.slice(i,i+n));if(t<b[0])b=[t,i]}if(b[0]+th>h)throw Error('아틀라스가 가득 찼다');top.fill(b[0]+th,b[1],b[1]+n);return[b[1]*16,b[0]]};
  // 무늬 한 칸을 만들고, (u,v)를 아틀라스 좌표로 바꾸는 함수를 돌려준다. 재질 = 빨강 광택, 초록 스스로 빛남, 파랑 금속
  const tile=(tw,th,paint,mats)=>{const[ox,oy]=place(tw,th),run=(ctx,f)=>{ctx.save();ctx.beginPath();ctx.rect(ox,oy,tw,th);ctx.clip();ctx.translate(ox,oy);f(ctx,tw,th);ctx.restore()};run(x,paint);run(y,typeof mats=='function'?mats:(q=>{q.fillStyle=mats||'#400000';q.fillRect(0,0,tw,th)}));
    const p=3;return(u,v)=>[(ox+p+clamp(u,0,1)*(tw-p*2))/w,(oy+p+clamp(v,0,1)*(th-p*2))/h]};
  const flat=(col,mat)=>tile(16,16,(q,a,b)=>{q.fillStyle=col;q.fillRect(0,0,a,b)},mat);
  // (u,v)마다 재질 번호를 고르는 무늬. 2×2로 뭉개 가장자리를 부드럽게 한다
  const byFn=(tw,th,f,pal)=>{const A=new ImageData(tw,th),B=new ImageData(tw/2,th/2),D=new Float32Array(tw*th/4*3),hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),C=pal.map(([a,b])=>[...hx(a),...hx(b)]);for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const s=[0,0,0,0,0,0];for(let k=0;k<4;k++){const q=C[f((i+.25+(k&1)*.5-3)/(tw-6),(j+.25+(k>>1)*.5-3)/(th-6))];for(let n=0;n<6;n++)s[n]+=q[n]/4}const o=(j*tw+i)*4,e=((j>>1)*tw/2+(i>>1));for(let n=0;n<3;n++){A.data[o+n]=s[n];D[e*3+n]+=s[n+3]/4}A.data[o+3]=255}for(let i=0;i<tw*th/4;i++){for(let n=0;n<3;n++)B.data[i*4+n]=D[i*3+n];B.data[i*4+3]=255}
    const o=place(tw,th),p=3;x.putImageData(A,...o);y.putImageData(B,o[0]/2,o[1]/2);return(u,v)=>[(o[0]+p+clamp(u,0,1)*(tw-p*2))/w,(o[1]+p+clamp(v,0,1)*(th-p*2))/h]};
  return{c,m,tile,flat,byFn}})();

class Mesh{constructor(cap=64){this.v=[];this.t=[];this.cap=cap;this.n=0;GFX.meshes.push(this)}
  get base(){return this.v.length/8}
  // 곡면 : f(u,v)=[x,y,z]
  surf(nu,nv,f,tl,uv){const o=this.base,e=.004;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv,p=f(u,v),n=norm3(cross3(sub3(f(Math.min(1,u+e),v),f(Math.max(0,u-e),v)),sub3(f(u,v+e),f(u,v-e)))),q=uv?uv(u,v,p):[u,v];this.v.push(...p,...n,...tl(q[0],q[1]))}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=o+i*(nv+1)+j,b=a+nv+1;this.t.push(a,b,a+1,b,b+1,a+1)}return this}
  // 평평한 면 하나 (꼭짓점 순서대로)
  face(P,tl,U){const n=norm3(cross3(sub3(P[1],P[0]),sub3(P[2],P[0]))),o=this.base;P.forEach((p,i)=>this.v.push(...p,...n,...tl(...(U?U[i]:[.5,.5]))));for(let i=1;i<P.length-1;i++)this.t.push(o,o+i,o+i+1);return this}
  box(x,y,z,w,h,d,tl,ry=0){const c=Math.cos(ry),s=Math.sin(ry),P=[];for(const[a,b,e]of[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]])P.push([x+(a*w*c+e*d*s)/2,y+b*h/2,z+(-a*w*s+e*d*c)/2]);for(const f of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])this.face(f.map(i=>P[i]),tl,[[0,0],[1,0],[1,1],[0,1]]);return this}
  // 두께가 있는 판 : P=[[x,z],…] 윤곽, y는 높이 함수. 오목한 모양도 된다
  plate(P,y,th,tl,edge=tl){const Y=typeof y=='function'?y:()=>y,A=P.reduce((a,p,i)=>{const q=P[(i+1)%P.length];return a+p[0]*q[1]-q[0]*p[1]},0);if(A<0)P=[...P].reverse();const id=P.map((_,i)=>i),T=[],cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    for(let g=0;id.length>3&&g<300;g++)for(let i=0;i<id.length;i++){const a=P[id[(i+id.length-1)%id.length]],b=P[id[i]],c=P[id[(i+1)%id.length]];if(cr(a,b,c)<=1e-6||id.some(k=>{const p=P[k];return p!=a&&p!=b&&p!=c&&cr(a,b,p)>=0&&cr(b,c,p)>=0&&cr(c,a,p)>=0}))continue;T.push([a,b,c]);id.splice(i,1);break}T.push(id.map(k=>P[k]));
    const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),U=p=>[(p[0]-x0)/(x1-x0||1),(p[1]-z0)/(z1-z0||1)];
    for(const t of T)for(const s of[1,-1])this.face((s>0?[...t].reverse():t).map(p=>[p[0],Y(p[0],p[1])+s*th/2,p[1]]),tl,(s>0?[...t].reverse():t).map(U));P.forEach((p,i)=>{const q=P[(i+1)%P.length];this.face([[p[0],Y(...p)-th/2,p[1]],[q[0],Y(...q)-th/2,q[1]],[q[0],Y(...q)+th/2,q[1]],[p[0],Y(...p)+th/2,p[1]]],edge)});return this}
  // 세로축으로 돌린 몸통 : R=[[반지름,높이],…]
  lathe(x,y,z,R,n,tl,sx=1,sz=1){const at=t=>{const k=clamp(t,0,1)*(R.length-1),i=Math.min(R.length-2,Math.floor(k));return[mix(R[i][0],R[i+1][0],k-i),mix(R[i][1],R[i+1][1],k-i)]};return this.surf(R.length-1,n,(u,v)=>{const[r,h]=at(u),a=v*6.28318;return[x+Math.sin(a)*r*sx,y+h,z+Math.cos(a)*r*sz]},tl)}}

/* ---------- 함께 쓰는 색과 도구 ---------- */
const wood=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#8a5a34';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.fillStyle=i&1?'#6e4426':'#a06c40';x.fillRect(0,rnd(h),w,1.5)}},'#500000'),gold=ATLAS.flat('#f0b840','#d010f0'),red=ATLAS.flat('#c8202c','#880800'),dark=ATLAS.flat('#1a1420','#700000'),white=ATLAS.flat('#f6efe0','#401000');
// 공 모양, 휘어진 관, 자리 잡기, 좌우를 뒤집은 짝
const ball=(M,x,y,z,a,b,c,tl,nu=10,nv=14)=>M.surf(nu,nv,(u,v)=>{const p=.03+u*3.08,q=(v+.5)*6.28318;return[x+Math.sin(p)*Math.sin(q)*a,y+Math.cos(p)*b,z+Math.sin(p)*Math.cos(q)*c]},tl,(u,v)=>[v,u]);
const tube=(M,P,r,tl,n=8)=>M.surf(P.length*2-2,n,(u,v)=>{const k=clamp(u,0,1)*(P.length-1),i=Math.min(P.length-2,k|0),p=mix3(P[i],P[i+1],k-i),d=norm3(sub3(P[i+1],P[i])),s=norm3(cross3(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),w=cross3(s,d),a=v*6.28318,R=typeof r=='function'?r(clamp(u,0,1)):r;return[0,1,2].map(j=>p[j]+(s[j]*Math.cos(a)+w[j]*Math.sin(a))*R)},tl);
const T3=(...a)=>M4.trs(...a);
const mirror=(W,cap)=>{const M=new Mesh(cap);M.v=W.v.map((v,i)=>i%8==0||i%8==3?-v:v);for(let i=0;i<W.t.length;i+=3)M.t.push(W.t[i],W.t[i+2],W.t[i+1]);return M};
/* ---------- 무기 ---------- */
const PINW=(()=>{const M=new Mesh(40),C=['#ffd84a','#8fe05a','#ff9a3c','#36c878'].map(c=>[ATLAS.flat(c,'#602800'),ATLAS.flat(c,'#601000')]);for(let i=0;i<4;i++){const a=i*1.5708,r=(m,n)=>[Math.cos(a+n)*m,Math.sin(a+n)*m];M.plate([[0,0],r(1,0),r(.98,.32),r(.7,.62)],(x,z)=>.14*Math.sin((Math.atan2(z,x)-a)*2),.05,C[i][0]);M.plate([[0,0],r(.7,.62),r(.42,.95)],.10,.05,C[(i+1)%4][1])}M.lathe(0,0,0,[[0,.22],[.13,.17],[.15,.02]],12,ATLAS.flat('#fff4d8','#a06000'));return M})();
const FEATH=(()=>{const M=new Mesh(40),T=ATLAS.tile(64,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4fff0');g.addColorStop(.35,'#7ff09a');g.addColorStop(1,'#1f9a58');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#0c5a38';x.lineWidth=2;for(let i=1;i<9;i++)for(const s of[-1,1]){x.beginPath();x.moveTo(w/2,h*i/9);x.lineTo(w/2+s*w/2,h*(i/9+.09));x.stroke()}x.fillStyle='#fffbe0';x.fillRect(w/2-2,0,4,h)},'#406000');M.surf(12,8,(u,v)=>{const s=v*2-1,w=.27*Math.sin(Math.PI*clamp(u*.94+.05,0,1))**.7;return[s*w,.09*(1-s*s)-.03,(u-.5)*1.5]},T,(u,v)=>[v,u]);return M})();
const MOONB=(()=>{const M=new Mesh(8),T=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#b9c2e6';x.fillRect(0,0,w,h);for(const[a,b,r]of[[.1,.4,.10],[.28,.62,.16],[.45,.3,.12],[.6,.55,.09],[.75,.4,.15],[.9,.7,.11]]){x.fillStyle='#8794c8';x.beginPath();x.ellipse(a*w,b*h,r*h,r*h,0,0,7);x.fill()}},'#402800');M.surf(14,20,(u,v)=>{const a=u*3.14159,b=v*6.28318;return[Math.sin(a)*Math.sin(b)*.5,Math.cos(a)*.5,Math.sin(a)*Math.cos(b)*.5]},(u,v)=>T(v,u));return M})();
const BELL=(()=>{const M=new Mesh(4),T=ATLAS.tile(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3f8f80');g.addColorStop(1,'#1f5a54');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#d8a83c';x.fillRect(0,h*.06,w,h*.09);x.fillRect(0,h*.80,w,h*.12);for(let i=0;i<4;i++){const a=(i+.5)*w/4;x.strokeStyle='#d8a83c';x.lineWidth=3;x.strokeRect(a-20,h*.2,40,h*.22);for(let j=0;j<9;j++){x.beginPath();x.arc(a-12+j%3*12,h*(.24+(j/3|0)*.07),2.6,0,7);x.fill()}x.beginPath();x.arc(a+w/8,h*.6,9,0,7);x.fill()}},'#c010c0');M.lathe(0,0,0,[[0,1.02],[.34,1.0],[.52,.88],[.60,.55],[.66,.05],[.72,-.45],[.80,-.72],[.74,-.78]],28,(u,v)=>T(v,u));M.surf(12,10,(u,v)=>{const a=u*3.14159,b=v*6.283;return[Math.cos(a)*.17+Math.cos(a)*Math.cos(b)*.05,1.0+Math.sin(a)*.24+Math.sin(a)*Math.cos(b)*.05,Math.sin(b)*.05]},gold);return M})();
// 엽전 모양 아이템 : 힘(주포)과 0~6번 보조무기
const WC=['#a8e070','#48d888','#dfe6ff','#ffe24a','#58a8ff','#ff8a3c','#5ee0cc'];
const COIN=[['힘','','#f6c23c','#8a3a08'],...['개비','깃털','달','번개','물결','불꽃','종'].map((n,i)=>[String(i),n,WC[i],['#2c5a1c','#0b4a34','#38407c','#5b3aa8','#123a7c','#7c1c10','#0c4a48'][i]])].map(([ch,sm,c,d])=>{const M=new Mesh(8),T=ATLAS.tile(128,128,(x,w)=>{x.fillStyle=c;x.fillRect(0,0,w,w);x.strokeStyle=d;x.lineWidth=8;x.beginPath();x.arc(w/2,w/2,w*.44,0,7);x.stroke();x.fillStyle=d;x.textAlign='center';x.textBaseline='middle';const F='"Malgun Gothic","Apple SD Gothic Neo",sans-serif';if(sm){x.font='900 66px '+F;x.fillText(ch,w/2,w*.43);x.font='900 24px '+F;x.fillText(sm,w/2,w*.76)}else{x.font='900 74px '+F;x.fillText(ch,w/2,w/2+4)}},'#a05060'),E=ATLAS.flat(c,'#c030a0');
  for(const s of[1,-1])M.surf(2,28,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*u*.62,s*.09,Math.cos(a)*u*.62]},T,(u,v,p)=>[.5+p[0]/1.24*s,.5+p[2]/1.24]);M.lathe(0,0,0,[[.62,.09],[.66,.05],[.66,-.05],[.62,-.09]],28,E);return M});
const SHARD=(()=>{const M=new Mesh(200);M.face([[-.2,0,-.14],[.22,.03,-.08],[.12,-.02,.2]],white).face([[-.2,0,-.14],[.12,-.02,.2],[-.16,.06,.12]],white);return M})(),STICK=new Mesh(120).box(0,0,0,.05,.05,.9,wood);
