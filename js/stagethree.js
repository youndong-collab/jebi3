'use strict';
/* 3스테이지 「갈대밭 하구」 : k 가창오리, r 농게(o 거품), i 낚시찌, l 부들 로켓, n 던진 그물. 중간 보스 왕짱뚱어, 보스 황포돛배. 앞은 모형, 뒤는 규칙. 모두 +z(제비 쪽)를 본다 */
// 가창오리 : 초록과 노랑, 검은 줄이 어우러진 얼굴. 날개는 V자로 만들어 세로로 늘였다 줄여 퍼덕인다
const TEAL=(()=>{const M=new Mesh(40),b=FC('#8a6a4a','#200000'),g=FC('#c8c0b0','#200000'),dkb=FC('#4a3a2e','#200000'),F=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#e8c860';x.fillRect(0,0,w,h);for(const s of[-1,1]){const X=w/2+s*w*.155;x.fillStyle='#1f7a4a';x.beginPath();x.ellipse(X+s*w*.09,h*.46,w*.085,h*.34,s*.35,0,7);x.fill();x.strokeStyle='#14110e';x.lineWidth=4;x.beginPath();x.moveTo(X-s*w*.03,h*.18);x.quadraticCurveTo(X-s*w*.02,h*.6,X-s*w*.05,h*.95);x.stroke();x.fillStyle='#fff8e0';x.beginPath();x.arc(X-s*w*.02,h*.40,6,0,7);x.fill();x.fillStyle='#100c0a';x.beginPath();x.arc(X-s*w*.03,h*.42,3.6,0,7);x.fill()}x.fillStyle='#2a211a';x.fillRect(0,0,w,h*.14)},'#300000');
  ball(M,0,0,-.25,.34,.30,.72,b,7,10);ball(M,0,-.08,.10,.30,.25,.42,g,6,9);M.surf(8,12,(u,v)=>{const p=.03+u*3.08,q=(v+.5)*6.28318;return[Math.sin(p)*Math.sin(q)*.27,.16+Math.cos(p)*.27,.62+Math.sin(p)*Math.cos(q)*.27]},F,(u,v)=>[v,u]);M.surf(4,8,(u,v)=>{const a=v*6.283,r=[.11,.12,.13,.10,.01][Math.round(u*4)];return[Math.sin(a)*r*1.2,.10+Math.cos(a)*r*.5,.84+u*.32]},FC('#3a3632','#600000'));
  for(const s of[-1,1]){M.face([[s*.20,.10,.34],[s*1.05,.46,.30],[s*1.15,.44,-.22],[s*.22,.04,-.42]],b);M.face([[s*1.05,.46,.30],[s*1.75,.72,.02],[s*2.15,.84,-.42],[s*1.15,.44,-.22]],dkb);M.face([[s*.24,.03,-.42],[s*1.15,.43,-.22],[s*1.10,.32,-.62],[s*.30,-.02,-.72]],FC('#2f9a68','#900000'));M.face([[s*1.15,.43,-.22],[s*2.15,.84,-.42],[s*1.55,.52,-.68],[s*1.10,.32,-.62]],FC('#d8ccb4','#300000'))}M.face([[-.18,0,-.85],[.18,0,-.85],[.26,.04,-1.25],[-.26,.04,-1.25]],dkb);return M})();
// 농게 : 한쪽 집게만 커다랗다
const FCRAB=(()=>{const M=new Mesh(10),r=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.35,2,w/2,h/2,w*.6);g.addColorStop(0,'#f0603a');g.addColorStop(1,'#a81e14');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.3;for(let i=0;i<40;i++){x.fillStyle=i&1?'#ffb080':'#701008';x.fillRect(rnd(w),rnd(h),2,2)}},'#800600'),rl=FC('#c8301c','#700400'),d=FC('#140c0c','#c00000'),W=FC('#fff6e0','#800400');
  M.surf(8,18,(u,v)=>{const p=.05+u*3.04,q=v*6.28318,e=1+.10*Math.cos(q*2);return[Math.sin(p)*Math.sin(q)*1.05*e,Math.cos(p)*.62,Math.sin(p)*Math.cos(q)*.68]},r,(u,v)=>[v,u]);for(const s of[-1,1]){tube(M,[[s*.34,.42,.42],[s*.40,.98,.52]],.075,rl,6);ball(M,s*.40,1.08,.54,.20,.22,.20,W,7,10);ball(M,s*.38,1.08,.70,.10,.12,.08,d,5,8);for(let i=0;i<3;i++)tube(M,[[s*.75,-.15,.25-i*.35],[s*1.45,.18-i*.06,.30-i*.45],[s*1.75,-.75,.35-i*.55]],u=>.10-.05*u,rl,6)}
  M.box(0,-.10,.66,.62,.07,.06,d);tube(M,[[-.70,.0,.45],[-1.0,-.05,.80],[-.78,-.05,1.0]],.10,rl,6);ball(M,-.72,-.03,1.05,.17,.14,.20,rl,5,8);
  // 큰 집게
  const C=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#e8542e');g.addColorStop(.45,'#ffd9a8');g.addColorStop(1,'#fff4dc');x.fillStyle=g;x.fillRect(0,0,w,h)},'#900600');tube(M,[[.72,.05,.42],[1.25,.25,.72],[1.45,.62,.80]],.17,rl,8);ball(M,1.50,.98,.80,.50,.62,.34,C,8,12);
  for(const s of[-1,1])M.surf(8,8,(u,v)=>{const a=v*6.283,k=u,R=.27*(1-k)**.7+.02;return[1.50+s*(.22+.34*Math.sin(k*2.6))+Math.cos(a)*R*.8,1.30+k*1.25,.80+Math.sin(a)*R*.7]},C,(u,v)=>[u,v]);return M})();
