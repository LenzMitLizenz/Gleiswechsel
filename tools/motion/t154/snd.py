"""Ton für t154 (eigene Musik, FluidR3_GM, CC BY 3.0): Stress-Galopp mit Pizzicato, Holzblock und Akkordeon, mit jedem «Gleich» schneller und höher, der Hund pfeift; Aufprall mit Tuba, Bratsche allein in der Stille, nach dem Satz Reggae mit Pfeifen, Akkordeon und Gitarre. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(154);SF=os.environ.get('SF','../sf')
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
N1,G1,OFF1,IN2,PL2,G2,OFF2,IN3,BANG,LAND,G3,STILL,ASK,GRN,JMP,SIT,DL,END=.95,1.35,1.95,2.35,2.95,3.3,3.75,4.55,5.45,5.95,6.2,6.6,7.75,8.55,9.45,9.95,10.55,11.35
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.09,900,4500,38),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)

# Stress-Galopp: Pizzicato und Holzblock, wird mit jedem «Gleich» schneller und höher; der Hund pfeift dazwischen
RI=[0,7,3,7,0,7,3,7,-1,7,2,7,-1,7,2,5];t=0;n=0
while t<BANG-.05:
    tr=57+(0 if t<G1 else 2 if t<G2 else 4);S=(.17 if t<G1 else .15 if t<G2 else .128)
    m=tr+RI[n%16];I('pizzicato_strings',m+12,S*1.1,t,.5,-.2,rel=.12)
    if n%2==0:I('pizzicato_strings',tr+(-12 if n%4==0 else -5),S*1.6,t,.5,-.3,rel=.12);I('acoustic_bass' if 0 else 'electric_bass_finger',tr-24+(0 if n%4==0 else 7),S*1.4,t,.34,0)
    I('woodblock',72 if n%4 else 79,.08,t,.3,.35)
    if n%4==2:I('accordion',tr+3,S*.8,t,.17,.3,rel=.05,att=.012);I('accordion',tr+7,S*.8,t,.17,.3,rel=.05,att=.012)
    t+=S;n+=1
# Hund: drei Töne nach oben beim Bitten, zwei nach unten nach «Gleich»
for t0,k in((.12,0),(2.42,2),(4.6,4)):
    for j,m in enumerate((69,73,76)):I('whistle',m+k,.14,t0+.15*j,.42,.3,rel=.12,att=.02)
for t0,k in((G1+.12,0),(G2+.1,2)):
    I('whistle',72+k,.18,t0,.36,.3,rel=.12,att=.02);I('whistle',67+k,.3,t0+.2,.36,.3,rel=.2,att=.02)
# Aufprall
for m in(33,40,45):I('tuba',m,.5,BANG,.5,0,rel=.25)
for m in(57,60,63,66):I('accordion',m,.35,BANG,.3,.1,rel=.2)
I('tuba',38,.22,LAND,.5);I('tuba',33,.4,G3,.5)
# stille Bitte: eine Bratsche
for t,m,d in((6.62,64,.36),(7.0,69,.3),(7.32,67,.36)):I('viola',m,d,t,.5,.1,rel=.25,att=.06)
# der Satz
for t,m in((ASK,64),(ASK+.17,69),(ASK+.34,73),(ASK+.62,76)):I('accordion',m,.16,t,.4,.1,rel=.12,att=.015)
I('electric_bass_finger',33,.5,ASK,.45)
# Reggae, 92 bpm: Pause
S=60/92/2;t0=GRN;n=0;CH=[(33,(57,61,64)),(38,(57,62,66)),(33,(57,61,64)),(40,(56,59,64))]
ME=[(0,76,1),(1,73,1),(2,76,2),(5,78,1),(6,76,1),(7,73,1),(8,74,2),(11,78,1),(12,81,2),(15,78,1),(16,76,1),(17,73,1),(18,69,2),(21,73,1),(22,76,2)]
while t0+n*S<14.2:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8
    if q in(0,3,4,6):I('electric_bass_finger',r+(0,0,0,0,7,0,4)[q],S*1.5,t,.72,0)
    if q%2==1:
        for j,x in enumerate(ch):I('electric_guitar_muted',x,S*.5,t+.004*j,.4,-.35,rel=.05);I('accordion',x+12,S*.35,t,.12,.35,rel=.05,att=.01)
    if q%4==2:kick(t,.5);snap(t,.42)
    hat(t,.16 if q%2 else .1,46);hat(t+S*.62,.07,60)
    for a,m,d in ME:
        if a==n%24:
            I('whistle',m,S*d*.9,t,.42,.2,rel=.18,att=.02);I('muted_trumpet',m-12,S*d*.8,t,.16,-.2,rel=.1,att=.02)
    n+=1
t=t0+n*S
for m in(57,61,64,69):I('accordion',m,.6,t,.2,.1,rel=.4,att=.02)
I('electric_bass_finger',33,.8,t,.65,rel=.3);kick(t,.4)

def pant(a,b,g):
    t=a;i=0
    while t<b:fx(nz(.09,700 if i%2 else 1200,2600 if i%2 else 3800,18),t,g,.35);t+=.125;i+=1
def bark(t,g,h=300):u=T(.16);fx((np.sin(2*np.pi*(h*u+260*u*np.exp(-u*18)))+.5*np.sin(4*np.pi*h*u)+.25*rng.normal(0,1,len(u)))*np.sin(np.pi*np.minimum(1,u/.16))**.6,t,g,.35)
def paws(a,b,g):
    t=a
    while t<b:fx(thump(330,.05,50),t,g,.4);t+=.07
def whine(t,g,a=84,b=76,d=.42):fx(slide(a,b,d,.015),t,g,.35)
def tick(t):
    for k in range(6):fx(nz(.03,2500,6000,120),t+.09*k,.22,.0)
    fx(thump(700,.08,40),t+.62,.35)
paws(0,.42,.35);fx(thump(170,.14,24),N1,.8,.1);whine(G1+.1,.16);tick(G1);paws(OFF1,OFF1+.35,.4);fx(swish(.3,500,3000,.4),OFF1-.05,.3,.5)
paws(IN2,IN2+.42,.4);fx(thump(120,.22,16),PL2,.9,.2);fx(nz(.12,400,2000,22),PL2,.4,.2);bark(PL2+.16,.3);whine(G2+.08,.16);tick(G2);paws(OFF2,OFF2+.35,.4);fx(swish(.3,500,3000,.4),OFF2-.05,.3,.5)
r_=flt(rng.normal(0,1,int(SR*1.3)),[90,500],'band');u=np.linspace(0,1,len(r_));fx(r_*u**1.6,BANG-1.3,.8,.5)
bark(4.85,.35,330);bark(5.1,.35,350)
fx(thump(68,.45,9),BANG,1.4);fx(nz(.25,200,2500,14),BANG,.8);fx(slide(62,48,.5,.08),BANG+.05,.22)
fx(swish(.45,600,2800,.8),BANG+.05,.35,-.3);fx(thump(200,.14,24),LAND,.8,-.3);fx(slide(70,58,.3,.09),LAND,.2,-.3)
tick(G3);whine(STILL+.25,.24,81,86,.5);whine(STILL+.75,.18,86,80,.35)
fx(thump(240,.1,28),8.35,.35,-.4)
fx(swish(.5,500,4000,.5),GRN-.05,.4,.2);fx(slide(69,88,.45,.0),GRN,.2,.2)
for k in range(3):bark(GRN+.12+.3*k,.34,330+30*k);fx(thump(150,.12,24),GRN+.32+.317*k,.5,.4)
fx(swish(.42,400,2400,.6),JMP,.45);fx(thump(80,.35,11),SIT,1.2,.1);fx(slide(45,62,.45,.1),SIT+.02,.3,.1);fx(slide(66,90,.4,.0),SIT+.05,.13,.4)
fx(thump(140,.18,18),JMP+.7,.45,-.3);fx(thump(115,.22,16),DL,.85,.4);bark(DL+.12,.3,360)
pant(11.7,12.5,.12);fx(thump(170,.2,18),12.4,.45,.1);fx(nz(.08,900,4000,40),12.4,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
