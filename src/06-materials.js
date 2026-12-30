  // ---------------------------------------------------------------- 선수 얼굴 (RIMLINE v18의 머리 모델과 얼굴 그림)
  var FACES = "@@asset:faces.webp@@",
    FROW = [[261, 177, 349, 103], [768, 177, 341, 98], [1281, 161, 349, 109], [265, 692, 864, 99], [770, 690, 857, 98], [1283, 699, 869, 103]],
    FTONE = ["#b87c5d", "#874f33", "#764332", "#a16b51", "#bf8360", "#70422e"],
    HS = 0.84,
    HY = 1.5425,
    HZ = 0.01,
    faceImg = null,
    headC = new Map(),
    facePic = () => (faceImg ||= (() => { let m = new Image(); m.src = "data:image/webp;base64," + FACES; m.ok = m.decode ? m.decode().catch(() => {}) : Promise.resolve(); return m; })()),
    cv = (w, h, fn) => {
      let c = document.createElement("canvas");
      ((c.width = w), (c.height = h));
      let d = c.getContext("2d", { willReadFrequently: !0 });
      fn(d, w, h);
      let t = new Bs(c);
      return ((t.colorSpace = Qe), (t.anisotropy = 8), t);
    };
  function headGeo(p, uv, ix) {
    let g = new pe(),
      q = new Float32Array(p.length);
    for (let i = 0; i < p.length; i += 3) ((q[i] = p[i] * HS), (q[i + 1] = HY + p[i + 1] * HS), (q[i + 2] = HZ + p[i + 2] * HS));
    g.setAttribute("position", new se(q, 3));
    uv && g.setAttribute("uv", new se(new Float32Array(uv), 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  }
  // 이음매에서 법선이 끊기지 않게 첫 줄과 끝 줄을 맞춘다
  function weld(g, n, rows) {
    let N = g.attributes.normal;
    for (let j = 0; j < rows; j++) {
      let a = j * (n + 1),
        b = a + n,
        x = N.getX(a) + N.getX(b),
        y = N.getY(a) + N.getY(b),
        z = N.getZ(a) + N.getZ(b),
        l = Math.hypot(x, y, z) || 1;
      (N.setXYZ(a, x / l, y / l, z / l), N.setXYZ(b, x / l, y / l, z / l));
    }
    return g;
  }
  function ball3(x, y, z, a, b, c, seg = 20) {
    let g = new yn(1, seg, seg >> 1),
      p = g.attributes.position,
      q = [];
    for (let i = 0; i < p.count; i++) q.push(x + p.getX(i) * a, y + p.getY(i) * b, z + p.getZ(i) * c);
    return headGeo(q, null, Array.from(g.index.array));
  }
  function headParts(i) {
    if (headC.has(i)) return headC.get(i);
    let sd = 7 + i * 31,
      rand = () => ((sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296),
      jaw = [0.96, 0.93, 1.085, 1, 0.94, 1.04][i],
      brow = [1, 0.97, 1.09, 1, 0.98, 1.04][i],
      outline = [
        [-0.012, 0.035, 0.045, 0.047], [0, 0.055, 0.068, 0.036], [0.012, 0.067, 0.076, 0.03], [0.026, 0.076, 0.084, 0.024], [0.046, 0.085, 0.091, 0.018],
        [0.064, 0.091, 0.096, 0.014], [0.081, 0.096, 0.102, 0.012], [0.092, 0.098, 0.105, 0.01], [0.105, 0.099, 0.107, 0.008], [0.117, 0.099, 0.109, 0.006],
        [0.129, 0.099, 0.11, 0.005], [0.14, 0.1, 0.112, 0.004], [0.15, 0.1, 0.114, 0.003], [0.163, 0.101, 0.115, 0.002], [0.179, 0.101, 0.116, 0],
        [0.202, 0.1, 0.112, -0.002], [0.228, 0.092, 0.104, -0.004], [0.25, 0.074, 0.084, -0.006], [0.262, 0.055, 0.064, -0.008], [0.271, 0.03, 0.036, -0.009], [0.274, 0, 0, -0.01],
      ].map(([y, w, d, z]) => [y, w * (1 + (jaw - 1) * Math.max(0, 1 - Math.abs(y - 0.036) / 0.064)), d, z]),
      n = 72,
      pts = [], uv = [], idx = [],
      pk = (x, y, w, h) => Math.exp((-x * x) / (w * w) - (y * y) / (h * h)),
      // 줄 사이를 부드럽게 채워 코와 입술이 각지지 않게 한다
      rows = [];
    for (let k = 0; k < outline.length - 1; k++) for (let f of [0, 0.5]) rows.push(outline[k].map((v, q) => v + (outline[k + 1][q] - v) * f));
    rows.push(outline[outline.length - 1]);
    rows.forEach(([y, w, d, cz], j) => {
      for (let k = 0; k <= n; k++) {
        let th = (k / n - 0.5) * 2 * Math.PI,
          cs = Math.cos(th),
          x = w * Math.sin(th),
          z = cz + cs * d;
        if (cs > 0) {
          let sq = Math.abs(x);
          z += 0.028 * pk(x, y - 0.086, 0.018, 0.019) + 0.016 * pk(x, y - 0.113, 0.014, 0.042) + 0.007 * pk(sq - 0.015, y - 0.081, 0.01, 0.009) + 0.014 * pk(x, y - 0.043, 0.042, 0.024) - 0.006 * pk(sq - 0.038, y - 0.129, 0.025, 0.013) + 0.008 * brow * pk(sq - 0.041, y - 0.149, 0.032, 0.012) + 0.012 * pk(sq - 0.059, y - 0.101, 0.032, 0.023) + 0.012 * pk(x, y - 0.016, 0.04, 0.014);
          z += 0.012 * (1 - cs) * Math.sin(Math.PI * cs);
        }
        pts.push(x, y, z);
        let u = cs > 0 ? x / 0.102 : Math.sign(th) * 1.14;
        uv.push(0.5 + u * 0.419, (y + 0.012) / 0.286);
        let a = j * (n + 1) + k;
        j && k < n && idx.push(a - n - 1, a - n, a, a - n, a + 1, a);
      }
    });
    let out = { face: weld(headGeo(pts, uv, idx), n, rows.length) };
    out.ears = [-1, 1].map((s) => ball3(s * 0.099, 0.105, 0.001, 0.016, 0.031, 0.018));
    out.earin = [-1, 1].map((s) => ball3(s * 0.104, 0.108, 0.015, 0.008, 0.016, 0.004, 12));
    // 머리카락: 이마와 관자놀이, 목덜미를 따라 도는 머리 선
    let hp = [], ht = [], hi2 = [], hs = 84, hr = 22,
      lift = [0.024, 0.032, 0.003, 0.012, 0.014, 0.038][i];
    for (let j = 0; j <= hr; j++) {
      let rg = Array.from({ length: hs }, () => rand());
      for (let k = 0; k <= hs; k++) {
        let a = (k / hs) * Math.PI * 2,
          u = j / hr,
          cs = Math.cos(a), sn = Math.sin(a),
          front = Math.max(0, cs), back = Math.max(0, -cs),
          temple = Math.exp(-((front - 0.59) ** 2) / 0.024),
          fringe = 0.002 * Math.sin(6 * a + i) + 0.0014 * Math.cos(11 * a + 3 * i),
          edge = 0.133 + 0.073 * front - 0.081 * back + 0.016 * temple - fringe;
        i === 5 && (edge -= 0.015);
        let t = u * Math.PI * 0.5,
          curve = Math.sin(t),
          scalp = edge + (0.274 - edge) * curve,
          row = 1;
        while (row < outline.length - 1 && outline[row][0] < scalp) row++;
        let [y0, w0, d0, z0] = outline[row - 1],
          [y1, w1, d1, z1] = outline[row],
          p = (scalp - y0) / (y1 - y0),
          // 머리띠 아래 옆머리는 짧게 민다
          lf = i === 1 ? lift * V(0.196, 0.214, scalp) : lift,
          rough = (0.0015 + lf * 0.31) * (0.53 * Math.sin(19 * a + t * 3) + rg[k % hs] - 0.5) * Math.sin(Math.PI * u),
          mar = (j === 0 ? -0.001 : 0.0033 + lf * 0.53 * Math.min(1, curve * 2.6) + rough) * Math.cos(t),
          y = scalp + (lf + 0.003) * curve + rough;
        hp.push((w0 + (w1 - w0) * p + mar) * sn, y, (d0 + (d1 - d0) * p + mar) * cs + z0 + (z1 - z0) * p);
        ht.push(k / hs, u);
        let m = j * (hs + 1) + k;
        j && k < hs && hi2.push(m - hs - 1, m - hs, m, m - hs, m + 1, m);
      }
    }
    out.hair = weld(headGeo(hp, ht, hi2), hs, hr + 1);
    if (i === 1) {
      let bp2 = [], bi = [], bn = 64,
        prof = [[0.158, 0.1], [0.16, 0.108], [0.168, 0.1125], [0.18, 0.1138], [0.192, 0.1125], [0.2, 0.108], [0.202, 0.1]];
      prof.forEach(([y, r], j) => {
        for (let k = 0; k <= bn; k++) {
          let a = (k / bn) * Math.PI * 2;
          bp2.push(Math.sin(a) * r, y, Math.cos(a) * r * 1.16 - 0.001);
          let m = j * (bn + 1) + k;
          j && k < bn && bi.push(m - bn - 1, m - bn, m, m - bn, m + 1, m);
        }
      });
      out.band = weld(headGeo(bp2, null, bi), bn, prof.length);
    }
    headC.set(i, out);
    return out;
  }
  function faceMap(i) {
    let [cx, eye, chin, rad] = FROW[i],
      tone = FTONE[i];
    return cv(768, 1024, (d, w, h) => {
      let hy = chin - eye,
        hi = eye - (hy * (0.274 - 0.128)) / 0.128,
        lo = chin + (hy * 0.012) / 0.128,
        r = rad / 0.838;
      d.imageSmoothingQuality = "high";
      d.drawImage(facePic(), cx - r, hi, 2 * r, lo - hi, 0, 0, w, h);
      let g = d.createLinearGradient(0, 0, w, 0);
      for (let [f, o] of [[0, "ff"], [0.1, "ff"], [0.195, "00"], [0.805, "00"], [0.9, "ff"], [1, "ff"]]) g.addColorStop(f, tone + o);
      ((d.fillStyle = g), d.fillRect(0, 0, w, h));
      let t = d.createLinearGradient(0, h * 0.285, 0, h * 0.395);
      (t.addColorStop(0, tone), t.addColorStop(1, tone + "00"), (d.fillStyle = t), d.fillRect(0, 0, w, 0.396 * h));
      let b = d.createLinearGradient(0, h * 0.92, 0, h);
      (b.addColorStop(0, tone + "00"), b.addColorStop(1, tone), (d.fillStyle = b), d.fillRect(0, h * 0.92, w, h * 0.08));
      if (i === 2) {
        let im = d.getImageData(0, 0, w, h),
          a = im.data,
          c1 = (v) => Math.max(0, Math.min(1, v));
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            let s = Math.abs(x / w - 0.5) * 2,
              ns = ((x * 197 + y * 181 + x * y * 31) % 121) / 121,
              ln2 = 0.84 - 0.28 * s ** 2 - 0.15 * s ** 6,
              mx = c1((y / h - ln2 + 0.03 * ns) / 0.08) * c1((s - 0.31) / 0.36) * c1((1 - s) * 8) * 0.94,
              k = (y * w + x) * 4;
            for (let c = 0; c < 3; c++) a[k + c] += (11 + (2 - c) * 2 + ns * 18 - a[k + c]) * mx;
          }
        d.putImageData(im, 0, 0);
      }
    });
  }
  function hairMap(i) {
    let sd = 99 + i,
      rand = () => ((sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296);
    return cv(768, 384, (d, w, h) => {
      let g = d.createLinearGradient(0, 0, 0, h);
      if (i === 1) for (let [f, c] of [[0, "#d89955"], [0.5, "#c48b4d"], [0.66, "#6b4a2a"], [0.76, "#1d1511"], [1, "#130e0c"]]) g.addColorStop(f, c);
      else (g.addColorStop(0, i === 4 ? "#593831" : "#32262a"), g.addColorStop(0.76, "#281f21"), g.addColorStop(1, "#130e0c"));
      ((d.fillStyle = g), d.fillRect(0, 0, w, h));
      for (let k = 0; k < 12000; k++) {
        let x = rand() * w, y = rand() * h, lo = i === 1 && y > h * 0.72;
        d.strokeStyle = rand() < 0.26 && !lo ? "#fff2cc22" : "#0a050666";
        d.lineWidth = 1.3 + rand() * 2;
        (d.beginPath(), d.arc(x, y, 1.8 + rand() * 3.4, 0, Math.PI * 1.62), d.stroke());
      }
    });
  }
  var headM = new Map();
  function rimHead(rig, i) {
    let p = headParts(i),
      m = headM.get(i);
    if (!m) {
      let fm = faceMap(i),
        hm = hairMap(i),
        tone = new bt(FTONE[i]);
      m = {
        face: new Ae({ color: "#fff", map: fm, emissive: "#fff", emissiveMap: fm, emissiveIntensity: 0.07, roughness: 0.62, envMapIntensity: 0.7 }),
        ear: new Ae({ color: tone, roughness: 0.62, envMapIntensity: 0.7 }),
        earin: new Ae({ color: tone.clone().multiplyScalar(0.62), roughness: 0.7 }),
        hair: new Ae({ color: "#fff", map: hm, bumpMap: hm, bumpScale: 1.4, roughness: 0.8, envMapIntensity: 0.4 }),
        band: new Ae({ color: "#e9e7e2", roughness: 0.9, envMapIntensity: 0.5 }),
      };
      headM.set(i, m);
    }
    let out = [];
    for (let k of ["face", "ears", "earin", "hair", "band"])
      for (let g of [p[k] || []].flat()) {
        let q = onHead(rig, g, m[k === "ears" ? "ear" : k]);
        ((q.castShadow = k === "face" || k === "hair" || k === "band"), (q.receiveShadow = !0), out.push(q));
      }
    return out;
  }
  var aw = `
float h31(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bumpN(vec3 n,float h){vec3 p=-vViewPosition,a=dFdx(p),b=dFdy(p); vec3 r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); if(abs(d)<1e-14) return n; vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); vec3 r=abs(d)*n-g; float l=dot(r,r); return l>1e-26&&l<1e8?r*inversesqrt(l):n;}`;
  function po(i, { uni: t = {}, vp: e = "", sway: n = "", col: s = "", rough: r = "", nor: o = "", emi: l = "", pars: a = "", vn3 = "" }) {
    let c = i.onBeforeCompile;
    return (
      (i.onBeforeCompile = (u, h) => {
        (c && c.call(i, u, h),
          Object.assign(u.uniforms, t),
          (u.vertexShader = u.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vR,vRN; uniform vec3 uSway; uniform float uT;` + e,
            )
            .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + vn3)
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
 vR=position; vRN=normal;` + n,
            )),
          (u.fragmentShader = u.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 vR,vRN;` + a,
            )
            .replace(
              "#include <map_fragment>",
              `#include <map_fragment>
` + s,
            )
            .replace(
              "#include <roughnessmap_fragment>",
              `#include <roughnessmap_fragment>
` + r,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `#include <normal_fragment_maps>
` + o,
            )
            .replace(
              "#include <emissivemap_fragment>",
              `#include <emissivemap_fragment>
` + l,
            )
            .replace(
              "#include <clipping_planes_pars_fragment>",
              `#include <clipping_planes_pars_fragment>
` + aw,
            )));
      }),
      (i.customProgramCacheKey = () => s + r + o + l + n),
      i
    );
  }
  function lw(i, t, e) {
    let n = document.createElement("canvas"),
      s = mu() ? 0.5 : 1;
    n.width = n.height = 2048 * s;
    let r = n.getContext("2d"),
      l = 1024 / 0.84,
      a = 2048 / 1.85,
      c = (h) => 2048 - h * a;
    (r.scale(s, s), r.clearRect(0, 0, 2048, 2048), (r.textAlign = "center"), (r.textBaseline = "middle"), (r.fillStyle = e.ink));
    for (let h of [0, 1]) {
      let d = 512 + h * 1024;
      (r.save(), r.translate(d, c(1.392)), r.scale(l / a, 1), (r.font = "900 50px Arial,Helvetica,sans-serif"), r.fillText(t.split("").join(" "), 0, 0), r.restore());
      (r.save(), r.translate(d, c(1.262)), r.scale((l / a) * 0.84, 1.06), (r.font = "900 246px Arial,Helvetica,sans-serif"), (r.lineJoin = "round"), (r.strokeStyle = e.trim), (r.lineWidth = 24), r.strokeText(i, 0, 8), (r.strokeStyle = e.base), (r.lineWidth = 9), r.strokeText(i, 0, 8), r.fillText(i, 0, 8), r.restore());
      ((r.fillStyle = e.trim), r.fillRect(d - 0.056 * l, c(1.128), 0.112 * l, 7));
      ((r.fillStyle = "#ff7731"), r.fillRect(d - 0.014 * l, c(h ? 1.468 : 1.449), 0.028 * l, 15), (r.fillStyle = e.ink));
    }
    let u = new Bs(n);
    return ((u.colorSpace = Qe), (u.flipY = !1), (u.anisotropy = 8), u);
  }
  function l1(i) {
    let t = (l) => new bt(l),
      e = { uSway: { value: new D() }, uT: { value: 0 }, uWet: { value: 0.4 }, ...faceUni() },
      n = lw(i.num, i.name, i),
      s = {};
    s.skin = po(
      Yg(
        new Je({
          color: "#fff",
          roughness: 0.5,
          sheen: 0.06,
          sheenRoughness: 0.5,
          sheenColor: t("#e8b8a0"),
          specularIntensity: 0.85,
          envMapIntensity: 0.8,
        }),
      ),
      {
        uni: { ...e, uSl: { value: t(i.slc || i.trim) }, uKit: { value: t(i.slc || i.base) }, uWr: { value: t(i.wrist || "#fff") }, uFace: { value: i.face }, uTn: { value: i.tone }, uLg: { value: t(i.lc || "#17233c") }, uTr: { value: t(i.trim) }, uBs: { value: t(i.base) } },
        vp: "\nattribute vec4 aC,aK; varying vec4 vC; varying vec3 vK; varying vec2 vUa;\n" + EXV.replace("e0.xyz*uE[0]+", ""),
        sway: " vC=aC; vK=aK.xyz; vUa=uv; transformed=lidS(transformed+exprS());\n // 옷에 덮인 살은 안으로 조금 넣어 옷을 뚫고 나오지 않게 한다\n { float ax=abs(position.x), hq=length((vec2(ax,min(position.y,1.455))-vec2(.264,1.408))/vec2(.099,.128)), nq=length((position-vec3(0.,1.545,.028))/vec3(.100,.125,.13)); float j=smoothstep(1.04,1.20,min(hq,nq))*step(ax,.235)*smoothstep(.96,1.02,position.y)*(1.-smoothstep(1.50,1.56,position.y)); float th=smoothstep(.585,.67,position.y)*(1.-smoothstep(.90,1.0,position.y))*step(ax,.24); transformed-=normal*(.013*j+.020*th); }",
        pars: "\nuniform vec3 uSl,uKit,uWr,uTn,uLg,uTr,uBs; uniform float uWet; uniform sampler2D uFace; varying vec4 vC; varying vec3 vK; varying vec2 vUa; float slv=0.,sfd=0.,hr=0.,det=0.,lip=0.,oil=0.; uniform vec2 uEp[16];\nvoid eyeCut(){ if(vR.z<.08||abs(vR.y-1.638)>.014||abs(vR.x)>.045) return; vec2 p=vec2(abs(vR.x),vR.y),a=uEp[15]; bool in1=false; for(int i=0;i<16;i++){ vec2 b=uEp[i]; if((b.y>p.y)!=(a.y>p.y)&&p.x<(a.x-b.x)*(p.y-b.y)/(a.y-b.y)+b.x) in1=!in1; a=b; } if(in1) discard; }",
        // 얼굴과 손은 그림, 팔다리는 정점 색. 그림의 잔무늬를 모공과 주름의 높이로도 쓴다
        col: `eyeCut(); { vec3 vc=pow(vC.rgb,vec3(2.2)); float at=smoothstep(.35,.65,vK.x); hr=clamp(vK.y*4.25,0.,1.);
 vec3 fx=texture2D(uFace,vUa).rgb, fb=textureLod(uFace,vUa,3.2).rgb; const vec3 lw=vec3(.3,.59,.11); float l0=dot(fx,lw),l3=dot(fb,lw);
 det=clamp((l0-l3)/(l3+.012),-1.,1.)*at*(1.-smoothstep(.15,.6,hr)); lip=at*smoothstep(1.10,1.55,fb.r/max(.004,fb.g)-.35)*smoothstep(.024,.018,abs(vR.x))*smoothstep(.013,.009,abs(vR.y-1.579))*step(.09,vR.z);
 diffuseColor.rgb=mix(vc,fx,at); float al=dot(diffuseColor.rgb,lw); diffuseColor.rgb*=mix(.88,.66,smoothstep(.10,.42,al)); }
 float side=${i.sleeve === "L" ? "1." : "-1."}*vR.x; slv=${i.sleeve ? "smoothstep(.372,.375,side)*(1.-smoothstep(.626,.630,side))*step(.95,vR.y)" : "0."};
 diffuseColor.rgb*=uTn;
 float bd=1.-smoothstep(.35,.65,vK.x); float mot=vn(vR*vec3(14.,14.,14.))*.6+vn(vR*46.)*.4; diffuseColor.rgb*=mix(1.,.90+.20*mot,bd); diffuseColor.r*=1.+.05*bd*(vn(vR*22.+7.)-.5);
 oil=at_oil(vR); sfd=1.-smoothstep(.5,1.8,length(fwidth(vR))*2600.); vec3 kit=uSl*(.82+.18*sin(vR.x*2600.)*sfd); diffuseColor.rgb=mix(diffuseColor.rgb,kit*.72,slv);
 ${i.wrist ? "{ float wb=smoothstep(.590,.592,vR.x)*(1.-smoothstep(.634,.636,vR.x))*step(.95,vR.y); float sh=sqrt(max(0.,1.-pow((abs(vR.x)-.613)/.023,2.))); diffuseColor.rgb=mix(diffuseColor.rgb,uWr*(.40+.32*sh)*(.86+.14*sin(vR.x*3600.)*sfd),wb); slv=max(slv,wb); }" : ""}
 ${i.leg ? `{ float lb=smoothstep(.02,.03,${i.leg}.*vR.x)*(1.-smoothstep(.688,.69,vR.y))*smoothstep(.262,.264,vR.y); vec3 lk=mix(uLg*(.8+.2*sin(vR.y*2200.)*sfd),uTr,smoothstep(.322,.323,vR.y)*(1.-smoothstep(.332,.333,vR.y))); diffuseColor.rgb=mix(diffuseColor.rgb,lk,lb); slv=max(slv,lb); }` : ""}`,
        rough:
          "float swt=vn(vR*vec3(60.,46.,60.)); float bw=smoothstep(.30,.72,vn(vR*vec3(9.,7.,9.)+3.)); roughnessFactor=mix(.60,.34,clamp(uWet*(.35+.65*bw)*(.6+.4*swt)+oil*.45,0.,1.)); roughnessFactor=mix(roughnessFactor,.46,lip); roughnessFactor=mix(roughnessFactor,.85,smoothstep(.1,.6,hr)); roughnessFactor=mix(roughnessFactor,.72,slv); roughnessFactor=clamp(roughnessFactor-det*.12,.2,1.);",
        nor: "normal=bumpN(normal,det*.00042+(vn(vR*230.)*.00013+vn(vR*640.)*.00005+smoothstep(.66,.84,vn(vR*165.))*.00020*uWet*(1.-smoothstep(.1,.4,hr)))*(1.-slv)+sin(vR.y*1500.+vR.x*1500.)*.00007*slv*sfd);",
      },
    );
    // 이마, 콧등, 광대, 어깨처럼 기름과 땀이 도는 자리 + 구석의 그늘
    {
      let q = s.skin.onBeforeCompile;
      s.skin.onBeforeCompile = (u, h) => {
        q.call(s.skin, u, h);
        u.fragmentShader = u.fragmentShader
          .replace(
            "#include <clipping_planes_pars_fragment>",
            `#include <clipping_planes_pars_fragment>
float at_oil(vec3 p){ float a=smoothstep(.030,.004,length((p-vec3(0.,1.622,.115))*vec3(1.6,.8,1.))), b=smoothstep(.055,.01,length((p-vec3(0.,1.695,.095))*vec3(.9,1.2,.8))), c=smoothstep(.030,.006,length(vec3(abs(p.x)-.045,p.y-1.622,p.z-.080))); return max(max(a,b*.8),c*.7); }`,
          )
          .replace(
            "#include <aomap_fragment>",
            "float ao5=vC.a; vec3 aoc=pow(vec3(ao5),vec3(.72,1.05,1.12)); reflectedLight.indirectDiffuse*=aoc; reflectedLight.directDiffuse*=mix(vec3(1.),aoc,.55); float so=smoothstep(.15,.85,ao5); reflectedLight.indirectSpecular*=so; reflectedLight.directSpecular*=mix(.35,1.,so);",
          );
      };
    }
    let sway = (k, c) =>
        ` {float k=${k}; transformed+=(uSway+vec3(sin(uT*9.+position.y*22.+position.x*14.),0.,cos(uT*8.+position.y*19.))*.10*length(uSway.xz))*k*${c};}`,
      o =
        "float wf=1.-smoothstep(.5,1.8,length(fwidth(vR))*2400.); float weave=sin(vR.x*2400.)*sin(vR.y*2400.)*wf; float fd=vn(vec3(normalize(vR.xz+1e-4)*2.4,vR.y*7.).xzy)*.5+vn(vec3(vR.x*26.,vR.y*9.,vR.z*26.))*.5; vec3 fq=vec3(vR.x*11.+vR.y*7.*clamp(vR.x*14.,-1.,1.),vR.y*5.-sqrt(vR.x*vR.x+.0012)*6.,vR.z*11.); float fa=vn(fq+vn(fq*.6)*1.6), fb=vn(fq*2.3+9.); float fold=pow(1.-abs(2.*fa-1.),2.)*.7+pow(1.-abs(2.*fb-1.),2.)*.3;",
      cloth = () =>
        new Je({
          color: "#fff",
          roughness: 0.72,
          side: Ge,
          sheen: 0.2,
          sheenRoughness: 0.5,
          sheenColor: t(i.base).lerp(t("#fff"), 0.25),
          specularIntensity: 0.45,
          envMapIntensity: 0.55,
        });
    // 옷은 천 시뮬레이션으로 몸에 걸친 모양이다. 무늬와 재단은 _rest(펼친 옷본의 좌표)로 그린다
    return (
      (s.jersey = po(cloth(), {
        uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) }, uTex: { value: n } },
        vp: "\nattribute vec3 _rest;",
        pars: "\nuniform vec3 uA,uB; uniform sampler2D uTex;",
        sway: " vR=_rest;" + sway("smoothstep(1.00,1.10,position.y)*(1.-smoothstep(1.16,1.36,position.y))", ".22"),
        col: `float ax=abs(vR.x); float hole=length((vec2(ax,min(vR.y,1.455))-vec2(.264,1.408))/vec2(.099,.128)); float nk=length((vR-vec3(0.,1.545,.028))/vec3(.100,.125,.13)); float cut=min(hole,nk); if(cut<1.||vR.y<.985) discard; ${o}
 float trim=1.-smoothstep(1.105,1.118,cut); float rib=1.-smoothstep(.0,.012,abs(cut-1.055)); float seam=1.-smoothstep(.0,.010,abs(cut-1.135));
 float pw=mix(.074,.022,smoothstep(1.03,1.34,vR.y)); float pd=abs(vR.z+.006); float pan=(1.-smoothstep(pw,pw+.003,pd))*step(.10,ax)*step(vR.y,1.30); float pip=(1.-smoothstep(.0025,.004,abs(pd-pw-.011)))*step(.10,ax)*step(vR.y,1.30);
 vec3 c=mix(uA,uB,max(trim,max(pan,pip))); c=mix(c,uA,rib*.8); c*=1.-.28*seam;
 vec2 tu=vec2((vR.x+.42)/.84,vR.y/1.85); if(vRN.z<0.) tu.x=.5+(1.-tu.x)*.5; else tu.x*=.5; vec4 k=texture2D(uTex,vec2(tu.x,1.-tu.y)); k.a*=(1.-trim)*(1.-max(pan,pip)); c=mix(c,k.rgb,k.a);
 // 구멍 뚫린 경기복 원단: 가까이서만 보이는 작은 구멍
 vec2 ms=vR.xy*vec2(430.,430.); ms.x+=.5*mod(floor(ms.y),2.); vec2 mq=fract(ms)-.5; float mf=1.-smoothstep(.25,.9,max(fwidth(vR.x),fwidth(vR.y))*430.); float eye=smoothstep(.30,.18,length(mq))*mf*(1.-trim)*(1.-k.a*.9)*step(.35,abs(vRN.z)); diffuseColor.rgb=c*(.92+.08*weave)*(.90+.16*fd)*(1.-.42*eye); float fw=.35+.65*smoothstep(1.30,1.06,vR.y); diffuseColor.rgb*=1.+(fold-.35)*.16*fw;`,
        nor: "normal=bumpN(normal,fd*.0018+fold*.0052*fw+weave*.00010-eye*.0004+k.a*.0006+trim*.0008);",
        rough: "roughnessFactor=mix(roughnessFactor,.46,k.a);",
      })),
      (s.shorts = po(cloth(), {
        uni: { ...e, uA: { value: t(i.base) }, uB: { value: t(i.trim) } },
        vp: "\nattribute vec3 _rest;",
        pars: "\nuniform vec3 uA,uB;",
        sway:
          " vR=_rest; transformed+=normal*(.0075*smoothstep(.955,.985,_rest.y));" +
          sway("smoothstep(.86,.585,_rest.y)*smoothstep(.03,.12,length(position.xz-vec2(sign(position.x)*.11,0.)))", ".95"),
        col: `${o} float ax=abs(vR.x); float hem=1.-smoothstep(.606,.608,vR.y); float wb=smoothstep(.988,.990,vR.y); float sd=(1.-smoothstep(.030,.033,abs(vR.z+.004)-.16*max(0.,.80-vR.y)))*step(.13,ax)*(1.-wb); float hem2=smoothstep(.617,.619,vR.y)*(1.-smoothstep(.642,.644,vR.y)); vec3 c=mix(uA,uB,max(max(hem,hem2),max(sd,wb))); float pang=atan(vR.x-sign(vR.x)*.10,vR.z); float ple=sin(pang*13.+vR.y*2.)*.5+.5; c*=mix(1.,.86+.20*ple,(1.-wb)*smoothstep(.99,.90,vR.y)); float el=sin(atan(vR.x,vR.z)*150.)*wb*(1.-smoothstep(.4,1.5,length(fwidth(vR))*700.));
 float cord=0.; diffuseColor.rgb=c*(.92+.08*weave)*(.88+.20*fd)*(1.+.14*el)*(1.+(fold-.35)*.14*(1.-wb));`,
        nor: "normal=bumpN(normal,fd*.0024+fold*.0046*(1.-wb)+weave*.00010+el*.0005+ple*.0016*(1.-wb)+hem*.0006);",
      })),
      (s.socks = po(new Ae({ color: "#cfd1d6", roughness: 0.92, envMapIntensity: 0.4 }), {
        uni: { ...e, uB: { value: t(i.trim) } },
        pars: "\nuniform vec3 uB;",
        col: "if(vR.y>.292) discard; float an=atan(vR.x-sign(vR.x)*.108,vR.z+.012); float rf=1.-smoothstep(.5,1.6,length(fwidth(vR))*900.); float rib=sin(an*46.)*rf; float cuff=smoothstep(.262,.264,vR.y); diffuseColor.rgb*=(.93+.07*rib)*mix(1.,.93,cuff); diffuseColor.rgb=mix(diffuseColor.rgb,uB*.8,step(.268,vR.y)*step(vR.y,.276));",
        nor: "normal=bumpN(normal,rib*.00035+vn(vR*vec3(700.,300.,700.))*.00012*rf);",
      })),
      // 농구화: 직접 그린 디자인. 좌표는 발 하나를 기준으로 한 값(x = 바깥쪽)이다
      (s.shoes = po(new Je({ color: i.shoe, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.8 }), {
        uni: { ...e, uB: { value: t(i.trim) }, uG: { value: t(i.base) } },
        vp: "\nattribute vec3 _rest;",
        sway: " vR=_rest;",
        pars: "\nuniform vec3 uB,uG; float mark=0.,sh=0.,shR=0.; float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a; float k=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*k);}",
        col: `{ float x=vR.x,y=vR.y,z=vR.z,ax=abs(x); float px=length(fwidth(vR)); float f1=1.-smoothstep(.5,1.6,px*900.); vec3 base=mix(diffuseColor.rgb,uG,smoothstep(.052,.040,z+abs(y-.06)*.25)*smoothstep(-.047,-.040,z)); vec3 tr=uB*.85;
 float ms=.027+.010*smoothstep(-.01,-.075,z)+.005*smoothstep(.13,.19,z)+.002*sin(z*60.); float mid=1.-smoothstep(ms-.0008,ms+.0008,y), outs=1.-smoothstep(.0062,.0074,y);
 float up=smoothstep(.25,.55,vRN.y); float knit=sin(z*1500.+sin(y*900.))*sin((y+ax)*1500.)*f1;
 // 발등: 혀, 끈구멍 덧댐, 엇갈린 끈
 float zin=smoothstep(.026,.032,z)*(1.-smoothstep(.122,.128,z)), lw=mix(.017,.023,smoothstep(.12,.04,z)); float tong=zin*(1.-smoothstep(lw,lw+.0012,ax))*(1.-mid); float stay=zin*smoothstep(lw,lw+.0012,ax)*(1.-smoothstep(lw+.0085,lw+.0098,ax))*(1.-mid);
 float l1=abs(fract((z+x*.55)*58.)-.5), l2=abs(fract((z-x*.55)*58.)-.5); float lace=max(smoothstep(.27,.21,l1),smoothstep(.27,.21,l2))*zin*(1.-smoothstep(lw+.004,lw+.005,ax))*(1.-mid);
 float hole=(1.-smoothstep(.0016,.0022,length(vec2(ax-lw-.0055,(fract(z*58.)-.5)/58.))))*stay;
 float toe=smoothstep(.146,.149,z+ax*ax*14.-(y-.03)*.25)*(1.-mid), heel=(1.-smoothstep(-.047,-.044,z-(y-.05)*.35))*(1.-mid), collar=smoothstep(.104,.107,y+z*.35)*(1.-mid);
 // 옆면: 번개 무늬(자체 디자인)
 vec2 q=vec2(z,y); float bo=min(min(seg(q,vec2(-.020,.044),vec2(.030,.071)),seg(q,vec2(.030,.071),vec2(.018,.050))),seg(q,vec2(.018,.050),vec2(.072,.084))); mark=(1.-smoothstep(.0030,.0038,bo-.0016*smoothstep(-.02,.03,z)))*(1.-mid)*(1.-stay)*(1.-tong)*step(.02,ax);
 vec3 c=base*(.90+.10*knit)*(.86+.14*vn(vR*60.)); c=mix(c,base*.62,tong); c=mix(c,mix(base,tr,.35)*.92,stay); c=mix(c,diffuseColor.rgb,toe); c=mix(c,tr,heel); c=mix(c,tr*.7,collar); c=mix(c,vec3(.02),hole); c=mix(c,vec3(.80,.81,.83),lace*(.75+.25*knit)); c=mix(c,tr*1.1,mark);
 float gro=smoothstep(.0014,.0004,abs(y-ms*.62))*mid*(1.-outs); vec3 mc=mix(vec3(.80,.81,.82),tr,smoothstep(-.03,-.05,z)*step(ms*.62,y)*.9); mc*=.95+.05*sin(z*700.)*f1*step(y,ms*.6); c=mix(c,mc*(1.-.45*gro),mid); c=mix(c,tr*.55,outs); c*=mix(.45,1.,smoothstep(.0,.010,y))*mix(1.,.5,smoothstep(.0016,.0,abs(y-ms-.0006)));
 diffuseColor.rgb=c; sh=lace*.0016+stay*.0008+toe*.0006+heel*.0008+mark*.0009+collar*.0006+mid*.0016-hole*.001-gro*.0012+knit*.00016*(1.-mid)*(1.-toe)*(1.-heel); shR=max(max(toe,heel),mark)*.22-tong*.1-lace*.25-mid*.05; }`,
        rough: "roughnessFactor=clamp(roughnessFactor-shR,.2,.95);",
        nor: "normal=bumpN(normal,sh);",
        emi: "",
      })),
      (s.uni = e),
      s
    );
  }
  // ---------------------------------------------------------------- 농구공
  // 실제 경기구 규격: 둘레 29.5인치(반지름 약 119mm), 같은 넓이의 가죽 8장,
  // 폭 6mm 안팎의 검은 홈, 지름 1.5mm 안팎의 알갱이(페블). 상표 대신 이 게임의 각인을 넣는다.
  // 무늬는 시작할 때 GPU에서 한 번만 그려 두 장의 그림으로 굽는다.
  var ballTex = { tBN: { value: null }, tBC: { value: null } },
    ballRT = [];
  function ballPrint() {
    let c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    let x = c.getContext("2d");
    x.fillStyle = "#000";
    x.fillRect(0, 0, 1024, 512);
    x.globalCompositeOperation = "lighter";
    x.textAlign = "center";
    x.textBaseline = "middle";
    // 빨강 = 검은 박, 초록 = 금박. 왼쪽 절반은 앞 각인, 오른쪽 절반은 뒤 각인
    x.fillStyle = "#f00";
    x.font = 'italic 900 92px "Arial Black",Arial,sans-serif';
    x.fillText("NEON", 236, 176);
    x.fillText("COURT", 262, 262);
    x.beginPath();
    x.moveTo(70, 322);
    x.quadraticCurveTo(270, 300, 452, 322);
    x.quadraticCurveTo(270, 314, 70, 322);
    x.fill();
    x.fillStyle = "#0f0";
    x.font = "800 27px Arial,sans-serif";
    x.fillText("OFFICIAL GAME BALL", 256, 358);
    x.fillStyle = "#0f0";
    x.font = "900 64px Arial,sans-serif";
    x.fillText("29.5", 768, 200);
    x.font = "800 30px Arial,sans-serif";
    x.fillText("GENUINE LEATHER", 768, 262);
    x.fillText("SIZE 7  INDOOR", 768, 306);
    let t = new Bs(c);
    t.anisotropy = 4;
    return t;
  }
  function bakeBall(r, low) {
    for (let o of ballRT) o.dispose();
    let W = low ? 1024 : 2048,
      H = W / 2,
      full = { minFilter: ti, magFilter: Sn, generateMipmaps: !0, wrapS: Pi, depthBuffer: !1, anisotropy: low ? 4 : 8 },
      hgt = new jn(W, H, { type: us, minFilter: Bn, magFilter: Bn, wrapS: Pi, depthBuffer: !1 }),
      nor = new jn(W, H, full),
      col = new jn(W, H, full),
      print = ballPrint(),
      cam = new Ws(-1, 1, 1, -1, 0, 1),
      sc = new qr(),
      quad = new yt(new fn(2, 2)),
      pass = (rt, uni, code) => {
        quad.material = new sn({
          uniforms: uni,
          depthTest: !1,
          depthWrite: !1,
          vertexShader: "varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}",
          fragmentShader:
            `varying vec2 vU;
float h31(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 dir(vec2 u){float p=u.x*6.2831853,t=(1.-u.y)*3.14159265; return vec3(-cos(p)*sin(t),cos(t),sin(p)*sin(t));}
float seamD(vec3 q){float c=abs(abs(q.x)-.355-.42*q.y*q.y)*.90; return min(min(abs(q.x),abs(q.y)),c);}
` + code,
        });
        r.setRenderTarget(rt);
        r.render(sc, cam);
        quad.material.dispose();
      };
    quad.frustumCulled = !1;
    sc.add(quad);
    let au = r.autoClear;
    pass(
      hgt,
      {},
      // 높이: 알갱이(보로노이 돔) + 홈
      `void main(){vec3 q=dir(vU); vec3 p=q*74.+vn(q*9.)*1.3,b=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.;
 for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=h33(b+g); vec3 v=g+.15+o*.7-f; float d=dot(v,v); if(d<d1){d2=d1;d1=d;id=o.x;}else d2=min(d2,d);}
 float edge=sqrt(d2)-sqrt(d1); float peb=smoothstep(.0,.42,edge)*(.72+.28*id); float s=seamD(q); float groove=1.-smoothstep(.016,.034,s); float lip=smoothstep(.030,.052,s);
 gl_FragColor=vec4(peb*lip,groove,s,1.);}`,
    );
    pass(
      nor,
      { t: { value: hgt.texture }, px: { value: new Tt(1 / W, 1 / H) } },
      `uniform sampler2D t; uniform vec2 px; float H(vec2 u){vec2 h=texture2D(t,u).rg; return h.r*.0026-h.g*.0105;}
void main(){vec3 q=dir(vU); float st=max(.02,sin(vU.y*3.14159265)); vec2 e=px; float du=(H(vU+vec2(e.x,0.))-H(vU-vec2(e.x,0.)))/(2.*e.x*6.2831853*st), dv=(H(vU+vec2(0.,e.y))-H(vU-vec2(0.,e.y)))/(2.*e.y*3.14159265);
 vec3 E=normalize(vec3(q.z,0.,-q.x)); E*=sign(dot(E,dir(vU+vec2(e.x,0.))-q)); vec3 N=normalize(cross(E,q)); N*=sign(N.y+1e-5); vec3 n=normalize(q-E*du-N*dv); gl_FragColor=vec4(n*.5+.5,texture2D(t,vU).r);}`,
    );
    pass(
      col,
      { t: { value: hgt.texture }, p: { value: print } },
      // 빨강 = 홈, 초록 = 가죽 얼룩, 파랑 = 검은 박, 투명도 = 금박
      `uniform sampler2D t,p; vec2 pr(vec3 q,vec3 c,vec3 r,float o){vec3 u=cross(c,r); vec2 k=vec2(dot(q,r),dot(q,u))/dot(q,c); if(dot(q,c)<.6) return vec2(0.); k=k*vec2(1.12,1.12)+.5; if(k.x<0.||k.x>1.||k.y<0.||k.y>1.) return vec2(0.); return texture2D(p,vec2((k.x+o)*.5,k.y)).rg;}
void main(){vec3 q=dir(vU); vec4 h=texture2D(t,vU); vec3 c=normalize(vec3(.37,.93,0.)); vec2 a=max(pr(q,c,vec3(0.,0.,1.),0.),pr(q,-c,vec3(0.,0.,1.),1.));
 vec3 s=sign(q); float loop=step(.355+.42*q.y*q.y,abs(q.x)); float pan=h31(vec3(s.xy,loop)*3.7+5.);
 float mot=.5+.30*(vn(q*5.)-.5)+.34*(vn(q*17.)-.5)+.22*(vn(q*41.)-.5)+.16*(pan-.5);
 gl_FragColor=vec4(h.g,mot,a.r*(.80+.20*h.r),a.g*(.70+.30*h.r));}`,
    );
    r.setRenderTarget(null);
    r.autoClear = au;
    hgt.dispose();
    print.dispose();
    quad.geometry.dispose();
    ballRT = [nor, col];
    ballTex.tBN.value = nor.texture;
    ballTex.tBC.value = col.texture;
  }
  function c1() {
    let i = mo();
    return (i.color.set("#b6ff1c"), i.emissive.set("#a8ff12"), (i.emissiveIntensity = 1.55), i);
  }
  function mo() {
    let i = new Je({ color: "#a9532a", roughness: 0.6, clearcoat: 0.12, clearcoatRoughness: 0.5, envMapIntensity: 0.75 });
    return po(i, {
      uni: { uSway: { value: new D() }, uT: { value: 0 }, ...ballTex },
      vp: "varying mat3 vNM; varying vec2 vBU;",
      sway: " vNM=normalMatrix; vBU=uv;",
      pars: "varying mat3 vNM; varying vec2 vBU; uniform sampler2D tBN,tBC; vec4 bn_,bc_;",
      col: "bn_=texture2D(tBN,vBU); bc_=texture2D(tBC,vBU); diffuseColor.rgb*=(.55+.90*bc_.g)*mix(.60,1.12,bn_.a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.36,.12)*(.7+.4*bn_.a),bc_.a*.85); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.014,.013),max(bc_.r,bc_.b*.94)); totalEmissiveRadiance*=(1.-.97*max(bc_.r,bc_.b))*(.60+.50*bn_.a);",
      rough: "roughnessFactor=mix(roughnessFactor*mix(1.18,.94,bn_.a),.78,bc_.r); roughnessFactor=mix(roughnessFactor,.42,max(bc_.a,bc_.b)*.8);",
      nor: "{vec3 bo=bn_.xyz*2.-1.; if(dot(bo,bo)>.1) normal=normalize(vNM*normalize(bo));}",
    });
  }