// 거품 : 농게가 뿜는다. 쏘면 터진다
const FOAMB=(()=>{const M=new Mesh(30),T=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#a8e4f0');g.addColorStop(1,'#e0a8e8');x.fillStyle=g;x.fillRect(0,0,w,h)},'#e01c00');ball(M,0,0,0,.62,.62,.62,T,9,14);return M})();
// 낚시찌 : 물속에 숨었다가 솟구친다
const FLOATR=(()=>{const M=new Mesh(16),T=ATLAS.tile(128,128,(x,w,h)=>{const B=[['#ffb020',.10],['#f03020',.24],['#fff6e4',.40],['#f03020',.62],['#fff6e4',.70],['#f03020',.78],['#20283a',1]];let y=0;for(const[c,e]of B){x.fillStyle=c;x.fillRect(0,y*h,w,e*h-y*h+1);y=e}for(const s of[-1,1]){const X=w/2+s*w*.085;x.fillStyle='#fff';x.beginPath();x.ellipse(X,h*.50,8,9,0,0,7);x.fill();x.fillStyle='#101018';x.beginPath();x.arc(X-s*1.5,h*.51,4.4,0,7);x.fill();x.strokeStyle='#101018';x.lineWidth=4;x.beginPath();x.moveTo(X-s*7,h*.455);x.lineTo(X+s*9,h*.41);x.stroke()}},(x,w,h)=>{x.fillStyle='#b00400';x.fillRect(0,0,w,h);x.fillStyle='#806000';x.fillRect(0,0,w,h*.10)});
  M.surf(18,18,(u,v)=>{const k=clamp(u,0,1)*8,i=Math.min(7,k|0),f=k-i,R=[.03,.09,.10,.14,.52,.70,.52,.16,.05],Y=[2.5,2.2,1.5,1.15,.75,.15,-.50,-1.0,-1.45],s=f*f*(3-2*f),a=v*6.28318+3.1416;return[Math.sin(a)*mix(R[i],R[i+1],s),mix(Y[i],Y[i+1],f),Math.cos(a)*mix(R[i],R[i+1],s)]},T,(u,v)=>[v,u*.98]);const m=FC('#c8d0d8','#d000e0');tube(M,[[0,-1.4,0],[0,-2.1,0],[0,-2.55,.06],[.20,-2.80,.10],[.42,-2.60,.10],[.42,-2.30,.10]],.05,m,6);return M})();
// 부들 로켓 : 갈색 이삭에 잎이 날개처럼 달렸다. 머리가 +z
const CATT=(()=>{const M=new Mesh(20),T=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#7a4420';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=['#5a3014','#95592c','#6a3a1a'][i%3];x.fillRect(rnd(w),rnd(h),2,2)}for(const s of[-1,1]){const X=w/2+s*w*.10;x.fillStyle='#fff';x.beginPath();x.ellipse(X,h*.40,7,8,0,0,7);x.fill();x.fillStyle='#140c08';x.beginPath();x.arc(X-s*1.5,h*.36,4,0,7);x.fill();x.strokeStyle='#241208';x.lineWidth=4;x.beginPath();x.moveTo(X-s*7,h*.30);x.lineTo(X+s*8,h*.20);x.stroke()}},'#300200'),g=FC('#5f8f34','#300200'),g2=FC('#86ac42','#300200'),y=FC('#c8a860','#300000');
  M.surf(12,16,(u,v)=>{const a=v*6.28318+3.1416,r=.42*Math.min(1,Math.sqrt(Math.sin(clamp(u*.96+.02,0,1)*3.1416))*1.35);return[Math.sin(a)*r,Math.cos(a)*r,1.15-u*2.3]},T,(u,v)=>[v,u]);tube(M,[[0,0,1.1],[0,0,1.75]],u=>.07*(1-u)+.01,y,6);tube(M,[[0,0,-1.1],[0,0,-2.6]],.09,g,6);for(let i=0;i<4;i++){const a=i*1.5708+.785,c=Math.cos(a),s=Math.sin(a);M.face([[c*.08,s*.08,-1.35],[c*.95,s*.95,-2.45],[c*1.15,s*1.15,-3.2],[c*.06,s*.06,-2.5]],i&1?g:g2)}return M})();
// 던진 그물 : 납추를 단 둥근 그물이 활짝 펴진다. 한 칸이 찢어져 있다
const NETC=(()=>{const M=new Mesh(6),r=FC('#e4ecd8','#201c00'),b=FC('#6a7078','#a00080'),o=FC('#f0862a','#500800'),N=14,Y=q=>-1.35*q**1.8;for(let i=0;i<N;i++){const a=i/N*6.28318,b1=(i+1)/N*6.28318,hole=i>=1&&i<=3;tube(M,[0,.25,.5,.75,1].filter(q=>!(i==2||i==3)||q<=.5).map(q=>[Math.cos(a)*q*3.4,Math.sin(a)*q*3.4,Y(q)]),.030,r,4);for(const q of[.17,.33,.5,.67,.83,1]){if(hole&&q>.5)continue;tube(M,[[Math.cos(a)*q*3.4,Math.sin(a)*q*3.4,Y(q)],[Math.cos((a+b1)/2)*q*3.30,Math.sin((a+b1)/2)*q*3.30,Y(q)],[Math.cos(b1)*q*3.4,Math.sin(b1)*q*3.4,Y(q)]],q==1?.075:.028,q==1?o:r,4)}if(!hole||i==1)ball(M,Math.cos(a)*3.4,Math.sin(a)*3.4,Y(1),.22,.22,.22,b,6,8)}return M})();
/* ---------- 왕짱뚱어 ---------- */
const MUDK=(()=>{const M=new Mesh(3),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);[[0,'#d8c89a'],[.16,'#a8946a'],[.32,'#6a5a3c'],[.5,'#4e4430'],[.68,'#6a5a3c'],[.84,'#a8946a'],[1,'#d8c89a']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.35;for(let i=0;i<9;i++){x.fillStyle='#2e281c';x.beginPath();x.ellipse(w*(.34+.32*((i*37%10)/10)),h*(.16+i*.09),w*.10,h*.028,.3,0,7);x.fill()}x.globalAlpha=1;for(let i=0;i<120;i++){const u=.17+.66*((i*61)%97)/97,v=.05+.92*((i*43)%89)/89,r=2+2.6*((i*17)%7)/7;x.fillStyle='#0c3a52';x.beginPath();x.arc(w*u,h*v,r+1.6,0,7);x.fill();x.fillStyle=i%3?'#52d8f0':'#a8f4ff';x.beginPath();x.arc(w*u,h*v,r,0,7);x.fill()}},(x,w,h)=>{x.fillStyle='#a00000';x.fillRect(0,0,w,h);x.fillStyle='#a02800';for(let i=0;i<120;i++){const u=.17+.66*((i*61)%97)/97,v=.05+.92*((i*43)%89)/89;x.beginPath();x.arc(w*u,h*v,2+2.6*((i*17)%7)/7,0,7);x.fill()}});
  // 몸 : 머리가 크고 꼬리로 갈수록 가늘다. 축은 앞이 들려 있다
  const AX=[[0,.55,2.0],[0,.50,1.5],[0,.30,.4],[0,-.10,-1.2],[0,-.45,-2.8],[0,-.50,-4.2],[0,-.35,-5.4]],RA=[[.30,.26],[1.25,.98],[1.45,1.20],[1.12,1.0],[.72,.74],[.40,.52],[.12,.34]],at=(A,k)=>{const i=Math.min(A.length-2,k|0),f=k-i,s=f*f*(3-2*f);return A[i].map((q,n)=>mix(q,A[i+1][n],s))};
  M.surf(24,24,(u,v)=>{const k=clamp(u,0,1)*6,p=at(AX,k),r=at(RA,k),a=v*6.28318;return[p[0]-Math.sin(a)*r[0],p[1]-Math.cos(a)*r[1],p[2]]},T,(u,v)=>[v,u]);
  const lip=FC('#c87a5a','#a00000'),mo=FC('#3a0f14','#700000'),W=FC('#fff2d0','#d01000'),bk=FC('#0c0a10','#f00000'),or=FC('#e8a030','#c01800'),sk=FC('#6a5a3c','#900000');
  // 넓게 찢어진 입
  M.surf(8,18,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*u*.98,.30+Math.cos(a)*u*.34*(1-.25*Math.cos(a)),1.98-.55*(Math.sin(a)*u)**2+.02]},mo);tube(M,[...Array(25)].map((_,i)=>{const a=i/24*6.28318;return[Math.sin(a)*1.02,.30+Math.cos(a)*.37*(1-.25*Math.cos(a)),2.0-.55*Math.sin(a)**2]}),.13,lip,7);for(let i=0;i<7;i++){const q=(i-3)*.24;M.lathe(q,.60-.02*Math.abs(i-3)**2,1.94-.5*q*q,[[.07,0],[.015,-.20]],5,W)}
  // 머리 꼭대기에 솟은 눈
  for(const s of[-1,1]){ball(M,s*.62,1.50,1.02,.50,.42,.46,sk,8,12);ball(M,s*.66,1.86,1.12,.47,.47,.45,W,9,14);ball(M,s*.63,1.88,1.38,.27,.31,.24,bk,7,12);ball(M,s*.54,2.02,1.58,.08,.09,.05,white,4,6);M.surf(6,10,(u,v)=>{const p=u*1.25,q=v*6.28318;return[s*.66+Math.sin(p)*Math.sin(q)*.52,1.86+Math.cos(p)*.52,1.10+Math.sin(p)*Math.cos(q)*.50]},sk);tube(M,[[s*.15,2.02,1.52],[s*.62,2.30,1.50],[s*1.10,2.40,1.24]],.10,bk,6)}
  // 볼과 앞지느러미
  for(const s of[-1,1]){ball(M,s*1.12,.42,1.0,.42,.40,.40,or,6,10);tube(M,[[s*1.15,-.15,.5],[s*1.75,-.55,.85],[s*2.0,-1.1,1.2]],u=>.34-.08*u,T,8);for(let i=0;i<6;i++){const a=-.9+i*.36,b=a+.36,O=[s*2.0,-1.1,1.2],P=(q,r)=>[O[0]+s*(Math.cos(q)*r*.75+.1),O[1]-.12+Math.sin(q)*.10*r-.28,O[2]+Math.sin(q)*r];M.face([O,P(a,1.25),P((a+b)/2,1.42),P(b,1.25)],i&1?or:FC('#c87c28','#900800'))}}
  return M})();
// 등지느러미 : 돛처럼 활짝 편다. 여닫을 수 있게 따로 둔다
const MUDF=(()=>{const M=new Mesh(3),T=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff9a30');g.addColorStop(.3,'#d8502a');g.addColorStop(1,'#3a3a5a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<11;i++){x.fillStyle='#1c1a2a';x.fillRect(i*w/10-1.5,0,3,h)}for(let i=0;i<40;i++){x.fillStyle=i&1?'#5ae4ff':'#ffe27a';x.beginPath();x.arc(((i*47)%99)/99*w,h*(.12+.8*((i*29)%83)/83),3.6,0,7);x.fill()}},'#603000');
  const fan=(z0,z1,y0,y1,H,n,p)=>{for(let i=0;i<n;i++){const k=i/n,l=(i+1)/n,e=q=>H*Math.sin((.12+.80*q)*3.1416)**p,Y=q=>mix(y0,y1,q),Z=q=>mix(z0,z1,q);for(const s of[-.03,.03])M.face([[s,Y(k),Z(k)],[s,Y(l),Z(l)],[s*.3,Y(l)+e(l),Z(l)-e(l)*.42],[s*.3,Y(k)+e(k),Z(k)-e(k)*.42]],T,[[k,1],[l,1],[l,.02],[k,.02]])}for(let i=0;i<=n;i++){const k=i/n,e=H*Math.sin((.12+.80*k)*3.1416)**p*1.10;tube(M,[[0,mix(y0,y1,k),mix(z0,z1,k)],[0,mix(y0,y1,k)+e,mix(z0,z1,k)-e*.44]],u=>.06-.04*u,FC('#2a2430','#600000'),4)}};
  fan(.5,-1.6,1.42,.82,2.7,7,.55);fan(-2.0,-4.6,.48,-.05,1.25,8,.35);for(let i=0;i<5;i++){const a=-.9+i*.36,b=a+.36,P=(q,r)=>[0,-.35+Math.sin(q)*r,-5.3-Math.cos(q)*r];M.face([[0,-.35,-5.2],P(a,1.5),P(b,1.5)],T,[[.5,1],[i/5,0],[(i+1)/5,0]])}return M})();
