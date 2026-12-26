'use strict';
/* 4스테이지 「등대 바다」 의 적과 보스 : 날치 떼, 해파리, 오징어, 불가사리, 복어. 중간 보스 집어등 문어, 보스 등대를 삼킨 이무기와 그 두 번째 모습인 용. 모두 +z(제비 쪽)를 본다 */
const eyeT=(o={})=>ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle=o.w||'#ffffff';x.fillRect(0,0,w,h)},o.m||'#a00800');
// 두 눈 : 흰자, 눈동자, 반짝임, 눈썹
const eyes4=(M,X,Y,Z,r,o={})=>{const W=FC(o.w||'#fff8e8',o.wm||'#a01000'),K=FC(o.k||'#0c0a12','#e00000'),B=FC(o.b||'#1a1420','#600000');for(const s of[-1,1]){ball(M,s*X,Y,Z,r,r*1.08,r*.7,W,7,10);if(o.i)ball(M,s*X*.97,Y-.02*r,Z+r*.36,r*.70,r*.74,r*.44,FC(o.i,o.im||'#c02800'),6,10);ball(M,s*X*.94,Y-.05*r,Z+r*.50,r*.44*(o.slit||1),r*.50,r*.36,K,6,8);ball(M,s*X*.94+.14*r,Y+.24*r,Z+r*.84,r*.13,r*.14,r*.08,white,4,5);if(o.brow!==0)tube(M,[[s*(X-r*1.0),Y+r*.62,Z+r*.62],[s*X,Y+r*1.12,Z+r*.60],[s*(X+r*1.1),Y+r*1.42,Z+r*.30]],r*.20,B,6)}};
// 날치 : 은빛 배와 짙푸른 등, 비치는 큰 가슴지느러미
const FLYF=(()=>{const M=new Mesh(40),T=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c3f8a');g.addColorStop(.38,'#2f74c8');g.addColorStop(.52,'#a8e0f4');g.addColorStop(1,'#f6fcff');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.25;for(let i=0;i<60;i++){x.fillStyle=i&1?'#fff':'#0a2a60';x.fillRect(rnd(w),rnd(h),4,1.4)}},'#c81800'),F=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#2a62b8');g.addColorStop(.5,'#58b8f0');g.addColorStop(1,'#d8f6ff');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#123a7c';x.lineWidth=2;for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,h*.5);x.lineTo(w,i*h/7);x.stroke()}},'#703000'),d=FC('#2f74c8','#a01000');
  M.surf(14,12,(u,v)=>{const a=v*6.28318,r=.34*Math.sin(clamp(u*.93+.05,0,1)*3.1416)**.7+.02;return[Math.sin(a)*r*.82,Math.cos(a)*r,1.15-u*2.5]},T,(u,v)=>[u,1-Math.abs(v*2-1)]);eyes4(M,.27,.10,.74,.17,{brow:1});ball(M,0,-.09,1.10,.12,.05,.08,FC('#7a2c3a','#600000'),4,6);
  for(const s of[-1,1]){M.face([[s*.22,.06,.45],[s*1.25,.52,.28],[s*2.15,.62,-.35],[s*1.95,.46,-.80],[s*1.20,.26,-.62],[s*.24,.0,-.28]],F,[[0,.4],[.5,0],[1,.1],[1,.5],[.6,.8],[0,.7]]);M.face([[s*.18,-.08,-.45],[s*.85,.05,-.80],[s*.75,-.02,-1.10],[s*.12,-.08,-.85]],F,[[0,0],[1,0],[1,1],[0,1]]);M.face([[0,.02,-1.25],[s*.10,.62,-1.95],[s*.05,.55,-2.05],[0,.05,-1.55]],d);M.face([[0,-.02,-1.25],[s*.08,-.85,-2.15],[s*.04,-.75,-2.25],[0,-.05,-1.55]],d)}M.face([[0,.28,-.35],[0,.62,-.85],[0,.22,-1.0]],d);return M})();
// 해파리 : 등불처럼 빛나는 갓. 얼굴이 비친다
const JELL=(()=>{const M=new Mesh(16),T=ATLAS.tile(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff0ff');g.addColorStop(.3,'#ff9ae0');g.addColorStop(.75,'#c040d8');g.addColorStop(1,'#ffd0f4');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.strokeStyle='#ffe4ff88';x.lineWidth=2.4;x.beginPath();x.moveTo((i+.5)*w/16,0);x.lineTo((i+.5)*w/16,h);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc((i+.5)*w/16,h*.90,3.2,0,7);x.fill()}for(let i=0;i<4;i++){x.strokeStyle='#ffffffaa';x.lineWidth=4;x.beginPath();x.ellipse((i+.5)*w/4,h*.20,14,9,0,0,7);x.stroke()}},'#a05000'),A=ATLAS.tile(32,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffc8f4');g.addColorStop(1,'#8a3ad8');x.fillStyle=g;x.fillRect(0,0,w,h)},'#604800');
  M.surf(12,32,(u,v)=>{const p=u*1.72,a=v*6.28318,f=1+(u>.8?(u-.8)*.55*Math.cos(a*8):0);return[Math.sin(p)*Math.sin(a)*1.15*f,Math.cos(p)*1.02-.05,Math.sin(p)*Math.cos(a)*1.15*f]},T,(u,v)=>[(v+.125)%1.0001,u]);M.lathe(0,-.18,0,[[1.05,0],[.55,.22],[0,.26]],20,FC('#7a2aa8','#604000'));eyes4(M,.36,.22,.98,.20,{brow:1,b:'#5a1478'});ball(M,0,-.06,1.10,.10,.06,.05,FC('#5a1478','#600000'),4,6);
  for(let i=0;i<4;i++){const a=i*1.5708+.6;M.surf(10,2,(u,v)=>{const w=(.30-.22*u)*(v-.5)*2,q=a+u*1.6;return[Math.cos(a)*.28+Math.cos(q)*w+.10*Math.sin(u*9+i),-.15-u*1.9,Math.sin(a)*.28+Math.sin(q)*w+.10*Math.cos(u*8+i)]},A,(u,v)=>[v,u])}return M})();
const drawJell=(x,y,z,s,t,k=0,em=.1,fl=0)=>{const p=Math.sin(t*.07+k),q=1+.09*p;GFX.put(JELL,T3(x,y,z,s*(1+.07*p),.12*Math.sin(t*.02+k),.06,.08*Math.sin(t*.03+k),s/q),fl,em);for(let i=0;i<8;i++){const a=i*.785+.2,X=x+Math.cos(a)*s*.98,Z=z+Math.sin(a)*s*.98;GFX.ribbon([...Array(8)].map((_,j)=>[X+Math.sin(t*.05+j*.9+i+k)*.10*j*s*.6,y-.25*s-j*.40*s,Z]),q=>.05*s*(1-.6*q),q=>[1.1*(1-q)+.35,.40*(1-q)+.2,1.25,.85*(1-q)+.1])}GFX.sp(1,x,y+.1*s,z,2.5*s,.42,.12,.50,.75+.25*p,0)};
// 오징어 : 삼각 지느러미를 세우고, 다리로 물을 뿜어 솟구친다
const SQID=(()=>{const M=new Mesh(16),T=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a2a24');g.addColorStop(.55,'#d0603c');g.addColorStop(1,'#f4c49c');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<190;i++){x.fillStyle=['#6a141488','#ffe8d088','#4a0c1088'][i%3];x.beginPath();x.arc(rnd(w),rnd(h),rnd(2.6,1),0,7);x.fill()}},(x,w,h)=>{x.fillStyle='#c01000';x.fillRect(0,0,w,h);x.fillStyle='#c06000';for(let i=0;i<26;i++){x.beginPath();x.arc((i*37%97)/97*w,(i*53%89)/89*h,2.6,0,7);x.fill()}}),L=FC('#eda67c','#b01000'),S=FC('#fff0e4','#a02000');
  M.lathe(0,.35,0,[[.50,0],[.62,.35],[.60,.95],[.42,1.65],[.16,2.2],[0,2.42]],18,(u,v)=>T(v,1-u));for(const s of[-1,1])M.face([[s*.10,2.70,0],[s*1.15,1.95,-.05],[s*1.05,1.62,-.05],[s*.36,1.35,0]],T,[[.5,0],[1,.3],[1,.45],[.5,.5]]);M.lathe(0,.28,0,[[.54,0],[.64,.06],[.64,.14],[.50,.18]],18,S);ball(M,0,.0,0,.52,.46,.48,T,8,12);eyes4(M,.36,.06,.30,.25,{i:'#ffd040',b:'#7a1030'});
  for(let i=0;i<8;i++){const a=i*.785+.39,c=Math.sin(a),s=Math.cos(a);tube(M,[[c*.28,-.30,s*.26],[c*.50,-.80,s*.44],[c*.56,-1.30,s*.50],[c*.42+.10*Math.sin(i*2),-1.75,s*.36],[c*.60,-2.0,s*.50]],u=>.13*(1-.75*u)+.01,L,6)}for(const s of[-1,1]){tube(M,[[s*.34,-.25,.24],[s*.95,-.80,.46],[s*1.10,-1.50,.60],[s*.86,-2.10,.62]],.07,L,6);ball(M,s*.84,-2.22,.62,.17,.34,.09,L,6,8);for(let j=0;j<3;j++)ball(M,s*.84,-2.05-j*.15,.71,.05,.05,.03,S,4,5)}return M})();
// 불가사리 : 표창처럼 돌며 휘어 온다
const STRF=(()=>{const M=new Mesh(20),T=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,4,w/2,h/2,w*.62);g.addColorStop(0,'#ffc860');g.addColorStop(.5,'#ff7a28');g.addColorStop(1,'#d8322a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<5;i++)for(let j=1;j<7;j++)for(const e of j<4?[-1,0,1]:[0]){const a=i*1.2566+e*.20/j*1.5,r=j*w*.072;x.fillStyle='#fff0c8';x.beginPath();x.arc(w/2+Math.sin(a)*r,h/2-Math.cos(a)*r,3.3-j*.25,0,7);x.fill()}},'#901a00'),R=a=>{const k=Math.abs(((a/1.25664)%1+1)%1-.5)*2;return .52+.95*k**2.2};
  for(const s of[1,-1])M.surf(7,60,(u,v)=>{const a=v*6.28318,r=R(a)*u;return[Math.sin(a)*r,Math.cos(a)*r,s*(.34*Math.sqrt(Math.max(0,1-u**2.4))*(1-.35*u))]},s>0?T:FC('#f0d8b0','#300600'),(u,v,p)=>[.5+p[0]/3,.5-p[1]/3]);eyes4(M,.22,.08,.30,.17,{b:'#7a1c10'});tube(M,[[-.16,-.20,.36],[0,-.27,.37],[.16,-.20,.36]],.035,FC('#5a1008','#600000'),5);return M})();
// 복어 : 쏘면 풍선처럼 부풀고, 터지면서 가시를 날린다
const PUFR=(()=>{const M=new Mesh(16),T=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a5a2a');g.addColorStop(.36,'#c8a838');g.addColorStop(.52,'#fff2c8');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<46;i++){x.fillStyle='#2c351a';x.beginPath();x.ellipse(rnd(w),rnd(h*.34),rnd(6,3),rnd(4,2),0,0,7);x.fill()}},'#901000'),sp=FC('#fff4d8','#a01000'),f=ATLAS.tile(32,32,(x,w,h)=>{x.fillStyle='#ffb038';x.fillRect(0,0,w,h);x.fillStyle='#c86a18';for(let i=0;i<5;i++)x.fillRect(i*7,0,2,h)},'#602000');
  ball(M,0,0,0,1.08,1.0,1.02,T,14,20);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,r=Math.sqrt(1-y*y),a=i*2.39996,n=[Math.sin(a)*r,y,Math.cos(a)*r];if(n[2]>.62&&Math.abs(n[0])<.72&&n[1]>-.45&&n[1]<.62)continue;tube(M,[n.map(q=>q*.98),n.map(q=>q*1.36)],u=>.075*(1-u)+.004,sp,5)}eyes4(M,.44,.28,.76,.27,{i:'#40c8c0',b:'#2c351a'});
  M.surf(8,12,(u,v)=>{const a=u*6.28318,b=v*6.28318;return[Math.sin(a)*(.17+.07*Math.cos(b)),-.14+Math.cos(a)*(.12+.07*Math.cos(b)),1.03+.07*Math.sin(b)]},FC('#ff8a78','#900800'));ball(M,0,-.14,1.02,.13,.09,.05,FC('#4a1018','#600000'),5,7);M.box(0,-.09,1.07,.14,.07,.04,white);for(const s of[-1,1]){M.face([[s*.98,.18,.20],[s*1.75,.48,-.05],[s*1.85,.0,-.12],[s*1.65,-.40,-.05],[s*.98,-.22,.20]],f)}M.face([[0,.95,-.3],[0,1.45,-.8],[0,.85,-.95]],f);M.face([[0,.2,-1.0],[0,.6,-1.7],[0,-.5,-1.7],[0,-.2,-1.0]],f);return M})();
