  // ---------------------------------------------------------------- 실제 사진
  // 모두 누구나 쓸 수 있게 공개된(CC0) 진짜 사진이다. 출처는 licenses/사진-출처.md, 줄이는 방법은 tools/photos.py
  var PHOTO = {
      woods: "@@asset:woods.webp@@",
      eve: "@@asset:sky_eve.webp@@",
      dusk: "@@asset:sky_night.webp@@",
      wood: "@@asset:wood.webp@@",
      brick: "@@asset:brick.webp@@",
      conc: "@@asset:conc.webp@@",
      planks: "@@asset:planks.webp@@",
      grass: "@@asset:grass.webp@@",
      grit: "@@asset:grit.webp@@",
    },
    photo = (n) => pic(PHOTO[n], { wrap: n === "woods" ? 1002 : 1000, flip: 1, data: n === "grit" }),
    photosReady = () => Promise.all(Object.keys(PHOTO).map((n) => photo(n).ready)),
    // 바닥 셰이더가 쓰는 사진 무늬. x=돌가루, y=얼룩과 금
    GRIT = "vec2 gritAt(vec2 P){ return vec2(texture2D(tN,P*.62).r*.62+texture2D(tN,P.yx*1.37+.31).r*.38, texture2D(tN,P*.173+.2).g*.6+texture2D(tN,P.yx*.071+.6).g*.4); }";
  // 숲 사진을 코트 둘레에 두 겹으로 세운다. a0~a1은 골대 쪽(-z)에서 잰 각도
  function woods(n, { z = 8, tint, far, a0 = 1.2, h = 1, order = 1 }) {
    for (let [R, H, K, off, y0] of [
      [37, 21 * h, far, 0.52, -2.2],
      [25.5, 17 * h, tint, 0.08, -1.05],
    ]) {
      let N = 72,
        P = [],
        U = [],
        C = [],
        I = [],
        a1 = 2 * Ye - a0,
        c = fa(K);
      for (let i = 0; i <= N; i++) {
        let a = j(a0, a1, i / N),
          e = Math.min(i, N - i) / N,
          k = a0 > 0.1 ? V(0, 0.07, e) : 1;
        for (let q = 0; q < 2; q++) {
          P.push(Math.sin(a) * R, y0 + q * H, z - Math.cos(a) * R);
          U.push(off + (a * R) / (H * 1.84), q);
          C.push(c.r, c.g, c.b, k);
        }
        i < N && I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      let g = new pe();
      g.setAttribute("position", new ae(P, 3));
      g.setAttribute("uv", new ae(U, 2));
      g.setAttribute("color", new ae(C, 4));
      g.setIndex(I);
      let m = new yt(g, new ve({ map: photo("woods"), vertexColors: !0, transparent: !0, depthWrite: !1, side: Ge, fog: !1, alphaTest: 0.02 }));
      m.frustumCulled = !1;
      m.renderOrder = order;
      n.add(m);
    }
  }
