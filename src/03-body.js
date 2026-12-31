  var Fg = Ii("@@asset:motion.bin@@");
  var Ng = {
    run: { at: 0, n: 39, v: 4.61 },
    walk: { at: 39, n: 63, v: 1.4 },
    back: { at: 102, n: 62, v: 1.11 },
    spinL: { at: 164, n: 86 },
    spinR: { at: 250, n: 90 },
    feintR: { at: 340, n: 85 },
    feintL: { at: 425, n: 91 },
    goR: { at: 516, n: 76 },
    goL: { at: 592, n: 91 },
    pump: { at: 683, n: 136 },
    jumper: { at: 819, n: 127, air: [1, 1.4833333333333334] },
    layup: { at: 946, n: 127, air: [0.9, 1.5833333333333333] },
    jump2: { at: 1073, n: 97, air: [0.55, 0.9833333333333333] },
    low: { at: 1170, n: 253 },
    low2: { at: 1423, n: 241 },
    legs: { at: 1664, n: 361 },
    free: { at: 2025, n: 241 },
  };
  function au(i) {
    let t = new Map(),
      e = new Map(),
      n = i.clone();
    return (
      Hg(i, n, function (s, r) {
        (t.set(r, s), e.set(s, r));
      }),
      n.traverse(function (s) {
        if (!s.isSkinnedMesh) return;
        let r = s,
          o = t.get(s),
          l = o.skeleton.bones;
        ((r.skeleton = o.skeleton.clone()),
          r.bindMatrix.copy(o.bindMatrix),
          (r.skeleton.bones = l.map(function (a) {
            return e.get(a);
          })),
          r.bind(r.skeleton, r.bindMatrix));
      }),
      n
    );
  }
  function Hg(i, t, e) {
    e(i, t);
    for (let n = 0; n < i.children.length; n++) Hg(i.children[n], t.children[n], e);
  }
  var ze = (i = 0, t = 0, e = 0) => new D(i, t, e),
    ei = () => new ln(),
    hu = {
      P: [0, 0.945, 0],
      pr: [0, 0, 0],
      cr: [0.03, 0, 0],
      hr: [0, 0, 0],
      aL: [0.12, -0.5, 0.08],
      aR: [0.12, -0.5, 0.08],
      fL: [0.12, 0.085, 0],
      fR: [-0.12, 0.085, 0],
      tL: [0],
      tR: [0],
      yL: [0.12],
      yR: [-0.12],
      kL: [0.12],
      kR: [0.12],
      wL: [0.1],
      wR: [0.1],
      gL: [0.45],
      gR: [0.45],
      eL: [0.45],
      eR: [0.45],
      kpL: [0, 0, 0, 0],
      kpR: [0, 0, 0, 0],
      epL: [0, 0, 0, 0],
      epR: [0, 0, 0, 0],
    },
    up = Object.keys(hu),
    bs = (i = {}) => {
      let t = {};
      for (let e of up) t[e] = (i[e] || hu[e]).slice();
      return t;
    };
  function Bg(i, t, e) {
    let n = {};
    for (let s of up) {
      let r = i[s],
        o = t[s],
        l = (n[s] = new Array(r.length));
      for (let a = 0; a < r.length; a++) l[a] = r[a] + (o[a] - r[a]) * e;
    }
    return n;
  }
  function dp(i, t) {
    if (t <= i[0][0]) return i[0][1];
    for (let e = 1; e < i.length; e++)
      if (t < i[e][0]) {
        let [n, s] = i[e - 1],
          [r, o] = i[e],
          l = i[Math.max(0, e - 2)],
          a = i[Math.min(i.length - 1, e + 1)],
          c = (t - n) / (r - n),
          u = {},
          h = c * c,
          d = h * c,
          p = 2 * d - 3 * h + 1,
          m = d - 2 * h + c,
          x = -2 * d + 3 * h,
          g = d - h,
          f = r - n;
        for (let y of up)
          u[y] = s[y].map(
            (v, b) =>
              p * v +
              ((m * (o[y][b] - l[1][y][b])) / Math.max(1e-6, r - l[0])) * f +
              x * o[y][b] +
              ((g * (a[1][y][b] - v)) / Math.max(1e-6, a[0] - n)) * f,
          );
        return u;
      }
    return i[i.length - 1][1];
  }
  var QM = new qt(),
    da = ze(),
    lu = ze(),
    YM = ze();
  function vs(i, t, e) {
    return (
      lu.copy(i).normalize(),
      da.crossVectors(lu, t),
      da.lengthSq() < 1e-8 && da.set(1, 0, 0),
      da.normalize(),
      e.setFromRotationMatrix(QM.makeBasis(da, lu, YM.crossVectors(da, lu)))
    );
  }
  var hp = (i) => ei().setFromEuler(new Vn(i[0], i[1], i[2], "YZX"));
  var cu = class {
    constructor(t, e) {
      ((this.root = au(t)),
        (this.b = {}),
        (this.rest = {}),
        (this.meshes = {}),
        this.root.updateMatrixWorld(!0),
        this.root.traverse((r) => {
          if ((r.isBone && (this.b[r.name] = r), r.isSkinnedMesh)) {
            let o = r.material.name;
            ((this.meshes[o] = r),
              (r.userData.kind = o),
              e[o] && (r.material = e[o]),
              (r.castShadow = !0),
              (r.receiveShadow = !0),
              (r.frustumCulled = !1));
          }
        }));
      for (let r in this.b) {
        let o = ei(),
          l = ze();
        (this.b[r].getWorldQuaternion(o), this.b[r].getWorldPosition(l), (this.rest[r] = { q: o, p: l, l: this.b[r].position.clone() }));
      }
      ((this.armInv = ei()),
        this.b.pelvis.parent.getWorldQuaternion(this.armInv),
        (this.armPos = ze()),
        this.b.pelvis.parent.getWorldPosition(this.armPos),
        this.armInv.invert(),
        (this.chestInv = this.rest.chest.q.clone().invert()));
      let n = this.rest,
        s = (r, o) => n[o].p.clone().sub(n[r].p);
      this.seg = {};
      for (let [r, o] of [
        ["pelvis", "spine"],
        ["spine", "chest"],
        ["chest", "neck"],
        ["chest", "upArmL"],
        ["chest", "upArmR"],
        ["pelvis", "upLegL"],
        ["pelvis", "upLegR"],
      ])
        this.seg[r + o] = s(r, o);
      ((this.len = {
        ua: s("upArmL", "loArmL").length(),
        la: s("loArmL", "handL").length(),
        ul: s("upLegL", "loLegL").length(),
        ll: s("loLegL", "footL").length(),
      }),
        (this.rb = {}));
      for (let r of ["L", "R"]) {
        let o = r === "L" ? 1 : -1,
          l = ze(0, 0, -1),
          a = ze(0, 0, 1),
          c = s("loArm" + r, "hand" + r).normalize(),
          u = ze().crossVectors(c, l).multiplyScalar(-o);
        ((this.rb["ua" + r] = vs(s("upArm" + r, "loArm" + r), l, ei()).invert()),
          (this.rb["la" + r] = vs(c, l, ei()).invert()),
          (this.rb["ha" + r] = vs(s("hand" + r, "fing" + r), u, ei()).invert()),
          (this.rb["ul" + r] = vs(s("upLeg" + r, "loLeg" + r), a, ei()).invert()),
          (this.rb["ll" + r] = vs(s("loLeg" + r, "foot" + r), a, ei()).invert()),
          (this.rb["fo" + r] = vs(ze(o * 0.015, -0.055, 0.185), ze(0, 1, 0), ei()).invert()));
      }
      ((this.w = {}), (this.hand = { L: ze(), R: ze() }), (this.head = ze()), (this.foot = { L: ze(), R: ze() }));
    }
    setWorld(t, e) {
      let n = this.b[t],
        s = n.parent.isBone ? this.w[n.parent.name] : null;
      ((this.w[t] = e), n.quaternion.copy(s ? s.clone().invert() : this.armInv).multiply(e));
    }
    // 팔꿈치와 무릎이 향하는 쪽은 한 순간에 뒤집힐 수 없다. 몸통을 기준으로 도는 속도를 사람 관절 수준으로 묶는다
    steady(t, e, n) {
      let s = (this.pk ||= {}),
        r = this.w[t.startsWith("upArm") ? "chest" : "pelvis"],
        o = this.dt ?? 0;
      if (s[t] && !this.fresh) {
        let l = s[t].clone().applyQuaternion(r);
        if ((l.addScaledVector(n, -l.dot(n)), l.lengthSq() > 0.02)) {
          l.normalize();
          let a = Math.atan2(n.dot(ze().crossVectors(l, e)), l.dot(e)),
            c = 15 * o;
          e = l.applyAxisAngle(n, tt(a * (1 - Math.exp(-o * 34)), -c, c));
        }
      }
      return ((s[t] = e.clone().applyQuaternion(r.clone().invert())), e);
    }
    limb(t, e, n, s, r, o, l, a, c) {
      let u = e.clone().sub(t),
        h = tt(u.length(), Math.abs(n - s) + 0.01, n + s - 0.002),
        d = u.normalize(),
        p = (n * n - s * s + h * h) / (2 * h),
        m = Math.sqrt(Math.max(0, n * n - p * p)),
        x = r.clone().addScaledVector(d, -r.dot(d));
      (x.lengthSq() < 1e-6 && x.set(0, 0, 1), x.normalize());
      x = this.steady(o, x, d);
      let g = t.clone().addScaledVector(d, p).addScaledVector(x, m),
        f = t.clone().addScaledVector(d, h);
      for (let [y, v, b, _] of [
        [o, a, t, g],
        [l, c, g, f],
      ])
        this.setWorld(y, vs(_.clone().sub(b), x, ei()).multiply(this.rb[v]).multiply(this.rest[y].q));
      return { mid: g, end: f, dir: f.clone().sub(g).normalize(), po: x };
    }
    apply(t, e = {}) {
      let n = this.rest,
        s = this.seg,
        r = ze(...t.P),
        o = hp(t.pr),
        l = o.clone().multiply(hp(t.cr)),
        a = o.clone().slerp(l, 0.5),
        c = l.clone().multiply(hp(t.hr)),
        u = l.clone().slerp(c, 0.5),
        h = (m, x) => s[m].clone().applyQuaternion(x);
      this.b.pelvis.position.copy(r).sub(this.armPos).applyQuaternion(this.armInv);
      let d = r.clone().add(h("pelvisspine", o)),
        p = d.clone().add(h("spinechest", a));
      (this.setWorld("pelvis", o.clone().multiply(n.pelvis.q)),
        this.setWorld("spine", a.clone().multiply(n.spine.q)),
        this.setWorld("chest", l.clone().multiply(n.chest.q)),
        this.setWorld("neck", u.clone().multiply(n.neck.q)),
        this.setWorld("head", c.clone().multiply(n.head.q)),
        this.head
          .copy(p)
          .add(h("chestneck", l))
          .add(ze(0, 0.2, 0).applyQuaternion(c)));
      for (let m of ["L", "R"]) {
        let x = m === "L" ? 1 : -1,
          g = p.clone().add(h("chestupArm" + m, l)),
          f = t["a" + m],
          y = g.clone().add(ze(x * f[0], f[1], f[2]).applyQuaternion(l)),
          v = e[m],
          b = v ? v.w : 0;
        (b > 0 && y.lerp(v.at, b), this.ease && this.ease(m, y));
        let _ = y.clone().sub(g).applyQuaternion(l.clone().invert()),
          w = V(-0.1, 0.5, _.y),
          R = ze(-x * 0.022 * w, 0.055 * w, V(0.2, 0.5, _.z) * 0.03);
        (g.add(R.clone().applyQuaternion(l)), this.b["upArm" + m].position.copy(n["upArm" + m].l).add(R.applyQuaternion(this.chestInv)));
        let I = t["e" + m][0],
          T = t["ep" + m],
          M = T[3] * (1 - b),
          A = ze(x * I, j(-0.3, -0.55, w), j(-1, 0.75, w))
            .multiplyScalar(1 - M * 0.88)
            .add(ze(x * T[0], T[1], T[2]).multiplyScalar(9 * M))
            .applyQuaternion(l)
            .lerp(ze(x * 0.54, -0.9, -0.9), v && v.po ? b : 0),
          k = this.limb(g, y, this.len.ua, this.len.la, A, "upArm" + m, "loArm" + m, "ua" + m, "la" + m),
          U = ze().crossVectors(k.dir, k.po).multiplyScalar(-x).normalize(),
          C = ze().crossVectors(k.dir, U).normalize(),
          F = ei().setFromAxisAngle(C, t["w" + m][0]),
          P = vs(k.dir.clone().applyQuaternion(F), U.clone().applyQuaternion(F), ei());
        if (b > 0) {
          let Mt = v.f.clone().addScaledVector(v.n, -v.f.dot(v.n)).normalize();
          P.slerp(vs(Mt, v.n, ei()), b);
        }
        this.setWorld(
          "hand" + m,
          P.clone()
            .multiply(this.rb["ha" + m])
            .multiply(n["hand" + m].q),
        );
        // 손목이 돌면 아래팔 살도 절반쯤 따라 돈다
        let nu = vs(k.dir, U, ei())
            .multiply(this.rb["ha" + m])
            .multiply(n["hand" + m].q),
          dq = this.w["hand" + m].clone().multiply(nu.invert()),
          ta = 2 * Math.atan2(dq.x * k.dir.x + dq.y * k.dir.y + dq.z * k.dir.z, dq.w);
        ta = Math.atan2(Math.sin(ta), Math.cos(ta));
        this.setWorld("tw" + m, ei().setFromAxisAngle(k.dir, ta * 0.55).multiply(this.w["loArm" + m]));
        let H = j(t["g" + m][0], v ? (v.curl ?? 0.28) : 0, b),
          fq = this.rb["ha" + m].clone().multiply(n["fing" + m].q),
          curl = (ang) => P.clone().multiply(ei().setFromAxisAngle(ze(1, 0, 0), ang)).multiply(fq);
        (this.setWorld("fing" + m, curl(H)), this.setWorld("fin2" + m, curl(H * 1.9 + 0.1)), this.hand[m].copy(k.end));
        let z = r.clone().add(h("pelvisupLeg" + m, o)),
          O = ze(...t["f" + m]),
          q = t["kp" + m],
          it = ze(x * t["k" + m][0], 0.15, 1)
            .multiplyScalar(1 - q[3] * 0.85)
            .add(ze(x * q[0], q[1], q[2]).multiplyScalar(9 * q[3]))
            .applyQuaternion(o),
          It = this.limb(z, O, this.len.ul, this.len.ll, it, "upLeg" + m, "loLeg" + m, "ul" + m, "ll" + m),
          Ot = t.pr[1] + t["y" + m][0],
          Ht = t["t" + m][0],
          Q = ze(Math.sin(Ot) * Math.cos(Ht), -Math.sin(Ht) - 0.28, Math.cos(Ot) * Math.cos(Ht)),
          st = ze(Math.sin(Ot) * Math.sin(Ht), Math.cos(Ht), Math.cos(Ot) * Math.sin(Ht));
        (this.setWorld(
          "foot" + m,
          vs(Q, st, ei())
            .multiply(this.rb["fo" + m])
            .multiply(n["foot" + m].q),
        ),
          this.foot[m].copy(It.end));
      }
    }
  };
  var Rt = (i = 0, t = 0, e = 0) => new D(i, t, e),
    cn = Math.PI,
    er = Math.hypot,
    _s = 1.06,
    Vg = Object.keys(hu),
    Og = { fL: [0.115, 0.03, -0.03], fR: [-0.115, 0.01, -0.08], tL: [0.75], tR: [0.85], kL: [0.1], kR: [0.1] },
    On = (i, t) => [i, bs(t)],
    ew = [
      On(0, { P: [0, 0.84, 0], pr: [0.06, 0, 0] }),
      On(0.18, { P: [0, 0.74, -0.1], pr: [-0.16, 0.06, 0.08], cr: [0.12, 0, 0], aL: [0.42, -0.12, 0.12], aR: [0.42, -0.1, 0.06], fL: [0.2, 0.085, 0.12], fR: [-0.18, 0.13, -0.16] }),
      On(0.38, { P: [0, 0.5, -0.2], pr: [-0.34, 0.08, 0.08], cr: [0.24, 0, 0], hr: [0.2, 0, 0], aL: [0.36, -0.34, -0.12], aR: [0.36, -0.36, -0.22], fL: [0.2, 0.085, 0.2], fR: [-0.19, 0.1, 0.1] }),
      On(0.6, { P: [0, 0.2, -0.28], pr: [-0.42, 0.08, 0.04], cr: [0.28, 0, 0], hr: [0.14, 0, 0], aL: [0.27, -0.38, -0.28], aR: [0.27, -0.38, -0.3], fL: [0.21, 0.085, 0.3], fR: [-0.2, 0.085, 0.24], kL: [0.35], kR: [0.35] }),
      On(0.86, { P: [0, 0.19, -0.28], pr: [-0.3, 0.05, 0.02], cr: [0.3, 0, 0], aL: [0.27, -0.38, -0.24], aR: [0.27, -0.38, -0.26], fL: [0.21, 0.085, 0.24], fR: [-0.2, 0.085, 0.16], kL: [0.4], kR: [0.4] }),
      On(1.16, { P: [0, 0.48, -0.16], pr: [0.34, 0, 0], cr: [0.18, 0, 0], aL: [0.24, -0.44, 0.08], aR: [0.24, -0.42, 0.14], fL: [0.2, 0.085, 0.1], fR: [-0.2, 0.085, -0.04] }),
      On(1.5, { P: [0, 0.84, 0], pr: [0.2, 0, 0] }),
    ],
    Xg = { fL: [0.1, 0.06, 0.1], fR: [-0.1, 0.1, -0.02], tL: [0.8], tR: [0.8], kL: [0.12], kR: [0.12] };
  function Gg(i) {
    if (i.kind === "lefty") return Gg({ ...i, kind: "one" }).map(([u, h]) => [u, ws(h)]);
    let t = i.tc - i.tj,
      e = i.tc + i.hang,
      n = i.kind,
      s = (u, h) => ({ P: [0, 0.95, 0], ...Og, ...u, ...h }),
      r = { fL: [0.11, 0.05, -0.22], fR: [-0.13, 0.5, 0.2], tL: [0.95], tR: [0.35], kR: [0.18] },
      o = {
        one: [r, { fL: [0.13, 0.26, -0.5], fR: [-0.15, 0.42, 0.2], tL: [1.2], tR: [0.45] }],
        two: [r, { fL: [0.15, 0.3, -0.3], fR: [-0.15, 0.36, -0.2], tL: [1.2], tR: [1.1] }],
        tomahawk: [
          { ...r, fR: [-0.13, 0.56, 0.22] },
          { fL: [0.15, 0.46, -0.36], fR: [-0.15, 0.48, -0.38], tL: [1.3], tR: [1.3] },
        ],
        windmill: [
          { fL: [0.13, 0.1, -0.3], fR: [-0.14, 0.54, 0.26], tL: [1], tR: [0.3], kR: [0.2] },
          { fL: [0.14, 0.22, 0.2], fR: [-0.14, 0.36, -0.4], tL: [0.4], tR: [1.2] },
        ],
        spin360: [
          { fL: [0.1, 0.1, -0.1], fR: [-0.11, 0.48, 0.12], tL: [0.9], tR: [0.5] },
          { fL: [0.1, 0.28, 0], fR: [-0.1, 0.36, -0.26], tL: [0.8], tR: [1.1] },
        ],
        revd: [
          { fL: [0.14, 0.3, -0.1], fR: [-0.14, 0.3, -0.14], tL: [1], tR: [1] },
          { fL: [0.16, 0.26, 0.1], fR: [-0.16, 0.24, 0.02], tL: [0.8], tR: [0.8] },
        ],
        cradled: [
          { ...r, fR: [-0.14, 0.52, 0.26] },
          { fL: [0.14, 0.34, -0.16], fR: [-0.14, 0.38, -0.32], tL: [1], tR: [1.2] },
        ],
        clutchd: [
          { fL: [0.16, 0.34, 0.1], fR: [-0.16, 0.34, 0.06], tL: [0.8], tR: [0.8] },
          { fL: [0.17, 0.4, -0.26], fR: [-0.17, 0.4, -0.26], tL: [1.2], tR: [1.2] },
        ],
        between: [
          { fL: [0.13, 0.12, -0.1], fR: [-0.24, 0.6, 0.5], tL: [0.9], tR: [0.2] },
          { fL: [0.13, 0.2, -0.14], fR: [-0.15, 0.34, -0.1], tL: [1], tR: [1] },
        ],
      }[n === "oop" ? "two" : n],
      l = n === "tomahawk" || n === "two" || n === "oop" || n === "clutchd" ? 1.25 : n === "revd" ? 0.2 : 1,
      a = n === "between",
      c = n === "one" || n === "tomahawk" || n === "windmill" || n === "cradled" ? 1 : 0;
    return [
      On(0, { P: [0, 0.87, 0], pr: [0.24, 0, 0] }),
      On(i.tj - 0.06, { P: [0, 0.74, 0], pr: [0.26, 0, 0], cr: [0.12, 0, 0] }),
      ...(a ? [] : [On(i.tj + t * 0.06, s(o[0], { pr: [0.06, -0.1 * c, 0], cr: [-0.02, -0.12 * c, 0], aL: [0.22, 0.12, 0.3] }))]),
      On(
        i.tj + t * (a ? 0.36 : 0.42),
        s(o[0], { pr: [a ? 0.1 : 0.02, -0.12 * c, 0], cr: [a ? 0.52 : -0.1, -0.24 * c, 0], aL: [0.3, 0.1, 0.22] }),
      ),
      ...(a ? [On(i.tj + t * 0.56, s(o[0], { pr: [0.06, 0, 0], cr: [0.4, -0.1, 0], aL: [0.34, 0, 0.2] }))] : []),
      On(i.tc - (a ? 0.1 : 0.13), s(o[1], { pr: [-0.14 * l, -0.24 * c, 0], cr: [-0.28 * l, -0.42 * c, 0], aL: [0.38, 0.12, 0.16] })),
      On(i.tc, s(o[1], { pr: [0.1, 0.1 * c, 0], cr: [0.26, 0.16 * c, 0], aL: [0.34, -0.1, 0.22] })),
      On(
        i.tc + i.hang * 0.45,
        s(Xg, {
          pr: [-0.06, 0, 0],
          cr: [0.14, 0, 0],
          fL: [0.13, 0.26, 0.2],
          fR: [-0.13, 0.2, 0.12],
          tL: [0.5],
          tR: [0.6],
          aL: [0.3, -0.2, 0.22],
        }),
      ),
      On(
        e,
        s(Xg, {
          pr: [-0.1 - 0.9 * i.hang, 0, 0],
          cr: [0.08 + 0.5 * i.hang, 0, 0],
          fL: [0.13, 0.18 + 1.25 * i.hang, 0.14 + 1.2 * i.hang],
          fR: [-0.13, 0.16 + 1.05 * i.hang, 0.08 + 1.1 * i.hang],
          tL: [0.1],
          tR: [0.2],
          aL: [0.26, -0.3, 0.18],
        }),
      ),
      On(e + 0.35, {
        P: [0, 0.93, 0],
        ...Og,
        fL: [0.15, 0.05, 0.04],
        fR: [-0.15, 0.05, 0.02],
        aL: Al[n] ? [0.56, 0, 0.04] : [0.38, -0.14, 0.14],
        aR: Al[n] ? [0.56, 0.06, 0.04] : [0.38, -0.1, 0.14],
      }),
    ];
  }
  var fp = new Int16Array(Fg.slice().buffer),
    Jg = 44;
  function vn(i, t, e) {
    let n = Ng[i],
      s = e ? (((t % 1) + 1) % 1) * n.n : tt(t * 60, 0, n.n - 1.001),
      r = Math.floor(s),
      o = s - r,
      l = (n.at + r) * Jg,
      a = (n.at + (e ? (r + 1) % n.n : r + 1)) * Jg,
      c = (d) => (fp[l + d] + (fp[a + d] - fp[l + d]) * o) / 4096,
      u = (d, p) => {
        let m = [];
        for (let x = 0; x < p; x++) m.push(c(d + x));
        return m;
      },
      h = bs({
        P: [0, c(0), 0],
        pr: u(1, 3),
        cr: u(4, 3),
        hr: u(7, 3),
        aL: u(10, 3),
        aR: u(13, 3),
        fL: u(16, 3),
        fR: u(19, 3),
        tL: u(22, 1),
        tR: u(23, 1),
        yL: u(24, 1),
        yR: u(25, 1),
        kpL: [...u(26, 3), 1],
        kpR: [...u(29, 3), 1],
        epL: [...u(32, 3), 1],
        epR: [...u(35, 3), 1],
      });
    if (((h.c = [c(38) > 0.5, c(39) > 0.5]), i === "back")) {
      h.pr[1] -= cn;
      for (let d of ["fL", "fR"]) ((h[d][0] *= -1), (h[d][2] *= -1));
    }
    return h;
  }
  var Ms = (i, t) => {
    if (t <= i[0][0]) return i[0][1];
    for (let e = 1; e < i.length; e++) if (t < i[e][0]) return j(i[e - 1][1], i[e][1], (t - i[e - 1][0]) / (i[e][0] - i[e - 1][0]));
    return i[i.length - 1][1];
  };
  function ws(i) {
    let t = bs(i),
      e = (n) => [-n[0], n[1], n[2]];
    t.P[0] *= -1;
    for (let n of ["pr", "cr", "hr"]) t[n] = [i[n][0], -i[n][1], -i[n][2]];
    ((t.fL = e(i.fR)), (t.fR = e(i.fL)));
    for (let n of ["a", "t", "k", "w", "g", "e", "kp", "ep"]) ((t[n + "L"] = i[n + "R"].slice()), (t[n + "R"] = i[n + "L"].slice()));
    return ((t.yL = [-i.yR[0]]), (t.yR = [-i.yL[0]]), i.c && (t.c = [i.c[1], i.c[0]]), t);
  }
  var $l = (i, t, e) => {
      let n = Bg(i, t, e);
      return ((n.c = (e < 0.5 ? i : t).c), n);
    },
    mp = {
      jumper: [
        "jumper",
        [
          [0, 0.62],
          [0.3, 1],
          [0.48, 1.2],
          [0.86, 1.48],
          [1.2, 1.85],
        ],
      ],
      fade: [
        "jumper",
        [
          [0, 0.62],
          [0.3, 1],
          [0.52, 1.2],
          [0.86, 1.48],
          [1.2, 1.85],
        ],
      ],
      floater: [
        "layup",
        [
          [0, 0.52],
          [0.26, 0.9],
          [0.48, 1.12],
          [0.82, 1.58],
          [1.1, 1.85],
        ],
      ],
      hook: [
        "layup",
        [
          [0, 0.52],
          [0.28, 0.9],
          [0.54, 1.16],
          [0.82, 1.58],
          [1.1, 1.85],
        ],
      ],
      layup: [
        "layup",
        [
          [0, 0.22],
          [0.42, 0.9],
          [0.7, 1.2],
          [1.07, 1.58],
          [1.35, 1.9],
        ],
      ],
      reverse: [
        "layup",
        [
          [0, 0.22],
          [0.42, 0.9],
          [0.72, 1.2],
          [1.07, 1.58],
          [1.35, 1.9],
        ],
      ],
      euro: [
        "layup",
        [
          [0, 0.22],
          [0.4, 0.58],
          [0.66, 0.9],
          [0.94, 1.2],
          [1.31, 1.58],
          [1.6, 1.9],
        ],
      ],
    };
  Object.assign(mp, {
    pullup: [
      "jumper",
      [
        [0, 0.44],
        [0.36, 1],
        [0.54, 1.2],
        [0.92, 1.48],
        [1.26, 1.85],
      ],
    ],
    stepj: mp.jumper,
    spinj: [
      "jumper",
      [
        [0.4, 0.62],
        [0.56, 1],
        [0.76, 1.2],
        [1.1, 1.48],
        [1.42, 1.85],
      ],
    ],
    hopj: [
      "jumper",
      [
        [0.38, 0.62],
        [0.54, 1],
        [0.74, 1.2],
        [1.08, 1.48],
        [1.4, 1.85],
      ],
    ],
    postfade: [
      "jumper",
      [
        [0.32, 0.62],
        [0.62, 1],
        [0.84, 1.2],
        [1.18, 1.48],
        [1.5, 1.85],
      ],
    ],
    shake: [
      "jumper",
      [
        [0.54, 0.62],
        [0.84, 1],
        [1.06, 1.2],
        [1.4, 1.48],
        [1.7, 1.85],
      ],
    ],
    spinlay: [
      "layup",
      [
        [0.46, 0.68],
        [0.6, 0.9],
        [0.88, 1.2],
        [1.25, 1.58],
        [1.5, 1.9],
      ],
    ],
    hopstep: [
      "jump2",
      [
        [0.4, 0.2],
        [0.6, 0.55],
        [0.86, 0.76],
        [1.1, 0.96],
        [1.3, 1.15],
      ],
    ],
    cradle: [
      "layup",
      [
        [0, 0.22],
        [0.42, 0.9],
        [0.78, 1.22],
        [1.14, 1.58],
        [1.4, 1.9],
      ],
    ],
    scoop: [
      "layup",
      [
        [0, 0.22],
        [0.42, 0.9],
        [0.66, 1.18],
        [1.04, 1.58],
        [1.3, 1.9],
      ],
    ],
    upunder: [
      "layup",
      [
        [0.44, 0.46],
        [0.8, 0.9],
        [1.06, 1.2],
        [1.42, 1.58],
        [1.7, 1.9],
      ],
    ],
    dclutch: [
      "layup",
      [
        [0, 0.22],
        [0.42, 0.9],
        [0.92, 1.24],
        [1.24, 1.58],
        [1.5, 1.9],
      ],
    ],
  });
  // 크로스오버 자세 표 (왼손 -> 오른손). 시간은 기술 하나를 0~1로 본 값
  var XK = {
      // 공을 바깥으로 끌며 발을 내디딘다
      a: {
        P: [0.05, 0.815, 0], pr: [0.32, 0.1, -0.05], cr: [0.16, 0.12, -0.05],
        fL: [0.36, 0.085, 0.04], fR: [-0.24, 0.085, -0.06], yL: [0.2], yR: [-0.3], kL: [0.3], kR: [0.25],
        aL: [0.24, -0.28, 0.2], aR: [0.2, -0.28, 0.3], eL: [0.6], eR: [0.75], gL: [0.2], gR: [0.25], wL: [-0.1], wR: [-0.1],
      },
      // 바깥발을 크게 딛고 어깨와 무게를 공 쪽으로 싣는다(속임)
      b: {
        P: [0.15, 0.715, 0.01], pr: [0.36, 0.24, -0.15], cr: [0.18, 0.24, -0.17],
        fL: [0.52, 0.085, 0.1], fR: [-0.27, 0.1, -0.13], yL: [0.3], yR: [-0.34], tR: [0.3], kL: [0.34], kR: [0.2],
        aL: [0.3, -0.36, 0.14], aR: [0.13, -0.4, 0.34], eL: [0.5], eR: [0.7], gL: [0.2], gR: [0.2], wL: [-0.1], wR: [-0.2],
      },
      // 팔을 몸 앞으로 채며 가장 낮아진다
      c: {
        P: [0.08, 0.695, 0.04], pr: [0.47, 0.02, -0.05], cr: [0.24, -0.04, -0.05],
        fL: [0.52, 0.085, 0.09], fR: [-0.28, 0.095, -0.12], yL: [0.22], yR: [-0.42], tR: [0.2], kL: [0.24], kR: [0.3],
        aL: [-0.1, -0.44, 0.36], aR: [0.17, -0.47, 0.32], eL: [0.6], eR: [0.55], gL: [0.35], gR: [0.12], wL: [0.3], wR: [-0.25],
      },
      // 바깥발로 밀고, 반대발이 새 방향을 연다
      d: {
        P: [-0.1, 0.725, 0.06], pr: [0.52, -0.24, 0.15], cr: [0.2, -0.26, 0.13],
        fL: [0.54, 0.1, 0.02], fR: [-0.42, 0.09, 0.14], yL: [0.02], yR: [-0.62], tL: [0.42], kL: [0.02], kR: [0.36],
        aL: [-0.16, -0.36, 0.34], aR: [0.24, -0.4, 0.28], eL: [0.7], eR: [0.5], gL: [0.4], gR: [0.15], wL: [0.2], wR: [-0.25],
      },
      // 뒷발이 몸 앞으로 넘어간다
      e: {
        P: [-0.05, 0.755, 0.06], pr: [0.54, -0.34, 0.1], cr: [0.16, -0.12, 0.08],
        fL: [0.24, 0.24, -0.3], fR: [-0.3, 0.085, 0.12], yL: [-0.1], yR: [-0.55], tL: [0.95], kL: [0], kR: [0.2],
        aL: [0.12, -0.36, 0.32], aR: [0.24, -0.34, 0.24], eL: [0.8], eR: [0.55], gL: [0.6], gR: [0.18], wL: [0], wR: [-0.25],
      },
      f: {
        P: [0, 0.82, 0.03], pr: [0.44, -0.26, 0.03], cr: [0.12, 0, 0.02],
        fL: [0.05, 0.2, 0.28], fR: [-0.1, 0.12, -0.32], yL: [-0.1], yR: [-0.3], tR: [0.75], kL: [0], kR: [0.1],
        aL: [0.2, -0.38, -0.1], aR: [0.26, -0.24, 0.26], eL: [0.6], eR: [0.7], gL: [0.8], gR: [0.2], wL: [0], wR: [-0.25],
      },
    },
    XGO = [On(0, XK.a), On(0.27, XK.b), On(0.45, XK.c), On(0.62, XK.d), On(0.78, XK.e), On(1, XK.f)],
    XIN = [On(0, XK.a), On(0.28, XK.b), On(0.5, XK.c), On(1, { ...ws(bs(XK.b)), P: [-0.13, 0.74, 0.01], fL: [0.3, 0.085, -0.04], fR: [-0.46, 0.085, 0.08], tL: [0.1] })];
  var pp = {      legs: [
        [0, 0.14],
        [0.56, 0.78],
      ],
      behind: [
        [0, 0.16],
        [0.54, 0.8],
      ],
      inout: [
        [0, 0.2],
        [0.5, 0.8],
      ],
      shamgod: [
        [0, 0.02],
        [0.36, 0.34],
        [0.74, 0.8],
      ],
    },
    uu = class {
      constructor(t, e, n) {
        ((this.i = n),
          (this.rig = new cu(t, e)),
          (this.g = new Xe()),
          this.g.add(this.rig.root),
          this.g.scale.setScalar(_s),
          (this.grip = { L: this.mk(), R: this.mk() }),
          (this.ax = 0),
          (this.az = 0),
          (this.pv = [0, 0]),
          (this.dip = 0),
          (this.time = n * 3.3),
          (this.sway = Rt()),
          (this.ph = 0),
          (this.th = 0),
          (this.hr = [0, 0]),
          (this.first = !0),
          (this.gl = {}),
          (this.key = ""),
          (this.it = 9),
          (this.D = null),
          (this.prev = null),
          (this.drop = 0),
          (this.lk = { L: this.mkF(), R: this.mkF() }));
      }
      mk() {
        return { w: 0, v: 0, at: Rt(), n: Rt(0, -1, 0), f: Rt(0, 0, 1), curl: 0.28 };
      }
      mkF() {
        return { ox: 0, oz: 0, q: null, st: -1, a: [0, 0], lift: 0 };
      }
      snap() {
        ((this.first = !0),
          (this.prev = null),
          (this.D = null),
          (this.key = ""),
          (this.lk = { L: this.mkF(), R: this.mkF() }),
          (this.gl = {}),
          (this.br = void 0),
          (this.bo = 0),
          (this.ax = this.az = 0),
          (this.pv = [0, 0]),
          (this.dip = 0),
          (this.wasAir = !1));
      }
      local(t, e, n, s) {
        let r = t.yaw + t.spin,
          o = Math.cos(r),
          l = Math.sin(r),
          a = e - t.x,
          c = s - t.z;
        return Rt((a * o - c * l) / _s, (n - t.y) / _s, (a * l + c * o) / _s);
      }
      glide(t, e, n, s, r) {
        let o = this.gl[t];
        if (!o || this.first) return ((this.gl[t] = { x: e.slice(), v: e.map(() => 0), o: e.map(() => 0), w: e.map(() => 0) }), e);
        let l = e.length;
        if (n <= 0) return e.map((p, m) => o.x[m] + o.o[m]);
        let a = Math.exp(-n * r),
          c = e.map((p, m) => {
            let x = p - o.x[m];
            return (t === "pr" && m === 1) || t === "yaw" ? Mi(x) : x;
          }),
          u = 0;
        for (let p = 0; p < l; p++) {
          let m = (o.w[p] + r * o.o[p]) * n;
          ((o.w[p] = (o.w[p] - r * m) * a), (o.o[p] = (o.o[p] + m) * a), (u += (c[p] - o.v[p] * n) ** 2));
        }
        let h = s * Math.max(1, n * 60),
          d = o.c && Math.hypot(...c.map((p, m) => p - o.c[m])) < h;
        if (Math.sqrt(u) > h && !d) {
          for (let p = 0; p < l; p++) ((o.o[p] += o.v[p] * n - c[p]), (o.v[p] *= 0.8));
          o.c = c;
        } else {
          for (let p = 0; p < l; p++) o.v[p] = c[p] / n;
          o.c = null;
        }
        return ((o.x = e.slice()), e.map((p, m) => p + o.o[m]));
      }
      turn(t, e) {
        let n = this.gl.turn;
        if (!n || this.first) return ((this.gl.turn = { y: t, x: t, v: 0, tv: 0 }), t);
        if (e <= 0) return n.x;
        let s = Mi(t - n.y) / e,
          r = Math.abs(s) > 26 ? n.tv * 0.8 : s,
          o = 24,
          l = Math.exp(-o * e),
          a = Mi(t - r * e - n.x),
          c = r - n.v,
          u = c + o * a,
          h = (a + u * e) * l;
        return ((n.v = r - (c - o * u * e) * l), (n.y = t), (n.tv = r), (n.x = t - h), n.x);
      }
      palm(t, e) {
        if (e <= 0) return;
        this.g.updateMatrixWorld(!0);
        let n = Rt(),
          s = Rt(),
          r = Rt(),
          o = 9;
        for (let l of ["L", "R"]) {
          (this.rig.b["hand" + l].getWorldPosition(s), this.rig.b["fing" + l].getWorldPosition(n), n.lerp(s, 0.35));
          let a = n.distanceTo(t);
          a < o && ((o = a), r.copy(n));
        }
        o > 0.145 && t.lerp(r, (1 - 0.145 / o) * e);
      }
      beat(t, e) {
        return (
          e > 0 &&
            ((this.bo = (this.bo || 0) * Math.exp(-e * 9)),
            this.br !== void 0 && Math.abs(t - this.br) > Math.max(0.3, e * 18) && (this.bo = tt(this.bo + this.br - t, -2, 2)),
            (this.br = t)),
          t + (this.bo || 0)
        );
      }
      loco(t, e, n, s, r, o) {
        if (o) return ((this.bk = !1), this.rimPose(this.rimRaw(t, e, n, s, r)));
        let l = V(0.25, 1.2, n),
          a = V(1.9, 4.2, n),
          c = n > 0.3 ? Math.atan2(s, r) : 0;
        ((this.bk = Math.abs(c) > (this.bk ? 1.45 : 2.1)),
          this.bk && (c = Mi(c + cn)),
          (this.th += Mi(c - this.th) * (1 - Math.exp(-e * 11))),
          (c = this.th));
        let u = 0.935 * Math.sqrt(Math.max(n, 0.6) / 1.37),
          h = 1.54 * Math.pow(Math.max(n, 1) / 4.61, 0.42),
          d = j(u, h, this.bk ? a * 0.5 : a);
        n > 0.25 ? (this.ph = (this.ph + d * e) % 1) : (this.ph = 0);
        let p = (b, _) => {
            let w = tt(n / (d * _), 0.2, 1.4),
              R = Math.cos(c),
              I = Math.sin(c),
              T = Math.cos(c * 0.45),
              M = Math.sin(c * 0.45);
            for (let A of ["fL", "fR"]) {
              let k = b[A][0],
                U = b[A][2] * w;
              ((b[A][0] = U * I + k * T), (b[A][2] = U * R - k * M));
            }
            return b;
          },
          m = this.bk
            ? p(vn("back", this.ph, 1), 1.14)
            : a <= 0.02
              ? p(vn("walk", this.ph, 1), 1.47)
              : a >= 0.98
                ? p(vn("run", this.ph, 1), 3)
                : $l(p(vn("walk", this.ph, 1), 1.47), p(vn("run", this.ph, 1), 3), a);
        (this.bk && (m.pr[0] += o ? 0.34 : 0.2), (m.pr[1] += c * 0.45), (m.cr[1] -= c * 0.32));
        let x = t.hand,
          g = Math.sin(this.time * 2.1) * 0.006,
          f = Math.sin(this.time * 0.9) * (o ? 0.028 : 0.012);
        if (!o && a < 0.98) {
          let b = Math.sin(this.ph * 2 * cn),
            _ = 1 - a;
          for (let w of ["L", "R"]) {
            let R = w === "L" ? 1 : -1;
            ((m["a" + w] = [j(m["a" + w][0], 0.13, _), j(m["a" + w][1], -0.55, _), j(m["a" + w][2], 0.07 + b * R * 0.16, _)]),
              (m["ep" + w][3] = a));
          }
        }
        let y = o
          ? bs({
              P: [f, 0.8 + g, -0.03],
              pr: [0.3, 0.1, 0],
              cr: [0.16, 0, 0],
              fL: [0.33, 0.085, 0.13],
              fR: [-0.32, 0.085, -0.15],
              yL: [0.3],
              yR: [-0.42],
              kL: [0.34],
              kR: [0.36],
              kpL: [0, 0, 0, 0],
            })
          : bs({
              P: [f, 0.92 + g, 0],
              pr: [0.06, 0, 0],
              cr: [0.06, 0, 0],
              fL: [0.16, 0.085, 0.03],
              fR: [-0.15, 0.085, -0.03],
              yL: [0.22],
              yR: [-0.26],
              aL: [0.13, -0.55, 0.09],
              aR: [0.13, -0.55, 0.09],
              kL: [0.16],
              kR: [0.16],
            });
        (x > 0 && o && (y = ws(y)), (y.c = [!0, !0]));
        let v = l <= 0 ? y : l >= 1 ? m : $l(y, m, l);
        if (o) {
          let b = x > 0 ? "R" : "L",
            _ = this.beat(Math.cos(2 * cn * (t.dr - 0.08)), e),
            w = 1 - a * 0.55,
            R = 1 - a * 0.85;
          ((v.P[1] += _ * 0.014 * w - 0.055 * w * l),
            (v.pr[0] += 0.1 * w * l),
            (v.cr[2] += -x * (0.075 + _ * 0.045) * w),
            (v.cr[1] += x * 0.16 * w),
            (v.cr[0] += -_ * 0.03 * w),
            (v["a" + b] = [j(v["a" + b][0], 0.3, R), j(v["a" + b][1], -0.2 + _ * 0.015, R), j(v["a" + b][2], 0.27, R)]),
            (v["ep" + b][3] *= 1 - R),
            (v["e" + b] = [0.95]),
            (v["g" + b] = [0.22]),
            (v["w" + b] = [j(0.1, -0.25, R)]));
          let I = 1 - l,
            T = -_;
          ((v.P[1] += _ * 0.026 * I),
            (v.P[0] += x * (0.035 + 0.035 * _) * I),
            (v.pr[0] += T * 0.07 * I),
            (v.pr[2] -= x * 0.035 * _ * I),
            (v.cr[2] -= x * (0.03 + 0.05 * _) * I),
            (v.cr[1] += x * 0.1 * _ * I),
            (v["a" + b][0] += (-0.055 + 0.03 * T) * I),
            (v["a" + b][1] += (-0.065 + 0.055 * T) * I),
            (v["a" + b][2] += (-0.015 + 0.095 * T) * I),
            (v["e" + b] = [j(0.95, 0.62, I)]));
        } else v.gL = v.gR = [j(0.45, 0.85, a)];
        return v;
      }
      update(t, e, n, s) {
        ((e = { ...e, yaw: this.turn(e.yaw + e.spin, n) - e.spin }), (this.time += n));
        let r = this.time,
          o = t.ball,
          l = xs(t, e),
          a = e.act,
          c = o.state === "held" && o.owner === e.i,
          u = e.yaw + e.spin,
          h = Math.cos(u),
          d = Math.sin(u),
          p = e.vx * h - e.vz * d,
          m = e.vx * d + e.vz * h,
          x = er(e.vx, e.vz);
        if (n > 0) {
          let P = 1 - Math.exp(-n * 8),
            H = (e.vx - this.pv[0]) / n,
            L = (e.vz - this.pv[1]) / n;
          ((this.ax += (tt(H * h - L * d, -28, 28) - this.ax) * P),
            (this.az += (tt(H * d + L * h, -28, 28) - this.az) * P),
            (this.pv = [e.vx, e.vz]));
        }
        let g = e.y > 0.015,
          f = this.wasAir && !g;
        ((this.wasAir = g), f && (this.dip = 0.1), (this.dip *= Math.exp(-n * 7)));
        let y,
          v = "loco",
          b = null,
          _ = 1,
          w = 0.2,
          R = !1,
          I = e.hand,
          T = a && a.T ? a.t / a.T : 0;
        if (((this.kick = null), a && a.cat === "shot")) {
          let [P, H] = mp[a.kind],
            L = la.includes(a.kind) && a.s > 0;
          if (((v = a.kind), (_ = a.kind === "euro" ? 1.15 : 0.35), a.kind === "euro" && a.t < 0.4)) {
            ((y = vn(
              "feintR",
              Ms(
                [
                  [0, 0.22],
                  [0.4, 0.66],
                ],
                a.t,
              ),
            )),
              (v = "euro1"),
              (y.P[1] -= 0.03));
            let z = V(0.14, 0.27, a.t) * (1 - V(0.3, 0.4, a.t));
            ((y.cr[0] -= 0.12 * z), (y.cr[1] += (a.s > 0 ? 1 : -1) * 0.26 * z));
          } else if (Il[a.kind] && a.t < H[0][0]) {
            ((y = this.loco({ ...e, hand: a.h0 }, 0, 0, 0, 0, !0)), (v = "post"), (y.P[1] -= 0.05), (y.pr[0] -= 0.04));
            let z = a.kind === "shake" ? V(0.28, 0.4, a.t) * (1 - V(0.42, 0.54, a.t)) : V(0.18, 0.28, a.t);
            ((y.P[1] += 0.07 * z), (y.cr[1] += a.h0 * 0.3 * z), (y.cr[2] += a.h0 * 0.1 * z));
          } else if (a.kind === "spinj" && a.t < 0.42) {
            ((y = vn(
              "spinL",
              Ms(
                [
                  [0, 0.05],
                  [0.42, 1.1],
                ],
                a.t,
              ),
            )),
              a.h0 > 0 && (y = ws(y)),
              (v = "spin1"));
            let z = V(0.02, 0.16, a.t);
            ((y.P[1] -= 0.03 + 0.05 * z), (y.cr[0] += 0.1 + 0.08 * z));
          } else if (a.kind === "spinlay" && a.t < 0.5) {
            ((y = vn(
              "spinL",
              Ms(
                [
                  [0, 0.05],
                  [0.5, 1.1],
                ],
                a.t,
              ),
            )),
              a.h0 > 0 && (y = ws(y)),
              (v = "spin1"));
            let z = V(0.02, 0.16, a.t);
            ((y.P[1] -= 0.03 + 0.05 * z), (y.cr[0] += 0.1 + 0.08 * z));
          } else if (a.kind === "upunder" && a.t < 0.44)
            ((y = vn(
              "pump",
              Ms(
                [
                  [0, 0.3],
                  [0.26, 0.72],
                  [0.44, 1.05],
                ],
                a.t,
              ),
            )),
              (v = "up1"),
              (y.P[1] -= 0.03));
          else if ((a.kind === "hopstep" || a.kind === "hopj") && a.t < (a.kind === "hopj" ? 0.13 : 0.15))
            ((y = this.loco(e, n, x, p, m, !0)), (v = "hop0"));
          else if ((a.kind === "hopstep" || a.kind === "hopj") && g && a.t < 0.5) {
            ((y = vn("jump2", 0.62)), (v = "hop1"));
            let z = V(0.15, 0.24, a.t) * (1 - V(0.4, 0.5, a.t)),
              O = a.s > 0 ? 1 : -1;
            ((y.fL = [0.2, 0.085 + 0.24 * z, -0.06 - 0.22 * z * (O < 0 ? 1 : 0.2)]),
              (y.fR = [-0.2, 0.085 + 0.24 * z, -0.06 - 0.22 * z * (O > 0 ? 1 : 0.2)]),
              (y.kpL[3] = y.kpR[3] = 1 - z),
              (y.tL = y.tR = [0.7 * z]),
              (y.pr[0] += 0.1),
              (y.cr[1] -= O * 0.3 * z),
              (y.cr[0] += 0.08));
          } else y = vn(P, Ms(H, a.t));
          if ((L && !["euro1", "spin1", "up1", "hop0"].includes(v) && (y = ws(y)), a.kind === "hopstep" && a.t >= 0.44)) {
            let z = V(0.44, 0.52, a.t) * (1 - V(0.56, 0.7, a.t));
            // 두 발로 낮게 내려앉되 가슴은 세운다
            ((y.P[1] -= 0.1 * z),
              (y.pr[0] = j(y.pr[0], 0.3, z)),
              (y.cr[0] = j(y.cr[0], 0.08, z)),
              (y.fL = [j(y.fL[0], 0.25, z), y.fL[1], j(y.fL[2], 0.06, z)]),
              (y.fR = [j(y.fR[0], -0.25, z), y.fR[1], j(y.fR[2], -0.04, z)]),
              z > 0.5 && (y.c = [!0, !0]));
          }
          if (a.kind === "euro") {
            let z = V(0.36, 0.48, a.t) * (1 - V(0.54, 0.68, a.t));
            ((y.P[1] -= 0.06 * z), (y.cr[0] += 0.24 * z), (y.cr[1] -= (a.s > 0 ? 1 : -1) * 0.3 * z));
          }
          if (a.kind === "upunder") {
            let z = V(0.44, 0.6, a.t) * (1 - V(0.72, 0.86, a.t));
            ((y.P[1] -= 0.09 * z), (y.pr[0] += 0.26 * z), (y.cr[0] += 0.12 * z));
          }
          if (a.kind === "scoop") {
            let z = V(0.36, 0.56, a.t) * (1 - V(0.8, 1, a.t));
            y.pr[0] += 0.16 * z;
          }
          if (a.kind === "dclutch") {
            let z = V(0.52, 0.66, a.t) * (1 - V(0.84, 1.02, a.t));
            ((y.cr[0] += 0.24 * z), (y.pr[0] += 0.06 * z), (y.fL[1] += 0.12 * z), (y.fR[1] += 0.12 * z));
          }
          if (a.kind === "cradle") {
            let z = V(0.4, 0.54, a.t) * (1 - V(0.62, 0.74, a.t));
            ((y.cr[1] += -a.s * 0.3 * z), (y.cr[0] += 0.12 * z));
          }
          if (P === "layup" && !["euro1", "post", "spin1", "up1", "hop0", "hop1"].includes(v)) {
            let z = Ve[a.kind].jump,
              O = V(z - 0.03, z + 0.09, a.t) * (1 - V(a.rel + 0.04, a.rel + 0.3, a.t)),
              q = L ? 1 : -1,
              it = L ? "L" : "R",
              It = L ? "R" : "L",
              Ot = (Q, st) => {
                y[Q] = y[Q].map((Mt, Kt) => j(Mt, st[Kt], O));
              };
            Ot("f" + it, [q * 0.12, 0.46, 0.2]);
            let Ht =
              V(z - 0.02, z + 0.09, a.t) *
              (1 - V(a.rel - 0.02, a.rel + 0.24, a.t)) *
              (a.kind === "floater" || a.kind === "hook" ? 0.45 : 1);
            (Ot("f" + It, [-q * 0.11, j(0.05, 0.27, Ht), j(-0.16, -0.54, Ht)]),
              Ot("t" + it, [0.35]),
              Ot("t" + It, [0.95]),
              (y["kp" + it][3] *= 1 - O),
              (y["kp" + It][3] *= 1 - O));
          }
          if (P === "jumper") {
            let z = Ve[a.kind].jump,
              O = V(z - 0.3, z - 0.17, a.t) * (1 - V(z - 0.08, z + 0.07, a.t));
            ((y.pr[0] += 0.27 * O), (y.cr[0] += 0.06 * O), (y.P[1] -= 0.075 * O), (y.P[2] -= 0.07 * O));
          }
          if (P === "jumper") {
            let z = V(0, 0.15, a.t);
            ((y.pr[1] *= 0.5), (y.pr[2] *= 0.5), (y.cr[2] *= 0.6), (y.cr[0] = j(y.cr[0], 0.04, z * 0.5)));
          }
          if (a.kind === "fade" || Il[a.kind] || a.kind === "stepj" || a.kind === "spinj") {
            let z = a.rel,
              O =
                V(z - 0.28, z - 0.06, a.t) * (1 - V(z + 0.28, z + 0.48, a.t)) * (a.kind === "stepj" ? 0.45 : a.kind === "spinj" ? 0.7 : 1),
              q = V(z - 0.17, z + 0.04, a.t) * (1 - V(z + 0.22, z + 0.46, a.t)) * (a.kind === "stepj" ? 0.2 : a.kind === "spinj" ? 0.3 : 0.85);
            ((y.pr[0] -= 0.32 * O), (y.cr[0] += 0.08 * O), (y.fL[2] += 0.11 * O));
            let it = [-0.12, 0.42, 0.36];
            ((y.fR = y.fR.map((It, Ot) => j(It, it[Ot], q))), (y.tR[0] = j(y.tR[0], 0.15, q)), (y.kpR[3] = 1 - Math.max(O * (a.kind === "stepj" ? 0.4 : 1), q)));
          }
          if (P === "jumper" && !L && a.t > a.rel + 0.16) {
            let z = vn("jumper", 1.4),
              O = V(a.rel + 0.16, a.rel + 0.34, a.t);
            for (let q of ["aR", "wR", "gR", "epR", "eR"]) z[q] && y[q] && (y[q] = y[q].map((it, It) => j(it, z[q][It], O)));
            ((y.aR[1] -= 0.03 * O), (y.aR[2] += 0.03 * O));
          }
          if (a.kind === "hook") {
            let z = V(0.2, 0.44, a.t) * (1 - V(0.7, 0.95, a.t));
            ((y.pr[2] -= 0.06 * z),
              (y.cr[2] -= 0.16 * z),
              (y.aL = [j(y.aL[0], 0.16, z), j(y.aL[1], 0.02, z), j(y.aL[2], 0.36, z)]),
              (y.epL[3] = 1 - z));
          }
          if (a.kind === "reverse") {
            let z = V(0.42, 0.7, a.t) * (1 - V(0.95, 1.15, a.t));
            ((y.pr[0] -= 0.16 * z), (y.cr[0] -= 0.2 * z), (y.cr[1] += 0.3 * z * (L ? -1 : 1)));
          }
        } else if (a && a.cat === "pump")
          ((y = vn(
            "pump",
            Ms(
              [
                [0, 0.3],
                [0.28, 0.74],
                [0.62, 1.45],
              ],
              a.t,
            ),
          )),
            (v = "pump"),
            (y.P[1] -= 0.03));
        else if (a && a.cat === "dunk") {
          let P = a.ref || a;
          (this.keyAct !== P && ((this.keyAct = P), (this.keys = Gg(a))), (v = "dunk"), (_ = 0.3));
          let H = a.kind === "oop" || a.kind === "clutchd";
          if (a.done && !g && a.t > a.tc + 0.1) {
            y = this.loco(e, n, x, p, m, !1);
            let L = a.land || 0,
              z = Al[a.kind] || a.sg ? 1 : 0.35,
              O = V(0, 0.11, L) * (1 - 0.55 * V(0.16, 0.36, L)) * z;
            ((y.P[1] -= 0.1 + 0.24 * O),
              (y.P[2] -= 0.08 * O),
              (y.pr[0] += 0.22 + 0.4 * O),
              (y.cr[0] += 0.2 * O),
              (y.fL[0] += 0.07 * O),
              (y.fR[0] -= 0.07 * O),
              (y.aL = [0.34, -0.32, j(0.16, -0.06, O)]),
              (y.aR = [0.34, -0.34, j(0.16, 0.02, O)]),
              (v = "land"),
              (w = 0.12));
          } else {
            let L = H
                ? vn(
                    "jump2",
                    Ms(
                      [
                        [Math.max(0, a.tj - 0.36), 0.2],
                        [a.tj, 0.55],
                        [a.tc, 0.9],
                      ],
                      a.t,
                    ),
                  )
                : vn(
                    "layup",
                    Ms(
                      [
                        // 마지막 두 걸음을 레이업과 같은 빠르기로 밟는다. 예전에는 두 배 넘게 빨리 감아서 무릎이 튀었다
                        [Math.max(0, a.tj - 0.46), 0.9 - Math.min(0.415, a.tj - 0.045) * 1.5],
                        [a.tj - 0.045, 0.9],
                        [a.tc, 1.35],
                      ],
                      a.t,
                    ),
                  ),
              z = V(a.tj + 0.01, a.tj + 0.14, a.t);
            if (a.kind === "lefty") {
              let O = ws(L);
              Object.assign(L, O);
            }
            if (a.t < a.tj - 0.4) ((y = this.loco(e, n, x, p, m, !0)), (v = "loco"));
            else {
              ((y = $l(L, bs(dp(this.keys, a.t)), z)),
                (y.c = L.c),
                (y.pr[0] = Math.min(y.pr[0] + 0.14 * V(a.tj - 0.34, a.tj - 0.16, a.t) * (1 - z), j(0.52, 2, z))));
              // 무릎을 굽혔다가, 발이 떨어지기 전에 다리를 다 편다
              let O = V(a.tj - 0.28, a.tj - 0.15, a.t) * (1 - V(a.tj - 0.13, a.tj - 0.01, a.t));
              ((y.P[1] -= 0.06 * O), (y.pr[0] += 0.08 * O));
            }
          }
          a.sg && (this.swing(y, e, a), a.drop || (v = "swing"), (w = 0.24));
        } else if (a && (a.n === "block" || a.n === "jump")) {
          v = "jump";
          let P = a.n === "jump" ? 0.16 : 0.07;
          y = vn("jump2", a.j ? (g ? 0.56 + 0.4 * tt(0.5 - (e.vy || 0) / 8) : 0.98 + (a.land || 0) * 1.1) : j(0.22, 0.55, tt(a.t / P)));
          let H = g ? V(0.2, 0.7, e.y) : 0;
          ((y.aR = [j(y.aR[0], 0.02, H), j(y.aR[1], 0.59, H), j(y.aR[2], 0.1, H)]),
            (y.epR[3] = 1 - H),
            (y.gR = [j(0.4, 0.08, H)]),
            (y.aL = a.n === "jump" ? [j(y.aL[0], 0.06, H), j(y.aL[1], 0.57, H), j(y.aL[2], 0.14, H)] : [j(y.aL[0], 0.34, H), j(y.aL[1], -0.06, H), j(y.aL[2], 0.26, H)]),
            (y.epL[3] = 1 - H),
            (b = o),
            (w = 0.12));
        } else if (a && a.n === "fall")
          ((y = bs(dp(ew, a.t))), (y.c = [a.t < 0.36 || a.t > 1.1, a.t < 0.06 || a.t > 1.1]), a.dir < 0 && (y = ws(y)), (v = "fall"), (_ = 0));
        else if (a && a.n === "stumble") {
          let P = Math.sin(tt(T * 1.4) * cn),
            H = a.dir;
          ((y = this.loco(e, n, x, p, m, !1)),
            (y.P[1] -= 0.1 * P),
            (y.pr = [0.24 - 0.3 * P, H * 0.3 * P, H * 0.34 * P]),
            (y.cr = [0.2 * P, H * 0.2 * P, H * 0.2 * P]),
            (y.aL = [0.42, j(-0.3, 0.1, P), 0.06]),
            (y.aR = [0.42, j(-0.3, 0.02, P), 0.12]),
            (y.epL[3] = y.epR[3] = 0),
            (v = "stumble"));
        } else if (a && a.cat === "move" && c)
          (([y, v, _] = this.move(e, a, n, x, p, m)),
            (b =
              ms(a).n === "cross" && ms(a).u < 0.42 && a.n !== "sizeup"
                ? { x: e.x + a.fx * 4 - Math.sign(ms(a).h * a.h0) * a.sx * 2.4, y: 1.1, z: e.z + a.fz * 4 - Math.sign(ms(a).h * a.h0) * a.sz * 2.4 }
                : T > 0.85 || ["hesi", "jab", "sizeup", "stutter", "hesiesc"].includes(a.n)
                ? { x: 0, y: 2.6, z: 0 }
                : { x: e.x * 0.5, y: 1.3, z: e.z - 4 }),
            (w = v === "stutgo" ? 0.32 : ms(a).n === "legs" ? 0.15 : ["snatch", "stutter", "hesiesc"].includes(a.n) ? 0.22 : 0.16));
        else if (c && a && a.n === "ready")
          ((y = vn("pump", 0.3)), (y.P[1] -= 0.02), (v = "ready"), (b = { x: 0, y: lt.rimY, z: 0 }), (w = 0.22));
        else if ((c && t.phase !== "check") || (c && s === "dribble")) ((y = this.loco(e, n, x, p, m, !0)), (_ = 0.35), (b = { x: 0, y: 2.6, z: 0 }));
        else if (
          !c &&
          !t.solo &&
          o.state === "held" &&
          t.players[o.owner].tm !== e.tm &&
          t.phase === "live" &&
          er(l.x - e.x, l.z - e.z) < 5
        ) {
          y = this.loco(e, n, x, p, m, !1);
          let P = 1 - V(4.4, 5.6, x),
            H = bs({ aL: [0.38, -0.12, 0.24], aR: [0.38, -0.1, 0.26] });
          ((y.P[1] -= 0.12 * P), (y.pr[0] += 0.24 * P));
          for (let L of ["L", "R"])
            ((y["a" + L] = y["a" + L].map((z, O) => j(z, H["a" + L][O], P))),
              (y["ep" + L][3] *= 1 - P),
              (y["f" + L][0] *= 1 + 0.7 * P),
              (y["g" + L] = [0.12]));
          if (e.hu > 0) {
            let q = e.hu * e.hu * (3 - 2 * e.hu);
            ((y.P[1] += 0.05 * q), (y.pr[0] -= 0.12 * q), (y.cr[0] -= 0.05 * q));
            for (let L of ["L", "R"])
              ((y["a" + L] = y["a" + L].map((z, O) => j(z, [0.13, 0.53 + 0.02 * Math.sin(r * 7 + (L === "L" ? 0 : 2)), 0.17][O], q))),
                (y["g" + L] = [0.06]),
                (y["w" + L] = [j(y["w" + L][0], -0.15, q)]));
          }
          if (a && a.n === "slide") {
            let q = Math.sin(tt(a.t / a.T) * cn),
              sd = Math.sign(a.fx * h - a.fz * d) || 1;
            ((y.P[1] -= 0.09 * q), (y.pr[0] += 0.08 * q), (y.pr[2] -= sd * 0.1 * q), (y.fL[0] += 0.09 * q), (y.fR[0] -= 0.09 * q));
            for (let L of ["L", "R"]) y["a" + L] = y["a" + L].map((z, O) => j(z, [0.5, -0.02, 0.2][O], q));
          }
          if (a && a.n === "steal") {
            let L = this.local(e, o.x, o.y, o.z).x > 0 ? "L" : "R",
              z = Math.sin(tt(a.t / 0.34) * cn);
            y["a" + L] = [-0.04, -0.22, j(0.26, 0.56, z)];
          }
          b = l;
        } else {
          if (((y = this.loco(e, n, x, p, m, !1)), (b = o), t.phase === "check"))
            ((y = this.loco(e, n, x, p, m, c)), (b = { x: 0, y: 2.6, z: 0 }));
          else if (o.state === "air" && t.phase === "live" && er(o.x - e.x, o.z - e.z) < 2.2 && o.y > 1.5)
            ((y.P[1] -= 0.07),
              (y.pr[0] += 0.1),
              (y.cr[0] += 0.06),
              (v = "reach"));
          else if (
            o.state === "air" &&
            o.shot &&
            o.shot.by === e.i &&
            !o.shot.done &&
            !o.shot.touched &&
            ["jumper", "fade", "pullup", "stepj", "spinj", "hopj", "postfade", "shake", "hopstep"].includes(o.shot.kind) &&
            x < 3.4
          ) {
            let P = vn("jumper", 1.4);
            for (let H of ["aR", "wR", "gR", "epR", "eR"]) P[H] && (y[H] = P[H].slice());
            ((y.aR = [y.aR[0], y.aR[1] - 0.03, y.aR[2] + 0.03]), (y.cr[0] -= 0.05), (v = "hold"), (w = 0.22));
          }
          if (
            (v === "loco" &&
              x < 0.3 &&
              !c &&
              ((y.P[0] += 0.022 * Math.sin(r * 1.15)),
              (y.pr[2] += 0.022 * Math.sin(r * 1.15)),
              (y.cr[2] -= 0.03 * Math.sin(r * 1.15)),
              (y.cr[0] += 0.018 * Math.sin(r * 2.1)),
              (y.aL[2] += 0.03 * Math.sin(r * 1.15 + 1)),
              (y.aR[2] -= 0.03 * Math.sin(r * 1.15 + 1))),
            s && s.n !== void 0 && ((y = this.cele(y, s.n, s.t, x)), (v = "cele" + s.n), (b = null), (w = 0.3)),
            s === "win" && (t.phase === "dead" || t.phase === "over"))
          ) {
            let P = Math.abs(Math.sin(r * 5));
            ((y.aR = [0.16, 0.16 + P * 0.22, 0.24]), (y.gR = [1.5]), (y.wR = [0]), (y.epR[3] = 0), (y.cr[0] -= 0.1), (v = "win"));
          }
        }
        !g &&
          _ &&
          ((y.pr[2] -= tt(this.ax * 0.0135, -0.28, 0.28) * _),
          (y.pr[0] += tt(this.az * 0.01, -0.2, 0.22) * _),
          y.pr[0] > 0.62 && (y.pr[0] = 0.62 + (y.pr[0] - 0.62) * 0.4),
          (y.P[1] -= Math.min(0.05, Math.abs(this.ax) * 0.0022) * _),
          (v === "loco" || v === "land") && ((y.P[1] -= this.dip), (y.pr[0] += this.dip * 1.1)));
        let M = v + (this.bk && x > 0.25 ? "~" : "");
        if (M !== this.key) {
          if (this.prev && !this.first) {
            this.D = {};
            for (let P of Vg) this.D[P] = y[P].map((H, L) => this.prev[P][L] - H);
            ((this.D.pr[1] = Mi(this.D.pr[1])), (this.it = 0), (this.span = Math.max(w, 0.09)));
          }
          this.key = M;
        }
        if (this.D) {
          this.it += n;
          let P = tt(this.it / this.span),
            H = (1 - P) * (1 - P) * (1 + 2 * P);
          if (P >= 1) this.D = null;
          else for (let L of Vg) for (let z = 0; z < y[L].length; z++) y[L][z] += this.D[L][z] * H;
        }
        ((this.prev = { ...bs(y) }), a && ["shot", "dunk", "pump"].includes(a.cat) && (b = { x: 0, y: lt.rimY, z: 0 }));
        {
          let P = y.hr[0],
            H = y.hr[1];
          if (b) {
            let z = this.local(e, b.x, b === l ? l.y + 1.45 : (b.y ?? 1.6), b.z);
            ((P = tt(-Math.atan2(z.y - 1.6, Math.max(0.4, er(z.x, z.z))) - y.pr[0] - y.cr[0], -0.8, 0.45)),
              (H = tt(Math.atan2(z.x, Math.max(0.05, z.z)) - y.pr[1] - y.cr[1], -0.95, 0.95)));
          }
          let L = this.first ? 1 : 1 - Math.exp(-n * 12);
          ((this.hr[0] += (P - this.hr[0]) * L),
            (this.hr[1] += (H - this.hr[1]) * L),
            (y.hr = [this.hr[0], this.hr[1], -(y.pr[2] + y.cr[2]) * 0.6]));
        }
        this.plant(e, y, n, g, x);
        let A = y,
          k = { L: null, R: null },
          U = this.local(e, o.x, o.y, o.z),
          C = a && a.kind === "oop" && a.p0 && a.t < a.tk;
        if (
          (c && !C && this.hold(k, e, a, U, I),
          a && a.cat === "shot" && a.done && this.follow(k, a),
          a && a.cat === "dunk" && a.done && a.t < a.tc + a.hang)
        ) {
          let P = er(e.x, e.z) || 1,
            H = e.x / P,
            L = e.z / P,
            z = !["two", "oop", "revd", "clutchd"].includes(a.kind),
            O = a.kind === "revd" ? -1 : 1;
          for (let q of z ? [a.kind === "lefty" ? "L" : "R"] : ["L", "R"]) {
            let it = z ? 0 : q === "L" ? 0.42 : -0.42,
              It = H * Math.cos(it) - L * Math.sin(it) * -1,
              Ot = L * Math.cos(it) - H * Math.sin(it),
              Ht = this.local(e, It * lt.rimR, lt.rimY + 0.035, Ot * lt.rimR);
            k[q] = { at: Ht.add(Rt(0, 0.035, -0.075 * O)), n: Rt(0, -0.9, -0.2 * O), f: Rt(0, -0.2, O), curl: 1.35 };
          }
        }
        if (v === "reach") {
          let H = V(1.7, 3, o.y) * (1 - V(1.4, 2.2, er(U.x, U.z)));
          for (let P of ["L", "R"]) {
            let L = P === "L" ? 1 : -1;
            k[P] = {
              at: Rt(L * j(0.14, 0.12, H), j(1.2, 1.78, H) + 0.02 * L, j(0.36, 0.3, H)),
              n: Rt(-L * 0.35, j(0.1, 0.35, H), 0.95),
              f: Rt(L * 0.3, 0.95, j(0.25, 0, H)),
              curl: 0.22,
              w: 1,
              soft: 1,
            };
          }
        }
        if (C)
          for (let P of ["L", "R"]) {
            let H = V(a.tk - 0.22, a.tk, a.t);
            H > 0 &&
              (k[P] = {
                at: U.clone()
                  .add(Rt(P === "L" ? 0.14 : -0.14, 0, -0.03))
                  .lerp(Rt(P === "L" ? 0.2 : -0.2, 2, 0.3), 1 - H),
                n: Rt(P === "L" ? -1 : 1, 0, 0.2),
                f: Rt(0, 0.8, 0.5),
                w: H,
              });
          }
        for (let P of ["L", "R"]) {
          let H = this.grip[P],
            L = k[P],
            z = (O, q) => {
              if (this.first) {
                ((H.w = O), (H.v = 0));
                return;
              }
              let it = H.w - O,
                It = (H.v + q * it) * n,
                Ot = Math.exp(-q * n);
              ((H.v = (H.v - q * It) * Ot), (H.w = tt(O + (it + It) * Ot)));
            };
          if (L) {
            let O = L.f.clone().addScaledVector(L.n, -L.f.dot(L.n)).normalize(),
              q = H.w < 0.02 ? 1 : 1 - Math.exp(-n * 40);
            (H.n.lerp(L.n, q).normalize(),
              H.f.lerp(O, q).normalize(),
              H.w < 0.02 ? H.at.copy(L.at) : H.at.lerp(L.at, L.soft ? 1 - Math.exp(-n * 30) : 1),
              (H.curl += ((L.curl ?? 0.28) - H.curl) * q),
              (H.po = L.po || 0),
              z(L.w ?? 1, a && a.cat !== "move" ? 30 : 46));
          } else z(0, 20);
        }
        for (let [P, H, L] of [
          ["P", 0.035, 20],
          ["pr", 0.1, 20],
          ["cr", 0.12, 20],
          ["fL", 0.065, 24],
          ["fR", 0.065, 24],
        ])
          A[P] = this.glide(P, A[P], n, H, L);
        this.stick(e, A, n, g, u);
        ((this.rig.ease = (P, H) => H.fromArray(this.glide("h" + P, H.toArray(), n, 0.07, 34))),
          (this.rig.dt = n),
          (this.rig.fresh = this.first),
          this.rig.apply(A, this.grip),
          (this.first = !1),
          this.g.position.set(e.x, e.y, e.z),
          (this.g.rotation.y = u),
          (this.pose = A));
        let F = 1 - Math.exp(-n * 7);
        ((this.sway.x += (tt(-p * 0.012 - this.ax * 0.0022, -0.09, 0.09) - this.sway.x) * F),
          (this.sway.z += (tt(-m * 0.012 - this.az * 0.0022, -0.09, 0.09) - this.sway.z) * F),
          (this.sway.y += ((g ? tt(-(e.vy || 0) * 0.02, -0.05, 0.07) : 0) - this.sway.y) * F));
      }
      swing(t, e, n) {
        let s = n.sg,
          r = V(0.12, 0.42, s) * (n.drop ? 1 - V(0, 0.22, n.t - n.tc - n.hang) : 1);
        if (r <= 0) return;
        let o = er(e.x, e.z) || 1,
          l = this.local(e, (e.x / o) * lt.rimR, lt.rimY + 0.02, (e.z / o) * lt.rimR),
          a = 0.92 * Math.exp(-s * 0.16),
          c = -a * Math.sin((s * 2 * cn) / 1.72),
          u = Math.max(0, -c),
          h = l.y - (0.95 - 0.02) + 0.02,
          d = Math.cos(c),
          p = Math.sin(c),
          m = l.z - h * p,
          x = l.y - h * d,
          g = (f, y) => {
            t[f] = t[f].map((v, b) => j(v, y[b], r));
          };
        (g("P", [0, x, m]), g("pr", [c - 0.3 * u, 0, 0]), g("cr", [0.1 + 0.32 * u, 0, 0]));
        for (let f of ["L", "R"]) {
          let y = f === "L" ? 1 : -1,
            v = c - 1.15 * u + (y > 0 ? 0.1 : -0.06),
            b = 0.8 - 0.22 * u;
          (g("f" + f, [y * 0.13, x - b * Math.cos(v), m - b * Math.sin(v)]),
            (t["t" + f] = [j(t["t" + f][0], c > 0 ? 1.1 : 0.5, r)]),
            (t["kp" + f][3] *= 1 - r));
        }
        (g("aL", [0.34, -0.12, 0.2]), g("aR", [0.34, -0.12, 0.2]));
      }
      cele(t, e, n, s) {
        let r = Math.sin,
          o = 1 - V(0.5, 1.6, s),
          l = (a, c, u = 1) => {
            ((t["a" + a] = t["a" + a].map((h, d) => j(h, c[d], u))), (t["ep" + a][3] = 1 - u));
          };
        if (
          ((t.pr[0] = j(t.pr[0], 0.02, o)),
          (t.fL[0] = j(t.fL[0], 0.24, o)),
          (t.fR[0] = j(t.fR[0], -0.24, o)),
          (t.P[1] -= 0.03 * o),
          e === 0)
        ) {
          let a = V(0.7, 1, n),
            c = r(n * 34) * 0.01 * a;
          (l("L", [0.36, -0.34 + c, 0.2], a),
            l("R", [0.36, -0.34 - c, 0.2], a),
            (t.gL = t.gR = [1.6 * a]),
            (t.wL = t.wR = [0.5 * a]),
            (t.cr[0] -= 0.2 * a),
            (t.pr[0] += 0.1 * a),
            (t.P[1] -= 0.05 * a),
            (t.hr[0] = -0.3 * a));
        }
        if (e === 1) {
          let a = V(0.6, 0.85, n),
            c = Math.abs(r(n * 7.5));
          (l("R", [-0.12, -0.2, j(0.16, 0.34, c)], a),
            (t.gR = [1.6]),
            (t.wR = [0]),
            l("L", [0.26, -0.44, 0.1], a),
            (t.gL = [1.2]),
            (t.cr[1] += 0.1 * a),
            (t.cr[0] -= 0.06 * a));
        }
        if (e === 2) {
          let a = V(0.6, 0.95, n);
          (l("R", [0.1, 0.54, 0.14 + r(n * 5) * 0.02], a),
            (t.gR = [0.9]),
            (t.wR = [0]),
            (t.cr[2] += 0.06 * a),
            (t.cr[0] -= 0.1 * a),
            (t.hr[0] = -0.35 * a),
            l("L", [0.2, -0.5, 0.1], a));
        }
        if (e === 3) {
          let a = V(0.6, 0.85, n),
            c = r(n * 9);
          (l("R", [-0.26, 0.02 + c * 0.05, 0.16], a),
            (t.gR = [0.3]),
            (t.wR = [0]),
            l("L", [0.22, -0.48, 0.1], a),
            (t.cr[1] -= 0.14 * a),
            (t.cr[2] -= 0.05 * a),
            (t.hr[1] = 0.4 * a));
        }
        return t;
      }
      move(t, e, n, s, r, o) {
        let l = ms(e),
          a = l.u,
          c = l.h,
          u = l.n,
          h = e.t / e.T,
          d = e.n + l.i,
          p = (M = c) => this.loco({ ...t, hand: M }, 0, 0, 0, 0, !0),
          m = Math.sin(tt(a * 1.1) * cn),
          x = (M, A, k) => V(M, A, a) * (1 - V(A, k, a)),
          g = c > 0 ? "R" : "L",
          f,
          y = (M = 1) => {
            ((f["a" + g] = [j(f["a" + g][0], 0.32, M), j(f["a" + g][1], -0.16, M), j(f["a" + g][2], 0.26, M)]),
              (f["ep" + g][3] = 1 - M),
              (f["e" + g] = [0.95]),
              (f["g" + g] = [0.2]),
              (f["w" + g] = [-0.2]));
          },
          v = (M, A, k = 0) => {
            ((f["a" + M] = [j(f["a" + M][0], 0.44, A), j(f["a" + M][1], -0.22 + k, A), j(f["a" + M][2], -0.25, A)]),
              (f["ep" + M][3] *= 1 - A),
              (f["e" + M] = [j(f["e" + M][0], 0.5, A)]),
              (f["g" + M] = [0.18]),
              (f["w" + M] = [j(f["w" + M][0], -0.35, A)]));
          };
        this.rx = u === "inout" || u === "behind" || u === "shamgod";
        if (this.rimKind(e, l)) return [this.rimPose(this.rimClip(t, e, l, n, s, r, o)), "loco", 0.3];
        if (u === "spin")
          return (
            (f = vn(
              "spinL",
              Ms(
                [
                  [0, 0.05],
                  [e.T, 1.15],
                ],
                e.t,
              ),
            )),
            c > 0 && (f = ws(f)),
            (f.P[1] -= 0.02),
            (f.cr[0] += 0.08),
            (this.ph = c < 0 ? 0.55 : 0.05),
            [f, "spin", 0.4]
          );
        let b = c < 0 ? "L" : "R",
          _ = c < 0 ? "R" : "L",
          w = (M) => [M === "L", M === "R"];
        if (e.n === "halfspin") {
          let M = V(0, 0.46, a) * (1 - V(0.5, 0.94, a));
          return ((f = vn("spinL", 0.05 + 0.52 * M)), c > 0 && (f = ws(f)), (f.P[1] -= 0.04), (f.cr[0] += 0.12), [f, d, 0.35]);
        }
        if (e.n === "jab") {
          let M = V(0.08, 0.24, a),
            A = V(0.5, 0.72, a),
            k = M * (1 - A);
          return (
            (f = p()),
            (f.pr[0] += 0.14 * k),
            (f.P[1] -= 0.07 * k),
            (f.P[2] += 0.08 * k),
            (f["f" + _][2] += 0.46 * k),
            (f["f" + _][0] *= 1 + 0.35 * k),
            (f["f" + _][1] += 0.07 * Math.sin(tt((a - 0.08) / 0.16) * cn) + 0.06 * Math.sin(tt((a - 0.5) / 0.22) * cn)),
            (f.cr[1] += c * 0.22 * k),
            (f.c = a < 0.08 || (a > 0.24 && a < 0.5) || a > 0.72 ? [!0, !0] : w(b)),
            [f, d, 0.5]
          );
        }
        if (e.n === "stutter" && a < 0.62) {
          let M = a * e.T * 5.2,
            A = Math.sin(M * 2 * cn);
          return (
            (f = p()),
            (f.P[1] += 0.03 + 0.02 * Math.abs(A)),
            (f.pr[0] -= 0.06),
            (f.fL[1] += 0.13 * Math.max(0, A)),
            (f.fR[1] += 0.13 * Math.max(0, -A)),
            (f.fL[2] += 0.06 * A),
            (f.fR[2] -= 0.06 * A),
            (f.tL = [0.4 * Math.max(0, A)]),
            (f.tR = [0.4 * Math.max(0, -A)]),
            (f.c = [A <= 0.05, A >= -0.05]),
            y(1),
            [f, d, 0.5]
          );
        }
        if (e.n === "stutter" || (e.n === "hesiesc" && a > 0.52)) {
          f = this.loco(t, n, s, r, o, !0);
          let M = 1 - V(0.7, 1, a) * 0.5;
          return ((f.pr[0] += 0.08 * M), (f.P[1] -= 0.04 * M), [f, "stutgo", 0.8]);
        }
        if (u === "legs" && (e.n !== "snatch" || a < 0.74)) {
          let M = V(-0.06, 0.16, a) * (1 - V(0.8, 1, a));
          return (
            (f = p()),
            (f.fL[0] = j(f.fL[0], 0.15, M)),
            (f.fR[0] = j(f.fR[0], -0.15, M)),
            (f["f" + b][2] = j(0.12, 0.5, M)),
            (f["f" + _][2] = j(-0.12, -0.46, M)),
            (f.yL = [j(f.yL[0], b === "L" ? 0.1 : 0.35, M)]),
            (f.yR = [j(f.yR[0], b === "R" ? -0.1 : -0.35, M)]),
            (f["t" + _] = [0.55 * M]),
            a < 0.24 && (f["f" + b][1] += 0.08 * Math.sin((a / 0.24) * cn)),
            (f.P[1] = j(f.P[1], 0.745, M)),
            (f.pr = [j(0.3, 0.4, M), c * -0.12 * M, 0]),
            (f.cr = [0.18, c * 0.16 * Math.cos(cn * a), -c * 0.07 * Math.cos(cn * a)]),
            (f.c = a < 0.22 ? w(_) : a < 0.82 ? [!0, !0] : w(b)),
            y(0.9),
            [f, d, 0.35]
          );
        }
        if (u === "cross" && e.n !== "stepcross") return this.cross(t, e, l, n, s, r, o, d);
        if (u === "hesi") {
          f = this.loco(t, n, s, r, o, !0);
          let M = V(0, 0.1, a) * (1 - V(0.16, 0.36, a)),
            A = 0.1 * V(0, 0.14, a) * (1 - V(0.62, 0.9, a));
          ((f.P[1] += 0.085 * m - 0.11 * M),
            (f.pr[0] -= 0.22 * m - 0.1 * M),
            (f.pr[2] -= c * 0.13 * M),
            (f.cr[0] -= 0.06 * m),
            (f.fL[0] += A),
            (f.fR[0] -= A),
            (f.P[1] -= 0.09 * V(0.72, 1, a)),
            (f.pr[0] += 0.22 * V(0.72, 1, a)));
          let k = c > 0 ? "R" : "L",
            U = V(0, 0.16, a) * (1 - V(0.72, 1, a));
          return (
            (f["a" + k] = [0.17, -0.33 + 0.05 * m, 0.27].map((C, F) => j(f["a" + k][F], C, U))),
            (f["e" + k] = [j(f["e" + k][0], 0.5, U)]),
            [f, "hesi", 0.6]
          );
        }
        if (u === "step" || e.n === "snatch" || e.n === "stepcross") {
          f = e.n === "step" || e.n === "sidestep" ? p(c) : $l(p(c), p(-c), V(0.25, 0.75, a));
          let M = V(0.22, 0.5, a) * (1 - V(0.6, 0.86, a)),
            A = 1 - V(0.22, 0.4, a),
            k = Math.sin(tt((a - 0.28) / 0.48) * cn);
          ((f.pr[0] += 0.06 * A - 0.3 * V(0.3, 0.6, a) * (1 - 0.6 * V(0.75, 1, a))),
            (f.P[1] += 0.05 * M - 0.09 * A - 0.06 * V(0.62, 0.82, a) * (1 - 0.5 * V(0.9, 1, a))));
          let U = 0.11 * A + 0.13 * V(0.5, 0.74, a);
          ((f.fL[0] += U), (f.fR[0] -= U), (f.pr[2] -= c * 0.1 * A));
          let C = c < 0 ? "L" : "R",
            F = c < 0 ? "R" : "L";
          if (
            ((f["f" + C][2] += 0.22 * A + 0.12 * M),
            (f["f" + C][1] += 0.1 * k),
            (f["f" + F][1] += 0.07 * k),
            (f["t" + C] = [0.35 * k]),
            (f["t" + F] = [0.5 * k]),
            (f.c = a > 0.28 && a < 0.74 ? [!1, !1] : [!0, !0]),
            e.n === "sidestep" || e.n === "stepcross")
          ) {
            let P = Math.sign(r) || 1,
              H = Math.sin(tt((a - 0.2) / 0.6) * cn);
            ((f.pr[2] += P * 0.16 * H), (f["f" + (P > 0 ? "L" : "R")][0] += P * 0.16 * H));
          }
          return (y(1 - V(0.6, 0.9, a)), [f, d + "b", 0.5]);
        }
        let R = u === "inout" ? c : -c;
        ((f = vn("feintR", Ms(pp[u], a * pp[u][pp[u].length - 1][0]))),
          R < 0 && (f = ws(f)),
          (this.ph = R > 0 ? 0.2 : 0.7),
          (f.P[1] -= 0.045),
          (f.pr[0] += 0.06),
          (f.cr[2] += -c * 0.06 * (1 - a) + c * 0.06 * a));
        let I = c < 0 ? "L" : "R",
          T = c < 0 ? "R" : "L";
        if (e.n === "mcross" || e.n === "mbehind") {
          let M = x(0.05, 0.5, 1);
          ((f.P[1] -= 0.05 * M), (f.pr[0] += 0.16 * M), (f.pr[2] += c * 0.1 * M));
        }
        if ((u === "behind" && ((f.pr[0] -= 0.06 * m), (f.cr[1] += c * 0.3 * Math.cos(cn * a)), (f.cr[0] -= 0.05 * m)), u === "shamgod")) {
          let M = x(0.05, 0.42, 0.85);
          ((f["f" + T][2] += 0.34 * M),
            (f["f" + T][0] *= 1 + 0.25 * M),
            (f.P[1] -= 0.06 * M),
            (f.pr[0] += 0.16 * M),
            (f.cr[1] += -c * 0.28 * M),
            (f.c = a < 0.22 ? [T === "R", T === "L"] : a < 0.72 ? [!0, !0] : f.c),
            a < 0.22 && (f["f" + T][1] += 0.07 * Math.sin((a / 0.22) * cn)));
        }
        {
          let M = ["mcross", "mbehind", "shamgod", "iocross"].includes(e.n) ? 1 : 0.75,
            A = V(0.46, 0.74, a) * (1 - 0.5 * V(0.92, 1, a)) * M,
            k = c < 0 ? "R" : "L",
            U = u !== "inout";
          (y((u === "behind" ? 0.55 : 0.85) * (U ? 1 - V(0.4, 0.6, a) : 1 - A)),
            v(U ? k : g, A, M === 1 ? 0.1 : 0),
            (f.fL[0] += 0.04),
            (f.fR[0] -= 0.04),
            (f.P[1] -= 0.015));
        }
        return [f, d, 0.45];
      }
      // 크로스오버. 공이 왼손에 있을 때의 자세 표를 쓰고, 오른손이면 뒤집는다
      cross(t, e, l, n, s, r, o, d) {
        let a = l.u,
          c = l.h,
          go = l.last && e.n !== "sizeup",
          big = e.n === "sizeup" ? 1 : 0,
          run = e.n === "mcross" || e.n === "iocross" ? 1 : 0,
          f = dp(go ? XGO : XIN, a),
          sin = (A, B) => Math.sin(tt((a - A) / (B - A)) * cn);
        // 발이 떠 있는 동안의 높이
        f.fL[1] += 0.055 * sin(0, 0.22);
        go ? (f.fR[1] += 0.075 * sin(0.46, 0.68)) : (f.fR[1] += 0.045 * sin(0.56, 0.84));
        f.c = go
          ? [a > 0.19 && a < 0.64, a < 0.47 || (a > 0.68 && a < 0.96)]
          : [a > 0.19, a < 0.56 || a > 0.84];
        if (run) {
          let M = V(0.02, 0.26, a) * (1 - V(0.7, 1, a));
          ((f.P[1] -= 0.025 * M), (f.pr[0] += 0.08 * M), (f.fL[2] += 0.16 * M), (f.P[2] += 0.05 * M));
        }
        if (big) {
          let M = Math.cos(cn * a);
          ((f.P[0] += 0.05 * M), (f.pr[2] -= 0.05 * M), (f.cr[1] += 0.12 * M), (f.cr[2] -= 0.05 * M));
        }
        c < 0 && (f = ws(f));
        if (go) {
          // 뒷발이 넘어오는 첫 걸음부터는 달리기 동작의 같은 박자로 이어진다
          if (a < 0.64) this.ph = c > 0 ? 0.5 : 0;
          else {
            let g = this.loco({ ...t, hand: -c }, n, s, r, o, !0),
              M = V(0.72, 1, a),
              q = f.c;
            ((f = $l(f, g, M)), (f.c = M < 0.5 ? q : g.c || q));
          }
        }
        return [f, d, go ? 0.55 : 0.35];
      }
      // 마지막으로 발을 바닥에 붙인다. 자세를 부드럽게 잇는 계산과 몸을 돌리는 계산이 디딘 발을 밀지 못하게,
      // 화면에 실제로 보이는 발끝 자리를 기억했다가 발을 뗄 때까지 그대로 둔다
      stick(t, e, n, s, yaw) {
        let l = Math.cos(yaw),
          a = Math.sin(yaw);
        for (let d of ["L", "R"]) {
          let m = this.lk[d],
            g = e["f" + d],
            f = yaw + e.pr[1] + e["y" + d][0],
            y = 0.19 * _s * Math.cos(tt(e["t" + d][0] + 0.28, -0.5, 1.4)),
            v = t.x + (g[0] * l + g[2] * a) * _s + Math.sin(f) * y,
            b = t.z + (-g[0] * a + g[2] * l) * _s + Math.cos(f) * y,
            o = (m.k ||= [0, 0]);
          if (this.first) ((m.w = null), (o[0] = o[1] = 0));
          else if (m.on && m.st < 0 && !s) {
            if (m.w) {
              ((o[0] = m.w[0] - v), (o[1] = m.w[1] - b));
              let w = er(o[0], o[1]);
              // 너무 멀어지면 다리가 늘어나지 않게 따라간다
              w > 0.26 && ((o[0] *= 0.26 / w), (o[1] *= 0.26 / w), (m.w = [v + o[0], b + o[1]]));
            } else m.w = [v + o[0], b + o[1]];
          } else {
            let w = Math.exp(-n * (s ? 22 : 16));
            ((m.w = null), (o[0] *= w), (o[1] *= w));
          }
          ((g[0] += (o[0] * l - o[1] * a) / _s), (g[2] += (o[0] * a + o[1] * l) / _s));
        }
      }
      plant(t, e, n, s, r) {
        let o = t.yaw + t.spin,
          l = Math.cos(o),
          a = Math.sin(o),
          c = r < 0.5,
          // 슛을 뜨기 직전에는 발을 재빨리 몸 밑으로 모은다. 안 그러면 뒤로 물러난 슛에서 앞발이 멀리 남는다
          gather = !!(t.act && t.act.cat === "shot" && t.act.t < Ve[t.act.kind].jump && !["layup", "euro", "floater"].includes(t.act.kind)),
          u = gather ? 0.1 : c ? 0.15 : tt(0.12 + 0.1 * r, 0.18, 0.5),
          h = 0;
        for (let d of ["L", "R"]) {
          let p = d === "L" ? 0 : 1,
            m = this.lk[d],
            x = this.lk[d === "L" ? "R" : "L"],
            g = e["f" + d],
            f = o + e.pr[1] + e["y" + d][0],
            y = 0.19 * _s * Math.cos(tt(e["t" + d][0] + 0.28, -0.5, 1.4)),
            v = t.x + (g[0] * l + g[2] * a) * _s + Math.sin(f) * y,
            b = t.z + (-g[0] * a + g[2] * l) * _s + Math.cos(f) * y,
            _ = !s && !!(e.c && e.c[p]);
          if (((this.first || (m.q && er(v - m.q[0], b - m.q[1]) > 0.8)) && ((m.ox = m.oz = 0), (m.st = -1), (m.q = null)), m.st >= 0)) {
            m.st += n / (t.act && t.act.cat === "move" && ms(t.act).n === "legs" ? 0.085 : gather ? 0.11 : Math.abs(t.spin) > 0.1 ? 0.12 : 0.19);
            let w = tt(m.st),
              R = 1 - w * w * (3 - 2 * w);
            ((m.ox = m.a[0] * R),
              (m.oz = m.a[1] * R),
              (m.lift = Math.sin(cn * w) * Math.min(0.09, 0.03 + er(...m.a) * 0.22)),
              (w >= 1 || s) && ((m.st = -1), (m.lift = 0)));
          } else if (_ && m.on && m.q) {
            ((m.ox -= v - m.q[0]), (m.oz -= b - m.q[1]));
            let w = er(m.ox, m.oz);
            w > u && (x.st < 0 || w > u * 2) && ((m.st = 0), (m.a = [m.ox, m.oz]));
          } else if (!_) {
            let w = Math.exp(-n * (s ? 20 : 15));
            ((m.ox *= w), (m.oz *= w));
          }
          // 앞으로 내딛는 발이 바닥을 쓸지 않게 살짝 더 든다
          m.sw = _ || s ? 0 : (m.sw || 0) + n / 0.34;
          m.sw > 0 && m.st < 0 && (g[1] += 0.034 * Math.sin(cn * Math.min(1, m.sw)));
          if (
            (_ && !m.on && m.st < 0 && r > 3 && Math.abs(this.ax) + Math.abs(this.az) > 17 && this.onSqueak && this.onSqueak(),
            (m.on = _),
            (m.q = [v, b]),
            (g[0] += (m.ox * l - m.oz * a) / _s),
            (g[2] += (m.ox * a + m.oz * l) / _s),
            (g[1] = Math.max(g[1] + m.lift, s ? -9 : 0.075)),
            (e["t" + d][0] += m.lift * 3),
            _ && !s)
          ) {
            let w = (d === "L" ? 0.092 : -0.092) * Math.cos(e.pr[1]) + e.P[0],
              R = -(d === "L" ? 0.092 : -0.092) * Math.sin(e.pr[1]) + e.P[2],
              I = (g[0] - w) ** 2 + (g[2] - R) ** 2,
              T = Math.sqrt(Math.max(0.16, 0.838 * 0.838 - I)) + g[1] + 0.03;
            h = Math.max(h, Math.min(0.11, e.P[1] - T));
          }
        }
        ((this.drop += (h - this.drop) * (this.first ? 1 : 1 - Math.exp(-n * 13))), (e.P[1] -= this.drop));
      }
      follow(t, e) {
        let n = e.t - e.rel0,
          s = V(0, 0.1, n),
          r = (o, l) => Rt(j(o[0], l[0], s), j(o[1], l[1], s), j(o[2], l[2], s));
        if (Ve[e.kind].meter) {
          let o = 1 - V(0.6, 0.84, n);
          o > 0 &&
            (t.R = {
              at: Rt(-0.1, 1.99 - 0.02 * s, 0.3),
              n: r([0.05, 0.5, 0.85], [0.06, -0.86, 0.5]),
              f: r([0, 0.9, -0.1], [0.02, -0.42, 0.9]),
              curl: 0.3,
              w: o,
              soft: 1,
            });
          let l = 1 - V(0.36, 0.62, n);
          l > 0 &&
            (t.L = {
              // 받치던 손은 얼굴 앞이 아니라 옆으로 비켜 내려온다
              at: Rt(0.14 + 0.03 * s + 0.2 * V(0.24, 0.56, n), 1.8 - 0.05 * s - 0.5 * V(0.26, 0.6, n), 0.32 + 0.06 * V(0.24, 0.5, n)),
              n: Rt(-1, 0.05, 0.15),
              f: Rt(0, 0.95, 0.32),
              curl: 0.12,
              w: l,
              soft: 1,
            });
        } else if (e.kind === "floater") {
          let o = 1 - V(0.28, 0.5, n);
          o > 0 &&
            (t.R = { at: Rt(-0.13, 1.94, 0.28), n: r([0, 0.75, 0.65], [0, 0.1, 1]), f: Rt(0, 0.95, 0.2), curl: 0.15, w: o, soft: 1 });
        } else if (e.kind === "hook") {
          let o = 1 - V(0.28, 0.5, n);
          o > 0 &&
            (t.R = {
              at: Rt(0, 1.98, 0.06),
              n: r([0.35, 0.85, 0.1], [0.75, -0.55, 0.1]),
              f: r([-0.6, 0.5, 0.4], [0.6, 0.3, 0.5]),
              curl: 0.35,
              w: o,
              soft: 1,
            });
        } else {
          let o = e.s > 0 ? 1 : -1,
            l = 1 - V(0.18, 0.4, n),
            a = e.kind === "reverse",
            c = e.kind === "scoop";
          l > 0 &&
            (t[o > 0 ? "L" : "R"] = {
              at: Rt(o * 0.17, c ? 1.8 : 1.95, a ? -0.05 : c ? 0.52 : 0.32),
              n: Rt(0, 0.9, a ? -0.3 : -0.1),
              f: a ? Rt(o * 0.3, 0.3, -0.9) : Rt(0, 0.3, 0.95),
              curl: 0.2,
              w: l,
              soft: 1,
            });
        }
      }
      hold(t, e, n, s, r) {
        let o = (lt.ballR + 0.014) / _s,
          l = (x, g, f, y = {}) => {
            let v = g.normalize(),
              b = f.addScaledVector(v, -f.dot(v)).normalize();
            t[x] = { at: (y.b || s).clone().addScaledVector(v, -o).addScaledVector(b, -0.078), n: v, f: b, ...y };
          },
          a = (x) => (x > 0 ? "L" : "R"),
          c = (x) => Rt(s.x, Math.max(s.y, x), s.z),
          u = (x, g = 1, f = Rt(-x * 0.12, -1, 0.05)) => l(a(x), f, Rt(-x * 0.15, -0.15, 1), { w: g, b: c(0.66), curl: 0.22 });
        if (!n || (n.n === "catch" && n.t > 0.12)) return this.rimHold(t, s);
        if (n.cat === "move" && !["jab", "halfspin"].includes(n.n) && !["behind", "shamgod"].includes(ms(n).n)) return this.rimHold(t, s);
        if (n.cat === "move") {
          let x = ms(n),
            g = x.u,
            f = x.h;
          if (n.n === "jab") {
            let _ = V(0, 0.12, g) * (1 - V(0.86, 1, g));
            (l(a(f), Rt(-f, -0.35, -0.05), Rt(0, 0.1, 1)), _ > 0.02 && l(a(-f), Rt(f, -0.15, -0.1), Rt(0, 0.25, 1), { w: _ }));
            return;
          }
          if (n.n === "halfspin") return l(a(f), Rt(-f * 0.55, -0.6, -0.3), Rt(-f * 0.3, 0.1, 0.9));
          if (x.n === "hesi" || x.n === "step" || x.n === "stutter") return u(f);
          if (x.n === "inout") return u(f, 1, Rt(f * (g < 0.35 ? -0.6 : 0.5), -0.8, 0));
          if (x.n === "legs") {
            let _ = 1 - V(0.18, 0.36, g),
              w = V(0.64, 0.84, g);
            (_ > 0.02 && u(f, _, Rt(-f * 0.55, -0.8, -0.25)), w > 0.02 && u(-f, w, Rt(f * 0.45, -0.9, 0)));
            return;
          }
          if (n.n === "spin") {
            let _ = V(0.55, 0.8, g);
            (_ < 1 && l(a(f), Rt(f * -0.35, -0.25, -0.9), Rt(-f, 0, 0), { w: 1 - _ }),
              _ > 0 && l(a(-f), Rt(f * 0.5, -0.6, -0.4), Rt(f * 0.4, 0, 0.8), { w: _ }));
            return;
          }
          if (x.n === "cross" && n.n !== "sizeup") {
            // 보내는 손은 공 바깥 옆면을 감싸 채고, 받는 손은 낮은 데서 옆면으로 받아 위로 덮는다
            let v = 1 - V(0.36, 0.47, g),
              b = V(0.54, 0.69, g),
              k = V(0.04, 0.28, g),
              q = V(0.68, 0.95, g);
            (v > 0.02 && l(a(f), Rt(-f * j(0.35, 0.95, k), j(-0.9, -0.42, k), 0), Rt(-f * 0.1, j(-0.15, -0.45, k), 1), { w: v, b: c(0.4), curl: 0.26 }),
              b > 0.02 && l(a(-f), Rt(f * j(0.9, 0.2, q), j(-0.42, -0.95, q), -0.05), Rt(f * 0.15, j(-0.4, -0.12, q), 1), { w: b, b: c(0.4), curl: 0.24 }));
            return;
          }
          let y = x.n === "behind",
            v = 1 - (y ? V(0.36, 0.56, g) : V(0.28, 0.52, g)),
            b = y ? V(0.7, 0.9, g) : V(0.48, 0.74, g);
          (v > 0.02 && u(f, v, y ? Rt(-f * 0.5, -0.45, g > 0.2 ? 0.55 : 0) : Rt(-f * 0.65, -0.75, 0)),
            b > 0.02 && u(-f, b, Rt(f * 0.45, -0.9, 0)));
          return;
        }
        let h = n.t,
          d = (x = 1, g = 0, f = 0) => {
            (l("L", Rt(-1, -0.1 * g, f), Rt(0, 0.25 + g, 0.9 - g * 0.5), { w: x }),
              l("R", Rt(1, -0.1 * g, f), Rt(0, 0.25 + g, 0.9 - g * 0.5), { w: x }));
          },
          p = (x, g, f) => Rt(j(x[0], g[0], f), j(x[1], g[1], f), j(x[2], g[2], f)),
          m = n.rel;
        switch (n.kind || n.n) {
          case "jumper":
          case "fade":
          case "pullup":
          case "stepj":
          case "spinj":
          case "hopj":
          case "postfade":
          case "shake": {
            let x = V(m - 0.38, m - 0.14, h);
            (l("R", p([1, 0, 0.1], [0.05, 0.55, 0.85], x), p([0, 0.3, 0.95], [0, 0.85, -0.45], x)),
              l("L", Rt(-1, 0, 0.1), p([0, 0.3, 0.95], [0, 0.95, 0.2], x), { w: 1 - V(m - 0.1, m - 0.01, h) }));
            return;
          }
          case "pump":
            return d(1, V(0.05, 0.2, h) * (1 - V(0.25, 0.4, h)));
          case "floater":
          case "hook": {
            let x = V(0.1, 0.3, h),
              g = n.kind === "hook";
            (l(
              "R",
              p([1, 0, 0.1], g ? [0.35, 0.85, 0.1] : [0, 0.75, 0.65], x),
              p([0, 0.3, 0.95], g ? [-0.6, 0.5, 0.4] : [0, 0.6, -0.75], x),
            ),
              l("L", Rt(-1, 0, 0), Rt(0, 0.4, 0.9), { w: 1 - V(0.1, 0.26, h) }));
            return;
          }
          case "dclutch": {
            let x = n.s > 0 ? 1 : -1,
              g = V(0.42, 0.54, h) * (1 - V(0.6, 0.7, h)),
              f = V(0.74, 0.84, h);
            (l(a(-x), p([x, 0, 0.1], [0, 0.9, 0.2], g), Rt(0, 0.3, 0.9), { w: 1 - V(0.72, 0.82, h) }),
              l(a(x), p([-x, 0, 0.1], [0, 0.95, 0.25], f), Rt(0, 0.3, 0.95), { w: 1 - g }));
            return;
          }
          case "scoop": {
            let x = n.s > 0 ? 1 : -1,
              g = V(0.34, 0.5, h);
            (l(a(x), p([-x, 0, 0.1], [0, 1, 0.05], g), p([0, 0.3, 0.95], [0, 0.1, 1], g)),
              l(a(-x), Rt(x, 0, 0.1), Rt(0, 0.4, 0.9), { w: 1 - V(0.32, 0.44, h) }));
            return;
          }
          case "layup":
          case "euro":
          case "reverse":
          case "spinlay":
          case "hopstep":
          case "cradle":
          case "upunder": {
            let x = V(m - 0.3, m - 0.12, h),
              g = n.s > 0 ? 1 : -1;
            (l(
              a(g),
              p([-g, 0, 0.1], [0, 0.95, n.kind === "reverse" ? -0.3 : 0.25], x),
              p([0, 0.3, 0.95], n.kind === "reverse" ? [g * 0.3, 0.2, -0.9] : [0, 0.25, 0.95], x),
            ),
              l(a(-g), Rt(g, 0, 0.1), Rt(0, 0.4, 0.9), { w: 1 - V(m - 0.26, m - 0.14, h) }));
            return;
          }
          case "revd": {
            let x = V(n.tj + 0.1, n.tc - 0.06, h);
            (l("L", p([-1, 0, 0.1], [-0.75, -0.2, -0.6], x), p([0, 0.5, 0.8], [-0.1, 0.9, -0.4], x)),
              l("R", p([1, 0, 0.1], [0.75, -0.2, -0.6], x), p([0, 0.5, 0.8], [0.1, 0.9, -0.4], x)));
            return;
          }
          case "between": {
            let x = n.tc - n.tj,
              g = (h - n.tj) / x,
              f = V(0.4, 0.54, g),
              y = V(n.tc - 0.13, n.tc - 0.02, h),
              v = V(0.62, 0.84, g);
            f < 0.98 &&
              l("L", p([-1, 0, 0.1], [-0.5, -0.5, -0.6], V(0.1, 0.36, g)), p([0, 0.4, 0.9], [-0.3, -0.7, 0.4], V(0.1, 0.36, g)), {
                w: 1 - f,
              });
            let b = g < 0.16 ? 1 - V(-0.1, 0.14, g) : f;
            b > 0.02 && l("R", p([1, 0.2, 0.1], [0.25, 0.45 - y, 0.85], v), p([0, 0.1, 0.9], [0, 0.85, 0.35 * y - 0.2], v), { w: b });
            return;
          }
          case "lefty": {
            let x = V(n.tj, n.tj + 0.16, h),
              g = V(n.tc - 0.13, n.tc - 0.02, h),
              f = 1 - x;
            (l("L", p([-1, 0, 0.1], [-0.25, 0.45 - 1 * g, 0.85], x), p([0, 0.4, 0.9], [0, 0.85, 0.35 * g - 0.2], x)),
              f > 0.02 && l("R", Rt(1, 0, 0.1), Rt(0, 0.4, 0.9), { w: f }));
            return;
          }
          case "two":
          case "oop":
          case "clutchd": {
            let x = V(n.tc - 0.22, n.tc - 0.03, h),
              g = (f) => p([-f, 0, 0.1], [-f * 0.75, -0.42, 0.5], x);
            (l("L", g(1), p([0, 0.5, 0.8], [-0.1, 0.8, 0.55], x)), l("R", g(-1), p([0, 0.5, 0.8], [0.1, 0.8, 0.55], x)));
            return;
          }
          case "one":
          case "tomahawk":
          case "windmill":
          case "spin360":
          case "cradled": {
            let x = V(n.tj, n.tj + 0.16, h),
              g = V(n.tc - 0.15, n.tc - 0.02, h),
              f = j(1, 0, x);
            (l("R", p([1, 0, 0.1], [0.25, 0.45 - 1 * g, 0.85], x), p([0, 0.4, 0.9], [0, 0.85, 0.35 * g - 0.2], x)),
              f > 0.02 && l("L", Rt(-1, 0, 0.1), Rt(0, 0.4, 0.9), { w: f }));
            return;
          }
          default:
            return d(1, s.y > 1.3 ? 0.8 : 0);
        }
      }
    };
