import os
# 게임용 인체 데이터 굽기 -> assets/people.bin, assets/player.glb, assets/skinN.webp
from mesh import *
import people
import pickle,json,struct,io
from scipy.spatial import cKDTree
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
S=os.environ['NC_WORK']+'/'; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','')
Sm,T,TU,TF,uvs=pickle.load(open(S+'topo.pkl','rb')); 
gar={w:pickle.load(open(S+f'sim_{w}.pkl','rb')) for w in ('jersey','shorts')}
HI=len(T)
# ---- 멀리서 쓰는 성긴 면 (같은 정점을 그대로 쓴다)
L0=[];L0U=[];uk={tuple(np.round(u*1e5).astype(int)):i for i,u in enumerate(uvs)}
for fi in np.nonzero(keep)[0]:
    q=Q0[fi]; u=[uk[tuple(np.round(UV[x]*1e5).astype(int))] for x in QU[fi]]
    for t in ((0,1,2),(0,2,3)): L0.append([q[x] for x in t]); L0U.append([u[x] for x in t])
L0,L0U=np.array(L0),np.array(L0U)
def norms(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V); 
    for k in range(3): np.add.at(N,T[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
B=Sm@BF; NB_=norms(B,T)
# ---- 옷 속 살 지우기: 살에서 바깥으로 쏜 선이 옷 안쪽에 닿고, 옷 가장자리에서 충분히 먼 곳
from sim import hole,neck
gv=[];gt=[];edge=[]
for w,(o,r,t,k) in gar.items():
    t=np.array([x for q in t for x in ((q[0],q[1],q[2]),(q[0],q[2],q[3]))]) if len(t[0])==4 else np.asarray(t)
    if w=='jersey':
        cut=np.minimum(hole(r),neck(r)); t=t[(cut[t]>1.0).all(1)]; edge.append(o[(cut>.98)&(cut<1.06)&(r[:,1]>1.1)])
    else: edge.append(o[r[:,1]<r[k][:,1].min()+.012])
    gt.append(t+sum(map(len,gv))); gv.append(o)
gv,gt=np.concatenate(gv),np.concatenate(gt); tr=BVHTree.FromPolygons(gv.tolist(),gt.tolist()); et=cKDTree(np.concatenate(edge))
foot_=np.zeros(len(B)); SOCK=.276; print('sock top',SOCK+.016)
used=np.unique(T); hid=np.zeros(len(B),bool)
for v in used:
    y=B[v,1]
    if y<SOCK and foot_[v]<.98 or y<.2: hid[v]=True; continue
    if y>1.56 or y<.56: continue
    h=tr.ray_cast(Vector(B[v]+NB_[v]*-.004),Vector(NB_[v]),.075)
    if h[0] is not None and et.query(B[v])[0]>.030: hid[v]=True
t_=~hid[T].all(1); T,TU,TF=T[t_],TU[t_],TF[t_]; t_=~hid[L0].all(1); L0,L0U=L0[t_],L0U[t_]
print('hidden',hid.sum(),'tris hi',len(T),'lo',len(L0))
# ---- 렌더 정점 = (위치, 그림 좌표) 짝
key=np.concatenate([T.ravel()*200000+TU.ravel(),L0.ravel()*200000+L0U.ravel()]); uq,inv=np.unique(key,return_inverse=True)
pos=uq//200000; uvi=uq%200000; up,pi=np.unique(pos,return_inverse=True)   # up: 고유 위치 번호
Ih=inv[:T.size].reshape(-1,3); Il=inv[T.size:].reshape(-1,3); print('render verts',len(uq),'unique',len(up))
Sp=Sm[up]; Bp=Sp@BF; Tp=pi[Ih]
wt=np.asarray(Sp@WT); 
# 어깨: 팔을 들 때 자연스럽게 말리도록 가슴-위팔 경계를 부드럽게
ed=np.concatenate([Tp[:,[0,1]],Tp[:,[1,2]],Tp[:,[2,0]]]); n=len(up); Ad=sp.coo_matrix((np.ones(len(ed)*2),(np.r_[ed[:,0],ed[:,1]],np.r_[ed[:,1],ed[:,0]])),(n,n)).tocsr(); Ad.data[:]=1; Dg=np.asarray(Ad.sum(1)).ravel(); An=sp.diags(1/np.maximum(Dg,1))@Ad
zone=np.exp(-((np.hypot(abs(Bp[:,0])-.20,Bp[:,1]-1.40))/.13)**2)[:,None]
for _ in range(10): wt=wt*(1-zone*.6)+(An@wt)*zone*.6
def top4(w):
    ix=np.argsort(-w,1)[:,:4]; v=np.take_along_axis(w,ix,1); v/=v.sum(1,keepdims=True); q=np.round(v*255).astype(int); q[:,0]+=255-q.sum(1); return ix.astype(np.uint8),q.astype(np.uint8)
J4,W4=top4(wt)
headv=(np.asarray(Sp@people._m).ravel()>1e-3); hidx=np.nonzero(headv)[0]; print('head verts',len(hidx))
# ---- 사람마다: 머리 정점, 표정
ppl=[fit(person(i)) for i in range(6)]
# ================= 2부: 표정, 그늘, 색, 머리카락 길이, 눈썹/속눈썹/눈, 저장
from paint import toatlas,AW,AH,HAIR
dq=lambda P:P[hidx]
faces=[Sp@p for p in ppl]
EXP={ # 이름: [(변형, 세기)]
 'blink':[('expression/units/%s/eye-left-closure',.86),('expression/units/%s/eye-right-closure',.86)],
 'smile':[('expression/units/%s/mouth-corner-puller',.75),('expression/units/%s/mouth-elevation',.12),('cheek/@-cheek-trans-up',.35),('expression/units/%s/eye-left-slit',.18),('expression/units/%s/eye-right-slit',.18)],
 'brow':[('expression/units/%s/eyebrows-left-down',.85),('expression/units/%s/eyebrows-right-down',.85),('expression/units/%s/nose-compression',.25),('expression/units/%s/eye-left-slit',.25),('expression/units/%s/eye-right-slit',.25)],
 'effort':[('expression/units/%s/mouth-retraction',.6),('expression/units/%s/mouth-upward-retraction',.35),('expression/units/%s/mouth-parling',.35),('expression/units/%s/nose-left-elevation',.5),('expression/units/%s/nose-right-elevation',.5),('expression/units/%s/neck-platysma',.7),('cheek/@-cheek-trans-up',.3)],
 'open':[('expression/units/%s/mouth-open',.55),('expression/units/%s/nose-left-dilatation',.5),('expression/units/%s/nose-right-dilatation',.5)]}
def expd(name):
    P=person(0); f0=fit(P); Q=P.copy()
    for k,w in EXP[name]: add(Q,(k%'african') if '%s' in k else k,w)
    return Q-P
kH=(fit(person(0))[:NB,1].max()-fit(person(0))[BF.shape[0]*0:NB,1].min())
_b=person(0)[:NB]; kk=1.79/(_b[:,1].max()-_b[:,1].min())*1.035
ex={n:expd(n)*kk for n in EXP}; exv={n:Sp@d for n,d in ex.items()}
print({n:round(float(abs(v[hidx]).max())*1000,2) for n,v in exv.items()},'mm')
# 그늘: 정점마다 반구로 선을 쏜다
nr=norms(Bp,Tp); tb=BVHTree.FromPolygons(Bp.tolist(),Tp.tolist()); rs=np.random.default_rng(3); dirs=nrm(rs.normal(size=(40,3))); ao=np.ones(len(Bp))
for v in range(len(Bp)):
    nv=nr[v]; o=Vector(Bp[v]+nv*.0012); h=0; w=0
    for d in dirs:
        c=d@nv; 
        if c<0: d=-d; c=-c
        w+=c; r=tb.ray_cast(o,Vector(d),.09)
        if r[0] is not None: h+=c*(1-r[3]/.09)**.6
    ao[v]=1-h/w if w>0 else 1
print('ao',ao.min(),ao.mean())
# 그림 좌표
u0=uvs[uvi]; isl_h=(u0[:,0]>.641)&(u0[:,0]<.995)&(u0[:,1]>.149)&(np.abs(Bp[pi][:,0])<.25); isR=(u0[:,0]>.360)&(u0[:,0]<.5555)&(u0[:,1]<.1975)&(np.abs(Bp[pi][:,0])>.5); isL=(u0[:,0]>.5695)&(u0[:,0]<.764)&(u0[:,1]<.1965)&(np.abs(Bp[pi][:,0])>.5); mouth=(u0[:,0]>.757)&(u0[:,0]<.925)&(u0[:,1]<.137)&(Bp[pi][:,1]>1.5)
at=np.zeros((len(uq),2)); at[isl_h]=toatlas(u0[isl_h],'head'); at[isR]=toatlas(u0[isR],'R'); at[isL]=toatlas(u0[isL],'L'); kind=np.where(isl_h|isR|isL,1,0); kind[mouth]=2; print('atlas',isl_h.sum(),isR.sum(),isL.sum(),'mouth',mouth.sum())
from scipy.ndimage import map_coordinates,gaussian_filter
def samp(im,uv,b): 
    H,W_=im.shape[:2]; c=[uv[:,1]*H-.5,uv[:,0]*W_-.5]; return np.stack([map_coordinates(gaussian_filter(im[...,k],b),c,order=1,mode='nearest') for k in range(im.shape[2])],1)
_cnt=np.bincount(pi,minlength=len(up)); _sm=_cnt>1
def seam(c):   # 그림 이음매에서는 배경색이 섞이므로 이웃 살색으로 덮는다
    m=np.zeros((len(up),3)); 
    for k in range(3): np.add.at(m[:,k],pi,c[:,k])
    m/=_cnt[:,None]; ok=(~_sm).astype(float); body=np.zeros(len(up),bool); body[pi[kind==0]]=1; bad=_sm&body; w=ok.copy(); v=m*w[:,None]
    for _ in range(3): v2=Ad@v; w2=np.asarray(Ad@w).ravel(); fill=bad&(w==0)&(w2>0); v[fill]=v2[fill]/w2[fill,None]; w[fill]=1
    m[bad&(w>0)]=v[bad&(w>0)]; o=c.copy(); q=kind==0; o[q]=m[pi][q]; return o
cols=[];hl=[];bl=[]
for i in range(6):
    c=samp(np.clip(skin(i)*np.load(S+f'gain{i}.npy'),0,1),np.stack([u0[:,0],1-u0[:,1]],1),5); c[mouth]=[.060,.020,.017]; c=seam(c); cols.append((np.clip(srgb(c),0,1)*255+.5).astype(np.uint8))
    z=np.load(S+f'len{i}.npz'); 
    for src,dst in ((z['L'],hl),(z['B'],bl)):
        im=np.zeros((AH,AW,1),np.float32); im[:,:732,0]=src; v=np.where(isl_h,samp(im,at,3)[:,0],0); m=np.zeros(len(up)); np.maximum.at(m,pi,v); dst.append(np.clip(m*6,0,255).astype(np.uint8))
# 붙는 조각들: 속눈썹, 눈썹, 눈
def prox(nm,ex_=True):
    Vs=[]; 
    for i in range(6):
        V,Fq,u,Uq=proxy(nm(i),ppl[i]); Vs.append(V)
    base=[proxy(nm(i),person(i))[0] for i in (0,)][0]; D=[]
    if ex_:
        for n in EXP:
            D.append((proxy(nm(0),person(0)+expd(n))[0]-base)*kk)
    kq=[(a,b) for q,uu in zip(Fq,Uq) for a,b in zip(q,uu)]; un=sorted(set(kq)); ix={k:j for j,k in enumerate(un)}
    I=[];
    for q,uu in zip(Fq,Uq):
        c=[ix[(a,b)] for a,b in zip(q,uu)]; I+=[c[0],c[1],c[2]]+([c[0],c[2],c[3]] if len(c)==4 else [])
    pv=[a for a,_ in un]; return [V[pv] for V in Vs],[d[pv] for d in D],np.array([u[b] for _,b in un]),np.array(I)

def prox1(i):   # 눈썹은 사람마다 모양도 그림 좌표도 다르다
    n_='eyebrows_eyebrow%03d'%FOLK[i]['brow']; P=person(i); V,Fq,u,Uq=proxy(n_,ppl[i]); b0=proxy(n_,P)[0]; D=[(proxy(n_,P+expd(n))[0]-b0)*kk for n in EXP]
    un=sorted({(a,b) for q,uu in zip(Fq,Uq) for a,b in zip(q,uu)}); ix={k:j for j,k in enumerate(un)}; I=[]
    for q,uu in zip(Fq,Uq):
        c=[ix[(a,b)] for a,b in zip(q,uu)]; I+=[c[0],c[1],c[2]]+([c[0],c[2],c[3]] if len(c)==4 else [])
    pv=[a for a,_ in un]; return V[pv],[d[pv] for d in D],np.array([u[b] for _,b in un]),np.array(I)
lash=prox(lambda i:'eyelashes_eyelashes01'); brow=[prox1(i) for i in range(6)]; 
eyes=[]
for i in range(6):
    V=proxy('eyes_high-poly',ppl[i])[0]; L=V[V[:,0]>0]; c=(L.max(0)+L.min(0))/2; r=(L[:,1].max()-L[:,1].min())/2; eyes.append([*c,r]); 
print('eye',np.round(eyes[0],4),np.round(eyes[4],4))
pickle.dump(dict(Bp=Bp,pi=pi,Ih=Ih,Il=Il,J4=J4,W4=W4,hidx=hidx,faces=faces,exv=exv,ao=ao,at=at,kind=kind,cols=cols,hl=hl,bl=bl,lash=lash,brow=brow,eyes=eyes,W=W,BN=BN),open(S+'built.pkl','wb'))
