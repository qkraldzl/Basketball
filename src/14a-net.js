  // ---------------------------------------------------------------- 계정 없이 친구와 잇기
  // 통로를 여러 개 동시에 연다. 하나만 뚫려도 게임이 된다.
  //   1) 직접 연결(WebRTC): 가장 빠르다. 붙으면 이걸 쓴다.
  //   2) 공개 MQTT 중계 여러 곳: 서로를 찾고, 직접 연결이 막힌 망에서는 게임 신호도 나른다.
  //   3) PeerJS: 중계가 모두 막혔을 때의 예비 통로.
  // 보내는 값마다 번호를 붙여서 같은 소식이 여러 통로로 와도 가장 새 것만 받아들인다.
  // 중계로 나가는 내용은 방 번호로 만든 열쇠로 잠근다. 이름이나 계정 정보는 보내지 않는다.
  var NET = {
    brokers: [
      "wss://broker.emqx.io:8084/mqtt",
      "wss://broker.hivemq.com:8884/mqtt",
      "wss://mqtt.eclipseprojects.io:443/mqtt",
      "wss://test.mosquitto.org:8081/mqtt",
    ],
    ice: [
      { urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] },
      { urls: ["turn:eu-0.turn.peerjs.com:3478", "turn:us-0.turn.peerjs.com:3478"], username: "peerjs", credential: "peerjsp" },
    ],
    rtc: !0,
    peer: {},
  };
  // 아주 작은 MQTT 3.1.1 클라이언트 (QoS 0만)
  function mqttPipe(url, topic, onMsg, onUp) {
    let ws = null,
      buf = new Uint8Array(0),
      dead = !1,
      tries = 0,
      ping = 0,
      late = 0,
      wait = 0,
      heard = 0,
      enc = new TextEncoder(),
      str = (s) => {
        let b = enc.encode(s);
        return [b.length >> 8, b.length & 255, ...b];
      },
      pkt = (head, ...parts) => {
        let n = parts.reduce((a, b) => a + b.length, 0),
          len = [],
          x = n;
        do {
          let d = x % 128;
          x = (x - d) / 128;
          len.push(x ? d | 128 : d);
        } while (x);
        let out = new Uint8Array(1 + len.length + n);
        out[0] = head;
        out.set(len, 1);
        let o = 1 + len.length;
        for (let p of parts) {
          out.set(p, o);
          o += p.length;
        }
        return out;
      },
      send = (b) => {
        try {
          ws && ws.readyState === 1 && ws.send(b);
        } catch {}
      },
      pipe = { up: !1, score: 0, url },
      again = () => {
        dead || ((wait = setTimeout(open, Math.min(12e3, 700 * 1.7 ** tries) + Math.random() * 400)), tries++);
      },
      handle = (type, flags, b) => {
        if (type === 2) b[1] === 0 ? send(pkt(0x82, [0, 1], str(topic.sub), [0])) : ws.close();
        else if (type === 9) {
          pipe.up = !0;
          tries = 0;
          clearTimeout(late);
          onUp(pipe);
        } else if (type === 3) {
          let n = (b[0] << 8) | b[1];
          onMsg(b.subarray(2 + n + ((flags >> 1) & 3 ? 2 : 0)), pipe);
        }
      };
    function open() {
      if (dead) return;
      clearTimeout(wait);
      clearTimeout(late);
      clearInterval(ping);
      buf = new Uint8Array(0);
      let me;
      try {
        me = ws = new WebSocket(url, "mqtt");
      } catch {
        return again();
      }
      me.binaryType = "arraybuffer";
      late = setTimeout(() => pipe.up || me.close(), 9e3);
      me.onopen = () => {
        heard = Date.now();
        send(pkt(0x10, str("MQTT"), [4, 2, 0, 30], str("nc" + Ea() + Ea())));
        ping = setInterval(() => {
          send(new Uint8Array([0xc0, 0]));
          Date.now() - heard > 4e4 && me.close();
        }, 13e3);
      };
      me.onmessage = (e) => {
        if (me !== ws) return;
        heard = Date.now();
        let add = new Uint8Array(e.data),
          all = new Uint8Array(buf.length + add.length);
        all.set(buf);
        all.set(add, buf.length);
        for (;;) {
          let len = 0,
            mul = 1,
            i = 1,
            ok = !1;
          for (; i < all.length && i < 5;) {
            let d = all[i++];
            len += (d & 127) * mul;
            mul *= 128;
            if (!(d & 128)) {
              ok = !0;
              break;
            }
          }
          if (!ok || all.length < i + len) break;
          let head = all[0],
            body = all.subarray(i, i + len);
          all = all.subarray(i + len);
          handle(head >> 4, head & 15, body);
        }
        buf = all.slice();
      };
      me.onclose = me.onerror = () => {
        if (me !== ws) return;
        ws = null;
        pipe.up = !1;
        clearInterval(ping);
        clearTimeout(late);
        try {
          me.close();
        } catch {}
        again();
      };
    }
    pipe.pub = (bytes) => pipe.up && send(pkt(0x30, str(topic.pub), bytes));
    // 화면을 다시 켰을 때: 죽은 연결을 기다리지 않고 바로 새로 연다
    pipe.kick = (hard) => {
      if (dead || (pipe.up && !hard)) return;
      let old = ws;
      ws = null;
      pipe.up = !1;
      tries = 0;
      try {
        old && old.close();
      } catch {}
      open();
    };
    pipe.close = () => {
      dead = !0;
      clearTimeout(wait);
      clearTimeout(late);
      clearInterval(ping);
      try {
        ws && ws.close();
      } catch {}
    };
    open();
    return pipe;
  }
  async function freeRoom(code, t) {
    let cfg = { ...NET, ...(window.__net || {}) },
      host = t.host,
      id = "p" + Ea() + Ea(),
      enc = new TextEncoder(),
      dec = new TextDecoder(),
      sub = globalThis.crypto && crypto.subtle,
      room = "nc2-" + code,
      key = null;
    // 방 번호를 그대로 드러내지 않고, 내용도 번호를 아는 사람만 읽게 잠근다
    if (sub) {
      let raw = await sub.importKey("raw", enc.encode("neoncourt" + code), "PBKDF2", !1, ["deriveBits", "deriveKey"]),
        how = (s) => ({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode("neoncourt-2-" + s), iterations: 2e4 }),
        bits = new Uint8Array(await sub.deriveBits(how("room"), raw, 128));
      room = "nc2" + [...bits].map((b) => b.toString(16).padStart(2, "0")).join("");
      key = await sub.deriveKey(how("key"), raw, { name: "AES-GCM", length: 256 }, !1, ["encrypt", "decrypt"]);
    }
    let seal = async (o) => {
        let b = enc.encode(JSON.stringify(o));
        if (!key) return b;
        let iv = crypto.getRandomValues(new Uint8Array(12)),
          c = new Uint8Array(await sub.encrypt({ name: "AES-GCM", iv }, key, b)),
          out = new Uint8Array(12 + c.length);
        out.set(iv);
        out.set(c, 12);
        return out;
      },
      unseal = async (b) => {
        if (key) b = await sub.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12));
        return JSON.parse(dec.decode(b));
      },
      heavy = { g: 1, i: 1 },
      peers = new Map(),
      gone = new Map(),
      mine = {},
      q = 0,
      m = 0,
      dead = !1,
      born = Date.now(),
      dirty = new Set(),
      soon = 0,
      relayDirty = new Set(),
      relaySoon = 0,
      relayAt = 0,
      pipes = [],
      pj = null,
      now = () => Date.now(),
      direct = (p) => (p.dc && p.dc.readyState === "open" ? p.dc : p.pj && p.pj.open ? p.pj : null),
      pack = (keys, more) => ({ i: id, h: host ? 1 : 0, m: ++m, k: Object.fromEntries([...keys].filter((k) => mine[k]).map((k) => [k, mine[k]])), ...more }),
      light = () => Object.keys(mine).filter((k) => !heavy[k]),
      // 가장 먼저 소식을 전해 준 중계가 가장 빠른 중계다
      best = () => pipes.filter((p) => p.up).sort((a, b) => b.score - a.score)[0],
      relay = async (o, all) => {
        let b = await seal(o);
        if (all || o.m % 7 === 0) for (let p of pipes) p.pub(b);
        else best()?.pub(b);
      },
      tell = (p, o) => {
        let c = direct(p);
        if (!c) return !1;
        try {
          (c.bufferedAmount || c.bufferSize || 0) < 6e4 && c.send(JSON.stringify(o));
        } catch {
          return !1;
        }
        return !0;
      },
      lonely = () => (host ? [...peers.values()].some((p) => !direct(p)) : ![...peers.values()].some((p) => p.h && direct(p))),
      flush = () => {
        soon = 0;
        if (dead) return;
        if (dirty.size) {
          let o = pack(dirty);
          for (let p of peers.values()) (host || p.h) && tell(p, o);
          if (lonely() || !peers.size) for (let k of dirty) relayDirty.add(k);
          dirty.clear();
        }
        relayFlush();
      },
      relayFlush = () => {
        if (dead || !relayDirty.size || relaySoon) return;
        let hot = [...relayDirty].every((k) => heavy[k]),
          left = hot ? 48 - (now() - relayAt) : 0;
        if (left > 0) {
          relaySoon = setTimeout(() => {
            relaySoon = 0;
            relayFlush();
          }, left);
          return;
        }
        relayAt = now();
        let o = pack(relayDirty);
        relayDirty.clear();
        relay(o, !hot);
      },
      emit = () => dead || t.peers([...peers.values()].map((p) => ({ id: p.id, f: p.f }))),
      drop = (p) => {
        peers.delete(p.id);
        try {
          p.pc && p.pc.close();
          p.pj && p.pj.close();
        } catch {}
      },
      take = (o, via, conn) => {
        if (dead || !o || typeof o.i != "string" || o.i === id || o.i.length > 20 || (host && o.h) || (!host && !o.h)) return;
        if (gone.has(o.i) && !(o.m > gone.get(o.i))) return;
        let p = peers.get(o.i);
        if (!p) {
          if (o.x || peers.size > 11) return;
          peers.set(o.i, (p = { id: o.i, h: o.h, f: {}, q: {}, got: new Set(), n: 0, stash: {}, dialAt: 0 }));
          relay(pack(light()), !0);
          host || dial(p);
        }
        p.at = now();
        if (conn) p.pj = conn;
        let first = !p.got.has(o.m);
        if (first) {
          p.got.add(o.m);
          p.got.size > 160 && p.got.delete(p.got.values().next().value);
          if (via) for (let b of pipes) b.score = b.score * 0.94 + (b === via ? 1 : 0);
        }
        if (o.x) {
          gone.set(p.id, o.m);
          drop(p);
          emit();
          // 방장이 창을 닫으면 그 경기는 되살릴 수 없으니 오래 기다리게 하지 않는다
          host || setTimeout(() => dead || [...peers.values()].some((x) => x.h) || (stop(), t.fail("gone")), 2500);
          return;
        }
        let fresh = !1;
        for (let k in o.k || {}) {
          let v = o.k[k];
          Array.isArray(v) && !(v[0] <= p.q[k]) && ((p.q[k] = v[0]), (p.f = { ...p.f, [k]: v[1] }), (fresh = !0));
        }
        first && o.s && o.s[0] === id && signal(p, o.s[1]);
        fresh && emit();
      },
      text = (s, conn) => {
        try {
          take(JSON.parse(s), null, conn);
        } catch {}
      },
      // ---- 직접 연결(WebRTC). 손님이 걸고 방장이 받는다
      sig = (p, s) => relay({ i: id, h: host ? 1 : 0, m: ++m, s: [p.id, s] }, !0),
      wire = (p, dc) => {
        p.dc = dc;
        dc.onopen = () => {
          tell(p, pack(Object.keys(mine)));
        };
        dc.onmessage = (e) => text(e.data);
        dc.onclose = () => {
          p.dc === dc && ((p.dc = null), (p.dialAt = Math.min(p.dialAt, now() - 6e3)));
        };
      },
      fresh = (p, n) => {
        try {
          p.pc && ((p.pc.onicecandidate = null), p.pc.close());
        } catch {}
        let pc = (p.pc = new RTCPeerConnection({ iceServers: cfg.ice }));
        p.n = n;
        p.dc = null;
        p.set = !1;
        pc.onicecandidate = (e) => e.candidate && p.pc === pc && sig(p, { n, c: e.candidate.toJSON() });
        pc.onconnectionstatechange = () => {
          p.pc === pc && pc.connectionState === "failed" && ((p.dc = null), (p.dialAt = Math.min(p.dialAt, now() - 6e3)));
        };
        return pc;
      },
      dial = async (p) => {
        if (host || !cfg.rtc || !window.RTCPeerConnection || dead) return;
        p.dialAt = now();
        try {
          let n = p.n + 1,
            pc = fresh(p, n);
          wire(p, pc.createDataChannel("court", { ordered: !1, maxRetransmits: 0 }));
          await pc.setLocalDescription(await pc.createOffer());
          p.pc === pc && sig(p, { n, d: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
        } catch {}
      },
      signal = async (p, s) => {
        if (!cfg.rtc || !window.RTCPeerConnection || !s || typeof s.n != "number") return;
        try {
          if (s.d && s.d.type === "offer" && host && s.n > p.n) {
            let pc = fresh(p, s.n);
            pc.ondatachannel = (e) => wire(p, e.channel);
            await pc.setRemoteDescription(s.d);
            await pc.setLocalDescription(await pc.createAnswer());
            if (p.pc !== pc) return;
            p.set = !0;
            sig(p, { n: s.n, d: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
          } else if (s.d && s.d.type === "answer" && !host && s.n === p.n && p.pc.signalingState === "have-local-offer") {
            await p.pc.setRemoteDescription(s.d);
            p.set = !0;
          } else if (s.c) (p.stash[s.n] ||= []).push(s.c);
          if (p.set && p.stash[p.n]) for (let c of p.stash[p.n].splice(0)) p.pc.addIceCandidate(c).catch(() => {});
        } catch {}
      },
      // ---- PeerJS 예비 통로
      ring = () => {
        if (dead || pj || !window.Peer || !cfg.peer) return;
        let me,
          redo = () => {
            if (pj !== me) return;
            pj = null;
            try {
              me.destroy();
            } catch {}
            dead || setTimeout(ring, 5e3);
          },
          hook = (c) => {
            c.on("data", (d) => typeof d == "string" && text(d, c));
            c.on("open", () => {
              try {
                c.send(JSON.stringify(pack(Object.keys(mine))));
              } catch {}
            });
          };
        try {
          let o = { debug: 0, config: { iceServers: cfg.ice }, ...cfg.peer };
          me = pj = host ? new Peer(room, o) : new Peer(o);
        } catch {
          return;
        }
        me.on("connection", hook);
        me.on("open", () => host || lonely() && hook(me.connect(room, { reliable: !1, serialization: "raw" })));
        me.on("error", redo);
        me.on("disconnected", redo);
      };
    let topicH = room + "/h",
      topicA = room + "/a",
      topic = host ? { sub: topicH, pub: topicA } : { sub: topicA, pub: topicH };
    pipes = cfg.brokers.map((u) =>
      mqttPipe(
        u,
        topic,
        (b, via) => {
          let copy = b.slice();
          unseal(copy).then(
            (o) => take(o, via),
            () => {},
          );
        },
        () => Object.keys(mine).length && relay(pack(light()), !0),
      ),
    );
    if (host) ring();
    let n = 0,
      beat = setInterval(() => {
        n++;
        let at = now(),
          lost = !1,
          alone = lonely();
        for (let p of [...peers.values()]) at - p.at > 7e3 && (drop(p), (lost = !0));
        lost && emit();
        let o = pack(light());
        for (let p of peers.values()) tell(p, o);
        (alone || n % 4 === 0) && relay(pack(light()), !0);
        if (!host) {
          for (let p of peers.values()) direct(p) || (at - p.dialAt > (p.n < 3 ? 8e3 : 2e4) && dial(p));
          n >= 3 && alone && ring();
        }
        // 어느 통로도 열리지 않으면 인터넷 문제다
        at - born > 25e3 && !pipes.some((p) => p.up) && !(pj && pj.open) && !peers.size && (stop(), t.fail("net"));
      }, 1e3),
      hidAt = 0,
      wake = () => {
        if (document.visibilityState === "hidden") {
          hidAt = now();
          return;
        }
        let long = now() - hidAt > 12e3;
        hidAt = now();
        for (let p of pipes) p.kick(long);
        for (let p of peers.values()) {
          p.at = now();
          host || direct(p) || dial(p);
        }
      },
      bye = (e) => {
        if (e && e.persisted) return;
        let o = { i: id, h: host ? 1 : 0, m: ++m, x: 1 };
        for (let p of peers.values()) tell(p, o);
        relay(o, !0);
      },
      stop = () => {
        dead = !0;
        clearInterval(beat);
        clearTimeout(soon);
        clearTimeout(relaySoon);
        document.removeEventListener("visibilitychange", wake);
        removeEventListener("online", wake);
        removeEventListener("pagehide", bye);
        setTimeout(() => {
          for (let p of pipes) p.close();
          for (let p of peers.values()) drop(p);
          try {
            pj && pj.destroy();
          } catch {}
        }, 400);
      };
    document.addEventListener("visibilitychange", wake);
    addEventListener("online", wake);
    addEventListener("pagehide", bye);
    let out = {
      id,
      put(d) {
        if (dead) return;
        for (let k in d) {
          mine[k] = [++q, d[k]];
          dirty.add(k);
        }
        soon ||= setTimeout(flush, 0);
      },
      close() {
        dead || (bye(), stop());
      },
      // 지금 어떤 길로 이어졌는지 (화면 표시와 시험용)
      get how() {
        let p = [...peers.values()];
        return !p.length ? "" : p.every((x) => x.dc && x.dc.readyState === "open") ? "직접" : p.every(direct) ? "예비" : "중계";
      },
      get pipes() {
        return pipes.map((p) => [p.url, p.up, p.score]);
      },
    };
    return out;
  }
