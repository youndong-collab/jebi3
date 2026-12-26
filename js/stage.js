'use strict';
/* 스테이지의 규칙 : 적의 물결, 새끼 제비 구하기, 보스, 승리. 적과 보스의 모양과 행동은 stageone.js, stagetwo.js, stagethree.js, stagefour.js에 있다
   스테이지는 앞 구간 → (중간 보스 → 뒷 구간) → 보스 → 승리 → 다음 스테이지로 이어진다. w가 하나뿐이면 중간 보스 없이 바로 보스가 온다
   자리 : 제비는 z=0인 면에서 움직인다. 적은 z -20 앞뒤에 머물며 싸우고, 탄은 z=0의 정해진 자리를 겨누어 날아온다 */
const C3=(...a)=>a.map(s=>[1,3,5].map(i=>(parseInt(s.slice(i,i+2),16)/255)**1.6));
const KIND={},STAGES=[]; // 적의 체력, 점수, 크기, 파편 색과 스테이지. stageone.js가 채운다
// 회차 : 엔딩 뒤 다시 출격할 때마다 바람이 거세진다. STEP = 1~6회차의 세기. 1회차(0)는 모든 값이 원래대로이고, 6회차부터는 더 세지지 않는다
// LOOP = [적의 수, 적의 체력, 편대가 나오는 빠르기, 쏘는 간격, 탄의 빠르기, 보스전 탄의 빠르기, 보스 체력, 보스가 격노하는 체력] 이 세기 1마다 늘어나는 몫
const STEP=[0,2,4,6,7,8],LV=()=>STEP[Math.min(G?.loop||0,5)],LOOP=[.10,.20,.05,.10,.055,.04,.07,.06],lp=i=>1+LOOP[i]*LV();
const ST=(n=G?.stage||0)=>STAGES[n],hd=()=>1+G.ph*.05+G.stage*.04;
// 스테이지마다 적이 단단해지는 정도. 주포가 다 자란 뒤에도 편대가 싱거워지지 않게 한다
const TOUGH=[1,1.3,1.9,2.6,2.9];
// 1회차의 1, 2스테이지는 주포가 아직 자라는 중이라 적과 보스의 체력을 덜어 준다. [앞 구간, 뒷 구간, 중간 보스, 보스]
const SOFT=[[.8,.75,.6,.8],[.85,.9,1,1]],soft=i=>G.loop?1:SOFT[G.stage]?.[i]??1;
const MOVE={},DRAW={},FIRE={},SHOT={}; // 다른 스테이지의 적은 여기에 움직임, 그리기, 쏘기를 더한다. SHOT 모양이 있는 탄(번호 2부터)을 그리는 법

function spawn(k,n,mv){const d=KIND[k],s=Math.random()<.5?-1:1,hk=rnd(1,-1),gap=GAP[mv]??15;if(COUNT[mv])n=COUNT[mv]();else if(k!='b'&&k!='j')n=Math.round(n*lp(0));for(let i=0;i<n;i++)G.es.push({k,d,rx:d.r,ry:d.r,rz:d.r*1.15,hp:d.hp*TOUGH[G.stage]*soft(G.ph)*lp(1),mv,i,n,s,hk,t:-APR-i*gap,x:0,y:F.yc,z:-999,vx:0,vy:0,lf:-99,fl:0,cd:rnd(75,25)|0,v:i&1,ph:rnd(6.28),off:1})}
const GAP={},COUNT={}; // 줄지어 나오는 간격(걸음), 수가 전장의 폭으로 정해지는 움직임(벽)
/* 다가오기 : 적은 싸울 자리에 닿기 APR걸음 전에 골짜기 저 멀리(z -190 앞뒤)에서 나타나 물길을 따라온다. 그동안 e.t는 음수이고 서로 맞지 않는다. e.t가 0이 되면 싸움이 시작된다
   COME[움직임] = 다가오는 길. 없으면 fly : 싸울 때의 움직임을 거꾸로 이어, 멀수록 물길 가까이 낮게 난다 */
