# 앞모습 사진 6장(ChatGPT가 만든 가상 인물)에 머리 모양을 맞춘다 -> port{i}.npz
import sys,re
import rend; from rend import *
from scipy.optimize import lsq_linear
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree
import people
# 1) 특징점 -> 모델 위의 자리(삼각형 + 무게중심)
def anchors():
    acc=[]
    for i in (1,3,5,8):
        z=np.load(S+f'rv{i}.npz'); L=np.load(S+f'rv{i}_lm.npy'); ID,BC=z['ID'],z['BC']; k=np.argwhere(ID>=0); t=cKDTree(k[:,::-1]+.5); d,j=t.query(L); r,c=k[j].T; acc.append((HT[ID[r,c]],BC[r,c],d))
    return acc
AC=anchors() if __name__=='__main__' else None
def lmk(V,AC): return np.mean([(V[a]*b[...,None]).sum(1) for a,b,_ in AC],0)
def head2fit(P,Pb):   # MH 좌표의 차이 -> 게임 좌표의 차이(머리)
    return P*KK
if __name__=='__main__':
    B0=people.person0(0); b=B0[:NB]; KK=1.79/(b[:,1].max()-b[:,1].min())*1.035
    keys=[k for k in TT if re.match(r'(head|chin|nose|eyebrows|eyes|mouth|cheek|forehead)/',k) and not re.search(r'age|angle|epicanthus|laugh|philtrum|dimples|cleft|bag|cupid|flaring|hump|-r-|/r-',k)]
    ks=sorted({re.sub(r'/l-','/@-',k) for k in keys}); 
    DM=[]
    for k in ks:
        Z=np.zeros_like(P0); add(Z,k,1.0); DM.append(Z)
    print('targets',len(ks))
    # 좌우 짝
    V0=fit(people.person0(0)); m0=lmk(V0,AC); mir=cKDTree(m0*[-1,1,1]).query(m0)[1]
    JW=np.array([joint(z,'head____head') for z in DM]); hm=people._m
    for i in range(6):
        Lp=np.load(S+f'pf{i}_lm.npy')*(512/509); P=people.person0(i); w=np.zeros(len(ks))
        D3=[lmk((z-j)*hm,AC)*KK for z,j in zip(DM,JW)]
        # 사진 얼굴의 가운데 선과 기울기를 바로 세운 뒤 좌우를 평균낸다
        c=Lp.mean(0); d=(Lp-Lp[mir]); d=d*np.sign(m0[:,:1]); ang=np.arctan2(d[:,1].sum(),d[:,0].sum()); R=np.array([[np.cos(ang),np.sin(ang)],[-np.sin(ang),np.cos(ang)]]); L=(Lp-c)@R.T; xm=(L[:,0]+L[mir,0]).mean()/2; L[:,0]-=xm
        Ls=(L+L[mir]*[-1,1])/2
        wt=np.ones(len(L)); 
        for it in range(4):
            V=fit(P+np.tensordot(w,np.array(DM),1)*0) if it==0 else V
            m=lmk(fit(people.person0(i)),AC)+np.tensordot(w,np.array(D3),1); p,z=proj(m); p=p-256
            f=(FOC/z)[:,None]; zc=z.mean(); J=[]
            for d3 in D3: J.append(np.stack([f[:,0]*d3[:,0]+p[:,0]*d3[:,2]/z, -f[:,0]*d3[:,1]+p[:,1]*d3[:,2]/z],1).ravel())
            pit=np.stack([p[:,0]*0+p[:,0]*(m[:,1]-1.62)/z, f[:,0]*(m[:,2]-.03)+p[:,1]*(m[:,1]-1.62)/z],1).ravel()   # 고개 숙임
            A_=np.array(J+[pit,p.ravel(),np.tile([0,1.],len(p))]).T; y=(Ls-0).ravel()- (0*p).ravel()
            # Ls = a*(p + J w' + pit*t) + ty  ->  1/a*(Ls-ty) = p + ...  (a, ty 는 앞 값으로 고정하고 번갈아 푼다)
            if it==0: a=np.ptp(Ls[:,0])/np.ptp(p[:,0]); ty=0; th=0
            tgt=(Ls-[0,ty])/a; lam=16.0; n=len(ks)
            Aa=np.array(J+[pit*1,(-tgt).ravel()*1,np.tile([0,1.],len(p))]).T; yy=(tgt-p).ravel()
            reg=np.zeros((n+1,n+3)); reg[:n,:n]=np.eye(n)*lam; reg[n,n]=200.
            r=lsq_linear(np.vstack([Aa,reg]),np.r_[yy,-lam*w,0],bounds=(np.r_[-w,-.25,-.4,-300],np.r_[1.0-w,.25,.4,300]))
            w=np.clip(w+r.x[:n],0,1); th=r.x[n]; e=r.x[n+1]; a=a/(1+e) if 1+e>0 else a; ty=ty-a*r.x[n+2]*0 - a*r.x[n+2]
        # 남은 차이는 매끈한 휨으로 메운다
        Pf=people.person0(i)+0; Z=np.tensordot(w,np.array(DM),1); jz=joint(Z,'head____head'); Pf=Pf+(Z-jz)*hm
        cz,sz_=np.cos(th),np.sin(th)
        def cam(X):
            q=X-[0,1.62,.03]; return np.stack([X[:,0],1.62+cz*q[:,1]-sz_*q[:,2],.03+sz_*q[:,1]+cz*q[:,2]],1)
        V=fit(Pf); m=lmk(V,AC); 
        for it in range(3):
            p,z=proj(cam(m)); p=p-256; 
            if it==0:
                G_=np.stack([np.r_[p[:,0],p[:,1]],np.r_[np.zeros(len(p)),np.ones(len(p))]],1); s_=np.linalg.lstsq(G_,np.r_[Ls[:,0],Ls[:,1]],rcond=None)[0]; a,ty=s_
            e=(Ls-[0,ty])/a-p; 
            if it==0: print(i,'잔차(mm)',np.round(np.hypot(*e.T).mean()*z.mean()/FOC*1000,2),'최대',np.round(np.hypot(*e.T).max()*z.mean()/FOC*1000,2),'scale',round(a,3),'pitch',round(np.degrees(th),1),'w>.3:',(w>.3).sum())
            d=np.stack([e[:,0]*z/FOC,-e[:,1]*z/FOC],1)
            pts=m[:,:2]; rb=RBFInterpolator(pts,d,kernel='thin_plate_spline',smoothing=2e-5,neighbors=None)
            hv=np.nonzero(people._m[:,0]>1e-3)[0]; H=V[hv]
            c0=np.clip(H[:,:2],pts.min(0),pts.max(0)); far=np.linalg.norm(H[:,:2]-c0,axis=1); dl=rb(c0)*np.exp(-(far/.035)**2)[:,None]*sm(-.05,.045,H[:,2])[:,None]
            Pf[hv,:2]+=dl/KK*people._m[hv]; V=fit(Pf); m=lmk(V,AC)
        p,z=proj(cam(m)); e=(Ls-[0,ty])/a-(p-256); print('   뒤',np.round(np.hypot(*e.T).mean()*z.mean()/FOC*1000,2),'mm')
        np.savez(S+f'port{i}.npz',P=Pf,a=a,ty=ty,th=th,ang=ang,c=c,xm=xm,L=L,m=m,w=w)
