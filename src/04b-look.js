  // ---------------------------------------------------------------- 화면 디자인
  // 글꼴 두 가지(모두 OFL), 모드 카드 그림, 선수 얼굴, 아이콘
  var FONTB = "@@asset:barlow.woff2@@",
    FONTH = "@@asset:blackhan.woff2@@",
    HEADS = "@@asset:heads.webp@@",
    HEROES = ["@@asset:hero0.webp@@", "@@asset:hero1.webp@@", "@@asset:hero2.webp@@"],
    HOT = "#ff6a2e",
    ICO = {
      go: "f:M7 4l13 8-13 8z",
      duel: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4.500 3-6.500 6.500-6.500s6.500 2 6.500 6.500M15.500 4.300a3.500 3.500 0 0 1 0 6.500M17.500 13.800c2.500.7 4 2.700 4 6.200",
      locker: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 4-7 8-7s8 2 8 7",
      map: "M12 21s7-6.500 7-11.500a7 7 0 1 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
      help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.600 2.600 0 1 1 3.600 2.400c-.8.4-1.100.8-1.100 1.700M12 16.800v.2",
      music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
      low: "M4 7h8M17 7h3M4 17h3M12 17h8M14.500 4.500v5M9.500 14.500v5",
      back: "M15 5l-7 7 7 7",
      cross: "M3 7h4l10 10h4M18 14l3 3-3 3M3 17h4l2.500-2.500M14.500 9.500L17 7h4M18 4l3 3-3 3",
      legs: "M9 3c0 6-4 9-4 18M15 3c0 6 4 9 4 18M3 13c6-4 11-4 17-1M17 9l3.500 3-4 2",
      spin: "M20 12a8 8 0 1 1-2.500-5.800M18 2v4.500h-4.500M12 9a3 3 0 1 0 3 3",
      step: "M12 6l-6 6 6 6M19 6l-6 6 6 6",
      burst: "M3 6l6 6-6 6M9 6l6 6-6 6M15 6l6 6-6 6",
      shoot: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3v18M3 12h18M5.700 5.700c3.500 3.500 3.500 9.100 0 12.600M18.300 5.700c-3.500 3.500-3.500 9.100 0 12.600",
      pass: "M4 12h15M13 6l6 6-6 6",
      steal:
        "M7 13V6.500a1.500 1.500 0 0 1 3 0V11M10 10.500v-6a1.500 1.500 0 0 1 3 0v6M13 10.500v-5a1.500 1.500 0 0 1 3 0V12M16 9.500a1.500 1.500 0 0 1 3 0V14c0 4.500-2.500 7-6.500 7-3 0-4.700-1.500-6-4L4 13.200a1.500 1.500 0 0 1 2.500-1.600L7 13",
      pick: "f:M4 7h16l-8 11z",
      slide: "M3 8h12M11 4l4 4-4 4M21 16H9M13 12l-4 4 4 4",
      hands: "M6 21V9M18 21V9M3 12V6M6 10V3M9 12V5M15 12V5M18 10V3M21 12V6M3 12c0 2 1.200 3 3 3s3-1 3-3M15 12c0 2 1.200 3 3 3s3-1 3-3",
      djump: "M12 16V4M7 9l5-5 5 5M5 20h14",
    },
    icoP = {},
    drawPic = new Map();
  ICO.more = ICO.again = ICO.resume = ICO.go;
  ICO.leave = ICO.menu = ICO.back;
  ICO.select = ICO.burst;
  async function loadLook() {
    await Promise.all(
      [
        ["NKB", FONTB],
        ["NKH", FONTH],
      ].map(async ([n, b]) => {
        try {
          let f = new FontFace(n, Ii(b).slice().buffer);
          await f.load();
          document.fonts.add(f);
        } catch {}
      }),
    );
  }
  // 화면(2D)에 그릴 그림. 아직 안 풀렸으면 null
  function pic2(b64) {
    let i = drawPic.get(b64);
    if (!i) {
      i = new Image();
      i.src = "data:image/webp;base64," + b64;
      drawPic.set(b64, i);
    }
    return i.complete && i.naturalWidth ? i : null;
  }
  function icon(g, id, x, y, s, c = "#fff", w = 2) {
    let d = ICO[id];
    if (!d) return;
    let fill = d[0] === "f",
      p = (icoP[id] ||= new Path2D(fill ? d.slice(2) : d));
    g.save();
    g.translate(x - s / 2, y - s / 2);
    g.scale(s / 24, s / 24);
    g.lineWidth = w;
    g.lineCap = g.lineJoin = "round";
    g.strokeStyle = g.fillStyle = c;
    fill ? g.fill(p) : g.stroke(p);
    g.restore();
  }
  // 선수 얼굴 사진을 네모(r = 둥근 정도) 안에
  function headshot(g, who, x, y, s, r = 0, bg = "#16243a") {
    let m = pic2(HEADS);
    g.save();
    g.beginPath();
    g.roundRect ? g.roundRect(x, y, s, s, r) : g.rect(x, y, s, s);
    g.fillStyle = bg;
    g.fill();
    g.clip();
    m && who >= 0 && g.drawImage(m, who * 176, 0, 176, 176, x, y, s, s);
    g.restore();
  }
  // 빈 곳 없이 채우기. fx, fy = 가운데로 둘 자리(0~1)
  function cover(g, m, x, y, w, h, fx = 0.5, fy = 0.5, zoom = 1) {
    let k = Math.max(w / m.naturalWidth, h / m.naturalHeight) * zoom,
      sw = w / k,
      sh = h / k;
    g.drawImage(m, tt(m.naturalWidth * fx - sw / 2, 0, m.naturalWidth - sw), tt(m.naturalHeight * fy - sh / 2, 0, m.naturalHeight - sh), sw, sh, x, y, w, h);
  }
  function grad(g, x0, y0, x1, y1, ...s) {
    let l = g.createLinearGradient(x0, y0, x1, y1);
    s.forEach(([o, c]) => l.addColorStop(o, c));
    return l;
  }
  // 대기실과 카드 뒤에 까는 그림
  function backdrop(i, n) {
    let g = i.g,
      m = pic2(HEROES[n]);
    g.fillStyle = "#040a14";
    g.fillRect(0, 0, i.w, i.h);
    if (m) {
      g.globalAlpha = 0.62;
      cover(g, m, 0, 0, i.w, i.h, 0.66, 0.3);
      g.globalAlpha = 1;
    }
    g.fillStyle = grad(g, 0, 0, 0, i.h, [0, "rgba(3,9,20,.72)"], [0.5, "rgba(3,9,20,.45)"], [1, "rgba(3,9,20,.94)"]);
    g.fillRect(0, 0, i.w, i.h);
  }
  // 기울어진 카드 모양
  function para(g, x, y, w, h, l) {
    g.beginPath();
    g.moveTo(x + l, y);
    g.lineTo(x + w + l, y);
    g.lineTo(x + w - l, y + h);
    g.lineTo(x - l, y + h);
    g.closePath();
  }
  function wordmark(i, x, y, s) {
    let k = i.k,
      g = i.g;
    for (let n = 0; n < 3; n++) i.slab(x + n * s * 0.2 * k, y - s * 0.42 * k, s * 0.12 * k, s * 0.84 * k, HOT, 1, s * 0.09);
    return i.text("네온 코트", x + s * 0.74 * k, y + 2 * k, s, { w: 900, skew: 1, plain: 1 });
  }
  var MODES = {
    duel: ["1대1", "친구와 1대1", "링크 하나로 바로 대결", "온라인", 0, 0.72, 0.3],
    trio: ["3대3", "반코트 3대3", "친구와 함께, 빈자리는 컴퓨터가", "팀전", 1, 0.7, 0.3],
    select: ["도전", "도전 다섯 가지", "별을 모으면 새 옷이 열려요", "혼자", 2, 0.7, 0.3],
    play: ["연습", "혼자 연습", "기술 53가지를 마음껏", "연습장", 3, 0.5, 0.5],
  };
  // 경기 모드 고르기: 마지막 칸은 돌아가기
  function modeCards(i, t, e) {
    let g = i.g,
      s = i.k,
      n = t.length - 1,
      tall = i.w < i.h;
    backdrop(i, 2);
    g.fillStyle = "rgba(3,9,20,.62)";
    g.fillRect(0, 0, i.w, i.h);
    wordmark(i, 70 * s, 66 * s, 44);
    i.text("경기 모드", 72 * s, 150 * s, 50, { w: 900, skew: 1, plain: 1 });
    let gap = 30 * s,
      top = 212 * s,
      cols = tall ? (n > 3 ? 2 : 1) : n,
      rows = Math.ceil(n / cols),
      w = Math.min(420 * s, (i.w - 150 * s - gap * (cols - 1)) / cols),
      h = Math.min((i.h - top - 130 * s - gap * (rows - 1)) / rows, 520 * s);
    tall && cols === 1 && (w = i.w - 150 * s);
    let x0 = (i.w - w * cols - gap * (cols - 1)) / 2;
    t.slice(0, n).forEach((q, o) => {
      let [big, ko, sub, tag, im, fx, fy] = MODES[q.id],
        on = o === e,
        x = x0 + (o % cols) * (w + gap),
        y = top + ((o / cols) | 0) * (h + gap),
        l = Math.min(16 * s, h * 0.04),
        m = pic2(im > 2 ? SKYPIC : HEROES[im]);
      g.save();
      para(g, x, y, w, h, l);
      g.fillStyle = "#0a1526";
      g.fill();
      g.save();
      g.clip();
      m && cover(g, m, x - l, y, w + 2 * l, h, fx, fy, on ? 1.05 : 1);
      g.fillStyle = grad(g, 0, y, 0, y + h, [0, "rgba(4,10,22,.05)"], [0.42, "rgba(4,10,22,.12)"], [0.74, "rgba(4,10,22,.84)"], [1, "rgba(4,10,22,.96)"]);
      g.fillRect(x - l, y, w + 2 * l, h);
      g.restore();
      para(g, x, y, w, h, l);
      g.lineWidth = (on ? 4 : 1.5) * s;
      g.strokeStyle = on ? HOT : "rgba(190,214,240,.45)";
      g.stroke();
      g.restore();
      let r = Math.min(1, h / (400 * s)),
        bx = x + 26 * s;
      i.slab(x + l * 0.5 + 2 * s, y + 26 * s * r, 104 * s, 38 * s * r, HOT, 1, 3);
      i.text(tag, x + l * 0.5 + 54 * s, y + 46 * s * r, 20 * r, { al: "center", w: 900, c: "#160d09", plain: 1 });
      i.text(big, bx, y + h - 122 * s * r, 84 * r, { w: 900, skew: 1, plain: 1 });
      i.text(ko, bx, y + h - 62 * s * r, 27 * r, { w: 900, c: "#ffd7c2", plain: 1 });
      i.text(sub, bx, y + h - 30 * s * r, 18.5 * Math.max(r, 0.8), { w: 600, c: "#c6d3e4", plain: 1 });
      i.hits.push({ id: q.id, x, y, w, h });
    });
    i.button(t[n].id, t[n].s, 70 * s, i.h - 92 * s, 240 * s, 58 * s, e === n);
  }
  // 첫 화면 아래쪽 선수 이름표
  function nameTag(i, kit, map) {
    let k = i.k,
      x = i.w > i.h ? i.w * 0.655 : i.w * 0.5,
      y = i.h - (i.w > i.h ? 62 : 118) * k,
      w = i.text(kit.name, x, y, 52, { al: "right", w: 900, skew: 1 });
    i.text("#" + kit.num, x + 16 * k, y, 60, { w: 900, skew: 1, c: HOT });
    i.w > i.h && (icon(i.g, "map", 104 * k, i.h - 40 * k, 22 * k, HOT, 2.4), i.text(map, 126 * k, i.h - 39 * k, 19, { w: 700, c: "#d9e4f2" }));
  }
