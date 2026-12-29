import os
from shape import *; from glb import *
G=Glb()
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
nrm=lambda v:v/np.linalg.norm(v,axis=-1,keepdims=True)
# ---- 새 뼈대: 어깨 관절을 18.2cm -> 22.4cm로 넓힌다
W={b:G.world(b)[:3,3].copy() for b in ['pelvis','spine','chest','neck','head','upArmL','loArmL','handL','fingL','upLegL','loLegL','footL']}
d=np.array([.224,1.436,-.012])-W['upArmL']
for b in ['upArmL','loArmL','handL','fingL']: W[b]+=d
W['neck']=np.array([0,1.498,-.020]); W['head']=np.array([0,1.612,.004])
fw=nrm(W['handL']-W['loArmL'])
W['fin2L']=W['fingL']+nrm(W['fingL']-W['handL'])*.050; W['twL']=W['loArmL']*.5+W['handL']*.5
GROUP={}
for b in [b['name'] for b in BM['bones']]:
    s=b[-2:] if b[-2:] in('.L','.R') else ''; n=b[:-2] if s else b; s=s[1:]
    if n in('root','pelvis','spine05'): g='pelvis'
    elif n in('spine04',): g='spine'
    elif n in('spine03','spine02','spine01','breast','clavicle','shoulder01'): g='chest'
    elif n in('neck01','neck02','neck03'): g='neck'
    elif n.startswith('upperarm'): g='upArm'+s
    elif n=='lowerarm01': g='loArm'+s
    elif n=='lowerarm02': g='tw'+s
    elif n=='wrist' or n.startswith('metacarpal') or n.startswith('finger1'): g='hand'+s
    elif n.startswith('finger'): g=('fing' if n.endswith('-1') else 'fin2')+s
    elif n.startswith('upperleg'): g='upLeg'+s
    elif n.startswith('lowerleg'): g='loLeg'+s
    elif n=='foot' or n.startswith('toe'): g='foot'+s
    else: g='head'
    GROUP[b]=g
BN=['pelvis','spine','chest','neck','head']+[b+s for s in 'LR' for b in ('upArm','loArm','tw','hand','fing','fin2','upLeg','loLeg','foot')]
def weights():
    Wt=np.zeros((len(P0),len(BN))); o=BA['wOff']; bi=np.array([BN.index(GROUP[b['name']]) for b in BM['bones']])
    for v in range(len(P0)): np.add.at(Wt[v],bi[BA['wBone'][o[v]:o[v+1]]],BA['wVal'][o[v]:o[v+1]])
    return Wt/np.maximum(Wt.sum(1,keepdims=True),1e-9)
WT=weights()
def frame(y,z):
    y=nrm(y); x=nrm(np.cross(y,z)); return np.stack([x,y,np.cross(x,y)],1)
