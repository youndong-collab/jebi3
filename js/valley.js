'use strict';
/* 산골 계곡 : 초여름의 초록 골짜기. 물길을 따라 바다 쪽(-z)으로 날아간다
   땅은 앞뒤 끝 모양이 같은 조각 다섯 가지(0~3 골짜기, 4 논이 있는 마을)를 이어 붙이고, 색은 gl.js의 vale가 칠한다
   꼭짓점마다 물가까지의 거리(rv)와, 물에서는 바위까지, 뭍에서는 오솔길까지의 거리(rk)를 넣어 둔다. 논은 평지에 네모반듯하게(계단식 논은 쓰지 않는다)
   숲은 조각마다 한 덩어리로 구워 둔다. L.wood = [가까이용, 중간용, 멀리용, 그림자용]. 그림자용은 나무마다 단순한 덩이 하나뿐이라 그림자를 그리는 일이 가볍다 */
const VALE=(()=>{const TL=80,GY=.35,L={TL,GY,N:5,tiles:[],PX:[6.3,20.7],PZ:[18,62],PY:1.35},TAU=6.28318;
  const w=z=>Math.sin(clamp(z/TL,0,1)*Math.PI)**2,wd=z=>ease(z/20)*(1-ease((z-60)/20)),
    river=(t,z)=>[4.6*w(z),-5.2*w(z)*Math.sin(z*.0785),4.4*w(z)*Math.sin(z*.1178+.6),-4.4*w(z),-3.4*w(z)][t],half=(t,z)=>3.1+.30*Math.sin(z*.157)*(t-1.5),
    slope=(t,z)=>(river(t,z+.3)-river(t,z-.3))/.6,hy=(t,z)=>Math.hypot(1,slope(t,z)),
    dist=(t,x,z)=>(Math.abs(x-river(t,z))-half(t,z))/hy(t,z),bank=(t,z,s,d)=>river(t,z)+s*(half(t,z)+d*hy(t,z)),path=(t,z)=>bank(t,z,-1,3.1),
    // 양옆 산비탈 : 싸우는 높이(y=0)에서는 좌우 18쯤부터 산이다. 마을 쪽은 터를 넓게 비워 둔다
    ridge=(t,x,z)=>{const a=Math.abs(x),r=x>0?1:0,u=a-8-2.2*Math.sin(z*.157+(r?1:3)+t)*w(z)-(t==4?r?17*wd(z):9*w(z):0);return 33*ease(u/27)*(1+.18*Math.sin(z*.157+(r?0:2)+t*1.3)*w(z))+Math.max(0,a-35)*.25},
    hill=(t,x,z)=>{const d=dist(t,x,z);if(d<=0)return 0;return .45*ease(d/.9)+.55*ease((d-1.4)/2.2)+(d>4?4*(1-Math.exp(-(d-4)*.12)):0)+ridge(t,x,z)};
  // 마을 건너편은 산을 뒤로 물리고 평평한 들로 만든다. 논의 자리는 gl.js의 vale와 같아야 한다
  const high=(t,x,z)=>{const y=hill(t,x,z);if(t!=4||x<river(t,z))return y;return mix(y,L.PY,wd(z)*ease((dist(t,x,z)-1.6)/2.2)*(1-ease((x-L.PX[1]-.6)/5)))};
  Object.assign(L,{river,half,slope,dist,bank,path,high});
  let sd=77;const sr=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+(a-b)*sd/2147483647};
  // 바위 : 물에 닿은 바위 둘레에는 거품이 인다. [x, z, 반지름, 모양, 방향]
  L.rocks=[...Array(5)].map((_,t)=>{const R=[];for(let i=0;i<30;i++){const wet=i<15,z=sr(78,2),s=sr()<.5?-1:1,r=wet?sr(1.5,.5):sr(1.4,.4),d=wet?sr(.4,-2.6):sr(2.4,.2),x=bank(t,z,s,d);if(!wet&&Math.abs(x-path(t,z))<r+.8||R.some(o=>Math.hypot(o[0]-x,o[1]-z)<(o[2]+r)*.8))continue;R.push([x,z,r,sr(3)|0,sr(6.28)])}return R});
  L.finish=()=>{if(L.tiles.length)return;const OUT=[0,.45,.95,1.6,2.5,3.6,4.6,6.4,8.4,11,14,18,23,29,36,45,-1],n=80;
    for(let t=0;t<L.N;t++){const v=[],rk=(x,z)=>{let m=9;for(const[a,b,r]of L.rocks[t]){const dz=b-z;m=Math.min(m,Math.hypot(x-a,dz>0?dz*.5:dz)-r)}return m},
        at=(x,z,Y)=>{const e=.2,y=Y??high(t,x,z),d=dist(t,x,z);return[x,y,z,...(d<=0||Y!=null?[0,1,0]:norm3([high(t,x-e,z)-high(t,x+e,z),2*e,high(t,x,z-e)-high(t,x,z+e)])),d]},quad=(P,f)=>{for(const k of[0,1,2,1,3,2])v.push(...P[k],f(P[k][0],P[k][2]))},pd=(x,z)=>Math.abs(x-path(t,z));
      for(let j=0;j<n;j++){const Z=[j*TL/n,(j+1)*TL/n];for(let i=0;i<12;i++){const P=[];for(const z of Z)for(const e of[i,i+1]){const c=river(t,z)+(e/6-1)*half(t,z);const p=at(c,z);p[6]=Math.min(0,p[6]);P.push(p)}quad(P,rk)}
        for(const s of[-1,1])for(let i=0;i<OUT.length-1;i++){const P=[];for(const z of Z)for(const e of[OUT[i],OUT[i+1]])P.push(at(e<0?s*64:bank(t,z,s,e),z));quad(P,pd)}}
      L.tiles.push(GFX.ground(new Float32Array(v)))}};

  /* ---------- 숲 : 한 번 빚은 나무 갓을 자리마다 옮겨 찍어 조각 하나를 한 모형으로 굽는다 ---------- */
  const leaf=(a,b,c)=>ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<420;i++){const v=rnd(h);x.globalAlpha=.55;x.fillStyle=Math.random()<1-v/h*.8?a:c;x.beginPath();x.arc(rnd(w),v,rnd(2.6,.9),0,7);x.fill()}},'#180000');
  const LF=[leaf('#7fae3c','#4d8428','#1f4a18'),leaf('#96bf48','#5f9730','#2a5a1c'),leaf('#64983a','#3a7026','#183f16'),leaf('#a9c858','#73a438','#376622'),leaf('#578f42','#2f6630','#14381a'),leaf('#f2f4e2','#b9cc98','#3c6a2a'),leaf('#3f6f48','#234c30','#0f2a1a')];
  const cap=(n,m,k=.10,p=sr(6.28),q=sr(6.28))=>{const v=[],t=[],f=(u,b)=>{const a=u*1.97,r=1+k*Math.sin(b*3+p)*Math.sin(a*1.6)+k*.6*Math.sin(b*5+q+a*3)*Math.min(1,a*2);return[Math.sin(a)*Math.sin(b)*r,Math.cos(a)*r,Math.sin(a)*Math.cos(b)*r]};for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const u=i/n,b=j/m*TAU,P=f(u,b);v.push([...P,...norm3([P[0],P[1]*1.15+.1,P[2]]),(j/m*2)%1.001,u*.96])}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;if(i)t.push(a,b,a+1);t.push(b,b+1,a+1)}return{v,t}};
  const CP=[0,1,2,3].map(()=>[sr(6.28),sr(6.28)]),C0=CP.map(q=>cap(4,8,.12,...q)),CM=CP.map(q=>cap(2,6,.12,...q)),C1=[0,1].map(()=>cap(2,5,.07));
  const stamp=(M,T,x,y,z,r,sy,ry,tl)=>{const o=M.base,c=Math.cos(ry),s=Math.sin(ry);for(const q of T.v){M.v.push(x+(q[0]*c+q[2]*s)*r,y+q[1]*r*sy,z+(q[2]*c-q[0]*s)*r,q[3]*c+q[5]*s,q[4],q[5]*c-q[3]*s,...tl(q[6],q[7]))}for(const i of T.t)M.t.push(o+i)};
  // 잎나무는 갓 두 덩이, 소나무는 납작한 갓 세 층. far 0 가까이, 1 중간(같은 모양을 성기게), 2 멀리(덩이 하나), 3 그림자(보이는 갓 안쪽에 들어가는 덩이 하나)
  const tree=(M,far,x,y,z,s,k,ry)=>{const tl=LF[k],C=far?CM:C0;if(far>2){stamp(M,C1[0],x,y+(k==6?2.4:1.9)*s,z,1.45*s,.95,ry,tl);return}if(k==6){if(far>1){stamp(M,C1[0],x,y+2.6*s,z,1.5*s,.95,ry,tl);return}for(const[a,b,h,r]of[[0,0,3.6,1.15],[.7,.3,2.7,1.2],[-.65,-.25,2.0,1.25]])stamp(M,C[(h*3|0)&3],x+a*s,y+h*s,z+b*s,r*s,.50,ry+h,tl);return}
    if(far>1){stamp(M,C1[ry>3?1:0],x,y+1.7*s,z,2.05*s,1.0,ry,tl);return}const c=Math.cos(ry),n=Math.sin(ry);stamp(M,C[ry*7&3],x,y+2.3*s,z,1.65*s,1.02,ry,tl);stamp(M,C[ry*5&3],x+c*1.15*s,y+1.5*s,z+n*1.15*s,1.25*s,.95,ry*2,tl)};

  /* ---------- 놓을 것들 ---------- */
  const H=(c,m)=>ATLAS.flat(c,m);
  const rockT=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c9c4b6');g.addColorStop(1,'#8b867a');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.4;for(let i=0;i<700;i++){x.fillStyle=['#a8a294','#e0dcd0','#787468'][i%3];x.fillRect(rnd(w),rnd(h),rnd(9,2),rnd(5,1))}x.globalAlpha=.5;for(let i=0;i<34;i++){x.strokeStyle=i%3?'#666258':'#48453e';x.lineWidth=rnd(3,1);x.beginPath();let u=rnd(w),v=0;x.moveTo(u,v);while(v<h){v+=rnd(30,10);u+=rnd(9,-9);x.lineTo(u,v)}x.stroke()}x.globalAlpha=.45;for(let i=0;i<70;i++){x.fillStyle=i%3?'#5d7c3a':'#3f3d36';x.beginPath();x.ellipse(rnd(w),rnd(h),rnd(14,3),rnd(9,2),0,0,7);x.fill()}},'#300000');
  const lump=(M,x,y,z,a,b,c,n=6,m=9)=>{const p=sr(6.28),q=sr(6.28);M.surf(n,m,(u,v)=>{const t=.05+u*2.3,f=v*TAU,k=1+.16*Math.sin(f*2+p)+.12*Math.sin(f*3+q+t*2),e=Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.75;return[x+Math.sin(t)*Math.sin(f)*a*k,y+e*b,z+Math.sin(t)*Math.cos(f)*c*k]},rockT)};
  L.rock=[0,1,2].map(i=>{const M=new Mesh(150);lump(M,0,0,0,1,.72+.12*i,.82+.1*i);if(i)lump(M,.62,-.15,.35,.55,.45,.5,5,7);return M});
  const spire=(M,x,z,r,h,lean=0,y0=0)=>{const p=sr(6.28);M.surf(7,9,(u,v)=>{const f=v*TAU,k=r*(1-.50*u**1.8)*(1+.16*Math.sin(f*2+p)+.10*Math.sin(f*4+u*7))*(u>.985?.02:1),y=h*Math.min(1,u*1.12)-.6;return[x+Math.sin(f)*k+lean*u,y0+y+(u>.9?0:.18*Math.sin(f*3+u*9)),z+Math.cos(f)*k*.85]},rockT,(u,v)=>[v,1-u])};
  // 벼랑 : 바위기둥 위에 소나무가 앉았다
  L.crag=[0,1].map(i=>{const M=new Mesh(40);const P=i?[[0,0,1.9,6.2,.3],[1.7,.6,1.3,4.2,.4],[-1.5,.5,1.2,3.6,-.3],[.2,1.6,1.1,2.4,0]]:[[-.6,0,1.6,5.0,-.3],[1.2,-.3,1.5,6.6,.2],[.4,1.4,1.3,3.0,0],[-1.9,.9,1.0,2.2,0]];for(const[x,z,r,h,l]of P){spire(M,x,z,r,h,l);if(h>3.4){const y=h-.75;M.box(x+l,y+.4,z,.12,1.0,.12,wood);tree(M,1,x+l,y-.15,z,.34,6,h)}}return M});
  // 폭포 : 벼랑 한가운데로 물이 떨어진다. 앞면은 +z(날아오는 제비 쪽)
  L.fall=(()=>{const M=new Mesh(8),wt=ATLAS.tile(64,256,(x,w,h)=>{x.fillStyle='#bfdbe6';x.fillRect(0,0,w,h);for(let i=0;i<80;i++){x.fillStyle=['#e8f4f8','#8fbccb','#d2e8f0'][i%3];x.fillRect(rnd(w),rnd(h),rnd(4,1),rnd(110,30))}},'#500400');
    for(const[x,z,r,h]of[[-2.3,-.6,1.7,7.2],[2.3,-.7,1.8,7.8],[-3.9,-.2,1.4,5.0],[3.9,-.2,1.5,4.6],[0,-2.0,2.1,7.0],[-1.7,.7,.9,3.2],[1.8,.8,.9,2.6]]){spire(M,x,z,r,h);if(h>4.5&&x)tree(M,1,x,h-1.2,z-.3,.42,h>7?6:0,h)}
    M.surf(12,4,(u,v)=>{const q=v*2-1,s=u*1.03,st=.30*Math.sin(Math.min(1,s)*12.5);return[q*(.80+.45*u)+.06*Math.sin(u*9),6.3*(1-s)+.04,-.25+1.75*s+st*.5-(q*q)*.22]},wt,(u,v)=>[v,u]);return M})();
  // 돌탑, 솟대, 장승, 등산객, 모내기하는 사람, 백로
  L.cairn=(()=>{const M=new Mesh(60);let y=0;for(let i=0;i<6;i++){const r=.52-.075*i;lump(M,sr(.05,-.05),y+r*.3,sr(.05,-.05),r,r*.42,r*.9,3,7);y+=r*.62}return M})();
  L.sot=(()=>{const M=new Mesh(20);M.box(0,1.6,0,.11,3.6,.11,wood);ball(M,0,3.55,0,.13,.12,.34,wood,5,7);tube(M,[[0,3.6,-.28],[0,3.85,-.42],[0,3.86,-.62]],.05,wood,5);return M})();
  L.post=['#b8382c','#2f7d5a'].map((c,k)=>{const M=new Mesh(10),T=ATLAS.tile(64,128,(x,w,h)=>{x.fillStyle='#8a5e38';x.fillRect(0,0,w,h);x.fillStyle=c;x.fillRect(0,0,w,h*.44);for(const s of[-1,1]){x.fillStyle='#fff6dc';x.beginPath();x.arc(w/2+s*7,h*.17,5.5,0,7);x.fill();x.fillStyle='#1a1014';x.beginPath();x.arc(w/2+s*7,h*.175,2.6,0,7);x.fill()}x.fillStyle='#1a1014';x.fillRect(w/2-10,h*.31,20,8);x.fillStyle='#fff6dc';for(let i=0;i<5;i++)x.fillRect(w/2-9+i*4,h*.31,3,4);x.fillStyle='#f4ead0';x.fillRect(w/2-6,h*.50,12,h*.42)},'#300000');M.surf(7,10,(u,v)=>{const a=(v-.5)*TAU,r=.34*(1-.08*u);return[Math.sin(a)*r,2.5*(1-u),Math.cos(a)*r]},T,(u,v)=>[v,u]);M.lathe(0,2.45,0,k?[[.02,.34],[.30,.22],[.36,0]]:[[.02,.42],[.20,.40],[.24,.12],[.54,.10],[.54,.02]],10,dark);return M});
  L.man=(()=>{const M=new Mesh(90),k=H('#e0b48a','#200000');M.lathe(0,0,0,[[.03,.98],[.17,.90],[.21,.55],[.16,.42],[.14,.0]],8,H('#e8e8e8','#200000'));ball(M,0,1.08,0,.12,.13,.12,k,5,7);M.lathe(0,1.12,0,[[.02,.14],[.12,.10],[.21,.02]],8,H('#d8d8d8','#200000'));return M})();
  const straw=ATLAS.tile(128,128,(x,w,h)=>{x.fillStyle='#8f7446';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.strokeStyle=['#6e5630','#a68a56','#bda06a','#5f4a28'][i&3];x.beginPath();const u=rnd(w),v=rnd(h);x.moveTo(u,v);x.lineTo(u+rnd(3,-3),v+rnd(26,10));x.stroke()}x.strokeStyle='#6a4c24';x.lineWidth=1.6;for(let i=1;i<5;i++){x.beginPath();x.moveTo(0,h*i/5);x.lineTo(w,h*i/5);x.stroke()}},'#200000'),
    clay=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#d9c49a';x.fillRect(0,0,w,h);for(let i=0;i<160;i++){x.fillStyle=i&1?'#c4ab7e':'#e6d6b2';x.fillRect(rnd(w),rnd(h),rnd(9,2),2)}x.fillStyle='#5a3a22';for(const u of[0,.24,.5,.76,.965])x.fillRect(w*u,0,w*.035,h);x.fillRect(0,0,w,h*.08);x.fillStyle='#f0e6cc';x.fillRect(w*.30,h*.2,w*.17,h*.8);x.fillRect(w*.56,h*.25,w*.17,h*.45);x.strokeStyle='#5a3a22';x.lineWidth=2;for(let i=0;i<4;i++){x.strokeRect(w*(.30+i*.0425),h*.2,w*.0425,h*.8);x.strokeRect(w*(.56+i*.0425),h*.25,w*.0425,h*.45)}},'#280000'),
    dirt=H('#a08458','#200000'),stone=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#5e564c';x.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<5;i++){x.fillStyle=['#8d8474','#7a7264','#a09684'][(i*3+j)%3];x.beginPath();x.ellipse((i+.5+(j&1)*.4)*w/5,(j+.5)*h/4,w/11,h/9.5,0,0,7);x.fill()}},'#300000'),jar=H('#5a2c1a','#b00000');
  L.planter=(()=>{const M=new Mesh(60),w=H('#f0ebdc','#200000'),k=H('#e0b48a','#200000');M.surf(7,8,(u,v)=>{const p=u*3.14159,q=v*6.283;return[Math.sin(p)*Math.sin(q)*.17,.46+Math.cos(p)*.16-.10*Math.cos(q)*Math.sin(p),Math.sin(p)*Math.cos(q)*.30]},w);for(const s of[-1,1]){M.box(s*.09,.18,.16,.10,.5,.11,w);M.box(s*.17,.26,-.30,.07,.36,.07,k)}M.lathe(0,.46,-.36,[[.27,-.02],[.15,.10],[.02,.20]],10,straw);return M})();
  L.heron=(()=>{const M=new Mesh(16),w=H('#eeece2','#300600'),k=H('#4a5058','#300000');M.surf(8,8,(u,v)=>{const a=u*3.14159,b=v*6.283;return[Math.sin(a)*Math.sin(b)*.15,Math.sin(a)*Math.cos(b)*.13,-Math.cos(a)*.62]},w);M.box(0,.02,-.85,.07,.07,.5,w);M.box(0,.0,-1.18,.04,.04,.28,gold);M.box(0,0,.95,.05,.04,.75,k);for(const s of[-1,1])M.plate([[0,-.25],[s*.75,-.42],[s*1.55,-.05],[s*1.2,.12],[s*.6,.22],[0,.25]],(x)=>Math.abs(x)*.42,.03,w,k);return M})();
  // 초가집, 물방앗간(바퀴는 보스와 같은 모형을 작게 써서 돌린다), 정자
  const roofM=(M,x,y,z,a,b,h,tl)=>M.surf(9,26,(w,v)=>{const u=.03+w*.97,t=v*TAU,e=.62,X=Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**e*a*u,Z=Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**e*b*u;return[x+X,y+h*(1-u**2.6)-(u>.95?.10:0)+.05*Math.sin(t*13)*u,z+Z]},tl,(u,v)=>[v*4%1,u]);
  L.house=(()=>{const M=new Mesh(14);M.box(0,-.75,.35,5.2,1.7,3.9,dirt);M.box(0,.14,-.3,3.2,.18,1.75,stone);M.box(0,.68,-.35,2.8,1.0,1.35,clay);roofM(M,0,1.08,-.35,1.95,1.22,.72,straw);M.box(1.75,.5,1.15,1.1,.72,1.0,clay);roofM(M,1.75,.80,1.15,.92,.84,.45,straw);
    for(const[x,z,w,d]of[[0,-1.5,5.2,.22],[-2.5,.35,.22,3.8],[2.5,.35,.22,3.8],[-1.6,2.2,2,.22],[1.6,2.2,2,.22]])M.box(x,.28,z,w,.42,d,stone);for(const[x,z,r]of[[-2,-.9,.19],[-2,-.45,.16],[-1.98,-.05,.20],[-1.65,-1.1,.15]])M.lathe(x,.09,z,[[r*.7,0],[r*1.15,r*.9],[r*.8,r*1.9],[r*.95,r*2],[.02,r*2.2]],9,jar);M.box(-1.55,1.35,-.95,.22,.9,.22,stone);return M})();
  L.mill=(()=>{const M=new Mesh(5);M.box(0,-.6,0,3.0,1.6,2.6,stone);M.box(0,.75,0,2.5,1.3,2.0,clay);roofM(M,0,1.32,0,1.85,1.55,.95,straw);M.box(2.7,1.75,-1.5,.5,.10,3.2,wood);for(const z of[-2.8,-1.2])M.box(2.7,.6,z,.14,2.3,.14,wood);return M})();
  L.pav=(()=>{const M=new Mesh(5),T=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#2c3440';x.fillRect(0,0,w,h);for(let i=0;i<10;i++){x.fillStyle='#4a5666';x.fillRect(i*w/10,0,w/22,h)}x.fillStyle='#1d9a8c';x.fillRect(0,h*.92,w,h*.08)},'#600000'),rd=H('#a8342a','#300000');spire(M,0,0,2.6,4.2,0,-4.0);M.box(0,-.05,0,3.0,.3,3.0,stone);for(const a of[-1,1])for(const b of[-1,1])M.box(a*1.1,.85,b*1.1,.18,1.7,.18,rd);M.box(0,.32,0,2.6,.10,2.6,wood);
    M.surf(8,32,(u,v)=>{const a=v*TAU,c=Math.sin(a),e=Math.cos(a),k=1/Math.max(Math.abs(c),Math.abs(e)),co=(k-1)/.414,r=u*2.1;return[c*k*r,1.6+1.35*(1-u)**1.9+co*co*.46*u**3,e*k*r]},T,(u,v)=>[(v*4)%1,u]);M.lathe(0,2.9,0,[[.0,.4],[.16,.2],[.07,0]],8,gold);return M})();
  L.step=new Mesh(40).box(0,0,0,1,.5,1.3,stone);
  // 선바위 : 물 한가운데 솟은 바위 기둥
  L.pil=(()=>{const M=new Mesh(32);spire(M,0,0,1.75,13.0,.2);spire(M,1.5,.7,1.05,6.2,.3);spire(M,-1.4,.5,.95,4.6,-.3);for(const[x,y,z,s,r]of[[.2,11.9,0,.5,1],[1.8,5.3,.7,.34,2]]){M.box(x,y+.9*s+.2,z,.2*s+.04,2.6*s,.2*s+.04,wood);tree(M,1,x,y,z,s,6,r)}return M})();
  /* 출렁다리 : 골짜기 양쪽 산에 걸린 큰 다리. 제비호가 밑으로 빠져나간다. 다리판의 높이는 DK(x) */
  L.DK=x=>8.6+3.6*(x/40)**2;const CB=x=>10.6+13*(x/36)**2;
  L.brg=(()=>{const M=new Mesh(2),r=H('#b23a2c','#500000'),pl=H('#b9a684','#200000'),st=H('#c9ced4','#900000'),dk=H('#8d3026','#400000');
    for(let i=0;i<64;i++){const x=-40+(i+.5)*1.25;M.box(x,L.DK(x),0,1.12,.14,2.5,pl);M.box(x,L.DK(x)-.16,0,.18,.22,2.7,dk)}
    for(const s of[-1,1]){const P=(f,n=16,X=40)=>[...Array(n+1)].map((_,i)=>{const x=-X+i*2*X/n;return[x,f(x),s*1.3]});tube(M,P(L.DK),.15,r,6);tube(M,P(x=>L.DK(x)+1.05),.09,st,5);tube(M,P(CB,18,36),.20,r,6);
      for(let i=0;i<29;i++){const x=-35+i*2.5;M.box(x,(CB(x)+L.DK(x))/2,s*1.3,.07,CB(x)-L.DK(x),.07,st)}for(let i=0;i<65;i++){const x=-40+i*1.25;M.box(x,L.DK(x)+.55,s*1.3,.06,1.0,.06,st)}
      for(const e of[-1,1]){M.box(e*36,10,s*2.1,1.1,30,1.0,r);tube(M,[[e*36,23.6,s*1.3],[e*52,13,s*1.3]],.20,r,6)}}
    for(const e of[-1,1]){M.box(e*36,23.8,0,1.3,1.1,5.4,r);M.box(e*36,17,0,1.0,.8,4.2,r);M.box(e*36,8.8,0,2.6,1.4,5.2,stone)}return M})();
  // 흩날리는 꽃잎
  L.fly=new Mesh(60).plate([[0,-.6],[.3,-.2],[.26,.3],[0,.55],[-.26,.3],[-.3,-.2]],x=>.4*x*x,.02,H('#d9dccb','#200000'));

  /* ---------- 조각마다 정해진 자리와 숲 ---------- */
  const yard=t=>t==4?[[-13.6,30,3.6],[-15.4,39,3.6],[-12.6,48,3.6],[-9.9,22,3.4]]:[];
  L.obj=[...Array(5)].map((_,t)=>{const O=[],put=(m,x,s,sc,ry=0,e={})=>O.push({m,x,s0:s,y:SEA+GY+high(t,x,s)+(e.dy||0),s:sc,ry,...e});
    for(const[x,s,r,k,ry]of L.rocks[t])put(L.rock[k],x,s,r,ry,{dy:-.12*r});
    if(t==1||t==3){const s=t==1?30:50,sg=t==1?1:-1,x=bank(t,s,sg,4.4);put(L.fall,x,s,1.55,-sg*.55,{dy:-1.6,fx:t,clr:7})}
    if(t==2)put(L.pav,-15.2,40,1.25,.3,{dy:3.6,clr:3});
    if(t==0)for(let i=0;i<5;i++){const x=river(t,30)+(i-2)*1.45;O.push({m:L.step,x,s0:30,y:SEA+GY,s:.9,ry:0})}
    if(t==4){yard(4).slice(0,3).forEach(([x,z],i)=>put(L.house,x,z,1.12,[1.35,1.75,1.2][i],{sm:1}));put(L.mill,-9.9,22,1.15,0,{mw:1});}
    for(let i=0;i<(t==4?3:6);i++){const s=sr(76,4),g=t==4?1:sr()<.5?-1:1,x=g*sr(29,15.5),k=sr(1.35,.8);if(t==4&&s>10&&s<70)continue;if(O.some(o=>o.clr&&Math.hypot(o.x-x,o.s0-s)<o.clr+3))continue;put(L.crag[i&1],x,s,k,sr(6.28),{dy:-1.2,clr:2.6*k})}
    if(t!=4){const s=t==1?62:14,x=path(t,s);for(const k of[0,1])put(L.post[k],x+(k?1.25:-1.25),s,1.15,0);put(L.sot,x+2.2,s-1.2,1.1,.4);put(L.sot,x-2.1,s-1.6,1,-.5)}
    for(let i=0;i<4;i++){const q=sr(74,6),g=sr()<.6?-1:1,x=bank(t,q,g,sr(2.1,1.0));if(Math.abs(x-path(t,q))>1)put(L.cairn,x,q,sr(1.25,.8),sr(6))}
    if(t==4)for(const k of[0,1,2,3])for(let i=0;i<6;i++){if((k*5+i)%3==1)continue;const s=L.PZ[0]+k*11+1.6+i*1.5;put(L.planter,L.PX[0]+4.8*(k*2%3)+2.4+sr(.3,-.3),s,1.25,-1.57,{dy:-.05,bw:i})}return O});
  // 땅과 나무, 폭포 바위의 꼭대기. 제비와 적이 이보다 낮게 날지 않게 한다
  L.top=(t,x,s)=>{const d=dist(t,x,s),f=t==4&&x>0&&s>12&&s<68&&x<L.PX[1]+1.6;let h=high(t,x,s)+(d>4.2&&!f?4.2*ease((d-4.2)/1.6):0);for(const o of L.obj[t])if(o.m==L.fall)h=Math.max(h,10.8*ease((8-Math.hypot(o.x-x,o.s0-s))/2.6));return h};
  const free=(t,x,s,r)=>dist(t,x,s)>r&&Math.abs(x-path(t,s))>r+.4&&!L.obj[t].some(o=>o.clr&&Math.hypot(o.x-x,o.s0-s)<o.clr)&&!yard(t).some(o=>Math.hypot(o[0]-x,o[1]-s)<o[2])&&!(t==4&&x>0&&s>12&&s<68&&x<L.PX[1]+1.6);
  L.wood=[0,1,2,3].map(far=>[...Array(5)].map((_,t)=>{sd=1000+t*37;const M=new Mesh(4);M.ns=far<3;M.so=far>2;M.cu=1;const W=[];for(const g of[-1,1])for(let d=5.2;d<55;d+=d<20?3.05:3.6)for(let s=1.2;s<79;s+=3.15){const q=clamp(s+sr(1.0,-1.0),.6,79.4),x=bank(t,q,g,d+sr(1.0,-1.0)),k=sr(),z=sr(1.18,.80),ry=sr(6.28),n=Math.sin(x*.21+t)+Math.sin(q*.15+x*.09+t*2)+sr(1.4,-1.4);if(!free(t,x,q,1.6)||k<.05)continue;const kd=n>1.9?6:n<-2.2&&d<30?5:n<-1.0?3:n<-.2?1:n<.6?0:n<1.2?2:4;W.push([x,GY+high(t,x,q)-.35,q,z*(d>30?1.15:1),kd,ry])}W.sort((a,b)=>b[2]-a[2]);for(const w of W)tree(M,far,...w);return M}));
  Object.assign(L,{tree,stamp,LF,C0,CM,C1,H,lump,stone,dirt,jar,straw,clay,planter:L.planter});return L})();
