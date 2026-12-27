import cv2,numpy as np,glob,os
os.makedirs('o',exist_ok=True)
for f in glob.glob('r/*.png'):
    n=os.path.basename(f)
    if n.startswith('lap'):continue
    a=cv2.imread(f,-1);g=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2GRAY)
    lut=np.array([np.clip(((i/255-.13)/.83),0,1)**1.05*235+14 for i in range(256)]).astype('uint8');g=cv2.LUT(g,lut)
    rng=np.random.default_rng(1);g=np.clip(g+rng.normal(0,7,g.shape),0,255).astype('uint8')
    al=a[...,3];h,w=al.shape;sh=cv2.GaussianBlur(cv2.resize(al,(w//4,h//4)),(0,0),7);M=np.float32([[1,0,0],[0,1,7]]);sh=cv2.resize(cv2.warpAffine(sh,M,(w//4,h//4)),(w,h))*.38 if not n.startswith('coin') else np.zeros((h,w))
    A=al/255.;S=sh/255.;O=A+S*(1-A);c=np.where(O>0,(g/255.*A)/np.maximum(O,1e-6),0);warm=[.95,.985,1.]
    cv2.imwrite('o/'+n,np.dstack([np.clip(c*255*k,0,255) for k in warm]+[O*255]).astype('uint8'),[cv2.IMWRITE_PNG_COMPRESSION,3])
