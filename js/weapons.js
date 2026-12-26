'use strict';
/* 무기 : 주포 1~6단계와 보조무기 0~6번 각 1~6단계. 성장 규칙은 1, 2편과 같고, 적이 앞쪽 깊은 곳에 있는 이 게임에 맞추어 나는 길을 새로 만들었다
   0 바람개비 갔다가 돌아온다 · 1 깃털 유도탄 · 2 달 방패 탄을 막고 앞을 지날 때 초승달을 날린다 · 3 번개 가까운 적끼리 잇는다 · 4 물결파 꿰뚫는다 · 5 불꽃 짧고 넓다 · 6 종소리 앞으로 퍼지며 탄을 지운다
   조준 : 제비 앞쪽 AIM 안에 든 적을 겨누어(G.lk) 탄이 그쪽으로 휘어 나간다. 좌우와 높이를 대강만 맞추면 맞는다
   주포는 힘 아이템을 PUP 개 모을 때마다 한 단계 오른다 (G.p.pow 단계, G.p.pn 모은 개수). 3초 무적은 하나를 집을 때마다 받는다
   G.sub = {id 번호, lv 단계, am 남은 탄}
   탄을 다 쓰면 같은 무기의 한 단계 아래로 내려가 절반의 탄으로 시작하고, 1단계에서 다 쓰면 0번이 된다. 같은 무기를 집으면 한 단계 오르고 탄이 가득 찬다 */
const WN=['바람개비','깃털 유도탄','달 방패','번개','물결파','불꽃','종소리'],FN=['회오리 제비','깃털 제비','달빛 제비','번개 제비','물결 제비','불새','범종 제비','황금 제비'];
const WG=[[.75,1.5,.45],[.35,1.6,.8],[.95,1.05,1.7],[1.9,1.5,.55],[.35,.95,2.1],[2.2,.85,.25],[.4,1.6,1.45],[2.2,1.5,.45]]; // 빛깔 (7은 황금 제비)
const A=(v,...a)=>a[v-1],SD=1.7,PX=.115; // SD 2편 적의 체력에 맞춘 피해 배율, PX 1편 1픽셀의 크기
const AIM=2.7;
const PUP=3;
const MOON=[[2,1.8,18],[2,2.4,19],[3,2.4,20],[3,3.3,21],[4,3.1,23],[5,3.6,26]]; // 달 방패 : 달의 수, 피해, 도는 반지름(1편 픽셀)
const SUBS=[0,1,2,3,4,5,6],nextSub=i=>(i+1)%SUBS.length;
// 보조무기 아이템의 번호 : 일곱 번호를 섞은 주머니에서 하나씩 꺼낸다. 다 나올 때까지 같은 번호가 되풀이되지 않는다
const drawId=()=>{if(!G.bag?.length){const B=[...SUBS];for(let i=B.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[B[i],B[j]]=[B[j],B[i]]}if(B.at(-1)===G.lid)B.unshift(B.pop());G.bag=B}return G.lid=G.bag.pop()};
const formId=()=>!G?-1:G.sub.lv==6?G.sub.id:G.p.pow==6?7:-1,shipMesh=()=>{const i=formId();return i<0?SHIP:SHIPS.forms[i]};

/* ---------- 아이템 ---------- */
function transform(i){const p=G.p;say(FN[i],i==7?'주포 최고 단계':WN[i]+' 최고 단계',130);SND.sfx('max');G.shake=Math.max(G.shake,8);p.morph=40;GFX.flash=Math.max(GFX.flash,.22);const c=WG[i];
  for(let k=0;k<3;k++)part({x:p.x,y:p.y,z:p.z,s:.5+k*.5,ds:.34+k*.1,life:34+k*6,k:2,r:c[0]*1.7,g:c[1]*1.7,b:c[2]*1.7,pr:.10});for(let k=0;k<34;k++){const a=k/34*6.283,q=FIVE[k%4],v=rnd(.34,.18);part({k:4,x:p.x,y:p.y,z:p.z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:.07,st:9,life:rnd(44,26)|0,r:q[0]*2.4,g:q[1]*2.4,b:q[2]*2.4,dr:.955})}}
function takeP(){const p=G.p,o=formId();p.inv=Math.max(p.inv,180);p.sh=180;if(p.pow<6&&++p.pn<PUP){if(G.t-(p.up??-99)>45)toast(`힘 ${p.pn}/${PUP} · 3초 무적`)}else if(p.pow<6){p.pn=0;p.pow++;p.up=G.t;const n=formId();toast(`주포 ${p.pow}단계 · 3초 무적`);if(n==7&&o!=7)transform(7);else SND.sfx('up')}else{G.score+=1500;toast('3초 무적 · +1,500')}hud()}
const FULL=id=>id==0?0:id==2?60:99,HALF=id=>Math.ceil(FULL(id)/2);
function takeSub(id){const S=G.sub,same=S.id==id,o=S.lv,was=formId();let v=same?Math.min(6,S.lv+1):Math.max(1,S.lv-2);
  G.sub={id,lv:v,am:same?FULL(id):id==2?HALF(id):id?65:0};const now=formId();
  if(now>=0&&now!=was&&now<7)transform(now);else{toast(`${id}번 ${WN[id]} ${v}단계${v<o?` · ${o-v}단계 내려감`:v>o?' · 한 단계 올라감':same&&id?' · 탄 가득':''}`);SND.sfx(v<o?'down':'item')}
  G.p.sc=0;hud()}
