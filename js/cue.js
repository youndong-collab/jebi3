'use strict';
/* 탄의 움직임과 도착 표시. 제비는 z=0인 면에서만 움직이므로, 탄마다 이 면의 어디에 닿을지(tx,ty)가 쏠 때 정해진다
   1 고리 : 닿을 자리에 뜨고, 조여들면 도착이다. 붉은 고리는 그대로 있으면 맞는 탄, 옅은 고리는 비켜 갈 탄. 가장 급한 CUE.N 발에만 그린다
   2 색 : 멀 때 보라, 가까우면 붉은색   3 꼬리 : 어디서 왔고 얼마나 빠른지
   4 가까워지면 탄이 조금 느려지고(slowK), 옆을 스치면 바람 소리가 난다. */
const CUE={R:17,N:5},HITR=.74; // HITR 탄이 이보다 가까이 지나면 맞는다
// 탄의 빠르기 배율 : 제비 앞 13부터 서서히 .74배까지
const slowK=d=>d<0?1:mix(.74,1,ease(d/13));
const RED=[2.1,.22,.12],PALE=[1.25,1.2,1.0];
const cueRing=(x,y,r,w,c,a,n=28)=>GFX.ribbon([...Array(n+1)].map((_,i)=>[x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*r,0]),()=>w,()=>[...c,a]);
function drawBullets(t){const p=G.p,L=[];
  for(const b of G.eb){const d=-b.z,s=.60*Math.min(1,b.t/6+.3)*(1+.05*Math.sin(b.t*.3)),f=b.z>.6?clamp(1-(b.z-.6)/1.9,0,1):1;
    const n=clamp(1-d/28,0,1),v=Math.hypot(b.vx,b.vy,b.vz)||1,q=1.05/v,c=n<.5?mix3([.62,.42,1.7],[1.35,.22,1.35],n/.5):mix3([1.35,.22,1.35],[2.3,.12,.20],(n-.5)/.5);
    GFX.ribbon([0,1,2,3].map(i=>[b.x-b.vx*q*i,b.y-b.vy*q*i,b.z-b.vz*q*i]),k=>.34*(1-k),k=>[c[0]*.5*(1-k)*f,c[1]*.5*(1-k)*f,c[2]*.5*(1-k)*f,-1]);if(b.c>1){GFX.al=f;SHOT[b.c](b,t);GFX.al=1;GFX.sp(1,b.x,b.y,b.z,1.35,c[0]*.62,c[1]*.5,c[2]*.5,(b.c>8?.35:.75)*f,0)}else GFX.sp(2,b.x,b.y,b.z,s*(.94+.14*n),...c,f,1);
    if(d>0&&d<CUE.R&&!p.dead&&!G.clear){const o=Math.hypot(b.tx-p.x,b.ty-p.y);if(o<4.5)L.push([d+(o>1?14:0),b,d,o])}}
  // 곧장 지나가는 적도 닿을 자리를 보인다
  if(!p.dead&&!G.clear)for(const e of G.es){if('Bsjginlamqv'.includes(e.k)||e.off&&!e.tp||e.dead||e.z<-CUE.R||!(e.vz>.05))continue;const T=-e.z/e.vz,tx=e.tp?e.tp[0]:e.x+e.vx*T*.5,ty=e.tp?e.tp[1]:e.y+(e.vy||0)*T;if(Math.hypot(tx-p.x,ty-p.y)<(e.k=='p'?1.3:1.6))cueRing(tx,ty,1.1+1.6*(-e.z/CUE.R),.07,RED,Math.min(1,(1+e.z/CUE.R)*4))}
  L.sort((a,b)=>a[0]-b[0]);for(const[,b,d,o]of L.slice(0,L.some(q=>q[1].c==3)?9:CUE.N)){const q=d/CUE.R,hit=o<HITR+.22,c=hit?RED:PALE,a=hit?1:.5,r=.60+1.7*q,f=Math.min(1,(1-q)*4);
    cueRing(b.tx,b.ty,r,.115,[.05,.02,.06],.42*a*f);cueRing(b.tx,b.ty,r,.06,c,a*f);cueRing(b.tx,b.ty,.60,.045,c,.7*a*f)}}
