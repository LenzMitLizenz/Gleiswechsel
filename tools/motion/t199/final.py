import sys,os,time
from main import *
a,b=int(sys.argv[1]),int(sys.argv[2]);init();t0=time.time()
for i in range(a,360,b):
    fn=f'frames/bg_{i:04d}.png'
    if os.path.exists(fn):continue
    im=frame(i/30,1080,1920,14,56,12,words=False,grain=.0075,seed=i*7+1);im.save('frames/tmp%d.png'%a,compress_level=1);os.replace('frames/tmp%d.png'%a,fn)
    print(i,round(time.time()-t0,1),flush=True)
