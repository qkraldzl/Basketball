# 정면 그리기: 삼각형 번호와 무게중심 좌표까지 남긴다
from people import *
S='/tmp/claude-0/s/888754316002/scratchpad/work/'
CAM=np.array([0,1.622,1.75]); FOC=2950.0; SZ=512   # 512장 그림에서 얼굴 크기가 사진과 비슷하게
def proj(V,sz=SZ,foc=None):
    f=(foc or FOC)*sz/512; z=CAM[2]-V[:,2]; return np.stack([sz/2+f*V[:,0]/z, sz/2-f*(V[:,1]-CAM[1])/z],1),z
_f=(F<NB).all(1); HQ=F[_f]; HU=FU[_f]; _b=fit(BASE); _k=(_b[HQ][:,:,1].min(1)>1.46)&(np.abs(_b[HQ][:,:,0]).max(1)<.16); HQ=HQ[_k]; HU=HU[_k]
HT=np.concatenate([HQ[:,[0,1,2]],HQ[:,[0,2,3]]]); HTU=np.concatenate([HU[:,[0,1,2]],HU[:,[0,2,3]]])
def raster(V,sz=SZ,T=None):
    T=HT if T is None else T
    p,z=proj(V,sz); ZB=np.full((sz,sz),9e9); ID=np.full((sz,sz),-1); BC=np.zeros((sz,sz,3))
    a,b,c=p[T[:,0]],p[T[:,1]],p[T[:,2]]; ar=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0])
    for t in np.nonzero(np.abs(ar)>1e-6)[0]:
        P=p[T[t]]; x0,y0=np.maximum(np.floor(P.min(0)-.5),0).astype(int); x1,y1=np.minimum(np.ceil(P.max(0)+.5),sz).astype(int)
        if x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); A_,B_,C_=P
        w0=((B_[0]-X)*(C_[1]-Y)-(B_[1]-Y)*(C_[0]-X))/ar[t]; w1=((C_[0]-X)*(A_[1]-Y)-(C_[1]-Y)*(A_[0]-X))/ar[t]; w2=1-w0-w1
        k=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6); zz=w0*z[T[t,0]]+w1*z[T[t,1]]+w2*z[T[t,2]]; k&=zz<ZB[y0:y1,x0:x1]
        if k.any(): ZB[y0:y1,x0:x1][k]=zz[k]; ID[y0:y1,x0:x1][k]=t; BC[y0:y1,x0:x1][k]=np.stack([w0,w1,w2],-1)[k]
    return ID,BC,ZB,ar
def view(i,sz=SZ,atl=None,V=None):
    from paint import toatlas,AW,AH
    V=fit(person(i)) if V is None else V; ID,BC,ZB,_=raster(V,sz); at=np.asarray(atl if atl is not None else Image.open(S+f'at{i}.png').convert('RGB'),float)
    uv=toatlas(UV,'head'); u=(uv[HTU[ID]]*BC[...,None]).sum(-2); from scipy.ndimage import map_coordinates as mc
    im=np.stack([mc(at[...,k],[u[...,1]*AH-.5,u[...,0]*AW-.5],order=1,mode='nearest') for k in range(3)],-1)
    P=V[HT]; n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    vn=np.zeros_like(V); [np.add.at(vn,HT[:,k],n) for k in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; N=(vn[HT[ID]]*BC[...,None]).sum(-2); sh=.55+.55*np.clip(N@nrm(np.array([.3,.6,.8])),0,1); im=im*sh[...,None]; im[ID<0]=130
    # 눈알
    E_=proxy('eyes_high-poly',V)[0]
    for s in (1,-1):
        L=E_[E_[:,0]*s>0]; c=(L.max(0)+L.min(0))/2; r=(L[:,1].max()-L[:,1].min())/2; p,z=proj(c[None],sz); q=FOC*sz/512*r/z[0]; Y,X=np.mgrid[:sz,:sz]+.5; d=np.hypot(X-p[0,0],Y-p[0,1])/q; dz=c[2]+r*np.sqrt(np.clip(1-d*d,0,1)); k=(d<1)&(CAM[2]-dz<ZB)
        im[k]=205; im[k&(d<.46)]=60; im[k&(d<.2)]=15
    return np.clip(im,0,255).astype(np.uint8),ID,BC,V
if __name__=='__main__':
    import sys,pickle
    for i in map(int,sys.argv[1].split(',')):
        im,ID,BC,V=view(i); Image.fromarray(im).save(S+f'rv{i}.png'); np.savez(S+f'rv{i}.npz',ID=ID,BC=BC)
