'use strict';
/* 엔딩 「바다의 아침」 : 되살아난 등대 불빛에 새끼들이 모이고, 등대에서 해돋이를 맞아, 새 하늘로 날아간다. 세 장면, 약 22초
   모든 움직임은 장면 시각 t로만 정해지므로 화면 주사율과 상관없이 매끄럽다 */
/* ---------- 어미 제비(2편의 것) ---------- */
const SWAL=(()=>{const B=new Mesh(2),F=new Mesh(2),nv=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#16224e');g.addColorStop(.6,'#223a86');g.addColorStop(1,'#101630');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#0a1028';x.lineWidth=1.6;for(let i=1;i<9;i++){x.beginPath();x.moveTo(w*.05,h*.2);x.lineTo(w*(.2+i*.1),h);x.stroke()}},'#c00020'),
   T=ATLAS.tile(256,256,(x,w,h)=>{x.fillStyle='#f6efe2';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle=i&1?'#fffaf0':'#e4d8c4';x.fillRect(rnd(w),rnd(h),2,rnd(10,4))}const E=y=>w*(.30+.035*Math.sin(y*7)+(y>.72?-.05*(y-.72)*4:0));x.fillStyle='#1a2a66';for(const s of[0,1]){x.beginPath();x.moveTo(s*w,0);for(let i=0;i<=30;i++){const y=i/30,e=E(y);x.lineTo(s?w-e:e,y*h)}x.lineTo(s*w,h);x.fill()}for(let i=0;i<200;i++){const y=rnd(1),e=E(y)*rnd(.96);x.fillStyle=i&1?'#2c48a0':'#121c48';x.fillRect(Math.random()<.5?e:w-e,y*h,2.2,rnd(9,3))}
    x.fillStyle='#a83c22';x.beginPath();x.ellipse(w*.5,h*.20,w*.19,h*.13,0,0,7);x.fill();x.fillRect(0,0,w,h*.07);x.fillStyle='#16224e';x.beginPath();x.ellipse(w*.5,h*.35,w*.24,h*.035,0,0,7);x.fill()},'#900014'),dn=ATLAS.tile(64,64,(x,w,h)=>{x.fillStyle='#7a7068';x.fillRect(0,0,w,h);for(let i=0;i<160;i++){x.fillStyle=['#948a7e','#5c544e','#b4aa9c'][i%3];x.fillRect(rnd(w),rnd(h),1.5,rnd(7,3))}},'#200800'),ye=ATLAS.flat('#ffcf3c','#401800'),or=ATLAS.flat('#ff6a3a','#302800');
  const pr=u=>{const p=[[0,.02],[.05,.12],[.16,.215],[.27,.225],[.36,.235],[.52,.275],[.70,.235],[.86,.13],[1,.03]];let i=0;while(i<p.length-2&&u>p[i+1][0])i++;return mix(p[i][1],p[i+1][1],ease((u-p[i][0])/(p[i+1][0]-p[i][0])))};
  B.surf(24,20,(u,v)=>{const a=v*6.28318,r=pr(clamp(u,0,1));return[Math.sin(a)*r,Math.cos(a)*r*.94+(u<.30?.045*(1-u/.30):0),-.72+1.42*u]},T,(u,v)=>[v,u]);tube(B,[[0,.055,-.68],[0,.045,-.80],[0,.025,-.90]],u=>.055*(1-u*.9),dark,7);
  for(const s of[-1,1]){ball(B,s*.165,.115,-.50,.040,.045,.045,ATLAS.flat('#0a0a10','#f00000'),7,9);ball(B,s*.187,.135,-.515,.012,.012,.012,white,4,5);B.plate([[s*.02,.50],[s*.14,.56],[s*.20,.95],[s*.30,1.70],[s*.13,1.10],[s*.02,.78]],.02,.03,nv);tube(B,[[s*.09,-.20,.05],[s*.10,-.33,.0],[s*.10,-.36,-.12]],.018,ATLAS.flat('#5a3a30','#300000'),5)}
  const W=[-1,1].map(s=>{const M=new Mesh(48);M.plate([[.06,-.30],[.42,-.46],[.86,-.40],[1.32,-.08],[1.78,.46],[1.18,.20],[.90,.24],[.66,.18],[.44,.28],[.10,.24]].map(p=>[s*p[0],p[1]]),x=>.05+.05*Math.sin(Math.abs(x)*1.7),.045,s>0?nv:(u,v)=>nv(1-u,v));return M});
  for(const s of[-1,1])F.surf(10,10,(u,v)=>{const a=v*6.28318,k=Math.sin(Math.min(1,u*.97+.03)*3.05)**.7;return[s*(.205-.09*u)+Math.sin(a)*.085*k,.05-.06*u+Math.cos(a)*.20*k,-.36+1.60*u]},nv,(u,v)=>[v,u]);
  return{B,W,F}})();