let LD=VALE; // 지금 스테이지의 풍경. scenery(1)이 고른다

/* ---------- 풍경 ---------- */
let lands=[],farm=[],valT=-1,flock=200;
const groundY=(x,z)=>{const o=lands.find(o=>z>=o.z&&z<o.z+80);return o?SEA+LD.GY+LD.top(o.t,clamp(x,-24,24),z-o.z):SEA};
const HIKE=[[.75,.08,.10],[.08,.22,.62],[.70,.45,.05],[.42,.10,.45],[.10,.45,.35]],FARZ=-400;
function addVale(z){const L=LD,t=valT=L.pick?L.pick(z):(valT+1+Math.random()*3|0)%5,o={t,x:0,y:0,z};lands.push(o);for(const q of L.obj[t])farm.push({...q,x:q.x,z:z+q.s0});
  if(L==VALE&&t!=4)for(let i=0;i<3;i++){const s=rnd(80),v=rnd(.014,.008)*(i&1?-1:1);farm.push({m:L.man,x:L.path(t,s),y:SEA+L.GY+L.high(t,L.path(t,s),s),z:z+s,s:1.1,ry:v<0?0:3.14,c:HIKE[Math.random()*5|0],wv:v,wz:s,wo:o,off:rnd(.3,-.3)})}}
