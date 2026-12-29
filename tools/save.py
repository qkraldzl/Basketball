import os
# 3부: assets/player.glb (뼈대, 옷, 신발) + assets/people.bin + assets/*.webp
import sys; sys.argv=['x','jersey']
from mesh import *; from people import FOLK; from sim import hole,neck
import pickle,json,struct
from scipy.spatial import cKDTree
S=os.environ['NC_WORK']+'/'; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','')
D=pickle.load(open(S+'built.pkl','rb')); Sm=pickle.load(open(S+'topo.pkl','rb'))[0]
from scipy.sparse import coo_matrix,diags
# ---------- GLB
j=G.j; J=[n for n in BN]; RW={b:G.world(b) for b in ['pelvis','spine','chest','neck','head']+[a+s for s in 'LR' for a in('upArm','loArm','hand','fing','upLeg','loLeg','foot')]}
PAR=dict(spine='pelvis',chest='spine',neck='chest',head='neck',pelvis=None)
for s in 'LR': PAR.update({'upArm'+s:'chest','loArm'+s:'upArm'+s,'tw'+s:'loArm'+s,'hand'+s:'loArm'+s,'fing'+s:'hand'+s,'fin2'+s:'fing'+s,'upLeg'+s:'pelvis','loLeg'+s:'upLeg'+s,'foot'+s:'loLeg'+s})
wp=lambda b:(W[b] if b in W else W[b[:-1]+'L']*np.array([-1 if b[-1]=='R' else 1,1,1]))
wr=lambda b:RW[b.replace('tw','loArm').replace('fin2','fing')][:3,:3]
def m2q(m):
    t=np.trace(m); 
    q=np.array([[0,0,0,0.]])
    K=np.array([[m[0,0]-m[1,1]-m[2,2],0,0,0],[m[0,1]+m[1,0],m[1,1]-m[0,0]-m[2,2],0,0],[m[0,2]+m[2,0],m[1,2]+m[2,1],m[2,2]-m[0,0]-m[1,1],0],[m[2,1]-m[1,2],m[0,2]-m[2,0],m[1,0]-m[0,1],t]])/3
    w,v=np.linalg.eigh(K); q=v[:,np.argmax(w)]; return q if q[3]>=0 else -q
nodes=[];ix={b:i for i,b in enumerate(J)}; IBM=[]
for b in J:
    R=wr(b); p=wp(b); q=PAR[b]; Rl,pl=(R,p) if q is None else (wr(q).T@R,wr(q).T@(p-wp(q)))
    M=np.eye(4); M[:3,:3]=R; M[:3,3]=p; IBM.append(np.linalg.inv(M).T.ravel()); nodes.append(dict(name=b,translation=[float(x) for x in pl],rotation=[float(x) for x in m2q(Rl)],children=[]))
for b in J:
    if PAR[b]: nodes[ix[PAR[b]]]['children'].append(ix[b])
for n in nodes:
    if not n['children']: del n['children']
buf=bytearray(); bv=[];ac=[]
def put(a,ct,ty,norm=False,tgt=None,mm=False):
    a=np.ascontiguousarray(a)
    while len(buf)%4: buf.append(0)
    bv.append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes,**({'target':tgt} if tgt else {}))); buf.extend(a.tobytes())
    d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a) if ty!='SCALAR' else a.size,type=ty)
    if norm: d['normalized']=True
    if mm: d['min']=[float(x) for x in a.min(0)]; d['max']=[float(x) for x in a.max(0)]
    ac.append(d); return len(ac)-1
