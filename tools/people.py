import os
from fit import *
from PIL import Image
TX=A+'textures/'
# 모두 지어낸 인물. race=뼈대 혼합, t=세부 변형, skin=(사진 A, 사진 B, 섞는 비율), tone=밝기/색
FOLK=[
 dict(race=dict(african=.8,caucasian=.2),skin=('young_african_male','middleage_caucasian_male',.38),tone=(1.0,.97,.94),brow=9,eye='darkbrown',hair=None,
  t={'chin/chin-width-incr':.55,'chin/chin-bones-incr':.5,'chin/chin-prominent-incr':.25,'cheek/@-cheek-bones-incr':.4,'nose/nose-width2-incr':.1,'nose/nose-scale-vert-incr':.2,'eyebrows/eyebrows-trans-forward':.35,'eyebrows/eyebrows-trans-down':.3,'mouth/mouth-lowerlip-volume-incr':.15,'head/head-square':.35,'head/head-age-incr':.25}),
 dict(race=dict(caucasian=.45,african=.35,asian=.2),skin=('young_african_male','young_caucasian_male2',.66),tone=(1.0,.98,.95),brow=12,eye='brown',hair='short02',
  t={'head/head-rectangular':.35,'chin/chin-height-incr':.35,'nose/nose-hump-incr':.35,'nose/nose-scale-depth-incr':.3,'cheek/@-cheek-inner-decr':.4,'eyes/@-eye-corner2-down':.25,'mouth/mouth-scale-horiz-incr':.3,'ears/@-ear-wing-incr':.4,'head/head-fat-decr':.5}),
 dict(race=dict(african=1.0),skin=('young_african_male','middleage_african_male',.5),tone=(.86,.84,.84),brow=1,eye='blackbrown',hair=None,
  t={'head/head-diamond':.4,'cheek/@-cheek-bones-incr':.7,'cheek/@-cheek-volume-decr':.5,'head/head-fat-decr':.7,'chin/chin-prognathism-incr':.12,'nose/nose-flaring-incr':.35,'mouth/mouth-upperlip-volume-incr':.4,'mouth/mouth-lowerlip-volume-incr':.4,'forehead/forehead-scale-vert-incr':.3}),
 dict(race=dict(african=.55,caucasian=.45),skin=('middleage_african_male','young_caucasian_male',.52),tone=(1.0,.95,.90),brow=4,eye='brown',hair=None,
  t={'head/head-oval':.4,'chin/chin-width-decr':.3,'chin/chin-cleft-incr':.35,'nose/nose-point-down':.2,'nose/nose-width1-decr':.3,'cheek/@-cheek-bones-incr':.3,'eyes/@-eye-trans-out':.15,'mouth/mouth-scale-horiz-decr':.2,'mouth/mouth-laugh-lines-in':.4,'head/head-age-incr':.35}),
 dict(race=dict(african=.95,caucasian=.05),skin=('middleage_african_male','young_caucasian_male2',.20),tone=(1.02,.97,.95),brow=8,eye='blackbrown',hair=None,
  t={'head/head-round':.3,'head/head-fat-incr':.12,'chin/chin-width-incr':.6,'chin/chin-jaw-drop-incr':.25,'neck/neck-scale-horiz-incr':.5,'nose/nose-scale-horiz-incr':.3,'nose/nose-volume-incr':.25,'eyebrows/eyebrows-trans-forward':.5,'eyes/@-eye-bag-incr':.35,'mouth/mouth-scale-horiz-incr':.25,'head/head-age-incr':.45}),
 dict(race=dict(caucasian=1.0),skin=('young_caucasian_male','middleage_caucasian_male',.5),tone=(.86,.80,.74),brow=12,eye='grey',hair='short04',
  t={'head/head-rectangular':.3,'chin/chin-prominent-incr':.35,'chin/chin-bones-incr':.4,'nose/nose-hump-incr':.25,'nose/nose-scale-vert-incr':.3,'cheek/@-cheek-inner-decr':.35,'eyebrows/eyebrows-trans-down':.45,'eyebrows/eyebrows-trans-forward':.4,'mouth/mouth-upperlip-volume-decr':.2,'head/head-fat-decr':.45,'head/head-age-incr':.2}),
 dict(race=dict(african=.9,asian=.1),skin=('young_african_male','young_asian_male',.27),tone=(1.0,.95,.93),brow=9,eye='darkbrown',hair=None,
  t={'head/head-invertedtriangular':.45,'chin/chin-width-decr':.45,'chin/chin-height-decr':.2,'head/head-fat-decr':.4,'nose/nose-scale-horiz-decr':.2,'nose/nose-point-up':.25,'mouth/mouth-cupidsbow-incr':.4,'ears/@-ear-scale-incr':.3,'forehead/forehead-scale-vert-incr':.25}),
 dict(race=dict(asian=1.0),skin=('young_asian_male','middleage_asian_male',.45),tone=(.84,.77,.69),brow=9,eye='darkbrown',hair='short03',
  t={'head/head-oval':.35,'chin/chin-width-incr':.45,'chin/chin-bones-incr':.55,'head/head-age-incr':.25,'eyebrows/eyebrows-trans-forward':.3,'cheek/@-cheek-bones-incr':.35,'nose/nose-hump-incr':.2,'nose/nose-scale-depth-incr':.25,'eyes/@-eye-epicanthus-in':.3,'eyes/@-eye-corner2-up':.25,'eyebrows/eyebrows-trans-down':.25,'head/head-fat-decr':.35,'mouth/mouth-scale-horiz-incr':.15}),
 dict(race=dict(african=.5,caucasian=.25,asian=.25),skin=('young_african_male','young_asian_male',.48),tone=(1.0,.96,.91),brow=8,eye='brown',hair='afro01',
  t={'head/head-square':.25,'head/head-fat-decr':.3,'chin/chin-prominent-decr':.15,'chin/chin-width-incr':.2,'nose/nose-curve-concave':.25,'nose/nose-width3-incr':.2,'cheek/@-cheek-volume-incr':.25,'eyes/@-eye-push1-in':.2,'eyes/@-eye-bag-incr':.25,'mouth/mouth-lowerlip-height-incr':.3,'mouth/mouth-dimples-in':.3}),
]
# 긴장을 푼 눈꺼풀: 기본 모델은 눈을 너무 크게 뜬다
SLIM={'eyes/@-eye-scale-decr':.30,'eyes/@-eye-height2-decr':.45,'eyes/@-eye-height1-decr':.25,'eyes/@-eye-push1-in':.25,'head/head-scale-horiz-decr':.22}
RELAX=[('expression/units/%s/eye-left-slit',.62),('expression/units/%s/eye-right-slit',.62)]
_m=np.clip(WT[:,BN.index('head')]+WT[:,BN.index('neck')]*sm(5.6,6.6,P0[:,1]),0,1)[:,None]
BASE=body()
def person(i,expr=()):
    f=FOLK[i]; P=P0.copy(); macro(P,f['race'],muscle=.8,weight=-.15,height=.75)
    for k,w in BODY: add(P,k,w)
    for k,w in list(SLIM.items())+list(f['t'].items()): add(P,k,w)
    dom=max(f['race'],key=f['race'].get)
    for k,w in [(k,w*(.35 if i==7 else 1)) for k,w in RELAX]+list(expr): add(P,(k%dom) if '%s' in k else k,w)
    d=P-BASE; d=d-(joint(P,'head____head')-joint(BASE,'head____head')); d=np.where(_m>0,d,0); return BASE+d*_m
