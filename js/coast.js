'use strict';
/* 등대 바다 : 물길이 끝나고 밤바다가 열린다. 달빛 아래 방파제와 갯바위, 바닷가 마을의 불빛
   조각 : 0 항구 어귀(방파제와 빨간·하얀 등대, 바닷가 마을), 1 갯바위와 촛대바위, 2 굴 양식장 부표와 오징어잡이 배, 3 등대 곶, 4 넓은 바다(보스) */
const COAST=(()=>{const V=VALE,TL=80,GY=.25,L={TL,GY,N:5,bare:1,tiles:[],prog:'coast',man:V.man,heron:V.heron,fly:V.fly,rocks:[[],[],[],[],[]],K:t=>t},TAU=6.28318,H=V.H,Y0=SEA+GY;
  // 바위 [x, 자리, 반지름, 높이, 소나무 수]
  const ROCK=[[[-24,72,2.2,1.6,0],[27,6,2.6,2.2,0]],[[-17,20,3.6,7.5,2],[-22,26,4.6,11,3],[-14.5,29,1.6,2.0,0],[17,48,3.2,6.0,1],[24,53,5.2,13,4],[14.6,56,1.5,1.6,0],[-30,62,6.5,9,4],[36,16,7,12,5],[21,14,1.8,2.6,0],[-44,40,8,15,5]],[[34,60,6,8,3],[-38,14,7,10,4],[-34,22,3,4,1]],[[-20,16,2.6,3.4,0],[-25,20,4.0,7,2],[-34,58,6,9,3],[14.0,16,1.8,2.2,0],[15.2,64,2.4,3.4,0]],[[-46,30,7,9,4],[50,54,8,12,5]]],
    // 뭍 [가운데 x, 자리, 가로 반지름, 세로 반지름, 높이]
    LAND=[[[-66,40,33,35,13],[74,44,28,26,9]],[],[],[[47,40,31,30,15]],[]],
    ld=(l,x,z)=>{const e=Math.hypot((x-l[0])/l[2],(z-l[1])/l[3]);return(1-e)*Math.min(l[2],l[3])+1.1*Math.sin(x*.34+z*.21)+.8*Math.sin(z*.52-x*.17)},
    river=()=>0,half=()=>22,slope=()=>0,BW=15.6, // 방파제의 x
    bwd=(t,x,z)=>t?-99:Math.min(1.7-Math.abs(Math.abs(x)-BW),z-8,70-z),
    land=(t,x,z)=>Math.max(-99,...LAND[t].map(l=>ld(l,x,z))),
    dist=(t,x,z)=>{let d=Math.max(land(t,x,z),bwd(t,x,z)-.6);for(const[a,b,r]of ROCK[t])d=Math.max(d,r*1.04-Math.hypot(x-a,z-b));return d},
    high=(t,x,z)=>{let h=0;for(const l of LAND[t]){const d=ld(l,x,z);if(d>0){const c=t==3?1:0;h=Math.max(h,(c?8.2*ease(d/2.6):1.6*ease(d/1.4))+(l[4]-(c?8.2:1.6))*ease((d-(c?6:9))/22)+(c?.5:1.1)*Math.sin(x*.21+1)*Math.sin(z*.17)*ease((d-3)/5))}}return h};
  Object.assign(L,{river,half,slope,dist,bank:(t,z,s,d)=>s*(22+d),path:()=>-60,high,dens:()=>0,top:(t,x,s)=>{let h=high(t,x,s);for(const[a,b,r,q]of ROCK[t])if(Math.hypot(x-a,s-b)<r*1.1)h=Math.max(h,q+1);if(bwd(t,x,s)>-1.6)h=Math.max(h,3.2);return h}});
  let sd=4177;const sr=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+(a-b)*sd/2147483647};
  L.finish=()=>{if(L.tiles.length)return;const X=[-250,-170,-125,-105];for(let x=-96;x<96.1;x+=Math.abs(x)<12?4.0:2.4)X.push(x);X.push(105,125,170,250);const n=34;for(let t=0;t<L.N;t++){const v=[],at=(x,z)=>{const e=.25,y=high(t,x,z),d=dist(t,x,z);return[x,y,z,...(y<=0?[0,1,0]:norm3([high(t,x-e,z)-high(t,x+e,z),2*e,high(t,x,z-e)-high(t,x,z+e)])),land(t,x,z)>0?Math.max(.01,d):Math.min(-.01,d>0?-.01:d),t==0&&x<0&&x>-58?1:0]};
    for(let j=0;j<n;j++)for(let i=0;i<X.length-1;i++){const P=[];for(const z of[j*TL/n,(j+1)*TL/n])for(const x of[X[i],X[i+1]])P.push(at(x,z));for(const k of[0,1,2,1,3,2])v.push(...P[k])}L.tiles.push(GFX.ground(new Float32Array(v)))}};
  /* ---------- 바위와 소나무, 테트라포드 ---------- */
  const rkT=ATLAS.tile(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8d8578');g.addColorStop(.7,'#6a645e');g.addColorStop(.9,'#3c3a3a');g.addColorStop(1,'#232426');x.fillStyle=g;x.fillRect(0,0,w,h);let X=0;while(X<w){const d=8+Math.random()*18;x.fillStyle=`rgba(${Math.random()<.5?'20,18,20':'214,200,176'},${.10+Math.random()*.16})`;x.fillRect(X,0,d,h);x.fillStyle='rgba(14,12,14,.55)';x.fillRect(X,0,1.8,h);X+=d}for(let i=0;i<70;i++){x.fillStyle=i&1?'rgba(16,14,16,.35)':'rgba(230,216,190,.18)';x.fillRect(Math.random()*w,Math.random()*h,10+Math.random()*30,1.6)}for(let i=0;i<260;i++){x.fillStyle=i&1?'#00000022':'#ffffff14';x.fillRect(Math.random()*w,Math.random()*h,3,3)}},'#380000'),
    turf=H('#4c6a34','#100000'),pn=['#23482c','#2c5733','#1b3a28'].map(c=>ATLAS.tile(32,32,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<90;i++){x.fillStyle=i%3?'#0e241655':'#7fae6044';x.fillRect(Math.random()*w,Math.random()*h,1.5,4)}},'#100000')),bark=H('#5e4030','#100000'),con=H('#9a9c9c','#200000'),con2=H('#7f8385','#200000');
  // 물 위로 솟은 바위 : 위는 좁고 옆은 세로로 갈라졌다
  const crag=(M,x,y,z,r,h,k,n=9,m=16)=>M.surf(n,m,(u,v)=>{const a=v*TAU,f=1+.17*Math.sin(a*3+k)+.10*Math.sin(a*5+k*2.3)+.07*Math.sin(a*9+u*4+k),w=u<.86?1.06-.42*(u/.86)**1.3+.07*Math.sin(u*13+a*2+k):.64*Math.sqrt(Math.max(0,1-((u-.86)/.14)**2))+.0;return[x+Math.sin(a)*r*f*w,y-1.0+(h+1.0)*Math.min(1,u/.93)+(u<.5?0:.10*h*Math.sin(a*2+k)*(u-.5)),z+Math.cos(a)*r*f*w]},rkT,(u,v)=>[(v*2)%1.0001,1-u]);
  const pine=(M,far,x,y,z,s,k)=>{const b=Math.sin(k*3.1)*.9,c=Math.cos(k*2.3)*.6;if(far<2)tube(M,[[x,y-.4,z],[x+b*.45*s,y+1.2*s,z+c*.3*s],[x+b*1.0*s,y+2.5*s,z+c*.6*s]],u=>(.17-.09*u)*s,bark,far?4:6);const P=[[b*1.0,2.7,c*.6,1.25],[b*.2-.95,2.05,.25,.95],[b*.7+.95,2.15,-.3,1.0],[b*1.1+.2,3.25,c*.5,.85]];for(let i=0;i<(far>1?2:4);i++){const[a,h,d,r]=P[i];ball(M,x+a*s,y+h*s,z+d*s,r*s,r*.36*s,r*.92*s,pn[(i+(Math.abs(k)|0))%3],far?4:5,far?6:9)}};
  const tetra=(M,x,y,z,s,k,n)=>{const R=(p)=>{const a=k*2.1,b=k*1.3,c=Math.cos(a),d=Math.sin(a),e=Math.cos(b),f=Math.sin(b),q=[p[0]*c+p[2]*d,p[1],p[2]*c-p[0]*d];return[x+(q[0]*e-q[1]*f)*s,y+(q[0]*f+q[1]*e)*s,z+q[2]*s]};for(const p of[[0,1.15,0],[1.08,-.38,0],[-.54,-.38,.94],[-.54,-.38,-.94]])tube(M,[R([0,0,0]),R(p)],u=>(.46-.14*u)*s,k%3<1?con2:con,n)};
  L.crag=crag;L.pine=pine;L.rkT=rkT;L.turf=turf;
  L.wood=[0,1,2,3].map(far=>[...Array(5)].map((_,t)=>{sd=500+t*91;const M=new Mesh(4),g=Math.min(far,2)%3,q=far==3?1:g;M.ns=far<3;M.so=far>2;for(const[x,z,r,h,n]of ROCK[t]){crag(M,x,GY,z,r,h,x+z,[11,8,6][q],[22,14,9][q]);if(r>2.4&&q<2)for(let i=0;i<3;i++){const a=x+i*2.1;crag(M,x+Math.cos(a)*r*1.02,GY,z+Math.sin(a)*r*1.02,r*(.30+.08*i),h*(.16+.10*i),a,6,10)}if(n){ball(M,x,GY+h*.985,z,r*.62,.42,r*.62,turf,4,10);for(let i=0;i<n;i++){const a=i/n*TAU+x,d=i?r*.40:0;pine(M,q,x+Math.cos(a)*d,GY+h+.1,z+Math.sin(a)*d,sr(1.15,.75)*(1+r*.05),i+x)}}}
    if(t==0){for(const s of[-1,1]){M.box(s*BW,GY+1.0,39,2.6,3.2,62,con);M.box(s*(BW+1.15),GY+2.9,39,.35,.9,62,con2);const st=[1.55,2.0,2.8][q];for(let z=7;z<72;z+=st)for(const e of[-1,1])for(let k=0;k<(q>1?1:2);k++)tetra(M,s*BW+e*(2.2+k*1.25+sr(.3,-.3)),GY+[1.0,.25][k]+sr(.25,-.25),z+sr(.4,-.4)+k*.7,1.12*(q>1?1.3:1),sr(9)|0,[7,5,3][q]);for(const z of[6.2,71.6])for(let i=-1;i<2;i++)tetra(M,s*BW+i*1.6,GY+.7,z,1.12,i+4,[7,5,3][q])}
      for(let i=0;i<34;i++){const x=-sr(94,58),z=sr(70,10);if(ld(LAND[0][0],x,z)>3)pine(M,q,x,GY+high(0,x,z),z,sr(1.5,1.0),i)}for(let i=0;i<22;i++){const x=sr(92,56),z=sr(64,22);if(ld(LAND[0][1],x,z)>3)pine(M,q,x,GY+high(0,x,z),z,sr(1.5,1.0),i)}}
    if(t==3){for(let i=0;i<46;i++){const x=sr(76,20),z=sr(68,12),d=ld(LAND[3][0],x,z);if(d<3.4||Math.hypot(x-22.5,z-40)<8||Math.abs(z-46)<3&&x<40)continue;pine(M,q,x,GY+high(3,x,z)-.1,z,sr(1.45,.95),i)}for(let i=0;i<24;i++){const a=1.45+i*.145,k=i%3,x=47+Math.cos(a)*(k?29.6:32),z=40+Math.sin(a)*(k?28.8:31);crag(M,x,GY,z,k?sr(3.4,2.5):sr(2.1,1.3),k?sr(8.6,6.4):sr(3.4,1.4),i*2.2,[9,7,5][q],[16,11,8][q])}}
    return M}));
  /* ---------- 등대 ---------- */
  const win=H('#ffd98a','#30ff00'),glass=H('#fff0c0','#20ff00'),wh=H('#eef0ee','#500800'),rdp=H('#d8342a','#600800'),dk=H('#23262c','#600000'),gr=H('#5a6068','#800040'),roof=H('#c8402c','#600400');
  // 방파제 끝의 작은 등대. 빨강과 하양이 짝을 이룬다
  L.lt=[rdp,wh].map(c=>{const M=new Mesh(8);M.lathe(0,0,0,[[1.7,0],[1.7,.5],[1.15,.55],[.98,2.4],[.82,4.6],[.80,4.9]],18,c);M.lathe(0,0,0,[[1.72,0],[1.74,.52],[.9,.54]],18,con);M.lathe(0,4.9,0,[[1.25,0],[1.30,.10],[1.30,.22],[.5,.24]],18,c);for(let i=0;i<10;i++){const a=i/10*TAU;M.box(Math.sin(a)*1.22,5.42,Math.cos(a)*1.22,.05,.62,.05,wh)}tube(M,[...Array(17)].map((_,i)=>[Math.sin(i/16*TAU)*1.22,5.74,Math.cos(i/16*TAU)*1.22]),.045,wh,4);M.lathe(0,5.1,0,[[.52,0],[.52,1.15]],14,glass);M.lathe(0,6.25,0,[[.80,0],[.74,.12],[.40,.55],[.08,.78],[.06,1.25],[0,1.3]],14,c);M.box(0,1.15,1.10,.62,1.25,.16,dk);for(const y of[2.6,3.9])M.box(0,y,.99-(y-2.4)*.075,.30,.44,.10,win);return M});
  // 등대 곶의 큰 등대 : 흰 탑과 등불방
  L.big=(()=>{const M=new Mesh(4),T=ATLAS.tile(256,128,(x,w,h)=>{x.fillStyle='#eceeec';x.fillRect(0,0,w,h);for(let j=0;j<16;j++){x.fillStyle='#00000012';x.fillRect(0,j*h/16,w,1.4);for(let i=0;i<14;i++)x.fillRect((i+(j&1)*.5)*w/14,j*h/16,1.2,h/16)}x.fillStyle='#d8342a';x.fillRect(0,h*.10,w,h*.055);x.fillRect(0,h*.21,w,h*.03)},'#480600');
    M.lathe(0,-.6,0,[[3.3,0],[3.3,1.1],[2.7,1.3],[2.35,1.6]],24,con);M.lathe(0,0,0,[[2.35,.9],[2.0,4.2],[1.70,8.2],[1.52,11.6]],28,(u,v)=>T(v,1-u));M.lathe(0,11.6,0,[[1.52,0],[2.15,.30],[2.25,.42],[2.25,.62],[1.0,.64]],28,wh);for(let i=0;i<16;i++){const a=i/16*TAU;M.box(Math.sin(a)*2.12,12.72,Math.cos(a)*2.12,.06,.95,.06,wh)}for(const y of[12.75,13.2])tube(M,[...Array(25)].map((_,i)=>[Math.sin(i/24*TAU)*2.12,y,Math.cos(i/24*TAU)*2.12]),.055,wh,5);
    M.lathe(0,12.2,0,[[1.18,0],[1.18,.55],[1.10,.56]],20,wh);for(let i=0;i<10;i++){const a=i/10*TAU;M.box(Math.sin(a)*1.06,13.62,Math.cos(a)*1.06,.07,1.8,.07,gr)}M.lathe(0,14.5,0,[[1.55,0],[1.50,.16],[1.05,.78],[.40,1.30],[.16,1.42],[.20,1.66],[0,1.84]],24,roof);tube(M,[[0,16.2,0],[0,17.6,0]],.05,dk,5);M.box(0,1.75,2.18,1.0,1.9,.4,dk);for(const y of[4.4,6.9,9.4])for(const a of[0,1.6,-1.6]){const r=2.36-.078*y;M.box(Math.sin(a)*r,y,Math.cos(a)*r,.52,.85,.52,win,a)}return M})();
  // 등불방의 유리 : 이무기가 불을 삼키면 꺼진다
  L.pane=new Mesh(4).lathe(0,12.75,0,[[1.02,0],[1.02,1.75]],20,glass);L.paneD=new Mesh(2).lathe(0,12.75,0,[[1.02,0],[1.02,1.75]],20,H('#141c2c','#e00000'));
  // 등대지기의 집
  L.keep=(()=>{const M=new Mesh(5);M.box(0,1.3,0,6.2,2.8,3.8,wh);for(const s of[-1,1])M.face([[-3.6,2.6,s*2.4],[3.6,2.6,s*2.4],[3.3,4.1,0],[-3.3,4.1,0]],roof);for(const s of[-1,1])M.face([[s*3.1,2.7,-1.9],[s*3.1,2.7,1.9],[s*3.1,4.0,0]],wh);for(const x of[-1.9,0,1.9])M.box(x,1.55,1.92,.95,.95,.10,win);for(const s of[-1,1])M.box(s*3.12,1.55,0,.10,.95,1.0,win);return M})();
  /* ---------- 바닷가 마을 ---------- */
  L.home=[['#2f78c0','#efe6d4'],['#d0602c','#e8ecec'],['#3a9070','#f0e2c4'],['#b83a34','#dfe6ea']].map(([a,b],k)=>{const M=new Mesh(40),R=H(a,'#500200'),W=H(b,'#280300');M.box(0,1.3,0,4.4+k*.3,2.8,3.6,W);if(k%2)M.box(0,2.85,0,4.9+k*.3,.35,4.1,R);else{for(const s of[-1,1])M.face([[-2.7,2.6,s*2.3],[2.7,2.6,s*2.3],[2.5,3.9,0],[-2.5,3.9,0]],R);for(const s of[-1,1])M.face([[s*2.25,2.7,-1.8],[s*2.25,2.7,1.8],[s*2.25,3.8,0]],W)}for(const s of[-1,1]){for(const x of[-1.2,1.2])M.box(x,1.5,s*1.83,.95,.95,.06,(x>0)==(k%3==0)?dk:win);M.box(s*(2.22+k*.15),1.5,.3,.06,.95,1.0,k==1?dk:win)}M.box(0,.95,1.84,.8,1.7,.06,dk);return M});
  L.post=(()=>{const M=new Mesh(60);M.lathe(0,0,0,[[.10,0],[.07,5.0]],6,gr);tube(M,[[0,5.0,0],[.35,5.35,0],[1.0,5.40,0]],.06,gr,5);M.box(1.1,5.32,0,.62,.14,.26,H('#fff2c8','#10ff00'));return M})();
  /* ---------- 바다의 물건 ---------- */
  // 오징어잡이 배 : 두 줄로 매단 집어등이 대낮처럼 밝다
  const hT=ATLAS.tile(128,64,(x,w,h)=>{x.fillStyle='#e8ecec';x.fillRect(0,0,w,h);x.fillStyle='#1f5a9a';x.fillRect(0,h*.50,w,h*.36);x.fillStyle='#8a2a20';x.fillRect(0,h*.86,w,h*.14);x.fillStyle='#1f5a9a';x.font='900 18px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';for(const u of[.28,.70])x.fillText('동해호',w*u,h*.40)},'#500600'),bulb=H('#f4fff0','#00ff00');
  L.sqd=(()=>{const M=new Mesh(24);for(const s of[-1,1])M.surf(12,4,(u,v)=>{const k=u*2-1,q=Math.max(0,1-Math.max(0,k)**2.4)*(1-.2*Math.max(0,-k)**3);return[s*(.5+.95*v**.6)*q,-.5+1.9*v+1.0*Math.max(0,k)**2*v,-k*5]},hT,(u,v)=>[s>0?u:1-u,1-v]);M.box(0,.85,.4,2.7,.08,7.4,con2);M.box(0,.55,4.5,2.3,1.8,.14,hT);M.box(0,2.0,2.4,1.9,2.2,2.2,wh);M.box(0,3.2,2.4,2.3,.14,2.7,rdp);for(const s of[-1,1])M.box(s*.97,2.4,2.4,.05,.6,1.5,win);M.box(0,2.4,1.28,1.4,.6,.05,win);for(const z of[-3.6,3.9])tube(M,[[0,.8,z],[0,6.0,z]],.08,gr,6);for(const s of[-1,1]){tube(M,[[s*.95,4.6,-3.6],[s*.95,4.6,3.9]],.045,gr,4);for(const z of[-3.6,3.9])tube(M,[[-.95,4.6,z],[.95,4.6,z]],.05,gr,4);for(let i=0;i<9;i++){M.lathe(s*.95,3.98,-3.2+i*.82,[[0,0],[.20,.10],[.24,.28],[.14,.48],[.07,.60]],8,bulb)}}for(let i=0;i<5;i++)for(const s of[-1,1])M.lathe(s*1.32,1.3,-2.8+i*1.1,[[.24,0],[.24,.36]],8,gr);return M})();
  // 굴 양식장 부표, 등부표, 태왁
  L.buoy=[['#eef0ec','#300400'],['#e8742a','#400800'],['#24303c','#500000']].map(([c,m])=>new Mesh(120).lathe(0,-.15,0,[[.16,0],[.40,.12],[.46,.34],[.38,.56],[.14,.66],[.12,.76],[0,.78]],9,H(c,m)));
  L.mark=[['#d8342a','#ff5030'],['#2a9a5a','#50ff90']].map(([c,l])=>{const M=new Mesh(8),C=H(c,'#500400');M.lathe(0,-.4,0,[[.3,0],[1.05,.2],[1.15,.75],[1.0,1.0],[.3,1.05]],14,C);for(let i=0;i<4;i++){const a=i*1.5708+.785;tube(M,[[Math.cos(a)*.75,.6,Math.sin(a)*.75],[Math.cos(a)*.22,3.3,Math.sin(a)*.22]],.07,C,5)}for(const y of[1.5,2.4])M.lathe(0,y,0,[[.62-.2*(y-1.5),0],[.62-.2*(y-1.5),.12]],8,C);M.lathe(0,3.25,0,[[.34,0],[.34,.10],[.22,.12],[.22,.56],[0,.62]],10,H(l,'#20ff00'));return M});
  // 코끼리바위 : 가운데가 뚫렸다. 구멍으로 빠지거나 위로 넘는다
  L.hole={x:-1.2,y:5.6,w:5.0,h:4.7}; // 구멍의 가운데와 반지름 (물 높이가 0)
  L.arch=(()=>{const M=new Mesh(2),O=L.hole,f=(a,k)=>1+.10*Math.sin(a*3+1.2)+.07*Math.sin(a*7+k*2)+.05*Math.sin(a*11+k*3.1);
    // 구멍을 둘러싼 두꺼운 고리를 돌려 만든다. 위는 평평하고 양옆은 넓은 다리가 된다
    const out=a=>{const c=Math.cos(a),s=Math.sin(a);let r=1/Math.max(Math.abs(c)/(c>0?13.5:10.5),s>0?s/7.9:1e-3);return Math.min(r,s>0?16:14)*(.96+.04*Math.sin(a*5+.6))};
    M.surf(56,22,(u,v)=>{const a=-.62+u*(Math.PI+1.24),b=v*TAU,k=b,q=Math.cos(b),d=Math.sin(b),R0=(x=>x)(1),ix=O.w*f(a,0)*Math.cos(a),iy=O.h*f(a,0)*Math.sin(a),R=out(a),ox=R*Math.cos(a),oy=Math.max(-7,R*Math.sin(a)),m=.5+.5*Math.sign(q)*Math.abs(q)**.72,th=(3.1+.5*Math.sin(a*4)+.35*Math.sin(a*9+m*5))*Math.sign(d)*Math.abs(d)**.72;return[O.x+mix(ix,ox,m)+.30*Math.sin(b*5+a*7),O.y+mix(iy,oy,m)+.26*Math.sin(b*4+a*9),th+.25*Math.sin(a*13+b*3)]},rkT,(u,v)=>[(u*5)%1.0001,.10+.72*Math.abs(((v*2+.25)%1)*2-1)]);
    // 코끼리의 코와 물가의 바위
    crag(M,-13.4,0,.6,2.6,5.4,1.2,9,16);crag(M,13.6,0,-.4,3.6,8.6,4.0,10,18);crag(M,-7.6,0,2.6,1.7,2.0,2.2,6,10);crag(M,6.4,0,2.8,1.5,1.7,5.2,6,10);
    for(let i=0;i<7;i++)ball(M,-8+i*3.1,13.2+.4*Math.sin(i*2),.3*Math.cos(i*3),2.5,.55,2.4,turf,5,10);for(const[x,s,k]of[[-6.6,1.05,1],[-3.2,.7,2],[2.6,1.1,3.4],[6.9,.85,5],[9.8,.75,7]])pine(M,0,x,13.3,Math.sin(k)*1.0,s,k);return M})();
  // 부딪히는 칸 : 구멍 안쪽 천장의 높이 (물 높이가 0). 구멍 밖이면 0
  L.roof=(()=>{const O=L.hole,P=[...Array(121)].map((_,i)=>{const a=i/120*Math.PI,f=1+.10*Math.sin(a*3+1.2)+.05*Math.sin(a*11);return[O.x+O.w*f*Math.cos(a),O.y+O.h*f*Math.sin(a)]});return x=>{let y=0;for(let i=0;i<120;i++){const[a,p]=P[i],[b,q]=P[i+1];if((x-a)*(x-b)<=0)y=Math.max(y,mix(p,q,(x-a)/((b-a)||1)))}return y}})();
  // 물길 한가운데의 촛대바위. 크기 1은 위로 넘을 수 있고, 1.5는 옆으로만 지난다
  L.stack=[1.3,4.1,7.7].map(k=>{const M=new Mesh(16);crag(M,0,0,0,1.18,11.7,k,10,16);crag(M,1.15,0,.5,.62,2.6,k+2,6,9);crag(M,-1.0,0,.7,.7,1.7,k+4,6,9);ball(M,0,11.8,0,.92,.34,.92,turf,4,9);pine(M,1,.1,11.9,0,.55,k);return M});
  // 바다를 건너는 큰 다리 : 줄마다 색 등이 켜졌다. 하늘 높이 걸려 있어 그 밑을 지난다
  const BD=x=>25.5-1.6*(x/60)**2,BC=x=>{const a=Math.abs(x);return a<30?29+15*(a/30)**2:44-14*((a-30)/40)**.9};L.BD=BD;L.BC=BC;
  L.span=(()=>{const M=new Mesh(2),st=H('#8f9cac','#900060'),dk2=H('#4a5666','#700040'),ln=H('#ffd070','#00ff00');for(let i=0;i<40;i++){const a=-70+i*3.5,b=a+3.5,p=BD(a),q=BD(b);M.face([[a,p,2.2],[b,q,2.2],[b,q,-2.2],[a,p,-2.2]],dk2);M.face([[a,p-1.5,-1.9],[b,q-1.5,-1.9],[b,q-1.5,1.9],[a,p-1.5,1.9]],dk2);for(const s of[-1,1]){M.face([[a,p+.35,s*2.25],[b,q+.35,s*2.25],[b,q-.25,s*2.25],[a,p-.25,s*2.25]],st);M.face([[a,p-1.3,s*1.95],[b,q-1.3,s*1.95],[b,q-1.6,s*1.95],[a,p-1.6,s*1.95]],st);tube(M,[[a,p-1.4,s*1.95],[(a+b)/2,p-.2,s*2.1],[b,q-1.4,s*1.95]],.11,st,4);tube(M,[[a,BC(a),s*2.1],[b,BC(b),s*2.1]],.20,st,5);if(Math.abs(a)<64&&i%1==0)M.box(a,(BC(a)+p)/2,s*2.1,.07,BC(a)-p,.07,st)}M.box(a+1.7,p+1.0,2.1,.12,1.6,.12,st);M.box(a+1.7,p+1.8,1.8,.16,.10,.8,ln)}
    for(const e of[-1,1]){for(const s of[-1,1])M.box(e*30,21,s*2.4,1.5,47,1.1,st);for(const y of[10,34,43.5])M.box(e*30,y,0,1.2,1.4,4.8,st);M.box(e*30,.6,0,6.5,3.0,9,con);M.box(e*62,11,0,2.6,26,3.4,con)}return M})();
  // 다리에 켜진 색 등 : 케이블을 따라 색이 천천히 흐른다
  L.spanLit=(z,t)=>{const HU=k=>{const q=(k%1+1)%1*6.283;return[.75+.65*Math.cos(q),.55+.50*Math.cos(q-2.1),.85+.60*Math.cos(q+2.1)]};for(const s of[-1,1])for(let i=0;i<=52;i++){const x=-65+i*2.5,c=HU(x*.012+t*.002+(s>0?.0:.12));GFX.sp(1,x,Y0+BC(x),z+s*2.1,.95,...c,1,0);if(i&1)GFX.sp(1,x,Y0+BD(x)-1.6,z+s*2.0,.80,...HU(x*.012+.45+t*.002),.9,0)}for(const e of[-1,1])for(let i=0;i<9;i++)GFX.sp(1,e*30,Y0+4+i*4.6,z+2.9,1.6,...HU(i*.07+t*.002),.5,0);for(let i=0;i<9;i++){const x=-24+i*6;L.refl(x+1.5*Math.sin(i*2.7),z+4,HU(x*.012+t*.002),.16,1.0,26,t+i*9)}};
  // 바다 한가운데 등대가 선 바위
  L.isle=(()=>{const M=new Mesh(2);crag(M,0,0,0,8.2,3.4,2.2,10,28);for(let i=0;i<9;i++){const a=i*.698+.3,r=8.4+.7*Math.sin(i*3);crag(M,Math.cos(a)*r,0,Math.sin(a)*r*.9,1.5+.8*Math.abs(Math.sin(i*2.3)),1.4+1.8*Math.abs(Math.sin(i*1.7)),i*1.9,7,12)}M.lathe(0,3.1,0,[[5.2,0],[4.9,.5],[0,.52]],24,con);return M})();
  // 돌고래
  L.dolph=(()=>{const M=new Mesh(10),T=ATLAS.tile(64,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#24384e');g.addColorStop(.30,'#34526e');g.addColorStop(.46,'#8fb0c4');g.addColorStop(.62,'#e4eef0');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,w,h)},'#a80600'),g=H('#2c465e','#a00400');
    M.surf(18,14,(u,v)=>{const z=-1.9+u*3.8,r=.56*Math.sin(clamp(u*.92+.012,0,1)*3.1416)**.78*(u>.78?1-.45*ease((u-.78)/.14):1)*(u>.965?Math.sqrt(Math.max(0,1-((u-.965)/.035)**2)):1)+.004,a=v*TAU,y=-.62*((u-.45)*1.35)**2;return[Math.sin(a)*r*.86,y+Math.cos(a)*r,z]},T,(u,v)=>[u,Math.abs(v*2-1)>.5?1-Math.abs(v*2-1):1-Math.abs(v*2-1)]);M.v.forEach((_,i)=>{});M.face([[0,.40,.20],[0,.36,-.55],[0,1.05,-.62]],g);for(const s of[-1,1]){M.face([[s*.38,-.22,.72],[s*.40,-.25,.22],[s*1.12,-.70,-.10]],g);M.face([[0,-.62,-1.72],[s*.85,-.72,-2.35],[s*.12,-.70,-2.12]],g);ball(M,s*.33,.08,1.02,.085,.095,.10,dk,5,8);ball(M,s*.38,.12,1.06,.03,.03,.03,wh,4,5)}return M})();
  /* ---------- 불빛 ---------- */
  const WARM=[1.5,.92,.38],COOL=[.95,1.25,1.15];
  L.glow=(x,y,z,s,c,a=1)=>GFX.sp(1,x,y,z,s,c[0]*a,c[1]*a,c[2]*a,1,0);
  // 물에 길게 비친 불빛 : 눈 쪽으로 늘어지며 물결에 흔들린다
  L.refl=(x,z,c,a,w=.5,len=16,t=0)=>{const e=GFX.eye,dx=e[0]-x,dz=e[2]-z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d;for(let i=0;i<7;i++){const k=(i+.35+.3*Math.sin(i*5.3+x*1.7))/7,l=k*Math.min(len,d*.55),j=Math.sin(t*.05+i*2.1+x)*.8*w,ln=.55*w*(1.0-.5*k)*(.65+.45*Math.sin(i*3.7+x*2.3));const q=a*1.35*(1-k*.8);GFX.sp(1,x+ux*l-uz*j,SEA+.55,z+uz*l+ux*j,.30+.35*w,c[0]*q,c[1]*q,c[2]*q,1,0,0,1.6+ln*3)}};
  // 등대의 빛줄기 : 등불에서 뻗어 나가며 넓어진다
  L.ray=(x,y,z,a,len,s,c=[1.35,1.08,.62],w0=.35,w1=.085,dy=0)=>{const P=[...Array(9)].map((_,i)=>{const l=(i/8)**1.4*len;return[x+Math.cos(a)*l,y+dy*l,z+Math.sin(a)*l]});for(const q of[1,.45])GFX.ribbon(P,k=>(w0+w1*len*k**1.4)*q,k=>[c[0]*s*(1-k)**1.25,c[1]*s*(1-k)**1.25,c[2]*s*(1-k)**1.25,-1])};
  /* 큰 등대의 불빛 : 등불방에서 두 갈래로 뻗어 돌며 물길을 쓸고 지나간다. 위아래로 넓게 퍼져 물길의 높이를 모두 덮는다
     L.lampA(t) 불빛이 향한 각도. L.lamps() 지금 돌고 있는 등대 [x, y, z]. L.inRay(x,z,t) 그 자리가 빛 속인가 */
  L.lampA=t=>t*.018;L.LX=22.5;L.LH=high(3,22.5,40)+13.7;
  L.lamps=()=>lands.filter(o=>o.t==3&&o.z>-190&&o.z<26).map(o=>[L.LX,Y0+L.LH,o.z+40]);
  L.inRay=(x,z,t,P=L.lamps())=>P.some(l=>{const a=L.lampA(t),c=Math.cos(a),s=Math.sin(a),dx=x-l[0],dz=z-l[2],f=dx*c+dz*s;return Math.abs(dx*s-dz*c)<.5+Math.abs(f)*.075});
  // 불빛 두 갈래를 그린다. 세 겹으로 기울여 위아래로 퍼진 빛의 부채가 된다
  // 빛이 카메라를 지나는 순간에는 화면이 하얗게 덮이지 않도록 옅게 한다
  L.sweep=(x,y,z,a,k=1)=>{k*=mix(.2,1,ease((Math.hypot(x-GFX.eye[0],z-GFX.eye[2])-28)/50));for(const e of[0,Math.PI]){const c=Math.cos(a+e),s=Math.sin(a+e),dx=GFX.eye[0]-x,dz=GFX.eye[2]-z,f=dx*c+dz*s,o=f<0?1:mix(.05,1,ease((Math.abs(dx*s-dz*c)-.5-f*.09)/(4+f*.20)));for(const[d,q]of[[-.10,.34],[-.24,.30],[-.40,.24]])L.ray(x,y,z,a+e,130,q*k*o,undefined,.45,.075,d)}};
  L.over=t=>{GFX.arch=null;for(const o of lands){if(o.z>10||o.z<-330)continue;const f=clamp(1+(o.z+60)/420,.25,1);
      if(o.t==0){for(const s of[-1,1]){const x=s*BW,z=o.z+9,y=Y0+8.1,c=s<0?[1.9,.30,.16]:[.4,1.7,.75],b=.55+.45*Math.sin(t*.06+s);L.glow(x,y,z,3.0,c,.8*b);L.refl(x,z+4,c,.30*b,.7,18,t);for(let k=0;k<4;k++){const q=o.z+18+k*15;L.glow(x+s*-.0,Y0+7.0,q,1.7,WARM,.55);L.refl(x-s*3.4,q,WARM,.22,.5,9,t+k*9)}}for(let k=0;k<6;k++)L.refl(-36,o.z+16+k*9.5,WARM,.30,.8,16,t+k*20)}
      if(o.t==2)for(const[x,s]of L.sq)if(o.z+s>-260){const z=o.z+s;L.glow(x,Y0+5.2,z,7.5,COOL,.42);for(const e of[-2.4,0,2.4])L.glow(x+e*.3,Y0+5.4,z+e,2.4,COOL,.50);for(const e of[-1.6,0,1.6])L.refl(x+e,z+3,COOL,.36,.9,24,t+e*7)}
      if(o.t==3&&!(G?.end?.i>0)){const x=L.LX,z=o.z+40,y=Y0+L.LH,a=L.lampA(t),n=Math.max(0,Math.cos(a-1.571));L.glow(x,y,z,4.6+3*n**6,[1.6,1.25,.66],.9);L.sweep(x,y,z,a,L.q);GFX.arch=[x,z,a,1.4];}}};
  /* 조각 순서 : 항구 → 갯바위 → 양식장 → 넓은 바다(중간 보스) → 등대 곶 → 넓은 바다(보스) */
  // d 앞에 놓인 것이 제비에게 닿을 때(초). 지금부터 정해 둔 빠르기로 날아간다고 셈한다
  L.when=d=>{const k=.155*F.sk*60/lp(2)*.25;let T=G.wt/60*lp(2),s=((1-view.k)*115+(G.intro||0))*scr();while(s<d&&T<300){s+=spOf(T)*k;T+=.25}return T};
  L.pick=(z=0)=>{const n=L.n++;if(!G||state=='title')return[0,1,2,3][n%4];if(G.end)return[4,1,3,4,1][n%5]; /* 엔딩은 언제나 같은 풍경 */if(G.warn||G.boss||G.clear||G.dev&&BOSSES[DV.tg])return 4;const T=L.when(-z-40);
    return G.ph?T<50?[3,4][n%2]:4:T<15?0:T<41?[1,2][n%2]:T<55?[4,2,1][n%3]:4};
  /* ---------- 놓기 ---------- */
  L.sq=[[-27,30],[24,16],[46,58],[-52,62]];
  L.obj=[...Array(5)].map((_,t)=>{sd=700+t*83;const O=[],put=(m,x,s,sc,ry=0,e={})=>O.push({m,x,s0:s,y:Y0+high(t,x,s)+(e.dy||0),s:sc,ry,...e}),on=(m,x,s,sc,ry=0,e={})=>O.push({m,x,s0:s,y:Y0+(e.dy||0),s:sc,ry,bob:sr(9)+.1,...e});
    if(t==0){for(const s of[-1,1])O.push({m:L.lt[s>0?1:0],x:s*BW,s0:9,y:Y0+2.5,s:1.0,ry:0,far:1});for(const s of[-1,1])for(let k=0;k<4;k++)O.push({m:L.post,x:s*(BW+.75),s0:18+k*15,y:Y0+2.5,s:.85,ry:s>0?3.14:0});
      for(let k=0;k<6;k++){const s=k&1?1:-1,z=14+k*9;O.push({m:MART.folk[k%6],x:s*(BW-.5),s0:z,y:Y0+2.62,s:1.25,ry:s>0?1.4:-1.4})}
      for(let r=0;r<5;r++)for(let k=0;k<7;k++){const x=-39-r*5.6-sr(1.5),z=13+k*8.4+(r&1)*4+sr(1.4,-1.4);if(ld(LAND[0][0],x,z)<2.4)continue;put(L.home[sr(3.99)|0],x,z,sr(1.05,.9),1.571+sr(.25,-.25),{dy:-.35,far:1})}
      for(let k=0;k<4;k++)on(MARSH.ship[k&1],-31+sr(1.6,-1.6),20+k*11,1.25,sr(.5,-.5),{far:1});on(MARSH.ship[0],24,30,1.2,2.6,{far:1})}
    if(t==1){on(L.mark[0],-11.6,60,1.15,0);for(let k=0;k<5;k++)on(MART.duck,13+k%3*1.1,34+k*.9,1.1,sr(3))}
    if(t==2){for(let r=0;r<7;r++)for(let k=0;k<11;k++){const s=r<4?-1:1,x=s*(12.4+(r%4)*3.1),z=6+k*6.6+sr(.5,-.5);on(L.buoy[(k+r)%5==0?1:k%7==3?2:0],x,z,.95,0)}for(const[x,s]of L.sq)on(L.sqd,x,s,1.25,sr(.6,-.6),{far:1})}
    if(t==3){for(const m of[L.big,L.pane])put(m,22.5,40,1.0,-.9,{far:1});put(L.keep,34.5,44,1.0,-1.0,{far:1});for(let k=0;k<3;k++)put(MART.folk[k*2],23+k*1.9,46+k*.6,1.25,-1.2);on(L.mark[1],-10.8,30,1.1,0)}
    if(t==4){on(L.mark[0],-17,50,1.1,0);on(L.mark[1],19,22,1.1,0)}
    return O});
  /* ---------- 걸음마다 ---------- */
  // 물길 옆에서 함께 뛰는 돌고래. 제비와 나란히 나아가므로 풍경과 함께 뒤로 밀려나지 않는다
  L.pod=(s,d,z)=>farm.push({x:s*d,y:SEA-2,z,s:1.5,ry:0,far:1,n:0,z0:z,dr(o,t){const k=o.n/66,vy=(1-2*k)*.46,r=Math.atan2(vy,.26);if(o.y>SEA-1.6)GFX.put(L.dolph,T3(o.x,o.y,o.z,1.5,Math.PI-s*.35,-r,0),0,.14)},up(o){const k=++o.n/66;o.x=s*(d-1.2*Math.sin(k*3.14));o.y=SEA-1.8+7.6*4*k*(1-k);o.z=z-o.n*.05;if(o.n==5||o.n==62)splashAt(o.x,o.z,.6);if(k>=1)o.dead=1}});
  // 이무기와 싸우는 동안에는 곁의 등대들이 흐려지고 탄을 지우지 않는다(멈춰 선 자리에 따라 유리하고 불리해지지 않게)
  L.q=1;L.tick=()=>{const p=G.p,T=G.wt/60*lp(2);
    if(!G.boss&&!G.clear&&(G.ru||0)>.35&&time%27==0){const s=time/27&1?1:-1;L.pod(s,F.hw+rnd(2.4,1.0),rnd(-26,-11));if(time%81==0)SND.sfx('dolph')}
    // 등대의 불빛 : 빛 속의 적탄은 사라지고, 빛 속의 적은 두 배로 다친다
    L.q+=((/imu|yong/.test(G.boss?.id)&&!G.boss.dying||G.warn&&G.next=='yong'?.3:1)-L.q)*.03;
    // 용이 나타나면 하늘이 먹구름으로 바뀐다. 나타나기 앞서 바다가 끓는다
    {const o=G.warn&&G.next=='yong';G.st=clamp((G.st||0)+(o||G.boss?.id=='yong'&&!G.boss.dying?1/140:-1/70),0,1);if(o){boil(0,-25,1-G.warn/150);if(G.warn==110||G.warn==40)SND.sfx('thun');if(G.warn==70)SND.sfx('roar');if(G.warn<80)G.shake=Math.max(G.shake,4)}}
    const P=G.clear||G.boss?[]:L.lamps();if(P.length){if(!G.tlamp&&P.some(l=>l[2]>-105)){G.tlamp=1;toast('등대 불빛 · 적탄이 사라지고 빛 속의 적은 두 배로 다칩니다')}
      for(const b of G.eb)if(b.z<-1.5&&!b.dead&&L.inRay(b.x,b.z,time,P)){b.dead=1;SND.sfx('glint');for(let i=0;i<5;i++){const a=i*1.257+b.x;part({k:4,x:b.x,y:b.y,z:b.z,vx:Math.cos(a)*.10,vy:Math.sin(a)*.10,s:.05,st:4,life:18,r:2.2,g:1.7,b:.8,dr:.92})}part({x:b.x,y:b.y,z:b.z,s:1.1,ds:-.04,life:14,r:1.3,g:1.0,b:.5})}}
    for(const e of G.es)if(e.k!='B'&&e.k!='j'){const l=e.t>=0&&P.length&&L.inRay(e.x,e.z,time,P);e.soft=l?2:1;e.lit=(e.lit||0)+((l?1:0)-(e.lit||0))*.25}
    // 이무기의 등대 : 저 멀리 수평선에서 다가온다. 경고가 뜨면 불이 꺼진다
    if(G.ph&&!G.boss&&!G.clear&&!G.dev&&!G.tw&&T>45)tower(T>58?-200:-330).cr=1;const w=G.tw;if(w){if(G.warn&&G.next=='imu'){if(G.warn==100)SND.sfx('roar');w.lit=Math.max(0,w.lit-1/50)}
      if(G.clear){w.lit=Math.min(1,w.lit+.05);if(w.z<-6)w.x+=(TWX()+F.hw+8-w.x)*.014*ease((G.clear-50)/70)}}};
  // 중간 보스 뒤 : 멀리 깔아 둔 넓은 바다를 걷고 등대 곶을 놓는다. 보스가 터지는 번쩍임에 가려진다
  L.half=()=>{lands=lands.filter(o=>o.z>-110);farm=farm.filter(o=>o.z>-110);L.n=0};
  return L})();
