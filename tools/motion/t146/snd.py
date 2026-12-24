"""Ton für t146 (eigene Musik, FluidR3_GM, CC BY 3.0): höfliche Fahrstuhlmusik (Jazzgitarre, Celesta, Kontrabass), sackt mit jedem Wachsen einen Ton tiefer und bekommt eine Tuba, Stille mit Cello, dann Strassenkapelle. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=14.4;N=int(SR*(D+3));rng=np.random.default_rng(146);SF=os.environ.get('SF','../sf')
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
G1,G2,G3,STILL,ASK,HAPPY,CR,CH=1.9,3.3,4.7,5.95,6.7,7.4,7.85,10.9
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
gt=lambda no,t,d,g:[I('electric_guitar_jazz',q,d,t+j*.012,g,-.25+.1*j) for j,q in enumerate(no)]
br=lambda t,g:put('m',nz(.09,2500,7000,38),t,g,.35)
CHO=((60,64,67,71),(57,60,64,67),(62,65,69,72),(55,59,65,69));MEL=[76,79,83,81,79,None,76,72,74,77,81,79,77,None,74,71]
def lounge(a,b,q,tr,c0,tuba=0):
    t=a;c=c0
    while t<b-.1:
        ch=CHO[(c//4)%4]
        if c%4 in(0,2):gt([x+tr for x in ch],t,q*1.1,.24)
        if c%2==0:I('acoustic_bass',ch[0]+tr-24+(7 if c%4==2 else 0),q*1.8,t,.5)
        if tuba and c%2==0:I('tuba',ch[0]+tr-24+(7 if c%4==2 else 0),q*1.0,t,tuba,-.1)
        br(t,.10 if c%2 else .06);m=MEL[c%16]
        if m:I('celesta',m+tr,q*1.6,t+(q*.12 if c%2 else 0),.42,.25,rel=.3)
        t+=q;c+=1
    return c
c=lounge(0,G1,.235,0,0);c=lounge(G1+.22,G2,.27,-2,c,.3);c=lounge(G2+.22,G3,.31,-4,c,.45)
for k,t in enumerate((G1,G2,G3)):I('tuba',36-2*k,.32,t+.08,.62)
# Beide trinken gleichzeitig, dann still
for k,(m,d) in enumerate(((64,.2),(63,.2),(62,.45))):I('bassoon',m-9,d,G3+.42+k*.27,.42,-.1,rel=.12)
I('celesta',83,.5,STILL-.25,.22,.3,rel=.3)
I('cello',50,.62,STILL+.05,.36,-.1,rel=.2,att=.08)
for m,t,d,g in((50,STILL-.2,1.1,.16),(57,STILL-.1,1.0,.12),(55,ASK-.15,1.3,.14),(62,ASK-.1,1.2,.10)):I('cello',m,d,t,g,.2,rel=.3,att=.2)
for q in(43,50,59):I('cello',q,.9,HAPPY-.1,.12,.1,rel=.3,att=.3)
# Frage
for k,m in enumerate((55,59,62,67)):I('electric_guitar_jazz',m,.8,ASK+k*.14,.34,-.1)
for k,m in enumerate((74,76,79)):I('celesta',m,.35,ASK+.08+k*.2,.38,.2,rel=.3)
for k in range(5):I('pizzicato_strings',(62,64,66,67,69)[k],.16,HAPPY-.05+k*.085,.42,.1)
# Wand auf: Strassenkapelle in G
for q in(43,55,59,62,67,71,79):I('trumpet' if q>66 else 'tuba' if q<50 else 'electric_guitar_jazz',q,.42,CR,.34 if q>66 else .5,0)
s8=60/118/2;sw=.06;t=CR+.62;c=0;CB=((55,59,62,67),(60,64,67,72),(55,59,62,67),(62,66,69,72));TM=[74,None,79,None,83,81,79,None,76,79,None,76,84,None,79,None,74,None,79,81,83,None,86,None,81,None,78,81,79,76,78,79]
while t<13.45:
    ch=CB[(c//8)%4];tt=t+(sw if c%2 else 0)
    if c%4==0:[I('cello',q,s8*4.3,tt,.15,.2*j-.2,rel=.25,att=.05) for j,q in enumerate(ch[:3])]
    if c%4==0:I('tuba',ch[0]-24 if c%8==0 else ch[0]-17,s8*1.5,tt,.6);put('m',thump(62,.22,15),tt,.32)
    if c%4==2:[I('banjo',q,.14,tt+j*.006,.24,-.4) for j,q in enumerate(ch)];put('m',nz(.1,900,6000,30),tt,.16)
    br(tt,.09)
    m=TM[c%32]
    if m:I('trumpet',m-(0 if c%32<24 else 0),s8*1.2,tt,.27,.15,rel=.06,att=.015);I('clarinet',m-5 if (m-5)%12 in(0,2,4,6,7,9,11) else m-4,s8*1.2,tt,.20,-.3,rel=.06,att=.02)
    t+=s8;c+=1
for q in(43,55,59):I('cello',q,.8,CR+.05,.2,rel=.2,att=.03)
for q in(31,43,55,59,62,67,71,79):I('trumpet' if q>66 else 'tuba' if q<50 else 'banjo',q,.5,13.55,.26 if q>66 else .5 if q<50 else .28,rel=.2)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
for k,t in enumerate((G1,G2,G3)):fx(slide(50-3*k,66-3*k,.34,.05),t-.02,.22+.05*k);fx(thump(95-10*k,.45,9),t+.1,.6+.15*k);fx(nz(.2,250,1800,18),t+.1,.22)
fx(swish(.45,900,5000,.5),G2+.05,.18,.5);fx(nz(.06,1500,6000,50),G2+.5,.4,.5);fx(thump(300,.1,35),G3+.14,.4)
for t in(.0,2.2,5.05):fx(swish(.4,2500,7500,.75),t+.05,.12,-.3)
for t in(2.5,5.05):fx(swish(.4,2500,7500,.75),t+.03,.10,.3)
for t in(.6,.95,1.3,2.55,2.85):fx(thump(230,.09,38),t,.3,-.4 if t<2 else .4)
fx(swish(.3,300,2600,.85),CR-.27,.4)
fx(thump(58,.7,6),CR,1.0);fx(nz(.6,250,5000,8),CR,.6);fx(nz(.25,1200,7000,16),CR+.03,.4)
for k in range(9):fx(nz(.05,700,3500,55),CR+.45+k*.075+.03*np.sin(k*7),.34*(1-k*.07),.6*np.sin(k*2.1))
fx(slide(67,86,.4,.05),CR+.05,.16);fx(slide(86,79,.35,.06),CR+.42,.12)
fx(thump(75),CR+.72,.6)
for k in(0,1):fx(nt('celesta',(91,98)[k],.3),CH+k*.03,.4)
fx(thump(170,.2,18),11.2,.5,.1);fx(nz(.08,900,4000,40),11.2,.35,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
