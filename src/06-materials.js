  var aw = `
float h31(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bumpN(vec3 n,float h){vec3 p=-vViewPosition,a=dFdx(p),b=dFdy(p); vec3 r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); if(abs(d)<1e-14) return n; vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-g);}`;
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
      o = '"Arial Black","Malgun Gothic",Impact,sans-serif',
      l = 1024 / 0.84,
      a = 2048 / 1.85,
      c = (h) => 2048 - h * a;
    (r.scale(s, s), r.clearRect(0, 0, 2048, 2048), (r.textAlign = "center"), (r.textBaseline = "middle"));
    for (let h of [0, 1]) {
      let d = 512 + h * 1024,
        p = (m, x, g, f = 1) => {
          (r.save(),
            r.translate(d, c(x)),
            r.scale(f, 1),
            (r.font = `900 ${g}px ${o}`),
            (r.lineJoin = "round"),
            (r.lineWidth = g * 0.13),
            (r.strokeStyle = e.trim),
            r.strokeText(m, 0, 0),
            (r.fillStyle = e.ink),
            r.fillText(m, 0, 0),
            r.restore());
        };
      h
        ? (p(t, 1.335, Math.min(62, 335 / t.length), 1), p(i, 1.15, 300, 1))
        : (p(t, 1.245, Math.min(74, 330 / t.length), 1), p(i, 1.1, 190, 1));
    }
    let u = new Bs(n);
    return ((u.colorSpace = Qe), (u.flipY = !1), (u.anisotropy = 8), u);
  }
  function l1(i) {
    let t = (l) => new bt(l),
      e = { uSway: { value: new D() }, uT: { value: 0 }, uWet: { value: 0.4 }, ...faceUni(i.folk) },
      n = lw(i.num, i.name, i),
      s = {};
    s.skin = po(
      Yg(
        new Je({
          color: i.skin,
          roughness: 0.5,
          sheen: 0.1,
          sheenRoughness: 0.5,
          sheenColor: t("#e8b8a0"),
          specularIntensity: 0.8,
          envMapIntensity: 0.8,
        }),
      ),
      {
        uni: {
          ...e,
          uSl: { value: t(i.trim) },
          uKit: { value: t(i.base) },
          uFace: { value: i.face },
          uHair: { value: t(i.folk.hair) },
          uBeard: { value: i.folk.beard },
          uBk: { value: new D(...i.folk.hairK) },
        },
        vp: FM,
        vn3: "objectNormal=fn3(position,objectNormal);",
        sway: " transformed=fm(transformed);",
        pars: "uniform vec3 uSl,uKit; uniform float uWet; float slv=0.,sfd=0.;" + xu.pars,
        col:
          `if(vR.y>.60&&vR.y<1.18&&abs(vR.x)<(vR.y<.90?.30:.17)) discard; {float hs=length((vec2(abs(vR.x),vR.y)-vec2(.235,1.375))/vec2(.112,.150)),ns=length((vR-vec3(0.,1.515,.028))/vec3(.094,.120,.13)); if(vR.y>1.2&&vR.y<1.53&&min(hs,ns)>1.62&&abs(vR.x)<.2) discard;} diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.84)*.80;
 float side=${i.sleeve === "L" ? "1." : "-1."}*vR.x; slv=${i.sleeve ? "smoothstep(.275,.278,side)*(1.-smoothstep(.580,.584,side))*step(.95,vR.y)" : "0."};
 float mot=vn(vR*vec3(14.,14.,14.))*.6+vn(vR*42.)*.4; diffuseColor.rgb*=.86+.26*mot; float joint=smoothstep(.09,.0,length((vR-vec3(sign(vR.x)*.105,.505,.02))*vec3(1.,.8,1.)))+smoothstep(.06,.0,abs(abs(vR.x)-.405))*step(1.,vR.y); diffuseColor.rgb*=mix(vec3(1.),vec3(.82,.70,.66),clamp(joint,0.,1.)*.5);
 sfd=1.-smoothstep(.5,1.8,length(fwidth(vR))*2600.); vec3 kit=uSl*(.82+.18*sin(vR.x*2600.)*sfd); kit=mix(kit,uKit,step(.566,side)); diffuseColor.rgb=mix(diffuseColor.rgb,kit*.75,slv);` +
          xu.col,
        rough: "float swt=vn(vR*vec3(60.,46.,60.)); roughnessFactor=mix(mix(.56,.27,uWet*smoothstep(.35,.75,swt)),.72,slv);" + xu.rough,
        nor: "normal=bumpN(normal,(vn(vR*210.)*.00016+vn(vR*620.)*.00006+smoothstep(.62,.80,vn(vR*150.))*.00022*uWet)*(1.-slv)+sin(vR.y*1500.+vR.x*1500.)*.00007*slv*sfd);",
      },
    );
    let r = (l, a, c) =>
        ` {float k=smoothstep(${a},${l},position.y)*smoothstep(.03,.12,length(position.xz-vec2(${l === ".51" ? "sign(position.x)*.11" : "0."},0.))); transformed+=(uSway+vec3(sin(uT*9.+position.y*22.+position.x*14.),0.,cos(uT*8.+position.y*19.))*.10*length(uSway.xz))*k*${c};}`,
      o =
        "float wf=1.-smoothstep(.5,1.8,length(fwidth(vR))*2400.); float weave=sin(vR.x*2400.)*sin(vR.y*2400.)*wf; float fd=vn(vec3(normalize(vR.xz+1e-4)*2.4,vR.y*7.).xzy)*.5+vn(vec3(vR.x*26.,vR.y*9.,vR.z*26.))*.5;";
    return (
      (s.jersey = po(
        new Je({
          color: "#fff",
          roughness: 0.72,
          side: Ge,
          sheen: 0.16,
          sheenRoughness: 0.55,
          sheenColor: t(i.base).lerp(t("#fff"), 0.25),
          specularIntensity: 0.45,
          envMapIntensity: 0.55,
        }),
        {
          uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) }, uTex: { value: n } },
          pars: "uniform vec3 uA,uB; uniform sampler2D uTex;",
          sway:
            r(".80", "1.02", ".55") +
            " transformed+=normal*(.004+.004*smoothstep(1.33,1.43,position.y)+.022*(1.-smoothstep(.81,.93,position.y)));",
          col: `float ax=abs(vR.x); float hole=length((vec2(ax,min(vR.y,1.425))-vec2(.235,1.375))/vec2(.112,.150)); float nk=length((vR-vec3(0.,1.515,.028))/vec3(.094,.120,.13)); float cut=min(hole,nk); if(cut<1.||vR.y<.797) discard; ${o}
 float trim=max(1.-smoothstep(1.10,1.115,cut),1.-smoothstep(.812,.815,vR.y)); float pan=(1.-smoothstep(.030,.033,abs(vR.z+.006)-.10*(vR.y-1.05)*(vR.y-1.05)))*step(.10,ax)*step(vR.y,1.24); vec3 c=mix(uA,uB,max(trim,pan*.92)); float pin=step(.5,fract(ax*60.))*pan; c=mix(c,uA,pin*.35);
 vec2 tu=vec2((vR.x+.42)/.84,vR.y/1.85); if(vRN.z<0.) tu.x=.5+(1.-tu.x)*.5; else tu.x*=.5; vec4 k=texture2D(uTex,vec2(tu.x,1.-tu.y)); c=mix(c,k.rgb,k.a*(1.-trim)); diffuseColor.rgb=c*(.90+.10*weave)*(.84+.28*fd);`,
          nor: "normal=bumpN(normal,fd*.0042+weave*.00012);",
        },
      )),
      (s.shorts = po(
        new Je({
          color: "#fff",
          roughness: 0.7,
          side: Ge,
          sheen: 0.16,
          sheenRoughness: 0.55,
          sheenColor: t(i.base).lerp(t("#fff"), 0.25),
          specularIntensity: 0.45,
          envMapIntensity: 0.55,
        }),
        {
          uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) } },
          pars: "uniform vec3 uA,uB;",
          sway: r(".51", ".84", "1.") + " transformed-=normal*.018*smoothstep(.735,.805,position.y);",
          col: `if(vR.y>.865||vR.y<.522) discard; ${o} float hem=1.-smoothstep(.548,.551,vR.y); float sd=(1.-smoothstep(.034,.037,abs(vR.z+.004)-.10*max(0.,.70-vR.y)))*step(.14,abs(vR.x)); vec3 c=mix(uA,uB,max(hem,sd)); c=mix(c,uA,step(.555,vR.y)*(1.-smoothstep(.562,.564,vR.y))*sd); diffuseColor.rgb=c*(.90+.10*weave)*(.82+.30*fd);`,
          nor: "normal=bumpN(normal,fd*.0060+weave*.00012);",
        },
      )),
      (s.socks = po(new Ae({ color: "#d8dade", roughness: 0.85, envMapIntensity: 0.5 }), {
        uni: { ...e, uB: { value: t(i.trim) } },
        pars: "uniform vec3 uB;",
        col: "float rib=sin(atan(vR.x-sign(vR.x)*.108,vR.z)*60.); diffuseColor.rgb*=.9+.1*rib; diffuseColor.rgb=mix(diffuseColor.rgb,uB,step(.215,vR.y)*step(vR.y,.228));",
        nor: "normal=bumpN(normal,rib*.0006);",
      })),
      (s.shoes = po(new Je({ color: i.shoe, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 1 }), {
        uni: { ...e, uB: { value: t(i.trim) }, uG: { value: t(i.glow) } },
        pars: "uniform vec3 uB,uG; float lace=0.,mark=0.;",
        col: "float fx=abs(vR.x)-.115; lace=step(abs(fx+.004),.022)*step(.02,vR.z)*step(vR.z,.125)*step(.055,vR.y)*step(.45,fract(vR.z*52.+vR.y*20.)); float sw1=vR.y-.055-.9*(vR.z+.02)*(vR.z+.02)*6.; mark=smoothstep(.006,.004,abs(sw1))*step(-.05,vR.z)*step(vR.z,.07)*step(.028,abs(fx)); float toe=smoothstep(.132,.134,vR.z+fx*fx*8.); vec3 c=mix(diffuseColor.rgb,uB,toe*.8+smoothstep(-.050,-.054,vR.z)*.9); c=mix(c,vec3(.9),lace); diffuseColor.rgb=mix(c,uG,mark);",
        nor: "normal=bumpN(normal,lace*.0012+toe*.0010+vn(vR*400.)*.0002);",
        emi: "totalEmissiveRadiance+=uG*mark*1.2;",
      })),
      (s.soles = po(new Ae({ color: "#e9ebf0", roughness: 0.5, envMapIntensity: 0.8 }), {
        uni: { ...e, uG: { value: t(i.glow) } },
        pars: "uniform vec3 uG; float gl=0.;",
        col: "gl=step(.0165,vR.y)*step(vR.y,.0225);",
        emi: "totalEmissiveRadiance+=uG*gl*2.6;",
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
