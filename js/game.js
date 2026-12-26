'use strict';
/* 제비호3D 본체 : 화면과 카메라, 풍경, 효과, 한 걸음의 순서, 계기와 창. 무기는 weapons.js, 규칙은 stage.js, 적과 보스는 stageone.js, stagetwo.js, stagethree.js, stagefour.js, 풍경은 valley.js, market.js, marsh.js, coast.js, 탄의 거리 표시는 cue.js, 시험장은 dev.js */
const $=id=>document.getElementById(id),cv=$('c'),ui=$('ui'),TOUCH=matchMedia('(hover:none) and (pointer:coarse)').matches,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=(k,d)=>{try{return localStorage.getItem('jebi3-'+k)??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('jebi3-'+k,v)}catch{}};
const CLOUD=-6,RAD=Math.PI/180;
let state='boot',G=null,time=0,qSet=load('q','auto'),q=qSet=='auto'?(TOUCH?1:2):+qSet,hi=+load('hi',0)||0,view={k:0,c:0};

/* ---------- 화면과 카메라 ---------- */
// 카메라는 제비 뒤 위에서 앞(-z)을 내다본다. 제비는 z=0인 면에서 좌우와 위아래로만 움직이고, 적과 탄은 앞에서 이 면으로 다가온다
// F = 전장 : hw 좌우 반폭, y0/y1 제비가 오갈 수 있는 아래와 위, yc/yh 그 가운데와 반폭, top/bot 앞뒤 끝의 z, L 길이, b 카메라가 물러난 거리, sk 속도 배율, wk 제비가 있는 면에서 화면의 반폭, fx 카메라가 좌우로 따라가는 몫
const F={hw:5.4,y0:-13.2,y1:2.4,yc:-5.4,yh:7.8,top:-46,bot:5,L:51,b:13.5,sk:1.55,f:56*RAD,asp:1,wk:4,fx:.58};
const atY=k=>F.yc+k*F.yh; // 높이의 자리 : -1 맨 아래, 0 가운데, 1 맨 위
function fit(){const w=innerWidth,h=innerHeight,a=w/h;F.asp=a;F.f=(a<1?mix(60,56,clamp((a-.45)/.4,0,1)):52)*RAD;F.b=a<1?13.5:12.5;F.wk=F.b*Math.tan(F.f/2)*a;F.hw=a<1?clamp(F.wk*1.5,5,8.5):9;F.fx=a<1?.58:.35;
  if(G){G.p.x=clamp(G.p.x,-F.hw,F.hw);G.p.y=clamp(G.p.y,F.y0,F.y1)}GFX.resize(w,h,devicePixelRatio||1,q)}
const Z=k=>F.top+k*F.L;
const ENV={
 title:{ldir:norm3([-.52,.66,.46]),lcol:[2.35,2.02,1.52],sdir:norm3([.34,.30,-.89]),scol:[2.0,1.45,.80],hi:[.05,.20,.54],lo:[.24,.46,.66],hor:[.80,.78,.64],fog:.0034,cloud:0},
 play:{ldir:norm3([.46,.80,.30]),lcol:[2.25,2.02,1.62],sdir:norm3([-.30,.44,-.85]),scol:[1.6,1.4,1.0],hi:[.05,.21,.58],lo:[.24,.47,.70],hor:[.62,.76,.80],fog:.0036,cloud:0},
 noon:{ldir:norm3([.40,.84,.34]),lcol:[2.40,2.20,1.84],sdir:norm3([-.30,.50,-.81]),scol:[1.7,1.55,1.2],hi:[.03,.19,.66],lo:[.17,.46,.82],hor:[.50,.72,.90],fog:.0021,cloud:0},
 aft:{ldir:norm3([-.52,.72,.30]),lcol:[2.55,2.12,1.52],sdir:norm3([.36,.38,-.85]),scol:[1.9,1.45,.85],hi:[.05,.19,.56],lo:[.24,.46,.74],hor:[.70,.76,.74],fog:.0023,cloud:0},
 sun1:{ldir:norm3([-.50,.62,.42]),lcol:[2.10,1.30,.66],sdir:norm3([.13,.175,-.98]),scol:[1.25,.50,.13],hi:[.030,.105,.30],lo:[.27,.21,.30],hor:[.80,.315,.095],fog:.0018,flat:.72,cloud:0},
 sun2:{ldir:norm3([-.54,.56,.44]),lcol:[1.95,.98,.58],sdir:norm3([.10,.095,-.99]),scol:[1.30,.36,.10],hi:[.026,.040,.19],lo:[.235,.105,.255],hor:[.76,.195,.070],fog:.0020,flat:.80,cloud:0},
 night:{ldir:norm3([-.42,.70,.56]),lcol:[.78,.98,1.50],sdir:norm3([.12,.215,-.97]),scol:[.95,1.05,1.20],hi:[.008,.020,.085],lo:[.026,.070,.200],hor:[.075,.160,.320],fog:.0019,flat:.9,star:1,cloud:0},
 night2:{ldir:norm3([-.40,.70,.58]),lcol:[.70,.90,1.45],sdir:norm3([-.115,.225,-.97]),scol:[.95,1.05,1.20],hi:[.007,.014,.070],lo:[.024,.052,.170],hor:[.070,.125,.270],fog:.0019,flat:.9,star:1,cloud:0},
 storm:{ldir:norm3([-.36,.70,.60]),lcol:[1.05,.88,1.20],sdir:norm3([-.115,.225,-.97]),scol:[1.0,.72,.80],hi:[.016,.007,.045],lo:[.085,.026,.115],hor:[.185,.070,.165],fog:.0021,flat:.9,star:1,cloud:0}, // 용이 나타났을 때의 하늘. G.st가 1에 가까울수록 이 빛이 된다
 win:{ldir:norm3([-.40,.66,.52]),lcol:[2.5,2.05,1.50],sdir:norm3([.10,.20,-.97]),scol:[2.2,1.5,.7],hi:[.07,.22,.52],lo:[.36,.46,.58],hor:[.92,.76,.54],fog:.0040,cloud:0}};
