'use strict';
/* 제비호3D 그래픽 엔진 : WebGL2만으로 그린다 (외부 라이브러리 없음)
   그리는 순서 : 그림자 → 물체 → 바다 → 하늘 → 띠(리본) → 빛점(스프라이트) → 번짐(블룸) → 색 보정
   좌표 : +x 오른쪽, +y 위, -z 화면 위쪽(앞). 전투는 y=0 평면에서 벌어진다 */
const SEA=-16; // 물 높이. 싸움은 y=0에서 벌어진다
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  norm3=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const M4={
  mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
  persp(fov,asp,n,f){const t=1/Math.tan(fov/2),o=new Float32Array(16);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o},
  ortho(l,r,b,t,n,f){const o=new Float32Array(16);o[0]=2/(r-l);o[5]=2/(t-b);o[10]=-2/(f-n);o[12]=-(r+l)/(r-l);o[13]=-(t+b)/(t-b);o[14]=-(f+n)/(f-n);o[15]=1;return o},
  look(e,t,up=[0,1,0]){const z=norm3(sub3(e,t)),x=norm3(cross3(up,z)),y=cross3(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot3(x,e),-dot3(y,e),-dot3(z,e),1])},
  // 위치, 크기, 좌우 방향(ry), 앞뒤 숙임(rx), 기울임(rz)
  trs(x,y,z,s=1,ry=0,rx=0,rz=0,sy=s){const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz);
    return[(a*e+b*d*f)*s,c*f*s,(-b*e+a*d*f)*s,0,(-a*f+b*d*e)*sy,c*e*sy,(b*f+a*d*e)*sy,0,b*c*s,-d*s,a*c*s,0,x,y,z,1]}};

