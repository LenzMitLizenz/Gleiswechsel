"""Ton für t147 (eigene Musik, FluidR3_GM, CC BY 3.0): müder Walzer mit Spieluhr und Vibraphon, das Fagott schnarcht im Takt des Signals, wird immer langsamer; beim Aufwachen Ragtime mit Klavier und Klarinette. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=14.4;N=int(SR*(D+3));rng=np.random.default_rng(147);SF=os.environ.get('SF','../sf')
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
BIRD,NEST,EGG,CHICK,STILL,ASK,POP,GO,ARR=1.9,3.1,4.2,5.2,5.85,6.95,7.75,8.25,10.25
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
# Walzer in F, jede Zeile etwas langsamer
WC=((53,57,60,64),(50,57,60,65),(55,58,62,65),(48,58,60,64));WM=[81,None,79,77,None,None,74,None,77,79,None,None,76,None,74,72,None,None]
t=0;c=0;q=.27
while t<STILL-.12:
    ch=WC[(c//3)%4];k=c%3
    if k==0:I('acoustic_bass',ch[0]-12,q*2.4,t,.5);[I('cello',x,q*3.1,t,.10,.2*j-.2,rel=.25,att=.12) for j,x in enumerate(ch[:3])]
    else:[I('vibraphone',x+12,q*1.0,t+j*.01,.17,-.3+.2*j,rel=.25) for j,x in enumerate(ch[1:])]
    m=WM[c%18]
    if m:I('music_box',m,q*2,t,.42,.25,rel=.4)
    t+=q;c+=1;q*=1.014
# Schnarchen: hebt und senkt sich mit der Blase (sin(2.6t-1.2))
def snore(t,g):
    d=1.05;u=T(d);h=f(41+5*np.sin(np.pi*u/d));ph=2*np.pi*np.cumsum(h)/SR;x=sum(np.sin(k*ph)/k for k in range(1,9))*(.55+.45*np.sign(np.sin(2*np.pi*27*u)))
    y=flt(flt(x,1500),200,'high')*np.sin(np.pi*u/d)**1.3;put('e',y,t,g*.45,.35);put('m',y,t,g*.3,.35)
for k in range(4):
    p=(1.2-1.2+2*np.pi*k)/2.6
    if .0<=p<POP-.9:snore(p+.05,.5)
# Stille: nur Cello, dann die Frage
for m,t,d,g in((53,STILL-.15,1.25,.2),(60,STILL-.05,1.1,.13)):I('cello',m,d,t,g,-.1,rel=.3,att=.2)
I('music_box',84,.5,STILL+.35,.2,.3,rel=.4)
for m,g in((55,.15),(62,.12),(58,.1)):I('cello',m,.95,ASK-.1,g,.1,rel=.2,att=.15)
for k,m in enumerate((74,77,79,82)):I('vibraphone',m,.4,ASK+.03+k*.16,.33,.2*k-.3,rel=.4)
# Aufwachen
for x in(41,53,57,60,65,69,77):I('honkytonk_piano' if x>50 else 'acoustic_bass',x,.38,POP,.34 if x>50 else .6)
for k,m in enumerate((65,69,72,77,81,84)):I('honkytonk_piano',m,.09,GO-.12+k*.062,.4,.1)
s8=60/132/2;t=GO+.28;c=0;RB=((41,(57,60,65)),(48,(58,60,64)),(50,(57,62,65)),(43,(58,62,65)),(48,(58,60,64)),(41,(57,60,65)))
RM=[81,84,None,81,84,None,81,79,76,79,None,76,79,None,77,76,77,81,None,77,81,None,79,77,79,82,None,79,82,None,81,79,76,79,82,None,84,None,82,79,81,84,None,89,None,84,81,None]
while t<13.42:
    b,ch=RB[(c//8)%6]
    if c%4==0:I('acoustic_bass',b if c%8==0 else b+7 if b<46 else b-5,s8*1.8,t,.55);I('honkytonk_piano',(b if c%8==0 else b+7),s8*1.4,t,.26,-.3);put('m',thump(62,.2,16),t,.28)
    if c%4==2:[I('honkytonk_piano',x,s8*1.2,t,.23,-.3) for x in ch];put('m',nz(.08,900,6000,34),t,.13)
    if c%8==0:[I('cello',x,s8*8.4,t,.11,.2*j-.2,rel=.25,att=.05) for j,x in enumerate(ch)]
    put('m',nz(.05,3000,7500,60),t,.09 if c%2 else .05,.4)
    m=RM[c%48]
    if m:I('honkytonk_piano',m,s8*1.5,t,.37,.15);I('honkytonk_piano',m-12,s8*1.5,t,.15,.15);I('clarinet',m-12 if c%48<24 else m,s8*1.3,t,.16,-.35,rel=.06,att=.02)
    t+=s8;c+=1
for x in(29,41,57,60,65,69,77,89):I('honkytonk_piano' if x>50 else 'acoustic_bass',x if x>=36 else 41,.55,13.5,.3 if x>50 else .5,rel=.25)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
fl=lambda t,n,g,p:[fx(swish(.07,700,4000,.4),t+k*.075,g,p) for k in range(n)]
fl(1.25,8,.22,-.4);fl(2.45,8,.18,-.4)
fx(thump(210,.16,22),BIRD,.6,-.3);fx(nt('whistle',84,.12),BIRD+.12,.3,-.3);fx(nt('whistle',89,.14),BIRD+.27,.3,-.3)
fx(nz(.25,900,5000,14),NEST,.4,-.3);fx(thump(150,.2,18),NEST,.5,-.3)
fx(slide(70,84,.18,0),EGG,.22,-.3);fx(thump(330,.1,35),EGG+.05,.4,-.3)
for k in range(4):fx(nz(.03,1500,6500,80),CHICK-.42+k*.11,.4,-.3)
for k in range(3):fx(slide(91,97,.09,0),CHICK+.1+k*.14,.16,-.3)
for t0,n,p in((.35,8,-.2),(4.4,9,.2)):
    for k in range(n):fx(flt(rng.normal(0,1,int(SR*.12)),[250,900],'band')*np.sin(np.pi*np.linspace(0,1,int(SR*.12)))**2,t0+k*.27,.16,p)
fx(nz(.05,800,5000,55),POP,.9,.3);fx(slide(62,86,.3,.02),POP+.02,.2,.3);fx(thump(110),POP+.03,.8,.3);fx(swish(.6,600,3500,.4),POP+.1,.22,.5)
fx(nt('xylophone',89,.2),POP+.14,.5,.3)
fx(swish(1.0,300,2200,.35),POP+.12,.25)
t=GO+.05;d=.24
while t<ARR-.05:fx(thump(140,.08,40),t,.42);fx(thump(170,.08,42),t+.07,.35);t+=d;d=max(.13,d*.86) if t<9.4 else d*1.12
fx(nz(.25,1800,6000,14),ARR-.2,.16);fx(thump(90),ARR,.8);fx(nt('whistle',84,.12),ARR+.35,.22,-.3);fx(nt('whistle',89,.14),ARR+.5,.22,-.3)
fx(thump(170,.2,18),11.2,.5,.1);fx(nz(.08,900,4000,40),11.2,.35,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