const swallow=(x,y,z,s,ry,rx,rz,f,fold)=>{const M=T3(x,y,z,s,ry,rx,rz);GFX.put(SWAL.B,M,0,.10);if(fold)GFX.put(SWAL.F,M,0,.08);else for(const i of[0,1])GFX.put(SWAL.W[i],M4.mul(M,T3(i?.06:-.06,.05,0,1,0,0,(i?1:-1)*f)),0,.10)};
// 하늘을 나는 제비 떼 : 멀리서 보이므로 몸이 단순하다
const FLK=(()=>{const M=new Mesh(48),n=FC('#1c2c66','#900010'),w=FC('#f0e8dc','#300000');M.surf(5,6,(u,v)=>{const a=v*6.28318,r=.26*Math.sin(Math.min(1,.12+u*.9)*3.0)**.7;return[Math.sin(a)*r,Math.cos(a)*r*.9,-.80+1.5*u]},(u,v)=>u>.3&&u<.7?w(.5,.5):n(.5,.5),(u,v)=>[v,u]);for(const s of[-1,1])M.plate([[s*.02,.50],[s*.16,.58],[s*.30,1.70],[s*.10,1.05]],.02,.03,n);return M})(),
 bird=(x,y,z,s,ry,rz,f)=>{const M=T3(x,y,z,s,ry,.06,rz);GFX.put(FLK,M,0,.10);for(const i of[0,1])GFX.put(SWAL.W[i],M4.mul(M,T3(i?.06:-.06,.05,0,1,0,0,(i?1:-1)*f)),0,.10)};
/* ---------- 움직임 ---------- */
// 제비호 한 대 : at(t) = 움직임 행렬, v 풍경이 흐르는 빠르기
const flyer=(at,t,v,k=1)=>{const M=at(t);GFX.put(SHIP,M,0,.32);SHIP.jets.forEach((j,i)=>{const a=xf(M,j),b=xf(M,[j[0],j[1],j[2]+(i<2?1.35:.95)*(1+.16*Math.sin(t*1.7+i*2))]);GFX.ribbon([a,mix3(a,b,.5),b],q=>.085*(1-q*.75),q=>[.55*(1-q),1.2*(1-q),2.3*(1-q*.8),-1]);GFX.sp(1,...a,.18,.45,1.1,1.9,.6,0)});
  SHIP.tips.forEach((q,i)=>{const c=FIVE[i];GFX.ribbon([...Array(14)].map((_,n)=>{const p=xf(at(t-n*2.4),q);return[p[0],p[1],p[2]+n*2.4*v]}),u=>.055*k*(1-u*.5),u=>[...c.map(w=>w*.75*(1-u)**1.4),-1])})};
