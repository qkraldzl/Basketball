"""실제 사진(모두 CC0: Poly Haven, ambientCG)을 게임에 넣을 크기로 줄인다. 출처는 licenses/사진-출처.md
  python3 -I tools/photos.py <aframe-enviropacks의 asset 폴더> <fitout에서 꺼낸 png 폴더> <내보낼 폴더>"""
import sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
A, F, O = sys.argv[1:4]
op = lambda p: Image.open(p).convert("RGB")
def save(im, n, q, **k):
    im.save(f"{O}/{n}.webp", quality=q, method=6, **k)
    import os
    print(n, im.size, os.path.getsize(f"{O}/{n}.webp") // 1024, "KB")
def tile(im, k=48):
    """이어 붙여도 표가 안 나게 가장자리를 반대쪽과 섞는다(원래 이어지는 사진은 그대로 둔다)"""
    return im
def flat(im, r=60):
    """큰 얼룩은 빼고 잔무늬만 남긴 밝기 그림. 가운데가 0.5"""
    from PIL import ImageFilter
    g = np.asarray(im.convert("L"), np.float32) / 255
    w = np.pad(g, r * 2, mode="wrap")
    b = np.asarray(Image.fromarray((w * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
    b = b[r * 2:-r * 2, r * 2:-r * 2]
    return np.clip(g / np.maximum(b, 0.04) * 0.5, 0, 1)
def img(a):
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
# 하늘 두 장: 지평선 위쪽 절반만
s = op(f"{A}/backstops/the_sky_is_on_fire.jpg"); w, h = s.size
e = np.asarray(s.crop((0, 0, w, h // 2)).resize((2560, 640), Image.LANCZOS), np.float32) / 255
# 사진에 찍힌 가로등을 양옆 하늘로 지운다
for l, r in ((556, 616), (2392, 2424)):
    k = np.linspace(0, 1, r - l)[None, :, None]
    e[:, l:r] = e[:, l - 8 : l].mean(1, keepdims=True) * (1 - k) + e[:, r : r + 8].mean(1, keepdims=True) * k
save(img(e), "sky_eve", 74)
s = op(f"{A}/backstops/dikhololo_night_edit.jpg"); w, h = s.size
save(s.crop((0, 0, w, h // 2)).resize((2048, 512), Image.LANCZOS), "sky_night", 74)
# 숲: 하늘을 오려 낸다. 하늘은 희고 푸른 기가 있으며 잎은 파란색이 적다
s = op(f"{A}/backstops/autumn_hockey.jpg"); w, h = s.size
x0, x1 = float(0.17), float(0.585)
c = s.crop((int(w * x0), int(h * 0.085), int(w * x1), int(h * 0.535))).resize((2304, int(2304 * 0.45 * h / (w * (x1 - x0)))), Image.LANCZOS)
a = np.asarray(c, np.float32) / 255
lo = a.min(2)
al = np.clip((0.80 - lo) / 0.28, 0, 1)
al = al ** 0.85
# 흰 하늘이 섞인 가장자리 색을 되돌린다
col = np.clip((a - (1 - al[..., None]) * 0.96) / np.maximum(al[..., None], 0.12), 0, 1)
n = al.shape[0]
al[: 6] = 0
rgba = np.dstack([col, al])
save(Image.fromarray((rgba * 255).astype(np.uint8), "RGBA"), "woods", 50, alpha_quality=55)
# 바닥과 벽
save(op(f"{F}/floor.oak_0.png"), "wood", 74)
save(op(f"{F}/wall.brick-red_0.png"), "brick", 74)
save(op(f"{F}/wall.concrete_0.png"), "conc", 72)
save(op(f"{A}/brown_planks_04_2k_jpg/brown_planks_04_diff_2k.jpg").resize((512, 512), Image.LANCZOS), "planks", 72)
save(op(f"{A}/aerial_grass_rock_2k_jpg/aerial_grass_rock_diff_2k.jpg").resize((768, 768), Image.LANCZOS), "grass", 62)
# 아스팔트 잔무늬: 빨강=굵은 돌가루 사진, 초록=얼룩과 금 사진, 파랑=솔질한 쇠
g = op(f"{A}/rock_05_2k_jpg/rock_05_diff_2k.jpg").crop((0, 0, 2048, 2048)).resize((1024, 1024), Image.LANCZOS)
c = op(f"{F}/floor.concrete_0.png").resize((1024, 1024), Image.LANCZOS)
m = op(f"{A}/Metal009_2K-JPG/Metal009_2K_Color.jpg").resize((1024, 1024), Image.LANCZOS)
save(Image.merge("RGB", [img(flat(g, 24)), img(flat(c, 90)), img(flat(m, 40) * 1.0)]), "grit", 66)
