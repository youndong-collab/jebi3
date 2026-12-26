'use strict';
/* 산골 계곡의 적과 보스, 그리고 새끼 제비
   적 : d 물잠자리, f 연잎을 쓴 개구리, s 물총새, c 물방울을 탄 가재, b 박(보물), j 회오리에 갇힌 새끼 제비. 모두 큰바람에 날려 올라온 계곡 식구들이다 */
const FC=(c,m)=>ATLAS.flat(c,m);
// 물잠자리 : 검푸른 날개는 한쪽씩 따로 움직인다
const DFB=(()=>{const M=new Mesh(48),b=FC('#16a08c','#c000d0'),e=FC('#7a1c14','#d00020');ball(M,0,0,-.22,.20,.22,.36,b,7,10);ball(M,0,.04,-.62,.17,.16,.16,b,6,9);for(const s of[-1,1])ball(M,s*.15,.08,-.68,.13,.14,.13,e,6,8);tube(M,[[0,0,.05],[0,.04,.55],[0,.02,1.1],[0,-.06,1.6]],u=>.095-.045*u,b,7);for(let i=0;i<4;i++)M.lathe(0,0,0,[[0,0],[0,0]],3,b);return M})(),
  DFW=(()=>{const M=new Mesh(48),T=ATLAS.tile(128,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#2f6fb8');g.addColorStop(.35,'#1c3a86');g.addColorStop(1,'#141b46');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#6fa8e0';x.lineWidth=1.2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(0,h*(.1+i*.1));x.lineTo(w,h*(.02+i*.12));x.stroke()}x.fillStyle='#e8f2ff';x.fillRect(w*.86,h*.08,w*.06,h*.12)},'#a00820');M.plate([[.08,-.32],[.6,-.55],[1.25,-.66],[1.52,-.50],[1.30,-.26],[.6,-.14],[.08,-.18]],x=>.10+x*.10,.025,T);M.plate([[.08,-.12],[.6,-.06],[1.2,.06],[1.36,.28],[1.05,.40],[.45,.22],[.08,.06]],x=>.06+x*.06,.025,T);return M})(),DFL=mirror(DFW,48);
// 개구리와 연잎 양산
const FROG=(()=>{const M=new Mesh(20),g=FC('#3f8a34','#900000'),d=FC('#25521f','#900000'),b=FC('#d2562c','#700000'),y=FC('#f2c53a','#a01000');ball(M,0,-.30,.05,.46,.42,.52,g,8,12);ball(M,0,-.40,-.16,.38,.32,.40,b,7,10);ball(M,0,-.02,-.22,.40,.26,.34,g,7,11);for(const s of[-1,1]){ball(M,s*.24,.20,-.34,.15,.15,.14,y,6,9);ball(M,s*.25,.21,-.44,.07,.10,.06,dark,5,7);ball(M,s*.42,-.52,.18,.20,.17,.30,g,6,8);tube(M,[[s*.46,-.62,.0],[s*.66,-.90,.06],[s*.50,-1.22,.16],[s*.60,-1.40,-.05]],.075,g,6);ball(M,s*.18,-.10,.18,.07,.05,.16,d,4,6)}tube(M,[[.30,-.36,-.26],[.44,-.05,-.52],[.16,.22,-.56]],.065,g,6);tube(M,[[-.30,-.36,-.26],[-.36,-.62,-.44],[-.24,-.80,-.52]],.065,g,6);return M})(),
  LEAF=(()=>{const M=new Mesh(20),T=ATLAS.tile(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,3,w/2,h/2,w*.52);g.addColorStop(0,'#e6f0b4');g.addColorStop(.12,'#8cc24e');g.addColorStop(.75,'#4f9a3c');g.addColorStop(.92,'#cfe08a');g.addColorStop(1,'#eef4c0');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#dcebae';x.lineWidth=2;for(let i=0;i<14;i++){const a=i*.4488;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(a)*w*.44,h/2+Math.sin(a)*w*.44);x.stroke()}},'#480800');M.surf(5,28,(u,v)=>{const a=v*6.28318,r=1.42*u*(1+.05*Math.sin(a*7)*u);return[Math.sin(a)*r,1.32-.42*u*u+.09*Math.sin(a*7)*u*u,Math.cos(a)*r]},T,(u,v,p)=>[.5+p[0]/3,.5+p[2]/3]);tube(M,[[.10,-.05,-.55],[.10,.7,-.34],[0,1.30,0]],.045,FC('#7fae4a','#400000'),6);return M})();
// 물총새
const KFB=(()=>{const M=new Mesh(24),b=FC('#1c86d8','#a00830'),o=FC('#dc7a30','#600000');ball(M,0,0,.05,.27,.25,.56,b,8,11);ball(M,0,-.08,.0,.24,.21,.48,o,7,10);ball(M,0,.09,-.52,.25,.24,.27,b,7,11);ball(M,0,.0,-.60,.17,.13,.20,white,5,8);for(const s of[-1,1]){ball(M,s*.18,.12,-.66,.055,.055,.05,dark,5,7);ball(M,s*.20,.03,-.44,.09,.08,.12,o,5,7)}M.surf(4,7,(u,v)=>{const a=v*6.283,r=.085*(1-u*.92);return[Math.sin(a)*r,.05+Math.cos(a)*r,-.74-.62*u]},dark);M.plate([[-.10,.5],[.10,.5],[.20,1.0],[0,1.08],[-.20,1.0]],.02,.04,b);return M})(),
  KFW=(()=>{const M=new Mesh(24),T=ATLAS.tile(64,32,(x,w,h)=>{x.fillStyle='#1560b0';x.fillRect(0,0,w,h);x.fillStyle='#48c4f4';x.fillRect(0,0,w*.45,h*.7);x.fillStyle='#0c2c66';for(let i=0;i<5;i++)x.fillRect(w*(.5+i*.1),h*.3,2,h*.7)},'#800820');M.plate([[.1,-.26],[.6,-.44],[1.3,-.16],[1.1,.10],[.6,.24],[.1,.26]],x=>.05+x*.12,.04,T);return M})(),KFL=mirror(KFW,24);
// 가재
const CRAY=(()=>{const M=new Mesh(8),r=FC('#a83a24','#a80000'),d=FC('#6e2216','#900000'),l=FC('#d8764a','#900000');ball(M,0,0,-.10,.46,.34,.70,r,9,13);ball(M,0,.12,-.62,.26,.2,.3,d,6,9);for(let i=0;i<5;i++)ball(M,0,-.02-.05*i*i*.5,.52+i*.24,.40-.045*i,.26-.03*i,.19,i&1?d:r,6,10);M.plate([[0,1.5],[.42,1.72],[.30,2.08],[0,1.98],[-.30,2.08],[-.42,1.72]],-.42,.06,l,d);
  for(const s of[-1,1]){tube(M,[[s*.34,.02,-.50],[s*.80,.12,-.72],[s*.78,.18,-1.10]],.095,r,6);ball(M,s*.82,.20,-1.42,.25,.17,.42,l,7,10);M.plate([[s*.66,-1.68],[s*.60,-2.10],[s*.78,-1.86]],.20,.12,l,d);M.plate([[s*.92,-1.68],[s*1.02,-2.12],[s*.80,-1.80]],.20,.12,r,d);for(let i=0;i<3;i++)tube(M,[[s*.36,-.08,-.25+i*.26],[s*.76,-.02,-.30+i*.30],[s*.86,-.38,-.28+i*.34]],.05,d,5);M.box(s*.15,.33,-.76,.05,.2,.05,d);ball(M,s*.15,.45,-.78,.085,.085,.085,dark,5,7);tube(M,[[s*.10,.12,-.85],[s*.40,.42,-1.35],[s*.75,.55,-1.7]],.022,l,4)}return M})();
// 박 : 새끼줄로 묶은 둥근 박에 잎사귀 날개가 달렸다
const GOURD=(()=>{const M=new Mesh(6),T=ATLAS.tile(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#dfe6a6');g.addColorStop(.5,'#f0e8b8');g.addColorStop(1,'#c8b878');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.35;for(let i=0;i<60;i++){x.fillStyle=i&1?'#b8c878':'#fff8d8';x.beginPath();x.ellipse(rnd(w),rnd(h),rnd(7,2),rnd(12,4),0,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='#9a6c34';x.lineWidth=7;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*w/4,0);x.lineTo(i*w/4,h);x.stroke()}x.beginPath();x.moveTo(0,h*.52);x.lineTo(w,h*.52);x.stroke();x.strokeStyle='#d8a860';x.lineWidth=2.5;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*w/4,0);x.lineTo(i*w/4,h);x.stroke()}x.beginPath();x.moveTo(0,h*.52);x.lineTo(w,h*.52);x.stroke()},'#600800');M.surf(12,24,(u,v)=>{const p=.04+u*3.06,a=v*6.28318;return[Math.sin(p)*Math.sin(a)*1.02,Math.cos(p)*.90,Math.sin(p)*Math.cos(a)*1.02]},T,(u,v)=>[v,u]);tube(M,[[0,.86,0],[.05,1.12,.02],[.22,1.30,.06]],.09,FC('#6f8a3a','#400000'),7);M.lathe(0,.82,0,[[.02,.14],[.24,.06],[.30,0]],10,FC('#8a5a2a','#300000'));return M})(),
  GLF=(()=>{const M=new Mesh(6);M.plate([[.8,0],[1.15,-.42],[1.7,-.52],[2.15,-.20],[2.3,.12],[1.85,.36],[1.25,.38]],x=>.15+(x-.8)*.25,.05,FC('#5fae3c','#600800'),FC('#2f6a24','#400000'));return M})(),GLL=mirror(GLF,6);
/* 새끼 제비 : 둥근 몸에 노란 입꼬리. 다섯 마리가 저마다 다른 빛깔의 목도리를 둘렀다 */
const CHICK=(()=>{const M=new Mesh(8),n=FC('#34569c','#900010'),c=FC('#f4e8cc','#300800'),r=FC('#a8502a','#400000'),y=FC('#ffc636','#600800');ball(M,0,0,.08,.44,.36,.52,n,9,13);ball(M,0,-.09,.05,.46,.33,.50,c,8,12);ball(M,0,.30,-.34,.42,.38,.39,n,9,13);ball(M,0,.30,.34,.15,.12,.20,c,6,9);for(let i=-1;i<2;i++)tube(M,[[i*.03,.62,-.30],[i*.10,.80,-.22],[i*.20,.88,-.06]],.045,n,5);for(const s of[-1,1])ball(M,s*.33,.22,-.46,.13,.11,.12,r,6,8);ball(M,0,.14,-.52,.23,.18,.22,r,6,9);ball(M,0,.22,-.74,.15,.06,.14,y,5,9);ball(M,0,.15,-.72,.12,.05,.12,FC('#e08a20','#500800'),5,8);for(const s of[-1,1]){ball(M,s*.20,.36,-.60,.085,.095,.06,dark,6,8);ball(M,s*.185,.40,-.655,.028,.03,.02,white,4,6);M.plate([[s*.03,.52],[s*.20,.50],[s*.36,1.02],[s*.22,.92]],.02,.045,n)}return M})(),
  CHW=(()=>{const M=new Mesh(8);M.plate([[.26,-.22],[.62,-.30],[.98,-.02],[.92,.22],[.60,.30],[.26,.26]],x=>.06+x*.10,.05,FC('#1b2c5c','#900010'),FC('#3a5aa0','#900010'));return M})(),CHL=mirror(CHW,8),KNECK=(()=>{const M=new Mesh(8);M.surf(16,6,(u,v)=>{const a=u*6.28318,b=v*6.28318,R=.44+.085*Math.cos(b);return[Math.sin(a)*R,.13+.10*Math.cos(a)+.08*Math.sin(b),-.20+Math.cos(a)*R*.55]},white);return M})();
const KIDC=[[1.0,.70,.10],[.85,.10,.10],[.10,.32,.85],[.92,.90,.82],[.10,.10,.14]]; // 황 적 청 백 흑
// 축이 z인 판을 돌려 놓은 상자
const rbox=(M,a,r,z,w,h,d,tl)=>{const C=Math.cos(a),S=Math.sin(a),P=[];for(const[i,j,k]of[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]){const x=i*w/2,y=r+j*h/2;P.push([x*C-y*S,x*S+y*C,z+k*d/2])}for(const f of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])M.face(f.map(i=>P[i]),tl,[[0,0],[1,0],[1,1],[0,1]])};
/* 물레방아 : 반지름 4. 바퀴 면이 z를 보고 선다. 얼굴은 따로 두어 바퀴가 돌아도 바로 서 있다 */
const WHL=(()=>{const M=new Mesh(6),wd=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#8c6238';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=['#6e4826','#a87c4c','#7a5530'][i%3];x.fillRect(0,rnd(h),w,rnd(2.4,.8))}for(let i=0;i<16;i++){x.fillStyle='#5d7c3a';x.globalAlpha=.55;x.beginPath();x.ellipse(rnd(w),h-rnd(10),rnd(14,5),rnd(7,2),0,0,7);x.fill()}x.globalAlpha=1},'#680000'),dk=FC('#55381e','#600000'),ir=FC('#4a4c52','#a000b0');
  const ring=(R,z,r,tl)=>tube(M,[...Array(25)].map((_,i)=>[Math.sin(i/24*6.28318)*R,Math.cos(i/24*6.28318)*R,z]),r,tl,6);for(const z of[-.95,.95]){ring(3.72,z,.24,dk);ring(2.72,z,.16,dk);ring(3.98,z,.09,ir)}
  for(let i=0;i<12;i++){const a=i/12*6.28318;rbox(M,a,3.55,0,.15,1.35,2.05,wd);const b=a+.13;rbox(M,b,3.30,0,.72,.13,1.95,wd)}for(let i=0;i<6;i++)for(const z of[-.95,.95])rbox(M,i/6*6.28318*.5+.13,0,z,.30,7.3,.22,wd);
  M.surf(1,14,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*.5,Math.cos(a)*.5,-1.5+u*3]},dk);return M})(),
  WFACE=(()=>{const M=new Mesh(3),T=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,8,w/2,h/2,w*.52);g.addColorStop(0,'#c08a52');g.addColorStop(.7,'#9a6838');g.addColorStop(1,'#5e3c1e');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.5;x.strokeStyle='#6e4826';x.lineWidth=2;for(let i=1;i<8;i++){x.beginPath();x.arc(w/2,h/2,i*17,0,7);x.stroke()}x.globalAlpha=1;x.strokeStyle='#4a4038';x.lineWidth=16;x.beginPath();x.arc(w/2,h/2,w*.455,0,7);x.stroke();x.fillStyle='#d8a848';for(let i=0;i<12;i++){x.beginPath();x.arc(w/2+Math.cos(i*.5236)*w*.455,h/2+Math.sin(i*.5236)*w*.455,5,0,7);x.fill()}
      for(const s of[-1,1]){const X=w/2+s*w*.175;x.fillStyle='#2a1408';x.beginPath();x.ellipse(X,h*.44,w*.125,h*.105,0,0,7);x.fill();x.fillStyle='#ffe680';x.beginPath();x.ellipse(X,h*.45,w*.105,h*.085,0,0,7);x.fill();x.fillStyle='#c81e10';x.beginPath();x.arc(X-s*w*.02,h*.46,w*.050,0,7);x.fill();x.fillStyle='#180804';x.beginPath();x.arc(X-s*w*.02,h*.46,w*.024,0,7);x.fill();x.fillStyle='#2a1408';x.beginPath();x.moveTo(w/2+s*w*.03,h*.43);x.lineTo(w/2+s*w*.34,h*.24);x.lineTo(w/2+s*w*.36,h*.33);x.lineTo(w/2+s*w*.05,h*.50);x.fill()}
      x.fillStyle='#6e4826';x.beginPath();x.ellipse(w/2,h*.565,w*.05,h*.035,0,0,7);x.fill();x.fillStyle='#2a1408';x.beginPath();x.moveTo(w*.24,h*.74);x.quadraticCurveTo(w*.5,h*.58,w*.76,h*.74);x.quadraticCurveTo(w*.5,h*.86,w*.24,h*.74);x.fill();x.fillStyle='#f6ecd0';for(let i=0;i<6;i++){const u=.315+i*.063,k=Math.abs(i-2.5);x.fillRect(w*u,h*(.675+k*.012),w*.052,h*.042);x.fillRect(w*u,h*(.765-k*.010),w*.052,h*.034)}},
      (x,w,h)=>{x.fillStyle='#680000';x.fillRect(0,0,w,h);x.fillStyle='#205000';for(const s of[-1,1]){x.beginPath();x.ellipse(w/2+s*w*.175,h*.45,w*.105,h*.085,0,0,7);x.fill()}});
    M.surf(8,28,(u,v)=>{const a=v*6.28318,r=1.85*u;return[Math.sin(a)*r,Math.cos(a)*r,1.18+.62*(1-u*u)]},T,(u,v,p)=>[.5+p[0]/3.8,.5-p[1]/3.8]);M.surf(1,28,(u,v)=>{const a=v*6.28318;return[Math.sin(a)*1.85,Math.cos(a)*1.85,1.18-u*.5]},FC('#4a4038','#800040'));return M})();
// 물레방아가 던지는 물통
const PAIL=(()=>{const M=new Mesh(8),T=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#a87444';x.fillRect(0,0,w,h);for(let i=0;i<12;i++){x.fillStyle='#6e4826';x.fillRect(i*w/12,0,2.5,h)}x.fillStyle='#5a5c62';x.fillRect(0,h*.16,w,h*.12);x.fillRect(0,h*.72,w,h*.12)},'#600020');M.lathe(0,0,0,[[.92,.72],[.86,.2],[.76,-.4],[.70,-.75],[.0,-.76]],16,(u,v)=>T(v,u));M.lathe(0,.55,0,[[0,0],[.84,0]],16,FC('#3f9ad0','#e00800'));tube(M,[[-.88,.6,0],[-.6,1.25,0],[0,1.5,0],[.6,1.25,0],[.88,.6,0]],.06,wood,6);return M})();

/* ---------- 규칙 ---------- */
Object.assign(KIND,{
 d:{hp:4,sc:100,r:1.15,col:C3('#16a08c','#1c3a86','#6fa8e0')},f:{hp:16,sc:180,r:1.35,boom:1.15,col:C3('#4f9a3c','#d2562c','#cfe08a')},s:{hp:4,sc:130,r:.95,boom:.7,col:C3('#1c86d8','#dc7a30','#ffffff')},
 c:{hp:45,sc:350,r:1.6,boom:1.4,col:C3('#a83a24','#d8764a','#9fd4ec')},b:{hp:20,sc:400,r:1.2,boom:1.5,col:C3('#f0e8b8','#9a6c34','#5fae3c')},j:{hp:40,sc:2000,r:1.6,boom:.8,col:C3('#e8f4e0','#8cc24e','#ffffff')}});
Object.assign(GAP,{vee:0,ring:0,hover:9,dash:26,crawl:40,carry:0,cage:0});
Object.assign(MOVE,{
 // 물결치듯 다가오다가 코앞에서 머리 위로 빠진다
 snake(e,t,W,H){e.x=e.s*Math.sin(t*.022)*W*.78;e.z=Z(.02)+t*.165;e.y=F.yc+e.hk*H*.35+Math.sin(t*.031+e.i*.25)*H*.38+lift(e.z)},
 // V자로 벌려 곧장 지나간다
 vee(e,t,W,H){const o=e.i-(e.n-1)/2;e.x=e.s*W*.18+o*Math.min(2.4,W*1.7/e.n);e.y=F.yc+e.hk*H*.55+Math.abs(o)*1.05;e.z=Z(.02)-Math.abs(o)*1.4+t*.175},
 // 둥글게 돌며 다가온다. 가까워지면 고리가 벌어져 한가운데로 빠져나갈 수 있다
 ring(e,t,W,H){const a=t*.026*e.s+e.i/e.n*6.283,z=Z(.0)+t*.14,k=1+.7*ease((z+20)/14);e.x=e.s*W*.22*Math.sin(t*.011)+Math.cos(a)*W*.44*k;e.y=F.yc+e.hk*H*.2+Math.sin(a)*W*.52*k;e.z=z},
 // 개구리 : 물에서 뛰어올라 연잎을 펴고 한동안 떠 있다가 내려간다
 hover(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,y=F.yc+((e.i&1?.42:-.28)+e.hk*.25)*H+Math.sin(t*.025+e.i*2)*.7;e.z=-25+3.5*(e.i&1)+t*.010;e.x=mix(wade(e,o*1.7),o*W*.72+Math.sin(t*.02+e.i)*.8,ease(t/70)*(1-ease((t-440)/60)));const u=t/62;e.y=t<62?mix(SEA+.4,y+1.8,Math.sin(Math.min(1,u)*1.75)/Math.sin(1.75)):t<96?mix(y+1.8,y,ease((t-62)/34)):t<440?y:y-(((t-440)*.052)**2)*4;e.wet=t<96||t>440;if(t==1)splashAt(e.x,e.z);if(t>440&&e.y<SEA+.5){splashAt(e.x,e.z);e.gone=1}e.op=ease((t-48)/16)},
 // 물총새 : 멀리서 겨눈 뒤 곧장 내리꽂는다. 지나갈 길과 닿을 자리가 먼저 보인다
 dash(e,t,W,H){if(!e.go){const p=G.p,j=e.i%3;e.tx=clamp(p.x+(j==1?0:j-1)*W*.4,-W*.95,W*.95);e.ty=clamp(p.y+[1.7,0,-1.7][j],F.y0+.3,F.y1);e.sx=e.x;e.sy=e.y;e.go=1}const u=Math.max(0,t-DASH),q=(u*.30+(u*.0165)**2*20)/40;e.wet=1;e.x=mix(e.sx,e.tx,q);e.y=mix(e.sy,e.ty,q)+(u?0:Math.sin(t*.2)*.15);e.z=-40+40*q;if(t==DASH)SND.sfx('whoosh')},
 // 가재 : 물방울을 타고 솟아 천천히 다가온다
 crawl(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,y=F.yc+Math.sin(t*.015+e.i*2.4)*H*.42;e.x=mix(wade(e,o*1.7),o*W*.5+Math.sin(t*.012+e.i*2)*W*.3,ease(t/90)*(1-ease((t-620)/60)));e.y=t<80?mix(SEA,y,ease(t/80)):y-(t>620?((t-620)*.05)**2:0);e.wet=t<80||t>620;e.z=-25+t*.009;if(t==1)splashAt(e.x,e.z);if(t>620&&e.y<SEA+.5){splashAt(e.x,e.z);e.gone=1}},
 carry(e,t,W,H){e.x=Math.sin(t*.012+(e.s>0?0:3.14))*W*.66;e.y=F.yc+Math.sin(t*.0165+e.hk*3)*H*.40+(t>480?((t-480)*.045)**2:0);e.z=t<100?-22-.0024*(100-t)**2:-22+Math.sin((t-100)*.025)*1.6;if(t>600)e.gone=1},
 cage(e,t,W,H){e.x=Math.sin(t*.012)*W*.5;e.y=F.yc+Math.sin(t*.0155)*H*.34+(t>1080?((t-1080)*.04)**2:0);e.z=t<110?-21-.00225*(110-t)**2:-21+Math.sin((t-110)*.021)*1.8;if(t==-70)toast('새끼 제비가 회오리에 갇혀 있습니다');if(t%80==30)SND.sfx('chirp');if(t>1200)e.gone=1}});
// 물 위의 자리 : 물길 가운데에서 o만큼 비켜선 곳. 부드럽게 따라간다
const wade=(e,o)=>{const x=riverX(e.z)+o;return e.wd=e.wd==null?x:mix(e.wd,x,.2)};
// 다가오는 길. t는 -APR에서 0까지. nr = 싸울 자리에 가까운 정도(멀면 0)
const nr=(z,a=60,b=70)=>1-ease((-z-a)/b),alongRiver=(e,y,a,b)=>{const k=nr(e.z,a,b);e.x=mix(riverX(e.z)+e.x*.5,e.x,k);e.y=mix(y,e.y,k)};
Object.assign(COME,{
 fly(e,t,W,H){MOVE[e.mv](e,t,W,H);e.z-=.0043*t*t;alongRiver(e,SEA+3.6+e.i%3*1.2)},
 carry(e,t,W,H){MOVE.carry(e,t,W,H);alongRiver(e,SEA+5)},cage(e,t,W,H){MOVE.cage(e,t,W,H);alongRiver(e,SEA+5)},
 // 개구리 : 물수제비처럼 물 위를 네 번 뛰어온다
 hover(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2,h=APR/4,n=Math.floor(-t/h);e.wet=1;e.op=0;e.z=-25+3.5*(e.i&1)+t*.85;e.x=wade(e,o*1.7);e.y=SEA+.5+5.2*Math.abs(Math.sin(t/h*3.1416));if(n!=e.hn){if(e.hn!=null)splashAt(e.x,e.z,.5);e.hn=n}},
 // 물총새 : 수면을 스치며 날아와 솟구쳐 멈춘다
 dash(e,t,W,H){const j=e.i%3;e.wet=1;e.z=-40-.0053*t*t;e.x=(j-1)*W*.55;e.y=F.yc+4.6+(1-j)*1.5;alongRiver(e,SEA+2.6+j,50,60)},
 // 가재 : 물방울을 타고 물살을 가르며 온다
 crawl(e,t,W,H){const o=e.n<2?0:(e.i/(e.n-1)-.5)*2;e.wet=1;e.z=-25-.0052*t*t;e.x=wade(e,o*1.7);e.y=SEA+(1.5+.5*Math.sin(t*.12))*ease(-t/24);if(t%3==0)for(const s of[-1,1])part({k:3,x:e.x+s*1.5,y:SEA+.8,z:e.z-1,vx:s*.05,vy:.05,vz:scr()*.8,s:rnd(.9,.5),ds:.02,life:30,r:.68,g:.77,b:.80,a:.5,rot:rnd(6),sd:rnd(30)|0,dr:.98})}});
const DASH=46,lift=z=>z>-14?((z+14)*.30)**2:0;
Object.assign(FIRE,{d(e,v){if(e.i%2==0)volley(e.x,e.y,e.z,[[0,0]],v);e.cd=e.i%2?1e9:210},f(e,v){if(e.op<1){e.cd=8;return}volley(e.x,e.y,e.z+.4,e.i&1?[[0,-1.8],[0,1.8]]:[[0,0]],v,1);e.cd=135;SND.sfx('guard')},
 c(e,v){volley(e.x,e.y,e.z+1,[[0,0],[-2.3,.8],[2.3,.8]],.95*v);e.cd=165;SND.sfx('guard')},s(e){e.cd=1e9},b(e){e.cd=1e9},j(e){e.cd=1e9}});
// 물에서 솟구칠 때의 물보라
function splashAt(x,z,k=1){if(z>-70)SND.sfx('splash');for(let i=0;i<9*k;i++){const a=rnd(6.28),v=rnd(.14,.04);part({k:3,x:x+Math.cos(a)*.6*k,y:SEA+.8,z:z+Math.sin(a)*.6*k,vx:Math.cos(a)*v,vz:Math.sin(a)*v+scr()*.6,vy:rnd(.22,.08)*k**.5,s:rnd(1.1,.6)*k**.5,ds:.02,life:rnd(44,26)|0,r:.62,g:.72,b:.76,a:.55,rot:rnd(6),sd:rnd(30)|0,dr:.96})}for(let i=0;i<10*k;i++){const a=rnd(6.28),v=rnd(.16,.05);part({k:4,x,y:SEA+1,z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.34,.14),s:.06,st:5,life:rnd(38,20)|0,r:.7,g:.85,b:.95,dr:.97})}}
// 갇힌 회오리가 풀리면 새끼 제비가 날아와 곁에 선다. 곁에는 KMAX마리까지만 두고, 그 뒤로 구한 새끼는 점수 KPT만 주고 먼저 바다로 날아간다
const KMAX=4,KPT=3000,kidC=()=>{for(let i=0;i<5;i++){const c=((G.res||0)+i)%5;if(!G.kids.some(k=>k.c==c))return c}return 0};
function rescue(e){const c=e.c??kidC(),o={x:e.x,y:e.y,z:e.z,vx:0,vy:0,c,t:0};G.res=(G.res||0)+1;SND.sfx('life');SND.sfx('chirp');for(let i=0;i<3;i++)part({x:e.x,y:e.y,z:e.z,s:.6+i*.4,ds:.20+i*.05,life:30+i*5,k:2,r:1.6,g:1.5,b:.6,pr:.10});
  if(G.kids.length<KMAX){G.kids.push({...o,i:G.kids.length,cd:40});toast(G.kids.length<KMAX?'새끼 제비를 구했습니다 · 곁에서 함께 쏩니다':'새끼 제비 네 마리가 모두 곁에 모였습니다')}
  else{G.score+=KPT;G.away.push({...o,vz:.10,sd:e.x<0?1:-1});toast(`새끼 제비를 구했습니다 · +${KPT.toLocaleString()}`)}}
// 제비호가 격추되면 곁의 새끼 제비가 모두 바람에 흩어진다
function scatter(p){if(!G.kids.length)return;for(const k of G.kids){const a=(k.i&1?1:-1)*(.5+.35*(k.i>>1));G.away.push({x:k.x,y:k.y,z:k.z,vx:Math.sin(a)*.10,vy:.13+.04*Math.cos(k.i*2),vz:-.04,c:k.c,t:0,lost:1,sd:Math.sign(a)})}G.kids=[];SND.sfx('chirp');SND.sfx('gust');toast('새끼 제비들이 바람에 흩어졌습니다')}
// 떠나는 새끼 : 흩어지면 빙글빙글 돌며 날려 가고, 먼저 가는 새끼는 한 바퀴 돌아 앞으로 날아간다
function stepAway(){for(const k of G.away){const t=++k.t;if(k.lost){k.vx+=k.sd*(.0008+.010*Math.cos(t*.14+k.c));k.vy+=-.0006+.009*Math.cos(t*.14+k.c+1.6);k.vz-=.0055}else{const q=ease(t/70);k.vx=k.sd*.12*Math.cos(t*.075)*(1-q*.6);k.vy=.10*Math.sin(t*.075+.6)+.03;k.vz=mix(.12,-1.5,q*q)}k.x+=k.vx;k.y+=k.vy;k.z+=k.vz;if(t==14||t==52)SND.sfx('chirp');if(t>(k.lost?130:150))k.dead=1}G.away=G.away.filter(k=>!k.dead)}
function stepKids(p){for(const k of G.kids){k.t++;const s=k.i&1?1:-1,r=1+(k.i>>1),c=G.clear>CL.song?1:0,a=time*.035+k.i*1.571,tx=c?p.x+Math.cos(a)*2.6:p.x+s*(1.05+.68*r),ty=p.y+(c?.5+.4*Math.sin(a*2):-.29*r+Math.sin(k.t*.09+k.i)*.11),tz=c?p.z+Math.sin(a)*2.2:p.dead?p.z+2.5:p.z+.4+.55*r,q=k.t<90?.035+k.t*.0007:.10,ox=k.x,oy=k.y;k.x+=(tx-k.x)*q;k.y+=(ty-k.y)*q;k.z+=(tz-k.z)*q;k.vx+=((k.x-ox)-k.vx)*.3;k.vy+=((k.y-oy)-k.vy)*.3;
    if(k.cd>0)k.cd--;else if(p.f&&!p.dead&&!G.clear&&k.t>60){k.cd=14;const V=1.25*F.sk,v=lead(G.lk,k.x,k.y,k.z-.7,V);G.ms.push({k:0,kid:1,x:k.x,y:k.y,z:k.z-.7,vx:v[0],vy:v[1],vz:-V,d:1,w:.8,g:0})}if(k.t%260==130&&state=='play')SND.sfx('chirp')}stepAway()}
const chick=(x,y,z,s,ry,rx,rz,i,t,f)=>{const M=T3(x,y,z,s,ry,rx,rz),w=Math.sin(t*.75+i)*.62;GFX.put(CHICK,M,f||0,.18);GFX.put(KNECK,M,0,.25,...KIDC[i]);for(const[m,d]of[[CHW,1],[CHL,-1]])GFX.put(m,T3(x,y,z,s,ry,rx,rz+d*w),0,.18)};
const KSZ=.48; // 곁에서 나는 새끼 제비의 크기
function drawKids(t){for(const k of G.kids){const b=clamp(-k.vx*4,-.6,.6),hy=k.t<50?mix(3.14,0,ease(k.t/50)):0;chick(k.x,k.y,k.z,KSZ,hy,clamp(k.vy*2.5,-.4,.4),b,k.c,t);const c=KIDC[k.c];GFX.ribbon([0,1,2,3,4,5].map(i=>[k.x+Math.sin(t*.16-i*.8)*.045*i,k.y+(.23-.017*i)*KSZ,k.z-.02+i*.30*KSZ]),q=>.099*KSZ*(1-q*.35),()=>[c[0]*1.0,c[1]*1.0,c[2]*1.0,1])}
  const al=GFX.al;for(const k of G.away){const n=k.lost?130:150;GFX.al=al*Math.min(1,(n-k.t)/40);chick(k.x,k.y,k.z,KSZ*(k.lost?1:1.25),k.lost?t*.16*k.sd:Math.atan2(-k.vx,-k.vz),k.lost?.5*Math.sin(t*.21+k.c):.2,k.lost?t*.13*k.sd:-k.vx*3,k.c,t*1.6)}GFX.al=al}

/* ---------- 그리기 ---------- */
const glow=(e,r,c,a=1)=>GFX.sp(0,e.x,(e.y||0)-.2,e.z,r,...c,a,0);
Object.assign(DRAW,{
 // 멀리서는 조금 크게, 코앞에서는 작게 그려 탄을 가리지 않는다
 d(e,t,w,bz){const S=mix(1.55,1.05,ease((e.z+24)/22))*(1+.35*ease((-e.z-60)/110)),M=T3(e.x,e.y+w*1.2,e.z,S,Math.PI+clamp(e.vx*2,-.6,.6),-.22,bz),f=.28+.5*Math.sin(t*.9+e.ph);glow(e,2.1,[.10,.16,.22]);GFX.put(DFB,M,e.fl,.12);for(const[m,d]of[[DFW,1],[DFL,-1]])GFX.put(m,T3(e.x,e.y+w*1.2,e.z,S,Math.PI+clamp(e.vx*2,-.6,.6),-.22,bz+d*f),e.fl,.12)},
 f(e,t,w,bz){const y=e.y+w*1.4,o=e.op??1,k=e.fl*.7;if(!e.wet)glow(e,2.4,[.16,.18,.10]);GFX.put(FROG,T3(e.x,y,e.z,1.42,Math.PI+clamp(e.vx*3,-.4,.4),-.30+(1-o)*.7,bz),k,.12);if(o>.02)GFX.put(LEAF,T3(e.x,y,e.z+.1*o,1.42*(.35+.65*o),Math.PI,-.34+.05*Math.sin(t*.05+e.ph),bz*1.4),k,.10)},
 s(e,t){const a=e.t<DASH,fl=!e.go,q=clamp((e.z+40)/40,0,1),k=Math.min(1,e.t/20),hot=Math.hypot(G.p.x-e.tx,G.p.y-e.ty)<1.5,c=hot?RED:PALE;
    // 지나갈 길과 닿을 자리의 고리
    if(!fl&&e.z<-.5){const P=z=>{const u=(z+40)/40;return[mix(e.sx,e.tx,u),mix(e.sy,e.ty,u),z]};GFX.ribbon([P(e.z),P(mix(e.z,0,.5)),P(0)],u=>mix(.10,.05,u),()=>[1.7,.30,.14,.55*k]);const r=.95+1.9*(1-q);cueRing(e.tx,e.ty,r,.13,[.05,.02,.06],.42*k);cueRing(e.tx,e.ty,r,.07,c,k);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])GFX.ribbon([[e.tx+u*.45,e.ty+v*.45,0],[e.tx+u*.95,e.ty+v*.95,0]],()=>.05,()=>[...c,k])}
    const f=a?Math.sin(t*.8+e.ph)*.7:-.35+.1*Math.sin(t*1.2),ry=Math.PI-(fl?clamp(-e.vx*2,-.5,.5):Math.atan2(e.tx-e.sx,40)),rx=fl?clamp(-(e.vy||0)*2,-.5,.3):a?-.1:.10;GFX.put(KFB,T3(e.x,e.y,e.z,1.6,ry,rx,0),e.fl,.18);for(const[m,d]of[[KFW,1],[KFL,-1]])GFX.put(m,T3(e.x,e.y,e.z,1.6,ry,rx,d*f),e.fl,.18);if(!a||fl)GFX.ribbon([[e.x,e.y,e.z-.6],[e.x-(e.vx||0)*8,e.y-(e.vy||0)*8,e.z-6]],k=>.34*(1-k),k=>[.10*(1-k),.40*(1-k),.80*(1-k),-1])},
 c(e,t,w,bz){const y=e.y+w*1.5;GFX.put(CRAY,T3(e.x,y,e.z,1.3,Math.PI+Math.sin(t*.03+e.ph)*.25,-.42,bz),e.fl*.45,.14);GFX.sp(1,e.x,y,e.z+.1,2.8+.05*Math.sin(t*.1+e.ph),.42,.78,.95,.95,7);if(e.wet)GFX.ribbon([[e.x,y-1,e.z],[e.x,SEA+1,e.z]],k=>.5+.5*k,k=>[.6,.75,.85,.4])},
 b(e,t,w,bz){const f=.25+.55*Math.sin(t*.35+e.ph),y=e.y+w*1.6;glow(e,2.6,[.34,.28,.08],.7+.3*Math.sin(t*.12));GFX.put(GOURD,T3(e.x,y,e.z,1.08,t*.012,.10,bz),e.fl*.35,.10);for(const[m,d]of[[GLF,1],[GLL,-1]])GFX.put(m,T3(e.x,y,e.z,1.08,0,.35,bz+d*f),e.fl*.35,.12)},
 j(e,t){const y=e.y;glow(e,2.8,[.20,.24,.14]);chick(e.x,y-.1+Math.sin(t*.15)*.12,e.z,1.05,Math.PI+Math.sin(t*.05)*.7,-.1,Math.sin(t*.2)*.35,e.c??=kidC(),t,e.fl*.4);for(let j=0;j<4;j++){const a0=t*.13+j*1.571;GFX.ribbon([...Array(15)].map((_,i)=>{const k=i/14,a=a0+k*3.6,r=.75+1.25*k;return[e.x+Math.cos(a)*r,y-1.5+3.4*k,e.z+Math.sin(a)*r]}),k=>.17*Math.sin(Math.PI*clamp(k,.03,.97)),k=>[.80,.90,.84,(.62+.38*e.fl)*Math.sin(Math.PI*k)])}
    for(let i=0;i<9;i++){const k=(i*.111+t*.006)%1,a=t*.10+i*2.4,r=1.0+1.2*k;GFX.put(VALE.fly,T3(e.x+Math.cos(a)*r,y-1.4+3.4*k,e.z+Math.sin(a)*r,.42,a,t*.2+i,0),0,.1,.42,.75,.20)}}});

/* ---------- 보스 : 성난 물레방아 ---------- */
const riverX=z=>{const o=lands.find(o=>z>=o.z&&z<o.z+80);return o?LD.river(o.t,z-o.z):0},WY=SEA+4.3;
Object.assign(PT,{wfan(b,R){volley(b.x,b.y,b.z+1.2,fanP(alt(b,5,4)+R*3),1.02);b.kick=1;SND.sfx('guard')},
 // 제비 쪽을 비우고 둘레로 갈라지는 물방울. 가만히 있으면 맞지 않는다
 comb(b,R){volley(b.x,b.y,b.z+1.2,ringP(R?9:6,b.t*.05),.95,1);b.kick=1;SND.sfx('guard')}});
BOSSES.wheel={nm:'성난 물레방아',sb:'물길을 따라 굴러옵니다',hp:2600,sc:20000,rx:3.7,ry:3.7,rz:1.4,col:C3('#8c6238','#55381e','#5d7c3a','#9fd4ec'),
 enter(b,t){const L=165,k=t/L,Y=F.yc+.8;if(t<L){b.z=mix(-235,BZ+3,k);b.x=riverX(b.z);b.y=WY+Math.abs(Math.sin(t*.16))*.5;b.yw=1.571;b.sp=(b.sp||0)+.30;if(t%3==0)wash(b,1);if(t%16==0)SND.sfx('creak')}else{const q=(t-L)/50;b.y=q<.55?mix(WY,Y+2.6,Math.sin(q/.55*1.571)):mix(Y+2.6,Y,ease((q-.55)/.45));b.x+=(0-b.x)*.05;b.z+=(BZ-b.z)*.05;b.yw=1.571*(1-ease(q*1.1));b.sp-=.12;if(t==L)splashAt(b.x,b.z,2.5);if(t==L+48){G.shake=14;SND.sfx('big')}}return t>=L+54},
 idle(b){b.yw+=(0-b.yw)*.08},
 acts:[sway('wfan','comb'),
  // 빠르게 돌며 물줄기를 뿜는다. 가로로 누운 것은 위아래로, 세로로 선 것은 좌우로 피한다
  function jets(b,t,R){go(b,...roam(b,.6));b.sp-=.20*ease(t/40)*(1-ease((t-220)/20));if(t==3){SND.sfx('creak');toast('가로 물줄기는 위아래로 · 세로 물줄기는 좌우로')}const n=R?54:66,i=(t-46)/n;if(t>=46&&i%1==0&&i<(R?5:4))spout(b,(i+(b.ai/5|0))&1?'v':'h',(i+(b.ai/5|0))&1?G.p.x:G.p.y);return t>46+n*(R?5:4)+30},
  // 모로 서서 겨눈 뒤 곧장 굴러온다. 지나갈 자리가 먼저 보인다
  function charge(b,t,R){const W=R?56:66,z0=-33;if(t<W){b.yw+=(1.571-b.yw)*.10;if(t<W-34){b.lx=clamp(G.p.x,-F.hw*.86,F.hw*.86);b.ly=clamp(G.p.y,F.y0+2,F.y1-1)}b.x+=(b.lx-b.x)*.09;b.y+=(b.ly-b.y)*.09;b.z+=(z0-b.z)*.06;b.sp-=.03+.14*(t/W);b.lane=t>W-46?Math.min(1,(t-W+46)/18):0;if(t==W-44)SND.sfx('warn');b.rz=3.4;b.rx=1.55;b.cz=b.z;return}
    const u=t-W;if(u<100){const oz=b.z;b.x+=(b.lx-b.x)*.12;b.z=b.cz+u*.28+(u*.0175)**2*17;if(b.z<2)b.y+=(b.ly-b.y)*.12;else b.y-=.35+(b.z-2)*.09;b.sp+=(b.z-oz)/4;b.lane=clamp(-b.z/14,0,1);if(oz<0&&b.z>=0){SND.sfx('whoosh');G.shake=8}if(b.z>10)b.hide=1;return}
    // 뒤로 지나갔다가 저 앞쪽 물길에서 다시 굴러와 솟는다
    const RL=58,q=u-100-RL,Y=F.yc+.8;if(q==-RL){b.lane=0;b.hide=0;b.rx=3.7;b.rz=1.4;b.yw=1.571}if(q<0){b.z=mix(-34,-120,-q/RL);b.x=riverX(b.z);b.y=WY;b.sp+=.36;if(t%3==0)wash(b,1);return}if(!q)splashAt(b.x,b.z,2.5);b.y=q<30?mix(WY,Y+2.2,Math.sin(q/30*1.571)):mix(Y+2.2,Y,ease((q-30)/22));b.yw+=(0-b.yw)*.08;b.z+=(BZ-b.z)*.05;b.x+=(0-b.x)*.04;b.sp-=.1;return q>=54},
  sway('wfan','wfan'),
  // 물통 넷을 앞에 띄운다. 물통을 맞혀도 물레방아가 다친다
  function pails(b,t,R){go(b,0,F.yc+1,-31);b.sp-=.05;if(!t){for(let i=0;i<4;i++)unit(b,{m:PAIL,rx:1.15,ry:1.15,rz:1.2});SND.sfx('pop')}const q=ease(t/50)*(1-ease((t-262)/30));b.u.forEach((u,i)=>{const a=t*.022+i*1.571,ox=u.x,oy=u.y;u.x=mix(b.x,Math.cos(a)*F.hw*.74,q);u.y=mix(b.y,F.yc+Math.sin(a)*F.yh*.52,q);u.z=mix(b.z,-21,q);u.vx=u.x-ox;u.vy=u.y-oy;u.s=1.05*ease(t/28)*(1-ease((t-276)/16));if(t>56&&t<250&&t%(148-R*20)==i*30){volley(u.x,u.y,u.z+.6,i&1?[[-1.4,0],[1.4,0]]:[[0,0]],1,1);SND.sfx('guard')}});if(t>294){b.u=[];return true}}],
 draw(e,t){const T=T3,rage=e.R?.10+.08*Math.sin(t*.2):0,d=e.dying?Math.sin(t*.9)*.10:0,yw=(e.yw||0)+clamp(e.vx*1.2,-.45,.45)*(1-Math.min(1,Math.abs(e.yw||0)))+d,k=e.kick||0;if(k)e.kick=k>.05?k*.9:0;if(!e.lane&&e.on)e.sp=(e.sp||0)-e.vx*.25*(t%1?0:1);
  // 굴러올 자리 : z=0인 면의 네모와 거기까지 이어진 길
  if(e.lane){const w=1.55,h=3.3,hot=Math.hypot((G.p.x-e.lx)/w,(G.p.y-e.ly)/h)<1.05,c=hot?RED:PALE,C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[e.lx+a*w,e.ly+b*h]),k=e.lane;C.forEach((q,i)=>{const n=C[(i+1)%4];GFX.ribbon([[...q,0],[...n,0]],()=>.14,()=>[.05,.02,.06,.42*k]);GFX.ribbon([[...q,0],[...n,0]],()=>.075,()=>[...c,k]);GFX.ribbon([[...q,e.z+2],[q[0],q[1],e.z*.5],[...q,0]],u=>mix(.10,.045,u),()=>[1.7,.30,.14,.5*k])})}
  if(!e.hide){const y=e.y+Math.sin(t*.05)*.15;GFX.put(WHL,T(e.x,y,e.z,1+k*.03,yw,0,e.sp||0),e.fl*.05,.03+rage,e.R?1.25:1,1,e.R?.85:1);GFX.put(WFACE,T(e.x,y,e.z,1+k*.05,yw,0,Math.sin(t*.05)*.05+d),e.fl*.05,.10+rage,1,e.R?.80:1,e.R?.70:1);
    // 바퀴에서 떨어지는 물
    if(y>SEA+6&&e.z<-4){const C=Math.cos(yw),b=SEA+.8;for(const s of[-1,1]){const x=e.x+s*2.9*C,z=e.z-s*2.9*Math.sin(yw);GFX.ribbon([0,1,2,3,4].map(i=>{const q=i/4;return[x+Math.sin(t*.12+i*1.3+s)*.12*i,mix(y-1.6,b,q*q*.6+q*.4),z+q*5]}),q=>.34+.5*q,q=>[.66,.78,.84,.50*(1-q*.75)*Math.min(1,.2+q*4)])}}}
  for(const u of e.u){if(u.s<.05)continue;GFX.put(PAIL,T(u.x,u.y+Math.sin(t*.08+u.ph)*.18,u.z,u.s,t*.02+u.ph,.10,clamp(-u.vx*2.5,-.5,.5)),u.fl*.4,.08);GFX.sp(1,u.x,u.y,u.z,1.9*u.s,.12,.26,.36,.7,0)}}};