// 새끼 : p(t) = 자리. 나아가는 쪽을 바라본다. sit 앉은 새끼(날개를 접는다), v 제자리에서 앞으로 나아갈 때 목도리가 뒤로 흐르는 길이
const fledge=(p,t,s,c,o={})=>{const q=p(t),r=p(t+2),d=sub3(r,q),h=o.ry??Math.atan2(-d[0],-d[2]),e=clamp(d[1]*1.6,-.6,.6),n=[Math.sin(h),0,Math.cos(h)];chick(...q,s,h,o.rx??e,o.rz??0,c,o.sit?(-1.35-c)/.75:t*1.1);
 const k=KIDC[c],S=o.sit?.15:.30;GFX.ribbon([0,1,2,3,4,5].map(i=>{const a=(i*S-(i?0:.02)+(o.sit&&i?.20:0))*s,b=o.v||o.sit?[q[0]+n[0]*a,q[1],q[2]+n[2]*a]:i?p(t-i*1.6):q;return[b[0]+Math.sin(t*.16-i*.8)*.045*i*s*1.6,b[1]+(.23-(o.sit?.075:.017)*i)*s,b[2]]}),u=>.105*s*(1-u*.35),()=>[...k,1])};
// 용 모양 구름 : 하늘로 오른 이무기. 아래는 아침 해를 받아 밝고 등은 보랏빛이다. 등을 모두 그린 뒤에 배를 그려 마디가 지지 않는다
const dragonCloud=t=>{const Z=-170,W=wideE(.62,1.20),P=u=>[W*(mix(-56,26,u)-wideE(0,14)+3.4*Math.sin(u*9.6+1.4)+6*Math.sin(t*.0007)),43+9.5*Math.sin(u*9.6-.2)*(.55+.45*u)+13*u,Z],n=100,Q=[],add=(x,y,s,sd,c=1)=>Q.push([x,y,s,sd,c]);
  for(let i=0;i<n;i++){const u=i/(n-1),p=P(u),r=(.8+2.9*Math.sin(Math.min(1,.04+u*1.1)*2.1)**.9)*(.95+.12*Math.sin(i*2.7));add(p[0]+.4*Math.sin(i*4.1),p[1]+.3*Math.cos(i*3.3),r*1.5,i)}
  const h=P(1),R=(x,y)=>[h[0]+(x*.96-y*.18)*W*1.5,h[1]+x*.18*W*1.5+y*.98],H=(x,y,s,sd,c)=>add(...R(x,y),s,sd,c);
  // 갈기, 머리, 긴 주둥이와 아래턱
  H(-1.4,3.0,5.2,81,.9);H(-3.2,1.4,4.6,82,.9);H(-2.6,-3.0,4.4,83,.9);H(1.4,1.2,7.6,71);H(4.6,1.4,5.6,72);H(7.4,1.6,4.6,73);H(9.8,1.9,3.8,74);H(4.8,-3.2,3.6,75,.92);H(7.4,-3.7,2.8,76,.92);H(3.2,4.4,3.6,77);
  for(const[u,g]of[[.34,1],[.74,1]]){const p=P(u);for(let i=0;i<5;i++)add(p[0]+(1.7*i-1)*W,p[1]-3.4-i*1.9+(i>3?1.4:0),3.0-.35*i,i+u*40,.95)}
  for(const[x,y,s,sd,c]of Q)GFX.sp(0,x,y+s*.24,Z,s*1.04,.50*c,.42*c,.62*c,.9,3,sd,1.1,Math.floor(sd*7)+.05);
  for(const[x,y,s,sd,c]of Q)GFX.sp(0,x,y-s*.10,Z+2,s*.86,1.45*c,1.02*c,.78*c,.95,3,sd*1.7,1.1,Math.floor(sd*5)+.06);
  // 눈, 뿔, 수염, 등의 갈기
  const e=R(5.0,2.4);GFX.sp(1,e[0],e[1],Z+6,1.7,2.4,1.7,.7,1,0);
  const rb=(a,w,c=1)=>GFX.ribbon(a.map(q=>[...R(...q),Z+5]),k=>w*(1-k*.8),()=>[1.5*c,1.08*c,.84*c,.9]);
  rb([[2.0,5],[-.4,8.6],[-4.0,11.4]],1.3);rb([[-.4,8.6],[-.6,12]],.8);rb([[3.8,5],[2.6,9.4],[-.4,13.2]],1.2,.9);rb([[2.6,9.4],[3.4,12.8]],.7,.9);rb([[11,.6],[14,3.2],[17,1.0],[21,4.2]],.6);rb([[10.4,-.6],[13,-3.6],[16.4,-3.2],[19.6,-6.6]],.6);
  for(let i=4;i<n-6;i+=6){const p=P(i/(n-1)),q=P((i-3)/(n-1));GFX.ribbon([[p[0],p[1]+3.0,Z+1],[mix(p[0],q[0],.9),p[1]+5.4,Z+1]],k=>1.1*(1-k*.8),()=>[.80,.62,.72,.75])}
  const a=P(0);for(const d of[-1,0,1])GFX.ribbon([[a[0],a[1],Z+1],[a[0]-3*W,a[1]+d*2.2+.6,Z+1],[a[0]-7*W,a[1]+d*3.6+1.4,Z+1]],k=>1.0*(1-k*.85),()=>[1.2,.86,.76,.8])};