for(const k in ENV){ENV[k].flat??=0;ENV[k].star??=0} // flat 먼 산을 낮추어 바닷가의 낮은 지평선으로 만드는 정도
const E={sea:SEA,cloudY:CLOUD,isl:[],scroll:0,time:0};
function setView(){const k=ease(view.k),cc=ease(view.c||0),A=ENV.title,[B,D,V0]=ST().env.map(n=>ENV[n]),V=G?.intro?{...(G.ph?D:B),fog:.0040}:V0,mm=ease(G?.mx||0),sm=ease(G?.st||0),s=G&&!CALM?G.shake*.028+(k<1?0:(G.ru||0)*.012):0,j=()=>rnd(s,-s);for(const n in A){const f=Array.isArray(A[n])?mix3:mix;let w=f(B[n],D[n],mm);if(sm)w=f(w,ENV.storm[n],sm);E[n]=f(f(A[n],w,k),V[n],cc)}E.ldir=norm3(E.ldir);E.sdir=norm3(E.sdir);
  // e0 첫 화면 : 제비 뒤 비스듬한 낮은 자리에서 골짜기를 내다본다. e1 싸움. cc 승리 장면
  const p=G?.p,px=p?G.camx:0,cy=p?G.camy:0,t=time/60,h=clamp((cy-F.y0)/(F.y1-F.y0),0,1),
    // 시점은 사용자가 고른 「낮게」 하나다. 낮게 날 때는 앞을 곧게 보고, 높이 오를수록 골짜기를 내려다본다. 언제나 제비보다 위에서 보아 제비가 앞을 가리지 않는다. G.low = 카메라 밑의 나무 꼭대기
    // 여울에서는 시야를 넓히고 그만큼 다가간다. 제비의 크기는 그대로인데 풍경이 빠르게 스친다
    ru=(p&&G.ru||0)*k*(1-cc),fe=F.f+(F.asp<1?.19:.10)*ru,fb=F.b*Math.tan(F.f/2)/Math.tan(fe/2),
    ey=Math.max(cy+mix(4.44,3.626,h)*(F.asp<1?1:.80)*Math.sqrt(fb/F.b),p?G.low:-99),lk=mix(-1,-13,h)*RAD,
    e0=[(F.asp<1?1.9:3.2)+Math.sin(t*.22)*.25,1.7+Math.sin(t*.31)*.14,F.asp<1?9.4:6.6],t0=F.asp<1?[-.70,1.0,-4]:[-1.5,1.25,-4],e1=[px+j(),ey+j(),fb+j()],t1=[px,ey+Math.tan(lk)*40,fb-40];
  let eye=mix3(e0,e1,k),tg=mix3(t0,t1,k),fv=mix(F.asp<1?52*RAD:40*RAD,fe,k);eye[1]+=Math.sin(k*Math.PI)*1.5;
  if(cc){const w=G.intro?.25+.4*(1-G.intro/INTRO):ease((G.clear-CL.cam)/(CL.end-CL.cam)),q=F.asp<1?1.6:1,a=mix(.75,-.55,w);eye=mix3(eye,[p.x+Math.sin(a)*7.6*q+j(),p.y+(2.7-.9*w)*q,p.z+1.5+Math.cos(a)*7.6*q],cc);tg=mix3(tg,[p.x,p.y+.7+.5*q,p.z-2.5],cc);fv=mix(fv,(F.asp<1?60:48)*RAD+(G.warp-1)*.045,cc)}GFX.camera(eye,tg,fv,F.asp,p?-p.vx*.05*k*(1-cc):0);
  E.dark=0;E.land=E.star>.5?4:1;E.night=0;E.grow=0;E.sky=true;E.time=time/60;E.shc=[p?.x||0,-10,(p?.z||0)-mix(16,26,k)];E.shr=mix(36,50,k)}

const scr=()=>state=='title'?.13:.155*F.sk*(G?.sp||1)*(G?.warp||1); // 풍경이 다가오는 빠르기. G.sp = 구간마다 달라지는 배율, G.ru = 여울의 세기 0~1

/* ---------- 효과 ---------- */
let parts=[];
const part=o=>{if(parts.length<1500)parts.push({t:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,ds:0,life:30,r:1,g:1,b:1,a:1,k:0,rot:0,vr:0,st:1,dr:.96,...o})};
// 폭발은 화면을 마주 보는 면에서 퍼진다
function boom(x,y,z,s,col){part({x,y,z,s:s*2.1,ds:-s*.10,life:10,r:3.6,g:2.0,b:.8});part({x,y,z,s:s*1.0,ds:s*.13,life:18,r:1.5,g:.9,b:.45,k:2,pr:.12});part({x,y,z,s:s*4.2,life:14,r:.55,g:.26,b:.10});
  for(let i=0;i<6+s*3;i++){const a=rnd(6.28),v=rnd(.11,.02)*s;part({k:3,x:x+Math.cos(a)*s*.3,y:y+Math.sin(a)*s*.3,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.01,vz:rnd(.09,.02),s:rnd(1.1,.6)*s,ds:.022*s,life:rnd(46,26)|0,r:3.4,g:1.35,b:.42,a:.9,rot:rnd(6),vr:rnd(.04,-.04),hot:1,sd:rnd(30)|0,dr:.93})}
  for(let i=0;i<9+s*7;i++){const a=rnd(6.28),v=rnd(.42,.12)*Math.sqrt(s);part({k:4,x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(.12,-.05),s:rnd(.085,.045),st:rnd(9,4),life:rnd(30,14)|0,r:4,g:2.1,b:.7,dr:.92})}
  if(col)for(let i=0;i<5+s*4;i++){const a=rnd(6.28),v=rnd(.2,.05)*Math.sqrt(s),c=col[i%col.length];part({k:i%4==3?21:20,x,y,z,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v+.03,vz:rnd(.16,.02),s:rnd(1.5,.6)*Math.sqrt(s),life:150,r:c[0],g:c[1],b:c[2],rx:rnd(6),ry:rnd(6),vr:rnd(.25,-.25),dr:.985})}
  if(waves.length<4)waves.push({x,z,y,r:.0,k:Math.min(.05,.016*s),v:.011+.003*s})}
