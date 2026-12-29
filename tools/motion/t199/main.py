from film import *
from scipy.ndimage import gaussian_filter,zoom
from PIL import Image,ImageDraw,ImageFont
T=12.0;FPS=30;EV=-1.75;SHUT=.5/FPS
L.lit.argtypes=[ct.c_int,ct.POINTER(ct.c_float),ct.POINTER(ct.c_float)]
def q5(x):x=np.clip(x,0,1);return x*x*x*(x*(6*x-15)+10)
def sm(x):x=np.clip(x,0,1);return x*x*(3-2*x)
A0,A1,B0,B1=2.05,8.0,10.05,12.45                       # leave, arrive, go back, arrive (= 0.45)
def bez(p,u):a,b,c,d=[np.array(x,float) for x in p];v=1-u;return v**3*a+3*v*v*u*b+3*v*u*u*c+u**3*d
FWD=[E1,(-8.2,-10.0,1.4),(-14.5,8.0,4.6),E2];BCK=[E2,(-4.2,-17,18.5),(3.6,-18.6,6.0),E1]
TG=[np.array([0,YW,1.7]),np.array([1.75,1.7,5.0]),CJ+np.array([.42,0,-.95])]
def camera(t):
    t=t%T
    if t<B1-T:u=1-q5((t+T-B0)/(B1-B0));p=bez(BCK,1-u)
    elif t<A0:u=0.;p=E1
    elif t<A1:u=q5((t-A0)/(A1-A0));p=bez(FWD,u)
    elif t<B0:u=1.;p=E2
    else:u=1-q5((t-B0)/(B1-B0));p=bez(BCK,1-u)
    D=.62-1.30*sm((t+.3)/3.9) if t<A1 else .62-1.30*sm((t-T+.3)/3.9)
    p=np.asarray(p)+(1-u)**2*np.array([D,0,.10*D])+u**8*sm((t-8.3)/1.9)*np.array([.42,.10,.0])*(t<B1)
    w=1-abs(2*u-1);tg=TG[0]*(1-u)**2+2*u*(1-u)*TG[1]+u*u*TG[2]
    if u in(0.,1.):tg=TG[int(u)*2]
    sh=SH1*(1-sm(u));fov=F1*(1-u)+32.4*u+w*17
    # slow breath of the lens while the camera rests, eased at both ends and closed over the loop
    fov-=.8*sm((t-.2)/3.4)*(1-sm((t-2.8)/2.2));fov-=1.9*sm((t-7.6)/2.6)*(1-sm((t-10.2)/1.2))
    roll=math.radians(11.5)*sm(u);foc=float(np.linalg.norm(np.asarray(p)-np.array([-.1,1.6,5.0])))+.8;ap=.028+.085*w**1.5+.045*u
    return cam(p,tg,fov,roll,sh,foc,ap),u