/* 보조무기 고르기 : 보조무기 아이템은 정해진 번호(drawId)로 다가와, 제비가 있는 면에 닿으면 지나가지 않고 HOLD걸음 동안 머문다. 그때부터 SWAP걸음마다 다음 번호로 바뀐다(4→5→6→0…). 일곱 번호를 한 바퀴 돌고 처음 번호가 한 번 더 나온 뒤 떠난다
   끌려오지 않고, 제비에게서 조금 비켜난 자리에 와서 천천히 떠다닌다. o.q 무기가 바뀐 뒤의 걸음, o.h 머문 걸음(0이면 아직 오는 중), o.ax/o.ay 머무는 자리 */
const SWAP=80,HOLD=SWAP*8,PICK=1.65;
function stepSub(o,p){o.t++;if(!o.h)o.q=20;else if(++o.q>=SWAP){o.q=0;o.id=nextSub(o.id);SND.sfx('guard')}
  if(o.out){o.out++;o.z-=.55;o.y+=.09;if(o.out>50)o.dead=1;return}
  if(!o.h){o.z+=o.st?scr():o.z>-13?.13:.24;
    // 오는 동안 제비 옆 빈 자리를 겨눈다. 먼저 머무는 것이 있으면 그 반대쪽
    if(o.z>-26||o.ax==null){const e=G.it.find(i=>i!=o&&i.w&&i.h&&!i.out),s=e?(e.x>p.x?-1:1):o.sd??=(p.x>.6?-1:p.x<-.6?1:o.x>p.x?1:-1);o.ax=p.x+s*3;o.ay=p.y+(p.y>F.y1-1.8?-1.6:1.6)}
    if(o.z>=0){o.z=0;o.h=1;o.q=0;o.t=0;part({k:2,x:o.x,y:o.y,z:0,s:.5,ds:.14,life:22,r:1.4,g:1.4,b:1.2,pr:.10});SND.sfx('chime');if(!G.tipS){G.tipS=1;toast('보조무기가 머뭅니다 · 바뀔 때를 보아 집습니다')}}}
  else if(!p.dead&&++o.h>HOLD){o.out=1;return}
  if(o.st&&o.z<-26)return;
  // 화면 밖이나 숲, 선바위 속에 들어가지 않는다
  const w=Math.max(1.9,F.wk-1.5);let x=clamp(o.ax+(o.h?Math.sin(o.h*.021)*.9:0),Math.max(-F.hw,G.camx-w),Math.min(F.hw,G.camx+w)),y=clamp(o.ay+(o.h?Math.sin(o.h*.033)*.6:0),Math.max(F.y0+.8,G.camy-3.4),Math.min(F.y1,G.camy+5.5));
  y=Math.max(y,groundY(x,0)+1.7,groundY(x,-5*G.sp)+1.7);
  let f=0;for(const b of G.ob)if(b.z>-34*G.sp&&b.z<2.5)for(const[l,r,u,t]of b.B)if(x>l-1.6&&x<r+1.6&&y<t+1.4&&y>u-1.4){f=1;if(t+1.4<=F.y1)y=t+1.4;else if(l-1.7<-F.hw&&r+1.7>F.hw)y=u-1.5;else{const a=l-1.7,c=r+1.7;x=a<-F.hw||c<=F.hw&&Math.abs(c-x)<Math.abs(a-x)?c:a}}
  if(f&&Math.hypot(x-p.x,y-p.y)<2.8){const u=Math.max(y,p.y+2.8);if(u<=F.y1)y=u;else x=p.x+(p.x>0?-2.8:2.8)}if(f){o.ax=x;o.ay=y} // 바위를 피하다가 제비에게 저절로 닿지 않게 비켜나고, 피한 자리에 그대로 머문다
  const k=o.h?.075:.05,m=o.h?.20:9;o.x+=clamp((x-o.x)*k,-m,m);o.y+=clamp((y-o.y)*k,-m,m);
  if(o.h>12&&!p.dead&&Math.hypot(o.x-p.x,o.y-p.y)<PICK){o.dead=1;SND.sfx('item');G.score+=500;part({x:o.x,y:o.y,z:o.z,s:.8,ds:.16,life:24,k:2,r:2.4,g:2,b:1,pr:.12});if(!G.clear)takeSub(o.id)}}
