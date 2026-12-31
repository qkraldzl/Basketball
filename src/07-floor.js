  var Fe = (i = 0, t = 0, e = 0) => new D(i, t, e),
    fa = (i) => new bt(i),
    ii = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',
    Me = Math.PI,
    ni = (i, t) => {
      let e = document.createElement("canvas");
      return ((e.width = i), (e.height = t), [e, e.getContext("2d")]);
    },
    Zn = (i, t = !0, e) => {
      let n = new Bs(i);
      return (t && (n.colorSpace = Qe), (n.anisotropy = 8), e && (n.wrapS = n.wrapT = Pi), n);
    },
    pa =
      "float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n2(p)*.5+n2(p*2.03+7.)*.27+n2(p*4.1+3.)*.15+n2(p*8.3)*.08;}";
  function cw() {
    let [i, t] = ni(2048, 1820),
      e = 2048 / 18,
      n = (a) => (a + 9) * e,
      s = (a) => (a + 3) * e,
      r = 0.055 * e;
    ((t.fillStyle = "#152c39"),
      t.fillRect(0, 0, 2048, 1820),
      (t.fillStyle = "#241640"),
      t.beginPath(),
      t.moveTo(n(-6.6), s(-1.575)),
      t.lineTo(n(-6.6), s(1.415)));
    let o = Math.atan2(1.415, -6.6),
      l = Math.atan2(1.415, 6.6);
    return (
      t.arc(n(0), s(0), 6.75 * e, o, l, !0),
      t.lineTo(n(6.6), s(-1.575)),
      t.fill(),
      (t.fillStyle = "#a3265a"),
      t.fillRect(n(-2.45), s(-1.575), 4.9 * e, 5.8 * e),
      (t.fillStyle = "#7c1b47"),
      t.beginPath(),
      t.arc(n(0), s(4.225), 1.8 * e, 0, Me),
      t.fill(),
      t.save(),
      t.translate(n(0), s(9.6)),
      (t.textAlign = "center"),
      (t.textBaseline = "middle"),
      (t.font = `900 ${2.7 * e}px ${ii}`),
      (t.fillStyle = "rgba(60,196,206,.55)"),
      t.fillText("뒷골목", 0, 0),
      (t.lineWidth = 7),
      (t.strokeStyle = "rgba(214,240,240,.6)"),
      t.strokeText("뒷골목", 0, 0),
      t.restore(),
      t.save(),
      t.translate(n(0), s(1.95)),
      (t.textAlign = "center"),
      (t.textBaseline = "middle"),
      (t.font = `900 ${1.5 * e}px ${ii}`),
      (t.fillStyle = "rgba(255,214,120,.42)"),
      t.fillText("네온", 0, 0),
      t.restore(),
      (t.strokeStyle = "#e9edf0"),
      (t.lineWidth = r),
      t.strokeRect(n(-7.5), s(-1.575), 15 * e, 13.4 * e),
      t.strokeRect(n(-2.45), s(-1.575), 4.9 * e, 5.8 * e),
      t.beginPath(),
      t.arc(n(0), s(4.225), 1.8 * e, 0, Me),
      t.stroke(),
      t.setLineDash([0.35 * e, 0.3 * e]),
      t.beginPath(),
      t.arc(n(0), s(4.225), 1.8 * e, Me, 0),
      t.stroke(),
      t.setLineDash([]),
      t.beginPath(),
      t.moveTo(n(-6.6), s(-1.575)),
      t.lineTo(n(-6.6), s(1.415)),
      t.arc(n(0), s(0), 6.75 * e, o, l, !0),
      t.lineTo(n(6.6), s(-1.575)),
      t.stroke(),
      t.beginPath(),
      t.arc(n(0), s(0), 1.25 * e, 0, Me),
      t.stroke(),
      Zn(i)
    );
  }
  var ma = class {
    constructor(t, e = {}) {
      ((this.rt = new jn(8, 8, { type: us, generateMipmaps: !0, minFilter: ti, magFilter: Sn })),
        (this.cam = new dn()),
        (this.tm = new qt()),
        (this.scale = t.refl),
        (this.u = {
          tRef: { value: this.rt.texture },
          uTM: { value: this.tm },
          tP: { value: (e.paint || cw)() },
          uT: { value: 0 },
          uRain: { value: e.rain ?? 1 },
          uPx: { value: new Tt(1, 1) },
          tN: { value: photo("grit") },
          tW: { value: photo("wood") },
        }));
      let n = (this.mat = new Ae({ color: "#fff", roughness: 0.8, envMapIntensity: 0.15 }));
      ((n.onBeforeCompile = (s) => {
        (Object.assign(s.uniforms, this.u),
          (s.vertexShader = s.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vW; varying vec4 vS; uniform mat4 uTM;`,
            )
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
 vW=(modelMatrix*vec4(position,1.)).xyz; vS=uTM*vec4(vW,1.);`,
            )),
          (s.fragmentShader = s.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vW; varying vec4 vS; uniform sampler2D tRef,tP,tN,tW; uniform float uT,uRain; uniform vec2 uPx; float pud,wet,gr,paintK; vec2 rn; ${pa}
${GRIT}
vec2 drops(vec2 p,float t){vec2 o=vec2(0.); for(int k=0;k<2;k++){vec2 q=p*(3.1+float(k)*1.3)+float(k)*17.3,i=floor(q),f=fract(q)-.5; float r=h2(i+float(k)*9.),c=fract(t*(.75+r*.5)+r*7.),on=step(h2(i+floor(t*(.75+r*.5)+r*7.)*1.7),.42); vec2 d=f-(vec2(h2(i+3.),h2(i+5.))-.5)*.5; float l=length(d),w=l-c*.42; o+=normalize(d+1e-5)*sin(w*60.)*exp(-w*w*700.)*(1.-c)*on;} return o;}`,
            )
            .replace(
              "#include <map_fragment>",
              e.code ||
                `
 vec2 P=vW.xz; float big=fb(P*.42+3.7),mid=fb(P*2.2+11.),fine=n2(P*95.)*.55+n2(P*230.)*.45; vec2 gt=gritAt(P); fine=clamp(mix(fine,.5+(gt.x-.5)*2.1,.68),0.,1.); mid=clamp(mid+(gt.y-.5)*1.1,0.,1.); gr=fine; vec2 cu=(P+vec2(9.,3.))/vec2(18.,16.); float inC=step(abs(P.x),8.34)*step(-2.29,P.y)*step(P.y,12.09);
 pud=smoothstep(.505,.60,big+(mid-.5)*.12)*(.55+.45*inC); wet=clamp(.62+.5*(fb(P*.9+31.)-.45)+pud,0.,1.);
 vec3 as=mix(vec3(.052,.054,.060),vec3(.118,.118,.122),fine)*(.75+.5*mid); vec3 col=as; float crack=smoothstep(.012,.0,abs(fb(P*.55+50.)-.5)-.0012)*step(.55,n2(P*.7+8.));
 if(inC>.5){vec3 p=texture2D(tP,vec2(cu.x,1.-cu.y)).rgb; paintK=smoothstep(.20,.42,mid*.55+fine*.35+n2(P*7.)*.22); paintK=min(paintK,1.-.55*smoothstep(.62,.8,fb(P*1.3+70.))); col=mix(as,p*(.72+.42*fine)*(.86+.28*mid),paintK*.94);} else {float ln=step(abs(fract(P.x*.5)-.5),.004)+step(abs(fract(P.y*.5)-.5),.004); col*=1.-.4*min(ln,1.);}
 col*=1.-.75*crack; col*=mix(1.,.50,wet); col=mix(col,col*.55,pud); diffuseColor.rgb=col;`,
            )
            .replace(
              "#include <roughnessmap_fragment>",
              `#include <roughnessmap_fragment>
 roughnessFactor=mix(mix(.62,.34,wet),.07,pud); rn=pud>.05?drops(P,uT)*uRain*pud:vec2(0.);`,
            )
            .replace(
              e.flat ? "#include <no_such_chunk>" : "#include <normal_fragment_maps>",
              "{float e=1.-pud; vec2 g=(vec2(n2(P*95.+.7),n2(P*95.+vec2(9.,.3)))-.5)*.30*e+(vec2(n2(P*21.),n2(P*21.+40.))-.5)*.10*e+rn*.16+(vec2(n2(P*3.+uT*.35),n2(P*3.+50.-uT*.3))-.5)*.012*pud; rn=g; normal=normalize((viewMatrix*vec4(g.x,1.,g.y,0.)).xyz);}",
            )
            .replace(
              "#include <opaque_fragment>",
              `{vec2 uv=vS.xy/vS.w; vec3 V=normalize(cameraPosition-vW); float nv=clamp(V.y,0.,1.),dist=length(cameraPosition-vW); vec2 o=rn*vec2(.10,.30)*mix(.55,.22,pud)/(1.+dist*.10); float bl=mix(4.0,.35,pud); vec3 r=vec3(0.); float w=0.;
 for(int i=0;i<7;i++){float f=(float(i)-3.)/3.; vec2 q=uv+o+vec2(f*.0025,f*.040)*(1.-pud*.96)*(1.+.6*(gr-.5)); float k=1.-abs(f)*.55; r+=min(textureLod(tRef,q,bl).rgb,vec3(9.))*k; w+=k;} r/=w;
 float F=${e.flat ? ".070+.930" : ".035+.965"}*pow(1.-nv,4.2); outgoingLight+=r*F*mix(wet*.85,1.35,pud)*(.75+.5*gr*(1.-pud)+.25*pud);}
#include <opaque_fragment>`,
            )));
      }),
        (n.customProgramCacheKey = () => "floor" + (e.key || "")),
        (this.mesh = new yt(new fn(80, 80).rotateX(-Me / 2), n)),
        (this.mesh.receiveShadow = !0),
        this.mesh.position.set(0, 0, 4));
    }
    size(t, e) {
      let n = Math.max(8, Math.round(t * this.scale)),
        s = Math.max(8, Math.round(e * this.scale));
      (n !== this.rt.width || s !== this.rt.height) && this.rt.setSize(n, s);
    }
    render(t, e, n, s) {
      let r = this.cam,
        o = n.position,
        l = Fe(0, 0, -1).applyQuaternion(n.quaternion),
        a = Fe(0, 1, 0).applyQuaternion(n.quaternion);
      (r.position.set(o.x, -o.y, o.z),
        r.up.set(a.x, -a.y, a.z),
        r.lookAt(o.x + l.x, -o.y - l.y, o.z + l.z),
        r.projectionMatrix.copy(n.projectionMatrix),
        (r.near = n.near),
        (r.far = n.far),
        r.updateMatrixWorld(),
        r.matrixWorldInverse.copy(r.matrixWorld).invert(),
        this.tm
          .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
          .multiply(r.projectionMatrix)
          .multiply(r.matrixWorldInverse));
      let c = s.map((h) => h.visible);
      (s.forEach((h) => (h.visible = !1)), (this.mesh.visible = !1));
      let u = t.shadowMap.autoUpdate;
      ((t.shadowMap.autoUpdate = !1),
        t.setRenderTarget(this.rt),
        t.clear(),
        t.render(e, r),
        t.setRenderTarget(null),
        (t.shadowMap.autoUpdate = u),
        s.forEach((h, d) => (h.visible = c[d])),
        (this.mesh.visible = !0));
    }
  };
  function hw(i, t, e, { vertical: n = !1, frame: s = !1, k: r = 3.4 } = {}) {
    let o = [...i],
      l = 190,
      a = n ? l * 1.35 : l * o.length * 1.02 + 120,
      c = n ? l * 1.1 * o.length + 110 : l * 1.45,
      [u, h] = ni(Math.round(a), Math.round(c));
    ((h.textAlign = "center"), (h.textBaseline = "middle"), (h.font = `700 ${l * 0.86}px ${ii}`), (h.lineJoin = h.lineCap = "round"));
    let d = fa(t),
      p = (f) => o.forEach((y, v) => (n ? f(y, a / 2, 55 + l * 1.1 * (v + 0.5)) : f(y, 60 + l * 1.02 * (v + 0.5), c / 2 + 6))),
      m = (f) =>
        `rgba(${d
          .clone()
          .convertLinearToSRGB()
          .toArray()
          .map((y) => Math.round(y * 255))
          .join(",")},${f})`;
    h.shadowColor = m(1);
    for (let [f, y, v] of [
      [46, 13, 0.55],
      [22, 9, 0.8],
      [8, 7, 1],
    ])
      ((h.shadowBlur = f),
        (h.lineWidth = y),
        (h.strokeStyle = m(v)),
        p((b, _, w) => h.strokeText(b, _, w)),
        s && (h.beginPath(), h.roundRect ? h.roundRect(24, 24, a - 48, c - 48, 26) : h.rect(24, 24, a - 48, c - 48), h.stroke()));
    ((h.shadowBlur = 0),
      (h.lineWidth = 3.4),
      (h.strokeStyle = "rgba(255,255,255,.92)"),
      p((f, y, v) => h.strokeText(f, y, v)),
      s && (h.beginPath(), h.roundRect ? h.roundRect(24, 24, a - 48, c - 48, 26) : h.rect(24, 24, a - 48, c - 48), h.stroke()));
    let x = new ve({ map: Zn(u), transparent: !0, blending: wn, depthWrite: !1, color: new bt(r, r, r), fog: !1 }),
      g = new yt(new fn((e * a) / c, e), x);
    return ((g.userData.k = r), g);
  }
  function uw(i, t, e, n, { vertical: s = !0, sub: r = "" } = {}) {
    let o = [...i],
      l = 170,
      a = s ? 250 : l * o.length + 110,
      c = s ? l * o.length + 120 : 250,
      [u, h] = ni(a, c),
      d = h.createLinearGradient(0, 0, 0, c);
    (d.addColorStop(0, t[0]),
      d.addColorStop(1, t[1]),
      (h.fillStyle = d),
      h.fillRect(0, 0, a, c),
      (h.strokeStyle = "rgba(255,255,255,.35)"),
      (h.lineWidth = 10),
      h.strokeRect(14, 14, a - 28, c - 28),
      (h.fillStyle = e),
      (h.textAlign = "center"),
      (h.textBaseline = "middle"),
      (h.font = `900 ${l * 0.9}px ${ii}`),
      o.forEach((f, y) => (s ? h.fillText(f, a / 2, 60 + l * (y + 0.5)) : h.fillText(f, 55 + l * (y + 0.5), c / 2 + 4))),
      r && ((h.font = `700 44px ${ii}`), h.fillText(r, a / 2, c - 38)));
    for (let f = 0; f < 260; f++)
      ((h.fillStyle = `rgba(0,0,0,${Math.random() * 0.1})`),
        h.fillRect(Math.random() * a, Math.random() * c, 2 + Math.random() * 3, 10 + Math.random() * 90));
    let p = Zn(u),
      m = (n * a) / c,
      x = new Ae({ color: "#111", emissive: "#fff", emissiveMap: p, emissiveIntensity: 1.25, roughness: 0.3 }),
      g = new Ae({ color: "#1a1c22", roughness: 0.6 });
    return new yt(new xn(m, n, 0.28), [g, g, g, g, x, x]);
  }
  function h1(i, t) {
    let [e, n] = ni(1024, 1024),
      [s, r] = ni(1024, 1024),
      o = { brick: "#4a2f2a", tile: "#4c4f52", conc: "#3d3f45", cream: "#5b5346" }[t];
    if (
      ((n.fillStyle = o),
      n.fillRect(0, 0, 1024, 1024),
      (r.fillStyle = "#000"),
      r.fillRect(0, 0, 1024, 1024),
      t === "brick" || t === "cream")
    )
      for (let l = 0; l < 64; l++)
        for (let a = 0; a < 33; a++) {
          let c = 0.74 + i() * 0.42;
          ((n.fillStyle =
            t === "brick"
              ? `rgb(${(88 * c) | 0},${(50 * c) | 0},${(42 * c) | 0})`
              : `rgb(${(112 * c) | 0},${(100 * c) | 0},${(82 * c) | 0})`),
            n.fillRect(a * 32 - (l & 1 ? 16 : 0) + 1, l * 16 + 1, 30, 14));
        }
    else if (t === "tile")
      for (let l = 0; l < 52; l++)
        for (let a = 0; a < 52; a++) {
          let c = 0.8 + i() * 0.3;
          ((n.fillStyle = `rgb(${(82 * c) | 0},${(86 * c) | 0},${(90 * c) | 0})`), n.fillRect(a * 20 + 1, l * 20 + 1, 18, 18));
        }
    // 실제 벽 사진을 깔고 벽마다 색을 입힌다
    {
      let M = photo(t === "brick" || t === "cream" ? "brick" : "conc").image,
        q = t === "brick" || t === "cream" ? 256 : 341.34;
      if (M && M.width) {
        n.globalAlpha = t === "tile" ? 0.55 : 1;
        for (let l = 0; l < 1024; l += q) for (let a = 0; a < 1024; a += q) n.drawImage(M, a, l, q + 1, q + 1);
        n.globalAlpha = 1;
        n.globalCompositeOperation = "multiply";
        n.fillStyle = { brick: "#8a6a62", tile: "#7d858c", conc: "#6f727a", cream: "#a39a86" }[t];
        n.fillRect(0, 0, 1024, 1024);
        n.globalCompositeOperation = "source-over";
        if (t === "cream") ((n.fillStyle = "rgba(120,110,92,.42)"), n.fillRect(0, 0, 1024, 1024));
      }
    }
    for (let l = 0; l < 900; l++) {
      let a = i() * 1024,
        c = i() * 1024;
      ((n.fillStyle = `rgba(0,0,0,${i() * 0.1})`), n.fillRect(a, c, 3 + i() * 26, 20 + i() * 170));
    }
    for (let l = 0; l < 3; l++)
      for (let a = 0; a < 4; a++) {
        let c = 46 + a * 252,
          u = 50 + l * 340,
          h = 176,
          d = 196,
          p = i(),
          m = i();
        if (
          ((n.fillStyle = "#15171b"),
          n.fillRect(c - 10, u - 10, h + 20, d + 24),
          (n.fillStyle = "#0b1018"),
          n.fillRect(c, u, h, d),
          p < 0.46)
        ) {
          let x = m < 0.55 ? [255, 190, 112] : m < 0.8 ? [196, 222, 255] : [255, 120, 190],
            g = 0.35 + i() * 0.65,
            f = r.createLinearGradient(0, u, 0, u + d);
          if (
            (f.addColorStop(0, `rgba(${x},${g})`),
            f.addColorStop(1, `rgba(${x},${g * 0.45})`),
            (r.fillStyle = f),
            r.fillRect(c + 4, u + 4, h - 8, d - 8),
            i() < 0.6)
          ) {
            r.fillStyle = "rgba(0,0,0,.55)";
            let y = i() * 0.5;
            r.fillRect(c + 4, u + 4, h * y, d - 8);
            for (let v = 0; v < 9; v++) r.fillRect(c + 4, u + 8 + v * 21, h - 8, 5);
          }
          if (i() < 0.35) {
            r.fillStyle = "rgba(0,0,0,.85)";
            let y = c + 30 + i() * 90;
            (r.beginPath(), r.arc(y, u + 92, 17, 0, 7), r.fill(), r.fillRect(y - 27, u + 108, 54, 90));
          }
        }
        ((r.fillStyle = "#000"),
          r.fillRect(c + h / 2 - 4, u, 8, d),
          (n.fillStyle = "#2a2d33"),
          n.fillRect(c + h / 2 - 4, u, 8, d),
          (n.fillStyle = "#5a5d62"),
          n.fillRect(c - 14, u + d + 6, h + 28, 14));
      }
    return ((n.fillStyle = "rgba(0,0,0,.35)"), n.fillRect(0, 1e3, 1024, 24), { map: Zn(e, !0, !0), emissiveMap: Zn(s, !0, !0) });
  }
  function dw(i, t, e, n = !0) {
    let [s, r] = ni(1024, 384),
      o = r.createLinearGradient(0, 90, 0, 384);
    if (
      (o.addColorStop(0, e[0]),
      o.addColorStop(1, e[1]),
      (r.fillStyle = "#0c0d10"),
      r.fillRect(0, 0, 1024, 384),
      (r.fillStyle = o),
      r.fillRect(20, 96, 984, 272),
      n)
    )
      for (let a = 0; a < 5; a++) {
        ((r.fillStyle = "rgba(30,24,20,.7)"), r.fillRect(30, 150 + a * 46, 640, 5));
        for (let c = 34; c < 662; c += 10 + i() * 9) {
          r.fillStyle = `hsl(${20 + i() * 50 + (i() < 0.25 ? 170 : 0)},${8 + i() * 16}%,${20 + i() * 26}%)`;
          let u = 18 + i() * 18;
          r.fillRect(c, 150 + a * 46 - u, 7 + i() * 7, u);
        }
      }
    ((r.fillStyle = "rgba(20,16,20,.88)"),
      r.beginPath(),
      r.arc(806, 196, 19, 0, 7),
      r.fill(),
      r.fillRect(776, 214, 60, 80),
      (r.fillStyle = "rgba(40,30,26,.95)"),
      r.fillRect(708, 280, 230, 90),
      (r.fillStyle = "#17181c"));
    for (let a of [20, 346, 680, 996]) r.fillRect(a, 92, 10, 280);
    let l = r.createLinearGradient(0, 0, 1024, 0);
    return (
      l.addColorStop(0, e[2]),
      l.addColorStop(1, e[3]),
      (r.fillStyle = l),
      r.fillRect(0, 6, 1024, 82),
      (r.fillStyle = "#fff"),
      (r.font = `900 62px ${ii}`),
      (r.textAlign = "center"),
      (r.textBaseline = "middle"),
      r.fillText(t, 512, 50),
      Zn(s)
    );
  }
  var Dl = class {
    constructor() {
      ((this.N = 12), (this.M = 6), (this.p = []), (this.q = []), (this.links = []));
      let { N: t, M: e } = this;
      for (let n = 0; n <= e; n++)
        for (let s = 0; s < t; s++) {
          let r = ((s + (n & 1) * 0.5) / t) * 2 * Me,
            o = n / e,
            l = j(lt.rimR, 0.125, Math.pow(o, 0.72)),
            a = Fe(Math.cos(r) * l, lt.rimY - 0.012 - o * 0.43, Math.sin(r) * l);
          (this.p.push(a), this.q.push(a.clone()));
        }
      for (let n = 0; n < e; n++)
        for (let s = 0; s < t; s++) {
          let r = n * t + s,
            o = n & 1;
          for (let l of [(s + (o ? 0 : -1) + t) % t, (s + (o ? 1 : 0)) % t]) {
            let a = (n + 1) * t + l;
            this.links.push([r, a, this.p[r].distanceTo(this.p[a])]);
          }
        }
      ((this.mesh = new ai(
        new li(0.0052, 0.0052, 1, 5, 1),
        new Ae({ color: "#f2f4f7", roughness: 0.7, emissive: "#8fa4c8", emissiveIntensity: 0.1 }),
        this.links.length,
      )),
        (this.mesh.castShadow = !0),
        (this.mesh.frustumCulled = !1),
        (this.acc = 0),
        (this.o = new Re()),
        (this.up = Fe(0, 1, 0)),
        (this.d = Fe()),
        (this.kick = 0));
      for (let n = 0; n < 90; n++) this.sub(1 / 120, null);
      this.draw();
    }
    sub(t, e) {
      let { N: n, p: s, q: r } = this;
      for (let l = n; l < s.length; l++) {
        let a = s[l],
          c = r[l],
          u = a.x,
          h = a.y,
          d = a.z;
        ((a.x += (a.x - c.x) * 0.986), (a.y += (a.y - c.y) * 0.986 - 9.8 * t * t * 0.8), (a.z += (a.z - c.z) * 0.986), c.set(u, h, d));
      }
      let o = lt.ballR + 0.008;
      for (let l = 0; l < 4; l++) {
        for (let [a, c, u] of this.links) {
          let h = s[a],
            d = s[c],
            p = d.x - h.x,
            m = d.y - h.y,
            x = d.z - h.z,
            g = Math.sqrt(p * p + m * m + x * x) || 1e-6,
            f = (g - u) / g;
          if (f < 0 && f > -0.35) continue;
          let y = a < n ? 0 : 0.5,
            v = a < n ? 1 : 0.5;
          ((h.x += p * f * y), (h.y += m * f * y), (h.z += x * f * y), (d.x -= p * f * v), (d.y -= m * f * v), (d.z -= x * f * v));
        }
        for (let a = 1; a <= this.M; a++)
          for (let c = 0; c < n; c++) {
            let u = s[a * n + c],
              h = s[a * n + ((c + 6) % n)],
              d = u.x - h.x,
              p = u.z - h.z,
              m = Math.hypot(d, p),
              x = 0.19;
            if (m < x && m > 1e-5) {
              let g = ((x - m) / m) * 0.12;
              ((u.x += d * g), (u.z += p * g), (h.x -= d * g), (h.z -= p * g));
            }
          }
        if (e)
          for (let a = n; a < s.length; a++) {
            let c = s[a],
              u = c.x - e.x,
              h = c.y - e.y,
              d = c.z - e.z,
              p = Math.sqrt(u * u + h * h + d * d);
            if (p < o && p > 1e-5) {
              let m = (o - p) / p;
              ((c.x += u * m), (c.y += h * m), (c.z += d * m));
            }
          }
      }
    }
    update(t, e) {
      this.acc = Math.min(this.acc + t, 0.05);
      let n = e && Math.hypot(e.x, e.z) < 0.5 && e.y > 2.4 && e.y < 3.3 ? e : null;
      for (; this.acc > 1 / 120;) ((this.acc -= 1 / 120), this.sub(1 / 120, n));
      this.draw();
    }
    shake(t) {
      for (let e = this.N; e < this.p.length; e++)
        ((this.q[e].x += (Math.random() - 0.5) * 0.02 * t), (this.q[e].z += (Math.random() - 0.5) * 0.02 * t), (this.q[e].y -= 0.008 * t));
    }
    draw() {
      let { o: t, d: e, up: n } = this;
      (this.links.forEach(([s, r], o) => {
        let l = this.p[s],
          a = this.p[r];
        e.subVectors(a, l);
        let c = e.length();
        (t.position.addVectors(l, a).multiplyScalar(0.5),
          t.quaternion.setFromUnitVectors(n, e.divideScalar(c || 1)),
          t.scale.set(1, c, 1),
          t.updateMatrix(),
          this.mesh.setMatrixAt(o, t.matrix));
      }),
        (this.mesh.instanceMatrix.needsUpdate = !0));
    }
  };
  function u1(i, t, e) {
    let n = new Xe(),
      s = gs(77),
      r = { scene: e, root: n, hide: [], flick: [], fog: new vr("#12142a", 0.016), envK: 0.75, people: 1, rain: 1 };
    (e.add(n), (e.fog = r.fog));
    let o = (U, C = {}) => new Ae({ color: U, roughness: 0.6, ...C }),
      l = (U, C, F, P, H, L, z, O = 0) => {
        let q = new yt(new xn(U, C, F), P);
        return (q.position.set(H, L, z), (q.rotation.y = O), n.add(q), q);
      };
    (n.add(
      new yt(
        new yn(150, 32, 16),
        new sn({
          side: Mn,
          depthWrite: !1,
          fog: !1,
          vertexShader:
            "varying vec3 v; void main(){v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: `varying vec3 v; ${pa} void main(){vec2 p=v.xz/(max(v.y,.04)+.18); float c=fb(p*1.3+4.)*.65+fb(p*3.1)*.35; float h=clamp(v.y,0.,1.); vec3 k=mix(vec3(.105,.055,.120),vec3(.012,.016,.040),pow(h,.45)); k+=vec3(.075,.040,.075)*smoothstep(.36,.72,c)*(1.-h*.6); gl_FragColor=vec4(k,1.);}`,
        }),
      ),
    ),
      (r.floor = new ma(t)),
      n.add(r.floor.mesh));
    let a = Object.fromEntries(["brick", "tile", "conc", "cream"].map((U) => [U, [h1(s, U), h1(s, U)]])),
      c = (U, C, F, P, H, L) => {
        let z = a[L][s() < 0.5 ? 0 : 1],
          O = new xn(U, C, F),
          q = O.attributes.uv,
          it = O.attributes.normal,
          It = Math.floor(s() * 4) * 0.246,
          Ot = Math.floor(s() * 3) / 3;
        for (let Mt = 0; Mt < q.count; Mt++) {
          let Kt = Math.abs(it.getX(Mt)) > 0.5 ? F : U;
          q.setXY(Mt, (q.getX(Mt) * Kt) / 10 + It, (q.getY(Mt) * C) / 10 + Ot);
        }
        let Ht = new Ae({ ...z, emissive: "#fff", emissiveIntensity: 0.85, roughness: 0.82, envMapIntensity: 0.3 }),
          Q = o("#17181d"),
          st = new yt(O, [Ht, Ht, Q, Q, Ht, Ht]);
        return (st.position.set(P, C / 2, H), (st.receiveShadow = !0), n.add(st), st);
      };
    (c(8.6, 13.4, 7, -9.2, -9.6, "brick"),
      c(6.4, 17, 7, 1, -10.4, "tile"),
      c(7.4, 11.5, 7, 10.4, -9.6, "cream"),
      c(5, 22, 6, -2.8, -17.5, "conc"),
      c(6, 26, 6, 6, -19, "tile"),
      c(6, 12, 9, -14.4, -1.5, "cream"),
      c(6, 15.5, 8, -14.6, 7.6, "conc"),
      c(6, 10.5, 9, -14.2, 16.6, "brick"),
      c(6, 14, 8.6, 14.4, -1.6, "brick"),
      c(6, 11, 8.6, 14.6, 7.4, "tile"),
      c(6, 16, 9, 14.4, 16.4, "conc"),
      c(9, 12.5, 6, -6.4, 23, "tile"),
      c(9, 15, 6, 4.6, 23.5, "brick"),
      c(7, 11, 6, 13.5, 24, "cream"));
    {
      let [U, C] = ni(1024, 256);
      ((C.fillStyle = "#05060c"), C.fillRect(0, 0, 1024, 256));
      for (let P = 0; P < 2600; P++) {
        let H = s();
        ((C.fillStyle = `rgba(${H < 0.6 ? "255,196,130" : H < 0.85 ? "170,205,255" : "255,120,190"},${0.25 + s() * 0.7})`),
          C.fillRect(((s() * 256) | 0) * 4, ((s() * 50) | 0) * 5 + 6, 2, 3));
      }
      let F = Zn(U, !0, !0);
      for (let P = 0; P < 30; P++) {
        let H = (P / 30) * 2 * Me + s() * 0.1,
          L = 62 + s() * 30,
          z = 18 + s() * 34,
          O = 9 + s() * 8,
          q = new Ae({ color: "#07080f", emissive: "#fff", emissiveIntensity: 0.75, emissiveMap: F.clone(), roughness: 1 });
        (q.emissiveMap.repeat.set(O / 34, z / 40), q.emissiveMap.offset.set(s(), s()), (q.emissiveMap.needsUpdate = !0));
        let it = new yt(new xn(O, z, O), q);
        (it.position.set(Math.cos(H) * L, z / 2, 5 + Math.sin(H) * L), it.lookAt(0, z / 2, 5), n.add(it));
      }
    }
    let u = (U, C, F, P, H, L, z = 1.5, O = !0) => {
      let q = new yt(new fn(F, F * 0.375), new ve({ map: dw(s, U, C, O), color: new bt(z, z, z) }));
      (q.position.set(P, F * 0.1875 + 0.06, H), (q.rotation.y = L), n.add(q));
      let it = l(F + 0.2, 0.1, 1, o("#20242c", { roughness: 0.4 }), P + Math.sin(L) * 0.5, F * 0.375 + 0.16, H + Math.cos(L) * 0.5, L);
      return ((it.rotation.x = 0), q);
    };
    (u("야식마트 24", ["#fff3d4", "#ffd89a", "#0e7a5a", "#12a06a"], 7.6, -9, -6.04, 0, 1.55),
      u("달빛 만화방", ["#ffd9b0", "#c9793a", "#5a2a8c", "#a8327c"], 6, 1, -6.84, 0, 0.95),
      u("왕손 분식", ["#ffe2b8", "#ff9c5a", "#c22626", "#e2572a"], 6.8, 10.4, -6.04, 0, 1.25),
      u("새벽 세탁소", ["#dff0ff", "#8fc0e8", "#1a4aa0", "#2c74c8"], 7.6, -11.34, 7.6, Me / 2, 0.9),
      u("번개 오락실", ["#e0b8ff", "#5a3aff", "#d01c8c", "#6a28e0"], 7.6, 11.54, 7.4, -Me / 2, 1.1));
    let h = (U, C, F, P, H, L, z = 0, O) => {
      let q = hw(U, C, F, O);
      return (q.position.set(P, H, L), (q.rotation.y = z), n.add(q), q);
    };
    (h("노래방", "#ff2d8e", 1.45, 1, 5.35, -6.78, 0, { frame: !0 }),
      r.flick.push(h("심야식당", "#ff8a2a", 0.95, -8.7, 4.35, -6)),
      h("당구장", "#28e0ff", 1.15, 10.3, 4.6, -6, 0, { frame: !0 }),
      h("별이 빛나는 밤", "#8a6bff", 0.95, 1, 8.2, -6.8),
      h("라면", "#ffd23f", 1.3, -11.3, 5, -1.8, Me / 2, { frame: !0 }),
      h("오락실", "#ff3df0", 1.5, 11.42, 5, 7.2, -Me / 2, { frame: !0 }),
      h("빨래끝", "#46b8ff", 1.1, -11.4, 4.6, 7.6, Me / 2),
      h("골목", "#ff3b3b", 1.6, 11.3, 5.6, -1.4, -Me / 2),
      h("24시", "#3dffa2", 1, -5.6, 6.6, -5.98),
      h("네온 코트", "#ff2d8e", 1.5, -4.6, 6.2, 19.9, Me),
      h("막걸리", "#ffd23f", 1.2, 4.8, 5.4, 20.4, Me, { frame: !0 }));
    let d = (U, C, F, P, H, L, z, O, q) => {
      let it = uw(U, C, F, P, q);
      (it.position.set(H, L, z), (it.rotation.y = O), n.add(it));
    };
    (d("국밥", ["#d42a2a", "#8e1414"], "#fff", 1.8, -4.35, 6, -5.5, 0),
      d("피시방", ["#1b5ae0", "#0d2f8e"], "#fff", 2.4, 4.75, 6.4, -6.2, 0),
      d("치킨", ["#ffb01f", "#e06a10"], "#3a1204", 1.7, 6.15, 4.6, -5.5, 0),
      d("사진관", ["#0f9a8e", "#0a5b66"], "#eafff8", 2.2, -13 + 1.9, 5.8, 3, (Me / 2) * 0),
      d("미용실", ["#ff5fa8", "#b3246e"], "#fff", 2.2, 11, 6.2, 2.8, 0),
      d("만두", ["#f2f2ea", "#cfd2c4"], "#b01818", 1.6, -5.35, 9.2, -5.6, 0),
      d("약국", ["#2fbf5b", "#137a35"], "#fff", 1.6, 11.05, 9, 11.6, 0),
      d("전당포", ["#6a2ad0", "#34107a"], "#ffe27a", 2.2, -11.1, 8.8, 11.8, 0));
    let p = { metal: [], dark: [], pale: [] },
      m = (U, C, F, P, H, L = 0, z = 0, O = 0) => {
        (C.applyMatrix4(new qt().compose(Fe(F, P, H), new ln().setFromEuler(new Vn(z, L, O)), Fe(1, 1, 1))), p[U].push(C));
      },
      x = (U, C, F) => new xn(U, C, F),
      g = (U, C, F, P = 14) => new li(U, C, F, P);
    for (let U = 0; U < 34; U++) {
      let C = U % 4,
        F = s(),
        P = 3.9 + Math.floor(s() * 4) * 2.1,
        [H, L, z] =
          C === 0
            ? [j(-13, -5.2, F), -5.85, 0]
            : C === 1
              ? [j(6.8, 13.8, F), -5.85, 0]
              : C === 2
                ? [-11.1, j(-5, 20, F), Me / 2]
                : [11.15, j(-5, 20, F), Me / 2];
      m("pale", x(0.92, 0.66, 0.34), H, P, L, z);
      let O = C < 2 ? [0, 0.18] : [C === 2 ? 0.18 : -0.18, 0];
      (m("dark", g(0.25, 0.25, 0.02, 18), H + O[0], P, L + O[1], z, (Me / 2) * (C < 2 ? 1 : 0), C < 2 ? 0 : Me / 2),
        m("metal", x(0.9, 0.04, 0.4), H, P - 0.36, L, z));
    }
    for (let [U, C] of [
      [-12.9, -6],
      [-5, -6],
      [4.4, -6.8],
      [6.8, -6],
      [-11.32, 3.3],
      [11.4, 3.2],
    ]) {
      m("metal", g(0.055, 0.055, 11, 8), U, 5.5, C);
      for (let F = 1; F < 11; F += 2.4) m("dark", g(0.075, 0.075, 0.07, 8), U, F, C);
    }
    for (let U of [-9.7, 9.7])
      for (let C of [-3.4, 13.4]) (m("dark", g(0.09, 0.14, 9, 12), U, 4.5, C), m("dark", x(0.7, 0.7, 0.5), U, 0.35, C));
    let f = lt.halfW + 0.06,
      y = lt.zMin - 0.06,
      v = lt.zMax + 0.06,
      b = 4.2;
    for (let U = 0; U <= 6; U++) {
      let C = j(y, v, U / 6);
      for (let F of [-f, f]) m("metal", g(0.038, 0.038, b, 10), F, b / 2, C);
    }
    for (let U = 1; U < 7; U++) m("metal", g(0.038, 0.038, b, 10), j(-f, f, U / 7), b / 2, y);
    for (let U of [0.12, b / 2, b]) {
      for (let C of [-f, f]) m("metal", g(0.026, 0.026, v - y, 8), C, U, (y + v) / 2, 0, Me / 2);
      m("metal", g(0.026, 0.026, f * 2, 8), 0, U, y, 0, 0, Me / 2);
    }
    (m("dark", g(0.105, 0.125, 3.4, 18), 0, 1.7, lt.poleZ), m("dark", x(0.9, 0.1, 0.9), 0, 0.05, lt.poleZ));
    for (let U of [3, 3.5]) m("dark", x(0.1, 0.1, 1.32), 0, U, lt.poleZ + 0.68);
    (m("dark", g(0.06, 0.06, 1.3, 10), 0, 3.05, lt.poleZ + 0.55, 0, Me / 2 - 0.5),
      m("metal", x(1.86, 0.05, 0.05), 0, 2.88, -0.43),
      m("metal", x(1.86, 0.05, 0.05), 0, 3.97, -0.43),
      m("metal", x(0.05, 1.12, 0.05), -0.92, 3.425, -0.43),
      m("metal", x(0.05, 1.12, 0.05), 0.92, 3.425, -0.43));
    for (let [U, C, F] of [
      [-9.6, 3.2, Me / 2],
      [-9.6, 6.6, Me / 2],
      [9.6, 4.6, Me / 2],
    ])
      (m("pale", x(1.8, 0.06, 0.42), U, 0.46, C, F),
        m("dark", x(0.06, 0.45, 0.36), U, 0.22, C - 0.7, F),
        m("dark", x(0.06, 0.45, 0.36), U, 0.22, C + 0.7, F));
    for (let [U, C] of [
      [-5.9, -5.2],
      [-5.25, -5.3],
      [5.4, -5.3],
      [10.6, 1.5],
      [-10.4, 11.6],
    ])
      (m("dark", g(0.27, 0.23, 0.78, 16), U, 0.39, C), m("metal", g(0.285, 0.285, 0.05, 16), U, 0.8, C));
    for (let U = 0; U < 9; U++)
      m("pale", x(0.5, 0.34, 0.38), 3.9 + (U % 3) * 0.55 + s() * 0.05, 0.17 + Math.floor(U / 3) * 0.35, -5.6 + s() * 0.08, s() * 0.15);
    let _ = {
      metal: o("#767c86", { metalness: 0.85, roughness: 0.38 }),
      dark: o("#1b1e26", { metalness: 0.4, roughness: 0.45 }),
      pale: o("#7d8188", { roughness: 0.7 }),
    };
    for (let U in p) {
      let C = new yt(Er(p[U].map((F) => (F.index ? F.toNonIndexed() : F))), _[U]);
      ((C.castShadow = C.receiveShadow = !0), n.add(C));
    }
    let w = (U, C, F, P) => {
      let [H, L] = ni(256, 480);
      ((L.fillStyle = `hsl(${P},75%,34%)`), L.fillRect(0, 0, 256, 480), (L.fillStyle = "#f4f8ff"), L.fillRect(18, 26, 220, 262));
      for (let it = 0; it < 4; it++)
        for (let It = 0; It < 6; It++)
          ((L.fillStyle = `hsl(${s() * 360},38%,42%)`),
            L.fillRect(30 + It * 35, 38 + it * 62, 22, 42),
            (L.fillStyle = "#ff4a4a"),
            L.fillRect(34 + It * 35, 84 + it * 62, 14, 6));
      ((L.fillStyle = "#0c0d10"),
        L.fillRect(40, 400, 176, 44),
        (L.fillStyle = "#fff"),
        (L.font = `900 40px ${ii}`),
        (L.textAlign = "center"),
        L.fillText("시원한 음료", 128, 344));
      let z = o("#22242a"),
        O = new ve({ map: Zn(H), color: new bt(1.5, 1.5, 1.5) }),
        q = new yt(x(0.98, 1.85, 0.72), [z, z, z, z, O, z]);
      (q.position.set(U, 0.93, C), (q.rotation.y = F), n.add(q));
    };
    (w(-3.9, -5.35, 0, 0), w(-2.85, -5.35, 0, 215), w(10.9, 13.2, -Me / 2, 150));
    let R = new Ae({ color: "#8b94a4", metalness: 0.7, roughness: 0.42, transparent: !0, depthWrite: !1, side: Ge });
    R.onBeforeCompile = (U) => {
      ((U.vertexShader = U.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec2 vQ;`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
 vQ=uv;`,
        )),
        (U.fragmentShader = U.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec2 vQ;`,
          )
          .replace(
            "#include <map_fragment>",
            "vec2 e=vec2(vQ.x+vQ.y,vQ.x-vQ.y)/.085; vec2 w=fwidth(e), d=abs(fract(e)-.5); vec2 L=vec2(.052); vec2 k=1.-smoothstep(L-w*.6,L+w*.6,.5-d); float a=max(k.x,k.y); a=mix(a,.20,clamp((max(w.x,w.y)-.35)*2.2,0.,1.)); diffuseColor.a=a*.92;",
          )));
    };
    let I = (U, C, F, P) => {
      let H = new fn(U, b),
        L = H.attributes.uv;
      for (let O = 0; O < L.count; O++) L.setXY(O, L.getX(O) * U, L.getY(O) * b);
      let z = new yt(H, R);
      return (z.position.set(C, b / 2, F), (z.rotation.y = P), (z.renderOrder = 3), n.add(z), z);
    };
    (I(f * 2, 0, y, 0), I(v - y, -f, (y + v) / 2, Me / 2), I(v - y, f, (y + v) / 2, -Me / 2), (r.near = I(f * 2, 0, v, Me)));
    {
      let [U, C] = ni(1024, 588);
      (C.clearRect(0, 0, 1024, 588),
        (C.strokeStyle = "rgba(255,255,255,.95)"),
        (C.lineWidth = 26),
        C.strokeRect(13, 13, 998, 562),
        (C.lineWidth = 24));
      let F = 1024 / 1.83;
      C.strokeRect(512 - 0.295 * F, 588 - 0.15 * F - 0.45 * F, 0.59 * F, 0.45 * F);
      let P = new yt(
        x(1.83, 1.05, 0.035),
        new Je({
          color: "#a9c4d8",
          transparent: !0,
          opacity: 0.17,
          roughness: 0.05,
          metalness: 0,
          envMapIntensity: 2.2,
          specularIntensity: 1,
          depthWrite: !1,
        }),
      );
      (P.position.set(0, 3.425, lt.boardZ - 0.02), (P.renderOrder = 2), n.add(P));
      let H = new yt(
        new fn(1.83, 1.05),
        new Ae({
          map: Zn(U),
          transparent: !0,
          roughness: 0.5,
          emissive: "#fff",
          emissiveMap: Zn(U),
          emissiveIntensity: 0.05,
          side: Ge,
          depthWrite: !1,
        }),
      );
      (H.position.set(0, 3.425, lt.boardZ), (H.renderOrder = 4), (H.castShadow = !1), n.add(H), (r.board = H));
    }
    {
      let U = new Ae({ color: "#ff4a12", metalness: 0.5, roughness: 0.32, emissive: "#ff3a08", emissiveIntensity: 0.28 }),
        C = (r.rim = new Xe()),
        F = new yt(new Os(lt.rimR, lt.tube, 12, 56), U),
        P = new yt(new Os(lt.rimR, 0.006, 8, 48), U);
      ((F.rotation.x = P.rotation.x = Me / 2), (P.position.y = -0.032));
      let H = new yt(x(0.18, 0.12, 0.1), U);
      H.position.set(0, -0.03, -0.325);
      let L = new yt(x(0.16, 0.018, 0.15), U);
      (L.position.set(0, 0, -0.26),
        C.add(F, P, H, L),
        (C.position.y = lt.rimY),
        C.traverse((z) => {
          z.castShadow = !0;
        }),
        n.add(C),
        (r.net = new Dl()),
        n.add(r.net.mesh));
    }
    let T = [],
      M = (U, C, F, P) => {
        let H = [];
        for (let z = 0; z <= 24; z++) {
          let O = z / 24;
          H.push(Fe(j(U[0], C[0], O), j(U[1], C[1], O) - Math.sin(O * Me) * F, j(U[2], C[2], O)));
        }
        let L = new yt(new ul(new qo(H), 40, 0.012, 5), o("#08090c"));
        if ((n.add(L), P))
          for (let z = 1; z < 24; z += 1.5) {
            let O = z / 24;
            T.push(Fe(j(U[0], C[0], O), j(U[1], C[1], O) - Math.sin(O * Me) * F - 0.1, j(U[2], C[2], O)));
          }
      };
    (M([-9.7, 7.6, -3.4], [9.7, 7.4, -3.4], 0.9, !0),
      M([-9.7, 7.8, -3.4], [-9.7, 7.8, 13.4], 0.8, !0),
      M([9.7, 7.8, -3.4], [9.7, 7.8, 13.4], 0.8, !0));
    for (let U = 0; U < 9; U++) M([-11.3, 8 + s() * 3, -4 + U * 2.6 + s()], [11.3, 8 + s() * 4, -5 + U * 2.7 + s() * 2], 0.6 + s() * 0.9);
    {
      let U = new ai(new yn(0.048, 10, 8), new ve({ color: new bt(5.5, 3.3, 1.5) }), T.length),
        C = new Re();
      (T.forEach((F, P) => {
        (C.position.copy(F), C.updateMatrix(), U.setMatrixAt(P, C.matrix));
      }),
        n.add(U));
    }
    (n.add(new Mr("#46558f", "#2a1626", 0.85)), (r.spots = []));
    let A = (U, C, F, P, H, L, z, O, q = 0.78) => {
      let it = new js(L, z, 34, q, 0.75, 1.6);
      (it.position.set(U, C, F),
        it.target.position.set(P, 0.6, H),
        n.add(it, it.target),
        O &&
          ((it.castShadow = !0),
          it.shadow.mapSize.set(t.shadow, t.shadow),
          (it.shadow.camera.near = 2),
          (it.shadow.camera.far = 24),
          (it.shadow.bias = -4e-4),
          (it.shadow.normalBias = 0.018),
          (it.shadow.radius = 3.5)),
        r.spots.push(it));
      let It = new yt(new rl(0.24, 20), new ve({ color: fa(L).multiplyScalar(9) }));
      (It.position.set(U, C, F), It.lookAt(P, 0, H), n.add(It));
      let Ot = new yt(new li(0.27, 0.16, 0.34, 18), _.dark);
      (Ot.position.copy(It.position),
        Ot.quaternion.setFromUnitVectors(Fe(0, 1, 0), Fe(P - U, -C, H - F).normalize()),
        Ot.position.addScaledVector(Fe(P - U, -C, H - F).normalize(), -0.18),
        n.add(Ot));
      let Ht = 10.5,
        Q = new li(0.22, Ht * Math.tan(q * 0.74), Ht, 40, 1, !0).translate(0, -Ht / 2, 0),
        st = new yt(
          Q,
          new sn({
            transparent: !0,
            depthWrite: !1,
            blending: wn,
            side: Ge,
            uniforms: { c: { value: fa(L) }, uT: r.time || (r.time = { value: 0 }) },
            vertexShader:
              "varying vec3 vP,vN,vV; void main(){vP=position; vN=normalize(normalMatrix*normal); vec4 m=modelViewMatrix*vec4(position,1.); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m;}",
            fragmentShader: `varying vec3 vP,vN,vV; uniform vec3 c; uniform float uT; ${pa} void main(){float d=clamp(-vP.y/${Ht.toFixed(1)},0.,1.); float e=pow(abs(dot(vN,vV)),2.4); float n=.6+.8*fb(vec2(atan(vP.x,vP.z)*2.+uT*.05,vP.y*.35+uT*.12)); gl_FragColor=vec4(c*.105*pow(1.-d,1.7)*e*n,1.);}`,
          }),
        );
      (st.position.set(U, C, F),
        st.quaternion.setFromUnitVectors(Fe(0, -1, 0), Fe(P - U, -C + 0.6, H - F).normalize()),
        (st.renderOrder = 6),
        n.add(st),
        r.hide.push(st));
    };
    (A(-9.5, 8.9, 11.6, -0.4, 3.6, "#ffe2bd", 440, !0),
      A(9.5, 8.9, -3.1, 0.6, 4.2, "#bcd6ff", 390, !0),
      A(9.5, 8.9, 13.1, 1, 5.5, "#ffd9f0", 170, !1),
      A(-9.5, 8.9, -3.1, -1, 4, "#9fdcff", 230, !1));
    let k = (U, C, F, P, H, L = 15) => {
      let z = new Ks(U, C, L, 1.7);
      return (z.position.set(F, P, H), n.add(z), z);
    };
    (k("#ff2d8e", 52, 0.8, 4.4, -4.6),
      (r.shopL = k("#ffcf8a", 46, -7.6, 1.9, -4.4, 13)),
      k("#28d8ff", 44, 8.2, 3.6, -4.2),
      k("#c04bff", 42, 9.6, 3.6, 7.2, 13),
      k("#4aa8ff", 36, -9.7, 3.4, 7.4, 13));
    {
      let U = t.rain,
        C = new pe(),
        F = new Float32Array(U * 6),
        P = new Float32Array(U * 2);
      for (let L = 0; L < U; L++) {
        let z = (s() - 0.5) * 30,
          O = s() * 12,
          q = (s() - 0.5) * 32;
        (F.set([z, O, q, z, O, q], L * 6), P.set([0, 1], L * 2));
      }
      (C.setAttribute("position", new se(F, 3)), C.setAttribute("e", new se(P, 1)));
      let H = new Hs(
        C,
        new sn({
          transparent: !0,
          depthWrite: !1,
          blending: wn,
          uniforms: { uT: r.time },
          vertexShader:
            "attribute float e; uniform float uT; varying float a; void main(){vec3 p=position; float s=7.5+fract(position.x*7.3)*2.5; p.y=mod(position.y-uT*s,12.); p.x+=(12.-p.y)*.045; p.y+=e*.30; p.x-=e*.0135; vec4 m=modelViewMatrix*vec4(p+vec3(0.,0.,4.),1.); a=(.30-.18*e)*smoothstep(1.2,3.5,-m.z)*smoothstep(26.,8.,-m.z); gl_Position=projectionMatrix*m;}",
          fragmentShader: "varying float a; void main(){gl_FragColor=vec4(vec3(.52,.62,.85)*a*.55,1.);}",
        }),
      );
      ((H.frustumCulled = !1), (H.renderOrder = 7), n.add(H), r.hide.push(H));
    }
    {
      let C = new pe();
      (C.setAttribute("position", new se(new Float32Array(260 * 3), 3)), C.setAttribute("a", new se(new Float32Array(260), 1)));
      let F = new Ci(
        C,
        new sn({
          transparent: !0,
          depthWrite: !1,
          blending: wn,
          uniforms: { h: { value: 900 } },
          vertexShader:
            "attribute float a; varying float k; uniform float h; void main(){k=a; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(h*.020/-m.z,1.,9.); gl_Position=projectionMatrix*m;}",
          fragmentShader:
            "varying float k; void main(){float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.75,.85,1.)*k*smoothstep(.5,.1,d)*.9,1.);}",
        }),
      );
      ((F.frustumCulled = !1), (F.renderOrder = 8), n.add(F), r.hide.push(F));
      let P = [],
        H = 0;
      ((r.splash = (L, z, O = 1, q = 0.02) => {
        for (let it = 0; it < 9 * O; it++) {
          let It = Math.random() * 2 * Me,
            Ot = (0.5 + Math.random() * 1.5) * Math.sqrt(O);
          ((P[H] = { x: L, y: q, z, vx: Math.cos(It) * Ot, vz: Math.sin(It) * Ot, vy: 0.7 + Math.random() * 1.7 * Math.sqrt(O), t: 0.45 }),
            (H = (H + 1) % 260));
        }
      }),
        (r.dropsStep = (L) => {
          let z = C.attributes.position,
            O = C.attributes.a;
          for (let q = 0; q < 260; q++) {
            let it = P[q];
            if (!it || it.t <= 0) {
              O.array[q] = 0;
              continue;
            }
            ((it.t -= L),
              (it.vy -= 9 * L),
              (it.x += it.vx * L),
              (it.y += it.vy * L),
              (it.z += it.vz * L),
              it.y < 0 && (it.t = 0),
              z.setXYZ(q, it.x, it.y, it.z),
              (O.array[q] = tt(it.t * 3)));
          }
          z.needsUpdate = O.needsUpdate = !0;
        }),
        (r.drops = F));
    }
    {
      let U = new Tr(i),
        C = [...r.hide, r.floor.mesh];
      C.forEach((P) => (P.visible = !1));
      let F = U.fromScene(e, 0.015, 0.1, 160, { position: Fe(0, 2, 4) });
      (C.forEach((P) => (P.visible = !0)), (r.env = F.texture), U.dispose());
    }
    return (
      (r.update = (U, C, F) => {
        ((r.time.value = U), (r.floor.u.uT.value = U), (r.near.visible = F.position.z < 11.6));
        for (let P of r.flick) {
          let L = Math.sin(U * 1.7) + Math.sin(U * 4.3) > 1.55 && Math.sin(U * 70) > 0 ? 0.15 : 1;
          P.material.color.setScalar(P.userData.k * L);
        }
        (r.dropsStep(C),
          r.rimK > 0.001
            ? ((r.rimK *= Math.exp(-C * 5)), (r.rim.rotation.x = Math.sin(U * 38) * 0.045 * r.rimK + 0.1 * (r.hang || 0)))
            : (r.rim.rotation.x = 0.1 * (r.hang || 0)));
      }),
      (r.rimK = 0),
      (r.hang = 0),
      r
    );
  }