def norms(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V)
    for k in range(3): np.add.at(N,T[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def top4(w):
    i=np.argsort(-w,1)[:,:4]; v=np.take_along_axis(w,i,1); v/=v.sum(1,keepdims=True); q=np.round(v*255).astype(int); q[:,0]+=255-q.sum(1); return i.astype(np.uint8),q.astype(np.uint8)
B=Sm@fit(BASE); BWT=np.asarray(Sm@WT); inb=np.unique(pickle.load(open(S+'topo.pkl','rb'))[1]); full=np.nonzero((np.arange(len(B))<NB))[0]; full=np.unique(np.r_[full,inb]); kt=cKDTree(B[full])
sm_=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
meshes=[];mats=[]
def addmesh(nm,V,N,T,jw,rest=None):
    a=dict(POSITION=put(V.astype('<f4'),5126,'VEC3',mm=True),NORMAL=put(N.astype('<f4'),5126,'VEC3'),JOINTS_0=put(jw[0],5121,'VEC4'),WEIGHTS_0=put(jw[1],5121,'VEC4',True))
    if rest is not None: a['_REST']=put(rest.astype('<f4'),5126,'VEC3')
    mats.append(dict(name=nm)); meshes.append(dict(name=nm,primitives=[dict(attributes=a,indices=put(T.astype('<u2').ravel(),5123,'SCALAR'),material=len(mats)-1)])); nodes.append(dict(name=nm,mesh=len(meshes)-1,skin=0))
for w in ('jersey','shorts'):
    o,r,T,k=pickle.load(open(S+f'sim_{w}.pkl','rb')); T=np.array([x for q in T for x in ((q[0],q[1],q[2]),(q[0],q[2],q[3]))]) if len(T[0])==4 else np.asarray(T)
    if w=='jersey': cut=np.minimum(hole(r),neck(r)); T=T[(cut[T]>.985).any(1)]
    # 살보다 최소 4mm 바깥
    u=np.unique(T); m=np.full(len(o),-1); m[u]=np.arange(len(u)); V,R_=o[u].astype(float).copy(),r[u].astype(float).copy(); T=m[T]; n=len(V)
    e=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); es=np.sort(e,1); ue,ce=np.unique(es,axis=0,return_counts=True); be=ue[ce==1]; bset=np.zeros(n,bool); bset[be]=1
    A1=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr(); A1.data[:]=1; A1=diags(1/np.maximum(np.asarray(A1.sum(1)).ravel(),1))@A1
    B1=coo_matrix((np.ones(len(be)*2),(np.r_[be[:,0],be[:,1]],np.r_[be[:,1],be[:,0]])),(n,n)).tocsr(); dg=np.asarray(B1.sum(1)).ravel(); B1=diags(1/np.maximum(dg,1))@B1
    for it_ in range(10):
        for lam in (.5,-.52):
            for M_ in (V,R_):
                L_=A1@M_-M_; Lb=B1@M_-M_; L_[bset]=Lb[bset]; L_[bset&(dg!=2)]=0; M_+=lam*L_
    for it_ in range(8):
        for lam in (.5,-.5): Lb=B1@V-V; Lr=B1@R_-R_; k_=bset&(dg==2); V[k_]+=lam*Lb[k_]; R_[k_]+=lam*Lr[k_]
        if it_==7:
            h_=np.stack([V[:,0],V[:,1]*0,V[:,2]-.01],1); h_/=np.maximum(np.linalg.norm(h_,axis=1,keepdims=True),1e-6)
            if w=='jersey': V-=h_*(.010*sm_(1.052,1.018,V[:,1]))[:,None]
            else: V+=h_*(.0035*sm_(.965,1.0,V[:,1]))[:,None]
    d,q=kt.query(V,k=6); wq=1/(d+.004); wq/=wq.sum(1,keepdims=True); wt=(BWT[full][q]*wq[...,None]).sum(1)
    bn=norms(B,np.concatenate([Q0[:,[0,1,2]],Q0[:,[0,2,3]]])) if 0 else None
    arm=[BN.index(b+s) for s in 'LR' for b in('upArm','loArm','tw','hand','fing','fin2')]; c=BN.index('chest')
    if w=='jersey':
        cutv=1-.55; mv=wt[:,arm]*.55; wt[:,arm]-=mv; wt[:,c]+=mv.sum(1)
        tk=np.clip((1.13-V[:,1])/.10,0,1)[:,None]; tk=tk*tk*(3-2*tk); pv=np.zeros_like(wt); pv[:,BN.index('pelvis')]=1; wt=wt*(1-tk)+pv*tk; hd=[BN.index('head')]; wt[:,c]+=wt[:,hd].sum(1); wt[:,hd]=0
    else:
        wt[:,arm]=0; ll=[BN.index('loLegL'),BN.index('loLegR')]; ul=[BN.index('upLegL'),BN.index('upLegR')]; wt[:,ul]+=wt[:,ll]*.75; wt[:,ll]*=.25
        t=np.clip((V[:,1]-.72)/.12,0,1); ww=.002+.070*t*t*(3-2*t); x=np.clip((V[:,0]/ww+1)/2,0,1); g=x*x*(3-2*x); 
        for a,b in (ul,ll): f=wt[:,a]+wt[:,b]; wt[:,a]=f*g; wt[:,b]=f*(1-g)
        top=np.clip((V[:,1]-.90)/.10,0,1)[:,None]; pv=np.zeros_like(wt); pv[:,BN.index('pelvis')]=1; wt=wt*(1-top)+pv*top
    wt/=wt.sum(1,keepdims=True)
    e=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); Ad=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr(); Ad.data[:]=1; An=diags(1/np.maximum(np.asarray(Ad.sum(1)).ravel(),1))@Ad
    for _ in range(16): wt=wt*.4+(An@wt)*.6
    print(w,n,len(T)); addmesh(w,V,norms(V,T),T,top4(wt),R_)