/* ---------- 마디를 이은 긴 몸 ---------- */
// f(k) 자리, r(k) 굵기, face(k) 마디의 +z가 볼 방향. 마디 모형은 높이 1(-.5~.5), 반지름 1
const segs=(m,f,n,r,face,fl=0,em=0,c=[1,1,1],ov=1.32)=>{let p=f(0);for(let i=0;i<n;i++){const k=(i+1)/n,q=f(k),d=sub3(q,p),l=Math.hypot(...d)||1e-4,Y=mul(d,1/l),F=face((i+.5)/n,p),X=norm3(cross3(Y,F)),Z=cross3(X,Y),R=r((i+.5)/n),h=l*ov;GFX.put(m,[X[0]*R,X[1]*R,X[2]*R,0,Y[0]*h,Y[1]*h,Y[2]*h,0,Z[0]*R,Z[1]*R,Z[2]*R,0,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,1],fl,em,...c);p=q}};
/* ---------- 집어등 문어 ---------- */
const OCTH=(()=>{const M=new Mesh(3),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a1830');g.addColorStop(.45,'#d8402c');g.addColorStop(.8,'#f07038');g.addColorStop(1,'#ffb070');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<150;i++){const X=rnd(w),Y=rnd(h*.8),r=rnd(9,3);x.strokeStyle=i&1?'#5a0c2099':'#ffb05a88';x.lineWidth=2;x.beginPath();x.arc(X,Y,r,0,7);x.stroke()}x.globalAlpha=.3;for(let i=0;i<500;i++){x.fillStyle=i&1?'#4a0818':'#ffd090';x.fillRect(rnd(w),rnd(h),2,2)}},'#b00a00'),sk=FC('#c03428','#b00800'),st=H4('#3a3f48','#a000a0'),bl=H4('#fff8d8','#00ff00');
  // 뒤로 처진 큰 머리
  M.surf(26,30,(u,v)=>{const p=.02+u*2.62,a=v*6.28318,y=Math.cos(p),r=Math.sin(p)**.82,b=y>0?1:1-.18*Math.min(1,-y);return[Math.sin(a)*r*3.05*b*(1+.03*Math.sin(a*6+u*9)),y*(y>0?4.3:2.6)+1.7+.10*Math.sin(a*5+u*7),Math.cos(a)*r*(2.75)*b-(y>0?1.5*y**1.6:0)]},T,(u,v)=>[(v*2)%1.0001,u]);
  // 눈두덩과 가로로 긴 눈동자
  const W=FC('#ffe27a','#d02000'),K=FC('#0a0810','#f00000');for(const s of[-1,1]){ball(M,s*1.42,.85,2.05,1.02,.98,.80,sk,10,14);ball(M,s*1.45,.88,2.36,.84,.80,.66,W,10,14);ball(M,s*1.40,.80,2.70,.56,.24,.40,K,8,12);ball(M,s*1.40+.30,1.10,3.00,.13,.13,.07,white,5,7);M.surf(7,14,(u,v)=>{const p=u*1.22,q=v*6.28318;return[s*1.45+Math.sin(p)*Math.sin(q)*.93,.88+Math.cos(p)*.92,2.32+Math.sin(p)*Math.cos(q)*.76]},sk);tube(M,[[s*.40,1.45,2.95],[s*1.35,1.98,2.92],[s*2.35,2.45,2.35]],.19,FC('#4a0c18','#900000'),7)}
  // 뾰족한 물대롱 입
  M.surf(8,16,(u,v)=>{const a=v*6.28318,r=mix(.95,.50,u)+(u>.8?.10:0);return[Math.sin(a)*r,-.72+Math.cos(a)*r*.86,2.0+u*1.35]},T,(u,v)=>[v,.7+u*.2]);M.surf(6,14,(u,v)=>{const a=v*6.28318,b=u*6.28318;return[Math.sin(a)*(.50+.14*Math.cos(b)),-.72+Math.cos(a)*(.44+.14*Math.cos(b)),3.35+.14*Math.sin(b)]},FC('#ffb078','#c00800'));ball(M,0,-.72,3.30,.42,.36,.10,FC('#2a0610','#600000'),6,10);
  // 머리에 둘러쓴 집어등 줄
  tube(M,[...Array(33)].map((_,i)=>{const a=i/32*6.28318;return[Math.sin(a)*3.02,3.35+.55*Math.cos(a)*-1,Math.cos(a)*2.72-.35]}),.09,st,6);for(let i=0;i<16;i++){const a=(i+.5)/16*6.28318,X=Math.sin(a)*3.16,Z=Math.cos(a)*2.86-.35,Y=3.35-.55*Math.cos(a);M.lathe(X,Y-.92,Z,[[0,0],[.26,.12],[.32,.36],[.20,.62],[.10,.78]],9,bl);M.lathe(X,Y-.22,Z,[[.13,0],[.13,.24]],7,st)}return M;function H4(c,m){return ATLAS.flat(c,m)}})();
const OCTA=(()=>{const M=new Mesh(220),T=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#d8402c';x.fillRect(0,0,w,h);for(let i=0;i<20;i++){x.strokeStyle=i&1?'#7a1428aa':'#ffa05a88';x.lineWidth=2;x.beginPath();x.arc(rnd(w),rnd(h),rnd(8,3),0,7);x.stroke()}},'#b00a00'),S=FC('#ffc8a0','#a01000'),D=FC('#d8705a','#700200');M.surf(2,12,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*(.98+.04*Math.sin(u*3.14)),u-.5,Math.cos(a)*.98*(Math.cos(a)>0?.86:1)]},T,(u,v)=>[v,u]);for(const s of[-1,1]){M.surf(3,9,(u,v)=>{const a=v*6.28318,r=.40*(1-.95*u**2.2)+.03*Math.sin(u*3.14),z=.70+.36*Math.sin(Math.min(1,u*1.15)*1.9);return[s*.42+Math.sin(a)*r*.95,s*.22+Math.cos(a)*r*.50,z]},S);ball(M,s*.42,s*.22,1.04,.13,.065,.05,D,4,6)}return M})();
// 먹물탄
const INKB=(()=>{const M=new Mesh(30),T=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6a48c8');g.addColorStop(.5,'#241448');g.addColorStop(1,'#0c0620');x.fillStyle=g;x.fillRect(0,0,w,h)},'#f01000');ball(M,0,0,0,.62,.62,.62,T,9,14);for(let i=0;i<6;i++){const a=i*2.4,b=i*.95-2.4;ball(M,Math.cos(a)*Math.cos(b)*.50,Math.sin(b)*.50,Math.sin(a)*Math.cos(b)*.50,.25,.25,.25,T,6,8)}return M})();
const drawOct=(x,y,z,s,ry,rx,rz,fl=0,em=0)=>{const m=T3(x,y,z,s,ry,rx,rz);GFX.put(OCTH,m,fl,.10+em);for(let i=0;i<16;i++){const a=(i+.5)/16*6.28318;if(Math.cos(a)<-.35)continue;const p=xf(m,[Math.sin(a)*3.3,2.85-.55*Math.cos(a),Math.cos(a)*3.0-.2]);GFX.sp(1,p[0],p[1],p[2],1.35*s,1.15,1.05,.62,.55+.2*Math.sin(time*.1+i),0)}};
const drawArm=(f,r0,n=15,fl=0,em=.10)=>segs(OCTA,f,n,k=>r0*(1-.86*k)+.04,()=>[0,.05,1],fl,em);
/* ---------- 이무기와 용 : 같은 틀에 색을 바꿔 빚는다. s 비늘 위에서 아래로, b 몸통의 등에서 배로, mn 갈기, f 등지느러미, horn이 있으면 사슴뿔을 단다 ---------- */
const IMUC={s:['#0c4a5c','#1a8a86','#58c8a0'],ln:'#06303c99',sk:'#1a8a86',dp:'#0c4050',gd:['#f0b840','#d020e0'],mn:['#ff6a30','#e02838','#7a1040'],ey:['#ffb020','#c05000'],b:['#0c4a5c','#167a80','#3ab098','#e8b848','#ffe08a'],k:['#0a3a4a66','#7af0d066'],f:['#1a8a86','#ff7040']};
const YONC={s:['#7a1a10','#e07c1c','#ffd860'],ln:'#5a180899',sk:'#eca22c',dp:'#7a1c0c',gd:['#fff4c8','#a050a0'],mn:['#ffb060','#ea2a1c','#5a0a1c'],ey:['#86f4ff','#40ff00'],b:['#7a160c','#cc4a1a','#f4a830','#ffe9a0','#fffbe0'],k:['#5a140a77','#ffe89a77'],f:['#c82018','#ffd84a'],horn:1};
const imuHead=C=>{const M=new Mesh(3),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,C.s[0]);g.addColorStop(.5,C.s[1]);g.addColorStop(1,C.s[2]);x.fillStyle=g;x.fillRect(0,0,w,h);for(let j=0;j<18;j++)for(let i=0;i<18;i++){const X=(i+(j&1)*.5)*w/18,Y=j*h/18;x.strokeStyle=C.ln;x.lineWidth=2;x.beginPath();x.arc(X,Y,w/34,0,3.14);x.stroke()}},'#c80800'),sk=FC(C.sk,'#c00800'),dp=FC(C.dp,'#a00400'),gd=FC(...C.gd),W=FC('#fff8e0','#b01400'),K=FC('#0a0810','#f00000'),mo=FC('#8a1420','#801000'),tg=FC('#e8404a','#a01800'),mn=ATLAS.tile(32,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);C.mn.forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#ffd07055';for(let i=0;i<5;i++)x.fillRect(i*7,0,2,h)},'#502800');
  // 머리통과 긴 콧등
  ball(M,0,.55,-.7,1.75,1.55,2.0,T,14,20);M.surf(16,18,(u,v)=>{const a=v*6.28318,z=.2+u*3.1,r=mix(1.45,1.12,ease(u))*(u>.86?Math.sqrt(Math.max(0,1-((u-.86)/.14)**2)):1),q=Math.cos(a);return[Math.sin(a)*r*1.08,.35+.10*u+(q>0?q*r*.72:q*r*.34),z]},T,(u,v)=>[u,Math.abs(v*2-1)]);
  // 콧방울과 콧구멍, 콧수염 자리
  for(const s of[-1,1]){ball(M,s*.62,.98,3.0,.52,.46,.50,sk,8,12);ball(M,s*.70,1.02,3.40,.20,.17,.12,K,5,8);tube(M,[[s*.95,.30,3.0],[s*1.32,.55,2.4],[s*1.38,.52,1.2],[s*1.55,.45,.2]],.17,gd,7)}ball(M,0,1.22,2.5,.34,.30,.95,gd,6,9);
  // 아래턱과 입안. 입을 크게 벌렸다
  M.surf(14,14,(u,v)=>{const a=(v-.5)*3.1416,z=-.3+u*3.05,r=mix(1.40,.86,u)*(u>.85?Math.sqrt(Math.max(0,1-((u-.85)/.15)**2)):1),y=-.62-1.15*u;return[Math.sin(a)*r,y-Math.cos(a)*r*.62,z]},T,(u,v)=>[u,.7+.3*Math.abs(v*2-1)]);M.surf(10,6,(u,v)=>{const z=-.3+u*2.9,r=mix(1.34,.80,u);return[(v*2-1)*r,-.60-1.15*u+.08,z]},mo);M.surf(10,6,(u,v)=>{const z=.3+u*2.7,r=mix(1.36,1.0,u);return[(v*2-1)*r,.20-.02*u,z]},mo);M.surf(10,4,(u,v)=>{const z=.2+u*2.75,r=.46*Math.sin(clamp(u*.8+.2,0,1)*3.14)**.5+.04;return[(v*2-1)*r,-.62-1.02*u+.42*Math.sin(u*2.6)*.6,z]},tg);
  // 이빨
  for(let i=0;i<7;i++){const q=(i-3)/3,X=q*1.0,Z=3.02-.55*q*q;M.lathe(X,-.16-(Math.abs(i-3)==2?.38:.0),Z,[[.0,0],[.13,.40+(Math.abs(i-3)==2?.38:0)]],6,W);if(i>0&&i<6)M.lathe(X*.82,-1.66,2.55-.45*q*q,[[.12,0],[0,.42+(Math.abs(i-3)==2?.30:0)]],6,W)}for(const s of[-1,1])for(let i=0;i<4;i++)M.lathe(s*(1.22+.05*i),-.12,2.1-i*.5,[[0,0],[.11,.32]],5,W);
  // 부리부리한 눈
  for(const s of[-1,1]){ball(M,s*1.02,1.42,.95,.72,.70,.62,dp,8,12);ball(M,s*1.06,1.46,1.18,.60,.58,.50,W,9,14);ball(M,s*1.03,1.42,1.46,.36,.38,.28,FC(...C.ey),7,12);ball(M,s*1.01,1.42,1.62,.16,.28,.17,K,6,10);ball(M,s*1.01+.16,1.62,1.74,.08,.08,.05,white,4,6);
    // 눈썹과 귀, 볼의 갈기
    for(let i=0;i<4;i++)tube(M,[[s*(.55+i*.28),2.02+.05*i,1.38-i*.10],[s*(.85+i*.36),2.50+.12*i,1.10-i*.18],[s*(1.25+i*.46),2.70+.10*i,.60-i*.30]],u=>.17*(1-u*.9),mn,6);tube(M,[[s*.75,1.9,-.3],[s*1.05,2.65,-.75],[s*.95,3.15,-1.35]],u=>.26*(1-.75*u),gd,7);M.face([[s*1.6,1.1,-.5],[s*2.7,1.95,-1.0],[s*2.45,1.1,-1.35],[s*1.6,.5,-1.0]],sk);
    for(let i=0;i<9;i++){const a=-1.15+i*.30,c=Math.cos(a),q=Math.sin(a),ln=2.3+.5*Math.sin(i*2.1);M.surf(6,2,(u,v)=>{const w=(v-.5)*.85*(1-u)**.7;return[s*(1.45+c*u*ln)-s*q*w,.45+q*u*ln+c*w+.25*Math.sin(u*3+i),-.75-u*1.4]},mn,(u,v)=>[v,u])}}
  for(let i=0;i<5;i++){const s=(i-2)*.32;M.surf(6,2,(u,v)=>{const w=(v-.5)*.7*(1-u)**.6;return[s+w+s*u*.6,1.9+1.3*Math.sin(u*1.8)+.05*i,-.6-u*2.4]},mn,(u,v)=>[v,u])}for(let i=0;i<5;i++){const s=(i-2)*.26;M.surf(5,2,(u,v)=>{const w=(v-.5)*.42*(1-u)**.6;return[s*(1+.8*u)+w,-2.05-1.3*u,2.0-.5*u]},mn,(u,v)=>[v,u])}// 사슴뿔 : 굵은 줄기에 가지가 셋
  if(C.horn){const iv=FC('#fff0c8','#803000');for(const s of[-1,1]){const A=[s*.62,1.85,-.55],B=[s*1.15,3.2,-1.35],D=[s*2.1,4.5,-1.75],E=[s*2.35,6.1,-1.25];tube(M,[A,B,D,E],u=>.30*(1-.78*u),iv,8);tube(M,[B,[s*1.35,3.9,-.65],[s*1.15,4.7,-.05]],u=>.19*(1-.8*u),iv,7);tube(M,[D,[s*3.0,4.95,-2.1],[s*3.6,5.9,-2.0]],u=>.17*(1-.8*u),iv,7);tube(M,[D,[s*1.75,5.2,-2.0],[s*1.45,6.2,-1.9]],u=>.14*(1-.8*u),iv,7)}}
  return M};
const IMUH=imuHead(IMUC),YONH=imuHead(YONC);
// 몸통 마디 : +z가 등(등지느러미), -z가 금빛 배
const imuSeg=C=>{const M=new Mesh(230),T=ATLAS.tile(256,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);[[0,0],[.20,1],[.34,2],[.38,3],[.5,4],[.62,3],[.66,2],[.80,1],[1,0]].forEach(([u,i])=>g.addColorStop(u,C.b[i]));x.fillStyle=g;x.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<22;i++){const X=(i+(j&1)*.5)*w/22,Y=j*h/4;if(X>w*.36&&X<w*.64)continue;x.fillStyle=C.k[0];x.beginPath();x.arc(X,Y,w/38,0,3.14);x.fill();x.strokeStyle=C.k[1];x.lineWidth=1.4;x.beginPath();x.arc(X,Y,w/42,.2,2.9);x.stroke()}x.fillStyle='#8a5a1088';for(let j=0;j<2;j++)x.fillRect(w*.37,j*h/2,w*.26,3)},'#c80600'),F=ATLAS.tile(32,32,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,C.f[0]);g.addColorStop(1,C.f[1]);x.fillStyle=g;x.fillRect(0,0,w,h)},'#503000');M.surf(2,16,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*(.97+.05*Math.sin(u*3.14)),u-.5,Math.cos(a)*(.97+.05*Math.sin(u*3.14))]},T,(u,v)=>[v,u]);for(const s of[-.05,.05])M.face([[s,-.42,.90],[s,.42,.90],[s*.3,.72,1.62],[s*.3,.05,1.40]],F,[[0,0],[0,1],[1,1],[.7,.3]]);return M},IMUS=imuSeg(IMUC),YONS=imuSeg(YONC);
const IMUJ=(()=>{const M=new Mesh(4),F=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffb060');g.addColorStop(.35,'#ff5a34');g.addColorStop(.75,'#a02850');g.addColorStop(1,'#1a8a86');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#ffe0a088';x.lineWidth=2;for(let i=0;i<7;i++){x.beginPath();x.moveTo(w*.5,h);x.lineTo(i*w/6,0);x.stroke()}},'#702000');
  // 물고기 꼬리처럼 갈라진 지느러미 : 양쪽 큰 잎과 가운데 작은 잎
  for(const s of[-1,1])M.surf(9,8,(u,v)=>{const a=s*(.10+.98*v),l=(3.5-1.5*Math.abs(v-.62)*1.6)*(1+.05*Math.cos(v*25));return[Math.sin(a)*u*l+s*.05,Math.cos(a)*u*l*1.02,.22*Math.sin(u*2.6+v*3)*u]},F,(u,v)=>[v,1-u]);
  M.surf(6,4,(u,v)=>{const a=(v-.5)*.62;return[Math.sin(a)*u*1.9,Math.cos(a)*u*1.9,.12]},F,(u,v)=>[v,1-u]);ball(M,0,0,0,.42,.55,.42,FC('#1a8a86','#c00800'),6,10);return M})(); // 꼬리지느러미
