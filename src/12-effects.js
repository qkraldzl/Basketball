  var Ss = 700,
    Qi = (i) => new bt(i),
    Tu = class {
      constructor(t) {
        this.scene = t;
        let e = (this.g = new pe());
        ((this.p = new Float32Array(Ss * 3)),
          (this.c = new Float32Array(Ss * 4)),
          (this.s = new Float32Array(Ss)),
          (this.v = new Float32Array(Ss * 3)),
          (this.l = new Float32Array(Ss)),
          (this.L = new Float32Array(Ss).fill(1)),
          (this.k = new Float32Array(Ss)),
          (this.gr = new Float32Array(Ss)),
          (this.at = 0),
          e.setAttribute("position", new se(this.p, 3)),
          e.setAttribute("aC", new se(this.c, 4)),
          e.setAttribute("aS", new se(this.s, 1)),
          (e.boundingSphere = new Kn(new D(), 1e4)),
          (this.m = new sn({
            transparent: !0,
            depthWrite: !1,
            blending: wn,
            uniforms: { uH: { value: 900 } },
            vertexShader:
              "attribute vec4 aC; attribute float aS; varying vec4 vC; uniform float uH; void main(){ vC=aC; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(220.,aS*projectionMatrix[1][1]*uH/max(.2,-q.z)); }",
            fragmentShader:
              "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,0.,d); gl_FragColor=vec4(vC.rgb*vC.a*a*a,1.); }",
          })),
          (this.pts = new Ci(e, this.m)),
          (this.pts.frustumCulled = !1),
          (this.pts.renderOrder = 6),
          t.add(this.pts));
        let n = (s, r, o) => {
          let l = new yt(new Vs(s, r, 56), new ve({ color: o, transparent: !0, depthWrite: !1, blending: wn }));
          return ((l.rotation.x = -Math.PI / 2), (l.position.y = 0.018), (l.visible = !1), t.add(l), l);
        };
        ((this.ring = n(0.62, 0.7, Qi("#ffd23f").multiplyScalar(3))),
          (this.ring2 = n(0.5, 0.53, Qi("#ffd23f").multiplyScalar(2))),
          (this.arrow = new yt(new ol(0.16, 0.3, 4), new ve({ color: Qi("#ffd23f").multiplyScalar(2.4) }))),
          (this.arrow.rotation.x = Math.PI),
          (this.arrow.visible = !1),
          t.add(this.arrow),
          (this.geo = new yn(lt.ballR, 32, 20)),
          (this.mat = mo()),
          (this.gold = this.goldMat()),
          (this.pool = Array.from({ length: 9 }, () => {
            let s = new yt(this.geo, this.mat);
            return ((s.castShadow = !0), (s.visible = !1), t.add(s), s);
          })),
          (this.racks = null),
          (this.last = null));
      }
      goldMat() {
        let t = mo();
        return (
          t.color.set("#f0b21c"),
          (t.metalness = 0.55),
          (t.roughness = 0.3),
          (t.emissive = Qi("#6a4200")),
          (t.emissiveIntensity = 0.8),
          t
        );
      }
      skin(t) {
        this.mat = t;
        for (let e of this.pool) e.material = t;
      }
      add(t, e, n, s, r, o, l, a, c, u = 1.5, h = 0) {
        let d = (this.at = (this.at + 1) % Ss);
        (this.p.set([t, e, n], d * 3),
          this.v.set([s, r, o], d * 3),
          this.c.set([l.r, l.g, l.b, 1], d * 4),
          (this.s[d] = this.k0 = a),
          (this.k[d] = u),
          (this.l[d] = this.L[d] = c),
          (this.gr[d] = h));
      }
      burst(t, e, n, s, r = 50, o = 5, l = 0.1) {
        let a = s.map((c) => Qi(c).multiplyScalar(4));
        for (let c = 0; c < r; c++) {
          let u = Math.random() * 6.283,
            h = Math.acos(Math.random() * 2 - 1),
            d = o * (0.3 + Math.random() * 0.9);
          this.add(
            t,
            e,
            n,
            Math.sin(h) * Math.cos(u) * d,
            Math.cos(h) * d + 1.2,
            Math.sin(h) * Math.sin(u) * d,
            a[c % a.length],
            l * (0.5 + Math.random()),
            0.35 + Math.random() * 0.7,
            2.4,
            6,
          );
        }
      }
      ringBurst(t, e, n, s = 40, r = 5) {
        let o = Qi(n).multiplyScalar(3);
        for (let l = 0; l < s; l++) {
          let a = (l / s) * 6.283;
          this.add(t, 0.06, e, Math.cos(a) * r, 0.5 + Math.random() * 0.6, Math.sin(a) * r, o, 0.12, 0.45 + Math.random() * 0.2, 3.4, 1);
        }
      }
      buildRacks(t) {
        (this.clearRacks(),
          (this.racks = t.map(([e, n]) => {
            let s = new Xe(),
              r = Math.hypot(e, n),
              o = e / r,
              l = n / r,
              a = e > 1 ? 1 : -1,
              c = -l * a * (e > 1 ? -1 : 1),
              u = new Ae({ color: "#2a2f3d", metalness: 0.8, roughness: 0.35 }),
              h = new ve({ color: Qi("#ff2d8e").multiplyScalar(2.2) }),
              d = (m, x, g, f, y, v, b = u) => {
                let _ = new yt(new xn(m, x, g), b);
                return (_.position.set(f, y, v), (_.castShadow = b === u), s.add(_), _);
              };
            for (let m of [-0.11, 0.11]) d(1.44, 0.025, 0.025, 0, 0.9, m);
            d(1.44, 0.02, 0.02, 0, 0.78, 0.13, h);
            for (let m of [-0.7, 0.7]) (d(0.03, 0.92, 0.03, m, 0.46, 0), d(0.03, 0.03, 0.52, m, 0.03, 0));
            (d(1.4, 0.03, 0.03, 0, 0.3, 0),
              (s.balls = [0, 1, 2, 3, 4].map((m) => {
                let x = new yt(this.geo, m === 4 ? this.gold : this.mat);
                return (x.position.set(-0.54 + m * 0.27, 0.99, 0), x.rotation.set(m, m * 2, 0), (x.castShadow = !0), s.add(x), x);
              })));
            let p = Math.abs(e) < 1 ? 1 : 0;
            return (
              Math.abs(e) > 6
                ? (s.position.set(e + Math.sign(e) * 0.05, 0, n - 1.1), (s.rotation.y = 0))
                : p
                  ? (s.position.set(e + 1.15, 0, n + 0.15), (s.rotation.y = Math.PI / 2))
                  : (s.position.set(e + o * 0.15 + l * Math.sign(e) * 1.1, 0, n + l * 0.15 - o * Math.sign(e) * 1.1),
                    (s.rotation.y = Math.atan2(o, l) + Math.PI / 2)),
              this.scene.add(s),
              s
            );
          })));
      }
      buildGates(t) {
        (this.clearRacks(),
          (this.gates = t.map((r) => {
            if (r.k.length > 1) return null;
            let o = new Xe(),
              l = new ve({ color: "#222" }),
              a = new ve({ color: "#222", transparent: !0, opacity: 0.16, depthWrite: !1, blending: wn, side: Ge }),
              c = (h, d, p, m, x, g, f = l) => {
                let y = new yt(new xn(h, d, p), f);
                (y.position.set(m, x, g), o.add(y));
              };
            for (let h of [-1.25, 1.25]) (c(0.07, 2.7, 0.07, h, 1.35, 0), c(0.34, 0.05, 0.34, h, 0.025, 0));
            c(2.57, 0.07, 0.07, 0, 2.7, 0);
            let u = new yt(new fn(2.43, 2.66), a);
            ((u.position.y = 1.35), o.add(u));
            for (let h = 0; h < 3; h++) {
              let d = new yt(new Vs(0.3, 0.4, 3, 1, Math.PI / 2, Math.PI * 2), l);
              ((d.rotation.x = -Math.PI / 2), d.position.set(0, 0.02, 0.5 + h * 0.55), (d.rotation.z = Math.PI), o.add(d));
            }
            return (o.position.set(r.x, 0, r.z), (o.rotation.y = Math.atan2(r.nx, r.nz)), (o.M = l), (o.F = a), this.scene.add(o), o);
          })));
        let e = new ve({ color: Qi("#7fd8ff").multiplyScalar(1.3), transparent: !0, opacity: 0.3, depthWrite: !1, blending: wn });
        this.gh = new Xe();
        let n = new yt(new Wi(0.24, 1.36, 6, 16), e),
          s = new yt(new Vs(0.34, 0.44, 40), e);
        ((n.position.y = 0.92),
          (s.rotation.x = -Math.PI / 2),
          (s.position.y = 0.02),
          this.gh.add(n, s),
          (this.gh.visible = !1),
          this.scene.add(this.gh));
      }
      race(t, e, n, s) {
        if (
          (this.gates?.forEach((c, u) => {
            if (!c) return;
            (this.gi !== t && ((this.gi = t), (this.gt = e)), (c.visible = u <= t + 2 && (u >= t || (u === t - 1 && e - this.gt < 0.28))));
            let h = u === t,
              d = Qi(u < t ? "#1f7a4a" : h ? "#ff7a18" : "#2fe0ff").multiplyScalar(
                u < t ? 0.5 : h ? 2.6 + Math.sin(e * 9) * 0.7 : u === t + 1 ? 0.55 : 0.16,
              );
            (c.M.color.copy(d), c.F.color.copy(d), (c.F.opacity = h ? 0.13 : 0.015));
          }),
          !this.gh)
        )
          return;
        let r = n ? n.p.length / 3 : 0,
          o = s * 20,
          l = Math.floor(o),
          a = o - l;
        if (((this.gh.visible = r > 1 && l < r - 1 && s > 0), this.gh.visible)) {
          let c = (u, h) => (n.p[u * 3 + h] || 0) / 100;
          this.gh.position.set(
            c(l, 0) + (c(l + 1, 0) - c(l, 0)) * a,
            c(l, 2) + (c(l + 1, 2) - c(l, 2)) * a,
            c(l, 1) + (c(l + 1, 1) - c(l, 1)) * a,
          );
        }
      }
      clearRacks() {
        for (let t of this.gates || []) t && this.scene.remove(t);
        if (((this.gates = null), this.gh && this.scene.remove(this.gh), (this.gh = null), this.racks))
          for (let t of this.racks) this.scene.remove(t);
        this.racks = null;
      }
      spot(t, e, n, s, r = "#ffd23f") {
        for (let l of [this.ring, this.ring2, this.arrow]) l.visible = s;
        if (!s) return;
        let o = 0.5 + 0.5 * Math.sin(n * 6);
        (this.ring.position.set(t, 0.018, e),
          this.ring2.position.set(t, 0.018, e),
          this.ring.scale.setScalar(1 + o * 0.1),
          this.arrow.position.set(t, 2.35 + o * 0.16, e),
          (this.arrow.rotation.y = n * 2.2));
        for (let l of [this.ring, this.ring2, this.arrow]) l.material.color.set(r).multiplyScalar(2.4);
      }
      extras(t, e) {
        this.pool.forEach((n, s) => {
          let r = t[s];
          if (((n.visible = !!r), !r)) return;
          ((n.material = r.gold ? this.gold : this.mat), n.position.set(r.x, r.y, r.z));
          let o = Math.hypot(r.vx, r.vz);
          o > 0.05 && n.rotateOnWorldAxis(new D(r.vz / o, 0, -r.vx / o), Math.min(18, (o / lt.ballR) * 0.55) * e);
        });
      }
      trail(t, e, n) {
        if (!e) return;
        let s = Math.hypot(t.vx, t.vy, t.vz),
          r = Math.min(6, Math.ceil((s * n) / 0.06));
        for (let o = 0; o < r; o++) {
          let l = o / r,
            a = t.x - t.vx * n * l,
            c = t.y - t.vy * n * l,
            u = t.z - t.vz * n * l,
            h = () => Math.random() - 0.5;
          if (e === "fire") {
            let d = Qi(["#ff3a10", "#ff7a18", "#ffc040"][Math.floor(Math.random() * 3)]).multiplyScalar(2.6);
            this.add(
              a + h() * 0.14,
              c + h() * 0.14,
              u + h() * 0.14,
              h() * 0.5,
              0.6 + Math.random() * 0.7,
              h() * 0.5,
              d,
              0.26 + Math.random() * 0.16,
              0.28 + Math.random() * 0.28,
              1.2,
              -1,
            );
          } else {
            let d = Qi(e).multiplyScalar(1.5);
            this.add(a + h() * 0.03, c + h() * 0.03, u + h() * 0.03, 0, 0, 0, d, 0.17, 0.34, 0.6);
          }
        }
      }
      update(t, e) {
        this.m.uniforms.uH.value = e / 2;
        let { p: n, v: s, c: r, s: o, l, L: a, k: c, gr: u } = this;
        for (let h = 0; h < Ss; h++) {
          if (l[h] <= 0) {
            ((r[h * 4 + 3] = 0), (o[h] = 0));
            continue;
          }
          l[h] -= t;
          let d = Math.exp(-c[h] * t),
            p = h * 3;
          ((s[p] *= d),
            (s[p + 1] = s[p + 1] * d - u[h] * t),
            (s[p + 2] *= d),
            (n[p] += s[p] * t),
            (n[p + 1] = Math.max(0.02, n[p + 1] + s[p + 1] * t)),
            (n[p + 2] += s[p + 2] * t),
            (r[h * 4 + 3] = Math.max(0, l[h] / a[h])));
        }
        for (let h of ["position", "aC", "aS"]) this.g.attributes[h].needsUpdate = !0;
      }
    };
  var Dp = [
      "x",
      "z",
      "y",
      "vx",
      "vz",
      "vy",
      "yaw",
      "spin",
      "hand",
      "dr",
      "bal",
      "lag",
      "rhythm",
      "rt",
      "boost",
      "sta",
      "bt",
      "sb",
      "ob",
      "pb",
      "ps",
      "fake",
      "bst",
      "bcd",
      "an",
    ],
    N1 = ["made", "tried", "dunks", "blocks", "steals", "ankles", "reb"],
    H1 = [
      "",
      ...new Set([
        "move",
        "shot",
        "dunk",
        "pump",
        "down",
        "jump",
        "reach",
        "catch",
        "pass",
        "ready",
        "fall",
        "stumble",
        "block",
        "steal",
        "air",
        "held",
        "gone",
        "check",
        "live",
        "dead",
        "over",
        "new",
        ...Object.keys(Fn),
        ...Object.keys(Ve),
        ...Object.keys(Pn),
      ]),
    ],
    Vl = new Map(H1.map((i, t) => [i, t])),
    B1 = new Set(["cat", "n", "kind", "dunk"]),
    V1 = new Set(["p0", "p1", "p2"]),
    O1 = [
      "cat",
      "n",
      "kind",
      "t",
      "T",
      "h0",
      "fx",
      "fz",
      "sx",
      "sz",
      "burst",
      "push",
      "v0",
      "side",
      "fresh",
      "tw",
      "si",
      "b",
      "sw",
      "hit",
      "b2",
      "rel",
      "s",
      "pts",
      "held",
      "x0",
      "z0",
      "hx",
      "hz",
      "px",
      "pz",
      "up",
      "auto",
      "t0",
      "rel0",
      "done",
      "j",
      "hop",
      "land",
      "id",
      "tj",
      "tc",
      "hang",
      "drop",
      "sg",
      "sn",
      "miss",
      "poster",
      "p0",
      "p1",
      "p2",
      "tk",
      "tb",
      "bd",
      "used",
      "ok",
      "dir",
      "to",
    ],
    X1 = ["id", "by", "pts", "kind", "t", "T", "done", "touched", "d", "bank", "rims", "green", "dunk", "dead", "poster"],
    zp = ["x", "y", "z", "vx", "vy", "vz", "owner", "last", "ago", "ox", "oy", "oz", "spin", "net", "pass", "sg"],
    J1 = ["off", "pt", "deadT", "clock", "next", "winner", "sid", "alt", "turnN"],
    wa = (i) => Math.round((+i || 0) * 1e4) / 1e4,
    Rs = (i) => typeof i == "number" && Number.isFinite(i) && Math.abs(i) < 1e6,
    Ol = (i, t = 0) => (Rs(i) ? i : t),
    Xl = (i) => H1[Rs(i) ? i | 0 : 0] || "",
    z1 = (i, t) => {
      let e = [];
      return (
        t.forEach((n, s) => {
          let r = i[n];
          r == null || r === !1 || e.push(s, B1.has(n) ? Vl.get(r) || 0 : V1.has(n) ? r.map(wa) : r === !0 ? 1 : wa(r));
        }),
        e
      );
    },
    k1 = (i, t, e) => {
      if (!Array.isArray(i) || i.length > 160) return null;
      for (let n = 0; n + 1 < i.length; n += 2) {
        let s = t[i[n]],
          r = i[n + 1];
        if (s)
          if (B1.has(s)) {
            let o = Xl(r);
            o && (e[s] = o);
          } else V1.has(s) ? Array.isArray(r) && r.length === 3 && r.every(Rs) && (e[s] = r.slice()) : Rs(r) && (e[s] = r);
      }
      return e;
    },
    F1 = {
      move: (i) => Fn[i.n] && i.T > 0,
      shot: (i) => Ve[i.kind] && i.rel > 0,
      dunk: (i) => Pn[i.kind] && i.tj > 0 && i.tc > i.tj,
      down: (i) => i.T > 0,
      jump: (i) => i.n,
      reach: (i) => i.n === "steal",
      catch: (i) => i.n,
      pass: (i) => Rs(i.to),
      pump: () => 1,
    };
  function G1(i) {
    let t = i.players.map((n) => [
        Dp.map((s) => wa(n[s])),
        n.act ? z1(n.act, O1) : 0,
        (n.pShoot ? 1 : 0) + (n.pSteal ? 2 : 0),
        Vl.get(n.buf || "") || 0,
        n.hist.map((s) => Vl.get(s) || 0),
      ]),
      e = i.ball;
    return [
      t,
      [zp.map((n) => wa(e[n] === void 0 && n === "pass" ? -1 : e[n])), Vl.get(e.state), e.shot ? z1(e.shot, X1) : 0],
      J1.map((n) => wa(i[n])),
      Vl.get(i.phase),
      i.score.slice(),
      i.needClear ? 1 : 0,
      i.rng.get(),
      i.call ? [i.call.p, wa(i.t - i.call.t)] : 0,
    ];
  }
  function j1(i, t) {
    if (
      !Array.isArray(t) ||
      !Array.isArray(t[0]) ||
      t[0].length !== i.players.length ||
      !Array.isArray(t[1]) ||
      !Array.isArray(t[1][0]) ||
      !Array.isArray(t[2]) ||
      !Array.isArray(t[4])
    )
      return !1;
    let e = Xl(t[3]),
      n = Xl(t[1][1]),
      s = i.players.length;
    if (!["check", "live", "dead", "over"].includes(e) || !["air", "held", "gone"].includes(n)) return !1;
    let r = [];
    for (let c of t[0]) {
      if (!Array.isArray(c) || !Array.isArray(c[0]) || c[0].length !== Dp.length || !c[0].every(Rs)) return !1;
      let u = null;
      if (c[1] && ((u = k1(c[1], O1, {})), !u || !F1[u.cat] || !F1[u.cat](u) || !Rs(u.t) || (u.cat === "pass" && !i.players[u.to])))
        return !1;
      r.push(u);
    }
    if (t[1][0].length !== zp.length || !t[1][0].every(Rs)) return !1;
    let o = t[1][0][6];
    if (n === "held" && !i.players[o]) return !1;
    i.players.forEach((c, u) => {
      let h = t[0][u];
      (Dp.forEach((p, m) => {
        c[p] = h[0][m];
      }),
        (c.hand = c.hand > 0 ? 1 : -1),
        (c.pShoot = !!(h[2] & 1)),
        (c.pSteal = !!(h[2] & 2)),
        (c.buf = Xl(h[3]) || null),
        (c.hist = (Array.isArray(h[4]) ? h[4] : []).slice(0, 3).map(Xl).filter(Boolean)));
      let d = r[u];
      if (!d) c.act = null;
      else {
        let p = c.ap ? (c.ap[c.an & 15] ||= {}) : {};
        for (let m in p) m in d || delete p[m];
        c.act = Object.assign(p, d);
      }
    });
    let l = i.ball;
    (zp.forEach((c, u) => {
      l[c] = t[1][0][u];
    }),
      (l.state = n),
      (l.shot = t[1][2] ? k1(t[1][2], X1, { rims: 0 }) : null),
      l.shot && !i.players[l.shot.by] && (l.shot = null));
    let a = i.players[o];
    return (
      (l.key = n === "held" ? a.act || a.hand : null),
      J1.forEach((c, u) => {
        i[c] = Ol(t[2][u]);
      }),
      i.players[i.off] || (i.off = 0),
      i.players[i.next] || (i.next = 0),
      (i.phase = e),
      (i.score = [Ol(t[4][0]) | 0, Ol(t[4][1]) | 0]),
      (i.needClear = !!t[5]),
      (Rs(t[6]) || Number.isInteger(t[6])) && i.rng.set(t[6]),
      (i.call = Array.isArray(t[7]) && i.players[t[7][0]] ? { p: t[7][0], t: i.t - Ol(t[7][1]) } : null),
      s
    );
  }
  var K1 = (i) => i.players.map((t) => N1.map((e) => t.stats[e] | 0)),
    W1 = (i, t) => {
      Array.isArray(t) &&
        i.players.forEach((e, n) => {
          Array.isArray(t[n]) &&
            N1.forEach((s, r) => {
              e.stats[s] = Ol(t[n][r]) | 0;
            });
        });
    },
    Eu = (i) => [
      Math.round(i.mx * 20),
      Math.round(i.mz * 20),
      (i.sprint ? 1 : 0) |
        (i.shoot ? 2 : 0) |
        (i.steal ? 4 : 0) |
        (i.burst ? 8 : 0) |
        (i.pass ? 16 : 0) |
        ((i.move ? ou.indexOf(i.move) + 1 : 0) << 5),
    ],
    Jl = (i) => {
      let t = Nn();
      if (!Array.isArray(i) || !i.every(Rs)) return t;
      let e = Math.hypot(i[0], i[1]),
        n = e > 20 ? 1 / e : 1 / 20,
        s = i[2] | 0;
      return (
        (t.mx = i[0] * n),
        (t.mz = i[1] * n),
        (t.sprint = !!(s & 1)),
        (t.shoot = !!(s & 2)),
        (t.steal = !!(s & 4)),
        (t.burst = !!(s & 8)),
        (t.pass = !!(s & 16)),
        (t.move = ou[(s >> 5) - 1] || null),
        t
      );
    };