def proxy(name,P):
    m,a=load('proxies/'+name+'.pack'); r=a['refs'].reshape(-1,3).astype(int); w=a['weights'].reshape(-1,3); o=a['offsets'].reshape(-1,3)
    s=np.array([abs(P[q[0]][ax]-P[q[1]][ax])/q[2] for ax,q in enumerate(m['scale'])])
    V=(P[r]*w[...,None]).sum(1)+o*s; n=a['faceSizes']; fv=a['faceVerts'].astype(int); fu=a['faceUVs'].astype(int); F_=[];U_=[]; c=0
    if len(fv)==4*len(n): F_=[f[:k] for f,k in zip(fv.reshape(-1,4),n)]; U_=[f[:k] for f,k in zip(fu.reshape(-1,4),n)]
    else:
        for k in n: F_.append(fv[c:c+k]); U_.append(fu[c:c+k]); c+=k
    return V,F_,a['uvs'].reshape(-1,2),U_
_im={}
def tex(n):
    if n not in _im: _im[n]=(np.asarray(Image.open(TX+'skin_'+n+'.jpg').convert('RGB'),np.float32)/255)
    return _im[n]
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-9,1)**(1/2.4)-.055)
def skin(i,box=None):
    a,b,t=FOLK[i]['skin']; A_,B_=lin(tex(a)),lin(tex(b))
    if box: x0,y0,x1,y1=box; A_,B_=A_[y0:y1,x0:x1],B_[y0:y1,x0:x1]
    c=np.exp(np.log(A_+.004)*(1-t)+np.log(B_+.004)*t)-.004
    return np.clip(c*np.array(FOLK[i]['tone'],np.float32),0,1)
