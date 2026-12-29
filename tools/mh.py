import sys;sys.path.insert(0,'/tmp/claude-0/s/888754316002/scratchpad/work')
from dec import *
BM,BA=load('base.pack'); TM,TT=targets()
P0=BA['positions'].reshape(-1,3).astype(np.float64); F=BA['faceVerts'].reshape(-1,4).astype(int); FU=BA['faceUVs'].reshape(-1,4).astype(int); UV=BA['uvs'].reshape(-1,2)
REG=BA['regions']
def ap(P,k,w,sym=True):
    if k.startswith('*'): ks=[k.replace('*','l-',1) if 0 else k]
    i,d=TT[k]; np.add.at(P,i.astype(int),d*0.001*w)
def add(P,k,w):
    """k may use @ for both sides: armslegs/@-upperarm..."""
    for s in (('l','r') if '@' in k else ('',)):
        ap(P,k.replace('@',s),w)
def joint(P,n):
    return P[BM['joints'][n]].mean(0)
