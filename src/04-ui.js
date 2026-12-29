  var gp = '"Pretendard","Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',
    Vt = "#ff2d8e",
    _e = "#2fe0ff",
    Nt = "#ffd23f",
    te = "#4dff9a",
    nw = (...i) => i.map(([t, e]) => ({ g: 0, k: t, ko: Fn[t].ko, h: e })),
    xp = (i, ...t) => t.map(([e, n, s]) => ({ g: i, k: e, ko: s || (Ve[e] || {}).ko || Pn[e], h: n })),
    fu = ["드리블", "슛", "레이업", "덩크"],
    qn = [
      ...nw(
        ["cross", "Q"],
        ["dcross", "Q를 빠르게 두 번"],
        ["mcross", "Shift로 달리며 Q"],
        ["behind", "E"],
        ["mbehind", "Shift로 달리며 E"],
        ["spin", "R"],
        ["halfspin", "Shift를 누른 채 R"],
        ["legs", "F"],
        ["legs2", "F를 빠르게 두 번"],
        ["snatch", "Shift를 누른 채 F"],
        ["hesi", "C"],
        ["hesiesc", "Shift로 달리며 C"],
        ["step", "X"],
        ["sidestep", "A나 D를 누른 채 X"],
        ["stepcross", "Shift를 누른 채 X"],
        ["inout", "V"],
        ["iocross", "Shift를 누른 채 V"],
        ["shamgod", "Z"],
        ["legsbehind", "Shift를 누른 채 Z"],
        ["sizeup", "숫자 3"],
        ["stutter", "숫자 4"],
        ["jab", "숫자 5"],
      ),
      ...xp(
        1,
        ["jumper", "Space 톡. 꾹 눌렀다가 초록 칸에서 떼면 더 정확해요"],
        ["pullup", "달려가다가 Space"],
        ["stepj", "X로 물러난 바로 뒤 Space"],
        ["spinj", "골대에서 떨어진 곳에서 R로 돌면서 Space"],
        ["hopj", "골대에서 떨어진 곳에서 달리며 H"],
        ["pump", "H", "슛 페이크"],
        ["fade", "골대 반대로 가며 Space"],
        ["postfade", "골대 가까이서 반대로 가며 Space"],
        ["shake", "여기서 골라 두고 골대 가까이서 Space"],
        ["hook", "골대 가까이, 옆으로 가며 Space"],
      ),
      ...xp(
        2,
        ["layup", "골대 바로 앞에서 Space"],
        ["floater", "뛰지 않고 들어가며 Space"],
        ["euro", "W와 옆 키를 같이 누르고 Space"],
        ["hopstep", "골대로 달려가며 H"],
        ["spinlay", "골대 가까이서 R 바로 뒤 Space"],
        ["cradle", "골대 가까이서 E 바로 뒤 Space"],
        ["scoop", "골대 가까이서 C 바로 뒤 Space"],
        ["dclutch", "레이업으로 뜬 다음 Space 한 번 더"],
        ["upunder", "H로 속이고 바로 Space"],
        ["reverse", "골대 옆 끝줄 쪽에서 Space"],
      ),
      ...xp(
        3,
        ...["one", "two", "lefty", "tomahawk", "windmill", "cradled", "clutchd", "revd", "spin360", "between"].map((i) => [
          i,
          "여기서 골라 두고 Shift로 달려들며 Space",
        ]),
        ["oop", "G"],
      ),
    ],
    du = class {
      constructor(t) {
        ((this.c = t), (this.g = t.getContext("2d")), (this.pops = []), (this.hits = []), (this.bump = [0, 0]));
      }
      size(t, e, n) {
        (this.w === t && this.h === e && this.d === n) ||
          ((this.w = t), (this.h = e), (this.d = n), (this.c.width = t * n), (this.c.height = e * n));
      }
      begin() {
        let t = this.g;
        (t.setTransform(this.d, 0, 0, this.d, 0, 0),
          t.clearRect(0, 0, this.w, this.h),
          (this.k = this.pad ? tt(Math.min(this.w / 1280, this.h / 900), 0.4, 1.5) : tt(Math.min(this.w / 1600, this.h / 900), 0.55, 1.6)),
          (this.hits = []));
      }
      text(t, e, n, s, r = {}) {
        let o = this.g;
        (o.save(),
          o.translate(e, n),
          r.skew && o.transform(1, 0, -0.18, 1, 0, 0),
          r.scale && o.scale(r.scale, r.scale),
          (o.globalAlpha = r.a ?? 1),
          (o.font = `${r.w || 800} ${Math.max(s * this.k, this.pad ? 11 : 0)}px ${gp}`),
          (o.textAlign = r.al || "left"),
          (o.textBaseline = r.base || "middle"),
          r.glow
            ? ((o.shadowColor = r.glow), (o.shadowBlur = (r.blur || 18) * this.k))
            : ((o.shadowColor = "rgba(0,0,0,.75)"), (o.shadowBlur = 6 * this.k), (o.shadowOffsetY = 1)),
          // 밝은 마루 위에서도 읽히게 얇은 어두운 테두리를 두른다
          me && me.look && !r.glow && ((o.strokeStyle = "rgba(6,8,18,.62)"), (o.lineWidth = Math.max(2, 3.4 * this.k)), (o.lineJoin = "round"), o.strokeText(t, 0, 0)),
          (o.fillStyle = r.c || "#fff"),
          o.fillText(t, 0, 0));
        let l = o.measureText(t).width;
        return (o.restore(), l);
      }
      slab(t, e, n, s, r, o = 1, l = 10) {
        let a = this.g,
          c = l * this.k;
        (a.save(),
          (a.globalAlpha = o),
          (a.fillStyle = r),
          a.beginPath(),
          a.moveTo(t + c, e),
          a.lineTo(t + n + c, e),
          a.lineTo(t + n - c, e + s),
          a.lineTo(t - c, e + s),
          a.closePath(),
          a.fill(),
          a.restore());
      }
      pop(t, e = {}) {
        (this.pops.push({ s: t, t: 0, life: 1.5, ...e }), this.pops.length > 7 && this.pops.shift());
      }
      board(t, e, n, s) {
        let r = this.k,
          o = this.w,
          l = 26 * r,
          a = 54 * r,
          c = 250 * r,
          u = 92 * r,
          h = this.g;
        for (let m of [0, 1]) {
          this.bump[m] *= Math.exp(-s * 5);
          let x = m ? o / 2 + u / 2 : o / 2 - u / 2 - c;
          (this.slab(x, l, c, a, "rgba(8,9,20,.80)", 1), this.slab(m ? x + c - 8 * r : x, l, 8 * r, a, n[m], 1));
          let g = t.ball.state === "held" && t.ball.owner === m;
          (this.text(e[m], m ? x + c - 26 * r : x + 26 * r, l + a / 2, 23, { al: m ? "right" : "left", skew: 1 }),
            this.text(String(t.score[m]), m ? x + 40 * r : x + c - 40 * r, l + a / 2 + 1, 38, {
              al: "center",
              skew: 1,
              w: 900,
              scale: 1 + this.bump[m] * 0.6,
              c: this.bump[m] > 0.05 ? Nt : "#fff",
            }),
            g && ((h.fillStyle = "#ff8a3c"), h.beginPath(), h.arc(m ? x + 78 * r : x + c - 78 * r, l + a / 2, 5.5 * r, 0, 7), h.fill()));
        }
        let d = Math.max(0, t.clock),
          p = d < 5 && t.phase === "live";
        (this.slab(o / 2 - u / 2, l, u, a, p ? "rgba(190,20,50,.92)" : "rgba(22,24,46,.92)"),
          this.text(d < 5 ? d.toFixed(1) : String(Math.ceil(d)), o / 2, l + a / 2 + 1, 30, { al: "center", w: 900, skew: 1 }));
      }
      meter(t, e, n) {
        let s = Ve[n.kind],
          r = this.g,
          o = this.k,
          l = 74 * o,
          a = 0.95,
          c = -0.95,
          u = (m) => j(a, c, tt(m / s.max)),
          h = n.up !== void 0 ? n.up : n.t,
          d = (m, x, g, f) => {
            ((r.strokeStyle = g), (r.lineWidth = f * o), r.beginPath(), r.arc(t - l * 0.35, e, l, u(m), u(x), !0), r.stroke());
          };
        (r.save(),
          (r.lineCap = "butt"),
          d(0, s.max, "rgba(6,8,18,.75)", 17),
          d(0, h, n.up !== void 0 && Math.abs(h - s.rel) < 0.03 ? te : "#fff", 9),
          d(s.rel - 0.03, s.rel + 0.03, te, 17),
          (r.globalAlpha = 0.9),
          d(s.rel - 0.03, s.rel + 0.03, te, 17));
        let p = u(h);
        ((r.strokeStyle = "#fff"),
          (r.lineWidth = 4 * o),
          r.beginPath(),
          r.moveTo(t - l * 0.35 + Math.cos(p) * (l - 13 * o), e + Math.sin(p) * (l - 13 * o)),
          r.lineTo(t - l * 0.35 + Math.cos(p) * (l + 13 * o), e + Math.sin(p) * (l + 13 * o)),
          r.stroke(),
          r.restore());
      }
      drawPops(t) {
        let e = this.k,
          n = 0;
        for (let s of this.pops) s.t += t;
        this.pops = this.pops.filter((s) => s.t < s.life);
        for (let s = this.pops.length - 1; s >= 0; s--) {
          let r = this.pops[s],
            o = r.t / r.life;
          if (r.dunk) {
            this.slam(r);
            continue;
          }
          let l = V(0, 0.08, o) * (1 - V(0.72, 1, o)),
            a = 1 + (1 - V(0, 0.12, o)) * 0.45;
          if (r.big)
            this.text(r.s, this.w / 2, this.h * (r.y || 0.3), r.z || 74, {
              al: "center",
              a: l,
              scale: a,
              skew: 1,
              w: 900,
              c: r.c || "#fff",
              glow: r.g || Vt,
              blur: 34,
            });
          else if (r.at) {
            let c = r.at();
            c && this.text(r.s, c[0], c[1] - 26 * e * o, r.z || 24, { al: "center", a: l, scale: a, c: r.c || "#fff", skew: 1 });
          } else
            (this.text(r.s, 56 * e, this.h * 0.62 - n * 44 * e, r.z || 32, {
              a: l * (1 - n * 0.16),
              scale: a,
              skew: 1,
              c: r.c || "#fff",
              glow: r.g,
            }),
              n++);
        }
      }
      slam(t) {
        let e = this.g,
          n = this.k,
          s = t.t,
          r = this.w / 2,
          o = this.h * 0.75,
          l = tt(s / 0.11),
          a = j(3.4, 1, 1 - (1 - l) ** 3) * (1 + 0.1 * Math.exp(-s * 9) * Math.sin(s * 60)) * (1 + s * 0.035),
          c = tt(s / 0.05) * (1 - V(t.life - 0.28, t.life, s)),
          u = Math.min(168, 1500 / Math.max(5, t.s.length)),
          h = Math.exp(-s * 8) * 16 * n;
        (e.save(), (e.globalCompositeOperation = "lighter"), e.translate(r, o));
        let d = tt((s - 0.07) / 0.5),
          p = 26;
        for (let f = 0; f < p; f++) {
          let y = (f / p) * Math.PI * 2 + Math.sin(f * 7.3) * 0.1,
            v = j(120, 520, 1 - (1 - d) ** 3) * n * (1 + 0.5 * Math.sin(f * 3.7)),
            b = v + j(260, 40, d) * n,
            _ = Math.cos(y),
            w = Math.sin(y) * 0.5,
            R = 0.012;
          ((e.globalAlpha = (1 - d) * 0.55 * (s > 0.07 ? 1 : 0)),
            (e.fillStyle = f % 3 ? Vt : Nt),
            e.beginPath(),
            e.moveTo(_ * v, w * v),
            e.lineTo(Math.cos(y + R) * b, Math.sin(y + R) * 0.5 * b),
            e.lineTo(Math.cos(y - R) * b, Math.sin(y - R) * 0.5 * b),
            e.fill());
        }
        (e.restore(),
          e.save(),
          (e.globalAlpha = c),
          e.translate(r + Math.sin(s * 90) * h, o + Math.cos(s * 77) * h),
          e.rotate(-0.05),
          e.transform(1, 0, -0.2, 1, 0, 0),
          e.scale(a, a),
          (e.font = `900 ${u * n}px ${gp}`),
          (e.textAlign = "center"),
          (e.textBaseline = "middle"),
          (e.lineJoin = "round"));
        let m = Math.min(1, (this.w * 0.8) / e.measureText(t.s).width),
          x = u * n * m;
        ((e.font = `900 ${x}px ${gp}`),
          (e.shadowColor = Vt),
          (e.shadowBlur = 60 * n),
          (e.lineWidth = x * 0.2),
          (e.strokeStyle = "#1a0014"),
          e.strokeText(t.s, 0, 0),
          (e.shadowBlur = 0),
          (e.fillStyle = Vt),
          e.fillText(t.s, x * 0.045, x * 0.05),
          (e.lineWidth = x * 0.035),
          (e.strokeStyle = "#fff"),
          e.strokeText(t.s, 0, 0));
        let g = e.createLinearGradient(0, -x * 0.5, 0, x * 0.5);
        (g.addColorStop(0, "#fff"),
          g.addColorStop(0.46, "#ffe98a"),
          g.addColorStop(0.54, "#ff9a2e"),
          g.addColorStop(1, "#ff2d8e"),
          (e.fillStyle = g),
          e.fillText(t.s, 0, 0),
          e.restore());
      }
      rhythm(t) {
        let e = t.rhythm;
        if (e <= 0) return;
        let n = this.k,
          s = this.h * 0.62 + 42 * n,
          r = tt(t.rt / 0.5);
        for (let o = 0; o < 4; o++)
          this.slab(56 * n + o * 40 * n, s, 30 * n, 9 * n, o < e ? [_e, te, Nt, Vt][o] : "rgba(255,255,255,.18)", r, 4);
      }
      hint(t, e = "#fff") {
        this.text(t, this.w / 2, this.h - 54 * this.k, 24, { al: "center", c: e });
      }
      stamina(t, e = 0) {
        if (t > 0.97 && e <= 0) return;
        let n = this.k,
          s = 190 * n,
          r = this.w / 2 - s / 2,
          o = this.h - 78 * n;
        (this.slab(r, o, s, 7 * n, "rgba(0,0,0,.55)", 1, 3),
          this.slab(r, o, s * t, 7 * n, t < 0.25 ? "#ff5a5a" : _e, 0.95, 3),
          this.text("순간 가속 Tab", r + s + 22 * n, o + 3 * n, 17, { w: 700, c: e > 0 ? "#7f88a3" : te }));
      }
      button(t, e, n, s, r, o, l, a) {
        let c = this.k;
        (this.slab(n, s, r, o, l ? Vt : "rgba(9,10,24,.72)", l ? 0.94 : 1, 12),
          l || this.slab(n, s, 5 * c, o, "rgba(255,255,255,.5)", 1, 12),
          this.text(e, n + 28 * c, s + o / 2, 27, { skew: 1, c: "#fff" }),
          a && this.text(a, n + r - 18 * c, s + o / 2, 18, { al: "right", w: 600, c: l ? "#ffe3f0" : "#aeb6cc" }),
          this.hits.push({ id: t, x: n, y: s, w: r, h: o }));
      }
      title(t) {
        let e = this.k,
          n = 92 * e,
          s = 150 * e,
          r = Math.sin(t * 1.7) + Math.sin(t * 4.3) > 1.6 && Math.sin(t * 60) > 0 ? 0.35 : 1;
        (this.text("네온 코트", n, s, 104, { w: 900, skew: 1, c: "#fff", glow: Vt, blur: 46, a: r }),
          this.text(this.pad ? "친구와 1대1, 그리고 3대3" : "거리 농구, 기술 53가지와 도전 5가지", n + 6 * e, s + 78 * e, 27, {
            skew: 1,
            c: "#bfeaff",
            w: 700,
          }));
      }
      menu(t, e, n) {
        this.title(n);
        let s = this.k;
        // 낮은 화면에서도 마지막 칸까지 보이게 칸 간격을 줄이고, 휴대폰을 눕히면 두 줄로 나눈다
        let top = 292 * s,
          left = this.h - top - (this.pad ? 18 : 60) * s,
          two = this.pad && this.w > this.h && left / t.length < 46,
          rows = two ? Math.ceil(t.length / 2) : t.length,
          step = Math.min((two ? 104 : 72) * s, left / rows);
        (t.forEach((r, o) =>
          this.button(r.id, r.s, (92 + (two ? ((o / rows) | 0) * 452 : 0)) * s, top + (o % rows) * step, 430 * s, step * 0.82, o === e, r.sub),
        ),
          this.pad || this.text("위아래 키와 Enter, 또는 마우스", 92 * s, top + rows * step + 24 * s, 18, { w: 600, c: "#9aa3bd" }));
      }
      shade(t = 0.6) {
        ((this.g.fillStyle = `rgba(5,6,16,${t})`), this.g.fillRect(0, 0, this.w, this.h));
      }
      help(t, e) {
        this.shade(0.74);
        let n = this.k,
          s = this.w / 2 - 560 * n,
          r = Math.max(40 * n, this.h / 2 - 390 * n);
        this.text("조작 방법", s, r + 20 * n, 48, { w: 900, skew: 1, glow: Vt });
        let o = (l, a, c, u) => {
          (this.text(a, l, r + 96 * n, 25, { c: u, skew: 1 }),
            c.forEach(([h, d], p) => {
              (this.text(h, l, r + (142 + p * 39) * n, 21, { c: Nt }), this.text(d, l + 178 * n, r + (142 + p * 39) * n, 21, { w: 600 }));
            }));
        };
        (o(
          s,
          "움직임과 드리블",
          [
            ["W A S D", "움직이기"],
            ["Shift", "빨리 달리기"],
            ["Tab", "순간 가속"],
            ["Q", "크로스오버, 두 번: 더블"],
            ["E", "비하인드 백"],
            ["R", "스핀무브"],
            ["F", "레그스루, 두 번: 더블"],
            ["C", "헤지테이션"],
            ["X", "스텝백, A나 D와: 사이드 스텝백"],
            ["V", "인앤아웃"],
            ["Z", "샴갓"],
            ["3 4 5", "사이즈업, 스터터, 잽스텝"],
            ["Shift와 함께", "위 기술의 센 버전이 나와요"],
          ],
          _e,
        ),
          o(
            s + 590 * n,
            "슛과 덩크",
            [
              ["Space", "공 있으면 슛, 없으면 점프"],
              ["Shift, Space", "골대로 달려들며: 덩크"],
              ["H", "슛 페이크, 달리며: 홉스텝, 홉 점프슛"],
              ["G", "백보드 앨리웁"],
              ["꽂고 Space", "누르고 있으면 림에 매달려 흔들려요"],
            ],
            te,
          ),
          this.text("목록에서 슛, 레이업, 덩크를 골라 두면", s + 590 * n, r + 344 * n, 21, { w: 700, c: "#fff" }),
          this.text("Space를 눌렀을 때 그 기술이 먼저 나와요.", s + 590 * n, r + 374 * n, 21, { w: 700, c: "#fff" }),
          this.text("기술 연습장", s + 590 * n, r + 426 * n, 25, { c: Vt, skew: 1 }),
          [
            ["↑ ↓ / ← →", "기술 / 묶음 고르기"],
            ["Enter", "시범 보기"],
            ["1 / 2", "통과 / 고치기 표시"],
            ["B", "시범을 느리게 보기 (끝나면 꺼져요)"],
            ["T", "카메라 바꾸기"],
          ].forEach(([l, a], c) => {
            (this.text(l, s + 590 * n, r + (470 + c * 39) * n, 21, { c: Nt }),
              this.text(a, s + 768 * n, r + (470 + c * 39) * n, 21, { w: 600 }));
          }),
          t.forEach((l, a) => this.button(l.id, l.s, s + a * 260 * n, r + 690 * n, 230 * n, 56 * n, a === e)));
      }
      list(t, e, n) {
        let s = this.k,
          r = this.w - 372 * s,
          o = 34 * s,
          l = 29 * s,
          a = qn.filter((d) => t[d.k]).length,
          c = qn[e].g,
          u = qn.map((d, p) => [d, p]).filter(([d]) => d.g === c);
        (this.slab(r - 24 * s, o - 16 * s, 380 * s, 106 * s + u.length * l, "rgba(7,8,20,.72)", 1, 0),
          this.text(`기술 심사 ${a} / ${qn.length}`, r, o + 10 * s, 24, { skew: 1, c: _e }),
          fu.forEach((d, p) => {
            let m = 82 * s,
              x = r - 6 * s + p * 86 * s,
              g = o + 48 * s;
            (this.slab(x, g - 15 * s, m, 30 * s, p === c ? _e : "rgba(255,255,255,.12)", 1, 3),
              this.text(d, x + m / 2, g + s, 17, { al: "center", w: 800, c: p === c ? "#06121c" : "#d5dbea" }),
              this.hits.push({ id: "g" + p, x, y: g - 15 * s, w: m, h: 30 * s }));
          }),
          u.forEach(([d, p], m) => {
            let x = o + 88 * s + m * l,
              g = t[d.k],
              f = p === e;
            (f && this.slab(r - 14 * s, x - l / 2, 352 * s, l, Vt, 0.85, 5),
              this.text(d.ko, r + 4 * s, x, 18.5, { w: f ? 900 : 700 }),
              g &&
                this.text(g === 1 ? "통과" : "고치기", r + 330 * s, x, 16.5, {
                  al: "right",
                  w: 900,
                  c: f ? "#fff" : g === 1 ? te : "#ff9a5a",
                }),
              this.hits.push({ id: p, x: r - 20 * s, y: x - l / 2, w: 360 * s, h: l }));
          }));
        let h = qn[e];
        (this.text(h.ko, 56 * s, this.h - 178 * s, 40, { skew: 1, c: Nt, w: 900 }),
          this.text(h.h, 56 * s, this.h - 134 * s, 23),
          this.text(
            `Enter 시범    ↑↓ 기술    ←→ 묶음    1 통과    2 고치기    ${n.demo ? "B 느리게 " + (n.slow ? "켜짐" : "꺼짐") + "    " : ""}T 카메라 ${n.view}    Esc 멈춤`,
            56 * s,
            this.h - 36 * s,
            19,
            { w: 600, c: "#c7cee2" },
          ),
          n.demo &&
            this.text(n.slow ? "시범 중, 느리게 보기" : "시범 중", this.w / 2, 46 * s, 26, { al: "center", skew: 1, c: Vt, w: 900 }));
      }
      panel(t, e, n, s, r = Vt) {
        this.shade(0.55);
        let o = this.k,
          l = this.w / 2,
          a = this.h / 2 - 220 * o;
        (this.text(t, l, a, 76, { al: "center", w: 900, skew: 1, glow: r, blur: 40 }),
          e.forEach((c, u) => {
            Array.isArray(c)
              ? (this.text(c[0], l - 170 * o, a + (96 + u * 36) * o, 24, { al: "right", w: 900 }),
                this.text(c[1], l, a + (96 + u * 36) * o, 21, { al: "center", w: 600, c: "#aeb6cc" }),
                this.text(c[2], l + 170 * o, a + (96 + u * 36) * o, 24, { w: 900 }))
              : this.text(c, l, a + (96 + u * 36) * o, 24, { al: "center", w: 600, c: "#d5dbea" });
          }),
          n.forEach((c, u) =>
            this.button(c.id, c.s, l - 190 * o, a + (126 + e.length * 36 + u * 68) * o, 380 * o, 56 * o, u === s, c.sub),
          ));
      }
      loading(t, e) {
        ((this.g.fillStyle = "#05060f"), this.g.fillRect(0, 0, this.w, this.h));
        let n = this.k;
        (this.text("네온 코트", this.w / 2, this.h / 2 - 40 * n, 84, { al: "center", w: 900, skew: 1, glow: Vt, blur: 40 }),
          this.slab(this.w / 2 - 180 * n, this.h / 2 + 40 * n, 360 * n, 8 * n, "rgba(255,255,255,.15)", 1, 3),
          this.slab(this.w / 2 - 180 * n, this.h / 2 + 40 * n, 360 * n * t, 8 * n, Vt, 1, 3),
          this.text(e, this.w / 2, this.h / 2 + 78 * n, 20, { al: "center", w: 600, c: "#aeb6cc" }));
      }
    };
  var iw = { dunk: "덩크", layup: "레이업", euro: "유로스텝", fade: "페이더웨이", stepj: "스텝백 슛", jumper: "슛" },
    pu = class {
      constructor() {
        ((this.p = new Map()),
          (this.stick = null),
          (this.held = {}),
          (this.edge = {}),
          (this.list = []),
          (this.glow = {}),
          (this.used = 0));
      }
      size(t) {
        let e = (this.u = tt(Math.min(t.w / 1180, t.h / 820), 0.52, 1.25));
        return ((this.w = t.w), (this.h = t.h), e);
      }
      layout(t, e, n, s) {
        let r = this.size(t),
          o = e.ball,
          l = o.state === "held" && o.owner === n.i,
          a = o.state === "held" && !l && e.players[o.owner].tm === n.tm,
          c = t.w - 122 * r,
          u = t.h - 132 * r,
          h = (m, x) => [c + Math.cos((x * Math.PI) / 180) * m * r, u - Math.sin((x * Math.PI) / 180) * m * r],
          d = [],
          p = (m, x, g, f, y, v) => d.push({ id: m, ko: x, r: g * r, x: f[0], y: f[1], c: y, sub: v });
        if (l || (e.solo && o.state !== "held")) {
          let m = l ? rp(e, n, this.vec(Nn())) : null;
          (p("shoot", l ? iw[m] || "슛" : "점프", 66, [c, u], l && m === "dunk" ? Nt : Vt),
            l &&
              (p("cross", "크로스오버", 43, h(146, 186), _e),
              p("legs", "레그스루", 43, h(146, 150), _e),
              p("spin", "스핀무브", 43, h(146, 114), _e),
              p("step", "스텝백", 43, h(146, 78), _e),
              s && p("pass", "패스", 50, h(252, 157), te)),
            p("burst", "가속", 40, s && l ? h(244, 127) : h(236, 140), Nt));
        } else
          a
            ? (p("pass", "패스 줘", 62, [c, u], te), p("burst", "가속", 42, h(148, 150), Nt))
            : (p("shoot", o.state === "held" ? "블록" : "점프", 66, [c, u], Vt),
              p("steal", "스틸", 52, h(152, 172), _e),
              p("burst", "가속", 42, h(148, 122), Nt));
        return ((this.list = d), d);
      }
      hit(t, e) {
        let n = null,
          s = 1e9;
        for (let r of this.list) {
          let o = Math.hypot(t - r.x, e - r.y) - r.r;
          o < 16 * this.u && o < s && ((s = o), (n = r));
        }
        return n;
      }
      down(t, e, n) {
        let s = this.hit(e, n);
        return s
          ? (this.p.set(t, { b: s.id }), (this.held[s.id] = !0), (this.edge[s.id] = !0), (this.glow[s.id] = 1), !0)
          : e < this.w * 0.5 && !this.stick
            ? ((this.stick = { id: t, x0: e, y0: n, x: e, y: n }), this.used++, !0)
            : !1;
      }
      move(t, e, n) {
        let s = this.stick;
        if (s && s.id === t) {
          ((s.x = e), (s.y = n));
          let r = 74 * this.u,
            o = Math.hypot(e - s.x0, n - s.y0);
          if (o > r * 1.25) {
            let l = 1 - (r * 1.25) / o;
            ((s.x0 += (e - s.x0) * l), (s.y0 += (n - s.y0) * l));
          }
        }
      }
      up(t) {
        this.stick && this.stick.id === t && (this.stick = null);
        let e = this.p.get(t);
        e && (this.p.delete(t), [...this.p.values()].some((n) => n.b === e.b) || (this.held[e.b] = !1));
      }
      clear() {
        (this.p.clear(), (this.stick = null), (this.held = {}), (this.edge = {}));
      }
      vec(t) {
        let e = this.stick;
        if (!e) return t;
        let n = 74 * this.u,
          s = (e.x - e.x0) / n,
          r = (e.y - e.y0) / n,
          o = Math.hypot(s, r);
        if (o < 0.16) return t;
        let l = Math.min(1, (o - 0.16) / 0.62) / o;
        return ((t.mx = s * l), (t.mz = r * l), (t.sprint = o > 0.96), t);
      }
      read(t) {
        this.vec(t);
        let e = this.edge,
          n = this.held;
        ((t.shoot = t.shoot || !!n.shoot || !!e.shoot),
          (t.steal = t.steal || !!n.steal || !!e.steal),
          e.burst && (t.burst = !0),
          e.pass && (t.pass = !0));
        for (let s of ["cross", "legs", "spin", "step"]) e[s] && (t.move = s);
        return ((this.edge = {}), t);
      }
      draw(t, e, n) {
        let s = t.g,
          r = this.u,
          o = t.k;
        s.save();
        let l = this.stick,
          a = l ? l.x0 : 156 * r,
          c = l ? l.y0 : t.h - 160 * r,
          u = 74 * r,
          h = l ? 1 : 0.55,
          d = l ? Math.hypot(l.x - l.x0, l.y - l.y0) : 0,
          p = d > u * 0.96;
        ((s.globalAlpha = h),
          (s.lineWidth = 3 * r),
          (s.fillStyle = "rgba(8,10,24,.38)"),
          (s.strokeStyle = p ? te : "rgba(255,255,255,.55)"),
          s.beginPath(),
          s.arc(a, c, u * 1.18, 0, 7),
          s.fill(),
          s.stroke());
        let m = d > u ? u / d : 1;
        ((s.fillStyle = p ? te : "rgba(255,255,255,.85)"),
          s.beginPath(),
          s.arc(l ? l.x0 + (l.x - l.x0) * m : a, l ? l.y0 + (l.y - l.y0) * m : c, 30 * r, 0, 7),
          s.fill(),
          s.restore(),
          !l &&
            this.used < 3 &&
            (t.text("움직이기", a, c - u * 1.18 - 22 * r, (19 * r) / o, { al: "center", w: 700 }),
            t.text("끝까지 밀면 달려요", a, c + u * 1.18 + 20 * r, (15 * r) / o, { al: "center", w: 600, c: "#cfd7ea" })));
        for (let x of this.list) {
          let g = this.held[x.id],
            f = x.id === "burst" && n.bcd > 0 ? tt(n.bcd / 1.25) : 0;
          this.glow[x.id] = Math.max(g ? 0.8 : 0, (this.glow[x.id] || 0) * Math.exp(-e * 7));
          let y = this.glow[x.id],
            v = x.r > 60 * r;
          (s.save(),
            (s.fillStyle = "rgba(8,10,24,.55)"),
            s.beginPath(),
            s.arc(x.x, x.y, x.r * (1 + y * 0.06), 0, 7),
            s.fill(),
            (s.globalAlpha = (v ? 0.55 : 0.2) + y * 0.45),
            (s.fillStyle = x.c),
            s.fill(),
            (s.globalAlpha = f ? 0.35 : 1),
            (s.lineWidth = (v ? 4 : 3) * r),
            (s.strokeStyle = x.c),
            s.stroke(),
            f && ((s.globalAlpha = 1), s.beginPath(), s.arc(x.x, x.y, x.r, -Math.PI / 2, -Math.PI / 2 + (1 - f) * 2 * Math.PI), s.stroke()),
            s.restore());
          let b = [...x.ko].length,
            _ = Math.min(v ? 30 : 21, ((x.r / r) * 1.62) / b);
          t.text(x.ko, x.x, x.y + 1, (_ * r) / o, { al: "center", w: 900, a: f ? 0.5 : 1 });
        }
      }
    },
    mu = () => {
      try {
        let t = new URLSearchParams(location.search);
        if (t.has("ipad")) return !0;
        if (t.has("pc")) return !1;
      } catch {}
      return (
        (navigator.maxTouchPoints || 0) > 1 &&
        (/iPad|iPhone|Macintosh/.test(navigator.userAgent) || matchMedia("(pointer: coarse)").matches)
      );
    },
    jg = (i, t, e, n, s, r) => i.hits.push({ id: t, x: e, y: n, w: s, h: r });
  function Ts(i, t, e, n, s, r, o, l = "rgba(9,10,24,.80)", a = 26, c = "#fff") {
    (i.slab(n, s, r, o, l, 1, 8), i.text(e, n + r / 2, s + o / 2 + 1, a, { al: "center", w: 900, c }), jg(i, t, n, s, r, o));
  }
  function Kg(i, t, e) {
    let n = i.k,
      s = i.w,
      r = i.h,
      o = s / 2,
      l = i.g,
      a = t.state === "dead";
    if (
      (i.shade(0.58), i.text(t.n === 2 ? "친구와 1대1" : "3대3", o, 86 * n, 64, { al: "center", w: 900, skew: 1, glow: Vt, blur: 34 }), a)
    ) {
      (i.text(t.why, o, r * 0.42, 30, { al: "center", w: 800, c: "#ffd9a0" }),
        Ts(i, "back", "돌아가기", o - 330 * n, r * 0.56, 300 * n, 76 * n),
        Ts(i, "enter", "번호로 들어가기", o + 30 * n, r * 0.56, 300 * n, 76 * n));
      return;
    }
    if (t.state === "open") {
      (i.text("방을 여는 중", o, r * 0.45, 32, { al: "center", c: "#d5dbea" }),
        Ts(i, "back", "돌아가기", o - 150 * n, r - 130 * n, 300 * n, 72 * n));
      return;
    }
    if (
      (t.host && !t.solo
        ? (i.text(t.code.replace(/(...)(...)/, "$1 $2"), o, 186 * n, 84, { al: "center", w: 900, c: _e, glow: _e, blur: 22 }),
          i.text(Ta === "free" ? "링크만 누르면 바로 들어와요. 가입도 계정도 필요 없어요" : "친구에게 링크를 보내면 바로 들어올 수 있어요", o, 252 * n, 23, { al: "center", w: 700, c: "#d5dbea" }),
          t.link
            ? Ts(i, "copy", e.copied ? "됐어요!" : Ta === "free" && e.touch ? "친구에게 보내기" : "링크 복사", o - 170 * n, 284 * n, 340 * n, 78 * n, e.copied ? "#1f9d5a" : Vt, 30)
            : i.text("친구 화면에서 이 번호를 넣으면 들어와요", o, 320 * n, 21, { al: "center", w: 600, c: "#aeb6cc" }))
        : t.solo
          ? i.text(t.why || "컴퓨터 선수들과 3대3을 할 수 있어요", o, 196 * n, 25, { al: "center", w: 700, c: "#d5dbea" })
          : t.state === "wait" &&
            (i.text(t.slow ? `방 ${t.code}, 친구를 기다리는 중` : `방 ${t.code}에 들어가는 중`, o, 200 * n, 30, {
              al: "center",
              c: "#d5dbea",
            }),
            t.slow &&
              i.text("친구가 게임 화면을 열어 두면 바로 이어져요. 번호가 맞는지도 봐 주세요", o, 250 * n, 22, {
                al: "center",
                w: 600,
                c: "#ffd9a0",
              })),
      t.n === 2)
    ) {
      let c = r * 0.6,
        u = t.seats[1];
      for (let [h, d] of [
        [0, t.host ? "나" : "친구"],
        [1, t.host ? (u ? "친구" : "기다리는 중") : t.state === "in" ? "나" : "들어가는 중"],
      ]) {
        let p = o + (h ? 40 : -340) * n,
          m = 300 * n,
          x = h === 0 ? t.host || t.state === "in" : !!u;
        (i.slab(p, c, m, 96 * n, x ? "rgba(24,28,62,.92)" : "rgba(10,12,28,.70)", 1, 8),
          i.slab(p, c, 9 * n, 96 * n, h ? _e : Vt, 1, 8),
          i.text(d, p + m / 2, c + 49 * n, x ? 32 : 24, { al: "center", w: 900, c: x ? "#fff" : "#9aa3bd" }));
      }
      (i.text("대", o, c + 49 * n, 28, { al: "center", w: 900, c: Nt }),
        u && t.seats[0]
          ? i.text("곧 시작해요!", o, c + 146 * n, 34, { al: "center", w: 900, c: te, a: 0.6 + 0.4 * Math.sin(e.t * 7) })
          : t.host &&
            Ta === "claude" &&
            i.text("계정 없는 친구와는 둘 다 qkraldzl.github.io/Basketball 에서 열어요", o, c + 146 * n, 21, { al: "center", w: 700, c: "#ffd9a0" }));
      if (t.host && !u)
        Object.entries(zl).forEach(([h, d], p) => {
          let m = h === t.court;
          Ts(i, "m" + h, d, o + (p - 1.5) * 236 * n + 8 * n, 404 * n, 220 * n, 62 * n, m ? "#17a35b" : "rgba(38,44,84,.90)", 23, m ? "#fff" : "#cfd7ea");
        });
    } else {
      let c = t.solo ? 290 * n : 432 * n,
        u = 270 * n,
        h = 82 * n;
      ([0, 1].forEach((d) => {
        let p = o + (d ? 30 : -300) * n + 0;
        i.text(d ? "상대 팀" : "우리 팀", p + u / 2, c - 26 * n, 24, { al: "center", w: 900, c: d ? _e : Vt, skew: 1 });
        for (let m = 0; m < 3; m++) {
          let x = t.me < 3 ? 0 : 1,
            g = (d ? 1 - x : x) * 3 + m,
            f = t.seats[g],
            y = g === t.me,
            v = c + m * (h + 12 * n);
          (i.slab(p, v, u, h, y ? (d ? _e : Vt) : f ? "rgba(24,28,62,.92)" : "rgba(10,12,28,.66)", y ? 0.92 : 1, 6),
            i.text(y ? "나" : f ? "친구" : "컴퓨터", p + u / 2, v + h / 2 - (f ? 0 : 9 * n), 27, {
              al: "center",
              w: 900,
              c: f ? "#fff" : "#aeb6cc",
            }),
            f ||
              (i.text("누르면 이 자리로", p + u / 2, v + h / 2 + 20 * n, 16, { al: "center", w: 600, c: "#7f88a3" }),
              jg(i, "s" + g, p, v, u, h)));
        }
      }),
        t.host
          ? Ts(i, "go", "시작", o - 170 * n, r - 124 * n, 340 * n, 84 * n, "#17a35b", 36)
          : i.text("방장이 시작하기를 기다리는 중", o, r - 84 * n, 26, { al: "center", c: te, a: 0.65 + 0.35 * Math.sin(e.t * 4) }));
    }
    (Ts(i, "back", "나가기", 40 * n, 44 * n, 170 * n, 66 * n, "rgba(9,10,24,.80)", 24),
      t.host && Ts(i, "enter", "번호로 들어가기", s - 300 * n, 44 * n, 260 * n, 66 * n, "rgba(9,10,24,.80)", 23));
  }
  function Wg(i, t) {
    let e = i.k,
      n = i.w / 2,
      s = Math.max(300 * e, i.h * 0.34),
      r = 92 * e,
      o = 14 * e;
    (i.shade(0.62), i.text("친구 방 번호", n, 86 * e, 56, { al: "center", w: 900, skew: 1, glow: _e }));
    for (let l = 0; l < 6; l++) {
      let a = n - 285 * e + l * 98 * e;
      (i.slab(a, 150 * e, 80 * e, 96 * e, l === t.length ? "rgba(47,224,255,.30)" : "rgba(10,12,28,.85)", 1, 4),
        t[l] && i.text(t[l], a + 40 * e, 200 * e, 54, { al: "center", w: 900 }));
    }
    (["1", "2", "3", "4", "5", "6", "7", "8", "9", "지움", "0"].forEach((l, a) => {
      let c = a % 3,
        u = (a / 3) | 0;
      Ts(
        i,
        "d" + (l === "지움" ? "x" : l),
        l,
        n + (c - 1.5) * (r + o) + o / 2,
        s + u * (r * 0.86 + o),
        r,
        r * 0.86,
        "rgba(20,24,54,.92)",
        l.length > 1 ? 24 : 38,
      );
    }),
      Ts(i, "back", "나가기", 40 * e, 44 * e, 170 * e, 66 * e, "rgba(9,10,24,.80)", 24));
  }
  function qg(i, t, e, n, s) {
    let r = i.k,
      o = i.w / 2,
      l = 22 * r,
      a = 58 * r,
      c = 210 * r,
      u = 96 * r,
      h = t.players[e].tm;
    [h, 1 - h].forEach((m, x) => {
      i.bump[m] = (i.bump[m] || 0) * Math.exp(-n * 5);
      let g = x ? o + u / 2 : o - u / 2 - c,
        f = x ? _e : Vt,
        y = t.ball.state === "held" && t.players[t.ball.owner].tm === m;
      (i.slab(g, l, c, a, "rgba(8,9,20,.82)", 1),
        i.slab(x ? g + c - 8 * r : g, l, 8 * r, a, f, 1),
        i.text(s[x], x ? g + c - 28 * r : g + 28 * r, l + a / 2, 23, { al: x ? "right" : "left", skew: 1 }),
        i.text(String(t.score[m]), x ? g + 44 * r : g + c - 44 * r, l + a / 2 + 1, 42, {
          al: "center",
          skew: 1,
          w: 900,
          scale: 1 + i.bump[m] * 0.6,
          c: i.bump[m] > 0.05 ? Nt : "#fff",
        }),
        y && i.slab(g + 14 * r, l + a + 5 * r, c - 28 * r, 5 * r, Nt, 1, 2));
    });
    let d = Math.max(0, t.clock),
      p = d < 4 && t.phase === "live";
    (i.slab(o - u / 2, l, u, a, p ? "rgba(200,20,50,.95)" : "rgba(22,24,46,.94)"),
      i.text(d < 4 ? d.toFixed(1) : String(Math.ceil(d)), o, l + a / 2 + 1, 33, { al: "center", w: 900, skew: 1 }),
      i.text(`먼저 ${t.win}점`, o, l + a + 18 * r, 17, { al: "center", w: 700, c: "#cfd7ea" }));
  }
  var sw = [
    ["W A S D", "움직이기. Shift를 같이 누르면 달려요", "#fff"],
    ["Space", "슛. 꾹 눌렀다가 초록 칸에서 떼면 더 잘 들어가요. 수비할 때는 블록", Vt],
    ["골대로 달려가며 Space", "레이업, 빠르게 달려들면 덩크", Nt],
    ["Q, F, E", "크로스오버, 레그스루, 비하인드", _e],
    ["R, X", "스핀무브, 스텝백", _e],
    ["Tab", "짧게 확 치고 나가기", Nt],
    ["F", "수비할 때 스틸", Vt],
    ["G", "3대3에서 패스. 공이 없을 때 누르면 달라고 해요", te],
  ];
  function Zg(i, t, e, n) {
    i.shade(0.78);
    let s = i.k,
      r = i.w / 2,
      o = [
        ["왼쪽 동그라미", "밀면 움직이고, 끝까지 밀면 달려요", "#fff"],
        ["슛", "톡 누르면 알아서 던져요. 꾹 눌렀다가 초록 칸에서 떼면 더 잘 들어가요", Vt],
        ["레이업, 덩크", "골대로 가면 슛 단추가 알아서 바뀌어요. 달려들면 덩크예요", Nt],
        ["크로스오버, 레그스루", "좌우로 수비를 흔들어요", _e],
        ["스핀무브, 스텝백", "돌아서 빠지거나, 물러나서 쏠 자리를 만들어요", _e],
        ["가속", "짧게 확 치고 나가요", Nt],
        ["스틸, 블록", "수비할 때 나와요. 블록은 상대가 뜰 때 눌러요", Vt],
        ["패스", "3대3에서만. 미는 쪽 동료에게 줘요. 공이 없을 때 누르면 달라고 해요", te],
      ];
    (n && o.splice(0, 9, ...sw),
      i.text("조작 방법", r, 80 * s, 54, { al: "center", w: 900, skew: 1, glow: Vt }),
      o.forEach(([l, a, c], u) => {
        let h = (170 + u * 64) * s;
        (i.text(l, r - 130 * s, h, 25, { al: "right", w: 900, c }), i.text(a, r - 100 * s, h, 21, { w: 600 }));
      }),
      t.forEach((l, a) => Ts(i, l.id, l.s, r - 150 * s, i.h - 120 * s, 300 * s, 74 * s, a === e ? Vt : "rgba(9,10,24,.80)")));
  }