const APR=170,COME={},FARZ0=-44; // FARZ0 이보다 멀면 서로 맞지 않는다
// 적도 숲과 폭포 바위, 선바위에 파묻히지 않게 떠오른다. 물에서 솟는 동안(e.wet)은 빼고
function move(e){const px=e.x,py=e.y,pz=e.z,f=e.t<0?COME[e.mv]||COME.fly:MOVE[e.mv];f?.(e,e.t,F.hw,F.yh);
  if(!e.wet){let g=groundY(e.x,e.z)+.4;for(const o of G.ob)if(!o.th&&Math.abs(o.z-e.z)<16)for(const b of o.B)if(e.x>b[0]-e.rx-.4&&e.x<b[1]+e.rx+.4)g=Math.max(g,b[3]+.5);g+=e.ry;e.lf+=(g-e.lf)*(e.lf<-50?1:.10);if(e.y<e.lf)e.y=e.lf}
  if(e.t>2-APR){e.vx=e.x-px;e.vy=e.y-py;e.vz=e.z-pz}}
// 탄 : (x,y,z)에서 나와 z=0인 면의 (tx,ty)에 닿는다. v는 앞으로 다가오는 빠르기
const BV=.17,SHOTZ=-9; // 코앞에서는 쏘지 않는다
const shoot=(x,y,z,tx,ty,v=1,c=0)=>{v*=BV*lp(G.boss?5:4)*F.sk;const T=-z/v;if(G.eb.length<120&&!G.clear&&z<SHOTZ){if(!G.tip&&!G.dev){G.tip=1;toast('붉은 고리에서 벗어나면 맞지 않습니다')}G.eb.push({x,y,z,vx:(tx-x)/T,vy:(ty-y)/T,vz:v,tx,ty,t:0,c})}};
// 제비를 겨눈다. P = 제비에서 비켜난 자리들 [[좌우, 위아래], …]
const volley=(x,y,z,P,v=1,c=0)=>{const p=G.p;for(const[a,b]of P)shoot(x,y,z,p.x+a,p.y+b,v,c)};
// 지금 맞힐 수 있는 것들. 제비 앞에서 덜 어긋난 순
const foes=(x,y)=>[...G.es.filter(e=>!e.off&&!e.dead&&!e.dying&&!e.hide),...(G.boss?.u||[]).filter(u=>!u.off&&!u.dead)].sort((a,b)=>(a.x-x)**2+(a.y-y)**2-(b.x-x)**2-(b.y-y)**2);
function item(x,y,z,w,st=0){G.it.push({x:clamp(x,-F.hw*.9,F.hw*.9),y:clamp(y,F.y0+.6,F.y1),z,t:rnd(60)|0,w,st,id:w?drawId():0,q:20,h:0})}
// 분신에 hp가 있으면 몸 대신 막아 주는 방패다. e.guard 탄을 튕기는 동안, e.soft 더 크게 다치는 동안의 배율
function hurt(e,d){if(e.unit){e.fl=1;if(e.hp==null)return hurt(e.unit,d);if(!e.dead&&(e.hp-=d)<=0){e.dead=1;G.score+=100;boom(e.x,e.y,e.z,.7,e.unit.d.col);SND.sfx('thock')}return}if(e.guard){e.fl=.35;if(G.t%3==0)SND.sfx('guard');return}d*=e.soft||1;if(e.dead||e.dying||e.k=='B'&&!e.on)return;if(G.dev){G.dm+=d;if(e.inf){e.fl=1;return}}e.hp-=d;e.fl=1;if(e.hp>0)return;
  if(e.k=='B'){e.dying=1;e.dt=0;e.hide=0;e.u=[];G.bars=[];G.eb.forEach(b=>part({x:b.x,y:b.y,z:b.z,s:.7,life:16,r:1.4,g:1,b:.5}));G.eb=[];for(const o of G.es)if(o!=e&&o.k!='b'&&o.k!='j')hurt(o,99);SND.play('off');return}
  e.dead=1;G.score+=e.d.sc;G.kills++;if(LV())revenge(e);boom(e.x,e.y,e.z,e.d.boom||.95,e.d.col);SND.sfx(e.d.snd||'boom');if(e.k=='o')return;e.d.pop?.(e);G.shake=Math.max(G.shake,3);if(e.k=='j'){rescue(e);return}if(e.k=='b'){const s=e.x>0?-1:1;item(e.x,e.y,e.z,0);item(e.x+s*2.2,e.y+.8,e.z-1.5,0);if(++G.bn%2==1)item(e.x+s*4.4,e.y-.6,e.z-3,1)}else if(Math.random()<.012)item(e.x,e.y,e.z,0)}