// 머무는 보조무기 둘레의 띠 : 줄어들어 다 없어지면 다음 무기로 바뀐다. 떠나기 전 2초는 깜빡인다
function drawSub(o,t){const c=WG[o.id],q=1-o.q/SWAP,r=1.5,b=o.h>HOLD-120?.45+.55*Math.sin(t*.45):1,n=30,P=(a,e)=>[...Array(n+1)].map((_,i)=>{const u=mix(a,e,i/n)*6.2832;return[o.x+Math.sin(u)*r,o.y+Math.cos(u)*r,o.z]});GFX.ribbon(P(0,1),()=>.10,()=>[.03,.03,.06,.40*b]);if(q>.02)GFX.ribbon(P(0,q),()=>.075,()=>[c[0]*1.15,c[1]*1.15,c[2]*1.15,b])}
// 집으면 무엇이 몇 단계가 되는지 아이템 아래에 적는다
let tagS='';function tagSub(){const p=G?.p,o=G&&state=='play'&&!p.dead&&!G.clear?G.it.filter(i=>i.w&&i.h&&!i.out&&!i.dead).sort((a,b)=>(a.x-p.x)**2+(a.y-p.y)**2-(b.x-p.x)**2-(b.y-p.y)**2)[0]:null,el=$('tag');
  if(!o){if(tagS){tagS='';el.classList.remove('on')}return}const S=G.sub,same=S.id==o.id,v=same?Math.min(6,S.lv+1):Math.max(1,S.lv-2),s=o.id+'번 '+WN[o.id]+' '+v+'단계'+(same?' ▲':'');if(s!=tagS){tagS=s;el.textContent=s;el.style.color=WC[o.id];el.classList.add('on')}
  const a=GFX.project(o.x,o.y-2.0,o.z),x=clamp(a[0]*innerWidth,70,innerWidth-70);el.style.transform=`translate(${x.toFixed(1)}px,${((1-a[1])*innerHeight).toFixed(1)}px) translate(-50%,-50%)`}
function useAmmo(n){const S=G.sub;if(!S.id||(G.dev&&DV.inf))return;S.am-=n;if(S.am<=.001){if(S.lv>1){G.sub={id:S.id,lv:S.lv-1,am:HALF(S.id)};toast(`${WN[S.id]} ${S.lv-1}단계로 내려감`)}else{G.sub={id:0,lv:1,am:0};toast(`${WN[S.id]} 탄을 다 썼습니다`)}SND.sfx('down')}hudLater=1}

/* ---------- 쏘기 ---------- */
// on : 0 쏘지 않음, 1 화면을 누르는 동안(표적이 있을 때만 탄을 쓴다), 2 보조무기 단추를 직접 누름(언제나 쏜다)
// 겨눌 적 : 좌우와 높이의 어긋남이 AIM 안인 것 가운데 가장 가까이 맞은 적. 멀수록 조금 뒤로 미룬다
function lockOn(p){let b=null,q=1e9;for(const e of foes(p.x,p.y)){if(e.z>p.z-3)continue;const d=Math.max(0,Math.hypot((e.x-p.x)/((e.rx+AIM)/AIM),(e.y-p.y)/((e.ry+AIM)/AIM)));if(d>AIM)continue;const s=d-e.z*.03;if(s<q){q=s;b=e}}return b}
// (x,y,z)에서 V의 빠르기로 쏠 때 겨눈 적에 닿는 옆걸음 [vx, vy]. o = 표적 가운데에서 비켜 설 좌우
const lead=(e,x,y,z,V,o=0)=>{if(!e)return[0,0];const T=Math.max(4,(z-e.z)/V),k=clamp(T*.8,0,26),l=V*.32;return[clamp((e.x+(e.vx||0)*k+o-x)/T,-l,l),clamp((e.y+(e.vy||0)*k-y)/T,-l,l)]};
function fire(p,on){G.lk=lockOn(p);if(p.cd>0){p.cd--;return}if(!on)return;p.cd=5;SND.sfx('shot');const L=p.pow,V=1.02*F.sk,g=L>5?1:0,e=G.lk,
  s=(dx,a=0,d=1,w=1)=>{const x=p.x+dx,z=p.z-1,v=lead(e,x,p.y,z,V,e?clamp(dx*.8,-e.rx*.7,e.rx*.7):0);G.ms.push({k:0,x,y:p.y,z,vx:v[0]+Math.sin(a)*V,vy:v[1],vz:-V*Math.cos(a),d,w,g})};
  s(.52,0,g?1.4:1);s(-.52,0,g?1.4:1);if(L==2)s(0);if(L>2&&L<6){s(.2);s(-.2)}if(L>3){s(.75,.05);s(-.75,-.05)}if(L>4){s(.9,.10);s(-.9,-.10)}if(g)s(0,0,3.2,2.1);
  for(const x of[-.52,.52])part({x:p.x+x,y:p.y+.1,z:p.z-1.05,s:.42,life:3,r:g?2.4:1.3,g:g?1.7:1.6,b:g?.6:2})}