// 등불을 머금은 목구멍의 빛, 콧수염
const drawImuHead=(x,y,z,s,ry,rx,rz,lit=1,fl=0,em=0,H=IMUH)=>{const m=T3(x,y,z,s,ry,rx,rz);GFX.put(H,m,fl,.10+em);if(lit){const p=xf(m,[0,-.55,1.25]),q=xf(m,[0,-.7,2.6]);GFX.sp(1,...p,2.0*s,1.7*lit,1.15*lit,.42*lit,1,0);GFX.sp(1,...q,3.0*s,.52*lit,.33*lit,.11*lit,1,0)}
  for(const e of[-1,1]){const P=[];for(let i=0;i<14;i++){const k=i/13;P.push(xf(m,[e*(1.0+3.0*k**.8),.75+.9*Math.sin(k*4.4+time*.05+e)*k-.8*k*k,3.0-3.2*k*k+.4*Math.sin(k*5+time*.04)]))}GFX.ribbon(P,k=>.13*s*(1-.8*k),k=>[.95,.60,.16,1])}return m};
const drawImuBody=(f,r,n,face,fl=0,em=.08)=>segs(IMUS,f,n,r,face,fl,em),drawYong=(f,r,n,face,fl=0,em=.10)=>segs(YONS,f,n,r,face,fl,em);
// 용의 발톱(+z로 움켜쥔다), 여의주
const CLAW=(()=>{const M=new Mesh(6),g=FC('#eca22c','#c00800'),iv=FC('#fff4d8','#902000');ball(M,0,0,0,.52,.46,.50,g,8,12);for(let i=0;i<4;i++){const a=[.5,1.25,1.95,4.7][i],c=Math.cos(a),q=Math.sin(a);tube(M,[[c*.2,q*.2,.1],[c*.85,q*.85,.35],[c*1.0,q*1.0,1.0]],u=>.24-.08*u,g,7);tube(M,[[c*1.0,q*1.0,.95],[c*.92,q*.92,1.4],[c*.62,q*.62,1.75]],u=>.16*(1-.92*u),iv,6)}return M})();
const YORB=(()=>{const M=new Mesh(2);ball(M,0,0,0,1,1,1,FC('#fff0b0','#c0ff00'),12,18);return M})();
// 용오름 : 물에서 솟은 회오리. 아래는 가늘고 위로 갈수록 넓다. spR 높이의 몫(0~1)마다 굵기, SPH 높이
const SPH=22,spR=q=>.50+.40*(1-clamp(q,0,1))**6+1.55*clamp(q,0,1)**1.5;
// 탄으로 쓰는 구슬. 색은 그릴 때 곱한다
const BEAD=(()=>{const M=new Mesh(60);ball(M,0,0,0,.52,.52,.52,FC('#ffffff','#501800'),9,14);M.ns=1;return M})();
// 물기둥 : 뿌연 물의 속, 감겨 오르는 물줄기, 밑동의 물보라, 꼭대기의 구름
const drawSpout=(s,t)=>{const a=past(s.z,6)*Math.min(1,s.k*1.4),H=SPH*s.s*(.12+.88*s.k),Y=q=>SEA+.3+q*H,wv=q=>.34*Math.sin(q*7-t*.13+s.x0)*(.3+q),X=q=>sptX(s,Y(q))+wv(q),R=q=>s.s*spR(q),up=q=>ease((1-q)/.34),N=n=>[...Array(n+1)].map((_,i)=>i/n),Q=N(14),L=N(34);
 for(const[w,c,g]of[[1.22,[.05,.10,.25],.50],[.92,[.12,.22,.44],.55],[.55,[.34,.50,.76],.45],[.24,[.66,.80,.96],.40]])GFX.ribbon(Q.map(q=>[X(q)+(1.2-w)*.22*Math.sin(q*11-t*.27),Y(q),s.z-.3+(1.2-w)*.3]),q=>R(q)*w*(1+.10*Math.sin(q*26-t*.42)),q=>[...c,g*a*up(q)]);
 // 감겨 오르는 물줄기 : 앞쪽을 지날 때 밝고, 뒤로 돌면 사라진다
 for(let i=0;i<7;i++){const o=i*.8976+.3*Math.sin(i*5),v=5.2+1.5*Math.sin(i*3.1),B=q=>q*v-t*.21+o,g=.5+.5*Math.sin(i*2.6);GFX.ribbon(L.map(q=>{const b=B(q),r=R(q)*(1.0+.05*Math.sin(q*17+i));return[X(q)+Math.cos(b)*r,Y(q),s.z+Math.sin(b)*r]}),q=>(.05+.10*q)*(.6+.9*g)*(.7+.3*Math.sin(q*13+i*2)),q=>{const f=clamp(.25+.75*Math.sin(B(q)),0,1);return[.80,.92,1.0,.78*f*a*up(q)*(.55+.45*Math.sin(q*9+i*1.7-t*.06))]})}
 for(let i=0;i<12;i++){const q=(i/12+t*.006)%1,b=t*.14+i*2.4,r=R(q)*1.05;GFX.sp(0,X(q)+Math.cos(b)*r,Y(q),s.z+Math.sin(b)*r,(.55+1.0*q)*s.s,.66,.76,.92,.42*a*up(q),3,b,1,i*3+.4)}
 for(let i=0;i<6;i++){const b=i*1.047+t*.04;GFX.sp(0,X(.78)+Math.cos(b)*R(.8)*1.2,Y(.78)+.7*Math.sin(i*2),s.z+Math.sin(b)*R(.8),2.2*s.s,.34,.30,.48,.42*a,3,b,1,i*5+.5)}
 for(let i=0;i<14;i++){const b=i*2.4,k=(i/14+t*.016)%1,r=(.5+1.7*k)*s.s;GFX.sp(0,s.x+Math.cos(b+t*.05)*r,SEA+.9+2.6*k*(1-k)*2,s.z+Math.sin(b+t*.05)*r*.8,(.5+1.0*k)*s.s,.78,.86,.95,.60*(1-k)*a,3,b,1,i*3+.45)}
 wring(s.x,s.z,1.7*s.s+.3*Math.sin(t*.2),.16*a,.22)};