// 진흙탄 : 짱뚱어가 뱉는다
const MUDB=(()=>{const M=new Mesh(30),T=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#4a3026';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=['#6a4636','#38241c','#8a5a44'][i%3];x.beginPath();x.arc(rnd(w),rnd(h),rnd(6,2),0,7);x.fill()}},'#c01000');ball(M,0,0,0,.62,.62,.62,T,8,12);for(let i=0;i<7;i++){const a=i*2.4,b=i*.9-2.6;ball(M,Math.cos(a)*Math.cos(b)*.52,Math.sin(b)*.52,Math.sin(a)*Math.cos(b)*.52,.24,.24,.24,T,5,7)}return M})();
const drawMud=(x,y,z,s,ry,rx,rz,fin=1,fl=0,em=0,c)=>{const m=T3(x,y,z,s,ry,rx,rz);GFX.put(MUDK,m,fl,em,...(c||[1,1,1]));GFX.put(MUDF,m,fl,.10+em,...(c||[1,1,1]))};
/* ---------- 황포돛배 ---------- */
// 네모난 뱃머리에 얼굴이 떠올랐다
const HULL=(()=>{const M=new Mesh(3),pl=(a,b,c)=>ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<5;i++){x.fillStyle=i&1?b:a;x.fillRect(0,i*h/5,w,h/5-2);x.fillStyle=c;x.fillRect(0,(i+1)*h/5-2,w,2)}x.globalAlpha=.3;for(let i=0;i<40;i++){x.fillStyle=i&1?b:c;x.fillRect(rnd(w),rnd(h),rnd(26,8),1.2)}x.globalAlpha=1;x.fillStyle='#c89a4a';for(let i=0;i<5;i++)for(let j=0;j<7;j++)x.fillRect(j*w/7+6,i*h/5+5,2.4,2.4)},'#500000'),P=pl('#7a5030','#8e6240','#3a2414'),
  FT=ATLAS.tile(256,192,(x,w,h)=>{x.fillStyle='#6a4226';x.fillRect(0,0,w,h);for(let i=0;i<7;i++){x.fillStyle=i&1?'#754a2b':'#5e3a20';x.fillRect(i*w/7,0,w/7-2,h);x.fillStyle='#2a180c';x.fillRect((i+1)*w/7-2,0,2,h)}x.fillStyle='#8a2418';x.fillRect(0,0,w,h*.10);x.fillStyle='#e0b048';x.fillRect(0,h*.10,w,h*.025);
    for(const s of[-1,1]){const X=w/2+s*w*.24;x.fillStyle='#140806';x.beginPath();x.moveTo(X-s*w*.15,h*.44);x.quadraticCurveTo(X-s*w*.02,h*.22,X+s*w*.17,h*.20);x.quadraticCurveTo(X+s*w*.17,h*.54,X-s*w*.02,h*.56);x.fill();x.fillStyle='#ffd040';x.beginPath();x.ellipse(X+s*w*.02,h*.40,w*.085,h*.115,0,0,7);x.fill();x.fillStyle='#e04010';x.beginPath();x.arc(X,h*.41,w*.045,0,7);x.fill();x.fillStyle='#180404';x.beginPath();x.arc(X,h*.41,w*.021,0,7);x.fill();x.fillStyle='#2a140a';x.beginPath();x.moveTo(X-s*w*.18,h*.36);x.lineTo(X+s*w*.18,h*.10);x.lineTo(X+s*w*.20,h*.18);x.lineTo(X-s*w*.14,h*.43);x.fill()}
    x.fillStyle='#140604';x.beginPath();x.moveTo(w*.16,h*.62);x.quadraticCurveTo(w*.5,h*.74,w*.84,h*.62);x.quadraticCurveTo(w*.78,h*.98,w*.5,h*.97);x.quadraticCurveTo(w*.22,h*.98,w*.16,h*.62);x.fill();x.fillStyle='#f0a030';x.beginPath();x.ellipse(w*.5,h*.86,w*.20,h*.07,0,0,7);x.fill();x.fillStyle='#e8d8b0';for(let i=0;i<8;i++){const u=.22+i*.071,k=Math.abs(i-3.5);x.beginPath();x.moveTo(w*u,h*(.690-k*.012));x.lineTo(w*(u+.06),h*(.690-k*.012));x.lineTo(w*(u+.03),h*(.79-k*.012));x.fill()}},(x,w,h)=>{x.fillStyle='#500000';x.fillRect(0,0,w,h);x.fillStyle='#309000';for(const s of[-1,1]){x.beginPath();x.ellipse(w/2+s*w*.26,h*.40,w*.085,h*.115,0,0,7);x.fill()}x.fillStyle='#30a000';x.beginPath();x.ellipse(w*.5,h*.86,w*.20,h*.07,0,0,7);x.fill()});
  const W=z=>1.95*(1-.30*Math.abs(z/4.6)**2.4),Yb=z=>-1.35+.9*Math.abs(z/4.6)**2.2,Yt=z=>.75+.75*Math.abs(z/4.6)**2.2;for(const s of[-1,1])M.surf(16,5,(u,v)=>{const z=4.4-u*9.0,q=v**.7;return[s*W(z)*(.62+.38*q),mix(Yb(z),Yt(z),v),z]},P,(u,v)=>[u,1-v]);M.surf(16,2,(u,v)=>{const z=4.4-u*9.0;return[(v*2-1)*W(z)*.62,Yb(z),z]},FC('#3a2414','#400000'));M.surf(12,2,(u,v)=>{const z=4.0-u*8.2;return[(v*2-1)*W(z)*.95,.35+.4*Math.abs(z/4.6)**2.2,z]},P);
  // 앞의 네모 얼굴
  M.surf(6,6,(u,v)=>{const X=(v*2-1)*(1.62+.88*(1-u))*1.06,Y=2.55-u*4.25;return[X,Y,4.85-.70*u*u-.16*(v*2-1)**2]},FT,(u,v)=>[v,u]);M.box(0,2.66,4.55,5.9,.30,.85,FC('#8a2418','#500000'));for(const s of[-1,1])ball(M,s*3.0,2.66,4.55,.32,.32,.32,gold,6,9);
  // 돛대와 뱃전의 줄
  const ms=FC('#6a4828','#300000');M.lathe(0,.2,1.2,[[.20,0],[.10,8.6],[0,8.7]],8,ms);M.lathe(0,.2,-2.4,[[.18,0],[.09,7.4],[0,7.5]],8,ms);const rp=FC('#d8c088','#200000');for(const[a,b]of[[[0,8.7,1.2],[0,2.7,4.5]],[[0,8.6,1.2],[1.7,1.0,-1.0]],[[0,8.6,1.2],[-1.7,1.0,-1.0]],[[0,7.4,-2.4],[0,1.4,-4.4]]])tube(M,[a,b],.035,rp,4);M.face([[0,9.5,1.2],[0,8.9,1.2],[1.5,9.0,1.0],[1.6,9.5,.9]],FC('#d8322c','#301000'));return M})();
// 황포 돛 : 대나무 활대를 가로로 댄 큰 돛. 바람을 안고 부푼다
const SAIL=(()=>{const M=new Mesh(4),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#d89a38');g.addColorStop(.5,'#c07c28');g.addColorStop(1,'#a8641e');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.16;for(let i=0;i<500;i++){x.fillStyle=i&1?'#ffd890':'#6a3808';x.fillRect(rnd(w),rnd(h),rnd(20,4),1)}x.globalAlpha=1;for(let i=0;i<5;i++){x.fillStyle='#00000018';x.fillRect(i*w/5,0,2.5,h)}for(const[a,b,s,c]of[[.18,.62,.13,'#d8b070'],[.66,.30,.11,'#8a4a20'],[.58,.74,.10,'#cfa860']]){x.fillStyle=c;x.fillRect(w*a,h*b,w*s,h*s);x.strokeStyle='#4a2a10';x.lineWidth=1.6;x.setLineDash([5,4]);x.strokeRect(w*a,h*b,w*s,h*s);x.setLineDash([])}for(let i=0;i<=8;i++){x.fillStyle='#5a3414';x.fillRect(0,i*h/8-3,w,6);x.fillStyle='#8a5c2c';x.fillRect(0,i*h/8-3,w,2)}},'#202000');
  M.surf(14,14,(u,v)=>{const X=(v*2-1),W=2.35-.35*(1-u),q=1-X*X;return[X*W+.25,7.6-u*6.1+.35*(1-u)*X,.25+1.25*q*Math.sin((.12+.82*u)*3.1416)]},T,(u,v)=>[v,u]);return M})();
// 닻 : 쇠갈고리 네 개
const ANCH=(()=>{const M=new Mesh(4),i=FC('#4a5058','#a000c0'),e=FC('#8a929a','#c000e0');tube(M,[[0,2.2,0],[0,-.9,0]],.16,i,8);tube(M,[...Array(13)].map((_,k)=>[Math.sin(k/12*6.283)*.32,2.5+Math.cos(k/12*6.283)*.32,0]),.09,i,6);M.box(0,1.75,0,1.5,.16,.16,i);for(let k=0;k<4;k++){const a=k*1.5708+.785,c=Math.cos(a),s=Math.sin(a);tube(M,[[0,-.9,0],[c*.75,-1.15,s*.75],[c*1.25,-.55,s*1.25],[c*1.35,.05,s*1.35]],u=>.17-.10*u,u=>e(0,0),7)}return M})();
// 돛배 : tn 돛의 방향, L 초롱
const drawSail=(x,y,z,s,ry,rx,rz,tn=0,fl=0,em=0,c)=>{const m=T3(x,y,z,s,ry,rx,rz),C=c||[1,1,1];GFX.put(HULL,m,fl,.06+em,...C);GFX.put(SAIL,M4.mul(m,T3(0,.55,1.35,1.12,tn)),fl,.14+em,...C);GFX.put(SAIL,M4.mul(m,T3(0,.35,-2.3,.96,-tn*.8+.12)),fl,.14+em,...C);for(const[a,b,d]of[[-2.75,2.6,4.3],[2.75,2.6,4.3],[-1.9,1.6,.4],[1.9,1.6,.4]])GFX.put(MART.lamp,M4.mul(m,T3(a,b,d,.72,0,0,.12*Math.sin(time*.06+a+d))),0,.55)};

/* ---------- 규칙 ---------- */
const RUSHT=[41,55]; // 밀물 질주 구간(초). 하늘의 가창오리 떼(marsh.js의 over)도 이때에 맞춘다
const NETG=1.122,NETA=.673; // 던진 그물의 찢어진 틈 : 모형에서의 가운데 각도, 반각
Object.assign(KIND,{
 k:{hp:3,sc:110,r:1.05,boom:.7,col:C3('#8a6a4a','#2f9a68','#e8c860')},r:{hp:22,sc:240,r:1.65,boom:1.1,col:C3('#d0341e','#fff4dc','#a8e4f0')},i:{hp:12,sc:220,r:1.25,boom:.9,col:C3('#f03020','#fff6e4','#20283a')},
 l:{hp:8,sc:200,r:1.2,boom:1,col:C3('#7a4420','#86ac42','#c8a860')},n:{hp:26,sc:300,r:2.5,boom:.9,col:C3('#e4ecd8','#f0862a','#6a7078'),hit:(e,p)=>netHit(e,p.x,p.y,e.a)},o:{hp:1,sc:20,r:.75,boom:.32,snd:'blub',col:C3('#ffffff','#a8e4f0','#e0a8e8')}});