let waves=[];
const spark=(x,y,z,c=[2.4,1.7,.8])=>{part({x,y,z,s:.75,life:5,r:c[0],g:c[1],b:c[2]});for(let i=0;i<3;i++){const a=rnd(6.28);part({k:4,x,y,z,vx:Math.cos(a)*.16,vy:Math.sin(a)*.16,s:.05,st:5,life:9,r:c[0],g:c[1],b:c[2],dr:.88})}};
function stepParts(){for(const p of parts){p.t++;p.x+=p.vx;p.y+=p.vy;p.z+=p.vz;p.vx*=p.dr;p.vz*=p.dr;if(p.k<20)p.vy*=p.dr;p.s+=p.ds;p.rot+=p.vr;if(p.k>=20){p.vy-=.0065;p.rx+=p.vr;p.ry+=p.vr*.7;if(p.y<SEA+.6)p.dead=1}if(p.t>=p.life)p.dead=1}
  parts=parts.filter(p=>!p.dead&&p.s>0);for(const w of waves)w.r+=w.v;waves=waves.filter(w=>w.r<.42)}

function drawParts(){for(const p of parts){const k=p.t/p.life;if(p.k>=20){GFX.put(p.k==20?SHARD:STICK,M4.trs(p.x,p.y,p.z,p.s,p.ry,p.rx,p.rot),0,p.t<16?.5*(1-p.t/16):0,p.r,p.g,p.b);continue}
    if(p.k==3){const h=p.hot?Math.max(0,1-k*2.1):0,c=.16;GFX.sp(0,p.x,p.y,p.z,p.s,mix(c,p.r,h*h),mix(c*1.02,p.g,h*h),mix(c*1.25,p.b,h*h),p.a*(1-k*k),3,p.rot,1,p.sd+Math.min(.98,k));continue}
    const f=1-k;let a=p.rot;if(p.k==4){const u=GFX.project(p.x,p.y,p.z),v=GFX.project(p.x+p.vx,p.y+p.vy,p.z+p.vz);a=Math.atan2(v[1]-u[1],(v[0]-u[0])*F.asp)}GFX.sp(1,p.x,p.y,p.z,p.s,p.r*f,p.g*f,p.b*f,p.a,p.k,a,p.st,p.pr||0)}}

/* ---------- 한 걸음 ---------- */
function newGame(stage=0,ph=0,loop=0){G={stage,ph,loop,gw:0,intro:0,t:0,wt:0,wi:0,ei:0,sp:1,ru:0,score:0,ships:4,ext:20000,kills:0,bn:0,shake:0,slow:0,warn:0,clear:0,warp:1,mx:ph,es:[],eb:[],ms:[],bolts:[],rings:[],it:[],bars:[],ob:[],kids:[],away:[],res:0,camx:0,camy:0,low:-99,lk:null,cp:null,sub:{id:0,lv:1,am:0},p:{x:0,y:0,z:0,vx:0,vy:0,low:-99,bank:0,pit:0,cd:0,sc:0,inv:150,sh:0,dead:0,pow:Math.min(6,(loop?4:1)+stage*2),pn:0,tr:[[],[],[],[]],mo:[]},boss:null};view.c=0;state='play';$('warn').className='';const s=SND.SONG[ST().songs[ph*2]];if(SND.now!=s)SND.play(ST().songs[ph*2]);SND.sfx('go');hud(1);if(stage)openStage(stage,ph)}
function die(){const p=G.p;if(p.inv||p.dead||G.clear)return;p.dead=95;G.ships--;G.lost=(G.lost||0)+1;boom(p.x,p.y,p.z,1.7,[[.15,.4,.95],[.2,.8,.8],[.95,.9,.8]]);SND.sfx('big');G.shake=18;G.slow=26;GFX.flash=.35;p.pow=Math.max(1,p.pow-1);G.sub={id:0,lv:1,am:0};scatter(p);p.tr=[[],[],[],[]];hud()}
// 여울의 바람줄기와 물보라. u 세기
function rush(u){if(u<.15||view.k<1)return;const p=G.p;{const a=rnd(6.28),r=rnd(13,5);part({k:4,x:p.x+Math.cos(a)*r,y:p.y+3+Math.sin(a)*r*.8,z:-52,vz:2.1,s:.065,st:30,life:30,r:1.0*u,g:1.1*u,b:1.2*u,dr:1})}
  if(G.t%2==0){const z=rnd(-34,-80);part({k:3,x:riverX(z)+rnd(3.4,-3.4),y:SEA+.75,z,vz:scr(),vy:.006,s:rnd(1.3,.6),ds:.012,life:Math.min(70,(6-z)/scr())|0,r:.70,g:.78,b:.80,a:.42*u,rot:rnd(6),sd:rnd(30)|0,dr:1})}}