/* ---------- 규칙 ---------- */
const SEAR=[41,55]; // 달빛 물길 질주 구간(초)
const wide=(a,b)=>F.asp<1?a:b; // 세로 화면과 가로 화면에서 다른 값
// 닿기 전에 겨눈 자리 [제비에게서 비켜난 몫]
const aimAt=(a,b)=>[clamp(G.p.x+a,-F.hw*.95,F.hw*.95),clamp(G.p.y+b,F.y0+.3,F.y1)];
Object.assign(KIND,{
 y:{hp:3,sc:110,r:1.0,boom:.65,col:C3('#2f74c8','#d8f6ff','#a8e0f4')},
 // 해파리는 갓뿐 아니라 늘어진 촉수에도 닿는다
 m:{hp:9,sc:190,r:1.35,boom:.9,snd:'blub',col:C3('#ff9ae0','#c040d8','#ffd0f4'),hit:(e,p)=>{const x=Math.abs(p.x-e.x),y=p.y-e.y;return(x/1.42)**2+(y/1.35)**2<1||x<1.05&&y<0&&y>-3.2}},
 q:{hp:11,sc:210,r:1.3,boom:.95,col:C3('#d0603c','#f4c49c','#8a2a24')},
 a:{hp:8,sc:200,r:1.25,boom:.9,col:C3('#ff7a28','#ffc860','#d8322a')},
 v:{hp:17,sc:260,r:1.25,boom:1.15,snd:'puff',col:C3('#c8a838','#fff2c8','#4a5a2a'),pop:e=>{if(G.boss?.dying||e.z>SHOTZ)return;volley(e.x,e.y,e.z,e.self?[[0,0],[-2.3,.9],[2.3,.9]]:[[-2.1,.9],[2.1,.9],[0,-2.3]],.9,8)}}});
Object.assign(GAP,{leap:0,rise:22,jet:26,curl:34,puff:20});
const LEAPD=62,CURL=[58,76]; // 날치 : 한 번 뛰는 걸음. 불가사리 : 겨누는 걸음, 날아오는 걸음
const curlC=e=>[e.g0[0]+e.sd*(F.hw*.4+3),mix(e.g0[1],e.tp[1],.4)+2.2,-15]; // 불가사리가 휘어 도는 바깥 자리
Object.assign(MOVE,{
 // 날치 떼 : 가로로 줄지어 차례로 뛰어오르며 다가온다. 제비가 있는 면을 활 모양으로 넘는다
 leap(e,t,W,H){const m=(e.n-1)/2,o=e.i-m,A=e.A??=mix(8.4,14.6,(e.hk+1)/2),h=(q=>SEA+1+A*Math.sin(Math.PI*q)),T=249,ph=u=>(u-5*o*e.s-T)/LEAPD+4.5,q=ph(t),u=q-Math.floor(q),k=mix(.42,1,ease((e.z+130)/90));e.wet=1;
  e.x=o*wide(1.9,2.5)+e.s*W*.10;e.z=-46+t*.185-(t<0?.0043*t*t:0);e.y=SEA+1+(h(u)-SEA-1)*(e.t<-APR+2?.5:k);e.tp??=[e.x,h(ph(T)-Math.floor(ph(T)))];if(e.z>1.5)e.y+=(e.z-1.5)*.25;const n=Math.floor(q);if(n!=e.hn){if(e.hn!=null&&e.i%2==0)splashAt(e.x,e.z,.35);e.hn=n;e.sh=0}
  if(t>60&&t<150&&!e.sh&&u>.46&&e.i%3==1&&!e.fd){e.sh=e.fd=1;volley(e.x,e.y,e.z,[[0,0]],hd())}},
 // 해파리 : 물속에서 떠올라 물길을 막아선다
 rise(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,y=atY([-.45,.40,-.05,.62,-.62][e.i%5]+e.hk*.18);e.wet=1;e.z=-44+t*.155-(t<0?.0045*t*t:0);e.x=o*W*.74+Math.sin(t*.014+e.i*2)*1.0;e.y=mix(SEA+.1,y,ease(t/140))+Math.sin(t*.05+e.i*2)*.35;if(t==4)SND.sfx('blub');if(e.z>4)e.gone=1},
 // 오징어 : 물을 뿜으며 솟구쳐 먹물을 한 발 쏘고 물속으로 돌아간다. 두 번 솟는다
 jet(e,t,W,H){const C=214,k=Math.floor(t/C),u=t-k*C,o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;if(k>1){e.y=SEA-3;e.gone=1;return}if(e.cy!==k){e.cy=k;e.ax=(o||e.hk*.5)*W*.62*(k?-1:1);e.ay=atY([.42,-.12,.15][e.i%3]+e.hk*.2);splashAt(e.ax,e.z,.9);SND.sfx('whoosh')}
  e.x=e.ax+Math.sin(t*.03+e.i)*.7*Math.min(1,u/50);e.z=-23+(e.i&1)*2.5;e.y=u<40?mix(SEA-1,e.ay+1.4,Math.sin(Math.min(1,u/34)*1.75)/Math.sin(1.75)):u<62?mix(e.ay+1.4,e.ay,ease((u-40)/22)):u<158?e.ay+Math.sin(u*.07)*.3:e.ay-((u-158)*.075)**2;e.up=u<40?1:0;if(u==84&&!e.off)volley(e.x,e.y-1.4,e.z+.6,k&&e.i%2?[[-1.7,0],[1.7,0]]:[[0,0]],.9*hd(),7),e.kick=1,SND.sfx('ink');e.kick=e.kick>.05?e.kick*.9:0;if(u>158&&e.y<SEA+.4&&!e.dv){e.dv=1;splashAt(e.x,e.z,.7)}if(u<10)e.dv=0;e.y=Math.max(e.y,SEA-3)},
 // 불가사리 : 옆에서 돌다가 겨눈 자리로 크게 휘어 날아온다
 curl(e,t,W,H){const[A,D]=CURL,o=[e.x,e.y,e.z];e.wet=1;if(!e.g0){e.g0=o;e.sd=e.x<0?-1:1}if(t<A){e.x=e.g0[0]+Math.sin(t*.12)*.3;e.y=e.g0[1]+Math.sin(t*.09)*.4;if(t==8)e.tp=aimAt([0,3,-3][e.i%3],[0,-1.3,1.3][e.i%3])}
  else{const u=(t-A)/D,q=u*(.5+.5*u);if(t==A)SND.sfx('whoosh');if(q<1){const j=1-q,C=curlC(e),T=[...e.tp,0];[e.x,e.y,e.z]=[0,1,2].map(i=>e.g0[i]*j*j+2*C[i]*j*q+T[i]*q*q)}else{e.x+=e.vx||0;e.y+=e.vy||0;e.z+=e.vz||.8;if(e.z>3)e.gone=1}}},
 // 복어 : 천천히 다가온다. 맞으면 부풀고, 터지면 가시가 튄다. 그냥 두면 저 혼자 부풀어 터진다
 puff(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.x=o*W*.60+Math.sin(t*.013+e.i*2)*1.2;e.y=F.yc+(e.i&1?.30:-.34)*H+e.hk*1.2+Math.sin(t*.021+e.i*1.7)*1.1;e.z=-27+t*.030;e.mx??=e.hp;const big=Math.max(.85*(1-e.hp/e.mx),t>330?(t-330)/60:0);e.S=(e.S||1)+(1+big-(e.S||1))*.14;e.rx=e.ry=1.25*e.S;e.rz=1.3*e.S;if(t>=390&&!e.dead){e.self=1;e.soft=1;e.guard=0;hurt(e,1e9)}}});
Object.assign(COME,{leap:MOVE.leap,rise:MOVE.rise,
 // 물 위에 지느러미만 내놓고 물살을 가르며 온다
 jet(e,t,W){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;e.z=-23+(e.i&1)*2.5-.0052*t*t;e.x=(o||e.hk*.5)*W*.62;e.y=SEA-.9+Math.sin(t*.1+e.i)*.2-ease((t+16)/16)*2;if(t%5==0&&t<-12)part({k:3,x:e.x+rnd(.5,-.5),y:SEA+.8,z:e.z-1,vz:scr()*.7,s:rnd(.7,.35),ds:.02,life:26,r:.60,g:.70,b:.82,a:.5,rot:rnd(6),sd:rnd(30)|0})},
 curl(e,t,W){const sd=(e.i&1?-1:1)*e.s;e.wet=1;e.z=-36-(e.i%3)*2-.0051*t*t;e.x=sd*W*(.92-.22*(e.i%3)*.5);e.y=atY([.45,.05,.70][e.i%3]);const k=nr(e.z,60,70);e.y=mix(SEA+4+e.i%3,e.y,k)}});
Object.assign(FIRE,{y(e){e.cd=1e9},m(e){e.cd=1e9},q(e){e.cd=1e9},a(e){e.cd=1e9},v(e){e.cd=1e9}});

/* ---------- 지형 : 코끼리바위, 촛대바위, 큰 다리 ---------- */
Object.assign(EVT,{
 // k 구멍의 자리(반폭의 몫)
 hole(z,k=0){const M=COAST,Y=SEA+M.GY,X=k*F.hw-M.hole.x,B=[];for(let x=-16;x<17;x+=.8){const r=Math.min(M.roof(x-.4),M.roof(x+.4)),b=x<-10.4?4.6:x>13.2?7.6:13.3;B.push([X+x-.4,X+x+.4,r>1?Y+r:SEA,Y+b])}farm.push({m:M.arch,x:X,y:Y,z,s:1,ry:0,far:1,ob:1});G.ob.push({x:0,y:0,z,B,th:1,nm:'코끼리바위',say:'코끼리바위 · 구멍으로 지나거나 위로 넘습니다',at:-115});item(k*F.hw,Y+4.2,z,0,1);item(k*F.hw,F.y1-.2,z,1,1)},
 // 촛대바위 한 줄 : 적는 법은 선바위(rock)와 같다
 stack(z,L,say){const W=F.hw,X=L.map(([k,s=1])=>[k*W,s]);if(W>7&&L.length>1)X.push([0,1]);X.forEach(([x,s],i)=>farm.push({dr:drawStack,i:(i+(z|0)&3)%3,x,y:SEA,z,s,ry:rnd(6),far:1,ob:1}));G.ob.push({x:0,y:0,z,B:X.map(([x,s])=>[x+PIL[0]*s,x+PIL[1]*s,SEA,SEA+(PIL[3]-SEA)*s]),th:1,nm:'촛대바위',say,at:-62})},
 // 하늘 높이 걸린 큰 다리. 부딪히지 않는 풍경이다
 span(z){farm.push({x:0,y:SEA+COAST.GY,z,s:1,ry:0,far:1,dr(o,t){GFX.put(COAST.span,T3(0,o.y,o.z));COAST.spanLit(o.z,t)}})}});
// 물에 닿은 곳의 흰 거품. n 알갱이 수, h 튀는 높이, s 크기
const surge=(x,z,n,h,s,t,sd=0)=>{for(let i=0;i<n;i++){const a=i*2.4+sd,r=.35+.2*(i%4),k=(i/n+t*.011)%1;GFX.sp(1,x+Math.cos(a)*r*s,SEA+.75+k*h,z+Math.sin(a)*r*s,(.80-.40*k)*s,.50,.60,.74,.55*(1-k*.8),3,i,1,i*1.3+sd)}};
function drawStack(o,t,al){GFX.al=al;GFX.put(COAST.stack[o.i],T3(o.x,o.y+.25,o.z,o.s,o.ry));GFX.al=1;if(o.z>-90)surge(o.x,o.z+.7*o.s,8,.8,1.6*o.s,t,o.i)}