const GLSL_FRAME=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
layout(std140) uniform Frame{mat4 VP;mat4 SM;vec4 EYE;vec4 LDIR;vec4 LCOL;vec4 SDIR;vec4 SCOL;vec4 SKHI;vec4 SKLO;vec4 HOR;vec4 PRM;vec4 CLD;vec4 RGT;vec4 UPV;vec4 ISL[12];};
// EYE.w 시간, LDIR 물체에 닿는 빛, SDIR 하늘의 해, PRM=(스크롤, 바다 높이, 구름 높이, 안개), CLD=(구름양, 그림자 화질, 화질, 섬 수)
`;
const GLSL_LIB=`
uniform sampler2D uNoise;uniform sampler2DShadow uShadow;
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(HOR.rgb,SKLO.rgb,smoothstep(0.,.26,h));c=mix(c,SKHI.rgb,smoothstep(.14,.75,h));float s=max(dot(d,SDIR.xyz),0.);return c+SCOL.rgb*(pow(s,8.)*.035+pow(s,60.)*.09);}
float shadowAt(vec3 p){vec4 q=SM*vec4(p,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;s.z-=.0012;
  if(CLD.y<.5)return texture(uShadow,s);vec2 t=1.1/vec2(textureSize(uShadow,0));
  return(texture(uShadow,s+vec3(-t.x,-t.y*.4,0.))+texture(uShadow,s+vec3(t.x*.4,-t.y,0.))+texture(uShadow,s+vec3(t.x,t.y*.4,0.))+texture(uShadow,s+vec3(-t.x*.4,t.y,0.)))*.25;}
float cloudF(vec2 q){q.y-=PRM.x*1.18;return texture(uNoise,q*.0105+vec2(EYE.w*.0012,0.)).a*.62+texture(uNoise,q*.031+vec2(-EYE.w*.002,.3)).a*.27+texture(uNoise,q*.094).a*.11;}
// 구름층은 따로 그리지 않고, 그 아래의 물체와 바다를 칠할 때 시선이 구름과 만나는 곳을 계산해 덮는다
vec3 underCloud(vec3 col,vec3 wp){if(CLD.x<=0.||wp.y>PRM.z||EYE.y<PRM.z)return col;vec3 r=wp-EYE.xyz;float k=(PRM.z-EYE.y)/r.y;vec3 p=EYE.xyz+r*k;
  float f=cloudF(p.xz),a=smoothstep(.56,.76,f)*CLD.x;if(a<.004)return col;float g=cloudF(p.xz+LDIR.xz*3.2),li=clamp(.5+(f-g)*4.2,0.,1.);
  vec3 c=mix(SKLO.rgb*.55+HOR.rgb*.12,HOR.rgb*.55+LCOL.rgb*.17,li);if(CLD.z>.5)c*=mix(.62,1.,shadowAt(p));float d=length(p.xz-EYE.xz);c=mix(c,HOR.rgb*.9,1.-exp(-d*PRM.w));return mix(col,c,a);}
float cloudShade(vec3 p){return CLD.x<=0.?1.:1.-.5*smoothstep(.56,.74,cloudF(p.xz+LDIR.xz/LDIR.y*(PRM.z-p.y)));}
vec3 fog(vec3 c,vec3 wp){vec3 r=wp-EYE.xyz;float d=length(r);vec3 h=normalize(vec3(r.x,.02*d,r.z));float k=d*PRM.w;return mix(c,sky(h),1.-exp(-k*.5-k*k*k*.8));}
`;
const SHADERS={
obj:[`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in mat4 aM;layout(location=7) in vec4 aX;layout(location=8) in vec4 aT;
out vec3 wp,wn;out vec2 uv;flat out vec4 ex,tn;void main(){vec4 p=aM*vec4(aP,1.);wp=p.xyz;wn=mat3(aM)*aN;uv=aU;ex=aX;tn=aT;gl_Position=VP*p;}`,
`in vec3 wp,wn;in vec2 uv;flat in vec4 ex,tn;uniform sampler2D uAlb,uMat;out vec4 o;void main(){
  vec4 c=texture(uAlb,uv),m=texture(uMat,uv);vec3 al=c.rgb*tn.rgb,V=normalize(EYE.xyz-wp),N=normalize(wn);if(dot(N,V)<-.12)N=-N;
  float nl=max(dot(N,LDIR.xyz),0.),sh=nl>0.?shadowAt(ex.z>0.?EYE.xyz+(wp+N*.05-EYE.xyz)*ex.z:wp+N*.05):0.,nv=max(dot(N,V),0.),gl=m.r,mt=m.b;if(ex.z>0.&&nl>0.)sh=mix(.55,1.,sh);if(wp.y<PRM.z)sh*=cloudShade(wp);
  vec3 H=normalize(V+LDIR.xyz);float fr=pow(1.-nv,5.),pw=exp2(2.+gl*8.);vec3 F0=mix(vec3(.04),al,mt),R=reflect(-V,N);
  vec3 env=R.y>0.?sky(R):mix(HOR.rgb*.35,vec3(.02,.09,.13),clamp(-R.y*2.,0.,1.));
  vec3 am=mix(vec3(.05,.11,.15)+HOR.rgb*.12,SKLO.rgb*.55+SKHI.rgb*.75,N.y*.5+.5);
  vec3 col=al*(1.-mt*.75)*(LCOL.rgb*nl*sh+am);col+=(F0+(1.-F0)*fr*gl)*env*(.25+.75*gl);col+=F0*LCOL.rgb*sh*nl*pow(max(dot(N,H),0.),pw)*(pw+4.)*.09*gl;
  col+=SCOL.rgb*pow(1.-nv,2.5)*max(dot(N,SDIR.xyz)+.15,0.)*.22; // 해를 등진 가장자리의 금빛 테두리
  col+=al*m.g*(1.5+ex.y*3.);col=mix(col,vec3(3.2,3.,2.7),ex.x);
  o=vec4(fog(underCloud(col,wp),wp),1.);}`],
// ex.z>0 : 땅을 딛는 물체. 눈에서 보이는 방향 그대로 땅까지 밀어 놓은 자리에서 그림자를 만든다
depth:[`layout(location=0) in vec3 aP;layout(location=3) in mat4 aM;layout(location=7) in vec4 aX;void main(){vec4 p=aM*vec4(aP,1.);if(aX.z>0.)p.xyz=EYE.xyz+(p.xyz-EYE.xyz)*aX.z;gl_Position=VP*p;}`,`void main(){}`],
sea:[`const vec2 Q[4]=vec2[4](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.));out vec3 wp;void main(){wp=vec3(EYE.x+Q[gl_VertexID].x*900.,PRM.y,EYE.z+Q[gl_VertexID].y*900.);gl_Position=VP*vec4(wp,1.);}`,
`in vec3 wp;out vec4 o;void main(){vec2 q=wp.xz-vec2(0.,PRM.x);float t=EYE.w,dist=length(wp-EYE.xyz);
  vec4 a=texture(uNoise,q*.021+vec2(t*.004,t*.006)),b=texture(uNoise,q.yx*.057+vec2(-t*.011,t*.007)),c=texture(uNoise,q*.16+vec2(t*.02,-t*.015));
  vec2 g=(a.rg-.5)*.62+(b.rg-.5)*.5+(c.rg-.5)*.34;float hgt=a.b*.5+b.b*.35+c.b*.15;g*=1./(1.+dist*.004);
  vec3 N=normalize(vec3(-g.x,1.,-g.y)),V=normalize(EYE.xyz-wp);float nv=max(dot(N,V),0.),fr=.02+.98*pow(1.-nv,5.);
  float d=1e3;if(SDIR.w<.5)for(int i=0;i<int(CLD.w);i++){vec3 s=ISL[i].xyz;d=min(d,length(wp.xz-s.xy)-s.z);}d+=(b.b-.5)*2.2+(c.b-.5)*.8;
  float sh=shadowAt(wp)*cloudShade(wp),sw=exp(-max(d,0.)*.42);
  vec3 deep=mix(vec3(.004,.030,.062),vec3(.010,.085,.120),smoothstep(.35,.7,hgt));if(SDIR.w>.5)deep=mix(vec3(.010,.060,.058),vec3(.040,.150,.125),smoothstep(.3,.7,hgt)); // 들판의 냇물
 vec3 shal=mix(vec3(.02,.30,.31),vec3(.16,.52,.42),smoothstep(2.6,0.,d));
  vec3 col=mix(deep,shal,sw*.85);col*=.64+.36*sh;col+=vec3(.0,.055,.06)*smoothstep(.52,.74,hgt)*sh;
  vec3 R=reflect(-V,N);R.y=abs(R.y);col=mix(col,sky(R),fr);
  vec3 H=normalize(V+SDIR.xyz);vec2 g2=g*1.5+(c.gr-.5)*.4;vec3 N2=normalize(vec3(-g2.x,1.,-g2.y));float sp=max(dot(N2,H),0.);
  col+=SCOL.rgb*sh*(pow(sp,420.)*.85+pow(sp,46.)*.045)*(1.-.75*min(SDIR.w,1.));
  float ln=sin(d*3.4-t*1.5+b.b*7.)*.5+.5,fo=smoothstep(.62,.95,ln)*smoothstep(3.,.1,d)*.34+smoothstep(.30,-.2,d+c.b*.9-.35)*.6;fo+=smoothstep(.69,.78,hgt)*.22*smoothstep(.45,.62,c.a);
  col=mix(col,(LCOL.rgb*.13+SKLO.rgb*.45+.06)*(.45+.55*sh),clamp(fo,0.,.92));
  o=vec4(fog(underCloud(col,wp),wp),1.);}`],
vale:[`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;uniform vec4 uO;out vec3 wp,gn;out vec2 lp,rr;void main(){lp=aP.xz;rr=aU;wp=aP+vec3(0.,uO.y,uO.z);gn=aN;gl_Position=VP*vec4(wp,1.);}`,
// 산골 계곡의 땅 : uO.x = 0 골짜기, 1 논이 있는 마을. uO.w = 여울의 세기. rr = (물가까지 거리, 물에서는 바위까지, 뭍에서는 오솔길까지). 논의 자리는 valley.js의 PX, PZ와 같아야 한다
`in vec3 wp,gn;in vec2 lp,rr;uniform vec4 uO;out vec4 o;
float hs(int a,int b,int c){uint x=uint(a)*374761393u+uint(b)*668265263u+uint(c)*1274126177u;x=(x^(x>>13u))*1103515245u;return float((x^(x>>16u))&65535u)/65535.;}
vec3 leafC(float h){h=clamp(h,0.,1.);vec3 c=mix(vec3(.020,.066,.016),vec3(.046,.128,.024),smoothstep(0.,.4,h));return mix(c,vec3(.110,.205,.036),smoothstep(.4,.9,h));}
void main(){float t=EYE.w,K=uO.x,rv=rr.x,pd=rr.y;vec2 q=wp.xz-vec2(0.,PRM.x);vec3 V=normalize(EYE.xyz-wp),N=normalize(gn),al,add=vec3(0.);
  vec4 n1=texture(uNoise,q*.033),n2=texture(uNoise,q*.23),n3=texture(uNoise,vec2(q.x*.8+q.y*.6,q.y*.8-q.x*.6)*.29+.17);float sh=shadowAt(wp+vec3(0.,.05,0.)),fw=length(fwidth(q));
  if(rv<0.){ // 맑은 계곡물 : 바위 둘레와 여울에 흰 거품. 물은 나아가는 쪽(-z)으로 흐른다
    float d=-rv,rk=rr.y;vec4 a=texture(uNoise,vec2(q.x*.050,(q.y+t*1.8)*.028)),b=texture(uNoise,vec2(q.x*.21,(q.y+t*3.4)*.062)),c=texture(uNoise,vec2(q.x*.47,(q.y+t*4.4)*.17));
    float ra=max(smoothstep(.42,.60,texture(uNoise,q*vec2(.004,.0115)+.3).a),uO.w*1.35);al=mix(vec3(.120,.260,.200)*(.75+.5*n3.a),vec3(.012,.120,.124),smoothstep(.05,1.9,d+(n2.a-.5)*.6));al=mix(al,vec3(.028,.190,.185),smoothstep(.5,.8,a.b)*.5);al=mix(al,mix(vec3(.17,.16,.12),vec3(.32,.30,.23),n3.b)*vec3(.62,.95,.82),smoothstep(1.2,.1,d+(n2.b-.5)*.6)*.65);
    float fo=smoothstep(.46,.02,rk+(b.a-.5)*1.1+(c.a-.5)*.5)*.80+smoothstep(.56,.74,b.a*.7+c.a*.3)*(.16+.70*ra)+smoothstep(.34,.0,d+(c.a-.5)*.7)*.28;fo=clamp(fo,0.,1.);
    al=mix(al,vec3(.55,.62,.63)*(.75+.35*c.a),fo);
    vec2 s=(a.rg-.5)*.16+(b.rg-.5)*.20;vec3 Nw=normalize(vec3(-s.x,1.,-s.y)),R=reflect(-V,Nw);float fr=(.10+.62*pow(1.-max(dot(Nw,V),0.),4.))*(1.-fo),sp=max(dot(normalize(V+SDIR.xyz),Nw),0.);
    add=mix(sky(R),vec3(.050,.130,.040),smoothstep(2.4,.2,d)*.70)*fr*(.45+.55*sh)+SCOL.rgb*sh*(pow(sp,700.)*.45+pow(sp,60.)*.03)*(1.-fo);N=vec3(0.,1.,0.);al*=.62+.38*sh;}
  else if(K>.5&&lp.x>6.3&&lp.x<20.7&&lp.y>18.&&lp.y<62.){ // 평지의 네모난 논 : 물을 대고 갓 심은 모
    const vec2 S=vec2(4.8,11.);vec2 u=lp-vec2(6.3,18.),c=floor(u/S),e=u-c*S;float h=hs(int(c.x),int(c.y),8),dk=min(min(e.x,S.x-e.x),min(e.y,S.y-e.y)),bn=smoothstep(.36,.26,dk+(n2.a-.5)*.08);vec2 g=vec2(e.y*2.1,e.x*3.4)+(n2.rg-.5)*.5,cc=fract(g)-.5;float fd=smoothstep(1.0,.30,fw*2.6),dt=mix(.42,smoothstep(.46,.10,length(cc*vec2(.75,1.))),fd);
    vec3 gs=mix(vec3(.060,.130,.026),vec3(.125,.205,.046),n2.a)*(.75+.5*n3.b);al=mix(vec3(.050,.052,.036),mix(vec3(.10,.21,.040),vec3(.15,.27,.050),h),dt*(.45+.45*h));al=mix(al,gs,bn);float gl=(1.-bn)*(1.-.8*dt);
    vec3 Nw=normalize(vec3((n2.r-.5)*.08,1.,(n2.g-.5)*.08)),R=reflect(-V,Nw);float fr=.16+.34*pow(1.-max(dot(Nw,V),0.),3.);add=mix(sky(R),HOR.rgb*.55,smoothstep(.46,.68,texture(uNoise,(wp.xz+R.xz/max(R.y,.2)*30.)*.012).a)*.6)*fr*gl*(.5+.5*sh);N=vec3(0.,1.,0.);}
  else{
    // 숲 바닥의 풀과 고사리
    float m=n1.a+(n2.a-.5)*.5;al=mix(leafC(m*.8+n3.a*.25),vec3(.085,.070,.036),smoothstep(.60,.78,n3.b*.6+n1.b*.4)*.6);al*=.62+.65*n3.a;
    // 물가 자갈밭
    float gr=smoothstep(2.4,1.0,rv+(n2.a-.5)*2.2+(n1.a-.5)*1.6);if(gr>0.){vec2 u=q*1.35+(n2.rg-.5)*1.1,k0=floor(u),f=fract(u);float bs=9.,hh=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(float(x),float(y));float w=hs(int(k0.x+c.x),int(k0.y+c.y),9);vec2 e=c+.5+.95*(vec2(w,fract(w*57.))-.5)-f;float r=dot(e,e)*(1.9-1.5*fract(w*29.));if(r<bs){bs=r;hh=w;}}
      vec3 pb=mix(vec3(.16,.155,.140),vec3(.33,.315,.275),hh*hh)*(.62+.45*smoothstep(.34,.04,bs))*(.60+.8*n3.a);pb=mix(pb,al*1.1,smoothstep(.52,.70,n2.b*.6+n1.b*.4)*.8);al=mix(al,pb*mix(.55,1.,smoothstep(.0,.5,rv)),gr);}
    // 오솔길
    float pt=smoothstep(.95,.68,pd+(n2.a-.5)*.35);if(K>.5)pt=max(pt,smoothstep(.72,.50,abs(lp.x-5.2)+(n2.a-.5)*.3)*smoothstep(14.,18.,lp.y)*smoothstep(66.,62.,lp.y)); // 논 옆의 농로
    if(pt>0.){vec3 so=vec3(.30,.235,.150)*(.70+.5*n2.a);al=mix(al,so,pt);}
    // 물가의 개망초
    float fz=smoothstep(4.8,3.6,rv)*smoothstep(1.0,1.8,rv)*(1.-pt)*(1.-gr)*smoothstep(.42,.56,n1.b);if(fz>0.&&fw<.4){vec2 g=q*2.6,i=floor(g);float h=hs(int(i.x),int(i.y),31);vec2 j=fract(g)-.5-vec2(fract(h*17.)-.5,fract(h*41.)-.5)*.5;al=mix(al,vec3(.50,.51,.42),smoothstep(.26,.12,length(j))*step(.42,h)*fz*.85);}
    // 비탈 : 나무 사이로 보이는 나머지 숲도 둥근 나무 갓으로 칠한다
    float cn=smoothstep(4.4,6.0,rv+(n2.a-.5)*1.5);if(K>.5)cn*=smoothstep(3.6,5.2,min(min(length(lp-vec2(-13.6,30.)),length(lp-vec2(-15.4,39.))),min(length(lp-vec2(-12.6,48.)),length(lp-vec2(-9.9,22.)))))*step(pd,8.5);
    if(cn>0.){vec2 u=vec2(q.x+(wp.y+6.)*sign(lp.x)*.7*step(16.,abs(lp.x)),q.y)*.46,k0=floor(u),f=fract(u),db=vec2(0.);float bs=9.,hh=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(float(x),float(y));float w=hs(int(k0.x+c.x),int(k0.y+c.y),3);vec2 e=c+.5+.72*(vec2(w,fract(w*57.))-.5)-f;float r=dot(e,e)*(1.25-.6*fract(w*13.));if(r<bs){bs=r;hh=w;db=e;}}
      float fd=smoothstep(1.4,.45,fw);vec3 c=leafC(mix(.45,fract(hh*7.)*.95,fd)+(n1.a-.5)*.7);c*=mix(.52,(.30+.75*smoothstep(.28,.72,n3.a)+.18*n3.b)*(1.-.80*smoothstep(.10,.46,bs+(n3.b-.5)*.30)),fd);al=mix(al,c,cn);N=normalize(mix(N,normalize(N+vec3(-db.x,0.,-db.y)*1.4+vec3(n3.r-.5,0.,n3.g-.5)*.7),cn));}}
  vec3 am=mix(vec3(.05,.07,.06)+HOR.rgb*.10,SKLO.rgb*.50+SKHI.rgb*.62,N.y*.5+.5),col=al*(LCOL.rgb*max(dot(N,LDIR.xyz),0.)*sh+am)+add;
  o=vec4(fog(col,wp),1.);}`],
mart:[`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;uniform vec4 uO;out vec3 wp,gn;out vec2 lp,rr;void main(){lp=aP.xz;rr=aU;wp=aP+vec3(0.,uO.y,uO.z);gn=aN;gl_Position=VP*vec4(wp,1.);}`,
`in vec3 wp,gn;in vec2 lp,rr;uniform vec4 uO,uG;out vec4 o;
float hs(int a,int b,int c){uint x=uint(a)*374761393u+uint(b)*668265263u+uint(c)*1274126177u;x=(x^(x>>13u))*1103515245u;return float((x^(x>>16u))&65535u)/65535.;}
vec3 leafC(float h){h=clamp(h,0.,1.);vec3 c=mix(vec3(.024,.078,.016),vec3(.056,.150,.026),smoothstep(0.,.4,h));return mix(c,vec3(.135,.235,.040),smoothstep(.4,.9,h));}
void main(){float t=EYE.w,K=uO.x,rv=rr.x;vec2 q=wp.xz-vec2(0.,PRM.x);vec3 V=normalize(EYE.xyz-wp),N=normalize(gn),al,add=vec3(0.);
  vec4 n1=texture(uNoise,q*.033),n2=texture(uNoise,q*.23),n3=texture(uNoise,vec2(q.x*.8+q.y*.6,q.y*.8-q.x*.6)*.29+.17);float sh=shadowAt(wp+vec3(0.,.05,0.)),fw=length(fwidth(q)),ax=abs(lp.x);bool mk=K>.5&&K<2.5;
  if(rv<0.){ // 넓고 잔잔한 물. uG = (무지개다리의 z, 1이면 비친다)
    float d=-rv;vec4 a=texture(uNoise,vec2(q.x*.045,(q.y+t*1.1)*.026)),b=texture(uNoise,vec2(q.x*.19,(q.y+t*2.2)*.070)),c=texture(uNoise,vec2(q.x*.47,(q.y+t*3.0)*.19));
    al=mix(vec3(.105,.190,.130)*(.75+.5*n3.a),vec3(.010,.092,.118),smoothstep(.05,2.4,d+(n2.a-.5)*.6));al=mix(al,vec3(.022,.165,.190),smoothstep(.5,.8,a.b)*.55);
    float fo=smoothstep(.30,.0,d+(c.a-.5)*.6)*.32+smoothstep(.60,.78,b.a*.7+c.a*.3)*(.10+.85*uO.w);fo=clamp(fo,0.,1.);al=mix(al,vec3(.55,.62,.64)*(.75+.35*c.a),fo);
    vec2 s=(a.rg-.5)*.13+(b.rg-.5)*.17;vec3 Nw=normalize(vec3(-s.x,1.,-s.y)),R=reflect(-V,Nw);float fr=(.12+.66*pow(1.-max(dot(Nw,V),0.),4.))*(1.-fo),sp=max(dot(normalize(V+SDIR.xyz),Nw),0.);
    vec3 rc=mix(sky(R),vec3(.16,.150,.105),smoothstep(3.2,.2,d)*.62);if(uG.y>.5&&wp.z>uG.x){vec3 r=reflect(-V,normalize(vec3(-s.x*.30,1.,-s.y*.30))),h=wp+r*((uG.x-wp.z)/min(r.z,-.05));float x=h.x,y=h.y-PRM.y,ar=abs(x)<5.7?8.3*sqrt(1.-x*x/32.49):0.,k=smoothstep(-.25,.25,y-ar)*smoothstep(.25,-.25,y-10.4+min(7.6,.052*x*x));rc=mix(rc,vec3(.33,.30,.25),k);fr=mix(fr,.26*(1.-fo),k);al*=1.-.30*k;}
    add=rc*fr*(.5+.5*sh)+SCOL.rgb*sh*(pow(sp,700.)*.55+pow(sp,60.)*.035)*(1.-fo);N=vec3(0.,1.,0.);al*=.62+.38*sh;}
  else{float m=n1.a+(n2.a-.5)*.5;vec3 gs=mix(vec3(.055,.125,.020),vec3(.150,.225,.048),clamp(m,0.,1.))*(.66+.62*n3.a);al=gs;
    if((K<.5&&ax>14.7||K>2.5&&ax>29.3)&&ax<51.3&&lp.y>5.&&lp.y<75.&&(K>.5||lp.y>21.&&lp.y<53.||ax>22.)){ // 네모반듯한 논 : 한여름이라 벼가 짙푸르다
      const vec2 S=vec2(7.32,14.);vec2 u=vec2(ax-14.66,lp.y-5.),c=floor(u/S),e=u-c*S;float h=hs(int(c.x)+(lp.x>0.?7:0),int(c.y),8),dk=min(min(e.x,S.x-e.x),min(e.y,S.y-e.y)),bn=smoothstep(.46,.32,dk+(n2.a-.5)*.08);float rw=mix(.55,smoothstep(.08,.42,abs(fract(e.x*2.4+(n2.r-.5)*.3)-.5)),smoothstep(1.2,.35,fw*2.4));
      al=mix(vec3(.030,.080,.018),mix(vec3(.085,.215,.030),vec3(.150,.270,.040),h),rw)*(.72+.5*n3.a+.25*smoothstep(.4,.7,n1.b));al=mix(al,gs*1.05,bn);}
    if(K>2.5&&ax>18.&&ax<22.5){ // 텃밭
      float rw=smoothstep(.12,.40,abs(fract(q.y*.95)-.5));al=mix(vec3(.17,.115,.065)*(.7+.6*n3.a),mix(vec3(.07,.17,.03),vec3(.14,.25,.05),n2.a),rw*step(.32,n2.b+n3.b*.4));}
    float rd=mk?smoothstep(1.5,2.1,rv+(n2.a-.5)*.7)*smoothstep(17.5,15.8,rv+(n1.a-.5)*3.):smoothstep(2.35,2.6,rv)*smoothstep(5.05,4.8,rv);
    vec3 so=mk?mix(vec3(.235,.180,.110),vec3(.320,.255,.165),n1.a)*(.70+.5*n2.a)*(.88+.24*n3.b):vec3(.300,.285,.245)*(.78+.32*n2.a)*(fw<.25?1.-.35*smoothstep(.985,.995,fract(q.y*.25)):1.);
    if(K>2.5){float yd=smoothstep(9.,9.8,rv+(n2.a-.5)*1.2)*smoothstep(14.4,13.4,rv+(n2.a-.5)*1.2);so=mix(so,vec3(.34,.28,.195)*(.72+.5*n2.a),yd);rd=max(rd,yd);}
    al=mix(al,so,rd);
    // 둑 : 돌로 쌓은 벽
    if(rv<1.25){vec2 u=vec2(q.y*1.05,rv*2.9);u.x+=.5*mod(floor(u.y),2.)+(n2.r-.5)*.1;vec2 c=floor(u),f=fract(u);float h=hs(int(c.x),int(c.y),5),e=min(min(f.x,1.-f.x)*1.0,min(f.y,1.-f.y)*.55),k=mix(1.,smoothstep(.015,.075,e),smoothstep(.9,.3,fw));vec3 st=mix(vec3(.165,.155,.135),vec3(.345,.325,.280),h)*(.72+.5*n3.a);st=mix(st,vec3(.075,.105,.035),smoothstep(.40,.0,rv)*.6);st=mix(vec3(.055,.05,.04),st,k);al=mix(st,al,smoothstep(1.05,1.22,rv+(n2.a-.5)*.2));}
    // 둑 위의 꽃
    float fz=smoothstep(1.2,1.4,rv)*smoothstep(2.4,2.0,rv)*(1.-rd);if(fz>0.&&fw<.35){vec2 g=q*2.9,i=floor(g);float h=hs(int(i.x),int(i.y),31);vec2 j=fract(g)-.5-vec2(fract(h*17.)-.5,fract(h*41.)-.5)*.5;vec3 fc=h<.6?vec3(.62,.10,.26):h<.8?vec3(.62,.60,.50):vec3(.62,.42,.05);al=mix(al,fc,smoothstep(.30,.14,length(j))*step(.45,h)*fz);}
    float cn=smoothstep(50.,54.,ax+(n2.a-.5)*3.);if(cn>0.){vec2 u=vec2(q.x+(wp.y+6.)*sign(lp.x)*.7*step(16.,abs(lp.x)),q.y)*.46,k0=floor(u),f=fract(u),db=vec2(0.);float bs=9.,hh=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(float(x),float(y));float w=hs(int(k0.x+c.x),int(k0.y+c.y),3);vec2 e=c+.5+.72*(vec2(w,fract(w*57.))-.5)-f;float r=dot(e,e)*(1.25-.6*fract(w*13.));if(r<bs){bs=r;hh=w;db=e;}}
      float fd=smoothstep(1.4,.45,fw);vec3 c=leafC(mix(.45,fract(hh*7.)*.95,fd)+(n1.a-.5)*.7);c*=mix(.52,(.30+.75*smoothstep(.28,.72,n3.a)+.18*n3.b)*(1.-.80*smoothstep(.10,.46,bs+(n3.b-.5)*.30)),fd);al=mix(al,c,cn);N=normalize(mix(N,normalize(N+vec3(-db.x,0.,-db.y)*1.4+vec3(n3.r-.5,0.,n3.g-.5)*.7),cn));}}
  vec3 am=mix(vec3(.05,.07,.06)+HOR.rgb*.10,SKLO.rgb*.50+SKHI.rgb*.62,N.y*.5+.5),col=al*(LCOL.rgb*max(dot(N,LDIR.xyz),0.)*sh+am)+add;
  o=vec4(fog(col,wp),1.);}`],
marsh:[`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;uniform vec4 uO;out vec3 wp,gn;out vec2 lp,rr;void main(){lp=aP.xz;rr=aU;wp=aP+vec3(0.,uO.y,uO.z);gn=aN;gl_Position=VP*vec4(wp,1.);}`,
`in vec3 wp,gn;in vec2 lp,rr;uniform vec4 uO;out vec4 o;
float hs(int a,int b,int c){uint x=uint(a)*374761393u+uint(b)*668265263u+uint(c)*1274126177u;x=(x^(x>>13u))*1103515245u;return float((x^(x>>16u))&65535u)/65535.;}
void main(){float t=EYE.w,K=uO.x,rv=rr.x,dn=rr.y;vec2 q=wp.xz-vec2(0.,PRM.x);vec3 V=normalize(EYE.xyz-wp),N=normalize(gn),al,add=vec3(0.);
  vec4 n1=texture(uNoise,q*.033),n2=texture(uNoise,q*.23),n3=texture(uNoise,vec2(q.x*.8+q.y*.6,q.y*.8-q.x*.6)*.29+.17);float sh=shadowAt(wp+vec3(0.,.05,0.)),fw=length(fwidth(q)),ax=abs(lp.x);
  if(rv<0.){ // 노을을 담은 넓은 물길
    float d=-rv;vec4 a=texture(uNoise,vec2(q.x*.045,(q.y+t*1.3)*.026)),b=texture(uNoise,vec2(q.x*.19,(q.y+t*2.4)*.070)),c=texture(uNoise,vec2(q.x*.47,(q.y+t*3.2)*.19));
    al=mix(vec3(.095,.075,.055)*(.8+.4*n3.a),vec3(.012,.040,.066),smoothstep(.05,2.2,d+(n2.a-.5)*.7));
    float fo=smoothstep(.22,.0,d+(c.a-.5)*.5)*.22+smoothstep(.62,.80,b.a*.7+c.a*.3)*(.06+.95*uO.w);fo=clamp(fo,0.,1.);al=mix(al,vec3(.62,.52,.46)*(.75+.35*c.a),fo);
    vec2 s=(a.rg-.5)*.10+(b.rg-.5)*.14+(c.rg-.5)*.05;vec3 Nw=normalize(vec3(-s.x,1.,-s.y)),R=reflect(-V,Nw);R=normalize(vec3(R.x,abs(R.y)*.55,R.z));float fr=(.24+.70*pow(1.-max(dot(Nw,V),0.),3.))*(1.-fo),sp=max(dot(normalize(V+SDIR.xyz),normalize(vec3(-s.x*1.6,1.,-s.y*1.1))),0.);
    add=mix(sky(R),vec3(.17,.115,.055),smoothstep(3.4,.2,d)*.45)*fr*(.6+.4*sh)+SCOL.rgb*(pow(sp,900.)*.9+pow(sp,70.)*.30+pow(sp,14.)*.10)*(1.-fo);N=vec3(0.,1.,0.);al*=.62+.38*sh;}
  else{
    // 갯벌 : 젖어 번들거리고, 가는 물골이 핏줄처럼 갈라진다
    float r1=texture(uNoise,q*.0165+.31).a,r2=texture(uNoise,q*.041+n1.rg*.05).a,cr=max(smoothstep(.040,.006,abs(r1-.50)),smoothstep(.028,.004,abs(r2-.49))*.8)*smoothstep(58.,52.,ax),wet=clamp(max(cr,smoothstep(2.6,.2,rv+(n2.a-.5)*1.4)),0.,1.);
    al=mix(vec3(.170,.125,.090),vec3(.070,.056,.050),wet)*(.72+.42*n2.a+.24*n3.b);
    // 붉은 칠면초
    float rz=smoothstep(.40,.54,n1.b*.75+n2.b*.25+(K>.5&&K<1.5?.10:0.))*smoothstep(2.6,4.4,rv+(n2.a-.5)*2.)*(1.-cr);al=mix(al,mix(vec3(.24,.022,.050),vec3(.56,.085,.075),clamp(n3.a*.9+n2.a*.3-.1,0.,1.))*(.70+.5*n3.b),rz*.92);
    float gm=wet*(1.-rz)*(1.-.55*cr);
    if(K>2.5&&lp.x>23.&&lp.x<64.&&lp.y>5.&&lp.y<75.){ // 염전 : 네모반듯한 소금밭이 하늘을 비춘다
      const vec2 S=vec2(8.2,11.667);vec2 u=vec2(lp.x-23.,lp.y-5.),c=floor(u/S),e=u-c*S;float h=hs(int(c.x),int(c.y),8),dk=min(min(e.x,S.x-e.x),min(e.y,S.y-e.y)),bn=smoothstep(.55,.40,dk+(n2.a-.5)*.06);al=mix(mix(vec3(.10,.085,.080),vec3(.42,.40,.38),smoothstep(.55,.75,h+n2.a*.3)),vec3(.215,.165,.120)*(.7+.5*n2.a),bn);gm=(1.-bn)*1.6;rz=0.;cr=0.;}
    // 갈대밭 : 속은 빽빽한 금빛 이삭, 옆은 어두운 줄기
    float rm=smoothstep(.30,.55,dn+(n2.a-.5)*.45),st=texture(uNoise,vec2((q.x-q.y)*.85,wp.y*.12+(q.x+q.y)*.05)).a,tp=smoothstep(.45,.85,N.y);
    vec3 rc=mix(vec3(.105,.088,.026),vec3(.270,.180,.058),clamp(n3.a*1.1+n2.a*.5-.3,0.,1.));rc=mix(rc,vec3(.46,.31,.145),smoothstep(.56,.78,n3.b*.5+n2.b*.35+n1.a*.2)*tp*.85);rc=mix(mix(vec3(.060,.062,.022),vec3(.235,.185,.075),st),rc,tp);al=mix(al,rc,rm);gm*=1.-rm;
    // 둑 너머의 가을 들판과 낮은 산
    if(ax>58.){float dk=smoothstep(58.,60.,ax)*smoothstep(68.,66.,ax);vec3 g=mix(vec3(.140,.135,.040),vec3(.240,.200,.070),n2.a);if(ax>67.&&ax<118.){vec2 u=vec2(ax-67.,lp.y)/vec2(10.2,16.),c=floor(u),e=(u-c)*vec2(10.2,16.);float h=hs(int(c.x),int(c.y)+(lp.x>0.?9:0),4),b=min(min(e.x,10.2-e.x),min(e.y,16.-e.y));g=mix(mix(vec3(.36,.255,.070),vec3(.28,.215,.085),h)*(.62+.4*n3.a),g*.8,smoothstep(.5,.3,b));}
      if(ax>118.)g=mix(g,mix(vec3(.050,.060,.028),vec3(.120,.105,.042),n2.a*.7+n1.a*.4),smoothstep(112.,150.,ax+(n1.a-.5)*24.));al=mix(al,g,smoothstep(58.,59.5,ax));gm=0.;}
    if(gm>0.){vec2 s=(n2.rg-.5)*.16*(1.-min(gm,1.)*.75);vec3 Nw=normalize(vec3(-s.x,1.,-s.y)),R=reflect(-V,Nw);R=normalize(vec3(R.x,abs(R.y)*.5,R.z));float f=(.10+.52*pow(1.-max(dot(Nw,V),0.),3.)+.30*max(gm-1.,0.))*min(gm,1.);float sp=max(dot(normalize(V+SDIR.xyz),Nw),0.);add+=sky(R)*f*(.55+.45*sh)+SCOL.rgb*(pow(sp,300.)*.30+pow(sp,50.)*.05)*min(gm,1.);}}
  vec3 am=mix(vec3(.05,.07,.06)+HOR.rgb*.10,SKLO.rgb*.50+SKHI.rgb*.62,N.y*.5+.5),col=al*(LCOL.rgb*max(dot(N,LDIR.xyz),0.)*sh+am)+add;
  o=vec4(fog(col,wp),1.);}`],
coast:[`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;uniform vec4 uO;out vec3 wp,gn;out vec2 lp,rr;void main(){lp=aP.xz;rr=aU;wp=aP+vec3(0.,uO.y,uO.z);gn=aN;gl_Position=VP*vec4(wp,1.);}`,
// 밤바다와 뭍 : rr.x = 물가까지의 거리(물에서는 음수), rr.y = 1이면 마을 터. uG = 등대 불빛 (x, z, 각도, 세기)
`in vec3 wp,gn;in vec2 lp,rr;uniform vec4 uO,uG;out vec4 o;
void main(){float t=EYE.w,rv=rr.x;vec2 q=wp.xz-vec2(0.,PRM.x);vec3 V=normalize(EYE.xyz-wp),N=normalize(gn),al,add=vec3(0.);
  vec4 n1=texture(uNoise,q*.033),n2=texture(uNoise,q*.23),n3=texture(uNoise,vec2(q.x*.8+q.y*.6,q.y*.8-q.x*.6)*.29+.17);float sh=shadowAt(wp+vec3(0.,.05,0.));
  if(rv<0.&&wp.y<-15.6){float d=-rv;vec4 a=texture(uNoise,q*vec2(.024,.017)+vec2(t*.005,t*.010)),b=texture(uNoise,q.yx*vec2(.060,.072)+vec2(t*.016,-t*.007)),c=texture(uNoise,q*vec2(.17,.21)+vec2(-t*.016,t*.030));
    float hg=a.b*.5+b.b*.35+c.b*.15;al=mix(vec3(.004,.020,.048),vec3(.012,.066,.112),smoothstep(.36,.68,hg));al=mix(al,vec3(.016,.120,.140),smoothstep(6.5,.2,d+(n2.a-.5)*2.)*.75);
    float ln=sin(d*1.9+t*1.5+n1.a*9.+b.b*3.)*.5+.5,fo=smoothstep(.70,.98,ln)*smoothstep(4.6,.4,d)*.42+smoothstep(.75,.0,d+(c.a-.5)*1.1)*.75+smoothstep(.60,.72,hg)*smoothstep(.50,.66,c.a)*(.42+.9*uO.w);fo=clamp(fo,0.,1.);
    vec2 s=(a.rg-.5)*.30+(b.rg-.5)*.28+(c.rg-.5)*.16;s/=1.+length(wp-EYE.xyz)*.006;vec3 Nw=normalize(vec3(-s.x,1.,-s.y)),R=reflect(-V,Nw);R.y=abs(R.y);float fr=(.05+.90*pow(1.-max(dot(Nw,V),0.),4.))*(1.-fo);
    vec3 hv=normalize(V+SDIR.xyz);float sp=max(dot(hv,normalize(vec3(-s.x*1.5,1.,-s.y*1.1))),0.);
    add=sky(R)*fr+SCOL.rgb*vec3(1.05,1.05,.95)*(pow(sp,700.)*1.15+pow(sp,110.)*.20+pow(sp,16.)*.045)*(1.-fo);N=vec3(0.,1.,0.);al=mix(al,vec3(.62,.72,.80),fo*.80);
    if(uG.w>0.){vec2 e=wp.xz-uG.xy,u=vec2(cos(uG.z),sin(uG.z));float l=dot(e,u),w=abs(dot(e,vec2(-u.y,u.x)))/(1.2+l*.085);add+=uG.w*step(0.,l)*exp(-w*w*2.2)*exp(-l*.012)*vec3(1.,.82,.46)*(.07+.60*pow(hg,3.)+.16*c.a+.25*fo);}}
  else{float st=smoothstep(.80,.55,N.y),y=wp.y+16.;vec2 u=vec2((q.x-q.y)*.45,y*.35);float ck=texture(uNoise,u*vec2(.62,.16)).a,cv=texture(uNoise,u*vec2(1.7,.42)+.3).a;
    vec3 rk=mix(vec3(.105,.100,.105),vec3(.300,.280,.255),clamp(ck*.8+cv*.5-.15,0.,1.))*(.62+.55*n3.a);rk*=mix(.45,1.,smoothstep(.0,1.6,y+(n2.a-.5)));
    vec3 gs=mix(vec3(.035,.075,.030),vec3(.095,.150,.050),clamp(n2.a*.8+n3.b*.5-.15,0.,1.));al=mix(gs,rk,max(st*smoothstep(7.,5.,rv),smoothstep(4.4,3.2,rv+(n2.a-.5)*1.8)));
    if(rr.y>.5)al=mix(al,vec3(.27,.26,.25)*(.72+.45*n2.a),(1.-st)*smoothstep(1.0,2.0,rv));}
  vec3 am=mix(vec3(.05,.07,.06)+HOR.rgb*.10,SKLO.rgb*.50+SKHI.rgb*.62,N.y*.5+.5),col=al*(LCOL.rgb*max(dot(N,LDIR.xyz),0.)*(.35+.65*sh)+am*1.25)+add;
  o=vec4(fog(col,wp),1.);}`],
sky:[`out vec2 nd;uniform mat4 uInv;out vec3 rd;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);nd=p;vec4 a=uInv*vec4(p,1.,1.);rd=a.xyz/a.w-EYE.xyz;gl_Position=vec4(p,1.,1.);}`,
`in vec2 nd;in vec3 rd;out vec4 o;void main(){vec3 d=normalize(rd),c=sky(d);float az=atan(d.x,d.z),s=dot(d,SDIR.xyz);if(az<-1.5708)az+=6.28318;
  vec2 sp=vec2(az*9.,d.y*22.);vec2 id=floor(sp*7.),f=fract(sp*7.)-.5;float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5);c+=smoothstep(.12,.0,length(f-vec2(h-.5,fract(h*91.)-.5)*.6))*step(.93,h)*smoothstep(.12,.5,d.y)*1.2*(SKLO.w>.0&&SKLO.w<.76?0.:1.)*(.6+.4*sin(EYE.w*3.+h*90.))*(1.-min(SDIR.w,1.)*smoothstep(.25,.4,SKHI.b));
  if(SDIR.w>3.5){vec2 sq=vec2(az*8.,d.y*17.);for(int i=0;i<3;i++){float k=float(i);vec2 a=sq*(2.6+k*2.7)+k*3.3,j=floor(a),e=fract(a)-.5;float u=fract(sin(dot(j,vec2(41.3,289.1)))*43758.5);c+=mix(vec3(.7,.85,1.3),vec3(1.2,1.,.75),step(.7,fract(u*77.)))*smoothstep(.075+.10*fract(u*71.)*fract(u*71.),.0,length(e-(vec2(fract(u*31.),fract(u*57.))-.5)*.6))*step(.84,u)*smoothstep(.02,.25,d.y)*(.35+.9*fract(u*13.))*(1.-.7*smoothstep(.25,.6,HOR.r));}float mw=exp(-pow((az*.55+d.y*.9-.28)/.20,2.)),mn=texture(uNoise,vec2(az*.8,d.y*1.3)).a;c+=mix(vec3(.10,.13,.32),vec3(.34,.38,.56),mn)*mw*smoothstep(.30,.75,mn)*.55*smoothstep(.02,.25,d.y);}
  vec3 su=mix(vec3(1.5,.42,.13),vec3(1.6,.86,.22),smoothstep(-.02,.17,d.y));su=mix(su,vec3(1.75,.74,.20),SKLO.w);if(SCOL.w>.5)su=vec3(1.42,1.34,1.10)*(.72+.42*smoothstep(.62,.36,texture(uNoise,vec2(d.x,d.y)*1.7+.21).a));c=mix(c,su,smoothstep(.98960,.98990,s)*step(SDIR.w,.5));if(SDIR.w>3.5){vec3 mr=normalize(cross(vec3(0.,1.,0.),SDIR.xyz)),mu=cross(SDIR.xyz,mr);vec2 mp=vec2(dot(d,mr),dot(d,mu))*step(0.,s);float mk=smoothstep(.36,.62,texture(uNoise,mp*4.4+vec2(.31,.62)).a*.7+texture(uNoise,mp*11.).a*.3),md=length(mp);c=mix(c,vec3(1.55,1.46,1.16)*mix(1.06,.60,mk)*(1.-.22*smoothstep(.02,.060,md)),smoothstep(.0610,.0592,md)*step(0.,s));c+=vec3(.42,.50,.66)*exp(-md*9.)*.42*step(0.,s);}else if(SDIR.w>.5)c+=SCOL.rgb*vec3(1.,1.1,1.25)*(smoothstep(.99800,.99880,s)*.9+pow(max(s,0.),420.)*.35); // 해, 밤에는 달
  float cl=texture(uNoise,vec2(az*.32+EYE.w*.0009,d.y*2.1)).a*.6+texture(uNoise,vec2(az*.9,d.y*7.)).a*.4;c=mix(c,HOR.rgb*1.25+SCOL.rgb*.09,smoothstep(.5,.72,cl)*smoothstep(.0,.05,d.y)*smoothstep(.42,.1,d.y)*.6);
  if(SDIR.w<3.5)for(int i=0;i<2;i++){float k=float(i),n=texture(uNoise,vec2(az*(.21+k*.17)+k*.37,.13+k*.4)).a,r=texture(uNoise,vec2(az*(1.3+k*.6),.7)).a,m=((n-.40)*(.42-k*.16)+(r-.5)*.03+.012)*(1.-SKLO.w);c=mix(c,mix(HOR.rgb*vec3(.60,.72,.74),mix(SKLO.rgb,HOR.rgb,.3)*.75,k),smoothstep(-.0015,.0015,m-d.y)*(.72+k*.2));}
  if(SDIR.w>3.5){for(int i=0;i<2;i++){float k=float(i),n=texture(uNoise,vec2(az*(.26+k*.13)+k*.37+.22,.13+k*.4)).a,r=texture(uNoise,vec2(az*(1.5+k*.7),.7)).a,m=(n-.50)*(.20-k*.07)+(r-.5)*.018;c=mix(c,mix(vec3(.022,.046,.090),vec3(.010,.022,.046),k),smoothstep(-.0012,.0012,m-d.y));}
    vec2 lq=vec2(az*150.+floor(d.y*240.)*.37,d.y*240.),li=floor(lq),lf=fract(lq)-.5;float lh=fract(sin(dot(li,vec2(41.3,289.1)))*43758.5),tw=smoothstep(.50,.60,texture(uNoise,vec2(az*.62+.1,.31)).a);c+=mix(vec3(1.7,1.0,.42),vec3(.75,1.2,1.5),step(.82,fract(lh*37.)))*smoothstep(.42,.05,length(lf))*step(.90,lh)*tw*step(.0,d.y)*smoothstep(.024,.004,d.y)*1.5;}
  o=vec4(mix(c,HOR.rgb,smoothstep(.012,-.01,d.y)),1.);}`],
rib:[`layout(location=0) in vec3 aP;layout(location=1) in vec4 aC;layout(location=2) in float aS;out vec4 vc;out float vs;out vec3 wp;void main(){vc=aC;vs=aS;wp=aP;gl_Position=VP*vec4(aP,1.);}`,
`in vec4 vc;in float vs;in vec3 wp;out vec4 o;void main(){float e=max(0.,1.-vs*vs);if(vc.a<0.){float k=pow(e,1.6);o=vec4(vc.rgb*k,0.);}else{float k=smoothstep(0.,.35,e);o=vec4(vc.rgb*k*vc.a,k*vc.a);}}`],
spr:[`const vec2 Q[4]=vec2[4](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.));layout(location=0) in vec4 aP;layout(location=1) in vec4 aC;layout(location=2) in vec4 aK;out vec2 q;out vec4 vc;flat out vec2 kd;
void main(){q=Q[gl_VertexID];vc=aC;kd=vec2(aK.x,aK.w);float c=cos(aK.y),s=sin(aK.y);vec3 X=RGT.xyz*c+UPV.xyz*s,Y=-RGT.xyz*s+UPV.xyz*c;
  vec3 p=aP.xyz+(X*q.x*aK.z+Y*q.y)*aP.w;gl_Position=VP*vec4(p,1.);}`,
`in vec2 q;in vec4 vc;flat in vec2 kd;out vec4 o;void main(){float r=length(q);int k=int(kd.x+.5);if(k!=4&&r>1.)discard;
  if(k==0){float g=exp(-r*r*5.)-.0067;o=vec4(vc.rgb*g*vc.a,0.);}
  else if(k==1){float co=smoothstep(.40,.27,r),rg=smoothstep(.76,.66,r),ou=smoothstep(.92,.80,r);vec3 c=mix(vc.rgb*.06,vc.rgb,rg);c=mix(c,vec3(1.25,1.16,1.02),co);float gl=exp(-r*r*3.)*.22*smoothstep(1.,.8,r);o=vec4(c*ou+vc.rgb*gl,ou);}
  else if(k==2){float w=max(.02,kd.y),e=smoothstep(w,0.,abs(r-(1.-w)));o=vec4(vc.rgb*e*e*vc.a,0.);}
  else if(k==3){float sd=floor(kd.y),n=texture(uNoise,q*.11+vec2(sd*.37,sd*.19)).a*.62+texture(uNoise,q*.31+vec2(sd*.13,sd*.41)).a*.38,ag=fract(kd.y),a=smoothstep(.30+ag*.36,.62+ag*.3,n+(1.-r)*.42)*smoothstep(1.,.65,r)*vc.a;o=vec4(vc.rgb*(.55+.9*n)*a,a);}
  else if(k==4){float y=q.y*q.y,e=exp(-y*9.)*smoothstep(1.,.2,abs(q.x)),w=exp(-y*46.)*smoothstep(.9,.0,abs(q.x));o=vec4((vc.rgb*e+vec3(1.6)*w*max(vc.r,max(vc.g,vc.b))*.4)*vc.a,0.);}
  else if(k==6){float n=texture(uNoise,q*vec2(.13,.20)+vec2(kd.y*.37-EYE.w*.9,kd.y*.19)).a,h=sqrt(max(0.,1.-q.x*q.x))*mix(.30,.85,smoothstep(-1.,.55,q.x)),d=abs(q.y+(n-.5)*.5*(1.-q.x))/max(h,.01),e=smoothstep(1.05,.05,d+(n-.45)*1.1)*smoothstep(1.,.75,abs(q.x));o=vec4((vc.rgb*e+vec3(.75,.42,.07)*vc.r*pow(e,3.)*smoothstep(-.6,.6,q.x))*vc.a,0.);}
  else if(k==7){float e=smoothstep(1.,.95,r),rim=pow(r,5.)*e,h=exp(-dot(q-vec2(-.42,.46),q-vec2(-.42,.46))*26.),b=smoothstep(.5,1.,sin(q.y*9.+q.x*4.+EYE.w*3.)*.5+.5)*r*r*.25*e;o=vec4(vc.rgb*(rim*1.1+.05*e+b)*vc.a+vec3(1.4)*h*vc.a*.6,0.);}
  else{float y=q.y*q.y*(1.+3.*smoothstep(.0,1.,q.x)),b=smoothstep(1.,.78,y+q.x*q.x),w=smoothstep(.42,.12,y+q.x*q.x*.8);o=vec4((vc.rgb*b*1.2+vec3(2.2)*w)*vc.a,b*.6);}}`],
down:[`out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,
`in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;uniform float uTh;void main(){vec3 c=texture(uT,uv).rgb*4.;c+=texture(uT,uv+uPx).rgb+texture(uT,uv-uPx).rgb+texture(uT,uv+vec2(uPx.x,-uPx.y)).rgb+texture(uT,uv-vec2(uPx.x,-uPx.y)).rgb;c/=8.;
  if(uTh>0.){float l=max(c.r,max(c.g,c.b));c=min(c,vec3(9.))*smoothstep(uTh,uTh*2.2,l);}o=vec4(c,1.);}`],