function fireSub(p,on){const S=G.sub,id=S.id,v=S.lv,mx=v>5,e=G.lk;p.mf=on;if(p.sc>0){p.sc--;return}if(id==2||!on)return; // 달 방패는 stepWeapons에서 언제나 돈다. p.mf 누르는 동안에만 초승달을 날린다
  if(id==0){if(G.ms.filter(m=>m.k==10).length>=A(v,2,2,3,3,4,5))return;p.sc=A(v,16,15,13,12,11,9);const s=G.side=-(G.side||1);G.ms.push({k:10,x:p.x+s*.7,y:p.y,z:p.z-.6,vx:s*rnd(.13,.05),vy:rnd(.05,-.05),vz:-1.16,g:.0205,d:A(v,1.5,2,2.2,2.7,3,3.4)*SD*1.5,r:(12+v*1.7)*PX*.5,hit:new Set,cut:mx?99:0,lv:v,tr:[],t:0});SND.sfx('spin');return}
  const T=foes(p.x,p.y);if(!T.length&&on<2)return;
  if(id==1){const n=A(v,2,2,3,3,4,5);p.sc=20;for(let i=0;i<n;i++){const o=i-(n-1)/2;G.ms.push({k:1,x:p.x+o*.55,y:p.y,z:p.z+.2,vx:o*.18,vy:.16-Math.abs(o)*.05,vz:.04,t:0,tr:[],d:A(v,1.7,2.1,1.8,2.2,2.1,2.3)*SD,r:.45,cut:mx?2:0,lv:v})}SND.sfx('feather');useAmmo(1)}
  // 번개 : 겨눈 적(없으면 가장 가까운 적)에서 시작해 옆의 적으로 이어진다. 조준하지 않아도 맞는다
  else if(id==3){p.sc=24;const P=[[p.x,p.y,p.z-1]],L=[],D=c=>(a,b)=>(a.x-c.x)**2+(a.y-c.y)**2+((a.z-c.z)*.5)**2-(b.x-c.x)**2-(b.y-c.y)**2-((b.z-c.z)*.5)**2,d=A(v,3,3.75,4.2,4.8,5.55,6.75)*SD;let c=null;for(let i=0;i<A(v,2,2,3,4,5,6)&&T.length;i++){if(c)T.sort(D(c));const j=c?0:Math.max(0,T.indexOf(e));c=T.splice(j,1)[0];P.push([c.x,c.y,c.z+(c.rz||0)*.5]);L.push(c)}if(!L.length)P.push([p.x+rnd(2,-2),p.y+rnd(2,-2),-32]);
    for(const e of L){hurt(e,d);e.fl=Math.min(e.fl,.35);part({x:e.x,y:e.y,z:e.z+e.rz,s:1.2+v*.08,life:7,r:.55,g:.46,b:.24});for(let k=0;k<3;k++){const a=rnd(6.28);part({k:4,x:e.x,y:e.y,z:e.z+e.rz,vx:Math.cos(a)*.26,vy:Math.sin(a)*.26,s:.07,st:7,life:12,r:3,g:2.4,b:1.2,dr:.9})}}
    if(mx)for(const b of G.eb)for(let i=1;i<P.length;i++)if(!b.dead&&segD([b.x,b.y,b.z],P[i-1],P[i])<1.5)wipe(b);G.bolts.push({P,t:13,T:13,lv:v});SND.sfx('zap');useAmmo(1)}
  else if(id==4){p.sc=22;const w=A(v,28,34,40,46,52,58)*PX*.5,d=A(v,3.6,4.6,5.6,6.8,8,9)*SD,V=.50*F.sk,q=lead(e,p.x,p.y,p.z-1.2,V),W=(x,vx,w,d,c)=>G.ms.push({k:11,x,y:p.y,z:p.z-1.2,vx:vx+q[0],vy:q[1],vz:-V,w,d,hit:new Set,cut:c?99:0,lv:v,t:0,th:mx?1.3:.9});W(p.x,0,w,d,mx);if(mx)for(const s of[-1,1])W(p.x+s*w*.9,s*.06,w*.55,d*.5,1);SND.sfx('wave');useAmmo(1)}
  // 불꽃 : 겨눈 쪽으로 부챗살처럼 뿜는다. z -30쯤에서 사그라져 먼 적에는 닿지 않는다
  else if(id==5){p.sc=5;const n=A(v,2,2,3,3,4,5),d=A(v,.64,.8,.72,.84,.82,.86)*SD,dz=e?Math.max(6,p.z-1-e.z):30,cl=k=>clamp(k/dz,-.34,.34),qx=e?cl(e.x+(e.vx||0)*20-p.x):0,qy=e?cl(e.y+(e.vy||0)*20-p.y):0;for(let i=0;i<n;i++){const V=(.75+v*.012)*F.sk*rnd(1.06,.95),a=(i/(n-1)-.5)*(.07+v*.018)+rnd(.03,-.03);G.ms.push({k:12,x:p.x+a*4,y:p.y,z:p.z-1.2,vx:(qx+a)*V,vy:(qy+rnd(.035,-.035))*V,vz:-V,t:0,L:36+4*v,d,hit:new Set,cut:mx?99:0,lv:v,r0:rnd(6),sd:rnd(30)|0})}SND.sfx('flame');useAmmo(.2)}
  // 종소리 : 소리 고리가 앞으로 나아가며 넓어진다. 지나는 자리의 탄을 모두 지운다
  else if(id==6){p.sc=A(v,80,76,72,68,64,58);const q=lead(e,p.x,p.y,p.z-1,1.05);G.rings.push({x:p.x,y:p.y,z:p.z-1,vx:q[0],vy:q[1],r:.6,m:A(v,4,4.7,5.4,6.2,7.1,8.4),hit:new Set,d:A(v,5,6,7,8,9,11)*SD,lv:v,t:0});G.shake=Math.max(G.shake,mx?7:2);SND.sfx('bell',v);useAmmo(3)}}
