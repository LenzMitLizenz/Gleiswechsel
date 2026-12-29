import numpy as np,ctypes as ct,json,math,time,os
import geo,post0,figure
P=json.load(open('best.json'));G=geo.build(P,False);E1,E2,CN,CJ=[np.array(G[k],float) for k in('E1','E2','cn','cJ')];YW=P['wall']
L=ct.CDLL(os.path.abspath('librt.so'));fp=lambda a:np.ascontiguousarray(a,np.float32).ctypes.data_as(ct.POINTER(ct.c_float));ip=lambda a:np.ascontiguousarray(a,np.int32).ctypes.data_as(ct.POINTER(ct.c_int))
L.render.argtypes=[ct.c_int]*4+[ct.c_float,ct.c_int,ct.POINTER(ct.c_float),ct.c_uint32,ct.POINTER(ct.c_float),ct.POINTER(ct.c_float)]
L.haze.argtypes=[ct.c_int]*4+[ct.POINTER(ct.c_float),ct.c_uint32,ct.POINTER(ct.c_float)]
L.set_mat.argtypes=[ct.c_int,ct.POINTER(ct.c_float),ct.c_float,ct.c_float]
def lin(h):
    c=np.array([int(h[i:i+2],16)/255 for i in(1,3,5)]);return np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92)
nrm=lambda v:np.asarray(v,float)/np.linalg.norm(v)
COL={4:('#FF9A5C',.25,.5),5:('#16233F',.1,.6),6:('#F4F6FA',.4,.4),7:('#B9785A',.35,.45),8:('#141B2E',.6,.35),9:('#FFFFFF',.1,.6),0:('#3E63FF',0,1),1:('#3E63FF',0,1),2:('#FFFFFF',.7,.32),3:('#2FE264',.7,.30)}
KEY=dict(i=46000/(4*math.pi)*1.6,aim=CN+np.array([.5,1.2,-1.1]),outer=28,inner=.8,r=.11,c=(1,.965,.9))
FILL=dict(p=(5.5,-15,9),size=7,c=np.array([.86,.92,1])*2600/49/math.pi)
MIX=dict(fill=.42,bounce=.55,sculpt=16.,sb=.12,amb=.42)
LOOK=dict(haze=.00045,bump=.75,gloss=.5,amb=(.03,.05,.12))
def init():
    d=np.load('sculpt.npz');L.set_mesh(-1,len(d['v']),fp(d['v']),None,fp(d['uv']),ip(d['m']))
    from scipy.ndimage import gaussian_filter
    for k,n in enumerate(('wall','floor','sculpt')):
        a=np.load(f'bake_{n}_fill.npy').astype(np.float32)*MIX['fill']*(MIX['sculpt']*np.array([1.12,1.,.74],np.float32) if n=='sculpt' else 1)+np.load(f'bake_{n}_bounce.npy').astype(np.float32)*MIX['bounce']*(MIX['sb'] if n=='sculpt' else 1)
        if k<2:a=gaussian_filter(a,(1.6,1.6,0))
        if n=='sculpt':a=a+MIX['amb']*np.array([1.12,1.0,.80],np.float32)
        L.set_bake(k,a.shape[0],fp(a))
    r=np.random.default_rng(5);s=512;n=np.zeros((s,s))
    for o in range(1,7):
        f=2**(o+1);g=r.random((f,f));from scipy.ndimage import zoom
        n+=zoom(np.pad(g,2,mode='wrap'),s/f,order=3,mode='grid-wrap',grid_mode=True)[2*s//f:2*s//f+s,2*s//f:2*s//f+s]*.62**o
    n=(n-n.min())/(n.max()-n.min());L.set_noise(s,fp(n));mats();light()
def mats():
    for i,(c,s,r) in COL.items():L.set_mat(i,fp(lin(c) if isinstance(c,str) else np.array(c)),s,r)
def light():
    K=KEY;co=math.cos(math.radians(K['outer']));t=math.tan(math.radians(K['outer']))
    ci=math.cos(math.atan(t*(1-K['inner'])));a=nrm(K['aim']-E2)
    fpn=np.array(FILL['p'],float);n=nrm(np.array([0,1,4.])-fpn);u=nrm(np.cross(n,[0,0,1]));v=np.cross(u,n);s=FILL['size']
    dist=np.linalg.norm(fpn-CN)
    Lr=FILL['c']  # radiance
    E=Lr*s*s/dist**2   # irradiance-like at the set
    L.set_light(fp(np.array([*E2,*a,K['i'],co,ci,K['r'],*K['c'],*fpn,*(u*s),*(v*s),*E,YW,*LOOK['amb'],LOOK['haze'],LOOK['bump'],LOOK['gloss']])))
def cam(p,t,fov,roll=0,sh=0,fd=15,ap=0.,level=False):
    p=np.asarray(p,float);f=np.array([0,1,0.]) if level else nrm(np.asarray(t,float)-p);r=nrm(np.cross(f,[0,0,1]));u=np.cross(r,f);c,s=math.cos(roll),math.sin(roll);r,u=r*c+u*s,u*c-r*s
    return np.array([*p,*r,*u,*f,math.tan(math.radians(fov/2)),sh,fd,ap],np.float32)
FR=1920/170;F1=math.degrees(2*math.atan(FR/2/15));SH1=(3.30-1.7)/FR
def render(cams,w,h,s0=6,s1=24,th=.03,seed=1,depth=False):
    cams=np.atleast_2d(cams);o=np.zeros((h,w,3),np.float32);d=np.zeros((h,w),np.float32) if depth else None
    L.render(w,h,s0,s1,th,len(cams),fp(cams),seed,o.ctypes.data_as(ct.POINTER(ct.c_float)),d.ctypes.data_as(ct.POINTER(ct.c_float)) if depth else None);return (o,d) if depth else o
def haze(cams,w,h,N=28,seed=1):
    cams=np.atleast_2d(cams);o=np.zeros((h,w),np.float32);L.haze(w,h,N,len(cams),fp(cams),seed,o.ctypes.data_as(ct.POINTER(ct.c_float)));return o

def person(ts,look=None):
    for k,t in enumerate(ts):
        v,n,m=figure.pose(t,look);L.set_mesh(k,len(v),fp(v),fp(n),None,ip(m))
    L.set_np(len(ts))
