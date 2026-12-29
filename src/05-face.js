  function Qg() {
    let n = new Uint8Array(262144),
      s = [],
      r = 77,
      o = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let a = 0; a < 4096; a++) s.push([o(), o(), o(), o()]);
    for (let a = 0; a < 256; a++)
      for (let c = 0; c < 256; c++) {
        let u = 9,
          h,
          d = Math.floor(c / 4),
          p = Math.floor(a / 4);
        for (let x = -1; x < 2; x++)
          for (let g = -1; g < 2; g++) {
            let f = s[((p + x + 64) % 64) * 64 + ((d + g + 64) % 64)],
              y = Math.hypot(d + g + 0.15 + f[0] * 0.7 - (c + 0.5) / 4, p + x + 0.15 + f[1] * 0.7 - (a + 0.5) / 4);
            y < u && ((u = y), (h = f));
          }
        let m = (a * 256 + c) * 4;
        ((n[m] = 90 + h[2] * 165), (n[m + 1] = Math.min(255, u * 300)), (n[m + 2] = h[3] * 255), (n[m + 3] = 255));
      }
    let l = new Zr(n, 256, 256);
    return (
      (l.wrapS = l.wrapT = Pi),
      (l.magFilter = Sn),
      (l.minFilter = ti),
      (l.generateMipmaps = !0),
      (l.anisotropy = 4),
      (l.needsUpdate = !0),
      l
    );
  }
  var Yg = (i) => {
    let t = i.onBeforeCompile;
    return (
      (i.onBeforeCompile = (e, n) => {
        t && t.call(i, e, n);
        let s = ce.lights_physical_pars_fragment,
          r = "reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";
        e.fragmentShader = e.fragmentShader.replace(
          "#include <lights_physical_pars_fragment>",
          s
            .split(r)
            .join(
              "vec3 fw=vec3(.52,.36,.30); reflectedLight.directDiffuse += directLight.color*clamp((dot(geometryNormal,directLight.direction)+fw)/(1.+fw),0.,1.)*BRDF_Lambert( material.diffuseColor );",
            ),
        );
      }),
      i
    );
  };
  var rw = (i) => () => {
      ((i |= 0), (i = (i + 1831565813) | 0));
      let t = Math.imul(i ^ (i >>> 15), 1 | i);
      return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
    },
    // 모두 지어낸 인물이다. shape 설명은 05a-headshape.js, hairK = [턱수염, 콧수염, 턱끝수염]
    bp = [
      { skin: "#8f5b40", hair: "#0d0a09", top: 8, side: 1.6, curl: 1, beard: 0.95, band: 1, iris: "#3d2212", brow: 1.15, hairK: [1, 0.9, 1], shape: [[3, 2, 1.5, 1], [0.16, 1, -0.5, -0.5], [1.2, 0.02, 2, -0.6], [0, 0, 1, 0.5]] },
      { skin: "#c08d6c", hair: "#1c120c", top: 18, side: 3.4, curl: 0.25, beard: 0.4, band: 0, iris: "#5a3a1e", brow: 1, hairK: [0.7, 0.7, 0.8], shape: [[-3, 3, 1, 1.5], [-0.12, 1.5, 2, 0], [-0.4, -0.03, 2.4, -1], [-0.03, 0.06, -1, 0.3]] },
      { skin: "#553222", hair: "#080606", top: 4, side: 1.2, curl: 1, beard: 0.8, band: 0, iris: "#28150c", brow: 0.9, hairK: [0.3, 0.6, 1], shape: [[-1, 4, 0, 3], [0.28, 0.5, -1.4, 0], [1.9, 0.06, 1.4, 0], [0.02, 0.1, -1, 0]] },
      { skin: "#a07052", hair: "#130d0a", top: 14, side: 1.4, curl: 0.7, beard: 0.6, band: 1, iris: "#46290f", brow: 1.1, hairK: [0, 0.9, 0.9], shape: [[-4, -1, -0.5, 2.6], [0.05, 0, 0.4, 0.8], [0.8, 0, 0.8, 0.6], [-0.03, 0, 2, 0.8]] },
      { skin: "#6d4230", hair: "#0a0807", top: 17, side: 5, curl: 1, beard: 0.95, band: 1, iris: "#2e190d", brow: 1.25, hairK: [1, 1, 1], shape: [[5, 1, 2, -1], [0.24, 1.2, -0.6, -0.8], [1.1, 0.03, 2.4, -1], [0.03, -0.05, 0, 0.6]] },
      { skin: "#c69679", hair: "#3a2415", top: 21, side: 4.4, curl: 0.1, beard: 0.5, band: 0, iris: "#4f5a4a", brow: 0.9, hairK: [0.9, 0.8, 0.9], shape: [[1, 4, 2, -0.5], [-0.16, 2.6, 2.6, 0.5], [-1, -0.04, 2, -0.8], [-0.03, 0.08, 1.4, 0.5]] },
      { skin: "#7a4b35", hair: "#0c0908", top: 6, side: 2, curl: 1, beard: 0.0, band: 0, iris: "#2c180d", brow: 0.85, hairK: [0, 0, 0], shape: [[-5, -3, -1, 1], [0.08, -1, -0.8, 1.2], [1.4, 0.02, 0, 0.8], [-0.01, 0.02, 2.4, 0]] },
      { skin: "#cb9d7e", hair: "#0f0c0c", top: 19, side: 3, curl: 0.05, beard: 0.15, band: 1, iris: "#2a1810", brow: 0.95, hairK: [0, 0.6, 0.5], shape: [[2, -1, 0, 3.4], [0.02, -0.6, -1.2, 0.2], [0.2, -0.04, -0.4, 0.4], [0.03, 0.03, -0.6, 1.3]] },
      { skin: "#8f6047", hair: "#120c09", top: 11, side: 1.2, curl: 0.9, beard: 0.7, band: 0, iris: "#4a2c14", brow: 1.05, hairK: [0.5, 1, 0.4], shape: [[0, 0, 1, 0], [0.12, 1.8, 1.2, -1], [1.1, 0.05, 1.6, 0], [0.01, 0.05, 0, 0.2]] },
    ],
    r1 = (i, t) => bp[(i * 3 + ({ 7: 0, 11: 1, 23: 2 }[t] ?? 0)) % bp.length],
    t1 = 4096,
    gu = (i, t, e) => {
      ((i.shadowColor = e), (i.shadowBlur = t * 2), (i.shadowOffsetX = t1), (i.shadowOffsetY = 0), i.translate(-t1, 0));
    },
    ke = (i) => ((i + 0.1) / 0.2) * 1024,
    Le = (i) => ((1.74 - i) / 0.2) * 1024,
    yp = new Map();
  function ow(i, t) {
    let e = document.createElement("canvas");
    e.width = e.height = 1024;
    let n = e.getContext("2d"),
      s = rw(t),
      r = new bt(i.skin),
      o = (u, h, d) =>
        "#" +
        r
          .clone()
          .multiply(new bt().setRGB(u, h, d))
          .getHexString(),
      l = (u, h, d, p, m, x) => {
        (n.save(), n.translate(ke(u), Le(h)), n.scale(d * 5120, p * 5120));
        let g = n.createRadialGradient(0, 0, 0, 0, 0, 1),
          f = new bt(m),
          y = f
            .toArray()
            .map((v, b) => Math.round([f.r, f.g, f.b][b] ** (1 / 2.2) * 255))
            .join();
        (g.addColorStop(0, `rgba(${y},${x})`),
          g.addColorStop(0.55, `rgba(${y},${x * 0.55})`),
          g.addColorStop(1, `rgba(${y},0)`),
          (n.fillStyle = g),
          n.fillRect(-1, -1, 2, 2),
          n.restore());
      };
    for (let u of [-1, 1])
      (l(u * 0.036, 1.683, 0.024, 0.015, o(0.62, 0.48, 0.45), 0.55),
        l(u * 0.034, 1.667, 0.02, 0.008, o(0.7, 0.55, 0.52), 0.4),
        l(u * 0.05, 1.64, 0.03, 0.024, o(1.12, 0.82, 0.76), 0.3));
    l(0, 1.64, 0.018, 0.014, o(1.1, 0.8, 0.74), 0.3);
    for (let u of [-1, 1]) l(u * 0.01, 1.6325, 0.006, 0.003, o(0.2, 0.12, 0.1), 0.8);
    let a = (u) => {
      (n.beginPath(),
        n.moveTo(ke(-0.03), Le(1.604)),
        u
          ? (n.bezierCurveTo(ke(-0.018), Le(1.6105), ke(-0.009), Le(1.615), ke(-0.0045), Le(1.6143)),
            n.quadraticCurveTo(ke(0), Le(1.6122), ke(0.0045), Le(1.6143)),
            n.bezierCurveTo(ke(0.009), Le(1.615), ke(0.018), Le(1.6105), ke(0.03), Le(1.604)))
          : n.bezierCurveTo(ke(-0.015), Le(1.5905), ke(0.015), Le(1.5905), ke(0.03), Le(1.604)),
        n.quadraticCurveTo(ke(0), Le(1.6058), ke(-0.03), Le(1.604)),
        n.fill());
    };
    (n.save(),
      gu(n, 3, o(0.72, 0.42, 0.42)),
      (n.globalAlpha = 0.62),
      (n.fillStyle = "#000"),
      a(!0),
      (n.shadowColor = o(0.95, 0.55, 0.54)),
      (n.globalAlpha = 0.55),
      a(!1),
      n.restore(),
      n.save(),
      gu(n, 1.6, o(0.18, 0.1, 0.1)),
      (n.strokeStyle = o(0.18, 0.1, 0.1)),
      (n.lineWidth = 4),
      (n.globalAlpha = 0.8),
      n.beginPath(),
      n.moveTo(ke(-0.0295), Le(1.6042)),
      n.quadraticCurveTo(ke(0), Le(1.6058), ke(0.0295), Le(1.6042)),
      n.stroke(),
      n.restore(),
      (n.lineCap = "round"));
    for (let u of [-1, 1]) {
      l(u * 0.034, 1.6975, 0.022, 0.0055, i.hair, 0.45);
      for (let h = 0; h < 620; h++) {
        let d = s(),
          p = s() - 0.5,
          m = 0.0135 + d * 0.0405,
          x = 1.6938 + 0.0046 * Math.sin((Math.min(1, d / 0.72) * Math.PI) / 2) - 0.0085 * Math.max(0, d - 0.62) ** 1.25 * 1.9,
          g = j(0.0088, 0.0036, d ** 1.2) * (i.brow || 1),
          f = x + p * g,
          y = j(1.25, 0.12, Math.min(1, d * 1.5)) + (s() - 0.5) * 0.35 - p * 0.5,
          v = 0.0052 + s() * 0.0028;
        ((n.strokeStyle = i.hair),
          (n.globalAlpha = (0.42 + s() * 0.4) * V(0, 0.1, d + 0.03) * (1 - 0.5 * d)),
          (n.lineWidth = 1.2 + s() * 1),
          n.beginPath(),
          n.moveTo(ke(u * m), Le(f)),
          n.quadraticCurveTo(
            ke(u * (m + Math.cos(y) * v * 0.5)),
            Le(f + Math.sin(y) * v * 0.55),
            ke(u * (m + Math.cos(y - 0.3) * v)),
            Le(f + Math.sin(y - 0.3) * v),
          ),
          n.stroke());
      }
    }
    n.globalAlpha = 1;
    for (let u of [-1, 1]) {
      for (let [h, d, p, m] of [
        [[0.0185, 1.6365], [0.0285, 1.6255], [0.0335, 1.608], [9, 0.2]],
        [[0.0215, 1.6705], [0.031, 1.6635], [0.045, 1.666], [6, 0.18]],
      ])
        (n.save(),
          gu(n, 7, o(0.5, 0.34, 0.32)),
          (n.globalAlpha = m[1]),
          (n.strokeStyle = o(0.5, 0.34, 0.32)),
          (n.lineWidth = m[0]),
          n.beginPath(),
          n.moveTo(ke(u * h[0]), Le(h[1])),
          n.quadraticCurveTo(ke(u * d[0]), Le(d[1]), ke(u * p[0]), Le(p[1])),
          n.stroke(),
          n.restore());
    }
    l(0, 1.5885, 0.022, 0.006, o(0.5, 0.36, 0.34), 0.42);
    l(0, 1.6225, 0.006, 0.008, o(0.7, 0.55, 0.52), 0.3);
    for (let u of [-1, 1]) {
      let h = (d, p, m) => {
        (n.save(),
          gu(n, 1, "#0c0706"),
          (n.globalAlpha = m),
          (n.strokeStyle = "#0c0706"),
          (n.lineWidth = p),
          n.beginPath(),
          n.moveTo(ke(u * 0.0225), Le(1.6762)),
          n.bezierCurveTo(ke(u * 0.028), Le(d), ke(u * 0.04), Le(d + 4e-4), ke(u * 0.0478), Le(1.6768)),
          n.stroke(),
          n.restore());
      };
      (h(1.6843, 7, 0.85),
        h(1.6705, 3, 0.35),
        n.save(),
        gu(n, 2, o(0.45, 0.32, 0.3)),
        (n.globalAlpha = 0.4),
        (n.strokeStyle = o(0.45, 0.32, 0.3)),
        (n.lineWidth = 3),
        n.beginPath(),
        n.moveTo(ke(u * 0.021), Le(1.68)),
        n.bezierCurveTo(ke(u * 0.028), Le(1.6885), ke(u * 0.042), Le(1.6885), ke(u * 0.05), Le(1.68)),
        n.stroke(),
        n.restore());
    }
    for (let u = 0; u < 240; u++)
      ((n.globalAlpha = 0.06 + s() * 0.12),
        (n.fillStyle = o(0.55, 0.42, 0.38)),
        n.beginPath(),
        n.arc(s() * 1024, Le(1.56 + s() * 0.15), 0.8 + s() * 1.8, 0, 7),
        n.fill());
    n.globalAlpha = 1;
    let c = new Bs(e);
    return ((c.colorSpace = Qe), (c.flipY = !1), (c.anisotropy = 8), c);
  }
  var o1 = (i) => {
      let t = bp.indexOf(i);
      return (yp.has(t) || yp.set(t, ow(i, 91 + t * 17)), yp.get(t));
    },
    xu = {
      pars: "uniform sampler2D uFace; uniform vec3 uHair; uniform float uBeard; uniform vec3 uBk; float lipk=0.,lcr=0.;",
      // 턱수염 + 콧수염 + 턱끝수염을 따로 켜고 끈다. 옆머리는 위에서 아래로 옅어지는 페이드 컷
      col: `if(vR.y>1.50){ float ax=abs(vR.x), nz=vn(vR*230.)-.5; float dots=mix(.62,smoothstep(.28,.74,vn(vR*vec3(1500.,1100.,1500.))),clamp(1.6-length(fwidth(vR))*1500.,0.,1.));
 float jl=vR.y-(1.594+.72*clamp(.088-vR.z,0.,.082)+.05*smoothstep(.048,.036,vR.z)); float jaw=smoothstep(.007,-.016,jl+nz*.006)*smoothstep(.004,.022,vR.z+nz*.004)*smoothstep(1.545,1.566,vR.y); float mc=1.6200-3.0*max(0.,ax-.006)*max(0.,ax-.006), mus=smoothstep(.037,.020,ax)*smoothstep(.0078,.0020,abs(vR.y-mc)+nz*.002)*mix(.55,1.,smoothstep(.001,.006,ax))*step(.05,vR.z); float gob=smoothstep(.030,.018,ax)*smoothstep(1.592,1.585,vR.y)*smoothstep(1.548,1.562,vR.y)*step(.04,vR.z); gob=max(gob,smoothstep(.006,.002,abs(ax-.0325))*smoothstep(1.618,1.610,vR.y)*smoothstep(1.575,1.590,vR.y)*step(.05,vR.z)*.8*min(uBk.y,uBk.z)); float bd=clamp(max(max(jaw*uBk.x*.85,mus*uBk.y*.85),gob*uBk.z),0.,1.)*uBeard; diffuseColor.rgb=mix(diffuseColor.rgb,uHair*1.2+diffuseColor.rgb*.08,bd*(.34+.58*dots));
 float hz=vR.y-(1.7470+.011*smoothstep(.030,.062,ax)), hs=mix(.0365,mix(.036,.074,smoothstep(1.704,1.748,vR.y)),step(1.704,vR.y))-vR.z; float cap=smoothstep(-.005,.001,max(hz,hs)+nz*.003)*smoothstep(1.690,1.7,vR.y); float fade=smoothstep(1.646,1.706,vR.y)*smoothstep(-.0035,.0045,.0365-.0125*smoothstep(1.700,1.655,vR.y)-vR.z+nz*.003)*smoothstep(.0,.012,vR.z-.006+max(0.,vR.y-1.684)*8.); float bk=smoothstep(1.606,1.664,vR.y+nz*.01)*smoothstep(-.004,-.022,vR.z-clamp(vR.y-1.680,0.,.018)*2.); float scalp=max(cap,max(fade,bk)); lcr=scalp; diffuseColor.rgb=mix(diffuseColor.rgb,uHair*1.1+diffuseColor.rgb*.10,scalp*mix(dots,1.,scalp*.75)*.88);
 diffuseColor.rgb*=1.-.34*smoothstep(1.572,1.545,vR.y)*smoothstep(.086,.055,vR.z)*smoothstep(1.50,1.530,vR.y)*smoothstep(-.02,.03,vR.z);
 { float cr=smoothstep(.0026,.0004,abs(vR.y-1.6046+.9*ax*ax))*smoothstep(.030,.024,ax)*step(.07,vR.z); diffuseColor.rgb*=1.-.75*cr; lcr=max(lcr,cr); }
 if(vRN.z>.02&&vR.z>.02&&vR.y>1.542&&vR.y<1.738&&ax<.098){ vec4 fc=texture2D(uFace,vec2((vR.x+.1)/.2,(1.74-vR.y)/.2)); float w=smoothstep(.02,.22,vRN.z); diffuseColor.rgb=mix(diffuseColor.rgb,fc.rgb*.86,fc.a*w); lipk=w*smoothstep(.031,.026,ax)*smoothstep(1.590,1.594,vR.y)*smoothstep(1.616,1.612,vR.y); } }`,
      rough: " if(vR.y>1.53){ float ax=abs(vR.x); float tz=max(smoothstep(.045,.015,ax)*smoothstep(1.700,1.715,vR.y),max(smoothstep(.016,.006,ax)*smoothstep(1.625,1.640,vR.y)*smoothstep(1.690,1.675,vR.y),exp(-pow((ax-.050)/.016,2.)-pow((vR.y-1.653)/.012,2.)))); roughnessFactor=mix(.56,.34,tz*(.45+.55*uWet)*(.6+.4*vn(vR*420.))); } roughnessFactor=mix(mix(roughnessFactor,.40,lipk),.9,lcr);",
    },
    e1 = (i, t, e) => {
      let n = i.meshes.skin,
        s = new Ns(t, e);
      return (s.bind(n.skeleton, n.bindMatrix), (s.frustumCulled = !1), (s.receiveShadow = !0), n.parent.add(s), s);
    },
    vp = new Map(),
    n1 = null;
  function i1(i, t, e) {
    let n = Math.abs(i),
      s = Math.max(t - (1.747 + 0.011 * V(0.03, 0.062, n)), j(0.03, 0.074, V(1.7, 1.748, t)) - e) * 1e3,
      r = (Math.hypot((t - 1.657) / 0.038, (e + 0.002) / 0.031) - 1) * 33,
      o = Math.min(r, e < 0 ? 99 : (t - 1.688) * 700, t < 1.69 ? (t - 1.648) * 350 : 99);
    return n > 0.045 || e < 0 ? Math.min(s, o) : t > 1.69 ? s : -20;
  }
  function s1(i, t, e, n) {
    if (vp.has(t)) return vp.get(t);
    let s = i.attributes.position,
      r = i.index,
      o = [],
      l = new Int8Array(s.count);
    for (let h = 0; h < s.count; h++) l[h] = s.getY(h) > 1.55 && e(s.getX(h), s.getY(h), s.getZ(h)) ? 1 : 0;
    for (let h = 0; h < r.count; h += 3) {
      let d = r.getX(h),
        p = r.getX(h + 1),
        m = r.getX(h + 2);
      l[d] && l[p] && l[m] && o.push(d, p, m);
    }
    let a = new Map(),
      c = o.map((h) => (a.has(h) || a.set(h, a.size), a.get(h))),
      u = new pe();
    for (let h of ["position", "normal", "skinIndex", "skinWeight"]) {
      let d = i.attributes[h],
        p = d.itemSize,
        m = h === "skinIndex" ? Uint16Array : Float32Array,
        x = new m(a.size * p);
      for (let [g, f] of a) for (let y = 0; y < p; y++) x[f * p + y] = d.getComponent(g, y);
      u.setAttribute(h, new se(x, p));
    }
    return (u.setIndex(c), n && n(u), vp.set(t, u), u);
  }
  function a1(i, t, e, n, fu) {
    let s = i.meshes.skin.userData.full || i.meshes.skin.geometry,
      r = { value: 0 },
      o = new bt(t.hair);
    n1 ||= Qg();
    let l = i.meshes.eyes;
    l.castShadow = !1;
    let a = new Je({ color: "#fff", roughness: 0.1, clearcoat: 0.7, clearcoatRoughness: 0.08, envMapIntensity: 0.6 });
    ((a.onBeforeCompile = (_) => {
      (Object.assign(_.uniforms, fu),
        (_.uniforms.uIris = { value: new bt(t.iris) }),
        (_.uniforms.uLid = { value: new bt(t.skin).multiplyScalar(0.62) }),
        (_.uniforms.uBlink = r),
        (_.vertexShader = _.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vE;${FM}`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
 vE=(position-vec3(sign(position.x)*.0339,1.6783,.0841))/.01236; { vec3 ec=vec3(sign(position.x)*.0339,1.6783,.0965); transformed+=fm(ec)-ec; }`,
          )),
        (_.fragmentShader = _.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vE; uniform vec3 uIris,uLid; uniform float uBlink; float lid=0.,eGl=0.;`,
          )
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
 {vec3 e=normalize(vE); float r=length(e.xy-vec2(0.,.03)), a=atan(e.y-.03,e.x), f=e.z>0.?1.:0.; vec3 w=mix(vec3(.86,.82,.78),vec3(.70,.46,.40),smoothstep(.45,.95,abs(e.x))*.7); float fib=.78+.22*sin(a*38.+sin(a*11.)*2.); vec3 ir=uIris*fib*(1.+1.3*smoothstep(.20,.40,r)); ir=mix(ir,uIris*.18,smoothstep(.40,.50,r)); vec3 c=mix(ir,w,smoothstep(.485,.535,r)); c=mix(vec3(.004),c,smoothstep(.17,.20,r)); c=mix(w,c,f); c*=mix(1.,.34,smoothstep(.02,.42,e.y)); lid=step(mix(.62,-.60,uBlink),e.y)*step(.02,uBlink); diffuseColor.rgb=mix(c*.66,uLid,lid); eGl=(1.-lid)*f*smoothstep(.10,.04,length(e.xy-vec2(-.17,.20)))*.9;}`,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            `#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.6,lid);`,
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(eGl);`,
          )));
    }),
      (a.customProgramCacheKey = () => "eye3"),
      (l.material = a));
    let c = s1(
        s,
        "hair",
        (_, w, R) => i1(_, w, R) > -7,
        (_) => {
          let w = _.attributes.position,
            R = new Float32Array(w.count);
          for (let I = 0; I < w.count; I++) R[I] = i1(w.getX(I), w.getY(I), w.getZ(I));
          _.setAttribute("aHd", new se(R, 1));
        },
      ),
      u = c.attributes.position,
      h = c.attributes.normal,
      d = new Float32Array(u.count * 4),
      p = new D(),
      m = new D(),
      x = c.attributes.aHd;
    for (let _ = 0; _ < u.count; _++) {
      let w = u.getY(_),
        R = u.getZ(_),
        I = V(1.722, 1.765, w),
        T = j(j(0.8, t.side, V(1.64, 1.715, w)), t.top, I) * j(0.35, 1, V(0, 14, x.getX(_))),
        M = t.band && Math.abs(w - 1.7245 - 0.1 * R) < 0.023 ? Math.min(T, 1.2) : T;
      (p.fromBufferAttribute(h, _),
        m
          .set(u.getX(_) * 3, 0.1, 0.55)
          .multiplyScalar(I)
          .add({ x: 0, y: -(1 - I), z: -0.3 * (1 - I) }),
        m.addScaledVector(p, -m.dot(p)),
        m.lengthSq() > 1e-6 && m.normalize().multiplyScalar((1 - t.curl) * 0.8 + 0.06),
        d.set([m.x, m.y, m.z, M / 1e3], _ * 4));
    }
    let g = new eo(),
      f = e.low ? 8 : 16;
    for (let _ of ["position", "normal", "skinIndex", "skinWeight", "aHd"]) g.setAttribute(_, c.attributes[_]);
    (g.setAttribute("aHair", new se(d, 4)),
      g.setIndex(c.index),
      (g.instanceCount = f),
      g.setAttribute(
        "aH",
        new oi(
          Float32Array.from({ length: f }, (_, w) => ((w < f / 2 ? w * 2 + 1 : (w - f / 2) * 2) + 0.6) / f),
          1,
        ),
      ));
    let y = new Ae({ color: o, roughness: 0.62, envMapIntensity: 0.35, alphaToCoverage: !!e.msaa });
    ((y.onBeforeCompile = (_) => {
      (Object.assign(_.uniforms, fu),
        (_.uniforms.tStr = { value: n1 }),
        (_.uniforms.uCurl = { value: t.curl }),
        (_.vertexShader = _.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
attribute vec4 aHair; attribute float aH,aHd; uniform float uCurl; varying vec2 vS; varying float vH,vHd;${FM}`,
          )
          .replace(
            "#include <begin_vertex>",
            "float L=aHair.w; vH=aH; vHd=aHd; vec3 c=normalize(position-vec3(0.,1.690,-.012)); vS=c.xz/(1.02+c.y)*2.27; float b=length(aHair.xyz); vec3 transformed=fm(position)+(normal*aH/sqrt(1.+b*b*aH*aH)+aHair.xyz*aH*aH*.9)*L+normal*.0004; if(uCurl>.0){transformed+=normal*L*.12*uCurl*sin(c.x*90.+c.z*70.)*aH;}",
          )),
        (_.fragmentShader = _.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
uniform sampler2D tStr; uniform float uCurl; varying vec2 vS; varying float vH,vHd; vec3 hs;`,
          )
          .replace(
            "#include <map_fragment>",
            `
 vec2 sw=uCurl*vH*vec2(sin(vS.y*60.),cos(vS.x*60.))*.02; hs=texture2D(tStr,vS+sw).rgb; float far=clamp(length(fwidth(vS))*64.*.55-.25,0.,1.); float len=mix(hs.r,.80,far*.8); float edge=vHd-hs.b*4.+(hs.r-.7)*3.+1.5; float cl=textureLod(tStr,vS*.13,2.).r; len*=mix(.72,1.12,smoothstep(.45,.85,cl)); float a=min((len-vH)*7.,mix((1.-vH*.62)*.86-hs.g,.35,far)*4.); a=min(a,(edge-1.)*.45); a=clamp(a+.5,0.,1.); if(a<.5) discard; diffuseColor.a=a; diffuseColor.rgb*=mix(.22,1.35,vH*vH*.6+vH*.4)*(.65+.7*hs.b)*mix(.45,1.5,smoothstep(.40,.90,textureLod(tStr,vS*.42+sw*2.,3.).r));`,
          )
          .replace(
            "#include <lights_physical_fragment>",
            `#include <lights_physical_fragment>
 material.specularColor*=.16*(.3+.7*vH); material.specularF90*=.10; material.roughness=max(material.roughness,.6);`,
          )));
    }),
      (y.customProgramCacheKey = () => "hair3"));
    let v = e1(i, g, y);
    if (((v.renderOrder = 1), (i.hairMesh = v), t.band)) {
      let _ = s1(s, "band", (I, T, M) => {
          let A = 1.7245 + 0.1 * M;
          return T > A - 0.026 && T < A + 0.026;
        }),
        w = new Ae({ color: n, roughness: 0.85, envMapIntensity: 0.5 });
      ((w.onBeforeCompile = (I) => {
        (Object.assign(I.uniforms, fu),
        (I.vertexShader = I.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
varying float vB; varying vec3 vP;${FM}`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
 vP=position; vB=(position.y-1.7245-.10*position.z)/.0165; transformed=fm(position)+normal*(.0036+.0016*sqrt(max(0.,1.-vB*vB)));`,
          )),
          (I.fragmentShader = I.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
varying float vB; varying vec3 vP;`,
            )
            .replace(
              "#include <map_fragment>",
              `#include <map_fragment>
 if(abs(vB)>1.) discard; diffuseColor.rgb*=(.86+.14*sin(vP.y*5200.))*mix(1.,.62,smoothstep(.72,1.,abs(vB)));`,
            )));
      }),
        (w.customProgramCacheKey = () => "band3"));
      let R = e1(i, _, w);
      ((R.castShadow = !0), (R.renderOrder = 2));
    }
    let b = Math.random() * 5;
    // 표정: [웃음, 미간, 힘주기]를 부드럽게 따라간다
    i.express = (_, w) => {
      let R = 1 - Math.exp(-w * 7),
        I = fu.uEx.value;
      I.set(j(I.x, _[0], R), j(I.y, _[1], R), j(I.z, _[2], R), 0);
    };
    i.blink = (_) => {
      let w = (_ + b) % 3.7,
        R = (_ * 1.13 + b) % 9.1;
      r.value = Math.max(tt(1 - Math.abs(w - 0.09) / 0.09), tt(1 - Math.abs(R - 0.08) / 0.08));
    };
  }