/* ---------- 하늘 : 새벽, 해 뜨기 바로 앞, 해돋이. 장면마다 [처음, 끝]의 빛을 적고 그 사이를 잇는다 ---------- */
const wideE=(a,b)=>F.asp<1?a:b; // 세로 화면이면 a, 가로 화면이면 b
const DAWN=[
 {ldir:norm3([-.48,.58,.50]),lcol:[1.85,1.36,1.06],sdir:norm3([.10,.030,-.99]),scol:[.80,.36,.18],hi:[.040,.120,.330],lo:[.360,.300,.420],hor:[.98,.480,.280],fog:.0022,flat:.75,star:0,cloud:0},
 {ldir:norm3([-.46,.56,.52]),lcol:[2.00,1.46,1.10],sdir:norm3([.06,.018,-.99]),scol:[1.10,.50,.20],hi:[.050,.150,.390],lo:[.440,.370,.460],hor:[1.08,.530,.270],fog:.0016,flat:.9,star:0,cloud:0},
 {ldir:norm3([-.30,.44,.62]),lcol:[2.30,1.50,.98],sdir:norm3([-.02,.052,-.99]),scol:[1.25,.62,.24],hi:[.045,.150,.430],lo:[.600,.380,.440],hor:[1.12,.520,.240],fog:.0013,flat:.9,star:0,cloud:0}];
const sunAt=(E,x,y,c)=>({...E,sdir:norm3([x,y,-.99]),...(c?{scol:c}:{})}),blendE=(A,B,k)=>{const o={};for(const n in A)o[n]=(Array.isArray(A[n])?mix3:mix)(A[n],B[n],k);return o};

// 제비호와 함께 나는 새끼들
const EIGHT=[[-1.7,-.5,1.3],[1.7,-.5,1.3],[-3.0,-.2,2.4],[3.0,-.2,2.4],[0,-1.3,2.6],[-2.2,1.1,-3.4],[2.5,1.4,-4.2],[.3,2.0,-6.5]];