/* ---------- 그리기 ---------- */
const SPIK=new Mesh(30).lathe(0,-.62,0,[[.16,0],[.12,.45],[.05,1.0],[0,1.35]],8,FC('#fff0cc','#c01400')); // 복어 가시
// 나아가는 쪽으로 머리를 돌린 각도 [ry, rx]
const facing=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return[Math.atan2(x,z),-Math.asin(clamp(y/l,-1,1))]};
Object.assign(DRAW,{
 y(e,t){const S=1.16*(1+.35*ease((-e.z-60)/110)),[ry,rx]=facing((e.vx||0),(e.vy||0)*.8,.30);glow(e,1.7,[.10,.18,.26]);GFX.put(FLYF,T3(e.x,e.y,e.z,S,ry,rx,.12*Math.sin(t*.2+e.i)),e.fl*.8,.18+.4*(e.lit||0));if((e.vy||0)>.02)for(let j=1;j<4;j++)GFX.sp(1,e.x,e.y-.42*j,e.z-.5-j*.2,.15,.6,.9,1.2,.5,4,1.57,3)},
 m(e,t){drawJell(e.x,e.y,e.z,1.12*(1+.3*ease((-e.z-60)/110)),t,e.i*1.7,.10+.4*(e.lit||0),e.fl*.7);if(e.y<SEA+2)surge(e.x,e.z,5,.5,1.3,t,e.i)},
 q(e,t){const u=e.up;GFX.put(SQID,T3(e.x,e.y,e.z,1.18,.25*Math.sin(t*.03+e.ph),-.10-(e.kick||0)*.3,clamp(-(e.vx||0)*2,-.4,.4)+.10*Math.sin(t*.07+e.ph)),e.fl*.7,.13+.4*(e.lit||0));if(u||e.t<0&&e.y>SEA-1.5)for(let i=0;i<7;i++){const y=e.y-2.6-i*.7;if(y>SEA+.4)GFX.sp(1,e.x+.14*Math.sin(i*2+t*.3),y,e.z,.42+.07*i,.55,.72,.95,.5-.05*i,3,i,1,i*2)}},
 a(e,t){const[A,D]=CURL,fl=e.t>=A;if(e.tp&&e.z<0){const n=A+D-e.t,k=Math.min(1,(e.t-8)/12);laneRing(e.tp[0],e.tp[1],1.35,1.35,k,clamp(n/(A+D),0,1));const C=curlC(e),g=fl?[e.x,e.y,e.z]:e.g0,u=fl?(e.t-A)/D:0,q0=u*(.5+.5*u);GFX.ribbon([...Array(15)].map((_,i)=>{const q=mix(q0,1,i/14),j=1-q;return[e.g0[0]*j*j+2*C[0]*j*q+e.tp[0]*q*q,e.g0[1]*j*j+2*C[1]*j*q+e.tp[1]*q*q,e.g0[2]*j*j+2*C[2]*j*q]}),u=>mix(.10,.05,u),()=>[1.7,.30,.14,.5*k])}
  glow(e,2.0,[.26,.14,.06]);GFX.put(STRF,T3(e.x,e.y,e.z,1.18*(1+.35*ease((-e.z-60)/110)),.25*Math.sin(t*.05+e.ph),0,t*(fl?.34:.14)*(e.sd||1)),e.fl*.7,.16+.4*(e.lit||0));if(fl)GFX.ribbon([0,1,2,3,4].map(i=>[e.x-(e.vx||0)*i*2,e.y-(e.vy||0)*i*2,e.z-(e.vz||0)*i*2]),k=>.42*(1-k),k=>[.95*(1-k),.40*(1-k),.10*(1-k),-1])},
 v(e,t){const S=e.S||1,j=S>1.5?Math.sin(t*1.1)*.05*(S-1):0;glow(e,2.2*S,[.20,.18,.08]);GFX.put(PUFR,T3(e.x+j,e.y,e.z,1.06*S*(1+.35*ease((-e.z-60)/110)),.25*Math.sin(t*.03+e.ph)+clamp((e.vx||0)*4,-.4,.4),-.05,.10*Math.sin(t*.05+e.ph)),e.fl*.6,.12+.30*(S-1)+.4*(e.lit||0),1+.35*(S-1),1-.15*(S-1),1-.3*(S-1))}});
Object.assign(SHOT,{7:(b,t)=>GFX.put(INKB,T3(b.x,b.y,b.z,1.0,t*.05+b.tx,b.ty,0),0,.14),
 8:(b,t)=>{const v=norm3([b.vx,b.vy,b.vz]);GFX.put(SPIK,T3(b.x,b.y,b.z,1.15,Math.atan2(v[0],v[2]),1.5708-Math.asin(v[1])),0,.45)},
 9:(b,t)=>{GFX.put(BEAD,T3(b.x,b.y,b.z,1.05,0),0,.30,1.5,.92,.26);GFX.sp(1,b.x,b.y,b.z,1.2+.12*Math.sin(t*.3+b.tx),.36,.19,.03,.9,0)},
 // 용의 푸른 불구슬
 10:(b,t)=>{GFX.put(BEAD,T3(b.x,b.y,b.z,1.05,0),0,.30,.12,.72,1.6);GFX.sp(1,b.x,b.y,b.z,1.2+.12*Math.sin(t*.3+b.tx),.01,.16,.46,.9,0);for(let i=1;i<4;i++)GFX.sp(1,b.x-b.vx*i*2.6+.14*Math.sin(t*.5+i*2),b.y-b.vy*i*2.6+.24*i,b.z-b.vz*i*2.6,.62-.13*i,.03,.24,.70,1,0)}});

/* ---------- 중간 보스 : 집어등 문어 ---------- */
const OCTY=-7.6,OCTZ=-24.5; // 맞는 몸의 가운데 높이와 머무는 거리
const SLAM=[62,13,12,60],SWIP=[66,42,8,54],ARML=18.5; // 다리 : [자리를 알리는 걸음, 내려치는(훑는) 걸음, 머무는 걸음, 거두는 걸음]. 거두는 동안 크게 다친다
const swim=(b,k=1,s=.035)=>go(b,Math.sin(b.t*.0125)*F.hw*.46*k,OCTY+Math.sin(b.t*.04)*.35,OCTZ,s);
const armE=(a,[W,D,S,R],n)=>a.t<W?ease(a.t/n):a.t<W+D+S?1:1-ease((a.t-W-D-S)/R);
// 점들을 잇는 곡선
const poly=P=>k=>{const u=clamp(k,0,1)*(P.length-1),i=Math.min(P.length-2,u|0);return mix3(P[i],P[i+1],u-i)};
// 내려치는 다리 : 물에서 서 있다가 제비 쪽으로 쓰러진다. a.cy = z=0인 면을 지나는 높이
function slamArm(a){const[W,D]=SLAM,t=a.t,e=armE(a,SLAM,30),q=clamp((t-W)/D,0,1),th=t<W?.02-.30*ease((t-W+26)/24):mix(-.28,1.60,q*q),P=[[a.x,SEA-1,-12.5]];for(let i=1;i<=20;i++){const k=i/20,f=th+(1-q)*(.22*Math.sin(t*.10+k*3)-.9*k*k)-1.6*q*(1-q)*k,p=P.at(-1),d=ARML/20*e;P.push([a.x+.7*Math.sin(k*4.2+t*.07)*(1-q)*k,p[1]+d*Math.cos(f),p[2]+d*Math.sin(f)])}a.P=P;a.oy=a.cy;a.cy=t>=W&&th>.45?SEA-1+12.5/Math.tan(th):null}
// 훑는 다리 : 옆 물에서 솟아 a.y 높이로 누운 채 물길을 가로지른다. a.cx = z=0인 면을 지나는 자리
function swipArm(a){const[W,D]=SWIP,t=a.t,e=armE(a,SWIP,36),q=clamp((t-W)/D,0,1),f=t<W?-.42+.10*Math.sin(t*.08):mix(-.42,1.50,q*q*(3-2*q)*.5+q*.5),X=a.s*(F.hw+6.5),h=a.y-SEA+1,M=2*F.hw+9.5,L=(h+M)*e,P=[];for(let i=0;i<=26;i++){const u=i/26*L,l=Math.max(0,u-h*.72);P.push([X-a.s*l*Math.cos(f),SEA-1+h*ease(Math.min(1,u/(h*1.15)))+.30*Math.sin(l*.45+t*.12),-9+l*Math.sin(f)])}a.P=P;a.ox=a.cx;a.cx=t>=W&&t<=W+D&&f>.2&&9/Math.sin(f)<M?X-a.s*9/Math.tan(f):null}
Object.assign(PT,{ink(b,R){volley(b.x,b.y-1.6,b.z+4,fanP(R?6:alt(b,5,4)),.92,7);b.kick=1;SND.sfx('ink')},
 // 제비 쪽을 비우고 둘레로 흩어진다
 inkr(b,R){volley(b.x,b.y-1.6,b.z+4,ringP(R?6:alt(b,4,5),b.t*.05),.86,7);b.kick=1;SND.sfx('ink')}});
const inks=(...P)=>(b,t,R)=>{const n=R?56:68;swim(b);if(t%n==22)PT[P[(t/n|0)%P.length]](b,R);return t>n*3+20};
BOSSES.octo={nm:'집어등 문어',sb:'오징어잡이 배인 줄 알았습니다',hp:3300,sc:18000,rx:3.0,ry:4.0,rz:2.8,col:C3('#d8402c','#ffb070','#8a1830','#fff8d8'),
 // 머리의 등불만 내놓고 배처럼 다가오다가, 코앞에서 솟아오른다
 enter(b,t){const L=176;b.ar??=0;b.arm??=[];if(t<L){const k=t/L;b.z=mix(-235,OCTZ,k*(2-k)*.35+k*.65);b.x=Math.sin(t*.02)*2*(1-k);b.y=SEA-1.0+Math.sin(t*.07)*.25;b.up=0;if(t%4==0)for(const s of[-1,1])part({k:3,x:b.x+s*2.8,y:SEA+.9,z:b.z+1,vx:s*.09,vy:.06,s:rnd(1.2,.7),ds:.03,life:34,r:.55,g:.64,b:.76,a:.5,rot:rnd(6),sd:rnd(30)|0})}else{if(t==L){splashAt(b.x,b.z,2.6);SND.sfx('roar');G.shake=10}b.up=ease((t-L)/54);b.y+=(OCTY-b.y)*.07;b.z+=(OCTZ-b.z)*.05;b.x*=.96}return t>=L+66},
 rest(b){swim(b,.8)},
 tick(b){b.kick=b.kick>.05?b.kick*.9:0;b.arm??=[];const p=G.p;let out=0;for(const a of b.arm){a.t++;if(b.dying&&a.t<400)a.t=Math.max(a.t,(a.y==null?SLAM:SWIP).slice(0,3).reduce((x,y)=>x+y));if(a.y==null){const[W,D,S,R]=SLAM;if(a.t<30)a.x+=(clamp(p.x+a.fo,-F.hw+.3,F.hw-.3)-a.x)*.22;slamArm(a);if(a.t==4)splashAt(a.x,-12.5,.9);if(a.t==W)SND.sfx('whoosh');
    if(a.cy!=null&&a.t<W+D+3&&!p.dead&&Math.abs(p.x-a.x)<1.2&&p.y>a.cy-1&&p.y<(a.oy??a.cy+4)+1)die();if(a.t==W+D){for(const z of[0,-4,-8])splashAt(a.x,z,1.1);SND.sfx('slam');G.shake=Math.max(G.shake,9)}if(a.t>W+D+S)out=1;if(a.t>W+D+S+R)a.dead=1}
   else{const[W,D,S,R]=SWIP;if(a.t<34)a.y+=(clamp(p.y,F.y0+1.4,F.y1-1.6)-a.y)*.2;swipArm(a);if(a.t==4)splashAt(a.s*(F.hw+6.5),-9,.9);if(a.t==W+6)SND.sfx('gust');if(a.cx!=null&&!p.dead&&Math.abs(p.y-a.y)<1.25){const u=a.ox??a.cx;if(p.x>Math.min(u,a.cx)-.95&&p.x<Math.max(u,a.cx)+.95)die()}if(a.t>W+D+S)out=1;if(a.t>W+D+S+R)a.dead=1}}
  b.arm=b.arm.filter(a=>!a.dead);b.soft=out&&!b.dying?1.9:1;if(out&&!b.tf){b.tf=1;toast('다리를 거두고 있습니다 · 지금이 기회')}if(b.up>.2&&b.t%5==0)part({k:3,x:b.x+rnd(4.5,-4.5),y:SEA+.9,z:b.z+rnd(3.5,1),vy:.03,s:rnd(1.0,.5),ds:.02,life:34,r:.52,g:.62,b:.75,a:.42,rot:rnd(6),sd:rnd(30)|0})},
 acts:[inks('ink','inkr'),
  // 내려치기 : 붉은 두 줄이 자리를 알리고, 물에서 솟은 다리가 그 사이로 쓰러진다
  function slam(b,t,R){const C=R?92:112,n=R?4:3,k=t/C|0;swim(b,.7);if(t==2&&!b.ta){b.ta=1;toast('붉은 두 줄 사이로 다리를 내려칩니다')}if(k<n&&t%C==6){const s=k&1?1:-1,O=[0];if(k==n-1||R&&k==1)O.push((G.p.x>0?-1:1)*wide(5,6.5));for(const f of O){const a={t:0,x:clamp(G.p.x+f,-F.hw+.3,F.hw-.3),fo:f,s};slamArm(a);b.arm.push(a)}SND.sfx('warn')}return t>n*C+20&&!b.arm.length},
  inks('inkr','ink'),
  // 훑기 : 붉은 두 줄 사이의 높이를 옆으로 쓸고 지나간다
  function sweep(b,t,R){const C=R?112:138,n=R?3:2,k=t/C|0;swim(b,.8);if(t==2&&!b.tw){b.tw=1;toast('긴 다리로 옆에서 훑습니다 · 위나 아래로 피합니다')}if(k<n&&t%C==6){const a={t:0,y:clamp(G.p.y,F.y0+1.4,F.y1-1.6),s:(k+(b.ai>>2)&1)?1:-1};swipArm(a);b.arm.push(a);SND.sfx('warn')}if(R&&k<n&&t%C==70)PT.inkr(b,0);return t>n*C+20&&!b.arm.length}],
 draw(e,t){const s=1.12,k=e.kick||0,up=e.up??1,z=e.z,ox=e.x,d=e.dying?1:0,dy=d?-e.dt*.055:0,y=e.y-2.0+dy,c=e.R?.06+.05*Math.sin(t*.2):0,fl=e.fl*.05,A=[[-1.6,-6.4,-2.0,4.5,1],[-2.6,-8.4,-4.8,6.5,-1],[1.7,6.4,-2.0,4.0,1],[2.6,8.6,-5.2,7.0,-1],[-1.0,-3.4,3.6,-1.0,1],[1.0,3.6,3.8,-1.4,1]],W=wide(.86,1.2);
  const busy=q=>Math.max(0,...(e.arm||[]).filter(a=>a.s==q).map(a=>armE(a,a.y==null?SLAM:SWIP,30)));
  if(up>.02)A.forEach(([bx,tx,dz,h,c0],i)=>{const u=up*(i==0||i==2?1-.9*busy(i?1:-1):1)*(d?1-ease(e.dt/90):1);if(u<.04)return;const f=q=>{const a=Math.sin(q*1.57),w=t*.045+i*1.7;return[ox+s*(mix(bx,tx*W,a)+c0*Math.sign(tx)*(1.0*Math.sin(q*4.6+.5*Math.sin(w))+.35*Math.sin(w+q*3))*q),-16.6+s*((h+9)*Math.sin(q*(i>3?2.7:1.75))*(i>3?.55:.92))*u,z+dz*q]};drawArm(f,.98*s,16,fl,.10+c);surge(ox+s*bx*1.5,z+1.2,3,.8,1.5,t,i)});
  if(!d)surge(ox,z+2.6,8,1.0,2.4,t,9);
  drawOct(ox,y+Math.sin(t*.05)*.12,z,s*(1+k*.03),clamp(e.vx*1.2,-.3,.3)+(d?Math.sin(t*.9)*.08:0),.10-k*.12+(e.soft>1?.10:0),(e.roll||0)*.5+clamp(-e.vx*.8,-.2,.2),fl,c+(e.soft>1?.10+.08*Math.sin(t*.3):0));
  if(e.soft>1)for(let i=0;i<5;i++){const a=t*.07+i*1.2566;GFX.put(STAR,M4.mul(T3(ox+Math.cos(a)*3.0,y+7.2+Math.sin(a)*.4,z+1.0+Math.sin(a)*1.8,.62,.5*Math.sin(t*.08+i),1.35),T3(0,0,0,1,t*.05+i)),0,.45)}
  for(const a of e.arm||[]){if(!a.P)continue;const V=a.y==null,[W0,D,S]=V?SLAM:SWIP,on=Math.min(1,a.t/14)*(1-ease((a.t-W0-D+4)/10));if(on>0&&!d){const p=G.p,hot=V?Math.abs(p.x-a.x)<1.35:Math.abs(p.y-a.y)<1.4,q=hot?RED:PALE,m=on*(a.t>30?1:.55+.35*Math.sin(t*.6));for(const o of[-1.25,1.25]){const P=V?[[a.x+o,SEA+1,0],[a.x+o,F.yc,0],[a.x+o,F.y1+4,0]]:[[-F.hw-5,a.y+o,0],[0,a.y+o,0],[F.hw+5,a.y+o,0]];GFX.ribbon(P,()=>.13,()=>[.05,.02,.06,.42*on]);GFX.ribbon(P,()=>.07,()=>[...q,m])}}
   segs(OCTA,poly(a.P),V?18:24,V?q=>1.10*(1-.74*q)+.04:q=>1.15*(1-.62*q)+.04,()=>[0,.05,1],fl,.12+(a.t>W0+D+S?.12+.08*Math.sin(t*.3):0));surge(a.P[0][0],a.P[0][2]+.8,8,1.8,1.5,t,3)}}};

