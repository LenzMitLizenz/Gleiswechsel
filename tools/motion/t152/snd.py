"""Ton für t152 (eigene Musik, FluidR3_GM, CC BY 3.0): Trompeten-Tusch gehört ihm, Pizzicato dir; Stille mit fragender Posaune; ab der Wendung Blasmusik auf der Strasse (Tuba, Snare, Trompete, Posaune, Piccolo), jede Kiste bringt ein Instrument dazu. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(152);SF=os.environ.get('SF','../sf')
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
H1,TIER,H2,PAN,LAST,H3,B1,B2,B3,ASK,SNAP,FLG,JOIN,J1,J2,J3,END=.27,1.95,2.55,3.3,4.35,4.9,5.25,5.5,5.75,6.15,7.3,8.35,9.95,10.1,10.25,10.4,10.95
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.05,1500,5500,70),t,g,.25)
def kick(t,g):put('m',thump(62,.2,16),t,g)

def sn(t,g,d=.09):put('m',nz(d,900,6000,30),t,g,.12);put('m',thump(190,.07,40),t,g*.5,.12)
def cym(t,g,d=.7):put('m',nz(d,3000,8000,5),t,g,.2)
def tusch(t,k,g,n=3):
    q=.12
    for j,(dt,ch,d) in enumerate(((0,(60,64,67),.09),(q,(60,64,67),.09),(2*q,(64,67,72),.5 if n==3 else .2),(4*q,(67,72,76),.6))[:n]):
        for i,m in enumerate(ch):I('trumpet',m+k,d,t+dt,g*(1 if i==2 else .7),.25*i-.1,rel=.12,att=.015)
        I('french_horn',ch[0]-12+k,d,t+dt,g*.7,-.2,rel=.12,att=.015)
    I('timpani',48+k-12,.6,t,g*1.3,0,rel=.3);I('tuba',36+k,.4,t+2*q,g*1.1,0,rel=.1);cym(t+2*q,.10*g/.3)
piz=lambda m,t,g=.55,p=-.35:I('pizzicato_strings',m,.3,t,g,p,rel=.2)
tusch(H1,0,.3)
for t,m in((1.05,67),(1.22,63),(1.4,60)):piz(m,t);piz(m-12,t,.4)
for k,m in enumerate((60,62,64,67)):piz(m,TIER-.42+k*.1,.45)
I('timpani',43,.5,TIER,.45,rel=.3);I('timpani',48,.5,TIER+.13,.45,rel=.3);[I('french_horn',m,.35,TIER+.13,.25,-.2,rel=.1,att=.02) for m in(60,64,67)]
tusch(H2,2,.33)
for k,m in enumerate((72,74,76,79,81,84,86)):I('piccolo',m,.07,PAN+.02+k*.055,.2,.4,rel=.05)
for k,m in enumerate((60,62,64,65)):piz(m,3.72+k*.15,.5);piz(m-12,3.72+k*.15,.35)
I('glockenspiel',84,.6,LAST,.35,-.2,rel=.4);piz(72,LAST,.5);piz(67,LAST+.2,.4)
tusch(H3,4,.36,4)
for t,m in((B1,59),(B2,57),(B3,52)):piz(m,t,.6);I('tuba',m-24+12,.12,t,.35,rel=.05)
# still
for t,m in((6.02,64),(6.75,63)):piz(m,t,.4)
for k,m in enumerate((55,57,60)):I('trombone',m,.16 if k<2 else .42,ASK+.05+k*.15,.3,.2,rel=.12,att=.03)
for k in range(7):sn(SNAP-.36+k*.05,.05+.035*k,.05)
# Strassenparade, 126 bpm, geswingt
S=60/126/2;t0=SNAP;n=0
TH=[(0,67,1),(1,72,1),(2,76,2),(4,76,1),(5,74,1),(6,72,2),(8,74,1),(9,76,1),(10,79,2),(12,76,3),(16,69,1),(17,72,1),(18,77,2),(20,76,1),(21,74,1),(22,72,2),(24,71,1),(25,74,1),(26,79,2),(28,83,1),(29,84,3)]
CHD=[(36,(60,64,67)),(36,(60,64,67)),(43,(59,62,67)),(36,(60,64,67)),(41,(60,65,69)),(41,(60,65,69)),(43,(59,62,67)),(36,(60,64,67))]
pos=lambda n:t0+n*S+(.16*S if n%2 else 0)
while pos(n)<14.35:
    t=pos(n);r,ch=CHD[(n//4)%8];q=n%8;full=t>=J1;fl=t>=FLG-.05
    if n%2==0:I('tuba',r+(0 if n%4==0 else 7 if r<40 else -5),S*1.5,t,.62,0,rel=.08,att=.012)
    g=(.3,.1,.16,.26,.1,.14,.32,.16)[q];sn(t,g*(1 if fl else .6))
    if n%4==0:kick(t,.42)
    if n%4==2:hat(t,.12,30)
    if t>SNAP+.4 and n%2==1:[I('trombone',x-12+(12 if x<62 else 0),S*.7,t,.17,.35,rel=.05,att=.012) for x in ch]
    if fl:
        for a,m,d in TH:
            if a==(n-4)%32:
                I('trumpet',m,S*d*.9,t,.40,-.12,rel=.1,att=.02)
                if full:I('piccolo',m+12,S*d*.8,t,.13,.45,rel=.08);I('trumpet',m-(3 if m%12 in(7,4,11) else 5),S*d*.9,t,.18,.3,rel=.1,att=.02)
    if full and n%8==6:I('trombone',r+19,S*1.6,t,.26,.35,rel=.1,att=.05)
    n+=1
t=pos(n)
for m in(60,64,67,72,76):I('trumpet',m,.7,t,.22,.12*(m-67)/6,rel=.25,att=.015)
I('tuba',36,.7,t,.65,rel=.2);kick(t,.5);cym(t,.12);I('timpani',48,.8,t,.5,rel=.3)
for t in(J1,J2,J3):I('timpani',43,.4,t,.45,rel=.2)
I('glockenspiel',84,.6,J3,.3,-.2,rel=.4);I('glockenspiel',88,.6,J3+.08,.3,.2,rel=.4)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def boing(t,g,a=52,b=64):fx(slide(a,b,.4,.09),t,g,.2)
def tap(a,b,s,g):
    t=a
    while t<b:fx(thump(210,.05,45),t,g,-.3);t+=s
def claps(a,b,g,dens=70):
    for k in range(int((b-a)*dens)):
        t=a+rng.random()*(b-a);e=min(1,(t-a)/.15,(b-t)/.3);c0=rng.uniform(900,1700);put('e',nz(.03,c0,c0*2.4,90),t,g*e*rng.uniform(.4,1),rng.uniform(-.8,.8));put('m',nz(.03,c0,c0*2.4,90),t,g*.3*e,rng.uniform(-.8,.8))
fx(swish(.3,400,3000,.9),0,.35,.4);fx(thump(120,.22,16),H1,.9);boing(H1+.02,.22,60,66);claps(.5,1.75,.42)
fx(swish(.3,300,2500,.8),TIER-.32,.35);fx(thump(80,.35,11),TIER,1.0);fx(thump(105,.3,13),TIER+.13,.9);fx(slide(62,88,.35,.02),TIER,.2,.5)
fx(swish(.42,400,3500,.9),H2-.45,.45,.4);fx(thump(95,.3,12),H2,1.0);fx(nz(.2,400,2500,14),H2+.14,.7,-.4);claps(2.72,3.6,.5)
fx(swish(.62,300,2600,.55),PAN,.45)
fx(swish(.45,400,3500,.9),H3-.48,.5,.4);fx(thump(66,.5,8),H3,1.1);fx(nz(.25,200,1500,12),H3,.5);claps(5.05,6.05,.6,90)
for k,t in enumerate((B1,B2,B3)):fx(thump(330-40*k,.12,26),t,.9,-.5);boing(t,.2,70-3*k,62-3*k)
u=T(.3);fx(np.sin(2*np.pi*880*u)*np.exp(-u*14)*np.minimum(1,u/.006),ASK,.22,-.3);fx(np.sin(2*np.pi*1175*u)*np.exp(-u*14)*np.minimum(1,u/.006),ASK+.09,.22,-.3)
fx(swish(.5,300,3000,.3),SNAP-.05,.55);fx(slide(50,76,.5,0),SNAP,.28);[fx(thump(150+40*k,.15,20),SNAP+.12*k,.5) for k in range(3)]
fx(swish(.35,600,4000,.5),FLG-.1,.4,-.2);fx(nz(.1,600,3000,25),FLG+.12,.3,-.2)
for k,t in enumerate((J1,J2,J3)):fx(thump(75+18*k,.3,12),t,1.0)
claps(J3+.05,14.6,.45,95)
fx(thump(170,.2,18),12.3,.45,.1);fx(nz(.08,900,4000,40),12.3,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