// 반격탄 : 2회차부터 격추된 적이 마지막 한 발을 쏜다. 코앞에서나 화면 아래쪽에서는 쏘지 않아 피할 틈이 있다
function revenge(e){const p=G.p,L=LV();if('sbjpno'.includes(e.k)||e.off||G.dev&&e.mv=='dev'||G.clear||p.dead||G.boss?.dying||e.z>SHOTZ-4||L<3&&e.i&1)return;volley(e.x,e.y,e.z,L>4&&e.d.hp>=6?[[-2,0],[0,0],[2,0]]:[[0,0]],.8,1)}

/* ---------- 보스 ---------- */
// 보스에 next가 있으면 쓰러진 뒤 그 이름의 보스로 다시 일어난다(이무기 → 용). 스테이지의 last가 그 이름이다
// 행동(act)은 (보스, 행동 시각 t, 격노 R)로 불리고, 끝나면 true. 탄은 언제나 보스나 분신의 몸에서 나온다
const go=(b,x,y,z=BZ,k=.045)=>{b.x+=(x-b.x)*k;b.y+=(y-b.y)*k;b.z+=(z-b.z)*k};
const PT={};
/* 보스의 일반 탄이 떨어지는 모양. 사용자의 말에 따라 처음보다 1.5배 많다(2026-12-26). 숫자는 제비에게서 비켜난 몫이고, 탄 사이는 2.4 넘게 띄워 빠져나갈 틈을 둔다
   fanP(n) 제비를 겨누고 옆으로 편 부채. n이 6부터는 위아래로도 온다.  ringP(n,돌림) 제비 자리를 비우고 둘레로 떨어지는 고리. 6발이 넘으면 바깥에 한 겹 더 놓는다
   alt(b,A,B) 두 모양을 번갈아 고른다 */