/* ---------- 장면 : d 길이(걸음), v 풍경이 흐르는 빠르기, env 빛, el 빛이 다 바뀌는 때, cap [걸음, 자막], cam 카메라, act 그리기, snd 걸음마다 한 번 하는 일(소리) ---------- */
const CUT=432; // 장면 하나의 길이(7.2초 = 노래 세 마디)
const lamp=w=>[w.x,w.y+18.8,w.z];
const ES=[
 // 1 되살아난 등대 : 흩어졌던 새끼들이 불빛을 보고 모인다
 {v:0,d:CUT,env:()=>{const A={...ENV.night2,hi:[.010,.020,.090],lo:[.034,.070,.205],hor:[.10,.16,.31]};return[A,{...A,lo:[.046,.084,.222],hor:[.14,.19,.33]}]},cap:[[45,'등대에 다시 불이 켜지자 <br>흩어졌던 새끼들이 날아옵니다']],
  init(){tower(-37);G.tw.lit=1},cam(t){const w=G.tw,q=ease(t/CUT),a=mix(.42,-.10,q),R=wideE(27,23);return[[w.x+Math.sin(a)*R,mix(-3.5,1.2,q),w.z+Math.cos(a)*R],[w.x+wideE(0,2),mix(1.2,2.6,ease(t/330)),w.z],wideE(58,46)*RAD]},
  act(t){const L=lamp(G.tw);flyer(u=>{const a=u*.013;return T3(L[0]+Math.sin(a)*6.4,L[1]+1.2+.5*Math.sin(u*.02),L[2]+Math.cos(a)*6.4,.95,a-1.571,.02,.42)},t,0);
   for(let i=0;i<8;i++){const at=130+i*24,p=u=>{const q=ease((u-at+150)/210),r=mix(64+i*5,4.3+.55*(i%4),q),a=u*.013+i*.785+2.2*(1-q);return[L[0]+Math.sin(a)*r,L[1]+mix(7+3*Math.sin(i*2.3),.6*Math.sin(u*.03+i*1.7)-.4+.7*(i%3),q),L[2]+Math.cos(a)*r]};if(t>at-150)fledge(p,t,.62,i%5)}},
  snd(t){if(t==30)SND.sfx('wave');if(t>130&&t<340&&(t-130)%48==10)SND.sfx('chirp')}},
 // 2 등대 난간 : 불이 꺼지고 해가 오른다
 {v:0,d:CUT,env:()=>[sunAt(DAWN[0],wideE(-.012,-.20),-.045,[.80,.38,.16]),sunAt(blendE(DAWN[1],DAWN[2],.5),wideE(-.012,-.20),.046,[1.20,.60,.23])],cap:[[45,'제비네 가족이 <br>나란히 아침 해를 맞이합니다']],
  init(){tower(-60);G.tw.lit=.39},cam(t){const w=G.tw,q=ease(t/CUT);return[[w.x+wideE(-3.4,-3.6)-q*.6,3.9+.3*q,w.z+wideE(12.5,9.6)],[w.x-wideE(1.5,2.9)-q*.4,3.0,w.z-3],wideE(52,40)*RAD]},
  act(t){const w=G.tw,y=w.y+3.5+13.2*1.12+.05,at=a=>[w.x+Math.sin(a)*2.37,y,w.z+Math.cos(a)*2.37],m=at(-.80),j=ease((t-225)/70);swallow(m[0],m[1]+.30,m[2],.92,.42+.1*Math.sin(t*.02),.34+.05*j,0,0,1);
   [-1.62,-1.26,-.42,-.12,.18].forEach((a,i)=>{const p=at(a),h=(.05+.16*j)*Math.max(0,Math.sin(t*(.07+.05*j)+i*1.7));fledge(()=>[p[0],p[1]+.24+h,p[2]],t,.50,i,{sit:h<.09,ry:.55-.10*i+.2*Math.sin(t*.015+i*2),rx:.05+.06*j})});
   const o=wideE(4.6,7);flyer(u=>T3(w.x-o+.3*Math.sin(u*.015),5.6+.25*Math.sin(u*.022),w.z-3,.95,-.15,.02,.10*Math.sin(u*.015)),t,.05);
   for(let i=0;i<3;i++)fledge(u=>[w.x-o+1.6+i*1.0+.4*Math.sin(u*.021+i*2),4.3-.5*i+.3*Math.sin(u*.03+i),w.z-3.5-i*.9],t,.50,(i+3)%5,{v:1,ry:-.15,rx:.05,rz:.12*Math.sin(t*.05+i)})},
  snd(t){/* 불이 서서히 꺼진다 */G.tw.lit=.39*(1-ease((t-20)/90));if(t==60||t==160||t==245||t==290||t==345)SND.sfx('chirp');if(t==225)SND.sfx('glint')}},
 // 3 해돋이 : 새 하늘로. 기록이 나온 뒤에도 계속 난다
 {v:.10,d:1e9,home:1,env:()=>[sunAt(DAWN[2],-.02,.044),sunAt(DAWN[2],-.02,.085)],el:620,cap:[[45,'물길은 바다에 닿고 <br>바다는 새 하늘로 이어집니다'],[375,'']],
  init(){tower(-26);G.tw.lit=0;G.tw.x=wideE(-8.5,-15)},cam(t){const q=ease(t/420),r=ease((t-RECT+70)/170);return[[wideE(2.2,3.4)-q*1.2,mix(-4.8,-3.4,q),wideE(13.5,11)],[wideE(-.2,4.6),mix(-1.6,2.6,q)-wideE(9.4,.8)*r,-14],wideE(60,48)*RAD]},
  act(t){const L=u=>[1.2*Math.sin(u*.012),-5.4+.4*Math.sin(u*.02)+Math.min(1.6,u*.004)];flyer(u=>{const p=L(u);return T3(p[0],p[1],0,1.05,0,.03,-.25*Math.cos(u*.012))},t,.12);
   EIGHT.forEach(([x,y,z],i)=>fledge(u=>{const p=L(u-8-i*3);return[p[0]+x+.12*Math.sin(u*.05+i*2),p[1]+y+.18*Math.sin(u*.07+i),z]},t,.66,i%5,{v:1,ry:0,rx:.05,rz:.12*Math.sin(t*.05+i)}));
   for(let i=0;i<34;i++){const r=7+(i*7.3%22),a=i*2.4,n=t+i*37,f=n%150>96?.12:.15+.6*Math.sin(t*.5+i*1.7);bird(Math.cos(a)*r*wideE(.62,1.5)+.8*Math.sin(t*.011+i),.5+Math.sin(a)*r*.30+.6*Math.sin(t*.03+i),-20-(i*5.7%44),1.0,.15*Math.sin(t*.02+i),.25*Math.sin(t*.024+i*2),f)}
   dragonCloud(t)},
  snd(t){if(t==40)SND.sfx('whoosh');if(t<1500&&t%130==70)SND.sfx('chirp');if(t==RECT)SND.sfx('chime')}}];