// 출렁다리를 z 자리에 건다. BRY만큼 낮추어 위로도 아래로도 지날 수 있다. 다리 위에는 손을 흔드는 사람들이 있다
const BRY=-13;
function addBridge(z){const L=VALE,b={m:L.brg,x:0,y:BRY,z,s:1,ry:0,far:1,ob:1};farm.push(b);for(let i=0;i<9;i++){const x=rnd(12,-12);farm.push({m:L.man,x,y:BRY+L.DK(x)+.07,z:z+rnd(.8,-.6),s:1.15,ry:0,c:HIKE[i%5],hop:rnd(6),far:1,ob:1})}return b}
function scenery(init){E.scroll+=scr();E.isl=[];if(init){LD=G&&state!='title'&&ST().L||VALE;GFX.land=LD.prog||'vale';LD.n=0}const L=LD,v=scr();if(init){L.finish();lands=[];farm=[];valT=Math.random()*5|0;let z=30;while(z>FARZ){z-=80;addVale(z)}if(!L.bare)for(let i=0;i<26;i++)petal(1)}
  else{for(const o of lands)o.z+=v;for(const o of farm){o.z+=v;if(o.up)o.up(o);if(o.wv){o.wz=clamp(o.wz+o.wv,0,79.9);const x=L.path(o.wo.t,o.wz)+o.off;o.x=x;o.z=o.wo.z+o.wz;o.y=SEA+L.GY+L.high(o.wo.t,x,o.wz)}else if(o.lf){o.t++;o.y-=.016;o.x+=.018+.040*Math.sin(o.t*.045+o.h);if(o.y<SEA+1.2)o.dead=1}else if(o.vx){o.x+=o.vx;o.z-=v*.55}}}
  lands=lands.filter(o=>o.z<26);farm=farm.filter(o=>o.z<(o.far?60:30)&&!o.dead&&Math.abs(o.x)<75);for(let m;(m=Math.min(...lands.map(o=>o.z)))>FARZ;)addVale(m-80);
  if(L.bare)return;
  if(time%7==0)petal();
  // 골짜기를 가로지르는 백로
  if(--flock<0){flock=rnd(620,380)|0;const s=Math.random()<.5?-1:1,z=rnd(-34,-78),n=rnd(6,3)|0;for(let i=0;i<n;i++)farm.push({m:L.heron,x:-s*(30+(i+1>>1)*2.3),y:6.5-(i&1)*.3,z:z+(i&1?-1:1)*(i+1>>1)*2.1,vx:s*rnd(.092,.084),s:1.35,ry:-s*1.35,wing:i*.9+.01})}
  for(const o of farm)if(o.sm&&time%16==0&&o.z>-120&&o.z<4&&parts.length<900)part({k:3,x:o.x+1.2,y:o.y+2.6,z:o.z,vy:.028,vx:.012,vz:v,dr:1,s:.34,ds:.012,life:130,r:.62,g:.64,b:.68,a:.30,rot:rnd(6),vr:.006,sd:rnd(30)|0})}
