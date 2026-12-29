from people import *; from prev import *
import pickle,sys,bpy
from mathutils.bvhtree import BVHTree
S='/tmp/claude-0/s/888754316002/scratchpad/work/'
P=fit(BASE); f=F[(F<NB).all(1)]
s=scene(900,900,8); bpy.context.scene.gravity=(0,0,-9.81)
body_o=mesh('body',P[:NB],f); body_o.modifiers.new('sub','SUBSURF').levels=1
# ---------- 반바지: 골반 고리 + 다리 두 개
def ringR(y,ang,ease):
    """몸을 감싸는 볼록한 단면"""
    b=P[:NB]; armw=sum(WT[:NB,BN.index(b_+s_)] for s_ in 'LR' for b_ in('upArm','loArm','tw','hand','fing','fin2')); q=b[(abs(b[:,1]-y)<.03)&(armw<.3)]; q=q[:,[0,2]]
    dr=np.stack([np.sin(ang),np.cos(ang)],1); sup=(q@dr.T).max(0)   # support function
    return sup+ease
def shape_ring(y,ang,ease):
    A_=np.linspace(0,2*np.pi,181)[:-1]; sup=ringR(y,A_,ease); d=np.stack([np.sin(A_),np.cos(A_)],1)
    # 지지함수로 만든 볼록 도형의 각도별 반지름
    r=np.array([min((sup/np.maximum(1e-3,d@np.array([np.sin(a),np.cos(a)])))[(d@np.array([np.sin(a),np.cos(a)]))>.05]) for a in ang]); return r
M=52; K=16
WY,CY,HY=1.030,.800,.585
def shorts():
    ang=np.linspace(0,2*np.pi,2*M+1)[:-1]  # 0=앞 가운데, +x쪽으로
    V=[];Q=[]; rows=np.linspace(WY,CY,22)
    for j,y in enumerate(rows):
        t=j/21; r=shape_ring(y,ang,.004+.026*min(1,t*2.2)); 
        for a,rr in zip(ang,r): V.append((np.sin(a)*rr,y,np.cos(a)*rr))
    n=2*M
    for j in range(21):
        for i in range(n): Q.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    base=21*n; fc,bc=base,base+M      # 앞/뒤 가운데
    zf,zb=V[fc][2],V[bc][2]
    crotch=[]
    for k in range(1,K):
        t=k/K; z=zb+(zf-zb)*t; crotch.append(len(V)); V.append((0,CY-.045*np.sin(np.pi*t)**.6,z))
    for sx in (1,-1):
        half=[base+(i if sx>0 else (-i)%n) for i in range(M+1)]   # 앞 -> 바깥 -> 뒤
        loop=half+crotch                                        # 뒤 -> 앞 (안쪽)
        L=len(loop); P0_=np.array([V[i] for i in loop]); c0=P0_.mean(0)
        # 밑단: 목표 원에서 같은 각도 순서
        aa=np.concatenate([np.linspace(0,np.pi*1.12,M+1)-.06*np.pi,np.linspace(np.pi*1.06,2*np.pi-.06*np.pi,K+1)[1:-1]])
        prev=loop; NR=22
        for j in range(1,NR+1):
            t=j/NR; e=sm(0,1,t); y=CY+(HY-CY)*t; cx=.118+.010*t; rr=.106+.004*t
            tgt=np.stack([sx*(cx+np.sin(aa)*rr),np.full(L,y),-.004+np.cos(aa)*rr*1.06],1); st=P0_.copy(); st[:,1]=P0_[:,1]+(HY-CY)*t
            q=st*(1-e)+tgt*e; q[:,1]=np.where(np.arange(L)>M,P0_[:,1]+(HY-P0_[:,1])*t,y); cur=[]
            for p in q: cur.append(len(V)); V.append(tuple(p))
            for i in range(L):
                a,b,c,d=prev[i],prev[(i+1)%L],cur[(i+1)%L],cur[i]; Q.append((a,b,c,d) if sx>0 else (d,c,b,a))
            prev=cur
    return np.array(V),Q
SV,SQ=shorts()
# ---------- 상의: 예전 옷본을 새 몸에 맞춰 늘리고 소매와 목을 잘라 낸 뒤, 허리는 바지 안에 넣는다
J=G.mesh('jersey'); jo=J['POSITION'].astype(float); JV=jo.copy()
JV[:,0]*=1+(.224/.182-1)*sm(1.05,1.40,JV[:,1]); JV[:,1]+=.016*sm(1.1,1.4,JV[:,1])
ax_=np.abs(JV[:,0]); lim=.172; w_=sm(1.02,1.16,JV[:,1])*(1-sm(1.34,1.42,JV[:,1])); c_=np.where(ax_>lim,lim+(ax_-lim)*.42,ax_); JV[:,0]=np.sign(JV[:,0])*(ax_*(1-w_)+c_*w_)
_,ui,inv=np.unique((jo*1e4).round().astype(int),axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
JV=JV[ui]; jo=jo[ui]; JT=inv[J['idx']]; JT=JT[(JT[:,0]!=JT[:,1])&(JT[:,1]!=JT[:,2])&(JT[:,0]!=JT[:,2])]
pickle.dump((SV,SQ,JV,jo,JT,P),open(S+'garm.pkl','wb')); print('shorts',len(SV),len(SQ),'jersey',len(JV),len(JT))