Object.assign(GAP,{ribbon:9,scuttle:44,bob:24,loft:26,cast:110});
// 물결 밖에서 적 하나를 만든다 : 농게의 거품, 돛배가 던지는 그물
const spit=(k,mv,x,y,z,o={})=>{const d=KIND[k];G.es.push({k,d,rx:d.r,ry:d.r,rz:d.r,hp:d.hp*(k=='o'?1:TOUGH[G.stage]*lp(1)),mv,i:0,n:1,s:1,hk:0,t:0,x,y,z,sx:x,sy:y,sz:z,vx:0,vy:0,vz:0,lf:-99,fl:0,cd:1e9,v:0,ph:rnd(6.28),wet:1,...o})};
// 펴진 그물이 (x,y)에 닿는가. a 그물이 돈 각도, g 여유
const netHit=(e,x,y,a,g=0)=>{const R=3.4*e.S,dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d>R+.35+g)return false;if(d<R*.5+.35+g)return true;let q=Math.atan2(dy,dx)-a-NETG;q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));return q>NETA-Math.asin(Math.min(1,(.42+g)/d))};
const BOB=[44,60,116]; // 낚시찌 : 물결이 이는 걸음(앞에서, 제비 밑에서), 한 번 솟는 동안
const LOFT=[70,38,54]; // 부들 로켓 : 솟아 도는 걸음, 겨누는 걸음, 내려꽂히는 걸음
const bez=(A,B,C,D,k)=>{const j=1-k;return[0,1,2].map(i=>A[i]*j*j*j+3*B[i]*j*j*k+3*C[i]*j*k*k+D[i]*k*k*k)};
Object.assign(MOVE,{
 // 가창오리 : 모두 같은 길을 따라 이어져 날아 리본처럼 물결친다. 지나는 자리가 조금씩 옮겨 간다
 ribbon(e,t,W,H){e.x=e.s*W*.78*Math.sin(t*.0235+e.hk*1.5+e.i*.05);e.y=F.yc+H*.52*Math.cos(t*.0195+e.hk*2.6+e.i*.04);e.z=Z(.02)+t*.185;if(e.i%4==0&&t==40)SND.sfx('quack')},
 // 농게 : 거품을 타고 떠올라 옆걸음으로 오간다
 scuttle(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,q=((t+e.i*40)/88)%2,s=q<1?ease(Math.min(1,q*1.7)):1-ease(Math.min(1,(q-1)*1.7)),y=F.yc+(e.i&1?.20:-.34)*H+Math.sin(t*.03+e.i*2)*.6,X=o*W*.46+(s*2-1)*W*.34*(e.i&1?-1:1);
  e.x=mix(wade(e,o*3.2),X,ease(t/80)*(1-ease((t-480)/50)));e.y=t<80?mix(SEA+1.6,y,ease(t/80)):y-(t>480?((t-480)*.05)**2:0);e.wet=t<80||t>480;e.wk=Math.abs(e.vx||0);e.kick=e.kick>.05?e.kick*.92:0;e.z=-25+(e.i&1)*3+t*.008;if(t==1)SND.sfx('blub');if(t>480&&e.y<SEA+.8){splashAt(e.x,e.z);e.gone=1}},
 // 거품 : 천천히 흔들리며 다가온다. 쏘면 터진다
 foam(e,t){const u=t/e.T,k=Math.max(0,1-u);e.x=mix(e.sx,e.tp[0],u)+Math.sin(t*.05+e.ph)*.7*k;e.y=mix(e.sy,e.tp[1],u)+(Math.sin(t*.06+e.ph)*.5+1.2*Math.sin(Math.min(1,u)*3.14))*k;e.z=e.sz*(1-u);if(e.z>2.5)e.gone=1},
 // 낚시찌 : 물속에 숨어 물결로 자리를 알린 뒤 솟구친다. 두 번은 저 앞에서, 마지막은 제비가 있던 자리에서
 bob(e,t,W,H){const C=BOB[2],k=Math.floor(t/C),u=t-k*C,p=G.p,U=k<2?BOB[0]:BOB[1];e.wet=1;if(e.cy!==k){e.cy=k;if(k>2){e.gone=1;return}const j=e.i%3;e.lv=k;e.ax=clamp(p.x+[0,3.4,-3.4][j]+(k<2?rnd(1.2,-1.2):0),-W*.93,W*.93);e.az=k<2?-21+(e.i&1)*2:0;e.ay=k<2?clamp(p.y+rnd(2.2,-.5),F.y0+3,F.y1):F.y1+1;SND.sfx('blub')}
  e.x=e.ax;e.z=e.az;e.rp=u<U?u/U:0;if(u<U){e.y=SEA-3;return}if(u==U){splashAt(e.x,e.z,k<2?.9:1.3);SND.sfx('splash')}const q=(u-U)/(C-U);e.y=SEA-3+(e.ay+4-SEA)*Math.sin(Math.PI*q);if(k<2&&u==U+((C-U)*.45|0))volley(e.x,e.y,e.z,[[0,0]],1,0)},
 // 부들 로켓 : 갈대밭에서 솟아 크게 돌고, 겨눈 뒤 내려꽂힌다
 loft(e,t,W,H){const p=G.p,[R,A,D]=LOFT,sd=(e.i&1?-1:1)*e.s,o=[e.x,e.y,e.z];e.wet=1;if(!e.g0){const x=e.x,z=e.z;e.g0=[x,e.y,z];e.h0=[-sd*W*(.42-.2*(e.i%3)),F.y1+.6-1.5*(e.i%3),-24-e.i];SND.sfx('whoosh')}
  if(t<R)[e.x,e.y,e.z]=bez(e.g0,[e.g0[0]*1.1,F.y1+4,e.g0[2]-4],[e.h0[0]-sd*4,F.y1+10,e.h0[2]-3],e.h0,ease(t/R)*.5+t/R*.5);
  else if(t<R+A){const a=t-R;e.x=e.h0[0]+Math.sin(a*.12)*.35;e.y=e.h0[1]+Math.sin(a*.17)*.25;e.z=e.h0[2];if(a==6){const j=e.i%3;e.tp=[clamp(p.x+[0,3,-3][j],-W*.95,W*.95),clamp(p.y+[0,-1.2,1.2][j],F.y0+.3,F.y1)]}}
  else{const u=(t-R-A)/D,q=u*(.42+.58*u);if(t==R+A)SND.sfx('whoosh');const T=[e.tp[0],e.tp[1],0],C=[mix(e.h0[0],T[0],.55),Math.max(e.h0[1],T[1])+1.6,-14];if(q<1){const j=1-q;[e.x,e.y,e.z]=[0,1,2].map(i=>e.h0[i]*j*j+2*C[i]*j*q+T[i]*q*q)}else{e.x+=e.vx||0;e.y+=e.vy||0;e.z+=e.vz||.8;if(e.z>3)e.gone=1}}
  // 머리가 향하는 쪽 : 날 때는 나아가는 쪽, 겨눌 때는 제비 쪽
  const aim=t>=R&&t<R+A&&e.tp,v=aim?[e.tp[0]-e.x,e.tp[1]-e.y,-e.z]:[e.x-o[0],e.y-o[1],e.z-o[2]],l=Math.hypot(...v);if(l>.02){const ry=Math.atan2(v[0],v[2]),rx=-Math.asin(clamp(v[1]/l,-1,1)),k=aim?.14:.35;e.ryy=(e.ryy??ry)+(Math.atan2(Math.sin(ry-(e.ryy??ry)),Math.cos(ry-(e.ryy??ry))))*k;e.rxx=(e.rxx??rx)+(rx-(e.rxx??rx))*k}
  (e.tr??=[]).unshift([e.x,e.y,e.z]);if(e.tr.length>14)e.tr.pop()},
 // 던진 그물 : 돌면서 활짝 펴지며 다가온다. 찢어진 틈이나 바깥으로 피하고, 쏘아서 없앨 수도 있다
 cast(e,t,W,H){const z0=e.z0??-58,v=e.vv||.2,T=-z0/v,n=T-t;e.wet=1;if(t<=0||e.x0==null){e.x0=e.x;e.y0=e.y}
  if(!e.tp&&n<=150){const p=G.p;e.tp=[clamp(p.x,-W*.62,W*.62),clamp(p.y,F.y0+3,F.y1-2.5)];e.t0=t;e.x0=e.x;e.y0=e.y;let b=null;for(let i=0;i<24;i++){const a=rnd(6.283),X=e.tp[0]+Math.cos(a)*3.3,Y=e.tp[1]+Math.sin(a)*3.3,m=Math.min(W-Math.abs(X),Y-F.y0,F.y1-Y);if(!b||m>b[0])b=[m,a];if(m>.9)break}e.a1=b[1]-NETG;e.sg=Math.random()<.5?-1:1;SND.sfx('whoosh')}
  if(e.tp){const q=ease((t-e.t0)/90);e.x=mix(e.x0,e.tp[0],q);e.y=mix(e.y0,e.tp[1],q);e.a=e.a1+e.sg*Math.max(0,n)*.012}else e.a=(e.a||0)+.03;e.S=1.25*mix(.16,1,ease((t-(e.z0!=null?0:T-190))/70));e.z=z0+t*v;e.rx=e.ry=Math.max(1.2,3.4*e.S*.62);if(e.z>.6)e.go=1;if(e.z>3)e.gone=1}});