const keys={};let drag=null,hudLater=0;
function step(){mark();time++;if(state=='title'){scenery();stepParts();return}if(state=='end'){stepEnd();return}if(state!='play'&&state!='over')return;const p=G.p;
  if(view.k<1)view.k=Math.min(1,view.k+1/115);if(G.slow>0){G.slow--;if(G.slow%3)return}G.t++;rush(stepSpeed());scenery();stepParts();if(G.shake>0)G.shake-=.6;GFX.flash*=.86;if(G.ph&&G.mx<1)G.mx=Math.min(1,G.mx+1/300);
  if(G.dev&&state=='play')devStep();
  // 기체
  if(!p.rd){p.rd=1;if(view.k>=1)p.y=G.camy=F.yc}
  if(view.k<1){p.x=0;p.y=F.yc*ease(view.k);p.inv=100}
  else if(G.intro){stepIntro();p.x=0;p.vx=Math.sin(G.intro*.035)*.03;p.y=F.yc}
  else if(p.dead){if(!--p.dead){if(G.ships<=0){over(0);p.dead=1e9}else{p.x=0;p.y=F.yc;p.z=8;p.inv=170;p.enter=40;if(G.boss&&!G.boss.dying&&p.pow<5&&!G.dev){const x=rnd(4,-4);for(let i=-1;i<2;i++)item(x+i*1.35,F.yc+i*1.2,-24,0);toast('보급이 내려옵니다')}}}}
  else if(G.clear){const ox=p.x,k=G.clear>CL.song?.03:.008;p.x+=(0-p.x)*k;p.y+=(0-p.y)*k;p.z+=(-1-p.z)*k;p.vx+=((p.x-ox)-p.vx)*.2;p.vy*=.9}
  else{let dx=(keys.R|0)-(keys.L|0),dy=(keys.U|0)-(keys.D|0),f=keys.F|0,x=keys.X?2:0;for(const g of navigator.getGamepads?.()||[]){if(!g)continue;if(Math.abs(g.axes[0])>.25)dx=g.axes[0];if(Math.abs(g.axes[1])>.25)dy=-g.axes[1];const b=i=>g.buttons[i]?.pressed;if(b(14))dx=-1;if(b(15))dx=1;if(b(12))dy=1;if(b(13))dy=-1;if(b(0))f=1;if(b(1)||b(2))x=2}
    if(drag||(G.dev&&DV.auto)){f=1;x=x||1} // 손가락(또는 누른 마우스)으로 움직이는 동안에는 두 무기를 함께 쏜다
    p.f=f;if(f||x)G.shot=1;else if(!G.shot&&!G.dev&&G.t<900&&msgT)msgT=Math.max(msgT,30); // 처음 쏠 때까지 조작 안내를 남겨 둔다
    const m=dx&&dy?.72:1,ox=p.x,oy=p.y,sp=.235;p.z=p.enter?mix(p.z,0,.09):0;if(p.enter)p.enter--;p.x=clamp(p.x+dx*sp*m+(p.mx||0),-F.hw,F.hw);p.y=clamp(p.y+dy*sp*m+(p.my||0),Math.max(F.y0,p.low),F.y1);p.mx=p.my=0;
    p.vx+=((p.x-ox)-p.vx)*.25;p.vy+=((p.y-oy)-p.vy)*.25;if(p.inv)p.inv--;fire(p,f);fireSub(p,x)}
  // 물가의 숲과 폭포 바위 위에서는 저절로 떠오른다. 카메라도 나무에 들어가지 않는다
  if(view.k>=1){const g=Math.max(groundY(p.x,1),groundY(p.x,-3*G.sp),groundY(p.x,-7*G.sp))+1.5,c=Math.max(groundY(G.camx,F.b),groundY(G.camx,F.b-5))+1.6;p.low+=(g-p.low)*(p.low<-50?1:g>p.low?.12:.05);G.low+=(c-G.low)*(G.low<-50?1:g>G.low?.10:.04)}
  // 카메라에서 제비 너머로 겹쳐 보이는 적과 탄이 있는가
  {const E=GFX.eye,c=o=>{if(o.z>-4)return 0;const k=E[2]/(E[2]-o.z);return Math.abs(E[0]+(o.x-E[0])*k-p.x)<1.5&&Math.abs(E[1]+(o.y-E[1])*k-p.y)<.75},v=E&&(G.eb.some(c)||G.es.some(e=>!e.off&&c(e)))?1:0;p.veil=(p.veil||0)+(v-(p.veil||0))*.14}
  if(view.k>=1&&p.y<-11.7&&groundY(p.x,0)<SEA+.75){if(G.t%2==0)for(const q of[-1,1])part({k:3,x:p.x+q*rnd(1.1,.5),y:SEA+1,z:p.z+rnd(.8,.2),vx:q*rnd(.07,.03),vy:rnd(.13,.05),vz:scr()*.9,s:rnd(.55,.3),ds:.022,life:rnd(26,16)|0,r:.75,g:.84,b:.88,a:.55,rot:rnd(6),sd:rnd(30)|0,dr:.97});if(G.t%3==0)part({k:4,x:p.x+rnd(.9,-.9),y:SEA+1,z:p.z+.4,vx:rnd(.10,-.10),vy:rnd(.24,.10),vz:scr()*.8,s:.05,st:5,life:20,r:.8,g:.95,b:1.05,dr:.97});if(!p.sk)SND.sfx('splash');p.sk=1}else p.sk=0
  if(p.sh)p.sh--;if(p.morph)p.morph--;p.bank+=(clamp(p.vx*3.6,-.85,.85)-p.bank)*.16;p.pit+=(clamp(p.vy*1.7,-.42,.42)-p.pit)*.14;G.camx+=((view.k<1?0:p.x)*F.fx-G.camx)*.14;G.camy+=(p.y-G.camy)*(view.k<1?1:.13);G.camy=clamp(G.camy,p.y-3.2,p.y+1.6);
  if(!p.dead){const M=shipM();shipMesh().tips.forEach((t,i)=>{const a=p.tr[i];for(const o of a)o[2]+=.17*F.sk*(1+(G.warp-1)*.25+(G.sp-1)*.6);a.unshift(xf(M,t));if(a.length>(i<2?16:22))a.pop()})}else p.tr.forEach(a=>a.length=0);
  if(state=='play'){if(G.clear)stepClear(p);else stepStage()}stepFoes(p);stepBars(p);stepObst(p);ST().tick?.();stepKids(p);stepWeapons(p);
  for(const b of G.eb){b.t++;moveBullet(b,p);if(b.z>2.5||b.y<SEA)b.dead=1;if(!b.dead&&!p.dead&&Math.abs(b.z-p.z)<.45&&Math.hypot(b.x-p.x,b.y-p.y)<(p.sh>0?1.5:HITR)){if(p.sh>0)wipe(b);else if(!p.inv){b.dead=1;die()}}}
  // 힘은 제비가 있는 면으로 흘러오고, 가까우면 끌려온다. 보조무기는 와서 머문다(weapons.js의 stepSub). st = 다리 밑처럼 제자리에 놓인 것
  for(const o of G.it){if(o.w){stepSub(o,p);continue}o.t++;const n=o.z>-13;o.z+=o.st?scr():n?.13:.24;if(o.z>2.5)o.dead=1;if(p.dead)continue;const d=Math.hypot(o.x-p.x,o.y-p.y),k=!n?(o.st?0:.010):d<4.2?.085:o.st?0:.022;o.x+=(p.x-o.x)*k;o.y+=(p.y-o.y)*k;
    if(Math.abs(o.z-p.z)<1.2&&d<2){o.dead=1;SND.sfx('item');G.score+=500;part({x:o.x,y:o.y,z:o.z,s:.8,ds:.16,life:24,k:2,r:2.4,g:2,b:1,pr:.12});if(!G.clear)takeP()}}
  if(G.score>=G.ext&&!G.dev){G.ext+=50000;G.ships++;toast('제비호 한 대 추가');SND.sfx('life');hud()}
  if(hudLater){hudLater=0;hud()}for(const k of['es','eb','ms','bolts','rings','it','bars','ob'])G[k]=G[k].filter(o=>!o.dead)}

