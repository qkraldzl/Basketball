  var cx = (i) => document.getElementById(i),
    hr = (i = 0, t = 0, e = 0) => new D(i, t, e),
    Is = cx("gl"),
    Z = new du(cx("ui")),
    Aa = new URLSearchParams(location.search),
    rn = {
      get(i, t) {
        try {
          return JSON.parse(localStorage.getItem("neoncourt." + i)) ?? t;
        } catch {
          return t;
        }
      },
      set(i, t) {
        if (!Aa.has("test"))
          try {
            localStorage.setItem("neoncourt." + i, JSON.stringify(t));
          } catch {}
      },
    },
    qe = mu(),
    xt = null,
    mn = 0,
    ar = null,
    Kl = 0,
    Yp = 0,
    Ur = "",
    hx = "",
    Ke = new pu(),
    Nu = new Map();
  Z.pad = qe;
  var t0 = (i) =>
    i
      ? { low: !0, msaa: 0, shadow: 1024, refl: 0.3, rain: 500, dpr: 1 }
      : { low: !0, msaa: 4, shadow: 1024, refl: 0.35, rain: 700, dpr: 1.35 };
  qe && rn.get("boot", 0) && rn.set("low", !0);
  var fi = qe
      ? t0(rn.get("low", !1))
      : rn.get("low", !1)
        ? { low: !0, msaa: 0, shadow: 1024, refl: 0.35, rain: 700, dpr: 1 }
        : { low: !1, msaa: 4, shadow: 2048, refl: 0.5, rain: 1500, dpr: 1.5 },
    PNAME = ["제이 콜린스", "말릭 콜", "마커스 리드", "디온 블레이크", "레오 베가", "케이 포터", "테오 레인"],
    // 선수 일곱 명. st = 능력(없으면 보통). three 1이면 3점 슛 전문. who = 얼굴 번호, 같은 사람이 다른 옷을 입을 수도 있다
    wo = [
      { ko: "제이", need: 0, who: 0, base: "#f1efe8", trim: "#143872", ink: "#153882", shoe: "#f3f2ee", glow: "#62edff", back: "JAY", num: "07", leg: -1, lc: "#17233c", wrist: "#f5f4ee" },
      { ko: "말릭", need: 0, who: 1, base: "#4733b1", trim: "#c0afff", ink: "#ffffff", shoe: "#f3f2ee", glow: "#bdadff", back: "COLE", num: "16", sleeve: "R", slc: "#f5f4ee", leg: 1, lc: "#221c35", wrist: "#f5f4ee" },
      { ko: "마커스", need: 0, who: 2, base: "#f05b1a", trim: "#191d2b", ink: "#151928", shoe: "#f3f2ee", glow: "#ff9657", back: "REED", num: "34", sleeve: "L", slc: "#171620", wrist: "#f5f4ee" },
      { ko: "디온", need: 0, who: 3, base: "#171923", trim: "#ff6633", ink: "#fff5e8", shoe: "#f3f2ee", glow: "#ff6633", back: "TIDE", num: "23", leg: -1, lc: "#1b1b22", wrist: "#f5f4ee" },
      { ko: "레오", need: 0, who: 4, base: "#171923", trim: "#ff6633", ink: "#fff5e8", shoe: "#f3f2ee", glow: "#ff6633", back: "VEGA", num: "13", sleeve: "R", slc: "#f5f4ee", wrist: "#f5f4ee" },
      { ko: "케이", need: 0, who: 5, base: "#171923", trim: "#ff6633", ink: "#fff5e8", shoe: "#f3f2ee", glow: "#ff6633", back: "KAY", num: "55", sleeve: "L", slc: "#171620", leg: -1, lc: "#1b1b22", wrist: "#f5f4ee" },
      { ko: "테오", need: 0, who: 6, base: "#123f5e", trim: "#8ff0dc", ink: "#effffb", shoe: "#f3f2ee", glow: "#56f0d0", back: "RAIN", num: "03", sleeve: "R", slc: "#f5f4ee", wrist: "#f5f4ee", st: { three: 1 }, tag: "3점 전문" },
      { ko: "네온 제이", need: 3, who: 0, base: "#10131f", trim: "#ff2d8e", ink: "#f6f7fb", shoe: "#f3f2ee", glow: "#ff2d8e", back: "JAY", num: "07", leg: -1, lc: "#17233c", wrist: "#ff2d8e" },
      { ko: "황금 말릭", need: 8, who: 1, base: "#b98612", trim: "#15120a", ink: "#15120a", shoe: "#f3f2ee", glow: "#ffd23f", back: "COLE", num: "16", sleeve: "R", slc: "#f5f4ee", leg: 1, lc: "#15120a", wrist: "#f5f4ee" },
    ].map((i) => ({ ui: Vt, ...i, name: PNAME[i.who] })),
    Ia = [
      { ko: "가죽", need: 0, base: "#b35a2b", trim: "#241009" },
      { ko: "네온", need: 1, base: "#ff2d8e", trim: "#3a0620" },
      { ko: "하늘", need: 3, base: "#1f6fe8", trim: "#071a3c" },
      { ko: "눈", need: 5, base: "#e9ecf4", trim: "#7a8296" },
      { ko: "황금", need: 9, base: "#f0b21c", trim: "#4a3200" },
    ],
    Fi = null,
    ir = null,
    Ju = null,
    Ow = 0,
    rt = null,
    Ei = {},
    Pe = null,
    Mo = rn.get("best", {}),
    // 테오(6번)를 끼워 넣기 전에 저장된 번호는 한 칸 민다
    Bi = rn.get("wear7", null) || ((b) => [b[0] > 5 ? b[0] + 1 : b[0], b[1]])(rn.get("wear", [0, 0])),
    di = [0, 0],
    Wp = !1,
    ux = "",
    Vu = 0,
    Ua = () => Tn.reduce((i, t) => i + Nl(t.k, Mo[t.k] || 0), 0),
    Sa = () => ["menu", "mode", "select", "locker", "lobby", "enter"].includes(nt) || (nt === "help" && Ou === "menu"),
    Cr = new qr(),
    Zl = new Ks("#b8ff3a", 0, 9, 1.8),
    $r = Aa.get("map") in zl ? Aa.get("map") : rn.get("map2", "hangang"),
    En,
    me,
    es,
    We,
    e0,
    Ni = [],
    pn,
    ot,
    nt = "load",
    fe = 0,
    or = rn.get("marks", {}),
    ki = 0,
    $n = null,
    Pa = !1,
    lr = 0,
    dx = ["기본", "옆", "앞", "낮게"],
    ts = new Set(),
    tn = { move: null, oop: !1, pump: !1, burst: !1, shoot: !1, pass: !1 },
    Gu = { l: !1 },
    re = { kind: "", t: 0, ts: 1 },
    Hu = 0,
    rr = 0,
    qp = 0,
    Si = 1,
    Op = 0,
    vo = 0,
    Ti = null;
  var hn = 0,
    ju = !1,
    fx = 0;
  Is.addEventListener("webglcontextlost", (i) => {
    (i.preventDefault(),
      (ju = !0),
      (fx = performance.now()),
      Ke.clear(),
      document.visibilityState === "visible" && qe && Object.assign(fi, t0(!0)));
  });
  Is.addEventListener("webglcontextrestored", () => {
    setTimeout(() => {
      try {
        (px(), (ju = !1));
      } catch (i) {
        console.error(i);
      }
    }, 0);
  });
  function px() {
    let i = me.kind;
    (f1(Cr), es.dispose(), bakeBall(En, fi.low), (es = new xa(En, fi)), zr(i), tc(), (cr = !0));
  }
  function mx() {
    let i = En.getContext(),
      t = Is.width,
      e = Is.height,
      n = (e * 0.25) | 0,
      s = e >> 1,
      r = new Uint8Array(t * s * 4);
    (me.floor.render(En, me.scene, We, me.hide),
      es.render(me.scene, We, { time: 0 }),
      i.readPixels(0, n, t, s, i.RGBA, i.UNSIGNED_BYTE, r));
    let o = 0;
    for (let l = 0; l < r.length; l += 28) (r[l] > 26 || r[l + 1] > 26 || r[l + 2] > 26) && o++;
    return o / (r.length / 28);
  }
  var Ca = 0,
    Zp = [{ msaa: 0 }, { nodepth: !0 }, { byte: !0 }];
  function Xw() {
    for (; !(mx() > 0.01) && Ca < Zp.length;) (Object.assign(fi, Zp[Ca++]), es.dispose(), (es = new xa(En, fi)), tc());
  }
  // 주소 뒤 ?net=h 또는 ?net=g : 3D 없이 친구 연결만 살펴보는 화면
  async function netCheck(side) {
    let el = document.getElementById("say"), code = Uu(location.hash.slice(1)) || "314159", got = new Map(), n = 0, r;
    el.style.cssText += ";inset:0;white-space:pre-line;text-align:left;user-select:text;padding:24px";
    Ta = "free";
    r = await freeRoom(code, { host: side === "h", peers: (l) => { got = new Map(l.map((p) => [p.id, p.f])); }, fail: (e) => (el.textContent = "실패: " + e) });
    r.put({ who: side });
    setInterval(() => {
      r.put({ n: ++n });
      el.textContent = `연결 검사 (${side === "h" ? "방장" : "손님"}, 방 ${code}) ${n}초\n` + r.pipes.map((p) => `${p[1] ? "열림" : "안 열림"}  ${p[0]}`).join("\n") + `\n상대 ${got.size}명, 길: ${r.how || "아직 없음"}\n` + [...got.values()].map((f) => JSON.stringify(f)).join("\n");
    }, 1e3);
  }
  async function Jw() {
    if (Aa.get("net")) return netCheck(Aa.get("net"));
    (qe && (rn.set("boot", 1), addEventListener("pagehide", () => rn.set("boot", 0))),
      tc(),
      await loadLook(),
      Z.begin(),
      Z.loading(0.05, "코트에 불을 켜는 중"),
      await Xp());
    try {
      En = new Zh({ canvas: Is, antialias: !1, powerPreference: "high-performance", stencil: !1 });
    } catch {
      (Z.begin(),
        Z.loading(
          0,
          qe
            ? "3D 화면을 켤 수 없어요. 다른 탭을 닫고 다시 열어 주세요."
            : "이 브라우저에서는 3D 화면을 켤 수 없어요. 크롬이나 엣지에서 열어 주세요.",
        ));
      return;
    }
    ((En.shadowMap.enabled = !0),
      (En.shadowMap.type = nh),
      (En.toneMapping = qi),
      (En.outputColorSpace = Rn),
      (En.info.autoReset = !1),
      (We = new dn(40, 1, 0.12, 240)),
      // 1번 층 = 관중. 바닥 반사 카메라는 이 층을 보지 않아서 한 번만 그린다
      We.layers.enable(1),
      bakeBall(En, fi.low),
      (es = new xa(En, fi)),
      Cr.add(Zl),
      await skyTex().ready,
      await photosReady(),
      zr($r),
      Z.begin(),
      Z.loading(0.45, "선수를 부르는 중"),
      await Xp(),
      (e0 = (await new Yh().parseAsync(Mg.slice().buffer, "")).scene),
      loadPeople(),
      addSkin(e0),
      await pic(SKINS[0]).ready,
      Z.begin(),
      Z.loading(0.75, "공에 바람 넣는 중"),
      await Xp(),
      (pn = new yt(new yn(lt.ballR, 48, 32), mo())),
      (pn.castShadow = !0),
      Cr.add(pn),
      (Pe = new Tu(Cr)),
      (Fi = new Cu(Cr, fi.low)),
      n0(Bi[1]),
      (ar = Ql(Bi[0] in wo ? Bi[0] : 0)),
      La([ar]),
      Cr.add(Dr),
      Hi(),
      tc(),
      r0(0.016, vx(0)),
      Xw(),
      document.getElementById("say")?.remove(),
      qe && setTimeout(() => rn.set("boot", 0), 12e3),
      (nt = "menu"),
      (fe = 0),
      Uu(location.hash.slice(1)).length === 6 && $a(2, Uu(location.hash.slice(1)), isMeet()),
      location.hash === "#duel" && $a(2),
      (Qp = performance.now()),
      requestAnimationFrame(bx));
  }
  var Xp = () =>
      new Promise((i) => {
        let t = !1,
          e = () => {
            t || ((t = !0), i());
          };
        (requestAnimationFrame(e), setTimeout(e, 60));
      }),
    Dr = new yt(
      new Vs(0.4, 0.47, 48).rotateX(-Math.PI / 2),
      new ve({ color: new bt(_e).multiplyScalar(1.9), transparent: !0, opacity: 0.8, depthWrite: !1, blending: wn }),
    );
  Dr.visible = !1;
  // i = 유니폼, t = 입는 사람(비우면 그 유니폼의 주인)
  function Ql(i, t = wo[i].who) {
    let e = i + "/" + t,
      n = Nu.get(e);
    return (n || ((n = Kw(i, Nu.size, t)), Nu.set(e, n)), n);
  }
  function La(i) {
    for (let t of Nu.values()) t.g.visible = !1;
    ((Ni = i),
      i.forEach((t, e) => {
        ((t.i = e), (t.g.visible = !0));
      }));
  }
  // 주소의 #m123456 은 둘 중 먼저 연 사람이 방장이 되는 만남 링크
  var isMeet = () => /^#m\d{6}$/.test(location.hash);
  // 클로드 화면 안에서는 바깥 연결이 모두 막혀 있어서 친구와 이을 수 없다. 웹 주소로 가는 단추를 보여 준다
  function goWeb(code) {
    document.getElementById("web")?.remove();
    let d = document.createElement("div"), url = FREE_URL + (code ? "#m" + code : "#duel");
    d.id = "web";
    d.style.cssText = "position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;background:rgba(5,8,18,.94);color:#fff;font:700 20px/1.6 'Apple SD Gothic Neo','Malgun Gothic',sans-serif;touch-action:auto";
    let p = (s, css) => { let e = document.createElement("div"); e.textContent = s; e.style.cssText = css; d.append(e); };
    p("친구와는 웹 주소에서 해요", "font-size:34px;font-weight:900;line-height:1.3");
    p("이 화면은 바깥과 연결이 막혀 있어요. 아래를 누르면 새 창에서 방이 열리고, 거기서 친구에게 링크를 보내면 돼요.", "max-width:560px;color:#c9d4e6;font-weight:600");
    let a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "친구와 하러 가기";
    a.style.cssText = "display:block;padding:18px 44px;background:#ff5a1f;color:#fff;text-decoration:none;font-size:26px;font-weight:900;border-radius:10px";
    d.append(a);
    p(FREE_URL, "font-size:17px;color:#8fe6ff;user-select:text;-webkit-user-select:text");
    let b = document.createElement("button");
    b.textContent = "돌아가기";
    b.style.cssText = "padding:12px 30px;min-height:44px;background:#1a2740;color:#fff;border:0;border-radius:10px;font:700 18px sans-serif";
    b.onclick = () => d.remove();
    d.append(b);
    for (let k of ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "click"]) d.addEventListener(k, (e) => e.stopPropagation());
    document.body.append(d);
  }
  var inClaude = () => !!(window.claude && window.claude.use);
  // 주소에 방 번호를 남겨 두면, 메신저에 다녀오는 사이 화면이 새로 열려도 같은 방으로 돌아온다
  function pinRoom() {
    try {
      xt && xt.meet && history.replaceState(null, "", location.pathname + location.search + "#m" + xt.code);
    } catch {}
  }
  function $a(i, t = "", mt = !0, ho = !t) {
    if (i === 2 && inClaude()) return goWeb(t);
    (xt && xt.close(),
      Hi(),
      (nt = "lobby"),
      (Yp = 0),
      (Kl = 0),
      (xt = new Pu({ n: i, code: t, kit: Bi[0], kits: wo.length, court: rn.get("duel2", "hangang"), meet: mt, host: ho })),
      pinRoom(),
      zr(xt.map));
  }
  function gx() {
    (xt && xt.close(), (xt = null), (mn = 0), (Dr.visible = !1), Ke.clear());
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
    (zr($r), La([ar]), Hp(ar.g, !1), Hi(), (nt = "menu"), (fe = 0));
  }
  // 3대3에 나올 얼굴: 사람은 고른 선수 그대로, 나머지 자리는 겹치지 않게 컴퓨터가 채운다
  function lineup(seats) {
    let out = Array(6).fill(-1),
      used = new Set();
    seats.forEach((s, r) => {
      let w = s && wo[s.kit] ? wo[s.kit].who : -1;
      w >= 0 && !used.has(w) && ((out[r] = w), used.add(w));
    });
    for (let r = 0; r < 6; r++)
      if (out[r] < 0) {
        let w = [r, 0, 1, 2, 3, 4, 5, 6].find((q) => !used.has(q));
        ((out[r] = w), used.add(w));
      }
    return out;
  }
  function Gw() {
    (zr(xt.map), (mn = xt.me));
    let i = ot.players[mn].tm,
      t = Bi[0],
      e = xt.n === 2 && xt.seats[1 - mn] ? xt.seats[1 - mn].kit : 3,
      who = xt.n === 6 ? lineup(xt.seats) : [];
    (La(
      ot.players.map((s, r) =>
        // 1대1에서 같은 사람을 골랐으면 상대를 다른 선수로, 옷 색만 같으면 다른 색 옷으로 보여 준다
        xt.n === 2 ? (r === mn ? Ql(t) : wo[e].who === wo[t].who ? Ql(t === 3 ? 0 : 3) : Ql(wo[e].base === wo[t].base ? 0 : e, wo[e].who)) : Ql(s.tm === i ? 0 : 3, who[r]),
      ),
    ),
      Ni.forEach((s, r) => {
        (Hp(s.g, fi.low && xt.n === 6), s.snap(ot.players[r]));
      }),
      (rt = null),
      ($n = null),
      (Pa = !1),
      (lr = 0),
      (re.kind = ""),
      (re.after = void 0),
      (Z.pops = []),
      (Z.bump = [0, 0]),
      (Si = 1),
      (cr = !0),
      (vo = 0),
      (Ti = null),
      Ke.clear(),
      (nt = "play"),
      bu(xt.n === 6 ? 108 : 98),
      ct.go(),
      Z.pop("시작!", { big: 1, z: 100, y: 0.34, life: 1 }),
      Dr.material.color.set(_e).multiplyScalar(1.9));
  }
  function jw() {
    if (xt.flip) return $a(xt.n, xt.code, !0, xt.flip === "host");
    if ((xt.tick(), xt.state === "dead")) {
      ((xt.match = null), nt !== "lobby" && nt !== "enter" && ((mn = 0), (Dr.visible = !1), La([ar]), Hi(), (nt = "lobby"), ct.fail()));
      return;
    }
    (xt.news && (xt.news === "in" ? ct.coin(3) : nt === "play" && Z.pop("친구가 나가서 컴퓨터가 대신해요", { c: Nt }), (xt.news = "")),
      nt === "lobby" && me.kind !== xt.map && zr(xt.map),
      xt.host && xt.n === 2 && !xt.match && xt.seats[1] && xt.net ? ((Kl ||= hn + 1.8), hn > Kl && ((Kl = 0), xt.begin())) : (Kl = 0),
      xt.state === "wait" &&
        !xt.match &&
        !xt.host &&
        nt !== "lobby" &&
        nt !== "enter" &&
        ((mn = 0), (Dr.visible = !1), La([ar]), Hi(), (nt = "lobby")),
      nt === "over" && xt.host && xt.again && (xt.n === 6 || xt.mateAgain) && xt.begin());
  }
  function Yl(i) {
    if ((ct.ui(1), i === "back")) {
      if (nt === "enter") {
        nt = xt ? "lobby" : "menu";
        return;
      }
      gx();
      return;
    }
    if (i === "enter") {
      ((Ur = ""), (nt = "enter"));
      return;
    }
    if (i === "go") {
      xt.begin();
      return;
    }
    if (i[0] === "m" && zl[i.slice(1)]) {
      ((xt.court = i.slice(1)), rn.set("duel2", xt.court), xt.show(), (Si = 1), zr(xt.map));
      return;
    }
    if (i[0] === "s") {
      xt.pick(+i.slice(1));
      return;
    }
    if (i === "copy") {
      let t = xt.link,
        e = () => {
          ((Yp = hn + 2.5), ct.coin(4));
        },
        n = () => {
          let s = document.createElement("textarea");
          ((s.value = t), (s.style.cssText = "position:fixed;left:0;top:0;opacity:0"), document.body.append(s), s.select());
          try {
            document.execCommand("copy") && e();
          } catch {}
          s.remove();
        };
      // 휴대폰과 태블릿에서는 카카오톡 같은 앱으로 바로 보내는 창을 연다
      if (qe && Ta === "free" && navigator.share) {
        navigator.share({ title: "네온 코트", text: "나랑 1대1 하자! 누르면 바로 들어와져", url: t }).then(e, (s) => s && s.name === "AbortError" || n());
        return;
      }
      try {
        navigator.clipboard.writeText(t).then(e, n);
      } catch {
        n();
      }
      return;
    }
    i[0] === "d" && (i === "dx" ? (Ur = Ur.slice(0, -1)) : Ur.length < 6 && (Ur += i[1]), Ur.length === 6 && $a(2, Ur, !0, !1));
  }
  var Pe0 = new D();
  // 얼굴 그림의 살색에 맞춰 목, 팔, 다리의 색을 옮긴다
  function skinTone(e) {
    let c = PB.a["c" + e],
      m = [0, 0, 0],
      n = c.length / 3;
    for (let v = 0; v < n; v++) for (let k = 0; k < 3; k++) m[k] += Math.pow(c[v * 3 + k] / 255, 2.2) / n;
    let w = new bt(FTONE[e]);
    return new D(w.r / m[0], w.g / m[1], w.b / m[2]).multiplyScalar(1.12);
  }
  function Kw(i, t, e) {
    let w = wo.find((q) => q.who === e),
      n = { ...wo[i], num: w.num, back: w.back },
      s = bp[e],
      r = l1({ ...n, name: n.back, face: o1(s), tone: skinTone(e) }),
      o = new uu(e0, r, t);
    return (
      (o.mats = r),
      (o.kit = i),
      (o.who = e),
      a1(o.rig, s, fi, n.trim, r.uni),
      Cr.add(o.g),
      (o.onSqueak = () => {
        nt !== "menu" && Math.random() < 0.5 && ct.squeak();
      }),
      o
    );
  }
  function zr(i) {
    ((me = d1(En, fi, Cr, i)), (Zl.intensity = glowBall() ? 9 : 0), Ip(i, me.people), me.floor.size(Is.width, Is.height), pn && n0(Bi[1]));
  }
  var glowBall = () => me.glow && Bi[1] === 1;
  function n0(i) {
    if (glowBall()) {
      let n = c1();
      ((pn.material = n), (pn.castShadow = !1), Pe.skin(n));
      return;
    }
    pn.castShadow = !0;
    let t = Ia[i] || Ia[0],
      e = mo();
    (e.color.set(t.base), i === 4 && ((e.metalness = 0.5), (e.roughness = 0.3)), (pn.material = e), Pe.skin(e));
  }
  function Ww(i) {
    ((ar = Ql(i)), La([ar]), ar.snap(ot.players[0]));
  }
  function Ku(i) {
    (Hi(),
      (ot = uo({ seed: (Math.random() * 1e9) | 0, practice: !0, solo: !0, mode: i })),
      (rt = new Mu(ot, i, { ghost: i === "race" ? rn.get("ghost", null) : null })),
      (Ei = {
        project: (t, e, n) => {
          let s = hr(t, e, n).project(We);
          return s.z < 1 ? [((s.x + 1) / 2) * Z.w, ((1 - s.y) / 2) * Z.h] : null;
        },
      }),
      (ot.events.length = 0),
      Ni[0].snap(ot.players[0]),
      (nt = "play"),
      (Vu = 0),
      (lr = 0),
      i === "three" && Pe.buildRacks(rt.spots),
      i === "race" &&
        (Pe.buildGates(Hn), (Ju = new Du()), (ir ||= new zu(me.scene, e0, Ni[0].g.scale.x)), ir.load((rt.ghost && rt.ghost.k) || null)),
      bu(i === "copy" ? 96 : i === "race" ? 118 : 104),
      ct.count());
  }
  function Hi() {
    ((rt = null),
      (Ue.mv = Ue.hot = 0),
      Pe?.clearRacks(),
      Pe?.spot(0, 0, 0, !1),
      bu(88),
      (ot = uo({ seed: (Math.random() * 1e9) | 0, practice: !0, solo: !0, lite: qe })),
      ($n = null),
      (Ti = null),
      (vo = 0),
      (re.kind = ""),
      (re.after = void 0),
      (ot.free = !0),
      (Ue.st = -9),
      Ni.forEach((i, t) => i.snap(ot.players[t])),
      (Z.pops = []),
      (Si = 1),
      (cr = !0));
  }
  function i0() {
    (Hi(), (ot.free = !1), ($n = zg(ot, qn[ki].k)), Ni[0].snap(ot.players[0]), (Si = 0.6));
  }
  function sx(i) {
    let t = qn[ki].k;
    (or[t] === i ? delete or[t] : (or[t] = i), rn.set("marks", or), ct.ui(1));
  }
  var Wl = {
      KeyQ: "cross",
      KeyE: "behind",
      KeyR: "spin",
      KeyF: "legs",
      KeyC: "hesi",
      KeyX: "step",
      KeyV: "inout",
      KeyZ: "shamgod",
      Digit3: "sizeup",
      Digit4: "stutter",
      Digit5: "jab",
    },
    xx = {
      KeyQ: "mcross",
      KeyE: "mbehind",
      KeyR: "halfspin",
      KeyF: "snatch",
      KeyC: "hesiesc",
      KeyX: "stepcross",
      KeyV: "iocross",
      KeyZ: "legsbehind",
    },
    yx = (i) => {
      ((ki = qn.findIndex((t) => t.g === (i + fu.length) % fu.length)), ct.ui());
    },
    Gl = () => ({ id: "music", s: "음악", sub: Fl.music ? "켜짐" : "꺼짐" }),
    bo = () =>
      xt && nt === "pause"
        ? [{ id: "resume", s: "계속하기" }, { id: "help", s: "조작 방법" }, Gl(), { id: "leave", s: "대결 그만하기" }]
        : nt === "over" && xt
          ? [
              { id: "more", s: xt.again && ((xt.host && xt.n === 2) || !xt.host) ? "친구를 기다리는 중" : "한 판 더" },
              { id: "leave", s: "나가기" },
            ]
          : nt === "mode"
            ? [{ id: "duel" }, { id: "trio" }, ...(qe ? [] : [{ id: "select" }]), { id: "play" }, { id: "menu", s: "처음으로" }]
          : nt === "menu" && qe
            ? [
                { id: "go", s: "게임 시작" },
                { id: "duel", s: "친구와 1대1" },
                { id: "locker", s: "선수 선택" },
                { id: "map", s: "코트", sub: zl[$r] },
                { id: "help", s: "조작 방법" },
                Gl(),
                { id: "low", s: "화질", sub: rn.get("low", !1) ? "가볍게" : "높게" },
              ]
            : nt === "menu"
              ? [
                  { id: "go", s: "게임 시작" },
                  { id: "duel", s: "친구와 1대1" },
                  { id: "locker", s: "선수 선택", sub: `별 ${Ua()} / 15` },
                  { id: "map", s: "코트", sub: zl[$r] },
                  { id: "help", s: "조작 방법" },
                  Gl(),
                  { id: "low", s: "화질", sub: fi.low ? "가볍게" : "높게" },
                ]
              : nt === "result"
                ? [
                    { id: "again", s: "다시 하기" },
                    { id: "select", s: "다른 도전" },
                    { id: "menu", s: "첫 화면으로" },
                  ]
                : nt === "pause" && rt
                  ? [
                      { id: "resume", s: "계속하기" },
                      { id: "again", s: "처음부터 다시" },
                      { id: "help", s: "조작 방법" },
                      Gl(),
                      { id: "select", s: "다른 도전" },
                      { id: "menu", s: "첫 화면으로" },
                    ]
                  : nt === "pause"
                    ? [
                        { id: "resume", s: "계속하기" },
                        { id: "help", s: "조작 방법" },
                        Gl(),
                        ...(qe ? [] : [{ id: "clear", s: "심사 표시 지우기" }]),
                        { id: "menu", s: "첫 화면으로" },
                      ]
                    : nt === "help"
                      ? [{ id: "back", s: "돌아가기" }]
                      : [],
    Ou = "menu";
  function Ra(i) {
    switch ((Ma(), ct.ui(1), i)) {
      case "go":
        ((nt = "mode"), (fe = 0));
        break;
      case "duel":
        $a(2);
        break;
      case "trio":
        $a(6);
        break;
      case "leave":
        gx();
        break;
      case "more":
        xt.more();
        break;
      case "select":
        (Hi(), (nt = "select"), (fe = 0));
        break;
      case "again":
        Ku(rt.k);
        break;
      case "locker":
        ((nt = "locker"), (di = [0, Bi[0]]));
        break;
      case "play":
        (Hi(), (nt = "play"), (tn.shoot = !1));
        break;
      case "clear":
        ((or = {}), rn.set("marks", or), (nt = "play"));
        break;
      case "help":
        ((Ou = nt), (nt = "help"), (fe = 0));
        break;
      case "back":
        ((nt = Ou), (fe = 0));
        break;
      case "map": {
        let t = Object.keys(zl);
        (($r = t[(t.indexOf($r) + 1) % t.length]), rn.set("map2", $r), (Si = 1), zr($r), Hi());
        break;
      }
      case "music":
        (R1("music", !Fl.music), rn.set("music", Fl.music));
        break;
      case "low":
        if (qe) {
          let t = !rn.get("low", !1);
          (rn.set("low", t),
            Object.assign(
              fi,
              t0(t),
              Zp.slice(0, Ca).reduce((e, n) => ({ ...e, ...n }), {}),
            ),
            (As = 1),
            (Si = 1),
            px());
          break;
        }
        (rn.set("low", !fi.low), location.reload());
        break;
      case "resume":
        nt = "play";
        break;
      case "menu":
        (Hi(), (nt = "menu"), (fe = 0));
        break;
    }
  }
  addEventListener("keydown", (i) => {
    if (i.ctrlKey || i.metaKey || i.altKey) return;
    let t = i.code;
    qe && /^(Key|Arrow|Space|Shift|Tab)/.test(t) && (Z.kb = !0);
    if ((/^(Key|Digit|Numpad|Arrow|Space|Shift|Enter|Escape|Tab)/.test(t) && i.preventDefault(), !i.repeat)) {
      if ((ts.add(t), Ma(), nt === "lobby" || nt === "enter")) {
        t === "Escape"
          ? Yl("back")
          : nt === "enter" && /^(Digit|Numpad)\d$/.test(t)
            ? Yl("d" + t.slice(-1))
            : nt === "lobby" && t === "Enter" && xt && xt.host && xt.n === 6 && xt.state === "wait" && Yl("go");
        return;
      }
      if (nt === "play" && xt) {
        if (t === "Escape") {
          ((nt = "pause"), (fe = 0), ts.clear());
          return;
        }
        let df = !(ot.ball.state === "held" && ot.players[ot.ball.owner].tm === ot.players[mn].tm);
        (df ? (t === "KeyE" ? (tn.move = "slide") : t === "KeyC" && (tn.move = "djump")) : Wl[t] && (tn.move = Wl[t]), t === "Space" && (tn.shoot = !0), t === "KeyG" && (tn.pass = !0), t === "Tab" && (tn.burst = !0));
        return;
      }
      if (nt === "select") {
        if (/^(ArrowRight|KeyD)$/.test(t)) fe = (fe + 1) % (Tn.length + 1);
        else if (/^(ArrowLeft|KeyA)$/.test(t)) fe = (fe + Tn.length) % (Tn.length + 1);
        else if (/^(ArrowDown|KeyS)$/.test(t)) fe = Tn.length;
        else if (/^(ArrowUp|KeyW)$/.test(t)) fe = fe === Tn.length ? 0 : fe;
        else if (t === "Escape" || ((t === "Enter" || t === "Space") && fe === Tn.length)) {
          Ra("menu");
          return;
        } else if (t === "Enter" || t === "Space") {
          (ct.ui(1), Ku(Tn[fe].k));
          return;
        }
        ct.ui();
        return;
      }
      if (nt === "locker") {
        let e = [wo, Ia, [0]];
        if (t === "ArrowRight") di[1] = (di[1] + 1) % e[di[0]].length;
        else if (t === "ArrowLeft") di[1] = (di[1] + e[di[0]].length - 1) % e[di[0]].length;
        else if (t === "ArrowDown" || t === "ArrowUp") {
          let n = (di[0] + (t === "ArrowDown" ? 1 : 2)) % 3;
          di = [n, n < 2 ? Bi[n] : 0];
        } else if (t === "Escape") ((nt = "menu"), (fe = 2));
        else if (t === "Enter" || t === "Space") {
          di[0] === 2 ? ((nt = "menu"), (fe = 2)) : s0(...di);
          return;
        }
        ct.ui();
        return;
      }
      if (nt === "play" && rt) {
        if (t === "Escape") {
          ((nt = "pause"), (fe = 0), ts.clear());
          return;
        }
        if (rt.k === "dunk" && (t === "ArrowLeft" || t === "ArrowRight")) {
          let e = Object.keys(Pn);
          ((rt.pick = e[(e.indexOf(rt.pick) + (t === "ArrowRight" ? 1 : e.length - 1)) % e.length]), ct.ui());
          return;
        }
        if (/^(Digit[12]|Numpad|Enter|KeyB|Arrow)/.test(t)) return;
      }
      if (nt === "play") {
        if (t === "Escape") {
          ((nt = "pause"), (fe = 0), ts.clear());
          return;
        }
        $n && /^(Key[WASDQERFCXVZGH]|Digit[345]|Space|Tab)$/.test(t) && (($n = null), (ot.force = null));
        let e = qn.length;
        if (t === "ArrowLeft" || t === "ArrowRight") {
          yx(qn[ki].g + (t === "ArrowLeft" ? -1 : 1));
          return;
        }
        if (t === "ArrowDown") {
          ((ki = (ki + 1) % e), ct.ui());
          return;
        }
        if (t === "ArrowUp") {
          ((ki = (ki + e - 1) % e), ct.ui());
          return;
        }
        if (t === "Enter") {
          i0();
          return;
        }
        if (t === "Digit1" || t === "Numpad1") {
          sx(1);
          return;
        }
        if (t === "Digit2" || t === "Numpad2") {
          sx(2);
          return;
        }
        if (t === "KeyB") {
          $n && ((Pa = !Pa), ct.ui());
          return;
        }
        if (t === "KeyT") {
          ((lr = (lr + 1) % dx.length), (cr = !0), ct.ui());
          return;
        }
        (Wl[t] && (tn.move = ((i.shiftKey || ts.has("ShiftLeft") || ts.has("ShiftRight")) && xx[t]) || Wl[t]),
          t === "Space" && (tn.shoot = !0),
          t === "KeyG" && (tn.oop = !0),
          t === "KeyH" && (tn.pump = !0),
          t === "Tab" && (tn.burst = !0),
          t === "KeyM" && Ra("music"));
      } else if (nt !== "load") {
        let e = bo().length;
        ((t === "ArrowDown" || t === "KeyS" || t === "ArrowRight") && ((fe = (fe + 1) % e), ct.ui()),
          (t === "ArrowUp" || t === "KeyW" || t === "ArrowLeft") && ((fe = (fe + e - 1) % e), ct.ui()),
          (t === "Enter" || t === "Space") && Ra(bo()[fe].id),
          t === "Escape" && (nt === "pause" ? (nt = "play") : nt === "help" ? ((nt = Ou), (fe = 0)) : nt === "mode" && Ra("menu")));
      }
    }
  });
  addEventListener("keyup", (i) => ts.delete(i.code));
  addEventListener("blur", () => {
    (ts.clear(), Ke.clear(), (Gu.l = !1), nt === "play" && !xt && !Aa.has("test") && ((nt = "pause"), (fe = 0)));
  });
  addEventListener("contextmenu", (i) => i.preventDefault());
  var _o = (i) => Z.hits.findIndex((t) => i.clientX >= t.x && i.clientX <= t.x + t.w && i.clientY >= t.y && i.clientY <= t.y + t.h);
  for (let i of ["touchstart", "touchmove"])
    addEventListener(
      i,
      (t) => {
        nt === "play" && t.preventDefault();
      },
      { passive: !1 },
    );
  for (let i of ["gesturestart", "dblclick"]) addEventListener(i, (t) => t.preventDefault());
  addEventListener("click", (i) => {
    if ((Ma(), (nt !== "lobby" && nt !== "enter") || hx !== nt)) return;
    let t = _o(i);
    t >= 0 && Yl(String(Z.hits[t].id));
  });
  addEventListener("pointercancel", (i) => Ke.up(i.pointerId));
  addEventListener("hashchange", () => {
    let i = Uu(location.hash.slice(1));
    i.length === 6 && nt !== "load" && $a(2, i, isMeet());
  });
  addEventListener("pointermove", (i) => {
    if (nt === "load") return;
    if (qe && nt === "play") {
      Ke.move(i.pointerId, i.clientX, i.clientY);
      return;
    }
    if (nt === "lobby" || nt === "enter") {
      document.body.style.cursor = _o(i) >= 0 ? "pointer" : "default";
      return;
    }
    let t = _o(i);
    if (nt === "locker") {
      if (t >= 0) {
        let e = Z.hits[t].id,
          n = e === "back" ? 2 : e[0] === "k" ? 0 : 1;
        di = [n, n < 2 ? +e.slice(1) : 0];
      }
      document.body.style.cursor = t >= 0 ? "pointer" : "default";
      return;
    }
    if (nt === "play") {
      document.body.style.cursor = t >= 0 ? "pointer" : "default";
      return;
    }
    (t >= 0 && t !== fe && ((fe = t), ct.ui()), (document.body.style.cursor = t >= 0 ? "pointer" : "default"));
  });
  addEventListener("pointerdown", (i) => {
    if (
      (Ma(),
      (hx = nt),
      i.pointerType === "touch" && (Z.kb = !1),
      i.pointerType === "touch" && !qe && ((qe = Z.pad = !0), (ot.lite = !rt)),
      nt === "lobby" || nt === "enter" || nt === "load")
    )
      return;
    if (qe && nt === "play") {
      let e = _o(i);
      if (e >= 0 && Z.hits[e].id === "pause") {
        (Ke.clear(), (nt = "pause"), (fe = -1), ct.ui(1));
        return;
      }
      Ke.down(i.pointerId, i.clientX, i.clientY);
      return;
    }
    if (nt === "select" || nt === "locker") {
      let e = _o(i);
      if (e < 0 || i.button) return;
      let n = Z.hits[e].id;
      n === "back"
        ? (ct.ui(1), nt === "select" ? Ra("menu") : ((nt = "menu"), (fe = 2)))
        : n[0] === "m"
          ? (ct.ui(1), Ku(Tn[+n[1]].k))
          : s0(n[0] === "k" ? 0 : 1, +n.slice(1));
      return;
    }
    if (nt === "play") {
      let e = _o(i);
      if (e >= 0 && i.button === 0) {
        let n = Z.hits[e].id;
        if (n[0] === "g") {
          yx(+n[1]);
          return;
        }
        ((ki = n), i0());
        return;
      }
      ($n && (($n = null), (ot.force = null)), i.button === 0 && (Gu.l = tn.shoot = !0), i.button === 2 && (tn.burst = !0));
      return;
    }
    let t = _o(i);
    t >= 0 && i.button === 0 && Ra(Z.hits[t].id);
  });
  addEventListener("pointerup", (i) => {
    (Ma(), Ke.up(i.pointerId), i.button === 0 && (Gu.l = !1));
  });
  var qw = new Set([...Object.values(Wl), ...Object.values(xx), "dcross", "legs2", "sidestep"]);
  function s0(i, t) {
    let e = i ? Ia : wo;
    if (Ua() < e[t].need) {
      ct.fail();
      return;
    }
    ((Bi[i] = t), rn.set("wear7", Bi), ct.ui(1), i ? n0(t) : Ww(t));
  }
  function Zw() {
    let i = Nn(),
      t = (...s) => s.some((r) => ts.has(r));
    ((i.mx = (t("KeyD") ? 1 : 0) - (t("KeyA") ? 1 : 0)), (i.mz = (t("KeyS") ? 1 : 0) - (t("KeyW") ? 1 : 0)));
    let e = Math.hypot(i.mx, i.mz);
    (e > 1 && ((i.mx /= e), (i.mz /= e)),
      (i.sprint = t("ShiftLeft", "ShiftRight")),
      (i.shoot = t("Space") || Gu.l || tn.shoot),
      (tn.shoot = !1));
    let n = qn[ki];
    if (rt) {
      let s = rt.order;
      i.want = s && !qw.has(s.k) ? s.k : null;
    } else i.want = qe || xt ? null : n.g > 0 && !["jumper", "pump"].includes(n.k) ? n.k : null;
    return (
      (i.steal = t("KeyF")),
      (i.hands = !!xt && t("KeyQ")),
      (i.move = tn.move),
      (i.oop = tn.oop),
      (i.pump = tn.pump),
      (i.burst = tn.burst),
      (i.pass = tn.pass),
      (tn.move = null),
      (tn.oop = tn.pump = tn.burst = tn.pass = !1),
      qe && Ke.read(i),
      i
    );
  }
  function Qw() {
    let i = ot.players[0];
    for (let t of rt.out)
      switch (t.e) {
        case "count":
          ct.count();
          break;
        case "go":
          (ct.go(), Z.pop("시작!", { big: 1, z: 110, y: rt.k === "race" ? 0.56 : 0.34, g: rt.M.c, life: 0.9 }));
          break;
        case "tick":
          ct.tick();
          break;
        case "spot":
          (Pe.ringBurst(i.x, i.z, Nt, 34, 4), ct.ui(1));
          break;
        case "ball":
          t.gold ? (ct.coin(1), Z.pop("금색 공, 2점!", { at: sr(0), c: Nt, z: 26 })) : ct.bump();
          break;
        case "point":
          ((Ei.bump = 1),
            ct.coin(Math.min(8, t.streak)),
            Z.pop(t.gold ? "+2" : "+1", { at: () => Ei.project(0.5, 3.5, 0), c: t.gold ? Nt : "#fff", z: 44, life: 0.9 }),
            Pe.burst(0, 2.95, 0.1, t.gold ? [Nt, "#ffffff"] : [rt.streak >= 3 ? "#ff7a18" : _e, "#ffffff"], t.gold ? 46 : 24, 3.6));
          break;
        case "fire":
          (ct.fire(), Z.pop("불붙었다!", { big: 1, z: 84, g: "#ff5a18", c: "#ffd9a0", life: 1.2 }));
          break;
        case "cold":
          ct.groan();
          break;
        case "move":
          Z.pop("다음 자리로!", { c: Nt });
          break;
        case "add":
          ((Ei.m = 1),
            ct.combo(rt.mult),
            Z.pop(`${t.ko} +${t.v}`, { c: t.fresh ? ["#fff", _e, te, Nt, Vt][Math.min(4, rt.mult >> 1)] : "#8f98b3" }),
            t.fresh && rt.mult >= 4 && Pe.ringBurst(i.x, i.z, rt.mult >= 7 ? Vt : Nt, 16 + rt.mult * 2, 3 + rt.mult * 0.3));
          break;
        case "bank":
          ((Ei.bump = 1),
            Fi.cheer(0.4 + t.mult * 0.1),
            ct.bank(t.mult),
            t.mult >= 5 && ct.cheer(1.4),
            Pe.burst(0, 3, 0.1, [Nt, Vt, _e], 20 + t.mult * 10, 3 + t.mult * 0.35),
            Z.pop(`+${t.v.toLocaleString("ko-KR")}`, { big: 1, z: Math.min(120, 64 + t.mult * 6), y: 0.4, c: Nt, g: Vt, life: 1.5 }),
            t.green && Z.pop("완벽한 슛 1.5배", { c: te }));
          break;
        case "drop":
          (ct.fail(), (rt.combo || t.pot) && Z.pop(t.why, { big: 1, z: 44, y: 0.42, g: "#ff5a5a", c: "#ffc9c9", life: 1 }));
          break;
        case "order":
          ct.ui(1);
          break;
        case "filled":
          (ct.coin(6), Z.pop(`주문 성공 +${t.v.toLocaleString("ko-KR")}, 4초 더`, { big: 1, z: 40, y: 0.2, c: Nt, life: 1.4 }));
          break;
        case "card":
          ct.card(t.v);
          break;
        case "total":
          (Fi.cheer((t.v - 34) / 14),
            t.v >= 48
              ? (ct.cheer(1.8), Pe.burst(i.x, 2.2, i.z, [Nt, Vt, _e, "#ffffff"], 160, 7, 0.13))
              : t.v >= 42
                ? ct.cheer(1)
                : ct.groan());
          break;
        case "again":
          (ct.groan(), Z.pop(`실패! 기회 ${t.left}번 남음`, { big: 1, z: 52, g: "#ff5a5a", life: 1.2 }));
          break;
        case "timeout":
          ct.buzz();
          break;
        case "reset":
          ((Ei.jc = !1), Ni[0].snap(i), (cr = !0), (Si = 0.7), (Ti = null));
          break;
        case "gate": {
          let e = Hn[t.i],
            n = t.ok ? te : "#ff5a5a";
          if (t.k === "dunk") {
            ct.bank(6);
            break;
          }
          if ((t.ok ? ct.combo(t.i + 1) : ct.fail(), t.k.length === 1)) {
            for (let s of [0.5, 1.3, 2.1]) Pe.burst(e.x, s, e.z, [n, "#ffffff"], 14, 3);
            t.ok && (ct.burst(), (rr = Math.max(rr, 0.3)));
          } else (Pe.burst(0, 3, 0.1, [Nt, "#ffffff"], 40, 4), t.ok && ct.coin(5));
          (Z.pop(t.ok ? (t.k === "shot" ? "슛 성공!" : "통과!") : t.k === "shot" ? "두 번 실패, 3초 더" : "기술 없이 통과, 2초 더", {
            c: n,
            z: 34,
          }),
            t.dt !== null &&
              Z.pop(`${t.dt < 0 ? "-" : "+"}${Math.abs(t.dt).toFixed(2)}`, {
                big: 1,
                z: 60,
                y: 0.26,
                c: t.dt < 0 ? te : "#ff8a7a",
                g: t.dt < 0 ? te : "#ff5a5a",
                life: 1,
              }));
          break;
        }
        case "retry":
          (ct.groan(), Z.pop("한 번 더 쏘세요", { c: "#ff9a7a", z: 32 }));
          break;
        case "hit":
          (ct.combo(t.i + 1), Pe.ringBurst(i.x, i.z, te, 18, 3.4));
          break;
        case "clear":
          (ct.bank(4), Z.pop("잘했어요!", { big: 1, z: 70, y: 0.46, g: te, life: 0.9 }));
          break;
        case "fail":
          (ct.fail(), Z.pop(t.why, { big: 1, z: 48, y: 0.46, g: "#ff5a5a", c: "#ffc9c9", life: 1.1 }));
          break;
        case "seq":
          ct.ui(1);
          break;
        case "finish": {
          ct.buzz();
          let e = rt.k,
            n = Ua(),
            s = Mo[e] || 0;
          ((Wp = rt.score > 0 && U1(e, rt.score, s)),
            Wp && ((Mo[e] = rt.score), rn.set("best", Mo), e === "race" && rn.set("ghost", { p: rt.rec, s: rt.split, k: Ju.pack() })));
          let r = Ua();
          ((ux = [...wo.map((o) => [o, "옷"]), ...Ia.map((o) => [o, "공"])]
            .filter(([o]) => o.need > n && o.need <= r)
            .map(([o, l]) => `${l} ${o.ko}`)
            .join(", ")),
            (Vu = 1.3));
          break;
        }
      }
    rt.out.length = 0;
  }
  var sr =
      (i, t = 2.15) =>
      () => {
        let e = Xu && Xu.players[i];
        if (!e) return null;
        let n = hr(e.x, e.y + t, e.z).project(We);
        return n.z < 1 ? [((n.x + 1) / 2) * Z.w, ((1 - n.y) / 2) * Z.h] : null;
      },
    Ue = { mv: 0, mt: -9, ko: "", hot: 0 };
  function Yw(i) {
    rt ||
      $n ||
      xt ||
      nt !== "play" ||
      i.p !== 0 ||
      (i.e === "move" &&
        ((Ue.mv = hn - Ue.mt < 1.5 && i.ko !== Ue.ko ? Ue.mv + 1 : 1),
        (Ue.mt = hn),
        (Ue.ko = i.ko),
        Ue.mv >= 3 &&
          (Fi.cheer(0.12 + Math.min(0.55, Ue.mv * 0.07)),
          (Ue.mv === 3 || Ue.mv % 2) &&
            (ct.ooh(0.35 + Math.min(0.5, Ue.mv * 0.06)),
            Z.pop(`기술 ${Ue.mv}연속`, { at: sr(0), c: Nt, z: 24 + Math.min(16, Ue.mv * 2) })))),
      i.e === "score" &&
        ((Ue.st = hn),
        (Ue.n = Ue.hot),
        Ue.hot++,
        Ue.mv >= 3 && hn - Ue.mt < 4 && (ct.cheer(1.2), Fi.cheer(1), Pe.burst(0, 2.95, 0.1, [Nt, Vt, "#ffffff"], 60, 4.5)),
        (Ue.mv = 0),
        Ue.hot === 3
          ? (ct.fire(), Z.pop("불붙었다!", { big: 1, z: 70, y: 0.24, g: "#ff5a18", c: "#ffd9a0", life: 1.3 }))
          : Ue.hot > 3 && Z.pop(`${Ue.hot}연속 성공`, { c: "#ffb070", z: 30 })),
      (i.e === "miss" || i.e === "dunkMiss") && (Ue.hot >= 3 && ct.groan(), (Ue.hot = 0), (Ue.mv = 0)));
  }
  function t3() {
    for (let i of ot.events) {
      if (
        (rt && rt.event(i),
        Yw(i),
        i.e === "release" && (ot.ball.tr = (rt ? rt.streak >= 3 || rt.mult >= 5 : Ue.hot >= 3) ? "fire" : i.green ? te : null),
        rt && i.e === "score" && i.kind !== "dunk")
      ) {
        (ct.cheer(0.35), Fi.cheer(0.26 + Math.min(0.6, (rt.streak || rt.mult || 0) * 0.06)));
        continue;
      }
      if (i.e === "timing") {
        let s = Math.abs(i.err);
        (Z.pop(s < 0.035 ? "완벽!" : s < 0.075 ? "좋아요" : s < 0.15 ? "아쉬워요" : "너무 빨라요", {
          at: () => (Ei.project ? Ei.project(0, 3.9, 0) : null),
          c: s < 0.035 ? te : s < 0.15 ? "#fff" : "#ff9a7a",
          z: 40,
        }),
          s < 0.035 && (ct.perfect(), Pe.burst(0, 3.1, 0, [te, "#ffffff"], 50, 5)));
        continue;
      }
      let t = i.p === mn,
        e = Sa(),
        n = i.p >= 0 && ot.players[i.p] && ot.players[i.p].tm === ot.players[mn].tm;
      switch (i.e) {
        case "pass":
          ct.whoosh(0.6);
          break;
        case "call":
          Z.pop("여기!", { at: sr(i.p), c: te, z: 24 });
          break;
        case "over":
          ((re.after = void 0), (nt = "over"), (fe = qe ? -1 : 0), Ke.clear(), ct.buzz(), n ? ct.cheer(1.8) : ct.groan(), Fi.cheer(1));
          break;
        case "bounce":
          ((!e || i.v > 0.6) && ct.bounce(i.v * (e ? 0.5 : 1)), me.splash(i.x, i.z, tt(i.v, 0.4, 1.4)));
          break;
        case "move":
          (ct.whoosh(0.8), t && !e && !(rt && rt.k === "style") && Z.pop(i.ko, { c: ["#fff", _e, te, Nt, Vt][i.rhythm] }));
          break;
        case "stumble":
          (ct.squeak(), Z.pop(t ? "흔들렸다!" : "휘청!", { at: sr(i.d), c: Nt, z: 26 }));
          break;
        case "ankle":
          (ct.fall(), Z.pop("앵클 브레이커", { big: 1, z: 54, y: 0.2, c: "#fff", g: _e, life: 1.2 }));
          break;
        case "shotStart":
          t && !e && i.kind !== "jumper" && Z.pop(i.ko, { c: Nt });
          break;
        case "pump":
          t && Z.pop("슛 페이크");
          break;
        case "dunkStart":
          rx("dunk", { p: i.p });
          break;
        case "burst":
          (ct.burst(), (rr = Math.max(rr, 0.25)));
          for (let s = 0; s < 3; s++) me.splash(ot.players[i.p].x, ot.players[i.p].z, 1.3);
          break;
        case "oopThrow":
          ct.whoosh(1);
          break;
        case "jump":
          (ct.step(1.6), i.big && ct.rise());
          break;
        case "swing":
          (ct.whoosh(0.7), (me.rimK = Math.max(me.rimK, 0.7)));
          break;
        case "land":
          ct.land(1);
          for (let s = 0; s < 2; s++) me.splash(ot.players[i.p].x, ot.players[i.p].z, 1);
          break;
        case "release":
          if ((ct.whoosh(0.35), t && i.meter)) {
            let s = i.green
              ? "완벽"
              : Math.abs(i.err) < 0.035
                ? "좋아요"
                : i.err < 0
                  ? "조금 약해요"
                  : i.err < 0.12
                    ? "조금 세요"
                    : "너무 세요";
            ((!i.auto || i.green) &&
              Z.pop(s + (i.contest > 0.45 ? ", 방해받음" : ""), {
                at: sr(0),
                c: i.green ? te : Math.abs(i.err) < 0.035 ? "#fff" : "#ff9a7a",
                z: 28,
              }),
              i.green && ct.perfect());
          }
          break;
        case "net":
          (ct.swish(i.touched ? 0.7 : 1), me.net.shake(tt(i.v / 5, 0.3, 1.3)));
          break;
        case "rim":
          (ct.rim(i.v), (me.rimK = Math.max(me.rimK, tt(i.v * 0.25))));
          break;
        case "board":
          ct.board(i.v);
          break;
        case "fence":
          ct.fence(i.v);
          break;
        case "slide":
          (ct.squeak(), t && ct.whoosh(0.4));
          break;
        case "swipe":
          ct.swipe();
          break;
        case "steal":
          (ct.steal(), Z.pop(n ? "뺏었다!" : "뺏겼다", { at: sr(i.p), c: n ? te : "#ff9a7a", z: 30 }));
          break;
        case "block":
          (ct.block(), Z.pop("블록!", { big: 1, z: 80, g: n ? te : "#ff5a3c", life: 1.1 }), (rr = 0.8));
          break;
        case "poster":
          (Z.pop("위에서 찍었다!", { big: 1, z: 60, y: 0.22, g: Nt }), ct.fall());
          break;
        case "bump":
          ct.bump();
          break;
        case "dunk":
          (ct.slam(),
            Fi.cheer(1),
            (Hu = 0.3),
            (rr = 2.6),
            (me.rimK = 2.2),
            (ql = 0.5),
            (qp = 0.3),
            Pe.burst(0, 3, 0.1, [Vt, Nt, "#ffffff"], 90, 6.5, 0.12),
            Pe.ringBurst(ot.players[i.p].x, ot.players[i.p].z, Vt, 40, 6),
            e ||
              (Z.pop(i.ko + "!!", { dunk: 1, life: rt && rt.k === "dunk" ? 1.05 : 1.7 }),
              !$n &&
                !xt &&
                i.kind !== "revd" &&
                Ow++ < 3 &&
                Z.pop(qe ? "슛을 누르고 있으면 림에 매달려요" : "Space를 누르고 있으면 림에 매달려요", { c: Nt })));
          break;
        case "score":
          ((Z.bump[ot.players[i.p].tm] = 1),
            xt && i.kind !== "dunk" && Z.pop(`${n ? "+" : "상대 +"}${i.pts}점`, { c: n ? te : "#ff9a7a", z: 34 }),
            Fi.cheer(i.kind === "dunk" ? 1 : i.pts > 1 ? 0.62 : 0.42),
            i.kind === "dunk"
              ? ct.cheer(1.5)
              : ct.cheer(i.pts > 1 ? 0.8 : 0.5),
            (re.after = i.p));
          break;
        case "violation":
          (ct.buzz(), Z.pop("공격 시간 끝", { big: 1, z: 48, g: "#ff5a5a" }));
          break;
        case "needClear":
          t && Z.pop("먼저 3점 선 밖으로", { at: sr(0), c: Nt, z: 24 });
          break;
        case "check":
          ((re.kind = ""), (cr = !0), (Si = Math.max(Si, 0.8)));
          break;
        case "pickup":
          (ct.bump(), xt && i.cut && Z.pop(n ? "가로챘다!" : "가로채기 당했다", { at: sr(i.p), c: n ? te : "#ff9a7a", z: 28 }));
          break;
        case "passBack":
          ct.whoosh(0.5);
          break;
      }
    }
    ot.events.length = 0;
  }
  var ql = 0,
    rx = (i, t) => {
      nt === "menu" ||
        lr ||
        Object.assign(re, {
          kind: i,
          t: 0,
          cut: !1,
          ...t,
          side: ot.players[t.p].x > 0.3 ? -1 : ot.players[t.p].x < -0.3 || Math.random() < 0.5 ? 1 : -1,
        });
    },
    cr = !0,
    Xu = null,
    jl = hr(),
    Jp = hr(),
    ui = hr(),
    Yi = hr(),
    ku = 40,
    Pr = 8,
    Bu = 0;
  function r0(i, t) {
    re.t += i;
    let e = t.ball,
      n = t.players[t.off],
      s = n.act,
      r = 5,
      o = 40,
      l = 0,
      a = !1;
    if (Sa()) {
      let m = t.players[0],
        x = hn * 0.1,
        g = -0.55 + Math.sin(x) * 0.55,
        f = tt((1.25 - Z.w / Z.h) / 0.5),
        y = 4.3 + f * 2.2,
        v = 1.05 * (1 - f * 0.8),
        k = me.river ? -1 : 1; // 한강 코트에서는 강을 등지고 선다
      (ui.set(m.x + k * (Math.sin(g) * y + 0.4 * (1 - f)), 1.25 + Math.sin(x * 0.7) * 0.18, m.z + k * Math.cos(g) * -y),
        Yi.set(m.x + k * Math.cos(g) * v, 1.12 + f * 0.62, m.z + k * Math.sin(g) * v),
        (o = 34),
        (l = 0.01),
        (r = 3),
        (Pr = y));
    } else if (rt && rt.k === "dunk" && rt.state === "judge" && !t.players[0].act) {
      let m = t.players[0];
      Ei.jc || ((Ei.jc = !0), (a = !0), (re.kind = ""), (re.cut = !1));
      let x = 0.42 - (rt.full - rt.wait) * 0.1;
      (ui.set(m.x + Math.sin(x) * 3.5, 1.15, m.z + Math.cos(x) * 3.5),
        Yi.set(m.x, 0.86 + m.y, m.z),
        (o = 40),
        (r = 7),
        (l = 0.008),
        (Pr = 3.5));
    } else if (lr) {
      let m = t.players[0],
        x = m.y * 0.45,
        g = m.x > 2.5 ? -1 : 1;
      (lr === 1
        ? (ui.set(tt(m.x + g * 4.4, -8, 8), 1.45 + x * 0.6, m.z + 0.5), (o = 38))
        : lr === 2
          ? (ui.set(m.x * 0.8 + 1, 1.7 + x * 0.5, Math.max(-6, m.z - 4.6)), (o = 40))
          : (ui.set(tt(m.x + g * 2.6, -8, 8), 0.42, m.z + 3.4), (o = 42)),
        Yi.set(m.x, 1.12 + x * 1.5, m.z),
        (r = 14),
        (l = 0),
        (Pr = 5));
    } else if (re.kind === "dunk" && ot.players[re.p].act && ot.players[re.p].act.cat === "dunk") {
      let m = t.players[re.p],
        x = m.act,
        g = tt((x.t - x.tj + 0.1) / (x.tc - x.tj));
      if (x.t > x.tj - 0.12) {
        re.cut = !0;
        let f = re.side;
        (ui.set(f * 2.1, 1.7, Math.max(4.9, m.z + 3.6)), Yi.set(m.x * 0.6, j(1.7, 2.35, g), m.z * 0.5), (o = 43), (r = 6.5), (l = 0));
      } else c(n, e);
    } else if ((t.phase === "dead" && re.after !== void 0 && t.pt > 0.75 && t.deadT > 1.6) || nt === "over") {
      let m =
        t.players[
          nt === "over"
            ? ot.players.reduce((g, f, y) => (f.tm === ot.winner && (g < 0 || f.stats.made > ot.players[g].stats.made) ? y : g), -1)
            : re.after
        ] || t.players[0];
      re.kind !== "after" && ((re.kind = "after"), (a = !0), (re.t = 0), (re.a0 = m.yaw + (Math.random() < 0.5 ? 0.5 : -0.5)));
      let x = re.a0 + re.t * 0.22;
      (ui.set(tt(m.x + Math.sin(x) * 2.5, -7.8, 7.8), 1.35, tt(m.z + Math.cos(x) * 2.5, -2, 14)),
        Yi.set(m.x, 1.42, m.z),
        (o = 36),
        (l = 0.011),
        (Pr = 2.5),
        (r = 6));
    } else if (xt) {
      (re.kind === "after" && (a = !0), (re.kind = ""), (re.cut = !1));
      let m = t.players[mn],
        x = xt.n === 6,
        g = e.state === "gone" ? m.x : e.x,
        f = tt(e.z, 0, 11),
        y = !x && e.state === "held" && e.owner !== mn,
        v = tt((1.78 - Z.w / Z.h) / 0.45),
        b = tt((Math.abs(j(m.x, g, 0.5)) - 2.5) / 4);
      (ui.set(
        j(m.x, g, 0.45) * j(0.74, 0.86, b),
        x ? 3.7 : y ? 3.9 : 2.9,
        Math.max(x ? 9.4 : 8.2, Math.max(m.z, j(m.z, f, 0.75)) + (x ? 7 : 6) + v * 1.1),
      ),
        Yi.set(j(m.x, g, 0.45) * j(0.64, 0.84, b), x ? 1.35 : 1.5, j(m.z, f, 0.5) - (x ? 2.2 : 2.5)),
        (o = (x ? 46 : 43) + v * 5),
        (r = 4),
        (Pr = 8),
        (l = 0));
    } else ((re.kind === "after" || re.kind === "dunk") && ((a = re.kind === "after"), (re.kind = ""), (re.cut = !1)), c(n, e));
    function c(m, x) {
      let g = x.state === "air" && !(rt && rt.k === "three"),
        f = g ? j(m.x, x.x, 0.3) : m.x,
        y = g ? j(m.z, tt(x.z, 0, 10), 0.12) : m.z;
      (ui.set(f * 0.66, 2.35 + tt(y * 0.05, 0, 0.5), Math.max(7.3, y + 5.9)),
        Yi.set(f * 0.52, 1.62, y - 2.6),
        (o = tt(41 + (ui.z - 9) * 0.25, 38, 46)),
        (r = 4.2),
        s && s.cat === "shot" && s.t > 0.3 && (o -= 1.5),
        (Pr = 8),
        (l = 0));
    }
    (cr || a) && (jl.copy(ui), Jp.copy(Yi), (cr = !1), (ku = o));
    let u = 1 - Math.exp(-i * r),
      h = 1 - Math.exp(-i * r * 1.35);
    (jl.lerp(ui, u),
      Jp.lerp(Yi, h),
      (ku += (o - ku) * u),
      (Bu += (l - Bu) * (1 - Math.exp(-i * 6))),
      a && (Bu = l),
      (rr *= Math.exp(-i * 6.5)));
    let d = rr * 0.045,
      p = hn;
    (We.position.set(
      jl.x + Math.sin(p * 61) * d + Math.sin(p * 0.7) * 0.015,
      jl.y + Math.sin(p * 73 + 1) * d + Math.sin(p * 0.9) * 0.012,
      jl.z + Math.sin(p * 53) * d,
    ),
      We.up.set(Math.sin(p * 47) * d * 0.25, 1, 0),
      We.lookAt(Jp),
      (We.fov = ku),
      (We.aspect = Z.w / Z.h),
      We.updateProjectionMatrix(),
      We.updateMatrixWorld());
  }
  var e3 = () => ({
    P: ot.players.map((i) => ({ x: i.x, y: i.y, z: i.z, yaw: i.yaw, spin: i.spin, dr: i.dr, act: i.act, t: i.act ? i.act.t : 0 })),
    b: { x: ot.ball.x, y: ot.ball.y, z: ot.ball.z },
  });
  function vx(i) {
    if (!Ti) return ot;
    let t = ot.players.map((s, r) => {
        let o = Ti.P[r],
          l = Math.hypot(s.x - o.x, s.z - o.z) > 0.6,
          a = (u, h) => (l ? h : j(u, h, i)),
          c = {
            ...s,
            x: a(o.x, s.x),
            y: a(o.y, s.y),
            z: a(o.z, s.z),
            yaw: l || Math.abs(s.spin - o.spin) > 1.5 ? s.yaw : o.yaw + Mi(s.yaw - o.yaw) * i,
            spin: Math.abs(s.spin - o.spin) > 1.5 ? s.spin : j(o.spin, s.spin, i),
            dr: Math.abs(s.dr - o.dr) > 0.5 ? s.dr : j(o.dr, s.dr, i),
          };
        return (s.act && (c.act = { ...s.act, ref: s.act, t: o.act === s.act ? j(o.t, s.act.t, i) : s.act.t }), c);
      }),
      e = ot.ball,
      n = Math.hypot(e.x - Ti.b.x, e.y - Ti.b.y, e.z - Ti.b.z) > 0.6;
    return {
      ...ot,
      players: t,
      ball: { ...e, x: n ? e.x : j(Ti.b.x, e.x, i), y: n ? e.y : j(Ti.b.y, e.y, i), z: n ? e.z : j(Ti.b.z, e.z, i) },
    };
  }
  var Qp = 0,
    As = 1,
    Fu = 0,
    n3 = 0,
    Lr = 60,
    ox = 0,
    Gp = 0,
    ax = 1,
    jp = !1,
    Kp = 0,
    lx = new ln(),
    i3 = hr();
  function bx(i) {
    requestAnimationFrame(bx);
    let t = (i - Qp) / 1e3;
    if (!(t < 0.002) && ((Qp = i), !window.__g.hold)) {
      if (ju) {
        (xt && xt.tick(),
          Z.begin(),
          Z.loading(0.5, "화면을 다시 켜는 중"),
          i - fx > 9e3 &&
            document.visibilityState === "visible" &&
            Z.text("오래 걸리면 이 페이지를 새로 열어 주세요", Z.w / 2, Z.h * 0.8, 22, { al: "center" }));
        return;
      }
      try {
        (_x(Math.min(0.05, t)), (Kp = 0));
      } catch (e) {
        (++Kp === 1 && console.error(e), Kp === 20 && window.__say?.("게임이 멈췄어요: " + e.message));
      }
      ((Lr += (1 / t - Lr) * 0.05),
        t < 0.2 &&
          !Aa.has("test") &&
          ((Fu = Math.max(0, Fu + (t > (jp ? 0.038 : 0.0195) ? 1 : -0.6))),
          Fu > 50 &&
            As > 0.56 &&
            ((Fu = 0),
            ++ox === 1 && ((Gp = Lr), (ax = As)),
            ox === 4 && !jp && Gp > 26 && Gp < 33 && Lr > 26 && Lr < 33 ? ((jp = !0), (As = ax)) : (As -= 0.1))));
    }
  }
  // 첫 화면에서 선수와 공을 그 자리에서 반 바퀴 돌려 놓고 본다(계산은 그대로)
  function turnRound(r) {
    let m = r.players[0],
      b = r.ball;
    return { ...r, players: [{ ...m, yaw: m.yaw + Math.PI, vx: -m.vx, vz: -m.vz }, ...r.players.slice(1)], ball: { ...b, x: 2 * m.x - b.x, z: 2 * m.z - b.z } };
  }
  function _x(i) {
    ((hn += i), xt && jw());
    let t = xt && xt.match,
      e = nt === "play" || nt === "result" || Sa() || !!t;
    Hu = Math.max(0, Hu - i);
    let n = e ? i * (Pa && nt === "play" ? 0.3 : 1) : 0;
    (A1(Hu > 0 ? 0.1 : 1), !rt && !xt && nt === "play" && (ot.free = !$n), (vo += n));
    let s = 0;
    for (; vo >= Jt && s++ < (t ? 30 : 12);) {
      if (((vo -= Jt), t && (t.sync && t.sync(), t.S !== ot && (xt.host || t.ready)))) {
        ((ot = t.S), Gw());
        break;
      }
      Ti = e3();
      let m = Nn();
      if (
        (nt === "play" &&
          ((m = Zw()),
          $n
            ? ((m = kg(ot, $n, Jt)), $n.t > $n.len && ot.phase === "live" && !ot.players[0].act && (($n = null), (ot.force = null)))
            : (Pa = !1),
          rt && (m = rt.input(m))),
        t ? t.tick(m) : ua(ot, [m]),
        t && t.S !== ot)
      )
        break;
      (ot.events.length && t3(), rt && nt === "play" && (rt.tick(Jt), rt.out.length && Qw()));
    }
    (Vu > 0 &&
      nt === "play" &&
      (Vu -= i) <= 0 &&
      ((nt = "result"), (fe = 0), (Ei.r = 0), ts.clear(), rt.stars > 0 && (ct.cheer(1 + rt.stars * 0.3), Fi.cheer(0.5 + rt.stars * 0.2))),
      s >= (t ? 30 : 12) && (vo = 0),
      tc());
    let r = vx(tt(vo / Jt));
    (t &&
      t.err &&
      t.S === ot &&
      (r = {
        ...r,
        players: r.players.map((m, x) => ({ ...m, x: m.x + t.err[x][0], y: Math.max(0, m.y + t.err[x][1]), z: m.z + t.err[x][2] })),
        ball: { ...r.ball, x: r.ball.x + t.err[t.n][0], y: r.ball.y + t.err[t.n][1], z: r.ball.z + t.err[t.n][2] },
      }),
      Sa() && me.river && (r = turnRound(r)),
      (Xu = r),
      e && nt !== "play" && nt !== "over" && (r.phase = "live"));
    let o = ot.phase === "over" || ot.phase === "dead";
    (Ni.forEach((m, x) => {
      let g = Sa()
        ? "dribble"
        : rt && rt.k === "dunk" && rt.state === "judge" && rt.sum > 0 && !r.players[x].act
          ? { n: (rt.round + rt.seed0) % 4, t: rt.full - rt.wait }
          : o && re.after === x && !r.players[x].act
            ? { n: ot.players[x].stats.made % 4, t: r.pt - 0.05 }
            : !rt &&
                !$n &&
                ot.free &&
                hn - Ue.st < 3 &&
                ot.ball.state === "air" &&
                !r.players[x].act &&
                Math.hypot(ot.players[x].vx, ot.players[x].vz) < 0.6
              ? { n: ot.players[x].stats.made % 4, t: hn - Ue.st + 0.15 }
              : "";
      (m.update(r, r.players[x], n, g), m.mats.uni.uSway.value.copy(m.sway), (m.mats.uni.uT.value = hn), m.rig.gaze?.(r.players[x].act?.n === "fall" ? Pe0 : Pe0.copy(pn.position)), m.rig.blink?.(hn));
      let mood = r.players[x].act;
      m.rig.express?.(window.__mood || (g && g !== "dribble" ? [1, 0.1, 0] : mood ? [0, 0.5, mood.cat === "shot" ? 0.35 : 0.9] : [0.12, x === ot.off ? 0.15 : 0.45, 0]), 0.016);
    }),
      rt && rt.k === "race"
        ? (!rt.done && !(rt.count > 0) && rt.time > 0 && n > 0 && Ju.add(rt.time, Ni[0], ot.ball),
          ir.at(rt.count > 0 || rt.done ? 0 : rt.time),
          (rt.gp = ir.on ? ir.g.position : null))
        : ir?.on && ir.show(!1));
    let l = r.ball;
    pn.position.set(l.x, l.y, l.z);
    {
      let m = Math.max(0, ot.ball.owner),
        x = r.players[m].act;
      ot.ball.state === "held" &&
        ot.ball.owner === m &&
        Ni[m] &&
        x &&
        ["shot", "dunk", "pump"].includes(x.cat) &&
        !x.done &&
        !(x.kind === "oop" && x.p0 && x.t < x.tk) &&
        Ni[m].palm(pn.position, V(0.06, 0.22, x.t));
    }
    ((pn.visible = l.state !== "gone"),
      glowBall() &&
        (Zl.position.copy(pn.position),
        (Zl.intensity += ((pn.visible ? (re.kind === "after" || Sa() ? 1.6 : ot.ball.state === "held" ? 5 : 8) : 0) - Zl.intensity) * 0.2),
        n > 0 && ot.ball.state === "air" && Math.hypot(ot.ball.vx, ot.ball.vy, ot.ball.vz) > 3 && Pe.trail(ot.ball, "#a8ff2a", n * 0.5)));
    let a = !!ot.ball.gold;
    a !== !!pn.userData.g &&
      ((pn.userData.g = a), (pn.userData.m = a ? pn.material : pn.userData.m), (pn.material = a ? Pe.gold : pn.userData.m));
    {
      let m = (ot.players[ot.ball.owner] || ot.players[mn]).act;
      if (n > 0) {
        let hot = rt ? rt.streak >= 3 || rt.mult >= 5 : !xt && !$n && Ue.hot >= 3 && ot.ball.owner === 0;
        for (let x of [ot.ball, ...ot.extra]) x.state === "air" && x.tr && x.shot && !x.shot.dead && Pe.trail(x, x.tr, n);
        m && m.cat === "dunk" && m.j && !m.done
          ? Pe.trail(ot.ball, hot ? "fire" : Vt, n)
          : ot.ball.state === "held" && hot && Pe.fl.burn(ot.ball, n, 0.7, Pe);
        // 불빛이 손과 바닥을 비춘다
        let lit = Pe.fl.cores[0];
        if (!glowBall()) {
          let v = lit ? (4.2 + 1.5 * Math.sin(hn * 31) + 1 * Math.sin(hn * 53 + 1)) * lit.k : 0;
          Zl.color.set("#ff7a26");
          Zl.position.copy(pn.position);
          lit && ((Zl.position.x = lit.x), (Zl.position.y = lit.y + 0.12), (Zl.position.z = lit.z));
          Zl.intensity += (v - Zl.intensity) * 0.35;
        } else Zl.color.set("#b8ff3a");
      }
      if ((Pe.extras(ot.extra, n), Pe.update(n, Is.height), rt && rt.k === "race")) {
        let x = Hn[rt.i],
          g = x && (x.k === "shot" || x.k === "dunk");
        (Pe.race(rt.i, hn, rt.ghost, rt.count > 0 || ir.d ? 0 : rt.time),
          Pe.spot(g ? x.x : 0, g ? (x.k === "dunk" ? 1.1 : x.z) : 0, hn, !!g && !rt.done, "#ff7a18"));
      }
      if (rt && rt.k === "three") {
        let x = rt.spots[rt.i];
        (Pe.spot(x ? x[0] : 0, x ? x[1] : 0, hn, rt.state === "go" && !!x),
          Pe.racks?.forEach((g, f) =>
            g.balls.forEach((y, v) => {
              y.visible = f > rt.i || (f === rt.i && (rt.state === "go" || v >= rt.n));
            }),
          ));
      }
    }
    let c = i3.set(ot.ball.vz, 0, -ot.ball.vx),
      u = c.length();
    (n > 0 &&
      u > 0.05 &&
      (lx.setFromAxisAngle(c.divideScalar(u), Math.min(18, (u / lt.ballR) * 0.55 + (ot.ball.state === "air" ? -14 : 0)) * n),
      pn.quaternion.premultiply(lx)),
      me.net.update(
        n,
        [l, ...ot.extra].reduce((m, x) => (Math.hypot(x.x, x.y - 3, x.z) < Math.hypot(m.x, m.y - 3, m.z) ? x : m), l),
      ),
      ot.players.some((m) => m.act && m.act.sg && !m.act.drop) && (ql = 0.12),
      (ql = Math.max(0, ql - n)),
      (me.hang += ((ql > 0 ? 1 : 0) - me.hang) * (1 - Math.exp(-i * 14))),
      me.update(hn, i, We),
      me.feet?.(Ni, pn),
      r0(i, r),
      Fi.update(hn, i, l, We, me.kind === "alley"),
      (me.ex = Fi.ex));
    let h = r.players[mn];
    if (((Dr.visible = !!t && nt !== "over" && !Sa()), Dr.position.set(h.x, 0.022, h.z), me.paintScore && t)) {
      let m = h.tm;
      me.paintScore(ot.score[m], ot.score[1 - m], String(Math.ceil(Math.max(0, ot.clock))));
    }
    let d = Math.hypot(h.vx, h.vz);
    ((Op +=
      ((nt === "play" && h.bst > 0 && d > 4
        ? 0.085
        : nt === "play" && h.boost > 0 && d > 4
          ? 0.035
          : re.kind === "dunk" && re.cut
            ? 0.03
            : 0) -
        Op) *
      (1 - Math.exp(-i * 8))),
      (Si += (0 - Si) * (1 - Math.exp(-i * 7))),
      (qp *= Math.exp(-i * 9)),
      En.info.reset(),
      me.floor.render(En, me.scene, We, me.hide));
    let p = hr(h.x, 1.2, h.z).project(We);
    (es.render(me.scene, We, {
      look: me.look || 0,
      time: hn,
      dof: Bu,
      focus: Pr,
      speed: Op,
      flash: qp,
      fade: Si < 0.01 ? 0 : Si,
      sx: tt(p.x * 0.5 + 0.5),
      sy: tt(p.y * 0.5 + 0.5),
    }),
      s3(i, r),
      n3++);
  }
  function s3(i, t) {
    if ((Z.begin(), nt === "play" || nt === "pause" || nt === "over")) {
      rt ? L1(Z, rt, t, Ei, i) : xt ? r3(i, t) : qe || Z.list(or, ki, { slow: Pa, view: dx[lr], demo: !!$n });
      let e = t.players[mn],
        n = e.act;
      if (qe && nt === "play") {
        (Ke.layout(Z, ot, ot.players[mn], xt && xt.n === 6), Z.kb || Ke.draw(Z, i, e));
        let s = Z.k,
          r = 30 * Ke.u;
        Z.g.fillStyle = "rgba(9,17,31,.72)";
        Z.g.beginPath();
        Z.g.arc(Z.w - 44 * Ke.u, 52 * Ke.u, r, 0, 7);
        Z.g.fill();
        ((Z.g.lineWidth = 2 * Ke.u), (Z.g.strokeStyle = "rgba(206,224,244,.5)"), Z.g.stroke());
        for (let o of [-8, 5]) Z.slab(Z.w - 44 * Ke.u + o * Ke.u, 40 * Ke.u, 5 * Ke.u, 24 * Ke.u, "#fff", 1, 0);
        Z.hits.push({ id: "pause", x: Z.w - 84 * Ke.u, y: 10 * Ke.u, w: 84 * Ke.u, h: 84 * Ke.u });
      }
      if (n && n.cat === "shot" && Ve[n.kind].meter && (!n.done || n.t < n.rel + 0.25)) {
        let s = hr(e.x, e.y + 1.35, e.z).project(We);
        Z.meter(((s.x + 1) / 2) * Z.w + 74 * Z.k, ((1 - s.y) / 2) * Z.h, n);
      }
      (Z.drawPops(i), rt || Z.rhythm(e), qe || ((!rt || rt.k === "style" || rt.k === "race") && Z.stamina(e.sta, e.bcd || 0)));
    }
    if (
      (nt === "menu" && Z.menu(bo(), fe, wo[Bi[0]] || wo[0], zl[$r]),
      nt === "mode" && modeCards(Z, bo(), fe),
      nt === "lobby" && xt && Kg(Z, xt, { copied: Yp > hn, t: hn, touch: qe }),
      nt === "enter" && Wg(Z, Ur),
      nt === "over" && xt && ot.winner >= 0)
    ) {
      let e = ot.players[mn].tm,
        n = ot.winner === e,
        s = (r, o) => ot.T[r].reduce((l, a) => l + a.stats[o], 0);
      Z.panel(
        n ? "이겼다!" : "졌다",
        [
          [String(ot.score[e]), "점수", String(ot.score[1 - e])],
          ...[
            ["made", "넣은 슛"],
            ["dunks", "덩크"],
            ["steals", "스틸"],
            ["blocks", "블록"],
          ].map(([r, o]) => [String(s(e, r)), o, String(s(1 - e, r))]),
        ],
        bo(),
        fe,
        n ? te : "#ff5a5a",
      );
    }
    (nt === "select" && P1(Z, Mo, fe, Ua()),
      nt === "locker" && D1(Z, wo, Ia, Bi, di, Ua()),
      nt === "result" && $1(Z, rt, Ei, i, Mo[rt.k] || 0, Wp, bo(), fe, ux),
      nt === "pause" && Z.panel("잠시 멈춤", [], bo(), fe, _e),
      nt === "help" && (qe || xt ? Zg : (e, n, s) => e.help(n, s))(Z, bo(), fe, !qe || Z.kb),
      qe &&
        nt === "menu" &&
        Z.h > Z.w * 1.05 &&
        Z.text("옆으로 돌리면 더 넓게 볼 수 있어요", Z.w / 2, Z.h - 60 * Z.k, 34, { al: "center", w: 800, c: Nt }),
      qe &&
        nt === "help" &&
        Z.text(
          `화면 ${Z.w}x${Z.h}, 1초에 ${Lr.toFixed(0)}장, 화질 ${(As * 100).toFixed(0)}%${Ca ? ", 간단한 그리기 " + Ca : ""}`,
          Z.w / 2,
          Z.h - 22 * Z.k,
          16,
          { al: "center", w: 600, c: "#8f98b3" },
        ),
      Aa.has("fps") &&
        Z.text(
          `${Lr.toFixed(0)} fps  x${As.toFixed(1)}  ${En.info.render.calls} calls  ${(En.info.render.triangles / 1e3) | 0}k`,
          12,
          Z.h - 14,
          16,
          { w: 600 },
        ));
  }
  function r3(i, t) {
    let e = xt.n === 6;
    qg(Z, ot, mn, i, e ? ["우리 팀", "상대 팀"] : ["나", "친구"], [Ni[mn]?.who ?? 0, Ni.find((s, r) => ot.players[r].tm !== ot.players[mn].tm)?.who ?? 3], `${zl[me.kind] || ""} / ${e ? "3대3" : "1대1"}`);
    // 내 머리 위 하늘색 화살표
    let up = nt === "play" && sr(mn, 1.98)();
    up && icon(Z.g, "pick", up[0], up[1] - 8 * Z.k, 24 * Z.k, _e);
    for (let n = 0; n < t.players.length; n++) {
      if (n === mn) continue;
      let s = sr(n, 2.02)();
      if (!s) continue;
      let r = xt.seats[n],
        o = ot.players[n].tm === ot.players[mn].tm;
      (e || r) &&
        Z.text(r ? "친구" : o ? "동료" : "상대", s[0], s[1] - 6 * Z.k, r ? 21 : 16, {
          al: "center",
          w: 800,
          c: o ? "#a5f0ff" : "#ffc3a3",
          a: r ? 1 : 0.7,
        });
    }
    // 키보드로 할 때는 지금 쓸 수 있는 수비 키를 아래에 보여 준다
    nt === "play" && (!qe || Z.kb) && ot.phase === "live" && ot.ball.state === "held" && ot.players[ot.ball.owner].tm !== ot.players[mn].tm &&
      Z.text("F 스틸    Space 블록    E 슬라이드    Q 손 들기(꾹)    C 점프", Z.w / 2, Z.h - 34 * Z.k, 21, { al: "center", w: 700, c: "#d5e6f7" });
    (xt.quiet && Z.text("친구의 신호를 기다리는 중", Z.w / 2, 140 * Z.k, 25, { al: "center", c: Nt }),
      ot.phase === "live" && ot.needClear && ot.players[ot.off].tm === ot.players[mn].tm && Z.hint("먼저 3점 선 밖으로 나가야 해요", Nt));
  }
  function tc() {
    let i = innerWidth || 1280,
      t = innerHeight || 720,
      e = Math.min(devicePixelRatio || 1, fi.dpr);
    if ((Z.size(i, t, Math.min(As < 0.85 ? 1.5 : 2, devicePixelRatio || 1)), !En)) return;
    let n = e * As;
    En.setPixelRatio(1);
    let s = Math.max(8, Math.round(i * n)),
      r = Math.max(8, Math.round(t * n));
    (Is.width !== s || Is.height !== r || es.W !== s || es.H !== r || me.fit !== s) &&
      ((me.fit = s), En.setSize(s, r, !1), es.size(s, r, 1), me.floor.size(s, r));
  }
  rn.get("music", !0) === !1 && (Fl.music = !1);
  window.__g = {
    rules: { uo, ua, Nn, Ru, Z1, lane, seatStats, EASY, kn },
    get duel() {
      return xt;
    },
    get mi() {
      return mn;
    },
    hand: Ke,
    tapRoom: Yl,
    openRoom: $a,
    pickKit: s0,
    setMap: zr,
    get view() {
      return Xu;
    },
    COURSE: Hn,
    get S() {
      return ot;
    },
    get actors() {
      return Ni;
    },
    get W() {
      return me;
    },
    get cam() {
      return We;
    },
    get mode() {
      return nt;
    },
    set mode(i) {
      nt = i;
    },
    keys: ts,
    pend: tn,
    choose: Ra,
    tickFrame: _x,
    startChal: Ku,
    get chal() {
      return rt;
    },
    get fx() {
      return Pe;
    },
    get take() {
      return Ju;
    },
    get ghost() {
      return ir;
    },
    get ballMesh() {
      return pn;
    },
    best: Mo,
    wear: Bi,
    putOn: s0,
    cast(i, who) {
      ar = Ql(i, who);
      La([ar]);
      ar.snap(ot.players[0]);
      return ar;
    },
    sfx: ct,
    hold: !1,
    ui: Z,
    demo: (i) => {
      ((ki = qn.findIndex((t) => t.k === i)), (nt = "play"), i0());
    },
    SKILLS: qn,
    get marks() {
      return or;
    },
    get demoOn() {
      return !!$n;
    },
    reset: () => {
      (Hi(), (nt = "play"));
    },
    clearView() {
      ((Ti = null), (cr = !0), (Si = 0));
    },
    post: () => es,
    renderer: () => En,
    get fps() {
      return Lr;
    },
    get res() {
      return As;
    },
    get plan() {
      return Ca;
    },
    get dead() {
      return ju;
    },
    Q: fi,
    look: mx,
    cine: re,
    create: uo,
    setup: ru,
    freeCam(i, t, e = 40) {
      r0 = () => {
        (We.position.set(...i),
          We.up.set(0, 1, 0),
          We.lookAt(...t),
          (We.fov = e),
          (We.aspect = Z.w / Z.h),
          We.updateProjectionMatrix(),
          We.updateMatrixWorld());
      };
    },
  };
  Jw().catch((i) => {
    (console.error(i), Z.begin(), Z.loading(0, "불러오지 못했어요: " + i.message), window.__say?.("불러오지 못했어요: " + i.message));
  });
})();

