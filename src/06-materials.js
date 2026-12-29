  var aw = `
float h31(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bumpN(vec3 n,float h){vec3 p=-vViewPosition,a=dFdx(p),b=dFdy(p); vec3 r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); if(abs(d)<1e-14) return n; vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); vec3 r=abs(d)*n-g; float l=dot(r,r); return l>1e-26&&l<1e8?r*inversesqrt(l):n;}`;
  function po(i, { uni: t = {}, vp: e = "", sway: n = "", col: s = "", rough: r = "", nor: o = "", emi: l = "", pars: a = "", vn3 = "" }) {
    let c = i.onBeforeCompile;
    return (
      (i.onBeforeCompile = (u, h) => {
        (c && c.call(i, u, h),
          Object.assign(u.uniforms, t),
          (u.vertexShader = u.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vR,vRN; uniform vec3 uSway; uniform float uT;` + e,
            )
            .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + vn3)
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
 vR=position; vRN=normal;` + n,
            )),
          (u.fragmentShader = u.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vR,vRN;` + a,
            )
            .replace(
              "#include <map_fragment>",
              `#include <map_fragment>
` + s,
            )
            .replace(
              "#include <roughnessmap_fragment>",
              `#include <roughnessmap_fragment>
` + r,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `#include <normal_fragment_maps>
` + o,
            )
            .replace(
              "#include <emissivemap_fragment>",
              `#include <emissivemap_fragment>
` + l,
            )
            .replace(
              "#include <clipping_planes_pars_fragment>",
              `#include <clipping_planes_pars_fragment>
` + aw,
            )));
      }),
      (i.customProgramCacheKey = () => s + r + o + l + n),
      i
    );
  }
  function lw(i, t, e) {
    let n = document.createElement("canvas"),
      s = mu() ? 0.5 : 1;
    n.width = n.height = 2048 * s;
    let r = n.getContext("2d"),
      o = 'NKB,"Arial Black",Impact,sans-serif',
      l = 1024 / 0.84,
      a = 2048 / 1.85,
      c = (h) => 2048 - h * a;
    (r.scale(s, s), r.clearRect(0, 0, 2048, 2048), (r.textAlign = "center"), (r.textBaseline = "middle"));
    for (let h of [0, 1]) {
      let d = 512 + h * 1024,
        p = (m, x, g, f = 1) => {
          (r.save(),
            r.translate(d, c(x)),
            // 기울어진 글꼴을 바로 세운다
            r.transform(f, 0, 0.2126, 1, 0, 0),
            (r.font = `400 ${g}px ${o}`),
            (r.lineJoin = "round"),
            (r.lineWidth = g * 0.08),
            (r.strokeStyle = e.trim),
            (() => {
              // 글자 사이를 조금 벌려 외곽선이 겹치지 않게 한다
              let ch = [...m],
                w = ch.map((q) => r.measureText(q).width + g * 0.05),
                x0 = -w.reduce((q, z) => q + z, 0) / 2,
                at = (fn) => ch.reduce((q, z, i) => (fn(z, q + w[i] / 2), q + w[i]), x0);
              at((z, q) => r.strokeText(z, q, 0));
              r.fillStyle = e.ink;
              at((z, q) => r.fillText(z, q, 0));
            })(),
            r.restore());
        };
      h
        ? (p(t, 1.4, 88, 1.12), p(i, 1.225, 340, 1.14))
        : (p(t, 1.338, 92, 1.12), p(i, 1.208, 196, 1.12));
    }
    let u = new Bs(n);
    return ((u.colorSpace = Qe), (u.flipY = !1), (u.anisotropy = 8), u);
  }
  function l1(i) {
    let t = (l) => new bt(l),
      e = { uSway: { value: new D() }, uT: { value: 0 }, uWet: { value: 0.4 }, ...faceUni() },
      n = lw(i.num, i.name, i),
      s = {};
    s.skin = po(
      Yg(
        new Je({
          color: "#fff",
          roughness: 0.5,
          sheen: 0.06,
          sheenRoughness: 0.5,
          sheenColor: t("#e8b8a0"),
          specularIntensity: 0.85,
          envMapIntensity: 0.8,
        }),
      ),
      {
        uni: { ...e, uSl: { value: t(i.slc || i.trim) }, uKit: { value: t(i.slc || i.base) }, uWr: { value: t(i.wrist || "#fff") }, uFace: { value: i.face } },
        vp: "\nattribute vec4 aC,aK; varying vec4 vC; varying vec3 vK; varying vec2 vUa;\n" + EXV,
        sway: " vC=aC; vK=aK.xyz; vUa=uv; transformed+=exprS();",
        pars: "\nuniform vec3 uSl,uKit,uWr; uniform float uWet; uniform sampler2D uFace; varying vec4 vC; varying vec3 vK; varying vec2 vUa; float slv=0.,sfd=0.,hr=0.,det=0.,lip=0.,oil=0.;",
        // 얼굴과 손은 그림, 팔다리는 정점 색. 그림의 잔무늬를 모공과 주름의 높이로도 쓴다
        col: `{ vec3 vc=pow(vC.rgb,vec3(2.2)); float at=smoothstep(.35,.65,vK.x); hr=clamp(vK.y*4.25,0.,1.);
 vec3 fx=texture2D(uFace,vUa).rgb, fb=textureLod(uFace,vUa,3.2).rgb; const vec3 lw=vec3(.3,.59,.11); float l0=dot(fx,lw),l3=dot(fb,lw);
 det=clamp((l0-l3)/(l3+.012),-1.,1.)*at*(1.-smoothstep(.15,.6,hr)); lip=at*smoothstep(1.10,1.55,fb.r/max(.004,fb.g)-.35)*smoothstep(.024,.018,abs(vR.x))*smoothstep(.013,.009,abs(vR.y-1.579))*step(.09,vR.z);
 diffuseColor.rgb=mix(vc,fx,at); float al=dot(diffuseColor.rgb,lw); diffuseColor.rgb*=mix(.88,.66,smoothstep(.10,.42,al)); }
 float side=${i.sleeve === "L" ? "1." : "-1."}*vR.x; slv=${i.sleeve ? "smoothstep(.317,.320,side)*(1.-smoothstep(.612,.616,side))*step(.95,vR.y)" : "0."};
 float bd=1.-smoothstep(.35,.65,vK.x); float mot=vn(vR*vec3(14.,14.,14.))*.6+vn(vR*46.)*.4; diffuseColor.rgb*=mix(1.,.90+.20*mot,bd); diffuseColor.r*=1.+.05*bd*(vn(vR*22.+7.)-.5);
 oil=at_oil(vR); sfd=1.-smoothstep(.5,1.8,length(fwidth(vR))*2600.); vec3 kit=uSl*(.82+.18*sin(vR.x*2600.)*sfd); kit=mix(kit,uKit,step(.598,side)); diffuseColor.rgb=mix(diffuseColor.rgb,kit*.55,slv);
 ${i.wrist ? "{ float wb=smoothstep(.560,.562,abs(vR.x))*(1.-smoothstep(.612,.614,abs(vR.x)))*step(.95,vR.y); float sh=sqrt(max(0.,1.-pow((abs(vR.x)-.587)/.027,2.))); diffuseColor.rgb=mix(diffuseColor.rgb,uWr*(.40+.32*sh)*(.86+.14*sin(vR.x*3600.)*sfd),wb); slv=max(slv,wb); }" : ""}
 ${i.leg ? `{ float lb=smoothstep(.02,.03,vR.x)*(1.-smoothstep(.688,.69,vR.y))*smoothstep(.300,.302,vR.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.020,.027)*(.8+.2*sin(vR.y*2200.)*sfd),lb); slv=max(slv,lb); }` : ""}`,
        rough:
          "float swt=vn(vR*vec3(60.,46.,60.)); float bw=smoothstep(.30,.72,vn(vR*vec3(9.,7.,9.)+3.)); roughnessFactor=mix(.60,.34,clamp(uWet*(.35+.65*bw)*(.6+.4*swt)+oil*.45,0.,1.)); roughnessFactor=mix(roughnessFactor,.46,lip); roughnessFactor=mix(roughnessFactor,.85,smoothstep(.1,.6,hr)); roughnessFactor=mix(roughnessFactor,.72,slv); roughnessFactor=clamp(roughnessFactor-det*.12,.2,1.);",
        nor: "normal=bumpN(normal,det*.00042+(vn(vR*230.)*.00013+vn(vR*640.)*.00005+smoothstep(.66,.84,vn(vR*165.))*.00020*uWet*(1.-smoothstep(.1,.4,hr)))*(1.-slv)+sin(vR.y*1500.+vR.x*1500.)*.00007*slv*sfd);",
      },
    );
    // 이마, 콧등, 광대, 어깨처럼 기름과 땀이 도는 자리 + 구석의 그늘
    {
      let q = s.skin.onBeforeCompile;
      s.skin.onBeforeCompile = (u, h) => {
        q.call(s.skin, u, h);
        u.fragmentShader = u.fragmentShader
          .replace(
            "#include <clipping_planes_pars_fragment>",
            `#include <clipping_planes_pars_fragment>
float at_oil(vec3 p){ float a=smoothstep(.030,.004,length((p-vec3(0.,1.622,.115))*vec3(1.6,.8,1.))), b=smoothstep(.055,.01,length((p-vec3(0.,1.695,.095))*vec3(.9,1.2,.8))), c=smoothstep(.030,.006,length(vec3(abs(p.x)-.045,p.y-1.622,p.z-.080))); return max(max(a,b*.8),c*.7); }`,
          )
          .replace(
            "#include <aomap_fragment>",
            "float ao5=vC.a; vec3 aoc=pow(vec3(ao5),vec3(.72,1.05,1.12)); reflectedLight.indirectDiffuse*=aoc; reflectedLight.directDiffuse*=mix(vec3(1.),aoc,.55); float so=smoothstep(.15,.85,ao5); reflectedLight.indirectSpecular*=so; reflectedLight.directSpecular*=mix(.35,1.,so);",
          );
      };
    }
    let sway = (k, c) =>
        ` {float k=${k}; transformed+=(uSway+vec3(sin(uT*9.+position.y*22.+position.x*14.),0.,cos(uT*8.+position.y*19.))*.10*length(uSway.xz))*k*${c};}`,
      o =
        "float wf=1.-smoothstep(.5,1.8,length(fwidth(vR))*2400.); float weave=sin(vR.x*2400.)*sin(vR.y*2400.)*wf; float fd=vn(vec3(normalize(vR.xz+1e-4)*2.4,vR.y*7.).xzy)*.5+vn(vec3(vR.x*26.,vR.y*9.,vR.z*26.))*.5;",
      cloth = () =>
        new Je({
          color: "#fff",
          roughness: 0.72,
          side: Ge,
          sheen: 0.2,
          sheenRoughness: 0.5,
          sheenColor: t(i.base).lerp(t("#fff"), 0.25),
          specularIntensity: 0.45,
          envMapIntensity: 0.55,
        });
    // 옷은 천 시뮬레이션으로 몸에 걸친 모양이다. 무늬와 재단은 _rest(펼친 옷본의 좌표)로 그린다
    return (
      (s.jersey = po(cloth(), {
        uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) }, uTex: { value: n } },
        vp: "\nattribute vec3 _rest;",
        pars: "\nuniform vec3 uA,uB; uniform sampler2D uTex;",
        sway: " vR=_rest;" + sway("smoothstep(1.00,1.10,position.y)*(1.-smoothstep(1.16,1.36,position.y))", ".22"),
        col: `float ax=abs(vR.x); float hole=length((vec2(ax,min(vR.y,1.455))-vec2(.264,1.408))/vec2(.099,.128)); float nk=length((vR-vec3(0.,1.545,.028))/vec3(.100,.125,.13)); float cut=min(hole,nk); if(cut<1.) discard; ${o}
 float trim=1.-smoothstep(1.105,1.118,cut); float rib=1.-smoothstep(.0,.012,abs(cut-1.055)); float pan=(1.-smoothstep(.026,.029,abs(vR.z+.006)-.10*(vR.y-1.12)*(vR.y-1.12)))*step(.10,ax)*step(vR.y,1.285); vec3 c=mix(uA,uB,max(trim,pan*.92)); float pin=step(.5,fract(ax*60.))*pan; c=mix(c,uA,pin*.35); c=mix(c,uA,rib*.8*step(nk,1.12));
 vec2 tu=vec2((vR.x+.42)/.84,vR.y/1.85); if(vRN.z<0.) tu.x=.5+(1.-tu.x)*.5; else tu.x*=.5; vec4 k=texture2D(uTex,vec2(tu.x,1.-tu.y)); k.a*=(1.-trim)*(1.-pan); c=mix(c,k.rgb,k.a);
 // 구멍 뚫린 경기복 원단: 가까이서만 보이는 작은 구멍
 vec2 ms=vR.xy*vec2(430.,430.); ms.x+=.5*mod(floor(ms.y),2.); vec2 mq=fract(ms)-.5; float mf=1.-smoothstep(.25,.9,max(fwidth(vR.x),fwidth(vR.y))*430.); float eye=smoothstep(.30,.18,length(mq))*mf*(1.-trim)*(1.-k.a*.9)*step(.35,abs(vRN.z)); diffuseColor.rgb=c*(.92+.08*weave)*(.90+.16*fd)*(1.-.42*eye);`,
        nor: "normal=bumpN(normal,fd*.0018+weave*.00010-eye*.0004+k.a*.0006+trim*.0008);",
        rough: "roughnessFactor=mix(roughnessFactor,.46,k.a);",
      })),
      (s.shorts = po(cloth(), {
        uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) } },
        vp: "\nattribute vec3 _rest;",
        pars: "\nuniform vec3 uA,uB;",
        sway:
          " vR=_rest;" +
          sway("smoothstep(.86,.585,_rest.y)*smoothstep(.03,.12,length(position.xz-vec2(sign(position.x)*.11,0.)))", ".95"),
        col: `${o} float ax=abs(vR.x); float hem=1.-smoothstep(.606,.608,vR.y); float wb=smoothstep(.988,.990,vR.y); float sd=(1.-smoothstep(.030,.033,abs(vR.z+.004)-.16*max(0.,.80-vR.y)))*step(.13,ax)*(1.-wb); vec3 c=mix(uA,uB,max(hem,sd)); c=mix(c,uA,step(.614,vR.y)*(1.-smoothstep(.620,.622,vR.y))*sd); c=mix(c,uB,wb*(1.-smoothstep(.004,.006,abs(vR.y-1.010)))); float el=sin(atan(vR.x,vR.z)*150.)*wb*(1.-smoothstep(.4,1.5,length(fwidth(vR))*700.));
 float cord=(1.-smoothstep(.0022,.0034,abs(ax-.012-.06*(.99-vR.y))))*step(.925,vR.y)*step(vR.y,.992)*step(0.,vR.z); c=mix(c,vec3(.82),cord); diffuseColor.rgb=c*(.92+.08*weave)*(.88+.20*fd)*(1.+.14*el);`,
        nor: "normal=bumpN(normal,fd*.0024+weave*.00010+el*.0005+cord*.0016+hem*.0006);",
      })),
      (s.socks = po(new Ae({ color: "#cfd1d6", roughness: 0.92, envMapIntensity: 0.4 }), {
        uni: { ...e, uB: { value: t(i.trim) } },
        pars: "\nuniform vec3 uB;",
        col: "if(vR.y>.292) discard; float an=atan(vR.x-sign(vR.x)*.108,vR.z+.012); float rf=1.-smoothstep(.5,1.6,length(fwidth(vR))*900.); float rib=sin(an*46.)*rf; float cuff=smoothstep(.262,.264,vR.y); diffuseColor.rgb*=(.93+.07*rib)*mix(1.,.93,cuff); diffuseColor.rgb=mix(diffuseColor.rgb,uB*.8,step(.268,vR.y)*step(vR.y,.276));",
        nor: "normal=bumpN(normal,rib*.00035+vn(vR*vec3(700.,300.,700.))*.00012*rf);",
      })),
      // 농구화: 직접 그린 디자인. 좌표는 발 하나를 기준으로 한 값(x = 바깥쪽)이다
      (s.shoes = po(new Je({ color: i.shoe, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.8 }), {
        uni: { ...e, uB: { value: t(i.trim) }, uG: { value: t(i.glow) } },
        vp: "\nattribute vec3 _rest;",
        sway: " vR=_rest;",
        pars: "\nuniform vec3 uB,uG; float mark=0.,sh=0.,shR=0.; float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a; float k=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*k);}",
        col: `{ float x=vR.x,y=vR.y,z=vR.z,ax=abs(x); float px=length(fwidth(vR)); float f1=1.-smoothstep(.5,1.6,px*900.); vec3 base=diffuseColor.rgb, tr=uB*.75;
 float ms=.027+.010*smoothstep(-.01,-.075,z)+.005*smoothstep(.13,.19,z)+.002*sin(z*60.); float mid=1.-smoothstep(ms-.0008,ms+.0008,y), outs=1.-smoothstep(.0062,.0074,y);
 float up=smoothstep(.25,.55,vRN.y); float knit=sin(z*1500.+sin(y*900.))*sin((y+ax)*1500.)*f1;
 // 발등: 혀, 끈구멍 덧댐, 엇갈린 끈
 float zin=smoothstep(.026,.032,z)*(1.-smoothstep(.122,.128,z)), lw=mix(.017,.023,smoothstep(.12,.04,z)); float tong=zin*(1.-smoothstep(lw,lw+.0012,ax))*(1.-mid); float stay=zin*smoothstep(lw,lw+.0012,ax)*(1.-smoothstep(lw+.0085,lw+.0098,ax))*(1.-mid);
 float l1=abs(fract((z+x*.55)*58.)-.5), l2=abs(fract((z-x*.55)*58.)-.5); float lace=max(smoothstep(.27,.21,l1),smoothstep(.27,.21,l2))*zin*(1.-smoothstep(lw+.004,lw+.005,ax))*(1.-mid);
 float hole=(1.-smoothstep(.0016,.0022,length(vec2(ax-lw-.0055,(fract(z*58.)-.5)/58.))))*stay;
 float toe=smoothstep(.146,.149,z+ax*ax*14.-(y-.03)*.25)*(1.-mid), heel=(1.-smoothstep(-.047,-.044,z-(y-.05)*.35))*(1.-mid), collar=smoothstep(.104,.107,y+z*.35)*(1.-mid);
 // 옆면: 번개 무늬(자체 디자인)
 vec2 q=vec2(z,y); float bo=min(min(seg(q,vec2(-.020,.044),vec2(.030,.071)),seg(q,vec2(.030,.071),vec2(.018,.050))),seg(q,vec2(.018,.050),vec2(.072,.084))); mark=(1.-smoothstep(.0030,.0038,bo-.0016*smoothstep(-.02,.03,z)))*(1.-mid)*(1.-stay)*(1.-tong)*step(.02,ax);
 vec3 c=base*(.90+.10*knit)*(.86+.14*vn(vR*60.)); c=mix(c,base*.62,tong); c=mix(c,mix(base,tr,.35)*.92,stay); c=mix(c,mix(base,tr,.8),max(toe*.85,heel)); c=mix(c,tr*.7,collar); c=mix(c,vec3(.02),hole); c=mix(c,vec3(.80,.81,.83),lace*(.75+.25*knit)); c=mix(c,uG*.9,mark);
 float gro=smoothstep(.0014,.0004,abs(y-ms*.62))*mid*(1.-outs); vec3 mc=mix(vec3(.80,.81,.82),tr,smoothstep(-.03,-.05,z)*step(ms*.62,y)*.9); mc*=.95+.05*sin(z*700.)*f1*step(y,ms*.6); c=mix(c,mc*(1.-.45*gro),mid); c=mix(c,tr*.55,outs); c*=mix(.45,1.,smoothstep(.0,.010,y))*mix(1.,.5,smoothstep(.0016,.0,abs(y-ms-.0006)));
 diffuseColor.rgb=c; sh=lace*.0016+stay*.0008+toe*.0006+heel*.0008+mark*.0009+collar*.0006+mid*.0016-hole*.001-gro*.0012+knit*.00016*(1.-mid)*(1.-toe)*(1.-heel); shR=max(max(toe,heel),mark)*.22-tong*.1-lace*.25-mid*.05; }`,
        rough: "roughnessFactor=clamp(roughnessFactor-shR,.2,.95);",
        nor: "normal=bumpN(normal,sh);",
        emi: "totalEmissiveRadiance+=uG*mark*.35;",
      })),
      (s.uni = e),
      s
    );
  }
  // ---------------------------------------------------------------- 농구공
  // 실제 경기구 규격: 둘레 29.5인치(반지름 약 119mm), 같은 넓이의 가죽 8장,
  // 폭 6mm 안팎의 검은 홈, 지름 1.5mm 안팎의 알갱이(페블). 상표 대신 이 게임의 각인을 넣는다.
  // 무늬는 시작할 때 GPU에서 한 번만 그려 두 장의 그림으로 굽는다.
  var ballTex = { tBN: { value: null }, tBC: { value: null } },
    ballRT = [];
  function ballPrint() {
    let c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    let x = c.getContext("2d");
    x.fillStyle = "#000";
    x.fillRect(0, 0, 1024, 512);
    x.globalCompositeOperation = "lighter";
    x.textAlign = "center";
    x.textBaseline = "middle";
    // 빨강 = 검은 박, 초록 = 금박. 왼쪽 절반은 앞 각인, 오른쪽 절반은 뒤 각인
    x.fillStyle = "#f00";
    x.font = 'italic 900 92px "Arial Black",Arial,sans-serif';
    x.fillText("NEON", 236, 176);
    x.fillText("COURT", 262, 262);
    x.beginPath();
    x.moveTo(70, 322);
    x.quadraticCurveTo(270, 300, 452, 322);
    x.quadraticCurveTo(270, 314, 70, 322);
    x.fill();
    x.fillStyle = "#0f0";
    x.font = "800 27px Arial,sans-serif";
    x.fillText("OFFICIAL GAME BALL", 256, 358);
    x.fillStyle = "#0f0";
    x.font = "900 64px Arial,sans-serif";
    x.fillText("29.5", 768, 200);
    x.font = "800 30px Arial,sans-serif";
    x.fillText("GENUINE LEATHER", 768, 262);
    x.fillText("SIZE 7  INDOOR", 768, 306);
    let t = new Bs(c);
    t.anisotropy = 4;
    return t;
  }
  function bakeBall(r, low) {
    for (let o of ballRT) o.dispose();
    let W = low ? 1024 : 2048,
      H = W / 2,
      full = { minFilter: ti, magFilter: Sn, generateMipmaps: !0, wrapS: Pi, depthBuffer: !1, anisotropy: low ? 4 : 8 },
      hgt = new jn(W, H, { type: us, minFilter: Bn, magFilter: Bn, wrapS: Pi, depthBuffer: !1 }),
      nor = new jn(W, H, full),
      col = new jn(W, H, full),
      print = ballPrint(),
      cam = new Ws(-1, 1, 1, -1, 0, 1),
      sc = new qr(),
      quad = new yt(new fn(2, 2)),
      pass = (rt, uni, code) => {
        quad.material = new sn({
          uniforms: uni,
          depthTest: !1,
          depthWrite: !1,
          vertexShader: "varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",
          fragmentShader:
            `varying vec2 vU;
float h31(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 dir(vec2 u){float p=u.x*6.2831853,t=(1.-u.y)*3.14159265; return vec3(-cos(p)*sin(t),cos(t),sin(p)*sin(t));}
float seamD(vec3 q){float c=abs(abs(q.x)-.355-.42*q.y*q.y)*.90; return min(min(abs(q.x),abs(q.y)),c);}
` + code,
        });
        r.setRenderTarget(rt);
        r.render(sc, cam);
        quad.material.dispose();
      };
    quad.frustumCulled = !1;
    sc.add(quad);
    let au = r.autoClear;
    pass(
      hgt,
      {},
      // 높이: 알갱이(보로노이 돔) + 홈
      `void main(){vec3 q=dir(vU); vec3 p=q*74.+vn(q*9.)*1.3,b=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.;
 for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=h33(b+g); vec3 v=g+.15+o*.7-f; float d=dot(v,v); if(d<d1){d2=d1;d1=d;id=o.x;}else d2=min(d2,d);}
 float edge=sqrt(d2)-sqrt(d1); float peb=smoothstep(.0,.42,edge)*(.72+.28*id); float s=seamD(q); float groove=1.-smoothstep(.016,.034,s); float lip=smoothstep(.030,.052,s);
 gl_FragColor=vec4(peb*lip,groove,s,1.);}`,
    );
    pass(
      nor,
      { t: { value: hgt.texture }, px: { value: new Tt(1 / W, 1 / H) } },
      `uniform sampler2D t; uniform vec2 px; float H(vec2 u){vec2 h=texture2D(t,u).rg; return h.r*.0026-h.g*.0105;}
void main(){vec3 q=dir(vU); float st=max(.02,sin(vU.y*3.14159265)); vec2 e=px; float du=(H(vU+vec2(e.x,0.))-H(vU-vec2(e.x,0.)))/(2.*e.x*6.2831853*st), dv=(H(vU+vec2(0.,e.y))-H(vU-vec2(0.,e.y)))/(2.*e.y*3.14159265);
 vec3 E=normalize(vec3(q.z,0.,-q.x)); E*=sign(dot(E,dir(vU+vec2(e.x,0.))-q)); vec3 N=normalize(cross(E,q)); N*=sign(N.y+1e-5); vec3 n=normalize(q-E*du-N*dv); gl_FragColor=vec4(n*.5+.5,texture2D(t,vU).r);}`,
    );
    pass(
      col,
      { t: { value: hgt.texture }, p: { value: print } },
      // 빨강 = 홈, 초록 = 가죽 얼룩, 파랑 = 검은 박, 투명도 = 금박
      `uniform sampler2D t,p; vec2 pr(vec3 q,vec3 c,vec3 r,float o){vec3 u=cross(c,r); vec2 k=vec2(dot(q,r),dot(q,u))/dot(q,c); if(dot(q,c)<.6) return vec2(0.); k=k*vec2(1.12,1.12)+.5; if(k.x<0.||k.x>1.||k.y<0.||k.y>1.) return vec2(0.); return texture2D(p,vec2((k.x+o)*.5,k.y)).rg;}
void main(){vec3 q=dir(vU); vec4 h=texture2D(t,vU); vec3 c=normalize(vec3(.37,.93,0.)); vec2 a=max(pr(q,c,vec3(0.,0.,1.),0.),pr(q,-c,vec3(0.,0.,1.),1.));
 vec3 s=sign(q); float loop=step(.355+.42*q.y*q.y,abs(q.x)); float pan=h31(vec3(s.xy,loop)*3.7+5.);
 float mot=.5+.30*(vn(q*5.)-.5)+.34*(vn(q*17.)-.5)+.22*(vn(q*41.)-.5)+.16*(pan-.5);
 gl_FragColor=vec4(h.g,mot,a.r*(.80+.20*h.r),a.g*(.70+.30*h.r));}`,
    );
    r.setRenderTarget(null);
    r.autoClear = au;
    hgt.dispose();
    print.dispose();
    quad.geometry.dispose();
    ballRT = [nor, col];
    ballTex.tBN.value = nor.texture;
    ballTex.tBC.value = col.texture;
  }
  function c1() {
    let i = mo();
    return (i.color.set("#b6ff1c"), i.emissive.set("#a8ff12"), (i.emissiveIntensity = 1.55), i);
  }
  function mo() {
    let i = new Je({ color: "#a9532a", roughness: 0.6, clearcoat: 0.12, clearcoatRoughness: 0.5, envMapIntensity: 0.75 });
    return po(i, {
      uni: { uSway: { value: new D() }, uT: { value: 0 }, ...ballTex },
      vp: "varying mat3 vNM; varying vec2 vBU;",
      sway: " vNM=normalMatrix; vBU=uv;",
      pars: "varying mat3 vNM; varying vec2 vBU; uniform sampler2D tBN,tBC; vec4 bn_,bc_;",
      col: "bn_=texture2D(tBN,vBU); bc_=texture2D(tBC,vBU); diffuseColor.rgb*=(.55+.90*bc_.g)*mix(.60,1.12,bn_.a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.36,.12)*(.7+.4*bn_.a),bc_.a*.85); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.014,.013),max(bc_.r,bc_.b*.94)); totalEmissiveRadiance*=(1.-.97*max(bc_.r,bc_.b))*(.60+.50*bn_.a);",
      rough: "roughnessFactor=mix(roughnessFactor*mix(1.18,.94,bn_.a),.78,bc_.r); roughnessFactor=mix(roughnessFactor,.42,max(bc_.a,bc_.b)*.8);",
      nor: "{vec3 bo=bn_.xyz*2.-1.; if(dot(bo,bo)>.1) normal=normalize(vNM*normalize(bo));}",
    });
  }
