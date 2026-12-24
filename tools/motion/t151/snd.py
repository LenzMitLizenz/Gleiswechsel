"""Ton für t151 (eigene Musik, FluidR3_GM, CC BY 3.0): Marimba spaziert, tiefe Stimmen und Pauke sind die Null, Pfeifen in der Stille; ab der Eins Doo-Wop mit Klavier-Triolen, Chor und Tenorsax. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(151);SF=os.environ.get('SF','../sf')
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
DROP,BMP,RUN,SPL,ROL,BACK,OFF,END0,LAND,UPP,LIFT,ONE,NUD,GRN,HOP,STOP=.32,2.35,3.05,3.5,3.8,4.6,5.05,5.45,5.55,7.05,7.6,7.65,8.55,8.7,9.75,11.05
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.05,1500,5500,70),t,g,.25)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def null(t,m,g=.5):
    I('timpani',m-12 if m-12>=36 else m,.6,t,g*1.1,0,rel=.3);I('voice_oohs',m,.34,t,g,.2,rel=.15,att=.02);I('voice_oohs',m+7,.34,t,g*.6,.3,rel=.15,att=.02)
W=[67,None,71,74,None,71,69,None,72,76,None,72]
def gang(a,b,s,tr=0,g=.4,c=0):
    t=a
    while t<b-.03:
        m=W[c%12]
        if m:I('marimba',m+tr,.14,t,g,-.3,rel=.1)
        if c%3==0:I('acoustic_bass',(43,38,45,38)[c//3%4]+tr,s*2.2,t,.5)
        if c%3==2:hat(t,.07)
        t+=s;c+=1
gang(0,DROP-.02,.11,0,.36);null(DROP+.02,48,.6)
gang(1.0,BMP-.05,.16,0,.4);null(BMP+.02,47,.62);I('marimba',62,.1,2.55,.3,-.3);I('marimba',59,.1,2.68,.3,-.3)
for k in range(7):I('marimba',67+k*2,.07,RUN+k*.063,.3+.02*k,-.3,rel=.05)
null(SPL+.01,46,.65)
# Rollen: Marimba-Läufe im Kreis, Stimmen steigen
t=ROL;k=0
while t<END0-.05:
    I('marimba',[60,64,67,70,73,70,67,64][k%8]+(k//8)*2,.07,t,.34,.5*np.sin(k*.8),rel=.05)
    if k%4==0:I('acoustic_bass',36+k//4*2,.2,t,.45);I('voice_oohs',55+k//4,.22,t,.28,.2,rel=.08,att=.03)
    t+=.075;k+=1
null(LAND,43,.6)
# still: Pfeifen
for x in(55,59,62):I('voice_oohs',x,1.6,5.95,.13,.2*(x-59)/4,rel=.3,att=.3)
for t,mm,d in((6.0,74,.3),(6.33,71,.18),(6.55,67,.5),(7.1,69,.16),(7.28,71,.3)):I('whistle',mm,d,t,.3,.1,rel=.12,att=.04)
# die Eins wächst, dann stupst sie
for k,mm in enumerate((55,59,62,67,71,74)):I('acoustic_grand_piano',mm,.3,ONE+k*.05,.36,-.2+.08*k,rel=.2)
for j,x in enumerate((59,62,67)):I('choir_aahs',x,.75,ONE+.12,.3,.3*j-.3,rel=.15,att=.06)
for k,mm in enumerate((62,64,66)):I('acoustic_bass',mm-24,.13,8.2+k*.15,.5);[snap(8.2+k*.15,.4)]
# Doo-Wop, Triolen, 132 bpm
S=60/132/3;CH=((43,(59,62,67)),(40,(59,64,67)),(36,(60,64,67)),(38,(60,62,66)))
SX=[(0,79,2),(2,76,1),(3,79,2),(6,83,4),(12,81,2),(14,79,1),(15,76,2),(18,74,4),(24,76,2),(26,79,1),(27,81,2),(30,79,2),(33,76,2),(36,78,3),(39,81,2),(42,83,2),(45,84,2)]
t0=GRN;c=0;t=t0
while t<14.45:
    r,ch=CH[(c//12)%4];q=c%12
    [I('acoustic_grand_piano',x+12,S*.7,t,.2 if q%3==0 else .13,.25,rel=.05) for x in ch]
    if q in(0,3,6,9):I('acoustic_bass',r+(0,4 if r in(43,36,38) else 3,7,9 if r!=40 else 10)[q//3],S*2.4,t,.6)
    if q in(0,6):kick(t,.45)
    if q in(3,9):snap(t,.75);put('m',nz(.12,900,5000,26),t,.22,-.1)
    hat(t,.1 if q%3==0 else .05,45)
    if q in(0,):[I('choir_aahs',x,S*4.5,t,.2,.35*j-.35,rel=.1,att=.04) for j,x in enumerate(ch)]
    if q in(6,8,9):[I('voice_oohs',x,S*(1.2 if q<9 else 2.4),t,.2,.35*j-.35,rel=.06,att=.02) for j,x in enumerate(ch)]
    for a,mm,d in SX:
        if a==c%48:I('tenor_sax',mm-12,S*d,t,.34,-.15,rel=.08,att=.02)
    t+=S;c+=1
for x in(43,55,59,62,67,71):I('acoustic_bass' if x<50 else 'choir_aahs',x,.8,t,.5 if x<50 else .22,rel=.25)
[I('acoustic_grand_piano',x,.8,t,.25,.2,rel=.3) for x in(59,62,67,71,79)];kick(t,.5)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def boing(t,g,a=52,b=64):fx(slide(a,b,.4,.09),t,g,.2)
def tap(a,b,s,g):
    t=a
    while t<b:fx(thump(210,.05,45),t,g,-.3);t+=s
fx(swish(.32,300,2000,.8),0,.3,.2);fx(thump(66,.5,9),DROP,1.0);boing(DROP+.05,.28)
tap(1.65,2.2,.185,.2);fx(thump(110,.25,14),BMP,.95);boing(BMP+.03,.28,57,45);fx(swish(.4,700,4000,.3),BMP+.05,.25,-.3)
tap(RUN,3.3,.09,.3);fx(nz(.16,300,3500,18),SPL,.8);fx(thump(95,.3,12),SPL,.9)
t=ROL
while t<END0:fx(thump(70+15*np.sin(t*9),.12,20),t,.35,np.clip((t-4.4),-.6,.6));t+=.11
fx(swish(.55,300,2500,.5),OFF-.05,.4,-.2);fx(nz(.2,1500,6000,14),END0-.12,.3,.2);fx(thump(90,.3,13),LAND,.9,-.3);fx(slide(86,70,.4,.03),OFF,.13,-.3)
for k in range(4):fx(thump(320,.05,45),6.7+k*.1,.22,-.2)
fx(slide(48,79,.45,0),ONE,.32,-.1);fx(nz(.22,300,3000,15),ONE,.45,-.1);fx(thump(130,.18,20),NUD,.7)
for k,h in enumerate((1568,1976,2349)):u=T(.4);fx(np.sin(2*np.pi*h*u)*np.exp(-u*9)*np.minimum(1,u/.006),GRN+k*.06,.18,.2)
for k in range(1,5):fx(thump(120+10*k,.16,20),HOP+(STOP-HOP)*(0,.34,.45,.56,.68)[k],.55,.1)
fx(thump(80,.3,13),STOP,.7);fx(thump(170,.2,18),12.6,.45,.1);fx(nz(.08,900,4000,40),12.6,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