function petal(any){farm.push({m:VALE.fly,x:rnd(22,-24),y:rnd(-4,-13),z:any?rnd(0,-70):rnd(-55,-85),s:rnd(.22,.13),ry:rnd(6),lf:1,t:0,h:rnd(9)})}
// 제비를 지나쳐 카메라로 다가오는 것은 비쳐서 앞을 가리지 않는다
const past=(z,n=5)=>clamp(1-(z-.6)/n,0,1);
function drawVale(t){const L=LD,T=M4.trs,y=SEA+L.GY,ez=GFX.eye[2],ar=farm.find(o=>o.arch);GFX.arch=ar?[ar.z+1.7,1,0,0]:null;L.over?.(t);for(const o of lands){if(o.z>ez-6)continue;GFX.tiles.push([L.tiles[o.t],L.K?L.K(o.t):o.t==4?1:0,y,o.z,G&&state!='title'?G.ru||0:0]);const e=o.z+80,m=T(0,SEA,o.z);GFX.put(L.wood[e>-12&&GFX.q?0:e>-105?1:2][o.t],m);if(e>-70)GFX.put(L.wood[3][o.t],m)}
  for(const o of farm){const al=o.ob?past(o.z):1;if(al<=0||o.z>ez+(o.far?8:3)||o.z<-230&&!o.far)continue;const c=o.c||[1,1,1];if(!o.far){const p=GFX.project(o.x,o.y+1,o.z),m=.20+.05*o.s;if(o.z<ez-6&&(p[0]<-m||p[0]>1+m||p[1]<-m*1.3||p[1]>1.4))continue}
    if(o.dr){o.dr(o,t,al);continue}
    if(o.lf){GFX.put(o.m,T(o.x,o.y,o.z,o.s,o.ry+o.t*.02,Math.sin(o.t*.06+o.h)*.9,Math.cos(o.t*.05+o.h)*.9));continue}
    if(o.wing){GFX.put(o.m,T(o.x,o.y,o.z,o.s,o.ry,0,0,o.s*(.25+.95*Math.sin(t*.11+o.wing))),0,0,.8,.82,.86);continue}
    GFX.al=al;GFX.put(o.m,T(o.x,o.y+(o.hop!=null?Math.abs(Math.sin(t*.12+o.hop))*.28:0),o.z,o.s,o.ry,o.bw!=null?.16*Math.max(0,Math.sin(t*.05+o.bw)):0,o.bob?.05*Math.sin(t*.05+o.bob):0),0,0,...c);GFX.al=1;
    if(o.mw)GFX.put(WHL,T(o.x+3.0,o.y+1.0,o.z+.2,.42,1.5708,0,-t*.022));
    if(o.fx!=null&&o.z>-140){const C=Math.cos(o.ry),S=Math.sin(o.ry),P=(a,b,d)=>[o.x+(a*C+d*S)*o.s,o.y+b*o.s,o.z+(-a*S+d*C)*o.s];for(let i=0;i<4;i++){const u=(t*.012+i/4+o.fx*.3)%1,a=(i-1.5)*.36,q=k=>{const s=clamp(u*1.2-.2+k*.32,0,1);return P(a,6.4*(1-s)+.12,-.10+1.75*s)};GFX.ribbon([q(0),q(.5),q(1)],k=>.24,k=>[.62,.72,.78,.70*Math.sin(k*3.14)*Math.sin(u*3.14)])}
      for(let i=0;i<6;i++){const u=(t*.010+i*.167+o.fx)%1,p=P((i-2.5)*.45,.25+u*1.3,1.9+u*.6);GFX.sp(0,p[0],p[1],p[2],(.7+u*1.3)*o.s,.52,.60,.64,.40*(1-u),3,i,1,i*3+u*.7)}}}
  // 골짜기로 비껴드는 햇살
  const a=1,d=E.ldir;for(let i=0;i<3;i++){const z=-14-((i*.33+1-(E.scroll*.006)%1)%1)*62,x=(i&1?7:-8)+i*2,w=.5+.5*Math.sin(t*.008+i*2),k=9/d[1];GFX.ribbon([[x+d[0]*k,-4,z+d[2]*k],[x,-15,z]],()=>2+.5*i%2,q=>[.030*a*w*Math.sin(q*3.14),.028*a*w*Math.sin(q*3.14),.016*a*w*Math.sin(q*3.14),-1])}}
