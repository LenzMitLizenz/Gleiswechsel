"""Ton für t167 (eigene Musik, FluidR3_GM, CC BY 3.0): Conga und Bass laufen, die Klarinette erklärt viel zu schnell; beim Schaum rast das Xylophon hoch; allein eine Kalimba, die wackelt; Querflöte für die Frage; ab Grün Mambo mit Klavier, Trompeten und Posaune. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(167);SF=os.environ.get('SF','../sf')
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
BYE,P1,P2,P3,BACK,ASK,SNAP,LAUGH,FLAP,PRESS,SUCK,POPS,LAND,END,TB,TH,PUSH=3.15,4.3,4.85,5.4,6.4,7.0,7.35,7.75,8.15,8.75,8.9,9.85,10.2,10.4,12.85,13.15,13.6;HT=[.45,1.15,1.85,2.5]
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
S=60/196/2
def conga(t,h,g,p=.3):put('m',thump(h,.16,20),t,g,p);put('m',nz(.03,900,3500,90),t,g*.25,p)
def tumb(t,n,g=1):
    q=n%8
    if q in(3,6,7):conga(t,(210,170,170)[(3,6,7).index(q)],.55*g)
    elif q%2==0:conga(t,300,.2*g)
    hat(t,(.12 if q%2==0 else .06)*g)
    if n%16 in(0,3,6,10,12):put('m',nz(.05,1800,4200,70),t,.26*g,-.35)
# Erklärung
n=0;t=.02
CLR=[72,75,74,77,75,79,77,74,80,79,77,75,74,72,71,74]
while t<BYE-.1:
    tumb(t,n);k=sum(t>h for h in HT)
    if n%8 in(0,3,6):I('acoustic_bass',(36,43,46)[(0,3,6).index(n%8)]+k,S*1.6,t,.9,-.1,rel=.05)
    for a in(0,.5):
        I('clarinet',CLR[(2*n+int(a*2))%16]+2*k,S*.38,t+a*S,.4+.03*k,.35,rel=.03,att=.006)
    if n%4==2:
        for x in(60,63,67):I('acoustic_grand_piano',x+k,S*.6,t,.28,-.35,rel=.05)
    t+=S;n+=1
def boing(t,m,g,b='m'):
    u=T(.5);h=f(m)*(1+.35*np.exp(-u*3)*np.sin(2*np.pi*11*u));ph=2*np.pi*np.cumsum(h)/SR;s=(np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*np.exp(-u*7)*np.minimum(1,u/.005);put('e',s,t,g,-.3);put('m',s,t,g*.8,-.3)
for j,h in enumerate(HT):boing(h,50+4*j,.34+.06*j);I('xylophone',72+3*j,.1,h,.5,-.3,rel=.2)
I('trumpet',67,.1,BYE,.3,.3,rel=.05);I('trumpet',72,.2,BYE+.12,.32,.3,rel=.08)
for j,t in enumerate((3.55,3.75,3.95,4.12)):I('pizzicato_strings',(48,51,54,57)[j],.1,t,.6,0,rel=.12)
# Schaum: drei Läufe, jeder länger
def run_(a,b,m0,st,g):
    k=int((b-a)/.05)
    for j in range(k):I('xylophone',m0+[0,3,6,9][j%4]+12*(j//4)%30,.05,a+.05*j,g*(.6+.4*j/k),-.3+.6*(j%2),rel=.06);
    for j in range(k//2):I('pizzicato_strings',m0-12+j,.05,a+.1*j,g*.8,0,rel=.06)
run_(P1+.04,P2-.12,60,3,.5);run_(P2+.04,P3-.05,62,3,.58)
for j in range(6):I('timpani',43+j,.06,P2+.12+.07*j,.25+.07*j,0,rel=.1)
for x,i in((36,'trombone'),(43,'trombone'),(54,'trumpet'),(60,'trumpet'),(66,'trumpet')):I(i,x+(12 if x<40 else 0),.4,P3,.42,(x-55)/40,rel=.2)
I('timpani',36,.6,P3,1.0,0,rel=.4)
for j in range(9):I('xylophone',90-3*j,.05,P3+.4+.045*j,.4,.3-.07*j,rel=.05)
# Allein: Kalimba wackelt
for j,(t,m) in enumerate(((6.0,72),(6.17,69),(6.36,72),(6.55,69),(6.78,71))):I('kalimba',m,.18,t,.6,(-.4,.4)[j%2],rel=.25)
I('acoustic_bass',41,.5,6.0,.5,rel=.3)
for t,m,d in((ASK+.02,67,.12),(ASK+.16,70,.12),(ASK+.29,72,.12),(ASK+.43,75,.34)):I('flute',m,d,t,.55,-.2,rel=.08,att=.02)
# Lachen: Montuno schleicht sich an
MO=[(0,(60,72)),(1,(63,)),(2,(67,)),(3,(60,72)),(4,(63,)),(5,(68,80)),(6,(65,)),(7,(60,)),(8,(67,79)),(9,(62,)),(10,(65,)),(11,(71,83)),(12,(65,)),(13,(67,79)),(14,(62,)),(15,(59,))]
MO=[(a,tuple({63:64,68:69,75:76}.get(x,x) for x in c)) for a,c in MO]
n=0;t=LAUGH
while t<PRESS-.12:
    for x in MO[n%16][1]:I('acoustic_grand_piano',x,S*.8,t,.26+.02*n,-.3,rel=.05)
    conga(t,300,.12+.02*n);t+=S;n+=1
# Grün: Mambo in C
BM=[(0,36),(3,43),(6,45),(8,38),(11,43),(14,47)]
BR=[(0,76,1),(1,79,1),(3,84,2),(6,81,1),(7,79,1),(8,77,1),(10,74,1),(11,79,2.5),(16,76,1),(17,79,1),(19,84,1),(20,86,1),(22,88,1.5),(24,86,1),(25,83,1),(27,79,1),(28,84,2)]
t0=PRESS;n=0
while t0+n*S<14.12:
    t=t0+n*S;g=.6+.4*(t>LAND-.02);tumb(t,n,1.15*g)
    for x in MO[n%16][1]:I('acoustic_grand_piano',x,S*.8,t,.36,-.35,rel=.05)
    for a,m in BM:
        if a==n%16:I('acoustic_bass',m+(12 if m<40 else 0),S*2,t,.95,0,rel=.05)
    if n%8==4:snap(t,.25*g)
    n+=1
n0=int(np.ceil((LAND-t0)/S-1e-6));TL=t0+n0*S
for q in range(2):
    for a,m,d in BR:
        t=TL+(a+32*q)*S
        if t<14.05:
            I('trumpet',m,S*d*.8,t,.42,.1,rel=.05,att=.01);I('trumpet',m-5 if m%12 in(0,7) else m-4,S*d*.75,t,.26,.35,rel=.05,att=.01);I('trombone',m-24,S*d*.7,t,.3,-.2,rel=.05,att=.012)
for x,i in((48,'acoustic_grand_piano'),(60,'acoustic_grand_piano'),(64,'acoustic_grand_piano'),(48,'trombone'),(67,'trumpet'),(72,'trumpet'),(76,'trumpet')):I(i,x,.3,14.2,.36,0,rel=.25)
I('acoustic_bass',36+12,.6,14.2,.9,rel=.3)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def wupp(t,m,g,p=0,d=.12):fx(slide(m,m+9,d,.01),t,g,p)
for h in HT+[TH]:fx(swish(.35,600,4200,.8),max(0,h-.36),.3,.2)
for h in HT:tock(h,.6,-.4,340)
for a,b in((BYE+.3,BYE+.8),(3.9,4.15),(BACK,BACK+.4)):
    for j in range(int((b-a)/.13)):tock(a+.13*j,.4,.4 if a!=3.9 else -.3,280)
for p in(P1,P2,P3,PRESS):tock(p,.7,0,760);tock(p+.03,.4,0,420)
def bub(a,b,k,g):
    for j in range(k):u=rng.uniform();fx(slide(66+22*rng.uniform(),78+14*rng.uniform(),.05,0),a+(b-a)*u,g*rng.uniform(.4,1),rng.uniform(-.6,.6))
fx(swish(.4,300,3500,.3),P1+.05,.5);bub(P1+.1,P1+.5,9,.2)
fx(swish(.5,300,4000,.3),P2+.05,.7);bub(P2+.1,P2+.5,14,.2)
bump_(P3,1.1,64);fx(swish(.8,250,5000,.2),P3+.02,.9);bub(P3+.1,P3+1.2,30,.18);bub(6.3,8.8,16,.08)
for t in(5.66,5.95,6.08):tock(t,.4,(-.3,.4,-.5)[(5.66,5.95,6.08).index(t)],240)
boing(ASK-.55,62,.12);tock(SNAP,1.0,-.3,900);tock(SNAP+.02,.8,-.3,300);tock(SNAP+.5,.35,-.5,220)
fx(swish(.22,500,3000,.8),FLAP,.4);tock(FLAP+.22,.8,.1,380)
fx(slide(50,86,.85,.05),SUCK,.22);fx(swish(.85,300,5500,.85),SUCK,.9)
fx(slide(58,79,.09,0),POPS,.5);fx(nz(.06,500,3000,50),POPS,.5);fx(swish(.3,400,3000,.6),POPS+.05,.4,.4);tock(LAND,.6,.4,230)
tock(12.4,.45,0,420);boing(TH,56,.4);tock(TH,.5,-.4,340);tock(PUSH,.9,-.3,900);tock(PUSH+.02,.6,-.3,300)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
