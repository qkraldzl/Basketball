import sys; sys.path.insert(0,'/tmp/claude-0/s/888754316002/scratchpad/work/mpk')
import numpy as np, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
d=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path='face_landmarker.task'),num_faces=1))
for a in sys.argv[1:]:
    im=mp.Image.create_from_file(a); r=d.detect(im)
    if not r.face_landmarks: print(a,'NONE'); continue
    L=np.array([[p.x*im.width,p.y*im.height] for p in r.face_landmarks[0]]); np.save(a[:-4]+'_lm.npy',L); print(a,L.shape,L.min(0),L.max(0))
