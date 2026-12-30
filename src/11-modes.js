  var Up = Math.hypot,
    Tn = [
      {
        k: "race",
        ko: "스킬 레이스",
        d: "문을 기술로 통과하고, 3점슛을 넣고, 덩크로 끝내는 시간 경주",
        stars: [34, 26, 21],
        unit: "초",
        c: "#ff7a18",
        low: !0,
      },
      {
        k: "three",
        ko: "3점 대회",
        d: "60초 동안 다섯 자리에서 25개. 자리마다 마지막 금색 공은 2점",
        stars: [12, 18, 24],
        unit: "점",
        c: "#ffd23f",
      },
      {
        k: "dunk",
        ko: "덩크 대회",
        d: "덩크 세 번, 심사위원 다섯 명. 어려운 덩크를 딱 맞는 때에 꽂기",
        stars: [115, 135, 146],
        unit: "점",
        c: "#ff2d8e",
      },
      {
        k: "style",
        ko: "스타일 배틀",
        d: "90초 동안 기술을 이어 배수를 쌓고, 골로 점수를 챙기기",
        stars: [6e4, 18e4, 4e5],
        unit: "점",
        c: "#2fe0ff",
      },
      {
        k: "copy",
        ko: "따라하기",
        d: "보여 주는 기술을 순서대로 이어 하기. 갈수록 길어져요",
        stars: [3, 6, 10],
        unit: "단계",
        c: "#4dff9a",
      },
    ],
    Nl = (i, t) => {
      let e = Tn.find((n) => n.k === i);
      return e.stars.filter((n) => (e.low ? t > 0 && t <= n : t >= n)).length;
    },
    U1 = (i, t, e) => (Tn.find((n) => n.k === i).low ? !e || t < e : t > e),
    wu = (i, t) => (i.low ? t.toFixed(2) : Math.round(t).toLocaleString("ko-KR")),
    Pp = {
      Q: ["cross", "mcross", "dcross"],
      E: ["behind", "mbehind"],
      V: ["inout", "iocross"],
      C: ["hesi", "hesiesc"],
      F: ["legs", "snatch", "legs2"],
      Z: ["shamgod", "legsbehind"],
      R: ["spin", "halfspin"],
    },
    Hn = (() => {
      let i = [
        [-6.6, 10.6],
        [-3.7, 8.9, "Q"],
        [0, 10, "E"],
        [3.7, 8.7, "V"],
        [6.3, 6.6, "C"],
        [6.35, 3.6, "shot"],
        [3.2, 6.6, "Q"],
        [-0.4, 8.2, "R"],
        [-4, 6.4, "E"],
        [-6.35, 3.6, "shot"],
        [-3.4, 6.7, "V"],
        [0.2, 8.6, "Q"],
        [3.4, 6.2, "C"],
        [0, 0.6, "dunk"],
      ];
      return i.map((t, e) => {
        let n = i[e - 1] || t,
          s = i[e + 1] || t,
          r = (h, d) => {
            let p = Math.hypot(d[0] - h[0], d[1] - h[1]) || 1;
            return [(d[0] - h[0]) / p, (d[1] - h[1]) / p];
          },
          o = r(n, t),
          l = r(t, s),
          a = o[0] + l[0],
          c = o[1] + l[1],
          u = Math.hypot(a, c) || 1;
        return { x: t[0], z: t[1], k: t[2] || "start", nx: a / u, nz: c / u };
      });
    })(),
    Hl = {
      cross: "Q",
      behind: "E",
      spin: "R",
      legs: "F",
      hesi: "C",
      step: "X",
      inout: "V",
      shamgod: "Z",
      mcross: "Shift+Q",
      mbehind: "Shift+E",
      halfspin: "Shift+R",
      snatch: "Shift+F",
      hesiesc: "Shift+C",
      stepcross: "Shift+X",
      iocross: "Shift+V",
      legsbehind: "Shift+Z",
      dcross: "Q Q",
      legs2: "F F",
      sizeup: "3",
      stutter: "4",
      jab: "5",
      sidestep: "A/D+X",
    },
    _u = {
      two: 8,
      one: 8.2,
      lefty: 8.5,
      tomahawk: 8.7,
      clutchd: 8.9,
      revd: 8.9,
      cradled: 9,
      oop: 9.2,
      windmill: 9.3,
      spin360: 9.5,
      between: 9.8,
    },
    Sw = {
      layup: 500,
      floater: 700,
      euro: 900,
      reverse: 900,
      spinlay: 1e3,
      hopstep: 900,
      cradle: 1e3,
      scoop: 900,
      upunder: 900,
      dclutch: 1200,
      jumper: 600,
      pullup: 800,
      stepj: 1e3,
      spinj: 1100,
      hopj: 900,
      fade: 1e3,
      postfade: 1e3,
      shake: 1200,
      hook: 900,
    },
    Mu = class {
      constructor(t, e, n = {}) {
        ((this.S = t),
          (this.k = e),
          (this.t = 0),
          (this.score = 0),
          (this.done = !1),
          (this.out = []),
          (this.R = gs(n.seed ?? (Math.random() * 1e9) | 0)),
          (this.M = Tn.find((r) => r.k === e)),
          (this.count = 3),
          (this.seed0 = Math.floor(this.R() * 4)),
          (t.phase = "live"),
          (t.pt = 0));
        let s = (this.P = t.players[0]);
        if (
          (e === "three" &&
            ((t.manual = !0),
            (this.time = 60),
            (this.spots = [-1, -0.62, 0, 0.62, 1].map((r) =>
              Math.abs(r) === 1 ? [r * 7.05, 0.85] : [Math.sin(r * 1.48) * 7.15, Math.cos(r * 1.48) * 7.15],
            )),
            (this.i = 0),
            (this.n = 0),
            (this.res = this.spots.map(() => [])),
            (this.map = {}),
            (this.streak = 0),
            (this.best = 0),
            Object.assign(s, { x: this.spots[0][0] + 1.4, z: 1.6 }),
            ha(t, ...this.spots[0]),
            (this.state = "go")),
          e === "dunk" &&
            ((t.timing = !0),
            (this.time = 24),
            (this.round = 0),
            (this.tries = 0),
            (this.rounds = []),
            (this.used = []),
            (this.combo = []),
            (this.state = "play"),
            (this.pick = "one"),
            Object.assign(s, { x: 0, z: 8.6 })),
          e === "style" &&
            ((this.time = 90),
            (this.pot = 0),
            (this.mult = 1),
            (this.hist = []),
            (this.life = 0),
            (this.combo = 0),
            (this.bestCombo = 0),
            (this.order = null),
            (this.nextOrder = 2),
            (this.fins = []),
            (this.wait = 0),
            (this.log = {})),
          e === "race")
        ) {
          ((this.i = 1),
            (this.pen = 0),
            (this.tries = 0),
            (this.did = {}),
            (this.ghost = n.ghost || null),
            (this.rec = []),
            (this.split = []),
            (this.wait = 0),
            (this.time = 0),
            Object.assign(s, { x: Hn[0].x, z: Hn[0].z }),
            (s.yaw = Math.atan2(Hn[1].x - s.x, Hn[1].z - s.z)),
            (t.ball.key = null),
            (this.pd = null));
          return;
        }
        (e === "copy" && ((this.round = 1), (this.lives = 3), this.need(), Object.assign(s, { x: 0, z: 8.2 })),
          (s.yaw = Math.atan2(-s.x, -s.z)),
          (t.ball.key = null));
      }
      say(t, e = {}) {
        this.out.push({ e: t, ...e });
      }
      finish() {
        this.done || ((this.done = !0), (this.stars = Nl(this.k, this.score)), this.say("finish"));
      }
      need() {
        let t = ["cross", "behind", "legs", "hesi", "inout", "spin", "step", "shamgod"],
          e = ["mcross", "mbehind", "snatch", "halfspin", "iocross", "hesiesc", "jab", "stutter"],
          n = Math.min(8, 1 + this.round);
        this.seq = [];
        let s = "";
        for (let r = 0; r < n; r++) {
          let o;
          do {
            let l = this.round > 3 && this.R() < Math.min(0.55, 0.12 * (this.round - 2)) ? e : t.slice(0, Math.min(8, 3 + this.round));
            o = l[Math.floor(this.R() * l.length)];
          } while (o === s);
          (this.seq.push(o), (s = o));
        }
        ((this.at = 0), (this.time = this.full = 2.6 + n * Math.max(0.62, 1.9 - this.round * 0.07)), (this.state = "do"), (this.wait = 0));
      }
      input(t) {
        if (this.count > 0 || this.done) return Nn();
        if ((this.k === "three" && ((t.move = null), (t.pump = t.oop = !1), this.state === "shoot" && (t.burst = !1)), this.k === "dunk")) {
          if (this.state !== "play") {
            let e = Nn(),
              n = this.full - this.wait;
            return (
              this.state === "judge" && this.sum && n > 0.5 && n < 1.5 && this.P.z < 3 && (e.mz = 0.5),
              this.P.act && this.P.act.cat === "dunk" && (e.shoot = t.shoot),
              e
            );
          }
          Pn[this.pick] &&
            ((t.want = this.pick === "oop" ? null : this.pick),
            this.pick === "oop" && t.shoot && !this.P.act && Up(this.P.x, this.P.z) < 6.8 && (t.oop = !0));
        }
        if (this.k === "race") {
          let e = Hn[this.i],
            n = e ? Up(this.P.x - e.x, this.P.z - e.z) : 9,
            s = this.P.act;
          ((e && (e.k === "dunk" || (e.k === "shot" && n < 1.7))) || (s && ["shot", "dunk"].includes(s.cat)) || (t.shoot = !1),
            (t.pump = t.oop = !1));
        }
        return t;
      }
      tick(t) {
        if (this.count > 0) {
          let e = Math.ceil(this.count);
          ((this.count -= t), Math.ceil(this.count) !== e && this.say(this.count > 0 ? "count" : "go", { n: Math.ceil(this.count) }));
          return;
        }
        this.done || ((this.t += t), this[this.k](t));
      }
      race(t) {
        let e = this.S,
          n = this.P,
          s = Hn[this.i];
        this.time += t;
        for (let o in this.did) this.did[o] += t;
        this.rec.length < 2400 &&
          Math.floor(this.time * 20) >= this.rec.length / 3 &&
          this.rec.push(Math.round(n.x * 100), Math.round(n.z * 100), Math.round(n.y * 100));
        let r = e.ball.state === "air" && e.ball.shot && !e.ball.shot.dead && !e.ball.shot.done;
        if (
          (e.ball.state !== "held" ? !r && !n.act && (this.wait += t) > 0.12 && ((this.wait = 0), ca(e, n)) : (this.wait = 0),
          s.k.length === 1)
        ) {
          let o = n.x - s.x,
            l = n.z - s.z,
            a = o * s.nx + l * s.nz,
            c = Math.abs(o * -s.nz + l * s.nx),
            u = this.pd;
          if (((this.pd = a), a < 0 && a > -3.2 && c > 0.35 && c < 3 && Pp[s.k].some((h) => this.did[h] < 0.9))) {
            let h = Math.sign(o * -s.nz + l * s.nx),
              d = Math.min(c - 0.35, 3.4 * t) * h,
              p = n.vx * -s.nz + n.vz * s.nx,
              m = p * h > 0 ? p * Math.min(1, 14 * t) : 0;
            ((n.x += s.nz * d), (n.z -= s.nx * d), (n.vx += s.nz * m), (n.vz -= s.nx * m));
          }
          if (u !== null && u < 0 && a >= 0 && a < 0.6 && c < 1.32) {
            let h = Pp[s.k].some((d) => this.did[d] < 1.5) || (n.act && Pp[s.k].includes(n.act.n));
            (h ? ((n.bst = Math.max(n.bst || 0, 0.55)), (n.sta = Math.min(1, n.sta + 0.35))) : (this.pen += 2), this.next(h));
          }
        }
        this.time > 120 && this.finish();
      }
      next(t) {
        let e = this.time + this.pen,
          n = this.i;
        this.split.push(Math.round(e * 100) / 100);
        let s = this.ghost && this.ghost.s && this.ghost.s[n - 1];
        (this.say("gate", { i: n, ok: t, k: Hn[n].k, dt: s ? e - s : null }),
          this.i++,
          (this.pd = null),
          this.i >= Hn.length && ((this.score = Math.round(e * 100) / 100), this.finish()));
      }
      clock(t) {
        let e = Math.ceil(this.time);
        return (
          (this.time = Math.max(0, this.time - t)),
          this.time < 5.01 && Math.ceil(this.time) !== e && this.time > 0 && this.say("tick"),
          this.time <= 0
        );
      }
      three(t) {
        let e = this.S,
          n = this.P,
          s = this.clock(t),
          r = e.ball.state === "held";
        if (this.state === "go" && !s) {
          let [o, l] = this.spots[this.i];
          Up(n.x - o, n.z - l) < 0.75 && n.y <= 0
            ? ((this.state = "shoot"), (this.n = 0), (e.lock = [o, l]), (this.hold = 0.1), this.say("spot", { i: this.i }))
            : e.ball.state === "gone" && ((e.ball.x = o), (e.ball.z = l));
        }
        (this.state === "shoot" &&
          !r &&
          !n.act &&
          (e.ball.state === "air" && ha(e, 0, 0),
          this.n >= 5
            ? ((e.lock = null),
              ++this.i >= 5
                ? ((this.state = "end"), ha(e, 0, 0))
                : ((this.state = "go"), ha(e, ...this.spots[this.i]), this.say("move", { i: this.i })))
            : !s &&
              (this.hold -= t) <= 0 &&
              (this.n++, (this.hold = 0.06), ca(e, n, "ready"), (e.ball.gold = this.n === 5), this.say("ball", { gold: this.n === 5 }))),
          s &&
            this.state !== "end" &&
            ((this.state = "end"), (e.lock = null), r && !(n.act && n.act.cat === "shot") && ((n.act = null), ha(e, 0, 0))),
          this.state === "end" &&
            ((this.left = (this.left ?? 2.4) - t),
            (!(Object.values(this.map).some((l) => l.r === void 0) || (n.act && n.act.cat === "shot" && !n.act.done)) || this.left <= 0) &&
              this.finish()));
      }
      dunk(t) {
        let e = this.S,
          n = this.P;
        if ((this.combo.forEach((s) => (s.t += t)), this.state === "play")) {
          !(n.act && n.act.cat === "dunk") && this.clock(t) && this.judge(null);
          return;
        }
        if (
          ((this.state === "judge" && n.act && n.act.sg && !n.act.drop) || (this.wait -= t),
          this.state === "again" && this.wait <= 0 && !n.act && this.reset(),
          this.state === "judge" && this.sum && !n.act)
        ) {
          this.jy ??= n.yaw;
          let s = this.jy > 0 ? 1 : -1;
          ((this.jy = s * Math.max(0, Math.abs(this.jy) - t * 6.5)), (n.yaw = this.jy));
        }
        if (this.state === "judge") {
          let s = Math.min(5, Math.floor((this.full - this.wait - 0.7) / 0.32));
          (s > this.shown &&
            s > 0 &&
            ((this.shown = s),
            this.say("card", { v: this.cards[s - 1], last: s === 5 }),
            s === 5 && ((this.score += this.sum), this.say("total", { v: this.sum }))),
            this.wait <= 0 && (++this.round >= 3 ? this.finish() : ((this.tries = 0), this.reset())));
        }
      }
      reset() {
        let t = this.S,
          e = this.P;
        ((this.jy = void 0),
          (this.state = "play"),
          (this.time = 24),
          (this.combo = []),
          Object.assign(e, {
            x: 0,
            z: 8.6,
            vx: 0,
            vz: 0,
            y: 0,
            vy: 0,
            spin: 0,
            act: null,
            hand: -1,
            yaw: Math.PI,
            hist: [],
            rhythm: 0,
            sta: 1,
          }),
          ca(t, e),
          (t.extra.length = 0),
          this.say("reset", { round: this.round }));
      }
      judge(t) {
        if (((this.state = "judge"), (this.shown = 0), (this.full = this.wait = 4.6), !t)) {
          ((this.cards = [0, 0, 0, 0, 0]), (this.sum = 0), this.rounds.push({ k: null, sum: 0 }), this.say("timeout"));
          return;
        }
        let e = _u[t.dunk],
          n = Math.abs(t.hit ?? 0.15),
          s = n < 0.035 ? 0.7 : n < 0.075 ? 0.2 : -0.6,
          r = new Set(this.combo.filter((a) => a.t < 5).map((a) => a.n)).size,
          o = this.used.filter((a) => a === t.dunk).length,
          l = e + s + Math.min(3, r) * 0.18 - o * 1.4 - this.tries * 0.7;
        ((this.cards = [0, 0, 0, 0, 0].map(() => tt(Math.round(l + (this.R() - 0.5) * 0.9), 4, 10))),
          (this.sum = this.cards.reduce((a, c) => a + c, 0)),
          this.used.push(t.dunk),
          this.rounds.push({ k: t.dunk, sum: this.sum }),
          (this.note = n < 0.035 ? "타이밍 완벽" : n < 0.075 ? "타이밍 좋음" : "타이밍 아쉬움"),
          o ? (this.note += ", 같은 덩크라 감점") : r > 1 && (this.note += ", 드리블로 분위기 좋음"));
      }
      style(t) {
        let e = this.S,
          n = this.P,
          s = this.clock(t),
          r =
            (n.act && ["shot", "dunk"].includes(n.act.cat)) ||
            (e.ball.state === "air" && e.ball.shot && !e.ball.shot.dead && !e.ball.shot.done);
        if (
          (this.combo && !r && ((this.life -= t / 3.2), this.life <= 0 && this.drop("콤보가 끊겼다")),
          e.ball.state !== "held"
            ? !r && !n.act && (this.wait += t) > 0.22 && ((this.wait = 0), ca(e, n), this.say("ball", {}))
            : (this.wait = 0),
          !this.order && (this.nextOrder -= t) <= 0 && !s)
        ) {
          let o = [
              ...Object.keys(Hl),
              "windmill",
              "between",
              "spin360",
              "tomahawk",
              "dclutch",
              "spinlay",
              "hopstep",
              "stepj",
              "spinj",
              "hopj",
              "euro",
              "floater",
              "fade",
            ].filter((a) => a !== this.lastOrder),
            l = o[Math.floor(this.R() * o.length)];
          ((this.order = { k: l, ko: (Fn[l] || Ve[l] || {}).ko || Pn[l], t: 14 }), (this.lastOrder = l), this.say("order", this.order));
        }
        (this.order && (this.order.t -= t) <= 0 && ((this.order = null), (this.nextOrder = 1.5)),
          s && !(r && this.t < 97) && this.finish());
      }
      filled(t) {
        if (this.order && this.order.k === t) {
          let e = 1500 * Math.max(1, this.mult);
          ((this.score += e),
            (this.time = Math.min(99, this.time + 4)),
            this.say("filled", { v: e, ko: this.order.ko }),
            (this.order = null),
            (this.nextOrder = 1.2));
        }
      }
      drop(t) {
        (this.combo > 1 && this.say("drop", { why: t, pot: this.pot }),
          (this.pot = 0),
          (this.mult = 1),
          (this.combo = 0),
          (this.hist = []));
      }
      copy(t) {
        let e = this.S,
          n = this.P;
        if ((e.ball.state !== "held" && !n.act && (e.ball.state !== "air" || e.ball.ago > 1) && ca(e, n), this.state === "do"))
          this.clock(t) && this.fail("시간이 다 됐다");
        else if ((this.wait -= t) <= 0) {
          if (this.lives <= 0) return this.finish();
          (this.need(), this.say("seq"));
        }
      }
      fail(t) {
        (this.lives--, (this.state = "miss"), (this.wait = 1.2), this.say("fail", { why: t, lives: this.lives }));
      }
      event(t) {
        if (this.done || this.count > 0) return;
        let e = this.k;
        if (e === "race") {
          t.e === "move" && (this.did[t.n] = 0);
          let n = Hn[this.i];
          if (!n) return;
          (n.k === "shot" && t.e === "score" && this.next(!0),
            n.k === "shot" && t.e === "miss" && (this.tries++, this.tries >= 2 ? ((this.pen += 3), this.next(!1)) : this.say("retry")),
            n.k === "dunk" && t.e === "score" && (t.kind === "dunk" && (this.pen -= 1), (this.slam = t.kind === "dunk"), this.next(!0)));
        }
        if (e === "three") {
          if (t.e === "release") {
            let n = this.n === 5,
              s = this.i;
            ((this.map[t.id] = { i: s, n: this.n - 1, gold: n }), (this.res[s][this.n - 1] = 0), (this.S.ball.gold = n));
          }
          if (t.e === "score" || t.e === "miss") {
            let n = this.map[t.id];
            if (!n || n.r !== void 0) return;
            if (((n.r = t.e === "score" ? 1 : -1), (this.res[n.i][n.n] = n.r), n.r > 0)) {
              let s = n.gold ? 2 : 1;
              ((this.score += s),
                this.streak++,
                (this.best = Math.max(this.best, this.streak)),
                this.say("point", { v: s, gold: n.gold, streak: this.streak }),
                this.streak === 3 && this.say("fire"));
            } else (this.streak >= 3 && this.say("cold"), (this.streak = 0));
          }
        }
        if (
          (e === "dunk" &&
            (t.e === "move" && this.combo.push({ n: t.n, t: 0 }),
            t.e === "score" && t.kind === "dunk" && this.state === "play" && this.judge(t),
            t.e === "dunkMiss" &&
              this.state === "play" &&
              (this.tries++,
              this.tries >= 3
                ? this.judge(null)
                : ((this.state = "again"), (this.wait = 1.3), this.say("again", { left: 3 - this.tries }))),
            (t.e === "miss" || t.e === "score") &&
              t.kind !== "dunk" &&
              this.state === "play" &&
              ((this.state = "again"), (this.wait = 0.5))),
          e === "style")
        ) {
          if (t.e === "move") {
            let n = this.hist.filter((o) => o === t.n).length,
              s = [1, 0.4, 0.15][Math.min(2, n)],
              r = Math.round(((120 + Fn[t.n].shake * 600) * s) / 10) * 10;
            (n || (this.mult = Math.min(10, this.mult + 1)),
              this.combo++,
              (this.bestCombo = Math.max(this.bestCombo, this.combo)),
              (this.pot += r),
              (this.hist = [t.n, ...this.hist].slice(0, 9)),
              (this.life = 1),
              (this.log[t.n] = (this.log[t.n] || 0) + 1),
              this.say("add", { ko: t.ko, v: r, fresh: !n }),
              this.filled(t.n));
          }
          if (((t.e === "shotStart" || t.e === "dunkStart") && (this.life = 1), t.e === "score")) {
            let n = t.dunk || t.kind,
              s = t.dunk ? 900 + (_u[t.dunk] - 8) * 900 : (Sw[n] || 600) * (t.d > 6.75 ? 1.5 : 1),
              r = this.fins.slice(0, 3).filter((l) => l === n).length,
              o = Math.round(((this.pot + s * [1, 0.55, 0.3, 0.3][r]) * this.mult * (t.green ? 1.5 : 1)) / 10) * 10;
            (this.fins.unshift(n),
              (this.score += o),
              this.say("bank", { v: o, mult: this.mult, ko: t.ko, green: t.green, combo: this.combo }),
              (this.pot = 0),
              (this.mult = 1),
              (this.combo = 0),
              (this.hist = []),
              this.filled(n));
          }
          t.e === "miss" && this.drop("안 들어갔다");
        }
        e === "copy" &&
          t.e === "move" &&
          this.state === "do" &&
          (t.n === this.seq[this.at] || Rw[t.n] === this.seq[this.at] || Aw[this.seq[this.at]] === t.n
            ? (this.at++,
              this.say("hit", { i: this.at }),
              this.at >= this.seq.length &&
                ((this.score = this.round),
                this.round++,
                (this.state = "next"),
                (this.wait = 0.9),
                this.say("clear", { round: this.score, left: this.time })))
            : this.fail("다른 기술이 나왔다"));
      }
    },
    Rw = { sidestep: "step" },
    Aw = {};
  var $p = (i) => Math.round(i).toLocaleString("ko-KR");
  function Bl(i, t, e, n, s, r = 1) {
    let o = i.g;
    (o.save(), o.translate(t, e), o.scale(r, r), o.beginPath());
    for (let l = 0; l < 10; l++) {
      let a = -Math.PI / 2 + (l * Math.PI) / 5,
        c = l % 2 ? n * 0.45 : n;
      o.lineTo(Math.cos(a) * c, Math.sin(a) * c);
    }
    (o.closePath(),
      s ? ((o.shadowColor = Nt), (o.shadowBlur = n * 0.9), (o.fillStyle = Nt)) : (o.fillStyle = "rgba(255,255,255,.16)"),
      o.fill(),
      o.restore());
  }
  var Iw = (i, t, e, n, s) => {
    for (let r = 0; r < 3; r++) Bl(i, t + (r - 1) * n * 2.3, e, n, r < s);
  };
  function P1(i, t, e, n) {
    i.shade(0.62);
    let s = i.k,
      r = i.w,
      o = i.h,
      l = r < o * 1.15;
    (i.text("도전하기", 70 * s, 74 * s, 58, { w: 900, skew: 1, glow: Vt, blur: 34 }),
      Bl(i, r - 170 * s, 72 * s, 20 * s, !0),
      i.text(`${n} / ${Tn.length * 3}`, r - 140 * s, 73 * s, 32, { w: 900 }));
    let a = l ? 2 : Tn.length,
      c = 18 * s,
      u = (r - 140 * s - c * (a - 1)) / a,
      h = Math.ceil(Tn.length / a),
      d = Math.min((o - 250 * s - c * (h - 1)) / h, 470 * s),
      p = 140 * s;
    (Tn.forEach((m, x) => {
      let g = 70 * s + (x % a) * (u + c),
        f = p + Math.floor(x / a) * (d + c),
        y = e === x,
        v = i.g;
      (v.save(),
        y && ((v.shadowColor = m.c), (v.shadowBlur = 40 * s)),
        (v.fillStyle = y ? "rgba(20,20,46,.96)" : "rgba(9,10,24,.86)"),
        v.fillRect(g, f, u, d),
        v.restore(),
        (v.fillStyle = m.c),
        v.fillRect(g, f, u, (y ? 9 : 5) * s));
      let b = d / (470 * s),
        _ = f + 74 * s * Math.max(0.75, b);
      (Uw(i, m.k, g + u / 2, _ + 26 * s * b, 46 * s * Math.max(0.62, b), m.c),
        i.text(m.ko, g + u / 2, f + 208 * s * b, 36, { al: "center", w: 900, skew: 1, c: "#fff" }),
        C1(i, m.d, g + u / 2, f + 252 * s * b, u - 40 * s, 19, 27),
        Iw(i, g + u / 2, f + 366 * s * b, 19 * s, Nl(m.k, t[m.k] || 0)),
        i.text(t[m.k] ? `최고 ${wu(m, t[m.k])}${m.unit}` : "아직 기록 없음", g + u / 2, f + 420 * s * b, 22, {
          al: "center",
          w: 800,
          c: t[m.k] ? Nt : "#8f98b3",
        }),
        i.hits.push({ id: "m" + x, x: g, y: f, w: u, h: d }));
    }),
      i.button("back", "돌아가기", 70 * s, o - 86 * s, 240 * s, 54 * s, e === Tn.length),
      i.text("← → 고르기    Enter 시작    Esc 돌아가기", 350 * s, o - 58 * s, 20, { w: 600, c: "#c7cee2" }));
  }
  function C1(i, t, e, n, s, r, o) {
    let l = i.g;
    l.font = `600 ${r * i.k}px "Malgun Gothic",sans-serif`;
    let a = "",
      c = 0;
    for (let u of t.split(" "))
      l.measureText(a + " " + u).width > s && a
        ? (i.text(a, e, n + c++ * o * i.k, r, { al: "center", w: 600, c: "#cdd4e6" }), (a = u))
        : (a = a ? a + " " + u : u);
    i.text(a, e, n + c * o * i.k, r, { al: "center", w: 600, c: "#cdd4e6" });
  }
  function Uw(i, t, e, n, s, r) {
    let o = i.g;
    if (
      (o.save(),
      o.translate(e, n),
      (o.strokeStyle = r),
      (o.fillStyle = r),
      (o.lineWidth = s * 0.1),
      (o.lineCap = "round"),
      (o.shadowColor = r),
      (o.shadowBlur = s * 0.5),
      o.beginPath(),
      t === "race")
    )
      for (let l = 0; l < 3; l++) {
        let a = (l - 1) * s * 0.86,
          c = s * (1 + l * 0.25);
        (o.beginPath(),
          o.moveTo(a - s * 0.3, s * 0.85),
          o.lineTo(a - s * 0.3, s * 0.85 - c),
          o.lineTo(a + s * 0.3, s * 0.85 - c),
          o.lineTo(a + s * 0.3, s * 0.85),
          o.stroke());
      }
    if (t === "three") {
      (o.arc(0, s * 0.55, s * 1.25, Math.PI * 1.08, Math.PI * 1.92), o.stroke());
      for (let l = 0; l < 5; l++) {
        let a = Math.PI * (1.12 + l * 0.19);
        (o.beginPath(), o.arc(Math.cos(a) * s * 1.25, s * 0.55 + Math.sin(a) * s * 1.25, s * 0.15, 0, 7), o.fill());
      }
      (o.beginPath(), o.ellipse(0, s * 0.55, s * 0.38, s * 0.14, 0, 0, 7), o.stroke());
    }
    if (t === "dunk") {
      (o.ellipse(0, s * 0.1, s * 0.72, s * 0.2, 0, 0, 7), o.stroke());
      for (let l = -2; l <= 2; l++) (o.beginPath(), o.moveTo(l * s * 0.32, s * 0.2), o.lineTo(l * s * 0.18, s * 0.85), o.stroke());
      (o.beginPath(), o.arc(0, -s * 0.42, s * 0.4, 0, 7), o.fill());
    }
    if (t === "style")
      for (let l = 0; l < 4; l++) {
        let a = s * (0.5 + l * 0.42);
        o.fillRect(-s * 0.95 + l * s * 0.52, s * 0.85 - a, s * 0.34, a);
      }
    if (t === "copy") {
      for (let l = 0; l < 3; l++) o.strokeRect(-s * 1.15 + l * s * 0.8, -s * 0.35, s * 0.66, s * 0.8);
      (o.beginPath(), o.moveTo(-s * 0.98, s * 0.05), o.lineTo(-s * 0.85, s * 0.2), o.lineTo(-s * 0.62, -s * 0.12), o.stroke());
    }
    o.restore();
  }
  var Cp = (i, t, e, n, s, r, o) => {
      (i.slab(t, e, n, s, "rgba(0,0,0,.55)", 1, 3), r > 0.005 && i.slab(t, e, n * tt(r), s, o, 0.96, 3));
    },
    Lp = (i, t, e, n) => {
      let s = i.k,
        r = t < 10;
      (i.slab(e - 62 * s, n - 28 * s, 124 * s, 56 * s, r ? "rgba(190,20,50,.92)" : "rgba(18,20,42,.90)"),
        i.text(r ? t.toFixed(1) : String(Math.ceil(t)), e, n + 2 * s, 36, {
          al: "center",
          w: 900,
          skew: 1,
          scale: r ? 1 + 0.12 * Math.max(0, (t % 1) - 0.75) * 4 : 1,
        }));
    };
  function L1(i, t, e, n, s) {
    let r = i.k,
      o = i.w,
      l = i.h,
      a = o / 2;
    if (
      ((n.bump = (n.bump || 0) * Math.exp(-s * 6)),
      (n.show = j(n.show ?? 0, t.score, 1 - Math.exp(-s * 12))),
      Math.abs(n.show - t.score) < 1 && (n.show = t.score),
      t.k === "race")
    ) {
      if (t.gp && Math.hypot(t.gp.x - e.players[0].x, t.gp.z - e.players[0].z) > 1.3) {
        let p = n.project(t.gp.x, t.gp.y + 2.2, t.gp.z);
        p && i.text("내 최고 기록", p[0], p[1], 19, { al: "center", w: 800, c: "#9fe6ff" });
      }
      let c = Hn[t.i],
        u = t.time + t.pen;
      (n.pen !== t.pen && ((n.pg = t.pen < (n.pen || 0)), (n.pen = t.pen), (n.ph = 1)),
        (n.ph = (n.ph || 0) * Math.exp(-s * 3)),
        i.slab(a - 120 * r, 28 * r, 240 * r, 64 * r, "rgba(18,20,42,.90)"),
        i.text(Math.max(0, t.done ? t.score : u).toFixed(2), a, 62 * r, 46, {
          al: "center",
          w: 900,
          skew: 1,
          c: n.ph > 0.3 && n.pg ? te : n.ph > 0.3 && t.pen > 0 ? "#ff7a7a" : "#fff",
          scale: 1 + n.ph * 0.25,
        }));
      let d = Hn.length - 1;
      i.slab(a - (d * 15 + 14) * r, 98 * r, (d * 30 + 28) * r, 28 * r, "rgba(10,11,26,.82)", 1, 4);
      for (let p = 1; p <= d; p++) {
        let m = a + (p - (d + 1) / 2) * 30 * r;
        ((i.g.fillStyle = p < t.i ? te : p === t.i ? "#ff7a18" : "rgba(255,255,255,.22)"),
          i.g.beginPath(),
          i.g.arc(m, 112 * r, (Hn[p].k.length > 1 ? 9 : 6) * r, 0, 7),
          i.g.fill());
      }
      if (c && !t.done) {
        let p = c.k === "dunk",
          m = n.project(c.x, p ? 3.75 : 3.05, c.z),
          x = 90 * r,
          g = m ? tt(m[0], x, o - x) : c.x > e.players[0].x ? o - x : x,
          f = m ? tt(m[1], 150 * r, l - 190 * r) : l * 0.5,
          y = !m || Math.abs(g - m[0]) > 2,
          v = c.k === "shot" ? "3점슛" : p ? "덩크!" : c.k;
        (i.slab(g - 44 * r, f - 34 * r, 88 * r, 68 * r, "#ff7a18", 1, 6),
          i.text(y ? (g < o / 2 ? "← " : "") + v + (g < o / 2 ? "" : " →") : v, g, f + 2 * r, v.length > 1 ? 24 : 42, {
            al: "center",
            w: 900,
            skew: 1,
          }),
          i.text(
            c.k === "shot"
              ? "빛나는 자리에서 Space를 눌렀다 떼기"
              : p
                ? "골대로 달려가 Space! 덩크로 끝내면 1초를 깎아 줘요"
                : `Shift+WASD로 달리다가 문 앞에서 ${c.k}`,
            a,
            l - 128 * r,
            25,
            { al: "center", w: 800 },
          ));
      }
    }
    if (t.k === "three") {
      (Lp(i, t.time, a, 58 * r),
        i.slab(a - 250 * r, 30 * r, 176 * r, 56 * r, "rgba(8,9,20,.82)"),
        i.text(String(t.score), a - 162 * r, 60 * r, 44, {
          al: "center",
          w: 900,
          skew: 1,
          scale: 1 + n.bump * 0.5,
          c: n.bump > 0.1 ? Nt : "#fff",
        }),
        i.slab(a + 74 * r, 30 * r, 176 * r, 56 * r, "rgba(8,9,20,.82)"),
        i.text(t.streak > 1 ? `${t.streak}연속` : "연속 0", a + 162 * r, 60 * r, 26, {
          al: "center",
          w: 800,
          skew: 1,
          c: t.streak >= 3 ? "#ff8a3c" : "#c7cee2",
        }));
      let c = 126 * r,
        u = a - c * 2.5;
      (t.res.forEach((h, d) => {
        let p = u + d * c,
          m = d === t.i && t.state !== "end";
        i.slab(p + 5 * r, 100 * r, c - 12 * r, 30 * r, m ? "rgba(255,210,63,.24)" : "rgba(8,9,20,.62)", 1, 4);
        for (let x = 0; x < 5; x++) {
          let g = i.g;
          (g.beginPath(),
            g.arc(p + (22 + x * 20) * r, 115 * r, (x === 4 ? 8 : 6.5) * r, 0, 7),
            (g.fillStyle =
              h[x] === 1
                ? x === 4
                  ? Nt
                  : te
                : h[x] === -1
                  ? "#ff4a5a"
                  : h[x] === 0
                    ? "#fff"
                    : x === 4
                      ? "rgba(255,210,63,.35)"
                      : "rgba(255,255,255,.22)"),
            g.fill());
        }
      }),
        i.text(
          t.state === "go" ? "빛나는 자리로 달려가세요 (WASD)" : t.state === "shoot" ? "Space를 꾹 눌렀다가 초록 칸에서 떼기" : "",
          a,
          l - 56 * r,
          25,
          { al: "center", w: 800 },
        ));
    }
    if (t.k === "dunk") {
      (t.state === "play" && Lp(i, t.time, a, 58 * r),
        i.slab(a - 330 * r, 30 * r, 250 * r, 56 * r, "rgba(8,9,20,.82)"),
        i.text(`덩크 ${Math.min(3, t.round + 1)} / 3`, a - 205 * r, 59 * r, 28, { al: "center", w: 900, skew: 1 }),
        i.slab(a + 80 * r, 30 * r, 250 * r, 56 * r, "rgba(8,9,20,.82)"),
        i.text(`합계 ${t.score}`, a + 205 * r, 59 * r, 30, { al: "center", w: 900, skew: 1, c: Nt }));
      let c = e.players[0],
        u = c.act;
      if (t.state === "play") {
        let h = Object.keys(Pn),
          d = h.indexOf(t.pick),
          p = l - 132 * r;
        for (let m = -2; m <= 2; m++) {
          let x = h[(d + m + h.length) % h.length],
            g = 230 * r,
            f = a + m * (g + 14 * r) - g / 2,
            y = t.used.includes(x);
          f < -g ||
            f > o ||
            (i.slab(f, p, g, 64 * r, m ? "rgba(9,10,24,.72)" : Vt, m ? 0.9 : 0.95, 8),
            i.text(Pn[x].replace(" 덩크", ""), f + g / 2, p + 23 * r, m ? 20 : 24, { al: "center", w: 900, c: y ? "#ffb0b8" : "#fff" }),
            i.text(y ? "이미 함 (감점)" : `어려움 ${_u[x].toFixed(1)}`, f + g / 2, p + 48 * r, 16, {
              al: "center",
              w: 700,
              c: m ? "#aeb6cc" : "#ffe3f0",
            }));
        }
        i.text(
          "← → 덩크 고르기    드리블 기술을 먼저 하면 점수가 올라요    Shift+W로 달려들며 Space, 고리가 겹칠 때 Space 한 번 더",
          a,
          l - 40 * r,
          20,
          { al: "center", w: 700, c: "#dfe5f3" },
        );
        for (let m = 0; m < 3; m++)
          ((i.g.fillStyle = m < 3 - t.tries ? te : "rgba(255,255,255,.2)"),
            i.g.beginPath(),
            i.g.arc(a + (m - 1) * 24 * r, 104 * r, 7 * r, 0, 7),
            i.g.fill());
        if (u && u.cat === "dunk" && !u.done) {
          let m = n.project(0, 3.25, 0),
            x = u.tc - 0.03 - u.t,
            g = i.g,
            f = 46 * r,
            y = f + Math.max(0, x) * 330 * r;
          m &&
            (g.save(),
            (g.lineWidth = 11 * r),
            (g.strokeStyle = te),
            (g.shadowColor = te),
            (g.shadowBlur = 20 * r),
            g.beginPath(),
            g.arc(m[0], m[1], f, 0, 7),
            g.stroke(),
            u.hit === void 0 &&
              ((g.lineWidth = 7 * r),
              (g.strokeStyle = Math.abs(x) < 0.035 ? "#fff" : Vt),
              g.beginPath(),
              g.arc(m[0], m[1], y, 0, 7),
              g.stroke()),
            g.restore());
        }
      }
      if (t.state === "judge" && t.full - t.wait > 0.75) {
        let h = 118 * r,
          d = l * 0.8;
        for (let p = 0; p < 5; p++) {
          let m = p < t.shown,
            x = a + (p - 2) * (h + 16 * r),
            g = n.card?.[p] ?? 0,
            f = m ? 1 + 0.5 * Math.max(0, 1 - g / 0.16) : 1;
          (m && ((n.card = n.card || []), (n.card[p] = g + s)),
            i.g.save(),
            i.g.translate(x, d),
            i.g.scale(f, f),
            i.slab(-h / 2, -80 * r, h, 160 * r, m ? "#f6f7fb" : "rgba(9,10,24,.75)", 1, 7),
            m &&
              ((i.g.shadowBlur = 0),
              (i.g.font = `900 ${88 * r}px "Malgun Gothic",sans-serif`),
              (i.g.textAlign = "center"),
              (i.g.textBaseline = "middle"),
              (i.g.fillStyle = t.cards[p] >= 10 ? Vt : "#12141f"),
              i.g.fillText(String(t.cards[p]), 0, 6 * r)),
            i.g.restore());
        }
        t.shown >= 5 &&
          (i.text(`${t.sum}점`, a, d - 134 * r, 76, { al: "center", w: 900, skew: 1, c: t.sum >= 48 ? Nt : "#fff", glow: Vt, blur: 40 }),
          i.text(t.note || (t.sum ? "" : "성공하지 못했어요"), a, d + 116 * r, 26, { al: "center", w: 800 }));
      } else n.card = null;
    }
    if (t.k === "style") {
      (Lp(i, t.time, a, 58 * r),
        i.slab(a - 390 * r, 30 * r, 316 * r, 56 * r, "rgba(8,9,20,.82)"),
        i.text($p(n.show), a - 232 * r, 60 * r, 42, {
          al: "center",
          w: 900,
          skew: 1,
          scale: 1 + n.bump * 0.25,
          c: n.bump > 0.1 ? Nt : "#fff",
        }));
      let c = t.order;
      if (c) {
        let u = a + 74 * r,
          h = 380 * r;
        (i.slab(u, 30 * r, h, 56 * r, "rgba(255,210,63,.94)"),
          i.text(`주문  ${c.ko}`, u + 20 * r, 50 * r, 25, { w: 900, c: "#1a1405" }),
          i.text(Hl[c.k] ? `${Hl[c.k]} 키` : "골대로 가서 Space", u + 20 * r, 73 * r, 16, { w: 800, c: "#5c4708" }),
          Cp(i, u, 90 * r, h, 6 * r, c.t / 14, Nt));
      }
      if (t.combo) {
        let u = l - 118 * r,
          h = 1;
        (i.slab(a - 262 * r, u - 52 * r, 524 * r, 122 * r, "rgba(8,9,20,.74)", 1, 8),
          i.text(`x${t.mult}`, a - 176 * r, u, 74, {
            al: "center",
            w: 900,
            skew: 1,
            a: h,
            c: t.mult >= 7 ? Vt : t.mult >= 4 ? Nt : _e,
            glow: t.mult >= 7 ? Vt : _e,
            blur: 30,
            scale: 1 + (n.m = (n.m || 0) * Math.exp(-s * 9)) * 0.5,
          }),
          i.text($p(t.pot), a - 100 * r, u - 8 * r, 48, { w: 900, skew: 1 }),
          i.text(`${t.combo}콤보, 골을 넣으면 챙겨요`, a - 98 * r, u + 32 * r, 20, { w: 700, c: "#c7cee2" }),
          Cp(i, a - 220 * r, u + 56 * r, 440 * r, 9 * r, t.life, t.life < 0.3 ? "#ff5a5a" : te));
      } else i.text("Q E R F C X V Z로 콤보를 쌓고 Space로 마무리하세요", a, l - 128 * r, 25, { al: "center", w: 800 });
    }
    if (t.k === "copy") {
      (i.slab(a - 330 * r, 28 * r, 200 * r, 52 * r, "rgba(8,9,20,.82)"),
        i.text(`${t.round}단계`, a - 230 * r, 55 * r, 30, { al: "center", w: 900, skew: 1, c: te }));
      for (let d = 0; d < 3; d++)
        ((i.g.fillStyle = d < t.lives ? Vt : "rgba(255,255,255,.18)"),
          i.g.beginPath(),
          i.g.arc(a + (190 + d * 38) * r, 54 * r, 13 * r, 0, 7),
          i.g.fill());
      let c = t.seq.length,
        u = Math.min(190 * r, (o - 80 * r) / c - 10 * r),
        h = 112 * r;
      (t.seq.forEach((d, p) => {
        let m = a + (p - (c - 1) / 2) * (u + 10 * r) - u / 2,
          x = p < t.at,
          g = p === t.at && t.state === "do";
        (i.slab(
          m,
          h,
          u,
          104 * r,
          t.state === "miss" && p === t.at ? "rgba(200,30,50,.92)" : x ? "rgba(30,150,90,.90)" : g ? Vt : "rgba(9,10,24,.78)",
          1,
          5,
        ),
          i.text(Hl[d], m + u / 2, h + 40 * r, c > 6 ? 27 : 36, { al: "center", w: 900 }),
          i.text(Fn[d].ko.replace("크로스오버", "크로스").replace("헤지테이션", "헤지"), m + u / 2, h + 80 * r, c > 6 ? 14 : 18, {
            al: "center",
            w: 700,
            c: x || g ? "#fff" : "#aeb6cc",
          }));
      }),
        Cp(i, a - 300 * r, h + 120 * r, 600 * r, 10 * r, t.time / t.full, t.time < 2 ? "#ff5a5a" : te));
    }
    if (t.count > 0) {
      let c = Math.ceil(t.count),
        u = c - t.count;
      (i.text(String(c), a, l * 0.4, 220, {
        al: "center",
        w: 900,
        skew: 1,
        scale: 1.5 - u * 0.6,
        a: 1 - V(0.7, 1, u),
        glow: t.M.c,
        blur: 60,
      }),
        i.text(t.M.ko, a, l * 0.4 - 170 * r, 54, { al: "center", w: 900, skew: 1, c: t.M.c }),
        C1(i, t.M.d, a, l * 0.4 + 160 * r, 900 * r, 27, 38));
    }
  }
  function $1(i, t, e, n, s, r, o, l, a) {
    (i.shade(0.66), (e.r = (e.r || 0) + n));
    let c = i.k,
      u = i.w / 2,
      h = Math.max(90 * c, i.h / 2 - 330 * c),
      d = e.r;
    i.text(t.M.ko, u, h, 46, { al: "center", w: 900, skew: 1, c: t.M.c });
    let p = tt(d / 0.9),
      m = t.score * (1 - (1 - p) ** 3);
    i.text(wu(t.M, t.M.low ? t.score : m) + t.M.unit, u, h + 104 * c, 112, { al: "center", w: 900, skew: 1, glow: t.M.c, blur: 50 });
    for (let g = 0; g < 3; g++) {
      let f = tt((d - 1 - g * 0.32) / 0.16),
        y = g < t.stars && f > 0;
      (Bl(i, u + (g - 1) * 118 * c, h + 226 * c, 44 * c, y, y ? 1 + (1 - f) * 1.4 : 1),
        i.text($p(t.M.stars[g]) + (t.M.unit || ""), u + (g - 1) * 118 * c, h + 290 * c, 18, { al: "center", w: 700, c: "#aeb6cc" }));
    }
    i.text(r ? "새 최고 기록!" : `최고 ${wu(t.M, s)}${t.M.unit}`, u, h + 334 * c, 30, {
      al: "center",
      w: 900,
      c: r ? Nt : "#dfe5f3",
      scale: r ? 1 + 0.05 * Math.sin(d * 7) : 1,
    });
    let x =
      t.k === "race"
        ? `벌칙 ${Math.max(0, t.pen + (t.slam ? 1 : 0))}초${t.slam ? ", 덩크로 끝내 1초 깎음" : ""}`
        : t.k === "three"
          ? `가장 길게 ${t.best}연속`
          : t.k === "style"
            ? `가장 긴 콤보 ${t.bestCombo}`
            : t.k === "dunk"
              ? t.rounds.map((g) => (g.k ? `${Pn[g.k].replace(" 덩크", "")} ${g.sum}` : "실패 0")).join("    ")
              : `${t.score}단계까지 성공`;
    (i.text(x, u, h + 376 * c, 22, { al: "center", w: 700, c: "#c7cee2" }),
      a && i.text(`새로 열림: ${a}`, u, h + 416 * c, 26, { al: "center", w: 900, c: te }),
      o.forEach((g, f) => i.button(g.id, g.s, u - 200 * c, h + (450 + f * 66) * c, 400 * c, 56 * c, f === l, g.sub)));
  }
  // 선수와 공 고르기
  function D1(i, t, e, n, s, r) {
    let o = i.k,
      g = i.g,
      l = 70 * o,
      wide = i.w > i.h;
    g.fillStyle = wide
      ? grad(g, 0, 0, i.w * 0.66, 0, [0, "rgba(3,9,20,.90)"], [0.7, "rgba(3,9,20,.58)"], [1, "rgba(3,9,20,0)"])
      : grad(g, 0, 0, 0, i.h, [0, "rgba(3,9,20,.90)"], [0.7, "rgba(3,9,20,.60)"], [1, "rgba(3,9,20,.35)"]);
    g.fillRect(0, 0, i.w, i.h);
    (i.text("선수 선택", l, 78 * o, 58, { w: 900, skew: 1, plain: 1 }),
      Bl(i, l + 290 * o, 76 * o, 18 * o, !0),
      i.text(`${r} / ${Tn.length * 3}`, l + 318 * o, 78 * o, 28, { w: 900, plain: 1 }));
    let a = (c, u, h, d, cols, w, hh) => {
      (i.text(c, l, h, 26, { w: 900, skew: 1, c: _e, plain: 1 }),
        u.forEach((p, m) => {
          let x = l + (m % cols) * (w + 14 * o),
            y = h + 26 * o + Math.floor(m / cols) * (hh + 14 * o),
            ok = r >= p.need,
            on = n[d] === m,
            hov = s[0] === d && s[1] === m;
          g.save();
          para(g, x, y, w, hh, 5 * o);
          g.fillStyle = d ? "rgba(12,24,42,.90)" : grad(g, 0, y, 0, y + hh, [0, p.base], [1, "#0a1424"]);
          g.fill();
          g.save();
          g.clip();
          g.globalAlpha = ok ? 1 : 0.28;
          if (d) {
            g.beginPath();
            g.arc(x + w / 2, y + hh * 0.4, hh * 0.25, 0, 7);
            g.fillStyle = p.base;
            g.fill();
            g.lineWidth = 5 * o;
            g.strokeStyle = p.trim;
            g.stroke();
          } else headshot(g, p.who, x + (w - hh * 0.86) / 2, y, hh * 0.86, 0, "rgba(0,0,0,0)");
          g.globalAlpha = 1;
          g.fillStyle = grad(g, 0, y + hh * 0.55, 0, y + hh, [0, "rgba(4,10,20,0)"], [0.6, "rgba(4,10,20,.86)"], [1, "rgba(4,10,20,.95)"]);
          g.fillRect(x - 6 * o, y + hh * 0.5, w + 12 * o, hh * 0.5 + 1);
          g.restore();
          para(g, x, y, w, hh, 5 * o);
          g.lineWidth = (on ? 5 : hov ? 4 : 1.5) * o;
          g.strokeStyle = on ? HOT : hov ? "#fff" : "rgba(168,200,236,.38)";
          g.stroke();
          g.restore();
          ok
            ? (i.text(p.ko, x + w / 2, y + hh - 18 * o, d ? 16 : 21, { al: "center", w: 900, plain: 1 }),
              d || i.text(p.num, x + 12 * o, y + 20 * o, 24, { w: 900, c: p.base === "#f1efe8" ? p.ink : "#fff", plain: 1 }),
              p.tag && ((g.fillStyle = HOT), para(g, x + w - (o < 0.6 ? 50 : 74) * o, y + 5 * o, (o < 0.6 ? 46 : 70) * o, 22 * o, 3 * o), g.fill(), i.text(o < 0.6 ? p.tag.slice(0, 2) : p.tag, x + w - (o < 0.6 ? 27 : 39) * o, y + 17 * o, 14, { al: "center", w: 900, plain: 1 })))
            : (Bl(i, x + w / 2 - 14 * o, y + hh - 20 * o, 9 * o, !0), i.text(String(p.need), x + w / 2 + 4 * o, y + hh - 18 * o, 21, { w: 900, plain: 1 }));
          i.hits.push({ id: `${d ? "b" : "k"}${m}`, x, y, w, h: hh });
        }));
    };
    let hh = Math.min(158 * o, (i.h - 480 * o) / 2);
    (a("선수", t, 142 * o, 0, 5, 124 * o, hh),
      a("공", e, 142 * o + 2 * hh + 78 * o, 1, 5, 115 * o, 100 * o),
      i.button("back", "돌아가기", l, i.h - 92 * o, 240 * o, 56 * o, s[0] === 2),
      i.text(i.pad ? "별은 컴퓨터에서 도전 모드로 모아요" : "화살표로 고르고 Enter로 정하기. 별을 모으면 열려요", l + 280 * o, i.h - 62 * o, 18, { w: 600, c: "#c3d1e2", plain: 1 }));
  }