/* ---------- 그리기 ---------- */
const xf=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
const shipM=()=>{if(!G||state=='title'){const t=time/60;return M4.trs(0,Math.sin(t*1.1)*.09,0,1,0,Math.sin(t*.9)*.03,Math.sin(t*.7)*.09)}const p=G.p,k=1-view.k;return M4.trs(p.x,p.y,p.z,mix(1,.9,ease(view.k)),-p.bank*.22,p.pit+k*.1,-p.bank+Math.sin(ease(view.k)*Math.PI)*-.35)};
const FIVE=[[.25,.75,1.5],[1.5,.32,.28],[1.5,1.1,.3],[1.25,1.2,1.05]]; // 청 적 황 백 : 1편 타이틀의 다섯 색 바람
function drawShip(){const M=shipM(),p=G?.p,t=time,play=p&&view.k>=1&&state!='title',blink=play&&p.inv&&!p.sh&&(p.inv>>2&1)&&!G.clear,S=shipMesh(),fi=formId(),mx=fi>=0,c=mx?WG[fi]:null;GFX.put(S,M,blink?.22:p?.morph?p.morph/40*.8:0,mx?.12:.4);
  S.jets.forEach((j,i)=>{const a=xf(M,j),l=(i<2?1.15:.8)*(mx?1.25:1)*(1+.18*Math.sin(t*1.7+i*2)+(p?clamp(p.vy*2,-.3,.6)+(G.warp-1)*.12+(G.ru||0)*.7:0)),b=xf(M,[j[0],j[1],j[2]+l]),J=mx?mix3([.55,1.2,2.3],mul(c,1.2),.55):[.55,1.2,2.3];GFX.ribbon([a,mix3(a,b,.3),mix3(a,b,.65),b],k=>(i<2?.085:.095)*(1-k*.75),k=>[J[0]*(1-k)+.06,J[1]*(1-k)+.12,J[2]*(1-k*.85),-1]);GFX.sp(1,a[0],a[1],a[2]+.05,.18,.45,1.1,1.9,.6,0)});
  if(S.hubs)S.hubs.forEach((h,i)=>{const a=xf(M,h);GFX.put(PINW,M4.trs(a[0],a[1],a[2],.52,t*(i?-.4:.4),.1,-p.bank),0,.25)});
  if(mx&&!G.clear){const w=.8+.2*Math.sin(t*.12);GFX.sp(1,p.x,p.y-.2,p.z,2.5,c[0]*.16*w,c[1]*.16*w,c[2]*.16*w,1,0);if(t%4==0&&play&&state=='play')part({k:t%8?0:4,x:p.x+rnd(1.3,-1.3),y:p.y,z:p.z+rnd(1.2,.3),vz:.09,vx:rnd(.02,-.02),s:t%8?.13:.04,st:6,life:26,r:c[0]*1.5,g:c[1]*1.5,b:c[2]*1.5,dr:1})}
  if(play&&p.inv&&!G.clear&&!(G.dev&&DV.god&&p.inv<4)){const k=Math.min(1,p.inv/40),f=p.sh&&p.inv<50?.55+.45*Math.sin(t*.55):1;if(p.sh){GFX.sp(1,p.x,p.y+.2,p.z,2.0+.05*Math.sin(t*.2),.55*k*f,1.2*k*f,1.9*k*f,1,7);GFX.sp(1,p.x,p.y+.1,p.z,1.8,.05,.14,.24,k*f,0)}else GFX.sp(1,p.x,p.y+.1,p.z,1.75+.06*Math.sin(t*.2),.35*k,1.1*k,1.6*k,1,2,0,1,.09)}}
