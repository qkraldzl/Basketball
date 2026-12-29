import os
from people import *; import sys
from scipy.ndimage import gaussian_filter
S=os.environ['NC_WORK']+'/'; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','')
for i in range(9): Image.open(S+f'at{i}.png').save(OUT+f'skin{i}.webp',quality=84,method=6)
T=A+'textures/'; o=Image.new('RGB',(1024,256))
for k,n in enumerate(['blackbrown','darkbrown','brown','grey']):
    im=Image.open(T+f'eyes_{n}.png').convert('RGB'); a=np.asarray(im,float); s=im.size[0]; r=a[:s//2,s//2:].sum(2); r=r.copy(); yy,xx=np.mgrid[:r.shape[0],:r.shape[1]]; m=r<np.percentile(r,8 if n!='grey' else 1.2); cy,cx=yy[m].mean(),xx[m].mean()+s//2; R=s*.285; print(n,s,cx/s,cy/s); o.paste(im.crop((int(cx-R),int(cy-R),int(cx+R),int(cy+R))).resize((256,256),Image.LANCZOS),(k*256,0))
o.save(OUT+'eyes.webp',quality=86,method=6)
def alpha(src,size,out,q=80):
    im=Image.open(T+src).convert('RGBA').resize(size,Image.LANCZOS); a=im.split()[3]; Image.merge('RGB',(a,a,a)).save(OUT+out,quality=q,method=6)
alpha('eyelashes_eyelashes01.png',(512,512),'lash.webp'); 
b=[1,2,4,5,8,9,10,12]; o=Image.new('L',(512*3,512*((len(b)+2)//3)))
for k,n in enumerate(b): o.paste(Image.open(T+f'eyebrows_eyebrow{n:03d}.png').convert('RGBA').split()[3].resize((512,512)),(k%3*512,k//3*512))
o.convert('RGB').save(OUT+'brow.webp',quality=70,method=6); print('brows',b,o.size)
im=Image.open(T+'hair_short04.png').convert('RGBA').resize((512,512),Image.LANCZOS); r,g,bl,a=im.split(); Image.merge('RGB',(Image.merge('RGB',(r,g,bl)).convert('L'),a,a)).save(OUT+'hair5.webp',quality=80,method=6)
# 털 길이 그림: 빨강 = 머리, 초록 = 수염 (제곱근, 30mm = 1)
for i in range(9):
    z=np.load(S+f'len{i}.npz'); L,B=[np.sqrt(np.clip(gaussian_filter(z[k],3.2)/30,0,1)) for k in 'LB']; m=Image.merge('RGB',[Image.fromarray((q*255).astype(np.uint8)).resize((366,688),Image.LANCZOS) for q in (L,B,B*0)]); m.save(OUT+f'hair_len{i}.webp',quality=88,method=6)
import os; print({f:os.path.getsize(OUT+f) for f in sorted(os.listdir(OUT))})