/* ---------- 흐름 ---------- */
const RECT=CUT; // 마지막 장면에서 기록이 나타나는 때
const cap=s=>{const c=$('cap');if(s){c.innerHTML=s;c.classList.add('on')}else c.classList.remove('on')};
// 이어하기와 회차를 넘어 온 여정의 합
const tally=()=>{const p=G.past||{},o={};for(const k of['t','kills','lost','res'])o[k]=(G[k]||0)+(p[k]||0);return o};
// re : 첫 화면에서 엔딩만 다시 볼 때
function startEnd(re){if(re)newGame();const rec={...tally(),score:G.score,best:!re&&G.score>hi};if(rec.best){hi=G.score;save('hi',hi)}if(!re)save('loop',Math.max(openLoop(),G.loop+1));save('end',1);state='end';drag=null;devOff();for(const k of['warn','toast','msg','boss'])$(k).classList.remove('on','win');msgT=0;$('hud').classList.add('off');$('pb').hidden=true;$('logo').hidden=true;ui.hidden=true;$('end').hidden=false;$('skip').classList.remove('on');cap('');
 G.end={i:0,t:0,re,ask:0,rec,kids:G.kids};SND.play('dawn');endScene(0)}
function endScene(i,t=0){const s=ES[i],e=G.end;Object.assign(G,{stage:3,ph:1,mx:1,gw:0,clear:0,warn:0,intro:0,sp:1,halt:null,tw:null,warp:1e-9,shake:0,slow:0,ru:0,st:0,es:[],eb:[],ms:[],it:[],bolts:[],rings:[],bars:[],ob:[],kids:[],away:[],boss:null});Object.assign(G.p,{x:0,y:F.yc,z:0,vx:0,vy:0,dead:0});G.camx=0;view.k=1;view.c=0;parts=[];waves=[];
 scenery(1);Object.assign(e,{i,t,nx:null,env:s.env()});s.init();cap('')}
