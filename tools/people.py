from fit import *
from PIL import Image
TX=A+'textures/'
# 모두 지어낸 인물. race=뼈대 혼합, t=세부 변형, skin=(사진 A, 사진 B, 섞는 비율), tone=밝기/색
FOLK=[  # 제이, 말릭, 마커스, 디온, 레오, 케이
 dict(race=dict(caucasian=.5,african=.5),skin=('young_african_male','young_caucasian_male2',.66),tone=(1.0,.98,.95),brow=12,eye='brown',t={}),
 dict(race=dict(african=1.0),skin=('young_african_male','middleage_african_male',.35),tone=(1.0,.95,.93),brow=9,eye='darkbrown',t={}),
 dict(race=dict(african=1.0),skin=('middleage_african_male','young_caucasian_male2',.20),tone=(1.02,.97,.95),brow=8,eye='blackbrown',t={'neck/neck-scale-horiz-incr':.4}),
 dict(race=dict(african=.55,caucasian=.45),skin=('middleage_african_male','young_caucasian_male',.52),tone=(1.0,.95,.90),brow=4,eye='brown',t={}),
 dict(race=dict(caucasian=1.0),skin=('young_caucasian_male','middleage_caucasian_male',.5),tone=(.86,.80,.74),brow=12,eye='brown',t={}),
 dict(race=dict(african=1.0),skin=('young_african_male','middleage_african_male',.5),tone=(.86,.84,.84),brow=1,eye='blackbrown',t={}),
]
# 긴장을 푼 눈꺼풀: 기본 모델은 눈을 너무 크게 뜬다
SLIM={'eyes/@-eye-scale-decr':.30,'eyes/@-eye-height2-decr':.45,'eyes/@-eye-height1-decr':.25,'eyes/@-eye-push1-in':.25,'head/head-scale-horiz-decr':.22}
RELAX=[('expression/units/%s/eye-left-slit',.62),('expression/units/%s/eye-right-slit',.62)]
_m=np.clip(WT[:,BN.index('head')]+WT[:,BN.index('neck')]*sm(5.6,6.6,P0[:,1]),0,1)[:,None]
BASE=body()
def person0(i,expr=()):
    f=FOLK[i]; P=P0.copy(); macro(P,f['race'],muscle=.8,weight=-.15,height=.75)
    for k,w in BODY: add(P,k,w)
    for k,w in list(SLIM.items())+list(f['t'].items()): add(P,k,w)
    dom=max(f['race'],key=f['race'].get)
    for k,w in [(k,w*1) for k,w in RELAX]+list(expr): add(P,(k%dom) if '%s' in k else k,w)
    d=P-BASE; d=d-(joint(P,'head____head')-joint(BASE,'head____head')); d=np.where(_m>0,d,0); return BASE+d*_m
import os
def person(i,expr=()):
    f=S_+f'port{i}.npz'
    if not os.path.exists(f): return person0(i,expr)
    P=np.load(f)['P'].copy(); dom=max(FOLK[i]['race'],key=FOLK[i]['race'].get)
    for k,w in [('expression/units/%s/mouth-compression',.45)]+list(expr): add(P,(k%dom) if '%s' in k else k,w)
    return P
S_='/tmp/claude-0/s/888754316002/scratchpad/work/'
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