/* ---------- 보스 : 등대를 삼킨 이무기 ---------- */
// 싸우는 동안에는 나아가기를 멈춘다(G.halt). 불 꺼진 등대(G.tw)를 휘감고, 삼킨 불빛을 뿜는다
const TWZ=-37,IMZ=-22,TWX=()=>wide(1.6,3.0);
const tower=z=>{const o={x:TWX(),y:SEA+.25,z,s:1,ry:0,far:1,lit:1,dr:drawTower,up(o){if(o.cr)o.z+=Math.min(0,-(scr()-Math.max(.02,Math.min(scr(),(-190-o.z)*.02))))}};farm.push(o);G.tw=o;return o};
function drawTower(o,t){const k=o.lit,c=mix(.80,1,k);GFX.put(COAST.isle,T3(o.x,o.y,o.z));for(const m of[COAST.big,k>.4?COAST.pane:COAST.paneD])GFX.put(m,T3(o.x,o.y+3.5,o.z,1.12,-.3),0,0,c,c+.02*(1-k),c+.12*(1-k));surge(o.x-5,o.z+6.5,5,.7,1.8,t,1);surge(o.x+4,o.z+7,5,.7,1.8,t,4);
 if(k>.03){const y=o.y+3.5+13.65*1.12,a=COAST.lampA(t);COAST.glow(o.x,y,o.z+1.2,5.0,[1.6,1.25,.66],.9*k);COAST.sweep(o.x,y,o.z,a,k);if(k>.3)GFX.arch=[o.x,o.z,a,1.4*k]}}
// 탑을 감은 몸의 길. k 0 등불방 아래, 1 바다로 드는 끝
const coil=(w,k)=>{const q=k*1.22,a=1.2+q*17.5,r=4.0+2.6*q**3;return[w.x+Math.cos(a)*r,w.y+13.2-11*q,w.z+Math.sin(a)*r]};
const slide=(b,k=1,s=.04)=>go(b,Math.sin(b.t*.0115)*F.hw*.52*k,F.yc+1.3+Math.sin(b.t*.0171)*2.5,IMZ,s);
const RAYT=[78,54,84],TAIL=[54,9,14,18]; // 빛줄기 : 모으는, 뿜는, 숨 고르는 걸음. 꼬리 : 알리는, 솟는, 서 있는, 내려가는 걸음
const hoopAt=(h,a)=>[h.x+h.a*Math.cos(a),SEA-.6+h.h*h.k*Math.sin(a)]; // 몸통 고리의 테
const tailY=q=>{const[W,U,S,D]=TAIL,t=q.t-W;return t<0?SEA-4:mix(SEA-3,F.y1+3.4,t<U?ease(t/U):t<U+S?1:1-ease((t-U-S)/D))};
const orbs=(b,t,R)=>{const n=R?62:74;slide(b);if(t%n==24){const k=t/n&1,m=R?6:alt(b,5,4);volley(b.x,b.y-.7,b.z+3.4,k?ringP(m,b.t*.05):fanP(m),.84,9);b.kick=1;SND.sfx('orb')}return t>n*4+8};
// 삼킨 불빛을 뿜는다 : 높이를 붉은 두 줄로 알린 뒤 한쪽에서 다른 쪽으로 쓴다. 불빛이 목에 차오른 동안에는 두 배로 다친다
function ray(b,t,R){let[W,S,P]=RAYT;if(R){W=66;P=62}const C=W+S+P,n=R>1?4:R?3:2,k=t/C|0,u=t-k*C,p=G.p,X=F.hw+2.5;if(k>=n){b.soft=1;b.rb=null;return true}
 if(!u){b.rb={y:clamp(p.y,F.y0+1.1,F.y1-1.1),d:(k+(b.ai>>1)&1)?1:-1,k:0,x:0};SND.sfx('warn');if(!b.tr){b.tr=1;toast('목구멍에 불빛이 차오릅니다 · 이때 두 배로 다칩니다')}}const r=b.rb;b.soft=2;
 if(u<W){go(b,-r.d*F.hw*.34,clamp(r.y+2.2,F.yc-2,F.y1-1),IMZ,.05);if(u<W-30)r.y+=(clamp(p.y,F.y0+1.1,F.y1-1.1)-r.y)*.14;r.k=Math.min(1,u/16);r.on=0}
 else if(u<=W+S){const q=(u-W)/S;if(u==W)SND.sfx('ray');b.x+=(r.d*F.hw*.30-b.x)*.02;r.ox=r.on?r.x:-r.d*X;r.x=mix(-r.d*X,r.d*X,q);r.on=1;r.k=1-ease((q-.8)/.2);if(!p.dead&&Math.abs(p.y-r.y)<1.15&&p.x>Math.min(r.x,r.ox)-1.05&&p.x<Math.max(r.x,r.ox)+1.05)die();if(u%2==0)part({k:4,x:r.x+rnd(.6,-.6),y:r.y+rnd(.6,-.6),z:0,vx:rnd(.1,-.1),vy:rnd(.16,-.05),vz:rnd(.1),s:.06,st:5,life:18,r:2.2,g:1.6,b:.7,dr:.95})}
 else{r.on=0;r.k=0;slide(b,.5,.03)}}
function hoops(b,t,R){const I=R?74:92,n=R?4:3,k=t/I|0;slide(b,.6);if(t==2&&!b.th){b.th=1;toast('몸통 고리 · 고리 속이나 바깥으로 피합니다')}if(t%I==8&&k<n){const s=Math.random()<.5?-1:1;b.hoop.push({t:0,k:0,x:clamp(G.p.x+s*rnd(2.6,1.0),-F.hw+2,F.hw-2),a:3.5,h:[9.6,13.2,7.8,11.4][k%4]+rnd(.8,-.8),z:-29});SND.sfx('blub')}if(t%I==60&&k<n)volley(b.x,b.y-.7,b.z+3.4,R>1?fanP(3):R&&k&1?[[-1.4,0],[1.4,0]]:[[0,0]],.84,b.oc||9),b.kick=1;return t>n*I+60&&!b.hoop.length}
function tails(b,t,R){const I=R?60:74,n=R?5:4,k=t/I|0;slide(b,.7);if(t==2&&!b.tt){b.tt=1;toast('붉은 두 줄 사이에서 꼬리가 솟습니다')}if(t%I==8&&k<n){const O=[0];if(k==n-1||R&&k&1)O.push((G.p.x>0?-1:1)*wide(4.8,6.5));for(const f of O)b.tl.push({t:0,fo:f,x:clamp(G.p.x+f,-F.hw+.3,F.hw-.3)});SND.sfx('warn')}if(t%I==(I>>1)+4&&k<n)volley(b.x,b.y-.7,b.z+3.4,R>1?[[-1.4,0],[1.4,0]]:[[0,0]],.84,b.oc||9),b.kick=1;return t>n*I+40&&!b.tl.length}
// 몸통 고리와 꼬리의 한 걸음. 이무기와 용이 함께 쓴다
const imuStep=b=>{const p=G.p;
  // 몸통 고리 : 저 앞 물에서 솟아 다가온다
  for(const h of b.hoop){h.t++;h.k=ease(h.t/36)*(1-ease((h.z-2)/5));h.oz=h.z;if(h.t>30)h.z+=.155*F.sk;if(h.t==2||h.t==34)splashAt(h.x+(h.t>9?h.a:-h.a),h.z,1.1);if(!p.dead&&h.z>-1.1&&h.z<1.1)for(let i=0;i<=24;i++){const[x,y]=hoopAt(h,i/24*3.1416);if(Math.hypot((p.x-x)/1.55,(p.y-y)/1.30)<1){die();break}}if(h.z>7)h.dead=1}b.hoop=b.hoop.filter(h=>!h.dead);
  // 꼬리 : 붉은 두 줄 사이의 물에서 솟는다
  for(const q of b.tl){q.t++;const[W,U,S,D]=TAIL;if(q.t<26)q.x+=(clamp(p.x+q.fo,-F.hw+.3,F.hw-.3)-q.x)*.22;if(q.t==W){splashAt(q.x,0,1.7);SND.sfx('splash');SND.sfx('slam')}if(q.t>W&&q.t<W+U+S+D-5&&!p.dead&&Math.abs(p.x-q.x)<1.25&&p.y<tailY(q)+.5)die();if(q.t>W+U+S+D)q.dead=1}b.tl=b.tl.filter(q=>!q.dead)};