function stepEnd(){const e=G.end,s=ES[e.i];if(e.nx)return;const t=++e.t;GFX.flash*=.93;G.warp=Math.max(1e-9,s.v/(.155*F.sk));scenery();stepParts();
 for(const[a,x]of s.cap)if(t==a)cap(x);if(!s.home&&t==s.d-50)cap('');s.snd(t);if(e.ask&&!--e.ask)$('skip').classList.remove('on');if(s.home&&t==RECT)endPanel();if(t>=s.d)e.nx=[e.i+1,0]}
// 장면 넘기기 : 방금 그린 그림을 앞에 덮어 두고, 뒤에서 다음 장면을 차린 다음 천천히 걷어 낸다. 새 풍경을 만드는 동안의 멈칫거림도 가려진다
function endTurn(){const e=G.end;if(!e.nx)return;const f=$('fade'),[i,t]=e.nx;f.width=cv.width;f.height=cv.height;f.getContext('2d').drawImage(cv,0,0);f.hidden=false;f.className='';f.style.opacity=1;endScene(i,t);requestAnimationFrame(()=>requestAnimationFrame(()=>{f.className='melt';f.style.opacity=0}))}
// 두 번 눌러야 건너뛴다 : 마지막 보스를 쏘던 손가락에 엔딩이 지나가 버리지 않게
function endSkip(){const e=G?.end;if(state!='end'||!e||e.done||e.nx)return;if(!e.ask){e.ask=190;$('skip').classList.add('on');return}e.ask=0;$('skip').classList.remove('on');cap('');if(!ES[e.i].home||e.t<RECT-60)e.nx=[ES.length-1,RECT-50]}
const clock=f=>{const s=Math.round(f/60);return s>=60?`${s/60|0}분 ${s%60}초`:`${s}초`};
function endPanel(){const e=G.end,r=e.rec,n=s=>s.toLocaleString();e.done=1;$('end').hidden=true;panel(`<h2>바다의 아침</h2><p class="sub">제비호 3 · ${!e.re&&G.loop?`${G.loop+1}회차 `:''}끝</p>`+(e.re?`<button type="button" class="go" data-a="go">${goN()}</button>`:`<dl>${[[r.best?'점수 · 최고 기록':'점수',n(r.score)],['구한 새끼 제비',r.res+'마리'],['물리친 적',n(r.kills)],['잃은 제비호',r.lost?r.lost+'대':'없음'],['비행 시간',clock(r.t)]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="nx">${G.loop?'바람은 갈수록 거세집니다':'다음 회차에서는 적이 더 빨라지고<br>격추된 적이 반격탄을 쏩니다'}</p><button type="button" class="go" data-a="next">한 바퀴 더 날기</button>`)+'<div class="row"><button type="button" data-a="title">처음 화면</button></div>','fin');shownAt=performance.now()}
function endOff(){$('end').hidden=true;const f=$('fade');f.hidden=true;f.className='';f.width=f.height=2}
function endView(t){const e=G.end,s=ES[e.i],V=blendE(...e.env,ease(t/(s.el||s.d))),[eye,tg,fv]=s.cam(t);for(const n in V)E[n]=V[n];E.ldir=norm3(E.ldir);E.sdir=norm3(E.sdir);E.dark=0;E.land=E.star>.5?4:1;E.night=0;E.grow=0;E.sky=true;E.time=time/60;GFX.camera(eye,tg,fv,F.asp,0);E.shc=[mix(eye[0],tg[0],.5),Math.min(eye[1],-6),mix(eye[2],tg[2],.55)];E.shr=s.v?24:26}
// lag : 화면이 걸음과 걸음 사이를 그릴 때 뒤로 물러나는 몫(0~1)
function paintEnd(lag){const e=G.end,s=ES[e.i];if(e.nx)lag=0;const t=e.t-lag;GFX.clear();endView(t);drawVale(time-lag);s.act(t);drawParts();GFX.waves=[];GFX.chroma=0;GFX.render(E)}
document.getElementById('c').addEventListener('pointerdown',endSkip);
addEventListener('keydown',e=>{if(state!='end'||e.repeat||G?.end?.done||/^(Alt|Control|Meta|F\d|Tab|Shift)/.test(e.key)||e.code=='KeyM')return;e.preventDefault();endSkip()});
