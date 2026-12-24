"""Ton für t157 (eigene Musik, FluidR3_GM, CC BY 3.0): Marsch mit Posaunen und kleiner Trommel, mit jedem Ruf lauter und höher; das Lob ist eine einzige Celesta; nach dem Satz Disco-Funk mit Slap-Bass, Streichern und Flöte. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(157);SF=os.environ.get('SF','../sf')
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
SW,B3,B4,B4E,FLR,WH0,ASK,GRN,HOPM,PR=3.4,4.45,5.45,6.25,6.55,7.05,7.7,8.55,9.75,10.2
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)
# Hausmusik: Walzer mit Flöte, das Megafon platzt hinein
S=.19
ME=[79,None,76,74,None,72,76,None,74,71,None,67]
def walz(t0,t1):
    n=0
    while t0+n*S<t1:
        t=t0+n*S;q=n%3;r,ch=((48,(64,67)),(43,(62,65)))[(n//6)%2]
        if q==0:I('acoustic_bass',r,.3,t,.5)
        else:
            for x in ch:I('pizzicato_strings',x,.12,t,.32,-.3,rel=.1)
        m=ME[n%12]
        if m:I('flute',m,S*1.1,t,.5,.25,rel=.08,att=.02)
        n+=1
walz(.93,1.7);walz(2.62,3.4)
def ruf(t,d,k,g):
    for x,p in((46,-.3),(53,.1),(58,.35)):I('trombone',x+k,d,t,.5*g,p,rel=.08,att=.02)
    I('tuba',34+k,d,t,.6*g,rel=.08);I('trombone',59+k,d,t,.3*g,.2,rel=.08,att=.02)
ruf(0,.8,0,.85);ruf(1.75,.68,1,.85);ruf(B3,.5,3,1.0);ruf(B4,.78,5,1.15)
for j in range(7):I('flute',72+2*j,.08,SW+.05*j,.3,.2,rel=.04)
# Marsch im Lager, treibt auf die Rufe zu
def marsch(t0,t1,k,S):
    n=0
    while t0+n*S<t1-.03:
        t=t0+n*S;I('tuba',(41,36)[(n//2)%2]+k,.14,t,.7 if n%2==0 else 0,rel=.05);snare(t,.3 if n%2 else .16);snare(t+S/2,.13)
        if n%2:
            for x in(57,60,65):I('trombone',x+k,.09,t,.22,-.2,rel=.04,att=.012)
        m=(65,69,72,69,74,72,69,65)[n%8];I('trumpet',m+k,S*.8,t,.34,.25,rel=.05,att=.012);n+=1
marsch(3.72,B3,0,.19);marsch(5.0,B4,2,.15)
for j in range(9):snare(5.12+.036*j,.1+.02*j)
I('timpani',41,.6,FLR,.8,rel=.3)
for j,m in enumerate((65,61,58)):I('trombone',m,.16,6.28+.09*j,.4,0,rel=.06)
# das leise Lob: Zehenspitzen, dann eine Celesta
for j in range(6):I('pizzicato_strings',76+(j%2)*3,.07,6.64+.07*j,.42,.3-.1*j,rel=.08)
for t,m in((7.1,88),(7.22,91),(7.44,86)):I('celesta',m,.35,t,.5,-.1,rel=.3)
# der Satz
for j,m in enumerate((64,67,71,74)):I('electric_guitar_jazz',m,.45,ASK+.13*j,.5,0,rel=.3)
I('acoustic_bass',40,.8,ASK,.5)
for t,m in((8.22,76),(8.34,79)):I('celesta',m,.2,t,.4,.1,rel=.2)
# zu zweit, leise: nur Bass, Gitarre und Hi-Hat; ab dem Lob volle Disco
S=60/120/4*2;t0=GRN+.05;n=0;CH=[(40,(64,67,71,74)),(45,(64,67,69,73)),(38,(62,66,69,73)),(43,(62,66,67,71))]
BL=[0,12,0,12,7,12,10,12];FL=[(0,83,1),(1,81,1),(2,83,1.5),(4,86,1),(5,83,1),(6,79,2),(9,81,1),(10,83,1),(11,81,1),(12,78,2.5),(16,79,1),(17,81,1),(18,83,1.5),(20,88,1),(21,86,1),(22,83,2),(25,81,1),(26,79,1),(27,78,1),(28,79,2.5)]
while t0+n*S<14.2:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8;full=t>PR-.05
    I('slap_bass_1',r+BL[q],S*.8,t,.62 if q%2==0 else .42,0,rel=.04)
    put('m',nz(.09,4500,9000,30),t+S/2,.1 if full else .05,.4)
    if q%2==0:kick(t,.42 if full else .2)
    for o,g in((0,.2),(.5,.26),(.75,.14)):
        for x in ch[1:]:I('electric_guitar_jazz',x,.05,t+o*S,g*(1 if full else .8),-.4,rel=.04)
    if full:
        if q%4==2:snap(t,.36);snare(t,.2)
        for a,m,d in FL:
            if a==(n-6)%32:I('flute',m,S*d*.9,t,.42,.25,rel=.07,att=.015)
        if q in(0,3,6):
            for x in ch:I('string_ensemble_1' if False else 'violin',x+12,S*1.2,t,.11,.35,rel=.08,att=.02)
    n+=1
t=t0+n*S
for x in(64,67,71,74):I('electric_guitar_jazz',x,.8,t,.28,0,rel=.5)
I('slap_bass_1',40,.8,t,.6,rel=.3);kick(t,.45);I('celesta',88,.5,t,.4,rel=.4)
for a in(PR,11.0,11.9,12.9):
    for x in(66,69,74):I('trumpet',x,.2,a,.24,-.1,rel=.08,att=.012)

def buzz(t,d,g,h):# Megafon: gepresstes Quäken, kein Wort
    u=T(d);w=np.sign(np.sin(2*np.pi*h*u+2*np.sin(2*np.pi*7*u)))*(.6+.4*np.sin(2*np.pi*9*u));fx(flt(w,[600,2600],'band')*np.minimum(1,u/.03)*np.clip((d-u)/.05,0,1),t,g,.4);fx(swish(d+.1,300,3200,.3),t,g*1.1,-.1)
buzz(0,.8,.22,170);buzz(1.75,.7,.24,180);buzz(B3,.5,.3,150);buzz(B4,.8,.4,130)
for t0,d in((1.4,.32),(4.08,.34),(5.04,.38)):fx(swish(d,500,3500,.9),t0,.3,.4)
fx(swish(.5,300,3000,.5),SW,.45);
for j,t in enumerate((3.72,3.82,3.92)):fx(thump(170-20*j,.15,22),t,.8,-.2+.2*j);fx(nz(.06,600,3000,45),t,.35)
for t in(3.9,3.98,4.06):fx(thump(300,.07,40),t,.35,-.3)
fx(swish(.35,500,4200,.4),B3+.08,.35,-.5);fx(swish(.4,500,4200,.4),B4+.1,.4,-.5)
k=0
while B4+.15+k*.07<B4E:fx(nz(.05,400,1800,40),B4+.15+k*.07,.24,-.6);k+=1
fx(thump(85,.35,11),FLR,1.3,-.5);fx(nz(.15,200,2000,20),FLR,.6,-.5)
fx(slide(84,66,.3,.03),B4E+.05,.26,.4)
for j in range(6):fx(thump(420,.04,70),6.64+.07*j,.2,.3-.1*j)
fx(slide(96,99,.12,0),WH0+.08,.1,-.2);fx(slide(100,100,.14,0),7.5,.08,-.2)
fx(slide(62,86,.3,.02),GRN,.35);fx(nz(.07,900,4500,45),GRN+.02,.45)
for j in range(5):fx(nz(.08,1500,5000,45)*.7,8.98+.12*j,.12,-.4)
fx(swish(.35,400,3000,.6),HOPM,.35);fx(thump(170,.18,20),HOPM+.38,.8,.4)
for t,g in((PR,.9),(11.0,.55),(11.9,.4),(12.9,.3)):
    fx(swish(.4,700,5000,.25),t,g*.6,.3);fx(thump(210,.15,22),t,g*.7,.3)
    for j in range(6):fx(slide(90+(j*5)%14,90+(j*5)%14,.14,0),t+.25+.09*j,.05*g+.02,.5-.2*j)
rng2=np.random.default_rng(7)
for q in range(34):
    t=PR+.25+q*.1+rng2.uniform(-.02,.02);fx(nz(.05,900,3800,60),t,.17*(1-q/45),rng2.uniform(-.2,.4))
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