up:[0,`in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;uniform float uTh;void main(){vec2 p=uPx;vec3 c=(texture(uT,uv+vec2(p.x,p.y)).rgb+texture(uT,uv+vec2(-p.x,p.y)).rgb+texture(uT,uv+vec2(p.x,-p.y)).rgb+texture(uT,uv-p).rgb)*2.+texture(uT,uv+vec2(p.x*2.,0.)).rgb+texture(uT,uv-vec2(p.x*2.,0.)).rgb+texture(uT,uv+vec2(0.,p.y*2.)).rgb+texture(uT,uv-vec2(0.,p.y*2.)).rgb;o=vec4(c/12.*uTh,1.);}`],
post:[0,`in vec2 uv;out vec4 o;uniform sampler2D uT,uB;uniform vec4 uW[4];uniform vec4 uP;void main(){vec2 u=uv;
  for(int i=0;i<4;i++){if(uW[i].w<=0.)continue;vec2 d=uv-uW[i].xy;d.x*=uP.x;float r=length(d),k=(r-uW[i].z)/.045;if(abs(k)<1.)u-=d/max(r,1e-3)*vec2(1./uP.x,1.)*(1.-k*k)*k*uW[i].w;}
  vec3 c=texture(uT,u).rgb;if(uP.z>0.){vec2 s=(uv-.5)*uP.z;c.r=texture(uT,u+s).r;c.b=texture(uT,u-s).b;}
  c+=texture(uB,u).rgb*.85;c*=uP.y;vec3 x=c*.82;c=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
  c=pow(c,vec3(1./2.2));vec2 v=uv-.5;c*=1.-dot(v,v)*.52;c=mix(c,c*c*(3.-2.*c),.22);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);o=vec4(mix(c,vec3(1.),uP.w)+(n-.5)/200.,1.);}`]};