Object.assign(COME,{
 scuttle(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;e.z=-25+(e.i&1)*3-.0052*t*t;e.x=wade(e,o*3.2);e.y=SEA+1.6*ease(-t/30)+Math.abs(Math.sin(t*.25))*.25;e.wk=.1;if(t%5==0)part({k:3,x:e.x,y:SEA+.8,z:e.z-1,vy:.04,vz:scr()*.8,s:rnd(.7,.4),ds:.02,life:26,r:.70,g:.62,b:.56,a:.45,rot:rnd(6),sd:rnd(30)|0,dr:.98})},
 bob(e,t){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;e.z=-21-.0052*t*t;e.x=wade(e,o*3);e.y=SEA+.4+Math.sin(t*.1+e.i)*.35;if(t%6==0&&t<-10)part({k:3,x:e.x+rnd(.6,-.6),y:SEA+.7,z:e.z-1,vz:scr()*.7,s:rnd(.6,.3),ds:.02,life:24,r:.72,g:.66,b:.62,a:.45,rot:rnd(6),sd:rnd(30)|0})},
 // 갈대 사이에 서 있다가 땅과 함께 다가온다
 loft(e,t,W){const sd=(e.i&1?-1:1)*e.s;e.wet=1;e.z=-32-(e.i%3)*3+t*.24;e.x=riverX(e.z)*nr(-60-e.z,0,40)+sd*(W+3.6+(e.i%3)*1.1);e.y=groundY(e.x,e.z)+1.6;e.ryy=0;e.rxx=-1.45+.05*Math.sin(t*.4)},
 cast(e,t,W,H){e.wet=1;e.z=-58+t*.2-.0032*t*t;e.x=e.s*W*.5+Math.sin(t*.03)*2;e.y=F.yc+H*.3;e.a=t*.05;e.S=.2;alongRiver(e,SEA+6)}});
Object.assign(FIRE,{k(e,v){if(e.i%5==1)volley(e.x,e.y,e.z,[[0,0]],v);e.cd=1e9},i(e){e.cd=1e9},l(e){e.cd=1e9},n(e){e.cd=1e9},o(e){e.cd=1e9},
 r(e,v){if(e.t<90||e.t>460||G.es.filter(o=>o.k=='o').length>7){e.cd=20;return}const p=G.p,x=e.x+1.9,y=e.y+1.4,z=e.z+1.2;for(const q of e.v?[0]:[-1,1])spit('o','foam',x,y,z,{T:-z/(.118*v),tp:[clamp(p.x+q*1.9,-F.hw,F.hw),clamp(p.y+q*.6,F.y0,F.y1)]});e.v=!e.v;e.kick=1;SND.sfx('blub');e.cd=118}});

/* ---------- 지형 : 나무 데크 다리, 말뚝 그물 ---------- */
Object.assign(EVT,{
 deck(z){z=seam(z);const M=MARSH,B=[[-99,-13.2,SEA,SEA+8.8]];for(let x=-13.2;x<13;x+=2.2){const y=M.BY(x+1.1);B.push([x,x+2.2,SEA+y-1.0,SEA+y+1.2])}B.push([13.2,99,SEA,SEA+8.8],[-6.7,-6.1,SEA,SEA+8],[6.1,6.7,SEA,SEA+8]);farm.push({m:M.brg,x:0,y:SEA,z,s:1,ry:0,far:1,ob:1});for(let i=0;i<8;i++){const x=-11.5+i*3.3+rnd(.8,-.8);farm.push({m:i==2?MART.gran:MART.folk[i%6],x,y:SEA+M.BY(x)+.02,z:z+.35,s:1.4,ry:0,hop:i%2?rnd(6):undefined,far:1,ob:1})}
  G.ob.push({x:0,y:0,z,B,nm:'데크 다리',say:'나무 데크 다리 · 밑으로 지나거나 위로 넘습니다',at:-115});item(0,F.y0+2.6,z,0,1);item(0,SEA+M.BY(0)+3.4,z,1,1)},
 /* 말뚝 그물 한 줄. 그물은 아래(0)에서 위(3)까지 네 층이다
    x 뚫린 칸의 자리(반폭의 몫, null이면 뚫린 칸 없음) · lo, hi 그물이 걸린 층 · win 그 칸에서 뚫린 층(없으면 칸 전체) */
 stake(z,x,lo,hi,win,say){const X=x==null?null:clamp(x*F.hw,-F.hw+1.5,F.hw-1.5),yk=k=>SEA+.6+k*4.62,bt=lo?yk(lo):SEA,tp=yk(hi+1),B=X==null?[[-99,99,bt,tp]]:[[-99,X-2.1,bt,tp],[X+2.1,99,bt,tp]];if(win!=null){if(win>lo)B.push([X-2.1,X+2.1,bt,yk(win)]);if(win<hi)B.push([X-2.1,X+2.1,yk(win+1),tp])}
  farm.push({dr:drawStake,x:0,y:0,z,X,lo,hi,win,s:1,ry:0,far:1,ob:1,h:rnd(6)});G.ob.push({x:0,y:0,z,B,th:1,nm:'말뚝 그물',say,at:-95})}});
// 막힌 칸은 짙은 천을 비치게 대어 어둡고, 지나갈 칸은 초록 등을 단 테두리가 둘러 밝다. 멀리서도 길이 먼저 보인다
const PASSC=[.10,1.75,.42],netY=k=>SEA+.6+k*4.62;
function drawStake(o,t,al){const M=MARSH,c=o.X??2.1,n=Math.ceil((F.hw+6)/4.2),N=M.net[o.z<-75?1:0];GFX.al=al;for(let i=-n;i<=n;i++)GFX.put(M.pile,T3(c+2.1+i*4.2-4.2,SEA-.2,o.z,1,0,0,.015*Math.sin(i*3+o.h)));for(let i=-n+1;i<=n;i++){const x=c+(i-1)*4.2,hole=o.X!=null&&i==1;for(let k=o.lo;k<=o.hi;k++){if(hole&&(o.win==null||o.win==k))continue;const m=T3(x,netY(k),o.z,1,0,.05*Math.sin(t*.05+i+k+o.h));GFX.al=al*.70;GFX.put(M.veil,m);GFX.al=al;GFX.put(N,m,0,.04)}}GFX.al=1;
 // 지나갈 칸의 테두리와 등. 가까운 줄일수록 밝다
 const d=-o.z,b=al*mix(.30,1,ease((o.z+190)/110))*(.88+.12*Math.sin(t*.12)),w=.085+Math.max(0,d)*.0022,L=(P,z=.25)=>{const Q=P.map(p=>[...p,o.z+z]);GFX.ribbon(Q,()=>w*2.1,()=>[.01,.05,.05,.55*al]);GFX.ribbon(Q,()=>w*3.4,()=>[...PASSC.map(v=>v*b*.22),-1]);GFX.ribbon(Q,()=>w,()=>[...PASSC.map(v=>v*b),al])},lamp=(x,y)=>{GFX.sp(1,x,y,o.z+.4,.62+d*.007,...PASSC.map(v=>v*1.1*b),1,0);GFX.sp(1,x,y,o.z+.4,.22+d*.003,1.5*b,2.4*b,1.6*b,1,0)};
 if(o.X==null){const y=netY(o.lo?o.lo:o.hi+1),E=n*4.2;L([[c-E,y],[c,y],[c+E,y]]);for(let i=-n;i<=n;i++)lamp(c+i*4.2-2.1,y)}
 else{const l=o.X-2.1,r=o.X+2.1,y0=o.win==null?SEA+.8:netY(o.win),y1=netY(o.win==null?o.hi+1:o.win+1);for(const P of[[[l,y0],[l,(y0+y1)/2],[l,y1]],[[r,y0],[r,(y0+y1)/2],[r,y1]],...(o.win==null?[]:[[[l,y0],[o.X,y0],[r,y0]]]),[[l,y1],[o.X,y1],[r,y1]]])L(P);const m=o.win==null?4:1;for(let i=0;i<=m;i++)for(const x of[l,r])lamp(x,mix(y0,y1,i/m));if(o.win!=null)for(const y of[y0,y1])lamp(o.X,y)}}

