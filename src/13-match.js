  var Ln = Math.hypot,
    Su = [
      [0, 7.7],
      [-5.4, 5],
      [5.4, 5],
      [-6.7, 0.5],
      [6.7, 0.5],
      [-1.9, 2.2],
      [1.9, 2.2],
    ],
    q1 = (i) => ({ i, t: 0, hold: 0, spot: -1, st: 0, plan: 0, jab: 0, react: 0, up: 0, cut: 0, side: i % 2 ? 1 : -1 });
  function Z1(i, t, e, n, s) {
    if (e.pro) return mate(i, t, e, n, s);
    let r = Nn(),
      o = i.ball,
      l = i.rng,
      a = o.state === "held",
      c = a ? i.players[o.owner] : null,
      u = c === t,
      h = c && c.tm === t.tm,
      d = Ln(t.x, t.z) || 1;
    ((e.t += s), (e.st -= s), (e.plan -= s), (e.jab -= s), (e.up -= s));
    let p = (f, y, v, b = 0.25) => {
      let _ = f - t.x,
        w = y - t.z,
        R = Ln(_, w);
      if (R < b) return R;
      let I = tt(R / 0.8, 0.25, 1) / R;
      return ((r.mx = _ * I), (r.mz = w * I), (r.sprint = !!v && R > 1.2 && t.sta > 0.15), R);
    };
    if (i.phase !== "live" || (t.act && t.act.cat === "down") || (e.up > 0 && ((r.shoot = !0), t.act && t.act.cat === "dunk"))) return r;
    if (!a) {
      if (o.pass === t.i) return (p(o.x + o.vx * 0.15, o.z + o.vz * 0.15, !0, 0.1), r);
      let f = o.shot && !o.shot.touched,
        y = f ? tt(o.x * 0.2, -1, 1) : o.x + o.vx * 0.3,
        v = f ? 1.3 : o.z + o.vz * 0.3,
        b = i.T[t.tm].slice().sort((_, w) => Ln(_.x - y, _.z - v) - Ln(w.x - y, w.z - v));
      if (b[0] === t)
        (p(y, v, !0, 0.15), o.y > 2.2 && o.y < 3 && Ln(o.x - t.x, o.z - t.z) < 0.8 && o.vy < 0 && l() < 0.05 && (r.shoot = !0));
      else {
        let _ = xs(i, t);
        b[1] === t && f
          ? p(t.x * 0.5, 2.4, !1)
          : i.players[i.off].tm === t.tm
            ? p(...Su[e.spot < 0 ? t.i % 3 : e.spot], !1)
            : p(_.x * 0.8, _.z * 0.8 + 0.2, !1);
      }
      return r;
    }
    if (u) return m();
    return h ? x() : g();
    function m() {
      e.hold += s;
      let f = op(i, t),
        y = xs(i, t),
        v = Ln(y.x - t.x, y.z - t.z),
        b = i.T[t.tm].filter((A) => A !== t && !(A.act && A.act.cat === "down") && lane(i, t, A) > 0.12), // 가로채일 길로는 주지 않는다
        _ = b.map((A) => [ap(i, t, A) + (n.has(A.i) ? 0.6 : 0) - Ln(A.x, A.z) * 0.06, A]).sort((A, k) => k[0] - A[0])[0];
      if (i.needClear) {
        let A = Math.atan2(t.x, Math.max(2, t.z));
        return (p(Math.sin(A) * 7.6, Math.cos(A) * 7.6, !0), r);
      }
      let w = (A) => {
        let k = A.x - t.x,
          U = A.z - t.z,
          C = Ln(k, U) || 1;
        return ((r.mx = k / C), (r.mz = U / C), (r.pass = !0), (r.to = A.i), (e.hold = 0), r);
      };
      if (t.act) return (t.act.cat === "move" && ((r.mx = e.mx || 0), (r.mz = e.mz || 0), (r.sprint = !0)), r);
      if (i.call && i.t - i.call.t < 2.5 && b.includes(i.players[i.call.p])) return w(i.players[i.call.p]);
      let R = i.clock < 2.6,
        I = -t.x / d,
        T = -t.z / d,
        M = i.T[1 - t.tm].every((A) => {
          let k = A.x - t.x,
            U = A.z - t.z,
            C = k * I + U * T;
          return C < 0.1 || C > d + 0.3 || Math.abs(k * T - U * I) > 0.85;
        });
      if (d < 2.2 || (M && d < 3.4)) return ((r.mx = I), (r.mz = T), (r.sprint = !0), d < 3.6 && ((r.shoot = !0), (e.up = 0.12)), r);
      if ((R && d < 8.2) || (f < 0.22 && d < 7.6 && e.hold > 0.3 && l() < s * (d < 5 ? 4.5 : 3.2) && i.limit - i.clock > 1))
        return ((r.shoot = !0), (e.up = 0.1), r);
      if (_ && (e.hold > 1.5 || (f > 0.6 && e.hold > 0.7)) && _[0] > 2.35 && l() < s * (n.has(_[1].i) ? 2.2 : 1.2)) return w(_[1]);
      if ((M && l() < s * 5) || (e.plan > 0 && e.drive))
        return ((e.plan > 0 && e.drive) || ((e.plan = 1.1), (e.drive = 1)), (r.mx = I), (r.mz = T), (r.sprint = !0), r);
      if (v < 1.7 && e.jab <= 0 && l() < s * 3) {
        ((e.jab = 1.1 + l()), (r.move = ["cross", "legs", "behind", "spin", "step"][(l() * 5) | 0]));
        let A = t.hand;
        return (
          (e.mx = -A * 0.8 * Math.sign(-T || 1) * 0.6 + I * 0.7),
          (e.mz = T * 0.7),
          (r.mx = e.mx),
          (r.mz = e.mz),
          (e.plan = 0.9),
          (e.drive = r.move !== "step"),
          r
        );
      }
      return (
        e.plan <= 0 &&
          ((e.plan = 0.8 + l() * 0.9), (e.drive = 0), (e.wx = tt(t.x + (l() - 0.5) * 5, -5.5, 5.5)), (e.wz = tt(6.6 + l() * 1.4, 5, 8.2))),
        p(e.wx ?? t.x, e.wz ?? t.z, !1, 0.4),
        r
      );
    }
    function x() {
      e.hold = 0;
      let f = c;
      if (e.cut > 0) return ((e.cut -= s), p(t.x * 0.25, 0.9, !0, 0.5), d < 1.4 && (e.cut = 0), r);
      if (e.st <= 0 || e.spot < 0) {
        e.st = 1.6 + l() * 2;
        let y = new Set(
            i.T[t.tm]
              .filter((_) => _ !== t)
              .map((_) => {
                let w = 0,
                  R = 9e9;
                return (
                  Su.forEach(([I, T], M) => {
                    let A = Ln(I - _.x, T - _.z);
                    A < R && ((R = A), (w = M));
                  }),
                  w
                );
              }),
          ),
          v = -1,
          b = -9;
        (Su.forEach(([_, w], R) => {
          if (y.has(R)) return;
          let I = Math.min(5, Ln(_ - f.x, w - f.z)) - Ln(_ - t.x, w - t.z) * 0.35 + l() * 1.6 - (R > 4 ? 1.2 : 0) + 1.1 * Math.min(1.6, NM(i, f, _, w));
          I > b && ((b = I), (v = R));
        }),
          (e.spot = v < 0 ? t.i % 3 : v),
          !i.needClear && d > 3.5 && l() < 0.22 && (e.cut = 1.3));
      }
      return (p(...Su[e.spot], i.needClear, 0.35), r);
    }
    function g() {
      e.hold = 0;
      let f = i.T[t.tm],
        y = i.T[1 - t.tm],
        v = c,
        b = y[f.indexOf(t)];
      {
        let C = f.slice().sort((H, L) => Ln(H.x - v.x, H.z - v.z) - Ln(L.x - v.x, L.z - v.z))[0],
          F = y.indexOf(v),
          P = f[F];
        Ln(P.x - v.x, P.z - v.z) > 2.8 && C !== P && (t === C ? (b = v) : t === P && (b = y[f.indexOf(C)]));
      }
      let _ = Ln(b.x, b.z) || 1,
        w = b === v,
        z = e.easy,
        R = w ? (z ? (_ > 7.2 ? 2.7 : 1.9) : _ > 7.2 ? 1.5 : 1.05) : tt(1.4 + Ln(b.x - v.x, b.z - v.z) * 0.22, 1.4, 3),
        I = Math.max(0.25, 1 - R / _),
        T = b.x * I + b.vx * (z ? -0.14 : 0.16),
        M = b.z * I + b.vz * (z ? -0.14 : 0.16);
      w || ((T += (v.x - T) * 0.14), (M += (v.z - M) * 0.1));
      let A = Ln(T - t.x, M - t.z);
      (p(T, M, A > (z ? 2.4 : 1.3) || (w && !z && Ln(b.vx, b.vz) > 5), 0.12), A < 1 && ((r.mx *= 0.92), (r.mz *= 0.92)));
      let k = v.act,
        U = Ln(v.x - t.x, v.z - t.z);
      return (
        k && (k.cat === "shot" || k.cat === "dunk") && U < 1.9
          ? ((e.react += s),
            e.react > 0.2 + 0.1 * e.lazy + (z ? 0.1 : 0) && !e.did && ((e.did = 1), l() < (z ? 0.12 : w ? 0.42 : 0.22) && ((r.shoot = !0), (e.up = 0.05))))
          : ((e.react = 0), (e.did = 0), (e.lazy = l())),
        w && !z && k && k.cat === "shot" && U < 1.9 && e.lazy < 0.45 && !t.act && (r.hands = !0),
        w && !z && A > 1.25 && A < 3 && t.lag > 0.05 && !(t.scd > 0) && !t.act && l() < s * 1.6 && (r.move = "slide"),
        w && U < 1.5 && e.jab <= 0 && lp(i, t) > 0.16 && l() < s * (z ? 0.4 : 2.2) && ((e.jab = 1.4 + l()), (r.steal = !0)),
        r
      );
    }
  }
  // 자리마다 능력을 정한다. 사람은 고른 선수의 능력, 사람이 한 명도 없는 상대 팀 컴퓨터는 조금 느슨하게
  var EASY = { spd: 0.88, handle: 0.8, shot: 0.42, steal: 0.4 };
  function seatStats(m, seats) {
    let S = m.S,
      on = S.T.map((q) => q.some((p) => seats[p.i]));
    S.hum = new Set(S.players.filter((p) => seats[p.i]).map((p) => p.i));
    for (let p of S.players) {
      let s = seats[p.i],
        easy = !s && m.n === 6 && !on[p.tm] && on[1 - p.tm];
      Object.assign(p.st, wM, s ? (wo[s.kit] || {}).st : easy ? EASY : null);
      m.M && ((m.M[p.i].easy = easy), (m.M[p.i].pro = !s && m.n === 6 && on[p.tm]));
    }
  }
  var Q1 = { 2: { win: 11, clock: 15 }, 6: { win: 21, clock: 24, keep: !0 } },
    go = (i) => typeof i == "number" && Number.isFinite(i),
    kp = new Set([
      "score",
      "steal",
      "block",
      "violation",
      "over",
      "ankle",
      "stumble",
      "poster",
      "pickup",
      "check",
      "live",
      "needClear",
      "cleared",
      "dunk",
      "call",
    ]);
  var Y1 = ["p", "d", "pts", "kind", "ko", "swish", "bank", "rims", "poster", "turnover", "reb", "cut"],
    Pw = (i) => {
      let t = { e: i.e };
      for (let e of Y1)
        i[e] !== void 0 && i[e] !== !1 && i[e] !== null && (t[e] = typeof i[e] == "number" ? Math.round(i[e] * 100) / 100 : i[e]);
      return t;
    },
    Cw = (i, t) => {
      if (!i || !kp.has(i.e)) return null;
      let e = { e: i.e };
      for (let n of Y1) {
        let s = i[n];
        typeof s == "string" ? (e[n] = [...s].slice(0, 16).join("")) : (typeof s == "boolean" || go(s)) && (e[n] = s);
      }
      for (let n of ["p", "d"]) if (n in e && n !== "d" && !(e[n] >= 0 && e[n] < t)) return null;
      return e;
    },
    Ru = class {
      constructor({ n: t, seats: e, seed: n, send: s, first: r = 0 }) {
        ((this.n = t),
          (this.S = uo({ seed: n, n: t, rule: Q1[t], lite: !0, first: r })),
          (this.send = s),
          (this.k = 0),
          (this.gid = 1 + ((Math.random() * 1e8) | 0)),
          (this.ev = []),
          (this.eid = 0),
          (this.M = this.S.players.map((o) => q1(o.i))),
          (this.R = {}),
          this.seat(e));
      }
      seat(t) {
        ((this.seats = t),
          (this.at = {}),
          t.forEach((e, n) => {
            e && ((this.at[e.id] = n), (this.R[e.id] ||= { q: new Map(), ack: 0, top: 0, last: Nn(), idle: 0, mute: 0 }));
          }),
          (this.human = new Set(t.map((e, n) => (e ? n : -1)).filter((e) => e >= 0))));
      }
      input(t, e) {
        let n = this.R[t];
        if (!(!n || !e || e.g !== this.gid || !Array.isArray(e.i) || e.i.length > 64)) {
          for (let s of e.i) {
            if (!Array.isArray(s) || !go(s[0]) || !go(s[1]) || !Array.isArray(s[2])) return;
            let r = Math.max(s[0] | 0, n.ack + 1),
              o = Math.min((s[0] | 0) + Math.min(s[1] | 0, 240), n.ack + 480);
            for (let l = r; l < o; l++) n.q.has(l) || (n.q.set(l, s[2]), l > n.top && (n.top = l));
          }
          n.idle = n.mute = 0;
        }
      }
      pull(t) {
        let e = t.top - t.ack;
        if (e <= 0) return (t.idle++, t.idle > 50 ? Nn() : { ...t.last, move: null, burst: !1, pass: !1 });
        let n = e > 60 ? 8 : e > 16 ? 2 : 1,
          s = null;
        for (; n-- > 0 && t.ack < t.top;) {
          t.ack++;
          let r = t.q.get(t.ack);
          t.q.delete(t.ack);
          let o = r ? Jl(r) : t.last;
          (s && ((o.move ||= s.move), (o.burst ||= s.burst), (o.pass ||= s.pass), (o.steal ||= s.steal), (o.shoot ||= s.shoot)), (s = o));
        }
        return (t.last = s);
      }
      tick(t) {
        this.wait = !1;
        for (let r of this.seats) r && r.id !== "h" && ++this.R[r.id].mute > 180 && this.n === 2 && (this.wait = !0);
        if (this.wait) return;
        let e = this.S,
          n = e.players.map((r, o) => {
            let l = this.seats[o];
            return l ? (o === this.human0 || l.id === "h" ? Jl(Eu(t)) : this.pull(this.R[l.id])) : Z1(e, r, this.M[o], this.human, Jt);
          }),
          s = e.events.length;
        (this.k++, ua(e, n), (this.last = n));
        for (let r = s; r < e.events.length; r++) kp.has(e.events[r].e) && this.ev.push([++this.eid, this.k, Pw(e.events[r])]);
        for (; this.ev.length && (this.ev[0][1] < this.k - 150 || this.ev.length > 10);) this.ev.shift();
        this.k % 4 === 0 &&
          this.send({
            g: this.gid,
            n: this.n,
            k: this.k,
            a: Object.fromEntries(this.seats.map((r, o) => [o, r && r.id !== "h" ? this.R[r.id].ack : 0]).filter((r) => r[1])),
            s: G1(e),
            i: n.map(Eu),
            e: this.ev.slice(),
            st: this.k % 120 < 8 || e.phase === "over" ? K1(e) : 0,
          });
      }
    },
    Au = class {
      constructor({ n: t, me: e, send: n }) {
        ((this.n = t), (this.me = e), (this.send = n), this.reset(0));
      }
      reset(t) {
        ((this.S = uo({ seed: 1, n: this.n, rule: Q1[this.n], lite: !0 })),
          (this.S.events.length = 0),
          this.S.players.forEach((e) => {
            e.ap = [];
          }),
          (this.gid = t),
          (this.k = 0),
          (this.hk = 0),
          (this.buf = new Map()),
          (this.others = this.S.players.map(() => [0, 0, 0])),
          (this.err = Array.from({ length: this.n + 1 }, () => [0, 0, 0])),
          (this.pe = [0, 0]),
          (this.seen = 0),
          (this.ready = !1),
          (this.fix = 0),
          (this.lead = 0),
          (this.late = 0),
          (this.next = null));
      }
      take(t) {
        if (!(!t || !go(t.g) || !go(t.k) || t.n !== this.n)) {
          if (t.g !== this.gid) {
            if (this.old === t.g) return;
            ((this.old = this.gid), this.reset(t.g));
          }
          t.k <= this.hk || (this.next && t.k <= this.next.k) || (this.next = t);
        }
      }
      sync() {
        let t = this.next,
          e = this.S;
        if (((this.next = null), !t)) return;
        let n = [...e.players, e.ball].map((a) => [a.x, a.y, a.z]);
        if (!j1(e, t.s)) return;
        ((this.hk = t.k),
          (this.late = 0),
          t.st && W1(e, t.st),
          Array.isArray(t.i) &&
            t.i.forEach((a, c) => {
              c < this.n && Array.isArray(a) && a.length === 3 && (this.others[c] = [a[0], a[1], (a[2] | 0) & 1031]);
            }));
        let s = t.a && go(t.a[this.me]) ? t.a[this.me] : 0;
        this.ready || ((this.ready = !0), (this.k = Math.max(this.k, s)));
        for (let a of this.buf.keys()) a <= s && this.buf.delete(a);
        let r = Math.max(s, this.k - 90);
        this.lead = this.k - s;
        let o = e.events.length;
        for (let a = r + 1; a <= this.k; a++) ua(e, this.inputs(this.buf.get(a)));
        e.events.length = o;
        let l = 0;
        if (
          ([...e.players, e.ball].forEach((a, c) => {
            let u = this.err[c],
              h = [n[c][0] - a.x, n[c][1] - a.y, n[c][2] - a.z],
              d = Math.hypot(...h);
            if ((c === this.me && (l = d), d > (c === this.n ? 2.4 : 1.6))) u[0] = u[1] = u[2] = 0;
            else for (let p = 0; p < 3; p++) u[p] += h[p];
          }),
          (this.fix = l),
          Array.isArray(t.e))
        ) {
          for (let a of t.e)
            if (Array.isArray(a) && go(a[0]) && a[0] > this.seen) {
              this.seen = a[0];
              let c = Cw(a[2], this.n);
              c && t.k - a[1] < 200 && e.events.push(c);
            }
        }
      }
      inputs(t) {
        return this.S.players.map((e, n) => (n === this.me ? (t ? Jl(t) : Nn()) : Jl(this.others[n])));
      }
      tick(t) {
        this.sync();
        let e = this.S;
        for (let s of this.err) for (let r = 0; r < 3; r++) s[r] *= Math.exp(-Jt * 11);
        this.late++;
        let n = Eu(t);
        if (
          (this.k++,
          this.buf.set(this.k, n),
          this.buf.size > 480 && this.buf.delete(this.buf.keys().next().value),
          this.ready && this.late < 240)
        ) {
          let s = e.events.length;
          ua(e, this.inputs(n));
          let r = e.events.splice(s);
          for (let o of r) kp.has(o.e) || e.events.push(o);
        }
        if (this.k % 4 === 0 && this.gid) {
          let s = [];
          for (let [r, o] of [...this.buf].slice(-72)) {
            let l = s[s.length - 1];
            l && l[0] + l[1] === r && l[2][0] === o[0] && l[2][1] === o[1] && l[2][2] === o[2] ? l[1]++ : s.push([r, 1, o]);
          }
          this.send({ g: this.gid, i: s.slice(-40) });
        }
      }
    };