import bpy
def cc(V,Fq,lv=1):
    me=bpy.data.meshes.new('c'); me.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(int(x) for x in q) for q in Fq]); o=bpy.data.objects.new('c',me); bpy.context.scene.collection.objects.link(o); m=o.modifiers.new('s','SUBSURF'); m.levels=lv
    ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); W_=np.zeros(len(ev.vertices)*3); ev.vertices.foreach_get('co',W_); T_=[]
    for q in ev.polygons: v=list(q.vertices); T_+=[(v[0],v[1],v[2]),(v[0],v[2],v[3])] if len(v)==4 else [tuple(v)]
    return W_.reshape(-1,3),np.array(T_)
def bodyw(V,only,k=5):
    c=np.unique(Q0); t=cKDTree(BF[c]); d,q=t.query(V,k=k); w=1/(d+.004); w/=w.sum(1,keepdims=True); wt=(WT[c][q]*w[...,None]).sum(1); m=np.zeros(len(BN)); m[[BN.index(b+x) for b in only for x in 'LR']]=1; wt=wt*m; return wt/wt.sum(1,keepdims=True)
sm_=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# 농구화: 발에 맞는 갑피 모양에 두꺼운 중창과 발목 깃을 더한 자체 디자인
from people import proxy
V,Fq,_,_=proxy('shoes_shoes05',BF); V=np.asarray(V,float); import scipy.sparse.csgraph as cg
e=np.array([(q[i],q[(i+1)%len(q)]) for q in Fq for i in range(len(q))]); _,lab=cg.connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(V),len(V))),directed=False); big=[c for c in range(lab.max()+1) if (lab==c).sum()>400]; Fq=[q for q in Fq if lab[q[0]] in big]
u_=np.unique(np.concatenate(Fq)); m_=np.full(len(V),-1); m_[u_]=np.arange(len(u_)); V=V[u_]; Fq=[m_[q] for q in Fq]; sg=np.sign(V[:,0]); L=V.copy(); L[:,0]=np.abs(L[:,0]); zz=np.linspace(-.09,.195,24)
cx_=np.array([(lambda k:(L[k,0].max()+L[k,0].min())/2 if k.any() else np.nan)(np.abs(L[:,2]-z)<.012) for z in zz]); cx_=np.interp(zz,zz[~np.isnan(cx_)],cx_[~np.isnan(cx_)]); cxf=lambda z:np.interp(z,zz,np.convolve(np.pad(cx_,2,'edge'),np.ones(5)/5,'valid'))
L[:,1]+=.007; lx=L[:,0]-cxf(L[:,2]); 
col=sm_(.072,.112,L[:,1])*sm_(.075,.035,L[:,2]); L[:,1]+=.030*col                       # 발목 깃을 올린다
dz=L[:,2]-np.clip(L[:,2],-.045,.135); r_=np.hypot(lx,dz)+1e-6; low=sm_(.046,.026,L[:,1]); push=.0065*low; q_=np.clip(L[:,1],0,.02)/.02
lx+=lx/r_*push; L[:,2]+=dz/r_*push; und=sm_(.018,.0,L[:,1])*sm_(.012,.030,r_); lx+=lx/r_*.006*und; L[:,2]+=dz/r_*.006*und
L[:,1]=np.where(L[:,1]<.010,np.maximum(L[:,1],0)*.6,L[:,1]); L[:,2]=np.where(L[:,2]>.12,.12+(L[:,2]-.12)*1.14,L[:,2]); L[:,0]=lx+cxf(np.clip(L[:,2],-.09,.195))
V=L.copy(); V[:,0]*=sg; V2,T2=cc(V,Fq); R2=V2.copy(); R2[:,0]=np.abs(V2[:,0])-cxf(np.clip(V2[:,2],-.09,.195)); w_=bodyw(V2,('foot','loLeg')); fi=[BN.index('footL'),BN.index('footR')]; li=[BN.index('loLegL'),BN.index('loLegR')]; g=sm_(.085,.15,V2[:,1])*.55; L_=(V2[:,0]>0).astype(float); w_[:]=0; w_[:,fi[0]]=L_*(1-g); w_[:,fi[1]]=(1-L_)*(1-g); w_[:,li[0]]=L_*g; w_[:,li[1]]=(1-L_)*g
print('shoes',len(V2),len(T2),V2.min(0),V2.max(0)); addmesh('shoes',V2,norms(V2,T2),T2,top4(w_),R2)
# 양말: 다리 살을 3mm 부풀린 것
cen=BF[Q0].mean(1); k_=(cen[:,1]>.055)&(cen[:,1]<.325)&(cen[:,2]<.075); q=Q0[k_]; u_=np.unique(q); m_=np.full(len(BF),-1); m_[u_]=np.arange(len(u_)); V2,T2=cc(BF[u_],m_[q]); nn=norms(V2,T2); y=V2[:,1]; V2=V2+nn*(.0030+.0012*sm_(.262,.268,y)+.0016*np.exp(-((y-.150)/.012)**2)+.0012*np.exp(-((y-.185)/.010)**2))[:,None]
print('socks',len(V2),len(T2)); addmesh('socks',V2,norms(V2,T2),T2,top4(bodyw(V2,('foot','loLeg'))))
nodes.append(dict(name='rig',children=[0]+[i for i in range(len(J),len(nodes))])); ibm=put(np.array(IBM,'<f4'),5126,'MAT4')
js=dict(asset=dict(version='2.0',generator='neon court'),scene=0,scenes=[dict(nodes=[len(nodes)-1])],nodes=nodes,meshes=meshes,materials=mats,skins=[dict(joints=list(range(len(J))),inverseBindMatrices=ibm,skeleton=0)],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(buf))])
while len(buf)%4: buf.append(0)
t=json.dumps(js,separators=(',',':')).encode(); t+=b' '*(-len(t)%4); open(OUT+'player.glb','wb').write(struct.pack('<III',0x46546C67,2,20+len(t)+8+len(buf))+struct.pack('<II',len(t),0x4E4F534A)+t+struct.pack('<II',len(buf),0x004E4942)+bytes(buf)); print('glb',20+len(t)+8+len(buf))
# ---------- people.bin
A_=[];bb=bytearray()
def P_(nm,a,t):
    a=np.ascontiguousarray(a).astype(t); 
    while len(bb)%4: bb.append(0)
    A_.append([nm,a.dtype.name,len(bb),a.size]); bb.extend(a.tobytes())