/* ---------- 그리기 ---------- */
const wring=(x,z,r,a,w=.12)=>GFX.ribbon([...Array(25)].map((_,i)=>[x+Math.cos(i/24*6.283)*r,SEA+.95,z+Math.sin(i/24*6.283)*r]),()=>w,()=>[1.0,.95,.85,a]);
Object.assign(DRAW,{
 k(e,t,w,bz){const S=1.12*(1+.4*ease((-e.z-60)/110)),q=clamp(e.vx*2.2,-.7,.7);glow(e,1.8,[.18,.15,.10]);GFX.put(TEAL,T3(e.x,e.y,e.z,S,q,-.15+clamp(-(e.vy||0)*2,-.4,.4),clamp(-e.vx*2.6,-.6,.6),S*.95*Math.sin(t*.42+e.i*1.1)),e.fl*.8,.20)},
 r(e,t,w){const k=e.kick||0,y=e.y+w*.15,on=e.t>0,j=Math.min(1,(e.wk||0)*14);GFX.put(FCRAB,T3(e.x,y,e.z,1.35*(1+k*.08),-.12*Math.sign(e.vx||1)*j,.10-k*.3,Math.sin(t*.9)*.07*j),e.fl*.10,.13);if(on)for(let i=0;i<6;i++){const a=i*1.05+t*.01,q=(i*.37+t*.008)%1;GFX.put(FOAMB,T3(e.x+Math.cos(a)*(.5+.75*(i&1)),y-1.25-.55*(i%3)-q*.4,e.z+Math.sin(a)*.7,(.95-.12*(i%3))*(1-q*.25),t*.02+i),0,.14)}},
 o(e,t){GFX.put(FOAMB,T3(e.x,e.y,e.z,1.12*Math.min(1,.4+e.t/18)*(1+.05*Math.sin(t*.2+e.ph)),t*.02+e.ph,.2),e.fl,.16);GFX.sp(1,e.x,e.y,e.z,1.3,.20,.28,.34,.6,0)},
 i(e,t){const atk=e.lv==2&&e.t>=0;if(e.t<0){GFX.put(FLOATR,T3(e.x,e.y,e.z,1.35,0,-.15,.14*Math.sin(t*.09+e.ph)),0,.08);return}
  // 물결로 자리를 알린다. 제비 밑에서 솟을 때는 양옆에 붉은 줄이 선다
  if(e.rp||e.y<SEA+4)for(let i=0;i<3;i++){const q=((e.rp||.6)*2.4+i/3)%1;wring(e.x,e.z,.5+2.6*q,.85*(1-q))}
  if(atk){const u=e.t-2*BOB[2],k=Math.min(1,u/12)*(1-ease((u-BOB[1]-34)/16)),hot=Math.abs(G.p.x-e.x)<1.5,c=hot?RED:PALE;if(k>0)for(const s of[-1.35,1.35]){const P=[[e.x+s,SEA+1,0],[e.x+s,F.yc,0],[e.x+s,F.y1+3,0]];GFX.ribbon(P,()=>.12,()=>[.05,.02,.06,.4*k]);GFX.ribbon(P,()=>.065,()=>[...c,k])}}
  if(e.y>SEA-1.5){GFX.put(FLOATR,T3(e.x,e.y,e.z,1.4,Math.sin(t*.05+e.ph)*.3,-.05,Math.sin(t*.16+e.ph)*.14),e.fl*.7,.10);if(e.y>SEA+2)for(let i=0;i<6;i++){const y=e.y-3.6-i*1.1;if(y>SEA+.6)GFX.sp(1,e.x+Math.sin(i*2.4+t*.1)*.3,y,e.z,.55-.05*i,.66,.62,.62,.55,3,i,1,i*3)}}},
 l(e,t){const[R,A,D]=LOFT,S=1.35;if(e.t>=0&&e.tr){GFX.ribbon(e.tr,k=>.46*(1-k),k=>[.95*(1-k),.62*(1-k),.26*(1-k),-1]);if(e.t<R||e.t>=R+A){const q=e.tr[Math.min(3,e.tr.length-1)];GFX.sp(1,q[0],q[1],q[2],1.0+.2*Math.sin(t*1.3),1.6,.75,.20,.8,0)}}
  if(e.tp&&e.z<0){const n=R+A+D-e.t,k=Math.min(1,(e.t-R-6)/12);laneRing(e.tp[0],e.tp[1],1.35,1.35,k,clamp(n/(A+D),0,1));GFX.ribbon([[e.x,e.y,e.z],[mix(e.x,e.tp[0],.55),Math.max(e.y,e.tp[1])+1.1,e.z*.45],[...e.tp,0]],u=>mix(.10,.05,u),()=>[1.7,.30,.14,.5*k])}
  GFX.put(CATT,T3(e.x,e.y,e.z,S,e.ryy||0,e.rxx||0,t*.03*(e.t>0)),e.fl*.7,.14)},
 n(e,t){const S=e.S||.2,R=3.4*S,a=e.a||0;GFX.sp(0,e.x,e.y,e.z,R*.9,.12,.12,.10,.35,0);GFX.put(NETC,T3(e.x,e.y,e.z,S*(e.tp?1:1.6),0,e.tp?0:.6,a),e.fl*.2,.12);
  // 닿을 자리 : 틈이 벌어진 테두리
  if(e.tp&&e.z<0){const k=ease((e.z+32)/12);if(k>0){const Q=3.4*1.25,g=e.a1+NETG,X=e.tp[0],Y=e.tp[1],hot=netHit({S:1.25,x:X,y:Y},G.p.x,G.p.y,e.a1),c=hot?RED:PALE,P=[[X+Math.cos(g+NETA)*Q*.5,Y+Math.sin(g+NETA)*Q*.5,0]];for(let i=0;i<=34;i++){const b=g+NETA+(6.2832-2*NETA)*i/34;P.push([X+Math.cos(b)*Q,Y+Math.sin(b)*Q,0])}P.push([X+Math.cos(g-NETA)*Q*.5,Y+Math.sin(g-NETA)*Q*.5,0],P[0]);GFX.ribbon(P,()=>.12,()=>[.05,.02,.06,.42*k]);GFX.ribbon(P,()=>.065,()=>[...c,k])}}}});
Object.assign(SHOT,{5:(b,t)=>GFX.put(MUDB,T3(b.x,b.y,b.z,1.02,t*.06+b.tx,b.ty,t*.05),0,.16),
 6:(b,t)=>{GFX.put(MART.lamp,T3(b.x,b.y+.62,b.z,.80,t*.05+b.tx,0,.18*Math.sin(t*.14+b.ty)),0,.60)}});

/* ---------- 중간 보스 : 왕짱뚱어 ---------- */
Object.assign(PT,{mud(b,R){volley(b.x,b.y+.3,b.z+2.8,fanP(R?6:alt(b,5,4)),.95,5);b.kick=1;SND.sfx('croak')},
 // 제비 쪽을 비우고 둘레로 흩어진다
 mudr(b,R){volley(b.x,b.y+.3,b.z+2.8,ringP(R?6:alt(b,4,5),b.t*.05),.88,5);b.kick=1;SND.sfx('croak')}});
const MUDL=SEA+2.6; // 갯벌에 내려앉는 높이
// 뻘이 튄다
const mudSplash=(x,z,k=1)=>{splashAt(x,z,k);for(let i=0;i<12*k;i++){const a=rnd(6.28),v=rnd(.17,.06);part({k:20,x,y:SEA+1.4,z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.34,.16),s:rnd(1.5,.7),life:90,r:.20,g:.13,b:.09,rx:rnd(6),ry:rnd(6),vr:rnd(.2,-.2),dr:.985})}};
// 배를 깔고 엎어져 있는 동안. n 걸음 동안 크게 다치고, 그 뒤 물기둥을 타고 다시 오른다. 끝나면 true
const flop=(b,v,n)=>{if(!v){b.fp=1;b.wp=0;mudSplash(b.x,b.z,2);SND.sfx('thock');G.shake=Math.max(G.shake,9);if(!b.tf){b.tf=1;toast('배를 깔고 엎어졌습니다 · 지금이 기회')}}if(v<n){b.soft=1.8;b.z+=(-16-b.z)*.09;b.y+=(MUDL+Math.abs(Math.sin(v*.16))*.35-b.y)*.14;b.x+=(Math.sin(v*.03)*2-b.x)*.02;b.px+=(.10-b.px)*.12;b.yw+=(0-b.yw)*.1;return}
 b.soft=1;b.fp=0;const u=v-n;if(!u){splashAt(b.x,b.z,2);SND.sfx('splash')}b.wp=Math.min(1,u/30);go(b,0,F.yc+.8,BZ,.06);b.px+=(-.35*(1-u/60)-b.px)*.1;return u>=60};
