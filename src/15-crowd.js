  var Dw = /hand|thumb|index|middle|ring|pinky|finger|head|neck/i;
  function zw(i, t, e, n) {
    let s = i.attributes.position,
      r = i.attributes.normal,
      o = i.attributes.skinIndex,
      l = i.attributes.skinWeight,
      a = s.count,
      c = new Map(),
      u = new Int32Array(a),
      h = [],
      d = t.map((y) => Dw.test(y.name)),
      p = t.map((y) => y.name === "head");
    for (let y = 0; y < a; y++) {
      let v = 0,
        b = -1;
      for (let k = 0; k < 4; k++) {
        let U = l.getComponent(y, k);
        U > b && ((b = U), (v = o.getComponent(y, k)));
      }
      let _ = p[v] ? n * 0.45 : d[v] ? n : e,
        w = s.getX(y),
        R = s.getY(y),
        I = s.getZ(y),
        T = [
          Math.round(w / _),
          Math.round(R / _),
          Math.round(I / _),
          d[v] ? 1 : 0,
          r ? (r.getX(y) > 0 ? 1 : 0) + (r.getZ(y) > 0 ? 2 : 0) : "",
        ].join(),
        M = c.get(T);
      (M === void 0 && ((M = h.length), c.set(T, M), h.push([0, 0, 0, 0, -1, 9])), (u[y] = M));
      let A = h[M];
      ((A[0] += w), (A[1] += R), (A[2] += I), A[3]++);
    }
    for (let y = 0; y < a; y++) {
      let v = h[u[y]],
        b = Math.hypot(s.getX(y) - v[0] / v[3], s.getY(y) - v[1] / v[3], s.getZ(y) - v[2] / v[3]);
      b < v[5] && ((v[5] = b), (v[4] = y));
    }
    let m = i.index,
      x = m ? m.count : a,
      g = [];
    for (let y = 0; y < x; y += 3) {
      let v = u[m ? m.getX(y) : y],
        b = u[m ? m.getX(y + 1) : y + 1],
        _ = u[m ? m.getX(y + 2) : y + 2];
      v !== b && b !== _ && v !== _ && g.push(h[v][4], h[b][4], h[_][4]);
    }
    let f = new pe();
    for (let y in i.attributes) f.setAttribute(y, i.attributes[y]);
    return (f.setIndex(g), (f.userData = { ...i.userData }), f);
  }
  var nx = new Map();
  function Hp(i, t) {
    i.traverse((e) => {
      if (!e.isSkinnedMesh || ["jersey", "shorts"].includes(e.userData.kind)) return;
      if (e.geometry.isInstancedBufferGeometry) {
        let r = (e.userData.shells ||= e.geometry.instanceCount);
        e.geometry.instanceCount = t ? r >> 1 : r;
        return;
      }
      if (e.userData.lite) {
        e.geometry = t ? e.userData.lite : e.userData.full;
        return;
      }
      let n = (e.userData.full ||= e.geometry);
      if (!t) {
        e.geometry = n;
        return;
      }
      let s = nx.get(n);
      (s || ((s = zw(n, e.skeleton.bones, 0.021, 0.0085)), nx.set(n, s)), (e.geometry = s));
    });
  }
  var zi = [0.205, 1.405],
    kw = 1.125;
  function Fw() {
    let i = [],
      t = (o, l, a, c, u, h, d, p, m = 0, x = 0) => {
        if ((p && o.scale(...p), m && o.rotateX(m), x && o.rotateZ(x), o.translate(u, h, d), o.deleteAttribute("uv"), !o.index)) {
          let v = o.attributes.position.count;
          o.setIndex([...Array(v).keys()]);
        }
        let g = o.attributes.position.count,
          f = new Float32Array(g),
          y = new Float32Array(g * 2);
        for (let v = 0; v < g; v++) ((f[v] = l), (y[v * 2] = a), (y[v * 2 + 1] = c));
        (o.setAttribute("aP", new se(f, 1)), o.setAttribute("aJ", new se(y, 2)), i.push(o));
      },
      e = (o, l, a = 3, c = 10) => new Wi(o, l, a, c),
      n = (o, l = 14, a = 10) => new yn(o, l, a),
      s = (o, l, a, c = 12) => new li(o, l, a, c, 3),
      r = () =>
        new hl(
          [
            [0.001, 0.86],
            [0.15, 0.862],
            [0.178, 0.885],
            [0.176, 0.98],
            [0.168, 1.08],
            [0.176, 1.18],
            [0.194, 1.28],
            [0.2, 1.345],
            [0.19, 1.395],
            [0.15, 1.432],
            [0.098, 1.458],
            [0.066, 1.478],
            [0.05, 1.5],
          ].map((o) => new Tt(...o)),
          18,
        );
    for (let o of [1, -1])
      (t(s(0.098, 0.068, 0.84), 1, 0, 0, o * 0.105, 0.5, 0, null, 0, o * 0.03),
        t(n(0.075, 10, 8), 4, 0, 0, o * 0.125, 0.055, 0.045, [0.72, 0.62, 1.75]),
        t(n(0.074, 10, 8), 0, 0, 0, o * 0.188, 1.372, 0, [1, 1.05, 0.95]),
        t(e(0.057, 0.2), 0, 1, o, o * zi[0], 1.275, 0),
        t(e(0.05, 0.19), 0, 2, o, o * zi[0], 1.005, 0),
        t(n(0.047, 9, 7), 2, 2, o, o * zi[0], 0.855, 0.008, [0.75, 1.25, 0.95]));
    (t(n(0.165), 1, 0, 0, 0, 0.93, 0, [1, 0.72, 0.78]),
      t(r(), 0, 0, 0, 0, 0, 0, [1, 1, 0.64]),
      t(s(0.052, 0.062, 0.13, 10), 2, 0, 0, 0, 1.475, 0.005),
      t(n(0.107, 16, 12), 2, 3, 0, 0, 1.635, 0.012, [0.86, 1.16, 0.98]),
      t(n(0.022, 6, 5), 2, 3, 0, 0, 1.622, 0.116));
    for (let o of [1, -1])
      (t(n(0.0125, 6, 5), 3, 3, 0, o * 0.036, 1.652, 0.104, null),
        t(new xn(0.034, 0.008, 0.012), 3, 3, 0, o * 0.037, 1.678, 0.105),
        t(n(0.02, 6, 5), 2, 3, 0, o * 0.092, 1.638, 0.005, [0.5, 1.3, 1]));
    return (
      t(new xn(0.036, 0.008, 0.01), 3, 3, 0, 0, 1.578, 0.106),
      t(new yn(0.116, 16, 10, 0, 7, 0, 1.75), 3, 3, 0, 0, 1.655, -0.01, [0.9, 1.14, 1.02], -0.34),
      t(new yn(0.122, 16, 8, 0, 7, 0, 1.45), 5, 3, 0, 0, 1.665, 0, [0.92, 1.06, 1.04], -0.1),
      t(s(0.085, 0.085, 0.012, 14), 5, 3, 0, 0, 1.685, 0.125, [1, 1, 1.05], 0.1),
      t(new xn(0.076, 0.15, 0.01), 7, 2, -1, -zi[0], 0.8, 0.045),
      t(new fn(0.066, 0.136), 6, 2, -1, -zi[0], 0.8, 0.0395, null, Math.PI),
      Er(i)
    );
  }
  var Nw = [
      "#2b3040",
      "#4a2230",
      "#1f3a38",
      "#55565c",
      "#7a3b2a",
      "#23294a",
      "#6d6a5e",
      "#3b2a4c",
      "#20242b",
      "#7d2242",
      "#2d4f6b",
      "#8a7a4a",
      "#c9ccd2",
      "#141620",
    ],
    Hw = ["#15171d", "#23304a", "#2c2d31", "#3d3a33", "#1a2233"],
    Bw = ["#d9a582", "#c98f6c", "#e3b796", "#8a5a3e", "#b87c58"],
    Vw = ["#0d0b0b", "#17110e", "#2a1a12", "#0b0b10", "#5a3a22"],
    Cu = class {
      constructor(t, e) {
        let n = gs(2026),
          s = [],
          r = (g) => g[Math.floor(n() * g.length)];
        for (let [g, f, y] of e
          ? [
              [-2.95, 13, 7.9],
              [-3.75, 11, 7.6],
            ]
          : [
              [-2.95, 15, 7.9],
              [-3.65, 15, 8.2],
              [-4.4, 13, 8.6],
            ])
          for (let v = 0; v < f; v++) n() < 0.1 || s.push([((v + 0.5 + (n() - 0.5) * 0.62) / f) * 2 * y - y, g + (n() - 0.5) * 0.34]);
        for (let g of [-1, 1])
          for (let f = 0; f < (e ? 6 : 12); f++)
            n() < 0.14 || s.push([g * (8.86 + n() * 0.28), -1.5 + ((f + n() * 0.6) / (e ? 6 : 12)) * 12.6]);
        for (let [g, f, y] of e
          ? [[12.85, 9, 7.6]]
          : [
              [12.8, 12, 7.8],
              [13.6, 11, 8],
            ])
          for (let v = 0; v < f; v++) n() < 0.14 || s.push([((v + 0.5 + (n() - 0.5) * 0.6) / f) * 2 * y - y, g + (n() - 0.5) * 0.3]);
        let o = s.length,
          l = Fw(),
          a = new eo();
        a.index = l.index;
        for (let g in l.attributes) a.setAttribute(g, l.attributes[g]);
        let c = { cT: [], cP: [], cS: [], cH: [], aS: [], aY: [] },
          u = new Re(),
          h = new bt(),
          d = (g, f, y = 1) => {
            (h.set(f).multiplyScalar(y), c[g].push(h.r, h.g, h.b));
          },
          p = (this.mat = new Ae({ roughness: 0.82, envMapIntensity: 0.9 })),
          m = (this.mesh = new ai(a, p, o));
        s.forEach(([g, f], y) => {
          let v = Math.atan2(-g * 0.75, 4.2 - f) + (n() - 0.5) * 0.3,
            b = 0.93 + n() * 0.15,
            _ = b * (0.94 + n() * 0.2);
          (u.position.set(g, 0, f),
            (u.rotation.y = v),
            u.scale.set(_, b, _),
            u.updateMatrix(),
            m.setMatrixAt(y, u.matrix),
            d("cT", r(Nw), 0.8 + n() * 0.5),
            d("cP", r(Hw)),
            d("cS", r(Bw)),
            d("cH", r(Vw)),
            c.aS.push(n(), n() < 0.24 ? 1 : 0, n() < 0.3 ? 1 : 0, n()),
            c.aY.push(g, f, v));
        });
        for (let [g, f] of [
          ["cT", 3],
          ["cP", 3],
          ["cS", 3],
          ["cH", 3],
          ["aS", 4],
          ["aY", 3],
        ])
          a.setAttribute(g, new oi(new Float32Array(c[g]), f));
        let x = (this.u = { uT: { value: 0 }, uEx: { value: 0 }, uB: { value: new D(0, 1, 4) } });
        ((p.onBeforeCompile = (g) => {
          (Object.assign(g.uniforms, x),
            (g.vertexShader = g.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
attribute float aP; attribute vec2 aJ; attribute vec3 cT,cP,cS,cH,aY; attribute vec4 aS; uniform float uT,uEx; uniform vec3 uB; varying vec3 vC,vE;
float hh(float n){return fract(sin(n*91.7)*4375.5);} mat3 rX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);} mat3 rY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);} mat3 rZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
mat3 gR; vec3 gP; vec3 gT; float gO;`,
              )
              .replace(
                "#include <beginnormal_vertex>",
                `#include <beginnormal_vertex>
 { float sd=aS.x*6.283, e=clamp(uEx*(.62+.7*aS.w),0.,1.), ph=uT*(8.2+2.4*aS.x)+sd, hop=abs(sin(ph*.5))*e, side=aJ.y, film=aS.y*(1.-smoothstep(.72,.95,e)*.0);
  gR=mat3(1.); gP=vec3(0.); gT=vec3(0.); gO=0.;
  if(aJ.x>.5&&aJ.x<2.5){ float R=side<0.?1.:0., f=film*R; // 팔: 어깨에서 돌리고, 팔꿈치에서 한 번 더 굽힌다
    float wave=sin(ph+side*1.3+aS.w*5.), up=mix(-.10+.05*sin(uT*1.3+sd+side), -2.55-.30*wave, smoothstep(.10,.55,e)); up=mix(up,-1.05,f); float ow=mix(.12,-.34-.12*wave,smoothstep(.1,.55,e))*(1.-f*.8);
    float cr=step(.55,aS.w)*(1.-f)*(1.-smoothstep(.06,.3,e)); up=mix(up,-.42,cr); // 팔짱 비슷하게 앞으로 모은 사람
    float el=mix(-.28,-.42-.3*wave,e); el=mix(el,-1.35,f); el=mix(el,-1.75,cr);
    mat3 S=rZ(side*ow)*rX(up); if(aJ.x>1.5){ mat3 E=rZ(-side*.9*cr)*rX(el); gR=S*E; gP=vec3(side*${zi[0]},${kw},0.); gT=S*(gP-vec3(side*${zi[0]},${zi[1]},0.))+vec3(side*${zi[0]},${zi[1]},0.);} else { gR=S; gP=vec3(side*${zi[0]},${zi[1]},0.); gT=gP; } }
  else if(aJ.x>2.5){ vec2 d=uB.xz-aY.xy; float a=atan(d.x,d.y)-aY.z; a=atan(sin(a),cos(a)); a=clamp(a,-1.05,1.05); float dy=clamp(atan((uB.y-1.65)/max(1.,length(d))),-.3,.5); gR=rY(a)*rX(-dy); gP=vec3(0.,1.52,0.); gT=gP; }
  objectNormal=gR*objectNormal; gO=hop*.24;
  vC=aP<.5?cT:aP<1.5?cP:aP<2.5?cS:aP<3.5?cH:aP<4.5?vec3(.30):aP<5.5?cT*.55+.03:vec3(.02); vE=vec3(0.);
  if(aP>5.5&&aP<6.5){ float fl=step(.965,hh(floor(uT*14.)+aS.x*53.))*smoothstep(.25,.6,uEx); vE=vec3(.55,.75,1.)*1.1+vec3(1.)*fl*26.; } }`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
 { float hide=0.; if(aY.y>12.&&cameraPosition.z>8.6) hide=1.; if(aP>5.5&&aS.y<.5) hide=1.; if(aP>4.5&&aP<5.5&&aS.z<.5) hide=1.; transformed=gR*(transformed-gP)+gT; float sw=sin(uT*(.7+.5*aS.x)+aS.w*6.)*.022*(1.-uEx); transformed.x+=sw*transformed.y; transformed.z+=(.05*uEx)*transformed.y*transformed.y*.4; float leg=1.-smoothstep(.0,.95,transformed.y); transformed.y+=gO; transformed*=1.-hide; }`,
              )),
            (g.fragmentShader = g.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vC,vE;`,
              )
              .replace(
                "#include <color_fragment>",
                `#include <color_fragment>
 diffuseColor.rgb=vC;`,
              )
              .replace(
                "#include <emissivemap_fragment>",
                `#include <emissivemap_fragment>
 totalEmissiveRadiance+=vE;`,
              )));
        }),
          (m.frustumCulled = !1),
          (m.receiveShadow = !0),
          t.add(m),
          (this.ex = 0),
          (this.to = 0),
          (this.n = o));
      }
      cheer(t) {
        this.to = Math.max(this.to, Math.min(1, t));
      }
      update(t, e, n, s, r = !0) {
        ((this.to *= Math.exp(-e * 0.62)),
          this.to < 0.02 && (this.to = 0),
          (this.ex += (this.to - this.ex) * (1 - Math.exp(-e * (this.to > this.ex ? 9 : 2.2)))),
          (this.u.uT.value = t),
          (this.u.uEx.value = this.ex),
          this.u.uB.value.lerp(n, 1 - Math.exp(-e * 5)),
          (this.mesh.visible = r && s.position.z > -2.4 && Math.abs(s.position.x) < 8.4));
      }
    };
