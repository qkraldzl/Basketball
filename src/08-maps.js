  var Ye = Math.PI,
    bn = (i, t, e) => new xn(i, t, e),
    Es = (i, t, e, n = 14) => new li(i, t, e, n),
    zl = { hangang: "한강 코트", arena: "공식 농구장", night: "밤 코트", alley: "네온 뒷골목" },
    ga = {};
  function d1(i, t, e, n) {
    let s = e.children.filter((o) => o.visible && !Object.values(ga).some((l) => l.root === o));
    s.forEach((o) => {
      o.visible = !1;
    });
    for (let o of Object.values(ga)) o.root.visible = !1;
    let r = (ga[n] ||= { hangang: riverCourt, alley: u1, night: mw, arena: gw }[n](i, t, e));
    return (
      (r.kind = n),
      s.forEach((o) => {
        o.visible = !0;
      }),
      (r.root.visible = !0),
      (e.fog = r.fog),
      (e.environment = r.env),
      (e.environmentIntensity = r.envK),
      (i.shadowMap.needsUpdate = !0),
      r
    );
  }
  function f1(i) {
    for (let t of Object.keys(ga)) {
      let e = ga[t];
      (i.remove(e.root),
        e.root.traverse((n) => {
          n.geometry?.dispose();
          for (let s of [n.material].flat())
            if (s) {
              for (let r of [s.map, s.emissiveMap, s.alphaMap]) r?.dispose();
              s.dispose();
            }
        }),
        e.floor?.rt.dispose(),
        e.env?.dispose(),
        delete ga[t]);
    }
  }
  var yu = class {
      constructor(t) {
        ((this.root = t), (this.p = {}));
      }
      add(t, e, n, s, r, o = 0, l = 0, a = 0) {
        (e.applyMatrix4(new qt().compose(Fe(n, s, r), new ln().setFromEuler(new Vn(l, o, a)), Fe(1, 1, 1))),
          (this.p[t] ||= []).push(e.index ? e.toNonIndexed() : e));
      }
      done(t, e = {}) {
        for (let n in this.p) {
          let s = new yt(
            Er(
              this.p[n].map((r) => {
                for (let o of Object.keys(r.attributes)) ["position", "normal", "uv"].includes(o) || r.deleteAttribute(o);
                return r;
              }),
            ),
            t[n],
          );
          ((s.castShadow = e[n] !== !1), (s.receiveShadow = !0), this.root.add(s));
        }
      }
    },
    Zi = (i, t = {}) => new Ae({ color: i, roughness: 0.6, ...t }),
    _p = (i, t) => new ve({ color: fa(i).multiplyScalar(t) });
  function p1(i, t, e) {
    {
      let [c, u] = ni(1024, 588);
      ((u.strokeStyle = "#fff"), (u.lineWidth = 26), u.strokeRect(13, 13, 998, 562), (u.lineWidth = 24));
      let h = 1024 / 1.83;
      u.strokeRect(512 - 0.295 * h, 588 - 0.6 * h, 0.59 * h, 0.45 * h);
      let d = Zn(c),
        p = new yt(
          bn(1.83, 1.05, 0.035),
          new Je({ color: "#a9c4d8", transparent: !0, opacity: 0.2, roughness: 0.05, envMapIntensity: 2, depthWrite: !1 }),
        );
      (p.position.set(0, 3.425, lt.boardZ - 0.02), (p.renderOrder = 2), i.add(p));
      let m = (t.board = new yt(
        new fn(1.83, 1.05),
        new Ae({
          map: d,
          transparent: !0,
          roughness: 0.5,
          emissive: e.markC || "#fff",
          emissiveMap: d,
          emissiveIntensity: e.mark,
          side: Ge,
          depthWrite: !1,
        }),
      ));
      (m.position.set(0, 3.425, lt.boardZ), (m.renderOrder = 4), i.add(m));
    }
    for (let [c, u, h, d] of [
      [1.9, 0.05, 0, 2.88],
      [1.9, 0.05, 0, 3.97],
      [0.05, 1.14, -0.93, 3.425],
      [0.05, 1.14, 0.93, 3.425],
    ]) {
      let p = new yt(bn(c, u, 0.05), e.frame);
      (p.position.set(h, d, -0.43), i.add(p));
    }
    let n = Zi("#ff4a12", { metalness: 0.4, roughness: 0.32, emissive: "#ff3a08", emissiveIntensity: e.rim }),
      s = (t.rim = new Xe()),
      r = new yt(new Os(lt.rimR, lt.tube, 12, 56), n),
      o = new yt(new Os(lt.rimR, 0.006, 8, 48), n),
      l = new yt(bn(0.18, 0.12, 0.1), n),
      a = new yt(bn(0.16, 0.018, 0.15), n);
    ((r.rotation.x = o.rotation.x = Ye / 2),
      (o.position.y = -0.032),
      l.position.set(0, -0.03, -0.325),
      a.position.set(0, 0, -0.26),
      s.add(r, o, l, a),
      (s.position.y = lt.rimY),
      s.traverse((c) => {
        c.castShadow = !0;
      }),
      i.add(s),
      (t.net = new Dl()),
      (t.net.mesh.material.emissiveIntensity = e.net),
      i.add(t.net.mesh));
  }
  function nr(i, t, e, n) {
    let s = new js(n.c, n.i, n.d || 40, n.ang || 0.7, 0.8, 1.6);
    return (
      s.position.set(...n.at),
      s.target.position.set(...n.to),
      i.add(s, s.target),
      n.sh &&
        ((s.castShadow = !0),
        s.shadow.mapSize.set(e.shadow, e.shadow),
        (s.shadow.camera.near = 2),
        (s.shadow.camera.far = 30),
        (s.shadow.bias = -4e-4),
        (s.shadow.normalBias = 0.018),
        (s.shadow.radius = 3.5)),
      t.spots.push(s),
      s
    );
  }
  function fw(i, t, e, n, s, r, o, l) {
    let a = new li(0.16, o * Math.tan(r), o, 36, 1, !0).translate(0, -o / 2, 0),
      c = new yt(
        a,
        new sn({
          transparent: !0,
          depthWrite: !1,
          blending: wn,
          side: Ge,
          uniforms: { c: { value: fa(s) }, uT: t.time },
          vertexShader:
            "varying vec3 vP,vN,vV; void main(){vP=position; vN=normalize(normalMatrix*normal); vec4 m=modelViewMatrix*vec4(position,1.); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m;}",
          fragmentShader: `varying vec3 vP,vN,vV; uniform vec3 c; uniform float uT; ${pa} void main(){float d=clamp(-vP.y/${o.toFixed(1)},0.,1.); float e=pow(abs(dot(vN,vV)),2.2); float n=.7+.6*fb(vec2(atan(vP.x,vP.z)*2.+uT*.04,vP.y*.35+uT*.08)); gl_FragColor=vec4(c*${l}*pow(1.-d,1.5)*e*n,1.);}`,
        }),
      );
    (c.position.copy(e),
      c.quaternion.setFromUnitVectors(Fe(0, -1, 0), n.clone().sub(e).normalize()),
      (c.renderOrder = 6),
      i.add(c),
      t.hide.push(c));
  }
  function pw(i, t, e, n, s) {
    let r = Zi(n, { metalness: 0.6, roughness: 0.45, transparent: !0, depthWrite: !1, side: Ge });
    ((r.onBeforeCompile = (u) => {
      ((u.vertexShader = u.vertexShader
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
        (u.fragmentShader = u.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec2 vQ;`,
          )
          .replace(
            "#include <map_fragment>",
            `vec2 e=vec2(vQ.x+vQ.y,vQ.x-vQ.y)/.085; vec2 w=fwidth(e), d=abs(fract(e)-.5); vec2 L=vec2(.052); vec2 k=1.-smoothstep(L-w*.6,L+w*.6,.5-d); float a=max(k.x,k.y); a=mix(a,.16,clamp((max(w.x,w.y)-.35)*2.2,0.,1.)); diffuseColor.a=a*${s};`,
          )));
    }),
      (r.customProgramCacheKey = () => "wire" + s));
    let o = lt.halfW + 0.06,
      l = lt.zMin - 0.06,
      a = lt.zMax + 0.06,
      c = (u, h, d, p) => {
        let m = new fn(u, e),
          x = m.attributes.uv;
        for (let f = 0; f < x.count; f++) x.setXY(f, x.getX(f) * u, x.getY(f) * e);
        let g = new yt(m, r);
        return (g.position.set(h, e / 2, d), (g.rotation.y = p), (g.renderOrder = 3), i.add(g), g);
      };
    return (
      c(o * 2, 0, l, 0),
      c(a - l, -o, (l + a) / 2, Ye / 2),
      c(a - l, o, (l + a) / 2, -Ye / 2),
      (t.near = c(o * 2, 0, a, Ye)),
      { X: o, zA: l, zB: a }
    );
  }
  function m1(i, t, e, n) {
    let s = new Tr(i),
      r = [...t.hide, t.floor.mesh],
      o = [e.fog, e.environment];
    ((e.fog = t.fog),
      (e.environment = null),
      r.forEach((l) => {
        l.visible = !1;
      }),
      (t.env = s.fromScene(e, 0.015, 0.1, 160, { position: n }).texture),
      r.forEach((l) => {
        l.visible = !0;
      }),
      ([e.fog, e.environment] = o),
      s.dispose());
  }
  var g1 = (i, t, e) => {
      i.rimK > 0.001
        ? ((i.rimK *= Math.exp(-e * 5)), (i.rim.rotation.x = Math.sin(t * 38) * 0.045 * i.rimK + 0.1 * (i.hang || 0)))
        : (i.rim.rotation.x = 0.1 * (i.hang || 0));
    },
    x1 = (i, t) => {
      let e = new Xe();
      return (i.add(e), [e, { scene: i, root: e, hide: [], spots: [], time: { value: 0 }, rimK: 0, hang: 0, splash() {}, ...t }]);
    };
  function y1(i, t, e, n) {
    let s = Math.atan2(1.415, 6.6),
      r = Math.atan2(1.415, -6.6);
    (i.strokeRect(e(-2.45), n(-1.575), 4.9 * t, 5.8 * t),
      i.beginPath(),
      i.arc(e(0), n(4.225), 1.8 * t, 0, Ye),
      i.stroke(),
      i.beginPath(),
      i.moveTo(e(-6.6), n(-1.575)),
      i.lineTo(e(-6.6), n(1.415)),
      i.arc(e(0), n(0), 6.75 * t, r, s, !0),
      i.lineTo(e(6.6), n(-1.575)),
      i.stroke(),
      i.beginPath(),
      i.moveTo(e(-1.25), n(-0.375)),
      i.lineTo(e(-1.25), n(0)),
      i.arc(e(0), n(0), 1.25 * t, Ye, 0, !0),
      i.lineTo(e(1.25), n(-0.375)),
      i.stroke());
    for (let o of [-1, 1])
      for (let l of [0.175, 1.03, 1.88, 2.73]) (i.beginPath(), i.moveTo(e(o * 2.45), n(l)), i.lineTo(e(o * 2.55), n(l)), i.stroke());
  }
  function mw(i, t, e) {
    let [n, s] = x1(e, { fog: new vr("#050912", 0.02), envK: 0.55, people: 0, rain: 0, glow: 1 }),
      r = gs(4242),
      o = new yu(n),
      l = Fe(-24, 17.5, -70).normalize();
    (n.add(
      new yt(
        new yn(150, 48, 24),
        new sn({
          side: Mn,
          depthWrite: !1,
          fog: !1,
          uniforms: { uT: s.time, uM: { value: l } },
          vertexShader:
            "varying vec3 v; void main(){v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: `varying vec3 v; uniform float uT; uniform vec3 uM; ${pa}
 float star(vec2 p,float s){vec2 i=floor(p),f=fract(p)-.5; float r=h2(i); vec2 o=(vec2(h2(i+3.1),h2(i+7.7))-.5)*.7; float d=length(f-o),w=fwidth(p.x)+.0001; return step(s,r)*smoothstep(max(.055,w*1.1),0.,d)*(.55+.45*sin(uT*(1.+r*3.)+r*40.))*(.3+1.7*h2(i+1.3));}
 void main(){vec3 d=normalize(v); float h=clamp(d.y,0.,1.); vec3 k=mix(vec3(.018,.032,.060),vec3(.0025,.0045,.014),pow(h,.42)); vec2 p=vec2(atan(d.x,d.z)*9.,d.y*13.); float band=exp(-pow((d.y*.8+d.x*.55-.42)*3.4,2.)); k+=vec3(.012,.013,.026)*band*(.4+fb(p*.7+9.)*1.2);
 float s=star(p*3.1,.86)+star(p*6.3+20.,.90)*.6*(.5+band)+star(p*1.3+4.,.93)*1.6; k+=vec3(.85,.93,1.15)*s*smoothstep(.03,.22,d.y)*.95;
 float m=dot(d,uM); float disc=smoothstep(.99935,.99950,m); vec3 u=normalize(cross(uM,vec3(0.,1.,0.))),w=cross(u,uM); vec2 q=vec2(dot(d,u),dot(d,w))*76.; k=mix(k,vec3(1.25,1.22,1.08)*(.72+.42*fb(q*1.4+3.)),disc); k+=vec3(.20,.27,.40)*pow(max(m,0.),900.)*.55+vec3(.05,.075,.13)*pow(max(m,0.),40.)*.55;
 float c=smoothstep(.50,.78,fb(d.xz/(d.y+.22)*1.1+vec2(uT*.004,2.))); k=mix(k,vec3(.022,.032,.055)+vec3(.09,.11,.16)*pow(max(m,0.),14.),c*.62*(1.-h*.5)*(1.-disc*.6)); gl_FragColor=vec4(k,1.);}`,
        }),
      ),
    ),
      (s.floor = new ma(t, {
        key: "night",
        rain: 0,
        paint() {
          let [h, d] = ni(2048, 1820),
            p = 2048 / 18,
            m = (g) => (g + 9) * p,
            x = (g) => (g + 3) * p;
          return (
            (d.fillStyle = "#000"),
            d.fillRect(0, 0, 2048, 1820),
            (d.fillStyle = "#ff0000"),
            d.fillRect(m(-2.45), x(-1.575), 4.9 * p, 5.8 * p),
            d.beginPath(),
            d.arc(m(0), x(4.225), 1.8 * p, 0, Ye),
            d.fill(),
            (d.strokeStyle = "rgb(0,255,0)"),
            (d.globalCompositeOperation = "lighter"),
            (d.lineWidth = 0.055 * p),
            d.strokeRect(m(-7.5), x(-1.575), 15 * p, 13.4 * p),
            y1(d, p, m, x),
            Zn(h, !1)
          );
        },
        code: `vec2 P=vW.xz; float big=fb(P*.36+13.7),mid=fb(P*2.2+11.),fine=n2(P*95.)*.55+n2(P*230.)*.45; gr=fine; float inC=step(abs(P.x),8.34)*step(-2.29,P.y)*step(P.y,12.09); pud=smoothstep(.56,.70,big+(mid-.5)*.10)*.55*inC; wet=clamp(.50+.4*(fb(P*.9+31.)-.45)+pud,0.,1.)*mix(.25,1.,inC); paintK=0.;
 vec3 col=mix(vec3(.020,.026,.036),vec3(.050,.058,.074),fine)*(.75+.5*mid); vec3 p=texture2D(tP,vec2((P.x+9.)/18.,1.-(P.y+3.)/16.)).rgb*inC; col=mix(col,vec3(.030,.080,.105)*(.7+.6*mid),p.r*.75); col=mix(col,vec3(.55,.72,.80)*(.8+.3*fine),p.g*.9);
 if(inC<.5) col=mix(vec3(.010,.020,.014),vec3(.022,.040,.024),fb(P*3.))*(.6+.8*fine); diffuseColor.rgb=col*mix(1.,.6,wet); float gl=p.g;`,
      })),
      s.floor.mat.emissive.set("#ffffff"));
    {
      let h = s.floor.mat.onBeforeCompile;
      s.floor.mat.onBeforeCompile = (d) => {
        (h(d),
          (d.fragmentShader = d.fragmentShader.replace(
            "#include <emissivemap_fragment>",
            "totalEmissiveRadiance=vec3(.10,.50,.62)*gl*.55;",
          )));
      };
    }
    n.add(s.floor.mesh);
    {
      let d = [],
        p = [];
      for (let v = 0; v < 2; v++)
        for (let b = 0; b <= 160; b++) {
          let _ = (b / 160) * 2 * Ye,
            w = 118 - v * 28,
            R =
              (v ? 3 : 7) +
              (v ? 4 : 8) * (0.5 + 0.5 * Math.sin(_ * 3 + v * 2) * Math.sin(_ * 7 + 1)) +
              2.5 * Math.sin(_ * 17 + v) +
              r() * 0.9;
          if ((d.push(Math.cos(_) * w, -1, 5 + Math.sin(_) * w, Math.cos(_) * w, R, 5 + Math.sin(_) * w), b < 160)) {
            let I = (v * 161 + b) * 2;
            p.push(I, I + 1, I + 2, I + 1, I + 3, I + 2);
          }
        }
      let m = new pe();
      (m.setAttribute("position", new ae(d, 3)), m.setIndex(p), n.add(new yt(m, new ve({ color: "#04070d", side: Ge, fog: !1 }))));
      let x = 90,
        g = new Float32Array(x * 3),
        f = new Float32Array(x * 3);
      for (let v = 0; v < x; v++) {
        let b = r() * 2 * Ye,
          _ = 88;
        g.set([Math.cos(b) * _, 0.6 + r() * r() * 5, 5 + Math.sin(b) * _], v * 3);
        let w = r() < 0.7;
        f.set(w ? [1.4, 0.85, 0.4] : [0.6, 0.85, 1.3], v * 3);
      }
      let y = new pe();
      (y.setAttribute("position", new se(g, 3)),
        y.setAttribute("color", new se(f, 3)),
        n.add(new Ci(y, new _r({ size: 0.5, vertexColors: !0, fog: !1, transparent: !0, opacity: 0.8 }))));
    }
    {
      let h = [];
      for (let f = 0; f < 6; f++) {
        let y = new cl(1, 1),
          v = y.attributes.position;
        for (let _ = 0; _ < v.count; _++) {
          let w = 0.82 + 0.36 * Math.abs(Math.sin(v.getX(_) * 9 + v.getY(_) * 7 + v.getZ(_) * 5 + f));
          v.setXYZ(_, v.getX(_) * w, v.getY(_) * w, v.getZ(_) * w);
        }
        let b = 0.75 + r() * 0.6;
        (y.scale(b, b * 0.85, b), y.translate((r() - 0.5) * 1.7, 3.6 + r() * 2.2, (r() - 0.5) * 1.7), y.deleteAttribute("uv"), h.push(y));
      }
      let d = Er(h);
      d.computeVertexNormals();
      let p = [];
      for (let f = 0; f < 46; f++) {
        let y = f % 4,
          v = r(),
          b =
            y === 0
              ? [j(-22, 22, v), -7 - r() * 9]
              : y === 1
                ? [j(-22, 22, v), 18 + r() * 9]
                : [(y === 2 ? -1 : 1) * (12.5 + r() * 10), j(-6, 20, v)];
        p.push([...b, y === 0 ? 0.42 + r() * 0.42 + Math.abs(b[0]) * 0.02 : 0.8 + r() * 0.9, r() * 6]);
      }
      let m = new ai(d, Zi("#0b1a16", { roughness: 1, envMapIntensity: 0.35 }), p.length),
        x = new ai(Es(0.09, 0.17, 4.2, 7).translate(0, 2.1, 0), Zi("#0a0b0d", { roughness: 1 }), p.length),
        g = new Re();
      (p.forEach(([f, y, v, b], _) => {
        (g.position.set(f, 0, y),
          g.scale.set(v, v * (0.9 + r() * 0.35), v),
          (g.rotation.y = b),
          g.updateMatrix(),
          m.setMatrixAt(_, g.matrix),
          x.setMatrixAt(_, g.matrix));
      }),
        (m.frustumCulled = x.frustumCulled = !1),
        n.add(m, x));
    }
    let a = pw(n, s, 3.6, "#46536a", 0.55);
    for (let h = 0; h <= 6; h++) for (let d of [-a.X, a.X]) o.add("dark", Es(0.035, 0.035, 3.6, 8), d, 1.8, j(a.zA, a.zB, h / 6));
    for (let h = 1; h < 7; h++) o.add("dark", Es(0.035, 0.035, 3.6, 8), j(-a.X, a.X, h / 7), 1.8, a.zA);
    for (let h of [-a.X, a.X]) o.add("dark", Es(0.022, 0.022, a.zB - a.zA, 6), h, 3.6, (a.zA + a.zB) / 2, 0, Ye / 2);
    (o.add("dark", Es(0.022, 0.022, a.X * 2, 6), 0, 3.6, a.zA, 0, 0, Ye / 2),
      o.add("dark", Es(0.1, 0.12, 3.4, 18), 0, 1.7, lt.poleZ),
      o.add("dark", bn(0.9, 0.1, 0.9), 0, 0.05, lt.poleZ));
    for (let h of [3, 3.5]) o.add("dark", bn(0.1, 0.1, 1.32), 0, h, lt.poleZ + 0.68);
    o.add("dark", Es(0.06, 0.06, 1.3, 10), 0, 3.05, lt.poleZ + 0.55, 0, Ye / 2 - 0.5);
    let c = [
      [-9.2, 7.6, -3.2],
      [9.2, 7.6, 9.6],
    ];
    for (let [h, d, p] of c) {
      (o.add("dark", Es(0.07, 0.11, d, 12), h, d / 2, p), o.add("dark", bn(0.9, 0.1, 0.36), h - Math.sign(h) * 0.38, d, p));
      let m = new yt(new fn(0.7, 0.26), _p("#dff0ff", 7));
      (m.position.set(h - Math.sign(h) * 0.42, d - 0.06, p), (m.rotation.x = Ye / 2), n.add(m));
    }
    o.add("wood", bn(1.8, 0.07, 0.44), -7.6, 0.46, 9.8, Ye / 2);
    for (let h of [9.1, 10.5]) o.add("dark", bn(0.4, 0.45, 0.06), -7.6, 0.22, h);
    (o.done({ dark: Zi("#141a24", { metalness: 0.5, roughness: 0.42 }), wood: Zi("#3a3f49", { roughness: 0.8 }) }),
      p1(n, s, { frame: _p("#8ff0ff", 2.6), mark: 1.7, markC: "#d8fbff", rim: 1.9, net: 0.55 }),
      n.add(new Mr("#31456e", "#0a1016", 0.62)));
    let u = Fe(0, 8.6, 5.4);
    (nr(n, s, t, { c: "#e8f4ff", i: 300, at: [-1.6, 8.8, 6.6], to: [0, 2, -0.2], ang: 0.52, sh: !0 }),
      fw(n, s, Fe(-1.6, 8.8, 6.6), Fe(0, 2.2, -0.2), "#cfe8ff", 0.36, 9.4, 0.03),
      nr(n, s, t, { c: "#a8c8ff", i: 520, at: [-13, 15, -9], to: [0.5, 0.5, 5], ang: 0.62, sh: !t.low, d: 60 }),
      nr(n, s, t, { c: "#cfe0ff", i: 250, at: [9, 7.5, 9.4], to: [-0.5, 0.8, 4.2], ang: 0.86 }),
      nr(n, s, t, { c: "#5fe6ff", i: 130, at: [8.2, 4.6, -4.6], to: [0, 1, 5], ang: 0.8 }),
      nr(n, s, t, { c: "#9a7bff", i: 110, at: [-8.6, 4.2, -4.4], to: [0, 1, 5], ang: 0.8 }));
    {
      let d = new pe(),
        p = new Float32Array(138),
        m = new Float32Array(46);
      for (let g = 0; g < 46; g++) {
        let f = r() * 2 * Ye,
          y = 9.5 + r() * 8;
        (p.set([Math.cos(f) * y, 0.4 + r() * 2.6, 5 + Math.sin(f) * y], g * 3), (m[g] = r() * 50));
      }
      (d.setAttribute("position", new se(p, 3)), d.setAttribute("s", new se(m, 1)));
      let x = new Ci(
        d,
        new sn({
          transparent: !0,
          depthWrite: !1,
          blending: wn,
          uniforms: { uT: s.time },
          vertexShader:
            "attribute float s; uniform float uT; varying float a; void main(){vec3 p=position+vec3(sin(uT*.5+s),sin(uT*.8+s*2.)*.4,cos(uT*.4+s))*.7; a=pow(max(0.,sin(uT*1.1+s*3.)),3.); vec4 m=modelViewMatrix*vec4(p,1.); gl_PointSize=clamp(70./-m.z,2.,14.); gl_Position=projectionMatrix*m;}",
          fragmentShader:
            "varying float a; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.75,1.,.35)*a*pow(max(0.,1.-d),2.)*2.2,1.);}",
        }),
      );
      ((x.frustumCulled = !1), (x.renderOrder = 6), n.add(x), s.hide.push(x));
    }
    return (
      m1(i, s, e, Fe(0, 2, 4)),
      (s.update = (h, d, p) => {
        ((s.time.value = h), (s.floor.u.uT.value = h), (s.near.visible = p.position.z < 11.6), g1(s, h, d));
      }),
      s
    );
  }
