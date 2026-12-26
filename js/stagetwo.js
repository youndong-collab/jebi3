'use strict';
/* 장터 마을의 적과 보스 : 큰바람에 날아오른 장터의 물건들
   h 고무신, u 장터 파라솔, g 엿가위, w 수박, p 뻥튀기 과자. 중간 보스 cock 장닭, 보스 popper 뻥튀기 대포 */
// 고무신 : 코가 살짝 들린 신 한 짝
const SHOE=['#26282e','#e4e0d4'].map((c,k)=>{const M=new Mesh(24),o=FC(c,'#900010'),i=FC(k?'#c8a888':'#5a3a34','#200000'),f=z=>(z<-.2?.30+.10*Math.sin((z+1.15)/.95*1.7):.36-.05*Math.sin((z+.2)*2.4))*Math.sqrt(Math.max(0,1-Math.max(0,(-z-.75)/.42)**2))*Math.sqrt(Math.max(0,1-Math.max(0,(z-.62)/.30)**2));
  M.surf(18,10,(u,v)=>{const z=-1.16+u*2.07,a=(v-.5)*3.35,r=f(z)+.012,up=z<-.75?(.75+z)**2*1.5:0;return[Math.sin(a)*r,-Math.cos(a)*.26+.12+up*.9,z]},o);
  M.surf(8,8,(u,v)=>{const z=-1.16+u*.92,a=(v-.5)*3.0,r=f(z)+.012,up=z<-.75?(.75+z)**2*1.5:0;return[Math.sin(a)*r,.10+Math.cos(a)*.16*Math.min(1,u*2.4)+up*.9,z]},o);
  M.surf(8,8,(u,v)=>{const z=-.30+u*1.16,x=(v*2-1)*f(z)*.90;return[x,.05,z]},i);tube(M,[...Array(17)].map((_,j)=>{const a=j/16*6.283,z=.29+Math.cos(a)*.60;return[Math.sin(a)*f(clamp(z,-.3,.88))*.98,.17,z]}),.045,o,5);return M});
// 파라솔 : 펴진 모습과 접힌 모습
const PRS=(()=>{const M=new Mesh(20),C=['#d8322c','#e6dcc4','#2566c0','#e6dcc4','#e8a020','#e6dcc4','#2f9a54','#e6dcc4'].map(c=>FC(c,'#400900'));MART.cone(M,.15,1.5,.72,C);M.box(0,-.55,0,.09,2.7,.09,FC('#c8ccd0','#a00080'));M.lathe(0,.80,0,[[.12,0],[.16,.10],[0,.24]],8,FC('#e8a020','#900000'));return M})(),
  PRC=(()=>{const M=new Mesh(20),C=['#d8322c','#e6dcc4','#2566c0','#e6dcc4','#e8a020','#e6dcc4','#2f9a54','#e6dcc4'].map(c=>FC(c,'#400900'));for(let i=0;i<8;i++){const a=i/8*6.283,b=(i+1)/8*6.283,P=(g,r,y)=>[Math.sin(g)*r,y,Math.cos(g)*r];M.face([P(a,.34,-.55),P(b,.34,-.55),P((a+b)/2,.04,.95)],C[i])}M.box(0,-.55,0,.09,2.7,.09,FC('#c8ccd0','#a00080'));return M})();
// 엿가위 : 넓적한 무쇠 가위. 한쪽씩 따로 움직인다
const SCA=(()=>{const M=new Mesh(24),s=FC('#5c626c','#a00060'),d=FC('#d4d8de','#b00080'),r=FC('#c8281e','#500000');M.plate([[-.10,.05],[.16,.05],[.36,-.45],[.34,-1.25],[.10,-1.72],[-.06,-1.62],[-.08,-.6]],.05,.09,s,d);tube(M,[[.02,0,0],[.12,0,.40],[.30,0,.72]],.085,s,7);tube(M,[...Array(15)].map((_,i)=>{const a=i/14*6.283;return[.42+Math.sin(a)*.32,0,1.06+Math.cos(a)*.40]}),.085,s,7);tube(M,[...Array(8)].map((_,i)=>{const a=-.9+i/7*1.8;return[.42+Math.sin(a)*.32,0,1.06+Math.cos(a)*.40]}),.115,r,7);return M})(),SCB=mirror(SCA,24),
  RIV=new Mesh(24).lathe(0,-.10,0,[[0,.28],[.14,.26],[.16,.14],[.16,0]],10,FC('#d8a848','#c000e0'));
// 수박 : 쩍 갈라진 붉은 입
const MELON=(()=>{const M=new Mesh(20),T=ATLAS.tile(256,128,(x,w,h)=>{x.fillStyle='#2f8a34';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){x.strokeStyle='#123f1c';x.lineWidth=9;x.beginPath();for(let j=0;j<=12;j++){const X=(i+.5)*w/9+Math.sin(j*2.1+i)*6,Y=j*h/12;j?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}},'#a00000'),F=ATLAS.tile(128,128,(x,w,h)=>{x.fillStyle='#e4ecc8';x.fillRect(0,0,w,h);x.fillStyle='#e0302e';x.beginPath();x.ellipse(w/2,h/2,w*.44,h*.42,0,0,7);x.fill();x.fillStyle='#f0605a';x.beginPath();x.ellipse(w/2,h*.40,w*.30,h*.18,0,0,7);x.fill();x.fillStyle='#1c0c08';for(let i=0;i<9;i++){const a=i*.698;x.beginPath();x.ellipse(w/2+Math.cos(a)*w*.28,h/2+Math.sin(a)*h*.26,4,7,a,0,7);x.fill()}},'#a00600');
  M.surf(14,22,(u,v)=>{const p=.03+u*3.08,q=(v+.5)*6.28318,z=Math.sin(p)*Math.cos(q),y=Math.cos(p),k=z<-.55&&y<.02&&y>-.62?.80:1;return[Math.sin(p)*Math.sin(q)*.98,y*.92,z*k]},T,(u,v)=>[v,u]);M.surf(4,16,(u,v)=>{const a=v*6.283;return[Math.sin(a)*u*.62,-.28+Math.cos(a)*u*.24,-.90-.06*(1-u)]},F,(u,v,p)=>[.5+p[0]/1.3,.5-(p[1]+.28)/.55]);
  for(const s of[-1,1]){ball(M,s*.32,.28,-.86,.19,.17,.12,white,6,9);ball(M,s*.28,.26,-.96,.085,.09,.05,dark,5,7);tube(M,[[s*.12,.38,-.98],[s*.52,.60,-.82]],.055,FC('#123f1c','#400000'),5)}tube(M,[[0,.88,0],[.05,1.1,.05],[.22,1.2,.12]],.06,FC('#6f8a3a','#300000'),6);return M})();
