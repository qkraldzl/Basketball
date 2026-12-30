  // ---------------------------------------------------------------- RIMLINE 드리블 자세를 이 게임의 뼈대로 옮긴다
  {
    let P = uu.prototype,
      KNOWN = { cross: "cross", legs: "legs", spin: "spin", inout: "cross", behind: "cross", shamgod: "cross" },
      // 발 하나의 한 걸음: 딛고, 뒤꿈치를 들고, 무릎을 내밀고, 다시 딛는다
      strideAt = (t, len, stance) => {
        if (t < stance) return [(stance * 0.47 - t) * len, 0, 0.17 * rsm((t - stance * 0.716) / (stance * 0.284)), 1];
        let r = (t - stance) / (1 - stance),
          rise = Math.sin(cn * r),
          arc = rsm((r - 0.11) / 0.81),
          k = stance / 0.37;
        return [
          (rmx(-0.1961, 0.1739, arc) * k - 0.052 * Math.sin(2 * cn * r)) * len,
          (0.177 + 0.098 * Math.cos((r - 0.24) * cn * 2)) * rise,
          0.17 * (1 - r) + 0.78 * rise * (1 - rsm((r - 0.21) / 0.56)) - 0.125 * rise,
          0,
        ];
      };
    // 이 기술의 몸을 RIMLINE 표로 그릴 수 있는가
    P.rimKind = (a, l) =>
      a && a.cat === "move" && !["snatch", "stepcross", "halfspin", "jab", "hesiesc", "stutter"].includes(a.n) ? KNOWN[l.n] || "" : "";
    P.rimRaw = function (t, dt, n, lx, lz) {
      let R = (this.rm ||= { g: 0, st: 0, ss: 1, run: 0, side: 0, mv: 0, ax: 0, az: 0, tx: 0, tz: 1, h: t.hand }),
        still = dt <= 0 && n === 0,
        fresh = this.first,
        time = this.time,
        m = still ? { sp: 0, side: 0, run: 0, move: 0 } : rimMix(lx, lz),
        k = (q) => (fresh ? 1 : 1 - Math.exp(-dt * q));
      if (still) R = { ...R, run: 0, side: 0, mv: 0, ax: 0, az: 0, h: t.hand };
      else {
        R.ax += (lx / Math.max(4, n) - R.ax) * k(17);
        R.az += (lz / Math.max(4, n) - R.az) * k(17);
        R.mv += (m.move - R.mv) * k(17);
        R.run += (m.run - R.run) * k(19);
        R.side += (m.side - R.side) * k(21);
        R.h += (t.hand - R.h) * k(17);
        if (m.side > 0.05) {
          let s = Math.sign(lx) || R.ss;
          (s !== R.ss && ((R.ss = s), (R.st = 0)), (R.st = (R.st + (dt * Math.abs(lx)) / 1.007) % 1));
        } else R.st = 0;
      }
      let len = n <= 5.3 ? RIM.strideSize(n, 1) : Math.min(3, 1.12 + 0.211 * n),
        stance = rmx(0.37, 0.29, V(5, 7.5, n));
      if (!still && m.run > 0.02) {
        R.g = (R.g + dt * Math.min(2.95, n / len)) % 1;
        R.tx += (lx / n - R.tx) * k(17);
        R.tz += (lz / n - R.tz) * k(17);
      }
      let run = R.run,
        sw = R.side,
        lat = RIM.lateralAt(R.st, R.ss, 1.007),
        rhythm = Math.cos((R.g - 0.106) * 2 * cn),
        b = Math.abs(2 * rcl(t.dr || 0) - 1),
        rise = 1 - (1 - b) ** 2,
        side = t.hand,
        turn = R.h,
        y = 0.946 - 0.068 + 0.009 * Math.sin(time * 3.8) - 0.043 * R.mv + 0.041 * rise,
        shift = R.ax * 0.097 + turn * 0.028,
        twist = turn * 0.265,
        pitch = 0.228 + R.az * 0.185,
        bank = 0.2 * R.ax + 0.035 * side;
      y = rmx(y, 0.791 + 0.044 * lat.bob + (rise - 0.5) * 0.029, sw);
      shift = rmx(shift, R.ss * 0.022 + 0.024 * lat.bank, sw);
      twist = rmx(twist, lat.turn + side * 0.087 + lat.bank * 0.075, sw);
      pitch = rmx(pitch, 0.329 + 0.051 * (1 - rise), sw);
      bank = rmx(bank, R.ss * (0.107 + 0.052 * lat.bank), sw);
      y = rmx(y, 0.909 + 0.031 * Math.cos(4 * cn * (R.g - 0.435)), run);
      pitch = rmx(pitch, 0.232 + 0.072 * R.tz + 0.1 * V(5, 8, n), run);
      shift = rmx(shift, -0.039 * rhythm + 0.057 * R.tx, run);
      twist = rmx(twist, -0.186 * rhythm * R.tz + 0.12 * side + 0.25 * R.tx, run);
      bank = rmx(bank, -0.052 * rhythm + 0.127 * R.tx, run);
      let wing = 0.285 * (1 - 0.4 * R.mv),
        feet = [-1, 1].map((s, j) => {
          let f = { x: s * wing, z: -0.082 * s - 0.045, y: 0, toe: 0, yaw: s * 0.15, c: !0 };
          if (sw > 0.001) {
            let q = lat.feet[j];
            ((f.x = rmx(f.x, q.x, sw)), (f.z = rmx(f.z, q.z, sw)), (f.y = q.y * sw), (f.toe = q.toe * sw), (f.yaw += R.ss * 0.261 * sw), (f.c = sw < 0.4 || q.y < 0.004));
          }
          if (run > 0.002) {
            let [st, li, to, on] = strideAt((R.g + 0.5 * j) % 1, len, stance),
              fw = R.tz >= 0;
            f.x = rmx(f.x, 0.124 * s + R.tx * st, run);
            f.z = rmx(f.z, R.tz * st, run);
            f.y = rmx(f.y, li * (fw ? 1 : 0.61), run);
            f.toe = rmx(f.toe, to * (fw ? 1 : -0.32), run);
            f.yaw = rmx(f.yaw, s * 0.071 + R.tx * 0.4, run);
            run > 0.4 && (f.c = !!on);
          }
          return f;
        });
      return {
        y: y + 0.056, shift, twist, pitch, bank, feet, rise, side, move: R.mv, run, sw, ss: R.ss, rhythm, tz: R.tz, tx: R.tx,
        hy: rmx(twist * 0.38, 0.148 * rhythm * R.tz, run), hr: -bank * 0.32, kx: 0.21, len, clip: null, cb: 0,
      };
    };
    // 기준 자세에 기술 자세를 섞는다
    P.rimClip = function (t, e, l, dt, n, lx, lz) {
      let kind = this.rimKind(e, l),
        u = l.u,
        side = l.n === "inout" ? l.h : -l.h,
        scale = kind === "cross" ? (l.last && e.n !== "sizeup" ? tt((e.burst || 3) * 0.27, 0.45, 1.15) : 0.42) : kind === "legs" ? 0.85 : 1,
        cl = RIM.clipAt(kind, rimT(u), side, scale, 0.7),
        go = l.last ? V(0.68, 1, u) * V(1.6, 3.6, n) : 0,
        w = (l.i === 0 ? RIM.span(u, 0, 0.145) : 1) * (l.last ? 1 - RIM.span(u, 0.9, 1) : 1) * (1 - go),
        R = this.rm;
      // 끝난 발이 바로 달리기의 첫 디딤이 되도록 박자를 맞춘다
      if (R && l.last && u < 0.7 && dt > 0) R.g = ((side > 0 ? 0.5 : 0) + 3 - (1 - u) * (e.T / ((_M[e.n] || [0]).length)) * 2.2) % 1;
      let r = this.rimRaw({ ...t, hand: cl.hand > 0 ? 1 : -1 }, dt, n, lx, lz),
        mx = (k, v) => (r[k] = rmx(r[k], v, w)),
        sp = t.spin,
        cs = Math.cos(sp),
        sn = Math.sin(sp);
      mx("y", cl.waist + 0.056);
      mx("bank", cl.lean);
      mx("shift", 0.14 * cl.lean);
      mx("twist", cl.twist);
      mx("pitch", cl.pitch);
      mx("hy", cl.twist * 0.38);
      mx("hr", -cl.lean * 0.32);
      r.feet.forEach((f, j) => {
        let q = cl.feet[j];
        f.x = rmx(f.x, q.x * cs - q.z * sn, w);
        f.z = rmx(f.z, q.z * cs + q.x * sn, w);
        f.y = rmx(f.y, q.y, w);
        f.toe = rmx(f.toe, q.toe, w);
        f.yaw += side * (kind === "spin" ? -0.25 : 0.127) * w;
        w > 0.5 && (f.c = q.y < 0.004);
      });
      r.kx2 = side * 0.16 * w;
      r.clip = cl;
      r.cb = w;
      r.side = l.n === "behind" || l.n === "shamgod" || l.n === "inout" ? t.hand : rmx(r.side, cl.hand, w > 0 ? 1 : 0);
      return r;
    };
    P.rimPose = function (r) {
      this.rq = r;
      let y = bs({}),
        q = RQ1.setFromEuler(REU.set(r.pitch, r.twist, -r.bank, "XYZ"));
      y.P = [r.shift * RS, 0.115 + (r.y - 0.13) * 0.901, 0];
      y.pr = [r.pitch * 0.55, r.hy, r.hr];
      let c = RQ2.copy(hp(y.pr)).invert().multiply(q);
      (REU.setFromQuaternion(c, "YZX"), (y.cr = [REU.x, REU.y, REU.z]));
      let on = [];
      r.feet.forEach((f, j) => {
        let m = j ? "L" : "R",
          s = j ? 1 : -1;
        y["f" + m] = [f.x * RS, 0.085 + Math.max(f.y, 0.15 * Math.abs(Math.sin(f.toe))) * RS, f.z * RS];
        y["t" + m] = [f.toe];
        y["y" + m] = [f.yaw - r.hy];
        y["k" + m] = [r.kx + s * (r.kx2 || 0) + s * 0.35 * r.ss * r.sw];
        y["e" + m] = [0.55];
        y["g" + m] = [0.3];
        on[j] = f.c;
      });
      y.c = [on[1], on[0]];
      // 공을 안 잡은 팔. 어깨 기준 값으로 바꿔 둔다(다른 기술이 이어 쓴다)
      for (let s of [-1, 1]) {
        let a = this.rimOff(r, s),
          o0 = hp(y.pr),
          g = Rt(...y.P).add(this.rig.seg.pelvisspine.clone().applyQuaternion(o0)).add(this.rig.seg.spinechest.clone().applyQuaternion(o0.clone().slerp(q, 0.5))),
          sh = this.rig.seg["chestupArm" + (s > 0 ? "L" : "R")].clone().applyQuaternion(q).add(g),
          d = a.at.clone().sub(sh).applyQuaternion(RQ3.copy(q).invert());
        y["a" + (s > 0 ? "L" : "R")] = [d.x * s, d.y, d.z];
      }
      return y;
    };
    P.rimOff = function (r, s) {
      let at = Rt(r.shift + s * 0.361, r.y + 0.254 + 0.094 * r.move, 0.445),
        f = Rt(-s * 0.46, 0.29, 0.91);
      if (r.run > 0.001) {
        let sw = s * r.rhythm * r.tz * (1 - r.cb);
        at.lerp(Rt(r.shift + s * 0.303, r.y + 0.188 + 0.147 * sw, 0.24 + 0.291 * sw), r.run * (1 - r.cb));
        f.lerp(Rt(-0.12 * s, 0.21 + sw * 0.26, 1), r.run * (1 - r.cb));
      }
      return { at: at.multiplyScalar(RS), f };
    };
    // 두 손: 공을 누르는 손과 받는 손의 길
    P.rimHold = function (k, U) {
      let r = this.rq,
        c = r.clip,
        w = r.cb,
        cx = U.x * 1.06,
        cy = U.y * 1.06,
        cz = U.z * 1.06;
      for (let s of [-1, 1]) {
        let contact = rsm(r.side * s + 0.5),
          drop = rcl((0.815 - cy) * 1.13),
          off = this.rimOff(r, s),
          low = Rt(rmx(cx + s * 0.027, r.shift + s * 0.385, drop), Math.max(r.y - 0.083, cy + 0.166), Math.max(0.185, cz - 0.067)),
          press = 1 - r.rise;
        if (c && w > 0) {
          press = rmx(press, rcl(1.1 - cy), w);
          let near = c.kind === "spin" ? rsm((c.t - 0.235) / 0.095) * (1 - rsm((c.t - 0.695) / 0.081)) : 0,
            g = 0;
          if (near) ((low.y -= 0.065 * near), (low.x += s * 0.046 * near), (low.z -= 0.031 * near));
          else if (c.kind === "legs") {
            let t = c.t,
              send = s === -c.side;
            g = w * (send ? rsm((t - 0.17) / 0.178) * (1 - rsm((t - 0.452) / 0.172)) : rsm((t - 0.267) / 0.218) * (1 - rsm((t - 0.595) / 0.161)));
            low.x = rmx(low.x, s * (send ? 0.1 : 0.446), g);
            low.z = rmx(low.z, send ? 0.404 : -0.174, g);
            low.y = rmx(low.y, send ? r.y - 0.049 : r.y + 0.018, g);
            send || (low.z += 0.09 * w * rsm((t - 0.61) / 0.17) * (1 - rsm((t - 0.76) / 0.14)));
          } else if (c.kind === "cross" && !this.rx) {
            let v = c.wrist ?? c.t,
              old = s === -c.side;
            g = w * (old ? rsm((v - 0.19) / 0.146) * (1 - rsm((v - 0.428) / 0.179)) : rsm((v - 0.284) / 0.156) * (1 - rsm((v - 0.49) / 0.14)));
            low.x = rmx(low.x, old ? c.side * 0.014 : s * 0.353, g);
            low.z = rmx(low.z, 0.522, g);
            low.y = rmx(low.y, r.y + 0.002, g);
          }
          contact = Math.max(contact, g);
        }
        let at = off.at.clone().lerp(low.multiplyScalar(RS), contact),
          f = off.f.clone().lerp(Rt(-s * 0.46, -0.37 - 0.94 * press, 1), contact).normalize(),
          pal = Rt(-s * 0.55, -0.8, -0.1).normalize(),
          to = U.clone().sub(at).addScaledVector(f, -0.08),
          near = V(0.34, 0.17, to.length()) * contact;
        pal.lerp(to.normalize(), near).addScaledVector(f, -pal.dot(f));
        k[s > 0 ? "L" : "R"] = { at, n: pal.normalize(), f, curl: rmx(0.35, 0.2, contact), w: 1, po: 1, soft: contact < 0.5 ? 1 : 0 };
      }
    };
  }
  var gp = '"Pretendard","Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',
    Vt = "#ff6a2e",
    _e = "#52eaff",
    Nt = "#ffc14d",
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
          r.skew && o.transform(1, 0, -0.12, 1, 0, 0),
          r.scale && o.scale(r.scale, r.scale),
          (o.globalAlpha = r.a ?? 1),
          // 큰 글씨는 전광판 글꼴(숫자는 Barlow, 한글은 Black Han Sans), 작은 글씨는 읽기 쉬운 글꼴
          (o.font = (r.w || 800) >= 800 && s >= 20 ? `400 ${s * this.k}px NKB,NKH,${gp}` : `${r.w || 800} ${Math.max(s * this.k, this.pad && !r.fit ? 11 : 0)}px ${gp}`),
          (o.textAlign = r.al || "left"),
          (o.textBaseline = r.base || "middle"),
          r.glow
            ? ((o.shadowColor = r.glow), (o.shadowBlur = (r.blur || 18) * this.k))
            : r.plain || ((o.shadowColor = "rgba(0,0,0,.75)"), (o.shadowBlur = 6 * this.k), (o.shadowOffsetY = 1)),
          // 밝은 마루 위에서도 읽히게 얇은 어두운 테두리를 두른다
          me && me.look && !r.glow && !r.plain && ((o.strokeStyle = "rgba(6,8,18,.62)"), (o.lineWidth = Math.max(2, 3.4 * this.k)), (o.lineJoin = "round"), o.strokeText(t, 0, 0)),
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
          cg = charge(n),
          gw = greenHalf(Math.hypot(n.x0 ?? 0, n.z0 ?? 4.6), 1, n.th),
          u = (m) => j(a, c, tt((m * cg) / (s.max * 1.12))),
          h = n.up !== void 0 ? n.up : n.t,
          d = (m, x, g, f) => {
            ((r.strokeStyle = g), (r.lineWidth = f * o), r.beginPath(), r.arc(t - l * 0.35, e, l, u(m), u(x), !0), r.stroke());
          };
        (r.save(),
          (r.lineCap = "butt"),
          d(0, s.max, "rgba(6,8,18,.75)", 17),
          d(0, h, n.up !== void 0 && Math.abs(h - s.rel) < gw ? te : "#fff", 9),
          d(s.rel - gw, s.rel + gw, te, 17),
          (r.globalAlpha = 0.9),
          d(s.rel - gw, s.rel + gw, te, 17));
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
          (e.font = `400 ${u * n}px NKB,NKH,${gp}`),
          (e.textAlign = "center"),
          (e.textBaseline = "middle"),
          (e.lineJoin = "round"));
        let m = Math.min(1, (this.w * 0.8) / e.measureText(t.s).width),
          x = u * n * m;
        ((e.font = `400 ${x}px NKB,NKH,${gp}`),
          (e.shadowColor = Vt),
          (e.shadowBlur = 60 * n),
          (e.lineWidth = x * 0.2),
          (e.strokeStyle = "#140a06"),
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
          g.addColorStop(1, "#f0480f"),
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
      // 왼쪽이 밝은 기울어진 띠. 고른 것은 주황, 나머지는 어두운 유리
      button(t, e, n, s, r, o, l, a) {
        let c = this.k,
          g = this.g,
          q = Math.min(12 * c, o * 0.2);
        (g.save(), para(g, n, s, r, o, q));
        g.fillStyle = l
          ? grad(g, n, 0, n + r, 0, [0, "#ff8d3f"], [1, "#fb4a19"])
          : grad(g, n, 0, n + r, 0, [0, "rgba(13,26,46,.90)"], [0.7, "rgba(11,22,40,.62)"], [1, "rgba(9,18,34,.34)"]);
        g.fill();
        g.clip();
        g.fillStyle = l ? "#fff1e4" : "rgba(168,200,236,.30)";
        l ? (para(g, n, s, 5 * c, o, q), g.fill()) : g.fillRect(n - q, s + o - Math.max(1, 1.5 * c), r + 2 * q, 2 * c);
        g.restore();
        if (l) for (let m of [0, 1]) this.slab(n + r + (8 + m * 11) * c, s, 5 * c, o, "#fb5a22", 0.85 - m * 0.4, q / c);
        let has = !!ICO[t],
          z = Math.min(27, (o / c) * 0.52);
        (has && icon(g, t, n + 38 * c, s + o / 2, z * 1.05 * c, l ? "#140c08" : "#eef4fc", 2.1),
          this.text(e, n + (has ? 68 : 28) * c, s + o / 2 + 1, z, { skew: 1, w: 900, c: l ? "#140c08" : "#fff", plain: 1 }),
          a && this.text(a, n + r - 20 * c, s + o / 2, 18, { al: "right", w: 700, c: l ? "#3a1608" : "#a9bdd6", plain: 1 }),
          this.hits.push({ id: t, x: n, y: s, w: r, h: o }));
      }
      menu(t, e, kit, map) {
        let s = this.k,
          g = this.g,
          wide = this.w > this.h;
        // 글자가 놓이는 쪽만 어둡게 눌러 준다
        g.fillStyle = wide
          ? grad(g, 0, 0, this.w * 0.62, 0, [0, "rgba(3,9,20,.86)"], [0.55, "rgba(3,9,20,.46)"], [1, "rgba(3,9,20,0)"])
          : grad(g, 0, 0, 0, this.h, [0, "rgba(3,9,20,.82)"], [0.55, "rgba(3,9,20,.30)"], [1, "rgba(3,9,20,.62)"]);
        g.fillRect(0, 0, this.w, this.h);
        g.fillStyle = grad(g, 0, this.h * 0.72, 0, this.h, [0, "rgba(3,9,20,0)"], [1, "rgba(3,9,20,.72)"]);
        g.fillRect(0, this.h * 0.7, this.w, this.h * 0.3 + 1);
        wordmark(this, 92 * s, 128 * s, 96);
        // 낮은 화면에서도 마지막 칸까지 보이게 칸 간격을 줄인다
        let top = 238 * s,
          step = Math.min((this.pad ? 86 : 76) * s, (this.h - top - (wide ? 84 : 190) * s) / t.length);
        t.forEach((r, o) => this.button(r.id, r.s, 92 * s, top + o * step, 430 * s, step * 0.84, o === e || (e < 0 && !o), r.sub));
        nameTag(this, kit, map);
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
        let g = this.g,
          n = this.k;
        g.fillStyle = grad(g, 0, 0, 0, this.h, [0, "#050b16"], [1, "#0c1c33"]);
        g.fillRect(0, 0, this.w, this.h);
        (wordmark(this, this.w / 2 - 218 * n, this.h / 2 - 44 * n, 88),
          this.slab(this.w / 2 - 180 * n, this.h / 2 + 40 * n, 360 * n, 8 * n, "rgba(255,255,255,.15)", 1, 3),
          this.slab(this.w / 2 - 180 * n, this.h / 2 + 40 * n, 360 * n * t, 8 * n, Vt, 1, 3),
          this.text(e, this.w / 2, this.h / 2 + 78 * n, 19, { al: "center", w: 600, c: "#aebfd4", plain: 1 }));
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
        let e = (this.u = tt(Math.min(t.w / 1180, t.h / 820), 0.62, 1.25));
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
            : o.state === "held"
              ? (p("shoot", "블록", 66, [c, u], Vt),
                p("steal", "스틸", 46, h(146, 186), _e),
                p("slide", "슬라이드", 43, h(146, 150), _e),
                p("hands", "손 들기", 43, h(146, 114), _e),
                p("djump", "점프", 43, h(146, 78), _e),
                p("burst", "가속", 40, h(236, 140), Nt))
              : (p("shoot", "점프", 66, [c, u], Vt), p("burst", "가속", 42, h(148, 150), Nt));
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
        (n.hands || e.hands) && (t.hands = !0);
        for (let s of ["cross", "legs", "spin", "step", "slide", "djump"]) e[s] && (t.move = s);
        return ((this.edge = {}), t);
      }
      draw(t, e, n) {
        let s = t.g,
          r = this.u,
          o = t.k,
          TAU = Math.PI * 2,
          l = this.stick,
          a = l ? l.x0 : 156 * r,
          c = l ? l.y0 : t.h - 160 * r,
          u = 74 * r,
          d = l ? Math.hypot(l.x - l.x0, l.y - l.y0) : 0,
          p = d > u * 0.96,
          R = u * 1.22,
          m = d > u ? u / d : 1,
          kx = l ? l.x0 + (l.x - l.x0) * m : a,
          ky = l ? l.y0 + (l.y - l.y0) * m : c;
        s.save();
        s.globalAlpha = l ? 1 : 0.8;
        s.fillStyle = "rgba(8,16,30,.46)";
        s.strokeStyle = p ? "rgba(82,234,255,.95)" : "rgba(226,238,252,.42)";
        s.lineWidth = 2.5 * r;
        s.beginPath();
        s.arc(a, c, R, 0, TAU);
        s.fill();
        s.stroke();
        s.setLineDash([7 * r, 8 * r]);
        s.strokeStyle = "rgba(226,238,252,.34)";
        s.lineWidth = 1.6 * r;
        s.beginPath();
        s.arc(a, c, R * 0.66, 0, TAU);
        s.stroke();
        s.setLineDash([]);
        s.strokeStyle = "rgba(240,247,255,.85)";
        s.lineWidth = 3 * r;
        s.lineJoin = s.lineCap = "round";
        s.beginPath();
        s.moveTo(a - 8 * r, c - R + 21 * r);
        s.lineTo(a, c - R + 13 * r);
        s.lineTo(a + 8 * r, c - R + 21 * r);
        s.stroke();
        let kg = s.createRadialGradient(kx, ky - 10 * r, 2 * r, kx, ky, 34 * r);
        kg.addColorStop(0, p ? "#d6fbff" : "#ffffff");
        kg.addColorStop(1, p ? "#5fdcf0" : "#b9c4d2");
        s.fillStyle = kg;
        s.shadowColor = "rgba(0,0,0,.45)";
        s.shadowBlur = 12 * r;
        s.beginPath();
        s.arc(kx, ky, 33 * r, 0, TAU);
        s.fill();
        s.restore();
        !l &&
          this.used < 3 &&
          (t.text("움직이기", a, c - R - 22 * r, (19 * r) / o, { al: "center", w: 700 }),
          t.text("끝까지 밀면 달려요", a, c + R + 20 * r, (15 * r) / o, { al: "center", w: 600, c: "#cfd7ea" }));
        for (let x of this.list) {
          let g = this.held[x.id],
            f = x.id === "burst" && n.bcd > 0 ? tt(n.bcd / 1.25) : x.id === "slide" && n.scd > 0 ? tt(n.scd / 0.95) : 0;
          this.glow[x.id] = Math.max(g ? 0.8 : 0, (this.glow[x.id] || 0) * Math.exp(-e * 7));
          let y = this.glow[x.id],
            v = x.r > 60 * r,
            q = x.r * (1 - y * 0.05),
            col = x.c === _e ? "#eaf3fd" : x.c,
            gr = s.createLinearGradient(0, x.y - q, 0, x.y + q);
          v
            ? (gr.addColorStop(0, x.id === "pass" ? "#3fdc93" : "#ff9147"), gr.addColorStop(1, x.id === "pass" ? "#12864f" : "#f04813"))
            : (gr.addColorStop(0, `rgba(${30 + 70 * y},${46 + 70 * y},${72 + 70 * y},.88)`), gr.addColorStop(1, "rgba(9,17,31,.88)"));
          s.save();
          s.globalAlpha = f ? 0.6 : 1;
          s.shadowColor = v ? "rgba(255,96,30,.55)" : "rgba(0,0,0,.4)";
          s.shadowBlur = (v ? 18 : 10) * r;
          s.fillStyle = gr;
          s.beginPath();
          s.arc(x.x, x.y, q, 0, TAU);
          s.fill();
          s.shadowBlur = 0;
          s.lineWidth = (v ? 3 : 2) * r;
          s.strokeStyle = v ? "rgba(255,226,200,.95)" : x.c === _e ? "rgba(206,224,244,.62)" : x.c;
          s.stroke();
          v && ((s.strokeStyle = "rgba(255,255,255,.28)"), (s.lineWidth = 1.5 * r), s.beginPath(), s.arc(x.x, x.y, q - 7 * r, 0, TAU), s.stroke());
          f && ((s.globalAlpha = 1), (s.strokeStyle = x.c), (s.lineWidth = 4 * r), s.beginPath(), s.arc(x.x, x.y, q, -Math.PI / 2, -Math.PI / 2 + (1 - f) * TAU), s.stroke());
          s.restore();
          let b = [...x.ko].length,
            z = Math.min(v ? 25 : 16.5, ((x.r / r) * 1.8) / b);
          icon(s, x.id, x.x, x.y - q * (v ? 0.2 : 0.24), q * (v ? 0.62 : 0.66), v ? "#fff" : col, 1.9);
          t.text(x.ko, x.x, x.y + q * (v ? 0.44 : 0.42), (z * r) / o, { al: "center", w: v ? 900 : 799, a: f ? 0.6 : 1, c: v ? "#fff" : col, plain: 1, fit: 1 });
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
  function Ts(i, t, e, n, s, r, o, l = "", a = 26, c = "#fff") {
    let g = i.g,
      q = Math.min(8 * i.k, o * 0.12),
      hot = l === Vt;
    g.save();
    para(g, n, s, r, o, q);
    g.fillStyle = hot ? grad(g, n, 0, n + r, 0, [0, "#ff8d3f"], [1, "#fb4a19"]) : l || grad(g, 0, s, 0, s + o, [0, "rgba(24,42,68,.92)"], [1, "rgba(11,22,40,.92)"]);
    g.fill();
    g.lineWidth = Math.max(1, 1.5 * i.k);
    g.strokeStyle = hot ? "rgba(255,232,214,.8)" : "rgba(168,200,236,.36)";
    g.stroke();
    g.restore();
    (i.text(e, n + r / 2, s + o / 2 + 1, a, { al: "center", w: 900, c: hot ? "#140c08" : c, plain: 1 }), jg(i, t, n, s, r, o));
  }
  function Kg(i, t, e) {
    let n = i.k,
      s = i.w,
      r = i.h,
      o = s / 2,
      l = i.g,
      a = t.state === "dead";
    if (
      (backdrop(i, t.n === 2 ? 0 : 1), i.text(t.n === 2 ? "친구와 1대1" : "3대3", o, 86 * n, 64, { al: "center", w: 900, skew: 1, plain: 1 }), a)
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
        ? (i.text(t.code.replace(/(...)(...)/, "$1 $2"), o, 186 * n, 84, { al: "center", w: 900, c: _e, plain: 1 }),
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
        let y = t.seats[h] && x ? wo[t.seats[h].kit] : null;
        (i.slab(p, c, m, 96 * n, x ? "rgba(16,30,52,.94)" : "rgba(8,15,28,.78)", 1, 8),
          y && headshot(i.g, y.who, p + 14 * n, c + 4 * n, 88 * n, 8 * n, y.base),
          i.slab(p, c, 9 * n, 96 * n, h ? HOT : _e, 1, 8),
          y && i.text(y.ko, p + 116 * n, c + 66 * n, 19, { w: 700, c: "#a9bdd6", plain: 1 }),
          i.text(d, y ? p + 116 * n : p + m / 2, c + (y ? 34 : 49) * n, x ? 32 : 24, { al: y ? "left" : "center", w: 900, c: x ? "#fff" : "#9fb0c6", plain: 1 }));
      }
      (i.text("대", o, c + 49 * n, 28, { al: "center", w: 900, c: Nt }),
        u && t.seats[0]
          ? i.text("곧 시작해요!", o, c + 146 * n, 34, { al: "center", w: 900, c: te, a: 0.6 + 0.4 * Math.sin(e.t * 7) })
          : t.net && t.net.pipes && i.text(t.net.pipes.some((q) => q[1]) ? "인터넷에 연결됐어요. 친구를 기다리는 중" : "인터넷에 연결하는 중", o, c + 146 * n, 21, { al: "center", w: 700, c: t.net.pipes.some((q) => q[1]) ? "#8df0b8" : "#ffd9a0" }));
      if (t.host && !u)
        Object.entries(zl).forEach(([h, d], p) => {
          let m = h === t.court;
          Ts(i, "m" + h, d, o + (p - 2) * 236 * n + 8 * n, 404 * n, 220 * n, 62 * n, m ? Vt : "", 22, "#d6e2f0");
        });
    } else {
      let c = t.solo ? 290 * n : 432 * n,
        u = 270 * n,
        h = 82 * n,
        face = lineup(t.seats);
      ([0, 1].forEach((d) => {
        let p = o + (d ? 30 : -300) * n + 0;
        i.text(d ? "상대 팀" : "우리 팀", p + u / 2, c - 26 * n, 24, { al: "center", w: 900, c: d ? HOT : _e, skew: 1 });
        for (let m = 0; m < 3; m++) {
          let x = t.me < 3 ? 0 : 1,
            g = (d ? 1 - x : x) * 3 + m,
            f = t.seats[g],
            y = g === t.me,
            v = c + m * (h + 12 * n);
          (i.slab(p, v, u, h, y ? "rgba(38,70,108,.96)" : f ? "rgba(20,38,64,.94)" : "rgba(8,15,28,.80)", 1, 6),
            i.slab(p, v, 6 * n, h, d ? HOT : _e, 1, 6),
            headshot(i.g, face[g], p + 12 * n, v + 4 * n, h - 8 * n, 6 * n, d ? "#171923" : "#d9dde2"),
            i.text(y ? "나" : f ? "친구" : "컴퓨터", p + h + 22 * n, v + h / 2 - ((f && !y) || n <= 0.5 ? 0 : 10 * n), 27, { w: 900, c: f ? "#fff" : "#b7c5d8", plain: 1 }),
            y && n > 0.5 && i.text(PNAME[face[g]], p + h + 22 * n, v + h / 2 + 20 * n, 15, { w: 600, c: "#cfe0f5", plain: 1 }),
            f ||
              (n > 0.5 && i.text("누르면 이 자리로", p + h + 22 * n, v + h / 2 + 20 * n, 15, { w: 600, c: "#8fa3bd", plain: 1 }),
              jg(i, "s" + g, p, v, u, h)));
        }
      }),
        t.host
          ? (Ts(i, "go", "시작", o - 170 * n, r - 124 * n, 340 * n, 84 * n, Vt, 36),
            Object.entries(zl).forEach(([q, d], p) => {
              // 넓은 화면은 왼쪽에 세로로, 세운 화면은 시작 단추 위에 가로로
              let side = s > r,
                w = side ? 200 * n : Math.min(236 * n, (s - 60 * n) / 4),
                on = q === t.court;
              Ts(i, "m" + q, d, side ? 48 * n : o + (p - 2) * w, side ? (300 + p * 76) * n : r - 214 * n, side ? w : w - 14 * n, 62 * n, on ? Vt : "", 21, "#d6e2f0");
            }))
          : i.text("방장이 시작하기를 기다리는 중", o, r - 84 * n, 26, { al: "center", c: te, a: 0.65 + 0.35 * Math.sin(e.t * 4) }));
    }
    (Ts(i, "back", "나가기", 40 * n, 44 * n, 170 * n, 66 * n, "", 23),
      t.host && Ts(i, "enter", "번호로 들어가기", s - 300 * n, 44 * n, 260 * n, 66 * n, "", 23));
  }
  function Wg(i, t) {
    let e = i.k,
      n = i.w / 2,
      s = Math.max(300 * e, i.h * 0.34),
      r = 92 * e,
      o = 14 * e;
    (backdrop(i, 0), i.text("친구 방 번호", n, 86 * e, 56, { al: "center", w: 900, skew: 1, plain: 1 }));
    for (let l = 0; l < 6; l++) {
      let a = n - 285 * e + l * 98 * e;
      (i.slab(a, 150 * e, 80 * e, 96 * e, l === t.length ? "rgba(255,106,46,.42)" : "rgba(12,24,42,.90)", 1, 4),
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
        "",
        l.length > 1 ? 24 : 38,
      );
    }),
      Ts(i, "back", "나가기", 40 * e, 44 * e, 170 * e, 66 * e, "", 23));
  }
  // 점수판: 왼쪽이 나(하늘색), 오른쪽이 상대(주황). f = [내 얼굴, 상대 얼굴], tag = 코트 이름
  function qg(i, t, e, n, s, f, tag) {
    let r = i.k * (i.pad ? 1.12 : 1),
      q = r / i.k,
      g = i.g,
      o = i.w / 2,
      l = 20 * r,
      a = 62 * r,
      c = 214 * r,
      u = 92 * r,
      h = t.players[e].tm,
      box = (x, y, w, hh, rr) => (g.beginPath(), g.roundRect ? g.roundRect(x, y, w, hh, rr) : g.rect(x, y, w, hh));
    g.save();
    g.shadowColor = "rgba(0,0,0,.45)";
    g.shadowBlur = 16 * r;
    box(o - u / 2 - c, l, u + 2 * c, a, 12 * r);
    g.fillStyle = "rgba(10,20,36,.90)";
    g.fill();
    g.restore();
    [h, 1 - h].forEach((m, x) => {
      i.bump[m] = (i.bump[m] || 0) * Math.exp(-n * 5);
      let p = x ? o + u / 2 : o - u / 2 - c,
        col = x ? HOT : _e,
        y = t.ball.state === "held" && t.players[t.ball.owner].tm === m;
      headshot(g, f[x], x ? p + c - a : p, l, a, x ? [0, 12 * r, 12 * r, 0] : [12 * r, 0, 0, 12 * r], "#1b2c45");
      g.save();
      box(x ? p + c - 9 * r : p, l, 9 * r, a, x ? [0, 12 * r, 12 * r, 0] : [12 * r, 0, 0, 12 * r]);
      g.fillStyle = col;
      g.fill();
      g.restore();
      i.text(s[x], x ? p + c - a - 12 * r : p + a + 12 * r, l + a / 2 + r, 21 * q, { al: x ? "right" : "left", skew: 1, w: 900, c: col, plain: 1 });
      i.text(String(t.score[m]), x ? p + 38 * r : p + c - 38 * r, l + a / 2 + 2 * r, 46 * q, {
        al: "center",
        w: 900,
        plain: 1,
        scale: 1 + i.bump[m] * 0.6,
        c: i.bump[m] > 0.05 ? Nt : "#fff",
      });
      y && i.slab(p + 14 * r, l + a + 5 * r, c - 28 * r, 4 * r, col, 1, 2);
    });
    let d = Math.max(0, t.clock),
      p = d < 4 && t.phase === "live";
    box(o - u / 2, l - 6 * r, u, a + 12 * r, 9 * r);
    g.fillStyle = p ? "#c3261d" : "#05080f";
    g.fill();
    (i.text(d < 4 ? d.toFixed(1) : String(Math.ceil(d)), o, l + a * 0.4, 38 * q, { al: "center", w: 900, plain: 1 }),
      i.text(`${t.win}점 선승`, o, l + a * 0.86, 14.5 * q, { al: "center", w: 700, c: "#d4deeb", plain: 1, fit: 1 }));
    if (i.w > i.h * 1.3 && (i.w / 2 - c - u / 2) > 250 * r) {
      for (let m of [0, 1]) i.slab((30 + m * 11) * r, l + 6 * r, 7 * r, 34 * r, HOT, 1, 3.4 * q);
      (i.text("네온 코트", 58 * r, l + 24 * r, 30 * q, { w: 900, skew: 1 }), i.text(tag, 56 * r, l + 54 * r, 15 * q, { w: 700, c: "#eef4fc" }));
    }
  }
  var sw = [
    ["W A S D", "움직이기. Shift를 같이 누르면 달려요", "#fff"],
    ["Space", "슛. 꾹 눌렀다가 초록 칸에서 떼면 더 잘 들어가요. 수비할 때는 블록", Vt],
    ["골대로 달려가며 Space", "레이업, 빠르게 달려들면 덩크", Nt],
    ["Q, F, E", "크로스오버, 레그스루, 비하인드", _e],
    ["R, X", "스핀무브, 스텝백", _e],
    ["Tab", "짧게 확 치고 나가기", Nt],
    ["수비 F, Space", "스틸, 블록", Vt],
    ["수비 E, Q, C", "슬라이드, 손 들기(꾹), 점프", Vt],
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
        ["스틸, 블록", "수비할 때 나와요. 스틸은 공이 내려갈 때, 블록은 상대가 뜰 때 눌러요", Vt],
        ["슬라이드, 손 들기, 점프", "옆으로 따라붙기, 꾹 눌러 슛 방해하기, 리바운드 잡기", Vt],
        ["패스", "3대3에서만. 미는 쪽 동료에게 줘요. 공이 없을 때 누르면 달라고 해요", te],
      ];
    (n && o.splice(0, 99, ...sw),
      i.text("조작 방법", r, 80 * s, 54, { al: "center", w: 900, skew: 1, glow: Vt }),
      o.forEach(([l, a, c], u) => {
        let h = (170 + u * 64) * s;
        (i.text(l, r - 130 * s, h, 25, { al: "right", w: 900, c }), i.text(a, r - 100 * s, h, 21, { w: 600 }));
      }),
      t.forEach((l, a) => Ts(i, l.id, l.s, r - 150 * s, i.h - 120 * s, 300 * s, 74 * s, a === e ? Vt : "")));
  }
