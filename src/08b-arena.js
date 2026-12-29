  // ---------------------------------------------------------------- 공식 농구장
  // i=렌더러, t=화질, e=장면. 마루, 골대, 관중석, 전광판, 조명을 만든다.
  var MAPLE = `
 vec2 P=vW.xz; paintK=0.; pud=0.; float inC=step(abs(P.x),9.)*step(-3.,P.y)*step(P.y,29.); vec2 fw_=fwidth(P);
 // 4x7피트 조립 패널마다 색이 조금씩 다르고, 그 안에 폭 57mm 널이 깔린다
 vec2 pn_=vec2(P.x/1.219,P.y/2.134); vec2 pi_=floor(pn_); float pt=h2(pi_+3.); float row=floor(P.x/.05715); float len_=.55+h2(vec2(row,pi_.y)+9.)*.9; float along=P.y/len_+h2(vec2(row,7.))*9.; float pc=h2(vec2(row,floor(along)));
 float nearK=1.-smoothstep(.012,.05,fw_.x), midK=1.-smoothstep(.03,.12,fw_.x);
 float gx=abs(fract(P.x/.05715)-.5)*2., gz=abs(fract(along)-.5)*2.; float gap=max(smoothstep(.955,.99,gx),smoothstep(.994,.9985,gz))*nearK;
 float grain=mix(.5,n2(vec2(P.x*190.+pc*40.,P.y*7.+pc*90.))*.6+n2(vec2(P.x*520.,P.y*19.))*.4,nearK); float fig=n2(vec2(P.x*26.+pc*30.,P.y*2.2+pc*50.));
 vec3 wood=mix(vec3(.560,.335,.150),vec3(.700,.455,.225),mix(.5,pc,midK)); wood*=.93+.11*pt; wood*=.90+.12*grain+.10*(fig-.5)*midK; wood=mix(wood,wood*vec3(.62,.50,.38),gap*.55);
 vec2 pe=abs(fract(pn_)-.5)*2.; wood*=1.-.16*max(smoothstep(1.-fw_.x*3.-.004,1.,pe.x),smoothstep(1.-fw_.y*2.-.003,1.,pe.y))*midK;
 vec4 pk=texture2D(tP,vec2((P.x+9.)/18.,1.-(P.y+3.)/32.)); paintK=pk.a; vec3 col=wood*(1.-pk.a)+pk.rgb*(.90+.16*grain); col*=.95+.08*n2(P*1.1);
 gr=grain; wet=mix(.50,.95,inC)*(1.-.35*gap); pud=inC*.42+.02; diffuseColor.rgb=mix(vec3(.018,.020,.028),col*.50,inC);`;
  function arenaPaint(low, r) {
    let g = low ? 80 : 120,
      [m, x] = ni(18 * g, 32 * g),
      f = (_) => (_ + 9) * g,
      y = (_) => (_ + 3) * g,
      navy = "#13244e",
      red = "#a3182b";
    x.fillStyle = navy;
    x.fillRect(f(-9), y(-3), 18 * g, 1.425 * g);
    x.fillRect(f(-9), y(26.425), 18 * g, 6 * g);
    x.fillRect(f(-9), 0, 1.5 * g, 32 * g);
    x.fillRect(f(7.5), 0, 1.5 * g, 32 * g);
    let half = () => {
      // 페인트존은 나뭇결이 비치는 착색, 3점 라인 안쪽은 아주 옅은 색
      x.fillStyle = red;
      x.globalAlpha = 0.9;
      x.fillRect(f(-2.45), y(-1.575), 4.9 * g, 5.8 * g);
      x.globalAlpha = 1;
      x.strokeStyle = "#f4f4f1";
      x.lineWidth = 0.05 * g;
      y1(x, g, f, y);
      x.strokeRect(f(-7.5), y(-1.575), 15 * g, 14 * g);
      x.setLineDash([0.38 * g, 0.36 * g]);
      x.beginPath();
      x.arc(f(0), y(4.225), 1.8 * g, Ye, 0);
      x.stroke();
      x.setLineDash([]);
    };
    half();
    x.save();
    x.translate(0, y(12.425) * 2);
    x.scale(1, -1);
    half();
    x.restore();
    // 가운데 로고
    let cx = f(0),
      cy = y(12.425);
    x.fillStyle = navy;
    x.beginPath();
    x.arc(cx, cy, 1.8 * g, 0, 7);
    x.fill();
    x.stroke();
    x.lineWidth = 0.035 * g;
    x.strokeStyle = "#e6b64a";
    x.beginPath();
    x.arc(cx, cy, 1.62 * g, 0, 7);
    x.stroke();
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = "#fff";
    x.font = `italic 900 ${0.98 * g}px ${ii}`;
    x.fillText("네온", cx, cy - 0.47 * g);
    x.fillText("코트", cx, cy + 0.52 * g);
    x.font = `900 ${0.7 * g}px ${ii}`;
    x.fillStyle = "#fff";
    x.fillText("네온 코트 챔피언십", f(0), y(-2.32));
    let t = Zn(m);
    t.premultiplyAlpha = !0;
    t.anisotropy = low ? 8 : 16;
    return t;
  }
  // 앉아 있는 관중 한 명. aP: 0 윗옷 1 피부 2 머리카락 3 바지 4 신발, aA: 팔이면 좌우(-1, 1)
  // far: 뒷줄용. 삼각형을 3분의 1로 줄인 몸
  function seatedFan(seg, far) {
    let out = [],
      add = (g, part, arm = 0) => {
        g = g.index ? g.toNonIndexed() : g;
        g.deleteAttribute("uv");
        let n = g.attributes.position.count;
        g.setAttribute("aP", new se(new Float32Array(n).fill(part), 1));
        g.setAttribute("aA", new se(new Float32Array(n).fill(arm), 1));
        out.push(g);
      },
      limb = (a, b, r0, r1, part, arm) => {
        let d = Fe(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
          L = d.length(),
          g = new li(r1, r0, L, far ? 4 : seg, 1, !0);
        g.applyQuaternion(new ln().setFromUnitVectors(Fe(0, 1, 0), d.normalize()));
        g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
        add(g, part, arm);
      };
    add(
      new hl(
        far
          ? [new Tt(0.17, 0.42), new Tt(0.165, 0.66), new Tt(0.195, 0.9), new Tt(0.05, 1.03)]
          : [
          [0.01, 0.4],
          [0.165, 0.42],
          [0.172, 0.52],
          [0.158, 0.66],
          [0.19, 0.84],
          [0.196, 0.92],
          [0.15, 0.985],
          [0.06, 1.02],
        ].map((o) => new Tt(...o)),
        far ? 6 : seg + 3,
      )
        .scale(1, 1, 0.64)
        .translate(0, 0, 0.0),
      0,
    );
    far || add(new li(0.05, 0.055, 0.12, seg, 1, !0).translate(0, 1.05, 0.01), 1);
    add(new yn(0.1, far ? 6 : seg + 3, far ? 4 : 7).scale(0.86, 1.18, 1).translate(0, 1.19, 0.025), 1);
    add(new yn(0.108, far ? 6 : seg + 3, far ? 3 : 5, 0, 7, 0, 1.75).rotateX(-0.42).scale(0.9, 1.16, 1.02).translate(0, 1.2, 0.012), 2);
    for (let o of [-1, 1]) {
      limb([o * 0.2, 0.93, 0], [o * 0.25, 0.68, 0.06], 0.058, 0.046, 0, o);
      limb([o * 0.25, 0.68, 0.06], [o * 0.16, 0.56, 0.3], 0.04, 0.032, 1, o);
      limb([o * 0.085, 0.47, -0.02], [o * 0.12, 0.48, 0.42], 0.088, 0.066, 3);
      limb([o * 0.12, 0.5, 0.42], [o * 0.12, 0.05, 0.46], 0.06, 0.045, 3);
      far || add(bn(0.085, 0.07, 0.24).translate(o * 0.12, 0.035, 0.52), 4);
    }
    return Er(out);
  }
  function gw(i, t, e) {
    let [n, s] = x1(e, { fog: new vr("#0d1019", 0.0075), envK: 0.95, people: 1, rain: 0, arena: 1, ex: 0, look: 1 }),
      r = gs(909),
      o = new yu(n),
      a = 28 - 1.575 * 2,
      low = t.low;
    // 천장: 위로 갈수록 어두워지는 하늘색 어둠
    n.add(
      new yt(
        new yn(120, 24, 16),
        new sn({
          side: Mn,
          depthWrite: !1,
          vertexShader: "varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader:
            "varying vec3 vD; void main(){float h=normalize(vD).y; gl_FragColor=vec4(mix(vec3(.020,.024,.036),vec3(.003,.004,.007),smoothstep(.0,.55,h)),1.);}",
        }),
      ),
    );
    s.floor = new ma(t, { key: "arena2", rain: 0, flat: 1, paint: () => arenaPaint(low, r), code: MAPLE });
    s.floor.mesh.position.z = 14;
    n.add(s.floor.mesh);
    // 골대: 무게추가 든 받침, 비스듬한 팔, 푸른 보호대
    let hoop = (m, x) => {
      let g = x < 0 ? Ye : 0,
        y = (v) => m + v * x;
      o.add("pad", bn(1.24, 0.5, 1.75), 0, 0.27, y(lt.poleZ - 1.25), g);
      o.add("pad", bn(0.4, 1.95, 0.42), 0, 1.0, y(lt.poleZ), g);
      o.add("pad", bn(0.3, 0.3, 1.95), 0, 2.45, y(lt.poleZ + 0.5), 0, -0.86 * x);
      o.add("steel", bn(0.12, 0.12, 2.5), 0, 1.5, y(lt.poleZ - 1.0), 0, -0.98 * x);
      for (let v of [-0.2, 0.2]) o.add("steel", bn(0.05, 0.05, 1.25), v, 3.62, y(-1.0), 0, 0.42 * x);
      o.add("steel", bn(0.62, 0.42, 0.06), 0, 3.38, y(-0.5), g);
      o.add("pad", bn(1.88, 0.07, 0.1), 0, 2.875, y(-0.4), g);
    };
    hoop(0, 1);
    hoop(a, -1);
    p1(n, s, { frame: Zi("#e8ecf2", { metalness: 0.3, roughness: 0.4 }), mark: 0.3, rim: 0.28, net: 0.1 });
    {
      let m = new Xe(),
        x = s.board.clone(),
        g = s.rim.clone(!0),
        f = [];
      m.add(x, g);
      for (let y = 0; y < 12; y++) {
        let v = (y / 12) * 2 * Ye,
          b = ((y + 1) / 12) * 2 * Ye,
          _ = (v + b) / 2;
        f.push(
          Fe(Math.cos(v) * 0.228, 3.04, Math.sin(v) * 0.228),
          Fe(Math.cos(_) * 0.15, 2.62, Math.sin(_) * 0.15),
          Fe(Math.cos(b) * 0.228, 3.04, Math.sin(b) * 0.228),
          Fe(Math.cos(_) * 0.15, 2.62, Math.sin(_) * 0.15),
        );
      }
      m.add(new Hs(new pe().setFromPoints(f), new br({ color: "#dfe4ee", transparent: !0, opacity: 0.45 })));
      m.position.z = a;
      m.rotation.y = Ye;
      n.add(m);
    }
    // 백보드 위 공격 시간 시계
    let [shC, shX] = ni(256, 160),
      shT = Zn(shC),
      shM = new ve({ map: shT, color: new bt(2.2, 2.2, 2.2) }),
      paintShot = (v) => {
        shX.fillStyle = "#07080b";
        shX.fillRect(0, 0, 256, 160);
        shX.textAlign = "center";
        shX.textBaseline = "middle";
        shX.font = "900 138px Arial,sans-serif";
        shX.fillStyle = "#ff2a18";
        shX.fillText(v, 128, 88);
        shT.needsUpdate = !0;
      };
    paintShot("12");
    for (let [m, x] of [
      [0, 1],
      [a, -1],
    ]) {
      o.add("steel", bn(0.74, 0.5, 0.16), 0, 4.32, m - 0.62 * x);
      o.add("steel", bn(0.06, 0.4, 0.06), 0, 4.02, m - 0.62 * x);
      let g = new yt(new fn(0.66, 0.42), shM);
      g.position.set(0, 4.32, m - 0.535 * x);
      g.rotation.y = x < 0 ? Ye : 0;
      n.add(g);
    }
    // 광고판
    let led = (() => {
      let [m, x] = ni(2048, 128);
      x.fillStyle = "#050812";
      x.fillRect(0, 0, 2048, 128);
      x.textBaseline = "middle";
      x.font = `900 70px ${ii}`;
      let g = ["네온 코트", "챔피언십", "디펜스!", "결승전", "네온 코트"],
        f = g.map((b) => x.measureText(b).width),
        y = (2048 - f.reduce((b, _) => b + _, 0)) / 5,
        v = y / 2;
      g.forEach((b, _) => {
        x.fillStyle = ["#ffffff", "#ffc94a", "#ff4a5e", "#ffffff", "#5cc8ff"][_];
        x.fillText(b, v, 68);
        v += f[_] + y;
      });
      x.fillStyle = "rgba(0,0,0,.30)";
      for (let b = 0; b < 2048; b += 4) x.fillRect(b, 0, 1, 128);
      for (let b = 0; b < 128; b += 4) x.fillRect(0, b, 2048, 1);
      return Zn(m, !0, !0);
    })();
    s.leds = [];
    let board = (m, x, g, f, y, v) => {
      let b = led.clone();
      b.repeat.set(m / (x * 16), 1);
      b.needsUpdate = !0;
      let _ = new yt(new fn(m, x), new ve({ map: b, color: new bt(0.95, 0.95, 0.95) }));
      _.position.set(g, f, y);
      _.rotation.y = v;
      n.add(_);
      s.leds.push(b);
    };
    board(17.2, 0.86, 0, 0.45, -3.9, 0);
    board(32, 0.86, -9.65, 0.45, 12.4, Ye / 2);
    board(32, 0.86, 9.65, 0.45, 12.4, -Ye / 2);
    board(17.2, 0.86, 0, 0.45, 29.3, Ye);
    for (let [m, x, g, f, y] of [
      [17.4, 0.93, 0.2, 0, -4.05],
      [0.2, 0.93, 32.6, -9.8, 12.4],
      [0.2, 0.93, 32.6, 9.8, 12.4],
      [17.4, 0.93, 0.2, 0, 29.45],
    ])
      o.add("dark", bn(m, x, g), f, 0.465, y);
    // 1층 관중석
    let seats = [],
      stand = (rows, x) => {
        for (let g = 0; g < rows; g++) {
          let f = 0.42 + g * 0.42,
            y = 1.5 + g * 0.88;
          if (x < 2) {
            let v = x ? 1 : -1,
              b = v * (9.8 + y);
            o.add("step", bn(0.88, f, 37), b, f / 2, 12.4);
            for (let _ = -5.6; _ < 30.6; _ += 0.6) Math.abs(((_ + 60) % 9.1) - 4.5) > 0.45 && seats.push([b, f, _, (-v * Ye) / 2, g]);
          } else {
            let v = x === 2 ? -1 : 1,
              b = x === 2 ? -4.1 - y : 29.5 + y;
            o.add("step", bn(20, f, 0.88), 0, f / 2, b);
            for (let _ = -9.3; _ < 9.4; _ += 0.6) Math.abs(((_ + 63) % 6.6) - 3.3) > 0.45 && seats.push([_, f, b, v < 0 ? 0 : Ye, g]);
          }
        }
      };
    stand(low ? 6 : 8, 0);
    stand(low ? 6 : 8, 1);
    stand(low ? 6 : 8, 2);
    stand(low ? 4 : 6, 3);
    let fans = seats.filter(() => r() < 0.93),
      R = new Re(),
      T = new bt();
    {
      let g = Er([bn(0.5, 0.06, 0.44).translate(0, 0.38, 0), bn(0.5, 0.5, 0.06).translate(0, 0.62, -0.2)].map((v) => (v.deleteAttribute("uv"), v.toNonIndexed()))),
        c = new ai(g, Zi("#16264f", { roughness: 0.7, envMapIntensity: 0.4 }), seats.length);
      seats.forEach(([x, y, z, b], k) => {
        R.position.set(x, y, z);
        R.rotation.y = b;
        R.scale.setScalar(1);
        R.updateMatrix();
        c.setMatrixAt(k, R.matrix);
      });
      c.frustumCulled = !1;
      c.layers.set(1);
      n.add(c);
    }
    {
      s.u = { uT: s.time, uEx: { value: 0 } };
      let cut = low ? 2 : 4;
      for (let far of [!1, !0]) {
      let fans2 = fans.filter((v) => v[4] >= cut === far),
        geo = seatedFan(low ? 5 : 6, far),
        N = fans2.length,
        mat = new Ae({ roughness: 0.88, envMapIntensity: 0.55 }),
        mesh = new ai(geo, mat, N),
        seed = new Float32Array(N * 4),
        shirts = ["#a3182b", "#a3182b", "#c2283a", "#14306e", "#1d3f8c", "#e9e9e6", "#d8d6cf", "#1a1b1f", "#24262c", "#3d4048", "#6b6f78", "#7d5a3a", "#355c4a", "#8b2f55"],
        u = s.u;
      fans2.forEach(([x, y, z, b, row], k) => {
        R.position.set(x + (r() - 0.5) * 0.06, y, z + (r() - 0.5) * 0.06);
        R.rotation.y = b + (r() - 0.5) * 0.5;
        R.scale.setScalar(0.95 + r() * 0.14);
        R.updateMatrix();
        mesh.setMatrixAt(k, R.matrix);
        seed.set([r(), r(), r(), Math.max(0.3, 1 - row * 0.085)], k * 4);
        mesh.setColorAt(k, T.set(shirts[(r() * shirts.length) | 0]).multiplyScalar(0.75 + r() * 0.5));
      });
      geo.setAttribute("aS", new oi(seed, 4));
      mat.onBeforeCompile = (A) => {
        Object.assign(A.uniforms, u);
        A.vertexShader = A.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
attribute float aP,aA; attribute vec4 aS; uniform float uT,uEx; varying float vP2; varying vec4 vS4; mat3 arm;`,
          )
          .replace(
            "#include <beginnormal_vertex>",
            `#include <beginnormal_vertex>
 { float on=smoothstep(aS.x*.9,aS.x*.9+.12,uEx), ph=uT*(7.+3.*aS.y)+aS.z*6.28; float a=aA==0.?0.:-on*(2.35+.35*sin(ph+aA)); float o=aA*on*(-.25+.12*sin(ph)); float c=cos(a),sn_=sin(a),c2=cos(o),s2=sin(o); arm=mat3(c2,s2,0.,-s2,c2,0.,0.,0.,1.)*mat3(1.,0.,0.,0.,c,sn_,0.,-sn_,c); objectNormal=arm*objectNormal; }`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
 vP2=aP; vS4=aS; { float on=smoothstep(aS.x*.9,aS.x*.9+.12,uEx), ph=uT*(7.+3.*aS.y)+aS.z*6.28; vec3 pv=vec3(aA*.2,.93,0.); if(aA!=0.) transformed=arm*(transformed-pv)+pv; float up=smoothstep(.3,.6,transformed.y); transformed.y+=up*(on*(.20+.10*max(0.,sin(ph)))+.008*sin(uT*1.6+aS.x*9.)); transformed.xz+=up*(transformed.y-.4)*.045*vec2(sin(uT*.7+aS.x*20.),cos(uT*.5+aS.y*20.)); }`,
          );
        A.fragmentShader = A.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying float vP2; varying vec4 vS4;`,
          )
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
 { vec3 sk=mix(vec3(.60,.36,.25),vec3(.14,.072,.045),smoothstep(.25,.95,vS4.y)); vec3 hr=mix(vec3(.018,.013,.011),vec3(.16,.09,.045),step(.8,vS4.z)); vec3 pt=mix(vec3(.030,.040,.075),vec3(.045,.042,.040),step(.5,vS4.x));
 if(vP2>3.5) diffuseColor.rgb=vec3(.10); else if(vP2>2.5) diffuseColor.rgb=pt; else if(vP2>1.5) diffuseColor.rgb=hr; else if(vP2>.5) diffuseColor.rgb=sk; diffuseColor.rgb*=.62*vS4.w; }`,
          );
      };
      mesh.frustumCulled = !1;
      mesh.layers.set(1);
      n.add(mesh);
      }
    }
    // 둥근 네모 고리: 코너 관중석, 띠 전광판, 스위트룸, 2층 관중석
    let ring = (hx, hz, rad, out0, y0, out1, y1, rep, mat) => {
      let pts = [],
        q = 10;
      for (let [sx, sz, a0] of [
        [1, 1, 0],
        [-1, 1, Ye / 2],
        [-1, -1, Ye],
        [1, -1, Ye * 1.5],
      ])
        for (let k = 0; k <= q; k++) {
          let b = a0 + (k / q) * (Ye / 2);
          pts.push([sx * (hx - rad), sz * (hz - rad), Math.cos(b), Math.sin(b)]);
        }
      pts.push(pts[0]);
      let pos = [],
        uv = [],
        idx = [],
        L = 0,
        last = null;
      pts.forEach(([x, z, c, d], k) => {
        let p0 = [x + c * (rad + out0), z + d * (rad + out0)],
          p1 = [x + c * (rad + out1), z + d * (rad + out1)];
        if (last) L += Math.hypot(p0[0] - last[0], p0[1] - last[1]);
        last = p0;
        pos.push(p0[0], y0, p0[1] + 12.4, p1[0], y1, p1[1] + 12.4);
        uv.push(L / rep, 0, L / rep, 1);
        k && idx.push(k * 2 - 2, k * 2 - 1, k * 2, k * 2, k * 2 - 1, k * 2 + 1);
      });
      let g = new pe();
      g.setAttribute("position", new se(new Float32Array(pos), 3));
      g.setAttribute("uv", new se(new Float32Array(uv), 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      let v = new yt(g, mat);
      v.frustumCulled = !1;
      n.add(v);
      return v;
    };
    {
      // 멀리 있는 관중은 그림으로
      let [m, x] = ni(2048, 512),
        rows = 11;
      x.fillStyle = "#0a0d16";
      x.fillRect(0, 0, 2048, 512);
      for (let g = 0; g < rows; g++) {
        let y = ((g + 0.35) / rows) * 512;
        x.fillStyle = "#121b36";
        x.fillRect(0, y + 14, 2048, 26);
        for (let f = 6; f < 2048; f += 21) {
          if (r() < 0.1) continue;
          let b = f + (r() - 0.5) * 6,
            _ = y + (r() - 0.5) * 3;
          x.fillStyle = ["#8c1a2a", "#1d3a7c", "#b9b7b0", "#22252d", "#4a4f5a", "#6a4d36", "#2f5344"][(r() * 7) | 0];
          x.beginPath();
          x.ellipse(b, _ + 28, 9, 14, 0, 0, 7);
          x.fill();
          x.fillStyle = r() < 0.5 ? "#8d5b43" : r() < 0.5 ? "#5a3526" : "#b98468";
          x.beginPath();
          x.ellipse(b, _ + 9, 4.8, 6.2, 0, 0, 7);
          x.fill();
          x.fillStyle = "#120d0b";
          x.beginPath();
          x.ellipse(b, _ + 6, 5.1, 4.6, 0, Ye, 0);
          x.fill();
        }
      }
      let tex = Zn(m, !0, !0),
        crowd = (k) =>
          new sn({
            side: Ge,
            uniforms: { t: { value: tex }, uT: s.time, uEx: s.u.uEx, k: { value: k } },
            vertexShader: "varying vec2 vU; varying float vD; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vD=-p.z; gl_Position=projectionMatrix*p;}",
            // 가끔 휴대폰 플래시가 터진다
            fragmentShader:
              "varying vec2 vU; varying float vD; uniform sampler2D t; uniform float uT,uEx,k; float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} void main(){vec2 g=vec2(vU.x*96.,vU.y*11.); vec2 c=floor(g); float hop=uEx*.10*abs(sin(uT*7.+h(c)*6.3)); vec3 a=texture2D(t,vU-vec2(0.,hop/11.)).rgb; a*=k*mix(1.,.35,vU.y); vec2 q=fract(g)-.5; float fl=step(.9985-.004*uEx,h(c+floor(uT*9.)*vec2(.37,.71)))*exp(-dot(q*vec2(1.,1.6),q*vec2(1.,1.6))*40.); gl_FragColor=vec4(a+vec3(.9,.95,1.)*fl*1.5,1.);}",
          });
      ring(9.8, 17.1, 1.2, 1.1, 0.02, low ? 6.2 : 8, low ? 3.0 : 3.75, 30, crowd(0.16));
      ring(9.8, 17.1, 1.2, 11.5, 6.4, 22, 13.2, 34, crowd(0.13));
    }
    {
      // 스위트룸 창문
      let [m, x] = ni(1024, 64);
      x.fillStyle = "#0a0c12";
      x.fillRect(0, 0, 1024, 64);
      for (let g = 0; g < 16; g++) {
        let y = x.createLinearGradient(0, 8, 0, 60);
        y.addColorStop(0, r() < 0.8 ? "#a87b46" : "#3b3f4c");
        y.addColorStop(1, "#2a1c12");
        x.fillStyle = y;
        x.fillRect(g * 64 + 4, 10, 56, 46);
        x.fillStyle = "#0b0908";
        for (let f = 0; f < 3; f++) r() < 0.7 && (x.beginPath(), x.ellipse(g * 64 + 14 + f * 17, 52, 6, 15 + r() * 6, 0, 0, 7), x.fill());
      }
      ring(9.8, 17.1, 1.2, 11.2, 5.1, 11.2, 6.4, 26, new ve({ map: Zn(m, !0, !0), color: new bt(0.5, 0.5, 0.5), side: Ge }));
      let b = led.clone();
      b.needsUpdate = !0;
      s.leds.push(b);
      ring(9.8, 17.1, 1.2, 10.6, 4.25, 10.6, 5.05, 13, new ve({ map: b, color: new bt(0.8, 0.8, 0.8), side: Ge }));
    }
    // 천장 조명: 트러스에 매달린 작은 LED 여러 개
    {
      let L = [];
      for (let x of [-8.5, -3.2, 3.2, 8.5]) for (let z = -5; z < 31; z += 1.5) L.push([x, 13.4, z]);
      let g = new ai(bn(0.62, 0.1, 0.62), _p("#f4f7ff", 7), L.length);
      L.forEach((p, k) => {
        R.position.set(...p);
        R.rotation.y = 0;
        R.scale.setScalar(1);
        R.updateMatrix();
        g.setMatrixAt(k, R.matrix);
      });
      g.frustumCulled = !1;
      n.add(g);
      for (let x of [-8.5, -3.2, 3.2, 8.5]) for (let y of [13.7, 14.4]) o.add("dark", bn(0.1, 0.1, 40), x, y, 12.4);
      for (let m = -6; m < 32; m += 4.6) o.add("dark", bn(34, 0.26, 0.2), 0, 14.7, m);
    }
    // 매달린 전광판
    {
      let [m, x] = (s.score = ni(512, 288));
      s.scoreT = Zn(m);
      let g = new ve({ map: s.scoreT, color: new bt(1.3, 1.3, 1.3) }),
        f = Zi("#0a0c12"),
        y = new yt(bn(4.8, 2.7, 4.8), [g, g, f, f, g, g]);
      y.position.set(0, 9.6, 12.4);
      n.add(y);
      o.add("dark", bn(5.0, 0.14, 5.0), 0, 11.02, 12.4);
      o.add("dark", bn(5.0, 0.14, 5.0), 0, 8.18, 12.4);
      for (let [b, _] of [
        [-2, 10.4],
        [2, 10.4],
        [-2, 14.4],
        [2, 14.4],
      ])
        o.add("dark", bn(0.05, 3.6, 0.05), b, 12.8, _);
      s.paintScore = (v, b, _, w = "우리", q = "상대") => {
        let I = [v, b, _, w, q].join();
        if (s.sk === I) return;
        s.sk = I;
        x.fillStyle = "#04060e";
        x.fillRect(0, 0, 512, 288);
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.font = `800 40px ${ii}`;
        x.fillStyle = "#ff7a86";
        x.fillText(w, 128, 50);
        x.fillStyle = "#7cc4ff";
        x.fillText(q, 384, 50);
        x.fillStyle = "#fff";
        x.font = `900 130px ${ii}`;
        x.fillText(v, 128, 150);
        x.fillText(b, 384, 150);
        x.font = `900 54px ${ii}`;
        x.fillStyle = "#ffd23f";
        x.fillText(_, 256, 248);
        s.scoreT.needsUpdate = !0;
        paintShot(_);
      };
      s.paintScore(0, 0, "12");
    }
    o.done(
      {
        dark: Zi("#12151d", { metalness: 0.4, roughness: 0.5 }),
        steel: Zi("#1b2030", { metalness: 0.55, roughness: 0.38 }),
        pad: Zi("#1b3576", { roughness: 0.42, envMapIntensity: 0.8 }),
        step: Zi("#141826", { roughness: 0.95 }),
      },
      { step: !1 },
    );
    // 중계용 조명: 사방에서 고르게, 마루에서 따뜻한 반사광
    n.add(new Mr("#dfe6f5", "#a08468", 0.85));
    nr(n, s, t, { c: "#fff6ea", i: 380, at: [-7, 12.8, 10.5], to: [0.2, 0.5, 3.4], ang: 0.7, sh: !0, d: 50 });
    nr(n, s, t, { c: "#f2f5ff", i: 330, at: [7, 12.8, -1.5], to: [-0.2, 0.5, 4.6], ang: 0.7, sh: !low, d: 50 });
    nr(n, s, t, { c: "#ffffff", i: 300, at: [6.5, 12.8, 14], to: [0, 0.5, 5.5], ang: 0.8, d: 50 });
    nr(n, s, t, { c: "#fff8ee", i: 380, at: [0, 12.6, 26], to: [0, 0, 18], ang: 0.95, d: 50 });
    m1(i, s, e, Fe(0, 2, 6));
    s.update = (m, x) => {
      s.time.value = m;
      s.leds.forEach((f, y) => {
        f.offset.x = m * 0.016 * (y % 2 ? 1 : -1);
      });
      s.u.uEx.value += (tt(s.ex) - s.u.uEx.value) * (1 - Math.exp(-x * 6));
      g1(s, m, x);
    };
    return s;
  }