# ---- dust in the light
rng=np.random.default_rng(11);ND=420
DP=np.stack([rng.uniform(-8,6,ND),rng.uniform(-13,4.2,ND),rng.uniform(.2,14,ND)],1);DA=rng.uniform(.1,.5,(ND,3));DF=rng.uniform(0,6.28,(ND,3));DK=rng.integers(1,3,(ND,3));DS=rng.uniform(.5,1.6,ND)**2
def dust(t,cs,w,h):
    p=(DP+DA*np.sin(2*np.pi*DK*t/T+DF)).astype(np.float32);l=np.zeros(ND,np.float32);L.lit(ND,fp(p),l.ctypes.data_as(ct.POINTER(ct.c_float)))
    o=np.zeros((h//2,w//2),np.float32);hh,ww=o.shape;K=len(cs)
    for k in range(K):
        c=cs[k];d=p-c[:3];z=d@c[9:12];ok=(z>.6)&(l>0);x=(d@c[3:6])/(z*c[12]*w/h);y=(d@c[6:9])/(z*c[12])-2*c[13];fpx=hh/2/c[12]
        px=(x+1)/2*ww;py=(1-y)/2*hh;rad=np.clip(np.abs(1/z-1/c[14])*c[15]*fpx,.0,16)+.55+.0016*fpx/z
        for i in np.nonzero(ok&(px>-20)&(px<ww+20)&(py>-20)&(py<hh+20))[0]:
            r=rad[i];a=l[i]*DS[i]*(.0042*fpx/z[i])**2*2.2;n=int(r+2);X,Y=int(px[i]),int(py[i]);x0,x1,y0,y1=max(X-n,0),min(X+n+1,ww),max(Y-n,0),min(Y+n+1,hh)
            if x0>=x1 or y0>=y1:continue
            gy,gx=np.mgrid[y0:y1,x0:x1];e=np.clip(r+.5-np.hypot(gx+.5-px[i],gy+.5-py[i]),0,1);o[y0:y1,x0:x1]+=e*a/(3.14*r*r)/K
    return zoom(o,2,order=1)
# ---- words on screen
FT='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'
LINES=[(['Absage bekommen?'],94,(11.6,14.55),(96,232)),(['Bleib nicht davor stehen.'],77,(2.75,4.8),(96,244)),(['Dein Nein ist','woanders ein Ja.'],112,(7.95,10.55),(96,250))]
def word(txt,size,track=-.03):
    f=ImageFont.truetype(FT,size*2);x=0;xs=[]
    for i,c in enumerate(txt):xs.append(x);x+=(f.getlength(txt[i:i+2])-f.getlength(txt[i+1:i+2]) if i+1<len(txt) else f.getlength(c))+track*size*2
    im=Image.new('L',(int(x)+40,int(size*2.7)),0);d=ImageDraw.Draw(im);[d.text((10+a,10),c,font=f,fill=255) for a,c in zip(xs,txt)];return im.resize((im.width//2,im.height//2),Image.LANCZOS)
WD=[[word(l,s) for l in ls] for ls,s,_,_ in LINES]
def text(im,t,sc=1.):
    for (ls,s,(a,b),(x,y)),ws in zip(LINES,WD):
        for tt in(t,t+T):
            if not a<=tt<=b:continue
            for i,wd in enumerate(ws):
                e=1-(1-np.clip((tt-a-.09*i)/.42,0,1))**3;o=min(e*1.3,1)*(1-sm((tt-b+.28)/.28));dy=int(round((1-e)*34-10*sm((tt-b+.28)/.28)))
                if o<=0:continue
                m=wd if sc==1 else wd.resize((int(wd.width*sc),int(wd.height*sc)),Image.LANCZOS);X,Y=int((x-6)*sc),int((y+i*s*1.05+dy)*sc)
                sh=Image.new('L',(m.width+80,m.height+80),0);sh.paste(m,(40,40));sh=Image.fromarray(np.clip(gaussian_filter(np.asarray(sh,np.float32),14*sc)*.9,0,255).astype(np.uint8))
                im.paste((10,22,70),(X-40,Y-34),sh.point(lambda v:int(v*o*.38)));im.paste((255,255,255),(X,Y),m.point(lambda v:int(v*o)))
    return im
def frame(t,w=1080,h=1920,s0=14,s1=44,K=12,words=True,grain=.009,seed=0):
    ts=[t+(k+.5)/K*SHUT-SHUT/2 for k in range(K)];cs=np.stack([camera(x)[0] for x in ts]);person([x%T for x in ts])
    a=render(cs,w,h,s0,s1,.03,seed+1)
    q=4;hz=haze(cs,w//q,h//q,30,seed+3);hz=zoom(gaussian_filter(hz,2.2*w/1080+.5),q,order=1)
    hz*=1.25*(1-camera(t)[1])**2+.20
    a+=hz[...,None]*np.array([.62,.78,1.],np.float32);a+=dust(t,cs[::3],w,h)[...,None]*np.array([1,.97,.9],np.float32)
    lo=a[::4,::4]*2**EV;br=np.maximum(lo-.62,0);bl=sum(np.stack([gaussian_filter(br[...,c],s*w/1080) for c in range(3)],-1)*g for s,g in((4,.30),(14,.22),(40,.16)))
    a+=zoom(bl,(4,4,1),order=1)[:h,:w]/2**EV
    yy,xx=np.mgrid[-1:1:h*1j,-1:1:w*1j].astype(np.float32);a*=(1-.16*np.clip((xx*xx*.5+yy*yy*.8),0,1.3)**1.5)[...,None]
    im=post0.tone(a,EV)
    if grain:im=im+np.random.default_rng(seed+99).normal(0,grain,(h,w,1)).astype(np.float32)
    im=Image.fromarray((np.clip(im,0,1)*255+.5).astype(np.uint8));return text(im,t,w/1080) if words else im
if __name__=='__main__':
    import sys;init()
    ts=[float(x) for x in sys.argv[2].split(',')];ims=[]
    for t in ts:ims.append(np.asarray(frame(t,540,960,8,24,8)))
    n=min(len(ims),5);rows=[np.concatenate(ims[i:i+n]+[ims[0]*0]*(n-len(ims[i:i+n])),1) for i in range(0,len(ims),n)];Image.fromarray(np.concatenate(rows,0)).save(sys.argv[1])