const titleTr=()=>SHIP.tips.map((q,i)=>{const M=shipM(),n=24,a=xf(M,q);return[...Array(n)].map((_,k)=>[a[0]+Math.sin(time*.035-k*.22+i)*k*k*.0022*(i&1?-1:1),a[1]+Math.sin(time*.03-k*.2+i*1.7)*k*k*.0016+k*k*.0016,a[2]+k*.42])});
// 화면 주사율이 60Hz가 아니어도 매끄럽도록, 그릴 때만 앞뒤 두 걸음 사이의 위치를 쓴다
const moving=()=>[...lands,...farm,...parts,...(G?[G.p,...G.es,...(G.boss?.u||[]),...G.kids,...G.away,...G.eb,...G.ms,...G.it,...G.bars,...G.ob]:[])];
const mark=()=>{for(const o of moving()){o.ox=o.x;o.oy=o.y;o.oz=o.z}E.os=E.scroll;view.oc=view.c;if(G){G.oc=G.camx;G.od=G.camy;G.ok=G.low;G.p.ob=G.p.bank}view.o=view.k};
function draw(a=1){const L=[];let sc=E.scroll,cx=G?.camx,cz=G?.camy,dp=G?.low,vk=view.k,vc=view.c,bk=G?.p.bank;if(a<1){for(const o of moving())if(o.oz!=null&&Math.abs(o.z-o.oz)+Math.abs(o.x-o.ox)+Math.abs(o.y-o.oy)<4){L.push(o,o.x,o.y,o.z);o.x=mix(o.ox,o.x,a);o.y=mix(o.oy,o.y,a);o.z=mix(o.oz,o.z,a)}E.scroll=mix(E.os??sc,sc,a);view.k=mix(view.o??vk,vk,a);if(Math.abs(vc-(view.oc??vc))<.1)view.c=mix(view.oc??vc,vc,a);if(G){G.camx=mix(G.oc??cx,cx,a);G.camy=mix(G.od??cz,cz,a);G.low=mix(G.ok??dp,dp,a);G.p.bank=mix(G.p.ob??bk,bk,a)}}
  paint(time-1+a,1-a);for(let i=0;i<L.length;i+=4){const o=L[i];o.x=L[i+1];o.y=L[i+2];o.z=L[i+3]}E.scroll=sc;view.k=vk;view.c=vc;if(G){G.camx=cx;G.camy=cz;G.low=dp;G.p.bank=bk}if(G?.end)endTurn()}
function paint(t,lag){if(G?.end){paintEnd(lag);return}GFX.clear();setView();drawVale(t);
  if(!G||state=='title'){titleTr().forEach((P,i)=>GFX.ribbon(P,k=>.02+.035*Math.sin(k*3.14),k=>[...FIVE[i].map(v=>v*.62*(1-k)**1.1),-1]))}
  // 제비가 앞쪽의 적이나 탄을 가리면 몸이 비친다
  if(!G||!G.p.dead){GFX.al=G&&view.k>=1&&!G.clear?1-.36*(G.p.veil||0):1;drawShip();GFX.al=1}
  if(G&&state!='title'){const p=G.p;if(!p.dead){const M=shipM();const S=shipMesh(),fi=formId(),mx=fi>=0;p.tr.forEach((P,i)=>{const c=mx?mix3(FIVE[i],WG[fi],.6):FIVE[i];GFX.ribbon([xf(M,S.tips[i]),...P.slice(1).map(q=>[q[0],q[1],q[2]-lag*.17*F.sk])],k=>(i<2?.055:.045)*(mx?1.5:1)*(1-k*.5),k=>[...c.map(v=>v*.75*(1-k)**1.5),-1])})}
    drawFoes(t);
    for(const o of G.it){const i=o.w?o.id:-1,c=o.w?mul(WG[o.id],.5):[.9,.6,.15],near=o.w?(o.q>SWAP-14?1-(o.q-SWAP+14)/14*.3:o.q<8?.7+o.q/8*.3:1)*(o.out?Math.max(.05,1-o.out/50):1):1;GFX.put(COIN[i+1],M4.trs(o.x,o.y,o.z,(o.w?1.32:1.2)*near,Math.sin(o.t*.06)*.35,1.2+.12*Math.sin(o.t*.05),0),0,.25);GFX.sp(1,o.x,o.y,o.z,2.0,...c,.55+.2*Math.sin(o.t*.12),0);if(o.h&&!o.out)drawSub(o,t)}
    drawWeapons(t);drawBars(t);drawAim(t);
    drawBullets(t)}
  drawParts();GFX.waves=waves.map(w=>{const s=GFX.project(w.x,w.y,w.z);const g=clamp(17/Math.max(6,GFX.eye[2]-w.z),.2,1.6);return[s[0],s[1],w.r*g,w.k*g*(1-w.r/.42)]});GFX.chroma=G&&!CALM?clamp(G.shake*.00022+(G.warp-1)*.0006+(G.ru||0)*.0007,0,.004):0;GFX.render(E)}
