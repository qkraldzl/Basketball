  // ---------------------------------------------------------------- 얼굴 뼈대와 표정
  // 같은 머리 모델을 정점 셰이더에서 밀고 당겨 사람마다 다른 얼굴을 만든다. 모두 지어낸 인물이다.
  // 수치 단위는 밀리미터(또는 비율). uFa~uFd = 뼈대, uEx = 표정(웃음, 미간, 힘주기, 여분)
  var FM = `
uniform vec4 uFa,uFb,uFc,uFd,uEx;
float g2(vec2 q){return exp(-dot(q,q));}
vec3 fm(vec3 p){ if(p.y<1.495) return p;
 float s=p.x<0.?-1.:1., ax=abs(p.x), k=.001; vec3 d=vec3(0.); float sx=smoothstep(0.,.022,ax), front=smoothstep(.035,.075,p.z);
 float hd=smoothstep(1.525,1.60,p.y);
 // 턱 너비, 턱끝 길이, 턱끝 앞뒤, 광대
 float jw=smoothstep(1.648,1.596,p.y)*smoothstep(1.522,1.560,p.y)*smoothstep(-.045,.005,p.z);
 d.x+=s*sx*jw*uFa.x*k; float ch=smoothstep(1.602,1.560,p.y)*smoothstep(.030,.075,p.z)*smoothstep(1.520,1.552,p.y); d.y-=ch*uFa.y*k; d.z+=ch*smoothstep(.045,.015,ax)*uFa.z*k;
 float ck=g2(vec2((ax-.056)/.022,(p.y-1.650)/.019))*smoothstep(.0,.04,p.z); d+=vec3(s*.75,.0,.65)*ck*uFa.w*k;
 // 코: 콧볼 너비(비율), 코끝 높이, 콧대 높이, 코끝 위아래
 float nr=smoothstep(.034,.014,ax)*smoothstep(.086,.104,p.z); d.x+=p.x*nr*g2(vec2(0.,(p.y-1.6355)/.013))*uFb.x; d.z+=smoothstep(.026,.004,ax)*g2(vec2(0.,(p.y-1.641)/.013))*front*uFb.y*k; d.z+=smoothstep(.017,.003,ax)*g2(vec2(0.,(p.y-1.668)/.016))*front*uFb.z*k; d.y+=smoothstep(.024,.008,ax)*g2(vec2(0.,(p.y-1.638)/.011))*front*uFb.w*k;
 // 입: 두께, 너비(비율), 위아래 위치 / 눈썹뼈
 float my=p.y-1.6045, mr=smoothstep(.040,.022,ax)*front*smoothstep(1.578,1.588,p.y)*smoothstep(1.6245,1.616,p.y); d.z+=mr*uFc.x*k*(.35+.65*g2(vec2(0.,(abs(my)-.006)/.0055))); d.y+=mr*my*uFc.x*.13; d.x+=p.x*front*g2(vec2((ax-.02)/.022,my/.014))*uFc.y;
 d.z+=smoothstep(.062,.040,ax)*g2(vec2(0.,(p.y-1.698)/.0085))*front*uFc.z*k; d.y+=front*sx*g2(vec2((ax-.034)/.020,(p.y-1.699)/.008))*uFc.w*k;
 // 머리통 너비와 높이, 귀, 눈꺼풀
 d.x+=p.x*hd*smoothstep(1.63,1.70,p.y)*uFd.x; d.y+=max(0.,p.y-1.700)*uFd.y; float er=smoothstep(.074,.090,ax)*smoothstep(1.620,1.636,p.y)*smoothstep(1.700,1.688,p.y)*smoothstep(.03,.01,p.z); d.x+=s*er*uFd.z*k;
 float ld=g2(vec2((ax-.034)/.015,(p.y-1.6860)/.0042))*front; d.y-=ld*uFd.w*k; d.z+=ld*uFd.w*.25*k;
 // 표정: 웃음은 입꼬리를 위, 바깥, 뒤로 당기고 광대를 올린다
 float mc=g2(vec2((ax-.027)/.011,(p.y-1.6045)/.011))*front; d+=vec3(s*2.6,3.4,-1.6)*k*mc*uEx.x; d+=vec3(s*.8,2.4,1.6)*k*g2(vec2((ax-.042)/.016,(p.y-1.642)/.015))*front*uEx.x;
 float lo=g2(vec2((ax-.034)/.017,(p.y-1.6700)/.0045))*front; d.y+=lo*k*(.9*uEx.x+1.1*uEx.y+1.6*uEx.z); d.y-=ld*k*(.9*uEx.y+1.5*uEx.z);
 float bi=g2(vec2((ax-.016)/.014,(p.y-1.697)/.0085))*front; d+=vec3(-s*1.6,-2.6,.9)*k*bi*(uEx.y+uEx.z*.7); d+=vec3(s*.5,1.7,.6)*k*g2(vec2((ax-.018)/.010,(p.y-1.640)/.012))*front*uEx.z; d+=vec3(s*2.6,-.4,-.6)*k*mc*uEx.z;
 return p+d; }
vec3 fn3(vec3 p,vec3 n){ if(p.y<1.50) return n; vec3 u=normalize(abs(n.y)<.9?cross(n,vec3(0.,1.,0.)):cross(n,vec3(1.,0.,0.))), v=cross(n,u); vec3 o=fm(p); vec3 a=fm(p+u*.0012)-o,b=fm(p+v*.0012)-o; vec3 m=cross(a,b); return normalize(dot(m,n)<0.?-m:m); }
`;
  // 뼈대 값 묶음: [턱너비, 턱길이, 턱앞, 광대], [콧볼, 코끝, 콧대, 코위아래], [입술, 입너비, 눈썹뼈, 눈썹높이], [머리너비, 머리높이, 귀, 눈꺼풀]
  var faceUni = (f) => {
    let v = (a) => ({ value: new Se(...(a || [0, 0, 0, 0])) });
    return { uFa: v(f.shape?.[0]), uFb: v(f.shape?.[1]), uFc: v(f.shape?.[2]), uFd: v(f.shape?.[3]), uEx: v() };
  };
