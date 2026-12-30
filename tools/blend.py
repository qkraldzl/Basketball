"""새 얼굴(6번, 테오)을 만든다: 이미 있는 가상 인물들의 모양과 피부를 섞어 assets/에 넣는다.
쓰는 법: python3 tools/blend.py   (여러 번 돌려도 결과가 같다)"""
import json, struct, sys, os
import numpy as np
from PIL import Image, ImageFilter
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
T = {'int16': np.int16, 'uint16': np.uint16, 'uint8': np.uint8, 'int8': np.int8}
raw = open(A + '/people.bin', 'rb').read()
n = struct.unpack('<I', raw[:4])[0]
meta = json.loads(raw[4:4 + n])
arr = {k: (t, np.frombuffer(raw, T[t], l, 4 + n + o).copy()) for k, t, o, l in meta['arrays'] if k not in ('f6', 'c6', 'h6', 'b6')}
f = [arr[f'f{i}'][1].astype(float) for i in range(6)]
mean = sum(f) / 6
W = {0: .20, 3: .50, 4: .45, 2: -.10, 5: -.05}               # 디온과 레오 사이
f6 = mean + sum(w * (f[i] - mean) for i, w in W.items())
# 턱과 볼 아래를 조금 갸름하게
hx = arr['hx'][1]
P = arr['pos'][1].reshape(-1, 3)[hx] * meta['ps'] + f6.reshape(-1, 3) * meta['fs']
sm = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
k = sm(1.490, 1.535, P[:, 1]) * (1 - sm(1.575, 1.640, P[:, 1])) * sm(-.03, .03, P[:, 2])
f6 = f6.reshape(-1, 3); f6[:, 0] -= P[:, 0] * k * .085 / meta['fs']; f6 = f6.ravel()
arr['f6'] = ('int16', np.clip(np.round(f6), -32767, 32767).astype(np.int16))
# 피부: 0번과 3번의 결을 곱평균으로 섞고 살색을 옮긴다. 눈썹과 입술의 짙기는 남는다
lin = lambda v: (v / 255.) ** 2.2
srgb = lambda v: np.clip(v, 0, 1) ** (1 / 2.2) * 255
TONE = lin(np.array([186, 128, 95.]))
MIX = {0: .45, 3: .55}
cs = {i: lin(arr[f'c{i}'][1].reshape(-1, 3).astype(float)) for i in MIX}
base = {i: np.median(cs[i], 0) for i in MIX}
geo = lambda d: TONE * np.exp(sum(w * np.log(np.maximum(d[i], 1e-4) / base[i]) for i, w in MIX.items()))
arr['c6'] = ('uint8', srgb(geo(cs)).round().astype(np.uint8).ravel())
sk = {i: lin(np.asarray(Image.open(f'{A}/skin{i}.webp').convert('RGB')).astype(float)) for i in MIX}
Image.fromarray(srgb(geo(sk)).round().astype(np.uint8)).save(A + '/skin6.webp', quality=88, method=6)
# 머리카락: 0번의 곱슬을 짧게. 수염은 3번의 절반
arr['h6'] = ('uint8', np.round(arr['h0'][1] * .82).astype(np.uint8))
arr['b6'] = ('uint8', np.round(arr['b3'][1] * .5).astype(np.uint8))
h = np.asarray(Image.open(A + '/hair_len0.webp').convert('RGB')).astype(float)
h[..., 0] *= .90; h[..., 1] = np.asarray(Image.open(A + '/hair_len3.webp').convert('RGB'))[..., 1] * .5
Image.fromarray(h.round().astype(np.uint8)).save(A + '/hair_len6.webp', quality=90, method=6)
eyes = np.array(meta['eyes'][:6]); m = eyes.mean(0)
meta['eyes'] = meta['eyes'][:6] + [[round(float(v), 5) for v in m + sum(w * (eyes[i] - m) for i, w in W.items())]]
meta['bt'] = meta['bt'][:6] + [meta['bt'][0]]
out, lst = b'', []
for k, (t, v) in arr.items():
    b = v.tobytes(); lst.append([k, t, len(out), len(v)]); out += b + b'\0' * (-len(b) % 4)
meta['arrays'] = lst
j = json.dumps(meta, separators=(',', ':')).encode(); j += b' ' * (-(len(j) + 4) % 4)
open(A + '/people.bin', 'wb').write(struct.pack('<I', len(j)) + j + out)
# 눈 테두리도 같은 비율로 섞어 05-face의 EYP에 붙일 값을 보여 준다
import re
s = open(A + '/../src/05-face.js').read()
E = np.array(json.loads(re.search(r'EYP = (\[\[.*?\]\])', s).group(1))[:6], float); m = E.mean(0)
print(json.dumps([int(round(v)) for v in m + sum(w * (E[i] - m) for i, w in W.items())], separators=(',', ':')))
Z = np.array([94.0, 93.8, 92.7, 93.7, 94.8, 93.3]); print(round(Z.mean() + sum(w * (Z[i] - Z.mean()) for i, w in W.items()), 1))