/* ---------- 계기와 창 ---------- */
const BIRD='<svg viewBox="0 0 38 30" aria-hidden="true"><path d="M19 0l3 9 16 9-13-1-4 3 5 10-7-7-7 7 5-10-4-3-13 1 16-9z"/></svg>';let msgT=0;
const pips=(n,c)=>`<i class="pip" style="--c:${c}">${'<u class="f"></u>'.repeat(n)}${'<u></u>'.repeat(6-n)}</i>`,hudArm=()=>{const p=G.p,S=G.sub;const n=Math.max(0,G.ships-(p.dead?0:1));$('ships').innerHTML=(n>7?BIRD+`<b>×${n}</b>`:BIRD.repeat(n))+(G.loop?`<b>${G.loop+1}회차</b>`:'');$('arm').innerHTML=`<div>주포${pips(p.pow,'#ffc648')}${p.pow<6?`<em>${p.pn}/${PUP}</em>`:''}</div><div>${WN[S.id]}${pips(S.lv,WC[S.id])}${S.id?`<em${S.am<10?' class="low"':''}>${Math.ceil(S.am)}</em>`:''}</div>`};
let toT=0;const toast=s=>{$('toast').textContent=s;$('toast').classList.add('on');toT=110};
function hud(first){$('hud').classList.remove('off');$('pb').hidden=false;hudArm();if(first){ui.hidden=true;$('logo').hidden=true;say(ST().name,G.loop?`${G.loop+1}회차 · 바람이 더 거세집니다`:TOUCH?'누른 채 끌면 위아래와 좌우로 날며 공격합니다':'방향키로 위아래와 좌우 · Z 주포 · X 보조무기',230)}}
const say=(a,b,n)=>{$('msg').innerHTML=a+(b?`<small>${b}</small>`:'');$('msg').classList.add('on');msgT=n};
const QN=['낮음','보통','높음'],qName=()=>'화질: '+(qSet=='auto'?`자동(${QN[q]})`:QN[q]),vName=()=>'소리: '+(SND.vol()?'켬':'끔');
const opts=(x='')=>`<div class="row"><button type="button" data-a="q">${qName()}</button><button type="button" data-a="v">${vName()}</button>${x}</div>`;
let shownAt=-1e3;function panel(h,cls=''){if(state=='over')shownAt=performance.now();ui.className=cls;ui.innerHTML=h;ui.hidden=false;$('msg').style.visibility=state=='pause'?'hidden':'';if(state!='pause'){msgT=0;$('msg').classList.remove('on')}ui.querySelector('.go')?.focus({preventScroll:true})}
/* 회차 : 엔딩을 보면 다음 회차가 열린다. 첫 화면에서 고를 수도 있다. 2회차부터 적이 더 빠르고, 격추된 적이 반격탄을 쏜다(stage.js의 LOOP) */
const openLoop=()=>Math.min(99,Math.max(+load('loop',0)||0,load('end')?1:0));let RD=0;
const goN=()=>RD?`${RD+1}회차 출격`:'출격',rdN=()=>`회차: ${RD+1}`;
// 엔딩에서 다음 회차로. 점수와 남은 제비호, 무기, 곁의 새끼 제비를 그대로 데리고 간다
function nextLoop(){const o=G,{rec:r,kids}=o.end;endOff();view.k=0;view.c=0;newGame(0,0,o.loop+1);Object.assign(G,{score:o.score,ships:o.ships,ext:o.ext,sub:o.sub,past:r,kids});for(const k of kids){k.x=0;k.y=F.yc;k.z=3}G.p.pow=o.p.pow;G.p.pn=o.p.pn;scenery(1);hud(1)}
function title(){state='title';devOff();endOff();$('warn').className='';$('toast').classList.remove('on');view.c=0;G=null;parts=[];waves=[];view.k=0;GFX.flash=0;scenery(1);$('hud').classList.add('off');$('pb').hidden=true;$('logo').hidden=false;$('boss').classList.remove('on');SND.play('title');panel(`<p class="sub">물길을 따라, 바다까지</p><button type="button" class="go" data-a="go">${goN()}</button>${opts((openLoop()?`<button type="button" data-a="rd">${rdN()}</button>`:'')+(load('end')||DEV?'<button type="button" data-a="end">엔딩 보기</button>':'')+(DEV?`<button type="button" data-a="dev">개발자 모드${TOUCH?'':' (F2)'}</button><button type="button" data-a="two">2스테이지부터</button><button type="button" data-a="three">3스테이지부터</button><button type="button" data-a="four">4스테이지부터</button><button type="button" data-a="last">마지막 보스부터</button>`:''))}`,'title')}
function pause(){if(state!='play')return;state='pause';drag=null;SND.suspend();panel(`<h2>잠시 멈춤</h2><button type="button" class="go" data-a="resume">계속하기</button>${TOUCH?'':'<p>이동 방향키 / WASD<br>주포 Z / 스페이스 · 보조무기 X / Shift<br>멈춤 P · 소리 M</p>'}${opts()}<div class="row"><button type="button" data-a="title">처음 화면</button></div>`)}
function over(win){state='over';drag=null;devOff();$('warn').className='';$('toast').classList.remove('on');$('score').textContent=G.score.toLocaleString();$('boss').classList.remove('on');hudArm();if(G.score>hi){hi=G.score;save('hi',hi)}$('pb').hidden=true;if(!win||G.dev)SND.play('title');panel(`<h2>${win?`${ST().ob} 지켜 냈습니다`:'제비호가 떨어졌습니다'}</h2><p class="sub">점수 ${G.score.toLocaleString()} · 최고 ${hi.toLocaleString()}</p>${!win&&G.cp?`<button type="button" class="go" data-a="cont">${G.cp[3]}부터 이어하기</button><p>점수는 0부터 다시 셉니다</p><div class="row"><button type="button" data-a="go">처음부터</button>`:'<button type="button" class="go" data-a="go">다시 출격</button><div class="row">'}<button type="button" data-a="title">처음 화면</button></div>`)}
const act={go(){SND.init();const o=state!='title',l=state=='over'?G.loop:RD;endOff();view.k=0;view.c=0;newGame(0,0,l);if(o)scenery(1)},
  next(){SND.init();nextLoop()},rd(b){RD=(RD+1)%(openLoop()+1);b.textContent=rdN();ui.querySelector('.go').textContent=goN()},end(){SND.init();startEnd(1)},
  two(){SND.init();newGame(1)},three(){SND.init();newGame(2)},four(){SND.init();newGame(3)},last(){SND.init();newGame(3,1);G.wt=(ST().len[1]-2)*60;G.wi=99;G.ei=99}, // 시험용 : 2, 3, 4스테이지부터, 이무기부터
  // 지나온 곳(G.cp)부터 다시. 새끼 제비는 격추될 때 모두 흩어졌으므로 없이 시작한다
  cont(){SND.init();const c=G.cp,l=G.loop,r=tally();view.k=0;view.c=0;newGame(c[0],c[1],l);G.cp=c;G.past=r;G.p.pow=Math.min(6,3+c[0]+(l?1:0));G.wt=c[2]*60;const w=ST().w[c[1]];while(G.wi<w.length&&w[G.wi][0]<c[2])G.wi++;if(!c[0])scenery(1);hud()},dev:()=>startDev(),resume(){SND.init();state='play';ui.hidden=true;$('msg').style.visibility='';last=0},title,q(b){const o=['auto','0','1','2'];qSet=o[(o.indexOf(String(qSet))+1)%4];save('q',qSet);q=qSet=='auto'?(TOUCH?1:2):+qSet;slowN=0;fit();b.textContent=qName()},v(b){SND.vol(SND.vol()?0:1);save('vol',SND.vol());b.textContent=vName()}};