// 뻥튀기 과자 : 우툴두툴한 둥근 판
const PUFFC=(()=>{const M=new Mesh(60),T=ATLAS.tile(128,128,(x,w,h)=>{x.fillStyle='#d8c08c';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){const X=rnd(w),Y=rnd(h),r=rnd(7,4);x.fillStyle='#a8864a';x.beginPath();x.arc(X+1,Y+1.5,r,0,7);x.fill();x.fillStyle=['#efe0b8','#e6d2a0','#f4e8c8'][i%3];x.beginPath();x.arc(X,Y,r*.86,0,7);x.fill()}},'#300400');M.surf(10,20,(u,v)=>{const p=.03+u*3.08,a=v*6.283,r=1+.035*Math.sin(a*9);return[Math.sin(p)*Math.sin(a)*r,Math.sin(p)*Math.cos(a)*r,Math.cos(p)*.17]},T,(u,v,p)=>[.5+p[0]/2.2,.5+p[1]/2.2]);return M})();
// 강냉이 한 알 : 대포가 쏘는 탄
const CORN=(()=>{const M=new Mesh(60),a=FC('#f0e2b4','#300900'),b=FC('#e0a838','#400900');for(const[x,y,z,r]of[[0,0,0,.40],[.32,.12,.05,.30],[-.30,.10,.1,.30],[.05,.34,-.05,.30],[.08,-.32,.06,.28],[-.05,.05,.34,.28]])ball(M,x,y,z,r,r*.92,r,a,5,8);ball(M,.02,-.05,-.30,.20,.18,.16,b,5,7);return M})();
/* ---------- 중간 보스 : 장닭 ---------- */
const CK=(()=>{const M=new Mesh(3),b=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c8501c');g.addColorStop(.5,'#8c2414');g.addColorStop(1,'#3a1418');x.fillStyle=g;x.fillRect(0,0,w,h);for(let j=0;j<10;j++)for(let i=0;i<10;i++){x.strokeStyle='#0004';x.lineWidth=2;x.beginPath();x.arc((i+.5*(j&1))*w/10,j*h/10,w/18,0,3.14);x.stroke()}},'#700000'),nk=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e88a1c');g.addColorStop(.7,'#e8a838');g.addColorStop(1,'#b8501c');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.strokeStyle=i&1?'#a8481a':'#f8cc60';x.lineWidth=2;const X=rnd(w),Y=rnd(h);x.beginPath();x.moveTo(X,Y);x.lineTo(X+rnd(4,-4),Y+26);x.stroke()}},'#800000'),cb=FC('#d41c1c','#900a00'),y=FC('#eab02a','#800000'),dk=FC('#143a34','#d00040'),db=FC('#1c2c5c','#d00040'),lg=FC('#d89a28','#700000');
  ball(M,0,0,.25,1.35,1.30,1.75,b,14,20);M.surf(12,18,(u,v)=>{const a=v*6.283,r=mix(.58,1.42,u**1.4)*(1+.05*Math.sin(a*9)*u),q=1-u;return[Math.sin(a)*r,mix(-.05,2.55,q)+Math.cos(a)*r*.28*u,mix(-.42,-1.45,q**.8)-Math.cos(a)*r*.92*(u<1?1:1)*.9+.28*u]},nk,(u,v)=>[v,u]);ball(M,0,2.75,-1.42,.60,.58,.64,nk,10,14);
  // 볏, 턱볏, 부리, 눈
  M.surf(10,8,(u,v)=>{const a=(v-.5)*3.0,k=[.0,.45,.30,.72,.44,.95,.52,.92,.46,.60,.0],q=u*10,i=Math.min(9,q|0),h=mix(k[i],k[i+1],q-i);return[Math.sin(a)*.13,3.10+(Math.cos(a)>0?Math.cos(a)*h*1.05:0),-2.0+u*1.45]},cb);for(const s of[-1,1]){ball(M,s*.20,1.95,-1.98,.17,.42,.15,cb,7,9);ball(M,s*.44,2.88,-1.78,.20,.20,.14,FC('#f8e890','#603000'),7,10);ball(M,s*.46,2.86,-1.91,.095,.12,.05,dark,5,8);tube(M,[[s*.16,3.02,-2.04],[s*.66,3.24,-1.72]],.075,FC('#7a1a10','#400000'),6);ball(M,s*.52,2.62,-1.62,.10,.26,.24,cb,6,8)}
  M.surf(6,8,(u,v)=>{const a=v*6.283,r=.27*(1-u*.95);return[Math.sin(a)*r,2.68+Math.cos(a)*r*.75-.22*u*u,-1.95-.72*u]},y);
  // 꼬리깃
  for(let i=0;i<11;i++){const o=(i-5)/5,h=3.0-Math.abs(o)*1.1,W=.17,P=k=>[o*(.5+1.7*k)+0,.5+h*Math.sin(Math.min(1,k*1.05)*2.0)*1.0,1.55+k*1.35+.75*Math.sin(k*1.8)],c=[dk,db,FC('#0f5a4a','#e00060')][i%3];M.surf(9,3,(u,v)=>{const p=P(u),s=(v*2-1)*W*Math.sin(Math.PI*clamp(u*.86+.12,0,1))**.6;return[p[0]+s*1.6,p[1]-Math.abs(s)*.4,p[2]]},c)}
  // 다리와 며느리발톱
  for(const s of[-1,1]){ball(M,s*.62,-1.10,.15,.42,.60,.48,b,7,10);tube(M,[[s*.62,-1.5,.12],[s*.66,-2.35,-.10]],.13,lg,7);for(const[a,l]of[[-.5,.62],[0,.75],[.5,.62],[3.14,.4]])tube(M,[[s*.66,-2.35,-.10],[s*.66+Math.sin(a)*l*.7,-2.42,-.10-Math.cos(a)*l*.7],[s*.66+Math.sin(a)*l,-2.62,-.10-Math.cos(a)*l]],.075,lg,6)}return M})(),
  CKW=(()=>{const M=new Mesh(3),a=FC('#a8361a','#700000'),b=FC('#1a4a44','#d00040'),c=FC('#e09a30','#700000');for(let i=0;i<8;i++){const k=i/7,A=.45-k*1.35,L=2.9-1.35*k,X=1.0+.12*i,C=Math.cos(A),S=-Math.sin(A);M.plate([[X,.1+k*.8],[X+C*L*.6-S*.24,.1+k*.8+S*L*.6-C*.05],[X+C*L,.1+k*.8+S*L],[X+C*L*.6+S*.2,.1+k*.8+S*L*.6+.34]],x=>.35+(x-1)*.20-k*.12,.05,i<5?b:a)}for(let i=0;i<5;i++)M.plate([[.9+i*.22,-.35+i*.05],[1.7+i*.30,-.45+i*.10],[2.0+i*.22,.10+i*.10],[1.0+i*.22,.45+i*.05]],x=>.52+(x-1)*.20,.06,i&1?a:c);return M})(),CKL=mirror(CKW,3);
