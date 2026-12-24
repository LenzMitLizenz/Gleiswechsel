"""Ton für t161 (eigene Musik, FluidR3_GM, CC BY 3.0): hinkender 7er-Takt, solange dem Hocker ein Bein fehlt, Vibraphon und Marimba ahmen sich nach; sobald das vierte Bein sitzt, gerader Boogie-Woogie mit Klavier und Bläsern. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(161);SF=os.environ.get('SF','../sf')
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
SEE,MIR,OFF,SIT,TIP,FALL,SHOW,LOOK,AHA,LEG,FIT,TRY,TST=.75,1.0,2.75,3.95,4.35,4.95,5.75,7.0,7.75,8.2,8.65,9.55,10.7
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)


def plop(t,h0,h1,d,g,p=0):
    u=T(d);h=h0+(h1-h0)*(u/d)**.6;fx(np.sin(2*np.pi*np.cumsum(h)/SR)*np.exp(-u*9/d*.5)*np.minimum(1,u/.004)*np.clip((d-u)/.02,0,1),t,g,p)

# 7er-Takt: es fehlt immer ein Schlag
S=.125
RI7=[67,71,74,71,67,64,62];BS=[43,None,50,None,43,50,None]
def hink(t0,t1,k=0,g=1,mel=True):
    n=0
    while t0+n*S<t1-.02:
        t=t0+n*S;q=n%7
        if BS[q]:I('pizzicato_strings',BS[q]+k,.14,t,.6*g,-.1,rel=.12);I('acoustic_bass',BS[q]+k,.14,t,.42*g,0,rel=.08)
        if mel:I('marimba',RI7[q]+k+(5 if (n//7)%2 else 0),.18,t,.5*g,.2,rel=.15)
        if q in(2,6):put('m',nz(.05,2500,6500,55),t,.12*g,.3)
        n+=1
hink(.0,SEE)
for x in(62,68,74):I('vibraphone',x,.5,SEE,.36,.1,rel=.3)
# Spiegelspiel: Marimba fragt, Vibraphon macht es nach
for j,m in enumerate((67,71,74)):I('marimba',m,.15,1.36+.11*j,.62,-.4,rel=.15);I('vibraphone',m,.2,1.72+.11*j,.6,.4,rel=.2)
for j,m in enumerate((74,70,67)):I('marimba',m,.15,2.08+.11*j,.62,-.4,rel=.15);I('vibraphone',m,.2,2.4+.11*j,.6,.4,rel=.2)
hink(OFF,SIT,0,1)
for j in range(4):I('viola',62+j*2,.1,SIT+.1*j,.36,.1,rel=.05)
for j in range(10):I('xylophone',86-2*j,.07,TIP+.06*j,.4+.02*j,.2,rel=.06)
for x in(36,43):I('tuba',x,.4,FALL,.7,.2,rel=.2)
for x in(49,54,60):I('trombone',x,.25,FALL,.36,.2,rel=.15)
I('timpani',38,.7,FALL,.9,rel=.3)
for j,m in enumerate((86,83,79,76,74)):I('celesta',m,.25,FALL+.4+.075*j,.5,.4,rel=.3)
hink(SHOW-.05,LOOK-.05,5,1)
# Hinschauen: Oboe allein, dann das Aha
for t,m,d in((7.05,67,.28),(7.35,70,.3)):I('oboe',m,d,t,.55,.1,rel=.12,att=.03)
I('viola',55,.75,7.0,.3,-.2,rel=.15,att=.1)
for x in(66,70,73,78):I('vibraphone',x,.35,AHA,.4,.1,rel=.3)
for j,m in enumerate((62,64,66,67)):I('pizzicato_strings',m,.1,LEG+.1*j,.6,.2,rel=.1)
for x in(55,62,67,71,79):I('acoustic_grand_piano',x,.3,FIT,.4,0,rel=.2)
# Boogie-Woogie in geradem Vierer
S=60/138/2;t0=FIT+.36;n=0
RT=[43,43,48,43,50,48,43,50];LH=[0,4,7,9,10,9,7,4]
LE=[(0,79,1),(1,82,.5),(2,83,1),(3,79,1),(5,74,1),(6,76,1),(8,79,1),(9,82,.5),(10,83,1),(11,86,2),(14,83,1),(16,84,1),(17,87,.5),(18,88,1),(19,84,1),(21,79,1),(22,81,1),(24,83,1),(25,82,.5),(26,79,2),(29,74,1),(30,76,1),(32,78,1),(33,81,1),(34,84,2),(37,81,1),(38,78,1),(40,76,1),(41,79,1),(42,84,2),(45,79,1),(48,83,1),(49,79,1),(50,83,1),(51,86,3)]
while t0+n*S<14.3:
    sw=.12*S if n%2 else 0;t=t0+n*S+sw;r=RT[(n//8)%8];q=n%8;full=t>TRY+.4
    I('acoustic_grand_piano',r+LH[q],S*.8,t,.5,-.3,rel=.06);I('acoustic_bass',r-(12 if r>44 else 0)+(0 if q%4==0 else 7 if q%2==0 else 0),S*.8,t,.42 if q%2==0 else 0,0,rel=.06)
    if q%4==0:kick(t,.34)
    if q%4==2:snap(t,.26 if full else .14);snare(t,.14)
    put('m',nz(.05,4000,8000,55),t,.11 if q%2==0 else .07,.4)
    if full and q in(3,6):
        for x in(r+12+4,r+12+7,r+12+10):I('tenor_sax',x,S*.8,t,.2,.35,rel=.05,att=.012);I('trumpet',x+12 if x<62 else x,S*.7,t,.15,.1,rel=.05,att=.012)
    for a,m,d in LE:
        if a==n%64:I('acoustic_grand_piano',m,S*d*.9,t,.52,.25,rel=.08);I('acoustic_grand_piano',m-4 if m%12 not in(0,5) else m-5,S*d*.9,t,.2,.25,rel=.08)
    n+=1
t=t0+n*S
for x in(55,62,65,71,79):I('acoustic_grand_piano',x,.8,t,.34,0,rel=.5)
for x in(62,65,71):I('tenor_sax',x,.6,t,.2,.3,rel=.3,att=.015)
I('acoustic_bass',43,.9,t,.6,rel=.3);kick(t,.4)
# Effekte
import math
def quietsch(t,g):fx(slide(76,79,.12,.03),t,g*.35,-.2);fx(thump(300,.05,50),t+.1,g,-.2)
for t0 in(.05,.42):quietsch(t0,.3)
for j in range(4):fx(thump(230,.05,50),.02+.17*j,.22,.5)
plop(SEE,500,1100,.08,.6)
for j in range(3):quietsch(SIT+.1+.12*j,.35)
fx(swish(.6,400,3000,.9),TIP,.45,.2);fx(thump(68,.4,10),FALL,1.4,.2);fx(nz(.35,250,3500,12),FALL,.8,.2);fx(thump(260,.2,16),FALL+.72,.7,.5);fx(nz(.12,900,4000,25),FALL+.72,.4,.5)
for j in range(5):plop(FALL+.62+.05*j,500+90*j,800+120*j,.05,.35,.3)
for j in range(12):fx(nz(.04,1500,4500,60),FALL+.4+.09*j,.12,(-1)**j*.3)
for t0 in(5.8,6.25,6.7):quietsch(t0,.4)
for i in range(5):plop(LOOK+.27+.07*i,700+60*i,900+60*i,.04,.35)
plop(AHA,400,1300,.1,.7,.2);fx(slide(62,79,.25,.02),LEG-.1,.3,.2);fx(swish(.2,500,3500,.7),FIT-.18,.4);fx(thump(120,.25,14),FIT,1.4);fx(nz(.09,1500,5500,40),FIT,.6);plop(FIT+.1,400,1000,.12,.7)
fx(thump(150,.14,22),TRY+.03,.7,-.2);fx(slide(99,99,.25,0),TST,.22,.1);fx(nz(.05,2500,6500,60),TST,.35)
plop(12.4,500,800,.08,.4)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