// 빛줄기, 몸통 고리, 꼬리의 그림
const imuShow=(e,t,em)=>{const B=e.id=='yong'?drawYong:drawImuBody;
  // 빛줄기의 높이와 빛줄기
  const r=e.rb;if(r&&r.k>0){const hot=Math.abs(G.p.y-r.y)<1.3,q=hot?RED:PALE;for(const o of[-1.15,1.15]){const P=[[-F.hw-5,r.y+o,0],[0,r.y+o,0],[F.hw+5,r.y+o,0]];GFX.ribbon(P,()=>.13,()=>[.05,.02,.06,.42*r.k]);GFX.ribbon(P,()=>.07,()=>[...q,r.k])}}
  if(r?.on){const M=[e.x,e.y-.75,e.z+3.0],E=[r.x,r.y,0],q=[0,1,2].map(i=>E[i]+(E[i]-M[i])*.32);for(const[a,b,C]of[[.55,1.35,[.95,.55,.14]],[.34,.85,[1.7,1.15,.42]],[.16,.38,[2.4,2.2,1.7]]])GFX.ribbon([M,mix3(M,E,.35),mix3(M,E,.7),E,q],u=>mix(a,b,u)*(1+.08*Math.sin(t*1.3)),u=>[...C.map(v=>v*(u>.8?(1-u)*5:1)),-1]);GFX.sp(1,...M,3.6,1.5,1.05,.4,1,0);GFX.sp(1,r.x,r.y,0,2.6,.9,.62,.24,.9,0)}
  for(const h of e.hoop||[]){if(h.k<.03)continue;const al=past(h.z,6);GFX.al=al;B(q=>{const[x,y]=hoopAt(h,(1-q)*3.1416);return[x,y,h.z+1.2*(q-.5)]},()=>1.0,20,(q,p)=>norm3([p[0]-h.x,p[1]-SEA,.25]),0,em+.03);GFX.al=1;for(const s of[-1,1])surge(h.x+s*h.a,h.z+.9,7,1.5,1.4,t,s+3)}
  for(const q of e.tl||[]){const[W,U,S]=TAIL,y=tailY(q),on=Math.min(1,q.t/14)*(1-ease((q.t-W-U-S)/8));if(on>0){const hot=Math.abs(G.p.x-q.x)<1.4,C=hot?RED:PALE;for(const o of[-1.25,1.25]){const P=[[q.x+o,SEA+1,0],[q.x+o,F.yc,0],[q.x+o,F.y1+4,0]];GFX.ribbon(P,()=>.13,()=>[.05,.02,.06,.42*on]);GFX.ribbon(P,()=>.07,()=>[...C,on*(q.t>30?1:.55+.35*Math.sin(t*.6))])}}
   if(q.t<W)for(let i=0;i<3;i++){const a=(q.t*.03+i/3)%1;wring(q.x,0,.5+2.4*a,.8*(1-a))}else if(y>SEA){const n=Math.max(2,Math.ceil((y-SEA+2)/1.3)),f=k=>[q.x+.30*Math.sin(k*5+t*.25)*k,mix(SEA-2,y-1.2,k),0];B(f,k=>1.0*(1-.72*k),n,()=>norm3([.55,.1,1]),0,em+.03);GFX.put(IMUJ,T3(f(1)[0],y-1.5,0,.62,.25*Math.sin(t*.2),0,.15*Math.sin(t*.3)),0,.14);GFX.ribbon([[q.x,SEA+.6,.5],[q.x,mix(SEA,y,.35),.5],[q.x,mix(SEA,y,.75),.5]],k=>1.5*(1-.55*k),k=>[.55,.66,.80,.42*(1-k)]);surge(q.x,.6,10,3,1.8,t,2)}}};
// 등대 앞까지 내달려 멈춘다. L 걸음 동안
const runTo=(b,t,L)=>{const w=b.tw??=(G.tw||tower(-190));w.cr=0;b.D??=TWZ-w.z;if(t<L){const q=t/L;G.halt=Math.max(1e-4,b.D/(.625*L)*(.25+3*q)*(1-q)/(.155*F.sk))}else{G.halt=1e-4;w.z+=(TWZ-w.z)*.06}return w};
// 삼켰던 불빛이 등대로 돌아가는 길. b.d0에서 등불방까지
const giveBack=e=>{const w=e.tw;if(!w||!e.dying||e.dt<=16||e.dt>=80)return;const q=(e.dt-16)/60,D=e.o0||[e.d0[0],e.d0[1],e.d0[2]+2],L=[w.x,w.y+18.8,w.z],P=k=>{const j=clamp(k,0,1);return[mix(D[0],L[0],j),mix(D[1],L[1],j)+4*Math.sin(3.14*j),mix(D[2],L[2],j)]};lightBall(P,q)},
 lightBall=(P,q)=>{const a=P(q);GFX.ribbon([0,1,2,3,4,5].map(i=>P(q-i*.035)),k=>.5*(1-k),k=>[1.6*(1-k),1.2*(1-k),.5*(1-k),-1]);GFX.sp(1,...a,4.2,1.5,1.05,.42,1,0);GFX.sp(1,...a,1.4,2.6,2.2,1.4,1,0)};
BOSSES.imu={nm:'등대를 삼킨 이무기',sb:'불빛을 되찾아야 합니다',next:'yong',hp:4000,sc:40000,rx:2.4,ry:2.3,rz:2.4,col:C3('#1a8a86','#f0b840','#58c8a0','#e02838'),
 // 등대로 내달리다 멈추면, 이무기가 바다에서 탑을 감고 오른다
 enter(b,t){const L=230,w=runTo(b,t,L);b.hoop??=[];b.tl??=[];w.lit=Math.max(0,w.lit-.03);
  if(t==L-70){splashAt(w.x,w.z+8,3);SND.sfx('roar');G.shake=10}b.cl=ease((t-L+66)/126);b.nk=ease((t-L-56)/58);const A=coil(w,1-b.cl),T=[0,F.yc+1.6,IMZ];[b.x,b.y,b.z]=mix3(A,T,b.nk);b.y+=2.5*Math.sin(3.14*b.nk);if(t==L+62){SND.sfx('roar');G.shake=14}return t>=L+118},
 rest(b){slide(b,.8);b.soft=1},
 tick(b){const p=G.p;b.kick=b.kick>.05?b.kick*.9:0;b.hoop??=[];b.tl??=[];b.li=(b.li||0)+((b.soft>1||b.kick>.3?1.5:.12)-(b.li||0))*.10;if(b.on)G.halt=1e-4;
  if(b.dying){b.soft=1;b.rb=null;b.hoop=[];b.tl=[];const w=b.tw;b.cl=1-ease((b.dt-34)/80);b.nk=1-ease((b.dt-10)/46);if(b.dt<4)b.d0=[b.x,b.y,b.z];else if(w){const A=coil(w,1-b.cl);[b.x,b.y,b.z]=mix3(A,b.d0,b.nk)}if(b.dt==4)SND.sfx('roar');if(b.dt==76&&w){w.lit=1;GFX.flash=.5;SND.sfx('bell',3)}return}
  imuStep(b)},
 acts:[orbs,ray,hoops,ray,tails],
 draw(e,t){const w=e.tw,fl=e.fl*.05,cl=e.cl??1,nk=e.nk??1,em=.10+(e.R?.06+.05*Math.sin(t*.2):0),c=e.R?[1.2,.84,.80]:[1,1,1];if(!w)return;const H=[e.x,e.y,e.z],k=e.kick||0,face=(q,p)=>norm3([p[0]-w.x,.55,p[2]-w.z]),rad=q=>1.42*(q<.2?.86+.7*q:1-.38*((q-.2)/.8)**2);
  if(cl>.01){const hot=e.li||0,d=e.dying?Math.sin(t*.9)*.10*nk:0;let ry=clamp(Math.atan2(G.p.x-e.x,22)*.8,-.5,.5),rx=.16-k*.12+(e.rb?.on?-.05:0);
   if(nk>.01){const C=coil(w,0),B=mix3(C,[e.x*.6+w.x*.6+2.2,e.y+3.6,e.z-5.5],nk),D=[C[0]+1.6*nk,C[1]+2.2*nk,C[2]+3.4*nk],A=[e.x,e.y+.2,e.z-1.5*nk],m=mix(.05,.24,nk),sw=q=>.35*Math.sin(t*.06+q*20)*Math.sin(Math.min(1,q/m)*3.14);
    drawImuBody(q=>{if(q<m){const p=bez(A,B,D,C,q/m);p[0]+=sw(q);return p}return coil(w,(q-m)/(1-m))},rad,72,(q,p)=>q<m*.7?norm3([.1,.75,-1]):face(q,p),fl,em)}
   else{const s0=1-cl;drawImuBody(q=>coil(w,mix(s0,1,q)),q=>1.42*(.86-.2*q),Math.ceil(68*cl)+3,face,fl,em)}
   if(nk<1){const A=coil(w,Math.max(0,1-cl)),B=coil(w,Math.max(0,1-cl)+.02),v=facing(A[0]-B[0],A[1]-B[1],A[2]-B[2]);ry=mix(v[0],ry,ease(nk*1.6));rx=mix(v[1],rx,ease(nk*1.6))}
   drawImuHead(e.x,e.y,e.z,1.16*(1+k*.04),ry+d,rx,.04+d+clamp(-e.vx*.7,-.2,.2),e.dying?Math.max(0,1.5-e.dt*.05):hot,fl,em-.06,)}
  giveBack(e);imuShow(e,t,em)}};

/* ---------- 마지막 모습 : 용이 된 이무기 ---------- */
// 쓰러진 이무기가 등대로 돌아간 불빛을 다시 낚아채 여의주로 삼고 용이 된다. 이무기의 공격을 더 빠르게 쓰고, 용오름을 하나 더 부른다
// 용오름의 자리 : s.x는 물 높이에서의 자리, 높이 y에서는 기운 만큼(s.ln) 비켜난다
const SPTV=.205,SPTZ=-31,sptX=(s,y)=>s.x+s.ln*(y-SEA),sptHit=(s,x,y,g=0)=>Math.abs(x-sptX(s,y))<s.s*spR((y-SEA)/SPH/s.s)+.42+g;
// 바다가 끓어오른다. k 0~1
const boil=(x,z,k)=>{if(time%2)return;const a=rnd(6.28),r=rnd(3.4,.6)*(.5+k);part({k:3,x:x+Math.cos(a)*r,y:SEA+.9,z:z+Math.sin(a)*r*.8,vx:Math.cos(a)*.03,vy:rnd(.14,.04)*(.4+k),s:rnd(1.4,.7)*(.5+.7*k),ds:.03,life:rnd(40,24)|0,r:.80,g:.74,b:.66,a:.55,rot:rnd(6),sd:rnd(30)|0});part({x:x+Math.cos(a)*r,y:SEA+.8,z:z+Math.sin(a)*r*.6,s:1.8+2*k,life:20,r:.55*k,g:.36*k,b:.12*k})};
const sptAt=(s,t)=>s.x0+s.A*Math.sin(s.ph+t*s.w); // t걸음째에 있을 자리
// 푸른 불구슬 : 부채와 고리를 번갈아 뱉는다
function fires(b,t,R){const n=R?54:62;slide(b);if(t%n==22){const k=t/n&1;volley(b.x,b.y-.7,b.z+3.4,k?ringP(R?8:6,b.t*.05):fanP(R?7:6),.88,10);b.kick=1;SND.sfx('orb')}return t>n*4+6}
// 용오름 : 여의주를 치켜들어(이때 크게 다친다) 물에서 회오리를 부른다. 회오리는 옆으로 흔들리며 다가온다. 아래로 갈수록 가늘어 사이가 넓다
function twist(b,t,R){const I=R?92:108,n=R?4:3,U=54,k=(t-U)/I|0,u=t-U;slide(b,.5);b.up=ease(t/26)*(1-ease((u-n*I+40)/40));b.soft=t<U+26&&t>8?2:1;
 if(t==6){SND.sfx('roar');if(!b.ts){b.ts=1;toast('용오름 · 물 가까이 낮게 날수록 사이가 넓습니다')}}
 if(u>=0&&u%I==0&&k<n){const W=F.hw,m=Math.max(2,Math.round(W/2.6)),big=k%3==1,N=big?m-(R?0:1):k%3==0&&!k?m:m+1,G0=big?6.8:N>m?4.7:5.2,ph=rnd(6.28),A=rnd(1.7,1.0),w=.030,T=36-SPTZ/SPTV,c=clamp(big?G.p.x:G.p.x*.4+rnd(1.6,-1.6),-W*.5,W*.5)-A*Math.sin(ph+T*w);for(let i=0;i<N;i++)b.sp.push({t:0,k:0,x0:c+(i-(N-1)/2)*G0,A,ph,w,x:0,z:SPTZ,s:big?1.4:1,ln:0});SND.sfx('gust');SND.sfx('blub')}
 if(u>=0&&u%I==(I*.6|0)&&k<n){volley(b.x,b.y-.7,b.z+3.4,R?[[0,0],[-2.6,.4],[2.6,.4]]:[[-1.4,0],[1.4,0]],.88,10);b.kick=1;SND.sfx('orb')}return u>n*I+30&&!b.sp.length}
// 용의 몸이 흐르는 길. k 0 머리, 1 꼬리. b.fr 0 물에서 곧게 솟는 모습, 1 하늘을 헤엄치는 모습
const freeWay=(e,t)=>k=>{const g=ease(k*3.2),a=k*7.4-t*.026,W=wide(7.6,12),A=[e.x+2.4*Math.sin(k*8-t*.07)*Math.min(1,k*4),mix(e.y,SEA-6,Math.min(1,k*1.25)),e.z-1.5-3*k],n=Math.sin(Math.min(1,k/.13)*3.14),
  B=[mix(e.x,W*Math.sin(a+.4),g)*(1-.10*k)+.6*n,e.y+.3+3.0*n+g*(3.6*Math.sin(k*10.5-t*.032+1.1)+1.6+3.2*k),e.z-1.6-3.6*n-12.5*k+2.6*g*Math.cos(a)];B[1]=Math.max(B[1],SEA+2.6);return mix3(A,B,e.fr??1)};