/* ---------- 보스 : 뻥튀기 대포 ---------- */
const PG=(()=>{const M=new Mesh(3),ir=ATLAS.tile(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a4e56');g.addColorStop(.5,'#34373e');g.addColorStop(1,'#5a3a2c');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.5;for(let i=0;i<240;i++){x.fillStyle=['#5c6068','#23252a','#8a4a28'][i%3];x.fillRect(rnd(w),rnd(h),rnd(9,2),rnd(4,1))}x.globalAlpha=1;x.fillStyle='#1c1e22';for(const v of[.18,.5,.82])x.fillRect(0,h*v,w,5);x.fillStyle='#8a9098';for(const v of[.2,.52,.84])for(let i=0;i<20;i++){x.beginPath();x.arc((i+.5)*w/20,h*v,3,0,7);x.fill()}},'#a000b0'),st=FC('#80868e','#c000d0'),dk=FC('#2a2c32','#a000a0'),rd=FC('#c02a1e','#700000'),wd=wood;
  // 배가 부른 무쇠 통. 축은 z, 앞(+z)이 뚜껑
  const R=[[-2.9,.0],[-2.85,.70],[-2.2,1.15],[-1.2,2.05],[-.2,2.40],[.8,2.15],[1.5,1.62],[1.95,1.50],[2.05,1.62]];M.surf(24,30,(u,v)=>{const q=clamp(u,0,1)*(R.length-1),i=Math.min(R.length-2,q|0),k=q-i,a=v*6.28318,r=mix(R[i][1],R[i+1][1],ease(k)*.5+k*.5),z=mix(R[i][0],R[i+1][0],k);return[Math.sin(a)*r,Math.cos(a)*r,z]},ir,(u,v)=>[v,u]);
  tube(M,[...Array(25)].map((_,i)=>[Math.sin(i/24*6.283)*1.66,Math.cos(i/24*6.283)*1.66,2.0]),.16,st,7);for(let i=0;i<10;i++){const a=i*.6283;ball(M,Math.sin(a)*1.68,Math.cos(a)*1.68,2.14,.11,.11,.10,FC('#c8a048','#c000d0'),5,7)}
  // 받침, 바퀴, 불통
  for(const s of[-1,1]){tube(M,[[s*2.0,-.2,-1.0],[s*2.35,-2.9,-1.7]],.15,dk,6);tube(M,[[s*2.0,-.2,-.2],[s*2.35,-2.9,.9]],.15,dk,6);tube(M,[[s*2.35,-2.7,-1.6],[s*2.35,-2.7,.9]],.11,dk,6);for(const z of[-1.7,.95]){tube(M,[...Array(17)].map((_,i)=>[s*2.42,-3.0+Math.cos(i/16*6.283)*.62,z+Math.sin(i/16*6.283)*.62]),.13,dk,6);for(let i=0;i<3;i++){const a=i*1.047;tube(M,[[s*2.42,-3.0+Math.cos(a)*.6,z+Math.sin(a)*.6],[s*2.42,-3.0-Math.cos(a)*.6,z-Math.sin(a)*.6]],.05,rd,5)}}}
  M.box(0,-2.95,-.35,3.4,.62,2.3,FC('#3a3430','#600040'));M.box(0,-2.62,-.35,3.0,.10,1.9,FC('#ff7a20','#00ff00'));
  // 압력계 받침과 굴뚝, 김 빠지는 꼭지
  tube(M,[[0,1.9,.9],[0,2.75,1.15]],.14,st,7);tube(M,[[-.95,1.9,-.6],[-1.05,2.9,-.7],[-1.35,3.25,-.7]],.15,st,7);return M})(),
  // 압력계 : 바늘은 따로 돈다
  PGD=(()=>{const M=new Mesh(3),T=ATLAS.tile(128,128,(x,w,h)=>{x.fillStyle='#ece6d4';x.fillRect(0,0,w,h);x.lineWidth=13;for(const[a,b,c]of[[2.36,4.2,'#3a9a4a'],[4.2,5.6,'#e0a828'],[5.6,7.07,'#d0281e']]){x.strokeStyle=c;x.beginPath();x.arc(w/2,h/2,w*.36,a,b);x.stroke()}x.strokeStyle='#1a1a20';x.lineWidth=3;for(let i=0;i<=10;i++){const a=2.36+i*.471;x.beginPath();x.moveTo(w/2+Math.cos(a)*w*.42,h/2+Math.sin(a)*h*.42);x.lineTo(w/2+Math.cos(a)*w*.32,h/2+Math.sin(a)*h*.32);x.stroke()}x.fillStyle='#1a1a20';x.font='900 20px "Malgun Gothic",sans-serif';x.textAlign='center';x.fillText('압력',w/2,h*.86)},'#600600');M.surf(3,24,(u,v)=>{const a=v*6.283;return[Math.sin(a)*u*.86,Math.cos(a)*u*.86,.10]},T,(u,v,p)=>[.5+p[0]/1.76,.5-p[1]/1.76]);tube(M,[...Array(25)].map((_,i)=>[Math.sin(i/24*6.283)*.90,Math.cos(i/24*6.283)*.90,.06]),.12,FC('#c8a048','#d000e0'),7);M.surf(1,16,(u,v)=>{const a=v*6.283;return[Math.sin(a)*.9*(1-u*.4),Math.cos(a)*.9*(1-u*.4),-.02-u*.25]},FC('#4a4e56','#a000b0'));return M})(),
  PGN=new Mesh(4).face([[-.07,-.12,.16],[.07,-.12,.16],[.02,.70,.16],[-.02,.70,.16]],FC('#d01c14','#602000')),
  // 뚜껑 얼굴 : 다물었을 때와 "뻥!" 하고 벌렸을 때
  PGF=[0,1].map(op=>{const M=new Mesh(3),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.45,10,w/2,h/2,w*.55);g.addColorStop(0,'#6a7078');g.addColorStop(.75,'#464a52');g.addColorStop(1,'#2a2c32');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.25;for(let i=0;i<120;i++){x.fillStyle=i&1?'#9aa0a8':'#7a4428';x.fillRect(rnd(w),rnd(h),rnd(10,2),rnd(3,1))}x.globalAlpha=1;
      if(op){const f=x.createRadialGradient(w/2,h*.62,6,w/2,h*.56,w*.50);f.addColorStop(0,'#fff2b8');f.addColorStop(.38,'#ffb03a');f.addColorStop(.70,'#d8481a');f.addColorStop(1,'#2a0c08');x.fillStyle=f;x.fillRect(0,0,w,h);x.lineCap=x.lineJoin='round';for(const[c,k]of[['#2a0a08',.075],['#fff6d8',.036]]){x.strokeStyle=c;x.lineWidth=w*k;for(const s of[-1,1]){const X=w/2+s*w*.19;x.beginPath();x.moveTo(X+s*w*.09,h*.27);x.lineTo(X-s*w*.08,h*.35);x.lineTo(X+s*w*.09,h*.43);x.stroke()}}x.fillStyle='#3a0c08';x.beginPath();x.ellipse(w/2,h*.68,w*.13,h*.10,0,0,7);x.fill()}
      else for(const s of[-1,1]){const X=w/2+s*w*.185;x.fillStyle='#16080a';x.beginPath();x.ellipse(X,h*.36,w*.135,h*.115,0,0,7);x.fill();x.fillStyle='#ffd24a';x.beginPath();x.ellipse(X,h*.37,w*.112,h*.092,0,0,7);x.fill();x.fillStyle='#b8160e';x.beginPath();x.arc(X-s*w*.02,h*.38,w*.055,0,7);x.fill();x.fillStyle='#120404';x.beginPath();x.arc(X-s*w*.02,h*.38,w*.026,0,7);x.fill();x.fillStyle='#16181c';x.beginPath();x.moveTo(w/2+s*w*.03,h*.36);x.lineTo(w/2+s*w*.38,h*.15);x.lineTo(w/2+s*w*.40,h*.25);x.lineTo(w/2+s*w*.05,h*.43);x.fill();x.fillStyle='#c8582c';x.globalAlpha=.55;x.beginPath();x.ellipse(w/2+s*w*.33,h*.56,w*.07,h*.045,0,0,7);x.fill();x.globalAlpha=1}
      if(!op){x.fillStyle='#0c0406';x.beginPath();x.moveTo(w*.22,h*.64);x.quadraticCurveTo(w*.5,h*.72,w*.78,h*.64);x.quadraticCurveTo(w*.74,h*.88,w*.5,h*.88);x.quadraticCurveTo(w*.26,h*.88,w*.22,h*.64);x.fill();x.fillStyle='#e8dcc0';for(let i=0;i<7;i++){const u=.275+i*.066,k=Math.abs(i-3);x.fillRect(w*u,h*(.700-k*.009),w*.056,h*.050);x.fillRect(w*u,h*(.815-k*.012),w*.056,h*.045)}x.fillStyle='#ff8a24';x.fillRect(w*.30,h*.757,w*.40,h*.040)}},
      (x,w,h)=>{if(op){const f=x.createRadialGradient(w/2,h*.62,6,w/2,h*.56,w*.50);f.addColorStop(0,'#00b000');f.addColorStop(.6,'#006000');f.addColorStop(1,'#200000');x.fillStyle=f;x.fillRect(0,0,w,h);return}x.fillStyle='#900090';x.fillRect(0,0,w,h);x.fillStyle='#206000';for(const s of[-1,1]){x.beginPath();x.ellipse(w/2+s*w*.185,h*.37,w*.112,h*.092,0,0,7);x.fill()}x.fillStyle='#00d000';x.fillRect(w*.30,h*.757,w*.40,h*.040)});
    M.surf(8,30,(u,v)=>{const a=v*6.28318,r=1.60*u;return[Math.sin(a)*r,Math.cos(a)*r,op?1.96+.10*u*u:2.02+.46*(1-u*u)]},T,(u,v,p)=>[.5+p[0]/3.3,.5-p[1]/3.3]);if(!op)M.surf(5,30,(u,v)=>{const a=-v*6.28318,r=1.60*u;return[Math.sin(a)*r,Math.cos(a)*r,1.94-.10*(1-u*u)]},FC('#5a3226','#301000'),0);return M}),
  // 옆에 달린 손잡이 바퀴와 곡식 자루
  PGW=(()=>{const M=new Mesh(3),r=FC('#c02a1e','#800000'),s=FC('#80868e','#c000d0');tube(M,[...Array(21)].map((_,i)=>[0,Math.cos(i/20*6.283)*1.15,Math.sin(i/20*6.283)*1.15]),.13,r,7);for(let i=0;i<5;i++){const a=i*1.2566;tube(M,[[0,0,0],[0,Math.cos(a)*1.1,Math.sin(a)*1.1]],.07,s,5)}tube(M,[[-1.0,0,0],[.12,0,0]],.17,s,7);tube(M,[[0,1.15,0],[.75,1.15,0]],.10,wood,6);return M})(),
  SACK=['쌀','옥수수'].map((nm,k)=>{const M=new Mesh(6),T=ATLAS.tile(256,128,(x,w,h)=>{x.fillStyle='#c8ae7c';x.fillRect(0,0,w,h);x.globalAlpha=.35;x.lineWidth=1;for(let i=0;i<64;i++){x.strokeStyle=i&1?'#8a6c3c':'#e8d4a4';x.beginPath();x.moveTo(i*4,0);x.lineTo(i*4,h);x.moveTo(0,i*2);x.lineTo(w,i*2);x.stroke()}x.globalAlpha=1;x.fillStyle=k?'#b8601c':'#a8281c';x.textAlign='center';x.textBaseline='middle';x.font=`900 ${k?27:52}px "Malgun Gothic",sans-serif`;for(const u of[.25,.75])x.fillText(nm,w*u,h*.56)},'#200000');M.surf(14,20,(u,v)=>{const a=v*6.283,r=[.05,.42,.30,.62,.86,.96,.98,.92,.70,.05],q=clamp(u,0,1)*9,i=Math.min(8,q|0),R=mix(r[i],r[i+1],q-i)*(1+.05*Math.sin(a*3+k)*Math.sin(u*3.1)),y=[1.45,1.38,1.05,.86,.5,.1,-.35,-.75,-1.0,-1.05];return[Math.sin(a)*R,mix(y[i],y[i+1],q-i),Math.cos(a)*R*.86]},T,(u,v)=>[v,u]);tube(M,[...Array(13)].map((_,i)=>[Math.sin(i/12*6.283)*.33,1.05,Math.cos(i/12*6.283)*.31]),.07,FC('#7a5024','#200000'),6);return M});
