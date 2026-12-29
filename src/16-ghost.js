  var $u = 20,
    Bp = [
      "pelvis",
      "spine",
      "chest",
      "neck",
      "head",
      "upArmL",
      "loArmL",
      "handL",
      "fingL",
      "upArmR",
      "loArmR",
      "handR",
      "fingR",
      "upLegL",
      "loLegL",
      "footL",
      "upLegR",
      "loLegR",
      "footR",
    ],
    Vp = ["pelvis", "upArmL", "upArmR"],
    Lu = 7 + Bp.length * 4 + Vp.length * 3 + 3,
    ix = $u * 60,
    Du = class {
      constructor() {
        ((this.d = []), (this.n = 0));
      }
      add(t, e, n) {
        if (this.n >= ix || t < this.n / $u) return;
        let s = this.d,
          r = s.length,
          o = (l) => s.push(Math.round(l * 1e3));
        (e.g.position.toArray().forEach(o), e.g.quaternion.toArray().forEach(o));
        for (let l of Bp) e.rig.b[l].quaternion.toArray().forEach(o);
        for (let l of Vp) e.rig.b[l].position.toArray().forEach(o);
        for ([n.x, n.y, n.z].forEach(o), this.n++; this.n <= t * $u && this.n < ix;) {
          for (let l = 0; l < Lu; l++) s.push(s[r + l]);
          this.n++;
        }
      }
      pack() {
        let t = new Uint8Array(Int16Array.from(this.d).buffer),
          e = "";
        for (let n = 0; n < t.length; n += 8192) e += String.fromCharCode(...t.subarray(n, n + 8192));
        return btoa(e);
      }
    },
    zu = class {
      constructor(t, e, n) {
        let s = { transparent: !0, blending: wn, depthWrite: !1 },
          r = new ve({ color: "#58d4ff", ...s }),
          o = new ve({ colorWrite: !1 });
        ((r.onBeforeCompile = (c) => {
          ((c.vertexShader = c.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
varying vec3 gN,gV;`,
            )
            .replace(
              "#include <project_vertex>",
              `#include <project_vertex>
 gV=-mvPosition.xyz; vec3 gn=normal;
#ifdef USE_SKINNING
 gn=(skinMatrix*vec4(normal,0.)).xyz;
#endif
 gN=normalMatrix*gn;`,
            )),
            (c.fragmentShader = c.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 gN,gV;`,
              )
              .replace(
                "#include <opaque_fragment>",
                `float fr=1.-abs(dot(normalize(gN),normalize(gV))); outgoingLight*=.26+3.0*fr*fr;
#include <opaque_fragment>`,
              )));
        }),
          (this.g = new Xe()));
        let l = au(e),
          a = [];
        ((this.b = {}),
          l.traverse((c) => {
            (c.isBone && (this.b[c.name] = c), c.isSkinnedMesh && a.push(c));
          }));
        for (let c of a) {
          let u = c.material.name;
          if (u === "skin" || u === "jersey" || u === "shorts" || u === "shoes" || u === "socks" || u === "soles") {
            ((c.material = o), (c.renderOrder = 4), (c.castShadow = c.receiveShadow = !1), (c.frustumCulled = !1));
            let h = new Ns(c.geometry, r);
            (h.bind(c.skeleton, c.bindMatrix),
              h.position.copy(c.position),
              h.quaternion.copy(c.quaternion),
              h.scale.copy(c.scale),
              (h.renderOrder = 5),
              (h.frustumCulled = !1),
              c.parent.add(h));
          } else c.visible = !1;
        }
        l.updateMatrixWorld(!0);
        for (let [c, u] of [
          [o, 4],
          [r, 5],
        ]) {
          let h = new yt(new yn(0.1, 20, 16), c);
          (h.scale.set(0.8, 1.18, 0.96),
            this.b.head.getWorldPosition(h.position),
            (h.position.y += 0.085),
            (h.position.z += 0.022),
            (h.renderOrder = u),
            (h.frustumCulled = !1),
            l.add(h),
            h.updateMatrixWorld(!0),
            this.b.head.attach(h));
        }
        (this.g.add(l),
          this.g.scale.setScalar(n),
          (this.ball = new yt(new yn(lt.ballR, 24, 16), r)),
          (this.ball.renderOrder = 5),
          t.add(this.g, this.ball),
          (this.a = new ln()),
          (this.c = new ln()),
          this.show(!1),
          (this.key = null));
      }
      show(t) {
        ((this.on = t), (this.g.visible = this.ball.visible = t));
      }
      load(t) {
        if (this.key !== t && ((this.key = t), (this.d = null), !!t))
          try {
            let e = atob(t),
              n = new Uint8Array(e.length);
            for (let s = 0; s < e.length; s++) n[s] = e.charCodeAt(s);
            ((this.d = new Int16Array(n.buffer)), (this.n = Math.floor(this.d.length / Lu)));
          } catch {
            this.d = null;
          }
      }
      at(t) {
        let e = t * $u,
          n = Math.floor(e),
          s = e - n;
        if (!this.d || t <= 0 || n >= this.n - 1) return this.show(!1);
        this.show(!0);
        let r = 0,
          o = n * Lu,
          l = o + Lu,
          a = this.d,
          c = (h) => {
            (h.set(...[0, 1, 2].map((d) => (a[o + r + d] + (a[l + r + d] - a[o + r + d]) * s) / 1e3)), (r += 3));
          },
          u = (h) => {
            (this.a.fromArray(a, o + r).normalize(),
              this.c.fromArray(a, l + r).normalize(),
              h.slerpQuaternions(this.a, this.c, s),
              (r += 4));
          };
        (c(this.g.position), u(this.g.quaternion));
        for (let h of Bp) u(this.b[h].quaternion);
        for (let h of Vp) c(this.b[h].position);
        c(this.ball.position);
      }
    };
