# decode ara3d packs (CC0 MakeHuman data)
import gzip,json,struct,numpy as np
T={'Float32Array':'<f4','Int16Array':'<i2','Uint16Array':'<u2','Uint32Array':'<u4','Uint8Array':'u1','Int8Array':'i1','Int32Array':'<i4','f32':'<f4','i16':'<i2','u16':'<u2','u32':'<u4','u8':'u1','i32':'<i4','i8':'i1'}
A='/tmp/claude-0/s/888754316002/scratchpad/mh/ara3d-data/x/package/assets/'
def load(p):
    d=open(A+p,'rb').read()
    if d[:2]==b'\x1f\x8b': d=gzip.decompress(d)
    n=struct.unpack('<I',d[4:8])[0]; j=json.loads(d[8:8+n]); b=d[8+n:]
    return j['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],a['offset']) for a in j['arrays']}
def targets():
    m,a=load('targets.pack')
    r=[]
    for lo,hi in (('xlo','xhi'),('ylo','yhi'),('zlo','zhi')):
        v=(a[lo].astype(np.int64)|(a[hi].astype(np.int64)<<8)); r.append(v)
    out={}
    for k,(t,n,*q) in m['targets'].items():
        d=np.stack([np.cumsum(v[t:t+n]) for v in r],1).astype(np.uint16).astype(np.int16)
        out[k]=(np.cumsum(a['idx'][t:t+n].astype(np.int64)),d)
    return m,out