// 어지러울 때 머리 위를 도는 별
const STAR=(()=>{const M=new Mesh(8),P=[...Array(10)].map((_,i)=>{const a=i*.62832,r=i&1?.44:1;return[Math.sin(a)*r,Math.cos(a)*r]});M.plate(P,-.14,.28,FC('#ffcf2e','#c01800'));return M})();
/* ---------- 그리기 ---------- */
// 엿가위 : op 벌어진 정도
const drawScis=(x,y,z,s,ry,rx,rz,op,fl=0)=>{const m=T3(x,y,z,s,ry,rx,rz);GFX.put(SCA,M4.mul(m,T3(0,.05,0,1,op)),fl,.10);GFX.put(SCB,M4.mul(m,T3(0,-.05,0,1,-op)),fl,.10);GFX.put(RIV,m,fl,.10)};
// w 날개를 든 정도, fl 맞은 빛, em 스스로 내는 빛, c 빛깔
const drawCock=(x,y,z,s,ry,rx,rz,w,fl=0,em=0,c)=>{for(const[m,d]of[[CK,0],[CKW,w],[CKL,-w]])GFX.put(m,T3(x,y,z,s,ry,rx,rz+d),fl,em,...(c||[1,1,1]))};
// 자리 (a,b,c)를 물체의 방향에 맞춰 옮긴다
const at3=(x,y,z,s,ry,rx,a,b,c)=>{const C=Math.cos(rx),S=Math.sin(rx),v=b*C-c*S,w=b*S+c*C;return[x+(a*Math.cos(ry)+w*Math.sin(ry))*s,y+v*s,z+(-a*Math.sin(ry)+w*Math.cos(ry))*s]};
// oa 뚜껑이 열린 각도, pr 압력 0~1, sp 손잡이의 각도, hot 불통의 세기
const drawPop=(x,y,z,s,ry,rx,oa,pr,sp,em=0,fl=0,c,hot=0)=>{const m=T3(x,y,z,s,ry,rx),P=(a,b,c)=>at3(x,y,z,s,ry,rx,a,b,c);GFX.put(PG,m,fl,.06+em,...(c||[1,1,1]));GFX.put(PGF[0],oa>.02?M4.mul(M4.mul(m,T3(-1.66,0,2,1,-oa)),T3(1.66,0,-2)):m,fl,.12+em,...(c||[1,1,1]));if(oa>.02)GFX.put(PGF[1],m,fl,.34+em);const g=P(0,3.35,1.3);GFX.put(PGD,T3(...g,s*.95,ry,rx),0,.10);GFX.put(PGN,T3(...g,s*.95,ry,rx,2.3-pr*4.6),0,.2);GFX.put(PGW,T3(...P(2.75,.1,-.9),s*.95,ry,sp),0,.08);GFX.put(SACK[0],T3(...P(-3.15,-.5,.7),s*.9,ry-1.45,rx,.06));GFX.put(SACK[1],T3(...P(3.15,-1.5,1.0),s*.9,ry-1.70,rx,-.06));
  for(let i=0;i<7;i++){const p=P((i-3)*.42,-2.35,-.1);GFX.ribbon([p,[p[0],p[1]+.5*s,p[2]],[p[0]+Math.sin(time*.2+i)*.1,p[1]+(1.0+.4*Math.sin(time*.3+i*2)+hot*1.1)*s,p[2]]],k=>.22*s*(1-k),k=>[1.9,.62*(1-k*.6),.10,.85*(1-k)])}};