const fanP=n=>[[0,0],[-2.5,.3],[2.5,.3],...(n==4?[[0,2.7]]:[]),...(n>4?[[-5,.8],[5,.8]]:[]),...(n>5?[[0,2.7]]:[]),...(n>6?[[0,-2.7]]:[]),...(n>7?[[0,5.4]]:[])];
const ringP=(n,o=0)=>{const m=n>6?5:n,P=[];for(let i=0;i<n;i++){const u=i<m,k=u?m:n-m,a=o+(u?i:i-m+.5)*6.2832/k,r=u?2.15+.10*m:5.1;P.push([Math.cos(a)*r,Math.sin(a)*r])}return P};
const alt=(b,A,B)=>(b.vn=(b.vn||0)+1)&1?A:B;
const BZ=-26; // 보스가 머무는 거리
const roam=(b,k=1)=>[Math.sin(b.t*.014)*F.hw*.55*k,F.yc+.8+Math.sin(b.t*.0195)*F.yh*.30*k];
const sway=(...P)=>(b,t,R)=>{const n=R?54:66;go(b,...roam(b));if(t%n==20)PT[P[(t/n|0)%P.length]](b,R);return t>n*4+10};
const unit=(b,o)=>{const u={unit:b,x:b.x,y:b.y,z:b.z,fl:0,off:1,s:0,ph:b.u.length*1.7,...o};b.u.push(u);return u};
// 물줄기 하나를 뿜는다 : ax 'h' 가로, 'v' 세로. p 닿을 자리
// st 0 물, 1 바람, 2 불
const spout=(b,ax,p,v=1,w=BARW,st=0)=>{SND.sfx(['splash','whoosh','cannon'][st]);b.kick=1;G.bars.push({ax,p,o:ax=='h'?b.y:b.x,q:ax=='h'?b.y:b.x,x:b.x,y:b.y,z:b.z+1.6,vz:BV*v*lp(5)*F.sk,w,st,t:0})};
const BOSSES={};
function callBoss(id){G.warn=150;G.next=id;SND.play('off');SND.sfx('warn');const d=BOSSES[id];$('warn').innerHTML=`<b>경고</b><span>${d.nm}</span><small>${d.sb}</small>`;$('warn').className='on';msgT=1}
function bossIn(id){const d=BOSSES[id],h=d.hp*lp(6)*soft(id==ST().mid?2:3),e={k:'B',id,d,rx:d.rx,ry:d.ry,rz:d.rz,hp:h,max:h,x:0,y:-40,z:-44,vy:0,t:0,at:0,ai:0,rest:20,sd:Math.random()<.5?-1:1,u:[],fl:0,vx:0,ph:0,off:1,on:0};G.boss=e;G.es.push(e);SND.play(ST().songs[id==ST().mid?1:id==ST().last?4:3]);return e}
function boss(b){const px=b.x,py=b.y,d=b.d;if(!b.on){if(d.enter(b,b.t)){b.on=1;b.off=0;b.spin=0;b.roll=0}b.vx=b.x-px;return}
  const R=b.hp<b.max*(.45+LOOP[7]*LV())||b.rage?1:0;if(R&&!b.R){b.R=1;if(!G.dev){item(b.x,b.y,b.z+2,1);if(G.p.pow<6)item(b.x+(b.x>0?-2.8:2.8),b.y+1,b.z+1,0)}SND.sfx('laser');G.shake=10;part({x:b.x,y:b.y,z:b.z,s:1,ds:.5,life:26,k:2,r:4,g:.8,b:.4,pr:.12})}
    if(b.rest>0){b.rest--;if(d.rest)d.rest(b);else go(b,...roam(b,.7),BZ,.03);d.idle?.(b)}else{if(!b.at)b.ar=b.R|0; // 격노한 박자는 다음 행동부터 쓴다. 행동 도중에 바뀌면 순서가 어긋난다
    if(d.acts[b.ai%d.acts.length](b,b.at++,b.ar)){b.ai++;b.at=0;b.rest=(R?26:40)-LV()*3}}b.off=b.hide||b.z<FARZ0?1:0;b.vx=b.x-px;b.vy=b.y-py}
function bossDie(e){const n=++e.dt,mid=e.id==ST().mid;if(mid){e.y-=.0016*n;e.spin=(e.spin||0)+n*.0011;e.z+=.02;e.roll=Math.sin(n*.09)*.5}if(n%7==0){boom(e.x+rnd(3,-3),e.y+rnd(3,-3),e.z+1,rnd(1.3,.7),n%14?null:e.d.col);SND.sfx('boom');G.shake=8}
  if(n<=105)return;e.dead=1;G.boss=null;G.score+=e.d.sc;for(let i=0;i<4;i++)boom(e.x+rnd(1.5,-1.5),e.y+rnd(1.5,-1.5),e.z+1,2.6,e.d.col);SND.sfx('big');GFX.flash=.75;G.shake=26;G.slow=mid||e.d.next?20:40;
  // 쓰러진 뒤 다른 모습으로 다시 일어나는 보스 : 숨 고를 틈과 힘을 주고, 여기서부터 이어할 수 있게 한다
  if(e.d.next){const n=e.d.next;if(!G.dev){for(const i of[-1,1])item(i*2.4,F.yc+1,-24,0);item(0,F.yc+3,-22,1);G.cp=[G.stage,G.ph,ST().len[G.ph]-1,BOSSES[n].nm,n]}callBoss(n);return}
  if(G.dev){DV.tg='one';devTargets();devUI();return}
  if(mid){item(e.x-1.6,e.y,e.z,0);item(e.x+1.6,e.y,e.z-1,1);G.ph=1;G.wt=-100;G.wi=G.ei=0;ST().half?.();G.cp=[G.stage,1,-1.6,ST().next[0]];SND.play(ST().songs[2]);say(...ST().next,170)}else startClear()}