ui.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&performance.now()-shownAt>350){SND.init();act[b.dataset.a](b)}});
$('pb').addEventListener('click',()=>{$('pb').blur();pause()});
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyZ:'F',Space:'F',KeyX:'X',ShiftLeft:'X',ShiftRight:'X'}; // 1편과 같은 키
addEventListener('keydown',e=>{if(MAP[e.code]&&state=='play'){keys[MAP[e.code]]=1;e.preventDefault()}if(e.repeat){if(e.code=='Space')e.preventDefault();return}if(e.code=='F2'&&DEV&&state=='title'){e.preventDefault();startDev();return}if(state=='play')devKey(e.code);if((e.code=='KeyP'||e.code=='Escape')){if(state=='play')pause();else if(state=='pause')act.resume()}if(e.code=='KeyM'){SND.vol(SND.vol()?0:1);save('vol',SND.vol())}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(!k)return;if(keys[k]&&state!='play')e.preventDefault();keys[k]=0}); // 쏘던 스페이스를 떼는 동작에 창의 단추가 눌리지 않게
cv.addEventListener('pointerdown',e=>{if(drag||state!='play'||e.button>0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!=drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(state!='play'||G.p.dead||view.k<1)return;G.p.mx=(G.p.mx||0)+dx*F.wk*2/innerWidth*(F.asp<1?1.9:1.35);G.p.my=(G.p.my||0)-dy*(F.asp<1?32:23)/innerHeight});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(drag&&e.pointerId==drag.id)drag=null});
for(const n of['gesturestart','contextmenu'])document.addEventListener(n,e=>e.preventDefault());
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();SND.suspend()}else if((state=='title'||state=='end')&&SND.ac)SND.init()});addEventListener('resize',()=>GFX.gl&&fit());
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='lost'});cv.addEventListener('webglcontextrestored',()=>location.reload());

// 제목 그림이 다 오면 날개가 펼쳐지고 글자가 내려앉는다 (움직임은 index.html의 #logo)
{const im=new Image,on=()=>$('logo').classList.add('on');im.onload=()=>im.decode().then(on,on);im.src='logo.webp'}

/* ---------- 돌리기 ---------- */
let last=0,acc=0,fN=0,fT=0,slowN=0,fpsV=0;
function loop(now){requestAnimationFrame(loop);if(state=='lost'||state=='hold')return;if(!last)last=now;let dt=now-last;last=now;if(dt>250)dt=16.7;fN++;fT+=dt;
  if(fT>=1000){fpsV=fN*1000/fT;if((state=='play'||state=='title'||state=='end')&&!document.hidden){if(FPS)$('fps').textContent=`${Math.round(fpsV)}fps · ${QN[q]} · ${GFX.W}×${GFX.H}`;if(qSet=='auto'&&q>0){slowN=fpsV<50?slowN+1:0;if(slowN>=3){slowN=0;q--;fit()}}}fN=fT=0}
  acc=Math.min(acc+dt,70);const lock=Math.abs(dt-16.7)<1.6;if(lock)acc=Math.max(acc,16.67);let n=0;while(acc>=16.66&&n<4){step();acc-=16.667;n++}
  if(state=='play'){$('score').textContent=G.score.toLocaleString();const b=G.boss;$('boss').classList.toggle('on',!!b);if(b){$('boss').firstChild.textContent=b.d.nm;$('boss').querySelector('b').style.transform=`scaleX(${Math.max(0,b.hp/b.max)})`}if(msgT>0&&!--msgT)$('msg').classList.remove('on');if(toT>0&&!--toT)$('toast').classList.remove('on')}
  if(state!='pause'){draw(lock?1:clamp(acc/16.667,0,1));tagSub()}SND.pump()}
const FPS=DEV||/[?&]fps\b/.test(location.search); // 공개판에서는 주소 끝에 ?fps 를 붙일 때만 속도를 보여 준다
function boot(){if(!GFX.init(cv,ATLAS)){panel('<h2>3D 그래픽을 켤 수 없습니다</h2><p>브라우저를 최신 버전으로 바꾸거나, 다른 브라우저에서 열어 주세요.</p>');return}SND.vol(+load('vol',1));fit();title();requestAnimationFrame(loop)}
setTimeout(boot,30);
if(location.protocol=='https:'&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