// 탄 한 걸음 : 움직이고, 제비 옆을 스치는 순간을 알린다
function moveBullet(b,p){const k=slowK(-b.z),o=b.z;b.x+=b.vx*k;b.y+=b.vy*k;b.z+=b.vz*k;if(o<0&&b.z>=0&&!p.dead&&!p.inv&&Math.hypot(b.x-p.x,b.y-p.y)<2.3){SND.sfx('whoosh');const a=Math.atan2(b.y-p.y,b.x-p.x);for(let i=0;i<3;i++)part({k:4,x:b.x,y:b.y+rnd(.2,-.2),z:b.z+i*.4,vx:Math.cos(a)*.12,vy:Math.sin(a)*.12,vz:.22,s:.05,st:7,life:12,r:.8,g:.9,b:1,dr:.95})}}

/* 물줄기 : 보스가 뿜는 긴 물. ax 'h'는 가로로 누워 와서 위아래로 피하고, 'v'는 세로로 서서 와서 좌우로 피한다. p 닿을 높이(또는 좌우), w 반폭 */
const BARC=[[[.16,.46,.74,.80],[.42,.78,1.0,.85],[1.25,1.35,1.4,.95],[1.0,1.2,1.3,.8],[.62,.80,.92]],[[.50,.56,.52,.34],[.80,.86,.78,.46],[1.35,1.35,1.15,.95],[1.2,1.2,1.0,.8],[.86,.84,.72]],[[.80,.10,.012,.66],[1.15,.30,.03,.62],[1.9,.85,.14,.95],[1.7,.70,.10,.85],[1.5,.50,.08]]];
const BARW=.85,barHit=(b,p)=>Math.abs((b.ax=='h'?p.y:p.x)-b.p)<b.w+.34;
function stepBars(p){for(const b of G.bars){b.t++;b.z+=b.vz*slowK(-b.z);b.q=mix(b.o,b.p,ease(b.t/40));if(b.z>1.2)b.dead=1;else if(!p.dead&&Math.abs(b.z-p.z)<.45&&barHit(b,p)&&!p.inv)die();if(b.t%2==0){const u=rnd(1,-1)*Math.min(1,b.t/24);part({k:3,x:b.ax=='h'?b.x+u*(F.hw+4):b.q,y:b.ax=='h'?b.q:b.y+u*(F.yh+3),z:b.z,vz:.1,vy:-.02,s:rnd(.8,.4),ds:.02,life:20,r:BARC[b.st||0][4][0],g:BARC[b.st||0][4][1],b:BARC[b.st||0][4][2],a:.5,rot:rnd(6),sd:rnd(30)|0})}}}
function drawBars(t){const p=G.p;for(const b of G.bars){const g=Math.min(1,b.t/24),n=16,L=(b.ax=='h'?F.hw+5:F.yh+4)*g,P=(o,z)=>[...Array(n+1)].map((_,i)=>{const s=(i/n*2-1)*L,q=b.q+o+Math.sin(i*1.1+t*.3)*.10;return b.ax=='h'?[mix(b.x,0,g)+s,q,b.z+z+s*s*-.02]:[q,mix(b.y,F.yc,g)+s,b.z+z+s*s*-.02]}),e=k=>Math.sin(Math.PI*clamp(k,.03,.97))**.35;
    const C=BARC[b.st||0];GFX.ribbon(P(0,0),k=>b.w*e(k),()=>C[0]);GFX.ribbon(P(0,.1),k=>b.w*.62*e(k),()=>C[1]);GFX.ribbon(P(b.w*.62,.2),k=>.10*e(k),()=>C[2]);GFX.ribbon(P(-b.w*.62,.2),k=>.08*e(k),()=>C[3]);
    const d=-b.z;if(d>0&&d<24&&!p.dead){const q=d/24,h=barHit(b,p),c=h?RED:PALE,a=(h?1:.55)*Math.min(1,(1-q)*4),E=b.ax=='h'?F.hw+3:F.yh+3;for(const s of[-1,1]){const u=b.p+s*(b.w+2.4*q),R=b.ax=='h'?[[-E,u,0],[0,u,0],[E,u,0]]:[[u,F.yc-E,0],[u,F.yc,0],[u,F.yc+E,0]];GFX.ribbon(R,()=>.10,()=>[.05,.02,.06,.4*a]);GFX.ribbon(R,()=>.055,()=>[...c,a])}}}}