// 뻥! : 만화처럼 터지는 글자
const BANG=(()=>{const M=new Mesh(2),T=ATLAS.tile(256,192,(x,w,h)=>{x.fillStyle='#ffd83a';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.font='900 118px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='#fff8e4';x.strokeText('뻥!',w*.50,h*.50);x.fillStyle='#c81a12';x.fillText('뻥!',w*.50,h*.50)},'#102400'),E=ATLAS.flat('#d8241a','#201800'),n=14,R=k=>[...Array(n*2)].map((_,i)=>{const a=i/(n*2)*6.283,r=(i&1?.70:1+.12*Math.sin(i*2.7))*k;return[Math.sin(a)*r*1.35,Math.cos(a)*r]});const A=R(1.12),B=R(1);for(let i=0;i<n*2;i++){const j=(i+1)%(n*2);M.face([[0,0,-.05],[...A[i],-.05],[...A[j],-.05]],E);M.face([[0,0,0],[...B[i],0],[...B[j],0]],T,[[.5,.5],...[B[i],B[j]].map(p=>[.5+p[0]/3.1,.5-p[1]/2.3])])}return M})();

/* ---------- 규칙 ---------- */
Object.assign(KIND,{
 h:{hp:5,sc:110,r:1.05,boom:.75,col:C3('#26282e','#e4e0d4','#5a3a34')},u:{hp:24,sc:240,r:1.75,boom:1.2,col:C3('#d8322c','#e6dcc4','#2566c0','#e8a020')},g:{hp:13,sc:200,r:1.35,boom:.9,col:C3('#5c626c','#d4d8de','#c8281e')},
 w:{hp:18,sc:180,r:1.3,boom:1.1,col:C3('#2f8a34','#e0302e','#e4ecc8')},p:{hp:3,sc:50,r:1.7,boom:.5,col:C3('#efe0b8','#d8c08c','#ffffff')}});
Object.assign(GAP,{walk:13,drift:14,swing:26,bounce:34,wall:0});
// 뻥튀기 벽 : 가로 WALLN장, 세로 5장. 한 장이 비어 있다
const WALLN=()=>2*Math.ceil((F.hw-1)/2.9)+1;COUNT.wall=()=>WALLN()*5;
const SW=[44,150],BASE=SEA+1.9,LEAP=128; // 엿가위 : 겨누는 걸음, 한 번 도는 걸음. 수박 : 물에 닿는 높이, 마지막으로 크게 뛰는 때
Object.assign(MOVE,{
 // 고무신 : 왼발, 오른발이 번갈아 걸으며 갈지자로 다가온다
 walk(e,t,W,H){const k=e.i&1?1:-1;e.st=t*.16;e.z=Z(.02)+t*.165;e.x=e.s*W*.60*Math.asin(.96*Math.sin(t*.021))/1.287+k*.78;e.y=F.yc+e.hk*H*.30+Math.sin(t*.017+(e.i>>1)*.3)*H*.30+Math.abs(Math.sin(e.st))*.9+lift(e.z)},
 // 파라솔 : 떠다니며 폈다 접는다. 펴진 동안에는 탄을 튕기고, 접으면 쏜다
 drift(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,c=(Math.max(0,t)+e.i*60)%216;e.z=-24+2.5*(e.i&1)+t*.008;e.x=o*W*.62+Math.sin(t*.019+e.i*2)*1.5;e.y=F.yc+((e.i&1?.36:-.26)+e.hk*.25)*H+Math.sin(t*.028+e.i)+(t>560?((t-560)*.05)**2:0);
  e.op=t<0?1:c<104?ease(c/14):1-ease((c-104)/14);e.guard=e.op>.5?1:0;if(t>0&&(c==1||c==106))SND.sfx('whoosh');if(e.y>F.y1+7)e.gone=1},
 // 엿가위 : 겨눈 뒤 둥글게 휘어 와서 제비가 있던 자리를 스치고 되돌아간다. 두 번 던지고 떠난다
 swing(e,t,W,H){const T=SW[0]+SW[1],k=Math.floor(t/T),u=t-k*T;e.wet=1;if(e.th!==k){e.th=k;if(k<2){const p=G.p,j=e.i%3;e.sx=e.x;e.sy=e.y;e.tx=clamp(p.x+[0,3.4,-3.4][j],-W*.92,W*.92);e.ty=clamp(p.y+[0,1.5,-1.5][j],F.y0+.3,F.y1);e.ex=(e.sx>0?-1:1)*W*.95;e.ey=atY(.45-.45*j)}}
  if(k>1){e.z-=.35;e.y+=.06;e.go=0;if(u>60)e.gone=1;return}e.go=1;const a=clamp((u-SW[0])/SW[1],0,1);if(u==SW[0])SND.sfx('snip');[e.x,e.y,e.z]=swAt(e,a)},
 // 수박 : 물 위를 통통 튀어 오다가 마지막에 제비의 높이로 크게 뛴다
 bounce(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;if(t<=0||e.c0==null){e.c0=0;e.D=56;e.A=4.6;e.xo=o*2.0}if(t>=e.c0+e.D){splashAt(e.x,e.z,.6);SND.sfx('boing');e.c0+=e.D;const R=248-e.c0;if(!e.tp&&R<LEAP){const p=G.p;e.tp=[clamp(p.x+[0,2.8,-2.8][e.i%3],-W*.95,W*.95),clamp(p.y,BASE+.3,F.y1)];e.xa=e.x;e.D=R*1.6;e.A=(e.tp[1]-BASE)/Math.sin(Math.PI/1.6);e.R=R}else if(e.tp){e.D=60;e.A=4}}
  const u=(t-e.c0)/e.D;e.z=-46+t*.185;e.y=BASE+e.A*Math.sin(Math.PI*clamp(u,0,1));e.x=e.tp?mix(e.xa,e.tp[0],Math.min(1.6,(t-e.c0)/e.R)):wade(e,e.xo)},
 // 뻥튀기 과자 : 벽처럼 늘어서서 온다. 빈 곳으로 지나거나 쏘아서 뚫는다
 wall(e,t,W,H){const c=WALLN(),q=((e.hk+1)/2*c*3|0)%(c*3)+c;if(e.i==q){e.dead=1;return}const r=e.i/c|0;e.x=(e.i%c-(c-1)/2)*2.9;e.y=-12.1+r*3.35+Math.sin(t*.03+e.i)*.12;e.z=Z(.02)+t*.150}});
// 엿가위의 길 : a 0에서 1까지. 한가운데(.5)에서 z=0의 (tx,ty)를 지난다
const swAt=(e,a)=>{const c=Math.cos(Math.PI*a),k=Math.abs(2*a-1),f=a<.5;return[f?e.tx+(e.sx-e.tx)*c:e.tx-(e.ex-e.tx)*c,e.ty+((f?e.sy:e.ey)-e.ty)*ease(k),-40+40.4*(1-k**1.4)]};
Object.assign(COME,{
 swing(e,t,W,H){const s=(e.i&1?-1:1)*e.s;e.wet=1;e.z=-40-.0053*t*t;e.x=s*W*.95;e.y=atY(.35-.35*(e.i%3));alongRiver(e,SEA+5+e.i,50,60)},
 bounce(e,t,W,H){const h=56,o=e.n<2?0:(e.i/(e.n-1)-.5)*2,n=Math.floor(-t/h);e.wet=1;e.z=-46+t*.185-.0043*t*t;e.x=wade(e,o*2.0);e.y=BASE+4.6*Math.abs(Math.sin(t/h*3.1416));if(n!=e.hn){if(e.hn!=null)splashAt(e.x,e.z,.4);e.hn=n}}});
Object.assign(FIRE,{h(e,v){if(e.i%2==0)volley(e.x,e.y,e.z,[[0,0]],v);e.cd=e.i%2?1e9:220},u(e,v){if(e.op>.15){e.cd=6;return}volley(e.x,e.y,e.z+1.2,e.i&1?[[-1.9,0],[1.9,0]]:[[0,0]],v,1);e.cd=125;SND.sfx('guard')},g(e){e.cd=1e9},w(e){e.cd=1e9},p(e){e.cd=1e9}});

/* ---------- 지형 : 버스 다리, 무지개다리, 물길을 가로지른 등 줄과 깃발 줄 ---------- */
// 다리는 물길이 곧은 땅 조각의 이음매에 놓는다. 그래서 적어 둔 때보다 2초쯤 이르거나 늦을 수 있다
const seam=z=>lands.reduce((b,o)=>Math.abs(o.z-z)<Math.abs(b-z)?o.z:b,1e9);
const DECK2=[-99,99,SEA+8.4,SEA+12.0],FLAGC=[[.75,.06,.06],[.85,.60,.05],[.05,.42,.14],[.04,.16,.62],[.85,.82,.74]];
Object.assign(EVT,{
 bus(z){z=seam(z);const d=Math.random()<.5?-1:1,X=z=>d*(z*.21+1.5);farm.push({m:MART.cbr,x:0,y:SEA,z,s:1,ry:0,far:1,ob:1},{m:MART.bus,x:X(z),y:SEA+9.95,z:z-.6,s:1.05,ry:0,far:1,ob:1,up(o){o.x=X(o.z)}});for(let i=0;i<7;i++)farm.push({m:i==2?MART.gran:MART.folk[i%6],x:-12+i*4+rnd(1.2,-1.2),y:SEA+9.87,z:z+1.5,s:1.25,ry:0,hop:rnd(6),far:1,ob:1});
  G.ob.push({x:0,y:0,z,B:[DECK2,[0,0,SEA+9,SEA+13.1]],mv(o){const x=X(o.z);o.B[1][0]=x-3.8;o.B[1][1]=x+3.8},nm:'버스다리',say:'버스 다리 · 밑으로 지나거나 위로 넘습니다',at:-115});item(0,F.y0+3,z,0,1);item(0,F.y1-.4,z,1,1)},
 arch(z){z=seam(z);const M=MART,B=[];for(let x=-14.6;x<15;x+=.8)B.push([x-.4,x+.4,Math.abs(x)<5.6?SEA+M.AR(x):SEA,SEA+M.TP(x)+(Math.abs(x)<6.4?1.5:.3)]);farm.push({m:M.arch,x:0,y:SEA,z,s:1,ry:0,far:1,ob:1,arch:1});for(let i=0;i<6;i++){const x=-5+i*2+rnd(.4);farm.push({m:i==3?M.gran:M.folk[i],x,y:SEA+M.TP(x)+.02,z:z+.2,s:1.15,ry:0,hop:rnd(6),far:1,ob:1})}
  G.ob.push({x:0,y:0,z,B,nm:'무지개다리',say:'무지개다리 · 구멍으로 지나거나 위로 넘습니다',at:-115});item(0,SEA+3.8,z,0,1);item(0,F.y1-.4,z,1,1)},
 // L = [[가운데의 높이, 'lamp' 등 또는 'flag' 깃발], …]
 line(z,L,say){const X=riverX(z),B=[];for(const[y,k]of L){farm.push({dr:drawLine,x:X,y,z,k,s:1,ry:0,far:1,ob:1,h:rnd(6)});for(let i=0;i<8;i++){const a=-12+i*3,u=(a+1.5)/24+.5;B.push([i?X+a:-99,i>6?99:X+a+3,lineY(y,u)-(k=='lamp'?1.8:.9),lineY(y,u)+.1])}}G.ob.push({x:0,y:0,z,B,nm:'줄',say,at:-90})}});
const lineY=(y,u)=>y+1.3*(1-4*u*(1-u));
function drawLine(o,t,al){const P=k=>[o.x+mix(-12,12,k),lineY(o.y,k),o.z];GFX.ribbon([...Array(17)].map((_,i)=>P(i/16)),()=>.045,()=>[.12,.10,.08,al]);
  if(o.k=='flag')for(let i=0;i<26;i++){const p=P((i+.5)/26);GFX.put(MART.flag,T3(p[0],p[1],p[2],1.0,Math.sin(t*.07+i+o.h)*.3,.25*Math.sin(t*.09+i*.8)),0,.05,...FLAGC[i%5])}else for(let i=0;i<9;i++){const p=P((i+.5)/9);GFX.put(MART.lamp,T3(p[0],p[1]-.05,p[2],1.05,0,0,.08*Math.sin(t*.05+i+o.h)),0,.10)}
  for(const s of[-12,12])GFX.put(MART.mast,T3(o.x+s,o.y+1.35,o.z))}

/* ---------- 그리기 ---------- */
// 닿을 자리의 고리 : 가로 w, 세로 h인 타원. k 짙기, q 1에서 0으로 조여든다
const laneRing=(x,y,w,h,k,q=0)=>{const hot=Math.hypot((G.p.x-x)/w,(G.p.y-y)/h)<1.05,c=hot?RED:PALE,R=(m,wd,cl)=>GFX.ribbon([...Array(33)].map((_,i)=>[x+Math.cos(i/32*6.2832)*w*m,y+Math.sin(i/32*6.2832)*h*m,0]),()=>wd,()=>cl);R(1+q*.9,.13,[.05,.02,.06,.42*k]);R(1+q*.9,.07,[...c,k]);R(1,.045,[...c,.6*k])};
Object.assign(DRAW,{
 h(e,t,w,bz){const S=mix(1.75,1.3,ease((e.z+24)/22))*(1+.35*ease((-e.z-60)/110)),q=Math.sin(e.st??t*.16);glow(e,1.9,[.16,.15,.13]);GFX.put(SHOE[(e.i>>1)&1],T3(e.x,e.y+w*.6,e.z,S,Math.PI+(e.i&1?-.12:.12)+clamp(e.vx*2,-.5,.5),-.62+.42*q,bz),e.fl*.8,.12)},
 u(e,t,w,bz){const o=e.op??1,y=e.y+w,m=T3(e.x,y,e.z,1.7*(o>.5?.62+.38*(o*2-1):1-.1*o),0,.98,bz*1.6);if(e.guard)glow(e,3.0,[.20,.18,.12],.8);GFX.put(o>.5?PRS:PRC,M4.mul(m,T3(0,0,0,1,t*(o>.5?.045:.012)+e.ph)),e.fl*(e.guard?.35:.7),.12)},
 g(e,t){const u=(e.t%(SW[0]+SW[1]))/1,fl=e.go&&e.t>=0;if(fl&&u<SW[0]+SW[1]*.5){const a0=clamp((u-SW[0])/SW[1],0,.5),k=Math.min(1,u/20);GFX.ribbon([...Array(15)].map((_,i)=>swAt(e,mix(a0,.5,i/14))),q=>mix(.09,.05,q),()=>[1.7,.30,.14,.5*k]);laneRing(e.tx,e.ty,1.45,1.3,k,1-a0*2)}
    const sp=u<SW[0]&&fl?t*.12:t*.42;glow(e,2.2,[.18,.20,.24]);const m=M4.mul(T3(e.x,e.y,e.z,1.45,0,1.15,0),T3(0,0,.12,1,sp)),o=.16+.30*Math.abs(Math.sin(t*.22+e.ph));for(const[M,d]of[[SCA,1],[SCB,-1]])GFX.put(M,M4.mul(m,T3(0,.05*d,0,1,o*d)),e.fl*.7,.16);GFX.put(RIV,m,0,.15)},
 w(e,t){const s=1.3*(1+.3*ease((-e.z-60)/110)),q=e.D?clamp((e.t-e.c0)/e.D,0,1):.5,sq=1-.16*Math.exp(-q*14);glow(e,2.3,[.10,.20,.08]);GFX.put(MELON,T3(e.x,e.y,e.z,s,Math.PI+Math.sin(t*.05+e.ph)*.25,(e.tp?-.15:.1)+Math.sin(t*.1+e.ph)*.2,Math.sin(t*.07+e.ph)*.3,s*sq),e.fl*.6,.10)},
 p(e,t){GFX.put(PUFFC,T3(e.x,e.y,e.z,1.62,Math.sin(t*.04+e.i)*.30,.12*Math.sin(t*.05+e.i*2),t*.01+e.i),e.fl*.6,.12)}});
Object.assign(SHOT,{
 2:(b,t)=>GFX.put(FEATH,T3(b.x,b.y,b.z,2.3,Math.PI+Math.sin(t*.09+b.tx)*.4,.55,t*.12+b.tx),0,.34,2.2,.34,.12),
 3:(b,t)=>GFX.put(CORN,T3(b.x,b.y,b.z,.92,t*.07+b.tx,b.ty,t*.05),0,.14,1.08,.88,.76),
 4:(b,t)=>GFX.put(PUFFC,T3(b.x,b.y,b.z,1.05,.3*Math.sin(t*.1),.75+.12*Math.sin(t*.2),t*.3),0,.20,1.05,.82,.70)});

/* ---------- 중간 보스 : 장닭 ---------- */
Object.assign(PT,{plume(b,R){volley(b.x,b.y+1,b.z+2,fanP(R?6:alt(b,5,4)),1,2);b.kf=1;SND.sfx('feather')},
 // 제비 쪽을 비우고 둘레로 흩날리는 깃털
 fluff(b,R){volley(b.x,b.y+1,b.z+2,ringP(R?6:alt(b,4,5),b.t*.05),.9,2);b.kf=1;SND.sfx('feather')},
 corn(b,R){volley(b.x,b.y,b.z+3,fanP(alt(b,5,4)+R*3),1,3);b.kick=1;SND.sfx('cannon')},
 cornx(b,R){volley(b.x,b.y,b.z+3,ringP(alt(b,4,5)+R*3,b.t*.05),.95,3);b.kick=1;SND.sfx('cannon')}});
const puffs=(x,y,z,n,s,v,c=[.70,.66,.60],a=.6)=>{for(let i=0;i<n;i++){const q=rnd(6.28),r=rnd(v,v*.35);part({k:3,x:x+Math.cos(q)*s*.4,y:y+Math.sin(q)*s*.4,z,vx:Math.cos(q)*r,vy:Math.sin(q)*r+.01,vz:rnd(.06),s:rnd(1.2,.7)*s,ds:.03*s,life:rnd(54,30)|0,r:c[0],g:c[1],b:c[2],a,rot:rnd(6),vr:rnd(.03,-.03),sd:rnd(30)|0,dr:.94})}};
const CKS=1.42;
BOSSES.cock={nm:'장닭',sb:'장터가 떠나가라 웁니다',hp:1700,sc:12000,rx:2.5,ry:3.4,rz:1.6,col:C3('#c8501c','#e8a838','#143a34','#d41c1c'),
 // 물길을 달려와 홰를 치며 솟아올라 길게 운다
 enter(b,t){const L=150,Y=F.yc+.4;b.fs=.42;if(t<L){const k=t/L;b.z=mix(-215,-31,k);b.x=riverX(b.z);b.y=SEA+5.0+Math.abs(Math.sin(t*.17))*1.5;b.px=.12;if(t%3==0)wash(b,.8);if(t%22==5&&b.z>-120)SND.sfx('feather')}else{const q=(t-L)/50;b.y=mix(SEA+5,Y,ease(q))+Math.sin(Math.min(1,q)*3.14)*2;b.x*=.94;b.z+=(BZ-b.z)*.05;b.px=q>.8?-.35*Math.sin(Math.min(1,(q-.8)*1.4)*3.14):0;if(t==L)splashAt(b.x,b.z,2);if(t==L+42){SND.sfx('crow');G.shake=8}}return t>=L+90},
 idle(b){b.fs=.16;b.px=(b.px||0)*.9},
 tick(b){b.fp=(b.fp||0)+(b.fs||.16);b.kf=b.kf>.05?b.kf*.9:0}, // 날갯짓. 화면 주사율과 상관없게 걸음마다 센다
 acts:[sway('plume','fluff'),
  // 쪼기 : 자리를 겨눈 뒤 곧장 쪼러 온다. 쪼고 나면 잠깐 비틀거려 더 크게 다친다
  function peck(b,t,R){const W=R?58:68,C=W+46,n=R?2:1,k=Math.floor(t/C),u=t-k*C,p=G.p;
   if(k<n){if(u<W){if(u<W-34){b.lx=clamp(p.x,-F.hw*.9,F.hw*.9);b.ly=clamp(p.y,F.y0+1.6,F.y1-1)}if(u==4)SND.sfx('warn');b.x+=(b.lx-b.x)*.10;b.y+=(b.ly-b.y)*.10;b.z+=(-31-b.z)*.08;b.fs=.16+.30*u/W;b.px+=((u<W-10?-.45:.5)-b.px)*.10;b.lane=u>W-48?Math.min(1,(u-W+48)/16):0;b.ln=W+27-u;b.cz=b.z;return}
    const q=(u-W)/27;b.ln=Math.max(0,W+27-u);b.rx=2.0;b.ry=2.6;b.fs=.5;if(u==W)SND.sfx('whoosh');if(q<=1){b.z=mix(b.cz,.6,q*(.35+.65*q));b.x+=(b.lx-b.x)*.2;b.y+=(b.ly-b.y)*.2;b.px+=(1.15-b.px)*.25;b.lane=1-ease((q-.8)/.2);if(q==1){SND.sfx('thock');G.shake=6}}else{b.lane=0;b.z+=(-14-b.z)*.16;b.px+=(.2-b.px)*.12}return}
   const v=t-n*C;b.lane=0;if(!v){b.rx=2.5;b.ry=3.4}if(v<100){b.soft=1.6;b.dz=1;b.fs=.05;b.z+=(-15-b.z)*.08;b.y+=(F.yc-.6+Math.sin(t*.07)*.5-b.y)*.04;b.x+=(Math.sin(t*.045)*1.4-b.x)*.03;b.px+=(.22+.12*Math.sin(t*.13)-b.px)*.1;return}b.soft=1;b.dz=0;return true},
  sway('fluff','plume'),
  // 홰치기 : 크게 홰를 쳐서 가로로 누운 바람 띠를 보낸다. 위나 아래로 피한다
  function wings(b,t,R){const n=R?4:3,I=R?58:68;go(b,0,F.yc+1.4,-27);b.fs=.2+.32*ease(t/40);b.px+=(-.28-b.px)*.08;if(t==3){SND.sfx('crow');if(!b.tw){b.tw=1;toast('바람 띠는 위나 아래로 피합니다')}}const i=(t-54)/I;if(i>=0&&i%1==0&&i<n){spout(b,'h',clamp(G.p.y,F.y0+.6,F.y1-.6),.92,1.0,1);puffs(b.x,b.y,b.z+2,6,1.2,.16,[.8,.78,.7],.4)}return t>54+n*I+20}],
 draw(e,t){const f=e.dying?.6:1,k=e.kf||0,w=.22+.52*Math.sin(e.fp||0)*(.55+Math.min(.45,(e.fs||.16)))+k*.5,y=e.y+Math.sin(t*.06)*.18,em=.02+(e.R?.08+.06*Math.sin(t*.2):0);
  if(e.lane){laneRing(e.lx,e.ly,1.95,2.35,e.lane,clamp((e.ln||0)/75,0,1));GFX.ribbon([[e.x,e.y,e.z+3],[mix(e.x,e.lx,.6),mix(e.y,e.ly,.6),e.z*.5],[e.lx,e.ly,0]],u=>mix(.12,.05,u),()=>[1.7,.30,.14,.5*e.lane])}
  drawCock(e.x,y-.4,e.z,CKS,Math.PI-.16+clamp(e.vx*1.4,-.5,.5),e.px||0,(e.roll||0)+(e.dz?.16*Math.sin(t*.11):clamp(-e.vx*1.2,-.3,.3)),w*f,e.fl*.06,em,e.R?[1.2,.86,.82]:0);
  if(e.dz)for(let i=0;i<5;i++){const a=t*.07+i*1.2566;GFX.put(STAR,M4.mul(T3(e.x+Math.cos(a)*2.3,y+5.3+Math.sin(a)*.5,e.z+2.4+Math.sin(a)*1.6,.62,.5*Math.sin(t*.08+i),1.35),T3(0,0,0,1,t*.05+i)),0,.45)}
  if(e.kf>.5&&parts.length<900)part({k:3,x:e.x+rnd(3,-3),y:y+rnd(2,-1),z:e.z+1,vy:-.03,vx:rnd(.05,-.05),s:.4,life:40,r:.8,g:.4,b:.15,a:.5,rot:rnd(6),sd:3})}};

/* ---------- 보스 : 뻥튀기 대포 ---------- */
// "뻥!" : 제비가 있는 자리와 둘레 다섯 곳, 그 바깥 세 곳에 강냉이가 떨어진다. 여섯 방향 가운데 하나는 비어 있고, 바깥 것은 빈 쪽의 반대편에만 떨어진다
function pop(b,R){const p=G.p,D=[0,1,2,3,4,5].map(i=>[Math.cos(i*1.0472+.52)*2.75,Math.sin(i*1.0472+.52)*2.75]),ok=D.filter(([x,y])=>Math.abs(p.x+x)<F.hw-.4&&p.y+y>F.y0+.4&&p.y+y<F.y1-.4),g=ok[Math.random()*ok.length|0]||D[0];volley(b.x,b.y,b.z+3,[[0,0],...D.filter(d=>d!=g),...D.filter(([x,y])=>x*g[0]+y*g[1]<-3).map(([x,y])=>[x*2,y*2])],.80,3);b.kick=1;b.bt=54;b.op=1;SND.sfx('bang');G.shake=Math.max(G.shake,13);puffs(b.x,b.y,b.z+1,16,2.0,.24);part({x:b.x,y:b.y,z:b.z+3,s:1.2,ds:.55,life:20,k:2,r:2.6,g:2.0,b:1.1,pr:.12})}
BOSSES.popper={nm:'뻥튀기 대포',sb:'귀를 막으세요',hp:4200,sc:26000,rx:3.1,ry:3.2,rz:2.0,col:C3('#34373e','#c02a1e','#f0e2b4','#ff7a20'),
 enter(b,t){const L=165,Y=F.yc+.8;b.wh=(b.wh||0)+.2;if(t<L){b.z=mix(-235,-32,t/L);b.x=riverX(b.z);b.y=SEA+5.6+Math.abs(Math.sin(t*.16))*.4;b.pr=.15+.5*t/L;if(t%3==0)wash(b,1);if(t%16==0)SND.sfx('creak')}else{const q=(t-L)/50;b.y=q<.55?mix(SEA+5.6,Y+2.4,Math.sin(q/.55*1.571)):mix(Y+2.4,Y,ease((q-.55)/.45));b.x+=(0-b.x)*.05;b.z+=(BZ-b.z)*.05;b.pr=.65+.35*q;if(t==L)splashAt(b.x,b.z,2.5);if(t==L+14)SND.sfx('whistle');if(t==L+54){b.op=1;b.kick=1;b.bt=54;SND.sfx('bang');G.shake=16;puffs(b.x,b.y,b.z+2,18,2.2,.26)}}if(t>L+54)b.pr*=.93;if(t==L+92)b.op=0;return t>=L+104},
 idle(b){b.op=0;b.pr=(b.pr||0)+(.12-(b.pr||0))*.06},
 tick(b){b.oa=(b.oa||0)+((b.op?2.35:0)-(b.oa||0))*(b.op?.30:.16);b.kick=b.kick>.05?b.kick*.9:0;if(b.bt>0)b.bt--},
 acts:[sway('corn','cornx'),
  // 뻥! : 압력이 차오르고 호루라기를 분 뒤 터진다. 터진 뒤 뚜껑이 열려 있는 동안 두 배로 다친다
  function bang(b,t,R){const U=R?92:112,I=78,n=R?2:1,last=U+(n-1)*I;go(b,...roam(b,.35),BZ);if(t==2&&!b.tb){b.tb=1;toast('압력이 차면 "뻥!" · 강냉이가 빈 곳으로 피합니다')}for(let k=0;k<n;k++){const c=U+k*I;if(t==c-46)SND.sfx('whistle');if(t==c)pop(b,R)}
   const c=t<=U?U:t<=last?last:0;if(c&&t<c){b.pr=Math.max(b.pr||0,ease((t-(c==U?0:U+16))/(c==U?U:I-16)));if(t>U+26)b.op=0}else if(t>last)b.pr*=.95;b.jt=c&&t>c-46&&t<c?1:0;if(t==last+14&&!b.to){b.to=1;toast('뚜껑이 열렸습니다 · 지금이 기회')}b.soft=t>last+6&&t<last+136?2:1;if(t==last+136){b.op=0;SND.sfx('thock')}if(b.soft>1&&t%5==0)puffs(b.x+rnd(1,-1),b.y+1,b.z+3,1,1.0,.05,[.8,.78,.74],.4);return t>last+150},
  // 불길 : 넓은 불길이 가로로 누워 온다. 위나 아래로 피한다
  function fire(b,t,R){const n=R?4:3,I=R?76:88;go(b,...roam(b,.4));b.hot=ease(t/40)*(1-ease((t-40-n*I)/30));if(t==3&&!b.tf){b.tf=1;toast('불길은 위나 아래로 피합니다')}const i=(t-52)/I;if(t>=30&&(t-30)%I==0&&i<n-.4)SND.sfx('flame');if(i>=0&&i%1==0&&i<n)spout(b,'h',clamp(G.p.y,F.y0+1.6,F.y1-1.6),.86,2.0,2);return t>52+n*I+26},
  function bang(b,t,R){return BOSSES.popper.acts[1](b,t,R)},
  // 뻥튀기 과자 방패 : 여섯 장이 돌며 탄을 막다가 하나씩 날아온다. 먼저 깨면 날아오지 않는다
  function shield(b,t,R){go(b,0,F.yc+.8,-28);if(!t){for(let i=0;i<6;i++)unit(b,{rx:1.45,ry:1.45,rz:.7,hp:34,i});SND.sfx('pop');if(!b.ts){b.ts=1;toast('과자 방패를 먼저 깨면 날아오지 않습니다')}}const q=ease(t/44);b.u=b.u.filter(u=>!u.dead);for(const u of b.u){const a=t*.024+u.i*1.0472,x=u.x,y=u.y;u.x=mix(b.x,b.x+Math.cos(a)*F.hw*.55,q);u.y=mix(b.y,F.yc+.4+Math.sin(a)*4.2,q);u.z=mix(b.z,-21,q);u.vx=u.x-x;u.vy=u.y-y;u.s=1.5*ease(t/26);if(t==130+u.i*(R?24:32)){shoot(u.x,u.y,u.z+.5,G.p.x,G.p.y,1.05,4);SND.sfx('spin');u.dead=1}}b.u=b.u.filter(u=>!u.dead);return t>60&&!b.u.length&&!G.eb.some(q=>q.c==4)||t>420}],
 draw(e,t){const k=e.kick||0,d=e.dying?Math.sin(t*.9)*.10:0,j=e.jt?Math.sin(t*1.7)*.10:0,y=e.y+Math.sin(t*.05)*.14,em=(e.R?.08+.06*Math.sin(t*.2):0)+(e.pr||0)**3*.10;
  drawPop(e.x+j,y,e.z,1.34*(1+(e.pr||0)*.03+k*.05),clamp(e.vx*1.4,-.45,.45)+d,.10-k*.12,e.oa||0,e.pr||0,e.on?t*(.02+(e.pr||0)*.12):e.wh||0,em,e.fl*.06,e.R?[1.25,.82,.76]:0,e.hot||0);
  if(e.op&&e.on)GFX.sp(1,e.x,y-1.0,e.z+4.2,1.7+k,1.2,.50,.12,.55,0);if(e.bt>0){const a=1-e.bt/54,s=2.1*Math.min(1,a*6)*(1+.12*Math.sin(Math.min(1,a*6)*3.1))*(1-ease((a-.8)/.2));GFX.put(BANG,T3(e.x+(F.asp<1?-3.3:-6.2),y+5.6+a*.6,e.z+1.5,Math.max(.01,s),0,-.06,.16+.04*Math.sin(t*.8)),0,.02)}
  if(t%6==0&&!e.off&&parts.length<900)part({k:3,x:e.x-1.8,y:y+4.3,z:e.z-1,vy:.05,vx:-.02,s:.6,ds:.02,life:50,r:.5,g:.48,b:.46,a:.45,rot:rnd(6),sd:rnd(30)|0,dr:1});
  for(const u of e.u)if(u.s>.05&&!u.dead)GFX.put(PUFFC,T3(u.x,u.y,u.z,u.s,Math.sin(t*.06+u.ph)*.35,.1,t*.03+u.ph),u.fl*.5,.10)}};

/* ---------- 구간 : 표를 적는 법은 stageone.js와 같다. 구간이 둘이면 w, sp, ev, len도 둘씩이다 ---------- */
STAGES.push({name:'장터 마을',ob:'장터 마을을',next:['느티나무 장터','장닭이 물러가고 장이 무르익습니다'],mid:'cock',boss:'popper',songs:['M','cock','N','pop'],L:MART,env:['noon','aft','aft'],rush:'장날 질주 · 물살이 빨라집니다',cp:[[1,61,'보스']],
 sp:[[[0,1],[39,1],[41,2.4],[55,2.4],[57,1]],[[0,1],[32,1],[34,1.5],[41,1.5],[43,1]]],
 ev:[[[16.5,'bus'],
   [43.8,'line',[[-7.5,'lamp']],'등 줄과 깃발 줄 · 위나 아래로 지납니다'],[45.3,'line',[[-3.2,'flag'],[-11,'lamp']]],[46.0,'gift',0,-.2],[46.8,'line',[[-8.3,'flag']]],[48.2,'line',[[-.4,'lamp'],[-6.4,'flag']]],[49.0,'gift',.35,-.65],[49.7,'line',[[-10.6,'lamp'],[-4.6,'flag']]],[51.2,'line',[[-6.2,'lamp']]],[52.8,'line',[[-2.2,'lamp'],[-9.4,'flag']]]],
  [[37.5,'arch']]],
 w:[[[3,'h',6,'walk'],[7.5,'w',2,'bounce'],[9.5,'b',1,'carry'],[12,'w',2,'bounce'],
   [21.5,'h',6,'vee'],[25,'u',2,'drift'],[28,'b',1,'carry'],[30,'h',8,'walk'],[33,'u',2,'drift'],[36,'w',3,'bounce'],
   [44.5,'b',1,'carry'],[57,'h',6,'ring']],
  [[2.5,'p',1,'wall'],[7,'g',2,'swing'],[10,'b',1,'carry'],[13.5,'j',1,'cage'],[15,'u',3,'drift'],[20,'p',1,'wall'],[23.5,'g',3,'swing'],[27,'b',1,'carry'],[28.5,'h',8,'walk'],[32.5,'w',2,'bounce'],
   [40,'h',6,'vee'],[42.5,'j',1,'cage'],[44,'g',3,'swing'],[48,'p',1,'wall'],[51,'b',1,'carry'],[52.5,'u',3,'drift'],[56,'w',3,'bounce'],[58.5,'h',8,'ring']]],len:[61.5,62]});