// 이어하기 자리 G.cp = [스테이지, 구간, 초, 이름]. 스테이지의 처음과 중간 보스 뒤는 저절로, 나머지는 스테이지의 cp = [[구간, 초, 이름], …]에 적는다
/* ---------- 지나야 하는 것 : 선바위와 출렁다리. 풍경과 같은 빠르기로 다가온다 ----------
   B = 부딪히는 칸들 [왼쪽, 오른쪽, 아래, 위]. 눈으로 보고 충분히 피할 수 있어서 표시는 따로 하지 않는다 */
const PIL=[-1.45,1.45,SEA,-3.6],DECK=[-99,99,-4.95,-2.75];
const EVT={
 bridge(z){addBridge(z);G.ob.push({x:0,y:0,z,B:[DECK],say:'출렁다리 · 위나 아래로 빠져나갑니다',at:-115});item(0,F.y0+3.6,z,0,1);item(0,F.y1-.9,z,1,1)},
 // 선바위 한 줄 : L = [[자리(반폭의 몫), 크기], …]. 크기 1은 위로 넘을 수 있고, 1.5는 옆으로만 지난다
 rock(z,L,say){const W=F.hw,X=L.map(([k,s=1])=>[k*W,s]);if(W>7&&L.length>1)X.push([0,1]);for(const[x,s]of X)farm.push({m:VALE.pil,x,y:SEA,z,s,ry:rnd(6),far:1,ob:1});G.ob.push({x:0,y:0,z,B:X.map(([x,s])=>[x+PIL[0]*s,x+PIL[1]*s,SEA,SEA+(PIL[3]-SEA)*s]),say,at:-56})},
 // 물길 위에 떠 있는 힘 아이템
 gift(z,k,y){item(k*F.hw,atY(y),z,0,1)}};
/* 나아가는 빠르기 : 스테이지의 sp = [[초, 배율], …] 사이를 부드럽게 잇는다. 지형(ev)은 제비에게 닿을 시각으로 적어 두고, 남은 길이가 OBD 안에 들면 저 멀리에 놓는다 */
const OBD=370,spOf=T=>{const K=ST().sp[G.ph];let i=0;while(i<K.length-1&&T>=K[i+1][0])i++;return i<K.length-1?mix(K[i][1],K[i+1][1],ease((T-K[i][0])/(K[i+1][0]-K[i][0]))):K[i][1]};
const wayTo=(a,b)=>{let s=0;const n=Math.max(1,Math.ceil((b-a)*8)),h=(b-a)/n;for(let i=0;i<n;i++)s+=spOf(a+(i+.5)*h)*h;return s*.155*F.sk*60/lp(2)};
// G.halt가 있으면 구간의 빠르기 대신 그 값을 쓴다. 이무기와 싸우는 동안에는 0에 가깝게 두어 나아가기를 멈추고, 이긴 뒤 다시 나아간다
function stepSpeed(){if(G.halt!=null){if(G.clear>CL.warp-80&&(G.halt+=1/80)>=1)G.halt=null;else{G.sp=G.halt;return G.ru=clamp((G.sp-1)/2.4,0,1)*.8}}const T=G.wt/60*lp(2),on=view.k>=1&&!G.boss&&!G.clear&&!G.dev&&!G.warn&&!G.intro;G.sp+=((on?spOf(T):1)-G.sp)*(on?.25:.03);const u=G.ru=clamp((G.sp-1)/1.4,0,1);if(on){const n=spOf(T+1.2);if(n>1.5&&!G.rf){G.rf=1;SND.sfx('gust');if(spOf(T+2)>1.9)toast(ST().rush)}if(n<1.2&&u<.1)G.rf=0}return u}
function stepEvents(T){const E=ST().ev[G.ph];while(G.ei<E.length){const[t,n,...a]=E[G.ei];if(t<T+1.5){G.ei++;continue}if(t>T+40)return;const d=wayTo(T,t)+((1-view.k)*115+(G.intro||0))*scr();if(d>OBD)return;EVT[n](-d,...a);G.ei++}}
const inBox=(p,[l,r,b,t],g=0)=>p.x>l-.75-g&&p.x<r+.75+g&&p.y>b-.30-g&&p.y<t+.30+g;
function stepObst(p){for(const o of G.ob){o.z+=scr();o.mv?.(o);if(o.say&&o.z>o.at){toast(o.say);SND.sfx('warn');o.say=0}if(o.z>-1&&!o.w){o.w=1;SND.sfx('gust')}if(Math.abs(o.z)<.9&&!p.dead&&!p.inv&&!G.clear&&o.B.some(b=>inBox(p,b)))die();if(o.z>4)o.dead=1}}
function stepStage(){if(!G.boss&&!G.clear&&!G.dev&&!G.warn&&G.t%6==1)stepEvents(G.wt/60*lp(2));if(view.k<1||G.intro)return;if(G.warn>0){if(!--G.warn){$('warn').classList.remove('on');bossIn(G.next)}return}if(G.boss||G.clear||G.dev)return;
  G.wt++;for(const c of ST().cp)if(c[0]==G.ph&&G.wt==c[1]*60)G.cp=[G.stage,...c];const s=ST(),w=s.w[G.ph],T=G.wt/60*lp(2),A=APR/60*lp(2);while(G.wi<w.length&&T>=w[G.wi][0]-A){const q=w[G.wi++];if(q[1]!='j'||!G.es.some(e=>e.k=='j'))spawn(q[1],q[2],q[3])}
  if(G.wi>=w.length&&T>s.len[G.ph]&&(!G.es.length||T>s.len[G.ph]+6))callBoss(s.w[1]&&!G.ph?s.mid:G.cp?.[4]||s.boss)}
