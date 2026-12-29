import os
from people import *
import scipy.sparse as sp
# ---------- 부위별로 촘촘함을 달리하는 세분화 (캣멀-클락). 모두 선형이라 사람마다 같은 행렬을 곱하면 된다
Wh=WT[:,BN.index('head')]; Wn=WT[:,BN.index('neck')]; hand=sum(WT[:,BN.index(b+s)] for s in 'LR' for b in('hand','fing','fin2')); foot=sum(WT[:,BN.index('foot'+s)] for s in 'LR')
BF=fit(BASE)                               # 게임 자세의 기준 몸
Q0=F[(F<NB).all(1)]; QU=FU[(F<NB).all(1)]
fy=BF[Q0][:,:,1].mean(1); fx=abs(BF[Q0][:,:,0]).mean(1); fz=BF[Q0][:,:,2].mean(1); isHand=hand[Q0].mean(1)>.6; isFoot=foot[Q0].mean(1)>.5
armw=sum(WT[:,BN.index(b+s)] for s in 'LR' for b in('upArm','loArm','tw'))[Q0].mean(1)
# 옷에 가려 절대 안 보이는 곳은 뺀다
hole=np.hypot(fx-.262,(fy-1.385)); 
keep=~((fy<.20)|((fy>.72)&(fy<1.24)&(armw<.35)&~isHand&(fx<.30)))
R_=~isHand&~isFoot
def subdivide(Q,U,R):
    n=len(P0); rows=[{i:1.} for i in range(n)]; efaces={}
    for fi,q in enumerate(Q):
        for a in range(4):
            e=(q[a],q[(a+1)%4]); efaces.setdefault((min(e),max(e)),[]).append(fi)
    fp={}; ep={}
    for fi in np.nonzero(R)[0]: fp[fi]=len(rows); rows.append({v:.25 for v in Q[fi]})
    for e,fs in efaces.items():
        r=[f for f in fs if R[f]]
        if not r: continue
        d={e[0]:.5,e[1]:.5}
        if len(r)==2:
            d={e[0]:.25,e[1]:.25}
            for f in r:
                for v in Q[f]: d[v]=d.get(v,0)+.0625
        ep[e]=len(rows); rows.append(d)
    vf={};ve={}
    for fi,q in enumerate(Q):
        for v in q: vf.setdefault(v,[]).append(fi)
    for e in efaces:
        for v in e: ve.setdefault(v,[]).append(e)
    for v,fs in vf.items():
        if all(R[f] for f in fs) and all(len(efaces[e])==2 for e in ve[v]):
            m=len(fs); d={v:(m-3)/m}
            for f in fs:
                for u in Q[f]: d[u]=d.get(u,0)+.25/m/m
            for e in ve[v]:
                for u in e: d[u]=d.get(u,0)+2*.5/m/m
            rows[v]=d
    uvs=[]; uk={}
    def uid(p):
        k=(round(p[0]*1e5),round(p[1]*1e5)); 
        if k not in uk: uk[k]=len(uvs); uvs.append(p)
        return uk[k]
    T=[];TU=[];TF=[]
    for fi,(q,u) in enumerate(zip(Q,U)):
        uv=UV[u]
        if R[fi]:
            c=(fp[fi],uid(uv.mean(0)))
            es=[(ep[(min(q[a],q[(a+1)%4]),max(q[a],q[(a+1)%4]))],uid((uv[a]+uv[(a+1)%4])/2)) for a in range(4)]
            for a in range(4):
                k=[(q[a],uid(uv[a])),es[a],c,es[a-1]]
                for t in ((0,1,2),(0,2,3)): T.append([k[x][0] for x in t]); TU.append([k[x][1] for x in t]); TF.append(fi)
        else:
            poly=[]; mid=None
            for a in range(4):
                poly.append((q[a],uid(uv[a]))); e=(min(q[a],q[(a+1)%4]),max(q[a],q[(a+1)%4]))
                if e in ep:
                    if mid is None: mid=len(poly)
                    poly.append((ep[e],uid((uv[a]+uv[(a+1)%4])/2)))
            if mid: poly=poly[mid:]+poly[:mid]
            for a in range(1,len(poly)-1): T.append([poly[0][0],poly[a][0],poly[a+1][0]]); TU.append([poly[0][1],poly[a][1],poly[a+1][1]]); TF.append(fi)
    I=[r for r,d in enumerate(rows) for _ in d]; J=[c for d in rows for c in d]; V_=[w for d in rows for w in d.values()]
    return sp.csr_matrix((V_,(I,J)),(len(rows),n)),np.array(T),np.array(TU),np.array(TF),np.array(uvs)