BOSSES.yong={nm:'용이 된 이무기',sb:'등대 불빛을 여의주로 삼으려 합니다',hp:4400,sc:60000,rx:2.5,ry:2.4,rz:2.4,col:C3('#f4a830','#ffe9a0','#ea2a1c','#fff4d8'),
 enter(b,t){b.hoop??=[];b.tl??=[];b.sp??=[];b.oc=10;b.tr=b.th=b.tt=1;b.L??=Math.abs((G.tw?G.tw.z:-190)-TWZ)>2?230:0;const w=runTo(b,t,b.L),u=t-b.L,L=[w.x+3.4,w.y+18.6,w.z+7];b.fr=ease((u-128)/62);b.ob=ease((u-104)/34);b.hp=Math.max(1,b.max*ease((u-104)/80));
  if(u<46){b.x=0;b.y=SEA-9;b.z=-25;boil(0,-25,Math.max(0,u)/46)}
  else{const q=ease((u-46)/66),j=ease((u-134)/60),A=[mix(0,L[0],q)+wide(3.6,5)*Math.sin(q*5.2)*(1-q),mix(SEA-5,L[1],q),mix(-25,L[2],q)];[b.x,b.y,b.z]=mix3(A,[0,F.yc+1.6,IMZ],j);b.y+=2.4*Math.sin(3.14*j)}
  if(u==46){splashAt(0,-25,3);splashAt(-3,-24,2);splashAt(3,-24,2);SND.sfx('roar');SND.sfx('slam');G.shake=16}
  if(u>=100)w.lit=Math.max(0,w.lit-.035);if(u==104){SND.sfx('bell',2);if(!CALM)GFX.flash=.35}if(u==138)SND.sfx('laser');if(u==176){SND.sfx('roar');SND.sfx('thun');G.shake=18;if(!CALM)GFX.flash=.3;b.bo=16;b.bx=rnd(16,-16)}if(u>=204){b.hp=b.max;return true}},
 rest(b){slide(b,.8);b.soft=1},
 tick(b){const p=G.p;b.kick=b.kick>.05?b.kick*.9:0;b.hoop??=[];b.tl??=[];b.sp??=[];b.li=(b.li||0)+((b.soft>1||b.kick>.3?1.5:.35)-(b.li||0))*.10;if(b.on)G.halt=1e-4;if(b.up&&b.at>1e3)b.up=0;if(b.bo>0)b.bo--;
  if(b.dying){b.soft=1;b.rb=null;b.hoop=[];b.tl=[];b.sp=[];b.up=0;const w=b.tw,P=freeWay(b,time);if(b.dt<4){b.d0=[b.x,b.y,b.z];b.o0=[b.x-3.2,b.y-2.6,b.z+2.6]}if(b.dt==4)SND.sfx('roar');b.ob=b.dt<16?1:0;b.y+=.035;if(b.dt==76&&w){w.lit=1;GFX.flash=.5;SND.sfx('bell',3)}
   // 금빛 가루로 흩어져 하늘로 오른다
   b.fade=1-ease((b.dt-54)/50);if(b.dt>30)for(let i=0;i<4;i++){const q=P(Math.random());part({k:i?4:0,x:q[0]+rnd(1.2,-1.2),y:q[1]+rnd(1.2,-1.2),z:q[2],vx:rnd(.05,-.05),vy:rnd(.20,.06),s:i?.06:.26,st:4,life:rnd(60,30)|0,r:2.3,g:1.6,b:.6,dr:.99})}return}
  if(b.on&&b.t%190==0){b.bo=14;b.bx=rnd(20,-20);SND.sfx('thun');if(!CALM)GFX.flash=Math.max(GFX.flash,.10)}
  for(const s of b.sp){s.t++;s.k=ease(s.t/36)*(1-ease((s.z-1.5)/5));s.x=sptAt(s,s.t);s.ln=-1.1*s.A*s.w*Math.cos(s.ph+s.t*s.w);if(s.t>36)s.z+=SPTV;if(s.t==3)splashAt(s.x,s.z,1.4);if(s.t%3==0)part({k:3,x:s.x+rnd(1.3,-1.3),y:SEA+1,z:s.z+.8,vx:rnd(.10,-.10),vy:rnd(.12,.04),vz:SPTV*.8,s:rnd(1.0,.5),ds:.02,life:30,r:.62,g:.74,b:.88,a:.5,rot:rnd(6),sd:rnd(30)|0});if(!p.dead&&Math.abs(s.z)<.9&&sptHit(s,p.x,p.y))die();if(s.z>7)s.dead=1}b.sp=b.sp.filter(s=>!s.dead);
  imuStep(b)},
 acts:[fires,twist,function ray2(b,t,R){const C=62+RAYT[1]+66;if(t%C==8&&t<C*(R?4:3)){volley(b.x,b.y-.7,b.z+3.4,fanP(R?5:3),.88,10);b.kick=1;SND.sfx('orb')}return ray(b,t,R?2:1)},function hoops2(b,t){return hoops(b,t,2)},function tails2(b,t){return tails(b,t,2)}],
 draw(e,t){const w=e.tw,fl=e.fl*.05,em=.12+(e.R?.05+.05*Math.sin(t*.2):0),k=e.kick||0,fr=e.fr??1,al0=GFX.al,fd=e.fade??1;if(!w)return;
  // 먹구름 속의 번개
  if(e.bo>0){const a=e.bo/16,x=e.bx,P=[...Array(9)].map((_,i)=>[x+2.6*Math.sin(i*7.3+x)*(i&1?1:-1)*(i?1:0),mix(34,SEA+2,i/8),-95]);GFX.ribbon(P,()=>2.2*a,()=>[.30*a,.40*a,.9*a,-1]);GFX.ribbon(P,()=>.22,()=>[1.8*a,1.9*a,2.6*a,-1])}
  if(e.y>SEA-7){const f=freeWay(e,t),r=q=>1.48*(q<.16?.80+1.1*q:1-.46*((q-.16)/.84)**2),d=e.dying?Math.sin(t*.9)*.10:0,face=(q,p)=>norm3([.12*Math.sin(q*9+t*.03),mix(.35,1,fr),mix(-1,-.35,fr)]);GFX.al=al0*fd;
   drawYong(f,r,Math.round(mix(40,66,fr)),face,fl,em);if(fr>.3){const T=f(1),S=f(.975),v=facing(T[0]-S[0],T[1]-S[1],T[2]-S[2]);GFX.put(IMUJ,T3(T[0],T[1],T[2],1.0,v[0],v[1]+1.571,.2*Math.sin(t*.1)),fl,.12,1.5,1.05,.5)}
   // 다리 넷. 오른 앞발이 여의주를 쥔다
   const leg=(q,s,W)=>{const A=f(q);A[1]-=.7;A[0]+=s*.8;const E=[mix(A[0],W[0],.5)+s*1.1,mix(A[1],W[1],.5)-.5,mix(A[2],W[2],.5)-.9];drawYong(poly([A,E,W]),u=>.62-.20*u,5,()=>[s*.4,.3,-1],fl,em);GFX.put(CLAW,T3(W[0],W[1],W[2],.95,s*-.25,.35,s*.3),fl,.10+em)},up=e.up||0,O=[e.x-3.2-.3*up,e.y-2.6+5.2*up+.25*Math.sin(t*.07),e.z+1.4];
   if(fr>.05){leg(.10,-1,mix3(f(.10),O,fr));leg(.12,1,mix3(f(.12),[e.x+3.6,e.y-2.0+.5*Math.sin(t*.06+1),e.z-.2+.7*Math.cos(t*.06)],fr));const H=f(.46);for(const s of[-1,1])leg(.46,s,[H[0]+s*2.6,H[1]-3.0+.4*Math.sin(t*.05+s),H[2]+1.6])}
   const ry=clamp(Math.atan2(G.p.x-e.x,22)*.8,-.5,.5)*fr;drawImuHead(e.x,e.y,e.z,1.22*(1+k*.04),ry+d,mix(-1.0,.14-k*.12+(e.rb?.on?-.05:0),fr),.04+d+clamp(-e.vx*.7,-.2,.2),e.dying?0:(e.rb?1.4:.3+k),fl,em-.06,YONH);GFX.al=al0;
   // 여의주 : 등대의 불빛
   if(e.ob>.02&&!(e.dying&&e.dt>15)){const o=e.ob,li=(.55+.5*(e.li||0))*o,P=[O[0],O[1]+.1,O[2]+1.5];if(fr>.4||!w.lit){const L=[w.x,w.y+18.8,w.z],q=ease(fr*1.5),B=mix3(L,P,q);GFX.put(YORB,T3(B[0],B[1],B[2],.86*o,t*.03,t*.02),0,.30+.25*(e.li||0),1.05,.92,.62);GFX.sp(1,...B,2.5+1.5*up,.80*li,.50*li,.16*li,1,0);for(let i=0;i<5;i++){const a=t*.09+i*1.257;GFX.sp(1,B[0]+Math.cos(a)*1.1,B[1]+.5+Math.sin(a)*.5+((t*.02+i*.2)%1)*1.3,B[2],.40,1.7*li,.75*li,.16*li,1,0)}}}}
  for(const s of e.sp||[])if(s.k>.03)drawSpout(s,t);
  giveBack(e);imuShow(e,t,em)}};

/* ---------- 구간 : 표를 적는 법은 stageone.js와 같다. 코끼리바위와 촛대바위가 지나는 동안에는 적을 비워 둔다 ---------- */
const STK='촛대바위 · 사이로 지나거나 낮은 바위는 위로 넘습니다';
STAGES.push({name:'등대 바다',ob:'등대 바다를',next:['등대 곶','문어가 물속으로 물러가고, 등대 불빛이 바다를 쓸고 지나갑니다'],mid:'octo',boss:'imu',last:'yong',songs:['D','octo','L','imu','yong'],L:COAST,env:['night','night2','night2'],rush:'달빛 물길 질주 · 돌고래와 나란히 날아갑니다',cp:[[1,64,'보스']],tick:()=>COAST.tick(),half:()=>COAST.half(),
 sp:[[[0,1],[SEAR[0]-2,1],[SEAR[0],2.4],[SEAR[1],2.4],[SEAR[1]+2,1]],[[0,1],[13,1],[15,1.6],[23.5,1.6],[25.5,1],[45,1],[47,1.8],[55,1.8],[57,1]]],
 ev:[[[25.5,'hole',.05],
   [43.6,'stack',[[-.70],[.35]],STK],[45.2,'stack',[[.05,1.5]]],[46.0,'gift',-.55,-.3],[46.6,'stack',[[-.55,1.5],[.80]]],[48.2,'span'],[49.0,'stack',[[-.15],[.95,1.5]]],[50.4,'stack',[[.50,1.5],[-.85]]],[51.2,'gift',-.1,.2],[52.0,'stack',[[-.35,1.5]]],[53.4,'stack',[[.10],[-.95,1.5]]]],
  [[16.6,'stack',[[0,1.5]],STK],[18.2,'stack',[[-.65,1.5],[.65]]],[19.0,'gift',.1,-.4],[19.8,'stack',[[.30,1.5],[-.90]]],[21.4,'stack',[[-.55,1.5],[.85]]],[23.1,'stack',[[.6],[-.6]]],
   [48.4,'stack',[[-.62,1.5],[.62]]],[50.4,'hole',-.25],[52.4,'stack',[[.25,1.5]]],[53.2,'gift',-.45,0],[54.0,'stack',[[-.35,1.5],[.85,1.5]]]]],
 w:[[[3,'y',6,'leap'],[7,'q',2,'jet'],[10,'b',1,'carry'],[12.5,'y',7,'leap'],[16.5,'m',3,'rise'],
   [27.5,'q',2,'jet'],[30,'j',1,'cage'],[31.5,'b',1,'carry'],[33,'m',4,'rise'],[36.5,'y',7,'leap'],
   [47.5,'y',7,'leap'],[55.5,'j',1,'cage'],[56.5,'q',3,'jet'],[59.5,'y',8,'leap']],
  [[2.5,'a',2,'curl'],[5.5,'v',2,'puff'],[9,'b',1,'carry'],[10,'y',8,'leap'],
   [26,'a',3,'curl'],[28.5,'j',1,'cage'],[29.5,'v',3,'puff'],[33.5,'m',4,'rise'],[36.5,'b',1,'carry'],[38.5,'q',3,'jet'],[42,'a',3,'curl'],
   [56.5,'y',8,'leap'],[58,'v',2,'puff'],[59,'b',1,'carry'],[60.5,'a',4,'curl']]],len:[62.5,65]});
