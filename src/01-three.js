(() => {
  var Ii =
    Uint8Array.fromBase64 ||
    (() => {
      for (var i = new Uint8Array(128), t = 0; t < 64; t++) i[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
      return (e) => {
        for (var n = e.length, s = new Uint8Array((((n - (e[n - 1] == "=") - (e[n - 2] == "=")) * 3) / 4) | 0), r = 0, o = 0; r < n;) {
          var l = i[e.charCodeAt(r++)],
            a = i[e.charCodeAt(r++)],
            c = i[e.charCodeAt(r++)],
            u = i[e.charCodeAt(r++)];
          ((s[o++] = (l << 2) | (a >> 4)), (s[o++] = (a << 4) | (c >> 2)), (s[o++] = (c << 6) | u));
        }
        return s;
      };
    })();
  var W0 = 0,
    Fd = 1,
    q0 = 2;
  var Nd = 1,
    nh = 2,
    hs = 3,
    Ki = 0,
    Mn = 1,
    Ge = 2,
    Zs = 0,
    Xr = 1,
    wn = 2,
    Hd = 3,
    Bd = 4,
    Z0 = 5,
    yr = 100,
    Q0 = 101,
    Y0 = 102,
    tm = 103,
    em = 104,
    nm = 200,
    im = 201,
    sm = 202,
    rm = 203,
    Ic = 204,
    Uc = 205,
    om = 206,
    am = 207,
    lm = 208,
    cm = 209,
    hm = 210,
    um = 211,
    dm = 212,
    fm = 213,
    pm = 214,
    ih = 0,
    sh = 1,
    rh = 2,
    Jr = 3,
    oh = 4,
    ah = 5,
    lh = 6,
    ch = 7,
    Vd = 0,
    mm = 1,
    gm = 2,
    qi = 0,
    xm = 1,
    ym = 2,
    vm = 3,
    bm = 4,
    _m = 5,
    Mm = 6,
    wm = 7,
    Rd = "attached",
    Tm = "detached",
    Od = 300,
    no = 301,
    io = 302,
    hh = 303,
    uh = 304,
    yl = 306,
    Pi = 1e3,
    ss = 1001,
    Ho = 1002,
    Bn = 1003,
    dh = 1004;
  var so = 1005;
  var Sn = 1006,
    Qo = 1007;
  var ti = 1008;
  var vi = 1009,
    Xd = 1010,
    Jd = 1011,
    Yo = 1012,
    fh = 1013,
    wr = 1014,
    $i = 1015,
    us = 1016,
    ph = 1017,
    mh = 1018,
    ta = 1020,
    Gd = 35902,
    jd = 35899,
    Kd = 1021,
    Wd = 1022,
    bi = 1023,
    Bo = 1026,
    ea = 1027,
    gh = 1028,
    xh = 1029,
    qd = 1030,
    yh = 1031;
  var vh = 1033,
    vl = 33776,
    bl = 33777,
    _l = 33778,
    Ml = 33779,
    bh = 35840,
    _h = 35841,
    Mh = 35842,
    wh = 35843,
    Th = 36196,
    Eh = 37492,
    Sh = 37496,
    Rh = 37808,
    Ah = 37809,
    Ih = 37810,
    Uh = 37811,
    Ph = 37812,
    Ch = 37813,
    Lh = 37814,
    $h = 37815,
    Dh = 37816,
    zh = 37817,
    kh = 37818,
    Fh = 37819,
    Nh = 37820,
    Hh = 37821,
    Bh = 36492,
    Vh = 36494,
    Oh = 36495,
    Xh = 36283,
    Jh = 36284,
    Gh = 36285,
    jh = 36286;
  var Gr = 2300,
    jr = 2301,
    Ac = 2302,
    Ad = 2400,
    Id = 2401,
    Ud = 2402,
    Em = 2500;
  var Zd = 0,
    wl = 1,
    na = 2,
    Sm = 3200,
    Rm = 3201;
  var Qd = 0,
    Am = 1,
    Qs = "",
    Qe = "srgb",
    Rn = "srgb-linear",
    Ka = "linear",
    De = "srgb";
  var Or = 7680;
  var Pd = 519,
    Im = 512,
    Um = 513,
    Pm = 514,
    Yd = 515,
    Cm = 516,
    Lm = 517,
    $m = 518,
    Dm = 519,
    Pc = 35044;
  var tf = "300 es",
    Gi = 2e3,
    Wa = 2001;
  var Fs = class {
      addEventListener(t, e) {
        this._listeners === void 0 && (this._listeners = {});
        let n = this._listeners;
        (n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e));
      }
      hasEventListener(t, e) {
        let n = this._listeners;
        return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1;
      }
      removeEventListener(t, e) {
        let n = this._listeners;
        if (n === void 0) return;
        let s = n[t];
        if (s !== void 0) {
          let r = s.indexOf(e);
          r !== -1 && s.splice(r, 1);
        }
      }
      dispatchEvent(t) {
        let e = this._listeners;
        if (e === void 0) return;
        let n = e[t.type];
        if (n !== void 0) {
          t.target = this;
          let s = n.slice(0);
          for (let r = 0, o = s.length; r < o; r++) s[r].call(this, t);
          t.target = null;
        }
      }
    },
    Jn = [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "0a",
      "0b",
      "0c",
      "0d",
      "0e",
      "0f",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17",
      "18",
      "19",
      "1a",
      "1b",
      "1c",
      "1d",
      "1e",
      "1f",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "2a",
      "2b",
      "2c",
      "2d",
      "2e",
      "2f",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "3a",
      "3b",
      "3c",
      "3d",
      "3e",
      "3f",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "4a",
      "4b",
      "4c",
      "4d",
      "4e",
      "4f",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "5a",
      "5b",
      "5c",
      "5d",
      "5e",
      "5f",
      "60",
      "61",
      "62",
      "63",
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "6a",
      "6b",
      "6c",
      "6d",
      "6e",
      "6f",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "7a",
      "7b",
      "7c",
      "7d",
      "7e",
      "7f",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "89",
      "8a",
      "8b",
      "8c",
      "8d",
      "8e",
      "8f",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "9a",
      "9b",
      "9c",
      "9d",
      "9e",
      "9f",
      "a0",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5",
      "a6",
      "a7",
      "a8",
      "a9",
      "aa",
      "ab",
      "ac",
      "ad",
      "ae",
      "af",
      "b0",
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8",
      "b9",
      "ba",
      "bb",
      "bc",
      "bd",
      "be",
      "bf",
      "c0",
      "c1",
      "c2",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7",
      "c8",
      "c9",
      "ca",
      "cb",
      "cc",
      "cd",
      "ce",
      "cf",
      "d0",
      "d1",
      "d2",
      "d3",
      "d4",
      "d5",
      "d6",
      "d7",
      "d8",
      "d9",
      "da",
      "db",
      "dc",
      "dd",
      "de",
      "df",
      "e0",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "e9",
      "ea",
      "eb",
      "ec",
      "ed",
      "ee",
      "ef",
      "f0",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "fa",
      "fb",
      "fc",
      "fd",
      "fe",
      "ff",
    ],
    d0 = 1234567,
    Xa = Math.PI / 180,
    Kr = 180 / Math.PI;
  function ji() {
    let i = (Math.random() * 4294967295) | 0,
      t = (Math.random() * 4294967295) | 0,
      e = (Math.random() * 4294967295) | 0,
      n = (Math.random() * 4294967295) | 0;
    return (
      Jn[i & 255] +
      Jn[(i >> 8) & 255] +
      Jn[(i >> 16) & 255] +
      Jn[(i >> 24) & 255] +
      "-" +
      Jn[t & 255] +
      Jn[(t >> 8) & 255] +
      "-" +
      Jn[((t >> 16) & 15) | 64] +
      Jn[(t >> 24) & 255] +
      "-" +
      Jn[(e & 63) | 128] +
      Jn[(e >> 8) & 255] +
      "-" +
      Jn[(e >> 16) & 255] +
      Jn[(e >> 24) & 255] +
      Jn[n & 255] +
      Jn[(n >> 8) & 255] +
      Jn[(n >> 16) & 255] +
      Jn[(n >> 24) & 255]
    ).toLowerCase();
  }
  function de(i, t, e) {
    return Math.max(t, Math.min(e, i));
  }
  function ef(i, t) {
    return ((i % t) + t) % t;
  }
  function Ax(i, t, e, n, s) {
    return n + ((i - t) * (s - n)) / (e - t);
  }
  function Ix(i, t, e) {
    return i !== t ? (e - i) / (t - i) : 0;
  }
  function Ja(i, t, e) {
    return (1 - e) * i + e * t;
  }
  function Ux(i, t, e, n) {
    return Ja(i, t, 1 - Math.exp(-e * n));
  }
  function Px(i, t = 1) {
    return t - Math.abs(ef(i, t * 2) - t);
  }
  function Cx(i, t, e) {
    return i <= t ? 0 : i >= e ? 1 : ((i = (i - t) / (e - t)), i * i * (3 - 2 * i));
  }
  function Lx(i, t, e) {
    return i <= t ? 0 : i >= e ? 1 : ((i = (i - t) / (e - t)), i * i * i * (i * (i * 6 - 15) + 10));
  }
  function $x(i, t) {
    return i + Math.floor(Math.random() * (t - i + 1));
  }
  function Dx(i, t) {
    return i + Math.random() * (t - i);
  }
  function zx(i) {
    return i * (0.5 - Math.random());
  }
  function kx(i) {
    i !== void 0 && (d0 = i);
    let t = (d0 += 1831565813);
    return ((t = Math.imul(t ^ (t >>> 15), t | 1)), (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  }
  function Fx(i) {
    return i * Xa;
  }
  function Nx(i) {
    return i * Kr;
  }
  function Hx(i) {
    return (i & (i - 1)) === 0 && i !== 0;
  }
  function Bx(i) {
    return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
  }
  function Vx(i) {
    return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
  }
  function Ox(i, t, e, n, s) {
    let r = Math.cos,
      o = Math.sin,
      l = r(e / 2),
      a = o(e / 2),
      c = r((t + n) / 2),
      u = o((t + n) / 2),
      h = r((t - n) / 2),
      d = o((t - n) / 2),
      p = r((n - t) / 2),
      m = o((n - t) / 2);
    switch (s) {
      case "XYX":
        i.set(l * u, a * h, a * d, l * c);
        break;
      case "YZY":
        i.set(a * d, l * u, a * h, l * c);
        break;
      case "ZXZ":
        i.set(a * h, a * d, l * u, l * c);
        break;
      case "XZX":
        i.set(l * u, a * m, a * p, l * c);
        break;
      case "YXY":
        i.set(a * p, l * u, a * m, l * c);
        break;
      case "ZYZ":
        i.set(a * m, a * p, l * u, l * c);
        break;
      default:
        console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
    }
  }
  function Ji(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return i / 4294967295;
      case Uint16Array:
        return i / 65535;
      case Uint8Array:
        return i / 255;
      case Int32Array:
        return Math.max(i / 2147483647, -1);
      case Int16Array:
        return Math.max(i / 32767, -1);
      case Int8Array:
        return Math.max(i / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function $e(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return Math.round(i * 4294967295);
      case Uint16Array:
        return Math.round(i * 65535);
      case Uint8Array:
        return Math.round(i * 255);
      case Int32Array:
        return Math.round(i * 2147483647);
      case Int16Array:
        return Math.round(i * 32767);
      case Int8Array:
        return Math.round(i * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var nf = {
      DEG2RAD: Xa,
      RAD2DEG: Kr,
      generateUUID: ji,
      clamp: de,
      euclideanModulo: ef,
      mapLinear: Ax,
      inverseLerp: Ix,
      lerp: Ja,
      damp: Ux,
      pingpong: Px,
      smoothstep: Cx,
      smootherstep: Lx,
      randInt: $x,
      randFloat: Dx,
      randFloatSpread: zx,
      seededRandom: kx,
      degToRad: Fx,
      radToDeg: Nx,
      isPowerOfTwo: Hx,
      ceilPowerOfTwo: Bx,
      floorPowerOfTwo: Vx,
      setQuaternionFromProperEuler: Ox,
      normalize: $e,
      denormalize: Ji,
    },
    Tt = class i {
      constructor(t = 0, e = 0) {
        ((i.prototype.isVector2 = !0), (this.x = t), (this.y = e));
      }
      get width() {
        return this.x;
      }
      set width(t) {
        this.x = t;
      }
      get height() {
        return this.y;
      }
      set height(t) {
        this.y = t;
      }
      set(t, e) {
        return ((this.x = t), (this.y = e), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), this);
      }
      addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
      }
      addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), this);
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), this);
      }
      subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), this);
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = t.elements;
        return ((this.x = s[0] * e + s[3] * n + s[6]), (this.y = s[1] * e + s[4] * n + s[7]), this);
      }
      min(t) {
        return ((this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), this);
      }
      max(t) {
        return ((this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), this);
      }
      clamp(t, e) {
        return ((this.x = de(this.x, t.x, e.x)), (this.y = de(this.y, t.y, e.y)), this);
      }
      clampScalar(t, e) {
        return ((this.x = de(this.x, t, e)), (this.y = de(this.y, t, e)), this);
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
      }
      floor() {
        return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
      }
      ceil() {
        return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
      }
      round() {
        return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
      }
      roundToZero() {
        return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }
      dot(t) {
        return this.x * t.x + this.y * t.y;
      }
      cross(t) {
        return this.x * t.y - this.y * t.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(de(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y;
        return e * e + n * n;
      }
      manhattanDistanceTo(t) {
        return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return ((this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), this);
      }
      lerpVectors(t, e, n) {
        return ((this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), this);
      }
      equals(t) {
        return t.x === this.x && t.y === this.y;
      }
      fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
      }
      rotateAround(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = this.x - t.x,
          o = this.y - t.y;
        return ((this.x = r * n - o * s + t.x), (this.y = r * s + o * n + t.y), this);
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y);
      }
    },
    ln = class {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((this.isQuaternion = !0), (this._x = t), (this._y = e), (this._z = n), (this._w = s));
      }
      static slerpFlat(t, e, n, s, r, o, l) {
        let a = n[s + 0],
          c = n[s + 1],
          u = n[s + 2],
          h = n[s + 3],
          d = r[o + 0],
          p = r[o + 1],
          m = r[o + 2],
          x = r[o + 3];
        if (l === 0) {
          ((t[e + 0] = a), (t[e + 1] = c), (t[e + 2] = u), (t[e + 3] = h));
          return;
        }
        if (l === 1) {
          ((t[e + 0] = d), (t[e + 1] = p), (t[e + 2] = m), (t[e + 3] = x));
          return;
        }
        if (h !== x || a !== d || c !== p || u !== m) {
          let g = 1 - l,
            f = a * d + c * p + u * m + h * x,
            y = f >= 0 ? 1 : -1,
            v = 1 - f * f;
          if (v > Number.EPSILON) {
            let _ = Math.sqrt(v),
              w = Math.atan2(_, f * y);
            ((g = Math.sin(g * w) / _), (l = Math.sin(l * w) / _));
          }
          let b = l * y;
          if (((a = a * g + d * b), (c = c * g + p * b), (u = u * g + m * b), (h = h * g + x * b), g === 1 - l)) {
            let _ = 1 / Math.sqrt(a * a + c * c + u * u + h * h);
            ((a *= _), (c *= _), (u *= _), (h *= _));
          }
        }
        ((t[e] = a), (t[e + 1] = c), (t[e + 2] = u), (t[e + 3] = h));
      }
      static multiplyQuaternionsFlat(t, e, n, s, r, o) {
        let l = n[s],
          a = n[s + 1],
          c = n[s + 2],
          u = n[s + 3],
          h = r[o],
          d = r[o + 1],
          p = r[o + 2],
          m = r[o + 3];
        return (
          (t[e] = l * m + u * h + a * p - c * d),
          (t[e + 1] = a * m + u * d + c * h - l * p),
          (t[e + 2] = c * m + u * p + l * d - a * h),
          (t[e + 3] = u * m - l * h - a * d - c * p),
          t
        );
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get w() {
        return this._w;
      }
      set w(t) {
        ((this._w = t), this._onChangeCallback());
      }
      set(t, e, n, s) {
        return ((this._x = t), (this._y = e), (this._z = n), (this._w = s), this._onChangeCallback(), this);
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(t) {
        return ((this._x = t.x), (this._y = t.y), (this._z = t.z), (this._w = t.w), this._onChangeCallback(), this);
      }
      setFromEuler(t, e = !0) {
        let n = t._x,
          s = t._y,
          r = t._z,
          o = t._order,
          l = Math.cos,
          a = Math.sin,
          c = l(n / 2),
          u = l(s / 2),
          h = l(r / 2),
          d = a(n / 2),
          p = a(s / 2),
          m = a(r / 2);
        switch (o) {
          case "XYZ":
            ((this._x = d * u * h + c * p * m),
              (this._y = c * p * h - d * u * m),
              (this._z = c * u * m + d * p * h),
              (this._w = c * u * h - d * p * m));
            break;
          case "YXZ":
            ((this._x = d * u * h + c * p * m),
              (this._y = c * p * h - d * u * m),
              (this._z = c * u * m - d * p * h),
              (this._w = c * u * h + d * p * m));
            break;
          case "ZXY":
            ((this._x = d * u * h - c * p * m),
              (this._y = c * p * h + d * u * m),
              (this._z = c * u * m + d * p * h),
              (this._w = c * u * h - d * p * m));
            break;
          case "ZYX":
            ((this._x = d * u * h - c * p * m),
              (this._y = c * p * h + d * u * m),
              (this._z = c * u * m - d * p * h),
              (this._w = c * u * h + d * p * m));
            break;
          case "YZX":
            ((this._x = d * u * h + c * p * m),
              (this._y = c * p * h + d * u * m),
              (this._z = c * u * m - d * p * h),
              (this._w = c * u * h - d * p * m));
            break;
          case "XZY":
            ((this._x = d * u * h - c * p * m),
              (this._y = c * p * h - d * u * m),
              (this._z = c * u * m + d * p * h),
              (this._w = c * u * h + d * p * m));
            break;
          default:
            console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
        }
        return (e === !0 && this._onChangeCallback(), this);
      }
      setFromAxisAngle(t, e) {
        let n = e / 2,
          s = Math.sin(n);
        return ((this._x = t.x * s), (this._y = t.y * s), (this._z = t.z * s), (this._w = Math.cos(n)), this._onChangeCallback(), this);
      }
      setFromRotationMatrix(t) {
        let e = t.elements,
          n = e[0],
          s = e[4],
          r = e[8],
          o = e[1],
          l = e[5],
          a = e[9],
          c = e[2],
          u = e[6],
          h = e[10],
          d = n + l + h;
        if (d > 0) {
          let p = 0.5 / Math.sqrt(d + 1);
          ((this._w = 0.25 / p), (this._x = (u - a) * p), (this._y = (r - c) * p), (this._z = (o - s) * p));
        } else if (n > l && n > h) {
          let p = 2 * Math.sqrt(1 + n - l - h);
          ((this._w = (u - a) / p), (this._x = 0.25 * p), (this._y = (s + o) / p), (this._z = (r + c) / p));
        } else if (l > h) {
          let p = 2 * Math.sqrt(1 + l - n - h);
          ((this._w = (r - c) / p), (this._x = (s + o) / p), (this._y = 0.25 * p), (this._z = (a + u) / p));
        } else {
          let p = 2 * Math.sqrt(1 + h - n - l);
          ((this._w = (o - s) / p), (this._x = (r + c) / p), (this._y = (a + u) / p), (this._z = 0.25 * p));
        }
        return (this._onChangeCallback(), this);
      }
      setFromUnitVectors(t, e) {
        let n = t.dot(e) + 1;
        return (
          n < 1e-8
            ? ((n = 0),
              Math.abs(t.x) > Math.abs(t.z)
                ? ((this._x = -t.y), (this._y = t.x), (this._z = 0), (this._w = n))
                : ((this._x = 0), (this._y = -t.z), (this._z = t.y), (this._w = n)))
            : ((this._x = t.y * e.z - t.z * e.y), (this._y = t.z * e.x - t.x * e.z), (this._z = t.x * e.y - t.y * e.x), (this._w = n)),
          this.normalize()
        );
      }
      angleTo(t) {
        return 2 * Math.acos(Math.abs(de(this.dot(t), -1, 1)));
      }
      rotateTowards(t, e) {
        let n = this.angleTo(t);
        if (n === 0) return this;
        let s = Math.min(1, e / n);
        return (this.slerp(t, s), this);
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
      }
      dot(t) {
        return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
      }
      lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      }
      normalize() {
        let t = this.length();
        return (
          t === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((t = 1 / t), (this._x = this._x * t), (this._y = this._y * t), (this._z = this._z * t), (this._w = this._w * t)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(t) {
        return this.multiplyQuaternions(this, t);
      }
      premultiply(t) {
        return this.multiplyQuaternions(t, this);
      }
      multiplyQuaternions(t, e) {
        let n = t._x,
          s = t._y,
          r = t._z,
          o = t._w,
          l = e._x,
          a = e._y,
          c = e._z,
          u = e._w;
        return (
          (this._x = n * u + o * l + s * c - r * a),
          (this._y = s * u + o * a + r * l - n * c),
          (this._z = r * u + o * c + n * a - s * l),
          (this._w = o * u - n * l - s * a - r * c),
          this._onChangeCallback(),
          this
        );
      }
      slerp(t, e) {
        if (e === 0) return this;
        if (e === 1) return this.copy(t);
        let n = this._x,
          s = this._y,
          r = this._z,
          o = this._w,
          l = o * t._w + n * t._x + s * t._y + r * t._z;
        if ((l < 0 ? ((this._w = -t._w), (this._x = -t._x), (this._y = -t._y), (this._z = -t._z), (l = -l)) : this.copy(t), l >= 1))
          return ((this._w = o), (this._x = n), (this._y = s), (this._z = r), this);
        let a = 1 - l * l;
        if (a <= Number.EPSILON) {
          let p = 1 - e;
          return (
            (this._w = p * o + e * this._w),
            (this._x = p * n + e * this._x),
            (this._y = p * s + e * this._y),
            (this._z = p * r + e * this._z),
            this.normalize(),
            this
          );
        }
        let c = Math.sqrt(a),
          u = Math.atan2(c, l),
          h = Math.sin((1 - e) * u) / c,
          d = Math.sin(e * u) / c;
        return (
          (this._w = o * h + this._w * d),
          (this._x = n * h + this._x * d),
          (this._y = s * h + this._y * d),
          (this._z = r * h + this._z * d),
          this._onChangeCallback(),
          this
        );
      }
      slerpQuaternions(t, e, n) {
        return this.copy(t).slerp(e, n);
      }
      random() {
        let t = 2 * Math.PI * Math.random(),
          e = 2 * Math.PI * Math.random(),
          n = Math.random(),
          s = Math.sqrt(1 - n),
          r = Math.sqrt(n);
        return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
      }
      equals(t) {
        return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
      }
      fromArray(t, e = 0) {
        return ((this._x = t[e]), (this._y = t[e + 1]), (this._z = t[e + 2]), (this._w = t[e + 3]), this._onChangeCallback(), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this._x), (t[e + 1] = this._y), (t[e + 2] = this._z), (t[e + 3] = this._w), t);
      }
      fromBufferAttribute(t, e) {
        return ((this._x = t.getX(e)), (this._y = t.getY(e)), (this._z = t.getZ(e)), (this._w = t.getW(e)), this._onChangeCallback(), this);
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
      }
    },
    D = class i {
      constructor(t = 0, e = 0, n = 0) {
        ((i.prototype.isVector3 = !0), (this.x = t), (this.y = e), (this.z = n));
      }
      set(t, e, n) {
        return (n === void 0 && (n = this.z), (this.x = t), (this.y = e), (this.z = n), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), (this.z += t), this);
      }
      addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), this);
      }
      addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), this);
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), (this.z -= t), this);
      }
      subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), this);
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), (this.z *= t), this);
      }
      multiplyVectors(t, e) {
        return ((this.x = t.x * e.x), (this.y = t.y * e.y), (this.z = t.z * e.z), this);
      }
      applyEuler(t) {
        return this.applyQuaternion(f0.setFromEuler(t));
      }
      applyAxisAngle(t, e) {
        return this.applyQuaternion(f0.setFromAxisAngle(t, e));
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[3] * n + r[6] * s),
          (this.y = r[1] * e + r[4] * n + r[7] * s),
          (this.z = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      applyNormalMatrix(t) {
        return this.applyMatrix3(t).normalize();
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements,
          o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
        return (
          (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o),
          (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o),
          (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o),
          this
        );
      }
      applyQuaternion(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.x,
          o = t.y,
          l = t.z,
          a = t.w,
          c = 2 * (o * s - l * n),
          u = 2 * (l * e - r * s),
          h = 2 * (r * n - o * e);
        return ((this.x = e + a * c + o * h - l * u), (this.y = n + a * u + l * c - r * h), (this.z = s + a * h + r * u - o * c), this);
      }
      project(t) {
        return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
      }
      unproject(t) {
        return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
      }
      transformDirection(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[4] * n + r[8] * s),
          (this.y = r[1] * e + r[5] * n + r[9] * s),
          (this.z = r[2] * e + r[6] * n + r[10] * s),
          this.normalize()
        );
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      min(t) {
        return ((this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), (this.z = Math.min(this.z, t.z)), this);
      }
      max(t) {
        return ((this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), (this.z = Math.max(this.z, t.z)), this);
      }
      clamp(t, e) {
        return ((this.x = de(this.x, t.x, e.x)), (this.y = de(this.y, t.y, e.y)), (this.z = de(this.z, t.z, e.z)), this);
      }
      clampScalar(t, e) {
        return ((this.x = de(this.x, t, e)), (this.y = de(this.y, t, e)), (this.z = de(this.z, t, e)), this);
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
      }
      floor() {
        return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
      }
      ceil() {
        return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
      }
      round() {
        return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
      }
      roundToZero() {
        return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return ((this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), (this.z += (t.z - this.z) * e), this);
      }
      lerpVectors(t, e, n) {
        return ((this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), (this.z = t.z + (e.z - t.z) * n), this);
      }
      cross(t) {
        return this.crossVectors(this, t);
      }
      crossVectors(t, e) {
        let n = t.x,
          s = t.y,
          r = t.z,
          o = e.x,
          l = e.y,
          a = e.z;
        return ((this.x = s * a - r * l), (this.y = r * o - n * a), (this.z = n * l - s * o), this);
      }
      projectOnVector(t) {
        let e = t.lengthSq();
        if (e === 0) return this.set(0, 0, 0);
        let n = t.dot(this) / e;
        return this.copy(t).multiplyScalar(n);
      }
      projectOnPlane(t) {
        return (Zu.copy(this).projectOnVector(t), this.sub(Zu));
      }
      reflect(t) {
        return this.sub(Zu.copy(t).multiplyScalar(2 * this.dot(t)));
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(de(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y,
          s = this.z - t.z;
        return e * e + n * n + s * s;
      }
      manhattanDistanceTo(t) {
        return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
      }
      setFromSpherical(t) {
        return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
      }
      setFromSphericalCoords(t, e, n) {
        let s = Math.sin(e) * t;
        return ((this.x = s * Math.sin(n)), (this.y = Math.cos(e) * t), (this.z = s * Math.cos(n)), this);
      }
      setFromCylindrical(t) {
        return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
      }
      setFromCylindricalCoords(t, e, n) {
        return ((this.x = t * Math.sin(e)), (this.y = n), (this.z = t * Math.cos(e)), this);
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
      }
      setFromMatrixScale(t) {
        let e = this.setFromMatrixColumn(t, 0).length(),
          n = this.setFromMatrixColumn(t, 1).length(),
          s = this.setFromMatrixColumn(t, 2).length();
        return ((this.x = e), (this.y = n), (this.z = s), this);
      }
      setFromMatrixColumn(t, e) {
        return this.fromArray(t.elements, e * 4);
      }
      setFromMatrix3Column(t, e) {
        return this.fromArray(t.elements, e * 3);
      }
      setFromEuler(t) {
        return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
      }
      setFromColor(t) {
        return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
      }
      equals(t) {
        return t.x === this.x && t.y === this.y && t.z === this.z;
      }
      fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), this);
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
      }
      randomDirection() {
        let t = Math.random() * Math.PI * 2,
          e = Math.random() * 2 - 1,
          n = Math.sqrt(1 - e * e);
        return ((this.x = n * Math.cos(t)), (this.y = e), (this.z = n * Math.sin(t)), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
      }
    },
    Zu = new D(),
    f0 = new ln(),
    le = class i {
      constructor(t, e, n, s, r, o, l, a, c) {
        ((i.prototype.isMatrix3 = !0), (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), t !== void 0 && this.set(t, e, n, s, r, o, l, a, c));
      }
      set(t, e, n, s, r, o, l, a, c) {
        let u = this.elements;
        return ((u[0] = t), (u[1] = s), (u[2] = l), (u[3] = e), (u[4] = r), (u[5] = a), (u[6] = n), (u[7] = o), (u[8] = c), this);
      }
      identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          this
        );
      }
      extractBasis(t, e, n) {
        return (t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this);
      }
      setFromMatrix4(t) {
        let e = t.elements;
        return (this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this);
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          o = n[0],
          l = n[3],
          a = n[6],
          c = n[1],
          u = n[4],
          h = n[7],
          d = n[2],
          p = n[5],
          m = n[8],
          x = s[0],
          g = s[3],
          f = s[6],
          y = s[1],
          v = s[4],
          b = s[7],
          _ = s[2],
          w = s[5],
          R = s[8];
        return (
          (r[0] = o * x + l * y + a * _),
          (r[3] = o * g + l * v + a * w),
          (r[6] = o * f + l * b + a * R),
          (r[1] = c * x + u * y + h * _),
          (r[4] = c * g + u * v + h * w),
          (r[7] = c * f + u * b + h * R),
          (r[2] = d * x + p * y + m * _),
          (r[5] = d * g + p * v + m * w),
          (r[8] = d * f + p * b + m * R),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return ((e[0] *= t), (e[3] *= t), (e[6] *= t), (e[1] *= t), (e[4] *= t), (e[7] *= t), (e[2] *= t), (e[5] *= t), (e[8] *= t), this);
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          l = t[5],
          a = t[6],
          c = t[7],
          u = t[8];
        return e * o * u - e * l * c - n * r * u + n * l * a + s * r * c - s * o * a;
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          l = t[5],
          a = t[6],
          c = t[7],
          u = t[8],
          h = u * o - l * c,
          d = l * a - u * r,
          p = c * r - o * a,
          m = e * h + n * d + s * p;
        if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let x = 1 / m;
        return (
          (t[0] = h * x),
          (t[1] = (s * c - u * n) * x),
          (t[2] = (l * n - s * o) * x),
          (t[3] = d * x),
          (t[4] = (u * e - s * a) * x),
          (t[5] = (s * r - l * e) * x),
          (t[6] = p * x),
          (t[7] = (n * a - c * e) * x),
          (t[8] = (o * e - n * r) * x),
          this
        );
      }
      transpose() {
        let t,
          e = this.elements;
        return ((t = e[1]), (e[1] = e[3]), (e[3] = t), (t = e[2]), (e[2] = e[6]), (e[6] = t), (t = e[5]), (e[5] = e[7]), (e[7] = t), this);
      }
      getNormalMatrix(t) {
        return this.setFromMatrix4(t).invert().transpose();
      }
      transposeIntoArray(t) {
        let e = this.elements;
        return (
          (t[0] = e[0]),
          (t[1] = e[3]),
          (t[2] = e[6]),
          (t[3] = e[1]),
          (t[4] = e[4]),
          (t[5] = e[7]),
          (t[6] = e[2]),
          (t[7] = e[5]),
          (t[8] = e[8]),
          this
        );
      }
      setUvTransform(t, e, n, s, r, o, l) {
        let a = Math.cos(r),
          c = Math.sin(r);
        return (this.set(n * a, n * c, -n * (a * o + c * l) + o + t, -s * c, s * a, -s * (-c * o + a * l) + l + e, 0, 0, 1), this);
      }
      scale(t, e) {
        return (this.premultiply(Qu.makeScale(t, e)), this);
      }
      rotate(t) {
        return (this.premultiply(Qu.makeRotation(-t)), this);
      }
      translate(t, e) {
        return (this.premultiply(Qu.makeTranslation(t, e)), this);
      }
      makeTranslation(t, e) {
        return (t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this);
      }
      makeRotation(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
      }
      makeScale(t, e) {
        return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          t
        );
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    },
    Qu = new le();
  function sf(i) {
    for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
    return !1;
  }
  function Vo(i) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", i);
  }
  function zm() {
    let i = Vo("canvas");
    return ((i.style.display = "block"), i);
  }
  var p0 = {};
  function Oo(i) {
    i in p0 || ((p0[i] = !0), console.warn(i));
  }
  function km(i, t, e) {
    return new Promise(function (n, s) {
      function r() {
        switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case i.WAIT_FAILED:
            s();
            break;
          case i.TIMEOUT_EXPIRED:
            setTimeout(r, e);
            break;
          default:
            n();
        }
      }
      setTimeout(r, e);
    });
  }
  var m0 = new le().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322),
    g0 = new le().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
  function Xx() {
    let i = {
        enabled: !0,
        workingColorSpace: Rn,
        spaces: {},
        convert: function (s, r, o) {
          return (
            this.enabled === !1 ||
              r === o ||
              !r ||
              !o ||
              (this.spaces[r].transfer === De && ((s.r = ks(s.r)), (s.g = ks(s.g)), (s.b = ks(s.b))),
              this.spaces[r].primaries !== this.spaces[o].primaries &&
                (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)),
              this.spaces[o].transfer === De && ((s.r = No(s.r)), (s.g = No(s.g)), (s.b = No(s.b)))),
            s
          );
        },
        workingToColorSpace: function (s, r) {
          return this.convert(s, this.workingColorSpace, r);
        },
        colorSpaceToWorking: function (s, r) {
          return this.convert(s, r, this.workingColorSpace);
        },
        getPrimaries: function (s) {
          return this.spaces[s].primaries;
        },
        getTransfer: function (s) {
          return s === Qs ? Ka : this.spaces[s].transfer;
        },
        getToneMappingMode: function (s) {
          return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
        },
        getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
          return s.fromArray(this.spaces[r].luminanceCoefficients);
        },
        define: function (s) {
          Object.assign(this.spaces, s);
        },
        _getMatrix: function (s, r, o) {
          return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
        },
        _getDrawingBufferColorSpace: function (s) {
          return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function (s = this.workingColorSpace) {
          return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
        },
        fromWorkingColorSpace: function (s, r) {
          return (
            Oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),
            i.workingToColorSpace(s, r)
          );
        },
        toWorkingColorSpace: function (s, r) {
          return (
            Oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
            i.colorSpaceToWorking(s, r)
          );
        },
      },
      t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
      e = [0.2126, 0.7152, 0.0722],
      n = [0.3127, 0.329];
    return (
      i.define({
        [Rn]: {
          primaries: t,
          whitePoint: n,
          transfer: Ka,
          toXYZ: m0,
          fromXYZ: g0,
          luminanceCoefficients: e,
          workingColorSpaceConfig: { unpackColorSpace: Qe },
          outputColorSpaceConfig: { drawingBufferColorSpace: Qe },
        },
        [Qe]: {
          primaries: t,
          whitePoint: n,
          transfer: De,
          toXYZ: m0,
          fromXYZ: g0,
          luminanceCoefficients: e,
          outputColorSpaceConfig: { drawingBufferColorSpace: Qe },
        },
      }),
      i
    );
  }
  var ye = Xx();
  function ks(i) {
    return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
  }
  function No(i) {
    return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
  }
  var Eo,
    Cc = class {
      static getDataURL(t, e = "image/png") {
        if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
        let n;
        if (t instanceof HTMLCanvasElement) n = t;
        else {
          (Eo === void 0 && (Eo = Vo("canvas")), (Eo.width = t.width), (Eo.height = t.height));
          let s = Eo.getContext("2d");
          (t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), (n = Eo));
        }
        return n.toDataURL(e);
      }
      static sRGBToLinear(t) {
        if (
          (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
        ) {
          let e = Vo("canvas");
          ((e.width = t.width), (e.height = t.height));
          let n = e.getContext("2d");
          n.drawImage(t, 0, 0, t.width, t.height);
          let s = n.getImageData(0, 0, t.width, t.height),
            r = s.data;
          for (let o = 0; o < r.length; o++) r[o] = ks(r[o] / 255) * 255;
          return (n.putImageData(s, 0, 0), e);
        } else if (t.data) {
          let e = t.data.slice(0);
          for (let n = 0; n < e.length; n++)
            e instanceof Uint8Array || e instanceof Uint8ClampedArray ? (e[n] = Math.floor(ks(e[n] / 255) * 255)) : (e[n] = ks(e[n]));
          return { data: e, width: t.width, height: t.height };
        } else return (console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t);
      }
    },
    Jx = 0,
    Xo = class {
      constructor(t = null) {
        ((this.isSource = !0),
          Object.defineProperty(this, "id", { value: Jx++ }),
          (this.uuid = ji()),
          (this.data = t),
          (this.dataReady = !0),
          (this.version = 0));
      }
      getSize(t) {
        let e = this.data;
        return (
          typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement
            ? t.set(e.videoWidth, e.videoHeight, 0)
            : e instanceof VideoFrame
              ? t.set(e.displayHeight, e.displayWidth, 0)
              : e !== null
                ? t.set(e.width, e.height, e.depth || 0)
                : t.set(0, 0, 0),
          t
        );
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
        let n = { uuid: this.uuid, url: "" },
          s = this.data;
        if (s !== null) {
          let r;
          if (Array.isArray(s)) {
            r = [];
            for (let o = 0, l = s.length; o < l; o++) s[o].isDataTexture ? r.push(Yu(s[o].image)) : r.push(Yu(s[o]));
          } else r = Yu(s);
          n.url = r;
        }
        return (e || (t.images[this.uuid] = n), n);
      }
    };
  function Yu(i) {
    return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
      ? Cc.getDataURL(i)
      : i.data
        ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name }
        : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var Gx = 0,
    td = new D(),
    An = class i extends Fs {
      constructor(
        t = i.DEFAULT_IMAGE,
        e = i.DEFAULT_MAPPING,
        n = ss,
        s = ss,
        r = Sn,
        o = ti,
        l = bi,
        a = vi,
        c = i.DEFAULT_ANISOTROPY,
        u = Qs,
      ) {
        (super(),
          (this.isTexture = !0),
          Object.defineProperty(this, "id", { value: Gx++ }),
          (this.uuid = ji()),
          (this.name = ""),
          (this.source = new Xo(t)),
          (this.mipmaps = []),
          (this.mapping = e),
          (this.channel = 0),
          (this.wrapS = n),
          (this.wrapT = s),
          (this.magFilter = r),
          (this.minFilter = o),
          (this.anisotropy = c),
          (this.format = l),
          (this.internalFormat = null),
          (this.type = a),
          (this.offset = new Tt(0, 0)),
          (this.repeat = new Tt(1, 1)),
          (this.center = new Tt(0, 0)),
          (this.rotation = 0),
          (this.matrixAutoUpdate = !0),
          (this.matrix = new le()),
          (this.generateMipmaps = !0),
          (this.premultiplyAlpha = !1),
          (this.flipY = !0),
          (this.unpackAlignment = 4),
          (this.colorSpace = u),
          (this.userData = {}),
          (this.updateRanges = []),
          (this.version = 0),
          (this.onUpdate = null),
          (this.renderTarget = null),
          (this.isRenderTargetTexture = !1),
          (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
          (this.pmremVersion = 0));
      }
      get width() {
        return this.source.getSize(td).x;
      }
      get height() {
        return this.source.getSize(td).y;
      }
      get depth() {
        return this.source.getSize(td).z;
      }
      get image() {
        return this.source.data;
      }
      set image(t = null) {
        this.source.data = t;
      }
      updateMatrix() {
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.source = t.source),
          (this.mipmaps = t.mipmaps.slice(0)),
          (this.mapping = t.mapping),
          (this.channel = t.channel),
          (this.wrapS = t.wrapS),
          (this.wrapT = t.wrapT),
          (this.magFilter = t.magFilter),
          (this.minFilter = t.minFilter),
          (this.anisotropy = t.anisotropy),
          (this.format = t.format),
          (this.internalFormat = t.internalFormat),
          (this.type = t.type),
          this.offset.copy(t.offset),
          this.repeat.copy(t.repeat),
          this.center.copy(t.center),
          (this.rotation = t.rotation),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          this.matrix.copy(t.matrix),
          (this.generateMipmaps = t.generateMipmaps),
          (this.premultiplyAlpha = t.premultiplyAlpha),
          (this.flipY = t.flipY),
          (this.unpackAlignment = t.unpackAlignment),
          (this.colorSpace = t.colorSpace),
          (this.renderTarget = t.renderTarget),
          (this.isRenderTargetTexture = t.isRenderTargetTexture),
          (this.isArrayTexture = t.isArrayTexture),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          (this.needsUpdate = !0),
          this
        );
      }
      setValues(t) {
        for (let e in t) {
          let n = t[e];
          if (n === void 0) {
            console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
            continue;
          }
          let s = this[e];
          if (s === void 0) {
            console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
            continue;
          }
          (s && n && s.isVector2 && n.isVector2) || (s && n && s.isVector3 && n.isVector3) || (s && n && s.isMatrix3 && n.isMatrix3)
            ? s.copy(n)
            : (this[e] = n);
        }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
        let n = {
          metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(t).uuid,
          mapping: this.mapping,
          channel: this.channel,
          repeat: [this.repeat.x, this.repeat.y],
          offset: [this.offset.x, this.offset.y],
          center: [this.center.x, this.center.y],
          rotation: this.rotation,
          wrap: [this.wrapS, this.wrapT],
          format: this.format,
          internalFormat: this.internalFormat,
          type: this.type,
          colorSpace: this.colorSpace,
          minFilter: this.minFilter,
          magFilter: this.magFilter,
          anisotropy: this.anisotropy,
          flipY: this.flipY,
          generateMipmaps: this.generateMipmaps,
          premultiplyAlpha: this.premultiplyAlpha,
          unpackAlignment: this.unpackAlignment,
        };
        return (Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n);
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(t) {
        if (this.mapping !== Od) return t;
        if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
          switch (this.wrapS) {
            case Pi:
              t.x = t.x - Math.floor(t.x);
              break;
            case ss:
              t.x = t.x < 0 ? 0 : 1;
              break;
            case Ho:
              Math.abs(Math.floor(t.x) % 2) === 1 ? (t.x = Math.ceil(t.x) - t.x) : (t.x = t.x - Math.floor(t.x));
              break;
          }
        if (t.y < 0 || t.y > 1)
          switch (this.wrapT) {
            case Pi:
              t.y = t.y - Math.floor(t.y);
              break;
            case ss:
              t.y = t.y < 0 ? 0 : 1;
              break;
            case Ho:
              Math.abs(Math.floor(t.y) % 2) === 1 ? (t.y = Math.ceil(t.y) - t.y) : (t.y = t.y - Math.floor(t.y));
              break;
          }
        return (this.flipY && (t.y = 1 - t.y), t);
      }
      set needsUpdate(t) {
        t === !0 && (this.version++, (this.source.needsUpdate = !0));
      }
      set needsPMREMUpdate(t) {
        t === !0 && this.pmremVersion++;
      }
    };
  An.DEFAULT_IMAGE = null;
  An.DEFAULT_MAPPING = Od;
  An.DEFAULT_ANISOTROPY = 1;
  var Se = class i {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((i.prototype.isVector4 = !0), (this.x = t), (this.y = e), (this.z = n), (this.w = s));
      }
      get width() {
        return this.z;
      }
      set width(t) {
        this.z = t;
      }
      get height() {
        return this.w;
      }
      set height(t) {
        this.w = t;
      }
      set(t, e, n, s) {
        return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setW(t) {
        return ((this.w = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          case 3:
            this.w = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), (this.z = t.z), (this.w = t.w !== void 0 ? t.w : 1), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), (this.z += t.z), (this.w += t.w), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), (this.z += t), (this.w += t), this);
      }
      addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), (this.w = t.w + e.w), this);
      }
      addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), (this.w += t.w * e), this);
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), (this.w -= t.w), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), (this.z -= t), (this.w -= t), this);
      }
      subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), (this.w = t.w - e.w), this);
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), (this.w *= t.w), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t), this);
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = this.w,
          o = t.elements;
        return (
          (this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r),
          (this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r),
          (this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r),
          (this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r),
          this
        );
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), (this.w /= t.w), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      setAxisAngleFromQuaternion(t) {
        this.w = 2 * Math.acos(t.w);
        let e = Math.sqrt(1 - t.w * t.w);
        return (e < 1e-4 ? ((this.x = 1), (this.y = 0), (this.z = 0)) : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)), this);
      }
      setAxisAngleFromRotationMatrix(t) {
        let e,
          n,
          s,
          r,
          a = t.elements,
          c = a[0],
          u = a[4],
          h = a[8],
          d = a[1],
          p = a[5],
          m = a[9],
          x = a[2],
          g = a[6],
          f = a[10];
        if (Math.abs(u - d) < 0.01 && Math.abs(h - x) < 0.01 && Math.abs(m - g) < 0.01) {
          if (Math.abs(u + d) < 0.1 && Math.abs(h + x) < 0.1 && Math.abs(m + g) < 0.1 && Math.abs(c + p + f - 3) < 0.1)
            return (this.set(1, 0, 0, 0), this);
          e = Math.PI;
          let v = (c + 1) / 2,
            b = (p + 1) / 2,
            _ = (f + 1) / 2,
            w = (u + d) / 4,
            R = (h + x) / 4,
            I = (m + g) / 4;
          return (
            v > b && v > _
              ? v < 0.01
                ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
                : ((n = Math.sqrt(v)), (s = w / n), (r = R / n))
              : b > _
                ? b < 0.01
                  ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                  : ((s = Math.sqrt(b)), (n = w / s), (r = I / s))
                : _ < 0.01
                  ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                  : ((r = Math.sqrt(_)), (n = R / r), (s = I / r)),
            this.set(n, s, r, e),
            this
          );
        }
        let y = Math.sqrt((g - m) * (g - m) + (h - x) * (h - x) + (d - u) * (d - u));
        return (
          Math.abs(y) < 0.001 && (y = 1),
          (this.x = (g - m) / y),
          (this.y = (h - x) / y),
          (this.z = (d - u) / y),
          (this.w = Math.acos((c + p + f - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), (this.w = e[15]), this);
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          (this.z = Math.min(this.z, t.z)),
          (this.w = Math.min(this.w, t.w)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          (this.z = Math.max(this.z, t.z)),
          (this.w = Math.max(this.w, t.w)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = de(this.x, t.x, e.x)),
          (this.y = de(this.y, t.y, e.y)),
          (this.z = de(this.z, t.z, e.z)),
          (this.w = de(this.w, t.w, e.w)),
          this
        );
      }
      clampScalar(t, e) {
        return ((this.x = de(this.x, t, e)), (this.y = de(this.y, t, e)), (this.z = de(this.z, t, e)), (this.w = de(this.w, t, e)), this);
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          (this.z += (t.z - this.z) * e),
          (this.w += (t.w - this.w) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          (this.z = t.z + (e.z - t.z) * n),
          (this.w = t.w + (e.w - t.w) * n),
          this
        );
      }
      equals(t) {
        return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
      }
      fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), (this.w = t[e + 3]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), (t[e + 3] = this.w), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), (this.w = t.getW(e)), this);
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), (this.w = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
      }
    },
    Lc = class extends Fs {
      constructor(t = 1, e = 1, n = {}) {
        (super(),
          (n = Object.assign(
            {
              generateMipmaps: !1,
              internalFormat: null,
              minFilter: Sn,
              depthBuffer: !0,
              stencilBuffer: !1,
              resolveDepthBuffer: !0,
              resolveStencilBuffer: !0,
              depthTexture: null,
              samples: 0,
              count: 1,
              depth: 1,
              multiview: !1,
            },
            n,
          )),
          (this.isRenderTarget = !0),
          (this.width = t),
          (this.height = e),
          (this.depth = n.depth),
          (this.scissor = new Se(0, 0, t, e)),
          (this.scissorTest = !1),
          (this.viewport = new Se(0, 0, t, e)));
        let s = { width: t, height: e, depth: n.depth },
          r = new An(s);
        this.textures = [];
        let o = n.count;
        for (let l = 0; l < o; l++)
          ((this.textures[l] = r.clone()), (this.textures[l].isRenderTargetTexture = !0), (this.textures[l].renderTarget = this));
        (this._setTextureOptions(n),
          (this.depthBuffer = n.depthBuffer),
          (this.stencilBuffer = n.stencilBuffer),
          (this.resolveDepthBuffer = n.resolveDepthBuffer),
          (this.resolveStencilBuffer = n.resolveStencilBuffer),
          (this._depthTexture = null),
          (this.depthTexture = n.depthTexture),
          (this.samples = n.samples),
          (this.multiview = n.multiview));
      }
      _setTextureOptions(t = {}) {
        let e = { minFilter: Sn, generateMipmaps: !1, flipY: !1, internalFormat: null };
        (t.mapping !== void 0 && (e.mapping = t.mapping),
          t.wrapS !== void 0 && (e.wrapS = t.wrapS),
          t.wrapT !== void 0 && (e.wrapT = t.wrapT),
          t.wrapR !== void 0 && (e.wrapR = t.wrapR),
          t.magFilter !== void 0 && (e.magFilter = t.magFilter),
          t.minFilter !== void 0 && (e.minFilter = t.minFilter),
          t.format !== void 0 && (e.format = t.format),
          t.type !== void 0 && (e.type = t.type),
          t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy),
          t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
          t.flipY !== void 0 && (e.flipY = t.flipY),
          t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps),
          t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat));
        for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
      }
      get texture() {
        return this.textures[0];
      }
      set texture(t) {
        this.textures[0] = t;
      }
      set depthTexture(t) {
        (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
          t !== null && (t.renderTarget = this),
          (this._depthTexture = t));
      }
      get depthTexture() {
        return this._depthTexture;
      }
      setSize(t, e, n = 1) {
        if (this.width !== t || this.height !== e || this.depth !== n) {
          ((this.width = t), (this.height = e), (this.depth = n));
          for (let s = 0, r = this.textures.length; s < r; s++)
            ((this.textures[s].image.width = t),
              (this.textures[s].image.height = e),
              (this.textures[s].image.depth = n),
              (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1));
          this.dispose();
        }
        (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.width = t.width),
          (this.height = t.height),
          (this.depth = t.depth),
          this.scissor.copy(t.scissor),
          (this.scissorTest = t.scissorTest),
          this.viewport.copy(t.viewport),
          (this.textures.length = 0));
        for (let e = 0, n = t.textures.length; e < n; e++) {
          ((this.textures[e] = t.textures[e].clone()),
            (this.textures[e].isRenderTargetTexture = !0),
            (this.textures[e].renderTarget = this));
          let s = Object.assign({}, t.textures[e].image);
          this.textures[e].source = new Xo(s);
        }
        return (
          (this.depthBuffer = t.depthBuffer),
          (this.stencilBuffer = t.stencilBuffer),
          (this.resolveDepthBuffer = t.resolveDepthBuffer),
          (this.resolveStencilBuffer = t.resolveStencilBuffer),
          t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()),
          (this.samples = t.samples),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    jn = class extends Lc {
      constructor(t = 1, e = 1, n = {}) {
        (super(t, e, n), (this.isWebGLRenderTarget = !0));
      }
    },
    qa = class extends An {
      constructor(t = null, e = 1, n = 1, s = 1) {
        (super(null),
          (this.isDataArrayTexture = !0),
          (this.image = { data: t, width: e, height: n, depth: s }),
          (this.magFilter = Bn),
          (this.minFilter = Bn),
          (this.wrapR = ss),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1),
          (this.layerUpdates = new Set()));
      }
      addLayerUpdate(t) {
        this.layerUpdates.add(t);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
  var $c = class extends An {
    constructor(t = null, e = 1, n = 1, s = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = Bn),
        (this.minFilter = Bn),
        (this.wrapR = ss),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var yi = class {
      constructor(t = new D(1 / 0, 1 / 0, 1 / 0), e = new D(-1 / 0, -1 / 0, -1 / 0)) {
        ((this.isBox3 = !0), (this.min = t), (this.max = e));
      }
      set(t, e) {
        return (this.min.copy(t), this.max.copy(e), this);
      }
      setFromArray(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(Vi.fromArray(t, e));
        return this;
      }
      setFromBufferAttribute(t) {
        this.makeEmpty();
        for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(Vi.fromBufferAttribute(t, e));
        return this;
      }
      setFromPoints(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
        return this;
      }
      setFromCenterAndSize(t, e) {
        let n = Vi.copy(e).multiplyScalar(0.5);
        return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
      }
      setFromObject(t, e = !1) {
        return (this.makeEmpty(), this.expandByObject(t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.min.copy(t.min), this.max.copy(t.max), this);
      }
      makeEmpty() {
        return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
      }
      isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
      }
      getCenter(t) {
        return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(t) {
        return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
      }
      expandByPoint(t) {
        return (this.min.min(t), this.max.max(t), this);
      }
      expandByVector(t) {
        return (this.min.sub(t), this.max.add(t), this);
      }
      expandByScalar(t) {
        return (this.min.addScalar(-t), this.max.addScalar(t), this);
      }
      expandByObject(t, e = !1) {
        t.updateWorldMatrix(!1, !1);
        let n = t.geometry;
        if (n !== void 0) {
          let r = n.getAttribute("position");
          if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
            for (let o = 0, l = r.count; o < l; o++)
              (t.isMesh === !0 ? t.getVertexPosition(o, Vi) : Vi.fromBufferAttribute(r, o),
                Vi.applyMatrix4(t.matrixWorld),
                this.expandByPoint(Vi));
          else
            (t.boundingBox !== void 0
              ? (t.boundingBox === null && t.computeBoundingBox(), ic.copy(t.boundingBox))
              : (n.boundingBox === null && n.computeBoundingBox(), ic.copy(n.boundingBox)),
              ic.applyMatrix4(t.matrixWorld),
              this.union(ic));
        }
        let s = t.children;
        for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], e);
        return this;
      }
      containsPoint(t) {
        return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
      }
      containsBox(t) {
        return (
          this.min.x <= t.min.x &&
          t.max.x <= this.max.x &&
          this.min.y <= t.min.y &&
          t.max.y <= this.max.y &&
          this.min.z <= t.min.z &&
          t.max.z <= this.max.z
        );
      }
      getParameter(t, e) {
        return e.set(
          (t.x - this.min.x) / (this.max.x - this.min.x),
          (t.y - this.min.y) / (this.max.y - this.min.y),
          (t.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(t) {
        return (
          t.max.x >= this.min.x &&
          t.min.x <= this.max.x &&
          t.max.y >= this.min.y &&
          t.min.y <= this.max.y &&
          t.max.z >= this.min.z &&
          t.min.z <= this.max.z
        );
      }
      intersectsSphere(t) {
        return (this.clampPoint(t.center, Vi), Vi.distanceToSquared(t.center) <= t.radius * t.radius);
      }
      intersectsPlane(t) {
        let e, n;
        return (
          t.normal.x > 0
            ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
            : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
          t.normal.y > 0
            ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
            : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
          t.normal.z > 0
            ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
            : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
          e <= -t.constant && n >= -t.constant
        );
      }
      intersectsTriangle(t) {
        if (this.isEmpty()) return !1;
        (this.getCenter(za),
          sc.subVectors(this.max, za),
          So.subVectors(t.a, za),
          Ro.subVectors(t.b, za),
          Ao.subVectors(t.c, za),
          ur.subVectors(Ro, So),
          dr.subVectors(Ao, Ro),
          Nr.subVectors(So, Ao));
        let e = [
          0,
          -ur.z,
          ur.y,
          0,
          -dr.z,
          dr.y,
          0,
          -Nr.z,
          Nr.y,
          ur.z,
          0,
          -ur.x,
          dr.z,
          0,
          -dr.x,
          Nr.z,
          0,
          -Nr.x,
          -ur.y,
          ur.x,
          0,
          -dr.y,
          dr.x,
          0,
          -Nr.y,
          Nr.x,
          0,
        ];
        return !ed(e, So, Ro, Ao, sc) || ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !ed(e, So, Ro, Ao, sc))
          ? !1
          : (rc.crossVectors(ur, dr), (e = [rc.x, rc.y, rc.z]), ed(e, So, Ro, Ao, sc));
      }
      clampPoint(t, e) {
        return e.copy(t).clamp(this.min, this.max);
      }
      distanceToPoint(t) {
        return this.clampPoint(t, Vi).distanceTo(t);
      }
      getBoundingSphere(t) {
        return (this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), (t.radius = this.getSize(Vi).length() * 0.5)), t);
      }
      intersect(t) {
        return (this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this);
      }
      union(t) {
        return (this.min.min(t.min), this.max.max(t.max), this);
      }
      applyMatrix4(t) {
        return this.isEmpty()
          ? this
          : (Ps[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
            Ps[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
            Ps[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
            Ps[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
            Ps[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
            Ps[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
            Ps[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
            Ps[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
            this.setFromPoints(Ps),
            this);
      }
      translate(t) {
        return (this.min.add(t), this.max.add(t), this);
      }
      equals(t) {
        return t.min.equals(this.min) && t.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(t) {
        return (this.min.fromArray(t.min), this.max.fromArray(t.max), this);
      }
    },
    Ps = [new D(), new D(), new D(), new D(), new D(), new D(), new D(), new D()],
    Vi = new D(),
    ic = new yi(),
    So = new D(),
    Ro = new D(),
    Ao = new D(),
    ur = new D(),
    dr = new D(),
    Nr = new D(),
    za = new D(),
    sc = new D(),
    rc = new D(),
    Hr = new D();
  function ed(i, t, e, n, s) {
    for (let r = 0, o = i.length - 3; r <= o; r += 3) {
      Hr.fromArray(i, r);
      let l = s.x * Math.abs(Hr.x) + s.y * Math.abs(Hr.y) + s.z * Math.abs(Hr.z),
        a = t.dot(Hr),
        c = e.dot(Hr),
        u = n.dot(Hr);
      if (Math.max(-Math.max(a, c, u), Math.min(a, c, u)) > l) return !1;
    }
    return !0;
  }
  var jx = new yi(),
    ka = new D(),
    nd = new D(),
    Kn = class {
      constructor(t = new D(), e = -1) {
        ((this.isSphere = !0), (this.center = t), (this.radius = e));
      }
      set(t, e) {
        return (this.center.copy(t), (this.radius = e), this);
      }
      setFromPoints(t, e) {
        let n = this.center;
        e !== void 0 ? n.copy(e) : jx.setFromPoints(t).getCenter(n);
        let s = 0;
        for (let r = 0, o = t.length; r < o; r++) s = Math.max(s, n.distanceToSquared(t[r]));
        return ((this.radius = Math.sqrt(s)), this);
      }
      copy(t) {
        return (this.center.copy(t.center), (this.radius = t.radius), this);
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
      }
      containsPoint(t) {
        return t.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(t) {
        return t.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(t) {
        let e = this.radius + t.radius;
        return t.center.distanceToSquared(this.center) <= e * e;
      }
      intersectsBox(t) {
        return t.intersectsSphere(this);
      }
      intersectsPlane(t) {
        return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(t, e) {
        let n = this.center.distanceToSquared(t);
        return (
          e.copy(t),
          n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)),
          e
        );
      }
      getBoundingBox(t) {
        return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
      }
      applyMatrix4(t) {
        return (this.center.applyMatrix4(t), (this.radius = this.radius * t.getMaxScaleOnAxis()), this);
      }
      translate(t) {
        return (this.center.add(t), this);
      }
      expandByPoint(t) {
        if (this.isEmpty()) return (this.center.copy(t), (this.radius = 0), this);
        ka.subVectors(t, this.center);
        let e = ka.lengthSq();
        if (e > this.radius * this.radius) {
          let n = Math.sqrt(e),
            s = (n - this.radius) * 0.5;
          (this.center.addScaledVector(ka, s / n), (this.radius += s));
        }
        return this;
      }
      union(t) {
        return t.isEmpty()
          ? this
          : this.isEmpty()
            ? (this.copy(t), this)
            : (this.center.equals(t.center) === !0
                ? (this.radius = Math.max(this.radius, t.radius))
                : (nd.subVectors(t.center, this.center).setLength(t.radius),
                  this.expandByPoint(ka.copy(t.center).add(nd)),
                  this.expandByPoint(ka.copy(t.center).sub(nd))),
              this);
      }
      equals(t) {
        return t.center.equals(this.center) && t.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
      }
      fromJSON(t) {
        return ((this.radius = t.radius), this.center.fromArray(t.center), this);
      }
    },
    Cs = new D(),
    id = new D(),
    oc = new D(),
    fr = new D(),
    sd = new D(),
    ac = new D(),
    rd = new D(),
    Wr = class {
      constructor(t = new D(), e = new D(0, 0, -1)) {
        ((this.origin = t), (this.direction = e));
      }
      set(t, e) {
        return (this.origin.copy(t), this.direction.copy(e), this);
      }
      copy(t) {
        return (this.origin.copy(t.origin), this.direction.copy(t.direction), this);
      }
      at(t, e) {
        return e.copy(this.origin).addScaledVector(this.direction, t);
      }
      lookAt(t) {
        return (this.direction.copy(t).sub(this.origin).normalize(), this);
      }
      recast(t) {
        return (this.origin.copy(this.at(t, Cs)), this);
      }
      closestPointToPoint(t, e) {
        e.subVectors(t, this.origin);
        let n = e.dot(this.direction);
        return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(t) {
        return Math.sqrt(this.distanceSqToPoint(t));
      }
      distanceSqToPoint(t) {
        let e = Cs.subVectors(t, this.origin).dot(this.direction);
        return e < 0
          ? this.origin.distanceToSquared(t)
          : (Cs.copy(this.origin).addScaledVector(this.direction, e), Cs.distanceToSquared(t));
      }
      distanceSqToSegment(t, e, n, s) {
        (id.copy(t).add(e).multiplyScalar(0.5), oc.copy(e).sub(t).normalize(), fr.copy(this.origin).sub(id));
        let r = t.distanceTo(e) * 0.5,
          o = -this.direction.dot(oc),
          l = fr.dot(this.direction),
          a = -fr.dot(oc),
          c = fr.lengthSq(),
          u = Math.abs(1 - o * o),
          h,
          d,
          p,
          m;
        if (u > 0)
          if (((h = o * a - l), (d = o * l - a), (m = r * u), h >= 0))
            if (d >= -m)
              if (d <= m) {
                let x = 1 / u;
                ((h *= x), (d *= x), (p = h * (h + o * d + 2 * l) + d * (o * h + d + 2 * a) + c));
              } else ((d = r), (h = Math.max(0, -(o * d + l))), (p = -h * h + d * (d + 2 * a) + c));
            else ((d = -r), (h = Math.max(0, -(o * d + l))), (p = -h * h + d * (d + 2 * a) + c));
          else
            d <= -m
              ? ((h = Math.max(0, -(-o * r + l))), (d = h > 0 ? -r : Math.min(Math.max(-r, -a), r)), (p = -h * h + d * (d + 2 * a) + c))
              : d <= m
                ? ((h = 0), (d = Math.min(Math.max(-r, -a), r)), (p = d * (d + 2 * a) + c))
                : ((h = Math.max(0, -(o * r + l))), (d = h > 0 ? r : Math.min(Math.max(-r, -a), r)), (p = -h * h + d * (d + 2 * a) + c));
        else ((d = o > 0 ? -r : r), (h = Math.max(0, -(o * d + l))), (p = -h * h + d * (d + 2 * a) + c));
        return (n && n.copy(this.origin).addScaledVector(this.direction, h), s && s.copy(id).addScaledVector(oc, d), p);
      }
      intersectSphere(t, e) {
        Cs.subVectors(t.center, this.origin);
        let n = Cs.dot(this.direction),
          s = Cs.dot(Cs) - n * n,
          r = t.radius * t.radius;
        if (s > r) return null;
        let o = Math.sqrt(r - s),
          l = n - o,
          a = n + o;
        return a < 0 ? null : l < 0 ? this.at(a, e) : this.at(l, e);
      }
      intersectsSphere(t) {
        return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
      }
      distanceToPlane(t) {
        let e = t.normal.dot(this.direction);
        if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(t.normal) + t.constant) / e;
        return n >= 0 ? n : null;
      }
      intersectPlane(t, e) {
        let n = this.distanceToPlane(t);
        return n === null ? null : this.at(n, e);
      }
      intersectsPlane(t) {
        let e = t.distanceToPoint(this.origin);
        return e === 0 || t.normal.dot(this.direction) * e < 0;
      }
      intersectBox(t, e) {
        let n,
          s,
          r,
          o,
          l,
          a,
          c = 1 / this.direction.x,
          u = 1 / this.direction.y,
          h = 1 / this.direction.z,
          d = this.origin;
        return (
          c >= 0 ? ((n = (t.min.x - d.x) * c), (s = (t.max.x - d.x) * c)) : ((n = (t.max.x - d.x) * c), (s = (t.min.x - d.x) * c)),
          u >= 0 ? ((r = (t.min.y - d.y) * u), (o = (t.max.y - d.y) * u)) : ((r = (t.max.y - d.y) * u), (o = (t.min.y - d.y) * u)),
          n > o ||
          r > s ||
          ((r > n || isNaN(n)) && (n = r),
          (o < s || isNaN(s)) && (s = o),
          h >= 0 ? ((l = (t.min.z - d.z) * h), (a = (t.max.z - d.z) * h)) : ((l = (t.max.z - d.z) * h), (a = (t.min.z - d.z) * h)),
          n > a || l > s) ||
          ((l > n || n !== n) && (n = l), (a < s || s !== s) && (s = a), s < 0)
            ? null
            : this.at(n >= 0 ? n : s, e)
        );
      }
      intersectsBox(t) {
        return this.intersectBox(t, Cs) !== null;
      }
      intersectTriangle(t, e, n, s, r) {
        (sd.subVectors(e, t), ac.subVectors(n, t), rd.crossVectors(sd, ac));
        let o = this.direction.dot(rd),
          l;
        if (o > 0) {
          if (s) return null;
          l = 1;
        } else if (o < 0) ((l = -1), (o = -o));
        else return null;
        fr.subVectors(this.origin, t);
        let a = l * this.direction.dot(ac.crossVectors(fr, ac));
        if (a < 0) return null;
        let c = l * this.direction.dot(sd.cross(fr));
        if (c < 0 || a + c > o) return null;
        let u = -l * fr.dot(rd);
        return u < 0 ? null : this.at(u / o, r);
      }
      applyMatrix4(t) {
        return (this.origin.applyMatrix4(t), this.direction.transformDirection(t), this);
      }
      equals(t) {
        return t.origin.equals(this.origin) && t.direction.equals(this.direction);
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    qt = class i {
      constructor(t, e, n, s, r, o, l, a, c, u, h, d, p, m, x, g) {
        ((i.prototype.isMatrix4 = !0),
          (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          t !== void 0 && this.set(t, e, n, s, r, o, l, a, c, u, h, d, p, m, x, g));
      }
      set(t, e, n, s, r, o, l, a, c, u, h, d, p, m, x, g) {
        let f = this.elements;
        return (
          (f[0] = t),
          (f[4] = e),
          (f[8] = n),
          (f[12] = s),
          (f[1] = r),
          (f[5] = o),
          (f[9] = l),
          (f[13] = a),
          (f[2] = c),
          (f[6] = u),
          (f[10] = h),
          (f[14] = d),
          (f[3] = p),
          (f[7] = m),
          (f[11] = x),
          (f[15] = g),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      clone() {
        return new i().fromArray(this.elements);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          (e[9] = n[9]),
          (e[10] = n[10]),
          (e[11] = n[11]),
          (e[12] = n[12]),
          (e[13] = n[13]),
          (e[14] = n[14]),
          (e[15] = n[15]),
          this
        );
      }
      copyPosition(t) {
        let e = this.elements,
          n = t.elements;
        return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
      }
      setFromMatrix3(t) {
        let e = t.elements;
        return (this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this);
      }
      extractBasis(t, e, n) {
        return (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
      }
      makeBasis(t, e, n) {
        return (this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this);
      }
      extractRotation(t) {
        let e = this.elements,
          n = t.elements,
          s = 1 / Io.setFromMatrixColumn(t, 0).length(),
          r = 1 / Io.setFromMatrixColumn(t, 1).length(),
          o = 1 / Io.setFromMatrixColumn(t, 2).length();
        return (
          (e[0] = n[0] * s),
          (e[1] = n[1] * s),
          (e[2] = n[2] * s),
          (e[3] = 0),
          (e[4] = n[4] * r),
          (e[5] = n[5] * r),
          (e[6] = n[6] * r),
          (e[7] = 0),
          (e[8] = n[8] * o),
          (e[9] = n[9] * o),
          (e[10] = n[10] * o),
          (e[11] = 0),
          (e[12] = 0),
          (e[13] = 0),
          (e[14] = 0),
          (e[15] = 1),
          this
        );
      }
      makeRotationFromEuler(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z,
          o = Math.cos(n),
          l = Math.sin(n),
          a = Math.cos(s),
          c = Math.sin(s),
          u = Math.cos(r),
          h = Math.sin(r);
        if (t.order === "XYZ") {
          let d = o * u,
            p = o * h,
            m = l * u,
            x = l * h;
          ((e[0] = a * u),
            (e[4] = -a * h),
            (e[8] = c),
            (e[1] = p + m * c),
            (e[5] = d - x * c),
            (e[9] = -l * a),
            (e[2] = x - d * c),
            (e[6] = m + p * c),
            (e[10] = o * a));
        } else if (t.order === "YXZ") {
          let d = a * u,
            p = a * h,
            m = c * u,
            x = c * h;
          ((e[0] = d + x * l),
            (e[4] = m * l - p),
            (e[8] = o * c),
            (e[1] = o * h),
            (e[5] = o * u),
            (e[9] = -l),
            (e[2] = p * l - m),
            (e[6] = x + d * l),
            (e[10] = o * a));
        } else if (t.order === "ZXY") {
          let d = a * u,
            p = a * h,
            m = c * u,
            x = c * h;
          ((e[0] = d - x * l),
            (e[4] = -o * h),
            (e[8] = m + p * l),
            (e[1] = p + m * l),
            (e[5] = o * u),
            (e[9] = x - d * l),
            (e[2] = -o * c),
            (e[6] = l),
            (e[10] = o * a));
        } else if (t.order === "ZYX") {
          let d = o * u,
            p = o * h,
            m = l * u,
            x = l * h;
          ((e[0] = a * u),
            (e[4] = m * c - p),
            (e[8] = d * c + x),
            (e[1] = a * h),
            (e[5] = x * c + d),
            (e[9] = p * c - m),
            (e[2] = -c),
            (e[6] = l * a),
            (e[10] = o * a));
        } else if (t.order === "YZX") {
          let d = o * a,
            p = o * c,
            m = l * a,
            x = l * c;
          ((e[0] = a * u),
            (e[4] = x - d * h),
            (e[8] = m * h + p),
            (e[1] = h),
            (e[5] = o * u),
            (e[9] = -l * u),
            (e[2] = -c * u),
            (e[6] = p * h + m),
            (e[10] = d - x * h));
        } else if (t.order === "XZY") {
          let d = o * a,
            p = o * c,
            m = l * a,
            x = l * c;
          ((e[0] = a * u),
            (e[4] = -h),
            (e[8] = c * u),
            (e[1] = d * h + x),
            (e[5] = o * u),
            (e[9] = p * h - m),
            (e[2] = m * h - p),
            (e[6] = l * u),
            (e[10] = x * h + d));
        }
        return ((e[3] = 0), (e[7] = 0), (e[11] = 0), (e[12] = 0), (e[13] = 0), (e[14] = 0), (e[15] = 1), this);
      }
      makeRotationFromQuaternion(t) {
        return this.compose(Kx, t, Wx);
      }
      lookAt(t, e, n) {
        let s = this.elements;
        return (
          gi.subVectors(t, e),
          gi.lengthSq() === 0 && (gi.z = 1),
          gi.normalize(),
          pr.crossVectors(n, gi),
          pr.lengthSq() === 0 && (Math.abs(n.z) === 1 ? (gi.x += 1e-4) : (gi.z += 1e-4), gi.normalize(), pr.crossVectors(n, gi)),
          pr.normalize(),
          lc.crossVectors(gi, pr),
          (s[0] = pr.x),
          (s[4] = lc.x),
          (s[8] = gi.x),
          (s[1] = pr.y),
          (s[5] = lc.y),
          (s[9] = gi.y),
          (s[2] = pr.z),
          (s[6] = lc.z),
          (s[10] = gi.z),
          this
        );
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          o = n[0],
          l = n[4],
          a = n[8],
          c = n[12],
          u = n[1],
          h = n[5],
          d = n[9],
          p = n[13],
          m = n[2],
          x = n[6],
          g = n[10],
          f = n[14],
          y = n[3],
          v = n[7],
          b = n[11],
          _ = n[15],
          w = s[0],
          R = s[4],
          I = s[8],
          T = s[12],
          M = s[1],
          A = s[5],
          k = s[9],
          U = s[13],
          C = s[2],
          F = s[6],
          P = s[10],
          H = s[14],
          L = s[3],
          z = s[7],
          O = s[11],
          q = s[15];
        return (
          (r[0] = o * w + l * M + a * C + c * L),
          (r[4] = o * R + l * A + a * F + c * z),
          (r[8] = o * I + l * k + a * P + c * O),
          (r[12] = o * T + l * U + a * H + c * q),
          (r[1] = u * w + h * M + d * C + p * L),
          (r[5] = u * R + h * A + d * F + p * z),
          (r[9] = u * I + h * k + d * P + p * O),
          (r[13] = u * T + h * U + d * H + p * q),
          (r[2] = m * w + x * M + g * C + f * L),
          (r[6] = m * R + x * A + g * F + f * z),
          (r[10] = m * I + x * k + g * P + f * O),
          (r[14] = m * T + x * U + g * H + f * q),
          (r[3] = y * w + v * M + b * C + _ * L),
          (r[7] = y * R + v * A + b * F + _ * z),
          (r[11] = y * I + v * k + b * P + _ * O),
          (r[15] = y * T + v * U + b * H + _ * q),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return (
          (e[0] *= t),
          (e[4] *= t),
          (e[8] *= t),
          (e[12] *= t),
          (e[1] *= t),
          (e[5] *= t),
          (e[9] *= t),
          (e[13] *= t),
          (e[2] *= t),
          (e[6] *= t),
          (e[10] *= t),
          (e[14] *= t),
          (e[3] *= t),
          (e[7] *= t),
          (e[11] *= t),
          (e[15] *= t),
          this
        );
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[4],
          s = t[8],
          r = t[12],
          o = t[1],
          l = t[5],
          a = t[9],
          c = t[13],
          u = t[2],
          h = t[6],
          d = t[10],
          p = t[14],
          m = t[3],
          x = t[7],
          g = t[11],
          f = t[15];
        return (
          m * (+r * a * h - s * c * h - r * l * d + n * c * d + s * l * p - n * a * p) +
          x * (+e * a * p - e * c * d + r * o * d - s * o * p + s * c * u - r * a * u) +
          g * (+e * c * h - e * l * p - r * o * h + n * o * p + r * l * u - n * c * u) +
          f * (-s * l * u - e * a * h + e * l * d + s * o * h - n * o * d + n * a * u)
        );
      }
      transpose() {
        let t = this.elements,
          e;
        return (
          (e = t[1]),
          (t[1] = t[4]),
          (t[4] = e),
          (e = t[2]),
          (t[2] = t[8]),
          (t[8] = e),
          (e = t[6]),
          (t[6] = t[9]),
          (t[9] = e),
          (e = t[3]),
          (t[3] = t[12]),
          (t[12] = e),
          (e = t[7]),
          (t[7] = t[13]),
          (t[13] = e),
          (e = t[11]),
          (t[11] = t[14]),
          (t[14] = e),
          this
        );
      }
      setPosition(t, e, n) {
        let s = this.elements;
        return (t.isVector3 ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z)) : ((s[12] = t), (s[13] = e), (s[14] = n)), this);
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          l = t[5],
          a = t[6],
          c = t[7],
          u = t[8],
          h = t[9],
          d = t[10],
          p = t[11],
          m = t[12],
          x = t[13],
          g = t[14],
          f = t[15],
          y = h * g * c - x * d * c + x * a * p - l * g * p - h * a * f + l * d * f,
          v = m * d * c - u * g * c - m * a * p + o * g * p + u * a * f - o * d * f,
          b = u * x * c - m * h * c + m * l * p - o * x * p - u * l * f + o * h * f,
          _ = m * h * a - u * x * a - m * l * d + o * x * d + u * l * g - o * h * g,
          w = e * y + n * v + s * b + r * _;
        if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let R = 1 / w;
        return (
          (t[0] = y * R),
          (t[1] = (x * d * r - h * g * r - x * s * p + n * g * p + h * s * f - n * d * f) * R),
          (t[2] = (l * g * r - x * a * r + x * s * c - n * g * c - l * s * f + n * a * f) * R),
          (t[3] = (h * a * r - l * d * r - h * s * c + n * d * c + l * s * p - n * a * p) * R),
          (t[4] = v * R),
          (t[5] = (u * g * r - m * d * r + m * s * p - e * g * p - u * s * f + e * d * f) * R),
          (t[6] = (m * a * r - o * g * r - m * s * c + e * g * c + o * s * f - e * a * f) * R),
          (t[7] = (o * d * r - u * a * r + u * s * c - e * d * c - o * s * p + e * a * p) * R),
          (t[8] = b * R),
          (t[9] = (m * h * r - u * x * r - m * n * p + e * x * p + u * n * f - e * h * f) * R),
          (t[10] = (o * x * r - m * l * r + m * n * c - e * x * c - o * n * f + e * l * f) * R),
          (t[11] = (u * l * r - o * h * r - u * n * c + e * h * c + o * n * p - e * l * p) * R),
          (t[12] = _ * R),
          (t[13] = (u * x * s - m * h * s + m * n * d - e * x * d - u * n * g + e * h * g) * R),
          (t[14] = (m * l * s - o * x * s - m * n * a + e * x * a + o * n * g - e * l * g) * R),
          (t[15] = (o * h * s - u * l * s + u * n * a - e * h * a - o * n * d + e * l * d) * R),
          this
        );
      }
      scale(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z;
        return (
          (e[0] *= n),
          (e[4] *= s),
          (e[8] *= r),
          (e[1] *= n),
          (e[5] *= s),
          (e[9] *= r),
          (e[2] *= n),
          (e[6] *= s),
          (e[10] *= r),
          (e[3] *= n),
          (e[7] *= s),
          (e[11] *= r),
          this
        );
      }
      getMaxScaleOnAxis() {
        let t = this.elements,
          e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
          n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
          s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
        return Math.sqrt(Math.max(e, n, s));
      }
      makeTranslation(t, e, n) {
        return (
          t.isVector3
            ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this);
      }
      makeRotationY(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this);
      }
      makeRotationZ(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      makeRotationAxis(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = 1 - n,
          o = t.x,
          l = t.y,
          a = t.z,
          c = r * o,
          u = r * l;
        return (
          this.set(
            c * o + n,
            c * l - s * a,
            c * a + s * l,
            0,
            c * l + s * a,
            u * l + n,
            u * a - s * o,
            0,
            c * a - s * l,
            u * a + s * o,
            r * a * a + n,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(t, e, n) {
        return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
      }
      makeShear(t, e, n, s, r, o) {
        return (this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this);
      }
      compose(t, e, n) {
        let s = this.elements,
          r = e._x,
          o = e._y,
          l = e._z,
          a = e._w,
          c = r + r,
          u = o + o,
          h = l + l,
          d = r * c,
          p = r * u,
          m = r * h,
          x = o * u,
          g = o * h,
          f = l * h,
          y = a * c,
          v = a * u,
          b = a * h,
          _ = n.x,
          w = n.y,
          R = n.z;
        return (
          (s[0] = (1 - (x + f)) * _),
          (s[1] = (p + b) * _),
          (s[2] = (m - v) * _),
          (s[3] = 0),
          (s[4] = (p - b) * w),
          (s[5] = (1 - (d + f)) * w),
          (s[6] = (g + y) * w),
          (s[7] = 0),
          (s[8] = (m + v) * R),
          (s[9] = (g - y) * R),
          (s[10] = (1 - (d + x)) * R),
          (s[11] = 0),
          (s[12] = t.x),
          (s[13] = t.y),
          (s[14] = t.z),
          (s[15] = 1),
          this
        );
      }
      decompose(t, e, n) {
        let s = this.elements,
          r = Io.set(s[0], s[1], s[2]).length(),
          o = Io.set(s[4], s[5], s[6]).length(),
          l = Io.set(s[8], s[9], s[10]).length();
        (this.determinant() < 0 && (r = -r), (t.x = s[12]), (t.y = s[13]), (t.z = s[14]), Oi.copy(this));
        let c = 1 / r,
          u = 1 / o,
          h = 1 / l;
        return (
          (Oi.elements[0] *= c),
          (Oi.elements[1] *= c),
          (Oi.elements[2] *= c),
          (Oi.elements[4] *= u),
          (Oi.elements[5] *= u),
          (Oi.elements[6] *= u),
          (Oi.elements[8] *= h),
          (Oi.elements[9] *= h),
          (Oi.elements[10] *= h),
          e.setFromRotationMatrix(Oi),
          (n.x = r),
          (n.y = o),
          (n.z = l),
          this
        );
      }
      makePerspective(t, e, n, s, r, o, l = Gi, a = !1) {
        let c = this.elements,
          u = (2 * r) / (e - t),
          h = (2 * r) / (n - s),
          d = (e + t) / (e - t),
          p = (n + s) / (n - s),
          m,
          x;
        if (a) ((m = r / (o - r)), (x = (o * r) / (o - r)));
        else if (l === Gi) ((m = -(o + r) / (o - r)), (x = (-2 * o * r) / (o - r)));
        else if (l === Wa) ((m = -o / (o - r)), (x = (-o * r) / (o - r)));
        else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + l);
        return (
          (c[0] = u),
          (c[4] = 0),
          (c[8] = d),
          (c[12] = 0),
          (c[1] = 0),
          (c[5] = h),
          (c[9] = p),
          (c[13] = 0),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = m),
          (c[14] = x),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = -1),
          (c[15] = 0),
          this
        );
      }
      makeOrthographic(t, e, n, s, r, o, l = Gi, a = !1) {
        let c = this.elements,
          u = 2 / (e - t),
          h = 2 / (n - s),
          d = -(e + t) / (e - t),
          p = -(n + s) / (n - s),
          m,
          x;
        if (a) ((m = 1 / (o - r)), (x = o / (o - r)));
        else if (l === Gi) ((m = -2 / (o - r)), (x = -(o + r) / (o - r)));
        else if (l === Wa) ((m = -1 / (o - r)), (x = -r / (o - r)));
        else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + l);
        return (
          (c[0] = u),
          (c[4] = 0),
          (c[8] = 0),
          (c[12] = d),
          (c[1] = 0),
          (c[5] = h),
          (c[9] = 0),
          (c[13] = p),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = m),
          (c[14] = x),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = 0),
          (c[15] = 1),
          this
        );
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          (t[e + 9] = n[9]),
          (t[e + 10] = n[10]),
          (t[e + 11] = n[11]),
          (t[e + 12] = n[12]),
          (t[e + 13] = n[13]),
          (t[e + 14] = n[14]),
          (t[e + 15] = n[15]),
          t
        );
      }
    },
    Io = new D(),
    Oi = new qt(),
    Kx = new D(0, 0, 0),
    Wx = new D(1, 1, 1),
    pr = new D(),
    lc = new D(),
    gi = new D(),
    x0 = new qt(),
    y0 = new ln(),
    Vn = class i {
      constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
        ((this.isEuler = !0), (this._x = t), (this._y = e), (this._z = n), (this._order = s));
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get order() {
        return this._order;
      }
      set order(t) {
        ((this._order = t), this._onChangeCallback());
      }
      set(t, e, n, s = this._order) {
        return ((this._x = t), (this._y = e), (this._z = n), (this._order = s), this._onChangeCallback(), this);
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(t) {
        return ((this._x = t._x), (this._y = t._y), (this._z = t._z), (this._order = t._order), this._onChangeCallback(), this);
      }
      setFromRotationMatrix(t, e = this._order, n = !0) {
        let s = t.elements,
          r = s[0],
          o = s[4],
          l = s[8],
          a = s[1],
          c = s[5],
          u = s[9],
          h = s[2],
          d = s[6],
          p = s[10];
        switch (e) {
          case "XYZ":
            ((this._y = Math.asin(de(l, -1, 1))),
              Math.abs(l) < 0.9999999
                ? ((this._x = Math.atan2(-u, p)), (this._z = Math.atan2(-o, r)))
                : ((this._x = Math.atan2(d, c)), (this._z = 0)));
            break;
          case "YXZ":
            ((this._x = Math.asin(-de(u, -1, 1))),
              Math.abs(u) < 0.9999999
                ? ((this._y = Math.atan2(l, p)), (this._z = Math.atan2(a, c)))
                : ((this._y = Math.atan2(-h, r)), (this._z = 0)));
            break;
          case "ZXY":
            ((this._x = Math.asin(de(d, -1, 1))),
              Math.abs(d) < 0.9999999
                ? ((this._y = Math.atan2(-h, p)), (this._z = Math.atan2(-o, c)))
                : ((this._y = 0), (this._z = Math.atan2(a, r))));
            break;
          case "ZYX":
            ((this._y = Math.asin(-de(h, -1, 1))),
              Math.abs(h) < 0.9999999
                ? ((this._x = Math.atan2(d, p)), (this._z = Math.atan2(a, r)))
                : ((this._x = 0), (this._z = Math.atan2(-o, c))));
            break;
          case "YZX":
            ((this._z = Math.asin(de(a, -1, 1))),
              Math.abs(a) < 0.9999999
                ? ((this._x = Math.atan2(-u, c)), (this._y = Math.atan2(-h, r)))
                : ((this._x = 0), (this._y = Math.atan2(l, p))));
            break;
          case "XZY":
            ((this._z = Math.asin(-de(o, -1, 1))),
              Math.abs(o) < 0.9999999
                ? ((this._x = Math.atan2(d, c)), (this._y = Math.atan2(l, r)))
                : ((this._x = Math.atan2(-u, p)), (this._y = 0)));
            break;
          default:
            console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
        }
        return ((this._order = e), n === !0 && this._onChangeCallback(), this);
      }
      setFromQuaternion(t, e, n) {
        return (x0.makeRotationFromQuaternion(t), this.setFromRotationMatrix(x0, e, n));
      }
      setFromVector3(t, e = this._order) {
        return this.set(t.x, t.y, t.z, e);
      }
      reorder(t) {
        return (y0.setFromEuler(this), this.setFromQuaternion(y0, t));
      }
      equals(t) {
        return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
      }
      fromArray(t) {
        return (
          (this._x = t[0]),
          (this._y = t[1]),
          (this._z = t[2]),
          t[3] !== void 0 && (this._order = t[3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this._x), (t[e + 1] = this._y), (t[e + 2] = this._z), (t[e + 3] = this._order), t);
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
      }
    };
  Vn.DEFAULT_ORDER = "XYZ";
  var Za = class {
      constructor() {
        this.mask = 1;
      }
      set(t) {
        this.mask = ((1 << t) | 0) >>> 0;
      }
      enable(t) {
        this.mask |= (1 << t) | 0;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(t) {
        this.mask ^= (1 << t) | 0;
      }
      disable(t) {
        this.mask &= ~((1 << t) | 0);
      }
      disableAll() {
        this.mask = 0;
      }
      test(t) {
        return (this.mask & t.mask) !== 0;
      }
      isEnabled(t) {
        return (this.mask & ((1 << t) | 0)) !== 0;
      }
    },
    qx = 0,
    v0 = new D(),
    Uo = new ln(),
    Ls = new qt(),
    cc = new D(),
    Fa = new D(),
    Zx = new D(),
    Qx = new ln(),
    b0 = new D(1, 0, 0),
    _0 = new D(0, 1, 0),
    M0 = new D(0, 0, 1),
    w0 = { type: "added" },
    Yx = { type: "removed" },
    Po = { type: "childadded", child: null },
    od = { type: "childremoved", child: null },
    Re = class i extends Fs {
      constructor() {
        (super(),
          (this.isObject3D = !0),
          Object.defineProperty(this, "id", { value: qx++ }),
          (this.uuid = ji()),
          (this.name = ""),
          (this.type = "Object3D"),
          (this.parent = null),
          (this.children = []),
          (this.up = i.DEFAULT_UP.clone()));
        let t = new D(),
          e = new Vn(),
          n = new ln(),
          s = new D(1, 1, 1);
        function r() {
          n.setFromEuler(e, !1);
        }
        function o() {
          e.setFromQuaternion(n, void 0, !1);
        }
        (e._onChange(r),
          n._onChange(o),
          Object.defineProperties(this, {
            position: { configurable: !0, enumerable: !0, value: t },
            rotation: { configurable: !0, enumerable: !0, value: e },
            quaternion: { configurable: !0, enumerable: !0, value: n },
            scale: { configurable: !0, enumerable: !0, value: s },
            modelViewMatrix: { value: new qt() },
            normalMatrix: { value: new le() },
          }),
          (this.matrix = new qt()),
          (this.matrixWorld = new qt()),
          (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
          (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
          (this.matrixWorldNeedsUpdate = !1),
          (this.layers = new Za()),
          (this.visible = !0),
          (this.castShadow = !1),
          (this.receiveShadow = !1),
          (this.frustumCulled = !0),
          (this.renderOrder = 0),
          (this.animations = []),
          (this.customDepthMaterial = void 0),
          (this.customDistanceMaterial = void 0),
          (this.userData = {}));
      }
      onBeforeShadow() {}
      onAfterShadow() {}
      onBeforeRender() {}
      onAfterRender() {}
      applyMatrix4(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          this.matrix.premultiply(t),
          this.matrix.decompose(this.position, this.quaternion, this.scale));
      }
      applyQuaternion(t) {
        return (this.quaternion.premultiply(t), this);
      }
      setRotationFromAxisAngle(t, e) {
        this.quaternion.setFromAxisAngle(t, e);
      }
      setRotationFromEuler(t) {
        this.quaternion.setFromEuler(t, !0);
      }
      setRotationFromMatrix(t) {
        this.quaternion.setFromRotationMatrix(t);
      }
      setRotationFromQuaternion(t) {
        this.quaternion.copy(t);
      }
      rotateOnAxis(t, e) {
        return (Uo.setFromAxisAngle(t, e), this.quaternion.multiply(Uo), this);
      }
      rotateOnWorldAxis(t, e) {
        return (Uo.setFromAxisAngle(t, e), this.quaternion.premultiply(Uo), this);
      }
      rotateX(t) {
        return this.rotateOnAxis(b0, t);
      }
      rotateY(t) {
        return this.rotateOnAxis(_0, t);
      }
      rotateZ(t) {
        return this.rotateOnAxis(M0, t);
      }
      translateOnAxis(t, e) {
        return (v0.copy(t).applyQuaternion(this.quaternion), this.position.add(v0.multiplyScalar(e)), this);
      }
      translateX(t) {
        return this.translateOnAxis(b0, t);
      }
      translateY(t) {
        return this.translateOnAxis(_0, t);
      }
      translateZ(t) {
        return this.translateOnAxis(M0, t);
      }
      localToWorld(t) {
        return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld));
      }
      worldToLocal(t) {
        return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(Ls.copy(this.matrixWorld).invert()));
      }
      lookAt(t, e, n) {
        t.isVector3 ? cc.copy(t) : cc.set(t, e, n);
        let s = this.parent;
        (this.updateWorldMatrix(!0, !1),
          Fa.setFromMatrixPosition(this.matrixWorld),
          this.isCamera || this.isLight ? Ls.lookAt(Fa, cc, this.up) : Ls.lookAt(cc, Fa, this.up),
          this.quaternion.setFromRotationMatrix(Ls),
          s && (Ls.extractRotation(s.matrixWorld), Uo.setFromRotationMatrix(Ls), this.quaternion.premultiply(Uo.invert())));
      }
      add(t) {
        if (arguments.length > 1) {
          for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
          return this;
        }
        return t === this
          ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this)
          : (t && t.isObject3D
              ? (t.removeFromParent(),
                (t.parent = this),
                this.children.push(t),
                t.dispatchEvent(w0),
                (Po.child = t),
                this.dispatchEvent(Po),
                (Po.child = null))
              : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t),
            this);
      }
      remove(t) {
        if (arguments.length > 1) {
          for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
          return this;
        }
        let e = this.children.indexOf(t);
        return (
          e !== -1 &&
            ((t.parent = null), this.children.splice(e, 1), t.dispatchEvent(Yx), (od.child = t), this.dispatchEvent(od), (od.child = null)),
          this
        );
      }
      removeFromParent() {
        let t = this.parent;
        return (t !== null && t.remove(this), this);
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          Ls.copy(this.matrixWorld).invert(),
          t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Ls.multiply(t.parent.matrixWorld)),
          t.applyMatrix4(Ls),
          t.removeFromParent(),
          (t.parent = this),
          this.children.push(t),
          t.updateWorldMatrix(!1, !0),
          t.dispatchEvent(w0),
          (Po.child = t),
          this.dispatchEvent(Po),
          (Po.child = null),
          this
        );
      }
      getObjectById(t) {
        return this.getObjectByProperty("id", t);
      }
      getObjectByName(t) {
        return this.getObjectByProperty("name", t);
      }
      getObjectByProperty(t, e) {
        if (this[t] === e) return this;
        for (let n = 0, s = this.children.length; n < s; n++) {
          let o = this.children[n].getObjectByProperty(t, e);
          if (o !== void 0) return o;
        }
      }
      getObjectsByProperty(t, e, n = []) {
        this[t] === e && n.push(this);
        let s = this.children;
        for (let r = 0, o = s.length; r < o; r++) s[r].getObjectsByProperty(t, e, n);
        return n;
      }
      getWorldPosition(t) {
        return (this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld));
      }
      getWorldQuaternion(t) {
        return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fa, t, Zx), t);
      }
      getWorldScale(t) {
        return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fa, Qx, t), t);
      }
      getWorldDirection(t) {
        this.updateWorldMatrix(!0, !1);
        let e = this.matrixWorld.elements;
        return t.set(e[8], e[9], e[10]).normalize();
      }
      raycast() {}
      traverse(t) {
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
      }
      traverseVisible(t) {
        if (this.visible === !1) return;
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
      }
      traverseAncestors(t) {
        let e = this.parent;
        e !== null && (t(e), e.traverseAncestors(t));
      }
      updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale), (this.matrixWorldNeedsUpdate = !0));
      }
      updateMatrixWorld(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          (this.matrixWorldNeedsUpdate || t) &&
            (this.matrixWorldAutoUpdate === !0 &&
              (this.parent === null
                ? this.matrixWorld.copy(this.matrix)
                : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
            (this.matrixWorldNeedsUpdate = !1),
            (t = !0)));
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
      }
      updateWorldMatrix(t, e) {
        let n = this.parent;
        if (
          (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
          this.matrixAutoUpdate && this.updateMatrix(),
          this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          e === !0)
        ) {
          let s = this.children;
          for (let r = 0, o = s.length; r < o; r++) s[r].updateWorldMatrix(!1, !0);
        }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string",
          n = {};
        e &&
          ((t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }),
          (n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
        let s = {};
        ((s.uuid = this.uuid),
          (s.type = this.type),
          this.name !== "" && (s.name = this.name),
          this.castShadow === !0 && (s.castShadow = !0),
          this.receiveShadow === !0 && (s.receiveShadow = !0),
          this.visible === !1 && (s.visible = !1),
          this.frustumCulled === !1 && (s.frustumCulled = !1),
          this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
          Object.keys(this.userData).length > 0 && (s.userData = this.userData),
          (s.layers = this.layers.mask),
          (s.matrix = this.matrix.toArray()),
          (s.up = this.up.toArray()),
          this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
          this.isInstancedMesh &&
            ((s.type = "InstancedMesh"),
            (s.count = this.count),
            (s.instanceMatrix = this.instanceMatrix.toJSON()),
            this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())),
          this.isBatchedMesh &&
            ((s.type = "BatchedMesh"),
            (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
            (s.sortObjects = this.sortObjects),
            (s.drawRanges = this._drawRanges),
            (s.reservedRanges = this._reservedRanges),
            (s.geometryInfo = this._geometryInfo.map((l) => ({
              ...l,
              boundingBox: l.boundingBox ? l.boundingBox.toJSON() : void 0,
              boundingSphere: l.boundingSphere ? l.boundingSphere.toJSON() : void 0,
            }))),
            (s.instanceInfo = this._instanceInfo.map((l) => ({ ...l }))),
            (s.availableInstanceIds = this._availableInstanceIds.slice()),
            (s.availableGeometryIds = this._availableGeometryIds.slice()),
            (s.nextIndexStart = this._nextIndexStart),
            (s.nextVertexStart = this._nextVertexStart),
            (s.geometryCount = this._geometryCount),
            (s.maxInstanceCount = this._maxInstanceCount),
            (s.maxVertexCount = this._maxVertexCount),
            (s.maxIndexCount = this._maxIndexCount),
            (s.geometryInitialized = this._geometryInitialized),
            (s.matricesTexture = this._matricesTexture.toJSON(t)),
            (s.indirectTexture = this._indirectTexture.toJSON(t)),
            this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)),
            this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
            this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())));
        function r(l, a) {
          return (l[a.uuid] === void 0 && (l[a.uuid] = a.toJSON(t)), a.uuid);
        }
        if (this.isScene)
          (this.background &&
            (this.background.isColor
              ? (s.background = this.background.toJSON())
              : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
            this.environment &&
              this.environment.isTexture &&
              this.environment.isRenderTargetTexture !== !0 &&
              (s.environment = this.environment.toJSON(t).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
          s.geometry = r(t.geometries, this.geometry);
          let l = this.geometry.parameters;
          if (l !== void 0 && l.shapes !== void 0) {
            let a = l.shapes;
            if (Array.isArray(a))
              for (let c = 0, u = a.length; c < u; c++) {
                let h = a[c];
                r(t.shapes, h);
              }
            else r(t.shapes, a);
          }
        }
        if (
          (this.isSkinnedMesh &&
            ((s.bindMode = this.bindMode),
            (s.bindMatrix = this.bindMatrix.toArray()),
            this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
          this.material !== void 0)
        )
          if (Array.isArray(this.material)) {
            let l = [];
            for (let a = 0, c = this.material.length; a < c; a++) l.push(r(t.materials, this.material[a]));
            s.material = l;
          } else s.material = r(t.materials, this.material);
        if (this.children.length > 0) {
          s.children = [];
          for (let l = 0; l < this.children.length; l++) s.children.push(this.children[l].toJSON(t).object);
        }
        if (this.animations.length > 0) {
          s.animations = [];
          for (let l = 0; l < this.animations.length; l++) {
            let a = this.animations[l];
            s.animations.push(r(t.animations, a));
          }
        }
        if (e) {
          let l = o(t.geometries),
            a = o(t.materials),
            c = o(t.textures),
            u = o(t.images),
            h = o(t.shapes),
            d = o(t.skeletons),
            p = o(t.animations),
            m = o(t.nodes);
          (l.length > 0 && (n.geometries = l),
            a.length > 0 && (n.materials = a),
            c.length > 0 && (n.textures = c),
            u.length > 0 && (n.images = u),
            h.length > 0 && (n.shapes = h),
            d.length > 0 && (n.skeletons = d),
            p.length > 0 && (n.animations = p),
            m.length > 0 && (n.nodes = m));
        }
        return ((n.object = s), n);
        function o(l) {
          let a = [];
          for (let c in l) {
            let u = l[c];
            (delete u.metadata, a.push(u));
          }
          return a;
        }
      }
      clone(t) {
        return new this.constructor().copy(this, t);
      }
      copy(t, e = !0) {
        if (
          ((this.name = t.name),
          this.up.copy(t.up),
          this.position.copy(t.position),
          (this.rotation.order = t.rotation.order),
          this.quaternion.copy(t.quaternion),
          this.scale.copy(t.scale),
          this.matrix.copy(t.matrix),
          this.matrixWorld.copy(t.matrixWorld),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
          (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
          (this.layers.mask = t.layers.mask),
          (this.visible = t.visible),
          (this.castShadow = t.castShadow),
          (this.receiveShadow = t.receiveShadow),
          (this.frustumCulled = t.frustumCulled),
          (this.renderOrder = t.renderOrder),
          (this.animations = t.animations.slice()),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          e === !0)
        )
          for (let n = 0; n < t.children.length; n++) {
            let s = t.children[n];
            this.add(s.clone());
          }
        return this;
      }
    };
  Re.DEFAULT_UP = new D(0, 1, 0);
  Re.DEFAULT_MATRIX_AUTO_UPDATE = !0;
  Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
  var Xi = new D(),
    $s = new D(),
    ad = new D(),
    Ds = new D(),
    Co = new D(),
    Lo = new D(),
    T0 = new D(),
    ld = new D(),
    cd = new D(),
    hd = new D(),
    ud = new Se(),
    dd = new Se(),
    fd = new Se(),
    xr = class i {
      constructor(t = new D(), e = new D(), n = new D()) {
        ((this.a = t), (this.b = e), (this.c = n));
      }
      static getNormal(t, e, n, s) {
        (s.subVectors(n, e), Xi.subVectors(t, e), s.cross(Xi));
        let r = s.lengthSq();
        return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
      }
      static getBarycoord(t, e, n, s, r) {
        (Xi.subVectors(s, e), $s.subVectors(n, e), ad.subVectors(t, e));
        let o = Xi.dot(Xi),
          l = Xi.dot($s),
          a = Xi.dot(ad),
          c = $s.dot($s),
          u = $s.dot(ad),
          h = o * c - l * l;
        if (h === 0) return (r.set(0, 0, 0), null);
        let d = 1 / h,
          p = (c * a - l * u) * d,
          m = (o * u - l * a) * d;
        return r.set(1 - p - m, m, p);
      }
      static containsPoint(t, e, n, s) {
        return this.getBarycoord(t, e, n, s, Ds) === null ? !1 : Ds.x >= 0 && Ds.y >= 0 && Ds.x + Ds.y <= 1;
      }
      static getInterpolation(t, e, n, s, r, o, l, a) {
        return this.getBarycoord(t, e, n, s, Ds) === null
          ? ((a.x = 0), (a.y = 0), "z" in a && (a.z = 0), "w" in a && (a.w = 0), null)
          : (a.setScalar(0), a.addScaledVector(r, Ds.x), a.addScaledVector(o, Ds.y), a.addScaledVector(l, Ds.z), a);
      }
      static getInterpolatedAttribute(t, e, n, s, r, o) {
        return (
          ud.setScalar(0),
          dd.setScalar(0),
          fd.setScalar(0),
          ud.fromBufferAttribute(t, e),
          dd.fromBufferAttribute(t, n),
          fd.fromBufferAttribute(t, s),
          o.setScalar(0),
          o.addScaledVector(ud, r.x),
          o.addScaledVector(dd, r.y),
          o.addScaledVector(fd, r.z),
          o
        );
      }
      static isFrontFacing(t, e, n, s) {
        return (Xi.subVectors(n, e), $s.subVectors(t, e), Xi.cross($s).dot(s) < 0);
      }
      set(t, e, n) {
        return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
      }
      setFromPointsAndIndices(t, e, n, s) {
        return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
      }
      setFromAttributeAndIndices(t, e, n, s) {
        return (this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
      }
      getArea() {
        return (Xi.subVectors(this.c, this.b), $s.subVectors(this.a, this.b), Xi.cross($s).length() * 0.5);
      }
      getMidpoint(t) {
        return t
          .addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(t) {
        return i.getNormal(this.a, this.b, this.c, t);
      }
      getPlane(t) {
        return t.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(t, e) {
        return i.getBarycoord(t, this.a, this.b, this.c, e);
      }
      getInterpolation(t, e, n, s, r) {
        return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
      }
      containsPoint(t) {
        return i.containsPoint(t, this.a, this.b, this.c);
      }
      isFrontFacing(t) {
        return i.isFrontFacing(this.a, this.b, this.c, t);
      }
      intersectsBox(t) {
        return t.intersectsTriangle(this);
      }
      closestPointToPoint(t, e) {
        let n = this.a,
          s = this.b,
          r = this.c,
          o,
          l;
        (Co.subVectors(s, n), Lo.subVectors(r, n), ld.subVectors(t, n));
        let a = Co.dot(ld),
          c = Lo.dot(ld);
        if (a <= 0 && c <= 0) return e.copy(n);
        cd.subVectors(t, s);
        let u = Co.dot(cd),
          h = Lo.dot(cd);
        if (u >= 0 && h <= u) return e.copy(s);
        let d = a * h - u * c;
        if (d <= 0 && a >= 0 && u <= 0) return ((o = a / (a - u)), e.copy(n).addScaledVector(Co, o));
        hd.subVectors(t, r);
        let p = Co.dot(hd),
          m = Lo.dot(hd);
        if (m >= 0 && p <= m) return e.copy(r);
        let x = p * c - a * m;
        if (x <= 0 && c >= 0 && m <= 0) return ((l = c / (c - m)), e.copy(n).addScaledVector(Lo, l));
        let g = u * m - p * h;
        if (g <= 0 && h - u >= 0 && p - m >= 0)
          return (T0.subVectors(r, s), (l = (h - u) / (h - u + (p - m))), e.copy(s).addScaledVector(T0, l));
        let f = 1 / (g + x + d);
        return ((o = x * f), (l = d * f), e.copy(n).addScaledVector(Co, o).addScaledVector(Lo, l));
      }
      equals(t) {
        return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
      }
    },
    Fm = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074,
    },
    mr = { h: 0, s: 0, l: 0 },
    hc = { h: 0, s: 0, l: 0 };
  function pd(i, t, e) {
    return (
      e < 0 && (e += 1),
      e > 1 && (e -= 1),
      e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i
    );
  }
  var bt = class {
      constructor(t, e, n) {
        return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(t, e, n));
      }
      set(t, e, n) {
        if (e === void 0 && n === void 0) {
          let s = t;
          s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
        } else this.setRGB(t, e, n);
        return this;
      }
      setScalar(t) {
        return ((this.r = t), (this.g = t), (this.b = t), this);
      }
      setHex(t, e = Qe) {
        return (
          (t = Math.floor(t)),
          (this.r = ((t >> 16) & 255) / 255),
          (this.g = ((t >> 8) & 255) / 255),
          (this.b = (t & 255) / 255),
          ye.colorSpaceToWorking(this, e),
          this
        );
      }
      setRGB(t, e, n, s = ye.workingColorSpace) {
        return ((this.r = t), (this.g = e), (this.b = n), ye.colorSpaceToWorking(this, s), this);
      }
      setHSL(t, e, n, s = ye.workingColorSpace) {
        if (((t = ef(t, 1)), (e = de(e, 0, 1)), (n = de(n, 0, 1)), e === 0)) this.r = this.g = this.b = n;
        else {
          let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
            o = 2 * n - r;
          ((this.r = pd(o, r, t + 1 / 3)), (this.g = pd(o, r, t)), (this.b = pd(o, r, t - 1 / 3)));
        }
        return (ye.colorSpaceToWorking(this, s), this);
      }
      setStyle(t, e = Qe) {
        function n(r) {
          r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
        }
        let s;
        if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
          let r,
            o = s[1],
            l = s[2];
          switch (o) {
            case "rgb":
            case "rgba":
              if ((r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l)))
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(255, parseInt(r[1], 10)) / 255,
                    Math.min(255, parseInt(r[2], 10)) / 255,
                    Math.min(255, parseInt(r[3], 10)) / 255,
                    e,
                  )
                );
              if ((r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l)))
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(100, parseInt(r[1], 10)) / 100,
                    Math.min(100, parseInt(r[2], 10)) / 100,
                    Math.min(100, parseInt(r[3], 10)) / 100,
                    e,
                  )
                );
              break;
            case "hsl":
            case "hsla":
              if ((r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l)))
                return (n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e));
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + t);
          }
        } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
          let r = s[1],
            o = r.length;
          if (o === 3)
            return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
          if (o === 6) return this.setHex(parseInt(r, 16), e);
          console.warn("THREE.Color: Invalid hex color " + t);
        } else if (t && t.length > 0) return this.setColorName(t, e);
        return this;
      }
      setColorName(t, e = Qe) {
        let n = Fm[t.toLowerCase()];
        return (n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this);
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(t) {
        return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
      }
      copySRGBToLinear(t) {
        return ((this.r = ks(t.r)), (this.g = ks(t.g)), (this.b = ks(t.b)), this);
      }
      copyLinearToSRGB(t) {
        return ((this.r = No(t.r)), (this.g = No(t.g)), (this.b = No(t.b)), this);
      }
      convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
      }
      convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
      }
      getHex(t = Qe) {
        return (
          ye.workingToColorSpace(Gn.copy(this), t),
          Math.round(de(Gn.r * 255, 0, 255)) * 65536 + Math.round(de(Gn.g * 255, 0, 255)) * 256 + Math.round(de(Gn.b * 255, 0, 255))
        );
      }
      getHexString(t = Qe) {
        return ("000000" + this.getHex(t).toString(16)).slice(-6);
      }
      getHSL(t, e = ye.workingColorSpace) {
        ye.workingToColorSpace(Gn.copy(this), e);
        let n = Gn.r,
          s = Gn.g,
          r = Gn.b,
          o = Math.max(n, s, r),
          l = Math.min(n, s, r),
          a,
          c,
          u = (l + o) / 2;
        if (l === o) ((a = 0), (c = 0));
        else {
          let h = o - l;
          switch (((c = u <= 0.5 ? h / (o + l) : h / (2 - o - l)), o)) {
            case n:
              a = (s - r) / h + (s < r ? 6 : 0);
              break;
            case s:
              a = (r - n) / h + 2;
              break;
            case r:
              a = (n - s) / h + 4;
              break;
          }
          a /= 6;
        }
        return ((t.h = a), (t.s = c), (t.l = u), t);
      }
      getRGB(t, e = ye.workingColorSpace) {
        return (ye.workingToColorSpace(Gn.copy(this), e), (t.r = Gn.r), (t.g = Gn.g), (t.b = Gn.b), t);
      }
      getStyle(t = Qe) {
        ye.workingToColorSpace(Gn.copy(this), t);
        let e = Gn.r,
          n = Gn.g,
          s = Gn.b;
        return t !== Qe
          ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
          : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
      }
      offsetHSL(t, e, n) {
        return (this.getHSL(mr), this.setHSL(mr.h + t, mr.s + e, mr.l + n));
      }
      add(t) {
        return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
      }
      addColors(t, e) {
        return ((this.r = t.r + e.r), (this.g = t.g + e.g), (this.b = t.b + e.b), this);
      }
      addScalar(t) {
        return ((this.r += t), (this.g += t), (this.b += t), this);
      }
      sub(t) {
        return ((this.r = Math.max(0, this.r - t.r)), (this.g = Math.max(0, this.g - t.g)), (this.b = Math.max(0, this.b - t.b)), this);
      }
      multiply(t) {
        return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
      }
      multiplyScalar(t) {
        return ((this.r *= t), (this.g *= t), (this.b *= t), this);
      }
      lerp(t, e) {
        return ((this.r += (t.r - this.r) * e), (this.g += (t.g - this.g) * e), (this.b += (t.b - this.b) * e), this);
      }
      lerpColors(t, e, n) {
        return ((this.r = t.r + (e.r - t.r) * n), (this.g = t.g + (e.g - t.g) * n), (this.b = t.b + (e.b - t.b) * n), this);
      }
      lerpHSL(t, e) {
        (this.getHSL(mr), t.getHSL(hc));
        let n = Ja(mr.h, hc.h, e),
          s = Ja(mr.s, hc.s, e),
          r = Ja(mr.l, hc.l, e);
        return (this.setHSL(n, s, r), this);
      }
      setFromVector3(t) {
        return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
      }
      applyMatrix3(t) {
        let e = this.r,
          n = this.g,
          s = this.b,
          r = t.elements;
        return (
          (this.r = r[0] * e + r[3] * n + r[6] * s),
          (this.g = r[1] * e + r[4] * n + r[7] * s),
          (this.b = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      equals(t) {
        return t.r === this.r && t.g === this.g && t.b === this.b;
      }
      fromArray(t, e = 0) {
        return ((this.r = t[e]), (this.g = t[e + 1]), (this.b = t[e + 2]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.r = t.getX(e)), (this.g = t.getY(e)), (this.b = t.getZ(e)), this);
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
      }
    },
    Gn = new bt();
  bt.NAMES = Fm;
  var ty = 0,
    ri = class extends Fs {
      constructor() {
        (super(),
          (this.isMaterial = !0),
          Object.defineProperty(this, "id", { value: ty++ }),
          (this.uuid = ji()),
          (this.name = ""),
          (this.type = "Material"),
          (this.blending = Xr),
          (this.side = Ki),
          (this.vertexColors = !1),
          (this.opacity = 1),
          (this.transparent = !1),
          (this.alphaHash = !1),
          (this.blendSrc = Ic),
          (this.blendDst = Uc),
          (this.blendEquation = yr),
          (this.blendSrcAlpha = null),
          (this.blendDstAlpha = null),
          (this.blendEquationAlpha = null),
          (this.blendColor = new bt(0, 0, 0)),
          (this.blendAlpha = 0),
          (this.depthFunc = Jr),
          (this.depthTest = !0),
          (this.depthWrite = !0),
          (this.stencilWriteMask = 255),
          (this.stencilFunc = Pd),
          (this.stencilRef = 0),
          (this.stencilFuncMask = 255),
          (this.stencilFail = Or),
          (this.stencilZFail = Or),
          (this.stencilZPass = Or),
          (this.stencilWrite = !1),
          (this.clippingPlanes = null),
          (this.clipIntersection = !1),
          (this.clipShadows = !1),
          (this.shadowSide = null),
          (this.colorWrite = !0),
          (this.precision = null),
          (this.polygonOffset = !1),
          (this.polygonOffsetFactor = 0),
          (this.polygonOffsetUnits = 0),
          (this.dithering = !1),
          (this.alphaToCoverage = !1),
          (this.premultipliedAlpha = !1),
          (this.forceSinglePass = !1),
          (this.allowOverride = !0),
          (this.visible = !0),
          (this.toneMapped = !0),
          (this.userData = {}),
          (this.version = 0),
          (this._alphaTest = 0));
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(t) {
        (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
      }
      onBeforeRender() {}
      onBeforeCompile() {}
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(t) {
        if (t !== void 0)
          for (let e in t) {
            let n = t[e];
            if (n === void 0) {
              console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
              continue;
            }
            let s = this[e];
            if (s === void 0) {
              console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
              continue;
            }
            s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : (this[e] = n);
          }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        e && (t = { textures: {}, images: {} });
        let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
        ((n.uuid = this.uuid),
          (n.type = this.type),
          this.name !== "" && (n.name = this.name),
          this.color && this.color.isColor && (n.color = this.color.getHex()),
          this.roughness !== void 0 && (n.roughness = this.roughness),
          this.metalness !== void 0 && (n.metalness = this.metalness),
          this.sheen !== void 0 && (n.sheen = this.sheen),
          this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
          this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
          this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
          this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity),
          this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
          this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
          this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()),
          this.shininess !== void 0 && (n.shininess = this.shininess),
          this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
          this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
          this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
          this.clearcoatRoughnessMap &&
            this.clearcoatRoughnessMap.isTexture &&
            (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
          this.clearcoatNormalMap &&
            this.clearcoatNormalMap.isTexture &&
            ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
            (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
          this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid),
          this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
          this.dispersion !== void 0 && (n.dispersion = this.dispersion),
          this.iridescence !== void 0 && (n.iridescence = this.iridescence),
          this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
          this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
          this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
          this.iridescenceThicknessMap &&
            this.iridescenceThicknessMap.isTexture &&
            (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid),
          this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
          this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
          this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
          this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
          this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid),
          this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid),
          this.lightMap &&
            this.lightMap.isTexture &&
            ((n.lightMap = this.lightMap.toJSON(t).uuid), (n.lightMapIntensity = this.lightMapIntensity)),
          this.aoMap && this.aoMap.isTexture && ((n.aoMap = this.aoMap.toJSON(t).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
          this.bumpMap && this.bumpMap.isTexture && ((n.bumpMap = this.bumpMap.toJSON(t).uuid), (n.bumpScale = this.bumpScale)),
          this.normalMap &&
            this.normalMap.isTexture &&
            ((n.normalMap = this.normalMap.toJSON(t).uuid),
            (n.normalMapType = this.normalMapType),
            (n.normalScale = this.normalScale.toArray())),
          this.displacementMap &&
            this.displacementMap.isTexture &&
            ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
            (n.displacementScale = this.displacementScale),
            (n.displacementBias = this.displacementBias)),
          this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
          this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
          this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
          this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid),
          this.specularIntensityMap &&
            this.specularIntensityMap.isTexture &&
            (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
          this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
          this.envMap &&
            this.envMap.isTexture &&
            ((n.envMap = this.envMap.toJSON(t).uuid), this.combine !== void 0 && (n.combine = this.combine)),
          this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
          this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
          this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
          this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
          this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid),
          this.transmission !== void 0 && (n.transmission = this.transmission),
          this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
          this.thickness !== void 0 && (n.thickness = this.thickness),
          this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
          this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance),
          this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
          this.size !== void 0 && (n.size = this.size),
          this.shadowSide !== null && (n.shadowSide = this.shadowSide),
          this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
          this.blending !== Xr && (n.blending = this.blending),
          this.side !== Ki && (n.side = this.side),
          this.vertexColors === !0 && (n.vertexColors = !0),
          this.opacity < 1 && (n.opacity = this.opacity),
          this.transparent === !0 && (n.transparent = !0),
          this.blendSrc !== Ic && (n.blendSrc = this.blendSrc),
          this.blendDst !== Uc && (n.blendDst = this.blendDst),
          this.blendEquation !== yr && (n.blendEquation = this.blendEquation),
          this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
          this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
          this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
          this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()),
          this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
          this.depthFunc !== Jr && (n.depthFunc = this.depthFunc),
          this.depthTest === !1 && (n.depthTest = this.depthTest),
          this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
          this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
          this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
          this.stencilFunc !== Pd && (n.stencilFunc = this.stencilFunc),
          this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
          this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
          this.stencilFail !== Or && (n.stencilFail = this.stencilFail),
          this.stencilZFail !== Or && (n.stencilZFail = this.stencilZFail),
          this.stencilZPass !== Or && (n.stencilZPass = this.stencilZPass),
          this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
          this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
          this.polygonOffset === !0 && (n.polygonOffset = !0),
          this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
          this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits),
          this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
          this.dashSize !== void 0 && (n.dashSize = this.dashSize),
          this.gapSize !== void 0 && (n.gapSize = this.gapSize),
          this.scale !== void 0 && (n.scale = this.scale),
          this.dithering === !0 && (n.dithering = !0),
          this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
          this.alphaHash === !0 && (n.alphaHash = !0),
          this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
          this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
          this.forceSinglePass === !0 && (n.forceSinglePass = !0),
          this.wireframe === !0 && (n.wireframe = !0),
          this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth),
          this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
          this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin),
          this.flatShading === !0 && (n.flatShading = !0),
          this.visible === !1 && (n.visible = !1),
          this.toneMapped === !1 && (n.toneMapped = !1),
          this.fog === !1 && (n.fog = !1),
          Object.keys(this.userData).length > 0 && (n.userData = this.userData));
        function s(r) {
          let o = [];
          for (let l in r) {
            let a = r[l];
            (delete a.metadata, o.push(a));
          }
          return o;
        }
        if (e) {
          let r = s(t.textures),
            o = s(t.images);
          (r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o));
        }
        return n;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.name = t.name),
          (this.blending = t.blending),
          (this.side = t.side),
          (this.vertexColors = t.vertexColors),
          (this.opacity = t.opacity),
          (this.transparent = t.transparent),
          (this.blendSrc = t.blendSrc),
          (this.blendDst = t.blendDst),
          (this.blendEquation = t.blendEquation),
          (this.blendSrcAlpha = t.blendSrcAlpha),
          (this.blendDstAlpha = t.blendDstAlpha),
          (this.blendEquationAlpha = t.blendEquationAlpha),
          this.blendColor.copy(t.blendColor),
          (this.blendAlpha = t.blendAlpha),
          (this.depthFunc = t.depthFunc),
          (this.depthTest = t.depthTest),
          (this.depthWrite = t.depthWrite),
          (this.stencilWriteMask = t.stencilWriteMask),
          (this.stencilFunc = t.stencilFunc),
          (this.stencilRef = t.stencilRef),
          (this.stencilFuncMask = t.stencilFuncMask),
          (this.stencilFail = t.stencilFail),
          (this.stencilZFail = t.stencilZFail),
          (this.stencilZPass = t.stencilZPass),
          (this.stencilWrite = t.stencilWrite));
        let e = t.clippingPlanes,
          n = null;
        if (e !== null) {
          let s = e.length;
          n = new Array(s);
          for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
        }
        return (
          (this.clippingPlanes = n),
          (this.clipIntersection = t.clipIntersection),
          (this.clipShadows = t.clipShadows),
          (this.shadowSide = t.shadowSide),
          (this.colorWrite = t.colorWrite),
          (this.precision = t.precision),
          (this.polygonOffset = t.polygonOffset),
          (this.polygonOffsetFactor = t.polygonOffsetFactor),
          (this.polygonOffsetUnits = t.polygonOffsetUnits),
          (this.dithering = t.dithering),
          (this.alphaTest = t.alphaTest),
          (this.alphaHash = t.alphaHash),
          (this.alphaToCoverage = t.alphaToCoverage),
          (this.premultipliedAlpha = t.premultipliedAlpha),
          (this.forceSinglePass = t.forceSinglePass),
          (this.visible = t.visible),
          (this.toneMapped = t.toneMapped),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
    },
    ve = class extends ri {
      constructor(t) {
        (super(),
          (this.isMeshBasicMaterial = !0),
          (this.type = "MeshBasicMaterial"),
          (this.color = new bt(16777215)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new Vn()),
          (this.combine = Vd),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.lightMap = t.lightMap),
          (this.lightMapIntensity = t.lightMapIntensity),
          (this.aoMap = t.aoMap),
          (this.aoMapIntensity = t.aoMapIntensity),
          (this.specularMap = t.specularMap),
          (this.alphaMap = t.alphaMap),
          (this.envMap = t.envMap),
          this.envMapRotation.copy(t.envMapRotation),
          (this.combine = t.combine),
          (this.reflectivity = t.reflectivity),
          (this.refractionRatio = t.refractionRatio),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.wireframeLinecap = t.wireframeLinecap),
          (this.wireframeLinejoin = t.wireframeLinejoin),
          (this.fog = t.fog),
          this
        );
      }
    };
  var _n = new D(),
    uc = new Tt(),
    ey = 0,
    se = class {
      constructor(t, e, n = !1) {
        if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        ((this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: ey++ }),
          (this.name = ""),
          (this.array = t),
          (this.itemSize = e),
          (this.count = t !== void 0 ? t.length / e : 0),
          (this.normalized = n),
          (this.usage = Pc),
          (this.updateRanges = []),
          (this.gpuType = $i),
          (this.version = 0));
      }
      onUploadCallback() {}
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      setUsage(t) {
        return ((this.usage = t), this);
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.array = new t.array.constructor(t.array)),
          (this.itemSize = t.itemSize),
          (this.count = t.count),
          (this.normalized = t.normalized),
          (this.usage = t.usage),
          (this.gpuType = t.gpuType),
          this
        );
      }
      copyAt(t, e, n) {
        ((t *= this.itemSize), (n *= e.itemSize));
        for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[n + s];
        return this;
      }
      copyArray(t) {
        return (this.array.set(t), this);
      }
      applyMatrix3(t) {
        if (this.itemSize === 2)
          for (let e = 0, n = this.count; e < n; e++) (uc.fromBufferAttribute(this, e), uc.applyMatrix3(t), this.setXY(e, uc.x, uc.y));
        else if (this.itemSize === 3)
          for (let e = 0, n = this.count; e < n; e++)
            (_n.fromBufferAttribute(this, e), _n.applyMatrix3(t), this.setXYZ(e, _n.x, _n.y, _n.z));
        return this;
      }
      applyMatrix4(t) {
        for (let e = 0, n = this.count; e < n; e++) (_n.fromBufferAttribute(this, e), _n.applyMatrix4(t), this.setXYZ(e, _n.x, _n.y, _n.z));
        return this;
      }
      applyNormalMatrix(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (_n.fromBufferAttribute(this, e), _n.applyNormalMatrix(t), this.setXYZ(e, _n.x, _n.y, _n.z));
        return this;
      }
      transformDirection(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (_n.fromBufferAttribute(this, e), _n.transformDirection(t), this.setXYZ(e, _n.x, _n.y, _n.z));
        return this;
      }
      set(t, e = 0) {
        return (this.array.set(t, e), this);
      }
      getComponent(t, e) {
        let n = this.array[t * this.itemSize + e];
        return (this.normalized && (n = Ji(n, this.array)), n);
      }
      setComponent(t, e, n) {
        return (this.normalized && (n = $e(n, this.array)), (this.array[t * this.itemSize + e] = n), this);
      }
      getX(t) {
        let e = this.array[t * this.itemSize];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      setX(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.array[t * this.itemSize] = e), this);
      }
      getY(t) {
        let e = this.array[t * this.itemSize + 1];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      setY(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.array[t * this.itemSize + 1] = e), this);
      }
      getZ(t) {
        let e = this.array[t * this.itemSize + 2];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      setZ(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.array[t * this.itemSize + 2] = e), this);
      }
      getW(t) {
        let e = this.array[t * this.itemSize + 3];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      setW(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.array[t * this.itemSize + 3] = e), this);
      }
      setXY(t, e, n) {
        return (
          (t *= this.itemSize),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          this
        );
      }
      setXYZ(t, e, n, s) {
        return (
          (t *= this.itemSize),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array)), (s = $e(s, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          this
        );
      }
      setXYZW(t, e, n, s, r) {
        return (
          (t *= this.itemSize),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array)), (s = $e(s, this.array)), (r = $e(r, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          (this.array[t + 3] = r),
          this
        );
      }
      onUpload(t) {
        return ((this.onUploadCallback = t), this);
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
        return (this.name !== "" && (t.name = this.name), this.usage !== Pc && (t.usage = this.usage), t);
      }
    };
  var Qa = class extends se {
    constructor(t, e, n) {
      super(new Uint16Array(t), e, n);
    }
  };
  var Ya = class extends se {
    constructor(t, e, n) {
      super(new Uint32Array(t), e, n);
    }
  };
  var ae = class extends se {
      constructor(t, e, n) {
        super(new Float32Array(t), e, n);
      }
    },
    ny = 0,
    Ui = new qt(),
    md = new Re(),
    $o = new D(),
    xi = new yi(),
    Na = new yi(),
    zn = new D(),
    pe = class i extends Fs {
      constructor() {
        (super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: ny++ }),
          (this.uuid = ji()),
          (this.name = ""),
          (this.type = "BufferGeometry"),
          (this.index = null),
          (this.indirect = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}));
      }
      getIndex() {
        return this.index;
      }
      setIndex(t) {
        return (Array.isArray(t) ? (this.index = new (sf(t) ? Ya : Qa)(t, 1)) : (this.index = t), this);
      }
      setIndirect(t) {
        return ((this.indirect = t), this);
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(t) {
        return this.attributes[t];
      }
      setAttribute(t, e) {
        return ((this.attributes[t] = e), this);
      }
      deleteAttribute(t) {
        return (delete this.attributes[t], this);
      }
      hasAttribute(t) {
        return this.attributes[t] !== void 0;
      }
      addGroup(t, e, n = 0) {
        this.groups.push({ start: t, count: e, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(t, e) {
        ((this.drawRange.start = t), (this.drawRange.count = e));
      }
      applyMatrix4(t) {
        let e = this.attributes.position;
        e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
        let n = this.attributes.normal;
        if (n !== void 0) {
          let r = new le().getNormalMatrix(t);
          (n.applyNormalMatrix(r), (n.needsUpdate = !0));
        }
        let s = this.attributes.tangent;
        return (
          s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          this
        );
      }
      applyQuaternion(t) {
        return (Ui.makeRotationFromQuaternion(t), this.applyMatrix4(Ui), this);
      }
      rotateX(t) {
        return (Ui.makeRotationX(t), this.applyMatrix4(Ui), this);
      }
      rotateY(t) {
        return (Ui.makeRotationY(t), this.applyMatrix4(Ui), this);
      }
      rotateZ(t) {
        return (Ui.makeRotationZ(t), this.applyMatrix4(Ui), this);
      }
      translate(t, e, n) {
        return (Ui.makeTranslation(t, e, n), this.applyMatrix4(Ui), this);
      }
      scale(t, e, n) {
        return (Ui.makeScale(t, e, n), this.applyMatrix4(Ui), this);
      }
      lookAt(t) {
        return (md.lookAt(t), md.updateMatrix(), this.applyMatrix4(md.matrix), this);
      }
      center() {
        return (this.computeBoundingBox(), this.boundingBox.getCenter($o).negate(), this.translate($o.x, $o.y, $o.z), this);
      }
      setFromPoints(t) {
        let e = this.getAttribute("position");
        if (e === void 0) {
          let n = [];
          for (let s = 0, r = t.length; s < r; s++) {
            let o = t[s];
            n.push(o.x, o.y, o.z || 0);
          }
          this.setAttribute("position", new ae(n, 3));
        } else {
          let n = Math.min(t.length, e.count);
          for (let s = 0; s < n; s++) {
            let r = t[s];
            e.setXYZ(s, r.x, r.y, r.z || 0);
          }
          (t.length > e.count &&
            console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
            (e.needsUpdate = !0));
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new yi());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this),
            this.boundingBox.set(new D(-1 / 0, -1 / 0, -1 / 0), new D(1 / 0, 1 / 0, 1 / 0)));
          return;
        }
        if (t !== void 0) {
          if ((this.boundingBox.setFromBufferAttribute(t), e))
            for (let n = 0, s = e.length; n < s; n++) {
              let r = e[n];
              (xi.setFromBufferAttribute(r),
                this.morphTargetsRelative
                  ? (zn.addVectors(this.boundingBox.min, xi.min),
                    this.boundingBox.expandByPoint(zn),
                    zn.addVectors(this.boundingBox.max, xi.max),
                    this.boundingBox.expandByPoint(zn))
                  : (this.boundingBox.expandByPoint(xi.min), this.boundingBox.expandByPoint(xi.max)));
            }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
            this,
          );
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new Kn());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this),
            this.boundingSphere.set(new D(), 1 / 0));
          return;
        }
        if (t) {
          let n = this.boundingSphere.center;
          if ((xi.setFromBufferAttribute(t), e))
            for (let r = 0, o = e.length; r < o; r++) {
              let l = e[r];
              (Na.setFromBufferAttribute(l),
                this.morphTargetsRelative
                  ? (zn.addVectors(xi.min, Na.min), xi.expandByPoint(zn), zn.addVectors(xi.max, Na.max), xi.expandByPoint(zn))
                  : (xi.expandByPoint(Na.min), xi.expandByPoint(Na.max)));
            }
          xi.getCenter(n);
          let s = 0;
          for (let r = 0, o = t.count; r < o; r++) (zn.fromBufferAttribute(t, r), (s = Math.max(s, n.distanceToSquared(zn))));
          if (e)
            for (let r = 0, o = e.length; r < o; r++) {
              let l = e[r],
                a = this.morphTargetsRelative;
              for (let c = 0, u = l.count; c < u; c++)
                (zn.fromBufferAttribute(l, c), a && ($o.fromBufferAttribute(t, c), zn.add($o)), (s = Math.max(s, n.distanceToSquared(zn))));
            }
          ((this.boundingSphere.radius = Math.sqrt(s)),
            isNaN(this.boundingSphere.radius) &&
              console.error(
                'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
                this,
              ));
        }
      }
      computeTangents() {
        let t = this.index,
          e = this.attributes;
        if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
          console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
          return;
        }
        let n = e.position,
          s = e.normal,
          r = e.uv;
        this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new se(new Float32Array(4 * n.count), 4));
        let o = this.getAttribute("tangent"),
          l = [],
          a = [];
        for (let I = 0; I < n.count; I++) ((l[I] = new D()), (a[I] = new D()));
        let c = new D(),
          u = new D(),
          h = new D(),
          d = new Tt(),
          p = new Tt(),
          m = new Tt(),
          x = new D(),
          g = new D();
        function f(I, T, M) {
          (c.fromBufferAttribute(n, I),
            u.fromBufferAttribute(n, T),
            h.fromBufferAttribute(n, M),
            d.fromBufferAttribute(r, I),
            p.fromBufferAttribute(r, T),
            m.fromBufferAttribute(r, M),
            u.sub(c),
            h.sub(c),
            p.sub(d),
            m.sub(d));
          let A = 1 / (p.x * m.y - m.x * p.y);
          isFinite(A) &&
            (x.copy(u).multiplyScalar(m.y).addScaledVector(h, -p.y).multiplyScalar(A),
            g.copy(h).multiplyScalar(p.x).addScaledVector(u, -m.x).multiplyScalar(A),
            l[I].add(x),
            l[T].add(x),
            l[M].add(x),
            a[I].add(g),
            a[T].add(g),
            a[M].add(g));
        }
        let y = this.groups;
        y.length === 0 && (y = [{ start: 0, count: t.count }]);
        for (let I = 0, T = y.length; I < T; ++I) {
          let M = y[I],
            A = M.start,
            k = M.count;
          for (let U = A, C = A + k; U < C; U += 3) f(t.getX(U + 0), t.getX(U + 1), t.getX(U + 2));
        }
        let v = new D(),
          b = new D(),
          _ = new D(),
          w = new D();
        function R(I) {
          (_.fromBufferAttribute(s, I), w.copy(_));
          let T = l[I];
          (v.copy(T), v.sub(_.multiplyScalar(_.dot(T))).normalize(), b.crossVectors(w, T));
          let A = b.dot(a[I]) < 0 ? -1 : 1;
          o.setXYZW(I, v.x, v.y, v.z, A);
        }
        for (let I = 0, T = y.length; I < T; ++I) {
          let M = y[I],
            A = M.start,
            k = M.count;
          for (let U = A, C = A + k; U < C; U += 3) (R(t.getX(U + 0)), R(t.getX(U + 1)), R(t.getX(U + 2)));
        }
      }
      computeVertexNormals() {
        let t = this.index,
          e = this.getAttribute("position");
        if (e !== void 0) {
          let n = this.getAttribute("normal");
          if (n === void 0) ((n = new se(new Float32Array(e.count * 3), 3)), this.setAttribute("normal", n));
          else for (let d = 0, p = n.count; d < p; d++) n.setXYZ(d, 0, 0, 0);
          let s = new D(),
            r = new D(),
            o = new D(),
            l = new D(),
            a = new D(),
            c = new D(),
            u = new D(),
            h = new D();
          if (t)
            for (let d = 0, p = t.count; d < p; d += 3) {
              let m = t.getX(d + 0),
                x = t.getX(d + 1),
                g = t.getX(d + 2);
              (s.fromBufferAttribute(e, m),
                r.fromBufferAttribute(e, x),
                o.fromBufferAttribute(e, g),
                u.subVectors(o, r),
                h.subVectors(s, r),
                u.cross(h),
                l.fromBufferAttribute(n, m),
                a.fromBufferAttribute(n, x),
                c.fromBufferAttribute(n, g),
                l.add(u),
                a.add(u),
                c.add(u),
                n.setXYZ(m, l.x, l.y, l.z),
                n.setXYZ(x, a.x, a.y, a.z),
                n.setXYZ(g, c.x, c.y, c.z));
            }
          else
            for (let d = 0, p = e.count; d < p; d += 3)
              (s.fromBufferAttribute(e, d + 0),
                r.fromBufferAttribute(e, d + 1),
                o.fromBufferAttribute(e, d + 2),
                u.subVectors(o, r),
                h.subVectors(s, r),
                u.cross(h),
                n.setXYZ(d + 0, u.x, u.y, u.z),
                n.setXYZ(d + 1, u.x, u.y, u.z),
                n.setXYZ(d + 2, u.x, u.y, u.z));
          (this.normalizeNormals(), (n.needsUpdate = !0));
        }
      }
      normalizeNormals() {
        let t = this.attributes.normal;
        for (let e = 0, n = t.count; e < n; e++) (zn.fromBufferAttribute(t, e), zn.normalize(), t.setXYZ(e, zn.x, zn.y, zn.z));
      }
      toNonIndexed() {
        function t(l, a) {
          let c = l.array,
            u = l.itemSize,
            h = l.normalized,
            d = new c.constructor(a.length * u),
            p = 0,
            m = 0;
          for (let x = 0, g = a.length; x < g; x++) {
            l.isInterleavedBufferAttribute ? (p = a[x] * l.data.stride + l.offset) : (p = a[x] * u);
            for (let f = 0; f < u; f++) d[m++] = c[p++];
          }
          return new se(d, u, h);
        }
        if (this.index === null) return (console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
        let e = new i(),
          n = this.index.array,
          s = this.attributes;
        for (let l in s) {
          let a = s[l],
            c = t(a, n);
          e.setAttribute(l, c);
        }
        let r = this.morphAttributes;
        for (let l in r) {
          let a = [],
            c = r[l];
          for (let u = 0, h = c.length; u < h; u++) {
            let d = c[u],
              p = t(d, n);
            a.push(p);
          }
          e.morphAttributes[l] = a;
        }
        e.morphTargetsRelative = this.morphTargetsRelative;
        let o = this.groups;
        for (let l = 0, a = o.length; l < a; l++) {
          let c = o[l];
          e.addGroup(c.start, c.count, c.materialIndex);
        }
        return e;
      }
      toJSON() {
        let t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
        if (
          ((t.uuid = this.uuid),
          (t.type = this.type),
          this.name !== "" && (t.name = this.name),
          Object.keys(this.userData).length > 0 && (t.userData = this.userData),
          this.parameters !== void 0)
        ) {
          let a = this.parameters;
          for (let c in a) a[c] !== void 0 && (t[c] = a[c]);
          return t;
        }
        t.data = { attributes: {} };
        let e = this.index;
        e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
        let n = this.attributes;
        for (let a in n) {
          let c = n[a];
          t.data.attributes[a] = c.toJSON(t.data);
        }
        let s = {},
          r = !1;
        for (let a in this.morphAttributes) {
          let c = this.morphAttributes[a],
            u = [];
          for (let h = 0, d = c.length; h < d; h++) {
            let p = c[h];
            u.push(p.toJSON(t.data));
          }
          u.length > 0 && ((s[a] = u), (r = !0));
        }
        r && ((t.data.morphAttributes = s), (t.data.morphTargetsRelative = this.morphTargetsRelative));
        let o = this.groups;
        o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
        let l = this.boundingSphere;
        return (l !== null && (t.data.boundingSphere = l.toJSON()), t);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        let e = {};
        this.name = t.name;
        let n = t.index;
        n !== null && this.setIndex(n.clone());
        let s = t.attributes;
        for (let c in s) {
          let u = s[c];
          this.setAttribute(c, u.clone(e));
        }
        let r = t.morphAttributes;
        for (let c in r) {
          let u = [],
            h = r[c];
          for (let d = 0, p = h.length; d < p; d++) u.push(h[d].clone(e));
          this.morphAttributes[c] = u;
        }
        this.morphTargetsRelative = t.morphTargetsRelative;
        let o = t.groups;
        for (let c = 0, u = o.length; c < u; c++) {
          let h = o[c];
          this.addGroup(h.start, h.count, h.materialIndex);
        }
        let l = t.boundingBox;
        l !== null && (this.boundingBox = l.clone());
        let a = t.boundingSphere;
        return (
          a !== null && (this.boundingSphere = a.clone()),
          (this.drawRange.start = t.drawRange.start),
          (this.drawRange.count = t.drawRange.count),
          (this.userData = t.userData),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    E0 = new qt(),
    Br = new Wr(),
    dc = new Kn(),
    S0 = new D(),
    fc = new D(),
    pc = new D(),
    mc = new D(),
    gd = new D(),
    gc = new D(),
    R0 = new D(),
    xc = new D(),
    yt = class extends Re {
      constructor(t = new pe(), e = new ve()) {
        (super(),
          (this.isMesh = !0),
          (this.type = "Mesh"),
          (this.geometry = t),
          (this.material = e),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          (this.count = 1),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
          t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)),
          (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
            for (let r = 0, o = s.length; r < o; r++) {
              let l = s[r].name || String(r);
              (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[l] = r));
            }
          }
        }
      }
      getVertexPosition(t, e) {
        let n = this.geometry,
          s = n.attributes.position,
          r = n.morphAttributes.position,
          o = n.morphTargetsRelative;
        e.fromBufferAttribute(s, t);
        let l = this.morphTargetInfluences;
        if (r && l) {
          gc.set(0, 0, 0);
          for (let a = 0, c = r.length; a < c; a++) {
            let u = l[a],
              h = r[a];
            u !== 0 && (gd.fromBufferAttribute(h, t), o ? gc.addScaledVector(gd, u) : gc.addScaledVector(gd.sub(e), u));
          }
          e.add(gc);
        }
        return e;
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.material,
          r = this.matrixWorld;
        s !== void 0 &&
          (n.boundingSphere === null && n.computeBoundingSphere(),
          dc.copy(n.boundingSphere),
          dc.applyMatrix4(r),
          Br.copy(t.ray).recast(t.near),
          !(
            dc.containsPoint(Br.origin) === !1 &&
            (Br.intersectSphere(dc, S0) === null || Br.origin.distanceToSquared(S0) > (t.far - t.near) ** 2)
          ) &&
            (E0.copy(r).invert(),
            Br.copy(t.ray).applyMatrix4(E0),
            !(n.boundingBox !== null && Br.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Br)));
      }
      _computeIntersections(t, e, n) {
        let s,
          r = this.geometry,
          o = this.material,
          l = r.index,
          a = r.attributes.position,
          c = r.attributes.uv,
          u = r.attributes.uv1,
          h = r.attributes.normal,
          d = r.groups,
          p = r.drawRange;
        if (l !== null)
          if (Array.isArray(o))
            for (let m = 0, x = d.length; m < x; m++) {
              let g = d[m],
                f = o[g.materialIndex],
                y = Math.max(g.start, p.start),
                v = Math.min(l.count, Math.min(g.start + g.count, p.start + p.count));
              for (let b = y, _ = v; b < _; b += 3) {
                let w = l.getX(b),
                  R = l.getX(b + 1),
                  I = l.getX(b + 2);
                ((s = yc(this, f, t, n, c, u, h, w, R, I)),
                  s && ((s.faceIndex = Math.floor(b / 3)), (s.face.materialIndex = g.materialIndex), e.push(s)));
              }
            }
          else {
            let m = Math.max(0, p.start),
              x = Math.min(l.count, p.start + p.count);
            for (let g = m, f = x; g < f; g += 3) {
              let y = l.getX(g),
                v = l.getX(g + 1),
                b = l.getX(g + 2);
              ((s = yc(this, o, t, n, c, u, h, y, v, b)), s && ((s.faceIndex = Math.floor(g / 3)), e.push(s)));
            }
          }
        else if (a !== void 0)
          if (Array.isArray(o))
            for (let m = 0, x = d.length; m < x; m++) {
              let g = d[m],
                f = o[g.materialIndex],
                y = Math.max(g.start, p.start),
                v = Math.min(a.count, Math.min(g.start + g.count, p.start + p.count));
              for (let b = y, _ = v; b < _; b += 3) {
                let w = b,
                  R = b + 1,
                  I = b + 2;
                ((s = yc(this, f, t, n, c, u, h, w, R, I)),
                  s && ((s.faceIndex = Math.floor(b / 3)), (s.face.materialIndex = g.materialIndex), e.push(s)));
              }
            }
          else {
            let m = Math.max(0, p.start),
              x = Math.min(a.count, p.start + p.count);
            for (let g = m, f = x; g < f; g += 3) {
              let y = g,
                v = g + 1,
                b = g + 2;
              ((s = yc(this, o, t, n, c, u, h, y, v, b)), s && ((s.faceIndex = Math.floor(g / 3)), e.push(s)));
            }
          }
      }
    };
  function iy(i, t, e, n, s, r, o, l) {
    let a;
    if ((t.side === Mn ? (a = n.intersectTriangle(o, r, s, !0, l)) : (a = n.intersectTriangle(s, r, o, t.side === Ki, l)), a === null))
      return null;
    (xc.copy(l), xc.applyMatrix4(i.matrixWorld));
    let c = e.ray.origin.distanceTo(xc);
    return c < e.near || c > e.far ? null : { distance: c, point: xc.clone(), object: i };
  }
  function yc(i, t, e, n, s, r, o, l, a, c) {
    (i.getVertexPosition(l, fc), i.getVertexPosition(a, pc), i.getVertexPosition(c, mc));
    let u = iy(i, t, e, n, fc, pc, mc, R0);
    if (u) {
      let h = new D();
      (xr.getBarycoord(R0, fc, pc, mc, h),
        s && (u.uv = xr.getInterpolatedAttribute(s, l, a, c, h, new Tt())),
        r && (u.uv1 = xr.getInterpolatedAttribute(r, l, a, c, h, new Tt())),
        o &&
          ((u.normal = xr.getInterpolatedAttribute(o, l, a, c, h, new D())), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1)));
      let d = { a: l, b: a, c, normal: new D(), materialIndex: 0 };
      (xr.getNormal(fc, pc, mc, d.normal), (u.face = d), (u.barycoord = h));
    }
    return u;
  }
  var xn = class i extends pe {
    constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: o }));
      let l = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (o = Math.floor(o)));
      let a = [],
        c = [],
        u = [],
        h = [],
        d = 0,
        p = 0;
      (m("z", "y", "x", -1, -1, n, e, t, o, r, 0),
        m("z", "y", "x", 1, -1, n, e, -t, o, r, 1),
        m("x", "z", "y", 1, 1, t, n, e, s, o, 2),
        m("x", "z", "y", 1, -1, t, n, -e, s, o, 3),
        m("x", "y", "z", 1, -1, t, e, n, s, r, 4),
        m("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
        this.setIndex(a),
        this.setAttribute("position", new ae(c, 3)),
        this.setAttribute("normal", new ae(u, 3)),
        this.setAttribute("uv", new ae(h, 2)));
      function m(x, g, f, y, v, b, _, w, R, I, T) {
        let M = b / R,
          A = _ / I,
          k = b / 2,
          U = _ / 2,
          C = w / 2,
          F = R + 1,
          P = I + 1,
          H = 0,
          L = 0,
          z = new D();
        for (let O = 0; O < P; O++) {
          let q = O * A - U;
          for (let it = 0; it < F; it++) {
            let It = it * M - k;
            ((z[x] = It * y),
              (z[g] = q * v),
              (z[f] = C),
              c.push(z.x, z.y, z.z),
              (z[x] = 0),
              (z[g] = 0),
              (z[f] = w > 0 ? 1 : -1),
              u.push(z.x, z.y, z.z),
              h.push(it / R),
              h.push(1 - O / I),
              (H += 1));
          }
        }
        for (let O = 0; O < I; O++)
          for (let q = 0; q < R; q++) {
            let it = d + q + F * O,
              It = d + q + F * (O + 1),
              Ot = d + (q + 1) + F * (O + 1),
              Ht = d + (q + 1) + F * O;
            (a.push(it, It, Ht), a.push(It, Ot, Ht), (L += 6));
          }
        (l.addGroup(p, L, T), (p += L), (d += H));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
    }
  };
  function ro(i) {
    let t = {};
    for (let e in i) {
      t[e] = {};
      for (let n in i[e]) {
        let s = i[e][n];
        s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion)
          ? s.isRenderTargetTexture
            ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
              (t[e][n] = null))
            : (t[e][n] = s.clone())
          : Array.isArray(s)
            ? (t[e][n] = s.slice())
            : (t[e][n] = s);
      }
    }
    return t;
  }
  function Wn(i) {
    let t = {};
    for (let e = 0; e < i.length; e++) {
      let n = ro(i[e]);
      for (let s in n) t[s] = n[s];
    }
    return t;
  }
  function sy(i) {
    let t = [];
    for (let e = 0; e < i.length; e++) t.push(i[e].clone());
    return t;
  }
  function rf(i) {
    let t = i.getRenderTarget();
    return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ye.workingColorSpace;
  }
  var Nm = { clone: ro, merge: Wn },
    ry = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
    oy = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
    sn = class extends ri {
      constructor(t) {
        (super(),
          (this.isShaderMaterial = !0),
          (this.type = "ShaderMaterial"),
          (this.defines = {}),
          (this.uniforms = {}),
          (this.uniformsGroups = []),
          (this.vertexShader = ry),
          (this.fragmentShader = oy),
          (this.linewidth = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.fog = !1),
          (this.lights = !1),
          (this.clipping = !1),
          (this.forceSinglePass = !0),
          (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
          (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
          (this.index0AttributeName = void 0),
          (this.uniformsNeedUpdate = !1),
          (this.glslVersion = null),
          t !== void 0 && this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.fragmentShader = t.fragmentShader),
          (this.vertexShader = t.vertexShader),
          (this.uniforms = ro(t.uniforms)),
          (this.uniformsGroups = sy(t.uniformsGroups)),
          (this.defines = Object.assign({}, t.defines)),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.fog = t.fog),
          (this.lights = t.lights),
          (this.clipping = t.clipping),
          (this.extensions = Object.assign({}, t.extensions)),
          (this.glslVersion = t.glslVersion),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
        for (let s in this.uniforms) {
          let o = this.uniforms[s].value;
          o && o.isTexture
            ? (e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid })
            : o && o.isColor
              ? (e.uniforms[s] = { type: "c", value: o.getHex() })
              : o && o.isVector2
                ? (e.uniforms[s] = { type: "v2", value: o.toArray() })
                : o && o.isVector3
                  ? (e.uniforms[s] = { type: "v3", value: o.toArray() })
                  : o && o.isVector4
                    ? (e.uniforms[s] = { type: "v4", value: o.toArray() })
                    : o && o.isMatrix3
                      ? (e.uniforms[s] = { type: "m3", value: o.toArray() })
                      : o && o.isMatrix4
                        ? (e.uniforms[s] = { type: "m4", value: o.toArray() })
                        : (e.uniforms[s] = { value: o });
        }
        (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
          (e.vertexShader = this.vertexShader),
          (e.fragmentShader = this.fragmentShader),
          (e.lights = this.lights),
          (e.clipping = this.clipping));
        let n = {};
        for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
        return (Object.keys(n).length > 0 && (e.extensions = n), e);
      }
    },
    tl = class extends Re {
      constructor() {
        (super(),
          (this.isCamera = !0),
          (this.type = "Camera"),
          (this.matrixWorldInverse = new qt()),
          (this.projectionMatrix = new qt()),
          (this.projectionMatrixInverse = new qt()),
          (this.coordinateSystem = Gi),
          (this._reversedDepth = !1));
      }
      get reversedDepth() {
        return this._reversedDepth;
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.matrixWorldInverse.copy(t.matrixWorldInverse),
          this.projectionMatrix.copy(t.projectionMatrix),
          this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
          (this.coordinateSystem = t.coordinateSystem),
          this
        );
      }
      getWorldDirection(t) {
        return super.getWorldDirection(t).negate();
      }
      updateMatrixWorld(t) {
        (super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      updateWorldMatrix(t, e) {
        (super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    gr = new D(),
    A0 = new Tt(),
    I0 = new Tt(),
    dn = class extends tl {
      constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
        (super(),
          (this.isPerspectiveCamera = !0),
          (this.type = "PerspectiveCamera"),
          (this.fov = t),
          (this.zoom = 1),
          (this.near = n),
          (this.far = s),
          (this.focus = 10),
          (this.aspect = e),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.fov = t.fov),
          (this.zoom = t.zoom),
          (this.near = t.near),
          (this.far = t.far),
          (this.focus = t.focus),
          (this.aspect = t.aspect),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          (this.filmGauge = t.filmGauge),
          (this.filmOffset = t.filmOffset),
          this
        );
      }
      setFocalLength(t) {
        let e = (0.5 * this.getFilmHeight()) / t;
        ((this.fov = Kr * 2 * Math.atan(e)), this.updateProjectionMatrix());
      }
      getFocalLength() {
        let t = Math.tan(Xa * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / t;
      }
      getEffectiveFOV() {
        return Kr * 2 * Math.atan(Math.tan(Xa * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(t, e, n) {
        (gr.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          e.set(gr.x, gr.y).multiplyScalar(-t / gr.z),
          gr.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          n.set(gr.x, gr.y).multiplyScalar(-t / gr.z));
      }
      getViewSize(t, e) {
        return (this.getViewBounds(t, A0, I0), e.subVectors(I0, A0));
      }
      setViewOffset(t, e, n, s, r, o) {
        ((this.aspect = t / e),
          this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = o),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = this.near,
          e = (t * Math.tan(Xa * 0.5 * this.fov)) / this.zoom,
          n = 2 * e,
          s = this.aspect * n,
          r = -0.5 * s,
          o = this.view;
        if (this.view !== null && this.view.enabled) {
          let a = o.fullWidth,
            c = o.fullHeight;
          ((r += (o.offsetX * s) / a), (e -= (o.offsetY * n) / c), (s *= o.width / a), (n *= o.height / c));
        }
        let l = this.filmOffset;
        (l !== 0 && (r += (t * l) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem, this.reversedDepth),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.fov = this.fov),
          (e.object.zoom = this.zoom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          (e.object.focus = this.focus),
          (e.object.aspect = this.aspect),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          (e.object.filmGauge = this.filmGauge),
          (e.object.filmOffset = this.filmOffset),
          e
        );
      }
    },
    Do = -90,
    zo = 1,
    Dc = class extends Re {
      constructor(t, e, n) {
        (super(), (this.type = "CubeCamera"), (this.renderTarget = n), (this.coordinateSystem = null), (this.activeMipmapLevel = 0));
        let s = new dn(Do, zo, t, e);
        ((s.layers = this.layers), this.add(s));
        let r = new dn(Do, zo, t, e);
        ((r.layers = this.layers), this.add(r));
        let o = new dn(Do, zo, t, e);
        ((o.layers = this.layers), this.add(o));
        let l = new dn(Do, zo, t, e);
        ((l.layers = this.layers), this.add(l));
        let a = new dn(Do, zo, t, e);
        ((a.layers = this.layers), this.add(a));
        let c = new dn(Do, zo, t, e);
        ((c.layers = this.layers), this.add(c));
      }
      updateCoordinateSystem() {
        let t = this.coordinateSystem,
          e = this.children.concat(),
          [n, s, r, o, l, a] = e;
        for (let c of e) this.remove(c);
        if (t === Gi)
          (n.up.set(0, 1, 0),
            n.lookAt(1, 0, 0),
            s.up.set(0, 1, 0),
            s.lookAt(-1, 0, 0),
            r.up.set(0, 0, -1),
            r.lookAt(0, 1, 0),
            o.up.set(0, 0, 1),
            o.lookAt(0, -1, 0),
            l.up.set(0, 1, 0),
            l.lookAt(0, 0, 1),
            a.up.set(0, 1, 0),
            a.lookAt(0, 0, -1));
        else if (t === Wa)
          (n.up.set(0, -1, 0),
            n.lookAt(-1, 0, 0),
            s.up.set(0, -1, 0),
            s.lookAt(1, 0, 0),
            r.up.set(0, 0, 1),
            r.lookAt(0, 1, 0),
            o.up.set(0, 0, -1),
            o.lookAt(0, -1, 0),
            l.up.set(0, -1, 0),
            l.lookAt(0, 0, 1),
            a.up.set(0, -1, 0),
            a.lookAt(0, 0, -1));
        else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
        for (let c of e) (this.add(c), c.updateMatrixWorld());
      }
      update(t, e) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: n, activeMipmapLevel: s } = this;
        this.coordinateSystem !== t.coordinateSystem && ((this.coordinateSystem = t.coordinateSystem), this.updateCoordinateSystem());
        let [r, o, l, a, c, u] = this.children,
          h = t.getRenderTarget(),
          d = t.getActiveCubeFace(),
          p = t.getActiveMipmapLevel(),
          m = t.xr.enabled;
        t.xr.enabled = !1;
        let x = n.texture.generateMipmaps;
        ((n.texture.generateMipmaps = !1),
          t.setRenderTarget(n, 0, s),
          t.render(e, r),
          t.setRenderTarget(n, 1, s),
          t.render(e, o),
          t.setRenderTarget(n, 2, s),
          t.render(e, l),
          t.setRenderTarget(n, 3, s),
          t.render(e, a),
          t.setRenderTarget(n, 4, s),
          t.render(e, c),
          (n.texture.generateMipmaps = x),
          t.setRenderTarget(n, 5, s),
          t.render(e, u),
          t.setRenderTarget(h, d, p),
          (t.xr.enabled = m),
          (n.texture.needsPMREMUpdate = !0));
      }
    },
    el = class extends An {
      constructor(t = [], e = no, n, s, r, o, l, a, c, u) {
        (super(t, e, n, s, r, o, l, a, c, u), (this.isCubeTexture = !0), (this.flipY = !1));
      }
      get images() {
        return this.image;
      }
      set images(t) {
        this.image = t;
      }
    },
    zc = class extends jn {
      constructor(t = 1, e = {}) {
        (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
        let n = { width: t, height: t, depth: 1 },
          s = [n, n, n, n, n, n];
        ((this.texture = new el(s)), this._setTextureOptions(e), (this.texture.isRenderTargetTexture = !0));
      }
      fromEquirectangularTexture(t, e) {
        ((this.texture.type = e.type),
          (this.texture.colorSpace = e.colorSpace),
          (this.texture.generateMipmaps = e.generateMipmaps),
          (this.texture.minFilter = e.minFilter),
          (this.texture.magFilter = e.magFilter));
        let n = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
          },
          s = new xn(5, 5, 5),
          r = new sn({
            name: "CubemapFromEquirect",
            uniforms: ro(n.uniforms),
            vertexShader: n.vertexShader,
            fragmentShader: n.fragmentShader,
            side: Mn,
            blending: Zs,
          });
        r.uniforms.tEquirect.value = e;
        let o = new yt(s, r),
          l = e.minFilter;
        return (
          e.minFilter === ti && (e.minFilter = Sn),
          new Dc(1, 10, this).update(t, o),
          (e.minFilter = l),
          o.geometry.dispose(),
          o.material.dispose(),
          this
        );
      }
      clear(t, e = !0, n = !0, s = !0) {
        let r = t.getRenderTarget();
        for (let o = 0; o < 6; o++) (t.setRenderTarget(this, o), t.clear(e, n, s));
        t.setRenderTarget(r);
      }
    },
    Xe = class extends Re {
      constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
      }
    },
    ay = { type: "move" },
    Jo = class {
      constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
      }
      getHandSpace() {
        return (
          this._hand === null &&
            ((this._hand = new Xe()),
            (this._hand.matrixAutoUpdate = !1),
            (this._hand.visible = !1),
            (this._hand.joints = {}),
            (this._hand.inputState = { pinching: !1 })),
          this._hand
        );
      }
      getTargetRaySpace() {
        return (
          this._targetRay === null &&
            ((this._targetRay = new Xe()),
            (this._targetRay.matrixAutoUpdate = !1),
            (this._targetRay.visible = !1),
            (this._targetRay.hasLinearVelocity = !1),
            (this._targetRay.linearVelocity = new D()),
            (this._targetRay.hasAngularVelocity = !1),
            (this._targetRay.angularVelocity = new D())),
          this._targetRay
        );
      }
      getGripSpace() {
        return (
          this._grip === null &&
            ((this._grip = new Xe()),
            (this._grip.matrixAutoUpdate = !1),
            (this._grip.visible = !1),
            (this._grip.hasLinearVelocity = !1),
            (this._grip.linearVelocity = new D()),
            (this._grip.hasAngularVelocity = !1),
            (this._grip.angularVelocity = new D())),
          this._grip
        );
      }
      dispatchEvent(t) {
        return (
          this._targetRay !== null && this._targetRay.dispatchEvent(t),
          this._grip !== null && this._grip.dispatchEvent(t),
          this._hand !== null && this._hand.dispatchEvent(t),
          this
        );
      }
      connect(t) {
        if (t && t.hand) {
          let e = this._hand;
          if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
        }
        return (this.dispatchEvent({ type: "connected", data: t }), this);
      }
      disconnect(t) {
        return (
          this.dispatchEvent({ type: "disconnected", data: t }),
          this._targetRay !== null && (this._targetRay.visible = !1),
          this._grip !== null && (this._grip.visible = !1),
          this._hand !== null && (this._hand.visible = !1),
          this
        );
      }
      update(t, e, n) {
        let s = null,
          r = null,
          o = null,
          l = this._targetRay,
          a = this._grip,
          c = this._hand;
        if (t && e.session.visibilityState !== "visible-blurred") {
          if (c && t.hand) {
            o = !0;
            for (let x of t.hand.values()) {
              let g = e.getJointPose(x, n),
                f = this._getHandJoint(c, x);
              (g !== null &&
                (f.matrix.fromArray(g.transform.matrix),
                f.matrix.decompose(f.position, f.rotation, f.scale),
                (f.matrixWorldNeedsUpdate = !0),
                (f.jointRadius = g.radius)),
                (f.visible = g !== null));
            }
            let u = c.joints["index-finger-tip"],
              h = c.joints["thumb-tip"],
              d = u.position.distanceTo(h.position),
              p = 0.02,
              m = 0.005;
            c.inputState.pinching && d > p + m
              ? ((c.inputState.pinching = !1), this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this }))
              : !c.inputState.pinching &&
                d <= p - m &&
                ((c.inputState.pinching = !0), this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
          } else
            a !== null &&
              t.gripSpace &&
              ((r = e.getPose(t.gripSpace, n)),
              r !== null &&
                (a.matrix.fromArray(r.transform.matrix),
                a.matrix.decompose(a.position, a.rotation, a.scale),
                (a.matrixWorldNeedsUpdate = !0),
                r.linearVelocity ? ((a.hasLinearVelocity = !0), a.linearVelocity.copy(r.linearVelocity)) : (a.hasLinearVelocity = !1),
                r.angularVelocity
                  ? ((a.hasAngularVelocity = !0), a.angularVelocity.copy(r.angularVelocity))
                  : (a.hasAngularVelocity = !1)));
          l !== null &&
            ((s = e.getPose(t.targetRaySpace, n)),
            s === null && r !== null && (s = r),
            s !== null &&
              (l.matrix.fromArray(s.transform.matrix),
              l.matrix.decompose(l.position, l.rotation, l.scale),
              (l.matrixWorldNeedsUpdate = !0),
              s.linearVelocity ? ((l.hasLinearVelocity = !0), l.linearVelocity.copy(s.linearVelocity)) : (l.hasLinearVelocity = !1),
              s.angularVelocity ? ((l.hasAngularVelocity = !0), l.angularVelocity.copy(s.angularVelocity)) : (l.hasAngularVelocity = !1),
              this.dispatchEvent(ay)));
        }
        return (
          l !== null && (l.visible = s !== null),
          a !== null && (a.visible = r !== null),
          c !== null && (c.visible = o !== null),
          this
        );
      }
      _getHandJoint(t, e) {
        if (t.joints[e.jointName] === void 0) {
          let n = new Xe();
          ((n.matrixAutoUpdate = !1), (n.visible = !1), (t.joints[e.jointName] = n), t.add(n));
        }
        return t.joints[e.jointName];
      }
    },
    vr = class i {
      constructor(t, e = 25e-5) {
        ((this.isFogExp2 = !0), (this.name = ""), (this.color = new bt(t)), (this.density = e));
      }
      clone() {
        return new i(this.color, this.density);
      }
      toJSON() {
        return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
      }
    };
  var qr = class extends Re {
      constructor() {
        (super(),
          (this.isScene = !0),
          (this.type = "Scene"),
          (this.background = null),
          (this.environment = null),
          (this.fog = null),
          (this.backgroundBlurriness = 0),
          (this.backgroundIntensity = 1),
          (this.backgroundRotation = new Vn()),
          (this.environmentIntensity = 1),
          (this.environmentRotation = new Vn()),
          (this.overrideMaterial = null),
          typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          t.background !== null && (this.background = t.background.clone()),
          t.environment !== null && (this.environment = t.environment.clone()),
          t.fog !== null && (this.fog = t.fog.clone()),
          (this.backgroundBlurriness = t.backgroundBlurriness),
          (this.backgroundIntensity = t.backgroundIntensity),
          this.backgroundRotation.copy(t.backgroundRotation),
          (this.environmentIntensity = t.environmentIntensity),
          this.environmentRotation.copy(t.environmentRotation),
          t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          this.fog !== null && (e.object.fog = this.fog.toJSON()),
          this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness),
          this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity),
          (e.object.backgroundRotation = this.backgroundRotation.toArray()),
          this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity),
          (e.object.environmentRotation = this.environmentRotation.toArray()),
          e
        );
      }
    },
    Go = class {
      constructor(t, e) {
        ((this.isInterleavedBuffer = !0),
          (this.array = t),
          (this.stride = e),
          (this.count = t !== void 0 ? t.length / e : 0),
          (this.usage = Pc),
          (this.updateRanges = []),
          (this.version = 0),
          (this.uuid = ji()));
      }
      onUploadCallback() {}
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      setUsage(t) {
        return ((this.usage = t), this);
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(t) {
        return (
          (this.array = new t.array.constructor(t.array)),
          (this.count = t.count),
          (this.stride = t.stride),
          (this.usage = t.usage),
          this
        );
      }
      copyAt(t, e, n) {
        ((t *= this.stride), (n *= e.stride));
        for (let s = 0, r = this.stride; s < r; s++) this.array[t + s] = e.array[n + s];
        return this;
      }
      set(t, e = 0) {
        return (this.array.set(t, e), this);
      }
      clone(t) {
        (t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
          this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ji()),
          t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer));
        let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),
          n = new this.constructor(e, this.stride);
        return (n.setUsage(this.usage), n);
      }
      onUpload(t) {
        return ((this.onUploadCallback = t), this);
      }
      toJSON(t) {
        return (
          t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
          this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ji()),
          t.arrayBuffers[this.array.buffer._uuid] === void 0 &&
            (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
          { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride }
        );
      }
    },
    Yn = new D(),
    jo = class i {
      constructor(t, e, n, s = !1) {
        ((this.isInterleavedBufferAttribute = !0),
          (this.name = ""),
          (this.data = t),
          (this.itemSize = e),
          (this.offset = n),
          (this.normalized = s));
      }
      get count() {
        return this.data.count;
      }
      get array() {
        return this.data.array;
      }
      set needsUpdate(t) {
        this.data.needsUpdate = t;
      }
      applyMatrix4(t) {
        for (let e = 0, n = this.data.count; e < n; e++)
          (Yn.fromBufferAttribute(this, e), Yn.applyMatrix4(t), this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
      }
      applyNormalMatrix(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (Yn.fromBufferAttribute(this, e), Yn.applyNormalMatrix(t), this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
      }
      transformDirection(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (Yn.fromBufferAttribute(this, e), Yn.transformDirection(t), this.setXYZ(e, Yn.x, Yn.y, Yn.z));
        return this;
      }
      getComponent(t, e) {
        let n = this.array[t * this.data.stride + this.offset + e];
        return (this.normalized && (n = Ji(n, this.array)), n);
      }
      setComponent(t, e, n) {
        return (this.normalized && (n = $e(n, this.array)), (this.data.array[t * this.data.stride + this.offset + e] = n), this);
      }
      setX(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.data.array[t * this.data.stride + this.offset] = e), this);
      }
      setY(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.data.array[t * this.data.stride + this.offset + 1] = e), this);
      }
      setZ(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.data.array[t * this.data.stride + this.offset + 2] = e), this);
      }
      setW(t, e) {
        return (this.normalized && (e = $e(e, this.array)), (this.data.array[t * this.data.stride + this.offset + 3] = e), this);
      }
      getX(t) {
        let e = this.data.array[t * this.data.stride + this.offset];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      getY(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 1];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      getZ(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 2];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      getW(t) {
        let e = this.data.array[t * this.data.stride + this.offset + 3];
        return (this.normalized && (e = Ji(e, this.array)), e);
      }
      setXY(t, e, n) {
        return (
          (t = t * this.data.stride + this.offset),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array))),
          (this.data.array[t + 0] = e),
          (this.data.array[t + 1] = n),
          this
        );
      }
      setXYZ(t, e, n, s) {
        return (
          (t = t * this.data.stride + this.offset),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array)), (s = $e(s, this.array))),
          (this.data.array[t + 0] = e),
          (this.data.array[t + 1] = n),
          (this.data.array[t + 2] = s),
          this
        );
      }
      setXYZW(t, e, n, s, r) {
        return (
          (t = t * this.data.stride + this.offset),
          this.normalized && ((e = $e(e, this.array)), (n = $e(n, this.array)), (s = $e(s, this.array)), (r = $e(r, this.array))),
          (this.data.array[t + 0] = e),
          (this.data.array[t + 1] = n),
          (this.data.array[t + 2] = s),
          (this.data.array[t + 3] = r),
          this
        );
      }
      clone(t) {
        if (t === void 0) {
          console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
          let e = [];
          for (let n = 0; n < this.count; n++) {
            let s = n * this.data.stride + this.offset;
            for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
          }
          return new se(new this.array.constructor(e), this.itemSize, this.normalized);
        } else
          return (
            t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
            t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
            new i(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
          );
      }
      toJSON(t) {
        if (t === void 0) {
          console.log(
            "THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
          );
          let e = [];
          for (let n = 0; n < this.count; n++) {
            let s = n * this.data.stride + this.offset;
            for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
          }
          return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
        } else
          return (
            t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
            t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)),
            {
              isInterleavedBufferAttribute: !0,
              itemSize: this.itemSize,
              data: this.data.uuid,
              offset: this.offset,
              normalized: this.normalized,
            }
          );
      }
    };
  var U0 = new D(),
    P0 = new Se(),
    C0 = new Se(),
    ly = new D(),
    L0 = new qt(),
    vc = new D(),
    xd = new Kn(),
    $0 = new qt(),
    yd = new Wr(),
    Ns = class extends yt {
      constructor(t, e) {
        (super(t, e),
          (this.isSkinnedMesh = !0),
          (this.type = "SkinnedMesh"),
          (this.bindMode = Rd),
          (this.bindMatrix = new qt()),
          (this.bindMatrixInverse = new qt()),
          (this.boundingBox = null),
          (this.boundingSphere = null));
      }
      computeBoundingBox() {
        let t = this.geometry;
        (this.boundingBox === null && (this.boundingBox = new yi()), this.boundingBox.makeEmpty());
        let e = t.getAttribute("position");
        for (let n = 0; n < e.count; n++) (this.getVertexPosition(n, vc), this.boundingBox.expandByPoint(vc));
      }
      computeBoundingSphere() {
        let t = this.geometry;
        (this.boundingSphere === null && (this.boundingSphere = new Kn()), this.boundingSphere.makeEmpty());
        let e = t.getAttribute("position");
        for (let n = 0; n < e.count; n++) (this.getVertexPosition(n, vc), this.boundingSphere.expandByPoint(vc));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.bindMode = t.bindMode),
          this.bindMatrix.copy(t.bindMatrix),
          this.bindMatrixInverse.copy(t.bindMatrixInverse),
          (this.skeleton = t.skeleton),
          t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
          t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()),
          this
        );
      }
      raycast(t, e) {
        let n = this.material,
          s = this.matrixWorld;
        n !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          xd.copy(this.boundingSphere),
          xd.applyMatrix4(s),
          t.ray.intersectsSphere(xd) !== !1 &&
            ($0.copy(s).invert(),
            yd.copy(t.ray).applyMatrix4($0),
            !(this.boundingBox !== null && yd.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, yd)));
      }
      getVertexPosition(t, e) {
        return (super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e);
      }
      bind(t, e) {
        ((this.skeleton = t),
          e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), (e = this.matrixWorld)),
          this.bindMatrix.copy(e),
          this.bindMatrixInverse.copy(e).invert());
      }
      pose() {
        this.skeleton.pose();
      }
      normalizeSkinWeights() {
        let t = new Se(),
          e = this.geometry.attributes.skinWeight;
        for (let n = 0, s = e.count; n < s; n++) {
          t.fromBufferAttribute(e, n);
          let r = 1 / t.manhattanLength();
          (r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w));
        }
      }
      updateMatrixWorld(t) {
        (super.updateMatrixWorld(t),
          this.bindMode === Rd
            ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
            : this.bindMode === Tm
              ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
              : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode));
      }
      applyBoneTransform(t, e) {
        let n = this.skeleton,
          s = this.geometry;
        (P0.fromBufferAttribute(s.attributes.skinIndex, t),
          C0.fromBufferAttribute(s.attributes.skinWeight, t),
          U0.copy(e).applyMatrix4(this.bindMatrix),
          e.set(0, 0, 0));
        for (let r = 0; r < 4; r++) {
          let o = C0.getComponent(r);
          if (o !== 0) {
            let l = P0.getComponent(r);
            (L0.multiplyMatrices(n.bones[l].matrixWorld, n.boneInverses[l]), e.addScaledVector(ly.copy(U0).applyMatrix4(L0), o));
          }
        }
        return e.applyMatrix4(this.bindMatrixInverse);
      }
    },
    Ko = class extends Re {
      constructor() {
        (super(), (this.isBone = !0), (this.type = "Bone"));
      }
    },
    Zr = class extends An {
      constructor(t = null, e = 1, n = 1, s, r, o, l, a, c = Bn, u = Bn, h, d) {
        (super(null, o, l, a, c, u, s, r, h, d),
          (this.isDataTexture = !0),
          (this.image = { data: t, width: e, height: n }),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1));
      }
    },
    D0 = new qt(),
    cy = new qt(),
    nl = class i {
      constructor(t = [], e = []) {
        ((this.uuid = ji()),
          (this.bones = t.slice(0)),
          (this.boneInverses = e),
          (this.boneMatrices = null),
          (this.boneTexture = null),
          this.init());
      }
      init() {
        let t = this.bones,
          e = this.boneInverses;
        if (((this.boneMatrices = new Float32Array(t.length * 16)), e.length === 0)) this.calculateInverses();
        else if (t.length !== e.length) {
          (console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), (this.boneInverses = []));
          for (let n = 0, s = this.bones.length; n < s; n++) this.boneInverses.push(new qt());
        }
      }
      calculateInverses() {
        this.boneInverses.length = 0;
        for (let t = 0, e = this.bones.length; t < e; t++) {
          let n = new qt();
          (this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n));
        }
      }
      pose() {
        for (let t = 0, e = this.bones.length; t < e; t++) {
          let n = this.bones[t];
          n && n.matrixWorld.copy(this.boneInverses[t]).invert();
        }
        for (let t = 0, e = this.bones.length; t < e; t++) {
          let n = this.bones[t];
          n &&
            (n.parent && n.parent.isBone
              ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld))
              : n.matrix.copy(n.matrixWorld),
            n.matrix.decompose(n.position, n.quaternion, n.scale));
        }
      }
      update() {
        let t = this.bones,
          e = this.boneInverses,
          n = this.boneMatrices,
          s = this.boneTexture;
        for (let r = 0, o = t.length; r < o; r++) {
          let l = t[r] ? t[r].matrixWorld : cy;
          (D0.multiplyMatrices(l, e[r]), D0.toArray(n, r * 16));
        }
        s !== null && (s.needsUpdate = !0);
      }
      clone() {
        return new i(this.bones, this.boneInverses);
      }
      computeBoneTexture() {
        let t = Math.sqrt(this.bones.length * 4);
        ((t = Math.ceil(t / 4) * 4), (t = Math.max(t, 4)));
        let e = new Float32Array(t * t * 4);
        e.set(this.boneMatrices);
        let n = new Zr(e, t, t, bi, $i);
        return ((n.needsUpdate = !0), (this.boneMatrices = e), (this.boneTexture = n), this);
      }
      getBoneByName(t) {
        for (let e = 0, n = this.bones.length; e < n; e++) {
          let s = this.bones[e];
          if (s.name === t) return s;
        }
      }
      dispose() {
        this.boneTexture !== null && (this.boneTexture.dispose(), (this.boneTexture = null));
      }
      fromJSON(t, e) {
        this.uuid = t.uuid;
        for (let n = 0, s = t.bones.length; n < s; n++) {
          let r = t.bones[n],
            o = e[r];
          (o === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), (o = new Ko())),
            this.bones.push(o),
            this.boneInverses.push(new qt().fromArray(t.boneInverses[n])));
        }
        return (this.init(), this);
      }
      toJSON() {
        let t = { metadata: { version: 4.7, type: "Skeleton", generator: "Skeleton.toJSON" }, bones: [], boneInverses: [] };
        t.uuid = this.uuid;
        let e = this.bones,
          n = this.boneInverses;
        for (let s = 0, r = e.length; s < r; s++) {
          let o = e[s];
          t.bones.push(o.uuid);
          let l = n[s];
          t.boneInverses.push(l.toArray());
        }
        return t;
      }
    },
    oi = class extends se {
      constructor(t, e, n, s = 1) {
        (super(t, e, n), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = s));
      }
      copy(t) {
        return (super.copy(t), (this.meshPerAttribute = t.meshPerAttribute), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.meshPerAttribute = this.meshPerAttribute), (t.isInstancedBufferAttribute = !0), t);
      }
    },
    ko = new qt(),
    z0 = new qt(),
    bc = [],
    k0 = new yi(),
    hy = new qt(),
    Ha = new yt(),
    Ba = new Kn(),
    ai = class extends yt {
      constructor(t, e, n) {
        (super(t, e),
          (this.isInstancedMesh = !0),
          (this.instanceMatrix = new oi(new Float32Array(n * 16), 16)),
          (this.instanceColor = null),
          (this.morphTexture = null),
          (this.count = n),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        for (let s = 0; s < n; s++) this.setMatrixAt(s, hy);
      }
      computeBoundingBox() {
        let t = this.geometry,
          e = this.count;
        (this.boundingBox === null && (this.boundingBox = new yi()),
          t.boundingBox === null && t.computeBoundingBox(),
          this.boundingBox.makeEmpty());
        for (let n = 0; n < e; n++) (this.getMatrixAt(n, ko), k0.copy(t.boundingBox).applyMatrix4(ko), this.boundingBox.union(k0));
      }
      computeBoundingSphere() {
        let t = this.geometry,
          e = this.count;
        (this.boundingSphere === null && (this.boundingSphere = new Kn()),
          t.boundingSphere === null && t.computeBoundingSphere(),
          this.boundingSphere.makeEmpty());
        for (let n = 0; n < e; n++) (this.getMatrixAt(n, ko), Ba.copy(t.boundingSphere).applyMatrix4(ko), this.boundingSphere.union(Ba));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.instanceMatrix.copy(t.instanceMatrix),
          t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()),
          t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()),
          (this.count = t.count),
          t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
          t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()),
          this
        );
      }
      getColorAt(t, e) {
        e.fromArray(this.instanceColor.array, t * 3);
      }
      getMatrixAt(t, e) {
        e.fromArray(this.instanceMatrix.array, t * 16);
      }
      getMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = this.morphTexture.source.data.data,
          r = n.length + 1,
          o = t * r + 1;
        for (let l = 0; l < n.length; l++) n[l] = s[o + l];
      }
      raycast(t, e) {
        let n = this.matrixWorld,
          s = this.count;
        if (
          ((Ha.geometry = this.geometry),
          (Ha.material = this.material),
          Ha.material !== void 0 &&
            (this.boundingSphere === null && this.computeBoundingSphere(),
            Ba.copy(this.boundingSphere),
            Ba.applyMatrix4(n),
            t.ray.intersectsSphere(Ba) !== !1))
        )
          for (let r = 0; r < s; r++) {
            (this.getMatrixAt(r, ko), z0.multiplyMatrices(n, ko), (Ha.matrixWorld = z0), Ha.raycast(t, bc));
            for (let o = 0, l = bc.length; o < l; o++) {
              let a = bc[o];
              ((a.instanceId = r), (a.object = this), e.push(a));
            }
            bc.length = 0;
          }
      }
      setColorAt(t, e) {
        (this.instanceColor === null && (this.instanceColor = new oi(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
          e.toArray(this.instanceColor.array, t * 3));
      }
      setMatrixAt(t, e) {
        e.toArray(this.instanceMatrix.array, t * 16);
      }
      setMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = n.length + 1;
        this.morphTexture === null && (this.morphTexture = new Zr(new Float32Array(s * this.count), s, this.count, gh, $i));
        let r = this.morphTexture.source.data.data,
          o = 0;
        for (let c = 0; c < n.length; c++) o += n[c];
        let l = this.geometry.morphTargetsRelative ? 1 : 1 - o,
          a = s * t;
        ((r[a] = l), r.set(n, a + 1));
      }
      updateMorphTargets() {}
      dispose() {
        (this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)));
      }
    },
    vd = new D(),
    uy = new D(),
    dy = new le(),
    is = class {
      constructor(t = new D(1, 0, 0), e = 0) {
        ((this.isPlane = !0), (this.normal = t), (this.constant = e));
      }
      set(t, e) {
        return (this.normal.copy(t), (this.constant = e), this);
      }
      setComponents(t, e, n, s) {
        return (this.normal.set(t, e, n), (this.constant = s), this);
      }
      setFromNormalAndCoplanarPoint(t, e) {
        return (this.normal.copy(t), (this.constant = -e.dot(this.normal)), this);
      }
      setFromCoplanarPoints(t, e, n) {
        let s = vd.subVectors(n, e).cross(uy.subVectors(t, e)).normalize();
        return (this.setFromNormalAndCoplanarPoint(s, t), this);
      }
      copy(t) {
        return (this.normal.copy(t.normal), (this.constant = t.constant), this);
      }
      normalize() {
        let t = 1 / this.normal.length();
        return (this.normal.multiplyScalar(t), (this.constant *= t), this);
      }
      negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
      }
      distanceToPoint(t) {
        return this.normal.dot(t) + this.constant;
      }
      distanceToSphere(t) {
        return this.distanceToPoint(t.center) - t.radius;
      }
      projectPoint(t, e) {
        return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
      }
      intersectLine(t, e) {
        let n = t.delta(vd),
          s = this.normal.dot(n);
        if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
        let r = -(t.start.dot(this.normal) + this.constant) / s;
        return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
      }
      intersectsLine(t) {
        let e = this.distanceToPoint(t.start),
          n = this.distanceToPoint(t.end);
        return (e < 0 && n > 0) || (n < 0 && e > 0);
      }
      intersectsBox(t) {
        return t.intersectsPlane(this);
      }
      intersectsSphere(t) {
        return t.intersectsPlane(this);
      }
      coplanarPoint(t) {
        return t.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(t, e) {
        let n = e || dy.getNormalMatrix(t),
          s = this.coplanarPoint(vd).applyMatrix4(t),
          r = this.normal.applyMatrix3(n).normalize();
        return ((this.constant = -s.dot(r)), this);
      }
      translate(t) {
        return ((this.constant -= t.dot(this.normal)), this);
      }
      equals(t) {
        return t.normal.equals(this.normal) && t.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    Vr = new Kn(),
    fy = new Tt(0.5, 0.5),
    _c = new D(),
    Wo = class {
      constructor(t = new is(), e = new is(), n = new is(), s = new is(), r = new is(), o = new is()) {
        this.planes = [t, e, n, s, r, o];
      }
      set(t, e, n, s, r, o) {
        let l = this.planes;
        return (l[0].copy(t), l[1].copy(e), l[2].copy(n), l[3].copy(s), l[4].copy(r), l[5].copy(o), this);
      }
      copy(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
        return this;
      }
      setFromProjectionMatrix(t, e = Gi, n = !1) {
        let s = this.planes,
          r = t.elements,
          o = r[0],
          l = r[1],
          a = r[2],
          c = r[3],
          u = r[4],
          h = r[5],
          d = r[6],
          p = r[7],
          m = r[8],
          x = r[9],
          g = r[10],
          f = r[11],
          y = r[12],
          v = r[13],
          b = r[14],
          _ = r[15];
        if (
          (s[0].setComponents(c - o, p - u, f - m, _ - y).normalize(),
          s[1].setComponents(c + o, p + u, f + m, _ + y).normalize(),
          s[2].setComponents(c + l, p + h, f + x, _ + v).normalize(),
          s[3].setComponents(c - l, p - h, f - x, _ - v).normalize(),
          n)
        )
          (s[4].setComponents(a, d, g, b).normalize(), s[5].setComponents(c - a, p - d, f - g, _ - b).normalize());
        else if ((s[4].setComponents(c - a, p - d, f - g, _ - b).normalize(), e === Gi))
          s[5].setComponents(c + a, p + d, f + g, _ + b).normalize();
        else if (e === Wa) s[5].setComponents(a, d, g, b).normalize();
        else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
        return this;
      }
      intersectsObject(t) {
        if (t.boundingSphere !== void 0)
          (t.boundingSphere === null && t.computeBoundingSphere(), Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
        else {
          let e = t.geometry;
          (e.boundingSphere === null && e.computeBoundingSphere(), Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
        }
        return this.intersectsSphere(Vr);
      }
      intersectsSprite(t) {
        Vr.center.set(0, 0, 0);
        let e = fy.distanceTo(t.center);
        return ((Vr.radius = 0.7071067811865476 + e), Vr.applyMatrix4(t.matrixWorld), this.intersectsSphere(Vr));
      }
      intersectsSphere(t) {
        let e = this.planes,
          n = t.center,
          s = -t.radius;
        for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
        return !0;
      }
      intersectsBox(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) {
          let s = e[n];
          if (
            ((_c.x = s.normal.x > 0 ? t.max.x : t.min.x),
            (_c.y = s.normal.y > 0 ? t.max.y : t.min.y),
            (_c.z = s.normal.z > 0 ? t.max.z : t.min.z),
            s.distanceToPoint(_c) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    };
  var br = class extends ri {
      constructor(t) {
        (super(),
          (this.isLineBasicMaterial = !0),
          (this.type = "LineBasicMaterial"),
          (this.color = new bt(16777215)),
          (this.map = null),
          (this.linewidth = 1),
          (this.linecap = "round"),
          (this.linejoin = "round"),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.linewidth = t.linewidth),
          (this.linecap = t.linecap),
          (this.linejoin = t.linejoin),
          (this.fog = t.fog),
          this
        );
      }
    },
    kc = new D(),
    Fc = new D(),
    F0 = new qt(),
    Va = new Wr(),
    Mc = new Kn(),
    bd = new D(),
    N0 = new D(),
    Qr = class extends Re {
      constructor(t = new pe(), e = new br()) {
        (super(),
          (this.isLine = !0),
          (this.type = "Line"),
          (this.geometry = t),
          (this.material = e),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      computeLineDistances() {
        let t = this.geometry;
        if (t.index === null) {
          let e = t.attributes.position,
            n = [0];
          for (let s = 1, r = e.count; s < r; s++)
            (kc.fromBufferAttribute(e, s - 1), Fc.fromBufferAttribute(e, s), (n[s] = n[s - 1]), (n[s] += kc.distanceTo(Fc)));
          t.setAttribute("lineDistance", new ae(n, 1));
        } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        return this;
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.matrixWorld,
          r = t.params.Line.threshold,
          o = n.drawRange;
        if (
          (n.boundingSphere === null && n.computeBoundingSphere(),
          Mc.copy(n.boundingSphere),
          Mc.applyMatrix4(s),
          (Mc.radius += r),
          t.ray.intersectsSphere(Mc) === !1)
        )
          return;
        (F0.copy(s).invert(), Va.copy(t.ray).applyMatrix4(F0));
        let l = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
          a = l * l,
          c = this.isLineSegments ? 2 : 1,
          u = n.index,
          d = n.attributes.position;
        if (u !== null) {
          let p = Math.max(0, o.start),
            m = Math.min(u.count, o.start + o.count);
          for (let x = p, g = m - 1; x < g; x += c) {
            let f = u.getX(x),
              y = u.getX(x + 1),
              v = wc(this, t, Va, a, f, y, x);
            v && e.push(v);
          }
          if (this.isLineLoop) {
            let x = u.getX(m - 1),
              g = u.getX(p),
              f = wc(this, t, Va, a, x, g, m - 1);
            f && e.push(f);
          }
        } else {
          let p = Math.max(0, o.start),
            m = Math.min(d.count, o.start + o.count);
          for (let x = p, g = m - 1; x < g; x += c) {
            let f = wc(this, t, Va, a, x, x + 1, x);
            f && e.push(f);
          }
          if (this.isLineLoop) {
            let x = wc(this, t, Va, a, m - 1, p, m - 1);
            x && e.push(x);
          }
        }
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
            for (let r = 0, o = s.length; r < o; r++) {
              let l = s[r].name || String(r);
              (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[l] = r));
            }
          }
        }
      }
    };
  function wc(i, t, e, n, s, r, o) {
    let l = i.geometry.attributes.position;
    if ((kc.fromBufferAttribute(l, s), Fc.fromBufferAttribute(l, r), e.distanceSqToSegment(kc, Fc, bd, N0) > n)) return;
    bd.applyMatrix4(i.matrixWorld);
    let c = t.ray.origin.distanceTo(bd);
    if (!(c < t.near || c > t.far))
      return {
        distance: c,
        point: N0.clone().applyMatrix4(i.matrixWorld),
        index: o,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: i,
      };
  }
  var H0 = new D(),
    B0 = new D(),
    Hs = class extends Qr {
      constructor(t, e) {
        (super(t, e), (this.isLineSegments = !0), (this.type = "LineSegments"));
      }
      computeLineDistances() {
        let t = this.geometry;
        if (t.index === null) {
          let e = t.attributes.position,
            n = [];
          for (let s = 0, r = e.count; s < r; s += 2)
            (H0.fromBufferAttribute(e, s),
              B0.fromBufferAttribute(e, s + 1),
              (n[s] = s === 0 ? 0 : n[s - 1]),
              (n[s + 1] = n[s] + H0.distanceTo(B0)));
          t.setAttribute("lineDistance", new ae(n, 1));
        } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        return this;
      }
    },
    il = class extends Qr {
      constructor(t, e) {
        (super(t, e), (this.isLineLoop = !0), (this.type = "LineLoop"));
      }
    },
    _r = class extends ri {
      constructor(t) {
        (super(),
          (this.isPointsMaterial = !0),
          (this.type = "PointsMaterial"),
          (this.color = new bt(16777215)),
          (this.map = null),
          (this.alphaMap = null),
          (this.size = 1),
          (this.sizeAttenuation = !0),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.size = t.size),
          (this.sizeAttenuation = t.sizeAttenuation),
          (this.fog = t.fog),
          this
        );
      }
    },
    V0 = new qt(),
    Cd = new Wr(),
    Tc = new Kn(),
    Ec = new D(),
    Ci = class extends Re {
      constructor(t = new pe(), e = new _r()) {
        (super(),
          (this.isPoints = !0),
          (this.type = "Points"),
          (this.geometry = t),
          (this.material = e),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.matrixWorld,
          r = t.params.Points.threshold,
          o = n.drawRange;
        if (
          (n.boundingSphere === null && n.computeBoundingSphere(),
          Tc.copy(n.boundingSphere),
          Tc.applyMatrix4(s),
          (Tc.radius += r),
          t.ray.intersectsSphere(Tc) === !1)
        )
          return;
        (V0.copy(s).invert(), Cd.copy(t.ray).applyMatrix4(V0));
        let l = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
          a = l * l,
          c = n.index,
          h = n.attributes.position;
        if (c !== null) {
          let d = Math.max(0, o.start),
            p = Math.min(c.count, o.start + o.count);
          for (let m = d, x = p; m < x; m++) {
            let g = c.getX(m);
            (Ec.fromBufferAttribute(h, g), O0(Ec, g, a, s, t, e, this));
          }
        } else {
          let d = Math.max(0, o.start),
            p = Math.min(h.count, o.start + o.count);
          for (let m = d, x = p; m < x; m++) (Ec.fromBufferAttribute(h, m), O0(Ec, m, a, s, t, e, this));
        }
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
            for (let r = 0, o = s.length; r < o; r++) {
              let l = s[r].name || String(r);
              (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[l] = r));
            }
          }
        }
      }
    };
  function O0(i, t, e, n, s, r, o) {
    let l = Cd.distanceSqToPoint(i);
    if (l < e) {
      let a = new D();
      (Cd.closestPointToPoint(i, a), a.applyMatrix4(n));
      let c = s.ray.origin.distanceTo(a);
      if (c < s.near || c > s.far) return;
      r.push({ distance: c, distanceToRay: Math.sqrt(l), point: a, index: t, face: null, faceIndex: null, barycoord: null, object: o });
    }
  }
  var Bs = class extends An {
      constructor(t, e, n, s, r, o, l, a, c) {
        (super(t, e, n, s, r, o, l, a, c), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
      }
    },
    Yr = class extends An {
      constructor(t, e, n = wr, s, r, o, l = Bn, a = Bn, c, u = Bo, h = 1) {
        if (u !== Bo && u !== ea) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
        let d = { width: t, height: e, depth: h };
        (super(d, s, r, o, l, a, u, n, c),
          (this.isDepthTexture = !0),
          (this.flipY = !1),
          (this.generateMipmaps = !1),
          (this.compareFunction = null));
      }
      copy(t) {
        return (super.copy(t), (this.source = new Xo(Object.assign({}, t.image))), (this.compareFunction = t.compareFunction), this);
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (this.compareFunction !== null && (e.compareFunction = this.compareFunction), e);
      }
    },
    sl = class extends An {
      constructor(t = null) {
        (super(), (this.sourceTexture = t), (this.isExternalTexture = !0));
      }
      copy(t) {
        return (super.copy(t), (this.sourceTexture = t.sourceTexture), this);
      }
    },
    Wi = class i extends pe {
      constructor(t = 1, e = 1, n = 4, s = 8, r = 1) {
        (super(),
          (this.type = "CapsuleGeometry"),
          (this.parameters = { radius: t, height: e, capSegments: n, radialSegments: s, heightSegments: r }),
          (e = Math.max(0, e)),
          (n = Math.max(1, Math.floor(n))),
          (s = Math.max(3, Math.floor(s))),
          (r = Math.max(1, Math.floor(r))));
        let o = [],
          l = [],
          a = [],
          c = [],
          u = e / 2,
          h = (Math.PI / 2) * t,
          d = e,
          p = 2 * h + d,
          m = n * 2 + r,
          x = s + 1,
          g = new D(),
          f = new D();
        for (let y = 0; y <= m; y++) {
          let v = 0,
            b = 0,
            _ = 0,
            w = 0;
          if (y <= n) {
            let T = y / n,
              M = (T * Math.PI) / 2;
            ((b = -u - t * Math.cos(M)), (_ = t * Math.sin(M)), (w = -t * Math.cos(M)), (v = T * h));
          } else if (y <= n + r) {
            let T = (y - n) / r;
            ((b = -u + T * e), (_ = t), (w = 0), (v = h + T * d));
          } else {
            let T = (y - n - r) / n,
              M = (T * Math.PI) / 2;
            ((b = u + t * Math.sin(M)), (_ = t * Math.cos(M)), (w = t * Math.sin(M)), (v = h + d + T * h));
          }
          let R = Math.max(0, Math.min(1, v / p)),
            I = 0;
          y === 0 ? (I = 0.5 / s) : y === m && (I = -0.5 / s);
          for (let T = 0; T <= s; T++) {
            let M = T / s,
              A = M * Math.PI * 2,
              k = Math.sin(A),
              U = Math.cos(A);
            ((f.x = -_ * U),
              (f.y = b),
              (f.z = _ * k),
              l.push(f.x, f.y, f.z),
              g.set(-_ * U, w, _ * k),
              g.normalize(),
              a.push(g.x, g.y, g.z),
              c.push(M + I, R));
          }
          if (y > 0) {
            let T = (y - 1) * x;
            for (let M = 0; M < s; M++) {
              let A = T + M,
                k = T + M + 1,
                U = y * x + M,
                C = y * x + M + 1;
              (o.push(A, k, U), o.push(k, C, U));
            }
          }
        }
        (this.setIndex(o),
          this.setAttribute("position", new ae(l, 3)),
          this.setAttribute("normal", new ae(a, 3)),
          this.setAttribute("uv", new ae(c, 2)));
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.radius, t.height, t.capSegments, t.radialSegments, t.heightSegments);
      }
    },
    rl = class i extends pe {
      constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
        (super(),
          (this.type = "CircleGeometry"),
          (this.parameters = { radius: t, segments: e, thetaStart: n, thetaLength: s }),
          (e = Math.max(3, e)));
        let r = [],
          o = [],
          l = [],
          a = [],
          c = new D(),
          u = new Tt();
        (o.push(0, 0, 0), l.push(0, 0, 1), a.push(0.5, 0.5));
        for (let h = 0, d = 3; h <= e; h++, d += 3) {
          let p = n + (h / e) * s;
          ((c.x = t * Math.cos(p)),
            (c.y = t * Math.sin(p)),
            o.push(c.x, c.y, c.z),
            l.push(0, 0, 1),
            (u.x = (o[d] / t + 1) / 2),
            (u.y = (o[d + 1] / t + 1) / 2),
            a.push(u.x, u.y));
        }
        for (let h = 1; h <= e; h++) r.push(h, h + 1, 0);
        (this.setIndex(r),
          this.setAttribute("position", new ae(o, 3)),
          this.setAttribute("normal", new ae(l, 3)),
          this.setAttribute("uv", new ae(a, 2)));
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.radius, t.segments, t.thetaStart, t.thetaLength);
      }
    },
    li = class i extends pe {
      constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = !1, l = 0, a = Math.PI * 2) {
        (super(),
          (this.type = "CylinderGeometry"),
          (this.parameters = {
            radiusTop: t,
            radiusBottom: e,
            height: n,
            radialSegments: s,
            heightSegments: r,
            openEnded: o,
            thetaStart: l,
            thetaLength: a,
          }));
        let c = this;
        ((s = Math.floor(s)), (r = Math.floor(r)));
        let u = [],
          h = [],
          d = [],
          p = [],
          m = 0,
          x = [],
          g = n / 2,
          f = 0;
        (y(),
          o === !1 && (t > 0 && v(!0), e > 0 && v(!1)),
          this.setIndex(u),
          this.setAttribute("position", new ae(h, 3)),
          this.setAttribute("normal", new ae(d, 3)),
          this.setAttribute("uv", new ae(p, 2)));
        function y() {
          let b = new D(),
            _ = new D(),
            w = 0,
            R = (e - t) / n;
          for (let I = 0; I <= r; I++) {
            let T = [],
              M = I / r,
              A = M * (e - t) + t;
            for (let k = 0; k <= s; k++) {
              let U = k / s,
                C = U * a + l,
                F = Math.sin(C),
                P = Math.cos(C);
              ((_.x = A * F),
                (_.y = -M * n + g),
                (_.z = A * P),
                h.push(_.x, _.y, _.z),
                b.set(F, R, P).normalize(),
                d.push(b.x, b.y, b.z),
                p.push(U, 1 - M),
                T.push(m++));
            }
            x.push(T);
          }
          for (let I = 0; I < s; I++)
            for (let T = 0; T < r; T++) {
              let M = x[T][I],
                A = x[T + 1][I],
                k = x[T + 1][I + 1],
                U = x[T][I + 1];
              ((t > 0 || T !== 0) && (u.push(M, A, U), (w += 3)), (e > 0 || T !== r - 1) && (u.push(A, k, U), (w += 3)));
            }
          (c.addGroup(f, w, 0), (f += w));
        }
        function v(b) {
          let _ = m,
            w = new Tt(),
            R = new D(),
            I = 0,
            T = b === !0 ? t : e,
            M = b === !0 ? 1 : -1;
          for (let k = 1; k <= s; k++) (h.push(0, g * M, 0), d.push(0, M, 0), p.push(0.5, 0.5), m++);
          let A = m;
          for (let k = 0; k <= s; k++) {
            let C = (k / s) * a + l,
              F = Math.cos(C),
              P = Math.sin(C);
            ((R.x = T * P),
              (R.y = g * M),
              (R.z = T * F),
              h.push(R.x, R.y, R.z),
              d.push(0, M, 0),
              (w.x = F * 0.5 + 0.5),
              (w.y = P * 0.5 * M + 0.5),
              p.push(w.x, w.y),
              m++);
          }
          for (let k = 0; k < s; k++) {
            let U = _ + k,
              C = A + k;
            (b === !0 ? u.push(C, C + 1, U) : u.push(C + 1, C, U), (I += 3));
          }
          (c.addGroup(f, I, b === !0 ? 1 : 2), (f += I));
        }
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
      }
    },
    ol = class i extends li {
      constructor(t = 1, e = 1, n = 32, s = 1, r = !1, o = 0, l = Math.PI * 2) {
        (super(0, t, e, n, s, r, o, l),
          (this.type = "ConeGeometry"),
          (this.parameters = { radius: t, height: e, radialSegments: n, heightSegments: s, openEnded: r, thetaStart: o, thetaLength: l }));
      }
      static fromJSON(t) {
        return new i(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
      }
    },
    Nc = class i extends pe {
      constructor(t = [], e = [], n = 1, s = 0) {
        (super(), (this.type = "PolyhedronGeometry"), (this.parameters = { vertices: t, indices: e, radius: n, detail: s }));
        let r = [],
          o = [];
        (l(s),
          c(n),
          u(),
          this.setAttribute("position", new ae(r, 3)),
          this.setAttribute("normal", new ae(r.slice(), 3)),
          this.setAttribute("uv", new ae(o, 2)),
          s === 0 ? this.computeVertexNormals() : this.normalizeNormals());
        function l(y) {
          let v = new D(),
            b = new D(),
            _ = new D();
          for (let w = 0; w < e.length; w += 3) (p(e[w + 0], v), p(e[w + 1], b), p(e[w + 2], _), a(v, b, _, y));
        }
        function a(y, v, b, _) {
          let w = _ + 1,
            R = [];
          for (let I = 0; I <= w; I++) {
            R[I] = [];
            let T = y.clone().lerp(b, I / w),
              M = v.clone().lerp(b, I / w),
              A = w - I;
            for (let k = 0; k <= A; k++) k === 0 && I === w ? (R[I][k] = T) : (R[I][k] = T.clone().lerp(M, k / A));
          }
          for (let I = 0; I < w; I++)
            for (let T = 0; T < 2 * (w - I) - 1; T++) {
              let M = Math.floor(T / 2);
              T % 2 === 0 ? (d(R[I][M + 1]), d(R[I + 1][M]), d(R[I][M])) : (d(R[I][M + 1]), d(R[I + 1][M + 1]), d(R[I + 1][M]));
            }
        }
        function c(y) {
          let v = new D();
          for (let b = 0; b < r.length; b += 3)
            ((v.x = r[b + 0]),
              (v.y = r[b + 1]),
              (v.z = r[b + 2]),
              v.normalize().multiplyScalar(y),
              (r[b + 0] = v.x),
              (r[b + 1] = v.y),
              (r[b + 2] = v.z));
        }
        function u() {
          let y = new D();
          for (let v = 0; v < r.length; v += 3) {
            ((y.x = r[v + 0]), (y.y = r[v + 1]), (y.z = r[v + 2]));
            let b = g(y) / 2 / Math.PI + 0.5,
              _ = f(y) / Math.PI + 0.5;
            o.push(b, 1 - _);
          }
          (m(), h());
        }
        function h() {
          for (let y = 0; y < o.length; y += 6) {
            let v = o[y + 0],
              b = o[y + 2],
              _ = o[y + 4],
              w = Math.max(v, b, _),
              R = Math.min(v, b, _);
            w > 0.9 && R < 0.1 && (v < 0.2 && (o[y + 0] += 1), b < 0.2 && (o[y + 2] += 1), _ < 0.2 && (o[y + 4] += 1));
          }
        }
        function d(y) {
          r.push(y.x, y.y, y.z);
        }
        function p(y, v) {
          let b = y * 3;
          ((v.x = t[b + 0]), (v.y = t[b + 1]), (v.z = t[b + 2]));
        }
        function m() {
          let y = new D(),
            v = new D(),
            b = new D(),
            _ = new D(),
            w = new Tt(),
            R = new Tt(),
            I = new Tt();
          for (let T = 0, M = 0; T < r.length; T += 9, M += 6) {
            (y.set(r[T + 0], r[T + 1], r[T + 2]),
              v.set(r[T + 3], r[T + 4], r[T + 5]),
              b.set(r[T + 6], r[T + 7], r[T + 8]),
              w.set(o[M + 0], o[M + 1]),
              R.set(o[M + 2], o[M + 3]),
              I.set(o[M + 4], o[M + 5]),
              _.copy(y).add(v).add(b).divideScalar(3));
            let A = g(_);
            (x(w, M + 0, y, A), x(R, M + 2, v, A), x(I, M + 4, b, A));
          }
        }
        function x(y, v, b, _) {
          (_ < 0 && y.x === 1 && (o[v] = y.x - 1), b.x === 0 && b.z === 0 && (o[v] = _ / 2 / Math.PI + 0.5));
        }
        function g(y) {
          return Math.atan2(y.z, -y.x);
        }
        function f(y) {
          return Math.atan2(-y.y, Math.sqrt(y.x * y.x + y.z * y.z));
        }
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.vertices, t.indices, t.radius, t.details);
      }
    };
  var Li = class {
      constructor() {
        ((this.type = "Curve"), (this.arcLengthDivisions = 200), (this.needsUpdate = !1), (this.cacheArcLengths = null));
      }
      getPoint() {
        console.warn("THREE.Curve: .getPoint() not implemented.");
      }
      getPointAt(t, e) {
        let n = this.getUtoTmapping(t);
        return this.getPoint(n, e);
      }
      getPoints(t = 5) {
        let e = [];
        for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
        return e;
      }
      getSpacedPoints(t = 5) {
        let e = [];
        for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
        return e;
      }
      getLength() {
        let t = this.getLengths();
        return t[t.length - 1];
      }
      getLengths(t = this.arcLengthDivisions) {
        if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
        this.needsUpdate = !1;
        let e = [],
          n,
          s = this.getPoint(0),
          r = 0;
        e.push(0);
        for (let o = 1; o <= t; o++) ((n = this.getPoint(o / t)), (r += n.distanceTo(s)), e.push(r), (s = n));
        return ((this.cacheArcLengths = e), e);
      }
      updateArcLengths() {
        ((this.needsUpdate = !0), this.getLengths());
      }
      getUtoTmapping(t, e = null) {
        let n = this.getLengths(),
          s = 0,
          r = n.length,
          o;
        e ? (o = e) : (o = t * n[r - 1]);
        let l = 0,
          a = r - 1,
          c;
        for (; l <= a;)
          if (((s = Math.floor(l + (a - l) / 2)), (c = n[s] - o), c < 0)) l = s + 1;
          else if (c > 0) a = s - 1;
          else {
            a = s;
            break;
          }
        if (((s = a), n[s] === o)) return s / (r - 1);
        let u = n[s],
          d = n[s + 1] - u,
          p = (o - u) / d;
        return (s + p) / (r - 1);
      }
      getTangent(t, e) {
        let s = t - 1e-4,
          r = t + 1e-4;
        (s < 0 && (s = 0), r > 1 && (r = 1));
        let o = this.getPoint(s),
          l = this.getPoint(r),
          a = e || (o.isVector2 ? new Tt() : new D());
        return (a.copy(l).sub(o).normalize(), a);
      }
      getTangentAt(t, e) {
        let n = this.getUtoTmapping(t);
        return this.getTangent(n, e);
      }
      computeFrenetFrames(t, e = !1) {
        let n = new D(),
          s = [],
          r = [],
          o = [],
          l = new D(),
          a = new qt();
        for (let p = 0; p <= t; p++) {
          let m = p / t;
          s[p] = this.getTangentAt(m, new D());
        }
        ((r[0] = new D()), (o[0] = new D()));
        let c = Number.MAX_VALUE,
          u = Math.abs(s[0].x),
          h = Math.abs(s[0].y),
          d = Math.abs(s[0].z);
        (u <= c && ((c = u), n.set(1, 0, 0)),
          h <= c && ((c = h), n.set(0, 1, 0)),
          d <= c && n.set(0, 0, 1),
          l.crossVectors(s[0], n).normalize(),
          r[0].crossVectors(s[0], l),
          o[0].crossVectors(s[0], r[0]));
        for (let p = 1; p <= t; p++) {
          if (((r[p] = r[p - 1].clone()), (o[p] = o[p - 1].clone()), l.crossVectors(s[p - 1], s[p]), l.length() > Number.EPSILON)) {
            l.normalize();
            let m = Math.acos(de(s[p - 1].dot(s[p]), -1, 1));
            r[p].applyMatrix4(a.makeRotationAxis(l, m));
          }
          o[p].crossVectors(s[p], r[p]);
        }
        if (e === !0) {
          let p = Math.acos(de(r[0].dot(r[t]), -1, 1));
          ((p /= t), s[0].dot(l.crossVectors(r[0], r[t])) > 0 && (p = -p));
          for (let m = 1; m <= t; m++) (r[m].applyMatrix4(a.makeRotationAxis(s[m], p * m)), o[m].crossVectors(s[m], r[m]));
        }
        return { tangents: s, normals: r, binormals: o };
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
      }
      toJSON() {
        let t = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
        return ((t.arcLengthDivisions = this.arcLengthDivisions), (t.type = this.type), t);
      }
      fromJSON(t) {
        return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
      }
    },
    al = class extends Li {
      constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, l = !1, a = 0) {
        (super(),
          (this.isEllipseCurve = !0),
          (this.type = "EllipseCurve"),
          (this.aX = t),
          (this.aY = e),
          (this.xRadius = n),
          (this.yRadius = s),
          (this.aStartAngle = r),
          (this.aEndAngle = o),
          (this.aClockwise = l),
          (this.aRotation = a));
      }
      getPoint(t, e = new Tt()) {
        let n = e,
          s = Math.PI * 2,
          r = this.aEndAngle - this.aStartAngle,
          o = Math.abs(r) < Number.EPSILON;
        for (; r < 0;) r += s;
        for (; r > s;) r -= s;
        (r < Number.EPSILON && (o ? (r = 0) : (r = s)), this.aClockwise === !0 && !o && (r === s ? (r = -s) : (r = r - s)));
        let l = this.aStartAngle + t * r,
          a = this.aX + this.xRadius * Math.cos(l),
          c = this.aY + this.yRadius * Math.sin(l);
        if (this.aRotation !== 0) {
          let u = Math.cos(this.aRotation),
            h = Math.sin(this.aRotation),
            d = a - this.aX,
            p = c - this.aY;
          ((a = d * u - p * h + this.aX), (c = d * h + p * u + this.aY));
        }
        return n.set(a, c);
      }
      copy(t) {
        return (
          super.copy(t),
          (this.aX = t.aX),
          (this.aY = t.aY),
          (this.xRadius = t.xRadius),
          (this.yRadius = t.yRadius),
          (this.aStartAngle = t.aStartAngle),
          (this.aEndAngle = t.aEndAngle),
          (this.aClockwise = t.aClockwise),
          (this.aRotation = t.aRotation),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.aX = this.aX),
          (t.aY = this.aY),
          (t.xRadius = this.xRadius),
          (t.yRadius = this.yRadius),
          (t.aStartAngle = this.aStartAngle),
          (t.aEndAngle = this.aEndAngle),
          (t.aClockwise = this.aClockwise),
          (t.aRotation = this.aRotation),
          t
        );
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          (this.aX = t.aX),
          (this.aY = t.aY),
          (this.xRadius = t.xRadius),
          (this.yRadius = t.yRadius),
          (this.aStartAngle = t.aStartAngle),
          (this.aEndAngle = t.aEndAngle),
          (this.aClockwise = t.aClockwise),
          (this.aRotation = t.aRotation),
          this
        );
      }
    },
    Hc = class extends al {
      constructor(t, e, n, s, r, o) {
        (super(t, e, n, n, s, r, o), (this.isArcCurve = !0), (this.type = "ArcCurve"));
      }
    };
  function of() {
    let i = 0,
      t = 0,
      e = 0,
      n = 0;
    function s(r, o, l, a) {
      ((i = r), (t = l), (e = -3 * r + 3 * o - 2 * l - a), (n = 2 * r - 2 * o + l + a));
    }
    return {
      initCatmullRom: function (r, o, l, a, c) {
        s(o, l, c * (l - r), c * (a - o));
      },
      initNonuniformCatmullRom: function (r, o, l, a, c, u, h) {
        let d = (o - r) / c - (l - r) / (c + u) + (l - o) / u,
          p = (l - o) / u - (a - o) / (u + h) + (a - l) / h;
        ((d *= u), (p *= u), s(o, l, d, p));
      },
      calc: function (r) {
        let o = r * r,
          l = o * r;
        return i + t * r + e * o + n * l;
      },
    };
  }
  var Sc = new D(),
    _d = new of(),
    Md = new of(),
    wd = new of(),
    qo = class extends Li {
      constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
        (super(),
          (this.isCatmullRomCurve3 = !0),
          (this.type = "CatmullRomCurve3"),
          (this.points = t),
          (this.closed = e),
          (this.curveType = n),
          (this.tension = s));
      }
      getPoint(t, e = new D()) {
        let n = e,
          s = this.points,
          r = s.length,
          o = (r - (this.closed ? 0 : 1)) * t,
          l = Math.floor(o),
          a = o - l;
        this.closed ? (l += l > 0 ? 0 : (Math.floor(Math.abs(l) / r) + 1) * r) : a === 0 && l === r - 1 && ((l = r - 2), (a = 1));
        let c, u;
        this.closed || l > 0 ? (c = s[(l - 1) % r]) : (Sc.subVectors(s[0], s[1]).add(s[0]), (c = Sc));
        let h = s[l % r],
          d = s[(l + 1) % r];
        if (
          (this.closed || l + 2 < r ? (u = s[(l + 2) % r]) : (Sc.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (u = Sc)),
          this.curveType === "centripetal" || this.curveType === "chordal")
        ) {
          let p = this.curveType === "chordal" ? 0.5 : 0.25,
            m = Math.pow(c.distanceToSquared(h), p),
            x = Math.pow(h.distanceToSquared(d), p),
            g = Math.pow(d.distanceToSquared(u), p);
          (x < 1e-4 && (x = 1),
            m < 1e-4 && (m = x),
            g < 1e-4 && (g = x),
            _d.initNonuniformCatmullRom(c.x, h.x, d.x, u.x, m, x, g),
            Md.initNonuniformCatmullRom(c.y, h.y, d.y, u.y, m, x, g),
            wd.initNonuniformCatmullRom(c.z, h.z, d.z, u.z, m, x, g));
        } else
          this.curveType === "catmullrom" &&
            (_d.initCatmullRom(c.x, h.x, d.x, u.x, this.tension),
            Md.initCatmullRom(c.y, h.y, d.y, u.y, this.tension),
            wd.initCatmullRom(c.z, h.z, d.z, u.z, this.tension));
        return (n.set(_d.calc(a), Md.calc(a), wd.calc(a)), n);
      }
      copy(t) {
        (super.copy(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(s.clone());
        }
        return ((this.closed = t.closed), (this.curveType = t.curveType), (this.tension = t.tension), this);
      }
      toJSON() {
        let t = super.toJSON();
        t.points = [];
        for (let e = 0, n = this.points.length; e < n; e++) {
          let s = this.points[e];
          t.points.push(s.toArray());
        }
        return ((t.closed = this.closed), (t.curveType = this.curveType), (t.tension = this.tension), t);
      }
      fromJSON(t) {
        (super.fromJSON(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(new D().fromArray(s));
        }
        return ((this.closed = t.closed), (this.curveType = t.curveType), (this.tension = t.tension), this);
      }
    };
  function X0(i, t, e, n, s) {
    let r = (n - t) * 0.5,
      o = (s - e) * 0.5,
      l = i * i,
      a = i * l;
    return (2 * e - 2 * n + r + o) * a + (-3 * e + 3 * n - 2 * r - o) * l + r * i + e;
  }
  function py(i, t) {
    let e = 1 - i;
    return e * e * t;
  }
  function my(i, t) {
    return 2 * (1 - i) * i * t;
  }
  function gy(i, t) {
    return i * i * t;
  }
  function Ga(i, t, e, n) {
    return py(i, t) + my(i, e) + gy(i, n);
  }
  function xy(i, t) {
    let e = 1 - i;
    return e * e * e * t;
  }
  function yy(i, t) {
    let e = 1 - i;
    return 3 * e * e * i * t;
  }
  function vy(i, t) {
    return 3 * (1 - i) * i * i * t;
  }
  function by(i, t) {
    return i * i * i * t;
  }
  function ja(i, t, e, n, s) {
    return xy(i, t) + yy(i, e) + vy(i, n) + by(i, s);
  }
  var Bc = class extends Li {
      constructor(t = new Tt(), e = new Tt(), n = new Tt(), s = new Tt()) {
        (super(),
          (this.isCubicBezierCurve = !0),
          (this.type = "CubicBezierCurve"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(t, e = new Tt()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          o = this.v2,
          l = this.v3;
        return (n.set(ja(t, s.x, r.x, o.x, l.x), ja(t, s.y, r.y, o.y, l.y)), n);
      }
      copy(t) {
        return (super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v0 = this.v0.toArray()), (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), (t.v3 = this.v3.toArray()), t);
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this.v3.fromArray(t.v3),
          this
        );
      }
    },
    Vc = class extends Li {
      constructor(t = new D(), e = new D(), n = new D(), s = new D()) {
        (super(),
          (this.isCubicBezierCurve3 = !0),
          (this.type = "CubicBezierCurve3"),
          (this.v0 = t),
          (this.v1 = e),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(t, e = new D()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          o = this.v2,
          l = this.v3;
        return (n.set(ja(t, s.x, r.x, o.x, l.x), ja(t, s.y, r.y, o.y, l.y), ja(t, s.z, r.z, o.z, l.z)), n);
      }
      copy(t) {
        return (super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v0 = this.v0.toArray()), (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), (t.v3 = this.v3.toArray()), t);
      }
      fromJSON(t) {
        return (
          super.fromJSON(t),
          this.v0.fromArray(t.v0),
          this.v1.fromArray(t.v1),
          this.v2.fromArray(t.v2),
          this.v3.fromArray(t.v3),
          this
        );
      }
    },
    Oc = class extends Li {
      constructor(t = new Tt(), e = new Tt()) {
        (super(), (this.isLineCurve = !0), (this.type = "LineCurve"), (this.v1 = t), (this.v2 = e));
      }
      getPoint(t, e = new Tt()) {
        let n = e;
        return (t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n);
      }
      getPointAt(t, e) {
        return this.getPoint(t, e);
      }
      getTangent(t, e = new Tt()) {
        return e.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(t, e) {
        return this.getTangent(t, e);
      }
      copy(t) {
        return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this);
      }
    },
    Xc = class extends Li {
      constructor(t = new D(), e = new D()) {
        (super(), (this.isLineCurve3 = !0), (this.type = "LineCurve3"), (this.v1 = t), (this.v2 = e));
      }
      getPoint(t, e = new D()) {
        let n = e;
        return (t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n);
      }
      getPointAt(t, e) {
        return this.getPoint(t, e);
      }
      getTangent(t, e = new D()) {
        return e.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(t, e) {
        return this.getTangent(t, e);
      }
      copy(t) {
        return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this);
      }
    },
    Jc = class extends Li {
      constructor(t = new Tt(), e = new Tt(), n = new Tt()) {
        (super(), (this.isQuadraticBezierCurve = !0), (this.type = "QuadraticBezierCurve"), (this.v0 = t), (this.v1 = e), (this.v2 = n));
      }
      getPoint(t, e = new Tt()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          o = this.v2;
        return (n.set(Ga(t, s.x, r.x, o.x), Ga(t, s.y, r.y, o.y)), n);
      }
      copy(t) {
        return (super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v0 = this.v0.toArray()), (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this);
      }
    },
    ll = class extends Li {
      constructor(t = new D(), e = new D(), n = new D()) {
        (super(), (this.isQuadraticBezierCurve3 = !0), (this.type = "QuadraticBezierCurve3"), (this.v0 = t), (this.v1 = e), (this.v2 = n));
      }
      getPoint(t, e = new D()) {
        let n = e,
          s = this.v0,
          r = this.v1,
          o = this.v2;
        return (n.set(Ga(t, s.x, r.x, o.x), Ga(t, s.y, r.y, o.y), Ga(t, s.z, r.z, o.z)), n);
      }
      copy(t) {
        return (super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.v0 = this.v0.toArray()), (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
      }
      fromJSON(t) {
        return (super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this);
      }
    },
    Gc = class extends Li {
      constructor(t = []) {
        (super(), (this.isSplineCurve = !0), (this.type = "SplineCurve"), (this.points = t));
      }
      getPoint(t, e = new Tt()) {
        let n = e,
          s = this.points,
          r = (s.length - 1) * t,
          o = Math.floor(r),
          l = r - o,
          a = s[o === 0 ? o : o - 1],
          c = s[o],
          u = s[o > s.length - 2 ? s.length - 1 : o + 1],
          h = s[o > s.length - 3 ? s.length - 1 : o + 2];
        return (n.set(X0(l, a.x, c.x, u.x, h.x), X0(l, a.y, c.y, u.y, h.y)), n);
      }
      copy(t) {
        (super.copy(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(s.clone());
        }
        return this;
      }
      toJSON() {
        let t = super.toJSON();
        t.points = [];
        for (let e = 0, n = this.points.length; e < n; e++) {
          let s = this.points[e];
          t.points.push(s.toArray());
        }
        return t;
      }
      fromJSON(t) {
        (super.fromJSON(t), (this.points = []));
        for (let e = 0, n = t.points.length; e < n; e++) {
          let s = t.points[e];
          this.points.push(new Tt().fromArray(s));
        }
        return this;
      }
    },
    _y = Object.freeze({
      __proto__: null,
      ArcCurve: Hc,
      CatmullRomCurve3: qo,
      CubicBezierCurve: Bc,
      CubicBezierCurve3: Vc,
      EllipseCurve: al,
      LineCurve: Oc,
      LineCurve3: Xc,
      QuadraticBezierCurve: Jc,
      QuadraticBezierCurve3: ll,
      SplineCurve: Gc,
    });
  var cl = class i extends Nc {
      constructor(t = 1, e = 0) {
        let n = (1 + Math.sqrt(5)) / 2,
          s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n, 0, -1, -n, 0, 1],
          r = [
            0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3,
            6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
          ];
        (super(s, r, t, e), (this.type = "IcosahedronGeometry"), (this.parameters = { radius: t, detail: e }));
      }
      static fromJSON(t) {
        return new i(t.radius, t.detail);
      }
    },
    hl = class i extends pe {
      constructor(t = [new Tt(0, -0.5), new Tt(0.5, 0), new Tt(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
        (super(),
          (this.type = "LatheGeometry"),
          (this.parameters = { points: t, segments: e, phiStart: n, phiLength: s }),
          (e = Math.floor(e)),
          (s = de(s, 0, Math.PI * 2)));
        let r = [],
          o = [],
          l = [],
          a = [],
          c = [],
          u = 1 / e,
          h = new D(),
          d = new Tt(),
          p = new D(),
          m = new D(),
          x = new D(),
          g = 0,
          f = 0;
        for (let y = 0; y <= t.length - 1; y++)
          switch (y) {
            case 0:
              ((g = t[y + 1].x - t[y].x),
                (f = t[y + 1].y - t[y].y),
                (p.x = f * 1),
                (p.y = -g),
                (p.z = f * 0),
                x.copy(p),
                p.normalize(),
                a.push(p.x, p.y, p.z));
              break;
            case t.length - 1:
              a.push(x.x, x.y, x.z);
              break;
            default:
              ((g = t[y + 1].x - t[y].x),
                (f = t[y + 1].y - t[y].y),
                (p.x = f * 1),
                (p.y = -g),
                (p.z = f * 0),
                m.copy(p),
                (p.x += x.x),
                (p.y += x.y),
                (p.z += x.z),
                p.normalize(),
                a.push(p.x, p.y, p.z),
                x.copy(m));
          }
        for (let y = 0; y <= e; y++) {
          let v = n + y * u * s,
            b = Math.sin(v),
            _ = Math.cos(v);
          for (let w = 0; w <= t.length - 1; w++) {
            ((h.x = t[w].x * b),
              (h.y = t[w].y),
              (h.z = t[w].x * _),
              o.push(h.x, h.y, h.z),
              (d.x = y / e),
              (d.y = w / (t.length - 1)),
              l.push(d.x, d.y));
            let R = a[3 * w + 0] * b,
              I = a[3 * w + 1],
              T = a[3 * w + 0] * _;
            c.push(R, I, T);
          }
        }
        for (let y = 0; y < e; y++)
          for (let v = 0; v < t.length - 1; v++) {
            let b = v + y * t.length,
              _ = b,
              w = b + t.length,
              R = b + t.length + 1,
              I = b + 1;
            (r.push(_, w, I), r.push(R, I, w));
          }
        (this.setIndex(r),
          this.setAttribute("position", new ae(o, 3)),
          this.setAttribute("uv", new ae(l, 2)),
          this.setAttribute("normal", new ae(c, 3)));
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.points, t.segments, t.phiStart, t.phiLength);
      }
    };
  var fn = class i extends pe {
      constructor(t = 1, e = 1, n = 1, s = 1) {
        (super(), (this.type = "PlaneGeometry"), (this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s }));
        let r = t / 2,
          o = e / 2,
          l = Math.floor(n),
          a = Math.floor(s),
          c = l + 1,
          u = a + 1,
          h = t / l,
          d = e / a,
          p = [],
          m = [],
          x = [],
          g = [];
        for (let f = 0; f < u; f++) {
          let y = f * d - o;
          for (let v = 0; v < c; v++) {
            let b = v * h - r;
            (m.push(b, -y, 0), x.push(0, 0, 1), g.push(v / l), g.push(1 - f / a));
          }
        }
        for (let f = 0; f < a; f++)
          for (let y = 0; y < l; y++) {
            let v = y + c * f,
              b = y + c * (f + 1),
              _ = y + 1 + c * (f + 1),
              w = y + 1 + c * f;
            (p.push(v, b, w), p.push(b, _, w));
          }
        (this.setIndex(p),
          this.setAttribute("position", new ae(m, 3)),
          this.setAttribute("normal", new ae(x, 3)),
          this.setAttribute("uv", new ae(g, 2)));
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.width, t.height, t.widthSegments, t.heightSegments);
      }
    },
    Vs = class i extends pe {
      constructor(t = 0.5, e = 1, n = 32, s = 1, r = 0, o = Math.PI * 2) {
        (super(),
          (this.type = "RingGeometry"),
          (this.parameters = { innerRadius: t, outerRadius: e, thetaSegments: n, phiSegments: s, thetaStart: r, thetaLength: o }),
          (n = Math.max(3, n)),
          (s = Math.max(1, s)));
        let l = [],
          a = [],
          c = [],
          u = [],
          h = t,
          d = (e - t) / s,
          p = new D(),
          m = new Tt();
        for (let x = 0; x <= s; x++) {
          for (let g = 0; g <= n; g++) {
            let f = r + (g / n) * o;
            ((p.x = h * Math.cos(f)),
              (p.y = h * Math.sin(f)),
              a.push(p.x, p.y, p.z),
              c.push(0, 0, 1),
              (m.x = (p.x / e + 1) / 2),
              (m.y = (p.y / e + 1) / 2),
              u.push(m.x, m.y));
          }
          h += d;
        }
        for (let x = 0; x < s; x++) {
          let g = x * (n + 1);
          for (let f = 0; f < n; f++) {
            let y = f + g,
              v = y,
              b = y + n + 1,
              _ = y + n + 2,
              w = y + 1;
            (l.push(v, b, w), l.push(b, _, w));
          }
        }
        (this.setIndex(l),
          this.setAttribute("position", new ae(a, 3)),
          this.setAttribute("normal", new ae(c, 3)),
          this.setAttribute("uv", new ae(u, 2)));
      }
      copy(t) {
        return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
      }
      static fromJSON(t) {
        return new i(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
      }
    };
  var yn = class i extends pe {
    constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, l = Math.PI) {
      (super(),
        (this.type = "SphereGeometry"),
        (this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: s, phiLength: r, thetaStart: o, thetaLength: l }),
        (e = Math.max(3, Math.floor(e))),
        (n = Math.max(2, Math.floor(n))));
      let a = Math.min(o + l, Math.PI),
        c = 0,
        u = [],
        h = new D(),
        d = new D(),
        p = [],
        m = [],
        x = [],
        g = [];
      for (let f = 0; f <= n; f++) {
        let y = [],
          v = f / n,
          b = 0;
        f === 0 && o === 0 ? (b = 0.5 / e) : f === n && a === Math.PI && (b = -0.5 / e);
        for (let _ = 0; _ <= e; _++) {
          let w = _ / e;
          ((h.x = -t * Math.cos(s + w * r) * Math.sin(o + v * l)),
            (h.y = t * Math.cos(o + v * l)),
            (h.z = t * Math.sin(s + w * r) * Math.sin(o + v * l)),
            m.push(h.x, h.y, h.z),
            d.copy(h).normalize(),
            x.push(d.x, d.y, d.z),
            g.push(w + b, 1 - v),
            y.push(c++));
        }
        u.push(y);
      }
      for (let f = 0; f < n; f++)
        for (let y = 0; y < e; y++) {
          let v = u[f][y + 1],
            b = u[f][y],
            _ = u[f + 1][y],
            w = u[f + 1][y + 1];
          ((f !== 0 || o > 0) && p.push(v, b, w), (f !== n - 1 || a < Math.PI) && p.push(b, _, w));
        }
      (this.setIndex(p),
        this.setAttribute("position", new ae(m, 3)),
        this.setAttribute("normal", new ae(x, 3)),
        this.setAttribute("uv", new ae(g, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
    }
  };
  var Os = class i extends pe {
    constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
      (super(),
        (this.type = "TorusGeometry"),
        (this.parameters = { radius: t, tube: e, radialSegments: n, tubularSegments: s, arc: r }),
        (n = Math.floor(n)),
        (s = Math.floor(s)));
      let o = [],
        l = [],
        a = [],
        c = [],
        u = new D(),
        h = new D(),
        d = new D();
      for (let p = 0; p <= n; p++)
        for (let m = 0; m <= s; m++) {
          let x = (m / s) * r,
            g = (p / n) * Math.PI * 2;
          ((h.x = (t + e * Math.cos(g)) * Math.cos(x)),
            (h.y = (t + e * Math.cos(g)) * Math.sin(x)),
            (h.z = e * Math.sin(g)),
            l.push(h.x, h.y, h.z),
            (u.x = t * Math.cos(x)),
            (u.y = t * Math.sin(x)),
            d.subVectors(h, u).normalize(),
            a.push(d.x, d.y, d.z),
            c.push(m / s),
            c.push(p / n));
        }
      for (let p = 1; p <= n; p++)
        for (let m = 1; m <= s; m++) {
          let x = (s + 1) * p + m - 1,
            g = (s + 1) * (p - 1) + m - 1,
            f = (s + 1) * (p - 1) + m,
            y = (s + 1) * p + m;
          (o.push(x, g, y), o.push(g, f, y));
        }
      (this.setIndex(o),
        this.setAttribute("position", new ae(l, 3)),
        this.setAttribute("normal", new ae(a, 3)),
        this.setAttribute("uv", new ae(c, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
    }
  };
  var ul = class i extends pe {
    constructor(t = new ll(new D(-1, -1, 0), new D(-1, 1, 0), new D(1, 1, 0)), e = 64, n = 1, s = 8, r = !1) {
      (super(), (this.type = "TubeGeometry"), (this.parameters = { path: t, tubularSegments: e, radius: n, radialSegments: s, closed: r }));
      let o = t.computeFrenetFrames(e, r);
      ((this.tangents = o.tangents), (this.normals = o.normals), (this.binormals = o.binormals));
      let l = new D(),
        a = new D(),
        c = new Tt(),
        u = new D(),
        h = [],
        d = [],
        p = [],
        m = [];
      (x(),
        this.setIndex(m),
        this.setAttribute("position", new ae(h, 3)),
        this.setAttribute("normal", new ae(d, 3)),
        this.setAttribute("uv", new ae(p, 2)));
      function x() {
        for (let v = 0; v < e; v++) g(v);
        (g(r === !1 ? e : 0), y(), f());
      }
      function g(v) {
        u = t.getPointAt(v / e, u);
        let b = o.normals[v],
          _ = o.binormals[v];
        for (let w = 0; w <= s; w++) {
          let R = (w / s) * Math.PI * 2,
            I = Math.sin(R),
            T = -Math.cos(R);
          ((a.x = T * b.x + I * _.x),
            (a.y = T * b.y + I * _.y),
            (a.z = T * b.z + I * _.z),
            a.normalize(),
            d.push(a.x, a.y, a.z),
            (l.x = u.x + n * a.x),
            (l.y = u.y + n * a.y),
            (l.z = u.z + n * a.z),
            h.push(l.x, l.y, l.z));
        }
      }
      function f() {
        for (let v = 1; v <= e; v++)
          for (let b = 1; b <= s; b++) {
            let _ = (s + 1) * (v - 1) + (b - 1),
              w = (s + 1) * v + (b - 1),
              R = (s + 1) * v + b,
              I = (s + 1) * (v - 1) + b;
            (m.push(_, w, I), m.push(w, R, I));
          }
      }
      function y() {
        for (let v = 0; v <= e; v++) for (let b = 0; b <= s; b++) ((c.x = v / e), (c.y = b / s), p.push(c.x, c.y));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    toJSON() {
      let t = super.toJSON();
      return ((t.path = this.parameters.path.toJSON()), t);
    }
    static fromJSON(t) {
      return new i(new _y[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
    }
  };
  var Ae = class extends ri {
      constructor(t) {
        (super(),
          (this.isMeshStandardMaterial = !0),
          (this.type = "MeshStandardMaterial"),
          (this.defines = { STANDARD: "" }),
          (this.color = new bt(16777215)),
          (this.roughness = 1),
          (this.metalness = 0),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.emissive = new bt(0)),
          (this.emissiveIntensity = 1),
          (this.emissiveMap = null),
          (this.bumpMap = null),
          (this.bumpScale = 1),
          (this.normalMap = null),
          (this.normalMapType = Qd),
          (this.normalScale = new Tt(1, 1)),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.roughnessMap = null),
          (this.metalnessMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new Vn()),
          (this.envMapIntensity = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.flatShading = !1),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.defines = { STANDARD: "" }),
          this.color.copy(t.color),
          (this.roughness = t.roughness),
          (this.metalness = t.metalness),
          (this.map = t.map),
          (this.lightMap = t.lightMap),
          (this.lightMapIntensity = t.lightMapIntensity),
          (this.aoMap = t.aoMap),
          (this.aoMapIntensity = t.aoMapIntensity),
          this.emissive.copy(t.emissive),
          (this.emissiveMap = t.emissiveMap),
          (this.emissiveIntensity = t.emissiveIntensity),
          (this.bumpMap = t.bumpMap),
          (this.bumpScale = t.bumpScale),
          (this.normalMap = t.normalMap),
          (this.normalMapType = t.normalMapType),
          this.normalScale.copy(t.normalScale),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          (this.roughnessMap = t.roughnessMap),
          (this.metalnessMap = t.metalnessMap),
          (this.alphaMap = t.alphaMap),
          (this.envMap = t.envMap),
          this.envMapRotation.copy(t.envMapRotation),
          (this.envMapIntensity = t.envMapIntensity),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.wireframeLinecap = t.wireframeLinecap),
          (this.wireframeLinejoin = t.wireframeLinejoin),
          (this.flatShading = t.flatShading),
          (this.fog = t.fog),
          this
        );
      }
    },
    Je = class extends Ae {
      constructor(t) {
        (super(),
          (this.isMeshPhysicalMaterial = !0),
          (this.defines = { STANDARD: "", PHYSICAL: "" }),
          (this.type = "MeshPhysicalMaterial"),
          (this.anisotropyRotation = 0),
          (this.anisotropyMap = null),
          (this.clearcoatMap = null),
          (this.clearcoatRoughness = 0),
          (this.clearcoatRoughnessMap = null),
          (this.clearcoatNormalScale = new Tt(1, 1)),
          (this.clearcoatNormalMap = null),
          (this.ior = 1.5),
          Object.defineProperty(this, "reflectivity", {
            get: function () {
              return de((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
            },
            set: function (e) {
              this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
            },
          }),
          (this.iridescenceMap = null),
          (this.iridescenceIOR = 1.3),
          (this.iridescenceThicknessRange = [100, 400]),
          (this.iridescenceThicknessMap = null),
          (this.sheenColor = new bt(0)),
          (this.sheenColorMap = null),
          (this.sheenRoughness = 1),
          (this.sheenRoughnessMap = null),
          (this.transmissionMap = null),
          (this.thickness = 0),
          (this.thicknessMap = null),
          (this.attenuationDistance = 1 / 0),
          (this.attenuationColor = new bt(1, 1, 1)),
          (this.specularIntensity = 1),
          (this.specularIntensityMap = null),
          (this.specularColor = new bt(1, 1, 1)),
          (this.specularColorMap = null),
          (this._anisotropy = 0),
          (this._clearcoat = 0),
          (this._dispersion = 0),
          (this._iridescence = 0),
          (this._sheen = 0),
          (this._transmission = 0),
          this.setValues(t));
      }
      get anisotropy() {
        return this._anisotropy;
      }
      set anisotropy(t) {
        (this._anisotropy > 0 != t > 0 && this.version++, (this._anisotropy = t));
      }
      get clearcoat() {
        return this._clearcoat;
      }
      set clearcoat(t) {
        (this._clearcoat > 0 != t > 0 && this.version++, (this._clearcoat = t));
      }
      get iridescence() {
        return this._iridescence;
      }
      set iridescence(t) {
        (this._iridescence > 0 != t > 0 && this.version++, (this._iridescence = t));
      }
      get dispersion() {
        return this._dispersion;
      }
      set dispersion(t) {
        (this._dispersion > 0 != t > 0 && this.version++, (this._dispersion = t));
      }
      get sheen() {
        return this._sheen;
      }
      set sheen(t) {
        (this._sheen > 0 != t > 0 && this.version++, (this._sheen = t));
      }
      get transmission() {
        return this._transmission;
      }
      set transmission(t) {
        (this._transmission > 0 != t > 0 && this.version++, (this._transmission = t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.defines = { STANDARD: "", PHYSICAL: "" }),
          (this.anisotropy = t.anisotropy),
          (this.anisotropyRotation = t.anisotropyRotation),
          (this.anisotropyMap = t.anisotropyMap),
          (this.clearcoat = t.clearcoat),
          (this.clearcoatMap = t.clearcoatMap),
          (this.clearcoatRoughness = t.clearcoatRoughness),
          (this.clearcoatRoughnessMap = t.clearcoatRoughnessMap),
          (this.clearcoatNormalMap = t.clearcoatNormalMap),
          this.clearcoatNormalScale.copy(t.clearcoatNormalScale),
          (this.dispersion = t.dispersion),
          (this.ior = t.ior),
          (this.iridescence = t.iridescence),
          (this.iridescenceMap = t.iridescenceMap),
          (this.iridescenceIOR = t.iridescenceIOR),
          (this.iridescenceThicknessRange = [...t.iridescenceThicknessRange]),
          (this.iridescenceThicknessMap = t.iridescenceThicknessMap),
          (this.sheen = t.sheen),
          this.sheenColor.copy(t.sheenColor),
          (this.sheenColorMap = t.sheenColorMap),
          (this.sheenRoughness = t.sheenRoughness),
          (this.sheenRoughnessMap = t.sheenRoughnessMap),
          (this.transmission = t.transmission),
          (this.transmissionMap = t.transmissionMap),
          (this.thickness = t.thickness),
          (this.thicknessMap = t.thicknessMap),
          (this.attenuationDistance = t.attenuationDistance),
          this.attenuationColor.copy(t.attenuationColor),
          (this.specularIntensity = t.specularIntensity),
          (this.specularIntensityMap = t.specularIntensityMap),
          this.specularColor.copy(t.specularColor),
          (this.specularColorMap = t.specularColorMap),
          this
        );
      }
    };
  var jc = class extends ri {
      constructor(t) {
        (super(),
          (this.isMeshDepthMaterial = !0),
          (this.type = "MeshDepthMaterial"),
          (this.depthPacking = Sm),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.depthPacking = t.depthPacking),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          this
        );
      }
    },
    Kc = class extends ri {
      constructor(t) {
        (super(),
          (this.isMeshDistanceMaterial = !0),
          (this.type = "MeshDistanceMaterial"),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          this
        );
      }
    };
  function Rc(i, t) {
    return !i || i.constructor === t ? i : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i) : Array.prototype.slice.call(i);
  }
  function My(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  function wy(i) {
    function t(s, r) {
      return i[s] - i[r];
    }
    let e = i.length,
      n = new Array(e);
    for (let s = 0; s !== e; ++s) n[s] = s;
    return (n.sort(t), n);
  }
  function J0(i, t, e) {
    let n = i.length,
      s = new i.constructor(n);
    for (let r = 0, o = 0; o !== n; ++r) {
      let l = e[r] * t;
      for (let a = 0; a !== t; ++a) s[o++] = i[l + a];
    }
    return s;
  }
  function Hm(i, t, e, n) {
    let s = 1,
      r = i[0];
    for (; r !== void 0 && r[n] === void 0;) r = i[s++];
    if (r === void 0) return;
    let o = r[n];
    if (o !== void 0)
      if (Array.isArray(o))
        do ((o = r[n]), o !== void 0 && (t.push(r.time), e.push(...o)), (r = i[s++]));
        while (r !== void 0);
      else if (o.toArray !== void 0)
        do ((o = r[n]), o !== void 0 && (t.push(r.time), o.toArray(e, e.length)), (r = i[s++]));
        while (r !== void 0);
      else
        do ((o = r[n]), o !== void 0 && (t.push(r.time), e.push(o)), (r = i[s++]));
        while (r !== void 0);
  }
  var Xs = class {
      constructor(t, e, n, s) {
        ((this.parameterPositions = t),
          (this._cachedIndex = 0),
          (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
          (this.sampleValues = e),
          (this.valueSize = n),
          (this.settings = null),
          (this.DefaultSettings_ = {}));
      }
      evaluate(t) {
        let e = this.parameterPositions,
          n = this._cachedIndex,
          s = e[n],
          r = e[n - 1];
        n: {
          t: {
            let o;
            e: {
              i: if (!(t < s)) {
                for (let l = n + 2; ;) {
                  if (s === void 0) {
                    if (t < r) break i;
                    return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                  }
                  if (n === l) break;
                  if (((r = s), (s = e[++n]), t < s)) break t;
                }
                o = e.length;
                break e;
              }
              if (!(t >= r)) {
                let l = e[1];
                t < l && ((n = 2), (r = l));
                for (let a = n - 2; ;) {
                  if (r === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                  if (n === a) break;
                  if (((s = r), (r = e[--n - 1]), t >= r)) break t;
                }
                ((o = n), (n = 0));
                break e;
              }
              break n;
            }
            for (; n < o;) {
              let l = (n + o) >>> 1;
              t < e[l] ? (o = l) : (n = l + 1);
            }
            if (((s = e[n]), (r = e[n - 1]), r === void 0)) return ((this._cachedIndex = 0), this.copySampleValue_(0));
            if (s === void 0) return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
          }
          ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
        }
        return this.interpolate_(n, r, t, s);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(t) {
        let e = this.resultBuffer,
          n = this.sampleValues,
          s = this.valueSize,
          r = t * s;
        for (let o = 0; o !== s; ++o) e[o] = n[r + o];
        return e;
      }
      interpolate_() {
        throw new Error("call to abstract method");
      }
      intervalChanged_() {}
    },
    Wc = class extends Xs {
      constructor(t, e, n, s) {
        (super(t, e, n, s),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: Ad, endingEnd: Ad }));
      }
      intervalChanged_(t, e, n) {
        let s = this.parameterPositions,
          r = t - 2,
          o = t + 1,
          l = s[r],
          a = s[o];
        if (l === void 0)
          switch (this.getSettings_().endingStart) {
            case Id:
              ((r = t), (l = 2 * e - n));
              break;
            case Ud:
              ((r = s.length - 2), (l = e + s[r] - s[r + 1]));
              break;
            default:
              ((r = t), (l = n));
          }
        if (a === void 0)
          switch (this.getSettings_().endingEnd) {
            case Id:
              ((o = t), (a = 2 * n - e));
              break;
            case Ud:
              ((o = 1), (a = n + s[1] - s[0]));
              break;
            default:
              ((o = t - 1), (a = e));
          }
        let c = (n - e) * 0.5,
          u = this.valueSize;
        ((this._weightPrev = c / (e - l)), (this._weightNext = c / (a - n)), (this._offsetPrev = r * u), (this._offsetNext = o * u));
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          l = this.valueSize,
          a = t * l,
          c = a - l,
          u = this._offsetPrev,
          h = this._offsetNext,
          d = this._weightPrev,
          p = this._weightNext,
          m = (n - e) / (s - e),
          x = m * m,
          g = x * m,
          f = -d * g + 2 * d * x - d * m,
          y = (1 + d) * g + (-1.5 - 2 * d) * x + (-0.5 + d) * m + 1,
          v = (-1 - p) * g + (1.5 + p) * x + 0.5 * m,
          b = p * g - p * x;
        for (let _ = 0; _ !== l; ++_) r[_] = f * o[u + _] + y * o[c + _] + v * o[a + _] + b * o[h + _];
        return r;
      }
    },
    qc = class extends Xs {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          l = this.valueSize,
          a = t * l,
          c = a - l,
          u = (n - e) / (s - e),
          h = 1 - u;
        for (let d = 0; d !== l; ++d) r[d] = o[c + d] * h + o[a + d] * u;
        return r;
      }
    },
    Zc = class extends Xs {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t) {
        return this.copySampleValue_(t - 1);
      }
    },
    ci = class {
      constructor(t, e, n, s) {
        if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
        ((this.name = t),
          (this.times = Rc(e, this.TimeBufferType)),
          (this.values = Rc(n, this.ValueBufferType)),
          this.setInterpolation(s || this.DefaultInterpolation));
      }
      static toJSON(t) {
        let e = t.constructor,
          n;
        if (e.toJSON !== this.toJSON) n = e.toJSON(t);
        else {
          n = { name: t.name, times: Rc(t.times, Array), values: Rc(t.values, Array) };
          let s = t.getInterpolation();
          s !== t.DefaultInterpolation && (n.interpolation = s);
        }
        return ((n.type = t.ValueTypeName), n);
      }
      InterpolantFactoryMethodDiscrete(t) {
        return new Zc(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodLinear(t) {
        return new qc(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodSmooth(t) {
        return new Wc(this.times, this.values, this.getValueSize(), t);
      }
      setInterpolation(t) {
        let e;
        switch (t) {
          case Gr:
            e = this.InterpolantFactoryMethodDiscrete;
            break;
          case jr:
            e = this.InterpolantFactoryMethodLinear;
            break;
          case Ac:
            e = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (e === void 0) {
          let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
          if (this.createInterpolant === void 0)
            if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
            else throw new Error(n);
          return (console.warn("THREE.KeyframeTrack:", n), this);
        }
        return ((this.createInterpolant = e), this);
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return Gr;
          case this.InterpolantFactoryMethodLinear:
            return jr;
          case this.InterpolantFactoryMethodSmooth:
            return Ac;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(t) {
        if (t !== 0) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
        }
        return this;
      }
      scale(t) {
        if (t !== 1) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
        }
        return this;
      }
      trim(t, e) {
        let n = this.times,
          s = n.length,
          r = 0,
          o = s - 1;
        for (; r !== s && n[r] < t;) ++r;
        for (; o !== -1 && n[o] > e;) --o;
        if ((++o, r !== 0 || o !== s)) {
          r >= o && ((o = Math.max(o, 1)), (r = o - 1));
          let l = this.getValueSize();
          ((this.times = n.slice(r, o)), (this.values = this.values.slice(r * l, o * l)));
        }
        return this;
      }
      validate() {
        let t = !0,
          e = this.getValueSize();
        e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), (t = !1));
        let n = this.times,
          s = this.values,
          r = n.length;
        r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), (t = !1));
        let o = null;
        for (let l = 0; l !== r; l++) {
          let a = n[l];
          if (typeof a == "number" && isNaN(a)) {
            (console.error("THREE.KeyframeTrack: Time is not a valid number.", this, l, a), (t = !1));
            break;
          }
          if (o !== null && o > a) {
            (console.error("THREE.KeyframeTrack: Out of order keys.", this, l, a, o), (t = !1));
            break;
          }
          o = a;
        }
        if (s !== void 0 && My(s))
          for (let l = 0, a = s.length; l !== a; ++l) {
            let c = s[l];
            if (isNaN(c)) {
              (console.error("THREE.KeyframeTrack: Value is not a valid number.", this, l, c), (t = !1));
              break;
            }
          }
        return t;
      }
      optimize() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.getValueSize(),
          s = this.getInterpolation() === Ac,
          r = t.length - 1,
          o = 1;
        for (let l = 1; l < r; ++l) {
          let a = !1,
            c = t[l],
            u = t[l + 1];
          if (c !== u && (l !== 1 || c !== t[0]))
            if (s) a = !0;
            else {
              let h = l * n,
                d = h - n,
                p = h + n;
              for (let m = 0; m !== n; ++m) {
                let x = e[h + m];
                if (x !== e[d + m] || x !== e[p + m]) {
                  a = !0;
                  break;
                }
              }
            }
          if (a) {
            if (l !== o) {
              t[o] = t[l];
              let h = l * n,
                d = o * n;
              for (let p = 0; p !== n; ++p) e[d + p] = e[h + p];
            }
            ++o;
          }
        }
        if (r > 0) {
          t[o] = t[r];
          for (let l = r * n, a = o * n, c = 0; c !== n; ++c) e[a + c] = e[l + c];
          ++o;
        }
        return (
          o !== t.length ? ((this.times = t.slice(0, o)), (this.values = e.slice(0, o * n))) : ((this.times = t), (this.values = e)),
          this
        );
      }
      clone() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.constructor,
          s = new n(this.name, t, e);
        return ((s.createInterpolant = this.createInterpolant), s);
      }
    };
  ci.prototype.ValueTypeName = "";
  ci.prototype.TimeBufferType = Float32Array;
  ci.prototype.ValueBufferType = Float32Array;
  ci.prototype.DefaultInterpolation = jr;
  var Js = class extends ci {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  Js.prototype.ValueTypeName = "bool";
  Js.prototype.ValueBufferType = Array;
  Js.prototype.DefaultInterpolation = Gr;
  Js.prototype.InterpolantFactoryMethodLinear = void 0;
  Js.prototype.InterpolantFactoryMethodSmooth = void 0;
  var dl = class extends ci {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  dl.prototype.ValueTypeName = "color";
  var os = class extends ci {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  os.prototype.ValueTypeName = "number";
  var Qc = class extends Xs {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          l = this.valueSize,
          a = (n - e) / (s - e),
          c = t * l;
        for (let u = c + l; c !== u; c += 4) ln.slerpFlat(r, 0, o, c - l, o, c, a);
        return r;
      }
    },
    as = class extends ci {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      InterpolantFactoryMethodLinear(t) {
        return new Qc(this.times, this.values, this.getValueSize(), t);
      }
    };
  as.prototype.ValueTypeName = "quaternion";
  as.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Gs = class extends ci {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  Gs.prototype.ValueTypeName = "string";
  Gs.prototype.ValueBufferType = Array;
  Gs.prototype.DefaultInterpolation = Gr;
  Gs.prototype.InterpolantFactoryMethodLinear = void 0;
  Gs.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ls = class extends ci {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  ls.prototype.ValueTypeName = "vector";
  var fl = class {
    constructor(t = "", e = -1, n = [], s = Em) {
      ((this.name = t),
        (this.tracks = n),
        (this.duration = e),
        (this.blendMode = s),
        (this.uuid = ji()),
        (this.userData = {}),
        this.duration < 0 && this.resetDuration());
    }
    static parse(t) {
      let e = [],
        n = t.tracks,
        s = 1 / (t.fps || 1);
      for (let o = 0, l = n.length; o !== l; ++o) e.push(Ey(n[o]).scale(s));
      let r = new this(t.name, t.duration, e, t.blendMode);
      return ((r.uuid = t.uuid), (r.userData = JSON.parse(t.userData || "{}")), r);
    }
    static toJSON(t) {
      let e = [],
        n = t.tracks,
        s = { name: t.name, duration: t.duration, tracks: e, uuid: t.uuid, blendMode: t.blendMode, userData: JSON.stringify(t.userData) };
      for (let r = 0, o = n.length; r !== o; ++r) e.push(ci.toJSON(n[r]));
      return s;
    }
    static CreateFromMorphTargetSequence(t, e, n, s) {
      let r = e.length,
        o = [];
      for (let l = 0; l < r; l++) {
        let a = [],
          c = [];
        (a.push((l + r - 1) % r, l, (l + 1) % r), c.push(0, 1, 0));
        let u = wy(a);
        ((a = J0(a, 1, u)),
          (c = J0(c, 1, u)),
          !s && a[0] === 0 && (a.push(r), c.push(c[0])),
          o.push(new os(".morphTargetInfluences[" + e[l].name + "]", a, c).scale(1 / n)));
      }
      return new this(t, -1, o);
    }
    static findByName(t, e) {
      let n = t;
      if (!Array.isArray(t)) {
        let s = t;
        n = (s.geometry && s.geometry.animations) || s.animations;
      }
      for (let s = 0; s < n.length; s++) if (n[s].name === e) return n[s];
      return null;
    }
    static CreateClipsFromMorphTargetSequences(t, e, n) {
      let s = {},
        r = /^([\w-]*?)([\d]+)$/;
      for (let l = 0, a = t.length; l < a; l++) {
        let c = t[l],
          u = c.name.match(r);
        if (u && u.length > 1) {
          let h = u[1],
            d = s[h];
          (d || (s[h] = d = []), d.push(c));
        }
      }
      let o = [];
      for (let l in s) o.push(this.CreateFromMorphTargetSequence(l, s[l], e, n));
      return o;
    }
    static parseAnimation(t, e) {
      if ((console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"), !t))
        return (console.error("THREE.AnimationClip: No animation in JSONLoader data."), null);
      let n = function (h, d, p, m, x) {
          if (p.length !== 0) {
            let g = [],
              f = [];
            (Hm(p, g, f, m), g.length !== 0 && x.push(new h(d, g, f)));
          }
        },
        s = [],
        r = t.name || "default",
        o = t.fps || 30,
        l = t.blendMode,
        a = t.length || -1,
        c = t.hierarchy || [];
      for (let h = 0; h < c.length; h++) {
        let d = c[h].keys;
        if (!(!d || d.length === 0))
          if (d[0].morphTargets) {
            let p = {},
              m;
            for (m = 0; m < d.length; m++)
              if (d[m].morphTargets) for (let x = 0; x < d[m].morphTargets.length; x++) p[d[m].morphTargets[x]] = -1;
            for (let x in p) {
              let g = [],
                f = [];
              for (let y = 0; y !== d[m].morphTargets.length; ++y) {
                let v = d[m];
                (g.push(v.time), f.push(v.morphTarget === x ? 1 : 0));
              }
              s.push(new os(".morphTargetInfluence[" + x + "]", g, f));
            }
            a = p.length * o;
          } else {
            let p = ".bones[" + e[h].name + "]";
            (n(ls, p + ".position", d, "pos", s), n(as, p + ".quaternion", d, "rot", s), n(ls, p + ".scale", d, "scl", s));
          }
      }
      return s.length === 0 ? null : new this(r, a, s, l);
    }
    resetDuration() {
      let t = this.tracks,
        e = 0;
      for (let n = 0, s = t.length; n !== s; ++n) {
        let r = this.tracks[n];
        e = Math.max(e, r.times[r.times.length - 1]);
      }
      return ((this.duration = e), this);
    }
    trim() {
      for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
      return this;
    }
    validate() {
      let t = !0;
      for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
      return t;
    }
    optimize() {
      for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
      return this;
    }
    clone() {
      let t = [];
      for (let n = 0; n < this.tracks.length; n++) t.push(this.tracks[n].clone());
      let e = new this.constructor(this.name, this.duration, t, this.blendMode);
      return ((e.userData = JSON.parse(JSON.stringify(this.userData))), e);
    }
    toJSON() {
      return this.constructor.toJSON(this);
    }
  };
  function Ty(i) {
    switch (i.toLowerCase()) {
      case "scalar":
      case "double":
      case "float":
      case "number":
      case "integer":
        return os;
      case "vector":
      case "vector2":
      case "vector3":
      case "vector4":
        return ls;
      case "color":
        return dl;
      case "quaternion":
        return as;
      case "bool":
      case "boolean":
        return Js;
      case "string":
        return Gs;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + i);
  }
  function Ey(i) {
    if (i.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
    let t = Ty(i.type);
    if (i.times === void 0) {
      let e = [],
        n = [];
      (Hm(i.keys, e, n, "value"), (i.times = e), (i.values = n));
    }
    return t.parse !== void 0 ? t.parse(i) : new t(i.name, i.times, i.values, i.interpolation);
  }
  var rs = {
      enabled: !1,
      files: {},
      add: function (i, t) {
        this.enabled !== !1 && (this.files[i] = t);
      },
      get: function (i) {
        if (this.enabled !== !1) return this.files[i];
      },
      remove: function (i) {
        delete this.files[i];
      },
      clear: function () {
        this.files = {};
      },
    },
    Yc = class {
      constructor(t, e, n) {
        let s = this,
          r = !1,
          o = 0,
          l = 0,
          a,
          c = [];
        ((this.onStart = void 0),
          (this.onLoad = t),
          (this.onProgress = e),
          (this.onError = n),
          (this.abortController = new AbortController()),
          (this.itemStart = function (u) {
            (l++, r === !1 && s.onStart !== void 0 && s.onStart(u, o, l), (r = !0));
          }),
          (this.itemEnd = function (u) {
            (o++, s.onProgress !== void 0 && s.onProgress(u, o, l), o === l && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
          }),
          (this.itemError = function (u) {
            s.onError !== void 0 && s.onError(u);
          }),
          (this.resolveURL = function (u) {
            return a ? a(u) : u;
          }),
          (this.setURLModifier = function (u) {
            return ((a = u), this);
          }),
          (this.addHandler = function (u, h) {
            return (c.push(u, h), this);
          }),
          (this.removeHandler = function (u) {
            let h = c.indexOf(u);
            return (h !== -1 && c.splice(h, 2), this);
          }),
          (this.getHandler = function (u) {
            for (let h = 0, d = c.length; h < d; h += 2) {
              let p = c[h],
                m = c[h + 1];
              if ((p.global && (p.lastIndex = 0), p.test(u))) return m;
            }
            return null;
          }),
          (this.abort = function () {
            return (this.abortController.abort(), (this.abortController = new AbortController()), this);
          }));
      }
    },
    Bm = new Yc(),
    cs = class {
      constructor(t) {
        ((this.manager = t !== void 0 ? t : Bm),
          (this.crossOrigin = "anonymous"),
          (this.withCredentials = !1),
          (this.path = ""),
          (this.resourcePath = ""),
          (this.requestHeader = {}));
      }
      load() {}
      loadAsync(t, e) {
        let n = this;
        return new Promise(function (s, r) {
          n.load(t, s, e, r);
        });
      }
      parse() {}
      setCrossOrigin(t) {
        return ((this.crossOrigin = t), this);
      }
      setWithCredentials(t) {
        return ((this.withCredentials = t), this);
      }
      setPath(t) {
        return ((this.path = t), this);
      }
      setResourcePath(t) {
        return ((this.resourcePath = t), this);
      }
      setRequestHeader(t) {
        return ((this.requestHeader = t), this);
      }
      abort() {
        return this;
      }
    };
  cs.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var zs = {},
    Ld = class extends Error {
      constructor(t, e) {
        (super(t), (this.response = e));
      }
    },
    Zo = class extends cs {
      constructor(t) {
        (super(t), (this.mimeType = ""), (this.responseType = ""), (this._abortController = new AbortController()));
      }
      load(t, e, n, s) {
        (t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), (t = this.manager.resolveURL(t)));
        let r = rs.get(`file:${t}`);
        if (r !== void 0)
          return (
            this.manager.itemStart(t),
            setTimeout(() => {
              (e && e(r), this.manager.itemEnd(t));
            }, 0),
            r
          );
        if (zs[t] !== void 0) {
          zs[t].push({ onLoad: e, onProgress: n, onError: s });
          return;
        }
        ((zs[t] = []), zs[t].push({ onLoad: e, onProgress: n, onError: s }));
        let o = new Request(t, {
            headers: new Headers(this.requestHeader),
            credentials: this.withCredentials ? "include" : "same-origin",
            signal:
              typeof AbortSignal.any == "function"
                ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
                : this._abortController.signal,
          }),
          l = this.mimeType,
          a = this.responseType;
        (fetch(o)
          .then((c) => {
            if (c.status === 200 || c.status === 0) {
              if (
                (c.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."),
                typeof ReadableStream > "u" || c.body === void 0 || c.body.getReader === void 0)
              )
                return c;
              let u = zs[t],
                h = c.body.getReader(),
                d = c.headers.get("X-File-Size") || c.headers.get("Content-Length"),
                p = d ? parseInt(d) : 0,
                m = p !== 0,
                x = 0,
                g = new ReadableStream({
                  start(f) {
                    y();
                    function y() {
                      h.read().then(
                        ({ done: v, value: b }) => {
                          if (v) f.close();
                          else {
                            x += b.byteLength;
                            let _ = new ProgressEvent("progress", { lengthComputable: m, loaded: x, total: p });
                            for (let w = 0, R = u.length; w < R; w++) {
                              let I = u[w];
                              I.onProgress && I.onProgress(_);
                            }
                            (f.enqueue(b), y());
                          }
                        },
                        (v) => {
                          f.error(v);
                        },
                      );
                    }
                  },
                });
              return new Response(g);
            } else throw new Ld(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`, c);
          })
          .then((c) => {
            switch (a) {
              case "arraybuffer":
                return c.arrayBuffer();
              case "blob":
                return c.blob();
              case "document":
                return c.text().then((u) => new DOMParser().parseFromString(u, l));
              case "json":
                return c.json();
              default:
                if (l === "") return c.text();
                {
                  let h = /charset="?([^;"\s]*)"?/i.exec(l),
                    d = h && h[1] ? h[1].toLowerCase() : void 0,
                    p = new TextDecoder(d);
                  return c.arrayBuffer().then((m) => p.decode(m));
                }
            }
          })
          .then((c) => {
            rs.add(`file:${t}`, c);
            let u = zs[t];
            delete zs[t];
            for (let h = 0, d = u.length; h < d; h++) {
              let p = u[h];
              p.onLoad && p.onLoad(c);
            }
          })
          .catch((c) => {
            let u = zs[t];
            if (u === void 0) throw (this.manager.itemError(t), c);
            delete zs[t];
            for (let h = 0, d = u.length; h < d; h++) {
              let p = u[h];
              p.onError && p.onError(c);
            }
            this.manager.itemError(t);
          })
          .finally(() => {
            this.manager.itemEnd(t);
          }),
          this.manager.itemStart(t));
      }
      setResponseType(t) {
        return ((this.responseType = t), this);
      }
      setMimeType(t) {
        return ((this.mimeType = t), this);
      }
      abort() {
        return (this._abortController.abort(), (this._abortController = new AbortController()), this);
      }
    };
  var Fo = new WeakMap(),
    th = class extends cs {
      constructor(t) {
        super(t);
      }
      load(t, e, n, s) {
        (this.path !== void 0 && (t = this.path + t), (t = this.manager.resolveURL(t)));
        let r = this,
          o = rs.get(`image:${t}`);
        if (o !== void 0) {
          if (o.complete === !0)
            (r.manager.itemStart(t),
              setTimeout(function () {
                (e && e(o), r.manager.itemEnd(t));
              }, 0));
          else {
            let h = Fo.get(o);
            (h === void 0 && ((h = []), Fo.set(o, h)), h.push({ onLoad: e, onError: s }));
          }
          return o;
        }
        let l = Vo("img");
        function a() {
          (u(), e && e(this));
          let h = Fo.get(this) || [];
          for (let d = 0; d < h.length; d++) {
            let p = h[d];
            p.onLoad && p.onLoad(this);
          }
          (Fo.delete(this), r.manager.itemEnd(t));
        }
        function c(h) {
          (u(), s && s(h), rs.remove(`image:${t}`));
          let d = Fo.get(this) || [];
          for (let p = 0; p < d.length; p++) {
            let m = d[p];
            m.onError && m.onError(h);
          }
          (Fo.delete(this), r.manager.itemError(t), r.manager.itemEnd(t));
        }
        function u() {
          (l.removeEventListener("load", a, !1), l.removeEventListener("error", c, !1));
        }
        return (
          l.addEventListener("load", a, !1),
          l.addEventListener("error", c, !1),
          t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (l.crossOrigin = this.crossOrigin),
          rs.add(`image:${t}`, l),
          r.manager.itemStart(t),
          (l.src = t),
          l
        );
      }
    };
  var pl = class extends cs {
      constructor(t) {
        super(t);
      }
      load(t, e, n, s) {
        let r = new An(),
          o = new th(this.manager);
        return (
          o.setCrossOrigin(this.crossOrigin),
          o.setPath(this.path),
          o.load(
            t,
            function (l) {
              ((r.image = l), (r.needsUpdate = !0), e !== void 0 && e(r));
            },
            n,
            s,
          ),
          r
        );
      }
    },
    to = class extends Re {
      constructor(t, e = 1) {
        (super(), (this.isLight = !0), (this.type = "Light"), (this.color = new bt(t)), (this.intensity = e));
      }
      dispose() {}
      copy(t, e) {
        return (super.copy(t, e), this.color.copy(t.color), (this.intensity = t.intensity), this);
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.color = this.color.getHex()),
          (e.object.intensity = this.intensity),
          this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()),
          this.distance !== void 0 && (e.object.distance = this.distance),
          this.angle !== void 0 && (e.object.angle = this.angle),
          this.decay !== void 0 && (e.object.decay = this.decay),
          this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
          this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
          this.target !== void 0 && (e.object.target = this.target.uuid),
          e
        );
      }
    },
    Mr = class extends to {
      constructor(t, e, n) {
        (super(t, n),
          (this.isHemisphereLight = !0),
          (this.type = "HemisphereLight"),
          this.position.copy(Re.DEFAULT_UP),
          this.updateMatrix(),
          (this.groundColor = new bt(e)));
      }
      copy(t, e) {
        return (super.copy(t, e), this.groundColor.copy(t.groundColor), this);
      }
    },
    Td = new qt(),
    G0 = new D(),
    j0 = new D(),
    ml = class {
      constructor(t) {
        ((this.camera = t),
          (this.intensity = 1),
          (this.bias = 0),
          (this.normalBias = 0),
          (this.radius = 1),
          (this.blurSamples = 8),
          (this.mapSize = new Tt(512, 512)),
          (this.mapType = vi),
          (this.map = null),
          (this.mapPass = null),
          (this.matrix = new qt()),
          (this.autoUpdate = !0),
          (this.needsUpdate = !1),
          (this._frustum = new Wo()),
          (this._frameExtents = new Tt(1, 1)),
          (this._viewportCount = 1),
          (this._viewports = [new Se(0, 0, 1, 1)]));
      }
      getViewportCount() {
        return this._viewportCount;
      }
      getFrustum() {
        return this._frustum;
      }
      updateMatrices(t) {
        let e = this.camera,
          n = this.matrix;
        (G0.setFromMatrixPosition(t.matrixWorld),
          e.position.copy(G0),
          j0.setFromMatrixPosition(t.target.matrixWorld),
          e.lookAt(j0),
          e.updateMatrixWorld(),
          Td.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(Td, e.coordinateSystem, e.reversedDepth),
          e.reversedDepth
            ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
            : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          n.multiply(Td));
      }
      getViewport(t) {
        return this._viewports[t];
      }
      getFrameExtents() {
        return this._frameExtents;
      }
      dispose() {
        (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
      }
      copy(t) {
        return (
          (this.camera = t.camera.clone()),
          (this.intensity = t.intensity),
          (this.bias = t.bias),
          (this.radius = t.radius),
          (this.autoUpdate = t.autoUpdate),
          (this.needsUpdate = t.needsUpdate),
          (this.normalBias = t.normalBias),
          (this.blurSamples = t.blurSamples),
          this.mapSize.copy(t.mapSize),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        let t = {};
        return (
          this.intensity !== 1 && (t.intensity = this.intensity),
          this.bias !== 0 && (t.bias = this.bias),
          this.normalBias !== 0 && (t.normalBias = this.normalBias),
          this.radius !== 1 && (t.radius = this.radius),
          (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()),
          (t.camera = this.camera.toJSON(!1).object),
          delete t.camera.matrix,
          t
        );
      }
    },
    $d = class extends ml {
      constructor() {
        (super(new dn(50, 1, 0.5, 500)), (this.isSpotLightShadow = !0), (this.focus = 1), (this.aspect = 1));
      }
      updateMatrices(t) {
        let e = this.camera,
          n = Kr * 2 * t.angle * this.focus,
          s = (this.mapSize.width / this.mapSize.height) * this.aspect,
          r = t.distance || e.far;
        ((n !== e.fov || s !== e.aspect || r !== e.far) && ((e.fov = n), (e.aspect = s), (e.far = r), e.updateProjectionMatrix()),
          super.updateMatrices(t));
      }
      copy(t) {
        return (super.copy(t), (this.focus = t.focus), this);
      }
    },
    js = class extends to {
      constructor(t, e, n = 0, s = Math.PI / 3, r = 0, o = 2) {
        (super(t, e),
          (this.isSpotLight = !0),
          (this.type = "SpotLight"),
          this.position.copy(Re.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new Re()),
          (this.distance = n),
          (this.angle = s),
          (this.penumbra = r),
          (this.decay = o),
          (this.map = null),
          (this.shadow = new $d()));
      }
      get power() {
        return this.intensity * Math.PI;
      }
      set power(t) {
        this.intensity = t / Math.PI;
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.distance = t.distance),
          (this.angle = t.angle),
          (this.penumbra = t.penumbra),
          (this.decay = t.decay),
          (this.target = t.target.clone()),
          (this.shadow = t.shadow.clone()),
          this
        );
      }
    },
    K0 = new qt(),
    Oa = new D(),
    Ed = new D(),
    Dd = class extends ml {
      constructor() {
        (super(new dn(90, 1, 0.5, 500)),
          (this.isPointLightShadow = !0),
          (this._frameExtents = new Tt(4, 2)),
          (this._viewportCount = 6),
          (this._viewports = [
            new Se(2, 1, 1, 1),
            new Se(0, 1, 1, 1),
            new Se(3, 1, 1, 1),
            new Se(1, 1, 1, 1),
            new Se(3, 0, 1, 1),
            new Se(1, 0, 1, 1),
          ]),
          (this._cubeDirections = [new D(1, 0, 0), new D(-1, 0, 0), new D(0, 0, 1), new D(0, 0, -1), new D(0, 1, 0), new D(0, -1, 0)]),
          (this._cubeUps = [new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 0, 1), new D(0, 0, -1)]));
      }
      updateMatrices(t, e = 0) {
        let n = this.camera,
          s = this.matrix,
          r = t.distance || n.far;
        (r !== n.far && ((n.far = r), n.updateProjectionMatrix()),
          Oa.setFromMatrixPosition(t.matrixWorld),
          n.position.copy(Oa),
          Ed.copy(n.position),
          Ed.add(this._cubeDirections[e]),
          n.up.copy(this._cubeUps[e]),
          n.lookAt(Ed),
          n.updateMatrixWorld(),
          s.makeTranslation(-Oa.x, -Oa.y, -Oa.z),
          K0.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(K0, n.coordinateSystem, n.reversedDepth));
      }
    },
    Ks = class extends to {
      constructor(t, e, n = 0, s = 2) {
        (super(t, e),
          (this.isPointLight = !0),
          (this.type = "PointLight"),
          (this.distance = n),
          (this.decay = s),
          (this.shadow = new Dd()));
      }
      get power() {
        return this.intensity * 4 * Math.PI;
      }
      set power(t) {
        this.intensity = t / (4 * Math.PI);
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t, e) {
        return (super.copy(t, e), (this.distance = t.distance), (this.decay = t.decay), (this.shadow = t.shadow.clone()), this);
      }
    },
    Ws = class extends tl {
      constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
        (super(),
          (this.isOrthographicCamera = !0),
          (this.type = "OrthographicCamera"),
          (this.zoom = 1),
          (this.view = null),
          (this.left = t),
          (this.right = e),
          (this.top = n),
          (this.bottom = s),
          (this.near = r),
          (this.far = o),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.left = t.left),
          (this.right = t.right),
          (this.top = t.top),
          (this.bottom = t.bottom),
          (this.near = t.near),
          (this.far = t.far),
          (this.zoom = t.zoom),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          this
        );
      }
      setViewOffset(t, e, n, s, r, o) {
        (this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = o),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = (this.right - this.left) / (2 * this.zoom),
          e = (this.top - this.bottom) / (2 * this.zoom),
          n = (this.right + this.left) / 2,
          s = (this.top + this.bottom) / 2,
          r = n - t,
          o = n + t,
          l = s + e,
          a = s - e;
        if (this.view !== null && this.view.enabled) {
          let c = (this.right - this.left) / this.view.fullWidth / this.zoom,
            u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          ((r += c * this.view.offsetX), (o = r + c * this.view.width), (l -= u * this.view.offsetY), (a = l - u * this.view.height));
        }
        (this.projectionMatrix.makeOrthographic(r, o, l, a, this.near, this.far, this.coordinateSystem, this.reversedDepth),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.zoom = this.zoom),
          (e.object.left = this.left),
          (e.object.right = this.right),
          (e.object.top = this.top),
          (e.object.bottom = this.bottom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          e
        );
      }
    },
    zd = class extends ml {
      constructor() {
        (super(new Ws(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
      }
    },
    gl = class extends to {
      constructor(t, e) {
        (super(t, e),
          (this.isDirectionalLight = !0),
          (this.type = "DirectionalLight"),
          this.position.copy(Re.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new Re()),
          (this.shadow = new zd()));
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t) {
        return (super.copy(t), (this.target = t.target.clone()), (this.shadow = t.shadow.clone()), this);
      }
    };
  var qs = class {
      static extractUrlBase(t) {
        let e = t.lastIndexOf("/");
        return e === -1 ? "./" : t.slice(0, e + 1);
      }
      static resolveURL(t, e) {
        return typeof t != "string" || t === ""
          ? ""
          : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")),
            /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t);
      }
    },
    eo = class extends pe {
      constructor() {
        (super(), (this.isInstancedBufferGeometry = !0), (this.type = "InstancedBufferGeometry"), (this.instanceCount = 1 / 0));
      }
      copy(t) {
        return (super.copy(t), (this.instanceCount = t.instanceCount), this);
      }
      toJSON() {
        let t = super.toJSON();
        return ((t.instanceCount = this.instanceCount), (t.isInstancedBufferGeometry = !0), t);
      }
    };
  var Sd = new WeakMap(),
    xl = class extends cs {
      constructor(t) {
        (super(t),
          (this.isImageBitmapLoader = !0),
          typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),
          typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."),
          (this.options = { premultiplyAlpha: "none" }),
          (this._abortController = new AbortController()));
      }
      setOptions(t) {
        return ((this.options = t), this);
      }
      load(t, e, n, s) {
        (t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), (t = this.manager.resolveURL(t)));
        let r = this,
          o = rs.get(`image-bitmap:${t}`);
        if (o !== void 0) {
          if ((r.manager.itemStart(t), o.then)) {
            o.then((c) => {
              if (Sd.has(o) === !0) (s && s(Sd.get(o)), r.manager.itemError(t), r.manager.itemEnd(t));
              else return (e && e(c), r.manager.itemEnd(t), c);
            });
            return;
          }
          return (
            setTimeout(function () {
              (e && e(o), r.manager.itemEnd(t));
            }, 0),
            o
          );
        }
        let l = {};
        ((l.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include"),
          (l.headers = this.requestHeader),
          (l.signal =
            typeof AbortSignal.any == "function"
              ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
              : this._abortController.signal));
        let a = fetch(t, l)
          .then(function (c) {
            return c.blob();
          })
          .then(function (c) {
            return createImageBitmap(c, Object.assign(r.options, { colorSpaceConversion: "none" }));
          })
          .then(function (c) {
            return (rs.add(`image-bitmap:${t}`, c), e && e(c), r.manager.itemEnd(t), c);
          })
          .catch(function (c) {
            (s && s(c), Sd.set(a, c), rs.remove(`image-bitmap:${t}`), r.manager.itemError(t), r.manager.itemEnd(t));
          });
        (rs.add(`image-bitmap:${t}`, a), r.manager.itemStart(t));
      }
      abort() {
        return (this._abortController.abort(), (this._abortController = new AbortController()), this);
      }
    };
  var eh = class extends dn {
    constructor(t = []) {
      (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = t));
    }
  };
  var af = "\\[\\]\\.:\\/",
    Sy = new RegExp("[" + af + "]", "g"),
    lf = "[^" + af + "]",
    Ry = "[^" + af.replace("\\.", "") + "]",
    Ay = /((?:WC+[\/:])*)/.source.replace("WC", lf),
    Iy = /(WCOD+)?/.source.replace("WCOD", Ry),
    Uy = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", lf),
    Py = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", lf),
    Cy = new RegExp("^" + Ay + Iy + Uy + Py + "$"),
    Ly = ["material", "materials", "bones", "map"],
    kd = class {
      constructor(t, e, n) {
        let s = n || Be.parseTrackName(e);
        ((this._targetGroup = t), (this._bindings = t.subscribe_(e, s)));
      }
      getValue(t, e) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_,
          s = this._bindings[n];
        s !== void 0 && s.getValue(t, e);
      }
      setValue(t, e) {
        let n = this._bindings;
        for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(t, e);
      }
      bind() {
        let t = this._bindings;
        for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
      }
      unbind() {
        let t = this._bindings;
        for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
      }
    },
    Be = class i {
      constructor(t, e, n) {
        ((this.path = e),
          (this.parsedPath = n || i.parseTrackName(e)),
          (this.node = i.findNode(t, this.parsedPath.nodeName)),
          (this.rootNode = t),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
      static create(t, e, n) {
        return t && t.isAnimationObjectGroup ? new i.Composite(t, e, n) : new i(t, e, n);
      }
      static sanitizeNodeName(t) {
        return t.replace(/\s/g, "_").replace(Sy, "");
      }
      static parseTrackName(t) {
        let e = Cy.exec(t);
        if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
        let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] },
          s = n.nodeName && n.nodeName.lastIndexOf(".");
        if (s !== void 0 && s !== -1) {
          let r = n.nodeName.substring(s + 1);
          Ly.indexOf(r) !== -1 && ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
        }
        if (n.propertyName === null || n.propertyName.length === 0)
          throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
        return n;
      }
      static findNode(t, e) {
        if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
        if (t.skeleton) {
          let n = t.skeleton.getBoneByName(e);
          if (n !== void 0) return n;
        }
        if (t.children) {
          let n = function (r) {
              for (let o = 0; o < r.length; o++) {
                let l = r[o];
                if (l.name === e || l.uuid === e) return l;
                let a = n(l.children);
                if (a) return a;
              }
              return null;
            },
            s = n(t.children);
          if (s) return s;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(t, e) {
        t[e] = this.targetObject[this.propertyName];
      }
      _getValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
      }
      _getValue_arrayElement(t, e) {
        t[e] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(t, e) {
        this.resolvedProperty.toArray(t, e);
      }
      _setValue_direct(t, e) {
        this.targetObject[this.propertyName] = t[e];
      }
      _setValue_direct_setNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]), (this.targetObject.needsUpdate = !0));
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      }
      _setValue_array_setNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(t, e) {
        this.resolvedProperty[this.propertyIndex] = t[e];
      }
      _setValue_arrayElement_setNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]), (this.targetObject.needsUpdate = !0));
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_fromArray(t, e) {
        this.resolvedProperty.fromArray(t, e);
      }
      _setValue_fromArray_setNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e), (this.targetObject.needsUpdate = !0));
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _getValue_unbound(t, e) {
        (this.bind(), this.getValue(t, e));
      }
      _setValue_unbound(t, e) {
        (this.bind(), this.setValue(t, e));
      }
      bind() {
        let t = this.node,
          e = this.parsedPath,
          n = e.objectName,
          s = e.propertyName,
          r = e.propertyIndex;
        if (
          (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !t)
        ) {
          console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
          return;
        }
        if (n) {
          let c = e.objectIndex;
          switch (n) {
            case "materials":
              if (!t.material) {
                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!t.material.materials) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                  this,
                );
                return;
              }
              t = t.material.materials;
              break;
            case "bones":
              if (!t.skeleton) {
                console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                return;
              }
              t = t.skeleton.bones;
              for (let u = 0; u < t.length; u++)
                if (t[u].name === c) {
                  c = u;
                  break;
                }
              break;
            case "map":
              if ("map" in t) {
                t = t.map;
                break;
              }
              if (!t.material) {
                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!t.material.map) {
                console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                return;
              }
              t = t.material.map;
              break;
            default:
              if (t[n] === void 0) {
                console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                return;
              }
              t = t[n];
          }
          if (c !== void 0) {
            if (t[c] === void 0) {
              console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
              return;
            }
            t = t[c];
          }
        }
        let o = t[s];
        if (o === void 0) {
          let c = e.nodeName;
          console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", t);
          return;
        }
        let l = this.Versioning.None;
        ((this.targetObject = t),
          t.isMaterial === !0 ? (l = this.Versioning.NeedsUpdate) : t.isObject3D === !0 && (l = this.Versioning.MatrixWorldNeedsUpdate));
        let a = this.BindingType.Direct;
        if (r !== void 0) {
          if (s === "morphTargetInfluences") {
            if (!t.geometry) {
              console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
              return;
            }
            if (!t.geometry.morphAttributes) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
                this,
              );
              return;
            }
            t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
          }
          ((a = this.BindingType.ArrayElement), (this.resolvedProperty = o), (this.propertyIndex = r));
        } else
          o.fromArray !== void 0 && o.toArray !== void 0
            ? ((a = this.BindingType.HasFromToArray), (this.resolvedProperty = o))
            : Array.isArray(o)
              ? ((a = this.BindingType.EntireArray), (this.resolvedProperty = o))
              : (this.propertyName = s);
        ((this.getValue = this.GetterByBindingType[a]), (this.setValue = this.SetterByBindingTypeAndVersioning[a][l]));
      }
      unbind() {
        ((this.node = null), (this.getValue = this._getValue_unbound), (this.setValue = this._setValue_unbound));
      }
    };
  Be.Composite = kd;
  Be.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
  Be.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
  Be.prototype.GetterByBindingType = [
    Be.prototype._getValue_direct,
    Be.prototype._getValue_array,
    Be.prototype._getValue_arrayElement,
    Be.prototype._getValue_toArray,
  ];
  Be.prototype.SetterByBindingTypeAndVersioning = [
    [Be.prototype._setValue_direct, Be.prototype._setValue_direct_setNeedsUpdate, Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
    [Be.prototype._setValue_array, Be.prototype._setValue_array_setNeedsUpdate, Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],
    [
      Be.prototype._setValue_arrayElement,
      Be.prototype._setValue_arrayElement_setNeedsUpdate,
      Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
      Be.prototype._setValue_fromArray,
      Be.prototype._setValue_fromArray_setNeedsUpdate,
      Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
  ];
  var a3 = new Float32Array(1);
  function cf(i, t, e, n) {
    let s = $y(n);
    switch (e) {
      case Kd:
        return i * t;
      case gh:
        return ((i * t) / s.components) * s.byteLength;
      case xh:
        return ((i * t) / s.components) * s.byteLength;
      case qd:
        return ((i * t * 2) / s.components) * s.byteLength;
      case yh:
        return ((i * t * 2) / s.components) * s.byteLength;
      case Wd:
        return ((i * t * 3) / s.components) * s.byteLength;
      case bi:
        return ((i * t * 4) / s.components) * s.byteLength;
      case vh:
        return ((i * t * 4) / s.components) * s.byteLength;
      case vl:
      case bl:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case _l:
      case Ml:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case _h:
      case wh:
        return (Math.max(i, 16) * Math.max(t, 8)) / 4;
      case bh:
      case Mh:
        return (Math.max(i, 8) * Math.max(t, 8)) / 2;
      case Th:
      case Eh:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case Sh:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case Rh:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case Ah:
        return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
      case Ih:
        return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
      case Uh:
        return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
      case Ph:
        return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
      case Ch:
        return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
      case Lh:
        return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
      case $h:
        return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
      case Dh:
        return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
      case zh:
        return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
      case kh:
        return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
      case Fh:
        return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
      case Nh:
        return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
      case Hh:
        return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
      case Bh:
      case Vh:
      case Oh:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
      case Xh:
      case Jh:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
      case Gh:
      case jh:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${e} format.`);
  }
  function $y(i) {
    switch (i) {
      case vi:
      case Xd:
        return { byteLength: 1, components: 1 };
      case Yo:
      case Jd:
      case us:
        return { byteLength: 2, components: 1 };
      case ph:
      case mh:
        return { byteLength: 2, components: 4 };
      case wr:
      case fh:
      case $i:
        return { byteLength: 4, components: 1 };
      case Gd:
      case jd:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${i}.`);
  }
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
  typeof window < "u" &&
    (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : (window.__THREE__ = "180"));
  function ug() {
    let i = null,
      t = !1,
      e = null,
      n = null;
    function s(r, o) {
      (e(r, o), (n = i.requestAnimationFrame(s)));
    }
    return {
      start: function () {
        t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
      },
      stop: function () {
        (i.cancelAnimationFrame(n), (t = !1));
      },
      setAnimationLoop: function (r) {
        e = r;
      },
      setContext: function (r) {
        i = r;
      },
    };
  }
  function zy(i) {
    let t = new WeakMap();
    function e(l, a) {
      let c = l.array,
        u = l.usage,
        h = c.byteLength,
        d = i.createBuffer();
      (i.bindBuffer(a, d), i.bufferData(a, c, u), l.onUploadCallback());
      let p;
      if (c instanceof Float32Array) p = i.FLOAT;
      else if (typeof Float16Array < "u" && c instanceof Float16Array) p = i.HALF_FLOAT;
      else if (c instanceof Uint16Array) l.isFloat16BufferAttribute ? (p = i.HALF_FLOAT) : (p = i.UNSIGNED_SHORT);
      else if (c instanceof Int16Array) p = i.SHORT;
      else if (c instanceof Uint32Array) p = i.UNSIGNED_INT;
      else if (c instanceof Int32Array) p = i.INT;
      else if (c instanceof Int8Array) p = i.BYTE;
      else if (c instanceof Uint8Array) p = i.UNSIGNED_BYTE;
      else if (c instanceof Uint8ClampedArray) p = i.UNSIGNED_BYTE;
      else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
      return { buffer: d, type: p, bytesPerElement: c.BYTES_PER_ELEMENT, version: l.version, size: h };
    }
    function n(l, a, c) {
      let u = a.array,
        h = a.updateRanges;
      if ((i.bindBuffer(c, l), h.length === 0)) i.bufferSubData(c, 0, u);
      else {
        h.sort((p, m) => p.start - m.start);
        let d = 0;
        for (let p = 1; p < h.length; p++) {
          let m = h[d],
            x = h[p];
          x.start <= m.start + m.count + 1 ? (m.count = Math.max(m.count, x.start + x.count - m.start)) : (++d, (h[d] = x));
        }
        h.length = d + 1;
        for (let p = 0, m = h.length; p < m; p++) {
          let x = h[p];
          i.bufferSubData(c, x.start * u.BYTES_PER_ELEMENT, u, x.start, x.count);
        }
        a.clearUpdateRanges();
      }
      a.onUploadCallback();
    }
    function s(l) {
      return (l.isInterleavedBufferAttribute && (l = l.data), t.get(l));
    }
    function r(l) {
      l.isInterleavedBufferAttribute && (l = l.data);
      let a = t.get(l);
      a && (i.deleteBuffer(a.buffer), t.delete(l));
    }
    function o(l, a) {
      if ((l.isInterleavedBufferAttribute && (l = l.data), l.isGLBufferAttribute)) {
        let u = t.get(l);
        (!u || u.version < l.version) && t.set(l, { buffer: l.buffer, type: l.type, bytesPerElement: l.elementSize, version: l.version });
        return;
      }
      let c = t.get(l);
      if (c === void 0) t.set(l, e(l, a));
      else if (c.version < l.version) {
        if (c.size !== l.array.byteLength)
          throw new Error(
            "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
          );
        (n(c.buffer, l, a), (c.version = l.version));
      }
    }
    return { get: s, remove: r, update: o };
  }
  var ky = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
    Fy = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
    Ny = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
    Hy = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    By = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
    Vy = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
    Oy = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
    Xy = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
    Jy = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
    Gy = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
    jy = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
    Ky = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
    Wy = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
    qy = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
    Zy = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
    Qy = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
    Yy = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
    tv = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
    ev = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
    nv = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
    iv = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
    sv = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
    rv = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
    ov = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
    av = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
    lv = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
    cv = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
    hv = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
    uv = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
    dv = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
    fv = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    pv = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
    mv = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
    gv = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
    xv = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
    yv = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
    vv = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
    bv = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
    _v = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
    Mv = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
    wv = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
    Tv = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
    Ev = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
    Sv = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
    Rv = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
    Av = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
    Iv = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
    Uv = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
    Pv = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
    Cv = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
    Lv = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
    $v = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
    Dv = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
    zv = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
    kv = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
    Fv = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
    Nv = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
    Hv = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    Bv = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    Vv = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
    Ov = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
    Xv = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
    Jv = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
    Gv = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    jv = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
    Kv = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
    Wv = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
    qv = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
    Zv = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    Qv = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
    Yv = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    t2 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
    e2 = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
    n2 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    i2 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    s2 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
    r2 = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
    o2 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
    a2 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
    l2 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
    c2 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
    h2 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
    u2 = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
    d2 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
    f2 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
    p2 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
    m2 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
    g2 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
    x2 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
    y2 = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
    v2 = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
    b2 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
    _2 = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
    M2 = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
    w2 = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
    T2 = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
    E2 = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
    S2 = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
    R2 = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
    A2 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
    I2 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
    U2 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
    P2 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
    C2 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    L2 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    $2 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
    D2 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
    z2 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
    k2 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    F2 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    N2 = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    H2 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    B2 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    V2 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
    O2 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
    X2 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
    J2 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
    G2 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
    j2 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    K2 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    W2 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    q2 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
    Z2 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Q2 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Y2 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    tb = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
    eb = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    nb = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
    ib = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
    sb = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    rb = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    ob = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
    ab = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    lb = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    cb = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    hb = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
    ub = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    db = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    fb = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    pb = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    mb = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    ce = {
      alphahash_fragment: ky,
      alphahash_pars_fragment: Fy,
      alphamap_fragment: Ny,
      alphamap_pars_fragment: Hy,
      alphatest_fragment: By,
      alphatest_pars_fragment: Vy,
      aomap_fragment: Oy,
      aomap_pars_fragment: Xy,
      batching_pars_vertex: Jy,
      batching_vertex: Gy,
      begin_vertex: jy,
      beginnormal_vertex: Ky,
      bsdfs: Wy,
      iridescence_fragment: qy,
      bumpmap_pars_fragment: Zy,
      clipping_planes_fragment: Qy,
      clipping_planes_pars_fragment: Yy,
      clipping_planes_pars_vertex: tv,
      clipping_planes_vertex: ev,
      color_fragment: nv,
      color_pars_fragment: iv,
      color_pars_vertex: sv,
      color_vertex: rv,
      common: ov,
      cube_uv_reflection_fragment: av,
      defaultnormal_vertex: lv,
      displacementmap_pars_vertex: cv,
      displacementmap_vertex: hv,
      emissivemap_fragment: uv,
      emissivemap_pars_fragment: dv,
      colorspace_fragment: fv,
      colorspace_pars_fragment: pv,
      envmap_fragment: mv,
      envmap_common_pars_fragment: gv,
      envmap_pars_fragment: xv,
      envmap_pars_vertex: yv,
      envmap_physical_pars_fragment: Iv,
      envmap_vertex: vv,
      fog_vertex: bv,
      fog_pars_vertex: _v,
      fog_fragment: Mv,
      fog_pars_fragment: wv,
      gradientmap_pars_fragment: Tv,
      lightmap_pars_fragment: Ev,
      lights_lambert_fragment: Sv,
      lights_lambert_pars_fragment: Rv,
      lights_pars_begin: Av,
      lights_toon_fragment: Uv,
      lights_toon_pars_fragment: Pv,
      lights_phong_fragment: Cv,
      lights_phong_pars_fragment: Lv,
      lights_physical_fragment: $v,
      lights_physical_pars_fragment: Dv,
      lights_fragment_begin: zv,
      lights_fragment_maps: kv,
      lights_fragment_end: Fv,
      logdepthbuf_fragment: Nv,
      logdepthbuf_pars_fragment: Hv,
      logdepthbuf_pars_vertex: Bv,
      logdepthbuf_vertex: Vv,
      map_fragment: Ov,
      map_pars_fragment: Xv,
      map_particle_fragment: Jv,
      map_particle_pars_fragment: Gv,
      metalnessmap_fragment: jv,
      metalnessmap_pars_fragment: Kv,
      morphinstance_vertex: Wv,
      morphcolor_vertex: qv,
      morphnormal_vertex: Zv,
      morphtarget_pars_vertex: Qv,
      morphtarget_vertex: Yv,
      normal_fragment_begin: t2,
      normal_fragment_maps: e2,
      normal_pars_fragment: n2,
      normal_pars_vertex: i2,
      normal_vertex: s2,
      normalmap_pars_fragment: r2,
      clearcoat_normal_fragment_begin: o2,
      clearcoat_normal_fragment_maps: a2,
      clearcoat_pars_fragment: l2,
      iridescence_pars_fragment: c2,
      opaque_fragment: h2,
      packing: u2,
      premultiplied_alpha_fragment: d2,
      project_vertex: f2,
      dithering_fragment: p2,
      dithering_pars_fragment: m2,
      roughnessmap_fragment: g2,
      roughnessmap_pars_fragment: x2,
      shadowmap_pars_fragment: y2,
      shadowmap_pars_vertex: v2,
      shadowmap_vertex: b2,
      shadowmask_pars_fragment: _2,
      skinbase_vertex: M2,
      skinning_pars_vertex: w2,
      skinning_vertex: T2,
      skinnormal_vertex: E2,
      specularmap_fragment: S2,
      specularmap_pars_fragment: R2,
      tonemapping_fragment: A2,
      tonemapping_pars_fragment: I2,
      transmission_fragment: U2,
      transmission_pars_fragment: P2,
      uv_pars_fragment: C2,
      uv_pars_vertex: L2,
      uv_vertex: $2,
      worldpos_vertex: D2,
      background_vert: z2,
      background_frag: k2,
      backgroundCube_vert: F2,
      backgroundCube_frag: N2,
      cube_vert: H2,
      cube_frag: B2,
      depth_vert: V2,
      depth_frag: O2,
      distanceRGBA_vert: X2,
      distanceRGBA_frag: J2,
      equirect_vert: G2,
      equirect_frag: j2,
      linedashed_vert: K2,
      linedashed_frag: W2,
      meshbasic_vert: q2,
      meshbasic_frag: Z2,
      meshlambert_vert: Q2,
      meshlambert_frag: Y2,
      meshmatcap_vert: tb,
      meshmatcap_frag: eb,
      meshnormal_vert: nb,
      meshnormal_frag: ib,
      meshphong_vert: sb,
      meshphong_frag: rb,
      meshphysical_vert: ob,
      meshphysical_frag: ab,
      meshtoon_vert: lb,
      meshtoon_frag: cb,
      points_vert: hb,
      points_frag: ub,
      shadow_vert: db,
      shadow_frag: fb,
      sprite_vert: pb,
      sprite_frag: mb,
    },
    vt = {
      common: {
        diffuse: { value: new bt(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new le() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new le() },
        alphaTest: { value: 0 },
      },
      specularmap: { specularMap: { value: null }, specularMapTransform: { value: new le() } },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: new le() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
      },
      aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new le() } },
      lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new le() } },
      bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new le() }, bumpScale: { value: 1 } },
      normalmap: { normalMap: { value: null }, normalMapTransform: { value: new le() }, normalScale: { value: new Tt(1, 1) } },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new le() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
      },
      emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new le() } },
      metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new le() } },
      roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new le() } },
      gradientmap: { gradientMap: { value: null } },
      fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new bt(16777215) } },
      lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: { value: [], properties: { direction: {}, color: {} } },
        directionalLightShadows: {
          value: [],
          properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
          value: [],
          properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} },
        },
        spotLightShadows: {
          value: [],
          properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
        pointLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
            shadowCameraNear: {},
            shadowCameraFar: {},
          },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
        rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
        ltc_1: { value: null },
        ltc_2: { value: null },
      },
      points: {
        diffuse: { value: new bt(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new le() },
        alphaTest: { value: 0 },
        uvTransform: { value: new le() },
      },
      sprite: {
        diffuse: { value: new bt(16777215) },
        opacity: { value: 1 },
        center: { value: new Tt(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new le() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new le() },
        alphaTest: { value: 0 },
      },
    },
    ds = {
      basic: {
        uniforms: Wn([vt.common, vt.specularmap, vt.envmap, vt.aomap, vt.lightmap, vt.fog]),
        vertexShader: ce.meshbasic_vert,
        fragmentShader: ce.meshbasic_frag,
      },
      lambert: {
        uniforms: Wn([
          vt.common,
          vt.specularmap,
          vt.envmap,
          vt.aomap,
          vt.lightmap,
          vt.emissivemap,
          vt.bumpmap,
          vt.normalmap,
          vt.displacementmap,
          vt.fog,
          vt.lights,
          { emissive: { value: new bt(0) } },
        ]),
        vertexShader: ce.meshlambert_vert,
        fragmentShader: ce.meshlambert_frag,
      },
      phong: {
        uniforms: Wn([
          vt.common,
          vt.specularmap,
          vt.envmap,
          vt.aomap,
          vt.lightmap,
          vt.emissivemap,
          vt.bumpmap,
          vt.normalmap,
          vt.displacementmap,
          vt.fog,
          vt.lights,
          { emissive: { value: new bt(0) }, specular: { value: new bt(1118481) }, shininess: { value: 30 } },
        ]),
        vertexShader: ce.meshphong_vert,
        fragmentShader: ce.meshphong_frag,
      },
      standard: {
        uniforms: Wn([
          vt.common,
          vt.envmap,
          vt.aomap,
          vt.lightmap,
          vt.emissivemap,
          vt.bumpmap,
          vt.normalmap,
          vt.displacementmap,
          vt.roughnessmap,
          vt.metalnessmap,
          vt.fog,
          vt.lights,
          { emissive: { value: new bt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } },
        ]),
        vertexShader: ce.meshphysical_vert,
        fragmentShader: ce.meshphysical_frag,
      },
      toon: {
        uniforms: Wn([
          vt.common,
          vt.aomap,
          vt.lightmap,
          vt.emissivemap,
          vt.bumpmap,
          vt.normalmap,
          vt.displacementmap,
          vt.gradientmap,
          vt.fog,
          vt.lights,
          { emissive: { value: new bt(0) } },
        ]),
        vertexShader: ce.meshtoon_vert,
        fragmentShader: ce.meshtoon_frag,
      },
      matcap: {
        uniforms: Wn([vt.common, vt.bumpmap, vt.normalmap, vt.displacementmap, vt.fog, { matcap: { value: null } }]),
        vertexShader: ce.meshmatcap_vert,
        fragmentShader: ce.meshmatcap_frag,
      },
      points: { uniforms: Wn([vt.points, vt.fog]), vertexShader: ce.points_vert, fragmentShader: ce.points_frag },
      dashed: {
        uniforms: Wn([vt.common, vt.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
        vertexShader: ce.linedashed_vert,
        fragmentShader: ce.linedashed_frag,
      },
      depth: { uniforms: Wn([vt.common, vt.displacementmap]), vertexShader: ce.depth_vert, fragmentShader: ce.depth_frag },
      normal: {
        uniforms: Wn([vt.common, vt.bumpmap, vt.normalmap, vt.displacementmap, { opacity: { value: 1 } }]),
        vertexShader: ce.meshnormal_vert,
        fragmentShader: ce.meshnormal_frag,
      },
      sprite: { uniforms: Wn([vt.sprite, vt.fog]), vertexShader: ce.sprite_vert, fragmentShader: ce.sprite_frag },
      background: {
        uniforms: { uvTransform: { value: new le() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
        vertexShader: ce.background_vert,
        fragmentShader: ce.background_frag,
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: new le() },
        },
        vertexShader: ce.backgroundCube_vert,
        fragmentShader: ce.backgroundCube_frag,
      },
      cube: {
        uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
        vertexShader: ce.cube_vert,
        fragmentShader: ce.cube_frag,
      },
      equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ce.equirect_vert, fragmentShader: ce.equirect_frag },
      distanceRGBA: {
        uniforms: Wn([
          vt.common,
          vt.displacementmap,
          { referencePosition: { value: new D() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
        ]),
        vertexShader: ce.distanceRGBA_vert,
        fragmentShader: ce.distanceRGBA_frag,
      },
      shadow: {
        uniforms: Wn([vt.lights, vt.fog, { color: { value: new bt(0) }, opacity: { value: 1 } }]),
        vertexShader: ce.shadow_vert,
        fragmentShader: ce.shadow_frag,
      },
    };
  ds.physical = {
    uniforms: Wn([
      ds.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: new le() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: new le() },
        clearcoatNormalScale: { value: new Tt(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: new le() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: new le() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: new le() },
        sheen: { value: 0 },
        sheenColor: { value: new bt(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: new le() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: new le() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: new le() },
        transmissionSamplerSize: { value: new Tt() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: new le() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: new bt(0) },
        specularColor: { value: new bt(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: new le() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: new le() },
        anisotropyVector: { value: new Tt() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: new le() },
      },
    ]),
    vertexShader: ce.meshphysical_vert,
    fragmentShader: ce.meshphysical_frag,
  };
  var Kh = { r: 0, b: 0, g: 0 },
    oo = new Vn(),
    gb = new qt();
  function xb(i, t, e, n, s, r, o) {
    let l = new bt(0),
      a = r === !0 ? 0 : 1,
      c,
      u,
      h = null,
      d = 0,
      p = null;
    function m(v) {
      let b = v.isScene === !0 ? v.background : null;
      return (b && b.isTexture && (b = (v.backgroundBlurriness > 0 ? e : t).get(b)), b);
    }
    function x(v) {
      let b = !1,
        _ = m(v);
      _ === null ? f(l, a) : _ && _.isColor && (f(_, 1), (b = !0));
      let w = i.xr.getEnvironmentBlendMode();
      (w === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o),
        (i.autoClear || b) &&
          (n.buffers.depth.setTest(!0),
          n.buffers.depth.setMask(!0),
          n.buffers.color.setMask(!0),
          i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
    }
    function g(v, b) {
      let _ = m(b);
      _ && (_.isCubeTexture || _.mapping === yl)
        ? (u === void 0 &&
            ((u = new yt(
              new xn(1, 1, 1),
              new sn({
                name: "BackgroundCubeMaterial",
                uniforms: ro(ds.backgroundCube.uniforms),
                vertexShader: ds.backgroundCube.vertexShader,
                fragmentShader: ds.backgroundCube.fragmentShader,
                side: Mn,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            u.geometry.deleteAttribute("normal"),
            u.geometry.deleteAttribute("uv"),
            (u.onBeforeRender = function (w, R, I) {
              this.matrixWorld.copyPosition(I.matrixWorld);
            }),
            Object.defineProperty(u.material, "envMap", {
              get: function () {
                return this.uniforms.envMap.value;
              },
            }),
            s.update(u)),
          oo.copy(b.backgroundRotation),
          (oo.x *= -1),
          (oo.y *= -1),
          (oo.z *= -1),
          _.isCubeTexture && _.isRenderTargetTexture === !1 && ((oo.y *= -1), (oo.z *= -1)),
          (u.material.uniforms.envMap.value = _),
          (u.material.uniforms.flipEnvMap.value = _.isCubeTexture && _.isRenderTargetTexture === !1 ? -1 : 1),
          (u.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness),
          (u.material.uniforms.backgroundIntensity.value = b.backgroundIntensity),
          u.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(oo)),
          (u.material.toneMapped = ye.getTransfer(_.colorSpace) !== De),
          (h !== _ || d !== _.version || p !== i.toneMapping) &&
            ((u.material.needsUpdate = !0), (h = _), (d = _.version), (p = i.toneMapping)),
          u.layers.enableAll(),
          v.unshift(u, u.geometry, u.material, 0, 0, null))
        : _ &&
          _.isTexture &&
          (c === void 0 &&
            ((c = new yt(
              new fn(2, 2),
              new sn({
                name: "BackgroundMaterial",
                uniforms: ro(ds.background.uniforms),
                vertexShader: ds.background.vertexShader,
                fragmentShader: ds.background.fragmentShader,
                side: Ki,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            c.geometry.deleteAttribute("normal"),
            Object.defineProperty(c.material, "map", {
              get: function () {
                return this.uniforms.t2D.value;
              },
            }),
            s.update(c)),
          (c.material.uniforms.t2D.value = _),
          (c.material.uniforms.backgroundIntensity.value = b.backgroundIntensity),
          (c.material.toneMapped = ye.getTransfer(_.colorSpace) !== De),
          _.matrixAutoUpdate === !0 && _.updateMatrix(),
          c.material.uniforms.uvTransform.value.copy(_.matrix),
          (h !== _ || d !== _.version || p !== i.toneMapping) &&
            ((c.material.needsUpdate = !0), (h = _), (d = _.version), (p = i.toneMapping)),
          c.layers.enableAll(),
          v.unshift(c, c.geometry, c.material, 0, 0, null));
    }
    function f(v, b) {
      (v.getRGB(Kh, rf(i)), n.buffers.color.setClear(Kh.r, Kh.g, Kh.b, b, o));
    }
    function y() {
      (u !== void 0 && (u.geometry.dispose(), u.material.dispose(), (u = void 0)),
        c !== void 0 && (c.geometry.dispose(), c.material.dispose(), (c = void 0)));
    }
    return {
      getClearColor: function () {
        return l;
      },
      setClearColor: function (v, b = 1) {
        (l.set(v), (a = b), f(l, a));
      },
      getClearAlpha: function () {
        return a;
      },
      setClearAlpha: function (v) {
        ((a = v), f(l, a));
      },
      render: x,
      addToRenderList: g,
      dispose: y,
    };
  }
  function yb(i, t) {
    let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      n = {},
      s = d(null),
      r = s,
      o = !1;
    function l(M, A, k, U, C) {
      let F = !1,
        P = h(U, k, A);
      (r !== P && ((r = P), c(r.object)),
        (F = p(M, U, k, C)),
        F && m(M, U, k, C),
        C !== null && t.update(C, i.ELEMENT_ARRAY_BUFFER),
        (F || o) && ((o = !1), b(M, A, k, U), C !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(C).buffer)));
    }
    function a() {
      return i.createVertexArray();
    }
    function c(M) {
      return i.bindVertexArray(M);
    }
    function u(M) {
      return i.deleteVertexArray(M);
    }
    function h(M, A, k) {
      let U = k.wireframe === !0,
        C = n[M.id];
      C === void 0 && ((C = {}), (n[M.id] = C));
      let F = C[A.id];
      F === void 0 && ((F = {}), (C[A.id] = F));
      let P = F[U];
      return (P === void 0 && ((P = d(a())), (F[U] = P)), P);
    }
    function d(M) {
      let A = [],
        k = [],
        U = [];
      for (let C = 0; C < e; C++) ((A[C] = 0), (k[C] = 0), (U[C] = 0));
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: A,
        enabledAttributes: k,
        attributeDivisors: U,
        object: M,
        attributes: {},
        index: null,
      };
    }
    function p(M, A, k, U) {
      let C = r.attributes,
        F = A.attributes,
        P = 0,
        H = k.getAttributes();
      for (let L in H)
        if (H[L].location >= 0) {
          let O = C[L],
            q = F[L];
          if (
            (q === void 0 &&
              (L === "instanceMatrix" && M.instanceMatrix && (q = M.instanceMatrix),
              L === "instanceColor" && M.instanceColor && (q = M.instanceColor)),
            O === void 0 || O.attribute !== q || (q && O.data !== q.data))
          )
            return !0;
          P++;
        }
      return r.attributesNum !== P || r.index !== U;
    }
    function m(M, A, k, U) {
      let C = {},
        F = A.attributes,
        P = 0,
        H = k.getAttributes();
      for (let L in H)
        if (H[L].location >= 0) {
          let O = F[L];
          O === void 0 &&
            (L === "instanceMatrix" && M.instanceMatrix && (O = M.instanceMatrix),
            L === "instanceColor" && M.instanceColor && (O = M.instanceColor));
          let q = {};
          ((q.attribute = O), O && O.data && (q.data = O.data), (C[L] = q), P++);
        }
      ((r.attributes = C), (r.attributesNum = P), (r.index = U));
    }
    function x() {
      let M = r.newAttributes;
      for (let A = 0, k = M.length; A < k; A++) M[A] = 0;
    }
    function g(M) {
      f(M, 0);
    }
    function f(M, A) {
      let k = r.newAttributes,
        U = r.enabledAttributes,
        C = r.attributeDivisors;
      ((k[M] = 1), U[M] === 0 && (i.enableVertexAttribArray(M), (U[M] = 1)), C[M] !== A && (i.vertexAttribDivisor(M, A), (C[M] = A)));
    }
    function y() {
      let M = r.newAttributes,
        A = r.enabledAttributes;
      for (let k = 0, U = A.length; k < U; k++) A[k] !== M[k] && (i.disableVertexAttribArray(k), (A[k] = 0));
    }
    function v(M, A, k, U, C, F, P) {
      P === !0 ? i.vertexAttribIPointer(M, A, k, C, F) : i.vertexAttribPointer(M, A, k, U, C, F);
    }
    function b(M, A, k, U) {
      x();
      let C = U.attributes,
        F = k.getAttributes(),
        P = A.defaultAttributeValues;
      for (let H in F) {
        let L = F[H];
        if (L.location >= 0) {
          let z = C[H];
          if (
            (z === void 0 &&
              (H === "instanceMatrix" && M.instanceMatrix && (z = M.instanceMatrix),
              H === "instanceColor" && M.instanceColor && (z = M.instanceColor)),
            z !== void 0)
          ) {
            let O = z.normalized,
              q = z.itemSize,
              it = t.get(z);
            if (it === void 0) continue;
            let It = it.buffer,
              Ot = it.type,
              Ht = it.bytesPerElement,
              Q = Ot === i.INT || Ot === i.UNSIGNED_INT || z.gpuType === fh;
            if (z.isInterleavedBufferAttribute) {
              let st = z.data,
                Mt = st.stride,
                Kt = z.offset;
              if (st.isInstancedInterleavedBuffer) {
                for (let Bt = 0; Bt < L.locationSize; Bt++) f(L.location + Bt, st.meshPerAttribute);
                M.isInstancedMesh !== !0 && U._maxInstanceCount === void 0 && (U._maxInstanceCount = st.meshPerAttribute * st.count);
              } else for (let Bt = 0; Bt < L.locationSize; Bt++) g(L.location + Bt);
              i.bindBuffer(i.ARRAY_BUFFER, It);
              for (let Bt = 0; Bt < L.locationSize; Bt++)
                v(L.location + Bt, q / L.locationSize, Ot, O, Mt * Ht, (Kt + (q / L.locationSize) * Bt) * Ht, Q);
            } else {
              if (z.isInstancedBufferAttribute) {
                for (let st = 0; st < L.locationSize; st++) f(L.location + st, z.meshPerAttribute);
                M.isInstancedMesh !== !0 && U._maxInstanceCount === void 0 && (U._maxInstanceCount = z.meshPerAttribute * z.count);
              } else for (let st = 0; st < L.locationSize; st++) g(L.location + st);
              i.bindBuffer(i.ARRAY_BUFFER, It);
              for (let st = 0; st < L.locationSize; st++)
                v(L.location + st, q / L.locationSize, Ot, O, q * Ht, (q / L.locationSize) * st * Ht, Q);
            }
          } else if (P !== void 0) {
            let O = P[H];
            if (O !== void 0)
              switch (O.length) {
                case 2:
                  i.vertexAttrib2fv(L.location, O);
                  break;
                case 3:
                  i.vertexAttrib3fv(L.location, O);
                  break;
                case 4:
                  i.vertexAttrib4fv(L.location, O);
                  break;
                default:
                  i.vertexAttrib1fv(L.location, O);
              }
          }
        }
      }
      y();
    }
    function _() {
      I();
      for (let M in n) {
        let A = n[M];
        for (let k in A) {
          let U = A[k];
          for (let C in U) (u(U[C].object), delete U[C]);
          delete A[k];
        }
        delete n[M];
      }
    }
    function w(M) {
      if (n[M.id] === void 0) return;
      let A = n[M.id];
      for (let k in A) {
        let U = A[k];
        for (let C in U) (u(U[C].object), delete U[C]);
        delete A[k];
      }
      delete n[M.id];
    }
    function R(M) {
      for (let A in n) {
        let k = n[A];
        if (k[M.id] === void 0) continue;
        let U = k[M.id];
        for (let C in U) (u(U[C].object), delete U[C]);
        delete k[M.id];
      }
    }
    function I() {
      (T(), (o = !0), r !== s && ((r = s), c(r.object)));
    }
    function T() {
      ((s.geometry = null), (s.program = null), (s.wireframe = !1));
    }
    return {
      setup: l,
      reset: I,
      resetDefaultState: T,
      dispose: _,
      releaseStatesOfGeometry: w,
      releaseStatesOfProgram: R,
      initAttributes: x,
      enableAttribute: g,
      disableUnusedAttributes: y,
    };
  }
  function vb(i, t, e) {
    let n;
    function s(c) {
      n = c;
    }
    function r(c, u) {
      (i.drawArrays(n, c, u), e.update(u, n, 1));
    }
    function o(c, u, h) {
      h !== 0 && (i.drawArraysInstanced(n, c, u, h), e.update(u, n, h));
    }
    function l(c, u, h) {
      if (h === 0) return;
      t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, u, 0, h);
      let p = 0;
      for (let m = 0; m < h; m++) p += u[m];
      e.update(p, n, 1);
    }
    function a(c, u, h, d) {
      if (h === 0) return;
      let p = t.get("WEBGL_multi_draw");
      if (p === null) for (let m = 0; m < c.length; m++) o(c[m], u[m], d[m]);
      else {
        p.multiDrawArraysInstancedWEBGL(n, c, 0, u, 0, d, 0, h);
        let m = 0;
        for (let x = 0; x < h; x++) m += u[x] * d[x];
        e.update(m, n, 1);
      }
    }
    ((this.setMode = s), (this.render = r), (this.renderInstances = o), (this.renderMultiDraw = l), (this.renderMultiDrawInstances = a));
  }
  function bb(i, t, e, n) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (t.has("EXT_texture_filter_anisotropic") === !0) {
        let R = t.get("EXT_texture_filter_anisotropic");
        s = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function o(R) {
      return !(R !== bi && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
    }
    function l(R) {
      let I = R === us && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
      return !(R !== vi && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && R !== $i && !I);
    }
    function a(R) {
      if (R === "highp") {
        if (
          i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 &&
          i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0
        )
          return "highp";
        R = "mediump";
      }
      return R === "mediump" &&
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0
        ? "mediump"
        : "lowp";
    }
    let c = e.precision !== void 0 ? e.precision : "highp",
      u = a(c);
    u !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", u, "instead."), (c = u));
    let h = e.logarithmicDepthBuffer === !0,
      d = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"),
      p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
      m = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
      x = i.getParameter(i.MAX_TEXTURE_SIZE),
      g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
      f = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      y = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
      v = i.getParameter(i.MAX_VARYING_VECTORS),
      b = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
      _ = m > 0,
      w = i.getParameter(i.MAX_SAMPLES);
    return {
      isWebGL2: !0,
      getMaxAnisotropy: r,
      getMaxPrecision: a,
      textureFormatReadable: o,
      textureTypeReadable: l,
      precision: c,
      logarithmicDepthBuffer: h,
      reversedDepthBuffer: d,
      maxTextures: p,
      maxVertexTextures: m,
      maxTextureSize: x,
      maxCubemapSize: g,
      maxAttributes: f,
      maxVertexUniforms: y,
      maxVaryings: v,
      maxFragmentUniforms: b,
      vertexTextures: _,
      maxSamples: w,
    };
  }
  function _b(i) {
    let t = this,
      e = null,
      n = 0,
      s = !1,
      r = !1,
      o = new is(),
      l = new le(),
      a = { value: null, needsUpdate: !1 };
    ((this.uniform = a),
      (this.numPlanes = 0),
      (this.numIntersection = 0),
      (this.init = function (h, d) {
        let p = h.length !== 0 || d || n !== 0 || s;
        return ((s = d), (n = h.length), p);
      }),
      (this.beginShadows = function () {
        ((r = !0), u(null));
      }),
      (this.endShadows = function () {
        r = !1;
      }),
      (this.setGlobalState = function (h, d) {
        e = u(h, d, 0);
      }),
      (this.setState = function (h, d, p) {
        let m = h.clippingPlanes,
          x = h.clipIntersection,
          g = h.clipShadows,
          f = i.get(h);
        if (!s || m === null || m.length === 0 || (r && !g)) r ? u(null) : c();
        else {
          let y = r ? 0 : n,
            v = y * 4,
            b = f.clippingState || null;
          ((a.value = b), (b = u(m, d, v, p)));
          for (let _ = 0; _ !== v; ++_) b[_] = e[_];
          ((f.clippingState = b), (this.numIntersection = x ? this.numPlanes : 0), (this.numPlanes += y));
        }
      }));
    function c() {
      (a.value !== e && ((a.value = e), (a.needsUpdate = n > 0)), (t.numPlanes = n), (t.numIntersection = 0));
    }
    function u(h, d, p, m) {
      let x = h !== null ? h.length : 0,
        g = null;
      if (x !== 0) {
        if (((g = a.value), m !== !0 || g === null)) {
          let f = p + x * 4,
            y = d.matrixWorldInverse;
          (l.getNormalMatrix(y), (g === null || g.length < f) && (g = new Float32Array(f)));
          for (let v = 0, b = p; v !== x; ++v, b += 4) (o.copy(h[v]).applyMatrix4(y, l), o.normal.toArray(g, b), (g[b + 3] = o.constant));
        }
        ((a.value = g), (a.needsUpdate = !0));
      }
      return ((t.numPlanes = x), (t.numIntersection = 0), g);
    }
  }
  function Mb(i) {
    let t = new WeakMap();
    function e(o, l) {
      return (l === hh ? (o.mapping = no) : l === uh && (o.mapping = io), o);
    }
    function n(o) {
      if (o && o.isTexture) {
        let l = o.mapping;
        if (l === hh || l === uh)
          if (t.has(o)) {
            let a = t.get(o).texture;
            return e(a, o.mapping);
          } else {
            let a = o.image;
            if (a && a.height > 0) {
              let c = new zc(a.height);
              return (c.fromEquirectangularTexture(i, o), t.set(o, c), o.addEventListener("dispose", s), e(c.texture, o.mapping));
            } else return null;
          }
      }
      return o;
    }
    function s(o) {
      let l = o.target;
      l.removeEventListener("dispose", s);
      let a = t.get(l);
      a !== void 0 && (t.delete(l), a.dispose());
    }
    function r() {
      t = new WeakMap();
    }
    return { get: n, dispose: r };
  }
  var sa = 4,
    Vm = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
    co = 20,
    hf = new Ws(),
    Om = new bt(),
    uf = null,
    df = 0,
    ff = 0,
    pf = !1,
    lo = (1 + Math.sqrt(5)) / 2,
    ia = 1 / lo,
    Xm = [
      new D(-lo, ia, 0),
      new D(lo, ia, 0),
      new D(-ia, 0, lo),
      new D(ia, 0, lo),
      new D(0, lo, -ia),
      new D(0, lo, ia),
      new D(-1, 1, -1),
      new D(1, 1, -1),
      new D(-1, 1, 1),
      new D(1, 1, 1),
    ],
    wb = new D(),
    Tr = class {
      constructor(t) {
        ((this._renderer = t),
          (this._pingPongRenderTarget = null),
          (this._lodMax = 0),
          (this._cubeSize = 0),
          (this._lodPlanes = []),
          (this._sizeLods = []),
          (this._sigmas = []),
          (this._blurMaterial = null),
          (this._cubemapMaterial = null),
          (this._equirectMaterial = null),
          this._compileMaterial(this._blurMaterial));
      }
      fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
        let { size: o = 256, position: l = wb } = r;
        ((uf = this._renderer.getRenderTarget()),
          (df = this._renderer.getActiveCubeFace()),
          (ff = this._renderer.getActiveMipmapLevel()),
          (pf = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1),
          this._setSize(o));
        let a = this._allocateTargets();
        return (
          (a.depthBuffer = !0),
          this._sceneToCubeUV(t, n, s, a, l),
          e > 0 && this._blur(a, 0, 0, e),
          this._applyPMREM(a),
          this._cleanup(a),
          a
        );
      }
      fromEquirectangular(t, e = null) {
        return this._fromTexture(t, e);
      }
      fromCubemap(t, e = null) {
        return this._fromTexture(t, e);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null && ((this._cubemapMaterial = jm()), this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null && ((this._equirectMaterial = Gm()), this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        (this._dispose(),
          this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
          this._equirectMaterial !== null && this._equirectMaterial.dispose());
      }
      _setSize(t) {
        ((this._lodMax = Math.floor(Math.log2(t))), (this._cubeSize = Math.pow(2, this._lodMax)));
      }
      _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
          this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
        for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
      }
      _cleanup(t) {
        (this._renderer.setRenderTarget(uf, df, ff),
          (this._renderer.xr.enabled = pf),
          (t.scissorTest = !1),
          Wh(t, 0, 0, t.width, t.height));
      }
      _fromTexture(t, e) {
        (t.mapping === no || t.mapping === io
          ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width)
          : this._setSize(t.image.width / 4),
          (uf = this._renderer.getRenderTarget()),
          (df = this._renderer.getActiveCubeFace()),
          (ff = this._renderer.getActiveMipmapLevel()),
          (pf = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1));
        let n = e || this._allocateTargets();
        return (this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n);
      }
      _allocateTargets() {
        let t = 3 * Math.max(this._cubeSize, 112),
          e = 4 * this._cubeSize,
          n = { magFilter: Sn, minFilter: Sn, generateMipmaps: !1, type: us, format: bi, colorSpace: Rn, depthBuffer: !1 },
          s = Jm(t, e, n);
        if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
          (this._pingPongRenderTarget !== null && this._dispose(), (this._pingPongRenderTarget = Jm(t, e, n)));
          let { _lodMax: r } = this;
          (({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Tb(r)), (this._blurMaterial = Eb(r, t, e)));
        }
        return s;
      }
      _compileMaterial(t) {
        let e = new yt(this._lodPlanes[0], t);
        this._renderer.compile(e, hf);
      }
      _sceneToCubeUV(t, e, n, s, r) {
        let a = new dn(90, 1, e, n),
          c = [1, -1, 1, 1, 1, 1],
          u = [1, 1, 1, -1, -1, -1],
          h = this._renderer,
          d = h.autoClear,
          p = h.toneMapping;
        (h.getClearColor(Om),
          (h.toneMapping = qi),
          (h.autoClear = !1),
          h.state.buffers.depth.getReversed() && (h.setRenderTarget(s), h.clearDepth(), h.setRenderTarget(null)));
        let x = new ve({ name: "PMREM.Background", side: Mn, depthWrite: !1, depthTest: !1 }),
          g = new yt(new xn(), x),
          f = !1,
          y = t.background;
        y ? y.isColor && (x.color.copy(y), (t.background = null), (f = !0)) : (x.color.copy(Om), (f = !0));
        for (let v = 0; v < 6; v++) {
          let b = v % 3;
          b === 0
            ? (a.up.set(0, c[v], 0), a.position.set(r.x, r.y, r.z), a.lookAt(r.x + u[v], r.y, r.z))
            : b === 1
              ? (a.up.set(0, 0, c[v]), a.position.set(r.x, r.y, r.z), a.lookAt(r.x, r.y + u[v], r.z))
              : (a.up.set(0, c[v], 0), a.position.set(r.x, r.y, r.z), a.lookAt(r.x, r.y, r.z + u[v]));
          let _ = this._cubeSize;
          (Wh(s, b * _, v > 2 ? _ : 0, _, _), h.setRenderTarget(s), f && h.render(g, a), h.render(t, a));
        }
        (g.geometry.dispose(), g.material.dispose(), (h.toneMapping = p), (h.autoClear = d), (t.background = y));
      }
      _textureToCubeUV(t, e) {
        let n = this._renderer,
          s = t.mapping === no || t.mapping === io;
        s
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = jm()),
            (this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1))
          : this._equirectMaterial === null && (this._equirectMaterial = Gm());
        let r = s ? this._cubemapMaterial : this._equirectMaterial,
          o = new yt(this._lodPlanes[0], r),
          l = r.uniforms;
        l.envMap.value = t;
        let a = this._cubeSize;
        (Wh(e, 0, 0, 3 * a, 2 * a), n.setRenderTarget(e), n.render(o, hf));
      }
      _applyPMREM(t) {
        let e = this._renderer,
          n = e.autoClear;
        e.autoClear = !1;
        let s = this._lodPlanes.length;
        for (let r = 1; r < s; r++) {
          let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]),
            l = Xm[(s - r - 1) % Xm.length];
          this._blur(t, r - 1, r, o, l);
        }
        e.autoClear = n;
      }
      _blur(t, e, n, s, r) {
        let o = this._pingPongRenderTarget;
        (this._halfBlur(t, o, e, n, s, "latitudinal", r), this._halfBlur(o, t, n, n, s, "longitudinal", r));
      }
      _halfBlur(t, e, n, s, r, o, l) {
        let a = this._renderer,
          c = this._blurMaterial;
        o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
        let u = 3,
          h = new yt(this._lodPlanes[s], c),
          d = c.uniforms,
          p = this._sizeLods[n] - 1,
          m = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * co - 1),
          x = r / m,
          g = isFinite(r) ? 1 + Math.floor(u * x) : co;
        g > co &&
          console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${co}`);
        let f = [],
          y = 0;
        for (let R = 0; R < co; ++R) {
          let I = R / x,
            T = Math.exp((-I * I) / 2);
          (f.push(T), R === 0 ? (y += T) : R < g && (y += 2 * T));
        }
        for (let R = 0; R < f.length; R++) f[R] = f[R] / y;
        ((d.envMap.value = t.texture),
          (d.samples.value = g),
          (d.weights.value = f),
          (d.latitudinal.value = o === "latitudinal"),
          l && (d.poleAxis.value = l));
        let { _lodMax: v } = this;
        ((d.dTheta.value = m), (d.mipInt.value = v - n));
        let b = this._sizeLods[s],
          _ = 3 * b * (s > v - sa ? s - v + sa : 0),
          w = 4 * (this._cubeSize - b);
        (Wh(e, _, w, 3 * b, 2 * b), a.setRenderTarget(e), a.render(h, hf));
      }
    };
  function Tb(i) {
    let t = [],
      e = [],
      n = [],
      s = i,
      r = i - sa + 1 + Vm.length;
    for (let o = 0; o < r; o++) {
      let l = Math.pow(2, s);
      e.push(l);
      let a = 1 / l;
      (o > i - sa ? (a = Vm[o - i + sa - 1]) : o === 0 && (a = 0), n.push(a));
      let c = 1 / (l - 2),
        u = -c,
        h = 1 + c,
        d = [u, u, h, u, h, h, u, u, h, h, u, h],
        p = 6,
        m = 6,
        x = 3,
        g = 2,
        f = 1,
        y = new Float32Array(x * m * p),
        v = new Float32Array(g * m * p),
        b = new Float32Array(f * m * p);
      for (let w = 0; w < p; w++) {
        let R = ((w % 3) * 2) / 3 - 1,
          I = w > 2 ? 0 : -1,
          T = [R, I, 0, R + 2 / 3, I, 0, R + 2 / 3, I + 1, 0, R, I, 0, R + 2 / 3, I + 1, 0, R, I + 1, 0];
        (y.set(T, x * m * w), v.set(d, g * m * w));
        let M = [w, w, w, w, w, w];
        b.set(M, f * m * w);
      }
      let _ = new pe();
      (_.setAttribute("position", new se(y, x)),
        _.setAttribute("uv", new se(v, g)),
        _.setAttribute("faceIndex", new se(b, f)),
        t.push(_),
        s > sa && s--);
    }
    return { lodPlanes: t, sizeLods: e, sigmas: n };
  }
  function Jm(i, t, e) {
    let n = new jn(i, t, e);
    return ((n.texture.mapping = yl), (n.texture.name = "PMREM.cubeUv"), (n.scissorTest = !0), n);
  }
  function Wh(i, t, e, n, s) {
    (i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s));
  }
  function Eb(i, t, e) {
    let n = new Float32Array(co),
      s = new D(0, 1, 0);
    return new sn({
      name: "SphericalGaussianBlur",
      defines: { n: co, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${i}.0` },
      uniforms: {
        envMap: { value: null },
        samples: { value: 1 },
        weights: { value: n },
        latitudinal: { value: !1 },
        dTheta: { value: 0 },
        mipInt: { value: 0 },
        poleAxis: { value: s },
      },
      vertexShader: Tf(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
      blending: Zs,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Gm() {
    return new sn({
      name: "EquirectangularToCubeUV",
      uniforms: { envMap: { value: null } },
      vertexShader: Tf(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: Zs,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function jm() {
    return new sn({
      name: "CubemapToCubeUV",
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: Tf(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: Zs,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Tf() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function Sb(i) {
    let t = new WeakMap(),
      e = null;
    function n(l) {
      if (l && l.isTexture) {
        let a = l.mapping,
          c = a === hh || a === uh,
          u = a === no || a === io;
        if (c || u) {
          let h = t.get(l),
            d = h !== void 0 ? h.texture.pmremVersion : 0;
          if (l.isRenderTargetTexture && l.pmremVersion !== d)
            return (
              e === null && (e = new Tr(i)),
              (h = c ? e.fromEquirectangular(l, h) : e.fromCubemap(l, h)),
              (h.texture.pmremVersion = l.pmremVersion),
              t.set(l, h),
              h.texture
            );
          if (h !== void 0) return h.texture;
          {
            let p = l.image;
            return (c && p && p.height > 0) || (u && p && s(p))
              ? (e === null && (e = new Tr(i)),
                (h = c ? e.fromEquirectangular(l) : e.fromCubemap(l)),
                (h.texture.pmremVersion = l.pmremVersion),
                t.set(l, h),
                l.addEventListener("dispose", r),
                h.texture)
              : null;
          }
        }
      }
      return l;
    }
    function s(l) {
      let a = 0,
        c = 6;
      for (let u = 0; u < c; u++) l[u] !== void 0 && a++;
      return a === c;
    }
    function r(l) {
      let a = l.target;
      a.removeEventListener("dispose", r);
      let c = t.get(a);
      c !== void 0 && (t.delete(a), c.dispose());
    }
    function o() {
      ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
    }
    return { get: n, dispose: o };
  }
  function Rb(i) {
    let t = {};
    function e(n) {
      if (t[n] !== void 0) return t[n];
      let s;
      switch (n) {
        case "WEBGL_depth_texture":
          s =
            i.getExtension("WEBGL_depth_texture") ||
            i.getExtension("MOZ_WEBGL_depth_texture") ||
            i.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          s =
            i.getExtension("EXT_texture_filter_anisotropic") ||
            i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          s =
            i.getExtension("WEBGL_compressed_texture_s3tc") ||
            i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          s = i.getExtension(n);
      }
      return ((t[n] = s), s);
    }
    return {
      has: function (n) {
        return e(n) !== null;
      },
      init: function () {
        (e("EXT_color_buffer_float"),
          e("WEBGL_clip_cull_distance"),
          e("OES_texture_float_linear"),
          e("EXT_color_buffer_half_float"),
          e("WEBGL_multisampled_render_to_texture"),
          e("WEBGL_render_shared_exponent"));
      },
      get: function (n) {
        let s = e(n);
        return (s === null && Oo("THREE.WebGLRenderer: " + n + " extension not supported."), s);
      },
    };
  }
  function Ab(i, t, e, n) {
    let s = {},
      r = new WeakMap();
    function o(h) {
      let d = h.target;
      d.index !== null && t.remove(d.index);
      for (let m in d.attributes) t.remove(d.attributes[m]);
      (d.removeEventListener("dispose", o), delete s[d.id]);
      let p = r.get(d);
      (p && (t.remove(p), r.delete(d)),
        n.releaseStatesOfGeometry(d),
        d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount,
        e.memory.geometries--);
    }
    function l(h, d) {
      return (s[d.id] === !0 || (d.addEventListener("dispose", o), (s[d.id] = !0), e.memory.geometries++), d);
    }
    function a(h) {
      let d = h.attributes;
      for (let p in d) t.update(d[p], i.ARRAY_BUFFER);
    }
    function c(h) {
      let d = [],
        p = h.index,
        m = h.attributes.position,
        x = 0;
      if (p !== null) {
        let y = p.array;
        x = p.version;
        for (let v = 0, b = y.length; v < b; v += 3) {
          let _ = y[v + 0],
            w = y[v + 1],
            R = y[v + 2];
          d.push(_, w, w, R, R, _);
        }
      } else if (m !== void 0) {
        let y = m.array;
        x = m.version;
        for (let v = 0, b = y.length / 3 - 1; v < b; v += 3) {
          let _ = v + 0,
            w = v + 1,
            R = v + 2;
          d.push(_, w, w, R, R, _);
        }
      } else return;
      let g = new (sf(d) ? Ya : Qa)(d, 1);
      g.version = x;
      let f = r.get(h);
      (f && t.remove(f), r.set(h, g));
    }
    function u(h) {
      let d = r.get(h);
      if (d) {
        let p = h.index;
        p !== null && d.version < p.version && c(h);
      } else c(h);
      return r.get(h);
    }
    return { get: l, update: a, getWireframeAttribute: u };
  }
  function Ib(i, t, e) {
    let n;
    function s(d) {
      n = d;
    }
    let r, o;
    function l(d) {
      ((r = d.type), (o = d.bytesPerElement));
    }
    function a(d, p) {
      (i.drawElements(n, p, r, d * o), e.update(p, n, 1));
    }
    function c(d, p, m) {
      m !== 0 && (i.drawElementsInstanced(n, p, r, d * o, m), e.update(p, n, m));
    }
    function u(d, p, m) {
      if (m === 0) return;
      t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, d, 0, m);
      let g = 0;
      for (let f = 0; f < m; f++) g += p[f];
      e.update(g, n, 1);
    }
    function h(d, p, m, x) {
      if (m === 0) return;
      let g = t.get("WEBGL_multi_draw");
      if (g === null) for (let f = 0; f < d.length; f++) c(d[f] / o, p[f], x[f]);
      else {
        g.multiDrawElementsInstancedWEBGL(n, p, 0, r, d, 0, x, 0, m);
        let f = 0;
        for (let y = 0; y < m; y++) f += p[y] * x[y];
        e.update(f, n, 1);
      }
    }
    ((this.setMode = s),
      (this.setIndex = l),
      (this.render = a),
      (this.renderInstances = c),
      (this.renderMultiDraw = u),
      (this.renderMultiDrawInstances = h));
  }
  function Ub(i) {
    let t = { geometries: 0, textures: 0 },
      e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function n(r, o, l) {
      switch ((e.calls++, o)) {
        case i.TRIANGLES:
          e.triangles += l * (r / 3);
          break;
        case i.LINES:
          e.lines += l * (r / 2);
          break;
        case i.LINE_STRIP:
          e.lines += l * (r - 1);
          break;
        case i.LINE_LOOP:
          e.lines += l * r;
          break;
        case i.POINTS:
          e.points += l * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", o);
          break;
      }
    }
    function s() {
      ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
    }
    return { memory: t, render: e, programs: null, autoReset: !0, reset: s, update: n };
  }
  function Pb(i, t, e) {
    let n = new WeakMap(),
      s = new Se();
    function r(o, l, a) {
      let c = o.morphTargetInfluences,
        u = l.morphAttributes.position || l.morphAttributes.normal || l.morphAttributes.color,
        h = u !== void 0 ? u.length : 0,
        d = n.get(l);
      if (d === void 0 || d.count !== h) {
        let T = function () {
          (R.dispose(), n.delete(l), l.removeEventListener("dispose", T));
        };
        d !== void 0 && d.texture.dispose();
        let p = l.morphAttributes.position !== void 0,
          m = l.morphAttributes.normal !== void 0,
          x = l.morphAttributes.color !== void 0,
          g = l.morphAttributes.position || [],
          f = l.morphAttributes.normal || [],
          y = l.morphAttributes.color || [],
          v = 0;
        (p === !0 && (v = 1), m === !0 && (v = 2), x === !0 && (v = 3));
        let b = l.attributes.position.count * v,
          _ = 1;
        b > t.maxTextureSize && ((_ = Math.ceil(b / t.maxTextureSize)), (b = t.maxTextureSize));
        let w = new Float32Array(b * _ * 4 * h),
          R = new qa(w, b, _, h);
        ((R.type = $i), (R.needsUpdate = !0));
        let I = v * 4;
        for (let M = 0; M < h; M++) {
          let A = g[M],
            k = f[M],
            U = y[M],
            C = b * _ * 4 * M;
          for (let F = 0; F < A.count; F++) {
            let P = F * I;
            (p === !0 &&
              (s.fromBufferAttribute(A, F), (w[C + P + 0] = s.x), (w[C + P + 1] = s.y), (w[C + P + 2] = s.z), (w[C + P + 3] = 0)),
              m === !0 &&
                (s.fromBufferAttribute(k, F), (w[C + P + 4] = s.x), (w[C + P + 5] = s.y), (w[C + P + 6] = s.z), (w[C + P + 7] = 0)),
              x === !0 &&
                (s.fromBufferAttribute(U, F),
                (w[C + P + 8] = s.x),
                (w[C + P + 9] = s.y),
                (w[C + P + 10] = s.z),
                (w[C + P + 11] = U.itemSize === 4 ? s.w : 1)));
          }
        }
        ((d = { count: h, texture: R, size: new Tt(b, _) }), n.set(l, d), l.addEventListener("dispose", T));
      }
      if (o.isInstancedMesh === !0 && o.morphTexture !== null) a.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
      else {
        let p = 0;
        for (let x = 0; x < c.length; x++) p += c[x];
        let m = l.morphTargetsRelative ? 1 : 1 - p;
        (a.getUniforms().setValue(i, "morphTargetBaseInfluence", m), a.getUniforms().setValue(i, "morphTargetInfluences", c));
      }
      (a.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), a.getUniforms().setValue(i, "morphTargetsTextureSize", d.size));
    }
    return { update: r };
  }
  function Cb(i, t, e, n) {
    let s = new WeakMap();
    function r(a) {
      let c = n.render.frame,
        u = a.geometry,
        h = t.get(a, u);
      if (
        (s.get(h) !== c && (t.update(h), s.set(h, c)),
        a.isInstancedMesh &&
          (a.hasEventListener("dispose", l) === !1 && a.addEventListener("dispose", l),
          s.get(a) !== c &&
            (e.update(a.instanceMatrix, i.ARRAY_BUFFER),
            a.instanceColor !== null && e.update(a.instanceColor, i.ARRAY_BUFFER),
            s.set(a, c))),
        a.isSkinnedMesh)
      ) {
        let d = a.skeleton;
        s.get(d) !== c && (d.update(), s.set(d, c));
      }
      return h;
    }
    function o() {
      s = new WeakMap();
    }
    function l(a) {
      let c = a.target;
      (c.removeEventListener("dispose", l), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor));
    }
    return { update: r, dispose: o };
  }
  var dg = new An(),
    Km = new Yr(1, 1),
    fg = new qa(),
    pg = new $c(),
    mg = new el(),
    Wm = [],
    qm = [],
    Zm = new Float32Array(16),
    Qm = new Float32Array(9),
    Ym = new Float32Array(4);
  function oa(i, t, e) {
    let n = i[0];
    if (n <= 0 || n > 0) return i;
    let s = t * e,
      r = Wm[s];
    if ((r === void 0 && ((r = new Float32Array(s)), (Wm[s] = r)), t !== 0)) {
      n.toArray(r, 0);
      for (let o = 1, l = 0; o !== t; ++o) ((l += e), i[o].toArray(r, l));
    }
    return r;
  }
  function In(i, t) {
    if (i.length !== t.length) return !1;
    for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
    return !0;
  }
  function Un(i, t) {
    for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
  }
  function Qh(i, t) {
    let e = qm[t];
    e === void 0 && ((e = new Int32Array(t)), (qm[t] = e));
    for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
    return e;
  }
  function Lb(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
  }
  function $b(i, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (In(e, t)) return;
      (i.uniform2fv(this.addr, t), Un(e, t));
    }
  }
  function Db(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
    else if (t.r !== void 0)
      (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), (e[0] = t.r), (e[1] = t.g), (e[2] = t.b));
    else {
      if (In(e, t)) return;
      (i.uniform3fv(this.addr, t), Un(e, t));
    }
  }
  function zb(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
    else {
      if (In(e, t)) return;
      (i.uniform4fv(this.addr, t), Un(e, t));
    }
  }
  function kb(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (In(e, t)) return;
      (i.uniformMatrix2fv(this.addr, !1, t), Un(e, t));
    } else {
      if (In(e, n)) return;
      (Ym.set(n), i.uniformMatrix2fv(this.addr, !1, Ym), Un(e, n));
    }
  }
  function Fb(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (In(e, t)) return;
      (i.uniformMatrix3fv(this.addr, !1, t), Un(e, t));
    } else {
      if (In(e, n)) return;
      (Qm.set(n), i.uniformMatrix3fv(this.addr, !1, Qm), Un(e, n));
    }
  }
  function Nb(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (In(e, t)) return;
      (i.uniformMatrix4fv(this.addr, !1, t), Un(e, t));
    } else {
      if (In(e, n)) return;
      (Zm.set(n), i.uniformMatrix4fv(this.addr, !1, Zm), Un(e, n));
    }
  }
  function Hb(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
  }
  function Bb(i, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (In(e, t)) return;
      (i.uniform2iv(this.addr, t), Un(e, t));
    }
  }
  function Vb(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
    else {
      if (In(e, t)) return;
      (i.uniform3iv(this.addr, t), Un(e, t));
    }
  }
  function Ob(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
    else {
      if (In(e, t)) return;
      (i.uniform4iv(this.addr, t), Un(e, t));
    }
  }
  function Xb(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
  }
  function Jb(i, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (In(e, t)) return;
      (i.uniform2uiv(this.addr, t), Un(e, t));
    }
  }
  function Gb(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
    else {
      if (In(e, t)) return;
      (i.uniform3uiv(this.addr, t), Un(e, t));
    }
  }
  function jb(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
    else {
      if (In(e, t)) return;
      (i.uniform4uiv(this.addr, t), Un(e, t));
    }
  }
  function Kb(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
    let r;
    (this.type === i.SAMPLER_2D_SHADOW ? ((Km.compareFunction = Yd), (r = Km)) : (r = dg), e.setTexture2D(t || r, s));
  }
  function Wb(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture3D(t || pg, s));
  }
  function qb(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTextureCube(t || mg, s));
  }
  function Zb(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture2DArray(t || fg, s));
  }
  function Qb(i) {
    switch (i) {
      case 5126:
        return Lb;
      case 35664:
        return $b;
      case 35665:
        return Db;
      case 35666:
        return zb;
      case 35674:
        return kb;
      case 35675:
        return Fb;
      case 35676:
        return Nb;
      case 5124:
      case 35670:
        return Hb;
      case 35667:
      case 35671:
        return Bb;
      case 35668:
      case 35672:
        return Vb;
      case 35669:
      case 35673:
        return Ob;
      case 5125:
        return Xb;
      case 36294:
        return Jb;
      case 36295:
        return Gb;
      case 36296:
        return jb;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return Kb;
      case 35679:
      case 36299:
      case 36307:
        return Wb;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return qb;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return Zb;
    }
  }
  function Yb(i, t) {
    i.uniform1fv(this.addr, t);
  }
  function t_(i, t) {
    let e = oa(t, this.size, 2);
    i.uniform2fv(this.addr, e);
  }
  function e_(i, t) {
    let e = oa(t, this.size, 3);
    i.uniform3fv(this.addr, e);
  }
  function n_(i, t) {
    let e = oa(t, this.size, 4);
    i.uniform4fv(this.addr, e);
  }
  function i_(i, t) {
    let e = oa(t, this.size, 4);
    i.uniformMatrix2fv(this.addr, !1, e);
  }
  function s_(i, t) {
    let e = oa(t, this.size, 9);
    i.uniformMatrix3fv(this.addr, !1, e);
  }
  function r_(i, t) {
    let e = oa(t, this.size, 16);
    i.uniformMatrix4fv(this.addr, !1, e);
  }
  function o_(i, t) {
    i.uniform1iv(this.addr, t);
  }
  function a_(i, t) {
    i.uniform2iv(this.addr, t);
  }
  function l_(i, t) {
    i.uniform3iv(this.addr, t);
  }
  function c_(i, t) {
    i.uniform4iv(this.addr, t);
  }
  function h_(i, t) {
    i.uniform1uiv(this.addr, t);
  }
  function u_(i, t) {
    i.uniform2uiv(this.addr, t);
  }
  function d_(i, t) {
    i.uniform3uiv(this.addr, t);
  }
  function f_(i, t) {
    i.uniform4uiv(this.addr, t);
  }
  function p_(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qh(e, s);
    In(n, r) || (i.uniform1iv(this.addr, r), Un(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || dg, r[o]);
  }
  function m_(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qh(e, s);
    In(n, r) || (i.uniform1iv(this.addr, r), Un(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture3D(t[o] || pg, r[o]);
  }
  function g_(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qh(e, s);
    In(n, r) || (i.uniform1iv(this.addr, r), Un(n, r));
    for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || mg, r[o]);
  }
  function x_(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qh(e, s);
    In(n, r) || (i.uniform1iv(this.addr, r), Un(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture2DArray(t[o] || fg, r[o]);
  }
  function y_(i) {
    switch (i) {
      case 5126:
        return Yb;
      case 35664:
        return t_;
      case 35665:
        return e_;
      case 35666:
        return n_;
      case 35674:
        return i_;
      case 35675:
        return s_;
      case 35676:
        return r_;
      case 5124:
      case 35670:
        return o_;
      case 35667:
      case 35671:
        return a_;
      case 35668:
      case 35672:
        return l_;
      case 35669:
      case 35673:
        return c_;
      case 5125:
        return h_;
      case 36294:
        return u_;
      case 36295:
        return d_;
      case 36296:
        return f_;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return p_;
      case 35679:
      case 36299:
      case 36307:
        return m_;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return g_;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return x_;
    }
  }
  var gf = class {
      constructor(t, e, n) {
        ((this.id = t), (this.addr = n), (this.cache = []), (this.type = e.type), (this.setValue = Qb(e.type)));
      }
    },
    xf = class {
      constructor(t, e, n) {
        ((this.id = t), (this.addr = n), (this.cache = []), (this.type = e.type), (this.size = e.size), (this.setValue = y_(e.type)));
      }
    },
    yf = class {
      constructor(t) {
        ((this.id = t), (this.seq = []), (this.map = {}));
      }
      setValue(t, e, n) {
        let s = this.seq;
        for (let r = 0, o = s.length; r !== o; ++r) {
          let l = s[r];
          l.setValue(t, e[l.id], n);
        }
      }
    },
    mf = /(\w+)(\])?(\[|\.)?/g;
  function tg(i, t) {
    (i.seq.push(t), (i.map[t.id] = t));
  }
  function v_(i, t, e) {
    let n = i.name,
      s = n.length;
    for (mf.lastIndex = 0; ;) {
      let r = mf.exec(n),
        o = mf.lastIndex,
        l = r[1],
        a = r[2] === "]",
        c = r[3];
      if ((a && (l = l | 0), c === void 0 || (c === "[" && o + 2 === s))) {
        tg(e, c === void 0 ? new gf(l, i, t) : new xf(l, i, t));
        break;
      } else {
        let h = e.map[l];
        (h === void 0 && ((h = new yf(l)), tg(e, h)), (e = h));
      }
    }
  }
  var ra = class {
    constructor(t, e) {
      ((this.seq = []), (this.map = {}));
      let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
      for (let s = 0; s < n; ++s) {
        let r = t.getActiveUniform(e, s),
          o = t.getUniformLocation(e, r.name);
        v_(r, o, this);
      }
    }
    setValue(t, e, n, s) {
      let r = this.map[e];
      r !== void 0 && r.setValue(t, n, s);
    }
    setOptional(t, e, n) {
      let s = e[n];
      s !== void 0 && this.setValue(t, n, s);
    }
    static upload(t, e, n, s) {
      for (let r = 0, o = e.length; r !== o; ++r) {
        let l = e[r],
          a = n[l.id];
        a.needsUpdate !== !1 && l.setValue(t, a.value, s);
      }
    }
    static seqWithValue(t, e) {
      let n = [];
      for (let s = 0, r = t.length; s !== r; ++s) {
        let o = t[s];
        o.id in e && n.push(o);
      }
      return n;
    }
  };
  function eg(i, t, e) {
    let n = i.createShader(t);
    return (i.shaderSource(n, e), i.compileShader(n), n);
  }
  var b_ = 37297,
    __ = 0;
  function M_(i, t) {
    let e = i.split(`
`),
      n = [],
      s = Math.max(t - 6, 0),
      r = Math.min(t + 6, e.length);
    for (let o = s; o < r; o++) {
      let l = o + 1;
      n.push(`${l === t ? ">" : " "} ${l}: ${e[o]}`);
    }
    return n.join(`
`);
  }
  var ng = new le();
  function w_(i) {
    ye._getMatrix(ng, ye.workingColorSpace, i);
    let t = `mat3( ${ng.elements.map((e) => e.toFixed(4))} )`;
    switch (ye.getTransfer(i)) {
      case Ka:
        return [t, "LinearTransferOETF"];
      case De:
        return [t, "sRGBTransferOETF"];
      default:
        return (console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"]);
    }
  }
  function ig(i, t, e) {
    let n = i.getShaderParameter(t, i.COMPILE_STATUS),
      r = (i.getShaderInfoLog(t) || "").trim();
    if (n && r === "") return "";
    let o = /ERROR: 0:(\d+)/.exec(r);
    if (o) {
      let l = parseInt(o[1]);
      return (
        e.toUpperCase() +
        `

` +
        r +
        `

` +
        M_(i.getShaderSource(t), l)
      );
    } else return r;
  }
  function T_(i, t) {
    let e = w_(t);
    return [`vec4 ${i}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
  }
  function E_(i, t) {
    let e;
    switch (t) {
      case xm:
        e = "Linear";
        break;
      case ym:
        e = "Reinhard";
        break;
      case vm:
        e = "Cineon";
        break;
      case bm:
        e = "ACESFilmic";
        break;
      case Mm:
        e = "AgX";
        break;
      case wm:
        e = "Neutral";
        break;
      case _m:
        e = "Custom";
        break;
      default:
        (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), (e = "Linear"));
    }
    return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
  }
  var qh = new D();
  function S_() {
    ye.getLuminanceCoefficients(qh);
    let i = qh.x.toFixed(4),
      t = qh.y.toFixed(4),
      e = qh.z.toFixed(4);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"]
      .join(`
`);
  }
  function R_(i) {
    return [
      i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
      i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
    ].filter(Tl).join(`
`);
  }
  function A_(i) {
    let t = [];
    for (let e in i) {
      let n = i[e];
      n !== !1 && t.push("#define " + e + " " + n);
    }
    return t.join(`
`);
  }
  function I_(i, t) {
    let e = {},
      n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < n; s++) {
      let r = i.getActiveAttrib(t, s),
        o = r.name,
        l = 1;
      (r.type === i.FLOAT_MAT2 && (l = 2),
        r.type === i.FLOAT_MAT3 && (l = 3),
        r.type === i.FLOAT_MAT4 && (l = 4),
        (e[o] = { type: r.type, location: i.getAttribLocation(t, o), locationSize: l }));
    }
    return e;
  }
  function Tl(i) {
    return i !== "";
  }
  function sg(i, t) {
    let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
    return i
      .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
      .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
      .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
      .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
      .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
      .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
      .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
      .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
      .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
      .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
      .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
  }
  function rg(i, t) {
    return i
      .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
      .replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
  }
  var U_ = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function vf(i) {
    return i.replace(U_, C_);
  }
  var P_ = new Map();
  function C_(i, t) {
    let e = ce[t];
    if (e === void 0) {
      let n = P_.get(t);
      if (n !== void 0) ((e = ce[n]), console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n));
      else throw new Error("Can not resolve #include <" + t + ">");
    }
    return vf(e);
  }
  var L_ =
    /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function og(i) {
    return i.replace(L_, $_);
  }
  function $_(i, t, e, n) {
    let s = "";
    for (let r = parseInt(t); r < parseInt(e); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function ag(i) {
    let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
    return (
      i.precision === "highp"
        ? (t += `
#define HIGH_PRECISION`)
        : i.precision === "mediump"
          ? (t += `
#define MEDIUM_PRECISION`)
          : i.precision === "lowp" &&
            (t += `
#define LOW_PRECISION`),
      t
    );
  }
  function D_(i) {
    let t = "SHADOWMAP_TYPE_BASIC";
    return (
      i.shadowMapType === Nd
        ? (t = "SHADOWMAP_TYPE_PCF")
        : i.shadowMapType === nh
          ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
          : i.shadowMapType === hs && (t = "SHADOWMAP_TYPE_VSM"),
      t
    );
  }
  function z_(i) {
    let t = "ENVMAP_TYPE_CUBE";
    if (i.envMap)
      switch (i.envMapMode) {
        case no:
        case io:
          t = "ENVMAP_TYPE_CUBE";
          break;
        case yl:
          t = "ENVMAP_TYPE_CUBE_UV";
          break;
      }
    return t;
  }
  function k_(i) {
    let t = "ENVMAP_MODE_REFLECTION";
    return (i.envMap && i.envMapMode === io && (t = "ENVMAP_MODE_REFRACTION"), t);
  }
  function F_(i) {
    let t = "ENVMAP_BLENDING_NONE";
    if (i.envMap)
      switch (i.combine) {
        case Vd:
          t = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case mm:
          t = "ENVMAP_BLENDING_MIX";
          break;
        case gm:
          t = "ENVMAP_BLENDING_ADD";
          break;
      }
    return t;
  }
  function N_(i) {
    let t = i.envMapCubeUVHeight;
    if (t === null) return null;
    let e = Math.log2(t) - 2,
      n = 1 / t;
    return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
  }
  function H_(i, t, e, n) {
    let s = i.getContext(),
      r = e.defines,
      o = e.vertexShader,
      l = e.fragmentShader,
      a = D_(e),
      c = z_(e),
      u = k_(e),
      h = F_(e),
      d = N_(e),
      p = R_(e),
      m = A_(r),
      x = s.createProgram(),
      g,
      f,
      y = e.glslVersion
        ? "#version " +
          e.glslVersion +
          `
`
        : "";
    (e.isRawShaderMaterial
      ? ((g = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m].filter(Tl).join(`
`)),
        g.length > 0 &&
          (g += `
`),
        (f = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m].filter(Tl).join(`
`)),
        f.length > 0 &&
          (f += `
`))
      : ((g = [
          ag(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          m,
          e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
          e.batching ? "#define USE_BATCHING" : "",
          e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
          e.instancing ? "#define USE_INSTANCING" : "",
          e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
          e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.map ? "#define USE_MAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + u : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.mapUv ? "#define MAP_UV " + e.mapUv : "",
          e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
          e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
          e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
          e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
          e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
          e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
          e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
          e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
          e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
          e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
          e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
          e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
          e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
          e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
          e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
          e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
          e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
          e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
          e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
          e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
          e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
          e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors ? "#define USE_COLOR" : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.skinning ? "#define USE_SKINNING" : "",
          e.morphTargets ? "#define USE_MORPHTARGETS" : "",
          e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
          e.morphColors ? "#define USE_MORPHCOLORS" : "",
          e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
          e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + a : "",
          e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
          e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 modelMatrix;",
          "uniform mat4 modelViewMatrix;",
          "uniform mat4 projectionMatrix;",
          "uniform mat4 viewMatrix;",
          "uniform mat3 normalMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          "#ifdef USE_INSTANCING",
          "	attribute mat4 instanceMatrix;",
          "#endif",
          "#ifdef USE_INSTANCING_COLOR",
          "	attribute vec3 instanceColor;",
          "#endif",
          "#ifdef USE_INSTANCING_MORPH",
          "	uniform sampler2D morphTexture;",
          "#endif",
          "attribute vec3 position;",
          "attribute vec3 normal;",
          "attribute vec2 uv;",
          "#ifdef USE_UV1",
          "	attribute vec2 uv1;",
          "#endif",
          "#ifdef USE_UV2",
          "	attribute vec2 uv2;",
          "#endif",
          "#ifdef USE_UV3",
          "	attribute vec2 uv3;",
          "#endif",
          "#ifdef USE_TANGENT",
          "	attribute vec4 tangent;",
          "#endif",
          "#if defined( USE_COLOR_ALPHA )",
          "	attribute vec4 color;",
          "#elif defined( USE_COLOR )",
          "	attribute vec3 color;",
          "#endif",
          "#ifdef USE_SKINNING",
          "	attribute vec4 skinIndex;",
          "	attribute vec4 skinWeight;",
          "#endif",
          `
`,
        ].filter(Tl).join(`
`)),
        (f = [
          ag(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          m,
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
          e.map ? "#define USE_MAP" : "",
          e.matcap ? "#define USE_MATCAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + c : "",
          e.envMap ? "#define " + u : "",
          e.envMap ? "#define " + h : "",
          d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
          d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
          d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoat ? "#define USE_CLEARCOAT" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.dispersion ? "#define USE_DISPERSION" : "",
          e.iridescence ? "#define USE_IRIDESCENCE" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaTest ? "#define USE_ALPHATEST" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.sheen ? "#define USE_SHEEN" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.gradientMap ? "#define USE_GRADIENTMAP" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + a : "",
          e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
          e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
          e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
          e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 viewMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          e.toneMapping !== qi ? "#define TONE_MAPPING" : "",
          e.toneMapping !== qi ? ce.tonemapping_pars_fragment : "",
          e.toneMapping !== qi ? E_("toneMapping", e.toneMapping) : "",
          e.dithering ? "#define DITHERING" : "",
          e.opaque ? "#define OPAQUE" : "",
          ce.colorspace_pars_fragment,
          T_("linearToOutputTexel", e.outputColorSpace),
          S_(),
          e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
          `
`,
        ].filter(Tl).join(`
`))),
      (o = vf(o)),
      (o = sg(o, e)),
      (o = rg(o, e)),
      (l = vf(l)),
      (l = sg(l, e)),
      (l = rg(l, e)),
      (o = og(o)),
      (l = og(l)),
      e.isRawShaderMaterial !== !0 &&
        ((y = `#version 300 es
`),
        (g =
          [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
          `
` +
          g),
        (f =
          [
            "#define varying in",
            e.glslVersion === tf ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
            e.glslVersion === tf ? "" : "#define gl_FragColor pc_fragColor",
            "#define gl_FragDepthEXT gl_FragDepth",
            "#define texture2D texture",
            "#define textureCube texture",
            "#define texture2DProj textureProj",
            "#define texture2DLodEXT textureLod",
            "#define texture2DProjLodEXT textureProjLod",
            "#define textureCubeLodEXT textureLod",
            "#define texture2DGradEXT textureGrad",
            "#define texture2DProjGradEXT textureProjGrad",
            "#define textureCubeGradEXT textureGrad",
          ].join(`
`) +
          `
` +
          f)));
    let v = y + g + o,
      b = y + f + l,
      _ = eg(s, s.VERTEX_SHADER, v),
      w = eg(s, s.FRAGMENT_SHADER, b);
    (s.attachShader(x, _),
      s.attachShader(x, w),
      e.index0AttributeName !== void 0
        ? s.bindAttribLocation(x, 0, e.index0AttributeName)
        : e.morphTargets === !0 && s.bindAttribLocation(x, 0, "position"),
      s.linkProgram(x));
    function R(A) {
      if (i.debug.checkShaderErrors) {
        let k = s.getProgramInfoLog(x) || "",
          U = s.getShaderInfoLog(_) || "",
          C = s.getShaderInfoLog(w) || "",
          F = k.trim(),
          P = U.trim(),
          H = C.trim(),
          L = !0,
          z = !0;
        if (s.getProgramParameter(x, s.LINK_STATUS) === !1)
          if (((L = !1), typeof i.debug.onShaderError == "function")) i.debug.onShaderError(s, x, _, w);
          else {
            let O = ig(s, _, "vertex"),
              q = ig(s, w, "fragment");
            console.error(
              "THREE.WebGLProgram: Shader Error " +
                s.getError() +
                " - VALIDATE_STATUS " +
                s.getProgramParameter(x, s.VALIDATE_STATUS) +
                `

Material Name: ` +
                A.name +
                `
Material Type: ` +
                A.type +
                `

Program Info Log: ` +
                F +
                `
` +
                O +
                `
` +
                q,
            );
          }
        else F !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", F) : (P === "" || H === "") && (z = !1);
        z && (A.diagnostics = { runnable: L, programLog: F, vertexShader: { log: P, prefix: g }, fragmentShader: { log: H, prefix: f } });
      }
      (s.deleteShader(_), s.deleteShader(w), (I = new ra(s, x)), (T = I_(s, x)));
    }
    let I;
    this.getUniforms = function () {
      return (I === void 0 && R(this), I);
    };
    let T;
    this.getAttributes = function () {
      return (T === void 0 && R(this), T);
    };
    let M = e.rendererExtensionParallelShaderCompile === !1;
    return (
      (this.isReady = function () {
        return (M === !1 && (M = s.getProgramParameter(x, b_)), M);
      }),
      (this.destroy = function () {
        (n.releaseStatesOfProgram(this), s.deleteProgram(x), (this.program = void 0));
      }),
      (this.type = e.shaderType),
      (this.name = e.shaderName),
      (this.id = __++),
      (this.cacheKey = t),
      (this.usedTimes = 1),
      (this.program = x),
      (this.vertexShader = _),
      (this.fragmentShader = w),
      this
    );
  }
  var B_ = 0,
    bf = class {
      constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
      }
      update(t) {
        let e = t.vertexShader,
          n = t.fragmentShader,
          s = this._getShaderStage(e),
          r = this._getShaderStage(n),
          o = this._getShaderCacheForMaterial(t);
        return (o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this);
      }
      remove(t) {
        let e = this.materialCache.get(t);
        for (let n of e) (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
        return (this.materialCache.delete(t), this);
      }
      getVertexShaderID(t) {
        return this._getShaderStage(t.vertexShader).id;
      }
      getFragmentShaderID(t) {
        return this._getShaderStage(t.fragmentShader).id;
      }
      dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
      }
      _getShaderCacheForMaterial(t) {
        let e = this.materialCache,
          n = e.get(t);
        return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
      }
      _getShaderStage(t) {
        let e = this.shaderCache,
          n = e.get(t);
        return (n === void 0 && ((n = new _f(t)), e.set(t, n)), n);
      }
    },
    _f = class {
      constructor(t) {
        ((this.id = B_++), (this.code = t), (this.usedTimes = 0));
      }
    };
  function V_(i, t, e, n, s, r, o) {
    let l = new Za(),
      a = new bf(),
      c = new Set(),
      u = [],
      h = s.logarithmicDepthBuffer,
      d = s.vertexTextures,
      p = s.precision,
      m = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
      };
    function x(T) {
      return (c.add(T), T === 0 ? "uv" : `uv${T}`);
    }
    function g(T, M, A, k, U) {
      let C = k.fog,
        F = U.geometry,
        P = T.isMeshStandardMaterial ? k.environment : null,
        H = (T.isMeshStandardMaterial ? e : t).get(T.envMap || P),
        L = H && H.mapping === yl ? H.image.height : null,
        z = m[T.type];
      T.precision !== null &&
        ((p = s.getMaxPrecision(T.precision)),
        p !== T.precision && console.warn("THREE.WebGLProgram.getParameters:", T.precision, "not supported, using", p, "instead."));
      let O = F.morphAttributes.position || F.morphAttributes.normal || F.morphAttributes.color,
        q = O !== void 0 ? O.length : 0,
        it = 0;
      (F.morphAttributes.position !== void 0 && (it = 1),
        F.morphAttributes.normal !== void 0 && (it = 2),
        F.morphAttributes.color !== void 0 && (it = 3));
      let It, Ot, Ht, Q;
      if (z) {
        let Ce = ds[z];
        ((It = Ce.vertexShader), (Ot = Ce.fragmentShader));
      } else ((It = T.vertexShader), (Ot = T.fragmentShader), a.update(T), (Ht = a.getVertexShaderID(T)), (Q = a.getFragmentShaderID(T)));
      let st = i.getRenderTarget(),
        Mt = i.state.buffers.depth.getReversed(),
        Kt = U.isInstancedMesh === !0,
        Bt = U.isBatchedMesh === !0,
        be = !!T.map,
        Xn = !!T.matcap,
        N = !!H,
        en = !!T.aoMap,
        oe = !!T.lightMap,
        Qt = !!T.bumpMap,
        Ct = !!T.normalMap,
        nn = !!T.displacementMap,
        Lt = !!T.emissiveMap,
        ue = !!T.metalnessMap,
        Dn = !!T.roughnessMap,
        gn = T.anisotropy > 0,
        $ = T.clearcoat > 0,
        E = T.dispersion > 0,
        G = T.iridescence > 0,
        et = T.sheen > 0,
        ht = T.transmission > 0,
        Y = gn && !!T.anisotropyMap,
        Ft = $ && !!T.clearcoatMap,
        mt = $ && !!T.clearcoatNormalMap,
        $t = $ && !!T.clearcoatRoughnessMap,
        Dt = G && !!T.iridescenceMap,
        ft = G && !!T.iridescenceThicknessMap,
        Et = et && !!T.sheenColorMap,
        Zt = et && !!T.sheenRoughnessMap,
        zt = !!T.specularMap,
        _t = !!T.specularColorMap,
        he = !!T.specularIntensityMap,
        B = ht && !!T.transmissionMap,
        pt = ht && !!T.thicknessMap,
        gt = !!T.gradientMap,
        At = !!T.alphaMap,
        ut = T.alphaTest > 0,
        at = !!T.alphaHash,
        Pt = !!T.extensions,
        ie = qi;
      T.toneMapped && (st === null || st.isXRRenderTarget === !0) && (ie = i.toneMapping);
      let Oe = {
        shaderID: z,
        shaderType: T.type,
        shaderName: T.name,
        vertexShader: It,
        fragmentShader: Ot,
        defines: T.defines,
        customVertexShaderID: Ht,
        customFragmentShaderID: Q,
        isRawShaderMaterial: T.isRawShaderMaterial === !0,
        glslVersion: T.glslVersion,
        precision: p,
        batching: Bt,
        batchingColor: Bt && U._colorsTexture !== null,
        instancing: Kt,
        instancingColor: Kt && U.instanceColor !== null,
        instancingMorph: Kt && U.morphTexture !== null,
        supportsVertexTextures: d,
        outputColorSpace: st === null ? i.outputColorSpace : st.isXRRenderTarget === !0 ? st.texture.colorSpace : Rn,
        alphaToCoverage: !!T.alphaToCoverage,
        map: be,
        matcap: Xn,
        envMap: N,
        envMapMode: N && H.mapping,
        envMapCubeUVHeight: L,
        aoMap: en,
        lightMap: oe,
        bumpMap: Qt,
        normalMap: Ct,
        displacementMap: d && nn,
        emissiveMap: Lt,
        normalMapObjectSpace: Ct && T.normalMapType === Am,
        normalMapTangentSpace: Ct && T.normalMapType === Qd,
        metalnessMap: ue,
        roughnessMap: Dn,
        anisotropy: gn,
        anisotropyMap: Y,
        clearcoat: $,
        clearcoatMap: Ft,
        clearcoatNormalMap: mt,
        clearcoatRoughnessMap: $t,
        dispersion: E,
        iridescence: G,
        iridescenceMap: Dt,
        iridescenceThicknessMap: ft,
        sheen: et,
        sheenColorMap: Et,
        sheenRoughnessMap: Zt,
        specularMap: zt,
        specularColorMap: _t,
        specularIntensityMap: he,
        transmission: ht,
        transmissionMap: B,
        thicknessMap: pt,
        gradientMap: gt,
        opaque: T.transparent === !1 && T.blending === Xr && T.alphaToCoverage === !1,
        alphaMap: At,
        alphaTest: ut,
        alphaHash: at,
        combine: T.combine,
        mapUv: be && x(T.map.channel),
        aoMapUv: en && x(T.aoMap.channel),
        lightMapUv: oe && x(T.lightMap.channel),
        bumpMapUv: Qt && x(T.bumpMap.channel),
        normalMapUv: Ct && x(T.normalMap.channel),
        displacementMapUv: nn && x(T.displacementMap.channel),
        emissiveMapUv: Lt && x(T.emissiveMap.channel),
        metalnessMapUv: ue && x(T.metalnessMap.channel),
        roughnessMapUv: Dn && x(T.roughnessMap.channel),
        anisotropyMapUv: Y && x(T.anisotropyMap.channel),
        clearcoatMapUv: Ft && x(T.clearcoatMap.channel),
        clearcoatNormalMapUv: mt && x(T.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: $t && x(T.clearcoatRoughnessMap.channel),
        iridescenceMapUv: Dt && x(T.iridescenceMap.channel),
        iridescenceThicknessMapUv: ft && x(T.iridescenceThicknessMap.channel),
        sheenColorMapUv: Et && x(T.sheenColorMap.channel),
        sheenRoughnessMapUv: Zt && x(T.sheenRoughnessMap.channel),
        specularMapUv: zt && x(T.specularMap.channel),
        specularColorMapUv: _t && x(T.specularColorMap.channel),
        specularIntensityMapUv: he && x(T.specularIntensityMap.channel),
        transmissionMapUv: B && x(T.transmissionMap.channel),
        thicknessMapUv: pt && x(T.thicknessMap.channel),
        alphaMapUv: At && x(T.alphaMap.channel),
        vertexTangents: !!F.attributes.tangent && (Ct || gn),
        vertexColors: T.vertexColors,
        vertexAlphas: T.vertexColors === !0 && !!F.attributes.color && F.attributes.color.itemSize === 4,
        pointsUvs: U.isPoints === !0 && !!F.attributes.uv && (be || At),
        fog: !!C,
        useFog: T.fog === !0,
        fogExp2: !!C && C.isFogExp2,
        flatShading: T.flatShading === !0 && T.wireframe === !1,
        sizeAttenuation: T.sizeAttenuation === !0,
        logarithmicDepthBuffer: h,
        reversedDepthBuffer: Mt,
        skinning: U.isSkinnedMesh === !0,
        morphTargets: F.morphAttributes.position !== void 0,
        morphNormals: F.morphAttributes.normal !== void 0,
        morphColors: F.morphAttributes.color !== void 0,
        morphTargetsCount: q,
        morphTextureStride: it,
        numDirLights: M.directional.length,
        numPointLights: M.point.length,
        numSpotLights: M.spot.length,
        numSpotLightMaps: M.spotLightMap.length,
        numRectAreaLights: M.rectArea.length,
        numHemiLights: M.hemi.length,
        numDirLightShadows: M.directionalShadowMap.length,
        numPointLightShadows: M.pointShadowMap.length,
        numSpotLightShadows: M.spotShadowMap.length,
        numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
        numLightProbes: M.numLightProbes,
        numClippingPlanes: o.numPlanes,
        numClipIntersection: o.numIntersection,
        dithering: T.dithering,
        shadowMapEnabled: i.shadowMap.enabled && A.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: ie,
        decodeVideoTexture: be && T.map.isVideoTexture === !0 && ye.getTransfer(T.map.colorSpace) === De,
        decodeVideoTextureEmissive: Lt && T.emissiveMap.isVideoTexture === !0 && ye.getTransfer(T.emissiveMap.colorSpace) === De,
        premultipliedAlpha: T.premultipliedAlpha,
        doubleSided: T.side === Ge,
        flipSided: T.side === Mn,
        useDepthPacking: T.depthPacking >= 0,
        depthPacking: T.depthPacking || 0,
        index0AttributeName: T.index0AttributeName,
        extensionClipCullDistance: Pt && T.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw: ((Pt && T.extensions.multiDraw === !0) || Bt) && n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: T.customProgramCacheKey(),
      };
      return ((Oe.vertexUv1s = c.has(1)), (Oe.vertexUv2s = c.has(2)), (Oe.vertexUv3s = c.has(3)), c.clear(), Oe);
    }
    function f(T) {
      let M = [];
      if ((T.shaderID ? M.push(T.shaderID) : (M.push(T.customVertexShaderID), M.push(T.customFragmentShaderID)), T.defines !== void 0))
        for (let A in T.defines) (M.push(A), M.push(T.defines[A]));
      return (T.isRawShaderMaterial === !1 && (y(M, T), v(M, T), M.push(i.outputColorSpace)), M.push(T.customProgramCacheKey), M.join());
    }
    function y(T, M) {
      (T.push(M.precision),
        T.push(M.outputColorSpace),
        T.push(M.envMapMode),
        T.push(M.envMapCubeUVHeight),
        T.push(M.mapUv),
        T.push(M.alphaMapUv),
        T.push(M.lightMapUv),
        T.push(M.aoMapUv),
        T.push(M.bumpMapUv),
        T.push(M.normalMapUv),
        T.push(M.displacementMapUv),
        T.push(M.emissiveMapUv),
        T.push(M.metalnessMapUv),
        T.push(M.roughnessMapUv),
        T.push(M.anisotropyMapUv),
        T.push(M.clearcoatMapUv),
        T.push(M.clearcoatNormalMapUv),
        T.push(M.clearcoatRoughnessMapUv),
        T.push(M.iridescenceMapUv),
        T.push(M.iridescenceThicknessMapUv),
        T.push(M.sheenColorMapUv),
        T.push(M.sheenRoughnessMapUv),
        T.push(M.specularMapUv),
        T.push(M.specularColorMapUv),
        T.push(M.specularIntensityMapUv),
        T.push(M.transmissionMapUv),
        T.push(M.thicknessMapUv),
        T.push(M.combine),
        T.push(M.fogExp2),
        T.push(M.sizeAttenuation),
        T.push(M.morphTargetsCount),
        T.push(M.morphAttributeCount),
        T.push(M.numDirLights),
        T.push(M.numPointLights),
        T.push(M.numSpotLights),
        T.push(M.numSpotLightMaps),
        T.push(M.numHemiLights),
        T.push(M.numRectAreaLights),
        T.push(M.numDirLightShadows),
        T.push(M.numPointLightShadows),
        T.push(M.numSpotLightShadows),
        T.push(M.numSpotLightShadowsWithMaps),
        T.push(M.numLightProbes),
        T.push(M.shadowMapType),
        T.push(M.toneMapping),
        T.push(M.numClippingPlanes),
        T.push(M.numClipIntersection),
        T.push(M.depthPacking));
    }
    function v(T, M) {
      (l.disableAll(),
        M.supportsVertexTextures && l.enable(0),
        M.instancing && l.enable(1),
        M.instancingColor && l.enable(2),
        M.instancingMorph && l.enable(3),
        M.matcap && l.enable(4),
        M.envMap && l.enable(5),
        M.normalMapObjectSpace && l.enable(6),
        M.normalMapTangentSpace && l.enable(7),
        M.clearcoat && l.enable(8),
        M.iridescence && l.enable(9),
        M.alphaTest && l.enable(10),
        M.vertexColors && l.enable(11),
        M.vertexAlphas && l.enable(12),
        M.vertexUv1s && l.enable(13),
        M.vertexUv2s && l.enable(14),
        M.vertexUv3s && l.enable(15),
        M.vertexTangents && l.enable(16),
        M.anisotropy && l.enable(17),
        M.alphaHash && l.enable(18),
        M.batching && l.enable(19),
        M.dispersion && l.enable(20),
        M.batchingColor && l.enable(21),
        M.gradientMap && l.enable(22),
        T.push(l.mask),
        l.disableAll(),
        M.fog && l.enable(0),
        M.useFog && l.enable(1),
        M.flatShading && l.enable(2),
        M.logarithmicDepthBuffer && l.enable(3),
        M.reversedDepthBuffer && l.enable(4),
        M.skinning && l.enable(5),
        M.morphTargets && l.enable(6),
        M.morphNormals && l.enable(7),
        M.morphColors && l.enable(8),
        M.premultipliedAlpha && l.enable(9),
        M.shadowMapEnabled && l.enable(10),
        M.doubleSided && l.enable(11),
        M.flipSided && l.enable(12),
        M.useDepthPacking && l.enable(13),
        M.dithering && l.enable(14),
        M.transmission && l.enable(15),
        M.sheen && l.enable(16),
        M.opaque && l.enable(17),
        M.pointsUvs && l.enable(18),
        M.decodeVideoTexture && l.enable(19),
        M.decodeVideoTextureEmissive && l.enable(20),
        M.alphaToCoverage && l.enable(21),
        T.push(l.mask));
    }
    function b(T) {
      let M = m[T.type],
        A;
      if (M) {
        let k = ds[M];
        A = Nm.clone(k.uniforms);
      } else A = T.uniforms;
      return A;
    }
    function _(T, M) {
      let A;
      for (let k = 0, U = u.length; k < U; k++) {
        let C = u[k];
        if (C.cacheKey === M) {
          ((A = C), ++A.usedTimes);
          break;
        }
      }
      return (A === void 0 && ((A = new H_(i, M, T, r)), u.push(A)), A);
    }
    function w(T) {
      if (--T.usedTimes === 0) {
        let M = u.indexOf(T);
        ((u[M] = u[u.length - 1]), u.pop(), T.destroy());
      }
    }
    function R(T) {
      a.remove(T);
    }
    function I() {
      a.dispose();
    }
    return {
      getParameters: g,
      getProgramCacheKey: f,
      getUniforms: b,
      acquireProgram: _,
      releaseProgram: w,
      releaseShaderCache: R,
      programs: u,
      dispose: I,
    };
  }
  function O_() {
    let i = new WeakMap();
    function t(o) {
      return i.has(o);
    }
    function e(o) {
      let l = i.get(o);
      return (l === void 0 && ((l = {}), i.set(o, l)), l);
    }
    function n(o) {
      i.delete(o);
    }
    function s(o, l, a) {
      i.get(o)[l] = a;
    }
    function r() {
      i = new WeakMap();
    }
    return { has: t, get: e, remove: n, update: s, dispose: r };
  }
  function X_(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.material.id !== t.material.id
          ? i.material.id - t.material.id
          : i.z !== t.z
            ? i.z - t.z
            : i.id - t.id;
  }
  function lg(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.z !== t.z
          ? t.z - i.z
          : i.id - t.id;
  }
  function cg() {
    let i = [],
      t = 0,
      e = [],
      n = [],
      s = [];
    function r() {
      ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
    }
    function o(h, d, p, m, x, g) {
      let f = i[t];
      return (
        f === void 0
          ? ((f = { id: h.id, object: h, geometry: d, material: p, groupOrder: m, renderOrder: h.renderOrder, z: x, group: g }), (i[t] = f))
          : ((f.id = h.id),
            (f.object = h),
            (f.geometry = d),
            (f.material = p),
            (f.groupOrder = m),
            (f.renderOrder = h.renderOrder),
            (f.z = x),
            (f.group = g)),
        t++,
        f
      );
    }
    function l(h, d, p, m, x, g) {
      let f = o(h, d, p, m, x, g);
      p.transmission > 0 ? n.push(f) : p.transparent === !0 ? s.push(f) : e.push(f);
    }
    function a(h, d, p, m, x, g) {
      let f = o(h, d, p, m, x, g);
      p.transmission > 0 ? n.unshift(f) : p.transparent === !0 ? s.unshift(f) : e.unshift(f);
    }
    function c(h, d) {
      (e.length > 1 && e.sort(h || X_), n.length > 1 && n.sort(d || lg), s.length > 1 && s.sort(d || lg));
    }
    function u() {
      for (let h = t, d = i.length; h < d; h++) {
        let p = i[h];
        if (p.id === null) break;
        ((p.id = null), (p.object = null), (p.geometry = null), (p.material = null), (p.group = null));
      }
    }
    return { opaque: e, transmissive: n, transparent: s, init: r, push: l, unshift: a, finish: u, sort: c };
  }
  function J_() {
    let i = new WeakMap();
    function t(n, s) {
      let r = i.get(n),
        o;
      return (r === void 0 ? ((o = new cg()), i.set(n, [o])) : s >= r.length ? ((o = new cg()), r.push(o)) : (o = r[s]), o);
    }
    function e() {
      i = new WeakMap();
    }
    return { get: t, dispose: e };
  }
  function G_() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = { direction: new D(), color: new bt() };
            break;
          case "SpotLight":
            e = { position: new D(), direction: new D(), color: new bt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
            break;
          case "PointLight":
            e = { position: new D(), color: new bt(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            e = { direction: new D(), skyColor: new bt(), groundColor: new bt() };
            break;
          case "RectAreaLight":
            e = { color: new bt(), position: new D(), halfWidth: new D(), halfHeight: new D() };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  function j_() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Tt() };
            break;
          case "SpotLight":
            e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Tt() };
            break;
          case "PointLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Tt(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3,
            };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  var K_ = 0;
  function W_(i, t) {
    return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
  }
  function q_(i) {
    let t = new G_(),
      e = j_(),
      n = {
        version: 0,
        hash: {
          directionalLength: -1,
          pointLength: -1,
          spotLength: -1,
          rectAreaLength: -1,
          hemiLength: -1,
          numDirectionalShadows: -1,
          numPointShadows: -1,
          numSpotShadows: -1,
          numSpotMaps: -1,
          numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
      };
    for (let c = 0; c < 9; c++) n.probe.push(new D());
    let s = new D(),
      r = new qt(),
      o = new qt();
    function l(c) {
      let u = 0,
        h = 0,
        d = 0;
      for (let T = 0; T < 9; T++) n.probe[T].set(0, 0, 0);
      let p = 0,
        m = 0,
        x = 0,
        g = 0,
        f = 0,
        y = 0,
        v = 0,
        b = 0,
        _ = 0,
        w = 0,
        R = 0;
      c.sort(W_);
      for (let T = 0, M = c.length; T < M; T++) {
        let A = c[T],
          k = A.color,
          U = A.intensity,
          C = A.distance,
          F = A.shadow && A.shadow.map ? A.shadow.map.texture : null;
        if (A.isAmbientLight) ((u += k.r * U), (h += k.g * U), (d += k.b * U));
        else if (A.isLightProbe) {
          for (let P = 0; P < 9; P++) n.probe[P].addScaledVector(A.sh.coefficients[P], U);
          R++;
        } else if (A.isDirectionalLight) {
          let P = t.get(A);
          if ((P.color.copy(A.color).multiplyScalar(A.intensity), A.castShadow)) {
            let H = A.shadow,
              L = e.get(A);
            ((L.shadowIntensity = H.intensity),
              (L.shadowBias = H.bias),
              (L.shadowNormalBias = H.normalBias),
              (L.shadowRadius = H.radius),
              (L.shadowMapSize = H.mapSize),
              (n.directionalShadow[p] = L),
              (n.directionalShadowMap[p] = F),
              (n.directionalShadowMatrix[p] = A.shadow.matrix),
              y++);
          }
          ((n.directional[p] = P), p++);
        } else if (A.isSpotLight) {
          let P = t.get(A);
          (P.position.setFromMatrixPosition(A.matrixWorld),
            P.color.copy(k).multiplyScalar(U),
            (P.distance = C),
            (P.coneCos = Math.cos(A.angle)),
            (P.penumbraCos = Math.cos(A.angle * (1 - A.penumbra))),
            (P.decay = A.decay),
            (n.spot[x] = P));
          let H = A.shadow;
          if (
            (A.map && ((n.spotLightMap[_] = A.map), _++, H.updateMatrices(A), A.castShadow && w++),
            (n.spotLightMatrix[x] = H.matrix),
            A.castShadow)
          ) {
            let L = e.get(A);
            ((L.shadowIntensity = H.intensity),
              (L.shadowBias = H.bias),
              (L.shadowNormalBias = H.normalBias),
              (L.shadowRadius = H.radius),
              (L.shadowMapSize = H.mapSize),
              (n.spotShadow[x] = L),
              (n.spotShadowMap[x] = F),
              b++);
          }
          x++;
        } else if (A.isRectAreaLight) {
          let P = t.get(A);
          (P.color.copy(k).multiplyScalar(U),
            P.halfWidth.set(A.width * 0.5, 0, 0),
            P.halfHeight.set(0, A.height * 0.5, 0),
            (n.rectArea[g] = P),
            g++);
        } else if (A.isPointLight) {
          let P = t.get(A);
          if ((P.color.copy(A.color).multiplyScalar(A.intensity), (P.distance = A.distance), (P.decay = A.decay), A.castShadow)) {
            let H = A.shadow,
              L = e.get(A);
            ((L.shadowIntensity = H.intensity),
              (L.shadowBias = H.bias),
              (L.shadowNormalBias = H.normalBias),
              (L.shadowRadius = H.radius),
              (L.shadowMapSize = H.mapSize),
              (L.shadowCameraNear = H.camera.near),
              (L.shadowCameraFar = H.camera.far),
              (n.pointShadow[m] = L),
              (n.pointShadowMap[m] = F),
              (n.pointShadowMatrix[m] = A.shadow.matrix),
              v++);
          }
          ((n.point[m] = P), m++);
        } else if (A.isHemisphereLight) {
          let P = t.get(A);
          (P.skyColor.copy(A.color).multiplyScalar(U), P.groundColor.copy(A.groundColor).multiplyScalar(U), (n.hemi[f] = P), f++);
        }
      }
      (g > 0 &&
        (i.has("OES_texture_float_linear") === !0
          ? ((n.rectAreaLTC1 = vt.LTC_FLOAT_1), (n.rectAreaLTC2 = vt.LTC_FLOAT_2))
          : ((n.rectAreaLTC1 = vt.LTC_HALF_1), (n.rectAreaLTC2 = vt.LTC_HALF_2))),
        (n.ambient[0] = u),
        (n.ambient[1] = h),
        (n.ambient[2] = d));
      let I = n.hash;
      (I.directionalLength !== p ||
        I.pointLength !== m ||
        I.spotLength !== x ||
        I.rectAreaLength !== g ||
        I.hemiLength !== f ||
        I.numDirectionalShadows !== y ||
        I.numPointShadows !== v ||
        I.numSpotShadows !== b ||
        I.numSpotMaps !== _ ||
        I.numLightProbes !== R) &&
        ((n.directional.length = p),
        (n.spot.length = x),
        (n.rectArea.length = g),
        (n.point.length = m),
        (n.hemi.length = f),
        (n.directionalShadow.length = y),
        (n.directionalShadowMap.length = y),
        (n.pointShadow.length = v),
        (n.pointShadowMap.length = v),
        (n.spotShadow.length = b),
        (n.spotShadowMap.length = b),
        (n.directionalShadowMatrix.length = y),
        (n.pointShadowMatrix.length = v),
        (n.spotLightMatrix.length = b + _ - w),
        (n.spotLightMap.length = _),
        (n.numSpotLightShadowsWithMaps = w),
        (n.numLightProbes = R),
        (I.directionalLength = p),
        (I.pointLength = m),
        (I.spotLength = x),
        (I.rectAreaLength = g),
        (I.hemiLength = f),
        (I.numDirectionalShadows = y),
        (I.numPointShadows = v),
        (I.numSpotShadows = b),
        (I.numSpotMaps = _),
        (I.numLightProbes = R),
        (n.version = K_++));
    }
    function a(c, u) {
      let h = 0,
        d = 0,
        p = 0,
        m = 0,
        x = 0,
        g = u.matrixWorldInverse;
      for (let f = 0, y = c.length; f < y; f++) {
        let v = c[f];
        if (v.isDirectionalLight) {
          let b = n.directional[h];
          (b.direction.setFromMatrixPosition(v.matrixWorld),
            s.setFromMatrixPosition(v.target.matrixWorld),
            b.direction.sub(s),
            b.direction.transformDirection(g),
            h++);
        } else if (v.isSpotLight) {
          let b = n.spot[p];
          (b.position.setFromMatrixPosition(v.matrixWorld),
            b.position.applyMatrix4(g),
            b.direction.setFromMatrixPosition(v.matrixWorld),
            s.setFromMatrixPosition(v.target.matrixWorld),
            b.direction.sub(s),
            b.direction.transformDirection(g),
            p++);
        } else if (v.isRectAreaLight) {
          let b = n.rectArea[m];
          (b.position.setFromMatrixPosition(v.matrixWorld),
            b.position.applyMatrix4(g),
            o.identity(),
            r.copy(v.matrixWorld),
            r.premultiply(g),
            o.extractRotation(r),
            b.halfWidth.set(v.width * 0.5, 0, 0),
            b.halfHeight.set(0, v.height * 0.5, 0),
            b.halfWidth.applyMatrix4(o),
            b.halfHeight.applyMatrix4(o),
            m++);
        } else if (v.isPointLight) {
          let b = n.point[d];
          (b.position.setFromMatrixPosition(v.matrixWorld), b.position.applyMatrix4(g), d++);
        } else if (v.isHemisphereLight) {
          let b = n.hemi[x];
          (b.direction.setFromMatrixPosition(v.matrixWorld), b.direction.transformDirection(g), x++);
        }
      }
    }
    return { setup: l, setupView: a, state: n };
  }
  function hg(i) {
    let t = new q_(i),
      e = [],
      n = [];
    function s(u) {
      ((c.camera = u), (e.length = 0), (n.length = 0));
    }
    function r(u) {
      e.push(u);
    }
    function o(u) {
      n.push(u);
    }
    function l() {
      t.setup(e);
    }
    function a(u) {
      t.setupView(e, u);
    }
    let c = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} };
    return { init: s, state: c, setupLights: l, setupLightsView: a, pushLight: r, pushShadow: o };
  }
  function Z_(i) {
    let t = new WeakMap();
    function e(s, r = 0) {
      let o = t.get(s),
        l;
      return (o === void 0 ? ((l = new hg(i)), t.set(s, [l])) : r >= o.length ? ((l = new hg(i)), o.push(l)) : (l = o[r]), l);
    }
    function n() {
      t = new WeakMap();
    }
    return { get: e, dispose: n };
  }
  var Q_ = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
    Y_ = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function tM(i, t, e) {
    let n = new Wo(),
      s = new Tt(),
      r = new Tt(),
      o = new Se(),
      l = new jc({ depthPacking: Rm }),
      a = new Kc(),
      c = {},
      u = e.maxTextureSize,
      h = { [Ki]: Mn, [Mn]: Ki, [Ge]: Ge },
      d = new sn({
        defines: { VSM_SAMPLES: 8 },
        uniforms: { shadow_pass: { value: null }, resolution: { value: new Tt() }, radius: { value: 4 } },
        vertexShader: Q_,
        fragmentShader: Y_,
      }),
      p = d.clone();
    p.defines.HORIZONTAL_PASS = 1;
    let m = new pe();
    m.setAttribute("position", new se(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    let x = new yt(m, d),
      g = this;
    ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = Nd));
    let f = this.type;
    this.render = function (w, R, I) {
      if (g.enabled === !1 || (g.autoUpdate === !1 && g.needsUpdate === !1) || w.length === 0) return;
      let T = i.getRenderTarget(),
        M = i.getActiveCubeFace(),
        A = i.getActiveMipmapLevel(),
        k = i.state;
      (k.setBlending(Zs),
        k.buffers.depth.getReversed() === !0 ? k.buffers.color.setClear(0, 0, 0, 0) : k.buffers.color.setClear(1, 1, 1, 1),
        k.buffers.depth.setTest(!0),
        k.setScissorTest(!1));
      let U = f !== hs && this.type === hs,
        C = f === hs && this.type !== hs;
      for (let F = 0, P = w.length; F < P; F++) {
        let H = w[F],
          L = H.shadow;
        if (L === void 0) {
          console.warn("THREE.WebGLShadowMap:", H, "has no shadow.");
          continue;
        }
        if (L.autoUpdate === !1 && L.needsUpdate === !1) continue;
        s.copy(L.mapSize);
        let z = L.getFrameExtents();
        if (
          (s.multiply(z),
          r.copy(L.mapSize),
          (s.x > u || s.y > u) &&
            (s.x > u && ((r.x = Math.floor(u / z.x)), (s.x = r.x * z.x), (L.mapSize.x = r.x)),
            s.y > u && ((r.y = Math.floor(u / z.y)), (s.y = r.y * z.y), (L.mapSize.y = r.y))),
          L.map === null || U === !0 || C === !0)
        ) {
          let q = this.type !== hs ? { minFilter: Bn, magFilter: Bn } : {};
          (L.map !== null && L.map.dispose(),
            (L.map = new jn(s.x, s.y, q)),
            (L.map.texture.name = H.name + ".shadowMap"),
            L.camera.updateProjectionMatrix());
        }
        (i.setRenderTarget(L.map), i.clear());
        let O = L.getViewportCount();
        for (let q = 0; q < O; q++) {
          let it = L.getViewport(q);
          (o.set(r.x * it.x, r.y * it.y, r.x * it.z, r.y * it.w),
            k.viewport(o),
            L.updateMatrices(H, q),
            (n = L.getFrustum()),
            b(R, I, L.camera, H, this.type));
        }
        (L.isPointLightShadow !== !0 && this.type === hs && y(L, I), (L.needsUpdate = !1));
      }
      ((f = this.type), (g.needsUpdate = !1), i.setRenderTarget(T, M, A));
    };
    function y(w, R) {
      let I = t.update(x);
      (d.defines.VSM_SAMPLES !== w.blurSamples &&
        ((d.defines.VSM_SAMPLES = w.blurSamples), (p.defines.VSM_SAMPLES = w.blurSamples), (d.needsUpdate = !0), (p.needsUpdate = !0)),
        w.mapPass === null && (w.mapPass = new jn(s.x, s.y)),
        (d.uniforms.shadow_pass.value = w.map.texture),
        (d.uniforms.resolution.value = w.mapSize),
        (d.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.mapPass),
        i.clear(),
        i.renderBufferDirect(R, null, I, d, x, null),
        (p.uniforms.shadow_pass.value = w.mapPass.texture),
        (p.uniforms.resolution.value = w.mapSize),
        (p.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.map),
        i.clear(),
        i.renderBufferDirect(R, null, I, p, x, null));
    }
    function v(w, R, I, T) {
      let M = null,
        A = I.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
      if (A !== void 0) M = A;
      else if (
        ((M = I.isPointLight === !0 ? a : l),
        (i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0) ||
          (R.displacementMap && R.displacementScale !== 0) ||
          (R.alphaMap && R.alphaTest > 0) ||
          (R.map && R.alphaTest > 0) ||
          R.alphaToCoverage === !0)
      ) {
        let k = M.uuid,
          U = R.uuid,
          C = c[k];
        C === void 0 && ((C = {}), (c[k] = C));
        let F = C[U];
        (F === void 0 && ((F = M.clone()), (C[U] = F), R.addEventListener("dispose", _)), (M = F));
      }
      if (
        ((M.visible = R.visible),
        (M.wireframe = R.wireframe),
        T === hs ? (M.side = R.shadowSide !== null ? R.shadowSide : R.side) : (M.side = R.shadowSide !== null ? R.shadowSide : h[R.side]),
        (M.alphaMap = R.alphaMap),
        (M.alphaTest = R.alphaToCoverage === !0 ? 0.5 : R.alphaTest),
        (M.map = R.map),
        (M.clipShadows = R.clipShadows),
        (M.clippingPlanes = R.clippingPlanes),
        (M.clipIntersection = R.clipIntersection),
        (M.displacementMap = R.displacementMap),
        (M.displacementScale = R.displacementScale),
        (M.displacementBias = R.displacementBias),
        (M.wireframeLinewidth = R.wireframeLinewidth),
        (M.linewidth = R.linewidth),
        I.isPointLight === !0 && M.isMeshDistanceMaterial === !0)
      ) {
        let k = i.properties.get(M);
        k.light = I;
      }
      return M;
    }
    function b(w, R, I, T, M) {
      if (w.visible === !1) return;
      if (
        w.layers.test(R.layers) &&
        (w.isMesh || w.isLine || w.isPoints) &&
        (w.castShadow || (w.receiveShadow && M === hs)) &&
        (!w.frustumCulled || n.intersectsObject(w))
      ) {
        w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, w.matrixWorld);
        let U = t.update(w),
          C = w.material;
        if (Array.isArray(C)) {
          let F = U.groups;
          for (let P = 0, H = F.length; P < H; P++) {
            let L = F[P],
              z = C[L.materialIndex];
            if (z && z.visible) {
              let O = v(w, z, T, M);
              (w.onBeforeShadow(i, w, R, I, U, O, L), i.renderBufferDirect(I, null, U, O, w, L), w.onAfterShadow(i, w, R, I, U, O, L));
            }
          }
        } else if (C.visible) {
          let F = v(w, C, T, M);
          (w.onBeforeShadow(i, w, R, I, U, F, null), i.renderBufferDirect(I, null, U, F, w, null), w.onAfterShadow(i, w, R, I, U, F, null));
        }
      }
      let k = w.children;
      for (let U = 0, C = k.length; U < C; U++) b(k[U], R, I, T, M);
    }
    function _(w) {
      w.target.removeEventListener("dispose", _);
      for (let I in c) {
        let T = c[I],
          M = w.target.uuid;
        M in T && (T[M].dispose(), delete T[M]);
      }
    }
  }
  var eM = { [ih]: sh, [rh]: lh, [oh]: ch, [Jr]: ah, [sh]: ih, [lh]: rh, [ch]: oh, [ah]: Jr };
  function nM(i, t) {
    function e() {
      let B = !1,
        pt = new Se(),
        gt = null,
        At = new Se(0, 0, 0, 0);
      return {
        setMask: function (ut) {
          gt !== ut && !B && (i.colorMask(ut, ut, ut, ut), (gt = ut));
        },
        setLocked: function (ut) {
          B = ut;
        },
        setClear: function (ut, at, Pt, ie, Oe) {
          (Oe === !0 && ((ut *= ie), (at *= ie), (Pt *= ie)),
            pt.set(ut, at, Pt, ie),
            At.equals(pt) === !1 && (i.clearColor(ut, at, Pt, ie), At.copy(pt)));
        },
        reset: function () {
          ((B = !1), (gt = null), At.set(-1, 0, 0, 0));
        },
      };
    }
    function n() {
      let B = !1,
        pt = !1,
        gt = null,
        At = null,
        ut = null;
      return {
        setReversed: function (at) {
          if (pt !== at) {
            let Pt = t.get("EXT_clip_control");
            (at
              ? Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.ZERO_TO_ONE_EXT)
              : Pt.clipControlEXT(Pt.LOWER_LEFT_EXT, Pt.NEGATIVE_ONE_TO_ONE_EXT),
              (pt = at));
            let ie = ut;
            ((ut = null), this.setClear(ie));
          }
        },
        getReversed: function () {
          return pt;
        },
        setTest: function (at) {
          at ? st(i.DEPTH_TEST) : Mt(i.DEPTH_TEST);
        },
        setMask: function (at) {
          gt !== at && !B && (i.depthMask(at), (gt = at));
        },
        setFunc: function (at) {
          if ((pt && (at = eM[at]), At !== at)) {
            switch (at) {
              case ih:
                i.depthFunc(i.NEVER);
                break;
              case sh:
                i.depthFunc(i.ALWAYS);
                break;
              case rh:
                i.depthFunc(i.LESS);
                break;
              case Jr:
                i.depthFunc(i.LEQUAL);
                break;
              case oh:
                i.depthFunc(i.EQUAL);
                break;
              case ah:
                i.depthFunc(i.GEQUAL);
                break;
              case lh:
                i.depthFunc(i.GREATER);
                break;
              case ch:
                i.depthFunc(i.NOTEQUAL);
                break;
              default:
                i.depthFunc(i.LEQUAL);
            }
            At = at;
          }
        },
        setLocked: function (at) {
          B = at;
        },
        setClear: function (at) {
          ut !== at && (pt && (at = 1 - at), i.clearDepth(at), (ut = at));
        },
        reset: function () {
          ((B = !1), (gt = null), (At = null), (ut = null), (pt = !1));
        },
      };
    }
    function s() {
      let B = !1,
        pt = null,
        gt = null,
        At = null,
        ut = null,
        at = null,
        Pt = null,
        ie = null,
        Oe = null;
      return {
        setTest: function (Ce) {
          B || (Ce ? st(i.STENCIL_TEST) : Mt(i.STENCIL_TEST));
        },
        setMask: function (Ce) {
          pt !== Ce && !B && (i.stencilMask(Ce), (pt = Ce));
        },
        setFunc: function (Ce, Us, ns) {
          (gt !== Ce || At !== Us || ut !== ns) && (i.stencilFunc(Ce, Us, ns), (gt = Ce), (At = Us), (ut = ns));
        },
        setOp: function (Ce, Us, ns) {
          (at !== Ce || Pt !== Us || ie !== ns) && (i.stencilOp(Ce, Us, ns), (at = Ce), (Pt = Us), (ie = ns));
        },
        setLocked: function (Ce) {
          B = Ce;
        },
        setClear: function (Ce) {
          Oe !== Ce && (i.clearStencil(Ce), (Oe = Ce));
        },
        reset: function () {
          ((B = !1), (pt = null), (gt = null), (At = null), (ut = null), (at = null), (Pt = null), (ie = null), (Oe = null));
        },
      };
    }
    let r = new e(),
      o = new n(),
      l = new s(),
      a = new WeakMap(),
      c = new WeakMap(),
      u = {},
      h = {},
      d = new WeakMap(),
      p = [],
      m = null,
      x = !1,
      g = null,
      f = null,
      y = null,
      v = null,
      b = null,
      _ = null,
      w = null,
      R = new bt(0, 0, 0),
      I = 0,
      T = !1,
      M = null,
      A = null,
      k = null,
      U = null,
      C = null,
      F = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
      P = !1,
      H = 0,
      L = i.getParameter(i.VERSION);
    L.indexOf("WebGL") !== -1
      ? ((H = parseFloat(/^WebGL (\d)/.exec(L)[1])), (P = H >= 1))
      : L.indexOf("OpenGL ES") !== -1 && ((H = parseFloat(/^OpenGL ES (\d)/.exec(L)[1])), (P = H >= 2));
    let z = null,
      O = {},
      q = i.getParameter(i.SCISSOR_BOX),
      it = i.getParameter(i.VIEWPORT),
      It = new Se().fromArray(q),
      Ot = new Se().fromArray(it);
    function Ht(B, pt, gt, At) {
      let ut = new Uint8Array(4),
        at = i.createTexture();
      (i.bindTexture(B, at), i.texParameteri(B, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(B, i.TEXTURE_MAG_FILTER, i.NEAREST));
      for (let Pt = 0; Pt < gt; Pt++)
        B === i.TEXTURE_3D || B === i.TEXTURE_2D_ARRAY
          ? i.texImage3D(pt, 0, i.RGBA, 1, 1, At, 0, i.RGBA, i.UNSIGNED_BYTE, ut)
          : i.texImage2D(pt + Pt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, ut);
      return at;
    }
    let Q = {};
    ((Q[i.TEXTURE_2D] = Ht(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
      (Q[i.TEXTURE_CUBE_MAP] = Ht(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
      (Q[i.TEXTURE_2D_ARRAY] = Ht(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
      (Q[i.TEXTURE_3D] = Ht(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
      r.setClear(0, 0, 0, 1),
      o.setClear(1),
      l.setClear(0),
      st(i.DEPTH_TEST),
      o.setFunc(Jr),
      Qt(!1),
      Ct(Fd),
      st(i.CULL_FACE),
      en(Zs));
    function st(B) {
      u[B] !== !0 && (i.enable(B), (u[B] = !0));
    }
    function Mt(B) {
      u[B] !== !1 && (i.disable(B), (u[B] = !1));
    }
    function Kt(B, pt) {
      return h[B] !== pt
        ? (i.bindFramebuffer(B, pt),
          (h[B] = pt),
          B === i.DRAW_FRAMEBUFFER && (h[i.FRAMEBUFFER] = pt),
          B === i.FRAMEBUFFER && (h[i.DRAW_FRAMEBUFFER] = pt),
          !0)
        : !1;
    }
    function Bt(B, pt) {
      let gt = p,
        At = !1;
      if (B) {
        ((gt = d.get(pt)), gt === void 0 && ((gt = []), d.set(pt, gt)));
        let ut = B.textures;
        if (gt.length !== ut.length || gt[0] !== i.COLOR_ATTACHMENT0) {
          for (let at = 0, Pt = ut.length; at < Pt; at++) gt[at] = i.COLOR_ATTACHMENT0 + at;
          ((gt.length = ut.length), (At = !0));
        }
      } else gt[0] !== i.BACK && ((gt[0] = i.BACK), (At = !0));
      At && i.drawBuffers(gt);
    }
    function be(B) {
      return m !== B ? (i.useProgram(B), (m = B), !0) : !1;
    }
    let Xn = { [yr]: i.FUNC_ADD, [Q0]: i.FUNC_SUBTRACT, [Y0]: i.FUNC_REVERSE_SUBTRACT };
    ((Xn[tm] = i.MIN), (Xn[em] = i.MAX));
    let N = {
      [nm]: i.ZERO,
      [im]: i.ONE,
      [sm]: i.SRC_COLOR,
      [Ic]: i.SRC_ALPHA,
      [hm]: i.SRC_ALPHA_SATURATE,
      [lm]: i.DST_COLOR,
      [om]: i.DST_ALPHA,
      [rm]: i.ONE_MINUS_SRC_COLOR,
      [Uc]: i.ONE_MINUS_SRC_ALPHA,
      [cm]: i.ONE_MINUS_DST_COLOR,
      [am]: i.ONE_MINUS_DST_ALPHA,
      [um]: i.CONSTANT_COLOR,
      [dm]: i.ONE_MINUS_CONSTANT_COLOR,
      [fm]: i.CONSTANT_ALPHA,
      [pm]: i.ONE_MINUS_CONSTANT_ALPHA,
    };
    function en(B, pt, gt, At, ut, at, Pt, ie, Oe, Ce) {
      if (B === Zs) {
        x === !0 && (Mt(i.BLEND), (x = !1));
        return;
      }
      if ((x === !1 && (st(i.BLEND), (x = !0)), B !== Z0)) {
        if (B !== g || Ce !== T) {
          if (((f !== yr || b !== yr) && (i.blendEquation(i.FUNC_ADD), (f = yr), (b = yr)), Ce))
            switch (B) {
              case Xr:
                i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                break;
              case wn:
                i.blendFunc(i.ONE, i.ONE);
                break;
              case Hd:
                i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
                break;
              case Bd:
                i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", B);
                break;
            }
          else
            switch (B) {
              case Xr:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                break;
              case wn:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
                break;
              case Hd:
                console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                break;
              case Bd:
                console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", B);
                break;
            }
          ((y = null), (v = null), (_ = null), (w = null), R.set(0, 0, 0), (I = 0), (g = B), (T = Ce));
        }
        return;
      }
      ((ut = ut || pt),
        (at = at || gt),
        (Pt = Pt || At),
        (pt !== f || ut !== b) && (i.blendEquationSeparate(Xn[pt], Xn[ut]), (f = pt), (b = ut)),
        (gt !== y || At !== v || at !== _ || Pt !== w) &&
          (i.blendFuncSeparate(N[gt], N[At], N[at], N[Pt]), (y = gt), (v = At), (_ = at), (w = Pt)),
        (ie.equals(R) === !1 || Oe !== I) && (i.blendColor(ie.r, ie.g, ie.b, Oe), R.copy(ie), (I = Oe)),
        (g = B),
        (T = !1));
    }
    function oe(B, pt) {
      B.side === Ge ? Mt(i.CULL_FACE) : st(i.CULL_FACE);
      let gt = B.side === Mn;
      (pt && (gt = !gt),
        Qt(gt),
        B.blending === Xr && B.transparent === !1
          ? en(Zs)
          : en(
              B.blending,
              B.blendEquation,
              B.blendSrc,
              B.blendDst,
              B.blendEquationAlpha,
              B.blendSrcAlpha,
              B.blendDstAlpha,
              B.blendColor,
              B.blendAlpha,
              B.premultipliedAlpha,
            ),
        o.setFunc(B.depthFunc),
        o.setTest(B.depthTest),
        o.setMask(B.depthWrite),
        r.setMask(B.colorWrite));
      let At = B.stencilWrite;
      (l.setTest(At),
        At &&
          (l.setMask(B.stencilWriteMask),
          l.setFunc(B.stencilFunc, B.stencilRef, B.stencilFuncMask),
          l.setOp(B.stencilFail, B.stencilZFail, B.stencilZPass)),
        Lt(B.polygonOffset, B.polygonOffsetFactor, B.polygonOffsetUnits),
        B.alphaToCoverage === !0 ? st(i.SAMPLE_ALPHA_TO_COVERAGE) : Mt(i.SAMPLE_ALPHA_TO_COVERAGE));
    }
    function Qt(B) {
      M !== B && (B ? i.frontFace(i.CW) : i.frontFace(i.CCW), (M = B));
    }
    function Ct(B) {
      (B !== W0
        ? (st(i.CULL_FACE), B !== A && (B === Fd ? i.cullFace(i.BACK) : B === q0 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK)))
        : Mt(i.CULL_FACE),
        (A = B));
    }
    function nn(B) {
      B !== k && (P && i.lineWidth(B), (k = B));
    }
    function Lt(B, pt, gt) {
      B ? (st(i.POLYGON_OFFSET_FILL), (U !== pt || C !== gt) && (i.polygonOffset(pt, gt), (U = pt), (C = gt))) : Mt(i.POLYGON_OFFSET_FILL);
    }
    function ue(B) {
      B ? st(i.SCISSOR_TEST) : Mt(i.SCISSOR_TEST);
    }
    function Dn(B) {
      (B === void 0 && (B = i.TEXTURE0 + F - 1), z !== B && (i.activeTexture(B), (z = B)));
    }
    function gn(B, pt, gt) {
      gt === void 0 && (z === null ? (gt = i.TEXTURE0 + F - 1) : (gt = z));
      let At = O[gt];
      (At === void 0 && ((At = { type: void 0, texture: void 0 }), (O[gt] = At)),
        (At.type !== B || At.texture !== pt) &&
          (z !== gt && (i.activeTexture(gt), (z = gt)), i.bindTexture(B, pt || Q[B]), (At.type = B), (At.texture = pt)));
    }
    function $() {
      let B = O[z];
      B !== void 0 && B.type !== void 0 && (i.bindTexture(B.type, null), (B.type = void 0), (B.texture = void 0));
    }
    function E() {
      try {
        i.compressedTexImage2D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function G() {
      try {
        i.compressedTexImage3D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function et() {
      try {
        i.texSubImage2D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function ht() {
      try {
        i.texSubImage3D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function Y() {
      try {
        i.compressedTexSubImage2D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function Ft() {
      try {
        i.compressedTexSubImage3D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function mt() {
      try {
        i.texStorage2D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function $t() {
      try {
        i.texStorage3D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function Dt() {
      try {
        i.texImage2D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function ft() {
      try {
        i.texImage3D(...arguments);
      } catch (B) {
        console.error("THREE.WebGLState:", B);
      }
    }
    function Et(B) {
      It.equals(B) === !1 && (i.scissor(B.x, B.y, B.z, B.w), It.copy(B));
    }
    function Zt(B) {
      Ot.equals(B) === !1 && (i.viewport(B.x, B.y, B.z, B.w), Ot.copy(B));
    }
    function zt(B, pt) {
      let gt = c.get(pt);
      gt === void 0 && ((gt = new WeakMap()), c.set(pt, gt));
      let At = gt.get(B);
      At === void 0 && ((At = i.getUniformBlockIndex(pt, B.name)), gt.set(B, At));
    }
    function _t(B, pt) {
      let At = c.get(pt).get(B);
      a.get(pt) !== At && (i.uniformBlockBinding(pt, At, B.__bindingPointIndex), a.set(pt, At));
    }
    function he() {
      (i.disable(i.BLEND),
        i.disable(i.CULL_FACE),
        i.disable(i.DEPTH_TEST),
        i.disable(i.POLYGON_OFFSET_FILL),
        i.disable(i.SCISSOR_TEST),
        i.disable(i.STENCIL_TEST),
        i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
        i.blendEquation(i.FUNC_ADD),
        i.blendFunc(i.ONE, i.ZERO),
        i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
        i.blendColor(0, 0, 0, 0),
        i.colorMask(!0, !0, !0, !0),
        i.clearColor(0, 0, 0, 0),
        i.depthMask(!0),
        i.depthFunc(i.LESS),
        o.setReversed(!1),
        i.clearDepth(1),
        i.stencilMask(4294967295),
        i.stencilFunc(i.ALWAYS, 0, 4294967295),
        i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
        i.clearStencil(0),
        i.cullFace(i.BACK),
        i.frontFace(i.CCW),
        i.polygonOffset(0, 0),
        i.activeTexture(i.TEXTURE0),
        i.bindFramebuffer(i.FRAMEBUFFER, null),
        i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
        i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
        i.useProgram(null),
        i.lineWidth(1),
        i.scissor(0, 0, i.canvas.width, i.canvas.height),
        i.viewport(0, 0, i.canvas.width, i.canvas.height),
        (u = {}),
        (z = null),
        (O = {}),
        (h = {}),
        (d = new WeakMap()),
        (p = []),
        (m = null),
        (x = !1),
        (g = null),
        (f = null),
        (y = null),
        (v = null),
        (b = null),
        (_ = null),
        (w = null),
        (R = new bt(0, 0, 0)),
        (I = 0),
        (T = !1),
        (M = null),
        (A = null),
        (k = null),
        (U = null),
        (C = null),
        It.set(0, 0, i.canvas.width, i.canvas.height),
        Ot.set(0, 0, i.canvas.width, i.canvas.height),
        r.reset(),
        o.reset(),
        l.reset());
    }
    return {
      buffers: { color: r, depth: o, stencil: l },
      enable: st,
      disable: Mt,
      bindFramebuffer: Kt,
      drawBuffers: Bt,
      useProgram: be,
      setBlending: en,
      setMaterial: oe,
      setFlipSided: Qt,
      setCullFace: Ct,
      setLineWidth: nn,
      setPolygonOffset: Lt,
      setScissorTest: ue,
      activeTexture: Dn,
      bindTexture: gn,
      unbindTexture: $,
      compressedTexImage2D: E,
      compressedTexImage3D: G,
      texImage2D: Dt,
      texImage3D: ft,
      updateUBOMapping: zt,
      uniformBlockBinding: _t,
      texStorage2D: mt,
      texStorage3D: $t,
      texSubImage2D: et,
      texSubImage3D: ht,
      compressedTexSubImage2D: Y,
      compressedTexSubImage3D: Ft,
      scissor: Et,
      viewport: Zt,
      reset: he,
    };
  }
  function iM(i, t, e, n, s, r, o) {
    let l = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null,
      a = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
      c = new Tt(),
      u = new WeakMap(),
      h,
      d = new WeakMap(),
      p = !1;
    try {
      p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function m($, E) {
      return p ? new OffscreenCanvas($, E) : Vo("canvas");
    }
    function x($, E, G) {
      let et = 1,
        ht = gn($);
      if (((ht.width > G || ht.height > G) && (et = G / Math.max(ht.width, ht.height)), et < 1))
        if (
          (typeof HTMLImageElement < "u" && $ instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && $ instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && $ instanceof ImageBitmap) ||
          (typeof VideoFrame < "u" && $ instanceof VideoFrame)
        ) {
          let Y = Math.floor(et * ht.width),
            Ft = Math.floor(et * ht.height);
          h === void 0 && (h = m(Y, Ft));
          let mt = E ? m(Y, Ft) : h;
          return (
            (mt.width = Y),
            (mt.height = Ft),
            mt.getContext("2d").drawImage($, 0, 0, Y, Ft),
            console.warn(
              "THREE.WebGLRenderer: Texture has been resized from (" + ht.width + "x" + ht.height + ") to (" + Y + "x" + Ft + ").",
            ),
            mt
          );
        } else
          return (
            "data" in $ && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ht.width + "x" + ht.height + ")."),
            $
          );
      return $;
    }
    function g($) {
      return $.generateMipmaps;
    }
    function f($) {
      i.generateMipmap($);
    }
    function y($) {
      return $.isWebGLCubeRenderTarget
        ? i.TEXTURE_CUBE_MAP
        : $.isWebGL3DRenderTarget
          ? i.TEXTURE_3D
          : $.isWebGLArrayRenderTarget || $.isCompressedArrayTexture
            ? i.TEXTURE_2D_ARRAY
            : i.TEXTURE_2D;
    }
    function v($, E, G, et, ht = !1) {
      if ($ !== null) {
        if (i[$] !== void 0) return i[$];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + $ + "'");
      }
      let Y = E;
      if (
        (E === i.RED && (G === i.FLOAT && (Y = i.R32F), G === i.HALF_FLOAT && (Y = i.R16F), G === i.UNSIGNED_BYTE && (Y = i.R8)),
        E === i.RED_INTEGER &&
          (G === i.UNSIGNED_BYTE && (Y = i.R8UI),
          G === i.UNSIGNED_SHORT && (Y = i.R16UI),
          G === i.UNSIGNED_INT && (Y = i.R32UI),
          G === i.BYTE && (Y = i.R8I),
          G === i.SHORT && (Y = i.R16I),
          G === i.INT && (Y = i.R32I)),
        E === i.RG && (G === i.FLOAT && (Y = i.RG32F), G === i.HALF_FLOAT && (Y = i.RG16F), G === i.UNSIGNED_BYTE && (Y = i.RG8)),
        E === i.RG_INTEGER &&
          (G === i.UNSIGNED_BYTE && (Y = i.RG8UI),
          G === i.UNSIGNED_SHORT && (Y = i.RG16UI),
          G === i.UNSIGNED_INT && (Y = i.RG32UI),
          G === i.BYTE && (Y = i.RG8I),
          G === i.SHORT && (Y = i.RG16I),
          G === i.INT && (Y = i.RG32I)),
        E === i.RGB_INTEGER &&
          (G === i.UNSIGNED_BYTE && (Y = i.RGB8UI),
          G === i.UNSIGNED_SHORT && (Y = i.RGB16UI),
          G === i.UNSIGNED_INT && (Y = i.RGB32UI),
          G === i.BYTE && (Y = i.RGB8I),
          G === i.SHORT && (Y = i.RGB16I),
          G === i.INT && (Y = i.RGB32I)),
        E === i.RGBA_INTEGER &&
          (G === i.UNSIGNED_BYTE && (Y = i.RGBA8UI),
          G === i.UNSIGNED_SHORT && (Y = i.RGBA16UI),
          G === i.UNSIGNED_INT && (Y = i.RGBA32UI),
          G === i.BYTE && (Y = i.RGBA8I),
          G === i.SHORT && (Y = i.RGBA16I),
          G === i.INT && (Y = i.RGBA32I)),
        E === i.RGB &&
          (G === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), G === i.UNSIGNED_INT_10F_11F_11F_REV && (Y = i.R11F_G11F_B10F)),
        E === i.RGBA)
      ) {
        let Ft = ht ? Ka : ye.getTransfer(et);
        (G === i.FLOAT && (Y = i.RGBA32F),
          G === i.HALF_FLOAT && (Y = i.RGBA16F),
          G === i.UNSIGNED_BYTE && (Y = Ft === De ? i.SRGB8_ALPHA8 : i.RGBA8),
          G === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4),
          G === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1));
      }
      return (
        (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) &&
          t.get("EXT_color_buffer_float"),
        Y
      );
    }
    function b($, E) {
      let G;
      return (
        $
          ? E === null || E === wr || E === ta
            ? (G = i.DEPTH24_STENCIL8)
            : E === $i
              ? (G = i.DEPTH32F_STENCIL8)
              : E === Yo &&
                ((G = i.DEPTH24_STENCIL8),
                console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment."))
          : E === null || E === wr || E === ta
            ? (G = i.DEPTH_COMPONENT24)
            : E === $i
              ? (G = i.DEPTH_COMPONENT32F)
              : E === Yo && (G = i.DEPTH_COMPONENT16),
        G
      );
    }
    function _($, E) {
      return g($) === !0 || ($.isFramebufferTexture && $.minFilter !== Bn && $.minFilter !== Sn)
        ? Math.log2(Math.max(E.width, E.height)) + 1
        : $.mipmaps !== void 0 && $.mipmaps.length > 0
          ? $.mipmaps.length
          : $.isCompressedTexture && Array.isArray($.image)
            ? E.mipmaps.length
            : 1;
    }
    function w($) {
      let E = $.target;
      (E.removeEventListener("dispose", w), I(E), E.isVideoTexture && u.delete(E));
    }
    function R($) {
      let E = $.target;
      (E.removeEventListener("dispose", R), M(E));
    }
    function I($) {
      let E = n.get($);
      if (E.__webglInit === void 0) return;
      let G = $.source,
        et = d.get(G);
      if (et) {
        let ht = et[E.__cacheKey];
        (ht.usedTimes--, ht.usedTimes === 0 && T($), Object.keys(et).length === 0 && d.delete(G));
      }
      n.remove($);
    }
    function T($) {
      let E = n.get($);
      i.deleteTexture(E.__webglTexture);
      let G = $.source,
        et = d.get(G);
      (delete et[E.__cacheKey], o.memory.textures--);
    }
    function M($) {
      let E = n.get($);
      if (($.depthTexture && ($.depthTexture.dispose(), n.remove($.depthTexture)), $.isWebGLCubeRenderTarget))
        for (let et = 0; et < 6; et++) {
          if (Array.isArray(E.__webglFramebuffer[et]))
            for (let ht = 0; ht < E.__webglFramebuffer[et].length; ht++) i.deleteFramebuffer(E.__webglFramebuffer[et][ht]);
          else i.deleteFramebuffer(E.__webglFramebuffer[et]);
          E.__webglDepthbuffer && i.deleteRenderbuffer(E.__webglDepthbuffer[et]);
        }
      else {
        if (Array.isArray(E.__webglFramebuffer))
          for (let et = 0; et < E.__webglFramebuffer.length; et++) i.deleteFramebuffer(E.__webglFramebuffer[et]);
        else i.deleteFramebuffer(E.__webglFramebuffer);
        if (
          (E.__webglDepthbuffer && i.deleteRenderbuffer(E.__webglDepthbuffer),
          E.__webglMultisampledFramebuffer && i.deleteFramebuffer(E.__webglMultisampledFramebuffer),
          E.__webglColorRenderbuffer)
        )
          for (let et = 0; et < E.__webglColorRenderbuffer.length; et++)
            E.__webglColorRenderbuffer[et] && i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);
        E.__webglDepthRenderbuffer && i.deleteRenderbuffer(E.__webglDepthRenderbuffer);
      }
      let G = $.textures;
      for (let et = 0, ht = G.length; et < ht; et++) {
        let Y = n.get(G[et]);
        (Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), o.memory.textures--), n.remove(G[et]));
      }
      n.remove($);
    }
    let A = 0;
    function k() {
      A = 0;
    }
    function U() {
      let $ = A;
      return (
        $ >= s.maxTextures &&
          console.warn("THREE.WebGLTextures: Trying to use " + $ + " texture units while this GPU supports only " + s.maxTextures),
        (A += 1),
        $
      );
    }
    function C($) {
      let E = [];
      return (
        E.push($.wrapS),
        E.push($.wrapT),
        E.push($.wrapR || 0),
        E.push($.magFilter),
        E.push($.minFilter),
        E.push($.anisotropy),
        E.push($.internalFormat),
        E.push($.format),
        E.push($.type),
        E.push($.generateMipmaps),
        E.push($.premultiplyAlpha),
        E.push($.flipY),
        E.push($.unpackAlignment),
        E.push($.colorSpace),
        E.join()
      );
    }
    function F($, E) {
      let G = n.get($);
      if (
        ($.isVideoTexture && ue($),
        $.isRenderTargetTexture === !1 && $.isExternalTexture !== !0 && $.version > 0 && G.__version !== $.version)
      ) {
        let et = $.image;
        if (et === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else if (et.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        else {
          Q(G, $, E);
          return;
        }
      } else $.isExternalTexture && (G.__webglTexture = $.sourceTexture ? $.sourceTexture : null);
      e.bindTexture(i.TEXTURE_2D, G.__webglTexture, i.TEXTURE0 + E);
    }
    function P($, E) {
      let G = n.get($);
      if ($.isRenderTargetTexture === !1 && $.version > 0 && G.__version !== $.version) {
        Q(G, $, E);
        return;
      }
      e.bindTexture(i.TEXTURE_2D_ARRAY, G.__webglTexture, i.TEXTURE0 + E);
    }
    function H($, E) {
      let G = n.get($);
      if ($.isRenderTargetTexture === !1 && $.version > 0 && G.__version !== $.version) {
        Q(G, $, E);
        return;
      }
      e.bindTexture(i.TEXTURE_3D, G.__webglTexture, i.TEXTURE0 + E);
    }
    function L($, E) {
      let G = n.get($);
      if ($.version > 0 && G.__version !== $.version) {
        st(G, $, E);
        return;
      }
      e.bindTexture(i.TEXTURE_CUBE_MAP, G.__webglTexture, i.TEXTURE0 + E);
    }
    let z = { [Pi]: i.REPEAT, [ss]: i.CLAMP_TO_EDGE, [Ho]: i.MIRRORED_REPEAT },
      O = {
        [Bn]: i.NEAREST,
        [dh]: i.NEAREST_MIPMAP_NEAREST,
        [so]: i.NEAREST_MIPMAP_LINEAR,
        [Sn]: i.LINEAR,
        [Qo]: i.LINEAR_MIPMAP_NEAREST,
        [ti]: i.LINEAR_MIPMAP_LINEAR,
      },
      q = { [Im]: i.NEVER, [Dm]: i.ALWAYS, [Um]: i.LESS, [Yd]: i.LEQUAL, [Pm]: i.EQUAL, [$m]: i.GEQUAL, [Cm]: i.GREATER, [Lm]: i.NOTEQUAL };
    function it($, E) {
      if (
        (E.type === $i &&
          t.has("OES_texture_float_linear") === !1 &&
          (E.magFilter === Sn ||
            E.magFilter === Qo ||
            E.magFilter === so ||
            E.magFilter === ti ||
            E.minFilter === Sn ||
            E.minFilter === Qo ||
            E.minFilter === so ||
            E.minFilter === ti) &&
          console.warn(
            "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
          ),
        i.texParameteri($, i.TEXTURE_WRAP_S, z[E.wrapS]),
        i.texParameteri($, i.TEXTURE_WRAP_T, z[E.wrapT]),
        ($ === i.TEXTURE_3D || $ === i.TEXTURE_2D_ARRAY) && i.texParameteri($, i.TEXTURE_WRAP_R, z[E.wrapR]),
        i.texParameteri($, i.TEXTURE_MAG_FILTER, O[E.magFilter]),
        i.texParameteri($, i.TEXTURE_MIN_FILTER, O[E.minFilter]),
        E.compareFunction &&
          (i.texParameteri($, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
          i.texParameteri($, i.TEXTURE_COMPARE_FUNC, q[E.compareFunction])),
        t.has("EXT_texture_filter_anisotropic") === !0)
      ) {
        if (E.magFilter === Bn || (E.minFilter !== so && E.minFilter !== ti) || (E.type === $i && t.has("OES_texture_float_linear") === !1))
          return;
        if (E.anisotropy > 1 || n.get(E).__currentAnisotropy) {
          let G = t.get("EXT_texture_filter_anisotropic");
          (i.texParameterf($, G.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(E.anisotropy, s.getMaxAnisotropy())),
            (n.get(E).__currentAnisotropy = E.anisotropy));
        }
      }
    }
    function It($, E) {
      let G = !1;
      $.__webglInit === void 0 && (($.__webglInit = !0), E.addEventListener("dispose", w));
      let et = E.source,
        ht = d.get(et);
      ht === void 0 && ((ht = {}), d.set(et, ht));
      let Y = C(E);
      if (Y !== $.__cacheKey) {
        (ht[Y] === void 0 && ((ht[Y] = { texture: i.createTexture(), usedTimes: 0 }), o.memory.textures++, (G = !0)), ht[Y].usedTimes++);
        let Ft = ht[$.__cacheKey];
        (Ft !== void 0 && (ht[$.__cacheKey].usedTimes--, Ft.usedTimes === 0 && T(E)),
          ($.__cacheKey = Y),
          ($.__webglTexture = ht[Y].texture));
      }
      return G;
    }
    function Ot($, E, G) {
      return Math.floor(Math.floor($ / G) / E);
    }
    function Ht($, E, G, et) {
      let Y = $.updateRanges;
      if (Y.length === 0) e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, E.width, E.height, G, et, E.data);
      else {
        Y.sort((ft, Et) => ft.start - Et.start);
        let Ft = 0;
        for (let ft = 1; ft < Y.length; ft++) {
          let Et = Y[Ft],
            Zt = Y[ft],
            zt = Et.start + Et.count,
            _t = Ot(Zt.start, E.width, 4),
            he = Ot(Et.start, E.width, 4);
          Zt.start <= zt + 1 && _t === he && Ot(Zt.start + Zt.count - 1, E.width, 4) === _t
            ? (Et.count = Math.max(Et.count, Zt.start + Zt.count - Et.start))
            : (++Ft, (Y[Ft] = Zt));
        }
        Y.length = Ft + 1;
        let mt = i.getParameter(i.UNPACK_ROW_LENGTH),
          $t = i.getParameter(i.UNPACK_SKIP_PIXELS),
          Dt = i.getParameter(i.UNPACK_SKIP_ROWS);
        i.pixelStorei(i.UNPACK_ROW_LENGTH, E.width);
        for (let ft = 0, Et = Y.length; ft < Et; ft++) {
          let Zt = Y[ft],
            zt = Math.floor(Zt.start / 4),
            _t = Math.ceil(Zt.count / 4),
            he = zt % E.width,
            B = Math.floor(zt / E.width),
            pt = _t,
            gt = 1;
          (i.pixelStorei(i.UNPACK_SKIP_PIXELS, he),
            i.pixelStorei(i.UNPACK_SKIP_ROWS, B),
            e.texSubImage2D(i.TEXTURE_2D, 0, he, B, pt, gt, G, et, E.data));
        }
        ($.clearUpdateRanges(),
          i.pixelStorei(i.UNPACK_ROW_LENGTH, mt),
          i.pixelStorei(i.UNPACK_SKIP_PIXELS, $t),
          i.pixelStorei(i.UNPACK_SKIP_ROWS, Dt));
      }
    }
    function Q($, E, G) {
      let et = i.TEXTURE_2D;
      ((E.isDataArrayTexture || E.isCompressedArrayTexture) && (et = i.TEXTURE_2D_ARRAY), E.isData3DTexture && (et = i.TEXTURE_3D));
      let ht = It($, E),
        Y = E.source;
      e.bindTexture(et, $.__webglTexture, i.TEXTURE0 + G);
      let Ft = n.get(Y);
      if (Y.version !== Ft.__version || ht === !0) {
        e.activeTexture(i.TEXTURE0 + G);
        let mt = ye.getPrimaries(ye.workingColorSpace),
          $t = E.colorSpace === Qs ? null : ye.getPrimaries(E.colorSpace),
          Dt = E.colorSpace === Qs || mt === $t ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, E.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, E.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, E.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Dt));
        let ft = x(E.image, !1, s.maxTextureSize);
        ft = Dn(E, ft);
        let Et = r.convert(E.format, E.colorSpace),
          Zt = r.convert(E.type),
          zt = v(E.internalFormat, Et, Zt, E.colorSpace, E.isVideoTexture);
        it(et, E);
        let _t,
          he = E.mipmaps,
          B = E.isVideoTexture !== !0,
          pt = Ft.__version === void 0 || ht === !0,
          gt = Y.dataReady,
          At = _(E, ft);
        if (E.isDepthTexture)
          ((zt = b(E.format === ea, E.type)),
            pt &&
              (B
                ? e.texStorage2D(i.TEXTURE_2D, 1, zt, ft.width, ft.height)
                : e.texImage2D(i.TEXTURE_2D, 0, zt, ft.width, ft.height, 0, Et, Zt, null)));
        else if (E.isDataTexture)
          if (he.length > 0) {
            B && pt && e.texStorage2D(i.TEXTURE_2D, At, zt, he[0].width, he[0].height);
            for (let ut = 0, at = he.length; ut < at; ut++)
              ((_t = he[ut]),
                B
                  ? gt && e.texSubImage2D(i.TEXTURE_2D, ut, 0, 0, _t.width, _t.height, Et, Zt, _t.data)
                  : e.texImage2D(i.TEXTURE_2D, ut, zt, _t.width, _t.height, 0, Et, Zt, _t.data));
            E.generateMipmaps = !1;
          } else
            B
              ? (pt && e.texStorage2D(i.TEXTURE_2D, At, zt, ft.width, ft.height), gt && Ht(E, ft, Et, Zt))
              : e.texImage2D(i.TEXTURE_2D, 0, zt, ft.width, ft.height, 0, Et, Zt, ft.data);
        else if (E.isCompressedTexture)
          if (E.isCompressedArrayTexture) {
            B && pt && e.texStorage3D(i.TEXTURE_2D_ARRAY, At, zt, he[0].width, he[0].height, ft.depth);
            for (let ut = 0, at = he.length; ut < at; ut++)
              if (((_t = he[ut]), E.format !== bi))
                if (Et !== null)
                  if (B) {
                    if (gt)
                      if (E.layerUpdates.size > 0) {
                        let Pt = cf(_t.width, _t.height, E.format, E.type);
                        for (let ie of E.layerUpdates) {
                          let Oe = _t.data.subarray((ie * Pt) / _t.data.BYTES_PER_ELEMENT, ((ie + 1) * Pt) / _t.data.BYTES_PER_ELEMENT);
                          e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ut, 0, 0, ie, _t.width, _t.height, 1, Et, Oe);
                        }
                        E.clearLayerUpdates();
                      } else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ut, 0, 0, 0, _t.width, _t.height, ft.depth, Et, _t.data);
                  } else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, ut, zt, _t.width, _t.height, ft.depth, 0, _t.data, 0, 0);
                else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
              else
                B
                  ? gt && e.texSubImage3D(i.TEXTURE_2D_ARRAY, ut, 0, 0, 0, _t.width, _t.height, ft.depth, Et, Zt, _t.data)
                  : e.texImage3D(i.TEXTURE_2D_ARRAY, ut, zt, _t.width, _t.height, ft.depth, 0, Et, Zt, _t.data);
          } else {
            B && pt && e.texStorage2D(i.TEXTURE_2D, At, zt, he[0].width, he[0].height);
            for (let ut = 0, at = he.length; ut < at; ut++)
              ((_t = he[ut]),
                E.format !== bi
                  ? Et !== null
                    ? B
                      ? gt && e.compressedTexSubImage2D(i.TEXTURE_2D, ut, 0, 0, _t.width, _t.height, Et, _t.data)
                      : e.compressedTexImage2D(i.TEXTURE_2D, ut, zt, _t.width, _t.height, 0, _t.data)
                    : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()")
                  : B
                    ? gt && e.texSubImage2D(i.TEXTURE_2D, ut, 0, 0, _t.width, _t.height, Et, Zt, _t.data)
                    : e.texImage2D(i.TEXTURE_2D, ut, zt, _t.width, _t.height, 0, Et, Zt, _t.data));
          }
        else if (E.isDataArrayTexture)
          if (B) {
            if ((pt && e.texStorage3D(i.TEXTURE_2D_ARRAY, At, zt, ft.width, ft.height, ft.depth), gt))
              if (E.layerUpdates.size > 0) {
                let ut = cf(ft.width, ft.height, E.format, E.type);
                for (let at of E.layerUpdates) {
                  let Pt = ft.data.subarray((at * ut) / ft.data.BYTES_PER_ELEMENT, ((at + 1) * ut) / ft.data.BYTES_PER_ELEMENT);
                  e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, at, ft.width, ft.height, 1, Et, Zt, Pt);
                }
                E.clearLayerUpdates();
              } else e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ft.width, ft.height, ft.depth, Et, Zt, ft.data);
          } else e.texImage3D(i.TEXTURE_2D_ARRAY, 0, zt, ft.width, ft.height, ft.depth, 0, Et, Zt, ft.data);
        else if (E.isData3DTexture)
          B
            ? (pt && e.texStorage3D(i.TEXTURE_3D, At, zt, ft.width, ft.height, ft.depth),
              gt && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ft.width, ft.height, ft.depth, Et, Zt, ft.data))
            : e.texImage3D(i.TEXTURE_3D, 0, zt, ft.width, ft.height, ft.depth, 0, Et, Zt, ft.data);
        else if (E.isFramebufferTexture) {
          if (pt)
            if (B) e.texStorage2D(i.TEXTURE_2D, At, zt, ft.width, ft.height);
            else {
              let ut = ft.width,
                at = ft.height;
              for (let Pt = 0; Pt < At; Pt++) (e.texImage2D(i.TEXTURE_2D, Pt, zt, ut, at, 0, Et, Zt, null), (ut >>= 1), (at >>= 1));
            }
        } else if (he.length > 0) {
          if (B && pt) {
            let ut = gn(he[0]);
            e.texStorage2D(i.TEXTURE_2D, At, zt, ut.width, ut.height);
          }
          for (let ut = 0, at = he.length; ut < at; ut++)
            ((_t = he[ut]), B ? gt && e.texSubImage2D(i.TEXTURE_2D, ut, 0, 0, Et, Zt, _t) : e.texImage2D(i.TEXTURE_2D, ut, zt, Et, Zt, _t));
          E.generateMipmaps = !1;
        } else if (B) {
          if (pt) {
            let ut = gn(ft);
            e.texStorage2D(i.TEXTURE_2D, At, zt, ut.width, ut.height);
          }
          gt && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Et, Zt, ft);
        } else e.texImage2D(i.TEXTURE_2D, 0, zt, Et, Zt, ft);
        (g(E) && f(et), (Ft.__version = Y.version), E.onUpdate && E.onUpdate(E));
      }
      $.__version = E.version;
    }
    function st($, E, G) {
      if (E.image.length !== 6) return;
      let et = It($, E),
        ht = E.source;
      e.bindTexture(i.TEXTURE_CUBE_MAP, $.__webglTexture, i.TEXTURE0 + G);
      let Y = n.get(ht);
      if (ht.version !== Y.__version || et === !0) {
        e.activeTexture(i.TEXTURE0 + G);
        let Ft = ye.getPrimaries(ye.workingColorSpace),
          mt = E.colorSpace === Qs ? null : ye.getPrimaries(E.colorSpace),
          $t = E.colorSpace === Qs || Ft === mt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, E.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, E.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, E.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, $t));
        let Dt = E.isCompressedTexture || E.image[0].isCompressedTexture,
          ft = E.image[0] && E.image[0].isDataTexture,
          Et = [];
        for (let at = 0; at < 6; at++)
          (!Dt && !ft ? (Et[at] = x(E.image[at], !0, s.maxCubemapSize)) : (Et[at] = ft ? E.image[at].image : E.image[at]),
            (Et[at] = Dn(E, Et[at])));
        let Zt = Et[0],
          zt = r.convert(E.format, E.colorSpace),
          _t = r.convert(E.type),
          he = v(E.internalFormat, zt, _t, E.colorSpace),
          B = E.isVideoTexture !== !0,
          pt = Y.__version === void 0 || et === !0,
          gt = ht.dataReady,
          At = _(E, Zt);
        it(i.TEXTURE_CUBE_MAP, E);
        let ut;
        if (Dt) {
          B && pt && e.texStorage2D(i.TEXTURE_CUBE_MAP, At, he, Zt.width, Zt.height);
          for (let at = 0; at < 6; at++) {
            ut = Et[at].mipmaps;
            for (let Pt = 0; Pt < ut.length; Pt++) {
              let ie = ut[Pt];
              E.format !== bi
                ? zt !== null
                  ? B
                    ? gt && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt, 0, 0, ie.width, ie.height, zt, ie.data)
                    : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt, he, ie.width, ie.height, 0, ie.data)
                  : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()")
                : B
                  ? gt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt, 0, 0, ie.width, ie.height, zt, _t, ie.data)
                  : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt, he, ie.width, ie.height, 0, zt, _t, ie.data);
            }
          }
        } else {
          if (((ut = E.mipmaps), B && pt)) {
            ut.length > 0 && At++;
            let at = gn(Et[0]);
            e.texStorage2D(i.TEXTURE_CUBE_MAP, At, he, at.width, at.height);
          }
          for (let at = 0; at < 6; at++)
            if (ft) {
              B
                ? gt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, 0, 0, 0, Et[at].width, Et[at].height, zt, _t, Et[at].data)
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, 0, he, Et[at].width, Et[at].height, 0, zt, _t, Et[at].data);
              for (let Pt = 0; Pt < ut.length; Pt++) {
                let Oe = ut[Pt].image[at].image;
                B
                  ? gt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt + 1, 0, 0, Oe.width, Oe.height, zt, _t, Oe.data)
                  : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt + 1, he, Oe.width, Oe.height, 0, zt, _t, Oe.data);
              }
            } else {
              B
                ? gt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, 0, 0, 0, zt, _t, Et[at])
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, 0, he, zt, _t, Et[at]);
              for (let Pt = 0; Pt < ut.length; Pt++) {
                let ie = ut[Pt];
                B
                  ? gt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt + 1, 0, 0, zt, _t, ie.image[at])
                  : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + at, Pt + 1, he, zt, _t, ie.image[at]);
              }
            }
        }
        (g(E) && f(i.TEXTURE_CUBE_MAP), (Y.__version = ht.version), E.onUpdate && E.onUpdate(E));
      }
      $.__version = E.version;
    }
    function Mt($, E, G, et, ht, Y) {
      let Ft = r.convert(G.format, G.colorSpace),
        mt = r.convert(G.type),
        $t = v(G.internalFormat, Ft, mt, G.colorSpace),
        Dt = n.get(E),
        ft = n.get(G);
      if (((ft.__renderTarget = E), !Dt.__hasExternalTextures)) {
        let Et = Math.max(1, E.width >> Y),
          Zt = Math.max(1, E.height >> Y);
        ht === i.TEXTURE_3D || ht === i.TEXTURE_2D_ARRAY
          ? e.texImage3D(ht, Y, $t, Et, Zt, E.depth, 0, Ft, mt, null)
          : e.texImage2D(ht, Y, $t, Et, Zt, 0, Ft, mt, null);
      }
      (e.bindFramebuffer(i.FRAMEBUFFER, $),
        Lt(E)
          ? l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, et, ht, ft.__webglTexture, 0, nn(E))
          : (ht === i.TEXTURE_2D || (ht >= i.TEXTURE_CUBE_MAP_POSITIVE_X && ht <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
            i.framebufferTexture2D(i.FRAMEBUFFER, et, ht, ft.__webglTexture, Y),
        e.bindFramebuffer(i.FRAMEBUFFER, null));
    }
    function Kt($, E, G) {
      if ((i.bindRenderbuffer(i.RENDERBUFFER, $), E.depthBuffer)) {
        let et = E.depthTexture,
          ht = et && et.isDepthTexture ? et.type : null,
          Y = b(E.stencilBuffer, ht),
          Ft = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          mt = nn(E);
        (Lt(E)
          ? l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, mt, Y, E.width, E.height)
          : G
            ? i.renderbufferStorageMultisample(i.RENDERBUFFER, mt, Y, E.width, E.height)
            : i.renderbufferStorage(i.RENDERBUFFER, Y, E.width, E.height),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, Ft, i.RENDERBUFFER, $));
      } else {
        let et = E.textures;
        for (let ht = 0; ht < et.length; ht++) {
          let Y = et[ht],
            Ft = r.convert(Y.format, Y.colorSpace),
            mt = r.convert(Y.type),
            $t = v(Y.internalFormat, Ft, mt, Y.colorSpace),
            Dt = nn(E);
          G && Lt(E) === !1
            ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Dt, $t, E.width, E.height)
            : Lt(E)
              ? l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Dt, $t, E.width, E.height)
              : i.renderbufferStorage(i.RENDERBUFFER, $t, E.width, E.height);
        }
      }
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    function Bt($, E) {
      if (E && E.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if ((e.bindFramebuffer(i.FRAMEBUFFER, $), !(E.depthTexture && E.depthTexture.isDepthTexture)))
        throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      let et = n.get(E.depthTexture);
      ((et.__renderTarget = E),
        (!et.__webglTexture || E.depthTexture.image.width !== E.width || E.depthTexture.image.height !== E.height) &&
          ((E.depthTexture.image.width = E.width), (E.depthTexture.image.height = E.height), (E.depthTexture.needsUpdate = !0)),
        F(E.depthTexture, 0));
      let ht = et.__webglTexture,
        Y = nn(E);
      if (E.depthTexture.format === Bo)
        Lt(E)
          ? l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ht, 0, Y)
          : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ht, 0);
      else if (E.depthTexture.format === ea)
        Lt(E)
          ? l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ht, 0, Y)
          : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ht, 0);
      else throw new Error("Unknown depthTexture format");
    }
    function be($) {
      let E = n.get($),
        G = $.isWebGLCubeRenderTarget === !0;
      if (E.__boundDepthTexture !== $.depthTexture) {
        let et = $.depthTexture;
        if ((E.__depthDisposeCallback && E.__depthDisposeCallback(), et)) {
          let ht = () => {
            (delete E.__boundDepthTexture, delete E.__depthDisposeCallback, et.removeEventListener("dispose", ht));
          };
          (et.addEventListener("dispose", ht), (E.__depthDisposeCallback = ht));
        }
        E.__boundDepthTexture = et;
      }
      if ($.depthTexture && !E.__autoAllocateDepthBuffer) {
        if (G) throw new Error("target.depthTexture not supported in Cube render targets");
        let et = $.texture.mipmaps;
        et && et.length > 0 ? Bt(E.__webglFramebuffer[0], $) : Bt(E.__webglFramebuffer, $);
      } else if (G) {
        E.__webglDepthbuffer = [];
        for (let et = 0; et < 6; et++)
          if ((e.bindFramebuffer(i.FRAMEBUFFER, E.__webglFramebuffer[et]), E.__webglDepthbuffer[et] === void 0))
            ((E.__webglDepthbuffer[et] = i.createRenderbuffer()), Kt(E.__webglDepthbuffer[et], $, !1));
          else {
            let ht = $.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
              Y = E.__webglDepthbuffer[et];
            (i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, ht, i.RENDERBUFFER, Y));
          }
      } else {
        let et = $.texture.mipmaps;
        if (
          (et && et.length > 0
            ? e.bindFramebuffer(i.FRAMEBUFFER, E.__webglFramebuffer[0])
            : e.bindFramebuffer(i.FRAMEBUFFER, E.__webglFramebuffer),
          E.__webglDepthbuffer === void 0)
        )
          ((E.__webglDepthbuffer = i.createRenderbuffer()), Kt(E.__webglDepthbuffer, $, !1));
        else {
          let ht = $.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            Y = E.__webglDepthbuffer;
          (i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, ht, i.RENDERBUFFER, Y));
        }
      }
      e.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function Xn($, E, G) {
      let et = n.get($);
      (E !== void 0 && Mt(et.__webglFramebuffer, $, $.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), G !== void 0 && be($));
    }
    function N($) {
      let E = $.texture,
        G = n.get($),
        et = n.get(E);
      $.addEventListener("dispose", R);
      let ht = $.textures,
        Y = $.isWebGLCubeRenderTarget === !0,
        Ft = ht.length > 1;
      if (
        (Ft || (et.__webglTexture === void 0 && (et.__webglTexture = i.createTexture()), (et.__version = E.version), o.memory.textures++),
        Y)
      ) {
        G.__webglFramebuffer = [];
        for (let mt = 0; mt < 6; mt++)
          if (E.mipmaps && E.mipmaps.length > 0) {
            G.__webglFramebuffer[mt] = [];
            for (let $t = 0; $t < E.mipmaps.length; $t++) G.__webglFramebuffer[mt][$t] = i.createFramebuffer();
          } else G.__webglFramebuffer[mt] = i.createFramebuffer();
      } else {
        if (E.mipmaps && E.mipmaps.length > 0) {
          G.__webglFramebuffer = [];
          for (let mt = 0; mt < E.mipmaps.length; mt++) G.__webglFramebuffer[mt] = i.createFramebuffer();
        } else G.__webglFramebuffer = i.createFramebuffer();
        if (Ft)
          for (let mt = 0, $t = ht.length; mt < $t; mt++) {
            let Dt = n.get(ht[mt]);
            Dt.__webglTexture === void 0 && ((Dt.__webglTexture = i.createTexture()), o.memory.textures++);
          }
        if ($.samples > 0 && Lt($) === !1) {
          ((G.__webglMultisampledFramebuffer = i.createFramebuffer()),
            (G.__webglColorRenderbuffer = []),
            e.bindFramebuffer(i.FRAMEBUFFER, G.__webglMultisampledFramebuffer));
          for (let mt = 0; mt < ht.length; mt++) {
            let $t = ht[mt];
            ((G.__webglColorRenderbuffer[mt] = i.createRenderbuffer()), i.bindRenderbuffer(i.RENDERBUFFER, G.__webglColorRenderbuffer[mt]));
            let Dt = r.convert($t.format, $t.colorSpace),
              ft = r.convert($t.type),
              Et = v($t.internalFormat, Dt, ft, $t.colorSpace, $.isXRRenderTarget === !0),
              Zt = nn($);
            (i.renderbufferStorageMultisample(i.RENDERBUFFER, Zt, Et, $.width, $.height),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + mt, i.RENDERBUFFER, G.__webglColorRenderbuffer[mt]));
          }
          (i.bindRenderbuffer(i.RENDERBUFFER, null),
            $.depthBuffer && ((G.__webglDepthRenderbuffer = i.createRenderbuffer()), Kt(G.__webglDepthRenderbuffer, $, !0)),
            e.bindFramebuffer(i.FRAMEBUFFER, null));
        }
      }
      if (Y) {
        (e.bindTexture(i.TEXTURE_CUBE_MAP, et.__webglTexture), it(i.TEXTURE_CUBE_MAP, E));
        for (let mt = 0; mt < 6; mt++)
          if (E.mipmaps && E.mipmaps.length > 0)
            for (let $t = 0; $t < E.mipmaps.length; $t++)
              Mt(G.__webglFramebuffer[mt][$t], $, E, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + mt, $t);
          else Mt(G.__webglFramebuffer[mt], $, E, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + mt, 0);
        (g(E) && f(i.TEXTURE_CUBE_MAP), e.unbindTexture());
      } else if (Ft) {
        for (let mt = 0, $t = ht.length; mt < $t; mt++) {
          let Dt = ht[mt],
            ft = n.get(Dt),
            Et = i.TEXTURE_2D;
          (($.isWebGL3DRenderTarget || $.isWebGLArrayRenderTarget) && (Et = $.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
            e.bindTexture(Et, ft.__webglTexture),
            it(Et, Dt),
            Mt(G.__webglFramebuffer, $, Dt, i.COLOR_ATTACHMENT0 + mt, Et, 0),
            g(Dt) && f(Et));
        }
        e.unbindTexture();
      } else {
        let mt = i.TEXTURE_2D;
        if (
          (($.isWebGL3DRenderTarget || $.isWebGLArrayRenderTarget) && (mt = $.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          e.bindTexture(mt, et.__webglTexture),
          it(mt, E),
          E.mipmaps && E.mipmaps.length > 0)
        )
          for (let $t = 0; $t < E.mipmaps.length; $t++) Mt(G.__webglFramebuffer[$t], $, E, i.COLOR_ATTACHMENT0, mt, $t);
        else Mt(G.__webglFramebuffer, $, E, i.COLOR_ATTACHMENT0, mt, 0);
        (g(E) && f(mt), e.unbindTexture());
      }
      $.depthBuffer && be($);
    }
    function en($) {
      let E = $.textures;
      for (let G = 0, et = E.length; G < et; G++) {
        let ht = E[G];
        if (g(ht)) {
          let Y = y($),
            Ft = n.get(ht).__webglTexture;
          (e.bindTexture(Y, Ft), f(Y), e.unbindTexture());
        }
      }
    }
    let oe = [],
      Qt = [];
    function Ct($) {
      if ($.samples > 0) {
        if (Lt($) === !1) {
          let E = $.textures,
            G = $.width,
            et = $.height,
            ht = i.COLOR_BUFFER_BIT,
            Y = $.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            Ft = n.get($),
            mt = E.length > 1;
          if (mt)
            for (let Dt = 0; Dt < E.length; Dt++)
              (e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglMultisampledFramebuffer),
                i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Dt, i.RENDERBUFFER, null),
                e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglFramebuffer),
                i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Dt, i.TEXTURE_2D, null, 0));
          e.bindFramebuffer(i.READ_FRAMEBUFFER, Ft.__webglMultisampledFramebuffer);
          let $t = $.texture.mipmaps;
          $t && $t.length > 0
            ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ft.__webglFramebuffer[0])
            : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ft.__webglFramebuffer);
          for (let Dt = 0; Dt < E.length; Dt++) {
            if (
              ($.resolveDepthBuffer &&
                ($.depthBuffer && (ht |= i.DEPTH_BUFFER_BIT), $.stencilBuffer && $.resolveStencilBuffer && (ht |= i.STENCIL_BUFFER_BIT)),
              mt)
            ) {
              i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Ft.__webglColorRenderbuffer[Dt]);
              let ft = n.get(E[Dt]).__webglTexture;
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ft, 0);
            }
            (i.blitFramebuffer(0, 0, G, et, 0, 0, G, et, ht, i.NEAREST),
              a === !0 &&
                ((oe.length = 0),
                (Qt.length = 0),
                oe.push(i.COLOR_ATTACHMENT0 + Dt),
                $.depthBuffer && $.resolveDepthBuffer === !1 && (oe.push(Y), Qt.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, Qt)),
                i.invalidateFramebuffer(i.READ_FRAMEBUFFER, oe)));
          }
          if ((e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), mt))
            for (let Dt = 0; Dt < E.length; Dt++) {
              (e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglMultisampledFramebuffer),
                i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Dt, i.RENDERBUFFER, Ft.__webglColorRenderbuffer[Dt]));
              let ft = n.get(E[Dt]).__webglTexture;
              (e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglFramebuffer),
                i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Dt, i.TEXTURE_2D, ft, 0));
            }
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ft.__webglMultisampledFramebuffer);
        } else if ($.depthBuffer && $.resolveDepthBuffer === !1 && a) {
          let E = $.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
          i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [E]);
        }
      }
    }
    function nn($) {
      return Math.min(s.maxSamples, $.samples);
    }
    function Lt($) {
      let E = n.get($);
      return $.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && E.__useRenderToTexture !== !1;
    }
    function ue($) {
      let E = o.render.frame;
      u.get($) !== E && (u.set($, E), $.update());
    }
    function Dn($, E) {
      let G = $.colorSpace,
        et = $.format,
        ht = $.type;
      return (
        $.isCompressedTexture === !0 ||
          $.isVideoTexture === !0 ||
          (G !== Rn &&
            G !== Qs &&
            (ye.getTransfer(G) === De
              ? (et !== bi || ht !== vi) &&
                console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
              : console.error("THREE.WebGLTextures: Unsupported texture color space:", G))),
        E
      );
    }
    function gn($) {
      return (
        typeof HTMLImageElement < "u" && $ instanceof HTMLImageElement
          ? ((c.width = $.naturalWidth || $.width), (c.height = $.naturalHeight || $.height))
          : typeof VideoFrame < "u" && $ instanceof VideoFrame
            ? ((c.width = $.displayWidth), (c.height = $.displayHeight))
            : ((c.width = $.width), (c.height = $.height)),
        c
      );
    }
    ((this.allocateTextureUnit = U),
      (this.resetTextureUnits = k),
      (this.setTexture2D = F),
      (this.setTexture2DArray = P),
      (this.setTexture3D = H),
      (this.setTextureCube = L),
      (this.rebindTextures = Xn),
      (this.setupRenderTarget = N),
      (this.updateRenderTargetMipmap = en),
      (this.updateMultisampleRenderTarget = Ct),
      (this.setupDepthRenderbuffer = be),
      (this.setupFrameBufferTexture = Mt),
      (this.useMultisampledRTT = Lt));
  }
  function sM(i, t) {
    function e(n, s = Qs) {
      let r,
        o = ye.getTransfer(s);
      if (n === vi) return i.UNSIGNED_BYTE;
      if (n === ph) return i.UNSIGNED_SHORT_4_4_4_4;
      if (n === mh) return i.UNSIGNED_SHORT_5_5_5_1;
      if (n === Gd) return i.UNSIGNED_INT_5_9_9_9_REV;
      if (n === jd) return i.UNSIGNED_INT_10F_11F_11F_REV;
      if (n === Xd) return i.BYTE;
      if (n === Jd) return i.SHORT;
      if (n === Yo) return i.UNSIGNED_SHORT;
      if (n === fh) return i.INT;
      if (n === wr) return i.UNSIGNED_INT;
      if (n === $i) return i.FLOAT;
      if (n === us) return i.HALF_FLOAT;
      if (n === Kd) return i.ALPHA;
      if (n === Wd) return i.RGB;
      if (n === bi) return i.RGBA;
      if (n === Bo) return i.DEPTH_COMPONENT;
      if (n === ea) return i.DEPTH_STENCIL;
      if (n === gh) return i.RED;
      if (n === xh) return i.RED_INTEGER;
      if (n === qd) return i.RG;
      if (n === yh) return i.RG_INTEGER;
      if (n === vh) return i.RGBA_INTEGER;
      if (n === vl || n === bl || n === _l || n === Ml)
        if (o === De)
          if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
            if (n === vl) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (n === bl) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (n === _l) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (n === Ml) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else return null;
        else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
          if (n === vl) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (n === bl) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (n === _l) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (n === Ml) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
      if (n === bh || n === _h || n === Mh || n === wh)
        if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
          if (n === bh) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (n === _h) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (n === Mh) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (n === wh) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
      if (n === Th || n === Eh || n === Sh)
        if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
          if (n === Th || n === Eh) return o === De ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
          if (n === Sh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        } else return null;
      if (
        n === Rh ||
        n === Ah ||
        n === Ih ||
        n === Uh ||
        n === Ph ||
        n === Ch ||
        n === Lh ||
        n === $h ||
        n === Dh ||
        n === zh ||
        n === kh ||
        n === Fh ||
        n === Nh ||
        n === Hh
      )
        if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
          if (n === Rh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (n === Ah) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (n === Ih) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (n === Uh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (n === Ph) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (n === Ch) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (n === Lh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (n === $h) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (n === Dh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (n === zh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (n === kh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (n === Fh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (n === Nh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (n === Hh) return o === De ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
      if (n === Bh || n === Vh || n === Oh)
        if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
          if (n === Bh) return o === De ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (n === Vh) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (n === Oh) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
      if (n === Xh || n === Jh || n === Gh || n === jh)
        if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
          if (n === Xh) return r.COMPRESSED_RED_RGTC1_EXT;
          if (n === Jh) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (n === Gh) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (n === jh) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
      return n === ta ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
    }
    return { convert: e };
  }
  var rM = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
    oM = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
    Mf = class {
      constructor() {
        ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
      }
      init(t, e) {
        if (this.texture === null) {
          let n = new sl(t.texture);
          ((t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
            (this.texture = n));
        }
      }
      getMesh(t) {
        if (this.texture !== null && this.mesh === null) {
          let e = t.cameras[0].viewport,
            n = new sn({
              vertexShader: rM,
              fragmentShader: oM,
              uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } },
            });
          this.mesh = new yt(new fn(20, 20), n);
        }
        return this.mesh;
      }
      reset() {
        ((this.texture = null), (this.mesh = null));
      }
      getDepthTexture() {
        return this.texture;
      }
    },
    wf = class extends Fs {
      constructor(t, e) {
        super();
        let n = this,
          s = null,
          r = 1,
          o = null,
          l = "local-floor",
          a = 1,
          c = null,
          u = null,
          h = null,
          d = null,
          p = null,
          m = null,
          x = typeof XRWebGLBinding < "u",
          g = new Mf(),
          f = {},
          y = e.getContextAttributes(),
          v = null,
          b = null,
          _ = [],
          w = [],
          R = new Tt(),
          I = null,
          T = new dn();
        T.viewport = new Se();
        let M = new dn();
        M.viewport = new Se();
        let A = [T, M],
          k = new eh(),
          U = null,
          C = null;
        ((this.cameraAutoUpdate = !0),
          (this.enabled = !1),
          (this.isPresenting = !1),
          (this.getController = function (Q) {
            let st = _[Q];
            return (st === void 0 && ((st = new Jo()), (_[Q] = st)), st.getTargetRaySpace());
          }),
          (this.getControllerGrip = function (Q) {
            let st = _[Q];
            return (st === void 0 && ((st = new Jo()), (_[Q] = st)), st.getGripSpace());
          }),
          (this.getHand = function (Q) {
            let st = _[Q];
            return (st === void 0 && ((st = new Jo()), (_[Q] = st)), st.getHandSpace());
          }));
        function F(Q) {
          let st = w.indexOf(Q.inputSource);
          if (st === -1) return;
          let Mt = _[st];
          Mt !== void 0 && (Mt.update(Q.inputSource, Q.frame, c || o), Mt.dispatchEvent({ type: Q.type, data: Q.inputSource }));
        }
        function P() {
          (s.removeEventListener("select", F),
            s.removeEventListener("selectstart", F),
            s.removeEventListener("selectend", F),
            s.removeEventListener("squeeze", F),
            s.removeEventListener("squeezestart", F),
            s.removeEventListener("squeezeend", F),
            s.removeEventListener("end", P),
            s.removeEventListener("inputsourceschange", H));
          for (let Q = 0; Q < _.length; Q++) {
            let st = w[Q];
            st !== null && ((w[Q] = null), _[Q].disconnect(st));
          }
          ((U = null), (C = null), g.reset());
          for (let Q in f) delete f[Q];
          (t.setRenderTarget(v),
            (p = null),
            (d = null),
            (h = null),
            (s = null),
            (b = null),
            Ht.stop(),
            (n.isPresenting = !1),
            t.setPixelRatio(I),
            t.setSize(R.width, R.height, !1),
            n.dispatchEvent({ type: "sessionend" }));
        }
        ((this.setFramebufferScaleFactor = function (Q) {
          ((r = Q), n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting."));
        }),
          (this.setReferenceSpaceType = function (Q) {
            ((l = Q), n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting."));
          }),
          (this.getReferenceSpace = function () {
            return c || o;
          }),
          (this.setReferenceSpace = function (Q) {
            c = Q;
          }),
          (this.getBaseLayer = function () {
            return d !== null ? d : p;
          }),
          (this.getBinding = function () {
            return (h === null && x && (h = new XRWebGLBinding(s, e)), h);
          }),
          (this.getFrame = function () {
            return m;
          }),
          (this.getSession = function () {
            return s;
          }),
          (this.setSession = async function (Q) {
            if (((s = Q), s !== null)) {
              if (
                ((v = t.getRenderTarget()),
                s.addEventListener("select", F),
                s.addEventListener("selectstart", F),
                s.addEventListener("selectend", F),
                s.addEventListener("squeeze", F),
                s.addEventListener("squeezestart", F),
                s.addEventListener("squeezeend", F),
                s.addEventListener("end", P),
                s.addEventListener("inputsourceschange", H),
                y.xrCompatible !== !0 && (await e.makeXRCompatible()),
                (I = t.getPixelRatio()),
                t.getSize(R),
                x && "createProjectionLayer" in XRWebGLBinding.prototype)
              ) {
                let Mt = null,
                  Kt = null,
                  Bt = null;
                y.depth &&
                  ((Bt = y.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24), (Mt = y.stencil ? ea : Bo), (Kt = y.stencil ? ta : wr));
                let be = { colorFormat: e.RGBA8, depthFormat: Bt, scaleFactor: r };
                ((h = this.getBinding()),
                  (d = h.createProjectionLayer(be)),
                  s.updateRenderState({ layers: [d] }),
                  t.setPixelRatio(1),
                  t.setSize(d.textureWidth, d.textureHeight, !1),
                  (b = new jn(d.textureWidth, d.textureHeight, {
                    format: bi,
                    type: vi,
                    depthTexture: new Yr(d.textureWidth, d.textureHeight, Kt, void 0, void 0, void 0, void 0, void 0, void 0, Mt),
                    stencilBuffer: y.stencil,
                    colorSpace: t.outputColorSpace,
                    samples: y.antialias ? 4 : 0,
                    resolveDepthBuffer: d.ignoreDepthValues === !1,
                    resolveStencilBuffer: d.ignoreDepthValues === !1,
                  })));
              } else {
                let Mt = { antialias: y.antialias, alpha: !0, depth: y.depth, stencil: y.stencil, framebufferScaleFactor: r };
                ((p = new XRWebGLLayer(s, e, Mt)),
                  s.updateRenderState({ baseLayer: p }),
                  t.setPixelRatio(1),
                  t.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                  (b = new jn(p.framebufferWidth, p.framebufferHeight, {
                    format: bi,
                    type: vi,
                    colorSpace: t.outputColorSpace,
                    stencilBuffer: y.stencil,
                    resolveDepthBuffer: p.ignoreDepthValues === !1,
                    resolveStencilBuffer: p.ignoreDepthValues === !1,
                  })));
              }
              ((b.isXRRenderTarget = !0),
                this.setFoveation(a),
                (c = null),
                (o = await s.requestReferenceSpace(l)),
                Ht.setContext(s),
                Ht.start(),
                (n.isPresenting = !0),
                n.dispatchEvent({ type: "sessionstart" }));
            }
          }),
          (this.getEnvironmentBlendMode = function () {
            if (s !== null) return s.environmentBlendMode;
          }),
          (this.getDepthTexture = function () {
            return g.getDepthTexture();
          }));
        function H(Q) {
          for (let st = 0; st < Q.removed.length; st++) {
            let Mt = Q.removed[st],
              Kt = w.indexOf(Mt);
            Kt >= 0 && ((w[Kt] = null), _[Kt].disconnect(Mt));
          }
          for (let st = 0; st < Q.added.length; st++) {
            let Mt = Q.added[st],
              Kt = w.indexOf(Mt);
            if (Kt === -1) {
              for (let be = 0; be < _.length; be++)
                if (be >= w.length) {
                  (w.push(Mt), (Kt = be));
                  break;
                } else if (w[be] === null) {
                  ((w[be] = Mt), (Kt = be));
                  break;
                }
              if (Kt === -1) break;
            }
            let Bt = _[Kt];
            Bt && Bt.connect(Mt);
          }
        }
        let L = new D(),
          z = new D();
        function O(Q, st, Mt) {
          (L.setFromMatrixPosition(st.matrixWorld), z.setFromMatrixPosition(Mt.matrixWorld));
          let Kt = L.distanceTo(z),
            Bt = st.projectionMatrix.elements,
            be = Mt.projectionMatrix.elements,
            Xn = Bt[14] / (Bt[10] - 1),
            N = Bt[14] / (Bt[10] + 1),
            en = (Bt[9] + 1) / Bt[5],
            oe = (Bt[9] - 1) / Bt[5],
            Qt = (Bt[8] - 1) / Bt[0],
            Ct = (be[8] + 1) / be[0],
            nn = Xn * Qt,
            Lt = Xn * Ct,
            ue = Kt / (-Qt + Ct),
            Dn = ue * -Qt;
          if (
            (st.matrixWorld.decompose(Q.position, Q.quaternion, Q.scale),
            Q.translateX(Dn),
            Q.translateZ(ue),
            Q.matrixWorld.compose(Q.position, Q.quaternion, Q.scale),
            Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),
            Bt[10] === -1)
          )
            (Q.projectionMatrix.copy(st.projectionMatrix), Q.projectionMatrixInverse.copy(st.projectionMatrixInverse));
          else {
            let gn = Xn + ue,
              $ = N + ue,
              E = nn - Dn,
              G = Lt + (Kt - Dn),
              et = ((en * N) / $) * gn,
              ht = ((oe * N) / $) * gn;
            (Q.projectionMatrix.makePerspective(E, G, et, ht, gn, $), Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert());
          }
        }
        function q(Q, st) {
          (st === null ? Q.matrixWorld.copy(Q.matrix) : Q.matrixWorld.multiplyMatrices(st.matrixWorld, Q.matrix),
            Q.matrixWorldInverse.copy(Q.matrixWorld).invert());
        }
        this.updateCamera = function (Q) {
          if (s === null) return;
          let st = Q.near,
            Mt = Q.far;
          (g.texture !== null && (g.depthNear > 0 && (st = g.depthNear), g.depthFar > 0 && (Mt = g.depthFar)),
            (k.near = M.near = T.near = st),
            (k.far = M.far = T.far = Mt),
            (U !== k.near || C !== k.far) && (s.updateRenderState({ depthNear: k.near, depthFar: k.far }), (U = k.near), (C = k.far)),
            (k.layers.mask = Q.layers.mask | 6),
            (T.layers.mask = k.layers.mask & 3),
            (M.layers.mask = k.layers.mask & 5));
          let Kt = Q.parent,
            Bt = k.cameras;
          q(k, Kt);
          for (let be = 0; be < Bt.length; be++) q(Bt[be], Kt);
          (Bt.length === 2 ? O(k, T, M) : k.projectionMatrix.copy(T.projectionMatrix), it(Q, k, Kt));
        };
        function it(Q, st, Mt) {
          (Mt === null
            ? Q.matrix.copy(st.matrixWorld)
            : (Q.matrix.copy(Mt.matrixWorld), Q.matrix.invert(), Q.matrix.multiply(st.matrixWorld)),
            Q.matrix.decompose(Q.position, Q.quaternion, Q.scale),
            Q.updateMatrixWorld(!0),
            Q.projectionMatrix.copy(st.projectionMatrix),
            Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),
            Q.isPerspectiveCamera && ((Q.fov = Kr * 2 * Math.atan(1 / Q.projectionMatrix.elements[5])), (Q.zoom = 1)));
        }
        ((this.getCamera = function () {
          return k;
        }),
          (this.getFoveation = function () {
            if (!(d === null && p === null)) return a;
          }),
          (this.setFoveation = function (Q) {
            ((a = Q), d !== null && (d.fixedFoveation = Q), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = Q));
          }),
          (this.hasDepthSensing = function () {
            return g.texture !== null;
          }),
          (this.getDepthSensingMesh = function () {
            return g.getMesh(k);
          }),
          (this.getCameraTexture = function (Q) {
            return f[Q];
          }));
        let It = null;
        function Ot(Q, st) {
          if (((u = st.getViewerPose(c || o)), (m = st), u !== null)) {
            let Mt = u.views;
            p !== null && (t.setRenderTargetFramebuffer(b, p.framebuffer), t.setRenderTarget(b));
            let Kt = !1;
            Mt.length !== k.cameras.length && ((k.cameras.length = 0), (Kt = !0));
            for (let N = 0; N < Mt.length; N++) {
              let en = Mt[N],
                oe = null;
              if (p !== null) oe = p.getViewport(en);
              else {
                let Ct = h.getViewSubImage(d, en);
                ((oe = Ct.viewport),
                  N === 0 && (t.setRenderTargetTextures(b, Ct.colorTexture, Ct.depthStencilTexture), t.setRenderTarget(b)));
              }
              let Qt = A[N];
              (Qt === void 0 && ((Qt = new dn()), Qt.layers.enable(N), (Qt.viewport = new Se()), (A[N] = Qt)),
                Qt.matrix.fromArray(en.transform.matrix),
                Qt.matrix.decompose(Qt.position, Qt.quaternion, Qt.scale),
                Qt.projectionMatrix.fromArray(en.projectionMatrix),
                Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),
                Qt.viewport.set(oe.x, oe.y, oe.width, oe.height),
                N === 0 && (k.matrix.copy(Qt.matrix), k.matrix.decompose(k.position, k.quaternion, k.scale)),
                Kt === !0 && k.cameras.push(Qt));
            }
            let Bt = s.enabledFeatures;
            if (Bt && Bt.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && x) {
              h = n.getBinding();
              let N = h.getDepthInformation(Mt[0]);
              N && N.isValid && N.texture && g.init(N, s.renderState);
            }
            if (Bt && Bt.includes("camera-access") && x) {
              (t.state.unbindTexture(), (h = n.getBinding()));
              for (let N = 0; N < Mt.length; N++) {
                let en = Mt[N].camera;
                if (en) {
                  let oe = f[en];
                  oe || ((oe = new sl()), (f[en] = oe));
                  let Qt = h.getCameraImage(en);
                  oe.sourceTexture = Qt;
                }
              }
            }
          }
          for (let Mt = 0; Mt < _.length; Mt++) {
            let Kt = w[Mt],
              Bt = _[Mt];
            Kt !== null && Bt !== void 0 && Bt.update(Kt, st, c || o);
          }
          (It && It(Q, st), st.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: st }), (m = null));
        }
        let Ht = new ug();
        (Ht.setAnimationLoop(Ot),
          (this.setAnimationLoop = function (Q) {
            It = Q;
          }),
          (this.dispose = function () {}));
      }
    },
    ao = new Vn(),
    aM = new qt();
  function lM(i, t) {
    function e(g, f) {
      (g.matrixAutoUpdate === !0 && g.updateMatrix(), f.value.copy(g.matrix));
    }
    function n(g, f) {
      (f.color.getRGB(g.fogColor.value, rf(i)),
        f.isFog ? ((g.fogNear.value = f.near), (g.fogFar.value = f.far)) : f.isFogExp2 && (g.fogDensity.value = f.density));
    }
    function s(g, f, y, v, b) {
      f.isMeshBasicMaterial || f.isMeshLambertMaterial
        ? r(g, f)
        : f.isMeshToonMaterial
          ? (r(g, f), h(g, f))
          : f.isMeshPhongMaterial
            ? (r(g, f), u(g, f))
            : f.isMeshStandardMaterial
              ? (r(g, f), d(g, f), f.isMeshPhysicalMaterial && p(g, f, b))
              : f.isMeshMatcapMaterial
                ? (r(g, f), m(g, f))
                : f.isMeshDepthMaterial
                  ? r(g, f)
                  : f.isMeshDistanceMaterial
                    ? (r(g, f), x(g, f))
                    : f.isMeshNormalMaterial
                      ? r(g, f)
                      : f.isLineBasicMaterial
                        ? (o(g, f), f.isLineDashedMaterial && l(g, f))
                        : f.isPointsMaterial
                          ? a(g, f, y, v)
                          : f.isSpriteMaterial
                            ? c(g, f)
                            : f.isShadowMaterial
                              ? (g.color.value.copy(f.color), (g.opacity.value = f.opacity))
                              : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
    }
    function r(g, f) {
      ((g.opacity.value = f.opacity),
        f.color && g.diffuse.value.copy(f.color),
        f.emissive && g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),
        f.map && ((g.map.value = f.map), e(f.map, g.mapTransform)),
        f.alphaMap && ((g.alphaMap.value = f.alphaMap), e(f.alphaMap, g.alphaMapTransform)),
        f.bumpMap &&
          ((g.bumpMap.value = f.bumpMap),
          e(f.bumpMap, g.bumpMapTransform),
          (g.bumpScale.value = f.bumpScale),
          f.side === Mn && (g.bumpScale.value *= -1)),
        f.normalMap &&
          ((g.normalMap.value = f.normalMap),
          e(f.normalMap, g.normalMapTransform),
          g.normalScale.value.copy(f.normalScale),
          f.side === Mn && g.normalScale.value.negate()),
        f.displacementMap &&
          ((g.displacementMap.value = f.displacementMap),
          e(f.displacementMap, g.displacementMapTransform),
          (g.displacementScale.value = f.displacementScale),
          (g.displacementBias.value = f.displacementBias)),
        f.emissiveMap && ((g.emissiveMap.value = f.emissiveMap), e(f.emissiveMap, g.emissiveMapTransform)),
        f.specularMap && ((g.specularMap.value = f.specularMap), e(f.specularMap, g.specularMapTransform)),
        f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest));
      let y = t.get(f),
        v = y.envMap,
        b = y.envMapRotation;
      (v &&
        ((g.envMap.value = v),
        ao.copy(b),
        (ao.x *= -1),
        (ao.y *= -1),
        (ao.z *= -1),
        v.isCubeTexture && v.isRenderTargetTexture === !1 && ((ao.y *= -1), (ao.z *= -1)),
        g.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(ao)),
        (g.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === !1 ? -1 : 1),
        (g.reflectivity.value = f.reflectivity),
        (g.ior.value = f.ior),
        (g.refractionRatio.value = f.refractionRatio)),
        f.lightMap &&
          ((g.lightMap.value = f.lightMap), (g.lightMapIntensity.value = f.lightMapIntensity), e(f.lightMap, g.lightMapTransform)),
        f.aoMap && ((g.aoMap.value = f.aoMap), (g.aoMapIntensity.value = f.aoMapIntensity), e(f.aoMap, g.aoMapTransform)));
    }
    function o(g, f) {
      (g.diffuse.value.copy(f.color), (g.opacity.value = f.opacity), f.map && ((g.map.value = f.map), e(f.map, g.mapTransform)));
    }
    function l(g, f) {
      ((g.dashSize.value = f.dashSize), (g.totalSize.value = f.dashSize + f.gapSize), (g.scale.value = f.scale));
    }
    function a(g, f, y, v) {
      (g.diffuse.value.copy(f.color),
        (g.opacity.value = f.opacity),
        (g.size.value = f.size * y),
        (g.scale.value = v * 0.5),
        f.map && ((g.map.value = f.map), e(f.map, g.uvTransform)),
        f.alphaMap && ((g.alphaMap.value = f.alphaMap), e(f.alphaMap, g.alphaMapTransform)),
        f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest));
    }
    function c(g, f) {
      (g.diffuse.value.copy(f.color),
        (g.opacity.value = f.opacity),
        (g.rotation.value = f.rotation),
        f.map && ((g.map.value = f.map), e(f.map, g.mapTransform)),
        f.alphaMap && ((g.alphaMap.value = f.alphaMap), e(f.alphaMap, g.alphaMapTransform)),
        f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest));
    }
    function u(g, f) {
      (g.specular.value.copy(f.specular), (g.shininess.value = Math.max(f.shininess, 1e-4)));
    }
    function h(g, f) {
      f.gradientMap && (g.gradientMap.value = f.gradientMap);
    }
    function d(g, f) {
      ((g.metalness.value = f.metalness),
        f.metalnessMap && ((g.metalnessMap.value = f.metalnessMap), e(f.metalnessMap, g.metalnessMapTransform)),
        (g.roughness.value = f.roughness),
        f.roughnessMap && ((g.roughnessMap.value = f.roughnessMap), e(f.roughnessMap, g.roughnessMapTransform)),
        f.envMap && (g.envMapIntensity.value = f.envMapIntensity));
    }
    function p(g, f, y) {
      ((g.ior.value = f.ior),
        f.sheen > 0 &&
          (g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),
          (g.sheenRoughness.value = f.sheenRoughness),
          f.sheenColorMap && ((g.sheenColorMap.value = f.sheenColorMap), e(f.sheenColorMap, g.sheenColorMapTransform)),
          f.sheenRoughnessMap && ((g.sheenRoughnessMap.value = f.sheenRoughnessMap), e(f.sheenRoughnessMap, g.sheenRoughnessMapTransform))),
        f.clearcoat > 0 &&
          ((g.clearcoat.value = f.clearcoat),
          (g.clearcoatRoughness.value = f.clearcoatRoughness),
          f.clearcoatMap && ((g.clearcoatMap.value = f.clearcoatMap), e(f.clearcoatMap, g.clearcoatMapTransform)),
          f.clearcoatRoughnessMap &&
            ((g.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap), e(f.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)),
          f.clearcoatNormalMap &&
            ((g.clearcoatNormalMap.value = f.clearcoatNormalMap),
            e(f.clearcoatNormalMap, g.clearcoatNormalMapTransform),
            g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),
            f.side === Mn && g.clearcoatNormalScale.value.negate())),
        f.dispersion > 0 && (g.dispersion.value = f.dispersion),
        f.iridescence > 0 &&
          ((g.iridescence.value = f.iridescence),
          (g.iridescenceIOR.value = f.iridescenceIOR),
          (g.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0]),
          (g.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1]),
          f.iridescenceMap && ((g.iridescenceMap.value = f.iridescenceMap), e(f.iridescenceMap, g.iridescenceMapTransform)),
          f.iridescenceThicknessMap &&
            ((g.iridescenceThicknessMap.value = f.iridescenceThicknessMap),
            e(f.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))),
        f.transmission > 0 &&
          ((g.transmission.value = f.transmission),
          (g.transmissionSamplerMap.value = y.texture),
          g.transmissionSamplerSize.value.set(y.width, y.height),
          f.transmissionMap && ((g.transmissionMap.value = f.transmissionMap), e(f.transmissionMap, g.transmissionMapTransform)),
          (g.thickness.value = f.thickness),
          f.thicknessMap && ((g.thicknessMap.value = f.thicknessMap), e(f.thicknessMap, g.thicknessMapTransform)),
          (g.attenuationDistance.value = f.attenuationDistance),
          g.attenuationColor.value.copy(f.attenuationColor)),
        f.anisotropy > 0 &&
          (g.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)),
          f.anisotropyMap && ((g.anisotropyMap.value = f.anisotropyMap), e(f.anisotropyMap, g.anisotropyMapTransform))),
        (g.specularIntensity.value = f.specularIntensity),
        g.specularColor.value.copy(f.specularColor),
        f.specularColorMap && ((g.specularColorMap.value = f.specularColorMap), e(f.specularColorMap, g.specularColorMapTransform)),
        f.specularIntensityMap &&
          ((g.specularIntensityMap.value = f.specularIntensityMap), e(f.specularIntensityMap, g.specularIntensityMapTransform)));
    }
    function m(g, f) {
      f.matcap && (g.matcap.value = f.matcap);
    }
    function x(g, f) {
      let y = t.get(f).light;
      (g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),
        (g.nearDistance.value = y.shadow.camera.near),
        (g.farDistance.value = y.shadow.camera.far));
    }
    return { refreshFogUniforms: n, refreshMaterialUniforms: s };
  }
  function cM(i, t, e, n) {
    let s = {},
      r = {},
      o = [],
      l = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
    function a(y, v) {
      let b = v.program;
      n.uniformBlockBinding(y, b);
    }
    function c(y, v) {
      let b = s[y.id];
      b === void 0 && (m(y), (b = u(y)), (s[y.id] = b), y.addEventListener("dispose", g));
      let _ = v.program;
      n.updateUBOMapping(y, _);
      let w = t.render.frame;
      r[y.id] !== w && (d(y), (r[y.id] = w));
    }
    function u(y) {
      let v = h();
      y.__bindingPointIndex = v;
      let b = i.createBuffer(),
        _ = y.__size,
        w = y.usage;
      return (
        i.bindBuffer(i.UNIFORM_BUFFER, b),
        i.bufferData(i.UNIFORM_BUFFER, _, w),
        i.bindBuffer(i.UNIFORM_BUFFER, null),
        i.bindBufferBase(i.UNIFORM_BUFFER, v, b),
        b
      );
    }
    function h() {
      for (let y = 0; y < l; y++) if (o.indexOf(y) === -1) return (o.push(y), y);
      return (console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0);
    }
    function d(y) {
      let v = s[y.id],
        b = y.uniforms,
        _ = y.__cache;
      i.bindBuffer(i.UNIFORM_BUFFER, v);
      for (let w = 0, R = b.length; w < R; w++) {
        let I = Array.isArray(b[w]) ? b[w] : [b[w]];
        for (let T = 0, M = I.length; T < M; T++) {
          let A = I[T];
          if (p(A, w, T, _) === !0) {
            let k = A.__offset,
              U = Array.isArray(A.value) ? A.value : [A.value],
              C = 0;
            for (let F = 0; F < U.length; F++) {
              let P = U[F],
                H = x(P);
              typeof P == "number" || typeof P == "boolean"
                ? ((A.__data[0] = P), i.bufferSubData(i.UNIFORM_BUFFER, k + C, A.__data))
                : P.isMatrix3
                  ? ((A.__data[0] = P.elements[0]),
                    (A.__data[1] = P.elements[1]),
                    (A.__data[2] = P.elements[2]),
                    (A.__data[3] = 0),
                    (A.__data[4] = P.elements[3]),
                    (A.__data[5] = P.elements[4]),
                    (A.__data[6] = P.elements[5]),
                    (A.__data[7] = 0),
                    (A.__data[8] = P.elements[6]),
                    (A.__data[9] = P.elements[7]),
                    (A.__data[10] = P.elements[8]),
                    (A.__data[11] = 0))
                  : (P.toArray(A.__data, C), (C += H.storage / Float32Array.BYTES_PER_ELEMENT));
            }
            i.bufferSubData(i.UNIFORM_BUFFER, k, A.__data);
          }
        }
      }
      i.bindBuffer(i.UNIFORM_BUFFER, null);
    }
    function p(y, v, b, _) {
      let w = y.value,
        R = v + "_" + b;
      if (_[R] === void 0) return (typeof w == "number" || typeof w == "boolean" ? (_[R] = w) : (_[R] = w.clone()), !0);
      {
        let I = _[R];
        if (typeof w == "number" || typeof w == "boolean") {
          if (I !== w) return ((_[R] = w), !0);
        } else if (I.equals(w) === !1) return (I.copy(w), !0);
      }
      return !1;
    }
    function m(y) {
      let v = y.uniforms,
        b = 0,
        _ = 16;
      for (let R = 0, I = v.length; R < I; R++) {
        let T = Array.isArray(v[R]) ? v[R] : [v[R]];
        for (let M = 0, A = T.length; M < A; M++) {
          let k = T[M],
            U = Array.isArray(k.value) ? k.value : [k.value];
          for (let C = 0, F = U.length; C < F; C++) {
            let P = U[C],
              H = x(P),
              L = b % _,
              z = L % H.boundary,
              O = L + z;
            ((b += z),
              O !== 0 && _ - O < H.storage && (b += _ - O),
              (k.__data = new Float32Array(H.storage / Float32Array.BYTES_PER_ELEMENT)),
              (k.__offset = b),
              (b += H.storage));
          }
        }
      }
      let w = b % _;
      return (w > 0 && (b += _ - w), (y.__size = b), (y.__cache = {}), this);
    }
    function x(y) {
      let v = { boundary: 0, storage: 0 };
      return (
        typeof y == "number" || typeof y == "boolean"
          ? ((v.boundary = 4), (v.storage = 4))
          : y.isVector2
            ? ((v.boundary = 8), (v.storage = 8))
            : y.isVector3 || y.isColor
              ? ((v.boundary = 16), (v.storage = 12))
              : y.isVector4
                ? ((v.boundary = 16), (v.storage = 16))
                : y.isMatrix3
                  ? ((v.boundary = 48), (v.storage = 48))
                  : y.isMatrix4
                    ? ((v.boundary = 64), (v.storage = 64))
                    : y.isTexture
                      ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                      : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", y),
        v
      );
    }
    function g(y) {
      let v = y.target;
      v.removeEventListener("dispose", g);
      let b = o.indexOf(v.__bindingPointIndex);
      (o.splice(b, 1), i.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id]);
    }
    function f() {
      for (let y in s) i.deleteBuffer(s[y]);
      ((o = []), (s = {}), (r = {}));
    }
    return { bind: a, update: c, dispose: f };
  }
  var Zh = class {
    constructor(t = {}) {
      let {
        canvas: e = zm(),
        context: n = null,
        depth: s = !0,
        stencil: r = !1,
        alpha: o = !1,
        antialias: l = !1,
        premultipliedAlpha: a = !0,
        preserveDrawingBuffer: c = !1,
        powerPreference: u = "default",
        failIfMajorPerformanceCaveat: h = !1,
        reversedDepthBuffer: d = !1,
      } = t;
      this.isWebGLRenderer = !0;
      let p;
      if (n !== null) {
        if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
          throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        p = n.getContextAttributes().alpha;
      } else p = o;
      let m = new Uint32Array(4),
        x = new Int32Array(4),
        g = null,
        f = null,
        y = [],
        v = [];
      ((this.domElement = e),
        (this.debug = { checkShaderErrors: !0, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this.toneMapping = qi),
        (this.toneMappingExposure = 1),
        (this.transmissionResolutionScale = 1));
      let b = this,
        _ = !1;
      this._outputColorSpace = Qe;
      let w = 0,
        R = 0,
        I = null,
        T = -1,
        M = null,
        A = new Se(),
        k = new Se(),
        U = null,
        C = new bt(0),
        F = 0,
        P = e.width,
        H = e.height,
        L = 1,
        z = null,
        O = null,
        q = new Se(0, 0, P, H),
        it = new Se(0, 0, P, H),
        It = !1,
        Ot = new Wo(),
        Ht = !1,
        Q = !1,
        st = new qt(),
        Mt = new D(),
        Kt = new Se(),
        Bt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
        be = !1;
      function Xn() {
        return I === null ? L : 1;
      }
      let N = n;
      function en(S, X) {
        return e.getContext(S, X);
      }
      try {
        let S = {
          alpha: !0,
          depth: s,
          stencil: r,
          antialias: l,
          premultipliedAlpha: a,
          preserveDrawingBuffer: c,
          powerPreference: u,
          failIfMajorPerformanceCaveat: h,
        };
        if (
          ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`),
          e.addEventListener("webglcontextlost", gt, !1),
          e.addEventListener("webglcontextrestored", At, !1),
          e.addEventListener("webglcontextcreationerror", ut, !1),
          N === null)
        ) {
          let X = "webgl2";
          if (((N = en(X, S)), N === null))
            throw en(X)
              ? new Error("Error creating WebGL context with your selected attributes.")
              : new Error("Error creating WebGL context.");
        }
      } catch (S) {
        throw (console.error("THREE.WebGLRenderer: " + S.message), S);
      }
      let oe, Qt, Ct, nn, Lt, ue, Dn, gn, $, E, G, et, ht, Y, Ft, mt, $t, Dt, ft, Et, Zt, zt, _t, he;
      function B() {
        ((oe = new Rb(N)),
          oe.init(),
          (zt = new sM(N, oe)),
          (Qt = new bb(N, oe, t, zt)),
          (Ct = new nM(N, oe)),
          Qt.reversedDepthBuffer && d && Ct.buffers.depth.setReversed(!0),
          (nn = new Ub(N)),
          (Lt = new O_()),
          (ue = new iM(N, oe, Ct, Lt, Qt, zt, nn)),
          (Dn = new Mb(b)),
          (gn = new Sb(b)),
          ($ = new zy(N)),
          (_t = new yb(N, $)),
          (E = new Ab(N, $, nn, _t)),
          (G = new Cb(N, E, $, nn)),
          (ft = new Pb(N, Qt, ue)),
          (mt = new _b(Lt)),
          (et = new V_(b, Dn, gn, oe, Qt, _t, mt)),
          (ht = new lM(b, Lt)),
          (Y = new J_()),
          (Ft = new Z_(oe)),
          (Dt = new xb(b, Dn, gn, Ct, G, p, a)),
          ($t = new tM(b, G, Qt)),
          (he = new cM(N, nn, Qt, Ct)),
          (Et = new vb(N, oe, nn)),
          (Zt = new Ib(N, oe, nn)),
          (nn.programs = et.programs),
          (b.capabilities = Qt),
          (b.extensions = oe),
          (b.properties = Lt),
          (b.renderLists = Y),
          (b.shadowMap = $t),
          (b.state = Ct),
          (b.info = nn));
      }
      B();
      let pt = new wf(b, N);
      ((this.xr = pt),
        (this.getContext = function () {
          return N;
        }),
        (this.getContextAttributes = function () {
          return N.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          let S = oe.get("WEBGL_lose_context");
          S && S.loseContext();
        }),
        (this.forceContextRestore = function () {
          let S = oe.get("WEBGL_lose_context");
          S && S.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return L;
        }),
        (this.setPixelRatio = function (S) {
          S !== void 0 && ((L = S), this.setSize(P, H, !1));
        }),
        (this.getSize = function (S) {
          return S.set(P, H);
        }),
        (this.setSize = function (S, X, K = !0) {
          if (pt.isPresenting) {
            console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
            return;
          }
          ((P = S),
            (H = X),
            (e.width = Math.floor(S * L)),
            (e.height = Math.floor(X * L)),
            K === !0 && ((e.style.width = S + "px"), (e.style.height = X + "px")),
            this.setViewport(0, 0, S, X));
        }),
        (this.getDrawingBufferSize = function (S) {
          return S.set(P * L, H * L).floor();
        }),
        (this.setDrawingBufferSize = function (S, X, K) {
          ((P = S), (H = X), (L = K), (e.width = Math.floor(S * K)), (e.height = Math.floor(X * K)), this.setViewport(0, 0, S, X));
        }),
        (this.getCurrentViewport = function (S) {
          return S.copy(A);
        }),
        (this.getViewport = function (S) {
          return S.copy(q);
        }),
        (this.setViewport = function (S, X, K, W) {
          (S.isVector4 ? q.set(S.x, S.y, S.z, S.w) : q.set(S, X, K, W), Ct.viewport(A.copy(q).multiplyScalar(L).round()));
        }),
        (this.getScissor = function (S) {
          return S.copy(it);
        }),
        (this.setScissor = function (S, X, K, W) {
          (S.isVector4 ? it.set(S.x, S.y, S.z, S.w) : it.set(S, X, K, W), Ct.scissor(k.copy(it).multiplyScalar(L).round()));
        }),
        (this.getScissorTest = function () {
          return It;
        }),
        (this.setScissorTest = function (S) {
          Ct.setScissorTest((It = S));
        }),
        (this.setOpaqueSort = function (S) {
          z = S;
        }),
        (this.setTransparentSort = function (S) {
          O = S;
        }),
        (this.getClearColor = function (S) {
          return S.copy(Dt.getClearColor());
        }),
        (this.setClearColor = function () {
          Dt.setClearColor(...arguments);
        }),
        (this.getClearAlpha = function () {
          return Dt.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          Dt.setClearAlpha(...arguments);
        }),
        (this.clear = function (S = !0, X = !0, K = !0) {
          let W = 0;
          if (S) {
            let J = !1;
            if (I !== null) {
              let dt = I.texture.format;
              J = dt === vh || dt === yh || dt === xh;
            }
            if (J) {
              let dt = I.texture.type,
                wt = dt === vi || dt === wr || dt === Yo || dt === ta || dt === ph || dt === mh,
                Ut = Dt.getClearColor(),
                St = Dt.getClearAlpha(),
                Wt = Ut.r,
                Yt = Ut.g,
                Xt = Ut.b;
              wt
                ? ((m[0] = Wt), (m[1] = Yt), (m[2] = Xt), (m[3] = St), N.clearBufferuiv(N.COLOR, 0, m))
                : ((x[0] = Wt), (x[1] = Yt), (x[2] = Xt), (x[3] = St), N.clearBufferiv(N.COLOR, 0, x));
            } else W |= N.COLOR_BUFFER_BIT;
          }
          (X && (W |= N.DEPTH_BUFFER_BIT), K && ((W |= N.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)), N.clear(W));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.dispose = function () {
          (e.removeEventListener("webglcontextlost", gt, !1),
            e.removeEventListener("webglcontextrestored", At, !1),
            e.removeEventListener("webglcontextcreationerror", ut, !1),
            Dt.dispose(),
            Y.dispose(),
            Ft.dispose(),
            Lt.dispose(),
            Dn.dispose(),
            gn.dispose(),
            G.dispose(),
            _t.dispose(),
            he.dispose(),
            et.dispose(),
            pt.dispose(),
            pt.removeEventListener("sessionstart", ns),
            pt.removeEventListener("sessionend", o0),
            kr.stop());
        }));
      function gt(S) {
        (S.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), (_ = !0));
      }
      function At() {
        (console.log("THREE.WebGLRenderer: Context Restored."), (_ = !1));
        let S = nn.autoReset,
          X = $t.enabled,
          K = $t.autoUpdate,
          W = $t.needsUpdate,
          J = $t.type;
        (B(), (nn.autoReset = S), ($t.enabled = X), ($t.autoUpdate = K), ($t.needsUpdate = W), ($t.type = J));
      }
      function ut(S) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
      }
      function at(S) {
        let X = S.target;
        (X.removeEventListener("dispose", at), Pt(X));
      }
      function Pt(S) {
        (ie(S), Lt.remove(S));
      }
      function ie(S) {
        let X = Lt.get(S).programs;
        X !== void 0 &&
          (X.forEach(function (K) {
            et.releaseProgram(K);
          }),
          S.isShaderMaterial && et.releaseShaderCache(S));
      }
      this.renderBufferDirect = function (S, X, K, W, J, dt) {
        X === null && (X = Bt);
        let wt = J.isMesh && J.matrixWorld.determinant() < 0,
          Ut = Mx(S, X, K, W, J);
        Ct.setMaterial(W, wt);
        let St = K.index,
          Wt = 1;
        if (W.wireframe === !0) {
          if (((St = E.getWireframeAttribute(K)), St === void 0)) return;
          Wt = 2;
        }
        let Yt = K.drawRange,
          Xt = K.attributes.position,
          xe = Yt.start * Wt,
          Ne = (Yt.start + Yt.count) * Wt;
        (dt !== null && ((xe = Math.max(xe, dt.start * Wt)), (Ne = Math.min(Ne, (dt.start + dt.count) * Wt))),
          St !== null
            ? ((xe = Math.max(xe, 0)), (Ne = Math.min(Ne, St.count)))
            : Xt != null && ((xe = Math.max(xe, 0)), (Ne = Math.min(Ne, Xt.count))));
        let un = Ne - xe;
        if (un < 0 || un === 1 / 0) return;
        _t.setup(J, W, Ut, K, St);
        let Ze,
          He = Et;
        if ((St !== null && ((Ze = $.get(St)), (He = Zt), He.setIndex(Ze)), J.isMesh))
          W.wireframe === !0 ? (Ct.setLineWidth(W.wireframeLinewidth * Xn()), He.setMode(N.LINES)) : He.setMode(N.TRIANGLES);
        else if (J.isLine) {
          let Gt = W.linewidth;
          (Gt === void 0 && (Gt = 1),
            Ct.setLineWidth(Gt * Xn()),
            J.isLineSegments ? He.setMode(N.LINES) : J.isLineLoop ? He.setMode(N.LINE_LOOP) : He.setMode(N.LINE_STRIP));
        } else J.isPoints ? He.setMode(N.POINTS) : J.isSprite && He.setMode(N.TRIANGLES);
        if (J.isBatchedMesh)
          if (J._multiDrawInstances !== null)
            (Oo(
              "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
            ),
              He.renderMultiDrawInstances(J._multiDrawStarts, J._multiDrawCounts, J._multiDrawCount, J._multiDrawInstances));
          else if (oe.get("WEBGL_multi_draw")) He.renderMultiDraw(J._multiDrawStarts, J._multiDrawCounts, J._multiDrawCount);
          else {
            let Gt = J._multiDrawStarts,
              on = J._multiDrawCounts,
              Ee = J._multiDrawCount,
              pi = St ? $.get(St).bytesPerElement : 1,
              To = Lt.get(W).currentProgram.getUniforms();
            for (let mi = 0; mi < Ee; mi++) (To.setValue(N, "_gl_DrawID", mi), He.render(Gt[mi] / pi, on[mi]));
          }
        else if (J.isInstancedMesh) He.renderInstances(xe, un, J.count);
        else if (K.isInstancedBufferGeometry) {
          let Gt = K._maxInstanceCount !== void 0 ? K._maxInstanceCount : 1 / 0,
            on = Math.min(K.instanceCount, Gt);
          He.renderInstances(xe, un, on);
        } else He.render(xe, un);
      };
      function Oe(S, X, K) {
        S.transparent === !0 && S.side === Ge && S.forceSinglePass === !1
          ? ((S.side = Mn), (S.needsUpdate = !0), nc(S, X, K), (S.side = Ki), (S.needsUpdate = !0), nc(S, X, K), (S.side = Ge))
          : nc(S, X, K);
      }
      ((this.compile = function (S, X, K = null) {
        (K === null && (K = S),
          (f = Ft.get(K)),
          f.init(X),
          v.push(f),
          K.traverseVisible(function (J) {
            J.isLight && J.layers.test(X.layers) && (f.pushLight(J), J.castShadow && f.pushShadow(J));
          }),
          S !== K &&
            S.traverseVisible(function (J) {
              J.isLight && J.layers.test(X.layers) && (f.pushLight(J), J.castShadow && f.pushShadow(J));
            }),
          f.setupLights());
        let W = new Set();
        return (
          S.traverse(function (J) {
            if (!(J.isMesh || J.isPoints || J.isLine || J.isSprite)) return;
            let dt = J.material;
            if (dt)
              if (Array.isArray(dt))
                for (let wt = 0; wt < dt.length; wt++) {
                  let Ut = dt[wt];
                  (Oe(Ut, K, J), W.add(Ut));
                }
              else (Oe(dt, K, J), W.add(dt));
          }),
          (f = v.pop()),
          W
        );
      }),
        (this.compileAsync = function (S, X, K = null) {
          let W = this.compile(S, X, K);
          return new Promise((J) => {
            function dt() {
              if (
                (W.forEach(function (wt) {
                  Lt.get(wt).currentProgram.isReady() && W.delete(wt);
                }),
                W.size === 0)
              ) {
                J(S);
                return;
              }
              setTimeout(dt, 10);
            }
            oe.get("KHR_parallel_shader_compile") !== null ? dt() : setTimeout(dt, 10);
          });
        }));
      let Ce = null;
      function Us(S) {
        Ce && Ce(S);
      }
      function ns() {
        kr.stop();
      }
      function o0() {
        kr.start();
      }
      let kr = new ug();
      (kr.setAnimationLoop(Us),
        typeof self < "u" && kr.setContext(self),
        (this.setAnimationLoop = function (S) {
          ((Ce = S), pt.setAnimationLoop(S), S === null ? kr.stop() : kr.start());
        }),
        pt.addEventListener("sessionstart", ns),
        pt.addEventListener("sessionend", o0),
        (this.render = function (S, X) {
          if (X !== void 0 && X.isCamera !== !0) {
            console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
            return;
          }
          if (_ === !0) return;
          if (
            (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(),
            X.parent === null && X.matrixWorldAutoUpdate === !0 && X.updateMatrixWorld(),
            pt.enabled === !0 && pt.isPresenting === !0 && (pt.cameraAutoUpdate === !0 && pt.updateCamera(X), (X = pt.getCamera())),
            S.isScene === !0 && S.onBeforeRender(b, S, X, I),
            (f = Ft.get(S, v.length)),
            f.init(X),
            v.push(f),
            st.multiplyMatrices(X.projectionMatrix, X.matrixWorldInverse),
            Ot.setFromProjectionMatrix(st, Gi, X.reversedDepth),
            (Q = this.localClippingEnabled),
            (Ht = mt.init(this.clippingPlanes, Q)),
            (g = Y.get(S, y.length)),
            g.init(),
            y.push(g),
            pt.enabled === !0 && pt.isPresenting === !0)
          ) {
            let dt = b.xr.getDepthSensingMesh();
            dt !== null && Wu(dt, X, -1 / 0, b.sortObjects);
          }
          (Wu(S, X, 0, b.sortObjects),
            g.finish(),
            b.sortObjects === !0 && g.sort(z, O),
            (be = pt.enabled === !1 || pt.isPresenting === !1 || pt.hasDepthSensing() === !1),
            be && Dt.addToRenderList(g, S),
            this.info.render.frame++,
            Ht === !0 && mt.beginShadows());
          let K = f.state.shadowsArray;
          ($t.render(K, S, X), Ht === !0 && mt.endShadows(), this.info.autoReset === !0 && this.info.reset());
          let W = g.opaque,
            J = g.transmissive;
          if ((f.setupLights(), X.isArrayCamera)) {
            let dt = X.cameras;
            if (J.length > 0)
              for (let wt = 0, Ut = dt.length; wt < Ut; wt++) {
                let St = dt[wt];
                l0(W, J, S, St);
              }
            be && Dt.render(S);
            for (let wt = 0, Ut = dt.length; wt < Ut; wt++) {
              let St = dt[wt];
              a0(g, S, St, St.viewport);
            }
          } else (J.length > 0 && l0(W, J, S, X), be && Dt.render(S), a0(g, S, X));
          (I !== null && R === 0 && (ue.updateMultisampleRenderTarget(I), ue.updateRenderTargetMipmap(I)),
            S.isScene === !0 && S.onAfterRender(b, S, X),
            _t.resetDefaultState(),
            (T = -1),
            (M = null),
            v.pop(),
            v.length > 0 ? ((f = v[v.length - 1]), Ht === !0 && mt.setGlobalState(b.clippingPlanes, f.state.camera)) : (f = null),
            y.pop(),
            y.length > 0 ? (g = y[y.length - 1]) : (g = null));
        }));
      function Wu(S, X, K, W) {
        if (S.visible === !1) return;
        if (S.layers.test(X.layers)) {
          if (S.isGroup) K = S.renderOrder;
          else if (S.isLOD) S.autoUpdate === !0 && S.update(X);
          else if (S.isLight) (f.pushLight(S), S.castShadow && f.pushShadow(S));
          else if (S.isSprite) {
            if (!S.frustumCulled || Ot.intersectsSprite(S)) {
              W && Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(st);
              let wt = G.update(S),
                Ut = S.material;
              Ut.visible && g.push(S, wt, Ut, K, Kt.z, null);
            }
          } else if ((S.isMesh || S.isLine || S.isPoints) && (!S.frustumCulled || Ot.intersectsObject(S))) {
            let wt = G.update(S),
              Ut = S.material;
            if (
              (W &&
                (S.boundingSphere !== void 0
                  ? (S.boundingSphere === null && S.computeBoundingSphere(), Kt.copy(S.boundingSphere.center))
                  : (wt.boundingSphere === null && wt.computeBoundingSphere(), Kt.copy(wt.boundingSphere.center)),
                Kt.applyMatrix4(S.matrixWorld).applyMatrix4(st)),
              Array.isArray(Ut))
            ) {
              let St = wt.groups;
              for (let Wt = 0, Yt = St.length; Wt < Yt; Wt++) {
                let Xt = St[Wt],
                  xe = Ut[Xt.materialIndex];
                xe && xe.visible && g.push(S, wt, xe, K, Kt.z, Xt);
              }
            } else Ut.visible && g.push(S, wt, Ut, K, Kt.z, null);
          }
        }
        let dt = S.children;
        for (let wt = 0, Ut = dt.length; wt < Ut; wt++) Wu(dt[wt], X, K, W);
      }
      function a0(S, X, K, W) {
        let J = S.opaque,
          dt = S.transmissive,
          wt = S.transparent;
        (f.setupLightsView(K),
          Ht === !0 && mt.setGlobalState(b.clippingPlanes, K),
          W && Ct.viewport(A.copy(W)),
          J.length > 0 && ec(J, X, K),
          dt.length > 0 && ec(dt, X, K),
          wt.length > 0 && ec(wt, X, K),
          Ct.buffers.depth.setTest(!0),
          Ct.buffers.depth.setMask(!0),
          Ct.buffers.color.setMask(!0),
          Ct.setPolygonOffset(!1));
      }
      function l0(S, X, K, W) {
        if ((K.isScene === !0 ? K.overrideMaterial : null) !== null) return;
        f.state.transmissionRenderTarget[W.id] === void 0 &&
          (f.state.transmissionRenderTarget[W.id] = new jn(1, 1, {
            generateMipmaps: !0,
            type: oe.has("EXT_color_buffer_half_float") || oe.has("EXT_color_buffer_float") ? us : vi,
            minFilter: ti,
            samples: 4,
            stencilBuffer: r,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            colorSpace: ye.workingColorSpace,
          }));
        let dt = f.state.transmissionRenderTarget[W.id],
          wt = W.viewport || A;
        dt.setSize(wt.z * b.transmissionResolutionScale, wt.w * b.transmissionResolutionScale);
        let Ut = b.getRenderTarget(),
          St = b.getActiveCubeFace(),
          Wt = b.getActiveMipmapLevel();
        (b.setRenderTarget(dt),
          b.getClearColor(C),
          (F = b.getClearAlpha()),
          F < 1 && b.setClearColor(16777215, 0.5),
          b.clear(),
          be && Dt.render(K));
        let Yt = b.toneMapping;
        b.toneMapping = qi;
        let Xt = W.viewport;
        if (
          (W.viewport !== void 0 && (W.viewport = void 0),
          f.setupLightsView(W),
          Ht === !0 && mt.setGlobalState(b.clippingPlanes, W),
          ec(S, K, W),
          ue.updateMultisampleRenderTarget(dt),
          ue.updateRenderTargetMipmap(dt),
          oe.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let xe = !1;
          for (let Ne = 0, un = X.length; Ne < un; Ne++) {
            let Ze = X[Ne],
              He = Ze.object,
              Gt = Ze.geometry,
              on = Ze.material,
              Ee = Ze.group;
            if (on.side === Ge && He.layers.test(W.layers)) {
              let pi = on.side;
              ((on.side = Mn), (on.needsUpdate = !0), c0(He, K, W, Gt, on, Ee), (on.side = pi), (on.needsUpdate = !0), (xe = !0));
            }
          }
          xe === !0 && (ue.updateMultisampleRenderTarget(dt), ue.updateRenderTargetMipmap(dt));
        }
        (b.setRenderTarget(Ut, St, Wt), b.setClearColor(C, F), Xt !== void 0 && (W.viewport = Xt), (b.toneMapping = Yt));
      }
      function ec(S, X, K) {
        let W = X.isScene === !0 ? X.overrideMaterial : null;
        for (let J = 0, dt = S.length; J < dt; J++) {
          let wt = S[J],
            Ut = wt.object,
            St = wt.geometry,
            Wt = wt.group,
            Yt = wt.material;
          (Yt.allowOverride === !0 && W !== null && (Yt = W), Ut.layers.test(K.layers) && c0(Ut, X, K, St, Yt, Wt));
        }
      }
      function c0(S, X, K, W, J, dt) {
        (S.onBeforeRender(b, X, K, W, J, dt),
          S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse, S.matrixWorld),
          S.normalMatrix.getNormalMatrix(S.modelViewMatrix),
          J.onBeforeRender(b, X, K, W, S, dt),
          J.transparent === !0 && J.side === Ge && J.forceSinglePass === !1
            ? ((J.side = Mn),
              (J.needsUpdate = !0),
              b.renderBufferDirect(K, X, W, J, S, dt),
              (J.side = Ki),
              (J.needsUpdate = !0),
              b.renderBufferDirect(K, X, W, J, S, dt),
              (J.side = Ge))
            : b.renderBufferDirect(K, X, W, J, S, dt),
          S.onAfterRender(b, X, K, W, J, dt));
      }
      function nc(S, X, K) {
        X.isScene !== !0 && (X = Bt);
        let W = Lt.get(S),
          J = f.state.lights,
          dt = f.state.shadowsArray,
          wt = J.state.version,
          Ut = et.getParameters(S, J.state, dt, X, K),
          St = et.getProgramCacheKey(Ut),
          Wt = W.programs;
        ((W.environment = S.isMeshStandardMaterial ? X.environment : null),
          (W.fog = X.fog),
          (W.envMap = (S.isMeshStandardMaterial ? gn : Dn).get(S.envMap || W.environment)),
          (W.envMapRotation = W.environment !== null && S.envMap === null ? X.environmentRotation : S.envMapRotation),
          Wt === void 0 && (S.addEventListener("dispose", at), (Wt = new Map()), (W.programs = Wt)));
        let Yt = Wt.get(St);
        if (Yt !== void 0) {
          if (W.currentProgram === Yt && W.lightsStateVersion === wt) return (u0(S, Ut), Yt);
        } else
          ((Ut.uniforms = et.getUniforms(S)),
            S.onBeforeCompile(Ut, b),
            (Yt = et.acquireProgram(Ut, St)),
            Wt.set(St, Yt),
            (W.uniforms = Ut.uniforms));
        let Xt = W.uniforms;
        return (
          ((!S.isShaderMaterial && !S.isRawShaderMaterial) || S.clipping === !0) && (Xt.clippingPlanes = mt.uniform),
          u0(S, Ut),
          (W.needsLights = Tx(S)),
          (W.lightsStateVersion = wt),
          W.needsLights &&
            ((Xt.ambientLightColor.value = J.state.ambient),
            (Xt.lightProbe.value = J.state.probe),
            (Xt.directionalLights.value = J.state.directional),
            (Xt.directionalLightShadows.value = J.state.directionalShadow),
            (Xt.spotLights.value = J.state.spot),
            (Xt.spotLightShadows.value = J.state.spotShadow),
            (Xt.rectAreaLights.value = J.state.rectArea),
            (Xt.ltc_1.value = J.state.rectAreaLTC1),
            (Xt.ltc_2.value = J.state.rectAreaLTC2),
            (Xt.pointLights.value = J.state.point),
            (Xt.pointLightShadows.value = J.state.pointShadow),
            (Xt.hemisphereLights.value = J.state.hemi),
            (Xt.directionalShadowMap.value = J.state.directionalShadowMap),
            (Xt.directionalShadowMatrix.value = J.state.directionalShadowMatrix),
            (Xt.spotShadowMap.value = J.state.spotShadowMap),
            (Xt.spotLightMatrix.value = J.state.spotLightMatrix),
            (Xt.spotLightMap.value = J.state.spotLightMap),
            (Xt.pointShadowMap.value = J.state.pointShadowMap),
            (Xt.pointShadowMatrix.value = J.state.pointShadowMatrix)),
          (W.currentProgram = Yt),
          (W.uniformsList = null),
          Yt
        );
      }
      function h0(S) {
        if (S.uniformsList === null) {
          let X = S.currentProgram.getUniforms();
          S.uniformsList = ra.seqWithValue(X.seq, S.uniforms);
        }
        return S.uniformsList;
      }
      function u0(S, X) {
        let K = Lt.get(S);
        ((K.outputColorSpace = X.outputColorSpace),
          (K.batching = X.batching),
          (K.batchingColor = X.batchingColor),
          (K.instancing = X.instancing),
          (K.instancingColor = X.instancingColor),
          (K.instancingMorph = X.instancingMorph),
          (K.skinning = X.skinning),
          (K.morphTargets = X.morphTargets),
          (K.morphNormals = X.morphNormals),
          (K.morphColors = X.morphColors),
          (K.morphTargetsCount = X.morphTargetsCount),
          (K.numClippingPlanes = X.numClippingPlanes),
          (K.numIntersection = X.numClipIntersection),
          (K.vertexAlphas = X.vertexAlphas),
          (K.vertexTangents = X.vertexTangents),
          (K.toneMapping = X.toneMapping));
      }
      function Mx(S, X, K, W, J) {
        (X.isScene !== !0 && (X = Bt), ue.resetTextureUnits());
        let dt = X.fog,
          wt = W.isMeshStandardMaterial ? X.environment : null,
          Ut = I === null ? b.outputColorSpace : I.isXRRenderTarget === !0 ? I.texture.colorSpace : Rn,
          St = (W.isMeshStandardMaterial ? gn : Dn).get(W.envMap || wt),
          Wt = W.vertexColors === !0 && !!K.attributes.color && K.attributes.color.itemSize === 4,
          Yt = !!K.attributes.tangent && (!!W.normalMap || W.anisotropy > 0),
          Xt = !!K.morphAttributes.position,
          xe = !!K.morphAttributes.normal,
          Ne = !!K.morphAttributes.color,
          un = qi;
        W.toneMapped && (I === null || I.isXRRenderTarget === !0) && (un = b.toneMapping);
        let Ze = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color,
          He = Ze !== void 0 ? Ze.length : 0,
          Gt = Lt.get(W),
          on = f.state.lights;
        if (Ht === !0 && (Q === !0 || S !== M)) {
          let Qn = S === M && W.id === T;
          mt.setState(W, S, Qn);
        }
        let Ee = !1;
        W.version === Gt.__version
          ? ((Gt.needsLights && Gt.lightsStateVersion !== on.state.version) ||
              Gt.outputColorSpace !== Ut ||
              (J.isBatchedMesh && Gt.batching === !1) ||
              (!J.isBatchedMesh && Gt.batching === !0) ||
              (J.isBatchedMesh && Gt.batchingColor === !0 && J.colorTexture === null) ||
              (J.isBatchedMesh && Gt.batchingColor === !1 && J.colorTexture !== null) ||
              (J.isInstancedMesh && Gt.instancing === !1) ||
              (!J.isInstancedMesh && Gt.instancing === !0) ||
              (J.isSkinnedMesh && Gt.skinning === !1) ||
              (!J.isSkinnedMesh && Gt.skinning === !0) ||
              (J.isInstancedMesh && Gt.instancingColor === !0 && J.instanceColor === null) ||
              (J.isInstancedMesh && Gt.instancingColor === !1 && J.instanceColor !== null) ||
              (J.isInstancedMesh && Gt.instancingMorph === !0 && J.morphTexture === null) ||
              (J.isInstancedMesh && Gt.instancingMorph === !1 && J.morphTexture !== null) ||
              Gt.envMap !== St ||
              (W.fog === !0 && Gt.fog !== dt) ||
              (Gt.numClippingPlanes !== void 0 && (Gt.numClippingPlanes !== mt.numPlanes || Gt.numIntersection !== mt.numIntersection)) ||
              Gt.vertexAlphas !== Wt ||
              Gt.vertexTangents !== Yt ||
              Gt.morphTargets !== Xt ||
              Gt.morphNormals !== xe ||
              Gt.morphColors !== Ne ||
              Gt.toneMapping !== un ||
              Gt.morphTargetsCount !== He) &&
            (Ee = !0)
          : ((Ee = !0), (Gt.__version = W.version));
        let pi = Gt.currentProgram;
        Ee === !0 && (pi = nc(W, X, J));
        let To = !1,
          mi = !1,
          Da = !1,
          an = pi.getUniforms(),
          Ri = Gt.uniforms;
        if ((Ct.useProgram(pi.program) && ((To = !0), (mi = !0), (Da = !0)), W.id !== T && ((T = W.id), (mi = !0)), To || M !== S)) {
          (Ct.buffers.depth.getReversed() && S.reversedDepth !== !0 && ((S._reversedDepth = !0), S.updateProjectionMatrix()),
            an.setValue(N, "projectionMatrix", S.projectionMatrix),
            an.setValue(N, "viewMatrix", S.matrixWorldInverse));
          let si = an.map.cameraPosition;
          (si !== void 0 && si.setValue(N, Mt.setFromMatrixPosition(S.matrixWorld)),
            Qt.logarithmicDepthBuffer && an.setValue(N, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)),
            (W.isMeshPhongMaterial ||
              W.isMeshToonMaterial ||
              W.isMeshLambertMaterial ||
              W.isMeshBasicMaterial ||
              W.isMeshStandardMaterial ||
              W.isShaderMaterial) &&
              an.setValue(N, "isOrthographic", S.isOrthographicCamera === !0),
            M !== S && ((M = S), (mi = !0), (Da = !0)));
        }
        if (J.isSkinnedMesh) {
          (an.setOptional(N, J, "bindMatrix"), an.setOptional(N, J, "bindMatrixInverse"));
          let Qn = J.skeleton;
          Qn && (Qn.boneTexture === null && Qn.computeBoneTexture(), an.setValue(N, "boneTexture", Qn.boneTexture, ue));
        }
        J.isBatchedMesh &&
          (an.setOptional(N, J, "batchingTexture"),
          an.setValue(N, "batchingTexture", J._matricesTexture, ue),
          an.setOptional(N, J, "batchingIdTexture"),
          an.setValue(N, "batchingIdTexture", J._indirectTexture, ue),
          an.setOptional(N, J, "batchingColorTexture"),
          J._colorsTexture !== null && an.setValue(N, "batchingColorTexture", J._colorsTexture, ue));
        let Ai = K.morphAttributes;
        if (
          ((Ai.position !== void 0 || Ai.normal !== void 0 || Ai.color !== void 0) && ft.update(J, K, pi),
          (mi || Gt.receiveShadow !== J.receiveShadow) &&
            ((Gt.receiveShadow = J.receiveShadow), an.setValue(N, "receiveShadow", J.receiveShadow)),
          W.isMeshGouraudMaterial &&
            W.envMap !== null &&
            ((Ri.envMap.value = St), (Ri.flipEnvMap.value = St.isCubeTexture && St.isRenderTargetTexture === !1 ? -1 : 1)),
          W.isMeshStandardMaterial && W.envMap === null && X.environment !== null && (Ri.envMapIntensity.value = X.environmentIntensity),
          mi &&
            (an.setValue(N, "toneMappingExposure", b.toneMappingExposure),
            Gt.needsLights && wx(Ri, Da),
            dt && W.fog === !0 && ht.refreshFogUniforms(Ri, dt),
            ht.refreshMaterialUniforms(Ri, W, L, H, f.state.transmissionRenderTarget[S.id]),
            ra.upload(N, h0(Gt), Ri, ue)),
          W.isShaderMaterial && W.uniformsNeedUpdate === !0 && (ra.upload(N, h0(Gt), Ri, ue), (W.uniformsNeedUpdate = !1)),
          W.isSpriteMaterial && an.setValue(N, "center", J.center),
          an.setValue(N, "modelViewMatrix", J.modelViewMatrix),
          an.setValue(N, "normalMatrix", J.normalMatrix),
          an.setValue(N, "modelMatrix", J.matrixWorld),
          W.isShaderMaterial || W.isRawShaderMaterial)
        ) {
          let Qn = W.uniformsGroups;
          for (let si = 0, qu = Qn.length; si < qu; si++) {
            let Fr = Qn[si];
            (he.update(Fr, pi), he.bind(Fr, pi));
          }
        }
        return pi;
      }
      function wx(S, X) {
        ((S.ambientLightColor.needsUpdate = X),
          (S.lightProbe.needsUpdate = X),
          (S.directionalLights.needsUpdate = X),
          (S.directionalLightShadows.needsUpdate = X),
          (S.pointLights.needsUpdate = X),
          (S.pointLightShadows.needsUpdate = X),
          (S.spotLights.needsUpdate = X),
          (S.spotLightShadows.needsUpdate = X),
          (S.rectAreaLights.needsUpdate = X),
          (S.hemisphereLights.needsUpdate = X));
      }
      function Tx(S) {
        return (
          S.isMeshLambertMaterial ||
          S.isMeshToonMaterial ||
          S.isMeshPhongMaterial ||
          S.isMeshStandardMaterial ||
          S.isShadowMaterial ||
          (S.isShaderMaterial && S.lights === !0)
        );
      }
      ((this.getActiveCubeFace = function () {
        return w;
      }),
        (this.getActiveMipmapLevel = function () {
          return R;
        }),
        (this.getRenderTarget = function () {
          return I;
        }),
        (this.setRenderTargetTextures = function (S, X, K) {
          let W = Lt.get(S);
          ((W.__autoAllocateDepthBuffer = S.resolveDepthBuffer === !1),
            W.__autoAllocateDepthBuffer === !1 && (W.__useRenderToTexture = !1),
            (Lt.get(S.texture).__webglTexture = X),
            (Lt.get(S.depthTexture).__webglTexture = W.__autoAllocateDepthBuffer ? void 0 : K),
            (W.__hasExternalTextures = !0));
        }),
        (this.setRenderTargetFramebuffer = function (S, X) {
          let K = Lt.get(S);
          ((K.__webglFramebuffer = X), (K.__useDefaultFramebuffer = X === void 0));
        }));
      let Ex = N.createFramebuffer();
      ((this.setRenderTarget = function (S, X = 0, K = 0) {
        ((I = S), (w = X), (R = K));
        let W = !0,
          J = null,
          dt = !1,
          wt = !1;
        if (S) {
          let St = Lt.get(S);
          if (St.__useDefaultFramebuffer !== void 0) (Ct.bindFramebuffer(N.FRAMEBUFFER, null), (W = !1));
          else if (St.__webglFramebuffer === void 0) ue.setupRenderTarget(S);
          else if (St.__hasExternalTextures) ue.rebindTextures(S, Lt.get(S.texture).__webglTexture, Lt.get(S.depthTexture).__webglTexture);
          else if (S.depthBuffer) {
            let Xt = S.depthTexture;
            if (St.__boundDepthTexture !== Xt) {
              if (Xt !== null && Lt.has(Xt) && (S.width !== Xt.image.width || S.height !== Xt.image.height))
                throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              ue.setupDepthRenderbuffer(S);
            }
          }
          let Wt = S.texture;
          (Wt.isData3DTexture || Wt.isDataArrayTexture || Wt.isCompressedArrayTexture) && (wt = !0);
          let Yt = Lt.get(S).__webglFramebuffer;
          (S.isWebGLCubeRenderTarget
            ? (Array.isArray(Yt[X]) ? (J = Yt[X][K]) : (J = Yt[X]), (dt = !0))
            : S.samples > 0 && ue.useMultisampledRTT(S) === !1
              ? (J = Lt.get(S).__webglMultisampledFramebuffer)
              : Array.isArray(Yt)
                ? (J = Yt[K])
                : (J = Yt),
            A.copy(S.viewport),
            k.copy(S.scissor),
            (U = S.scissorTest));
        } else (A.copy(q).multiplyScalar(L).floor(), k.copy(it).multiplyScalar(L).floor(), (U = It));
        if (
          (K !== 0 && (J = Ex),
          Ct.bindFramebuffer(N.FRAMEBUFFER, J) && W && Ct.drawBuffers(S, J),
          Ct.viewport(A),
          Ct.scissor(k),
          Ct.setScissorTest(U),
          dt)
        ) {
          let St = Lt.get(S.texture);
          N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + X, St.__webglTexture, K);
        } else if (wt) {
          let St = X;
          for (let Wt = 0; Wt < S.textures.length; Wt++) {
            let Yt = Lt.get(S.textures[Wt]);
            N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0 + Wt, Yt.__webglTexture, K, St);
          }
        } else if (S !== null && K !== 0) {
          let St = Lt.get(S.texture);
          N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, St.__webglTexture, K);
        }
        T = -1;
      }),
        (this.readRenderTargetPixels = function (S, X, K, W, J, dt, wt, Ut = 0) {
          if (!(S && S.isWebGLRenderTarget)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            return;
          }
          let St = Lt.get(S).__webglFramebuffer;
          if ((S.isWebGLCubeRenderTarget && wt !== void 0 && (St = St[wt]), St)) {
            Ct.bindFramebuffer(N.FRAMEBUFFER, St);
            try {
              let Wt = S.textures[Ut],
                Yt = Wt.format,
                Xt = Wt.type;
              if (!Qt.textureFormatReadable(Yt)) {
                console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                return;
              }
              if (!Qt.textureTypeReadable(Xt)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
                return;
              }
              X >= 0 &&
                X <= S.width - W &&
                K >= 0 &&
                K <= S.height - J &&
                (S.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Ut),
                N.readPixels(X, K, W, J, zt.convert(Yt), zt.convert(Xt), dt));
            } finally {
              let Wt = I !== null ? Lt.get(I).__webglFramebuffer : null;
              Ct.bindFramebuffer(N.FRAMEBUFFER, Wt);
            }
          }
        }),
        (this.readRenderTargetPixelsAsync = async function (S, X, K, W, J, dt, wt, Ut = 0) {
          if (!(S && S.isWebGLRenderTarget))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          let St = Lt.get(S).__webglFramebuffer;
          if ((S.isWebGLCubeRenderTarget && wt !== void 0 && (St = St[wt]), St))
            if (X >= 0 && X <= S.width - W && K >= 0 && K <= S.height - J) {
              Ct.bindFramebuffer(N.FRAMEBUFFER, St);
              let Wt = S.textures[Ut],
                Yt = Wt.format,
                Xt = Wt.type;
              if (!Qt.textureFormatReadable(Yt))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
                );
              if (!Qt.textureTypeReadable(Xt))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              let xe = N.createBuffer();
              (N.bindBuffer(N.PIXEL_PACK_BUFFER, xe),
                N.bufferData(N.PIXEL_PACK_BUFFER, dt.byteLength, N.STREAM_READ),
                S.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Ut),
                N.readPixels(X, K, W, J, zt.convert(Yt), zt.convert(Xt), 0));
              let Ne = I !== null ? Lt.get(I).__webglFramebuffer : null;
              Ct.bindFramebuffer(N.FRAMEBUFFER, Ne);
              let un = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                N.flush(),
                await km(N, un, 4),
                N.bindBuffer(N.PIXEL_PACK_BUFFER, xe),
                N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, dt),
                N.deleteBuffer(xe),
                N.deleteSync(un),
                dt
              );
            } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }),
        (this.copyFramebufferToTexture = function (S, X = null, K = 0) {
          let W = Math.pow(2, -K),
            J = Math.floor(S.image.width * W),
            dt = Math.floor(S.image.height * W),
            wt = X !== null ? X.x : 0,
            Ut = X !== null ? X.y : 0;
          (ue.setTexture2D(S, 0), N.copyTexSubImage2D(N.TEXTURE_2D, K, 0, 0, wt, Ut, J, dt), Ct.unbindTexture());
        }));
      let Sx = N.createFramebuffer(),
        Rx = N.createFramebuffer();
      ((this.copyTextureToTexture = function (S, X, K = null, W = null, J = 0, dt = null) {
        dt === null &&
          (J !== 0
            ? (Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
              (dt = J),
              (J = 0))
            : (dt = 0));
        let wt,
          Ut,
          St,
          Wt,
          Yt,
          Xt,
          xe,
          Ne,
          un,
          Ze = S.isCompressedTexture ? S.mipmaps[dt] : S.image;
        if (K !== null)
          ((wt = K.max.x - K.min.x),
            (Ut = K.max.y - K.min.y),
            (St = K.isBox3 ? K.max.z - K.min.z : 1),
            (Wt = K.min.x),
            (Yt = K.min.y),
            (Xt = K.isBox3 ? K.min.z : 0));
        else {
          let Ai = Math.pow(2, -J);
          ((wt = Math.floor(Ze.width * Ai)),
            (Ut = Math.floor(Ze.height * Ai)),
            S.isDataArrayTexture ? (St = Ze.depth) : S.isData3DTexture ? (St = Math.floor(Ze.depth * Ai)) : (St = 1),
            (Wt = 0),
            (Yt = 0),
            (Xt = 0));
        }
        W !== null ? ((xe = W.x), (Ne = W.y), (un = W.z)) : ((xe = 0), (Ne = 0), (un = 0));
        let He = zt.convert(X.format),
          Gt = zt.convert(X.type),
          on;
        (X.isData3DTexture
          ? (ue.setTexture3D(X, 0), (on = N.TEXTURE_3D))
          : X.isDataArrayTexture || X.isCompressedArrayTexture
            ? (ue.setTexture2DArray(X, 0), (on = N.TEXTURE_2D_ARRAY))
            : (ue.setTexture2D(X, 0), (on = N.TEXTURE_2D)),
          N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, X.flipY),
          N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, X.premultiplyAlpha),
          N.pixelStorei(N.UNPACK_ALIGNMENT, X.unpackAlignment));
        let Ee = N.getParameter(N.UNPACK_ROW_LENGTH),
          pi = N.getParameter(N.UNPACK_IMAGE_HEIGHT),
          To = N.getParameter(N.UNPACK_SKIP_PIXELS),
          mi = N.getParameter(N.UNPACK_SKIP_ROWS),
          Da = N.getParameter(N.UNPACK_SKIP_IMAGES);
        (N.pixelStorei(N.UNPACK_ROW_LENGTH, Ze.width),
          N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Ze.height),
          N.pixelStorei(N.UNPACK_SKIP_PIXELS, Wt),
          N.pixelStorei(N.UNPACK_SKIP_ROWS, Yt),
          N.pixelStorei(N.UNPACK_SKIP_IMAGES, Xt));
        let an = S.isDataArrayTexture || S.isData3DTexture,
          Ri = X.isDataArrayTexture || X.isData3DTexture;
        if (S.isDepthTexture) {
          let Ai = Lt.get(S),
            Qn = Lt.get(X),
            si = Lt.get(Ai.__renderTarget),
            qu = Lt.get(Qn.__renderTarget);
          (Ct.bindFramebuffer(N.READ_FRAMEBUFFER, si.__webglFramebuffer), Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER, qu.__webglFramebuffer));
          for (let Fr = 0; Fr < St; Fr++)
            (an &&
              (N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Lt.get(S).__webglTexture, J, Xt + Fr),
              N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Lt.get(X).__webglTexture, dt, un + Fr)),
              N.blitFramebuffer(Wt, Yt, wt, Ut, xe, Ne, wt, Ut, N.DEPTH_BUFFER_BIT, N.NEAREST));
          (Ct.bindFramebuffer(N.READ_FRAMEBUFFER, null), Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER, null));
        } else if (J !== 0 || S.isRenderTargetTexture || Lt.has(S)) {
          let Ai = Lt.get(S),
            Qn = Lt.get(X);
          (Ct.bindFramebuffer(N.READ_FRAMEBUFFER, Sx), Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER, Rx));
          for (let si = 0; si < St; si++)
            (an
              ? N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Ai.__webglTexture, J, Xt + si)
              : N.framebufferTexture2D(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Ai.__webglTexture, J),
              Ri
                ? N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Qn.__webglTexture, dt, un + si)
                : N.framebufferTexture2D(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Qn.__webglTexture, dt),
              J !== 0
                ? N.blitFramebuffer(Wt, Yt, wt, Ut, xe, Ne, wt, Ut, N.COLOR_BUFFER_BIT, N.NEAREST)
                : Ri
                  ? N.copyTexSubImage3D(on, dt, xe, Ne, un + si, Wt, Yt, wt, Ut)
                  : N.copyTexSubImage2D(on, dt, xe, Ne, Wt, Yt, wt, Ut));
          (Ct.bindFramebuffer(N.READ_FRAMEBUFFER, null), Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER, null));
        } else
          Ri
            ? S.isDataTexture || S.isData3DTexture
              ? N.texSubImage3D(on, dt, xe, Ne, un, wt, Ut, St, He, Gt, Ze.data)
              : X.isCompressedArrayTexture
                ? N.compressedTexSubImage3D(on, dt, xe, Ne, un, wt, Ut, St, He, Ze.data)
                : N.texSubImage3D(on, dt, xe, Ne, un, wt, Ut, St, He, Gt, Ze)
            : S.isDataTexture
              ? N.texSubImage2D(N.TEXTURE_2D, dt, xe, Ne, wt, Ut, He, Gt, Ze.data)
              : S.isCompressedTexture
                ? N.compressedTexSubImage2D(N.TEXTURE_2D, dt, xe, Ne, Ze.width, Ze.height, He, Ze.data)
                : N.texSubImage2D(N.TEXTURE_2D, dt, xe, Ne, wt, Ut, He, Gt, Ze);
        (N.pixelStorei(N.UNPACK_ROW_LENGTH, Ee),
          N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, pi),
          N.pixelStorei(N.UNPACK_SKIP_PIXELS, To),
          N.pixelStorei(N.UNPACK_SKIP_ROWS, mi),
          N.pixelStorei(N.UNPACK_SKIP_IMAGES, Da),
          dt === 0 && X.generateMipmaps && N.generateMipmap(on),
          Ct.unbindTexture());
      }),
        (this.initRenderTarget = function (S) {
          Lt.get(S).__webglFramebuffer === void 0 && ue.setupRenderTarget(S);
        }),
        (this.initTexture = function (S) {
          (S.isCubeTexture
            ? ue.setTextureCube(S, 0)
            : S.isData3DTexture
              ? ue.setTexture3D(S, 0)
              : S.isDataArrayTexture || S.isCompressedArrayTexture
                ? ue.setTexture2DArray(S, 0)
                : ue.setTexture2D(S, 0),
            Ct.unbindTexture());
        }),
        (this.resetState = function () {
          ((w = 0), (R = 0), (I = null), Ct.reset(), _t.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    get coordinateSystem() {
      return Gi;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t) {
      this._outputColorSpace = t;
      let e = this.getContext();
      ((e.drawingBufferColorSpace = ye._getDrawingBufferColorSpace(t)), (e.unpackColorSpace = ye._getUnpackColorSpace()));
    }
  };
  function Er(i, t = !1) {
    let e = i[0].index !== null,
      n = new Set(Object.keys(i[0].attributes)),
      s = new Set(Object.keys(i[0].morphAttributes)),
      r = {},
      o = {},
      l = i[0].morphTargetsRelative,
      a = new pe(),
      c = 0;
    for (let u = 0; u < i.length; ++u) {
      let h = i[u],
        d = 0;
      if (e !== (h.index !== null))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
          ),
          null
        );
      for (let p in h.attributes) {
        if (!n.has(p))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                u +
                '. All geometries must have compatible attributes; make sure "' +
                p +
                '" attribute exists among all geometries, or in none of them.',
            ),
            null
          );
        (r[p] === void 0 && (r[p] = []), r[p].push(h.attributes[p]), d++);
      }
      if (d !== n.size)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              ". Make sure all geometries have the same number of attributes.",
          ),
          null
        );
      if (l !== h.morphTargetsRelative)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              ". .morphTargetsRelative must be consistent throughout all geometries.",
          ),
          null
        );
      for (let p in h.morphAttributes) {
        if (!s.has(p))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                u +
                ".  .morphAttributes must be consistent throughout all geometries.",
            ),
            null
          );
        (o[p] === void 0 && (o[p] = []), o[p].push(h.morphAttributes[p]));
      }
      if (t) {
        let p;
        if (e) p = h.index.count;
        else if (h.attributes.position !== void 0) p = h.attributes.position.count;
        else
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                u +
                ". The geometry must have either an index or a position attribute",
            ),
            null
          );
        (a.addGroup(c, p, u), (c += p));
      }
    }
    if (e) {
      let u = 0,
        h = [];
      for (let d = 0; d < i.length; ++d) {
        let p = i[d].index;
        for (let m = 0; m < p.count; ++m) h.push(p.getX(m) + u);
        u += i[d].attributes.position.count;
      }
      a.setIndex(h);
    }
    for (let u in r) {
      let h = gg(r[u]);
      if (!h)
        return (console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null);
      a.setAttribute(u, h);
    }
    for (let u in o) {
      let h = o[u][0].length;
      if (h === 0) break;
      ((a.morphAttributes = a.morphAttributes || {}), (a.morphAttributes[u] = []));
      for (let d = 0; d < h; ++d) {
        let p = [];
        for (let x = 0; x < o[u].length; ++x) p.push(o[u][x][d]);
        let m = gg(p);
        if (!m)
          return (
            console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."),
            null
          );
        a.morphAttributes[u].push(m);
      }
    }
    return a;
  }
  function gg(i) {
    let t,
      e,
      n,
      s = -1,
      r = 0;
    for (let c = 0; c < i.length; ++c) {
      let u = i[c];
      if ((t === void 0 && (t = u.array.constructor), t !== u.array.constructor))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
          ),
          null
        );
      if ((e === void 0 && (e = u.itemSize), e !== u.itemSize))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
          ),
          null
        );
      if ((n === void 0 && (n = u.normalized), n !== u.normalized))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
          ),
          null
        );
      if ((s === -1 && (s = u.gpuType), s !== u.gpuType))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
          ),
          null
        );
      r += u.count * e;
    }
    let o = new t(r),
      l = new se(o, e, n),
      a = 0;
    for (let c = 0; c < i.length; ++c) {
      let u = i[c];
      if (u.isInterleavedBufferAttribute) {
        let h = a / e;
        for (let d = 0, p = u.count; d < p; d++)
          for (let m = 0; m < e; m++) {
            let x = u.getComponent(d, m);
            l.setComponent(d + h, m, x);
          }
      } else o.set(u.array, a);
      a += u.count * e;
    }
    return (s !== void 0 && (l.gpuType = s), l);
  }
  function Ef(i, t) {
    if (t === Zd) return (console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), i);
    if (t === na || t === wl) {
      let e = i.getIndex();
      if (e === null) {
        let o = [],
          l = i.getAttribute("position");
        if (l !== void 0) {
          for (let a = 0; a < l.count; a++) o.push(a);
          (i.setIndex(o), (e = i.getIndex()));
        } else
          return (
            console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),
            i
          );
      }
      let n = e.count - 2,
        s = [];
      if (t === na) for (let o = 1; o <= n; o++) (s.push(e.getX(0)), s.push(e.getX(o)), s.push(e.getX(o + 1)));
      else
        for (let o = 0; o < n; o++)
          o % 2 === 0
            ? (s.push(e.getX(o)), s.push(e.getX(o + 1)), s.push(e.getX(o + 2)))
            : (s.push(e.getX(o + 2)), s.push(e.getX(o + 1)), s.push(e.getX(o)));
      s.length / 3 !== n &&
        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
      let r = i.clone();
      return (r.setIndex(s), r.clearGroups(), r);
    } else return (console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), i);
  }
  var Yh = class extends cs {
    constructor(t) {
      (super(t),
        (this.dracoLoader = null),
        (this.ktx2Loader = null),
        (this.meshoptDecoder = null),
        (this.pluginCallbacks = []),
        this.register(function (e) {
          return new Cf(e);
        }),
        this.register(function (e) {
          return new Lf(e);
        }),
        this.register(function (e) {
          return new Vf(e);
        }),
        this.register(function (e) {
          return new Of(e);
        }),
        this.register(function (e) {
          return new Xf(e);
        }),
        this.register(function (e) {
          return new Df(e);
        }),
        this.register(function (e) {
          return new zf(e);
        }),
        this.register(function (e) {
          return new kf(e);
        }),
        this.register(function (e) {
          return new Ff(e);
        }),
        this.register(function (e) {
          return new Pf(e);
        }),
        this.register(function (e) {
          return new Nf(e);
        }),
        this.register(function (e) {
          return new $f(e);
        }),
        this.register(function (e) {
          return new Bf(e);
        }),
        this.register(function (e) {
          return new Hf(e);
        }),
        this.register(function (e) {
          return new If(e);
        }),
        this.register(function (e) {
          return new Jf(e);
        }),
        this.register(function (e) {
          return new Gf(e);
        }));
    }
    load(t, e, n, s) {
      let r = this,
        o;
      if (this.resourcePath !== "") o = this.resourcePath;
      else if (this.path !== "") {
        let c = qs.extractUrlBase(t);
        o = qs.resolveURL(c, this.path);
      } else o = qs.extractUrlBase(t);
      this.manager.itemStart(t);
      let l = function (c) {
          (s ? s(c) : console.error(c), r.manager.itemError(t), r.manager.itemEnd(t));
        },
        a = new Zo(this.manager);
      (a.setPath(this.path),
        a.setResponseType("arraybuffer"),
        a.setRequestHeader(this.requestHeader),
        a.setWithCredentials(this.withCredentials),
        a.load(
          t,
          function (c) {
            try {
              r.parse(
                c,
                o,
                function (u) {
                  (e(u), r.manager.itemEnd(t));
                },
                l,
              );
            } catch (u) {
              l(u);
            }
          },
          n,
          l,
        ));
    }
    setDRACOLoader(t) {
      return ((this.dracoLoader = t), this);
    }
    setKTX2Loader(t) {
      return ((this.ktx2Loader = t), this);
    }
    setMeshoptDecoder(t) {
      return ((this.meshoptDecoder = t), this);
    }
    register(t) {
      return (this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t), this);
    }
    unregister(t) {
      return (this.pluginCallbacks.indexOf(t) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1), this);
    }
    parse(t, e, n, s) {
      let r,
        o = {},
        l = {},
        a = new TextDecoder();
      if (typeof t == "string") r = JSON.parse(t);
      else if (t instanceof ArrayBuffer)
        if (a.decode(new Uint8Array(t, 0, 4)) === _g) {
          try {
            o[ge.KHR_BINARY_GLTF] = new jf(t);
          } catch (h) {
            s && s(h);
            return;
          }
          r = JSON.parse(o[ge.KHR_BINARY_GLTF].content);
        } else r = JSON.parse(a.decode(t));
      else r = t;
      if (r.asset === void 0 || r.asset.version[0] < 2) {
        s && s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
        return;
      }
      let c = new tp(r, {
        path: e || this.resourcePath || "",
        crossOrigin: this.crossOrigin,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder,
      });
      c.fileLoader.setRequestHeader(this.requestHeader);
      for (let u = 0; u < this.pluginCallbacks.length; u++) {
        let h = this.pluginCallbacks[u](c);
        (h.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), (l[h.name] = h), (o[h.name] = !0));
      }
      if (r.extensionsUsed)
        for (let u = 0; u < r.extensionsUsed.length; ++u) {
          let h = r.extensionsUsed[u],
            d = r.extensionsRequired || [];
          switch (h) {
            case ge.KHR_MATERIALS_UNLIT:
              o[h] = new Uf();
              break;
            case ge.KHR_DRACO_MESH_COMPRESSION:
              o[h] = new Kf(r, this.dracoLoader);
              break;
            case ge.KHR_TEXTURE_TRANSFORM:
              o[h] = new Wf();
              break;
            case ge.KHR_MESH_QUANTIZATION:
              o[h] = new qf();
              break;
            default:
              d.indexOf(h) >= 0 && l[h] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + h + '".');
          }
        }
      (c.setExtensions(o), c.setPlugins(l), c.parse(n, s));
    }
    parseAsync(t, e) {
      let n = this;
      return new Promise(function (s, r) {
        n.parse(t, e, s, r);
      });
    }
  };
  function hM() {
    let i = {};
    return {
      get: function (t) {
        return i[t];
      },
      add: function (t, e) {
        i[t] = e;
      },
      remove: function (t) {
        delete i[t];
      },
      removeAll: function () {
        i = {};
      },
    };
  }
  var ge = {
      KHR_BINARY_GLTF: "KHR_binary_glTF",
      KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
      KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
      KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
      KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
      KHR_MATERIALS_IOR: "KHR_materials_ior",
      KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
      KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
      KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
      KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
      KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
      KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
      KHR_MATERIALS_VOLUME: "KHR_materials_volume",
      KHR_TEXTURE_BASISU: "KHR_texture_basisu",
      KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
      KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
      KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
      EXT_MATERIALS_BUMP: "EXT_materials_bump",
      EXT_TEXTURE_WEBP: "EXT_texture_webp",
      EXT_TEXTURE_AVIF: "EXT_texture_avif",
      EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
      EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
    },
    If = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_LIGHTS_PUNCTUAL), (this.cache = { refs: {}, uses: {} }));
      }
      _markDefs() {
        let t = this.parser,
          e = this.parser.json.nodes || [];
        for (let n = 0, s = e.length; n < s; n++) {
          let r = e[n];
          r.extensions &&
            r.extensions[this.name] &&
            r.extensions[this.name].light !== void 0 &&
            t._addNodeRef(this.cache, r.extensions[this.name].light);
        }
      }
      _loadLight(t) {
        let e = this.parser,
          n = "light:" + t,
          s = e.cache.get(n);
        if (s) return s;
        let r = e.json,
          a = (((r.extensions && r.extensions[this.name]) || {}).lights || [])[t],
          c,
          u = new bt(16777215);
        a.color !== void 0 && u.setRGB(a.color[0], a.color[1], a.color[2], Rn);
        let h = a.range !== void 0 ? a.range : 0;
        switch (a.type) {
          case "directional":
            ((c = new gl(u)), c.target.position.set(0, 0, -1), c.add(c.target));
            break;
          case "point":
            ((c = new Ks(u)), (c.distance = h));
            break;
          case "spot":
            ((c = new js(u)),
              (c.distance = h),
              (a.spot = a.spot || {}),
              (a.spot.innerConeAngle = a.spot.innerConeAngle !== void 0 ? a.spot.innerConeAngle : 0),
              (a.spot.outerConeAngle = a.spot.outerConeAngle !== void 0 ? a.spot.outerConeAngle : Math.PI / 4),
              (c.angle = a.spot.outerConeAngle),
              (c.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle),
              c.target.position.set(0, 0, -1),
              c.add(c.target));
            break;
          default:
            throw new Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
        }
        return (
          c.position.set(0, 0, 0),
          fs(c, a),
          a.intensity !== void 0 && (c.intensity = a.intensity),
          (c.name = e.createUniqueName(a.name || "light_" + t)),
          (s = Promise.resolve(c)),
          e.cache.add(n, s),
          s
        );
      }
      getDependency(t, e) {
        if (t === "light") return this._loadLight(e);
      }
      createNodeAttachment(t) {
        let e = this,
          n = this.parser,
          r = n.json.nodes[t],
          l = ((r.extensions && r.extensions[this.name]) || {}).light;
        return l === void 0
          ? null
          : this._loadLight(l).then(function (a) {
              return n._getNodeRef(e.cache, l, a);
            });
      }
    },
    Uf = class {
      constructor() {
        this.name = ge.KHR_MATERIALS_UNLIT;
      }
      getMaterialType() {
        return ve;
      }
      extendParams(t, e, n) {
        let s = [];
        ((t.color = new bt(1, 1, 1)), (t.opacity = 1));
        let r = e.pbrMetallicRoughness;
        if (r) {
          if (Array.isArray(r.baseColorFactor)) {
            let o = r.baseColorFactor;
            (t.color.setRGB(o[0], o[1], o[2], Rn), (t.opacity = o[3]));
          }
          r.baseColorTexture !== void 0 && s.push(n.assignTexture(t, "map", r.baseColorTexture, Qe));
        }
        return Promise.all(s);
      }
    },
    Pf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_EMISSIVE_STRENGTH));
      }
      extendMaterialParams(t, e) {
        let s = this.parser.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = s.extensions[this.name].emissiveStrength;
        return (r !== void 0 && (e.emissiveIntensity = r), Promise.resolve());
      }
    },
    Cf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_CLEARCOAT));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        if (
          (o.clearcoatFactor !== void 0 && (e.clearcoat = o.clearcoatFactor),
          o.clearcoatTexture !== void 0 && r.push(n.assignTexture(e, "clearcoatMap", o.clearcoatTexture)),
          o.clearcoatRoughnessFactor !== void 0 && (e.clearcoatRoughness = o.clearcoatRoughnessFactor),
          o.clearcoatRoughnessTexture !== void 0 && r.push(n.assignTexture(e, "clearcoatRoughnessMap", o.clearcoatRoughnessTexture)),
          o.clearcoatNormalTexture !== void 0 &&
            (r.push(n.assignTexture(e, "clearcoatNormalMap", o.clearcoatNormalTexture)), o.clearcoatNormalTexture.scale !== void 0))
        ) {
          let l = o.clearcoatNormalTexture.scale;
          e.clearcoatNormalScale = new Tt(l, l);
        }
        return Promise.all(r);
      }
    },
    Lf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_DISPERSION));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let s = this.parser.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = s.extensions[this.name];
        return ((e.dispersion = r.dispersion !== void 0 ? r.dispersion : 0), Promise.resolve());
      }
    },
    $f = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_IRIDESCENCE));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        return (
          o.iridescenceFactor !== void 0 && (e.iridescence = o.iridescenceFactor),
          o.iridescenceTexture !== void 0 && r.push(n.assignTexture(e, "iridescenceMap", o.iridescenceTexture)),
          o.iridescenceIor !== void 0 && (e.iridescenceIOR = o.iridescenceIor),
          e.iridescenceThicknessRange === void 0 && (e.iridescenceThicknessRange = [100, 400]),
          o.iridescenceThicknessMinimum !== void 0 && (e.iridescenceThicknessRange[0] = o.iridescenceThicknessMinimum),
          o.iridescenceThicknessMaximum !== void 0 && (e.iridescenceThicknessRange[1] = o.iridescenceThicknessMaximum),
          o.iridescenceThicknessTexture !== void 0 && r.push(n.assignTexture(e, "iridescenceThicknessMap", o.iridescenceThicknessTexture)),
          Promise.all(r)
        );
      }
    },
    Df = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_SHEEN));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [];
        ((e.sheenColor = new bt(0, 0, 0)), (e.sheenRoughness = 0), (e.sheen = 1));
        let o = s.extensions[this.name];
        if (o.sheenColorFactor !== void 0) {
          let l = o.sheenColorFactor;
          e.sheenColor.setRGB(l[0], l[1], l[2], Rn);
        }
        return (
          o.sheenRoughnessFactor !== void 0 && (e.sheenRoughness = o.sheenRoughnessFactor),
          o.sheenColorTexture !== void 0 && r.push(n.assignTexture(e, "sheenColorMap", o.sheenColorTexture, Qe)),
          o.sheenRoughnessTexture !== void 0 && r.push(n.assignTexture(e, "sheenRoughnessMap", o.sheenRoughnessTexture)),
          Promise.all(r)
        );
      }
    },
    zf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_TRANSMISSION));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        return (
          o.transmissionFactor !== void 0 && (e.transmission = o.transmissionFactor),
          o.transmissionTexture !== void 0 && r.push(n.assignTexture(e, "transmissionMap", o.transmissionTexture)),
          Promise.all(r)
        );
      }
    },
    kf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_VOLUME));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        ((e.thickness = o.thicknessFactor !== void 0 ? o.thicknessFactor : 0),
          o.thicknessTexture !== void 0 && r.push(n.assignTexture(e, "thicknessMap", o.thicknessTexture)),
          (e.attenuationDistance = o.attenuationDistance || 1 / 0));
        let l = o.attenuationColor || [1, 1, 1];
        return ((e.attenuationColor = new bt().setRGB(l[0], l[1], l[2], Rn)), Promise.all(r));
      }
    },
    Ff = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_IOR));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let s = this.parser.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = s.extensions[this.name];
        return ((e.ior = r.ior !== void 0 ? r.ior : 1.5), Promise.resolve());
      }
    },
    Nf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_SPECULAR));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        ((e.specularIntensity = o.specularFactor !== void 0 ? o.specularFactor : 1),
          o.specularTexture !== void 0 && r.push(n.assignTexture(e, "specularIntensityMap", o.specularTexture)));
        let l = o.specularColorFactor || [1, 1, 1];
        return (
          (e.specularColor = new bt().setRGB(l[0], l[1], l[2], Rn)),
          o.specularColorTexture !== void 0 && r.push(n.assignTexture(e, "specularColorMap", o.specularColorTexture, Qe)),
          Promise.all(r)
        );
      }
    },
    Hf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.EXT_MATERIALS_BUMP));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        return (
          (e.bumpScale = o.bumpFactor !== void 0 ? o.bumpFactor : 1),
          o.bumpTexture !== void 0 && r.push(n.assignTexture(e, "bumpMap", o.bumpTexture)),
          Promise.all(r)
        );
      }
    },
    Bf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_MATERIALS_ANISOTROPY));
      }
      getMaterialType(t) {
        let n = this.parser.json.materials[t];
        return !n.extensions || !n.extensions[this.name] ? null : Je;
      }
      extendMaterialParams(t, e) {
        let n = this.parser,
          s = n.json.materials[t];
        if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
        let r = [],
          o = s.extensions[this.name];
        return (
          o.anisotropyStrength !== void 0 && (e.anisotropy = o.anisotropyStrength),
          o.anisotropyRotation !== void 0 && (e.anisotropyRotation = o.anisotropyRotation),
          o.anisotropyTexture !== void 0 && r.push(n.assignTexture(e, "anisotropyMap", o.anisotropyTexture)),
          Promise.all(r)
        );
      }
    },
    Vf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.KHR_TEXTURE_BASISU));
      }
      loadTexture(t) {
        let e = this.parser,
          n = e.json,
          s = n.textures[t];
        if (!s.extensions || !s.extensions[this.name]) return null;
        let r = s.extensions[this.name],
          o = e.options.ktx2Loader;
        if (!o) {
          if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
            throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
          return null;
        }
        return e.loadTextureImage(t, r.source, o);
      }
    },
    Of = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.EXT_TEXTURE_WEBP));
      }
      loadTexture(t) {
        let e = this.name,
          n = this.parser,
          s = n.json,
          r = s.textures[t];
        if (!r.extensions || !r.extensions[e]) return null;
        let o = r.extensions[e],
          l = s.images[o.source],
          a = n.textureLoader;
        if (l.uri) {
          let c = n.options.manager.getHandler(l.uri);
          c !== null && (a = c);
        }
        return n.loadTextureImage(t, o.source, a);
      }
    },
    Xf = class {
      constructor(t) {
        ((this.parser = t), (this.name = ge.EXT_TEXTURE_AVIF));
      }
      loadTexture(t) {
        let e = this.name,
          n = this.parser,
          s = n.json,
          r = s.textures[t];
        if (!r.extensions || !r.extensions[e]) return null;
        let o = r.extensions[e],
          l = s.images[o.source],
          a = n.textureLoader;
        if (l.uri) {
          let c = n.options.manager.getHandler(l.uri);
          c !== null && (a = c);
        }
        return n.loadTextureImage(t, o.source, a);
      }
    },
    Jf = class {
      constructor(t) {
        ((this.name = ge.EXT_MESHOPT_COMPRESSION), (this.parser = t));
      }
      loadBufferView(t) {
        let e = this.parser.json,
          n = e.bufferViews[t];
        if (n.extensions && n.extensions[this.name]) {
          let s = n.extensions[this.name],
            r = this.parser.getDependency("buffer", s.buffer),
            o = this.parser.options.meshoptDecoder;
          if (!o || !o.supported) {
            if (e.extensionsRequired && e.extensionsRequired.indexOf(this.name) >= 0)
              throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
            return null;
          }
          return r.then(function (l) {
            let a = s.byteOffset || 0,
              c = s.byteLength || 0,
              u = s.count,
              h = s.byteStride,
              d = new Uint8Array(l, a, c);
            return o.decodeGltfBufferAsync
              ? o.decodeGltfBufferAsync(u, h, d, s.mode, s.filter).then(function (p) {
                  return p.buffer;
                })
              : o.ready.then(function () {
                  let p = new ArrayBuffer(u * h);
                  return (o.decodeGltfBuffer(new Uint8Array(p), u, h, d, s.mode, s.filter), p);
                });
          });
        } else return null;
      }
    },
    Gf = class {
      constructor(t) {
        ((this.name = ge.EXT_MESH_GPU_INSTANCING), (this.parser = t));
      }
      createNodeMesh(t) {
        let e = this.parser.json,
          n = e.nodes[t];
        if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
        let s = e.meshes[n.mesh];
        for (let c of s.primitives)
          if (c.mode !== Di.TRIANGLES && c.mode !== Di.TRIANGLE_STRIP && c.mode !== Di.TRIANGLE_FAN && c.mode !== void 0) return null;
        let o = n.extensions[this.name].attributes,
          l = [],
          a = {};
        for (let c in o) l.push(this.parser.getDependency("accessor", o[c]).then((u) => ((a[c] = u), a[c])));
        return l.length < 1
          ? null
          : (l.push(this.parser.createNodeMesh(t)),
            Promise.all(l).then((c) => {
              let u = c.pop(),
                h = u.isGroup ? u.children : [u],
                d = c[0].count,
                p = [];
              for (let m of h) {
                let x = new qt(),
                  g = new D(),
                  f = new ln(),
                  y = new D(1, 1, 1),
                  v = new ai(m.geometry, m.material, d);
                for (let b = 0; b < d; b++)
                  (a.TRANSLATION && g.fromBufferAttribute(a.TRANSLATION, b),
                    a.ROTATION && f.fromBufferAttribute(a.ROTATION, b),
                    a.SCALE && y.fromBufferAttribute(a.SCALE, b),
                    v.setMatrixAt(b, x.compose(g, f, y)));
                for (let b in a)
                  if (b === "_COLOR_0") {
                    let _ = a[b];
                    v.instanceColor = new oi(_.array, _.itemSize, _.normalized);
                  } else b !== "TRANSLATION" && b !== "ROTATION" && b !== "SCALE" && m.geometry.setAttribute(b, a[b]);
                (Re.prototype.copy.call(v, m), this.parser.assignFinalMaterial(v), p.push(v));
              }
              return u.isGroup ? (u.clear(), u.add(...p), u) : p[0];
            }));
      }
    },
    _g = "glTF",
    El = 12,
    xg = { JSON: 1313821514, BIN: 5130562 },
    jf = class {
      constructor(t) {
        ((this.name = ge.KHR_BINARY_GLTF), (this.content = null), (this.body = null));
        let e = new DataView(t, 0, El),
          n = new TextDecoder();
        if (
          ((this.header = { magic: n.decode(new Uint8Array(t.slice(0, 4))), version: e.getUint32(4, !0), length: e.getUint32(8, !0) }),
          this.header.magic !== _g)
        )
          throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
        if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
        let s = this.header.length - El,
          r = new DataView(t, El),
          o = 0;
        for (; o < s;) {
          let l = r.getUint32(o, !0);
          o += 4;
          let a = r.getUint32(o, !0);
          if (((o += 4), a === xg.JSON)) {
            let c = new Uint8Array(t, El + o, l);
            this.content = n.decode(c);
          } else if (a === xg.BIN) {
            let c = El + o;
            this.body = t.slice(c, c + l);
          }
          o += l;
        }
        if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
      }
    },
    Kf = class {
      constructor(t, e) {
        if (!e) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
        ((this.name = ge.KHR_DRACO_MESH_COMPRESSION), (this.json = t), (this.dracoLoader = e), this.dracoLoader.preload());
      }
      decodePrimitive(t, e) {
        let n = this.json,
          s = this.dracoLoader,
          r = t.extensions[this.name].bufferView,
          o = t.extensions[this.name].attributes,
          l = {},
          a = {},
          c = {};
        for (let u in o) {
          let h = Qf[u] || u.toLowerCase();
          l[h] = o[u];
        }
        for (let u in t.attributes) {
          let h = Qf[u] || u.toLowerCase();
          if (o[u] !== void 0) {
            let d = n.accessors[t.attributes[u]],
              p = aa[d.componentType];
            ((c[h] = p.name), (a[h] = d.normalized === !0));
          }
        }
        return e.getDependency("bufferView", r).then(function (u) {
          return new Promise(function (h, d) {
            s.decodeDracoFile(
              u,
              function (p) {
                for (let m in p.attributes) {
                  let x = p.attributes[m],
                    g = a[m];
                  g !== void 0 && (x.normalized = g);
                }
                h(p);
              },
              l,
              c,
              Rn,
              d,
            );
          });
        });
      }
    },
    Wf = class {
      constructor() {
        this.name = ge.KHR_TEXTURE_TRANSFORM;
      }
      extendTexture(t, e) {
        return (
          ((e.texCoord === void 0 || e.texCoord === t.channel) && e.offset === void 0 && e.rotation === void 0 && e.scale === void 0) ||
            ((t = t.clone()),
            e.texCoord !== void 0 && (t.channel = e.texCoord),
            e.offset !== void 0 && t.offset.fromArray(e.offset),
            e.rotation !== void 0 && (t.rotation = e.rotation),
            e.scale !== void 0 && t.repeat.fromArray(e.scale),
            (t.needsUpdate = !0)),
          t
        );
      }
    },
    qf = class {
      constructor() {
        this.name = ge.KHR_MESH_QUANTIZATION;
      }
    },
    tu = class extends Xs {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      copySampleValue_(t) {
        let e = this.resultBuffer,
          n = this.sampleValues,
          s = this.valueSize,
          r = t * s * 3 + s;
        for (let o = 0; o !== s; o++) e[o] = n[r + o];
        return e;
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          l = this.valueSize,
          a = l * 2,
          c = l * 3,
          u = s - e,
          h = (n - e) / u,
          d = h * h,
          p = d * h,
          m = t * c,
          x = m - c,
          g = -2 * p + 3 * d,
          f = p - d,
          y = 1 - g,
          v = f - d + h;
        for (let b = 0; b !== l; b++) {
          let _ = o[x + b + l],
            w = o[x + b + a] * u,
            R = o[m + b + l],
            I = o[m + b] * u;
          r[b] = y * _ + v * w + g * R + f * I;
        }
        return r;
      }
    },
    uM = new ln(),
    Zf = class extends tu {
      interpolate_(t, e, n, s) {
        let r = super.interpolate_(t, e, n, s);
        return (uM.fromArray(r).normalize().toArray(r), r);
      }
    },
    Di = {
      FLOAT: 5126,
      FLOAT_MAT3: 35675,
      FLOAT_MAT4: 35676,
      FLOAT_VEC2: 35664,
      FLOAT_VEC3: 35665,
      FLOAT_VEC4: 35666,
      LINEAR: 9729,
      REPEAT: 10497,
      SAMPLER_2D: 35678,
      POINTS: 0,
      LINES: 1,
      LINE_LOOP: 2,
      LINE_STRIP: 3,
      TRIANGLES: 4,
      TRIANGLE_STRIP: 5,
      TRIANGLE_FAN: 6,
      UNSIGNED_BYTE: 5121,
      UNSIGNED_SHORT: 5123,
    },
    aa = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array },
    yg = { 9728: Bn, 9729: Sn, 9984: dh, 9985: Qo, 9986: so, 9987: ti },
    vg = { 33071: ss, 33648: Ho, 10497: Pi },
    Sf = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
    Qf = {
      POSITION: "position",
      NORMAL: "normal",
      TANGENT: "tangent",
      TEXCOORD_0: "uv",
      TEXCOORD_1: "uv1",
      TEXCOORD_2: "uv2",
      TEXCOORD_3: "uv3",
      COLOR_0: "color",
      WEIGHTS_0: "skinWeight",
      JOINTS_0: "skinIndex",
    },
    Sr = { scale: "scale", translation: "position", rotation: "quaternion", weights: "morphTargetInfluences" },
    dM = { CUBICSPLINE: void 0, LINEAR: jr, STEP: Gr },
    Rf = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
  function fM(i) {
    return (
      i.DefaultMaterial === void 0 &&
        (i.DefaultMaterial = new Ae({
          color: 16777215,
          emissive: 0,
          metalness: 1,
          roughness: 1,
          transparent: !1,
          depthTest: !0,
          side: Ki,
        })),
      i.DefaultMaterial
    );
  }
  function ho(i, t, e) {
    for (let n in e.extensions)
      i[n] === void 0 && ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}), (t.userData.gltfExtensions[n] = e.extensions[n]));
  }
  function fs(i, t) {
    t.extras !== void 0 &&
      (typeof t.extras == "object"
        ? Object.assign(i.userData, t.extras)
        : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
  }
  function pM(i, t, e) {
    let n = !1,
      s = !1,
      r = !1;
    for (let c = 0, u = t.length; c < u; c++) {
      let h = t[c];
      if ((h.POSITION !== void 0 && (n = !0), h.NORMAL !== void 0 && (s = !0), h.COLOR_0 !== void 0 && (r = !0), n && s && r)) break;
    }
    if (!n && !s && !r) return Promise.resolve(i);
    let o = [],
      l = [],
      a = [];
    for (let c = 0, u = t.length; c < u; c++) {
      let h = t[c];
      if (n) {
        let d = h.POSITION !== void 0 ? e.getDependency("accessor", h.POSITION) : i.attributes.position;
        o.push(d);
      }
      if (s) {
        let d = h.NORMAL !== void 0 ? e.getDependency("accessor", h.NORMAL) : i.attributes.normal;
        l.push(d);
      }
      if (r) {
        let d = h.COLOR_0 !== void 0 ? e.getDependency("accessor", h.COLOR_0) : i.attributes.color;
        a.push(d);
      }
    }
    return Promise.all([Promise.all(o), Promise.all(l), Promise.all(a)]).then(function (c) {
      let u = c[0],
        h = c[1],
        d = c[2];
      return (
        n && (i.morphAttributes.position = u),
        s && (i.morphAttributes.normal = h),
        r && (i.morphAttributes.color = d),
        (i.morphTargetsRelative = !0),
        i
      );
    });
  }
  function mM(i, t) {
    if ((i.updateMorphTargets(), t.weights !== void 0))
      for (let e = 0, n = t.weights.length; e < n; e++) i.morphTargetInfluences[e] = t.weights[e];
    if (t.extras && Array.isArray(t.extras.targetNames)) {
      let e = t.extras.targetNames;
      if (i.morphTargetInfluences.length === e.length) {
        i.morphTargetDictionary = {};
        for (let n = 0, s = e.length; n < s; n++) i.morphTargetDictionary[e[n]] = n;
      } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }
  function gM(i) {
    let t,
      e = i.extensions && i.extensions[ge.KHR_DRACO_MESH_COMPRESSION];
    if (
      (e
        ? (t = "draco:" + e.bufferView + ":" + e.indices + ":" + Af(e.attributes))
        : (t = i.indices + ":" + Af(i.attributes) + ":" + i.mode),
      i.targets !== void 0)
    )
      for (let n = 0, s = i.targets.length; n < s; n++) t += ":" + Af(i.targets[n]);
    return t;
  }
  function Af(i) {
    let t = "",
      e = Object.keys(i).sort();
    for (let n = 0, s = e.length; n < s; n++) t += e[n] + ":" + i[e[n]] + ";";
    return t;
  }
  function Yf(i) {
    switch (i) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
  }
  function xM(i) {
    return i.search(/\.jpe?g($|\?)/i) > 0 || i.search(/^data\:image\/jpeg/) === 0
      ? "image/jpeg"
      : i.search(/\.webp($|\?)/i) > 0 || i.search(/^data\:image\/webp/) === 0
        ? "image/webp"
        : i.search(/\.ktx2($|\?)/i) > 0 || i.search(/^data\:image\/ktx2/) === 0
          ? "image/ktx2"
          : "image/png";
  }
  var yM = new qt(),
    tp = class {
      constructor(t = {}, e = {}) {
        ((this.json = t),
          (this.extensions = {}),
          (this.plugins = {}),
          (this.options = e),
          (this.cache = new hM()),
          (this.associations = new Map()),
          (this.primitiveCache = {}),
          (this.nodeCache = {}),
          (this.meshCache = { refs: {}, uses: {} }),
          (this.cameraCache = { refs: {}, uses: {} }),
          (this.lightCache = { refs: {}, uses: {} }),
          (this.sourceCache = {}),
          (this.textureCache = {}),
          (this.nodeNamesUsed = {}));
        let n = !1,
          s = -1,
          r = !1,
          o = -1;
        if (typeof navigator < "u") {
          let l = navigator.userAgent;
          n = /^((?!chrome|android).)*safari/i.test(l) === !0;
          let a = l.match(/Version\/(\d+)/);
          ((s = n && a ? parseInt(a[1], 10) : -1), (r = l.indexOf("Firefox") > -1), (o = r ? l.match(/Firefox\/([0-9]+)\./)[1] : -1));
        }
        (typeof createImageBitmap > "u" || (n && s < 17) || (r && o < 98)
          ? (this.textureLoader = new pl(this.options.manager))
          : (this.textureLoader = new xl(this.options.manager)),
          this.textureLoader.setCrossOrigin(this.options.crossOrigin),
          this.textureLoader.setRequestHeader(this.options.requestHeader),
          (this.fileLoader = new Zo(this.options.manager)),
          this.fileLoader.setResponseType("arraybuffer"),
          this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0));
      }
      setExtensions(t) {
        this.extensions = t;
      }
      setPlugins(t) {
        this.plugins = t;
      }
      parse(t, e) {
        let n = this,
          s = this.json,
          r = this.extensions;
        (this.cache.removeAll(),
          (this.nodeCache = {}),
          this._invokeAll(function (o) {
            return o._markDefs && o._markDefs();
          }),
          Promise.all(
            this._invokeAll(function (o) {
              return o.beforeRoot && o.beforeRoot();
            }),
          )
            .then(function () {
              return Promise.all([n.getDependencies("scene"), n.getDependencies("animation"), n.getDependencies("camera")]);
            })
            .then(function (o) {
              let l = { scene: o[0][s.scene || 0], scenes: o[0], animations: o[1], cameras: o[2], asset: s.asset, parser: n, userData: {} };
              return (
                ho(r, l, s),
                fs(l, s),
                Promise.all(
                  n._invokeAll(function (a) {
                    return a.afterRoot && a.afterRoot(l);
                  }),
                ).then(function () {
                  for (let a of l.scenes) a.updateMatrixWorld();
                  t(l);
                })
              );
            })
            .catch(e));
      }
      _markDefs() {
        let t = this.json.nodes || [],
          e = this.json.skins || [],
          n = this.json.meshes || [];
        for (let s = 0, r = e.length; s < r; s++) {
          let o = e[s].joints;
          for (let l = 0, a = o.length; l < a; l++) t[o[l]].isBone = !0;
        }
        for (let s = 0, r = t.length; s < r; s++) {
          let o = t[s];
          (o.mesh !== void 0 && (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (n[o.mesh].isSkinnedMesh = !0)),
            o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera));
        }
      }
      _addNodeRef(t, e) {
        e !== void 0 && (t.refs[e] === void 0 && (t.refs[e] = t.uses[e] = 0), t.refs[e]++);
      }
      _getNodeRef(t, e, n) {
        if (t.refs[e] <= 1) return n;
        let s = n.clone(),
          r = (o, l) => {
            let a = this.associations.get(o);
            a != null && this.associations.set(l, a);
            for (let [c, u] of o.children.entries()) r(u, l.children[c]);
          };
        return (r(n, s), (s.name += "_instance_" + t.uses[e]++), s);
      }
      _invokeOne(t) {
        let e = Object.values(this.plugins);
        e.push(this);
        for (let n = 0; n < e.length; n++) {
          let s = t(e[n]);
          if (s) return s;
        }
        return null;
      }
      _invokeAll(t) {
        let e = Object.values(this.plugins);
        e.unshift(this);
        let n = [];
        for (let s = 0; s < e.length; s++) {
          let r = t(e[s]);
          r && n.push(r);
        }
        return n;
      }
      getDependency(t, e) {
        let n = t + ":" + e,
          s = this.cache.get(n);
        if (!s) {
          switch (t) {
            case "scene":
              s = this.loadScene(e);
              break;
            case "node":
              s = this._invokeOne(function (r) {
                return r.loadNode && r.loadNode(e);
              });
              break;
            case "mesh":
              s = this._invokeOne(function (r) {
                return r.loadMesh && r.loadMesh(e);
              });
              break;
            case "accessor":
              s = this.loadAccessor(e);
              break;
            case "bufferView":
              s = this._invokeOne(function (r) {
                return r.loadBufferView && r.loadBufferView(e);
              });
              break;
            case "buffer":
              s = this.loadBuffer(e);
              break;
            case "material":
              s = this._invokeOne(function (r) {
                return r.loadMaterial && r.loadMaterial(e);
              });
              break;
            case "texture":
              s = this._invokeOne(function (r) {
                return r.loadTexture && r.loadTexture(e);
              });
              break;
            case "skin":
              s = this.loadSkin(e);
              break;
            case "animation":
              s = this._invokeOne(function (r) {
                return r.loadAnimation && r.loadAnimation(e);
              });
              break;
            case "camera":
              s = this.loadCamera(e);
              break;
            default:
              if (
                ((s = this._invokeOne(function (r) {
                  return r != this && r.getDependency && r.getDependency(t, e);
                })),
                !s)
              )
                throw new Error("Unknown type: " + t);
              break;
          }
          this.cache.add(n, s);
        }
        return s;
      }
      getDependencies(t) {
        let e = this.cache.get(t);
        if (!e) {
          let n = this,
            s = this.json[t + (t === "mesh" ? "es" : "s")] || [];
          ((e = Promise.all(
            s.map(function (r, o) {
              return n.getDependency(t, o);
            }),
          )),
            this.cache.add(t, e));
        }
        return e;
      }
      loadBuffer(t) {
        let e = this.json.buffers[t],
          n = this.fileLoader;
        if (e.type && e.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + e.type + " buffer type is not supported.");
        if (e.uri === void 0 && t === 0) return Promise.resolve(this.extensions[ge.KHR_BINARY_GLTF].body);
        let s = this.options;
        return new Promise(function (r, o) {
          n.load(qs.resolveURL(e.uri, s.path), r, void 0, function () {
            o(new Error('THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".'));
          });
        });
      }
      loadBufferView(t) {
        let e = this.json.bufferViews[t];
        return this.getDependency("buffer", e.buffer).then(function (n) {
          let s = e.byteLength || 0,
            r = e.byteOffset || 0;
          return n.slice(r, r + s);
        });
      }
      loadAccessor(t) {
        let e = this,
          n = this.json,
          s = this.json.accessors[t];
        if (s.bufferView === void 0 && s.sparse === void 0) {
          let o = Sf[s.type],
            l = aa[s.componentType],
            a = s.normalized === !0,
            c = new l(s.count * o);
          return Promise.resolve(new se(c, o, a));
        }
        let r = [];
        return (
          s.bufferView !== void 0 ? r.push(this.getDependency("bufferView", s.bufferView)) : r.push(null),
          s.sparse !== void 0 &&
            (r.push(this.getDependency("bufferView", s.sparse.indices.bufferView)),
            r.push(this.getDependency("bufferView", s.sparse.values.bufferView))),
          Promise.all(r).then(function (o) {
            let l = o[0],
              a = Sf[s.type],
              c = aa[s.componentType],
              u = c.BYTES_PER_ELEMENT,
              h = u * a,
              d = s.byteOffset || 0,
              p = s.bufferView !== void 0 ? n.bufferViews[s.bufferView].byteStride : void 0,
              m = s.normalized === !0,
              x,
              g;
            if (p && p !== h) {
              let f = Math.floor(d / p),
                y = "InterleavedBuffer:" + s.bufferView + ":" + s.componentType + ":" + f + ":" + s.count,
                v = e.cache.get(y);
              (v || ((x = new c(l, f * p, (s.count * p) / u)), (v = new Go(x, p / u)), e.cache.add(y, v)),
                (g = new jo(v, a, (d % p) / u, m)));
            } else (l === null ? (x = new c(s.count * a)) : (x = new c(l, d, s.count * a)), (g = new se(x, a, m)));
            if (s.sparse !== void 0) {
              let f = Sf.SCALAR,
                y = aa[s.sparse.indices.componentType],
                v = s.sparse.indices.byteOffset || 0,
                b = s.sparse.values.byteOffset || 0,
                _ = new y(o[1], v, s.sparse.count * f),
                w = new c(o[2], b, s.sparse.count * a);
              (l !== null && (g = new se(g.array.slice(), g.itemSize, g.normalized)), (g.normalized = !1));
              for (let R = 0, I = _.length; R < I; R++) {
                let T = _[R];
                if (
                  (g.setX(T, w[R * a]),
                  a >= 2 && g.setY(T, w[R * a + 1]),
                  a >= 3 && g.setZ(T, w[R * a + 2]),
                  a >= 4 && g.setW(T, w[R * a + 3]),
                  a >= 5)
                )
                  throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
              }
              g.normalized = m;
            }
            return g;
          })
        );
      }
      loadTexture(t) {
        let e = this.json,
          n = this.options,
          r = e.textures[t].source,
          o = e.images[r],
          l = this.textureLoader;
        if (o.uri) {
          let a = n.manager.getHandler(o.uri);
          a !== null && (l = a);
        }
        return this.loadTextureImage(t, r, l);
      }
      loadTextureImage(t, e, n) {
        let s = this,
          r = this.json,
          o = r.textures[t],
          l = r.images[e],
          a = (l.uri || l.bufferView) + ":" + o.sampler;
        if (this.textureCache[a]) return this.textureCache[a];
        let c = this.loadImageSource(e, n)
          .then(function (u) {
            ((u.flipY = !1),
              (u.name = o.name || l.name || ""),
              u.name === "" && typeof l.uri == "string" && l.uri.startsWith("data:image/") === !1 && (u.name = l.uri));
            let d = (r.samplers || {})[o.sampler] || {};
            return (
              (u.magFilter = yg[d.magFilter] || Sn),
              (u.minFilter = yg[d.minFilter] || ti),
              (u.wrapS = vg[d.wrapS] || Pi),
              (u.wrapT = vg[d.wrapT] || Pi),
              (u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== Bn && u.minFilter !== Sn),
              s.associations.set(u, { textures: t }),
              u
            );
          })
          .catch(function () {
            return null;
          });
        return ((this.textureCache[a] = c), c);
      }
      loadImageSource(t, e) {
        let n = this,
          s = this.json,
          r = this.options;
        if (this.sourceCache[t] !== void 0) return this.sourceCache[t].then((h) => h.clone());
        let o = s.images[t],
          l = self.URL || self.webkitURL,
          a = o.uri || "",
          c = !1;
        if (o.bufferView !== void 0)
          a = n.getDependency("bufferView", o.bufferView).then(function (h) {
            c = !0;
            let d = new Blob([h], { type: o.mimeType });
            return ((a = l.createObjectURL(d)), a);
          });
        else if (o.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + t + " is missing URI and bufferView");
        let u = Promise.resolve(a)
          .then(function (h) {
            return new Promise(function (d, p) {
              let m = d;
              (e.isImageBitmapLoader === !0 &&
                (m = function (x) {
                  let g = new An(x);
                  ((g.needsUpdate = !0), d(g));
                }),
                e.load(qs.resolveURL(h, r.path), m, void 0, p));
            });
          })
          .then(function (h) {
            return (c === !0 && l.revokeObjectURL(a), fs(h, o), (h.userData.mimeType = o.mimeType || xM(o.uri)), h);
          })
          .catch(function (h) {
            throw (console.error("THREE.GLTFLoader: Couldn't load texture", a), h);
          });
        return ((this.sourceCache[t] = u), u);
      }
      assignTexture(t, e, n, s) {
        let r = this;
        return this.getDependency("texture", n.index).then(function (o) {
          if (!o) return null;
          if (
            (n.texCoord !== void 0 && n.texCoord > 0 && ((o = o.clone()), (o.channel = n.texCoord)), r.extensions[ge.KHR_TEXTURE_TRANSFORM])
          ) {
            let l = n.extensions !== void 0 ? n.extensions[ge.KHR_TEXTURE_TRANSFORM] : void 0;
            if (l) {
              let a = r.associations.get(o);
              ((o = r.extensions[ge.KHR_TEXTURE_TRANSFORM].extendTexture(o, l)), r.associations.set(o, a));
            }
          }
          return (s !== void 0 && (o.colorSpace = s), (t[e] = o), o);
        });
      }
      assignFinalMaterial(t) {
        let e = t.geometry,
          n = t.material,
          s = e.attributes.tangent === void 0,
          r = e.attributes.color !== void 0,
          o = e.attributes.normal === void 0;
        if (t.isPoints) {
          let l = "PointsMaterial:" + n.uuid,
            a = this.cache.get(l);
          (a ||
            ((a = new _r()),
            ri.prototype.copy.call(a, n),
            a.color.copy(n.color),
            (a.map = n.map),
            (a.sizeAttenuation = !1),
            this.cache.add(l, a)),
            (n = a));
        } else if (t.isLine) {
          let l = "LineBasicMaterial:" + n.uuid,
            a = this.cache.get(l);
          (a || ((a = new br()), ri.prototype.copy.call(a, n), a.color.copy(n.color), (a.map = n.map), this.cache.add(l, a)), (n = a));
        }
        if (s || r || o) {
          let l = "ClonedMaterial:" + n.uuid + ":";
          (s && (l += "derivative-tangents:"), r && (l += "vertex-colors:"), o && (l += "flat-shading:"));
          let a = this.cache.get(l);
          (a ||
            ((a = n.clone()),
            r && (a.vertexColors = !0),
            o && (a.flatShading = !0),
            s && (a.normalScale && (a.normalScale.y *= -1), a.clearcoatNormalScale && (a.clearcoatNormalScale.y *= -1)),
            this.cache.add(l, a),
            this.associations.set(a, this.associations.get(n))),
            (n = a));
        }
        t.material = n;
      }
      getMaterialType() {
        return Ae;
      }
      loadMaterial(t) {
        let e = this,
          n = this.json,
          s = this.extensions,
          r = n.materials[t],
          o,
          l = {},
          a = r.extensions || {},
          c = [];
        if (a[ge.KHR_MATERIALS_UNLIT]) {
          let h = s[ge.KHR_MATERIALS_UNLIT];
          ((o = h.getMaterialType()), c.push(h.extendParams(l, r, e)));
        } else {
          let h = r.pbrMetallicRoughness || {};
          if (((l.color = new bt(1, 1, 1)), (l.opacity = 1), Array.isArray(h.baseColorFactor))) {
            let d = h.baseColorFactor;
            (l.color.setRGB(d[0], d[1], d[2], Rn), (l.opacity = d[3]));
          }
          (h.baseColorTexture !== void 0 && c.push(e.assignTexture(l, "map", h.baseColorTexture, Qe)),
            (l.metalness = h.metallicFactor !== void 0 ? h.metallicFactor : 1),
            (l.roughness = h.roughnessFactor !== void 0 ? h.roughnessFactor : 1),
            h.metallicRoughnessTexture !== void 0 &&
              (c.push(e.assignTexture(l, "metalnessMap", h.metallicRoughnessTexture)),
              c.push(e.assignTexture(l, "roughnessMap", h.metallicRoughnessTexture))),
            (o = this._invokeOne(function (d) {
              return d.getMaterialType && d.getMaterialType(t);
            })),
            c.push(
              Promise.all(
                this._invokeAll(function (d) {
                  return d.extendMaterialParams && d.extendMaterialParams(t, l);
                }),
              ),
            ));
        }
        r.doubleSided === !0 && (l.side = Ge);
        let u = r.alphaMode || Rf.OPAQUE;
        if (
          (u === Rf.BLEND
            ? ((l.transparent = !0), (l.depthWrite = !1))
            : ((l.transparent = !1), u === Rf.MASK && (l.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)),
          r.normalTexture !== void 0 &&
            o !== ve &&
            (c.push(e.assignTexture(l, "normalMap", r.normalTexture)), (l.normalScale = new Tt(1, 1)), r.normalTexture.scale !== void 0))
        ) {
          let h = r.normalTexture.scale;
          l.normalScale.set(h, h);
        }
        if (
          (r.occlusionTexture !== void 0 &&
            o !== ve &&
            (c.push(e.assignTexture(l, "aoMap", r.occlusionTexture)),
            r.occlusionTexture.strength !== void 0 && (l.aoMapIntensity = r.occlusionTexture.strength)),
          r.emissiveFactor !== void 0 && o !== ve)
        ) {
          let h = r.emissiveFactor;
          l.emissive = new bt().setRGB(h[0], h[1], h[2], Rn);
        }
        return (
          r.emissiveTexture !== void 0 && o !== ve && c.push(e.assignTexture(l, "emissiveMap", r.emissiveTexture, Qe)),
          Promise.all(c).then(function () {
            let h = new o(l);
            return (r.name && (h.name = r.name), fs(h, r), e.associations.set(h, { materials: t }), r.extensions && ho(s, h, r), h);
          })
        );
      }
      createUniqueName(t) {
        let e = Be.sanitizeNodeName(t || "");
        return e in this.nodeNamesUsed ? e + "_" + ++this.nodeNamesUsed[e] : ((this.nodeNamesUsed[e] = 0), e);
      }
      loadGeometries(t) {
        let e = this,
          n = this.extensions,
          s = this.primitiveCache;
        function r(l) {
          return n[ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l, e).then(function (a) {
            return bg(a, l, e);
          });
        }
        let o = [];
        for (let l = 0, a = t.length; l < a; l++) {
          let c = t[l],
            u = gM(c),
            h = s[u];
          if (h) o.push(h.promise);
          else {
            let d;
            (c.extensions && c.extensions[ge.KHR_DRACO_MESH_COMPRESSION] ? (d = r(c)) : (d = bg(new pe(), c, e)),
              (s[u] = { primitive: c, promise: d }),
              o.push(d));
          }
        }
        return Promise.all(o);
      }
      loadMesh(t) {
        let e = this,
          n = this.json,
          s = this.extensions,
          r = n.meshes[t],
          o = r.primitives,
          l = [];
        for (let a = 0, c = o.length; a < c; a++) {
          let u = o[a].material === void 0 ? fM(this.cache) : this.getDependency("material", o[a].material);
          l.push(u);
        }
        return (
          l.push(e.loadGeometries(o)),
          Promise.all(l).then(function (a) {
            let c = a.slice(0, a.length - 1),
              u = a[a.length - 1],
              h = [];
            for (let p = 0, m = u.length; p < m; p++) {
              let x = u[p],
                g = o[p],
                f,
                y = c[p];
              if (g.mode === Di.TRIANGLES || g.mode === Di.TRIANGLE_STRIP || g.mode === Di.TRIANGLE_FAN || g.mode === void 0)
                ((f = r.isSkinnedMesh === !0 ? new Ns(x, y) : new yt(x, y)),
                  f.isSkinnedMesh === !0 && f.normalizeSkinWeights(),
                  g.mode === Di.TRIANGLE_STRIP
                    ? (f.geometry = Ef(f.geometry, wl))
                    : g.mode === Di.TRIANGLE_FAN && (f.geometry = Ef(f.geometry, na)));
              else if (g.mode === Di.LINES) f = new Hs(x, y);
              else if (g.mode === Di.LINE_STRIP) f = new Qr(x, y);
              else if (g.mode === Di.LINE_LOOP) f = new il(x, y);
              else if (g.mode === Di.POINTS) f = new Ci(x, y);
              else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + g.mode);
              (Object.keys(f.geometry.morphAttributes).length > 0 && mM(f, r),
                (f.name = e.createUniqueName(r.name || "mesh_" + t)),
                fs(f, r),
                g.extensions && ho(s, f, g),
                e.assignFinalMaterial(f),
                h.push(f));
            }
            for (let p = 0, m = h.length; p < m; p++) e.associations.set(h[p], { meshes: t, primitives: p });
            if (h.length === 1) return (r.extensions && ho(s, h[0], r), h[0]);
            let d = new Xe();
            (r.extensions && ho(s, d, r), e.associations.set(d, { meshes: t }));
            for (let p = 0, m = h.length; p < m; p++) d.add(h[p]);
            return d;
          })
        );
      }
      loadCamera(t) {
        let e,
          n = this.json.cameras[t],
          s = n[n.type];
        if (!s) {
          console.warn("THREE.GLTFLoader: Missing camera parameters.");
          return;
        }
        return (
          n.type === "perspective"
            ? (e = new dn(nf.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6))
            : n.type === "orthographic" && (e = new Ws(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)),
          n.name && (e.name = this.createUniqueName(n.name)),
          fs(e, n),
          Promise.resolve(e)
        );
      }
      loadSkin(t) {
        let e = this.json.skins[t],
          n = [];
        for (let s = 0, r = e.joints.length; s < r; s++) n.push(this._loadNodeShallow(e.joints[s]));
        return (
          e.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", e.inverseBindMatrices)) : n.push(null),
          Promise.all(n).then(function (s) {
            let r = s.pop(),
              o = s,
              l = [],
              a = [];
            for (let c = 0, u = o.length; c < u; c++) {
              let h = o[c];
              if (h) {
                l.push(h);
                let d = new qt();
                (r !== null && d.fromArray(r.array, c * 16), a.push(d));
              } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', e.joints[c]);
            }
            return new nl(l, a);
          })
        );
      }
      loadAnimation(t) {
        let e = this.json,
          n = this,
          s = e.animations[t],
          r = s.name ? s.name : "animation_" + t,
          o = [],
          l = [],
          a = [],
          c = [],
          u = [];
        for (let h = 0, d = s.channels.length; h < d; h++) {
          let p = s.channels[h],
            m = s.samplers[p.sampler],
            x = p.target,
            g = x.node,
            f = s.parameters !== void 0 ? s.parameters[m.input] : m.input,
            y = s.parameters !== void 0 ? s.parameters[m.output] : m.output;
          x.node !== void 0 &&
            (o.push(this.getDependency("node", g)),
            l.push(this.getDependency("accessor", f)),
            a.push(this.getDependency("accessor", y)),
            c.push(m),
            u.push(x));
        }
        return Promise.all([Promise.all(o), Promise.all(l), Promise.all(a), Promise.all(c), Promise.all(u)]).then(function (h) {
          let d = h[0],
            p = h[1],
            m = h[2],
            x = h[3],
            g = h[4],
            f = [];
          for (let v = 0, b = d.length; v < b; v++) {
            let _ = d[v],
              w = p[v],
              R = m[v],
              I = x[v],
              T = g[v];
            if (_ === void 0) continue;
            _.updateMatrix && _.updateMatrix();
            let M = n._createAnimationTracks(_, w, R, I, T);
            if (M) for (let A = 0; A < M.length; A++) f.push(M[A]);
          }
          let y = new fl(r, void 0, f);
          return (fs(y, s), y);
        });
      }
      createNodeMesh(t) {
        let e = this.json,
          n = this,
          s = e.nodes[t];
        return s.mesh === void 0
          ? null
          : n.getDependency("mesh", s.mesh).then(function (r) {
              let o = n._getNodeRef(n.meshCache, s.mesh, r);
              return (
                s.weights !== void 0 &&
                  o.traverse(function (l) {
                    if (l.isMesh) for (let a = 0, c = s.weights.length; a < c; a++) l.morphTargetInfluences[a] = s.weights[a];
                  }),
                o
              );
            });
      }
      loadNode(t) {
        let e = this.json,
          n = this,
          s = e.nodes[t],
          r = n._loadNodeShallow(t),
          o = [],
          l = s.children || [];
        for (let c = 0, u = l.length; c < u; c++) o.push(n.getDependency("node", l[c]));
        let a = s.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", s.skin);
        return Promise.all([r, Promise.all(o), a]).then(function (c) {
          let u = c[0],
            h = c[1],
            d = c[2];
          d !== null &&
            u.traverse(function (p) {
              p.isSkinnedMesh && p.bind(d, yM);
            });
          for (let p = 0, m = h.length; p < m; p++) u.add(h[p]);
          return u;
        });
      }
      _loadNodeShallow(t) {
        let e = this.json,
          n = this.extensions,
          s = this;
        if (this.nodeCache[t] !== void 0) return this.nodeCache[t];
        let r = e.nodes[t],
          o = r.name ? s.createUniqueName(r.name) : "",
          l = [],
          a = s._invokeOne(function (c) {
            return c.createNodeMesh && c.createNodeMesh(t);
          });
        return (
          a && l.push(a),
          r.camera !== void 0 &&
            l.push(
              s.getDependency("camera", r.camera).then(function (c) {
                return s._getNodeRef(s.cameraCache, r.camera, c);
              }),
            ),
          s
            ._invokeAll(function (c) {
              return c.createNodeAttachment && c.createNodeAttachment(t);
            })
            .forEach(function (c) {
              l.push(c);
            }),
          (this.nodeCache[t] = Promise.all(l).then(function (c) {
            let u;
            if (
              (r.isBone === !0 ? (u = new Ko()) : c.length > 1 ? (u = new Xe()) : c.length === 1 ? (u = c[0]) : (u = new Re()), u !== c[0])
            )
              for (let h = 0, d = c.length; h < d; h++) u.add(c[h]);
            if ((r.name && ((u.userData.name = r.name), (u.name = o)), fs(u, r), r.extensions && ho(n, u, r), r.matrix !== void 0)) {
              let h = new qt();
              (h.fromArray(r.matrix), u.applyMatrix4(h));
            } else
              (r.translation !== void 0 && u.position.fromArray(r.translation),
                r.rotation !== void 0 && u.quaternion.fromArray(r.rotation),
                r.scale !== void 0 && u.scale.fromArray(r.scale));
            if (!s.associations.has(u)) s.associations.set(u, {});
            else if (r.mesh !== void 0 && s.meshCache.refs[r.mesh] > 1) {
              let h = s.associations.get(u);
              s.associations.set(u, { ...h });
            }
            return ((s.associations.get(u).nodes = t), u);
          })),
          this.nodeCache[t]
        );
      }
      loadScene(t) {
        let e = this.extensions,
          n = this.json.scenes[t],
          s = this,
          r = new Xe();
        (n.name && (r.name = s.createUniqueName(n.name)), fs(r, n), n.extensions && ho(e, r, n));
        let o = n.nodes || [],
          l = [];
        for (let a = 0, c = o.length; a < c; a++) l.push(s.getDependency("node", o[a]));
        return Promise.all(l).then(function (a) {
          for (let u = 0, h = a.length; u < h; u++) r.add(a[u]);
          let c = (u) => {
            let h = new Map();
            for (let [d, p] of s.associations) (d instanceof ri || d instanceof An) && h.set(d, p);
            return (
              u.traverse((d) => {
                let p = s.associations.get(d);
                p != null && h.set(d, p);
              }),
              h
            );
          };
          return ((s.associations = c(r)), r);
        });
      }
      _createAnimationTracks(t, e, n, s, r) {
        let o = [],
          l = t.name ? t.name : t.uuid,
          a = [];
        Sr[r.path] === Sr.weights
          ? t.traverse(function (d) {
              d.morphTargetInfluences && a.push(d.name ? d.name : d.uuid);
            })
          : a.push(l);
        let c;
        switch (Sr[r.path]) {
          case Sr.weights:
            c = os;
            break;
          case Sr.rotation:
            c = as;
            break;
          case Sr.translation:
          case Sr.scale:
            c = ls;
            break;
          default:
            n.itemSize === 1 ? (c = os) : (c = ls);
            break;
        }
        let u = s.interpolation !== void 0 ? dM[s.interpolation] : jr,
          h = this._getArrayFromAccessor(n);
        for (let d = 0, p = a.length; d < p; d++) {
          let m = new c(a[d] + "." + Sr[r.path], e.array, h, u);
          (s.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(m), o.push(m));
        }
        return o;
      }
      _getArrayFromAccessor(t) {
        let e = t.array;
        if (t.normalized) {
          let n = Yf(e.constructor),
            s = new Float32Array(e.length);
          for (let r = 0, o = e.length; r < o; r++) s[r] = e[r] * n;
          e = s;
        }
        return e;
      }
      _createCubicSplineTrackInterpolant(t) {
        ((t.createInterpolant = function (n) {
          let s = this instanceof as ? Zf : tu;
          return new s(this.times, this.values, this.getValueSize() / 3, n);
        }),
          (t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
      }
    };
  function vM(i, t, e) {
    let n = t.attributes,
      s = new yi();
    if (n.POSITION !== void 0) {
      let l = e.json.accessors[n.POSITION],
        a = l.min,
        c = l.max;
      if (a !== void 0 && c !== void 0) {
        if ((s.set(new D(a[0], a[1], a[2]), new D(c[0], c[1], c[2])), l.normalized)) {
          let u = Yf(aa[l.componentType]);
          (s.min.multiplyScalar(u), s.max.multiplyScalar(u));
        }
      } else {
        console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        return;
      }
    } else return;
    let r = t.targets;
    if (r !== void 0) {
      let l = new D(),
        a = new D();
      for (let c = 0, u = r.length; c < u; c++) {
        let h = r[c];
        if (h.POSITION !== void 0) {
          let d = e.json.accessors[h.POSITION],
            p = d.min,
            m = d.max;
          if (p !== void 0 && m !== void 0) {
            if (
              (a.setX(Math.max(Math.abs(p[0]), Math.abs(m[0]))),
              a.setY(Math.max(Math.abs(p[1]), Math.abs(m[1]))),
              a.setZ(Math.max(Math.abs(p[2]), Math.abs(m[2]))),
              d.normalized)
            ) {
              let x = Yf(aa[d.componentType]);
              a.multiplyScalar(x);
            }
            l.max(a);
          } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        }
      }
      s.expandByVector(l);
    }
    i.boundingBox = s;
    let o = new Kn();
    (s.getCenter(o.center), (o.radius = s.min.distanceTo(s.max) / 2), (i.boundingSphere = o));
  }
  function bg(i, t, e) {
    let n = t.attributes,
      s = [];
    function r(o, l) {
      return e.getDependency("accessor", o).then(function (a) {
        i.setAttribute(l, a);
      });
    }
    for (let o in n) {
      let l = Qf[o] || o.toLowerCase();
      l in i.attributes || s.push(r(n[o], l));
    }
    if (t.indices !== void 0 && !i.index) {
      let o = e.getDependency("accessor", t.indices).then(function (l) {
        i.setIndex(l);
      });
      s.push(o);
    }
    return (
      ye.workingColorSpace !== Rn &&
        "COLOR_0" in n &&
        console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ye.workingColorSpace}" not supported.`),
      fs(i, t),
      vM(i, t, e),
      Promise.all(s).then(function () {
        return t.targets !== void 0 ? pM(i, t.targets, e) : i;
      })
    );
  }