function stepFoes(p){for(const e of G.es){e.t++;e.fl*=.72;if(e.t<-APR)continue;if(e.t<0&&e.k!='B'&&e.mv!='dev'){move(e);continue}if(e.k=='B')e.d.tick?.(e);if(e.dying){bossDie(e);continue}if(e.k=='B'){boss(e);for(const u of e.u){u.fl*=.72;u.off=u.s<.6}}else{(e.mv=='dev'?devMove:move)(e);e.off=e.y<SEA+1.2||e.z<FARZ0||e.z>-1.5||e.y>F.y1+5||e.gone;
      if(e.gone||e.z>9||e.t>1500)e.dead=1;
      if(!e.off&&e.z<SHOTZ&&!G.clear&&(e.cd-=lp(3))<=0){const v=hd();if(FIRE[e.k])FIRE[e.k](e,v);else e.cd=1e9}}
    for(const o of e.k=='B'?e.hide?e.u:[e,...e.u]:[e])if((!o.off||o.z>-1.6&&!o.hide)&&!p.dead&&Math.abs(o.z-p.z)<o.rz*.7+.35&&(o.d?.hit&&o.k!='B'?o.d.hit(o,p):Math.hypot((o.x-p.x)/(o.rx*.78+.32),(o.y-p.y)/((o.ry||o.rx)*.78+.32))<1)){if(e.k=='j')continue;if(e.k!='B'&&!p.inv)hurt(e,999);die()}}}

