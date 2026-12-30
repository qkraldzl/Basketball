  // 사람과 같은 팀인 컴퓨터의 판단. 13-match의 Z1은 사람이 없는 팀(느슨한 상대)만 쓴다.
  // 수비: 사람이 어디 있든 남은 상대를 나눠 맡고, 뚫리면 골대 앞을 막는다.
  // 공격: 공이 없을 때는 패스 받을 수 있는 빈자리로 움직이고, 공이 있으면 슛, 패스, 돌파 가운데 점수가 높은 것을 고른다.
  var MARK = new WeakMap(),
    PERM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]],
    rimGap = (i, x, z, tm, skip) => {
      // (x, z)에서 골대까지 가는 길에 가장 가까운 tm 팀 선수와의 거리
      let d = Ln(x, z) || 1,
        m = 9;
      for (let a of i.T[tm]) {
        if (a === skip || (a.act && a.act.cat === "down")) continue;
        let k = tt((-(a.x - x) * x - (a.z - z) * z) / d, 0.3, d);
        m = Math.min(m, Ln(a.x - x + (x / d) * k, a.z - z + (z / d) * k));
      }
      return m;
    },
    near = (i, x, z, tm) => i.T[tm].reduce((m, a) => (a.act && a.act.cat === "down" ? m : Math.min(m, Ln(a.x - x, a.z - z))), 9),
    // 이 자리에서 쏘면 기대할 수 있는 점수(open = 가장 가까운 수비와의 거리)
    worth = (x, z, open) => {
      let d = Ln(x, z),
        c = tt(1 - (open - 0.8) / 1.5);
      return (d < 2.6 ? 1.7 : d < 5 ? 1.2 : su(x, z) ? (d < 7.7 ? 1.45 : 0.7) : 1.05) * (1 - 0.65 * c);
    };
  function marks(i, tm, hum) {
    let c = i.players[i.ball.state === "held" ? i.ball.owner : i.off],
      M = MARK.get(i);
    M || MARK.set(i, (M = [{}, {}]));
    let m = M[tm];
    if (m.c === c && i.t - m.t < 0.25 && i.t >= m.t) return m.to;
    let D = i.T[tm],
      A = i.T[1 - tm],
      best = 1e9,
      to = null;
    for (let q of PERM) {
      let s = 0;
      D.forEach((d, k) => {
        let a = A[q[k]],
          r = Ln(a.x, a.z) || 1,
          g = Math.max(0.3, r - 1.2) / r,
          x = Ln(a.x * g - d.x, a.z * g - d.z);
        // 사람은 가까이 있을 때만 맡은 것으로 친다. 멀리 있으면 덜 위험한 상대를 남겨 둔다
        hum.has(d.i) && x > 2.6 && (x = 2.6 + (a === c ? 7 : Math.max(0, 4 - r * 0.45)));
        s += x * (a === c ? 1.7 : r < 4 ? 1.25 : 1) - (m.to && m.to.get(d.i) === a ? 0.7 : 0);
      });
      s < best && ((best = s), (to = new Map(D.map((d, k) => [d.i, A[q[k]]]))));
    }
    return ((m.c = c), (m.t = i.t), (m.to = to));
  }
  function mate(i, t, e, hum, s) {
    let r = Nn(),
      b = i.ball,
      l = i.rng,
      foe = 1 - t.tm,
      d = Ln(t.x, t.z) || 1,
      down = (a) => a.act && a.act.cat === "down",
      go = (x, z, run, stop = 0.25) => {
        let dx = x - t.x,
          dz = z - t.z,
          R = Ln(dx, dz);
        if (R < stop) return R;
        let k = tt(R / 0.7, 0.25, 1) / R;
        return ((r.mx = dx * k), (r.mz = dz * k), (r.sprint = !!run && R > 1 && t.sta > 0.12), R);
      };
    for (let k of ["st", "plan", "jab", "up", "cut"]) e[k] -= s;
    if (i.phase !== "live" || down(t) || (e.up > 0 && ((r.shoot = !0), t.act && t.act.cat === "dunk"))) return r;
    if (b.state !== "held") return loose();
    let c = i.players[b.owner];
    c !== e.last && ((e.from = e.last), (e.last = c), (e.hold = 0));
    return c === t ? attack() : c.tm === t.tm ? move() : guard();

    // ---- 떠 있는 공
    function loose() {
      let to = b.pass >= 0 ? i.players[b.pass] : null;
      e.hold = 0;
      if (to === t) return (go(b.x + b.vx * 0.15, b.z + b.vz * 0.15, !0, 0.1), r);
      if (to && to.tm === t.tm) return move(to);
      if (to) return guard(to);
      let shot = b.shot && !b.shot.touched,
        T = tt((b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 19.6 * Math.max(0, b.y - 2)))) / 9.8, 0.1, 1),
        x = shot ? tt(b.x * 0.15 - (b.shot && b.vx > 0 ? -0.5 : 0.5), -1.2, 1.2) : b.x + b.vx * T,
        z = shot ? 1.4 : b.z + b.vz * T,
        bots = i.T[t.tm].filter((a) => !hum.has(a.i) && !down(a)).sort((p, q) => Ln(p.x - x, p.z - z) - Ln(q.x - x, q.z - z));
      // 사람이 더 가까워도 컴퓨터 한 명은 꼭 공을 잡으러 간다
      if (bots[0] === t) {
        go(x, z, !0, 0.12);
        b.y > 2.15 && b.y < 3 && b.vy < 0 && Ln(b.x - t.x, b.z - t.z) < 0.85 && l() < s * 14 && ((r.shoot = !0), (e.up = 0.06));
      } else if (i.players[i.off].tm === t.tm) d < 4 ? go(t.x * 0.6, 2.6, !1) : go(...(e.at || [t.x, t.z]), !1, 0.4);
      else {
        let a = xs(i, t),
          k = Math.max(0.3, (Ln(a.x, a.z) || 1) - 0.9) / (Ln(a.x, a.z) || 1);
        go(a.x * k, a.z * k, !1);
      }
      return r;
    }

    // ---- 공을 가졌을 때
    function attack() {
      e.hold += s;
      let open = near(i, t.x, t.z, foe),
        free = rimGap(i, t.x, t.z, foe),
        tired = i.clock < 3,
        ix = -t.x / d,
        iz = -t.z / d,
        best = null,
        val = -9;
      for (let a of i.T[t.tm]) {
        if (a === t || down(a) || a.act) continue;
        let L = lane(i, t, a);
        if (L < 0.15) continue;
        let x = a.x + a.vx * 0.3,
          z = a.z + a.vz * 0.3,
          w = i.needClear ? (su(x, z) ? 1.5 : -9) : worth(x, z, near(i, x, z, foe)) + (hum.has(a.i) ? 0.12 : 0) + Math.min(L, 0.8) * 0.15 - (a === e.from && e.hold < 2.5 ? 0.45 : 0); // 받은 사람에게 바로 되돌려 주지 않는다
        w > val && ((val = w), (best = a));
      }
      let give = (a) => {
        let x = a.x - t.x,
          z = a.z - t.z,
          k = Ln(x, z) || 1;
        return ((r.mx = x / k), (r.mz = z / k), (r.pass = !0), (r.to = a.i), r);
      };
      if (t.act) return (t.act.cat === "move" && ((r.mx = e.mx || 0), (r.mz = e.mz || 0), (r.sprint = !0)), r);
      let call = i.call && i.t - i.call.t < 2.5 && i.players[i.call.p];
      if (call && call !== t && call.tm === t.tm && lane(i, t, call) > 0.1) return give(call);
      if (i.needClear) {
        if (best && e.hold > 0.3 && val > 0) return give(best);
        let a = Math.atan2(t.x, Math.max(1.5, t.z));
        return (go(Math.sin(a) * 7.7, Math.cos(a) * 7.7, !0), r);
      }
      // 골대 앞이면 바로 올라간다
      if (d < 2.4 || (free > 0.9 && d < 3.5)) return ((r.mx = ix), (r.mz = iz), (r.sprint = !0), (r.shoot = !0), (e.up = 0.12), r);
      let mine = worth(t.x, t.z, open),
        want = tired ? 0 : Math.max(0.5, 1.02 - 0.2 * Math.max(0, e.hold - 1)),
        drive = free > 1.1 && open > 0.6 ? 1.6 : free > 0.85 && open > 0.6 ? 1.3 : 0;
      if (best && e.hold > 0.35 && val > Math.max(mine + (mine >= want ? 0.35 : 0.12), drive + 0.1, tired ? 0.3 : 0.95)) return give(best);
      if (drive > mine + 0.1 && !tired) return ((e.plan = 0.6), (r.mx = ix), (r.mz = iz), (r.sprint = !0), r);
      if (mine >= want && d < (tired ? 9.5 : 7.7) && (e.hold > 0.25 || tired) && l() < s * 9) return ((r.shoot = !0), (e.up = 0.1), r);
      // 오래 끌지 않고 사람에게 돌려준다
      if (best && e.hold > 2 && hum.has(best.i) && l() < s * 3) return give(best);
      if (open < 1.8 && e.jab <= 0 && l() < s * 4) {
        ((e.jab = 1 + l() * 0.8), (r.move = ["cross", "legs", "behind", "spin", "step"][(l() * 5) | 0]));
        let k = t.hand;
        ((e.mx = r.mx = k * iz * 0.6 + ix * 0.75), (e.mz = r.mz = -k * ix * 0.6 + iz * 0.75), (e.plan = 0.7));
        return r;
      }
      if (e.plan > 0 && free > 0.55) return ((r.mx = ix), (r.mz = iz), (r.sprint = !0), r);
      // 수비가 없는 쪽으로 돌며 틈을 본다
      if (e.st <= 0 || !e.at) {
        e.st = 0.5;
        let a0 = Math.atan2(t.x, Math.max(0.5, t.z)),
          top = -9;
        for (let q = -3; q <= 3; q++)
          for (let R of [5.2, 7.3]) {
            let a = tt(a0 + q * 0.28, -1.35, 1.35),
              x = Math.sin(a) * R,
              z = Math.cos(a) * R,
              w = Math.min(3, near(i, x, z, foe)) + Math.min(1.5, rimGap(i, x, z, foe)) - Ln(x - t.x, z - t.z) * 0.3;
            w > top && ((top = w), (e.at = [x, z]));
          }
      }
      return (go(...e.at, !1, 0.35), r);
    }

    // ---- 우리 팀이 공을 가졌을 때(from = 지금 공을 받을 사람)
    function move(from) {
      let c = from || i.players[b.owner];
      e.hold = 0;
      if (e.cut > 0) {
        d < 1.5 && (e.cut = 0);
        return (go(t.x * 0.15, 0.8, !0, 0.4), r);
      }
      let man = xs(i, t),
        mates = i.T[t.tm].filter((a) => a !== t),
        busy = mates.some((a) => a !== c && Ln(a.x, a.z) < 3);
      // 골대까지 길이 비면 뛰어 들어간다
      if (!i.needClear && !from && e.jab <= 0 && !busy && d > 3.2 && Ln(c.x, c.z) > 4 && rimGap(i, t.x, t.z, foe) > 1.1 && Ln(man.x - t.x, man.z - t.z) > 0.9)
        return ((e.cut = 1.4), (e.jab = 3.5 + l() * 2), (e.st = 0), r);
      if (e.st <= 0 || !e.at) {
        e.st = 0.45 + l() * 0.25;
        let spots = Su.slice(0, 5).concat([[-4, 6.4], [4, 6.4], [-3.4, 3], [3.4, 3], [t.x, t.z]]),
          top = -99;
        spots.forEach(([x, z]) => {
          let L = tt(lane(i, c, { x, z, vx: 0, vz: 0 }), -1, 0.8),
            w = 1.5 * L + 0.9 * worth(x, z, near(i, x, z, foe)) - 0.22 * Ln(x - t.x, z - t.z);
          for (let a of mates) {
            let k = a === c || !a.spotAt ? [a.x, a.z] : a.spotAt;
            w -= 1.1 * Math.max(0, 3.4 - Ln(k[0] - x, k[1] - z));
          }
          i.needClear && !su(x, z) && (w -= 2);
          e.at && Ln(e.at[0] - x, e.at[1] - z) < 0.3 && (w += 0.45);
          w > top && ((top = w), (e.at = [x, z]));
        });
        t.spotAt = e.at;
      }
      // 급하게 비켜 줘야 할 때만 뛴다
      return (go(...e.at, i.needClear || lane(i, c, t) < 0, 0.3), r);
    }

    // ---- 수비(to = 지금 공을 받을 상대)
    function guard(to) {
      let c = to || i.players[b.owner],
        m = marks(i, t.tm, hum),
        a = m.get(t.i),
        on = a === c,
        cd = Ln(c.x, c.z) || 1,
        k = c.act;
      e.hold = 0;
      // 공 가진 상대 앞이 비었으면 가장 가까운 컴퓨터가 골대 앞을 막는다
      if (!on && cd < 6.8 && rimGap(i, c.x, c.z, t.tm) > 1) {
        let g = Math.max(0.8, cd - 1.5) / cd,
          me = i.T[t.tm].filter((q) => !hum.has(q.i) && !down(q)).sort((p, q) => Ln(p.x - c.x * g, p.z - c.z * g) - Ln(q.x - c.x * g, q.z - c.z * g))[0];
        me === t && ((on = !0), (a = c));
      }
      let ad = Ln(a.x, a.z) || 1,
        gap = on ? (ad > 7.6 ? 1.6 : 1.05) : tt(1.2 + Ln(a.x - c.x, a.z - c.z) * 0.2, 1.3, 2.6),
        g = Math.max(0.2, 1 - gap / ad),
        x = a.x * g + a.vx * 0.18,
        z = a.z * g + a.vz * 0.18;
      on || ((x += (c.x - x) * 0.14), (z += (c.z - z) * 0.1));
      let R = Ln(x - t.x, z - t.z),
        U = Ln(c.x - t.x, c.z - t.z);
      go(x, z, R > 1.1 || (on && Ln(a.vx, a.vz) > 4.5), 0.12);
      if (to) return r;
      if (k && (k.cat === "shot" || k.cat === "dunk") && U < 2) {
        ((e.react += s), e.react > 0.17 + 0.08 * e.lazy && !e.did && ((e.did = 1), l() < (on ? 0.5 : 0.35) && ((r.shoot = !0), (e.up = 0.05))));
        k.cat === "shot" && e.lazy < 0.75 && !t.act && (r.hands = !0);
      } else ((e.react = 0), (e.did = 0), (e.lazy = l()));
      on && R > 1.2 && R < 3 && t.lag > 0.05 && !(t.scd > 0) && !t.act && l() < s * 1.8 && (r.move = "slide");
      on && U < 1.5 && e.jab <= 0 && lp(i, t) > 0.16 && l() < s * 2.4 && ((e.jab = 1.3 + l()), (r.steal = !0));
      return r;
    }
  }