SHADERS.up[0]=SHADERS.post[0]=SHADERS.down[0];

// 비치는 물체 : 점점이 뚫어 그린다. 숲처럼 겹쳐 그리는 것이 많은 모형까지 느려지지 않도록, GFX.al이 1보다 작은 것이 든 모형만 이 셰이더로 그린다
SHADERS.obd=[SHADERS.obj[0],SHADERS.obj[1].replace('void main(){','void main(){if(fract(52.983*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))>=tn.a)discard;')];
const GFX={al:1,q:2,meshes:[],spr:[[],[],[]],nS:0,rib:new Float32Array(9*26000),nR:0,waves:[],tiles:[],flash:0,chroma:0,expo:1,gk:0};
(()=>{let gl,cv,P={},ubo,frame=new Float32Array(16*2+4*12+48),noise,alb,mat,quad,sh,scene,bloom=[],fmt,ribVAO,ribBuf,sprVAO,sprBuf,sprA=new Float32Array(12*5200),W=0,H=0;
  const prog=(n,v,f)=>{const p=gl.createProgram(),lib=/uNoise|uShadow|sky\(|fog\(/.test(f);for(const[t,s]of[[gl.VERTEX_SHADER,GLSL_FRAME+v],[gl.FRAGMENT_SHADER,GLSL_FRAME+(lib?GLSL_LIB:'')+f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(n+': '+gl.getShaderInfoLog(o));gl.attachShader(p,o)}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(n+': '+gl.getProgramInfoLog(p));const u={p},b=gl.getUniformBlockIndex(p,'Frame');if(b!==gl.INVALID_INDEX)gl.uniformBlockBinding(p,b,0);gl.useProgram(p);
    for(const[k,i]of[['uNoise',0],['uShadow',1],['uAlb',2],['uMat',3],['uT',4],['uB',5]]){const l=gl.getUniformLocation(p,k);if(l)gl.uniform1i(l,i)}for(const k of['uInv','uPx','uTh','uP','uW','uO','uG'])u[k]=gl.getUniformLocation(p,k);return u};
  const tex=(unit,min,mag,wrap)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);return t};
  // 이어 붙여도 이음새가 없는 잡음 : RG 물결 기울기, B 물결 높이, A 구름
  const makeNoise=()=>{const N=256,lat=(p,s)=>{let x=s*7919+1;const a=new Float32Array(p*p).map(()=>(x=(x*16807)%2147483647)/2147483647);return(u,v)=>{const i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,F=f*f*(3-2*f),G=g*g*(3-2*g),q=(a,b)=>((a%p)+p)%p+(((b%p)+p)%p)*p;return mix(mix(a[q(i,j)],a[q(i+1,j)],F),mix(a[q(i,j+1)],a[q(i+1,j+1)],F),G)}},
      fbm=(b,o,s,w)=>{const L=[...Array(o)].map((_,i)=>lat(b<<i,s+i)),h=new Float32Array(N*N);let lo=9,hi=-9;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,k=1;for(let i=0;i<o;i++){const c=b<<i,n=L[i](x/N*c,y/N*c);v+=k*(w?1-Math.abs(n*2-1):n);k*=.5}h[y*N+x]=v;lo=Math.min(lo,v);hi=Math.max(hi,v)}return h.map(v=>(v-lo)/(hi-lo))};
    const w=fbm(5,5,3,0),c=fbm(4,6,40,0),d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,g=(a,b)=>w[((b+N)%N)*N+(a+N)%N];d[i*4]=clamp(127.5+(g(x+1,y)-g(x-1,y))*1100,0,255);d[i*4+1]=clamp(127.5+(g(x,y+1)-g(x,y-1))*1100,0,255);d[i*4+2]=w[i]*255;d[i*4+3]=c[i]*255}
    noise=tex(0,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.REPEAT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D)};
  const fbo=(t,at=gl.COLOR_ATTACHMENT0)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,at,gl.TEXTURE_2D,t,0);return f};
  const colorT=(w,h,un)=>{const t=tex(un,gl.LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);gl.texStorage2D(gl.TEXTURE_2D,1,fmt,w,h);return t};
  GFX.init=(canvas,atlas)=>{cv=canvas;gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)return false;GFX.gl=gl;
    gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_color_buffer_half_float');const an=gl.getExtension('EXT_texture_filter_anisotropic');
    fmt=gl.RGBA8;for(const f of[gl.RGBA16F,gl.R11F_G11F_B10F]){while(gl.getError());const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,8,8);const b=fbo(t),ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)==gl.FRAMEBUFFER_COMPLETE&&!gl.getError();gl.deleteFramebuffer(b);gl.deleteTexture(t);if(ok){fmt=f;break}}
    GFX.hdr=fmt!=gl.RGBA8;ubo=gl.createBuffer();gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bufferData(gl.UNIFORM_BUFFER,frame.byteLength,gl.DYNAMIC_DRAW);gl.bindBufferBase(gl.UNIFORM_BUFFER,0,ubo);
    for(const k in SHADERS)P[k]=prog(k,...SHADERS[k]);makeNoise();quad=gl.createVertexArray();
    alb=tex(2,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,atlas.c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,4);gl.generateMipmap(gl.TEXTURE_2D);if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
    mat=tex(3,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,atlas.m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,4);gl.generateMipmap(gl.TEXTURE_2D);
    for(const m of GFX.meshes){m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.v),gl.STATIC_DRAW);for(const[l,n,o]of[[0,3,0],[1,3,12],[2,2,24]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,32,o)}
      const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(m.t),gl.STATIC_DRAW);m.ib=gl.createBuffer();m.a=new Float32Array(24*m.cap);gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,m.a.byteLength,gl.DYNAMIC_DRAW);
      for(let i=0;i<6;i++){gl.enableVertexAttribArray(3+i);gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,96,i*16);gl.vertexAttribDivisor(3+i,1)}m.n=0}
    ribVAO=gl.createVertexArray();gl.bindVertexArray(ribVAO);ribBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ribBuf);gl.bufferData(gl.ARRAY_BUFFER,GFX.rib.byteLength,gl.DYNAMIC_DRAW);for(const[l,n,o]of[[0,3,0],[1,4,12],[2,1,28]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,32,o)}
    sprVAO=gl.createVertexArray();gl.bindVertexArray(sprVAO);sprBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);gl.bufferData(gl.ARRAY_BUFFER,sprA.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i,1)}
    gl.bindVertexArray(null);return true};
  // 화질 : 0 낮음, 1 보통, 2 높음
  GFX.resize=(cw,ch,dpr,q)=>{GFX.q=q;const k=Math.min(dpr,[1,1.5,2][q])*(q?1:.85),px=Math.sqrt(Math.min(1,[.8e6,1.6e6,4.2e6][q]/(cw*ch*k*k))),w=Math.max(2,Math.round(cw*k*px)),h=Math.max(2,Math.round(ch*k*px));if(w==W&&h==H&&scene&&scene.q==q)return;W=cv.width=w;H=cv.height=h;GFX.W=w;GFX.H=h;
    if(scene){for(const f of[scene.f,scene.mf,...bloom.map(b=>b.f)])if(f)gl.deleteFramebuffer(f);for(const t of[scene.t,...bloom.map(b=>b.t)])gl.deleteTexture(t);for(const r of[scene.c,scene.d])if(r)gl.deleteRenderbuffer(r)}
    if(!sh||sh.q!=q){if(sh){gl.deleteFramebuffer(sh.f);gl.deleteTexture(sh.t)}const n=[1024,1536,2048][q],t=tex(1,gl.LINEAR,gl.LINEAR,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,n,n);sh={q,n,t,f:fbo(t,gl.DEPTH_ATTACHMENT)}}
    const s={q};s.t=colorT(w,h,4);s.f=fbo(s.t);const ms=gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)||[],n=[0,2,4][q],sm=n?Math.max(0,...[...ms].filter(v=>v<=n)):0;s.sm=sm;s.d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,s.d);
    if(sm){gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,gl.DEPTH_COMPONENT24,w,h);s.c=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,s.c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,fmt,w,h);s.mf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,s.mf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,s.c)}
    else gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,s.d);GFX.ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)==gl.FRAMEBUFFER_COMPLETE;scene=s;GFX.samples=sm;
    bloom=[];let bw=w,bh=h;for(let i=0;i<[4,5,6][q]&&Math.min(bw,bh)>12;i++){bw=bw>>1;bh=bh>>1;const t=colorT(bw,bh,4);bloom.push({w:bw,h:bh,t,f:fbo(t)})}};
  // 물체 하나 놓기. ex=[번쩍임, 발광], tint=색 곱
  GFX.put=(m,mt,fl=0,em=0,tr=1,tg=1,tb=1)=>{if(m.n>=m.cap)return;const o=m.n++*24,a=m.a;a.set(mt,o);a[o+16]=fl;a[o+17]=em;a[o+18]=GFX.gk;a[o+20]=tr;a[o+21]=tg;a[o+22]=tb;a[o+23]=GFX.al;if(GFX.al<1)m.dz=1};
  // 빛점 : 종류 0 번짐, 1 적탄, 2 충격파, 3 연기, 4 빛줄기, 5 내 탄. layer 0 뒤, 1 중간, 2 맨 위
  GFX.sp=(L,x,y,z,s,r,g,b,a,k,rot=0,st=1,pr=0)=>{if(GFX.nS++<5000)GFX.spr[L].push(x,y,z,s,r,g,b,a,k,rot,st,pr)};
  // 띠 : pts=[[x,y,z],…], 폭과 색은 함수. a<0이면 빛으로 더한다
  GFX.ribbon=(pts,wid,col,eye)=>{const n=pts.length;if(n<2)return;const R=GFX.rib;let o=GFX.nR*8;if(o+(n*2+2)*8>R.length-64)return;const e=eye||GFX.eye;let f=1;
    for(let i=0;i<n;i++){const p=pts[i],a=pts[i?i-1:0],b=pts[i<n-1?i+1:i],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],vx=e[0]-p[0],vy=e[1]-p[1],vz=e[2]-p[2];let sx=dy*vz-dz*vy,sy=dz*vx-dx*vz,sz=dx*vy-dy*vx;const l=Math.hypot(sx,sy,sz)||1,t=i/(n-1),w=wid(t)/l,c=col(t);sx*=w;sy*=w;sz*=w;
      for(let s=-1;s<=1;s+=2){const rep=(i==0&&s<0&&GFX.nR)||(i==n-1&&s>0)?2:1;for(let k=0;k<rep;k++){R[o]=p[0]+sx*s;R[o+1]=p[1]+sy*s;R[o+2]=p[2]+sz*s;R[o+3]=c[0];R[o+4]=c[1];R[o+5]=c[2];R[o+6]=c[3];R[o+7]=s;o+=8;GFX.nR++}}}};
  // 땅 조각 : 만들 때 한 번만 올리고, 그릴 때는 tiles에 [조각, x, y, z, 좌우(1/-1)]를 넣는다
  GFX.ground=v=>{const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);for(const[l,n,o]of[[0,3,0],[1,3,12],[2,2,24]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,32,o)}gl.bindVertexArray(null);return{a,n:v.length/8}};
  GFX.clear=()=>{GFX.tiles.length=0;for(const m of GFX.meshes)m.n=m.dz=0;GFX.al=1;for(const a of GFX.spr)a.length=0;GFX.nS=GFX.nR=0};
  const inv4=m=>{const a=Array.from(m),r=[...Array(16)].map((_,i)=>i%5?0:1);for(let c=0;c<4;c++){let p=c;for(let i=c;i<4;i++)if(Math.abs(a[c*4+i])>Math.abs(a[c*4+p]))p=i;for(let j=0;j<4;j++){[a[j*4+c],a[j*4+p]]=[a[j*4+p],a[j*4+c]];[r[j*4+c],r[j*4+p]]=[r[j*4+p],r[j*4+c]]}const d=a[c*4+c];for(let j=0;j<4;j++){a[j*4+c]/=d;r[j*4+c]/=d}for(let i=0;i<4;i++)if(i!=c){const f=a[c*4+i];for(let j=0;j<4;j++){a[j*4+i]-=f*a[j*4+c];r[j*4+i]-=f*r[j*4+c]}}}return new Float32Array(r)};
  GFX.inv=inv4;
  // 카메라 준비. 게임 쪽에서 띠와 화면 좌표를 계산할 때도 쓴다
  GFX.camera=(eye,tgt,fov,asp,roll=0)=>{const up=norm3([Math.sin(roll),Math.cos(roll),-.0001]);const v=M4.look(eye,tgt,up);GFX.eye=eye;GFX.tgt=tgt;GFX.V=v;GFX.VP=M4.mul(M4.persp(fov,asp,1,1400),v);GFX.right=[v[0],v[4],v[8]];GFX.up=[v[1],v[5],v[9]]};
  GFX.project=(x,y,z)=>{const m=GFX.VP,w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5,(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5+.5]};
  const setF=(vp,E)=>{const f=frame;let o=0;const s=a=>{f.set(a,o);o+=a.length};s(vp);s(E.sm);s([...GFX.eye,E.time]);s([...E.ldir,E.grow||0]);s([...E.lcol,E.dark||0]);s([...E.sdir,E.land||0]);s([...E.scol,E.night?1:0]);s([...E.hi,0]);s([...E.lo,E.flat||0]);s([...E.hor,0]);s([E.scroll,E.sea,E.cloudY,E.fog]);s([E.cloud,GFX.q,GFX.q,Math.min(12,E.isl.length)]);s([...GFX.right,0]);s([...GFX.up,0]);for(const i of E.isl.slice(0,12))s(i);gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bufferSubData(gl.UNIFORM_BUFFER,0,f)};
  const meshes=sh=>{let dz=0;for(const m of GFX.meshes)if(m.n&&!(sh?m.ns:m.so)){if(!sh&&dz!=(m.dz|0))gl.useProgram(P[(dz=m.dz|0)?'obd':'obj'].p); // ns 그림자를 만들지 않음, so 그림자만 만듦, cu 뒷면을 그리지 않음
    if(m.cu)gl.enable(gl.CULL_FACE);gl.bindVertexArray(m.vao);gl.drawElementsInstanced(gl.TRIANGLES,m.t.length,gl.UNSIGNED_INT,0,m.n);if(m.cu)gl.disable(gl.CULL_FACE)}};
  GFX.render=E=>{if(gl.isContextLost()||!bloom.length)return;for(const m of GFX.meshes)if(m.n){gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,m.a,0,m.n*24)}
    if(GFX.nR){gl.bindBuffer(gl.ARRAY_BUFFER,ribBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,GFX.rib,0,GFX.nR*8)}
    let nS=0;const cut=[];for(const a of GFX.spr){sprA.set(a.length+nS*12>sprA.length?a.slice(0,sprA.length-nS*12):a,nS*12);cut.push(nS);nS=Math.min(sprA.length/12,nS+a.length/12)}if(nS){gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,sprA,0,nS*12)}
    // 그림자 : 해가 보는 방향에서 깊이만 그린다
    const c=E.shc,r=E.shr,le=[c[0]+E.ldir[0]*70,c[1]+E.ldir[1]*70,c[2]+E.ldir[2]*70];E.sm=M4.mul(M4.ortho(-r,r,-r,r,10,140),M4.look(le,c,[0,0,-1]));
    gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);setF(E.sm,E);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,sh.f);gl.viewport(0,0,sh.n,sh.n);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);gl.useProgram(P.depth.p);meshes(1);gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindTexture(gl.TEXTURE_2D,sh.t);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,null);setF(GFX.VP,E);
    gl.bindFramebuffer(gl.FRAMEBUFFER,scene.mf||scene.f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(P.obj.p);meshes();if(GFX.tiles.length){const L=P[GFX.land||'vale'];gl.useProgram(L.p);if(L.uG)gl.uniform4f(L.uG,...(GFX.arch||[0,0,0,0]));for(const[m,x,y,z,s]of GFX.tiles){gl.uniform4f(L.uO,x,y,z,s);gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,m.n)}}gl.bindVertexArray(quad);if(!GFX.tiles.length){gl.useProgram(P.sea.p);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}if(E.sky){gl.useProgram(P.sky.p);gl.uniformMatrix4fv(P.sky.uInv,false,inv4(GFX.VP));gl.drawArrays(gl.TRIANGLES,0,3)}
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    gl.useProgram(P.spr.p);gl.bindVertexArray(sprVAO);const S=(i)=>{const n=(i<2?cut[i+1]:nS)-cut[i];if(n<=0)return;gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);for(let k=0;k<3;k++)gl.vertexAttribPointer(k,4,gl.FLOAT,false,48,cut[i]*48+k*16);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)};
    S(0);if(GFX.nR){gl.useProgram(P.rib.p);gl.bindVertexArray(ribVAO);gl.drawArrays(gl.TRIANGLE_STRIP,0,GFX.nR);gl.useProgram(P.spr.p);gl.bindVertexArray(sprVAO)}S(1);gl.disable(gl.DEPTH_TEST);S(2);gl.disable(gl.BLEND);
    if(scene.mf){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,scene.mf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,scene.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT])}
    gl.bindVertexArray(quad);gl.activeTexture(gl.TEXTURE4);gl.useProgram(P.down.p);let s={t:scene.t,w:W,h:H};bloom.forEach((b,i)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.w,b.h);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.uniform2f(P.down.uPx,1/s.w,1/s.h);gl.uniform1f(P.down.uTh,i?0:GFX.hdr?1.2:.8);gl.drawArrays(gl.TRIANGLES,0,3);s=b});
    gl.useProgram(P.up.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=bloom.length-1;i>0;i--){const a=bloom[i],b=bloom[i-1];gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.w,b.h);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.uniform2f(P.up.uPx,.5/a.w,.5/a.h);gl.uniform1f(P.up.uTh,.72);gl.drawArrays(gl.TRIANGLES,0,3)}gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(P.post.p);gl.bindTexture(gl.TEXTURE_2D,scene.t);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,bloom[0].t);const w=new Float32Array(16);GFX.waves.slice(-4).forEach((v,i)=>w.set(v,i*4));gl.uniform4fv(P.post.uW,w);gl.uniform4f(P.post.uP,W/H,GFX.expo,GFX.chroma,GFX.flash);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindTexture(gl.TEXTURE_2D,null)};
})();