def fit(P):
    """MH shape -> game rest pose (metres)."""
    b=P[:NB]; y0=b[:,1].min(); k=1.79/(b[:,1].max()-y0); Q=(P-[0,y0,0])*k
    J=lambda n:(joint(P,n)-[0,y0,0])*k
    out=np.zeros_like(Q)
    # torso
    hip,sh,nk=J('upperleg01.L____head'),J('upperarm01.L____head'),J('neck01____head')
    ys=[-.5,.5,hip[1],sh[1],nk[1],nk[1]+.3]; yt=[-.5+W['upLegL'][1]-hip[1],.5+W['upLegL'][1]-hip[1],W['upLegL'][1],W['upArmL'][1],W['neck'][1],W['neck'][1]+.3]
    T=Q.copy(); T[:,1]=np.interp(Q[:,1],ys,yt); fx=W['upArmL'][0]/sh[0]; hx=W['upLegL'][0]/hip[0]
    T[:,0]*=(.5+.5*hx)+(fx-(.5+.5*hx))*sm(.95,1.38,T[:,1]); T[:,2]+= (W['upArmL'][2]-sh[2])*sm(1.0,1.4,T[:,1])-.004
    X={}
    for g in ('pelvis','spine','chest'): X[g]=T
    a,b2=J('neck01____head'),J('head____head'); ta,tb=W['neck'],W['head']; kn=1.05
    R=frame(tb-ta,np.array([0,0,1.]))@frame(b2-a,np.array([0,0,1.])).T
    ax=nrm(b2-a); q=Q-a; l=q@ax; q=(q-l[:,None]*ax)*kn+l[:,None]*ax*(np.linalg.norm(tb-ta)/np.linalg.norm(b2-a)); X['neck']=ta+q@R.T
    X['head']=tb+(Q-b2)*1.035
    for s,sx in (('L',1),('R',-1)):
        m=np.array([sx,1,1]); JJ=lambda n:J(n.replace('$',s)); TW=lambda n:W[n+'L']*m
        SH,EL,WR=JJ('upperarm01.$____head'),JJ('lowerarm01.$____head'),JJ('wrist.$____head'); KN=np.mean([JJ(f'finger{i}-1.$____head') for i in (2,3,4,5)],0); K2=np.mean([JJ(f'finger{i}-2.$____head') for i in (2,3,4,5)],0)
        def seg(g,s0,s1,p0,t0,t1,q0,rad):
            R=frame(t1-t0,q0)@frame(s1-s0,p0).T; ax=nrm(s1-s0); q=Q-s0; l=q@ax; q=(q-l[:,None]*ax)*rad+l[:,None]*ax*(np.linalg.norm(t1-t0)/np.linalg.norm(s1-s0)); X[g+s]=t0+q@R.T; return R
        # 팔꿈치가 가리키는 쪽: 원본은 굽은 방향의 반대, 게임은 뒤(-z)
        ps=-(nrm(WR-EL)-nrm(SH-EL)*-1); ps=nrm(SH-EL)+nrm(WR-EL); ps=-ps
        seg('upArm',SH,EL,ps,TW('upArm'),TW('loArm'),np.array([0,0,-1.]),1.02)
        seg('loArm',EL,WR,ps,TW('loArm'),TW('hand'),np.array([0,0,-1.]),1.02)
        # 손바닥: 검지쪽 마디 - 새끼쪽 마디 축으로 법선을 구한다
        ia,ib=JJ('finger2-1.$____head'),JJ('finger5-1.$____head'); across=nrm(ia-ib); n=nrm(np.cross(KN-WR,across))*sx  # left: dir x (toward index)
        c=nrm(TW('hand')-TW('loArm')); tn=np.cross(c,[0,0,-1.])*-sx
        dt=[n]
        PALM[s]=(n,tn)
        seg('hand',WR,KN,n,TW('hand'),TW('fing'),tn,1.06)
        seg('fing',KN,K2,n,TW('fing'),TW('fin2'),tn,1.06); X['fin2'+s]=X['fing'+s]
        # 손목 비틀림 뼈의 기준 자세는 두 결과의 중간
        X['tw'+s]=None
        fa=nrm(WR-EL); po=nrm(ps-(ps@fa)*fa); pn=nrm(n-(n@fa)*fa); ang=np.arctan2(np.dot(fa,np.cross(po,pn)),po@pn); TWA[s]=ang
        ta0=nrm(np.array([0,0,-1.])-(np.array([0,0,-1.])@c)*c); tp=nrm(tn-(tn@c)*c); angt=np.arctan2(np.dot(c,np.cross(ta0,tp)),ta0@tp); dl=ang-angt; dl=(dl+np.pi)%(2*np.pi)-np.pi; TWA[s]=(ang,angt,dl)
        hp=np.cos(dl/2)*po+np.sin(dl/2)*np.cross(fa,po)
        seg('tw',EL,WR,hp,TW('loArm'),TW('hand'),np.array([0,0,-1.]),1.02)
        HI,KE,FO=JJ('upperleg01.$____head'),JJ('lowerleg01.$____head'),JJ('foot.$____head')
        seg('upLeg',HI,KE,np.array([sx*.12,0,1.]),TW('upLeg'),TW('loLeg'),np.array([0,0,1.]),1.0)
        seg('loLeg',KE,FO,np.array([sx*.12,0,1.]),TW('loLeg'),TW('foot'),np.array([0,0,1.]),1.0)
        X['foot'+s]=TW('foot')+(Q-FO)
    for i,g in enumerate(BN): out+=WT[:,i:i+1]*X[g]
    # 승모근: 목에서 어깨로 흘러내리는 산 모양. 어깨 끝(삼각근)은 둥글게 덮는다
    x,y,z=np.abs(out[:,0]),out[:,1].copy(),out[:,2]; torso=1-np.clip(sum(WT[:,BN.index(b+s)] for s in 'LR' for b in('hand','fing','fin2','loArm','tw')),0,1)
    out[:,1]+=torso*(.030*np.exp(-((x-.090)/.050)**2)*np.exp(-((z+.040)/.065)**2)*sm(1.40,1.47,y)*(1-sm(1.535,1.60,y)))
    dl=np.exp(-((x-.262)/.055)**2-((y-1.425)/.070)**2)*torso; sx_=np.sign(out[:,0]); out[:,0]+=sx_*.010*dl; out[:,1]+=.006*dl
    return out
PALM={};TWA={}
