# 얼굴 그림(아틀라스): 민머리 피부 사진 + 머리선/페이드/수염을 한 올씩
from people import *
from scipy.ndimage import gaussian_filter as G_, map_coordinates
S='/tmp/claude-0/s/888754316002/scratchpad/work/'
AW,AH=1152,1376
# 원본 2048 그림에서의 상자(x0,y0,x1,y1)와 아틀라스 놓을 자리
HB=(1310,int((1-.8185)*2048)-3,1310+732,0); HB=(HB[0],HB[1],HB[2],HB[1]+AH)
RBOX=(int(.361*2048)-4,int((1-.197)*2048)-3); LBOX=(int(.570*2048)-4,int((1-.1965)*2048)-3); HS=(402,390)
def toatlas(uv,kind):
    p=np.stack([uv[:,0]*2048,(1-uv[:,1])*2048],1)
    if kind=='head': return np.stack([(p[:,0]-HB[0])/AW,(p[:,1]-HB[1])/AH],1)
    if kind=='R': return np.stack([(p[:,0]-RBOX[0]+744)/AW,(p[:,1]-RBOX[1])/AH],1)
    return np.stack([(p[:,0]-LBOX[0]+744)/AW,(p[:,1]-LBOX[1]+396)/AH],1)
# 픽셀마다 얼굴 위 3차원 위치
def posmap():
    BF=fit(BASE); f=(F<NB).all(1); Q,U=F[f],FU[f]; c=UV[U].mean(1); m=(c[:,0]>.641)&(c[:,0]<.995)&(c[:,1]>.149); Q,U=Q[m],U[m]
    H,W_=AH,732; M_=np.zeros((H,W_,3),np.float32); hit=np.zeros((H,W_),bool)
    px=np.stack([UV[:,0]*2048-HB[0],(1-UV[:,1])*2048-HB[1]],1)
    for q,u in zip(Q,U):
        for t in ((0,1,2),(0,2,3)):
            a,b,c_=px[u[t[0]]],px[u[t[1]]],px[u[t[2]]]; x0,y0=np.floor(np.minimum(np.minimum(a,b),c_)).astype(int)-1; x1,y1=np.ceil(np.maximum(np.maximum(a,b),c_)).astype(int)+2
            x0,y0=max(x0,0),max(y0,0); x1,y1=min(x1,W_),min(y1,H)
            if x1<=x0 or y1<=y0: continue
            X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); d=(b[1]-c_[1])*(a[0]-c_[0])+(c_[0]-b[0])*(a[1]-c_[1])
            if abs(d)<1e-9: continue
            w0=((b[1]-c_[1])*(X-c_[0])+(c_[0]-b[0])*(Y-c_[1]))/d; w1=((c_[1]-a[1])*(X-c_[0])+(a[0]-c_[0])*(Y-c_[1]))/d; w2=1-w0-w1; k=(w0>-.02)&(w1>-.02)&(w2>-.02)
            P3=BF[[q[i] for i in t]]; v=w0[...,None]*P3[0]+w1[...,None]*P3[1]+w2[...,None]*P3[2]; s=M_[y0:y1,x0:x1]; s[k]=v[k]; hit[y0:y1,x0:x1]|=k
    return M_,hit
