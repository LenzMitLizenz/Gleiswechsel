"""Ton für t155 (eigene Musik, FluidR3_GM, CC BY 3.0): Ländler auf dem Hackbrett, jeder Wurf einen Ton höher und schneller, jeder Treffer bricht ihn ab; Klarinette allein in der Stille, nach dem Satz Motown mit Saxofon. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(155);SF=os.environ.get('SF','../sf')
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
T1,H1,GR1,T2,H2,GR2,T3,H3,STILL,ASK,STR,UPP,T4,CAT,WAL,END,HF=.3,1.45,1.85,2.45,3.6,4.05,4.6,6.5,6.95,7.7,8.65,9.05,9.75,10.1,11.15,11.35,12.0
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)

# Ländler auf dem Hackbrett: jeder Wurf beginnt einen Ton höher, jeder Treffer bricht ihn ab
def laendler(t0,t1,k,S):
    ME=[(0,67),(1,71),(2,74),(3,79),(4,78),(5,74),(6,76),(7,72),(8,69),(9,74),(10,72),(11,69)];n=0
    while t0+n*S<t1-.06:
        t=t0+n*S;m=ME[n%12][1]+k;I('dulcimer',m,S*1.3,t,.62,.2,rel=.18)
        if n%3==0:I('acoustic_bass',(43,43,36,38)[(n//3)%4]+k,S*2,t,.6,-.1);I('dulcimer',m-12,S*2,t,.3,.1,rel=.2)
        else:
            for x in((59,62,67),(59,62,67),(60,64,67),(60,66,69))[(n//3)%4]:I('dulcimer',x+k,S*.6,t,.17,-.35,rel=.08)
        n+=1
laendler(0,H1,0,.158);laendler(T2-.32,H2,2,.146);laendler(T3-.27,5.45,4,.132)
def down(t,k,n):
    for j in range(n):I('dulcimer',(74,71,68,65,62,59)[j]+k,.18,t+.09*j,.46-.04*j,.2-.1*j,rel=.3)
down(H1+.12,0,4);down(H2+.12,2,5)
I('acoustic_bass',43,.5,H1,.7);I('acoustic_bass',41,.5,H2,.8)
for x in(66,67,68):I('dulcimer',x+4,.1,5.5,.3,0,rel=.12)
for j in range(4):I('dulcimer',83-(j%2),.07,5.62+.075*j,.26,.2,rel=.05)   # ducken, zittern
for j,x in enumerate((71,75,78,83)):I('dulcimer',x,.14,6.02+.085*j,.5,.2,rel=.15)   # zu früh gefreut
down(H3+.05,3,6)
for x in(36,43,48):I('acoustic_bass',x,.6,H3+.32,.5)
# stiller Blick: Klarinette allein
for t,m,d in((6.98,67,.24),(7.24,64,.34)):I('clarinet',m,d,t,.42,.1,rel=.2,att=.05)
# der Satz
for t,m in((ASK,62),(ASK+.2,67),(ASK+.4,71),(ASK+.72,74)):I('electric_piano_1',m,.25,t,.5,0,rel=.3);I('dulcimer',m+12,.2,t,.26,.3,rel=.25)
I('acoustic_bass',43,.6,ASK,.5)
# Motown, 126 bpm
S=60/126/2;t0=STR+.1;n=0;CH=[(43,(59,62,67)),(40,(59,64,67)),(36,(60,64,67)),(38,(60,66,69))]
BL=[0,0,7,0,0,4,5,7]
ME=[(0,79,1),(1,83,1),(2,86,2),(4,83,1),(6,81,1),(7,79,1),(8,76,2),(11,79,1),(12,83,2),(14,79,2),(16,84,1),(17,83,1),(18,81,2),(20,79,1),(22,76,1),(23,79,1),(24,81,3),(28,78,1),(29,81,1),(30,86,2)]
while t0+n*S<14.3:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8;full=t>T4-.1
    I('electric_bass_finger',r+BL[q],S*.95,t,.6 if q in(0,3,6) else .36,0,rel=.05)
    if q%2==0:kick(t,.42 if q%4==0 else .3);snap(t,.34)
    hat(t,.13,50)
    if full:
        put('m',nz(.07,4000,8000,45),t+S/2,.08,-.4)
        if q in(0,3,5):
            for x in ch:I('electric_piano_1',x,S*1.3,t,.24,-.35,rel=.1)
        for a,m,d in ME:
            if a==(n-4)%32:I('alto_sax',m-12,S*d*.9,t,.3,.2,rel=.09,att=.015);I('dulcimer',m,S*d,t,.32,-.2,rel=.2)
        if q==0:
            for x in ch:I('string_ensemble_1',x+12,S*7.5,t,.1,.3,rel=.3,att=.15)
    n+=1
t=t0+n*S
for m in(55,59,62,67,79):I('electric_piano_1',m,.7,t,.26,.1*(m-65)/8,rel=.4)
I('dulcimer',79,.6,t,.4,rel=.4);I('electric_bass_finger',31,.8,t,.6,rel=.3);kick(t,.45)

def spin(a,b,g,pa=-.5):# Bumerang dreht: Rauschen, das pulsiert, erst weg, dann näher
    d=b-a;u=T(d);x=u/d;w=flt(rng.normal(0,1,len(u)),[350,2600],'band')*(.35+.65*np.abs(np.sin(u*17)))*(.35+.65*np.abs(2*x-1)**1.3)*np.minimum(1,u/.05)*np.clip((d-u)/.04,0,1)
    fx(w,a,g,.25)
def bonk(t,g,h=150):fx(thump(h,.25,16),t,g,-.35);fx(nz(.05,1500,5500,60),t,g*.6,-.35);fx(slide(74,58,.45,.09),t+.03,g*.24,-.3)
def stars(t,n):
    for j in range(n):fx(slide(93+(j%3)*3,93+(j%3)*3,.16,.0),t+.2+.14*j,.07,-.3)
for a,b,g in((T1,H1,.34),(T2,H2,.42),(T3,H3,.52)):fx(swish(.22,500,3000,.5),a-.12,g,-.3);spin(a,b,g)
bonk(H1,.75,190);stars(H1,3);bonk(H2,1.0,150);stars(H2,4);bonk(H3,1.2,120);stars(H3+.2,5)
fx(thump(72,.4,10),H3+.33,1.2,-.3);fx(nz(.2,200,2200,16),H3+.33,.6,-.3);fx(thump(200,.12,25),H3+.45,.5)
for t,g in((GR1,.2),(GR2,.26)):fx(slide(62,82,.3,.02),t,g,-.2)
for t in(1.95,4.05):fx(nz(.16,1800,6000,16),t,.16,.4)
fx(swish(.3,300,1800,.5),5.45,.3,-.3);fx(slide(60,70,.25,.03),5.95,.12,-.3)
for t in(8.28,8.52):fx(thump(230,.1,28),t,.3,.4)
fx(slide(50,86,.42,.06),STR,.4);fx(nz(.08,900,4000,40),STR+.12,.5);fx(slide(76,88,.2,0),STR+.32,.2)
fx(swish(.28,400,2400,.6),UPP,.25,-.3);fx(swish(.4,600,4200,.75),T4-.05,.55);fx(thump(150,.18,20),CAT,.9,.4);fx(nz(.07,900,4500,45),CAT,.5,.4)
fx(swish(.3,500,3000,.6),WAL-.27,.3);fx(thump(210,.15,22),WAL+.05,.7);fx(nz(.09,1000,5200,42),HF,1.0);fx(thump(260,.1,30),HF,.6)
fx(thump(170,.2,18),12.4,.45,.1);fx(nz(.08,900,4000,40),12.4,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