BOSSES.mud={nm:'왕짱뚱어',sb:'갯벌이 들썩입니다',hp:1500,sc:14000,rx:2.5,ry:2.3,rz:2.4,col:C3('#6a5a3c','#52d8f0','#ff9a30','#d8c89a'),
 // 갯벌을 펄쩍펄쩍 뛰어와 물기둥을 타고 솟는다
 enter(b,t){const L=168,h=28,Y=F.yc+.8;b.px??=0;b.yw??=0;if(t<L){const u=t%h/h;b.z=mix(-225,-27,t/L);b.x=riverX(b.z)*nr(-60-b.z,0,60);b.y=SEA+1.4+5.2*Math.sin(Math.PI*u);b.px=(u-.5)*1.1;if(t%h==0&&t)mudSplash(b.x,b.z,1.2)}else{const q=(t-L)/52;if(t==L){splashAt(b.x,b.z,2.6);SND.sfx('croak')}b.wp=Math.min(1,q*1.6);b.y+=(Y-b.y)*.07;b.x*=.95;b.z+=(BZ-b.z)*.05;b.px+=(-.35*Math.sin(Math.min(1,q)*3.14)-b.px)*.12;if(t==L+44){SND.sfx('croak');G.shake=8}}return t>=L+66},
 idle(b){b.px*=.92;b.yw*=.92;b.wp=Math.min(1,(b.wp||0)+.04)},
 tick(b){b.kick=b.kick>.05?b.kick*.9:0;if(b.wp>.1&&!b.dying&&b.t%2==0){const y=rnd(b.y-1.5,SEA);part({k:3,x:b.x+rnd(1.1,-1.1),y,z:b.z+rnd(.8,-.4),vy:rnd(.10,.03),vz:.05,s:rnd(1.1,.6),ds:.015,life:26,r:.70,g:.66,b:.66,a:.5*b.wp,rot:rnd(6),sd:rnd(30)|0})}},
 acts:[sway('mud','mudr'),
  // 뛰기 : 뛸 길을 붉은 줄로 먼저 보이고, 뛰면서 진흙탄을 뱉는다. 떨어진 자리에서 물기둥이 온다. 다 뛰면 엎어진다
  function leaps(b,t,R){const W=R?42:48,D=52,C=W+D+6,n=R?4:3,k=Math.floor(t/C),u=t-k*C,p=G.p,X=F.hw*.78;if(!t){b.dr=b.x>0?-1:1;if(!b.tl){b.tl=1;toast('붉은 줄을 따라 뜁니다 · 떨어진 자리에서 물기둥이 옵니다')}}
   if(k<n){const s=k&1?b.dr:-b.dr,x0=s*X,x1=-x0;if(u<W){b.wp=Math.max(0,(b.wp||0)-.05);go(b,x0,MUDL,-23,.11);b.yw+=(-Math.sign(x0)*-.75-b.yw)*.1;b.px+=(.18-b.px)*.1;if(u==W-20)SND.sfx('croak');if(u<W-14)b.hy=clamp(p.y+1.4,F.yc-1.5,F.y1);b.arc=[x0,x1,b.hy,Math.min(1,u/14)]}
    else if(u<=W+D){const q=(u-W)/D,h=b.hy-MUDL;if(u==W){SND.sfx('whoosh');mudSplash(b.x,b.z,1)}b.x=mix(x0,x1,q);b.y=MUDL+h*4*q*(1-q);b.z=-23;b.px=(q-.5)*1.7;b.arc=[x0,x1,b.hy,1-q,q];const S=R?[.22,.40,.58,.76]:[.28,.5,.72];const i=S.findIndex(v=>u==W+Math.round(v*D));if(i>=0){volley(b.x,b.y,b.z+2.8,(i+k)&1?[[-2.2,.5],[2.2,.5]]:[[0,i>1?2:0]],.95,5);b.kick=1;SND.sfx('thock')}
     if(u==W+D){mudSplash(b.x,b.z,1.8);G.shake=7;SND.sfx('splash');spout(b,'v',clamp(p.x,-F.hw+.6,F.hw-.6),.95,.95,0)}}else b.arc=null;return}
   b.arc=null;return flop(b,t-n*C,130)},
  sway('mudr','mud'),
  // 덮치기 : 자리를 겨눈 뒤 뛰어올라 덮친다. 피하면 바로 앞 갯벌에 엎어진다
  function pounce(b,t,R){const W=R?64:74,D=36,p=G.p;if(t<W){if(!b.tp&&!t){b.tp=1;toast('고리에서 벗어나면 앞으로 엎어집니다')}if(t<W-30){b.lx=clamp(p.x,-F.hw*.9,F.hw*.9);b.ly=clamp(p.y,F.y0+1.2,F.y1-1)}if(t==4)SND.sfx('warn');b.wp=Math.max(0,(b.wp||0)-.04);go(b,b.lx*.5,MUDL+.4,-29,.08);b.px+=(-.30-b.px)*.08;b.yw+=(Math.atan2(b.lx-b.x,29)-b.yw)*.1;b.lane=Math.min(1,t/18);b.ln=W+D-t;b.c0=[b.x,b.y,b.z];return}
   const q=(t-W)/D;if(t==W){SND.sfx('whoosh');mudSplash(b.x,b.z,1.4)}b.ln=Math.max(0,W+D-t);if(q<=1){b.rx=1.9;b.ry=1.7;b.x=mix(b.c0[0],b.lx,q);b.z=mix(b.c0[2],.4,q*(.45+.55*q));b.y=mix(b.c0[1],b.ly,q)+3.6*Math.sin(Math.PI*q);b.px+=(-.5+1.3*q-b.px)*.2;b.lane=1-ease((q-.85)/.15);return}
   b.lane=0;b.rx=2.5;b.ry=2.3;const v=t-W-D-1;if(v<22){const k=v/22;b.z=mix(.4,-13,k);b.y=mix(b.ly,MUDL,k*k);b.px+=(.5-b.px)*.15;return}return flop(b,v-22,R?120:140)}],
 draw(e,t){const T=T3,k=e.kick||0,d=e.dying?Math.sin(t*.9)*.10:0,em=.02+(e.R?.07+.05*Math.sin(t*.2):0),y=e.y+(e.wp||0)*Math.sin(t*.06)*.2,c=e.R?[1.25,.82,.76]:0,fp=e.fp?1:0;
  if(e.arc){const[a,b,h,f,q=-1]=e.arc;GFX.ribbon([...Array(41)].map((_,i)=>{const u=i/40;return[mix(a,b,u),MUDL+(h-MUDL)*4*u*(1-u),-23.2]}),()=>.15,u=>[1.9,.32,.14,u<q?0:.85*f])}
  if(e.lane){laneRing(e.lx,e.ly,2.05,1.9,e.lane,clamp((e.ln||0)/80,0,1));GFX.ribbon([...Array(13)].map((_,i)=>{const u=i/12;return[mix(e.x,e.lx,u),mix(e.y,e.ly,u)+3.2*Math.sin(3.14*u)*(e.at<74?1:.4),mix(e.z+2,0,u)]}),u=>mix(.13,.06,u),()=>[1.7,.30,.14,.55*e.lane])}
  if(e.wp>.02&&y>SEA+2)for(const[w,a,o]of[[1.5,.45,0],[.9,.75,1.7]])GFX.ribbon([...Array(9)].map((_,i)=>{const u=i/8;return[e.x+Math.sin(t*.16+u*5+o)*.22*u,mix(y-1.1,SEA+.7,u),e.z+.2-o*.3]}),u=>w*(.62+.5*u+.08*Math.sin(u*9-t*.5)),u=>[.74,.70,.70,a*e.wp*(1-.25*u)]);
  drawMud(e.x,y,e.z,1.18*(1+k*.05),(e.yw||0)+clamp(e.vx*.8,-.4,.4)+d,(e.px||0)-k*.16,(e.roll||0)+(fp?.10*Math.sin(t*.13):clamp(-e.vx*.9,-.25,.25)),1,e.fl*.06,em,c);
  if(fp&&e.soft>1)for(let i=0;i<5;i++){const a=t*.07+i*1.2566;GFX.put(STAR,M4.mul(T(e.x+Math.cos(a)*2.2,y+3.9+Math.sin(a)*.4,e.z+1.4+Math.sin(a)*1.4,.58,.5*Math.sin(t*.08+i),1.35),T(0,0,0,1,t*.05+i)),0,.45)}}};