import os
if not os.path.exists(S+'pos.npz'): m_,h_=posmap(); np.savez(S+'pos.npz',m=m_,h=h_)
_z=np.load(S+'pos.npz'); PM,HIT=_z['m'],_z['h']
from scipy.ndimage import distance_transform_edt
_i=distance_transform_edt(~HIT,return_distances=False,return_indices=True); PM=PM[_i[0],_i[1]]
X,Y,Z=PM[...,0],PM[...,1],PM[...,2]; AX=np.abs(X)
rng=np.random.default_rng(7)
noise=lambda s,seed:(lambda a:(a-a.mean())/a.std())(G_(np.random.default_rng(seed).normal(size=X.shape),s))
crop=lambda im:im[HB[1]:HB[1]+AH,HB[0]:HB[0]+732]
lum=lambda c:c@np.array([.3,.59,.11],np.float32)
# 사진에 찍힌 진짜 머리선
_a,_b=lum(lin(crop(tex('young_african_male')))),lum(lin(crop(tex('young_african_male_bare')))); HAIR0=np.clip((_b/(_a+.002)-1.15)/2.2,0,1); HAIR0=G_(HAIR0,3.0)
s_=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
from scipy.ndimage import grey_closing
HAIR0=G_(grey_closing(HAIR0,(41,41)),5.0)
HAIR0=np.maximum(HAIR0*s_(1.602,1.625,Y+.35*np.clip(.0-Z,0,.1)), s_(1.705,1.722,Y)*s_(.075,.055,Z))      # 정수리는 언제나 머리카락
_m0=HAIR0>.46; SD=G_((distance_transform_edt(_m0)-distance_transform_edt(~_m0)).astype(np.float32),2.5)   # 머리선까지의 거리(픽셀, 약 0.8mm)
# 귀에는 털이 없다
from scipy.spatial import cKDTree as _K
_e=P0.copy(); add(_e,'ears/@-ear-wing-incr',1.0); _w=np.linalg.norm(_e-P0,axis=1)[:NB]; _w=np.clip(_w/_w.max()*1.9,0,1); _q=_K(fit(BASE)[:NB]).query(PM.reshape(-1,3),k=3); EAR=(_w[_q[1]].mean(1)).reshape(X.shape).astype(np.float32); EAR=s_(.20,.5,G_(EAR,1.0))
#            top=윗머리 길이, side=옆머리, fade=[사라지는 높이, 다 차는 높이], curl, line=머리선 또렷함, beard=[턱선,콧수염,턱끝,길이mm]
HAIR=[
 dict(top=5,side=1.6,fade=(1.607,1.672),curl=1.,col='#0d0a09',beard=(1,.95,1,3.4),line=1),
 dict(top=19,side=5.5,fade=(1.600,1.655),curl=.55,col='#20140d',beard=(.55,.6,.65,1.2),line=.2),
 dict(top=2.4,side=1.0,fade=(1.612,1.69),curl=1.,col='#080606',beard=(.15,.8,1,2.0),line=1),
 dict(top=11,side=1.0,fade=(1.640,1.705),curl=.85,col='#150e0a',beard=(.35,1,1,1.7),line=1),
 dict(top=16,side=9,fade=(1.598,1.640),curl=1.,col='#0a0807',beard=(1,1,1,5.5),line=.5),
 dict(top=15,side=4.5,fade=(1.598,1.650),curl=.15,col='#2b1b11',beard=(.8,.8,.85,1.6),line=.0),
 dict(top=1.4,side=.5,fade=(1.640,1.712),curl=1.,col='#0c0908',beard=(0,.25,.1,.4),line=1),
 dict(top=20,side=3.2,fade=(1.612,1.672),curl=.0,col='#0d0b0b',beard=(0,.35,.3,.5),line=0),
 dict(top=23,side=1.2,fade=(1.650,1.700),curl=1.,col='#120c09',beard=(.5,1,.55,1.6),line=1),
]
def lengths(i):
    h=HAIR[i]; n=noise(5,31+i)*.0016+noise(1.6,51+i)*.0010
    sd=SD+h.get('low',11)*s_(.015,.06,Z)*s_(1.650,1.69,Y)
    yl=h.get('yl',1.7165)+.0035*s_(.012,.05,AX)*(1 if h['line']>.6 else 1.6)+(noise(9,61+i)*.0011*(1-.7*h['line'])); zt=h.get('zt',.047)-.010*s_(1.70,1.66,Y)+.010*s_(1.700,1.716,Y)
    an=np.maximum((Y-yl)/.0009, np.minimum((zt-Z)/.0009,(Y-1.652)/.0009)); an=np.where(Z>-.02,an,-99); k_=np.clip(.5+.5*(an-sd)/6,0,1); sd=sd*(1-k_)+an*k_+6*k_*(1-k_)   # 앞은 반듯하게, 관자놀이는 각지게
    m=np.where(h['line']>.6,s_(-.5,3.2,sd+noise(1.0,73+i)*.55),s_(-3.5,5.5,sd+noise(5,71+i)*1.3+noise(1.0,72+i)*1.2))
    f0,f1=h['fade']; f=s_(f0,f1,Y+n-.02*s_(-.02,-.07,Z)); topw=s_(1.688,1.725,Y+n)
    if h.get('card'): L=m*1.2*s_(f0-.01,f0+.03,Y)
    else: L=m*np.where(f<.999,h['side']*f**1.5+(h['top']-h['side'])*topw,h['side']+(h['top']-h['side'])*topw)
    # 앞머리 끝은 짧게
    dist=s_(0,20,sd); L=L*np.minimum(1,(.10+.90*dist)+1.2/np.maximum(L,.1)*(1-dist)*.6)
    j,mu,g,bl=h['beard']; nb=noise(7,91+i)*.0013+noise(1.0,92+i)*.0006
    yc=np.interp(Z,[-.01,.02,.055,.085,.105],[1.632,1.618,1.594,1.584,1.578])+nb; yn=np.interp(Z,[.0,.02,.06,.095],[1.575,1.560,1.545,1.529])
    jaw=s_(yc+.004,yc-.007,Y)*s_(yn-.006,yn+.016,Y+nb)*s_(-.004,.014,Z+nb*2)*s_(.004,.020,AX+Z*.0+np.clip(Z-.07,0,1)*2)
    lip=np.sqrt((AX/.0265)**2+((Y-1.5785)/np.where(Y>1.5785,.0112,.0118))**2)
    jaw=jaw*s_(1.02,1.16,lip); chin=s_(.034,.026,AX+nb)*s_(1.570,1.563,Y+nb-.004*s_(.010,.004,AX))*s_(1.527,1.534,Y)*s_(.050,.065,Z)*s_(1.0,1.12,lip)
    soul=s_(.0085,.0045,AX+nb)*s_(1.5695,1.5675,Y)*s_(1.552,1.556,Y)*(Z>.09)
    my=1.5938-3.0*np.clip(AX-.010,0,1)**2*1.0-.10*np.clip(AX-.018,0,1); mus=s_(.0070,.0028,np.abs(Y-my)+nb*.8)*s_(.0345,.0295,AX)*(Z>.085)*s_(.985,1.06,lip)*(.55+.45*s_(.001,.004,AX))
    ring=s_(.0085,.0030,np.abs(np.hypot(AX/1.0,(Y-1.5785)*1.05)-.0320)+nb)*s_(1.593,1.588,Y)*(Z>.075)*s_(1.0,1.1,lip)
    Bd=np.maximum.reduce([jaw*j,np.maximum(chin,soul)*g,mus*mu,ring*min(mu,g)*.9])
    Bd=Bd*(1-EAR); LB=G_(np.clip(Bd,0,1),3.0)*bl*np.where(mus>.3,.7,1); LB=LB*s_(.25,.95,G_(np.clip(Bd,0,1),6.0)); return L,m,LB,Bd
