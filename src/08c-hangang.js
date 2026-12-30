  // ---------------------------------------------------------------- 한강 코트
  // ChatGPT로 만든 RIMLINE의 노을 코트를 옮겨 온 것. 치수, 색, 햇빛 방향은 원본을 따르고
  // 하늘 뒤쪽과 공원, 바닥의 잔무늬, 발밑 그늘은 새로 만들었다.
  var SKYPIC = "@@asset:sky.webp@@",
    skyTex = () => pic(SKYPIC, { flip: 1 }),
    glc = (c) => {
      let k = fa(c);
      return `vec3(${[k.r, k.g, k.b].map((v) => v.toFixed(5)).join()})`;
    };
  function riverPaint(low) {
    let N = low ? 2048 : 3072,
      [c, d] = ni(N, N),
      r = gs(288),
      arc = (x, y, q, a = 0, b = 2 * Ye, fill) => {
        d.beginPath();
        d.arc(x, y, q, a, b);
        fill && ((d.fillStyle = fill), d.fill());
        d.stroke();
      };
    d.scale(N / 20, N / 20);
    d.translate(10, 5);
    d.fillStyle = "#343e49";
    d.fillRect(-10, -5, 20, 20);
    d.fillStyle = "#506171";
    d.fillRect(-7.5, -1.6, 15, 15);
    d.strokeStyle = "#e9dfc9";
    d.lineWidth = 0.054;
    d.fillStyle = "#253b4d";
    d.fillRect(-6.6, -1.6, 13.2, 3.02);
    arc(0, 0, 6.75, 0.211, Ye - 0.211, "#253b4d");
    for (let i of [-1, 1]) {
      d.beginPath();
      d.moveTo(i * 6.6, -1.6);
      d.lineTo(i * 6.6, 1.42);
      d.stroke();
    }
    d.fillStyle = "#b0533d";
    d.fillRect(-2.45, -1.6, 4.9, 5.8);
    d.strokeRect(-2.45, -1.6, 4.9, 5.8);
    arc(0, 4.2, 1.8, 0, Ye);
    d.setLineDash([0.22, 0.2]);
    arc(0, 4.2, 1.8, Ye, 2 * Ye);
    d.setLineDash([]);
    arc(0, 0, 1.25, 0, Ye);
    for (let s of [-1, 1]) for (let i = 0; i < 5; i++) d.fillRect(s * 2.45, 0.2 + i * 0.82, s * 0.18, 0.05);
    d.strokeRect(-7.5, -1.6, 15, 14);
    // 골대 뒤 바닥 글자
    d.save();
    d.translate(0, -1.93);
    d.scale(1.45, 1);
    d.fillStyle = "#e4d6bc";
    d.textAlign = "center";
    d.font = `italic 900 .5px ${ii}`;
    [..."네온코트"].forEach((k, i) => d.fillText(k, (i - 1.5) * 1.02, 0));
    d.restore();
    // 긁힌 자국, 얼룩, 금
    for (let i = 0; i < 5200; i++) {
      d.fillStyle = r() > 0.5 ? "#fff4db07" : "#0910220a";
      d.fillRect(r() * 20 - 10, r() * 20 - 5, r() * 0.16, r() * 0.027);
    }
    for (let i = 0; i < 260; i++) {
      let x = r() * 20 - 10,
        y = r() * 20 - 5,
        q = r() * 1.9 + 0.01,
        g = d.createRadialGradient(x, y, 0, x, y, q);
      g.addColorStop(0, r() > 0.45 ? "#b0ac9d21" : "#09092032");
      g.addColorStop(1, "#77777700");
      d.fillStyle = g;
      d.fillRect(x - q, y - q, 2 * q, 2 * q);
    }
    d.lineWidth = 0.007;
    d.strokeStyle = "#17151e52";
    for (let k = 0; k < 60; k++) {
      let x = r() * 20 - 10,
        y = r() * 20 - 5;
      d.beginPath();
      d.moveTo(x, y);
      for (let i = 0; i < 12; i++) ((x += r() * 0.1), (y += r() * 0.16 - 0.06), d.lineTo(x, y));
      d.stroke();
    }
    let t = Zn(c);
    t.anisotropy = low ? 8 : 16;
    return t;
  }
  // 물기 없는 바닥. 비친 그림을 따로 그리지 않아서 다른 코트보다 가볍다
  var DryFloor = class {
    constructor(q) {
      this.rt = { width: 0, height: 0, dispose() {} };
      this.u = { uT: { value: 0 }, tP: { value: riverPaint(q.low) }, uF: { value: Array.from({ length: 19 }, () => new Se(0, 0, 1, 0)) } };
      let m = (this.mat = new Ae({ color: "#fff", roughness: 0.6, envMapIntensity: 0.35 }));
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, this.u);
        s.vertexShader = s.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vW;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\n vW=(modelMatrix*vec4(position,1.)).xyz;");
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", `#include <common>\nvarying vec3 vW; uniform sampler2D tP; uniform vec4 uF[19]; float gr=0.,nk=0.,grs=0.,oc=1.; ${pa}`)
          .replace(
            "#include <map_fragment>",
            `{ vec2 P=vW.xz; vec2 fw=fwidth(P); float px=max(fw.x,fw.y); nk=1.-smoothstep(.004,.020,px); float mk=1.-smoothstep(.02,.10,px);
 gr=n2(P*170.)*.55+n2(P*390.)*.45; float mid=fb(P*2.3+7.), big=fb(P*.31+3.);
 vec3 ap=${glc("#343e49")}*(.84+.32*big);
 float e=smoothstep(10.,9.3,abs(P.x))*smoothstep(15.,14.2,P.y); vec3 col=mix(ap,texture2D(tP,vec2((P.x+10.)/20.,1.-(P.y+5.)/20.)).rgb,e);
 // 코트 밖: 공원 잔디와 산책로
 grs=max(smoothstep(10.5,10.62,abs(P.x)),smoothstep(17.3,17.42,P.y)); float way=smoothstep(20.,20.08,P.y)*smoothstep(23.2,23.12,P.y); grs*=1.-way;
 vec3 gc=mix(${glc("#3c4a2a")},${glc("#5d6a35")},fb(P*1.7))*(.55+.9*n2(P*38.)*mk+.4*(1.-mk)); col=mix(col,gc,grs); col=mix(col,${glc("#8d8478")}*(.8+.3*mid),way*step(17.4,P.y));
 // 굵은 모래알이 박힌 바닥
 col*=1.+((gr-.5)*.62*nk+(mid-.5)*.13)*(1.-grs); col+=vec3(.05,.045,.04)*smoothstep(.80,.92,n2(P*230.+9.))*nk*(1.-grs);
 // 발과 공 바로 아래의 부드러운 그늘
 if(abs(P.x)<9.4&&P.y<13.) for(int i=0;i<19;i++){ vec4 f=uF[i]; if(f.w>.001){ vec2 q=(P-f.xy)/f.z; float d=dot(q,q); if(d<5.) oc*=1.-f.w*exp(-d*1.5); } }
 diffuseColor.rgb=col*oc; }`,
          )
          .replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(roughness+(gr-.5)*.25*nk,.95,grs);")
          .replace(
            "#include <normal_fragment_maps>",
            "{ vec2 P=vW.xz; vec2 g=(vec2(n2(P*150.+.7),n2(P*150.+vec2(9.,.3)))-.5)*.42*nk+(vec2(n2(P*19.),n2(P*19.+40.))-.5)*.05; normal=normalize((viewMatrix*vec4(g.x,1.,g.y,0.)).xyz); }",
          );
      };
      m.customProgramCacheKey = () => "dryfloor";
      this.mesh = new yt(new fn(120, 60).rotateX(-Ye / 2), m);
      this.mesh.position.set(0, 0, 25);
      this.mesh.receiveShadow = !0;
    }
    size() {}
    render() {}
  };
  // 하늘: 앞쪽은 원본 그림을 원본과 같은 각도로, 옆과 뒤는 이어지는 저녁 하늘로 채운다
  function riverSky(s) {
    let m = new yt(
      new yn(150, 64, 40),
      new sn({
        side: Mn,
        depthWrite: !1,
        fog: !1,
        uniforms: { tS: { value: skyTex() }, uT: s.time },
        vertexShader: "varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `varying vec3 vD; uniform sampler2D tS; uniform float uT; ${pa}
void main(){ vec3 d=normalize(vD); float hz=max(1e-4,length(d.xz)), te=d.y/hz, az=atan(d.x,-d.z), a=abs(az), sd=az<0.?-1.:1.;
 const float A1=.7590; float y=4.2+te*44./cos(min(a,A1)); float v=y<-.47?.188*clamp((y+44.)/43.53,0.,1.):.188+(y+.47)*.03706; float u;
 if(a<A1) u=.5+sd*.52687*tan(a); else { float R=sd>0.?.17:.11, p=1.-abs(1.-mod((a-A1)/R,2.)); u=sd>0.?1.-R*p:R*p; }
 u=clamp(u,.002,.998); vec3 c=textureGrad(tS,vec2(u,clamp(v,.004,.97)),vec2(dFdx(d.x)*.9,0.),vec2(0.,dFdy(d.y)*1.6)).rgb;
 // 그림보다 높은 하늘
 float cl=smoothstep(.46,.80,fb(d.xz/(max(d.y,.02)+.16)*1.35+vec2(uT*.002,3.))); vec3 warm=vec3(.62,.34,.27);
 vec3 hi=mix(textureLod(tS,vec2(mix(.5,u,.8),.93),5.).rgb,vec3(.075,.112,.205),smoothstep(.30,1.5,te)); hi=mix(hi,mix(warm,hi,.35),cl*.55*smoothstep(1.4,.3,te));
 c=mix(c,hi,smoothstep(.90,1.10,v));
 // 등 뒤 하늘: 해가 닿지 않는 쪽의 보랏빛 저녁과 아파트 불빛
 float bk=smoothstep(1.05,1.9,a); if(bk>0.){ vec3 b=mix(vec3(.44,.25,.24),vec3(.17,.17,.27),smoothstep(0.,.42,te)); b=mix(b,vec3(.075,.112,.205),smoothstep(.35,1.5,te)); b=mix(b,vec3(.50,.28,.27),cl*.45*smoothstep(1.2,.12,te));
  float q=az*21., id=floor(q), f=fract(q), hb=.035+.10*h2(vec2(id,3.))*step(.22,h2(vec2(id,8.))); float tw=smoothstep(.05,.07,f)*smoothstep(.95,.93,f)*smoothstep(hb+.0015,hb,te); vec3 bc=mix(vec3(.105,.085,.110),vec3(.17,.115,.12),h2(vec2(id,5.)));
  vec2 g=vec2(f*13.,te*400.), w=floor(g), k=abs(fract(g)-.5); float lit=step(.80,h2(w+id*17.))*smoothstep(.34,.26,k.x)*smoothstep(.36,.26,k.y); bc*=.82+.3*step(k.x,.32)*step(k.y,.30); bc=mix(bc,vec3(.40,.25,.26),.34+.3*smoothstep(.10,.0,te)); bc+=vec3(1.0,.62,.30)*lit*(.25+.8*h2(w+id*3.)); b=mix(b,bc,tw*step(0.,te)); c=mix(c,b,bk); }
 if(te<0.) c=mix(c,vec3(.085,.080,.080),max(bk,smoothstep(-.5,-1.2,te)));
 // 색 보정의 밝은 쪽 눌림을 미리 되돌려 원본 그림과 같은 밝기로 나오게 한다. 해와 물비늘은 더 밝아져 번진다
 vec3 h=max(c-.72,0.); c=min(c,.72)-.28*log(1.-min(h/.28,.985)); gl_FragColor=vec4(c,1.); }`,
      }),
    );
    m.position.z = 8;
    m.frustumCulled = !1;
    return m;
  }
  function riverCourt(i, t, e) {
    let [n, s] = x1(e, { fog: new vr("#c98a72", 0.0004), envK: 0.8, people: 0, rain: 0, river: 1, look: 2 }),
      r = gs(515),
      o = new yu(n),
      low = t.low,
      BX = (k, x, y, z, w, h, d, ry = 0, rx = 0) => o.add(k, bn(w, h, d), x, y, z, ry, rx),
      R = new Re();
    n.add(riverSky(s));
    s.floor = new DryFloor(t);
    n.add(s.floor.mesh);
    // 햇빛은 왼쪽 뒤에서 낮게. 하늘빛은 위에서, 반사광은 앞에서
    let sun = new gl("#ffc488", 3.7);
    sun.position.set(-8, 7, -6);
    sun.target.position.set(0, 0, 4);
    sun.castShadow = !0;
    Object.assign(sun.shadow.camera, { left: -12, right: 12.5, top: 8.6, bottom: -7.2, near: 0.3, far: 36 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.mapSize.set(t.shadow, t.shadow);
    sun.shadow.bias = -2.8e-4;
    sun.shadow.normalBias = 0.014;
    n.add(sun, sun.target);
    n.add(new Mr("#ffeef0", "#c1a596", 0.85));
    let fill = new gl("#ffd9bd", 1.25);
    fill.position.set(5, 6, 9);
    n.add(fill);
    // 해를 등진 선수의 윤곽을 살리는 노을빛
    let edge = new gl("#ff9a4e", 1.5);
    edge.position.set(7, 3.2, -8);
    n.add(edge);
    // 골대. 기둥은 공과 선수가 부딪히는 자리(lt.poleZ)에 맞춘다
    let pz = lt.poleZ - 0.16;
    BX("metal", 0, 1.72, pz, 0.21, 3.44, 0.22);
    BX("pad", 0, 0.98, pz, 0.43, 1.96, 0.42);
    BX("metal", 0, 0.085, pz, 0.65, 0.17, 0.8);
    let bar = (k, a, b, q, q2 = q, sg = 12) => {
      let v = Fe(...b).sub(Fe(...a)),
        g = new li(q2, q, v.length(), sg);
      g.applyQuaternion(new ln().setFromUnitVectors(Fe(0, 1, 0), v.clone().normalize()));
      o.add(k, g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    };
    bar("metal", [0, 2.3, pz], [0, 3.38, -0.46], 0.091);
    for (let k of [-1, 1]) bar("metal", [0, 3.36, pz], [0.76 * k, 3.78, -0.46], 0.034);
    BX("pad", 0, 2.875, -0.4, 1.88, 0.084, 0.11);
    p1(n, s, { frame: Zi("#26303b", { metalness: 0.45, roughness: 0.5 }), mark: 0.12, rim: 0.42, net: 0.12 });
    // 철망 울타리
    let wire = Zi("#141a24", { metalness: 0.4, roughness: 0.55, transparent: !0, depthWrite: !1, side: Ge, envMapIntensity: 0.3 });
    wire.onBeforeCompile = (u) => {
      u.vertexShader = u.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vQ;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vQ=uv;");
      u.fragmentShader = u.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vQ;")
        .replace(
          "#include <map_fragment>",
          "vec2 e=vec2(vQ.x+vQ.y,vQ.x-vQ.y)/.133; vec2 w=fwidth(e), d=abs(fract(e)-.5); vec2 k=1.-smoothstep(vec2(.036)-w*.6,vec2(.036)+w*.6,.5-d); float a=max(k.x,k.y); a=mix(a,.14,clamp((max(w.x,w.y)-.35)*2.2,0.,1.)); diffuseColor.a=a*.80;",
        );
    };
    wire.customProgramCacheKey = () => "wire-river";
    for (let [x, z, ry] of [
      [0, -4.6, 0],
      [9.35, 9.4, Ye / 2],
      [-9.35, 9.4, Ye / 2],
    ]) {
      let g = new fn(28, 1.95),
        q = g.attributes.uv,
        c = Math.cos(ry),
        l = -Math.sin(ry),
        at = (k, u, y, w, h, d) => BX(k, x + u * c, y, z + u * l, w, h, d, ry);
      for (let k = 0; k < q.count; k++) q.setXY(k, q.getX(k) * 28, q.getY(k) * 1.95);
      let f = new yt(g, wire);
      f.position.set(x, 1, z);
      f.rotation.y = ry;
      f.renderOrder = 3;
      n.add(f);
      for (let k = -6; k <= 6; k++) (at("thin", k * 2.33, 1, 0.055, 2.08, 0.055), at("thin", k * 2.33, 2.05, 0.075, 0.058, 0.075));
      for (let y of [0.08, 1.98]) at("thin", 0, y, 28, 0.044, 0.047);
      at("curb", 0, 0.076, 28, 0.152, 0.3);
    }
    // 벤치와 조명탑
    let glow = (() => {
        let [c, d] = ni(128, 128),
          g = d.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, "rgba(255,251,231,.93)");
        g.addColorStop(0.24, "rgba(255,220,151,.47)");
        g.addColorStop(1, "rgba(255,171,105,0)");
        d.fillStyle = g;
        d.fillRect(0, 0, 128, 128);
        return new ve({ map: Zn(c), transparent: !0, blending: wn, depthWrite: !1, fog: !1 });
      })(),
      lamp = _p("#fff5db", 3.2);
    for (let k of [-1, 1]) {
      let bx = k * 5.55,
        bz = -3.38;
      for (let q = 0; q < 6; q++) BX("wood", bx, q < 3 ? 0.46 : 0.62 + (q - 3) * 0.128, bz + (q < 3 ? q * 0.146 : -0.112), 2.72, q < 3 ? 0.05 : 0.099, q < 3 ? 0.128 : 0.05);
      for (let q of [-1, 1]) (BX("metal", bx + q * 1.09, 0.23, bz + 0.13, 0.095, 0.44, 0.35), BX("metal", bx + q * 1.09, 0.67, bz - 0.15, 0.066, 0.58, 0.05));
      let x = k * 7.93;
      bar("metal", [x, 0, -3.85], [x, 5.65, -3.85], 0.093, 0.057);
      BX("metal", x, 5.5, -3.85, 1.37, 0.104, 0.08);
      for (let q of [-1, 0, 1]) {
        let u = x + 0.44 * q;
        BX("metal", u, 5.51, -3.77, 0.407, 0.34, 0.1);
        let g = new yt(new fn(0.35, 0.265), lamp),
          h = new yt(new fn(1.6, 1.4), glow);
        g.position.set(u, 5.51, -3.715);
        h.position.set(u, 5.51, -3.64);
        h.renderOrder = 5;
        n.add(g, h);
        s.hide.push(h);
      }
    }
    // 등 뒤 공원: 나무와 산책로 가로등. 주로 세리머니 화면의 흐린 배경이 된다
    {
      let h = [];
      for (let q = 0; q < (low ? 4 : 7); q++) {
        let g = new cl(1, low ? 1 : 2),
          a = g.attributes.position;
        for (let k = 0; k < a.count; k++) {
          let w = 0.82 + 0.36 * Math.abs(Math.sin(a.getX(k) * 9 + a.getY(k) * 7 + a.getZ(k) * 5 + q));
          a.setXYZ(k, a.getX(k) * w, a.getY(k) * w, a.getZ(k) * w);
        }
        let b = 0.8 + r() * 0.6;
        g.scale(b, b * 0.85, b);
        // 덩어리 가운데에서 바깥으로 향하는 법선: 각진 면이 보이지 않는다
        g.setAttribute("normal", new se(Float32Array.from(g.attributes.position.array), 3));
        g.normalizeNormals();
        g.translate((r() - 0.5) * 1.8, 3.1 + r() * 2.2, (r() - 0.5) * 1.8);
        g.deleteAttribute("uv");
        h.push(g);
      }
      let leaf = Er(h);
      let P = [];
      for (let q = 0; q < 34; q++) {
        let k = q % 3,
          v = r();
        P.push([k ? (k === 1 ? -1 : 1) * (13 + r() * 9) : j(-19, 19, v), k ? j(7, 30, v) : 25 + r() * 8, 0.8 + r() * 0.7, r() * 6]);
      }
      let lm = Zi("#39452a", { roughness: 1, envMapIntensity: 0.5, side: Ge });
      // 잎: 가장자리를 잎 모양으로 뜯어내고 속은 어둡게, 해 받는 쪽은 노랗게
      lm.onBeforeCompile = (u) => {
        u.vertexShader = u.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vL;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vL=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;");
        u.fragmentShader = u.fragmentShader
          .replace("#include <common>", `#include <common>\nvarying vec3 vL; ${pa} float lf(vec3 p){ return n2(p.xy*6.+n2(p.yz*5.)*2.)*.34+n2(p.zy*6.5+n2(p.xz*5.)*2.+7.)*.33+n2(p.xz*6.+n2(p.xy*5.)*2.+3.)*.33; }`)
          .replace("#include <map_fragment>", "float lq=lf(vL), lw=lf(vL*2.7+3.); { float e=abs(dot(normalize(vNormal),normalize(vViewPosition))); if(lq*.45+lw*.55<.74-e*.62) discard; diffuseColor.rgb*=.10+2.6*lq*lw*(.5+.5*smoothstep(2.4,5.6,vL.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.05),smoothstep(.55,.80,lw)*.22); }")
          .replace("#include <normal_fragment_maps>", "normal=normalize(normal+(vec3(lq,lw,n2(vL.xz*11.))-.5)*1.5);");
      };
      lm.customProgramCacheKey = () => "leaf-river";
      let a = new ai(leaf, lm, P.length),
        b = new ai(Es(0.09, 0.17, 3.8, 7).translate(0, 1.9, 0), Zi("#2a211c", { roughness: 1 }), P.length);
      P.forEach(([x, z, w, y], k) => {
        R.position.set(x, 0, z);
        R.scale.set(w, w * (0.9 + r() * 0.35), w);
        R.rotation.y = y;
        R.updateMatrix();
        a.setMatrixAt(k, R.matrix);
        b.setMatrixAt(k, R.matrix);
      });
      a.frustumCulled = b.frustumCulled = !1;
      n.add(a, b);
      for (let q = -3; q <= 3; q++) {
        let x = q * 6.4 + 1.5,
          g = new yt(new yn(0.17, 14, 10), _p("#ffc98a", 5));
        bar("thin", [x, 0, 19.4], [x, 3.3, 19.4], 0.05, 0.035, 8);
        g.position.set(x, 3.42, 19.4);
        n.add(g);
      }
    }
    o.done(
      {
        metal: Zi("#26303b", { metalness: 0.45, roughness: 0.55 }),
        thin: Zi("#1d2530", { metalness: 0.45, roughness: 0.55 }),
        pad: Zi("#13202e", { roughness: 0.62 }),
        wood: Zi("#875038", { roughness: 0.7 }),
        curb: Zi("#4e4945", { roughness: 0.95 }),
      },
      { thin: !1, curb: !1 },
    );
    m1(i, s, e, Fe(0, 2, 5));
    let F = s.floor.u.uF.value,
      q = new D();
    // 발과 공 아래 그늘의 자리를 매번 알려 준다
    s.feet = (A, ball) => {
      let k = 0,
        put = (x, y, z, size, w) => {
          let up = tt(1 - y / 0.9);
          k < 19 && F[k++].set(x, z, size * (1 + y * 0.9), w * up * up);
        };
      for (let a of A) {
        if (!a.g.visible) continue;
        for (let f of ["footL", "footR"]) (a.rig.b[f].getWorldPosition(q), put(q.x, Math.max(0, q.y - 0.085), q.z, 0.17, 0.62));
        a.rig.b.pelvis.getWorldPosition(q);
        put(q.x, Math.max(0, q.y - 0.95), q.z, 0.46, 0.3);
      }
      ball.visible && put(ball.position.x, Math.max(0, ball.position.y - 0.12), ball.position.z, 0.13, 0.6);
      for (; k < 19;) F[k++].w = 0;
    };
    s.update = (h, d) => {
      s.time.value = h;
      g1(s, h, d);
    };
    return s;
  }