const segD=(p,a,b)=>{const u=[0,1,2].map(i=>b[i]-a[i]),w=[0,1,2].map(i=>p[i]-a[i]),k=clamp((u[0]*w[0]+u[1]*w[1]+u[2]*w[2])/(u[0]**2+u[1]**2+u[2]**2||1),0,1);return Math.hypot(w[0]-u[0]*k,w[1]-u[1]*k,w[2]-u[2]*k)};
const wipe=b=>{b.dead=1;G.score+=10;part({x:b.x,y:b.y,z:b.z,s:.6,life:11,r:1.3,g:1.1,b:.7});part({k:2,x:b.x,y:b.y,z:b.z,s:.2,ds:.05,life:12,r:1.1,g:1,b:.7,pr:.2})};

/* ---------- 움직임과 명중 ---------- */
function stepWeapons(p){const T=foes(p.x,p.y);
  for(const m of G.ms){m.t=(m.t||0)+1;let rx=.30,ry=.42,rz=.9;
    if(m.k==1){const e=near1(T,m);if(e){const dx=e.x-m.x,dy=e.y-m.y,dz=e.z-m.z,l=Math.hypot(dx,dy,dz)||1,v=Math.min(.68,.12+m.t*.024)*F.sk;m.vx+=(dx/l*v-m.vx)*.15;m.vy+=(dy/l*v-m.vy)*.15;m.vz+=(dz/l*v-m.vz)*.15}else{m.vz-=.03;m.vx*=.96;m.vy*=.96}m.tr.unshift([m.x,m.y,m.z]);if(m.tr.length>12)m.tr.pop();if(m.t>130)m.dead=1;rx=ry=rz=m.r}
    else if(m.k==10){const out=m.vz<0;m.vz=Math.min(1.0,m.vz+m.g);if(out){if(m.vz>=0)m.hit.clear();if(G.lk&&!G.lk.dead){m.x+=clamp((G.lk.x-m.x)*.06,-.24,.24);m.y+=clamp((G.lk.y-m.y)*.06,-.24,.24)}}else{m.vx=clamp((p.x-m.x)*.08,-.4,.4);m.vy=clamp((p.y-m.y)*.08,-.4,.4);if(!p.dead&&m.z>p.z-1.3)m.dead=1}m.tr.unshift([m.x,m.y,m.z]);if(m.tr.length>14)m.tr.pop();rx=ry=rz=m.r}
    else if(m.k==11){rx=m.w;ry=m.th;rz=.8;if(m.t%3==0)part({k:3,x:m.x+rnd(m.w,-m.w),y:m.y-.3,z:m.z+.5,vz:.03,s:rnd(.7,.4),ds:.02,life:18,r:.55,g:.8,b:1.1,a:.5,rot:rnd(6)})}
    else if(m.k==12){m.vx*=.976;m.vy*=.976;m.vz*=.976;if(m.t>=m.L)m.dead=1;rx=ry=rz=.3+.95*m.t/m.L}
    else if(m.k==13)rx=ry=rz=.75;
    m.x+=m.vx;m.y+=m.vy;m.z+=m.vz;if(m.z<FARZ0-6||m.z>F.bot+4||m.y<SEA)m.dead=1;
    if(m.cut)for(const b of G.eb)if(m.cut>0&&!b.dead&&Math.abs(b.x-m.x)<rx+.45&&Math.abs(b.y-m.y)<ry+.45&&Math.abs(b.z-m.z)<rz+.45){wipe(b);m.cut--}
    for(const e of T){if(m.dead)break;if(e.dead||e.off||Math.abs(e.z-m.z)>e.rz+rz||Math.abs(e.x-m.x)>e.rx+rx||Math.abs(e.y-m.y)>e.ry+ry)continue;if(m.hit){if(m.hit.has(e))continue;m.hit.add(e)}else m.dead=1;const big=m.k==11||m.k==12;spark(big?clamp(m.x,e.x-e.rx,e.x+e.rx):m.x,m.y,big?e.z+e.rz*.6:m.z,m.k==0?(m.g?[2.8,1.9,.7]:[2.2,1.7,.9]):WG[{1:1,10:0,11:4,12:5,13:2}[m.k]].map(v=>v*1.5));hurt(e,m.d);SND.sfx('hit')}}
  // 달 방패 : 달이 앞을 지날 때 겨눈 적에게 초승달을 날린다
  p.mo=[];if(G.sub.id==2&&!p.dead&&view.k>=1){const[n,d]=MOON[G.sub.lv-1];for(let i=0;i<n;i++){const a=G.t*.085+i/n*6.2832,m=moonAt(p,a);p.mo.push(m);
      for(const b of G.eb)if(!b.dead&&G.sub.id==2&&Math.hypot(b.x-m.x,b.y-m.y,b.z-m.z)<1.1){wipe(b);guard(m);useAmmo(1)}
      for(const e of T)if(G.sub.id==2&&!e.dead&&!e.off&&G.t-(e.mc??-99)>=18&&Math.abs(e.x-m.x)<e.rx+.75&&Math.abs(e.y-m.y)<e.ry+.75&&Math.abs(e.z-m.z)<e.rz+.75){e.mc=G.t;guard(m);hurt(e,d*3.6*SD);useAmmo(1)}
      if(p.mf&&G.sub.id==2&&(a+4.7124)%6.2832<.085&&(T.length||p.mf>1)){const V=.80*F.sk,q=lead(G.lk,m.x,m.y,m.z,V);G.ms.push({k:13,x:m.x,y:m.y,z:m.z-.6,vx:q[0],vy:q[1],vz:-V,d:d*1.9*SD,cut:G.sub.lv>5?3:0,lv:G.sub.lv,t:0,ph:rnd(6)});SND.sfx('spin');useAmmo(.3)}}}
  for(const r of G.rings){r.t++;r.x+=r.vx;r.y+=r.vy;r.z-=1.05;r.r=.6+(r.m-.6)*(1-(1-Math.min(1,r.t/40))**2);for(const b of G.eb)if(!b.dead&&Math.abs(b.z-r.z)<1.5&&Math.hypot(b.x-r.x,b.y-r.y)<r.r)wipe(b);for(const e of T)if(!e.dead&&!e.off&&!r.hit.has(e)&&Math.abs(e.z-r.z)<e.rz+1.2&&Math.hypot(e.x-r.x,e.y-r.y)<r.r+e.rx*.7){r.hit.add(e);hurt(e,r.d*2);spark(e.x,e.y,e.z+e.rz,WG[6])}if(r.t>42)r.dead=1}
  for(const b of G.bolts)if(!--b.t)b.dead=1}