/* ---------- 보스 : 황포돛배 ---------- */
const SAILY=-8.3,SAILZ=-22.5; // 몸의 가운데 높이와 머무는 거리. 배는 이보다 4.3 아래, 3 뒤에 그린다
const ride=(b,k=1,s=.035)=>go(b,Math.sin(b.t*.0115)*F.hw*.50*k,SAILY+Math.sin(b.t*.045)*.3,SAILZ,s);
// 등불탄 : [어느 등(-1 왼쪽, 0 뱃머리, 1 오른쪽), 좌우, 위아래]
const lamps=(...L)=>(b,t,R)=>{const n=R?62:74;ride(b);if(t%n==22){const p=G.p,A=L[(t/n|0)%L.length];for(const[s,a,c]of R?[...A,[0,0,2.8],...(A.length<4?[[0,0,-2.8]]:[])]:A)shoot(b.x+s*3.3,b.y-(s?1.0:3.2),b.z+3.4,p.x+a,p.y+c,s?.95:1,s?6:0);b.kick=1;SND.sfx('guard')}return t>n*4+8};
const ANW=66,ANF=30,ANT=9.5; // 닻 : 줄이 보이는 걸음, 던져 올라가는 걸음, 떨어지기 시작하는 높이(F.y1 위)
const anY=q=>F.y1+ANT-.045*q*q-.30*q; // 떨어지기 시작하고 q걸음 뒤의 높이
BOSSES.sail={nm:'황포돛배',sb:'돛이 노을을 가립니다',hp:4700,sc:30000,rx:3.2,ry:5.0,rz:3.2,col:C3('#7a5030','#d89a38','#c8281e','#3a2414'),
 enter(b,t){const L=205;b.tn??=.25;b.an??=[];if(t<L){const k=t/L;b.z=mix(-235,SAILZ,k);b.x=riverX(b.z)*nr(-50-b.z,0,60);b.y=SAILY+Math.sin(t*.06)*.3;b.up=ease((k-.45)/.4);if(t%3==0)for(const s of[-1,1])part({k:3,x:b.x+s*2.4,y:SEA+1,z:b.z+2,vx:s*.10,vy:.10,vz:-.02,s:1.3,ds:.03,life:36,r:.74,g:.66,b:.62,a:.55,rot:rnd(6),sd:rnd(30)|0});if(t%24==0)SND.sfx('creak')}else{b.up=1;ride(b,.3,.05);if(t==L+6){SND.sfx('gust');SND.sfx('chain');G.shake=8}}return t>=L+46},
 rest(b){ride(b,.8)},idle(b){b.tn+=(.25*Math.sin(b.t*.02)-b.tn)*.05},
 tick(b){b.kick=b.kick>.05?b.kick*.9:0;b.an??=[];if(!b.dying&&b.t%4==0&&b.on)for(const s of[-1,1])part({k:3,x:b.x+s*2.5,y:SEA+1,z:b.z+1.5,vx:s*.05,vy:.05,vz:scr()*.7,s:rnd(.9,.5),ds:.02,life:30,r:.74,g:.66,b:.62,a:.4,rot:rnd(6),sd:rnd(30)|0});
  if(b.soft>1&&!b.dying&&b.t%3==0)part({k:3,x:b.x+rnd(3,-3),y:b.y+rnd(5,-1),z:b.z-3,vx:rnd(.10,-.10),vy:.02,s:.5,life:30,r:.9,g:.7,b:.4,a:.35,rot:rnd(6),sd:3});
  // 닻 : 붉은 두 줄 사이로 떨어지고, 사슬에 끌려 돌아간다
  const p=G.p;for(const a of b.an){a.t++;if(b.dying){a.dead=1;continue}const q=a.t-ANW,B=[b.x+a.s*2.6,b.y-1.6,b.z+3];if(a.t<30&&a.fo!=null){const x=clamp(p.x+a.fo,-F.hw+.4,F.hw-.4);a.x+=(x-a.x)*.2}if(q<0){const w=a.t*.22;[a.X,a.Y,a.Z]=[B[0]+Math.sin(w)*1.1*a.s,B[1]+2.4+Math.abs(Math.sin(w*.5))*1.4,B[2]+1]}
   else if(q<ANF){const k=q/ANF;if(!q){SND.sfx('chain');SND.sfx('whoosh');b.kick=1}a.X=mix(B[0],a.x,ease(k));a.Z=mix(B[2]+1,0,k);a.Y=mix(B[1]+3,F.y1+ANT,k)+3*Math.sin(3.14*k)}
   else if(!a.dn){a.X=a.x;a.Z=0;a.Y=anY(q-ANF);if(!p.dead&&Math.abs(p.x-a.x)<1.55&&Math.abs(p.y-a.Y-.4)<2.1)die();if(a.Y<SEA+.5){a.dn=1;splashAt(a.x,0,1.6);SND.sfx('thock');G.shake=Math.max(G.shake,8)}}
   else{const k=Math.min(1,++a.dn/40);a.X=mix(a.x,B[0],ease(k));a.Z=mix(-1,B[2],k);a.Y=mix(SEA+.3,B[1],k*k);if(k==1)a.dead=1}}b.an=b.an.filter(a=>!a.dead)},
 acts:[lamps([[-1,-2.4,0],[0,0,0],[1,2.4,0],[-1,-4.8,.7],[1,4.8,.7]],[[-1,-2.2,1.2],[1,2.2,1.2],[0,0,-2.5]],[[-1,-2.4,-.7],[0,0,0],[1,2.4,-.7],[0,0,2.7]],[[-1,-2.2,-1.2],[1,2.2,-1.2],[0,0,2.5]]),
  // 닻 던지기 : 붉은 두 줄이 자리를 알리고, 그 사이로 닻이 떨어진다
  function anchor(b,t,R){const C=R?88:104,n=R?4:3,k=t/C|0;ride(b,.7);if(!t&&!b.ta){b.ta=1;toast('붉은 두 줄 사이로 닻이 떨어집니다')}if(k<n&&t%C==8){const s=k&1?1:-1,A=[[0,s]];if(k==n-1||R&&k==1)A.push([(G.p.x>0?-1:1)*6,-s]);for(const[f,q]of A)b.an.push({t:0,x:clamp(G.p.x+f,-F.hw+.4,F.hw-.4),fo:f,s:q,X:b.x,Y:b.y,Z:b.z});SND.sfx('warn')}if(k<n&&t%C==58){const s=k&1?1:-1;shoot(b.x+s*3.3,b.y-1,b.z+3.4,G.p.x,G.p.y,.95,6);b.kick=1;SND.sfx('guard')}return t>n*C+30&&!b.an.length},
  function wind(b,t,R){return windAct(b,t,R)},
  // 그물 던지기 : 찢어진 틈이나 그물 바깥으로 피한다
  function nets(b,t,R){const I=132,n=R?3:2;ride(b,.8);if(t==2&&!b.tn2){b.tn2=1;toast('그물은 찢어진 틈으로 빠져나갑니다')}const u=t-26;if(u>=0&&u%I==0&&u/I<n){b.kick=1;SND.sfx('gust');spit('n','cast',b.x,b.y+.5,b.z+3.6,{z0:b.z+3.6,vv:.135})}if(R&&u%I==70&&u/I<n)for(const q of u/I&1?[0]:[-1.4,1.4])shoot(b.x-3.3,b.y-1,b.z+3.4,G.p.x+q,G.p.y,.95,6);return u>n*I+20},
  function anchor(b,t,R){return BOSSES.sail.acts[1](b,t,R)},
  function wind(b,t,R){return windAct(b,t,R)}],
 draw(e,t){const k=e.kick||0,w=Math.sin(t*.045),d=e.dying?1:0,y=e.y-4.3-(d?e.dt*.035:0),em=e.R?.07+.05*Math.sin(t*.2):0,c=e.R?[1.2,.84,.78]:0,z=e.z-3,rz=.03*w+clamp(-e.vx*.8,-.12,.12)+(d?e.dt*.004:0);
  drawSail(e.x,y,z,1.22,clamp(e.vx*1.6,-.4,.4)-.05,.02*Math.cos(t*.045)-k*.05,rz,e.tn||0,e.fl*.05,em,c);for(const s of[-1,1])GFX.sp(1,e.x+s*1.42,y+1.55,z+6.3,1.3+k*.6,1.2,.55,.12,.42+.2*k,0);
  for(const a of e.an||[]){const u=a.t-ANW-ANF,on=Math.min(1,a.t/14)*(a.dn?Math.max(0,1-a.dn/10):1);if(on>0){const hot=Math.abs(G.p.x-a.x)<1.7,q=hot?RED:PALE;for(const s of[-1.55,1.55]){const P=[[a.x+s,SEA+1,0],[a.x+s,F.yc,0],[a.x+s,F.y1+4,0]];GFX.ribbon(P,()=>.13,()=>[.05,.02,.06,.42*on]);GFX.ribbon(P,()=>.07,()=>[...q,on*(a.t>30?1:.55+.35*Math.sin(t*.6))])}}
   const B=[e.x+a.s*2.6,y+2.7,e.z+3],dn=!!a.dn;GFX.put(ANCH,T3(a.X,a.Y,a.Z,.95,t*.04,dn?1.2:.12,.12*Math.sin(t*.13)),0,.12);const sag=u<0&&a.t>=ANW?2.5:u>=0&&!dn?5:.6;GFX.ribbon([...Array(17)].map((_,i)=>{const q=i/16;return[mix(a.X,B[0],q),mix(a.Y+(dn?.6:2.4),B[1],q)+sag*Math.sin(q*3.14),mix(a.Z,B[2],q)]}),q=>.10+.07*(Math.floor(q*16)&1),q=>(Math.floor(q*16)&1)?[.05,.055,.065,1]:[.22,.23,.26,1])}}};
// 돛바람 : 바람 띠를 보낸 뒤 바람이 바뀌어 돛이 뒤집힌다. 그동안 두 배로 다친다
function windAct(b,t,R){const I=R?72:86,n=R?4:3,E=52+n*I;ride(b,t>E?.3:.6);if(t==3){SND.sfx('gust');if(!b.tw){b.tw=1;toast('돛바람은 위나 아래로 피합니다')}}const i=(t-52)/I;if(i>=0&&i%1==0&&i<n){const y=clamp(G.p.y,F.y0+.8,F.y1-.8);spout(b,'h',y,.90,1.1,1);puffs(b.x,b.y+2,b.z+2,8,1.6,.18,[.85,.72,.55],.4)}
 if(t<E){b.tn+=(.55*Math.sin(t*.06)-b.tn)*.08;return}const v=t-E;if(!v){SND.sfx('creak');SND.sfx('gust');if(!b.ts){b.ts=1;toast('바람이 바뀌어 돛이 뒤집힙니다 · 지금이 기회')}}if(v%36==20&&v<130)SND.sfx('creak');b.soft=v<150?2:1;b.tn=v<150?1.5*Math.sin(v/150*3.1416)*(b.sd||1)+.14*Math.sin(v*.45):b.tn*.9;return v>164}

/* ---------- 구간 : 표를 적는 법은 stageone.js와 같다. 말뚝 그물이 지나는 동안에는 적이 그물에 겹치지 않게 비워 둔다 ---------- */
STAGES.push({name:'갈대밭 하구',ob:'갈대밭 하구를',next:['염전 노을','왕짱뚱어가 갯벌로 돌아가고 하늘이 보랏빛으로 물듭니다'],mid:'mud',boss:'sail',songs:['R','mudk','S','sail'],L:MARSH,env:['sun1','sun2','sun2'],rush:'밀물 질주 · 물살이 빨라집니다',cp:[[1,64,'보스']],
 sp:[[[0,1],[RUSHT[0]-2,1],[RUSHT[0],2.4],[RUSHT[1],2.4],[RUSHT[1]+2,1]],[[0,1],[14,1],[16,1.5],[25.5,1.5],[27.5,1],[45,1],[47,1.7],[55,1.7],[57,1]]],
 ev:[[[21.5,'deck'],
   [43.6,'stake',null,0,1,null,'낮은 그물은 위로 · 높은 그물은 아래로 지납니다'],[45.4,'stake',null,2,3],[46.2,'gift',0,-.55],[47.4,'stake',null,0,1],[49.4,'stake',.35,0,3],[50.0,'gift',.35,.1],[51.4,'stake',-.4,0,3],[53.6,'stake',null,2,3]],
  [[16.6,'stake',-.45,0,3,null,'말뚝 그물 · 초록 등이 켜진 칸으로 지납니다'],[18.4,'gift',.4,-.2],[18.8,'stake',.4,0,3],[21.0,'stake',-.1,0,3],[23.2,'stake',.55,0,3],[23.8,'gift',.5,-.5],
   [47.4,'stake',.3,0,3,1,'한 칸만 뚫려 있습니다 · 초록 등에 높이를 맞춥니다'],[49.6,'stake',-.35,0,3,2],[51.8,'stake',-.2,0,3,1],[52.3,'gift',-.2,-.4],[54,'stake',.4,0,3,2]]],
 w:[[[3,'k',9,'ribbon'],[7,'l',2,'loft'],[10,'b',1,'carry'],[12.5,'r',2,'scuttle'],[16.5,'i',2,'bob'],
   [24.5,'k',10,'ribbon'],[27.5,'l',3,'loft'],[30,'j',1,'cage'],[31.5,'b',1,'carry'],[33,'r',2,'scuttle'],
   [42.5,'k',12,'ribbon'],[47.8,'k',12,'ribbon'],[56.5,'i',3,'bob'],[58.5,'k',9,'ribbon']],
  [[2.5,'n',1,'cast'],[5.5,'r',2,'scuttle'],[8,'b',1,'carry'],
   [27,'k',11,'ribbon'],[29.5,'j',1,'cage'],[31.5,'l',3,'loft'],[35,'n',2,'cast'],[37,'b',1,'carry'],[39.5,'i',3,'bob'],
   [56.5,'j',1,'cage'],[57.5,'r',2,'scuttle'],[59,'b',1,'carry'],[60.5,'l',3,'loft']]],len:[62.5,65]});
