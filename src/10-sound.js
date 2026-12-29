  var v1 = Ii("@@asset:cheer1.mp3@@");
  var b1 = Ii("@@asset:cheer2.mp3@@");
  var _1 = Ii("@@asset:crowd3.mp3@@");
  var M1 = Ii("@@asset:crowd4.mp3@@");
  var kt = null,
    ya,
    wi,
    ba,
    vu,
    kl,
    Tp = {},
    w1 = null,
    _a = { sound: !0, music: !0 },
    Fl = _a,
    Ep = null,
    Sp = null,
    Rp = 1,
    Ap = "alley";
  function Ip(i, t) {
    if (((Ap = i), (Rp = t), !kt)) return;
    let e = kt.currentTime;
    (Ep && Ep.gain.setTargetAtTime(i === "night" || i === "hangang" ? 0 : i === "arena" ? 0.34 : 0.1, e, 0.3),
      Sp && Sp.gain.setTargetAtTime(i === "alley" ? 0.022 : i === "night" ? 0.004 : 0, e, 0.3));
  }
  function Ma() {
    if (kt) {
      kt.state !== "running" && kt.resume().catch(() => {});
      return;
    }
    try {
      navigator.audioSession && (navigator.audioSession.type = "playback");
    } catch {}
    try {
      kt = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return;
    }
    ((ya = kt.createDynamicsCompressor()), (ya.threshold.value = -14), (ya.ratio.value = 5));
    {
      let o = kt.createWaveShaper(),
        l = 4096,
        a = new Float32Array(l);
      for (let u = 0; u < l; u++) {
        let h = ((u / (l - 1)) * 2 - 1) * 4,
          d = Math.abs(h);
        a[u] = Math.sign(h) * (d < 0.6 ? d : 0.6 + 0.38 * Math.tanh((d - 0.6) / 0.38));
      }
      ((o.curve = a), (o.oversample = "2x"));
      let c = kt.createGain();
      ((c.gain.value = 0.25), ya.connect(c), c.connect(o), o.connect(kt.destination));
    }
    ((wi = kt.createGain()),
      (ba = kt.createGain()),
      (wi.gain.value = _a.sound ? 0.9 : 0),
      (ba.gain.value = _a.music ? 0.3 : 0),
      wi.connect(ya),
      ba.connect(ya),
      (vu = kt.createBuffer(1, kt.sampleRate * 2, kt.sampleRate)));
    let i = vu.getChannelData(0);
    for (let o = 0; o < i.length; o++) i[o] = Math.random() * 2 - 1;
    let t = kt.createBuffer(2, kt.sampleRate * 1.3, kt.sampleRate);
    for (let o = 0; o < 2; o++) {
      let l = t.getChannelData(o);
      for (let a = 0; a < l.length; a++) {
        let c = a / kt.sampleRate;
        l[a] =
          (Math.random() * 2 - 1) * Math.exp(-c * 5.5) * (c < 0.012 ? 0 : 1) +
          (Math.abs(c - 0.031 - o * 0.006) < 4e-4 ? 0.9 : 0) +
          (Math.abs(c - 0.067 + o * 0.008) < 4e-4 ? 0.6 : 0);
      }
    }
    ((kl = kt.createConvolver()), (kl.buffer = t));
    let e = kt.createGain();
    ((e.gain.value = 0.2), kl.connect(e), e.connect(wi));
    for (let [o, l] of Object.entries({ crowd: v1, goal: b1, ooh: _1, groan: M1 }))
      kt.decodeAudioData(l.slice().buffer)
        .then((a) => {
          ((Tp[o] = a), o === "crowd" && Mw(a, 0.1, 1500));
        })
        .catch(() => {});
    let n = kt.createBufferSource(),
      s = kt.createBiquadFilter(),
      r = kt.createGain();
    ((n.buffer = vu),
      (n.loop = !0),
      (s.type = "bandpass"),
      (s.frequency.value = 5200),
      (s.Q.value = 0.35),
      (r.gain.value = 0.022),
      (Sp = r),
      n.connect(s),
      s.connect(r),
      r.connect(wi),
      n.start(),
      ww(),
      w1 || (w1 = setInterval(Ew, 60)));
  }
  function R1(i, t) {
    if (((_a[i] = t), !kt)) return;
    (i === "music" ? ba : wi).gain.setTargetAtTime(t ? (i === "music" ? 0.3 : 0.9) : 0, kt.currentTime, 0.05);
  }
  var A1 = (i) => {
    kt && _a.music && ba.gain.setTargetAtTime(0.3 * i, kt.currentTime, 0.12);
  };
  function Mw(i, t, e) {
    let n = kt.createBufferSource(),
      s = kt.createGain(),
      r = kt.createBiquadFilter();
    ((r.type = "lowpass"),
      (r.frequency.value = e),
      (n.buffer = i),
      (n.loop = !0),
      (s.gain.value = t),
      n.connect(r),
      r.connect(s),
      s.connect(wi),
      n.start(),
      (Ep = s),
      Ip(Ap, Rp));
  }
  function ww() {
    let i = kt.createOscillator(),
      t = kt.createGain(),
      e = kt.createBiquadFilter();
    ((i.type = "sawtooth"),
      (i.frequency.value = 120),
      (e.type = "bandpass"),
      (e.frequency.value = 720),
      (e.Q.value = 3),
      (t.gain.value = 0.006),
      i.connect(e),
      e.connect(t),
      t.connect(wi),
      i.start());
  }
  function ee(i, t, e, n, s, { at: r = 0, wet: o = 1, to: l = wi, a = 0.002 } = {}) {
    let c = kt.currentTime + r,
      u = kt.createOscillator(),
      h = kt.createGain();
    ((u.type = i),
      u.frequency.setValueAtTime(t, c),
      u.frequency.exponentialRampToValueAtTime(Math.max(20, e), c + n),
      h.gain.setValueAtTime(0, c),
      h.gain.linearRampToValueAtTime(s, c + a),
      h.gain.exponentialRampToValueAtTime(5e-4, c + n),
      u.connect(h),
      h.connect(l),
      o && l === wi && h.connect(kl),
      u.start(c),
      u.stop(c + n + 0.03));
  }
  function Ie(i, t, e, n, s, { q: r = 1, at: o = 0, wet: l = 1, a = 0.002, to: c = wi } = {}) {
    let u = kt.currentTime + o,
      h = kt.createBufferSource(),
      d = kt.createBiquadFilter(),
      p = kt.createGain();
    ((h.buffer = vu),
      (d.type = i),
      (d.Q.value = r),
      d.frequency.setValueAtTime(t, u),
      d.frequency.exponentialRampToValueAtTime(e, u + n),
      p.gain.setValueAtTime(0, u),
      p.gain.linearRampToValueAtTime(s, u + a),
      p.gain.exponentialRampToValueAtTime(5e-4, u + n),
      h.connect(d),
      d.connect(p),
      p.connect(c),
      l && c === wi && p.connect(kl),
      h.start(u, Math.random() * 1.5),
      h.stop(u + n + 0.03));
  }
  var Ar = (i, t, e = 1, n = 5e3) => {
      if (!Tp[i] || !Rp) return;
      let s = kt.createBufferSource(),
        r = kt.createGain(),
        o = kt.createBiquadFilter();
      ((o.type = "lowpass"),
        (o.frequency.value = n),
        (s.buffer = Tp[i]),
        (s.playbackRate.value = e),
        (r.gain.value = t),
        s.connect(o),
        o.connect(r),
        r.connect(wi),
        s.start());
    },
    ct = {
      bounce(i = 1) {
        let t = Math.min(1.3, i);
        (ee("sine", 172, 74, 0.13, 0.62 * t),
          ee("sine", 640, 420, 0.045, 0.13 * t),
          Ie("lowpass", 1500, 420, 0.05, 0.34 * t),
          Ie("highpass", 3800, 5200, 0.05, 0.05 * t));
      },
      step(i = 1) {
        (Ie("lowpass", 520, 180, 0.06, 0.07 * i), Ie("bandpass", 4200, 5600, 0.07, 0.022 * i, { q: 0.7 }));
      },
      squeak() {
        let i = 1500 + Math.random() * 900;
        (ee("triangle", i, i * (1.12 + Math.random() * 0.2), 0.07 + Math.random() * 0.05, 0.035, { a: 0.012 }),
          Ie("bandpass", i * 2, i * 2.4, 0.08, 0.05, { q: 7 }));
      },
      whoosh(i = 1) {
        Ie("bandpass", 420, 1500, 0.17, 0.14 * i, { q: 1.1, a: 0.06 });
      },
      swish(i = 1) {
        (Ie("bandpass", 4600, 1500, 0.3, 0.52 * i, { q: 0.8, a: 0.018 }), Ie("highpass", 6200, 3800, 0.16, 0.2 * i, { a: 0.01, at: 0.03 }));
      },
      rim(i = 1) {
        let t = Math.min(1, 0.25 + i * 0.16);
        for (let [e, n, s] of [
          [412, 0.22, 0.7],
          [683, 0.16, 0.55],
          [1127, 0.1, 0.42],
          [1873, 0.05, 0.26],
        ])
          ee("sine", e * (1 + Math.random() * 0.01), e * 0.995, s, n * t);
        Ie("bandpass", 2300, 1500, 0.05, 0.24 * t, { q: 1.4 });
      },
      burst() {
        (Ie("bandpass", 500, 3200, 0.28, 0.42, { q: 0.8, a: 0.03 }),
          ee("sine", 90, 190, 0.16, 0.5, { a: 0.01 }),
          Ie("highpass", 3e3, 6500, 0.16, 0.14, { a: 0.02 }));
      },
      rise() {
        (Ie("bandpass", 300, 2600, 0.46, 0.34, { q: 1, a: 0.3 }), ee("sine", 70, 210, 0.42, 0.22, { a: 0.3 }));
      },
      slam() {
        (ee("sine", 150, 24, 1.05, 1.5),
          ee("sine", 74, 31, 1.3, 0.9, { at: 0.02 }),
          ee("square", 96, 30, 0.22, 0.34),
          Ie("lowpass", 5200, 160, 0.55, 1.3),
          Ie("highpass", 2200, 7e3, 0.1, 0.7),
          Ie("lowpass", 420, 60, 1.2, 0.8, { at: 0.04 }));
        for (let i = 0; i < 9; i++) {
          let t = 0.07 + i * 0.062,
            e = Math.exp(-i * 0.34);
          (ee("triangle", 312 + (i % 2) * 26, 300, 0.09, 0.3 * e, { at: t }), Ie("bandpass", 2800, 1900, 0.05, 0.28 * e, { q: 3, at: t }));
        }
        (Ar("ooh", 0.9, 0.98), ee("sine", 130, 42, 0.34, 0.9), Ie("lowpass", 2600, 300, 0.22, 0.6));
        for (let [i, t, e] of [
          [204, 0.3, 1.1],
          [337, 0.22, 0.9],
          [561, 0.14, 0.7],
          [1240, 0.07, 0.5],
        ])
          ee("triangle", i, i * 0.97, e, t);
        Ie("bandpass", 3e3, 900, 0.5, 0.16, { q: 2, at: 0.05 });
      },
      board(i = 1) {
        let t = Math.min(1, 0.3 + i * 0.16);
        (ee("sine", 196, 128, 0.2, 0.42 * t), ee("triangle", 330, 290, 0.12, 0.14 * t), Ie("lowpass", 1200, 400, 0.06, 0.3 * t));
      },
      fence(i = 1) {
        let t = Math.min(1, i * 0.22 + 0.15);
        for (let e = 0; e < 7; e++)
          Ie("bandpass", 2600 + Math.random() * 3600, 2200, 0.06 + Math.random() * 0.09, 0.11 * t, {
            q: 5,
            at: e * 0.028 + Math.random() * 0.02,
          });
        ee("triangle", 240, 170, 0.28, 0.1 * t);
      },
      swipe() {
        Ie("bandpass", 900, 2600, 0.1, 0.12, { q: 1.3, a: 0.03 });
      },
      block() {
        (ee("sine", 220, 80, 0.16, 0.7), Ie("lowpass", 3e3, 500, 0.1, 0.7), Ar("ooh", 0.5, 1.04));
      },
      steal() {
        (Ie("lowpass", 2600, 700, 0.06, 0.5), ee("sine", 260, 130, 0.08, 0.35), Ar("ooh", 0.26, 1.1));
      },
      bump() {
        (ee("sine", 110, 60, 0.12, 0.4), Ie("lowpass", 700, 200, 0.08, 0.22));
      },
      land(i = 1) {
        (ee("sine", 96, 52, 0.12, 0.3 * i), Ie("lowpass", 900, 260, 0.09, 0.22 * i), Ie("highpass", 3400, 5e3, 0.1, 0.035 * i));
      },
      fall() {
        (ee("sine", 88, 44, 0.22, 0.5), Ie("lowpass", 800, 200, 0.18, 0.34), Ar("ooh", 0.85, 0.96));
      },
      cheer(i = 1) {
        Ar("goal", 0.42 * i, 1.04, 4200);
      },
      ooh(i = 1) {
        Ar("ooh", 0.5 * i);
      },
      groan() {
        Ar("groan", 0.32);
      },
      perfect() {
        (ee("sine", 1318, 1318, 0.32, 0.1), ee("sine", 1976, 1976, 0.42, 0.07, { at: 0.05 }));
      },
      buzz() {
        for (let i of [233, 311, 466]) ee("sawtooth", i, i, 0.55, 0.07, { a: 0.01 });
      },
      ui(i = 0) {
        ee("triangle", i ? 740 : 520, i ? 1100 : 560, 0.07, 0.1, { wet: 0 });
      },
      tick() {
        ee("square", 980, 980, 0.05, 0.05, { wet: 0 });
      },
      count() {
        (ee("sine", 520, 520, 0.16, 0.34), ee("triangle", 1040, 1040, 0.1, 0.1));
      },
      go() {
        for (let [i, t] of [
          [784, 0],
          [1046, 0.06],
          [1568, 0.12],
        ])
          ee("triangle", i, i, 0.34, 0.22, { at: t });
        Ie("bandpass", 900, 4200, 0.3, 0.25, { a: 0.05 });
      },
      combo(i = 1) {
        let t = 440 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][Math.min(10, i)] / 12);
        (ee("triangle", t, t, 0.16, 0.22), ee("sine", t * 2, t * 2, 0.2, 0.1, { at: 0.03 }));
      },
      coin(i = 1) {
        let t = 880 * 2 ** ([0, 0, 2, 4, 5, 7, 9, 11, 12][Math.min(8, i)] / 12);
        (ee("square", t, t, 0.07, 0.07), ee("square", t * 1.335, t * 1.335, 0.22, 0.07, { at: 0.07 }));
      },
      bank(i = 1) {
        ([0, 4, 7, 12, 16].slice(0, 2 + Math.min(3, i >> 1)).forEach((t, e) => {
          let n = 523 * 2 ** (t / 12);
          (ee("triangle", n, n, 0.32, 0.22, { at: e * 0.055 }), ee("sine", n * 2, n * 2, 0.3, 0.08, { at: e * 0.055 }));
        }),
          ee("sine", 110, 55, 0.3, 0.5));
      },
      fire() {
        (Ie("bandpass", 300, 2400, 0.7, 0.7, { q: 0.7, a: 0.12 }), ee("sawtooth", 110, 330, 0.5, 0.16, { a: 0.1 }), Ar("ooh", 0.7, 1.05));
      },
      card(i = 8) {
        (Ie("bandpass", 1800, 700, 0.08, 0.45, { q: 1.2 }), ee("triangle", 260 + i * 46, 260 + i * 46, 0.2, 0.26));
      },
      fail() {
        (ee("sawtooth", 220, 104, 0.32, 0.16), ee("sine", 110, 52, 0.3, 0.4));
      },
    };
  for (let i in ct) {
    let t = ct[i];
    ct[i] = (...e) => {
      kt && kt.state === "running" && t(...e);
    };
  }
  var I1 = 88,
    bu = (i) => {
      I1 = i;
    },
    va = 0,
    Mp = 0,
    Tw = [
      [57, 60, 64, 67, 71],
      [53, 57, 60, 64, 67],
      [50, 53, 57, 60, 64],
      [52, 56, 59, 62, 67],
    ],
    Ir = (i) => 440 * Math.pow(2, (i - 69) / 12),
    T1 = [1, 0, 0, 0, 0, 0, 0, 0.7, 0, 0, 1, 0, 0, 0.5, 0, 0],
    E1 = [1, 0, 0, 0.6, 0, 0, 0, 0.8, 0, 0, 1, 0, 0, 0, 0.7, 0],
    wp = [76, 0, 0, 79, 0, 0, 74, 0, 0, 71, 0, 0, 72, 0, 0, 0],
    S1 = 0;
  function Ew() {
    if (kt && kt.state === "running" && Ap === "night" && kt.currentTime > S1) {
      S1 = kt.currentTime + 0.9 + Math.random() * 1.8;
      let t = 3900 + Math.random() * 900,
        e = 0.004 + Math.random() * 0.007,
        n = (3 + Math.random() * 5) | 0;
      for (let s = 0; s < n; s++) ee("sine", t, t * 0.985, 0.045, e, { at: s * 0.062, a: 0.012 });
    }
    if (!kt || kt.state !== "running" || !_a.music) {
      va = 0;
      return;
    }
    let i = 60 / I1 / 4;
    for (va < kt.currentTime && (va = kt.currentTime + 0.06); va < kt.currentTime + 0.22;) {
      let t = Mp % 16,
        e = Math.floor(Mp / 16),
        n = Tw[e % 4],
        s = va - kt.currentTime + (t % 2 ? i * 0.16 : 0),
        r = { at: s, wet: 0, to: ba };
      if (
        (T1[t] && ee("sine", 120, 42, 0.22, 0.95 * T1[t], r),
        (t === 4 || t === 12) && (Ie("bandpass", 1900, 1300, 0.17, 0.62, { ...r, q: 0.7 }), ee("triangle", 210, 140, 0.09, 0.3, r)),
        Ie("highpass", 7600, 8600, t % 4 === 2 ? 0.09 : 0.035, t % 2 ? 0.07 : 0.13, r),
        E1[t] && ee("triangle", Ir(n[0] - 24), Ir(n[0] - 24) * 0.995, 0.26, 0.62 * E1[t], { ...r, a: 0.008 }),
        t === 0 || t === 7)
      )
        for (let o of n)
          (ee("sine", Ir(o), Ir(o), t ? 0.6 : 1.2, 0.105, { ...r, a: 0.012 }),
            ee("triangle", Ir(o) * 2.002, Ir(o) * 2, t ? 0.3 : 0.6, 0.022, { ...r, a: 0.012 }));
      (e % 8 > 3 && wp[t] && ee("sine", Ir(wp[t] - (e % 2 ? 2 : 0)), Ir(wp[t] - (e % 2 ? 2 : 0)), 0.45, 0.085, { ...r, a: 0.02 }),
        (va += i),
        Mp++);
    }
  }