/* ---------- 승리 연출 : 다섯 색 불꽃 → 편대 합류 → 해 뜨는 쪽으로 질주 ---------- */
const CL={song:56,cam:120,warp:260,end:600};
function startClear(){G.clear=1;G.eb=[];G.bars=[];G.ob=[];G.bonus=3000+G.ships*1000}
function stepClear(p){const c=++G.clear;p.inv=9;p.sh=0;for(const o of G.it){if(o.w)continue;o.x+=(p.x-o.x)*.08;o.y+=(p.y-o.y)*.08}
  if(c==CL.song){SND.play('win');msgT=1;$('warn').className='win on';$('warn').innerHTML=`<b>STAGE ${G.stage+1}</b><span>${ST().name} 돌파</span><small>보너스 ${G.bonus.toLocaleString()}</small>`;G.score+=G.bonus}
  if(c>CL.song&&c<CL.warp+60&&c%11==0){const q=FIVE[(c/11|0)%4],x=p.x+rnd(F.hw,-F.hw),z=p.z-rnd(F.L*.5,2),y=p.y+rnd(6,-1);for(let i=0;i<26;i++){const a=i/26*6.283,v=rnd(.30,.16);part({k:4,x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:Math.sin(a*2)*v*.4,s:.07,st:7,life:rnd(46,28)|0,r:q[0]*2.4,g:q[1]*2.4,b:q[2]*2.4,dr:.95})}part({x,y,z,s:3.4,life:16,r:q[0]*1.6,g:q[1]*1.6,b:q[2]*1.6});SND.sfx('pop')}
  if(c>CL.cam)view.c=Math.min(1,(view.c||0)+1/130);
  if(c>CL.warp){G.warp=1+ease((c-CL.warp)/110)*4.2;if(c%2)part({k:4,x:p.x+rnd(1)<.5?rnd(13,3)*(Math.random()<.5?-1:1):0,y:p.y+rnd(6,-4),z:p.z-46,vz:1.5,s:.05,st:26,life:44,r:1.2,g:1.1,b:.9,dr:1})}
  if(c>CL.end-70)GFX.flash=Math.max(GFX.flash,((c-CL.end+70)/70)**2*1.6);if(c==CL.end-150)$('warn').classList.remove('on');if(c>=CL.end){GFX.flash=.9;if(G.dev)over(1);else if(G.stage<STAGES.length-1)openStage(G.stage+1,0);else startEnd()}}
const lpN=()=>G.loop?`${G.loop+1}회차 · `:'';
// 스테이지를 연다 : 낮게 나는 시점에서 시작해 위로 떠오르며 전투 시점이 된다
const INTRO=190;
function openStage(n,ph){const p=G.p;Object.assign(G,{stage:n,ph,mx:ph,gw:ph?.95:.15,wt:-30,wi:0,ei:0,sp:1,halt:null,tw:null,clear:0,warn:0,warp:1,intro:INTRO,es:[],eb:[],ms:[],bolts:[],rings:[],it:[],bars:[],ob:[],away:[],boss:null,rf:0,cp:[n,ph,-.5,ph?ST(n).next[0]:ST(n).name]});for(const k of G.kids){k.x=0;k.y=F.yc;k.z=1}Object.assign(p,{x:0,y:F.yc,z:0,vx:0,vy:0,inv:INTRO+60,sh:0,dead:0,enter:0,tr:[[],[],[],[]]});G.camx=0;G.camy=F.yc;view.k=1;view.c=1;parts=[];waves=[];scenery(1);$('warn').className='';SND.play(ST().songs[ph*2]);say(ST().name,`${lpN()}STAGE ${n+1}-${ph+1}`,250);hud()}
function stepIntro(){const k=INTRO-G.intro--;view.c=1-ease((k-45)/130);if(!G.intro){view.c=0;G.p.inv=70}}

/* ---------- 그리기 ---------- */
// 멀리서 오는 적은 햇빛에 반짝인다. 작을 때도 눈에 띄고, 다가오면 사라진다
function twinkle(e,t){const d=GFX.eye[2]-e.z,a=ease((-e.z-58)/40),q=e.k=='B'?.8:Math.max(0,Math.sin(t*.13-e.i*.9))**6,s=d*(e.k=='B'?.020:.011)*(.35+.65*q),z=e.z+2,f=a*(.25+.75*q);GFX.sp(1,e.x,e.y,z,s*1.5,.55*f,.50*f,.36*f,1,0);for(const r of[0,1.5708])GFX.sp(1,e.x,e.y,z,s*.10,1.5*f,1.4*f,1.1*f,1,4,r,9)}
function drawFoes(t){for(const e of G.es){if(e.t<-APR||(GFX.al=past(e.z)*(e.k=='B'?1:ease((e.t+APR)/30)))<=0)continue;const w=Math.sin(t*.09+e.ph),bz=clamp(-e.vx*2.4,-.6,.6)+w*.1;if(DRAW[e.k])DRAW[e.k](e,t,w,bz);else e.d.draw?.(e,t);if(e.z<-58)twinkle(e,t)}GFX.al=1;
  drawKids(t)}
