  var Ss = 700,
    Qi = (i) => new bt(i),
    Tu = class {
      constructor(t) {
        this.scene = t;
        let e = (this.g = new pe());
        ((this.p = new Float32Array(Ss * 3)),
          (this.c = new Float32Array(Ss * 4)),
          (this.s = new Float32Array(Ss)),
          (this.v = new Float32Array(Ss * 3)),
          (this.l = new Float32Array(Ss)),
          (this.L = new Float32Array(Ss).fill(1)),
          (this.k = new Float32Array(Ss)),
          (this.gr = new Float32Array(Ss)),
          (this.at = 0),
          e.setAttribute("position", new se(this.p, 3)),
          e.setAttribute("aC", new se(this.c, 4)),
          e.setAttribute("aS", new se(this.s, 1)),
          (e.boundingSphere = new Kn(new D(), 1e4)),
          (this.m = new sn({
            transparent: !0,
            depthWrite: !1,
            blending: wn,
            uniforms: { uH: { value: 900 } },
            vertexShader:
              "attribute vec4 aC; attribute float aS; varying vec4 vC; uniform float uH; void main(){ vC=aC; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(220.,aS*projectionMatrix[1][1]*uH/max(.2,-q.z)); }",
            fragmentShader:
              "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,0.,d); gl_FragColor=vec4(vC.rgb*vC.a*a*a,1.); }",
          })),
          (this.pts = new Ci(e, this.m)),
          (this.pts.frustumCulled = !1),
          (this.pts.renderOrder = 6),
          t.add(this.pts));
        let n = (s, r, o) => {
          let l = new yt(new Vs(s, r, 56), new ve({ color: o, transparent: !0, depthWrite: !1, blending: wn }));
          return ((l.rotation.x = -Math.PI / 2), (l.position.y = 0.018), (l.visible = !1), t.add(l), l);
        };
        ((this.ring = n(0.62, 0.7, Qi("#ffd23f").multiplyScalar(3))),
          (this.ring2 = n(0.5, 0.53, Qi("#ffd23f").multiplyScalar(2))),
          (this.arrow = new yt(new ol(0.16, 0.3, 4), new ve({ color: Qi("#ffd23f").multiplyScalar(2.4) }))),
          (this.arrow.rotation.x = Math.PI),
          (this.arrow.visible = !1),
          t.add(this.arrow),
          (this.geo = new yn(lt.ballR, 32, 20)),
          (this.mat = mo()),
          (this.gold = this.goldMat()),
          (this.pool = Array.from({ length: 9 }, () => {
            let s = new yt(this.geo, this.mat);
            return ((s.castShadow = !0), (s.visible = !1), t.add(s), s);
          })),
          (this.fl = new Flame(t)),
          (this.racks = null),
          (this.last = null));
      }
      goldMat() {
        let t = mo();
        return (
          t.color.set("#f0b21c"),
          (t.metalness = 0.55),
          (t.roughness = 0.3),
          (t.emissive = Qi("#6a4200")),
          (t.emissiveIntensity = 0.8),
          t
        );
      }
      skin(t) {
        this.mat = t;
        for (let e of this.pool) e.material = t;
      }
      add(t, e, n, s, r, o, l, a, c, u = 1.5, h = 0) {
        let d = (this.at = (this.at + 1) % Ss);
        (this.p.set([t, e, n], d * 3),
          this.v.set([s, r, o], d * 3),
          this.c.set([l.r, l.g, l.b, 1], d * 4),
          (this.s[d] = this.k0 = a),
          (this.k[d] = u),
          (this.l[d] = this.L[d] = c),
          (this.gr[d] = h));
      }
      burst(t, e, n, s, r = 50, o = 5, l = 0.1) {
        let a = s.map((c) => Qi(c).multiplyScalar(4));
        for (let c = 0; c < r; c++) {
          let u = Math.random() * 6.283,
            h = Math.acos(Math.random() * 2 - 1),
            d = o * (0.3 + Math.random() * 0.9);
          this.add(
            t,
            e,
            n,
            Math.sin(h) * Math.cos(u) * d,
            Math.cos(h) * d + 1.2,
            Math.sin(h) * Math.sin(u) * d,
            a[c % a.length],
            l * (0.5 + Math.random()),
            0.35 + Math.random() * 0.7,
            2.4,
            6,
          );
        }
      }
      ringBurst(t, e, n, s = 40, r = 5) {
        let o = Qi(n).multiplyScalar(3);
        for (let l = 0; l < s; l++) {
          let a = (l / s) * 6.283;
          this.add(t, 0.06, e, Math.cos(a) * r, 0.5 + Math.random() * 0.6, Math.sin(a) * r, o, 0.12, 0.45 + Math.random() * 0.2, 3.4, 1);
        }
      }
      buildRacks(t) {
        (this.clearRacks(),
          (this.racks = t.map(([e, n]) => {
            let s = new Xe(),
              r = Math.hypot(e, n),
              o = e / r,
              l = n / r,
              a = e > 1 ? 1 : -1,
              c = -l * a * (e > 1 ? -1 : 1),
              u = new Ae({ color: "#2a2f3d", metalness: 0.8, roughness: 0.35 }),
              h = new ve({ color: Qi("#ff2d8e").multiplyScalar(2.2) }),
              d = (m, x, g, f, y, v, b = u) => {
                let _ = new yt(new xn(m, x, g), b);
                return (_.position.set(f, y, v), (_.castShadow = b === u), s.add(_), _);
              };
            for (let m of [-0.11, 0.11]) d(1.44, 0.025, 0.025, 0, 0.9, m);
            d(1.44, 0.02, 0.02, 0, 0.78, 0.13, h);
            for (let m of [-0.7, 0.7]) (d(0.03, 0.92, 0.03, m, 0.46, 0), d(0.03, 0.03, 0.52, m, 0.03, 0));
            (d(1.4, 0.03, 0.03, 0, 0.3, 0),
              (s.balls = [0, 1, 2, 3, 4].map((m) => {
                let x = new yt(this.geo, m === 4 ? this.gold : this.mat);
                return (x.position.set(-0.54 + m * 0.27, 0.99, 0), x.rotation.set(m, m * 2, 0), (x.castShadow = !0), s.add(x), x);
              })));
            let p = Math.abs(e) < 1 ? 1 : 0;
            return (
              Math.abs(e) > 6
                ? (s.position.set(e + Math.sign(e) * 0.05, 0, n - 1.1), (s.rotation.y = 0))
                : p
                  ? (s.position.set(e + 1.15, 0, n + 0.15), (s.rotation.y = Math.PI / 2))
                  : (s.position.set(e + o * 0.15 + l * Math.sign(e) * 1.1, 0, n + l * 0.15 - o * Math.sign(e) * 1.1),
                    (s.rotation.y = Math.atan2(o, l) + Math.PI / 2)),
              this.scene.add(s),
              s
            );
          })));
      }
      buildGates(t) {
        (this.clearRacks(),
          (this.gates = t.map((r) => {
            if (r.k.length > 1) return null;
            let o = new Xe(),
              l = new ve({ color: "#222" }),
              a = new ve({ color: "#222", transparent: !0, opacity: 0.16, depthWrite: !1, blending: wn, side: Ge }),
              c = (h, d, p, m, x, g, f = l) => {
                let y = new yt(new xn(h, d, p), f);
                (y.position.set(m, x, g), o.add(y));
              };
            for (let h of [-1.25, 1.25]) (c(0.07, 2.7, 0.07, h, 1.35, 0), c(0.34, 0.05, 0.34, h, 0.025, 0));
            c(2.57, 0.07, 0.07, 0, 2.7, 0);
            let u = new yt(new fn(2.43, 2.66), a);
            ((u.position.y = 1.35), o.add(u));
            for (let h = 0; h < 3; h++) {
              let d = new yt(new Vs(0.3, 0.4, 3, 1, Math.PI / 2, Math.PI * 2), l);
              ((d.rotation.x = -Math.PI / 2), d.position.set(0, 0.02, 0.5 + h * 0.55), (d.rotation.z = Math.PI), o.add(d));
            }
            return (o.position.set(r.x, 0, r.z), (o.rotation.y = Math.atan2(r.nx, r.nz)), (o.M = l), (o.F = a), this.scene.add(o), o);
          })));
        let e = new ve({ color: Qi("#7fd8ff").multiplyScalar(1.3), transparent: !0, opacity: 0.3, depthWrite: !1, blending: wn });
        this.gh = new Xe();
        let n = new yt(new Wi(0.24, 1.36, 6, 16), e),
          s = new yt(new Vs(0.34, 0.44, 40), e);
        ((n.position.y = 0.92),
          (s.rotation.x = -Math.PI / 2),
          (s.position.y = 0.02),
          this.gh.add(n, s),
          (this.gh.visible = !1),
          this.scene.add(this.gh));
      }
      race(t, e, n, s) {
        if (
          (this.gates?.forEach((c, u) => {
            if (!c) return;
            (this.gi !== t && ((this.gi = t), (this.gt = e)), (c.visible = u <= t + 2 && (u >= t || (u === t - 1 && e - this.gt < 0.28))));
            let h = u === t,
              d = Qi(u < t ? "#1f7a4a" : h ? "#ff7a18" : "#2fe0ff").multiplyScalar(
                u < t ? 0.5 : h ? 2.6 + Math.sin(e * 9) * 0.7 : u === t + 1 ? 0.55 : 0.16,
              );
            (c.M.color.copy(d), c.F.color.copy(d), (c.F.opacity = h ? 0.13 : 0.015));
          }),
          !this.gh)
        )
          return;
        let r = n ? n.p.length / 3 : 0,
          o = s * 20,
          l = Math.floor(o),
          a = o - l;
        if (((this.gh.visible = r > 1 && l < r - 1 && s > 0), this.gh.visible)) {
          let c = (u, h) => (n.p[u * 3 + h] || 0) / 100;
          this.gh.position.set(
            c(l, 0) + (c(l + 1, 0) - c(l, 0)) * a,
            c(l, 2) + (c(l + 1, 2) - c(l, 2)) * a,
            c(l, 1) + (c(l + 1, 1) - c(l, 1)) * a,
          );
        }
      }
      clearRacks() {
        for (let t of this.gates || []) t && this.scene.remove(t);
        if (((this.gates = null), this.gh && this.scene.remove(this.gh), (this.gh = null), this.racks))
          for (let t of this.racks) this.scene.remove(t);
        this.racks = null;
      }
      spot(t, e, n, s, r = "#ffd23f") {
        for (let l of [this.ring, this.ring2, this.arrow]) l.visible = s;
        if (!s) return;
        let o = 0.5 + 0.5 * Math.sin(n * 6);
        (this.ring.position.set(t, 0.018, e),
          this.ring2.position.set(t, 0.018, e),
          this.ring.scale.setScalar(1 + o * 0.1),
          this.arrow.position.set(t, 2.35 + o * 0.16, e),
          (this.arrow.rotation.y = n * 2.2));
        for (let l of [this.ring, this.ring2, this.arrow]) l.material.color.set(r).multiplyScalar(2.4);
      }
      extras(t, e) {
        this.pool.forEach((n, s) => {
          let r = t[s];
          if (((n.visible = !!r), !r)) return;
          ((n.material = r.gold ? this.gold : this.mat), n.position.set(r.x, r.y, r.z));
          let o = Math.hypot(r.vx, r.vz);
          o > 0.05 && n.rotateOnWorldAxis(new D(r.vz / o, 0, -r.vx / o), Math.min(18, (o / lt.ballR) * 0.55) * e);
        });
      }
      trail(t, e, n) {
        if (!e) return;
        if (e === "fire") return void this.fl.burn(t, n, 1, this);
        let s = Math.hypot(t.vx, t.vy, t.vz),
          r = Math.min(6, Math.ceil((s * n) / 0.06));
        for (let o = 0; o < r; o++) {
          let l = o / r,
            a = t.x - t.vx * n * l,
            c = t.y - t.vy * n * l,
            u = t.z - t.vz * n * l,
            h = () => Math.random() - 0.5;
          {
            let d = Qi(e).multiplyScalar(1.5);
            this.add(a + h() * 0.03, c + h() * 0.03, u + h() * 0.03, 0, 0, 0, d, 0.17, 0.34, 0.6);
          }
        }
      }
      update(t, e) {
        this.m.uniforms.uH.value = e / 2;
        this.fl.update(t);
        let { p: n, v: s, c: r, s: o, l, L: a, k: c, gr: u } = this;
        for (let h = 0; h < Ss; h++) {
          if (l[h] <= 0) {
            ((r[h * 4 + 3] = 0), (o[h] = 0));
            continue;
          }
          l[h] -= t;
          let d = Math.exp(-c[h] * t),
            p = h * 3;
          ((s[p] *= d),
            (s[p + 1] = s[p + 1] * d - u[h] * t),
            (s[p + 2] *= d),
            (n[p] += s[p] * t),
            (n[p + 1] = Math.max(0.02, n[p + 1] + s[p + 1] * t)),
            (n[p + 2] += s[p + 2] * t),
            (r[h * 4 + 3] = Math.max(0, l[h] / a[h])));
        }
        for (let h of ["position", "aC", "aS"]) this.g.attributes[h].needsUpdate = !0;
      }
    };
  // ---------------------------------------------------------------- 불붙은 공
  // 공에서 떨어져 나온 불덩이가 위로 솟으며 찢어진다. 색은 온도(짙은 빨강 -> 주황 -> 노랑 -> 흰빛)로 정하고 끝은 옅은 연기가 된다.
  var FN = 120,
    Flame = class {
      constructor(t) {
        let n = FN,
          g = (this.g = new pe()),
          q = new Float32Array(n * 12),
          ix = [];
        for (let i = 0; i < n; i++) (q.set([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], i * 12), ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3));
        this.C = new Float32Array(n * 16);
        this.I = new Float32Array(n * 16);
        this.D = new Float32Array(n * 12);
        g.setAttribute("position", new se(q, 3));
        g.setAttribute("aC", new se(this.C, 4)); // 자리, 크기
        g.setAttribute("aI", new se(this.I, 4)); // 나이, 씨앗, 세기, 공을 감싸는 불인지
        g.setAttribute("aD", new se(this.D, 3)); // 불꽃이 눕는 쪽
        g.setIndex(ix);
        g.boundingSphere = new Kn(new D(), 1e4);
        this.u = { uT: { value: 0 } };
        let m = new sn({
          transparent: !0, depthWrite: !1, blending: 5, blendSrc: 201, blendDst: 205, blendSrcAlpha: 201, blendDstAlpha: 205, side: Ge, uniforms: this.u,
          vertexShader: `attribute vec4 aC,aI; attribute vec3 aD; varying vec2 vQ; varying vec4 vI; varying vec3 vW; varying float vLen;
void main(){ vQ=position.xy; vI=aI; vec4 c=viewMatrix*vec4(aC.xyz,1.); vec3 d=(viewMatrix*vec4(aD,0.)).xyz; float l=length(d.xy); vec2 up=l>.001?d.xy/l:vec2(0.,1.); vec2 rt=vec2(up.y,-up.x);
 float st=1.+min(1.6,l*.42); vLen=st; vec2 p=(rt*position.x+up*(position.y*st+(aI.w>.5?(st-1.)*.72+.10:0.)))*aC.w; vW=aC.xyz*(aI.w>.5?0.:1.)+vec3(position.x,position.y*st,0.)*aC.w; c.xy+=p; c.z+=aI.w>.5?.13:0.; gl_Position=aC.w>0.?projectionMatrix*c:vec4(2.,2.,2.,1.); }`,
          fragmentShader: `varying vec2 vQ; varying vec4 vI; varying vec3 vW; varying float vLen; uniform float uT;
float h(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.29+n3(p*4.3+3.)*.16;}
void main(){ float age=vI.x,k=vI.z; vec2 q=vQ; vec3 w=vW*vec3(11.,7.,11.)+vec3(vI.y*17.,-uT*5.2,uT*.9+vI.y*5.);
 float wr=fb(w*.6+4.)-.5; w.x+=wr*2.6; float n=fb(w); float d;
 if(vI.w>.5){ float y=(q.y*vLen+(vLen-1.)*.72+.10); float x=q.x+wr*.34*smoothstep(-.2,1.4,y); float r=length(vec2(x,min(y,0.))); float ty=max(0.,y); float wd=mix(.62,.10,smoothstep(0.,1.9,ty)); float body=1.-smoothstep(wd*.55,wd*1.25,ty>0.?abs(x):r);
  d=body*1.02+(n-.56)*1.9-ty*.52+.10; d*=smoothstep(.18,.62,length(vec2(q.x,y*.92))+.42*smoothstep(.25,.8,y)); d*=smoothstep(1.,.80,abs(q.x))*smoothstep(1.,.86,abs(q.y)); }
 else { float r=length(q*vec2(1.12,1.)); d=(1.-r)*1.25+(n-.54)*2.1-age*1.05; d*=smoothstep(1.,.62,r); }
 float ht=clamp(d,0.,1.)*mix(1.,.62,age); float a=smoothstep(.02,.30,d);
 vec3 c=mix(vec3(.42,.012,.001),vec3(1.,.16,.010),smoothstep(.04,.30,ht)); c=mix(c,vec3(1.,.42,.055),smoothstep(.26,.52,ht)); c=mix(c,vec3(1.,.78,.32),smoothstep(.50,.80,ht)); c=mix(c,vec3(1.,.93,.74),smoothstep(.80,1.,ht));
 float e=a*(.22+1.25*ht*ht+.55*ht)*k*(vI.w>.5?.95:.62); float sm=a*smoothstep(.55,.95,age)*.16*(1.-smoothstep(.95,1.,age)); vec3 col=c*e*(1.-smoothstep(.70,1.,age))+vec3(.03)*sm; float al=clamp(a*.42*k*(1.-age)+sm,0.,1.);
 if(e+sm<.004) discard; gl_FragColor=vec4(col,al); }`,
        });
        this.m = new yt(g, m);
        this.m.frustumCulled = !1;
        this.m.renderOrder = 7;
        this.m.visible = !1;
        t.add(this.m);
        this.p = Array.from({ length: n }, () => ({ l: 0, L: 1, s: 0, k: 0, sd: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 }));
        this.at = 0;
        this.cores = [];
        this.acc = 0;
        this.seed = 1;
      }
      // o = 불이 붙은 공, k = 불의 세기
      burn(o, n, k, tr) {
        let v = Math.hypot(o.vx, o.vy, o.vz);
        this.cores.length < 6 && this.cores.push({ o, k, x: o.x, y: o.y, z: o.z, vx: tt(o.vx, -14, 14), vy: tt(o.vy, -14, 14), vz: tt(o.vz, -14, 14) });
        this.acc += n * (46 + Math.min(110, v * 13)) * (0.55 + 0.45 * k);
        let c = Math.min(9, Math.floor(this.acc));
        this.acc -= c;
        for (let i = 0; i < c; i++) {
          let f = Math.random(),
            r = () => Math.random() - 0.5,
            q = this.p[(this.at = 6 + ((this.at - 5) % (FN - 6)))];
          Object.assign(q, {
            x: o.x - o.vx * n * f + r() * 0.13,
            y: o.y - o.vy * n * f + r() * 0.11 + 0.03,
            z: o.z - o.vz * n * f + r() * 0.13,
            vx: o.vx * 0.13 + r() * 0.5,
            vy: o.vy * 0.1 + 0.75 + Math.random() * 0.8,
            vz: o.vz * 0.13 + r() * 0.5,
            l: 0,
            s: (0.12 + Math.random() * 0.085) * (0.8 + 0.2 * k),
            k: 0.62 + 0.38 * k,
            sd: Math.random() * 9,
          });
          q.L = 0.24 + Math.random() * 0.26;
          q.on = 1;
        }
        // 튀는 불티
        if (Math.random() < n * 26 * k) {
          let r = () => Math.random() - 0.5;
          tr.add(o.x + r() * 0.18, o.y + r() * 0.16, o.z + r() * 0.18, o.vx * 0.22 + r() * 1.5, 0.9 + Math.random() * 1.3, o.vz * 0.22 + r() * 1.5, Qi(Math.random() < 0.5 ? "#ff8a2a" : "#ffb54a").multiplyScalar(4), 0.022 + Math.random() * 0.018, 0.4 + Math.random() * 0.7, 1.3, -0.5);
        }
      }
      update(n) {
        this.u.uT.value = (this.u.uT.value + n) % 500;
        let { C, I, D: Dd } = this,
          live = 0,
          put = (i, x, y, z, s, a, sd, k, core, dx, dy, dz) => {
            for (let j = i * 4; j < i * 4 + 4; j++) ((C[j * 4] = x), (C[j * 4 + 1] = y), (C[j * 4 + 2] = z), (C[j * 4 + 3] = s), (I[j * 4] = a), (I[j * 4 + 1] = sd), (I[j * 4 + 2] = k), (I[j * 4 + 3] = core), (Dd[j * 3] = dx), (Dd[j * 3 + 1] = dy), (Dd[j * 3 + 2] = dz));
          };
        for (let i = 0; i < 6; i++) {
          let c = this.cores[i];
          if (c) {
            live = 1;
            // 위로 솟는 힘과 날아가며 받는 바람이 불꽃을 눕힌다
            put(i, c.x, c.y, c.z, 0.235, 0.1, i * 1.7, c.k, 1, -c.vx * 0.42, 1.5 - c.vy * 0.42, -c.vz * 0.42);
          } else put(i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0);
        }
        for (let i = 6; i < FN; i++) {
          let q = this.p[i];
          if (!q.on) {
            put(i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0);
            continue;
          }
          q.l += n;
          let a = q.l / q.L;
          if (a >= 1) {
            ((q.on = 0), put(i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0));
            continue;
          }
          live = 1;
          let dr = Math.exp(-2.2 * n);
          ((q.vx *= dr), (q.vz *= dr), (q.vy += 1.9 * n), (q.x += q.vx * n), (q.y = Math.max(0.05, q.y + q.vy * n)), (q.z += q.vz * n));
          put(i, q.x, q.y, q.z, q.s * (0.75 + 0.6 * a), a, q.sd, q.k * (1 - 0.35 * a), 0, q.vx, q.vy, q.vz);
        }
        this.cores.length = 0;
        this.m.visible = !!live;
        if (live) for (let k of ["aC", "aI", "aD"]) this.g.attributes[k].needsUpdate = !0;
      }
    };
  var Dp = [
      "x",
      "z",
      "y",
      "vx",
      "vz",
      "vy",
      "yaw",
      "spin",
      "hand",
      "dr",
      "bal",
      "lag",
      "rhythm",
      "rt",
      "boost",
      "sta",
      "bt",
      "sb",
      "ob",
      "pb",
      "ps",
      "fake",
      "bst",
      "bcd",
      "hu",
      "scd",
      "an",
    ],
    N1 = ["made", "tried", "dunks", "blocks", "steals", "ankles", "reb"],
    H1 = [
      "",
      ...new Set([
        "move",
        "shot",
        "dunk",
        "pump",
        "down",
        "jump",
        "reach",
        "catch",
        "pass",
        "ready",
        "fall",
        "stumble",
        "block",
        "steal",
        "air",
        "held",
        "gone",
        "check",
        "live",
        "dead",
        "over",
        "new",
        ...Object.keys(Fn),
        ...Object.keys(Ve),
        ...Object.keys(Pn),
        "slide",
        "djump",
      ]),
    ],
    Vl = new Map(H1.map((i, t) => [i, t])),
    B1 = new Set(["cat", "n", "kind", "dunk"]),
    V1 = new Set(["p0", "p1", "p2"]),
    O1 = [
      "cat",
      "n",
      "kind",
      "t",
      "T",
      "h0",
      "fx",
      "fz",
      "sx",
      "sz",
      "burst",
      "push",
      "v0",
      "side",
      "fresh",
      "tw",
      "si",
      "b",
      "sw",
      "hit",
      "b2",
      "rel",
      "s",
      "pts",
      "held",
      "x0",
      "z0",
      "hx",
      "hz",
      "px",
      "pz",
      "up",
      "auto",
      "t0",
      "rel0",
      "done",
      "j",
      "hop",
      "land",
      "id",
      "tj",
      "tc",
      "hang",
      "drop",
      "sg",
      "sn",
      "miss",
      "poster",
      "p0",
      "p1",
      "p2",
      "tk",
      "tb",
      "bd",
      "used",
      "ok",
      "dir",
      "to",
    ],
    X1 = ["id", "by", "pts", "kind", "t", "T", "done", "touched", "d", "bank", "rims", "green", "dunk", "dead", "poster"],
    zp = ["x", "y", "z", "vx", "vy", "vz", "owner", "last", "ago", "ox", "oy", "oz", "spin", "net", "pass", "sg"],
    J1 = ["off", "pt", "deadT", "clock", "next", "winner", "sid", "alt", "turnN"],
    wa = (i) => Math.round((+i || 0) * 1e4) / 1e4,
    Rs = (i) => typeof i == "number" && Number.isFinite(i) && Math.abs(i) < 1e6,
    Ol = (i, t = 0) => (Rs(i) ? i : t),
    Xl = (i) => H1[Rs(i) ? i | 0 : 0] || "",
    z1 = (i, t) => {
      let e = [];
      return (
        t.forEach((n, s) => {
          let r = i[n];
          r == null || r === !1 || e.push(s, B1.has(n) ? Vl.get(r) || 0 : V1.has(n) ? r.map(wa) : r === !0 ? 1 : wa(r));
        }),
        e
      );
    },
    k1 = (i, t, e) => {
      if (!Array.isArray(i) || i.length > 160) return null;
      for (let n = 0; n + 1 < i.length; n += 2) {
        let s = t[i[n]],
          r = i[n + 1];
        if (s)
          if (B1.has(s)) {
            let o = Xl(r);
            o && (e[s] = o);
          } else V1.has(s) ? Array.isArray(r) && r.length === 3 && r.every(Rs) && (e[s] = r.slice()) : Rs(r) && (e[s] = r);
      }
      return e;
    },
    F1 = {
      move: (i) => Fn[i.n] && i.T > 0,
      shot: (i) => Ve[i.kind] && i.rel > 0,
      dunk: (i) => Pn[i.kind] && i.tj > 0 && i.tc > i.tj,
      down: (i) => i.T > 0,
      jump: (i) => i.n,
      reach: (i) => i.n === "steal" || i.n === "slide",
      catch: (i) => i.n,
      pass: (i) => Rs(i.to),
      pump: () => 1,
    };
  function G1(i) {
    let t = i.players.map((n) => [
        Dp.map((s) => wa(n[s])),
        n.act ? z1(n.act, O1) : 0,
        (n.pShoot ? 1 : 0) + (n.pSteal ? 2 : 0),
        Vl.get(n.buf || "") || 0,
        n.hist.map((s) => Vl.get(s) || 0),
      ]),
      e = i.ball;
    return [
      t,
      [zp.map((n) => wa(e[n] === void 0 && n === "pass" ? -1 : e[n])), Vl.get(e.state), e.shot ? z1(e.shot, X1) : 0],
      J1.map((n) => wa(i[n])),
      Vl.get(i.phase),
      i.score.slice(),
      i.needClear ? 1 : 0,
      i.rng.get(),
      i.call ? [i.call.p, wa(i.t - i.call.t)] : 0,
    ];
  }
  function j1(i, t) {
    if (
      !Array.isArray(t) ||
      !Array.isArray(t[0]) ||
      t[0].length !== i.players.length ||
      !Array.isArray(t[1]) ||
      !Array.isArray(t[1][0]) ||
      !Array.isArray(t[2]) ||
      !Array.isArray(t[4])
    )
      return !1;
    let e = Xl(t[3]),
      n = Xl(t[1][1]),
      s = i.players.length;
    if (!["check", "live", "dead", "over"].includes(e) || !["air", "held", "gone"].includes(n)) return !1;
    let r = [];
    for (let c of t[0]) {
      if (!Array.isArray(c) || !Array.isArray(c[0]) || c[0].length !== Dp.length || !c[0].every(Rs)) return !1;
      let u = null;
      if (c[1] && ((u = k1(c[1], O1, {})), !u || !F1[u.cat] || !F1[u.cat](u) || !Rs(u.t) || (u.cat === "pass" && !i.players[u.to])))
        return !1;
      r.push(u);
    }
    if (t[1][0].length !== zp.length || !t[1][0].every(Rs)) return !1;
    let o = t[1][0][6];
    if (n === "held" && !i.players[o]) return !1;
    i.players.forEach((c, u) => {
      let h = t[0][u];
      (Dp.forEach((p, m) => {
        c[p] = h[0][m];
      }),
        (c.hand = c.hand > 0 ? 1 : -1),
        (c.pShoot = !!(h[2] & 1)),
        (c.pSteal = !!(h[2] & 2)),
        (c.buf = Xl(h[3]) || null),
        (c.hist = (Array.isArray(h[4]) ? h[4] : []).slice(0, 3).map(Xl).filter(Boolean)));
      let d = r[u];
      if (!d) c.act = null;
      else {
        let p = c.ap ? (c.ap[c.an & 15] ||= {}) : {};
        for (let m in p) m in d || delete p[m];
        c.act = Object.assign(p, d);
      }
    });
    let l = i.ball;
    (zp.forEach((c, u) => {
      l[c] = t[1][0][u];
    }),
      (l.state = n),
      (l.shot = t[1][2] ? k1(t[1][2], X1, { rims: 0 }) : null),
      l.shot && !i.players[l.shot.by] && (l.shot = null));
    let a = i.players[o];
    return (
      (l.key = n === "held" ? a.act || a.hand : null),
      J1.forEach((c, u) => {
        i[c] = Ol(t[2][u]);
      }),
      i.players[i.off] || (i.off = 0),
      i.players[i.next] || (i.next = 0),
      (i.phase = e),
      (i.score = [Ol(t[4][0]) | 0, Ol(t[4][1]) | 0]),
      (i.needClear = !!t[5]),
      (Rs(t[6]) || Number.isInteger(t[6])) && i.rng.set(t[6]),
      (i.call = Array.isArray(t[7]) && i.players[t[7][0]] ? { p: t[7][0], t: i.t - Ol(t[7][1]) } : null),
      s
    );
  }
  var K1 = (i) => i.players.map((t) => N1.map((e) => t.stats[e] | 0)),
    W1 = (i, t) => {
      Array.isArray(t) &&
        i.players.forEach((e, n) => {
          Array.isArray(t[n]) &&
            N1.forEach((s, r) => {
              e.stats[s] = Ol(t[n][r]) | 0;
            });
        });
    },
    Eu = (i) => [
      Math.round(i.mx * 20),
      Math.round(i.mz * 20),
      (i.sprint ? 1 : 0) |
        (i.shoot ? 2 : 0) |
        (i.steal ? 4 : 0) |
        (i.burst ? 8 : 0) |
        (i.pass ? 16 : 0) |
        ((i.move ? ou.indexOf(i.move) + 1 : 0) << 5) |
        (i.hands ? 1024 : 0),
    ],
    Jl = (i) => {
      let t = Nn();
      if (!Array.isArray(i) || !i.every(Rs)) return t;
      let e = Math.hypot(i[0], i[1]),
        n = e > 20 ? 1 / e : 1 / 20,
        s = i[2] | 0;
      return (
        (t.mx = i[0] * n),
        (t.mz = i[1] * n),
        (t.sprint = !!(s & 1)),
        (t.shoot = !!(s & 2)),
        (t.steal = !!(s & 4)),
        (t.burst = !!(s & 8)),
        (t.pass = !!(s & 16)),
        (t.move = ou[((s >> 5) & 31) - 1] || null),
        (t.hands = !!(s & 1024)),
        t
      );
    };