// 달의 길 : 제비 앞(sin a = 1)을 지나 뒤로 돌아온다. 뒤로 올 때는 아래로 내려가 제비를 가리지 않는다
const moonAt=(p,a)=>{const R=MOON[G.sub.lv-1][2]*PX,C=Math.cos(a),S=Math.sin(a);return{x:p.x+C*R,y:p.y+C*R*.34-(S<0?S*S*R*.7:0),z:p.z-S*R*(S<0?.4:1)-.2}};
const guard=m=>{SND.sfx('guard');part({x:m.x,y:m.y,z:m.z,s:1.5,life:9,r:1.4,g:1.5,b:2.6});part({k:2,x:m.x,y:m.y,z:m.z,s:.4,ds:.09,life:14,r:1.2,g:1.3,b:2.2,pr:.14})};
const near1=(T,m)=>{let b=null,q=1e9;for(const e of T){if(e.dead||e.off)continue;const d=(e.x-m.x)**2+(e.y-m.y)**2+((e.z-m.z)*.5)**2;if(d<q){q=d;b=e}}return b};

/* ---------- 그리기 ---------- */
const mul=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
// 바람개비를 카메라 쪽으로 세워 돌린다
const pinM=(x,y,z,s,a)=>M4.mul(M4.trs(x,y,z,s,0,1.15),M4.trs(0,0,0,1,a));
function drawWeapons(t){const sp=GFX.sp;
  for(const m of G.ms){if(m.k==0){const c=m.kid?[1.9,1.5,.55]:m.g?[2.6,1.55,.4]:[.45,1.25,2.6],n=(m.w>1?1.5:1.1)/Math.hypot(m.vx,m.vy,m.vz),w=(.15*m.w+(m.g?.04:0))*(m.kid?.8:1);GFX.ribbon([[m.x+m.vx*n,m.y+m.vy*n,m.z+m.vz*n],[m.x,m.y,m.z],[m.x-m.vx*n*1.2,m.y-m.vy*n*1.2,m.z-m.vz*n*1.2]],k=>w*(k<.3?.8:1-k*.7),k=>[c[0]*(1-k*.8),c[1]*(1-k*.8),c[2]*(1-k*.7),-1])}
    else if(m.k==1){const c=WG[1],mx=m.lv>5;GFX.ribbon([[m.x,m.y,m.z],...m.tr],k=>(mx?.19:.12)*(1-k),k=>[c[0]*(1-k)*(mx?1.4:1),c[1]*(1-k),c[2]*(1-k)*(mx?1.5:1),-1]);GFX.put(FEATH,M4.trs(m.x,m.y,m.z,.84+m.lv*.05,-Math.atan2(m.vz,m.vx)-1.571,clamp(m.vy*2,-.8,.8),Math.sin(m.t*.35)*.5),0,.35);sp(1,m.x,m.y,m.z,mx?1.1:.7,.12,.5,.25,.8,0)}
    else if(m.k==10){const c=WG[0],mx=m.lv>5,s=m.r*1.12;GFX.ribbon([[m.x,m.y,m.z],...m.tr],k=>m.r*.75*(1-k),k=>[c[0]*.45*(1-k)**2,c[1]*.45*(1-k)**2,c[2]*.4*(1-k)**2,-1]);GFX.put(PINW,pinM(m.x,m.y,m.z,s,t*.55),0,.30);sp(1,m.x,m.y,m.z,s*2.1,.18,.30,.08,.8,0);if(mx)sp(1,m.x,m.y,m.z,s*1.35,1.3,1.5,.4,.9,2,0,1,.10)}
    else if(m.k==11){const mx=m.lv>5,f=Math.min(1,m.t/6),P=(o,b)=>[...Array(17)].map((_,i)=>{const s=i/8-1;return[m.x+s*m.w*f,m.y+(1-s*s)*.55-o*.35-.2,m.z+o+s*s*b*m.w*.42+Math.sin(i*1.7+t*.35)*.05]}),e=k=>Math.sin(Math.PI*clamp(k,.02,.98))**.6;
      GFX.ribbon(P(.55,1),k=>(mx?1.0:.62)*e(k),k=>[.02,.16*e(k),.62*e(k),-1]);GFX.ribbon(P(.22,1),k=>(mx?.5:.32)*e(k),k=>[.08*e(k),.55*e(k),1.5*e(k),-1]);GFX.ribbon(P(0,1),k=>(mx?.17:.11)*e(k),k=>[1.3*e(k),1.9*e(k),2.4*e(k),-1]);if(mx)GFX.ribbon(P(1.1,1.1),k=>.12*e(k),k=>[.5*e(k),1.2*e(k),1.9*e(k),-1])}
    else if(m.k==12){const k=m.t/m.L,f=1-k,u=GFX.project(m.x,m.y,m.z),v=GFX.project(m.x+m.vx,m.y+m.vy,m.z+m.vz),a=Math.atan2(v[1]-u[1],(v[0]-u[0])*F.asp)+Math.sin(m.t*.5+m.r0)*.16*k,w=.30+.85*k,n=Math.min(1,.45+m.t*.05)*.62;sp(1,m.x,m.y,m.z,w*1.35,(1.9-.5*k)*f*n,(.72-.52*k)*f*n,(.16-.14*k)*f*n,1,6,a,2.0-.6*k,m.sd+k);sp(1,m.x,m.y,m.z,w*2.2,.18*f*n,.055*f*f,.01*f,1,0);if(m.sd%2&&m.t>6)sp(0,m.x,m.y,m.z,.3+.9*k,1.9*f,(.85-.65*k)*f,.16*f,.55*Math.min(1,k*3)*f,3,m.r0+m.t*.05,1,m.sd+Math.min(.98,k));if(m.lv>5&&m.sd%3==0)sp(1,m.x,m.y,m.z,.12,3,1.9,.6,f,4,a,5)}
    // 초승달 : 돌면서 나아가는 활 모양의 빛
    else if(m.k==13){const mx=m.lv>5,R=(mx?1.05:.80)+m.lv*.03,a0=m.ph+m.t*.30,P=(k,o)=>[...Array(13)].map((_,i)=>{const a=a0+(i/12-.5)*2.7;return[m.x+Math.cos(a)*R*k-Math.cos(a0)*R*.45,m.y+Math.sin(a)*R*k-Math.sin(a0)*R*.45,m.z+o]}),e=k=>Math.sin(Math.PI*clamp(k,.02,.98));GFX.ribbon(P(1,.1),k=>.34*e(k),k=>[.28*e(k),.34*e(k),.80*e(k),-1]);GFX.ribbon(P(1.06,0),k=>.13*e(k),k=>[1.5*e(k),1.6*e(k),2.3*e(k),-1]);GFX.ribbon([[m.x,m.y,m.z],[m.x-m.vx*3,m.y-m.vy*3,m.z-m.vz*3]],k=>.20*(1-k),k=>[.35*(1-k),.40*(1-k),.9*(1-k),-1]);sp(1,m.x,m.y,m.z,1.5,.20,.24,.50,.8,0)}}
  const p=G.p;
  // 달 방패 : 도는 달과 빛 꼬리
  if(p.mo?.length&&!p.dead&&G.sub.id==2){const[n]=MOON[G.sub.lv-1],mx=G.sub.lv>5,T0=(G.t-1+(t%1||1))*.085,low=G.sub.am<8?.55+.45*Math.sin(t*.4):1;for(let i=0;i<n;i++){const a=T0+i/n*6.2832,m=moonAt(p,a),s=.95+G.sub.lv*.04;GFX.put(MOONB,M4.trs(m.x,m.y,m.z,s,t*.03+i,.3),0,.04);sp(1,m.x,m.y,m.z,s*1.5,.12*low,.15*low,.32*low,.9,0);sp(1,m.x,m.y,m.z,s*.60,.45*low,.55*low,1.2*low,1,2,0,1,.10);
        GFX.ribbon([...Array(13)].map((_,k)=>{const q=moonAt(p,a-k*(mx?.10:.075));return[q.x,q.y,q.z]}),k=>.26*(1-k),k=>[.55*(1-k)**2*low,.62*(1-k)**2*low,1.2*(1-k)**2*low,-1])}}
  for(const b of G.bolts){const a=Math.min(1,b.t/7),mx=b.lv>5;b.P[0][0]=p.x;b.P[0][1]=p.y;b.P[0][2]=p.z-1;for(let r=0;r<(mx?5:3);r++){const P=[];b.P.forEach((q,i)=>{if(!i){P.push(q);return}const o=b.P[i-1],n=8;for(let k=1;k<=n;k++){const j=k<n?(r?.80:.38)*(mx?1.3:1):0;P.push([mix(o[0],q[0],k/n)+rnd(j,-j),mix(o[1],q[1],k/n)+rnd(j,-j),mix(o[2],q[2],k/n)])}});GFX.ribbon(P,k=>(r?.05:mx?.17:.10+b.lv*.008)*(1+1.1*k),()=>r?[1.1*a,.8*a,1.6*a,-1]:[3.4*a,2.7*a,1.1*a,-1])}}
  // 종소리 : 소리 고리와 종의 환영이 함께 앞으로 나아간다
  for(const r of G.rings){const k=r.t/42,f=(1-k)**.7,c=WG[6],mx=r.lv>5;for(let i=0;i<(mx?5:3);i++){const R=r.r*(1-i*.15);if(R<.4||r.z+i*1.5>-1.5)continue;const q=mx?mul(FIVE[i%4],1.5):c,g=f*(1-i*.16);sp(1,r.x,r.y,r.z+i*1.5,R,q[0]*g,q[1]*g,q[2]*g,1,2,0,1,mx?.075:.055)}sp(1,r.x,r.y,r.z,r.r*1.1,c[0]*.10*f,c[1]*.10*f,c[2]*.10*f,1,0);
    GFX.put(BELL,M4.trs(r.x,r.y+.3,r.z,(mx?1.7:1.15)*(1+k*.5)*(k>.8?(1-k)*5:Math.min(1,.35+r.t*.08)),0,-.25,Math.sin(r.t*.32)*.34),0,.45)}}
// 조준 표시 : 겨눈 적의 네 귀퉁이. 겨눈 적이 없으면 탄이 날아갈 곳에 작은 점 셋
function drawAim(t){const p=G.p,e=G.lk;if(p.dead||G.clear||view.k<1)return;if(e&&!e.dead&&!e.dying&&!e.off){const r=Math.max(e.rx,1.1)*1.12+.12*Math.sin(t*.2),z=e.z+(e.rz||0)+.2,c=[.75,1.9,1.15,.9],w=.045-e.z*.0022,l=.42*r;for(const a of[-1,1])for(const b of[-1,1])GFX.ribbon([[e.x+a*(r-l),e.y+b*r,z],[e.x+a*r,e.y+b*r,z],[e.x+a*r,e.y+b*(r-l),z]],()=>w,()=>c);return}
  for(const[z,s]of[[-9,.13],[-17,.17],[-27,.22]])GFX.sp(1,p.x,p.y,p.z+z,s,.6,1.5,.95,.75,0)}