h=D['hidx']; Bp=D['Bp']; PS=1/16000; P_('pos',np.round(Bp/PS),'i2'); P_('pi',D['pi'],'u2'); P_('uv',np.round(np.clip(D['at'],0,1)*65535),'u2'); P_('kind',D['kind'],'u1'); P_('ji',D['J4'],'u1'); P_('jw',D['W4'],'u1'); P_('ao',np.round(np.nan_to_num(D['ao'],nan=1)*255),'u1'); P_('ih',D['Ih'],'u2'); P_('il',D['Il'],'u2'); P_('hx',h,'u2')
body=np.nonzero(D['kind']!=1)[0]; P_('cx',body,'u2'); xs=[]
anyh=np.zeros(len(Bp),bool)
for i in range(6): anyh|=(D['hl'][i]>0)|(D['bl'][i]>0)
hh=np.nonzero(anyh)[0]; P_('lx',hh,'u2')
fs=max(abs(f[h]-Bp[h]).max() for f in D['faces'])/32700
for i in range(6): P_('f%d'%i,np.round((D['faces'][i][h]-Bp[h])/fs),'i2'); P_('c%d'%i,D['cols'][i][body],'u1'); P_('h%d'%i,D['hl'][i][hh],'u1'); P_('b%d'%i,D['bl'][i][hh],'u1')
es={}
def exps(tag,L):
    for n,v in zip(D['exv'],L): s=es.setdefault(n,max(abs(D['exv'][n][h]).max(),1e-6)*1.35/127); P_(tag+n,np.round(np.clip(v/s,-127,127)),'i1')
exps('e_',[v[h] for v in D['exv'].values()])
for i in range(6):
    V,ds,uv,I=D['brow'][i]; P_('brow%d'%i,np.round(V/PS),'i2'); P_('brow%dU'%i,np.round(np.clip(uv,0,1)*65535),'u2'); P_('brow%dI'%i,I,'u2'); exps('brow%d_'%i,ds)
for nm in ('lash',):
    Vs,ds,uv,I=D[nm]; P_(nm+'I',I,'u2'); P_(nm+'U',np.round(np.clip(uv,0,1)*65535),'u2'); exps(nm+'_',ds)
    for i in range(6): P_(nm+str(i),np.round(Vs[i]/PS),'i2')
meta=dict(ps=PS,fs=float(fs),es={k:float(v) for k,v in es.items()},n=len(Bp),nr=len(D['pi']),bt=[[1,2,4,5,8,9,10,12].index(f['brow']) for f in FOLK],eyes=[[round(float(x),5) for x in e] for e in D['eyes']],arrays=A_)
t=json.dumps(meta,separators=(',',':')).encode(); t+=b' '*(-len(t)%4); open(OUT+'people.bin','wb').write(struct.pack('<I',len(t))+t+bytes(bb)); print('people',4+len(t)+len(bb),'face step mm',fs*1000)
