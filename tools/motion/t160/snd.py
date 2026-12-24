"""Ton für t160 (eigene Musik, FluidR3_GM, CC BY 3.0): Abschiedsständchen mit Oboe und Streichern, bricht beim Satz ab, läuft beim Rücklauf wirklich rückwärts und schneller; am normalen Tag dieselbe Melodie als Cumbia mit Marimba und Bläsern. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(160);SF=os.environ.get('SF','../sf')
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
PO,HITB,DRP,CUP,RW,RW0,DAY,PO2,CU2,TAKE=1.45,1.85,2.3,4.35,5.85,6.6,7.15,8.25,9.15,10.15
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)


def plop(t,h0,h1,d,g,p=0):
    u=T(d);h=h0+(h1-h0)*(u/d)**.6;fx(np.sin(2*np.pi*np.cumsum(h)/SR)*np.exp(-u*9/d*.5)*np.minimum(1,u/.004)*np.clip((d-u)/.02,0,1),t,g,p)

# Ständchen, feierlich und etwas steif
MEL=[(0,72,1),(1,72,1),(2,77,2),(4,76,1),(5,74,1),(6,72,2)]
def stand(t0,S,t1):
    for a,m,d in MEL:
        t=t0+a*S
        if t<t1:I('oboe',m,min(S*d*.95,t1-t),t,.45,.2,rel=.08,att=.02)
    for k,ch in enumerate(((53,60,65,69),(48,60,64,70),(53,60,65,69),(48,58,64,67))):
        t=t0+k*2*S
        if t<t1:
            for x in ch:I('viola',x,min(S*1.9,t1-t),t,.24,-.3,rel=.08,att=.03)
            I('acoustic_bass',ch[0]-12,min(S*1.6,t1-t),t,.5,0,rel=.1)
stand(.0,.24,PO)
# der Satz platzt heraus
for x in(65,69,72,77):I('trumpet',x,.3,PO+.02,.34,.1,rel=.2,att=.01)
I('timpani',41,.5,PO+.02,.7,rel=.3)
for j,m in enumerate((76,75,74,73)):I('bassoon',m-24,.16,2.72+.2*j,.55,-.2,rel=.08)
# «Hättest du das früher gesagt!»: Fagott plappert, Schranktür mit Tusch
for j in range(9):I('bassoon',(57,60,58,62)[j%4],.1,3.42+.1*j,.5,.3,rel=.05)
for j,m in enumerate((65,69,72)):I('trumpet',m,.09 if j<2 else .5,CUP+.06+.1*j,.36,.3,rel=.12,att=.01)
for x in(60,65):I('viola',x,.45,CUP+.26,.25,0,rel=.2,att=.02)
for j,m in enumerate((70,69,67,64)):I('oboe',m,.2,5.02+.19*j,.42,-.2,rel=.1,att=.02)
I('acoustic_bass',41,.7,5.0,.6,rel=.2)
# Rücklauf: alles bisher, wirklich rückwärts und schneller
n0,n1=int(RW*SR),int(DAY*SR)
for ch in(0,1):
    src=B['m'][ch][:n0][::-1].copy();L=n1-n0;idx=np.linspace(0,len(src)*.62,L);y=np.interp(idx,np.arange(len(src)),src)
    y=flt(y,3800);u=np.arange(L)/L;B['m'][ch][n0:n0+int(.8*SR)]*=.0;B['m'][ch][n0:n1]+=y*np.minimum(1,u/.05)*np.clip((1-u)/.12,0,1)*.95
# normaler Tag: leise Marimba, dann der Satz
for j,m in enumerate((65,60,69,65,72)):I('marimba',m,.2,7.2+.18*j,.5,.1,rel=.15)
for j in range(5):I('acoustic_bass',41,.12,7.2+.18*j,.4 if j%2==0 else .2,0,rel=.08)
for x in(65,69,72,77):I('trumpet',x,.28,PO2+.02,.32,.1,rel=.2,att=.01)
# Cumbia mit derselben Melodie
S=60/100/2;t0=PO2+.32;n=0
CH=[(41,(65,69,72)),(41,(65,69,72)),(48,(64,67,70)),(41,(65,69,72))]
LE=[(0,72,1),(1,72,1),(2,77,1.5),(4,76,.8),(5,74,.8),(6,72,1.8),(8,74,1),(9,74,1),(10,79,1.5),(12,77,.8),(13,76,.8),(14,72,1.8)]
while t0+n*S<14.25:
    t=t0+n*S;r,ch=CH[(n//4)%4];q=n%4;full=t>CU2
    if q in(0,2,3):I('electric_bass_finger',(r,0,r+7,r+7)[q]-(12 if r>47 and q else 0),S*.8,t,.62,0,rel=.06)
    for o in(0,.5,.75):put('m',nz(.05,3500,7500,50),t+o*S,(.13,.0,.08)[int(o*2)] if o!=.5 else .07,.4)
    if q%2==1:
        for x in ch:I('accordion',x,S*.45,t,.16,-.35,rel=.04,att=.012)
    if q==0:kick(t,.36)
    for a,m,d in LE:
        if a==n%16:
            I('marimba',m,.3,t,.55,.15,rel=.2);I('marimba',m-12,.3,t+S*.5,.28,.15,rel=.2)
            if full:I('trumpet',m,S*d*.8,t,.27,-.1,rel=.06,att=.012);I('trombone',m-9 if m!=74 else 65,S*d*.8,t,.2,.2,rel=.06,att=.015)
    n+=1
t=t0+n*S
for x in(65,69,72,77):I('marimba',x,.6,t,.45,.1,rel=.5);I('accordion',x,.7,t,.13,-.2,rel=.4)
I('electric_bass_finger',41,.9,t,.6,rel=.3);kick(t,.4)
# Effekte
fx(slide(52,60,.7,.05),.72,.12)
for t0 in(PO,PO2):plop(t0,260,1300,.13,1.1);fx(swish(.4,600,4500,.25),t0,.5);fx(nz(.12,1200,5000,28),t0,.4)
for j in range(12):fx(nz(.04,2000,6000,60),PO+.3+.08*j,.12,(-1)**j*.4)
fx(thump(150,.2,18),DRP+.4,.8,.1);fx(nz(.2,900,4500,18),DRP+.38,.35,.1)
fx(slide(40,52,.3,.05),CUP,.3,.5);fx(slide(40,52,.3,.05),CU2,.3,.5);fx(thump(140,.15,20),CUP+.3,.6,.5);fx(thump(140,.15,20),CU2+.3,.6,.5)
for j in range(18):fx(nz(.03,1500,5000,80),RW+.07*j,.16)
fx(swish(1.2,500,5000,.8),RW+.05,.4);fx(slide(80,56,.75,.03),RW,.12)
for j in range(4):fx(thump(125-6*j,.14,20),DAY-.3+.08*j,.55,-.3)
for j in range(4):fx(thump(230,.05,50),7.1+.2*j,.22,.5)
for j in range(4):fx(thump(230,.05,50),CU2+.3+.17*j,.25,.3)
for j in(0,1):fx(swish(.3,500,3000,.5),TAKE-.02+.09*j,.3);fx(thump(118,.18,17),TAKE+.4+.09*j,.8)
plop(12.4,500,800,.08,.4)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
