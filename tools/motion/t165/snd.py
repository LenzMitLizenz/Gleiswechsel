"""Ton für t165 (eigene Musik, FluidR3_GM, CC BY 3.0): ein Baritonsaxofon redet ohne Pause über Surfgitarre und Bass, jeder Auszug bekommt sein eigenes Motiv; allein eine Mundharmonika; nach der Frage Motown mit E-Piano, Bass, Streichern, Tamburin und Altsaxofon. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(165);SF=os.environ.get('SF','../sf')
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
UMB,CATH,CJ,FH,FJ,FL_,SUP,SRUN,LONE,PLOP,PAN,ASK,SAY,GRN,CAT,CLAP,BACK,END=1.2,1.95,2.6,3.1,4.0,4.4,5.0,5.3,5.95,6.55,7.2,7.8,8.2,8.6,9.05,9.75,10.35,10.9
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)





# Surf in e-Moll, das Baritonsaxofon redet
S=60/172/2
BR=[40,40,47,40,43,40,47,46]
RF=[(0,52,1),(1,52,1),(2,55,1),(3,52,1),(4,57,1),(5,55,1),(6,52,1.6),(8,52,1),(9,52,1),(10,58,1),(11,57,1),(12,55,1),(13,52,1),(14,50,1.6)]
n=0;t0=.02
while t0+n*S<SRUN-.02:
    t=t0+n*S;up=(0 if t<CJ else 1 if t<FJ else 3);q=n%8
    I('electric_bass_finger',BR[q]+up,S*.9,t,.75,0,rel=.04)
    if q%2:I('electric_guitar_clean',(64,67,71)[(n//2)%3]+up,S*.6,t,.3,.35,rel=.05);I('electric_guitar_clean',59+up,S*.6,t,.26,.35,rel=.05)
    for a,m,d in RF:
        if a==n%16:I('baritone_sax',m+up,S*d*.8,t,.62,-.3,rel=.04,att=.012);I('baritone_sax',m+up+12,S*d*.7,t,.22,-.3,rel=.04,att=.012)
    if q in(2,6):put('m',nz(.1,900,5200,38),t,.28,.1)
    if q in(0,3,4):kick(t,.4)
    hat(t,.09 if q%2 else .14);n+=1
# Auszüge: Katze (Pizzicato), Fisch (Marimba), Sofa (Trompeten galoppieren)
for j,m in enumerate((76,75,76,71)):I('pizzicato_strings',m,.1,CJ+.3+.17*j,.55,.3-.3*j,rel=.08)
for j,m in enumerate((79,82,79,75,79)):I('marimba',m+1,.09,FJ+.02+.13*j,.6,.4-.2*j,rel=.08)
for j in range(7):
    for x in(64,71):I('trumpet',x+(j%3)*2,.06,SRUN+.075*j,.36,.1+.1*j,rel=.05)
    I('timpani',(40,47)[j%2],.07,SRUN+.09*j,.4,.1*j,rel=.1)
# Allein: Mundharmonika
for t,m,d in((6.0,71,.34),(6.38,67,.3),(6.75,64,.5)):I('harmonica',m,d,t,.42,0,rel=.14,att=.04)
I('electric_bass_finger',40,.5,6.0,.4,rel=.3)
# Schwenk und Luftholen
for j,m in enumerate((55,59,62,66,69,74)):I('electric_piano_1',m,.5,7.3+.075*j,.36,-.3+.1*j,rel=.3)
for x in(62,66,69):I('string_ensemble_1',x,.42,7.78,.26,.2,rel=.15,att=.12)
for t,m,d in((SAY+.02,69,.13),(SAY+.16,71,.13),(SAY+.29,74,.22)):I('alto_sax',m,d,t,.45,.1,rel=.06,att=.015)
# Motown in G
B4=60/126;S=B4/4;t0=GRN;n=0
CH=[(43,(59,62,67)),(40,(59,64,67)),(48,(60,64,67)),(50,(57,62,66))]
BS=[(0,0,1.6),(3,0,.8),(4,7,1),(6,9,1),(7,12,.9)]
LE=[(0,74,2),(2,76,1),(3,79,3),(8,79,1),(9,76,1),(10,74,1),(11,76,3),(16,76,2),(18,79,1),(19,81,3),(24,81,1),(25,79,1),(26,78,1),(27,74,3)]
while t0+n*S<14.2:
    t=t0+n*S;r,c=CH[(n//8)%4];q=n%16
    for a,d,l in BS:
        if a==q%8:I('electric_bass_finger',r+d-(12 if r+d>55 else 0),S*l,t,.85,0,rel=.05)
    if q%4==0:
        for x in c:I('electric_piano_1',x,S*1.6,t,.3,-.35,rel=.06)
        kick(t,.6)
    if q%4==2:
        for x in c:I('electric_guitar_clean',x+12,S*.5,t,.16,.35,rel=.03)
    if q in(4,12):put('m',nz(.11,900,5200,32),t,.34,.1);put('m',nz(.05,1200,5200,55),t+.012,.24,-.2)
    put('m',nz(.05,3500,7500,48),t,.09 if q%2 else .13,.4)
    if n%8==0:
        for x in c:I('string_ensemble_1',x+12,S*7.4,t,.15,.25,rel=.1,att=.05)
    for a,m,d in LE:
        if a==n%32 and t>CAT-.1:I('alto_sax',m,S*d*.85,t,.42,.1,rel=.06,att=.012);I('trumpet',m-5 if m%12 in(4,9) else m-3,S*d*.7,t,.14,-.2,rel=.05)
    n+=1
for x in(55,59,62,67,71):I('electric_piano_1',x,.6,14.22,.34,-.2,rel=.4);I('string_ensemble_1',x+12,.6,14.22,.13,.2,rel=.4)
I('electric_bass_finger',43,.7,14.22,.8,rel=.3)
for x in(67,71,74):I('trumpet',x,.16,CLAP,.28,0,rel=.1)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def wupp(t,m,g,p=0,d=.12):fx(slide(m,m+9,d,.01),t,g,p)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
for j,a in enumerate((-.32,-.05,.2,.44,.7,.92)):
    wupp(max(.0,a),60+(j%3)*3,.14,-.5,.08);tock(a+.42,.5,.1,430+30*j);tock(a+.8,.35,0,250)
fx(swish(.2,500,4000,.7),UMB-.12,.5,.1);fx(nz(.1,300,2200,30),UMB+.04,.7,.1)
for a in(1.12,1.36,1.56):tock(a+.42,.7,.1,700);tock(a+.8,.35,-.2,260)
for j,a in enumerate((1.66,1.88,2.1,2.3)):tock(a+.42,.55,.5,600+50*j);tock(a+.8,.3,.4,260)
wupp(CJ,74,.22,.5,.2);tock(CJ+.28,.6,.4,300)
for j in range(9):tock(2.95+.14*j,.28,.4-.13*j,820)
for a in(2.75,3.0,3.24,3.48,3.7):fx(slide(70,56,.16,.03),a+.42,.25,.7);fx(nz(.12,700,3000,26),a+.42,.45,.7)
wupp(FJ,58,.3,.7,.2);bump_(FL_,.4,150)
for j in range(7):fx(nz(.08,500,1800,34),FL_+.05+.13*j,.4,.5-.16*j)
for a in(4.0,4.25,4.5):tock(a+.42,.5,.1);tock(a+.8,.3,.1,250)
for j in range(4):fx(thump(190+25*j,.1,22),SUP+.045*j,.6,.2)
bump_(SRUN,.9,85)
for j in range(9):fx(thump(230+40*(j%2),.05,42),SRUN+.06*j,.6,.1+.1*j)
fx(swish(.5,300,3000,.35),SRUN+.05,.5,.6)
wupp(PLOP,76,.18,-.4,.08);tock(PLOP+.32,.35,-.4,400);tock(PLOP+.7,.3,-.4,260)
fx(swish(.7,250,2600,.5),7.18,.5);fx(swish(.35,900,3500,.8),ASK+.02,.22,-.2)
fx(slide(55,74,.35,.02),SAY+.06,.22,-.1)
for j in range(5):fx(slide(91+j*2,91+j*2,.12,0),GRN+.04*j,.08,.1)
tock(CAT,.9,.3,300);fx(nz(.08,300,2200,34),CAT,.5,.3)
fx(nz(.08,900,5200,38),CLAP,1.0);fx(nz(.05,1200,5200,55),CLAP+.012,.6);fx(thump(620,.08,30),CLAP+.04,.6)
fx(swish(.6,250,2600,.5),BACK,.5)
tock(12.4,.45,0,420);wupp(12.98,72,.2,-.4,.12);fx(swish(.16,500,4000,.7),13.0,.4,.1);fx(nz(.08,300,2200,34),13.12,.5,.1);wupp(13.85,79,.15,.1,.12)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