def paint(i):
    A_=skin(i,(HB[0],HB[1],HB[0]+732,HB[1]+AH)) if 0 else None
    a,b,t=FOLK[i]['skin']; g=lambda n:lin(crop(tex(n))); c=np.exp(np.log(g(a+'_bare')+.004)*(1-t)+np.log(g(b+'_bare')+.004)*t)-.004; c=np.clip(c*np.array(FOLK[i]['tone'],np.float32),0,1)
    # 두피가 회색으로 뜨는 것을 이마색 쪽으로 맞춘다
    fore=(AX<.03)&(np.abs(Y-1.695)<.006)&(Z>.09); fc=np.median(c[fore],0); sc=s_(.15,.5,HAIR0)[...,None]; c=c*(1-sc*.75)+fc*(c.mean(-1,keepdims=True)/max(c[HAIR0>.6].mean(),1e-4))**.5*sc*.75*.92
    L,m,LB,Bd=lengths(i); hc=lin(np.array([int(HAIR[i]['col'][k:k+2],16)/255 for k in (1,3,5)],np.float32))
    st=noise(.5,200+i)*.9+noise(1.2,210+i)*.35                       # 털 한 올 크기의 결
    def cover(Lm,D): den=D*(1-np.exp(-Lm/1.5))**.85; return np.clip(den*(1+.42*st*(1-.72*den)),0,.97)
    cv=cover(np.maximum(L,.0),m); 
    if HAIR[i].get('card'): cv=np.maximum(cv,.0)
    cb=cover(LB*1.15,np.clip(Bd*1.1,0,1)); cb=cb*.90
    k=np.maximum(cv,cb)[...,None]; 
    # 점, 잡티
    r=np.random.default_rng(500+i); fr=np.argwhere((Z>.05)&(Y>1.54)&(Y<1.72)&HIT); sp_=np.zeros(X.shape,np.float32)
    for y_,x_ in fr[r.integers(0,len(fr),9)]: sp_[y_,x_]+=r.uniform(3,12)
    sp_=np.clip(G_(sp_,1.5),0,.6)[...,None]; c=c*(1-sp_*.55)
    c=c*(1-k)+(hc*(.7+.5*np.clip(st,-1,2)[...,None]*.4))*k
    im=np.zeros((AH,AW,3),np.float32); im[:]=fc; im[:,:732]=np.clip(c,0,1)
    # 손
    full=skin(i); 
    for (bx,by),oy in ((RBOX,0),(LBOX,396)): h=full[by:by+HS[1],bx:bx+HS[0]]; im[oy:oy+h.shape[0],744:744+h.shape[1]]=h
    return im,L,LB
if __name__=='__main__':
    import sys
    for i in [int(x) for x in sys.argv[1].split(',')]:
        im,L,LB=paint(i); Image.fromarray((srgb(im)*255+.5).astype(np.uint8)).save(S+f'at{i}.png'); np.savez_compressed(S+f'len{i}.npz',L=L.astype(np.float32),B=LB.astype(np.float32)); 
