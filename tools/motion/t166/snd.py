"""Ton für t166 (eigene Musik, FluidR3_GM, CC BY 3.0): Country-Ausfahrt mit Geige und Gitarre, nach jedem «Falsch» einen Ton höher; im Museum ein steifes Menuett, das bei jedem «Falsch» eine Stimme verliert; nach der Frage Hoedown mit Geige, Banjo und Klatschen. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(166);SF=os.environ.get('SF','../sf')
T=lambda d:np.arange(int(SR*d))/SR;flt=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);f=lambda m:440*2**((m-69)/12)
NN={0:'C',3:'Eb',6:'Gb',9:'A'}
@functools.lru_cache(None)
def raw(i,n):
    p=f'{SF}/{i}-{NN[n%12]}{n//12-1}.mp3';x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {p} -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,np.float32)
    k=np.argmax(np.abs(x)>.02*np.abs(x).max());return x[max(0,k-60):]/np.abs(x).max()
def nt(i,m,d,rel=.09,att=.008):
    b=min((q for q in range(36,96) if q%12 in NN),key=lambda q:abs(q-m));x=raw(i,b);r=2**((m-b)/12);n=min(int(SR*(d+rel)),int(len(x)/r)-2);y=np.interp(np.arange(n)*r,np.arange(len(x)),x)
    t=np.arange(n)/SR;return y*np.minimum(1,t/att)*np.clip((n/SR-t)/rel,0,1)
B={'m':[np.zeros(N),np.zeros(N)],'e':[np.zeros(N),np.zeros(N)]}
def put(b,s,t,g=1,p=0):
    i=int(max(0,t)*SR);n=min(len(s),N-i)
    if n>0:B[b][0][i:i+n]+=s[:n]*g*np.cos((p+1)*np.pi/4)*1.414;B[b][1][i:i+n]+=s[:n]*g*np.sin((p+1)*np.pi/4)*1.414
nz=lambda d,a,b,dec:flt(rng.normal(0,1,int(SR*d)),[a,b],'band')*np.exp(-T(d)*dec)*np.minimum(1,T(d)/.006)
def swish(d,a,b,pk=.6):
    u=np.linspace(0,1,int(SR*d));return flt(rng.normal(0,1,len(u)),[a,b],'band')*np.where(u<pk,(u/pk)**2,((1-u)/(1-pk))**2)
def thump(h=80,d=.4,k=10):t=T(d);return np.sin(2*np.pi*(h*t+3*(1-np.exp(-t*24))))*np.exp(-t*k)*np.minimum(1,t/.008)*np.clip((d-t)/.05,0,1)
def slide(m0,m1,d=.25,vib=.02):t=T(d);h=f(m0+(m1-m0)*t/d)*(1+vib*np.sin(2*np.pi*16*t));ph=2*np.pi*np.cumsum(h)/SR;return (np.sin(ph)+.3*np.sin(2*ph))*np.sin(np.pi*np.minimum(1,t/d))**.7
POND,HAY,JUMP,COW,CUT,XA,XB,XC,FLIP,XD,ASK,OH,DR0,DR1,TOSS,CLK,CLAP,END,NAV,TURN=1.15,2.05,2.65,3.35,4.55,5.4,5.95,6.45,6.6,7.05,7.9,8.3,8.55,9.1,9.2,9.65,10.35,10.8,12.95,13.75
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def moep(t,g=1,p=.3):
    for i,m,gg in(('tuba',46,.8),('clarinet',58,.5),('clarinet',59,.45),('tuba',47,.35)):I(i,m,.1,t,.62*g*gg,p,rel=.05);I(i,m-4,.2,t+.15,.62*g*gg,p,rel=.08)
    for k in(0,.15):put('e',slide(57-(4 if k else 0),56-(4 if k else 0),.13 if not k else .24,.03),t+k,.35*g,p)
def boom(t,r,c,S,g=1):
    I('acoustic_bass',r,S*1.5,t,.85*g,-.1,rel=.05);kick(t,.45*g)
    for x in c:I('acoustic_guitar_steel',x,S*.7,t+S,.27*g,-.35,rel=.05)
    snap(t+S,.17*g);[hat(t+S*q,.07*g) for q in(0,.5,1,1.5)]
FI=[(0,74,1),(1,76,.5),(1.5,78,.5),(2,79,1),(3,74,.5),(3.5,71,.5),(4,74,1),(5,71,.5),(5.5,69,.5),(6,67,1),(7,69,.5),(7.5,71,.5)]
def fid(t0,S,up,g,n0=0,n1=8,ins='fiddle'):
    for a,m,d in FI:
        if n0<=a<n1:
            I(ins,m+up,S*d*.92,t0+(a-n0)*S,g,.15,rel=.05,att=.014)
            if d==1:I(ins,62+up if m!=74 else 67+up,S*d*.9,t0+(a-n0)*S,g*.5,.15,rel=.05,att=.014)
# Ausfahrt: jede Etappe einen Ton höher
S=60/222
def leg(a,b,up,n0):
    n=0;t=a
    while t<b-.1:
        boom(t,(43 if n%2==0 else 38)+up,(59+up,62+up,67+up),S);t=a+(n+1)*2*S;n+=1
    fid(a,S,up,.55,n0,n0+(b-a)/S)
leg(.02,POND-.03,0,0);leg(POND+.12,HAY-.02,2,4);leg(HAY+.1,JUMP,4,0)
moep(.05,.55);moep(1.5);moep(2.38);moep(3.88,1.1)
for j in range(9):I('fiddle',71+j*2,.07,JUMP+.07*j,.4,.1,rel=.04)
for x in(31+12,38,50):I('tuba',x,.3,COW,.6,0,rel=.15)
for x in(55,59,62):I('honkytonk_piano',x-12,.25,COW,.35,0,rel=.2)
for t,m in((3.62,62),(4.2,59),(4.34,62)):I('banjo',m,.16,t,.5,-.1,rel=.12)
# Museum: Menuett, vier Stimmen, bei jedem Falsch eine weniger
M4=.2
ME=[76,79,77,76,74,72,74,77,76,74,72,71,72,76,74]
MB=[(48,60,67),(43,59,65),(48,60,64),(43,59,62),(45,60,64)]
n=0;t=CUT+.03
while t<XD-.05:
    v4=4-sum(t>x-.05 for x in(XA,XB,XC));m=ME[n%15]
    if v4>=4:I('violin',m,.12,t,.5,-.2,rel=.05,att=.012)
    if v4>=3:I('violin',m-(4 if n%2 else 3)-5,.1,t,.36,.1,rel=.05,att=.012)
    if v4>=2 and n%3:I('viola',MB[(n//3)%5][1+(n%2)],.1,t,.42,.3,rel=.05,att=.012)
    if n%3==0 or v4==1:I('cello',MB[(n//3)%5][0],.13,t,.8,0,rel=.06,att=.012);I('pizzicato_strings',MB[(n//3)%5][0]+12,.1,t,.4,0,rel=.08)
    n+=1;t+=M4
for x in(XA,XB,XC,XD):moep(x-.03,1.05,.4)
for j,t in enumerate((7.36,7.56,7.76)):I('pizzicato_strings',48-j,.12,t,.5,0,rel=.15)
# Frage
for t,m,d in((ASK+.03,67,.13),(ASK+.18,71,.13),(ASK+.33,74,.36)):I('fiddle',m,d,t,.5,-.2,rel=.08,att=.02)
for j,m in enumerate((55,59,62,67,71)):I('acoustic_guitar_steel',m,.5,OH+.03*j,.4,-.2+.1*j,rel=.3)
for j in range(8):I('pizzicato_strings',(62,64,66,67,69,71,72,74)[j],.08,DR0+.07*j,.4+.03*j,.3-.05*j,rel=.08)
for x in(50,57,60,66):I('string_ensemble_1',x+12,.42,TOSS,.28,0,rel=.06,att=.1)
for j in range(5):snap(TOSS+.09*j,.1+.05*j)
# Hoedown in G
S=60/216;t0=CLK;n=0
CH=[(43,(59,62,67)),(43,(59,62,67)),(48,(60,64,67)),(50,(57,62,66))]
HD=[(0,79,1),(1,74,.5),(1.5,76,.5),(2,78,.5),(2.5,79,.5),(3,83,1),(4,81,.5),(4.5,79,.5),(5,76,.5),(5.5,79,.5),(6,78,.5),(6.5,76,.5),(7,74,1),(8,79,1),(9,83,.5),(9.5,81,.5),(10,79,.5),(10.5,76,.5),(11,72,1),(12,74,.5),(12.5,76,.5),(13,78,.5),(13.5,81,.5),(14,79,1.6)]
while t0+2*n*S<14.1:
    t=t0+2*n*S;r,c=CH[n%4] if n%8<7 else CH[0];boom(t,r-(7 if n%2 and r==43 else 0)+(12 if r-7<37 and n%2 and r==43 else 0),c,S,.95)
    for j in range(4):I('banjo',(c[0]+12,c[1]+12,c[2]+12,74)[(j*2+n)%4],S*.45,t+j*S/2,.3,.35,rel=.05)
    put('m',nz(.1,900,5200,36),t+S,.22,-.1)
    for x in c:I('accordion',x+12,S*.5,t+S,.1,-.4,rel=.04)
    n+=1
for q in range(2):
    for a,m,d in HD:
        t=t0+(a+16*q)*S
        if t<14.1:
            I('fiddle',m,S*d*.9,t,.5,.1,rel=.05,att=.012);I('harmonica',m-12,S*d*.85,t,.2,-.25,rel=.05,att=.02)
            if d>=1:I('fiddle',74 if m!=74 else 69,S*d*.8,t,.22,.1,rel=.05,att=.012)
for x in(55,59,62,67,71):I('acoustic_guitar_steel',x,.6,14.18,.4,-.2,rel=.4)
for x in(67,74,79):I('fiddle',x,.45,14.18,.36,.1,rel=.3)
I('acoustic_bass',43,.7,14.18,.9,rel=.3)
moep(NAV+.22,.8,.2)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def wupp(t,m,g,p=0,d=.12):fx(slide(m,m+9,d,.01),t,g,p)
for j in range(24):put('e',thump(95+15*(j%2),.06,30),.05+.11*j,.18)
fx(nz(.5,500,5200,8),POND-.02,.9);bump_(POND,.5,110)
for j in range(7):tock(POND+.2+.09*j,.3,(-1)**j*.4,700+130*(j%3))
for a in(POND+.45,JUMP+.15,COW+.1,4.3):fx(slide(79,75,.09,.05),a,.32,-.3);fx(slide(77,73,.1,.05),a+.12,.28,-.3)
fx(swish(.4,1500,7000,.35),HAY-.1,.8);fx(nz(.2,1800,7000,16),HAY+.05,.5)
wupp(JUMP,50,.4,0,.35);fx(swish(.6,250,2500,.7),JUMP+.05,.5)
bump_(COW,1.1,66);fx(thump(180,.2,18),COW+.05,.6);fx(slide(52,44,.6,.03),COW+.32,.34,.4);fx(slide(64,56,.6,.03),COW+.32,.12,.4)
for x,g in((190,.5),(260,.35)):tock(COW+.2,g,0,x)
fx(swish(.5,250,2600,.5),CUT-.02,.7)
for a,b in((5.5,5.86),(6.08,6.38),(7.26,7.72)):
    for j in range(int((b-a)/.13)):tock(a+.13*j,.45,0,300)
fx(swish(.4,400,3000,.6),FLIP,.6);tock(FLIP+.4,.5,0,360)
for j in range(6):tock(6.05+.12*j,.18,-.3,900)
fx(slide(60,84,DR1-DR0,.004),DR0,.12,.1);fx(swish(DR1-DR0,1500,6000,.8),DR0,.18,.1)
fx(swish(.45,300,3200,.8),TOSS,.7);bump_(CLK,.8,120);fx(nz(.05,1200,6000,60),CLK,.7)
for j in range(4):fx(slide(91+j*3,91+j*3,.14,0),CLK+.06*j,.07,.1)
fx(nz(.08,900,5200,38),CLAP,1.0);fx(nz(.05,1200,5200,55),CLAP+.012,.6);fx(thump(620,.08,30),CLAP+.04,.6)
tock(12.4,.45,0,420);wupp(NAV,60,.3,.1,.16);wupp(TURN,72,.25,.2,.14);tock(TURN+.16,.5,.2,880)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