function wash(b,k){for(const s of[-1,1])part({k:3,x:b.x+s*1.4,y:SEA+1,z:b.z,vx:s*.09*k,vy:.12,vz:-.02,s:1.2*k,ds:.03,life:34,r:.62,g:.72,b:.76,a:.55,rot:rnd(6),sd:rnd(30)|0})}

/* ---------- 구간 : w = [싸움이 시작되는 초, 적, 수, 움직임]. 적은 이보다 APR걸음(약 3초) 먼저 저 멀리에 나타난다
   sp = [초, 나아가는 빠르기 배율] · ev = [제비에게 닿는 초, 지형, …]. 여울(빠른 구간)에는 선바위를 두고, 숨 돌릴 틈에 물총새가 온다 ---------- */
const WALLS='선바위 · 사이로 지나거나 위로 넘습니다',TALL='높은 바위는 넘을 수 없습니다 · 옆으로 피합니다';
STAGES.push({name:'산골 계곡',ob:'산골 계곡을',boss:'wheel',songs:['V','','','wheel'],env:['play','play','win'],rush:'여울입니다 · 물살이 빨라집니다',cp:[[0,58.5,'출렁다리 너머'],[0,93,'보스']],
 sp:[[[0,1],[19.5,1],[21.5,2.3],[31,2.3],[33,1],[50.5,1],[52.5,1.6],[55,1.6],[57,1],[68,1],[70,2.5],[80,2.5],[82,1]]],
 ev:[[[22.8,'rock',[[0]],WALLS],[24.0,'rock',[[-.80],[.80]]],[24.6,'gift',0,-.35],[25.2,'rock',[[.12]]],[26.4,'rock',[[-.62],[.88]]],[29.7,'rock',[[-.35],[.95]]],[30.9,'rock',[[.30]]],
  [54,'bridge'],
  [71.4,'rock',[[-.6,1.5]],TALL],[72.6,'rock',[[.6,1.5]]],[73.8,'rock',[[-.9,1.5],[.9,1.5]]],[74.4,'gift',0,.1],[75.0,'rock',[[.1]]],[78.4,'rock',[[-.45,1.5],[1.0]]],[79.6,'rock',[[-.75],[.55,1.5]]]]],
 w:[[[3,'d',6,'snake'],[7.5,'d',5,'vee'],[10,'b',1,'carry'],[13,'f',2,'hover'],[17.5,'s',3,'dash'],[22.5,'b',1,'carry'],[26.6,'s',2,'dash'],
   [32.5,'d',6,'ring'],[36,'c',1,'crawl'],[39,'f',3,'hover'],[42.5,'j',1,'cage'],[44.5,'d',5,'vee'],[46,'b',1,'carry'],
   [57,'d',6,'ring'],[61,'s',4,'dash'],[62.5,'j',1,'cage'],[64,'b',1,'carry'],[65,'d',7,'snake'],[75.4,'s',3,'dash'],[82,'c',2,'crawl'],[85,'f',3,'hover'],[88.5,'s',4,'dash'],[90,'d',7,'vee']]],len:[94]});
