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
  // 피부 속으로 스민 빛: 그림자 경계에서 붉은 빛이 조금 더 멀리 번진다
  var Yg = (i) => {
    let t = i.onBeforeCompile;
    i.onBeforeCompile = (e, n) => {
      t && t.call(i, e, n);
      let r = "reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";
      e.fragmentShader = e.fragmentShader.replace(
        "#include <lights_physical_pars_fragment>",
        ce.lights_physical_pars_fragment
          .split(r)
          .join(
            "vec3 fw=vec3(.30,.13,.08); float nl_=dot(geometryNormal,directLight.direction); vec3 wr=clamp((vec3(nl_)+fw)/(1.+fw),0.,1.); reflectedLight.directDiffuse += directLight.color*mix(wr,wr*wr,.18)*BRDF_Lambert( material.diffuseColor );",
          ),
      );
    };
    return i;
  };
  // ---------------------------------------------------------------- 사람 데이터
  // assets/people.bin: MakeHuman(CC0)의 인체와 변형으로 만든, 모두 지어낸 인물 6명.
  // 정점은 함께 쓰고 머리 모양, 피부색, 머리카락과 수염 길이만 사람마다 다르다. 만드는 법은 tools/README.md
  var PBIN = Ii("@@asset:people.bin@@"),
    SKINS = [
      "@@asset:skin0.webp@@",
      "@@asset:skin1.webp@@",
      "@@asset:skin2.webp@@",
      "@@asset:skin3.webp@@",
      "@@asset:skin4.webp@@",
      "@@asset:skin5.webp@@",
    ],
    HLEN = [
      "@@asset:hair_len0.webp@@",
      "@@asset:hair_len1.webp@@",
      "@@asset:hair_len2.webp@@",
      "@@asset:hair_len3.webp@@",
      "@@asset:hair_len4.webp@@",
      "@@asset:hair_len5.webp@@",
    ],
    EYEPIC = "@@asset:eyes.webp@@",
    LASHPIC = "@@asset:lash.webp@@",
    PB = null,
    EXN = ["blink", "smile", "brow", "effort", "open"],
    // iris = 눈동자 그림 번호, curl = 곱슬거림(0이면 곧은 머리), band = 머리띠
    // 0 제이, 1 말릭, 2 마커스, 3 디온, 4 레오, 5 케이. hair2 = 긴 윗머리 색, braid = 땋은 머리
    bp = [
      { hair: "#14100e", curl: 1, band: 0, iris: 1 },
      { hair: "#120d0a", hair2: "#a8845a", curl: 1, band: 1, iris: 1 },
      { hair: "#0c0908", curl: 1, band: 0, iris: 0 },
      { hair: "#110d0b", curl: 0.2, braid: 1, band: 0, iris: 1 },
      { hair: "#1d130d", curl: 0.42, band: 0, iris: 1 },
      { hair: "#0c0908", curl: 1, band: 0, iris: 0 },
    ],
    picMap = new Map();
  // 그림은 처음 쓰일 때 한 번만 푼다
  function pic(b64, o = {}) {
    if (picMap.has(b64)) return picMap.get(b64);
    let im = new Image(),
      t = new Bs(im);
    t.needsUpdate = !1;
    t.version = 0;
    ((t.colorSpace = o.data ? "" : Qe), (t.flipY = !!o.flip), (t.anisotropy = 8));
    im.onload = () => {
      t.needsUpdate = !0;
    };
    im.src = "data:image/webp;base64," + b64;
    t.ready = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    picMap.set(b64, t);
    return t;
  }
  function loadPeople() {
    let b = PBIN.slice().buffer,
      n = new DataView(b).getUint32(0, !0),
      m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
      T = { int16: Int16Array, uint16: Uint16Array, uint8: Uint8Array, int8: Int8Array };
    PB = { ...m, a: {}, geo: new Map() };
    for (let [k, t, o, l] of m.arrays) PB.a[k] = new T[t](b, 4 + n + o, l);
    let { pi, ji, jw, uv, kind, hx } = PB.a,
      R = m.nr;
    PB.gi = [];
    let si = new Uint16Array(R * 4),
      sw = new Uint8Array(R * 4);
    for (let v = 0; v < R; v++)
      for (let k = 0; k < 4; k++) ((si[v * 4 + k] = ji[pi[v] * 4 + k]), (sw[v * 4 + k] = jw[pi[v] * 4 + k]));
    PB.sh = { uv: new se(uv, 2, !0), skinIndex: new se(si, 4), skinWeight: new se(sw, 4, !0) };
    // 표정: 머리 정점에만 있는 값을 전체로 편다
    PB.ex = EXN.map((k) => {
      let e = PB.a["e_" + k],
        u = new Int8Array(m.n * 3);
      for (let v = 0; v < hx.length; v++) u.set(e.subarray(v * 3, v * 3 + 3), hx[v] * 3);
      return u;
    });
    EXN.forEach((k, j) => {
      let x = new Int8Array(R * 4);
      for (let v = 0; v < R; v++) for (let c = 0; c < 3; c++) x[v * 4 + c] = PB.ex[j][pi[v] * 3 + c];
      PB.sh["e" + j] = new se(x, 4, !0);
    });
    PB.isc = EXN.map((k) => m.es[k] * 127);
  }
  var EXV = `attribute vec4 e0,e1,e2,e3,e4; uniform float uE[5]; uniform vec4 uEy;
// 눈꺼풀은 눈알 겉을 타고 움직인다(눈알 속으로 파고들지 않게)
vec3 lidS(vec3 p){ vec3 c=vec3(p.x<0.?-uEy.x:uEy.x,uEy.y,uEy.z), d=p-c; float l=length(d); return d.z>-.002&&l<uEy.w?c+d*(uEy.w/max(l,1e-5)):p; }
vec3 exprS(){ return e0.xyz*uE[0]+e1.xyz*uE[1]+e2.xyz*uE[2]+e3.xyz*uE[3]+e4.xyz*uE[4]; }
`;
  // 한 사람의 정점 위치와 법선(그림 이음매로 갈라지기 전)
  function person(i) {
    let g = PB.geo.get(i);
    if (g) return g;
    let { pos, hx, pi, ih } = PB.a,
      f = PB.a["f" + i],
      n = PB.n,
      P = new Float32Array(n * 3),
      N = new Float32Array(n * 3);
    for (let v = 0; v < n * 3; v++) P[v] = pos[v] * PB.ps;
    for (let v = 0; v < hx.length; v++) for (let k = 0; k < 3; k++) P[hx[v] * 3 + k] += f[v * 3 + k] * PB.fs;
    for (let t = 0; t < ih.length; t += 3) {
      let a = pi[ih[t]] * 3,
        b = pi[ih[t + 1]] * 3,
        c = pi[ih[t + 2]] * 3,
        ux = P[b] - P[a],
        uy = P[b + 1] - P[a + 1],
        uz = P[b + 2] - P[a + 2],
        vx = P[c] - P[a],
        vy = P[c + 1] - P[a + 1],
        vz = P[c + 2] - P[a + 2],
        x = uy * vz - uz * vy,
        y = uz * vx - ux * vz,
        z = ux * vy - uy * vx;
      for (let q of [a, b, c]) ((N[q] += x), (N[q + 1] += y), (N[q + 2] += z));
    }
    for (let v = 0; v < n * 3; v += 3) {
      let l = Math.hypot(N[v], N[v + 1], N[v + 2]) || 1;
      ((N[v] /= l), (N[v + 1] /= l), (N[v + 2] /= l));
    }
    let H = new Float32Array(n),
      B = new Float32Array(n);
    PB.a.lx.forEach((v, k) => ((H[v] = PB.a["h" + i][k] / 6), (B[v] = PB.a["b" + i][k] / 6)));
    g = { P, N, H, B };
    PB.geo.set(i, g);
    return g;
  }
  function bodyGeo(i, low) {
    let g = person(i);
    if (!g.hi) {
      let { pi, kind, ao, cx } = PB.a,
        c = PB.a["c" + i],
        R = PB.nr,
        p = new Float32Array(R * 3),
        n = new Float32Array(R * 3),
        col = new Uint8Array(R * 4).fill(255),
        k = new Uint8Array(R * 4);
      for (let v = 0; v < R; v++) {
        let u = pi[v];
        for (let q = 0; q < 3; q++) ((p[v * 3 + q] = g.P[u * 3 + q]), (n[v * 3 + q] = g.N[u * 3 + q]));
        col[v * 4 + 3] = ao[u];
        k[v * 4] = kind[v] === 1 ? 255 : 0;
        k[v * 4 + 1] = Math.min(255, (g.H[u] + g.B[u]) * 60);
        k[v * 4 + 2] = kind[v] === 2 ? 255 : 0;
      }
      for (let v = 0; v < cx.length; v++) col.set(c.subarray(v * 3, v * 3 + 3), cx[v] * 4);
      let at = { position: new se(p, 3), normal: new se(n, 3), aC: new se(col, 4, !0), aK: new se(k, 4, !0), ...PB.sh },
        mk = (ix) => {
          let o = new pe();
          for (let a in at) o.setAttribute(a, at[a]);
          return (o.setIndex(new se(ix, 1)), o);
        };
      ((g.hi = mk(PB.a.ih)), (g.lo = mk(PB.a.il)));
    }
    return low ? g.lo : g.hi;
  }
  // 눈 구멍의 한가운데와 눈알 반지름(사람마다 잰 값)
  // 눈 테두리 16점(0.1mm 단위, x와 y를 번갈아)
  var EYP = [[384,16383,368,16371,349,16363,323,16358,280,16350,235,16358,192,16366,154,16367,143,16372,160,16388,196,16409,243,16425,289,16435,333,16419,360,16405,372,16393],[384,16366,368,16355,350,16346,324,16341,281,16334,237,16343,194,16351,157,16354,146,16359,162,16375,197,16399,244,16416,292,16423,335,16407,362,16392,373,16378],[404,16352,387,16341,368,16333,342,16330,296,16323,250,16332,206,16342,167,16346,155,16352,172,16368,208,16388,257,16401,304,16408,348,16392,377,16377,391,16363],[388,16415,371,16401,352,16391,325,16384,280,16376,232,16383,186,16390,148,16390,138,16395,156,16412,194,16438,243,16455,290,16466,337,16449,365,16437,376,16425],[366,16374,349,16363,330,16355,304,16351,262,16344,217,16353,174,16362,138,16364,128,16369,146,16384,182,16401,228,16415,276,16425,318,16408,343,16394,355,16383],[388,16356,373,16344,355,16337,329,16333,285,16325,241,16333,200,16342,164,16344,153,16350,167,16366,199,16385,244,16399,291,16408,333,16393,362,16379,375,16366]],
    EYR = 0.0125,
    EYC = [94.0, 93.8, 92.7, 93.7, 94.8, 93.3].map((z, i) => {
      let e = EYP[i], n = e.length / 2, x = 0, y = 0;
      for (let k = 0; k < n; k++) ((x += e[k * 2] / n), (y += e[k * 2 + 1] / n));
      return [x / 1e4, y / 1e4 + 0.0004, z / 1e3];
    });
  var o1 = (i) => pic(SKINS[bp.indexOf(i)]),
    faceUni = () => ({ uE: { value: new Float32Array(5) }, uEy: { value: new Se(0.027, 1.641, 0.093, 0.0143) }  , uEp: { value: Array.from({ length: 16 }, () => new Tt()) } }),
    e1 = (i, t, e) => {
      let n = i.meshes.skin,
        s = new Ns(t, e);
      return (s.bind(n.skeleton, n.bindMatrix), (s.frustumCulled = !1), (s.receiveShadow = !0), n.parent.add(s), s);
    },
    n1 = null;
  // 불러온 모델에는 살이 없다. 뼈대에 맞는 살을 만들어 끼운다
  // 반바지: 두 통이 저마다 제 다리만 따라가고, 통도 조금 좁힌다(치마처럼 붙어 퍼지지 않게)
  function fixShorts(root) {
    let g = null, sk = null;
    root.traverse((r) => { r.isSkinnedMesh && r.material.name === "shorts" && ((g = r.geometry), (sk = r.skeleton)); });
    if (!g || g.userData.two) return;
    g.userData.two = !0;
    let P = g.attributes.position, I = g.attributes.skinIndex, W = g.attributes.skinWeight, E = g.attributes._rest,
      iL = sk.bones.findIndex((b) => b.name === "upLegL"), iR = sk.bones.findIndex((b) => b.name === "upLegR"),
      sw = new Float32Array(P.count * 4), pp2 = new Float32Array(P.count * 3);
    for (let v = 0; v < P.count; v++) {
      let x = P.getX(v), y = P.getY(v), z = P.getZ(v), wl = 0, wr = 0;
      for (let k = 0; k < 4; k++) { let b = I.getComponent(v, k), w = W.getComponent(v, k); sw[v * 4 + k] = w; b === iL ? (wl += w) : b === iR && (wr += w); }
      let s = wl >= wr ? 1 : -1, t = V(0.80, 0.70, y), own = s > 0 ? iL : iR, oth = s > 0 ? iR : iL, mv = 0, slot = -1;
      for (let k = 0; k < 4; k++) { let b = I.getComponent(v, k); b === own && slot < 0 && (slot = k); if (b === oth) { mv += sw[v * 4 + k] * t; sw[v * 4 + k] *= 1 - t; } }
      slot >= 0 ? (sw[v * 4 + slot] += mv) : (sw[v * 4] += mv);
      let q = V(0.88, 0.62, y), cx = s * 0.106, cz = 0.014;
      x = cx + (x - cx) * (1 - 0.13 * q);
      z = cz + (z - cz) * (1 - 0.13 * q);
      x * s < 0.010 * t && (x = s * 0.010 * t);
      (pp2[v * 3] = x), (pp2[v * 3 + 1] = y), (pp2[v * 3 + 2] = z);
    }
    g.setAttribute("skinWeight", new se(sw, 4));
    g.setAttribute("position", new se(pp2, 3));
    g.boundingBox = g.boundingSphere = null;
  }
  function addSkin(root) {
    let o = null;
    root.traverse((r) => {
      r.isSkinnedMesh && !o && (o = r);
    });
    fixShorts(root);
    let m = new Ae();
    m.name = "skin";
    let s = new Ns(bodyGeo(0), m);
    ((s.name = "skin"), s.bind(o.skeleton, o.bindMatrix), o.parent.add(s));
  }
  // 머리뼈에 그대로 붙는 조각(눈, 눈썹, 속눈썹). 좌표는 서 있는 자세 기준
  function onHead(i, geo, mat) {
    let h = i.b.head,
      r = i.rest.head,
      m = new yt(geo, mat);
    m.quaternion.copy(r.q).invert();
    m.position.copy(r.p).negate().applyQuaternion(m.quaternion);
    m.frustumCulled = !1;
    h.add(m);
    return m;
  }
  function pieceGeo(k, i) {
    let key = k + i,
      g = PB.geo.get(key);
    if (g) return g;
    let p = Float32Array.from(PB.a[k + i], (v) => v * PB.ps),
      n = p.length / 3;
    g = new pe();
    g.setAttribute("position", new se(p, 3));
    let own = k === "brow" ? key : k; // 눈썹은 사람마다 그림 좌표가 다르다
    g.setAttribute("uv", new se(PB.a[own + "U"], 2, !0));
    g.setIndex(new se(PB.a[own + "I"], 1));
    EXN.forEach((e, j) => {
      let s = PB.a[own + "_" + e],
        x = new Int8Array(n * 4);
      for (let v = 0; v < n; v++) for (let c = 0; c < 3; c++) x[v * 4 + c] = s[v * 3 + c];
      g.setAttribute("e" + j, new se(x, 4, !0));
    });
    g.computeVertexNormals();
    PB.geo.set(key, g);
    return g;
  }
  function eyeGeo() {
    if (PB.eyeG) return PB.eyeG;
    let g = new yn(1, 28, 20),
      p = g.attributes.position;
    // 앞이 +z가 되도록 돌리고 각막을 살짝 볼록하게
    g.rotateX(Math.PI / 2);
    for (let v = 0; v < p.count; v++) {
      let r = Math.hypot(p.getX(v), p.getY(v)),
        f = p.getZ(v) > 0 ? V(0.5, 0.0, r) * 0.075 : 0;
      p.setZ(v, p.getZ(v) + f);
    }
    g.computeVertexNormals();
    return (PB.eyeG = g);
  }
  function eyeMat(t, fu, look) {
    let a = new Je({ color: "#fff", roughness: 0.55, envMapIntensity: 0.32, specularIntensity: 0.3, clearcoat: 1, clearcoatRoughness: 0.06 });
    a.onBeforeCompile = (_) => {
      Object.assign(_.uniforms, fu, { tI: { value: pic(EYEPIC) }, uI: { value: t.iris }, uGz: look, uEc: { value: PB.isc[0] }, uLid: { value: new bt(FTONE[bp.indexOf(t)]).multiplyScalar(0.42) } });
      _.vertexShader = _.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vE,vF,vVw,vFw; uniform vec2 uGz; mat3 gz(){float a=uGz.x,b=uGz.y; return mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a))*mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));}")
        .replace("#include <beginnormal_vertex>", "vec3 objectNormal=gz()*normal;")
        .replace("#include <begin_vertex>", "vE=position; vFw=normalMatrix*vec3(0.,.42,1.); vec3 transformed=gz()*position; vF=transformed;")
        .replace("#include <project_vertex>", "#include <project_vertex>\n vVw=transpose(gz())*(transpose(mat3(modelViewMatrix))*(-mvPosition.xyz));");
      _.fragmentShader = _.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vE,vF,vVw,vFw; uniform sampler2D tI; uniform float uI,uE[5]; uniform vec3 uLid; uniform float uEc; float eGl=0.,eAo=1.,lidK=0.;")
        .replace(
          "#include <map_fragment>",
          `{ vec3 e=normalize(vE), vw=normalize(vVw); float r=length(e.xy)*.86;
 // 홍채는 각막 안쪽에 있어서 비스듬히 보면 밀려 보인다
 vec2 q=e.xy-vw.xy/max(.35,vw.z)*.085*smoothstep(.46,.18,r); float ri=length(q)*.86;
 vec2 u=vec2(q.x,-q.y)*.5*.86+.5; vec4 c=e.z>0.?texture2D(tI,vec2((uI+clamp(u.x,.004,.996))*.25,u.y)):vec4(.62,.45,.40,1.);
 c.rgb*=mix(vec3(.86,.825,.79),vec3(.72,.56,.50),smoothstep(.42,.78,r));
 float ir=smoothstep(.43,.39,ri); c.rgb=mix(c.rgb,mix(vec3(dot(c.rgb,vec3(.4,.5,.1))),c.rgb,uI>2.5?.62:.85)*(uI>2.5?.30:uI>1.5?1.1:2.4),ir); c.rgb=mix(c.rgb*.74,c.rgb*(1.15+.9*smoothstep(.05,.36,ri)*max(0.,.55-e.y)),ir); c.rgb*=1.-.55*smoothstep(.05,.0,abs(ri-.405));
 // 눈꺼풀이 드리우는 그늘: 위쪽이 짙고 눈구석이 어둡다
 float up=vF.y+.10*uE[0]; eAo=mix(1.,.28,smoothstep(.05,.42,up))*mix(1.,.80,smoothstep(-.20,-.50,vF.y))*mix(1.,.50,smoothstep(.50,.90,abs(vF.x)));
 diffuseColor.rgb=c.rgb*mix(.42,1.05,eAo);
 // 눈꺼풀: 눈알 위에 살색으로 덮어 그린다. uE[0]=0이면 다 뜬 눈, 1이면 감은 눈
 { float w=1.-min(1.,vF.x*vF.x/1.0), k=clamp(uE[0]/uEc,0.,1.), ln=mix(.40,-.34,k)*w; float lid=smoothstep(-.012,.012,vF.y-ln); float edge=smoothstep(.10,.0,abs(vF.y-ln)); lidK=lid; diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.55*smoothstep(-.20,.0,vF.y-ln)),uLid*(1.-.80*edge),lid); eAo=mix(eAo,1.,lid); }
 eGl=(1.-lidK)*smoothstep(.085,.045,length(vF.xy-vec2(-.15,.17)))*.55; }`,
        )
        .replace("#include <normal_fragment_maps>", "roughnessFactor=mix(roughnessFactor,.6,lidK); vec3 fw5=normalize(vFw); normal=normalize(mix(normal,fw5,.72));")
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=vec3(eGl);")
        .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse*=eAo; reflectedLight.indirectSpecular*=eAo*.8; reflectedLight.directSpecular*=eAo*(1.-.7*lidK);");
    };
    a.customProgramCacheKey = () => "eye6";
    return a;
  }
  // 알파 그림으로 자르는 털 조각
  function cardMat(tex, col, fu, o = {}) {
    let m = new Ae({ color: col, roughness: o.rough || 0.65, side: Ge, envMapIntensity: o.env ?? 0.3, transparent: !!o.blend, depthWrite: !o.blend, alphaToCoverage: !o.blend && !!o.msaa });
    m.onBeforeCompile = (_) => {
      Object.assign(_.uniforms, fu, { tA: { value: tex }, uT4: { value: o.tile || new Se(1, 1, 0, 0) }, uAo: { value: o.dark ?? 1 } });
      _.vertexShader = _.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vU; uniform vec4 uT4;\n" + (o.ex ? EXV : ""))
        .replace("#include <begin_vertex>", "vec3 transformed=position" + (o.ex ? "+exprS(); transformed=lidS(transformed+vec3(0.,0.,.0004))" : "") + "; vU=uv*uT4.xy+uT4.zw;");
      _.fragmentShader = _.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vU; uniform sampler2D tA; uniform float uAo;")
        .replace(
          "#include <map_fragment>",
          o.card
            ? "vec3 h=texture2D(tA,vU).rgb; float a=clamp((h.g-.42)/max(fwidth(h.g),.0001)+.5,0.,1.); if(a<.35) discard; diffuseColor.a=a; diffuseColor.rgb*=.35+3.2*h.r;"
            : "float a=texture2D(tA,vU).r*" + (o.gain || "1.") + "; if(a<.03) discard; diffuseColor.a=min(1.,a); diffuseColor.rgb*=uAo;",
        );
    };
    m.customProgramCacheKey = () => "card" + (o.card || 0) + (o.ex || 0) + (o.gain || "");
    return m;
  }
  // 머리에서 조건에 맞는 면만 골라 껍질용 도형을 만든다
  function headPart(i, key, want, extra, fine) {
    let k = key + i,
      c = PB.geo.get(k);
    if (c) return c;
    let g = person(i),
      { pi } = PB.a,
      il = fine ? PB.a.ih : PB.a.il,
      map = new Map(),
      ix = [],
      id = (u) => (map.has(u) || map.set(u, map.size), map.get(u)),
      ok = new Int8Array(PB.nr).fill(-1),
      ck = (v) => (ok[v] < 0 && (ok[v] = want(g, pi[v]) ? 1 : 0), ok[v]);
    for (let t = 0; t < il.length; t += 3) {
      let a = il[t],
        b = il[t + 1],
        d = il[t + 2];
      if (g.P[pi[a] * 3 + 1] < 1.5 || PB.a.kind[a] !== 1) continue;
      ck(a) + ck(b) + ck(d) >= (extra ? 1 : 3) && ix.push(id(a), id(b), id(d));
    }
    let n = map.size,
      G = new pe(),
      p = new Float32Array(n * 3),
      m = new Float32Array(n * 3),
      si = new Uint16Array(n * 4),
      sw = new Float32Array(n * 4),
      uv = new Uint16Array(n * 2),
      ex = EXN.map(() => new Int8Array(n * 4));
    for (let [r, v] of map) {
      let u = pi[r];
      uv[v * 2] = PB.a.uv[r * 2];
      uv[v * 2 + 1] = PB.a.uv[r * 2 + 1];
      for (let q = 0; q < 3; q++) {
        ((p[v * 3 + q] = g.P[u * 3 + q]), (m[v * 3 + q] = g.N[u * 3 + q]));
        ex.forEach((e, j) => (e[v * 4 + q] = PB.ex[j][u * 3 + q]));
      }
      for (let q = 0; q < 4; q++) ((si[v * 4 + q] = PB.a.ji[u * 4 + q]), (sw[v * 4 + q] = PB.a.jw[u * 4 + q] / 255));
    }
    G.setAttribute("position", new se(p, 3));
    G.setAttribute("normal", new se(m, 3));
    G.setAttribute("uv", new se(uv, 2, !0));
    G.setAttribute("skinIndex", new se(si, 4));
    G.setAttribute("skinWeight", new se(sw, 4));
    ex.forEach((e, j) => G.setAttribute("e" + j, new se(e, 4, !0)));
    G.setIndex(ix);
    extra && extra(G, g, map);
    PB.geo.set(k, G);
    return G;
  }
  var BAND = (y, z) => y - 1.7055 - 0.17 * (z - 0.1);
  function a1(i, t, e, n, fu) {
    let id = bp.indexOf(t),
      sk = i.meshes.skin;
    n1 ||= Qg();
    ((sk.geometry = bodyGeo(id)), (sk.userData.full = sk.geometry), (sk.userData.lite = bodyGeo(id, !0)));
    // 눈
    let look = { value: new Tt() },
      [ex, ey, ez] = EYC[id],
      er = EYR,
      em = eyeMat(t, fu, look);
    for (let s of [1, -1]) {
      let m = onHead(i, eyeGeo(), em),
        q = m.quaternion;
      m.position.add(new D(s * ex, ey, ez).applyQuaternion(q));
      m.scale.setScalar(er);
      fu.uEp.value.forEach((v, k) => v.set(EYP[id][k * 2] / 1e4, EYP[id][k * 2 + 1] / 1e4));
      fu.uEy.value.set(ex, ey, ez, er * 1.075 + 0.0002);
      m.receiveShadow = !0;
    }
    // 머리카락과 수염: 두피 위에 얇은 껍질을 여러 겹 쌓아 한 올씩 보이게 한다
    let band = t.band,
      hg = headPart(
        id,
        "hair",
        (g, u) => g.H[u] > 1.7 || g.B[u] > 2.2,
        (G, g, map) => {
          let d = new Float32Array(map.size * 4),
            cu = new Float32Array(map.size),
            m = new D(),
            p = new D();
          for (let [r, v] of map) {
            let u = PB.a.pi[r],
              x = g.P[u * 3],
              y = g.P[u * 3 + 1],
              z = g.P[u * 3 + 2],
              beard = g.B[u] > g.H[u],
              L = beard ? g.B[u] : g.H[u],
              top = V(1.676, 1.728, y);
            band && !beard && Math.abs(BAND(y, z)) < 0.024 && (L = Math.min(L, 0.9));
            p.set(g.N[u * 3], g.N[u * 3 + 1], g.N[u * 3 + 2]);
            beard ? m.set(x * 2, -1, 0.35) : m.set(x * 5, 0.05, 0.75).multiplyScalar(top).add({ x: 0, y: -(1 - top), z: -0.2 * (1 - top) });
            m.addScaledVector(p, -m.dot(p));
            m.lengthSq() > 1e-6 && m.normalize().multiplyScalar(beard ? 0.35 : (1 - t.curl) * 0.95 + 0.06);
            d.set([m.x, m.y, m.z, L / 1e3], v * 4);
            cu[v] = beard ? 0.8 : t.curl;
          }
          G.setAttribute("aHair", new se(d, 4));
          G.setAttribute("aCu", new se(cu, 1));
        },
      ),
      g = new eo(),
      f = e.low ? 9 : 18;
    for (let a in hg.attributes) g.setAttribute(a, hg.attributes[a]);
    g.setIndex(hg.index);
    g.instanceCount = f;
    g.setAttribute("aH", new oi(Float32Array.from({ length: f }, (_, w) => ((w < f / 2 ? w * 2 + 1 : (w - Math.ceil(f / 2)) * 2) + 0.6) / f), 1));
    let y = new Ae({ color: new bt(t.hair).multiplyScalar(1.7), roughness: 0.78, envMapIntensity: 0.12, alphaToCoverage: !!e.msaa });
    y.onBeforeCompile = (_) => {
      Object.assign(_.uniforms, fu, { tStr: { value: n1 }, tLen: { value: pic(HLEN[id], { data: 1 }) }, uH2: { value: new bt(t.hair2 || t.hair).multiplyScalar(t.hair2 ? 1.5 : 1.7) }, uBr: { value: t.braid || 0 } });
      _.vertexShader = _.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec4 aHair; attribute float aH,aCu; varying vec2 vS,vUh; varying float vH,vL,vCu,vRow; varying vec3 vHp; uniform float uBr;\n" + EXV)
        .replace(
          "#include <begin_vertex>",
          `float L=aHair.w; vUh=uv*vec2(1152./732.,1.); vH=aH; vL=L*1000.; vCu=aCu; vec3 c=normalize(position-vec3(0.,1.650,.0)); vS=c.y>-.35?c.xz/(1.02+c.y)*2.27:vec2(c.x,c.y)*2.4; float b=length(aHair.xyz); vHp=position; if(uBr>.5){ float an=atan(position.x,position.y-1.625)*3.5; float rw=cos((an-floor(an)-.5)*2.9); L*=.25+.75*rw*(.80+.20*abs(sin(position.z*230.+floor(an)*1.7))); }
 vec3 transformed=position+exprS()+(normal*aH/sqrt(1.+b*b*aH*aH)+aHair.xyz*aH*aH*.9)*L+normal*.0003; transformed+=normal*L*.16*aCu*sin(c.x*70.+c.z*55.+c.y*40.)*aH;`,
        );
      _.fragmentShader = _.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform sampler2D tStr,tLen; uniform vec3 uH2; uniform float uBr; varying vec2 vS,vUh; varying float vH,vL,vCu; varying vec3 vHp; vec3 hs;")
        .replace(
          "#include <map_fragment>",
          `{ vec2 sw=vCu*vH*vec2(sin(vS.y*60.),cos(vS.x*60.))*mix(.024,.055,smoothstep(12.,30.,vL)*step(.9,vCu)); hs=texture2D(tStr,vS+sw).rgb; float far=clamp(length(fwidth(vS))*64.*.55-.25,0.,1.);
 float len=mix(hs.r,.80,far*.8), cl=textureLod(tStr,vS*.13,2.).r, lm=max(texture2D(tLen,vUh).r,texture2D(tLen,vUh).g), pl=lm*lm*30., dn=smoothstep(.10,.40,lm+(hs.b-.5)*mix(.42,.16,far)+(hs.r-.5)*.12), th=smoothstep(.2,1.4,pl); len*=mix(1.,mix(.42,1.20,smoothstep(.42,.86,cl)),smoothstep(5.,12.,vL)*(1.-.7*smoothstep(18.,30.,vL)));
 float a=min((len*th-vH)*7.,mix((1.-vH*.62)*.86-hs.g,.35,far)*4.); a=min(a,(dn-.35-vH*.25-hs.b*.3)*5.); if(uBr>.5){ float an=atan(vHp.x,vHp.y-1.625)*3.5; float rw=abs(fract(an)-.5); a=max(min(a,2.),(.75-vH)*6.); a=min(a,(.43-rw)*14.); float bz=abs(fract(vHp.z*36.+floor(an)*.3+rw*1.1)-.5); a=min(a,(bz-.03+(1.-vH)*.4)*9.); a=min(a,(lm-.2)*14.); } a=clamp(a+.5,0.,1.); if(a<.5) discard; diffuseColor.a=a;
 float cu=textureLod(tStr,vS*.42+sw*2.,3.).r; diffuseColor.rgb=mix(diffuseColor.rgb,uH2*(.55+.75*vH),smoothstep(7.,15.,vL)*smoothstep(.10,.55,vH)); diffuseColor.rgb*=mix(.18,1.05,vH*vH*.6+vH*.4)*(.45+1.1*hs.b)*mix(1.,mix(.45,1.5,smoothstep(.40,.90,cu)),smoothstep(3.,9.,vL)); }`,
        )
        .replace("#include <normal_fragment_maps>", "normal=normalize(normal+(vec3(hs.b,hs.r,hs.g)-vec3(.5,.55,.35))*vec3(1.1,.9,.5));")
        .replace(
          "#include <lights_physical_fragment>",
          "#include <lights_physical_fragment>\n material.specularColor*=.55*(.2+.8*vH); material.specularF90*=.2; material.roughness=max(material.roughness,.55);",
        );
    };
    y.customProgramCacheKey = () => "hair7";
    let v = e1(i, g, y);
    ((v.renderOrder = 1), (i.hairMesh = v));
    if (band) {
      let R = headPart(id, "band", (q, u) => Math.abs(BAND(q.P[u * 3 + 1], q.P[u * 3 + 2])) < 0.021 && Math.abs(q.P[u * 3]) < 0.095, null, !0),
        w = new Ae({ color: new bt("#f1f0ee").multiplyScalar(0.8), roughness: 0.88, envMapIntensity: 0.45 });
      w.onBeforeCompile = (I) => {
        Object.assign(I.uniforms, fu);
        I.vertexShader = I.vertexShader
          .replace("#include <common>", "#include <common>\nvarying float vB; varying vec3 vP;\n" + EXV)
          .replace(
            "#include <begin_vertex>",
            "vP=position; vB=(position.y-1.7055-.17*(position.z-.1))/.0140; vec3 transformed=position+exprS()+normal*(.0030+.0022*sqrt(max(0.,1.-vB*vB)));",
          );
        I.fragmentShader = I.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying float vB; varying vec3 vP;")
          .replace(
            "#include <map_fragment>",
            "if(abs(vB)>1.) discard; float rb=1.-smoothstep(.5,1.8,length(fwidth(vP))*2600.); diffuseColor.rgb*=(.88+.12*sin(vP.y*5200.)*rb)*mix(1.,.55,smoothstep(.74,1.,abs(vB)));",
          );
      };
      w.customProgramCacheKey = () => "band5";
      let bmesh = e1(i, R, w);
      ((bmesh.castShadow = !0), (bmesh.renderOrder = 2));
    }
    // ---- 표정과 눈길
    let ph = Math.random() * 5,
      E = fu.uE.value,
      cur = [0, 0, 0, 0, 0],
      sac = [0, 0, 0],
      S_ = PB.isc,
      gzt = new Tt();
    i.express = (_, w) => {
      let R = 1 - Math.exp(-w * 7);
      // 웃음, 미간, 힘주기, 벌린 입(숨)
      for (let k = 0; k < 4; k++) ((cur[k + 1] = j(cur[k + 1], _[k] || 0, R)), (E[k + 1] = cur[k + 1] * S_[k + 1]));
    };
    i.blink = (_) => {
      let w = (_ + ph) % 3.7,
        R = (_ * 1.13 + ph) % 9.1,
        b = Math.max(tt(1.15 - Math.abs(w - 0.09) / 0.08), tt(1.15 - Math.abs(R - 0.08) / 0.08));
      ((cur[0] = Math.max(b, 0.27 + tt(look.value.y, 0, 0.3) * 0.7)), (E[0] = cur[0] * S_[0]));
      if (window.__E) for (let k = 0; k < 5; k++) E[k] = (window.__E[k] || 0) * S_[k]; //TMP
      // 눈은 가만히 있지 않고 톡톡 옮겨 다닌다
      _ > sac[2] && ((sac[0] = (Math.random() - 0.5) * 0.09), (sac[1] = (Math.random() - 0.5) * 0.05), (sac[2] = _ + 0.4 + Math.random() * 1.6));
      look.value.set(j(look.value.x, tt(gzt.x + sac[0], -0.17, 0.17), 0.35), j(look.value.y, tt(gzt.y + sac[1], -0.16, 0.2), 0.35));
    };
    // 세계 좌표의 한 점을 바라본다
    let hq = new ln(),
      hp = new D(),
      d3 = new D();
    i.gaze = (p) => {
      i.b.head.getWorldQuaternion(hq);
      i.b.head.getWorldPosition(hp);
      d3.copy(p).sub(hp).applyQuaternion(hq.invert()).applyQuaternion(i.rest.head.q);
      d3.y -= 0.045;
      d3.z -= 0.09;
      if (d3.z < 0.05 * Math.abs(d3.x)) {
        gzt.set(0, 0);
        return;
      }
      gzt.set(Math.atan2(d3.x, d3.z), -Math.atan2(d3.y, Math.hypot(d3.x, d3.z)));
    };
  }
