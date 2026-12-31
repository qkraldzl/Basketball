  var Mg = Ii("@@asset:player.glb@@");
  var Al = { tomahawk: 1, windmill: 1, spin360: 1, between: 1, oop: 1, clutchd: 1, cradled: 1 },
    Jt = 1 / 120,
    Rr = 9.8,
    je = Math.PI,
    lt = {
      rimY: 3.05,
      rimR: 0.2286,
      tube: 0.012,
      ballR: 0.12,
      boardZ: -0.38,
      boardW: 0.915,
      boardY0: 2.9,
      boardY1: 3.95,
      arc: 6.75,
      corner: 6.6,
      halfW: 8.35,
      zMin: -2.3,
      zMax: 12.1,
      poleZ: -1.75,
      clock: 15,
      win: 11,
    },
    tt = (i, t = 0, e = 1) => Math.max(t, Math.min(e, i)),
    j = (i, t, e) => i + (t - i) * e,
    V = (i, t, e) => {
      let n = tt((e - i) / (t - i));
      return n * n * (3 - 2 * n);
    },
    Mi = (i) => {
      for (; i > je;) i -= 2 * je;
      for (; i < -je;) i += 2 * je;
      return i;
    },
    ne = Math.hypot,
    su = (i, t) => Math.abs(i) > lt.corner || (t > 1.415 && ne(i, t) > lt.arc) || t < -1.575,
    Fn = {
      cross: { ko: "크로스오버", T: 0.56, swap: 1, burst: 4.6, fwd: 4.4, risk: 1, shake: 0.4 },
      legs: { ko: "레그스루", T: 0.44, swap: 1, burst: 4.4, fwd: 4.6, risk: 0.35, shake: 0.32 },
      behind: { ko: "비하인드 백", T: 0.54, swap: 1, burst: 4.4, fwd: 4.6, risk: 0.2, shake: 0.35 },
      spin: { ko: "스핀무브", T: 0.78, swap: 1, burst: 3.7, fwd: 4.5, risk: 1.15, shake: 0.38 },
      hesi: { ko: "헤지테이션", T: 0.5, swap: 0, burst: 0, fwd: 1.2, risk: 0.5, shake: 0.3 },
      inout: { ko: "인앤아웃", T: 0.5, swap: 0, burst: 4.4, fwd: 4.6, risk: 0.65, shake: 0.36 },
      shamgod: { ko: "샴갓", T: 0.74, swap: 1, burst: 5, fwd: 4.4, risk: 1.2, shake: 0.58 },
      step: { ko: "스텝백", T: 0.58, swap: 0, burst: 0, fwd: -5.4, risk: 0.3, shake: 0.34 },
      mcross: { ko: "모멘텀 크로스오버", T: 0.54, swap: 1, burst: 5.6, fwd: 5.8, risk: 0.9, shake: 0.46 },
      dcross: { ko: "더블 크로스오버", T: 0.94, swap: 0, burst: 4.8, fwd: 4.4, risk: 1, shake: 0.5 },
      mbehind: { ko: "비하인드 백 런치", T: 0.52, swap: 1, burst: 3.4, fwd: 6.8, risk: 0.25, shake: 0.38 },
      legs2: { ko: "더블 레그스루", T: 0.74, swap: 0, burst: 4.2, fwd: 4.6, risk: 0.35, shake: 0.4 },
      legsbehind: { ko: "레그스루 비하인드", T: 0.8, swap: 0, burst: 4.4, fwd: 4.6, risk: 0.35, shake: 0.46 },
      iocross: { ko: "인앤아웃 크로스", T: 0.94, swap: 1, burst: 5, fwd: 4.8, risk: 0.85, shake: 0.52 },
      halfspin: { ko: "하프스핀", T: 0.64, swap: 0, burst: 4.8, fwd: 4.8, risk: 0.4, shake: 0.48 },
      snatch: { ko: "스내치백", T: 0.6, swap: 1, burst: 0, fwd: -5.2, risk: 0.35, shake: 0.42 },
      stepcross: { ko: "크로스오버 스텝백", T: 0.64, swap: 1, burst: 4.2, fwd: -3.4, risk: 0.45, shake: 0.46 },
      sidestep: { ko: "사이드 스텝백", T: 0.56, swap: 0, burst: 5.4, fwd: -1.4, risk: 0.3, shake: 0.36 },
      hesiesc: { ko: "헤지 이스케이프", T: 0.56, swap: 0, burst: 0, fwd: 7.4, risk: 0.45, shake: 0.4 },
      stutter: { ko: "스터터 스텝", T: 0.72, swap: 0, burst: 0, fwd: 6.6, risk: 0.4, shake: 0.36 },
      sizeup: { ko: "사이즈업", T: 1.92, swap: 0, burst: 1.6, fwd: 1.4, risk: 0.6, shake: 0.4 },
      jab: { ko: "잽스텝", T: 0.62, swap: 0, burst: 0, fwd: 0, risk: 0.1, shake: 0.3 },
    },
    _M = {
      mcross: ["cross"],
      mbehind: ["behind"],
      snatch: ["legs"],
      stepcross: ["cross"],
      sidestep: ["step"],
      hesiesc: ["hesi"],
      dcross: ["cross", "cross"],
      legs2: ["legs", "legs"],
      legsbehind: ["legs", "behind"],
      iocross: ["inout", "cross"],
      sizeup: ["legs", "cross", "cross", "cross"],
    },
    iu = { cross: 1, legs: 1, behind: 1, spin: 1, shamgod: 1 },
    Ag = { step: 1, snatch: 1, stepcross: 1, sidestep: 1 },
    eu = { cross: "dcross", mcross: "dcross", legs: "legs2" };
  function ms(i) {
    let t = _M[i.n];
    if (!t) return { n: i.n, u: i.t / i.T, h: i.h0, i: 0, last: !0 };
    let e = tt(i.t / i.T) * t.length,
      n = Math.min(t.length - 1, Math.floor(e)),
      s = i.h0;
    for (let r = 0; r < n; r++) iu[t[r]] && (s = -s);
    return { n: t[n], u: e - n, h: s, i: n, last: n === t.length - 1 };
  }
  var Ig = (i) => V(0, 0.46, i) * (1 - V(0.5, 0.94, i)),
    Ve = {
      jumper: { ko: "점프슛", jump: 0.3, vy: 3, rel: 0.48, max: 0.8, meter: 1, sig: 0.046, per: 0.0078, con: 0.105 },
      fade: { ko: "페이더웨이", jump: 0.3, vy: 2.9, rel: 0.52, max: 0.82, meter: 1, sig: 0.068, per: 0.0105, con: 0.06 },
      floater: { ko: "플로터", jump: 0.26, vy: 2.9, rel: 0.48, sig: 0.074, per: 0.004, con: 0.045 },
      hook: { ko: "훅슛", jump: 0.28, vy: 2.7, rel: 0.54, sig: 0.07, per: 0.008, con: 0.04 },
      layup: { ko: "레이업", jump: 0.42, vy: 3.3, rel: 0.7, sig: 0.038, per: 0, con: 0.09 },
      euro: { ko: "유로스텝", jump: 0.66, vy: 3.2, rel: 0.94, sig: 0.05, per: 0, con: 0.08 },
      reverse: { ko: "리버스 레이업", jump: 0.42, vy: 3.3, rel: 0.72, sig: 0.058, per: 0, con: 0.05 },
      pullup: { ko: "풀업 점프슛", jump: 0.36, vy: 3, rel: 0.54, max: 0.86, meter: 1, sig: 0.05, per: 0.0082, con: 0.1 },
      stepj: { ko: "스텝백 점프슛", jump: 0.3, vy: 3, rel: 0.48, max: 0.8, meter: 1, sig: 0.05, per: 0.0084, con: 0.07 },
      spinj: { ko: "스핀 점프슛", jump: 0.56, vy: 2.95, rel: 0.76, max: 1.06, meter: 1, sig: 0.054, per: 0.0088, con: 0.06 },
      hopj: { ko: "홉 점프슛", jump: 0.54, vy: 3, rel: 0.74, max: 1.04, meter: 1, sig: 0.05, per: 0.0084, con: 0.085 },
      postfade: { ko: "포스트 페이드", jump: 0.62, vy: 2.9, rel: 0.84, max: 1.14, meter: 1, sig: 0.062, per: 0.01, con: 0.05 },
      shake: { ko: "드림 쉐이크", jump: 0.84, vy: 2.9, rel: 1.06, max: 1.36, meter: 1, sig: 0.058, per: 0.01, con: 0.035 },
      spinlay: { ko: "스핀 레이업", jump: 0.6, vy: 3.3, rel: 0.88, sig: 0.05, per: 0, con: 0.06 },
      hopstep: { ko: "홉스텝", jump: 0.6, vy: 3.3, rel: 0.86, sig: 0.044, per: 0, con: 0.07 },
      cradle: { ko: "크레이들 레이업", jump: 0.42, vy: 3.6, rel: 0.78, sig: 0.05, per: 0, con: 0.05 },
      scoop: { ko: "스쿱 레이업", jump: 0.42, vy: 3.1, rel: 0.66, sig: 0.054, per: 0, con: 0.06 },
      upunder: { ko: "업앤언더", jump: 0.8, vy: 3.1, rel: 1.06, sig: 0.046, per: 0, con: 0.045 },
      dclutch: { ko: "더블클러치", jump: 0.42, vy: 4.1, rel: 0.92, sig: 0.06, per: 0, con: 0.035 },
    },
    la = ["layup", "euro", "reverse", "spinlay", "hopstep", "cradle", "scoop", "upunder", "dclutch"],
    Il = { postfade: 1, shake: 1 },
    Pn = {
      one: "원핸드 덩크",
      two: "투핸드 덩크",
      tomahawk: "토마호크 덩크",
      windmill: "윈드밀 덩크",
      spin360: "360 덩크",
      oop: "백보드 앨리웁",
      lefty: "왼손 덩크",
      revd: "리버스 덩크",
      cradled: "크레이들 덩크",
      clutchd: "더블클러치 덩크",
      between: "비트윈 더 레그 덩크",
    },
    wg = 1.08,
    Ug = 0.68,
    MM = 0.16,
    nu = [
      [0, 0],
      [0.075, 0.06],
      [0.2, 0.17],
      [0.32, 0.385],
      [0.44, 0.635],
      [0.56, 0.75],
      [0.68, 0.83],
      [0.8, 0.9],
      [0.93, 0.98],
      [1, 1],
    ];
  function gs(i) {
    let t = i >>> 0,
      e = () => {
        t = (t + 1831565813) | 0;
        let n = Math.imul(t ^ (t >>> 15), 1 | t);
        return ((n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n), ((n ^ (n >>> 14)) >>> 0) / 4294967296);
      };
    return (
      (e.g = () => Math.sqrt(-2 * Math.log(1 - e())) * Math.cos(2 * je * e())),
      (e.get = () => t | 0),
      (e.set = (n) => {
        t = n | 0;
      }),
      e
    );
  }
  var wM = { spd: 1, handle: 1, shot: 1, jump: 1, steal: 1, three: 0 },
    TM = (i, t) => ({
      i,
      x: 0,
      z: 0,
      y: 0,
      vx: 0,
      vz: 0,
      vy: 0,
      yaw: je,
      spin: 0,
      hand: -1,
      dr: 0,
      act: null,
      bal: 1,
      lag: 0,
      rhythm: 0,
      rt: 0,
      hist: [],
      boost: 0,
      sta: 1,
      buf: null,
      bt: 0,
      sb: 0,
      pShoot: !1,
      pSteal: !1,
      st: { ...wM, ...t },
      stats: { made: 0, tried: 0, dunks: 0, blocks: 0, steals: 0, ankles: 0, reb: 0 },
    });
  function uo({
    seed: i = 1,
    stats: t = [{}, {}],
    first: e = 0,
    practice: n = !1,
    solo: s = !1,
    mode: r = null,
    n: o = 2,
    rule: l = null,
    lite: a = !1,
  } = {}) {
    let c = {
      win: l ? l.win : lt.win,
      limit: l ? l.clock : lt.clock,
      keep: !!(l && l.keep), // 위너스 룰: 넣은 팀이 계속 공격
      hum: null,
      lite: a,
      mode: r,
      free: !!r,
      extra: [],
      sid: 1,
      lock: null,
      manual: !1,
      timing: !1,
      t: 0,
      rng: gs(i),
      score: [0, 0],
      off: e,
      phase: "check",
      pt: 0,
      deadT: 1.8,
      clock: lt.clock,
      needClear: !1,
      practice: n,
      solo: s,
      force: null,
      players: Array.from({ length: o }, (u, h) => Object.assign(TM(h, t[h]), { tm: h < o / 2 ? 0 : 1 })),
      ball: {
        x: 0,
        y: 1,
        z: 7,
        vx: 0,
        vy: 0,
        vz: 0,
        state: "held",
        owner: e,
        last: e,
        ago: 9,
        shot: null,
        ox: 0,
        oy: 0,
        oz: 0,
        key: null,
        spin: 0,
      },
      events: [],
      winner: -1,
    };
    return ((c.T = [0, 1].map((u) => c.players.filter((h) => h.tm === u))), ru(c), c);
  }
  var jt = (i, t, e) => i.events.push({ e: t, ...e }),
    xs = (i, t) => {
      let e = i.T[1 - t.tm],
        n = e[0];
      if (e.length > 1) {
        let s = 1e9;
        for (let r of e) {
          let o = (r.x - t.x) ** 2 + (r.z - t.z) ** 2;
          o < s && ((s = o), (n = r));
        }
      }
      return n;
    },
    EM = [
      [0, 8, 0, 5.9],
      [-5.3, 5, -3.7, 3.7],
      [5.3, 5, 3.7, 3.7],
    ];
  function ru(i) {
    let t = i.players[i.off],
      e = xs(i, t);
    for (let n of i.players)
      Object.assign(n, {
        y: 0,
        vx: 0,
        vz: 0,
        vy: 0,
        spin: 0,
        act: null,
        bal: 1,
        lag: 0,
        rhythm: 0,
        hist: [],
        boost: 0,
        sta: 1,
        buf: null,
        sb: 0,
        dr: 0,
      });
    if ((Object.assign(t, { x: 0, z: 8, yaw: je, hand: -1 }), Object.assign(e, { x: 0, z: 5.9, yaw: 0, hand: -1 }), i.players.length > 2)) {
      let n = i.T[t.tm].indexOf(t),
        s = i.T[t.tm],
        r = i.T[1 - t.tm];
      for (let o = 0; o < 3; o++) {
        let [l, a, c, u] = EM[o],
          h = s[(n + o) % 3],
          d = r[(n + o) % 3];
        (Object.assign(h, { x: l, z: a, yaw: Math.atan2(-l, 8 - a + 0.01), hand: -1 }),
          Object.assign(d, { x: c, z: u, yaw: Math.atan2(l - c, a - u), hand: -1 }));
      }
      t.yaw = je;
    }
    ((i.call = null),
      Object.assign(i.ball, { state: "held", owner: t.i, last: t.i, shot: null, ox: 0, oy: 0, oz: 0, key: null, vx: 0, vy: 0, vz: 0 }),
      i.solo && Object.assign(e, { x: 99, z: 99 }),
      (i.phase = "check"),
      (i.pt = 0),
      (i.clock = i.limit),
      (i.needClear = !1),
      sp(i, t),
      jt(i, "check", { p: t.i }));
  }
  var SM = (i, t) => {
      let e = i.yaw + i.spin,
        n = Math.cos(e),
        s = Math.sin(e);
      return [i.x + t[0] * n + t[2] * s, i.y + t[1], i.z - t[0] * s + t[2] * n];
    },
    tr = (i) => Math.atan2(-i.x, -i.z),
    kn = (i) => ne(i.x, i.z);
  function Te(i, t) {
    if (t <= i[0][0]) return i[0].slice(1);
    let e = i.length;
    if (t >= i[e - 1][0]) return i[e - 1].slice(1);
    let n = 1;
    for (; t >= i[n][0];) n++;
    let s = i[n - 1],
      r = i[n],
      o = i[Math.max(0, n - 2)],
      l = i[Math.min(e - 1, n + 1)],
      a = r[0] - s[0],
      c = (t - s[0]) / a,
      u = c * c,
      h = u * c,
      d = [];
    for (let p = 1; p < s.length; p++) {
      let m = ((r[p] - o[p]) / Math.max(1e-6, r[0] - o[0])) * a,
        x = ((l[p] - s[p]) / Math.max(1e-6, l[0] - s[0])) * a;
      d.push((2 * h - 3 * u + 1) * s[p] + (h - 2 * u + c) * m + (3 * u - 2 * h) * r[p] + (h - u) * x);
    }
    return d;
  }
  var Ys = (i, t) => {
    let e = Math.abs(2 * tt(t) - 1);
    return lt.ballR + (i - lt.ballR) * e * (2 - e);
  };
  // ---------------------------------------------------------------- 드리블 동작 (RIMLINE v18)
  // 발 디딤, 허리 높이, 몸통 기울기, 손목과 공의 길은 RIMLINE의 motion.js / athlete.js 수치를 그대로 쓴다
  var RIM = (() => {
    // The court frame is fixed at takeoff. X is the exit side, Z points to the rim.
    // Ground contacts are in court space. Ball and hands use the rotating torso frame.
    const clamp01=n=>Math.min(1,Math.max(0,n)),mix=(a,b,t)=>a+(b-a)*t;
    const smooth=t=>clamp01(t)**2*(3-2*clamp01(t));
    const span=(t,a,b)=>smooth((t-a)/(b-a)),rad=Math.PI/180;
    // Monotone cubic tangents keep a planted foot stationary even next to a fast step.
    function curve(keys,t){
     let i=0;while(i<keys.length-2&&keys[i+1][0]<t)i++;
     let a=keys[i],b=keys[i+1],dt=b[0]-a[0],p=clamp01((t-a[0])/dt);
     let out=[];
     for(let j=1;j<a.length;j++){
      let slope=k=>(keys[k+1][j]-keys[k][j])/(keys[k+1][0]-keys[k][0]);
      let tangent=k=>{if(k===0||k===keys.length-1)return 0;
        let v=slope(k-1),w=slope(k);return v*w<=0?0:2*v*w/(v+w)};
      out.push(mix(a[j],b[j],smooth(p))+dt*p*(1-p)*((1-p)*tangent(i)-p*tangent(i+1)))
     }
     return out
    }
    // time, travel x, travel z, pelvis yaw, waist height, bend, torso yaw relative to pelvis, lean
    const cut=[
     [0,0,0,0,.91,.23,-.19,0],[.14,-.095,.018,-7,.798,.36,-.25,-.17],
     [.28,-.108,.046,-4,.724,.49,-.08,-.075],[.405,.018,.08,6,.698,.56,.124,.105],
     [.52,.245,.12,15,.703,.527,.164,.226],[.655,.665,.155,27,.776,.404,.162,.211],
     [.79,1.024,.2,23,.834,.336,.12,.112],[.91,1.267,.224,8,.817,.296,.175,.046],
     [1,1.35,.24,0,.91,.23,.19,0]
    ];
    const split=[
     [0,0,0,0,.91,.23,-.19,0],[.156,-.052,.044,-6,.782,.369,-.09,-.062],
     [.298,-.061,.083,-10,.73,.411,.055,.021],[.43,.003,.128,-8,.713,.452,.162,.088],
     [.559,.114,.181,-1,.72,.353,.302,.117],[.713,.265,.279,9,.797,.294,.368,.151],
     [.887,.477,.453,14,.836,.316,.231,.088],[1,.55,.534,0,.91,.23,.19,0]
    ];
    const pivot=[
     [0,0,0,0,.91,.23,-.19,0],[.105,-.062,.121,-9,.823,.36,-.105,-.045],
     [.215,-.025,.322,-22,.751,.469,-.07,.043],[.314,.117,.492,-54,.738,.413,-.235,.05],
     [.424,.328,.603,-107,.793,.304,-.293,.021],[.51,.551,.629,-157,.835,.244,-.214,-.012],
     [.592,.759,.657,-198,.824,.302,-.151,-.082],[.688,.942,.831,-249,.739,.401,-.156,-.127],
     [.78,1.113,1.078,-301,.738,.393,-.05,-.027],[.91,1.368,1.393,-345,.821,.327,.03,.048],
     [1,1.444,1.571,-360,.91,.23,.19,0]
    ];
    // A playable spin clears the hip of the defender first, then takes a
    // longer stride toward the basket. Keep the original opponent's spin.
    const rimTurn=[
     [0,0,0],[.105,-.052,.127],[.215,.012,.263],[.314,.206,.373],
     [.424,.509,.471],[.51,.748,.561],[.592,.919,.754],[.688,.989,1.041],
     [.78,.958,1.368],[.91,.805,1.841],[1,.70,Math.sqrt(2.134**2-.70**2)]
    ];
    const exitDepth=x=>Math.sqrt(2.134**2-x*x);
    // Each swing specifies lift-off, touchdown, end coordinates and toe clearance.
    const contacts={
     legs:[
      [[0,.202,-.39,-.348,.068],[.562,.927,.285,.407,.143]],
      [[.139,.344,.334,.528,.094],[.763,.996,.815,.571,.092]]
     ],
     cross:[
      [[.01,.15,-.428,-.08,.051],[.422,.69,.496,.001,.124],[.786,1,1.09,.108,.116]],
      [[.191,.459,.801,.225,.122],[.685,.947,1.619,.281,.143]]
     ],
     spin:[
      [[.231,.561,1.049,.986,.173],[.713,.987,1.185,1.438,.136]],
      [[.015,.207,.306,.57,.129],[.55,.849,1.671,1.335,.171],[.916,1,1.71,1.608,.056]]
     ]
    };
    // Staggered arcs clear the planted shoe as the pelvis changes facing.
    const sweepA=[[.231,-.265,-.127],[.311,-.12,-.075],[.378,.192,.123],[.459,.756,.497],[.561,1.049,.986]];
    const sweepB=[[.55,.306,.57],[.62,.575,.462],[.686,1.074,.511],[.762,1.537,.792],[.849,1.671,1.335]];
    // The first pivot stays fixed. Steering only changes where the trailing
    // foot steps through and where the lead foot lands on the final stride.
    function rimFoot(t,sign,exit){
     const trail=sign<0,depth=exitDepth(exit);
     const keys=trail?[
      [.231,-.265,-.127],[.311,-.09,-.103],[.378,.257,.054],
      [.459,.879,.449],[.561,1.161,.984],[.713,1.161,.984],
      [.821,.71+.37*(exit-.70),1.407],[.987,exit-.256,depth-.128]
     ]:[
      [.015,.265,.037],[.207,.336,.501],[.55,.336,.501],
      [.62,.652,.406],[.686,1.164,.604],[.762,1.36,1.03],
      [.849,1.236+.46*(exit-.70),1.602],[.916,1.236+.46*(exit-.70),1.602],
      [1,exit+.265,depth+.037]
     ];
     const [x,z]=curve(keys,t);
     let y=0,toe=0;
     for(const [a,b,,,h] of contacts.spin[trail?0:1]){
      if(t<=a||t>=b)continue;
      const u=(t-a)/(b-a);
      y=h*Math.sin(Math.PI*u)**1.45;toe=.44*Math.sin(2*Math.PI*u)*h/.18
     }
     return {x,z,y,toe}
    }
    function feetFor(kind,t,sign,scale){
     let x=sign*.265,z=sign*.082-.045,y=0,toe=0;
     for(let [a,b,nx,nz,h] of contacts[kind][sign<0?0:1]){
      if(t<a)break;
      const u=clamp01((t-a)/(b-a)),travel=smooth(u);
      x=mix(x,nx,travel);z=mix(z,nz,travel);
      y=h*Math.sin(Math.PI*u)**1.45;toe=.44*Math.sin(2*Math.PI*u)*h/.18;
      if(kind==='spin'&&a>.2&&h>.125){
       const arc=Math.sin(Math.PI*u);
       if(sign<0&&a<.4){[x,z]=curve(sweepA,t)}
       else if(sign>0){[x,z]=curve(sweepB,t)}
       else{x-=.161*arc;z+=.103*arc}
      }
      if(t<b)break
     }
     if(kind==='cross'&&scale!==1){
       const anchor=sign<0?.883*span(t,.422,.69)+.467*span(t,.786,1):.397*span(t,.191,.459)+.953*span(t,.685,.947);
       x+=anchor*(scale-1);z+=anchor*.178*(scale-1)
     }
     return {x,z,y,toe}
    }
    // Local ball paths and wrist changes use different times from the plant and turn.
    const crossBall=[
     [0,-.539,1.035,.379,-1],[.16,-.619,.858,.430,-1],[.283,-.522,.699,.501,-1],
     [.355,-.315,.464,.565,-.82],[.431,-.047,.133,.614,0],[.513,.234,.432,.61,.76],
     [.638,.489,.739,.488,1],[.735,.514,.891,.327,1],[.85,.521,.956,.307,1],[1,.53,1.016,.383,1]
    ];
    // Start outside the trail leg, bounce under the hips, receive behind the lead knee.
    const splitBall=[
     [0,-.539,1.035,.379,-1],[.163,-.559,.866,.451,-1],[.285,-.446,.713,.485,-1],
     [.355,-.268,.479,.357,-.93],[.449,.012,.133,.07,-.05],[.54,.287,.472,-.187,.71],
     [.65,.478,.775,-.193,1],[.743,.552,.873,-.081,1],[.878,.569,.929,.205,1],[1,.53,1.016,.383,1]
    ];
    const spinBall=[
     [0,-.539,1.035,.379,-1],[.083,-.537,.735,.489,-1],[.194,-.486,.133,.527,-1],
     [.274,-.453,.616,.371,-1],[.352,-.421,.867,.263,-1],[.438,-.313,.99,.307,-1],
     [.53,-.143,1.011,.39,-1],[.609,.023,.951,.488,-.94],[.717,.358,.716,.69,-.58],
     [.803,.536,.133,.642,.15],[.871,.508,.651,.496,.814],[1,.53,1.016,.383,1]
    ];
    function dribble(keys,t){
     let out=curve(keys,t);
     // Keep the change in vertical velocity at the floor, rather than easing to a stop there.
     for(let j=1;j<keys.length-1;j++){
      let [u,,height]=keys[j];
      if(height>.14)continue;
      const other=t<u?keys[j-1]:keys[j+1],d=(t-u)/(other[0]-u);
      if(d>=0&&d<1)out[1]=mix(height,other[2],d*(1.23-.23*d))
     }
     return out
    }
    const strideSize=(v,h)=>Math.min(2.24,1.12+.211*v)*h;
    function isClip(k){return k==='euro'||k==='cross'||k==='spin'||k==='double'||k==='legs'}
    // Both changes of direction share the same planted pose at the turn.
    // A small jab sells the fake. The longer second step gets most of the time.
    const turnAt=.382,fakeWidth=.38;
    // Spread the wrist sweep across both sides of the floor contact (t=.431).
    const wristTime=t=>t+.058*(span(t,0,.22)-2*span(t,.22,.642)+span(t,.642,1));
    const cutTime=t=>t+.092*(span(t,0,.42)-span(t,.398,.892));
    // Two long diagonal strides after the gather. The feet are fixed to the court
    // on each plant. The ball crosses the chest without another bounce.
    function euroAt(t,side,scale){
     const [x,z,yaw,waist,pitch,bank]=curve([
      [0,0,0,0,.88,.26,0],[.13,-.148,.26,-12,.779,.43,-.085],
      [.34,-.526,.854,-19,.817,.342,-.168],[.45,-.578,1.11,-7,.758,.406,-.069],
      [.615,-.208,1.488,14,.839,.278,.194],[.817,.473,1.932,29,.898,.262,.184],
      [.924,.67,2.151,16,.811,.19,.074],[1,.736,2.25,1,.82,.183,.015]
     ],t);
     const [bx,by,bz]=curve([
      [0,-.496,.992,.382],[.21,-.314,1.092,.425],[.394,-.276,1.24,.278],
      [.624,.083,1.39,.302],[.838,.265,1.354,.28],[1,.269,1.242,.28]
     ],t);
     const width=.66+.34*Math.min(1.16,scale);
     const feet=[-1,1].map(s=>{
      const first=s*side<0;
      let a=first?.02:.388,b=first?.364:.834,u=clamp01((t-a)/(b-a));
      let p=mix(first?-.175:.175,first?-.741:.818,smooth(u));
      let q=mix(first?-.08:.069,first?1.08:2.28,smooth(u));
      let lift=.176*Math.sin(Math.PI*u);
      if(first&&t>.53){
       const e=span(t,.53,1);
       p+=e*1.26;q+=e*1.02;lift+=e*.177
      }
      return {x:(p-x)*side*width,z:(q-z)*scale,y:lift,toe:lift*1.95}
     });
     return {kind:'euro',x:x*side*width,z:z*scale,yaw:yaw*side*rad,waist,pitch,twist:bank*1.05*side,lean:bank*side,
      bx:bx*side,by,bz,hand:side*(2*span(t,.36,.68)-1),feet,side,t,blend:span(t,0,.1),strikes:[]}
    }
    
    function clipAt(kind,t,side,scale=1,exit=.70){
     t=clamp01(t);
     if(kind==='euro')return euroAt(t,side,scale);
     if(kind==='double'){
      const first=t<turnAt,dir=first?-side:side,local=first?t/turnAt:(t-turnAt)/(1-turnAt);
      const a=clipAt('cross',local,dir,(first?fakeWidth:1+fakeWidth)*scale);
      if(!first){a.x-=1.35*fakeWidth*side*scale;a.z+=.24*fakeWidth*scale}
      return a
     }
     let spin=kind==='spin',legs=kind==='legs';
     // Shift weight during the jab instead of compressing the whole lateral
     // push into a few frames. Hips and planted shoes use the same clock.
     const stance=spin||legs?t:cutTime(t);
     let [x,z,yaw,waist,pitch,twist,lean]=curve(spin?pivot:legs?split:cut,stance);
     const wrap=spin&&exit!==null;
     if(wrap){
      [x,z]=curve(rimTurn,t);
      const steer=span(t,.65,1);
      x+=(exit-.70)*steer;
      z+=(exitDepth(exit)-exitDepth(.70))*steer
     }
     const wrist=spin||legs?t:wristTime(t);
     let [bx,by,bz,hand]=dribble(spin?spinBall:legs?splitBall:crossBall,wrist);
     const feet=[-1,1].map(s=>{
      const f=wrap?rimFoot(t,s*side,exit):feetFor(kind,stance,s*side,scale);
      return {x:(spin?(f.x-x)*scale:f.x-x*scale)*side,z:spin?(f.z-z)*scale:f.z-z*scale,y:f.y,toe:f.toe}
     });
     return {kind,x:x*side*scale,z:z*scale,yaw:yaw*side*rad,waist,pitch,twist:twist*side,lean:lean*side,
      bx:bx*side,by,bz,hand:hand*side,feet,side,t,wrist,
      blend:span(t,0,.145)*(1-span(t,.9,1)),
      roll:spin?Math.sin(Math.PI*t)*.14:0,
      strikes:spin?[.194,.803]:legs?[.449]:[.431]}
    }
    // Foot centers relative to hips. During stance the foot retreats exactly as far as the hips advance.
    function lateralAt(t,side,stride=1){
     t=t-Math.floor(t);
     let width=.175,feet=[-1,1].map(s=>{
      const lead=s===side,local=lead?t:(t+.5)%1,u=clamp01(local/.483);
      const swing=Math.sin(Math.PI*u);
      return {x:side*(smooth(u)-local-(lead?0:.5))*stride+s*width,z:s*side*.084-.066,y:(lead?.111:.09)*swing*swing,toe:.19*Math.sin(2*Math.PI*u)}
     });
     return {feet,bob:Math.sin(Math.PI*t*2)**2,bank:Math.sin(2*Math.PI*t),turn:side*.255}
    }
    
    return { clipAt, lateralAt, strideSize, smooth, mix, clamp01, span };
  })();
  var rcl = RIM.clamp01, rsm = RIM.smooth, rmx = RIM.mix, RS = 1 / 1.06,
    RQ1 = new ln(), RQ2 = new ln(), RQ3 = new ln(), REU = new Vn(),
    // 기술의 앞뒤 끝은 RIMLINE처럼 빨리 들어가고 길게 빠져나온다
    rimT = (u) => {
      let v = rcl(u);
      return rcl(v + 0.028 * (1 - (1 - v) ** 14) * (1 - rsm(v / 0.69)));
    },
    // 스핀에서 골반이 도는 각도(0~1)
    RTURN = [[0, 0], [0.105, 0.025], [0.215, 0.061], [0.314, 0.15], [0.424, 0.297], [0.51, 0.436], [0.592, 0.55], [0.688, 0.692], [0.78, 0.836], [0.91, 0.958], [1, 1]],
    rimMoves = (i) => {
      let t = i.t / i.T;
      return rcl(t);
    };
  // 달리기, 옆걸음, 제자리의 섞는 비율
  function rimMix(lx, lz) {
    let sp = Math.hypot(lx, lz),
      side = V(0.3, 0.85, Math.abs(lx)) * V(0.72, 1.0, Math.abs(lx) / (Math.abs(lz) + 0.02)) * (1 - V(4.6, 6.2, sp)),
      run = V(0.3, 1.5, sp) * (1 - side);
    return { sp, side, run, move: rcl(sp / 4) };
  }
  // 튀기는 공의 자리: 몸을 기준으로 [옆, 높이, 앞]
  function rimBall(p) {
    let y = p.yaw + p.spin,
      c = Math.cos(y),
      s = Math.sin(y),
      lx = p.vx * c - p.vz * s,
      lz = p.vx * s + p.vz * c,
      m = rimMix(lx, lz),
      b = Math.abs(2 * rcl(p.dr) - 1),
      rise = 1 - (1 - b) ** 2,
      h = p.hand,
      tz = m.sp > 0.05 ? lz / m.sp : 1,
      top = 0.985 + 0.09 - m.move * 0.073,
      x = h * (0.512 + 0.036 * rise),
      z = 0.378 + 0.19 * m.move;
    x = rmx(x, h * (0.476 + 0.051 * (1 - rise)), m.run);
    z = rmx(z, 0.438 + (0.048 + 0.24 * (1 - rise)) * tz, m.run);
    x = rmx(x, h * 0.568 + Math.sign(lx) * 0.11, m.side);
    z = rmx(z, 0.359 + 0.135 * (1 - rise), m.side);
    top = rmx(top, 0.93, m.side);
    return [x, rmx(lt.ballR, top, rise), z];
  }
  // 크로스오버, 레그스루, 스핀에서 공이 가는 길
  function rimClipBall(kind, u, h) {
    let c = RIM.clipAt(kind, rimT(u), -h, 1);
    return [c.bx, Math.max(lt.ballR, c.by), c.bz];
  }
  function Pg(i) {
    let t = i.act,
      e = tt((ne(i.vx, i.vz) - 2) / 4),
      n = i.hand;
    if (!t || t.n === "catch") return rimBall(i);
    if (t.cat === "move") {
      let l = ms(t),
        a = l.u,
        c = l.h,
        u = V(0.08, 0.92, a);
      switch (l.n) {
        case "halfspin":
          return [c * j(0.4, 0.26, Ig(a)), 0.84 + 0.1 * Math.sin(je * a), 0.36];
        case "stutter":
          return [c * 0.42, Ys(0.8, (a * 2) % 1), 0.36];
        case "jab": {
          let h = V(0, 0.16, a) * (1 - V(0.84, 1, a)),
            d = V(0.14, 0.34, a) * (1 - V(0.46, 0.7, a));
          return [c * j(0.4, 0.26, h), j(0.86, 0.98, h) - 0.16 * d, 0.34 + 0.1 * d];
        }
        case "cross": {
          return rimClipBall("cross", a, c);
        }
        case "legs":
          return rimClipBall("legs", a, c);
        case "behind": {
          let h = V(0.02, 0.74, a);
          return [
            c * (j(0.52, 0.62, h) * Math.cos(je * h) - 0.1 * V(0.38, 0.58, a) * (1 - V(0.8, 1, a))),
            a < 0.4 ? 0.86 : Ys(j(0.86, 0.96, V(0.7, 1, a)), (a - 0.4) / 0.6),
            0.3 - 0.66 * Math.sin(je * h) + 0.06 * V(0.6, 1, a),
          ];
        }
        case "spin":
          return rimClipBall("spin", a, c);
        case "hesi":
          return [c * 0.42, 0.92 + 0.14 * Math.sin(je * tt(a * 1.15)), 0.34];
        case "inout":
          return [c * (0.44 - 0.4 * Math.sin(je * tt(a * 1.35))), Ys(0.86, tt((a - 0.35) / 0.65)), 0.42];
        case "shamgod":
          return a < 0.5
            ? [c * j(0.42, 0.62, V(0, 0.5, a)), Ys(0.8, (a / 0.5) * 0.8), j(0.34, 1.02, V(0, 0.45, a))]
            : [c * j(0.62, -0.42, V(0.5, 0.95, a)), j(0.42, 0.8, V(0.5, 1, a)), j(1.02, 0.34, V(0.5, 1, a))];
        case "step":
          return [c * 0.38, a < 0.55 ? Ys(0.86, a / 0.55) : 0.86 + 0.1 * V(0.55, 1, a), 0.36];
      }
    }
    let s = t.s || -1,
      r = t.t,
      o = [0, n * 0.32, 0.95, 0.36];
    switch (t.kind || t.n) {
      case "jumper":
      case "fade":
        return Te(
          [
            o,
            [0.12, -0.16, 0.92, 0.33],
            [0.24, -0.13, 1.26, 0.31],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "pullup":
        return Te(
          [
            o,
            [0.16, -0.08, 0.98, 0.36],
            [0.3, -0.13, 1.26, 0.31],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "stepj":
        return Te(
          [
            o,
            [0.12, -0.16, 0.92, 0.33],
            [0.24, -0.13, 1.26, 0.31],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "spinj":
        return Te(
          [
            o,
            [0.14, t.h0 * 0.12, 1, 0.33],
            [0.32, t.h0 * 0.04, 1.04, 0.33],
            [0.46, -0.1, 1.16, 0.33],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "hopj":
        return Te(
          [
            o,
            [0.13, -0.04, 1.02, 0.35],
            [0.28, -0.06, 1.3, 0.31],
            [0.42, -0.1, 1.06, 0.34],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "postfade":
        return Te(
          [
            o,
            [0.14, n * 0.1, 1.02, 0.34],
            [0.3, n * 0.16, 1.06, 0.32],
            [0.52, -0.1, 1.16, 0.33],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "shake":
        return Te(
          [
            o,
            [0.14, n * 0.1, 1.02, 0.34],
            [0.28, n * 0.18, 1.05, 0.32],
            [0.4, n * 0.14, 1.52, 0.3],
            [0.52, 0, 1.18, 0.34],
            [0.72, -0.1, 1.12, 0.33],
            [t.rel - 0.12, -0.1, 1.82, 0.25],
            [t.rel - 0.06, -0.1, 2, 0.24],
            [t.rel, -0.11, 2.36, 0.38],
          ],
          r,
        );
      case "spinlay":
        return Te(
          [
            o,
            [0.14, -s * 0.16, 0.96, 0.32],
            [0.34, -s * 0.08, 1.02, 0.32],
            [0.54, s * 0.12, 1.1, 0.33],
            [0.66, s * 0.2, 1.5, 0.33],
            [0.77, s * 0.24, 1.98, 0.34],
            [t.rel, s * 0.2, 2.42, 0.42],
          ],
          r,
        );
      case "hopstep":
        return Te(
          [
            o,
            [0.14, 0, 1.06, 0.34],
            [0.3, -s * 0.18, 1.42, 0.3],
            [0.44, 0, 1.1, 0.35],
            [0.6, s * 0.08, 1.34, 0.33],
            [0.74, s * 0.18, 1.96, 0.33],
            [t.rel, s * 0.18, 2.42, 0.42],
          ],
          r,
        );
      case "cradle":
        return Te(
          [
            o,
            [0.18, s * 0.12, 1.02, 0.34],
            [0.38, s * 0.26, 1.46, 0.32],
            [0.5, -s * 0.06, 1.34, 0.42],
            [0.58, -s * 0.28, 1.4, 0.3],
            [0.68, s * 0.06, 1.86, 0.36],
            [t.rel, s * 0.2, 2.42, 0.42],
          ],
          r,
        );
      case "scoop":
        return Te(
          [o, [0.2, s * 0.14, 0.98, 0.34], [0.4, s * 0.26, 1.06, 0.4], [0.54, s * 0.24, 1.48, 0.6], [t.rel, s * 0.16, 2.12, 0.66]],
          r,
        );
      case "upunder":
        return Te(
          [
            o,
            [0.12, -0.08, 1.12, 0.33],
            [0.26, -0.08, 1.86, 0.28],
            [0.42, 0, 1.2, 0.35],
            [0.6, -s * 0.3, 0.98, 0.36],
            [0.78, s * 0.12, 1.26, 0.36],
            [0.92, s * 0.22, 1.92, 0.36],
            [t.rel, s * 0.2, 2.4, 0.44],
          ],
          r,
        );
      case "dclutch":
        return Te(
          [
            o,
            [0.2, -s * 0.14, 1, 0.34],
            [0.42, -s * 0.2, 1.32, 0.33],
            [0.58, -s * 0.24, 2.08, 0.36],
            [0.72, 0, 1.36, 0.36],
            [0.82, s * 0.22, 1.8, 0.34],
            [t.rel, s * 0.24, 2.36, 0.4],
          ],
          r,
        );
      case "lefty": {
        let l = Pg({ ...i, hand: -n, act: { ...t, kind: "one" } });
        return [-l[0], l[1], l[2]];
      }
      case "revd": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.18, 0, 1, 0.34],
            [t.tj, 0, 1.22, 0.34],
            [t.tj + l * 0.4, 0, 1.7, 0.34],
            [t.tj + l * 0.7, 0, 2.3, 0.2],
            [t.tc - 0.05, 0, 2.46, -0.12],
            [t.tc, 0, 2.3, -0.42],
          ],
          r,
        );
      }
      case "cradled": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.18, -0.04, 1.02, 0.34],
            [t.tj, 0.06, 1.3, 0.36],
            [t.tj + l * 0.24, 0.32, 1.36, 0.24],
            [t.tj + l * 0.46, 0.02, 1.02, 0.44],
            [t.tj + l * 0.66, -0.44, 1.44, 0.1],
            [t.tj + l * 0.84, -0.3, 2.22, -0.24],
            [t.tc, -0.18, 2.3, 0.4],
          ],
          r,
        );
      }
      case "clutchd": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.18, 0, 1, 0.34],
            [t.tj, 0, 1.36, 0.34],
            [t.tj + l * 0.28, 0, 2.02, 0.28],
            [t.tj + l * 0.56, 0, 1.14, 0.38],
            [t.tj + l * 0.82, 0, 2.2, 0.02],
            [t.tc - 0.04, 0, 2.44, 0.06],
            [t.tc, 0, 2.3, 0.4],
          ],
          r,
        );
      }
      case "between": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.18, 0.02, 1.02, 0.34],
            [t.tj, 0.16, 1.2, 0.36],
            [t.tj + l * 0.2, 0.3, 1.1, 0.34],
            [t.tj + l * 0.42, 0.02, 0.66, 0.2],
            [t.tj + l * 0.6, -0.4, 0.98, 0.06],
            [t.tj + l * 0.82, -0.38, 2.02, -0.22],
            [t.tc, -0.18, 2.3, 0.4],
          ],
          r,
        );
      }
      case "pump":
        return Te([o, [0.14, -0.12, 1.15, 0.33], [0.28, -0.1, 1.78, 0.27], [0.42, -0.08, 1.25, 0.34], [0.62, n * 0.3, 0.92, 0.36]], r);
      case "floater":
        return Te([o, [0.14, -0.12, 1.1, 0.34], [0.3, -0.16, 1.62, 0.28], [t.rel, -0.14, 2.36, 0.32]], r);
      case "hook":
        return Te([o, [0.16, -0.12, 1.05, 0.34], [0.32, -0.46, 1.36, 0.16], [0.44, -0.56, 2, 0.04], [t.rel, -0.14, 2.5, 0.02]], r);
      case "layup":
        return Te(
          [o, [0.2, s * 0.14, 1, 0.34], [0.42, s * 0.2, 1.32, 0.33], [0.57, s * 0.24, 1.92, 0.34], [t.rel, s * 0.2, 2.42, 0.42]],
          r,
        );
      case "euro":
        return Te(
          [
            o,
            [0.12, s * 0.34, 0.98, 0.32],
            [0.27, s * 0.32, 1.5, 0.28],
            [0.38, s * 0.04, 1.16, 0.4],
            [0.48, -s * 0.3, 0.92, 0.3],
            [0.6, -s * 0.16, 1.1, 0.34],
            [0.7, s * 0.12, 1.48, 0.33],
            [0.81, s * 0.24, 1.94, 0.34],
            [t.rel, s * 0.2, 2.42, 0.42],
          ],
          r,
        );
      case "reverse":
        return Te(
          [o, [0.2, s * 0.14, 1, 0.34], [0.42, s * 0.22, 1.32, 0.32], [0.57, s * 0.32, 1.88, 0.16], [t.rel, s * 0.24, 2.44, -0.1]],
          r,
        );
      case "one": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.22, -0.1, 1.02, 0.34],
            [t.tj, -0.2, 1.28, 0.34],
            [t.tj + l * 0.26, -0.5, 1.42, -0.16],
            [t.tj + l * 0.48, -0.52, 1.78, -0.5],
            [t.tc - 0.15, -0.36, 2.1, -0.48],
            [t.tc - 0.06, -0.26, 2.46, -0.02],
            [t.tc, -0.18, 2.32, 0.4],
          ],
          r,
        );
      }
      case "two":
      case "oop":
        return Te(
          [
            o,
            [0.22, 0, 1, 0.34],
            [t.tj, 0, 1.22, 0.34],
            [t.tj + 0.14, 0, 1.72, 0.32],
            [t.tc - 0.17, 0, 2.16, -0.18],
            [t.tc - 0.07, 0, 2.42, 0.08],
            [t.tc, 0, 2.3, 0.4],
          ],
          r,
        );
      case "tomahawk":
        return Te(
          [
            o,
            [0.22, -0.04, 1.02, 0.34],
            [t.tj, -0.06, 1.3, 0.34],
            [t.tj + 0.15, -0.14, 2, 0.2],
            [t.tc - 0.18, -0.2, 1.92, -0.34],
            [t.tc - 0.07, -0.2, 2.42, -0.04],
            [t.tc, -0.18, 2.3, 0.4],
          ],
          r,
        );
      case "windmill": {
        let l = t.tc - t.tj;
        return Te(
          [
            o,
            [0.22, -0.06, 1.05, 0.36],
            [t.tj, -0.12, 1.3, 0.4],
            [t.tj + l * 0.16, -0.3, 1.05, 0.46],
            [t.tj + l * 0.36, -0.42, 0.95, -0.12],
            [t.tj + l * 0.56, -0.44, 1.5, -0.56],
            [t.tj + l * 0.76, -0.34, 2.28, -0.3],
            [t.tc, -0.18, 2.3, 0.4],
          ],
          r,
        );
      }
      case "spin360":
        return Te(
          [
            o,
            [0.22, 0, 1.02, 0.34],
            [t.tj, 0, 1.24, 0.34],
            [t.tj + 0.1, -0.1, 1.45, 0.34],
            [t.tc - 0.18, -0.2, 2.2, 0.1],
            [t.tc, -0.14, 2.3, 0.4],
          ],
          r,
        );
      case "pass":
        return Te([o, [0.09, 0, 1.28, 0.26], [0.17, 0, 1.34, 0.62], [0.3, 0, 1.3, 0.6]], r);
      case "block":
        return [0, 1.9, 0.3];
      case "ready":
        return [-0.06, 1.12, 0.33];
      default:
        return [n * 0.3, 1, 0.36];
    }
  }
  function ca(i, t, e = "catch") {
    let n = i.ball;
    (n.state === "air" && (i.extra.push(n), (n.life = 0), i.extra.length > 8 && i.extra.shift()),
      (i.ball = {
        x: t.x,
        y: 1,
        z: t.z,
        vx: 0,
        vy: 0,
        vz: 0,
        state: "held",
        owner: t.i,
        last: t.i,
        ago: 0,
        shot: null,
        ox: 0,
        oy: 0,
        oz: 0,
        key: null,
        spin: 0,
      }),
      (i.off = t.i),
      (t.dr = 0),
      hi(t, { cat: "catch", n: e }),
      sp(i, t));
  }
  function ha(i, t, e) {
    let n = i.ball;
    (n.state === "air" && (i.extra.push(n), (n.life = 0)),
      (i.ball = {
        x: t,
        y: 1.4,
        z: e,
        vx: 0,
        vy: 0,
        vz: 0,
        state: "gone",
        owner: -1,
        last: -1,
        ago: 0,
        shot: null,
        ox: 0,
        oy: 0,
        oz: 0,
        key: null,
        spin: 0,
      }));
  }
  function Cg(i) {
    let t = kn(i) || 1;
    return [(i.x / t) * 0.05, lt.rimY + 0.13, (i.z / t) * 0.05];
  }
  function RM(i, t) {
    let e = (n, s, r, o) => {
      let l = o - r,
        a = t - r,
        c = a / l,
        u = (s[1] - n[1]) / l + (Rr * l) / 2;
      return [j(n[0], s[0], c), n[1] + u * a - (Rr * a * a) / 2, j(n[2], s[2], c)];
    };
    return t < i.tb ? e(i.p0, i.p1, i.t0, i.tb) : e(i.p1, i.p2, i.tb, i.tk);
  }
  function sp(i, t) {
    let e = i.ball,
      n = t.act,
      s = SM(t, Pg(t)),
      r = !1;
    if (n && n.cat === "dunk")
      if (n.kind === "oop" && n.p0 && n.t < n.tk) ((s = RM(n, n.t)), (r = !0));
      else {
        let d = V(n.tc - 0.15, n.tc - 0.01, n.t),
          p = Cg(t);
        if (n.kind === "oop" && n.p2) {
          let m = V(n.tk, n.tk + 0.14, n.t);
          ((s = s.map((x, g) => j(n.p2[g], x, m))), (r = !0));
        }
        s = s.map((m, x) => j(m, p[x], d));
      }
    let o = n || t.hand,
      l = n && n.cat === "move" ? ms(n).i : 0;
    if (e.key !== o || e.sg !== l) {
      if (((e.sg = l), e.key !== null && !r)) {
        ((e.ox = e.x - s[0]), (e.oy = e.y - s[1]), (e.oz = e.z - s[2]));
        let d = ne(e.ox, e.oy, e.oz);
        if (d > 1.6) {
          let p = 1.6 / d;
          ((e.ox *= p), (e.oy *= p), (e.oz *= p));
        }
      }
      e.key = o;
    }
    let a = Math.exp(-Jt * 15);
    ((e.ox *= a), (e.oy *= a), (e.oz *= a), r && (e.ox = e.oy = e.oz = 0));
    let c = e.x,
      u = e.y,
      h = e.z;
    ((e.x = s[0] + e.ox),
      (e.y = Math.max(lt.ballR, s[1] + e.oy)),
      (e.z = s[2] + e.oz),
      (e.vx = (e.x - c) / Jt),
      (e.vy = (e.y - u) / Jt),
      (e.vz = (e.z - h) / Jt));
  }
  var AM = { windmill: 0.07, spin360: 0.07, between: 0.12, cradled: 0.07, clutchd: 0.07, revd: 0.04 },
    hi = (i, t) => {
      if (((i.an = (i.an || 0) + 1), i.ap)) {
        let e = (i.ap[i.an & 15] ||= {});
        for (let n in e) delete e[n];
        t = Object.assign(e, t);
      }
      return ((i.act = t), (t.t = 0), t);
    };
  function IM(i, t, e, n) {
    e === "step" && Math.abs(n.mx * Math.cos(tr(t)) - n.mz * Math.sin(tr(t))) > 0.6 && (e = "sidestep");
    let s = Fn[e],
      r = tr(t),
      o = ne(t.vx, t.vz),
      l = o > 2.4 ? t.yaw : r,
      a = [Math.sin(l), Math.cos(l)],
      c = [Math.cos(l), -Math.sin(l)],
      u = t.hand,
      h = s.swap ? -u : u,
      d = n.mx * a[0] + n.mz * a[1],
      p = (n.mx * c[0] + n.mz * c[1]) * h,
      m = s.burst * tt(0.75 + p * 0.45, 0.35, 1.2);
    o < 2.4 && ne(n.mx, n.mz) < 0.3 && ["cross", "legs", "behind", "inout", "dcross", "legs2", "legsbehind"].includes(e) && (m *= 0.42);
    let x = hi(t, {
      cat: "move",
      n: e,
      T: s.T / (0.94 + 0.06 * t.st.handle),
      h0: u,
      fx: a[0],
      fz: a[1],
      sx: c[0] * h,
      sz: c[1] * h,
      burst: m,
      push: Ag[e] ? 1 : tt(0.35 + d * 0.75, -0.1, 1),
      v0: t.vx * a[0] + t.vz * a[1],
    });
    ((e === "step" || e === "sidestep") && ((x.side = n.mx * c[0] + n.mz * c[1]), (x.sx = c[0]), (x.sz = c[1])),
      t.rt > 0 && t.hist[0] !== e ? (t.rhythm = Math.min(4, t.rhythm + 1)) : t.rt <= 0 && (t.rhythm = 0),
      (x.fresh = t.hist[0] === e && t.rt > 0 ? 0.28 : t.hist.includes(e) ? 0.72 : 1),
      (t.hist = [e, ...t.hist].slice(0, 3)),
      (t.rt = 1.7),
      jt(i, "move", { p: t.i, n: e, ko: s.ko, rhythm: t.rhythm }));
  }
  function UM(i, t, e) {
    let n = xs(i, t),
      s = Fn[e.n],
      r = n.x - t.x,
      o = n.z - t.z,
      l = ne(r, o);
    if (l > 2.9 || (n.act && (n.act.n === "fall" || n.act.n === "stumble"))) return;
    let a = tt((3 - l) / 1.4, 0.35, 1),
      c = e.n === "step",
      u = c ? -e.fx : e.sx,
      h = c ? -e.fz : e.sz,
      d = tt(-(n.vx * u + n.vz * h) / 3.2);
    e.n === "hesi" && (d = tt((ne(n.vx, n.vz) - 1) / 3.5) * 0.8);
    let p =
      ((s.shake * (0.4 + 1.05 * d) * e.fresh * (1 + t.rhythm * 0.1) * a * t.st.handle) / n.st.handle) *
      (n.act && n.act.n === "steal" ? 1.5 : 1);
    if (((n.bal -= p), (n.lag = Math.max(n.lag, 0.1 + p * 0.55)), jt(i, "shake", { p: t.i, hit: p }), n.bal <= 0)) {
      let m = d > 0.85 && t.rhythm >= 2 && i.t - (i.ank ?? -99) > 6;
      m && (i.ank = i.t);
     
      ((n.bal = 0.75),
        (n.act = null),
        hi(n, {
          cat: "down",
          n: m ? "fall" : "stumble",
          T: m ? 1.5 : 0.8,
          dir: Math.sign(u * Math.cos(n.yaw) - h * Math.sin(n.yaw)) || 1,
        }),
        m && t.stats.ankles++,
        jt(i, m ? "ankle" : "stumble", { p: t.i, d: n.i }));
    }
  }
  function PM(i, t, e, n, s) {
    return i.T[1 - t.tm].some((r) => CM(r, t, e, n, s));
  }
  function CM(i, t, e, n, s) {
    if ((i.act && i.act.cat === "down") || i.lag > 0.12) return !1;
    let r = i.x - t.x,
      o = i.z - t.z,
      l = r * e + o * n;
    return l > 0.1 && l < Math.min(s + 0.3, 1.9) && Math.abs(r * n - o * e) < 0.62;
  }
  function rp(i, t, e) {
    let n = i.lite ? LM[Tg(i, t, e)] : Tg(i, t, e),
      s = e.want,
      r = kn(t);
    if (!s || s === n) return n;
    let o = (e.mx * -t.x + e.mz * -t.z) / (r || 1);
    return Pn[s]
      ? n
      : la.includes(s)
        ? r < 5.2 && r > 0.7 && (o > 0.1 || s === "reverse" || s === "upunder")
          ? s
          : n
        : s === "floater"
          ? r < 5.6 && r > 1.8 && o > 0.1
            ? s
            : n
          : Il[s] || s === "hook"
            ? r < 6.2
              ? s
              : n
            : r > 2.2 && Ve[s]
              ? s
              : n;
  }
  var ou = ["cross", "legs", "behind", "spin", "step", "djump", "slide"],
    LM = {
      jumper: "jumper",
      pullup: "jumper",
      spinj: "jumper",
      hopj: "jumper",
      stepj: "stepj",
      fade: "fade",
      postfade: "fade",
      shake: "fade",
      hook: "layup",
      layup: "layup",
      floater: "layup",
      reverse: "layup",
      cradle: "layup",
      scoop: "layup",
      spinlay: "layup",
      hopstep: "layup",
      upunder: "layup",
      dclutch: "layup",
      euro: "euro",
      dunk: "dunk",
    },
    $M = ["step", "sidestep", "stepcross", "snatch"];
  function Tg(i, t, e) {
    let n = t.rt > 0.72 ? t.hist[0] : null,
      s = DM(i, t, e),
      r = kn(t);
    return t.fake > 0 && r < 4.4 && s !== "dunk"
      ? "upunder"
      : n === "spin" && la.concat("floater").includes(s)
        ? "spinlay"
        : (n === "behind" || n === "mbehind") && ["layup", "floater"].includes(s)
          ? "cradle"
          : (n === "hesi" || n === "hesiesc") && ["layup", "floater"].includes(s) && r < 3.8
            ? "scoop"
            : s === "fade" && r < 4.2
              ? "postfade"
              : s === "jumper"
                ? n === "spin"
                  ? "spinj"
                  : $M.includes(n)
                    ? "stepj"
                    : (t.vx * -t.x + t.vz * -t.z) / (r || 1) > 3.1 && r > 3
                      ? "pullup"
                      : s
                : s;
  }
  function DM(i, t, e) {
    let n = kn(t),
      s = -t.x / (n || 1),
      r = -t.z / (n || 1),
      o = ne(e.mx, e.mz) > 0.3,
      l = e.mx * s + e.mz * r,
      a = Math.abs(e.mx * r - e.mz * s),
      c = t.vx * s + t.vz * r;
    if (o && l < -0.35 && n < 9.6) return "fade";
    if (n < 4.7 && o && l > 0.1) {
      if (t.z < 0.75 && Math.abs(t.x) > 0.9 && n < 3.6) return "reverse";
      if (e.sprint && c > 3 && n > 0.9 && !(a > 0.62) && (t.rhythm >= 2 || !PM(i, t, s, r, n))) return "dunk";
      if (a > 0.5 && c > 1.6 && n > 1.7) return "euro";
      if (c > 1.4 && n > 2.5) return "floater";
      if (n < 3.4) return a > 0.75 && n > 1.4 ? "hook" : "layup";
    }
    return o && a > 0.75 && n < 4.4 ? "hook" : n < 1.7 ? "layup" : "jumper";
  }
  function Sl(i, t, e, n) {
    if (i.needClear) {
      jt(i, "needClear", { p: t.i });
      return;
    }
    let s = n || rp(i, t, e),
      r = i.force || (Pn[e.want] && e.want !== "oop" ? e.want : null),
      o = xs(i, t),
      l = kn(t),
      a = [Math.cos(t.yaw), -Math.sin(t.yaw)],
      c = i.solo ? -t.hand : Math.sign((o.x - t.x) * a[0] + (o.z - t.z) * a[1]) || 1,
      u = su(t.x, t.z) ? 2 : 1;
    if (s === "dunk" || s === "oop") {
      let p = t.rhythm,
        m = (i.alt = (i.alt || 0) + 1),
        x =
          s === "oop"
            ? "oop"
            : r ||
              (i.lite
                ? p >= 2
                  ? "windmill"
                  : m % 2
                    ? "one"
                    : "two"
                : p >= 3
                  ? ["spin360", "between"][m % 2]
                  : p === 2
                    ? ["windmill", "revd"][m % 2]
                    : p === 1
                      ? ["tomahawk", "cradled", "clutchd"][m % 3]
                      : t.hand > 0
                        ? "lefty"
                        : m % 2
                          ? "one"
                          : "two"),
        g = Math.min(l, 5),
        f = s === "oop" ? 0.5 + g * 0.03 : 0.34,
        y = f + (s === "oop" ? 0.46 : 0.36) + 0.016 * g + (AM[x] || 0),
        v = hi(t, {
          cat: "dunk",
          kind: x,
          n: "dunk",
          tj: f,
          tc: y,
          hang: x === "spin360" || x === "between" ? 0.1 : ["two", "clutchd", "revd", "oop", "tomahawk"].includes(x) ? 0.26 : 0.16,
          pts: u,
          h0: t.hand,
        }),
        b = t.x / l,
        _ = t.z / l;
      (_ < 0.42 && ((_ = 0.42), (b = Math.sign(b || 1) * 0.907)),
        (v.px = b * 0.5),
        (v.pz = _ * 0.5),
        jt(i, "dunkStart", { p: t.i, kind: x, ko: Pn[x] }));
      return;
    }
    let h = Ve[s],
      d = hi(t, {
        cat: "shot",
        n: "shot",
        kind: s,
        rel: h.rel,
        s: s === "hook" ? -1 : s === "spinlay" ? -t.hand : -c,
        h0: t.hand,
        pts: u,
        held: !0,
        x0: t.x,
        z0: t.z,
        th: t.st.three,
      });
    if (s === "hopj") {
      let p = ne(e.mx, e.mz),
        m = ne(t.vx, t.vz);
      ((d.hx = p > 0.3 ? (e.mx / p) * 2.9 : m > 0.3 ? (t.vx / m) * 2.6 : 0),
        (d.hz = p > 0.3 ? (e.mz / p) * 2.9 : m > 0.3 ? (t.vz / m) * 2.6 : 0));
    }
    if (la.includes(s)) {
      let p = t.x / (l || 1),
        m = t.z / (l || 1),
        x = Math.sign(t.x) || -c,
        g = p * 0.72 + x * 0.22,
        f = Math.max(0.42, m * 0.72);
      (s === "scoop" && ((g = p * 1.22 + x * 0.16), (f = Math.max(0.6, m * 1.22))),
        s === "reverse" && ((g = -x * 0.72), (f = 0.42)),
        (d.px = g),
        (d.pz = f),
        (d.sx = m * d.s),
        (d.sz = -p * d.s));
    }
    jt(i, "shotStart", { p: t.i, kind: s, ko: h.ko });
  }
  // 초록 칸의 반쪽 너비. 멀수록 좁다
  // three = 3점 전문 선수. 멀리서 쏠 때만 넓어진다
  function greenHalf(r, shot = 1, three = 0) {
    return (0.022 + 0.007 * shot) * j(1, 0.62, V(5, 9, r)) * (1 + 1.3 * three * V(4.4, 6.2, r));
  }
  function op(i, t) {
    let e = 0;
    for (let n of i.T[1 - t.tm]) e = Math.max(e, zM(n, t));
    return e;
  }
  function zM(i, t) {
    if (i.act && i.act.cat === "down") return 0;
    let e = i.x - t.x,
      n = i.z - t.z,
      s = ne(e, n),
      r = kn(t) || 1,
      o = tt(0.6 + (-(e * t.x + n * t.z) / r / (s || 1)) * 0.6, 0.3, 1);
    return tt((2.1 - s) / 1.25) * o * (i.y > 0.12 ? 1 : j(0.6, 0.86, i.hu || 0));
  }
  function kM(i, t, e, n, s, r, o) {
    let l = i.ball,
      a = Math.max(l.y, lt.rimY) + r,
      c = Math.sqrt(2 * Rr * (a - l.y)),
      u = c / Rr + Math.sqrt((2 * (a - lt.rimY)) / Rr),
      h = ne(l.x, l.z) || 1,
      d = -l.x / u,
      p = -l.z / u;
    if (o) {
      let y = -(lt.boardZ + lt.ballR),
        v = u / (1 + y / (Ug * (l.z + y)));
      ((p = -(l.z + y) / v), (d = -l.x / (v + 0.95 * (u - v))));
    }
    let m = 1 + n / h,
      x = s / h,
      g = d * m - p * x,
      f = p * m + d * x;
    (Object.assign(l, { state: "air", owner: -1, last: t.i, ago: 0, vy: c * (1 + (n / h) * 0.35), vx: g, vz: f, key: null, spin: -9 }),
      (l.shot = {
        id: (e.id = i.sid++),
        by: t.i,
        pts: e.pts,
        kind: e.kind,
        t: 0,
        T: u,
        done: !1,
        touched: !1,
        d: kn(t),
        bank: !1,
        rims: 0,
      }));
  }
  var ep = (i) => i.ball;
  // 멀리서 쏠수록 슛을 조금 더 오래 모은다. 3점 선 근처가 1, 골대 앞은 0.86, 아주 멀면 1.12
  function charge(n) {
    if (n.cat !== "shot" || !Ve[n.kind] || !Ve[n.kind].meter || n.x0 === void 0) return 1;
    return j(0.86, 1.12, tt((ne(n.x0, n.z0) - 2.2) / 7.2));
  }
  function Eg(i, t, e, n) {
    let s = Ve[e.kind],
      r = kn(t),
      o = op(i, t),
      l = !s.meter,
      far = V(5.6, 7, r),
      T3 = s.meter ? t.st.three * V(4.4, 6.2, r) : 0,
      a = s.meter && Math.abs(n) < greenHalf(r, t.st.shot, t.st.three) && o < j(0.75, 0.6, far) + 0.15 * T3,
      n0 = n;
    ((e.done = !0), (e.rel0 = e.t), t.stats.tried++);
    let c = (s.sig + s.per * Math.max(0, r - 1.5)) / t.st.shot + s.con * o * (1.1 - 0.1 * t.st.shot);
    a && (c *= 0.13 + o * j(0.5, 0.8, far) + 0.14 * far);
    // 전문 선수는 타이밍이 조금 어긋나도 덜 빗나간다
    ((c *= 1 - 0.5 * T3), (n *= 1 - 0.72 * T3));
    let u = i.rng,
      h = ne(t.vx, t.vz) * 0.006,
      d = Math.abs(Math.atan2(ep(i).x, ep(i).z)),
      p = s.meter && n > 0.035 && (n < 0.2 || (r < 6.2 && d > 0.35 && d < 1.15)),
      m = la.includes(e.kind) && e.kind !== "reverse",
      // 조금 세게 던진 슛은 백보드를 맞고 들어갈 수 있다. 비스듬한 45도 근처가 가장 잘 들어가고, 멀수록 어렵다
      x = ep(i).z > 0.1 && (m ? d > 0.2 && d < 1.25 : p && r > 1.2 && r < 10 && d < 1.2),
      bk = x && !m ? 1 + 0.75 * V(0.25, 0.7, Math.abs(d - 0.75)) + 0.09 * Math.max(0, r - 3.5) + 0.7 * V(5.2, 7, r) : 1,
      g = u.g() * c * bk + (a ? 0 : x && !m ? (n - 0.08) * 1.15 : (n < 0 ? n * 0.8 : n + Math.max(0, n - 0.13) * 2.4) * (1.25 + 0.16 * r)),
      f = u.g() * (c * 0.8 * bk + h + (s.meter && !x ? Math.max(0, n - 0.08) * 2.4 : 0));
    (kM(i, t, e, g, f, l ? (e.kind === "floater" ? 0.95 : e.kind === "hook" ? 0.75 : m ? 0.55 : 0.42) : 0.55 + 0.155 * r, x),
      (i.ball.shot.green = a),
      jt(i, "release", { p: t.i, id: e.id, kind: e.kind, auto: e.auto !== void 0, err: n0, green: a, contest: o, d: r, meter: !!s.meter }));
  }
  var Rl = { mx: 0, mz: 0, sprint: !1, shoot: !1, steal: !1, move: null, oop: !1, pump: !1, burst: !1, pass: !1, hands: !1, want: null },
    Nn = () => ({ ...Rl });
  function we(i, t, e, n) {
    let s = t - i.vx,
      r = e - i.vz,
      o = ne(s, r),
      l = n * Jt;
    o <= l ? ((i.vx = t), (i.vz = e)) : ((i.vx += (s / o) * l), (i.vz += (r / o) * l));
  }
  function ps(i, t, e) {
    let n = Mi(t - i.yaw);
    i.yaw = Mi(i.yaw + tt(n, -e * Jt, e * Jt) * tt(Math.abs(n) * 6, 0.15, 1));
  }
  function ip(i, t, e, n, s) {
    let r = 1 / Math.max(Jt, n),
      o = (t - i.x) * r,
      l = (e - i.z) * r,
      a = ne(o, l);
    (a > s && ((o *= s / a), (l *= s / a)), we(i, o, l, 60));
  }
  function np(i, t, e) {
    let n = t.act,
      s = i.ball,
      r = s.state === "held" && s.owner === t.i;
    n.t += n.cat === "shot" && !n.done ? Jt / charge(n) : Jt;
    let o = n.t;
    if (n.cat === "move") {
      let l = Fn[n.n],
        a = o / n.T,
        c = ms(n),
        u = c.u;
      if (!r) {
        ((t.act = null), (t.spin = 0));
        return;
      }
      if ((n.si !== c.i && ((n.si = c.i), (n.b = n.sw = !1)), eu[n.n] && !i.lite && t.buf && eu[t.buf] === eu[n.n] && u < 0.62 && !n.tw)) {
        let h = eu[n.n];
        ((t.buf = null),
          Object.assign(n, { n: h, tw: 1, T: Fn[h].T, t: (u * Fn[h].T) / 2, sx: -n.sx, sz: -n.sz }),
          jt(i, "move", { p: t.i, n: h, ko: Fn[h].ko, rhythm: t.rhythm }));
        return;
      }
      if (Ag[n.n]) {
        let h = n.n === "snatch" ? 0.66 : 0.26;
        if (a < h) {
          let d = n.n === "snatch" ? 0.3 : 1.2;
          we(t, n.fx * d, n.fz * d, 45);
        } else if (a < (n.n === "snatch" ? 0.95 : 0.85)) {
          let d = n.n === "step" ? n.side * 3.4 : n.n === "sidestep" ? Math.sign(n.side || 1) * 5.4 : n.n === "stepcross" ? 4.2 : 0,
            p = -l.fwd;
          we(t, -n.fx * p + n.sx * d, -n.fz * p + n.sz * d, 60);
        } else we(t, 0, 0, 40);
      } else if (n.n === "jab") we(t, 0, 0, 34);
      else if (n.n === "stutter") {
        let h = a < 0.6 ? 1.5 : Math.max(0.3, n.push) * l.fwd;
        we(t, n.fx * h, n.fz * h, a < 0.6 ? 30 : 44);
      } else if (n.n === "hesiesc") {
        let h = a < 0.48 ? 1.5 : Math.max(0.3, n.push) * l.fwd;
        we(t, n.fx * h, n.fz * h, a < 0.48 ? 30 : 46);
      } else if (c.n === "legs" && u < 0.64) {
        let h = Math.max(0.8, n.v0 * 0.3);
        we(t, n.fx * h, n.fz * h, 46);
      } else if (n.n === "sizeup" || !c.last) {
        let h = Math.max(0.25, n.push) * (n.n === "sizeup" ? l.fwd : 2.2),
          d = Math.sin(u * je) * (iu[c.n] ? -c.h : c.h) * (n.n === "sizeup" ? 1.3 : 1.9);
        we(t, n.fx * h + n.fz * d, n.fz * h - n.fx * d, 34);
      } else if (n.n === "halfspin" && a < 0.5) {
        let h = Math.max(1.2, n.v0 * 0.5);
        we(t, n.fx * h - n.sx * 2.4, n.fz * h - n.sz * 2.4, 34);
      } else if (n.n === "hesi") {
        let h = a < 0.75 ? 1.2 : 1.2 + n.push * 3;
        we(t, n.fx * h, n.fz * h, 26);
      } else if (c.n === "cross" && u < 0.44) {
        // 공 쪽으로 한 발 속이고, 넓게 디딘 바깥발로 멈춘다
        let h = Math.max(0.6, n.v0 * (n.n[0] === "m" ? 0.85 : 0.6)),
          d = u < 0.28 ? 2 : 0;
        we(t, n.fx * h - n.sx * d, n.fz * h - n.sz * d, u < 0.28 ? 32 : 40);
      } else if (u < 0.36 && n.n !== "halfspin") {
        let h = Math.max(0.8, n.v0 * (n.n[0] === "m" ? 0.85 : 0.6));
        we(t, n.fx * h - n.sx * 1.4, n.fz * h - n.sz * 1.4, 34);
      } else {
        let h = n.push * l.fwd;
        we(t, n.fx * h + n.sx * n.burst, n.fz * h + n.sz * n.burst, c.n === "cross" ? j(24, 54, V(0.44, 0.62, u)) : 48);
      }
      (n.n === "spin" && (t.spin = n.h0 * 2 * je * tt(Te(RTURN, rimT(a))[0])),
        !n.hit && a > 0.45 && ((n.hit = !0), UM(i, t, n)),
        n.n === "halfspin" && (t.spin = n.h0 * 2.35 * Ig(a)),
        iu[c.n] && !n.sw && u >= 0.5 && ((n.sw = !0), (t.hand = -c.h)),
        n.n === "stutter" && a > 0.75 && !n.b2 && ((n.b2 = !0), (n.b = !1)),
        !n.b &&
          ["cross", "legs", "behind", "step", "inout", "shamgod", "stutter"].includes(c.n) &&
          u >
            (c.n === "step"
              ? 0.27
              : c.n === "stutter"
                ? 0.25
                : c.n === "inout"
                  ? 0.67
                  : c.n === "shamgod"
                    ? 0.31
                    : c.n === "behind"
                      ? 0.7
                      : 0.42) &&
          ((n.b = !0), jt(i, "bounce", { x: s.x, z: s.z, v: 1 })),
        a >= 1 &&
          ((t.act = null),
          (t.spin = 0),
          (t.dr = 0),
          (t.boost = (["hesi", "hesiesc", "stutter"].includes(n.n) ? 0.75 : 0.5) * (0.4 + 0.6 * n.fresh))));
      return;
    }
    if (n.cat === "shot") {
      let l = Ve[n.kind];
      if (!n.done && !r) {
        t.act = null;
        return;
      }
      if (l.meter) {
        !e.shoot &&
          n.held &&
          ((n.held = !1),
          o - (n.t0 || 0) < 0.22 && !i.manual ? ((n.auto = tt(i.rng.g() * 0.022 * j(1, 1.75, V(4.8, 9, kn(t))), -0.075, 0.075)), (n.up = l.rel)) : (n.up = o));
        let a = Il[n.kind],
          c = n.kind === "fade" || a ? 1.9 : n.kind === "stepj" ? 0.7 : n.kind === "spinj" ? 1 : 0;
        (n.kind === "spinj" && (t.spin = o < 0.44 ? n.h0 * 2 * je * tt(Te(nu, tt((o - 0.02) / 0.42))[0]) : 0),
          n.kind === "hopj" && !n.hop && o >= 0.13 && ((n.hop = !0), (t.vy = 1.25), jt(i, "jump", { p: t.i })),
          a &&
            (t.spin =
              n.h0 *
              (n.kind === "postfade"
                ? 2.55 * V(0, 0.28, o) * (1 - V(0.34, 0.62, o))
                : 2.35 * V(0, 0.26, o) * (1 - V(0.52, 0.82, o)) + 0.45 * V(0.3, 0.42, o) * (1 - V(0.44, 0.56, o)))),
          a && o < l.jump - 0.16
            ? we(t, (-t.x / kn(t)) * 0.9, (-t.z / kn(t)) * 0.9, 20)
            : n.kind === "spinj" && o < 0.34
              ? we(t, t.vx * 0.8, t.vz * 0.8, 14)
              : n.kind === "hopj" && o < 0.38
                ? we(t, n.hx, n.hz, 26)
                : (o > 0.16 || n.kind === "jumper") &&
                  we(t, (t.x / kn(t)) * c, (t.z / kn(t)) * c, n.kind === "fade" ? 22 : n.kind === "hopj" ? 34 : 16),
          !n.done &&
            ((n.up !== void 0 && o >= Math.max(l.jump + 0.07, n.up)) || o >= l.max) &&
            Eg(i, t, n, n.auto !== void 0 ? n.auto : (n.up !== void 0 ? n.up : o) - l.rel));
      } else if (n.px !== void 0) {
        (n.kind === "layup" &&
          !i.lite &&
          n.j &&
          !n.done &&
          t.sb > 0 &&
          o < n.rel - 0.1 &&
          ((t.sb = 0),
          (n.kind = "dclutch"),
          (n.s = -n.s),
          (n.rel = Ve.dclutch.rel),
          (t.vy += 1.1),
          (s.key = "new"),
          jt(i, "shotStart", { p: t.i, kind: "dclutch", ko: Ve.dclutch.ko })),
          n.kind === "spinlay" && (t.spin = o < 0.56 ? n.h0 * 2 * je * tt(Te(nu, tt((o - 0.02) / 0.52))[0]) : 0),
          n.kind === "hopstep" && !n.hop && o >= 0.15 && ((n.hop = !0), (t.vy = 1.3), jt(i, "jump", { p: t.i })));
        let a = 0,
          c = 0;
        if (n.kind === "hopstep") {
          let u = o > 0.14 && o < 0.42 ? 1 : 0;
          ((a = n.sx * u * 3.4), (c = n.sz * u * 3.4));
        }
        if ((n.kind === "spinlay" && o < 0.5 && ((a = n.sx * 2.6), (c = n.sz * 2.6)), n.kind === "euro")) {
          let u = o < 0.28 ? -1 : o < 0.62 ? 1 : 0;
          ((a = n.sx * u * 3.6), (c = n.sz * u * 3.6));
        }
        (n.kind === "upunder" && o < 0.44
          ? we(t, 0, 0, 24)
          : n.kind === "hopstep" && o > 0.44 && o < 0.62
            ? we(t, 0, 0, 30)
            : n.done
              ? we(t, t.vx * 0.9, t.vz * 0.9, 8)
              : ip(t, n.px, n.pz, n.rel - o + 0.05, n.kind === "euro" ? 5.4 : 6.2),
          (t.vx += a * Jt * 9),
          (t.vz += c * Jt * 9));
      } else n.kind === "hook" ? we(t, t.vx * 0.4, t.vz * 0.4, 14) : we(t, t.vx * 0.8, t.vz * 0.8, 8);
      (!n.j && o >= l.jump && ((n.j = !0), (t.vy = Ve[n.kind].vy * (0.92 + 0.08 * t.st.jump)), jt(i, "jump", { p: t.i })),
        !l.meter && !n.done && o >= n.rel && Eg(i, t, n, 0),
        n.j && t.y <= 0 && t.vy <= 0 && n.done && ((n.land = (n.land || 0) + Jt), n.land > 0.16 && (t.act = null)),
        n.kind === "hook" ? ps(t, Math.atan2(-t.x, -t.z) - je / 2, 14) : n.kind !== "reverse" && ps(t, tr(t), 14));
      return;
    }
    if (n.cat === "pump") {
      (we(t, 0, 0, 30), ps(t, tr(t), 10), (o > 0.62 || !r) && ((t.act = null), (t.dr = 0), (t.boost = 0.4)));
      return;
    }
    if (n.n === "ready") {
      (we(t, 0, 0, 30), ps(t, tr(t), 9), r || (t.act = null));
      return;
    }
    if (n.cat === "dunk") {
      if (!n.done && !r) {
        ((t.act = null), (t.spin = 0));
        return;
      }
      if (
        (i.timing &&
          !n.done &&
          n.hit === void 0 &&
          t.sb > 0 &&
          o > n.tj + 0.02 &&
          ((t.sb = 0), (n.hit = o - (n.tc - 0.03)), jt(i, "timing", { p: t.i, err: n.hit })),
        n.kind === "oop" &&
          !n.p0 &&
          o >= 0.16 &&
          ((n.t0 = o),
          (n.p0 = [s.x, s.y, s.z]),
          (n.tk = n.tc - 0.3),
          (n.tb = o + (n.tk - o) * 0.55),
          (n.p1 = [t.x * 0.1, 3.52, lt.boardZ + lt.ballR]),
          (n.p2 = [n.px * 1.5, 2.95, n.pz * 1.7]),
          jt(i, "oopThrow", { p: t.i })),
        n.p0 && !n.bd && o >= n.tb && ((n.bd = !0), jt(i, "board", { v: 1.2 })),
        o < n.tc)
      ) {
        if ((ip(t, n.px, n.pz, n.tc - o, 7.6), !n.j && o >= n.tj && ((n.j = !0), jt(i, "jump", { p: t.i, big: !0 })), n.j)) {
          let l = tt((o - n.tj) / (n.tc - n.tj));
          ((t.y = wg * (1 - (1 - l) * (1 - l))),
            (t.vy = 0),
            n.kind === "spin360" && (t.spin = 2 * je * V(0, 0.86, l)),
            n.kind === "revd" && (t.spin = je * V(0.04, 0.8, l)));
        }
      } else {
        if (!n.done) {
          n.done = !0;
          let l = Cg(t);
          if (
            (t.stats.tried++,
            t.stats.dunks++,
            n.kind === "revd" && (t.yaw = Mi(t.yaw + je)),
            (t.spin = 0),
            i.timing && (n.hit === void 0 || Math.abs(n.hit) > 0.15))
          ) {
            ((n.miss = !0),
              Object.assign(s, {
                state: "air",
                owner: -1,
                last: t.i,
                ago: 0,
                x: l[0] * 5,
                y: lt.rimY + 0.24,
                z: l[2] * 5,
                vx: t.x * 1.6 + i.rng() - 0.5,
                vy: 3.2,
                vz: 2.6 + i.rng(),
                key: null,
                shot: null,
              }),
              jt(i, "rim", { v: 4, x: 0, y: lt.rimY, z: 0 }),
              jt(i, "dunkMiss", { p: t.i, kind: n.kind }));
            return;
          }
          (Object.assign(s, {
            state: "air",
            owner: -1,
            last: t.i,
            ago: 0,
            x: 0,
            y: lt.rimY + 0.1,
            z: 0,
            vx: -l[0] * 2,
            vy: -5.5,
            vz: -l[2] * 2,
            key: null,
          }),
            (s.shot = {
              id: (n.id = i.sid++),
              by: t.i,
              pts: n.pts,
              kind: "dunk",
              dunk: n.kind,
              hit: n.hit,
              t: 0,
              T: 0,
              done: !1,
              touched: !0,
              d: 0,
              ko: Pn[n.kind],
              poster: n.poster,
            }),
            jt(i, "dunk", { p: t.i, kind: n.kind, ko: Pn[n.kind], poster: n.poster }));
        }
        (!n.miss && !n.drop && e.shoot && o > n.tc + 0.1 && o < n.tc + 2.6 && n.kind !== "revd"
          ? ((n.sg = o - n.tc),
            (n.hang = Math.max(n.hang, n.sg + Jt * 1.6)),
            Math.floor(n.sg / 0.85) > (n.sn || 0) && ((n.sn = Math.floor(n.sg / 0.85)), jt(i, "swing", { p: t.i })))
          : o >= n.tc + n.hang && (n.drop = !0),
          we(t, 0, 0, 40),
          o < n.tc + n.hang
            ? ((t.y = wg - 0.06 * V(0, 0.2, o - n.tc)), (t.vy = 0))
            : t.y <= 0 && ((n.land = (n.land || 0) + Jt), n.land > (Al[n.kind] || n.sg ? 0.34 : 0.22) && (t.act = null)));
      }
      (n.kind === "revd" && n.done) || ps(t, tr(t), 16);
      return;
    }
    if (n.n === "jump") {
      (!n.j && o >= (i.solo ? MM : 0.1) && ((n.j = !0), (t.vy = 3.9 * t.st.jump), jt(i, "jump", { p: t.i })),
        n.j &&
          t.y <= 0 &&
          t.vy <= 0 &&
          ((n.land = (n.land || 0) + Jt), we(t, t.vx * 0.8, t.vz * 0.8, 20), n.land > 0.16 && (t.act = null)));
      return;
    }
    if (n.n === "block") {
      (!n.j && o >= 0.07 && ((n.j = !0), (t.vy = 3.35 * t.st.jump), jt(i, "jump", { p: t.i })),
        n.j || we(t, e.mx * 2.5, e.mz * 2.5, 25),
        n.j && t.y <= 0 && t.vy <= 0 && ((n.land = (n.land || 0) + Jt), we(t, 0, 0, 30), n.land > 0.14 && (t.act = null)));
      return;
    }
    if (n.n === "slide") {
      let l = i.ball.state === "held" && i.players[i.ball.owner].tm !== t.tm ? i.players[i.ball.owner] : null,
        v = o < 0.24 ? 7.4 : 4.4;
      (we(t, n.fx * v, n.fz * v, 70), l && ps(t, Math.atan2(l.x - t.x, l.z - t.z), 12), (o >= n.T || r) && (t.act = null));
      return;
    }
    if (n.n === "steal") {
      (we(t, t.vx * 0.7, t.vz * 0.7, 10), !n.hit && o >= 0.13 && ((n.hit = !0), BM(i, t)), o > (n.ok ? 0.26 : 0.46) && (t.act = null));
      return;
    }
    if (n.n === "pass") {
      we(t, t.vx * 0.6, t.vz * 0.6, 14);
      let l = i.players[n.to];
      if (n.done) o > 0.34 && (t.act = null);
      else {
        if ((ps(t, Math.atan2(l.x - t.x, l.z - t.z), 16), !r)) {
          t.act = null;
          return;
        }
        o >= 0.16 && ((n.done = !0), FM(i, t, l));
      }
      return;
    }
    if (n.n === "catch") {
      (we(t, e.mx * 2, e.mz * 2, 22), o > 0.2 && ((t.act = null), (t.dr = 0)));
      return;
    }
    n.cat === "down" && (we(t, 0, 0, n.n === "fall" ? 9 : 14), o >= n.T && (t.act = null));
  }
  function FM(i, t, e) {
    let n = i.ball,
      s = ne(e.x - n.x, e.z - n.z),
      r = tt(s / 11.5, 0.22, 0.85),
      o = e.x + e.vx * r * 0.75,
      l = e.z + e.vz * r * 0.75;
    ((t.dr = 0),
      Object.assign(n, {
        state: "air",
        owner: -1,
        last: t.i,
        ago: 0,
        shot: null,
        key: null,
        net: 0,
        pass: e.i,
        vx: (o - n.x) / r,
        vz: (l - n.z) / r,
        vy: (1.22 - n.y) / r + (Rr * r) / 2,
        spin: -6,
      }),
      jt(i, "pass", { p: t.i, d: e.i }));
  }
  var NM = (i, t, e, n) => {
    let s = 9,
      r = e - t.x,
      o = n - t.z,
      l = ne(r, o) || 1;
    for (let a of i.T[1 - t.tm]) {
      let c = tt(((a.x - t.x) * r + (a.z - t.z) * o) / l, 0.4, l);
      s = Math.min(s, ne(a.x - t.x - (r / l) * c, a.z - t.z - (o / l) * c));
    }
    return s;
  };
  // 패스 길의 여유(m). 공이 날아가는 동안 수비가 손을 뻗어 닿을 수 있으면 0보다 작다
  function lane(i, t, e) {
    let b = i.ball,
      T = tt(ne(e.x - b.x, e.z - b.z) / 11.5, 0.22, 0.85),
      x = e.x + e.vx * T * 0.75,
      z = e.z + e.vz * T * 0.75,
      m = 9;
    for (let a of i.T[1 - t.tm]) {
      if (a.act && a.act.cat === "down") continue;
      for (let k = 1; k <= 10; k++) {
        let q = k / 10,
          s = q * T,
          px = b.x + (x - b.x) * q,
          pz = b.z + (z - b.z) * q;
        if (ne(px - x, pz - z) < 0.55 && ne(a.x - x, a.z - z) > 0.9) break;
        // 공을 보고 0.1초쯤 뒤에 움직이기 시작한다
        let v = Math.max(0, s + 0.02),
          d = ne(a.x + a.vx * s * 0.6 - px, a.z + a.vz * s * 0.6 - pz) - 0.56 - Math.min(9 * v * v, 5.5 * v);
        d < m && (m = d);
      }
    }
    return m;
  }
  function ap(i, t, e) {
    let n = xs(i, e);
    return Math.min(ne(n.x - e.x, n.z - e.z), 3.2) * 0.6 + Math.min(NM(i, t, e.x, e.z), 1.8);
  }
  function HM(i, t, e) {
    let n = null,
      s = -1e9,
      r = ne(e.mx, e.mz);
    for (let o of i.T[t.tm])
      if (o !== t && !(o.act && o.act.cat === "down")) {
        let l = o.x - t.x,
          a = o.z - t.z,
          c = ne(l, a) || 1,
          u = ap(i, t, o) + 1.4 * tt(lane(i, t, o), -1, 0.6) + (r > 0.3 ? (5 * (e.mx * l + e.mz * a)) / r / c : 0);
        u > s && ((s = u), (n = o));
      }
    return n;
  }
  function lp(i, t) {
    let e = i.ball,
      n = i.players[e.owner];
    if (e.state !== "held" || !n || n.tm === t.tm || n.y > 0.05 || (n.act && n.act.cat !== "move")) return 0;
    let s = ne(e.x - t.x, e.z - t.z),
      r = ne(n.x - t.x, n.z - t.z);
    // 스핀무브는 돌기 시작할 때와 빠져나올 때 공이 드러난다. 등으로 가린 가운데는 안전하다
    let sp = n.act && n.act.n === "spin" ? n.act.t / n.act.T : -1,
      bare = sp >= 0 && (sp < 0.3 || sp > 0.66) ? 1 : 0;
    if (s > 1.05 + 0.3 * bare || e.y > 1.25) return 0;
    let o = Math.max(tt((r - s + 0.1) / 0.5), 0.4 * bare),
      l = n.act ? Fn[n.act.n].risk * (n.act.fresh < 0.5 ? 1.7 : 1) : 0.42,
      a = e.y < 0.62 ? 1.15 : 0.75;
    return tt(((0.08 + 0.62 * o) * l * a * t.st.steal) / (0.5 + 0.5 * n.st.handle), 0, 0.85);
  }
  function BM(i, t) {
    let e = lp(i, t),
      n = i.ball,
      s = i.players[n.owner];
    if ((jt(i, "swipe", { p: t.i }), i.rng() >= e)) {
      t.lag = 0.22;
      return;
    }
    ((t.act.ok = !0), t.stats.steals++, (s.act = null), (s.spin = 0), (s.lag = 0.35));
    let r = t.x - n.x,
      o = t.z - n.z,
      l = ne(r, o) || 1,
      a = i.rng() * 1.6 - 0.8;
    (Object.assign(n, {
      state: "air",
      owner: -1,
      last: t.i,
      ago: 0,
      shot: null,
      key: null,
      vx: (r / l) * 2.4 + a + t.vx * 0.3,
      vz: (o / l) * 2.4 + a + t.vz * 0.3,
      vy: 1.6,
    }),
      jt(i, "steal", { p: t.i }));
  }
  // 슬라이드: 상대를 마주 본 채 옆으로 미끄러지듯 따라붙는다. 방향을 안 밀면 공 가진 사람이 가는 쪽으로 간다
  function slide(i, t, e, r) {
    t.buf = null;
    let x = e.mx,
      z = e.mz,
      l = ne(x, z);
    if (l < 0.3) {
      let g = kn(r) || 1;
      ((x = r.x + r.vx * 0.3 - (r.x / g) * 1.1 - t.x), (z = r.z + r.vz * 0.3 - (r.z / g) * 1.1 - t.z), (l = ne(x, z)));
    }
    if (l < 0.05) return;
    ((t.scd = 0.95), (t.sta = Math.max(0, t.sta - 0.09)), (t.lag *= 0.4));
    hi(t, { cat: "reach", n: "slide", T: 0.34, fx: x / l, fz: z / l });
    jt(i, "slide", { p: t.i });
  }
  function VM(i, t, e) {
    let n = i.ball,
      s = n.state === "held" && n.owner === t.i,
      r = n.state === "held" && i.players[n.owner].tm !== t.tm ? i.players[n.owner] : xs(i, t),
      o = t.act,
      l = e.shoot && !t.pShoot,
      a = e.steal && !t.pSteal ? ((t.stb = 0.18), !0) : (t.stb = Math.max(0, (t.stb || 0) - Jt)) > 0;
    ((t.pShoot = e.shoot),
      (t.pSteal = e.steal),
      (t.lag = Math.max(0, t.lag - Jt)),
      (t.boost = Math.max(0, t.boost - Jt)),
      (t.rt = Math.max(0, t.rt - Jt)),
      (t.fake = Math.max(0, (t.fake || 0) - Jt)),
      t.rt <= 0 && (t.rhythm = 0),
      (t.bal = Math.min(1, t.bal + Jt * 0.3)),
      e.pass ? (t.ps = 0.2) : (t.ps = Math.max(0, (t.ps || 0) - Jt)),
      e.move && (!i.lite || ou.includes(e.move)) ? ((t.buf = e.move), (t.bt = 0.22)) : (t.bt -= Jt) < 0 && (t.buf = null),
      l ? (t.sb = t.act && t.act.cat === "move" ? 0.46 : 0.16) : (t.sb -= Jt),
      e.oop ? (t.ob = 0.16) : (t.ob = (t.ob || 0) - Jt),
      e.pump ? (t.pb = 0.16) : (t.pb = (t.pb || 0) - Jt),
      (t.bst = Math.max(0, (t.bst || 0) - Jt)),
      (t.bcd = Math.max(0, (t.bcd || 0) - Jt)),
      e.burst &&
        t.bcd <= 0 &&
        t.sta > 0.12 &&
        ne(e.mx, e.mz) > 0.3 &&
        i.phase !== "check" &&
        !(t.act && t.act.n === "slide") &&
        ((t.bst = 0.6), (t.bcd = 1.25), (t.sta -= 0.16), jt(i, "burst", { p: t.i })),
      i.phase !== "live" && ((t.buf = null), i.phase !== "dead" && (t.sb = 0)));
    {
      // 손 들기: 상대가 공을 잡았을 때 누르고 있는 동안. 슛을 더 방해하지만 발이 느려진다
      let up = e.hands && !s && !o && n.state === "held" && i.players[n.owner].tm !== t.tm && i.phase === "live" ? 1 : 0;
      t.hu = tt((t.hu || 0) + (up ? 7 : -7) * Jt);
      t.scd = Math.max(0, (t.scd || 0) - Jt);
    }
    let c =
      !o ||
      (o.cat === "move" && (o.t / o.T > 0.74 || (o.n === "sizeup" && ms(o).u > 0.74))) ||
      (o.cat === "pump" && o.t > 0.34) ||
      o.n === "ready";
    if (
      (c && i.phase === "dead" && i.solo && !s && !o && t.y <= 0 && t.sb > 0 && ((t.sb = 0), hi(t, { cat: "jump", n: "jump" })),
      c && i.phase === "live")
    )
      if (s) {
        let x = () => {
          if (o && ((t.spin = 0), (t.act = null), o.cat === "move")) {
            let g = ms(o);
            t.hand = iu[g.n] ? -g.h : g.h;
          }
        };
        if (t.ps > 0 && i.T[t.tm].length > 1 && t.y <= 0) {
          t.ps = 0;
          let to = i.players[e.to],
            g = to && to !== t && to.tm === t.tm ? to : HM(i, t, e);
          g && (x(), hi(t, { cat: "pass", n: "pass", to: g.i }));
        } else if (t.ob > 0 && !i.lite && t.y <= 0 && kn(t) < 7 && kn(t) > 1.6 && !i.needClear) ((t.ob = 0), x(), Sl(i, t, e, "oop"));
        else if (o && o.n === "ready") t.sb > 0 && ((t.sb = 0), (t.act = null), Sl(i, t, Rl, "jumper"));
        else if (t.sb > 0)
          if (((t.sb = 0), i.needClear)) jt(i, "needClear", { p: t.i });
          else {
            let g = o && o.n === "spin" && o.cat === "move" ? [o.t / o.T, o.h0] : null;
            (x(), Sl(i, t, e));
            let f = t.act;
            if (f && (f.kind === "spinj" || f.kind === "spinlay") && t.rt > 0.72 && t.hist[0] === "spin") {
              let y = f.kind === "spinj" ? 0.42 : 0.52;
              ((f.t = f.t0 = 0.02 + y * (g ? g[0] : 0.96)), g && ((f.h0 = g[1]), (t.spin = f.h0 * 2 * je * tt(Te(nu, g[0])[0]))));
            }
          }
        else if (t.pb > 0 && !i.lite && !(o && o.cat === "pump")) {
          if (((t.pb = 0), x(), kn(t) < 5.4 && kn(t) > 1.7 && (t.vx * -t.x + t.vz * -t.z) / kn(t) > 2.4))
            return (Sl(i, t, e, "hopstep"), void np(i, t, e));
          if (ne(t.vx, t.vz) > 2.6 && kn(t) > 3.2 && !i.needClear) return (Sl(i, t, e, "hopj"), void np(i, t, e));
          ((t.fake = 1.25), hi(t, { cat: "pump", n: "pump" }), jt(i, "pump", { p: t.i }));
        } else if (t.buf && Fn[t.buf]) {
          let g = t.buf;
          ((t.buf = null), x(), IM(i, t, g, e));
        }
      } else
        !o && t.y <= 0 && i.solo
          ? t.sb > 0 && ((t.sb = 0), hi(t, { cat: "jump", n: "jump" }))
          : !o &&
            t.y <= 0 &&
            (t.ps > 0 &&
              n.state === "held" &&
              i.players[n.owner].tm === t.tm &&
              ((t.ps = 0), (i.call = { p: t.i, t: i.t }), jt(i, "call", { p: t.i })),
            t.sb > 0
              ? ((t.sb = 0), hi(t, { cat: "jump", n: n.state === "air" && !(n.shot && !n.shot.touched && n.shot.t < 0.42) ? "jump" : "block" }))
              : t.buf === "djump"
                ? ((t.buf = null), hi(t, { cat: "jump", n: "jump" }))
                : t.buf === "slide" && t.scd <= 0 && t.sta > 0.08
                  ? slide(i, t, e, r)
                  : a && ((t.stb = 0), hi(t, { cat: "reach", n: "steal" })));
    if ((t.act && np(i, t, e), !t.act)) {
      i.lock && (ip(t, i.lock[0], i.lock[1], 0.12, 3.2), ps(t, tr(t), 9));
      let x = i.lock ? 0 : ne(e.mx, e.mz),
        g = x > 1 ? 1 / x : 1,
        f = e.sprint && t.sta > 0.02 && x > 0.3;
      t.sta = tt(t.sta + (f ? -0.17 : 0.2) * Jt);
      let y = t.bst > 0 && x > 0.3,
        v = (y ? (s ? 8.8 : 9.4) : s ? (f ? 6.7 : 3.9) : f ? 7.5 : 4.6) * t.st.spd;
      (t.boost > 0 && !y && (v *= 1.18),
        t.lag > 0 && (v *= 0.38),
        t.hu > 0 && (v *= 1 - 0.3 * t.hu),
        i.phase === "check" && (v *= 0),
        (i.phase === "dead" || i.phase === "over") && (v *= 0.45),
        i.lock || we(t, e.mx * g * v, e.mz * g * v, x > 0.1 ? (y ? 42 : 21) : ne(t.vx, t.vz) > 4.4 ? 15 : 21));
      let b = ne(t.vx, t.vz),
        _ = Math.atan2(t.vx, t.vz),
        w = tr(t);
      if (s) ps(t, b > 3.4 && x > 0.1 && Math.abs(Mi(_ - w)) < 2.2 ? _ : w, 10);
      else if (n.state === "held" && n.owner === r.i) {
        let R = Math.atan2(r.x - t.x, r.z - t.z),
          I = ne(r.x - t.x, r.z - t.z) > 3 && b > 4.5;
        ps(t, I ? _ : R, 11);
      } else (b > 3.5 || ne(n.x - t.x, n.z - t.z) > 0.75) && ps(t, b > 3.5 ? _ : Math.atan2(n.x - t.x, n.z - t.z), 11);
      if (s) {
        let R = 1 / j(0.6, 0.46, tt(b / 6)),
          I = t.dr;
        ((t.dr += Jt * R), I < 0.5 && t.dr >= 0.5 && jt(i, "bounce", { x: n.x, z: n.z, v: 0.8 + b * 0.05 }), (t.dr %= 1));
      }
    }
    ((t.act && t.act.cat === "dunk" && t.act.t < t.act.tc + t.act.hang) ||
      ((t.y > 0 || t.vy > 0) &&
        ((t.vy -= Rr * (t.act && t.act.cat === "dunk" ? 1.35 : 1) * Jt),
        (t.y += t.vy * Jt),
        t.y <= 0 && ((t.y = 0), (t.vy = 0), jt(i, "land", { p: t.i })))),
      (t.x += t.vx * Jt),
      (t.z += t.vz * Jt));
    let u = lt.halfW - 0.35,
      h = (x) => 1.2 + Math.max(0, x) * 13;
    (t.y <= 0 && ((t.vx = tt(t.vx, -h(t.x + u), h(u - t.x))), (t.vz = tt(t.vz, -h(t.z - lt.zMin - 0.35), h(lt.zMax - 0.35 - t.z)))),
      Math.abs(t.x) > u && ((t.x = tt(t.x, -u, u)), (t.vx = 0)),
      (t.z < lt.zMin + 0.35 || t.z > lt.zMax - 0.35) && ((t.z = tt(t.z, lt.zMin + 0.35, lt.zMax - 0.35)), (t.vz = 0)));
    let d = t.x,
      p = t.z - lt.poleZ,
      m = ne(d, p);
    if (m < 0.55 && m > 1e-4) {
      ((t.x = (d / m) * 0.55), (t.z = lt.poleZ + (p / m) * 0.55));
      let x = lt.zMin + 0.35;
      t.z < x && ((t.z = x), (t.x = (d < 0 ? -1 : 1) * Math.max(Math.abs(t.x), Math.sqrt(0.3025 - (x - lt.poleZ) ** 2))));
    }
  }
  function OM(i) {
    let t = i.players;
    for (let e = 0; e < t.length; e++) for (let n = e + 1; n < t.length; n++) XM(i, t[e], t[n]);
  }
  function XM(i, t, e) {
    let n = e.x - t.x,
      s = e.z - t.z,
      r = ne(n, s);
    if (Math.abs(t.y - e.y) > 1) return;
    let o = [t, e].some((p) => p.act && p.act.cat === "down"),
      l = t.y > 0.3 || e.y > 0.3,
      a = o ? 0.46 : l ? 0.52 : 0.7;
    if (r >= a) return;
    (r < 1e-4 && ((n = 1), (s = 0), (r = 1)), (n /= r), (s /= r));
    let c = a - r,
      u = i.ball.state !== "held" ? -1 : i.ball.owner === t.i ? 0 : i.ball.owner === e.i ? 1 : -1,
      h = u === 0 ? 0.72 : u === 1 ? 0.28 : 0.5;
    ((t.x -= n * c * h), (t.z -= s * c * h), (e.x += n * c * (1 - h)), (e.z += s * c * (1 - h)));
    let d = (t.vx - e.vx) * n + (t.vz - e.vz) * s;
    if (d > 0) {
      if (
        ((t.vx -= n * d * h), (t.vz -= s * d * h), (e.vx += n * d * (1 - h)), (e.vz += s * d * (1 - h)), u >= 0 && d > 2.2 && t.tm !== e.tm)
      ) {
        let p = u ? e : t,
          m = u ? t : e,
          x = u === 0 ? 1 : -1;
        (n * Math.sin(m.yaw) + s * Math.cos(m.yaw)) * x < -0.6 &&
          m.lag <= 0 &&
          !(m.act && m.act.cat === "down") &&
          (p.lag = Math.max(p.lag, 0.3));
      }
      d > 3 && i.t - (i.bump || 0) > 0.4 && ((i.bump = i.t), jt(i, "bump", { v: d }));
    }
  }
  function JM(i, t) {
    let e = t.x - i.x,
      n = t.z - i.z,
      s = ne(e, n),
      r = Math.min(s, 0.52),
      o = i.x + (e / (s || 1)) * r,
      l = i.z + (n / (s || 1)) * r,
      a = tt(t.y, i.y + 1.5, i.y + 2.34);
    return ne(t.x - o, t.y - a, t.z - l);
  }
  function GM(i) {
    let t = i.ball;
    for (let e of i.players) {
      if (e.y < 0.1 || !e.act || e.act.n !== "block" || e.act.used) continue;
      let n = t.state === "held" ? i.players[t.owner] : t.shot ? i.players[t.shot.by] : null;
      if (!n || n.tm === e.tm) continue;
      let s = n.act,
        r = !1,
        o = !1;
      if (
        (t.state === "air" &&
        t.shot &&
        t.shot.by === n.i &&
        t.shot.kind !== "dunk" &&
        !t.shot.touched &&
        t.shot.t < 0.42 &&
        !(t.vy < 0 && t.y > lt.rimY - 0.1)
          ? (r = !0)
          : t.state === "held" &&
            t.owner === n.i &&
            s &&
            n.y > 0.08 &&
            (s.cat === "shot" && s.t > s.rel - 0.16 && (r = !0), s.cat === "dunk" && s.t > s.tc - 0.24 && s.t < s.tc && (r = o = !0)),
        !r || JM(e, t) > (o ? 0.3 : 0.27))
      )
        continue;
      if (((e.act.used = !0), o && i.rng() > 0.58 - 0.1 * n.rhythm)) {
        ((s.poster = !0), (e.act = null), hi(e, { cat: "down", n: "fall", T: 1.5, dir: 1 }), jt(i, "poster", { p: n.i }));
        continue;
      }
      let l = t.x - e.x,
        a = t.z - e.z,
        c = ne(l, a) || 1,
        u = i.rng;
      (s &&
        t.state === "held" &&
        (n.stats.tried++,
        s.cat === "dunk" ? ((n.act = null), (n.spin = 0), hi(n, { cat: "down", n: "stumble", T: 0.7, dir: 1 })) : (s.done = !0)),
        Object.assign(t, {
          state: "air",
          owner: -1,
          last: e.i,
          ago: 0,
          shot: null,
          key: null,
          vx: (l / c) * (3 + u() * 2.5) + (u() - 0.5) * 3,
          vz: Math.abs(a / c) * 2 + 1.5 + u() * 2.5,
          vy: 0.4 + u() * 1.6,
        }),
        e.stats.blocks++,
        jt(i, "block", { p: e.i }));
    }
  }
  function Sg(i, t) {
    let e = i.ball;
    e.vy -= Rr * t;
    let n = e.y;
    ((e.x += e.vx * t), (e.y += e.vy * t), (e.z += e.vz * t));
    let s = lt.ballR;
    if (
      (n >= lt.rimY &&
        e.y < lt.rimY &&
        ne(e.x, e.z) < lt.rimR &&
        e.vy < 0 &&
        ((e.net = 0.5),
        jt(i, "net", { v: -e.vy, touched: e.shot ? e.shot.touched : !0 }),
        e.shot && !e.shot.done && i.phase === "live" && ((e.shot.done = !0), jM(i, e.shot))),
      e.net > 0 && ((e.net -= t), e.y > 2.55 && e.y < lt.rimY))
    ) {
      let x = Math.exp(-14 * t);
      ((e.vx *= x), (e.vz *= x), e.vy < -3.2 && (e.vy += 40 * t));
    }
    let r = ne(e.x, e.z),
      o = r > 1e-5 ? e.x / r : 1,
      l = r > 1e-5 ? e.z / r : 0,
      a = e.x - o * lt.rimR,
      c = e.z - l * lt.rimR,
      u = e.y - lt.rimY,
      h = ne(a, u, c),
      d = s + lt.tube;
    if (h < d && h > 1e-6) {
      let x = a / h,
        g = u / h,
        f = c / h,
        y = e.vx * x + e.vy * g + e.vz * f;
      ((e.x += x * (d - h)),
        (e.y += g * (d - h)),
        (e.z += f * (d - h)),
        y < 0 &&
          ((e.vx = (e.vx - 1.52 * y * x) * 0.97),
          (e.vy = (e.vy - 1.52 * y * g) * 0.97),
          (e.vz = (e.vz - 1.52 * y * f) * 0.97),
          e.shot && y < -0.25 && e.shot.rims++,
          Rg(i, "rim", -y)));
    }
    if (e.y > lt.boardY0 - s && e.y < lt.boardY1 + s && Math.abs(e.x) < lt.boardW + s * 0.6) {
      let x = lt.boardZ,
        g = lt.boardZ - 0.05;
      if (e.z < x + s && e.z > g && e.vz < 0) {
        e.z = x + s;
        let f = -e.vz;
        ((e.vz *= -Ug), (e.vx *= 0.95), e.shot && e.shot.rims === 0 && (e.shot.bank = !0), Rg(i, "board", f));
      } else e.z > g - s && e.z <= g && e.vz > 0 && ((e.z = g - s), (e.vz *= -0.6));
    }
    if (e.y < s) {
      if (((e.y = s), e.vy < 0)) {
        let x = -e.vy;
        ((e.fl = 1), (e.vy = x > 0.5 ? x * 0.74 : 0), (e.vx *= 0.93), (e.vz *= 0.93), x > 0.7 && jt(i, "bounce", { x: e.x, z: e.z, v: x / 5 }));
      }
      e.shot &&
        ((e.shot.touched = !0),
        !e.shot.done && !e.shot.dead && ((e.shot.dead = !0), jt(i, "miss", { p: e.shot.by, kind: e.shot.kind, id: e.shot.id })));
    }
    let p = lt.halfW - s;
    (Math.abs(e.x) > p && ((e.x = Math.sign(e.x) * p), (e.vx *= -0.55), jt(i, "fence", { x: e.x, y: e.y, z: e.z, v: Math.abs(e.vx) })),
      e.z < lt.zMin + s && ((e.z = lt.zMin + s), (e.vz = Math.abs(e.vz) * 0.55), jt(i, "fence", { x: e.x, y: e.y, z: e.z, v: e.vz })),
      e.z > lt.zMax - s && ((e.z = lt.zMax - s), (e.vz = -Math.abs(e.vz) * 0.55), jt(i, "fence", { x: e.x, y: e.y, z: e.z, v: -e.vz })));
    let m = ne(e.x, e.z - lt.poleZ);
    if (m < 0.22 && e.y < 3) {
      let x = e.x / m,
        g = (e.z - lt.poleZ) / m,
        f = e.vx * x + e.vz * g;
      ((e.x = x * 0.22), (e.z = lt.poleZ + g * 0.22), f < 0 && ((e.vx -= 1.6 * f * x), (e.vz -= 1.6 * f * g)));
    }
  }
  function Rg(i, t, e) {
    (i.ball.shot && (i.ball.shot.touched = !0), e > 0.25 && jt(i, t, { v: e, x: i.ball.x, y: i.ball.y, z: i.ball.z }));
  }
  function jM(i, t) {
    let e = i.players[t.by];
    if ((e.stats.made++, i.free)) {
      jt(i, "score", {
        p: t.by,
        id: t.id,
        pts: t.pts,
        kind: t.kind,
        dunk: t.dunk,
        hit: t.hit,
        green: !!t.green,
        ko: t.ko || (Ve[t.kind] || {}).ko,
        swish: !t.touched,
        bank: !!t.bank,
        rims: t.rims || 0,
        d: t.d,
      });
      return;
    }
    (i.practice || (i.score[e.tm] += t.pts),
      (i.phase = "dead"),
      (i.pt = 0),
      (i.deadT = t.kind === "dunk" ? 2.5 : 1.9),
      (i.next = i.practice ? i.off : i.keep ? stay(i, e) : Lg(i, e)),
      i.score[e.tm] >= i.win && ((i.winner = e.tm), (i.deadT = 2.8)),
      jt(i, "score", {
        p: t.by,
        pts: t.pts,
        kind: t.kind,
        ko: t.ko || (Ve[t.kind] || {}).ko,
        swish: !t.touched,
        bank: !!t.bank,
        rims: t.rims || 0,
        poster: t.poster,
        d: t.d,
      }));
  }
  // 위너스 룰에서 다시 공을 잡을 사람: 넣은 사람이 사람이면 그대로, 아니면 같은 팀의 사람
  function stay(i, t) {
    if (!i.hum || i.hum.has(t.i)) return t.i;
    let e = i.T[t.tm].find((n) => i.hum.has(n.i));
    return (e || t).i;
  }
  var Lg = (i, t) => {
    let e = i.T[1 - t.tm];
    return ((i.turnN = (i.turnN || 0) + 1), e[i.turnN % e.length].i);
  };
  // 덩크나 레이업으로 떠 있는 선수의 몸을 공이 뚫고 지나가지 않게 옆으로 비켜 떨어뜨린다
  function bodyPush(i) {
    let t = i.ball;
    if (t.state !== "air" || t.pass >= 0) return;
    for (let a of i.players) {
      if (!a.act || !(a.act.cat === "dunk" ? a.act.done : a.act.cat === "shot" && a.act.done && a.y > 0 && t.ago > 0.4)) continue;
      let x = t.x - a.x,
        z = t.z - a.z,
        c = ne(x, z),
        r = 0.36;
      if (c >= r || t.y > a.y + 1.95 || t.y < a.y) continue;
      if (c < 0.02) ((x = -a.x), (z = -a.z), (c = ne(x, z) || 1));
      ((x /= c), (z /= c));
      let v = t.vx * x + t.vz * z;
      ((t.x = j(t.x, a.x + x * r, 0.35)), (t.z = j(t.z, a.z + z * r, 0.35)), v < 1 && ((t.vx += (1 - v) * x), (t.vz += (1 - v) * z)));
    }
  }
  function KM(i) {
    let t = i.ball;
    if (
      t.state !== "air" ||
      i.mode === "three" ||
      i.mode === "dunk" ||
      i.phase !== "live" ||
      (t.shot && !t.shot.touched && t.y > 2.75) ||
      (t.shot && !t.shot.touched && t.shot.t < 0.5) ||
      (t.net > 0 && t.y > 2.4)
    )
      return;
    let e = null,
      n = 9;
    for (let a of i.players) {
      if ((a.act && (a.act.cat === "down" || a.act.cat === "dunk" || (a.act.cat === "shot" && a.y > 0))) || (t.last === a.i && t.ago < 0.3))
        continue;
      let c = ne(t.x - a.x, t.z - a.z),
        u = t.pass >= 0 && i.players[t.last],
        h = u ? (a.i === t.pass ? 0.95 : a.tm === u.tm ? 0.5 : 0.46) : a.y > 0.1 ? 0.8 : 0.66;
      c < h && t.y < a.y + 2.32 && t.y > a.y - 0.2 && c < n && ((n = c), (e = a));
    }
    if (!e) return;
    let s = e,
      r = i.players[i.off].tm !== s.tm,
      o = !!t.shot,
      l = t.pass >= 0 && r;
    if (
      ((t.pass = -1),
      r || (i.off = s.i),
      o && s.stats.reb++,
      Object.assign(t, { state: "held", owner: s.i, last: s.i, shot: null, net: 0, key: "new" }),
      r)
    ) {
      ((i.off = s.i), (i.needClear = !su(s.x, s.z)), (i.clock = i.limit));
      for (let a of i.players) ((a.rhythm = 0), (a.hist = []));
    } else o && (i.clock = Math.max(i.clock, i.limit * 0.6));
    ((s.dr = 0),
      (s.hand = Math.sign((t.x - s.x) * Math.cos(s.yaw) - (t.z - s.z) * Math.sin(s.yaw)) || -1),
      s.act && (s.act.n === "block" || (s.act.n === "jump" && s.y > 0.05)) ? (s.act.used = !0) : hi(s, { cat: "catch", n: "catch" }),
      jt(i, "pickup", { p: s.i, turnover: r, reb: o, cut: l }));
  }
  // 혼자 연습할 때: 들어가든 빗나가든 바닥에 한 번 튀기면 바로 손으로 돌아온다
  function WM(i) {
    let t = i.ball,
      e = i.players[0];
    if (!i.solo || !i.free || i.mode || i.phase !== "live" || t.state !== "air" || (e.act && e.act.cat === "dunk")) {
      ((i.ret = 0), (i.again = !1), t.state !== "air" && (t.fl = 0));
      return;
    }
    if (t.shot && !t.shot.done && !t.shot.dead) {
      i.ret = 0;
      return;
    }
    i.ret = (i.ret || 0) + Jt;
    if (i.again && i.ret < 0) {
      // 돌아오는 동안 사람이 움직이면 따라간다
      let T = -i.ret - 0.25;
      T > 0.06 && ((t.vx = (e.x - t.x) / T), (t.vz = (e.z - t.z) / T));
      return;
    }
    // 바닥에 닿지 않고 어딘가에 걸리면 1.5초 뒤에 돌아온다
    if (i.ret < (i.again || t.fl ? 0 : 1.5)) return;
    let s = ne(t.x - e.x, t.z - e.z),
      l = tt(0.3 + s * 0.045, 0.34, 0.8);
    (Object.assign(t, { vx: (e.x - t.x) / l, vz: (e.z - t.z) / l, vy: (1.25 - t.y) / l + (9.8 * l) / 2, shot: null, net: 0, last: -1, ago: 1 }),
      (i.ret = -l - 0.25),
      (i.again = !0),
      jt(i, "passBack", {}));
  }
  function ua(i, t) {
    (WM(i), (i.t += Jt), (i.pt += Jt));
    let e = i.ball,
      n = i.phase === "live";
    if (
      (i.phase === "check" && i.pt > (i.practice ? 0.35 : 0.9) && ((i.phase = "live"), (i.pt = 0), jt(i, "live", {})), i.phase === "dead")
    ) {
      let s = i.players[i.solo ? 0 : i.ball.last] && i.players[i.solo ? 0 : i.ball.last].act;
      s && s.sg && !s.drop && (i.pt = Math.min(i.pt, 0.45));
    }
    i.phase === "dead" &&
      i.pt > i.deadT &&
      (i.winner >= 0 ? ((i.phase = "over"), jt(i, "over", { p: i.winner })) : ((i.off = i.next), ru(i)));
    for (let s of i.players)
      (!i.solo || s.i === 0) &&
        VM(
          i,
          s,
          i.phase === "live"
            ? t[s.i] || Rl
            : i.phase === "dead" && s.act && s.act.cat === "dunk" && t[s.i]
              ? { ...Rl, shoot: t[s.i].shoot }
              : Rl,
        );
    if ((i.solo || OM(i), i.extra.length)) {
      let s = i.ball;
      for (let r of i.extra) {
        ((i.ball = r), (r.life += Jt), r.shot && (r.shot.t += Jt));
        for (let o = 0; o < 2; o++) Sg(i, Jt / 2);
      }
      ((i.ball = s), (i.extra = i.extra.filter((r) => r.life < 3.2 || (r.shot && !r.shot.done && !r.shot.dead && r.life < 6))));
    }
    if (i.ball.state !== "gone")
      if (i.ball.state === "held") sp(i, i.players[i.ball.owner]);
      else {
        ((e.ago += Jt), e.shot && (e.shot.t += Jt));
        for (let s = 0; s < 2; s++) Sg(i, Jt / 2);
        bodyPush(i);
        KM(i);
      }
    if (
      (GM(i),
      n &&
        i.phase === "live" &&
        (i.needClear &&
          e.state === "held" &&
          su(i.players[e.owner].x, i.players[e.owner].z) &&
          ((i.needClear = !1), jt(i, "cleared", { p: e.owner })),
        !i.practice && e.state === "held"))
    ) {
      i.clock -= Jt;
      let s = i.players[e.owner].act;
      i.clock <= 0 &&
        !(s && (s.cat === "shot" || s.cat === "dunk")) &&
        (jt(i, "violation", { p: e.owner }), (i.phase = "dead"), (i.pt = 0), (i.deadT = 1.4), (i.next = Lg(i, i.players[e.owner])));
    }
  }
  var ys = { mz: -1 },
    cp = { mz: -1, sprint: !0 },
    Cn = (i, t = 8.4, e = {}) => ({
      at: [0, t],
      len: 1.7,
      run: (n, s, r) => ({ ...ys, move: n >= 0.35 && !r.did ? ((r.did = 1), i) : null, ...(n > 0.35 ? e : {}) }),
    }),
    Ul = (i) => (t, e, n) => t > 0.35 && !(n.done ||= e.act && e.act.cat === "shot" && e.act.t >= Ve[i].rel - 0.004),
    fo = (i, t, e, n, s = {}) => ({
      at: i,
      len: 2.9,
      run: (r, o, l) => {
        !l.at && Math.hypot(o.x, o.z) < t && (l.at = r);
        let a = l.at !== void 0;
        return a && !o.act && r > l.at + 0.3 ? {} : a ? { ...e, ...n, shoot: r < l.at + 0.1 } : e;
      },
      ...s,
    }),
    Pl = (i, t) => fo([0.7, 7.6], 4.1, cp, {}, { force: i, rhythm: t, len: 3.4 }),
    Cl = (i, t, e, n, s = {}) => {
      let r = fo(t, e, n, {}, s),
        o = r.run;
      return { ...r, run: (l, a, c) => ({ ...o(l, a, c), want: i }) };
    },
    Ll = (i, t) => fo(t || [0.7, 7.6], 4.1, cp, {}, { force: i, len: 3.2 }),
    $g = { mz: 0 },
    Dg = {
      mcross: Cn("mcross", 9.4, { sprint: !0 }),
      dcross: Cn("dcross"),
      mbehind: Cn("mbehind", 9.6, { sprint: !0 }),
      legs2: Cn("legs2", 8.4),
      legsbehind: Cn("legsbehind"),
      iocross: Cn("iocross"),
      halfspin: Cn("halfspin"),
      snatch: Cn("snatch", 6.2, $g),
      stepcross: Cn("stepcross", 6.6, $g),
      sidestep: { at: [-0.6, 7.2], len: 1.7, run: (i, t, e) => (i < 0.35 ? ys : { mx: 1, move: e.did ? null : ((e.did = 1), "step") }) },
      hesiesc: Cn("hesiesc", 9, { sprint: !0 }),
      stutter: Cn("stutter", 9.2, { sprint: !0 }),
      sizeup: { at: [0, 7.6], len: 2.2, run: (i, t, e) => ({ move: i > 0.3 && !e.did ? ((e.did = 1), "sizeup") : null }) },
      jab: { at: [0, 7], len: 1.4, run: (i, t, e) => ({ move: i > 0.3 && !e.did ? ((e.did = 1), "jab") : null }) },
      pullup: {
        at: [0, 9.6],
        len: 3.2,
        run: (i, t, e) => (
          Math.hypot(t.x, t.z) < 6.4 && !e.at && (e.at = i),
          t.act && t.act.cat === "shot" && t.act.t >= Ve.pullup.rel - 0.004 && (e.done = 1),
          { mz: e.at ? 0 : -1, sprint: !0, shoot: !!e.at && !e.done && (t.act || !e.s) && !!(e.s = 1) }
        ),
      },
      stepj: {
        at: [0, 6.4],
        len: 3,
        run: (i, t, e) => (
          t.act && t.act.cat === "shot" && (e.s = 1),
          e.s && (!t.act || t.act.t >= Ve.stepj.rel - 0.004) && (e.done = 1),
          { mz: i < 0.35 ? -1 : 0, move: i > 0.35 && !e.did ? ((e.did = 1), "step") : null, shoot: i > 0.8 && !e.done }
        ),
      },
      spinj: {
        at: [0.4, 8.4],
        len: 3.2,
        run: (i, t, e) => ({
          mz: i < 0.7 ? -1 : 0,
          move: i > 0.35 && !e.did ? ((e.did = 1), "spin") : null,
          shoot: i > 0.72 && Ul("spinj")(i, t, e),
        }),
      },
      hopj: {
        at: [0, 9.8],
        len: 3.2,
        run: (i, t, e) => ({
          mz: e.did ? 0 : -1,
          mx: e.did && i < e.did + 0.3 ? 1 : 0,
          sprint: !0,
          pump: !e.did && Math.hypot(t.x, t.z) < 7 && !!(e.did = i),
        }),
      },
      postfade: { at: [1, 3.4], len: 2.8, run: (i, t, e) => ({ want: "postfade", shoot: Ul("postfade")(i, t, e) }) },
      shake: { at: [-1.4, 3.2], len: 3, run: (i, t, e) => ({ want: "shake", shoot: Ul("shake")(i, t, e) }) },
      spinlay: Cl("spinlay", [0.6, 6.6], 3.9, ys),
      hopstep: Cl("hopstep", [-0.5, 6.6], 3.8, ys),
      cradle: Cl("cradle", [0.8, 5.6], 2.7, ys),
      scoop: Cl("scoop", [-0.8, 5.8], 2.9, ys),
      dclutch: Cl("dclutch", [0.8, 5.8], 2.8, ys),
      upunder: { at: [0.8, 3.1], len: 2.9, run: (i) => ({ mz: i > 0.8 ? -1 : 0, want: "upunder", shoot: i > 0.35 && i < 0.45 }) },
      lefty: Ll("lefty", [-0.9, 7.6]),
      revd: Ll("revd"),
      cradled: Ll("cradled"),
      clutchd: Ll("clutchd"),
      between: Ll("between"),
      cross: Cn("cross"),
      behind: Cn("behind"),
      spin: Cn("spin"),
      legs: Cn("legs"),
      hesi: Cn("hesi"),
      inout: Cn("inout"),
      shamgod: Cn("shamgod"),
      step: Cn("step", 6.6, { mz: 0 }),
      jumper: { at: [0, 6], len: 2.6, run: (i, t, e) => ({ shoot: Ul("jumper")(i, t, e) }) },
      pump: { at: [0, 6], len: 1.4, run: (i, t, e) => ({ pump: i > 0.35 && !e.did && !!(e.did = 1) }) },
      fade: { at: [1, 4.4], len: 2.6, run: (i, t, e) => ({ mz: i > 0.3 && !e.done ? 1 : 0, shoot: Ul("fade")(i, t, e) }) },
      hook: { at: [-1.3, 2.6], len: 2.4, run: (i) => ({ mx: i > 0.2 && i < 0.9 ? 1 : 0, shoot: i > 0.42 && i < 0.5 }) },
      floater: fo([0.5, 6.4], 4, ys, {}),
      layup: fo([0.6, 5.4], 2.42, ys, {}),
      euro: fo([-1.2, 6.8], 4.4, ys, { mx: 0.75, mz: -0.66 }),
      reverse: fo([-4.6, 0.55], 3.3, { mx: 1 }, {}),
      one: Pl("one", 0),
      two: Pl("two", 0),
      tomahawk: Pl("tomahawk", 1),
      windmill: Pl("windmill", 2),
      spin360: Pl("spin360", 3),
      oop: {
        at: [0.7, 8],
        len: 3.8,
        run: (i, t, e) =>
          e.did && !t.act && i > e.t + 0.3 ? {} : { ...cp, oop: !e.did && Math.hypot(t.x, t.z) < 5.2 ? ((e.did = 1), !!(e.t = i)) : !1 },
      },
    };
  function zg(i, t) {
    let e = Dg[t],
      n = i.players[0];
    return (
      (i.phase = "live"),
      (i.pt = 0),
      ([n.x, n.z] = e.at),
      (n.yaw = Math.atan2(-n.x, -n.z)),
      (i.force = e.force || null),
      (i.ball.key = null),
      { k: t, t: 0, c: {}, len: e.len }
    );
  }
  function kg(i, t, e) {
    let n = Dg[t.k],
      s = i.players[0];
    return ((t.t += e), n.rhythm && !s.act && ((s.rhythm = n.rhythm), (s.rt = 1)), { ...Nn(), ...n.run(t.t, s, t.c) });
  }
