import os
import struct,json,numpy as np
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','player.glb')
import os
if os.path.exists(os.environ['NC_WORK']+'/player_orig.glb'): G=os.environ['NC_WORK']+'/player_orig.glb'
def q2m(q):
    x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
class Glb:
    def __init__(s,p=G):
        d=open(p,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; s.j=json.loads(d[20:20+n]); s.b=d[20+n+8:]
        s.par={c:i for i,x in enumerate(s.j['nodes']) for c in x.get('children',[])}; s.name={x.get('name'):i for i,x in enumerate(s.j['nodes'])}
    def acc(s,i):
        a=s.j['accessors'][i]; v=s.j['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); t={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        return np.frombuffer(s.b,t,a['count']*k,o).reshape(-1,k)
    def world(s,n):
        i=s.name[n] if isinstance(n,str) else n; M=np.eye(4); x=s.j['nodes'][i]; M[:3,:3]=q2m(x.get('rotation',[0,0,0,1]))@np.diag(x.get('scale',[1,1,1])); M[:3,3]=x.get('translation',[0,0,0])
        return s.world(s.par[i])@M if i in s.par else M
    def mesh(s,n):
        m=[m for m in s.j['meshes'] if m['name']==n][0]['primitives'][0]; A={k:s.acc(v) for k,v in m['attributes'].items()}; A['idx']=s.acc(m['indices']).reshape(-1,3).astype(int); return A
