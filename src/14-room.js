  var Ea = () => {
      let i = new Uint32Array(6);
      return (crypto.getRandomValues(i), [...i].map((t) => t % 10).join(""));
    },
    Uu = (i) =>
      String(i || "")
        .replace(/[^0-9]/g, "")
        .slice(0, 6);
  var Ta = null,
    Iu = null;
  async function Fp() {
    if (Ta) return Ta;
    if (window.claude && window.claude.use) return (Ta = "claude");
    if (/^https?:$/.test(location.protocol) && !/github\.io$/.test(location.hostname))
      try {
        let i = await fetch("court-room", { cache: "no-store" });
        if (i.ok) {
          let t = await i.json();
          if (t && t.court) return ((Iu = t), (Ta = "ws"));
        }
      } catch {}
    return (Ta = window.WebSocket && window.Peer ? "free" : "none");
  }
  // 계정 없이 들어오는 주소. 클로드 화면에서는 이 주소를 친구에게 안내한다
  var FREE_URL = "https://qkraldzl.github.io/Basketball/";
  function tx(i) {
    if (Ta === "free") return (/^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, "") : FREE_URL) + "#" + i;
    return Ta === "ws"
      ? (/^(localhost|127\.|\[::1\])/.test(location.hostname) && Iu.lan && Iu.lan[0] ? Iu.lan[0] : location.origin) + "/#" + i
      : FREE_URL + "#" + i;
  }
  async function ex(i, t) {
    let e = await Fp();
    return e === "free" ? freeRoom(i, t) : e === "ws" ? Lw(i, t) : e === "claude" ? $w(i, t) : (t.fail("offline"), null);
  }
  function Lw(i, t) {
    let e = "p" + Ea() + Ea(),
      n = new Map(),
      s,
      r = !1,
      o = 0,
      l = {},
      a = null,
      c = 0,
      u = () => {
        ((c = 0), a && s && s.readyState === 1 && (s.send(JSON.stringify({ f: a })), (a = null)));
      },
      h = () => {
        ((s = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/court`)),
          (s.onopen = () => {
            ((o = 0), s.send(JSON.stringify({ code: i, id: e, f: l })), (a = null));
          }),
          (s.onmessage = (d) => {
            let p;
            try {
              p = JSON.parse(d.data);
            } catch {
              return;
            }
            if (p.full) {
              ((r = !0), s.close(), t.fail("full"));
              return;
            }
            if (p.all) {
              n.clear();
              for (let m of p.all) m.id !== e && n.set(m.id, m.f);
            } else if (p.out) n.delete(p.out);
            else if (p.id && p.id !== e) n.set(p.id, { ...n.get(p.id), ...p.f });
            else return;
            t.peers([...n].map(([m, x]) => ({ id: m, f: x })));
          }),
          (s.onclose = () => {
            r || (++o > 12 ? ((r = !0), t.fail("lost")) : setTimeout(h, 600));
          }));
      };
    return (
      h(),
      {
        id: e,
        put(d) {
          (Object.assign(l, d), (a = { ...a, ...d }), c || (c = setTimeout(u, 0)));
        },
        close() {
          r = !0;
          try {
            s.close();
          } catch {}
        },
      }
    );
  }
  async function $w(i, t) {
    let e,
      n = null,
      s = () => {},
      r = !1,
      o = 0,
      l = {};
    try {
      e = await window.claude.use("room");
    } catch {
      e = null;
    }
    if (!e) return (t.fail("signin"), null);
    let a = async () => {
        let u = await e.join("court-" + i);
        if (r) {
          u.leave().catch(() => {});
          return;
        }
        ((n = u),
          (o = 0),
          Object.keys(l).length && u.presence(l).catch(() => {}),
          (s = u.onPeers(
            ({ peers: h }) => {
              !r &&
                n === u &&
                t.peers(h.filter((d) => !d.sameTab && d.kind === "viewer").map((d) => ({ id: d.peer, f: d.presence || {} })));
            },
            () => {
              !r && n === u && ((n = null), c());
            },
          )));
      },
      c = () => {
        if (!r) {
          if (++o > 12) {
            ((r = !0), t.fail("lost"));
            return;
          }
          setTimeout(() => {
            r || a().catch(c);
          }, 1500);
        }
      };
    try {
      await a();
    } catch (u) {
      return ((r = !0), t.fail(u && u.code === "limit_reached" ? "full" : "signin"), null);
    }
    return {
      put(u) {
        (Object.assign(l, u), n && n.presence(u).catch(() => {}));
      },
      close() {
        if (!r) {
          r = !0;
          try {
            s();
          } catch {}
          n && n.leave().catch(() => {});
        }
      },
    };
  }
  var xo = (i) => typeof i == "number" && Number.isFinite(i),
    yo = () => performance.now(),
    Np = {
      signin: "클로드 계정 없이 하려면 qkraldzl.github.io/Basketball 에서 열어 주세요",
      offline: "이 화면에서는 친구와 이을 수 없어요. 공유한 링크로 열어 주세요",
      full: "방이 다 찼어요",
      none: "그 번호의 방이 없어요. 친구가 방을 열어 두었는지 봐 주세요",
      lost: "연결이 끊겼어요",
      net: "인터넷에 이어지지 않아요. 와이파이나 데이터를 확인하고 다시 열어 주세요",
      gone: "친구가 나갔어요",
    },
    Pu = class {
      constructor({ n: t, code: e = "", kit: n = 0, kits: s = 1, court: c = "hangang", meet: mt = !1, host: ho = !1 }) {
        if (
          ((this.n = t),
          (this.meet = mt && t === 2),
          (this.flip = ""),
          (this.wt = 6e3 + Math.random() * 4e3),
          (this.host = !e || ho),
          (this.code = e || Ea()),
          (this.kit = n),
          (this.kits = s),
          (this.court = zl[c] ? c : "hangang"),
          (this.state = "open"),
          (this.why = ""),
          (this.net = null),
          (this.link = ""),
          (this.seats = Array(t).fill(null)),
          (this.me = 0),
          (this.match = null),
          (this.guests = new Map()),
          (this.boss = null),
          (this.t0 = yo()),
          (this.beat = 0),
          (this.again = !1),
          (this.mateAgain = !1),
          (this.rn = 0),
          (this.solo = !1),
          (this.uid = "u" + Ea() + Ea()),
          e)
        )
          try {
            let r = JSON.parse(sessionStorage.getItem("court-me") || "null");
            r && r.c === e && /^u\d{12}$/.test(r.u)
              ? (this.uid = r.u)
              : sessionStorage.setItem("court-me", JSON.stringify({ c: e, u: this.uid }));
          } catch {}
        ((this.seen0 = yo()), (this.lt = yo()), this.host && (this.seats[0] = { id: "h", kit: n }), this.open());
      }
      async open() {
        let t = await Fp();
        if (this.state === "dead") return;
        if (t === "none" || t === "claude") {
          if (this.host && this.n === 6) {
            ((this.solo = !0), (this.state = "wait"));
            return;
          }
          this.fail("offline");
          return;
        }
        let e = await ex(this.code, { peers: (n) => this.peers(n), fail: (n) => this.fail(n), host: this.host });
        if (e) {
          if (this.state === "dead") {
            e.close();
            return;
          }
          ((this.net = e),
            (this.link = tx((this.meet ? "m" : "") + this.code)),
            (this.state = "wait"),
            (this.t0 = yo()),
            e.put(this.host ? { nc: 1, u: this.uid, h: 1, b: 0, mt: this.meet ? 1 : 0 } : { nc: 1, u: this.uid, h: 0, k: this.kit, w: -1, r: 0, b: 0 }),
            this.host && this.show());
        }
      }
      fail(t) {
        if (this.state !== "dead") {
          if (this.host && this.n === 6 && t !== "gone") {
            ((this.solo = !0),
              this.state === "open" && (this.state = "wait"),
              (this.why = Np[t]),
              this.net && (this.net.close(), (this.net = null)));
            for (let e of [...this.guests.keys()]) this.drop(e);
            return;
          }
          ((this.why = Np[t] || Np.lost), (this.failed = t), this.close(), (this.state = "dead"));
        }
      }
      close() {
        ((this.state = "dead"), this.net && this.net.close(), (this.net = null), this.ear && this.ear.close && this.ear.close());
      }
      show() {
        this.net &&
          this.host &&
          this.net.put({
            L: { n: this.n, c: this.court, on: this.match ? 1 : 0, s: this.seats.map((t) => (t ? [t.id === "h" ? "h" : t.id, t.kit | 0] : 0)) },
          });
      }
      peers(t) {
        if (this.state === "dead") return;
        let e = yo(),
          n = new Map();
        for (let { f: r } of t)
          if (r && r.nc === 1 && typeof r.u == "string" && /^u\d{12}$/.test(r.u) && r.u !== this.uid) {
            let o = n.get(r.u);
            (!o || (xo(r.b) ? r.b : 0) >= (xo(o.b) ? o.b : 0)) && n.set(r.u, r);
          }
        let s = [...n].map(([r, o]) => ({ id: r, f: o }));
        if (this.host) {
          // 만남 링크로 둘 다 방장이 됐으면 번호가 큰 쪽이 손님으로 바꾼다
          for (let { id: o, f: l } of s) {
            if (!l || l.nc !== 1 || l.h) continue;
            let a = this.guests.get(o);
            if (!a) {
              if (((a = { id: o, b: -1, at: e, w: -1, r: 0 }), !this.sit(o, l))) continue;
              (this.guests.set(o, a),
                this.show(),
                (this.news = "in"),
                this.match && (this.match.seat(this.seats), this.match.S.phase === "over" && (a.r = l.r | 0)));
            }
            l.b !== a.b && ((a.b = l.b), (a.at = e));
            let c = xo(l.k) && l.k >= 0 && l.k < this.kits ? l.k | 0 : 0,
              u = this.seats.find((h) => h && h.id === o);
            (u && u.kit !== c && ((u.kit = c), this.show()),
              !this.match && xo(l.w) && l.w !== a.w && ((a.w = l.w), this.move(o, l.w | 0)),
              xo(l.r) && l.r !== a.r && ((a.r = l.r), (this.mateAgain = !0)),
              this.match && l.i && l.i !== a.last && ((a.last = l.i), this.match.input(o, l.i)));
          }
          let r = new Set(s.map((o) => o.id));
          for (let o of this.guests.values()) r.has(o.id) ? (o.out = 0) : (o.out ||= e);
        } else {
          let r = this.boss
            ? s.find((a) => a.id === this.boss)
            : s.filter((a) => a.f && a.f.h === 1).sort((a, c) => (a.id < c.id ? -1 : 1))[0];
          if (!r) {
            this.out ||= e;
            return;
          }
          ((this.out = 0), (this.boss = r.id));
          let o = r.f;
          o.b !== this.hb && ((this.hb = o.b), (this.at = e));
          let l = o.L;
          if (l && Array.isArray(l.s) && (l.n === 2 || l.n === 6) && l.s.length === l.n) {
            ((this.n = l.n),
              typeof l.c == "string" && Object.hasOwn(zl, l.c) && (this.court = l.c),
              (this.seats = l.s.map((c) =>
                Array.isArray(c) && typeof c[0] == "string"
                  ? { id: c[0], kit: xo(c[1]) && c[1] >= 0 && c[1] < this.kits ? c[1] | 0 : 0 }
                  : null,
              )));
            let a = this.seats.findIndex((c) => c && c.id === this.uid);
            if (a >= 0)
              (this.state === "wait" && (this.state = "in"),
                (a !== this.me || !this.sat) && ((this.me = a), (this.sat = !0), this.match && (this.match = null)));
            else if (this.sat) {
              this.fail("gone");
              return;
            } else if (this.seats.every(Boolean)) {
              this.fail("full");
              return;
            }
          }
          o.g &&
            this.sat &&
            o.g !== this.lastG &&
            ((this.lastG = o.g),
            this.match || (this.match = new Au({ n: this.n, me: this.me, send: (a) => this.net && this.net.put({ i: a }) })),
            this.match.take(o.g));
        }
      }
      sit(t, e) {
        let n = this.n === 2 ? [1] : [1, 3, 4, 2, 5],
          s = n.find((r) => !this.seats[r]);
        return s === void 0 ? !1 : ((this.seats[s] = { id: t, kit: xo(e.k) && e.k >= 0 && e.k < this.kits ? e.k | 0 : 0 }), !0);
      }
      move(t, e) {
        if (!(e >= 0 && e < this.n) || this.seats[e] || this.match) return;
        let n = this.seats.findIndex((s) => s && s.id === t);
        n < 0 || ((this.seats[e] = this.seats[n]), (this.seats[n] = null), t === "h" && (this.me = e), this.show());
      }
      pick(t) {
        this.n !== 6 || this.match || (this.host ? this.move("h", t) : this.net && this.net.put({ w: t }));
      }
      drop(t) {
        let e = this.seats.findIndex((n) => n && n.id === t);
        (e >= 0 && (this.seats[e] = null),
          this.guests.delete(t),
          this.n === 2
            ? this.match
              ? this.fail("gone")
              : this.show()
            : (this.match && this.match.seat(this.seats), this.show(), (this.news = "out")));
      }
      begin() {
        return !this.host || (this.n === 2 && !this.seats[1])
          ? !1
          : ((this.again = this.mateAgain = !1),
            (this.match = new Ru({
              n: this.n,
              seats: this.seats,
              seed: (Math.random() * 1e9) | 0,
              first: this.n === 2 ? this.rn++ % 2 : (this.rn++ % 2) * 3,
              send: (t) => this.net && this.net.put({ g: t }),
            })),
            this.show(),
            !0);
      }
      more() {
        ((this.again = !0), !this.host && this.net && this.net.put({ r: ++this.rn }));
      }
      tick() {
        this.match && seatStats(this.match, this.seats);
        if (this.state === "dead" || !this.net) return;
        let t = yo();
        // 방장끼리는 서로 못 들으므로, 만남 링크의 방장은 혼자 있는 동안 손님 귀로도 듣는다
        if (this.meet && this.host && Ta === "free") {
          if (!this.ear && !this.guests.size && !this.match) {
            let o = { host: !1, fail() {}, peers: (l) => {
              this.host && !this.guests.size && !this.match && l.some(({ f: a }) => a && a.nc === 1 && a.h === 1 && typeof a.u == "string" && a.u !== this.uid && (!a.mt || a.u < this.uid)) && (this.flip = "guest");
            } };
            ((this.ear = 1), Promise.resolve(freeRoom(this.code, o)).then((l) => { this.state === "dead" || this.guests.size ? l && l.close() : (this.ear = l || 1); }));
          } else if (this.ear && this.ear.close && this.guests.size) (this.ear.close(), (this.ear = 2));
        }
        this.meet && !this.host && !this.match && !this.boss && this.state === "wait" && t - this.t0 > this.wt && (this.flip = "host");
        let e = t - this.lt > 1500,
          n = this.match ? 4e4 : 6e3;
        if (((this.lt = t), e)) {
          for (let s of this.guests.values()) ((s.at = t), s.out && (s.out = t));
          ((this.at = t), this.out && (this.out = t));
        }
        if ((t - (this.bt || 0) > 900 && ((this.bt = t), this.net.put({ b: ++this.beat })), this.host))
          for (let s of [...this.guests.values()]) ((s.out && t - s.out > n) || t - s.at > 4e4) && this.drop(s.id);
        else
          this.boss &&
            ((this.out && t - this.out > n) || t - this.at > 4e4) &&
            (this.match ? this.fail("gone") : ((this.boss = null), (this.sat = !1), (this.out = 0), (this.state = "wait"), (this.t0 = t)));
      }
      // 방장이 고른 코트
      get map() {
        return this.court;
      }
      get slow() {
        return !this.host && this.state === "wait" && yo() - this.t0 > 6e3;
      }
      get quiet() {
        return this.match && (this.host ? this.match.wait : this.match.late > 120);
      }
    };
