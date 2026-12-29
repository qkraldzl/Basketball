import sys; which=sys.argv[1]
from people import *; from prev import *
import pickle,bpy,time
S='/tmp/claude-0/s/888754316002/scratchpad/work/'
SV,SQ,JV,jo,JT,P=pickle.load(open(S+'garm.pkl','rb')); f=F[(F<NB).all(1)]
hole=lambda V:np.hypot((abs(V[:,0])-.264)/.099,(np.minimum(V[:,1],1.455)-1.408)/.128)
neck=lambda V:np.sqrt((V[:,0]/.100)**2+((V[:,1]-1.545)/.125)**2+((V[:,2]-.028)/.13)**2)
if __name__=='__main__':
    s=scene(1300,900,14)
    b=mesh('body',P[:NB],f); m=b.modifiers.new('s','SUBSURF'); m.levels=1; m=b.modifiers.new('c','COLLISION'); b.collision.thickness_outer=.004; b.collision.cloth_friction=8
    if which=='jersey':
        V=JV; cut=np.minimum(hole(V),neck(V)); k=(cut>.93)&(V[:,1]>.928); T=JT[k[JT].all(1)]
        import scipy.sparse as sp; from scipy.sparse.csgraph import connected_components as cc
        lab=cc(sp.coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),(len(V),len(V))),directed=False)[1]; big=np.bincount(lab[T[:,0]]).argmax(); T=T[lab[T[:,0]]==big]; k=np.zeros(len(V),bool); k[T]=True
        rest=V.copy()
        st=V.copy(); t=1-sm(.93,1.12,V[:,1])
        st[:,1]=V[:,1]+t*.058
        # 밑단은 허리에 붙인다
        ang=np.arctan2(V[:,0],V[:,2]); br=P[:NB]; ring=br[(abs(br[:,1]-.99)<.035)&(abs(br[:,0])<.22)]; A_=np.linspace(-np.pi,np.pi,73); d=np.stack([np.sin(A_),np.cos(A_)],1); sup=(ring[:,[0,2]]@d.T).max(0); r=np.array([min((sup/np.maximum(1e-3,d@np.array([np.sin(a),np.cos(a)])))[(d@np.array([np.sin(a),np.cos(a)]))>.05]) for a in A_])
        rr=np.interp(ang,A_,r)+.002; cur=np.hypot(V[:,0],V[:,2]); q=1-sm(.935,1.02,V[:,1]); nr=cur*(1-q)+rr*q; st[:,0]*=nr/np.maximum(cur,1e-6); st[:,2]*=nr/np.maximum(cur,1e-6)
        pin=np.clip((1-sm(.930,.955,V[:,1])),0,1); top=(V[:,1]>1.478)*.25; pin=np.maximum(pin,top); mass=.22; tens,bend=12,.35
    else:
        V=SV; T=SQ; k=np.ones(len(V),bool); rest=V.copy(); st=V.copy(); pin=(V[:,1]>1.012)*1.; mass=.25; tens,bend=12,.5
    o=mesh('g',st,T,col=(.05,.05,.07),rough=.8); me=o.data
    o.shape_key_add(name='Basis'); kb=o.shape_key_add(name='rest'); rv=np.stack([rest[:,0],-rest[:,2],rest[:,1]],1); kb.data.foreach_set('co',rv.ravel()); kb.value=0
    g=o.vertex_groups.new(name='pin'); 
    for i in np.nonzero(pin>0)[0]: g.add([int(i)],float(pin[i]),'REPLACE')
    c=o.modifiers.new('cloth','CLOTH'); cs=c.settings; cs.quality=7; cs.mass=mass; cs.tension_stiffness=cs.compression_stiffness=tens; cs.shear_stiffness=6; cs.bending_stiffness=bend; cs.air_damping=2; cs.tension_damping=cs.compression_damping=8; cs.shear_damping=8; cs.vertex_group_mass='pin'; cs.pin_stiffness=1; cs.rest_shape_key=kb
    c.collision_settings.distance_min=.004; c.collision_settings.collision_quality=3; c.point_cache.frame_end=60
    t0=time.time()
    N=int(sys.argv[2]) if len(sys.argv)>2 else 40
    for fr in range(1,N+1):
        s.frame_set(fr)
        if time.time()-t0>75: print('stopped at',fr); break
    ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); W_=np.zeros(len(V)*3); ev.data.vertices.foreach_get('co',W_); W_=W_.reshape(-1,3); out=np.stack([W_[:,0],W_[:,2],-W_[:,1]],1)
    print(which,'frames',fr,'sec',round(time.time()-t0),'max move',np.abs(out-st)[k].max(),out[k].min(0),out[k].max(0)); pickle.dump((out,rest,T,k),open(S+f'sim_{which}.pkl','wb'))
